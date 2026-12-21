// Batch 5D.3 Cisco ACI Expert Masterclass — Module H: VMM, Firewalls & Service Graphs Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, MO class names, object identifiers, protocol names, IP addresses, and acronyms in English.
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
        'Промислова архітектура фабрики Cisco Application Centric Infrastructure (ACI), обʼєктна модель APIC 6.0(x), просування leaf-spine iVXLAN, control plane COOP/IS-IS/MP-BGP, мікросегментація тенантів, маршрутизація L3Out, інтеграція VMM, сервіс-графи PBR, Multi-Pod/Multi-Site NDO та інженерія міграції з Catalyst на ACI.'
    },
    {
      name: 'Cisco ACI: kurs mistrzowski poziomu Expert',
      summary:
        'Produkcyjna architektura fabryki Cisco Application Centric Infrastructure (ACI), model obiektowy APIC 6.0(x), przekazywanie leaf-spine iVXLAN, płaszczyzna sterowania COOP/IS-IS/MP-BGP, mikrosegmentacja dzierżawców, trasowanie L3Out, integracja VMM, grafy usług PBR, Multi-Pod/Multi-Site NDO oraz inżynieria migracji z Catalyst do ACI.'
    }
  );

  regSub(
    'cisco',
    'aci-vmm-firewalls-services',
    {
      name: 'H. VMM, фаєрволи та сервіс-графи (Service Graphs)',
      summary:
        'Інтеграція VMware vCenter VMM, динамічний розподіл пулів VLAN і режими Resolution Immediacy, балансування ESXi vSwitch і мобільність vMotion, співіснування Physical і VMM доменів, маршрутизована вставка фаєрвола Two-VRF проти Unmanaged Service Graph PBR, симетрія кластерів, шаблони F5 BIG-IP ADC, конектори Palo Alto/Fortinet і діагностика інцидентів VMM/PBR.'
    },
    {
      name: 'H. VMM, zapory sieciowe i grafy usług (Service Graphs)',
      summary:
        'Integracja VMware vCenter VMM, dynamiczna alokacja pul VLAN i tryby Resolution Immediacy, grupowanie łączy ESXi vSwitch i mobilność vMotion, współistnienie domen Physical i VMM, trasowane wstawianie zapory Two-VRF vs Unmanaged Service Graph PBR, symetria klastrów stanowych, wzorce F5 BIG-IP ADC, konektory Palo Alto/Fortinet oraz rozwiązywanie incydentów VMM/PBR.'
    }
  );

  // =========================================================================
  // 1. aci5d3-svc-vmware-vmm-domain-integration
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-vmware-vmm-domain-integration',
    {
      title: 'Інтеграція VMware vCenter VMM: VCENTER-ALPHA-01, облікові дані/TLS та життєвий цикл DVS',
      designBrief:
        'Інтегруйте EuroForge VCENTER-ALPHA-01 (10.250.10.20) з APIC-ALPHA-01 через VMM-DOM-VMWARE, налаштувавши довіру TLS, облікові дані vCenter RBAC із мінімальними привілеями та межі автоматизованого життєвого циклу VMware Distributed Virtual Switch (DVS).',
      overview:
        'Інтеграція Virtual Machine Manager (VMM) дозволяє Cisco APIC (`APIC-ALPHA-01/02/03`) оркеструвати віртуальну мережу безпосередньо у **VMware vCenter (`VCENTER-ALPHA-01`, `10.250.10.20`)** без ручного налаштування портгруп на стороні адміністраторів віртуалізації. Коли `VMM-DOM-VMWARE` (`vmmDomP`) підключається до `vmmCtrlrP` (`VCENTER-ALPHA-01`), APIC створює й контролює **VMware Distributed Virtual Switch (DVS)** у цільовому Datacenter, привʼязує його до `VP-VMM-DYN` (`vlan 1100-1199 dynamic`) через `AEP-VMWARE-ESX` і автоматично створює портгрупу DVS щоразу, коли EPG (`EPG-APP`) привʼязується до `VMM-DOM-VMWARE`. Натомість **Physical Domain (`PHYS-DOM-PROD`)** залишає керування портгрупами vSwitch повністю ручним у vSphere.',
      keyConcepts: [
        {
          term: 'Control Plane VMM (`vmmDomP`, `vmmCtrlrP`, `vmmUsrAccP`)',
          detail: 'У межах `vmmp-VMware` обʼєкт `VMM-DOM-VMWARE` визначає імʼя DVS, `vSwitchPolCont` (CDP/LLDP/LACP/MTU) та простір VLAN `VP-VMM-DYN`. Дочірній `vmmCtrlrP` вказує на `VCENTER-ALPHA-01` (`10.250.10.20`) і посилається на `vmmUsrAccP` — сервісний обліковий запис з обмеженими правами vCenter Distributed Switch, Network і Host замість повного `Administrator@vsphere.local`.'
        },
        {
          term: 'Звʼязність APIC-to-vCenter та довіра сертифікатів TLS',
          detail: 'Контролер APIC, що утримує активний шард `vmm`, взаємодіє з `VCENTER-ALPHA-01` по **HTTPS (`TCP/443`)** через інтерфейс керування OOB (`10.250.0.11..13`) або In-Band EPG. У продакшні слід імпортувати та перевіряти CA-сертифікат / відбиток vCenter (`vmmCtrlrP` SSL validation), а не вимикати перевірку сертифікатів назавжди, враховуючи сумісність TLS 1.2/1.3 між APIC `5.2(x)`/`6.0(x)` і vSphere `7.0`/`8.0`.'
        },
        {
          term: 'Розподіл зон відповідальності за DVS між APIC і адміністратором vSphere',
          detail: 'APIC керує створенням DVS, кількістю `dvsUplink`, MTU, протоколом виявлення (`LLDP`/`CDP`) і портгрупами EPG (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`). Адміністратори vCenter додають хости ESXi до створеного APIC комутатора DVS, призначають фізичні адаптери `vmnic` до аплінків і підключають ВМ та інтерфейси VMkernel до відповідних портгруп.'
        },
        {
          term: 'Застереження щодо релізів та Multi-vCenter',
          detail: 'Перевіряйте точну сумісність версій vCenter/ESXi у Cisco ACI Virtualization Compatibility Matrix для APIC `6.0(x)` і `5.2(x)`. Якщо кілька vCenter обʼєднані в **Enhanced Link Mode (ELM)** або одна фабрика керує двома vCenter, надавайте кожному `vmmDomP` унікальне імʼя DVS для уникнення колізій UUID або портгруп; також не видаляйте активний `vmmDomP`, поки порти VMkernel (`vmk0`/vMotion/vSAN) залишаються на цьому DVS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Потік синхронізації Control Plane APIC-to-VCENTER-ALPHA-01 та DVS',
          detail:
            'Архітектура VMM у EuroForge `DC-ALPHA`:\n```\n[APIC-ALPHA-01/02/03] (vmm shard leader)\n   | HTTPS (TCP/443, OOB 10.250.0.11..13 -> 10.250.10.20)\n   v\n[VCENTER-ALPHA-01] ---> Pushes DVS "VMM-DOM-VMWARE" + Portgroup "TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP"\n   |\n[ESXi Hosts] (vmnic0/vmnic1 -> DVS Uplinks, LLDP/CDP Enabled)\n   | Physical 25G/10G Trunks (vPC) + OpFlex/APIC Policy Push\n[ALPHA-LEAF-101/102 (Node 111/112)] (AEP-VMWARE-ESX -> VP-VMM-DYN 1100-1199)\n```'
        },
        {
          title: 'Розділення відповідальності між vCenter DVS та Physical Domain',
          detail: 'У `VMM-DOM-VMWARE` привʼязка `EPG-APP` до домену VMM запускає виклик vSphere API з боку APIC для створення портгрупи `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`, виділення динамічного VLAN (наприклад, `vlan-1102`) з `VP-VMM-DYN` і запису стану `compEpPD`. У `PHYS-DOM-PROD` APIC ніколи не звертається до vCenter: мережеві інженери оголошують статичні привʼязки (`fvRsPathAtt`), а адміністратори віртуалізації вручну створюють портгрупи з відповідним VLAN.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте доступність `10.250.10.20:443` з усіх трьох вузлів `APIC-ALPHA-01/02/03`, звірьте точну назву обʼєкта Datacenter у vCenter (`DC-ALPHA`), переконайтеся в розсинхронізації NTP `< 60s` для TLS та відсутності перетину `VP-VMM-DYN` (`1100-1199`) і `VP-PHYS-STATIC` (`101-120`). Операційний ризик: видалення `vmmCtrlrP` або відвʼязка `VMM-DOM-VMWARE` від `EPG-APP` дає vCenter команду видалити активну портгрупу DVS, що миттєво відключить усі приєднані продакшн-ВМ.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед змінами в `VMM-DOM-VMWARE` або `vSwitchPolCont` створіть знімок APIC (`configExportP`) та експортуйте резервну копію конфігурації DVS у vCenter (`.zip` через vSphere Client). Якщо зміна політики DVS (`LACP`/`MTU`) порушить роботу аплінків ESXi, виконайте відкат `vSwitchPolCont` через APIC або відновіть бекап DVS у vCenter; ніколи не видаляйте примусово `vmmDomP`, доки ВМ не перенесені на резервну портгрупу.'
        }
      ],
      cliTitles: [
        'Перевірка VMM-домену, контролера vCenter і виявлених гіпервізорів на APIC (Simulated evidence)',
        'REST API JSON-запит: створення VMM-DOM-VMWARE та контролера VCENTER-ALPHA-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `vmmCtrlrP` для `VCENTER-ALPHA-01` (`10.250.10.20`) показує `operSt: online` з `rootContName: DC-ALPHA`; `compHv` перелічує хости ESXi, підключені до `VMM-DOM-VMWARE`, а `compVm` відображає інвентар активних ВМ і привʼязки vNIC до EPG.',
      comparisonTable: {
        title: 'VMware VMM Domain проти Physical Domain та ручного DVS',
        headers: ['Інженерний критерій', 'VMM Domain (VMM-DOM-VMWARE)', 'Physical Domain (PHYS-DOM-PROD)', 'Некерований ручний vSwitch / DVS'],
        rows: [
          ['Створення портгруп', 'Автоматично APIC через vCenter API', 'Вручну у vCenter + static path в APIC', 'Вручну на кожному хості ESXi або DVS'],
          ['Виділення VLAN', 'Динамічно з VP-VMM-DYN (1100-1199)', 'Статично на EPG з VP-PHYS-STATIC (101-120)', 'Статичний ручний транкінг на портах'],
          ['Вплив недоступності vCenter', 'Існуючий DVS працює; нові PG призупинені', 'Нульовий вплив (немає API-звʼязку з vCenter)', 'Лише ручне керування у vSphere'],
          ['Мікросегментація (uSeg)', 'Підтримується (атрибути ВМ / PVLAN)', 'Не підтримується через атрибути ВМ', 'Відсутня інтеграція з ACI uSeg'],
          ['Радіус ураження помилки', 'Відвʼязка VMM-домену видаляє живу PG', 'Видалення static path впливає на 1 порт/vPC', 'Ручний дрейф конфігурації на хостах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC генерує помилку F0126 / F1230 для VCENTER-ALPHA-01, а VMM-DOM-VMWARE не може синхронізувати DVS або інвентар ВМ',
          causes: [
            'Міжмережевий екран або маршрутизація OOB/In-Band блокує HTTPS (`TCP/443`) з одного чи кількох вузлів APIC (`10.250.0.11..13`) до `10.250.10.20`.',
            'Змінився TLS-сертифікат `VCENTER-ALPHA-01` або `rootContName` (`DC-ALPHA`) не збігається з точною назвою Datacenter у vCenter.'
          ],
          resolution: [
            'Перевірте HTTPS-доступність з усіх трьох APIC (`curl -kI https://10.250.10.20`) та деталі `operStQual` / `faultInst` у `vmmCtrlrP`.',
            'Підтвердьте точне імʼя Datacenter у vSphere, перевірте права `svc-apic-vmm` і оновіть довірений TLS-сертифікат / thumbprint у `vmmCtrlrP`.'
          ]
        },
        {
          symptom: 'DVS зʼявився у VCENTER-ALPHA-01, але аплінки ESXi мають статус "Link Down" або APIC показує нуль записів `compHv`',
          causes: [
            'Адміністратор vSphere не додав хости ESXi до створеного DVS або не призначив фізичні `vmnic` до портгрупи аплінків DVS.',
            'Протокол виявлення в `vSwitchPolCont` (`LLDP`/`CDP`) конфліктує з налаштуваннями `IPG-VPC-ESX-LACP` на `Node 111/112`.'
          ],
          resolution: [
            'У vCenter переконайтеся, що хости ESXi додані до DVS `VMM-DOM-VMWARE`, а фізичні порти `vmnic` призначені до `dvsUplink`.',
            'Узгодьте `LLDP`/`CDP` між `vSwitchPolCont` (`VMM-DOM-VMWARE`) і `IPG-VPC-ESX-LACP`, після чого перевірте `moquery -c lldpAdjEp` на `Node 111/112`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що саме адмініструє APIC, а за що відповідає адміністратор VMware при інтеграції VCENTER-ALPHA-01 через VMM-DOM-VMWARE?',
          a: 'B1-B2: APIC створює й контролює Distributed Virtual Switch (DVS) і портгрупи EPG у vCenter, тоді як адміністратор VMware додає хости ESXi, привʼязує фізичні vmnic і підключає ВМ до цих портгруп. Деталі Senior: Через `vmmCtrlrP` (`10.250.10.20`) APIC пушить аплінки DVS, MTU, протокол виявлення (`LLDP`/`CDP`), політики LACP/балансування (`vSwitchPolCont`) і динамічні VLAN-портгрупи (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`) із `VP-VMM-DYN`. Адміністраторам vSphere заборонено вручну змінювати VLAN ID портгруп APIC у vCenter, бо інвентарна синхронізація APIC перезапише ручні правки. Уточнення: Що станеться у разі виходу з ладу `APIC-ALPHA-01/02/03`? Наявні ВМ продовжать працювати через DVS без перебоїв, хоча створення нових портгруп призупиниться до відновлення кворуму.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому всі три вузли APIC (APIC-ALPHA-01/02/03) повинні мати HTTPS-доступ до VCENTER-ALPHA-01, а не лише APIC-ALPHA-01?',
          a: 'B1-B2: Оскільки процес VMM-менеджера шардований по кластеру APIC і може переключитися на будь-який контролер під час оновлення чи відмови вузла. Деталі Senior: Якщо сьогодні лідером шарду `vmm` є `APIC-ALPHA-01`, то під час його перезавантаження керування `VCENTER-ALPHA-01` (`10.250.10.20:443`) перехопить `APIC-ALPHA-02` або `APIC-ALPHA-03`. Якщо ACL фаєрвола дозволяв HTTPS лише з `.11` і блокував `.12/.13`, синхронізація VMM приховано зламається під час фейловеру (`F0126`). Уточнення: Чи варто використовувати `Administrator@vsphere.local` для `vmmUsrAccP`? Ні — створіть окремий обліковий запис із мінімальними правами на DVS, Network і Host.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що відбувається, якщо адміністратор видаляє привʼязку EPG до VMM-домену (`fvRsDomAtt`) або видаляє `vmmCtrlrP` у робочий час?',
          a: 'B1-B2: Видалення `fvRsDomAtt` дає APIC вказівку негайно видалити відповідну портгрупу DVS у vCenter, перериваючи мережу всім ВМ на ній; видалення `vmmCtrlrP` розриває керування VMM і може спричинити осиротіння або очищення обʼєктів DVS. Деталі Senior: У `DC-ALPHA` відвʼязка `VMM-DOM-VMWARE` від `EPG-APP` прибирає `compEpPD` і викликає `DestroyNetwork` у vCenter для `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (що або блокується помилкою, якщо ВМ увімкнені, залишаючи розсинхронізацію `F0467`/`F1230`, або розриває звʼязок). Завжди мігруйте ВМ перед видаленням `fvRsDomAtt` і майте резервну копію DVS. Уточнення: Який тип пулу використовує `VMM-DOM-VMWARE`? Динамічний (`VP-VMM-DYN`), хоча статичні перевизначення (`encap`) можливі за суворого планування.',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge планує розгорнути два vCenter у режимі Enhanced Link Mode (ELM) на одній фабриці ACI. Яка архітектура імен DVS та пулів VLAN запобіжить колізіям?',
          a: 'B1-B2: Створіть окремий VMM-домен (`vmmDomP`) на кожен vCenter з унікальним іменем DVS та неперетинними динамічними пулами VLAN, якщо вони ділять спільні фізичні leaf-комутатори. Деталі Senior: Навіть у ELM кожен vCenter (`VCENTER-ALPHA-01`, `VCENTER-ALPHA-02`) має власний простір інвентаря DVS, а APIC однозначно відображає один `vmmDomP` на один DVS. Якщо хости ESXi обох vCenter підключені до `Node 111/112` через `AEP-VMWARE-ESX`, спільний пул VLAN викличе конфлікт `vlanCktEp` у ASIC — тому виділіть окремі піддіапазони (`1100-1149` проти `1150-1199`) або роздільні AEP/інтерфейси. Уточнення: Чи може один EPG підключатися до обох VMM-доменів одночасно? Так, `EPG-APP` може мати привʼязки до обох доменів для розтягування між кластерами.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Підключення VCENTER-ALPHA-01 до VMM-DOM-VMWARE та перевірка синхронізації DVS',
        objectives: [
          'Перевірити ланцюжок доступу `IFS-ESX-VPC` -> `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` -> `VP-VMM-DYN`.',
          'Підтвердити звʼязність APIC-to-vCenter (`vmmCtrlrP`) і виявлення обʼєктів `compHv`/`compVm`.'
        ],
        steps: [
          'Виконайте `moquery` для `vmmDomP` і `vmmCtrlrP` на `APIC-ALPHA-01`, підтвердивши онлайн-статус `10.250.10.20` та привʼязку `VP-VMM-DYN` (`1100-1199`).',
          'Привʼяжіть `VMM-DOM-VMWARE` до `EPG-APP` (`fvRsDomAtt`) і простежте виділений динамічний VLAN у `compEpPD` та портгрупу `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`.',
          'Переконайтеся, що `compHv` і `compVm` заповнилися метаданими хостів ESXi та ВМ без помилок `F0467`/`F0126`.'
        ]
      }
    },
    {
      title: 'Integracja VMware vCenter VMM: VCENTER-ALPHA-01, uwierzytelnianie/TLS i cykl życia DVS',
      designBrief:
        'Zintegruj EuroForge VCENTER-ALPHA-01 (10.250.10.20) z APIC-ALPHA-01 poprzez VMM-DOM-VMWARE, ustanawiając zaufanie TLS, poświadczenia RBAC o najniższych uprawnieniach w vCenter oraz granice cyklu życia VMware Distributed Virtual Switch (DVS).',
      overview:
        'Integracja Virtual Machine Manager (VMM) pozwala Cisco APIC (`APIC-ALPHA-01/02/03`) orkiestrować sieć wirtualną bezpośrednio w **VMware vCenter (`VCENTER-ALPHA-01`, `10.250.10.20`)** bez ręcznego trunkingu grup portów przez administratorów wirtualizacji. Gdy `VMM-DOM-VMWARE` (`vmmDomP`) łączy się z `vmmCtrlrP` (`VCENTER-ALPHA-01`), APIC tworzy i nadzoruje **VMware Distributed Virtual Switch (DVS)** w docelowym Datacenter, wiąże go z `VP-VMM-DYN` (`vlan 1100-1199 dynamic`) przez `AEP-VMWARE-ESX` i automatycznie tworzy grupę portów DVS po przypięciu EPG (`EPG-APP`) do `VMM-DOM-VMWARE`. Natomiast **Physical Domain (`PHYS-DOM-PROD`)** pozostawia konfigurację grup portów vSwitch całkowicie ręczną po stronie vSphere.',
      keyConcepts: [
        {
          term: 'Płaszczyzna sterowania VMM (`vmmDomP`, `vmmCtrlrP`, `vmmUsrAccP`)',
          detail: 'W ramach `vmmp-VMware` obiekt `VMM-DOM-VMWARE` definiuje nazwę DVS, `vSwitchPolCont` (CDP/LLDP/LACP/MTU) oraz przestrzeń VLAN `VP-VMM-DYN`. Obiekt podrzędny `vmmCtrlrP` wskazuje na `VCENTER-ALPHA-01` (`10.250.10.20`) i odwołuje się do `vmmUsrAccP` — dedykowanego konta serwisowego o uprawnieniach ograniczonych do Distributed Switch, Network i Host zamiast pełnego `Administrator@vsphere.local`.'
        },
        {
          term: 'Łączność APIC-to-vCenter i zaufanie certyfikatów TLS',
          detail: 'Kontroler APIC utrzymujący aktywny shard `vmm` komunikuje się z `VCENTER-ALPHA-01` przez **HTTPS (`TCP/443`)** za pośrednictwem interfejsu zarządzania OOB (`10.250.0.11..13`) lub In-Band EPG. Środowiska produkcyjne powinny importować i weryfikować certyfikat CA / odcisk vCenter (`vmmCtrlrP` SSL validation) zamiast trwale pomijać walidację TLS, pamiętając o zgodności szyfrów TLS 1.2/1.3 między APIC `5.2(x)`/`6.0(x)` a vSphere `7.0`/`8.0`.'
        },
        {
          term: 'Podział odpowiedzialności za DVS między APIC i administratora vSphere',
          detail: 'APIC zarządza tworzeniem DVS, liczbą `dvsUplink`, MTU, protokołem wykrywania (`LLDP`/`CDP`) i grupami portów EPG (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`). Administratorzy vCenter dodają hosty ESXi do utworzonego przez APIC przełącznika DVS, przypisują fizyczne karty `vmnic` do uplinków i podłączają maszyny wirtualne oraz interfejsy VMkernel.'
        },
        {
          term: 'Zastrzeżenia wydaniowe i Multi-vCenter',
          detail: 'Zweryfikuj dokładną macierz zgodności vCenter/ESXi w Cisco ACI Virtualization Compatibility Matrix dla APIC `6.0(x)` vs `5.2(x)`. Gdy wiele vCenter działa w **Enhanced Link Mode (ELM)** lub jedna fabryka obsługuje dwa vCenter, nadaj każdemu `vmmDomP` unikalną nazwę DVS, aby zapobiec kolizjom UUID lub nazw grup portów; nie usuwaj też aktywnego `vmmDomP`, dopóki porty VMkernel (`vmk0`/vMotion/vSAN) znajdują się na tym DVS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ płaszczyzny sterowania APIC-to-VCENTER-ALPHA-01 i synchronizacji DVS',
          detail:
            'Architektura VMM w EuroForge `DC-ALPHA`:\n```\n[APIC-ALPHA-01/02/03] (vmm shard leader)\n   | HTTPS (TCP/443, OOB 10.250.0.11..13 -> 10.250.10.20)\n   v\n[VCENTER-ALPHA-01] ---> Pushes DVS "VMM-DOM-VMWARE" + Portgroup "TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP"\n   |\n[ESXi Hosts] (vmnic0/vmnic1 -> DVS Uplinks, LLDP/CDP Enabled)\n   | Physical 25G/10G Trunks (vPC) + OpFlex/APIC Policy Push\n[ALPHA-LEAF-101/102 (Node 111/112)] (AEP-VMWARE-ESX -> VP-VMM-DYN 1100-1199)\n```'
        },
        {
          title: 'Podział odpowiedzialności: vCenter DVS vs Physical Domain',
          detail: 'W `VMM-DOM-VMWARE` powiązanie `EPG-APP` z domeną VMM wywołuje vSphere API z APIC w celu utworzenia grupy portów `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`, alokacji dynamicznego VLAN (np. `vlan-1102`) z `VP-VMM-DYN` oraz wypchnięcia stanu `compEpPD`. W `PHYS-DOM-PROD` APIC nigdy nie kontaktuje się z vCenter: inżynierowie sieci definiują statyczne ścieżki (`fvRsPathAtt`), a administratorzy wirtualizacji ręcznie tworzą pasujące grupy portów VLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź osiągalność `10.250.10.20:443` ze wszystkich trzech węzłów `APIC-ALPHA-01/02/03`, zweryfikuj dokładną pisownię nazwy Datacenter w vCenter (`DC-ALPHA`), sprawdź dryf zegara NTP `< 60s` dla certyfikatów TLS oraz brak nakładania się `VP-VMM-DYN` (`1100-1199`) z `VP-PHYS-STATIC` (`101-120`). Ryzyko operacyjne: usunięcie `vmmCtrlrP` lub odłączenie `VMM-DOM-VMWARE` od `EPG-APP` nakazuje vCenter usunięcie działającej grupy portów DVS — natychmiast odcinając wszystkie podpięte produkcyjne maszyny wirtualne.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed modyfikacją `VMM-DOM-VMWARE` lub `vSwitchPolCont` wykonaj migawkę APIC (`configExportP`) i wyeksportuj kopię zapasową konfiguracji DVS w vCenter (`.zip` z vSphere Client). Jeżeli zmiana polityki DVS (`LACP`/`MTU`) zakłóci uplinki ESXi, wycofaj obiekt `vSwitchPolCont` w APIC lub przywróć kopię DVS w vCenter; nigdy nie wymuszaj usunięcia `vmmDomP`, dopóki VM nie zostaną przeniesione na grupę tymczasową.'
        }
      ],
      cliTitles: [
        'Inspekcja domeny VMM, kontrolera vCenter i wykrytych hiperwizorów na APIC (Simulated evidence)',
        'Payload JSON REST API: konfiguracja VMM-DOM-VMWARE i kontrolera VCENTER-ALPHA-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `vmmCtrlrP` dla `VCENTER-ALPHA-01` (`10.250.10.20`) zgłasza `operSt: online` z `rootContName: DC-ALPHA`; `compHv` listuje hosty ESXi podłączone do `VMM-DOM-VMWARE`, a `compVm` prezentuje aktywny inwentarz VM i powiązania vNIC z EPG.',
      comparisonTable: {
        title: 'VMware VMM Domain vs Physical Domain vs ręczny niezarządzany DVS',
        headers: ['Kryterium inżynierskie', 'VMM Domain (VMM-DOM-VMWARE)', 'Physical Domain (PHYS-DOM-PROD)', 'Niezarządzany ręczny vSwitch / DVS'],
        rows: [
          ['Tworzenie grup portów', 'Automatyczne przez APIC (vCenter API)', 'Ręczne w vCenter + static path w APIC', 'Ręczne na każdym hoście ESXi lub DVS'],
          ['Alokacja VLAN', 'Dynamiczna z VP-VMM-DYN (1100-1199)', 'Statyczna na EPG z VP-PHYS-STATIC (101-120)', 'Statyczny ręczny trunking na portach'],
          ['Wpływ awarii vCenter', 'Istniejący DVS działa; nowe PG wstrzymane', 'Brak wpływu (brak połączenia API z vCenter)', 'Wyłącznie ręczne zarządzanie w vSphere'],
          ['Mikrosegmentacja (uSeg)', 'Wspierana (atrybuty VM / polityki PVLAN)', 'Niewspierana przez atrybuty VM', 'Brak integracji z ACI uSeg'],
          ['Zakres awarii konfiguracji', 'Odpięcie domeny VMM usuwa działającą PG', 'Usunięcie static path dotyka 1 portu/vPC', 'Ręczny dryf konfiguracji na hostach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'APIC zgłasza błąd F0126 / F1230 dla VCENTER-ALPHA-01, a VMM-DOM-VMWARE nie tworzy DVS ani nie synchronizuje inwentarza VM',
          causes: [
            'Zapora lub routing OOB/In-Band blokuje HTTPS (`TCP/443`) z co najmniej jednego węzła APIC (`10.250.0.11..13`) do `10.250.10.20`.',
            'Certyfikat TLS na `VCENTER-ALPHA-01` został zmieniony lub `rootContName` (`DC-ALPHA`) nie pasuje dokładnie do nazwy Datacenter w vCenter.'
          ],
          resolution: [
            'Zweryfikuj łączność HTTPS ze wszystkich trzech APIC (`curl -kI https://10.250.10.20`) oraz szczegóły `operStQual` / `faultInst` w `vmmCtrlrP`.',
            'Sprawdź dokładną nazwę Datacenter w vSphere, potwierdź uprawnienia `svc-apic-vmm` i odśwież zaufany certyfikat TLS / odcisk w `vmmCtrlrP`.'
          ]
        },
        {
          symptom: 'DVS widnieje w VCENTER-ALPHA-01, ale uplinki ESXi pokazują "Link Down" lub APIC nie wykrywa obiektów `compHv`',
          causes: [
            'Administrator vSphere nie dodał hostów ESXi do utworzonego przez APIC DVS lub nie przypisał fizycznych kart `vmnic` do portów uplink DVS.',
            'Protokół wykrywania `vSwitchPolCont` (`LLDP`/`CDP`) jest sprzeczny z konfiguracją `IPG-VPC-ESX-LACP` na `Node 111/112`.'
          ],
          resolution: [
            'W vCenter sprawdź, czy hosty ESXi są dodane do DVS `VMM-DOM-VMWARE`, a fizyczne `vmnic` przypięte do `dvsUplink`.',
            'Uzgodnij `LLDP`/`CDP` między `vSwitchPolCont` (`VMM-DOM-VMWARE`) i `IPG-VPC-ESX-LACP`, a następnie zweryfikuj `moquery -c lldpAdjEp` na `Node 111/112`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym dokładnie zarządza APIC, a czym administrator VMware podczas integracji VCENTER-ALPHA-01 przez VMM-DOM-VMWARE?',
          a: 'B1-B2: APIC tworzy i nadzoruje Distributed Virtual Switch (DVS) oraz grupy portów EPG w vCenter, natomiast administrator VMware dodaje hosty ESXi, mapuje fizyczne vmnic i podpina VM do tych grup portów. Szczegóły Senior: Poprzez `vmmCtrlrP` (`10.250.10.20`) APIC wypycha uplinki DVS, MTU, protokół wykrywania (`LLDP`/`CDP`), polityki LACP/teamingu (`vSwitchPolCont`) oraz dynamiczne grupy portów VLAN (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`) z `VP-VMM-DYN`. Administratorom vSphere nie wolno ręcznie zmieniać VLAN ID grup portów APIC w vCenter, ponieważ uzgadnianie inwentarza APIC nadpisze te zmiany. Dopytanie: Co się stanie w razie awarii `APIC-ALPHA-01/02/03`? Istniejące VM nadal działają przez DVS bez zakłóceń, choć tworzenie nowych grup portów zostaje wstrzymane do odzyskania kworum.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego wszystkie trzy węzły APIC (APIC-ALPHA-01/02/03) muszą mieć łączność HTTPS do VCENTER-ALPHA-01, a nie tylko APIC-ALPHA-01?',
          a: 'B1-B2: Ponieważ proces menedżera VMM jest shardowany w klastrze APIC i może przełączyć się na dowolny kontroler podczas konserwacji lub awarii węzła. Szczegóły Senior: Jeśli dziś liderem shardu `vmm` jest `APIC-ALPHA-01`, to podczas jego restartu przejęcie kontroli nad `VCENTER-ALPHA-01` (`10.250.10.20:443`) nastąpi z `APIC-ALPHA-02` lub `APIC-ALPHA-03`. Gdyby reguły zapory w sieci zarządzania dopuszczały jedynie `.11` i blokowały `.12/.13`, synchronizacja VMM zerwie się po cichu przy przełączeniu (`F0126`). Dopytanie: Czy `vmmUsrAccP` powinno używać konta `Administrator@vsphere.local`? Nie — należy utworzyć konto serwisowe o najniższych uprawnieniach ograniczonych do DVS, sieci i hostów.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co dzieje się w środowisku produkcyjnym, gdy administrator usunie powiązanie EPG z domeną VMM (`fvRsDomAtt`) lub usunie `vmmCtrlrP`?',
          a: 'B1-B2: Usunięcie `fvRsDomAtt` nakazuje APIC natychmiastowe skasowanie powiązanej grupy portów DVS w vCenter, odcinając wszystkie podłączone VM; usunięcie `vmmCtrlrP` zrywa kontrolę VMM i grozi osieroceniem lub usunięciem obiektów DVS. Szczegóły Senior: W `DC-ALPHA` odpięcie `VMM-DOM-VMWARE` od `EPG-APP` usuwa `compEpPD` i wywołuje w vCenter `DestroyNetwork` dla `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (co przy włączonych VM albo kończy się błędem rozbieżności `F0467`/`F1230`, albo zrywa połączenia). Zawsze przenoś VM z grupy portów przed usunięciem `fvRsDomAtt` i zachowaj kopię zapasową DVS. Dopytanie: Czy `VMM-DOM-VMWARE` używa statycznej czy dynamicznej puli VLAN? Dynamicznej (`VP-VMM-DYN`), choć statyczne nadpisania (`encap`) są możliwe przy ostrożnym planowaniu.',
          difficulty: 'Senior'
        },
        {
          q: 'EuroForge planuje wdrożyć dwa vCenter w trybie Enhanced Link Mode (ELM) współdzielące jedną fabrykę ACI. Jaka architektura nazw DVS i pul VLAN zapobiegnie kolizjom?',
          a: 'B1-B2: Utwórz oddzielną domenę VMM (`vmmDomP`) dla każdego vCenter z unikalną nazwą DVS i niepokrywającymi się dynamicznymi pulami VLAN, jeśli współdzielą te same przełączniki leaf. Szczegóły Senior: Nawet w ELM każdy vCenter (`VCENTER-ALPHA-01`, `VCENTER-ALPHA-02`) zachowuje własną przestrzeń nazw DVS, a APIC mapuje jeden `vmmDomP` na jeden obiekt DVS. Gdy hosty ESXi z obu vCenter trafią na `Node 111/112` pod wspólnym `AEP-VMWARE-ESX`, nakładające się pule VLAN wywołają kolizje `vlanCktEp` w ASIC — dlatego przydziel rozłączne podzakresy (`1100-1149` vs `1150-1199`) lub osobne AEP/interfejsy. Dopytanie: Czy jeden EPG może korzystać z obu domen VMM naraz? Tak — `EPG-APP` może wiązać obie domeny jednocześnie dla rozciągnięcia między klastrami.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Integracja VCENTER-ALPHA-01 z VMM-DOM-VMWARE i weryfikacja synchronizacji DVS',
        objectives: [
          'Zweryfikować łańcuch dostępu `IFS-ESX-VPC` -> `IPG-VPC-ESX-LACP` -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` -> `VP-VMM-DYN`.',
          'Potwierdzić łączność kontrolera APIC-to-vCenter (`vmmCtrlrP`) oraz wykrywanie obiektów `compHv`/`compVm`.'
        ],
        steps: [
          'Sprawdź `vmmDomP` i `vmmCtrlrP` na `APIC-ALPHA-01` przez `moquery`, potwierdzając stan online `10.250.10.20` i dowiązanie `VP-VMM-DYN` (`1100-1199`).',
          'Podepnij `VMM-DOM-VMWARE` do `EPG-APP` (`fvRsDomAtt`) i zaobserwuj dynamiczny VLAN w `compEpPD` oraz grupę portów `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`.',
          'Potwierdź, że `compHv` i `compVm` wypełniają się metadanymi hostów ESXi oraz vNIC maszyn wirtualnych bez błędów `F0467`/`F0126`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. aci5d3-svc-vmm-vlan-portgroup-resolution
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-vmm-vlan-portgroup-resolution',
    {
      title: 'Динамічний розподіл VLAN (VP-VMM-DYN), Resolution Immediacy та зіставлення Portgroup-to-EPG',
      designBrief:
        'Спроєктуйте детерміноване виділення динамічних VLAN із VP-VMM-DYN (1100-1199) для VMM EPG EuroForge, зіставивши режими Pre-Provision, Immediate та On-Demand разом з іменуванням портгруп і витратами PVLAN для uSeg.',
      overview:
        'Привʼязка EPG (`EPG-APP`) до `VMM-DOM-VMWARE` запускає два окремі рішення в APIC: **(1) який VLAN ID** буде виділено з `VP-VMM-DYN` (`1100-1199`) для портгрупи DVS і **(2) коли саме** цей VLAN та апаратні записи TCAM `zoning-rule` завантажаться на leaf-комутатори (`Node 111/112`). Цей час визначається параметрами **Resolution Immediacy (`resImedcy`)** (`Pre-Provision`, `Immediate`, `On-Demand`) і **Deployment Immediacy (`instrImedcy`)**. Помилковий вибір призводить до прихованих втрат пакетів під час vMotion, критичної залежності від LLDP/CDP або передчасного вичерпання TCAM.',
      keyConcepts: [
        {
          term: 'Динамічний пул VLAN (`VP-VMM-DYN`, `allocMode: dynamic`)',
          detail: 'APIC автоматично орендує вільний VLAN ID із `VP-VMM-DYN` (`1100-1199`) для кожної привʼязки EPG-to-VMM (`compEpPD`) і програмує його на портгрупу vCenter DVS. Інженери можуть закріпити конкретний VLAN через `encap` (у статичному піддіапазоні), коли зовнішні інструменти аналізу потребують передбачуваного тегу, памʼятаючи, що **uSeg EPG** споживають **два** VLAN (Primary + Isolated PVLAN) на один EPG.'
        },
        {
          term: 'Resolution Immediacy: `Pre-Provision` проти `Immediate` проти `On-Demand`',
          detail: '`Pre-Provision` миттєво завантажує VLAN і політики на **всі leaf-порти, повʼязані з `AEP-VMWARE-ESX`**, без жодної залежності від LLDP/CDP чи активних ВМ. `Immediate` очікує, доки APIC виявить **сусідство LLDP/CDP** гіпервізора на порту (`IFS-ESX-VPC`), і програмує відповідний leaf/vPC. `On-Demand` відкладає пуш до моменту, коли є **і** сусідство LLDP/CDP, **і** хоча б одна активна ВМ у цій портгрупі.'
        },
        {
          term: 'Deployment Immediacy (`Immediate` проти `On-Demand`)',
          detail: 'На відміну від Resolution Immediacy, параметр `Deployment Immediacy` (`instrImedcy`) визначає, коли **контрактні записи TCAM `zoning-rule`** завантажуються в ASIC після розвʼязання VLAN. Значення `Immediate` програмує правила TCAM одночасно з VLAN, щоб перший же пакет після vMotion мав дозвіл у залізі; `On-Demand` очікує появи активного MAC/IP на цьому leaf.'
        },
        {
          term: 'Іменування портгруп, прапорці безпеки та нюанси мікросегментації',
          detail: 'Типовий шаблон імені портгрупи DVS має вигляд `Tenant|AppProfile|EPG` (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`), що налаштовується через `delimiter` або `customEpgName` в APIC `4.2+/5.x/6.x`. Прапорці безпеки (`Allow Promiscuous`, `Forged Transmits`, `MAC Changes`) за замовчуванням мають значення `Reject` у `vSwitchPolCont` — для вкладених гіпервізорів або кластерних VIP (`CARP`/`VRRP`) потрібен явний дозвіл `Accept`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Тригери завантаження політики залежно від Resolution Immediacy',
          detail:
            'Коли `ALPHA-LEAF-101/102` (`Node 111/112`) отримує динамічний VLAN `1102` (`EPG-APP`):\n```\nEPG-APP + VMM-DOM-VMWARE (VP-VMM-DYN -> vlan-1102)\n  |\n  +-- Pre-Provision: Pushes vlan-1102 + BD-APP-102 to ALL leaves on AEP-VMWARE-ESX (no LLDP needed)\n  |\n  +-- Immediate:     Waits for ESXi LLDP/CDP on Node 111/112 Eth1/20-21 -> pushes vlan-1102\n  |\n  +-- On-Demand:     Waits for ESXi LLDP/CDP + active VM attached to PG in VCENTER-ALPHA-01\n```'
        },
        {
          title: 'Локальне значення VLAN на leaf-порту зберігається і для VMM VLAN',
          detail: 'Хоча `VP-VMM-DYN` (`1100-1199`) надає `EPG-APP` єдиний динамічний VLAN (`vlan-1102`) на всьому DVS `VMM-DOM-VMWARE` (оскільки портгрупа DVS у vCenter вимагає однакового VLAN ID між хостами ESXi цього DVS), `Node 111` однаково розглядає `vlan-1102` на `Eth1/20` як локальну інкапсуляцію, привʼязану до `BD-APP-102` (`vnid`) — якщо не активовано Per-Port VLAN.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: переконайтеся, що `VP-VMM-DYN` (`1100-1199`) має запас ємності (`2x` для планованих uSeg EPG) і не перетинається з `VP-PHYS-STATIC` (`101-120`) або `Infra VLAN` (`3967`). Операційний ризик: комбінація `On-Demand` + `On-Demand` для чутливих до затримок ERP ВМ (`EPG-APP`) або використання `Immediate` за блейд-комутатором, що відкидає LLDP/CDP, призводить до багатосекундних блекаутів vMotion або повної відсутності VLAN на leaf (`vlan-1102` відсутній у `show vlan extended`).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зміна `resImedcy` у `fvRsDomAtt` з `On-Demand` на `Immediate` або `Pre-Provision` є неруйнівною і миттєво довантажує відсутні VLAN на задіяні leaf-комутатори. Навпаки, якщо переведення з `Pre-Provision` на `On-Demand` зламало трафік через втрату LLDP/CDP на блейд-комутаторі, негайно поверніть `resImedcy="pre-provision"` у `fvRsDomAtt`, щоб за секунди відновити `vlanCktEp` на всіх leaf під `AEP-VMWARE-ESX`.'
        }
      ],
      cliTitles: [
        'Перевірка Immediacy привʼязки VMM, динамічного VLAN та leaf vlanCktEp на APIC (Simulated evidence)',
        'Перевірка програмування динамічного VLAN та Endpoint на ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `compEpPD` підтверджує призначення динамічного `vlan-1102` із `VP-VMM-DYN` для `EPG-APP` (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`); на `Node 111` команда `show vlan extended` показує `vlan-1102`, привʼязаний до `BD-APP-102` і `Eth1/20`, а `show endpoint vlan 1102` містить активні MAC/IP ВМ.',
      comparisonTable: {
        title: 'ACI VMM Resolution Immediacy: Pre-Provision проти Immediate проти On-Demand',
        headers: ['Параметр', 'Pre-Provision', 'Immediate', 'On-Demand'],
        rows: [
          ['Тригер пушу VLAN на leaf', 'Існує привʼязка AEP-до-Порту (завжди)', 'Виявлено сусідство LLDP/CDP гіпервізора', 'LLDP/CDP + активна ВМ у портгрупі'],
          ['Залежність від LLDP/CDP', 'Немає (працює за UCS FI / блейдами)', 'Обовʼязкова на vmnic ESXi і leaf IPG', 'Обовʼязкова + синхронізація інвентаря vCenter'],
          ['Готовність першого пакета при vMotion', 'Найшвидша (цільовий leaf уже готовий)', 'Швидка (якщо хост уже має LLDP)', 'Найповільніша, якщо на leaf було 0 ВМ EPG'],
          ['Витрати VLAN і TCAM на leaf', 'Найвищі (усі leaf AEP мають усі VLAN)', 'Середні (лише leaf з хостами ESXi)', 'Найнижчі (лише leaf з активними ВМ EPG)'],
          ['Рекомендований сценарій EuroForge', 'Блейд-шасі без LLDP або жорсткий SLA', 'Стандартні стійки ESXi vPC у DC-ALPHA', 'Високонавантажені мультитенантні кластери']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ВМ у EPG-APP підключена до портгрупи TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP у vCenter, але пінги до Anycast Gateway 10.102.1.1 не проходять',
          causes: [
            '`fvRsDomAtt` працює в режимі `Immediate` або `On-Demand`, але `LLDP`/`CDP` вимкнений на leaf `IPG-VPC-ESX-LACP` чи `vmnic` ESXi (або фільтрується проміжним комутатором), тому `vlan-1102` не завантажився на `Node 111`.',
            'Портгрупа vCenter відхиляє `Forged Transmits` або `MAC Changes` для вкладеного/кластерного MAC ВМ.'
          ],
          resolution: [
            'Виконайте `show vlan extended` на `Node 111/112`, щоб перевірити наявність `vlan-1102`, та `show lldp neighbors` для перевірки виявлення `vmnic`.',
            'Увімкніть `LLDP` (`Rx/Tx`) на `IPG-VPC-ESX-LACP` та `VMM-DOM-VMWARE` `vSwitchPolCont` (або переключіть `fvRsDomAtt` на `Pre-Provision`, якщо проміжний комутатор блокує LLDP).'
          ]
        },
        {
          symptom: 'APIC піднімає помилку F0467 (vlan-comp-err / encap-exhausted) під час привʼязки нового uSeg EPG до VMM-DOM-VMWARE',
          causes: [
            'Пул `VP-VMM-DYN` (`1100-1199`, 100 VLAN) вичерпаний, оскільки кожен uSeg EPG споживає пару Primary + Isolated PVLAN.',
            'Інженер статично закріпив `encap` усередині `VP-VMM-DYN`, що зіткнувся з динамічним виділенням або `VP-PHYS-STATIC`.'
          ],
          resolution: [
            'Проведіть аудит зайнятих VLAN через `moquery -c compEpPD` і `moquery -c vlanCktEp` для підрахунку залишку в `VP-VMM-DYN`.',
            'Розширте `VP-VMM-DYN` чистим неперетинним динамічним блоком (наприклад, `1200-1399`) і перенесіть статично закріплені VLAN до окремого статичного блоку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть різницю між Resolution Immediacy та Deployment Immediacy у привʼязці домену VMM (`fvRsDomAtt`).',
          a: 'B1-B2: Resolution Immediacy визначає, коли leaf завантажує VLAN і привʼязку EPG/BD, а Deployment Immediacy — коли в апаратному TCAM програмуються контрактні правила `zoning-rule`. Деталі Senior: За `Resolution = Immediate` APIC очікує LLDP/CDP-сусідства ESXi на `Node 111/112` `Eth1/20-21` перед пушем `vlan-1102` і `BD-APP-102`. За `Deployment = On-Demand` навіть після розвʼязання `vlan-1102` APIC не записує правила контракту в TCAM до появи реальної кінцевої точки на цьому leaf. Для продакшн vMotion у `EPG-APP` комбінація `Resolution = Immediate` (або `Pre-Provision`) + `Deployment = Immediate` усуває затримку програмування TCAM для першого пакета. Уточнення: Що буде за `Resolution = On-Demand` і `Deployment = Immediate`? TCAM чекатиме моменту Resolution (LLDP + активна ВМ) і запрограмується одразу після нього.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому режим `Immediate` Resolution Immediacy приховано не спрацьовує, коли хости ESXi підключені через Cisco UCS Fabric Interconnect або застарілі блейд-комутатори?',
          a: 'B1-B2: Тому що `Immediate` вимагає, щоб APIC бачив LLDP або CDP безпосередньо від гіпервізора ESXi на leaf-порту, а UCS FI чи непрозорі блейд-комутатори термінують або підміняють кадри LLDP/CDP. Деталі Senior: `Node 111` бачить Chassis ID від UCS FI замість `ESXi-Host-01` (`compHv` `vmnic`), тому APIC не зіставляє сусідство гіпервізора з `IFS-ESX-VPC` і не завантажує `vlan-1102` на leaf! У таких топологіях архітектори повинні використовувати `Pre-Provision` (або ввімкнути пропуск LLDP на UCS, де підтримується). Уточнення: Як перевірити, чи бачить `Node 111` хост ESXi напряму? Виконайте `show lldp neighbors` на leaf і зіставте Chassis ID із `moquery -c compHv`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як uSeg EPG в ACI впливають на ємність динамічних VLAN усередині VP-VMM-DYN порівняно зі звичайними VMM EPG?',
          a: 'B1-B2: Звичайні VMM EPG споживають один динамічний VLAN на EPG, тоді як uSeg EPG вимагають ізоляції Private VLAN (PVLAN) на DVS і споживають два динамічні VLAN (Primary + Isolated) на кожен uSeg EPG. Деталі Senior: Щоб забезпечити мікросегментацію всередині `BD-APP-102` між ВМ однієї підмережі без обходу leaf TCAM через локальну комутацію на DVS, APIC налаштовує портгрупу DVS як PVLAN Isolated (трафік примусово піднімається на `ALPHA-LEAF-101`, де leaf перевіряє контракт і відбиває пакет). Це вдвічі швидше вичерпує `VP-VMM-DYN` (`100` VLAN = максимум `50` uSeg EPG). Уточнення: Яка альтернатива PVLAN uSeg існує в APIC `5.x/6.x`? Endpoint Security Groups (ESG) з Intra-EPG Isolation або селекторами за тегами/IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда безпеки EuroForge вимагає фіксований VLAN ID (наприклад, VLAN 1102) на VMM-DOM-VMWARE для кореляції SPAN/захоплення пакетів без втрати автоматизації портгруп VMM. Як це безпечно реалізувати?',
          a: 'B1-B2: Виділіть окремий статичний підблок усередині пулу VMM і задайте статичний `encap` (`vlan-1102`) у `fvRsDomAtt` замість випадкового вибору з динамічного діапазону. Деталі Senior: В APIC `fvnsEncapBlk` дозволяє поєднувати `static`-блок (наприклад, `1100-1119`) та `dynamic`-блок (`1120-1199`) у пулі `VP-VMM-DYN` (статичний блок у динамічному пулі офіційно підтримується для явних перевизначень `encap` у `fvRsDomAtt`). Це гарантує `EPG-APP` незмінний `vlan-1102` у `VCENTER-ALPHA-01`, не даючи динамічному алокатору видати `1102` іншому EPG. Уточнення: Що станеться, якщо вказати `encap vlan-1102` у суто `dynamic` блоці? APIC відхилить конфігурацію або згенерує помилку конфлікту пулу (`F0467`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння режимів Resolution Immediacy та стану динамічних VLAN на Node 111',
        objectives: [
          'Простежити виділення динамічного VLAN із `VP-VMM-DYN` (`1100-1199`) через `compEpPD` до `show vlan extended` на `Node 111`.',
          'Побачити, як `On-Demand` проти `Pre-Provision` змінює наявність `vlanCktEp` на leaf при нулі увімкнених ВМ.'
        ],
        steps: [
          'Запитайте `fvRsDomAtt` для `EPG-APP` (`VMM-DOM-VMWARE`) та зафіксуйте поточні значення `resImedcy` і `instrImedcy`.',
          'Перевірте `show vlan extended` на `Node 111` та `Node 113` (leaf без хостів ESXi під `AEP-VMWARE-ESX` проти leaf із хостами ESXi).',
          'Змоделюйте перемикання `resImedcy` між `immediate` і `pre-provision`, перевіривши життєвий цикл `vlan-1102` у `moquery -c vlanCktEp`.'
        ]
      }
    },
    {
      title: 'Dynamiczna alokacja VLAN (VP-VMM-DYN), Resolution Immediacy i mapowanie Portgroup-to-EPG',
      designBrief:
        'Zaprojektuj deterministyczną alokację dynamicznych VLAN z VP-VMM-DYN (1100-1199) dla VMM EPG w EuroForge, porównując tryby Pre-Provision, Immediate oraz On-Demand wraz z nazewnictwem grup portów i zużyciem PVLAN dla uSeg.',
      overview:
        'Powiązanie EPG (`EPG-APP`) z `VMM-DOM-VMWARE` uruchamia dwie niezależne decyzje w APIC: **(1) jaki VLAN ID** zostaje przydzielony z `VP-VMM-DYN` (`1100-1199`) dla grupy portów DVS oraz **(2) kiedy** ten VLAN i sprzętowe reguły TCAM `zoning-rule` trafiają na przełączniki leaf (`Node 111/112`). Moment ten kontrolują **Resolution Immediacy (`resImedcy`)** (`Pre-Provision`, `Immediate`, `On-Demand`) i **Deployment Immediacy (`instrImedcy`)**. Błędny dobór powoduje ciche czarne dziury podczas vMotion, ukrytą zależność od LLDP/CDP lub przedwczesne zużycie TCAM.',
      keyConcepts: [
        {
          term: 'Dynamiczna pula VLAN (`VP-VMM-DYN`, `allocMode: dynamic`)',
          detail: 'APIC automatycznie dzierżawi wolny VLAN ID z `VP-VMM-DYN` (`1100-1199`) dla każdego powiązania EPG-to-VMM (`compEpPD`) i programuje go na grupie portów vCenter DVS. Inżynierowie mogą wymusić konkretny VLAN przez `encap` (w wydzielonym bloku statycznym), gdy narzędzia diagnostyczne wymagają stałego tagu — pamiętając, że **uSeg EPG** zużywają **dwa** VLAN-y (Primary + Isolated PVLAN) na jeden EPG.'
        },
        {
          term: 'Resolution Immediacy: `Pre-Provision` vs `Immediate` vs `On-Demand`',
          detail: '`Pre-Provision` wypycha VLAN-y i polityki natychmiast na **wszystkie porty leaf powiązane z `AEP-VMWARE-ESX`** — zero zależności od LLDP/CDP czy aktywnych VM. `Immediate` czeka na wykrycie **sąsiedztwa LLDP/CDP** hiperwizora na porcie (`IFS-ESX-VPC`), po czym programuje ten leaf/vPC. `On-Demand` opóźnia wdrożenie aż do spełnienia **obu** warunków: sąsiedztwa LLDP/CDP **oraz** uruchomienia co najmniej jednej VM w grupie portów.'
        },
        {
          term: 'Deployment Immediacy (`Immediate` vs `On-Demand`)',
          detail: 'W odróżnieniu od Resolution Immediacy, `Deployment Immediacy` (`instrImedcy`) steruje momentem zaprogramowania **reguł kontraktowych TCAM `zoning-rule`** w układzie ASIC po rozwiązaniu VLAN. Ustawienie `Immediate` programuje reguły TCAM równolegle z VLAN, dzięki czemu pierwszy pakiet po vMotion od razu trafia w sprzętowy permit; `On-Demand` czeka na naukę aktywnego MAC/IP na danym leaf.'
        },
        {
          term: 'Nazewnictwo grup portów, flagi bezpieczeństwa i zastrzeżenia mikrosegmentacji',
          detail: 'Domyślna nazwa grupy portów DVS to `Tenant|AppProfile|EPG` (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`), konfigurowalna przez `delimiter` lub `customEpgName` w APIC `4.2+/5.x/6.x`. Flagi bezpieczeństwa (`Allow Promiscuous`, `Forged Transmits`, `MAC Changes`) domyślnie mają wartość `Reject` w `vSwitchPolCont` — wymagając jawnego `Accept` dla zagnieżdżonych hiperwizorów lub klastrowych VIP (`CARP`/`VRRP`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Wyzwalacze pobierania polityki w trybach Resolution Immediacy',
          detail:
            'Kiedy `ALPHA-LEAF-101/102` (`Node 111/112`) otrzymuje dynamiczny VLAN `1102` (`EPG-APP`):\n```\nEPG-APP + VMM-DOM-VMWARE (VP-VMM-DYN -> vlan-1102)\n  |\n  +-- Pre-Provision: Pushes vlan-1102 + BD-APP-102 to ALL leaves on AEP-VMWARE-ESX (no LLDP needed)\n  |\n  +-- Immediate:     Waits for ESXi LLDP/CDP on Node 111/112 Eth1/20-21 -> pushes vlan-1102\n  |\n  +-- On-Demand:     Waits for ESXi LLDP/CDP + active VM attached to PG in VCENTER-ALPHA-01\n```'
        },
        {
          title: 'Lokalne znaczenie VLAN na porcie leaf obowiązuje również dla VMM VLAN',
          detail: 'Chociaż `VP-VMM-DYN` (`1100-1199`) przydziela `EPG-APP` jeden dynamiczny VLAN (`vlan-1102`) na całym DVS `VMM-DOM-VMWARE` (ponieważ grupa portów DVS wymaga spójnego VLAN ID między hostami ESXi w tym DVS), `Node 111` nadal traktuje `vlan-1102` na `Eth1/20` jako lokalną enkapsulację przypisaną do `BD-APP-102` (`vnid`) — o ile nie włączono Per-Port VLAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: upewnij się, że `VP-VMM-DYN` (`1100-1199`) ma rezerwę pojemności (`2x` dla planowanych uSeg EPG) i nie nakłada się z `VP-PHYS-STATIC` (`101-120`) ani `Infra VLAN` (`3967`). Ryzyko operacyjne: ustawienie `On-Demand` + `On-Demand` dla wrażliwych na opóźnienia VM ERP (`EPG-APP`) lub użycie `Immediate` za przełącznikiem blade wycinającym LLDP/CDP powoduje wielosekundowe przerwy przy vMotion albo całkowity brak VLAN na leaf (`vlan-1102` nieobecny w `show vlan extended`).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zmiana `resImedcy` w `fvRsDomAtt` z `On-Demand` na `Immediate` lub `Pre-Provision` jest addytywna i bezprzerwowa, natychmiast wypychając brakujące VLAN-y na podłączone przełączniki leaf. Z kolei jeśli przejście z `Pre-Provision` na `On-Demand` zablokuje ruch z powodu braku LLDP/CDP na przełączniku blade, przywróć niezwłocznie `resImedcy="pre-provision"` w `fvRsDomAtt`, aby w kilka sekund odtworzyć `vlanCktEp` na wszystkich leaf pod `AEP-VMWARE-ESX`.'
        }
      ],
      cliTitles: [
        'Inspekcja Immediacy powiązania VMM, dynamicznego VLAN i leaf vlanCktEp na APIC (Simulated evidence)',
        'Weryfikacja programowania dynamicznego VLAN i Endpoint na ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `compEpPD` potwierdza przydział dynamicznego `vlan-1102` z `VP-VMM-DYN` dla `EPG-APP` (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`); na `Node 111` polecenie `show vlan extended` pokazuje `vlan-1102` przypisany do `BD-APP-102` i `Eth1/20`, a `show endpoint vlan 1102` listuje aktywne wpisy MAC/IP VM.',
      comparisonTable: {
        title: 'ACI VMM Resolution Immediacy: Pre-Provision vs Immediate vs On-Demand',
        headers: ['Parametr', 'Pre-Provision', 'Immediate', 'On-Demand'],
        rows: [
          ['Wyzwalacz wypchnięcia VLAN na leaf', 'Istnieje wiązanie AEP-do-Portu (zawsze)', 'Wykryto sąsiedztwo LLDP/CDP hiperwizora', 'LLDP/CDP + aktywna VM w grupie portów'],
          ['Zależność od LLDP/CDP', 'Brak (działa za UCS FI / blade)', 'Wymagane na vmnic ESXi i leaf IPG', 'Wymagane + synchronizacja inwentarza vCenter'],
          ['Gotowość pierwszego pakietu po vMotion', 'Najszybsza (docelowy leaf już gotowy)', 'Szybka (jeśli host ma sąsiedztwo LLDP)', 'Najwolniejsza, gdy na leaf było 0 VM EPG'],
          ['Zużycie VLAN i TCAM na leaf', 'Najwyższe (każdy leaf AEP ma wszystkie VLAN)', 'Średnie (tylko leaf z hostami ESXi)', 'Najniższe (tylko leaf z aktywnymi VM EPG)'],
          ['Zalecany przypadek w EuroForge', 'Obudowy blade bez LLDP lub ścisłe SLA', 'Standardowe szafy ESXi vPC w DC-ALPHA', 'Duże klastry multi-tenant blisko limitów VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VM w EPG-APP ma poprawną grupę portów TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP w vCenter, ale pingi do Anycast Gateway 10.102.1.1 zawodzą całkowicie',
          causes: [
            '`fvRsDomAtt` używa `Immediate` lub `On-Demand`, lecz `LLDP`/`CDP` jest wyłączone na `IPG-VPC-ESX-LACP` albo `vmnic` ESXi (lub blokowane przez przełącznik pośredni), więc `vlan-1102` nigdy nie trafił na `Node 111`.',
            'Grupa portów vCenter ma ustawione `Reject` dla `Forged Transmits` lub `MAC Changes` przy zagnieżdżonym/klastrowym MAC VM.'
          ],
          resolution: [
            'Sprawdź `show vlan extended` na `Node 111/112` pod kątem obecności `vlan-1102` oraz `show lldp neighbors` pod kątem wykrycia `vmnic`.',
            'Włącz `LLDP` (`Rx/Tx`) na `IPG-VPC-ESX-LACP` i `VMM-DOM-VMWARE` `vSwitchPolCont` (lub przełącz `fvRsDomAtt` na `Pre-Provision`, jeśli sprzęt pośredni wycina LLDP).'
          ]
        },
        {
          symptom: 'APIC zgłasza błąd F0467 (vlan-comp-err / encap-exhausted) przy przypinaniu nowego uSeg EPG do VMM-DOM-VMWARE',
          causes: [
            'Pula `VP-VMM-DYN` (`1100-1199`, 100 VLAN) wyczerpała się, ponieważ uSeg EPG zużywają pary Primary + Isolated PVLAN.',
            'Inżynier przypiął statyczny `encap` wewnątrz `VP-VMM-DYN`, co koliduje z alokacją dynamiczną lub `VP-PHYS-STATIC`.'
          ],
          resolution: [
            'Przeprowadź audyt przydzielonych VLAN przez `moquery -c compEpPD` i `moquery -c vlanCktEp`, aby obliczyć wolną pojemność `VP-VMM-DYN`.',
            'Rozszerz `VP-VMM-DYN` o czysty, rozłączny blok dynamiczny (np. `1200-1399`) i przenieś statycznie przypięte VLAN-y do dedykowanego bloku statycznego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij różnicę między Resolution Immediacy a Deployment Immediacy w powiązaniu domeny VMM (`fvRsDomAtt`).',
          a: 'B1-B2: Resolution Immediacy określa, kiedy leaf pobiera VLAN i powiązanie EPG/BD, natomiast Deployment Immediacy decyduje, kiedy reguły kontraktowe `zoning-rule` trafiają do sprzętowego TCAM. Szczegóły Senior: Przy `Resolution = Immediate` APIC czeka na sąsiedztwo LLDP/CDP z ESXi na `Node 111/112` `Eth1/20-21`, zanim wypchnie `vlan-1102` i `BD-APP-102`. Przy `Deployment = On-Demand` nawet po rozwiązaniu `vlan-1102` APIC wstrzymuje reguły kontraktowe w TCAM do momentu pojawienia się punktu końcowego na tym leaf. Dla produkcyjnego vMotion w `EPG-APP` zestaw `Resolution = Immediate` (lub `Pre-Provision`) + `Deployment = Immediate` eliminuje opóźnienie programowania TCAM dla pierwszego pakietu. Dopytanie: Co przy `Resolution = On-Demand` i `Deployment = Immediate`? TCAM czeka na spełnienie warunku Resolution (LLDP + aktywna VM), po czym programuje się natychmiast.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego `Immediate` Resolution Immediacy zawodzi po cichu, gdy hosty ESXi pracują za Cisco UCS Fabric Interconnect lub starszymi przełącznikami blade?',
          a: 'B1-B2: Ponieważ `Immediate` wymaga, aby APIC widział ramki LLDP lub CDP bezpośrednio od hiperwizora ESXi na porcie leaf, a UCS FI lub nieprzezroczyste przełączniki blade przejmują bądź przepisują LLDP/CDP. Szczegóły Senior: `Node 111` widzi Chassis ID pochodzące z UCS FI zamiast z `ESXi-Host-01` (`compHv` `vmnic`), więc APIC nie dopasowuje hiperwizora do `IFS-ESX-VPC` i nigdy nie wypycha `vlan-1102` na leaf! W środowiskach blade bez passthrough architekci muszą stosować `Pre-Provision` (lub włączyć LLDP passthrough na UCS tam, gdzie jest wspierane). Dopytanie: Jak sprawdzić, czy `Node 111` widzi ESXi bezpośrednio? Wykonaj `show lldp neighbors` na leaf i porównaj Chassis ID z `moquery -c compHv`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak uSeg EPG w ACI wpływają na pojemność dynamicznych VLAN w VP-VMM-DYN w porównaniu ze zwykłymi VMM EPG?',
          a: 'B1-B2: Standardowe VMM EPG zużywają jeden dynamiczny VLAN na EPG, podczas gdy uSeg EPG wymagają izolacji Private VLAN (PVLAN) na DVS i zużywają dwa dynamiczne VLAN-y (Primary + Isolated) na jeden uSeg EPG. Szczegóły Senior: Aby wymusić mikrosegmentację w ramach `BD-APP-102` między VM z tej samej podsieci bez omijania TCAM przez lokalny switching DVS, APIC konfiguruje grupę portów DVS jako PVLAN Isolated (wymuszając wyjście ruchu w górę do `ALPHA-LEAF-101`, gdzie leaf stosuje kontrakt i odbija ramkę). Podwaja to zużycie `VP-VMM-DYN` (`100` VLAN = maks. `50` uSeg EPG). Dopytanie: Jaka jest alternatywa dla PVLAN uSeg w APIC `5.x/6.x`? Endpoint Security Groups (ESG) z Intra-EPG Isolation lub selektorami tagów/IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół bezpieczeństwa EuroForge prosi o przewidywalny VLAN ID (np. VLAN 1102) w VMM-DOM-VMWARE do korelacji SPAN/przechwytywania pakietów bez utraty automatyzacji grup portów VMM. Jak zaprojektować to bezpiecznie?',
          a: 'B1-B2: Przydziel wydzielony blok statyczny wewnątrz puli VMM i wskaż statyczny `encap` (`vlan-1102`) w `fvRsDomAtt`, zamiast pozwalać APIC losować z zakresu dynamicznego. Szczegóły Senior: W APIC `fvnsEncapBlk` wspiera łączenie bloku `static` (np. `1100-1119`) i bloku `dynamic` (`1120-1199`) w ramach `VP-VMM-DYN` (blok statyczny w puli dynamicznej jest oficjalnie wspierany dla jawnych przypisań `encap` w `fvRsDomAtt`). Gwarantuje to, że `EPG-APP` zawsze dostanie `vlan-1102` w `VCENTER-ALPHA-01`, jednocześnie chroniąc go przed wydaniem innemu EPG przez alokator dynamiczny. Dopytanie: Co się stanie przy podaniu `encap vlan-1102` w czysto `dynamic` bloku? APIC odrzuci konfigurację lub zgłosi błąd kolizji puli (`F0467`).',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie trybów Resolution Immediacy oraz stanu dynamicznych VLAN na Node 111',
        objectives: [
          'Prześledzić alokację dynamicznego VLAN z `VP-VMM-DYN` (`1100-1199`) przez `compEpPD` aż do `show vlan extended` na `Node 111`.',
          'Zaobserwować, jak `On-Demand` vs `Pre-Provision` wpływa na obecność `vlanCktEp` na leaf przy zerowej liczbie uruchomionych VM.'
        ],
        steps: [
          'Odpytaj `fvRsDomAtt` dla `EPG-APP` (`VMM-DOM-VMWARE`) i zapisz bieżące wartości `resImedcy` oraz `instrImedcy`.',
          'Sprawdź `show vlan extended` na `Node 111` i `Node 113` (leaf bez hostów ESXi na `AEP-VMWARE-ESX` vs leaf z hostami ESXi).',
          'Zasymuluj przełączenie `resImedcy` między `immediate` a `pre-provision`, weryfikując cykl życia `vlan-1102` w `moquery -c vlanCktEp`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. aci5d3-svc-esxi-uplinks-teaming-mobility
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-esxi-uplinks-teaming-mobility',
    {
      title: 'Балансування ESXi vSwitch (LACP Active проти MAC-Pinning), мобільність vMotion та залежності виявлення',
      designBrief:
        'Оберіть і перевірте оптимальну політику балансування аплінків ESXi (LACP Active + IP Hash проти MAC-Pinning + Originating Virtual Port / LBT) на vPC leaf-комутаторах EuroForge Node 111/112, гарантуючи нульові втрати при vMotion та надійне виявлення LLDP/CDP.',
      overview:
        'Навіть здорова фабрика ACI втрачає пакети ВМ або спричиняє флапінг MAC, якщо **Interface Policy Group (`IPG-VPC-ESX-LACP`)** суперечить **режиму teaming у VMware DVS**. На `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/20-21`) існують два перевірені промислові проєкти: **(1) `LACP Active` vPC** у парі з **Enhanced/Basic LACP (`Route Based on IP Hash`)** на DVS, або **(2) `ACI MAC-Pinning` (`pcMode: mac-pin`)** у парі з **Route Based on Originating Virtual Port** чи **Route Based on Physical NIC Load (LBT)**. Змішування LACP на leaf із non-LACP teaming на ESXi — або помилковий `Notify Switches` чи `LLDP` — ламає vMotion.',
      keyConcepts: [
        {
          term: 'LACP Active (`IPG-VPC-ESX-LACP`) + DVS IP Hash',
          detail: 'Вимагає ліцензії VMware **Enterprise Plus** DVS (`LACP` LAG). `Node 111` і `Node 112` обʼєднують `Eth1/20` і `Eth1/21` у vPC (`Po20`) та очікують LACP PDU (`Active`) від `vmnic0`/`vmnic1`. Переваги: справжній ECMP по потоках для багатопотокових ВМ і проактивний контроль каналу. Застереження: PXE-завантаження ESXi до ініціалізації DVS LACP вимагає вимкненого `LACP Suspend Individual` (або резервного незалежного VLAN).'
        },
        {
          term: 'ACI `MAC-Pinning` (`mac-pin`) + Originating Port / Physical NIC Load',
          detail: 'У режимі `mac-pin` leaf-пара ACI трактує кожен аплінк ESXi як незалежний фізичний порт (без переговорів LACP), зберігаючи однакову політику VLAN/EPG. ESXi використовує `Originating Virtual Port` або `Physical NIC Load (LBT)`, закріплюючи кожен MAC-адрес ВМ за одним `vmnic`. Переваги: відсутність проблем PXE, нульовий ризик розбіжності хешування та автоматичне перебалансування LBT вище 75% завантаження.'
        },
        {
          term: 'Мобільність vMotion, `Notify Switches` та збіжність Endpoint Plane',
          detail: 'Коли ВМ мігрує через vMotion з хоста на `Node 111/112` на `Node 113/114`, на DVS **ОБОВʼЯЗКОВО** має бути ввімкнено `Notify Switches = Yes`, щоб цільовий хост миттєво відправив кадр **RARP / GARP**. Новий leaf (`Node 113`) вивчає MAC/IP ВМ в `epm`, оновлює базу **COOP** на spine і прибирає стару привʼязку з `Node 111/112`, запобігаючи багатосекундним втратам.'
        },
        {
          term: 'Залежності виявлення CDP проти LLDP на VMware vSwitch',
          detail: 'VMware Standard vSwitch (VSS) підтримує **лише CDP** (без LLDP), тоді як VMware **DVS** підтримує **CDP і LLDP** (типово на DVS стоїть `Listen`; `vSwitchPolCont` має явно задавати `LLDP = Both` або `CDP = Both` у парі з `IPG-VPC-ESX-LACP`). **Застереження**: не вмикайте CDP і LLDP одночасно на одному порту, якщо версія має ризик дублювання сусідства `compHv` — стандартизуйтеся на **LLDP** для DVS і Nexus 9000.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розміщення пакетів LACP Active vPC проти MAC-Pinning на Node 111/112',
          detail:
            'Архітектура аплінків ESXi у EuroForge `DC-ALPHA`:\n```\nOPTION A: LACP Active + DVS LACP LAG        OPTION B: ACI MAC-Pinning + LBT / Orig Port\n[ESXi Host] (vmnic0 + vmnic1 in LAG)        [ESXi Host] (VM-A -> vmnic0, VM-B -> vmnic1)\n   |  LACP PDUs  |  LACP PDUs                  |  No LACP   |  No LACP\n[Node 111]====vPC====[Node 112]             [Node 111]---(mac-pin)---[Node 112]\n* Hash determines link per flow             * Each VM MAC pinned to 1 vmnic; Notify Switches=Yes\n* Caution: PXE boot needs fallback!         * Zero PXE trap; simplest ESXi maintenance\n```'
        },
        {
          title: 'Критичні антипатерни, що викликають приховані втрати',
          detail: 'Три найнебезпечніші розбіжності в експлуатації: (1) увімкнення `LACP Active` в ACI без LACP на ESXi (ACI блокує порти при `suspend-individual` або втрачає зворотний трафік); (2) використання `Route Based on IP Hash` на ESXi поверх портів `mac-pin` в ACI (викликає постійний флапінг MAC між `Node 111` і `Node 112` та карантин **Rogue Endpoint**); (3) `Notify Switches = No` під час vMotion.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перед підключенням хостів ESXi звірте `pcMode` (`lacp-active` проти `mac-pin`) у `vSwitchPolCont` (`VMM-DOM-VMWARE`) і `IPG-VPC-ESX-LACP` (`infraAccBndlGrp`), а також підтвердьте `Notify Switches = Yes` на кожній портгрупі. Операційний ризик: зміна `pcMode` з `mac-pin` на `lacp-active` на активному `infraAccBndlGrp` одночасно обриває весь трафік VMkernel (`vMotion`, `vSAN`, `NFS`) і всіх ВМ до завершення міграції LAG у vCenter.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: ніколи не перемикайте `pcMode` безпосередньо на спільному `IPG-VPC-ESX-LACP` живого кластера. Використовуйте **Clone-and-Migrate**: залиште `IPG-VPC-ESX-LACP` недоторканим, створіть канарковий vPC IPG (`IPG-VPC-ESX-MACPIN-V2`) для одного виведеного в `Maintenance Mode` хоста ESXi, перевірте vMotion і фейловер, і лише потім переводьте решту хостів. У разі збою поверніть `IFS` канаркового хоста на `IPG-VPC-ESX-LACP`.'
        }
      ],
      cliTitles: [
        'Перевірка політики LACP/MAC-Pinning, сусідства LLDP та pNIC ESXi на APIC (Simulated evidence)',
        'Перевірка vPC-каналу, сусіда LACP і мобільності Endpoint ВМ на ALPHA-LEAF-101/102 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary` на `Node 111` підтверджує `Po20` у стані `(P)` (`Eth1/20(P)`), `show lacp neighbor` показує активні PDU від ESXi `vmnic0`, `show lldp neighbors` визначає FQDN хоста ESXi, а `show endpoint mac 0050.568a.1102` миттєво оновлює тунель leaf після vMotion.',
      comparisonTable: {
        title: 'Політики teaming ESXi проти режимів ACI vPC Interface Policy Group',
        headers: ['Режим teaming ESXi DVS', 'Потрібний режим ACI IPG', 'Поведінка LACP / PXE-завантаження', 'Ризик MAC Flap / Rogue EP', 'Операційна складність'],
        rows: [
          ['DVS LACP LAG + IP Hash', 'vPC LACP Active', 'Потрібен disable-suspend-individual для PXE', 'Низький (якщо LAG на всіх аплінках)', 'Вища (поетапна міграція DVS LAG)'],
          ['Originating Virtual Port ID', 'vPC MAC-Pinning (mac-pin)', 'Без LACP; нативна підтримка PXE та ESXi', 'Відсутній (MAC закріплений за 1 vmnic)', 'Найнижча (проста базова модель)'],
          ['Physical NIC Load (LBT)', 'vPC MAC-Pinning (mac-pin)', 'Без LACP; баланс при >75% навантаження', 'Відсутній (RARP оновлює leaf при балансі)', 'Низька (найкращий баланс простоти й навантаження)'],
          ['IP Hash (Static EtherChannel)', 'vPC Static Mode On (не рек.)', 'Крихкий; немає контролю живості LACP PDU', 'Високий при помилці 1 аплінка', 'Уникати в нових проєктах ACI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після міграції хоста ESXi на IPG-VPC-ESX-LACP у ACI спрацьовує Rogue Endpoint Control і ВМ періодично втрачають пакети кожні кілька секунд',
          causes: [
            'Портгрупа DVS хоста ESXi досі використовує `Route Based on IP Hash` проти ACI IPG `mac-pin` (або навпаки), через що MAC ВМ стрибає між `Node 111` і `Node 112`.',
            'Один хост ESXi має один `vmnic` у LACP LAG, а другий `vmnic` — поза LAG.'
          ],
          resolution: [
            'Перевірте `show port-channel summary` та `show endpoint mac <vm-mac> history` на `Node 111/112` для підтвердження швидких перемикань інтерфейсів.',
            'Узгодьте політику teaming DVS (`LACP` для `lacp-active`, або `Originating Virtual Port` / `LBT` для `mac-pin`) і зніміть карантин Rogue Endpoint за потреби.'
          ]
        },
        {
          symptom: 'Трафік ВМ пропадає на 60-300 секунд одразу після vMotion з Node 111 на Node 113, доки сама ВМ не надішле пінг',
          causes: [
            'На портгрупі DVS вимкнено `Notify Switches` (`No`), тому ESXi не надіслав RARP/GARP після завершення vMotion.',
            '`EPG-APP` на `Node 113` використовує `On-Demand` Resolution Immediacy і чекав події vCenter + OpFlex.'
          ],
          resolution: [
            'Перевірте `Notify Switches = Yes` у `vSwitchPolCont` (`VMM-DOM-VMWARE`) і підтвердьте передачу в `compEpPD`.',
            'Установіть `Resolution Immediacy = Immediate` (або `Pre-Provision`) і `Deployment Immediacy = Immediate` для `EPG-APP` `fvRsDomAtt`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому багато досвідчених архітекторів ACI обирають `MAC-Pinning` з VMware `Load-Based Teaming (LBT)` замість `LACP Active` для хостів ESXi?',
          a: 'B1-B2: `MAC-Pinning` у поєднанні з VMware `LBT` (`Route Based on Physical NIC Load`) забезпечує динамічне балансування аплінків без складності LACP та пасток PXE-завантаження. Деталі Senior: З `LACP Active` (`IPG-VPC-ESX-LACP`) новий хост ESXi під час PXE-завантаження не може підняти LACP LAG без вимкнення `Suspend Individual` в ACI, а міграція живих хостів у DVS LAG вимагає поетапного переключення. У `mac-pin` `Eth1/20` на `Node 111` і `Eth1/21` на `Node 112` працюють як незалежні порти, а VMware LBT автоматично переносить MAC-адреси ВМ (з RARP через `Notify Switches`), коли завантаження `vmnic` перевищує 75%. Уточнення: Коли `LACP Active` усе ж кращий? Коли один потік чи трафік vMotion/сховища потребує ECMP-розподілу понад смугу одного фізичного NIC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається в ACI, якщо на VMware DVS вимкнено `Notify Switches` під час vMotion, і як `epm` зрештою відновлюється?',
          a: 'B1-B2: Без `Notify Switches = Yes` цільовий leaf не отримує RARP після vMotion, тому фабрика продовжує слати трафік на старий leaf, доки ВМ сама не надішле пакет або запис не застаріє. Деталі Senior: Коли ВМ мігрує з `Node 111` на `Node 113`, `Node 111` ще тримає MAC/IP ВМ у локальному `epm`, а spine (`COOP`) вказують на TEP `Node 111`. Вхідний трафік падає або йде в старий бік, доки ВМ не відправить вихідний пакет (тригер data-plane learning на `Node 113` -> оновлення `COOP` -> `Bounce`). `Notify Switches = Yes` змушує ESXi одразу слати RARP, зменшуючи збіжність до мілісекунд. Уточнення: Яка ще функція ACI опитує «мовчазні» хости? `Endpoint Retention` / `GARP-based EP Move Detection`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Адміністратор VMware ввімкнув `Route Based on IP Hash` на портгрупі DVS, тоді як ACI leaf IPG налаштований як `mac-pin`. Поясніть точний механізм апаратної відмови.',
          a: 'B1-B2: Хост ESXi розкидає вихідні пакети одного MAC ВМ по `vmnic0` (`Node 111`) і `vmnic1` (`Node 112`), змушуючи ACI фіксувати стрибки одного MAC/IP між двома необʼєднаними leaf-портами й вмикати карантин Rogue Endpoint. Деталі Senior: У режимі `mac-pin` `Node 111` і `Node 112` НЕ утворюють спільний vPC port-channel для цього хоста — кожен порт лишається автономним (`Eth1/20` проти `Eth1/21`). Коли ESXi хешує потік-1 у `vmnic0`, а потік-2 у `vmnic1`, `Node 111` і `Node 112` щомілісекунди перезаписують власника MAC у COOP. За кілька секунд **Rogue Endpoint Control** (`epControlP`) фіксує надмірну частоту `epMove` і блокує MAC (`F2761`/`F2762`). Уточнення: Як це виправити? Перевести ESXi на `Originating Virtual Port` / `LBT`, або мігрувати обидві сторони на `LACP Active` vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Проєктуючи стійки ESXi DC-ALPHA з LACP Active (`IPG-VPC-ESX-LACP`), як гарантувати надійне PXE-завантаження / Auto Deploy нових серверів?',
          a: 'B1-B2: Вимкніть `Suspend Individual Port` (`suspend-individual`) у політиці ACI LACP (`lacpLagPol`), щоб сервер на етапі BIOS/PXE, який ще не говорить LACP, міг обмінюватися трафіком через окремий лінк до завантаження ESXi DVS. Деталі Senior: За замовчуванням політика LACP в ACI має прапорець `Suspend Individual` (`ctrl: susp-ind`), через що `Node 111` переводить `Eth1/20` у стан `suspended` `(s)` за відсутності LACP PDU — блокуючи BIOS PXE і DHCP-інсталятор ESXi! Створивши `POL-LACP-ACTIVE-NOSUSPEND` (`susp-ind` вимкнено) для `IPG-VPC-ESX-LACP`, `Eth1/20` працює як індивідуальний порт під час PXE і автоматично обʼєднується в `Po20` після підняття DVS LACP. Уточнення: Який ризик виникає без `susp-ind`? До підняття LACP активний лише один лінк; лишайте STP BPDU Guard / MCP увімкненими.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ESXi LACP проти MAC-Pinning та збіжності RARP при vMotion',
        objectives: [
          'Перевірити узгодженість між `IPG-VPC-ESX-LACP`, `VMM-DOM-VMWARE` `vSwitchPolCont` та `Po20` на `Node 111/112`.',
          'Простежити мобільність кінцевої точки з `Node 111` на `Node 113` під час симульованого vMotion.'
        ],
        steps: [
          'Перевірте `vmmVSwitchPolCont` і `lacpLagPol` на `APIC-ALPHA-01`, підтвердивши узгодженість `lacp-active` (або `mac-pin`).',
          'Виконайте `show lacp neighbor` і `show lldp neighbors` на `Node 111` і `Node 112` для інтерфейсів `Eth1/20-21`.',
          'Звірте `show endpoint mac 0050.568a.1102` до і після симульованого vMotion для перевірки миттєвого оновлення COOP/leaf.'
        ]
      }
    },
    {
      title: 'Teaming ESXi vSwitch (LACP Active vs MAC-Pinning), mobilność vMotion i zależności wykrywania',
      designBrief:
        'Dobierz i zweryfikuj optymalną politykę teamingu uplinków ESXi (LACP Active + IP Hash vs MAC-Pinning + Originating Virtual Port / LBT) na przełącznikach vPC leaf EuroForge Node 111/112, zapewniając bezstratne vMotion oraz niezawodne wykrywanie LLDP/CDP.',
      overview:
        'Nawet zdrowa fabryka ACI traci pakiety VM lub powoduje flapy MAC, gdy **ACI Interface Policy Group (`IPG-VPC-ESX-LACP`)** kłóci się z **trybem teamingu VMware DVS**. Na `ALPHA-LEAF-101/102` (`Node 111/112`, `Eth1/20-21`) sprawdzają się dwa wzorce produkcyjne: **(1) `LACP Active` vPC** w parze z **Enhanced/Basic LACP (`Route Based on IP Hash`)** na DVS, albo **(2) `ACI MAC-Pinning` (`pcMode: mac-pin`)** w parze z **Route Based on Originating Virtual Port** lub **Route Based on Physical NIC Load (LBT)**. Mieszanie LACP na leaf z teamingiem bez LACP na ESXi — lub błędne `Notify Switches` i `LLDP` — przerywa vMotion.',
      keyConcepts: [
        {
          term: 'LACP Active (`IPG-VPC-ESX-LACP`) + DVS IP Hash',
          detail: 'Wymaga licencji VMware **Enterprise Plus** DVS (`LACP` LAG). Zarówno `Node 111`, jak i `Node 112` agregują `Eth1/20` i `Eth1/21` w vPC (`Po20`) i oczekują ramek LACP PDU (`Active`) od `vmnic0`/`vmnic1`. Zalety: prawdziwy ECMP per przepływ dla wielostrumieniowych VM oraz aktywna kontrola łącza. Zastrzeżenie: bootowanie PXE hosta ESXi przed inicjacją DVS LACP wymaga wyłączenia `LACP Suspend Individual` (lub niezależnego VLAN bootowania).'
        },
        {
          term: 'ACI `MAC-Pinning` (`mac-pin`) + Originating Port / Physical NIC Load',
          detail: 'W trybie `mac-pin` przełączniki leaf ACI traktują każdy uplink ESXi jako niezależny port fizyczny (bez negocjacji LACP), utrzymując spójną politykę VLAN/EPG. ESXi stosuje `Originating Virtual Port` lub `Physical NIC Load (LBT)`, przypinając każdy adres MAC VM do jednego `vmnic`. Zalety: brak pułapek PXE, brak czarnych dziur przy niezgodnym hashowaniu i automatyczne równoważenie LBT powyżej 75% obciążenia.'
        },
        {
          term: 'Mobilność vMotion, `Notify Switches` i zbieżność płaszczyzny Endpoint',
          detail: 'Gdy VM wykonuje vMotion z hosta na `Node 111/112` na `Node 113/114`, DVS **MUSI** mieć ustawione `Notify Switches = Yes`, aby host docelowy natychmiast wysłał ramkę **RARP / GARP**. Nowy leaf (`Node 113`) uczy się MAC/IP VM w `epm`, aktualizuje bazę **COOP** na spine i czyści stary wpis z `Node 111/112`, unikając wielosekundowych przerw.'
        },
        {
          term: 'Zależności wykrywania CDP vs LLDP na przełącznikach VMware vSwitch',
          detail: 'VMware Standard vSwitch (VSS) obsługuje **wyłącznie CDP** (brak LLDP), natomiast VMware **DVS** obsługuje **CDP i LLDP** (domyślnie DVS ma `Listen`; `vSwitchPolCont` powinien jawnie ustawiać `LLDP = Both` lub `CDP = Both` zgodnie z `IPG-VPC-ESX-LACP`). **Zastrzeżenie**: nie włączaj jednocześnie CDP i LLDP na tym samym porcie, jeśli grozi to wyścigiem duplikatów `compHv` — ustandaryzuj **LLDP** na DVS i Nexus 9000.'
        }
      ],
      architectureDetails: [
        {
          title: 'Umieszczanie pakietów LACP Active vPC vs MAC-Pinning na Node 111/112',
          detail:
            'Architektura uplinków ESXi w EuroForge `DC-ALPHA`:\n```\nOPTION A: LACP Active + DVS LACP LAG        OPTION B: ACI MAC-Pinning + LBT / Orig Port\n[ESXi Host] (vmnic0 + vmnic1 in LAG)        [ESXi Host] (VM-A -> vmnic0, VM-B -> vmnic1)\n   |  LACP PDUs  |  LACP PDUs                  |  No LACP   |  No LACP\n[Node 111]====vPC====[Node 112]             [Node 111]---(mac-pin)---[Node 112]\n* Hash determines link per flow             * Each VM MAC pinned to 1 vmnic; Notify Switches=Yes\n* Caution: PXE boot needs fallback!         * Zero PXE trap; simplest ESXi maintenance\n```'
        },
        {
          title: 'Krytyczne antywzorce powodujące ciche gubienie pakietów',
          detail: 'Trzy częste niezgodności w środowiskach produkcyjnych: (1) włączenie `LACP Active` na ACI bez LACP po stronie ESXi (ACI zawiesza porty przy `suspend-individual` lub gubi ruch powrotny); (2) użycie `Route Based on IP Hash` na ESXi wobec portów `mac-pin` w ACI (wywołuje ciągły flapping MAC między `Node 111` i `Node 112` oraz kwarantannę **Rogue Endpoint**); (3) `Notify Switches = No` podczas vMotion.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: przed podłączeniem hostów ESXi sprawdź zgodność `pcMode` (`lacp-active` vs `mac-pin`) w `vSwitchPolCont` (`VMM-DOM-VMWARE`) i `IPG-VPC-ESX-LACP` (`infraAccBndlGrp`) oraz potwierdź `Notify Switches = Yes` na każdej grupie portów. Ryzyko operacyjne: zmiana `pcMode` z `mac-pin` na `lacp-active` na działającym `infraAccBndlGrp` jednocześnie odcina cały ruch VMkernel (`vMotion`, `vSAN`, `NFS`) i VM aż do zakończenia migracji LAG w vCenter.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: nigdy nie przełączaj `pcMode` bezpośrednio na współdzielonym `IPG-VPC-ESX-LACP` aktywnego klastra. Zastosuj **Clone-and-Migrate**: zostaw `IPG-VPC-ESX-LACP` nietknięte, utwórz kanarkowe vPC IPG (`IPG-VPC-ESX-MACPIN-V2`) dla jednego hosta ESXi w `Maintenance Mode`, przetestuj vMotion i failover, i dopiero potem migruj kolejne hosty. W razie problemu przepnij `IFS` hosta kanarkowego z powrotem na `IPG-VPC-ESX-LACP`.'
        }
      ],
      cliTitles: [
        'Weryfikacja polityki LACP/MAC-Pinning, sąsiedztwa LLDP i kart pNIC ESXi na APIC (Simulated evidence)',
        'Weryfikacja vPC, sąsiada LACP i mobilności Endpoint VM na ALPHA-LEAF-101/102 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show port-channel summary` na `Node 111` potwierdza `Po20` w stanie `(P)` (`Eth1/20(P)`), `show lacp neighbor` pokazuje aktywne ramki PDU od ESXi `vmnic0`, `show lldp neighbors` rozwiązuje FQDN hosta ESXi, a `show endpoint mac 0050.568a.1102` natychmiast odzwierciedla nowy tunel leaf po vMotion.',
      comparisonTable: {
        title: 'Polityki teamingu ESXi vs tryby ACI vPC Interface Policy Group',
        headers: ['Tryb teamingu ESXi DVS', 'Wymagany tryb ACI IPG', 'Zachowanie LACP / bootowanie PXE', 'Ryzyko MAC Flap / Rogue EP', 'Złożoność operacyjna'],
        rows: [
          ['DVS LACP LAG + IP Hash', 'vPC LACP Active', 'Wymaga disable-suspend-individual dla PXE', 'Niskie (gdy LAG na wszystkich uplinkach)', 'Wyższa (etapowa migracja DVS LAG)'],
          ['Originating Virtual Port ID', 'vPC MAC-Pinning (mac-pin)', 'Brak LACP; natywnie gotowy pod PXE i ESXi', 'Brak (MAC przypięty do 1 vmnic)', 'Najniższa (najprostszy standard)'],
          ['Physical NIC Load (LBT)', 'vPC MAC-Pinning (mac-pin)', 'Brak LACP; równoważy powyżej 75% pasma', 'Brak (RARP aktualizuje leaf przy zmianie)', 'Niska (optymalny balans prostoty i obciążenia)'],
          ['IP Hash (Static EtherChannel)', 'vPC Static Mode On (niezalec.)', 'Kruchy; brak kontroli żywotności LACP PDU', 'Wysokie przy błędzie okablowania 1 łącza', 'Unikać w nowych wdrożeniach ACI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po migracji hosta ESXi na IPG-VPC-ESX-LACP ACI uruchamia Rogue Endpoint Control i VM tracą pakiety co kilka sekund',
          causes: [
            'Grupa portów DVS na ESXi nadal używa `Route Based on IP Hash` wobec portu ACI `mac-pin` (lub odwrotnie), przez co MAC VM skacze między `Node 111` i `Node 112`.',
            'Pojedynczy host ESXi ma jeden `vmnic` w LAG LACP, a drugi poza LAG.'
          ],
          resolution: [
            'Sprawdź `show port-channel summary` oraz `show endpoint mac <vm-mac> history` na `Node 111/112`, aby potwierdzić częste zmiany interfejsu.',
            'Uzgodnij politykę teamingu DVS (`LACP` dla `lacp-active`, lub `Originating Virtual Port` / `LBT` dla `mac-pin`) i wyczyść ewentualną kwarantannę Rogue Endpoint.'
          ]
        },
        {
          symptom: 'Ruch VM zamiera na 60-300 sekund tuż po vMotion z Node 111 na Node 113, dopóki sama VM nie wyśle pingu',
          causes: [
            'W grupie portów DVS ustawiono `Notify Switches = No`, więc ESXi nie wysłał RARP/GARP po zakończeniu vMotion.',
            '`EPG-APP` na `Node 113` używa trybu `On-Demand` i czekał na zdarzenie vCenter + OpFlex.'
          ],
          resolution: [
            'Upewnij się, że `Notify Switches = Yes` w `vSwitchPolCont` (`VMM-DOM-VMWARE`) i potwierdź propagację w `compEpPD`.',
            'Ustaw `Resolution Immediacy = Immediate` (lub `Pre-Provision`) oraz `Deployment Immediacy = Immediate` w `EPG-APP` `fvRsDomAtt`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wielu starszych architektów ACI preferuje `MAC-Pinning` z VMware `Load-Based Teaming (LBT)` zamiast `LACP Active` dla hostów ESXi?',
          a: 'B1-B2: `MAC-Pinning` w parze z VMware `LBT` (`Route Based on Physical NIC Load`) daje dynamiczne równoważenie uplinków bez złożoności negocjacji LACP i pułapek PXE. Szczegóły Senior: Przy `LACP Active` (`IPG-VPC-ESX-LACP`) bootujący przez PXE host ESXi nie zestawi LACP LAG bez wyłączenia `Suspend Individual` w ACI, a migracja pracujących hostów na DVS LAG wymaga ostrożnego etapowania. W `mac-pin` `Eth1/20` na `Node 111` i `Eth1/21` na `Node 112` są niezależne, podczas gdy VMware LBT automatycznie przenosi MAC-i VM (z RARP przez `Notify Switches`), gdy obciążenie `vmnic` przekroczy 75%. Dopytanie: Kiedy `LACP Active` jest wyraźnie lepsze? Gdy pojedynczy przepływ VM lub ruch vMotion/storage potrzebuje hashowania ECMP ponad przepustowość jednej karty NIC.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się w ACI, gdy `Notify Switches` jest wyłączone na VMware DVS podczas vMotion, i jak `epm` ostatecznie wraca do poprawnego stanu?',
          a: 'B1-B2: Bez `Notify Switches = Yes` docelowy leaf nie otrzymuje ramki RARP po vMotion, więc fabryka nadal kieruje ruch do starego leaf, dopóki VM nie wyśle pakietu lub wpis nie wygaśnie. Szczegóły Senior: Po przeniesieniu VM z `Node 111` na `Node 113`, `Node 111` nadal przechowuje MAC/IP VM w lokalnym `epm`, a spine (`COOP`) wskazuje na TEP `Node 111`. Ruch przychodzący ginie lub trafia do starego portu, aż VM nada pakiet wychodzący (wyzwalając naukę w płaszczyźnie danych na `Node 113` -> aktualizację `COOP` -> `Bounce`). Włączenie `Notify Switches = Yes` wymusza natychmiastowy RARP z ESXi, skracając zbieżność poniżej sekundy. Dopytanie: Jaka inna funkcja ACI sonduje ciche punkty końcowe? `Endpoint Retention` / `GARP-based EP Move Detection`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Administrator VMware włączył `Route Based on IP Hash` na grupie portów DVS, gdy ACI leaf IPG ma tryb `mac-pin`. Wyjaśnij dokładny mechanizm awarii sprzętowej.',
          a: 'B1-B2: Host ESXi rozrzuca pakiety wychodzące tego samego MAC VM między `vmnic0` (`Node 111`) i `vmnic1` (`Node 112`), powodując szybkie przeskoki MAC/IP między dwoma niezgrupowanymi leafami i kwarantannę Rogue Endpoint. Szczegóły Senior: W trybie `mac-pin` `Node 111` i `Node 112` NIE tworzą wspólnego vPC port-channel dla tego hosta — każdy port pozostaje osobnym interfejsem (`Eth1/20` vs `Eth1/21`). Gdy ESXi kieruje przepływ 1 przez `vmnic0`, a przepływ 2 przez `vmnic1`, oba leafe co milisekundę przejmują własność MAC w COOP. Po kilku sekundach **Rogue Endpoint Control** (`epControlP`) wykrywa nadmierne `epMove` i blokuje MAC (`F2761`/`F2762`). Dopytanie: Jak to naprawić? Przełączyć ESXi na `Originating Virtual Port` / `LBT` albo zmigrować obie strony na `LACP Active` vPC.',
          difficulty: 'Senior'
        },
        {
          q: 'Projektując szafy ESXi DC-ALPHA z LACP Active (`IPG-VPC-ESX-LACP`), jak zagwarantujesz niezawodne działanie PXE boot / ESXi Auto Deploy?',
          a: 'B1-B2: Wyłącz `Suspend Individual Port` (`suspend-individual`) w polityce ACI LACP (`lacpLagPol`), aby startujący z BIOS/PXE host nieznający jeszcze LACP otrzymywał ruch na pojedynczym łączu aż do załadowania DVS LACP. Szczegóły Senior: Domyślnie polityka LACP w ACI ma włączoną opcję `Suspend Individual` (`ctrl: susp-ind`), przez co `Node 111` wprowadza `Eth1/20` w stan `suspended` `(s)` przy braku LACP PDU — blokując PXE i DHCP instalatora ESXi! Tworząc `POL-LACP-ACTIVE-NOSUSPEND` (bez `susp-ind`) dla `IPG-VPC-ESX-LACP`, `Eth1/20` działa jako zwykły port podczas startu BIOS i płynnie wchodzi w `Po20`, gdy vSphere DVS uruchomi LACP. Dopytanie: Jakie ryzyko wiąże się z wyłączeniem `susp-ind`? Do startu LACP aktywne jest tylko jedno łącze; utrzymuj włączone STP BPDU Guard / MCP.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja teamingu ESXi LACP vs MAC-Pinning i zbieżności RARP przy vMotion',
        objectives: [
          'Zweryfikować spójność między `IPG-VPC-ESX-LACP`, `VMM-DOM-VMWARE` `vSwitchPolCont` i `Po20` na `Node 111/112`.',
          'Prześledzić mobilność punktu końcowego między `Node 111` a `Node 113` podczas symulowanego vMotion.'
        ],
        steps: [
          'Sprawdź `vmmVSwitchPolCont` i `lacpLagPol` na `APIC-ALPHA-01`, potwierdzając spójność `lacp-active` (lub `mac-pin`).',
          'Wykonaj `show lacp neighbor` oraz `show lldp neighbors` na `Node 111` i `Node 112` dla `Eth1/20-21`.',
          'Odpytaj `show endpoint mac 0050.568a.1102` przed i po symulowanym vMotion, potwierdzając natychmiastową aktualizację COOP/leaf.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. aci5d3-svc-phys-vs-vmm-domain-tradeoffs
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-phys-vs-vmm-domain-tradeoffs',
    {
      title: 'Physical Domain (Static Paths) проти VMM Domain: співіснування, гібридна міграція та домени відмов',
      designBrief:
        'Порівняйте статичні привʼязки Physical Domain та динамічну оркестрацію VMM Domain для кластерів віртуалізації в EuroForge DC-ALPHA, спроєктуйте безпечне співіснування двох доменів на одному EPG і покроковий план гібридної міграції без простою.',
      overview:
        'Не кожен кластер VMware на підприємстві працює під керуванням ACI VMM Domain. Чимало досвідчених архітекторів свідомо підключають хости ESXi через **Physical Domain (`PHYS-DOM-PROD` + `VP-PHYS-STATIC`)** зі статичними привʼязками шляхів (`fvRsPathAtt`), цінуючи передбачувані VLAN ID та відсутність залежності від API vCenter вище за автоматизацію портгруп DVS. Більше того, ACI підтримує **співіснування**: `EPG-APP` може одночасно бути привʼязаним до `PHYS-DOM-PROD` (фізичний сервер або статичний ESXi на `vlan-102`) і `VMM-DOM-VMWARE` (динамічний VMM ESXi на `vlan-1102`) за умови суворого розділення пулів VLAN.',
      keyConcepts: [
        {
          term: 'Physical Domain для ESXi: передбачуваність і нульова звʼязка з API',
          detail: 'Підключення ESXi через `PHYS-DOM-PROD` означає, що APIC не звертається до vCenter. Мережеві інженери явно оголошують статичні транкові VLAN (`vlan-102`) на `IFS-ESX-VPC` (`fvRsPathAtt`), а адміністратори vSphere створюють відповідні статичні портгрупи DVS. Переваги: відсутність ризиків сертифікатів/паролів vCenter, незалежність від матриць сумісності DVS та єдиний процес для VMware, Proxmox/KVM, Hyper-V і фізичних серверів.'
        },
        {
          term: 'Правила співіснування двох доменів на одному EPG (неперетинні пули VLAN)',
          detail: 'Один EPG (`EPG-APP`) і Bridge Domain (`BD-APP-102`) можуть одночасно використовувати `PHYS-DOM-PROD` (`vlan-102`) та `VMM-DOM-VMWARE` (`vlan-1102`). Обидві інкапсуляції відображаються на той самий VNID `BD-APP-102` і `sclass`/`pcTag` `EPG-APP`, тому фізичні сервери на `vlan-102` та ВМ на `vlan-1102` спілкуються на L2 без жодних контрактних перешкод. **Обовʼязкове правило**: `VP-PHYS-STATIC` (`101-120`) і `VP-VMM-DYN` (`1100-1199`) НІКОЛИ не повинні перетинатися на одному leaf або AEP.'
        },
        {
          term: 'Гібридна модель міграції (Physical Static <-> VMM Dynamic)',
          detail: 'Міграція кластера ESXi зі статичного Physical (`vlan-102`) на динамічний VMM (`vlan-1102`) без простою використовує співіснування доменів на одному EPG: (1) додайте `VMM-DOM-VMWARE` (`VP-VMM-DYN`) поруч із `PHYS-DOM-PROD` на `EPG-APP`, (2) підготуйте мігрований хост або резервні аплінки, (3) перенесіть ВМ через vMotion зі статичної портгрупи (`PG-APP-102`) на портгрупу VMM (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` `vlan-1102`), і (4) видаліть статичні привʼязки лише тоді, коли на `vlan-102` не лишиться жодної кінцевої точки.'
        },
        {
          term: 'Операційні домени відмов та організаційні межі',
          detail: 'У `VMM-DOM-VMWARE` випадкове видалення `fvRsDomAtt` в APIC або збій синхронізації DVS може видалити портгрупи разом із живим трафіком ВМ; у `PHYS-DOM-PROD` збої vCenter не впливають на фабрику, **але** людський дрейф (адміністратор vSphere створив портгрупу `VLAN 102`, а мережевий інженер забув `fvRsPathAtt` у новій стійці) спричиняє втрату звʼязності після vMotion.'
        }
      ],
      architectureDetails: [
        {
          title: 'Співіснування двох доменів на EPG-APP та BD-APP-102',
          detail:
            'Єдиний EPG, що обслуговує Bare-Metal Static і VMM Dynamic одночасно:\n```\n                     [BD-APP-102 (10.102.1.1/24)] <-> [EPG-APP (pcTag 10939)]\n                                    /                         \\\n         (Static Binding: fvRsPathAtt)                       (Dynamic Binding: fvRsDomAtt)\n                  /                                                       \\\n   [PHYS-DOM-PROD / VP-PHYS-STATIC]                         [VMM-DOM-VMWARE / VP-VMM-DYN]\n   vlan-102 (Node 111 Eth1/10 Bare-Metal)                   vlan-1102 (Node 111/112 Eth1/20 ESXi)\n   * Same BD VNID & same EPG pcTag -> wire-speed L2 + identical CON-WEB-TO-APP / CON-APP-TO-DB!\n```'
        },
        {
          title: 'Чому перетин пулів VLAN ламає дводоменні leaf-комутатори',
          detail: 'Якщо і `VP-PHYS-STATIC`, і `VP-VMM-DYN` містять `vlan-105` та призначені на `Node 111` (через спільний AEP або два AEP на одному leaf без Per-Port VLAN), ASIC leaf-комутатора не може відобразити `vlan-105` одночасно на `BD-A` і `BD-B` — виникає `F0467` / `vlan-comp-err` або приховане відхилення динамічного виділення.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте `moquery -c fvnsEncapBlk` по **всіх** пулах VLAN (`VP-PHYS-STATIC`, `VP-VMM-DYN`, `VP-L3OUT-STATIC`) перед привʼязкою двох доменів до `EPG-APP`, та переконайтеся через `show endpoint vlan 102`, що жодної ВМ не лишилося перед видаленням `fvRsPathAtt`. Операційний ризик: привʼязка `PHYS-DOM-PROD` і `VMM-DOM-VMWARE` до **одного** фізичного `IPG` через спільний AEP з перетинними пулами спричинить колізію `vlanCktEp` на leaf, а передчасне видалення `fvRsDomAtt` обірве звʼязок живих ВМ.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: зберігайте старий домен (`PHYS-DOM-PROD` портгрупу `vlan-102` і привʼязку `fvRsPathAtt`) активним протягом усього вікна міграції. Якщо ВМ втрачає звʼязність на новій портгрупі VMM (`vlan-1102`), переключіть її vNIC назад на статичну портгрупу (`PG-APP-102`) у vCenter за 5 секунд без змін політики в APIC.'
        }
      ],
      cliTitles: [
        'Аудит дводоменних привʼязок EPG та перевірка відсутності перетину пулів VLAN на APIC (Simulated evidence)',
        'Перевірка подвійної інкапсуляції (vlan-102 Static + vlan-1102 Dynamic) на ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` підтверджує, що `EPG-APP` привʼязаний до обох доменів `PHYS-DOM-PROD` (`vlan-102` static) та `VMM-DOM-VMWARE` (`vlan-1102` dynamic) без жодного перетину `101-120` і `1100-1199`; на `Node 111` обидва VLAN ведуть до ідентичного `BD-APP-102` VNID та `EPG-APP` `pcTag`.',
      comparisonTable: {
        title: 'Physical Domain (Static) проти VMM Domain (Dynamic) проти Dual-Domain Hybrid',
        headers: ['Критерій вибору', 'Лише Physical Domain (Static)', 'Лише VMM Domain (Dynamic)', 'Співіснування двох доменів (Hybrid)'],
        rows: [
          ['Залежність від API vCenter', 'Нульова (переживає перебудову vCenter)', 'Потрібна для створення PG та видимості ВМ', 'Обмежена VMM-кластером; static незалежний'],
          ['Швидкість запуску нового EPG', 'Static path в APIC + PG у vCenter', 'Один `fvRsDomAtt` автоматично створює PG', 'Дозволяє поетапний перехід по кластерах'],
          ['Ризик помилки при додаванні стійки', 'Високий, якщо забули `fvRsPathAtt`', 'Низький (APIC пушить VLAN по LLDP/AEP)', 'Низький на VMM; static лишається явним'],
          ['Підтримка KVM/Proxmox/Bare-Metal', 'Універсальний стандарт IEEE 802.1Q', 'Специфічно для VMware / SCVMM / OpenShift', 'Чистий міст між VMware і Bare-Metal/KVM'],
          ['Гігієна пулів VLAN', 'Статичний пул (VP-PHYS-STATIC)', 'Динамічний пул (VP-VMM-DYN)', 'Суворо неперетинні статичний і динамічний пули']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ВМ у VMware на vlan-1102 не бачать фізичні сервери на vlan-102 усередині одного EPG-APP, попри спільний BD-APP-102',
          causes: [
            'На `EPG-APP` увімкнено `Intra-EPG Isolation`, що блокує L2-обмін усередині одного EPG (включно між статичною та VMM інкапсуляціями).',
            'Статичний `vlan-102` помилково привʼязали до іншого EPG, або `BD-APP-102` без `ARP Flooding` і з `Limit IP Learning to Subnet` відкидає вторинні IP.'
          ],
          resolution: [
            'Перевірте `fvAEPg` `pcEnfPref` (`enforced` проти `unenforced`) через `moquery` для виявлення Intra-EPG Isolation.',
            'Виконайте `show vlan extended` на `Node 111`, переконавшись, що `vlan-102` та `vlan-1102` відображені на однаковий VNID `BD-APP-102` і `pcTag` `EPG-APP`.'
          ]
        },
        {
          symptom: 'Привʼязка VMM-DOM-VMWARE до EPG-APP викликає помилку F0467 (encap-already-in-use) на Node 111',
          causes: [
            '`VP-VMM-DYN` перетинається з `VP-PHYS-STATIC` (або `VP-L3OUT-STATIC`) на `Node 111`, де не активовано `Per-Port VLAN` (`scope: port-local`).',
            'Застаріла статична привʼязка на `Node 111` утримує той самий VLAN ID, який APIC динамічно вибрав із `VP-VMM-DYN`.'
          ],
          resolution: [
            'Зіставте всі діапазони `fvnsEncapBlk` у пулах, привʼязаних до `Node 111`, та приберіть перетини.',
            'Очистьте застарілі `fvRsPathAtt` або змістіть діапазон `VP-VMM-DYN` на повністю розʼєднаний блок (`1100-1199`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому багато великих підприємств обирають Physical Domains зі статичними привʼязками для хостів ESXi замість VMware VMM Domains?',
          a: 'B1-B2: Physical Domains усувають операційну звʼязку між APIC і vCenter, зберігають передбачувані VLAN ID між командами та позбавляють залежності від матриці сумісності DVS. Деталі Senior: Там, де команди мережі й віртуалізації мають чіткі межі відповідальності, `PHYS-DOM-PROD` гарантує, що оновлення vCenter, закінчення TLS-сертифіката або помилка в APIC не видалить живі портгрупи DVS. Крім того, `VP-PHYS-STATIC` працює однаково для VMware, Proxmox/KVM, Nutanix AHV і фізичних серверів — ціною втрати лише автостворення портгруп та uSeg на базі атрибутів ВМ. Уточнення: Який головний ризик Physical Domains для ESXi? Людський фактор — забутий `fvRsPathAtt` у новій стійці перед міграцією ВМ через vMotion.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чи може один EPG одночасно використовувати статичний VLAN із Physical Domain та динамічний VLAN із VMM Domain, і як ACI просуває трафік між ними?',
          a: 'B1-B2: Так — EPG може привʼязувати одночасно `PHYS-DOM-PROD` і `VMM-DOM-VMWARE`, а кінцеві точки в обох VLAN спілкуються напряму, оскільки обидві інкапсуляції ведуть до одного VNID Bridge Domain і одного `pcTag` EPG. Деталі Senior: На `Node 111` `vlan-102` (фізичний сервер `Eth1/10`) і `vlan-1102` (ESXi `Eth1/20`) є лише локальними вхідними тегами класифікації; усередині leaf ASIC пакети отримують однаковий VNID `BD-APP-102` і `sclass` `EPG-APP`. Контракт між ними не потрібен, якщо не ввімкнено `Intra-EPG Isolation`. Уточнення: Яке єдине суворе правило для такого співіснування? `VP-PHYS-STATIC` і `VP-VMM-DYN` не повинні мати спільних VLAN ID.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як би ви мігрували живий 20-хостовий кластер ESXi у EuroForge DC-ALPHA з Physical Domain (`vlan-102`) на VMM Domain (`VMM-DOM-VMWARE`) із нульовим простоєм застосунків?',
          a: 'B1-B2: Використовуйте дводоменне співіснування на EPG у поєднанні з поетапною евакуацією хостів, щоб статичні й VMM-портгрупи працювали паралельно під час переходу. Деталі Senior: Спочатку переконайтеся, що `VP-VMM-DYN` (`1100-1199`) не перетинається з `VP-PHYS-STATIC` (`101-120`), привʼяжіть `VMM-DOM-VMWARE` до `EPG-APP` (`vlan-1102`) та розгорніть VMM DVS на окремому `AEP-VMWARE-ESX` / канаркових хостах (або вільних аплінках). Переведіть один хост ESXi у Maintenance Mode, перенесіть його аплінки на `VMM-DOM-VMWARE`, перевірте LLDP/VLAN пуш на `Node 111/112`, а далі мігруйте ВМ через vMotion зі зміною портгрупи з `PG-APP-102` на `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`. Видаліть `fvRsPathAtt` (`vlan-102`) лише після обнулення `show endpoint vlan 102`. Уточнення: Чому не можна переключити чинний `AEP` і `IPG` на місці? Це одночасно обірве всі хости ESXi на цьому `IFS`.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте радіус відмови при випадковому видаленні обʼєкта в APIC для VMM-DOM-VMWARE проти PHYS-DOM-PROD.',
          a: 'B1-B2: Видалення `VMM-DOM-VMWARE` (`fvRsDomAtt`) наказує vCenter знищити портгрупу DVS одночасно на всіх хостах ESXi, тоді як помилка в статичному `fvRsPathAtt` зазвичай зачіпає лише один порт або vPC. Деталі Senior: Оскільки `fvRsDomAtt` є одним обʼєктом звʼязку для всієї портгрупи DVS у vCenter, його видалення (або помилковий перезапис `fvAEPg` через REST) запускає `DestroyNetwork` по всіх хостах ESXi у `DC-ALPHA` миттєво. Натомість `PHYS-DOM-PROD` привʼязується окремими `fvRsPathAtt` на кожен порт/vPC, локалізуючи помилки — якщо тільки не редагують сам `AEP` або `VP-PHYS-STATIC`. Уточнення: Як захистити обидва варіанти? Розмежуванням прав APIC RBAC, перевіркою планів у GitOps/Terraform та передзмінними знімками `configExportP`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Дводоменне співіснування та поетапна міграція Physical-to-VMM для EPG-APP',
        objectives: [
          'Привʼязати одночасно `PHYS-DOM-PROD` і `VMM-DOM-VMWARE` до `EPG-APP` без колізій пулів VLAN.',
          'Перевірити L2-звʼязність на швидкості лінії між фізичним сервером (`vlan-102`) та ВМ VMM (`vlan-1102`).'
        ],
        steps: [
          'Перевірте `VP-PHYS-STATIC` (`101-120`) та `VP-VMM-DYN` (`1100-1199`) через `moquery -c fvnsEncapBlk`, підтвердивши нульовий перетин.',
          'Привʼяжіть `VMM-DOM-VMWARE` (`fvRsDomAtt`) до `EPG-APP`, зберігши статичну привʼязку `fvRsPathAtt` (`vlan-102`) на `Node 111/Eth1/10`.',
          'Переконайтеся за допомогою `show vlan extended` і `show endpoint` на `Node 111`, що обидва VLAN `102` і `1102` належать до `BD-APP-102` і `EPG-APP`.'
        ]
      }
    },
    {
      title: 'Physical Domain (Static Paths) vs VMM Domain: współistnienie, migracja hybrydowa i domeny awarii',
      designBrief:
        'Porównaj statyczne powiązania Physical Domain z dynamiczną orkiestracją VMM Domain dla klastrów wirtualizacji w EuroForge DC-ALPHA, zaprojektuj bezpieczne współistnienie obu domen na tym samym EPG oraz bezprzerwowy plan migracji hybrydowej.',
      overview:
        'Nie każdy klaster VMware w przedsiębiorstwie działa pod kontrolą ACI VMM Domain. Wielu doświadczonych architektów celowo podpina hosty ESXi przez **Physical Domain (`PHYS-DOM-PROD` + `VP-PHYS-STATIC`)** ze statycznymi ścieżkami (`fvRsPathAtt`), ceniąc przewidywalne VLAN ID oraz brak sprzężenia z API vCenter wyżej niż automatyzację grup portów DVS. Co więcej, ACI natywnie wspiera **współistnienie**: `EPG-APP` może jednocześnie korzystać z `PHYS-DOM-PROD` (bare-metal lub statyczny ESXi na `vlan-102`) i `VMM-DOM-VMWARE` (dynamiczny VMM ESXi na `vlan-1102`) — pod warunkiem ścisłej separacji pul VLAN.',
      keyConcepts: [
        {
          term: 'Physical Domain dla ESXi: przewidywalność i brak sprzężenia z API',
          detail: 'Podłączenie ESXi przez `PHYS-DOM-PROD` oznacza, że APIC nigdy nie kontaktuje się z vCenter. Inżynierowie sieci jawnie deklarują statyczne VLAN-y trunk (`vlan-102`) na `IFS-ESX-VPC` (`fvRsPathAtt`), a administratorzy vSphere tworzą pasujące statyczne grupy portów DVS. Korzyści: brak ryzyka certyfikatów/poświadczeń vCenter, brak blokady macierzy DVS oraz spójny proces dla VMware, Proxmox/KVM, Hyper-V i serwerów fizycznych.'
        },
        {
          term: 'Zasady współistnienia dwóch domen na jednym EPG (rozłączne pule VLAN)',
          detail: 'Pojedynczy EPG (`EPG-APP`) i Bridge Domain (`BD-APP-102`) mogą jednocześnie wiązać `PHYS-DOM-PROD` (`vlan-102`) oraz `VMM-DOM-VMWARE` (`vlan-1102`). Obie enkapsulacje mapują się na ten sam VNID `BD-APP-102` i `sclass`/`pcTag` `EPG-APP`, więc hosty fizyczne na `vlan-102` i VM na `vlan-1102` komunikują się w L2 bez żadnych tarć kontraktowych. **Obowiązkowa zasada**: `VP-PHYS-STATIC` (`101-120`) i `VP-VMM-DYN` (`1100-1199`) NIGDY nie mogą się pokrywać na tym samym leaf lub AEP.'
        },
        {
          term: 'Wzorzec migracji hybrydowej (Physical Static <-> VMM Dynamic)',
          detail: 'Bezprzerwowa migracja klastra ESXi ze statycznego Physical (`vlan-102`) na dynamiczny VMM (`vlan-1102`) wykorzystuje współistnienie domen na tym samym EPG: (1) podepnij `VMM-DOM-VMWARE` (`VP-VMM-DYN`) obok `PHYS-DOM-PROD` do `EPG-APP`, (2) przygotuj hosta migracyjnego lub zapasowe uplinki, (3) wykonaj vMotion ze zmianą vNIC ze statycznej grupy (`PG-APP-102`) na grupę VMM (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` `vlan-1102`), i (4) usuń powiązania statyczne dopiero wtedy, gdy na `vlan-102` nie zostanie żaden punkt końcowy.'
        },
        {
          term: 'Operacyjne domeny awarii i granice organizacyjne',
          detail: 'W `VMM-DOM-VMWARE` przypadkowe usunięcie `fvRsDomAtt` w APIC lub uszkodzona synchronizacja DVS mogą skasować grupy portów wraz z działającymi VM; w `PHYS-DOM-PROD` awaria vCenter nie dotyka fabryki, **ale** ludzki błąd (administrator vSphere utworzył grupę `VLAN 102`, a inżynier sieci pominął `fvRsPathAtt` w nowej szafie) powoduje czarną dziurę po vMotion.'
        }
      ],
      architectureDetails: [
        {
          title: 'Współistnienie dwóch domen na EPG-APP i BD-APP-102',
          detail:
            'Pojedynczy EPG obsługujący jednocześnie Bare-Metal Static i VMM Dynamic:\n```\n                     [BD-APP-102 (10.102.1.1/24)] <-> [EPG-APP (pcTag 10939)]\n                                    /                         \\\n         (Static Binding: fvRsPathAtt)                       (Dynamic Binding: fvRsDomAtt)\n                  /                                                       \\\n   [PHYS-DOM-PROD / VP-PHYS-STATIC]                         [VMM-DOM-VMWARE / VP-VMM-DYN]\n   vlan-102 (Node 111 Eth1/10 Bare-Metal)                   vlan-1102 (Node 111/112 Eth1/20 ESXi)\n   * Same BD VNID & same EPG pcTag -> wire-speed L2 + identical CON-WEB-TO-APP / CON-APP-TO-DB!\n```'
        },
        {
          title: 'Dlaczego nakładające się pule VLAN psują dwudomenowe przełączniki leaf',
          detail: 'Jeśli zarówno `VP-PHYS-STATIC`, jak i `VP-VMM-DYN` zawierają `vlan-105` i trafiają na `Node 111` (przez wspólne AEP lub dwa AEP na tym samym leaf bez Per-Port VLAN), ASIC przełącznika leaf nie może przypisać `vlan-105` naraz do `BD-A` i `BD-B` — wywołując `F0467` / `vlan-comp-err` lub ciche odrzucenie dynamicznej alokacji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: wykonaj audyt `moquery -c fvnsEncapBlk` we **wszystkich** pulach VLAN (`VP-PHYS-STATIC`, `VP-VMM-DYN`, `VP-L3OUT-STATIC`) przed przypięciem dwóch domen do `EPG-APP`, i potwierdź przez `show endpoint vlan 102` zero zmigrowanych VM przed usunięciem `fvRsPathAtt`. Ryzyko operacyjne: powiązanie `PHYS-DOM-PROD` i `VMM-DOM-VMWARE` z **tym samym** fizycznym `IPG` przez jedno AEP przy nakładających się pulach wywoła kolizje `vlanCktEp` na leaf, a przedwczesne usunięcie `fvRsDomAtt` odetnie aktywne VM.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: utrzymuj starszą domenę (`PHYS-DOM-PROD` grupę portów `vlan-102` oraz `fvRsPathAtt`) w pełni aktywną przez całe okno migracyjne. Jeśli VM straci łączność w nowej grupie VMM (`vlan-1102`), przepnij jej kartę vNIC z powrotem na statyczną grupę portów (`PG-APP-102`) w vCenter w 5 sekund — bez przebudowy polityk APIC.'
        }
      ],
      cliTitles: [
        'Audyt dwudomenowych dowiązań EPG i weryfikacja rozłączności pul VLAN na APIC (Simulated evidence)',
        'Weryfikacja podwójnej enkapsulacji (vlan-102 Static + vlan-1102 Dynamic) na ALPHA-LEAF-101 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `moquery` potwierdza, że `EPG-APP` wiąże zarówno `PHYS-DOM-PROD` (`vlan-102` static), jak i `VMM-DOM-VMWARE` (`vlan-1102` dynamic) przy zerowym nakładaniu `101-120` z `1100-1199`; na `Node 111` oba VLAN-y mapują się na ten sam VNID `BD-APP-102` oraz `pcTag` `EPG-APP`.',
      comparisonTable: {
        title: 'Physical Domain (Static) vs VMM Domain (Dynamic) vs Dual-Domain Hybrid',
        headers: ['Kryterium decyzyjne', 'Tylko Physical Domain (Static)', 'Tylko VMM Domain (Dynamic)', 'Współistnienie dwóch domen (Hybrid)'],
        rows: [
          ['Zależność od API vCenter', 'Brak (przetrwa odbudowę vCenter)', 'Wymagana do tworzenia PG i widoczności VM', 'Ograniczona do klastra VMM; static niezależny'],
          ['Szybkość wdrożenia nowego EPG', 'Static path w APIC + PG w vCenter', 'Pojedyncze `fvRsDomAtt` tworzy PG automatycznie', 'Umożliwia etapowe wdrożenie per klaster'],
          ['Ryzyko błędu przy nowej szafie', 'Wysokie przy pominięciu `fvRsPathAtt`', 'Niskie (APIC wypycha VLAN przez LLDP/AEP)', 'Niskie dla VMM; static pozostaje jawny'],
          ['Wsparcie multi-hiperwizor (KVM/Proxmox)', 'Uniwersalny standard IEEE 802.1Q', 'Specyficzne dla VMware / SCVMM / OpenShift', 'Czysty pomost między VMware i Bare-Metal/KVM'],
          ['Wymóg higieny pul VLAN', 'Pula statyczna (VP-PHYS-STATIC)', 'Pula dynamiczna (VP-VMM-DYN)', 'Ściśle rozłączne zakresy static i dynamic']
        ]
      },
      troubleshooting: [
        {
          symptom: 'VM w VMware na vlan-1102 nie komunikują się z serwerami bare-metal na vlan-102 wewnątrz EPG-APP mimo współdzielenia BD-APP-102',
          causes: [
            'Na `EPG-APP` włączono `Intra-EPG Isolation`, co blokuje ruch L2 między członkami tego samego EPG (także między enkapsulacją static i VMM).',
            'Statyczny `vlan-102` podpięto błędnie do innego EPG lub `BD-APP-102` bez `ARP Flooding` i z `Limit IP Learning to Subnet` odrzuca wtórne IP.'
          ],
          resolution: [
            'Sprawdź `fvAEPg` `pcEnfPref` (`enforced` vs `unenforced`) przez `moquery`, aby zweryfikować stan Intra-EPG Isolation.',
            'Wykonaj `show vlan extended` na `Node 111`, upewniając się, że `vlan-102` i `vlan-1102` wskazują na ten sam VNID `BD-APP-102` i `pcTag` `EPG-APP`.'
          ]
        },
        {
          symptom: 'Podpięcie VMM-DOM-VMWARE do EPG-APP zgłasza błąd F0467 (encap-already-in-use) na Node 111',
          causes: [
            '`VP-VMM-DYN` nakłada się z `VP-PHYS-STATIC` (lub `VP-L3OUT-STATIC`) na `Node 111`, gdzie nie włączono `Per-Port VLAN` (`scope: port-local`).',
            'Stare statyczne powiązanie na `Node 111` nadal zajmuje ten sam VLAN ID, który APIC dynamicznie wybrał z `VP-VMM-DYN`.'
          ],
          resolution: [
            'Porównaj wszystkie zakresy `fvnsEncapBlk` w pulach powiązanych z `Node 111` i usuń nakładające się bloki.',
            'Usuń zaległe `fvRsPathAtt` lub przenieś zakres `VP-VMM-DYN` do całkowicie rozłącznego bloku (`1100-1199`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wiele dużych przedsiębiorstw wybiera Physical Domains ze statycznymi wiązaniami dla hostów ESXi zamiast VMware VMM Domains?',
          a: 'B1-B2: Physical Domains eliminują sprzężenie operacyjne między APIC a vCenter, utrzymują przewidywalne VLAN ID między zespołami i omijają ograniczenia macierzy kompatybilności DVS. Szczegóły Senior: Tam, gdzie zespoły sieci i wirtualizacji rozdzielają odpowiedzialność, `PHYS-DOM-PROD` gwarantuje, że aktualizacja vCenter, wygaśnięcie certyfikatu TLS czy pomyłka w APIC nie usuną działających grup portów DVS. Ponadto `VP-PHYS-STATIC` działa jednolicie dla VMware, Proxmox/KVM, Nutanix AHV i serwerów fizycznych — kosztem rezygnacji z automatycznych grup portów oraz uSeg opartego na atrybutach VM. Dopytanie: Jakie jest główne ryzyko Physical Domains dla ESXi? Błąd ludzki — przeoczenie `fvRsPathAtt` w nowej szafie przed migracją VM przez vMotion.',
          difficulty: 'Foundation'
        },
        {
          q: 'Czy jeden EPG może jednocześnie używać statycznego VLAN z Physical Domain i dynamicznego VLAN z VMM Domain, i jak ACI przekazuje ruch między nimi?',
          a: 'B1-B2: Tak — EPG może wiązać zarówno `PHYS-DOM-PROD`, jak i `VMM-DOM-VMWARE`, a punkty końcowe z obu VLAN-ów komunikują się bez problemu, bo obie enkapsulacje trafiają do tego samego VNID Bridge Domain i `pcTag` EPG. Szczegóły Senior: Na `Node 111` `vlan-102` (bare-metal `Eth1/10`) i `vlan-1102` (ESXi `Eth1/20`) pełnią rolę wyłącznie lokalnych klasyfikatorów portu; w układzie ASIC leaf pakiety otrzymują ten sam VNID `BD-APP-102` i `sclass` `EPG-APP`. Żaden kontrakt nie jest potrzebny, chyba że włączono `Intra-EPG Isolation`. Dopytanie: Jaka jest jedna bezwzględna zasada współistnienia dwóch domen? `VP-PHYS-STATIC` i `VP-VMM-DYN` muszą mieć ściśle rozłączne zakresy VLAN.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zmigrowałbyś działający 20-hostowy klaster ESXi w EuroForge DC-ALPHA z Physical Domain (`vlan-102`) na VMM Domain (`VMM-DOM-VMWARE`) z zerowym przestojem aplikacji?',
          a: 'B1-B2: Zastosuj współistnienie dwóch domen na EPG wraz z etapową ewakuacją hostów, aby grupy statyczne i VMM pracowały równolegle w trakcie przełączenia. Szczegóły Senior: Najpierw upewnij się, że `VP-VMM-DYN` (`1100-1199`) jest rozłączne z `VP-PHYS-STATIC` (`101-120`), podepnij `VMM-DOM-VMWARE` do `EPG-APP` (`vlan-1102`) i uruchom VMM DVS na osobnym `AEP-VMWARE-ESX` / hostach kanarkowych (lub zapasowych uplinkach). Przełącz jeden host ESXi w Maintenance Mode, przepnij jego uplinki do `VMM-DOM-VMWARE`, zweryfikuj LLDP/VLAN na `Node 111/112`, a następnie przenoś VM przez vMotion, przełączając vNIC z `PG-APP-102` na `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP`. Usuń `fvRsPathAtt` (`vlan-102`) dopiero gdy `show endpoint vlan 102` spadnie do zera. Dopytanie: Dlaczego nie przełączyć istniejącego `AEP` i `IPG` w miejscu? To odcięłoby wszystkie hosty ESXi na tym `IFS` jednocześnie.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj zasięg awarii przy przypadkowym usunięciu obiektu w APIC dla VMM-DOM-VMWARE vs PHYS-DOM-PROD.',
          a: 'B1-B2: Usunięcie `VMM-DOM-VMWARE` (`fvRsDomAtt`) nakazuje vCenter skasowanie grupy portów DVS naraz na każdym hoście ESXi, podczas gdy błąd w statycznym `fvRsPathAtt` dotyka zwykle jednego portu lub vPC. Szczegóły Senior: Ponieważ `fvRsDomAtt` jest pojedynczym obiektem reprezentującym całą grupę portów DVS w vCenter, jego usunięcie (lub przypadkowe nadpisanie `fvAEPg` przez REST) wywołuje natychmiastowe `DestroyNetwork` na wszystkich hostach ESXi w `DC-ALPHA`. W `PHYS-DOM-PROD` osobne wpisy `fvRsPathAtt` per port/vPC izolują pomyłki ludzkie — chyba że ktoś zmodyfikuje sam `AEP` lub `VP-PHYS-STATIC`. Dopytanie: Jak zabezpieczyć oba modele? Poprzez domeny bezpieczeństwa APIC RBAC, przeglądy planów GitOps/Terraform oraz przedzmianowe migawki `configExportP`.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Współistnienie dwóch domen i etapowa migracja Physical-to-VMM dla EPG-APP',
        objectives: [
          'Podpiąć bezpiecznie zarówno `PHYS-DOM-PROD`, jak i `VMM-DOM-VMWARE` do `EPG-APP` bez kolizji pul VLAN.',
          'Zweryfikować komunikację L2 z prędkością łącza między hostem bare-metal (`vlan-102`) i VM w VMM (`vlan-1102`).'
        ],
        steps: [
          'Sprawdź `VP-PHYS-STATIC` (`101-120`) i `VP-VMM-DYN` (`1100-1199`) przez `moquery -c fvnsEncapBlk`, potwierdzając brak pokrywania.',
          'Podepnij `VMM-DOM-VMWARE` (`fvRsDomAtt`) do `EPG-APP`, zachowując statyczne `fvRsPathAtt` (`vlan-102`) na `Node 111/Eth1/10`.',
          'Potwierdź przez `show vlan extended` i `show endpoint` na `Node 111`, że zarówno `vlan-102`, jak i `vlan-1102` należą do `BD-APP-102` i `EPG-APP`.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. aci5d3-svc-firewall-routed-vs-service-graph
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-firewall-routed-vs-service-graph',
    {
      title: 'Класична маршрутизована вставка фаєрвола (Two-VRF L3Out) проти Managed/Unmanaged Service Graph',
      designBrief:
        'Оцініть маршрутизовану вставку фаєрвола Two-VRF (L3Out sandwich) проти архітектур Managed і Unmanaged ACI Service Graph PBR для EuroForge FW-ALPHA-HA, зваживши простоту маршрутизації та вибіркове перенаправлення в межах одного VRF.',
      overview:
        'Інтеграція stateful Next-Generation Firewall (`FW-ALPHA-HA`) у Cisco ACI ставить інженера перед ключовим вибором: **(1) Класична маршрутизована вставка (Two-VRF Sandwich)** через стандартні `L3Out` (`BGP`/`OSPF`/Static) без жодних обʼєктів Service Graph, **(2) Managed Service Graph** (APIC записує конфігурацію у фаєрвол через Device Package) або **(3) Unmanaged Service Graph із Policy-Based Redirect (PBR)**. У сучасному продакшні ACI (`APIC 5.2(x)/6.0(x)`) **Managed Device Packages** майже не застосовують через жорстку привʼязку версій та конфлікт відповідальності команд, тож архітектор обирає між **Two-VRF Routed L3Out** і **Unmanaged PBR Service Graph**.',
      keyConcepts: [
        {
          term: 'Класичний маршрутизований фаєрвол (Two-VRF `L3Out` Sandwich)',
          detail: 'Розміщує зовнішні зони (`L3OUT-WAN-BGP` / DMZ) у `VRF-OUTSIDE`, а внутрішні рівні (`EPG-WEB`, `EPG-APP`) — у `VRF-PROD`. `FW-ALPHA-HA` зʼєднує два VRF через транзитні `L3Out` (`L3OUT-FW-OUT` і `L3OUT-FW-IN`) по BGP/OSPF/статиці. Трафік визначається виключно таблицею маршрутизації — нульова складність PBR TCAM, але інспекція **east-west** усередині `VRF-PROD` змусила б розбивати кожен рівень на окремі VRF.'
        },
        {
          term: 'Managed Service Graph (модель APIC Device Package)',
          detail: 'Використовує ZIP-пакет **Device Package** від вендора, завантажений в APIC, щоб `vnsGraphInst` пушив VLAN, сабінтерфейси, VIP і навіть правила безпеки безпосередньо на фаєрвол. **Практичне застереження**: жорстка привʼязка версій APIC до Device Package блокує оновлення NGFW/APIC, а команди безпеки не дозволяють APIC перезаписувати політики Panorama/FortiManager.'
        },
        {
          term: 'Unmanaged Service Graph із PBR (`vnsAbsGraph` без Device Package)',
          detail: 'Чіткий поділ відповідальності: **Безпека керує `FW-ALPHA-HA`** (інтерфейси, зони, App-ID/IPS); **Мережа керує APIC**, розгортаючи Unmanaged Service Graph + PBR (`vnsSvcRedirectPol`) усередині **єдиного VRF (`VRF-PROD`)**. Лише контракти, явно привʼязані до Service Graph (`CON-WEB-TO-APP` або `CON-WAN-TO-WEB`), перенаправляють пакети на `FW-ALPHA-HA` (`10.10.250.10`), тоді як інші потоки (`EPG-APP` -> `EPG-DB`) проходять на швидкості leaf.'
        },
        {
          term: 'Апаратні, релізні та операційні компроміси',
          detail: 'Two-VRF `L3Out` працює на **кожному** поколінні leaf ASIC і релізі APIC зі стандартним фейловером BGP/BFD. Unmanaged PBR потребує leaf **EX/FX/FX2/FX3/GX CloudScale** для симетричного/стійкого хешування та локального PBR у Multi-Pod (`APIC 4.2+/5.x/6.x`), споживає TCAM `zoning-rule` і вимагає ретельного моніторингу IPSLA (`vnsRedirectHealthGroup`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Two-VRF Routed Sandwich проти Single-VRF Unmanaged PBR',
          detail:
            'Порівняння моделей вставки фаєрвола в EuroForge `DC-ALPHA`:\n```\nMODEL A: TWO-VRF ROUTED L3OUT SANDWICH        MODEL B: SINGLE-VRF UNMANAGED PBR GRAPH\n[VRF-OUTSIDE (L3OUT-WAN-BGP)]                   [VRF-PROD (Single VRF)]\n       | (L3OUT-FW-OUT)                            |-- EPG-APP <-> EPG-DB (Direct Line-Rate)\n[FW-ALPHA-HA] (Routes & Inspects)                  |-- EPG-WEB <-> EPG-APP (Contract + PBR!)\n       | (L3OUT-FW-IN)                                     | redir MAC -> 00:50:56:fa:01:10\n[VRF-PROD (EPG-WEB/APP/DB)]                        [FW-ALPHA-HA (10.10.250.10) One-Arm/Two-Arm]\n* Standard BGP/OSPF; zero PBR TCAM              * Selective per-port/per-contract firewalling\n```'
        },
        {
          title: 'Евристика вибору для North-South проти East-West',
          detail: 'Для суто **периметрової інспекції North-South** (`WAN-RTR-01/02` <-> `DC-ALPHA`) **Two-VRF Routed `L3Out` Sandwich** простіший в експлуатації та діагностиці (`show ip route`) і не залежить від нюансів IPSLA. Для вибіркової **внутрішньої інспекції East-West** (`EPG-WEB` -> `EPG-APP` усередині `VRF-PROD` без дроблення на десятки VRF) однозначно виграє **Unmanaged Service Graph PBR**.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте покоління leaf ASIC (`N9K-C93180YC-FX3` підтримує повний PBR), поведінку NAT на `FW-ALPHA-HA` (SNAT ламає зворотну симетрію One-Arm PBR) та узгодьте модель fail-closed чи bypass. Операційний ризик: використання Managed Device Package на живих фаєрволах загрожує перезаписом інтерфейсів/ACL з боку APIC, а занадто широке застосування PBR на `vzAny` може загнати трафік резервного копіювання (`EPG-DB` -> NFS) через `FW-ALPHA-HA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: у моделі Unmanaged Service Graph PBR відвʼязка Service Graph від subject контракту (`vzRsSubjGraphAtt`) миттєво повертає контракт до прямого апаратного `permit` у `zoning-rule` — обходячи `FW-ALPHA-HA` за секунди під час аварії (за погодженням із командою безпеки). У Two-VRF `L3Out` відкат виконується через пріоритети маршрутів BGP/static або HA-фейловер `FW-ALPHA-HA`.'
        }
      ],
      cliTitles: [
        'Перевірка обʼєктів Unmanaged Service Graph проти маршрутизації L3Out VRF на APIC (Simulated evidence)',
        'Перевірка таблиці маршрутизації Two-VRF проти Single-VRF PBR Zoning-Rule на ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `l3extOut` підтверджує `L3OUT-WAN-BGP` (`AS 65100 <-> 65500`), тоді як `vnsAbsGraph` і `vnsLDevVip` показують Unmanaged Service Graph, привʼязаний через `vzRsSubjGraphAtt`; на `Node 115` команда `show service redir info` відображає активне перенаправлення на `10.10.250.10` поруч із правилами `redir` у `show zoning-rule`.',
      comparisonTable: {
        title: 'Two-VRF Routed Firewall проти Managed Service Graph проти Unmanaged PBR Service Graph',
        headers: ['Вимір', 'Two-VRF Routed L3Out Sandwich', 'Managed Service Graph (Device Pkg)', 'Unmanaged Service Graph + PBR'],
        rows: [
          ['Власник політики фаєрвола', '100% команда безпеки (Panorama/FortiMgr)', 'Спільне керування / APIC пушить L2-L7', '100% безпека; APIC лише для L2/L3 PBR'],
          ['Гнучкість інспекції East-West', 'Вимагає окремого VRF на кожну зону', 'Вибіркова вставка по контрактах', 'Вибірково по контракту/порту в 1 VRF'],
          ['Привʼязка версій APIC / NGFW', 'Відсутня (стандартний BGP/OSPF/Static)', 'Жорстка (матриця Device Package)', 'Відсутня (звичайні інтерфейси VLAN/MAC/IP)'],
          ['Апаратні вимоги / TCAM', 'Нульові для PBR; стандартний RIB/FIB', 'Service Graph + PBR/L2-комутація', 'CloudScale PBR + відстеження IPSLA'],
          ['Швидкість обходу / відкату', 'Зміна route-map / політики BGP', 'Складне відʼєднання графа й чистка FW', 'Зняття vzRsSubjGraphAtt -> прямий permit']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У схемі Two-VRF маршрутизованого фаєрвола трафік із L3OUT-WAN-BGP доходить до EPG-WEB, але зворотний шлях оминає FW-ALPHA-HA або падає',
          causes: [
            'Між `VRF-OUTSIDE` і `VRF-PROD` існує небажаний витік маршрутів (`shared` підмережа), через що ACI маршрутизує трафік напряму без `FW-ALPHA-HA`.',
            'BGP або `L3OUT-FW-IN` не анонсує `BD-WEB-101` (підмережа `10.101.1.0/24` не має прапорця `public` / `Advertised Externally`).'
          ],
          resolution: [
            'Перевірте `show ip route vrf TEN-PRODUCTION:VRF-PROD` і `VRF-OUTSIDE` на `ALPHA-BL-105/106`, усунувши зайві між-VRF витоки.',
            'Підтвердьте `public` scope на `BD-WEB-101`, асоціацію з `L3OUT-FW-IN` та експорт `10.101.1.0/24` у бік `FW-ALPHA-HA`.'
          ]
        },
        {
          symptom: 'Після привʼязки Unmanaged Service Graph до CON-WEB-TO-APP через FW-ALPHA-HA йде лише TCP/8443, а ICMP/SSH проходить напряму або блокується',
          causes: [
            '`vzRsSubjGraphAtt` привʼязаний лише до subject `TCP/8443`; інші subject у `CON-WEB-TO-APP` мають прямий permit або відсутні в контракті.',
            'Політика `FW-ALPHA-HA` дозволяє `TCP/8443`, але блокує ICMP, доки його явно не дозволять на фаєрволі.'
          ],
          resolution: [
            'Перегляньте `moquery -c vzSubj -f \'vz.Subj.dn*"CON-WEB-TO-APP"\'` і перевірте, які subject привʼязані до Service Graph.',
            'Перевірте `show zoning-rule` на `Node 111`, щоб побачити `redir` проти `permit` по кожному фільтру, та перегляньте логи `FW-ALPHA-HA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому більшість корпоративних впроваджень ACI відмовилися від Managed Service Graphs (Device Packages) на користь Unmanaged Service Graphs із PBR?',
          a: 'B1-B2: Managed Device Packages створюють жорстку привʼязку версій між APIC та сторонніми фаєрволами і змушують мережеві команди пушити політики безпеки через APIC замість Panorama чи FortiManager. Деталі Senior: На практиці Managed Graph вимагає перевіряти й оновлювати ZIP-пакет вендора при кожному апгрейді APIC (`6.0(x)`) чи `PAN-OS`/`FortiOS`, а будь-яка локальна правка на фаєрволі спричиняє дрейф. Unmanaged Service Graph чітко розділяє зони: APIC автоматизує ACI Bridge Domains, VLAN та PBR `zoning-rule` (`vnsSvcRedirectPol`), а інженери безпеки зберігають 100% нативне керування `FW-ALPHA-HA`. Уточнення: Що ми втрачаємо в Unmanaged режимі? Лише пуш інтерфейсів і правил фаєрвола з APIC — чого команди безпеки й так не бажають.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли варто рекомендувати класичний Two-VRF Routed Firewall (L3Out sandwich) замість ACI Policy-Based Redirect (PBR)?',
          a: 'B1-B2: Обирайте Two-VRF Routed Firewall, коли весь трафік між двома макрозонами безпеки (наприклад, Інтернет/WAN і Production) має безумовно проходити через фаєрвол стандартною маршрутизацією без контрактних правил перенаправлення. Деталі Senior: Для периметра `L3OUT-WAN-BGP` (`VRF-OUTSIDE` <-> `FW-ALPHA-HA` <-> `VRF-PROD`) схема Two-VRF гарантує на рівні самої топології, що жоден пакет не омине фаєрвол навіть у разі помилки в контракті, не потребує PBR TCAM/IPSLA і працює на будь-якому поколінні leaf. Натомість Unmanaged PBR незамінний для *вибіркового* east-west фаєрволінгу всередині `VRF-PROD` (`EPG-WEB` -> `EPG-APP` через FW, `EPG-APP` -> `EPG-DB` напряму). Уточнення: Чи можуть обидві схеми співіснувати в `DC-ALPHA`? Так — Two-VRF для North-South і Unmanaged PBR для точкового East-West.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як Unmanaged Service Graph забезпечує вибіркову інспекцію на рівні портів усередині VRF-PROD без створення окремого VRF для кожного EPG?',
          a: 'B1-B2: Оскільки Service Graph привʼязується до окремих Contract Subjects (`vzSubj`), APIC програмує `redir` у TCAM лише для відповідних пар `pcTag` і L4-портів, залишаючи решту потоків на прямій маршрутизації leaf. Деталі Senior: У `VRF-PROD` підмережі `EPG-WEB` (`10.101.1.0/24`) і `EPG-APP` (`10.102.1.0/24`) користуються розподіленим Anycast Gateway. У `CON-WEB-TO-APP` привʼязка `vzRsSubjGraphAtt` до `HTTPS-8443` створює правило `zoning-rule` із дією `redir` на `10.10.250.10` (`00:50:56:fa:01:10`), тоді як `CON-APP-TO-DB` (`TCP/5432`) лишається прямим `permit`. Уточнення: Чи працює PBR у межах одного Bridge Domain? Так, L2 PBR усередині одного BD працює, якщо EPG розділяють трафік за `pcTag`.',
          difficulty: 'Senior'
        },
        {
          q: 'CISO вимагає «гарантованої fail-closed ізоляції» між Untrusted Partner WAN і EuroForge ERP Production. Чому Two-VRF Routed L3Out переконає аудиторів легше, ніж Single-VRF PBR?',
          a: 'B1-B2: Поділ на два VRF забезпечує фізичну й маршрутизаційну ізоляцію на рівні RIB/FIB, тоді як Single-VRF PBR покладається на TCAM-правила `redir` усередині спільного домену маршрутизації. Деталі Senior: У Single-VRF PBR у `VRF-PROD` присутні маршрути до всіх BD; якщо хтось випадково додасть контракт обходу, перемкне VRF в `unenforced` або помилиться з `Preferred Group`, пакети зможуть обійти `FW-ALPHA-HA` апаратно. При розділенні `VRF-PARTNER` і `VRF-PROD` через `FW-ALPHA-HA` (`L3OUT-FW-OUT` / `L3OUT-FW-IN`) між ними взагалі не існує маршруту в ACI, окрім шляху через фізичний фаєрвол. Уточнення: Що робити, якщо потрібно інспектувати east-west між 15 внутрішніми рівнями? Тоді множення VRF стає некерованим і перемагає Single-VRF PBR.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння Two-VRF Routed Firewall та Unmanaged Service Graph PBR у TEN-PRODUCTION',
        objectives: [
          'Простежити маршрутизацію `L3OUT-WAN-BGP` проти вибіркового перенаправлення `vnsAbsGraph` + `vzRsSubjGraphAtt` у `CON-WEB-TO-APP`.',
          'Переконатися в чистому розмежуванні політики `FW-ALPHA-HA` і PBR-інфраструктури APIC.'
        ],
        steps: [
          'Запитайте `vnsAbsGraph`, `vnsLDevVip` і `vzRsSubjGraphAtt` на `APIC-ALPHA-01`, щоб оглянути шаблон Unmanaged Service Graph.',
          'Виконайте `show ip route vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` та зіставте із записами `redir` у `show zoning-rule`.',
          'Переконайтеся, що `CON-APP-TO-DB` (`TCP/5432`) лишається прямим апаратним `permit` без заходу на `FW-ALPHA-HA`.'
        ]
      }
    },
    {
      title: 'Klasyczne trasowane wstawianie zapory (Two-VRF L3Out) vs Managed/Unmanaged ACI Service Graph',
      designBrief:
        'Porównaj trasowane wstawianie zapory Two-VRF (kanapka L3Out) z architekturą Managed oraz Unmanaged ACI Service Graph PBR dla EuroForge FW-ALPHA-HA, ważąc prostotę routingu i selektywne przekierowanie wewnątrz jednego VRF.',
      overview:
        'Włączenie stanowego firewalla NGFW (`FW-ALPHA-HA`) do Cisco ACI stawia architekta przed kluczowym wyborem: **(1) Konwencjonalna insercja trasowana (Two-VRF Sandwich)** za pomocą standardowych `L3Out` (`BGP`/`OSPF`/Static) bez żadnych obiektów Service Graph, **(2) Managed Service Graph** (APIC wypycha konfigurację na zaporę przez Device Package) albo **(3) Unmanaged Service Graph z Policy-Based Redirect (PBR)**. W nowoczesnej produkcji ACI (`APIC 5.2(x)/6.0(x)`) pakiety **Managed Device Package** są niemal niestosowane z powodu blokad wersji i tarć organizacyjnych, więc wybór sprowadza się do **Two-VRF Routed L3Out** vs **Unmanaged PBR Service Graph**.',
      keyConcepts: [
        {
          term: 'Konwencjonalna zapora trasowana (Two-VRF `L3Out` Sandwich)',
          detail: 'Umieszcza strefy niezaufane (`L3OUT-WAN-BGP` / DMZ) w `VRF-OUTSIDE`, a warstwy wewnętrzne (`EPG-WEB`, `EPG-APP`) w `VRF-PROD`. `FW-ALPHA-HA` łączy oba VRF przez dedykowane tranzyty `L3Out` (`L3OUT-FW-OUT` i `L3OUT-FW-IN`) po BGP/OSPF/statyce. O ścieżce decydują wyłącznie tablice routingu — zero złożoności PBR TCAM, lecz inspekcja **east-west** w `VRF-PROD` wymagałaby dzielenia każdej warstwy na osobne VRF.'
        },
        {
          term: 'Managed Service Graph (model APIC Device Package)',
          detail: 'Wykorzystuje paczkę ZIP **Device Package** dostawcy wgraną do APIC, aby `vnsGraphInst` wypychał VLAN-y, podinterfejsy, VIP-y, a nawet reguły zapory wprost na firewall. **Zastrzeżenie produkcyjne**: sztywne powiązanie wersji APIC i Device Package blokuje aktualizacje NGFW/APIC, a zespoły bezpieczeństwa nie akceptują nadpisywania polityk Panorama/FortiManager przez APIC.'
        },
        {
          term: 'Unmanaged Service Graph z PBR (`vnsAbsGraph` bez Device Package)',
          detail: 'Czysty podział ról: **Bezpieczeństwo zarządza `FW-ALPHA-HA`** (interfejsy, strefy, App-ID/IPS); **Sieć zarządza APIC**, wdrażając Unmanaged Service Graph + PBR (`vnsSvcRedirectPol`) w **jednym VRF (`VRF-PROD`)**. Tylko kontrakty jawnie powiązane z Service Graph (`CON-WEB-TO-APP` lub `CON-WAN-TO-WEB`) przekierowują pakiety do `FW-ALPHA-HA` (`10.10.250.10`), podczas gdy pozostały ruch (`EPG-APP` -> `EPG-DB`) idzie z pełną prędkością leaf.'
        },
        {
          term: 'Kompromisy sprzętowe, wydaniowe i operacyjne',
          detail: 'Two-VRF `L3Out` działa na **każdej** generacji sprzętu leaf i wersji APIC ze standardowym przełączaniem BGP/BFD. Unmanaged PBR wymaga układów **EX/FX/FX2/FX3/GX CloudScale** dla pełnego symetrycznego/odpornego hashowania oraz lokalnego PBR w Multi-Pod (`APIC 4.2+/5.x/6.x`), zużywa TCAM `zoning-rule` i wymaga ścisłego monitoringu IPSLA (`vnsRedirectHealthGroup`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Two-VRF Routed Sandwich vs Single-VRF Unmanaged PBR',
          detail:
            'Porównanie modeli insercji zapory w EuroForge `DC-ALPHA`:\n```\nMODEL A: TWO-VRF ROUTED L3OUT SANDWICH        MODEL B: SINGLE-VRF UNMANAGED PBR GRAPH\n[VRF-OUTSIDE (L3OUT-WAN-BGP)]                   [VRF-PROD (Single VRF)]\n       | (L3OUT-FW-OUT)                            |-- EPG-APP <-> EPG-DB (Direct Line-Rate)\n[FW-ALPHA-HA] (Routes & Inspects)                  |-- EPG-WEB <-> EPG-APP (Contract + PBR!)\n       | (L3OUT-FW-IN)                                     | redir MAC -> 00:50:56:fa:01:10\n[VRF-PROD (EPG-WEB/APP/DB)]                        [FW-ALPHA-HA (10.10.250.10) One-Arm/Two-Arm]\n* Standard BGP/OSPF; zero PBR TCAM              * Selective per-port/per-contract firewalling\n```'
        },
        {
          title: 'Heurystyka wyboru: North-South vs East-West',
          detail: 'Dla czystej **inspekcji obwodowej North-South** (`WAN-RTR-01/02` <-> `DC-ALPHA`) **Two-VRF Routed `L3Out` Sandwich** jest prostszy w diagnostyce (`show ip route`) i niezależny od subtelności IPSLA. Dla selektywnej **inspekcji wewnętrznej East-West** (`EPG-WEB` -> `EPG-APP` wewnątrz `VRF-PROD` bez mnożenia dziesiątek VRF) zdecydowanym zwycięzcą jest **Unmanaged Service Graph PBR**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź generację leaf ASIC (`N9K-C93180YC-FX3` wspiera pełny zestaw PBR), zachowanie NAT na `FW-ALPHA-HA` (SNAT psuje symetrię powrotną One-Arm PBR) i uzgodnij politykę fail-closed vs bypass. Ryzyko operacyjne: użycie Managed Device Package na produkcyjnych zaporach grozi nadpisaniem interfejsów/ACL przez APIC, a zbyt szerokie PBR na `vzAny` może przepchnąć ruch kopii zapasowych (`EPG-DB` -> NFS) przez `FW-ALPHA-HA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: w Unmanaged Service Graph PBR odpięcie grafu od subjectu kontraktu (`vzRsSubjGraphAtt`) natychmiast przywraca bezpośredni sprzętowy `permit` w `zoning-rule` — omijając `FW-ALPHA-HA` w kilka sekund podczas incydentu (za zgodą zespołu bezpieczeństwa). W Two-VRF `L3Out` wycofanie opiera się na zmianie preferencji tras BGP/static lub przełączeniu HA na `FW-ALPHA-HA`.'
        }
      ],
      cliTitles: [
        'Inspekcja obiektów Unmanaged Service Graph vs routing L3Out VRF na APIC (Simulated evidence)',
        'Weryfikacja tablicy routingu Two-VRF vs Single-VRF PBR Zoning-Rule na ALPHA-BL-105 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `l3extOut` potwierdza `L3OUT-WAN-BGP` (`AS 65100 <-> 65500`), podczas gdy `vnsAbsGraph` i `vnsLDevVip` prezentują Unmanaged Service Graph podpięty przez `vzRsSubjGraphAtt`; na `Node 115` polecenie `show service redir info` wskazuje aktywne przekierowanie na `10.10.250.10` obok reguł `redir` w `show zoning-rule`.',
      comparisonTable: {
        title: 'Two-VRF Routed Firewall vs Managed Service Graph vs Unmanaged PBR Service Graph',
        headers: ['Wymiar', 'Two-VRF Routed L3Out Sandwich', 'Managed Service Graph (Device Pkg)', 'Unmanaged Service Graph + PBR'],
        rows: [
          ['Własność polityki zapory', '100% zespół bezpieczeństwa (Panorama/FortiMgr)', 'Współdzielona / APIC wypycha L2-L7', '100% bezpieczeństwo; APIC tylko L2/L3 PBR'],
          ['Elastyczność inspekcji East-West', 'Wymaga osobnego VRF na każdą strefę', 'Selektywna insercja per kontrakt', 'Selektywnie per kontrakt/port w 1 VRF'],
          ['Blokada wersji APIC / NGFW', 'Brak (standardowy BGP/OSPF/Static)', 'Poważna (macierz Device Package)', 'Brak (standardowe interfejsy VLAN/MAC/IP)'],
          ['Zależność sprzętowa / TCAM', 'Zero PBR TCAM; standardowy RIB/FIB', 'Service Graph + PBR/L2', 'CloudScale PBR + monitoring IPSLA'],
          ['Szybkość obejścia / wycofania', 'Zmiana route-map / polityki BGP', 'Złożone odpięcie grafu i czyszczenie FW', 'Usunięcie vzRsSubjGraphAtt -> direct permit']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W modelu Two-VRF trasowanej zapory ruch z L3OUT-WAN-BGP dociera do EPG-WEB, ale ruch powrotny omija FW-ALPHA-HA lub jest zrzucany',
          causes: [
            'Między `VRF-OUTSIDE` i `VRF-PROD` istnieje niepożądany wyciek tras (`shared` podsieć), pozwalający ACI routować bezpośrednio z pominięciem `FW-ALPHA-HA`.',
            'BGP lub `L3OUT-FW-IN` nie rozgłasza `BD-WEB-101` (podsieć `10.101.1.0/24` nie ma flagi `public` / `Advertised Externally`).'
          ],
          resolution: [
            'Sprawdź `show ip route vrf TEN-PRODUCTION:VRF-PROD` oraz `VRF-OUTSIDE` na `ALPHA-BL-105/106`, eliminując nieplanowane wycieki między VRF.',
            'Zweryfikuj zasięg `public` na `BD-WEB-101`, powiązanie z `L3OUT-FW-IN` i eksport `10.101.1.0/24` do `FW-ALPHA-HA`.'
          ]
        },
        {
          symptom: 'Po podpięciu Unmanaged Service Graph do CON-WEB-TO-APP przez FW-ALPHA-HA przechodzi tylko TCP/8443, a ICMP/SSH idzie bokiem lub ginie',
          causes: [
            '`vzRsSubjGraphAtt` przypięto tylko do subjectu `TCP/8443`; inne subjecty w `CON-WEB-TO-APP` mają bezpośredni permit lub brakuje ich w kontrakcie.',
            'Polityka `FW-ALPHA-HA` zezwala na `TCP/8443`, ale blokuje ICMP, dopóki nie zostanie jawnie dopuszczony na zaporze.'
          ],
          resolution: [
            'Wykonaj `moquery -c vzSubj -f \'vz.Subj.dn*"CON-WEB-TO-APP"\'` i sprawdź, które subjecty wiążą się z Service Graph.',
            'Zweryfikuj `show zoning-rule` na `Node 111`, aby zobaczyć `redir` vs `permit` per filtr oraz sprawdź logi ruchu na `FW-ALPHA-HA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego większość wdrożeń korporacyjnych ACI zrezygnowała z Managed Service Graphs (Device Packages) na rzecz Unmanaged Service Graphs z PBR?',
          a: 'B1-B2: Managed Device Packages tworzą sztywną zależność wersji między APIC i zaporami oraz zmuszają zespoły sieciowe do wypychania reguł bezpieczeństwa przez APIC zamiast natywnie w Panorama lub FortiManager. Szczegóły Senior: W praktyce Managed Graph wymaga walidacji paczki ZIP przy każdym upgrade APIC (`6.0(x)`) czy `PAN-OS`/`FortiOS`, a każda lokalna edycja na zaporze powoduje dryf stanu. Unmanaged Service Graph czysto rozdziela obowiązki: APIC automatyzuje Bridge Domain, VLAN-y i reguły PBR `zoning-rule` (`vnsSvcRedirectPol`), a zespół bezpieczeństwa zachowuje 100% natywnej kontroli nad `FW-ALPHA-HA`. Dopytanie: Co tracimy w trybie Unmanaged? Jedynie wypychanie interfejsów i ACL zapory z APIC — czego działy bezpieczeństwa i tak nie chcą.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy zalecisz klasyczny Two-VRF Routed Firewall (kanapkę L3Out) zamiast ACI Policy-Based Redirect (PBR)?',
          a: 'B1-B2: Wybierz Two-VRF Routed Firewall, gdy cały ruch między dwiema makrostrefami bezpieczeństwa (np. Internet/WAN i Produkcja) musi bezwarunkowo przechodzić przez zaporę według zwykłego routingu bez kontraktowych reguł przekierowania. Szczegóły Senior: Dla izolacji obwodowej `L3OUT-WAN-BGP` (`VRF-OUTSIDE` <-> `FW-ALPHA-HA` <-> `VRF-PROD`) układ Two-VRF gwarantuje topologicznie, że żaden pakiet nie ominie zapory nawet przy błędnym kontrakcie, unika złożoności PBR TCAM/IPSLA i działa na każdej generacji leaf. Unmanaged PBR stosuj do *selektywnej* inspekcji east-west wewnątrz `VRF-PROD` (`EPG-WEB` -> `EPG-APP` przez FW, `EPG-APP` -> `EPG-DB` bezpośrednio). Dopytanie: Czy oba modele mogą współistnieć w `DC-ALPHA`? Tak — Two-VRF dla North-South i Unmanaged PBR dla punktowego East-West.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak Unmanaged Service Graph pozwala na selektywną inspekcję na poziomie portów wewnątrz VRF-PROD bez umieszczania każdego EPG w osobnym VRF?',
          a: 'B1-B2: Ponieważ Service Graph przypina się do konkretnych Contract Subjects (`vzSubj`), APIC programuje akcję `redir` w TCAM wyłącznie dla pasujących par `pcTag` i portów L4, pozostawiając resztę ruchu na bezpośrednim routingu leaf. Szczegóły Senior: W `VRF-PROD` `EPG-WEB` (`10.101.1.0/24`) i `EPG-APP` (`10.102.1.0/24`) używają rozproszonych bram Anycast Gateway. W `CON-WEB-TO-APP` podpięcie `vzRsSubjGraphAtt` do `HTTPS-8443` generuje regułę `zoning-rule` z akcją `redir` na `10.10.250.10` (`00:50:56:fa:01:10`), podczas gdy `CON-APP-TO-DB` (`TCP/5432`) zachowuje szybki `permit`. Dopytanie: Czy PBR działa wewnątrz jednego Bridge Domain? Tak — L2 PBR w jednym BD działa, o ile EPG rozdzielają ruch przez `pcTag`.',
          difficulty: 'Senior'
        },
        {
          q: 'CISO wymaga „gwarantowanej izolacji fail-closed” między Untrusted Partner WAN a EuroForge ERP Production. Dlaczego Two-VRF Routed L3Out łatwiej przekona audytorów niż Single-VRF PBR?',
          a: 'B1-B2: Podział na dwa VRF zapewnia fizyczną i tablicową izolację na poziomie RIB/FIB, podczas gdy Single-VRF PBR polega na regułach `redir` TCAM wewnątrz współdzielonej domeny routingu. Szczegóły Senior: W modelu Single-VRF PBR `VRF-PROD` zawiera trasy do wszystkich BD; przypadkowy kontrakt omijający, przełączenie VRF na `unenforced` czy błąd w `Preferred Group` pozwoliłby pakietom ominąć `FW-ALPHA-HA` sprzętowo. Przy rozdzieleniu `VRF-PARTNER` i `VRF-PROD` przez `FW-ALPHA-HA` (`L3OUT-FW-OUT` / `L3OUT-FW-IN`) między tymi VRF w ACI nie istnieje żadna trasa poza ścieżką przez fizyczną zaporę. Dopytanie: A jeśli trzeba inspekcjonować east-west między 15 wewnętrznymi warstwami? Wtedy mnożenie VRF staje się niezarządzalne i wygrywa Single-VRF PBR.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie Two-VRF Routed Firewall vs Unmanaged Service Graph PBR w TEN-PRODUCTION',
        objectives: [
          'Prześledzić, jak `L3OUT-WAN-BGP` trasuje ruch north-south w porównaniu z selektywnym przekierowaniem `vnsAbsGraph` + `vzRsSubjGraphAtt` dla `CON-WEB-TO-APP`.',
          'Potwierdzić czysty podział między polityką bezpieczeństwa na `FW-ALPHA-HA` a infrastrukturą PBR w APIC.'
        ],
        steps: [
          'Odpytaj `vnsAbsGraph`, `vnsLDevVip` i `vzRsSubjGraphAtt` na `APIC-ALPHA-01`, aby obejrzeć szablon Unmanaged Service Graph.',
          'Wykonaj `show ip route vrf TEN-PRODUCTION:VRF-PROD` na `Node 115` i porównaj z wpisami `redir` w `show zoning-rule`.',
          'Potwierdź, że `CON-APP-TO-DB` (`TCP/5432`) pozostaje bezpośrednim sprzętowym `permit` bez przechodzenia przez `FW-ALPHA-HA`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. aci5d3-svc-service-graph-pbr-mechanics
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-service-graph-pbr-mechanics',
    {
      title: 'Шаблони L4-L7 Service Graph та механіка PBR: хешування, відстеження вузлів і перезапис MAC/IP',
      designBrief:
        'Простежте по-пакетний data plane Cisco ACI Policy-Based Redirect (PBR) для FW-ALPHA-HA (10.10.250.10 / 00:50:56:fa:01:10), охоплюючи шаблони Service Graph, перезапис MAC, алгоритми хешування, моніторинг IPSLA та обмеження платформ і релізів.',
      overview:
        'Основою вибіркової вставки L4-L7 в ACI є **Policy-Based Redirect (`PBR`)**, керований шаблоном **L4-L7 Service Graph (`vnsAbsGraph`)**. На відміну від класичного маршрутизаторного PBR (`route-map` next-hop), ACI PBR працює в **CloudScale TCAM (`zoning-rule`)** на leaf-комутаторі: коли пакет відповідає `(src_pcTag, dst_pcTag, L4_filter)` із дією **`redir`**, вхідний leaf **перезаписує destination MAC** на MAC-адресу фаєрвола (`00:50:56:fa:01:10`), не змінюючи вихідні й цільові IP-адреси, і доставляє пакет по iVXLAN до leaf, де підключений `FW-ALPHA-HA`.',
      keyConcepts: [
        {
          term: 'Шаблон Service Graph і привʼязка пристрою (`vnsAbsGraph`, `vnsLDevVip`, `vnsCDev`, `vnsLIf`)',
          detail: '`vnsLDevVip` описує логічний пристрій `FW-ALPHA-HA` (`One-Arm` або `Two-Arm`), `vnsCDev` привʼязує конкретні вузли (`FW-01`/`FW-02`) до портів або vPC (`ALPHA-BL-105/106`), `vnsLIf` задає VLAN інкапсуляції (`vlan-250`), а `vnsAbsGraph` зʼєднує `Consumer` -> `Firewall Node (routMode)` -> `Provider` через `vnsSvcRedirectPol`.'
        },
        {
          term: 'Шлях пакета і перезапис Destination MAC (без модифікації IP)',
          detail: 'Коли `EPG-WEB` (`10.101.1.10`) надсилає `TCP/8443` до `EPG-APP` (`10.102.1.10`), `ALPHA-LEAF-101` виконує L3-пошук у `BD-WEB-101` (`10.101.1.1`), знаходить правило `zoning-rule` `redir`, **підмінює dst MAC** на `00:50:56:fa:01:10` (`10.10.250.10`) і передає у Service BD (`BD-FW-SVC`, `10.10.250.0/24`) до `FW-ALPHA-HA`. Фаєрвол перевіряє оригінальні IP (`10.101.1.10 -> 10.102.1.10`) і маршрутизує пакет назад на шлюз Anycast Gateway (`10.10.250.1`), який доставляє його в `EPG-APP`!'
        },
        {
          term: 'Хешування PBR і багатовузловий розподіл (`hashingAlgorithm`)',
          detail: 'Якщо `vnsSvcRedirectPol` містить кілька активних вузлів `vnsRedirectDest` (`Dest-1`, `Dest-2`), ACI розподіляє потоки за `sip-dip-proto` (симетричний хеш), `sip` або `dip`. Активація **`resilientHashEnabled`** на CloudScale `EX`/`FX`/`FX3` гарантує, що в разі відмови одного вузла перехешовуються лише потоки цього вузла, не зачіпаючи активні сесії на інших вузлах.'
        },
        {
          term: 'Відстеження сервісних вузлів (`vnsRedirectHealthGroup` + `ipslaMonitoringPol`)',
          detail: 'Оскільки PBR сліпо перезаписує L2 MAC, мертвий інтерфейс фаєрвола миттєво створює чорну діру без моніторингу! `vnsRedirectHealthGroup` + `ipslaMonitoringPol` (`ICMP`/`TCP` зонди від SVI Service BD до `10.10.250.10`) за секунди виявляють збій і вилучають мертвий `vnsRedirectDest` з апаратних бакетів. **Критичне застереження**: якщо відмовляють **усі** вузли PBR, ACI типово працює за моделлю **fail-closed** (відкидає трафік).'
        }
      ],
      architectureDetails: [
        {
          title: 'Покроковий шлях пакета One-Arm PBR у EuroForge DC-ALPHA',
          detail:
            'Перезапис у Data-Plane і зворотний шлях (`Node 111` -> `FW-ALPHA-HA` -> `Node 112`):\n```\n1. EPG-WEB (10.101.1.10) --[DstMAC=AnycastGW, DstIP=10.102.1.10:8443]--> ALPHA-LEAF-101 (Node 111)\n2. Node 111 hits TCAM zoning-rule: sclass(WEB) -> dclass(APP) dport=8443 => ACTION: REDIR (PBR-FW-ALPHA-HA)\n3. Node 111 rewrites SrcMAC=BD-FW-SVC_GW, DstMAC=00:50:56:fa:01:10 (IPs UNCHANGED!) -> iVXLAN to BL-105\n4. FW-ALPHA-HA (10.10.250.10) inspects TCP/8443, routes back -> [DstMAC=AnycastGW(10.10.250.1), DstIP=10.102.1.10]\n5. BL-105 sees packet FROM FW-pcTag/BD-FW-SVC -> zoning-rule PERMIT to EPG-APP -> delivers to Node 112!\n```'
        },
        {
          title: 'Апаратні та релізні застереження для PBR',
          detail: 'Перевіряйте матриці перед увімкненням розширених опцій PBR: (1) leaf Gen-1 (`-E`/не-CloudScale) не мають повної підтримки `Symmetric PBR` і `Resilient Hashing` порівняно з `EX`/`FX`/`FX2`/`FX3`/`GX`; (2) `Pod-Aware PBR` (`programLocalPodOnly` у Multi-Pod) потребує `APIC 4.2+/5.x/6.x` і локальних сервісних вузлів у кожному Pod; (3) IP призначення `vnsSvcRedirectPol` (`10.10.250.10`) має належати до `BD-FW-SVC` і постійно оновлюватися в `epm` (IPSLA-зонди не дають ARP/endpoint застаріти!).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: підтвердьте, що `FW-ALPHA-HA` приймає **one-arm маршрутизацію** (вхід і вихід через один інтерфейс без спрацювання anti-spoofing / RPF), що `BD-FW-SVC` має дійсний Anycast Gateway (`10.10.250.1/24`), і що IPSLA-зонди (`ICMP`/`TCP`) дозволені на інтерфейсі фаєрвола! Операційний ризик: якщо `FW-ALPHA-HA` заблокує IPSLA-зонди до `10.10.250.10`, ACI позначить здоровий фаєрвол як `Down` у `show service redir health-group` і миттєво **відкине весь перенаправлений трафік** (fail-closed)!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: перед розгортанням `vnsAbsGraph` і `vnsSvcRedirectPol` збережіть `configExportP`. У разі інциденту через збій IPSLA чи помилку в Service Graph або (1) тимчасово відвʼяжіть `vnsRedirectHealthGroup` від `vnsRedirectDest`, якщо `FW-ALPHA-HA` гарантовано живий, але ріже зонди, або (2) відвʼяжіть `vzRsSubjGraphAtt` від subject контракту (за згодою безпеки), миттєво відновивши пряме просування в leaf TCAM.'
        }
      ],
      cliTitles: [
        'Перевірка політики перенаправлення PBR та групи здоровʼя IPSLA на APIC (Simulated evidence)',
        'Перевірка апаратних бакетів PBR, статусу здоровʼя та TCAM-правил на Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `vnsSvcRedirectPol` `PBR-FW-ALPHA-HA` показує `hashingAlgorithm: sip-dip-proto` та `resilientHashEnabled: yes`; на `Node 111` команда `show service redir info` відображає `10.10.250.10` (`00:50:56:fa:01:10`) у стані `Up` за даними `show service redir health-group`, а `show zoning-rule` підтверджує дію `redir` для `CON-WEB-TO-APP`.',
      comparisonTable: {
        title: 'Режими вставки ACI Service Graph: One-Arm PBR проти Two-Arm PBR проти L2 Transparent',
        headers: ['Архітектурний атрибут', 'One-Arm PBR (Routed)', 'Two-Arm PBR (Routed)', 'L2 Transparent (GoThrough / Wire)'],
        rows: [
          ['Інтерфейси фаєрвола', 'Один логічний VLAN/транк', 'Два інтерфейси (Consumer BD + Provider BD)', 'L2-міст (без L3 IP на data-портах FW)'],
          ['Підтримка NAT на фаєрволі', 'Обмежена (SNAT ламає зворотну симетрію)', 'Повністю підтримується (окремі In/Out BD)', 'Не підтримується (L2 bump-in-the-wire)'],
          ['Проєктування Bridge Domain', 'Один Service BD (BD-FW-SVC)', 'Два Service BD (BD-FW-IN + BD-FW-OUT)', 'Вимагає зшивання GoThrough BD на пару'],
          ['Моніторинг здоровʼя (IPSLA)', 'Підтримується (відстежує 10.10.250.10 VIP)', 'Підтримується з обох боків (In/Out)', 'Обмежений (немає L3 IP на FW для IPSLA)'],
          ['Рекомендований патерн EuroForge', 'Базовий для East-West FW-ALPHA-HA PBR', 'Коли потрібен NGFW NAT або жорсткі зони', 'Лише спеціалізовані L2 IDS/пристрої']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увесь трафік CON-WEB-TO-APP зникає одразу після увімкнення vnsRedirectHealthGroup на PBR-FW-ALPHA-HA',
          causes: [
            'Інтерфейс `FW-ALPHA-HA` `10.10.250.10` блокує ICMP echo або TCP-зонди від ACI Service BD Anycast Gateway (`10.10.250.1`), через що IPSLA позначає фаєрвол як `Down`.',
            '`BD-FW-SVC` не має SVI IP (або вимкнено `Unicast Routing`), тому leaf не може ініціювати IPSLA-зонди.'
          ],
          resolution: [
            'Виконайте `show service redir health-group` на `Node 115` (`ALPHA-BL-105`), щоб перевірити стан зондування (`Up` чи `Down`).',
            'Дозвольте ICMP/TCP-зонди від `10.10.250.1` у профілі інтерфейсу `FW-ALPHA-HA` та переконайтеся, що в `BD-FW-SVC` увімкнено `Unicast Routing` і задано `10.10.250.1/24`.'
          ]
        },
        {
          symptom: 'Правило PBR є на Node 111, але show service redir info показує призначення 10.10.250.10 як "MAC unresolved" або дроп',
          causes: [
            'MAC-адреса `00:50:56:fa:01:10` у `vnsRedirectDest` не збігається з фактичним MAC, вивченим в `epm`, або мовчазний `FW-ALPHA-HA` застарів в `epm`.',
            'На `Node 115/116` відсутня привʼязка порту (`vlan-250`) для `FW-ALPHA-HA`.'
          ],
          resolution: [
            'Перевірте `show endpoint ip 10.10.250.10` на `Node 115` і звірте вивчений MAC з атрибутом `mac` у `vnsRedirectDest`.',
            'Перевірте `vnsLIf` / привʼязку конкретного порту на `Node 115/116` і переконайтеся, що `FW-ALPHA-HA` відповідає на ARP від `10.10.250.1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які поля заголовка пакета перезаписує leaf-комутатор під час Cisco ACI Policy-Based Redirect (PBR), а які лишаються незмінними?',
          a: 'B1-B2: Вхідний leaf перезаписує лише Layer 2 MAC-адреси джерела й призначення для доставки на MAC сервісного вузла (`00:50:56:fa:01:10`), залишаючи оригінальні IP-адреси джерела та призначення повністю недоторканими. Деталі Senior: Оскільки `EPG-WEB` (`10.101.1.10`) надсилає пакети до `EPG-APP` (`10.102.1.10`), збереження L3 IP дозволяє `FW-ALPHA-HA` застосовувати точні IP-політики та App-ID без спотворень NAT. Повернувшись від `FW-ALPHA-HA` на MAC шлюзу `BD-FW-SVC`, пакет маршрутизується до `10.102.1.10` через стандартний VRF FIB і вихідний `zoning-rule`. Уточнення: Чому MAC у `vnsRedirectDest` має точно збігатися з data-MAC `FW-ALPHA-HA`? Бо leaf записує його безпосередньо в апаратну таблицю перезапису `redir`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що відбувається за замовчуванням у ACI PBR, якщо всі сервісні вузли у `vnsRedirectHealthGroup` не проходять IPSLA-перевірку здоровʼя?',
          a: 'B1-B2: ACI PBR за замовчуванням переходить у режим fail-closed — трафік, що потрапляє під `redir` контракту, відкидається, а не оминає фаєрвол. Деталі Senior: Щойно `ipslaMonitoringPol` позначає кожен `vnsRedirectDest` (`10.10.250.10`) як `Down`, leaf прибирає активні бакети перезапису, щоб не слати пакети в мертвий фаєрвол, і НЕ повертається до прямого `permit` (запобігаючи обходу політики безпеки!). Інакше поводяться лише спеціальні конфігурації bypass/threshold у підтримуваних релізах. Уточнення: Яке типове налаштування фаєрвола викликає помилкові блекаути PBR? Блокування ICMP або TCP IPSLA-зондів від `10.10.250.1` на data-інтерфейсі фаєрвола!',
          difficulty: 'Intermediate'
        },
        {
          q: 'Поясніть, як `Resilient Hashing` (`resilientHashEnabled`) запобігає масовому скиданню TCP-сесій у багатовузловому Active/Active пулі PBR при відмові одного фаєрвола.',
          a: 'B1-B2: Без Resilient Hashing втрата одного з N фаєрволів змінює дільник модуло з N на N-1, перехешовуючи майже всі потоки й розриваючи stateful TCP-сесії; Resilient Hashing переміщує ЛИШЕ потоки, що належали збійному вузлу. Деталі Senior: На CloudScale `EX`/`FX`/`FX2`/`FX3`/`GX` `resilientHashEnabled` підтримує фіксовану таблицю консистентного хешування (256 бакетів) у залізі. Коли `FW-02` провалює IPSLA, бакети, закріплені за `FW-01`, лишаються незмінними, а перемикаються лише бакети `FW-02`. Уточнення: Чи рятує сам Resilient Hashing існуючі TCP-сесії з `FW-02` на `FW-01`? Лише якщо `FW-01` і `FW-02` синхронізують таблицю станів через HA state link.',
          difficulty: 'Senior'
        },
        {
          q: 'У Multi-Pod проєкті EuroForge (DC-ALPHA Pod 1 + DC-BETA Pod 2) навіщо вмикати `Pod-Aware PBR` (`programLocalPodOnly`), якщо PBR-фаєрволи розгорнуті в обох Pod?',
          a: 'B1-B2: Без Pod-Aware PBR leaf у DC-BETA (`Pod 2`) може захешувати East-West трафік через Multi-Pod IPN до `FW-ALPHA-HA` у DC-ALPHA (`Pod 1`) і назад, даремно витрачаючи смугу IPN і додаючи затримку. Деталі Senior: Підтримуваний на CloudScale (`APIC 4.2+/5.x/6.x`) параметр `programLocalPodOnly` обмежує таблицю PBR кожного Pod вузлами `vnsRedirectDest` у тому самому Pod — тримаючи інспекцію `Pod 2` локально на `FW-BETA-HA`, а `Pod 1` на `FW-ALPHA-HA`, із можливістю крос-Pod резервування при падінні локальних вузлів. Уточнення: Який ризик виникає при vMotion між Pod? Асиметричні stateful-дропи без крос-Pod синхронізації стану фаєрвола.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування перезапису MAC у PBR, груп здоровʼя IPSLA та правил Redir Zoning-Rule',
        objectives: [
          'Дослідити обʼєкти `vnsSvcRedirectPol`, `vnsRedirectDest` і `vnsRedirectHealthGroup` для `FW-ALPHA-HA`.',
          'Перевірити `show service redir info` та апаратний стан `redir` у `show zoning-rule` на `Node 111` і `Node 115`.'
        ],
        steps: [
          'Виконайте `moquery` до `vnsSvcRedirectPol` та `vnsRedirectDest` на `APIC-ALPHA-01` для перевірки `10.10.250.10` / `00:50:56:fa:01:10` і `sip-dip-proto`.',
          'Запустіть `show service redir info` і `show service redir health-group` на `Node 115`, підтвердивши стан `Up`.',
          'Простежте `show zoning-rule scope <vrf-vnid>` на `Node 111`, щоб знайти прямий і зворотний `redir` для `CON-WEB-TO-APP`.'
        ]
      }
    },
    {
      title: 'Szablony L4-L7 Service Graph i mechanika PBR: hashowanie, śledzenie węzłów i przepisywanie MAC/IP',
      designBrief:
        'Prześledź pakiet po pakiecie płaszczyznę danych Cisco ACI Policy-Based Redirect (PBR) dla FW-ALPHA-HA (10.10.250.10 / 00:50:56:fa:01:10), obejmując szablony Service Graph, przepisywanie MAC, algorytmy hashowania, sondy IPSLA oraz zastrzeżenia sprzętowe i wydaniowe.',
      overview:
        'Sercem selektywnej insercji L4-L7 w ACI jest **Policy-Based Redirect (`PBR`)** sterowany szablonem **L4-L7 Service Graph (`vnsAbsGraph`)**. W przeciwieństwie do klasycznego routera PBR (`route-map` next-hop), ACI PBR działa w układzie **CloudScale TCAM (`zoning-rule`)** przełącznika leaf: gdy pakiet pasuje do `(src_pcTag, dst_pcTag, L4_filter)` z akcją **`redir`**, wejściowy leaf **przepisuje docelowy adres MAC** na MAC zapory (`00:50:56:fa:01:10`), pozostawiając oryginalne adresy IP źródłowy i docelowy bez zmian, po czym przesyła go przez iVXLAN do leafa hostującego `FW-ALPHA-HA`.',
      keyConcepts: [
        {
          term: 'Szablon Service Graph i mapowanie urządzenia (`vnsAbsGraph`, `vnsLDevVip`, `vnsCDev`, `vnsLIf`)',
          detail: '`vnsLDevVip` definiuje logiczne urządzenie `FW-ALPHA-HA` (`One-Arm` lub `Two-Arm`), `vnsCDev` mapuje konkretne instancje (`FW-01`/`FW-02`) na porty lub vPC (`ALPHA-BL-105/106`), `vnsLIf` wiąże VLAN enkapsulacji (`vlan-250`), a `vnsAbsGraph` spina `Consumer` -> `Firewall Node (routMode)` -> `Provider` przez `vnsSvcRedirectPol`.'
        },
        {
          term: 'Ścieżka pakietu i przepisanie docelowego MAC (bez modyfikacji IP)',
          detail: 'Gdy `EPG-WEB` (`10.101.1.10`) wysyła `TCP/8443` do `EPG-APP` (`10.102.1.10`), `ALPHA-LEAF-101` wykonuje lookup L3 w `BD-WEB-101` (`10.101.1.1`), trafia w regułę `zoning-rule` `redir`, **podmienia dst MAC** na `00:50:56:fa:01:10` (`10.10.250.10`) i wysyła w Service BD (`BD-FW-SVC`, `10.10.250.0/24`) do `FW-ALPHA-HA`. Zapora kontroluje oryginalne IP (`10.101.1.10 -> 10.102.1.10`) i odsyła pakiet na bramę Anycast Gateway (`10.10.250.1`), która dostarcza go do `EPG-APP`!'
        },
        {
          term: 'Hashowanie PBR i dystrybucja wielowęzłowa (`hashingAlgorithm`)',
          detail: 'Gdy `vnsSvcRedirectPol` zawiera wiele aktywnych węzłów `vnsRedirectDest` (`Dest-1`, `Dest-2`), ACI rozkłada przepływy według `sip-dip-proto` (hash symetryczny), `sip` lub `dip`. Włączenie **`resilientHashEnabled`** na CloudScale `EX`/`FX`/`FX3` sprawia, że po awarii jednego węzła przeliczane są tylko przepływy z tego węzła, bez zrywania sesji na zdrowych węzłach.'
        },
        {
          term: 'Śledzone węzły usługowe (`vnsRedirectHealthGroup` + `ipslaMonitoringPol`)',
          detail: 'Ponieważ PBR ślepo przepisuje L2 MAC, martwy interfejs zapory tworzy czarną dziurę bez monitoringu! Powiązanie `vnsRedirectHealthGroup` + `ipslaMonitoringPol` (sondy `ICMP`/`TCP` z SVI Service BD do `10.10.250.10`) pozwala leafom wykryć awarię w kilka sekund i usunąć martwy `vnsRedirectDest` ze sprzętowych koszyków. **Krytyczne zastrzeżenie**: gdy zawiodą **wszystkie** węzły PBR, ACI domyślnie działa **fail-closed** (zrzuca ruch).'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływ pakietu krok po kroku w One-Arm PBR w EuroForge DC-ALPHA',
          detail:
            'Przepisywanie w płaszczyźnie danych i ścieżka powrotna (`Node 111` -> `FW-ALPHA-HA` -> `Node 112`):\n```\n1. EPG-WEB (10.101.1.10) --[DstMAC=AnycastGW, DstIP=10.102.1.10:8443]--> ALPHA-LEAF-101 (Node 111)\n2. Node 111 hits TCAM zoning-rule: sclass(WEB) -> dclass(APP) dport=8443 => ACTION: REDIR (PBR-FW-ALPHA-HA)\n3. Node 111 rewrites SrcMAC=BD-FW-SVC_GW, DstMAC=00:50:56:fa:01:10 (IPs UNCHANGED!) -> iVXLAN to BL-105\n4. FW-ALPHA-HA (10.10.250.10) inspects TCP/8443, routes back -> [DstMAC=AnycastGW(10.10.250.1), DstIP=10.102.1.10]\n5. BL-105 sees packet FROM FW-pcTag/BD-FW-SVC -> zoning-rule PERMIT to EPG-APP -> delivers to Node 112!\n```'
        },
        {
          title: 'Zastrzeżenia sprzętowe i wydaniowe APIC dla PBR',
          detail: 'Zawsze weryfikuj macierze przed użyciem zaawansowanych funkcji PBR: (1) przełączniki leaf Gen-1 (`-E`/nie-CloudScale) nie obsługują w pełni `Symmetric PBR` i `Resilient Hashing` jak `EX`/`FX`/`FX2`/`FX3`/`GX`; (2) `Pod-Aware PBR` (`programLocalPodOnly` w Multi-Pod) wymaga `APIC 4.2+/5.x/6.x` i lokalnych węzłów w każdym Pod; (3) IP docelowy `vnsSvcRedirectPol` (`10.10.250.10`) musi leżeć w `BD-FW-SVC` i pozostać aktywny w `epm` (sondy IPSLA utrzymują świeżość ARP/endpoint!).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: upewnij się, że `FW-ALPHA-HA` akceptuje **routing one-arm** (wejście i wyjście tym samym interfejsem bez blokady anti-spoofing / RPF), `BD-FW-SVC` ma aktywną bramę Anycast Gateway (`10.10.250.1/24`), a sondy IPSLA (`ICMP`/`TCP`) są dopuszczone w polityce interfejsu zapory! Ryzyko operacyjne: jeśli `FW-ALPHA-HA` zablokuje sondy IPSLA na `10.10.250.10`, ACI oznaczy zdrową zaporę jako `Down` w `show service redir health-group` i natychmiast **zrzuci cały przekierowywany ruch produkcyjny** (fail-closed)!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: przed wdrożeniem `vnsAbsGraph` i `vnsSvcRedirectPol` zapisz `configExportP`. W razie incydentu z sondami IPSLA lub błędem w Service Graph albo (1) tymczasowo odepnij `vnsRedirectHealthGroup` od `vnsRedirectDest` (gdy `FW-ALPHA-HA` na pewno działa, lecz blokuje sondy), albo (2) odepnij `vzRsSubjGraphAtt` od subjectu kontraktu (za zgodą bezpieczeństwa), natychmiast przywracając bezpośrednie przekazywanie w TCAM leaf.'
        }
      ],
      cliTitles: [
        'Inspekcja polityki przekierowania PBR i grupy zdrowia IPSLA na APIC (Simulated evidence)',
        'Weryfikacja sprzętowych koszyków PBR, statusu zdrowia i reguł TCAM na Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `vnsSvcRedirectPol` `PBR-FW-ALPHA-HA` wykazuje `hashingAlgorithm: sip-dip-proto` oraz `resilientHashEnabled: yes`; na `Node 111` polecenie `show service redir info` pokazuje `10.10.250.10` (`00:50:56:fa:01:10`) w stanie `Up` wg `show service redir health-group`, a `show zoning-rule` potwierdza akcję `redir` dla `CON-WEB-TO-APP`.',
      comparisonTable: {
        title: 'Tryby wstawiania ACI Service Graph: One-Arm PBR vs Two-Arm PBR vs L2 Transparent',
        headers: ['Atrybut architektury', 'One-Arm PBR (Routed)', 'Two-Arm PBR (Routed)', 'L2 Transparent (GoThrough / Wire)'],
        rows: [
          ['Interfejsy zapory', 'Pojedynczy logiczny VLAN/trunk', 'Dwa interfejsy (Consumer BD + Provider BD)', 'Para mostkowa L2 (brak L3 IP na portach danych)'],
          ['Wsparcie NAT na zaporze', 'Ograniczone (SNAT psuje symetrię powrotu)', 'Pełne wsparcie (osobne BD In/Out)', 'Brak wsparcia (L2 bump-in-the-wire)'],
          ['Projekt Bridge Domain i podsieci', 'Jeden Service BD (BD-FW-SVC)', 'Dwa Service BD (BD-FW-IN + BD-FW-OUT)', 'Wymaga spinania GoThrough BD dla pary'],
          ['Śledzenie zdrowia (IPSLA)', 'Wspierane (monitoruje VIP 10.10.250.10)', 'Wspierane po obu stronach (In/Out)', 'Ograniczone (brak L3 IP na FW dla IPSLA)'],
          ['Zalecany wzorzec EuroForge', 'Preferowany dla East-West FW-ALPHA-HA PBR', 'Gdy wymagany NAT NGFW lub ścisłe strefy', 'Wyłącznie starsze IDS lub urządzenia L2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cały ruch CON-WEB-TO-APP przestaje działać natychmiast po włączeniu vnsRedirectHealthGroup na PBR-FW-ALPHA-HA',
          causes: [
            'Interfejs `FW-ALPHA-HA` `10.10.250.10` odrzuca sondy ICMP echo lub TCP z Anycast Gateway ACI (`10.10.250.1`), przez co IPSLA oznacza zaporę jako `Down`.',
            '`BD-FW-SVC` nie ma skonfigurowanego IP SVI (lub ma wyłączony `Unicast Routing`), więc leaf nie może wysyłać sond IPSLA.'
          ],
          resolution: [
            'Sprawdź `show service redir health-group` na `Node 115` (`ALPHA-BL-105`), aby zweryfikować stan sond (`Up` vs `Down`).',
            'Zezwól na ruch sond ICMP/TCP z `10.10.250.1` na profilu interfejsu `FW-ALPHA-HA` oraz upewnij się, że `BD-FW-SVC` ma `Unicast Routing = enabled` i `10.10.250.1/24`.'
          ]
        },
        {
          symptom: 'Reguła PBR istnieje na Node 111, ale show service redir info pokazuje cel 10.10.250.10 jako "MAC unresolved" lub zrzut',
          causes: [
            'Adres MAC `00:50:56:fa:01:10` w `vnsRedirectDest` nie zgadza się z rzeczywistym MAC nauczonym w `epm`, lub milcząca zapora wygasła w `epm`.',
            'Brak powiązania portu (`vlan-250`) dla `FW-ALPHA-HA` na `Node 115/116`.'
          ],
          resolution: [
            'Sprawdź `show endpoint ip 10.10.250.10` na `Node 115` i porównaj nauczony MAC z atrybutem `mac` w `vnsRedirectDest`.',
            'Zweryfikuj `vnsLIf` / powiązanie portu na `Node 115/116` i potwierdź, że `FW-ALPHA-HA` odpowiada na ARP z `10.10.250.1`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Które pola nagłówka pakietu przepisuje przełącznik leaf podczas Cisco ACI Policy-Based Redirect (PBR), a co pozostaje nietknięte?',
          a: 'B1-B2: Wejściowy leaf przepisuje wyłącznie adresy MAC źródłowy i docelowy warstwy 2, kierując pakiet na MAC węzła usługowego (`00:50:56:fa:01:10`), a oryginalne adresy IP źródła i celu pozostają całkowicie nietknięte. Szczegóły Senior: Ponieważ `EPG-WEB` (`10.101.1.10`) wysyła pakiety do `EPG-APP` (`10.102.1.10`), zachowanie adresów L3 pozwala `FW-ALPHA-HA` oceniać prawdziwe reguły IP i App-ID bez zniekształceń NAT. Po powrocie z `FW-ALPHA-HA` na MAC bramy `BD-FW-SVC` ACI routuje pakiet do `10.102.1.10` przez normalną tablicę VRF FIB i wyjściowy `zoning-rule`. Dopytanie: Dlaczego MAC w `vnsRedirectDest` musi dokładnie odpowiadać MAC danych `FW-ALPHA-HA`? Bo leaf programuje go wprost w sprzętowej tablicy przepisywania `redir`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co dzieje się domyślnie w ACI PBR, jeśli wszystkie węzły usługowe w `vnsRedirectHealthGroup` przestaną odpowiadać na sondy IPSLA?',
          a: 'B1-B2: ACI PBR domyślnie przechodzi w tryb fail-closed — ruch pasujący do reguły `redir` kontraktu jest zrzucany zamiast omijać zaporę. Szczegóły Senior: Gdy `ipslaMonitoringPol` oznaczy każdy `vnsRedirectDest` (`10.10.250.10`) jako `Down`, leaf usuwa aktywne koszyki przepisywania, by nie kierować ruchu do martwej zapory, i NIE cofa się do bezpośredniego `permit` (chroniąc przed obejściem polityki bezpieczeństwa!). Wyjątkiem są celowo skonfigurowane reguły bypass/threshold w obsługiwanych wydaniach. Dopytanie: Jakie typowe ustawienie zapory wywołuje fałszywe czarne dziury PBR? Blokowanie sond ICMP lub TCP IPSLA pochodzących z `10.10.250.1` na interfejsie danych zapory!',
          difficulty: 'Intermediate'
        },
        {
          q: 'Wyjaśnij, jak `Resilient Hashing` (`resilientHashEnabled`) zapobiega masowym resetom TCP w wielowęzłowej puli Active/Active PBR przy awarii jednej zapory.',
          a: 'B1-B2: Bez Resilient Hashing utrata jednej z N zapór zmienia dzielnik modulo z N na N-1, przeliczając niemal wszystkie przepływy i zrywając stanowe sesje TCP; Resilient Hashing przenosi WYŁĄCZNIE przepływy przypisane do uszkodzonego węzła. Szczegóły Senior: Wspierane na CloudScale `EX`/`FX`/`FX2`/`FX3`/`GX` ustawienie `resilientHashEnabled` utrzymuje sprzętową tablicę spójnego hashowania (256 koszyków). Gdy `FW-02` zawiedzie w IPSLA, koszyki wskazujące na `FW-01` zostają nietknięte, a przełączają się wyłącznie koszyki `FW-02`. Dopytanie: Czy samo Resilient Hashing uratuje istniejące sesje TCP z `FW-02` na `FW-01`? Tylko jeśli `FW-01` i `FW-02` replikują tablicę sesji przez łącze HA state sync.',
          difficulty: 'Senior'
        },
        {
          q: 'W projekcie Multi-Pod EuroForge (DC-ALPHA Pod 1 + DC-BETA Pod 2) dlaczego warto włączyć `Pod-Aware PBR` (`programLocalPodOnly`), mając zapory PBR w obu Podach?',
          a: 'B1-B2: Bez Pod-Aware PBR leaf w DC-BETA (`Pod 2`) może zahashować ruch East-West przez Multi-Pod IPN aż do `FW-ALPHA-HA` w DC-ALPHA (`Pod 1`) i z powrotem, marnując pasmo IPN i dodając opóźnienie. Szczegóły Senior: Wspierana na CloudScale (`APIC 4.2+/5.x/6.x`) opcja `programLocalPodOnly` ogranicza tablicę PBR każdego Podu do węzłów `vnsRedirectDest` leżących w tym samym Podzie — trzymając inspekcję `Pod 2` lokalnie na `FW-BETA-HA`, a `Pod 1` na `FW-ALPHA-HA`, z opcją zapasową przez IPN w razie awarii lokalnych węzłów. Dopytanie: Jakie ryzyko powstaje przy vMotion między Podami? Asymetryczne zrzuty stanowe przy braku synchronizacji sesji między Podami.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie przepisywania MAC w PBR, grup zdrowia IPSLA oraz reguł Redir Zoning-Rule',
        objectives: [
          'Zbadać obiekty `vnsSvcRedirectPol`, `vnsRedirectDest` oraz `vnsRedirectHealthGroup` dla `FW-ALPHA-HA`.',
          'Zweryfikować `show service redir info` i sprzętowy stan `redir` w `show zoning-rule` na `Node 111` oraz `Node 115`.'
        ],
        steps: [
          'Odpytaj `vnsSvcRedirectPol` i `vnsRedirectDest` na `APIC-ALPHA-01`, aby sprawdzić `10.10.250.10` / `00:50:56:fa:01:10` oraz hashowanie `sip-dip-proto`.',
          'Uruchom `show service redir info` i `show service redir health-group` na `Node 115`, potwierdzając status `Up`.',
          'Prześledź `show zoning-rule scope <vrf-vnid>` na `Node 111`, identyfikując wpisy `redir` w przód i wstecz dla `CON-WEB-TO-APP`.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. aci5d3-svc-stateful-symmetry-pbr-clusters
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-stateful-symmetry-pbr-clusters',
    {
      title: 'Симетрія stateful-інспекції з FW-ALPHA-HA: Active/Standby, Active/Active та нюанси Dual-Context PBR',
      designBrief:
        'Забезпечте двонаправлену stateful-симетрію фаєрвола в ACI PBR для EuroForge FW-ALPHA-HA, порівнявши Active/Standby VIP проти Active/Active симетричного хешування, ризики NAT/фрагментації та петлі у Dual-Context/L3Out PBR.',
      overview:
        'Stateless-брокер пакетів пробачає асиметричні маршрути; stateful NGFW (`FW-ALPHA-HA`) миттєво відкидає `SYN-ACK` та встановлені TCP-сегменти, якщо прямий (`EPG-WEB -> EPG-APP`) і зворотний (`EPG-APP -> EPG-WEB`) трафік потрапляє на різні вузли або оминає фаєрвол в одному напрямку. Досягнення **100% stateful-симетрії** в ACI PBR вимагає узгодження **двонаправленості контракту (`Apply Both Directions` + `Reverse Filter Ports`)**, **симетрії хешування PBR**, **режиму HA фаєрвола (`Active/Standby` проти `Active/Active`)** і **захисту від петель у Service BD**.',
      keyConcepts: [
        {
          term: 'Active/Standby `FW-ALPHA-HA` (єдиний VIP + спільний Virtual MAC)',
          detail: 'Базова схема EuroForge (`10.10.250.10` / `00:50:56:fa:01:10`) використовує HA-пару Active/Standby з **одним** `vnsRedirectDest` в ACI. І прямий, і зворотний трафік завжди потрапляють на один активний вузол (`FW-ALPHA-01`); під час перемикання `FW-ALPHA-02` переймає `10.10.250.10` + `00:50:56:fa:01:10`, надсилає GARP на `ALPHA-BL-105/106` і зберігає сесії через state sync — повністю усуваючи ризик розсинхрону хешування.'
        },
        {
          term: 'Ризики багатовузлового Active/Active PBR-пулу (хеш, фрагменти та NAT)',
          detail: 'Додавання двох незалежних фаєрволів (`Dest-1`, `Dest-2`) у `vnsSvcRedirectPol` покладається на **симетричне хешування (`sip-dip-proto`)**. **Три класичні пастки ламають симетрію**: (1) **SNAT** на фаєрволі змінює IP зворотного потоку, відправляючи його на інший вузол; (2) **IP-фрагментація** позбавляє наступні фрагменти L4-портів, через що 5-tuple хеш падає до L3 і бʼє в інший фаєрвол; (3) **A/A кластери без повної синхронізації стану** скидають сесії під час втрати `Dest-1`.'
        },
        {
          term: 'Двонаправлений контракт і гарантія відсутності петель Service Graph',
          detail: 'У `CON-WEB-TO-APP` увімкнення **`Apply Both Directions`** і **`Reverse Filter Ports`** у `vzSubj` змушує APIC створити **два** правила `redir` у TCAM: `(EPG-WEB -> EPG-APP, dst=8443)` та `(EPG-APP -> EPG-WEB, src=8443)`! При цьому APIC використовує внутрішні сервісні/тіньові `pcTag` (або Two-Arm Consumer/Provider BD), щоб пакети, які вже вийшли з `FW-ALPHA-HA` у `BD-FW-SVC`, отримували `permit` до `EPG-APP` замість зациклення назад у `redir`.'
        },
        {
          term: 'Нюанси Dual-Context / L3Out-to-EPG та ланцюжків сервісів',
          detail: 'При побудові ланцюжка `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`) -> `FW-ALPHA-HA` -> `EPG-WEB` (або `FW` -> `F5 ADC`) безпечніше застосовувати **Two-Arm PBR** або окремі транзитні BD, якщо один із вузлів виконує NAT. Зважайте на апаратні/релізні обмеження: комбінації `L3Out-to-L3Out` PBR (`Transit`) та `vzAny` + PBR мають специфічні обмеження за поколіннями ASIC (`EX`/`FX`+ проти Gen1) і версіями APIC (`4.2+/5.x/6.x`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Доказ симетрії: прямі та зворотні правила PBR TCAM у Leaf ASIC',
          detail:
            'Двонаправлена симетрія в `VRF-PROD` (`CON-WEB-TO-APP` -> `FW-ALPHA-HA`):\n```\nForward:  EPG-WEB (10.101.1.10:51234) --> EPG-APP (10.102.1.10:8443)\n  [Node 111] zoning-rule: sclass(WEB) dclass(APP) dport=8443 => REDIR (10.10.250.10)\n  [FW-ALPHA-HA] Inspects -> routes back -> [Node 115] zoning-rule: sclass(FW-Svc) dclass(APP) => PERMIT\n\nReverse:  EPG-APP (10.102.1.10:8443)  --> EPG-WEB (10.101.1.10:51234)\n  [Node 112] zoning-rule: sclass(APP) dclass(WEB) sport=8443 => REDIR (10.10.250.10)\n  [FW-ALPHA-HA] Matches established session -> routes back -> [Node 115] PERMIT to EPG-WEB!\n```'
        },
        {
          title: 'Значення `Unicast Routing` та `Limit IP Learning` на Service BD',
          detail: 'Для One-Arm PBR (`BD-FW-SVC`) `Unicast Routing` має бути ввімкненим із SVI (`10.10.250.1/24`), щоб ACI відповідав на ARP від `FW-ALPHA-HA` і слав IPSLA-зонди. Натомість у Two-Arm або при proxy-ARP `Limit IP Learning to Subnet` на `BD-FW-SVC` не дає ACI помилково вивчити клієнтські IP `10.101.x.x` на порту фаєрвола (запобігаючи перехопленню IP у `epm`).'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: підтвердьте `Apply Both Directions` + `Reverse Filter Ports` на subject контракту, переконайтеся у відсутності SNAT на `FW-ALPHA-HA` для One-Arm PBR (або оберіть Two-Arm / Routed L3Out) та перевірте `Limit IP Learning to Subnet` на `BD-FW-SVC`. Операційний ризик: відсутність зворотного `redir` (однонаправлений контракт) пропускає `SYN` через `FW-ALPHA-HA`, а `SYN-ACK` напряму в `EPG-WEB` — фаєрвол відкидає всі подальші `ACK` (`tcp-non-syn`), приховано зупиняючи сервіси.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо одразу після додавання другого активного вузла в `vnsSvcRedirectPol` або увімкнення `L3Out` PBR зʼявилися асиметричні дропи, вилучіть другий `vnsRedirectDest` (повернувшись до єдиного Active/Standby VIP `10.10.250.10`) і тримайте готовий знімок `configExportP` для швидкого відновлення `vnsAbsGraph`.'
        }
      ],
      cliTitles: [
        'Перевірка двонаправлених фільтрів контракту, алгоритму хешування та прапорців Service BD на APIC (Simulated evidence)',
        'Перевірка прямих/зворотних Redir Zoning-Rules та бакетів PBR на Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `vzSubj` показує `consMatchT: AtleastOne`, `revFltPorts: yes`; `show zoning-rule` на `Node 111` виводить парні `redir` записи (`WEB->APP dport 8443` і `APP->WEB sport 8443`), а `show service redir bucket` детерміновано спрямовує всі бакети на `10.10.250.10` (`FW-ALPHA-HA`).',
      comparisonTable: {
        title: 'Топології HA та кластеризації FW-ALPHA-HA під керуванням ACI PBR',
        headers: ['Топологія HA фаєрвола', 'Призначення PBR', 'Гарантія симетрії потоків', 'Сумісність із NAT', 'Операційна рекомендація'],
        rows: [
          ['Active/Standby єдиний VIP (10.10.250.10)', '1 Dest (спільний VIP + vMAC)', '100% детермінована (1 активний вузол)', 'Two-Arm OK; уникайте SNAT у One-Arm', 'Базовий стандарт EuroForge'],
          ['Active/Active пул (незалежні FW)', '2+ Dest (хеш sip-dip-proto)', 'Ламається від SNAT, фрагментів, без sync', 'Ламає зворотний хеш One-Arm PBR', 'Лише за синхронізації станів і без NAT'],
          ['Вендорський Spanned EtherChannel кластер', '1 Cluster VIP + vPC Spanned', 'Кластер сам синхронізує стан між вузлами', 'Потребує підтримки кластера вендора', 'Складна; звіряти матрицю APIC/FW'],
          ['Dual-Context / Multi-Pod Local PBR', 'Локальний VIP на Pod (programLocalPodOnly)', 'Асиметрія при vMotion ВМ між Pod', 'Потрібна ізоляція NAT між Pod', 'Лише з привʼязкою ВМ до Pod або state sync']
        ]
      },
      troubleshooting: [
        {
          symptom: 'TCP SYN з EPG-WEB проходить через FW-ALPHA-HA до EPG-APP, але зʼєднання зависає, а FW-ALPHA-HA логує "out-of-state / non-SYN TCP drop"',
          causes: [
            'У subject контракту `vzSubj` вимкнено `Apply Both Directions` або `Reverse Filter Ports`, через що зворотний шлях `EPG-APP -> EPG-WEB` оминає PBR.',
            'У пулі Active/Active PBR `hashingAlgorithm` налаштований як `dest-ip` (`dip`) замість симетричного `sip-dip-proto`, кидаючи прямий потік на `FW-01`, а зворотний на `FW-02`.'
          ],
          resolution: [
            'Перевірте `show zoning-rule` на `Node 111/112`, щоб **обидва** напрямки мали `action: redir` (а не `permit` у зворотному).',
            'Увімкніть `Apply Both Directions` + `Reverse Filter Ports` на `vzSubj` або перевірте `hashingAlgorithm: sip-dip-proto` у `vnsSvcRedirectPol`.'
          ]
        },
        {
          symptom: 'Увімкнення SNAT на FW-ALPHA-HA всередині One-Arm PBR Service Graph миттєво ламає зворотну звʼязність',
          causes: [
            'Коли `FW-ALPHA-HA` транслює `10.101.1.10` в IP пулу NAT (`10.10.250.50`) усередині `BD-FW-SVC`, `EPG-APP` відповідає на `10.10.250.50` замість `10.101.1.10` (`pcTag` `EPG-WEB`), оминаючи зворотне правило PBR `APP->WEB`.',
            'У пулах Active/Active змінений IP також ламає симетрію хешування.'
          ],
          resolution: [
            'Вимкніть SNAT для east-west потоків One-Arm PBR (оригінальні IP зберігаються і спрацьовує зворотне правило `APP->WEB`).',
            'Якщо NAT обовʼязковий (наприклад, перетин партнерських підмереж), перейдіть на **Two-Arm** Service Graph або **Two-VRF Routed `L3Out`**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому One-Arm PBR Service Graph вимагає увімкнення `Apply Both Directions` та `Reverse Filter Ports` у Subject контракту ACI?',
          a: 'B1-B2: Без обох прапорців перенаправляється лише трафік від клієнта до сервера (`EPG-WEB -> EPG-APP`), тоді як відповіді сервера (`EPG-APP -> EPG-WEB`) ідуть напряму через Anycast Gateway ACI, спричиняючи дропи на stateful-фаєрволі. Деталі Senior: `Apply Both Directions` генерує зворотне правило, а `Reverse Filter Ports` міняє місцями порти (`dport=8443` стає `sport=8443`), щоб відповіді `EPG-APP` теж отримували `action: redir` на `10.10.250.10`. Уточнення: Чому після повернення з `FW-ALPHA-HA` у `BD-FW-SVC` leaf не відправляє пакет знову на фаєрвол по колу? Бо APIC призначає окремий внутрішній сервісний `pcTag` для пост-фаєрвольного просування до цільового EPG.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому Source NAT (SNAT) ламає симетрію One-Arm PBR, і що трапляється при IP-фрагментації в Active/Active PBR пулі?',
          a: 'B1-B2: SNAT підміняє source IP так, що зворотний трафік більше не адресується `EPG-WEB` (`pcTag`) і не хешується на той самий фаєрвол, а IP-фрагментація прибирає порти TCP/UDP з наступних фрагментів, змінюючи бакет хешу. Деталі Senior: У One-Arm PBR `EPG-APP` відповідає на `10.101.1.10`, активуючи зворотний `redir` `(APP -> WEB)`; після SNAT на IP пулу FW це правило не спрацьовує. При фрагментації в Active/Active 5-tuple пулі фрагмент 1 має порти L4, а фрагмент 2 — ні, через що другий фрагмент потрапляє на інший фаєрвол. Рішення: уникайте SNAT у One-Arm, використовуйте L3-симетричний хеш (`sip-dip`) або підніміть MTU (`9000` у фабриці). Уточнення: Що чисто вирішує NAT + фаєрвол? Two-Arm Service Graph або Two-VRF Routed `L3Out`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `Limit IP Learning to Subnet` на BD-FW-SVC захищає EuroForge DC-ALPHA при Two-Arm або proxy-ARP розгортанні фаєрвола?',
          a: 'B1-B2: `Limit IP Learning to Subnet` забороняє leaf-комутатору вивчати клієнтські чи зовнішні IP (`10.101.1.10`, `172.16.x.x`) на порту фаєрвола, не даючи `epm` вирішити, що сервер переїхав на leaf фаєрвола. Деталі Senior: Коли `FW-ALPHA-HA` маршрутизує пакет у `BD-FW-SVC` (`10.10.250.0/24`) із вихідним IP клієнта `10.101.1.10` на порту `Node 115`, без `Limit IP Learning to Subnet` `Node 115` вивчить `10.101.1.10` у своєму локальному `epm` і отруїть COOP, перехопивши трафік `EPG-WEB` із `Node 111`. Уточнення: Чи ввімкнено `Limit IP Learning to Subnet` типово на нових BD в APIC `6.0(x)`? Так, але імпортовані старі BD завжди потрібно перевіряти.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектор пропонує єдиний контракт `vzAny` із PBR Service Graph у VRF-PROD, щоб «кожний EPG автоматично йшов через FW-ALPHA-HA». Які ризики та обмеження ви назвете на ревʼю?',
          a: 'B1-B2: Привʼязка PBR до `vzAny` заганяє у фаєрвол навіть трафік сховищ, бекапів та БД, перевантажує `FW-ALPHA-HA` і натикається на жорсткі обмеження ASIC/релізів щодо `vzAny` + `L3Out` + PBR. Деталі Senior: По-перше, багатогігабітний трафік реплікації `CON-APP-TO-DB` і бекапів покладе CPU й інтерфейси `FW-ALPHA-HA`. По-друге, `vzAny` + PBR у `VRF-PROD` складно взаємодіє з `L3OUT-WAN-BGP` (`0.0.0.0/0`), `BD-SHARED-DNS-AD` та самим `BD-FW-SVC` (потрібні явні винятки, щоб фаєрвол не зациклив власний DNS/HA!). По-третє, перевірте матрицю APIC `6.0(x)` щодо `vzAny` + PBR + `L3Out`. Найкраща практика: привʼязуйте PBR вибірково до цільових контрактів (`CON-WEB-TO-APP`, `CON-WAN-TO-WEB`), а не глобально до `vzAny`. Уточнення: Як обійти інспекцію для вибраних потоків, якщо `vzAny` усе ж використовується? Пріоритетнішими фільтрами `permit` або окремими VRF.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит двонаправленої симетрії PBR та запобігання петлям One-Arm Firewall',
        objectives: [
          'Перевірити парні прямі та зворотні `redir` записи `zoning-rule` для `CON-WEB-TO-APP` у `VRF-PROD`.',
          'Перевірити прапорці `Limit IP Learning to Subnet` і `Unicast Routing` на `BD-FW-SVC`.'
        ],
        steps: [
          'Запитайте `vzSubj` у `CON-WEB-TO-APP` через `moquery`, підтвердивши `revFltPorts: yes` та `Apply Both Directions`.',
          'Виконайте `show zoning-rule scope 2818049` на `Node 111`, щоб упевнитися, що і `(WEB -> APP)`, і `(APP -> WEB)` мають дію `redir`.',
          'Переконайтеся, що `BD-FW-SVC` (`10.10.250.1/24`) має `limitIpLearnToSubnet: yes`, щоб зовнішні IP не вивчалися на портах фаєрвола на `Node 115`.'
        ]
      }
    },
    {
      title: 'Symetria inspekcji stanowej z FW-ALPHA-HA: Active/Standby, Active/Active i pułapki Dual-Context PBR',
      designBrief:
        'Zagwarantuj dwukierunkową symetrię stanowej zapory w ACI PBR dla EuroForge FW-ALPHA-HA, porównując Active/Standby VIP vs Active/Active symetryczne hashowanie, zagrożenia NAT/fragmentacji oraz pętle Dual-Context/L3Out PBR.',
      overview:
        'Bezstanowy broker pakietów wybacza trasy asymetryczne; stanowy NGFW (`FW-ALPHA-HA`) natychmiast odrzuca `SYN-ACK` i segmenty istniejących sesji TCP, gdy ruch tam (`EPG-WEB -> EPG-APP`) i z powrotem (`EPG-APP -> EPG-WEB`) trafia do różnych węzłów lub omija zaporę w jednym kierunku. Osiągnięcie **100% symetrii stanowej** w ACI PBR wymaga zgrania **dwukierunkowości kontraktu (`Apply Both Directions` + `Reverse Filter Ports`)**, **symetrii hashowania PBR**, **trybu HA zapory (`Active/Standby` vs `Active/Active`)** oraz **bezpętlowego projektu Service BD**.',
      keyConcepts: [
        {
          term: 'Active/Standby `FW-ALPHA-HA` (pojedynczy VIP + współdzielony Virtual MAC)',
          detail: 'Podstawowy model EuroForge (`10.10.250.10` / `00:50:56:fa:01:10`) używa pary HA Active/Standby prezentującej **jeden** `vnsRedirectDest` do ACI. Ruch w przód i powrotny zawsze trafia na ten sam aktywny węzeł (`FW-ALPHA-01`); przy przełączeniu `FW-ALPHA-02` przejmuje `10.10.250.10` + `00:50:56:fa:01:10`, wysyła GARP do `ALPHA-BL-105/106` i zachowuje sesje przez state sync — całkowicie eliminując asymetrię hashowania.'
        },
        {
          term: 'Pułapki wielowęzłowej puli Active/Active PBR (hash, fragmenty i NAT)',
          detail: 'Umieszczenie dwóch niezależnych zapór (`Dest-1`, `Dest-2`) w `vnsSvcRedirectPol` polega na **symetrycznym hashowaniu (`sip-dip-proto`)**. **Trzy klasyczne pułapki łamią symetrię**: (1) **SNAT** na zaporze zmienia IP powrotu, kierując go do złej zapory; (2) **Fragmentacja IP** pozbawia kolejne fragmenty portów L4, spychając 5-tuple hash do L3 i kierując fragment na inny węzeł; (3) **Klastry A/A bez pełnej synchronizacji stanu** zrywają sesje przy awarii `Dest-1`.'
        },
        {
          term: 'Dwukierunkowy kontrakt i bezpętlowa semantyka Service Graph',
          detail: 'W `CON-WEB-TO-APP` włączenie **`Apply Both Directions`** i **`Reverse Filter Ports`** w `vzSubj` sprawia, że APIC programuje **dwie** reguły `redir` w TCAM: `(EPG-WEB -> EPG-APP, dst=8443)` i `(EPG-APP -> EPG-WEB, src=8443)`! APIC używa wewnętrznych reguł serwisowego `pcTag` (lub Two-Arm Consumer/Provider BD), aby pakiety wracające z `FW-ALPHA-HA` do `BD-FW-SVC` otrzymały `permit` do `EPG-APP` zamiast wpadać w nieskończoną pętlę `redir`.'
        },
        {
          term: 'Zastrzeżenia Dual-Context / L3Out-to-EPG i łańcuchowania usług',
          detail: 'Przy łańcuchowaniu `EXTEPG-CORP-WAN` (`L3OUT-WAN-BGP`) -> `FW-ALPHA-HA` -> `EPG-WEB` (lub `FW` -> `F5 ADC`) bezpieczniejszy jest **Two-Arm PBR** lub osobne BD tranzytowe, gdy któryś węzeł wykonuje NAT. Pilnuj ograniczeń sprzętowych i wydaniowych: kombinacje `L3Out-to-L3Out` PBR (`Transit`) oraz `vzAny` + PBR mają ścisłe limity w zależności od ASIC (`EX`/`FX`+ vs Gen1) i wydania APIC (`4.2+/5.x/6.x`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Dowód symetrii: reguły PBR TCAM w przód i wstecz na ASIC przełącznika Leaf',
          detail:
            'Dwukierunkowa symetria w `VRF-PROD` (`CON-WEB-TO-APP` -> `FW-ALPHA-HA`):\n```\nForward:  EPG-WEB (10.101.1.10:51234) --> EPG-APP (10.102.1.10:8443)\n  [Node 111] zoning-rule: sclass(WEB) dclass(APP) dport=8443 => REDIR (10.10.250.10)\n  [FW-ALPHA-HA] Inspects -> routes back -> [Node 115] zoning-rule: sclass(FW-Svc) dclass(APP) => PERMIT\n\nReverse:  EPG-APP (10.102.1.10:8443)  --> EPG-WEB (10.101.1.10:51234)\n  [Node 112] zoning-rule: sclass(APP) dclass(WEB) sport=8443 => REDIR (10.10.250.10)\n  [FW-ALPHA-HA] Matches established session -> routes back -> [Node 115] PERMIT to EPG-WEB!\n```'
        },
        {
          title: 'Rola `Unicast Routing` i `Limit IP Learning` na Service BD',
          detail: 'Dla One-Arm PBR (`BD-FW-SVC`) `Unicast Routing` musi być włączony z SVI (`10.10.250.1/24`), aby ACI odpowiadał na ARP z `FW-ALPHA-HA` i wysyłał sondy IPSLA. Natomiast w Two-Arm lub przy proxy-ARP flaga `Limit IP Learning to Subnet` na `BD-FW-SVC` blokuje błędne uczenie adresów klientów `10.101.x.x` na porcie zapory (chroniąc `epm` przed przejęciem IP).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: potwierdź `Apply Both Directions` + `Reverse Filter Ports` na subiekcie kontraktu, upewnij się, że `FW-ALPHA-HA` nie wykonuje SNAT w One-Arm PBR (lub przejdź na Two-Arm / Routed L3Out), i weryfikuj `Limit IP Learning to Subnet` na `BD-FW-SVC`. Ryzyko operacyjne: brak odwrotnej reguły `redir` (kontrakt jednokierunkowy) kieruje `SYN` przez `FW-ALPHA-HA`, a `SYN-ACK` wprost do `EPG-WEB` — co skutkuje zrzucaniem kolejnych `ACK` (`tcp-non-syn`) na zaporze.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli zaraz po dodaniu drugiego aktywnego węzła w `vnsSvcRedirectPol` lub włączeniu `L3Out` PBR pojawią się zrzuty asymetryczne, usuń drugi `vnsRedirectDest` (wracając do pojedynczego VIP Active/Standby `10.10.250.10`), utrzymując w gotowości migawkę `configExportP` do odtworzenia `vnsAbsGraph`.'
        }
      ],
      cliTitles: [
        'Weryfikacja dwukierunkowych filtrów kontraktu, algorytmu hashowania i flag Service BD na APIC (Simulated evidence)',
        'Inspekcja reguł Redir Zoning-Rule w przód/wstecz oraz koszyków PBR na Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `vzSubj` wykazuje `consMatchT: AtleastOne`, `revFltPorts: yes`; `show zoning-rule` na `Node 111` wypisuje sparowane reguły `redir` (`WEB->APP dport 8443` i `APP->WEB sport 8443`), a `show service redir bucket` kieruje wszystkie koszyki deterministycznie na `10.10.250.10` (`FW-ALPHA-HA`).',
      comparisonTable: {
        title: 'Topologie HA i klastrowania FW-ALPHA-HA z ACI PBR',
        headers: ['Topologia HA zapory', 'Cele PBR', 'Gwarancja symetrii przepływów', 'Zgodność z NAT', 'Rekomendacja operacyjna'],
        rows: [
          ['Active/Standby pojedynczy VIP (10.10.250.10)', '1 Dest (wspólny VIP + vMAC)', '100% deterministyczna (1 aktywny węzeł)', 'Two-Arm OK; unikaj SNAT w One-Arm', 'Domyślny standard EuroForge'],
          ['Pula Active/Active (niezależne FW)', '2+ Dest (hash sip-dip-proto)', 'Łamie się przez SNAT, fragmenty, brak sync', 'Psuje powrotny hash One-Arm PBR', 'Tylko przy state-sync i bez NAT'],
          ['Klaster Spanned EtherChannel dostawcy', '1 Cluster VIP + vPC Spanned', 'Klaster synchronizuje stan między węzłami', 'Wymaga wsparcia klastra dostawcy', 'Złożony; sprawdź macierz APIC/FW'],
          ['Dual-Context / Multi-Pod Local PBR', 'Lokalny VIP per Pod (programLocalPodOnly)', 'Asymetria po vMotion między Podami', 'Wymaga izolacji NAT między Podami', 'Tylko dla VM przypiętych do Pod lub sync']
        ]
      },
      troubleshooting: [
        {
          symptom: 'TCP SYN z EPG-WEB przechodzi przez FW-ALPHA-HA do EPG-APP, lecz połączenie wisi i FW-ALPHA-HA loguje "out-of-state / non-SYN TCP drop"',
          causes: [
            'W subiekcie kontraktu `vzSubj` wyłączono `Apply Both Directions` lub `Reverse Filter Ports`, więc ruch powrotny `EPG-APP -> EPG-WEB` omija PBR.',
            'W puli Active/Active PBR ustawiono `hashingAlgorithm` na `dest-ip` (`dip`) zamiast symetrycznego `sip-dip-proto`, wysyłając ruch w przód na `FW-01`, a powrotny na `FW-02`.'
          ],
          resolution: [
            'Sprawdź `show zoning-rule` na `Node 111/112`, upewniając się, że **oba** kierunki mają `action: redir` (a nie `permit` wstecz).',
            'Włącz `Apply Both Directions` + `Reverse Filter Ports` na `vzSubj` lub ustaw `hashingAlgorithm: sip-dip-proto` w `vnsSvcRedirectPol`.'
          ]
        },
        {
          symptom: 'Włączenie SNAT na FW-ALPHA-HA wewnątrz One-Arm PBR Service Graph natychmiast zrywa łączność powrotną',
          causes: [
            'Gdy `FW-ALPHA-HA` tłumaczy `10.101.1.10` na IP puli NAT (`10.10.250.50`) wewnątrz `BD-FW-SVC`, `EPG-APP` odpowiada na `10.10.250.50` zamiast `10.101.1.10` (`pcTag` `EPG-WEB`), omijając odwrotną regułę PBR `APP->WEB`.',
            'W pulach Active/Active zmienione IP zaburza również hash PBR.'
          ],
          resolution: [
            'Wyłącz SNAT dla przepływów east-west w One-Arm PBR (oryginalne IP pozostają i trafiają w odwrotną regułę `APP->WEB`).',
            'Jeśli NAT jest konieczny (np. pokrywające się podsieci partnerów), przenieś zaporę do **Two-Arm** Service Graph lub **Two-VRF Routed `L3Out`**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego One-Arm PBR Service Graph wymaga ustawienia `Apply Both Directions` i `Reverse Filter Ports` na subiekcie kontraktu ACI?',
          a: 'B1-B2: Bez obu flag przekierowywany jest wyłącznie ruch od klienta do serwera (`EPG-WEB -> EPG-APP`), podczas gdy odpowiedzi serwera (`EPG-APP -> EPG-WEB`) wracają bezpośrednio przez Anycast Gateway ACI, wywołując zrzuty na stanowej zaporze. Szczegóły Senior: `Apply Both Directions` tworzy regułę powrotną, a `Reverse Filter Ports` odwraca porty (`dport=8443` staje się `sport=8443`), by odpowiedzi `EPG-APP` również dostawały `action: redir` na `10.10.250.10`. Dopytanie: Dlaczego po powrocie pakietu z `FW-ALPHA-HA` do `BD-FW-SVC` leaf nie zapętla go z powrotem na zaporę? Ponieważ APIC przydziela osobny wewnętrzny serwisowy `pcTag` dla ruchu wychodzącego z zapory ku docelowemu EPG.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego Source NAT (SNAT) psuje symetrię One-Arm PBR i co dzieje się przy fragmentacji IP w puli Active/Active PBR?',
          a: 'B1-B2: SNAT zmienia źródłowy IP tak, że ruch powrotny nie adresuje już `EPG-WEB` (`pcTag`) ani nie hashuje się do tej samej zapory, natomiast fragmentacja IP pozbawia kolejne fragmenty portów TCP/UDP, zmieniając koszyk hashowania. Szczegóły Senior: W One-Arm PBR `EPG-APP` odpowiada na `10.101.1.10`, wyzwalając odwrotny `redir` `(APP -> WEB)`; po SNAT na pulę FW reguła ta nie pasuje. Przy fragmentacji w puli Active/Active 5-tuple fragment 1 ma porty L4, a fragment 2 ich nie ma — kierując drugi fragment do złej zapory. Rozwiązanie: brak SNAT w One-Arm, symetryczny hash L3 (`sip-dip`) lub podniesienie MTU (`9000` w fabryce). Dopytanie: Co czysto obsługuje NAT + zaporę? Two-Arm Service Graph lub Two-VRF Routed `L3Out`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak `Limit IP Learning to Subnet` na BD-FW-SVC chroni EuroForge DC-ALPHA przy wdrożeniach zapory Two-Arm lub proxy-ARP?',
          a: 'B1-B2: `Limit IP Learning to Subnet` blokuje uczenie adresów IP klientów lub zewnętrznych (`10.101.1.10`, `172.16.x.x`) na porcie zapory, zapobiegając błędnemu uznaniu przez `epm`, że serwer przeniósł się na leaf zapory. Szczegóły Senior: Gdy `FW-ALPHA-HA` kieruje ruch z powrotem do `BD-FW-SVC` (`10.10.250.0/24`) ze źródłowym IP klienta `10.101.1.10` na porcie `Node 115`, bez `Limit IP Learning to Subnet` `Node 115` zapisałby `10.101.1.10` w swoim lokalnym `epm` i zatruł COOP, przechwytując ruch `EPG-WEB` z `Node 111`. Dopytanie: Czy `Limit IP Learning to Subnet` jest domyślnie włączone w nowych BD w APIC `6.0(x)`? Tak, ale stare importowane BD trzeba zawsze sprawdzić.',
          difficulty: 'Senior'
        },
        {
          q: 'Architekt proponuje jeden kontrakt `vzAny` z PBR Service Graph w VRF-PROD, aby „każdy EPG był automatycznie inspekcjonowany przez FW-ALPHA-HA”. Jakie ryzyka i ograniczenia zgłosisz na przeglądzie?',
          a: 'B1-B2: Przypięcie PBR do `vzAny` przepycha przez zaporę także ruch pamięci masowej, backupów i baz danych, grozi wysyceniem `FW-ALPHA-HA` i wpada w ścisłe ograniczenia ASIC/wydań dla `vzAny` + `L3Out` + PBR. Szczegóły Senior: Po pierwsze, wielogigabitowy ruch replikacji `CON-APP-TO-DB` i backupów przeciąży CPU oraz interfejsy `FW-ALPHA-HA`. Po drugie, `vzAny` + PBR w `VRF-PROD` ma delikatne interakcje z `L3OUT-WAN-BGP` (`0.0.0.0/0`), `BD-SHARED-DNS-AD` oraz samym `BD-FW-SVC` (wymaga jawnych wykluczeń, by zapora nie zapętliła własnego DNS/HA!). Po trzecie, sprawdź macierz wydania APIC `6.0(x)` dla `vzAny` + PBR + `L3Out`. Dobra praktyka: stosuj PBR selektywnie na wybranych kontraktach (`CON-WEB-TO-APP`, `CON-WAN-TO-WEB`), nie na globalnym `vzAny`. Dopytanie: Jak ominąć inspekcję dla wybranych przepływów, jeśli `vzAny` jest użyte? Wyższym priorytetem filtrów `permit` lub osobnym VRF.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt dwukierunkowej symetrii PBR i zapobieganie pętlom One-Arm Firewall',
        objectives: [
          'Zweryfikować sparowane reguły `redir` w przód i wstecz w `zoning-rule` dla `CON-WEB-TO-APP` w `VRF-PROD`.',
          'Sprawdzić flagi `Limit IP Learning to Subnet` oraz `Unicast Routing` na `BD-FW-SVC`.'
        ],
        steps: [
          'Odpytaj `vzSubj` w `CON-WEB-TO-APP` przez `moquery`, potwierdzając `revFltPorts: yes` i `Apply Both Directions`.',
          'Wykonaj `show zoning-rule scope 2818049` na `Node 111`, upewniając się, że zarówno `(WEB -> APP)`, jak i `(APP -> WEB)` używają `redir`.',
          'Zweryfikuj, że `BD-FW-SVC` (`10.10.250.1/24`) ma `limitIpLearnToSubnet: yes`, aby zewnętrzne IP nie uczyły się na portach zapory na `Node 115`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. aci5d3-svc-f5-adc-load-balancer-integration
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-f5-adc-load-balancer-integration',
    {
      title: 'Інтеграція балансувальника (F5 BIG-IP): Two-Arm, One-Arm SNAT, DSR та PBR Service Graph',
      designBrief:
        'Спроєктуйте інтеграцію F5 BIG-IP ADC у EuroForge DC-ALPHA у варіантах Two-Arm Inline, One-Arm SNAT, Direct Server Return (DSR) та One-Arm PBR Service Graph з урахуванням BGP RHI та пасток навчання Endpoint у ACI.',
      overview:
        'Інтеграція Application Delivery Controller (**F5 BIG-IP**) у Cisco ACI принципово відрізняється від прозорого фаєрвола, оскільки ADC термінує клієнтські TCP/TLS-сесії на **Virtual IP (VIP)** і відкриває бекенд-зʼєднання до **Pool Members (`EPG-WEB` / `EPG-APP`)**. Вибір між **Two-Arm Inline**, **One-Arm із SNAT**, **Direct Server Return (DSR / nPath)** і **One-Arm PBR Service Graph** спирається на три обмеження: збереження source IP клієнта, запобігання обходу ADC через **Distributed Anycast Gateway** та захист від колізій **ACI Rogue Endpoint (`epm`)**.',
      keyConcepts: [
        {
          term: 'Two-Arm Inline проти One-Arm із SNAT (AutoMap / SNAT Pool)',
          detail: 'У **Two-Arm Inline** F5 стоїть між зовнішнім BD (`BD-ADC-EXT`) і внутрішнім BD (`BD-WEB-101`), виступаючи шлюзом серверів за замовчуванням і зберігаючи IP клієнта без SNAT — ціною втрати Anycast Gateway (`10.101.1.1`). У **One-Arm SNAT** F5 знаходиться в єдиному сервісному BD (`BD-ADC-SVC` `10.10.251.0/24`), анонсує VIP через **BGP Route Health Injection (RHI)** на `L3Out` і виконує SNAT, щоб `EPG-WEB` відповідав на F5, а не напряму клієнту через `10.101.1.1`.'
        },
        {
          term: 'One-Arm PBR без SNAT (вставка через Service Graph)',
          detail: 'Щоб зберегти справжній IP клієнта **і залишити** Anycast Gateway `10.101.1.1` на серверах `EPG-WEB`, **ACI One-Arm PBR** перехоплює зворотний трафік із `EPG-WEB` (`port 8443/443`) до клієнтів і перенаправляє його назад на F5 (`vnsSvcRedirectPol`). **Застереження**: вимагає ретельної симетрії контрактів і маршрутизації VIP.'
        },
        {
          term: 'Direct Server Return (DSR / nPath) і пастка навчання Endpoint в ACI',
          detail: 'У **DSR** F5 передає запити на L2 до серверів `EPG-WEB`, які тримають VIP `10.100.1.10/32` на loopback (`lo0`) і відповідають клієнту **напряму** через `10.101.1.1`. **Критична пастка ACI**: і F5, і кілька серверів надсилають пакети з `SrcIP = 10.100.1.10`, що викликає флапи **IP move / Duplicate IP / Rogue Endpoint** в `epm`, якщо на `BD-WEB-101` не вимкнено **IP Data-Plane Learning** (`ipDpLearn: disabled`)!'
        },
        {
          term: 'BGP Route Health Injection (RHI) та Anycast ADC VIP',
          detail: 'Замість розтягування L2 Bridge Domain для VIP сучасні проєкти F5-in-ACI інжектують активні `/32` VIP (`10.100.1.10/32`) у `VRF-PROD` через **eBGP/iBGP (`L3OUT-ADC-BGP`)** із `BFD`. У разі падіння пулу F5 миттєво відкликає `/32` через BGP RHI, переводячи трафік на резервний вузол або в DC-BETA (`Pod 2`).'
        }
      ],
      architectureDetails: [
        {
          title: 'One-Arm SNAT + BGP RHI проти One-Arm PBR (зі збереженням IP клієнта)',
          detail:
            'Топології F5 BIG-IP у EuroForge `DC-ALPHA` (`VRF-PROD`):\n```\nONE-ARM SNAT + BGP RHI (Simplest)             ONE-ARM PBR (No SNAT, Client IP Intact)\n[Client] -> [F5 VIP 10.100.1.10/32 (RHI)]      [Client] -> [F5 VIP 10.100.1.10]\n   | (SNAT SrcIP -> 10.10.251.50)                 | (Orig Client SrcIP Preserved)\n[EPG-WEB 10.101.1.10] (GW=10.101.1.1)          [EPG-WEB 10.101.1.10] (GW=10.101.1.1)\n   | Replies to 10.10.251.50 -> F5!               | Replies to Client -> Leaf PBR REDIR -> F5!\n* Use X-Forwarded-For for logs                 * Zero server GW change; zero SNAT\n```'
        },
        {
          title: 'Застереження щодо DSR Data-Plane Learning на leaf CloudScale',
          detail: 'У Cisco ACI leaf ASIC за замовчуванням виконують **IP Data-Plane Learning** на вхідних пакетах. У DSR, коли `Server-1` (`Node 111`) і `Server-2` (`Node 112`) шлють відповіді з `SrcIP = 10.100.1.10` (`lo0`), `epm` бачить стрибки `10.100.1.10` між `Node 111`, `Node 112` і F5. Вирішення: вимкнути `ipDpLearn` на цьому BD (залишивши лише ARP/GARP) І налаштувати на серверах `arp_ignore=1`, `arp_announce=2` — або обрати One-Arm SNAT + `X-Forwarded-For`.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: зʼясуйте, чи дійсно застосунок потребує L3 IP клієнта (non-HTTP `TCP`) чи достатньо `X-Forwarded-For` (`HTTP/HTTPS`); перевірте `Limit IP Learning to Subnet` на `BD-ADC-SVC` і фільтри `route-map` у `L3OUT-ADC-BGP` для `/32` VIP. Операційний ризик: запуск DSR на стандартному ACI Bridge Domain з увімкненим `ipDpLearn` призведе до масових стрибків IP і блокування VIP механізмом Rogue Endpoint!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: якщо зворотне перенаправлення One-Arm PBR втрачає відповіді серверів `EPG-WEB`, тимчасово ввімкніть **SNAT AutoMap** на Virtual Server F5 (симетричне повернення через `VRF-PROD` на Self-IP F5) і відвʼяжіть `vzRsSubjGraphAtt` від контракту — сервіс відновиться менш ніж за 30 секунд із збереженням `X-Forwarded-For`.'
        }
      ],
      cliTitles: [
        'Перевірка прапорців навчання BD для F5 та L3Out BGP RHI на APIC (Simulated evidence)',
        'Перевірка /32 BGP RHI анонсу VIP F5 та лічильників Rogue Endpoint на Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip bgp 10.100.1.10/32` на `Node 115` підтверджує активний анонс `/32` VIP через `L3OUT-ADC-BGP`, `fvBD` показує `limitIpLearnToSubnet: yes`, а `show system internal epm counters` фіксує нуль дропів Rogue Endpoint.',
      comparisonTable: {
        title: 'Топології інтеграції F5 BIG-IP у Cisco ACI',
        headers: ['Модель інтеграції', 'Зберігає IP клієнта?', 'Лишає ACI Anycast GW?', 'Потрібен PBR?', 'Ключове застереження ACI / експлуатації'],
        rows: [
          ['One-Arm SNAT + BGP RHI', 'Ні (XFF / PROXY header)', 'Так (10.101.1.1 на leaf)', 'Ні', 'Найпростіша, найшвидша, без PBR TCAM'],
          ['Two-Arm Inline (F5 як GW)', 'Так (нативно)', 'Ні (F5 є шлюзом серверів)', 'Ні', 'Вимикає Anycast GW; east-west іде через F5'],
          ['One-Arm PBR Service Graph', 'Так (нативно)', 'Так (10.101.1.1 на leaf)', 'Так', 'Потребує точних контрактів повернення і VIP'],
          ['Direct Server Return (DSR)', 'Так (нативно)', 'Так (вихід через leaf GW)', 'Ні', 'Викликає IP moves/Rogue EP без ipDpLearn=off']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти підключаються до VIP F5 10.100.1.10 без SNAT, SYN доходить до EPG-WEB, але TCP-зʼєднання зависає',
          causes: [
            '`EPG-WEB` (`10.101.1.10`) має Anycast Gateway `10.101.1.1` і відповідає `SYN-ACK` напряму клієнту в обхід F5 (`triangular routing`).',
            'У схемі One-Arm PBR відсутнє зворотне правило `redir` (`EPG-WEB -> Client`).'
          ],
          resolution: [
            'Перевірте налаштування SNAT AutoMap/Pool на F5; якщо PBR не планувався, увімкніть SNAT + `X-Forwarded-For`.',
            'За використання One-Arm PBR виконайте `show zoning-rule` на `Node 111` та перевірте зворотні `redir` правила на F5.'
          ]
        },
        {
          symptom: 'У режимі DSR VIP 10.100.1.10 періодично перериває сесії, а APIC фіксує помилки Rogue Endpoint / IP Move',
          causes: [
            'На `BD-WEB-101` увімкнено `ipDpLearn` (IP Data-Plane Learning), через що leaf перенавчаються IP `10.100.1.10` на портах різних серверів під час вихідних відповідей з `lo0`.',
            'Сервери Linux/Windows відповідають на ARP-запити для `lo0` VIP (не налаштовано `arp_ignore`).'
          ],
          resolution: [
            'Задайте `arp_ignore=1` і `arp_announce=2` на бекенд-серверах, щоб вони не відповідали на ARP для `10.100.1.10`.',
            'Вимкніть IP Data-Plane Learning (`ipDpLearn: disabled`) на DSR Bridge Domain — або перейдіть на **One-Arm SNAT + BGP RHI**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому One-Arm SNAT із BGP RHI є найпоширенішим шаблоном інтеграції F5 BIG-IP у Cisco ACI?',
          a: 'B1-B2: One-Arm SNAT усуває асиметричне повернення без зміни шлюзів серверів із Distributed Anycast Gateway ACI, а BGP RHI динамічно анонсує `/32` VIP без складності Service Graph PBR. Деталі Senior: Збереження `10.101.1.1/24` на `Node 111..114` забезпечує маршрутизацію east-west (`CON-APP-TO-DB`) на швидкості лінії без вузького місця на F5. Заголовки `X-Forwarded-For` (HTTP) або `PROXY` (TCP) передають IP клієнта бекенду без ризиків DSR чи PBR TCAM. Уточнення: Коли справді потрібен One-Arm PBR замість SNAT? Для застарілих non-HTTP протоколів, що не читають `X-Forwarded-For`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Поясніть, чому Direct Server Return (DSR) конфліктує з типовим механізмом Endpoint Learning в ACI і як це вирішити.',
          a: 'B1-B2: У DSR бекенд-сервери відправляють відповіді з адресою джерела спільного VIP на loopback (`10.100.1.10`), через що IP Data-Plane Learning в ACI фіксує миттєві стрибки цього IP між портами серверів і активує карантин Rogue Endpoint. Деталі Senior: Leaf-комутатори CloudScale вивчають вихідні IP з data-plane пакетів (`ipDpLearn: enabled`), а не лише з ARP. Навіть коли сервери придушують ARP (`arp_ignore=1`), вихідний TCP-трафік із `lo0` на `Node 111` і `Node 112` викликає події `epMove` (`F2761`/`F2762`). Рішення: вимкнути `ipDpLearn` на цьому BD (залишивши ARP-навчання) та налаштувати `arp_ignore=1`/`arp_announce=2`, або відмовитися від DSR. Уточнення: Чи впливає вимкнення `ipDpLearn` на мовчазні хости? Лише якщо хост узагалі не шле ARP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Якщо розгорнути F5 BIG-IP у режимі Two-Arm Inline (External BD + Internal BD), як це вплине на east-west мікросегментацію ACI та Anycast Gateway?',
          a: 'B1-B2: Відмова від Anycast Gateway на користь F5 як шлюзу `BD-WEB-101` змушує весь міжпідмережевий трафік серверів іти гаком через F5 замість маршрутизації на швидкості leaf. Деталі Senior: Якщо `EPG-WEB` використовує внутрішній Self-IP F5 (`10.101.1.254`) як шлюз за замовчуванням замість `10.101.1.1`, кожен потік `EPG-WEB -> EPG-APP` або `CON-SHARED-DNS-AD` виходить із фабрики на F5 і повертається назад, створюючи затримки, обмежуючи пропускну здатність і ускладнюючи контракти ACI. Уточнення: Як зберегти клієнтський IP у Two-Arm без втрати маршрутизації ACI? Маршрутами на хостах лише під певні VIP або схемою One-Arm PBR.',
          difficulty: 'Senior'
        },
        {
          q: 'Як інтегрувати F5 BIG-IP між DC-ALPHA (Pod 1) та DC-BETA (Pod 2), щоб відмова пулу в DC-ALPHA чисто перемикала VIP без застарілих кінцевих точок ACI?',
          a: 'B1-B2: Інжектуйте `/32` VIP кожного Pod через локальний BGP RHI (`L3OUT-ADC-BGP`) із різними MED/AS-prepend або DNS GSLB замість розтягування L2 active/active кластера F5 між Pod. Деталі Senior: Через BGP RHI (`10.100.1.10/32`) на `L3OUT-ADC-BGP` у `Pod 1` (пріоритетний `LocalPref`/MED) і `Pod 2` (резервний) монітори F5 миттєво знімають `/32` префікс при падінні пулу `EPG-WEB` у `DC-ALPHA`, а Border Leaf перебудовують MP-BGP через Multi-Pod IPN за долі секунди. Розтягування одного MAC VIP на L2 між Pod провокує паразитні петлі SNAT/Self-IP через IPN. Уточнення: А якщо використовується GSLB? Виділіть кожному сайту окремий VIP (`10.100.1.10` проти `10.100.2.10`) під керуванням F5 DNS/GTM.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка F5 BIG-IP One-Arm SNAT + BGP RHI проти One-Arm PBR',
        objectives: [
          'Перевірити анонс `/32` VIP (`10.100.1.10/32`) через BGP RHI у `VRF-PROD` на `L3OUT-ADC-BGP`.',
          'Перевірити параметри `limitIpLearnToSubnet` та `ipDpLearn` на `BD-WEB-101` у контексті ризиків DSR/PBR.'
        ],
        steps: [
          'Запитайте `L3OUT-ADC-BGP` і `BD-WEB-101` на `APIC-ALPHA-01`, підтвердивши `limitIpLearnToSubnet: yes`.',
          'Виконайте `show ip bgp 10.100.1.10/32 vrf TEN-PRODUCTION:VRF-PROD` на `Node 115` для перевірки інʼєкції VIP.',
          'Порівняйте вимоги до контрактів для One-Arm SNAT (прямий `permit`) та One-Arm PBR (`redir` на зворотному шляху).'
        ]
      }
    },
    {
      title: 'Integracja Load Balancera (F5 BIG-IP): Two-Arm vs One-Arm SNAT vs DSR vs PBR Service Graph',
      designBrief:
        'Zaprojektuj integrację F5 BIG-IP ADC w EuroForge DC-ALPHA w trybach Two-Arm Inline, One-Arm SNAT, Direct Server Return (DSR) i One-Arm PBR Service Graph, uwzględniając BGP RHI oraz pułapki uczenia Endpoint w ACI.',
      overview:
        'Integracja Application Delivery Controllera (**F5 BIG-IP**) z Cisco ACI różni się fundamentalnie od przezroczystej zapory, ponieważ ADC terminuje sesje TCP/TLS klientów na **Virtual IP (VIP)** i otwiera połączenia backendowe do **Pool Members (`EPG-WEB` / `EPG-APP`)**. Wybór między **Two-Arm Inline**, **One-Arm z SNAT**, **Direct Server Return (DSR / nPath)** i **One-Arm PBR Service Graph** zależy od trzech ograniczeń: zachowania źródłowego IP klienta, uniknięcia obejścia ADC przez **Distributed Anycast Gateway** oraz uniknięcia kolizji **ACI Rogue Endpoint (`epm`)**.',
      keyConcepts: [
        {
          term: 'Two-Arm Inline vs One-Arm z SNAT (AutoMap / SNAT Pool)',
          detail: 'W **Two-Arm Inline** F5 stoi między zewnętrznym BD (`BD-ADC-EXT`) a wewnętrznym BD (`BD-WEB-101`) jako domyślna brama serwerów, zachowując IP klienta bez SNAT — kosztem rezygnacji z Anycast Gateway (`10.101.1.1`). W **One-Arm SNAT** F5 siedzi w jednym Service BD (`BD-ADC-SVC` `10.10.251.0/24`), rozgłasza VIP przez **BGP Route Health Injection (RHI)** po `L3Out` i wykonuje SNAT, aby `EPG-WEB` odpowiadał do F5 zamiast bezpośrednio do klienta przez `10.101.1.1`.'
        },
        {
          term: 'One-Arm PBR bez SNAT (insercja przez Service Graph)',
          detail: 'Aby zachować oryginalny IP klienta **przy utrzymaniu** Anycast Gateway `10.101.1.1` na serwerach `EPG-WEB`, **ACI One-Arm PBR** przechwytuje ruch powrotny z `EPG-WEB` (`port 8443/443`) do klientów i kieruje go z powrotem na F5 (`vnsSvcRedirectPol`). **Zastrzeżenie**: wymaga precyzyjnej symetrii kontraktów oraz routingu VIP.'
        },
        {
          term: 'Direct Server Return (DSR / nPath) i pułapka uczenia Endpoint w ACI',
          detail: 'W **DSR** F5 przesyła żądania w L2 do serwerów `EPG-WEB` mających VIP `10.100.1.10/32` na loopbacku (`lo0`), które odpowiadają klientowi **bezpośrednio** przez `10.101.1.1`. **Krytyczna pułapka ACI**: zarówno F5, jak i wiele serwerów nadaje z `SrcIP = 10.100.1.10`, wywołując flapy **IP move / Duplicate IP / Rogue Endpoint** w `epm`, jeśli na `BD-WEB-101` nie wyłączono **IP Data-Plane Learning** (`ipDpLearn: disabled`)!'
        },
        {
          term: 'BGP Route Health Injection (RHI) i Anycast ADC VIP',
          detail: 'Zamiast rozciągać L2 Bridge Domain dla VIP-ów, nowoczesne wdrożenia F5-in-ACI wstrzykują aktywne prefiksy `/32` VIP (`10.100.1.10/32`) do `VRF-PROD` przez **eBGP/iBGP (`L3OUT-ADC-BGP`)** z `BFD`. Gdy pula padnie, F5 wycofuje `/32` przez BGP RHI, przenosząc ruch na zapasowy F5 lub do DC-BETA (`Pod 2`).'
        }
      ],
      architectureDetails: [
        {
          title: 'One-Arm SNAT + BGP RHI vs One-Arm PBR (zachowane IP klienta)',
          detail:
            'Topologie F5 BIG-IP w EuroForge `DC-ALPHA` (`VRF-PROD`):\n```\nONE-ARM SNAT + BGP RHI (Simplest)             ONE-ARM PBR (No SNAT, Client IP Intact)\n[Client] -> [F5 VIP 10.100.1.10/32 (RHI)]      [Client] -> [F5 VIP 10.100.1.10]\n   | (SNAT SrcIP -> 10.10.251.50)                 | (Orig Client SrcIP Preserved)\n[EPG-WEB 10.101.1.10] (GW=10.101.1.1)          [EPG-WEB 10.101.1.10] (GW=10.101.1.1)\n   | Replies to 10.10.251.50 -> F5!               | Replies to Client -> Leaf PBR REDIR -> F5!\n* Use X-Forwarded-For for logs                 * Zero server GW change; zero SNAT\n```'
        },
        {
          title: 'Zastrzeżenie DSR Data-Plane Learning na przełącznikach leaf CloudScale',
          detail: 'W Cisco ACI układy ASIC leaf domyślnie wykonują **IP Data-Plane Learning** na pakietach przychodzących. W DSR, gdy `Server-1` (`Node 111`) i `Server-2` (`Node 112`) wysyłają odpowiedzi z `SrcIP = 10.100.1.10` (`lo0`), `epm` widzi przeskoki `10.100.1.10` między `Node 111`, `Node 112` i F5. Rozwiązanie: wyłączyć `ipDpLearn` na tym BD (pozostawiając uczenie ARP/GARP) ORAZ skonfigurować na serwerach `arp_ignore=1`, `arp_announce=2` — lub wybrać One-Arm SNAT + `X-Forwarded-For`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj, czy aplikacje naprawdę wymagają źródłowego IP L3 (non-HTTP `TCP`), czy wystarczy `X-Forwarded-For` (`HTTP/HTTPS`); sprawdź `Limit IP Learning to Subnet` na `BD-ADC-SVC` oraz filtry `route-map` w `L3OUT-ADC-BGP` dla `/32` VIP. Ryzyko operacyjne: wdrożenie DSR na standardowym ACI Bridge Domain z włączonym `ipDpLearn` wywoła masowe flapy IP i blokadę VIP przez Rogue Endpoint!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: jeśli przekierowanie powrotne One-Arm PBR gubi odpowiedzi serwerów `EPG-WEB`, włącz tymczasowo **SNAT AutoMap** na Virtual Serverze F5 (wymuszając symetryczny powrót przez `VRF-PROD` na Self-IP F5) i odepnij `vzRsSubjGraphAtt` od kontraktu — przywracając usługę poniżej 30 sekund z zachowaniem nagłówków `X-Forwarded-For`.'
        }
      ],
      cliTitles: [
        'Inspekcja flag uczenia BD dla F5 i obiektów L3Out BGP RHI na APIC (Simulated evidence)',
        'Weryfikacja rozgłoszenia /32 BGP RHI VIP F5 oraz liczników Rogue Endpoint na Border Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip bgp 10.100.1.10/32` na `Node 115` potwierdza aktywne wstrzyknięcie `/32` VIP przez `L3OUT-ADC-BGP`, `fvBD` wykazuje `limitIpLearnToSubnet: yes`, a `show system internal epm counters` raportuje zero zrzutów Rogue Endpoint.',
      comparisonTable: {
        title: 'Topologie integracji F5 BIG-IP w Cisco ACI',
        headers: ['Model integracji', 'Zachowuje IP klienta?', 'Zachowuje ACI Anycast GW?', 'Wymaga PBR?', 'Kluczowe zastrzeżenie ACI / operacyjne'],
        rows: [
          ['One-Arm SNAT + BGP RHI', 'Nie (użyj XFF / PROXY)', 'Tak (10.101.1.1 na leaf)', 'Nie', 'Najprostszy, najszybszy, zero PBR TCAM'],
          ['Two-Arm Inline (F5 jako GW)', 'Tak (natywnie)', 'Nie (F5 jest bramą serwerów)', 'Nie', 'Wyłącza Anycast GW; east-west idzie przez F5'],
          ['One-Arm PBR Service Graph', 'Tak (natywnie)', 'Tak (10.101.1.1 na leaf)', 'Tak', 'Wymaga precyzyjnych reguł powrotu i VIP'],
          ['Direct Server Return (DSR)', 'Tak (natywnie)', 'Tak (wyjście przez leaf GW)', 'Nie', 'Wywołuje IP moves/Rogue EP bez ipDpLearn=off']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci łączą się z VIP F5 10.100.1.10 bez SNAT, SYN dociera do EPG-WEB, ale uścisk TCP wygasa',
          causes: [
            '`EPG-WEB` (`10.101.1.10`) ma jako bramę Anycast Gateway `10.101.1.1` i wysyła `SYN-ACK` bezpośrednio do klienta z pominięciem F5 (`triangular routing`).',
            'W One-Arm PBR brakuje odwrotnej reguły `redir` (`EPG-WEB -> Client`).'
          ],
          resolution: [
            'Sprawdź ustawienia SNAT AutoMap/Pool na F5; jeśli nie planowano PBR, włącz SNAT + `X-Forwarded-For`.',
            'Przy One-Arm PBR sprawdź `show zoning-rule` na `Node 111`, by potwierdzić odwrotne reguły `redir` kierujące odpowiedzi `EPG-WEB` na F5.'
          ]
        },
        {
          symptom: 'W trybie DSR VIP 10.100.1.10 okresowo zrywa sesje, a APIC zgłasza błędy Rogue Endpoint / IP Move',
          causes: [
            'Na `BD-WEB-101` włączone jest `ipDpLearn` (IP Data-Plane Learning), przez co leafe uczą się `10.100.1.10` na różnych portach serwerów podczas ruchu powrotnego z `lo0`.',
            'Serwery Linux/Windows odpowiadają na żądania ARP dla VIP na `lo0` (brak strojenia `arp_ignore`).'
          ],
          resolution: [
            'Ustaw `arp_ignore=1` i `arp_announce=2` na serwerach backendowych, aby nie odpowiadały na ARP dla `10.100.1.10`.',
            'Wyłącz IP Data-Plane Learning (`ipDpLearn: disabled`) na Bridge Domain DSR — lub zmigruj Virtual Server do **One-Arm SNAT + BGP RHI**.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego One-Arm SNAT z BGP RHI jest najczęściej wdrażanym wzorcem F5 BIG-IP w Cisco ACI?',
          a: 'B1-B2: One-Arm SNAT eliminuje asymetryczny routing powrotny bez zmiany bram domyślnych serwerów z ACI Anycast Gateway, a BGP RHI dynamicznie rozgłasza `/32` VIP bez złożoności Service Graph PBR. Szczegóły Senior: Utrzymanie `10.101.1.1/24` na `Node 111..114` zachowuje routing east-west (`CON-APP-TO-DB`) z pełną prędkością łącza, nie robiąc z F5 wąskiego gardła. Nagłówki `X-Forwarded-For` (HTTP) lub protokół `PROXY` (TCP) dają backendom widoczność IP klienta bez ryzyka DSR czy PBR TCAM. Dopytanie: Kiedy naprawdę potrzebny jest One-Arm PBR zamiast SNAT? Dla starszych aplikacji non-HTTP, które nie czytają `X-Forwarded-For`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Wyjaśnij, dlaczego Direct Server Return (DSR) koliduje z domyślnym uczeniem punktów końcowych (Endpoint Learning) w ACI i jak temu zaradzić.',
          a: 'B1-B2: W DSR serwery backendowe wysyłają odpowiedzi ze źródłowym IP współdzielonego VIP na loopbacku (`10.100.1.10`), przez co IP Data-Plane Learning w ACI widzi szybkie przeskoki tego IP między portami serwerów i uruchamia kwarantannę Rogue Endpoint. Szczegóły Senior: Przełączniki leaf CloudScale domyślnie uczą się źródłowych IP z pakietów w płaszczyźnie danych (`ipDpLearn: enabled`), a nie tylko z ARP. Nawet przy wyciszonym ARP (`arp_ignore=1`) wychodzący ruch TCP z `lo0` na `Node 111` i `Node 112` generuje zdarzenia `epMove` (`F2761`/`F2762`). Rozwiązaniem jest wyłączenie `ipDpLearn` na tym BD (pozostawiając uczenie z ARP) oraz ustawienie `arp_ignore=1`/`arp_announce=2` na serwerach — lub rezygnacja z DSR. Dopytanie: Czy wyłączenie `ipDpLearn` wpływa na ciche hosty? Tylko jeśli host w ogóle nie wysyła ARP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jeśli wdrożysz F5 BIG-IP w trybie Two-Arm Inline (External BD + Internal BD), jaki będzie wpływ na mikrosegmentację east-west ACI i wydajność Anycast Gateway?',
          a: 'B1-B2: Odebranie ACI Anycast Gateway i ustawienie F5 jako bramy domyślnej dla `BD-WEB-101` wymusza kierowanie całego ruchu międzypodsieciowego serwerów przez urządzenie F5 zamiast routingu z prędkością łącza na leaf. Szczegóły Senior: Gdy `EPG-WEB` używa wewnętrznego Self-IP F5 (`10.101.1.254`) zamiast rozproszonego `10.101.1.1`, każdy pakiet `EPG-WEB -> EPG-APP` lub `CON-SHARED-DNS-AD` wychodzi z fabryki na F5 i wraca — czyniąc ADC pojedynczym wąskim gardłem pasma/opóźnień i komplikując topologię kontraktów ACI. Dopytanie: Jak zachować IP klienta w Two-Arm bez utraty routingu east-west ACI? Trasami statycznymi na hostach tylko dla wybranych VIP lub schematem One-Arm PBR.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak EuroForge powinien zintegrować F5 BIG-IP między DC-ALPHA (Pod 1) a DC-BETA (Pod 2), aby awaria puli w DC-ALPHA czysto przenosiła VIP bez nieaktualnych wpisów endpoint ACI?',
          a: 'B1-B2: Wstrzykuj `/32` VIP każdego Podu przez lokalny BGP RHI (`L3OUT-ADC-BGP`) z różnymi wartościami MED/AS-prepend lub przez DNS GSLB, zamiast rozciągać klaster active/active F5 w L2 między Podami. Szczegóły Senior: Dzięki BGP RHI (`10.100.1.10/32`) na `L3OUT-ADC-BGP` w `Pod 1` (preferowany `LocalPref`/MED) i `Pod 2` (zapasowy) monitory zdrowia F5 natychmiast wycofują prefiks `/32` przy awarii `EPG-WEB` w `DC-ALPHA`, a Border Leafy przeliczają MP-BGP przez IPN w ułamku sekundy. Rozciąganie jednego MAC VIP w L2 między Podami wywołuje asymetryczne pętle SNAT/Self-IP przez IPN. Dopytanie: A przy GSLB? Przydziel każdej lokalizacji osobny VIP (`10.100.1.10` vs `10.100.2.10`) pod F5 DNS/GTM.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja F5 BIG-IP One-Arm SNAT + BGP RHI vs One-Arm PBR',
        objectives: [
          'Zweryfikować rozgłaszanie `/32` VIP (`10.100.1.10/32`) przez BGP RHI do `VRF-PROD` przez `L3OUT-ADC-BGP`.',
          'Przeprowadzić audyt flag `limitIpLearnToSubnet` oraz `ipDpLearn` na `BD-WEB-101` pod kątem zagrożeń DSR/PBR.'
        ],
        steps: [
          'Odpytaj obiekty `L3OUT-ADC-BGP` i `BD-WEB-101` na `APIC-ALPHA-01`, potwierdzając `limitIpLearnToSubnet: yes`.',
          'Wykonaj `show ip bgp 10.100.1.10/32 vrf TEN-PRODUCTION:VRF-PROD` na `Node 115`, potwierdzając aktywną iniekcję VIP.',
          'Porównaj wymagania kontraktowe dla One-Arm SNAT (bezpośredni `permit`) oraz One-Arm PBR (`redir` na ścieżce powrotnej).'
        ]
      }
    }
  );

  // =========================================================================
  // 9. aci5d3-svc-palo-alto-fortinet-aci-patterns
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-palo-alto-fortinet-aci-patterns',
    {
      title: 'Palo Alto (PAN-OS) та Fortinet (FortiOS) в ACI: динамічні конектори, межі SGT та обмеження версій',
      designBrief:
        'Спроєктуйте динамічну синхронізацію метаданих між Cisco APIC та сторонніми NGFW — Palo Alto Panorama/PAN-OS Dynamic Address Groups (DAG) і Fortinet FortiOS SDN Connector — зберігаючи межі ідентичності/SGT та враховуючи сумісність версій.',
      overview:
        'Коли **Palo Alto (`PAN-OS`)** або **Fortinet (`FortiOS`)** виступає як `FW-ALPHA-HA` у EuroForge (через Two-VRF `L3Out` або Unmanaged PBR), статичні IP-правила миттєво ламаються під час автоскейлінгу чи запуску нових ВМ у `EPG-WEB` / `EPG-APP`. Замість застарілих Managed Device Packages сучасні інсталяції поєднують **Unmanaged інфраструктуру ACI** із **read-only API-конекторами метаданих**: **Panorama ACI Plugin / Dynamic Address Groups** (Palo Alto) та **Fortinet SDN Connector (`config system sdn-connector`)**, транслюючи `fvCEp` / `fvAEPg` у живі обʼєкти фаєрвола.',
      keyConcepts: [
        {
          term: 'Palo Alto (`PAN-OS` / Panorama) ACI Plugin та Dynamic Address Groups (DAG)',
          detail: 'Panorama (або автономний PAN-OS VM-Info Source) автентифікується на `APIC-ALPHA-01` через обліковий запис лише для читання (`svc-ngfw-ro`), опитує `fvTenant`/`fvAp`/`fvAEPg`/`fvCEp` і тегує IP-адреси мітками `Tenant.AP.EPG`. Правила безпеки посилаються на **Dynamic Address Groups (`DAG-EPG-WEB`, `DAG-EPG-APP`)**, автоматично оновлюючи таблиці IP-тегів у data plane без комітів.'
        },
        {
          term: 'Fortinet (`FortiOS` / FortiManager) Cisco ACI SDN Connector',
          detail: 'У `config system sdn-connector` (`set type aci`) `FortiGate` або `FortiManager` запитує REST API APIC (`/api/class/fvCEp.json`, `/api/class/fvAEPg.json`) за інтервалом `update-interval` і заповнює **Dynamic Firewall Addresses** за фільтрами Tenant/AP/EPG (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-WEB`). HA-пари `FortiGate` синхронізують таблицю або опитують незалежно залежно від версії `FortiOS 7.x`.'
        },
        {
          term: 'Межі ідентичності: Campus SGT (`ISE`) проти ACI `pcTag` проти NGFW (`User-ID`/`FSSO`)',
          detail: 'У наскрізній архітектурі EuroForge комутатори Catalyst 9200/9300/9500 застосовують **TrustSec SGT** від ISE, ACI застосовує контракти **`pcTag`/`sclass`** усередині ЦОД, а `PAN-OS`/`FortiGate` виконують **App-ID, IPS, SSL-інспекцію та User-ID / FSSO**. Оскільки `PAN-OS`/`FortiOS` нативно не читають L2-заголовки TrustSec CMD SGT на звичайних транках, поєднуйте **DAG / SDN Connector (IP-to-EPG)** із **ISE pxGrid / User-ID** для наскрізного контексту.'
        },
        {
          term: 'Навантаження на API, TLS та застереження щодо сумісності версій',
          detail: 'Перевіряйте матриці сумісності перед оновленням APIC (`5.2(x)` -> `6.0(x)`), Panorama (`10.2`/`11.x`) або `FortiOS` (`7.0`/`7.2`/`7.4`). Ключові застереження: (1) суворі шифри TLS 1.2/1.3 чи самопідписані сертифікати APIC блокують конектори; (2) надто короткі інтервали опитування (`< 30s`) на великих фабриках (`> 20 000` `fvCEp`) перевантажують `nginx` APIC — фільтруйте за тенантом і використовуйте WebSocket де можливо; (3) видавайте виключно права `read-all` або тенант-обмежений RBAC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Синхронізація метаданих Control-Plane + Unmanaged інспекція Data-Plane',
          detail:
            'Динамічна синхронізація політик NGFW у EuroForge:\n```\nCONTROL PLANE (Read-Only REST/TLS)           DATA PLANE (Two-VRF L3Out or Unmanaged PBR)\n[APIC-ALPHA-01] <--- HTTPS (svc-ngfw-ro) --- [Panorama / FortiManager / FW-ALPHA-HA]\n  | fvCEp (10.101.1.10 -> EPG-WEB)              | Populates DAG / Dynamic Address\n  v                                             v\n[ALPHA-BL-105/106] === 10.10.250.10 ===> [FW-ALPHA-HA (App-ID + IPS + DAG EPG-WEB -> EPG-APP)]\n```'
        },
        {
          title: 'APIC RBAC і звуження REST-запитів для конекторів',
          detail: 'Створіть окремого користувача APIC (`svc-ngfw-ro`) зі спеціалізованою роллю `aaaUserRole` лише на читання, обмеженою доменами безпеки `TEN-PRODUCTION` і `TEN-SHARED` (замість глобального `admin`). Відстежуйте затримку REST API на APIC (`nginx`), якщо кілька пар Panorama/FortiGate працюють одночасно.'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: перевірте довіру сертифікатів TLS між Panorama/FortiGate та `APIC-ALPHA-01/02/03` (включно з резервними контролерами), налаштуйте оптимальний `update-interval` і протестуйте відновлення конектора після перезавантаження лідера APIC. Операційний ризик: якщо SDN Connector втратить звʼязок або сплине термін дії облікових даних, динамічні IP-записи можуть очиститися по таймауту (`stale` purge), і правила безпеки на `FW-ALPHA-HA` із `DAG-EPG-WEB` почнуть збігатися з **нулем IP**, блокуючи живий трафік!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: на етапі впровадження конектора утримуйте у Panorama/FortiManager готові статичні обʼєкти підмереж Bridge Domain (`10.101.1.0/24` для `BD-WEB-101`, `10.102.1.0/24` для `BD-APP-102`). У разі збою опитування API під час вікна змін замініть порожню динамічну групу в правилі на статичну підмережу BD та виконайте коміт.'
        }
      ],
      cliTitles: [
        'Перевірка метаданих fvCEp та RBAC-користувача конектора з мінімальними правами на APIC (Simulated evidence)',
        'Симульовані конфігурації конекторів ACI для PAN-OS та FortiOS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `aaaUser` `svc-ngfw-ro` має права лише на читання в межах тенанта; `fvCEp` / `fvIp` повертають активні IP-адреси `EPG-WEB` (`10.101.1.10`), які заповнюють Panorama `DAG-EPG-WEB` та динамічну адресу FortiOS `ADDR-EPG-WEB`.',
      comparisonTable: {
        title: 'Патерни інтеграції сторонніх NGFW у Cisco ACI',
        headers: ['Можливість', 'Palo Alto (PAN-OS + Panorama ACI Plugin)', 'Fortinet (FortiOS SDN Connector)', 'Cisco Secure Firewall (FTD)'],
        rows: [
          ['Механізм динамічних обʼєктів', 'Dynamic Address Groups (DAG) за тегами', 'Dynamic Firewall Addresses (sdn-connector)', 'FMC Cisco ACI Remediation / EPG sync'],
          ['Статус Managed Device Package', 'Застарілий / уникається в PAN-OS', 'Застарілий / уникається у FortiOS', 'Unmanaged PBR переважний у 6.0(x)'],
          ['Межа SGT / ідентичності кампусу', 'ISE pxGrid -> Panorama User-ID/Tags', 'ISE/FSSO -> ідентичність у FortiGate', 'Нативна інтеграція ISE pxGrid / SGT у FMC'],
          ['Відмовостійкість кількох APIC', 'Список IP / VIP кластера в плагіні', 'Primary/Secondary сервери (залежно від версії)', 'Список кластера APIC у FMC'],
          ['Ключове застереження версій', 'Версія плагіна має відповідати APIC 6.0(x)', 'Синхронізація HA та навантаження інтервалу', 'FTD Cluster spanned mode проти A/S PBR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dynamic Address Group DAG-EPG-WEB у PAN-OS (або ADDR-EPG-WEB у FortiGate) показує 0 IP-адрес після оновлення APIC до 6.0(x)',
          causes: [
            'APIC `6.0(x)` посилив вимоги до шифрів TLS 1.2/1.3 або оновив веб-сертифікат, зламавши HTTPS-сесію конектора.',
            'Конектор налаштований на один IP APIC (`10.250.0.11`), що перезавантажувався, замість резервування через `.11/.12/.13`.'
          ],
          resolution: [
            'Перевірте логи Panorama ACI Plugin або `diagnose debug application aci -1` на FortiGate щодо помилок TLS handshake чи HTTP 401/403.',
            'Оновіть довірений CA/сертифікат APIC на NGFW/Panorama, перевірте логін `svc-ngfw-ro` через `curl` та додайте резервні вузли APIC (`.12`, `.13`).'
          ]
        },
        {
          symptom: 'Щойно розгорнута ВМ у EPG-WEB блокується FW-ALPHA-HA перші 45-60 секунд, після чого починає працювати без змін правил',
          causes: [
            '`update-interval 60` у `FortiOS` (або інтервал опитування Panorama) створює нормальну затримку до потрапляння нового IP з `fvCEp` у динамічну групу.',
            'ВМ ще не надіслала жодного ARP/IP-пакета в ACI (`fvIp` не вивчений), тому APIC ще не зареєстрував її IP у `fvCEp`.'
          ],
          resolution: [
            'Перевірте наявність `fvIp` на APIC (`moquery -c fvIp`) і інтервал опитування конектора (обережно зменште до `30s` або увімкніть WebSocket-події, де підтримується).',
            'Налаштуйте автоматику провізіонінгу так, щоб ВМ одразу після старту надсилала GARP або health-пінг.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Palo Alto Dynamic Address Groups (DAG) і Fortinet SDN Connectors прибирають ручне супроводження IP в ACI без використання Managed Device Packages?',
          a: 'B1-B2: Вони використовують інтеграцію REST API лише для читання, забираючи живі зіставлення IP-to-EPG з APIC у динамічні обʼєкти фаєрвола, залишаючи мережу за ACI, а безпеку за NGFW. Деталі Senior: Коли ВМ запускається в `EPG-WEB`, `Node 111` вивчає її IP у `fvCEp`/`fvIp` і реплікує на `APIC-ALPHA-01`. Плагін Panorama (або `FortiOS` `sdn-connector`) опитує `svc-ngfw-ro` по HTTPS, тегує `10.101.1.10` міткою `TEN-PRODUCTION.AP-ERP-3TIER.EPG-WEB` і додає IP у `DAG-EPG-WEB` / `ADDR-EPG-WEB` без жодних комітів правил. Уточнення: Що буде при 500 швидких подіях автоскейлінгу в `EPG-WEB`? Подієві WebSocket-плагіни збігаються швидше за 60-секундне опитування.',
          difficulty: 'Foundation'
        },
        {
          q: 'Який прихований ризик відмови виникає, якщо SDN Connector або Panorama ACI Plugin втрачає звʼязок з APIC-ALPHA-01?',
          a: 'B1-B2: Якщо запис динамічного обʼєкта застаріває або очищується по таймауту конектора, правила фаєрвола з `DAG-EPG-WEB` звіряються з порожнім списком адрес і блокують робочий трафік. Деталі Senior: Частина конекторів кешує останні відомі IP під час коротких збоїв, але перезавантаження фаєрвола або жорсткий таймаут очищує динамічну таблицю до відновлення звʼязку з APIC. Захищайтеся: вказуйте всі три вузли APIC (`.11/.12/.13` або VIP), моніторте статус конектора через syslog/SNMP і перевіряйте поведінку персистентності на стенді. Уточнення: Чи можна давати `svc-ngfw-ro` права `admin` на APIC? Ніколи — лише read-only RBAC на потрібні тенанти.',
          difficulty: 'Intermediate'
        },
        {
          q: 'В архітектурі EuroForge Campus-to-DC (Catalyst 9300/9500 + ISE -> ACI -> PAN-OS/FortiGate) як чисто розмежовуються Campus SGT, ACI pcTag та політики NGFW?',
          a: 'B1-B2: Комутатори Catalyst у кампусі застосовують SGT від ISE до межі WAN/кампусу, ACI застосовує контракти EPG `pcTag` у ЦОД, а NGFW перевіряє User-ID/FSSO + App-ID + контекст EPG DAG на інспекційній межі. Деталі Senior: Сторонні NGFW (`PAN-OS`/`FortiOS`) на стандартних транках/L3Out не декодують інлайнові L2 TrustSec CMD SGT заголовки Cisco. Натомість `PAN-OS` отримує ідентичність користувача через **ISE pxGrid / User-ID**, а контекст серверних навантажень ЦОД — через **APIC DAG / SDN Connector**, безперервно поєднуючи обидва світи. Уточнення: Чи може сам ACI споживати ISE SGT? Так — через інтеграцію Cisco ACI-ISE для зіставлення SGT з External EPG/EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Команда безпеки хоче, щоб Fortinet FortiGate HA опитував APIC кожні 5 секунд на фабриці з 15 000 кінцевих точок. Чому ви заперечите і яку альтернативу запропонуєте?',
          a: 'B1-B2: Агресивне 5-секундне REST-опитування `fvCEp` по 15 000 хостах із кількох фаєрволів перевантажить потоки `nginx`/DME API на APIC і сповільнить GUI та автоматизацію. Деталі Senior: Один повний запит `fvCEp` на 15 000 обʼєктів повертає десятки мегабайтів JSON щоциклу; множення цього на кілька HA-пар та Panorama виснажить CPU control plane APIC. Натомість: (1) використовуйте **FortiManager** або **Panorama** як єдиний централізований колектор, що роздає теги фаєрволам, (2) обмежуйте запити конкретними тенантами (`TEN-PRODUCTION`), а не всім деревом `uni`, і (3) застосовуйте WebSocket-підписки або інтервали 30–60 секунд. Уточнення: Що робити, якщо новому серверу потрібен доступ за < 5 секунд? Додайте базову підмережу `BD-WEB-101` у початкове правило або ініціюйте API webhook.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування динамічної синхронізації EPG-to-NGFW для Palo Alto DAG та Fortinet SDN Connector',
        objectives: [
          'Налаштувати мінімально привілейований APIC RBAC (`svc-ngfw-ro`), обмежений до `TEN-PRODUCTION`.',
          'Перевірити відображення `fvCEp` -> `DAG-EPG-WEB` / `ADDR-EPG-WEB` і резервні статичні підмережі.'
        ],
        steps: [
          'Перевірте `aaaUser` `svc-ngfw-ro` і вивід `fvCEp` / `fvIp` на `APIC-ALPHA-01`.',
          'Проаналізуйте симульовані фільтри `PAN-OS` `vm-info-source` та `FortiOS` `sdn-connector` для `TEN-PRODUCTION|AP-ERP-3TIER|EPG-WEB`.',
          'Переконайтеся, що резервні статичні обʼєкти `BD-WEB-101` (`10.101.1.0/24`) підготовлені на фаєрволі на випадок збою API.'
        ]
      }
    },
    {
      title: 'Palo Alto (PAN-OS) i Fortinet (FortiOS) w ACI: konektory dynamiczne, granice SGT i zastrzeżenia wersji',
      designBrief:
        'Zaprojektuj dynamiczną synchronizację metadanych między Cisco APIC a zaporami NGFW — Palo Alto Panorama/PAN-OS Dynamic Address Groups (DAG) oraz Fortinet FortiOS SDN Connector — zachowując granice tożsamości/SGT i uwzględniając zastrzeżenia wersji.',
      overview:
        'Gdy **Palo Alto (`PAN-OS`)** lub **Fortinet (`FortiOS`)** pełni rolę `FW-ALPHA-HA` w EuroForge (przez Two-VRF `L3Out` lub Unmanaged PBR), statyczne reguły IP natychmiast zawodzą przy autoskalowaniu i uruchamianiu nowych VM w `EPG-WEB` / `EPG-APP`. Zamiast wycofywanych Managed Device Packages nowoczesne wdrożenia łączą **niezarządzaną infrastrukturę ACI** z **konektorami API tylko do odczytu**: **Panorama ACI Plugin / Dynamic Address Groups** (Palo Alto) oraz **Fortinet SDN Connector (`config system sdn-connector`)**, tłumaczącymi `fvCEp` / `fvAEPg` na dynamiczne obiekty zapory.',
      keyConcepts: [
        {
          term: 'Palo Alto (`PAN-OS` / Panorama) ACI Plugin i Dynamic Address Groups (DAG)',
          detail: 'Panorama (lub autonomiczny PAN-OS VM-Info Source) uwierzytelnia się w `APIC-ALPHA-01` kontem tylko do odczytu (`svc-ngfw-ro`), odpytuje `fvTenant`/`fvAp`/`fvAEPg`/`fvCEp` i taguje adresy IP etykietą `Tenant.AP.EPG`. Reguły bezpieczeństwa odwołują się do **Dynamic Address Groups (`DAG-EPG-WEB`, `DAG-EPG-APP`)**, automatycznie aktualizując tablice IP-tag w płaszczyźnie danych bez konieczności commitów.'
        },
        {
          term: 'Fortinet (`FortiOS` / FortiManager) Cisco ACI SDN Connector',
          detail: 'W sekcji `config system sdn-connector` (`set type aci`) `FortiGate` lub `FortiManager` odpytuje REST API APIC (`/api/class/fvCEp.json`, `/api/class/fvAEPg.json`) co `update-interval` i wypełnia **Dynamic Firewall Addresses** według filtrów Tenant/AP/EPG (`TEN-PRODUCTION|AP-ERP-3TIER|EPG-WEB`). Pary HA `FortiGate` synchronizują tablicę z Primary do Secondary lub odpytują niezależnie zależnie od wersji `FortiOS 7.x`.'
        },
        {
          term: 'Granice tożsamości: Campus SGT (`ISE`) vs ACI `pcTag` vs NGFW (`User-ID`/`FSSO`)',
          detail: 'W architekturze Campus-to-DC EuroForge przełączniki Catalyst 9200/9300/9500 egzekwują **TrustSec SGT** z ISE, ACI egzekwuje kontrakty **`pcTag`/`sclass`** w fabryce DC, a `PAN-OS`/`FortiGate` egzekwują **App-ID, IPS, deszyfrowanie SSL i User-ID / FSSO**. Ponieważ `PAN-OS`/`FortiOS` nie dekodują natywnie nagłówków L2 TrustSec CMD SGT na zwykłych trunkach, łącz **DAG / SDN Connector (IP-to-EPG)** z **ISE pxGrid / User-ID** dla spójnego kontekstu.'
        },
        {
          term: 'Obciążenie API, TLS i zastrzeżenia kompatybilności wersji',
          detail: 'Sprawdź macierze kompatybilności przed aktualizacją APIC (`5.2(x)` -> `6.0(x)`), Panoramy (`10.2`/`11.x`) lub `FortiOS` (`7.0`/`7.2`/`7.4`). Kluczowe zastrzeżenia: (1) rygorystyczne szyfry TLS 1.2/1.3 lub certyfikaty self-signed APIC zrywają konektory; (2) zbyt częste odpytywanie (`< 30s`) w dużych fabrykach (`> 20 000` `fvCEp`) obciąża `nginx` APIC — filtruj po dzierżawcach i używaj WebSocket tam, gdzie wspierane; (3) nadawaj wyłącznie role `read-all` lub RBAC zawężone do dzierżawcy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Synchronizacja metadanych Control-Plane + inspekcja Data-Plane Unmanaged',
          detail:
            'Dynamiczna synchronizacja polityk NGFW w EuroForge:\n```\nCONTROL PLANE (Read-Only REST/TLS)           DATA PLANE (Two-VRF L3Out or Unmanaged PBR)\n[APIC-ALPHA-01] <--- HTTPS (svc-ngfw-ro) --- [Panorama / FortiManager / FW-ALPHA-HA]\n  | fvCEp (10.101.1.10 -> EPG-WEB)              | Populates DAG / Dynamic Address\n  v                                             v\n[ALPHA-BL-105/106] === 10.10.250.10 ===> [FW-ALPHA-HA (App-ID + IPS + DAG EPG-WEB -> EPG-APP)]\n```'
        },
        {
          title: 'APIC RBAC i zawężanie zapytań REST dla konektorów',
          detail: 'Utwórz dedykowane konto APIC (`svc-ngfw-ro`) przypisane do niestandardowej roli `aaaUserRole` tylko do odczytu, ograniczonej wyłącznie do domen bezpieczeństwa `TEN-PRODUCTION` i `TEN-SHARED` (zamiast globalnego `admin`). Monitoruj opóźnienia REST API APIC (`nginx`), gdy wiele par Panorama/FortiGate odpytuje jednocześnie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: zweryfikuj zaufanie certyfikatów TLS między Panoramą/FortiGate a `APIC-ALPHA-01/02/03` (łącznie z adresami zapasowymi), dobierz rozsądny `update-interval` i przetestuj odtworzenie połączenia po restarcie lidera APIC. Ryzyko operacyjne: jeśli SDN Connector straci łączność lub wygasną poświadczenia API, wpisy dynamiczne mogą wygasnąć po czasie (`stale` purge) — powodując, że reguły na `FW-ALPHA-HA` z `DAG-EPG-WEB` dopasują **zero IP** i po cichu zablokują ruch produkcyjny!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: podczas wdrażania konektorów utrzymuj w Panoramie/FortiManagerze gotowe statyczne obiekty podsieci Bridge Domain (`10.101.1.0/24` dla `BD-WEB-101`, `10.102.1.0/24` dla `BD-APP-102`). Gdy odpytywanie API zawiedzie w trakcie okna zmian, podmień pustą grupę dynamiczną w regule na statyczny obiekt podsieci BD i wykonaj natychmiastowy commit.'
        }
      ],
      cliTitles: [
        'Inspekcja metadanych fvCEp i konta RBAC konektora o najniższych uprawnieniach na APIC (Simulated evidence)',
        'Symulowane fragmenty konfiguracji konektorów ACI dla PAN-OS i FortiOS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `aaaUser` `svc-ngfw-ro` posiada uprawnienia wyłącznie do odczytu w zakresie dzierżawcy; `fvCEp` / `fvIp` zwracają aktywne IP z `EPG-WEB` (`10.101.1.10`) zasilające `DAG-EPG-WEB` w Panoramie oraz adres dynamiczny `ADDR-EPG-WEB` w FortiOS.',
      comparisonTable: {
        title: 'Wzorce integracji zewnętrznych NGFW w Cisco ACI',
        headers: ['Możliwość', 'Palo Alto (PAN-OS + Panorama ACI Plugin)', 'Fortinet (FortiOS SDN Connector)', 'Cisco Secure Firewall (FTD)'],
        rows: [
          ['Mechanizm obiektów dynamicznych', 'Dynamic Address Groups (DAG) przez tagi', 'Dynamic Firewall Addresses (sdn-connector)', 'FMC Cisco ACI Remediation / EPG sync'],
          ['Status Managed Device Package', 'Wycofany / unikany w nowym PAN-OS', 'Wycofany / unikany w nowym FortiOS', 'Unmanaged PBR preferowane w 6.0(x)'],
          ['Granica SGT / tożsamości kampusu', 'ISE pxGrid -> Panorama User-ID/Tags', 'ISE/FSSO -> tożsamość w FortiGate', 'Natywna integracja ISE pxGrid / SGT w FMC'],
          ['Odporność na awarię jednego APIC', 'Lista IP / VIP klastra w wtyczce', 'Serwery Primary/Secondary (zależnie od wersji)', 'Lista klastra APIC w FMC'],
          ['Kluczowe zastrzeżenie wersji', 'Wersja wtyczki musi pasować do APIC 6.0(x)', 'Synchronizacja HA i obciążenie interwału', 'FTD Cluster spanned mode vs A/S PBR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dynamic Address Group DAG-EPG-WEB na PAN-OS (lub ADDR-EPG-WEB na FortiGate) pokazuje 0 adresów IP po aktualizacji APIC do 6.0(x)',
          causes: [
            'APIC `6.0(x)` wymusił nowsze szyfry TLS 1.2/1.3 lub zrotował swój certyfikat webowy, zrywając sesję HTTPS konektora.',
            'Konektor wskazuje tylko pojedynczy IP APIC (`10.250.0.11`), który był restartowany, zamiast listy `.11/.12/.13`.'
          ],
          resolution: [
            'Sprawdź logi Panorama ACI Plugin lub `diagnose debug application aci -1` na FortiGate pod kątem błędów TLS handshake lub HTTP 401/403.',
            'Zaktualizuj zaufany CA/certyfikat APIC na NGFW/Panoramie, zweryfikuj logowanie `svc-ngfw-ro` przez `curl` i dodaj zapasowe węzły APIC (`.12`, `.13`).'
          ]
        },
        {
          symptom: 'Nowo uruchomiona VM w EPG-WEB jest blokowana przez FW-ALPHA-HA przez pierwsze 45-60 sekund, po czym zaczyna działać bez zmian reguł',
          causes: [
            '`update-interval 60` w `FortiOS` (lub interwał odpytywania Panoramy) wprowadza naturalne opóźnienie przed trafieniem nowego IP z `fvCEp` do grupy dynamicznej.',
            'VM nie wysłała jeszcze żadnego pakietu ARP/IP do ACI (`fvIp` nienauczony), więc APIC nie zarejestrował jej IP w `fvCEp`.'
          ],
          resolution: [
            'Sprawdź obecność `fvIp` na APIC (`moquery -c fvIp`) oraz interwał odpytywania konektora (ostrożnie skróć do `30s` lub włącz zdarzenia WebSocket, gdzie wspierane).',
            'Dopilnuj, aby automatyzacja wdrożenia VM wysyłała GARP lub ping kontrolny natychmiast po starcie systemu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Palo Alto Dynamic Address Groups (DAG) i Fortinet SDN Connectors eliminują ręczne utrzymanie IP w ACI bez użycia Managed Device Packages?',
          a: 'B1-B2: Wykorzystują integrację REST API tylko do odczytu, pobierając na żywo mapowania IP-to-EPG z APIC do dynamicznych obiektów zapory — pozostawiając sieć po stronie ACI, a polityki bezpieczeństwa po stronie NGFW. Szczegóły Senior: Gdy VM startuje w `EPG-WEB`, `Node 111` uczy się jej IP w `fvCEp`/`fvIp` i replikuje je do `APIC-ALPHA-01`. Wtyczka Panoramy (lub `FortiOS` `sdn-connector`) odpytuje `svc-ngfw-ro` po HTTPS, taguje `10.101.1.10` jako `TEN-PRODUCTION.AP-ERP-3TIER.EPG-WEB` i aktualizuje `DAG-EPG-WEB` / `ADDR-EPG-WEB` bez commitów na zaporze. Dopytanie: Co przy 500 szybkich zdarzeniach autoskalowania w `EPG-WEB`? Wtyczki zdarzeniowe oparte o WebSocket zbiegają szybciej niż 60-sekundowe odpytywanie.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie ciche ryzyko awarii pojawia się, gdy SDN Connector lub Panorama ACI Plugin utraci łączność z APIC-ALPHA-01?',
          a: 'B1-B2: Jeśli wpis obiektu dynamicznego wygaśnie lub zostanie wyczyszczony po przekroczeniu czasu oczekiwania konektora, reguły zapory używające `DAG-EPG-WEB` dopasują się do pustej listy adresów i zablokują ruch produkcyjny. Szczegóły Senior: Część konektorów przechowuje ostatnie znane IP podczas krótkich przerw, ale restart zapory lub wygaśnięcie TTL czyści tablicę dynamiczną do czasu odnowienia połączenia z APIC. Aby się chronić, skonfiguruj wszystkie trzy węzły APIC (`.11/.12/.13` lub VIP), monitoruj stan konektora przez syslog/SNMP i przetestuj trwałość wpisów przed wdrożeniem. Dopytanie: Czy `svc-ngfw-ro` powinno mieć uprawnienia `admin` w APIC? Nigdy — wyłącznie read-only RBAC dla właściwych dzierżawców.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W architekturze EuroForge Campus-to-DC (Catalyst 9300/9500 + ISE -> ACI -> PAN-OS/FortiGate) jak czysto rozgraniczyć Campus SGT, ACI pcTag i polityki NGFW?',
          a: 'B1-B2: Przełączniki Catalyst w kampusie egzekwują SGT z ISE do granicy kampusu/WAN, ACI egzekwuje kontrakty EPG `pcTag` w fabryce DC, a NGFW egzekwuje User-ID/FSSO + App-ID + kontekst EPG DAG na granicy inspekcji. Szczegóły Senior: Zewnętrzne NGFW (`PAN-OS`/`FortiOS`) na zwykłych trunkach/L3Out nie dekodują wprost liniowych nagłówków L2 Cisco TrustSec CMD SGT. Zamiast tego `PAN-OS` pobiera tożsamość użytkownika przez **ISE pxGrid / User-ID**, a tożsamość serwerów DC przez **APIC DAG / SDN Connector** — łącząc kontekst użytkownika i aplikacji bez kruchych zależności enkapsulacji SGT. Dopytanie: Czy samo ACI może przyjmować ISE SGT? Tak — przez integrację Cisco ACI-ISE mapującą SGT na External EPG/EPG.',
          difficulty: 'Senior'
        },
        {
          q: 'Zespół bezpieczeństwa żąda, aby Fortinet FortiGate HA odpytywał APIC co 5 sekund w fabryce liczącej 15 000 punktów końcowych. Dlaczego odmówisz i co zaproponujesz w zamian?',
          a: 'B1-B2: Agresywne odpytywanie REST `fvCEp` co 5 sekund dla 15 000 endpointów z wielu zapór wysyci wątki `nginx`/DME API w APIC i pogorszy responsywność GUI oraz automatyzacji. Szczegóły Senior: Pojedyncze pełne zapytanie `fvCEp` przy 15 000 punktach końcowych zwraca dziesiątki megabajtów JSON w każdym cyklu; przemnożenie tego przez kilka par HA i Panoramy obciąża CPU płaszczyzny sterowania APIC. Zamiast tego: (1) użyj **FortiManagera** lub **Panoramy** jako jednego kolektora rozsyłającego tagi do zapór, (2) zawęź zapytania do wybranych dzierżawców (`TEN-PRODUCTION`), a nie całego `uni`, oraz (3) stosuj subskrypcje WebSocket lub interwały 30–60s. Dopytanie: A jeśli nowy serwer potrzebuje dostępu w < 5 sekund? Umieść jego statyczną podsieć (`BD-WEB-101`) w bazowej regule startowej lub wyzwalaj webhook API.',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja dynamicznej synchronizacji EPG-to-NGFW dla Palo Alto DAG i Fortinet SDN Connector',
        objectives: [
          'Skonfigurować konto APIC RBAC o minimalnych uprawnieniach (`svc-ngfw-ro`) ograniczone do `TEN-PRODUCTION`.',
          'Zweryfikować mapowanie `fvCEp` -> `DAG-EPG-WEB` / `ADDR-EPG-WEB` oraz awaryjne obiekty statycznych podsieci.'
        ],
        steps: [
          'Sprawdź `aaaUser` `svc-ngfw-ro` oraz wynik `fvCEp` / `fvIp` na `APIC-ALPHA-01`.',
          'Przeanalizuj symulowane filtry `PAN-OS` `vm-info-source` i `FortiOS` `sdn-connector` dla `TEN-PRODUCTION|AP-ERP-3TIER|EPG-WEB`.',
          'Potwierdź, że zapasowe statyczne obiekty `BD-WEB-101` (`10.101.1.0/24`) istnieją na zaporze na wypadek przerwy API.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. aci5d3-svc-vmm-pbr-incident-troubleshooting
  // =========================================================================
  regTopic(
    'cisco',
    'aci5d3-svc-vmm-pbr-incident-troubleshooting',
    {
      title: 'Діагностика VMM і Service Graph: розсинхрон DVS, відсутній VLAN, фейловер PBR та асиметричні дропи',
      designBrief:
        'Виконуйте систематичний чотирирівневий розбір інцидентів VMM і PBR Service Graph у EuroForge DC-ALPHA: діагностику розсинхрону DVS, відсутніх динамічних VLAN на leaf, fail-closed дропів PBR IPSLA та асиметричних сесій NGFW через moquery та leaf ELAM.',
      overview:
        'Інциденти на стику **VMM (`VCENTER-ALPHA-01`)** та **Service Graph PBR (`FW-ALPHA-HA`)** зачіпають три різні команди — мережу, віртуалізацію та безпеку — тому без чіткої методології пошук винного затягується. Дисциплінований архітектор ACI розділяє будь-яку відмову на чотири детерміновані шари перевірки: **(1) APIC Control/Fault Plane (`faultInst`, `vmmCtrlrP`)**, **(2) Leaf Concrete VLAN & Endpoint Plane (`show vlan extended`, `show endpoint`)**, **(3) TCAM & PBR Redirect Plane (`show zoning-rule`, `show service redir`)** і **(4) Апаратний доказ у кремнії (`ELAM` / `ftriage`)**.',
      keyConcepts: [
        {
          term: 'Сценарій 1: Розсинхрон VMM DVS (`F0126` / `F1230` / ручні правки у vSphere)',
          detail: 'Виникає через оновлення TLS-сертифіката vCenter, застарілий пароль `svc-apic-vmm`, блокування OOB-фаєрволом або ручні правки портгруп у vCenter DVS. Симптоми: нові EPG не створюють портгрупи або лишаються застарілі обʼєкти. Діагностика: перевірте `vmmCtrlrP` `operSt`, `faultInst` і запустіть **Trigger Inventory Sync** в APIC замість ручних правок у vCenter.'
        },
        {
          term: 'Сценарій 2: Відсутній динамічний VLAN на Leaf (`F0467` / збій `LLDP` / затримка `On-Demand`)',
          detail: 'ВМ увімкнулася в `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (`vlan-1102`), але `show vlan extended` на `Node 111` не містить `1102`. Причини: вимкнений `LLDP`/`CDP` на `vmnic` ESXi або `IPG-VPC-ESX-LACP` при `resImedcy = Immediate/On-Demand`, відсутність `VMM-DOM-VMWARE` в `AEP-VMWARE-ESX`, або вичерпання/перетин `VP-VMM-DYN` (`1100-1199`) із `VP-PHYS-STATIC`.'
        },
        {
          term: 'Сценарій 3: Фейловер здоровʼя PBR / таймаут `epm` для мовчазного FW',
          detail: 'Коли `show service redir health-group` переходить у `Down` — через реальний збій `FW-ALPHA-HA` або блокування ICMP/TCP IPSLA-зондів на самому фаєрволі — ACI видаляє бакет `vnsRedirectDest` і **переходить у fail-closed (дропає трафік)**. Також стежте за старінням MAC пасивного фаєрвола в `epm`, якщо `ipslaMonitoringPol` вимкнено.'
        },
        {
          term: 'Сценарій 4: Асиметричні дропи NGFW і доказ через Leaf `ELAM` / `ftriage`',
          detail: 'Коли `EPG-WEB -> EPG-APP` іде через `FW-ALPHA-HA`, а зворотний потік `EPG-APP -> EPG-WEB` оминає PBR (забули `revFltPorts` / `Apply Both Directions`) або бʼє в інший активний фаєрвол, `FW-ALPHA-HA` дропає `SYN-ACK`. Запуск **`ELAM` (`debug platform internal tah elam`)** або **`ftriage`** на `Node 111` за секунди доводить, чи застосував leaf ASIC дію `permit`, `drop` або `redir` (із перезаписом MAC на `00:50:56:fa:01:10`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Чотирирівневий сценарій ізоляції інцидентів VMM і PBR',
          detail:
            'Детермінована воронка діагностики в EuroForge `DC-ALPHA`:\n```\n[Layer 1: APIC Control & Faults]  moquery -c faultInst | vmmCtrlrP | compEpPD\n         |\n[Layer 2: Leaf VLAN & Endpoint]   show vlan extended | show lldp neighbors | show endpoint\n         |\n[Layer 3: TCAM & PBR Health]      show zoning-rule | show service redir info / health-group\n         |\n[Layer 4: ASIC Silicon Proof]     ftriage / ELAM on ingress leaf -> proves permit vs redir vs drop!\n```'
        },
        {
          title: 'Розмежування дропів ACI PBR та дропів безпеки NGFW',
          detail: 'Команда безпеки часто підозрює PBR в ACI, а мережева команда вказує на `FW-ALPHA-HA`. Вирішіть суперечку емпірично за 60 секунд: перевірте `show service redir info` (`Up`) та зніміть `ELAM` на `Node 111` для `(src=10.101.1.10, dst=10.102.1.10, dport=8443)`. Якщо `ELAM` показує **вихід у VXLAN у бік `ALPHA-BL-105` із `DstMAC = 00:50:56:fa:01:10`**, ACI доставив пакет до `FW-ALPHA-HA` — далі дивіться логи сесій на самому фаєрволі!'
        },
        {
          title: 'Передумови та попередження про операційні ризики',
          detail: 'Передумови: спершу аналізуйте `faultInst` і read-only команди `show`, перш ніж змінювати `vmmCtrlrP`, `fvRsDomAtt` чи `vnsSvcRedirectPol`. Зверніть увагу, що `ELAM` на живому CloudScale leaf безпечний і не впливає на трафік, тоді як **видалення/перестворення DVS** чи зміна `pcMode` на `IPG-VPC-ESX-LACP` обриває активні ВМ! Операційний ризик: сліпе зняття `vnsRedirectHealthGroup` без перевірки реальної доступності `FW-ALPHA-HA` може перетворити контрольований фейловер на тиху чорну діру.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Відкат: створіть `configExportP` перед будь-яким виправленням VMM чи Service Graph. Якщо під час P1-інциденту безпека погоджує екстрений обхід збійного PBR Service Graph, відвʼяжіть `vzRsSubjGraphAtt` від `CON-WEB-TO-APP` (зберігаючи сам шаблон графа недоторканим для швидкого повернення) замість видалення `vnsAbsGraph` або `vnsLDevVip`.'
        }
      ],
      cliTitles: [
        'Діагностика помилок APIC, контролера VMM та інвентаря динамічних портгруп (Simulated evidence)',
        'Перевірка здоровʼя PBR на Leaf, Redir Zoning-Rule та захоплення CloudScale ELAM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `faultInst` ізолює `F0126`/`F0467` (нуль помилок у здоровому стані); на `Node 111` команда `show service redir health-group` показує `10.10.250.10` у стані `Up`, `show zoning-rule` містить двонаправлений `redir`, а звіт `tah elam` доводить перезапис `DstMAC` на `00:50:56:fa:01:10` у напрямку `ALPHA-BL-105`.',
      comparisonTable: {
        title: 'Матриця сигнатур інцидентів VMM і Service Graph',
        headers: ['Сценарій інциденту', 'Первинний fault / CLI-сигнатура', 'Найшвидший емпіричний доказ', 'Негайне відновлення'],
        rows: [
          ['Збій контролера / TLS VMM', 'F0126 / F1230; vmmCtrlrP operSt: offline', 'curl -kI https://10.250.10.20 з усіх APIC', 'Відновити TCP/443 / TLS / права; Inventory Sync'],
          ['Відсутній динамічний VLAN', 'F0467; VLAN немає в show vlan extended', 'show lldp neighbors проти compHv на Node 111', 'Увімкнути LLDP Tx/Rx або Pre-Provision'],
          ['Дроп фейловера PBR IPSLA', 'show service redir health-group -> Down', 'Перевірити ICMP/TCP 10.10.250.1 -> .10', 'Відновити FW HA / дозволити зонди IPSLA'],
          ['Асиметричний дроп NGFW', 'Логи FW tcp-non-syn; зворотне правило permit', 'show zoning-rule обидва напрямки + Leaf ELAM', 'Apply Both Directions + revFltPorts / виправити hash']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увесь трафік CON-WEB-TO-APP одночасно падає після планового запису нової політики безпеки на FW-ALPHA-HA',
          causes: [
            'Оновлена політика фаєрвола випадково заблокувала ICMP/TCP IPSLA-зонди від `10.10.250.1` до `10.10.250.10`, через що PBR позначив `FW-ALPHA-HA` як `Down` (fail-closed).',
            'Або сам `FW-ALPHA-HA` заблокував `TCP/8443` правилом безпеки, хоча ACI PBR доставляє пакети справно.'
          ],
          resolution: [
            'Спершу виконайте `show service redir health-group` на `Node 115` (`ALPHA-BL-105`): якщо `Down` — поверніть дозвіл для IPSLA-зондів на `FW-ALPHA-HA`.',
            'Якщо статус `Up`, запустіть `ELAM` на `Node 111`, щоб довести перезапис `DstMAC = 00:50:56:fa:01:10`, і проаналізуйте логи сесій на `FW-ALPHA-HA`.'
          ]
        },
        {
          symptom: 'Адміністратор vSphere повідомляє, що портгрупа зникла або має старий VLAN ID у VCENTER-ALPHA-01 після редагування EPG',
          causes: [
            '`vmmCtrlrP` втратив синхронізацію (`F0126`) або ручні зміни портгрупи у vCenter конфліктують із бажаним станом APIC.',
            'Для `EPG-APP` випадково видалили `fvRsDomAtt` або привʼязали не той `vmmDomP`.'
          ],
          resolution: [
            'Перевірте `fvRsDomAtt` під `EPG-APP` та `operSt` у `vmmCtrlrP` через `moquery`.',
            'Запустіть **Trigger Inventory Sync** для `VCENTER-ALPHA-01` в APIC (`VMM-DOM-VMWARE` -> `Controllers`) для неруйнівного узгодження портгрупи DVS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Назвіть ваші перші 5 команд, коли команда застосунків повідомляє, що ВМ у EPG-APP втратили звʼязність після vMotion на Node 113.',
          a: 'B1-B2: Перевірити помилки APIC (`F0467`/`F0126`), наявність динамічного VLAN на `Node 113`, сусідство LLDP ESXi на `Node 113`, таблицю кінцевих точок (`show endpoint`) та правила TCAM (`show zoning-rule`). Деталі Senior: На `Node 113`: (1) `show vlan extended | grep EPG-APP` — чи розвʼязався `vlan-1102`; (2) `show lldp neighbors` — чи видно `vmnic` ESXi на `Node 113`; (3) `show endpoint mac <vm-mac>` — чи надійшов RARP через `Notify Switches`; (4) `show zoning-rule scope <vrf-vnid>` — чи завантажилися контрактні правила; (5) на APIC `moquery -c faultInst` на `F0467` чи помилки `compEpPD`. Уточнення: Якщо `vlan-1102` відсутній, а `show lldp neighbors` порожній? Вимкнений LLDP Tx на ESXi або проміжний комутатор ріже LLDP — перемкніть `fvRsDomAtt` на `Pre-Provision`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як за 2 хвилини довести, чи падає потік TCP/8443 у PBR на боці ACI, чи всередині самого FW-ALPHA-HA?',
          a: 'B1-B2: Перевірте `show service redir health-group` та `show zoning-rule`, а потім запустіть `ELAM` (або `ftriage`) на вхідному leaf, щоб перевірити, чи переписав ACI `DstMAC` на `00:50:56:fa:01:10` у напрямку `ALPHA-BL-105`. Деталі Senior: Якщо `show service redir health-group` показує `10.10.250.10` `Up`, `show zoning-rule` містить `redir` в **обох** напрямках, а CloudScale `tah elam` на `Node 111` фіксує вихід пакета в бік TEP `Node 115` із `DstMAC = 00:50:56:fa:01:10` — площина просування ACI доведено справна, а проблема всередині `FW-ALPHA-HA` (або на зворотному маршруті). Якщо ж `ELAM` фіксує `SECURITY_GROUP_DENY` (`drop`) або `health-group` `Down` — причина в ACI. Уточнення: Чи впливає `ELAM` на продакшн-трафік на `Node 111`? Ні, це пасивне апаратне захоплення одного пакета.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Інженер вручну змінив VLAN ID портгрупи у VCENTER-ALPHA-01 під час аварії, і тепер APIC VMM звітує про розсинхронізацію. Як безпечно відновити систему?',
          a: 'B1-B2: Ніколи не виправляйте розсинхрон новими ручними правками у vCenter; відновіть узгодженість через **Trigger Inventory Sync** в APIC (перевіривши коректність `fvRsDomAtt` / `VP-VMM-DYN`) і поверніть ВМ у керовану APIC портгрупу. Деталі Senior: APIC є єдиним джерелом істини для портгруп DVS у `VMM-DOM-VMWARE`. Ручні правки у vSphere створюють дрейф між `compEpPD` на APIC і базою DVS vCenter. Запуск `Inventory Sync` на `vmmCtrlrP` (`VCENTER-ALPHA-01`) змушує APIC провести аудит DVS, повернути `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (`vlan-1102`) і зняти помилки `F1230` без перестворення всього DVS. Уточнення: А якщо сам DVS випадково видалили у vCenter? Перезавантажте його з APIC (`Inventory Sync` / повторна реєстрація `vmmCtrlrP`) і підключіть `vmnic` хостів ESXi із резервної копії DVS.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час P1-інциденту на одному з інтерфейсів FW-ALPHA-HA виникає деградація, через яку IPSLA-зонди періодично падають, і PBR починає флапити по всьому DC-ALPHA. Які негайні та довгострокові кроки ви зробите?',
          a: 'B1-B2: Негайно виведіть деградований вузол (виконайте впорядкований HA-фейловер `FW-ALPHA-HA` на справний резервний вузол) і відкоригуйте таймери IPSLA, щоб піки CPU не викликали флапів PBR; за неможливості відновлення FW та схвалення безпеки застосуйте тимчасовий обхід через `vzRsSubjGraphAtt`. Деталі Senior: Спершу перевірте історію `show service redir health-group` і стан HA `FW-01` проти `FW-02` — перемкніть активну роль на здоровий вузол, щоб стабілізувати `10.10.250.10`. Довгостроково: (1) налаштуйте помірні таймери `ipslaMonitoringPol` (наприклад, `3 x 5s = 15s` замість наджорстких `1s`, що флаплять під час burst-ів IPS/логування на NGFW), (2) відокремте data-інтерфейси/LACP від керування, і (3) затвердьте Runbook із командою безпеки щодо критеріїв дозволеного екстреного обходу PBR. Уточнення: Чому на NGFW шкідливі субсекундні ICMP IPSLA? Багато фаєрволів обмежують швидкість ICMP control-plane під навантаженням, спричиняючи хибні фейловери PBR!',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Наскрізна діагностика інцидентів VMM DVS Sync, відсутнього VLAN та асиметричних дропів PBR',
        objectives: [
          'Застосувати 4-рівневу воронку діагностики (`faultInst` -> `show vlan extended`/`lldp` -> `show service redir` -> `ELAM`).',
          'Емпірично довести, де відбувається втрата пакета — у TCAM ACI PBR чи всередині `FW-ALPHA-HA`.'
        ],
        steps: [
          'Виконайте `moquery -c faultInst` із фільтром `F0126` і `F0467` на `APIC-ALPHA-01`, щоб виключити збої контролера VMM або пулу VLAN.',
          'Перевірте `show vlan extended`, `show lldp neighbors` і `show service redir health-group` на `Node 111` і `Node 115`.',
          'Змоделюйте захоплення CloudScale `tah elam` на `Node 111` для `10.101.1.10 -> 10.102.1.10:8443`, підтвердивши перезапис `DstMAC` `00:50:56:fa:01:10` та зворотну симетрію `APP -> WEB` `redir`.'
        ]
      }
    },
    {
      title: 'Rozwiązywanie incydentów VMM i Service Graph: rozsynchronizowany DVS, brakujący VLAN, failover PBR i zrzuty asymetryczne',
      designBrief:
        'Przeprowadź systematyczną czterowarstwową diagnostykę awarii VMM i PBR Service Graph w EuroForge DC-ALPHA: identyfikuj rozsynchronizowanie DVS, brakujące dynamiczne VLAN-y na leaf, zrzuty fail-closed PBR IPSLA oraz asymetryczne sesje NGFW za pomocą moquery i leaf ELAM.',
      overview:
        'Incydenty na styku **VMM (`VCENTER-ALPHA-01`)** i **Service Graph PBR (`FW-ALPHA-HA`)** angażują trzy zespoły — sieci, wirtualizacji i bezpieczeństwa — przez co bez zdyscyplinowanej metodyki łatwo o wzajemne przerzucanie winy. Doświadczony architekt ACI dzieli każdą awarię na cztery deterministyczne warstwy weryfikacji: **(1) Płaszczyzna sterowania/błędów APIC (`faultInst`, `vmmCtrlrP`)**, **(2) Płaszczyzna konkretnych VLAN i Endpoint na Leaf (`show vlan extended`, `show endpoint`)**, **(3) Płaszczyzna TCAM i PBR (`show zoning-rule`, `show service redir`)** oraz **(4) Dowód sprzętowy w krzemie (`ELAM` / `ftriage`)**.',
      keyConcepts: [
        {
          term: 'Wzorzec 1: Rozsynchronizowany VMM DVS (`F0126` / `F1230` / ręczne zmiany w vSphere)',
          detail: 'Wywoływany przez rotację certyfikatu TLS vCenter, wygasłe hasło `svc-apic-vmm`, blokadę na zaporze OOB lub ręczne edycje grup portów w vCenter DVS. Objawy: nowe EPG nie tworzą grup portów albo zostają stare wpisy. Diagnostyka: sprawdź `vmmCtrlrP` `operSt`, `faultInst` i uruchom **Trigger Inventory Sync** w APIC zamiast ręcznie poprawiać vCenter.'
        },
        {
          term: 'Wzorzec 2: Brakujący dynamiczny VLAN na Leaf (`F0467` / przerwane `LLDP` / opóźnienie `On-Demand`)',
          detail: 'VM uruchamia się w `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (`vlan-1102`), lecz `show vlan extended` na `Node 111` nie zawiera `1102`. Przyczyny: wyłączone `LLDP`/`CDP` na `vmnic` ESXi lub `IPG-VPC-ESX-LACP` przy `resImedcy = Immediate/On-Demand`, brak `VMM-DOM-VMWARE` w `AEP-VMWARE-ESX`, albo wyczerpanie/kolizja `VP-VMM-DYN` (`1100-1199`) z `VP-PHYS-STATIC`.'
        },
        {
          term: 'Wzorzec 3: Failover zdrowia PBR / wygaśnięcie `epm` dla milczącej zapory',
          detail: 'Gdy `show service redir health-group` przechodzi w `Down` — przez realną awarię `FW-ALPHA-HA` lub zablokowanie sond ICMP/TCP IPSLA na samej zaporze — ACI usuwa koszyk `vnsRedirectDest` i **przechodzi w tryb fail-closed (zrzuca ruch)**. Pilnuj też wygasania MAC pasywnej zapory w `epm`, jeśli `ipslaMonitoringPol` jest wyłączony.'
        },
        {
          term: 'Wzorzec 4: Asymetryczne zrzuty NGFW i dowód przez Leaf `ELAM` / `ftriage`',
          detail: 'Gdy `EPG-WEB -> EPG-APP` trafia do `FW-ALPHA-HA`, a powrót `EPG-APP -> EPG-WEB` omija PBR (brak `revFltPorts` / `Apply Both Directions`) lub uderza w drugą aktywną zaporę, `FW-ALPHA-HA` zrzuca `SYN-ACK`. Uruchomienie **`ELAM` (`debug platform internal tah elam`)** lub **`ftriage`** na `Node 111` w kilka sekund udowadnia, czy ASIC leaf zastosował `permit`, `drop` czy `redir` (z przepisaniem MAC na `00:50:56:fa:01:10`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Czterowarstwowy schemat izolacji incydentów VMM i PBR',
          detail:
            'Deterministyczny lejek diagnostyczny w EuroForge `DC-ALPHA`:\n```\n[Layer 1: APIC Control & Faults]  moquery -c faultInst | vmmCtrlrP | compEpPD\n         |\n[Layer 2: Leaf VLAN & Endpoint]   show vlan extended | show lldp neighbors | show endpoint\n         |\n[Layer 3: TCAM & PBR Health]      show zoning-rule | show service redir info / health-group\n         |\n[Layer 4: ASIC Silicon Proof]     ftriage / ELAM on ingress leaf -> proves permit vs redir vs drop!\n```'
        },
        {
          title: 'Odróżnianie zrzutów ACI PBR od zrzutów polityki bezpieczeństwa NGFW',
          detail: 'Zespół bezpieczeństwa często podejrzewa PBR w ACI, podczas gdy zespół sieci wskazuje na `FW-ALPHA-HA`. Rozstrzygnij spór empirycznie w 60 sekund: sprawdź `show service redir info` (`Up`) i wykonaj `ELAM` na `Node 111` dla `(src=10.101.1.10, dst=10.102.1.10, dport=8443)`. Jeśli raport `ELAM` wykazuje **wyjście po VXLAN do `ALPHA-BL-105` z `DstMAC = 00:50:56:fa:01:10`**, ACI dostarczył pakiet do `FW-ALPHA-HA` — sprawdź logi sesji samej zapory!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku operacyjnym',
          detail: 'Warunki wstępne: najpierw badaj `faultInst` i komendy `show` tylko do odczytu, zanim zmienisz `vmmCtrlrP`, `fvRsDomAtt` czy `vnsSvcRedirectPol`. Pamiętaj, że `ELAM` na działającym leafie CloudScale jest bezinwazyjny, natomiast **usunięcie/odtworzenie DVS** lub zmiana `pcMode` na `IPG-VPC-ESX-LACP` odcina działające VM! Ryzyko operacyjne: ślepe odpięcie `vnsRedirectHealthGroup` bez weryfikacji osiągalności `FW-ALPHA-HA` może zamienić kontrolowany failover w cichą czarną dziurę.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Wycofanie: zapisz `configExportP` przed naprawą dowolnego obiektu VMM lub Service Graph. Jeśli podczas incydentu P1 zespół bezpieczeństwa zatwierdzi awaryjne obejście zepsutego PBR Service Graph, odepnij `vzRsSubjGraphAtt` od `CON-WEB-TO-APP` (zostawiając sam szablon grafu nienaruszony do późniejszego przywrócenia) zamiast kasować `vnsAbsGraph` lub `vnsLDevVip`.'
        }
      ],
      cliTitles: [
        'Diagnostyka błędów APIC, kontrolera VMM i inwentarza dynamicznych grup portów (Simulated evidence)',
        'Weryfikacja zdrowia PBR na Leaf, reguł Redir Zoning-Rule i przechwytywania CloudScale ELAM (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `faultInst` izoluje `F0126`/`F0467` (zero aktywnych błędów w zdrowym stanie); na `Node 111` `show service redir health-group` potwierdza `10.10.250.10` `Up`, `show zoning-rule` wyświetla dwukierunkowy `redir`, a raport `tah elam` dowodzi przepisania `DstMAC` na `00:50:56:fa:01:10` w kierunku `ALPHA-BL-105`.',
      comparisonTable: {
        title: 'Macierz sygnatur incydentów VMM i Service Graph',
        headers: ['Wzorzec incydentu', 'Główny fault / sygnatura CLI', 'Najszybszy dowód empiryczny', 'Natychmiastowe odzyskanie'],
        rows: [
          ['Awaria kontrolera / TLS VMM', 'F0126 / F1230; vmmCtrlrP operSt: offline', 'curl -kI https://10.250.10.20 ze wszystkich APIC', 'Przywróć TCP/443 / TLS / poświadczenia; Inventory Sync'],
          ['Brakujący dynamiczny VLAN na Leaf', 'F0467; brak VLAN w show vlan extended', 'show lldp neighbors vs compHv na Node 111', 'Włącz LLDP Tx/Rx lub przełącz na Pre-Provision'],
          ['Zrzut failover PBR IPSLA', 'show service redir health-group -> Down', 'Zweryfikuj ICMP/TCP 10.10.250.1 -> .10', 'Napraw FW HA / dopuść sondy IPSLA w BD-FW-SVC'],
          ['Asymetryczny zrzut NGFW', 'Logi FW tcp-non-syn; reguła wstecz to permit', 'show zoning-rule oba kierunki + Leaf ELAM', 'Włącz Apply Both Directions + revFltPorts / popraw hash']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cały ruch CON-WEB-TO-APP urywa się jednocześnie po rutynowym wdrożeniu nowej polityki bezpieczeństwa na FW-ALPHA-HA',
          causes: [
            'Zaktualizowana polityka zapory przypadkowo zablokowała sondy ICMP/TCP IPSLA z `10.10.250.1` do `10.10.250.10`, przez co PBR oznaczył `FW-ALPHA-HA` jako `Down` (fail-closed).',
            'Alternatywnie `FW-ALPHA-HA` blokuje `TCP/8443` wewnętrznie, mimo że ACI PBR dostarcza pakiety prawidłowo.'
          ],
          resolution: [
            'Uruchom najpierw `show service redir health-group` na `Node 115` (`ALPHA-BL-105`): jeśli `Down`, przywróć zezwolenie dla sond IPSLA na `FW-ALPHA-HA`.',
            'Jeśli status to `Up`, wykonaj `ELAM` na `Node 111`, aby udowodnić przepisanie `DstMAC = 00:50:56:fa:01:10`, i przeanalizuj logi sesji na `FW-ALPHA-HA`.'
          ]
        },
        {
          symptom: 'Administrator vSphere zgłasza brakującą grupę portów lub stare VLAN ID w VCENTER-ALPHA-01 po zmianach EPG',
          causes: [
            '`vmmCtrlrP` utracił synchronizację (`F0126`) lub ręczne zmiany w grupie portów vCenter kolidują z pożądanym stanem APIC.',
            'Dla `EPG-APP` przypadkowo usunięto `fvRsDomAtt` lub przypięto niewłaściwy `vmmDomP`.'
          ],
          resolution: [
            'Sprawdź `fvRsDomAtt` pod `EPG-APP` oraz `operSt` w `vmmCtrlrP` przez `moquery`.',
            'Uruchom **Trigger Inventory Sync** na `VCENTER-ALPHA-01` w APIC (`VMM-DOM-VMWARE` -> `Controllers`), aby bezprzerwowo uzgodnić stan grupy portów DVS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wymień swoich pierwszych 5 poleceń, gdy zespół aplikacji zgłasza utratę łączności VM w EPG-APP po vMotion na Node 113.',
          a: 'B1-B2: Sprawdź błędy APIC (`F0467`/`F0126`), obecność dynamicznego VLAN na `Node 113`, sąsiedztwo LLDP ESXi na `Node 113`, naukę punktu końcowego (`show endpoint`) oraz reguły TCAM (`show zoning-rule`). Szczegóły Senior: Konkretnie na `Node 113`: (1) `show vlan extended | grep EPG-APP`, by zobaczyć, czy `vlan-1102` się rozwiązał; (2) `show lldp neighbors`, by potwierdzić widoczność `vmnic` ESXi; (3) `show endpoint mac <vm-mac>`, by sprawdzić odbiór RARP z `Notify Switches`; (4) `show zoning-rule scope <vrf-vnid>`, by upewnić się, że reguły kontraktu trafiły do TCAM; (5) na APIC `moquery -c faultInst` pod kątem `F0467` lub błędów `compEpPD`. Dopytanie: Co, jeśli brak `vlan-1102` i `show lldp neighbors` jest puste? Wyłączono LLDP Tx na ESXi lub przełącznik pośredni wycina LLDP — przełącz `fvRsDomAtt` na `Pre-Provision`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak w mniej niż 2 minuty udowodnisz, czy niedziałający przepływ TCP/8443 jest zrzucany przez ACI PBR, czy przez sam FW-ALPHA-HA?',
          a: 'B1-B2: Sprawdź `show service redir health-group` i `show zoning-rule`, a następnie uruchom `ELAM` (lub `ftriage`) na wejściowym leafie, by zobaczyć, czy ACI przepisał `DstMAC` na `00:50:56:fa:01:10` w kierunku `ALPHA-BL-105`. Szczegóły Senior: Jeśli `show service redir health-group` pokazuje `10.10.250.10` `Up`, `show zoning-rule` ma `redir` w **obu** kierunkach, a CloudScale `tah elam` na `Node 111` przechwytuje pakiet wychodzący do TEP `Node 115` z `DstMAC = 00:50:56:fa:01:10` — płaszczyzna danych ACI jest w 100% sprawna, a usterka leży w `FW-ALPHA-HA` (lub na trasie powrotnej). Jeśli `ELAM` wykaże `SECURITY_GROUP_DENY` (`drop`) albo `health-group` ma `Down`, wina leży po stronie ACI. Dopytanie: Czy `ELAM` obciąża ruch produkcyjny na `Node 111`? Nie, to sprzętowe przechwycenie pojedynczego pakietu.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Inżynier ręcznie zmienił VLAN ID grupy portów w VCENTER-ALPHA-01 podczas awarii i teraz APIC VMM zgłasza rozsynchronizowanie. Jak bezpiecznie odzyskać spójność?',
          a: 'B1-B2: Nigdy nie poprawiaj rozsynchronizowania kolejnymi ręcznymi zmianami w vCenter; przywróć spójność przez **Trigger Inventory Sync** w APIC (po potwierdzeniu właściwego stanu `fvRsDomAtt` / `VP-VMM-DYN`) i przenieś VM z powrotem na zarządzaną grupę portów. Szczegóły Senior: APIC jest jedynym źródłem prawdy dla grup portów DVS w `VMM-DOM-VMWARE`. Ręczne edycje w vSphere tworzą dryf między `compEpPD` w APIC a bazą DVS vCenter. Wywołanie `Inventory Sync` na `vmmCtrlrP` (`VCENTER-ALPHA-01`) zmusza APIC do audytu DVS, ponownego wypchnięcia `TEN-PRODUCTION|AP-ERP-3TIER|EPG-APP` (`vlan-1102`) i wyczyszczenia błędów `F1230` bez odtwarzania całego DVS. Dopytanie: A jeśli sam DVS został przypadkowo skasowany w vCenter? Wypchnij go ponownie z APIC (`Inventory Sync` / ponowna rejestracja `vmmCtrlrP`) i podepnij `vmnic` hostów ESXi z kopii zapasowej DVS.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas incydentu P1 jeden z interfejsów FW-ALPHA-HA ulega degradacji, powodując okresowe timeouty sond IPSLA i falowanie ruchu PBR w całym DC-ALPHA. Jakie działania natychmiastowe i długofalowe podejmiesz?',
          a: 'B1-B2: Natychmiast odizoluj zdegradowany węzeł (wykonaj kontrolowany failover HA `FW-ALPHA-HA` na zdrową jednostkę zapasową) i skoryguj timery IPSLA, aby skoki CPU nie powodowały flapów PBR; jeśli przywrócenie FW zawiedzie i ryzyko biznesowe na to pozwala, wykonaj tymczasowe obejście przez `vzRsSubjGraphAtt`. Szczegóły Senior: Najpierw sprawdź historię `show service redir health-group` oraz stan HA `FW-01` vs `FW-02` i przełącz rolę aktywną na zdrowy węzeł dla ustabilizowania `10.10.250.10`. Długofalowo: (1) ustaw wyważone timery `ipslaMonitoringPol` (np. `3 x 5s = 15s` zamiast agresywnych `1s`, które flapują przy pikach IPS/logowania na NGFW), (2) odseparuj interfejsy danych/LACP od zarządzania, i (3) spisz z zespołem bezpieczeństwa Runbook określający warunki awaryjnego obejścia PBR. Dopytanie: Dlaczego subsekundowe ICMP IPSLA szkodzą NGFW? Wiele zapór limituje odpowiedzi ICMP control-plane pod obciążeniem, wywołując fałszywe przełączenia PBR!',
          difficulty: 'Architecture Defense'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kompleksowa diagnostyka VMM DVS Sync, brakującego VLAN oraz asymetrycznych zrzutów PBR',
        objectives: [
          'Zastosować 4-warstwowy lejek diagnostyczny (`faultInst` -> `show vlan extended`/`lldp` -> `show service redir` -> `ELAM`).',
          'Empirycznie udowodnić, czy utrata pakietów zachodzi w TCAM ACI PBR, czy wewnątrz `FW-ALPHA-HA`.'
        ],
        steps: [
          'Wykonaj `moquery -c faultInst` filtrując `F0126` i `F0467` na `APIC-ALPHA-01`, aby wykluczyć awarie kontrolera VMM lub puli VLAN.',
          'Sprawdź `show vlan extended`, `show lldp neighbors` oraz `show service redir health-group` na `Node 111` i `Node 115`.',
          'Zasymuluj przechwycenie CloudScale `tah elam` na `Node 111` dla `10.101.1.10 -> 10.102.1.10:8443`, potwierdzając przepisanie `DstMAC` `00:50:56:fa:01:10` i odwrotną symetrię `APP -> WEB` `redir`.'
        ]
      }
    }
  );
})();
