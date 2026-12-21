// Batch 5D.3 Cisco ACI Expert Masterclass — Module G Localization (15 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names (l3extOut, l3extDomP, l3extInstP, fvRsBDToOut), protocol names, IPs, ASNs, and identifiers in English.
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
    'aci-l3out-external',
    {
      name: 'G. L3Out і зовнішня звʼязність',
      summary:
        'Наскрізна інженерія Cisco ACI L3Out: архітектура Border Leaf, ланцюжок обʼєктів l3extOut/l3extDomP/l3extLNodeP/l3extLIfP/l3extInstP, маршрутизація Static/BFD/OSPF/BGP, розділення Route Control і Security Classification та Forwarding, запобігання транзиту, Shared L3Out, інтеграція з фаєрволами, 10 продакшн-шаблонів L3Out і діагностика Border Leaf.'
    },
    {
      name: 'G. L3Out i łączność zewnętrzna',
      summary:
        'Kompleksowa inżynieria Cisco ACI L3Out: architektura Border Leaf, łańcuch obiektów l3extOut/l3extDomP/l3extLNodeP/l3extLIfP/l3extInstP, trasowanie Static/BFD/OSPF/BGP, rozdzielenie Route Control od Security Classification i Forwarding, zapobieganie tranzytowi, Shared L3Out, integracja z zaporami, 10 produkcyjnych schematów L3Out i diagnostyka Border Leaf.'
    }
  );

  // =========================================================================
  // 1. aci5d3-l3out-architecture-border-leaves
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-architecture-border-leaves',
    {
      title: 'Архітектура L3Out (l3extOut), роль Border Leaf (ALPHA-BL-105/106) та External Routed Domains (l3extDomP)',
      designBrief:
        'Спроєктуйте зовнішню звʼязність північ-південь на ALPHA-BL-105/106 (Node 115/116), розділивши межу Border Leaf L3Out, перерозподіл через Spine MP-BGP Route Reflector та ланцюжок доступу L3DOM-WAN-BGP.',
      overview:
        'Cisco ACI **L3Out (`l3extOut`)** — це керована політиками межа Layer 3, що зʼєднує внутрішній VRF тенанта (`VRF-PROD`) із зовнішніми маршрутизаторами (`WAN-RTR-01/02`) або фаєрволами (`FW-ALPHA-HA`). На відміну від традиційних комутаторів розподілу NX-OS, в ACI **Border Leaf** (`ALPHA-BL-105/106`, `Node 115/116`) термінують зовнішні сусідства OSPF, eBGP або статичні маршрути, перетворюють зовнішні IP-пакети у кадри **iVXLAN** із тегом External EPG `pcTag`/`sclass` та поширюють вивчені префікси через **Spine MP-BGP Route Reflector (`ALPHA-SPINE-101/102`)** на compute-листи. Принципово важливо розділяти шість етапів: **Оголошення маршруту (Routing Advertisement)** != **Прийняття маршруту (Route Acceptance)** != **Інсталяція в RIB (Route Installation)** != **Класифікація External EPG** != **Політика безпеки** != **Просування (Forwarding)**.',
      keyConcepts: [
        {
          term: 'Шестиетапне розділення межі північ-південь',
          detail: 'В ACI L3Out префікс, отриманий від `WAN-RTR-01`, не надає доступу автоматично. **Оголошення** і **Прийняття** виконуються в процесах BGP/OSPF; **Інсталяція** заповнює VRF RIB на Border і Compute leaf через Spine MP-BGP; **Класифікація External EPG** призначає `pcTag` за правилом LPM; **Політика безпеки** перевіряє TCAM `zoning-rule` (`CON-WAN-TO-WEB`); **Просування** виконує L3-пошук і інкапсуляцію iVXLAN.'
        },
        {
          term: 'Обовʼязки Border Leaf проти Compute Leaf',
          detail: '`ALPHA-BL-105/106` (`Node 115/116`) підтримують зовнішні протоколи маршрутизації у `VRF-PROD` і зберігають повний стан маршрутів для своїх L3Out. Compute-комутатори (`Node 111..114`) не встановлюють пірингу з `WAN-RTR-01/02` напряму — вони отримують зовнішні префікси виключно через фабричний **MP-BGP VPNv4/VPNv6** від `ALPHA-SPINE-101/102`.'
        },
        {
          term: 'External Routed Domain (`l3extDomP`) і привʼязка Access Policy',
          detail: 'Подібно до `physDomP` (`PHYS-DOM-PROD`), кожен `l3extOut` (`L3OUT-WAN-BGP`) повинен посилатися на **External Routed Domain** (`L3DOM-WAN-BGP`) через `l3extRsL3DomAtt`. `L3DOM-WAN-BGP` веде до `VP-L3OUT-STATIC` (`vlan 3901-3910`) і через `AEP-BORDER-WAN` -> `IPG-L3OUT-WAN` -> `IFS-BL-WAN-47-48` на `Node 115/116`. Розрив цього ланцюжка блокує програмування портів/VLAN із помилкою `F0467` або `F1426`.'
        },
        {
          term: 'Обовʼязкова політика Spine MP-BGP Route Reflector (`bgpRRP`)',
          detail: 'Навіть коли `L3OUT-WAN-BGP` піднімає eBGP (`AS 65100` <-> `AS 65500`) на `Node 115/116`, compute-листи (`Node 111..114`) не отримають жодного зовнішнього префікса, якщо у Fabric Policies не налаштовано **BGP Route Reflector Policy** (`uni/fabric/bgpInstP-default/rr`) із `ALPHA-SPINE-101/102` та Fabric AS `65100`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Фізичний, керуючий та політичний конвеєр L3OUT-WAN-BGP в EuroForge',
          detail:
            'Наскрізна архітектура L3Out у `DC-ALPHA` (`Pod 1`):\n```\n[WAN-RTR-01/02 (AS 65500)]  <-- eBGP / vlan-3901,3902 -->  [ALPHA-BL-105 / 106 (Node 115/116, AS 65100)]\n  (Advertises 172.16.0.0/12)                                   |  1. eBGP Accept -> VRF-PROD RIB\n                                                               |  2. Redistribute -> MP-BGP VPNv4\n                                                               v\n                                                    [ALPHA-SPINE-101/102 (MP-BGP Route Reflectors)]\n                                                               |  3. Reflect 172.16.0.0/12 -> Compute Leaves\n                                                               v\n[EPG-WEB (10.101.1.0/24)] <=== iVXLAN + TCAM CON-WAN-TO-WEB === [ALPHA-LEAF-101 (Node 111, VRF-PROD)]\n```'
        },
        {
          title: 'Ієрархія обʼєктів: l3extOut -> l3extLNodeP / l3extLIfP / l3extInstP',
          detail: 'У межах `TEN-PRODUCTION` обʼєкт `L3OUT-WAN-BGP` (`l3extOut`) привʼязується до `VRF-PROD` (`l3extRsEctx`) і `L3DOM-WAN-BGP` (`l3extRsL3DomAtt`). Його три гілки виконують ортогональні задачі: `l3extLNodeP` обирає Border Leaf (`Node 115/116`) та налаштування маршрутизації; `l3extLIfP` привʼязує порти/субінтерфейси/SVI (`Eth1/47-48`, `vlan-3901/3902`) і IP-адреси; `l3extInstP` (`EXTEPG-CORP-WAN`) задає зовнішню класифікацію (`import-security`) і контракти (`CON-WAN-TO-WEB`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що Fabric BGP AS (`65100`) і Spine Route Reflectors (`ALPHA-SPINE-101/102`) активні, `L3DOM-WAN-BGP` не перетинається за діапазоном VLAN із `VP-PHYS-STATIC` (`101-120`) або `VP-VMM-DYN` (`1100-1199`), а `MTU 9000` на `IPG-L3OUT-WAN` узгоджено з WAN. Операційний ризик: підключення L3Out до `VRF-PROD`, коли в `BD-WEB-101` відсутній `fvRsBDToOut` або коли `EXTEPG-CORP-WAN` має надто широку маску `0.0.0.0/0` `import-security`, призведе до чорної діри зворотного трафіку або відкриття зайвого доступу до внутрішніх EPG.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед створенням чи зміною `L3OUT-WAN-BGP` збережіть знімок APIC (`configExportP`). Щоб ізолювати проблемний новий L3Out без видалення обʼєктів, зніміть привʼязку `fvRsBDToOut` з `BD-WEB-101` і адміністративно вимкніть BGP-сусіда або інтерфейс (`adminSt: down`) на `Node 115/116`, повернувши маршрутизацію WAN на резервні лінки протягом одного hold-таймера.'
        }
      ],
      cliTitles: [
        'Перевірка домену L3Out, привʼязки VRF та Spine Route Reflector на APIC (Simulated evidence)',
        'Перевірка фабричних сесій MP-BGP та таблиці маршрутів VRF-PROD на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує, що `L3OUT-WAN-BGP` коректно розвʼязує `fvCtx` (`VRF-PROD`) і `L3DOM-WAN-BGP` без помилок `missing-target`, а `bgpRRNodePEp` містить `ALPHA-SPINE-101` (`Node 101`) і `ALPHA-SPINE-102` (`Node 102`) в `AS 65100`. На `ALPHA-BL-105` (`Node 115`) команда `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` показує `Established` із `WAN-RTR-01`, а `show ip route` містить `172.16.0.0/12`.',
      comparisonTable: {
        title: 'Порівняння обовʼязків Border Leaf та Compute Leaf в ACI L3Out',
        headers: ['Функція / Площина', 'Border Leaf (ALPHA-BL-105/106)', 'Compute Leaf (ALPHA-LEAF-101..104)'],
        rows: [
          ['Зовнішній піринг (eBGP/OSPF)', 'Термінує зовнішні сусідства на `Eth1/47-48`', 'Відсутній (ніколи не піриться через L3Out)'],
          ['External Routed Domain (`l3extDomP`)', 'Обовʼязковий (`L3DOM-WAN-BGP` через `AEP-BORDER-WAN`)', 'Не розгортається (`PHYS-DOM-PROD` / `VMM-DOM-VMWARE`)'],
          ['Внутрішнє поширення префіксів', 'Перерозподіляє L3Out-маршрути в Spine MP-BGP VPNv4', 'Отримує зовнішні префікси від Spine RR у локальний RIB'],
          ['Anycast BD SVI (`10.101.1.1/24`)', 'Програмується лише за потреби BD/EPG або транзиту', 'Програмується всюди, де є локальні EPG цього BD'],
          ['Виконання контрактів у TCAM', 'Перевіряє вхідні/вихідні `zoning-rule` для зовнішнього трафіку', 'Застосовує контракт, коли `pcTag` відомий локально']
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP-піринг із WAN-RTR-01 перебуває в Established на ALPHA-BL-105, і 172.16.0.0/12 є в RIB Node 115, але EPG-WEB на Node 111 не досягає 172.16.50.10',
          causes: [
            'Не налаштовано фабричний **Spine MP-BGP Route Reflector** (`bgpRRNodePEp`) або Fabric BGP AS (`65100`), через що `ALPHA-BL-105` не передає `172.16.0.0/12` на `Node 111`.',
            'У `BD-WEB-101` (`10.101.1.1/24`) відсутній `fvRsBDToOut` -> `L3OUT-WAN-BGP` або прапорець `public` (`Advertised Externally`), тому `WAN-RTR-01` не має зворотного маршруту.'
          ],
          resolution: [
            'Перевірте `moquery -c bgpRRNodePEp` на APIC і `show bgp vpnv4 unicast vrf TEN-PRODUCTION:VRF-PROD` на `Node 111`, переконавшись у відбитті `172.16.0.0/12`.',
            'Перевірте у `BD-WEB-101` вкладку `L3 Configurations` (`L3OUT-WAN-BGP`) та наявність `Advertised Externally` на `10.101.1.1/24`.'
          ]
        },
        {
          symptom: 'APIC генерує помилку F0467 (нерозвʼязаний звʼязок) або збій інкапсуляції при розгортанні L3OUT-WAN-BGP на Node 115 Eth1/47',
          causes: [
            'Ланцюжок доступу `IPG-L3OUT-WAN` -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` -> `VP-L3OUT-STATIC` розірваний на одному з етапів.',
            'Інкапсуляція `vlan-3901` виходить за межі `VP-L3OUT-STATIC` (`3901-3910`) або перетинається з існуючим пулом VLAN на тому самому leaf.'
          ],
          resolution: [
            'Простежте `infraRsDomP` на `AEP-BORDER-WAN` і `l3extRsL3DomAtt` на `L3OUT-WAN-BGP` через `moquery`.',
            'Перевірте режим `static` у `VP-L3OUT-STATIC` та наявність `vlan-3901` у діапазоні `3901-3910`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco ACI розділяє інсталяцію маршруту (Route Installation), класифікацію External EPG і політику безпеки на L3Out?',
          a: 'B1-B2: Наявність маршруту в таблиці маршрутизації лише вказує напрямок пересилання, а окремий обʼєкт External EPG класифікує зовнішні IP для білосписочних контрактів. Деталі Senior: У `VRF-PROD` (`enforced`) `ALPHA-BL-105` може прийняти `172.16.0.0/12` через eBGP (`Route Acceptance`) та інсталювати його в RIB на `Node 111..116` (`Route Installation`), але пакети все одно впадуть у TCAM, доки `EXTEPG-CORP-WAN` не класифікує `172.16.0.0/12` через `import-security` (`External EPG Classification`), а `CON-WAN-TO-WEB` не створить `zoning-rule` (`Security Policy`). Уточнення: Що буде при `VRF-PROD` у режимі `unenforced`? Політика безпеки обходиться, але RIB і forwarding все одно залежать від маршрутизації.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому compute-листи на кшталт ALPHA-LEAF-101 ніколи не потребують прямого пірингу OSPF/BGP і що зламається, якщо забути Spine MP-BGP Route Reflector?',
          a: 'B1-B2: Border leaf підтримують зовнішній протокол маршрутизації та поширюють вивчені маршрути по фабриці через Spine MP-BGP на compute-листи. Деталі Senior: Лише `ALPHA-BL-105/106` тримають зовнішні сусідства (`L3OUT-WAN-BGP`); вони перерозподіляють зовнішні префікси у фабричний **MP-BGP VPNv4/VPNv6**, а `ALPHA-SPINE-101/102` відбивають їх на `Node 111..114`. Якщо пропустити `bgpRRP`, eBGP із `WAN-RTR-01` покаже `Established` на `Node 115`, але compute-листи не матимуть маршруту до `172.16.0.0/12`. Уточнення: Що станеться зі зворотним трафіком при втраті обох spine-лінків на `Node 115`? `Node 115` відкличе MP-BGP next-hop, і compute-листи скерують трафік на `ALPHA-BL-106` (`Node 116`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чи можна використати той самий VLAN ID (наприклад, vlan-101) у VP-PHYS-STATIC для EPG-WEB і в VP-L3OUT-STATIC для L3OUT-WAN-BGP на одному leaf?',
          a: 'B1-B2: Ні, повторне використання однакового VLAN ID у різних доменах на одному leaf викликає конфлікт інкапсуляції, якщо не ізольовано область видимості порту. Деталі Senior: За замовчуванням VLAN ID на leaf має глобальне значення в межах комутатора (`eltm`), тому `vlan-101` із `BD-WEB-101` (`PHYS-DOM-PROD`) конфліктуватиме з L3Out `sub-interface` чи `ext-svi` `vlan-101` на тому самому Border Leaf. EuroForge розділяє пули: `101-120` у `VP-PHYS-STATIC`, `1100-1199` у `VP-VMM-DYN` і `3901-3910` у `VP-L3OUT-STATIC`. Уточнення: Що робити, коли один канал несе і L2 EPG, і L3Out? Використовувати окремі номери VLAN без перетину або `Port Local Scope` з урахуванням апаратних обмежень.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор пропонує розгорнути L3OUT-WAN-BGP одразу на всіх шести leaf (Node 111..116) замість виділених Border Leaf ALPHA-BL-105/106. Які компроміси виникають?',
          a: 'B1-B2: ACI дозволяє будь-якому leaf бути Border Leaf, але виділення окремої пари ізолює WAN-кабелювання, масштабування таблиць маршрутизації та домен відмов від серверних leaf. Деталі Senior: На `N9K-C93180YC-FX3` перетворення compute-листів на border-листи витрачає ресурс LPM/RIB і змішує зміни серверних портів (`IFP-ESX-111-112`) зі змінами WAN (`L3OUT-WAN-BGP`). Виділені `ALPHA-BL-105/106` забезпечують чисту ізоляцію радіуса ураження, передбачуваний ECMP північ-південь і простішу заміну обладнання, хоча в малих edge-фабриках суміщення ролей допустиме після перевірки лімітів RIB/TCAM. Уточнення: Чи трафік з `Node 111` на `Node 115` проходить через spine? Так, `Node 111` інкапсулює пакет в iVXLAN до TEP `Node 115`, де `Node 115` декапсулює його і відправляє в `Eth1/47`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ланцюжка обʼєктів Border Leaf L3Out та готовності фабричного MP-BGP',
        objectives: [
          'Простежити повний граф залежностей `l3extOut` -> `l3extDomP` -> `AEP-BORDER-WAN` -> `VP-L3OUT-STATIC` у `TEN-PRODUCTION`.',
          'Перевірити поширення маршрутів Spine MP-BGP Route Reflector між `ALPHA-BL-105` (`Node 115`) та `ALPHA-LEAF-101` (`Node 111`).'
        ],
        steps: [
          'Виконайте запити `moquery` на `APIC-ALPHA-01` для `l3extOut`, `l3extRsEctx` і `l3extRsL3DomAtt` у `L3OUT-WAN-BGP`.',
          'Переконайтеся, що `bgpRRNodePEp` містить `ALPHA-SPINE-101/102`, а `bgpInstPol` налаштований на `AS 65100`.',
          'Порівняйте `show ip route vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` і `Node 111` для перевірки синхронізації `172.16.0.0/12`.'
        ]
      }
    },
    {
      title: 'Architektura L3Out (l3extOut), rola Border Leaf (ALPHA-BL-105/106) oraz External Routed Domains (l3extDomP)',
      designBrief:
        'Zaprojektuj łączność północ-południe na przełącznikach ALPHA-BL-105/106 (Node 115/116), rozdzielając granicę Border Leaf L3Out, redystrybucję przez Spine MP-BGP Route Reflector oraz łańcuch dostępu L3DOM-WAN-BGP.',
      overview:
        'Cisco ACI **L3Out (`l3extOut`)** to sterowana polityką granica warstwy 3 łącząca wewnętrzny VRF dzierżawcy (`VRF-PROD`) z routerami zewnętrznymi (`WAN-RTR-01/02`) lub zaporami (`FW-ALPHA-HA`). W przeciwieństwie do klasycznych przełączników dystrybucyjnych NX-OS, w ACI przełączniki **Border Leaf** (`ALPHA-BL-105/106`, `Node 115/116`) terminują zewnętrzne sesje OSPF, eBGP lub trasy statyczne, zamieniają pakiety zewnętrzne w ramki **iVXLAN** z identyfikatorem External EPG `pcTag`/`sclass` i rozsyłają prefiksy przez **Spine MP-BGP Route Reflector (`ALPHA-SPINE-101/102`)** do liści obliczeniowych. Kluczowe jest rozdzielenie sześciu etapów: **Rozgłaszanie trasy (Routing Advertisement)** != **Akceptacja trasy (Route Acceptance)** != **Instalacja w RIB (Route Installation)** != **Klasyfikacja External EPG** != **Polityka bezpieczeństwa** != **Przekazywanie (Forwarding)**.',
      keyConcepts: [
        {
          term: 'Sześcioetapowa separacja granicy północ-południe',
          detail: 'W ACI L3Out prefiks odebrany z `WAN-RTR-01` nie nadaje automatycznie uprawnień ruchu. **Rozgłaszanie** i **Akceptacja** działają w procesach BGP/OSPF; **Instalacja** zasila VRF RIB na Border i Compute leaf przez Spine MP-BGP; **Klasyfikacja External EPG** przypisuje `pcTag` przez LPM; **Polityka bezpieczeństwa** sprawdza reguły TCAM `zoning-rule` (`CON-WAN-TO-WEB`); **Przekazywanie** wykonuje lookup L3 i enkapsulację iVXLAN.'
        },
        {
          term: 'Odpowiedzialność Border Leaf vs Compute Leaf',
          detail: '`ALPHA-BL-105/106` (`Node 115/116`) utrzymują zewnętrzne protokoły routingu w `VRF-PROD` oraz pełny stan tras swoich L3Out. Przełączniki obliczeniowe (`Node 111..114`) nigdy nie zestawiają sesji z `WAN-RTR-01/02` bezpośrednio — otrzymują zewnętrzne prefiksy wyłącznie przez wewnętrzny **MP-BGP VPNv4/VPNv6** od `ALPHA-SPINE-101/102`.'
        },
        {
          term: 'External Routed Domain (`l3extDomP`) i łańcuch Access Policy',
          detail: 'Podobnie jak `physDomP` (`PHYS-DOM-PROD`), każdy `l3extOut` (`L3OUT-WAN-BGP`) musi wskazywać **External Routed Domain** (`L3DOM-WAN-BGP`) przez `l3extRsL3DomAtt`. `L3DOM-WAN-BGP` łączy się w dół z `VP-L3OUT-STATIC` (`vlan 3901-3910`) oraz w górę z `AEP-BORDER-WAN` -> `IPG-L3OUT-WAN` -> `IFS-BL-WAN-47-48` na `Node 115/116`. Brak ogniwa w tym łańcuchu blokuje programowanie portów/VLAN błędem `F0467` lub `F1426`.'
        },
        {
          term: 'Obowiązkowa polityka Spine MP-BGP Route Reflector (`bgpRRP`)',
          detail: 'Nawet gdy `L3OUT-WAN-BGP` ustanowi eBGP (`AS 65100` <-> `AS 65500`) na `Node 115/116`, przełączniki obliczeniowe (`Node 111..114`) nie otrzymają żadnych zewnętrznych tras, jeśli w Fabric Policies nie skonfigurowano **BGP Route Reflector Policy** (`uni/fabric/bgpInstP-default/rr`) z węzłami `ALPHA-SPINE-101/102` i AS `65100`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok fizyczny, sterowania i polityki L3OUT-WAN-BGP w EuroForge',
          detail:
            'Architektura End-to-End L3Out w `DC-ALPHA` (`Pod 1`):\n```\n[WAN-RTR-01/02 (AS 65500)]  <-- eBGP / vlan-3901,3902 -->  [ALPHA-BL-105 / 106 (Node 115/116, AS 65100)]\n  (Advertises 172.16.0.0/12)                                   |  1. eBGP Accept -> VRF-PROD RIB\n                                                               |  2. Redistribute -> MP-BGP VPNv4\n                                                               v\n                                                    [ALPHA-SPINE-101/102 (MP-BGP Route Reflectors)]\n                                                               |  3. Reflect 172.16.0.0/12 -> Compute Leaves\n                                                               v\n[EPG-WEB (10.101.1.0/24)] <=== iVXLAN + TCAM CON-WAN-TO-WEB === [ALPHA-LEAF-101 (Node 111, VRF-PROD)]\n```'
        },
        {
          title: 'Hierarchia obiektów: l3extOut -> l3extLNodeP / l3extLIfP / l3extInstP',
          detail: 'W `TEN-PRODUCTION` obiekt `L3OUT-WAN-BGP` (`l3extOut`) wiąże się z `VRF-PROD` (`l3extRsEctx`) i `L3DOM-WAN-BGP` (`l3extRsL3DomAtt`). Jego trzy gałęzie realizują ortogonalne zadania: `l3extLNodeP` wskazuje węzły Border Leaf (`Node 115/116`) i parametry protokołów; `l3extLIfP` przypina porty/podinterfejsy/SVI (`Eth1/47-48`, `vlan-3901/3902`) i adresy IP; `l3extInstP` (`EXTEPG-CORP-WAN`) definiuje klasyfikację zewnętrzną (`import-security`) oraz kontrakty (`CON-WAN-TO-WEB`).'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj aktywność Fabric BGP AS (`65100`) i Spine Route Reflectors (`ALPHA-SPINE-101/102`), upewnij się, że `L3DOM-WAN-BGP` nie koliduje zakresem VLAN z `VP-PHYS-STATIC` (`101-120`) lub `VP-VMM-DYN` (`1100-1199`), oraz potwierdź zgodność `MTU 9000` na `IPG-L3OUT-WAN` z siecią WAN. Ryzyko operacyjne: dołączenie L3Out do `VRF-PROD`, gdy `BD-WEB-101` nie ma `fvRsBDToOut` lub `EXTEPG-CORP-WAN` ma zbyt szeroki wpis `0.0.0.0/0` `import-security`, skutkuje brakiem trasy powrotnej lub niepożądanym dostępem do wewnętrznych EPG.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed modyfikacją `L3OUT-WAN-BGP` wykonaj migawkę APIC (`configExportP`). Aby odizolować problematyczny nowy L3Out bez usuwania obiektów, odłącz `fvRsBDToOut` od `BD-WEB-101` oraz wyłącz administracyjnie sesję BGP lub interfejs (`adminSt: down`) na `Node 115/116`, przywracając ruch WAN na dotychczasowe łącza w czasie jednego hold-timera.'
        }
      ],
      cliTitles: [
        'Inspekcja domeny L3Out, powiązania VRF i Spine Route Reflector na APIC (Simulated evidence)',
        'Weryfikacja fabrycznych sesji MP-BGP oraz tablicy routingu VRF-PROD na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza, że `L3OUT-WAN-BGP` rozwiązuje `fvCtx` (`VRF-PROD`) i `L3DOM-WAN-BGP` bez błędów `missing-target`, a `bgpRRNodePEp` zawiera `ALPHA-SPINE-101` (`Node 101`) i `ALPHA-SPINE-102` (`Node 102`) w `AS 65100`. Na `ALPHA-BL-105` (`Node 115`) polecenie `show bgp ipv4 unicast summary vrf TEN-PRODUCTION:VRF-PROD` wykazuje sesję `Established` z `WAN-RTR-01`, a `show ip route` zawiera `172.16.0.0/12`.',
      comparisonTable: {
        title: 'Porównanie ról Border Leaf vs Compute Leaf w ACI L3Out',
        headers: ['Funkcja / Płaszczyzna', 'Border Leaf (ALPHA-BL-105/106)', 'Compute Leaf (ALPHA-LEAF-101..104)'],
        rows: [
          ['Zewnętrzny peering (eBGP/OSPF)', 'Terminuje sesje zewnętrzne na `Eth1/47-48`', 'Brak (nigdy nie zestawia sesji przez L3Out)'],
          ['External Routed Domain (`l3extDomP`)', 'Wymagane (`L3DOM-WAN-BGP` przez `AEP-BORDER-WAN`)', 'Niewdrażane (`PHYS-DOM-PROD` / `VMM-DOM-VMWARE`)'],
          ['Wewnętrzna dystrybucja tras', 'Redystrybuuje trasy L3Out do Spine MP-BGP VPNv4', 'Odbiera zewnętrzne prefiksy od Spine RR do lokalnego RIB'],
          ['Anycast BD SVI (`10.101.1.1/24`)', 'Programowane tylko przy potrzebie BD/EPG lub tranzytu', 'Programowane wszędzie tam, gdzie rezydują EPG tego BD'],
          ['Egzekwowanie kontraktów TCAM', 'Egzekwuje `zoning-rule` wejścia/wyjścia dla ruchu z zewnątrz', 'Egzekwuje kontrakt, gdy `pcTag` jest znany lokalnie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja BGP z WAN-RTR-01 ma stan Established na ALPHA-BL-105, a 172.16.0.0/12 jest w RIB Node 115, lecz EPG-WEB na Node 111 nie osiąga 172.16.50.10',
          causes: [
            'Brak konfiguracji **Spine MP-BGP Route Reflector** (`bgpRRNodePEp`) lub Fabric BGP AS (`65100`), przez co `ALPHA-BL-105` nie rozgłasza `172.16.0.0/12` do `Node 111`.',
            '`BD-WEB-101` (`10.101.1.1/24`) nie ma `fvRsBDToOut` -> `L3OUT-WAN-BGP` lub flagi `public` (`Advertised Externally`), więc `WAN-RTR-01` nie ma trasy powrotnej.'
          ],
          resolution: [
            'Sprawdź `moquery -c bgpRRNodePEp` na APIC oraz `show bgp vpnv4 unicast vrf TEN-PRODUCTION:VRF-PROD` na `Node 111`, weryfikując rozgłoszenie `172.16.0.0/12`.',
            'Zweryfikuj w `BD-WEB-101` zakładkę `L3 Configurations` (`L3OUT-WAN-BGP`) i flagę `Advertised Externally` na `10.101.1.1/24`.'
          ]
        },
        {
          symptom: 'APIC zgłasza błąd F0467 (nierozwiązana relacja) lub błąd enkapsulacji przy wdrażaniu L3OUT-WAN-BGP na Node 115 Eth1/47',
          causes: [
            'Łańcuch polityk dostępu `IPG-L3OUT-WAN` -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP` -> `VP-L3OUT-STATIC` jest przerwany na jednym z poziomów.',
            'Enkapsulacja `vlan-3901` wykracza poza `VP-L3OUT-STATIC` (`3901-3910`) lub nakłada się z inną pulą VLAN na tym samym leafie.'
          ],
          resolution: [
            'Prześledź `infraRsDomP` na `AEP-BORDER-WAN` i `l3extRsL3DomAtt` na `L3OUT-WAN-BGP` poleceniem `moquery`.',
            'Sprawdź tryb `static` w `VP-L3OUT-STATIC` i obecność `vlan-3901` w zakresie `3901-3910`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco ACI rozdziela instalację trasy (Route Installation) od klasyfikacji External EPG oraz polityki bezpieczeństwa w L3Out?',
          a: 'B1-B2: Obecność trasy w tablicy routingu wskazuje jedynie kierunek przekazywania pakietów, natomiast osobny obiekt External EPG klasyfikuje adresy zewnętrzne na potrzeby kontraktów białej listy. Szczegóły Senior: W `VRF-PROD` (`enforced`) `ALPHA-BL-105` może zaakceptować `172.16.0.0/12` przez eBGP (`Route Acceptance`) i zainstalować go w RIB na `Node 111..116` (`Route Installation`), lecz pakiety zostaną odrzucone w TCAM, dopóki `EXTEPG-CORP-WAN` nie sklasyfikuje `172.16.0.0/12` flagą `import-security` (`External EPG Classification`), a `CON-WAN-TO-WEB` nie utworzy `zoning-rule` (`Security Policy`). Dopytanie: Co się stanie w trybie `unenforced`? Polityka bezpieczeństwa zostaje pominięta, ale RIB i przekazywanie nadal zależą od routingu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przełączniki obliczeniowe jak ALPHA-LEAF-101 nie wymagają bezpośredniego peeringu OSPF/BGP i co przestaje działać przy braku Spine MP-BGP Route Reflector?',
          a: 'B1-B2: Przełączniki Border Leaf utrzymują zewnętrzny protokół routingu i rozsyłają trasy po fabryce przez Spine MP-BGP do liści obliczeniowych. Szczegóły Senior: Tylko `ALPHA-BL-105/106` posiadają zewnętrzne sąsiedztwa (`L3OUT-WAN-BGP`); redystrybuują trasy do wewnętrznego **MP-BGP VPNv4/VPNv6**, a `ALPHA-SPINE-101/102` odbijają je do `Node 111..114`. Brak `bgpRRP` sprawia, że eBGP z `WAN-RTR-01` ma stan `Established` na `Node 115`, lecz liście obliczeniowe nie mają trasy do `172.16.0.0/12`. Dopytanie: Co dzieje się przy utracie obu łączy spine na `Node 115`? `Node 115` wycofuje swój MP-BGP next-hop, a liście kierują ruch do `ALPHA-BL-106` (`Node 116`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czy można użyć tego samego VLAN ID (np. vlan-101) w VP-PHYS-STATIC dla EPG-WEB oraz w VP-L3OUT-STATIC dla L3OUT-WAN-BGP na tym samym leafie?',
          a: 'B1-B2: Nie, ponowne użycie tego samego VLAN ID w różnych domenach na jednym przełączniku leaf wywołuje kolizję enkapsulacji, chyba że włączono izolację zakresu per port. Szczegóły Senior: Domyślnie VLAN ID ma zakres globalny w obrębie przełącznika leaf (`eltm`), więc `vlan-101` z `BD-WEB-101` (`PHYS-DOM-PROD`) koliduje z L3Out `sub-interface` lub `ext-svi` `vlan-101` na tym samym Border Leaf. EuroForge izoluje pule: `101-120` w `VP-PHYS-STATIC`, `1100-1199` w `VP-VMM-DYN` oraz `3901-3910` w `VP-L3OUT-STATIC`. Dopytanie: Jak przenieść L2 EPG i L3Out na jednym łączu? Użyć rozłącznych numerów VLAN lub `Port Local Scope` zgodnie z limitami sprzętowymi.',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt proponuje wdrożenie L3OUT-WAN-BGP na wszystkich sześciu leafach (Node 111..116) zamiast dedykowanych Border Leaf ALPHA-BL-105/106. Jakie są kompromisy?',
          a: 'B1-B2: ACI pozwala każdemu przełącznikowi pełnić rolę Border Leaf, lecz dedykowana para izoluje okablowanie WAN, skalę tablic routingu i domenę awarii od leafów serwerowych. Szczegóły Senior: Na `N9K-C93180YC-FX3` włączanie L3Out na liściach obliczeniowych zużywa zasoby LPM/RIB i miesza zmiany portów serwerowych (`IFP-ESX-111-112`) ze zmianami WAN (`L3OUT-WAN-BGP`). Dedykowane `ALPHA-BL-105/106` zapewniają czystą separację promienia awarii, przewidywalny ECMP i łatwiejszą wymianę sprzętu, choć małe fabryki brzegowe mogą łączyć te role po weryfikacji limitów RIB/TCAM. Dopytanie: Czy ruch z `Node 111` do `Node 115` przechodzi przez spine? Tak, `Node 111` wysyła ramkę iVXLAN do TEP `Node 115`, który ją dekapsuluje i wysyła przez `Eth1/47`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja łańcucha obiektów Border Leaf L3Out i gotowości fabrycznego MP-BGP',
        objectives: [
          'Prześledzić pełny graf zależności `l3extOut` -> `l3extDomP` -> `AEP-BORDER-WAN` -> `VP-L3OUT-STATIC` w `TEN-PRODUCTION`.',
          'Zweryfikować propagację tras przez Spine MP-BGP Route Reflector między `ALPHA-BL-105` (`Node 115`) a `ALPHA-LEAF-101` (`Node 111`).'
        ],
        steps: [
          'Wykonaj zapytania `moquery` na `APIC-ALPHA-01` dla `l3extOut`, `l3extRsEctx` i `l3extRsL3DomAtt` w `L3OUT-WAN-BGP`.',
          'Potwierdź, że `bgpRRNodePEp` zawiera `ALPHA-SPINE-101/102`, a `bgpInstPol` używa `AS 65100`.',
          'Porównaj `show ip route vrf TEN-PRODUCTION:VRF-PROD` na `Node 115` i `Node 111`, weryfikując synchronizację `172.16.0.0/12`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-l3out-node-interface-profiles-rids
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-node-interface-profiles-rids',
    {
      title: 'Профілі вузлів і інтерфейсів (l3extLNodeP / l3extLIfP), прапорці Router ID (Loopback) та вибір Routed/Subint/SVI',
      designBrief:
        'Налаштуйте l3extLNodeP, Router ID з явними прапорцями Loopback проти non-Loopback та типи інтерфейсів l3extLIfP (l3-port, sub-interface, ext-svi, Floating SVI) на ALPHA-BL-105/106 без помилок vPC і BFD.',
      overview:
        'У межах `l3extOut` **Logical Node Profiles (`l3extLNodeP`)** визначають перелік Border Leaf (`Node 115` і `Node 116`) та їхній **Router ID (`rtrId`)**, тоді як **Logical Interface Profiles (`l3extLIfP`)** привʼязують фізичні порти, Port-Channel або vPC і задають IP-адресацію та L3-інкапсуляцію. Два тонкі параметри APIC спричиняють часті збої: логічний прапорець **`Use Router ID as Loopback` (`rtrIdLoopBack`)** в `l3extRsNodeL3OutAtt` і правильний вибір між **Routed Interface (`l3-port`)**, **Routed Sub-Interface (`sub-interface`)**, **SVI (`ext-svi`)** та **Floating SVI (`l3extVirtualLIfP`)**. Вибір `sub-interface` на vPC або дублювання `rtrIdLoopBack` у кількох L3Out одного VRF призводить до конфлікту IP-адрес або відмови протоколів.',
      keyConcepts: [
        {
          term: '`rtrId` проти `rtrIdLoopBack` (`yes` vs `no`) та явні Loopback (`l3extLoopBackIfP`)',
          detail: 'На обʼєкті `l3extRsNodeL3OutAtt` параметр `rtrIdLoopBack: yes` одночасно задає Router ID для BGP/OSPF і створює реальний інтерфейс `loopback` у `VRF-PROD` (зручно для eBGP multihop, але падає при дублюванні в іншому L3Out того ж VRF!). Значення `rtrIdLoopBack: no` використовує `rtrId` виключно як 32-бітний ідентифікатор протоколу без створення IP-інтерфейсу.'
        },
        {
          term: 'Routed Interface (`l3-port`) проти Routed Sub-Interface (`sub-interface`)',
          detail: '**Routed Interface (`l3-port`)** переводить порт (`Eth1/47`) або LACP Port-Channel у чистий L3-режим (`no switchport`) без тегу VLAN. **Routed Sub-Interface (`sub-interface`)** додає тег 802.1Q (`vlan-3901`) на `Eth1/47.3901`, дозволяючи мультиплексувати кілька VRF на одному `100G` аплінку — але **виключно на фізичному порті чи PC, ніколи на vPC**.'
        },
        {
          term: 'External SVI (`ext-svi`) та обмеження vPC',
          detail: '**External SVI (`ext-svi`)** створює SVI у VRF (`interface vlan 3901`) на Access/PC/vPC транку. `ext-svi` — це **єдиний стандартний тип `l3extRsPathL3OutAtt`, дозволений поверх vPC** (`ALPHA-BL-105` + `ALPHA-BL-106`), але вимагає унікальних IP `Side A` / `Side B` і має застереження щодо динамічного роутингу та BFD залежно від версії APIC.'
        },
        {
          term: 'Floating SVI (`l3extVirtualLIfP`) для віртуальних маршрутизаторів',
          detail: 'Для віртуальних маршрутизаторів на гіпервізорах (NSX/CSR1000v) **Floating SVI** не потребує статичних привʼязок `Node/Port`, натомість використовує Anchor Node + Floating IP (`10.10.250.254/24`) + Domain (`VMM` або `Physical`) для динамічного вивчення MAC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця сумісності режимів інтерфейсів на ALPHA-BL-105/106',
          detail:
            'Вибір `l3extRsPathL3OutAtt` (`ifInstT`) на `ALPHA-BL-105/106`:\n```\nPHYSICAL TOPOLOGY                         ALLOWED L3OUT TYPE         VLAN TAG?    BFD SUPPORT (6.0(x))\n-----------------------------------------------------------------------------------------------------\nSingle Port / PC -> WAN-RTR-01            l3-port                    Untagged     Yes (Routed)\nSingle Port / PC (Shared Multi-Tenant)    sub-interface              802.1Q       Yes (Sub-Int)\nvPC Pair (BL-105/106) -> L2 Switch/FW     ext-svi                    802.1Q       Caveated / Release-Dependent\nVirtual Router / Dynamic Attachment       Floating SVI (VirtualLIfP) 802.1Q       No (Use BGP/OSPF timers)\n```'
        },
        {
          title: 'Правило ізоляції Loopback і Router-ID для кількох L3Out',
          detail: 'Якщо в `VRF-PROD` працюють одночасно `L3OUT-WAN-BGP` і `L3OUT-FW-INET` на `Node 115`, задання `rtrId: 10.255.115.1` із `rtrIdLoopBack: yes` в обох L3Out викликає колізію IP (`F1426`). Призначайте унікальний `/32` (`10.255.115.1` проти `10.255.115.11`) або вимикайте `rtrIdLoopBack: no` на вторинних L3Out.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: узгодьте режим інтерфейсу (`l3-port`, `sub-interface` чи `ext-svi`) та `MTU` (`9000` проти `1500`) з `WAN-RTR-01/02`. Застереження щодо релізів: у Cisco Nexus 9000 ACI Mode **`sub-interface` заборонений поверх vPC**, а **BFD поверх `ext-svi` на vPC** має апаратні/версійні обмеження (звіряйтеся з матрицею `APIC 6.0(x)`). Операційний ризик: зміна `ifInstT` на активному L3Out миттєво перериває фізичний L3-інтерфейс і скидає WAN-сесії.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: не змінюйте `ifInstT` на живому лінку напряму — розгорніть новий `l3extLIfP` на резервному `ALPHA-BL-106` (`Node 116`) або вільному порту (`Eth1/48`), поки `Node 115` тримає трафік. У разі збою вимкніть чи видаліть підготовлений `l3extLIfP` на `Node 116` без впливу на `Node 115`.'
        }
      ],
      cliTitles: [
        'Перевірка Logical Node Profile, прапорця rtrIdLoopBack та Interface Profile на APIC (Simulated evidence)',
        'Перевірка конкретних субінтерфейсів, loopback-ів та інкапсуляції на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `l3extRsNodeL3OutAtt` показує `Node 115` (`rtrId: 10.255.115.1`, `rtrIdLoopBack: yes`) і `Node 116` (`rtrId: 10.255.116.1`, `rtrIdLoopBack: yes`); `l3extRsPathL3OutAtt` підтверджує `ifInstT: sub-interface` на `Eth1/47` (`vlan-3901`) та `Eth1/48` (`vlan-3902`). На `ALPHA-BL-105` команда `show ip interface brief` показує активні `lo1` (`10.255.115.1/32`) та `eth1/47.3901` (`10.254.1.2/30`) у `VRF-PROD`.',
      comparisonTable: {
        title: 'Порівняння типів інтерфейсів ACI L3Out (`l3extRsPathL3OutAtt` і `l3extVirtualLIfP`)',
        headers: ['Атрибут', 'Routed (`l3-port`)', 'Sub-Interface (`sub-interface`)', 'External SVI (`ext-svi`)', 'Floating SVI (`l3extVirtualLIfP`)'],
        rows: [
          ['Тег 802.1Q VLAN', 'Ні (нетегований L3)', 'Так (`encap: vlan-3901`)', 'Так (`encap: vlan-3901`)', 'Так (динамічний anchor)'],
          ['Підтримувана топологія', 'Фізичний порт / LACP PC', 'Фізичний порт / LACP PC', 'Порт / PC / **vPC**', 'Гіпервізор / динамічний вузол'],
          ['Кілька тенантів на порту', 'Ні (1 VRF на порт)', 'Так (окремий субінтерфейс)', 'Так (транк + SVI на VRF)', 'Так (Floating IP на L3Out)'],
          ['Модель IP-адресації', '1 IP на leaf-порт/PC', '1 IP на субінтерфейс', 'Side A/B IP на кожен leaf', 'Floating IP + Anchor Node'],
          ['Підтримка BFD', 'Повна', 'Повна', 'Без vPC ок; на vPC з обмеженнями', 'Не підтримується']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC відхиляє розгортання L3Out sub-interface з помилкою несумісності з vPC на ALPHA-BL-105/106',
          causes: [
            '`l3extRsPathL3OutAtt` налаштований як `ifInstT: sub-interface`, але вказує на vPC policy group (`vpc-BL-115-116`) замість одиночного порту чи звичайного PC.',
            'Зовнішній комутатор налаштовано на L2 vPC/MLAG, тоді як L3Out очікує незалежні L3-субінтерфейси.'
          ],
          resolution: [
            'Розділіть vPC на незалежні маршрутизовані `sub-interface` лінки (`Node 115 Eth1/47` -> `WAN-RTR-01`, `Node 116 Eth1/47` -> `WAN-RTR-02`) або переведіть `ifInstT` на `ext-svi` з окремими Side A/B IP.',
            'Перевірте `VP-L3OUT-STATIC` та `show port-channel summary`.'
          ]
        },
        {
          symptom: 'Створення другого L3Out у VRF-PROD викликає помилку конфлікту IP-адрес на loopback Node 115',
          causes: [
            'Обидва L3Out у `VRF-PROD` мають однаковий `rtrId: 10.255.115.1` із `rtrIdLoopBack: yes`.',
            'Прапорець `rtrIdLoopBack: yes` створює реальний інтерфейс `loopback`, тому двічі одну адресу в одному VRF створити неможливо.'
          ],
          resolution: [
            'Змініть `rtrIdLoopBack` на `no` у другому L3Out (якщо піринг іде через IP лінку) або призначте унікальний `/32` (`10.255.115.11`).',
            'Переконайтеся через `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD`, що адреси `lo` на `Node 115` не перетинаються.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому точна операційна різниця між прапорцем `rtrIdLoopBack: yes` та `no` у профілі вузла L3Out?',
          a: 'B1-B2: За значення `yes` ACI використовує адресу як Router ID і створює реальний досяжний інтерфейс loopback у VRF; за `no` — лише як ідентифікатор протоколу без створення IP-інтерфейсу. Деталі Senior: На `Node 115` `rtrIdLoopBack: yes` (`10.255.115.1`) створює конкретний `loopback` у `VRF-PROD`, необхідний для eBGP loopback-пірингу чи діагностичних пінгів, але спричиняє конфлікт IP (`F1426`), якщо другий L3Out у тому самому VRF повторить `10.255.115.1` із `yes`. Використання `no` (або унікальних `/32`) запобігає колізіям. Уточнення: Чи можна мати кілька loopback-ів на одному вузлі в L3Out? Так, через дочірні обʼєкти `l3extLoopBackIfP`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому External SVI (`ext-svi`) працює поверх vPC, а Routed Sub-Interface (`sub-interface`) — ні?',
          a: 'B1-B2: vPC — це багатошасійний агрегат L2 для транків VLAN до SVI, тоді як маршрутизований субінтерфейс — чистий L3-інтерфейс на одному комутаторі. Деталі Senior: Для зовнішнього пристрою пара `ALPHA-BL-105/106` у vPC виглядає як один L2-комутатор, тому L3-термінація вимагає VLAN SVI (`ext-svi` з окремими IP Side A і Side B на кожному Border Leaf). Для незалежних маршрутизаторів на кшталт `WAN-RTR-01/02` краще застосовувати не-vPC `sub-interface` чи `l3-port`, уникаючи транзиту по vPC peer-link та обмежень BFD. Уточнення: Який ризик має OSPF поверх vPC `ext-svi`? Непередбачуваний транзит через peer-link і залежні від релізу обмеження BFD.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли варто обрати Floating SVI (`l3extVirtualLIfP`) замість стандартного `ext-svi`?',
          a: 'B1-B2: Коли зовнішній маршрутизатор є віртуальною машиною або динамічним пристроєм, що мігрує між хостами ESXi без статичної привʼязки до порту leaf. Деталі Senior: Стандартний `ext-svi` вимагає фіксованих `l3extRsPathL3OutAtt` шляхів на конкретних портах або vPC (`Node 115/Eth1/47`). Floating SVI привʼязується до VMM/Physical домену й Anchor Nodes (`Node 115/116`), дозволяючи ACI динамічно вивчати MAC віртуального роутера (NSX / CSR) під `VCENTER-ALPHA-01`. Уточнення: Чи підтримує Floating SVI протокол BFD? Ні, BFD на Floating SVI не підтримується; налаштовуйте таймери BGP/OSPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Колега пропонує запустити спільний порт 100G на Node 115 як `l3-port` для TEN-PRODUCTION і згодом додати на нього другий тенант. Чому це вимагатиме повної перебудови?',
          a: 'B1-B2: `l3-port` не має тегування VLAN, тому весь фізичний інтерфейс жорстко закріплюється за одним VRF і не може розділятися між тенантами. Деталі Senior: Перехід з `l3-port` на `sub-interface` для одночасного обслуговування `TEN-PRODUCTION` (`vlan-3901`) та `TEN-DEVELOPMENT` (`vlan-3902`) вимагає зняття активного фізичного L3-інтерфейсу на `Node 115` під час вікна робіт. Завжди закладайте `sub-interface` (`802.1Q`) з першого дня там, де можлива багатотенантність на спільних аплінках (`VP-L3OUT-STATIC`). Уточнення: Чи знижує інкапсуляція `sub-interface` пропускну здатність на FX3? Ні, тегування 802.1Q виконується на повній швидкості лінії.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння прапорців `rtrIdLoopBack` та вибору Sub-Interface проти SVI на ALPHA-BL-105/106',
        objectives: [
          'Порівняти створення конкретного інтерфейсу `loopback` між `rtrIdLoopBack: yes` і `no` у `VRF-PROD`.',
          'Перевірити програмування `sub-interface` (`vlan-3901`) на `Node 115 Eth1/47` проти обмежень `ext-svi` поверх vPC.'
        ],
        steps: [
          'Перегляньте `l3extRsNodeL3OutAtt` для `Node 115` через `moquery` і звірте з `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD`.',
          'Перевірте `l3extRsPathL3OutAtt` (`ifInstT: sub-interface`, `encap: vlan-3901`) та `show interface ethernet 1/47.3901` на `ALPHA-BL-105`.',
          'Перевірте додавання другого L3Out у `VRF-PROD` із `rtrIdLoopBack: no` проти унікального `rtrId` для уникнення конфлікту.'
        ]
      }
    },
    {
      title: 'Profile węzłów i interfejsów (l3extLNodeP / l3extLIfP), flagi Router ID (Loopback) oraz wybór Routed/Subint/SVI',
      designBrief:
        'Skonfiguruj l3extLNodeP, Router ID z jawnymi flagami Loopback vs non-Loopback oraz typy interfejsów l3extLIfP (l3-port, sub-interface, ext-svi, Floating SVI) na ALPHA-BL-105/106 bez pułapek vPC i BFD.',
      overview:
        'Wewnątrz `l3extOut` obiekty **Logical Node Profiles (`l3extLNodeP`)** wskazują przełączniki Border Leaf (`Node 115` i `Node 116`) oraz ich **Router ID (`rtrId`)**, natomiast **Logical Interface Profiles (`l3extLIfP`)** przypinają porty fizyczne, Port-Channele lub vPC i definiują adresację IP oraz enkapsulację L3. Dwa subtelne ustawienia w APIC wywołują częste awarie: flaga **`Use Router ID as Loopback` (`rtrIdLoopBack`)** w `l3extRsNodeL3OutAtt` oraz właściwy wybór między **Routed Interface (`l3-port`)**, **Routed Sub-Interface (`sub-interface`)**, **SVI (`ext-svi`)** a **Floating SVI (`l3extVirtualLIfP`)**. Wybór `sub-interface` na vPC lub kolizja `rtrIdLoopBack` w tym samym VRF powoduje konflikty IP lub błędy wdrożenia.',
      keyConcepts: [
        {
          term: '`rtrId` vs `rtrIdLoopBack` (`yes` vs `no`) i jawne Loopback (`l3extLoopBackIfP`)',
          detail: 'W `l3extRsNodeL3OutAtt` ustawienie `rtrIdLoopBack: yes` ustawia Router ID dla BGP/OSPF ORAZ tworzy rzeczywisty interfejs `loopback` w `VRF-PROD` (przydatne przy eBGP multihop, ale powoduje konflikt przy powieleniu w drugim L3Out w tym samym VRF!). Wartość `rtrIdLoopBack: no` używa adresu wyłącznie jako 32-bitowego ID protokołu bez tworzenia interfejsu IP.'
        },
        {
          term: 'Routed Interface (`l3-port`) vs Routed Sub-Interface (`sub-interface`)',
          detail: '**Routed Interface (`l3-port`)** przełącza port (`Eth1/47`) lub LACP PC w czysty tryb L3 (`no switchport`) bez tagu VLAN. **Routed Sub-Interface (`sub-interface`)** dodaje tagowanie 802.1Q (`vlan-3901`) na `Eth1/47.3901`, umożliwiając współdzielenie łącza `100G` przez wiele VRF — lecz **wyłącznie na porcie fizycznym lub PC, nigdy na vPC**.'
        },
        {
          term: 'External SVI (`ext-svi`) i ograniczenia wdrożeń vPC',
          detail: '**External SVI (`ext-svi`)** tworzy interfejs VLAN w VRF (`interface vlan 3901`) na trunku Access/PC/vPC. `ext-svi` to **jedyny standardowy typ `l3extRsPathL3OutAtt` dopuszczalny na vPC** (`ALPHA-BL-105` + `ALPHA-BL-106`), wymaga jednak unikalnych adresów IP `Side A` / `Side B` i ma zastrzeżenia wydaniowe dla routingu dynamicznego i BFD.'
        },
        {
          term: 'Floating SVI (`l3extVirtualLIfP`) dla routerów wirtualnych',
          detail: 'Dla wirtualnych routerów na hiperwizorach (NSX/CSR1000v) **Floating SVI** pomija statyczne powiązania `Node/Port`, używając Anchor Node + Floating IP (`10.10.250.254/24`) + domeny (`VMM` lub `Physical`), aby ACI dynamicznie uczyło się MAC routera wirtualnego.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz zgodności typów interfejsów na ALPHA-BL-105/106',
          detail:
            'Dobór `l3extRsPathL3OutAtt` (`ifInstT`) na `ALPHA-BL-105/106`:\n```\nPHYSICAL TOPOLOGY                         ALLOWED L3OUT TYPE         VLAN TAG?    BFD SUPPORT (6.0(x))\n-----------------------------------------------------------------------------------------------------\nSingle Port / PC -> WAN-RTR-01            l3-port                    Untagged     Yes (Routed)\nSingle Port / PC (Shared Multi-Tenant)    sub-interface              802.1Q       Yes (Sub-Int)\nvPC Pair (BL-105/106) -> L2 Switch/FW     ext-svi                    802.1Q       Caveated / Release-Dependent\nVirtual Router / Dynamic Attachment       Floating SVI (VirtualLIfP) 802.1Q       No (Use BGP/OSPF timers)\n```'
        },
        {
          title: 'Zasada izolacji Loopback i Router-ID dla wielu L3Out',
          detail: 'Gdy w `VRF-PROD` działają równocześnie `L3OUT-WAN-BGP` i `L3OUT-FW-INET` na `Node 115`, ustawienie `rtrId: 10.255.115.1` z `rtrIdLoopBack: yes` w obu L3Out wywołuje kolizję IP (`F1426`). Przydzielaj unikalny adres `/32` (`10.255.115.1` vs `10.255.115.11`) lub ustaw `rtrIdLoopBack: no` na kolejnych L3Out.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: uzgodnij tryb interfejsu (`l3-port`, `sub-interface` lub `ext-svi`) oraz `MTU` (`9000` vs `1500`) z `WAN-RTR-01/02`. Zastrzeżenia wydaniowe: w Cisco Nexus 9000 ACI Mode **`sub-interface` jest zablokowany na vPC**, a **BFD na `ext-svi` nad vPC** ma ograniczenia sprzętowe i wydaniowe (sprawdź macierz `APIC 6.0(x)`). Ryzyko operacyjne: zmiana `ifInstT` na produkcyjnym L3Out natychmiast zrywa interfejs L3 i sesje WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nie konwertuj `ifInstT` bezpośrednio na działającym łączu — przygotuj nowy `l3extLIfP` na zapasowym `ALPHA-BL-106` (`Node 116`) lub wolnym porcie (`Eth1/48`), gdy `Node 115` przenosi ruch. W razie problemu wyłącz lub usuń testowy `l3extLIfP` na `Node 116` bez wpływu na `Node 115`.'
        }
      ],
      cliTitles: [
        'Inspekcja Logical Node Profile, flagi rtrIdLoopBack i Interface Profile na APIC (Simulated evidence)',
        'Weryfikacja konkretnych podinterfejsów, loopbacków i enkapsulacji na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `l3extRsNodeL3OutAtt` pokazuje `Node 115` (`rtrId: 10.255.115.1`, `rtrIdLoopBack: yes`) oraz `Node 116` (`rtrId: 10.255.116.1`, `rtrIdLoopBack: yes`); `l3extRsPathL3OutAtt` potwierdza `ifInstT: sub-interface` na `Eth1/47` (`vlan-3901`) i `Eth1/48` (`vlan-3902`). Na `ALPHA-BL-105` polecenie `show ip interface brief` wyświetla aktywne `lo1` (`10.255.115.1/32`) oraz `eth1/47.3901` (`10.254.1.2/30`) w `VRF-PROD`.',
      comparisonTable: {
        title: 'Porównanie typów interfejsów ACI L3Out (`l3extRsPathL3OutAtt` i `l3extVirtualLIfP`)',
        headers: ['Atrybut', 'Routed (`l3-port`)', 'Sub-Interface (`sub-interface`)', 'External SVI (`ext-svi`)', 'Floating SVI (`l3extVirtualLIfP`)'],
        rows: [
          ['Tag 802.1Q VLAN', 'Nie (nietagowany L3)', 'Tak (`encap: vlan-3901`)', 'Tak (`encap: vlan-3901`)', 'Tak (dynamiczny anchor)'],
          ['Obsługiwana topologia', 'Port fizyczny / LACP PC', 'Port fizyczny / LACP PC', 'Port / PC / **vPC**', 'Hiperwizor / węzeł dynamiczny'],
          ['Wiele dzierżawców na porcie', 'Nie (1 VRF na port)', 'Tak (osobny sub-interface)', 'Tak (trunk + SVI na VRF)', 'Tak (Floating IP na L3Out)'],
          ['Model adresacji IP', '1 IP na port/PC leafa', '1 IP na sub-interface', 'Side A/B IP na każdy leaf', 'Floating IP + Anchor Node'],
          ['Wsparcie BFD', 'Pełne', 'Pełne', 'Bez vPC ok; na vPC z zastrzeżeniem', 'Nieobsługiwane']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC odrzuca wdrożenie L3Out sub-interface z błędem niezgodności z vPC na ALPHA-BL-105/106',
          causes: [
            '`l3extRsPathL3OutAtt` ustawiono na `ifInstT: sub-interface`, lecz przypisano do vPC policy group (`vpc-BL-115-116`) zamiast pojedynczego portu lub zwykłego PC.',
            'Zewnętrzny przełącznik używa L2 vPC/MLAG, podczas gdy L3Out wymaga niezależnych podinterfejsów L3.'
          ],
          resolution: [
            'Rozdziel vPC na niezależne trasowane łącza `sub-interface` (`Node 115 Eth1/47` -> `WAN-RTR-01`, `Node 116 Eth1/47` -> `WAN-RTR-02`) albo zmień `ifInstT` na `ext-svi` z unikalnymi adresami Side A/B.',
            'Sprawdź `VP-L3OUT-STATIC` oraz `show port-channel summary`.'
          ]
        },
        {
          symptom: 'Utworzenie drugiego L3Out w VRF-PROD wywołuje błąd konfliktu adresów IP na loopbacku Node 115',
          causes: [
            'Oba L3Out w `VRF-PROD` mają ten sam `rtrId: 10.255.115.1` z flagą `rtrIdLoopBack: yes`.',
            'Flaga `rtrIdLoopBack: yes` tworzy konkretny interfejs `loopback`, więc ten sam adres nie może wystąpić dwukrotnie w jednym VRF.'
          ],
          resolution: [
            'Ustaw `rtrIdLoopBack: no` w drugim L3Out (jeśli peering biegnie po adresach łącza) albo przydziel unikalny `/32` (`10.255.115.11`).',
            'Zweryfikuj przez `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD`, że adresy `lo` na `Node 115` są rozłączne.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest dokładna różnica operacyjna między flagą `rtrIdLoopBack: yes` a `no` w profilu węzła L3Out?',
          a: 'B1-B2: Przy wartości `yes` ACI używa adresu jako Router ID i tworzy osiągalny interfejs loopback w VRF; przy `no` — wyłącznie jako identyfikator protokołu bez tworzenia interfejsu IP. Szczegóły Senior: Na `Node 115` `rtrIdLoopBack: yes` (`10.255.115.1`) powołuje konkretny `loopback` w `VRF-PROD`, potrzebny do eBGP multihop lub testów ping, lecz powoduje błąd kolizji IP (`F1426`), jeśli drugi L3Out w tym samym VRF powieli `10.255.115.1` z `yes`. Użycie `no` (lub osobnych `/32`) eliminuje konflikty. Dopytanie: Czy jeden węzeł w L3Out może mieć wiele loopbacków? Tak, przez obiekty podrzędne `l3extLoopBackIfP`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego External SVI (`ext-svi`) działa na vPC, a Routed Sub-Interface (`sub-interface`) już nie?',
          a: 'B1-B2: vPC to wieloobudowowy agregat warstwy 2 przenoszący trunki VLAN do SVI, podczas gdy trasowany podinterfejs jest czystym interfejsem warstwy 3 przypisanym do jednego przełącznika. Szczegóły Senior: Dla urządzenia zewnętrznego para `ALPHA-BL-105/106` w vPC zachowuje się jak jeden przełącznik L2, więc terminacja L3 wymaga SVI (`ext-svi` z osobnymi IP Side A i Side B na każdym Border Leaf). Do routerów takich jak `WAN-RTR-01/02` zaleca się łącza non-vPC `sub-interface` lub `l3-port`, by uniknąć tranzytu przez vPC peer-link i ograniczeń BFD. Dopytanie: Jakie ryzyko niesie OSPF na vPC `ext-svi`? Asymetryczny tranzyt przez peer-link oraz ograniczenia BFD zależne od wydania.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy należy wybrać Floating SVI (`l3extVirtualLIfP`) zamiast standardowego `ext-svi`?',
          a: 'B1-B2: Gdy zewnętrzny router jest maszyną wirtualną lub urządzeniem dynamicznym mogącym przemieszczać się między hostami ESXi bez stałych portów leaf. Szczegóły Senior: Zwykły `ext-svi` wymaga statycznych powiązań `l3extRsPathL3OutAtt` do znanych portów lub vPC (`Node 115/Eth1/47`). Floating SVI wiąże się z domeną VMM/Physical i Anchor Nodes (`Node 115/116`), pozwalając ACI dynamicznie uczyć się adresu MAC wirtualnego routera (NSX / CSR) pod `VCENTER-ALPHA-01`. Dopytanie: Czy Floating SVI obsługuje BFD? Nie, BFD jest nieobsługiwane na Floating SVI; polegaj na timerach BGP/OSPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Kolega proponuje uruchomić wspólny port 100G na Node 115 jako `l3-port` dla TEN-PRODUCTION i później dodać tam drugiego dzierżawcę. Dlaczego wymusi to przerwę i przeprojektowanie?',
          a: 'B1-B2: `l3-port` nie ma tagowania VLAN, przez co cały interfejs fizyczny jest na stałe przypisany do jednego VRF i nie może obsługiwać wielu dzierżawców. Szczegóły Senior: Konwersja `l3-port` na `sub-interface`, by obsłużyć `TEN-PRODUCTION` (`vlan-3901`) i `TEN-DEVELOPMENT` (`vlan-3902`), zrywa aktywny interfejs L3 na `Node 115` w oknie serwisowym. Zawsze stosuj `sub-interface` (`802.1Q`) od pierwszego dnia wszędzie tam, gdzie możliwe jest współdzielenie uplinków (`VP-L3OUT-STATIC`). Dopytanie: Czy enkapsulacja `sub-interface` obniża wydajność na przełącznikach FX3? Nie, tagowanie 802.1Q działa sprzętowo z pełną prędkością łącza.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie flag `rtrIdLoopBack` oraz wyboru Sub-Interface vs SVI na ALPHA-BL-105/106',
        objectives: [
          'Zaobserwować tworzenie konkretnego interfejsu `loopback` między `rtrIdLoopBack: yes` i `no` w `VRF-PROD`.',
          'Zweryfikować programowanie `sub-interface` (`vlan-3901`) na `Node 115 Eth1/47` wobec ograniczeń `ext-svi` na vPC.'
        ],
        steps: [
          'Zbadaj `l3extRsNodeL3OutAtt` dla `Node 115` przez `moquery` i porównaj z `show ip interface brief vrf TEN-PRODUCTION:VRF-PROD`.',
          'Sprawdź `l3extRsPathL3OutAtt` (`ifInstT: sub-interface`, `encap: vlan-3901`) oraz `show interface ethernet 1/47.3901` na `ALPHA-BL-105`.',
          'Przetestuj dodanie drugiego L3Out w `VRF-PROD` z `rtrIdLoopBack: no` vs unikalnym `rtrId`, potwierdzając brak kolizji.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-l3out-extepg-classification-scopes
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-extepg-classification-scopes',
    {
      title: 'Класифікація External EPG (l3extInstP) проти контролю маршрутів (import-security, export/import-rtctrl, shared) та правило LPM',
      designBrief:
        'Усуньте найпоширенішу помилку в ACI L3Out, чітко розмежувавши класифікацію безпеки l3extSubnet (import-security), прапорці маршрутизації (export-rtctrl, import-rtctrl, shared-rtctrl, shared-security) та правило Longest Prefix Match (LPM).',
      overview:
        'Матриця прапорців **External EPG (`l3extInstP`) Subnet Scope (`l3extSubnet`)** — найчастіше джерело непорозумінь в APIC. Інженери помилково вважають, що додавання `172.16.0.0/12` в `EXTEPG-CORP-WAN` автоматично приймає чи оголошує маршрути BGP, або ж сприймають `0.0.0.0/0` у `External Subnets for External EPG` як шаблон маршрутизації. Насправді **класифікація External EPG — це виключно механізм тегування безпеки в площині даних (`pcTag`/`sclass`), повністю відокремлений від керування маршрутами RIB**. Ба більше, ACI оцінює `import-security` префікси за правилом **Longest Prefix Match (LPM)** одразу для **всіх External EPG усередині VRF**, тому `/24` або `/12` в одному External EPG перекриває `0.0.0.0/0` в іншому, незалежно від вхідного L3Out.',
      keyConcepts: [
        {
          term: '`import-security` (External Subnets for External EPG) != Маршрутизація',
          detail: 'Прапорець **External Subnets for the External EPG (`import-security`)** програмує апаратні записи TCAM `actrlPfxEntry` для призначення `pcTag` зовнішнім IP у контрактах (`CON-WAN-TO-WEB`). Він НІКОЛИ не змушує Border Leaf оголошувати префікс до `WAN-RTR-01` і НІКОЛИ не фільтрує вхідні маршрути BGP/OSPF.'
        },
        {
          term: 'Прапорці контролю маршрутів `import-rtctrl` і `export-rtctrl`',
          detail: '**Export Route Control (`export-rtctrl`)** дозволяє оголошувати внутрішні чи транзитні маршрути з L3Out. **Import Route Control (`import-rtctrl`)** фільтрує отримані префікси BGP/OSPF перед потраплянням у VRF RIB — **лише якщо на `l3extOut` явно увімкнено `Import Route Control Enforcement`** (за замовчуванням вимкнено).'
        },
        {
          term: '`shared-rtctrl` та `shared-security` для Shared L3Out між VRF',
          detail: 'Коли `L3OUT-SHARED-WAN` у `VRF-SHARED` обслуговує `VRF-PROD` і `VRF-DEV`, прапорець **`shared-rtctrl`** передає маршрут у таблицю маршрутизації споживача, а **`shared-security`** експортує відображення префікса на `pcTag` у VRF споживача для спрацювання глобальних контрактів.'
        },
        {
          term: 'Правило LPM на рівні всього VRF та пастка перекриття',
          detail: 'Усередині `VRF-PROD`, якщо `EXTEPG-INTERNET` має `0.0.0.0/0` (`import-security`), а `EXTEPG-CORP-WAN` — `172.16.0.0/12`, пакет із `172.16.50.10` отримає `pcTag` `EXTEPG-CORP-WAN` (`/12` > `/0`), навіть якщо зайшов через Internet L3Out! Два External EPG в одному VRF **не можуть** мати ідентичний префікс `import-security`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шестиетапний конвеєр: контроль маршрутів проти класифікації безпеки',
          detail:
            'Шлях пакета `172.16.50.10` -> `EPG-WEB` (`10.101.1.10`) у `VRF-PROD`:\n```\n1. Route Advertisement : WAN-RTR-01 sends 172.16.0.0/12 via eBGP\n2. Route Acceptance    : Node 115 BGP inbound route-map / Import Route Control checks prefix\n3. Route Installation  : 172.16.0.0/12 enters VRF-PROD RIB -> Spine RR -> Node 111 RIB\n4. ExtEPG Classification: LPM matches 172.16.0.0/12 (import-security) -> EXTEPG-CORP-WAN pcTag\n5. Security Policy     : TCAM checks zoning-rule (EXTEPG-CORP-WAN pcTag -> EPG-WEB pcTag, TCP/443)\n6. Forwarding          : L3 rewrite + iVXLAN encap to Node 111 TEP -> EPG-WEB endpoint\n```'
        },
        {
          title: 'Довідник прапорців `l3extSubnet.scope`',
          detail: 'У полі `scope` обʼєкта `l3extSubnet` комбінуються: `import-security` (класифікація контрактів), `export-rtctrl` (фільтр вихідного оголошення), `import-rtctrl` (фільтр вхідного RIB при активному `rtctrlEnforce: import`), `shared-rtctrl` (між-VRF витік маршруту), `shared-security` (між-VRF поширення `pcTag`), а також `aggregate-export`, `aggregate-import` і `aggregate-shared` для агрегатного `0.0.0.0/0`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед призначенням `0.0.0.0/0` (`import-security`) будь-якому External EPG проінвентаризуйте всі зовнішні CIDR у `VRF-PROD`, що потребують окремих контрактів. Операційний ризик: додавання `0.0.0.0/0` (`import-security`) до `EXTEPG-CORP-WAN` як тимчасового обходу миттєво охоплює весь Інтернет і партнерські мережі контрактом `CON-WAN-TO-WEB` та блокує створення іншого `0.0.0.0/0` External EPG у `VRF-PROD`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: не видаляйте активний `import-security` CIDR (`172.16.0.0/12`) без перевірки наявності `0.0.0.0/0` резервного External EPG. Щоб звузити надто широкий `0.0.0.0/0` External EPG без переривання, спершу створіть вузький `172.16.0.0/12` `l3extInstP` із `CON-WAN-TO-WEB` (LPM безшовно перемкне трафік на нього), а потім обмежуйте `0.0.0.0/0`.'
        }
      ],
      cliTitles: [
        'Перевірка підмереж External EPG, прапорців scope і режиму enforceRtctrl на APIC (Simulated evidence)',
        'Перевірка апаратної таблиці префіксів pcTag та правил TCAM на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` показує `EXTEPG-CORP-WAN` із `172.16.0.0/12` (`scope: import-security`) та `L3OUT-WAN-BGP` із `enforceRtctrl: export`. На `ALPHA-BL-105` команда `show system internal actrl prefix` зіставляє `172.16.0.0/12` із `pcTag` `49154`, а `show zoning-rule` підтверджує правило `permit` до `EPG-WEB` для `TCP/443`.',
      comparisonTable: {
        title: 'Розділення функцій прапорців `l3extSubnet` в ACI',
        headers: ['Прапорець Scope', 'Назва в APIC UI', 'Площина впливу', 'Потребує додаткової умови?'],
        rows: [
          ['`import-security`', 'External Subnets for the External EPG', 'Класифікація безпеки (`pcTag` через LPM)', 'Так: Контракт (`vzBrCP`) на `l3extInstP`'],
          ['`export-rtctrl`', 'Export Route Control Subnet', 'Вихідне оголошення маршрутів', 'BD `public` + `fvRsBDToOut` (або транзит)'],
          ['`import-rtctrl`', 'Import Route Control Subnet', 'Вхідне прийняття маршрутів у VRF RIB', 'Так: Увімкнути `Import Route Control Enforcement`'],
          ['`shared-rtctrl`', 'Shared Route Control Subnet', 'Між-VRF витік маршруту в RIB', 'Так: Контракт `global`/`tenant`'],
          ['`shared-security`', 'Shared Security Import Subnet', 'Між-VRF класифікація `pcTag` у TCAM', 'Так: Контракт + `shared-rtctrl`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер додає 172.16.0.0/12 з import-rtctrl до EXTEPG-CORP-WAN, щоб заблокувати 192.168.0.0/16 від WAN-RTR-01, але 192.168.0.0/16 все одно потрапляє в RIB VRF-PROD',
          causes: [
            '`L3OUT-WAN-BGP` має `enforceRtctrl: export` (типово для ACI), тому прапорці `import-rtctrl` ігноруються вхідним фільтром BGP.',
            'Без увімкненого `Import Route Control Enforcement` усі прийняті протоколом маршрути потрапляють у RIB.'
          ],
          resolution: [
            'Увімкніть `Import Route Control Enforcement` (`enforceRtctrl: export,import`) на `L3OUT-WAN-BGP` після перевірки, що всі потрібні WAN-префікси покриті `import-rtctrl`.',
            'Переконайтеся, що `show ip route vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` відхилив `192.168.0.0/16`.'
          ]
        },
        {
          symptom: 'Трафік з 172.16.50.10 через другий Internet L3Out несподівано спрацьовує за контрактом CON-WAN-TO-WEB замість блокування на EXTEPG-INTERNET',
          causes: [
            'Класифікація `import-security` оцінюється **на рівні всього VRF** через LPM, а не ізольовано на окремому L3Out.',
            'Оскільки `172.16.0.0/12` на `EXTEPG-CORP-WAN` специфічніший за `0.0.0.0/0` на `EXTEPG-INTERNET`, `Node 115` присвоює `pcTag` `EXTEPG-CORP-WAN`.'
          ],
          resolution: [
            'Налаштуйте антиспуфінг / uRPF на периметровому фаєрволі (`FW-ALPHA-HA`), щоб відкидати RFC 1918 (`172.16.0.0/12`) із зовнішнього Інтернету.',
            'Перегляньте всі записи `import-security` у `VRF-PROD` або винесіть `L3OUT-INET` у окремий DMZ VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо видалити 172.16.0.0/12 з EXTEPG-CORP-WAN (import-security), чи вилучить ALPHA-BL-105 цей маршрут із таблиці BGP?',
          a: 'B1-B2: Ні, видалення `import-security` лише припиняє класифікацію `172.16.0.0/12` у `EXTEPG-CORP-WAN` для контрактів; маршрут лишається в таблиці маршрутизації VRF. Деталі Senior: `import-security` керує таблицею `actrlPfxEntry` (`pcTag`), тоді як BGP RIB визначається сусідством і `import-rtctrl` (за активного `enforceRtctrl: import`). Після видалення `import-security` пакети впадуть у некласифікований `pcTag` або перейдуть під `0.0.0.0/0` External EPG, а `show ip route` далі показуватиме `172.16.0.0/12`. Уточнення: Де виконується перевірка контракту? На Border Leaf на вході, якщо `pcTag` призначення відомий, або на Compute Leaf на виході.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому не можна додати 0.0.0.0/0 із прапорцем import-security до двох різних External EPG в одному VRF-PROD?',
          a: 'B1-B2: Оскільки класифікація External EPG використовує єдину таблицю зіставлення префікса на тег у межах усього VRF, два записи `0.0.0.0/0` створюють неоднозначність, яку APIC відхиляє. Деталі Senior: Апаратний TCAM однозначно відображає зовнішній префікс у `VRF-PROD` на один `pcTag` за правилом LPM. Два однакових `/0` у `L3OUT-WAN-BGP` та `L3OUT-INET` одного VRF спричиняють помилку перекриття (`F1426`). Уточнення: Як розділити політики для двох зовнішніх підключень із дефолтом? Рознести їх у різні VRF або задати конкретні CIDR (`172.16.0.0/12` vs `0.0.0.0/0`), щоб LPM розділив їх чітко.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Який сенс ставити одночасно `export-rtctrl` та `import-security` на одному префіксі всередині `l3extSubnet`?',
          a: 'B1-B2: `import-security` тегує трафік для контрактів, а `export-rtctrl` дозволяє оголошувати цей префікс назовні через L3Out. Деталі Senior: Зазвичай внутрішні підмережі BD (`10.101.1.0/24`) експортуються через `fvBD` (`public`) + `fvRsBDToOut`, тож `export-rtctrl` на `l3extInstP` потрібен переважно для **транзитної маршрутизації** між двома L3Out або явних карт експорту. Додавати внутрішні BD-мережі до `import-security` зовнішнього EPG небезпечно через ризик підміни адрес зовні. Уточнення: Що додає `aggregate-export`? Перетворює `0.0.0.0/0` на дозвіл експорту всіх маршрутів VRF замість буквального `/0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер налаштував `172.16.0.0/12` (`import-security`) на `EXTEPG-CORP-WAN`, а `0.0.0.0/0` (`import-security`) — на `EXTEPG-INET` іншого L3Out у `VRF-PROD`. Що станеться, якщо WAN упаде, а трафік з 172.16.50.10 прийде через `L3OUT-INET`?',
          a: 'B1-B2: Через дію LPM на рівні всього VRF незалежно від інтерфейсу входу, `172.16.50.10` із `L3OUT-INET` усе одно класифікується як `EXTEPG-CORP-WAN` і пройде крізь `CON-WAN-TO-WEB`! Деталі Senior: Це класична вразливість єдиного VRF із двома L3Out. Таблиця LPM `VRF-PROD` обирає `/12` поверх `/0`, обходячи логічне розділення периметрів, якщо `FW-ALPHA-HA` не блокує спуфінг RFC 1918 або `L3OUT-INET` не винесено в окремий DMZ VRF. Уточнення: Чи змінює `vzAny` або `Preferred Group` LPM? Ні, `EXTEPG-CORP-WAN` так само отримає свій `pcTag`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка пріоритету LPM та розділення прапорців Scope на `EXTEPG-CORP-WAN`',
        objectives: [
          'Простежити зміну `pcTag` у `actrlPfxEntry` при порівнянні `0.0.0.0/0` та `172.16.0.0/12` із `import-security`.',
          'Переконатися, що `import-security` не змінює `show ip route vrf`, а `import-rtctrl` фільтрує лише за активного `enforceRtctrl: import`.'
        ],
        steps: [
          'Перегляньте прапорці `l3extSubnet` на `EXTEPG-CORP-WAN` через `moquery` та звірте `show system internal actrl prefix`.',
          'Порівняйте `show ip route vrf TEN-PRODUCTION:VRF-PROD` до та після ввімкнення `enforceRtctrl` з `import-rtctrl` на `172.16.0.0/12`.',
          'Перевірте, що `CON-WAN-TO-WEB` (`TCP/443`) пропускає `172.16.50.10` -> `EPG-WEB`, а інші порти падають у TCAM.'
        ]
      }
    },
    {
      title: 'Klasyfikacja External EPG (l3extInstP) vs kontrola tras (import-security, export/import-rtctrl, shared) i zasada LPM',
      designBrief:
        'Wyeliminuj najczęstszy błąd ACI L3Out, wyraźnie rozdzielając klasyfikację bezpieczeństwa l3extSubnet (import-security), flagi sterowania trasami (export-rtctrl, import-rtctrl, shared-rtctrl, shared-security) oraz pierwszeństwo Longest Prefix Match (LPM).',
      overview:
        'Matryca pól wyboru **External EPG (`l3extInstP`) Subnet Scope (`l3extSubnet`)** to najbardziej niezrozumiały ekran w Cisco APIC. Inżynierowie często błędnie zakładają, że wpis `172.16.0.0/12` w `EXTEPG-CORP-WAN` automatycznie akceptuje lub rozgłasza trasy BGP, albo traktują `0.0.0.0/0` w `External Subnets for External EPG` jako maskę routingu. W rzeczywistości **klasyfikacja External EPG jest wyłącznie mechanizmem znakowania bezpieczeństwa w płaszczyźnie danych (`pcTag`/`sclass`), całkowicie niezależnym od sterowania tablicą RIB**. Co więcej, ACI ocenia wpisy `import-security` metodą **Longest Prefix Match (LPM)** w obrębie **wszystkich External EPG w danym VRF**, przez co `/24` lub `/12` w jednym External EPG przesłania `0.0.0.0/0` w drugim niezależnie od interfejsu wejściowego.',
      keyConcepts: [
        {
          term: '`import-security` (External Subnets for External EPG) != Routing',
          detail: 'Zaznaczenie **External Subnets for the External EPG (`import-security`)** programuje wpisy sprzętowe TCAM `actrlPfxEntry`, przypisując zewnętrznym IP identyfikator `pcTag` na potrzeby kontraktów (`CON-WAN-TO-WEB`). NIGDY nie powoduje ono rozgłoszenia prefiksu do `WAN-RTR-01` i NIGDY nie filtruje przychodzących tras BGP/OSPF.'
        },
        {
          term: 'Flagi kontroli tras `import-rtctrl` i `export-rtctrl`',
          detail: '**Export Route Control (`export-rtctrl`)** zezwala na rozgłaszanie tras z danego L3Out. **Import Route Control (`import-rtctrl`)** filtruje przychodzące prefiksy BGP/OSPF do VRF RIB — **wyłącznie wtedy, gdy na `l3extOut` włączono `Import Route Control Enforcement`** (domyślnie wyłączone).'
        },
        {
          term: '`shared-rtctrl` i `shared-security` dla Shared L3Out między VRF',
          detail: 'Gdy `L3OUT-SHARED-WAN` w `VRF-SHARED` obsługuje `VRF-PROD` i `VRF-DEV`, flaga **`shared-rtctrl`** wstrzykuje trasę zewnętrzną do RIB odbiorcy, a **`shared-security`** eksportuje mapowanie prefiksu na `pcTag` do VRF odbiorcy dla globalnych kontraktów.'
        },
        {
          term: 'Zasada LPM w całym VRF i pułapka nakładania prefiksów',
          detail: 'W `VRF-PROD`, jeśli `EXTEPG-INTERNET` ma `0.0.0.0/0` (`import-security`), a `EXTEPG-CORP-WAN` ma `172.16.0.0/12`, pakiet z `172.16.50.10` otrzyma `pcTag` `EXTEPG-CORP-WAN` (`/12` > `/0`), nawet jeśli wszedł przez Internet L3Out! Dwa External EPG w tym samym VRF **nie mogą** mieć identycznego prefiksu `import-security`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sześcioetapowy potok: kontrola tras vs klasyfikacja bezpieczeństwa',
          detail:
            'Przepływ pakietu `172.16.50.10` -> `EPG-WEB` (`10.101.1.10`) w `VRF-PROD`:\n```\n1. Route Advertisement : WAN-RTR-01 sends 172.16.0.0/12 via eBGP\n2. Route Acceptance    : Node 115 BGP inbound route-map / Import Route Control checks prefix\n3. Route Installation  : 172.16.0.0/12 enters VRF-PROD RIB -> Spine RR -> Node 111 RIB\n4. ExtEPG Classification: LPM matches 172.16.0.0/12 (import-security) -> EXTEPG-CORP-WAN pcTag\n5. Security Policy     : TCAM checks zoning-rule (EXTEPG-CORP-WAN pcTag -> EPG-WEB pcTag, TCP/443)\n6. Forwarding          : L3 rewrite + iVXLAN encap to Node 111 TEP -> EPG-WEB endpoint\n```'
        },
        {
          title: 'Przewodnik po flagach `l3extSubnet.scope`',
          detail: 'Atrybut `scope` w `l3extSubnet` łączy flagi: `import-security` (klasyfikacja kontraktów), `export-rtctrl` (kontrola rozgłaszania wychodzącego), `import-rtctrl` (filtr RIB przy aktywnym `rtctrlEnforce: import`), `shared-rtctrl` (przeciek trasy między VRF), `shared-security` (propagacja `pcTag` między VRF), oraz `aggregate-export`, `aggregate-import` i `aggregate-shared` dla agregatów `0.0.0.0/0`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed nadaniem `0.0.0.0/0` (`import-security`) jakiemukolwiek External EPG zinwentaryzuj wszystkie zewnętrzne podsieci w `VRF-PROD` wymagające odrębnych kontraktów. Ryzyko operacyjne: dodanie `0.0.0.0/0` (`import-security`) do `EXTEPG-CORP-WAN` jako doraźnego obejścia otwiera kontrakty `CON-WAN-TO-WEB` na cały ruch z zewnątrz i blokuje utworzenie innego External EPG z `0.0.0.0/0` w `VRF-PROD`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nigdy nie usuwaj aktywnego CIDR `import-security` (`172.16.0.0/12`) bez sprawdzenia, czy istnieje zapasowy External EPG `0.0.0.0/0`. Aby bezpiecznie zawęzić zbyt szeroki `0.0.0.0/0` External EPG, najpierw utwórz szczegółowy `172.16.0.0/12` `l3extInstP` i przypnij `CON-WAN-TO-WEB` (LPM płynnie przejmie ruch), a dopiero potem zacieśnij `0.0.0.0/0`.'
        }
      ],
      cliTitles: [
        'Inspekcja podsieci External EPG, flag scope i trybu enforceRtctrl na APIC (Simulated evidence)',
        'Weryfikacja sprzętowej tablicy prefiksów pcTag oraz reguł TCAM na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `EXTEPG-CORP-WAN` z `172.16.0.0/12` (`scope: import-security`) oraz `L3OUT-WAN-BGP` z `enforceRtctrl: export`. Na `ALPHA-BL-105` polecenie `show system internal actrl prefix` mapuje `172.16.0.0/12` na `pcTag` `49154`, a `show zoning-rule` potwierdza wpis `permit` do `EPG-WEB` na `TCP/443`.',
      comparisonTable: {
        title: 'Rozdział ról flag `l3extSubnet` w Cisco ACI',
        headers: ['Flaga Scope', 'Etykieta w APIC UI', 'Płaszczyzna działania', 'Wymaga dodatkowej konfiguracji?'],
        rows: [
          ['`import-security`', 'External Subnets for the External EPG', 'Klasyfikacja bezpieczeństwa (`pcTag` przez LPM)', 'Tak: Kontrakt (`vzBrCP`) na `l3extInstP`'],
          ['`export-rtctrl`', 'Export Route Control Subnet', 'Wychodzące rozgłaszanie tras', 'BD `public` + `fvRsBDToOut` (lub tranzyt)'],
          ['`import-rtctrl`', 'Import Route Control Subnet', 'Przychodząca akceptacja tras do VRF RIB', 'Tak: Włącz `Import Route Control Enforcement`'],
          ['`shared-rtctrl`', 'Shared Route Control Subnet', 'Przeciek trasy w RIB między VRF', 'Tak: Kontrakt `global`/`tenant`'],
          ['`shared-security`', 'Shared Security Import Subnet', 'Klasyfikacja `pcTag` TCAM między VRF', 'Tak: Kontrakt + `shared-rtctrl`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier dodaje 172.16.0.0/12 z flagą import-rtctrl do EXTEPG-CORP-WAN, aby zablokować 192.168.0.0/16 od WAN-RTR-01, lecz 192.168.0.0/16 nadal trafia do RIB VRF-PROD',
          causes: [
            '`L3OUT-WAN-BGP` ma ustawienie `enforceRtctrl: export` (domyślne w ACI), przez co wpisy `import-rtctrl` są ignorowane przez filtrowanie przychodzące BGP.',
            'Bez włączonego `Import Route Control Enforcement` wszystkie trasy zaakceptowane przez protokół trafiają do RIB.'
          ],
          resolution: [
            'Włącz `Import Route Control Enforcement` (`enforceRtctrl: export,import`) na `L3OUT-WAN-BGP`, upewniwszy się najpierw, że wszystkie wymagane prefiksy WAN mają `import-rtctrl`.',
            'Zweryfikuj, że `show ip route vrf TEN-PRODUCTION:VRF-PROD` na `Node 115` odrzucił `192.168.0.0/16`.'
          ]
        },
        {
          symptom: 'Ruch z 172.16.50.10 docierający przez drugi Internet L3Out nieoczekiwanie korzysta z kontraktu CON-WAN-TO-WEB zamiast zostać zablokowanym przez EXTEPG-INTERNET',
          causes: [
            'Klasyfikacja `import-security` działa **w całym VRF** według LPM, a nie ściśle per interfejs L3Out.',
            'Ponieważ `172.16.0.0/12` na `EXTEPG-CORP-WAN` jest bardziej szczegółowe niż `0.0.0.0/0` na `EXTEPG-INET`, `Node 115` przypisuje `pcTag` `EXTEPG-CORP-WAN`.'
          ],
          resolution: [
            'Wdróż filtry anty-spoofingowe / uRPF na zaporze brzegowej (`FW-ALPHA-HA`), aby odrzucać ruch RFC 1918 (`172.16.0.0/12`) ze ścieżek internetowych.',
            'Przejrzyj wszystkie wpisy `import-security` w `VRF-PROD` lub przenieś `L3OUT-INET` do osobnego DMZ VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli usuniesz 172.16.0.0/12 z EXTEPG-CORP-WAN (import-security), czy ALPHA-BL-105 usunie tę trasę z tablicy BGP?',
          a: 'B1-B2: Nie, usunięcie `import-security` przerywa wyłącznie klasyfikację `172.16.0.0/12` do `EXTEPG-CORP-WAN` dla kontraktów; trasa pozostaje w tablicy routingu VRF. Szczegóły Senior: `import-security` zarządza tablicą `actrlPfxEntry` (`pcTag`), podczas gdy BGP RIB zależy od sąsiedztwa oraz `import-rtctrl` (przy włączonym `enforceRtctrl: import`). Po usunięciu `import-security` pakiety wpadną w niesklasyfikowany `pcTag` lub `0.0.0.0/0` External EPG, a `show ip route` nadal pokaże `172.16.0.0/12`. Dopytanie: Gdzie egzekwowany jest kontrakt dla ruchu przychodzącego? Na Border Leaf przy wejściu, jeśli `pcTag` celu jest znany, lub na Compute Leaf przy wyjściu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego nie można umieścić 0.0.0.0/0 z flagą import-security w dwóch różnych External EPG wewnątrz VRF-PROD?',
          a: 'B1-B2: Ponieważ klasyfikacja External EPG korzysta z jednej wspólnej tablicy mapowania prefiksu na znacznik w całym VRF, dwa wpisy `0.0.0.0/0` tworzą konflikt odrzucany przez APIC. Szczegóły Senior: Sprzętowy TCAM musi jednoznacznie przypisać zewnętrzny prefiks w `VRF-PROD` do jednego `pcTag` przez LPM. Dwa identyczne `/0` w `L3OUT-WAN-BGP` i `L3OUT-INET` w tym samym VRF wywołują błąd kolizji (`F1426`). Dopytanie: Jak rozdzielić politykę dla dwóch zewnętrznych bram z trasą domyślną? Rozdzielić VRF-y lub przypisać konkretne podsieci (`172.16.0.0/12` vs `0.0.0.0/0`), aby LPM je rozróżnił.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaki jest sens zaznaczania zarówno `export-rtctrl`, jak i `import-security` dla tego samego prefiksu w `l3extSubnet`?',
          a: 'B1-B2: `import-security` znakuje ruch pod kątem kontraktów, natomiast `export-rtctrl` steruje rozgłaszaniem tego prefiksu na zewnątrz przez L3Out. Szczegóły Senior: Standardowo wewnętrzne podsieci BD (`10.101.1.0/24`) są rozgłaszane przez `fvBD` (`public`) + `fvRsBDToOut`, więc `export-rtctrl` na `l3extInstP` służy głównie do **routingu tranzytowego** między dwoma L3Out lub jawnych map eksportu. Umieszczanie własnych podsieci BD w `import-security` zewnętrznego EPG bywa ryzykowne w razie spoofingu adresów z zewnątrz. Dopytanie: Co zmienia `aggregate-export`? Zamienia `0.0.0.0/0` w ogólne zezwolenie eksportu wszystkich tras VRF zamiast samego `/0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier przypisał `172.16.0.0/12` (`import-security`) do `EXTEPG-CORP-WAN`, a `0.0.0.0/0` (`import-security`) do `EXTEPG-INET` w drugim L3Out w `VRF-PROD`. Co się stanie przy awarii WAN, gdy `172.16.50.10` przyjdzie przez `L3OUT-INET`?',
          a: 'B1-B2: Ponieważ LPM działa w całym VRF niezależnie od interfejsu wejściowego, pakiet `172.16.50.10` z `L3OUT-INET` nadal dostanie tag `EXTEPG-CORP-WAN` i przejdzie przez `CON-WAN-TO-WEB`! Szczegóły Senior: To częsta luka bezpieczeństwa w jednym VRF z dwoma L3Out. Sprzętowa tabela LPM `VRF-PROD` wybiera `/12` ponad `/0`, omijając podział na strefy, jeśli `FW-ALPHA-HA` nie blokuje spoofingu RFC 1918 lub `L3OUT-INET` nie znajduje się w osobnym DMZ VRF. Dopytanie: Czy `vzAny` lub `Preferred Group` zmieniają LPM? Nie, LPM nadal wybierze `pcTag` `EXTEPG-CORP-WAN`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Testowanie pierwszeństwa LPM oraz separacji flag Scope w `EXTEPG-CORP-WAN`',
        objectives: [
          'Zaobserwować zmianę `pcTag` w `actrlPfxEntry` przy porównaniu `0.0.0.0/0` i `172.16.0.0/12` z `import-security`.',
          'Potwierdzić, że `import-security` nigdy nie zmienia `show ip route vrf`, a `import-rtctrl` filtruje wyłącznie przy aktywnym `enforceRtctrl: import`.'
        ],
        steps: [
          'Zbadaj flagi `l3extSubnet` na `EXTEPG-CORP-WAN` przez `moquery` i sprawdź `show system internal actrl prefix`.',
          'Porównaj `show ip route vrf TEN-PRODUCTION:VRF-PROD` przed oraz po włączeniu `enforceRtctrl` z `import-rtctrl` na `172.16.0.0/12`.',
          'Zweryfikuj, że `CON-WAN-TO-WEB` (`TCP/443`) przepuszcza `172.16.50.10` -> `EPG-WEB`, a inne porty trafiają na blokadę TCAM.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-l3out-static-routes-bfd-failover
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-static-routes-bfd-failover',
    {
      title: 'Статичні маршрути L3Out, відстеження Next-Hop через IP SLA / BFD, ECMP і симетрія подвійних Border Leaf',
      designBrief:
        'Забезпечте детерміноване перемикання статичних L3Out на ALPHA-BL-105/106 за допомогою BFD, IP SLA Next-Hop Tracking, налаштування адміністративного пріоритету та симетричного ECMP.',
      overview:
        'Статичні маршрути L3Out часто застосовують під час підключення `ALPHA-BL-105/106` до фаєрволів (`FW-ALPHA-HA`) або периферійних шлюзів без BGP/OSPF. Проте невідстежуваний статичний маршрут залишається в RIB VRF, доки локальний інтерфейс Border Leaf фізично піднятий (`up/up`), що утворює приховану чорну діру при зависанні фаєрвола чи збої проміжного L2-комутатора. Для субсекундного детермінованого перемикання в ACI поєднують **IP SLA / Track List** або **Static Route BFD** та керують **пріоритетом ECMP** між `Node 115` і `Node 116`.',
      keyConcepts: [
        {
          term: 'Ризик чорної діри невідстежуваних статичних маршрутів (`ipRouteP`)',
          detail: 'У `l3extLNodeP` статичний маршрут (`ipRouteP` -> `ipNexthopP`) знімається лише тоді, коли падає локальний порт/SVI Border Leaf. Якщо `FW-ALPHA-HA` перестає пропускати пакети за проміжним комутатором, `ALPHA-BL-105` продовжує оголошувати цей маршрут у Spine MP-BGP.'
        },
        {
          term: 'IP SLA і відстеження обʼєктів (`fvTrackList` / `fvTrackMember`)',
          detail: 'APIC підтримує **IP SLA Monitoring Policies** (`icmp` або `tcp` зонди з L3Out-інтерфейсу Border Leaf до VIP `FW-ALPHA-HA` `10.10.250.10`), привʼязані до `ipNexthopP` через `fvTrackList`. При втраті відповідей `Node 115` знімає next-hop із RIB і оновлює Spine MP-BGP.'
        },
        {
          term: 'Static BFD Next-Hop Tracking і застереження щодо vPC SVI',
          detail: 'Коли сусід підтримує **BFD** (RFC 5880), привʼязка `bfdIfPol` (`50 ms x 3 = 150 ms`) до `l3extLIfP` і `ipNexthopP` дає субсекундне виявлення збою на `l3-port` та `sub-interface`. Над vPC `ext-svi` BFD має обмеження залежно від релізу APIC — у таких випадках використовуйте IP SLA.'
        },
        {
          term: 'Симетрія ECMP та адміністративний пріоритет (`pref`)',
          detail: 'Однакові значення `pref: 1` на `Node 115` і `Node 116` вмикають ECMP-балансування. Для stateful-фаєрвола Active/Standby (`FW-ALPHA-HA`) задайте `pref: 1` на основному шляху і `pref: 10` на резервному (або спрямуйте обидва Border Leaf на єдиний активний VIP `10.10.250.10`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура перемикання статичного L3Out: IP SLA проти BFD',
          detail:
            'Детерміноване відстеження next-hop на `ALPHA-BL-105/106`:\n```\n[ALPHA-LEAF-101..104] ==(MP-BGP ECMP / Active-Backup)==> [ALPHA-BL-105 (Node 115)] --(BFD 150ms / IP SLA)--> [FW-ALPHA-HA Active VIP: 10.10.250.10]\n                                                        [ALPHA-BL-106 (Node 116)] --(Track Backup pref=10)--> [FW-ALPHA-HA Standby / Peer]\n* If FW-ALPHA-HA probe fails on Node 115 -> ipNexthopP withdraws -> Spine MP-BGP shifts to Node 116.\n```'
        },
        {
          title: 'Статичні маршрути та взаємодія з контролем політик',
          detail: 'Статичні маршрути під `l3extRsNodeL3OutAtt` автоматично потрапляють у `VRF-PROD` RIB і Spine MP-BGP без `import-rtctrl`. Але встановлення `0.0.0.0/0` задовольняє лише **Route Installation** — для проходження пакетів у `VRF-PROD` (`enforced`) усе одно потрібні `l3extInstP` (`import-security`) та контракт `vzBrCP`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що `FW-ALPHA-HA` відповідає на ICMP/TCP зонди IP SLA з IP обох Border Leaf (`Node 115/116`), і перевірте підтримку BFD для обраного `ifInstT`. Операційний ризик: надто агресивні таймери IP SLA (`1s x 1`) або BFD без урахування часу HA-перемикання фаєрвола спричиняють осциляцію MP-BGP на `ALPHA-SPINE-101/102`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо зонди IP SLA хибно знімають справний next-hop через обмеження `CoPP` ICMP на фаєрволі, відʼєднайте `fvTrackList` (`ipRsNexthopRouteTrack`) від `ipNexthopP` на APIC без видалення самого статичного маршруту — `Node 115/116` миттєво повернуть його в RIB.'
        }
      ],
      cliTitles: [
        'Перевірка статичних маршрутів, Track List та політик BFD на APIC (Simulated evidence)',
        'Перевірка стану статичного RIB, трекінгу IP SLA і сусідів BFD на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `0.0.0.0/0` через `10.10.250.10`, привʼязаний до `fvTrackList` та `bfdIfPol` (`50 ms x 3`). На `ALPHA-BL-105` команда `show track` повертає `Reachability is Up`, `show bfd neighbors` показує `Up` для `10.10.250.10`, а `show ip route static` відображає `0.0.0.0/0` із `pref 1`.',
      comparisonTable: {
        title: 'Порівняння механізмів виявлення відмов статичних L3Out',
        headers: ['Механізм', 'Швидкість виявлення', 'Виявляє зависання за L2?', 'Сумісність в ACI', 'Найкраще застосування'],
        rows: [
          ['Лише стан лінку', 'Суб-мс (фізичний обрив)', 'Ні (не бачить L2/VIP)', 'Усі (`l3-port`, `sub-int`, `ext-svi`)', 'Лише пряма оптика без проміжних вузлів'],
          ['IP SLA + Track List', 'Секунди (`2–10 s`)', 'Так (наскрізний ICMP/TCP)', 'Усі (`l3-port`, `sub-int`, `ext-svi`)', 'Фаєрволи (`FW-ALPHA-HA`) або vPC SVI без BFD'],
          ['Static Route BFD', 'Субсекундна (`150–300 ms`)', 'Так (стан BFD сусіда)', '`l3-port` / `sub-int` (vPC SVI з нюансами)', 'Маршрутизатори/фаєрволи з BFD на L3-лінках']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Статичний маршрут 0.0.0.0/0 зникає з RIB VRF-PROD на Node 115, хоча VIP FW-ALPHA-HA 10.10.250.10 відповідає на ручний ping',
          causes: [
            'Монітор `fvTrackList` / IP SLA використовує TCP-порт або інший вихідний IP, заблокований політикою керування `FW-ALPHA-HA`.',
            'Static BFD увімкнули на vPC `ext-svi` або до фаєрвола з вимкненим BFD, через що трек тримає next-hop у `Down`.'
          ],
          resolution: [
            'Виконайте `show track` і `show bfd neighbors vrf TEN-PRODUCTION:VRF-PROD` на `Node 115`, щоб визначити причину зняття.',
            'Узгодьте BFD/ICMP на `FW-ALPHA-HA` або замініть непідтримуваний BFD на vPC `ext-svi` трекінгом IP SLA.'
          ]
        },
        {
          symptom: 'Симетричний зворотний трафік періодично рветься, коли обидва Border Leaf (ALPHA-BL-105 і 106) оголошують 0.0.0.0/0 з однаковим pref 1',
          causes: [
            'Compute-листи балансують вихідні потоки через ECMP на `Node 115` та `Node 116` до різних інтерфейсів фаєрвола, викликаючи асиметрію на `FW-ALPHA-HA`.',
            'Відсутнє зміщення `pref` (`1` проти `10`) або спільний активний VIP.'
          ],
          resolution: [
            'Задайте `pref: 1` на `Node 115` та `pref: 10` на `Node 116` (або спрямуйте обидва Border Leaf через `ext-svi` на активний VIP `10.10.250.10`).',
            'Перевірте через `show bgp vpnv4 unicast 0.0.0.0/0` на `Node 111` вибір єдиного основного шляху.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому невідстежуваний статичний маршрут на ACI L3Out небезпечний при підключенні до кластера фаєрволів за L2-комутатором?',
          a: 'B1-B2: Оскільки порт Border Leaf до комутатора лишається активним навіть при падінні фаєрвола, ACI продовжує оголошувати неробочий маршрут усім compute-листам. Деталі Senior: На `ALPHA-BL-105` звичайний `ipRouteP` зникає лише після падіння локального інтерфейсу. При зависанні `FW-ALPHA-HA` `Node 115` далі транслює `0.0.0.0/0` у Spine MP-BGP, створюючи чорну діру. Привʼязка IP SLA (`fvTrackList`) або BFD змушує `Node 115` миттєво відкликати маршрут при втраті досяжності сусіда. Уточнення: Чи лишається маршрут у локальному RIB при `track Down`? Ні, він видаляється з RIB і відкликається з MP-BGP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як адміністративний пріоритет (`pref`) на `ipNexthopP` впливає на ECMP на compute-листах?',
          a: 'B1-B2: Однакові значення `pref` на двох Border Leaf вмикають ECMP-балансування, а різні — обирають Border Leaf із меншим значенням як основний. Деталі Senior: Коли `Node 115` і `Node 116` оголошують `0.0.0.0/0` з `pref: 1`, `Node 111` встановлює два рівноцінні VXLAN-шляхи. Підвищення `pref` до `10` на `Node 116` робить `Node 115` основним для всієї фабрики, залишаючи `Node 116` у гарячому резерві. Уточнення: Що буде при `pref: 220` поруч з eBGP? eBGP (`AD 20`) перемагає, перетворюючи статику на floating static резерв.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Коли інженеру варто обрати IP SLA замість Static BFD на ACI L3Out?',
          a: 'B1-B2: Обирайте IP SLA, якщо зовнішній пристрій не підтримує BFD або підключений через vPC `ext-svi`, де BFD має апаратні чи версійні обмеження. Деталі Senior: BFD виявляє відмову за `150 ms` на `l3-port` і `sub-interface`, проте чимало фаєрволів не підтримують BFD у режимі Active/Standby VIP, а BFD поверх vPC `ext-svi` має релізні застереження. IP SLA (`fvTrackList`) працює на будь-якому типі інтерфейсу й тестує живучість реального VIP (`10.10.250.10`) із конвергенцією `2–10 s`. Уточнення: Чи може IP SLA перевантажити фаєрвол? Так, якщо задати надто малий інтервал або потрапити під CoPP.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо статичний маршрут `172.16.0.0/12` інстальовано через `L3OUT-FW-STATIC`, чому `EPG-WEB` усе ще може не дістатися `172.16.50.10`?',
          a: 'B1-B2: Інсталяція маршруту закриває лише маршрутизацію; трафіку все одно потрібні External EPG (`import-security`), контракт і зворотний маршрут із фаєрвола до `10.101.1.0/24`. Деталі Senior: Навіть за наявності `172.16.0.0/12` у RIB `Node 111`, `VRF-PROD` (`enforced`) відкидає пакети без `EXTEPG-FW-WAN` (`import-security`), контракту `CON-WAN-TO-WEB` та зворотного маршруту до `10.101.1.0/24` на `FW-ALPHA-HA`. Уточнення: Які команди на `Node 115` розділять збій маршруту та TCAM? `show ip route` проти `show zoning-rule` і `show system internal actrl prefix`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування відстеження статичного маршруту IP SLA між ALPHA-BL-105 та ALPHA-BL-106',
        objectives: [
          'Привʼязати монітор IP SLA (`fvTrackList`) до `ipNexthopP` (`10.10.250.10`) на `Node 115` (`pref: 1`) і резерву `Node 116` (`pref: 10`).',
          'Перевірити, що Spine MP-BGP відкликає статичний `0.0.0.0/0` із `Node 115` при втраті відповідей IP SLA.'
        ],
        steps: [
          'Перегляньте `ipRouteP` та `ipNexthopP` через `moquery` на `APIC-ALPHA-01`, підтвердивши `fvTrackList`.',
          'Перевірте `show track` і `show ip route static vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` та `Node 116`.',
          'Зімітуйте втрату пінга на `10.10.250.10` з `Node 115` і простежте перемикання `0.0.0.0/0` на `Node 116` у RIB `Node 111`.'
        ]
      }
    },
    {
      title: 'Trasy statyczne L3Out, śledzenie Next-Hop przez IP SLA / BFD, ECMP oraz symetria podwójnych Border Leaf',
      designBrief:
        'Zaprojektuj deterministyczne przełączanie tras statycznych L3Out na ALPHA-BL-105/106 z użyciem BFD, śledzenia IP SLA, preferencji administracyjnej i symetrycznego ECMP.',
      overview:
        'Trasy statyczne L3Out są powszechne przy łączeniu `ALPHA-BL-105/106` z zaporami (`FW-ALPHA-HA`) lub urządzeniami bez BGP/OSPF. Jednak niemonitorowana trasa statyczna pozostaje w RIB VRF tak długo, jak długo fizyczny port Border Leaf jest `up/up` — tworząc czarną dziurę przy zawieszeniu zapory lub awarii pośredniego przełącznika L2. Aby uzyskać deterministyczny failover na statycznych L3Out, inżynierowie ACI łączą **IP SLA / Track List** lub **Static Route BFD** oraz równoważą **preferencję ECMP** między `Node 115` a `Node 116`.',
      keyConcepts: [
        {
          term: 'Ryzyko czarnej dziury niemonitorowanych tras statycznych (`ipRouteP`)',
          detail: 'W `l3extLNodeP` trasa statyczna (`ipRouteP` -> `ipNexthopP`) wycofuje się dopiero po spadku lokalnego portu lub SVI na Border Leaf. Jeśli `FW-ALPHA-HA` przestanie przekazywać pakiety za przełącznikiem L2, `ALPHA-BL-105` nadal rozgłasza ją w Spine MP-BGP.'
        },
        {
          term: 'IP SLA i śledzenie obiektów (`fvTrackList` / `fvTrackMember`)',
          detail: 'APIC udostępnia **IP SLA Monitoring Policies** (sondy `icmp` lub `tcp` wysyłane z interfejsu Border Leaf do VIP `FW-ALPHA-HA` `10.10.250.10`), przypięte do `ipNexthopP` przez `fvTrackList`. Po utracie sond `Node 115` wycofuje next-hop z RIB i Spine MP-BGP.'
        },
        {
          term: 'Static BFD Next-Hop Tracking i zastrzeżenia dla vPC SVI',
          detail: 'Gdy partner obsługuje **BFD** (RFC 5880), przypięcie `bfdIfPol` (`50 ms x 3 = 150 ms`) do `l3extLIfP` i `ipNexthopP` zapewnia subsekundowe wykrywanie awarii na `l3-port` oraz `sub-interface`. Na vPC `ext-svi` BFD podlega ograniczeniom wydaniowym — tam stosuj IP SLA.'
        },
        {
          term: 'Symetria ECMP i preferencja administracyjna (`pref`)',
          detail: 'Jednakowe `pref: 1` na `Node 115` i `Node 116` włącza ECMP. Dla zapory Active/Standby (`FW-ALPHA-HA`) ustaw `pref: 1` na ścieżce głównej i `pref: 10` na zapasowej (lub skieruj oba Border Leaf na aktywny VIP `10.10.250.10`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura przełączania statycznego L3Out: IP SLA vs BFD',
          detail:
            'Deterministyczne śledzenie next-hop na `ALPHA-BL-105/106`:\n```\n[ALPHA-LEAF-101..104] ==(MP-BGP ECMP / Active-Backup)==> [ALPHA-BL-105 (Node 115)] --(BFD 150ms / IP SLA)--> [FW-ALPHA-HA Active VIP: 10.10.250.10]\n                                                        [ALPHA-BL-106 (Node 116)] --(Track Backup pref=10)--> [FW-ALPHA-HA Standby / Peer]\n* If FW-ALPHA-HA probe fails on Node 115 -> ipNexthopP withdraws -> Spine MP-BGP shifts to Node 116.\n```'
        },
        {
          title: 'Trasy statyczne a kontrola polityk bezpieczeństwa',
          detail: 'Trasy statyczne w `l3extRsNodeL3OutAtt` automatycznie trafiają do `VRF-PROD` RIB i Spine MP-BGP bez `import-rtctrl`. Pamiętaj jednak o separacji warstw: instalacja `0.0.0.0/0` realizuje jedynie **Route Installation** — nadal wymagane są `l3extInstP` (`import-security`) i kontrakt `vzBrCP`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź, że `FW-ALPHA-HA` odpowiada na sondy ICMP/TCP IP SLA z adresów obu Border Leaf (`Node 115/116`), oraz zweryfikuj obsługę BFD dla wybranego `ifInstT`. Ryzyko operacyjne: zbyt agresywne timery IP SLA (`1s x 1`) lub BFD podczas przełączania klastra HA zapory wywołują oscylacje MP-BGP na `ALPHA-SPINE-101/102`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli sondy IP SLA fałszywie oznaczają sprawny next-hop jako niedostępny (np. przez limitowanie ICMP `CoPP` na zaporze), odłącz `fvTrackList` (`ipRsNexthopRouteTrack`) od `ipNexthopP` w APIC bez usuwania samej trasy statycznej — `Node 115/116` natychmiast przywrócą ją do RIB.'
        }
      ],
      cliTitles: [
        'Inspekcja tras statycznych, Track List i polityk BFD na APIC (Simulated evidence)',
        'Weryfikacja stanu statycznego RIB, obiektów track IP SLA oraz sąsiadów BFD na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `0.0.0.0/0` przez `10.10.250.10` powiązane z `fvTrackList` i `bfdIfPol` (`50 ms x 3`). Na `ALPHA-BL-105` polecenie `show track` zwraca `Reachability is Up`, `show bfd neighbors` pokazuje `Up` dla `10.10.250.10`, a `show ip route static` wyświetla `0.0.0.0/0` z `pref 1`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów wykrywania awarii dla statycznych L3Out',
        headers: ['Mechanizm', 'Szybkość detekcji', 'Wykrywa awarię za L2?', 'Wsparcie interfejsów ACI', 'Najlepsze zastosowanie'],
        rows: [
          ['Tylko stan łącza', 'Sub-ms (utrata fizyczna)', 'Nie (ślepe za L2/VIP)', 'Wszystkie (`l3-port`, `sub-int`, `ext-svi`)', 'Wyłącznie bezpośredni światłowód'],
          ['IP SLA + Track List', 'Sekundy (`2–10 s`)', 'Tak (sonda ICMP/TCP)', 'Wszystkie (`l3-port`, `sub-int`, `ext-svi`)', 'Zapory (`FW-ALPHA-HA`) lub vPC SVI bez BFD'],
          ['Static Route BFD', 'Subsekundowa (`150–300 ms`)', 'Tak (stan BFD partnera)', '`l3-port` / `sub-int` (vPC SVI z uwagami)', 'Routery/zapory z BFD na łączach L3']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasa statyczna 0.0.0.0/0 znika z RIB VRF-PROD na Node 115, mimo że VIP FW-ALPHA-HA 10.10.250.10 odpowiada na ręczny ping',
          causes: [
            'Monitor `fvTrackList` / IP SLA używa sondy TCP lub innego adresu źródłowego blokowanego przez reguły zarządzania `FW-ALPHA-HA`.',
            'Static BFD włączono na vPC `ext-svi` lub wobec zapory z wyłączonym BFD, przez co tracker wymusza wycofanie trasy.'
          ],
          resolution: [
            'Uruchom `show track` i `show bfd neighbors vrf TEN-PRODUCTION:VRF-PROD` na `Node 115`, aby wskazać przyczynę.',
            'Dostosuj politykę BFD/ICMP na `FW-ALPHA-HA` lub zastąp nieobsługiwane BFD na vPC `ext-svi` śledzeniem IP SLA.'
          ]
        },
        {
          symptom: 'Symetryczny ruch powrotny zrywa się losowo, gdy oba Border Leaf (ALPHA-BL-105 i 106) rozgłaszają 0.0.0.0/0 z jednakową preferencją 1',
          causes: [
            'Przełączniki obliczeniowe równoważą ECMP na `Node 115` i `Node 116` ku różnym interfejsom zapory, powodując asymetrię sesji na `FW-ALPHA-HA`.',
            'Brak zróżnicowania `pref` (`1` vs `10`) lub wspólnego aktywnego adresu VIP.'
          ],
          resolution: [
            'Ustaw `pref: 1` na `Node 115` i `pref: 10` na `Node 116` (lub skieruj oba Border Leaf przez `ext-svi` na aktywny VIP `10.10.250.10`).',
            'Zweryfikuj przez `show bgp vpnv4 unicast 0.0.0.0/0` na `Node 111` wybór jednej deterministycznej ścieżki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego niemonitorowana trasa statyczna w ACI L3Out jest niebezpieczna przy połączeniu z zaporą HA za przełącznikiem L2?',
          a: 'B1-B2: Ponieważ łącze Border Leaf do przełącznika pozostaje aktywne nawet po awarii zapory, ACI dalej rozgłasza martwą trasę do wszystkich leafów obliczeniowych. Szczegóły Senior: Na `ALPHA-BL-105` zwykły `ipRouteP` znika dopiero po spadku lokalnego interfejsu. Gdy `FW-ALPHA-HA` zawiesi się za przełącznikiem L2, `Node 115` nadal ogłasza `0.0.0.0/0` w Spine MP-BGP, tworząc czarną dziurę. Podpięcie IP SLA (`fvTrackList`) lub BFD wymusza wycofanie trasy przy utracie osiągalności partnera. Dopytanie: Czy trasa zostaje w lokalnym RIB przy `track Down`? Nie, jest usuwana z RIB i wycofywana z MP-BGP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak preferencja administracyjna (`pref`) w `ipNexthopP` wpływa na ECMP na przełącznikach obliczeniowych?',
          a: 'B1-B2: Równe wartości `pref` na dwóch Border Leaf włączają równoważenie ECMP, natomiast różne wybierają Border Leaf o niższej wartości jako główny. Szczegóły Senior: Gdy `Node 115` i `Node 116` rozgłaszają `0.0.0.0/0` z `pref: 1`, `Node 111` instaluje dwie równorzędne ścieżki VXLAN. Podniesienie `pref` do `10` na `Node 116` czyni `Node 115` głównym dla całej fabryki, a `Node 116` gorącą rezerwą. Dopytanie: Co dzieje się przy `pref: 220` obok eBGP? eBGP (`AD 20`) wygrywa, tworząc zapasową trasę floating static.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Kiedy inżynier powinien wybrać śledzenie IP SLA zamiast Static BFD na ACI L3Out?',
          a: 'B1-B2: Wybierz IP SLA, gdy urządzenie zewnętrzne nie obsługuje BFD lub działa na vPC `ext-svi`, gdzie BFD ma ograniczenia sprzętowe albo wydaniowe. Szczegóły Senior: BFD wykrywa awarie w `150 ms` na `l3-port` i `sub-interface`, jednak wiele zapór nie wspiera BFD na wirtualnym adresie HA VIP, a BFD nad vPC `ext-svi` bywa obwarowane zastrzeżeniami wydaniowymi. IP SLA (`fvTrackList`) działa na każdym typie interfejsu i bada realną dostępność VIP (`10.10.250.10`) z czasem konwergencji `2–10 s`. Dopytanie: Czy IP SLA może przeciążyć zaporę? Tak, przy zbyt krótkim interwale lub restrykcyjnym CoPP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli trasa statyczna `172.16.0.0/12` jest zainstalowana przez `L3OUT-FW-STATIC`, dlaczego `EPG-WEB` wciąż może nie osiągać `172.16.50.10`?',
          a: 'B1-B2: Instalacja trasy zapewnia tylko routing; ruch nadal wymaga dopasowanego External EPG (`import-security`), kontraktu oraz trasy powrotnej z zapory do `10.101.1.0/24`. Szczegóły Senior: Nawet przy obecności `172.16.0.0/12` w RIB `Node 111`, `VRF-PROD` (`enforced`) blokuje pakiety bez `EXTEPG-FW-WAN` (`import-security`), kontraktu `CON-WAN-TO-WEB` i trasy powrotnej do `10.101.1.0/24` na `FW-ALPHA-HA`. Dopytanie: Jakie polecenia na `Node 115` odróżniają problem routingu od TCAM? `show ip route` vs `show zoning-rule` i `show system internal actrl prefix`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja śledzenia trasy statycznej IP SLA między ALPHA-BL-105 i ALPHA-BL-106',
        objectives: [
          'Podpiąć monitor IP SLA (`fvTrackList`) do `ipNexthopP` (`10.10.250.10`) na `Node 115` (`pref: 1`) z zapasem na `Node 116` (`pref: 10`).',
          'Potwierdzić wycofanie statycznego `0.0.0.0/0` przez Spine MP-BGP przy utracie odpowiedzi IP SLA.'
        ],
        steps: [
          'Zbadaj `ipRouteP` i `ipNexthopP` przez `moquery` na `APIC-ALPHA-01`, sprawdzając powiązanie `fvTrackList`.',
          'Zweryfikuj `show track` i `show ip route static vrf TEN-PRODUCTION:VRF-PROD` na `Node 115` i `Node 116`.',
          'Zasymuluj utratę odpowiedzi dla `10.10.250.10` z `Node 115` i zaobserwuj przełączenie `0.0.0.0/0` na `Node 116` w RIB `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-l3out-ospf-external-routing
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-ospf-external-routing',
    {
      title: 'Типи зон OSPF в L3Out (Regular, Stub, NSSA Type-7/5), перерозподіл LSA та невідповідність Area-ID',
      designBrief:
        'Налаштуйте зовнішній піринг OSPF на ALPHA-BL-105/106 у зонах Regular, Stub і NSSA, простеживши трансляцію префіксів MP-BGP VPNv4 у Type-5/Type-7 LSA та уникнення пасток Area-ID, MTU і петель ABR.',
      overview:
        'Під час інтеграції `VRF-PROD` із корпоративним ядром Catalyst 9500 через **OSPF** вузли `ALPHA-BL-105/106` виступають як **ASBR**, перерозподіляючи внутрішні підмережі BD і маршрути MP-BGP в OSPF. Вибір між зонами **Regular**, **Stub** та **NSSA** визначає типи LSA (`Type-5` проти `Type-7`), які генерує ACI, і здатність ядра вивчати підмережі BD. Суворі вимоги OSPF до збігу параметрів (`Area ID`, `Area Type`, `MTU`, таймерів і `Network Type` `p2p` vs `broadcast`) часто зупиняють сусідство у стані `EXSTART` або `INIT`.',
      keyConcepts: [
        {
          term: 'Типи зон OSPF (`Regular`, `Stub`, `NSSA`) в `ospfExtP`',
          detail: 'У **Regular Area** Border Leaf оголошують внутрішні підмережі BD (`BD-WEB-101`) як **Type-5 External LSA**. У **Stub / Totally Stubby** Type-5 LSA заборонені — ACI **не зможе оголосити підмережі BD** в зовнішню Stub-зону! **NSSA** дозволяє ACI оголошувати BD як **Type-7 LSA**, які зовнішній ABR транслює у Type-5 для Area 0.'
        },
        {
          term: 'Двосторонній перерозподіл та взаємодія з фабричним MP-BGP',
          detail: '`Node 115/116` перерозподіляють вивчені OSPF-маршрути у **MP-BGP VPNv4** для compute-листів (`Node 111..114`), а підмережі BD (`public` + `fvRsBDToOut`) — з MP-BGP/direct в OSPF LSA. Контролюйте **route-tag** на подвійних Border Leaf, щоб уникнути зворотного зациклення LSA.'
        },
        {
          term: 'Збіг інтерфейсних політик: `p2p` vs `broadcast`, `MTU` та `Area Type`',
          detail: '`ospfIfPol` типово використовує `broadcast` (вибори DR/BDR), тому на лінках `l3-port`/`sub-interface` слід явно вмикати **`Point-to-Point` (`p2p`)**. Розбіжність `MTU 9000` на `IPG-L3OUT-WAN` проти `1500` на Catalyst 9500 без `mtu-ignore` назавжди блокує OSPF у стані `EXSTART`.'
        },
        {
          term: 'Формат Area-ID і трансляція NSSA `Type-7/Type-5`',
          detail: 'APIC приймає Area ID у форматі `0.0.0.10` або цілого числа `10`, але прапорці зони (`NSSA`/`Stub`) мають точно збігатися з сусідом. У NSSA з двома зовнішніми ABR трансляцію Type-7 у Type-5 виконує ABR із вищим Router ID.'
        }
      ],
      architectureDetails: [
        {
          title: 'Потік LSA OSPF на ACI Border Leaf: зона Regular проти NSSA',
          detail:
            'Конвеєр перерозподілу OSPF на `ALPHA-BL-105/106`:\n```\n[BD-WEB-101: 10.101.1.0/24] --(public + fvRsBDToOut)--> [ALPHA-BL-105 (ASBR)]\n   |-- If Area Type = Regular : Advertises 10.101.1.0/24 as Type-5 External LSA\n   |-- If Area Type = NSSA    : Advertises 10.101.1.0/24 as Type-7 NSSA LSA --> [Core ABR] -> Type-5\n   |-- If Area Type = Stub    : Type-5 blocked! Core routers NEVER learn 10.101.1.0/24!\n```'
        },
        {
          title: 'Graceful Restart, BFD та налаштування вартості (`ospfIfPol`)',
          detail: 'Задавайте `Point-to-Point` у `ospfIfPol` на `sub-interface`, вмикайте `BFD` для субсекундного виявлення обриву (на `l3-port`/`sub-interface`) та вмикайте `passive` лише на інтерфейсах, де не очікується сусідство. Узгоджуйте `reference-bandwidth` (`ospfCtxPol`) з корпоративним ядром.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте ідентичність `Area ID`, `Area Type`, автентифікації (MD5/SHA), таймерів `Hello/Dead` і `MTU` (`9000` vs `1500`) з обох боків. Операційний ризик: розміщення ACI L3Out у зоні **Stub** заблокує оголошення внутрішніх підмереж BD (`Type-5` заборонено), обірвавши зворотний маршрут із ядра.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед зміною `Area Type` або `Network Type` протестуйте новий `ospfIfPol` на вторинному Border Leaf (`Node 116`) або підвищте `cost` (`65535`) на `Node 115` для плавного відведення трафіку; повернення `ospfExtP` відновлює LSA за один цикл SPF.'
        }
      ],
      cliTitles: [
        'Перевірка зовнішньої політики OSPF, налаштувань зони та інтерфейсу на APIC (Simulated evidence)',
        'Перевірка сусідів OSPF, бази LSA (Type-5/Type-7) та VRF RIB на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `L3OUT-CORE-OSPF` з `areaId: 0.0.0.10`, `areaType: nssa` і `ospfIfPol` `nwT: p2p`. На `ALPHA-BL-105` команда `show ip ospf neighbors` показує `FULL` (`10.254.2.1`), а `show ip ospf database nssa-external` містить `10.101.1.0/24` (`Type-7`) від `10.255.115.1`.',
      comparisonTable: {
        title: 'Типи зон OSPF в Cisco ACI L3Out (`ospfExtP`)',
        headers: ['Тип зони', 'Оголошення підмереж BD з ACI', 'Зовнішні маршрути в ACI', 'Типове застосування в ядрі'],
        rows: [
          ['Regular (`0.0.0.0` / інша)', 'Так (`Type-5` External LSA)', 'Повні Type-1/2/3/5 LSA', 'Стандартний піринг ядра з повною видимістю'],
          ['Stub / Totally Stubby', '**Ні** (Type-5 LSA заборонено!)', 'Лише Summary/Default Type-3', 'Рідко; лише якщо BD не треба оголошувати в OSPF'],
          ['NSSA (`Not-So-Stubby`)', 'Так (`Type-7` NSSA LSA)', 'Type-3/Type-7 + Default Type-7', 'Периферійні зони ядра без зовнішнього флуду Type-5']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сусідство OSPF на ALPHA-BL-105 Eth1/47.3903 застрягло в EXSTART/EXCHANGE і постійно скидається',
          causes: [
            'Невідповідність MTU: `IPG-L3OUT-WAN` має `MTU 9000` в ACI, тоді як порт Catalyst 9500 залишився на `MTU 1500` без `mtu-ignore`.',
            'Розбіжність `Network Type` (`broadcast` vs `p2p`) порушує синхронізацію DBD.'
          ],
          resolution: [
            'Виконайте `show ip ospf interface ethernet 1/47.3903` на `Node 115` і звірте MTU з маршрутизатором ядра.',
            'Вирівняйте MTU на обох кінцях і встановіть `p2p` з обох боків.'
          ]
        },
        {
          symptom: 'Сусідство OSPF досягає FULL в Area 0.0.0.10, але маршрутизатори ядра не бачать BD-WEB-101 (10.101.1.0/24)',
          causes: [
            '`ospfExtP` налаштований як `stub` замість `regular` або `nssa`, що блокує генерацію `Type-5`/`Type-7` LSA.',
            'У `BD-WEB-101` відсутній прапорець `public` або привʼязка `fvRsBDToOut` до `L3OUT-CORE-OSPF`.'
          ],
          resolution: [
            'Перевірте `moquery -c ospfExtP` (`areaType: regular` або `nssa`) та `fvRsBDToOut` на `BD-WEB-101`.',
            'Перевірте `show ip ospf database external` / `nssa-external` на `Node 115`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ACI L3Out у зоні OSPF Stub НЕ може оголошувати підмережі Bridge Domain зовнішнім маршрутизаторам?',
          a: 'B1-B2: За стандартом RFC у Stub-зонах заборонені зовнішні Type-5 LSA, а ACI оголошує підмережі Bridge Domain в OSPF саме через перерозподіл як External LSA. Деталі Senior: На `ALPHA-BL-105` `BD-WEB-101` (`10.101.1.0/24`) перерозподіляється як `Type-5` у Regular або `Type-7` у NSSA. Оскільки Stub і Totally Stubby відхиляють Type-5 і не підтримують Type-7, ACI не оголошує BD у Stub-зону. Уточнення: Чи може ACI приймати маршрути зі Stub-зони? Так, Type-3 маршрут за замовчуванням від ABR.',
          difficulty: 'Foundation'
        },
        {
          q: 'Які найчастіші причини зависання сусідства OSPF на L3Out у стані INIT або EXSTART?',
          a: 'B1-B2: `INIT` зазвичай означає одностороннє блокування мультикасту/ACL або помилку інкапсуляції, тоді як `EXSTART` майже завжди вказує на розбіжність MTU. Деталі Senior: `IPG-L3OUT-WAN` часто задає `MTU 9000`, а порти Catalyst лишаються на `1500` — без збігу MTU (або `mtu-ignore`) пакети DBD не проходять `EXSTART`. Причинами `INIT` є невірний `vlan-3903`, незбіг `Area ID` / `Area Type` (`NSSA` біт у Hello) або ключів автентифікації. Уточнення: Що обрати на двоточковому лінку — `p2p` чи `broadcast`? Завжди `p2p`, щоб уникнути очікування виборів DR/BDR.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як ACI обробляє вартість OSPF і вибір шляху, коли обидва Border Leaf (ALPHA-BL-105/106) підключені до одного ядра OSPF?',
          a: 'B1-B2: Обидва Border Leaf ведуть незалежні процеси OSPF у `VRF-PROD`, оголошують BD з однаковими типовими метриками E2/N2 та передають зовнішні маршрути в Spine MP-BGP. Деталі Senior: Обидва вузли приймають OSPF-префікси (`AD 110`) і інжектують їх у Spine MP-BGP VPNv4 (`ECMP` при рівних метриках). У разі ввімкнення транзиту `export-rtctrl` обовʼязково використовуйте теги маршрутів OSPF, аби не створити петлю між `Node 115` та `Node 116`. Уточнення: Як зробити `Node 115` пріоритетним? Змінити вартість інтерфейсу або Local Preference у MP-BGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда хоче підключити ACI до OSPF Area 0 через L2 vPC port-channel до двох Catalyst 9500 у SVL. Які ризики це несе?',
          a: 'B1-B2: Запуск OSPF поверх vPC `ext-svi` ускладнює поведінку DR/BDR через vPC peer-link і має обмеження BFD порівняно з окремими `p2p` лінками. Деталі Senior: На vPC `ext-svi` обидва Border Leaf стають сусідами у спільному L2-сегменті (`Side A` + `Side B`), що за часткової відмови штовхає трафік через vPC peer-link і позбавляє надійного BFD на SVI. За наявності SVL краще термінувати два незалежні `sub-interface` лінки в режимі `p2p` (`Node 115` -> `SW1`, `Node 116` -> `SW2`). Уточнення: Чи підтримується OSPF BFD на таких `sub-interface`? Так, без обмежень vPC SVI.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння зон Regular та NSSA на ACI OSPF L3Out',
        objectives: [
          'Підняти сусідство OSPF `FULL` у режимі `p2p` між `ALPHA-BL-105` (`Node 115`) і маршрутизатором ядра в NSSA Area `0.0.0.10`.',
          'Побачити `BD-WEB-101` (`10.101.1.0/24`) у `show ip ospf database nssa-external` як `Type-7` LSA.'
        ],
        steps: [
          'Перевірте `ospfExtP` і `ospfIfPol` через `moquery` на `APIC-ALPHA-01` (`areaId: 0.0.0.10`, `areaType: nssa`, `nwT: p2p`).',
          'Переконайтеся, що `show ip ospf neighbors vrf TEN-PRODUCTION:VRF-PROD` показує стан `FULL` на `Node 115`.',
          'Перевірте наявність `10.101.1.0/24` у `nssa-external` та отримання зовнішніх маршрутів на `Node 111` через Spine MP-BGP.'
        ]
      }
    },
    {
      title: 'Typy obszarów OSPF w L3Out (Regular, Stub, NSSA Type-7/5), redystrybucja LSA i niezgodność Area-ID',
      designBrief:
        'Zaprojektuj zewnętrzny peering OSPF na ALPHA-BL-105/106 w obszarach Regular, Stub i NSSA, śledząc translację prefiksów MP-BGP VPNv4 do Type-5/Type-7 LSA oraz unikając pułapek Area-ID, MTU i pętli ABR.',
      overview:
        'Przy łączeniu `VRF-PROD` z rdzeniem Catalyst 9500 przez **OSPF**, przełączniki `ALPHA-BL-105/106` pełnią rolę **ASBR** (redystrybuując podsieci BD i trasy MP-BGP do OSPF). Wybór między obszarem **Regular**, **Stub** a **NSSA** decyduje o generowanych LSA (`Type-5` vs `Type-7`) oraz o tym, czy rdzeń w ogóle pozna podsieci BD. Rygorystyczne wymagania zgodności OSPF (`Area ID`, `Area Type`, `MTU`, timery i `Network Type` `p2p` vs `broadcast`) często zatrzymują sąsiedztwo w stanie `EXSTART` lub `INIT`.',
      keyConcepts: [
        {
          term: 'Typy obszarów OSPF (`Regular`, `Stub`, `NSSA`) w `ospfExtP`',
          detail: 'W obszarze **Regular** Border Leafy rozgłaszają podsieci BD (`BD-WEB-101`) jako **Type-5 External LSA**. **Stub / Totally Stubby** blokuje Type-5 LSA — ACI **nie może wtedy rozgłaszać podsieci BD** do obszaru Stub! **NSSA** pozwala rozgłaszać BD jako **Type-7 LSA**, które zewnętrzny ABR tłumaczy na Type-5 do Area 0.'
        },
        {
          term: 'Dwukierunkowa redystrybucja i współpraca z fabrycznym MP-BGP',
          detail: '`Node 115/116` redystrybuują trasy OSPF do **MP-BGP VPNv4** dla leafów obliczeniowych (`Node 111..114`), a podsieci BD (`public` + `fvRsBDToOut`) do OSPF LSA. Stosuj **route-tag** przy podwójnych Border Leaf, by wyeliminować pętle zwrotne.'
        },
        {
          term: 'Zgodność polityk interfejsu: `p2p` vs `broadcast`, `MTU` i `Area Type`',
          detail: '`ospfIfPol` domyślnie używa `broadcast` (elekcja DR/BDR), więc na łączach `l3-port`/`sub-interface` należy jawnie ustawić **`Point-to-Point` (`p2p`)**. Niezgodność `MTU 9000` na `IPG-L3OUT-WAN` wobec `1500` na Catalyst 9500 bez `mtu-ignore` blokuje OSPF w stanie `EXSTART`.'
        },
        {
          term: 'Format Area-ID i translacja NSSA `Type-7/Type-5`',
          detail: 'APIC akceptuje Area ID w zapisie kropkowym (`0.0.0.10`) lub całkowitym (`10`), lecz flaga typu obszaru (`NSSA`/`Stub`) musi zgadzać się z sąsiadem. W NSSA z dwoma zewnętrznymi ABR translację Type-7 na Type-5 wykonuje ABR o wyższym Router ID.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ LSA OSPF na ACI Border Leaf: obszar Regular vs NSSA',
          detail:
            'Potok redystrybucji OSPF na `ALPHA-BL-105/106`:\n```\n[BD-WEB-101: 10.101.1.0/24] --(public + fvRsBDToOut)--> [ALPHA-BL-105 (ASBR)]\n   |-- If Area Type = Regular : Advertises 10.101.1.0/24 as Type-5 External LSA\n   |-- If Area Type = NSSA    : Advertises 10.101.1.0/24 as Type-7 NSSA LSA --> [Core ABR] -> Type-5\n   |-- If Area Type = Stub    : Type-5 blocked! Core routers NEVER learn 10.101.1.0/24!\n```'
        },
        {
          title: 'Graceful Restart, BFD i strojenie kosztu (`ospfIfPol`)',
          detail: 'Ustaw `Point-to-Point` w `ospfIfPol` na `sub-interface`, włącz `BFD` dla subsekundowej detekcji (na `l3-port`/`sub-interface`) i włącz `passive` wyłącznie na interfejsach bez sąsiadów. Uzgodnij `reference-bandwidth` (`ospfCtxPol`) z rdzeniem sieci.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź identyczność `Area ID`, `Area Type`, uwierzytelniania (MD5/SHA), timerów `Hello/Dead` i `MTU` (`9000` vs `1500`) po obu stronach. Ryzyko operacyjne: umieszczenie ACI L3Out w obszarze **Stub** zablokuje rozgłaszanie podsieci BD (`Type-5` zakazane), przerywając trasę powrotną z rdzenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed zmianą `Area Type` lub `Network Type` przetestuj nowy `ospfIfPol` na zapasowym Border Leaf (`Node 116`) albo podnieś `cost` (`65535`) na `Node 115`, by łagodnie zdjąć ruch; przywrócenie `ospfExtP` odtwarza LSA w jednym cyklu SPF.'
        }
      ],
      cliTitles: [
        'Inspekcja zewnętrznej polityki OSPF, ustawień obszaru i interfejsu na APIC (Simulated evidence)',
        'Weryfikacja sąsiadów OSPF, bazy LSA (Type-5/Type-7) i tablicy VRF RIB na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `L3OUT-CORE-OSPF` z `areaId: 0.0.0.10`, `areaType: nssa` i `ospfIfPol` `nwT: p2p`. Na `ALPHA-BL-105` polecenie `show ip ospf neighbors` pokazuje `FULL` (`10.254.2.1`), a `show ip ospf database nssa-external` zawiera `10.101.1.0/24` (`Type-7`) od `10.255.115.1`.',
      comparisonTable: {
        title: 'Typy obszarów OSPF w Cisco ACI L3Out (`ospfExtP`)',
        headers: ['Typ obszaru', 'Rozgłaszanie podsieci BD z ACI', 'Trasy zewnętrzne do ACI', 'Typowe zastosowanie w rdzeniu'],
        rows: [
          ['Regular (`0.0.0.0` / inny)', 'Tak (`Type-5` External LSA)', 'Pełne Type-1/2/3/5 LSA', 'Standardowy peering z rdzeniem'],
          ['Stub / Totally Stubby', '**Nie** (Type-5 LSA zakazane!)', 'Tylko Summary/Default Type-3', 'Rzadko; tylko gdy podsieci BD nie muszą iść w OSPF'],
          ['NSSA (`Not-So-Stubby`)', 'Tak (`Type-7` NSSA LSA)', 'Type-3/Type-7 + Default Type-7', 'Obszary brzegowe bez zalewania zewnętrznymi Type-5']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo OSPF na ALPHA-BL-105 Eth1/47.3903 utknęło w EXSTART/EXCHANGE i ciągle się resetuje',
          causes: [
            'Niezgodność MTU: `IPG-L3OUT-WAN` wymusza `MTU 9000` w ACI, podczas gdy port Catalyst 9500 ma `MTU 1500` bez `mtu-ignore`.',
            'Rozbieżność `Network Type` (`broadcast` vs `p2p`) zakłóca wymianę DBD.'
          ],
          resolution: [
            'Sprawdź `show ip ospf interface ethernet 1/47.3903` na `Node 115` i porównaj MTU z routerem rdzeniowym.',
            'Wyrównaj MTU po obu stronach oraz ustaw `p2p` na obu urządzeniach.'
          ]
        },
        {
          symptom: 'Sąsiedztwo OSPF osiąga stan FULL w Area 0.0.0.10, lecz routery rdzeniowe nie widzą BD-WEB-101 (10.101.1.0/24)',
          causes: [
            '`ospfExtP` skonfigurowano jako `stub` zamiast `regular` lub `nssa`, blokując generację `Type-5`/`Type-7` LSA.',
            '`BD-WEB-101` nie ma flagi `public` ani powiązania `fvRsBDToOut` z `L3OUT-CORE-OSPF`.'
          ],
          resolution: [
            'Sprawdź `moquery -c ospfExtP` (`areaType: regular` lub `nssa`) oraz `fvRsBDToOut` na `BD-WEB-101`.',
            'Zweryfikuj `show ip ospf database external` / `nssa-external` na `Node 115`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ACI L3Out umieszczony w obszarze OSPF Stub NIE może rozgłaszać podsieci Bridge Domain do zewnętrznych routerów?',
          a: 'B1-B2: Standard RFC zabrania w obszarze Stub zewnętrznych LSA typu 5, a ACI rozgłasza podsieci Bridge Domain w OSPF właśnie poprzez redystrybucję jako External LSA. Szczegóły Senior: Na `ALPHA-BL-105` podsieć `BD-WEB-101` (`10.101.1.0/24`) jest redystrybuowana jako `Type-5` w obszarze Regular lub `Type-7` w NSSA. Ponieważ Stub i Totally Stubby blokują Type-5 i nie obsługują Type-7, ACI wstrzymuje rozgłaszanie BD. Dopytanie: Czy ACI przyjmie trasy z obszaru Stub? Tak, trasę domyślną Type-3 z ABR.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie są najczęstsze przyczyny zatrzymania sąsiedztwa OSPF na L3Out w stanie INIT lub EXSTART?',
          a: 'B1-B2: `INIT` wskazuje zwykle na jednostronne blokowanie multicastu/ACL lub zły VLAN, natomiast `EXSTART` niemal zawsze oznacza niezgodność MTU. Szczegóły Senior: `IPG-L3OUT-WAN` często ustawia `MTU 9000`, gdy porty Catalyst mają `1500` — bez zgodnego MTU (lub `mtu-ignore`) pakiety DBD nie przechodzą `EXSTART`. Przyczyny `INIT` to błędny `vlan-3903`, inny `Area ID` / `Area Type` (bit `NSSA` w Hello) lub niezgodne klucze uwierzytelniania. Dopytanie: Wybrać `p2p` czy `broadcast` na łączu punkt-punkt? Zawsze `p2p`, aby pominąć elekcję DR/BDR.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak ACI zarządza kosztem OSPF i wyborem trasy, gdy dwa Border Leaf (ALPHA-BL-105/106) łączą się z tym samym rdzeniem OSPF?',
          a: 'B1-B2: Oba Border Leafy prowadzą niezależne procesy OSPF w `VRF-PROD`, rozgłaszają BD z identycznymi domyślnymi metrykami E2/N2 i wstrzykują trasy zewnętrzne do Spine MP-BGP. Szczegóły Senior: Oba węzły odbierają prefiksy OSPF (`AD 110`) i przekazują je do Spine MP-BGP VPNv4 (`ECMP` przy równych metrykach). W razie włączenia tranzytu `export-rtctrl` bezwzględnie użyj tagów tras OSPF, by zapobiec pętli między `Node 115` i `Node 116`. Dopytanie: Jak wyróżnić `Node 115` jako główny? Zmień koszt interfejsu lub Local Preference w MP-BGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół chce połączyć ACI z OSPF Area 0 przez L2 vPC port-channel do dwóch Catalyst 9500 w SVL. Jakie są zagrożenia?',
          a: 'B1-B2: Uruchomienie OSPF na vPC `ext-svi` komplikuje relacje DR/BDR przez vPC peer-link i niesie ograniczenia BFD w porównaniu z niezależnymi łączami `p2p`. Szczegóły Senior: Na vPC `ext-svi` oba Border Leafy stają się sąsiadami w jednym segmencie L2 (`Side A` + `Side B`), co przy częściowej awarii kieruje ruch przez vPC peer-link i ogranicza BFD na SVI. Przy SVL lepiej terminować dwa niezależne łącza `sub-interface` w trybie `p2p` (`Node 115` -> `SW1`, `Node 116` -> `SW2`). Dopytanie: Czy takie łącza `sub-interface` obsługują OSPF BFD? Tak, bez zastrzeżeń vPC SVI.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie zachowania obszarów Regular i NSSA na ACI OSPF L3Out',
        objectives: [
          'Zestawić sąsiedztwo OSPF `FULL` w trybie `p2p` między `ALPHA-BL-105` (`Node 115`) a routerem rdzenia w obszarze NSSA `0.0.0.10`.',
          'Zaobserwować `BD-WEB-101` (`10.101.1.0/24`) w `show ip ospf database nssa-external` jako `Type-7` LSA.'
        ],
        steps: [
          'Zbadaj `ospfExtP` i `ospfIfPol` przez `moquery` na `APIC-ALPHA-01` (`areaId: 0.0.0.10`, `areaType: nssa`, `nwT: p2p`).',
          'Potwierdź stan `FULL` w `show ip ospf neighbors vrf TEN-PRODUCTION:VRF-PROD` na `Node 115`.',
          'Sprawdź obecność `10.101.1.0/24` w `nssa-external` oraz odbiór tras zewnętrznych na `Node 111` przez Spine MP-BGP.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd',
    {
      title: 'BGP в L3Out (eBGP до WAN-RTR-01/02, нюанси iBGP, allowas-in/as-override, BFD і Soft-Reconfig)',
      designBrief:
        'Побудуйте детермінований зовнішній BGP-піринг на ALPHA-BL-105/106 (AS 65100) до WAN-RTR-01/02 (AS 65500), керуючи запобіганням петлям в eBGP/iBGP, allowas-in/as-override, таймерами BFD та soft-reconfiguration.',
      overview:
        '**eBGP** є пріоритетним зовнішнім протоколом Cisco ACI для корпоративного WAN і між-ЦОД L3Out, оскільки його **AS-Path** природно запобігає петлям, легко масштабується на `ALPHA-BL-105/106` та узгоджується з внутрішнім ядром **MP-BGP VPNv4 (`AS 65100`)**. У `DC-ALPHA` обʼєкт `L3OUT-WAN-BGP` піднімає eBGP (`AS 65100` <-> `AS 65500`) із `WAN-RTR-01/02`. Інженер повинен знати обмеження **iBGP L3Out**, вирішення колізій однакових ASN через **`allowas-in`** або **`as-override`**, а також відмінність **`Soft Reconfiguration Inbound`** від **`Route Refresh`**.',
      keyConcepts: [
        {
          term: 'eBGP проти iBGP на Border Leaf (`bgpPeerP`)',
          detail: '**eBGP** (`AS 65100` <-> `AS 65500`) автоматично встановлює `next-hop-self` у фабричному MP-BGP та перевіряє `AS-Path`. **iBGP** (`AS 65100` <-> `AS 65100`) підпорядковується правилам split-horizon відносно `ALPHA-SPINE-101/102` і зберігає зовнішній next-hop без явного `next-hop-self`.'
        },
        {
          term: '`allowas-in` проти `as-override` у Multi-Site / MPLS WAN',
          detail: 'Коли `DC-ALPHA` і `DC-BETA` поділяють `AS 65100` через MPLS `AS 65500` (`WAN-RTR-01/02`), маршрути `DC-BETA` приходять з `AS 65100` у шляху та відхиляються eBGP на `ALPHA-BL-105`! Це виправляється через **`allowas-in`** на `bgpPeerP` (з обовʼязковим route-map фільтром) або **`as-override`** на `WAN-RTR-01`.'
        },
        {
          term: 'BGP BFD, таймери Keepalive/Hold та Graceful Restart (`bgpTimersPol`)',
          detail: 'Типові таймери BGP (`60s`/`180s`) затримують перемикання при тихих обривах. **BGP BFD (`50 ms x 3`)** на `sub-interface` чи `l3-port` дає конвергенцію за `150 ms`, а **Graceful Restart (`gr`)** зберігає таблиці просування під час перезапуску control plane.'
        },
        {
          term: 'Soft Reconfiguration Inbound, Route Refresh та ліміт префіксів (`bgpPeerPfxPol`)',
          detail: '**`Soft Reconfiguration Inbound`** зберігає сирий `Adj-RIB-In` у RAM (`show bgp ... received-routes`), але витрачає памʼять, тоді як **`Route Refresh`** (RFC 2918) запитує оновлення динамічно. Завжди задавайте **`Maximum Prefix Limit` (`bgpPeerPfxPol`)** (напр., `5000`), щоб захистити TCAM від випадкового витоку повної таблиці Інтернету.'
        }
      ],
      architectureDetails: [
        {
          title: 'Топологія подвійних Border Leaf eBGP (AS 65100 <-> AS 65500) в EuroForge',
          detail:
            'Відмовостійкий піринг eBGP у `DC-ALPHA` (`VRF-PROD`):\n```\n[WAN-RTR-01 (AS 65500)] ===== eBGP + BFD (vlan-3901) ===== [ALPHA-BL-105 (Node 115, AS 65100)]\n         \\                                                    /\n          \\--- (Optional cross-peering via SVI/subint) ------/\n          /                                                  \\\n[WAN-RTR-02 (AS 65500)] ===== eBGP + BFD (vlan-3902) ===== [ALPHA-BL-106 (Node 116, AS 65100)]\n* Spine MP-BGP RR (ALPHA-SPINE-101/102) distributes 172.16.0.0/12 to Compute Leaves Node 111..114.\n```'
        },
        {
          title: 'eBGP Multihop, видалення Private-AS та Local-AS (`bgpAsP`)',
          detail: 'Для пірингу між loopback-адресами увімкніть `ebgp-multihop` (`ttl >= 2`), `disable-connected-check` і додайте статичні маршрути до loopback сусіда. Для безшовної зміни ASN під час міграцій `bgpAsP` (`localAsn` + `replace-as`) підставляє старий ASN на конкретному L3Out без зміни фабричного `AS 65100`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: узгодьте Fabric BGP AS (`65100`) і `remote-as` на `WAN-RTR-01/02`, задайте `bgpPeerPfxPol` із запасом вище поточних маршрутів WAN та перевірте підтримку BFD на обраному `ifInstT`. Операційний ризик: увімкнення `allowas-in` без жорсткого префікс-фільтра між двома L3Out одного `AS 65100` вимикає захист від петель eBGP і здатне зациклити маршрути між `DC-ALPHA` і `DC-BETA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: застосовуйте зміни BGP-таймерів, `allowas-in` або Route Map спершу на `ALPHA-BL-106` (`Node 116`), знизивши його пріоритет (`LP 90` або AS-Path prepend). При нестабільності сесії встановіть `adminSt: disabled` на `bgpPeerP` на `Node 116`, залишаючи трафік на `Node 115`.'
        }
      ],
      cliTitles: [
        'Перевірка обʼєктів BGP-сусідів, ASN, таймерів і ліміту префіксів на APIC (Simulated evidence)',
        'Перевірка сесій eBGP, отриманих/оголошених префіксів та BFD на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` показує `bgpPeerP` (`10.254.1.1`, `bfd`) із `bgpAsP` (`asn: 65500`) та `bgpPeerPfxPol` (`maxPfx: 5000`). На `ALPHA-BL-105` сесія `10.254.1.1` перебуває в `Established`, отримує `172.16.0.0/12`, оголошує `10.101.1.0/24` і `10.104.1.0/24`, а BFD у стані `Up`.',
      comparisonTable: {
        title: 'Порівняння eBGP, iBGP та режимів обходу AS-Path в ACI L3Out',
        headers: ['Параметр / Поведінка', 'eBGP L3Out (Стандарт)', 'iBGP L3Out (Спецвипадок)', 'eBGP + `allowas-in` / `as-override`'],
        rows: [
          ['Захист від петель', 'Нативна перевірка `AS-Path`', 'iBGP split-horizon', 'Послаблений `AS-Path` (`потрібен Route Map`)'],
          ['Обробка Next-Hop', 'Ставить `next-hop-self` у MP-BGP', 'Зберігає IP сусіда без `next-hop-self`', 'Ставить `next-hop-self` у MP-BGP'],
          ['Підтримка BFD', 'Повна на `l3-port` / `sub-interface`', 'Підтримується на `l3-port` / `sub-int`', 'Повна на `l3-port` / `sub-interface`'],
          ['Multi-Site з єдиним ASN', 'Відхиляє префікси іншого сайту (`AS 65100`)', 'Складні залежності RR і next-hop', 'Приймає префікси сусіднього сайту через WAN'],
          ['Рекомендоване використання', 'Типовий вибір для WAN / DC / FW', 'Лише коли ядро вимагає той самий ASN', 'Multi-Site ACI з одним ASN поверх MPLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія eBGP із WAN-RTR-01 в Established, але префікси з DC-BETA (також AS 65100) через WAN AS 65500 не зʼявляються в таблиці BGP ALPHA-BL-105',
          causes: [
            'BGP на `ALPHA-BL-105` відкидає вхідні оновлення з `AS 65100` в `AS-Path` через стандартний захист від петель eBGP.',
            'Не налаштовано ні `allowas-in` на `bgpPeerP`, ні `as-override` на `WAN-RTR-01`.'
          ],
          resolution: [
            'Перевірте `show bgp ipv4 unicast neighbors 10.254.1.1` щодо відкинутих оновлень.',
            'Налаштуйте `as-override` на `WAN-RTR-01/02` (або `allowas-in 1` у парі зі строгим вхідним Route Map для префіксів `DC-BETA`).'
          ]
        },
        {
          symptom: 'Піринг eBGP скидається з помилкою "Maximum-Prefix exceeded" або зависає на 180 секунд при обриві лінку',
          causes: [
            'Перевищено поріг `maxPfx` у `bgpPeerPfxPol` через незапланований витік маршрутів із `WAN-RTR-01`.',
            'Вимкнено `BFD` на `bgpPeerP` або відсутня `bfdIfPol` на `l3extLIfP`, що лишає `180 s` hold-time.'
          ],
          resolution: [
            'Перегляньте `show bgp ipv4 unicast neighbors 10.254.1.1` і додайте префікс-фільтр перед перезапуском сесії.',
            'Привʼяжіть `bfdIfPol` (`50 ms x 3`) до `l3extLIfP` та увімкніть `BFD` на `bgpPeerP`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco настійно рекомендує eBGP замість iBGP для зовнішніх L3Out у ACI?',
          a: 'B1-B2: eBGP використовує номери AS для автоматичного запобігання петлям і задає next-hop-self, тоді як iBGP втручається у внутрішній MP-BGP Spine Route Reflector. Деталі Senior: Оскільки фабрика всередині працює на **iBGP (MP-BGP VPNv4, `AS 65100`)**, зовнішній iBGP-сусід потрапляє в ту саму AS — підпадаючи під правила split-horizon і залишаючи зовнішній next-hop без спеціальних налаштувань. eBGP чітко розділяє зовнішню автономну систему на `Node 115/116`. Уточнення: Коли iBGP L3Out виправданий? У перехідних brownfield-міграціях, коли старий маршрутизатор не може змінити ASN чи застосувати `local-as`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли DC-ALPHA і DC-BETA використовують спільний AS 65100 поверх MPLS WAN (AS 65500), що відбувається з префіксами DC-BETA на ALPHA-BL-105 і як це безпечно виправити?',
          a: 'B1-B2: `ALPHA-BL-105` відкидає маршрути `DC-BETA`, бо бачить власний `AS 65100` в AS-Path; це виправляється через `as-override` на WAN або `allowas-in` зі строгим фільтром на ACI. Деталі Senior: Поява власної `AS 65100` блокує оновлення ще на етапі **Route Acceptance**. Увімкнення `allowas-in` (`1`) без фільтрації дозволить повернути власні префікси `DC-ALPHA` назад у разі відбиття від WAN, тому обовʼязково комбінуйте його з вхідним Route Map (або вмикайте `as-override` + SoO на `WAN-RTR-01`). Уточнення: Чи покаже `Soft Reconfiguration` відкинуті через AS-Path маршрути? Часто відкидання відбувається до збереження в `Adj-RIB-In` — перевіряйте після `allowas-in` із deny-фільтром.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Який компроміс між `Soft Reconfiguration Inbound` та `Route Refresh` на ALPHA-BL-105/106?',
          a: 'B1-B2: `Route Refresh` запитує маршрути повторно без витрати RAM, а `Soft Reconfiguration` зберігає сиру копію в памʼяті для миттєвого перерахунку політик та діагностики. Деталі Senior: За підтримки RFC 2918 (`Route Refresh`) зміни Route Map оновлюють RIB без дублювання таблиці в памʼяті. `Soft Reconfiguration Inbound` споживає додаткову DRAM на Border Leaf, але відкриває команду `show bgp ... received-routes` для порівняння до і після політик. Уточнення: Що буде при `clear bgp ... soft in` без обох механізмів? BGP-сесія повністю розірветься!',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо на `L3OUT-WAN-BGP` увімкнено BFD, що станеться при перезапуску процесу BGP на `WAN-RTR-01` за збереженого фізичного лінку, і як взаємодіють Graceful Restart та BFD?',
          a: 'B1-B2: BFD зафіксує зупинку відповідей за `150 ms` і негайно розірве BGP; Graceful Restart спрацює лише якщо BFD зберігає стан під час рестарту або узгоджений із NSF/GR. Деталі Senior: Звичайний однохоповий BFD скидає сесію за `150 ms`, перемикаючи трафік на `ALPHA-BL-106`. Якщо `WAN-RTR-01` робить **NSF / Graceful Restart** із збереженням data plane, BFD повинен підтримувати forwarding-plane survival (`C-bit`), інакше BFD убʼє сесію раніше, ніж резервний контролер відновиться. Уточнення: Чи повинні таймери BFD бути однаковими з обох боків? Ні, BFD узгоджує повільніший інтервал із двох сторін.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова eBGP (`AS 65100` <-> `AS 65500`) із BFD та захищеним `allowas-in`',
        objectives: [
          'Підтвердити `Established` eBGP та `Up` BFD між `ALPHA-BL-105` (`Node 115`) і `WAN-RTR-01` (`10.254.1.1`).',
          'Порівняти `received-routes` проти `routes` через `Soft Reconfiguration Inbound` під час тесту `allowas-in`.'
        ],
        steps: [
          'Перегляньте `bgpPeerP`, `bgpAsP` і `bgpPeerPfxPol` через `moquery` на `APIC-ALPHA-01`.',
          'Виконайте `show bgp ipv4 unicast neighbors 10.254.1.1` і `show bfd neighbors` на `Node 115`.',
          'Перевірте, що `advertised-routes` містить `10.101.1.0/24` і `10.104.1.0/24`, а `received-routes` — `172.16.0.0/12`.'
        ]
      }
    },
    {
      title: 'BGP w L3Out (eBGP do WAN-RTR-01/02, uwagi o iBGP, allowas-in/as-override, BFD i Soft-Reconfig)',
      designBrief:
        'Zaprojektuj deterministyczny peering eBGP na ALPHA-BL-105/106 (AS 65100) do WAN-RTR-01/02 (AS 65500), zarządzając ochroną przed pętlami eBGP/iBGP, allowas-in/as-override, timerami BFD oraz soft-reconfiguration.',
      overview:
        '**eBGP** jest preferowanym przez Cisco ACI protokołem zewnętrznym dla sieci korporacyjnych WAN i połączeń między DC, ponieważ atrybut **AS-Path** natywnie zapobiega pętlom, skaluje się na `ALPHA-BL-105/106` i współgra z wewnętrznym rdzeniem **MP-BGP VPNv4 (`AS 65100`)**. W `DC-ALPHA` obiekt `L3OUT-WAN-BGP` zestawia eBGP (`AS 65100` <-> `AS 65500`) z `WAN-RTR-01/02`. Inżynier musi znać także ograniczenia **iBGP L3Out**, obsługę kolizji identycznych ASN przez **`allowas-in`** / **`as-override`** oraz różnicę między **`Soft Reconfiguration Inbound`** a **`Route Refresh`**.',
      keyConcepts: [
        {
          term: 'eBGP vs iBGP na Border Leaf (`bgpPeerP`)',
          detail: '**eBGP** (`AS 65100` <-> `AS 65500`) automatycznie ustawia `next-hop-self` w fabrycznym MP-BGP i sprawdza `AS-Path`. **iBGP** (`AS 65100` <-> `AS 65100`) podlega regułom split-horizon wobec `ALPHA-SPINE-101/102` i zachowuje zewnętrzny next-hop bez jawnego `next-hop-self`.'
        },
        {
          term: '`allowas-in` vs `as-override` w architekturze Multi-Site / MPLS WAN',
          detail: 'Gdy `DC-ALPHA` i `DC-BETA` współdzielą `AS 65100` przez MPLS `AS 65500` (`WAN-RTR-01/02`), trasy `DC-BETA` docierają z `AS 65100` w ścieżce i są odrzucane przez eBGP na `ALPHA-BL-105`! Naprawia to **`allowas-in`** na `bgpPeerP` (koniecznie z filtrem route-map) lub **`as-override`** na `WAN-RTR-01`.'
        },
        {
          term: 'BGP BFD, timery Keepalive/Hold i Graceful Restart (`bgpTimersPol`)',
          detail: 'Domyślne timery BGP (`60s`/`180s`) wydłużają awarię przy cichej utracie ścieżki. **BGP BFD (`50 ms x 3`)** na `sub-interface` lub `l3-port` daje detekcję w `150 ms`, a **Graceful Restart (`gr`)** utrzymuje tablice przekazywania przy restarcie płaszczyzny sterowania.'
        },
        {
          term: 'Soft Reconfiguration Inbound, Route Refresh i limity prefiksów (`bgpPeerPfxPol`)',
          detail: '**`Soft Reconfiguration Inbound`** przechowuje surowy `Adj-RIB-In` w RAM (`show bgp ... received-routes`), lecz zużywa pamięć, podczas gdy **`Route Refresh`** (RFC 2918) odświeża trasy na żądanie. Zawsze ustaw **`Maximum Prefix Limit` (`bgpPeerPfxPol`)** (np. `5000`), by chronić TCAM przed wyciekiem pełnej tablicy Internetu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Topologia podwójnych Border Leaf eBGP (AS 65100 <-> AS 65500) w EuroForge',
          detail:
            'Odporny peering eBGP w `DC-ALPHA` (`VRF-PROD`):\n```\n[WAN-RTR-01 (AS 65500)] ===== eBGP + BFD (vlan-3901) ===== [ALPHA-BL-105 (Node 115, AS 65100)]\n         \\                                                    /\n          \\--- (Optional cross-peering via SVI/subint) ------/\n          /                                                  \\\n[WAN-RTR-02 (AS 65500)] ===== eBGP + BFD (vlan-3902) ===== [ALPHA-BL-106 (Node 116, AS 65100)]\n* Spine MP-BGP RR (ALPHA-SPINE-101/102) distributes 172.16.0.0/12 to Compute Leaves Node 111..114.\n```'
        },
        {
          title: 'eBGP Multihop, usuwanie Private-AS i Local-AS (`bgpAsP`)',
          detail: 'Przy peeringu do adresów loopback włącz `ebgp-multihop` (`ttl >= 2`), `disable-connected-check` i dodaj trasy statyczne do loopbacka partnera. W trakcie migracji ASN `bgpAsP` (`localAsn` + `replace-as`) prezentuje stary ASN na jednym L3Out przy zachowaniu fabrycznego `AS 65100`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: uzgodnij Fabric BGP AS (`65100`) z `remote-as` na `WAN-RTR-01/02`, zwymiaruj `bgpPeerPfxPol` powyżej skali tras WAN i sprawdź wsparcie BFD dla wybranego `ifInstT`. Ryzyko operacyjne: włączenie `allowas-in` bez ścisłego filtra prefiksów między dwoma L3Out o tym samym `AS 65100` znosi ochronę przed pętlami eBGP między `DC-ALPHA` a `DC-BETA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zmiany timerów BGP, `allowas-in` czy Route Map wdrażaj najpierw na `ALPHA-BL-106` (`Node 116`) po obniżeniu preferencji (`LP 90` lub AS-Path prepend). W razie niestabilności ustaw `adminSt: disabled` na `bgpPeerP` na `Node 116`, utrzymując ruch na `Node 115`.'
        }
      ],
      cliTitles: [
        'Inspekcja obiektów sąsiadów BGP, ASN, timerów i limitu prefiksów na APIC (Simulated evidence)',
        'Weryfikacja sesji eBGP, prefiksów odebranych/rozgłoszonych i stanu BFD na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `bgpPeerP` (`10.254.1.1`, `bfd`) z `bgpAsP` (`asn: 65500`) oraz `bgpPeerPfxPol` (`maxPfx: 5000`). Na `ALPHA-BL-105` sesja `10.254.1.1` jest `Established`, odbiera `172.16.0.0/12`, rozgłasza `10.101.1.0/24` i `10.104.1.0/24`, a BFD ma stan `Up`.',
      comparisonTable: {
        title: 'Porównanie eBGP, iBGP i opcji omijania AS-Path w ACI L3Out',
        headers: ['Cecha / Zachowanie', 'eBGP L3Out (Standard)', 'iBGP L3Out (Przypadek szczególny)', 'eBGP + `allowas-in` / `as-override`'],
        rows: [
          ['Ochrona przed pętlą', 'Natywne sprawdzanie `AS-Path`', 'iBGP split-horizon', 'Złagodzony `AS-Path` (`wymaga Route Map`)'],
          ['Obsługa Next-Hop', 'Ustawia `next-hop-self` w MP-BGP', 'Zachowuje IP sąsiada bez `next-hop-self`', 'Ustawia `next-hop-self` w MP-BGP'],
          ['Obsługa BFD', 'Pełna na `l3-port` / `sub-interface`', 'Wspierane na `l3-port` / `sub-int`', 'Pełna na `l3-port` / `sub-interface`'],
          ['Multi-Site z jednym ASN', 'Odrzuca prefiksy siostrzanej lokalizacji (`AS 65100`)', 'Złożone zależności RR i next-hop', 'Akceptuje prefiksy z drugiej lokalizacji przez WAN'],
          ['Zalecane użycie', 'Domyślny wybór dla WAN / DC / FW', 'Tylko gdy rdzeń wymaga tego samego ASN', 'Multi-Site ACI z jednym ASN przez MPLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja eBGP z WAN-RTR-01 jest Established, lecz prefiksy z DC-BETA (również AS 65100) przez WAN AS 65500 nie pojawiają się w tablicy BGP ALPHA-BL-105',
          causes: [
            'BGP na `ALPHA-BL-105` odrzuca aktualizacje zawierające `AS 65100` w `AS-Path` z powodu standardowej ochrony przed pętlami eBGP.',
            'Nie skonfigurowano `allowas-in` na `bgpPeerP` ani `as-override` na `WAN-RTR-01`.'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast neighbors 10.254.1.1` pod kątem odrzuconych prefiksów.',
            'Wdróż `as-override` na `WAN-RTR-01/02` (lub `allowas-in 1` z restrykcyjnym wejściowym Route Map akceptującym wyłącznie podsieci `DC-BETA`).'
          ]
        },
        {
          symptom: 'Sesja eBGP resetuje się z komunikatem "Maximum-Prefix exceeded" lub wisi 180 sekund po rozłączeniu światłowodu',
          causes: [
            'Przekroczono próg `maxPfx` w `bgpPeerPfxPol` wskutek niezamierzonego wycieku tras z `WAN-RTR-01`.',
            'Wyłączono `BFD` na `bgpPeerP` lub brak `bfdIfPol` na `l3extLIfP`, pozostawiając `180 s` hold-time.'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast neighbors 10.254.1.1` i zastosuj filtr prefiksów przed resetem sesji.',
            'Podepnij `bfdIfPol` (`50 ms x 3`) do `l3extLIfP` i włącz `BFD` na `bgpPeerP`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco zdecydowanie zaleca eBGP zamiast iBGP dla zewnętrznych L3Out w ACI?',
          a: 'B1-B2: eBGP używa numerów AS do automatycznego blokowania pętli i ustawia next-hop-self, podczas gdy iBGP koliduje z wewnętrznym MP-BGP Spine Route Reflector. Szczegóły Senior: Ponieważ fabryka wewnętrznie działa na **iBGP (MP-BGP VPNv4, `AS 65100`)**, zewnętrzny sąsiad iBGP należy do tego samego AS — podlega regułom split-horizon i zachowuje zewnętrzny next-hop bez dodatkowych reguł. eBGP czysto zamyka granicę AS na `Node 115/116`. Dopytanie: Kiedy w ogóle stosuje się iBGP L3Out? Głównie w migracjach brownfield, gdy stary router nie może zmienić ASN ani użyć `local-as`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Gdy DC-ALPHA i DC-BETA dzielą AS 65100 przez MPLS WAN (AS 65500), co dzieje się z prefiksami DC-BETA na ALPHA-BL-105 i jak to bezpiecznie naprawić?',
          a: 'B1-B2: `ALPHA-BL-105` odrzuca trasy `DC-BETA`, widząc własne `AS 65100` w AS-Path; rozwiązaniem jest `as-override` na WAN lub `allowas-in` z rygorystycznym filtrem na ACI. Szczegóły Senior: Obecność własnego `AS 65100` odrzuca aktualizacje już na etapie **Route Acceptance**. Włączenie `allowas-in` (`1`) bez filtra grozi zapętleniem własnych prefiksów `DC-ALPHA` w razie odbicia przez WAN, więc zawsze łącz je z wejściowym Route Map (lub stosuj `as-override` + SoO na `WAN-RTR-01`). Dopytanie: Czy `Soft Reconfiguration` pokaże trasy odrzucone przez AS-Path? Zwykle odrzucenie następuje przed zapisem do `Adj-RIB-In` — sprawdzaj po włączeniu `allowas-in` z filtrem deny.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaki jest kompromis między `Soft Reconfiguration Inbound` a `Route Refresh` na ALPHA-BL-105/106?',
          a: 'B1-B2: `Route Refresh` pobiera trasy ponownie na żądanie bez zużywania RAM, a `Soft Reconfiguration` przechowuje surową kopię w pamięci dla natychmiastowego przeliczenia polityk i diagnostyki. Szczegóły Senior: Przy obsłudze RFC 2918 (`Route Refresh`) edycja Route Map aktualizuje RIB bez duplikowania tablicy w RAM. `Soft Reconfiguration Inbound` zużywa dodatkowy DRAM na Border Leaf, ale udostępnia `show bgp ... received-routes` do porównania przed i po filtracji. Dopytanie: Co się stanie po `clear bgp ... soft in` bez obu mechanizmów? Sesja BGP ulegnie twardemu resetowi!',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli na `L3OUT-WAN-BGP` działa BFD, co się stanie przy restarcie procesu BGP na `WAN-RTR-01` przy podtrzymanym łączu fizycznym i jak współdziałają Graceful Restart oraz BFD?',
          a: 'B1-B2: BFD wykryje brak odpowiedzi w `150 ms` i natychmiast zerwie BGP; Graceful Restart zadziała tylko wtedy, gdy BFD przetrwa restart płaszczyzny sterowania lub jest skoordynowane z NSF/GR. Szczegóły Senior: Zwykły BFD zamyka sesję w `150 ms`, kierując ruch do `ALPHA-BL-106`. Gdy `WAN-RTR-01` wykonuje **NSF / Graceful Restart** z zachowaniem data plane, BFD musi wspierać tryb przetrwania (`C-bit`), inaczej BFD zabije sesję przed przejęciem kontroli przez zapasowy kontroler. Dopytanie: Czy timery BFD muszą być identyczne po obu stronach? Nie, BFD negocjuje wolniejszy interwał z obu końców.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa eBGP (`AS 65100` <-> `AS 65500`) z BFD i bezpiecznym `allowas-in`',
        objectives: [
          'Zweryfikować stan `Established` eBGP i `Up` BFD między `ALPHA-BL-105` (`Node 115`) a `WAN-RTR-01` (`10.254.1.1`).',
          'Porównać `received-routes` z `routes` przy użyciu `Soft Reconfiguration Inbound` podczas testu `allowas-in`.'
        ],
        steps: [
          'Zbadaj `bgpPeerP`, `bgpAsP` i `bgpPeerPfxPol` przez `moquery` na `APIC-ALPHA-01`.',
          'Uruchom `show bgp ipv4 unicast neighbors 10.254.1.1` oraz `show bfd neighbors` na `Node 115`.',
          'Potwierdź, że `advertised-routes` zawiera `10.101.1.0/24` i `10.104.1.0/24`, a `received-routes` zwraca `172.16.0.0/12`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-l3out-route-control-import-export-maps
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-route-control-import-export-maps',
    {
      title: 'Route Maps, Route Profiles (Interleak проти route-map), Import/Export Route Control і асоціація BD (fvRsBDToOut)',
      designBrief:
        'Опануйте контроль маршрутизації в APIC: rtctrlProfile (Interleak проти route-map), правила Match/Set (Prefix, AS-Path, Community, Local-Pref, MED), Import/Export Route Control Enforcement та експорт BD через fvRsBDToOut.',
      overview:
        'Керування тим, які маршрути потрапляють у `VRF-PROD` від `WAN-RTR-01/02` та які підмережі Bridge Domain (`10.101.1.0/24`, `10.104.1.0/24`) оголошуються назовні, вимагає розуміння **Route Control Profiles (`rtctrlProfile`)** і **привʼязки Bridge Domain до L3Out (`fvRsBDToOut`)**. На відміну від NX-OS CLI, ACI розділяє профілі на **`route-map`** і **`Interleak`** та вимагає звʼязки `fvRsBDToOut` разом із прапорцем `public` на підмережі BD для експорту.',
      keyConcepts: [
        {
          term: 'Дві обовʼязкові умови для експорту підмереж BD (`fvBD` -> `l3extOut`)',
          detail: 'Border Leaf **ніколи** не оголосить підмережу BD назовні через `L3OUT-WAN-BGP`, доки не виконані ОБИДВІ умови: (1) `fvSubnet` (`10.101.1.1/24` на `BD-WEB-101`) має scope **`public` (`Advertised Externally`)**, І (2) `BD-WEB-101` має явний обʼєкт **`fvRsBDToOut`**, що вказує на `L3OUT-WAN-BGP`.'
        },
        {
          term: 'Режими `rtctrlProfile`: `route-map` проти `Interleak`',
          detail: 'Режим **`route-map`** (`Combinable` / `Global`) компілюється в стандартні BGP/OSPF route-map (`Local-Pref`, `AS-Path Prepend`, `MED`, `Community`), тоді як **`Interleak`** керує перерозподілом між протоколами або транзитом (`default-export` / `default-import`).'
        },
        {
          term: 'Типові профілі `default-export` / `default-import` та `enforceRtctrl`',
          detail: 'За замовчуванням `enforceRtctrl` на `l3extOut` має значення лише **`export`**, тобто всі прийняті BGP/OSPF маршрути потрапляють у RIB. Увімкнення **`Import Route Control Enforcement` (`enforceRtctrl: export,import`)** переводить вхідну політику в режим **default-deny**, пропускаючи лише префікси з `import-rtctrl` або `default-import`.'
        },
        {
          term: 'Умови Match (`rtctrlMatchRtDest`) та дії Set (`LP`/`MED`/`Prepend`)',
          detail: 'У контекстах `rtctrlCtxP` поєднують **`Match Rule`** (`rtctrlMatchRtDest` із `fromPfxLen`/`toPfxLen` для агрегатів) та **`Set Rule`** (`Local Preference`, `MED`, `AS-Path Prepend`, `Community`) для детермінованого вибору `ALPHA-BL-105` проти `ALPHA-BL-106`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр експорту внутрішніх BD і фільтрації зовнішнього імпорту',
          detail:
            'Потік контролю маршрутів на `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`):\n```\nOUTBOUND (BD -> WAN-RTR-01):\n  [BD-WEB-101 (10.101.1.1/24, public)] --(fvRsBDToOut)--> [L3OUT-WAN-BGP] --(default-export / Set MED/AS-Prepend)--> [WAN-RTR-01]\n  [BD-DB-103  (10.103.1.1/24, private)] --(No export)----X  (Never advertised externally!)\n\nINBOUND (WAN-RTR-01 -> VRF-PROD):\n  [WAN-RTR-01] --> [bgpPeerP Route-Map / default-import] --(if enforceRtctrl=import: check import-rtctrl / rtctrlProfile)--> [VRF-PROD RIB]\n```'
        },
        {
          title: 'Профіль рівня L3Out проти рівня конкретного BGP-сусіда',
          detail: 'Профілі з іменами **`default-export`** або **`default-import`** під `l3extOut` діють на весь L3Out. Щоб задати `ALPHA-BL-105` (`LP 200`) і `ALPHA-BL-106` (`LP 100`, `AS-Prepend`), привʼязуйте іменовані `rtctrlProfile` безпосередньо до кожного `bgpPeerP`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед увімкненням `Import Route Control Enforcement` (`enforceRtctrl: import`) перевірте, що всі легітимні WAN-префікси (`172.16.0.0/12`) внесені в `import-rtctrl` або `default-import`. Операційний ризик: увімкнення `enforceRtctrl: import` без підготовленого білого списку миттєво очистить `VRF-PROD` RIB від усіх вивчених маршрутів WAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо новий `rtctrlProfile` або `enforceRtctrl: import` заблокував критичні маршрути, негайно зніміть прапорець `Import Route Control` на `L3OUT-WAN-BGP` (повернення до `export`) або додайте тимчасовий `permit 0.0.0.0/0 le 32` у `default-import`.'
        }
      ],
      cliTitles: [
        'Перевірка привʼязки BD-до-L3Out, прапорців підмереж і профілів Route Control на APIC (Simulated evidence)',
        'Перевірка скомпільованих route-map та prefix-list на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує, що `BD-WEB-101` (`10.101.1.1/24`, `scope: public`) посилається на `L3OUT-WAN-BGP` через `fvRsBDToOut`, тоді як `BD-DB-103` (`private`) не має такого звʼязку. На `ALPHA-BL-105` `show route-map` відображає правила для `10.101.1.0/24` (`export`) і `172.16.0.0/12` (`LP 200`).',
      comparisonTable: {
        title: 'Конструкції контролю маршрутів APIC та їхні зони відповідальності',
        headers: ['Обʼєкт / Конструкція', 'Місце в MIT', 'Основна функція', 'Типова помилка'],
        rows: [
          ['`fvSubnet` (`public` vs `private`)', '`fvBD` (`BD-WEB-101`)', 'Дозволяє зовнішнє оголошення підмережі', 'Залишено `private` -> BD не оголошується у WAN'],
          ['`fvRsBDToOut`', '`fvBD` -> `l3extOut`', 'Запускає експорт `public` підмереж BD на L3Out', 'Пропущено -> `public` підмережа лишається локальною'],
          ['`rtctrlProfile` (`route-map`)', 'Tenant / `l3extOut` / `bgpPeerP`', 'Фільтрує та змінює `LP`, `MED`, `AS-Prepend`', 'Не вказано `aggregate` (`toPfxLen`) -> губляться `/24`'],
          ['`rtctrlProfile` (`Interleak`)', '`l3extOut` (`default-export`/`import`)', 'Керує перерозподілом / транзитним експортом', 'Обрано замість `route-map` для тюнінгу `LP`/`MED`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Підмережа BD-WEB-101 10.101.1.1/24 позначена public, але ALPHA-BL-105 не оголошує 10.101.1.0/24 до WAN-RTR-01',
          causes: [
            'У `BD-WEB-101` відсутній звʼязок `fvRsBDToOut` із `L3OUT-WAN-BGP`.',
            'Профіль `default-export` на `L3OUT-WAN-BGP` не містить `permit` для `10.101.1.0/24` або в `BD-WEB-101` вимкнено `unicastRoute` / відсутні розгорнуті EPG.'
          ],
          resolution: [
            'Перевірте `moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-WEB-101"\'` та `unicastRoute: yes`.',
            'Виконайте `show route-map` і `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` на `Node 115`.'
          ]
        },
        {
          symptom: 'Route Control Profile для 172.16.0.0/12 несподівано відхиляє підмережу 172.16.50.0/24 на ALPHA-BL-105',
          causes: [
            'У `rtctrlMatchRtDest` не увімкнено `Aggregate` (`fromPfxLen: 12`, `toPfxLen: 32`), тому prefix-list збігається лише з точним `/12`.',
            'Контекст із вищим пріоритетом у `rtctrlCtxP` містить дію `deny` перед правилом `permit`.'
          ],
          resolution: [
            'Увімкніть `aggregate: yes` (`12..32`) у `rtctrlMatchRtDest` для `172.16.0.0/12`.',
            'Переконайтеся, що `show ip prefix-list` на `Node 115` показує `172.16.0.0/12 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому позначення підмережі BD як `public` все одно не оголошує її через `L3OUT-WAN-BGP`, якщо пропущено `fvRsBDToOut`?',
          a: 'B1-B2: Прапорець `public` лише дозволяє зовнішній експорт, а привʼязка `fvRsBDToOut` вказує ACI, на який саме L3Out оголошувати цей Bridge Domain. Деталі Senior: Якщо у `VRF-PROD` кілька L3Out (`L3OUT-WAN-BGP` і `L3OUT-OOB-MGMT`), явна привʼязка `fvRsBDToOut` не дає випадково витікти виробничим підмережам не в той L3Out. Уточнення: Що ще може зупинити експорт `public` BD? Вимкнений `unicastRoute` або відсутність EPG цього BD на жодному leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли при створенні `rtctrlProfile` слід обирати режим `route-map` замість `Interleak`?',
          a: 'B1-B2: Обирайте `route-map` для політик BGP/OSPF сусідів (Local-Pref, MED, AS-Prepend), а `Interleak` — для перерозподілу між протоколами або транзитного експорту. Деталі Senior: У `APIC 5.x/6.x` `route-map` компілюється у повноцінні BGP `route-map` на `bgpPeerP`, тоді як `Interleak` (`default-export`/`default-import`) діє на межі перерозподілу VRF RIB. Уточнення: Чи може `rtctrlMatchRtDest` охопити діапазон масок `/12`–`/24`? Так, через `aggregate: yes` (`fromPfxLen`/`toPfxLen`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбудеться з існуючими маршрутами BGP на `ALPHA-BL-105` одразу після ввімкнення `Import Route Control Enforcement`?',
          a: 'B1-B2: ACI миттєво перемкне вхідне прийняття маршрутів із режиму "дозволити все" на "заборонити все", вилучивши кожен маршрут без дозволу в `import-rtctrl` або `default-import`. Деталі Senior: Оскільки типово `enforceRtctrl` має лише `export`, прапорці `import-rtctrl` не діють до моменту активації `Import Route Control Enforcement` — тому попередній аудит таблиці BGP обовʼязковий. Уточнення: Як дозволити всі дочірні префікси з `172.16.0.0/12`? Додати `import-rtctrl` + `aggregate-import` (або діапазон масок у `rtctrlProfile`).',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо одночасно налаштовано `default-export` на L3Out та іменований `rtctrlProfile` на `bgpPeerP`, як розмежувати їхні ролі?',
          a: 'B1-B2: `default-export` визначає, які маршрути загалом дозволено експортувати з L3Out, а привʼязаний до сусіда `rtctrlProfile` налаштовує BGP-атрибути (`AS-Prepend`, `MED`) до конкретного піра. Деталі Senior: Змішування суперечливих фільтрів `deny`/`permit` на обох рівнях ускладнює діагностику; тримайте фільтрацію експорту на рівні `fvRsBDToOut` / `default-export`, а на `bgpPeerP` змінюйте лише атрибути вибору шляху, перевіряючи результат через `show route-map` на `Node 115`. Уточнення: Як перевірити фактично оголошені маршрути? `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Керування експортом BD-WEB-101 і BGP-атрибутами через `fvRsBDToOut` та `rtctrlProfile`',
        objectives: [
          'Переконатися, що `BD-WEB-101` (`public` + `fvRsBDToOut`) експортує `10.101.1.0/24`, а `BD-DB-103` (`private`) лишається прихованим.',
          'Налаштувати асиметричний `Local Preference` (`200` на `Node 115`, `100` на `Node 116`) через `rtctrlProfile` на сусідах.'
        ],
        steps: [
          'Перевірте `fvSubnet` та `fvRsBDToOut` для `BD-WEB-101` і `BD-DB-103` через `moquery`.',
          'Перевірте `show route-map` та `show ip prefix-list` на `Node 115` і `Node 116`.',
          'Переконайтеся, що `show bgp ipv4 unicast 172.16.0.0/12` на `Node 111` віддає перевагу `Node 115` (`LP 200`).'
        ]
      }
    },
    {
      title: 'Route Maps, Route Profiles (Interleak vs route-map), Import/Export Route Control i powiązanie BD (fvRsBDToOut)',
      designBrief:
        'Opanuj sterowanie routingiem w APIC: rtctrlProfile (Interleak vs route-map), reguły Match/Set (Prefix, AS-Path, Community, Local-Pref, MED), Import/Export Route Control Enforcement oraz eksport BD przez fvRsBDToOut.',
      overview:
        'Kontrola tego, jakie prefiksy trafiają do `VRF-PROD` z `WAN-RTR-01/02` oraz które podsieci Bridge Domain (`10.101.1.0/24`, `10.104.1.0/24`) są rozgłaszane na zewnątrz, wymaga znajomości **Route Control Profiles (`rtctrlProfile`)** i **powiązań BD z L3Out (`fvRsBDToOut`)**. W przeciwieństwie do NX-OS CLI, ACI rozdziela profile na tryb **`route-map`** oraz **`Interleak`** i wymaga zarówno `fvRsBDToOut`, jak i flagi `public` na podsieci BD do eksportu.',
      keyConcepts: [
        {
          term: 'Dwa warunki konieczne do eksportu podsieci BD (`fvBD` -> `l3extOut`)',
          detail: 'Border Leaf **nigdy** nie rozgłosi podsieci BD przez `L3OUT-WAN-BGP`, dopóki nie są spełnione OBA warunki: (1) `fvSubnet` (`10.101.1.1/24` w `BD-WEB-101`) ma flagę **`public` (`Advertised Externally`)**, ORAZ (2) `BD-WEB-101` posiada powiązanie **`fvRsBDToOut`** wskazujące `L3OUT-WAN-BGP`.'
        },
        {
          term: 'Tryby `rtctrlProfile`: `route-map` vs `Interleak`',
          detail: 'Tryb **`route-map`** (`Combinable` / `Global`) kompiluje się do standardowych BGP/OSPF route-map (`Local-Pref`, `AS-Path Prepend`, `MED`, `Community`), podczas gdy **`Interleak`** steruje redystrybucją między protokołami lub tranzytem (`default-export` / `default-import`).'
        },
        {
          term: 'Domyślne profile `default-export` / `default-import` i `enforceRtctrl`',
          detail: 'Domyślnie `enforceRtctrl` w `l3extOut` obejmuje tylko **`export`**, więc wszystkie zaakceptowane trasy BGP/OSPF wchodzą do RIB. Włączenie **`Import Route Control Enforcement` (`enforceRtctrl: export,import`)** zmienia zachowanie przychodzące na **default-deny**, przepuszczając tylko prefiksy z `import-rtctrl` lub `default-import`.'
        },
        {
          term: 'Warunki Match (`rtctrlMatchRtDest`) i akcje Set (`LP`/`MED`/`Prepend`)',
          detail: 'W kontekstach `rtctrlCtxP` łączy się **`Match Rule`** (`rtctrlMatchRtDest` z `fromPfxLen`/`toPfxLen` dla zakresów agregatów) z **`Set Rule`** (`Local Preference`, `MED`, `AS-Path Prepend`, `Community`) w celu deterministycznego wyboru `ALPHA-BL-105` vs `ALPHA-BL-106`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok eksportu wewnętrznych BD i filtrowania importu zewnętrznego',
          detail:
            'Przepływ kontroli tras na `ALPHA-BL-105/106` (`L3OUT-WAN-BGP`):\n```\nOUTBOUND (BD -> WAN-RTR-01):\n  [BD-WEB-101 (10.101.1.1/24, public)] --(fvRsBDToOut)--> [L3OUT-WAN-BGP] --(default-export / Set MED/AS-Prepend)--> [WAN-RTR-01]\n  [BD-DB-103  (10.103.1.1/24, private)] --(No export)----X  (Never advertised externally!)\n\nINBOUND (WAN-RTR-01 -> VRF-PROD):\n  [WAN-RTR-01] --> [bgpPeerP Route-Map / default-import] --(if enforceRtctrl=import: check import-rtctrl / rtctrlProfile)--> [VRF-PROD RIB]\n```'
        },
        {
          title: 'Profil na poziomie L3Out vs profil na pojedynczym sąsiedzie BGP',
          detail: 'Profile o nazwach **`default-export`** lub **`default-import`** w `l3extOut` działają globalnie dla całego L3Out. Aby zróżnicować `ALPHA-BL-105` (`LP 200`) i `ALPHA-BL-106` (`LP 100`, `AS-Prepend`), przypinaj nazwane `rtctrlProfile` bezpośrednio do każdego `bgpPeerP`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed włączeniem `Import Route Control Enforcement` (`enforceRtctrl: import`) upewnij się, że wszystkie wymagane prefiksy WAN (`172.16.0.0/12`) są objęte `import-rtctrl` lub `default-import`. Ryzyko operacyjne: włączenie `enforceRtctrl: import` na żywym L3Out bez przygotowanej białej listy natychmiast wyczyści RIB `VRF-PROD` ze wszystkich tras WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli nowy `rtctrlProfile` lub `enforceRtctrl: import` wytnie krytyczne trasy, natychmiast odznacz `Import Route Control` w `L3OUT-WAN-BGP` (powrót do `export`) lub dodaj awaryjny `permit 0.0.0.0/0 le 32` w `default-import`.'
        }
      ],
      cliTitles: [
        'Inspekcja powiązań BD-do-L3Out, flag podsieci i profili Route Control na APIC (Simulated evidence)',
        'Weryfikacja skompilowanych route-map oraz prefix-list na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza, że `BD-WEB-101` (`10.101.1.1/24`, `scope: public`) wskazuje `L3OUT-WAN-BGP` przez `fvRsBDToOut`, podczas gdy `BD-DB-103` (`private`) nie ma takiego powiązania. Na `ALPHA-BL-105` polecenie `show route-map` pokazuje reguły dla `10.101.1.0/24` (`export`) i `172.16.0.0/12` (`LP 200`).',
      comparisonTable: {
        title: 'Konstrukcje sterowania trasami w APIC i ich zakres odpowiedzialności',
        headers: ['Obiekt / Konstrukcja', 'Położenie w MIT', 'Główna funkcja', 'Typowy błąd'],
        rows: [
          ['`fvSubnet` (`public` vs `private`)', '`fvBD` (`BD-WEB-101`)', 'Zezwala na rozgłaszanie podsieci na zewnątrz', 'Pozostawiono `private` -> BD nie trafia do WAN'],
          ['`fvRsBDToOut`', '`fvBD` -> `l3extOut`', 'Uruchamia eksport `public` podsieci BD na L3Out', 'Brak -> `public` podsieć pozostaje wewnętrzna'],
          ['`rtctrlProfile` (`route-map`)', 'Tenant / `l3extOut` / `bgpPeerP`', 'Dopasowuje prefiksy; ustawia `LP`, `MED`, `AS-Prepend`', 'Brak `aggregate` (`toPfxLen`) wycina `/24`'],
          ['`rtctrlProfile` (`Interleak`)', '`l3extOut` (`default-export`/`import`)', 'Steruje redystrybucją / eksportem tranzytu', 'Wybrany zamiast `route-map` przy strojeniu `LP`/`MED`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podsieć BD-WEB-101 10.101.1.1/24 ma flagę public, lecz ALPHA-BL-105 nie rozgłasza 10.101.1.0/24 do WAN-RTR-01',
          causes: [
            'W `BD-WEB-101` brakuje powiązania `fvRsBDToOut` z `L3OUT-WAN-BGP`.',
            'Profil `default-export` w `L3OUT-WAN-BGP` nie dopuszcza `10.101.1.0/24` albo BD ma wyłączone `unicastRoute` / brak wdrożonych EPG.'
          ],
          resolution: [
            'Sprawdź `moquery -c fvRsBDToOut -f \'fv.RsBDToOut.dn*"BD-WEB-101"\'` oraz `unicastRoute: yes`.',
            'Uruchom `show route-map` i `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` na `Node 115`.'
          ]
        },
        {
          symptom: 'Route Control Profile mający przepuszczać 172.16.0.0/12 odrzuca podsieć 172.16.50.0/24 na ALPHA-BL-105',
          causes: [
            'W `rtctrlMatchRtDest` nie zaznaczono `Aggregate` (`fromPfxLen: 12`, `toPfxLen: 32`), więc prefix-list pasuje tylko do ścisłego `/12`.',
            'Wcześniejszy kontekst w `rtctrlCtxP` zawiera regułę `deny` przed regułą `permit`.'
          ],
          resolution: [
            'Włącz `aggregate: yes` (`12..32`) w `rtctrlMatchRtDest` dla `172.16.0.0/12`.',
            'Zweryfikuj, czy `show ip prefix-list` na `Node 115` pokazuje `172.16.0.0/12 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego oznaczenie podsieci BD jako `public` nie rozgłasza jej przez `L3OUT-WAN-BGP`, jeśli pominięto `fvRsBDToOut`?',
          a: 'B1-B2: Flaga `public` jedynie uprawnia podsieć do eksportu, natomiast powiązanie `fvRsBDToOut` wskazuje ACI, przez który dokładnie L3Out dany Bridge Domain ma być rozgłaszany. Szczegóły Senior: Gdy w `VRF-PROD` działa kilka L3Out (`L3OUT-WAN-BGP` i `L3OUT-OOB-MGMT`), jawne `fvRsBDToOut` chroni przed przypadkowym wyciekiem podsieci produkcyjnych w niewłaściwy L3Out. Dopytanie: Co jeszcze blokuje eksport `public` BD? Wyłączone `unicastRoute` lub brak wdrożonego EPG z tego BD na jakimkolwiek leafie.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy przy tworzeniu `rtctrlProfile` należy wybrać tryb `route-map` zamiast `Interleak`?',
          a: 'B1-B2: Wybierz `route-map` dla polityk sąsiadów BGP/OSPF (Local-Pref, MED, AS-Prepend), a `Interleak` do redystrybucji między protokołami lub eksportu tranzytu. Szczegóły Senior: W `APIC 5.x/6.x` `route-map` kompiluje się do pełnych reguł BGP na `bgpPeerP`, podczas gdy `Interleak` (`default-export`/`default-import`) działa na granicy redystrybucji VRF RIB. Dopytanie: Czy `rtctrlMatchRtDest` dopasuje zakres masek `/12`–`/24`? Tak, przez `aggregate: yes` (`fromPfxLen`/`toPfxLen`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się z istniejącymi trasami BGP na `ALPHA-BL-105` natychmiast po włączeniu `Import Route Control Enforcement`?',
          a: 'B1-B2: ACI natychmiast przełącza przyjmowanie tras z trybu domyślnego zezwolenia na domyślną blokadę, usuwając każdą trasę nieobjętą `import-rtctrl` ani `default-import`. Szczegóły Senior: Ponieważ domyślnie `enforceRtctrl` ustawione jest tylko na `export`, pola `import-rtctrl` są nieaktywne aż do włączenia `Import Route Control Enforcement` — stąd audyt tablicy BGP przed przełączeniem jest obowiązkowy. Dopytanie: Jak zezwolić na wszystkie podsieci w `172.16.0.0/12`? Dodać `import-rtctrl` + `aggregate-import` (lub zakres masek w `rtctrlProfile`).',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy równocześnie skonfigurowano `default-export` na L3Out i nazwany `rtctrlProfile` na `bgpPeerP`, jak rozgraniczyć ich role?',
          a: 'B1-B2: `default-export` określa, jakie trasy w ogóle mogą opuścić L3Out, a przypięty do sąsiada `rtctrlProfile` stroi atrybuty BGP (`AS-Prepend`, `MED`) dla konkretnego partnera. Szczegóły Senior: Mieszanie sprzecznych reguł `deny`/`permit` na obu poziomach utrudnia diagnostykę; filtrowanie eksportu trzymaj w `fvRsBDToOut` / `default-export`, a na `bgpPeerP` zmieniaj atrybuty wyboru ścieżki, weryfikując wynik przez `show route-map` na `Node 115`. Dopytanie: Jak potwierdzić faktycznie wysłane prefiksy? `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Sterowanie eksportem BD-WEB-101 i atrybutami BGP przez `fvRsBDToOut` oraz `rtctrlProfile`',
        objectives: [
          'Potwierdzić, że `BD-WEB-101` (`public` + `fvRsBDToOut`) eksportuje `10.101.1.0/24`, a `BD-DB-103` (`private`) pozostaje ukryty.',
          'Zastosować asymetryczne `Local Preference` (`200` na `Node 115`, `100` na `Node 116`) przez `rtctrlProfile` per sąsiad.'
        ],
        steps: [
          'Sprawdź `fvSubnet` i `fvRsBDToOut` dla `BD-WEB-101` oraz `BD-DB-103` przez `moquery`.',
          'Zweryfikuj `show route-map` i `show ip prefix-list` na `Node 115` i `Node 116`.',
          'Potwierdź, że `show bgp ipv4 unicast 172.16.0.0/12` na `Node 111` preferuje `Node 115` (`LP 200`).'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-l3out-default-route-transit-prevention
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-default-route-transit-prevention',
    {
      title: 'Безпечна генерація й імпорт 0.0.0.0/0 (Aggregate Export/Import), запобігання випадковому транзиту між двома L3Out і петлям',
      designBrief:
        'Керуйте генерацією та прийняттям маршруту 0.0.0.0/0 між двома L3Out у VRF-PROD, унеможливлюючи випадковий транзит WAN-Інтернет і петлі перерозподілу на Border Leaf.',
      overview:
        'Одним із найнебезпечніших ризиків у проєктах із кількома L3Out в одному VRF є **ненавмисний транзит** — коли `VRF-PROD` підключений і до `L3OUT-WAN-BGP`, і до `L3OUT-FW-INET`, а ACI випадково оголошує інтернетний `0.0.0.0/0` у корпоративний WAN. Типово ACI блокує транзит між L3Out, але ввімкнення **`0.0.0.0/0` з `export-rtctrl` + `aggregate-export`** миттєво перетворює цей прапорець на дозвіл експорту **всіх** маршрутів VRF, включно із зовнішніми префіксами іншого L3Out!',
      keyConcepts: [
        {
          term: 'Чому ACI за замовчуванням блокує транзит L3Out-до-L3Out',
          detail: 'Типова політика експорту ACI оголошує лише **підмережі BD зі статусом `public`** (`fvRsBDToOut`), а не маршрути, вивчені через інший L3Out — захищаючи фабрику від перетворення на транзитний маршрутизатор.'
        },
        {
          term: 'Пастка витоку `0.0.0.0/0` з `Aggregate Export` (`aggregate-export`)',
          detail: 'Додавання `0.0.0.0/0` із **`export-rtctrl` + `aggregate-export`** створює універсальний дозвіл `0.0.0.0/0 le 32`, змушуючи ACI реекспортувати всі маршрути інших L3Out назовні! Ніколи не вмикайте `Aggregate Export` на `0.0.0.0/0`, якщо не проєктуєте свідомий транзит зі строгими Route Map.'
        },
        {
          term: 'Безпечний імпорт `0.0.0.0/0` (`import-rtctrl` проти `aggregate-import`)',
          detail: 'За увімкненого `Import Route Control Enforcement` прапорець `import-rtctrl` *без* `aggregate-import` на `0.0.0.0/0` приймає **лише** буквальний маршрут за замовчуванням `/0`. Натомість додавання `aggregate-import` означає `0.0.0.0/0 le 32`, пропускаючи всі префікси сусіда.'
        },
        {
          term: 'Генерація `0.0.0.0/0` назовні (`default-originate`) і захист від петель',
          detail: 'Для генерації дефолтного маршруту назовні використовуйте BGP/OSPF `default-originate` замість `aggregate-export`. За навмисного транзиту між `ALPHA-BL-105/106` застосовуйте **BGP Communities / AS-Path** або **OSPF Route Tags**, щоб запобігти повторному вивченню префіксів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ненавмисний транзит між двома L3Out проти чистої ізоляції північ-південь',
          detail:
            'Уникнення випадкового транзиту між `L3OUT-WAN-BGP` і `L3OUT-FW-INET` у `VRF-PROD`:\n```\n[WAN-RTR-01] <--(172.16.0.0/12)-- [ALPHA-BL-105: VRF-PROD] --(0.0.0.0/0)--> [FW-ALPHA-HA]\n  * Default ACI (No transit export): WAN learns ONLY BD-WEB-101/ERP-104; FW learns ONLY BD-WEB-101/ERP-104.\n  * TRAP (0.0.0.0/0 + aggregate-export on WAN L3Out): BL-105 leaks Internet 0.0.0.0/0 -> WAN-RTR-01!\n  * SAFE Default-Route Import: L3OUT-FW-INET imports literal 0.0.0.0/0 (import-rtctrl WITHOUT aggregate-import).\n```'
        },
        {
          title: 'Свідомий транзит у разі необхідності (DMZ/ядро)',
          detail: 'Якщо транзит між `WAN-RTR-01` і `FW-ALPHA-HA` в одному VRF потрібен навмисно, перелічуйте точні транзитні CIDR (`172.16.0.0/12` з `export-rtctrl`), додайте контракт `vzBrCP` між обома External EPG (`EXTEPG-CORP-WAN` <-> `EXTEPG-FW-INET`) та маркуйте маршрути спільнотою BGP для захисту від петель.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: визначте, чи мають `L3OUT-WAN-BGP` і `L3OUT-FW-INET` жити в одному `VRF-PROD` або бути рознесені у `VRF-PROD` та `VRF-DMZ`. Операційний ризик: позначення `0.0.0.0/0` + `aggregate-export` на `L3OUT-WAN-BGP` здатне миттєво оголосити інтернетний `0.0.0.0/0` в корпоративну мережу WAN, перехопивши глобальний трафік через `DC-ALPHA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо небажаний `0.0.0.0/0` протік у `WAN-RTR-01`, миттєво зніміть `aggregate-export` / `export-rtctrl` із `0.0.0.0/0` у `L3OUT-WAN-BGP` (або додайте `deny 0.0.0.0/0` у вихідний `rtctrlProfile`) і підтвердьте відкликання через `advertised-routes`.'
        }
      ],
      cliTitles: [
        'Аудит усіх записів 0.0.0.0/0 і прапорців Aggregate Export/Import на APIC (Simulated evidence)',
        'Перевірка точних оголошених/отриманих маршрутів та відсутності транзиту на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `0.0.0.0/0` на `EXTEPG-FW-INET` зі scope `import-security,import-rtctrl` (без `aggregate-import`/`aggregate-export`). На `ALPHA-BL-105` маршрут `0.0.0.0/0` отримано від `10.10.250.10`, а `advertised-routes` до `WAN-RTR-01` містить лише `10.101.1.0/24` і `10.104.1.0/24`.',
      comparisonTable: {
        title: 'Комбінації прапорців Scope на `0.0.0.0/0` в ACI та їхні наслідки',
        headers: ['Комбінація Scope на `0.0.0.0/0`', 'Поведінка маршрутизації', 'Поведінка безпеки', 'Рівень ризику'],
        rows: [
          ['Лише `import-rtctrl`', 'Імпортує ТІЛЬКИ точний `0.0.0.0/0`', 'Немає (не класифікує)', 'Низький (точний імпорт дефолту)'],
          ['`import-rtctrl` + `aggregate-import`', 'Імпортує УСІ префікси (`0.0.0.0/0 le 32`)', 'Немає', 'Середній (нівелює фільтр імпорту)'],
          ['Лише `export-rtctrl`', 'Експортує ТІЛЬКИ точний `0.0.0.0/0` з RIB', 'Немає', 'Середній (перевірте очікування WAN)'],
          ['`export-rtctrl` + `aggregate-export`', 'Експортує УСІ маршрути VRF (і транзит!)', 'Немає', '**Критичний** (викликає транзит між L3Out)'],
          ['`import-security`', 'Немає (не впливає на RIB)', 'Catch-all `pcTag` External EPG через LPM', 'Високий за широких контрактів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'WAN-RTR-01 починає спрямовувати інтернет-трафік 0.0.0.0/0 у DC-ALPHA після налаштування L3OUT-WAN-BGP',
          causes: [
            'На `0.0.0.0/0` у `L3OUT-WAN-BGP` увімкнено `export-rtctrl` (або `aggregate-export`), через що `0.0.0.0/0` із `L3OUT-FW-INET` переоголосився в WAN.',
            'Або на `bgpPeerP` до `WAN-RTR-01` випадково активовано `default-originate`.'
          ],
          resolution: [
            'Видаліть `export-rtctrl` / `aggregate-export` з `0.0.0.0/0` у `L3OUT-WAN-BGP` через `moquery` / APIC.',
            'Підтвердьте, що `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` більше не містить `0.0.0.0/0`.'
          ]
        },
        {
          symptom: 'Навмисний транзитний трафік із EXTEPG-CORP-WAN (172.16.50.10) до EXTEPG-FW-INET (8.8.8.8) має маршрути на обох L3Out, але падає на ALPHA-BL-105',
          causes: [
            'Навіть за наявності транзитної маршрутизації режим `VRF-PROD` `enforced` вимагає **контракту (`vzBrCP`) між двома External EPG** (`EXTEPG-CORP-WAN` <-> `EXTEPG-FW-INET`)!',
            'На старіших релізах/апаратурі або за відсутності програмування `pcTag` транзит між двома L3Out потребує перевірки `show zoning-rule` між обома ідентифікаторами `pcTag` External EPG.'
          ],
          resolution: [
            'Привʼяжіть явний контракт (`CON-WAN-TO-INET`) між `EXTEPG-CORP-WAN` і `EXTEPG-FW-INET` у `VRF-PROD`.',
            'Перевірте `show zoning-rule scope 2818049` на `ALPHA-BL-105` щодо правила `permit` між обома `pcTag`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому позначення `Aggregate Export` (`aggregate-export`) на `0.0.0.0/0` в External EPG часто спричиняє аварію у WAN?',
          a: 'B1-B2: `0.0.0.0/0` із `Aggregate Export` діє як дозвіл експорту всіх маршрутів VRF, змушуючи ACI оголошувати маршрути з інших L3Out і перетворюючи фабрику на транзитний маршрутизатор. Деталі Senior: Якщо `L3OUT-FW-INET` вносить `0.0.0.0/0`, а `L3OUT-WAN-BGP` отримує `0.0.0.0/0 aggregate-export`, `Node 115` реекспортує інтернетний дефолт у `WAN-RTR-01`, перетягуючи корпоративний трафік на `DC-ALPHA`. Для BD використовуйте лише `fvRsBDToOut` + `public`. Уточнення: Що якщо потрібно оголосити виключно сам `0.0.0.0/0`? Використовуйте `export-rtctrl` *без* `aggregate-export` або `default-originate`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо `L3OUT-WAN-BGP` та `L3OUT-FW-INET` перебувають в одному `VRF-PROD`, як ACI блокує транзитний трафік навіть за наявності маршрутів?',
          a: 'B1-B2: По-перше, ACI типово не реекспортує маршрути між L3Out; по-друге, навіть за транзиту маршрутів `VRF-PROD` (`enforced`) блокує трафік між External EPG без контракту. Деталі Senior: Тут працюють два незалежні барʼєри: **Route Advertisement** (`export-rtctrl` пригнічено) та **Security Policy** (`zoning-rule` у TCAM вимагає `vzBrCP` між `EXTEPG-CORP-WAN` і `EXTEPG-FW-INET`). Уточнення: Чи дозволяє `Preferred Group` транзит L3Out-до-L3Out? Так, якщо додати обидва External EPG у `Preferred Group`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як запобігти петлям маршрутизації, коли два Border Leaf (`ALPHA-BL-105` і `106`) навмисно виконують транзит між двома L3Out?',
          a: 'B1-B2: Маркуйте транзитні маршрути BGP-спільнотами, AS-Path або OSPF Route Tags, щоб другий Border Leaf відкидав маршрути, згенеровані першим. Деталі Senior: Якщо OSPF або статичний перерозподіл стирає AS-Path, `Node 116` може перенавчити маршрут від `Node 115` назад у транзит. Завжди ставте явний OSPF tag або BGP community на експорті та блокуйте його на імпорті обох Border Leaf. Уточнення: Яка пастка AD існує між OSPF (`110`) та eBGP (`20`)? eBGP завжди перебиває OSPF за нижчою адміністративною дистанцією.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор вимагає імпортувати `0.0.0.0/0` через `L3OUT-FW-INET` у `VRF-PROD` за ввімкненого `Import Route Control Enforcement`. Які прапорці ви оберете, а яких уникнете?',
          a: 'B1-B2: Увімкну `import-rtctrl` на `0.0.0.0/0` *без* `aggregate-import`, додам `import-security` лише якщо це зона за замовчуванням, і категорично не ставитиму `aggregate-export` на `L3OUT-WAN-BGP`. Деталі Senior: Самий `import-rtctrl` на `0.0.0.0/0` пропускає лише точний `/0`, відсіюючи випадкові паразитні префікси від фаєрвола, тоді як `aggregate-import` відкриває `0.0.0.0/0 le 32`. Уточнення: Як довести аудитору відсутність витоку `0.0.0.0/0` у WAN? Зібрати `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` на `Node 115/116`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка безпечного імпорту `0.0.0.0/0` та ізоляції транзиту в `VRF-PROD`',
        objectives: [
          'Імпортувати `0.0.0.0/0` із `L3OUT-FW-INET` без витоку назовні в `L3OUT-WAN-BGP` (`WAN-RTR-01`).',
          'Порівняти ефект `import-rtctrl` без `aggregate-import` проти прапорців `aggregate-export`.'
        ],
        steps: [
          'Перегляньте всі `0.0.0.0/0` `l3extSubnet` на `APIC-ALPHA-01` і підтвердьте відсутність `aggregate-export`.',
          'Перевірте `show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` і `Node 111`.',
          'Переконайтеся, що `advertised-routes` до `WAN-RTR-01` (`10.254.1.1`) не містить `0.0.0.0/0`.'
        ]
      }
    },
    {
      title: 'Bezpieczne rozgłaszanie i import 0.0.0.0/0 (Aggregate Export/Import), zapobieganie przypadkowemu tranzytowi i pętlom',
      designBrief:
        'Kontroluj generowanie i akceptację trasy 0.0.0.0/0 między dwoma L3Out w VRF-PROD, eliminując niezamierzony tranzyt WAN-Internet oraz pętle redystrybucji na Border Leaf.',
      overview:
        'Jednym z najgroźniejszych błędów projektowych przy dwóch L3Out w jednym VRF jest **niezamierzony tranzyt** — gdy `VRF-PROD` łączy się z `L3OUT-WAN-BGP` oraz `L3OUT-FW-INET`, a ACI przypadkowo rozgłasza internetowy `0.0.0.0/0` do korporacyjnej sieci WAN. Domyślnie ACI blokuje tranzyt między L3Out, lecz zaznaczenie **`0.0.0.0/0` z `export-rtctrl` + `aggregate-export`** zamienia ten wpis w zezwolenie eksportu **wszystkich** tras VRF, w tym prefiksów z innego L3Out!',
      keyConcepts: [
        {
          term: 'Dlaczego ACI domyślnie blokuje tranzyt L3Out-do-L3Out',
          detail: 'Domyślna polityka eksportu ACI rozgłasza wyłącznie **podsieci BD z flagą `public`** (`fvRsBDToOut`), a nie trasy poznane z innego L3Out — chroniąc fabrykę przed przypadkową rolą routera tranzytowego.'
        },
        {
          term: 'Pułapka wycieku `0.0.0.0/0` z `Aggregate Export` (`aggregate-export`)',
          detail: 'Dodanie `0.0.0.0/0` z **`export-rtctrl` + `aggregate-export`** tworzy filtr `0.0.0.0/0 le 32`, każąc ACI rozgłaszać wszystkie trasy innych L3Out! Nigdy nie zaznaczaj `Aggregate Export` na `0.0.0.0/0`, chyba że świadomie projektujesz tranzyt ze ścisłymi Route Map.'
        },
        {
          term: 'Bezpieczny import `0.0.0.0/0` (`import-rtctrl` vs `aggregate-import`)',
          detail: 'Przy włączonym `Import Route Control Enforcement` flaga `import-rtctrl` *bez* `aggregate-import` na `0.0.0.0/0` akceptuje **wyłącznie** ścisłą trasę domyślną `/0`. Natomiast dodanie `aggregate-import` oznacza `0.0.0.0/0 le 32`, wpuszczając wszystkie prefiksy sąsiada.'
        },
        {
          term: 'Rozgłaszanie `0.0.0.0/0` (`default-originate`) i ochrona przed pętlami',
          detail: 'Do ogłaszania trasy domyślnej na zewnątrz używaj BGP/OSPF `default-originate` zamiast `aggregate-export`. Przy świadomym tranzycie między `ALPHA-BL-105/106` stosuj **BGP Communities / AS-Path** lub **OSPF Route Tags**, by uniknąć pętli zwrotnych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Niezamierzony tranzyt między dwoma L3Out vs czysta izolacja północ-południe',
          detail:
            'Unikanie przypadkowego tranzytu między `L3OUT-WAN-BGP` a `L3OUT-FW-INET` w `VRF-PROD`:\n```\n[WAN-RTR-01] <--(172.16.0.0/12)-- [ALPHA-BL-105: VRF-PROD] --(0.0.0.0/0)--> [FW-ALPHA-HA]\n  * Default ACI (No transit export): WAN learns ONLY BD-WEB-101/ERP-104; FW learns ONLY BD-WEB-101/ERP-104.\n  * TRAP (0.0.0.0/0 + aggregate-export on WAN L3Out): BL-105 leaks Internet 0.0.0.0/0 -> WAN-RTR-01!\n  * SAFE Default-Route Import: L3OUT-FW-INET imports literal 0.0.0.0/0 (import-rtctrl WITHOUT aggregate-import).\n```'
        },
        {
          title: 'Świadomy tranzyt, gdy jest wymagany (DMZ/rdzeń)',
          detail: 'Jeśli tranzyt między `WAN-RTR-01` a `FW-ALPHA-HA` w tym samym VRF jest celowy, wymień dokładne prefiksy tranzytowe (`172.16.0.0/12` z `export-rtctrl`), dodaj kontrakt `vzBrCP` między obydwoma External EPG (`EXTEPG-CORP-WAN` <-> `EXTEPG-FW-INET`) oraz oznaczaj trasy społecznością BGP przeciw pętlom.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: rozstrzygnij, czy `L3OUT-WAN-BGP` i `L3OUT-FW-INET` powinny dzielić `VRF-PROD`, czy być rozdzielone na `VRF-PROD` i `VRF-DMZ`. Ryzyko operacyjne: zaznaczenie `0.0.0.0/0` + `aggregate-export` na `L3OUT-WAN-BGP` może natychmiast rozgłosić internetowy `0.0.0.0/0` do korporacyjnej sieci WAN, przechwytując ruch globalny przez `DC-ALPHA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli niechciany `0.0.0.0/0` wyciekł do `WAN-RTR-01`, natychmiast usuń `aggregate-export` / `export-rtctrl` z `0.0.0.0/0` w `L3OUT-WAN-BGP` (lub dodaj `deny 0.0.0.0/0` w wychodzącym `rtctrlProfile`) i potwierdź wycofanie przez `advertised-routes`.'
        }
      ],
      cliTitles: [
        'Audyt wszystkich wpisów 0.0.0.0/0 oraz flag Aggregate Export/Import na APIC (Simulated evidence)',
        'Weryfikacja dokładnych tras rozgłaszanych/odebranych i braku tranzytu na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `0.0.0.0/0` na `EXTEPG-FW-INET` ze scope `import-security,import-rtctrl` (bez `aggregate-import`/`aggregate-export`). Na `ALPHA-BL-105` trasa `0.0.0.0/0` pochodzi z `10.10.250.10`, a `advertised-routes` do `WAN-RTR-01` zawiera tylko `10.101.1.0/24` i `10.104.1.0/24`.',
      comparisonTable: {
        title: 'Kombinacje flag Scope dla `0.0.0.0/0` w ACI i ich skutki',
        headers: ['Kombinacja Scope na `0.0.0.0/0`', 'Zachowanie routingu', 'Zachowanie bezpieczeństwa', 'Poziom ryzyka'],
        rows: [
          ['Tylko `import-rtctrl`', 'Importuje TYLKO dokładne `0.0.0.0/0`', 'Brak (nie klasyfikuje)', 'Niski (precyzyjny import domyślny)'],
          ['`import-rtctrl` + `aggregate-import`', 'Importuje WSZYSTKIE prefiksy (`0.0.0.0/0 le 32`)', 'Brak', 'Średni (omija filtrację importu)'],
          ['Tylko `export-rtctrl`', 'Eksportuje TYLKO dokładne `0.0.0.0/0` z RIB', 'Brak', 'Średni (sprawdź oczekiwania WAN)'],
          ['`export-rtctrl` + `aggregate-export`', 'Eksportuje WSZYSTKIE trasy VRF (i tranzyt!)', 'Brak', '**Krytyczny** (powoduje tranzyt L3Out)'],
          ['`import-security`', 'Brak (nie wpływa na RIB)', 'Catch-all `pcTag` External EPG przez LPM', 'Wysoki przy szerokich kontraktach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'WAN-RTR-01 zaczyna kierować ruch internetowy 0.0.0.0/0 do DC-ALPHA po konfiguracji L3OUT-WAN-BGP',
          causes: [
            'W `L3OUT-WAN-BGP` na `0.0.0.0/0` zaznaczono `export-rtctrl` (lub `aggregate-export`), rozgłaszając `0.0.0.0/0` poznane z `L3OUT-FW-INET` do WAN.',
            'Lub na `bgpPeerP` do `WAN-RTR-01` przypadkowo włączono `default-originate`.'
          ],
          resolution: [
            'Usuń `export-rtctrl` / `aggregate-export` z `0.0.0.0/0` w `L3OUT-WAN-BGP`.',
            'Potwierdź, że `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` nie zawiera już `0.0.0.0/0`.'
          ]
        },
        {
          symptom: 'Celowy ruch tranzytowy z EXTEPG-CORP-WAN (172.16.50.10) do EXTEPG-FW-INET (8.8.8.8) ma trasy na obu L3Out, lecz spada na ALPHA-BL-105',
          causes: [
            'Nawet przy włączonym routingu tranzytowym tryb `VRF-PROD` `enforced` wymaga **kontraktu (`vzBrCP`) między obydwoma External EPG** (`EXTEPG-CORP-WAN` <-> `EXTEPG-FW-INET`)!',
            'Na starszych platformach/wersjach lub przy braku zaprogramowanego `pcTag` tranzyt między dwoma L3Out wymaga weryfikacji `show zoning-rule` pomiędzy wartościami `pcTag` obu External EPG.'
          ],
          resolution: [
            'Powiąż jawny kontrakt (`CON-WAN-TO-INET`) między `EXTEPG-CORP-WAN` i `EXTEPG-FW-INET` w `VRF-PROD`.',
            'Zweryfikuj `show zoning-rule scope 2818049` na `ALPHA-BL-105`, sprawdzając regułę `permit` między dwoma `pcTag`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zaznaczenie `Aggregate Export` (`aggregate-export`) na `0.0.0.0/0` w External EPG tak często powoduje awarię WAN?',
          a: 'B1-B2: `0.0.0.0/0` z `Aggregate Export` działa jak ogólne zezwolenie eksportu wszystkich tras VRF, zmuszając ACI do rozgłaszania tras z innych L3Out i zamieniając fabrykę w router tranzytowy. Szczegóły Senior: Gdy `L3OUT-FW-INET` wnosi `0.0.0.0/0`, a `L3OUT-WAN-BGP` ma `0.0.0.0/0 aggregate-export`, `Node 115` reeksportuje trasę domyślną do `WAN-RTR-01`, przyciągając ruch korporacyjny do `DC-ALPHA`. Dla BD używaj wyłącznie `fvRsBDToOut` + `public`. Dopytanie: Jak rozgłosić wyłącznie dokładne `0.0.0.0/0`? Użyj `export-rtctrl` *bez* `aggregate-export` lub `default-originate`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jeśli `L3OUT-WAN-BGP` i `L3OUT-FW-INET` leżą w tym samym `VRF-PROD`, jak ACI blokuje ruch tranzytowy nawet przy istniejących trasach?',
          a: 'B1-B2: Po pierwsze ACI domyślnie nie rozgłasza tras między L3Out; po drugie nawet przy przecieku tras `VRF-PROD` (`enforced`) blokuje ruch między External EPG bez kontraktu. Szczegóły Senior: Działają tu dwie niezależne bariery: **Route Advertisement** (`export-rtctrl` tłumiony) oraz **Security Policy** (`zoning-rule` w TCAM wymaga `vzBrCP` między `EXTEPG-CORP-WAN` a `EXTEPG-FW-INET`). Dopytanie: Czy `Preferred Group` pozwala na tranzyt L3Out-do-L3Out? Tak, dodanie obu External EPG do `Preferred Group` otwiera ruch bez kontraktu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zapobiec pętlom routingu, gdy dwa Border Leaf (`ALPHA-BL-105` i `106`) celowo realizują tranzyt między dwoma L3Out?',
          a: 'B1-B2: Znakuj trasy tranzytowe społecznościami BGP, AS-Path lub tagami OSPF, aby drugi Border Leaf odrzucał trasy wygenerowane przez pierwszy. Szczegóły Senior: Gdy redystrybucja OSPF lub statyczna kasuje AS-Path, `Node 116` mógłby ponownie przyjąć trasę wysłaną przez `Node 115`. Zawsze ustawiaj OSPF tag lub BGP community przy eksporcie i blokuj je przy imporcie na obu Border Leaf. Dopytanie: Jaka pułapka AD występuje między OSPF (`110`) a eBGP (`20`)? eBGP zawsze wygrywa dzięki niższej odległości administracyjnej.',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt wymaga importu `0.0.0.0/0` przez `L3OUT-FW-INET` w `VRF-PROD` przy włączonym `Import Route Control Enforcement`. Które flagi zastosujesz, a których unikniesz?',
          a: 'B1-B2: Włączę `import-rtctrl` na `0.0.0.0/0` *bez* `aggregate-import`, dodam `import-security` tylko jeśli to strefa domyślna, i absolutnie nie użyję `aggregate-export` na `L3OUT-WAN-BGP`. Szczegóły Senior: Samo `import-rtctrl` na `0.0.0.0/0` wpuszcza wyłącznie ścisłe `/0`, blokując przypadkowe prefiksy z zapory, podczas gdy `aggregate-import` otwiera `0.0.0.0/0 le 32`. Dopytanie: Jak udowodnić audytorowi brak wycieku `0.0.0.0/0` do WAN? Zebrać `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes` na `Node 115/116`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja bezpiecznego importu `0.0.0.0/0` i izolacji tranzytu w `VRF-PROD`',
        objectives: [
          'Zaimportować `0.0.0.0/0` z `L3OUT-FW-INET` bez wycieku do `L3OUT-WAN-BGP` (`WAN-RTR-01`).',
          'Porównać zachowanie `import-rtctrl` bez `aggregate-import` względem flag `aggregate-export`.'
        ],
        steps: [
          'Zbadaj wszystkie obiekty `0.0.0.0/0` `l3extSubnet` na `APIC-ALPHA-01`, potwierdzając brak `aggregate-export`.',
          'Sprawdź `show ip route 0.0.0.0/0 vrf TEN-PRODUCTION:VRF-PROD` na `Node 115` i `Node 111`.',
          'Potwierdź, że `advertised-routes` do `WAN-RTR-01` (`10.254.1.1`) nie zawiera `0.0.0.0/0`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-l3out-shared-l3out-intervrf-routing
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-shared-l3out-intervrf-routing',
    {
      title: 'Shared L3Out між кількома VRF (Shared Route Control + Shared Security Import Subnet + контракти Provider/Consumer)',
      designBrief:
        'Спроєктуйте централізований Shared L3Out у TEN-SHARED (VRF-SHARED) або common для TEN-PRODUCTION (VRF-PROD) і TEN-DEVELOPMENT (VRF-DEV) із shared-rtctrl, shared-security, BD shared/public і глобальними контрактами.',
      overview:
        'Замість дублювання L3Out-інтерфейсів і BGP-сесій для кожного ізольованого VRF (`VRF-PROD`, `VRF-DEV`) EuroForge може розгорнути **Shared L3Out** у `TEN-SHARED` / `VRF-SHARED` і передавати маршрути між VRF. Через сувору ізоляцію RIB і TCAM у ACI Shared L3Out потребує **чотирьох узгоджених елементів**: (1) підмережі BD із прапорцями **`public` + `shared`**, (2) `l3extSubnet` із **ОБОМА `shared-rtctrl` ТА `shared-security`**, (3) контракту **`global`** (між тенантами) або **`tenant`** (у межах одного тенанта) і (4) `import-security` на External EPG.',
      keyConcepts: [
        {
          term: 'Подвійна вимога на `l3extSubnet`: `shared-rtctrl` + `shared-security`',
          detail: '**`Shared Route Control Subnet` (`shared-rtctrl`)** передає зовнішній префікс (`172.16.0.0/12`) у RIB `VRF-PROD`, а **`Shared Security Import Subnet` (`shared-security`)** експортує класифікацію `pcTag` у TCAM `VRF-PROD`. Пропуск *будь-якого* з двох прапорців спричиняє мовчазні дропи!'
        },
        {
          term: 'Прапорці BD (`public` + `shared`) і контрактний механізм витоку',
          detail: 'Щоб `BD-WEB-101` (`10.101.1.1/24` у `VRF-PROD`) вийшов через `L3OUT-SHARED-WAN` у `VRF-SHARED`, підмережа повинна мати **`public` І `shared`**, а `EPG-WEB` — глобальний контракт (`CON-SHARED-WAN`) з `EXTEPG-SHARED-WAN`. Саме контракт ініціює витік маршруту у `VRF-SHARED`!'
        },
        {
          term: 'Правила розміщення підмереж Provider vs Consumer',
          detail: 'У між-VRF контрактах Shared L3Out визначайте підмережу на рівні **BD (`fvBD`)** із прапорцями `public + shared` та експортуйте глобальний контракт `CON-SHARED-WAN` із `TEN-SHARED` у `TEN-PRODUCTION` через `vzCPIf`.'
        },
        {
          term: 'Заборона перекриття префіксів і нюанси `0.0.0.0/0` `aggregate-shared`',
          detail: 'Два споживчі VRF **не можуть** мати однакові `shared` CIDR (`10.101.1.0/24` не може бути одночасно у `VRF-PROD` і `VRF-DEV`). Для спільного `0.0.0.0/0` не вмикайте `aggregate-shared`, якщо не хочете передати всі зовнішні маршрути `VRF-SHARED`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Архітектура між-VRF Shared L3Out (TEN-SHARED <-> TEN-PRODUCTION / TEN-DEVELOPMENT)',
          detail:
            'Між-VRF витік маршрутів і контрактів Shared L3Out в EuroForge:\n```\n[TEN-PRODUCTION / VRF-PROD]                          [TEN-SHARED / VRF-SHARED]\n  BD-WEB-101 (10.101.1.1/24: public + shared)          L3OUT-SHARED-WAN (ALPHA-BL-105/106)\n  EPG-WEB <--- CON-SHARED-WAN (scope: global) -------> EXTEPG-SHARED-WAN\n     |                                                   - 172.16.0.0/12 (import-security,\n     | 1. Contract triggers BD leak -> VRF-SHARED RIB -> WAN              shared-rtctrl, shared-security)\n     | 2. shared-rtctrl leaks 172.16.0.0/12 -> VRF-PROD RIB\n     | 3. shared-security programs EXTEPG pcTag into VRF-PROD TCAM\n```'
        },
        {
          title: 'Експорт контрактів між тенантами (`vzCPIf` Contract Interface)',
          detail: 'Коли `L3OUT-SHARED-WAN` міститься в `TEN-SHARED`, а `EPG-WEB` — у `TEN-PRODUCTION`, контракт `CON-SHARED-WAN` (`scope: global`) експортується з `TEN-SHARED` (`vzExport`), створюючи **Contract Interface (`vzCPIf`)** у `TEN-PRODUCTION`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте відсутність перекриття IP між `TEN-PRODUCTION` (`10.101.1.0/24`), `TEN-DEVELOPMENT` (`10.201.1.0/24`) та `TEN-SHARED` (`10.90.0.0/24`); переконайтеся, що `CON-SHARED-WAN` має `scope: global`. Застереження: перевіряйте ліміти масштабування Shared L3Out у документації `APIC 6.0(x)`. Операційний ризик: збій маршрутизації в `TEN-SHARED` зачіпає всі підключені VRF одночасно.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: щоб ізолювати `VRF-DEV` від `L3OUT-SHARED-WAN` без впливу на `VRF-PROD`, видаліть привʼязку `vzCPIf` з `EPG-DEV-APP` і зніміть `shared` із `BD-DEV-201` (`10.201.1.1/24`) — маршрути в `VRF-PROD` залишаться незмінними.'
        }
      ],
      cliTitles: [
        'Перевірка прапорців Shared L3Out, експорту глобального контракту та shared BD на APIC (Simulated evidence)',
        'Перевірка між-VRF витоку маршрутів і TCAM-класифікації у VRF-PROD та VRF-SHARED на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `172.16.0.0/12` у `EXTEPG-SHARED-WAN` із `scope: import-security,shared-rtctrl,shared-security` та `CON-SHARED-WAN` (`scope: global`), експортований через `vzCPIf`. На `ALPHA-BL-105` `show ip route` відображає `172.16.0.0/12` у `VRF-PROD` і `10.101.1.0/24` у `VRF-SHARED`.',
      comparisonTable: {
        title: 'Виділений L3Out на кожен VRF проти Shared L3Out (`TEN-SHARED`)',
        headers: ['Вимір', 'Окремий L3Out на VRF', 'Shared L3Out (`TEN-SHARED` / `common`)'],
        rows: [
          ['Сесії BGP/OSPF і субінтерфейси', '1 L3Out + пір на кожен VRF', 'Єдиний L3Out і піринг у `VRF-SHARED`'],
          ['Потрібні Scope `l3extSubnet`', '`import-security` (+ опційно `rtctrl`)', '`import-security` + **`shared-rtctrl`** + **`shared-security`**'],
          ['Потрібні прапорці BD', '`public` + `fvRsBDToOut`', '`public` + **`shared`** (керується контрактом)'],
          ['Область контракту (Scope)', '`context` (VRF)', '**`global`** (між тенантами) або `tenant`'],
          ['Радіус ураження відмов', 'Ізольований для кожного VRF', 'Спільний для всіх VRF-споживачів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VRF-PROD отримує 172.16.0.0/12 у show ip route (витік із VRF-SHARED), але трафік між EPG-WEB та 172.16.50.10 падає в TCAM',
          causes: [
            '`EXTEPG-SHARED-WAN` має `shared-rtctrl`, але пропущено **`shared-security`**, через що у `VRF-PROD` відсутній `pcTag` в `actrlPfxEntry`.',
            '`CON-SHARED-WAN` залишено зі scope `context` замість `global`.'
          ],
          resolution: [
            'Переконайтеся, що `EXTEPG-SHARED-WAN` має `import-security,shared-rtctrl,shared-security` та `CON-SHARED-WAN` має `scope: global`.',
            'Перевірте `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` і `show zoning-rule` на `Node 115` та `Node 111`.'
          ]
        },
        {
          symptom: '172.16.0.0/12 передається в VRF-PROD, але WAN-RTR-01 ніколи не отримує 10.101.1.0/24 від L3OUT-SHARED-WAN',
          causes: [
            'Підмережа `BD-WEB-101` `10.101.1.1/24` має `public`, але пропущено **`shared` (`Shared Between VRFs`)**.',
            '`EPG-WEB` не привʼязаний до `CON-SHARED-WAN` (`vzCPIf`) або не має розгорнутих портів/кінцевих точок.'
          ],
          resolution: [
            'Увімкніть `Advertised Externally` (`public`) та `Shared Between VRFs` (`shared`) на `BD-WEB-101` `10.101.1.1/24`.',
            'Перевірте `show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED` на `ALPHA-BL-105`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У Shared L3Out навіщо потрібні ОБИДВА прапорці `shared-rtctrl` і `shared-security` на `l3extSubnet`?',
          a: 'B1-B2: `shared-rtctrl` передає маршрут у таблицю маршрутизації іншого VRF, а `shared-security` передає класифікацію `pcTag` External EPG, щоб спрацьовували контракти. Деталі Senior: Без `shared-security` `show ip route` у `VRF-PROD` виглядатиме повністю справним, але `actrlPfxEntry` не знатиме `pcTag` для `172.16.0.0/12`, і TCAM скине всі пакети. Уточнення: Чи варто лишати й `import-security`? Так, для локальної класифікації у `VRF-SHARED`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Shared L3Out НЕ потребує `fvRsBDToOut` на `BD-WEB-101` (`TEN-PRODUCTION`) для експорту `10.101.1.0/24` через `L3OUT-SHARED-WAN`?',
          a: 'B1-B2: У Shared L3Out між різними VRF витік маршруту BD у `VRF-SHARED` запускає сам між-VRF контракт разом із прапорцями `public` і `shared`, після чого L3Out у `VRF-SHARED` експортує його назовні. Деталі Senior: `fvRsBDToOut` повʼязує BD лише з L3Out **у тому самому VRF**. Через глобальний контракт `10.101.1.0/24` потрапляє до `VRF-SHARED` RIB, звідки `L3OUT-SHARED-WAN` оголошує його в WAN. Уточнення: Що буде при `shared` без `public`? Підмережа потрапить до `VRF-SHARED` для внутрішніх сервісів (`BD-SHARED-DNS-AD`), але не вийде у WAN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що зламається, якщо `TEN-PRODUCTION` (`10.101.1.0/24`) та клонований `TEN-DEVELOPMENT` (`10.101.1.0/24`) спробують використовувати спільний Shared L3Out?',
          a: 'B1-B2: Підмережі з перекриттям не можуть ділити один Shared L3Out, бо `VRF-SHARED` має єдину таблицю маршрутизації і не може тримати дві ідентичні `10.101.1.0/24` для різних VRF. Деталі Senior: Витік `10.101.1.0/24` з обох VRF у `VRF-SHARED` викликає конфлікт RIB (`F1426` або асиметрію повернення трафіку). Перекриті тенанти повинні мати **окремі L3Out на кожен VRF** (`vlan-3901` / `vlan-3902` через `sub-interface`) із NAT на фаєрволі. Уточнення: Чи працює Shared L3Out між двома VRF одного тенанта? Так, через контракт рівня `tenant`.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте Shared L3Out (`TEN-SHARED`) і виділені L3Out для кожного VRF поверх `sub-interface` транків на `ALPHA-BL-105/106`.',
          a: 'B1-B2: Окремі L3Out через `sub-interface` VLAN дають повну ізоляцію маршрутизації й доменів відмови, а Shared L3Out зменшує кількість сесій BGP ціною жорсткої вимоги неперетину IP і спільного радіуса ураження. Деталі Senior: На одному `100G` аплінку `sub-interface` (`vlan-3901` для `VRF-PROD`, `vlan-3902` для `VRF-DEV`) не потребує зайвих фізичних портів і зберігає незалежні `bgpPeerPfxPol` та вікна обслуговування. Shared L3Out лишайте для `TEN-SHARED` або маршрутизаторів без підтримки VRF-lite. Уточнення: Який масштабний нюанс має Shared L3Out? Витік префіксів та `shared-security` споживає TCAM/LPM у кожному споживчому VRF.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова міжтенантного Shared L3Out (`TEN-SHARED` -> `TEN-PRODUCTION`)',
        objectives: [
          'Передати `172.16.0.0/12` із `VRF-SHARED` у `VRF-PROD` (`shared-rtctrl` + `shared-security`) та `BD-WEB-101` у `VRF-SHARED`.',
          'Перевірити роботу глобального контракту (`CON-SHARED-WAN` через `vzCPIf`) між обома VRF.'
        ],
        steps: [
          'Перевірте `EXTEPG-SHARED-WAN` (`import-security,shared-rtctrl,shared-security`) та `CON-SHARED-WAN` (`scope: global`) через `moquery`.',
          'Перевірте `BD-WEB-101` `fvSubnet` (`public,shared`) і `vzCPIf` у `TEN-PRODUCTION`.',
          'Переконайтеся через `show ip route` в обох VRF на `ALPHA-BL-105`, що витік працює симетрично.'
        ]
      }
    },
    {
      title: 'Shared L3Out między wieloma VRF (Shared Route Control + Shared Security Import Subnet + kontrakty Provider/Consumer)',
      designBrief:
        'Zaprojektuj scentralizowany Shared L3Out w TEN-SHARED (VRF-SHARED) lub common dla TEN-PRODUCTION (VRF-PROD) i TEN-DEVELOPMENT (VRF-DEV) z użyciem shared-rtctrl, shared-security, flag BD shared/public oraz kontraktów globalnych.',
      overview:
        'Zamiast powielać podinterfejsy L3Out i sesje BGP dla każdego VRF (`VRF-PROD`, `VRF-DEV`), EuroForge może wdrożyć **Shared L3Out** w `TEN-SHARED` / `VRF-SHARED` i kontrolowanie dzielić trasy między VRF-ami. Ze względu na ścisłą izolację RIB i TCAM w ACI, Shared L3Out wymaga **czterech zsynchronizowanych elementów**: (1) podsieci BD z flagami **`public` + `shared`**, (2) `l3extSubnet` z **OBYDWIEMA flagami `shared-rtctrl` ORAZ `shared-security`**, (3) kontraktu **`global`** (między dzierżawcami) lub **`tenant`** (w ramach jednego dzierżawcy) oraz (4) `import-security` na External EPG.',
      keyConcepts: [
        {
          term: 'Podwójny wymóg w `l3extSubnet`: `shared-rtctrl` + `shared-security`',
          detail: '**`Shared Route Control Subnet` (`shared-rtctrl`)** wstrzykuje prefiks zewnętrzny (`172.16.0.0/12`) do RIB `VRF-PROD`, natomiast **`Shared Security Import Subnet` (`shared-security`)** eksportuje klasyfikację `pcTag` do TCAM `VRF-PROD`. Pominięcie *którejkolwiek* flagi powoduje ciche odrzucanie ruchu!'
        },
        {
          term: 'Flagi podsieci BD (`public` + `shared`) i przeciek sterowany kontraktem',
          detail: 'Aby `BD-WEB-101` (`10.101.1.1/24` w `VRF-PROD`) wyszedł przez `L3OUT-SHARED-WAN` w `VRF-SHARED`, podsieć musi mieć **`public` ORAZ `shared`**, a `EPG-WEB` globalny kontrakt (`CON-SHARED-WAN`) z `EXTEPG-SHARED-WAN`. To kontrakt wyzwala przeciek trasy do `VRF-SHARED`!'
        },
        {
          term: 'Zasady umieszczania podsieci Provider vs Consumer',
          detail: 'W kontraktach między VRF dla Shared L3Out definiuj podsieć w **BD (`fvBD`)** z flagami `public + shared` i eksportuj globalny kontrakt `CON-SHARED-WAN` z `TEN-SHARED` do `TEN-PRODUCTION` przez `vzCPIf`.'
        },
        {
          term: 'Zakaz nakładania prefiksów i zastrzeżenia `0.0.0.0/0` `aggregate-shared`',
          detail: 'Dwa VRF korzystające z tego samego Shared L3Out **nie mogą** mieć pokrywających się podsieci `shared` (`10.101.1.0/24` nie może istnieć równocześnie w `VRF-PROD` i `VRF-DEV`). Dla wspólnej trasy `0.0.0.0/0` unikaj `aggregate-shared`, jeśli chcesz przekazać wyłącznie `/0`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Architektura między-VRF Shared L3Out (TEN-SHARED <-> TEN-PRODUCTION / TEN-DEVELOPMENT)',
          detail:
            'Przepływ przecieku tras i kontraktów Shared L3Out w EuroForge:\n```\n[TEN-PRODUCTION / VRF-PROD]                          [TEN-SHARED / VRF-SHARED]\n  BD-WEB-101 (10.101.1.1/24: public + shared)          L3OUT-SHARED-WAN (ALPHA-BL-105/106)\n  EPG-WEB <--- CON-SHARED-WAN (scope: global) -------> EXTEPG-SHARED-WAN\n     |                                                   - 172.16.0.0/12 (import-security,\n     | 1. Contract triggers BD leak -> VRF-SHARED RIB -> WAN              shared-rtctrl, shared-security)\n     | 2. shared-rtctrl leaks 172.16.0.0/12 -> VRF-PROD RIB\n     | 3. shared-security programs EXTEPG pcTag into VRF-PROD TCAM\n```'
        },
        {
          title: 'Eksportowanie kontraktów między dzierżawcami (`vzCPIf` Contract Interface)',
          detail: 'Gdy `L3OUT-SHARED-WAN` znajduje się w `TEN-SHARED`, a `EPG-WEB` w `TEN-PRODUCTION`, kontrakt `CON-SHARED-WAN` (`scope: global`) jest eksportowany z `TEN-SHARED` (`vzExport`), tworząc **Contract Interface (`vzCPIf`)** w `TEN-PRODUCTION`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź brak nakładania się IP między `TEN-PRODUCTION` (`10.101.1.0/24`), `TEN-DEVELOPMENT` (`10.201.1.0/24`) i `TEN-SHARED` (`10.90.0.0/24`); upewnij się, że `CON-SHARED-WAN` ma `scope: global`. Zastrzeżenie: sprawdź limity skalowalności Shared L3Out w przewodniku `APIC 6.0(x)`. Ryzyko operacyjne: awaria routingu w `TEN-SHARED` wpływa jednocześnie na wszystkie podpięte VRF.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: aby odłączyć `VRF-DEV` od `L3OUT-SHARED-WAN` bez naruszania `VRF-PROD`, usuń powiązanie `vzCPIf` z `EPG-DEV-APP` i odznacz `shared` w `BD-DEV-201` (`10.201.1.1/24`) — trasy w `VRF-PROD` pozostaną nienaruszone.'
        }
      ],
      cliTitles: [
        'Inspekcja flag Shared L3Out, eksportu kontraktu globalnego i shared BD na APIC (Simulated evidence)',
        'Weryfikacja przecieku tras między VRF i klasyfikacji TCAM w VRF-PROD oraz VRF-SHARED na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `172.16.0.0/12` w `EXTEPG-SHARED-WAN` ze scope `import-security,shared-rtctrl,shared-security` oraz `CON-SHARED-WAN` (`scope: global`) wyeksportowany przez `vzCPIf`. Na `ALPHA-BL-105` polecenie `show ip route` pokazuje `172.16.0.0/12` w `VRF-PROD` i `10.101.1.0/24` w `VRF-SHARED`.',
      comparisonTable: {
        title: 'Dedykowany L3Out na VRF vs Shared L3Out (`TEN-SHARED`)',
        headers: ['Wymiar', 'Dedykowany L3Out na VRF', 'Shared L3Out (`TEN-SHARED` / `common`)'],
        rows: [
          ['Sesje BGP/OSPF i podinterfejsy', '1 L3Out + sesja na każdy VRF', 'Pojedynczy L3Out i peering w `VRF-SHARED`'],
          ['Wymagane Scope `l3extSubnet`', '`import-security` (+ opcjonalnie `rtctrl`)', '`import-security` + **`shared-rtctrl`** + **`shared-security`**'],
          ['Wymagane flagi BD', '`public` + `fvRsBDToOut`', '`public` + **`shared`** (sterowane kontraktem)'],
          ['Zakres kontraktu (Scope)', '`context` (VRF)', '**`global`** (między dzierżawcami) lub `tenant`'],
          ['Promień rażenia awarii', 'Izolowany per VRF', 'Wspólny dla wszystkich VRF odbiorców']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VRF-PROD otrzymuje 172.16.0.0/12 w show ip route (przeciek z VRF-SHARED), lecz ruch między EPG-WEB a 172.16.50.10 spada w TCAM',
          causes: [
            '`EXTEPG-SHARED-WAN` ma `shared-rtctrl`, ale brakuje **`shared-security`**, więc `VRF-PROD` nie ma wpisu `pcTag` w `actrlPfxEntry`.',
            '`CON-SHARED-WAN` pozostawiono z zakresem `context` zamiast `global`.'
          ],
          resolution: [
            'Upewnij się, że `EXTEPG-SHARED-WAN` zawiera `import-security,shared-rtctrl,shared-security`, a `CON-SHARED-WAN` ma `scope: global`.',
            'Sprawdź `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` i `show zoning-rule` na `Node 115` i `Node 111`.'
          ]
        },
        {
          symptom: '172.16.0.0/12 jest wstrzykiwane do VRF-PROD, lecz WAN-RTR-01 nigdy nie poznaje 10.101.1.0/24 z L3OUT-SHARED-WAN',
          causes: [
            'Podsieć `BD-WEB-101` `10.101.1.1/24` ma `public`, ale brakuje **`shared` (`Shared Between VRFs`)**.',
            '`EPG-WEB` nie jest podpięty do `CON-SHARED-WAN` (`vzCPIf`) lub nie ma wdrożonych portów/punktów końcowych.'
          ],
          resolution: [
            'Włącz `Advertised Externally` (`public`) oraz `Shared Between VRFs` (`shared`) w `BD-WEB-101` `10.101.1.1/24`.',
            'Sprawdź `show ip route 10.101.1.0/24 vrf TEN-SHARED:VRF-SHARED` na `ALPHA-BL-105`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Shared L3Out potrzebujesz OBU flag `shared-rtctrl` i `shared-security` na `l3extSubnet`?',
          a: 'B1-B2: `shared-rtctrl` przekazuje wpis routingu do tablicy drugiego VRF, a `shared-security` przekazuje klasyfikację `pcTag` External EPG, aby zadziałały kontrakty. Szczegóły Senior: Bez `shared-security` `show ip route` w `VRF-PROD` wygląda poprawnie, ale `actrlPfxEntry` nie zna `pcTag` dla `172.16.0.0/12` i TCAM odrzuca pakiety. Dopytanie: Czy zostawić też `import-security`? Tak, dla lokalnej klasyfikacji w `VRF-SHARED`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Shared L3Out NIE wymaga `fvRsBDToOut` w `BD-WEB-101` (`TEN-PRODUCTION`), aby rozgłosić `10.101.1.0/24` przez `L3OUT-SHARED-WAN`?',
          a: 'B1-B2: W Shared L3Out między różnymi VRF przeciek trasy BD do `VRF-SHARED` wyzwala sam kontrakt między VRF wraz z flagami `public` i `shared`, po czym L3Out w `VRF-SHARED` rozgłasza ją na zewnątrz. Szczegóły Senior: `fvRsBDToOut` wiąże BD tylko z L3Out **w tym samym VRF**. Dzięki globalnemu kontraktowi `10.101.1.0/24` trafia do RIB `VRF-SHARED`, skąd `L3OUT-SHARED-WAN` wysyła go do WAN. Dopytanie: Co daje `shared` bez `public`? Podsieć wycieknie do `VRF-SHARED` dla usług wewnętrznych (`BD-SHARED-DNS-AD`), ale nie wyjdzie w WAN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się zepsuje, jeśli `TEN-PRODUCTION` (`10.101.1.0/24`) i sklonowany `TEN-DEVELOPMENT` (`10.101.1.0/24`) spróbują współdzielić Shared L3Out?',
          a: 'B1-B2: Nakładające się podsieci nie mogą współdzielić jednego Shared L3Out, bo `VRF-SHARED` ma jedną tablicę routingu i nie pomieści dwóch identycznych `10.101.1.0/24` wskazujących różne VRF. Szczegóły Senior: Przeciek `10.101.1.0/24` z obu VRF do `VRF-SHARED` wywołuje konflikt RIB (`F1426` lub asymetrię powrotu). Dzierżawcy z pokrywającą się adresacją wymagają **osobnych L3Out per VRF** (`vlan-3901` / `vlan-3902` przez `sub-interface`) i NAT na zaporze. Dopytanie: Czy Shared L3Out działa między dwoma VRF jednego dzierżawcy? Tak, z kontraktem o zakresie `tenant`.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj Shared L3Out (`TEN-SHARED`) z dedykowanymi L3Out per VRF na trunkach `sub-interface` na `ALPHA-BL-105/106`.',
          a: 'B1-B2: Osobne L3Out przez `sub-interface` VLAN zapewniają pełną izolację routingu i awarii, podczas gdy Shared L3Out ogranicza liczbę sesji BGP kosztem wymogu rozłącznych adresów IP i wspólnego promienia awarii. Szczegóły Senior: Na wspólnym porcie `100G` podinterfejsy (`vlan-3901` dla `VRF-PROD`, `vlan-3902` dla `VRF-DEV`) nie zużywają dodatkowych portów fizycznych i zachowują niezależne `bgpPeerPfxPol` oraz okna serwisowe. Shared L3Out rezerwuj dla `TEN-SHARED` lub routerów bez obsługi VRF-lite. Dopytanie: Jaki jest koszt skalowania Shared L3Out? Przeciek tras i `shared-security` zużywa zasoby TCAM/LPM w każdym VRF odbiorcy.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa międzydzierżawczego Shared L3Out (`TEN-SHARED` -> `TEN-PRODUCTION`)',
        objectives: [
          'Przekazać `172.16.0.0/12` z `VRF-SHARED` do `VRF-PROD` (`shared-rtctrl` + `shared-security`) oraz `BD-WEB-101` do `VRF-SHARED`.',
          'Zweryfikować działanie globalnego kontraktu (`CON-SHARED-WAN` przez `vzCPIf`) między obydwoma VRF.'
        ],
        steps: [
          'Sprawdź `EXTEPG-SHARED-WAN` (`import-security,shared-rtctrl,shared-security`) i `CON-SHARED-WAN` (`scope: global`) przez `moquery`.',
          'Zweryfikuj `BD-WEB-101` `fvSubnet` (`public,shared`) oraz `vzCPIf` w `TEN-PRODUCTION`.',
          'Potwierdź przez `show ip route` w obu VRF na `ALPHA-BL-105` symetryczny przeciek w obie strony.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-l3out-firewall-integration-routing
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-firewall-integration-routing',
    {
      title: 'L3Out до периметрових і внутрішніх фаєрволів (FW-ALPHA-HA), ризики асиметрії та обмеження sub-interface/vPC SVI',
      designBrief:
        'Інтегруйте кластери фаєрволів (FW-ALPHA-HA) з ALPHA-BL-105/106 через Dual-VRF Sandwich або маршрутизований L3Out, усунувши асиметрію vPC SVI, збої GARP та обмеження BFD/роутингу.',
      overview:
        'Підключення stateful-фаєрволів (`FW-ALPHA-HA`, активний VIP `10.10.250.10` / `00:50:56:fa:01:10`) до `ALPHA-BL-105/106` — місце, де L2 HA-кластеризація стикається з L3 ECMP-просуванням ACI. На відміну від маршрутизаторів без стану, `FW-ALPHA-HA` скидає зворотні пакети (`SYN-ACK` без `SYN`), якщо подвійні Border Leaf або vPC peer-link створюють **асиметричні маршрути**. Необхідно порівнювати **окремі routed-лінки** проти **vPC `ext-svi` до Active/Standby VIP**, перевіряти **GARP** при HA-перемиканні та враховувати релізні обмеження **`sub-interface` поверх vPC** і **BFD/OSPF поверх vPC SVI**.',
      keyConcepts: [
        {
          term: 'Чому `sub-interface` заборонений поверх vPC і правила `ext-svi`',
          detail: 'У Cisco ACI **`sub-interface` суворо не підтримується на vPC** — поверх vPC (`vpc-BL-115-116`) працює лише **`ext-svi`**. `ext-svi` задає окремі IP Side A (`10.10.250.2/28`) і Side B (`10.10.250.3/28`) у `vlan-3905`, вказуючи на VIP `10.10.250.10`.'
        },
        {
          term: 'Ризики асиметричної маршрутизації (Two-L3Out та Dual-BL)',
          detail: 'Асиметрія виникає, коли `Node 115` і `Node 116` балансують потоки на два несинхронізовані модулі фаєрвола, або коли один `VRF-PROD` має обхідний шлях. Рішення — **Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`)** або **Active/Standby VIP + зсув пріоритету**.'
        },
        {
          term: 'Динамічний роутинг та BFD поверх vPC `ext-svi` (застереження за релізами)',
          detail: 'Статика з **IP SLA** на vPC `ext-svi` до VIP працює стабільно, тоді як **OSPF/eBGP/BFD поверх vPC `ext-svi`** має суворі релізні й апаратні обмеження в матрицях `APIC 4.x/5.x/6.x`. Якщо потрібні BGP/OSPF + BFD, використовуйте не-vPC `sub-interface` або `l3-port`.'
        },
        {
          term: 'HA-перемикання фаєрвола та оновлення GARP / ARP на `ext-svi`',
          detail: 'Під час перемикання `FW-ALPHA-HA` активний вузол надсилає **Gratuitous ARP (`GARP`)** для VIP `10.10.250.10`. Переконайтеся, що storm-control на `IPG-L3OUT-WAN` не дропає широкомовний ARP і `show ip arp` на `Node 115/116` оновлюється миттєво.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дві моделі підключення фаєрвола: Dual-VRF Sandwich проти vPC SVI Active/Standby',
          detail:
            'Надійні топології stateful-фаєрвола в `DC-ALPHA`:\n```\nMODEL A: DUAL-VRF SANDWICH (Zero Bypass Risk)       MODEL B: vPC ext-svi TO HA VIP (Active/Standby)\n[WAN-RTR-01/02] -> [L3OUT-UNTRUST (VRF-UNTRUST)]    [ALPHA-BL-105 (.2)] ===vPC=== [Switch/FW HA]\n                         | (vlan-3905)                      |  vlan-3905         |\n                   [FW-ALPHA-HA]                    [ALPHA-BL-106 (.3)] ===vPC=== [FW-ALPHA-HA VIP .10]\n                         | (vlan-3906)              * Use Static + IP SLA (avoid BFD on vPC SVI!)\n[EPG-WEB/APP] <- [L3OUT-PROD-FW (VRF-PROD)]         * Both BLs route to single Active VIP 10.10.250.10\n```'
        },
        {
          title: 'Порівняння L3Out до фаєрвола проти Service Graph PBR',
          detail: 'Використовуйте **Routed L3Out** для периметра **північ-південь**, де `FW-ALPHA-HA` є точкою L3-маршрутизації у RIB. **Service Graph із PBR** (`10.10.250.10` / `00:50:56:fa:01:10`) застосовуйте для інспекції **схід-захід** усередині `VRF-PROD` без втрати Anycast Gateway.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте режим HA `FW-ALPHA-HA` (Active/Standby VIP проти Active/Active), звірте примітки до релізу `APIC 6.0(x)` перед увімкненням BGP/OSPF/BFD на vPC `ext-svi` і узгодьте таймер ARP. Операційний ризик: розщеплення потоків між двома несинхронізованими вузлами фаєрвола через ECMP спричиняє тихі дропи TCP-стану.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед переходом зі статичного vPC `ext-svi` на динамічний BGP `sub-interface` утримуйте плаваючий статичний маршрут (`pref: 200`) поруч із BGP (`AD 20`) — вимкнення BGP миттєво поверне трафік на перевірений VIP `10.10.250.10`.'
        }
      ],
      cliTitles: [
        'Перевірка SVI L3Out фаєрвола, адрес Side A/B і відстеження Next-Hop на APIC (Simulated evidence)',
        'Перевірка ARP VIP фаєрвола, стану vPC та симетрії зворотного шляху на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `l3extRsPathL3OutAtt` підтверджує `ext-svi` (`vlan-3905`) поверх `vpc-BL-115-116` із `Side A` (`10.10.250.2/28`) та `Side B` (`10.10.250.3/28`) до `10.10.250.10`. На `ALPHA-BL-105` ARP для `10.10.250.10` вказує на `0050.56fa.0110`, `show vpc brief` — `up`, а `0.0.0.0/0` веде на `10.10.250.10`.',
      comparisonTable: {
        title: 'Порівняння моделей підключення фаєрвола до ACI L3Out',
        headers: ['Модель', 'Тип інтерфейсу', 'Протокол / Моніторинг', 'Ризик асиметрії', 'Коли обирати'],
        rows: [
          ['vPC `ext-svi` до HA VIP', '`ext-svi` (`vlan-3905`)', 'Статика + IP SLA (`BFD` з нюансами)', 'Низький (єдиний VIP `10.10.250.10`)', 'Кластер Active/Standby за vPC'],
          ['Окремі маршрутизовані лінки', '`sub-interface` / `l3-port`', 'eBGP + BFD (`150 ms`)', 'Середній без зсуву `LP`', 'Маршрутизовані фаєрволи з BGP/BFD'],
          ['Dual-VRF Sandwich', '`sub-int` або `ext-svi` x2 VRF', 'Статика/eBGP у кожному VRF', 'Мінімальний (обхід фізично неможливий)', 'Сувора ізоляція Untrust / DMZ / Prod']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Вихідний TCP SYN з EPG-WEB доходить до Інтернету через FW-ALPHA-HA, але зворотний SYN-ACK губиться після HA-перемикання фаєрвола',
          causes: [
            'Таблиця ARP на `Node 115` чи `Node 116` у `vlan-3905` зберегла старий MAC резервного вузла через фільтрацію GARP.',
            'IP SLA перевіряв фізичний IP модуля замість активного VIP `10.10.250.10`.'
          ],
          resolution: [
            'Звірте `show ip arp 10.10.250.10 vrf TEN-PRODUCTION:VRF-PROD` на обох Border Leaf з активним MAC `00:50:56:fa:01:10`.',
            'Дозвольте широкомовний ARP/GARP у storm-control на `IPG-L3OUT-WAN`.'
          ]
        },
        {
          symptom: 'TCP-зʼєднання випадково обриваються при підключенні FW-ALPHA-HA двома окремими sub-interface до Node 115 і Node 116',
          causes: [
            'ECMP розкидає вихідні сесії між `Node 115` та `Node 116`, а два фаєрволи не мають миттєвої синхронізації стану сесій.',
            'Обидва Border Leaf оголошують `10.101.1.0/24` з однаковим `MED`/AS-Path, тоді як вхідні та вихідні переваги розходяться.'
          ],
          resolution: [
            'Змістіть `Local Preference` (`200` проти `100`) і `AS-Path Prepend`/`MED` так, щоб весь трафік ішов через `Node 115` із резервом на `Node 116`.',
            'Або термінуйте `FW-ALPHA-HA` на спільному HA VIP (`10.10.250.10`) поверх vPC `ext-svi` для єдиної точки стану.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НЕ можна розгорнути маршрутизований `sub-interface` поверх vPC між `ALPHA-BL-105/106` та `FW-ALPHA-HA`?',
          a: 'B1-B2: vPC — це багатошасійний канал L2, тоді як маршрутизований субінтерфейс привʼязаний до єдиного leaf; для vPC L3Out ACI вимагає `ext-svi`. Деталі Senior: На vPC `ALPHA-BL-105/106` виступають єдиним L2-комутатором, тому L3-термінація працює через VLAN SVI (`ext-svi`) з окремими IP Side A (`10.10.250.2`) і Side B (`10.10.250.3`). Спроба привʼязати `sub-interface` до vPC одразу відхиляється APIC. Уточнення: Що коли фаєрвол підключений до окремих портів без vPC? Тоді `sub-interface` (`vlan-3905`) працює чисто і з підтримкою BFD.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як архітектура Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`) усуває обхід фаєрвола та асиметрію?',
          a: 'B1-B2: Розміщення зовнішніх лінків у `VRF-UNTRUST`, а серверів у `VRF-PROD` робить маршрутизацію між ними всередині ACI фізично неможливою в обхід фаєрвола. Деталі Senior: В одному VRF помилка `export-rtctrl` чи контракту може пропустити трафік напряму між L3Out. Поділ на два VRF дає жорстку ізоляцію RIB — єдиний L3-шлях проходить крізь інтерфейси `FW-ALPHA-HA`. Уточнення: Яка ціна Dual-VRF Sandwich? Подвійна кількість L3Out і субінтерфейсів/SVI на `Node 115/116`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Які релізні застереження треба перевірити перед запуском OSPF, eBGP або BFD поверх vPC `ext-svi` до `FW-ALPHA-HA`?',
          a: 'B1-B2: Слід звірити точну матрицю підтримки релізу APIC, оскільки BFD поверх vPC `ext-svi` має апаратні/версійні обмеження, а динамічний роутинг на vPC SVI може спричиняти транзит через peer-link. Деталі Senior: У багатьох релізах ACI BFD на vPC `ext-svi` не підтримується або обмежений, а OSPF/BGP вимагають дотримання правил відсутності peer-link транзиту. Для динаміки з BFD використовуйте не-vPC `sub-interface`; для vPC `ext-svi` на VIP поєднуйте статику з IP SLA. Уточнення: Як працює IP SLA на vPC `ext-svi`? Кожен Border Leaf окремо зондує `10.10.250.10` зі свого Side A/B IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте маршрутизацію через L3Out до `FW-ALPHA-HA` та перенаправлення трафіку через ACI Service Graph із PBR.',
          a: 'B1-B2: L3Out ставить `FW-ALPHA-HA` у таблицю маршрутизації на периметрі для трафіку північ-південь, а Service Graph PBR зберігає Anycast Gateway усередині ACI й вибірково завертає потоки схід-захід. Деталі Senior: L3Out простіший для периметрової інспекції з прозорим `show ip route`, тоді як для схід-захід між `EPG-WEB` та `EPG-APP` PBR уникає дроблення VRF і збереження ручного шлюзування. Уточнення: Чи можуть L3Out і PBR співіснувати на одному `FW-ALPHA-HA`? Так, на різних VLAN (`vlan-3905` та `vlan-3910`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інтеграція stateful-фаєрвола через vPC `ext-svi` без асиметричних дропів',
        objectives: [
          'Перевірити привʼязку `ext-svi` (`vlan-3905`) до vPC і адресацію Side A/B до `FW-ALPHA-HA` (`10.10.250.10`).',
          'Переконатися в оновленні MAC в `show ip arp` та симетрії маршрутів на `ALPHA-BL-105/106`.'
        ],
        steps: [
          'Перегляньте `l3extRsPathL3OutAtt`, `l3extMember` та `ipNexthopP` для `L3OUT-FW-INET` через `moquery`.',
          'Перевірте `show ip arp 10.10.250.10` і `show vpc brief` на `Node 115` та `Node 116` (`0050.56fa.0110`).',
          'Простежте вихідний `0.0.0.0/0` і зворотний `10.101.1.0/24` для підтвердження відсутності асиметрії.'
        ]
      }
    },
    {
      title: 'L3Out do zapór brzegowych i wewnętrznych (FW-ALPHA-HA), ryzyko asymetrii i ograniczenia sub-interface/vPC SVI',
      designBrief:
        'Zintegruj klastry zapór (FW-ALPHA-HA) z ALPHA-BL-105/106 poprzez architekturę Dual-VRF Sandwich lub trasowany L3Out, eliminując asymetrię vPC SVI, problemy z GARP oraz zastrzeżenia BFD/routingu.',
      overview:
        'Łączenie stanowych zapór (`FW-ALPHA-HA`, aktywny VIP `10.10.250.10` / `00:50:56:fa:01:10`) z przełącznikami `ALPHA-BL-105/106` to punkt styku klastrowania L2 HA z przekazywaniem L3 ECMP. W przeciwieństwie do bezstanowych routerów, `FW-ALPHA-HA` zrzuca pakiety powrotne (`SYN-ACK` bez stanu `SYN`), gdy podwójne Border Leafy lub vPC peer-link tworzą **trasy asymetryczne**. Należy porównać **niezależne łącza trasowane** z **vPC `ext-svi` do HA VIP**, sprawdzić **GARP** przy failoverze oraz uwzględnić ograniczenia wydaniowe dla **`sub-interface` na vPC** i **BFD/OSPF na vPC SVI**.',
      keyConcepts: [
        {
          term: 'Dlaczego `sub-interface` jest zablokowany na vPC i zasady `ext-svi`',
          detail: 'W Cisco ACI **`sub-interface` jest całkowicie nieobsługiwany na vPC** — na vPC (`vpc-BL-115-116`) działa wyłącznie **`ext-svi`**. `ext-svi` przypisuje osobne IP Side A (`10.10.250.2/28`) i Side B (`10.10.250.3/28`) w `vlan-3905` kierując ruch na VIP `10.10.250.10`.'
        },
        {
          term: 'Zagrożenia asymetrycznego routingu (Two-L3Out i Dual-BL)',
          detail: 'Asymetria powstaje, gdy `Node 115` i `Node 116` dzielą ruch na dwa niesynchronizowane moduły zapory lub gdy jeden `VRF-PROD` ma ścieżkę omijającą zaporę. Rozwiązaniem jest **Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`)** lub **Active/Standby VIP + strojenie preferencji**.'
        },
        {
          term: 'Routing dynamiczny i BFD na vPC `ext-svi` (zastrzeżenia wydaniowe)',
          detail: 'Routing statyczny z **IP SLA** na vPC `ext-svi` do VIP działa niezawodnie, natomiast **OSPF/eBGP/BFD na vPC `ext-svi`** podlega rygorystycznym ograniczeniom sprzętowym/wydaniowym w `APIC 4.x/5.x/6.x`. Gdy wymagane są BGP/OSPF + BFD, używaj nie-vPC `sub-interface` lub `l3-port`.'
        },
        {
          term: 'Failover HA zapory i odświeżanie GARP / ARP na `ext-svi`',
          detail: 'Podczas przełączenia `FW-ALPHA-HA` nowo aktywna jednostka wysyła **Gratuitous ARP (`GARP`)** dla VIP `10.10.250.10`. Upewnij się, że storm-control w `IPG-L3OUT-WAN` nie wycina rozgłoszeniowego ARP i `show ip arp` na `Node 115/116` aktualizuje się natychmiast.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dwa modele integracji zapory: Dual-VRF Sandwich vs vPC SVI Active/Standby',
          detail:
            'Odporne topologie zapory stanowej w `DC-ALPHA`:\n```\nMODEL A: DUAL-VRF SANDWICH (Zero Bypass Risk)       MODEL B: vPC ext-svi TO HA VIP (Active/Standby)\n[WAN-RTR-01/02] -> [L3OUT-UNTRUST (VRF-UNTRUST)]    [ALPHA-BL-105 (.2)] ===vPC=== [Switch/FW HA]\n                         | (vlan-3905)                      |  vlan-3905         |\n                   [FW-ALPHA-HA]                    [ALPHA-BL-106 (.3)] ===vPC=== [FW-ALPHA-HA VIP .10]\n                         | (vlan-3906)              * Use Static + IP SLA (avoid BFD on vPC SVI!)\n[EPG-WEB/APP] <- [L3OUT-PROD-FW (VRF-PROD)]         * Both BLs route to single Active VIP 10.10.250.10\n```'
        },
        {
          title: 'Porównanie L3Out do zapory vs Service Graph z PBR',
          detail: 'Stosuj **Routed L3Out** dla granic **północ-południe**, gdzie `FW-ALPHA-HA` widnieje w tablicy RIB. **Service Graph z PBR** (`10.10.250.10` / `00:50:56:fa:01:10`) rezerwuj do inspekcji **wschód-zachód** wewnątrz `VRF-PROD` z zachowaniem bramy Anycast Gateway.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj tryb HA `FW-ALPHA-HA` (Active/Standby VIP vs Active/Active), sprawdź uwagi wydania `APIC 6.0(x)` przed włączeniem BGP/OSPF/BFD na vPC `ext-svi` i uzgodnij timeout ARP. Ryzyko operacyjne: rozbicie przepływów na dwie niesynchronizowane jednostki zapory przez ECMP wywołuje ciche zrywanie sesji TCP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed migracją ze statycznego vPC `ext-svi` na dynamiczny BGP `sub-interface` utrzymuj zapasową trasę statyczną (`pref: 200`) obok BGP (`AD 20`) — wyłączenie BGP natychmiast przywróci ruch przez sprawdzony VIP `10.10.250.10`.'
        }
      ],
      cliTitles: [
        'Inspekcja SVI L3Out zapory, adresów Side A/B oraz śledzenia Next-Hop na APIC (Simulated evidence)',
        'Weryfikacja ARP VIP zapory, stanu vPC oraz symetrii ścieżki powrotnej na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `l3extRsPathL3OutAtt` potwierdza `ext-svi` (`vlan-3905`) na `vpc-BL-115-116` z `Side A` (`10.10.250.2/28`) i `Side B` (`10.10.250.3/28`) kierującymi do `10.10.250.10`. Na `ALPHA-BL-105` ARP dla `10.10.250.10` wskazuje `0050.56fa.0110`, `show vpc brief` ma stan `up`, a `0.0.0.0/0` kieruje na `10.10.250.10`.',
      comparisonTable: {
        title: 'Porównanie wzorców połączenia zapory z ACI L3Out',
        headers: ['Wzorzec', 'Typ interfejsu', 'Protokół / Detekcja', 'Ryzyko asymetrii', 'Kiedy wybierać'],
        rows: [
          ['vPC `ext-svi` do HA VIP', '`ext-svi` (`vlan-3905`)', 'Statyka + IP SLA (`BFD` z uwagami)', 'Niskie (jeden VIP `10.10.250.10`)', 'Klaster Active/Standby za vPC'],
          ['Niezależne łącza trasowane', '`sub-interface` / `l3-port`', 'eBGP + BFD (`150 ms`)', 'Średnie bez strojenia `LP`', 'Trasowane zapory wspierające BGP/BFD'],
          ['Dual-VRF Sandwich', '`sub-int` lub `ext-svi` x2 VRF', 'Statyka/eBGP na każdym VRF', 'Minimalne (brak możliwości obejścia)', 'Ścisła izolacja Untrust / DMZ / Prod']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wychodzący TCP SYN z EPG-WEB dociera do Internetu przez FW-ALPHA-HA, lecz powrotny SYN-ACK ginie po failoverze HA zapory',
          causes: [
            'Tablica ARP na `Node 115` lub `Node 116` w `vlan-3905` zachowała nieaktualny MAC jednostki zapasowej z powodu wycięcia GARP.',
            'Sonda IP SLA sprawdzała fizyczny IP członka klastra zamiast aktywnego VIP `10.10.250.10`.'
          ],
          resolution: [
            'Porównaj `show ip arp 10.10.250.10 vrf TEN-PRODUCTION:VRF-PROD` na obu Border Leaf z aktywnym MAC `00:50:56:fa:01:10`.',
            'Zezwól na rozgłoszeniowy ARP/GARP w storm-control na `IPG-L3OUT-WAN`.'
          ]
        },
        {
          symptom: 'Połączenia TCP zrywają się losowo przy podpięciu FW-ALPHA-HA dwoma osobnymi sub-interface do Node 115 i Node 116',
          causes: [
            'ECMP rozdziela wychodzące sesje między `Node 115` i `Node 116`, a jednostki zapory nie mają natychmiastowej synchronizacji stanu sesji.',
            'Oba Border Leafy rozgłaszają `10.101.1.0/24` z identycznym `MED`/AS-Path przy rozbieżnych preferencjach ruchu.'
          ],
          resolution: [
            'Ustaw preferencję (`LP 200` vs `100` oraz `AS-Path Prepend`/`MED`), aby cały ruch szedł przez `Node 115` z rezerwą na `Node 116`.',
            'Alternatywnie terminuj `FW-ALPHA-HA` na wspólnym VIP HA (`10.10.250.10`) przez vPC `ext-svi`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIE można wdrożyć trasowanego `sub-interface` na vPC między `ALPHA-BL-105/106` a `FW-ALPHA-HA`?',
          a: 'B1-B2: vPC to wieloobudowowe łącze warstwy 2, podczas gdy trasowany podinterfejs jest powiązany z pojedynczym przełącznikiem leaf; dla vPC L3Out ACI wymaga `ext-svi`. Szczegóły Senior: Na vPC `ALPHA-BL-105/106` działają jak jeden przełącznik L2, więc terminacja L3 odbywa się przez VLAN SVI (`ext-svi`) z osobnymi IP Side A (`10.10.250.2`) i Side B (`10.10.250.3`). Próba przypisania `sub-interface` do vPC zostaje odrzucona przez APIC. Dopytanie: A gdy zapora jest podpięta do osobnych portów bez vPC? Wtedy `sub-interface` (`vlan-3905`) działa czysto i z obsługą BFD.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób architektura Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`) eliminuje obejście zapory i asymetrię?',
          a: 'B1-B2: Rozdzielenie łączy zewnętrznych do `VRF-UNTRUST`, a serwerów do `VRF-PROD` uniemożliwia routing między nimi wewnątrz ACI z pominięciem zapory. Szczegóły Senior: W jednym VRF błąd `export-rtctrl` lub kontraktu może przepuścić ruch bezpośrednio między dwoma L3Out. Podział na dwa VRF tworzy twardą granicę w RIB — jedyna ścieżka L3 przechodzi przez interfejsy `FW-ALPHA-HA`. Dopytanie: Jaki jest koszt Dual-VRF Sandwich? Podwójne L3Out i podinterfejsy/SVI na `Node 115/116`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jakie zastrzeżenia wydaniowe trzeba sprawdzić przed uruchomieniem OSPF, eBGP lub BFD na vPC `ext-svi` do `FW-ALPHA-HA`?',
          a: 'B1-B2: Należy zweryfikować macierz wsparcia danej wersji APIC, bo BFD na vPC `ext-svi` podlega ograniczeniom sprzętowym/wydaniowym, a routing dynamiczny na vPC SVI grozi tranzytem przez peer-link. Szczegóły Senior: W wielu wydaniach ACI BFD na vPC `ext-svi` jest nieobsługiwane lub ograniczone, a OSPF/BGP wymagają ścisłej zgodności topologicznej bez tranzytu po peer-link. Dla routingu dynamicznego z BFD wybieraj nie-vPC `sub-interface`; na vPC `ext-svi` do VIP stosuj statykę z IP SLA. Dopytanie: Jak działa IP SLA na vPC `ext-svi`? Każdy Border Leaf osobno odpytuje `10.10.250.10` ze swojego IP Side A/B.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj routing przez L3Out do `FW-ALPHA-HA` z przekierowaniem ruchu przez ACI Service Graph z PBR.',
          a: 'B1-B2: L3Out umieszcza `FW-ALPHA-HA` w tablicy routingu na brzegu dla ruchu północ-południe, natomiast Service Graph PBR zachowuje Anycast Gateway wewnątrz ACI i selektywnie kieruje wybrane przepływy wschód-zachód. Szczegóły Senior: L3Out jest prostszy dla inspekcji brzegowej z przejrzystym `show ip route`, zaś w ruchu wschód-zachód między `EPG-WEB` a `EPG-APP` PBR pozwala uniknąć dzielenia VRF i utraty rozproszonej bramy. Dopytanie: Czy L3Out i PBR mogą współistnieć na jednym `FW-ALPHA-HA`? Tak, na osobnych sieciach VLAN (`vlan-3905` i `vlan-3910`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Integracja stanowej zapory przez vPC `ext-svi` bez asymetrycznych dropów',
        objectives: [
          'Zweryfikować powiązanie `ext-svi` (`vlan-3905`) z vPC oraz adresację Side A/B do `FW-ALPHA-HA` (`10.10.250.10`).',
          'Potwierdzić aktualizację MAC w `show ip arp` i symetrię tras na `ALPHA-BL-105/106`.'
        ],
        steps: [
          'Zbadaj `l3extRsPathL3OutAtt`, `l3extMember` i `ipNexthopP` dla `L3OUT-FW-INET` przez `moquery`.',
          'Sprawdź `show ip arp 10.10.250.10` oraz `show vpc brief` na `Node 115` i `Node 116` (`0050.56fa.0110`).',
          'Prześledź wychodzący `0.0.0.0/0` i powrotny `10.101.1.0/24`, potwierdzając brak asymetrii.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. aci5d3-l3out-blueprints-01-to-05-wan-edge
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-blueprints-01-to-05-wan-edge',
    {
      title: 'ACI L3Out Blueprints #01–#05: одиночний роутер, подвійні Border Leaf HA, резервований BGP WAN-RTR-01/02, OSPF Core і Firewall Routed L3Out',
      designBrief:
        'Розгорніть продакшн-шаблони ACI L3Out Blueprints #01–#05 для периметра EuroForge DC-ALPHA: одиночний роутер, подвійні Border Leaf ECMP HA, 4-сесійний eBGP до WAN-RTR-01/02, OSPF NSSA ядро та маршрутизований FW-ALPHA-HA.',
      overview:
        'Стандартизація шаблонів L3Out усуває конфлікти інкапсуляції, асиметрію фаєрволів і пропущені Spine Route Reflector. **ACI L3Out Blueprint #01–#05** описують пʼять базових периметрових моделей у `DC-ALPHA` (`Pod 1`): **ACI L3Out Blueprint #01** (одиночний зовнішній маршрутизатор для лабораторії/філії), **ACI L3Out Blueprint #02** (подвійні Border Leaf HA `ALPHA-BL-105/106`), **ACI L3Out Blueprint #03** (резервований BGP до `WAN-RTR-01/02` в `AS 65500`), **ACI L3Out Blueprint #04** (звʼязність із ядром OSPF через `p2p` NSSA/Regular) та **ACI L3Out Blueprint #05** (Firewall Routed L3Out до `FW-ALPHA-HA`).',
      keyConcepts: [
        {
          term: 'ACI L3Out Blueprint #01: Одиночний зовнішній маршрутизатор (лабораторний/філійний рівень)',
          detail: 'Підключає один Border Leaf (`ALPHA-BL-105` `Eth1/47`, `sub-interface` `vlan-3901`) до одного маршрутизатора (`WAN-RTR-01`) через статику або одиночний eBGP. Мінімальна складність для стенду — але має єдину точку відмови (SPOF).'
        },
        {
          term: 'ACI L3Out Blueprint #02: Подвійні Border Leaf HA (Active-Active ECMP)',
          detail: 'Розподіляє аплінки по `ALPHA-BL-105` (`Node 115`) та `ALPHA-BL-106` (`Node 116`) через незалежні не-vPC `sub-interface`/`l3-port`, унікальні `rtrId` і Spine MP-BGP RR (`ALPHA-SPINE-101/102`), забезпечуючи ECMP на compute-листах.'
        },
        {
          term: 'ACI L3Out Blueprint #03: Резервований BGP до WAN-RTR-01/02 (повна/перехресна сітка)',
          detail: 'Зʼєднує `ALPHA-BL-105/106` (`AS 65100`) із `WAN-RTR-01/02` (`AS 65500`) через парний або 4-сесійний повний граф `sub-interface` (`vlan-3901/3902`), BFD (`50 ms x 3`), `bgpPeerPfxPol` (`5000`) та `fvRsBDToOut` на `BD-WEB-101`/`BD-ERP-104`.'
        },
        {
          term: 'ACI L3Out Blueprint #04 і #05: OSPF Core та Firewall Routed L3Out',
          detail: '**ACI L3Out Blueprint #04** зʼєднує `Node 115/116` із ядром Catalyst 9500 по `p2p` `sub-interface` в Area `0.0.0.10` (`Regular`/`NSSA`). **ACI L3Out Blueprint #05** підключає `FW-ALPHA-HA` (`10.10.250.10` VIP) через `ext-svi` vPC (`vlan-3905`) + IP SLA або пріоритизовані `sub-interface`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Матриця та топологія ACI L3Out Blueprints #01–#05',
          detail:
            'Шаблони EuroForge `DC-ALPHA` `#01`–`#05` (`Node 115/116`):\n```\n#01 Single Router   : [BL-105 Eth1/47.3901] -------- eBGP/Static --------> [WAN-RTR-01] (SPOF)\n#02 Dual BL HA      : [BL-105] + [BL-106] <-- MP-BGP Spine ECMP --> [Compute Leaf 111..114]\n#03 Redundant BGP   : [BL-105/106 (AS 65100)] <= 2x/4x eBGP + BFD => [WAN-RTR-01/02 (AS 65500)]\n#04 OSPF Core       : [BL-105/106] <== p2p NSSA/Regular Area 0.0.0.10 ==> [Core Cat9500]\n#05 Firewall Routed : [BL-105/106] == vPC ext-svi (.2/.3) + IP SLA ==> [FW-ALPHA-HA VIP .10]\n```'
        },
        {
          title: 'Єдина дисципліна контрактів та привʼязки BD у Blueprints #01–#05',
          detail: 'У всіх пʼяти шаблонах `BD-WEB-101` (`10.101.1.1/24`) та `BD-ERP-104` (`10.104.1.1/24`) потребують `public` + `fvRsBDToOut`, тоді як `BD-APP-102` і `BD-DB-103` лишаються `private`, а безпека керується окремо через `EXTEPG-CORP-WAN` (`172.16.0.0/12`) + `CON-WAN-TO-WEB`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: виділіть `VP-L3OUT-STATIC` (`3901-3910`) під `L3DOM-WAN-BGP`, перевірте активність `Spine RR` і режим HA `FW-ALPHA-HA` до вибору Blueprint `#05`. Операційний ризик: розгортання Blueprint `#01` у продакшні або спроба використати vPC `sub-interface` у `#03`/`#04` створює єдину точку відмови чи помилки розгортання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: розгортайте кожен новий шаблон (`#02`–`#05`) під окремим імʼям `l3extOut` на вільних субінтерфейсах (`vlan-3908/3909`) до перенесення `fvRsBDToOut` зі старого L3Out. У разі збою відʼєднайте `fvRsBDToOut` і вимкніть інтерфейси нового L3Out.'
        }
      ],
      cliTitles: [
        'Аудит профілів L3Out, Node ID та інкапсуляції інтерфейсів для Blueprint #01–#05 на APIC (Simulated evidence)',
        'Перевірка резервованого BGP + BFD (Blueprint #03) та ARP VIP фаєрвола (Blueprint #05) на ALPHA-BL-105/106 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `L3OUT-WAN-BGP` (`Blueprint #03`, `vlan-3901/3902`), `L3OUT-CORE-OSPF` (`Blueprint #04`, `vlan-3903`) та `L3OUT-FW-INET` (`Blueprint #05`, `ext-svi` `vlan-3905`). На `ALPHA-BL-105` сесії eBGP до `WAN-RTR-01/02` у стані `Established` із `BFD Up`, OSPF у `FULL`, а VIP `10.10.250.10` має чистий ARP.',
      comparisonTable: {
        title: 'Матриця вибору шаблонів ACI L3Out Blueprints #01–#05',
        headers: ['Шаблон', 'Border Leaf', 'Тип інтерфейсу', 'Протокол / Моніторинг', 'Головна перевага'],
        rows: [
          ['ACI L3Out Blueprint #01: Single External Router', 'Лише `ALPHA-BL-105`', '`sub-interface` / `l3-port`', 'Статика або 1x eBGP', 'Простота для стендів/філій (без HA)'],
          ['ACI L3Out Blueprint #02: Dual Border Leaves HA', '`ALPHA-BL-105` + `106`', '`sub-interface` / `l3-port`', 'eBGP/OSPF + Spine MP-BGP', 'Усуває SPOF одного Border Leaf'],
          ['ACI L3Out Blueprint #03: Redundant BGP `WAN-RTR-01/02`', '`ALPHA-BL-105` + `106`', '`sub-interface` (`vlan-3901/3902`)', 'eBGP (`65100`<->`65500`) + BFD', 'Корпоративний стандарт WAN'],
          ['ACI L3Out Blueprint #04: OSPF Core Connectivity', '`ALPHA-BL-105` + `106`', '`sub-interface` (`p2p`)', 'OSPF `Regular`/`NSSA` + BFD', 'Динамічна інтеграція з ядром Catalyst'],
          ['ACI L3Out Blueprint #05: Firewall Routed L3Out', '`ALPHA-BL-105` + `106`', '`ext-svi` vPC (або зміщений `sub-int`)', 'Статика + IP SLA (або eBGP з `LP`)', 'Симетрична інспекція на периметрі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У ACI L3Out Blueprint #03 обидва Node 115 і Node 116 піряться з WAN-RTR-01/02, але втрата Node 115 спричиняє 90+ секунд часткової втрати трафіку',
          causes: [
            'На `bgpPeerP` вимкнено BFD або на `l3extLIfP` відсутня `bfdIfPol`, через що спрацьовує 180s BGP hold-timer.',
            'Лише один із двох Border Leaf експортує `BD-WEB-101`.'
          ],
          resolution: [
            'Привʼяжіть `bfdIfPol` (`50 ms x 3`) і перевірте `show bfd neighbors` на всіх сесіях eBGP.',
            'Перевірте `advertised-routes` до `WAN-RTR-01` і `WAN-RTR-02` з обох Border Leaf.'
          ]
        },
        {
          symptom: 'У ACI L3Out Blueprint #02 трафік працює із серверів у стійці Node 115, але падає з compute leaf Node 111',
          causes: [
            'Не налаштовано або не працює фабричний **Spine MP-BGP Route Reflector** (`bgpRRNodePEp`).',
            'Зовнішні маршрути є в VRF RIB на `Node 115`, але `Node 111` не отримує їх через VPNv4.'
          ],
          resolution: [
            'Виконайте `show bgp l2vpn evpn summary` / `show bgp vpnv4 unicast vrf TEN-PRODUCTION:VRF-PROD` на `Node 111` та перевірте стан `Established` до `ALPHA-SPINE-101/102`.',
            'Перевірте `moquery -c bgpRRNodePEp` на `APIC-ALPHA-01` і збіг фабричного BGP AS `65100`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У ACI L3Out Blueprint #03 (резервований BGP до WAN-RTR-01/02) яка перевага 4-сесійного повного графа eBGP над 2-сесійним парним?',
          a: 'B1-B2: Чотирисесійний eBGP (кожен Border Leaf із кожним WAN-роутером) переживає одночасну відмову `ALPHA-BL-105` І `WAN-RTR-02`, тоді як парне підключення втратить звʼязність. Деталі Senior: За 2-сесійної схеми (`Node 115`<->`RTR-01`, `Node 116`<->`RTR-02`) одночасна втрата лівої ноги на ACI і правої на WAN розриває край без транзиту між WAN-роутерами. Додавання двох діагональних `sub-interface` VLAN (`vlan-3901/3902`) дає повну сітку з 4 сесій. Уточнення: Чи ускладнює 4-сесійний eBGP ECMP? Ні, compute-листи бачать два TEP Border Leaf, а кожен Border Leaf — двох сусідів WAN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому ACI L3Out Blueprint #04 рекомендує Point-to-Point (`p2p`) `sub-interface` замість Broadcast `ext-svi` vPC для OSPF ядра?',
          a: 'B1-B2: Лінки `p2p` пропускають вибори DR/BDR, стабільно підтримують BFD і виключають асиметричний транзит через vPC peer-link. Деталі Senior: На vPC `ext-svi` обидва Border Leaf ділять один широкомовний VLAN із затримками DR (`40 s`) та обмеженнями BFD у релізах APIC. Окремі `sub-interface` з `ospfIfPol` `p2p` сходяться за мілісекунди з BFD. Уточнення: Що має збігатися на обох боках `p2p` OSPF? Area ID, Area Type (`Regular`/`NSSA`), Network Type, MTU та автентифікація.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому ACI L3Out Blueprint #05 застерігає проти ECMP на два несинхронізовані активні модулі `FW-ALPHA-HA`?',
          a: 'B1-B2: ECMP може відправити вихідний пакет на один вузол фаєрвола, а зворотний отримати на інший, що призведе до розриву TCP-сесії. Деталі Senior: На відміну від роутерів без стану, `FW-ALPHA-HA` перевіряє двосторонній TCP-стан; за відсутності повної синхронізації стану ECMP на `Node 111` спричинить дропи. Використовуйте Active/Standby VIP (`10.10.250.10`) поверх `ext-svi` vPC + IP SLA або зміщення `LP`/`AS-Prepend` на `sub-interface`. Уточнення: Як оновлюється ARP після перемикання HA? Через GARP для `00:50:56:fa:01:10`.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівник просить тимчасово запустити Blueprint #01 замість Blueprint #02 на пів року під час релізу ERP, щоб заощадити два трансивери 25G. Як аргументувати Blueprint #02/#03?',
          a: 'B1-B2: Blueprint #01 створює єдину точку відмови, через яку будь-яке оновлення прошивки APIC, перезавантаження leaf чи поломка оптики повністю ізолює фабрику від WAN. Деталі Senior: Групи обслуговування ACI (`Even`/`Odd` maintenance groups) оновлюють `Node 115` і `Node 116` по черзі, спираючись на подвійне резервування. З Blueprint #01 кожне планове оновлення безпеки перетворюється на повний даунтайм `TEN-PRODUCTION`. Уточнення: Як безпечно протестувати Blueprint #03 перед запуском? Перевести `Node 115` у `Maintenance Mode` на UAT і заміряти збіжність до `BD-WEB-101`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ACI L3Out Blueprints #03 (резервований eBGP) та #05 (vPC SVI фаєрвол)',
        objectives: [
          'Розгорнути і перевірити **ACI L3Out Blueprint #03** на `ALPHA-BL-105/106` із `BFD`.',
          'Переконатися, що **ACI L3Out Blueprint #05** (`ext-svi` vPC + IP SLA) зберігає симетрію до `FW-ALPHA-HA`.'
        ],
        steps: [
          'Виконайте `moquery` на `APIC-ALPHA-01` для перевірки обʼєктів Blueprint `#03` та `#05`.',
          'Перевірте `show bgp ipv4 unicast summary` і `show bfd neighbors` на `Node 115` і `Node 116`.',
          'Вимкніть `Node 115` `Eth1/47` і переконайтеся в субсекундному перемиканні на `Node 116` на `Node 111`.'
        ]
      }
    },
    {
      title: 'ACI L3Out Blueprints #01–#05: pojedynczy router, podwójne Border Leaf HA, redundantny BGP WAN-RTR-01/02, OSPF Core i Firewall Routed L3Out',
      designBrief:
        'Wdróż produkcyjne wzorce ACI L3Out Blueprints #01–#05 dla brzegu EuroForge DC-ALPHA: pojedynczy router, podwójne Border Leaf ECMP HA, 4-sesyjny eBGP do WAN-RTR-01/02, rdzeń OSPF NSSA oraz trasowany FW-ALPHA-HA.',
      overview:
        'Standaryzacja wzorców L3Out eliminuje konflikty enkapsulacji, asymetrię zapór i pominięte Spine Route Reflector. **ACI L3Out Blueprint #01–#05** definiują pięć podstawowych modeli brzegowych w `DC-ALPHA` (`Pod 1`): **ACI L3Out Blueprint #01** (pojedynczy router zewnętrzny dla labu/oddziału), **ACI L3Out Blueprint #02** (podwójne Border Leaf HA `ALPHA-BL-105/106`), **ACI L3Out Blueprint #03** (redundantny BGP do `WAN-RTR-01/02` w `AS 65500`), **ACI L3Out Blueprint #04** (łączność z rdzeniem OSPF przez `p2p` NSSA/Regular) oraz **ACI L3Out Blueprint #05** (Firewall Routed L3Out do `FW-ALPHA-HA`).',
      keyConcepts: [
        {
          term: 'ACI L3Out Blueprint #01: Pojedynczy router zewnętrzny (baza lab/oddział)',
          detail: 'Łączy pojedynczy Border Leaf (`ALPHA-BL-105` `Eth1/47`, `sub-interface` `vlan-3901`) z jednym routerem (`WAN-RTR-01`) przez trasy statyczne lub pojedynczą sesję eBGP. Niska złożoność dla testów, ale obarczona pojedynczym punktem awarii (SPOF).'
        },
        {
          term: 'ACI L3Out Blueprint #02: Podwójne Border Leaf HA (Active-Active ECMP)',
          detail: 'Rozkłada uplinki na `ALPHA-BL-105` (`Node 115`) i `ALPHA-BL-106` (`Node 116`) przez niezależne łącza non-vPC `sub-interface`/`l3-port`, unikalne `rtrId` i Spine MP-BGP RR (`ALPHA-SPINE-101/102`), zapewniając ECMP na leafach obliczeniowych.'
        },
        {
          term: 'ACI L3Out Blueprint #03: Redundantny BGP do WAN-RTR-01/02 (pełna/krzyżowa siatka)',
          detail: 'Łączy `ALPHA-BL-105/106` (`AS 65100`) z `WAN-RTR-01/02` (`AS 65500`) w układzie parzystym lub 4-sesyjnym `sub-interface` (`vlan-3901/3902`), z BFD (`50 ms x 3`), `bgpPeerPfxPol` (`5000`) i `fvRsBDToOut` na `BD-WEB-101`/`BD-ERP-104`.'
        },
        {
          term: 'ACI L3Out Blueprint #04 i #05: OSPF Core oraz Firewall Routed L3Out',
          detail: '**ACI L3Out Blueprint #04** łączy `Node 115/116` z rdzeniem Catalyst 9500 po `p2p` `sub-interface` w obszarze `0.0.0.10` (`Regular`/`NSSA`). **ACI L3Out Blueprint #05** integruje `FW-ALPHA-HA` (`10.10.250.10` VIP) przez `ext-svi` vPC (`vlan-3905`) + IP SLA lub faworyzowane `sub-interface`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Macierz i topologia ACI L3Out Blueprints #01–#05',
          detail:
            'Wzorce EuroForge `DC-ALPHA` `#01`–`#05` (`Node 115/116`):\n```\n#01 Single Router   : [BL-105 Eth1/47.3901] -------- eBGP/Static --------> [WAN-RTR-01] (SPOF)\n#02 Dual BL HA      : [BL-105] + [BL-106] <-- MP-BGP Spine ECMP --> [Compute Leaf 111..114]\n#03 Redundant BGP   : [BL-105/106 (AS 65100)] <= 2x/4x eBGP + BFD => [WAN-RTR-01/02 (AS 65500)]\n#04 OSPF Core       : [BL-105/106] <== p2p NSSA/Regular Area 0.0.0.10 ==> [Core Cat9500]\n#05 Firewall Routed : [BL-105/106] == vPC ext-svi (.2/.3) + IP SLA ==> [FW-ALPHA-HA VIP .10]\n```'
        },
        {
          title: 'Jednolita dyscyplina kontraktów i powiązań BD w Blueprints #01–#05',
          detail: 'We wszystkich pięciu wzorcach `BD-WEB-101` (`10.101.1.1/24`) i `BD-ERP-104` (`10.104.1.1/24`) wymagają `public` + `fvRsBDToOut`, podczas gdy `BD-APP-102` i `BD-DB-103` pozostają `private`, a bezpieczeństwo jest sterowane oddzielnie przez `EXTEPG-CORP-WAN` (`172.16.0.0/12`) + `CON-WAN-TO-WEB`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przypisz `VP-L3OUT-STATIC` (`3901-3910`) wyłącznie do `L3DOM-WAN-BGP`, zweryfikuj aktywność `Spine RR` i tryb HA `FW-ALPHA-HA` przed wyborem Blueprint `#05`. Ryzyko operacyjne: wdrożenie Blueprint `#01` w produkcji lub próba użycia vPC `sub-interface` w `#03`/`#04` tworzy SPOF lub błędy wdrożenia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: każdy nowy wzorzec (`#02`–`#05`) buduj pod osobną nazwą `l3extOut` na wolnych podinterfejsach (`vlan-3908/3909`) przed przepięciem `fvRsBDToOut` ze starego L3Out. W razie błędu odłącz `fvRsBDToOut` i wyłącz interfejsy nowego L3Out.'
        }
      ],
      cliTitles: [
        'Audyt profili L3Out, Node ID i enkapsulacji interfejsów dla Blueprint #01–#05 na APIC (Simulated evidence)',
        'Weryfikacja redundantnego BGP + BFD (Blueprint #03) oraz ARP VIP zapory (Blueprint #05) na ALPHA-BL-105/106 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `L3OUT-WAN-BGP` (`Blueprint #03`, `vlan-3901/3902`), `L3OUT-CORE-OSPF` (`Blueprint #04`, `vlan-3903`) i `L3OUT-FW-INET` (`Blueprint #05`, `ext-svi` `vlan-3905`). Na `ALPHA-BL-105` sesje eBGP z `WAN-RTR-01/02` są `Established` z `BFD Up`, OSPF w `FULL`, a VIP `10.10.250.10` ma czyste ARP.',
      comparisonTable: {
        title: 'Macierz wyboru wzorców ACI L3Out Blueprints #01–#05',
        headers: ['Wzorzec', 'Border Leaf', 'Typ interfejsu', 'Protokół / Detekcja', 'Główna zaleta'],
        rows: [
          ['ACI L3Out Blueprint #01: Single External Router', 'Tylko `ALPHA-BL-105`', '`sub-interface` / `l3-port`', 'Statyka lub 1x eBGP', 'Prostota dla labu/oddziału (brak HA)'],
          ['ACI L3Out Blueprint #02: Dual Border Leaves HA', '`ALPHA-BL-105` + `106`', '`sub-interface` / `l3-port`', 'eBGP/OSPF + Spine MP-BGP', 'Eliminuje SPOF jednego Border Leaf'],
          ['ACI L3Out Blueprint #03: Redundant BGP `WAN-RTR-01/02`', '`ALPHA-BL-105` + `106`', '`sub-interface` (`vlan-3901/3902`)', 'eBGP (`65100`<->`65500`) + BFD', 'Korporacyjny standard brzegowy WAN'],
          ['ACI L3Out Blueprint #04: OSPF Core Connectivity', '`ALPHA-BL-105` + `106`', '`sub-interface` (`p2p`)', 'OSPF `Regular`/`NSSA` + BFD', 'Dynamiczna integracja z rdzeniem Catalyst'],
          ['ACI L3Out Blueprint #05: Firewall Routed L3Out', '`ALPHA-BL-105` + `106`', '`ext-svi` vPC (lub strojony `sub-int`)', 'Statyka + IP SLA (lub eBGP z `LP`)', 'Symetryczna inspekcja na zaporze']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W ACI L3Out Blueprint #03 oba Node 115 i Node 116 mają sesje z WAN-RTR-01/02, ale utrata Node 115 powoduje ponad 90 sekund częściowej utraty ruchu',
          causes: [
            'Na `bgpPeerP` wyłączono BFD lub brakuje `bfdIfPol` na `l3extLIfP`, co wymusza 180-sekundowy hold-timer BGP.',
            'Tylko jeden z dwóch Border Leafów eksportuje `BD-WEB-101`.'
          ],
          resolution: [
            'Podłącz `bfdIfPol` (`50 ms x 3`) i potwierdź `show bfd neighbors` na wszystkich sesjach eBGP.',
            'Zweryfikuj `advertised-routes` do `WAN-RTR-01` i `WAN-RTR-02` z obu Border Leafów.'
          ]
        },
        {
          symptom: 'W ACI L3Out Blueprint #02 ruch działa z serwerów w szafie Node 115, ale zawodzi z compute leaf Node 111',
          causes: [
            'Brak lub awaria fabrycznego **Spine MP-BGP Route Reflector** (`bgpRRNodePEp`).',
            'Trasy zewnętrzne są obecne w VRF RIB na `Node 115`, lecz `Node 111` nie uczy się ich przez VPNv4.'
          ],
          resolution: [
            'Uruchom `show bgp l2vpn evpn summary` / `show bgp vpnv4 unicast vrf TEN-PRODUCTION:VRF-PROD` na `Node 111` i sprawdź stan `Established` z `ALPHA-SPINE-101/102`.',
            'Sprawdź `moquery -c bgpRRNodePEp` na `APIC-ALPHA-01` oraz zgodność fabrycznego AS `65100`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W ACI L3Out Blueprint #03 (redundantny BGP do WAN-RTR-01/02) jaka jest przewaga 4-sesyjnej pełnej siatki eBGP nad 2-sesyjnym układem parzystym?',
          a: 'B1-B2: Czterosesyjny eBGP (każdy Border Leaf z oboma routerami WAN) przetrwa jednoczesną awarię `ALPHA-BL-105` ORAZ `WAN-RTR-02`, podczas gdy układ parzysty utraci łączność. Szczegóły Senior: Przy 2 sesjach (`Node 115`<->`RTR-01`, `Node 116`<->`RTR-02`) jednoczesna awaria przeciwległych stron odcina brzeg bez tranzytu między routerami WAN. Dwa skośne tagi `sub-interface` (`vlan-3901/3902`) tworzą pełną siatkę 4 sesji. Dopytanie: Czy 4-sesyjny eBGP komplikuje ECMP? Nie, leafy obliczeniowe widzą dwa TEP Border Leaf, a każdy Border Leaf dwóch sąsiadów WAN.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego ACI L3Out Blueprint #04 zaleca Point-to-Point (`p2p`) `sub-interface` zamiast Broadcast `ext-svi` vPC dla rdzenia OSPF?',
          a: 'B1-B2: Łącza `p2p` pomijają elekcję DR/BDR, czysto wspierają BFD i eliminują asymetryczny tranzyt po vPC peer-link. Szczegóły Senior: Na vPC `ext-svi` oba Border Leafy dzielą wspólny VLAN z opóźnieniami DR (`40 s`) i zastrzeżeniami BFD w wydaniach APIC. Niezależne `sub-interface` z `ospfIfPol` `p2p` zbiegają w ułamku sekundy z BFD. Dopytanie: Co musi być zgodne po obu stronach `p2p` OSPF? Area ID, Area Type (`Regular`/`NSSA`), Network Type, MTU i uwierzytelnianie.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego ACI L3Out Blueprint #05 ostrzega przed ECMP na dwie niesynchronizowane aktywne jednostki `FW-ALPHA-HA`?',
          a: 'B1-B2: ECMP może wysłać pakiet wychodzący na jedną jednostkę zapory, a odpowiedź odebrać na drugiej, zrywając sesję TCP. Szczegóły Senior: W przeciwieństwie do bezstanowych routerów, `FW-ALPHA-HA` kontroluje stan TCP w obie strony; bez natychmiastowej synchronizacji stanu ECMP na `Node 111` powoduje dropy. Stosuj Active/Standby VIP (`10.10.250.10`) na `ext-svi` vPC + IP SLA albo strojenie `LP`/`AS-Prepend` na `sub-interface`. Dopytanie: Jak odświeża się ARP po przełączeniu HA? Przez GARP dla `00:50:56:fa:01:10`.',
          difficulty: 'Senior'
        },
        {
          q: 'Menedżer prosi o tymczasowe wdrożenie Blueprint #01 zamiast Blueprint #02 na pół roku przy starcie ERP, by zaoszczędzić dwa transceivery 25G. Jak obronisz Blueprint #02/#03?',
          a: 'B1-B2: Blueprint #01 tworzy pojedynczy punkt awarii, przez który każda aktualizacja APIC, restart leafa czy usterka optyki całkowicie odetnie fabrykę od WAN. Szczegóły Senior: Grupy utrzymaniowe ACI (`Even`/`Odd`) aktualizują `Node 115` i `Node 116` naprzemiennie przy założeniu podwójnej redundancji. Z Blueprint #01 każde okno serwisowe staje się pełną przerwą `TEN-PRODUCTION`. Dopytanie: Jak bezpiecznie przetestować failover Blueprint #03 przed startem? Przełączyć `Node 115` w `Maintenance Mode` na UAT i zmierzyć zbieżność do `BD-WEB-101`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja ACI L3Out Blueprints #03 (redundantny eBGP) i #05 (zapora vPC SVI)',
        objectives: [
          'Wdrożyć i zbadać **ACI L3Out Blueprint #03** na `ALPHA-BL-105/106` z `BFD`.',
          'Potwierdzić, że **ACI L3Out Blueprint #05** (`ext-svi` vPC + IP SLA) utrzymuje symetrię do `FW-ALPHA-HA`.'
        ],
        steps: [
          'Uruchom `moquery` na `APIC-ALPHA-01`, aby sprawdzić obiekty Blueprint `#03` i `#05`.',
          'Zweryfikuj `show bgp ipv4 unicast summary` i `show bfd neighbors` na `Node 115` i `Node 116`.',
          'Wyłącz `Node 115` `Eth1/47` i potwierdź subsekundowe przełączenie na `Node 116` na `Node 111`.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. aci5d3-l3out-blueprints-06-to-10-enterprise
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-blueprints-06-to-10-enterprise',
    {
      title: 'ACI L3Out Blueprints #06–#10: Internet Default + Fallback, Corporate WAN (172.16.0.0/12), Shared Services (TEN-SHARED), Multi-Tenant VRF-Aware і міграція DC',
      designBrief:
        'Реалізуйте корпоративні шаблони ACI L3Out Blueprints #06–#10: обмежений 0.0.0.0/0 Інтернет + резерв, Corporate WAN 172.16.0.0/12, Shared Services у TEN-SHARED, Multi-Tenant sub-interface L3Out і малоперервну міграцію ЦОД.',
      overview:
        'Корпоративні архітектури потребують стандартних логічних накладень та безпечної міграції. **ACI L3Out Blueprint #06–#10** охоплюють пʼять продакшн-сценаріїв EuroForge: **ACI L3Out Blueprint #06** (Internet Default Route `0.0.0.0/0` + Fallback), **ACI L3Out Blueprint #07** (Corporate WAN `172.16.0.0/12` через `L3OUT-WAN-BGP`), **ACI L3Out Blueprint #08** (Shared Services L3Out у `TEN-SHARED`), **ACI L3Out Blueprint #09** (Multi-Tenant VRF-Aware L3Out поверх `sub-interface` VLAN) та **ACI L3Out Blueprint #10** (Zero-Downtime / малоперервна міграція ЦОД в ACI L3Out — без фальшивих обіцянок буквального нульового простою, досягаючи субсекундного перемикання без повної зупинки сервісів).',
      keyConcepts: [
        {
          term: 'ACI L3Out Blueprint #06 і #07: Internet Default + Fallback та Corporate WAN (`172.16.0.0/12`)',
          detail: '**ACI L3Out Blueprint #06** імпортує `0.0.0.0/0` із `L3OUT-FW-INET` (`import-rtctrl` БЕЗ `aggregate-import`) з пріоритетом `LP 200` на `Node 115` і резервом `LP 100` на `Node 116`, ніколи не оголошуючи `0.0.0.0/0` у WAN. **ACI L3Out Blueprint #07** піднімає `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN` `172.16.0.0/12`), `CON-WAN-TO-WEB` (`TCP/443`) і експортує лише `BD-WEB-101` та `BD-ERP-104`.'
        },
        {
          term: 'ACI L3Out Blueprint #08: Shared Services L3Out (`TEN-SHARED`)',
          detail: '**ACI L3Out Blueprint #08** централізує зовнішній доступ у `TEN-SHARED` / `VRF-SHARED` разом із `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `public + shared`), використовуючи `shared-rtctrl` + `shared-security` і `global`-контракти через `vzCPIf`.'
        },
        {
          term: 'ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out (транк субінтерфейсів)',
          detail: '**ACI L3Out Blueprint #09** мультиплексує ізольовані VRF різних тенантів на одному фізичному порту `100G` (`Eth1/47-48`) за допомогою окремих `l3extOut` — `TEN-PRODUCTION` (`vlan-3901`) та `TEN-DEVELOPMENT` (`vlan-3902`) із `VP-L3OUT-STATIC`.'
        },
        {
          term: 'ACI L3Out Blueprint #10: Zero-Downtime (малоперервна) міграція ЦОД в ACI L3Out',
          detail: '**ACI L3Out Blueprint #10** переносить робочі навантаження зі старого Catalyst/Nexus поетапно (мінімізуючи вікно збіжності, а не обіцяючи неможливий буквальний нульовий простій): (1) підготовка `L3OUT-WAN-BGP`, (2) тимчасове розтягнення L2 (`unicastRoute: off`), (3) перенос серверів, (4) одночасне вимкнення старого HSRP і ввімкнення `BD-WEB-101` `unicastRoute: on` + `fvRsBDToOut`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Корпоративна карта архітектури ACI L3Out Blueprints #06–#10',
          detail:
            'Корпоративні шаблони `#06`–`#10`:\n```\n#06 Internet Default + Fallback : L3OUT-FW-INET imports 0.0.0.0/0 (LP 200 BL-105 / LP 100 BL-106; no WAN leak)\n#07 Corporate WAN (172.16/12)   : L3OUT-WAN-BGP -> EXTEPG-CORP-WAN (172.16.0.0/12) -> CON-WAN-TO-WEB (443)\n#08 Shared Services (TEN-SHARED): VRF-SHARED L3Out + shared-rtctrl/shared-security -> VRF-PROD / VRF-DEV\n#09 Multi-Tenant VRF-Aware      : Eth1/47.3901 (VRF-PROD) + Eth1/47.3902 (VRF-DEV) on shared 100G port\n#10 Migration Swing             : Stage L2 Trunk (unicastRoute=off) -> Move Hosts -> Enable GW + fvRsBDToOut\n```'
        },
        {
          title: 'Послідовність перемикання у Blueprint #10: уникнення подвійного шлюзу',
          detail: 'Під час **ACI L3Out Blueprint #10** ніколи не залишайте одночасно активними старий HSRP-шлюз Catalyst і Anycast Gateway `BD-WEB-101` через L2-транк — це спричинить ARP-шторм і асиметрію. Виконуйте перемикання атомарним REST-скриптом: `shut` на старому SVI -> `unicastRoute: yes` + `fvRsBDToOut` на `BD-WEB-101`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: у `#06` зніміть `aggregate-import`/`aggregate-export` з `0.0.0.0/0`; у `#08` перевірте відсутність перетину CIDR між VRF; у `#10` увімкніть `MCP` на тимчасовому L2-транку. Операційний ризик: передчасна активація `unicastRoute: yes` + `fvRsBDToOut` до перенесення хостів затягне WAN-трафік в ACI, поки сервери ще за старим ядром.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: у Blueprint `#10` тримайте конфігурацію старого SVI на Catalyst збереженою (просто в `shutdown`) і L2-транк підключеним під час вікна спостереження. У разі збою вимкніть `BD-WEB-101` `unicastRoute: no` / `fvRsBDToOut` і виконайте `no shutdown` на SVI Catalyst.'
        }
      ],
      cliTitles: [
        'Перевірка обʼєктів Multi-Tenant та Shared L3Out для Blueprint #07/#08/#09 на APIC (Simulated evidence)',
        'Перевірка резерву дефолту (#06), Corporate WAN (#07) і експорту міграційної підмережі (#10) на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує `Eth1/47` з `vlan-3901` (`VRF-PROD`) і `vlan-3902` (`VRF-DEV`), `TEN-SHARED` із `shared-rtctrl,shared-security` та `BD-WEB-101` із `unicastRoute: yes`. На `ALPHA-BL-105` `VRF-PROD` містить `0.0.0.0/0` і `172.16.0.0/12`, а `VRF-DEV` тримає ізольовану сесію eBGP.',
      comparisonTable: {
        title: 'Зведення корпоративних шаблонів ACI L3Out Blueprints #06–#10',
        headers: ['Шаблон', 'Область / Тенант', 'Ключовий механізм', 'Критичне застереження'],
        rows: [
          ['ACI L3Out Blueprint #06: Internet Default + Fallback', '`VRF-PROD` (`L3OUT-FW-INET`)', '`0.0.0.0/0` `import-rtctrl` + `LP 200/100`', 'Не вмикати `aggregate-export` на WAN L3Out'],
          ['ACI L3Out Blueprint #07: Corporate WAN (`172.16.0.0/12`)', '`TEN-PRODUCTION` (`L3OUT-WAN-BGP`)', '`EXTEPG-CORP-WAN` + `CON-WAN-TO-WEB`', 'Залишити `BD-APP-102` / `BD-DB-103` `private`'],
          ['ACI L3Out Blueprint #08: Shared Services L3Out', '`TEN-SHARED` (`VRF-SHARED`)', '`shared-rtctrl` + `shared-security` + `global`', 'Жодного перекриття CIDR між споживачами'],
          ['ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out', '`VRF-PROD` + `VRF-DEV`', 'Спільний `100G` + теги `sub-interface`', 'Унікальні `vlan-3901`/`3902` у `VP-L3OUT-STATIC`'],
          ['ACI L3Out Blueprint #10: Zero-Downtime DC Migration', 'Legacy Core -> `TEN-PRODUCTION`', 'L2 Stretch (`unicastRoute: off`) -> Switch', 'Не вмикати HSRP та ACI SVI одночасно']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час міграції ACI L3Out Blueprint #10 перенесені хости в BD-WEB-101 втрачають звʼязок із WAN одразу після вимкнення HSRP SVI та ввімкнення unicastRoute',
          causes: [
            '`BD-WEB-101` `10.101.1.1/24` лишився `private` або без `fvRsBDToOut` до `L3OUT-WAN-BGP`.',
            'Старі маршрутизатори ядра утримують специфічніший чи статичний маршрут до `10.101.1.0/24`.'
          ],
          resolution: [
            'Перевірте `advertised-routes` на `Node 115` щодо `10.101.1.0/24` та статус `public` + `fvRsBDToOut` на `BD-WEB-101`.',
            'Приберіть залишкові маршрути на старому ядрі.'
          ]
        },
        {
          symptom: 'У ACI L3Out Blueprint #09 додавання vlan-3902 для VRF-DEV на Eth1/47 викликає помилку поруч із VRF-PROD vlan-3901',
          causes: [
            '`vlan-3902` відсутній у `VP-L3OUT-STATIC` або перетинається з іншим пулом VLAN.',
            '`L3OUT-DEV-BGP` не посилається на `L3DOM-WAN-BGP` через `l3extRsL3DomAtt`.'
          ],
          resolution: [
            'Перевірте `VP-L3OUT-STATIC` (`3901-3910`, `static`), привʼязку `L3DOM-WAN-BGP` і `show interface ethernet 1/47.3902` на `Node 115`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У ACI L3Out Blueprint #10 чому `BD-WEB-101` повинен мати вимкнений `Unicast Routing` під час початкового L2-розтягування?',
          a: 'B1-B2: Вимкнений `Unicast Routing` не дає ACI активувати Anycast Gateway `10.101.1.1/24`, поки старий Catalyst володіє цим IP, що виключає конфлікти ARP. Деталі Senior: Поки сервери мігрують поступово, вони продовжують ходити через HSRP старого ядра; лише після перенесення всіх хостів вимикається HSRP SVI і миттєво вмикається `unicastRoute: yes` + `fvRsBDToOut` (з короткою конвергенцією `1–3 s`, без хибних заяв про абсолютний нуль втрат). Уточнення: Чи вмикати `arpFlood` під час L2-розтягування? Так, тимчасово вмикайте `arpFlood: yes` і `unkUcast: flood`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Порівняйте Blueprint #08 (Shared L3Out у `TEN-SHARED`) і Blueprint #09 (Multi-Tenant VRF-Aware L3Out на порту `100G`) для `TEN-PRODUCTION` і `TEN-DEVELOPMENT`.',
          a: 'B1-B2: Blueprint #09 зберігає повну ізоляцію таблиць маршрутизації `VRF-PROD` і `VRF-DEV` поверх тегованих `sub-interface`, а Blueprint #08 змішує маршрути у спільному VRF. Деталі Senior: Якщо `TEN-DEVELOPMENT` клонує продакшн-адресацію (`10.101.1.0/24`) або потребує окремих BGP-лімітів, Blueprint `#08` не спрацює через колізію адрес, а `#09` (`vlan-3901` проти `vlan-3902`) масштабується на одній оптиці. Уточнення: Чи можуть обидва ділити `L3DOM-WAN-BGP` і `VP-L3OUT-STATIC`? Так.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У ACI L3Out Blueprint #06 як переконатися, що резервний `0.0.0.0/0` активується лише при втраті `ALPHA-BL-105` і не витікає в Corporate WAN (Blueprint #07)?',
          a: 'B1-B2: Задайте `LP 200` на `ALPHA-BL-105` і `LP 100` на `ALPHA-BL-106` на `L3OUT-FW-INET`, імпортуйте `0.0.0.0/0` лише з `import-rtctrl` і не дозволяйте експорт `0.0.0.0/0` на `L3OUT-WAN-BGP`. Деталі Senior: Увесь трафік іде на `Node 115` до моменту відмови, коли Spine MP-BGP перемикає на `Node 116`, а `WAN-RTR-01/02` отримують виключно `BD` підмережі через `fvRsBDToOut`. Уточнення: Як це робиться на статичному фаєрволі? `pref: 1` на `Node 115` проти `pref: 10` на `Node 116` із IP SLA.',
          difficulty: 'Senior'
        },
        {
          q: 'Керівник просить гарантувати «абсолютно безперебійну міграцію з нульовою втратою пакетів» при перенесенні `BD-ERP-104` в ACI за Blueprint #10. Як коректно окреслити інженерні рамки?',
          a: 'B1-B2: Чесно пояснити, що перемикання активного шлюзу L3 і оголошення BGP між двома системами має коротке вікно збіжності (`1–3 s`), а не буквальний нуль простою. Деталі Senior: Навіть за автоматизації через REST API (`shut` Catalyst SVI + `unicastRoute: yes` + `GARP`), `WAN-RTR-01` оновлює маршрут, а хости оновлюють ARP-кеш на Anycast MAC `00:22:BD:F8:19:FF` — це вкладається у TCP-ретрансмісії (near-hitless), не вдаючись до неправдивих заяв про нульову втрату пакетів. Уточнення: Як підготуватися заздалегідь? Перевірити REST-скрипт на тестовому `BD-TEST` та заздалегідь перевірити контракти TCAM.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання Blueprint #09 (Multi-Tenant Sub-Interface L3Out) і #10 (перемикання шлюзу)',
        objectives: [
          'Розгорнути `L3OUT-DEV-BGP` (`vlan-3902`) поруч із `L3OUT-WAN-BGP` (`vlan-3901`) на `Eth1/47`.',
          'Зімітувати перемикання `Blueprint #10` (`unicastRoute: no` -> `yes` + `fvRsBDToOut`) і зафіксувати оголошення в BGP.'
        ],
        steps: [
          'Перевірте ізоляцію `Eth1/47.3901` (`VRF-PROD`) і `Eth1/47.3902` (`VRF-DEV`) через `show ip interface brief` на `Node 115`.',
          'Перемкніть `BD-WEB-101` із `unicastRoute: no` на `yes` із привʼязкою `fvRsBDToOut` -> `L3OUT-WAN-BGP`.',
          'Переконайтеся, що `10.101.1.0/24` миттєво зʼявляється в `advertised-routes` до `WAN-RTR-01` на `Node 115`.'
        ]
      }
    },
    {
      title: 'ACI L3Out Blueprints #06–#10: Internet Default + Fallback, Corporate WAN (172.16.0.0/12), Shared Services (TEN-SHARED), Multi-Tenant VRF-Aware i migracja DC',
      designBrief:
        'Wdróż korporacyjne wzorce ACI L3Out Blueprints #06–#10: ściśle ograniczony 0.0.0.0/0 Internet + zapas, Corporate WAN 172.16.0.0/12, Shared Services w TEN-SHARED, Multi-Tenant sub-interface L3Out oraz małoinwazyjną migrację DC.',
      overview:
        'Środowiska produkcyjne wymagają ustandaryzowanych nakładek logicznych i bezpiecznych ścieżek migracji. **ACI L3Out Blueprint #06–#10** obejmują pięć kluczowych wzorców w EuroForge: **ACI L3Out Blueprint #06** (Internet Default Route `0.0.0.0/0` + Fallback), **ACI L3Out Blueprint #07** (Corporate WAN `172.16.0.0/12` przez `L3OUT-WAN-BGP`), **ACI L3Out Blueprint #08** (Shared Services L3Out w `TEN-SHARED`), **ACI L3Out Blueprint #09** (Multi-Tenant VRF-Aware L3Out na `sub-interface` VLAN) oraz **ACI L3Out Blueprint #10** (Zero-Downtime / małoinwazyjna migracja DC do ACI L3Out — osiągając subsekundową konwergencję bez składania nierealistycznych obietnic dosłownego zera przestojów w warstwie fizycznej).',
      keyConcepts: [
        {
          term: 'ACI L3Out Blueprint #06 i #07: Internet Default + Fallback oraz Corporate WAN (`172.16.0.0/12`)',
          detail: '**ACI L3Out Blueprint #06** importuje `0.0.0.0/0` z `L3OUT-FW-INET` (`import-rtctrl` BEZ `aggregate-import`) z `LP 200` na `Node 115` i zapasem `LP 100` na `Node 116`, nigdy nie wypuszczając `0.0.0.0/0` do WAN. **ACI L3Out Blueprint #07** zestawia `L3OUT-WAN-BGP` (`EXTEPG-CORP-WAN` `172.16.0.0/12`), `CON-WAN-TO-WEB` (`TCP/443`) i eksportuje tylko `BD-WEB-101` oraz `BD-ERP-104`.'
        },
        {
          term: 'ACI L3Out Blueprint #08: Shared Services L3Out (`TEN-SHARED`)',
          detail: '**ACI L3Out Blueprint #08** centralizuje dostęp zewnętrzny w `TEN-SHARED` / `VRF-SHARED` obok `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `public + shared`), łącząc `shared-rtctrl` + `shared-security` z kontraktami `global` przez `vzCPIf`.'
        },
        {
          term: 'ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out (trunk podinterfejsów)',
          detail: '**ACI L3Out Blueprint #09** multipleksuje odseparowane VRF różnych dzierżawców na jednym porcie `100G` (`Eth1/47-48`) przez osobne obiekty `l3extOut` — `TEN-PRODUCTION` (`vlan-3901`) i `TEN-DEVELOPMENT` (`vlan-3902`) z `VP-L3OUT-STATIC`.'
        },
        {
          term: 'ACI L3Out Blueprint #10: Zero-Downtime (małoinwazyjna) migracja DC do ACI L3Out',
          detail: '**ACI L3Out Blueprint #10** przenosi produkcję ze starego rdzenia Catalyst/Nexus etapami (z krótkim oknem konwergencji zamiast nierealnego dosłownego braku przestoju): (1) przygotowanie `L3OUT-WAN-BGP`, (2) tymczasowe rozciągnięcie L2 (`unicastRoute: off`), (3) przeniesienie hostów, (4) atomowe wyłączenie HSRP i włączenie `BD-WEB-101` `unicastRoute: on` + `fvRsBDToOut`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Korporacyjna mapa architektury ACI L3Out Blueprints #06–#10',
          detail:
            'Wzorce korporacyjne `#06`–`#10`:\n```\n#06 Internet Default + Fallback : L3OUT-FW-INET imports 0.0.0.0/0 (LP 200 BL-105 / LP 100 BL-106; no WAN leak)\n#07 Corporate WAN (172.16/12)   : L3OUT-WAN-BGP -> EXTEPG-CORP-WAN (172.16.0.0/12) -> CON-WAN-TO-WEB (443)\n#08 Shared Services (TEN-SHARED): VRF-SHARED L3Out + shared-rtctrl/shared-security -> VRF-PROD / VRF-DEV\n#09 Multi-Tenant VRF-Aware      : Eth1/47.3901 (VRF-PROD) + Eth1/47.3902 (VRF-DEV) on shared 100G port\n#10 Migration Swing             : Stage L2 Trunk (unicastRoute=off) -> Move Hosts -> Enable GW + fvRsBDToOut\n```'
        },
        {
          title: 'Sekwencja przełączenia w Blueprint #10: unikanie podwójnej bramy',
          detail: 'Podczas **ACI L3Out Blueprint #10** nigdy nie zostawiaj równocześnie aktywnej bramy HSRP Catalyst i Anycast Gateway `BD-WEB-101` na łączu L2 — wywoła to burzę ARP i asymetrię. Wykonaj przełączenie atomowym skryptem REST: `shut` na starym SVI -> `unicastRoute: yes` + `fvRsBDToOut` na `BD-WEB-101`.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: w `#06` odznacz `aggregate-import`/`aggregate-export` na `0.0.0.0/0`; w `#08` potwierdź brak kolizji CIDR między VRF; w `#10` włącz `MCP` na tymczasowym trunku L2. Ryzyko operacyjne: przedwczesne włączenie `unicastRoute: yes` + `fvRsBDToOut` przed migracją serwerów ściągnie ruch WAN do ACI, gdy hosty są jeszcze w starym rdzeniu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: w Blueprint `#10` zachowaj konfigurację SVI na Catalyst (tylko w stanie `shutdown`) i podpięty trunk L2 w oknie stabilizacji. W razie awarii ustaw `BD-WEB-101` `unicastRoute: no` / usuń `fvRsBDToOut` oraz wykonaj `no shutdown` na SVI Catalyst.'
        }
      ],
      cliTitles: [
        'Inspekcja obiektów Multi-Tenant oraz Shared L3Out dla Blueprint #07/#08/#09 na APIC (Simulated evidence)',
        'Weryfikacja zapasu bramy domyślnej (#06), Corporate WAN (#07) i eksportu migrowanej podsieci (#10) na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza `Eth1/47` z `vlan-3901` (`VRF-PROD`) i `vlan-3902` (`VRF-DEV`), `TEN-SHARED` z `shared-rtctrl,shared-security` oraz `BD-WEB-101` z `unicastRoute: yes`. Na `ALPHA-BL-105` `VRF-PROD` ma `0.0.0.0/0` i `172.16.0.0/12`, a `VRF-DEV` utrzymuje odseparowaną sesję eBGP.',
      comparisonTable: {
        title: 'Podsumowanie wzorców korporacyjnych ACI L3Out Blueprints #06–#10',
        headers: ['Wzorzec', 'Zakres / Dzierżawca', 'Kluczowy mechanizm', 'Krytyczne zabezpieczenie'],
        rows: [
          ['ACI L3Out Blueprint #06: Internet Default + Fallback', '`VRF-PROD` (`L3OUT-FW-INET`)', '`0.0.0.0/0` `import-rtctrl` + `LP 200/100`', 'Nigdy nie włączać `aggregate-export` na WAN L3Out'],
          ['ACI L3Out Blueprint #07: Corporate WAN (`172.16.0.0/12`)', '`TEN-PRODUCTION` (`L3OUT-WAN-BGP`)', '`EXTEPG-CORP-WAN` + `CON-WAN-TO-WEB`', 'Utrzymać `BD-APP-102` / `BD-DB-103` jako `private`'],
          ['ACI L3Out Blueprint #08: Shared Services L3Out', '`TEN-SHARED` (`VRF-SHARED`)', '`shared-rtctrl` + `shared-security` + `global`', 'Zero nakładających się CIDR między odbiorcami'],
          ['ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out', '`VRF-PROD` + `VRF-DEV`', 'Wspólny port `100G` + tagi `sub-interface`', 'Rozłączne `vlan-3901`/`3902` w `VP-L3OUT-STATIC`'],
          ['ACI L3Out Blueprint #10: Zero-Downtime DC Migration', 'Legacy Core -> `TEN-PRODUCTION`', 'Rozciągnięcie L2 (`unicastRoute: off`) -> Przełączenie', 'Nigdy równoległy aktywny HSRP i ACI SVI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas migracji ACI L3Out Blueprint #10 przeniesione hosty w BD-WEB-101 tracą łączność WAN zaraz po wyłączeniu HSRP SVI i włączeniu unicastRoute',
          causes: [
            '`BD-WEB-101` `10.101.1.1/24` pozostał `private` lub bez `fvRsBDToOut` do `L3OUT-WAN-BGP`.',
            'Stare routery rdzeniowe utrzymują bardziej szczegółową lub statyczną trasę do `10.101.1.0/24`.'
          ],
          resolution: [
            'Sprawdź `advertised-routes` na `Node 115` pod kątem `10.101.1.0/24` oraz status `public` + `fvRsBDToOut` w `BD-WEB-101`.',
            'Usuń zaległe trasy ze starego rdzenia.'
          ]
        },
        {
          symptom: 'W ACI L3Out Blueprint #09 dodanie vlan-3902 dla VRF-DEV na Eth1/47 wywołuje błąd obok VRF-PROD vlan-3901',
          causes: [
            'Brak `vlan-3902` w `VP-L3OUT-STATIC` lub kolizja z inną pulą VLAN.',
            '`L3OUT-DEV-BGP` nie wskazuje `L3DOM-WAN-BGP` przez `l3extRsL3DomAtt`.'
          ],
          resolution: [
            'Sprawdź `VP-L3OUT-STATIC` (`3901-3910`, `static`), powiązanie `L3DOM-WAN-BGP` i `show interface ethernet 1/47.3902` na `Node 115`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W ACI L3Out Blueprint #10 dlaczego `BD-WEB-101` musi mieć wyłączony `Unicast Routing` podczas początkowego rozciągnięcia L2?',
          a: 'B1-B2: Wyłączony `Unicast Routing` powstrzymuje ACI przed aktywacją Anycast Gateway `10.101.1.1/24`, gdy stary Catalyst nadal posiada ten IP, co eliminuje konflikty ARP. Szczegóły Senior: Gdy serwery migrują etapami, nadal korzystają ze starego HSRP przez trunk L2; po przeniesieniu wszystkich hostów wyłączasz HSRP SVI i atomowo włączasz `unicastRoute: yes` + `fvRsBDToOut` (krótka konwergencja `1–3 s`, bez nieuczciwych obietnic dosłownego zera strat). Dopytanie: Czy włączyć `arpFlood` podczas rozciągania L2? Tak, tymczasowo ustaw `arpFlood: yes` i `unkUcast: flood`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Porównaj Blueprint #08 (Shared L3Out w `TEN-SHARED`) z Blueprint #09 (Multi-Tenant VRF-Aware L3Out na porcie `100G`) dla `TEN-PRODUCTION` i `TEN-DEVELOPMENT`.',
          a: 'B1-B2: Blueprint #09 utrzymuje pełną izolację tablic routingu `VRF-PROD` i `VRF-DEV` na tagowanych `sub-interface`, podczas gdy Blueprint #08 łączy trasy we wspólnym VRF. Szczegóły Senior: Jeśli `TEN-DEVELOPMENT` klonuje adresację produkcji (`10.101.1.0/24`) lub potrzebuje osobnych limitów BGP, Blueprint `#08` odpada z powodu kolizji CIDR, a `#09` (`vlan-3901` vs `vlan-3902`) skaluje się na istniejącej optyce. Dopytanie: Czy oba mogą współdzielić `L3DOM-WAN-BGP` i `VP-L3OUT-STATIC`? Tak.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W ACI L3Out Blueprint #06 jak upewnić się, że zapasowe `0.0.0.0/0` włącza się tylko przy awarii `ALPHA-BL-105` i nie wycieka do Corporate WAN (Blueprint #07)?',
          a: 'B1-B2: Ustaw `LP 200` na `ALPHA-BL-105` i `LP 100` na `ALPHA-BL-106` w `L3OUT-FW-INET`, importuj `0.0.0.0/0` wyłącznie przez `import-rtctrl` i nie zezwalaj na eksport `0.0.0.0/0` w `L3OUT-WAN-BGP`. Szczegóły Senior: Cały ruch idzie przez `Node 115` do momentu awarii, kiedy Spine MP-BGP przełącza się na `Node 116`, a `WAN-RTR-01/02` otrzymują wyłącznie podsieci `BD` przez `fvRsBDToOut`. Dopytanie: Jak osiągnąć to na statycznej zaporze? `pref: 1` na `Node 115` vs `pref: 10` na `Node 116` z IP SLA.',
          difficulty: 'Senior'
        },
        {
          q: 'Dyrektor żąda gwarancji „dosłownego zero-downtime i zera utraty pakietów” przy migracji `BD-ERP-104` do ACI według Blueprint #10. Jak urealnić oczekiwania?',
          a: 'B1-B2: Wyjaśnić rzetelnie, że przełączenie aktywnej bramy L3 i rozgłoszenia BGP między dwoma systemami wiąże się z krótkim oknem konwergencji (`1–3 s`), a nie dosłownym brakiem jakichkolwiek strat. Szczegóły Senior: Nawet przy automatyzacji REST API (`shut` SVI Catalyst + `unicastRoute: yes` + `GARP`), `WAN-RTR-01` musi przeinstalować trasę, a hosty odświeżyć ARP na Anycast MAC `00:22:BD:F8:19:FF` — mieści się to w retransmisjach TCP (near-hitless) bez składania fałszywej obietnicy zera strat. Dopytanie: Jak przetestować gotowość przed oknem? Przećwiczyć skrypt REST na testowym `BD-TEST` oraz zweryfikować kontrakty TCAM z wyprzedzeniem.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Realizacja Blueprint #09 (Multi-Tenant Sub-Interface L3Out) i #10 (przełączenie bramy)',
        objectives: [
          'Wdrożyć `L3OUT-DEV-BGP` (`vlan-3902`) obok `L3OUT-WAN-BGP` (`vlan-3901`) na `Eth1/47`.',
          'Zasymulować przełączenie `Blueprint #10` (`unicastRoute: no` -> `yes` + `fvRsBDToOut`) i potwierdzić rozgłoszenie w BGP.'
        ],
        steps: [
          'Sprawdź izolację `Eth1/47.3901` (`VRF-PROD`) i `Eth1/47.3902` (`VRF-DEV`) przez `show ip interface brief` na `Node 115`.',
          'Przełącz `BD-WEB-101` z `unicastRoute: no` na `yes` z powiązaniem `fvRsBDToOut` -> `L3OUT-WAN-BGP`.',
          'Potwierdź natychmiastową obecność `10.101.1.0/24` w `advertised-routes` do `WAN-RTR-01` na `Node 115`.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. aci5d3-l3out-tshoot-bgp-up-no-routes
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-tshoot-bgp-up-no-routes',
    {
      title: 'Діагностика: BGP/OSPF піднятий без префіксів, отримані маршрути не в RIB (import-rtctrl / немає BD) або заблоковані контрактом',
      designBrief:
        'Методично локалізуйте приховані збої L3Out по шести рівнях: активна сесія без префіксів, маршрути відфільтровані Import Route Control або без Spine RR, пропущений експорт BD та дропи в TCAM-контрактах.',
      overview:
        'Коли в ACI L3Out трапляється збій, інженери часто передчасно заспокоюються, побачивши `Established` у BGP (або `FULL` в OSPF), хоча трафік між `WAN-RTR-01` і `EPG-WEB` не ходить. Оскільки ACI розділяє **сусідство протоколу**, **прийняття маршруту**, **інсталяцію в RIB**, **відбиття Spine MP-BGP**, **класифікацію External EPG** та **контракти (`zoning-rule`)**, збій на кожному етапі залишає унікальний слід у діагностиці.',
      keyConcepts: [
        {
          term: 'Кошик збоїв 1: BGP/OSPF піднятий, нуль префіксів отримано або оголошено',
          detail: 'Сусідство в `Established`, але `advertised-routes` порожній через відсутність `public` або `fvRsBDToOut` на `BD-WEB-101`, або `received-routes` порожній через фільтри на `WAN-RTR-01` чи пропущений `allowas-in`.'
        },
        {
          term: 'Кошик збоїв 2: Маршрути отримані на Border Leaf, але відсутні в RIB (або на Compute Leaf)',
          detail: 'У `received-routes` на `ALPHA-BL-105` є `172.16.0.0/12`, але в `show ip route` його немає через увімкнений **`Import Route Control Enforcement`** без дозволу в `import-rtctrl`! Якщо ж маршрут є на `Node 115`, але відсутній на `Node 111`, не працює **Spine MP-BGP Route Reflector (`bgpRRNodePEp`)**.'
        },
        {
          term: 'Кошик збоїв 3: Маршрути є всюди, але пакети падають у TCAM',
          detail: 'І `Node 115`, і `Node 111` бачать `172.16.0.0/12`, а `WAN-RTR-01` бачить `10.101.1.0/24`, але `TCP/443` падає через відсутність **`import-security`** на `EXTEPG-CORP-WAN` або помилки у привʼязці/фільтрах контракту `CON-WAN-TO-WEB`.'
        },
        {
          term: 'Послідовність діагностики (`BL BGP` -> `BL RIB` -> `Compute RIB` -> `actrlPfx` -> `zoning-rule`)',
          detail: 'Перевіряйте по порядку пʼять команд: (1) BGP/OSPF `received`/`advertised-routes` на `Node 115`, (2) `show ip route` на `Node 115`, (3) `show ip route` на `Node 111`, (4) `show system internal actrl prefix` і (5) `show zoning-rule` + `packet-log deny`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Дерево рішень діагностики трьох кошиків L3Out',
          detail:
            'Покрокова локалізація кореневої причини на `ALPHA-BL-105` (`Node 115`) і `ALPHA-LEAF-101` (`Node 111`):\n```\n[BGP Established / OSPF FULL]\n   |-- advertised-routes empty? ----------> Check BD subnet "public" + BD fvRsBDToOut + default-export\n   |-- received-routes has prefix, BL RIB empty? -> Check enforceRtctrl=import + import-rtctrl / rtctrlProfile\n   |-- BL RIB has prefix, Leaf 111 RIB empty? ----> Check Spine MP-BGP RR (bgpRRNodePEp) & Fabric AS 65100\n   |-- Both RIBs have prefix, traffic drops? -----> Check EXTEPG import-security (actrl prefix) + zoning-rule\n```'
        },
        {
          title: 'Чому `Unicast Routing: Off` або 0 локальних EPG зупиняють експорт BD',
          detail: 'Навіть із `public` + `fvRsBDToOut` `ALPHA-BL-105` не оголосить `10.101.1.0/24`, якщо в `BD-WEB-101` вимкнено `unicastRoute` або жоден EPG цього BD не розгорнутий на жодному leaf.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: спершу зніміть вивід `received-routes` та `show system internal actrl prefix` перед зміною продуктивних обʼєктів. Операційний ризик: тимчасове перемикання `VRF-PROD` у `unenforced` або додавання `0.0.0.0/0` `import-security` наосліп маскує справжню помилку й руйнує ізоляцію безпеки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед будь-яким виправленням зніміть `moquery` для `l3extOut`, `fvBD` і `vzBrCP`; якщо зміна `enforceRtctrl` чи `rtctrlProfile` зсунула таблиці, поверніть попереднє значення та перевірте `show ip route` на `Node 115` і `Node 111`.'
        }
      ],
      cliTitles: [
        'Пʼятиетапна послідовність перевірки L3Out на ALPHA-BL-105 і ALPHA-LEAF-101 (Simulated evidence)',
        'Перевірка класифікації External EPG, zoning-rule і лічильників відкинутих пакетів на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): за відсутності `import-rtctrl` при `enforceRtctrl: import` `received-routes` показує `172.16.0.0/12`, а `show ip route` — ні; за відсутності `import-security` чи контракту обидва RIB мають маршрут, але `actrl prefix` пропускає префікс або `packet-log deny` фіксує дропи.',
      comparisonTable: {
        title: 'Матриця симптомів і першопричин для «BGP/OSPF піднятий, але трафік не йде»',
        headers: ['Спостережувана ознака', 'Збійний етап', 'Найімовірніша причина', 'Негайне виправлення'],
        rows: [
          ['В `advertised-routes` немає `10.101.1.0/24`', 'Route Advertisement', 'BD `private`, немає `fvRsBDToOut` чи `unicastRoute: no`', 'Позначити `public`, привʼязати `L3OUT-WAN-BGP`, розгорнути EPG'],
          ['`received-routes` є; у RIB BL немає', 'Route Acceptance', 'Увімкнено `enforceRtctrl: import` без `import-rtctrl`', 'Додати `import-rtctrl` / `default-import`'],
          ['Є в RIB BL; немає в RIB Compute Leaf', 'Route Installation', 'Не налаштовано Spine MP-BGP RR (`bgpRRNodePEp`)', 'Налаштувати Spine RR + Fabric AS `65100`'],
          ['Є в обох RIB; немає в `actrl prefix`', 'ExtEPG Classification', 'Немає `import-security` на `EXTEPG-CORP-WAN`', 'Додати `172.16.0.0/12` `import-security` у `l3extInstP`'],
          ['`actrl prefix` є; `packet-log deny` росте', 'Security Policy', 'Пропущено чи зламано контракт `CON-WAN-TO-WEB`', 'Перевірити `fvRsCons`/`fvRsProv` і фільтр `TCP/443`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'show bgp ipv4 unicast neighbors 10.254.1.1 received-routes показує 172.16.0.0/12, але show ip route vrf TEN-PRODUCTION:VRF-PROD на Node 115 його не містить',
          causes: [
            'На `L3OUT-WAN-BGP` увімкнено `Import Route Control Enforcement` без дозволу `172.16.0.0/12` в `import-rtctrl` або `default-import`.',
            'Або недосяжний BGP next-hop (`10.254.1.1`) при `ebgp-multihop`.'
          ],
          resolution: [
            'Перегляньте `enforceRtctrl` (`l3extOut`) і `scope` (`l3extSubnet`) та додайте `import-rtctrl` для `172.16.0.0/12` або правило у `default-import`.',
            'Для `ebgp-multihop` перевірте досяжність next-hop через `show ip route 10.254.1.1 vrf TEN-PRODUCTION:VRF-PROD`.'
          ]
        },
        {
          symptom: '172.16.0.0/12 є на Node 115 та Node 111, а WAN-RTR-01 бачить 10.101.1.0/24, але HTTPS TCP/443 до EPG-WEB не проходить',
          causes: [
            'На `EXTEPG-CORP-WAN` стояв `import-rtctrl` замість `import-security`.',
            'Контракт `CON-WAN-TO-WEB` має хибний фільтр або переплутані напрямки.'
          ],
          resolution: [
            'Увімкніть `import-security` на `EXTEPG-CORP-WAN` (`show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`).',
            'Перевірте `show zoning-rule scope 2818049` на наявність правила `permit` для `TCP/443` між `EXTEPG-CORP-WAN` і `EPG-WEB`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Інженер бачить `172.16.0.0/12` у `received-routes` на `ALPHA-BL-105`, але його немає в `show ip route`. Назвіть дві головні причини в ACI.',
          a: 'B1-B2: Або ввімкнено `Import Route Control Enforcement` без дозволу `172.16.0.0/12`, або недосяжний BGP next-hop у VRF RIB. Деталі Senior: `received-routes` підтверджує успіх **Route Advertisement**, тоді як **Route Acceptance / Installation** заблоковано на `Node 115` (`moquery -c l3extOut` `enforceRtctrl` та `show bgp ipv4 unicast 172.16.0.0/12` покаже `denied due to policy` або `inaccessible`). Уточнення: Що коли на `Node 115` маршрут є, а на `Node 111` — немає? Перевіряйте Spine MP-BGP RR.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому `BD-WEB-101` (`10.101.1.1/24`, `public` + `fvRsBDToOut`) все ще може бути відсутнім в `advertised-routes` на `ALPHA-BL-105`?',
          a: 'B1-B2: Або в `BD-WEB-101` вимкнено `Unicast Routing`, або жоден EPG цього BD не розгорнуто на жодному leaf, або вихідний `default-export` блокує префікс. Деталі Senior: Без хоча б одного активного EPG чи порту BD не створює SVI в апаратурі, тому Border Leaf не генерує локальний маршрут для MP-BGP. Уточнення: Як перевірити розгортання BD? `moquery -c fvBD` (`unicastRoute`) і `show ip interface brief` на `Node 111`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як за дві хвилини довести, чи проблема при `Established` L3Out полягає в маршрутизації або в TCAM-контракті?',
          a: 'B1-B2: Перевірити `show ip route` на Border Leaf і Compute Leaf у обидва боки; якщо RIB повний, перевірити `show system internal actrl prefix`, `show zoning-rule` і `packet-log deny`. Деталі Senior: Наявність маршрутів на `Node 115`, `Node 111` та `WAN-RTR-01` виключає етапи 1–3, після чого `actrl prefix` перевіряє `pcTag`, а `packet-log deny` чи `elam` — дропи TCAM. Уточнення: Який `pcTag` видно в `packet-log deny` без `import-security`? Зазвичай системний некласифікований `sclass` (`15` чи `0`).',
          difficulty: 'Senior'
        },
        {
          q: 'Під час аварії інженер перемкнув `VRF-PROD` з `enforced` на `unenforced`, і все запрацювало. Чому так лишати не можна і що перевірити перед поверненням `enforced`?',
          a: 'B1-B2: `unenforced` доводить справність маршрутизації й проблему саме з External EPG або контрактами, але вимикає всю мікросегментацію в `VRF-PROD`. Деталі Senior: Перед поверненням `enforced` перевірте (1) `import-security` у `actrl prefix`, (2) привʼязки `CON-WAN-TO-WEB`, `CON-WEB-TO-APP`, `CON-APP-TO-DB`, (3) прапорці двосторонніх фільтрів і (4) `show zoning-rule scope 2818049`. Уточнення: Чи безпечніше тимчасово використати `Preferred Group`? Так, якщо обмежити її лише конкретними EPG на час аудиту.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція трьох прихованих збоїв на `L3OUT-WAN-BGP`',
        objectives: [
          'Знайти та виправити відсутній `fvRsBDToOut`, блокування `import-rtctrl` і дроп у TCAM через відсутній `import-security`.'
        ],
        steps: [
          'Перевірте `advertised-routes` на `Node 115` та виправте звʼязок `fvRsBDToOut` на `BD-WEB-101`.',
          'Порівняйте `received-routes` і `show ip route` на `Node 115` та `Node 111`, усунувши збій `enforceRtctrl`.',
          'Перевірте `actrl prefix` і `show zoning-rule` на `Node 115` для підтвердження `permit` за `CON-WAN-TO-WEB`.'
        ]
      }
    },
    {
      title: 'Diagnostyka: BGP/OSPF działa bez prefiksów, trasy odebrane nie w RIB (import-rtctrl / brak BD) lub blokowane kontraktem',
      designBrief:
        'Metodycznie diagnozuj ciche awarie L3Out w sześciu warstwach: sesja bez prefiksów, trasy wycięte przez Import Route Control lub brak Spine RR, brak eksportu BD oraz odrzucenia w TCAM.',
      overview:
        'Podczas awarii ACI L3Out inżynierowie często przedwcześnie ogłaszają sukces, widząc `Established` w BGP (lub `FULL` w OSPF), mimo że ruch między `WAN-RTR-01` a `EPG-WEB` nie przechodzi. Ponieważ ACI rozdziela **sąsiedztwo protokołu**, **akceptację trasy**, **instalację w RIB**, **odbicie Spine MP-BGP**, **klasyfikację External EPG** oraz **kontrakty (`zoning-rule`)**, awaria każdego etapu zostawia inny ślad diagnostyczny.',
      keyConcepts: [
        {
          term: 'Koszyk awarii 1: BGP/OSPF działa, zero prefiksów odebranych lub rozgłoszonych',
          detail: 'Sąsiedztwo jest `Established`, ale `advertised-routes` jest puste z powodu braku `public` lub `fvRsBDToOut` na `BD-WEB-101`, albo `received-routes` jest puste przez filtry na `WAN-RTR-01` czy brak `allowas-in`.'
        },
        {
          term: 'Koszyk awarii 2: Trasy odebrane na Border Leaf, lecz nie ma ich w RIB (lub na Compute Leaf)',
          detail: '`received-routes` na `ALPHA-BL-105` pokazuje `172.16.0.0/12`, lecz brak jej w `show ip route` z powodu włączonego **`Import Route Control Enforcement`** bez wpisu `import-rtctrl`! Jeśli zaś trasa jest na `Node 115`, ale brak jej na `Node 111`, nie działa **Spine MP-BGP Route Reflector (`bgpRRNodePEp`)**.'
        },
        {
          term: 'Koszyk awarii 3: Trasy obecne wszędzie, ale pakiety spadają w TCAM',
          detail: 'Zarówno `Node 115`, jak i `Node 111` znają `172.16.0.0/12`, a `WAN-RTR-01` ma `10.101.1.0/24`, lecz `TCP/443` nie działa z powodu braku **`import-security`** na `EXTEPG-CORP-WAN` lub błędu w kontrakcie `CON-WAN-TO-WEB`.'
        },
        {
          term: 'Kolejność diagnostyki (`BL BGP` -> `BL RIB` -> `Compute RIB` -> `actrlPfx` -> `zoning-rule`)',
          detail: 'Wykonuj pięć kroków po kolei: (1) BGP/OSPF `received`/`advertised-routes` na `Node 115`, (2) `show ip route` na `Node 115`, (3) `show ip route` na `Node 111`, (4) `show system internal actrl prefix` oraz (5) `show zoning-rule` + `packet-log deny`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Drzewo decyzyjne diagnostyki trzech koszyków awarii L3Out',
          detail:
            'Krokowa izolacja przyczyny na `ALPHA-BL-105` (`Node 115`) i `ALPHA-LEAF-101` (`Node 111`):\n```\n[BGP Established / OSPF FULL]\n   |-- advertised-routes empty? ----------> Check BD subnet "public" + BD fvRsBDToOut + default-export\n   |-- received-routes has prefix, BL RIB empty? -> Check enforceRtctrl=import + import-rtctrl / rtctrlProfile\n   |-- BL RIB has prefix, Leaf 111 RIB empty? ----> Check Spine MP-BGP RR (bgpRRNodePEp) & Fabric AS 65100\n   |-- Both RIBs have prefix, traffic drops? -----> Check EXTEPG import-security (actrl prefix) + zoning-rule\n```'
        },
        {
          title: 'Dlaczego `Unicast Routing: Off` lub 0 lokalnych EPG wstrzymuje eksport BD',
          detail: 'Nawet z `public` + `fvRsBDToOut` `ALPHA-BL-105` nie rozgłosi `10.101.1.0/24`, jeśli `BD-WEB-101` ma wyłączone `unicastRoute` lub żaden EPG tego BD nie jest wdrożony na jakimkolwiek leafie.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed zmianą obiektów produkcyjnych zbierz `received-routes` i `show system internal actrl prefix`. Ryzyko operacyjne: przełączanie `VRF-PROD` na `unenforced` lub dopisywanie `0.0.0.0/0` `import-security` na ślepo maskuje usterkę i niszczy izolację bezpieczeństwa.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed korektą zapisz wynik `moquery` dla `l3extOut`, `fvBD` i `vzBrCP`; jeśli zmiana `enforceRtctrl` lub `rtctrlProfile` zaburzyła trasy, przywróć poprzednią wartość i zweryfikuj `show ip route` na `Node 115` i `Node 111`.'
        }
      ],
      cliTitles: [
        'Pięcioetapowa sekwencja weryfikacji L3Out na ALPHA-BL-105 oraz ALPHA-LEAF-101 (Simulated evidence)',
        'Sprawdzenie klasyfikacji External EPG, zoning-rule i liczników odrzuconych pakietów na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przy braku `import-rtctrl` z aktywnym `enforceRtctrl: import` `received-routes` zawiera `172.16.0.0/12`, a `show ip route` nie; przy braku `import-security` lub kontraktu oba RIB posiadają trasę, lecz `actrl prefix` pomija prefiks lub `packet-log deny` rejestruje zrzuty.',
      comparisonTable: {
        title: 'Macierz symptomów i przyczyn źródłowych dla „BGP/OSPF działa, ale ruch nie przechodzi”',
        headers: ['Obserwowany objaw', 'Uszkodzony etap', 'Najczęstsza przyczyna', 'Natychmiastowa naprawa'],
        rows: [
          ['Brak `10.101.1.0/24` w `advertised-routes`', 'Route Advertisement', 'BD `private`, brak `fvRsBDToOut` lub `unicastRoute: no`', 'Ustaw `public`, podepnij `L3OUT-WAN-BGP`, wdróż EPG'],
          ['Jest w `received-routes`; brak w RIB BL', 'Route Acceptance', '`enforceRtctrl: import` włączone bez `import-rtctrl`', 'Dodaj `import-rtctrl` / `default-import`'],
          ['Jest w RIB BL; brak w RIB Compute Leaf', 'Route Installation', 'Brak Spine MP-BGP RR (`bgpRRNodePEp`)', 'Skonfiguruj Spine RR + Fabric AS `65100`'],
          ['Jest w obu RIB; brak w `actrl prefix`', 'ExtEPG Classification', 'Brak `import-security` na `EXTEPG-CORP-WAN`', 'Dodaj `172.16.0.0/12` `import-security` w `l3extInstP`'],
          ['`actrl prefix` OK; `packet-log deny` rośnie', 'Security Policy', 'Brak lub błąd kontraktu `CON-WAN-TO-WEB`', 'Sprawdź `fvRsCons`/`fvRsProv` i filtr `TCP/443`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'show bgp ipv4 unicast neighbors 10.254.1.1 received-routes zawiera 172.16.0.0/12, lecz show ip route vrf TEN-PRODUCTION:VRF-PROD na Node 115 go nie ma',
          causes: [
            'W `L3OUT-WAN-BGP` włączono `Import Route Control Enforcement` bez zezwolenia na `172.16.0.0/12` w `import-rtctrl` lub `default-import`.',
            'Lub nieosiągalny BGP next-hop (`10.254.1.1`) przy `ebgp-multihop`.'
          ],
          resolution: [
            'Sprawdź `enforceRtctrl` (`l3extOut`) i `scope` (`l3extSubnet`) oraz dodaj `import-rtctrl` dla `172.16.0.0/12` lub regułę w `default-import`.',
            'Dla `ebgp-multihop` zweryfikuj osiągalność next-hop przez `show ip route 10.254.1.1 vrf TEN-PRODUCTION:VRF-PROD`.'
          ]
        },
        {
          symptom: '172.16.0.0/12 jest na Node 115 i Node 111, a WAN-RTR-01 widzi 10.101.1.0/24, lecz HTTPS TCP/443 do EPG-WEB nie działa',
          causes: [
            'W `EXTEPG-CORP-WAN` zaznaczono `import-rtctrl` zamiast `import-security`.',
            'Kontrakt `CON-WAN-TO-WEB` ma błędny filtr lub zamienione role.'
          ],
          resolution: [
            'Włącz `import-security` na `EXTEPG-CORP-WAN` (`show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`).',
            'Zweryfikuj `show zoning-rule scope 2818049` pod kątem reguły `permit` dla `TCP/443` między `EXTEPG-CORP-WAN` a `EPG-WEB`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Inżynier widzi `172.16.0.0/12` w `received-routes` na `ALPHA-BL-105`, ale nie ma go w `show ip route`. Podaj dwie główne przyczyny w ACI.',
          a: 'B1-B2: Albo włączono `Import Route Control Enforcement` bez zezwolenia dla `172.16.0.0/12`, albo BGP next-hop jest nieosiągalny w VRF RIB. Szczegóły Senior: `received-routes` dowodzi sukcesu **Route Advertisement**, natomiast **Route Acceptance / Installation** zatrzymuje się na `Node 115` (`moquery -c l3extOut` `enforceRtctrl` i `show bgp ipv4 unicast 172.16.0.0/12` ujawni `denied due to policy` lub `inaccessible`). Dopytanie: Co jeśli trasa jest na `Node 115`, lecz brak jej na `Node 111`? Sprawdź Spine MP-BGP RR.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `BD-WEB-101` (`10.101.1.1/24`, `public` + `fvRsBDToOut`) może wciąż nie pojawiać się w `advertised-routes` na `ALPHA-BL-105`?',
          a: 'B1-B2: Albo `BD-WEB-101` ma wyłączony `Unicast Routing`, albo żaden EPG z tego BD nie jest wdrożony na żadnym leafie, albo wychodzący `default-export` wycina prefiks. Szczegóły Senior: Bez co najmniej jednego aktywnego EPG lub portu BD nie programuje SVI w sprzęcie, więc Border Leaf nie generuje lokalnej trasy do MP-BGP. Dopytanie: Jak zweryfikować wdrożenie BD? `moquery -c fvBD` (`unicastRoute`) i `show ip interface brief` na `Node 111`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak w dwie minuty udowodnić, czy przy stanie `Established` problemem jest routing, czy kontrakt TCAM?',
          a: 'B1-B2: Sprawdź `show ip route` na Border Leaf i Compute Leaf w obie strony; jeśli RIB jest kompletny, sprawdź `show system internal actrl prefix`, `show zoning-rule` i `packet-log deny`. Szczegóły Senior: Obecność tras na `Node 115`, `Node 111` i `WAN-RTR-01` wyklucza etapy 1–3, po czym `actrl prefix` weryfikuje `pcTag`, a `packet-log deny` lub `elam` wskazuje odrzucenie w TCAM. Dopytanie: Jaki `pcTag` pojawia się w `packet-log deny` bez `import-security`? Zwykle systemowy niesklasyfikowany `sclass` (`15` lub `0`).',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas awarii inżynier przełączył `VRF-PROD` z `enforced` na `unenforced` i ruch wrócił. Dlaczego nie wolno tak tego zostawić i co sprawdzić przed powrotem do `enforced`?',
          a: 'B1-B2: `unenforced` potwierdza sprawny routing i problem z External EPG lub kontraktami, ale wyłącza całą mikrosegmentację w `VRF-PROD`. Szczegóły Senior: Przed przywróceniem `enforced` sprawdź (1) `import-security` w `actrl prefix`, (2) powiązania `CON-WAN-TO-WEB`, `CON-WEB-TO-APP`, `CON-APP-TO-DB`, (3) flagi dwukierunkowe filtrów oraz (4) `show zoning-rule scope 2818049`. Dopytanie: Czy `Preferred Group` jest bezpieczniejszym obejściem tymczasowym? Tak, jeśli obejmuje wyłącznie audytowane EPG.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja trzech cichych usterek na `L3OUT-WAN-BGP`',
        objectives: [
          'Zlokalizować i naprawić brakujący `fvRsBDToOut`, blokadę `import-rtctrl` oraz zrzut TCAM przez brak `import-security`.'
        ],
        steps: [
          'Sprawdź `advertised-routes` na `Node 115` i napraw powiązanie `fvRsBDToOut` w `BD-WEB-101`.',
          'Porównaj `received-routes` z `show ip route` na `Node 115` i `Node 111`, usuwając blokadę `enforceRtctrl`.',
          'Zweryfikuj `actrl prefix` i `show zoning-rule` na `Node 115`, potwierdzając regułę `permit` dla `CON-WAN-TO-WEB`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. aci5d3-l3out-tshoot-classification-asymmetry
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-tshoot-classification-asymmetry',
    {
      title: 'Діагностика: перекриття CIDR External EPG (0.0.0.0/0 vs /24), невірний VLAN Encap, відсутній зворотний шлях та асиметрія фаєрвола',
      designBrief:
        'Усувайте приховані збої площини даних через затінення LPM у External EPG, невідповідність VLAN у VP-L3OUT-STATIC, відсутність зворотного маршруту та асиметричні дропи на подвійних Border Leaf.',
      overview:
        'Навіть коли BGP `Established`, маршрути інстальовані й контракти начебто привʼязані, потоки північ-південь можуть тихо падати через чотири патології: (1) **перекриття CIDR External EPG** (затінення `/12` вужчим `/24` за LPM або колізія однакових CIDR), (2) **невірний тег VLAN Encap** (`vlan-3901` vs `3902`), (3) **відсутній зворотний шлях** на зовнішніх роутерах і (4) **асиметричний дроп на фаєрволі** між `Node 115` і `Node 116`.',
      keyConcepts: [
        {
          term: 'Перекриття CIDR External EPG та ненавмисне затінення LPM',
          detail: 'Якщо `EXTEPG-CORP-WAN` має `172.16.0.0/12` (`CON-WAN-TO-WEB` `TCP/443`), а новий `EXTEPG-PARTNER` отримує `172.16.50.0/24` лише з `SSH`, то `/24` за правилом **LPM** перехоплює `172.16.50.10`, і веб-доступ `TCP/443` миттєво обривається! Ідентичний CIDR у двох External EPG одного VRF дає помилку `F1426`.'
        },
        {
          term: 'Невірний VLAN Encap (`vlan-3901` vs `3902`) і розбіжність MTU',
          detail: 'Коли `WAN-RTR-01` тегує інший VLAN або VLAN відсутній у `VP-L3OUT-STATIC`, фізичний лінк лишається `up/up`, але `show ip arp` показує `Incomplete`, а BGP і BFD не обмінюються жодним кадром.'
        },
        {
          term: 'Односторонній маршрут і відсутній зворотний шлях на зовнішніх пірах',
          detail: 'Вхідний `SYN` від `172.16.50.10` доходить до `EPG-WEB`, проте `SYN-ACK` не повертається, якщо `WAN-RTR-02` не знає `10.101.1.0/24` або `BD-WEB-101` привʼязаний до невірного L3Out.'
        },
        {
          term: 'Асиметричний дроп фаєрвола між двома Border Leaf (`Node 115` vs `116`)',
          detail: 'Коли вихідний `SYN` іде через `Node 115` -> `FW-1`, а відповідь `SYN-ACK` повертається через `FW-2` -> `Node 116` без синхронізації стану сесій, фаєрвол негайно скидає зʼєднання.'
        }
      ],
      architectureDetails: [
        {
          title: 'Візуалізація затінення класифікації LPM та асиметричного трикутника',
          detail:
            'Патологія 1 (LPM Shadowing) і Патологія 2 (Asymmetric Firewall Triangle):\n```\nLPM SHADOWING IN VRF-PROD:\n  EXTEPG-CORP-WAN : 172.16.0.0/12  (CON-WAN-TO-WEB: TCP/443)  <-- Shadowed for .50.0/24!\n  EXTEPG-PARTNER  : 172.16.50.0/24 (CON-PARTNER-SSH: TCP/22) <-- LPM picks this; 443 DROPPED!\n\nASYMMETRIC FIREWALL TRIANGLE:\n  [EPG-WEB] -> [Node 111] -> [BL-105] -> [FW-1] -> [External]  (SYN)\n  [EPG-WEB] <- [Node 111] <- [BL-106] <- [FW-2] <- [External]  (SYN-ACK dropped by FW-2!)\n```'
        },
        {
          title: 'Швидка перевірка Encap, ARP і зворотного шляху без здогадок',
          detail: 'На `Node 115` запустіть `show interface ethernet 1/47.3901` і `show ip arp vrf TEN-PRODUCTION:VRF-PROD`. Стан ARP `Incomplete` для `10.254.1.1` однозначно вказує на незбіг L2 VLAN / `VP-L3OUT-STATIC`, а не на таймери BGP.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед додаванням вузького `/24` із `import-security` у `VRF-PROD` зберіть усі наявні `/0`, `/12`, `/16` у `moquery -c l3extSubnet`, щоб перевірити успадковані контракти. Операційний ризик: новий `/24` без копіювання базових контрактів негайно відсікає трафік для цієї підмережі через пріоритет LPM.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо додавання `EXTEPG-PARTNER` (`172.16.50.0/24`) зламало `TCP/443`, привʼяжіть `CON-WAN-TO-WEB` до `EXTEPG-PARTNER` або вилучіть `172.16.50.0/24`, щоб LPM миттєво повернув класифікацію на `EXTEPG-CORP-WAN`.'
        }
      ],
      cliTitles: [
        'Виявлення перекриття CIDR External EPG і помилок F1426 на APIC (Simulated evidence)',
        'Перевірка інкапсуляції субінтерфейсу, ARP та лічильників zoning-rule на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` виявляє `172.16.50.0/24` у `EXTEPG-PARTNER`, що затінює `172.16.0.0/12` (або помилку `F1426` при дублюванні). На `ALPHA-BL-105` `show ip arp` перевіряє `10.254.1.1` (`Incomplete` вказує на хибний VLAN), а `show zoning-rule` показує дропи для затіненого `pcTag`.',
      comparisonTable: {
        title: 'Ознаки збоїв класифікації, інкапсуляції та асиметрії',
        headers: ['Тип збою', 'Індикатор CLI / APIC', 'Першопричина', 'Виправлення'],
        rows: [
          ['Затінення CIDR через LPM', '`actrl prefix` дає інший `pcTag` для `/24`', 'Вузький `/24` не має контракту широкого `/12`', 'Додати потрібні контракти до `/24` ExtEPG'],
          ['Дублікат `import-security` CIDR', 'Помилка APIC `F1426`', 'Два ExtEPG в одному VRF мають однаковий CIDR', 'Прибрати дублікат або розділити VRF'],
          ['Хибний VLAN Encap (`3901` vs `3902`)', '`show ip arp` `Incomplete`; BGP `Active`', 'Незбіг тегу 802.1Q чи пропуск у `VP-L3OUT-STATIC`', 'Узгодити `encap` на обох кінцях і пул VLAN'],
          ['Відсутній зворотний шлях', 'Піри бачать `SYN`, ACI не бачить `SYN-ACK`', 'Немає `fvRsBDToOut` чи маршруту на WAN', 'Додати `fvRsBDToOut` + `public` BD і перевірити WAN RIB'],
          ['Асиметричний дроп фаєрвола', '`SYN` іде через `BL-105`; `SYN-ACK` через `FW-2`', 'ECMP по двох BL на несинхронізовані FW', 'Використати HA VIP `ext-svi` або змістити `LP`/`MED`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Додавання EXTEPG-PARTNER (172.16.50.0/24) для SSH миттєво ламає існуючий доступ TCP/443 із 172.16.50.10 до EPG-WEB',
          causes: [
            'До додавання `EXTEPG-PARTNER` адреса `172.16.50.10` збігалася з `EXTEPG-CORP-WAN` (`172.16.0.0/12`) і використовувала `CON-WAN-TO-WEB` (`TCP/443`).',
            'Доданий `/24` (`import-security`) через VRF-wide **LPM** перехопив `172.16.50.10` до `EXTEPG-PARTNER`, який споживає лише `SSH`.'
          ],
          resolution: [
            'Привʼяжіть `CON-WAN-TO-WEB` (`TCP/443`) до `EXTEPG-PARTNER` (або використайте наслідування контрактів) і перевірте `show zoning-rule` для `TCP/22` та `TCP/443`.'
          ]
        },
        {
          symptom: 'eBGP до WAN-RTR-01 лишається в Active/Connect і ARP для 10.254.1.1 у стані Incomplete попри up/up на Eth1/47',
          causes: [
            'Розбіжність тегу 802.1Q (`vlan-3901` проти `3910` або нетегованого `l3-port`) між `l3extRsPathL3OutAtt` і субінтерфейсом `WAN-RTR-01`.',
            'Відсутність `vlan-3901` у `VP-L3OUT-STATIC` або незавершений ланцюжок `IFP-BL-WAN` -> `IPG-L3OUT-WAN` -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP`.'
          ],
          resolution: [
            'Перевірте `show interface ethernet 1/47.3901` і `show ip arp vrf TEN-PRODUCTION:VRF-PROD` на `Node 115`.',
            'Узгодьте однаковий тег 802.1Q VLAN на `WAN-RTR-01` і `ALPHA-BL-105` та перевірте `VP-L3OUT-STATIC`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому створення нового External EPG із `172.16.50.0/24` (`import-security`) здатне миттєво покласти інший порт (`TCP/443`), уже дозволений для `172.16.0.0/12`?',
          a: 'B1-B2: Через дію Longest Prefix Match на рівні всього VRF вужчий `/24` перехоплює класифікацію у `/12`, відкидаючи всі порти, які явно не привʼязані до нового External EPG. Деталі Senior: Пакет отримує лише один `pcTag`; контракти ширшого `EXTEPG-CORP-WAN` не обʼєднуються автоматично з `EXTEPG-PARTNER` без явної привʼязки чи наслідування. Уточнення: Що буде при однаковій масці `/24` у двох External EPG? APIC видасть помилку `F1426`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Якщо порт `Eth1/47` у стані `up/up` на `ALPHA-BL-105`, яка команда CLI найшвидше розмежує помилку VLAN-інкапсуляції від помилки налаштувань BGP?',
          a: 'B1-B2: `show ip arp vrf TEN-PRODUCTION:VRF-PROD`: якщо ARP у стані `Incomplete`, проблема в тегуванні VLAN (`vlan-3901`) або пулі домену, а не в BGP. Деталі Senior: Без успішного ARP TCP/179 не встановиться; `Incomplete` + нуль Rx на `eth1/47.3901` вказує на L2-інкапсуляцію, а `COMPLETE` ARP + `BGP Active` — на ASN, MD5 або TTL multihop. Уточнення: Чи підтримує `sub-interface` нетегований трафік? Ні, для нетегованих лінків використовуйте `l3-port`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як відловити плаваючий збій, коли `show ip route` і `show zoning-rule` чисті, але половина TCP-сесій через `FW-ALPHA-HA` падає?',
          a: 'B1-B2: Перевірте асиметрію маршрутизації між `ALPHA-BL-105` і `ALPHA-BL-106`, порівнявши ECMP next-hop на `Node 111` зі зворотним шляхом фаєрвола. Деталі Senior: Якщо `Node 111` балансує `SYN` на `Node 115` (`FW-1`), а відповідь повертається через `FW-2`/`Node 116` без синхронізації стану, сесія рветься; перевіряйте `show ip arp` VIP і зміщуйте `LP`/`pref`. Уточнення: Який інструмент ASIC показує точний шлях і дроп конкретного пакета? `ELAM` (`vsh_lc`) або `ftriage` з APIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Інженер хоче обмежити партнера `172.16.50.0/24` лише портом `TCP/22` через `EXTEPG-PARTNER`, заблокувавши `TCP/443`, дозволений для `172.16.0.0/12`. Чи спрацює тут LPM і які є підводні камені?',
          a: 'B1-B2: Так, LPM перекриє `/12` вужчим `/24`, тож `EXTEPG-PARTNER` отримає лише `TCP/22`, за винятком контрактів, успадкованих через `vzAny` або `Preferred Group`. Деталі Senior: `172.16.50.0/24` отримає окремий `pcTag` `EXTEPG-PARTNER` без `CON-WAN-TO-WEB`, але якщо у `VRF-PROD` активний `vzAny` чи `Preferred Group`, він усе одно пошириться на новий External EPG, доки його не перевірити явно. Уточнення: Як перевірити підсумкові правила? `show system internal actrl prefix` і `show zoning-rule`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика затінення LPM, невірного VLAN Encap та асиметрії фаєрвола',
        objectives: [
          'Відтворити і виправити перехоплення `pcTag` через LPM (`/24` проти `/12`) у `VRF-PROD`.',
          'Перевірити `Incomplete` ARP і лічильники `show interface` при невідповідності `vlan-3901`.'
        ],
        steps: [
          'Зберіть усі `l3extSubnet` у `TEN-PRODUCTION` через `moquery` і виявіть перетин `/24` та `/12`.',
          'Перевірте `show system internal actrl prefix` на `Node 115` до і після привʼязки `CON-WAN-TO-WEB`.',
          'Перевірте `show ip arp` і `show interface ethernet 1/47.3901` для `10.254.1.1`.'
        ]
      }
    },
    {
      title: 'Diagnostyka: nakładające się CIDR External EPG (0.0.0.0/0 vs /24), błędny VLAN Encap, brak trasy powrotnej i asymetria zapory',
      designBrief:
        'Rozwiązuj ukryte awarie płaszczyzny danych wywołane przesłanianiem LPM w External EPG, niezgodnością VLAN w VP-L3OUT-STATIC, brakiem trasy powrotnej oraz asymetrycznym zrzucaniem na dwóch Border Leaf.',
      overview:
        'Nawet gdy sesje BGP są `Established`, trasy zainstalowane, a kontrakty przypięte, ruch północ-południe może cicho przepadać wskutek czterech patologii: (1) **nakładających się CIDR External EPG** (przesłanianie `/12` przez węższe `/24` w LPM lub kolizja identycznych CIDR), (2) **błędnego tagu VLAN Encap** (`vlan-3901` vs `3902`), (3) **braku ścieżki powrotnej** na routerach zewnętrznych oraz (4) **asymetrycznego dropu zapory** między `Node 115` a `Node 116`.',
      keyConcepts: [
        {
          term: 'Nakładające się CIDR External EPG i niezamierzone przesłanianie LPM',
          detail: 'Jeśli `EXTEPG-CORP-WAN` ma `172.16.0.0/12` (`CON-WAN-TO-WEB` `TCP/443`), a nowy `EXTEPG-PARTNER` dostanie `172.16.50.0/24` tylko z `SSH`, to `/24` przez **LPM** przechwytuje `172.16.50.10` i natychmiast zrywa `TCP/443`! Identyczny CIDR w dwóch External EPG tego samego VRF wywołuje błąd `F1426`.'
        },
        {
          term: 'Błędny VLAN Encap (`vlan-3901` vs `3902`) i niezgodność MTU',
          detail: 'Gdy `WAN-RTR-01` taguje inny VLAN lub brakuje VLAN w `VP-L3OUT-STATIC`, port fizyczny pozostaje `up/up`, ale `show ip arp` pokazuje `Incomplete`, a BGP i BFD nie wymieniają żadnej ramki.'
        },
        {
          term: 'Routing jednostronny i brak trasy powrotnej na partnerach zewnętrznych',
          detail: 'Przychodzący `SYN` z `172.16.50.10` dociera do `EPG-WEB`, lecz `SYN-ACK` nie wraca, jeśli `WAN-RTR-02` nie zna `10.101.1.0/24` lub `BD-WEB-101` podpięto do niewłaściwego L3Out.'
        },
        {
          term: 'Asymetryczne odrzucanie na zaporze między Border Leafami (`Node 115` vs `116`)',
          detail: 'Gdy wychodzący `SYN` idzie przez `Node 115` -> `FW-1`, a odpowiedź `SYN-ACK` wraca przez `FW-2` -> `Node 116` bez synchronizacji stanu sesji, zapora natychmiast zrywa połączenie.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wizualizacja przesłaniania klasyfikacji LPM oraz asymetrycznego trójkąta',
          detail:
            'Patologia 1 (LPM Shadowing) i Patologia 2 (Asymmetric Firewall Triangle):\n```\nLPM SHADOWING IN VRF-PROD:\n  EXTEPG-CORP-WAN : 172.16.0.0/12  (CON-WAN-TO-WEB: TCP/443)  <-- Shadowed for .50.0/24!\n  EXTEPG-PARTNER  : 172.16.50.0/24 (CON-PARTNER-SSH: TCP/22) <-- LPM picks this; 443 DROPPED!\n\nASYMMETRIC FIREWALL TRIANGLE:\n  [EPG-WEB] -> [Node 111] -> [BL-105] -> [FW-1] -> [External]  (SYN)\n  [EPG-WEB] <- [Node 111] <- [BL-106] <- [FW-2] <- [External]  (SYN-ACK dropped by FW-2!)\n```'
        },
        {
          title: 'Szybka weryfikacja Encap, ARP i ścieżki powrotnej bez zgadywania',
          detail: 'Na `Node 115` uruchom `show interface ethernet 1/47.3901` oraz `show ip arp vrf TEN-PRODUCTION:VRF-PROD`. Stan ARP `Incomplete` dla `10.254.1.1` jednoznacznie wskazuje na błąd L2 VLAN / `VP-L3OUT-STATIC`, a nie na timery BGP.'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed dodaniem węższego `/24` z `import-security` w `VRF-PROD` pobierz wszystkie istniejące `/0`, `/12`, `/16` przez `moquery -c l3extSubnet`, aby sprawdzić dziedziczone kontrakty. Ryzyko operacyjne: nowy `/24` bez przeniesienia kontraktów bazowych natychmiast odcina ruch dla tej podsieci przez pierwszeństwo LPM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli dodanie `EXTEPG-PARTNER` (`172.16.50.0/24`) przerwało `TCP/443`, przypnij `CON-WAN-TO-WEB` do `EXTEPG-PARTNER` albo usuń `172.16.50.0/24`, aby LPM natychmiast przywrócił klasyfikację do `EXTEPG-CORP-WAN`.'
        }
      ],
      cliTitles: [
        'Wykrywanie nakładających się CIDR External EPG i błędów F1426 na APIC (Simulated evidence)',
        'Weryfikacja enkapsulacji podinterfejsu, ARP i liczników zoning-rule na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` ujawnia `172.16.50.0/24` w `EXTEPG-PARTNER` przesłaniający `172.16.0.0/12` (lub błąd `F1426` przy duplikacie). Na `ALPHA-BL-105` `show ip arp` bada `10.254.1.1` (`Incomplete` potwierdza zły VLAN), a `show zoning-rule` wskazuje dropy dla przesłoniętego `pcTag`.',
      comparisonTable: {
        title: 'Sygnatury awarii klasyfikacji, enkapsulacji oraz asymetrii',
        headers: ['Typ błędu', 'Wskaźnik CLI / APIC', 'Przyczyna źródłowa', 'Naprawa'],
        rows: [
          ['Przesłanianie CIDR przez LPM', '`actrl prefix` daje inny `pcTag` dla `/24`', 'Węższe `/24` nie ma kontraktu szerszego `/12`', 'Przypnij wymagane kontrakty do `/24` ExtEPG'],
          ['Duplikat `import-security` CIDR', 'Błąd APIC `F1426`', 'Dwa ExtEPG w tym samym VRF mają identyczny CIDR', 'Usuń duplikat lub rozdziel VRF-y'],
          ['Błędny VLAN Encap (`3901` vs `3902`)', '`show ip arp` `Incomplete`; BGP `Active`', 'Niezgodny tag 802.1Q lub brak w `VP-L3OUT-STATIC`', 'Uzgodnij `encap` po obu stronach i pulę VLAN'],
          ['Brak trasy powrotnej', 'Partner widzi `SYN`, ACI nie widzi `SYN-ACK`', 'Brak `fvRsBDToOut` lub trasy po stronie WAN', 'Dodaj `fvRsBDToOut` + `public` BD i sprawdź WAN RIB'],
          ['Asymetryczny drop zapory', '`SYN` idzie przez `BL-105`; `SYN-ACK` przez `FW-2`', 'ECMP na dwóch BL do niesynchronizowanych FW', 'Użyj HA VIP `ext-svi` lub zmień `LP`/`MED`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dodanie EXTEPG-PARTNER (172.16.50.0/24) dla SSH natychmiast zrywa działający dostęp TCP/443 z 172.16.50.10 do EPG-WEB',
          causes: [
            'Przed dodaniem `EXTEPG-PARTNER` host `172.16.50.10` wpadał do `EXTEPG-CORP-WAN` (`172.16.0.0/12`) i korzystał z `CON-WAN-TO-WEB` (`TCP/443`).',
            'Dodane `/24` (`import-security`) przez VRF-wide **LPM** przejęło `172.16.50.10` do `EXTEPG-PARTNER`, który ma przypięty jedynie `SSH`.'
          ],
          resolution: [
            'Przypnij `CON-WAN-TO-WEB` (`TCP/443`) do `EXTEPG-PARTNER` (lub użyj dziedziczenia kontraktów) i sprawdź `show zoning-rule` dla `TCP/22` oraz `TCP/443`.'
          ]
        },
        {
          symptom: 'eBGP do WAN-RTR-01 pozostaje w Active/Connect, a ARP dla 10.254.1.1 ma stan Incomplete mimo up/up na Eth1/47',
          causes: [
            'Niezgodny tag 802.1Q (`vlan-3901` vs `3910` albo nietagowany `l3-port`) między `l3extRsPathL3OutAtt` i podinterfejsem `WAN-RTR-01`.',
            'Brak `vlan-3901` w `VP-L3OUT-STATIC` albo brak pełnego łańcucha `IFP-BL-WAN` -> `IPG-L3OUT-WAN` -> `AEP-BORDER-WAN` -> `L3DOM-WAN-BGP`.'
          ],
          resolution: [
            'Sprawdź `show interface ethernet 1/47.3901` oraz `show ip arp vrf TEN-PRODUCTION:VRF-PROD` na `Node 115`.',
            'Uzgodnij identyczny tag 802.1Q VLAN na `WAN-RTR-01` i `ALPHA-BL-105` oraz sprawdź pulę `VP-L3OUT-STATIC`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego utworzenie nowego External EPG z `172.16.50.0/24` (`import-security`) potrafi natychmiast zerwać ruch na innym porcie (`TCP/443`) dozwolonym już dla `172.16.0.0/12`?',
          a: 'B1-B2: Ponieważ Longest Prefix Match działa w obrębie całego VRF, węższe `/24` przejmuje klasyfikację od `/12`, zrzucając wszystkie porty nieprzypisane jawnie do nowego External EPG. Szczegóły Senior: Pakiet dostaje dokładnie jeden `pcTag`; kontrakty szerszego `EXTEPG-CORP-WAN` nie łączą się automatycznie z `EXTEPG-PARTNER` bez jawnego powiązania lub dziedziczenia. Dopytanie: Co przy identycznej masce `/24` w dwóch External EPG? APIC zgłasza błąd `F1426`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Gdy port `Eth1/47` jest `up/up` na `ALPHA-BL-105`, jakie polecenie CLI najszybciej oddzieli błąd enkapsulacji VLAN od błędu konfiguracji BGP?',
          a: 'B1-B2: `show ip arp vrf TEN-PRODUCTION:VRF-PROD`: stan `Incomplete` oznacza problem z tagowaniem VLAN (`vlan-3901`) lub pulą domeny, a nie z BGP. Szczegóły Senior: Bez ARP sesja TCP/179 nie powstanie; `Incomplete` + zero Rx na `eth1/47.3901` wskazuje na enkapsulację L2, podczas gdy `COMPLETE` ARP + `BGP Active` — na ASN, MD5 lub TTL multihop. Dopytanie: Czy `sub-interface` obsługuje ruch nietagowany? Nie, dla łącz nietagowanych używaj `l3-port`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak namierzyć nieregularną awarię, gdy `show ip route` i `show zoning-rule` wyglądają poprawnie, a połowa sesji TCP przez `FW-ALPHA-HA` upada?',
          a: 'B1-B2: Podejrzewaj asymetrię routingu między `ALPHA-BL-105` a `ALPHA-BL-106`, porównując next-hopy ECMP na `Node 111` ze ścieżką powrotną zapory. Szczegóły Senior: Gdy `Node 111` wysyła `SYN` przez `Node 115` (`FW-1`), a odpowiedź wraca przez `FW-2`/`Node 116` bez synchronizacji stanu, sesja jest zrywana; sprawdź `show ip arp` VIP i ustaw preferencję `LP`/`pref`. Dopytanie: Jakie narzędzie ASIC pokaże dokładną ścieżkę i zrzut konkretnego pakietu? `ELAM` (`vsh_lc`) albo `ftriage` z APIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Inżynier chce ograniczyć partnera `172.16.50.0/24` tylko do `TCP/22` przez `EXTEPG-PARTNER`, blokując `TCP/443` dozwolone dla `172.16.0.0/12`. Czy LPM tu pomoże i na co trzeba uważać?',
          a: 'B1-B2: Tak, LPM przykryje `/12` węższym `/24`, więc `EXTEPG-PARTNER` dostanie tylko `TCP/22`, z zastrzeżeniem kontraktów dziedziczonych przez `vzAny` lub `Preferred Group`. Szczegóły Senior: `172.16.50.0/24` otrzyma wyłączny `pcTag` `EXTEPG-PARTNER` bez `CON-WAN-TO-WEB`, lecz jeśli w `VRF-PROD` działa `vzAny` albo `Preferred Group`, obejmie on również nowy External EPG. Dopytanie: Jak zweryfikować wynikowe reguły? `show system internal actrl prefix` i `show zoning-rule`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka przesłaniania LPM, błędnego VLAN Encap i asymetrii zapory',
        objectives: [
          'Odtworzyć i naprawić przejęcie `pcTag` przez LPM (`/24` vs `/12`) w `VRF-PROD`.',
          'Zweryfikować `Incomplete` ARP oraz liczniki `show interface` przy niezgodności `vlan-3901`.'
        ],
        steps: [
          'Pobierz wszystkie `l3extSubnet` w `TEN-PRODUCTION` przez `moquery` i wskaż nakładanie `/24` oraz `/12`.',
          'Sprawdź `show system internal actrl prefix` na `Node 115` przed oraz po podpięciu `CON-WAN-TO-WEB`.',
          'Zweryfikuj `show ip arp` i `show interface ethernet 1/47.3901` dla `10.254.1.1`.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. aci5d3-l3out-verification-cmd-evidence-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-l3out-verification-cmd-evidence-matrix',
    {
      title: 'Довідник команд і доказів для Border Leaf та APIC (show bgp ipv4 unicast vrf, show ip route vrf, show zoning-rule, MO Queries)',
      designBrief:
        'Зберіть повний регламент перевірки APIC moquery та Border/Compute Leaf CLI по всіх шести етапах L3Out: обʼєкти політик, BGP/OSPF, RIB, конкретні підмережі, TCAM zoning-rule та ftriage.',
      overview:
        'Професійна експлуатація ACI вимагає доводити працездатність кожного L3Out відтворюваними **доказами на рівні control plane, RIB, класифікації та апаратного TCAM**, а не лише зеленим індикатором у GUI. Цей підсумковий посібник зіставляє кожен із шести етапів `L3OUT-WAN-BGP` (`VRF-PROD`, `ALPHA-BL-105/106`, `ALPHA-LEAF-101`) із точними запитами **`moquery`**, **CLI-командами комутаторів** та **трасуванням `ftriage`**.',
      keyConcepts: [
        {
          term: 'Етапи 1–2: APIC MIT (`moquery`) і розгортання політик',
          detail: 'Запити `moquery` на `APIC-ALPHA-01` доводять цілісність логічного задуму: `l3extOut`, `l3extRsEctx`, `l3extRsL3DomAtt`, `l3extRsNodeL3OutAtt`, `l3extRsPathL3OutAtt`, `l3extSubnet`, `fvRsBDToOut`, `bgpRRNodePEp` та `faultInst`.'
        },
        {
          term: 'Етап 3: Протоколи Border Leaf і міжфабричний MP-BGP RIB',
          detail: 'На `ALPHA-BL-105/106` перевіряють `show bgp ipv4 unicast summary vrf`, `advertised-routes`, `received-routes`, `show ip ospf neighbors` і `show ip route vrf`, а на `ALPHA-LEAF-101` (`Node 111`) підтверджують отримання маршрутів через Spine MP-BGP.'
        },
        {
          term: 'Етапи 4–5: Конкретні підмережі (`actrlPfxEntry`) і TCAM (`show zoning-rule`)',
          detail: 'Отримавши числовий `scope` (`VNID`) VRF через `show vrf TEN-PRODUCTION:VRF-PROD`, перевіряйте `show system internal actrl prefix vrf` (`pcTag` для External EPG) та `show zoning-rule scope <vrf-vnid>` / `show zoning-filter`.'
        },
        {
          term: 'Етап 6: Просування, ARP та наскрізне трасування `ftriage` / `ELAM`',
          detail: 'Переконайтеся в `COMPLETE` ARP (`show ip arp vrf`), стані `BFD` (`show bfd neighbors`), перегляньте `packet-log deny` та виконайте **`ftriage route`** на APIC для наскрізної перевірки пакетів через ASIC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Шестиетапний конвеєр перевірки та доказових команд',
          detail:
            'Повна послідовність аудиту для EuroForge `L3OUT-WAN-BGP` (`TEN-PRODUCTION:VRF-PROD`):\n```\nSTAGE                     APIC / LEAF TARGET       PRIMARY VERIFICATION COMMAND\n----------------------------------------------------------------------------------------------------------\n1. Route Advertisement    BL-105 (Node 115)        show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes\n2. Route Acceptance       BL-105 (Node 115)        show bgp ipv4 unicast neighbors 10.254.1.1 received-routes\n3. Route Installation     BL-105 + Leaf 111        show ip route vrf TEN-PRODUCTION:VRF-PROD\n4. ExtEPG Classification  BL-105 + Leaf 111        show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD\n5. Security Policy        BL-105 + Leaf 111        show zoning-rule scope <vrf-vnid> | show zoning-filter\n6. Forwarding / Drop      APIC + BL-105            show ip arp vrf / packet-log deny / ftriage route\n```'
        },
        {
          title: 'Розшифровка `sclass` / `pcTag` і `scope` VNID на комутаторах',
          detail: 'Команда `show zoning-rule scope <vrf-vnid>` працює виключно з числовими ідентифікаторами (`2818049` для `VRF-PROD`, `49154` для `EXTEPG-CORP-WAN`, `16386` для `EPG-WEB`). Отримуйте їх через `moquery -c l3extInstP` і `moquery -c fvAEPg` (`| grep pcTag`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: збирайте read-only докази на ОБОХ `ALPHA-BL-105` і `ALPHA-BL-106` плюс щонайменше одному compute leaf (`Node 111`) для підтвердження симетрії. Операційний ризик: важкий `debug` або невідфільтрований `ELAM` під час перевантаження CPU створює зайве навантаження на контролер комутатора — починайте з `show`, `moquery` і `packet-log deny`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: команди `moquery`, `show` та `ftriage` не змінюють стан фабрики; якщо на `Node 115` вмикався `ELAM` (`vsh_lc`) або тимчасовий фільтр логування, обовʼязково виконайте `reset` ELAM і приберіть тимчасові діагностичні фільтри після завершення.'
        }
      ],
      cliTitles: [
        'Збір доказів APIC MO: обʼєкти L3Out, pcTag, VRF Scope і помилки (Simulated evidence)',
        'Комплексна перевірка на Border Leaf ALPHA-BL-105 та Compute Leaf ALPHA-LEAF-101 (Simulated evidence)',
        'Приклад наскрізного трасування пакета північ-південь через APIC ftriage (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` повертає `VRF-PROD` `scope: 2818049`, `EXTEPG-CORP-WAN` `pcTag: 49154`, `EPG-WEB` `pcTag: 16386` та нуль аварій. `Node 115` підтверджує `Established` BGP, `172.16.0.0/12` у RIB і `actrl prefix`, `permit` у `show zoning-rule`, а `ftriage route` успішно простежує шлях `Node 115` -> spine -> `Node 111`.',
      comparisonTable: {
        title: 'Шестиетапна матриця доказів перевірки ACI L3Out',
        headers: ['Етап', 'Запит APIC MO', 'CLI Border/Compute Leaf', 'Ознака успіху'],
        rows: [
          ['1. Route Advertisement', '`fvSubnet` (`public`) + `fvRsBDToOut`', '`show bgp ... advertised-routes`', '`10.101.1.0/24` оголошено до `WAN-RTR-01`'],
          ['2. Route Acceptance', '`l3extOut` `enforceRtctrl` + `rtctrlProfile`', '`show bgp ... received-routes` + `show route-map`', '`172.16.0.0/12` пропущено вхідною політикою'],
          ['3. Route Installation', '`bgpRRNodePEp` + `bgpInstPol`', '`show ip route vrf` (`BL-105` і `Leaf-111`)', '`172.16.0.0/12` в RIB на BL і Compute'],
          ['4. ExtEPG Classification', '`l3extSubnet` (`import-security`)', '`show system internal actrl prefix vrf`', '`172.16.0.0/12` -> `pcTag 49154` в ASIC'],
          ['5. Security Policy', '`vzBrCP` + `fvRsCons`/`fvRsProv`', '`show zoning-rule scope <vnid>`', '`permit` `49154` <-> `16386` (`TCP/443`)'],
          ['6. Forwarding', '`faultInst` порожній', '`show ip arp vrf` / `ftriage route`', 'ARP `COMPLETE`, `ftriage` досягає виходу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер виконує show zoning-rule на ALPHA-BL-105 і не бачить правила для EXTEPG-CORP-WAN (pcTag 49154), хоча CON-WAN-TO-WEB привʼязаний',
          causes: [
            'У `show zoning-rule scope <vnid>` передано хибний VRF `scope` (`VRF-DEV` замість `VRF-PROD`).',
            'Політика або `EPG-WEB` не розгорнуті на `Node 115`, оскільки `EPG-WEB` існує лише на `Node 111` (оптимізація `Policy Compression` застосовує правило на `Node 111`).'
          ],
          resolution: [
            'Перевірте точний `scope` VNID через `show vrf TEN-PRODUCTION:VRF-PROD` / `moquery -c fvCtx` і виконайте `show zoning-rule scope <vnid>` на ОБОХ `Node 115` та `Node 111`.'
          ]
        },
        {
          symptom: 'ftriage route зупиняється на ALPHA-BL-105 із повідомленням про security drop, попри наявність CON-WAN-TO-WEB',
          causes: [
            'Вхідний IP потрапив під інший `import-security` CIDR через LPM (`EXTEPG-PARTNER` `172.16.50.0/24`) або фільтр контракту має невірні порти/`Reverse Filter Ports`.',
            '`ftriage` запущено з некоректним параметром вхідного інтерфейсу `-ii` або контекстом VRF.'
          ],
          resolution: [
            'Перевірте фактичний `pcTag` для `172.16.50.10` у `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`.',
            'Звірте цей `pcTag` у `show zoning-rule scope <vnid>` та `show zoning-filter`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show zoning-rule` на `ALPHA-BL-105` (`Node 115`) може НЕ показувати окремого правила між `EXTEPG-CORP-WAN` і `EPG-WEB`, хоча трафік працює?',
          a: 'B1-B2: Оскільки ACI завантажує контракти EPG переважно на ті комутатори, де ці EPG розгорнуті — якщо `EPG-WEB` живе на `Node 111`, перевірка політики часто виконується на `Node 111`, а не на `Node 115`! Деталі Senior: Оптимізація TCAM (`Policy Compression`) означає, що `Node 115` інкапсулює `sclass` `49154` в iVXLAN без виставленого біта Policy Applied, а `Node 111` застосовує `zoning-rule` локально. Завжди перевіряйте `show zoning-rule` на ОБОХ вузлах! Уточнення: Який `sclass` несе заголовок iVXLAN з `Node 115` на `Node 111`? `pcTag` `EXTEPG-CORP-WAN` (`49154`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Як перетворити назви `VRF-PROD` і `EXTEPG-CORP-WAN` у числові значення `scope` та `pcTag` для `show zoning-rule`?',
          a: 'B1-B2: Запустіть `show vrf TEN-PRODUCTION:VRF-PROD` на комутаторі (або `moquery -c fvCtx`) для `scope` VNID і `moquery -c l3extInstP` / `fvAEPg` на APIC для `pcTag`. Деталі Senior: Комутаторні команди TCAM оперують виключно цілочисельними ID (`2818049`, `49154`, `16386`). Попередній збір цих ID через `moquery` усуває плутанину при розборі `packet-log deny`. Уточнення: Який діапазон `pcTag` свідчить про глобальні/спільні контракти? Нижчі зарезервовані глобальні значення (`< 16384`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що показує `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`, чого не може показати `show ip route`?',
          a: 'B1-B2: `show ip route` відображає лише маршрутизацію (`next-hop`), тоді як `actrl prefix` показує, який `pcTag` External EPG призначається в апаратному TCAM кожному зовнішньому префіксу для контрактів. Деталі Senior: Якщо `import-security` пропущений або затінений іншим `/24`, `show ip route` виглядає бездоганно, а `actrl prefix` миттєво розкриває відсутній чи чужий `pcTag`. Уточнення: Чи присутній `actrl prefix` і на compute-листі (`Node 111`)? Так, коли туди розгортаються контракти з `EXTEPG-CORP-WAN`.',
          difficulty: 'Senior'
        },
        {
          q: 'Готуючи аудиторський пакет після перемикання L3Out у продакшні, як розмежовувати Simulated evidence і живу перевірку та як довести проходження трафіку без простою?',
          a: 'B1-B2: На етапі проєктування чесно позначайте макети як `Simulated evidence (Device tested: 0)`, а після перемикання фіксуйте живі `moquery`, `show bgp`, `show ip route`, `actrl prefix`, `show zoning-rule` і `ftriage route`. Деталі Senior: Неінтрузивний пакет команд підтверджує всі 6 етапів без втручання в data plane, а `ftriage` простежує конкретний 5-кортеж через ASIC без ризиків `debug ip packet` для CPU. Уточнення: Чому `ftriage` безпечніший за `debug ip packet`? Він використовує апаратні лічильники/ELAM, не навантажуючи CPU супервізора.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Формування повного 6-етапного пакета аудиту L3Out для EuroForge',
        objectives: [
          'Зібрати узгоджені докази `moquery`, `show bgp`, `show ip route`, `actrl prefix` і `show zoning-rule` з `APIC-ALPHA-01`, `Node 115` та `Node 111`.',
          'Зіставити числові `VRF VNID` та `pcTag` (`49154`, `16386`) із логічними обʼєктами APIC.'
        ],
        steps: [
          'Запустіть пакет запитів `moquery`, щоб зафіксувати `VRF-PROD` `scope`, `EXTEPG-CORP-WAN` `pcTag` і `EPG-WEB` `pcTag`.',
          'Виконайте набір CLI на `Node 115` і `Node 111` для звірки синхронізованих RIB і правил TCAM.',
          'Запустіть `ftriage route` для `172.16.50.10 -> 10.101.1.10:443`, підтвердивши наскрізну маршрутизацію.'
        ]
      }
    },
    {
      title: 'Zestaw komend i dowodów weryfikacyjnych Border Leaf oraz APIC (show bgp ipv4 unicast vrf, show ip route vrf, show zoning-rule, MO Queries)',
      designBrief:
        'Skonsoliduj pełny podręcznik dowodowy APIC moquery i CLI przełączników Border/Compute Leaf dla wszystkich sześciu etapów L3Out: obiekty polityk, BGP/OSPF, RIB, podsieci konkretne, reguły TCAM zoning-rule oraz ftriage.',
      overview:
        'Profesjonalna inżynieria ACI wymaga potwierdzania każdej zmiany L3Out powtarzalnymi **dowodami w płaszczyźnie sterowania, tablicy RIB, klasyfikacji oraz sprzętowym TCAM**, a nie jedynie zielonym wskaźnikiem zdrowia w APIC GUI. Ten zamykający podręcznik mapuje wszystkie sześć etapów `L3OUT-WAN-BGP` (`VRF-PROD`, `ALPHA-BL-105/106`, `ALPHA-LEAF-101`) na dokładne **zapytania `moquery`**, **polecenia CLI przełączników** oraz **śledzenie `ftriage`**.',
      keyConcepts: [
        {
          term: 'Etapy 1–2: APIC MIT (`moquery`) i wdrożenie konkretnej polityki',
          detail: 'Zapytania `moquery` na `APIC-ALPHA-01` dowodzą spójności logicznej przed sprawdzaniem przełączników: `l3extOut`, `l3extRsEctx`, `l3extRsL3DomAtt`, `l3extRsNodeL3OutAtt`, `l3extRsPathL3OutAtt`, `l3extSubnet`, `fvRsBDToOut`, `bgpRRNodePEp` oraz `faultInst`.'
        },
        {
          term: 'Etap 3: Protokoły Border Leaf i międzyfabryczny RIB MP-BGP',
          detail: 'Na `ALPHA-BL-105/106` weryfikuje się `show bgp ipv4 unicast summary vrf`, `advertised-routes`, `received-routes`, `show ip ospf neighbors` i `show ip route vrf`, a na `ALPHA-LEAF-101` (`Node 111`) potwierdza odbiór tras przez Spine MP-BGP.'
        },
        {
          term: 'Etapy 4–5: Podsieci konkretne (`actrlPfxEntry`) i TCAM (`show zoning-rule`)',
          detail: 'Po odczytaniu liczbowego `scope` (`VNID`) dla VRF przez `show vrf TEN-PRODUCTION:VRF-PROD`, sprawdź `show system internal actrl prefix vrf` (`pcTag` dla External EPG) oraz `show zoning-rule scope <vrf-vnid>` i `show zoning-filter`.'
        },
        {
          term: 'Etap 6: Przekazywanie, ARP i śledzenie end-to-end `ftriage` / `ELAM`',
          detail: 'Potwierdź `COMPLETE` ARP (`show ip arp vrf`), stan `BFD` (`show bfd neighbors`), przejrzyj `packet-log deny` oraz uruchom **`ftriage route`** na APIC, by prześledzić ruch przez ASIC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sześcioetapowy potok weryfikacji i poleceń dowodowych',
          detail:
            'Pełna sekwencja audytu dla EuroForge `L3OUT-WAN-BGP` (`TEN-PRODUCTION:VRF-PROD`):\n```\nSTAGE                     APIC / LEAF TARGET       PRIMARY VERIFICATION COMMAND\n----------------------------------------------------------------------------------------------------------\n1. Route Advertisement    BL-105 (Node 115)        show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes\n2. Route Acceptance       BL-105 (Node 115)        show bgp ipv4 unicast neighbors 10.254.1.1 received-routes\n3. Route Installation     BL-105 + Leaf 111        show ip route vrf TEN-PRODUCTION:VRF-PROD\n4. ExtEPG Classification  BL-105 + Leaf 111        show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD\n5. Security Policy        BL-105 + Leaf 111        show zoning-rule scope <vrf-vnid> | show zoning-filter\n6. Forwarding / Drop      APIC + BL-105            show ip arp vrf / packet-log deny / ftriage route\n```'
        },
        {
          title: 'Odczytywanie `sclass` / `pcTag` i `scope` VNID na przełącznikach',
          detail: 'Polecenie `show zoning-rule scope <vrf-vnid>` operuje wyłącznie na liczbowych identyfikatorach (`2818049` dla `VRF-PROD`, `49154` dla `EXTEPG-CORP-WAN`, `16386` dla `EPG-WEB`). Mapuj nazwy na `pcTag` poleceniami `moquery -c l3extInstP` i `moquery -c fvAEPg` (`| grep pcTag`).'
        },
        {
          title: 'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zbieraj dowody tylko do odczytu na OBU `ALPHA-BL-105` i `ALPHA-BL-106` oraz co najmniej jednym liściu obliczeniowym (`Node 111`), aby potwierdzić symetrię. Ryzyko operacyjne: ciężkie komendy `debug` lub niefiltrowane przechwyty `ELAM` przy wysokim obciążeniu CPU obciążają płaszczyznę sterowania — zaczynaj od `show`, `moquery` i `packet-log deny`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: polecenia `moquery`, `show` i `ftriage` nie zmieniają stanu fabryki; jeśli na `Node 115` włączono `ELAM` (`vsh_lc`) lub tymczasowy filtr logowania, wykonaj `reset` ELAM i usuń tymczasowe filtry diagnostyczne po zakończeniu sesji.'
        }
      ],
      cliTitles: [
        'Zbiór dowodów APIC MO: obiekty L3Out, pcTag, VRF Scope i błędy (Simulated evidence)',
        'Pakiet weryfikacyjny CLI na Border Leaf ALPHA-BL-105 i Compute Leaf ALPHA-LEAF-101 (Simulated evidence)',
        'Przykład śledzenia pakietu północ-południe end-to-end przez APIC ftriage (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` zwraca `VRF-PROD` `scope: 2818049`, `EXTEPG-CORP-WAN` `pcTag: 49154`, `EPG-WEB` `pcTag: 16386` i brak aktywnych błędów. `Node 115` potwierdza `Established` BGP, `172.16.0.0/12` w RIB i `actrl prefix`, `permit` w `show zoning-rule`, a `ftriage route` śledzi ścieżkę `Node 115` -> spine -> `Node 111`.',
      comparisonTable: {
        title: 'Sześcioetapowa matryca dowodowa weryfikacji ACI L3Out',
        headers: ['Etap', 'Zapytanie APIC MO', 'CLI Border/Compute Leaf', 'Oznaka poprawności'],
        rows: [
          ['1. Route Advertisement', '`fvSubnet` (`public`) + `fvRsBDToOut`', '`show bgp ... advertised-routes`', '`10.101.1.0/24` wysłane do `WAN-RTR-01`'],
          ['2. Route Acceptance', '`l3extOut` `enforceRtctrl` + `rtctrlProfile`', '`show bgp ... received-routes` + `show route-map`', '`172.16.0.0/12` przepuszczone przez politykę'],
          ['3. Route Installation', '`bgpRRNodePEp` + `bgpInstPol`', '`show ip route vrf` (`BL-105` i `Leaf-111`)', '`172.16.0.0/12` w RIB na BL i Compute'],
          ['4. ExtEPG Classification', '`l3extSubnet` (`import-security`)', '`show system internal actrl prefix vrf`', '`172.16.0.0/12` -> `pcTag 49154` w ASIC'],
          ['5. Security Policy', '`vzBrCP` + `fvRsCons`/`fvRsProv`', '`show zoning-rule scope <vnid>`', '`permit` `49154` <-> `16386` (`TCP/443`)'],
          ['6. Forwarding', '`faultInst` pusty', '`show ip arp vrf` / `ftriage route`', 'ARP `COMPLETE`, `ftriage` dociera do wyjścia']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier uruchamia show zoning-rule na ALPHA-BL-105 i nie widzi reguły dla EXTEPG-CORP-WAN (pcTag 49154), mimo że CON-WAN-TO-WEB jest powiązany',
          causes: [
            'W `show zoning-rule scope <vnid>` podano błędny `scope` VRF (`VRF-DEV` zamiast `VRF-PROD`).',
            'Polityka lub `EPG-WEB` nie jest wdrożona na `Node 115`, ponieważ `EPG-WEB` rezyduje wyłącznie na `Node 111` (optymalizacja `Policy Compression` przenosi egzekwowanie na `Node 111`).'
          ],
          resolution: [
            'Sprawdź dokładny `scope` VNID przez `show vrf TEN-PRODUCTION:VRF-PROD` / `moquery -c fvCtx` i uruchom `show zoning-rule scope <vnid>` na OBU przełącznikach: `Node 115` oraz `Node 111`.'
          ]
        },
        {
          symptom: 'ftriage route zatrzymuje się na ALPHA-BL-105 z komunikatem security drop mimo obecności CON-WAN-TO-WEB',
          causes: [
            'Źródłowy IP dopasował się do innego CIDR `import-security` przez LPM (`EXTEPG-PARTNER` `172.16.50.0/24`) lub filtr kontraktu ma błędne porty/`Reverse Filter Ports`.',
            '`ftriage` wywołano z nieprawidłowym interfejsem wejściowym `-ii` lub kontekstem VRF.'
          ],
          resolution: [
            'Zweryfikuj faktyczny `pcTag` dla `172.16.50.10` w `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`.',
            'Porównaj ten `pcTag` w `show zoning-rule scope <vnid>` oraz `show zoning-filter`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show zoning-rule` na `ALPHA-BL-105` (`Node 115`) może NIE wyświetlać osobnej reguły między `EXTEPG-CORP-WAN` a `EPG-WEB`, mimo że ruch działa?',
          a: 'B1-B2: Ponieważ ACI pobiera kontrakty EPG głównie na przełączniki, gdzie te EPG są wdrożone — jeśli `EPG-WEB` rezyduje tylko na `Node 111`, egzekwowanie kontraktu wykonuje się na `Node 111`, a nie na `Node 115`! Szczegóły Senior: Optymalizacja TCAM (`Policy Compression`) sprawia, że `Node 115` wysyła w iVXLAN `sclass` `49154` bez bitu Policy Applied, a `Node 111` sprawdza `zoning-rule` lokalnie. Zawsze sprawdzaj `show zoning-rule` na OBU węzłach! Dopytanie: Jaki `sclass` przenosi nagłówek iVXLAN z `Node 115` na `Node 111`? `pcTag` `EXTEPG-CORP-WAN` (`49154`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak przeliczyć nazwy `VRF-PROD` i `EXTEPG-CORP-WAN` na liczbowe wartości `scope` i `pcTag` wymagane przez `show zoning-rule`?',
          a: 'B1-B2: Wykonaj `show vrf TEN-PRODUCTION:VRF-PROD` na przełączniku (lub `moquery -c fvCtx`) dla `scope` VNID oraz `moquery -c l3extInstP` / `fvAEPg` na APIC dla każdego `pcTag`. Szczegóły Senior: Polecenia TCAM na przełącznikach przyjmują wyłącznie liczbowe ID (`2818049`, `49154`, `16386`). Pobranie tych ID przez `moquery` eliminuje pomyłki podczas analizy `packet-log deny`. Dopytanie: Jaki zakres `pcTag` oznacza kontrakty globalne/współdzielone? Niższe zarezerwowane wartości globalne (`< 16384`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co pokazuje `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD`, czego nie pokaże `show ip route`?',
          a: 'B1-B2: `show ip route` pokazuje wyłącznie routing (`next-hop`), natomiast `actrl prefix` ujawnia, jaki `pcTag` External EPG sprzętowy TCAM przypisuje każdemu zewnętrznemu prefiksowi dla kontraktów. Szczegóły Senior: Gdy pominięto `import-security` lub przesłoniło go inne `/24`, `show ip route` jest zielone, a `actrl prefix` od razu wskazuje brakujący lub obcy `pcTag`. Dopytanie: Czy `actrl prefix` istnieje także na liściu obliczeniowym (`Node 111`)? Tak, gdy wdrożono tam kontrakty z `EXTEPG-CORP-WAN`.',
          difficulty: 'Senior'
        },
        {
          q: 'Przygotowując pakiet audytowy po przełączeniu produkcyjnego L3Out, jak oddzielić Simulated evidence od weryfikacji na żywo i udowodnić przejście ruchu bez zakłócania produkcji?',
          a: 'B1-B2: Na etapie projektu wyraźnie oznaczaj przykłady jako `Simulated evidence (Device tested: 0)`, a po wdrożeniu zbierz rzeczywiste `moquery`, `show bgp`, `show ip route`, `actrl prefix`, `show zoning-rule` i `ftriage route`. Szczegóły Senior: Bezpieczne polecenia tylko do odczytu weryfikują wszystkie 6 etapów bez ingerencji w płaszczyznę danych, a `ftriage` śledzi konkretny przepływ przez ASIC bez ryzyka przeciążenia CPU jak przy `debug ip packet`. Dopytanie: Dlaczego `ftriage` jest bezpieczniejsze niż `debug ip packet`? Korzysta ze sprzętowych mechanizmów ELAM bez zalewania CPU nadzorcy.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tworzenie pełnego 6-etapowego pakietu audytowego L3Out dla EuroForge',
        objectives: [
          'Zebrać skorelowane dowody `moquery`, `show bgp`, `show ip route`, `actrl prefix` i `show zoning-rule` z `APIC-ALPHA-01`, `Node 115` i `Node 111`.',
          'Zmapować liczbowe `VRF VNID` i `pcTag` (`49154`, `16386`) na logiczne obiekty APIC.'
        ],
        steps: [
          'Uruchom pakiet zapytań `moquery`, aby zapisać `VRF-PROD` `scope`, `EXTEPG-CORP-WAN` `pcTag` i `EPG-WEB` `pcTag`.',
          'Wykonaj zestaw CLI na `Node 115` i `Node 111`, potwierdzając zsynchronizowane tablice RIB oraz reguły TCAM.',
          'Uruchom `ftriage route` dla `172.16.50.10 -> 10.101.1.10:443`, potwierdzając przekazanie end-to-end.'
        ]
      }
    }
  );
})();
