window.LEARNING_I18N = window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };

window.LEARNING_I18N.uk.vendors['core-engineering'] = {
  name: 'Базова та міжвендорна інженерія',
  tagline: 'Комутація, OSPF/BGP/EVPN, темне волокно та оптика, Wi-Fi 7/8, Zero Trust, спостережуваність, автоматизація та гібридна хмара',
  versionFocus: 'Стандарти RFC · Оптика 400G/800G · Wi-Fi 7/8 (802.11be/bn) · Телеметрія gNMI · Python/NetBox IaC (2026–2027)',
  categories: {
    'switching-l2-resilience': {
      name: 'Комутація та відмовостійкість Layer 2',
      summary: 'Безпетлеві топології Layer 2, збіжність RSTP/MSTP, LACP і Multi-Chassis LAG (MLAG/vPC/VSX), Q-in-Q, FHRP проти Anycast Gateway та безпека L2 на швидкості лінії включно з MACsec.'
    },
    'routing-ospf-bgp-evpn': {
      name: 'Маршрутизація — OSPF, BGP та EVPN-VXLAN',
      summary: 'Скінченні автомати станів OSPF, LSA та діагностика відмов суміжності; 13-кроковий вибір маршруту BGP, спільноти та RPKI ROV; оверлейні фабрики MP-BGP EVPN-VXLAN.'
    },
    'dark-fiber-optics': {
      name: 'Темне волокно та оптичні мережі',
      summary: 'Майстерність фізичного рівня: фізика OS2 проти OM3/OM4/OM5, трансивери 10G–800G (SR/LR/ER/ZR+/BiDi), CWDM/DWDM/ROADM/EDFA, діагностика низької RX-потужності й OTDR та захист <50 мс.'
    },
    'security-zero-trust': {
      name: 'Мережева безпека та архітектура Zero Trust',
      summary: 'Макросегментація (VRF/VLAN/Zone), мікросегментація (SGT/EVPN-GBP/хостові агенти), stateful проти stateless ACL, ZTNA та конвергенція SASE (NIST SP 800-207).'
    },
    'monitoring-observability': {
      name: 'Моніторинг, аналіз пакетів та спостережуваність',
      summary: 'Глибокий аналіз пакетів у Wireshark (ретрансмісії TCP, Zero Window, PMTUD, TLS 1.3) та сучасна потокова телеметрія gNMI/OpenConfig проти застарілого опитування SNMP/SolarWinds/PRTG.'
    },
    'network-automation-iac': {
      name: 'Автоматизація мереж та Infrastructure as Code',
      summary: 'Автоматизація на Python (Netmiko, Scrapli, NAPALM, Nornir), колекції Ansible Network, API NETCONF/RESTCONF/REST, NetBox як Source of Truth та GitOps CI/CD валідація.'
    },
    'cloud-hybrid-connectivity': {
      name: 'Хмарна та гібридна зв’язність',
      summary: 'Маршрутизація BGP у AWS (VPC, Transit Gateway, Direct Connect, GWLB) та Azure (Virtual WAN, ExpressRoute, Azure Route Server), гібридний SD-WAN/IPsec і симетричне вбудовування хмарних NVA-фаєрволів.'
    },
    'wireless-rf': {
      name: 'Бездротові мережі та архітектура Wi-Fi 7/8',
      summary: 'Повна еволюція 802.11 від класичного 802.11 до Wi-Fi 7 (802.11be) та Wi-Fi 8 (802.11bn UHR), внутрішня механіка MU-MIMO/OFDMA/MLO/BSS Coloring, фізика CSMA/CA (CCA/NAV/EDCA) та міжвендорне CLI-налаштування.'
    },
    'multi-vendor-cli-reference': {
      name: 'Довідник CLI-команд 15 вендорів (Switching, NOS, NGFW, ADC, DDI, SASE)',
      summary: 'Порівняльні операційні шпаргалки CLI (300 робочих команд) для 10 платформ комутації/NOS та 5 платформ NGFW, ADC, DDI і Cloud SASE.'
    }
  },
  subcategories: {
    'stp-rstp-mstp': {
      name: 'Збіжність STP, RSTP та MSTP',
      summary: 'Механіка виборів Bridge ID, синхронізація Proposal/Agreement у RSTP, шторми TCN з unicast-флудінгом та регіони MSTP.'
    },
    'l2-loop-protection': {
      name: 'Запобігання петлям L2 та захист лінків',
      summary: 'Захист топологій L2 за допомогою BPDU Guard, Root Guard, Loop Guard, UDLD/BFD, Storm Control та автоматичного відновлення Err-Disable.'
    },
    'lag-mlag-architecture': {
      name: 'Агрегація лінків та Multi-Chassis LAG',
      summary: 'Узгодження LACP (802.3ad/802.1AX), хешування потоків і поляризація, архітектури MLAG/vPC/VSX з двома площинами керування та запобігання split-brain.'
    },
    'vlans-qinq-fhrp': {
      name: 'VLAN, 802.1Q, Q-in-Q та FHRP',
      summary: 'Тегування IEEE 802.1Q, ризики Native VLAN, провайдерське тегування 802.1ad Q-in-Q та порівняння HSRP, VRRP і Distributed Anycast Gateway.'
    },
    'l2-security-macsec': {
      name: 'Безпека Layer 2 та MACsec (802.1AE)',
      summary: 'Тріада безпеки першого хопу (DHCP Snooping, DAI, IP Source Guard), Port Security та лінійне шифрування IEEE 802.1AE MACsec.'
    },
    'ospf-deep-dive': {
      name: 'Глибокий розбір OSPF та діагностика суміжності',
      summary: 'Скінченний автомат OSPFv2/v3, вибори DR/BDR, типи областей та LSA 1–5/7, пастки Reference Bandwidth, безпетлева редистрибуція та точні причини збоїв суміжності.'
    },
    'bgp-deep-dive': {
      name: 'Глибокий розбір BGP, вибір маршруту та RPKI',
      summary: 'Механіка iBGP проти eBGP, 2/4-байтові ASN, 13-кроковий алгоритм вибору шляху, спільноти BGP (Standard/Extended/Large), валідація RPKI та Graceful Restart.'
    },
    'evpn-vxlan-overlay': {
      name: 'Оверлейна архітектура EVPN-VXLAN',
      summary: 'Розділення Underlay/Overlay, інкапсуляція VXLAN, типи маршрутів MP-BGP EVPN 1–5, Asymmetric проти Symmetric IRB, L2VNI/L3VNI та Distributed Anycast Gateway.'
    },
    'fiber-physics-standards': {
      name: 'Фізика оптоволокна та стандарти кабелів',
      summary: 'Геометрія серцевини OS2 (SMF) проти OM3/OM4/OM5 (MMF), модова проти хроматичної дисперсії та втрати полірування UPC проти APC.'
    },
    'optical-transceivers-reach': {
      name: 'Оптичні трансивери та стандарти дальності (10G–800G)',
      summary: 'Оптика SR, LR, ER, ZR/ZR+, форм-фактори SFP+/SFP28/QSFP28/QSFP-DD/OSFP, PAM4/RS-FEC, одноволоконний BiDi WDM та breakout-кабелі.'
    },
    'dark-fiber-cwdm-dwdm': {
      name: 'Темне волокно, CWDM та DWDM інженерія',
      summary: 'Масштабування ємності орендованого темного волокна: пасивний CWDM проти сітки ITU DWDM, втрати Mux/Demux, ROADM, EDFA, OSNR та компенсація дисперсії.'
    },
    'optical-diagnostics-otdr': {
      name: 'Оптична діагностика та пошук причин низького RX',
      summary: 'Аналіз телеметрії DOM/DDM, забруднення торців конекторів, втрати на макровигинах, патч-панелі, інтерпретація рефлектограм OTDR та деградація лазера.'
    },
    'optical-redundancy-protection': {
      name: 'Фізичне оптичне резервування та захист <50 мс',
      summary: 'Диверсифікація кабельних трас і SRLG, Optical Line Protection (OLP), відмовостійкість LACP + BGP multipath та виявлення збоїв BFD менш ніж за 50 мс.'
    },
    'segmentation-ztna-sase': {
      name: 'Сегментація, мікросегментація, ZTNA та SASE',
      summary: 'Перехід від периметрової моделі до Zero Trust за NIST SP 800-207, ідентифікаційного проксі ZTNA, точок присутності SASE та східно-західної мікросегментації.'
    },
    'wireshark-packet-analysis': {
      name: 'Глибокий аналіз пакетів у Wireshark',
      summary: 'Фільтри захоплення (BPF) проти фільтрів відображення, механіка TCP-ретрансмісій, зависання Zero Window, чорні діри PMTUD та діагностика TLS handshake.'
    },
    'telemetry-snmp-gnmi': {
      name: 'SNMPv3, IPFIX та потокова телеметрія gNMI',
      summary: 'Обмеження опитування SolarWinds/PRTG проти сучасної спостережуваності: SNMPv3 AuthPriv, NetFlow/IPFIX, потокова телеметрія gNMI/OpenConfig та Syslog TLS.'
    },
    'python-netbox-cicd': {
      name: 'Python, Ansible, API та NetBox GitOps',
      summary: 'Вибір інструментів від SSH CLI (Netmiko/Scrapli) до модельних API (NETCONF/RESTCONF), багатопотоковості Nornir, NetBox SoT та CI/CD конвеєрів Batfish/pyATS.'
    },
    'aws-azure-hybrid-cloud': {
      name: 'AWS, Azure та гібридна архітектура NVA',
      summary: 'Корпоративні мультирегіональні хмарні магістралі: TGW проти Azure vWAN, BGP-механіка Direct Connect проти ExpressRoute, Route Server та вбудовування NVA-фаєрволів.'
    },
    'wifi-standards-phy': {
      name: 'Еволюція стандартів Wi-Fi, MU-MIMO, OFDMA та MLO',
      summary: 'Усі стандарти IEEE 802.11 від 1997 року до Wi-Fi 7 (802.11be) і Wi-Fi 8 (802.11bn UHR), а також глибока механіка PHY/MAC для MU-MIMO, OFDMA, Beamforming, BSS Coloring і MLO.'
    },
    'wifi-csmaca-vendor-tuning': {
      name: 'Фізика ефіру CSMA/CA та міжвендорне CLI-налаштування',
      summary: 'Чому Wi-Fi використовує CSMA/CA замість CSMA/CD, механіка CCA-SD/CCA-ED/NAV/RTS-CTS, черги WMM EDCA, Hidden/Exposed Nodes та CLI Cisco/Aruba/FortiAP/Mist/XIQ.'
    },
    'cli-ref-switching-nos': {
      name: 'Корпоративні та ЦОД-комутатори / NOS (10 вендорів)',
      summary: 'Базові 20-командні операційні набори для кампусних і дата-центрових комутаторів: Cisco, Fortinet, HPE Aruba, Extreme, Ubiquiti, Juniper, Arista, NVIDIA Cumulus, Nokia SR Linux та Huawei VRP.'
    },
    'cli-ref-security-adc-sase': {
      name: 'NGFW, ADC, DDI та Cloud SASE CLI (5 вендорів)',
      summary: 'По 20 базових діагностичних та операційних CLI-команд для Palo Alto PAN-OS, Check Point Gaia, F5 BIG-IP TMOS, Infoblox NIOS та Zscaler ZPA / Cloud Connector.'
    }
  },
  topics: {
    'stp-rstp-mstp-deep-dive': {
      title: 'Архітектура STP, RSTP і MSTP, вибори Root Bridge та шторми TCN',
      overview: 'Навіть у сучасних фабриках leaf-spine та кампусних мережах Spanning Tree залишається критичним запобіжником Layer 2 від помилок фізичного кросування або невірної конфігурації периферійного обладнання. Senior-інженер повинен розуміти не лише розміщення Root Bridge, а й чому таймери 802.1D ламають сучасні сервіси, як Proposal/Agreement у 802.1w забезпечує субсекундну синхронізацію, як TCN спричиняють масове очищення MAC-таблиць із unicast-флудінгом і як MSTP 802.1s масштабується у мультивендорних кампусах.',
      keyConcepts: [
        { term: 'Bridge ID (BID) та вибори Root Bridge', detail: 'BID = 2-байтний Bridge Priority (крок 4096 + 12-бітний Extended System ID / VLAN ID) + 6-байтна Base MAC-адреса. Перемагає найменший BID. Детермінований дизайн фіксує Primary Root на 4096 і Secondary Root на 8192 на комутаторах ядра/агрегації.' },
        { term: 'Ролі та стани портів RSTP', detail: 'Ролі: Root (найкращий шлях до Root), Designated (пересилання в сегмент), Alternate (резервний шлях до Root), Backup (резервний порт у спільному сегменті). Стани спрощено до Discarding, Learning, Forwarding.' },
        { term: 'Синхронізація Proposal / Agreement', detail: 'На двоточкових full-duplex лінках RSTP замінює 30-секундне очікування Listening+Learning явним рукостисканням: Designated-порт надсилає Proposal, сусідній комутатор блокує всі не-edge Designated-порти (sync), відповідає Agreement і миттєво переводить Root Port у Forwarding.' },
        { term: 'Шторм TCN та Unicast-флудінг', detail: 'У RSTP TC BPDU генерується лише при переході не-edge порту у стан Forwarding (а не при падінні лінку). Отримання TC очищає MAC-адреси на всіх інших портах (крім edge-портів і порту отримання), викликаючи тимчасовий unknown unicast flooding по всьому VLAN.' },
        { term: 'Регіони MSTP та CIST/IST', detail: 'Комутатори належать до одного MST-регіону ЛИШЕ за повного збігу трьох атрибутів: Region Name, Revision Number та MD5-дайджесту таблиці відповідності VLAN-до-Instance. Якщо відрізняється бодай один байт, формується межа CST (Instance 0).' }
      ],
      architectureDetails: [
        'Тай-брейки вибору шляху: (1) Найменший Root Bridge ID, (2) Найменша сукупна Root Path Cost (32-бітний метод `long`: 2000 для 10G, 200 для 100G, 20 для 1T; уникайте 16-бітного `short`, що насичується на 10G!), (3) Найменший Sender BID, (4) Найменший Sender Port ID, (5) Найменший Local Port ID.',
        'Edge-порти (PortFast / admin-edge): Усі порти доступу до кінцевих хостів ОБОВ’ЯЗКОВО мають бути edge-портами, щоб перепідключення ноутбуків, сон/пробудження чи PXE-завантаження не генерували TCN по всьому кампусу.',
        'Міжвендорна сумісність MSTP: Cisco PVST+/Rapid-PVST надсилає per-VLAN BPDU на `01:00:0c:cc:cc:cd`, тоді як стандартні RSTP/MSTP використовують `01:80:c2:00:00:00`. Завжди стандартизуйте 802.1s MSTP або RPVST+ свідомо — не змішуйте їх без узгодженої межі VLAN 1.',
        'Сучасний кампусний підхід: Зменшуйте радіус ураження STP, переносячи Layer 3 на рівень доступу/агрегації (Routed Access) або термінуючи L2 у фабриках EVPN-VXLAN, залишаючи RSTP + BPDU Guard лише на edge-портах хостів.'
      ],
      cliTitles: [
        'Детермінована конфігурація MSTP ядра та edge-портів',
        'Еквівалентна конфігурація MSTP та edge-портів на AOS-CX'
      ],
      comparisonTable: {
        title: 'Порівняння протоколів сімейства Spanning Tree',
        headers: ['Характеристика', 'STP (802.1D)', 'RSTP (802.1w)', 'Rapid-PVST+', 'MSTP (802.1s)'],
        rows: [
          ['Час збіжності', '30–50 секунд (таймери)', '< 1 секунди (Proposal/Agree)', '< 1 секунди на VLAN', '< 1 секунди на Instance'],
          ['Кількість дерев', '1 глобальне дерево (CST)', '1 глобальне дерево', '1 дерево на VLAN (навантаження CPU)', 'N інстансів для груп VLAN'],
          ['Стани портів', 'Disabled/Blocking/Listening/Learning/Forwarding', 'Discarding / Learning / Forwarding', 'Discarding / Learning / Forwarding', 'Discarding / Learning / Forwarding'],
          ['Тригер TCN', 'Будь-який up/down -> релей до Root', 'Лише перехід не-edge порту у Forwarding', 'Лише перехід не-edge порту у Forwarding', 'Лише перехід не-edge порту у Forwarding'],
          ['Міжвендорність', 'Універсальний (застарілий)', 'Універсальний стандарт IEEE', 'Пропрієтарний Cisco та сумісні', 'Універсальний IEEE (потребує ідентичного digest)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Періодичні втрати пакетів, високе завантаження CPU на комутаторах і масовий unknown unicast flooding кожні кілька хвилин у кампусному VLAN',
          causes: [
            'Порт доступу без PortFast/admin-edge підключений до мережевої карти, док-станції або VMware vSwitch, що постійно флапає і генерує TCN BPDU.',
            'Кожен TCN скидає CAM-таблицю на всіх комутаторах цього STP-інстансу, перетворюючи unicast-потоки на broadcast до повторного вивчення MAC.'
          ],
          resolution: [
            'Виконайте `show spanning-tree detail` (IOS-XE) або `show spanning-tree mst`, перевірте лічильники «Number of topology changes» та «Last topology change».',
            'Увімкніть `portfast edge` / `admin-edge` і `bpduguard` на всіх хостових інтерфейсах доступу.'
          ]
        },
        {
          symptom: 'Неоптимальний шлях трафіку або заблоковані аплінки між двома MSTP-комутаторами з нібито однаковими інстансами',
          causes: [
            'Назва MST-регіону, номер ревізії або мапінг VLAN-до-Instance відрізняється бодай на один VLAN, що створює межу MST.',
            'На межі MST працює лише Instance 0 (CIST); VLAN в Instance 1/2 не можуть незалежно балансуватися.'
          ],
          resolution: [
            'Порівняйте `show spanning-tree mst configuration digest` на кожному комутаторі регіону.',
            'Автоматизуйте конфігурацію MST-регіону через шаблони Ansible/NetBox для уникнення дрейфу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому флап одного порту доступу може викликати затримки та unicast-флудінг по всьому кампусу, і як RSTP це вирішує?',
          a: 'Якщо порт не налаштований як edge (PortFast), кожен перехід лінку в Forwarding (або up/down у 802.1D) генерує Topology Change (TC). Комутатори очищають вивчені MAC-адреси на не-приймаючих портах, змушуючи мережу флудити unicast-трафік до повторного вивчення. Позначення порту як edge-порту повністю пригнічує генерацію TCN при підключенні чи вимкненні робочих станцій.',
          difficulty: 'Senior'
        },
        {
          q: 'Як RSTP досягає субсекундної збіжності без очікування таймерів Forward Delay?',
          a: 'На двоточкових full-duplex лінках RSTP використовує активне рукостискання Proposal/Agreement. Коли Designated-порт хоче перейти у Forwarding, він надсилає BPDU з бітом Proposal. Нижчий комутатор блокує всі свої не-edge Designated-порти (операція sync) для гарантії відсутності петлі, повертає Agreement BPDU, і обидва кінці миттєво переходять у Forwarding.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Симуляція розбіжності MSTP-регіонів та шторму TCN',
        objectives: [
          'Налаштувати 3-комутаторну топологію MSTP із детермінованим Primary/Secondary Root для Instance 1 та Instance 2.',
          'Перевірити швидкість збіжності Proposal/Agreement при падінні аплінку.',
          'Порівняти лічильники скидання MAC від TCN на звичайному та edge-порту.'
        ],
        steps: [
          'Налаштуйте спільне ім’я регіону MST, ревізію 1 і розділіть парні/непарні VLAN між Instance 1 та Instance 2 на всіх 3 комутаторах.',
          'Перевірте ідентичність `show spanning-tree mst configuration` digest на кожному вузлі.',
          'Змініть ревізію на 2 на одному комутаторі й зафіксуйте блокування на межі CIST.',
          'Поверніть ревізію 1, перезавантажте порт доступу без `portfast edge`, відстежте зростання TC у `show spanning-tree detail`, потім увімкніть `portfast edge` і переконайтеся у нульових TCN.'
        ]
      }
    },
    'l2-loop-protection-guards': {
      title: 'BPDU Guard, Root Guard, Loop Guard, UDLD та відновлення Err-Disable',
      overview: 'Самого STP недостатньо для захисту від несанкціонованих комутаторів на робочих місцях, тихих односпрямованих обривів оптоволокна чи широкомовних штормів. Senior-інженер застосовує багаторівневі механізми захисту L2 — кожен під конкретний сценарій відмови — разом із контрольованим авто-відновленням err-disable.',
      keyConcepts: [
        { term: 'BPDU Guard проти BPDU Filter', detail: 'BPDU Guard миттєво переводить edge/PortFast-порт у стан err-disabled при отриманні будь-якого BPDU. BPDU Filter на рівні інтерфейсу тихо блокує вхідні та вихідні BPDU і вимикає STP на порту — вкрай НЕБЕЗПЕЧНО, бо маскує петлі; використовуйте лише на межі з некерованим провайдером.' },
        { term: 'Root Guard', detail: 'Налаштовується на Designated-портах у бік нижчих комутаторів (distribution-to-access або клієнтські стики). При отриманні кращого BPDU порт переходить у стан Root-Inconsistent (блокування), не дозволяючи перехопити роль Root Bridge, і автоматично відновлюється після припинення кращих BPDU.' },
        { term: 'Loop Guard', detail: 'Налаштовується на не-Designated (Root/Alternate) портах. Якщо BPDU раптово зникають (наприклад, зламане приймальне волокно або завис CPU сусіда), Loop Guard не дає заблокованому Alternate-порту вичерпати MaxAge і перейти у Forwarding — переводячи його у Loop-Inconsistent.' },
        { term: 'UDLD (Unidirectional Link Detection)', detail: 'Протокол канального рівня для виявлення одностороннього фізичного зв’язку (TX працює, RX мертвий). Режим Normal сигналізує або блокує при невідповідності; Aggressive робить 8 повторів щосекунди перед переведенням порту в err-disabled.' },
        { term: 'Автоматичне відновлення Err-Disable', detail: 'Автоматично повертає в роботу порти, вимкнені через bpduguard, udld або link-flap, після таймера затримки (наприклад, 300 с). Знімає ручне навантаження при транзиєнтних збоях, миттєво блокуючи порт знову при стійкій проблемі.' }
      ],
      architectureDetails: [
        'Взаємодоповнюваність: Root Guard і Loop Guard взаємовиключні на одному порту — Root Guard ставлять на Designated-портах вниз, а Loop Guard — на Root/Alternate-портах вгору.',
        'UDLD проти Loop Guard: UDLD працює на фізичному/L2 рівні на кожному окремому фізичному лінку (ловить односторонній збій навіть усередині LACP-бандлу, де STP бачить один логічний порт!). Loop Guard працює на рівні екземпляра STP. У магістралях часто поєднують UDLD Aggressive та Loop Guard.',
        'Storm Control: Апаратні пороги для broadcast/multicast/unknown-unicast (наприклад, 5–10%) захищають CPU комутатора під час L2-петлі до спрацювання STP або захисних функцій.'
      ],
      cliTitles: ['Базовий захист периферії та ядра L2 (BPDU Guard, Loop Guard, UDLD, Err-Disable)'],
      comparisonTable: {
        title: 'Матриця механізмів захисту Layer 2',
        headers: ['Функція', 'Де застосовується', 'Тригер спрацювання', 'Результуючий стан', 'Автовідновлення?'],
        rows: [
          ['BPDU Guard', 'Порти доступу / Edge', 'Отримано будь-який BPDU', 'Err-Disabled', 'Лише з `errdisable recovery`'],
          ['Root Guard', 'Designated-порти вниз', 'Отримано кращий (superior) BPDU', 'Root-Inconsistent (Discarding)', 'Так, коли зникають кращі BPDU'],
          ['Loop Guard', 'Root / Alternate оптоволоконні аплінки', 'Зникли BPDU (сплив MaxAge)', 'Loop-Inconsistent (Discarding)', 'Так, коли BPDU відновляться'],
          ['UDLD Aggressive', 'Двоточкові волоконні лінки', 'Відсутній echo / односторонній лінк', 'Err-Disabled', 'Лише з `errdisable recovery`'],
          ['BPDU Filter (інтерфейс)', 'Недовірений стик (рідко)', 'Немає — пригнічує всі BPDU', 'Forwarding (STP вимкнено!)', 'Ні (петлі НЕ блокуються)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оптоволоконний аплінк показує UP/UP на одному комутаторі, DOWN на іншому або пропускає трафік в один бік, утворюючи тиху петлю STP',
          causes: [
            'Одна жила дуплексного LC-патчкорду зламана, забруднена або переплутана при кросуванні, утворюючи односторонній лінк.',
            'Без UDLD або таймауту LACP сторона, що лише передає, припиняє отримувати BPDU і переводить заблокований порт у Forwarding.'
          ],
          resolution: [
            'Перевірте `show udld <int>` та `show interface <int> transceiver` щодо рівня вхідного сигналу RX (-40 dBm = темно).',
            'Увімкніть `udld aggressive` і `spanning-tree loopguard` на оптичних транках; очистіть або замініть пошкоджений патчкорд.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли застосовувати Root Guard, Loop Guard і BPDU Guard, і чи можна увімкнути Root Guard і Loop Guard на одному порту?',
          a: 'BPDU Guard ставиться на хостових edge-портах для миттєвого блокування несанкціонованих комутаторів. Root Guard — на Designated-портах до нижчих комутаторів, щоб вони не перехопили Root Bridge. Loop Guard — на Root/Alternate-портах, щоб запобігти розблокуванню при зникненні BPDU через односторонній лінк. Їх не можна вмикати разом на одному інтерфейсі, бо Root Guard захищає Designated-порт, а Loop Guard — не-Designated.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Перевірка BPDU Guard, Root Guard та відновлення Err-Disable',
        objectives: [
          'Переконатися, що BPDU Guard блокує edge-порт при підключенні комутатора.',
          'Перевірити блокування нижчого комутатора з Priority 0 через Root Guard.',
          'Перевірити 30-секундне автовідновлення errdisable.'
        ],
        steps: [
          'Налаштуйте `errdisable recovery cause bpduguard` та `interval 30`.',
          'Підключіть комутатор до порту з BPDU Guard і перевірте `show interfaces status err-disabled`.',
          'Увімкніть `spanning-tree guard root` на транковому даунлінку і задайте сусіду priority 0; зафіксуйте стан `ROOT_INC` у `show spanning-tree`.'
        ]
      }
    },
    'lacp-mlag-vpc-vsx': {
      title: 'LACP (802.3ad / 802.1AX) та Multi-Chassis LAG (MLAG / vPC / VSX)',
      overview: 'Одинарні аплінки або не дають відмовостійкості, або блокуються STP. Агрегація лінків (LACP) об’єднує паралельні з’єднання в один логічний інтерфейс, а Multi-Chassis LAG (Cisco vPC, Arista MLAG, HPE Aruba VSX, Juniper MC-LAG/ESI-LAG) усуває єдину точку відмови на рівні шасі, дозволяючи серверу чи комутатору підключатися одним LACP-бандлом до двох незалежних комутаторів.',
      keyConcepts: [
        { term: 'LACP Active проти Passive та таймери', detail: 'Active ініціативно надсилає LACPDU; Passive лише відповідає. Краща практика: Active-Active з обох боків (ніколи не використовуйте статичний `mode on` у продакшені, бо при помилці патчингу виникає тиха L2-петля або блекаут). Fast LACP (1 с / таймаут 3 с) виявляє відмови за 3 с замість 90 с у Slow.' },
        { term: 'Хеш балансування та поляризація', detail: 'LACP хешує потоки per-flow (ніколи round-robin, який перемішує TCP-пакети) за 5-tuple (MAC/IP/порти). Поляризація виникає, коли сусідні рівні мережі використовують однаковий seed хешування, залишаючи половину лінків порожніми — вирішується різними hash-seed або Resilient Hashing.' },
        { term: 'MLAG / vPC / VSX — дві площини керування', detail: 'На відміну від стекування (StackWise/VSF), де два комутатори зливаються в один спільний CPU/OS (збій чи оновлення кладе обидва), MLAG/vPC/VSX зберігають ДВІ незалежні площини керування, синхронізуючи лише таблиці MAC/ARP/IGMP/LACP System-ID через ISL / Peer-Link.' },
        { term: 'Split-Brain та запобігання Dual-Active', detail: 'Якщо Peer-Link/ISL падає при живих обох комутаторах, обидва вважають партнера мертвим і продовжують пересилання з однаковим віртуальним MAC/LACP ID, спричиняючи флепінг MAC. Виділений позасмуговий Peer-Keepalive виявляє живого партнера: Secondary вимикає свої MLAG-порти, залишаючи форвардинг лише за Primary.' },
        { term: 'Правило уникнення петель Peer-Link', detail: 'Щоб не створювати петель при active-active підключенні, кадри, що прийшли через MLAG Peer-Link/ISL, ЗАБОРОНЕНО відправляти у будь-який локальний dual-homed MLAG-порт (лише в orphan-порти), крім аварійного сценарію, коли локальний порт члена MLAG впав.' }
      ],
      architectureDetails: [
        'Ризик Orphan-портів: Пристрої, підключені лише до одного комутатора MLAG-пари, називаються orphan-портами. При перезавантаженні чи ізоляції цього комутатора вони втрачають зв’язок — завжди дублюйте сервери й фаєрволи на обидва піри.',
        'Пастка L3-маршрутизації поверх vPC/MLAG: Побудова OSPF/BGP суміжності через SVI поверх MLAG Peer-Link може викликати відкидання пакетів через правило уникнення петель Peer-Link (потрібні спеціальні опції Peer-Gateway/Routed-Sync або краще — виділені P2P L3-лінки).',
        'EVPN ESI-LAG (All-Active Multihoming): Сучасна стандартизована заміна пропрієтарних MLAG/vPC/VSX. Будь-які 2–4 leaf-комутатори ділять спільний Ethernet Segment Identifier (ESI) через BGP EVPN Route Type 1 і Type 4 без фізичного кабелю Peer-Link!'
      ],
      cliTitles: ['Патерн Arista MLAG та швидких таймерів LACP'],
      comparisonTable: {
        title: 'Стекування проти MLAG (vPC/VSX) проти EVPN ESI-LAG',
        headers: ['Параметр', 'Стекування (StackWise / VSF)', 'MLAG / vPC / VSX', 'EVPN ESI-LAG (RFC 7432)'],
        rows: [
          ['Площина керування', 'Єдина спільна ОС/CPU', 'Дві незалежні площини керування', 'Незалежні площини керування (N вузлів)'],
          ['Оновлення без простою', 'Переривання трафіку (без ISSU)', 'Послідовне безшовне оновлення по черзі', 'Послідовне безшовне оновлення'],
          ['Потрібен Inter-Switch Link?', 'Виділені stack/VSF-лінки', 'Так (Peer-Link + Keepalive)', 'Виділений peer-link не потрібен'],
          ['Прив’язка до вендора', 'Ідентичні моделі одного вендора', 'Пара одного вендора', 'Мультивендорний відкритий стандарт'],
          ['Типове застосування', 'Шафи доступу кампусу', 'Ядро кампусу та 2-вузлові DC leaf-пари', 'Сучасні Spine-Leaf EVPN дата-центри']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Серверний LACP-агрегат показує лише 1 із 2 аплінків у стані Active (інший у Suspended або Individual) на парі MLAG',
          causes: [
            'Невідповідність LACP System ID між пірами MLAG (порушена синхронізація MLAG).',
            'Невідповідність параметрів Type-1 (VLAN, MTU, STP, швидкість) між портом Peer 1 і Peer 2.',
            'На одному з портів сервера налаштовано статичний режим замість LACP Active або переплутано ID порт-каналу.'
          ],
          resolution: [
            'Переконайтеся, що `show mlag` / `show vpc` / `show vsx status` звітує Active/In-Sync.',
            'Виконайте `show lacp neighbor` і `show vpc consistency-parameters interface PoX` для пошуку розбіжностей VLAN/MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть, що відбувається під час сценарію split-brain у MLAG / vPC і як Peer-Keepalive рятує мережу.',
          a: 'Якщо Peer-Link (ISL) обривається, поки обидва комутатори працюють, кожен не знає, чи партнер упав, чи лише зник лінк між ними. Без keepalive обидва залишаються Primary з однаковим віртуальним LACP System ID та Active Gateway IP, що призводить до флепінгу MAC і втрати пакетів. Позасмуговий Peer-Keepalive підтверджує, що партнер живий, після чого Secondary автоматично блокує свої MLAG-порти (залишаючи orphan-порти чи пропускаючи через Primary), повністю зберігаючи працездатність мережі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому статичний EtherChannel (`mode on`) вважається антипатерном порівняно з LACP (`mode active`)?',
          a: 'Статичний режим не має жодної перевірки рукостискання. Якщо один кабель із 4-портового бандлу помилково увімкнути в інший комутатор чи невірний VLAN, статичний агрегат продовжить слати трафік, створюючи петлю або блекаут 25% потоків. LACP обмінюється System ID і Operational Key у LACPDU і відмовляється об’єднувати невідповідні лінки.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Тестування відмови MLAG та сценарію Split-Brain',
        objectives: [
          'Побудувати пару MLAG/vPC/VSX із дубльованим нижчим комутатором на швидких таймерах LACP.',
          'Виміряти втрати пакетів при відключенні Peer-Link за живого Keepalive.'
        ],
        steps: [
          'Налаштуйте Peer-Link, Keepalive (через mgmt VRF) і дубльований Port-Channel.',
          'Запустіть безперервний пінг з хоста на SVI-шлюз.',
          'Вимкніть інтерфейси Peer-Link, залишивши Keepalive активним; переконайтеся, що Secondary перевів MLAG-порти в errdisable/suspend і трафік безперебійно йде через Primary.'
        ]
      }
    },
    'vlans-8021q-qinq-fhrp': {
      title: 'Транкінг 802.1Q, Q-in-Q (802.1ad) та FHRP (HSRP проти VRRP проти Anycast Gateway)',
      overview: 'Корпоративні мережі покладаються на ізоляцію 802.1Q VLAN, операторський Metro Ethernet використовує подвійне тегування Q-in-Q (802.1ad), а хости потребують відмовостійкого шлюзу за замовчуванням. Розуміння відмінностей між класичними FHRP (HSRP/VRRP) та Distributed Anycast Gateway — і чому накладні витрати MTU ламають Q-in-Q — є базою для старшого архітектора.',
      keyConcepts: [
        { term: 'Анатомія тега IEEE 802.1Q (4 байти)', detail: 'Вставляється між Source MAC і EtherType: 2-байтний TPID (`0x8100`) + 2-байтний TCI (3-бітний PCP CoS QoS, 1-бітний DEI, 12-бітний VID 1–4094; 0 і 4095 зарезервовані).' },
        { term: 'Native VLAN та атака Double-Tagging', detail: 'Трафік Native VLAN виходить із транку нетегованим. Невідповідність Native VLAN зшиває два різні VLAN докупи! Краща практика: призначити Native VLAN на невикористовуваний фіктивний VLAN (напр., 999) і глобально увімкнути `vlan dot1q tag native`.' },
        { term: 'Q-in-Q (802.1ad Provider Bridging)', detail: 'Додає зовнішній сервісний тег (S-TAG, TPID `0x88a8`) поверх клієнтського C-TAG (`0x8100`), дозволяючи оператору прозоро переносити до 4094 клієнтських VLAN в одному сервісному VLAN. Вимагає збільшення L2 MTU до >= 1504/1522+ (або 9000).' },
        { term: 'HSRP v2 проти VRRP v3', detail: 'HSRP — пропрієтарний протокол Cisco (Active/Standby, UDP 1985, `224.0.0.102`, преемпція за замовчуванням вимкнена). VRRP — відкритий стандарт RFC 5798 (Master/Backup, IP Proto 112, `224.0.0.18`, преемпція увімкнена, підтримує мілісекундні таймери).' },
        { term: 'Distributed Anycast Gateway', detail: 'Застосовується у EVPN-VXLAN, Aruba VSX Active Gateway та Arista VARP. Кожен leaf-комутатор володіє ТИМ САМИМ віртуальним IP та MAC шлюзу одночасно — маршрутизуючи трафік локально на вході без зайвих пересилань FHRP (тромбонінгу).' }
      ],
      architectureDetails: [
        'Узгодження FHRP + STP: Завжди розміщуйте Active HSRP / Master VRRP на тому самому вузлі, що й STP Root Bridge для відповідного VLAN; інакше трафік хостів зайвий раз перетинатиме інтер-розподільчий лінк.',
        'Відстеження аплінків (Object Tracking): Завжди налаштовуйте `track` на стан WAN/BGP/інтерфейсу (`decrement 30`), щоб маршрутизатор, який втратив аплінк до ядра, автоматично поступався роллю Active/Master резервному вузлу.',
        'L2PT (Layer 2 Protocol Tunneling): При тунелюванні клієнтських кадрів STP/CDP/LLDP через Q-in-Q оператор переписує MAC призначення на вході й відновлює на виході, щоб клієнтський STP не взаємодіяв з операторськими комутаторами.'
      ],
      cliTitles: ['Конфігурація VRRP v3 з трекінгом інтерфейсу та захищеним транком 802.1Q'],
      comparisonTable: {
        title: 'Порівняння резервування шлюзу: HSRP проти VRRP проти Distributed Anycast Gateway',
        headers: ['Критерій', 'HSRPv2', 'VRRPv3 (RFC 5798)', 'Distributed Anycast Gateway'],
        rows: [
          ['Стандартизація', 'Пропрієтарний Cisco', 'Відкритий стандарт IETF', 'RFC 9135 (EVPN) / VARP / VSX Active GW'],
          ['Модель пересилання', 'Active / Standby (1 активний)', 'Master / Backup (1 активний)', 'All-Active на кожному Leaf/Peer'],
          ['Преемпція за замовчуванням', 'Вимкнена', 'Увімкнена', 'Не застосовується (активний скрізь)'],
          ['Субсекундне перемикання', '250–750 мс із BFD', 'Нативно субсекундне / BFD', 'Миттєвий локальний форвардинг + ECMP'],
          ['Тромбонінг трафіку', 'Можливий при розбіжності з STP/vPC', 'Можливий при розбіжності з STP/MLAG', 'Відсутній (маршрутизація на першому хопі)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Великі TCP-потоки не проходять через операторський канал Q-in-Q, хоча малі ICMP-пінги працюють',
          causes: [
            'На комутаторах оператора або клієнта бракує 4+ байтів додаткового L2 MTU (1504+ байт) для одночасного C-TAG та S-TAG.',
            'PMTUD не спрацьовує, оскільки ICMP Fragmentation Needed блокується або L2-комутатори тихо відкидають завеликі кадри.'
          ],
          resolution: [
            'Перевірте канал командою `ping <ip> size 1500 df-bit`.',
            'Установіть `system mtu 9216` (або >= 1522) на всіх транкових і тунельних портах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Distributed Anycast Gateway переважає HSRP/VRRP у сучасному Spine-Leaf дата-центрі?',
          a: 'HSRP і VRRP обслуговують віртуальний IP/MAC лише на одному (або парі vPC) централізованому шлюзі. У 40-ліфовій фабриці EVPN міжпідмережевий трафік із Leaf-12 мусив би бігти через спайни до центральної пари шлюзів (тромбонінг). Із Distributed Anycast Gateway усі 40 ліфів мають ідентичні IP та MAC шлюзу локально, тому Leaf-12 маршрутизує пакет миттєво на вході.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: затримка преемпції VRRP та Object Tracking аплінку',
        objectives: [
          'Налаштувати VRRP між двома комутаторами розподілу з моніторингом аплінку.',
          'Переконатися, що preemption delay запобігає чорній дірі під час збіжності OSPF/BGP після перезавантаження.'
        ],
        steps: [
          'Налаштуйте групу VRRP 10 із пріоритетом 120 на R1 і 100 на R2.',
          'Додайте `track 1` на WAN-аплінк R1 зі зменшенням пріоритету на 30.',
          'Вимкніть WAN-аплінк R1 і перевірте перехід ролі Master до R2 менш ніж за 3 секунди.'
        ]
      }
    },
    'l2-security-dai-macsec': {
      title: 'DHCP Snooping, Dynamic ARP Inspection (DAI), IP Source Guard та MACsec (802.1AE)',
      overview: 'Без First-Hop Security (FHS) будь-який скомпрометований кінцевий пристрій може підняти нелегальний DHCP-сервер, отруїти таблиці ARP для MitM-атаки або підробити IP/MAC. На магістралях темного волокна та DCI стандарт IEEE 802.1AE MACsec шифрує кожен Ethernet-кадр на повній лінійній швидкості (10G/100G/400G) без втрат пропускної здатності та фрагментації IPsec.',
      keyConcepts: [
        { term: 'DHCP Snooping та база прив’язок', detail: 'Позначає аплінки як Trusted, а порти доступу як Untrusted. Блокує відповіді DHCP Offer/ACK/NAK з портів доступу та формує живу таблицю прив’язок (MAC -> IP -> Lease -> VLAN -> Port), на яку спираються DAI та IP Source Guard.' },
        { term: 'Dynamic ARP Inspection (DAI)', detail: 'Перехоплює всі ARP-запити й відповіді на untrusted-портах і звіряє Sender MAC-to-IP із таблицею DHCP Snooping (або статичними ARP ACL для серверів). Обмежує частоту ARP (напр., 15 pps) для захисту від ARP-флудінгу.' },
        { term: 'IP Source Guard (IPSG)', detail: 'Апаратно інсталює портові ACL, що пропускають ЛИШЕ комбінації IP/MAC із бази DHCP Snooping (або статичних прив’язок `ip source binding`), зупиняючи IP-спуфінг на рівні L2.' },
        { term: 'Port Security', detail: 'Обмежує кількість MAC-адрес на порту доступу (напр., максимум 2 для IP-телефону + ПК) із діями Shutdown, Restrict (дроп + syslog/SNMP) або Protect.' },
        { term: 'MACsec (IEEE 802.1AE та MKA 802.1X-2010)', detail: 'Забезпечує лінійну конфіденційність, цілісність і захист від повторів на L2 через GCM-AES-128/256. Ключі узгоджуються протоколом MKA через PSK (між комутаторами) або EAP-TLS (хост-комутатор). Додає 32 байти накладних витрат (16B SecTAG + 16B ICV).' }
      ],
      architectureDetails: [
        'Пастка статичних IP-хостів: Увімкнення DAI чи IPSG у VLAN із принтерами або серверами на статичних IP БЕЗ додавання `ip source binding` / `arp access-list` миттєво відріже їх від мережі, бо вони не проходили DHCP!',
        'Особливість DHCP Option 82: Комутатори часто за замовчуванням вставляють Option 82 із `giaddr=0.0.0.0`, що змушує корпоративні DHCP-релеї відкидати пакети — вимикайте `no ip dhcp snooping information option`, якщо це не вимагається NAC.',
        'WAN MACsec поверх операторського L2: Кадри MACsec використовують EtherType `0x88E5`, а MKA — EAPoL (`0x888E`) на `01:80:c2:00:00:03`, які звичайні L2-комутатори поглинають! Для операторських E-Line використовуйте WAN-MACsec або чисте темне волокно/DWDM.'
      ],
      cliTitles: ['Тріада First-Hop Security (Snooping + DAI + IPSG) та MKA MACsec між комутаторами'],
      troubleshooting: [
        {
          symptom: 'Після ввімкнення DHCP Snooping клієнти надсилають DHCP Discover, але не отримують IP-адресу',
          causes: [
            'Аплінк у бік DHCP-сервера / IP helper не позначений як `ip dhcp snooping trust`.',
            'Комутатор додав DHCP Option 82 з `giaddr=0.0.0.0`, через що апстрім-релей відкидає запит.'
          ],
          resolution: [
            'Перевірте `show ip dhcp snooping` і додайте `ip dhcp snooping trust` на всі аплінки.',
            'Вимкніть ін’єкцію Option 82 (`no ip dhcp snooping information option`), якщо вона не потрібна.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому для шифрування 100G темного волокна DCI варто обрати 802.1AE MACsec замість IPsec?',
          a: 'IPsec працює на Layer 3 із суттєвим оверхедом заголовків, ризиком фрагментації та вимагає потужних крипто-ASIC, часто знижуючи швидкість. MACsec працює апаратно в PHY/ASIC на Layer 2 на повній лінійній швидкості 100G/400G із субмікросекундною затримкою і лише 32 байтами накладних витрат, шифруючи весь трафік включно з ARP, LACP та BGP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Розгортання DHCP Snooping, DAI та IPSG зі статичними винятками',
        objectives: [
          'Налаштувати DHCP Snooping + DAI + IPSG у VLAN доступу.',
          'Перевірити блокування неавторизованого статичного IP/ARP при успішній роботі DHCP-клієнта.'
        ],
        steps: [
          'Увімкніть snooping і DAI у VLAN 10; зробіть аплінк довіреним (trusted).',
          'Отримайте адресу на клієнті через DHCP та перевірте запис у `show ip dhcp snooping binding`.',
          'Вручну змініть IP на клієнті в обхід DHCP і зафіксуйте відкидання ARP у `show ip arp inspection statistics`.'
        ]
      }
    },
    'ospf-adjacency-states-lsas': {
      title: 'Стани сусідства OSPF, вибори DR/BDR, типи областей та LSA (1–5, 7)',
      overview: 'OSPF залишається домінуючим IGP для кампусів і underlay-мереж. Senior-інженер має вільно орієнтуватися у 8 станах суміжності, розуміти, чому DROther-маршрутизатори зупиняються в 2-Way, як типи LSA 1–5 та 7 поширюються між Standard, Stub, Totally Stubby та NSSA областями, чому дефолтна Reference Bandwidth 100 Mbps ламає 10G/100G маршрутизацію та як уникати петель при редистрибуції.',
      keyConcepts: [
        { term: 'Стани сусідства OSPF (Down → Full)', detail: 'Down -> Attempt (тільки NBMA) -> Init (Hello отримано, власного RID ще нема) -> 2-Way (власний RID є в Hello сусіда; тут відбуваються вибори DR/BDR!) -> ExStart (вибір Master/Slave та seq # DBD) -> Exchange (обмін заголовками LSA) -> Loading (LSR/LSU/LSAck) -> Full (LSDB синхронізована).' },
        { term: 'Вибори DR / BDR та нормальність 2-Way', detail: 'Обираються в сегментах Broadcast/NBMA для зменшення суміжностей із O(n^2) до O(n). Перемагає найвищий пріоритет (0 = не бере участі), далі найвищий Router-ID. Вибори НЕ преемптивні! DROther залишаються у `2-WAY/DROTHER` між собою і досягають `FULL` лише з DR (`224.0.0.6`) і BDR.' },
        { term: 'Типи LSA (1, 2, 3, 4, 5, 7)', detail: 'Type 1 (Router LSA: лінки всередині області), Type 2 (Network LSA: генерується DR для багатодоступного сегмента), Type 3 (Summary LSA: ABR між областями), Type 4 (ASBR Summary: шлях до ASBR), Type 5 (External LSA: зовнішні редистрибутовані маршрути E1/E2), Type 7 (NSSA External: перетворюється на Type 5 на ABR із найвищим RID).' },
        { term: 'Типи областей (Stub, Totally Stubby, NSSA)', detail: 'Standard: пропускає 1–5. Stub: блокує 4 і 5, ABR інжектує Type 3 `0.0.0.0/0`. Totally Stubby: блокує 3, 4, 5 — лише Type 3 default! NSSA: блокує зовнішні 4/5, але дозволяє локальному ASBR генерувати Type 7. Totally NSSA: блокує 3, 4, 5 + дозволяє локальні Type 7 і Type 3 default.' },
        { term: 'Пастка Reference Bandwidth (100 Mbps за замовчуванням)', detail: 'Формула `Cost = 100 Mbps / Bandwidth`. Кожен інтерфейс >= 100 Mbps (1G, 10G, 100G, 400G) отримує вартість Cost = 1! Обов’язково задавайте `auto-cost reference-bandwidth 1000000` (1 Tbps у Mbps) однаково на ВСІХ маршрутизаторах OSPF.' }
      ],
      architectureDetails: [
        'Оптимізація Point-to-Point: Налаштовуйте `ip ospf network point-to-point` на всіх прямих P2P L3-лінках між двома маршрутизаторами. Це прибирає вибори DR/BDR, усуває Type 2 LSA і прискорює збіжність.',
        'Зовнішні метрики E1 проти E2: E2 (за замовчуванням) залишає зовнішню вартість незмінною (20) без урахування внутрішнього шляху; E1 додає внутрішню вартість OSPF — обирайте E1 за наявності кількох ASBR, щоб трафік виходив через найближчий.',
        'Запобігання петлям редистрибуції: Взаємна редистрибуція між OSPF і BGP/EIGRP на двох граничних маршрутизаторах може створити петлю (OSPF AD 110 перебиває iBGP AD 200 та EIGRP external AD 170). Тегуйте маршрути через route-map (`set tag`) і фільтруйте зворотний вхід за тегом.'
      ],
      cliTitles: ['Сучасне ядро OSPF 100G/400G та захист редистрибуції від петель'],
      comparisonTable: {
        title: 'Типи областей OSPF та фільтрація LSA',
        headers: ['Тип області', 'Type 1 і 2', 'Type 3 Summary', 'Type 4 і 5 External', 'Type 7 NSSA', 'Інжекція 0.0.0.0/0?'],
        rows: [
          ['Backbone (Area 0)', 'Так', 'Так', 'Так', 'Ні', 'Лише за налаштуванням'],
          ['Standard Area', 'Так', 'Так', 'Так', 'Ні', 'Лише за налаштуванням'],
          ['Stub Area', 'Так', 'Так', 'Блоковано', 'Ні', 'Так (Type 3 від ABR)'],
          ['Totally Stubby', 'Так', 'Блоковано (крім 0/0)', 'Блоковано', 'Ні', 'Так (Type 3 від ABR)'],
          ['NSSA', 'Так', 'Так', 'Блоковано', 'Так', 'Опційно (`default-information-originate`)'],
          ['Totally NSSA', 'Так', 'Блоковано (крім 0/0)', 'Блоковано', 'Так', 'Так (Type 3 від ABR)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік в OSPF рівномірно ділиться між резервним 1G лінком і основним 100G волокном',
          causes: [
            'Reference bandwidth залишено на дефолтному значенні 100 Mbps, через що і 1G, і 100G мають Cost=1.'
          ],
          resolution: [
            'Налаштуйте однаковий `auto-cost reference-bandwidth 1000000` (1 Tbps) на всіх вузлах домену OSPF (тоді 100G=10, 1G=1000).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стан `2-WAY/DROTHER` у сусіда OSPF є абсолютно нормальним і коли це все ж проблема?',
          a: 'У багатодоступному broadcast-сегменті повну суміжність FULL встановлюють лише з DR і BDR. Маршрутизатори DROther навмисно зупиняються в `2-WAY` один з одним, щоб не дублювати заливку LSA. Проблемою це є лише тоді, коли не вдається досягти FULL із DR/BDR або коли на двоточковому P2P-лінку помилково увімкнений режим Broadcast.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть різницю між метриками OSPF External E1 та E2 і навіщо тегувати редистрибутовані маршрути.',
          a: 'E2 не враховує внутрішню вартість до ASBR, зберігаючи сталу зовнішню метрику, тоді як E1 сумує внутрішню вартість + зовнішню, спрямовуючи трафік до найближчого ASBR. Тегування маршрутів (route-tags) унеможливлює петлі при двосторонній редистрибуції на двох граничних маршрутизаторах, блокуючи повторне потрапляння маршруту назад у початковий протокол.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія трансляції NSSA Type-7 у Type-5 та Reference Bandwidth',
        objectives: [
          'Простежити Type 7 LSA всередині NSSA і визначити, який ABR транслює їх у Type 5.',
          'Перевірити корекцію ECMP після зміни reference-bandwidth.'
        ],
        steps: [
          'Налаштуйте Area 10 як NSSA з двома ABR до Area 0.',
          'Редистрибуйте статичний маршрут на внутрішньому маршрутизаторі Area 10 і перевірте появу `O N2`/`O N1` у Area 10 та `O E2`/`O E1` у Area 0.',
          'Переконайтеся, що трансляцію Type-7 -> Type-5 виконує лише ABR із найвищим Router-ID.'
        ]
      }
    },
    'ospf-adjacency-failures': {
      title: 'Точні причини збоїв суміжності OSPF (MTU, таймери, типи мереж і RID)',
      overview: 'Один із найчастіших сценаріїв на співбесідах та в роботі NOC — діагностика, чому сусід OSPF застряг на певному стані й не доходить до FULL, або ще гірше — дійшов до FULL, але не встановив жодного маршруту в RIB! Вміння миттєво визначити причину за `show ip ospf neighbor` економить години під час аварії.',
      keyConcepts: [
        { term: '1. Невідповідність MTU (застрягання в EXSTART / EXCHANGE)', detail: 'OSPF передає значення IP MTU всередині пакетів Database Description (DBD). Якщо у сусіда A MTU 9000, а у B — 1500, Hello проходять (2-Way), після чого сесія нескінченно висить у EXSTART/EXCHANGE із ретрансмісіями DBD до скидання.' },
        { term: '2. Невідповідність Area ID (навіть не входить в Init)', detail: 'Пакети Hello містять 32-бітний Area ID. При розбіжності (напр., Area 0 проти Area 1) пакети тихо відкидаються — сусід узагалі не з’являється в таблиці `show ip ospf neighbor`.' },
        { term: '3. Розбіжність таймерів Hello / Dead', detail: 'Обидва таймери мають збігатися ТОЧНО (типово 10с/40с на Broadcast/P2P, 30с/120с на NBMA). Інакше Hello відхиляються до стану Init.' },
        { term: '4. Невідповідність типу чи ключа автентифікації', detail: 'Якщо один бік використовує MD5/HMAC-SHA-256, а інший Null або невірний Key-ID/пароль, Hello відкидаються.' },
        { term: '5. Розбіжність Network Type (Broadcast проти Point-to-Point)', detail: 'КЛАСИЧНА ПАСТКА! Broadcast (10с/40с) і Point-to-Point (10с/40с) мають ОДНАКОВІ таймери! Вони досягають стану FULL — АЛЕ Broadcast очікує Type 2 Network LSA, якого P2P не генерує, тому SPF не інсталює маршрути в таблицю маршрутизації!' },
        { term: '6. Дубльований Router-ID', detail: 'Два безпосередньо з’єднані маршрутизатори з однаковим RID відмовляються встановлювати суміжність; два віддалені вузли з однаковим RID спричиняють постійне флепінг-оновлення LSA у всій області.' },
        { term: '7. Розбіжність прапорів Stub / NSSA', detail: 'Біти E (External) та N (NSSA) в Hello Options мають збігатися. Вузол зі Standard Area і вузол зі Stub не встановлять суміжність.' },
        { term: '8. Маска підмережі, Passive-Interface та ACL', detail: 'На Broadcast-лінках мають збігатися маски підмережі. `passive-interface` пригнічує Hello. ACL або CoPP, що блокують `224.0.0.5` / `224.0.0.6` або IP Proto 89, зривають сусідство.' }
      ],
      architectureDetails: [
        'Алгоритм швидкої діагностики: (1) Перевірте `show ip ospf interface` (Area, Network Type, Timers, Passive, Auth); (2) Перевірте `show ip ospf neighbor`: пусто = Area/Timers/Auth/Mask/Stub/Passive/ACL; застрягло в INIT = односторонній multicast/ACL; застрягло в EXSTART/EXCHANGE = MTU або дубль RID; FULL, але без маршрутів = Broadcast проти Point-to-Point!',
        'Мультивендорна пастка MTU: Cisco порівнює IP MTU (1500), тоді як у Junos параметр `mtu` на фізичному інтерфейсі враховує 14-байтовий Ethernet-заголовок (`mtu 9014` дає IP MTU 9000).'
      ],
      cliTitles: ['Швидкі діагностичні команди тріажу суміжності OSPF'],
      comparisonTable: {
        title: 'Шпаргалка діагностики збоїв OSPF за станом сусіда',
        headers: ['Спостережуваний стан сусіда', 'Імовірна першопричина', 'Команда перевірки'],
        rows: [
          ['Порожньо (сусіда немає)', 'Area ID, Timers, Auth, Subnet Mask, Stub Flag, Passive-Int, ACL на Proto 89', '`show ip ospf interface` / `show ip ospf stat error`'],
          ['Застрягло в INIT', 'Односторонній зв’язок або фільтрація multicast/unicast Hello', '`ping 224.0.0.5` / packet capture'],
          ['Застрягло в 2-WAY (усі вузли)', 'На всіх роутерах виставлено `ip ospf priority 0` (DR не обрано)', '`show ip ospf interface` (Priority 0)'],
          ['Застрягло в EXSTART / EXCHANGE', 'Розбіжність IP MTU або дублікат Router-ID на лінку', 'Перевірка MTU `show ip int` / `debug ip ospf adj`'],
          ['FULL, але маршрутів у RIB немає', 'Невідповідність Network Type (Broadcast проти Point-to-Point)', '`show ip ospf interface` (Network Type)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сусід OSPF циклічно скаче між EXSTART та DOWN кожні ~40 секунд після модернізації каналу WAN',
          causes: [
            'На одному роутері налаштовано `ip mtu 9000`, а на віддаленому — `ip mtu 1500` (або проміжний оператор ріже великі DBD-пакети).'
          ],
          resolution: [
            'Вирівняйте IP MTU ідентично з обох боків (`1500` або `9000`) та перевірте `ping <peer> size <mtu> df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Сусід OSPF застряг у стані EXSTART/EXCHANGE. Яка причина №1 і чому це стається саме на цьому етапі?',
          a: 'Розбіжність IP MTU. Пакети Hello малі й легко проходять Init та 2-Way. На етапі ExStart/Exchange маршрутизатори обмінюються пакетами DBD, що містять поле MTU інтерфейсу. Якщо роутер отримує DBD з іншим MTU або завеликий DBD-пакет губиться в каналі, обмін зупиняється в ExStart/Exchange.',
          difficulty: 'Senior'
        },
        {
          q: 'Два напряму з’єднані роутери OSPF перебувають у стані FULL, але жоден не додає маршрути іншого до таблиці маршрутизації. Як це можливо?',
          a: 'Розбіжність Network Type — Broadcast на одному боці й Point-to-Point на іншому. Обидва мають однакові таймери 10с/40с і доходять до FULL, проте Broadcast-роутер шукає Type 2 Network LSA від DR, а P2P-роутер його не створює, тому SPF ігнорує ці маршрути при побудові RIB.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Відтворення та діагностика всіх 6 типових відмов OSPF',
        objectives: [
          'Відтворити розбіжності MTU, таймерів, Area, автентифікації, passive-interface та Broadcast-vs-P2P.',
          'Діагностувати кожну лише за `show ip ospf neighbor` та `show ip ospf interface`.'
        ],
        steps: [
          'Підніміть робочу P2P суміжність Area 0 між R1 і R2.',
          'Зменште IP MTU на R2 (`ip mtu 1400`) і зафіксуйте зависання в EXSTART.',
          'Поверніть MTU, перемкніть R2 на `ip ospf network broadcast` за незмінного `point-to-point` на R1; переконайтеся у стані FULL за відсутності маршрутів у `show ip route ospf`.'
        ]
      }
    },
    'bgp-attributes-path-selection': {
      title: 'iBGP проти eBGP, 2/4-байтові ASN та 13-кроковий вибір найкращого шляху BGP',
      overview: 'BGP — це маршрутна основа Інтернету, мультихмарних WAN та сучасних фабрик EVPN. На відміну від IGP, які оптимізують пропускну здатність або затримку, BGP керується політиками атрибутів. Бездоганне володіння 13-кроковим алгоритмом Best-Path, правилом split-horizon iBGP / Route Reflectors і досяжністю Next-Hop є обов’язковим для Senior Network Engineer.',
      keyConcepts: [
        { term: 'Механіка eBGP проти iBGP', detail: 'eBGP (різні AS): AD 20, дефолтний TTL=1 (потребує `ebgp-multihop` або `ttl-security` для loopback), додає локальний ASN до AS_PATH, перезаписує NEXT_HOP на себе. iBGP (та сама AS): AD 200, multi-hop за замовчуванням, НЕ змінює AS_PATH і NEXT_HOP (тому потрібен `next-hop-self`), діє правило split-horizon (маршрути від одного iBGP-піра не передаються іншому iBGP-піру без Route Reflector або Confederation).' },
        { term: '2-байтові проти 4-байтових ASN (RFC 6793)', detail: 'Класичні 16-бітні ASN (1–65535; приватні 64512–65534). Сучасні 32-бітні ASN (до 4 294 967 295; приватні 4200000000–4294967294), записуються у форматі `asplain` або `asdot`. Завжди стандартизуйте `asplain`.' },
        { term: 'Порядок вибору маршруту BGP (13 кроків)', detail: 'Попередня перевірка: Next-Hop досяжний і немає петлі AS! Далі: (1) Найвищий Weight, (2) Найвищий LOCAL_PREF (вихідна політика AS), (3) Локально згенерований, (4) Найкоротший AS_PATH, (5) Найменший Origin (IGP < EGP < ?), (6) Найнижчий MED, (7) eBGP краще за iBGP, (8) Найменша метрика IGP до NEXT_HOP, (9) [Multipath за `maximum-paths`], (10) Найстаріший eBGP-шлях, (11) Найнижчий BGP Router-ID, (12) Найкоротший Cluster-List, (13) Найменший IP сусіда.' },
        { term: 'NEXT_HOP та `next-hop-self`', detail: 'Коли граничний роутер отримує префікс через eBGP і передає його в iBGP, NEXT_HOP залишається зовнішньою IP-адресою провайдера. Якщо внутрішні вузли не знають цього /30 стику, маршрут позначається як недоступний (`inaccessible`)! Налаштуйте `next-hop-self` на ASBR.' }
      ],
      architectureDetails: [
        'Route Reflectors (RFC 4456): Усувають потребу в повнозв’язній iBGP-сітці O(n^2). RR використовують атрибути `ORIGINATOR_ID` та `CLUSTER_LIST` для захисту від петель. Розгортайте резервовані пари RR, бажано поза шляхом передачі даних (або як inline spine RR).',
        'BGP Multipath (`maximum-paths`): Дозволяє інсталювати кілька рівновартісних шляхів у FIB до кроку 8 (за збігу Weight, LP, довжини AS_PATH, Origin і MED). У фабриках eBGP spine-leaf з різними ASN на ліфах вмикайте `bgp bestpath as-path multipath-relax`.',
        'Детерміноване порівняння MED: За замовчуванням MED порівнюється лише між шляхами від ОДНОГО сусіднього AS. Вмикайте `bgp deterministic-med` для незалежності від порядку надходження маршрутів.'
      ],
      cliTitles: ['Двоканальний корпоративний стик eBGP (Local-Pref, AS-Prepend, Next-Hop-Self і Multipath)'],
      comparisonTable: {
        title: 'Область дії та призначення ключових атрибутів BGP',
        headers: ['Атрибут', 'Тип', 'Область дії', 'За замовчуванням', 'Основна роль інженерії трафіку'],
        rows: [
          ['Weight', 'Локальний для вендора', 'Лише один роутер', '32768 (локальний), 0 (отриманий)', 'Швидке локальне перевизначення'],
          ['LOCAL_PREF', 'Well-known Discretionary', 'Уся локальна AS (iBGP)', '100', 'Керує ВИХІДНИМ вибором каналу'],
          ['AS_PATH', 'Well-known Mandatory', 'Глобально (eBGP)', 'Додається локальний ASN', 'Захист від петель + керування вхідним трафіком (AS-prepend)'],
          ['MED', 'Optional Non-transitive', 'Між сусідніми AS', '0 (або метрика IGP)', 'Підказка ВХІДНОГО входу при 2 лінках до одного ISP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Маршрут BGP присутній у `show bgp ipv4 unicast` від iBGP-піра, але не має символу `>` (best) і відсутній у RIB',
          causes: [
            'IP-адреса NEXT_HOP недоступна в локальній таблиці маршрутизації (бракує `next-hop-self` на ASBR).',
            'Політика відхилення RPKI Invalid (якщо увімкнена).'
          ],
          resolution: [
            'Виконайте `show bgp ipv4 unicast <prefix>` — шукайте позначку `(inaccessible)` біля Next-Hop.',
            'Додайте `next-hop-self` на iBGP-сесіях на ASBR або пасивно анонсуйте зовнішній стик в IGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ви керуєте вихідним і вхідним трафіком у BGP при підключенні до двох різних провайдерів (ISP)?',
          a: 'Вихідний трафік повністю під нашим контролем: на вхідних маршрутах від пріоритетного ISP піднімаємо `LOCAL_PREF` (наприклад, 200 проти 100). Вхідним трафіком керувати складніше, бо рішення приймають віддалені AS: ми можемо подовжити наш `AS_PATH` на резервному каналі (`set as-path prepend`), анонсувати специфічніші `/24` через основний канал разом з агрегатом `/23` або передавати провайдеру BGP-спільноти для зниження Local-Pref на їхньому боці.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому iBGP вимагає повної сітки або Route Reflector, а eBGP — ні?',
          a: 'Захист від петель у BGP базується на перевірці власного ASN у `AS_PATH`. Оскільки iBGP-сусіди належать до однієї AS і не додають свій ASN при передачі всередині AS, `AS_PATH` не виявляє внутрішніх петель. Тому діє правило split-horizon iBGP: маршрути від iBGP не передаються іншим iBGP-пірам без Route Reflector (які додають `ORIGINATOR_ID` і `CLUSTER_LIST`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Керування Best-Path у BGP та перевірка Next-Hop-Self',
        objectives: [
          'Відтворити проблему недосяжного Next-Hop в iBGP і виправити її за допомогою `next-hop-self`.',
          'Скерувати вихідний трафік через Local-Pref, а вхідний — через AS-Path Prepending.'
        ],
        steps: [
          'Налаштуйте eBGP на ASBR1 і ASBR2 з двома ISP та iBGP із Core-R3.',
          'Перевірте `show bgp ipv4 unicast` на Core-R3 до та після ввімкнення `next-hop-self`.',
          'Задайте LP 200 на ASBR1 (in) і 2x AS-Prepend на ASBR2 (out); перевірте симетричність зворотного шляху.'
        ]
      }
    },
    'bgp-communities-rpki-graceful-restart': {
      title: 'Спільноти BGP, фільтрація маршрутів, RPKI (ROA/ROV), стани пірингу та Graceful Restart',
      overview: 'Експлуатація BGP у 2026–2027 роках виходить далеко за межі базових сесій. Інженери рівня Senior/Principal застосовують Standard, Extended і 96-бітні Large Communities для масштабованого тегування політик, впроваджують жорстку фільтрацію й RPKI ROV для блокування перехоплень маршрутів (hijacks) і налаштовують BGP Graceful Restart + BFD для безперебійних перезапусків площини керування.',
      keyConcepts: [
        { term: 'Standard, Extended та Large Communities', detail: 'Standard (RFC 1997, 32 біти `ASN:Value`, плюс `no-export`, `no-advertise`, `graceful-shutdown` RFC 8326). Extended (RFC 4360, 64 біти, Route-Targets `RT:65100:100` у MPLS/EVPN). Large Communities (RFC 8092, 96 бітів `GlobalAdmin:Local1:Local2` — ідеально для 4-байтових ASN!).' },
        { term: 'RPKI (ROA та ROV — RFC 6811 / 8210)', detail: 'Route Origin Authorization (ROA) криптографічно прив’язує префікс і max-length до авторизованого ASN у реєстрах RIR. Роутери підключаються по протоколу RTR (RFC 8210) до локального валідатора (Routinator/StayRTR/rpki-client) та позначають маршрути як Valid, NotFound або Invalid — автоматично відкидаючи Invalid.' },
        { term: 'Сувора фільтрація префіксів та Route-Maps', detail: 'Ніколи не приймайте full table або клієнтські маршрути без лімітів `maximum-prefix`, IRR/RPKI prefix-list та фільтрів Bogon/RFC1918. Забороняйте вихідний витік транзитних маршрутів, щоб не стати випадковим транзитом між двома ISP.' },
        { term: 'Скінченний автомат станів BGP (FSM)', detail: 'Idle (ініціалізація) -> Connect (TCP 179 SYN надіслано) -> Active (невдала спроба TCP, повтор/очікування) -> OpenSent (TCP встановлено, OPEN відправлено) -> OpenConfirm (обмін KEEPALIVE) -> Established (обмін UPDATE).' },
        { term: 'Graceful Restart (RFC 4724): коли допомагає, а коли подовжує чорну діру', detail: 'GR зберігає стан пересилання (FIB) в апаратних ASIC ЛИШЕ коли площина керування BGP перезапускається при справній площині даних, дозволяючи сусідам тримати маршрути як stale до `Restart Time`/`Stalepath Time` (напр., `120s`/`360s`). Це **НЕ гарантує нульової втрати пакетів**: у разі **повного падіння вузла, фізичного порту або збою data plane** застарілі маршрути в RIB/ECMP сусідів **подовжують чорну діру** до тайм-ауту! Для реальних обривів застосовуйте апаратний C-bit BFD, а для планових робіт — RFC 8326 `graceful-shutdown` (`65535:0`).' }
      ],
      architectureDetails: [
        'Graceful Shutdown (RFC 8326): Перед плановим обслуговуванням граничного маршрутизатора додайте на вихід спільноту `65535:0` (`graceful-shutdown`), щоб сусіди знизили Local-Pref до 0 і плавно переключили трафік до розриву сесії.',
        'Застрягання в Active проти Idle: Стан `Active` означає, що TCP-порт 179 не встановлюється (блокування ACL, невірний IP, забутий `update-source Loopback0` або eBGP TTL=1 без `ebgp-multihop`). Стан `Idle` зазвичай свідчить про відсутність маршруту до піра або перевищення `maximum-prefix`.',
        'BMP (BGP Monitoring Protocol, RFC 7854): Потокова передача таблиць Adj-RIB-In до та після політик у реальному часі на колектори (OpenBMP/pmacct) для миттєвого виявлення флапів і RPKI-відхилень.'
      ],
      cliTitles: ['Валідація RPKI ROV, Large Communities, Max-Prefix та Graceful Shutdown'],
      troubleshooting: [
        {
          symptom: 'BGP-пір постійно циклічно переходить між Idle та Active або зависає в OpenSent',
          causes: [
            'Зависання в Active: TCP 179 заблоковано фаєрволом/CoPP, відсутній `update-source Loopback0` або бракує `ebgp-multihop`.',
            'Розрив після OpenSent: невідповідність ASN, пароля MD5 або несумісні Address-Family capabilities (IPv4 проти EVPN).'
          ],
          resolution: [
            'Перевірте `show bgp summary` та `show bgp neighbor <ip> | include Last reset`, щоб прочитати точний код BGP NOTIFICATION (напр., Cease/Max-Prefix, Bad Peer AS).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як RPKI Route Origin Validation (ROV) захищає корпоративну мережу або оператора, і які існують 3 стани валідації?',
          a: 'RPKI криптографічно підтверджує через записи ROA, чи має право певний ASN анонсувати префікс. Роутер отримує валідовану таблицю від локального RPKI-валідатора по RTR (RFC 8210) і маркує кожен BGP-маршрут як Valid (точний збіг префікса/max-length та ASN), Invalid (префікс перетинається з ROA, але ASN чи довжина маски порушені — політика відкидає такий маршрут як hijack або помилку) або NotFound (ROA ще не опубліковано).',
          difficulty: 'Senior'
        },
        {
          q: 'Сусід BGP застряг у стані `Active`. Що насправді означає `Active` і які 4 головні причини цього?',
          a: 'Active НЕ означає робочу сесію — це означає, що роутер активно намагається встановити TCP-з’єднання на порт 179 і зазнає невдачі. Головні причини: (1) ACL/фаєрвол блокує TCP 179, (2) невірний `remote-as` або IP сусіда, (3) піринг через loopback без `update-source Loopback0`, (4) eBGP через loopback або кілька хопів без `ebgp-multihop`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Політика відхилення RPKI Invalid та BGP Graceful Shutdown',
        objectives: [
          'Налаштувати route-map, що відкидає RPKI Invalid та надає пріоритет Valid над NotFound.',
          'Перевірити плавне виведення трафіку спільнотою `graceful-shutdown` (RFC 8326).'
        ],
        steps: [
          'Підключіть лабораторний FRR/IOS-XE роутер до локального тестового сервера StayRTR/Routinator.',
          'Анонсуйте хибний префікс, що порушує тестовий ROA, і переконайтеся в його відхиленні у `show bgp ipv4 unicast`.',
          'Застосуйте `set community graceful-shutdown` у бік піра та зафіксуйте миттєве зниження Local-Pref до 0 на сусіді.'
        ]
      }
    },
    'evpn-vxlan-architecture': {
      title: 'Типи маршрутів MP-BGP EVPN 1–5, VTEP, L2VNI/L3VNI та Distributed Anycast Gateway',
      overview: 'EVPN-VXLAN — це беззаперечний стандарт 2026–2027 років для мультивендорних дата-центрів і великих кампусних фабрик. Замінюючи L2-флудінг і Spanning Tree маршрутизованим IP-андерлеєм + площиною керування MP-BGP EVPN + інкапсуляцією VXLAN UDP, фабрики горизонтально масштабуються на десятки leaf-комутаторів із детермінованим ECMP, мультитенантністю та локальною маршрутизацією Anycast.',
      keyConcepts: [
        { term: 'Розділення Underlay та Overlay', detail: 'Underlay: чиста L3 IP-фабрика Leaf-Spine (типово eBGP RFC 7938 або OSPF/IS-IS), що забезпечує досяжність loopback VTEP з ECMP і MTU >= 9216 (VXLAN додає 50–54 байти). Overlay: VXLAN-тунелі (UDP 4789), керовані MP-BGP EVPN (`l2vpn evpn`).' },
        { term: 'VTEP, L2VNI та L3VNI', detail: 'VTEP (VXLAN Tunnel Endpoint) інкапсулює/декапсулює VXLAN-пакети на Loopback-інтерфейсах Leaf-комутаторів. L2VNI відповідає L2 broadcast-домену (VLAN -> VNI). L3VNI відповідає маршрутизованому VRF тенанта (1 L3VNI на VRF) для міжпідмережевої маршрутизації Symmetric IRB.' },
        { term: 'Типи маршрутів EVPN 1–5', detail: 'Type 1 (Ethernet Auto-Discovery): швидка збіжність та aliasing для ESI all-active multihoming. Type 2 (MAC/IP Advertisement): анонс MAC + опційного IP хоста (ARP suppression і міграція /32). Type 3 (Inclusive Multicast): побудова списків розсилки BUM (Ingress Replication) на L2VNI. Type 4 (Ethernet Segment): виявлення сусідів ESI та вибори Designated Forwarder. Type 5 (IP Prefix): анонс зовнішніх/підмережевих IP-префіксів без прив’язки до MAC.' },
        { term: 'Asymmetric проти Symmetric IRB (RFC 9135)', detail: 'Asymmetric IRB: вхідний leaf маршрутизує з вихідного L2VNI одразу у цільовий L2VNI, що змушує тримати ВСІ VLAN на ВСІХ ліфах (погане масштабування). Symmetric IRB: вхідний leaf маршрутизує у спільний L3VNI тенанта, передає по фабриці з L3VNI, а вихідний leaf маршрутизує з L3VNI у цільовий L2VNI. Ліфи тримають лише локальні VLAN!' },
        { term: 'ARP Suppression та Distributed Anycast Gateway', detail: 'Кожен leaf має однаковий Anycast Gateway IP і віртуальний MAC. Оскільки маршрути Type 2 містять і MAC, і IP, вхідний leaf локально відповідає на ARP-запити (`ARP Suppression`) без розсилки BUM-трафіку через спайни.' }
      ],
      architectureDetails: [
        'Обробка BUM-трафіку: Сучасні фабрики надають перевагу Ingress Replication (EVPN Type 3) замість multicast PIM BiDir/Anycast-RP в андерлеї — це радикально спрощує експлуатацію.',
        'Мобільність MAC та виявлення дублікатів: Маршрути EVPN Type 2 містять Extended Community `MAC Mobility` зі зростаючим порядковим номером при vMotion віртуальної машини з Leaf-1 на Leaf-2. Часте перемикання (>5 разів за 180 с) активує захист Duplicate MAC для зупинки L2-петель.',
        'Інтеграція Border Leaf: Border-ліфи анонсують зовнішні маршрути через EVPN Type 5 усередині фабрики та передають VRF тенантів назовні через VRF-Lite (eBGP) до периметрових фаєрволів, WAN або хмарних шлюзів.'
      ],
      cliTitles: ['Концептуальна конфігурація EVPN-VXLAN Symmetric IRB на Leaf-комутаторі'],
      comparisonTable: {
        title: 'Довідник типів маршрутів MP-BGP EVPN (1–5)',
        headers: ['Тип маршруту', 'Офіційна назва', 'Ключові дані', 'Основне операційне призначення'],
        rows: [
          ['Type 1', 'Ethernet Auto-Discovery', 'ESI, VNI, мітка VXLAN/MPLS', 'Балансування All-Active multihoming і масове відкликання MAC'],
          ['Type 2', 'MAC/IP Advertisement', 'MAC, опційно IP, L2VNI (+L3VNI)', 'Вивчення хостів, мобільність VM, ARP suppression, /32 у Symmetric IRB'],
          ['Type 3', 'Inclusive Multicast (IMET)', 'IP вихідного VTEP, L2VNI', 'Автоматична побудова списків Ingress Replication для BUM'],
          ['Type 4', 'Ethernet Segment', 'ESI, IP вихідного VTEP', 'Виявлення ESI-пірів та вибори Designated Forwarder (DF)'],
          ['Type 5', 'IP Prefix', 'IP префікс/маска, Gateway IP, L3VNI', 'Чистий L3-анонс підмереж та 0.0.0.0/0 від Border Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'L2-трафік в одному VLAN між Leaf-1 і Leaf-2 працює, але міжпідмережева маршрутизація між ліфами зникає',
          causes: [
            'Відсутнє прив’язування L3VNI VLAN до VRF (`associate-vrf`) на одному з ліфів.',
            'MTU андерлею залишено 1500 замість >= 9216, через що VXLAN-інкапсульовані 1500-байтові пакети відкидаються.',
            'Невідповідність віртуального MAC Anycast Gateway між ліфами.'
          ],
          resolution: [
            'Перевірте `show nve vni` та `show bgp l2vpn evpn route-type 2` / `route-type 5` щодо коректних L3VNI route-targets.',
            'Протестуйте MTU між VTEP: `ping <remote-vtep> source <local-vtep> size 9000 df-bit`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте Symmetric IRB і Asymmetric IRB в EVPN-VXLAN та простежте шлях пакета через Symmetric IRB.',
          a: 'В Asymmetric IRB вхідний leaf одразу маршрутизує з вихідного L2VNI у цільовий L2VNI, тому всі ліфи змушені містити всі VLAN фабрики. У Symmetric IRB кожен leaf тримає лише локальні VLAN плюс спільний L3VNI тенанта. Вхідний leaf маршрутизує Source-L2VNI -> Tenant-L3VNI, інкапсулює у VXLAN із VNI=L3VNI та DstMAC=Router-MAC вихідного ліфа, передає через IP-андерлей, а вихідний leaf маршрутизує L3VNI -> Destination-L2VNI.',
          difficulty: 'Principal'
        },
        {
          q: 'Які типи маршрутів EVPN потрібні для базової L2+L3 комунікації з Ingress Replication і навіщо додаються Type 1 і Type 4?',
          a: 'Для базового single-homed L2+L3 достатньо Type 2 (MAC/IP хостів), Type 3 (список розсилки BUM для Ingress Replication) і Type 5 (зовнішні/підмережеві префікси). Type 1 і Type 4 додаються для ESI-LAG multihoming: Type 4 виявляє сусідів на спільному сегменті для вибору Designated Forwarder, а Type 1 забезпечує aliasing (ECMP-балансування) і миттєве масове відкликання MAC при падінні лінку.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Інспекція EVPN-VXLAN Type 2, Type 3 та Symmetric IRB',
        objectives: [
          'Перевірити досяжність VTEP в андерлеї та підтримку jumbo MTU.',
          'Дослідити маршрути BGP EVPN Type 2, 3 і 5 під час обміну трафіком та міграції хоста.'
        ],
        steps: [
          'Підніміть eBGP андерлей Spine-Leaf і сесії `l2vpn evpn` між loopback.',
          'Запустіть пінг між Host-A (VLAN 10, Leaf-1) та Host-B (VLAN 20, Leaf-2).',
          'Перегляньте `show bgp l2vpn evpn`, простеживши route-target для L2VNI (10010/10020), L3VNI (50001) і Router-MAC extended community.'
        ]
      }
    },
    'smf-vs-mmf-dispersion': {
      title: 'Фізика одномодового (OS2) проти багатомодового (OM3/OM4/OM5) волокна та дисперсія',
      overview: 'Кожен пакет спочатку проходить крізь фізику оптики, перш ніж потрапити до таблиці BGP. Розуміння того, чому 850-нм багатомодові лінки VCSEL занепадають уже після 100–400 м на швидкостях 100G/400G, чому одномодове волокно OS2 масштабується від 10 км до тисяч кілометрів і чому поєднання зеленого конектора APC із синім UPC безповоротно псує оптичний контакт, критичне для дата-центрів і метро-мереж.',
      keyConcepts: [
        { term: 'Одномодове волокно OS2 (9/125 мкм, жовта оболонка)', detail: 'Тонка серцевина 9 мкм пропускає ЛИШЕ одну моду поширення лазерного променя (1310 нм O-band / 1550 нм C-band), повністю усуваючи модову дисперсію. Типове згасання ~0.35 дБ/км на 1310 нм і ~0.22 дБ/км на 1550 нм. Стандарт для магістралей, DCI, CWDM/DWDM.' },
        { term: 'Багатомодове OM3 / OM4 / OM5 (50/125 мкм)', detail: 'Ширша серцевина 50 мкм пропускає сотні світлових мод від дешевих VCSEL 850 нм. OM3 (2000 MHz·km), OM4 (4700 MHz·km), OM5 (широкосмуговий 850–953 нм SWDM4). Обмежено ~70–150 м на 100G/400G; старий OM1 62.5 мкм повністю застарів.' },
        { term: 'Модова, хроматична та поляризаційна модова дисперсія', detail: 'Модова дисперсія: промені йдуть під різними кутами і приходять неодночасно всередині MMF (відсутня в SMF). Хроматична дисперсія (CD): різні довжини хвиль рухаються з різною швидкістю в склі (~17 пс/нм·км на 1550 нм). PMD: асиметрія волокна розщеплює поляризації на 100G+ далеких трасах.' },
        { term: 'Полірування конекторів: UPC (синій) проти APC (зелений)', detail: 'UPC (Ultra Physical Contact) має плоский/сферичний торець 0° (зворотне відбиття -50 дБ), стандарт для Ethernet SFP/QSFP. APC (Angled Physical Contact) має зріз під кутом 8° (-60..-65 дБ), стандарт для операторських DWDM і EDFA. НІКОЛИ не з’єднуйте APC із UPC!' }
      ],
      architectureDetails: [
        'Правило для нових дата-центрів (2026–2027): Прокладайте одномодові магістралі OS2 між усіма рядами, залами й будівлями; залишайте MMF OM4/OM5 лише для коротких <30 м патчів у стійці чи DAC/AOC. OS2 прозоро працює на 10G, 100G, 400G та 800G на тому самому склі.',
        'Полярність у транках MPO/MTP (Type A, B, C): Паралельна оптика 100G-SR4/400G-SR8 використовує 8/12/16-волоконні конектори MPO. Помилка полярності Type-A проти Type-B зводить TX у TX і RX у RX, даючи повну темряву на приймачі.'
      ],
      cliTitles: ['Перевірка оптичної потужності по лініях (lanes) та стану FEC на інтерфейсах'],
      comparisonTable: {
        title: 'Порівняння стандартів оптичного волокна',
        headers: ['Стандарт', 'Серцевина / Оболонка', 'Колір оболонки', 'Типова довжина хвилі', 'Дальність 100G-SR4 / DR', 'Основне застосування'],
        rows: [
          ['OM3', '50 / 125 мкм MMF', 'Блакитний (Aqua)', '850 нм', '70 м (100G-SR4)', 'Застарілі короткі лінки в ДЦ'],
          ['OM4', '50 / 125 мкм MMF', 'Блакитний / Фіолетовий', '850 нм', '100 м (100G-SR4)', 'Короткі стійкові AOC/MPO-лінки'],
          ['OM5', '50 / 125 мкм WB-MMF', 'Салатовий (Lime Green)', '850–953 нм (SWDM)', '150 м (SWDM4)', 'Повторне використання дуплексу MMF для 40G/100G'],
          ['OS2', '9 / 125 мкм SMF', 'Жовтий', '1310 нм / 1550 нм', '500 м (DR) до 80–120+ км (ZR)', 'Кампус, DCI, DWDM, темне волокно']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий лінк 100G-SR4 MPO залишається в стані down/notconnect із потужністю RX -40 dBm на всіх 4 лініях',
          causes: [
            'Невідповідність полярності MPO (Type A проти Type B патчкорду/касети), через що TX дивиться у TX.',
            'Розбіжність key-up/key-down адаптера MPO або забруднений торець MPO-конектора.'
          ],
          resolution: [
            'Перевірте TX і RX по кожній лінії (`show int trans details`) та підтвердьте пряму полярність Type-B для 40G/100G-SR4 MPO.',
            'Очистіть торці MPO спеціальним клінером і перевірте оптичним мікроскопом.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому одномодове волокно OS2 передає 400G на 80 км, тоді як багатомодове OM4 деградує вже після ~100 метрів?',
          a: 'Багатомодове волокно має широку серцевину 50 мкм, у якій світло поширюється сотнями мод різної довжини шляху. Різниця часу прибуття (модова дисперсія) розмиває високочастотні імпульси PAM4 уже на дистанції ~100 м. Волокно OS2 із серцевиною 9 мкм підтримує лише одну моду, повністю усуваючи модову дисперсію.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Розрахунок оптичного бюджету втрат траси',
        objectives: [
          'Розрахувати найгірше згасання на 12-кілометровій кампусній трасі темного волокна OS2.'
        ],
        steps: [
          'Помножте 12 км × 0.35 дБ/км (1310 нм) = 4.2 дБ згасання волокна.',
          'Додайте 4 роз’ємні з’єднання LC × 0.5 дБ = 2.0 дБ + 6 зварних стиків × 0.1 дБ = 0.6 дБ + 3.0 дБ запасу на старіння/ремонт = 9.8 дБ сумарних втрат.',
          'Звірте із бюджетом оптики 100GBASE-LR4 (~6.3–10.3 дБ) і за потреби оберіть ER4 (бюджет 18 дБ) для надійного запасу.'
        ]
      }
    },
    'transceivers-10g-400g-zr': {
      title: 'Оптичні трансивери та стандарти дальності: від 10G до 400G/800G (SR, LR, ER, ZR/ZR+, BiDi)',
      overview: 'Неправильний вибір трансивера коштує десятки тисяч доларів — або спалює фотодіод приймача на короткій дистанції! Senior-інженер повинен вільно орієнтуватися в екосистемі оптики від 10G до 400G/800G: маркуванні (SR/DR/FR/LR/ER/ZR), модуляції PAM4 проти NRZ, обов’язковому RS-FEC, одноволоконній BiDi-оптиці та когерентних плагінах 400ZR/ZR+.',
      keyConcepts: [
        { term: 'Суфікси дальності (SR, DR, FR, LR, ER, ZR/ZR+)', detail: 'SR (Short Reach, MMF 850 нм, 70–100 м), DR (Data Center Reach, SMF 500 м), FR (Far Reach, SMF 2 км), LR (Long Reach, SMF 10 км), ER (Extended Reach, SMF 30–40 км), ZR / OpenZR+ (80–120+ км когерентний DWDM у C-діапазоні 1550 нм — 400ZR вставляється напряму в порти QSFP-DD/OSFP роутера без зовнішніх транспондерів!).' },
        { term: 'Форм-фактори (парк 2026–2027)', detail: '10G: SFP+ (NRZ). 25G: SFP28 (NRZ). 100G: QSFP28 (4×25G NRZ або 1×100G-DR PAM4). 400G: QSFP-DD (8×50G PAM4, сумісний із QSFP28) та OSFP (краще тепловідведення до 20+ Вт для 400ZR+/800G). 800G: OSFP / QSFP-DD800 (8×100G PAM4).' },
        { term: 'PAM4 та корекція помилок RS-FEC', detail: 'Смуги 50G/100G використовують PAM4 (4 рівні амплітуди = 2 біти/символ), що має нижчий запас SNR порівняно з NRZ. Тому RS-FEC (CL91/CL108/CL119) є ОБОВ’ЯЗКОВИМ на 25G/100G/400G; розбіжність режимів FEC (`rs-fec` проти `none`) залишає лінк у стані DOWN!' },
        { term: 'Одноволоконна оптика BiDi (Bidirectional)', detail: 'Передає і приймає по ОДНІЙ волоконній жилі за рахунок двох довжин хвиль (напр., 1270 TX / 1330 RX на стороні A та 1330 TX / 1270 RX на стороні B). Миттєво подвоює ємність вичерпаного темного волокна — вимагає виключно парного встановлення A+B.' },
        { term: 'Breakout-кабелі та перевантаження приймача', detail: '400G-DR4 QSFP-DD може ділитися на 4×100G-DR через розгалужувач MPO-4×LC. ВАЖЛИВО: Ніколи не з’єднуйте оптику ER (40 км) чи ZR (80 км) коротким 2-метровим патчкордом без оптичного атенюатора (10–15 дБ) — потужний лазер виведе RX фотодіод з ладу!' }
      ],
      architectureDetails: [
        'IP-over-DWDM із 400ZR / OpenZR+ (OIF): Когерентні трансивери DP-16QAM 400ZR/ZR+ вставляються напряму в маршрутизатори Arista/Cisco/Juniper, видаючи перестроювані канали C-band DWDM одразу в лінійну систему OLS/ROADM без дорогих зовнішніх мукспондерів.',
        'Моніторинг Pre-FEC BER проти Post-FEC BER: На лінках PAM4/когерентних сирий Pre-FEC BER (напр., 1e-5) повністю виправляється RS-FEC до нуля некоригованих блоків Post-FEC. Зростання Pre-FEC BER (до 1e-3) заздалегідь попереджає про деградацію волокна ДО появи втрат пакетів!'
      ],
      cliTitles: ['Перевірка режиму FEC, Pre-FEC BER та когерентної DWDM-оптики 400G-ZR'],
      comparisonTable: {
        title: 'Довідник класів трансиверів, довжин хвиль і дальності',
        headers: ['Клас оптики', 'Швидкість / Форм-фактор', 'Волокно / Конектор', 'Довжина хвилі', 'Макс. дальність', 'Особливості / Застереження'],
        rows: [
          ['10GBASE-SR', '10G SFP+', 'MMF Duplex LC', '850 нм', '300 м (OM3) / 400 м (OM4)', 'Не працює по одномодовому SMF'],
          ['10GBASE-LR / BiDi', '10G SFP+', 'SMF Duplex LC (1 жила BiDi)', '1310 нм (1270/1330)', '10 км (20–40 км BiDi)', 'BiDi вимагає комплементарної пари U/D'],
          ['25GBASE-SR / LR', '25G SFP28', 'MMF / SMF Duplex LC', '850 / 1310 нм', '100 м / 10 км', 'Перевіряйте сумісність RS-FEC CL108'],
          ['100GBASE-SR4', '100G QSFP28', 'MMF MPO-12 (8 жил)', '850 нм (4×25G)', '70 м OM3 / 100 м OM4', 'Потрібна полярність MPO Type-B'],
          ['100GBASE-LR4 / CWDM4', '100G QSFP28', 'SMF Duplex LC', '1271–1331 / 1295–1309 нм', '2 км (CWDM4) / 10 км (LR4)', 'CWDM4 потребує RS-FEC'],
          ['400G-FR4 / LR4', '400G QSFP-DD / OSFP', 'SMF Duplex LC', '4×100G PAM4 CWDM', '2 км (FR4) / 10 км (LR4)', 'Високе тепловиділення (~10–12 Вт)'],
          ['400ZR / OpenZR+', '400G QSFP-DD / OSFP', 'SMF Duplex LC (DWDM)', 'Перестроювана 1550 нм', '80–120 км (ZR) / 500+ км (ZR+)', 'Когерентна DP-16QAM, потребує EDFA/OLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Оптичний лінк 25G або 100G має чудові рівні світла (-3 dBm RX/TX), проте інтерфейс залишається в стані DOWN',
          causes: [
            'Розбіжність режиму FEC (наприклад, один бік увімкнув `rs-fec`, а інший — `no-fec` чи `fc-fec`).',
            'Невідповідність швидкості/breakout або підключення 100G-CWDM4 до 100G-LR4.'
          ],
          resolution: [
            'Перевірте `show interface <int> capabilities` і `show interface <int> phy detail` з обох боків.',
            'Явно зафіксуйте однаковий FEC (`reed-solomon` / CL91/CL108) і звірте ідентичність стандарту оптики (LR4 до LR4).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Ви з’єднали два 100G-трансивери чистим патчкордом, DOM показує -2.5 dBm з обох боків, але лінк не піднімається. Які найімовірніші причини?',
          a: 'По-перше, розбіжність режимів FEC (RS-FEC увімкнено лише на одному кінці — дуже типово для 25G/100G між різними вендорами). По-друге, несумісні стандарти з різними довжинами хвиль або розбивкою смуг (напр., 100G-CWDM4 проти 100G-LR4 або 100G-DR проти 100G-FR4). По-третє, розбіжність швидкості/breakout на порту.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Аудит сумісності трансиверів та бюджету перевантаження',
        objectives: [
          'Перевірити специфікацію закупівлі оптики на помилки FEC, парності BiDi та ризик оптичного перевантаження.'
        ],
        steps: [
          'Переконайтеся, що BiDi-A (1270TX/1330RX) парується виключно з BiDi-B (1330TX/1270RX).',
          'Обчисліть необхідність 5–7 дБ атенюатора LC для оптики 40 км ER4 (+2 dBm TX, перевантаження -2 dBm) на 500-метровому лінку.',
          'Узгодьте політику RS-FEC для всіх портів 25G/100G/400G.'
        ]
      }
    },
    'cwdm-dwdm-roadm-edfa': {
      title: 'Інженерія темного волокна, CWDM та DWDM (сітка ITU, ROADM, EDFA та DCM)',
      overview: 'Коли підприємство або оператор орендує непідсвічене («темне») одномодове волокно між дата-центрами чи метро-вузлами, запуск однієї 100G сірої оптики марнує 99% ємності скла. WDM (мультиплексування за довжиною хвилі) перетворює одну пару волокон на 8–96+ незалежних оптичних каналів 100G/400G/800G.',
      keyConcepts: [
        { term: 'Пасивний CWDM (крок 20 нм, 1270–1610 нм)', detail: 'Широкий інтервал 20 нм (до 18 каналів, зазвичай 8 каналів 1470–1610 нм) з неохолоджуваними лазерами. Повна відсутність живлення на пасивних Mux/Demux! Обмеження: не підсилюється EDFA (працює поза C-band), дальність ~40–70 км через втрати Mux (~2–3.5 дБ/бік).' },
        { term: 'DWDM та сітка ITU-T G.694.1 (100 / 50 GHz / Flex-Grid)', detail: 'Щільно пакує 40, 80 або 96+ каналів у діапазон C-band 1530–1565 нм (100 GHz ≈ 0.8 нм, 50 GHz ≈ 0.4 нм, Flex-Grid по 12.5 GHz для суперканалів 400G/800G) із термостабілізованими або когерентними лазерами.' },
        { term: 'ROADM (Reconfigurable Optical Add-Drop Multiplexer)', detail: 'Використовує Wavelength Selective Switches (WSS) для віддаленого програмного додавання, виділення чи перенаправлення окремих довжин хвиль DWDM у мультисайтових кільцях без виїзду техніків.' },
        { term: 'EDFA (Erbium-Doped Fiber Amplifier) та OSNR', detail: 'Підсилює ВСІ довжини хвиль DWDM у C-band одночасно суто в оптичному домені кожні ~60–80 км без O-E-O перетворення. Компроміс: додає шум ASE, знижуючи OSNR.' },
        { term: 'Компенсація дисперсії (DCM проти когерентного DSP)', detail: 'Старі системи 10G NRZ потребували котушок DCF/DCM (~6–10 дБ втрат). Сучасна когерентна оптика 100G/400G/800G математично компенсує гігантську хроматичну дисперсію всередині DSP, роблячи фізичні DCM непотрібними (і навіть шкідливими!).' }
      ],
      architectureDetails: [
        'Пасивний DWDM DCI (< 60 км метро): Вставте 100G/400G DWDM-оптику прямо в комутатори/роутери -> підключіть до пасивного 40ch DWDM Mux/Demux (1U без живлення) -> одна пара темного волокна OS2. Сумарні втрати Mux+20 км волокна ~10 дБ легко проходять без підсилювачів!',
        'OSC (Optical Supervisory Channel): Активні DWDM-лінії використовують позасмуговий сервісний канал (1510 або 1625 нм) поза вікном EDFA для безперервної телеметрії.'
      ],
      cliTitles: ['Налаштування перестроюваного каналу DWDM та перевірка телеметрії Pre-FEC BER'],
      comparisonTable: {
        title: 'Варіанти транспорту темного волокна: Gray проти CWDM проти DWDM',
        headers: ['Параметр', 'Gray-оптика (1310/1550 нм)', 'Пасивний CWDM', 'Пасивний DWDM', 'Активний DWDM (EDFA/ROADM)'],
        rows: [
          ['Каналів на пару волокон', '1', '8–18 (крок 20 нм)', '40–96 (C-band)', '64–96+ (Flex-Grid C+L)'],
          ['Потрібне живлення на Mux?', 'Н/З', 'Ні (пасивний)', 'Ні (пасивний)', 'Так (активні шасі + EDFA)'],
          ['Підсилення EDFA?', 'Ні (1310 нм)', 'Ні', 'Так (при подальшому апгрейді)', 'Так (сотні/тисячі км)'],
          ['Типова дальність без підсилювача', '10–80 км', '40–60 км', '40–70 км', '80–2000+ км (з підсиленням)'],
          ['Найкращий сценарій', 'Одинарний кампусний лінк', 'Бюджетний 8×10G метро', 'Ефективний 400G метро DCI', 'Мультисайтовий SP / Long-haul DCI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий когерентний лінк 400ZR DWDM не синхронізується або показує високий Pre-FEC BER на старій операторській трасі',
          causes: [
            'На трасі залишився застарілий модуль фізичної компенсації дисперсії (DCM), що вносить нелінійні фазові завади і зайві втрати.',
            'Смуга фільтра старого пасивного Mux/ROADM (50 GHz) обрізає ширший спектр ~60–75 GHz сигналу 400ZR.'
          ],
          resolution: [
            'Перевірте ширину оптичного каналу фільтра (для 400ZR потрібно 75 GHz / 100 GHz Flex-Grid).',
            'Виведіть фізичні котушки DCM з оптичного тракту при міграції на когерентну оптику 100G+/400G.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому канали DWDM можна підсилювати оптично за допомогою EDFA, а канали CWDM — ні?',
          a: 'Ербієві підсилювачі (EDFA) фізично підсилюють світло лише у вікні C-band (1530–1565 нм) і частково L-band. DWDM щільно розміщує 40–96 каналів саме всередині C-band, тож один EDFA підсилює всі хвилі одразу. CWDM розносить канали з кроком 20 нм від 1270 до 1610 нм, тому більшість хвиль CWDM виходять за межі діапазону підсилення ербію.'
        }
      ],
      labExercise: {
        title: 'Проєктування бюджету та частотного плану пасивного DWDM',
        objectives: [
          'Спроєктувати пасивний 40-канальний DWDM DCI на 28-кілометровому метро-кільці.'
        ],
        steps: [
          'Порахуйте сумарні втрати: 28 км × 0.25 дБ/км (1550 нм) = 7.0 дБ + 2× Mux/Demux (по 3.5 дБ = 7.0 дБ) + 1.5 дБ на патчі/зварки + 3 дБ запас = 18.5 дБ.',
          'Переконайтеся, що бюджет когерентного 100G/400G ZR+ трансивера (24–28 дБ) із запасом перекриває 18.5 дБ без активних EDFA.'
        ]
      }
    },
    'diagnosing-low-rx-otdr': {
      title: 'Діагностика низького рівня RX: DOM/DDM, інспекція торців, радіус вигину та OTDR',
      overview: 'Коли рівень RX на корпоративному темному волокні падає з -4 dBm до -19 dBm, викликаючи помилки CRC, сплески FEC і флапи BGP, новачки одразу міняють SFP наосліп. Senior-інженер системно ізолює фізичну несправність за допомогою метрик DOM/DDM, вимірювача потужності, мікроскопа IEC 61300-3-35 та аналізу рефлектограм OTDR.',
      keyConcepts: [
        { term: 'Телеметрія DOM / DDM (SFF-8472)', detail: 'Digital Optical Monitoring звітує 5 параметрів у реальному часі: температуру, напругу, струм зміщення лазера TX Bias (зростання mA вказує на деградацію лазера!), вихідну потужність TX (dBm) і вхідну потужність RX (dBm) відносно порогів Warning/Alarm.' },
        { term: 'Брудні торці та патч-панелі (причина №1!)', detail: 'Серцевина SMF 9 мкм менша за порошинку (~10–20 мкм) або слід шкірного жиру! З’єднання нечищеного конектора вдавлює бруд у скло, створюючи 1–10+ дБ втрат і відбиття. Завжди чистіть (One-Click) і перевіряйте мікроскопом 200x/400x перед підключенням.' },
        { term: 'Макровигини та перетискання кабелю', detail: 'Згин OS2 менше мінімального радіуса (~30 мм під навантаженням) або перетягнута стяжка випускає світло з серцевини в оболонку. Характерна ознака: довша хвиля 1550 нм втрачає НАБАГАТО більше децибел на вигині, ніж 1310 нм!' },
        { term: 'Читання рефлектограм OTDR', detail: 'OTDR вимірює зворотне розсіювання Релея (дБ) за відстанню (км): (1) Плавний спад = затухання скла (~0.22–0.35 дБ/км); (2) Сходинка вниз без піку = зварний стик (~0.05–0.1 дБ); (3) Пік угору + сходинка вниз = відбивний конектор/брудний крос; (4) Величезний пік і обрив у шум = перелом волокна; (5) Стрибок втрат на 1550 нм значно більший за 1310 нм = макровигин!' },
        { term: 'Деградація лазера TX трансивера', detail: 'Якщо локальний RX низький (-20 dBm), перевірте TX Power і TX Bias на ВІДДАЛЕНОМУ кінці! Якщо віддалений TX впав до -15 dBm при високому Bias mA, помирає віддалений лазер, а не волокно.' }
      ],
      architectureDetails: [
        'Алгоритм ізоляції за 5 хвилин: (1) Перевірте DOM з ОБОХ боків (TX/RX/Bias). (2) Перевірте локальний SFP коротким чистим шлейфом (із атенюатором для ER/ZR!). (3) Почистіть та огляньте конектори на комутаторі й патч-панелі. (4) Виміряйте потужність OPM на демарку будівлі для розділення внутрішньої та операторської ділянки. (5) Зверніться до оператора по рефлектограму OTDR.',
        'Мертві зони OTDR та запусковий кабель: OTDR не бачить дефектів у перших ~10–50 м (Event/Attenuation Dead Zone) через насичення відбиття на першому роз’ємі. Завжди підключайте запускову котушку 100–500 м при знятті OTDR, щоб чітко бачити перший порт патч-панелі.'
      ],
      cliTitles: ['Команди кореляції DOM/DDM та лічильників помилок CRC'],
      comparisonTable: {
        title: 'Інтерпретація подій на рефлектограмі OTDR',
        headers: ['Сигнатура на графіку OTDR', 'Фізичний зміст', 'Типові допустимі втрати', 'Дії інженера'],
        rows: [
          ['Рівномірний похилий спад', 'Нормальне розсіювання Релея у склі', '0.22 дБ/км (1550), 0.35 дБ/км (1310)', 'Норма'],
          ['Мала сходинка вниз без піку', 'Невідбивне зварне з’єднання', '< 0.1 дБ', 'Норма до 0.15 дБ; переварити якщо > 0.3 дБ'],
          ['Пік угору + сходинка вниз', 'Відбивний конектор / патч-панель', '0.3 – 0.5 дБ', 'Почистити/інспектувати, якщо > 0.75 дБ'],
          ['Сходинка на 1550 нм набагато гірша за 1310 нм', 'Макровигин / затиснутий кабель', '0.5 – 15+ дБ', 'Знайти точний метр і звільнити затискач/стяжку'],
          ['Високий пік і різке падіння в шум', 'Обрив волокна або кінець траси', '100% втрат', 'Відправити ремонтну бригаду на точний метраж']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Лінк 10GBASE-LR показує RX Power = -21.5 dBm (Low Alarm), втрати пакетів, при цьому віддалений TX Power = -1.8 dBm',
          causes: [
            'Забруднений торець LC-конектора на комутаторі або в кросі MDF.',
            'Перегнутий патчкорд у кабельному організаторi чи притиснутий дверцятами шафи.',
            'Деградація зварного стику або частковий злам зовнішнього темного волокна.'
          ],
          resolution: [
            'Почистіть ферулу SFP і порт патч-панелі клінером та перевірте мікроскопом.',
            'Перевірте радіуси вигину патчкорду (<30 мм) або замініть його.',
            'Заміряйте рівень на демарку оптичним ватметром (OPM); якщо сигнал слабкий уже на вході від провайдера — замовте трасу OTDR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На лінку 10GBASE-LR губляться пакети, а DOM показує RX -22 dBm (норма -3 dBm). Опишіть покроковий алгоритм локалізації від комутатора до оператора.',
          a: 'Спочатку перевірю DOM з обох боків: якщо віддалений TX впав або зріс TX Bias, міняємо віддалений SFP. Якщо віддалений TX в нормі (~ -2 dBm), проблема в оптичному тракті. Перевірю CRC на порту, почищу та огляну мікроскопом патчкорд і ферулу SFP (бруд — причина №1), перевірю кабель на перетискання дверцятами/стяжками. Далі виміряю OPM на демарку будівлі, щоб розділити внутрішній кабель і зовнішнє волокно оператора; для зовнішньої лінії знімлю OTDR із запусковою котушкою, щоб точно виявити брудний крос, зварку, обрив або макровигин (де втрати на 1550 нм суттєво вищі за 1310 нм).'
        }
      ],
      labExercise: {
        title: 'Практикум діагностики порогів DOM та чутливості до макровигинів',
        objectives: [
          'Зчитати пороги Warning/Alarm SFF-8472 і виміряти втрати на вигині для 1310 нм проти 1550 нм.'
        ],
        steps: [
          'Зніміть базові показники `show int transceiver detail` (Temp, Bias mA, TX/RX dBm).',
          'Обмотайте тестовий патчкорд OS2 навколо оправлення 15 мм і порівняйте затухання на OPM для 1310 та 1550 нм.',
          'Переконайтеся, що RX Low Warning генерує syslog/SNMP trap ще до падіння інтерфейсу.'
        ]
      }
    },
    'optical-redundancy-olp-bfd': {
      title: 'Диверсифікація трас волокна, Optical Line Protection (OLP), LACP/BGP Multipath та BFD <50 мс',
      overview: 'Оренда «двох незалежних каналів темного волокна» у різних операторів не рятує, якщо обидва кабелі лежать в одній каналізації мосту чи входять у будівлю через один колодязь (спільна група ризику SRLG). Справжня відмовостійкість поєднує фізичну диверсифікацію трас із Optical Line Protection (OLP) або L3 ECMP + BFD менш ніж за 50–150 мс.',
      keyConcepts: [
        { term: 'Справжня фізична диверсифікація та аудит SRLG', detail: 'Вимагайте у провайдерів KMZ/GIS-карти трас! Перевіряйте розділення на рівні: (1) Різні вуличні колектори/мости, (2) Різні вводи в будівлю (Північ/Південь), (3) Різні стояки та кросові кімнати, (4) Різні лінійні карти і введення живлення.' },
        { term: 'Optical Line Protection (OLP)', detail: 'Апаратний оптичний перемикач 1+1 між трансивером і двома різними трасами волокна. Ділить TX-світло 50/50 (-3.5 дБ) по обох волокнах і моніторить RX на обох — механічно перемикає тракт за <15–50 мс при обриві основного волокна прозоро для L2/L3.' },
        { term: 'Active/Active LACP та BGP ECMP', detail: 'Ефективніше за OLP за ємністю: запускайте два незалежні канали 100G/400G по Північному та Південному вводах напряму в маршрутизатори ядра через L3 BGP ECMP (отримуючи 200G активної смуги замість 100G резерву).' },
        { term: 'BFD (Bidirectional Forwarding Detection — RFC 5880)', detail: 'Легковажний апаратно-розвантажуваний UDP-протокол (порт 3784) з інтервалами 50 мс × 3 = 150 мс (або 10 мс × 3 = 30 мс). Критично важливий поверх DWDM або операторських транзитних вузлів, де віддалений обрив не гасить локальне світло (відсутній LOS), через що BGP чекав би 90–180 с!' }
      ],
      architectureDetails: [
        'Пастка «тихого UP» поверх DWDM/транспорту: Якщо ваш роутер підключено до локального транспондера DWDM чи операторського NID, а екскаватор порве волокно за 10 км, локальний патчкорд між роутером і NID зберігає лазерне світло — порт роутера лишається UP/UP! Без BFD або LFPT трафік іде в чорну діру до спливу Hold Timer.',
        'Режим BFD Echo проти Asynchronous: Async обмінюється контрольними пакетами в обидва боки; Echo зациклює швидкі пакети через forwarding-plane сусіда без навантаження на його CPU.'
      ],
      cliTitles: ['Апаратний BFD <150 мс для BGP та OSPF поверх темного волокна / DWDM'],
      comparisonTable: {
        title: 'Порівняння механізмів захисту оптичних та WAN-каналів',
        headers: ['Механізм', 'Рівень', 'Час перемикання', 'Простій резервної смуги?', 'Виявляє непрямий обрив за DWDM/NID?'],
        rows: [
          ['Optical Line Protection (OLP)', 'Layer 1 оптичний', '15 – 50 мс', 'Так (резерв 1+1)', 'Так (моніторить рівень RX)'],
          ['LACP (швидкі таймери 1с/3с)', 'Layer 2', '~3 секунди', 'Ні (Active/Active)', 'Так (таймаут LACPDU)'],
          ['OSPF / BGP ECMP + BFD (50мс×3)', 'Layer 3', '~150 мс (30 мс при 10 мс)', 'Ні (Active/Active ECMP)', 'Так (наскрізна L3 перевірка)'],
          ['BGP без BFD (дефолтні таймери)', 'Layer 3', '90 – 180 секунд', 'Залежить від дизайну', 'Повільно (чекає Hold Timer!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час обриву магістрального DWDM трафік іде в чорну діру на 90+ секунд попри наявність резервного BGP-каналу',
          causes: [
            'BGP-сесія працює з дефолтними таймерами 60с/180с без BFD.',
            'Локальний транспондер DWDM тримає клієнтський інтерфейс Ethernet у стані UP при обриві на лінійному боці.'
          ],
          resolution: [
            'Увімкніть BFD (`interval 50 min_rx 50 multiplier 3`) з прив’язкою до BGP (`fall-over bfd`) та OSPF.',
            'Активуйте Link Fault Pass-Through (LFPT) на операторських NID/транспондерах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому обрив волокна за 20 км може не опустити фізичний порт вашого маршрутизатора і як гарантувати субсекундне перемикання?',
          a: 'Коли маршрутизатор підключено через локальний DWDM-мукспондер або операторський NID, локальний патчкорд між ними залишається фізично цілим і підсвіченим, навіть коли вуличне волокно перерубане (сигнал LOS не передається далі). Без BFD маршрутизація чекатиме 90–180 с до спливу BGP Hold Timer. Налаштування наскрізного BFD (наприклад, 50 мс × 3) виявляє втрату зв’язності за 150 мс і миттєво перемикає BGP/OSPF ECMP.'
        }
      ],
      labExercise: {
        title: 'Субсекундне перемикання BFD поверх проміжного L2-комутатора',
        objectives: [
          'Продемонструвати, що обрив проміжної ділянки залишає порти роутерів у стані UP/UP, і перевірити спрацювання BFD <200 мс.'
        ],
        steps: [
          'З’єднайте R1 та R2 через проміжний L2-комутатор (імітація NID/DWDM).',
          'Налаштуйте eBGP із `fall-over bfd` (50 мс × 3) на основному каналі та резервний шлях.',
          'Від’єднайте дальній лінк проміжного комутатора під час пінгу з інтервалом 10 мс і зафіксуйте перехід BGP <200 мс.'
        ]
      }
    },
    'zero-trust-microsegmentation-sase': {
      title: 'Корпоративна сегментація, мікросегментація, ACL, ZTNA та SASE (NIST SP 800-207)',
      overview: 'Сучасні кібератаки використовують плоскі внутрішні мережі для горизонтального просування (lateral movement) після компрометації одного хоста. Архітектура Zero Trust (NIST SP 800-207) скасовує неявну довіру за IP-підмережею чи фізичним місцем, вимагаючи неперервної перевірки ідентичності й стану пристрою через ZTNA/SASE для користувачів та мікросегментацію для East-West навантажень.',
      keyConcepts: [
        { term: 'Макросегментація проти мікросегментації', detail: 'Макросегментація розділяє великі середовища (Prod, Dev, PCI, IoT, Guest) за допомогою VRF, VLAN та зон NGFW. Мікросегментація ізолює окремі сервери/контейнери навіть у ОДНІЙ підмережі за допомогою TrustSec SGT, EVPN Group-Based Policy (GBP), PVLAN або хостових eBPF-агентів.' },
        { term: 'Stateless ACL проти Stateful NGFW інспекції', detail: 'ACL на комутаторах/роутерах працюють без збереження стану (у TCAM на лінійній швидкості — потребують явного дозволу зворотних ефемерних портів або ключового слова `established`). NGFW відстежують повний стан сесій, App-ID, User-ID і TLS-розшифрування.' },
        { term: 'Zero Trust Network Access (ZTNA)', detail: 'Замінює застарілі повнотунельні IPsec/SSL VPN, що відкривають доступ до цілих підмереж RFC1918. Брокери ZTNA (PDP + PEP) перевіряють MFA-ідентичність та стан EDR і проксують ЛИШЕ конкретний дозволений L7-застосунок без розкриття внутрішніх IP.' },
        { term: 'SASE (Secure Access Service Edge)', detail: 'Об’єднує мережевий доступ (SD-WAN) і хмарний стек безпеки (ZTNA, SWG, CASB, FWaaS, DLP) у глобально розподіленій хмарній мережі PoP, прибираючи повернення інтернет-трафіку філій назад у ЦОД.' }
      ],
      architectureDetails: [
        'Ключові принципи NIST SP 800-207: (1) Усі ресурси розглядаються як окремі активи; (2) Усі з’єднання захищені незалежно від розташування мережі; (3) Доступ надається на одну сесію за принципом найменших привілеїв; (4) Політика динамічно враховує ідентичність + здоров’я пристрою; (5) Безперервний моніторинг і переоцінка.',
        'Ізоляція площини керування (CoPP та OOB Mgmt VRF): Ніколи не забувайте про Zero Trust для самої інфраструктури — виносьте SSH/gNMI/RESTCONF в окремий OOB Mgmt VRF з ACL до jump-хостів та захищайте CPU комутаторів через CoPP.',
        'Різниця SSE і SASE: SSE (Security Service Edge) = хмарний стек безпеки (SWG + CASB + ZTNA + FWaaS). SASE = SSE + SD-WAN.'
      ],
      cliTitles: ['Інфраструктурний ACL з Object-Group та захист площини керування OOB'],
      comparisonTable: {
        title: 'Класичний периметровий VPN проти ZTNA / SASE',
        headers: ['Вимір', 'Класичний периметр / IPsec VPN', 'ZTNA + SASE (2026–2027)'],
        rows: [
          ['Модель довіри', 'Неявна довіра всередині корпоративної підмережі', 'Нульова довіра; перевірка особи й стану для кожної сесії'],
          ['Радіус ураження', 'Вільний рух по підмережах RFC1918', 'Ізольований доступ до конкретного L7-додатку; внутрішні IP приховані'],
          ['Маршрут трафіку', 'Заворот (hairpin) у ЦОД до центральних фаєрволів', 'Прямо до найближчої хмарної PoP SASE'],
          ['Базис політик', 'Статичні IP-адреси та порти TCP/UDP', 'IdP User/Group + стан EDR + App-ID + контекст']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Stateless ACL на комутаторі блокує зворотний HTTPS-трафік до внутрішніх клієнтів, хоча вихідний порт TCP 443 дозволено',
          causes: [
            'ACL без збереження стану не знає про відкриті сесії: зворотні пакети йдуть із source port 443 на випадкові ефемерні порти (1024–65535).'
          ],
          resolution: [
            'Додайте `permit tcp any eq 443 any established` (перевірка прапорів ACK/RST) у зворотному ACL або виносьте міжсегментний контроль на stateful NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть архітектурну різницю між традиційним IPsec VPN та ZTNA, і як SASE поєднується з SD-WAN.',
          a: 'Традиційний VPN видає віддаленому ноутбуку IP-адресу в корпоративній підмережі, надаючи L3-зв’язність, обмежену лише грубими ACL — що відкриває шлях для lateral movement при зараженні хоста. ZTNA термінує з’єднання на брокері, перевіряє ідентичність (IdP/MFA) та стан EDR-агента, і проксує доступ лише до конкретного L7-додатку без L3-маршрутизації всередину мережі. SASE об’єднує цей хмарний стек безпеки (SSE) з SD-WAN у глобальних точках присутності.'
        }
      ],
      labExercise: {
        title: 'Проєктування багаторівневої макро- та мікросегментації',
        objectives: [
          'Спроєктувати 3-рівневу сегментацію корпоративної мережі з VRF та East-West мікросегментацією.'
        ],
        steps: [
          'Виділіть окремі VRF для Corp-Users, Prod-Apps, PCI-CDE та IoT/OT.',
          'Скеруйте весь між-VRF North-South трафік через відмовостійкі NGFW з App-ID і TLS-інспекцією.',
          'Налаштуйте East-West правила всередині Prod-Apps, забороняючи веб-серверам ініціювати SSH/DB-з’єднання одне до одного.'
        ]
      }
    },
    'wireshark-tcp-tls-diagnostics': {
      title: 'Глибокий аналіз пакетів у Wireshark: TCP-ретрансмісії, Zero Window, TLS та фільтри',
      overview: 'Коли власники застосунків звинувачують мережу («все гальмує»), аналіз пакетів дає об’єктивні докази — за умови правильного вибору точки захоплення та контексту. Senior Network Engineer за допомогою Wireshark/tcpdump і лічильників інтерфейсів розмежовує втрату пакетів у транспорті (Dup ACK / Retransmissions), переповнення буфера приймача (`TCP Zero Window`), чорні діри MTU/MSS, затримки TLS і деградацію застосунку, водночас враховуючи сліпі зони одноточкових захоплень (SYN-проксі, full-proxy балансувальники, асиметрію шляхів та розсинхронізацію годинників).',
      keyConcepts: [
        { term: 'Фільтри захоплення (BPF) проти фільтрів відображення', detail: 'Фільтри BPF (`tcpdump`/`dumpcap`, напр. `host 10.1.1.5 and port 443`) працюють на рівні ядра ДО запису на диск, запобігаючи втраті пакетів на каналах 10G/100G! Фільтри відображення (`ip.addr == ... && tcp.analysis.flags`) працюють у GUI Wireshark.' },
        { term: 'TCP Retransmission проти Fast Retransmit (Dup ACK)', detail: '3+ дублікати ACK (`tcp.analysis.duplicate_ack`) з миттєвим Fast Retransmit означають одиночну втрату пакета в польоті при проходженні наступних пакетів. Ретрансмісія по таймауту RTO (пауза 200 мс – 1+ с) вказує на тяжку перевантаженість, tail-drop або флап лінку.' },
        { term: 'TCP Zero Window та Window Full (розмежування кінцевого вузла і проксі)', detail: '`TCP Zero Window` (`tcp.analysis.zero_window`) означає, що приймальний буфер TCP на стороні отримувача заповнився до 0 байтів через повільне вичитування потоком застосунку. Проте завжди перевіряйте, чи надсилає Zero Window сам бекенд-сервер, чи проміжний full-proxy балансувальник/фаєрвол, що очікує на проблемне серверне плече.' },
        { term: 'Чорна діра PMTUD та MSS Clamping', detail: 'Якщо пакети 1500B із DF=1 потрапляють у тунель IPsec/VXLAN/GRE з MTU 1400B, а фаєрвол ріже ICMP Type 3 Code 4 (Fragmentation Needed), короткі TCP SYN/ACK проходять, але передача даних зависає намертво!' },
        { term: 'Аналіз рукостискання TLS 1.2 проти TLS 1.3', detail: 'TLS 1.3 завершує рукостискання за 1-RTT і шифрує навіть сертифікат сервера! Аналізуйте незашифрований `ClientHello` SNI (`tls.handshake.extensions_server_name`), ALPN (`h2`), підтримувані версії та фатальні алерти (`tls.alert_message.desc`).' }
      ],
      architectureDetails: [
        'Одноточкове проти двоточкового захоплення (обмеження RTT): дельта між `SYN` і `SYN-ACK` на одній точці вимірює RTT лише від цієї точки до TCP-відповідача і назад — якщо на трасі є SYN-проксі, IPS або full-proxy LB, рукостискання завершиться за <2 мс попри 150 мс затримки на бекенді; на самому сервері `SYN`→`SYN-ACK` показує лише час ядра (~0 мс), тому потрібно дивитися на `SYN-ACK`→`ACK`. Затримка відповіді HTTP/SQL також включає зовнішні виклики БД і ретрансмісії. Для ізоляції ділянки використовуйте двоточкове захоплення з NTP/PTP-синхронізацією.',
        'Поради щодо SPAN / ERSPAN / EPC: локальний switch SPAN може дропати пакети при перевантаженні, спотворювати таймінги мікровсплесків і зрізати теги VLAN без `encapsulation replicate`. Використовуйте CLI `dumpcap` із кільцевим буфером на мультигігабітних дампах, щоб не втрачати фрейми.'
      ],
      cliTitles: ['Шпаргалка захоплення tcpdump та ключових display-фільтрів Wireshark'],
      comparisonTable: {
        title: 'Сигнатура у Wireshark -> Діагностика (мережа чи хост)',
        headers: ['Патерн у Wireshark', 'Джерело проблеми', 'Технічне пояснення'],
        rows: [
          ['Дельта `SYN` → `SYN-ACK` (>100 мс на клієнті без SYN-проксі)', 'Мережа / Шлях відповідача', 'Пряма+зворотна затримка траси або черги WAN (одноточковий дамп не ізолює плечі асиметрії)'],
          ['`Dup ACK` ×3 -> `Fast Retransmit`', 'Мережа / Інтерфейс', 'Втрата сегмента між відправником і отримувачем (tail-drop, CRC на оптиці, полісер); зіставте точки захоплення'],
          ['`TCP Zero Window` від сервера / LB', 'Стек отримувача / ПЗ (або Proxy)', 'Приймальний буфер повний через повільне читання ПЗ (CPU/диск/БД); перевірте, чи це бекенд, чи full-proxy LB'],
          ['`SYN` успішний, великий TLS/HTTP зависає', 'Path MTU / Тунель', 'Великі DF=1 кадри губляться на IPsec/GRE/VXLAN без ICMP Frag Needed'],
          ['Миттєвий `TCP RST` після `SYN` або `ClientHello`', 'Фаєрвол / ОС хоста', 'Порт закрито на сервері або NGFW/IPS активно скидає заборонену сесію']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі підключаються по IPsec VPN і бачать сторінку входу, але завантаження великих даних нескінченно зависає',
          causes: [
            'Чорна діра PMTUD: MTU тунелю ~1380–1420 байтів, клієнт шле 1500B DF=1, а фаєрвол блокує ICMP Type 3 Code 4.'
          ],
          resolution: [
            'Перевірте у Wireshark фільтром `ip.len > 1400` наявність безперервних ретрансмісій 1500B без ACK.',
            'Налаштуйте TCP MSS clamping (`ip tcp adjust-mss 1360`) на шлюзах тунелю та дозвольте ICMP Type 3 Code 4.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У захопленому трафіку ви бачите часті `TCP Zero Window`, а згодом `TCP Window Update`. Чи втрачає мережа пакети?',
          a: '`TCP Zero Window` надсилає сам отримувач, коли його приймальний буфер TCP заповнюється до 0 байтів через повільне вичитування даних локальним застосунком (CPU/диск/БД) — тобто сегменти фактично доходять, а не зникають у транзиті. Втім не виправдовуйте весь маршрут за однією точкою захоплення: перевірте, чи належить IP реальному бекенд-серверу, чи проміжному full-proxy балансувальнику або фаєрволу з проблемним серверним плечем, а також відсутність ретрансмісій.'
        }
      ],
      labExercise: {
        title: 'Тріаж TCP у Wireshark та верифікація MSS Clamping',
        objectives: [
          'Захопити симульований збій MTU 1400B і підтвердити зникнення `tcp.analysis.retransmission` після MSS clamping.'
        ],
        steps: [
          'Запустіть `dumpcap` при завантаженні файлу 5 МБ через тунель GRE/IPsec із MTU 1400B та заблокованим ICMP.',
          'Зафіксуйте заблоковані кадри 1514B у Wireshark.',
          'Застосуйте `ip tcp adjust-mss 1360` на тунельному інтерфейсі та переконайтеся, що опція SYN MSS змінилася на 1360 і передача завершилась миттєво.'
        ]
      }
    },
    'solarwinds-vs-gnmi-observability': {
      title: 'Опитування SolarWinds/PRTG проти сучасної спостережуваності (SNMPv3, IPFIX, gNMI/OpenConfig, Syslog TLS)',
      overview: 'Опитування лічильників інтерфейсів кожні 5 хвилин через SolarWinds або PRTG по SNMP повністю пропускає субсекундні мікросплески переповнення буферів, флепінг BGP та сплески Pre-FEC BER — водночас навантажуючи CPU комутаторів. Сучасна спостережуваність 2026–2027 переходить на push-телеметрію gRPC/gNMI з моделями OpenConfig YANG, потоки IPFIX та шифрований Syslog over TLS.',
      keyConcepts: [
        { term: 'Обмеження класичного опитування (SNMPv2c/v3 у SolarWinds/PRTG)', detail: 'Pull-модель SNMP опитує сотні OID кожні 60–300 с, усереднюючи 50-мілісекундні мікросплески у плаский графік 40% завантаження! SNMPv2c передає community відкритим текстом — якщо SNMP ще потрібен, використовуйте лише SNMPv3 `authPriv` (SHA-256 + AES).' },
        { term: 'NetFlow v9 / IPFIX (RFC 7011)', detail: 'Експортує метадані потоків (IP, порти, протокол, DSCP, ASN, байти/пакети, прапори TCP) з ASIC роутерів на колектори (Kentik/Akvorado/ElastiFlow) для аналізу East-West трафіку, DDoS та хмарного егресу.' },
        { term: 'Потокова телеметрія gNMI та OpenConfig YANG', detail: 'gRPC Network Management Interface (gNMI) використовує HTTP/2 + Protobuf over TLS (`Subscribe` RPC), щоб пристрої САМІ пушили структурований OpenConfig YANG із високою частотою (`SAMPLE` 1–10 с) або миттєво при зміні стану (`ON_CHANGE` — падіння BGP чи порту <50 мс!).' },
        { term: 'Syslog over TLS (RFC 5425)', detail: 'Замінює ненадійний відкритий UDP 514 на гарантовану взаємно автентифіковану передачу TCP/TLS порт 6514 у SIEM.' }
      ],
      architectureDetails: [
        'Сучасний стек спостережуваності: Пристрої транслюють gNMI (через `gNMIc`, Telegraf або Arista TerminAttr) у Time-Series БД (Prometheus / VictoriaMetrics / InfluxDB), а Grafana будує дашборди та шле алерти в PagerDuty/Slack.',
        'Універсальність OpenConfig: Замість підтримки 7 різних вендорних гілок SNMP MIB для BGP чи оптики DOM, OpenConfig задає єдиний стандартний шлях штибу `/interfaces/interface/state/counters` на Cisco, Arista, Juniper та Nokia.'
      ],
      cliTitles: ['Увімкнення gNMI-телеметрії over TLS, SNMPv3 AuthPriv та Syslog over TLS'],
      comparisonTable: {
        title: 'Класичне опитування SNMP проти потокової телеметрії gNMI',
        headers: ['Можливість', 'SNMPv2c/v3 (SolarWinds / PRTG)', 'gNMI + OpenConfig Streaming Telemetry'],
        rows: [
          ['Модель збору', 'Pull (колектор опитує раз на 1–5 хв)', 'Push (пристрій стрімить по gRPC HTTP/2)'],
          ['Затримка подій', 'До 5 хвилин до наступного циклу', 'Мілісекунди (підписка `ON_CHANGE`)'],
          ['Схема даних', 'Різні вендорні MIB / сирі OID', 'Суворо типізовані моделі OpenConfig YANG'],
          ['Вплив на CPU', 'Піки CPU під час масових walk-запитів', 'Низьке рівномірне навантаження protobuf'],
          ['Безпека', 'Відкритий текст (v2c) або AuthPriv (v3)', 'Вбудований TLS / mTLS поверх HTTP/2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Застосунок регулярно фіксує TCP tail-drops на початку кожної години, але SolarWinds показує лише 35% завантаження каналу',
          causes: [
            '5-хвилинне опитування SNMP усереднює трафік за 300 секунд, повністю ховаючи 500-мілісекундні мікросплески, що переповнюють дрібні буфери портів.'
          ],
          resolution: [
            'Увімкніть потокову телеметрію gNMI (1–5 с або on-change) на лічильники `out-discards` та апаратні водяні знаки черг (queue watermarks).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому потокова телеметрія gNMI з OpenConfig витісняє SNMP у сучасних мережах 100G/400G?',
          a: 'SNMP працює за моделлю pull із довгими інтервалами (1–5 хв), пропускає мікросплески, навантажує CPU при обході великих MIB-таблиць і відрізняється у різних вендорів. gNMI пушить типізовані моделі OpenConfig YANG поверх постійних TLS/HTTP2 gRPC-потоків — даючи секундну гранулярність і миттєві події `ON_CHANGE` за мілісекунди за єдиною схемою для всіх вендорів.'
        }
      ],
      labExercise: {
        title: 'Підписка на лічильники OpenConfig за допомогою gNMIc',
        objectives: [
          'Отримати та транслювати в реальному часі стан інтерфейсів і BGP із віртуального комутатора через `gnmic`.'
        ],
        steps: [
          'Увімкніть `management api gnmi` на лабораторному вузлі cEOS/IOS-XE.',
          'Запустіть `gnmic -a 10.250.0.10:6030 subscribe --path /interfaces/interface/state/counters` для спостереження за JSON-потоком.',
          'Вимкніть інтерфейс і зафіксуйте миттєве сповіщення `ON_CHANGE`.'
        ]
      }
    },
    'python-nornir-netbox-cicd': {
      title: 'Python (Netmiko, NAPALM, Nornir, Scrapli), Ansible, NETCONF/RESTCONF, NetBox та CI/CD',
      overview: 'Ручне копіювання конфігів через SSH не масштабується і породжує людські помилки. Інженери 2026–2027 років будують конвеєри Infrastructure-as-Code (IaC): описують цільовий стан у NetBox і Git, рендерять конфігурації через Jinja2, тестують у цифровому двійнику Batfish/Containerlab, розгортають атомарно через Nornir/Scrapli/Ansible/RESTCONF і запускають автоматичні пост-перевірки pyATS/pytest.',
      keyConcepts: [
        { term: 'Netmiko проти Scrapli проти NAPALM проти Nornir', detail: 'Netmiko: перевірена синхронна SSH-бібліотека (+ TextFSM/Genie). Scrapli: швидкий sync/async SSH і NETCONF із чистим транспортом. NAPALM: вендор-незалежний API (`get_bgp_neighbors()`, `compare_config()`, `commit_config()`, `rollback()`). Nornir: багатопотоковий Python-фреймворк (в рази швидший за цикли Ansible YAML на сотні пристроїв).' },
        { term: 'Колекції Ansible Network', detail: 'Декларативні YAML-плейбуки з модулями вендорів (`cisco.ios`, `arista.eos`, `arubanetworks.aoscx`, `junipernetworks.junos`) поверх `network_cli`, `httpapi` або `netconf` — зручні для стандартизованого Day-1/Day-2 комплаєнсу.' },
        { term: 'CLI-скрейпінг проти NETCONF проти RESTCONF / REST', detail: 'Парсинг CLI ламається при зміні формату виводу. NETCONF (RFC 6241, XML поверх SSH 830) дає транзакційні datastore, блокування та confirmed-commit. RESTCONF (RFC 8040, JSON поверх HTTPS 443) забезпечує легковісний RESTful доступ до YANG.' },
        { term: 'NetBox як Source of Truth (SoT)', detail: 'Центральна авторитетна БД (IPAM, стійки DCIM, кабелі, оптика, VLAN, VRF, ASN, BGP-піринги), з якої Nornir/Ansible через GraphQL/REST API генерують конфіги — мережа відображає NetBox, а не навпаки!' },
        { term: 'Мережевий CI/CD конвеєр (Pre-Flight + Post-Check)', detail: 'Git PR -> Лінтинг (yamllint/ruff) -> Генерація з NetBox -> Перевірка у Containerlab / Batfish -> Канарейкове розгортання -> Авто-верифікація pyATS/Suzieq/pytest (BGP Established, OSPF Full, 0 CRC) -> Авто-відкат при збої.' }
      ],
      architectureDetails: [
        'Ідемпотентність та виявлення дрейфу: Автоматизація має безпечно виконуватися повторно без розриву сесій. Використовуйте `napalm` diff або декларативний YANG `replace` і щоденну перевірку drift detection між реальною мережею та Git/NetBox.',
        'Керування секретами: Ніколи не зберігайте паролі TACACS/API у Git — підтягуйте їх динамічно з HashiCorp Vault, CyberArk або OIDC secrets під час виконання.'
      ],
      cliTitles: [
        'Патерн динамічного інвентаря Nornir + Scrapli + NetBox (Python)',
        'Запит операційного стану RESTCONF через curl / Python'
      ],
      comparisonTable: {
        title: 'Матриця вибору інструментів та протоколів автоматизації',
        headers: ['Інструмент / Протокол', 'Транспорт / Формат', 'Сильна сторона', 'Найкраще застосування'],
        rows: [
          ['Netmiko / Scrapli', 'SSH CLI (+ async у Scrapli)', 'Працює на будь-яких старих і нових ОС', 'Швидкий тріаж та неструктурований CLI'],
          ['NAPALM', 'SSH / eAPI / NETCONF', 'Уніфіковані геттери + `compare/commit/rollback`', 'Мультивендорний пуш конфігів із diff та відкатом'],
          ['Nornir', 'Багатопотоковий Python', 'У 100 разів швидший за Ansible на 500+ вузлах', 'Масштабна оркестрація та інтеграція з NetBox'],
          ['Ansible Collections', 'Декларативний YAML', 'Низький поріг входу; ідемпотентні модулі', 'Стандартизований Day-1/Day-2 комплаєнс та CI'],
          ['NETCONF / RESTCONF', 'XML (SSH 830) / JSON (HTTPS)', 'Валідовані YANG-схеми, транзакції та lock', 'Вендор-нативний model-driven IaC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Скрипт автоматизації нескінченно зависає або падає з помилкою `Pattern not detected` при застосуванні конфігу по SSH',
          causes: [
            'Команда виводить постраничний промпт `--More--` або інтерактивне підтвердження (`[confirm]`, `y/n`).',
            'Зміна hostname під час виконання Day-0 скрипта ламає регулярний вираз очікування промпта.'
          ],
          resolution: [
            'Переконайтеся у виконанні `terminal length 0`, використовуйте `expect_string` для підтверджень або переходьте на NETCONF/RESTCONF, де немає CLI-промптів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому NetBox у зв’язці з Nornir/Ansible значно кращий за статичні YAML-файли `host_vars` у Git?',
          a: 'Статичні YAML-файли швидко застарівають після ручних змін кабелів чи IP. NetBox виступає реляційним Source of Truth із перевіркою унікальності IP, зв’язків портів і ролей пристроїв. Nornir або Ansible опитують API NetBox у реальному часі, тому кожен згенерований BGP-сусід, VLAN чи опис інтерфейсу відповідає реальності, а CI/CD може заздалегідь перевірити зміни у цифровому двійнику.'
        }
      ],
      labExercise: {
        title: 'Автоматизований конвеєр Pre-Check / Config Diff / Post-Check',
        objectives: [
          'Побудувати скрипт Nornir + NAPALM, що перевіряє BGP, пропонує diff для NTP/SNMPv3, застосовує його і робить відкат при збої перевірки.'
        ],
        steps: [
          'Опишіть 2 віртуальні комутатори в інвентарі з атрибутами NetBox/YAML.',
          'Зберіть `napalm_get` (`bgp_neighbors`, `facts`) як pre-flight.',
          'Запустіть `napalm_configure(dry_run=True)` для перевірки точного diff, застосуйте конфіг і перевірте збереження кількості BGP Established.'
        ]
      }
    },
    'aws-azure-directconnect-expressroute': {
      title: 'AWS (VPC, TGW, Direct Connect) та Azure (vWAN, ExpressRoute, Route Server) + гібридні NVA',
      overview: 'Senior Network Engineer має проєктувати наскрізну гібридну маршрутизацію між локальними ЦОД / SD-WAN філіями та хмарами AWS і Azure. Вільне володіння Transit Gateway проти Virtual WAN, Direct Connect VIF проти ExpressRoute, BGP-перемиканням та симетричним вбудовуванням хмарних NVA-фаєрволів відрізняє хмарно-компетентного архітектора.',
      keyConcepts: [
        { term: 'AWS VPC, Transit Gateway (TGW) та Direct Connect (DX)', detail: 'VPC не маршрутизують транзитно за замовчуванням — Transit Gateway діє як регіональний L3-хаб з ізольованими TGW Route Tables (Prod/Dev/Shared/Inspection). Direct Connect підключається через Private VIF (1 VPC), Public VIF або Transit VIF -> Direct Connect Gateway (DXGW) -> мультирегіональні TGW.' },
        { term: 'Azure Virtual WAN (vWAN), ExpressRoute та Route Server', detail: 'Azure Virtual WAN — керована глобальна транзитна мережа хаб-і-споук між VNets, ExpressRoute, S2S VPN і User VPN із Routing Intent для інспекції фаєрволом. Поза vWAN **Azure Route Server** працює як керований BGP Route Reflector усередині Hub VNet, дозволяючи NVA/SD-WAN динамічно обмінюватися маршрутами з SDN Azure без ручних UDR!' },
        { term: 'BGP поверх Direct Connect / ExpressRoute та резервний IPsec', detail: 'Завжди розгортайте парні резервовані канали DX/ExpressRoute через два різні POP провайдера. Узгоджуйте BGP Local-Pref / AS-Path / LPM симетрично, щоб зворотний трафік не розщеплювався асиметрично між DX та інтернет-IPsec!' },
        { term: 'Вбудовування хмарних фаєрволів (GWLB та симетрія)', detail: 'Stateful NVA (Palo Alto/Fortinet) в AWS/Azure дропають потоки при асиметрії між різними зонами доступності! AWS **Gateway Load Balancer (GWLB)** вирішує це через інкапсуляцію GENEVE (UDP 6081) із закріпленням 5-tuple на один інстанс; в Azure застосовується vWAN Secured Hub / Azure GWLB.' }
      ],
      architectureDetails: [
        'Обмеження BGP в AWS Direct Connect: DX вимагає eBGP TTL=1, має ліміт 100–200 маршрутів на Private/Transit VIF (обов’язково сумаризуйте префікси, інакше BGP-сесія впаде!) та підтримує BFD (`300 мс × 3`).',
        'Особливості Azure ExpressRoute: Кожен канал нативно створює два резервовані піринги (Primary і Secondary MSEE); ліміт маршрутів — 4 000 (стандартний) або 10 000 (FastPath/Global Reach), тож теж сумаризуйте префікси на межі.',
        'Чистий IPAM без NAT: Плануйте глобальну адресацію в NetBox без перетинів (`10.100.0.0/16` AWS, `10.110.0.0/16` Azure, `10.0.0.0/16` on-prem) для чистої наскрізної BGP-маршрутизації.'
      ],
      cliTitles: ['eBGP-піринг локального граничного роутера з AWS Direct Connect + резервним IPsec'],
      comparisonTable: {
        title: 'Гібридний транзит AWS проти Azure',
        headers: ['Компонент', 'Еквівалент у AWS', 'Еквівалент в Azure', 'Ключова операційна примітка'],
        rows: [
          ['Керований хмарний хаб', 'AWS Transit Gateway (TGW)', 'Azure Virtual WAN (vWAN Hub)', 'vWAN має вбудовану глобальну міжхабову маршрутизацію та Routing Intent'],
          ['Виділений приватний канал', 'AWS Direct Connect (Transit/Private VIF)', 'Azure ExpressRoute (Private Peering)', 'Обидва використовують дубльовані VLAN + eBGP + BFD'],
          ['Динамічний BGP із NVA', 'TGW Connect (GRE + BGP)', 'Azure Route Server (BGP RR у Hub VNet)', 'Прибирає ручне оновлення таблиць UDR при додаванні споуків'],
          ['Масштабований фаєрвол', 'AWS Gateway Load Balancer (GENEVE 6081)', 'Azure vWAN Secured Hub / Azure GWLB', 'Гарантує симетрію потоків у пулах NVA'],
          ['Пастка ліміту маршрутів BGP', 'Макс. 100–200 префіксів на DX VIF', 'Макс. 4 000 префіксів на ExpressRoute', 'Завжди сумаризуйте локальні префікси на межі!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік із локальної мережі йде в AWS через Direct Connect, доходить до сервера, але зворотні пакети тихо губляться на фаєрволі',
          causes: [
            'Асиметрична маршрутизація між DX і резервним IPsec або різними POP.',
            'На TGW Inspection VPC attachment не увімкнено **Appliance Mode**, через що між-AZ потоки проходять через різні фаєрволи!'
          ],
          resolution: [
            'Увімкніть `Appliance Mode` на TGW Inspection VPC attachment для закріплення обох напрямків потоку в одній AZ.',
            'Перевірте AS-Path prepending та таблиці маршрутизації TGW / Azure Effective Routes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Ви розгорнули пару active/active фаєрволів Palo Alto в AWS Inspection VPC за Transit Gateway. Половина між-AZ потоків випадково обривається. Що ви пропустили?',
          a: 'Дві критичні речі: по-перше, на TGW Inspection VPC attachment має бути увімкнений **Appliance Mode** — інакше TGW лишає трафік у вихідній AZ на вході та в цільовій AZ на звороті, спрямовуючи SYN у Firewall-AZ1, а SYN-ACK у Firewall-AZ2 (асиметричний дроп). По-друге, варто використати AWS Gateway Load Balancer (GWLB) із GENEVE (UDP 6081) для симетричного 5-tuple хешування на той самий фаєрвол.'
        },
        {
          q: 'Яку проблему вирішує Azure Route Server при розгортанні SD-WAN чи NGFW в Azure Hub VNet?',
          a: 'Звичайні Azure VNet не приймають динамічні маршрути BGP від віртуальних машин/NVA, змушуючи вручну оновлювати статичні таблиці UDR у десятках споуків при кожній зміні філій. Azure Route Server діє як керований BGP Route Reflector у Hub VNet: NVA встановлюють із ним BGP-піринг, а Route Server автоматично програмує вивчені маршрути в SDN Azure та шлюзи ExpressRoute/VPN.'
        }
      ],
      labExercise: {
        title: 'Архітектура відмовостійкості гібридного BGP та сумаризації',
        objectives: [
          'Спроєктувати політику перемикання AWS DX + IPsec і топологію Azure Route Server NVA.'
        ],
        steps: [
          'Сумаризуйте 40 підмереж філій `/24` у два агрегати `/16` на межі, щоб не перевищити ліміт 100 префіксів DX.',
          'Налаштуйте Local-Pref 200 на вхід від DX і 3× AS-Prepend на вихід у резервний IPsec.',
          'Перевірте симетричність зворотних маршрутів як в основному стані (DX), так і при аварійному переключенні (IPsec).'
        ]
      }
    },
    'wifi-standards-evolution': {
      title: 'Усі стандарти Wi-Fi (від класичного 802.11 до Wi-Fi 7 802.11be та Wi-Fi 8 802.11bn UHR)',
      overview: 'На співбесідах із корпоративного бездротового зв’язку перевіряють як глибоке розуміння понад 25-річної еволюції поправок IEEE 802.11, так і орієнтацію у Wi-Fi 7 (802.11be EHT) та майбутньому Wi-Fi 8 (802.11bn UHR, очікувана ратифікація ~2028). Розуміння того, чому галузь перейшла від гонитви за піковими Гбіт/с (Wi-Fi 4–7) до детермінованої ультрависокої надійності й координації кількох AP (Wi-Fi 8), вирізняє архітекторів рівня Principal.',
      keyConcepts: [
        { term: 'Класичний фундамент: 802.11 (1997), 802.11b (Wi-Fi 1), 802.11a (Wi-Fi 2), 802.11g (Wi-Fi 3)', detail: '802.11-1997 (1–2 Мбіт/с FHSS/DSSS); 802.11b (11 Мбіт/с CCK @ 2.4 ГГц, лише 3 неперетинні канали 1/6/11); 802.11a (54 Мбіт/с OFDM @ 5 ГГц, 20 МГц канали); 802.11g (54 Мбіт/с OFDM @ 2.4 ГГц із обов’язковим захистом CTS-to-Self/RTS для сумісності з 11b).' },
        { term: 'Wi-Fi 4 (802.11n HT) та Wi-Fi 5 (802.11ac VHT Wave 1 / Wave 2)', detail: '802.11n (2.4/5 ГГц, до 600 Мбіт/с): приніс MIMO (до 4×4), канали 40 МГц, агрегацію A-MPDU/A-MSDU та Block ACK. 802.11ac (лише 5 ГГц): Wave 1 додав 80 МГц і 256-QAM; Wave 2 — 160 МГц, 4-клієнтський DL MU-MIMO, до 8 потоків і стандартизований Explicit TxBF.' },
        { term: 'Wi-Fi 6 / 6E (802.11ax HE — High Efficiency)', detail: 'Приніс OFDMA (UL+DL Resource Units для десятків одночасних IoT/голосових клієнтів), UL+DL MU-MIMO (до 8×8), 1024-QAM, 4× довший символ OFDM (12.8 мкс), BSS Coloring (Spatial Reuse OBSS PD) і Target Wake Time (TWT). Wi-Fi 6E відкрив 1200 МГц чистого спектра 6 ГГц (вимагає WPA3!).' },
        { term: 'Wi-Fi 7 (802.11be EHT — Extremely High Throughput)', detail: 'Подвоює ширину каналу до 320 МГц у 6 ГГц, піднімає модуляцію до 4096-QAM (12 біт/символ, потребує >40 дБ SNR!), додає Multi-Link Operation (MLO: STR, NSTR, EMLSR між 2.4/5/6 ГГц), Multi-RU, Preamble Puncturing (вирізання зашумленого 20 МГц підканалу без скидання всього 160/320 МГц!) та Restricted TWT (r-TWT).' },
        { term: 'Wi-Fi 8 (802.11bn UHR — Ultra High Reliability, чернетка ~2028)', detail: 'Фокусується не на піковій швидкості, а на зниженні хвостової затримки (-25% P95) і безперебійності в щільних середовищах через Multi-AP координацію: Coordinated Beamforming (CO-BF — приглушення завад до клієнтів сусідньої AP), Coordinated Spatial Reuse (CO-SR — узгоджене керування потужністю), CO-TDMA, Non-Primary Channel Access (NPCA — доступ через вільні непервинні канали), Dynamic Subband Operation (DSO), Distributed-Tone RUs та Seamless Roaming.' },
        { term: 'Ключові функціональні поправки (k/r/v/w/u/mc/az/ah/ad/ay)', detail: '802.11k (Neighbor Reports), 802.11r (Fast BSS Transition), 802.11v (BSS Transition Management), 802.11w (PMF — обов’язково на 6 ГГц/WPA3), 802.11u (Passpoint), 802.11mc/az (FTM-позиціонування <1 м), 802.11ah (HaLow sub-1GHz IoT), 802.11ad/ay (60 ГГц WiGig).' }
      ],
      architectureDetails: [
        'Чому Wi-Fi 8 (802.11bn) відмовляється від 640 МГц та 16384-QAM: Фізика обмежує SNR у приміщеннях на рівні 35–42 дБ, тому навіть 4096-QAM працює лише за 3–5 м від AP, а спектр 6 ГГц у США вміщує лише три канали по 320 МГц. Тож 802.11bn розкриває пропускну здатність через координацію сусідніх AP (CO-BF/CO-SR) і подолання вузького місця первинного 20-МГц каналу (NPCA).',
        'Реальність ширини каналів у підприємстві: Навіть із Wi-Fi 7 щільні багатоповерхові офіси використовують 20 МГц на 5 ГГц (макс. 40 МГц) та 40/80 МГц на 6 ГГц, резервуючи 160/320 МГц для лабораторій чи залів без ризику CCI.',
        'Регуляторні режими 6 ГГц (LPI проти Standard Power AFC): Low Power Indoor (LPI) працює без бази AFC (внутрішні інтегровані антени); Standard Power (SP) дозволяє високий EIRP і зовнішні AP за умови запиту бази Automated Frequency Coordination (AFC) кожні 24 години.'
      ],
      cliTitles: ['Увімкнення 802.11be (Wi-Fi 7) MLO, Preamble Puncturing і профілю 6 ГГц (Cisco Catalyst 9800)'],
      comparisonTable: {
        title: 'Повна порівняльна таблиця стандартів Wi-Fi (від 802.11-1997 до Wi-Fi 8 802.11bn)',
        headers: ['Покоління / IEEE', 'Діапазони', 'Ширина каналів', 'Макс. модуляція', 'Макс. потоки', 'Ключові інновації PHY / MAC'],
        rows: [
          ['Legacy (802.11-1997)', '2.4 ГГц', '20/22 МГц', 'DBPSK/DQPSK', '1×1', 'Фундамент 2 Мбіт/с DSSS/FHSS'],
          ['Wi-Fi 1 (802.11b)', '2.4 ГГц', '22 МГц', 'CCK', '1×1', '11 Мбіт/с DSSS/CCK (канали 1/6/11)'],
          ['Wi-Fi 2 (802.11a)', '5 ГГц', '20 МГц', '64-QAM', '1×1', '54 Мбіт/с OFDM у діапазоні 5 ГГц'],
          ['Wi-Fi 3 (802.11g)', '2.4 ГГц', '20 МГц', '64-QAM', '1×1', '54 Мбіт/с OFDM + захист 11b CTS'],
          ['Wi-Fi 4 (802.11n HT)', '2.4 / 5 ГГц', '20, 40 МГц', '64-QAM', '4×4 MIMO', 'Просторові потоки, A-MPDU/A-MSDU, Block ACK'],
          ['Wi-Fi 5 (802.11ac VHT)', '5 ГГц', '20–160 МГц', '256-QAM', '8×8 (W2)', 'DL MU-MIMO (4 клієнти), Explicit TxBF'],
          ['Wi-Fi 6 / 6E (802.11ax HE)', '2.4 / 5 / 6 ГГц', '20–160 МГц', '1024-QAM', '8×8', 'UL+DL OFDMA, UL+DL MU-MIMO, BSS Color, TWT, 6 ГГц'],
          ['Wi-Fi 7 (802.11be EHT)', '2.4 / 5 / 6 ГГц', 'До 320 МГц', '4096-QAM', '16×16 (стд)/8×8', 'MLO (STR/EMLSR), Multi-RU, Preamble Puncturing, r-TWT'],
          ['Wi-Fi 8 (802.11bn UHR)', '2.4 / 5 / 6 ГГц', 'До 320 МГц', '4096-QAM', '8×8 (UHR)', 'CO-BF, CO-SR, CO-TDMA, NPCA, DSO, dRU, Seamless Roaming']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ноутбуки Wi-Fi 6E / Wi-Fi 7 бачать і підключаються до 5 ГГц, але не асоціюються з радіомодулем 6 ГГц на тому самому SSID',
          causes: [
            'Для 6 ГГц обов’язкові WPA3 (SAE/Enterprise) або OWE із PMF (`802.11w` mandatory) — застарілий WPA2 чи опційний PMF вимикають трансляцію 6 ГГц.',
            'Клієнт пропускає Reduced Neighbor Report (RNR) у маяках 2.4/5 ГГц або має застарілий драйвер країни 6 ГГц.'
          ],
          resolution: [
            'Перевірте `security wpa wpa3` і `security pmf mandatory` у профілі WLAN 6 ГГц.',
            'Переконайтеся, що маяки 2.4/5 ГГц передають RNR IE із вказівкою на канали PSC 6 ГГц (5, 21, 37, 53...).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Preamble Puncturing у Wi-Fi 7 рятує швидкість у завантаженому спектрі 5/6 ГГц і як Wi-Fi 8 NPCA розвиває цю ідею далі?',
          a: 'У Wi-Fi 5/6 завада чи радар на одному непервинному 20-МГц підканалі змушували весь 160-МГц канал стискатися до 80 чи 40 МГц, марнуючи вільний спектр вище завади. Wi-Fi 7 Preamble Puncturing точково вирізає пошкоджені 20/40 МГц і агрегує решту чистих RU. Wi-Fi 8 (802.11bn) додає NPCA (Non-Primary Channel Access), дозволяючи ініціювати доступ до ефіру на чистих вторинних 20-МГц каналах навіть тоді, коли сам первинний 20-МГц канал зайнятий трафіком OBSS.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Wi-Fi 8 (802.11bn UHR) робить ставку на координацію точок доступу (CO-BF, CO-SR) замість розширення каналів понад 320 МГц?',
          a: 'У щільних корпоративних мережах пікові швидкості одного AP (4096-QAM на 320 МГц) майже недосяжні далі кількох метрів і страждають від конкуренції сусідніх BSS. Wi-Fi 8 координує сусідні точки доступу: CO-BF формує нулі діаграми у бік клієнтів сусідньої AP, а CO-SR динамічно балансує потужність TX, дозволяючи сусідам передавати одночасно без колізій — радикально покращуючи затримку P95 та загальну ємність.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Верифікація спектра Wi-Fi 6E/7 та виявлення через RNR',
        objectives: [
          'Перевірити примусовий режим WPA3 + PMF на 6 ГГц, частотний план PSC та анонс можливостей Wi-Fi 7 MLO.'
        ],
        steps: [
          'Налаштуйте багатодіапазонний SSID із WPA3-Enterprise + PMF mandatory.',
          'Захопіть маяки 5 ГГц у Wireshark та перевірте елементи Reduced Neighbor Report (RNR) та EHT Capabilities / Multi-Link IEs.',
          'Підключіть клієнт до 6 ГГц та підтвердьте роботу ширини каналу і пари лінків MLO.'
        ]
      }
    },
    'mu-mimo-ofdma-mlo': {
      title: 'Глибокий розбір MU-MIMO, OFDMA, Beamforming, BSS Coloring та MLO',
      overview: 'Маркетингові буклети вихваляють MU-MIMO та 4096-QAM, але досвідчені бездротові архітектори регулярно ВИМИКАЮТЬ Downlink MU-MIMO на щільних офісних поверхах 5 ГГц, залишаючи увімкненими OFDMA, Explicit Beamforming, BSS Coloring і Wi-Fi 7 MLO. Розуміння накладних витрат зондування каналу (sounding), фізики просторового розділення і механіки тригер-кадрів пояснює цю практику.',
      keyConcepts: [
        { term: 'SU-MIMO проти DL MU-MIMO проти UL+DL MU-MIMO', detail: 'SU-MIMO передає всі просторові потоки ОДНОМУ клієнту за TXOP. MU-MIMO ділить антенний масив AP (4×4 або 8×8) для одночасної передачі кільком просторово рознесеним клієнтам на ОДНІЙ частоті (802.11ac = лише DL до 4 клієнтів; 802.11ax/be = UL+DL до 8 клієнтів).' },
        { term: 'Накладні витрати зондування (NDPA -> NDP -> Compressed Beamforming Report)', detail: 'І Explicit TxBF, і MU-MIMO вимагають від AP надсилати NDPA + NDP і чекати масивну матрицю зворотного зв’язку від кожного клієнта — спалюючи чистий ефірний час! Для рухомих клієнтів чи малих пакетів витрати на зондування можуть перевищити виграш від MU-MIMO.' },
        { term: 'OFDMA (UL/DL Resource Units)', detail: 'Замість виділення всього 20/80 МГц каналу одному 100-байтовому пакету VoIP/IoT, OFDMA ділить канал на частотні Resource Units (26/52/106 тонів) і обслуговує до 9 клієнтів (20 МГц) або 37 клієнтів (80 МГц) в ОДНОМУ PPDU через Trigger Frames AP!' },
        { term: 'BSS Coloring та Spatial Reuse (OBSS PD)', detail: '802.11ax додає 6-бітний BSS Color (1–63) у преамбулу HE PHY. Почувши кадр чужої AP з ІНШИМ кольором нижче порогу OBSS PD (напр., -72 dBm замість -82 dBm) та знизивши власну потужність TX, AP може передавати одночасно замість очікування!' },
        { term: 'Wi-Fi 7 MLO: STR проти NSTR проти EMLSR', detail: 'MLO об’єднує кілька діапазонів (5 ГГц + 6 ГГц) під єдиною MLD MAC-адресою. STR дозволяє одночасну передачу/прийом у різних діапазонах (AP та ноутбуки); NSTR захищає від взаємних завад близьких діапазонів; EMLSR (смартфони) слухає обидва канали та миттєво перекидає повний радіоланцюг туди, де ефір звільнився першим!' }
      ],
      architectureDetails: [
        'Чому інженери вимикають MU-MIMO у щільних офісах 5 ГГц: MU-MIMO ефективний лише коли: (1) AP має >= 4×4/8×8 антен, (2) клієнти стаціонарні з SNR >25 дБ, (3) клієнти фізично рознесені під великим кутом від AP, (4) пакети великі. У реальному офісі з рухомими ноутбуками та короткими кадрами накладні витрати NDPA/NDP погіршують продуктивність порівняно з SU-MIMO + OFDMA!',
        'Профіль OFDMA проти великих файлів: OFDMA найкраще знижує затримки для багатьох клієнтів із малими пакетами (VoIP, Teams/Zoom, сканери, IoT); для одного ноутбука, що качає 10 ГБ SMB, швидшим буде SU-MIMO на всіх тонах.'
      ],
      cliTitles: ['Налаштування OFDMA + BSS Coloring із вимкненням MU-MIMO у щільній мережі 5 ГГц (Aruba AOS-8/10)'],
      comparisonTable: {
        title: 'Операційні компроміси OFDMA, MU-MIMO, BSS Coloring та MLO',
        headers: ['Технологія', 'Що розділяється', 'Оптимальне навантаження', 'Ключове обмеження / Накладні витрати'],
        rows: [
          ['OFDMA (802.11ax/be)', 'Частота (піднесучі / RU)', 'Висока щільність, малі пакети (VoIP, IoT, телеметрія)', 'Потребує UL Trigger від AP; мінімальний ефект для 1 клієнта'],
          ['MU-MIMO (802.11ac/ax/be)', 'Простір (промені антен)', 'Стаціонарні клієнти з високим SNR, великі потоки', 'Важке зондування NDPA/NDP; ламається при русі чи скупченні'],
          ['BSS Coloring (OBSS PD)', 'Поріг конкуренції на каналі', 'Щільні багатоповерхові офіси з неминучим CCI', 'Вимагає підтримки Spatial Reuse і зниження TX power'],
          ['MLO (802.11be Wi-Fi 7)', 'Кілька RF-діапазонів під 1 MLD MAC', 'Низька затримка XR/голосу та миттєве перемикання діапазонів', 'Телефони EMLSR не агрегують STR одночасно; потрібні 6+5 ГГц']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Утилізація ефіру (Airtime) на 5 ГГц злітає >75% при всього 15 клієнтах, коли увімкнено MU-MIMO',
          causes: [
            'Надмірні кадри зондування NDPA/NDP до рухомих чи сплячих мобільних клієнтів.',
            'Клієнти з низьким SNR у групах MU-MIMO знижують MCS і генерують повторні передачі.'
          ],
          resolution: [
            'Перегляньте частку керуючих кадрів (NDPA / Beamforming Report) у Wireshark або Mist/Central.',
            'Вимкніть `dl-mu-mimo` / `ul-mu-mimo` на щільних профілях 5 ГГц, залишивши OFDMA і BSS Coloring.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли доцільніше покладатися на OFDMA проти MU-MIMO і чому багато інженерів вимикають MU-MIMO на 5 ГГц?',
          a: 'OFDMA нарізає частоту на малі Resource Units, обслуговуючи десятки VoIP/IoT-клієнтів за одну передачу з мінімальним оверхедом і низькою затримкою. MU-MIMO формує просторові промені, що вимагає постійного зондування NDPA/NDP від кожного клієнта, високого SNR і великої кутової дистанції між пристроями. У звичайних офісах із рухомими ноутбуками та дрібним трафіком зондування MU-MIMO забирає більше ефірного часу, ніж економить, тому вимкнення MU-MIMO при збереженні OFDMA + BSS Coloring підвищує реальну пропускну здатність.'
        }
      ],
      labExercise: {
        title: 'Аналіз ефірних витрат на зондування та кадрів OFDMA',
        objectives: [
          'Порівняти частку службового ефірного часу при увімкненому та вимкненому MU-MIMO.'
        ],
        steps: [
          'Захопіть кадри в режимі моніторингу на каналі 802.11ax/be з 10 активними клієнтами.',
          'Відфільтруйте у Wireshark `wlan.fc.type_subtype == 0x15` (NDPA) та Trigger frames (`0x12`).',
          'Порівняйте відсоток ефіру на зондування до і після вимкнення MU-MIMO.'
        ]
      }
    },
    'csmaca-vs-csmacd': {
      title: 'Чому Wi-Fi використовує CSMA/CA (а не CSMA/CD): CCA, NAV, EDCA та боротьба з Hidden Nodes',
      overview: 'Дротовий Ethernet історично використовував CSMA/CD (виявлення колізій) — то чому ж Wi-Fi не може просто слухати колізії під час передачі? Розуміння напівдуплексної радіофізики самозаглушення, фізичного й віртуального контролю несучої (CCA-SD/CCA-ED/NAV), черг пріоритетів WMM EDCA та проблеми прихованих/відкритих вузлів є основою діагностики RF.',
      keyConcepts: [
        { term: 'Чому CSMA/CD неможливий в RF (самозаглушення та ефект захоплення)', detail: 'Радіомодуль Wi-Fi напівдуплексний: власний передавач випромінює ~+15..+20 dBm (мілівати), миттєво заглушуючи власний приймач, налаштований на -70 dBm (піковати) — різниця потужності у мільярд разів! Крім того, клієнти по різні боки AP не чують одне одного (Hidden Node), тому єдиний вихід — уникати колізій ДО передачі (CSMA/CA).' },
        { term: 'Physical Carrier Sense: CCA-SD (-82 dBm) проти CCA-ED (-62 dBm)', detail: 'Clear Channel Assessment має два пороги на первинному каналі 20 МГц: CCA-SD (Signal Detect, -82 dBm) спрацьовує на коректну преамбулу 802.11; CCA-ED (Energy Detect, -62 dBm, на 20 дБ вище!) спрацьовує на БУДЬ-ЯКУ не-Wi-Fi енергію (мікрохвильовка, Bluetooth, радар, пошкоджений Wi-Fi).' },
        { term: 'Virtual Carrier Sense: NAV та RTS/CTS (лікування Hidden Node)', detail: 'Кожен MAC-кадр 802.11 несе поле `Duration/ID`, яке встановлює таймер Network Allocation Vector (NAV) на всіх сусідах. Для прихованих вузлів (Client A і B не чують одне одного, але чують AP) механізм `RTS/CTS` бронює ефір: A шле RTS -> AP відповідає CTS, який чують ОБИДВА (задаючи NAV для B), що повністю запобігає колізії!' },
        { term: 'Міжкадрові інтервали: SIFS, PIFS, DIFS та AIFS', detail: 'SIFS (16 мкс у 5 ГГц) = найкоротша пауза для ACK/CTS/BlockACK; PIFS (25 мкс); DIFS (34 мкс) для звичайних даних; AIFS (Arbitration IFS) у WMM/EDCA дає голосу й відео коротше очікування, ніж фоновому трафіку.' },
        { term: '4 черги доступу WMM EDCA (AC_VO, AC_VI, AC_BE, AC_BK)', detail: 'EDCA реалізує статистичний QoS через `AIFSN`, вікно випадкової затримки `CWmin`/`CWmax` і ліміт пакетної серії `TXOP`: `AC_VO` (голос, CW 3–7, TXOP 1.5 мс), `AC_VI` (відео, CW 7–15), `AC_BE` (Best Effort, CW 15–1023), `AC_BK` (фоновий). У 802.11ax/be `MU-EDCA` пригальмовує OFDMA-клієнтів після UL-тригера.' }
      ],
      architectureDetails: [
        'Hidden Node проти Exposed Node: Hidden Node — дві станції передають на одну AP одночасно, бо не чують одна одну (високі L2-повтори при доброму RSSI; лікується `rts-threshold`, щільнішим розміщенням AP або вимкненням низьких швидкостей). Exposed Node — станція A чує клієнта сусідньої AP і дарма відкладає передачу (пом’якшується BSS Coloring OBSS PD та Rx-SOP).',
        'Обережність із Rx-SOP: Підняття Rx-SOP (напр., з -82 до -76 dBm) змушує AP ігнорувати далекі слабкі преамбули в залах/стадіонах, але занадто агресивний поріг (-70 dBm) створює штучні Hidden Nodes, відрізаючи легітимних периферійних клієнтів!'
      ],
      cliTitles: ['Фільтри Wireshark для виявлення L2-повторів CSMA/CA, RTS/CTS та черг WMM'],
      comparisonTable: {
        title: 'CSMA/CD (класичний Ethernet) проти CSMA/CA (IEEE 802.11 Wi-Fi)',
        headers: ['Механізм', 'CSMA/CD (802.3 Half-Duplex)', 'CSMA/CA (802.11 Wi-Fi)'],
        rows: [
          ['Середовище', 'Екранований мідний провід / коаксіал', 'Відкритий спільний радіоефір'],
          ['Одночасна передача і прийом?', 'Так (компаратор напруги)', 'Ні (TX +20 dBm заглушує RX -80 dBm)'],
          ['Реакція на колізію', 'Виявлення -> Jam-сигнал -> Backoff', 'Уникнення ДО передачі через CCA + NAV + Backoff'],
          ['Вразливість до Hidden Node', 'Відсутня (всі чують напругу)', 'Висока (вирішується RTS/CTS і плануванням стільників)'],
          ['Пріоритезація QoS', 'Відсутня', '4 черги WMM EDCA (AIFSN, CWmin/max, TXOP)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти мають чудовий RSSI -58 dBm та низьку зайнятість каналу (30%), проте спостерігають >25% повторних передач і рваний звук у Teams',
          causes: [
            'Класичний Hidden Node: клієнти по різні боки бетонного/скляного коридору не чують одне одного на рівні CCA-SD (-82 dBm) і стикаються на AP.',
            'Увімкнені застарілі низькі швидкості (1–11 Мбіт/с), що розтягують межі стільника.'
          ],
          resolution: [
            'Тимчасово задайте `rts-threshold` (напр., 500–1024 байти) на профілі SSID, щоб перевірити зниження L2-повторів через RTS/CTS.',
            'Вимкніть швидкості 802.11b (мінімальна базова швидкість 12/24 Мбіт/с на 5 ГГц) та оптимізуйте розташування AP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Wi-Fi не може використовувати CSMA/CD, як старий Ethernet, і як взаємодіють CCA-SD, CCA-ED та NAV?',
          a: 'Wi-Fi радіомодуль не здатен приймати слабкий сигнал -75 dBm під час власної передачі +18 dBm через фізичне самозаглушення приймача, а приховані вузли не чують одне одного крізь перешкоди. Тому Wi-Fi використовує CSMA/CA: перед виходом в ефір станція виконує фізичну перевірку CCA-SD (-82 dBm для преамбул 802.11) і CCA-ED (-62 dBm для будь-якої RF-енергії), а також віртуальну перевірку таймера NAV з полів Duration/ID сусідніх кадрів та RTS/CTS. Лише коли і CCA, і NAV вільні, запускається випадковий відлік EDCA backoff.'
        }
      ],
      labExercise: {
        title: 'Лабораторне дослідження EDCA та пом’якшення Hidden Node через RTS/CTS',
        objectives: [
          'Перевірити параметри WMM EDCA у маяках та зафіксувати обмін RTS/CTS у Wireshark.'
        ],
        steps: [
          'Відкрийте маяк AP у Wireshark і перевірте поля `WMM/WME Parameter Element` (AIFSN, ECWmin/ECWmax для AC_VO/VI/BE/BK).',
          'Знизьте `rts-threshold` до 256 байт на тестовому SSID, запустіть потік iperf3 TCP та перевірте послідовність `RTS` -> `CTS` -> `Data` -> `ACK`.'
        ]
      }
    },
    'wifi-csmaca-vendor-config': {
      title: 'Практичне налаштування стандартів Wi-Fi, MU-MIMO та CSMA/CA у різних вендорів',
      overview: 'Теорія — лише половина співбесіди; Senior-інженер повинен уміти перетворити параметри OFDMA, MU-MIMO, BSS Coloring, Rx-SOP, RTS/CTS та EDCA на точні команди конфігурації та верифікації на Cisco Catalyst 9800, HPE Aruba AOS-8/AOS-10, Fortinet FortiAP, Juniper Mist та ExtremeCloud IQ.',
      keyConcepts: [
        { term: 'Cisco Catalyst 9800 (IOS-XE Wireless)', detail: 'Використовує модульну модель тегів і профілів (`Policy Tag` + `Site Tag` + `RF Tag`). Wi-Fi 7 налаштовується через `wireless profile dot11be` + `mlo-group`; перемикачі OFDMA/MU-MIMO — у `dot11be`/`dot11ax`; Rx-SOP — у `ap dot11 5ghz rf-profile`; EDCA — через `ap dot11 <band> edca-parameters`.' },
        { term: 'HPE Aruba AOS-8 та AOS-10 (Central)', detail: 'Ієрархічні профілі: `wlan he-ssid-profile` керує OFDMA/MU-MIMO/TWT (`he-mu-ofdma`, `he-mu-mimo`); `rf dot11a-radio-profile` задає `bss-color`, `rx-sensitivity-threshold` і `channel-reuse-mode`; `wlan ssid-profile` встановлює `rts-threshold`; `wlan edca-parameters-profile` налаштовує WMM.' },
        { term: 'Fortinet FortiAP (інтегрований контролер FortiOS)', detail: 'Налаштування через `config wireless-controller wtp-profile` (напр., `radio-3` для 6 ГГц: `set band 802.11be-6G`, `set channel-bonding 320MHz`, `channel-bonding-ext`) та `config wireless-controller vap` (`rts-threshold`, `mu-mimo`, `ofdma`).' },
        { term: 'Juniper Mist AI та ExtremeCloud IQ (XIQ)', detail: 'Хмарні шаблони на базі намірів: у Mist це `RF Templates` і `WLAN Templates` (RRM, 6 ГГц 802.11be/MLO, WMM, автоматичні SLE та `dPCAP`); у XIQ — `Radio Profiles` та `SSID QoS Profiles` для AP4000/AP5010/AP5020.' }
      ],
      architectureDetails: [
        'Правило безпечного впровадження RF-тюнінгу: Ніколи не змінюйте `rx-sop` / `rx-sensitivity-threshold`, `rts-threshold` чи `edca-parameters` глобально на весь кампус одразу! Клонуйте RF-профіль, застосуйте на один тестовий поверх, оцініть повтори, P95 затримку і розподіл RSSI протягом 48 годин і лише потім масштабуйте.',
        'Звіряння узгоджених можливостей клієнта: Навіть при ввімкненому Wi-Fi 7 MLO і OFDMA перевіряйте деталі асоціації клієнтів (`show wireless client mac ... detail` / `show ap association`), щоб переконатися, що клієнти справді підключилися в режимі `EHT`/`HE`, а не впали у `VHT` через старі драйвери.'
      ],
      cliTitles: [
        'Cisco Catalyst 9800: Wi-Fi 7, OFDMA/MU-MIMO, Rx-SOP та EDCA',
        'HPE Aruba AOS-8 / AOS-10: HE/EHT, BSS Color, Rx-Sensitivity та EDCA',
        'Fortinet FortiAP (FortiOS 7.6): 6 ГГц 802.11be 320 МГц та RTS Tuning'
      ],
      comparisonTable: {
        title: 'Міжвендорне зіставлення параметрів RF та CSMA/CA',
        headers: ['Параметр', 'Cisco Catalyst 9800', 'HPE Aruba AOS-8/10', 'FortiAP (FortiOS)', 'Juniper Mist / Extreme XIQ'],
        rows: [
          ['Перемикач Wi-Fi 7 (802.11be)', '`wireless profile dot11be` / `ap dot11 <band> dot11be`', 'Профіль AOS-10 EHT / AP-700', '`set band 802.11be-6G`', 'WLAN/Radio Template -> EHT / MLO'],
          ['OFDMA / MU-MIMO', '`dot11be downlink-ofdma` / `downlink-mumimo`', '`wlan he-ssid-profile` (`he-mu-ofdma` / `he-mu-mimo`)', '`vap` `set mu-mimo` / `ofdma`', 'Перемикачі у профілі SSID/Radio'],
          ['Тюнінг CCA / Rx-SOP', '`rf-profile` `rx-sop threshold custom`', '`rf dot11a-radio-profile` `rx-sensitivity-threshold`', '`wtp-profile` `rx-sop` / чутливість', 'Mist RRM / XIQ Radio Sensitivity'],
          ['BSS Coloring', 'Глобально / авто RRM `ap dot11`', '`rf dot11a-radio-profile bss-color`', '`set bss-color-mode auto|static`', 'Автоматичне призначення RRM BSS Color'],
          ['EDCA та RTS Threshold', '`edca-parameters` / `rts-threshold`', '`wlan edca-parameters-profile` / `rts-threshold`', '`vap` `set rts-threshold` / WMM QoS', 'Шаблон WLAN QoS / WMM EDCA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після підняття порогу Rx-SOP до -72 dBm у залі ближні ноутбуки працюють добре, а клієнти за 12 метрів втрачають аплоуд',
          causes: [
            'Агресивний Rx-SOP змусив точки доступу відкидати преамбули легітимних клієнтів із сигналом -74 dBm, створивши штучну односторонню глухоту AP.'
          ],
          resolution: [
            'Поверніть Rx-SOP до `-80` або `-82 dBm` (або `low`/`disable`), покладаючись на BSS Coloring, вузькі канали 20/40 МГц та пороги min-RSSI для роумінгу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як ви безпечно налаштовуєте Rx-SOP, RTS/CTS та MU-MIMO/OFDMA на контролері Cisco 9800 або Aruba без шкоди для периферійних клієнтів?',
          a: 'Починаю з тестового RF-профілю на одному поверсі замість глобальних змін. Залишаю OFDMA і BSS Coloring увімкненими для ефективності щільних мереж, а DL/UL MU-MIMO на 5 ГГц вимикаю при високій частці зондування. RTS threshold лишаю дефолтним (2347), знижуючи до 500–1024 лише після підтвердження прихованих вузлів у Wireshark. Rx-SOP застосовую хірургічно (стадіони/зали), ніколи не піднімаючи вище -78/-80 dBm без аналізу перцентилів RSSI клієнтів.'
        }
      ],
      labExercise: {
        title: 'Аудит крос-вендорних RF-профілів та можливостей клієнтів',
        objectives: [
          'Перенести єдиний корпоративний RF-стандарт (OFDMA on, MU-MIMO off на 5G, BSS Coloring on, WPA3+PMF на 6G) на Cisco 9800, Aruba та FortiAP.'
        ],
        steps: [
          'Підготуйте профіль Cisco 9800 `rf-profile` + `dot11be` і перевірте `show wireless profile dot11be summary`.',
          'Підготуйте еквівалентні профілі Aruba `he-ssid-profile` + `rf dot11a-radio-profile` та FortiOS `wtp-profile`.',
          'Перевірте таблиці асоціації клієнтів на підтвердження активних режимів HE/EHT + PMF + WMM EDCA.'
        ]
      }
    },
    'cli-campus-switches-5': {
      title: 'CLI кампусних комутаторів: Cisco IOS-XE, FortiSwitchOS, Aruba AOS-CX, Extreme EXOS та UniFi',
      overview: 'Сеньйор-інженерам регулярно доводиться діагностувати мульти-вендорні рівні доступу та агрегації під час міграцій, M&A-інтеграцій та інцидентів. Цей довідник об’єднує по 20 ключових команд для перевірки L1/L2/L3, PoE, оптики DOM, стеків/MLAG та збереження конфігурації на **Cisco IOS-XE**, **Fortinet FortiSwitchOS**, **HPE Aruba AOS-CX**, **Extreme Switch Engine (EXOS)** і **Ubiquiti UniFi / EdgeSwitch**.',
      keyConcepts: [
        { term: 'Операційний стан vs модель конфігурації', detail: 'IOS-XE, AOS-CX та UniFi використовують `show running-config` і `write memory` / `copy running-config startup-config`; FortiSwitchOS — `show full-configuration` та автокоміт після `end`; EXOS — `show configuration` і `save configuration`.' },
        { term: 'Діагностика оптики DOM / трансиверів', detail: 'Кожна кампусна платформа показує рівні TX/RX на SFP/SFP+ власною командою (`show inventory`, `diagnose switch modules detail`, `show interface <int> transceiver`, `show ports transceiver information`, `show fiber-ports optics all`).' },
        { term: 'Перевірка LACP та стеку', detail: 'Назви команд агрегації та стеків відрізняються (`etherchannel`, `trunk`, `lacp aggregates`, `sharing`, `port-channel`), але перевіряють один і той самий стан actor/partner LACP.' }
      ],
      architectureDetails: [
        '**Cisco IOS-XE та HPE Aruba AOS-CX** використовують подібний синтаксис `show`, проте AOS-CX працює на базі OVSDB і додає `show vsx status` / `show vsf` та нативний `show interface <int> transceiver`.',
        '**Fortinet FortiSwitchOS** розділяє команди на `get` (конфігурація/таблиці), `diagnose` (апаратний/ASIC/SFP/STP стан), `config` (редагування) та `execute` (ping, traceroute, backup).',
        '**Extreme Switch Engine (EXOS)** використовує об’єктну термінологію (`fdb` замість MAC-таблиці, `sharing` для LAG, `stpd` для STP-доменів, `inline-power` для PoE).',
        '**Ubiquiti UniFi Switch** потребує підключення по SSH із подальшим входом у консоль `cli` або `mca-cli`.'
      ],
      cliTitles: [
        '1. Cisco (IOS-XE / Catalyst) — 20 базових команд',
        '2. Fortinet (FortiSwitchOS) — 20 базових команд',
        '3. HPE Aruba (AOS-CX) — 20 базових команд',
        '4. Extreme Networks (Switch Engine / EXOS) — 20 базових команд',
        '5. Ubiquiti (UniFi Switch / EdgeSwitch CLI) — 20 базових команд'
      ],
      comparisonTable: {
        title: 'Матриця відповідності CLI для кампусних комутаторів',
        headers: ['Задача', 'Cisco IOS-XE', 'FortiSwitchOS', 'Aruba AOS-CX', 'Extreme EXOS', 'UniFi CLI'],
        rows: [
          ['Статус портів', '`show interfaces status`', '`diagnose switch physical-ports summary`', '`show interface brief`', '`show ports information`', '`show interfaces status`'],
          ['Таблиця MAC', '`show mac address-table`', '`diagnose switch mac-address list`', '`show mac-address-table`', '`show fdb`', '`show mac-addr-table`'],
          ['LACP / LAG', '`show etherchannel summary`', '`diagnose switch trunk list`', '`show lacp aggregates`', '`show sharing`', '`show port-channel all`'],
          ['Оптика DOM', '`show inventory` / `show int transceiver`', '`diagnose switch modules detail`', '`show interface <int> transceiver`', '`show ports transceiver information`', '`show fiber-ports optics all`'],
          ['Збереження конфігу', '`copy run start` / `write mem`', 'Автозбереження на `end` / `execute backup`', '`write memory`', '`save configuration`', '`write memory`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Транк між Cisco Catalyst та Extreme EXOS або Aruba AOS-CX не пропускає теговані VLAN або не піднімає LACP',
          causes: [
            'Невідповідність режиму LACP (обидві сторони passive) або відсутній VLAN на одній зі сторін.',
            'Невідповідність native/untagged VLAN або спрацювання BPDU Guard на сусіді.'
          ],
          resolution: [
            'Перевірте стан партнера LACP через `show etherchannel summary` (Cisco), `show lacp aggregates` (AOS-CX) або `show sharing` (EXOS).',
            'Звірте список тегованих VLAN (`show vlan brief`, `show vlan`) та перевірте лічильники помилок (`show interfaces <int> counters errors`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Ви зайшли на незнайомий кампусний комутатор (FortiSwitchOS або Extreme EXOS) під час інциденту. Які 5 команд одразу дадуть картину L1/L2/L3?',
          a: 'Перевірте 1) фізичні лінки та помилки (`diagnose switch physical-ports summary` / `show ports information`), 2) сусідів LLDP (`diagnose switch lldp neighbors-detail` / `show lldp neighbors`), 3) LACP-агрегації (`diagnose switch trunk list` / `show sharing`), 4) таблицю MAC (`diagnose switch mac-address list` / `show fdb`) та 5) конфіг/логи (`show full-configuration` або `show log`).'
        }
      ],
      labExercise: {
        title: 'Тренування крос-вендорного тріажу кампусу',
        objectives: [
          'Зіставити кожну команду діагностики L1/L2/L3 із Cisco IOS-XE з точним аналогом на FortiSwitchOS, Aruba AOS-CX та Extreme EXOS.'
        ],
        steps: [
          'Оберіть сценарій збою порту доступу (відсутній PoE, низький RX на SFP або падіння LACP).',
          'Випишіть по 4 команди перевірки для кожної з 5 кампусних платформ без підглядання у шпаргалку.',
          'Звірте свої відповіді з матрицею відповідності CLI.'
        ]
      }
    },
    'cli-dc-nos-5': {
      title: 'CLI ЦОД та операторських NOS: Junos OS, Arista EOS, NVIDIA Cumulus NVUE, Nokia SR Linux та Huawei VRP',
      overview: 'Сучасні фабрики Leaf-Spine та операторські ядра працюють на транзакційних або Linux-нативних NOS. Цей довідник містить по 20 базових команд перевірки інтерфейсів, EVPN/BGP, MLAG/ESI, оптики DOM та транзакційного коміту для **Juniper Junos OS (EX/QFX)**, **Arista EOS**, **NVIDIA Cumulus Linux (NVUE)**, **Nokia SR Linux** та **Huawei VRP (CloudEngine / S-Series)**.',
      keyConcepts: [
        { term: 'Транзакційна кандидат-конфігурація', detail: 'Junos (`configure` → `commit check` → `commit` / `rollback 0`), Cumulus NVUE (`nv set` → `nv config diff` → `nv config apply` → `nv config save`) та Nokia SR Linux (`enter candidate` → `diff` → `commit validate` → `commit now` → `save startup`) запобігають частковому застосуванню змін.' },
        { term: 'Перевірка BGP та EVPN у фабриці', detail: 'Контроль стану фабрики: `show bgp summary` (EOS), `nv show evpn` і `nv show router bgp neighbor` (NVUE), `show network-instance default protocols bgp neighbor` (SR Linux).' },
        { term: 'Linux-нативні мережі', detail: 'Cumulus Linux (`ip neigh show`, `lldpctl`), Arista EOS та Nokia SR Linux надають прямий доступ до таблиць ядра Linux та моделей gNMI/JSON.' }
      ],
      architectureDetails: [
        '**Juniper Junos OS** розділяє candidate і active конфігурації (`show configuration | display set`, `commit`, `rollback 0`) та використовує `show interfaces diagnostics optics` для DOM.',
        '**Arista EOS** поєднує звичний CLI з базою станів Sysdb; ключові команди фабрики — `show mlag` та `show bgp summary`.',
        '**NVIDIA Cumulus Linux (NVUE)** замінює ручне редагування файлів на єдиний інтерфейс `nv show`, `nv set`, `nv config diff`, `nv config apply` та `nv config save`.',
        '**Nokia SR Linux** побудована на YANG-ієрархії (`enter candidate`, `info`, `info flat`, `commit validate`, `commit now`, `discard now`, `save startup`).',
        '**Huawei VRP** використовує `display` замість `show` (`display interface brief`, `display eth-trunk`, `display current-configuration`, `system-view`, `save`).'
      ],
      cliTitles: [
        '6. Juniper Networks (Junos OS — EX / QFX) — 20 базових команд',
        '7. Arista Networks (EOS) — 20 базових команд',
        '8. NVIDIA Networking (Cumulus Linux — NVUE) — 20 базових команд',
        '9. Nokia (SR Linux) — 20 базових команд',
        '10. Huawei (VRP — CloudEngine / S-Series) — 20 базових команд'
      ],
      comparisonTable: {
        title: 'Матриця CLI для Data Center та SP NOS',
        headers: ['Операція', 'Junos OS', 'Arista EOS', 'Cumulus NVUE', 'Nokia SR Linux', 'Huawei VRP'],
        rows: [
          ['Режим конфігурації', '`configure`', '`configure terminal`', '`nv set ...`', '`enter candidate`', '`system-view`'],
          ['Перегляд змін / Валідація', '`show | compare` / `commit check`', 'Config session `show session-config diffs`', '`nv config diff`', '`diff` / `commit validate`', '`display configuration candidate`'],
          ['Застосування / Збереження', '`commit` / `rollback 0`', '`write memory`', '`nv config apply` + `nv config save`', '`commit now` + `save startup`', '`commit` + `save`'],
          ['BGP / EVPN', '`show bgp summary`', '`show bgp summary`', '`nv show evpn` / `nv show router bgp neighbor`', '`show network-instance default protocols bgp neighbor`', '`display bgp peer`'],
          ['Оптика DOM', '`show interfaces diagnostics optics`', '`show interfaces transceiver`', '`nv show interface <int> transceiver`', '`show interface <int> transceiver`', '`display transceiver interface <int> verbose`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Leaf-комутатор EVPN-VXLAN втрачає BGP-сесію underlay або розсинхронізує MLAG після вікна обслуговування',
          causes: [
            'Зміни застосовані (`nv config apply` або `commit`), але не збережені у startup (`nv config save`), що призвело до відкату після перезавантаження.',
            'Зниження оптичного рівня RX на аплінку leaf-spine.'
          ],
          resolution: [
            'Перевірте стан BGP і MLAG (`show bgp summary` / `show mlag` на EOS; `nv show router bgp neighbor` / `nv show mlag` на Cumulus).',
            'Перевірте DOM-рівні трансиверів (`show interfaces diagnostics optics`, `show interfaces transceiver`, `nv show interface <int> transceiver`) та збережіть конфігурацію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте життєвий цикл коміту конфігурації в Junos OS, NVIDIA Cumulus NVUE, Nokia SR Linux та Arista EOS.',
          a: 'Junos (`configure` -> `commit check` -> `commit` / `rollback 0`), Cumulus NVUE (`nv set` -> `nv config diff` -> `nv config apply` -> `nv config save`) та Nokia SR Linux (`enter candidate` -> `diff` -> `commit validate` -> `commit now` -> `save startup`) є транзакційними за замовчуванням. Класичний Arista EOS застосовує команди миттєво в `configure terminal`, якщо явно не відкрити `configure session <name>` із `commit timer`.'
        }
      ],
      labExercise: {
        title: 'Мульти-NOS аудит фабрики Leaf-Spine',
        objectives: [
          'Виконати ідентичну 5-крокову перевірку здоров’я (Інтерфейси, LLDP, MLAG/LAG, BGP/EVPN, Оптика DOM) на Junos, EOS, NVUE, SR Linux та VRP.'
        ],
        steps: [
          'Випишіть точні 5 команд для кожної з 5 Data Center NOS платформ.',
          'Позначте платформи, де застосування змін і збереження у startup — це дві окремі команди.'
        ]
      }
    },
    'cli-ngfw-adc-ddi-sase-5': {
      title: 'CLI для NGFW, ADC, DDI та SASE: Palo Alto PAN-OS, Check Point Gaia, F5 BIG-IP TMOS, Infoblox NIOS та Zscaler ZPA',
      overview: 'Сеньйор-інженери регулярно проводять траблшутинг шляхів трафіку крізь **міжмережеві екрани NGFW (Palo Alto PAN-OS, Check Point Gaia)**, **балансувальники ADC (F5 BIG-IP TMOS)**, **системи DDI (Infoblox NIOS)** та **хмарні конектори SSE/SASE (Zscaler ZPA)**. Нижче зібрано по 20 базових команд діагностики, таблиць сесій, HA, захоплення пакетів та сервісів для всіх 5 вендорів.',
      keyConcepts: [
        { term: 'Сесії та трасування пакетів на NGFW', detail: 'PAN-OS використовує `show session all` / `show counter global` / `test security-policy-match`; Check Point Gaia — `fw tab -t connections -s`, `fw monitor`, `fw ctl pstat` та `cpview`.' },
        { term: 'Стан Virtual Server та пулів на ADC', detail: 'F5 BIG-IP використовує оболонку `tmsh` для перевірки `ltm virtual`, `ltm pool`, `sys connection`, `cm failover-status` і захоплення пакетів `tcpdump -nni 0.0:nnn`.' },
        { term: 'DDI та хмарні конектори SASE', detail: 'Infoblox NIOS надає `show status`, `show db_replication`, `show dns`, `show dhcp` і `set traffic_capture`. Zscaler — це хмарний сервіс без власної комутаторної CLI; діагностика виконується на Linux-віртуалках **ZPA App Connector / Branch Connector** через `systemctl`, `journalctl`, `ss`, `dig`, `curl` та `openssl s_client`.' }
      ],
      architectureDetails: [
        '**Palo Alto PAN-OS** розділяє операційний режим (`show ...`, `test ...`) та режим конфігурації (`configure`, `show`, `commit`).',
        '**Check Point Gaia** поєднує Clish (`show interfaces`, `show route`, `save config`) та Expert/kernel-утиліти (`cphaprob state`, `fw tab`, `fw monitor`, `cpstat fw`, `cpview`).',
        '**F5 BIG-IP TMOS** об’єднує мережеву й LTM-телеметрію в `tmsh show ...` та `tmsh list net`, а `qkview` формує повний пакет діагностики.',
        '**Infoblox NIOS** використовує спеціалізований CLI для контролю стану Grid/HA (`show status`, `show db_replication`), служб DNS/DHCP і захоплення пакетів.',
        '**Zscaler ZPA App Connector** працює на базі Linux; для перевірки зв’язку з хмарою використовуються `curl -I https://gateway.zscaler.net`, `openssl s_client`, `chronyc tracking` та `journalctl -u zpa-connector -f`.'
      ],
      cliTitles: [
        '11. Palo Alto Networks (PAN-OS — NGFW) — 20 базових команд',
        '12. Check Point (Gaia OS — NGFW) — 20 базових команд',
        '13. F5 Networks (BIG-IP TMOS — ADC) — 20 базових команд',
        '14. Infoblox (NIOS — DDI: DNS / DHCP / IPAM) — 20 базових команд',
        '15. Zscaler (Cloud SSE / SASE — Linux CLI на ZPA App Connector) — 20 базових команд'
      ],
      comparisonTable: {
        title: 'Матриця діагностики NGFW, ADC, DDI та SASE',
        headers: ['Задача діагностики', 'Palo Alto PAN-OS', 'Check Point Gaia', 'F5 BIG-IP TMOS', 'Infoblox NIOS', 'Zscaler ZPA VM'],
        rows: [
          ['Статус HA / Кластера', '`show high-availability state`', '`cphaprob state`', '`tmsh show cm failover-status`', '`show status`', 'Резервні App Connectors у порталі + `systemctl status zpa-connector`'],
          ['Активні сесії', '`show session all`', '`fw tab -t connections -s`', '`tmsh show sys connection`', '`show dns` / `show dhcp`', '`ss -tulnp`'],
          ['Захоплення пакетів', '`debug dataplane packet-diag`', '`fw monitor` / `tcpdump -i <int>`', '`tcpdump -nni 0.0:nnn`', 'GUI Packet Capture / `traffic_capture`', '`tcpdump -i any`'],
          ['Маршрути та ARP', '`show routing route` / `show arp all`', '`show route` / `show arp dynamic all`', '`tmsh show net route` / `tmsh show net arp`', '`show routes` / `show arp`', '`ip route show` / `ip neigh show`'],
          ['Збереження конфігу', '`commit`', '`save config`', '`tmsh save sys config`', 'Автозбереження на `set`', 'Push з хмари / `systemctl restart`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Додаток за F5 BIG-IP та Palo Alto / Check Point NGFW не відкривається у віддалених користувачів Zscaler ZPA',
          causes: [
            'ZPA App Connector не може відрезолвити внутрішній DNS (`dig <domain>`) або втрачає TLS-зв’язок із хмарою (`curl -I https://gateway.zscaler.net`).',
            'Упали учасники пулу на F5 (`tmsh show ltm pool`) або NGFW дропає асиметричний зворотний трафік (`show counter global` / `fw ctl pstat`).'
          ],
          resolution: [
            'На ZPA Connector перевірте `systemctl status zpa-connector`, `journalctl -u zpa-connector -f`, `dig <domain>` та `chronyc tracking` (розсинхрон часу ламає TLS).',
            'На F5 перевірте `tmsh show ltm virtual` і `tmsh show ltm pool`; на NGFW перевірте `show session all` / `fw tab -t connections -s`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як провести CLI-діагностику збою Zscaler ZPA App Connector, якщо у Zscaler немає власної світч-CLI?',
          a: 'Zscaler — це хмарний SSE/SASE-сервіс, тому CLI-діагностика виконується на Linux-віртуалці ZPA App Connector: перевіряємо сервіс (`systemctl status zpa-connector`, `journalctl -u zpa-connector -f`), внутрішній DNS (`resolvectl status`, `dig <domain>`), вихідний TLS до шлюзу Zscaler (`curl -I https://gateway.zscaler.net`, `openssl s_client`), синхронізацію NTP (`chronyc tracking`) та сокети/маршрути (`ss -tulnp`, `ip route show`).'
        }
      ],
      labExercise: {
        title: 'Наскрізна перевірка шляху Edge → NGFW → ADC',
        objectives: [
          'Простежити потік клієнта від Zscaler ZPA Connector крізь PAN-OS / Check Point Gaia до Virtual Server на F5 BIG-IP із резолвінгом через Infoblox DNS.'
        ],
        steps: [
          'Перевірте DNS-резолвінг та синхронізацію часу на ZPA Connector (`dig`, `chronyc tracking`).',
          'Переконайтеся у справності HA та створенні сесії на NGFW (`show high-availability state` / `cphaprob state`).',
          'Перевірте Virtual Server, Pool та активне з’єднання на F5 (`tmsh show ltm virtual`, `tmsh show ltm pool`, `tmsh show sys connection`).'
        ]
      }
    }
  }
};
