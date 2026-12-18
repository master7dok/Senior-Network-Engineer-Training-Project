// Localized Batch 2 additions across cisco (8 topics) and services (8 topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, tmsh/iRules/REST snippets, protocol names, and industry acronyms remain strictly in English.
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

  for (const vendorId of ['cisco', 'services']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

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

  // =========================================================================
  // NEW CATEGORIES UNDER services (4)
  // =========================================================================
  regCat(
    'services',
    'adc-load-balancing-f5',
    {
      name: 'ADC та глобальне балансування трафіку (F5 BIG-IP)',
      summary: 'Механіка full-proxy TCP на F5 BIG-IP LTM, вичерпання портів SNAT, мультиплексування OneConnect, BIG-IP DNS (GTM) Wide IP та iQuery, TLS 1.3 Cipher Groups і безпечні iRules.'
    },
    {
      name: 'ADC i globalne równoważenie ruchu (F5 BIG-IP)',
      summary: 'Mechanika full-proxy TCP na F5 BIG-IP LTM, wyczerpanie portów SNAT, multipleksowanie OneConnect, BIG-IP DNS (GTM) Wide IP oraz iQuery, TLS 1.3 Cipher Groups i bezpieczne iRules.'
    }
  );

  regCat(
    'services',
    'enterprise-ngfw-checkpoint',
    {
      name: 'Корпоративні NGFW та гіпермасштабовані кластери (Check Point R81.20/R82)',
      summary: 'Висока доступність ClusterXL та синхронізація станів на Check Point R81.20/R82, CCP multicast/broadcast, Quantum Maestro Hyperscale Security Groups, VSX та інспекція fw monitor.'
    },
    {
      name: 'Korporacyjne zapory NGFW i klastry hiperskalowe (Check Point R81.20/R82)',
      summary: 'Wysoka dostępność ClusterXL i synchronizacja stanów na Check Point R81.20/R82, CCP multicast/broadcast, Quantum Maestro Hyperscale Security Groups, VSX oraz inspekcja fw monitor.'
    }
  );

  regCat(
    'services',
    'sase-ztna-zscaler',
    {
      name: 'SASE та Zero Trust Edge (Zscaler ZIA і ZPA)',
      summary: 'Перенаправлення філіального трафіку Zscaler Internet Access (ZIA) через GRE/IKEv2 IPsec, Surrogate IP, винятки SSL-інспекції та PAC-файли, а також архітектура ZPA App Connector.'
    },
    {
      name: 'SASE i brzeg Zero Trust (Zscaler ZIA i ZPA)',
      summary: 'Kierowanie ruchu oddziałów w Zscaler Internet Access (ZIA) przez tunele GRE/IKEv2 IPsec, Surrogate IP, wyjątki inspekcji SSL i kolejność PAC oraz architektura ZPA App Connector.'
    }
  );

  regCat(
    'services',
    'enterprise-ddi-infoblox',
    {
      name: 'Корпоративний DDI — Infoblox NIOS Grid і DNSSEC',
      summary: 'Відмовостійкість Infoblox NIOS 9.x Grid Master HA і Grid Master Candidate, Anycast BGP DNS/NTP, Split-Horizon DNS views, DHCP Failover (TCP/647) та безпечна ротація ключів DNSSEC ZSK/KSK.'
    },
    {
      name: 'Korporacyjne DDI — Infoblox NIOS Grid i DNSSEC',
      summary: 'Wysoka dostępność Infoblox NIOS 9.x Grid Master HA i Grid Master Candidate, Anycast BGP DNS/NTP, widoki Split-Horizon DNS, DHCP Failover (TCP/647) oraz bezpieczna rotacja kluczy DNSSEC ZSK/KSK.'
    }
  );

  // =========================================================================
  // NEW SUBCATEGORIES UNDER cisco (2) & services (4)
  // =========================================================================
  regSub(
    'cisco',
    'campus-bgp-evpn-vxlan',
    {
      name: 'Кампусна фабрика BGP EVPN VXLAN (без SD-Access)',
      summary: 'Стандартні кампусні фабрики BGP EVPN VXLAN на IOS-XE 17.x Catalyst 9000: розподілені шлюзи Anycast Gateway SVI, симетричний IRB та Ingress Replication проти PIM multicast.'
    },
    {
      name: 'Kampusowa fabryka BGP EVPN VXLAN (bez SD-Access)',
      summary: 'Oparte na standardach fabryki kampusowe BGP EVPN VXLAN w IOS-XE 17.x Catalyst 9000: rozproszone bramy Anycast Gateway SVI, symetryczny IRB oraz Ingress Replication vs PIM multicast.'
    }
  );

  regSub(
    'cisco',
    'ise-ha-pki-survivability',
    {
      name: 'Висока доступність Cisco ISE, PKI та виживаність доступу',
      summary: 'Проєктування розподілених кластерів ISE 3.x PAN/MnT/PSN, таймери RADIUS dead-time за балансувальником, відмовостійкість EAP-TLS OCSP/CRL і резервний Critical Auth ACL/VLAN у IBNS 2.0.'
    },
    {
      name: 'Wysoka dostępność Cisco ISE, PKI i ciągłość dostępu',
      summary: 'Projektowanie rozproszonych klastrów ISE 3.x PAN/MnT/PSN, strojenie timerów RADIUS dead-time za balancerem, odporność EAP-TLS OCSP/CRL oraz mechanizmy Critical Auth ACL/VLAN w IBNS 2.0.'
    }
  );

  regSub(
    'services',
    'f5-bigip-ltm-dns',
    {
      name: 'BIG-IP LTM Full-Proxy, TLS 1.3, iRules та BIG-IP DNS (GTM)',
      summary: 'Корпоративне керування трафіком L4/L7, масштабування пулів SNAT, SSL offload проти повторного шифрування та міжЦОДне балансування GSLB.'
    },
    {
      name: 'BIG-IP LTM Full-Proxy, TLS 1.3, iRules i BIG-IP DNS (GTM)',
      summary: 'Korporacyjne zarządzanie ruchem L4/L7, wymiarowanie pul SNAT, odciążanie SSL vs ponowne szyfrowanie oraz wielocentrowe równoważenie GSLB.'
    }
  );

  regSub(
    'services',
    'checkpoint-clusterxl-maestro',
    {
      name: 'ClusterXL HA, Maestro Hyperscale та VSX',
      summary: 'Протокол Cluster Control Protocol (CCP), діагностика split-brain, архітектура Maestro SMO/BPE, маршрутизація VSX/VSNext і трасування ланцюжка пакетів fw monitor.'
    },
    {
      name: 'ClusterXL HA, Maestro Hyperscale i VSX',
      summary: 'Protokół Cluster Control Protocol (CCP), diagnostyka split-brain, architektura Maestro SMO/BPE, routing VSX/VSNext oraz śledzenie łańcucha pakietów fw monitor.'
    }
  );

  regSub(
    'services',
    'zscaler-zia-zpa-architecture',
    {
      name: 'Перенаправлення трафіку ZIA та Zero Trust App Connectors у ZPA',
      summary: 'Філіальне тунелювання, ідентифікація користувачів без NAT, винятки TLS-інспекції, пріоритет правил PAC і інженерія затримок мікротунелів ZPA.'
    },
    {
      name: 'Przekierowanie ruchu ZIA i App Connectory Zero Trust w ZPA',
      summary: 'Tunelowanie oddziałowe, atrybucja użytkowników bez NAT, wykluczenia inspekcji TLS, kolejność reguł PAC oraz inżynieria opóźnień mikrotuneli ZPA.'
    }
  );

  regSub(
    'services',
    'infoblox-nios-grid-dnssec',
    {
      name: 'NIOS Grid HA, Anycast BGP, Split-DNS, DHCP Failover та DNSSEC',
      summary: 'Критична відмовостійкість DDI, реплікація бази Grid, відкликання анонсів Anycast при збої служб та криптографічний підпис зон DNS.'
    },
    {
      name: 'NIOS Grid HA, Anycast BGP, Split-DNS, DHCP Failover i DNSSEC',
      summary: 'Kluczowa odporność DDI, replikacja bazy Grid, wycofywanie tras Anycast przy awarii usług oraz kryptograficzne podpisywanie stref DNS.'
    }
  );

  // =========================================================================
  // CISCO 1: cisco-c9500-c9600-svl-dad
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-c9500-c9600-svl-dad',
    {
      title: 'Розрахунок пропускної здатності StackWise Virtual Link на Catalyst 9500/9600, Dual-Active Detection (ePAgP проти Fast Hello) і відновлення',
      designBrief: 'Розраховуйте канали StackWise Virtual Link на Catalyst 9500/9600 для запобігання насиченню схід-захід у MEC, розгортайте резервований DAD (Fast Hello + ePAgP) і детерміновано відновлюйте розділення dual-active без подвійного перезавантаження.',
      overview: 'StackWise Virtual (SVL) об’єднує два комутатори Catalyst 9500 або 9600 в єдину логічну площину керування через Ethernet-канали 10G/25G/40G/100G, але недостатньо розраховані зв’язки SVL чи крихкі топології Dual-Active Detection (DAD) перетворюють дрібні збої оптики на загальнокампусні аварії split-brain. Старші архітектори повинні розраховувати бюджет міжшасійного трафіку схід-захід, розуміти взаємодію локальної переваги пересилання ASIC UADP на Catalyst 9000 із трафіком orphan-портів, порівнювати межі відмов Enhanced PAgP і Fast Hello DAD та проводити детерміноване відновлення після Dual-Active без втрати активного шасі.',
      keyConcepts: [
        {
          term: 'Розрахунок смуги SVL та перевага локального пересилання (Local Forwarding)',
          detail: 'ASIC UADP на Catalyst 9500/9600 віддають перевагу локальному пересиланню трафіку Multi-Chassis EtherChannel (MEC) через порти приймального шасі, доки локальний лінк активний. SVL переносить IPC площини керування (синхронізацію SSO, оновлення маршрутизації), реплікацію multicast, потоки одиночних orphan-портів та асиметричний аварійний трафік при втраті аплінків одного шасі. Розраховуйте SVL щонайменше як 1:2–1:1 до пікового попиту аплінків/orphan одного шасі (мінімум 2x 25G/40G/100G на різних лінійних картах або ядрах ASIC).'
        },
        {
          term: 'Dual-Active Detection: Fast Hello проти Enhanced PAgP (прямий L2 / без BFD DAD на Cat 9K)',
          detail: 'SVL на Catalyst 9400/9500/9600 підтримує ЛИШЕ два механізми DAD: (1) Fast Hello DAD, що надсилає субсекундні серцебиття через прямі L2 Ethernet-лінки точка-точка (до 4 лінків; проміжні L2-комутатори НЕ підтримуються, а трафік користувачів заборонено), і (2) Enhanced PAgP (ePAgP) усередині кадрів PAgP поверх низхідного Cisco MEC (`channel-group mode desirable` із `pagp trust`). BFD НЕ підтримується для SVL DAD на Catalyst 9000.'
        },
        {
          term: 'Обмеження лінків SVL та апаратні вимоги',
          detail: 'Усі порти-учасники SVL повинні мати однакову швидкість/дуплекс (10G/25G/40G/100G або 400G на 9500X/9600X — ніколи не 1G-інтерфейси, breakout-порти, SFP-10G-T-X чи змішані швидкості), належати одному пучку (`stackwise-virtual link 1`, макс. 8 портів) і резервувати VLAN 4094 на моделях, окрім 9500X, для IPC. Зміна домену чи прив’язки SVL потребує `write memory` та перезавантаження.'
        },
        {
          term: 'Ізоляція в режимі відновлення (Dual-Active Recovery Mode)',
          detail: 'Втрата ОДНОГО фізичного лінка SVL у пучку з >=2 учасників зберігає роботу SVL та SSO без підвищення Standby. Лише коли падають УСІ фізичні лінки SVL, поки DAD виявляє партнера, попереднє Active-шасі переходить у Recovery Mode (`%STACKMGR-1-DUAL_ACTIVE_RECOVERY`) і переводить усі не-SVL/не-DAD інтерфейси у стан `Recovery` (err-disable).'
        },
        {
          term: 'Автоперезавантаження відновлення (Recovery Reload: типово увімкнено проти вимкненого)',
          detail: 'Після відновлення фізичних лінків SVL за замовчуванням (`Recovery Reload: Enabled`) ізольоване шасі в Recovery Mode автоматично перезавантажується для чистого повернення як `STANDBY HOT`. Лише коли явно налаштовано `dual-active recovery-reload-disable`, воно лишається в Recovery Mode до ручного `reload` — ніколи не виконуйте `no shutdown` вручну на портах у стані Recovery.'
        }
      ],
      architectureDetails: [
        'Фізична диверсифікація волокон SVL та ядер ASIC: на Catalyst 9600 (SUP-1/SUP-2 + C9600-LC-48YL/24C) та Catalyst 9500X/9500H термінуйте 2–4 лінки SVL на різних лінійних картах або окремих зрізах UADP ASIC і в різних оптичних трасах. Розміщення обох лінків SVL у сусідніх портах одного модуля чи спільної кабельної каналізації перетворює єдиний інцидент із патч-кордом на миттєве розділення dual-active.',
        'Глибокий захист ePAgP + Fast Hello: якщо єдиний кабель Fast Hello DAD буде від’єднаний одночасно з обривом SVL, DAD не виявить розділення, і ОБИДВА комутатори працюватимуть як Active з ідентичними системними MAC та SVI! Виробничі кампусні ядра поєднують щонайменше два виділені порти Fast Hello DAD (різні траси) ІЗ ePAgP DAD на довіреному низхідному MEC, де це підтримується.',
        'Передумови та попередження про операційний ризик: перед розгортанням або розширенням SVL на Catalyst 9500/9600 переконайтеся в ідентичності апаратних PID, наявності ліцензії Network Advantage, збігу версії IOS-XE 17.x у режимі Install та однакових шаблонів `system mtu` / SDM. І лінки SVL, і лінки Fast Hello DAD МАЮТЬ бути прямими фізичними Ethernet-з’єднаннями між двома шасі (документація Cisco вимагає прямого підключення — ніколи не маршрутизуйте Fast Hello DAD через проміжний L2-комутатор і не використовуйте breakout / SFP-10G-T-X / 1G для SVL).',
        'Детермінований відкат (Rollback): збережіть поточні конфігурації (`copy running-config flash:pre-svl-baseline.cfg`) перед зміною SVL або DAD. Якщо новий лінк SVL дестабілізує пучок або дає помилки CRC, вимкніть лише доданий порт (`shutdown`), перевірте, що `show stackwise-virtual link` показує `Up` на наявних портах, і видаліть `stackwise-virtual link 1` з проблемного порту. Після аварійного Dual-Active спочатку відновіть фізичні лінки SVL, підтвердьте стабільність Active-шасі й перезавантажте ЛИШЕ шасі в Recovery Mode (`redundancy reload peer`).'
      ],
      cliTitles: [
        'Налаштування резервованого пучка SVL, Fast Hello DAD та ePAgP на Catalyst 9500/9600',
        'Діагностика смуги SVL, стану DAD, Recovery Mode та оптичних трансиверів'
      ],
      expected: 'Simulated evidence (offline lab model): `show switch` показує Switch 1 `Active` (Priority 15) і Switch 2 `Standby` (Priority 14); `show stackwise-virtual link` підтверджує `Hu1/0/49–50` і `Hu2/0/49–50` у стані `Link Status: Up` / `Protocol Status: Up`; `show stackwise-virtual dual-active-detection` показує Fast Hello DAD `Up` і активну довіру ePAgP на `Po10`.',
      comparisonTable: {
        title: 'Порівняння механізмів Dual-Active Detection (DAD) на Catalyst 9500/9600',
        headers: ['Атрибут', 'Fast Hello DAD', 'Enhanced PAgP (ePAgP) DAD', 'Лише SVL (без DAD)'],
        rows: [
          ['Виділені порти', '1–4 виділені порти 1G/10G/25G на комутатор', 'Нуль додаткових портів (поверх MEC)', 'Нуль'],
          ['Залежність від сусіда', 'Відсутня (прямий лінк між шасі)', 'Потребує Cisco-сусіда з підтримкою ePAgP', 'Відсутня'],
          ['Швидкість виявлення', 'Субсекундна (~200–400 мс)', 'Субсекундна через невідповідність PAgP TLV', 'Не здатний виявити split-brain'],
          ['Ризик split-brain', 'Дуже низький за >=2 диверсифікованих лінків', 'Низький за >=2 комутаторів доступу в MEC', 'Катастрофічний конфлікт IP/MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Обидва Catalyst 9600 реєструють `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` або одне шасі лишається ізольованим із вимкненими портами доступу й аплінку в стані Recovery',
          causes: [
            'Усі фізичні лінки SVL впали одночасно (розрив патч-корду, вийнятий QSFP28 або скидання карти), тоді як лінк Fast Hello чи ePAgP DAD залишився активним.',
            'Фізичні лінки SVL відновлено, але ізольоване шасі не перезавантажили для повторної синхронізації SSO Standby.'
          ],
          resolution: [
            'Перевірте через консольний порт / mgmt0 команди `show switch` і `show stackwise-virtual link` на обох комутаторах, щоб визначити Active-шасі й підтвердити відновлення SVL.',
            'Переконайтеся, що `show interfaces transceiver detail` показує нормальний рівень RX на всіх портах SVL. За стандартного Recovery Reload відновлення SVL автоматично перезавантажує ізольований комутатор; якщо активно `dual-active recovery-reload-disable`, виконайте `reload` ЛИШЕ на шасі у Dual-Active Recovery Mode для повернення як `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Трафік через пару Catalyst 9500 SVL періодично зазнає втрат під час резервного копіювання попри низьке загальне завантаження аплінків',
          causes: [
            'Одиночні orphan-хости на Switch 1 надсилають інтенсивні потоки на аплінки Switch 2 (або трапилося асиметричне перемикання MEC після втрати аплінків одного шасі), перенаситивши недостатній лінк 1x 10G/25G SVL.',
            'Дисбаланс хешування MEC або втрати в чергах QoS на пучку SVL.'
          ],
          resolution: [
            'Перевірте `show interfaces Hu1/0/49 counters` і `show stackwise-virtual bandwidth` під піковим навантаженням для виявлення відкидань на SVL.',
            'Розширте SVL щонайменше до 2x–4x 25G/100G лінків на різних ASIC/модулях і підключіть сервери та міжмережеві екрани з великим трафіком через LACP MEC до обох шасі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як розрахувати необхідну пропускну здатність пучка SVL на парі Catalyst 9500/9600, коли всі комутатори доступу підключені через подвійний MEC?',
          a: 'У здоровому режимі UADP ASIC пересилають трафік MEC локально на приймальному шасі, тому завантаження SVL мінімальне (IPC керування, multicast і broadcast). Проте при відмові аплінків одного шасі або наявності одиночних orphan-портів 50%–100% вхідного трафіку одного шасі прямує через SVL до вцілілих аплінків партнера. Тому смугу SVL закладають мінімум на 50%–100% пікового нелокального/аварійного трафіку одного шасі — зазвичай >= 2x 40G/100G через різні модулі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому поєднання Fast Hello DAD із ePAgP DAD захищає від катастрофічного split-brain, коли одне кабельне прокладання несе і SVL, і DAD-волокно?',
          a: 'Якщо кабель Fast Hello DAD проходить у тому ж патч-панелі або лотку, що й лінки SVL, єдиний фізичний обрив розрізає ОДНОЧАСНО SVL і Fast Hello — залишаючи обидва шасі в ролі Active з ідентичними SVI та MAC. Додавання ePAgP DAD поверх географічно окремого низхідного MEC забезпечує незалежний канал виявлення розділення й ізолює одне шасі в Recovery Mode.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому після обриву SVL та входу шасі в Dual-Active Recovery Mode не можна вручну вмикати порти командою `no shut` після ремонту волокна?',
          a: 'Після переходу в Dual-Active Recovery Mode площина керування ізольованого шасі розійшлася з Active-комутатором. Примусове підняття портів миттєво створює конфлікти MAC/IP. Потрібно спершу переконатися у справності фізичних лінків SVL і не чіпати Active-вузол: за стандартного Recovery Reload ізольоване шасі перезавантажиться автоматично (або перезавантажте ЛИШЕ шасі в Recovery Mode вручну, якщо увімкнено `dual-active recovery-reload-disable`), щоб воно виконала повну синхронізацію таблиць SSO як Standby Hot.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Розрахунок SVL, подвійний DAD і відновлення з Recovery Mode',
        objectives: [
          'Перевірити перевагу локального пересилання на здоровому MEC проти транзиту через SVL при втраті аплінку одного шасі.',
          'Протестувати спрацювання Fast Hello + ePAgP DAD та чисте перезавантаження вузла з Recovery Mode.'
        ],
        steps: [
          'Налаштуйте `stackwise-virtual domain 20` на двох комутаторах Catalyst 9500/9600 з двома лінками SVL, одним виділеним портом Fast Hello DAD та MEC із ePAgP.',
          'Пропустіть трафік схід-захід через MEC та перевірте `show stackwise-virtual bandwidth` і лічильники портів для підтвердження локального пересилання.',
          'Вимкніть усі лінки SVL на Switch 2; переконайтеся, що Switch 2 переходить у Recovery Mode (`show switch`), а Switch 1 зберігає роботу MEC.',
          'Поверніть лінки SVL і перезавантажте ЛИШЕ Switch 2 (`redundancy reload peer`) до відновлення статусу `STANDBY HOT`.'
        ]
      }
    },
    {
      title: 'Wymiarowanie pasma StackWise Virtual Link na Catalyst 9500/9600, Dual-Active Detection (ePAgP vs Fast Hello) i odtwarzanie',
      designBrief: 'Wymiaruj łącza StackWise Virtual Link na Catalyst 9500/9600 tak, aby zapobiec nasyceniu ruchu wschód-zachód w MEC, wdrażaj redundantny DAD (Fast Hello + ePAgP) oraz deterministycznie odtwarzaj podział dual-active bez podwójnego restartu.',
      overview: 'StackWise Virtual (SVL) łączy dwa przełączniki Catalyst 9500 lub 9600 w jedną logiczną płaszczyznę sterowania przez łącza Ethernet 10G/25G/40G/100G, lecz niedoszacowane wiązki SVL lub kruche topologie Dual-Active Detection (DAD) zamieniają drobne usterki optyki w awarie split-brain całego kampusu. Starsi architekci muszą wyliczyć budżet pasma między obudowami, rozumieć współpracę lokalnej preferencji przekazywania układów ASIC UADP z ruchem portów orphan, porównywać granice awarii Enhanced PAgP i Fast Hello DAD oraz przeprowadzać deterministyczne odtwarzanie Dual-Active bez przerywania pracy ocalałego Active.',
      keyConcepts: [
        {
          term: 'Wymiarowanie pasma SVL i preferencja przekazywania lokalnego (Local Forwarding)',
          detail: 'Układy ASIC UADP w Catalyst 9500/9600 preferują lokalne przekazywanie ruchu Multi-Chassis EtherChannel (MEC) przez porty przełącznika odbierającego, dopóki lokalne łącze działa. SVL przenosi ruch sterujący IPC (synchronizacja SSO, aktualizacje routingu), replikację multicast, przepływy portów orphan oraz ruch awaryjny przy utracie uplinków jednej obudowy. Wymiaruj SVL na co najmniej 1:2–1:1 szczytowego ruchu uplink/orphan jednej obudowy (minimum 2x 25G/40G/100G na różnych kartach liniowych lub rdzeniach ASIC).'
        },
        {
          term: 'Dual-Active Detection: Fast Hello vs Enhanced PAgP (bezpośrednie L2 / brak BFD DAD na Cat 9K)',
          detail: 'SVL na Catalyst 9400/9500/9600 wspiera WYŁĄCZNIE dwie metody DAD: (1) Fast Hello DAD wysyłające subsekundowe pakiety podtrzymania przez bezpośrednie łącza L2 punkt-punkt (do 4 łączy; pośrednie przełączniki L2 NIE są obsługiwane, a ruch użytkowników jest zabroniony) oraz (2) Enhanced PAgP (ePAgP) wewnątrz ramek PAgP na dolnym Cisco MEC (`channel-group mode desirable` z `pagp trust`). BFD NIE jest wspieraną metodą SVL DAD na Catalyst 9000.'
        },
        {
          term: 'Ograniczenia łączy SVL i zasady sprzętowe',
          detail: 'Wszystkie porty członkowskie SVL muszą mieć identyczną prędkość/dupleks (10G/25G/40G/100G lub 400G na 9500X/9600X — nigdy porty 1G, breakout ani SFP-10G-T-X i bez mieszania prędkości), należeć do tej samej wiązki (`stackwise-virtual link 1`, maks. 8 portów) i rezerwować VLAN 4094 na modelach innych niż 9500X dla IPC. Zmiana domeny lub portów SVL wymaga `write memory` i restartu.'
        },
        {
          term: 'Izolacja w trybie Dual-Active Recovery Mode',
          detail: 'Utrata JEDNEGO fizycznego łącza SVL w wiązce >=2 członków podtrzymuje działanie SVL i SSO bez promocji Standby. Dopiero gdy padną WSZYSTKIE fizyczne łącza SVL przy aktywnym DAD, poprzedni Active przechodzi w Recovery Mode (`%STACKMGR-1-DUAL_ACTIVE_RECOVERY`) i wprowadza wszystkie interfejsy poza SVL/DAD w stan `Recovery` (err-disable).'
        },
        {
          term: 'Dual-Active Recovery Reload (domyślny auto-restart vs wyłączony)',
          detail: 'Po naprawie fizycznych łączy SVL domyślnie (`Recovery Reload: Enabled`) odizolowana obudowa w Recovery Mode automatycznie restartuje się, aby wrócić czysto jako `STANDBY HOT`. Dopiero jawna konfiguracja `dual-active recovery-reload-disable` zatrzymuje ją w Recovery Mode do ręcznego `reload` — nigdy nie wykonuj ręcznie `no shutdown` na portach w stanie Recovery.'
        }
      ],
      architectureDetails: [
        'Dywersyfikacja włókien SVL i rdzeni ASIC: na Catalyst 9600 (SUP-1/SUP-2 + C9600-LC-48YL/24C) oraz Catalyst 9500X/9500H umieszczaj 2–4 łącza SVL na różnych kartach liniowych lub osobnych blokach UADP ASIC oraz w oddzielnych trasach światłowodowych. Umieszczenie obu łączy SVL w sąsiednich portach jednej klatki lub w jednym peszlu powoduje, że pojedyncze uszkodzenie kabla natychmiast wywołuje podział dual-active.',
        'Obrona warstwowa ePAgP + Fast Hello: jeśli dedykowany kabel Fast Hello DAD zostanie odłączony równocześnie z awarią SVL, DAD nie wykryje podziału i OBIE obudowy przejmą rolę Active z identycznymi MAC i SVI! Produkcyjne rdzenie kampusowe łączą co najmniej dwa dedykowane porty Fast Hello DAD (różne trasy) Z mechanizmem ePAgP DAD na zaufanym MEC dostępowym w dół, tam gdzie jest obsługiwany.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem lub rozbudową SVL na Catalyst 9500/9600 potwierdź identyczne PID sprzętowe, licencje Network Advantage, zgodne wersje IOS-XE 17.x w trybie Install oraz dopasowane szablony `system mtu` / SDM. Zarówno łącza SVL, jak i Fast Hello DAD MUSZĄ być bezpośrednimi fizycznymi połączeniami Ethernet między dwoma przełącznikami (dokumentacja Cisco wymaga bezpośrednich łączy — nigdy nie prowadź Fast Hello DAD przez pośredni przełącznik L2 ani nie używaj portów breakout / SFP-10G-T-X / 1G w SVL).',
        'Deterministyczny rollback: przed zmianą łączy SVL lub DAD wykonaj kopię zapasową (`copy running-config flash:pre-svl-baseline.cfg`). Jeśli dodane łącze SVL destabilizuje wiązkę lub generuje błędy CRC, wyłącz wyłącznie nowo dodany port (`shutdown`), upewnij się, że `show stackwise-virtual link` pokazuje `Up` na działających portach i usuń `stackwise-virtual link 1` z wadliwego portu. Po niezamierzonym podziale Dual-Active najpierw przywróć fizyczne łącza SVL, potwierdź stabilność Active i zrestartuj WYŁĄCZNIE obudowę w trybie Recovery (`redundancy reload peer`).'
      ],
      cliTitles: [
        'Konfiguracja redundantnej wiązki SVL, Fast Hello DAD i ePAgP na Catalyst 9500/9600',
        'Diagnostyka pasma SVL, stanu DAD, Recovery Mode i parametrów optyki'
      ],
      expected: 'Simulated evidence (offline lab model): `show switch` wykazuje Switch 1 `Active` (Priority 15) i Switch 2 `Standby` (Priority 14); `show stackwise-virtual link` potwierdza `Hu1/0/49–50` i `Hu2/0/49–50` w stanie `Link Status: Up` / `Protocol Status: Up`; `show stackwise-virtual dual-active-detection` potwierdza aktywny Fast Hello DAD `Up` oraz zaufanie ePAgP na `Po10`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów Dual-Active Detection (DAD) na Catalyst 9500/9600',
        headers: ['Atrybut', 'Fast Hello DAD', 'Enhanced PAgP (ePAgP) DAD', 'Tylko SVL (bez DAD)'],
        rows: [
          ['Dedykowane porty', '1–4 dedykowane porty 1G/10G/25G na przełącznik', 'Zero dodatkowych portów (w ramach MEC)', 'Zero'],
          ['Zależność od sąsiada', 'Brak (bezpośrednie łącze między obudowami)', 'Wymaga przełącznika Cisco wspierającego ePAgP', 'Brak'],
          ['Czas detekcji', 'Subsekundowy (~200–400 ms)', 'Subsekundowy przez niezgodność TLV PAgP', 'Brak wykrycia split-brain'],
          ['Ryzyko split-brain', 'Bardzo niskie przy >=2 różnych trasach DAD', 'Niskie przy >=2 przełącznikach w MEC', 'Katastrofalny konflikt IP/MAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oba przełączniki Catalyst 9600 logują `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` albo jedna obudowa pozostaje odizolowana ze wszystkimi portami w stanie Recovery',
          causes: [
            'Wszystkie fizyczne łącza SVL padły jednocześnie (przecięty światłowód, wysunięty QSFP28 lub reset karty), podczas gdy łącze Fast Hello lub ePAgP DAD działało nadal.',
            'Fizyczne łącza SVL zostały przywrócone, ale odizolowany przełącznik nie został zrestartowany w celu ponownej synchronizacji SSO Standby.'
          ],
          resolution: [
            'Sprawdź z portu konsolowego / mgmt0 polecenia `show switch` oraz `show stackwise-virtual link` na obu przełącznikach, aby ustalić Active i potwierdzić przywrócenie łączy SVL.',
            'Potwierdź prawidłowy poziom mocy RX w `show interfaces transceiver detail` na wszystkich portach SVL. Przy domyślnym Recovery Reload przywrócenie SVL automatycznie przeładowuje odizolowany przełącznik; jeśli aktywne jest `dual-active recovery-reload-disable`, wykonaj `reload` WYŁĄCZNIE na przełączniku w Recovery Mode, aby powrócił jako `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Ruch przez parę Catalyst 9500 SVL okresowo traci pakiety podczas okien backupu mimo niskiego średniego obciążenia uplinków',
          causes: [
            'Pojedyncze hosty orphan na Switch 1 kierują duży ruch do uplinków Switch 2 (lub nastąpiło asymetryczne przełączenie MEC po utracie uplinków jednej obudowy), nasycając zbyt wąskie łącze 1x 10G/25G SVL.',
            'Nierównomierne haszowanie MEC lub zrzuty kolejek QoS na wiązce SVL.'
          ],
          resolution: [
            'Sprawdź `show interfaces Hu1/0/49 counters` i `show stackwise-virtual bandwidth` w szczycie ruchu pod kątem odrzuceń na SVL.',
            'Rozbuduj wiązkę SVL do co najmniej 2x–4x 25G/100G przez różne ASIC/karty i podłącz obciążone serwery oraz zapory przez LACP MEC do obu obudów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak wyliczyć wymagane pasmo wiązki SVL dla pary Catalyst 9500/9600, gdy wszystkie przełączniki dostępowe są dwutorowo podłączone przez MEC?',
          a: 'W normalnych warunkach układy ASIC UADP przekazują ruch MEC lokalnie na przełączniku odbierającym, utrzymując niskie wykorzystanie SVL (ruch IPC sterowania, multicast i broadcast). Jednak podczas awarii uplinków jednej obudowy lub dla portów orphan 50%–100% ruchu wejściowego jednej obudowy przechodzi przez SVL do aktywnych uplinków partnera. Wymiaruj pasmo SVL na co najmniej 50%–100% szczytowego ruchu awaryjnego jednej obudowy — typowo >= 2x 40G/100G na różnych modułach.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego łączenie Fast Hello DAD z ePAgP DAD chroni przed katastrofalnym split-brain, gdy jeden kanał kablowy prowadzi zarówno SVL, jak i włókno DAD?',
          a: 'Jeśli dedykowany kabel Fast Hello DAD biegnie przez ten sam panel krosowy lub koryto kablowe co łącza SVL, pojedyncze przerwanie fizyczne odcina RÓWNOCZEŚNIE SVL i Fast Hello — pozostawiając oba przełączniki jako Active z identycznymi SVI i MAC. Dodanie ePAgP DAD po fizycznie odrębnym MEC w dół daje niezależną ścieżkę detekcji podziału i izoluje jedną obudowę w Recovery Mode.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego po naprawie światłowodu SVL nie wolno ręcznie wykonywać `no shut` na portach przełącznika, który przeszedł w Dual-Active Recovery Mode?',
          a: 'Po wejściu w Dual-Active Recovery Mode płaszczyzna sterowania odizolowanej obudowy rozeszła się ze stanem ocalałego Active. Ręczne podniesienie portów natychmiast powoduje konflikty adresów MAC/IP. Należy najpierw potwierdzić stabilność fizycznych łączy SVL i nie ingerować w ocalały Active: przy domyślnym Recovery Reload odtworzenie SVL automatycznie przeładuje odizolowany przełącznik (lub zrestartuj WYŁĄCZNIE obudowę w Recovery Mode ręcznie, jeśli ustawiono `dual-active recovery-reload-disable`), aby ukończył pełną synchronizację SSO jako Standby Hot.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wymiarowanie SVL, podwójny DAD i odtwarzanie z Recovery Mode',
        objectives: [
          'Zweryfikować preferencję przekazywania lokalnego na sprawnym MEC vs tranzyt przez SVL podczas utraty uplinku jednej obudowy.',
          'Przetestować przełączenie Fast Hello + ePAgP DAD oraz czysty restart węzła z Recovery Mode.'
        ],
        steps: [
          'Skonfiguruj `stackwise-virtual domain 20` na dwóch przełącznikach Catalyst 9500/9600 z dwoma łączami SVL, jednym dedykowanym portem Fast Hello DAD i MEC z ePAgP.',
          'Wygeneruj ruch wschód-zachód przez MEC i sprawdź `show stackwise-virtual bandwidth` oraz liczniki portów potwierdzające ruch lokalny.',
          'Wyłącz wszystkie łącza SVL na Switch 2; potwierdź wejście Switch 2 w Recovery Mode (`show switch`), podczas gdy Switch 1 utrzymuje ruch MEC.',
          'Przywróć łącza SVL i zrestartuj WYŁĄCZNIE Switch 2 (`redundancy reload peer`) aż do uzyskania stanu `STANDBY HOT`.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 2: cisco-iosxe-evpn-campus-bgp
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-iosxe-evpn-campus-bgp',
    {
      title: 'Кампусна фабрика BGP EVPN VXLAN без SD-Access на IOS-XE 17.x, Anycast Gateway SVI та Ingress Replication проти Multicast',
      designBrief: 'Розгортайте безконтролерну стандартну фабрику BGP EVPN VXLAN на Catalyst 9300/9500 IOS-XE 17.15 із симетричним IRB, розподіленими шлюзами Anycast Gateway SVI та детермінованою реплікацією BUM без ліцензування LISP SD-Access.',
      overview: 'Організації, які прагнуть відкритих стандартів без ліцензування Cisco Catalyst Center / LISP SD-Access, розгортають нативний BGP EVPN (RFC 8365) із VXLAN (RFC 7348) безпосередньо на комутаторах Catalyst 9300/9400/9500/9600 під керуванням IOS-XE 17.x. Розуміння профілів `l2vpn evpn` в IOS-XE, членства VNI на `nve1`, розподілених шлюзів Anycast Gateway SVI (`mac-address` + `ip address` на всіх Leaf), симетричного IRB (`L3VNI`) та компромісів між Ingress Replication і PIM-SM/BiDir multicast усуває проблеми з MTU, петлі ARP suppression і помилки налаштування Route Reflector.',
      keyConcepts: [
        {
          term: 'Площина керування IOS-XE BGP EVPN (`l2vpn evpn`)',
          detail: 'Використовує `router bgp` `address-family l2vpn evpn` із Route Reflector Spine (`route-reflector-client` + `send-community both`). Маршрути Type-2 переносять прив’язки MAC і MAC+IP; маршрути Type-3 IMET будують списки розсилки BUM; маршрути Type-5 оголошують зовнішні IP-префікси всередину VRF.'
        },
        {
          term: 'Розподілений шлюз Anycast Gateway SVI (`fabric forwarding`)',
          detail: 'Кожен комутатор Leaf налаштовує ідентичну IP-адресу SVI (`10.20.10.1/24`) та ідентичний віртуальний MAC шлюзу (узгодженість MAC SVI на всіх Leaf). Переміщення хостів між поверхами зберігає незмінним шлюз без трикутної маршрутизації L3.'
        },
        {
          term: 'Симетричний IRB (`L3VNI`) проти асиметричного IRB',
          detail: 'BGP EVPN на IOS-XE 17.x Catalyst 9000 застосовує симетричний IRB: між-VLAN маршрутизація проходить через орендарський `VRF`, прив’язаний до виділеного транзитного Layer 3 VNI (`L3VNI`, наприклад VNI 50999 на окремому SVI ядра), тож Leaf-вузли зберігають лише локальні VLAN замість усіх VLAN фабрики.'
        },
        {
          term: 'Трафік BUM: Ingress Replication проти Multicast в Underlay',
          detail: 'Ingress Replication (`replication-type ingress-replication`) формує юнікастні тунелі VXLAN до кожного віддаленого VTEP за маршрутами Type-3 IMET — нуль складності PIM в underlay ціною N-1 копій пакета на вхідному Leaf. Underlay PIM-SM/ASM (`mcast-group`) розвантажує реплікацію на Spine, але потребує адміністрування RP і PIM.'
        },
        {
          term: 'ARP Suppression та Jumbo MTU в Underlay',
          detail: 'VXLAN додає 50 байт (54 байти з внутрішнім dot1q) накладних витрат UDP/4789 — що вимагає щонайменше `system mtu 9100` (або >=1550 байт) на кожному інтерфейсі underlay між Spine і Leaf. `ip arp suppression` (через кеш Type-2 MAC+IP) перетворює широкомовні ARP-запити на локальні проксі-відповіді VTEP.'
        }
      ],
      architectureDetails: [
        'Ієрархія EVPN у IOS-XE 17.x (`l2vpn evpn` -> `vlan configuration` -> `interface nve1`): на відміну від NX-OS `vn-segment`, Catalyst 9000 IOS-XE прив’язує кожен L2 `vlan` до `l2vpn evpn instance <id> vlan-based` (із `encapsulation vxlan`), зіставляє VNI у `vlan configuration <id>` -> `member evpn-instance <id> vni <l2vni>` та додає обидва типи VNI (`ingress-replication` / `mcast-group` для L2VNI та `member vni <l3vni> vrf <VRF>` для L3VNI) під `interface nve1`.',
        'Проєктування чистого Underlay: розгортайте L3-маршрутизований underlay (OSPF Area 0 або eBGP) між Spine і Leaf із `/32` IP-адресами `Loopback0` для VTEP. Ніколи не простягайте L2 VLAN через лінки Spine і переконайтеся в досяжності `Loopback0` перед запуском `address-family l2vpn evpn`.',
        'Передумови та попередження про операційний ризик: Catalyst 9300/9500 потребує ліцензій Network Advantage + DNA Advantage (відповідно до матриці релізів Cisco) та узгодженого `system mtu 9100` на всьому шляху underlay (зміна `system mtu` на Catalyst 9000 вимагає перезавантаження комутатора!). Увімкнення `ip arp suppression` до стабілізації таблиць Type-2 (`device-tracking`) може перервати ARP для тихих хостів; крім того, пропуск `next-hop-unchanged` при eBGP Route Reflector перезаписує next-hop на адресу Spine, ламаючи інкапсуляцію VXLAN.',
        'Детермінований відкат: збережіть базові `show running-config` та `show bgp l2vpn evpn summary`. Щоб безпечно ізолювати чи відкотити проблемний VLAN/VNI без зупинки фабрики, вилучіть `member vni <l2vni>` з `interface nve1` та `no member evpn-instance` із `vlan configuration <id>`, повернувши локальну комутацію SVI або транк.'
      ],
      cliTitles: [
        'Конфігурація Leaf Catalyst 9300/9500 IOS-XE 17.15 EVPN VXLAN (L2VNI, L3VNI та Anycast SVI)',
        'Команди перевірки площини керування EVPN, пірів VTEP, IMET та MAC/IP'
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp l2vpn evpn summary` показує стан `Established` зі Spine RR; `show nve peers` відображає віддалені VTEP `10.255.10.12` та `10.255.10.13` у стані `UP` для VNI `10010` і `50999`; `show l2vpn evpn mac ip` показує хост `10.20.10.50` локально на `Vlan10` та віддалено через маршрут Type-2.',
      comparisonTable: {
        title: 'Порівняння моделей реплікації BUM та кампусних фабрик (IOS-XE 17.x)',
        headers: ['Критерій', 'Ingress Replication (Unicast)', 'Underlay PIM-SM Multicast', 'SD-Access (LISP/VXLAN)'],
        rows: [
          ['Протокол Underlay', 'Чистий IP unicast (OSPF/IS-IS/BGP)', 'Underlay PIM-SM + RP (Anycast RP)', 'IS-IS underlay + площина керування LISP'],
          ['Масштабування BUM', 'Копії на вході для кожного VTEP', 'Один пакет на лінк; реплікує Spine', 'Головна реплікація або multicast в underlay'],
          ['Операційна складність', 'Низька (без налагодження multicast)', 'Висока (RP, RPF, стани (*,G)/(S,G))', 'Потребує Catalyst Center + ISE'],
          ['Залежність від контролера', 'Немає (CLI / Ansible / NETCONF)', 'Немає (CLI / Ansible / NETCONF)', 'Catalyst Center обов’язковий для операцій']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два хости у VLAN 10 на Leaf-1 та Leaf-2 не можуть пінгувати одне одного через VXLAN попри `Established` у `show bgp l2vpn evpn summary`',
          causes: [
            'На проміжному лінку Spine залишився `system mtu 1500`, через що 1550-байтні пакети VXLAN (із прапорцем `DF`) відкидаються.',
            'Або Spine Route Reflector змінив Next-Hop (забуто `next-hop-unchanged` у eBGP) чи `Loopback0` відсутній в IGP underlay, залишаючи NVE-пірів у стані `Down`.'
          ],
          resolution: [
            'Перевірте MTU між VTEP командою `ping 10.255.10.12 source Loopback0 size 1550 df-bit` і звірьте `show system mtu`.',
            'Переконайтеся, що `show nve peers` показує `UP`, а Next-Hop у `show bgp l2vpn evpn route-type 2` вказує на `Loopback0` віддаленого Leaf, а не Spine.'
          ]
        },
        {
          symptom: 'Між-VLAN трафік всередині `CORP_VRF` не працює між Leaf-1 (`VLAN 10`) і Leaf-2 (`VLAN 20`), хоча внутрішньо-VLAN трафік проходить',
          causes: [
            'У `L3VNI 50999` або його транзитному SVI (`interface Vlan999`) відсутні `vrf forwarding CORP_VRF`, `ip unnumbered Loopback0` чи Route Targets із параметром `stitching`.',
            'Або пропущено `advertise l2vpn evpn` у `address-family ipv4 vrf CORP_VRF` під `router bgp`.'
          ],
          resolution: [
            'Перевірте, чи містять `show bgp l2vpn evpn route-type 5` та `route-type 2` мітку L3VNI і extended community `RMAC`.',
            'Переконайтеся через `show nve vni`, що VNI `50999` працює в режимі `Mode: L3` / `State: Up` для `VRF: CORP_VRF`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому симетричний IRB в IOS-XE EVPN потребує `route-target ... stitching` та виділеного транзитного VLAN для `L3VNI`?',
          a: 'Симетричний IRB відокремлює домени мостування L2 від між-VRF маршрутизації L3 у фабриці. Коли Leaf-1 маршрутизує з VLAN 10 до VLAN 20 на Leaf-2, Leaf-1 виконує пошук L3 у `CORP_VRF`, інкапсулює пакет із орендарським `L3VNI` (наприклад 50999) і Router-MAC отримувача, а Leaf-2 декапсулює його за тим самим `L3VNI` перед пересиланням у VLAN 20. Ключове слово `stitching` дозволяє імпортувати маршрути EVPN Type-2/Type-5 у таблицю IPv4 VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли архітектор кампусу має обрати Ingress Replication замість Underlay PIM Multicast для трафіку VXLAN BUM?',
          a: 'Обирайте Ingress Replication для кампусів із помірною кількістю VTEP (наприклад, до ~50–100 шаф/будівель) та помірним рівнем широкомовного/групового трафіку, щоб уникнути складності PIM-SM/Anycast-RP в underlay. Underlay PIM Multicast виправданий лише тоді, коли інтенсивний IP-мультикаст (відеотрансляції, трейдинг) або величезна кількість VTEP перевантажують головну реплікацію на Leaf.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Побудова фабрики IOS-XE BGP EVPN VXLAN Symmetric IRB (2 Leaf + 1 Spine)',
        objectives: [
          'Підняти OSPF underlay із jumbo MTU та BGP `l2vpn evpn` через Spine Route Reflector.',
          'Перевірити L2VNI мостування всередині VLAN і L3VNI симетричний IRB між VLAN через VTEP.'
        ],
        steps: [
          'Налаштуйте `Loopback0`, `system mtu 9100` та OSPF Area 0 на Leaf-1, Spine-1 і Leaf-2; підтвердьте 1550-байтний ping із `df-bit` між Loopback-адресами Leaf.',
          'Налаштуйте `CORP_VRF` із `L3VNI 50999` (`Vlan999`) і `L2VNI 10010` (`Vlan10`) / `L2VNI 10020` (`Vlan20`) із Anycast Gateway SVI.',
          'Перевірте `show nve peers` (`UP`), виконайте ping між Host A (VLAN 10 на Leaf-1) та Host B (VLAN 20 на Leaf-2) і проаналізуйте маршрути Type-2/Type-5.'
        ]
      }
    },
    {
      title: 'Kampusowa fabryka BGP EVPN VXLAN bez SD-Access w IOS-XE 17.x, Anycast Gateway SVI i Ingress Replication vs Multicast',
      designBrief: 'Wdrażaj opartą na otwartych standardach fabrykę BGP EVPN VXLAN na Catalyst 9300/9500 IOS-XE 17.15 z symetrycznym IRB, rozproszonymi bramami Anycast Gateway SVI oraz deterministyczną replikacją BUM bez licencjonowania LISP SD-Access.',
      overview: 'Organizacje poszukujące otwartych standardów bez licencji Cisco Catalyst Center / LISP SD-Access uruchamiają natywny BGP EVPN (RFC 8365) z VXLAN (RFC 7348) bezpośrednio na przełącznikach Catalyst 9300/9400/9500/9600 z systemem IOS-XE 17.x. Opanowanie bloków `l2vpn evpn` w IOS-XE, członkostwa VNI na `nve1`, rozproszonych bram Anycast Gateway SVI (`mac-address` + `ip address` na wszystkich Leafach), symetrycznego IRB (`L3VNI`) oraz kompromisów między Ingress Replication a PIM-SM/BiDir multicast eliminuje czarne dziury MTU, pętle ARP suppression i błędy Route Reflectora.',
      keyConcepts: [
        {
          term: 'Płaszczyzna sterowania IOS-XE BGP EVPN (`l2vpn evpn`)',
          detail: 'Wykorzystuje `router bgp` `address-family l2vpn evpn` z węzłami Route Reflector Spine (`route-reflector-client` + `send-community both`). Trasy Type-2 przenoszą powiązania MAC i MAC+IP; trasy Type-3 IMET budują listy rozgłoszeniowe BUM; trasy Type-5 rozgłaszają zewnętrzne prefiksy IP do VRF najemców.'
        },
        {
          term: 'Rozproszona brama Anycast Gateway SVI (`fabric forwarding`)',
          detail: 'Każdy przełącznik Leaf konfiguruje identyczny adres IP SVI (`10.20.10.1/24`) i identyczny wirtualny adres MAC bramy (spójny MAC SVI na wszystkich Leafach). Przenoszenie hostów między piętrami nie wymaga zmiany bramy i eliminuje trójkątny routing L3.'
        },
        {
          term: 'Symetryczny IRB (`L3VNI`) vs asymetryczny IRB',
          detail: 'EVPN w IOS-XE 17.x Catalyst 9000 stosuje symetryczny IRB: routing między-VLAN trafia do `VRF` powiązanego z dedykowanym tranzytowym Layer 3 VNI (`L3VNI`, np. VNI 50999 na dedykowanym SVI rdzenia), dzięki czemu Leafy utrzymują tylko lokalne sieci VLAN zamiast wszystkich VLAN-ów fabryki.'
        },
        {
          term: 'Ruch BUM: Ingress Replication vs Multicast w Underlay',
          detail: 'Ingress Replication (`replication-type ingress-replication`) tworzy rozgłoszeniowe tunele unicast VXLAN na podstawie tras Type-3 IMET — zero złożoności PIM w underlay kosztem N-1 kopii pakietów na wejściowym Leafie. Underlay PIM-SM/ASM (`mcast-group`) przenosi replikację na Spine, ale wymaga utrzymania RP i PIM.'
        },
        {
          term: 'ARP Suppression i Jumbo MTU w Underlay',
          detail: 'VXLAN dodaje 50 bajtów (54 bajty z wewnętrznym dot1q) narzutu UDP/4789 — wymaga to minimum `system mtu 9100` (lub >=1550 bajtów) na każdym łączu underlay Spine-Leaf. `ip arp suppression` (z pamięci podręcznej Type-2 MAC+IP) przekształca rozgłoszenia ARP w lokalne odpowiedzi proxy na VTEP.'
        }
      ],
      architectureDetails: [
        'Hierarchia EVPN w IOS-XE 17.x (`l2vpn evpn` -> `vlan configuration` -> `interface nve1`): w przeciwieństwie do NX-OS `vn-segment`, Catalyst 9000 IOS-XE przypisuje każdy L2 `vlan` do `l2vpn evpn instance <id> vlan-based` (z `encapsulation vxlan`), wiąże VNI w `vlan configuration <id>` -> `member evpn-instance <id> vni <l2vni>` oraz rejestruje L2VNI i L3VNI (`member vni <l3vni> vrf <VRF>`) w `interface nve1`.',
        'Projekt czystego Underlay: użyj czystego routowanego L3 underlay (OSPF Area 0 lub eBGP) między Spine a Leaf z adresami `/32` `Loopback0` dla VTEP. Nigdy nie rozciągaj L2 VLAN-ów na łączach Spine i zweryfikuj osiągalność `Loopback0` przed uruchomieniem `address-family l2vpn evpn`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: Catalyst 9300/9500 wymaga licencji Network Advantage + DNA Advantage (zgodnie z macierzą wydań Cisco) oraz spójnego `system mtu 9100` na każdym skoku underlay (zmiana `system mtu` na Catalyst 9000 wymaga restartu przełącznika!). Włączenie `ip arp suppression` przed ustabilizowaniem wpisów Type-2 (`device-tracking`) może zablokować ARP dla cichych hostów; ponadto brak `next-hop-unchanged` na eBGP Route Reflectorze nadpisuje next-hop adresem Spine, psując enkapsulację VXLAN.',
        'Deterministyczny rollback: wyeksportuj przed zmianą `show running-config` i `show bgp l2vpn evpn summary`. Aby wycofać pojedynczy wadliwy VLAN/VNI bez przerywania fabryki, usuń `member vni <l2vni>` z `interface nve1` oraz `no member evpn-instance` z `vlan configuration <id>`, przywracając lokalny routing SVI lub trunk awaryjny.'
      ],
      cliTitles: [
        'Konfiguracja Leaf Catalyst 9300/9500 IOS-XE 17.15 EVPN VXLAN (L2VNI, L3VNI i Anycast SVI)',
        'Weryfikacja płaszczyzny sterowania EVPN, peerów VTEP, IMET oraz wpisów MAC/IP'
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp l2vpn evpn summary` wykazuje sesje `Established` ze Spine RR; `show nve peers` pokazuje zdalne VTEP `10.255.10.12` i `10.255.10.13` jako `UP` dla VNI `10010` i `50999`; `show l2vpn evpn mac ip` zawiera hosta `10.20.10.50` lokalnie na `Vlan10` oraz zdalnie przez trasę Type-2.',
      comparisonTable: {
        title: 'Porównanie modeli replikacji BUM i fabryk kampusowych (IOS-XE 17.x)',
        headers: ['Kryterium', 'Ingress Replication (Unicast)', 'Underlay PIM-SM Multicast', 'SD-Access (LISP/VXLAN)'],
        rows: [
          ['Protokół Underlay', 'Czysty IP unicast (OSPF/IS-IS/BGP)', 'Underlay PIM-SM + RP (Anycast RP)', 'IS-IS underlay + płaszczyzna sterowania LISP'],
          ['Skalowanie BUM', 'Kopie unicast na wejściu dla każdego VTEP', 'Jeden pakiet na łącze; replikacja na Spine', 'Replikacja na wejściu lub multicast underlay'],
          ['Złożoność operacyjna', 'Niska (brak diagnostyki multicast)', 'Wysoka (RP, RPF, stany (*,G)/(S,G))', 'Wymaga Catalyst Center + ISE'],
          ['Zależność od kontrolera', 'Brak (czyste CLI / Ansible / NETCONF)', 'Brak (czyste CLI / Ansible / NETCONF)', 'Catalyst Center wymagany do cyklu życia']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa hosty w VLAN 10 na Leaf-1 i Leaf-2 nie mogą się pingować przez VXLAN mimo stanu `Established` w `show bgp l2vpn evpn summary`',
          causes: [
            'Pośrednie łącze Spine pozostało przy `system mtu 1500`, odrzucając 1550-bajtowe ramki VXLAN z ustawionym bitem `DF`.',
            'Lub Route Reflector zmienił Next-Hop (brak `next-hop-unchanged` w eBGP) albo brakuje `Loopback0` w IGP underlay, utrzymując peery NVE w stanie `Down`.'
          ],
          resolution: [
            'Przetestuj MTU między VTEP przez `ping 10.255.10.12 source Loopback0 size 1550 df-bit` i zweryfikuj `show system mtu`.',
            'Sprawdź, czy `show nve peers` raportuje `UP`, a Next-Hop w `show bgp l2vpn evpn route-type 2` wskazuje `Loopback0` zdalnego Leaf, a nie adres Spine.'
          ]
        },
        {
          symptom: 'Ruch między-VLAN wewnątrz `CORP_VRF` nie działa między Leaf-1 (`VLAN 10`) i Leaf-2 (`VLAN 20`), podczas gdy ruch wewnątrz VLAN działa',
          causes: [
            'Brakuje `vrf forwarding CORP_VRF`, `ip unnumbered Loopback0` lub Route Targetów z parametrem `stitching` na `L3VNI 50999` / `interface Vlan999`.',
            'Lub pominięto `advertise l2vpn evpn` w `address-family ipv4 vrf CORP_VRF` pod `router bgp`.'
          ],
          resolution: [
            'Sprawdź w `show bgp l2vpn evpn route-type 5` i `route-type 2`, czy obecna jest etykieta L3VNI oraz atrybut `RMAC`.',
            'Potwierdź przez `show nve vni`, że VNI `50999` działa jako `Mode: L3` / `State: Up` w `VRF: CORP_VRF`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego symetryczny IRB w IOS-XE EVPN wymaga `route-target ... stitching` i dedykowanego tranzytowego VLAN-u `L3VNI`?',
          a: 'Symetryczny IRB oddziela domeny mostkowania L2 od routingu między-VRF L3 w fabryce. Gdy Leaf-1 routuje ruch z VLAN 10 do VLAN 20 na Leaf-2, wykonuje wyszukanie L3 w `CORP_VRF`, enkapsuluje pakiet z `L3VNI` najemcy (np. 50999) oraz Router-MAC docelowego Leafa, a Leaf-2 dekapsuluje pakiet po tym samym `L3VNI` przed przekazaniem do VLAN 20. Słowo `stitching` umożliwia poprawny import tras EVPN Type-2/Type-5 do tablicy IPv4 VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy architekt sieci kampusowej powinien wybrać Ingress Replication zamiast Underlay PIM Multicast dla ruchu VXLAN BUM?',
          a: 'Wybierz Ingress Replication w kampusach o umiarkowanej liczbie VTEP (np. do ~50–100 szaf/budynków) i standardowym ruchu rozgłoszeniowym, eliminując domeny awarii PIM-SM/Anycast-RP z warstwy underlay. Underlay PIM Multicast jest uzasadniony dopiero przy intensywnym ruchu IP multicast (dystrybucja wideo, systemy giełdowe) lub bardzo dużej skali VTEP obciążającej replikację na wejściowym Leafie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa fabryki IOS-XE BGP EVPN VXLAN Symmetric IRB (2 Leaf + 1 Spine)',
        objectives: [
          'Uruchomić OSPF underlay z jumbo MTU oraz sesje BGP `l2vpn evpn` przez Spine Route Reflector.',
          'Zweryfikować mostkowanie L2VNI w obrębie VLAN oraz symetryczny routing IRB L3VNI między VLAN-ami.'
        ],
        steps: [
          'Skonfiguruj `Loopback0`, `system mtu 9100` oraz OSPF Area 0 na Leaf-1, Spine-1 i Leaf-2; potwierdź testem ping 1550 bajtów z `df-bit` między Loopbackami Leaf.',
          'Skonfiguruj `CORP_VRF` z `L3VNI 50999` (`Vlan999`) oraz `L2VNI 10010` (`Vlan10`) / `L2VNI 10020` (`Vlan20`) z bramami Anycast Gateway SVI.',
          'Zweryfikuj `show nve peers` (`UP`), przetestuj ping między Host A (VLAN 10 na Leaf-1) a Host B (VLAN 20 na Leaf-2) i zbadaj trasy Type-2/Type-5.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 3: cisco-cat9k-copp-cpu-punts
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-cat9k-copp-cpu-punts',
    {
      title: 'Полісер перенаправлення UADP на Catalyst 9300/9500, Control Plane Policing (CoPP) та тріаж `show platform software fed ... punt cause`',
      designBrief: 'Ізолюйте високе завантаження CPU на ASIC UADP Catalyst 9300/9500, зіставляючи коди причин punt у FED із чергами `system-cpp-policy`, усуваючи зайві L2/L3-винятки та безпечно налаштовуючи полісери CoPP.',
      overview: 'На комутаторах Cisco Catalyst 9000 ASIC UADP пересилає мільйони пакетів за секунду апаратно, тоді як винятки пересилання (ARP, DHCP snooping, ICMP TTL-exceeded, IP options, multicast glean чи вивчення невідомих MAC) перенаправляються («punt») через внутрішні черги до процесора Linux/IOSd. Коли широкомовний шторм, сканування підмережі або петля викликають масові punt-потоки, апаратний Control Plane Policing (`system-cpp-policy`) скидає пакети — інколи відкидаючи легітимні OSPF/BGP/LACP/ARP разом зі сміттям. Володіння діагностикою `show platform software fed` і налаштуванням `system-cpp-policy` є критичною навичкою старшого інженера.',
      keyConcepts: [
        {
          term: 'Апаратні черги Punt у UADP та `system-cpp-policy`',
          detail: 'Catalyst 9000 відображає апаратні причини винятків у ~32 внутрішні черги CPU (`WK_CPU_Q_*`), що обмежуються всередині UADP ASIC ДО потрапляння в Linux/IOSd. IOS-XE автоматично застосовує `system-cpp-policy` до `control-plane` (класи `system-cpp-police-*`) із платформенними лімітами PPS.'
        },
        {
          term: 'Типові причини перенаправлення на CPU (коди `FED`)',
          detail: 'Найчастіші тригери високої частоти punt: `ARP` / `ARP Request`, `For-us data` (SSH/SNMP/ICMP до SVI), `Glean` (пакети на нерозв’язані IP-адреси в локальній підмережі), `IPv4 TTL-exceeded / Options`, `Routing Control` та `Protocol Snooping` (DHCP/IGMP/MLD).'
        },
        {
          term: 'Шторми ARP/Glean і голодування черги `Forus`',
          detail: 'Сканери портів, що перебирають усю підмережу `/16` SVI, змушують комутатор відправляти невідомі адреси як `Glean` до CPU для генерації ARP — переповнюючи полісер `system-cpp-police-forus` або `sw-forward` та блокуючи легітимний SSH-доступ чи відповіді ARP для реальних серверів.'
        },
        {
          term: 'Програмна комутація та вичерпання TCAM',
          detail: 'Функції, що не підтримуються в UADP апаратно (або переповнюють регіони TCAM Security ACL / PBR / NetFlow / SGT), тихо переходять на програмний шлях (`Sw-Forward`), піднімаючи навантаження `fed_main` / `iosd` до 90%+ і викликаючи скидання CoPP.'
        },
        {
          term: 'Захист CPU проти коригування лімітів (`cpp system-default`)',
          detail: 'Сліпе підвищення порогу CoPP без усунення джерела punt здатне зупинити `iosd` чи протоколи маршрутизації. Завжди спочатку усуньте першопричину (`no ip redirects`, `no ip unreachables`, storm-control, звуження SVI, ACL), перш ніж обережно змінювати клас полісера — і повертайте стандартні налаштування командою `cpp system-default`.'
        }
      ],
      architectureDetails: [
        'Алгоритм тріажу — CPU, потім причина Punt у FED, потім захоплення: (1) Виконайте `show processes cpu platform sorted`, щоб відділити навантаження `IOSd` від `linux_iosd` чи `fed_main_event`. (2) Запустіть `show platform software fed switch active punt cause summary` двічі з інтервалом 10 секунд для визначення причини, що зростає на тисячі пакетів/с. (3) Перевірте `show platform hardware fed switch active qos queue stats internal cpu policer`, щоб побачити, яка саме черга CoPP фіксує `Drop`.',
        'Захоплення перенаправленого трафіку без SPAN: IOS-XE дозволяє перехопити пакети, які вже надійшли до CPU, через Embedded Packet Capture (`monitor capture CAP control-plane in`!). Control-plane EPC безпечно записує точну IP/MAC/порт джерела у `flash:` для аналізу.',
        'Передумови та попередження про операційний ризик: ніколи не видаляйте `service-policy input system-cpp-policy` із `control-plane` та не ставте завищених порогів (`police rate 65000`) для `forus` чи `sw-forward`; незахищені черги дозволяють одній L2-петлі або скануванню Nmap зупинити таймери BFD/OSPF/STP/LACP. Також уникайте безперервного `debug platform` виводу на консоль при 99% CPU — використовуйте обмежений EPC з лімітом пакетів і буфера.',
        'Детермінований відкат: зафіксуйте `show policy-map system-cpp-policy` перед редагуванням класів CoPP. Для миттєвого повернення власних змін `system-cpp-policy` до заводських значень Cisco виконайте у глобальній конфігурації `cpp system-default` і перевірте результат через `show policy-map control-plane`.'
      ],
      cliTitles: [
        'Діагностика причин Punt у FED, лічильників черг CoPP та Control-Plane EPC на Catalyst 9300/9500',
        'Захист SVI від Glean/ICMP-флуду та безпечне налаштування й відкат CoPP'
      ],
      expected: 'Simulated evidence (offline lab model): `show platform software fed switch active punt cause summary` показує приріст `Glean` < 15 pps і `ARP` < 50 pps; `show platform hardware fed switch active qos queue stats internal cpu policer` фіксує `Drop (Frames): 0` у `WK_CPU_Q_ROUTING_CONTROL` та `WK_CPU_Q_FORUS_ADDR_RESOLUTION`.',
      comparisonTable: {
        title: 'Основні класи CPU Punt на Catalyst 9000 і методи усунення',
        headers: ['Причина Punt / Черга', 'Типовий тригер', 'Наслідок при втратах', 'Інженерне рішення'],
        rows: [
          ['`Routing Control` (`WK_CPU_Q_ROUTING_CONTROL`)', 'Флуд BGP/OSPF або перевантаження черги', 'Розриви суміжності OSPF/BGP', 'Ізолювати петлі; тримати піри на окремих P2P-лінках'],
          ['`Glean` / `For-us` (`system-cpp-police-forus`)', 'Сканування неактивних IP у SVI-підмережі', 'Тайм-аути SSH, повільний ARP реальних хостів', 'Звузити префікси SVI; додати `no ip redirects`/`no ip unreachables`'],
          ['`Protocol Snooping` (`DHCP`/`IGMP`)', 'Шторм DHCP або флуд Option 82', 'Клієнти не отримують адреси DHCP', 'Увімкнути `ip dhcp snooping limit rate 15` на портах доступу'],
          ['`Sw-Forward` (переповнення TCAM)', 'Надмірні ACL/PBR або пакети з IP options', 'Різкий стрибок CPU та втрати пакетів', 'Перевірити `fed ... resource tcam utilization`; фільтрувати IP options']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесії OSPF/BGP періодично падають, а SSH гальмує на ядрі Catalyst 9500 при завантаженні портів менше 15%',
          causes: [
            'Скомпрометований хост або сканер вразливостей перебирає вільні IP-адреси в `/16` SVI, генеруючи тисячі punt-подій `Glean` і `ARP` на секунду.',
            'Або масові `ICMP Unreachables` / `IP Redirects` чи L2-петля переповнюють чергу punt в UADP.'
          ],
          resolution: [
            'Виконайте `show platform software fed switch active punt cause summary` і `show platform hardware fed switch active qos queue stats internal cpu policer` для пошуку черги з втратами.',
            'Зберіть 200 пакетів через `monitor capture ... control-plane in`, визначте джерело IP/порт, заблокуйте сканер і налаштуйте `no ip redirects` / `no ip unreachables` на SVI.'
          ]
        },
        {
          symptom: 'Нові DHCP-клієнти у різних VLAN не можуть отримати IP, а `show policy-map control-plane` показує втрати в `system-cpp-police-protocol-snooping`',
          causes: [
            'Несправний IoT-пристрій або PXE-клієнт надсилає сотні DHCP Discover за секунду без обмеження `ip dhcp snooping limit rate` на порту, вичерпуючи глобальний полісер CoPP.'
          ],
          resolution: [
            'Перевірте `show platform software fed switch active punt rates interfaces`, щоб знайти конкретний проблемний порт доступу.',
            'Застосуйте `ip dhcp snooping limit rate 15` на портах доступу (із `errdisable recovery cause dhcp-rate-limit`) замість бездумного збільшення глобального CoPP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому сканування неіснуючих IP-адрес усередині SVI комутатора може порушити легітимне керування SSH або розв’язання ARP для робочих серверів?',
          a: 'Пакети на невідомі IP-адреси безпосередньо підключеної SVI потрапляють у запис `Glean` у таблиці CEF ASIC UADP, змушуючи ASIC перенаправляти кожен пакет на CPU для генерації ARP-запитів. Ці `Glean`-події ділять потужність полісера `For-us` / CPU — витісняючи легітимний SSH, SNMP і реальні ARP-відповіді в апаратному CoPP.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому полягає операційний ризик вимкнення `system-cpp-policy` або різкого підняття `system-cpp-police-sw-forward` без усунення причини punt-флуду?',
          a: 'Апаратні полісери CoPP створені спеціально для відкидання надлишкового трафіку punt, щоб `iosd`, `fed`, STP, LACP та маршрутні процеси гарантовано отримували цикли CPU. Вимкнення CoPP спрямовує сміттєвий трафік на лінійній швидкості прямо в процесор площини керування — перетворюючи локальне сповільнення на повне падіння або розділення стеку.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Виявлення флуду Glean/Snooping через FED та Control-Plane EPC',
        objectives: [
          'Спостерігати зростання лічильників скидання CoPP у UADP під час контрольованого перебору адрес підмережі.',
          'Захопити перенаправлені пакети через Control-Plane EPC і підтвердити нульові втрати після підсилення SVI та портів.'
        ],
        steps: [
          'Зніміть базові показники `show platform hardware fed switch active qos queue stats internal cpu policer` і `show platform software fed switch active punt cause summary`.',
          'Надішліть обмежений потік пакетів на вільні адреси лабораторного SVI; зафіксуйте зростання `Glean`/`Forus`.',
          'Запустіть `monitor capture TEST control-plane in` на 100 пакетів та визначте тестове джерело IP.',
          'Застосуйте `no ip redirects`, `no ip unreachables` та `ip dhcp snooping limit rate 15` і перевірте, що втрати CoPP повернулися до нуля.'
        ]
      }
    },
    {
      title: 'Policer przekierowań UADP na Catalyst 9300/9500, Control Plane Policing (CoPP) i diagnostyka `show platform software fed ... punt cause`',
      designBrief: 'Izoluj skoki obciążenia CPU w układach UADP Catalyst 9300/9500, mapując kody przyczyn punt z FED na kolejki `system-cpp-policy`, eliminując zbędne wyjątki L2/L3 i bezpiecznie dostrajając policery CoPP.',
      overview: 'Na przełącznikach Cisco Catalyst 9000 układ ASIC UADP przekazuje miliony pakietów na sekundę sprzętowo, podczas gdy wyjątki przekazywania (ARP, DHCP snooping, ICMP TTL-exceeded, opcje IP, multicast glean lub nauka nieznanych MAC) są przekierowywane („punt”) kolejkami wewnętrznymi do CPU Linux/IOSd. Gdy burza rozgłoszeniowa, skanowanie podsieci lub pętla wywoła lawinę puntów, sprzętowy Control Plane Policing (`system-cpp-policy`) zrzuca pakiety — niekiedy odrzucając prawidłowe ramki OSPF/BGP/LACP/ARP wraz ze śmieciami. Opanowanie diagnostyki `show platform software fed` oraz strojenia `system-cpp-policy` jest kluczowe dla starszego inżyniera.',
      keyConcepts: [
        {
          term: 'Sprzętowe kolejki Punt w UADP i `system-cpp-policy`',
          detail: 'Catalyst 9000 mapuje sprzętowe przyczyny wyjątków na ~32 wewnętrzne kolejki CPU (`WK_CPU_Q_*`) ograniczane w układzie UADP ASIC ZANIM pakiety dotrą do płaszczyzny sterowania Linux/IOSd. IOS-XE automatycznie podpina `system-cpp-policy` do `control-plane` (klasy `system-cpp-police-*`) z limitami PPS dobranymi dla platformy.'
        },
        {
          term: 'Typowe przyczyny przekierowań do CPU (kody `FED`)',
          detail: 'Najczęstsze źródła wysokiego tempa punt: `ARP` / `ARP Request`, `For-us data` (SSH/SNMP/ICMP na SVI), `Glean` (pakiety na nierozwiązane adresy IP w podsieci), `IPv4 TTL-exceeded / Options`, `Routing Control` oraz `Protocol Snooping` (DHCP/IGMP/MLD).'
        },
        {
          term: 'Lawiny ARP/Glean i głodzenie kolejki `Forus`',
          detail: 'Skanery portów przeszukujące całą podsieć `/16` SVI wymuszają na przełączniku kierowanie nieznanych adresów jako `Glean` do CPU w celu generacji ARP — wysycając policer `system-cpp-police-forus` lub `sw-forward` i blokując legalny dostęp SSH czy ARP dla produkcyjnych serwerów.'
        },
        {
          term: 'Przełączanie programowe i wyczerpanie TCAM',
          detail: 'Funkcje nieobsługiwane sprzętowo w UADP (lub przepełniające regiony TCAM Security ACL / PBR / NetFlow / SGT) po cichu przechodzą na przekazywanie przez CPU (`Sw-Forward`), podnosząc zużycie `fed_main` / `iosd` powyżej 90% i powodując zrzuty CoPP.'
        },
        {
          term: 'Ochrona CPU vs regulacja stawek (`cpp system-default`)',
          detail: 'Ślepe podnoszenie limitów CoPP bez usunięcia źródła puntów może zawiesić `iosd` lub sesje routingu. Zawsze najpierw wyeliminuj przyczynę źródłową (`no ip redirects`, `no ip unreachables`, storm-control, zawężenie SVI, ACL), zanim ostrożnie zmienisz klasę policera — a w razie potrzeby przywróć domyślne wartości przez `cpp system-default`.'
        }
      ],
      architectureDetails: [
        'Metodyka triażu — najpierw CPU, potem przyczyna Punt w FED, następnie zrzut pakietów: (1) Uruchom `show processes cpu platform sorted`, aby oddzielić `IOSd` od `linux_iosd` czy `fed_main_event`. (2) Uruchom `show platform software fed switch active punt cause summary` dwukrotnie w odstępie 10 s, aby wskazać rosnącą przyczynę punt. (3) Sprawdź `show platform hardware fed switch active qos queue stats internal cpu policer`, aby ustalić, która kolejka CoPP wykazuje `Drop`.',
        'Przechwytywanie ruchu punt bezpośrednio bez SPAN: IOS-XE umożliwia przechwycenie pakietów trafiających do CPU za pomocą Embedded Packet Capture (`monitor capture CAP control-plane in`!). Control-plane EPC bezpiecznie zapisuje źródłowy adres IP/MAC/port bezpośrednio w `flash:`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie usuwaj `service-policy input system-cpp-policy` z `control-plane` ani nie ustawiaj zawyżonych limitów (`police rate 65000`) na klasach `forus` lub `sw-forward`; niechronione kolejki pozwalają pojedynczej pętli L2 lub skanowi Nmap zagłodzić timery BFD/OSPF/STP/LACP. Unikaj też ciągłego `debug platform` na konsolę przy 99% CPU — stosuj ograniczony buforem i limitem pakietów EPC.',
        'Deterministyczny rollback: przed edycją klas CoPP zapisz wynik `show policy-map system-cpp-policy`. Aby natychmiast przywrócić fabryczne progi CoPP Cisco po nieudanych zmianach `system-cpp-policy`, wykonaj w trybie globalnym `cpp system-default` i zweryfikuj przez `show policy-map control-plane`.'
      ],
      cliTitles: [
        'Diagnostyka przyczyn Punt w FED, liczników kolejek CoPP i Control-Plane EPC na Catalyst 9300/9500',
        'Utwardzanie SVI przed zalewem Glean/ICMP oraz bezpieczne strojenie i rollback CoPP'
      ],
      expected: 'Simulated evidence (offline lab model): `show platform software fed switch active punt cause summary` pokazuje przyrosty `Glean` < 15 pps i `ARP` < 50 pps; `show platform hardware fed switch active qos queue stats internal cpu policer` wykazuje `Drop (Frames): 0` w `WK_CPU_Q_ROUTING_CONTROL` i `WK_CPU_Q_FORUS_ADDR_RESOLUTION`.',
      comparisonTable: {
        title: 'Główne klasy CPU Punt na Catalyst 9000 i metody zaradcze',
        headers: ['Przyczyna Punt / Kolejka', 'Typowy wyzwalacz', 'Skutek przy zrzutach', 'Działanie inżynierskie'],
        rows: [
          ['`Routing Control` (`WK_CPU_Q_ROUTING_CONTROL`)', 'Zalew BGP/OSPF lub współdzielona kolejka', 'Zrywanie sąsiedztw OSPF/BGP', 'Izolować pętle; wydzielać łącza P2P dla peerów'],
          ['`Glean` / `For-us` (`system-cpp-police-forus`)', 'Skanowanie nieprzydzielonych IP w podsieci SVI', 'Timeouty SSH, wolny ARP dla hostów', 'Zawęzić maski SVI; dodać `no ip redirects`/`no ip unreachables`'],
          ['`Protocol Snooping` (`DHCP`/`IGMP`)', 'Burze DHCP lub zalew Option 82', 'Klienci nie dostają dzierżaw DHCP', 'Włączyć `ip dhcp snooping limit rate 15` na portach dostępowych'],
          ['`Sw-Forward` (przepełnienie TCAM)', 'Rozbudowane ACL/PBR lub pakiety z IP options', 'Skok CPU i odrzucanie pakietów', 'Sprawdzić `fed ... resource tcam utilization`; filtrować IP options']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesje OSPF/BGP flappują, a SSH zacina się na rdzeniu Catalyst 9500 mimo obciążenia portów poniżej 15%',
          causes: [
            'Skompromitowany host lub skaner podatności odpytuje nieużywane adresy IP w podsieci `/16` SVI, wywołując tysiące przekierowań `Glean` i `ARP` na sekundę.',
            'Lub masowe komunikaty `ICMP Unreachables` / `IP Redirects` albo pętla L2 wysycają kolejkę punt układu UADP.'
          ],
          resolution: [
            'Uruchom `show platform software fed switch active punt cause summary` oraz `show platform hardware fed switch active qos queue stats internal cpu policer`, aby wskazać przepełnianą kolejkę.',
            'Zbierz 200 pakietów przez `monitor capture ... control-plane in`, namierz źródłowy adres IP/port, zablokuj skaner i dodaj `no ip redirects` / `no ip unreachables` na SVI.'
          ]
        },
        {
          symptom: 'Nowi klienci DHCP w różnych VLAN-ach nie uzyskują adresów IP, a `show policy-map control-plane` wykazuje odrzucenia w `system-cpp-police-protocol-snooping`',
          causes: [
            'Wadliwy klient IoT lub PXE generuje setki pakietów DHCP Discover na sekundę bez limitu `ip dhcp snooping limit rate` na porcie, wysycając globalny policer CoPP.'
          ],
          resolution: [
            'Sprawdź `show platform software fed switch active punt rates interfaces`, aby zidentyfikować konkretny port dostępowy.',
            'Skonfiguruj `ip dhcp snooping limit rate 15` na portach dostępowych (z `errdisable recovery cause dhcp-rate-limit`) zamiast ślepego podnoszenia globalnego CoPP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego skanowanie nieistniejących adresów IP w obrębie SVI przełącznika może zablokować legalne sesje SSH lub rozwiązywanie ARP dla serwerów produkcyjnych?',
          a: 'Pakiety wysyłane na nieistniejące adresy IP w bezpośrednio podłączonej sieci SVI trafiają na wpis `Glean` w tablicy CEF układu UADP, zmuszając ASIC do przekierowania każdego pakietu do CPU w celu wygenerowania zapytań ARP. Te zdarzenia `Glean` współdzielą przepustowość policera `For-us` / CPU — głodząc legalne SSH, SNMP oraz poprawne odpowiedzi ARP w sprzętowym CoPP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ryzyko operacyjne niesie wyłączenie `system-cpp-policy` lub podniesienie `system-cpp-police-sw-forward` bez wyeliminowania źródła zalewu punt?',
          a: 'Sprzętowe policery CoPP celowo poświęcają nadmiarowy ruch punt, aby procesy `iosd`, `fed`, STP, LACP i routingu nigdy nie straciły czasu procesora. Zdjęcie limitów CoPP kieruje śmieci z prędkością liniową prosto na CPU płaszczyzny sterowania — zamieniając lokalne spowolnienie w awarię całego przełącznika lub rozpad stosu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja zalewu Glean/Snooping przez FED i Control-Plane EPC',
        objectives: [
          'Zaobserwować wzrost liczników odrzuceń CoPP w UADP podczas kontrolowanego skanu podsieci.',
          'Przechwycić przekierowane pakiety przez Control-Plane EPC i potwierdzić wyzerowanie odrzuceń po utwardzeniu SVI i portów.'
        ],
        steps: [
          'Zapisz stan bazowy `show platform hardware fed switch active qos queue stats internal cpu policer` i `show platform software fed switch active punt cause summary`.',
          'Wyślij ograniczoną serię pakietów na nieużywane adresy IP w testowym SVI i zaobserwuj wzrost liczników `Glean`/`Forus`.',
          'Uruchom `monitor capture TEST control-plane in` dla 100 pakietów, aby zidentyfikować testowe źródło IP.',
          'Wdróż `no ip redirects`, `no ip unreachables` oraz `ip dhcp snooping limit rate 15`, a następnie potwierdź spadek odrzuceń do zera.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 4: cisco-bgp-rpki-addpath-graceful
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-bgp-rpki-addpath-graceful',
    {
      title: 'Корпоративний WAN BGP: валідація походження RPKI ROA, BGP Add-Path, PIC Edge і нюанси Graceful Restart',
      designBrief: 'Запобігайте перехопленням префіксів BGP і затримкам збіжності через приховування шляхів на межі WAN шляхом впровадження RPKI-RTR, BGP Add-Path (RFC 7911), BGP PIC Edge та узгодженого з BFD C-bit Graceful Restart.',
      overview: 'Межові маршрутизатори корпоративних WAN із подвійним підключенням стикаються з трьома типовими проблемами BGP: прийняттям помилково або зловмисно оголошених префіксів (вирішується RPKI Route Origin Validation за RFC 6811), приховуванням резервних виходів на Route Reflector (вирішується BGP Add-Path RFC 7911) та багатосекундним перепрограмуванням FIB при падінні піра eBGP (вирішується BGP PIC Edge). Поєднання цих технологій із Graceful Restart (RFC 4724) породжує тонкі взаємодії з BFD і таймерами кешу RPKI, які мають враховувати старші архітектори.',
      keyConcepts: [
        {
          term: 'RPKI ROA та валідація походження (RFC 6811)',
          detail: 'Зовнішній валідатор (Routinator/Fort/OctoRPKI) завантажує криптографічно підписані ROA з RIR і передає таблиці `(Prefix, MaxLength, Origin-ASN)` до IOS-XE через RPKI-RTR (TCP 323/8282/SSH). BGP маркує кожен отриманий префікс як `Valid`, `Invalid` або `NotFound` (`Unknown`).'
        },
        {
          term: 'Безпека політик RPKI (`Valid` проти `Invalid` проти `NotFound`)',
          detail: 'Ніколи не відкидайте маршрути `NotFound` на глобальному Інтернеті (значна частка префіксів ще не має ROA!). Стандартна виробнича політика або відхиляє лише `Invalid` (`deny` у вхідній `route-map`), або знижує їх Local-Preference нижче `NotFound`/`Valid`, залишаючи `NotFound` дозволеними.'
        },
        {
          term: 'BGP Add-Path (RFC 7911)',
          detail: 'Стандартні Route Reflector оголошують ЛИШЕ один найкращий шлях на префікс, приховуючи резервний вихід провайдера і сповільнюючи перемикання. Add-Path додає 4-байтний Path Identifier, дозволяючи RR передавати `additional-paths send` (`all` або `best 2`) клієнтам із `additional-paths receive` для швидкого перемикання та iBGP multipath.'
        },
        {
          term: 'BGP PIC (Prefix Independent Convergence) Edge',
          detail: 'Заздалегідь обчислює і програмує ієрархічний запис FIB (`Primary Path` + `Backup/Repair Path`) в апаратному QFP/ASIC (`bgp additional-paths install`). При втраті основного eBGP next-hop CEF перемикає ВСІ 900 тис. префіксів за субсекундний час O(1), оновлюючи один вказівник замість перебору кожного префікса.'
        },
        {
          term: 'Graceful Restart (RFC 4724), BFD, застарілий кеш RPKI та сценарії відмови',
          detail: 'GR НЕ гарантує нульової втрати пакетів! Він допомагає ЛИШЕ коли площина керування перезапускається при справному апаратному FIB (NSF/SSO): сусіди тримають застарілі маршрути до `restart-time`/`stalepath-time` (`120s`/`360s`). При **повному падінні вузла, лінку чи data plane** застарілі записи блокують переключення ECMP і **подовжують чорну діру**! Узгоджуйте GR із апаратним C-bit BFD і використовуйте RFC 8326 `graceful-shutdown` (`65535:0`) для планових робіт. Також за відсутності RPKI-серверів кеш ROA з часом стає `NotFound`.'
        }
      ],
      architectureDetails: [
        'Архітектура розгортання RPKI на IOS-XE: розгорніть щонайменше ДВА резервовані валідатори RPKI-RTR у різних підмережах, підключені через `bgp rpki server tcp <ip> port 323 refresh 600`. За замовчуванням у IOS-XE RPKI позначає префікси (`V`, `I`, `N`) і віддає перевагу `Valid > NotFound > Invalid`, якщо не задано `bgp bestpath prefix-validate allow-invalid` — а явне правило `match rpki invalid -> deny` у вхідній `route-map` повністю відфільтровує недійсні оголошення.',
        'Чому BGP PIC Edge потребує Add-Path (або окремого RD/Next-Hop): без резервного шляху в локальній BGP Loc-RIB механізм PIC Edge не має чого заздалегідь встановити у FIB! На WAN-маршрутизаторах за спільним внутрішнім RR увімкніть `additional-paths select backup` + `additional-paths install` на межових вузлах і `additional-paths send` на RR.',
        'Передумови та попередження про операційний ризик: ніколи не вмикайте `match rpki not-found -> deny` на повних або часткових інтернет-пірах — це миттєво відкине непідписані глобальні префікси. Узгодження можливості `capability additional-paths` під час увімкнення скидає активну BGP-сесію! Перед примусовим блокуванням `Invalid` перевірте доступність TCP 323/8282 до RPKI-серверів через ACL площини керування.',
        'Детермінований відкат: збережіть базові `show bgp ipv4 unicast rpki table` та `show running-config | section router bgp`. Щоб миттєво зняти фільтрацію RPKI без розриву сесій BGP, видаліть рядок `deny` із `match rpki invalid` у вхідній `route-map` (або увімкніть `bgp bestpath prefix-validate allow-invalid` і виконайте `clear ip bgp * soft in`). Для відкату Add-Path вилучіть команди `additional-paths` і поверніть стандартний анонс RR.'
      ],
      cliTitles: [
        'Налаштування валідації RPKI-RTR, BGP Add-Path і PIC Edge на IOS-XE 17.15',
        'Перевірка серверів RPKI, Path-ID у Add-Path, резервних шляхів PIC і Graceful Restart'
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp ipv4 unicast rpki servers` показує обидва сервери RPKI у стані `Established` з `185,000+` записами ROA; `show bgp ipv4 unicast` позначає валідні префікси `V` (`best`), а перехоплені `I` (відхилені `RM_ISP_RPKI_IN`); `show ip cef ... internal` підтверджує основний і заздалегідь встановлений `repair` шлях PIC.',
      comparisonTable: {
        title: 'Порівняння механізмів стійкості та безпеки межі BGP',
        headers: ['Механізм', 'Розв’язувана проблема', 'Дія в площині керування/даних', 'Операційний нюанс'],
        rows: [
          ['RPKI ROA (RFC 6811)', 'Випадковий перехват / помилкова AS джерела', 'Позначає `Valid`/`Invalid`/`NotFound` через RTR', 'Не блокувати `NotFound`; потрібно >=2 RTR-кешів'],
          ['BGP Add-Path (RFC 7911)', 'Приховування резервних виходів на RR', 'Додає 4-байтний Path-ID для передачі кількох шляхів', 'Зміна capability перезапускає BGP-сесію'],
          ['BGP PIC Edge', 'Лінійне O(N) перепрограмування FIB', 'Попередньо встановлює repair next-hop у CEF/QFP', 'Потрібен резервний шлях у Loc-RIB (Add-Path/eBGP)'],
          ['Graceful Restart (RFC 4724)', 'Зберігає форвардинг при перезапуску RP/SUP із цілим DP', 'Утримує застарілі маршрути FIB до `stalepath-time` (НЕ захищає від падіння вузла/лінку)', 'Застарілі маршрути створюють чорну діру в ECMP при падінні вузла; програмний BFD без C-bit рве GR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Подвійний межовий WAN-маршрутизатор втрачає пір ISP-1 eBGP і витрачає 15+ секунд на переключення до ISP-2 через внутрішній Route Reflector',
          causes: [
            'RR оголошував лише один найкращий шлях (ISP-1), приховуючи ISP-2; маршрутизатори чекали відкликання і нового оголошення перед оновленням FIB.',
            'Або не налаштовано `bgp additional-paths install` (PIC Edge), що змушує почергово перебудовувати CEF для кожного префікса.'
          ],
          resolution: [
            'Увімкніть `additional-paths send` / `additional-paths receive` на RR і WAN-межі (`advertise additional-paths backup`), а також `bgp additional-paths install`.',
            'Переконайтеся, що `show ip cef <prefix> internal` відображає як основний, так і `repair` next-hop ще до збою.'
          ]
        },
        {
          symptom: 'Легітимний префікс партнера раптово зник із таблиці маршрутизації WAN після ввімкнення RPKI',
          causes: [
            'Партнер анонсував точніший префікс `/24`, ніж зазначено в його ROA `maxLength` (наприклад, ROA дозволяє `/22` з maxLength `/22`, що робить `/24` RPKI `Invalid`), або вхідна `route-map` помилково відхиляла `NotFound`.'
          ],
          resolution: [
            'Перевірте `show bgp ipv4 unicast <prefix>` і `show bgp ipv4 unicast rpki table`, щоб знайти точну невідповідність ROA `MaxLen` або Origin AS.',
            'Узгодьте з власником префікса оновлення ROA `maxLength` у RIR (або тимчасово дозвольте цей префікс вище правила `match rpki invalid`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому RPKI Route Origin Validation позначає легітимний анонс `/24` як `Invalid`, якщо власник опублікував ROA для `203.0.112.0/22` із `maxLength 22`?',
          a: 'RFC 6811 вимагає, щоб ОБИДВА параметри — Origin ASN ТА довжина префікса (`<= maxLength`) — відповідали наявному ROA. Оскільки `/24` входить у `203.0.112.0/22` (покриваючий ROA існує), але перевищує `maxLength 22`, RPKI оцінює його як `Invalid`. Для виправлення власник має збільшити `maxLength` до `24` або створити окремий ROA на `/24`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як BGP Add-Path і BGP PIC Edge працюють разом за Route Reflector для досягнення субсекундного перемикання?',
          a: 'Без Add-Path Route Reflector придушує резервний вихід ISP, тож периферійні маршрутизатори бачать лише один шлях і не мають резерву для FIB. Add-Path (RFC 7911) із Path-ID передає від RR обидва шляхи — основний і резервний; PIC Edge (`bgp additional-paths install`) формує дворівневу структуру CEF/QFP із заздалегідь встановленим repair next-hop, перемикаючи тисячі префіксів одним O(1) оновленням вказівника при відмові.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Відхилення RPKI Invalid, Add-Path та перемикання PIC Edge',
        objectives: [
          'Підключити IOS-XE/FRR до локального валідатора RPKI-RTR і перевірити тегування `Valid`/`Invalid`/`NotFound`.',
          'Увімкнути BGP Add-Path + PIC Edge у топології з Route Reflector і виміряти час перемикання.'
        ],
        steps: [
          'Спрямуйте `bgp rpki server` на тестовий RTR-валідатор із ROA для `203.0.113.0/24 AS 64512` та перевірте `show bgp ipv4 unicast rpki table`.',
          'Ін’єктуйте недійсне походження (`AS 64599`) для `203.0.113.0/24` та переконайтеся, що `RM_ISP_RPKI_IN` відхиляє його, але приймає маршрути `NotFound`.',
          'Налаштуйте Add-Path (`send`/`receive`) на RR та `bgp additional-paths install` на клієнтах; переконайтеся, що `show ip cef ... internal` встановлює шлях repair.'
        ]
      }
    },
    {
      title: 'Korporacyjny WAN BGP: walidacja pochodzenia RPKI ROA, BGP Add-Path, PIC Edge i niuanse Graceful Restart',
      designBrief: 'Wyeliminuj przejęcia prefiksów BGP oraz opóźnienia konwergencji wywołane ukrywaniem ścieżek na brzegu WAN poprzez wdrożenie RPKI-RTR, BGP Add-Path (RFC 7911), BGP PIC Edge i Graceful Restart skoordynowanego z BFD C-bit.',
      overview: 'Podwójnie podłączone routery brzegowe WAN borykają się z trzema typowymi problemami BGP: akceptowaniem przejętych lub błędnie rozgłoszonych prefiksów (rozwiązuje RPKI Route Origin Validation według RFC 6811), ukrywaniem zapasowych wyjść przez Route Reflector (rozwiązuje BGP Add-Path RFC 7911) oraz wielosekundowym przeprogramowaniem FIB po awarii peera eBGP (rozwiązuje BGP PIC Edge). Połączenie tych mechanizmów z Graceful Restart (RFC 4724) wprowadza subtelne zależności z BFD i ważnością pamięci podręcznej RPKI, które muszą kontrolować starsi architekci.',
      keyConcepts: [
        {
          term: 'RPKI ROA i walidacja pochodzenia (RFC 6811)',
          detail: 'Zewnętrzny walidator (Routinator/Fort/OctoRPKI) pobiera podpisane kryptograficznie wpisy ROA z RIR i dostarcza tablice `(Prefix, MaxLength, Origin-ASN)` do IOS-XE przez RPKI-RTR (TCP 323/8282/SSH). BGP oznacza każdy prefiks jako `Valid`, `Invalid` lub `NotFound` (`Unknown`).'
        },
        {
          term: 'Bezpieczeństwo polityki RPKI (`Valid` vs `Invalid` vs `NotFound`)',
          detail: 'Nigdy nie odrzucaj tras `NotFound` na pełnych łączach internetowych (znaczna część prefiksów nie ma jeszcze ROA!). Standardowa polityka produkcyjna odrzuca wyłącznie `Invalid` (`deny` w wejściowej `route-map`) albo obniża ich Local-Preference poniżej `NotFound`/`Valid`, pozostawiając `NotFound` akceptowane.'
        },
        {
          term: 'BGP Add-Path (RFC 7911)',
          detail: 'Standardowe Route Reflectory rozgłaszają WYŁĄCZNIE jedną najlepszą ścieżkę na prefiks, ukrywając zapasowe łącze ISP i spowalniając przełączenie. Add-Path dodaje 4-bajtowy Path Identifier, pozwalając RR wysyłać `additional-paths send` (`all` lub `best 2`) do klientów z `additional-paths receive` dla szybkiego przełączenia i iBGP multipath.'
        },
        {
          term: 'BGP PIC (Prefix Independent Convergence) Edge',
          detail: 'Wstępnie oblicza i programuje hierarchiczny wpis FIB (`Primary Path` + `Backup/Repair Path`) w sprzęcie QFP/ASIC (`bgp additional-paths install`). Po awarii głównego next-hopa eBGP CEF przełącza WSZYSTKIE 900 tys. prefiksów w czasie O(1), aktualizując pojedynczy wskaźnik zamiast iteracji po każdym prefiksie.'
        },
        {
          term: 'Pułapki Graceful Restart (RFC 4724), BFD, przestarzałego cache RPKI i awarii',
          detail: 'GR NIE gwarantuje zerowej utraty pakietów! Pomaga WYŁĄCZNIE przy restarcie płaszczyzny sterowania z zachowanym sprzętowym FIB (NSF/SSO): sąsiedzi utrzymują trasy `stale` do `restart-time`/`stalepath-time` (`120s`/`360s`). Przy **pełnej awarii węzła, łącza lub data plane** przestarzałe wpisy blokują rehash ECMP i **wydłużają czarną dziurę**! Koordynuj GR ze sprzętowym BFD C-bit i stosuj RFC 8326 `graceful-shutdown` (`65535:0`) przy pracach planowych. Ponadto przy braku serwerów RPKI cache ROA wygasa do `NotFound`.'
        }
      ],
      architectureDetails: [
        'Architektura wdrożenia RPKI na IOS-XE: wdróż co najmniej DWA redundantne walidatory RPKI-RTR w różnych podsieciach podłączone przez `bgp rpki server tcp <ip> port 323 refresh 600`. Domyślnie IOS-XE oznacza trasy (`V`, `I`, `N`) i preferuje `Valid > NotFound > Invalid`, chyba że ustawiono `bgp bestpath prefix-validate allow-invalid`; jawne `match rpki invalid -> deny` w wejściowej `route-map` całkowicie odcina niepoprawne ogłoszenia.',
        'Dlaczego BGP PIC Edge wymaga Add-Path (lub osobnych RD/Next-Hop): bez zapasowej ścieżki w lokalnym BGP Loc-RIB mechanizm PIC Edge nie ma czego zainstalować w FIB! Na routerach brzegowych korzystających ze wspólnego wewnętrznego RR włącz `additional-paths select backup` + `additional-paths install` na brzegu oraz `additional-paths send` na RR.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie konfiguruj `match rpki not-found -> deny` na peerach internetowych — natychmiast odetnie to wszystkie niepodpisane prefiksy globalne. Negocjacja `capability additional-paths` resetuje aktywne sesje BGP przy włączeniu! Przed wymuszeniem odrzucania `Invalid` zweryfikuj osiągalność TCP 323/8282 do walidatorów przez listy ACL płaszczyzny sterowania.',
        'Deterministyczny rollback: wykonaj zrzut `show bgp ipv4 unicast rpki table` i `show running-config | section router bgp`. Aby natychmiast wycofać egzekwowanie RPKI bez zrywania sesji BGP, usuń regułę `deny` z `match rpki invalid` w wejściowej `route-map` (lub ustaw `bgp bestpath prefix-validate allow-invalid` i uruchom `clear ip bgp * soft in`). Aby wycofać Add-Path, usuń polecenia `additional-paths` i przywróć standardowe ogłaszanie pojedynczej ścieżki RR.'
      ],
      cliTitles: [
        'Konfiguracja walidacji RPKI-RTR, BGP Add-Path i PIC Edge w IOS-XE 17.15',
        'Weryfikacja serwerów RPKI, identyfikatorów Add-Path, ścieżek naprawczych PIC i Graceful Restart'
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp ipv4 unicast rpki servers` pokazuje oba serwery RPKI w stanie `Established` z `185,000+` wpisami ROA; `show bgp ipv4 unicast` oznacza poprawne prefiksy jako `V` (`best`), a przejęte jako `I` (odrzucone przez `RM_ISP_RPKI_IN`); `show ip cef ... internal` potwierdza główną i wstępnie zaprogramowaną ścieżkę `repair` PIC.',
      comparisonTable: {
        title: 'Porównanie mechanizmów odporności i bezpieczeństwa brzegu BGP',
        headers: ['Mechanizm', 'Rozwiązywany problem', 'Działanie w płaszczyźnie sterowania/danych', 'Pułapka wdrożeniowa'],
        rows: [
          ['RPKI ROA (RFC 6811)', 'Przypadkowy hijack / fałszywy Origin AS', 'Oznacza `Valid`/`Invalid`/`NotFound` przez RTR', 'Nie odrzucać `NotFound`; potrzeba >=2 cache RTR'],
          ['BGP Add-Path (RFC 7911)', 'Ukrywanie zapasowych wyjść na RR', 'Dodaje 4-bajtowy Path-ID do wysyłania wielu ścieżek', 'Zmiana capability resetuje aktywną sesję BGP'],
          ['BGP PIC Edge', 'Liniowe opóźnienie O(N) przebudowy FIB', 'Preinstaluje naprawczy next-hop w CEF/QFP', 'Wymaga zapasowej ścieżki w Loc-RIB (Add-Path/eBGP)'],
          ['Graceful Restart (RFC 4724)', 'Zachowuje przekazywanie przy restarcie RP/SUP z całym DP', 'Utrzymuje trasy `stale` w FIB do `stalepath-time` (NIE chroni przed awarią węzła/łącza)', 'Przestarzałe trasy tworzą czarną dziurę ECMP po awarii węzła; programowy BFD bez C-bit zrywa GR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podwójny router brzegowy WAN traci sesję eBGP z ISP-1 i potrzebuje ponad 15 s na przełączenie na ISP-2 przez wewnętrzny Route Reflector',
          causes: [
            'RR rozgłaszał wyłącznie pojedynczą najlepszą ścieżkę (ISP-1), ukrywając ISP-2; routery musiały czekać na wycofanie i nowe rozgłoszenie z RR przed przebudową FIB.',
            'Lub brak `bgp additional-paths install` (PIC Edge), co wymusza osobne przeliczanie każdego prefiksu w CEF.'
          ],
          resolution: [
            'Włącz `additional-paths send` / `additional-paths receive` na RR i brzegu WAN (`advertise additional-paths backup`) oraz `bgp additional-paths install`.',
            'Sprawdź przed awarią, czy `show ip cef <prefix> internal` wykazuje zarówno ścieżkę główną, jak i `repair` next-hop.'
          ]
        },
        {
          symptom: 'Prawidłowy prefiks partnera zniknął z tablicy routingu WAN zaraz po włączeniu walidacji RPKI',
          causes: [
            'Partner ogłosił dokładniejszy prefiks `/24` niż zadeklarowany w ROA `maxLength` (np. ROA autoryzuje `/22` z maxLength `/22`, przez co `/24` jest RPKI `Invalid`), albo wejściowa `route-map` błędnie odrzucała `NotFound`.'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast <prefix>` i `show bgp ipv4 unicast rpki table`, aby odnaleźć konflikt `MaxLen` lub Origin AS w ROA.',
            'Uzgodnij z właścicielem prefiksu korektę `maxLength` ROA w RIR (lub tymczasowo przepuść prefiks powyżej reguły `match rpki invalid`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego RPKI Route Origin Validation oznacza prawidłowe ogłoszenie `/24` jako `Invalid`, gdy właściciel opublikował ROA dla `203.0.112.0/22` z `maxLength 22`?',
          a: 'RFC 6811 wymaga, aby ZARÓWNO Origin ASN, JAK I długość prefiksu (`<= maxLength`) pasowały do pokrywającego ROA. Ponieważ `/24` mieści się w `203.0.112.0/22` (istnieje pokrywający ROA), lecz przekracza `maxLength 22`, RPKI kwalifikuje ten prefiks jako `Invalid`. Naprawa wymaga aktualizacji `maxLength` w RIR do `24` lub publikacji osobnego wpisu ROA dla `/24`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób BGP Add-Path i BGP PIC Edge współpracują za Route Reflectorem, zapewniając przełączanie poniżej sekundy?',
          a: 'Bez Add-Path Route Reflector tłumi zapasowe wyjście ISP, więc routery brzegowe mają w Loc-RIB tylko jedną ścieżkę. Add-Path (RFC 7911) wykorzystuje Path-ID, dzięki czemu RR przekazuje obie ścieżki (główną i zapasową); następnie PIC Edge (`bgp additional-paths install`) buduje dwupoziomową strukturę CEF/QFP z preinstalowanym naprawczym next-hopem, przełączając tysiące prefiksów jedną operacją O(1) na wskaźniku.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odrzucanie RPKI Invalid, BGP Add-Path i przełączanie PIC Edge',
        objectives: [
          'Podłączyć IOS-XE/FRR do lokalnego walidatora RPKI-RTR i zweryfikować oznaczanie `Valid`/`Invalid`/`NotFound`.',
          'Włączyć BGP Add-Path + PIC Edge w topologii z Route Reflectorem i zmierzyć konwergencję awaryjną.'
        ],
        steps: [
          'Skieruj `bgp rpki server` na lokalny walidator RTR zawierający ROA dla `203.0.113.0/24 AS 64512` i sprawdź `show bgp ipv4 unicast rpki table`.',
          'Wstrzyknij błędny Origin AS (`AS 64599`) dla `203.0.113.0/24` i potwierdź odrzucenie przez `RM_ISP_RPKI_IN` przy jednoczesnej akceptacji tras `NotFound`.',
          'Skonfiguruj Add-Path (`send`/`receive`) na RR oraz `bgp additional-paths install` na klientach; potwierdź instalację ścieżki naprawczej w `show ip cef ... internal`.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 5: cisco-ospf-lsa-throttling-lfa
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-ospf-lsa-throttling-lfa',
    {
      title: 'Обмеження OSPF SPF/LSA (Throttling), Incremental SPF, Loop-Free Alternate (TI-LFA) Fast Reroute і захист редистрибуції тегами',
      designBrief: 'Досягайте захисту від збоїв OSPF менш ніж за 50 мс без перевантаження CPU шляхом налаштування експоненціальних таймерів SPF/LSA, Incremental SPF, Loop-Free Alternate (LFA/Remote-LFA/TI-LFA) FRR і фільтрації петель взаємної редистрибуції за тегами.',
      overview: 'Стандартні таймери OSPF затримують запуск SPF або безконтрольно розсилають LSA при мерехтінні лінків, тоді як класичне переобчислення найкоротшого шляху триває сотні мілісекунд у великих кампусах і WAN. Експоненціальне налаштування `timers throttle spf` та `timers throttle lsa all`, увімкнення Incremental SPF (`ispf`), попереднє обчислення резервних шляхів Loop-Free Alternate (LFA / Remote-LFA / TI-LFA) для ремонту <50 мс та фільтри взаємної редистрибуції на базі тегів запобігають як повільній збіжності, так і прихованим петлям на ASBR.',
      keyConcepts: [
        {
          term: 'Експоненціальний Throttling SPF і LSA (`timers throttle`)',
          detail: '`timers throttle spf <start> <hold> <max>` (наприклад, `50 200 5000` мс) запускає SPF через 50 мс при першій зміні топології, а при серії коливань експоненціально збільшує паузу до 5000 мс. Аналогічно `timers throttle lsa all` і `timers lsa arrival` придушують шторми регенерації LSA.'
        },
        {
          term: 'Incremental SPF (iSPF) та Partial Route Calculation (PRC)',
          detail: 'Повний Dijkstra переобчислює все дерево SPT при будь-якій зміні Type-1/2. `ispf` перераховує ЛИШЕ зачеплене піддерево при зміні внутрішньозонного лінку, а зміни листкових префіксів обробляє PRC — радикально зменшуючи навантаження CPU у великих зонах OSPF.'
        },
        {
          term: 'Loop-Free Alternate (LFA), Remote-LFA та TI-LFA FRR',
          detail: 'LFA (RFC 5286) заздалегідь обирає сусіда `N`, чий найкоротший шлях до цілі `D` не проходить через проблемний вузол (`Cost(N, D) < Cost(N, S) + Cost(S, D)`). Там, де прямого LFA немає (у кільцях), Remote-LFA тунелює до вузла `PQ`, а Segment Routing TI-LFA гарантує 100% резервне перенаправлення.'
        },
        {
          term: 'Запобігання петлям взаємної редистрибуції за тегами маршрутів',
          detail: 'Коли два ASBR взаємно редистрибують маршрути між OSPF і BGP/EIGRP, префікси з BGP в OSPF Type-5 (AD 110) можуть повернутися назад у BGP (небезпечно для iBGP з AD 200!) через сусідній ASBR, якщо не позначати їх (`set tag <N>`) і не відкидати у зворотній `route-map` (`match tag <N> -> deny`).'
        }
      ],
      architectureDetails: [
        'Чому `timers lsa arrival` має бути меншим за мінімальний hold `timers throttle lsa`: у IOS-XE `timers throttle lsa all <start> <hold> <max>` (`50 200 5000`) обмежує локальну генерацію LSA, а `timers lsa arrival <ms>` (`100` мс) відкидає дублікати вхідних LSA, що надходять швидше. Завжди задавайте `lsa arrival <= hold/2` (`arrival 100` проти `hold 200`) на всіх маршрутизаторах зони, інакше легітимні повторні передачі будуть ігноруватися!',
        'Розміщення резервних шляхів LFA та Tiebreakers: `fast-reroute per-prefix enable` під `router ospf` встановлює шляхи відновлення в CEF заздалегідь (`show ip ospf fast-reroute`). У нерівносторонніх трикутниках налаштуйте `fast-reroute per-prefix tie-break` (`node-protecting`, `srlg-disjoint`, `linecard-disjoint`), щоб резерв не йшов тим самим оптичним каналом або платою.',
        'Передумови та попередження про операційний ризик: перед увімкненням агресивних суб-100мс таймерів SPF/LSA (`50 200 5000`) поєднуйте їх із BFD або корекцією `carrier-delay` (`carrier-delay msec 0` up / `50` down), щоб мерехтливі трансивери не викликали нескінченних циклів SPF. На подвійних ASBR НІКОЛИ не запускайте взаємну редистрибуцію без префікс-листів і тегового захисту — один пропущений `deny tag` при iBGP+OSPF створює петлі, де OSPF AD 110 перемагає iBGP AD 200.',
        'Детермінований відкат: збережіть конфігурацію `router ospf` та базові виводи `show ip route ospf`. Щоб миттєво відкотити LFA FRR або агресивні таймери без розриву суміжності OSPF, виконайте `no fast-reroute per-prefix enable`, `no ispf` і поверніть `default timers throttle spf` / `default timers throttle lsa all`.'
      ],
      cliTitles: [
        'Експоненціальний throttling OSPF, iSPF, LFA FRR та теговий захист редистрибуції на IOS-XE 17.15',
        'Аудит історії SPF/LSA throttling, резервних шляхів LFA та тегів маршрутів'
      ],
      expected: 'Simulated evidence (offline lab model): `show ip ospf` підтверджує `Initial SPF schedule delay 50 msecs`, `Minimum hold time 200 msecs`, `Maximum wait time 5000 msecs` та `Incremental-SPF enabled`; `show ip ospf fast-reroute` показує префікси `FRR` із попередньо встановленими `repair` next-hop у `show ip cef ... internal`; редистрибуйовані маршрути мають теги `110`/`65100`.',
      comparisonTable: {
        title: 'Порівняння механізмів швидкої збіжності та захисту від петель OSPF',
        headers: ['Механізм', 'Ціль збіжності / захисту', 'Вимоги до обладнання / топології', 'Типова помилка налаштування'],
        rows: [
          ['Експоненціальний SPF/LSA Throttling', 'Реакція 50 мс + придушення флапів', 'Будь-який маршрутизатор IOS-XE OSPF', 'Значення `lsa arrival` вище `lsa hold` губить LSA'],
          ['Incremental SPF (iSPF)', 'Зменшення CPU при зміні гілок дерева', 'Внутрішньозонні розрахунки Type-1/2', 'Не замінює LFA для перемикання даних <50 мс'],
          ['IP LFA / Remote-LFA / TI-LFA', '<50 мс готовий шлях ремонту в CEF', 'LFA потребує трикутників; RLFA/TI-LFA — для кілець', 'Спільний SRLG/канал рве основний і резервний шляхи'],
          ['Теговий захист (`set tag`/`match tag`)', 'Блокує петлі між подвійними ASBR', 'Узгоджені теги на всіх межових ASBR', 'iBGP AD 200 програє OSPF AD 110 без заборони тегу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Маршрути не сходяться або сусіди фіксують повторні передачі LSA після зниження `timers throttle lsa all`',
          causes: [
            '`timers lsa arrival` залишився на стандартних `1000 ms`, тоді як `timers throttle lsa all` знижено до `50 ms` / `200 ms`, через що приймальні маршрутизатори відкидають швидкі оновлення LSA.'
          ],
          resolution: [
            'Перевірте `show ip ospf` на значення `Minimum LSA arrival` проти `Minimum hold time` на всіх маршрутизаторах зони.',
            'Вирівняйте `timers lsa arrival 100` (суворо `<=` половини hold-таймера `200 ms`) на кожному маршрутизаторі OSPF.'
          ]
        },
        {
          symptom: 'Зовнішні маршрути OSPF осцилюють між двома ASBR із субоптимальними шляхами після відновлення сесії BGP',
          causes: [
            'У взаємній редистрибуції між OSPF (AD 110) і iBGP (AD 200) на ASBR-1 і ASBR-2 відсутні узгоджені `route-map` із тегами, тож ASBR-2 повертає маршрути OSPF Type-5 назад у BGP і навпаки.'
          ],
          resolution: [
            'Перевірте `show ip route <prefix>` на обох ASBR щодо неочікуваних маршрутів `O E2`, що витісняють `B`, та перегляньте поля `Tag`.',
            'Додайте взаємні правила `deny match tag` на початку `RM_BGP_TO_OSPF` і `RM_OSPF_TO_BGP` на кожному ASBR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому взаємна редистрибуція між OSPF і BGP на двох ASBR здатна викликати жорстку петлю маршрутизації з iBGP, хоча з eBGP проблема могла не проявлятися?',
          a: 'eBGP має Administrative Distance 20, що краще за OSPF AD 110 — тож ASBR тримає оригінальний маршрут eBGP замість копії з OSPF. Проте iBGP має AD 200, що ГІРШЕ за OSPF AD 110! Без фільтрів `set tag` / `match tag` (та захисту `bgp redistribute-internal`) ASBR-2 приймає префікс із OSPF (AD 110) замість iBGP (AD 200), реін’єктує його назад у BGP і запускає тривалу осциляцію.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому топологічне обмеження класичного IP LFA (RFC 5286) у квадратному кільці та як його вирішують Remote-LFA або TI-LFA?',
          a: 'У кільці з 4 маршрутизаторів (S-A-D і S-B-D) звичайний LFA не захищає лінк S->A, якщо найкоротший шлях від B до D пролягає назад через S (порушуючи нерівність `Cost(B,D) < Cost(B,S) + Cost(S,D)`). Remote-LFA тунелює пакети до віддаленого PQ-вузла за межами зони повернення, а Segment Routing TI-LFA гарантує 100% покриття в будь-якій топології завдяки стеку міток постконвергентного шляху.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Налаштування OSPF Throttling, LFA і тегового захисту ASBR',
        objectives: [
          'Налаштувати `timers throttle spf/lsa`, `ispf` та `fast-reroute per-prefix` у трикутнику OSPF.',
          'Довести, що теги маршрутів блокують петлі взаємної редистрибуції OSPF/iBGP між двома ASBR.'
        ],
        steps: [
          'Побудуйте трикутник OSPF Area 0 (`R1–R2–R3`) із `timers throttle spf 50 200 5000`, `timers lsa arrival 100`, `ispf` і `fast-reroute per-prefix enable`.',
          'Перевірте `show ip ospf fast-reroute` та `show ip cef ... internal` на R1, щоб підтвердити резервний шлях через R3 для префіксів за R2.',
          'Підключіть два ASBR із взаємною редистрибуцією OSPF <-> BGP і тегами `110`/`65100`; переконайтеся через `show ip route`, що петлі відсутні.'
        ]
      }
    },
    {
      title: 'Throttling OSPF SPF/LSA, Incremental SPF, Loop-Free Alternate (TI-LFA) Fast Reroute i ochrona przed pętlami tagami',
      designBrief: 'Osiągnij ochronę przed awariami OSPF poniżej 50 ms bez przeciążania CPU dzięki wykładniczym timerom SPF/LSA, Incremental SPF, Loop-Free Alternate (LFA/Remote-LFA/TI-LFA) FRR oraz filtrom pętli wzajemnej redystrybucji opartym na tagach.',
      overview: 'Domyślne timery OSPF opóźniają uruchomienie SPF lub bez umiaru rozsyłają LSA podczas niestabilności łączy, a pełne przeliczenie najkrótszej ścieżki zajmuje setki milisekund w dużych kampusach i WAN. Wykładnicze strojenie `timers throttle spf` i `timers throttle lsa all`, włączenie Incremental SPF (`ispf`), prekomputacja ścieżek zapasowych Loop-Free Alternate (LFA / Remote-LFA / TI-LFA) dla naprawy <50 ms oraz tagowe filtry wzajemnej redystrybucji eliminują zarówno wolną konwergencję, jak i ciche pętle na granicach ASBR.',
      keyConcepts: [
        {
          term: 'Wykładniczy Throttling SPF i LSA (`timers throttle`)',
          detail: '`timers throttle spf <start> <hold> <max>` (np. `50 200 5000` ms) uruchamia SPF po 50 ms przy pierwszej zmianie topologii dla błyskawicznej konwergencji, a przy powtarzającym się flappowaniu wykładniczo wydłuża odstęp do 5000 ms. Analogicznie `timers throttle lsa all` i `timers lsa arrival` tłumią burze generowania LSA.'
        },
        {
          term: 'Incremental SPF (iSPF) i Partial Route Calculation (PRC)',
          detail: 'Pełny Dijkstra przelicza całe drzewo SPT przy każdej zmianie Type-1/2. `ispf` przelicza WYŁĄCZNIE naruszone poddrzewo przy zmianie łącza wewnątrzobszarowego, natomiast zmiany prefiksów końcowych obsługuje PRC — radykalnie odciążając CPU w rozbudowanych obszarach OSPF.'
        },
        {
          term: 'Loop-Free Alternate (LFA), Remote-LFA i TI-LFA FRR',
          detail: 'LFA (RFC 5286) wyprzedzająco wybiera sąsiada `N`, którego najkrótsza ścieżka do celu `D` nie przechodzi przez uszkodzony węzeł (`Cost(N, D) < Cost(N, S) + Cost(S, D)`). Tam, gdzie brak bezpośredniego LFA (np. pierścienie), Remote-LFA tuneluje do węzła `PQ`, a Segment Routing TI-LFA gwarantuje 100% pokrycia.'
        },
        {
          term: 'Zapobieganie pętlom wzajemnej redystrybucji tagami tras',
          detail: 'Gdy dwa ASBR-y wzajemnie redystrybuują trasy między OSPF a BGP/EIGRP, trasy z BGP wstrzyknięte do OSPF Type-5 (AD 110) mogą wrócić do BGP (krytyczne przy iBGP z AD 200!) na drugim ASBR-ze, jeśli nie zostaną oznaczone (`set tag <N>`) i odrzucone w zwrotnej `route-map` (`match tag <N> -> deny`).'
        }
      ],
      architectureDetails: [
        'Dlaczego `timers lsa arrival` musi być mniejszy niż minimalny hold `timers throttle lsa`: w IOS-XE `timers throttle lsa all <start> <hold> <max>` (`50 200 5000`) reguluje lokalne generowanie LSA, podczas gdy `timers lsa arrival <ms>` (`100` ms) odrzuca duplikaty przychodzących LSA pojawiające się szybciej. Zawsze ustawiaj `lsa arrival <= hold/2` (`arrival 100` vs `hold 200`) w całym obszarze, inaczej poprawne retransmisje będą odrzucane!',
        'Instalacja ścieżek naprawczych LFA i reguły Tiebreaker: włączenie `fast-reroute per-prefix enable` pod `router ospf` wpisuje ścieżki zapasowe prosto do CEF przed awarią (`show ip ospf fast-reroute`). W nierównych trójkątach dodaj `fast-reroute per-prefix tie-break` (`node-protecting`, `srlg-disjoint`, `linecard-disjoint`), aby ruch zapasowy nie dzielił tego samego uszkodzonego kanału lub karty.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem agresywnych timerów SPF/LSA poniżej 100 ms (`50 200 5000`) połącz je z BFD lub strojeniem `carrier-delay` (`carrier-delay msec 0` up / `50` down), aby hałaśliwa optyka nie wywoływała ciągłego mielenia SPF. Na granicach podwójnych ASBR NIGDY nie uruchamiaj wzajemnej redystrybucji bez list prefiksów i tagów — brakujący `deny tag` w iBGP+OSPF powoduje pętle, gdzie OSPF AD 110 wygrywa z iBGP AD 200.',
        'Deterministyczny rollback: wykonaj zrzut konfiguracji `router ospf` i bazowych tablic `show ip route ospf`. Aby natychmiast wycofać LFA FRR lub agresywne timery bez zrywania sąsiedztw OSPF, wykonaj `no fast-reroute per-prefix enable`, `no ispf` oraz przywróć `default timers throttle spf` / `default timers throttle lsa all`.'
      ],
      cliTitles: [
        'Wykładniczy throttling OSPF, iSPF, LFA FRR i ochrona redystrybucji tagami w IOS-XE 17.15',
        'Audyt historii throttlingu SPF/LSA, ścieżek naprawczych LFA i tagów tras'
      ],
      expected: 'Simulated evidence (offline lab model): `show ip ospf` potwierdza `Initial SPF schedule delay 50 msecs`, `Minimum hold time 200 msecs`, `Maximum wait time 5000 msecs` i `Incremental-SPF enabled`; `show ip ospf fast-reroute` pokazuje chronione prefiksy `FRR` z preinstalowanymi next-hopami `repair` w `show ip cef ... internal`; trasy redystrybuowane niosą tagi `110`/`65100`.',
      comparisonTable: {
        title: 'Porównanie mechanizmów szybkiej konwergencji i ochrony przed pętlami OSPF',
        headers: ['Mechanizm', 'Cel konwergencji / ochrony', 'Wymagania sprzętowe / topologiczne', 'Główna pułapka konfiguracyjna'],
        rows: [
          ['Wykładniczy SPF/LSA Throttling', 'Reakcja 50 ms + tłumienie flappów', 'Dowolny router IOS-XE OSPF', 'Ustawienie `lsa arrival` powyżej `lsa hold` gubi LSA'],
          ['Incremental SPF (iSPF)', 'Oszczędza CPU przy zmianach poddrzewa', 'Obliczenia wewnątrzobszarowe Type-1/2', 'Nie zastępuje LFA dla przełączania danych <50 ms'],
          ['IP LFA / Remote-LFA / TI-LFA', '<50 ms prekomputowana ścieżka w CEF', 'LFA wymaga trójkąta; RLFA/TI-LFA dla pierścieni', 'Wspólny SRLG/kanał niszczy obie ścieżki naraz'],
          ['Ochrona tagami (`set tag`/`match tag`)', 'Blokuje pętle między dwoma ASBR', 'Spójne tagi na wszystkich granicznych ASBR', 'iBGP AD 200 przegrywa z OSPF AD 110 bez blokady tagu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasy nie zbiegają lub sąsiedzi zgłaszają duplikaty retransmisji LSA po obniżeniu `timers throttle lsa all`',
          causes: [
            '`timers lsa arrival` pozostał przy domyślnym `1000 ms`, podczas gdy `timers throttle lsa all` obniżono do `50 ms` / `200 ms`, przez co odbierające routery po cichu odrzucają szybkie aktualizacje LSA.'
          ],
          resolution: [
            'Porównaj w `show ip ospf` pola `Minimum LSA arrival` oraz `Minimum hold time` na wszystkich routerach w obszarze.',
            'Ujednolić `timers lsa arrival 100` (ściśle `<=` połowy hold-timera `200 ms`) na każdym routerze OSPF.'
          ]
        },
        {
          symptom: 'Zewnętrzne trasy OSPF oscylują między dwoma routerami ASBR z rosnącym kosztem po odzyskaniu sesji BGP',
          causes: [
            'Wzajemna redystrybucja między OSPF (AD 110) a iBGP (AD 200) na ASBR-1 i ASBR-2 nie miała spójnych reguł `match tag`, przez co ASBR-2 wstrzykiwał trasy OSPF Type-5 z powrotem do BGP i odwrotnie.'
          ],
          resolution: [
            'Sprawdź `show ip route <prefix>` na obu ASBR pod kątem tras `O E2` wypierających trasy `B` oraz zweryfikuj atrybuty `Tag`.',
            'Wdróż wzajemne klauzule `deny match tag` na początku `RM_BGP_TO_OSPF` oraz `RM_OSPF_TO_BGP` na każdym ASBR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wzajemna redystrybucja między OSPF a BGP na dwóch ASBR może wywołać ciężką pętlę routingu w iBGP, mimo że wydawała się bezpieczna w eBGP?',
          a: 'eBGP ma Administrative Distance 20, co wygrywa z OSPF AD 110 — więc ASBR preferuje oryginalną trasę eBGP nad kopią z OSPF. Jednak iBGP ma AD 200, co jest GORSZE niż OSPF AD 110! Bez filtrów `set tag` / `match tag` (i ochrony `bgp redistribute-internal`) ASBR-2 uczy się prefiksu z OSPF (AD 110) zamiast z iBGP (AD 200), oddaje go z powrotem do BGP i tworzy trwałą oscylację.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie jest ograniczenie topologiczne klasycznego IP LFA (RFC 5286) w kwadratowym pierścieniu i jak rozwiązują je Remote-LFA lub TI-LFA?',
          a: 'W pierścieniu 4 routerów (S-A-D i S-B-D) zwykły LFA nie chroni łącza S->A, gdy najkrótsza ścieżka B do D prowadzi z powrotem przez S (łamiąc nierówność `Cost(B,D) < Cost(B,S) + Cost(S,D)`). Remote-LFA tuneluje pakiety do odległego węzła PQ poza ścieżką zwrotną S, natomiast Segment Routing TI-LFA gwarantuje 100% pokrycia w każdej topologii poprzez stos etykiet ścieżki pokonwergencyjnej.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie OSPF Throttling, walidacja LFA i ochrona redystrybucji ASBR',
        objectives: [
          'Skonfigurować `timers throttle spf/lsa`, `ispf` i `fast-reroute per-prefix` w trójkącie OSPF.',
          'Udowodnić, że tagi tras zatrzymują pętle wzajemnej redystrybucji OSPF/iBGP między dwoma ASBR.'
        ],
        steps: [
          'Zbuduj trójkąt OSPF Area 0 (`R1–R2–R3`) z `timers throttle spf 50 200 5000`, `timers lsa arrival 100`, `ispf` i `fast-reroute per-prefix enable`.',
          'Sprawdź `show ip ospf fast-reroute` oraz `show ip cef ... internal` na R1, aby potwierdzić ścieżkę naprawczą przez R3 dla celów za R2.',
          'Podłącz dwa ASBR realizujące wzajemną redystrybucję OSPF <-> BGP z tagami `110`/`65100`; potwierdź w `show ip route` brak pętli.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 6: cisco-ise-psn-pki-failover
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-ise-psn-pki-failover',
    {
      title: 'Висока доступність Cisco ISE 3.x PAN/MnT/PSN, таймери RADIUS Dead-Time за балансувальником, EAP-TLS Pinning і Critical Auth ACL',
      designBrief: 'Проєктуйте відмовостійкі розподілені кластери Cisco ISE 3.x, розділяючи персони PAN/MnT/PSN, усуваючи збої RADIUS dead-time за балансувальником, забезпечуючи стійкість перевірок OCSP/CRL у EAP-TLS та налаштовуючи IBNS 2.0 Critical Auth ACL.',
      overview: 'Збій Cisco ISE не повинен блокувати легітимних працівників у кампусі чи лікарні. Відмовостійкі архітектури Cisco ISE 3.x відокремлюють Primary/Secondary PAN (з опційним Auto-Failover через вузол-свідок), пари Active/Active MnT для логування і горизонтально масштабовані PSN — одночасно налаштовуючи на пристроях доступу (NAD) детерміновані `deadtime`, `automate-tester` та політики `AAA_DOWN` Critical Auth. Не менш важливо уникати асиметрії CoA за UDP-балансувальником і не допускати відмов EAP-TLS при тимчасовій недоступності серверів OCSP/CRL.',
      keyConcepts: [
        {
          term: 'Розподілена архітектура персон ISE 3.x (PAN / MnT / PSN)',
          detail: 'Primary PAN відповідає за запис політик і реплікацію БД до Secondary PAN (Auto-Failover потребує третього вузла-свідка MnT/PSN, щоб split-brain не підвищив два Primary PAN). MnT веде активне збирання логів. PSN обробляють RADIUS/TACACS+/CoA/Profiling незалежно й переживають збій PAN для наявних політик.'
        },
        {
          term: 'Налаштування RADIUS `deadtime` та `automate-tester` на NAD',
          detail: 'Без `radius-server dead-criteria` та `automate-tester username ... probe-on` комутатор Catalyst щоразу чекає 3–5с тайм-аутів на мертвий PSN — затримуючи вхід кожного клієнта на 15+ секунд. Комбінація `timeout 3`, `retransmit 2`, `deadtime 5` і `automate-tester` тримає перемикання чистим і проактивно виводить мертві PSN.'
        },
        {
          term: 'Прямі Server-Group на NAD проти Load Balancer VIP',
          detail: 'Розміщення PSN за L4-балансувальником (`F5 VIP`) вимагає стійкої прив’язки source-IP (`timeout >= EAP session`), щоб багатоетапні пакети EAP-TLS потрапляли на ТОЙ САМИЙ PSN! Крім того, NAD має довіряти ВСІМ індивідуальним IP PSN у `aaa server radius dynamic-author` для CoA (UDP 1700), адже PSN шлють CoA зі свого власного IP, а не з VIP.'
        },
        {
          term: 'EAP-TLS Pinning, тайм-аути OCSP/CRL та затримки AD',
          detail: 'Якщо ISE налаштовано на сувору відмову при недоступності OCSP/CRL (`Reject if OCSP/CRL unreachable`), збій внутрішнього PKI миттєво блокує 100% входів 802.1X EAP-TLS навіть за справних PSN! Виробничі профілі використовують кешовані CRL/OCSP вікна або режим `Ignore/Continue` разом із резервними AD/CA.'
        },
        {
          term: 'IBNS 2.0 `AAA_DOWN` Critical Auth VLAN і Critical ACL',
          detail: 'Коли ВСІ PSN у групі RADIUS позначені як `DEAD`, C3PL IBNS 2.0 перехоплює `authentication-failure` / `aaa-timeout` (`AAA_DOWN`) та застосовує `authorize` із `critical-auth` — переводячи порти даних у `CRITICAL_DATA_VLAN` (або локальний `CRITICAL_ACL`) і запускаючи `clear-session` після відновлення `AAA_ALIVE`.'
        }
      ],
      architectureDetails: [
        'Запобігання Split-Brain при PAN Auto-Failover: у ISE 3.3/3.4 (`Administration > System > Deployment > PAN Failover`) автоматичне перемикання PAN обов’язково потребує Health Check Node (виділеного MnT або PSN поза основним ЦОД). Якщо Primary PAN падає, вузол-свідок підтверджує його недоступність перед підвищенням Secondary PAN — ніколи не вмикайте auto-failover лише між двома вузлами через нестабільний WAN.',
        'Балансування RADIUS проти нативної Server-Group на NAD: для дротових комутаторів Catalyst 9000 нативна група `aaa group server radius` із `load-balance method least-outstanding` (`batch-size 25`) на 2–4 локальних/регіональних PSN усуває зовнішній балансувальник як єдину точку відмови та усуває невідповідність CoA VIP/SNAT.',
        'Передумови та попередження про операційний ризик: ніколи не розгортайте `critical-auth` із надмірно відкритим `permit ip any any` Critical ACL або необмеженим Critical VLAN на портах PCI/високої безпеки без компенсувальних контролів; водночас пропуск `aaa-available` (`clear-session` / `reinitialize`) залишає клієнтів у Critical Auth назавжди навіть після відновлення ISE. Перед заміною системних сертифікатів PAN/PSN (`Admin` / `EAP Authentication`) перевірте збіг SAN і FQDN та зніміть свіжу резервну копію ISE.',
        'Детермінований відкат: експортуйте резервну копію конфігурації ISE (`Administration > System > Backup & Restore`) і збережіть налаштування Catalyst `aaa` / `policy-map type control subscriber`. Якщо зміна PSN/VIP чи суворий OCSP ламає автентифікацію, виключіть проблемний PSN із `aaa group server radius` (або вимкніть суворе відхилення OCSP у `Certificate Authentication Profile` в ISE) та очистьте тестові сесії (`clear authentication sessions`).'
      ],
      cliTitles: [
        'Резервована група ISE PSN, Dead-Time та IBNS 2.0 Critical Auth на Catalyst 9300/9500',
        'Команди перевірки доступності ISE PSN, стану мертвих серверів, CoA та Critical Auth'
      ],
      expected: 'Simulated evidence (offline lab model): `show aaa servers` позначає `ISE-PSN-DC1` як `UP`, при блокуванні UDP/1812 до `DC1` `automate-tester` за 15с переводить `DC1` у `DEAD` і перемикає автентифікацію на `ISE-PSN-DC2`; блокування обох PSN активує `CRITICAL_DATA_TMPL` (`VLAN 900` + `ACL_CRITICAL_AUTH`), а відновлення `DC1` запускає `aaa-available` `clear-session` для повернення клієнтів.',
      comparisonTable: {
        title: 'Порівняння балансування RADIUS через зовнішній LB VIP та нативну Server-Group NAD',
        headers: ['Критерій проєктування', 'Нативна Server-Group NAD (`least-outstanding`)', 'Зовнішній L4 Load Balancer VIP (F5/NetScaler)'],
        rows: [
          ['Прив’язка багатоетапного EAP-TLS', 'Гарантована нативно на комутаторі в межах сесії', 'Потребує суворої персистенції source-IP/`Calling-Station-Id`'],
          ['Поведінка CoA (UDP 1700)', 'IP PSN збігається з `radius server` і `dynamic-author`', 'PSN шле CoA зі свого реального IP, якщо не налаштовано SNAT'],
          ['Виявлення мертвого PSN', '`automate-tester` перевіряє кожен PSN напряму', 'Монітори VIP перевіряють PSN; комутатор бачить 1 VIP'],
          ['Радіус ураження та складність', 'Нуль залежності від зовнішнього LB; просто на Catalyst', 'Доцільно для масових WLC/VPN концентраторів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Входи EAP-TLS періодично падають за RADIUS VIP (F5/ADC) із помилкою у Live Logs ISE `5440 Endpoint abandoned EAP session`',
          causes: [
            'Балансувальник розподілив чергові UDP/1812 кадри EAP-TLS тієї самої сесії на ІНШИЙ вузол PSN, який не мав активного стану рукостискання TLS.',
            'Або тайм-аут персистенції за source-IP / `Calling-Station-Id` був коротшим за обмін EAP.'
          ],
          resolution: [
            'Налаштуйте персистенцію за source-IP + `Calling-Station-Id` (`>= 120s`) на VIP балансувальника АБО переведіть дротові комутатори Catalyst на нативну `aaa group server radius` із `least-outstanding` напряму до IP PSN.'
          ]
        },
        {
          symptom: 'Усі корпоративні ноутбуки одночасно не проходять 802.1X EAP-TLS, хоча PSN мають нормальне CPU та синхронізацію кластера',
          causes: [
            'Внутрішній OCSP-респондер або точка публікації CRL (`CDP`) корпоративного CA стала недоступною, а `Certificate Authentication Profile` в ISE налаштовано відхиляти сертифікати при неможливості перевірки відкликання.'
          ],
          resolution: [
            'Перевірте Live Logs ISE (`12516 OCSP / CRL check failed`) і доступність HTTP/AIA/CDP із консолі PSN.',
            'Відновіть OCSP-респондер або налаштуйте кешування/м’яку деградацію у `Administration > Identity Management > External Identity Sources > Certificate Authentication Profile`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому автоматичний failover PAN у Cisco ISE вимагає третього вузла-свідка (Health-Check Node) замість ухвалення рішення лише двома вузлами PAN?',
          a: 'Між лише двома вузлами розрив WAN-лінку змушує і Primary PAN, і Secondary PAN вважати партнера мертвим — породжуючи split-brain, де ОБИДВА просуваються до Primary PAN і їхні бази політик розходяться. Третій вузол-свідок розв’язує нічию: Secondary PAN бере роль Primary лише тоді, коли свідок підтверджує реальну недоступність Primary PAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому в `aaa server radius dynamic-author` на комутаторі Catalyst потрібно вказувати IP КОЖНОГО окремого PSN, навіть якщо RADIUS-автентифікація йде через єдиний Load Balancer VIP?',
          a: 'RADIUS-автентифікація (UDP 1812) прямує від комутатора до VIP і далі до PSN. Натомість Change of Authorization (CoA, UDP 1700) асинхронно ініціюється у зворотному напрямку конкретним PSN (наприклад, після профілювання чи ANC-карантину). Якщо CoA не транслюється назад через VIP, комутатор бачить фізичний IP вузла PSN і відхиляє CoA, якщо в `dynamic-author` прописаний лише VIP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `event aaa-available` (`clear-session`) критично необхідний у парі з `AAA_DOWN` Critical Auth у IBNS 2.0?',
          a: 'Без тригера `aaa-available` (`clear-session` або `reinitialize`) кінцеві пристрої, переведені в `CRITICAL_DATA_VLAN` / `CRITICAL_ACL` під час збою ISE, залишатимуться в Critical Auth назавжди — без SGT, динамічних VLAN і перевірок posture — навіть довго після повного відновлення PSN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка RADIUS Dead-Time Failover та Critical Auth у IBNS 2.0',
        objectives: [
          'Підтвердити, що `automate-tester` проактивно позначає мертвий PSN за секунди без зависання клієнтів 802.1X.',
          'Перевірити активацію `CRITICAL_DATA_TMPL` при `AAA_DOWN` і автоматичне відновлення через `aaa-available`.'
        ],
        steps: [
          'Налаштуйте два RADIUS PSN на Catalyst 9300 із `automate-tester`, `deadtime 5` та шаблоном IBNS 2.0 `PM_CAMPUS_IBNS2`.',
          'Автентифікуйте ноутбук через 802.1X на `ISE-PSN-DC1`, потім заблокуйте UDP/1812 до `DC1` і спостерігайте в `show aaa servers` перехід у `DEAD` та перемикання на `DC2`.',
          'Заблокуйте UDP/1812 і до `DC2`, перепідключіть тестовий порт і перевірте `show access-session` у `CRITICAL_DATA_TMPL` (`VLAN 900`).',
          'Відновіть доступність UDP/1812 і переконайтеся, що `aaa-available` скидає та повторно автентифікує сесію в робочий VLAN.'
        ]
      }
    },
    {
      title: 'Wysoka dostępność Cisco ISE 3.x PAN/MnT/PSN, timery RADIUS Dead-Time za balancerem, EAP-TLS Pinning i Critical Auth ACL',
      designBrief: 'Projektuj odporne rozproszone klastry Cisco ISE 3.x poprzez separację person PAN/MnT/PSN, eliminację przestojów RADIUS dead-time za balancerem, zapewnienie odporności OCSP/CRL dla EAP-TLS oraz wdrażanie IBNS 2.0 Critical Auth ACL.',
      overview: 'Awaria Cisco ISE nie powinna nigdy odcinać uprawnionych pracowników kampusu ani szpitala. Odporne architektury Cisco ISE 3.x oddzielają Primary/Secondary PAN (z opcjonalnym Auto-Failover przez węzeł obserwujący), pary Active/Active MnT do logowania oraz skalowane poziomo węzły PSN — przy jednoczesnej konfiguracji na przełącznikach dostępowych (NAD) deterministycznych `deadtime`, `automate-tester` i reguł `AAA_DOWN` Critical Auth. Równie krytyczne jest unikanie asymetrii CoA za balancerem UDP oraz ochrona EAP-TLS przed blokadą przy awarii serwerów OCSP/CRL.',
      keyConcepts: [
        {
          term: 'Rozproszona architektura person ISE 3.x (PAN / MnT / PSN)',
          detail: 'Primary PAN obsługuje zapis polityk i replikuje bazę do Secondary PAN (Auto-Failover wymaga trzeciego węzła-świadka MnT/PSN, aby split-brain nie wypromował dwóch Primary PAN). MnT zbiera logi w trybie active/active. PSN obsługują RADIUS/TACACS+/CoA/Profiling niezależnie i działają podczas awarii PAN dla bieżących polityk.'
        },
        {
          term: 'Strojenie RADIUS `deadtime` i `automate-tester` na NAD',
          detail: 'Bez `radius-server dead-criteria` i `automate-tester username ... probe-on` przełącznik Catalyst wielokrotnie czeka po 3–5s na martwy PSN — opóźniając logowanie każdego portu o 15+ sekund. Ustawienia `timeout 3`, `retransmit 2`, `deadtime 5` i `automate-tester` utrzymują szybkie przełączanie i proaktywnie wycofują martwe PSN.'
        },
        {
          term: 'Bezpośrednia Server-Group na NAD vs Load Balancer VIP',
          detail: 'Umieszczenie PSN za balancerem L4 (`F5 VIP`) wymaga ścisłej trwałości sesji source-IP (`timeout >= EAP session`), aby wieloetapowe ramki EAP-TLS trafiały do TEGO SAMEGO PSN! Dodatkowo NAD musi ufać WSZYSTKIM indywidualnym adresom PSN w `aaa server radius dynamic-author` dla CoA (UDP 1700), bo PSN wysyła CoA z własnego IP, a nie z VIP.'
        },
        {
          term: 'EAP-TLS Pinning, timeouty OCSP/CRL i opóźnienia AD',
          detail: 'Jeśli ISE skonfigurowano na twarde odrzucanie przy nieosiągalnym OCSP/CRL (`Reject if OCSP/CRL unreachable`), awaria wewnętrznego PKI blokuje 100% logowań 802.1X EAP-TLS nawet przy zdrowych PSN! Profile produkcyjne stosują buforowane okna CRL/OCSP lub tryb `Ignore/Continue` wraz z redundantnymi serwerami AD/CA.'
        },
        {
          term: 'IBNS 2.0 `AAA_DOWN` Critical Auth VLAN i Critical ACL',
          detail: 'Gdy WSZYSTKIE PSN w grupie RADIUS są oznaczone jako `DEAD`, C3PL IBNS 2.0 przechwytuje `authentication-failure` / `aaa-timeout` (`AAA_DOWN`) i wywołuje `authorize` z `critical-auth` — przenosząc porty danych do `CRITICAL_DATA_VLAN` (lub lokalnego `CRITICAL_ACL`) i uruchamiając `clear-session` po powrocie `AAA_ALIVE`.'
        }
      ],
      architectureDetails: [
        'Zapobieganie Split-Brain w PAN Auto-Failover: w ISE 3.3/3.4 (`Administration > System > Deployment > PAN Failover`) automatyczne przełączenie PAN wymaga zdefiniowania Health Check Node (dedykowanego MnT lub PSN poza głównym DC). Jeśli Primary PAN przestanie odpowiadać, świadek potwierdza jego niedostępność przed promocją Secondary PAN — nigdy nie włączaj auto-failover między samymi dwoma węzłami przez niestabilny WAN.',
        'Load Balancing RADIUS vs natywna Server-Group na NAD: dla przewodowych przełączników Catalyst 9000 natywna grupa `aaa group server radius` z `load-balance method least-outstanding` (`batch-size 25`) wskazująca 2–4 lokalne/regionalne PSN eliminuje zewnętrzny balancer jako pojedynczy punkt awarii oraz usuwa niezgodności CoA VIP/SNAT.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj `critical-auth` z otwartym `permit ip any any` Critical ACL ani nieograniczonym Critical VLAN na portach PCI bez kontroli kompensujących; jednocześnie pominięcie `aaa-available` (`clear-session` / `reinitialize`) pozostawia porty w Critical Auth na stałe nawet po powrocie ISE. Przed wymianą certyfikatów systemowych PAN/PSN (`Admin` / `EAP Authentication`) potwierdź zgodność SAN z FQDN i wykonaj świeżą kopię zapasową ISE.',
        'Deterministyczny rollback: wyeksportuj kopię konfiguracji ISE (`Administration > System > Backup & Restore`) oraz zapisz konfigurację Catalyst `aaa` / `policy-map type control subscriber`. Jeśli zmiana PSN/VIP lub rygorystyczny OCSP zrywa uwierzytelnianie, usuń wadliwy PSN z `aaa group server radius` (albo wyłącz twarde odrzucanie OCSP w `Certificate Authentication Profile` w ISE) i zresetuj sesje testowe (`clear authentication sessions`).'
      ],
      cliTitles: [
        'Redundantna grupa ISE PSN, Dead-Time i IBNS 2.0 Critical Auth na Catalyst 9300/9500',
        'Polecenia weryfikacji dostępności ISE PSN, statusu martwych serwerów, CoA i Critical Auth'
      ],
      expected: 'Simulated evidence (offline lab model): `show aaa servers` oznacza `ISE-PSN-DC1` jako `UP`, po zablokowaniu UDP/1812 do `DC1` `automate-tester` w 15s przełącza `DC1` w stan `DEAD` i kieruje auth do `ISE-PSN-DC2`; blokada obu PSN aktywuje `CRITICAL_DATA_TMPL` (`VLAN 900` + `ACL_CRITICAL_AUTH`), a przywrócenie `DC1` wyzwala `aaa-available` `clear-session` i ponowne uwierzytelnienie.',
      comparisonTable: {
        title: 'Porównanie Load Balancera RADIUS VIP i natywnej Server-Group na NAD',
        headers: ['Kryterium projektu', 'Natywna Server-Group NAD (`least-outstanding`)', 'Zewnętrzny Load Balancer L4 VIP (F5/NetScaler)'],
        rows: [
          ['Trwałość wieloetapowego EAP-TLS', 'Gwarantowana natywnie na przełączniku w sesji', 'Wymaga ścisłej persystencji source-IP/`Calling-Station-Id`'],
          ['Zachowanie CoA (UDP 1700)', 'IP PSN pokrywa się z `radius server` i `dynamic-author`', 'PSN wysyła CoA z własnego IP, chyba że skonfigurowano SNAT'],
          ['Detekcja martwego PSN', '`automate-tester` sonduje każdy PSN bezpośrednio', 'Monitory VIP sprawdzają PSN; przełącznik widzi 1 VIP'],
          ['Zasięg awarii i złożoność', 'Brak zależności od zewnętrznego LB; proste na Catalyst', 'Przydatne dla bardzo dużych skupisk WLC/VPN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Logowania EAP-TLS przerywają się losowo za VIP-em F5/ADC z błędem w ISE Live Logs `5440 Endpoint abandoned EAP session`',
          causes: [
            'Balancer rozrzucił kolejne ramki UDP/1812 tej samej sesji EAP-TLS na INNY węzeł PSN, który nie posiadał stanu aktywnego uzgadniania TLS.',
            'Lub czas życia persystencji po source-IP / `Calling-Station-Id` był krótszy niż wymiana EAP.'
          ],
          resolution: [
            'Skonfiguruj persystencję po source-IP + `Calling-Station-Id` (`>= 120s`) na VIP-ie balancera ALBO przełącz przełączniki Catalyst na natywną `aaa group server radius` z `least-outstanding` kierowaną bezpośrednio na adresy PSN.'
          ]
        },
        {
          symptom: 'Wszystkie laptopy korporacyjne naraz nie przechodzą 802.1X EAP-TLS, mimo że PSN wykazują niskie zużycie CPU i spójność klastra',
          causes: [
            'Wewnętrzny responder OCSP lub punkt dystrybucji CRL (`CDP`) korporacyjnego CA stał się nieosiągalny, a profil `Certificate Authentication Profile` w ISE miał ustawione odrzucanie przy braku weryfikacji odwołania.'
          ],
          resolution: [
            'Sprawdź Live Logs w ISE (`12516 OCSP / CRL check failed`) i przetestuj dostęp HTTP/AIA/CDP z poziomu CLI PSN.',
            'Przywróć responder OCSP lub włącz łagodną degradację / buforowanie w `Administration > Identity Management > External Identity Sources > Certificate Authentication Profile`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego automatyczny failover PAN w Cisco ISE wymaga trzeciego węzła-świadka (Health-Check Node) zamiast podejmowania decyzji wyłącznie między dwoma węzłami PAN?',
          a: 'Przy samych dwóch węzłach zerwanie łącza WAN sprawia, że zarówno Primary PAN, jak i Secondary PAN uznają partnera za martwego — prowadząc do split-brain, w którym OBA węzły promują się na Primary PAN i ich bazy polityk rozjeżdżają się. Trzeci węzeł-świadek rozstrzyga remis: Secondary PAN przejmuje rolę tylko wtedy, gdy świadek również potwierdza brak kontaktu z Primary PAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w `aaa server radius dynamic-author` na przełączniku Catalyst trzeba wpisać adres IP KAŻDEGO indywidualnego PSN, nawet jeśli uwierzytelnianie RADIUS idzie na jeden Load Balancer VIP?',
          a: 'Uwierzytelnianie RADIUS (UDP 1812) płynie od przełącznika do VIP i dalej do PSN. Natomiast Change of Authorization (CoA, UDP 1700) jest inicjowane asynchronicznie w odwrotnym kierunku przez konkretny węzeł PSN (np. po profilowaniu lub kwarantannie ANC). Jeśli CoA nie przechodzi przez translację zwrotną VIP, przełącznik widzi fizyczne IP węzła PSN i odrzuca CoA, gdy ufa wyłącznie VIP-owi.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `event aaa-available` (`clear-session`) jest niezbędne razem z `AAA_DOWN` Critical Auth w IBNS 2.0?',
          a: 'Bez wyzwalacza `aaa-available` (`clear-session` lub `reinitialize`) urządzenia końcowe umieszczone w `CRITICAL_DATA_VLAN` / `CRITICAL_ACL` podczas awarii ISE pozostają uwięzione w Critical Auth na stałe — bez tagów SGT, dynamicznych VLAN-ów i kontroli posture — długo po pełnym przywróceniu działania PSN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Testowanie failover RADIUS Dead-Time i Critical Auth w IBNS 2.0',
        objectives: [
          'Zweryfikować proaktywne wykrywanie martwego PSN przez `automate-tester` w kilka sekund bez zawieszania portów 802.1X.',
          'Przetestować aktywację `CRITICAL_DATA_TMPL` przy `AAA_DOWN` oraz automatyczne odzyskanie przez `aaa-available`.'
        ],
        steps: [
          'Skonfiguruj dwa serwery RADIUS PSN na Catalyst 9300 z `automate-tester`, `deadtime 5` i polityką IBNS 2.0 `PM_CAMPUS_IBNS2`.',
          'Uwierzytelnij laptopa przez 802.1X w `ISE-PSN-DC1`, zablokuj UDP/1812 do `DC1` i sprawdź w `show aaa servers` oznaczenie `DEAD` oraz przełączenie na `DC2`.',
          'Zablokuj UDP/1812 również do `DC2`, zrestartuj port testowy i potwierdź w `show access-session` przypisanie `CRITICAL_DATA_TMPL` (`VLAN 900`).',
          'Przywróć osiągalność UDP/1812 i potwierdź, że `aaa-available` czyści sesję i ponownie uwierzytelnia klienta w docelowym VLAN-ie.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 7: cisco-ise-coa-mab-iot-profiling
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-ise-coa-mab-iot-profiling',
    {
      title: 'Cisco ISE CoA Port Bounce проти Reauth, профілювання зондами DHCP/RADIUS/SNMP та підсилення безпеки промислового IoT MAB',
      designBrief: 'Усуньте зависання DHCP на безголових IoT-пристроях і підміну MAC, обираючи між `CoA Port-Bounce` і переходами dACL/SGT в одному VLAN, поєднуючи Device Sensor (`cdp`/`lldp`/`dhcp`) із RADIUS та захищаючи MAB через single-host/IPSG/dACL.',
      overview: 'Безголові пристрої — IP-камери, медичні монітори, контролери доступу та промислові PLC — не підтримують 802.1X і покладаються на MAC Authentication Bypass (MAB) разом із профілюванням Cisco ISE. Проте наївний MAB вразливий до елементарного спуфінгу MAC-адрес, а зміна VLAN після профілювання командою `CoA-Reauth` залишає пристрій зі старою орендою IP до перезавантаження. Архітектори повинні володіти Device Sensor проти зовнішніх DHCP/SNMP-зондів, вибором `CoA-Port-Bounce` проти `CoA-Reauth` (або єдиним VLAN із dACL/SGT) та механізмами захисту MAB.',
      keyConcepts: [
        {
          term: 'CoA-Reauthenticate проти CoA-Port-Bounce (RFC 5176)',
          detail: '`CoA-Reauth` (`subscriber:command=reauthenticate`) оновлює dACL, SGT або VLAN порту без розриву фізичного лінку — швидко та без втрат, АЛЕ безголовий IoT-пристрій не знає про зміну VLAN і зберігає старий IP! `CoA-Port-Bounce` (`bounce-host-port`) вимикає лінк на ~1–2с, примушуючи пристрій негайно запустити DHCP Discover.'
        },
        {
          term: 'Архітектура Zero-Bounce: єдиний VLAN + dACL/SGT',
          detail: 'Розміщення всіх кінцевих точок в одному уніфікованому VLAN доступу та розмежування прав суто через dACL або TrustSec SGT повністю скасовує потребу в `CoA-Port-Bounce` — усуваючи затримки оновлення DHCP і обриви сесій камер чи телефонів під час профілювання.'
        },
        {
          term: 'Catalyst Device Sensor (`RADIUS` Accounting) проти Helper-зондів',
          detail: 'Замість SPAN чи пересилання сирого трафіку через `ip helper-address` на кожен PSN, Catalyst 9000 Device Sensor (`device-sensor accounting`) витягує TLV CDP, LLDP, DHCP Option 55/60 та HTTP User-Agent безпосередньо в пакети RADIUS Accounting до PSN ISE — значно знижуючи навантаження на мережу.'
        },
        {
          term: 'Підсилення промислового IoT MAB (захист від підміни MAC)',
          detail: 'Оскільки MAB перевіряє лише відкритий MAC, захищайте порти MAB за допомогою: (1) `host-mode single-host` або `multi-auth`, (2) прив’язки `port-security` або `Profile-Locked` груп в ISE, (3) жорсткого dACL/SGACL, що дозволяє PLC/камері зв’язок ЛИШЕ з сервером SCADA/NVR по потрібному порту, і (4) `IPSG` + `DAI`.'
        }
      ],
      architectureDetails: [
        'Certainty Factor у профілюванні та запобігання штормам `CoA`: ISE сумує ваги правил зондів (`Certainty Factor`, наприклад MAC OUI = +10, DHCP Option 55 = +20, CDP/LLDP `System Description` = +30). Уникайте низьких порогів (`CF >= 10` лише за MAC OUI!), які хибно класифікують ноутбуки чи піддаються спуфінгу OUI; вимагайте кореляції кількох атрибутів (`OUI + DHCP Option 55/60 + LLDP`) перед надсиланням `CoA`.',
        'Область дії CoA в ISE (`Global` проти `Authorization Profile`): у ISE (`Work Centers > Profiler > Settings`) глобальний Profiling CoA задається як `Reauth`, `Port Bounce` або `No CoA`. Найкраща практика — тримати `Reauth` для оновлень dACL/SGT, а `Port Bounce` застосовувати ЛИШЕ тоді, коли профілювання реально переносить пристрій із карантинного VLAN до окремого виробничого IoT VLAN.',
        'Передумови та попередження про операційний ризик: НІКОЛИ не вмикайте `CoA-Port-Bounce` глобально на портах промислових ПЛК (PLC), реле безпеки або активних медичних апаратів — 2-секундний обрив несучої після пізньої рекласифікації DHCP/SNMP зірве сторожові таймери (watchdog) ПЛК чи потік телеметрії! Перед застосуванням IP-орієнтованих dACL переконайтеся, що налаштовано `device-tracking policy` (`security-level glean`), інакше комутатор блокуватиме пакети до вивчення IP пристрою.',
        'Детермінований відкат: збережіть налаштування `device-sensor`, `policy-map type control subscriber` та профілів авторизації ISE. Щоб миттєво зупинити небажане перезавантаження портів без вимкнення автентифікації, переведіть `Profiler CoA Type` в ISE (`Administration > System > Settings > Profiling`) на `No CoA` або `Reauth` і за потреби тимчасово розширте обмежувальний IoT dACL у Policy Sets.'
      ],
      cliTitles: [
        'Телеметрія профілювання Device Sensor та захищений IoT MAB-порт на Catalyst 9300',
        'Діагностика Device Sensor, Profiling CoA, dACL та MAB-сесій'
      ],
      expected: 'Simulated evidence (offline lab model): `show device-sensor cache` показує TLV `LLDP` `system-description` і `DHCP` `parameter-request-list`, передані в ISE через RADIUS Accounting; `show access-session` відображає `Method: mab`, `Status: Authz Success` із `ACS ACL`, що обмежує доступ лише до NVR `10.50.10.20:554/443`, а `show aaa dynamic-author statistics` фіксує `CoA-ACK` без `NAK`.',
      comparisonTable: {
        title: 'Порівняння дій CoA та методів збору даних профілювання в ISE',
        headers: ['Механізм', 'Вплив на фізичний лінк', 'Оновлення IP пристроєм', 'Оптимальний сценарій використання'],
        rows: [
          ['`CoA-Reauthenticate`', 'Лінк не падає (0 мс розриву)', 'Не ініціює оновлення DHCP', 'Зміна dACL або TrustSec SGT у межах одного VLAN'],
          ['`CoA-Port-Bounce`', 'Лінк падає на ~1–2 секунди', 'Примушує миттєвий DHCP Discover', 'Перехід між різними VLAN при профілюванні (не-OT)'],
          ['`CoA-Terminate`', 'Розриває сесію (`restart`)', 'Скидає стан автентифікації', 'Карантин ANC / ізоляція скомпрометованого вузла'],
          ['Catalyst Device Sensor', 'Пасивний експорт TLV у RADIUS', 'Н/Д (лише телеметрія)', 'Замінює зайві `ip helper-address` та SPAN-зонди']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нова IP-камера переходить із карантинного VLAN 999 у Camera VLAN 120 у Live Logs ISE, але недоступна та тримає стару адресу 10.99.x.x',
          causes: [
            'ISE надіслав `CoA-Reauth` замість `CoA-Port-Bounce` при зміні VLAN, через що камера не зафіксувала втрату несучої та не запросила нову оренду DHCP у VLAN 120.'
          ],
          resolution: [
            'Увімкніть `Port Bounce` у `Administration > System > Settings > Profiling` для між-VLAN переходів АБО переведіть усі дротові порти в єдиний VLAN із розмежуванням через dACL/SGT.'
          ]
        },
        {
          symptom: 'IoT-пристрій MAB лишається у профілі `Unknown` в ISE Context Visibility, попри успішне отримання IP по DHCP',
          causes: [
            'Налаштовано ані `device-sensor` RADIUS accounting, ані `ip helper-address <PSN_IP>` для передачі DHCP Option 55/60 до PSN ISE.',
            'Або пропущено `device-sensor accounting` / `aaa accounting update newinfo` на комутаторі Catalyst.'
          ],
          resolution: [
            'Перевірте `show device-sensor cache interface <if>` щодо наявності TLV DHCP/LLDP та активність `aaa accounting network default start-stop group ISE_PROD_GRP`.',
            'У Live Logs ISE переконайтеся, що пакети RADIUS Accounting-Interim містять сенсорні атрибути `cisco-avpair`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ввімкнення `CoA-Port-Bounce` може спричинити аварійну зупинку на промисловому заводі чи в лікарні?',
          a: '`CoA-Port-Bounce` вимикає фізичну несучу Ethernet на 1–2 секунди. Офісний ноутбук безболісно переживає 2-секундний перехід і оновлює DHCP, тоді як промислові ПЛК (PLC), реле безпеки та медичні монітори миттєво розривають детерміновані цикли TCP/UDP і спрацьовують аварійні зупинки обладнання (watchdog faults). Для OT та медицини слід застосовувати єдиний VLAN із SGT/dACL (`No CoA` або лише `CoA-Reauth`).',
          difficulty: 'Principal'
        },
        {
          q: 'Як запобігти тому, щоб зловмисник відключив авторизовану MAB-камеру й підмінив її MAC-адресу для входу в корпоративну мережу?',
          a: 'Обмежте порт режимом `host-mode single-host`, застосуйте жорсткий dACL або TrustSec SGACL, який дозволяє виключно трафік камери до конкретного сервера NVR (блокуючи решту RFC 1918), увімкніть `Device Sensor` + виявлення аномалій у ISE (розбіжність `MAC + DHCP/LLDP` викликає ANC-карантин) і ввімкніть `IPSG` + `DAI`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Catalyst Device Sensor, профілювання безголового клієнта та порівняння CoA',
        objectives: [
          'Зібрати TLV DHCP Option 55 і LLDP через `show device-sensor cache` без SPAN.',
          'Спостерігати різницю між `CoA-Reauth` і `CoA-Port-Bounce` на тестовому MAB-пристрої.'
        ],
        steps: [
          'Увімкніть фільтри `device-sensor` для DHCP та LLDP і `aaa accounting update newinfo` на порту Catalyst 9300.',
          'Підключіть тестовий пристрій через MAB; перевірте `show device-sensor cache interface ...` та появу атрибутів виробника в ISE Context Visibility.',
          'Запустіть спершу `CoA-Reauth` (переконайтеся, що лінк лишився піднятим, а dACL оновився в `show ip access-lists dynamic`), а потім `CoA-Port-Bounce` для підтвердження перепідключення й оновлення DHCP.'
        ]
      }
    },
    {
      title: 'Cisco ISE CoA Port Bounce vs Reauth, profilowanie sondami DHCP/RADIUS/SNMP i utwardzanie przemysłowego IoT MAB',
      designBrief: 'Wyeliminuj zawieszenia DHCP urządzeń headless IoT oraz ataki MAC spoofing poprzez wybór `CoA Port-Bounce` vs przejścia dACL/SGT w jednym VLAN, łączenie Device Sensor (`cdp`/`lldp`/`dhcp`) z RADIUS oraz utwardzenie portów MAB.',
      overview: 'Urządzenia bez interfejsu użytkownika — kamery IP, monitory medyczne, czytniki kart i przemysłowe sterowniki PLC — nie obsługują suplikanta 802.1X i polegają na MAC Authentication Bypass (MAB) połączonym z profilowaniem Cisco ISE. Jednak naiwny MAB jest podatny na prosty MAC spoofing, a zmiana VLAN-u po profilowaniu przez `CoA-Reauth` zostawia urządzenie ze starą dzierżawą IP aż do restartu. Architekci muszą opanować Device Sensor vs zewnętrzne sondy DHCP/SNMP, wybór `CoA-Port-Bounce` vs `CoA-Reauth` (lub architekturę jednego VLAN-u z dACL/SGT) i zabezpieczenia MAB.',
      keyConcepts: [
        {
          term: 'CoA-Reauthenticate vs CoA-Port-Bounce (RFC 5176)',
          detail: '`CoA-Reauth` (`subscriber:command=reauthenticate`) aktualizuje dACL, SGT lub VLAN portu bez zrywania nośnej fizycznej — szybko i bez przerw, ALE urządzenie IoT nie wykrywa zmiany VLAN-u i zachowuje stary adres IP! `CoA-Port-Bounce` (`bounce-host-port`) wyłącza link na ~1–2s, wymuszając natychmiastowe zapytanie DHCP Discover.'
        },
        {
          term: 'Architektura Zero-Bounce: jeden VLAN + dACL/SGT',
          detail: 'Przypisanie wszystkich punktów końcowych do jednego zunifikowanego VLAN-u dostępowego i różnicowanie uprawnień wyłącznie przez listy dACL lub tagi TrustSec SGT całkowicie eliminuje potrzebę `CoA-Port-Bounce` — znosząc przestoje odnowienia DHCP oraz rozłączenia kamer czy telefonów.'
        },
        {
          term: 'Catalyst Device Sensor (`RADIUS` Accounting) vs sondy Helper',
          detail: 'Zamiast SPAN czy przekazywania surowego ruchu przez `ip helper-address` do każdego PSN, Catalyst 9000 Device Sensor (`device-sensor accounting`) wyciąga pola TLV CDP, LLDP, DHCP Option 55/60 i HTTP User-Agent prosto do pakietów RADIUS Accounting wysyłanych do PSN ISE — ograniczając zbędny ruch sieciowy.'
        },
        {
          term: 'Utwardzanie przemysłowego IoT MAB (ochrona przed MAC Spoofing)',
          detail: 'Ponieważ MAB weryfikuje tylko jawny MAC, zabezpieczaj porty MAB poprzez: (1) `host-mode single-host` lub `multi-auth`, (2) `port-security` lub grupy `Profile-Locked` w ISE, (3) restrykcyjny dACL/SGACL zezwalający kamerze/PLC wyłącznie na komunikację z serwerem NVR/SCADA oraz (4) `IPSG` + `DAI`.'
        }
      ],
      architectureDetails: [
        'Certainty Factor w profilowaniu i zapobieganie burzom `CoA`: ISE sumuje wagi dopasowanych reguł (`Certainty Factor`, np. MAC OUI = +10, DHCP Option 55 = +20, CDP/LLDP `System Description` = +30). Unikaj niskich progów (`CF >= 10` oparte wyłącznie na MAC OUI!), które błędnie klasyfikują laptopy lub ulegają podrobieniu OUI; wymagaj korelacji wielu atrybutów (`OUI + DHCP Option 55/60 + LLDP`) przed wysłaniem `CoA`.',
        'Zakres działania CoA w ISE (`Global` vs `Authorization Profile`): w ISE (`Work Centers > Profiler > Settings`) globalny Profiling CoA można ustawić na `Reauth`, `Port Bounce` lub `No CoA`. Najlepszą praktyką jest `Reauth` przy zmianach dACL/SGT i używanie `Port Bounce` WYŁĄCZNIE wtedy, gdy profilowanie przenosi punkt końcowy z VLAN-u kwarantanny do produkcyjnego IoT VLAN.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie włączaj globalnie `CoA-Port-Bounce` na portach obsługujących przemysłowe sterowniki PLC, przekaźniki bezpieczeństwa czy aktywne pompy medyczne — 2-sekundowe zerwanie linku po opóźnionej klasyfikacji DHCP/SNMP wyzwoli alarmy watchdog PLC lub przerwie transmisję kliniczną! Przed wdrożeniem dACL upewnij się, że działa `device-tracking policy` (`security-level glean`), inaczej przełącznik może zablokować ruch przed poznaniem adresu IP urządzenia.',
        'Deterministyczny rollback: przed zmianą wyeksportuj konfigurację `device-sensor`, `policy-map type control subscriber` oraz profili autoryzacji ISE. Aby natychmiast zatrzymać niezamierzone restarty portów bez wyłączania uwierzytelniania, zmień `Profiler CoA Type` w ISE (`Administration > System > Settings > Profiling`) na `No CoA` lub `Reauth`, a w razie potrzeby tymczasowo poluzuj blokujący IoT dACL w Policy Sets.'
      ],
      cliTitles: [
        'Telemetria profilowania Device Sensor i utwardzony port IoT MAB na Catalyst 9300',
        'Diagnostyka Device Sensor, Profiling CoA, dACL i sesji MAB'
      ],
      expected: 'Simulated evidence (offline lab model): `show device-sensor cache` prezentuje pola TLV `LLDP` `system-description` i `DHCP` `parameter-request-list` przesłane do ISE w RADIUS Accounting; `show access-session` wskazuje `Method: mab`, `Status: Authz Success` z `ACS ACL` ograniczającym ruch wyłącznie do NVR `10.50.10.20:554/443`, a `show aaa dynamic-author statistics` notuje `CoA-ACK` bez `NAK`.',
      comparisonTable: {
        title: 'Porównanie akcji CoA i metod zbierania atrybutów profilowania w ISE',
        headers: ['Mechanizm', 'Wpływ na łącze fizyczne', 'Odnowienie IP przez hosta', 'Najlepsze zastosowanie w przedsiębiorstwie'],
        rows: [
          ['`CoA-Reauthenticate`', 'Brak zerwania linku (0 ms)', 'Nie wymusza odnowienia DHCP', 'Zmiany dACL lub TrustSec SGT w obrębie tego samego VLAN'],
          ['`CoA-Port-Bounce`', 'Zerwanie linku na ~1–2 sekundy', 'Wymusza natychmiastowe DHCP Discover', 'Przejścia między różnymi VLAN przy profilowaniu (poza OT)'],
          ['`CoA-Terminate`', 'Zrywa sesję (`restart`)', 'Resetuje maszynę stanów auth', 'Kwarantanna ANC / odcięcie skompromitowanego punktu'],
          ['Catalyst Device Sensor', 'Pasywne przesłanie TLV w RADIUS', 'Nd. (wyłącznie telemetria)', 'Eliminuje nadmiarowe `ip helper-address` oraz sondy SPAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowa kamera IP przechodzi z nieznanego VLAN 999 do Camera VLAN 120 w Live Logs ISE, lecz jest nieosiągalna i trzyma stary IP 10.99.x.x',
          causes: [
            'ISE wysłało `CoA-Reauth` zamiast `CoA-Port-Bounce` podczas zmiany VLAN portu, więc kamera nie wykryła utraty połączenia i nie odnowiła dzierżawy DHCP w VLAN 120.'
          ],
          resolution: [
            'Zmień CoA profilowania (`Administration > System > Settings > Profiling`) na `Port Bounce` dla przejść między VLAN-ami ALBO utrzymuj jeden zunifikowany VLAN dostępowy z izolacją przez dACL/SGT.'
          ]
        },
        {
          symptom: 'Urządzenie IoT MAB pozostaje w profilu `Unknown` w ISE Context Visibility mimo uzyskania adresu z DHCP',
          causes: [
            'Nie skonfigurowano ani `device-sensor` RADIUS accounting, ani `ip helper-address <PSN_IP>` do dostarczania DHCP Option 55/60 do węzłów PSN.',
            'Lub brakuje poleceń `device-sensor accounting` / `aaa accounting update newinfo` na przełączniku Catalyst.'
          ],
          resolution: [
            'Zweryfikuj, czy `show device-sensor cache interface <if>` zawiera pola TLV DHCP/LLDP oraz czy działa `aaa accounting network default start-stop group ISE_PROD_GRP`.',
            'Sprawdź w Live Logs ISE, czy pakiety RADIUS Accounting-Interim niosą atrybuty `cisco-avpair` z Device Sensora.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie `CoA-Port-Bounce` może wywołać awarię linii produkcyjnej lub aparatury medycznej w szpitalu?',
          a: '`CoA-Port-Bounce` zrywa nośną Ethernet na 1–2 sekundy. Biurowy laptop bez problemu przetrwa 2-sekundową przerwę i odnowi DHCP, natomiast przemysłowe sterowniki PLC, przekaźniki bezpieczeństwa i telemetria medyczna natychmiast zrywają deterministyczne pętle sterowania TCP/UDP oraz wyzwalają alarmy watchdog. Sieci OT i medyczne powinny używać jednego VLAN-u ze statyczną lub dynamiczną polityką SGT/dACL (`No CoA` lub tylko `CoA-Reauth`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak powstrzymać napastnika przed odłączeniem autoryzowanej kamery IP MAB i podszyciem się pod jej adres MAC w celu uzyskania pełnego dostępu do sieci?',
          a: 'Skonfiguruj na porcie `host-mode single-host`, nałóż ścisły dACL lub TrustSec SGACL zezwalający wyłącznie na ruch kamery do serwera NVR (blokując dostęp boczny RFC 1918), włącz `Device Sensor` i detekcję anomalii w ISE (niezgodność `MAC + DHCP/LLDP` wyzwala kwarantannę ANC) oraz aktywuj `IPSG` + `DAI`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja Device Sensor, profilowanie urządzenia headless i porównanie CoA',
        objectives: [
          'Przechwycić atrybuty DHCP Option 55 i LLDP w `show device-sensor cache` bez użycia SPAN.',
          'Zaobserwować działanie `CoA-Reauth` vs `CoA-Port-Bounce` na symulowanym porcie MAB.'
        ],
        steps: [
          'Włącz listy filtrów `device-sensor` dla DHCP i LLDP oraz `aaa accounting update newinfo` na porcie Catalyst 9300.',
          'Podłącz punkt testowy przez MAB; sprawdź `show device-sensor cache interface ...` i potwierdź rozpoznanie producenta/OS w ISE Context Visibility.',
          'Wywołaj najpierw `CoA-Reauth` (zweryfikuj brak zerwania linku i aktualizację dACL w `show ip access-lists dynamic`), a następnie `CoA-Port-Bounce`, aby potwierdzić reset linku i odnowienie DHCP.'
        ]
      }
    }
  );

  // =========================================================================
  // CISCO 8: cisco-sdwan-tloc-omp-bfdfailover
  // =========================================================================
  regTopic(
    'cisco',
    'cisco-sdwan-tloc-omp-bfdfailover',
    {
      title: 'Catalyst SD-WAN: OMP Graceful Restart, TLOC Color Extensions, масштабування тунелів IPsec і відмовостійкість App-Aware BFD',
      designBrief: 'Зберігайте передачу даних на філіях SD-WAN під час повної ізоляції від контролерів за допомогою обмежених таймерів OMP Graceful Restart, проєктуйте TLOC Extensions на двороутерних вузлах без петель і обмежуйте масштаб тунелів IPsec/BFD.',
      overview: 'Масштабні розгортання Cisco Catalyst SD-WAN найчастіше страждають від трьох передбачуваних збоїв: неправильно налаштованих таймерів OMP Graceful Restart, що обнуляють живі маршрути під час тривалої недоступності контролерів, петель або обрізання MTU у TLOC Extension на HA-філіях із двома маршрутизаторами, а також вичерпання лімітів BFD/IPsec при повнозв’язній топології `O(N^2)` на Catalyst 8200/8300. Старші WAN-архітектори мають вміти коректно налаштовувати OMP Graceful Restart, будувати TLOC Extensions, обмежувати оверлей через Centralized Control Policies та розділяти таймери BFD blackout і AAR brownout.',
      keyConcepts: [
        {
          term: 'Механіка OMP Graceful Restart і ризики таймерів',
          detail: 'Коли WAN Edge втрачає DTLS/TLS тунелі до всіх контролерів, OMP Graceful Restart утримує кешовані vRoutes, TLOC та симетричні ключі IPsec у площині пересилання протягом `graceful-restart-timer` (за замовчуванням 43 200с = 12 годин; макс. 604 800с = 7 діб). УВАГА: зміна налаштувань `omp graceful-restart` скидає живі OMP-сесії!'
        },
        {
          term: 'TLOC Extension у HA-філіях із двома маршрутизаторами',
          detail: 'Дозволяє Edge-1 (фізично підключеному лише до MPLS) та Edge-2 (підключеному лише до Internet) позичати WAN-транспорт одне одного через локальний крос-лінк (`tloc-extension` у `VPN 0`). Edge-1 піднімає IPsec-тунель із кольором `biz-internet` через підмережу TLOC-Extension і шлюз Edge-2 — забезпечуючи обом маршрутизаторам активну двомтранспортну стійкість.'
        },
        {
          term: 'Масштаб тунелів IPsec і топології Hub-Spoke / Regional Mesh',
          detail: 'Кожна філія з `T` TLOC-ами у повнозв’язній сітці з `N` філіями утворює `N * T^2` BFD-сесій і IPsec SA. При 500+ сайтах із 2 TLOC кожен вузол має 2000+ BFD-сесій, що перевищує ліміти PPS на C8200/C8300. Centralized Control Policies (`tloc-list` фільтрація) скорочують кількість тунелів на 90%.'
        },
        {
          term: 'Таймери BFD Blackout проти App-Aware Routing (AAR) Brownout',
          detail: 'BFD liveness (`hello-interval * multiplier`, наприклад `1000ms * 7` на Internet, `500ms * 3` на MPLS) реагує на повне падіння каналу. AAR (`app-route poll-interval * multiplier`, за замовчуванням 10хв * 6 = 60 хв!) відстежує SLA (втрати/затримка/джиттер). Налаштуйте AAR на `60000ms * 3` (3 хв) для збалансованого перемикання голосу/ERP без флапів на broadband.'
        }
      ],
      architectureDetails: [
        'Правила маршрутизації та NAT для TLOC Extension: лінк TLOC Extension між Edge-1 і Edge-2 належить `VPN 0`, НЕ повинен переносити трафік керування без потреби та вимагає маршруту за замовчуванням на Edge-1 до IP TLOC-Extension Edge-2 (а на WAN-шлюзі/NAT-маршрутизаторі Edge-2 — зворотного маршруту до `/30` підмережі TLOC-Extension, або NAT для трафіку, що надходить із цього інтерфейсу!).',
        'Обрізання MTU у TLOC Extension + GRE/IPsec: перевіряйте MTU вздовж крос-лінку TLOC Extension (`ip mtu 1500` або jumbo) та вмикайте `ip tcp adjust-mss 1360` на сервісних SVI, щоб інкапсуляція ESP + NAT-T не фрагментувалася на broadband-каналах.',
        'Передумови та попередження про операційний ризик: ніколи не перемикайте `omp graceful-restart` і не змінюйте `graceful-restart-timer` на робочих WAN Edge у бізнес-години — зміна цих параметрів розриває сесію OMP і короткочасно скидає всі оверлейні маршрути! Так само зниження BFD `hello-interval` нижче `300 ms` на нестабільних LTE/broadband лінках викликає безперервні хибні падіння тунелів і лавинне переобчислення на хабах.',
        'Детермінований відкат: збережіть поточну ревізію Feature Profile / Device Template у Catalyst SD-WAN Manager перед оновленням BFD, OMP або Control Policy. Якщо нова Centralized Control Policy відфільтрувала зайві TLOC або налаштування BFD викликають флапи, миттєво відкотіться до попередньої версії Configuration Group / Device Template у SD-WAN Manager (або вимкніть `apply-policy` на контролері) та перевірте `show sdwan bfd sessions` / `show sdwan omp routes`.'
      ],
      cliTitles: [
        'Перегляд конфігурації OMP GR, TLOC Extension і BFD/AAR на Catalyst 8300/8000V SD-WAN (cEdge)',
        'Діагностика OMP Graceful Restart, TLOC Extension, масштабу BFD і тунелів IPsec'
      ],
      expected: 'Simulated evidence (offline lab model): `show sdwan omp summary` підтверджує `graceful-restart: enabled`, `timer: 43200s`; `show sdwan omp tlocs` показує активні (`up`) локальний `mpls` і розширений `biz-internet` TLOC; `show sdwan bfd summary` утримує кількість сесій у межах платформи (`< 1000`), а `app-route` переводить Voice-трафік за 180с після ін’єкції 3% втрат.',
      comparisonTable: {
        title: 'Порівняння засобів масштабування та відмовостійкості Catalyst SD-WAN',
        headers: ['Механізм керування', 'Перевага для масштабу/доступності', 'Вплив на затримку/збіжність', 'Основний проєктний ризик'],
        rows: [
          ['OMP Graceful Restart (`43200s`)', 'Площина даних утримує кешовані маршрути при ізоляції контролерів', 'Зберігає чинні шляхи до `43200s` (НЕ захищає від падіння WAN/вузла; нові політики/ключі на паузі)', 'Зміна GR перезапускає OMP; застарілі маршрути тримаються до тайм-ауту'],
          ['TLOC Extension (Dual-Router)', 'Active-active MPLS+INET на обох Edge', 'Нуль ізоляції при одиничному WAN-лінкові', 'Відсутній зворотний маршрут/NAT у сусіда ламає розширений тунель'],
          ['Hub-Spoke Control Policy', 'Зменшує кількість BFD/IPsec тунелів на >85%', 'Додає транзит через Hub для spoke-spoke', 'Помилковий `tloc-list` блокує регіональні зв’язки'],
          ['Розділені таймери BFD та AAR', 'Швидкий blackout (`~1.5–7с`) + стабільний brownout (`~3хв`)', 'Запобігає перестрибуванню TCP на broadband', 'BFD <300мс на LTE породжує хронічні хибні флапи']
        ]
      },
      troubleshooting: [
        {
          symptom: 'На Edge-1 розширені через TLOC-Extension сесії BFD `biz-internet` зависли в `down`, хоча власний `biz-internet` на Edge-2 у стані `up`',
          causes: [
            'WAN-маршрутизатор або модем за Edge-2 не має зворотного маршруту до `/30` підмережі TLOC-Extension (або Edge-2 не виконує NAT для трафіку з інтерфейсу TLOC-Extension).'
          ],
          resolution: [
            'Перевірте `show ip route` у `VPN 0` на Edge-1 і Edge-2 та виконайте `ping 8.8.8.8 source GigabitEthernet0/0/1` (VPN 0) з Edge-1.',
            'Підтвердьте ввімкнений `nat` на WAN-інтерфейсі Edge-2 для TLOC-Extension трафіку або налаштуйте зворотні статичні маршрути на шлюзі провайдера.'
          ]
        },
        {
          symptom: 'Філіальний Catalyst 8200 зазнає високого навантаження QFP CPU та випадкових обривів BFD після підключення 400 нових віддалених філій',
          causes: [
            'Повнозв’язне поширення OMP TLOC за замовчуванням перевищило максимальний ліміт IPsec/BFD-тунелів молодшого маршрутизатора (`show sdwan bfd summary`), скидаючи пакети BFD.'
          ],
          resolution: [
            'Застосуйте Centralized Control Policy на SD-WAN Controller для обмеження spoke-to-spoke оголошень TLOC (спрямуйте spoke-spoke через регіональні хаби) та задайте `restrict` для несумісних кольорів (`mpls` <-> `biz-internet`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається на філіальному WAN Edge, якщо ВСІ контролери Catalyst SD-WAN (vSmart) стають недоступними на 4 години за стандартного таймера OMP Graceful Restart (12 годин)?',
          a: 'Усі активні тунелі IPsec у площині даних, перевірки BFD/AAR і кешовані маршрути OMP vRoutes/TLOC продовжують працювати абсолютно безперервно до 12 годин (`43 200с`). Водночас жодні НОВІ політики, ротації ключів чи нові префікси не зможуть бути вивчені, доки принаймні один контролер не повернеться на зв’язок до завершення таймера.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому повнозв’язний SD-WAN на 800 філіях із двома транспортами тихо виводить із ладу молодші маршрутизатори C8200 і як це виправити?',
          a: 'Два транспорти на сайті створюють до `4 * 800 = 3200` BFD/IPsec-сесій на кожну філію — значно більше апаратного ліміту BFD/SA молодших моделей, викликаючи вичерпання QFP CPU і тайм-аути BFD. Рішення — Centralized Control Policy, яка об’єднує філії в регіональні хаби (або Hub-and-Spoke) і застосовує `restrict` між різнорідними кольорами TLOC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка OMP Graceful Restart і TLOC Extension',
        objectives: [
          'Довести, що пересилання даних між філіями переживає повну ізоляцію контролерів за OMP Graceful Restart.',
          'Перевірити маршрутизацію та NAT через TLOC Extension у `VPN 0` на двороутерному сайті.'
        ],
        steps: [
          'Переконайтеся через `show sdwan omp summary`, що `graceful-restart` активний (`43200s`), і підтвердьте обмін трафіком між Branch-1 і Hub.',
          'Заблокуйте порти DTLS/TLS до контролерів; переконайтеся, що `show sdwan control connections` переходить у `connect`, тоді як BFD і пінг даних лишаються `up` за кешованими OMP-маршрутами.',
          'На двороутерному сайті перевірте `show sdwan omp tlocs` і протестуйте досяжність через підмережу TLOC-Extension.'
        ]
      }
    },
    {
      title: 'Catalyst SD-WAN: OMP Graceful Restart, TLOC Color Extensions, skalowanie tuneli IPsec i failover App-Aware BFD',
      designBrief: 'Utrzymaj przekazywanie ruchu w oddziałach SD-WAN podczas pełnej izolacji od kontrolerów dzięki ograniczonym timerom OMP Graceful Restart, projektuj TLOC Extensions na parach routerów bez pętli oraz ograniczaj skalę tuneli IPsec/BFD.',
      overview: 'Duże wdrożenia Cisco Catalyst SD-WAN zawodzą najczęściej z trzech przewidywalnych powodów: źle dobranych timerów OMP Graceful Restart czyszczących trasy podczas długiej niedostępności kontrolerów, pętli lub przycinania MTU w TLOC Extension w oddziałach HA z dwoma routerami oraz przekroczenia limitów BFD/IPsec w pełnej siatce `O(N^2)` na Catalyst 8200/8300. Starsi architekci WAN muszą precyzyjnie konfigurować OMP Graceful Restart, TLOC Extensions, polityki kontroli topologii oraz rozdzielać timery BFD blackout od AAR brownout.',
      keyConcepts: [
        {
          term: 'Mechanika OMP Graceful Restart i pułapki timerów',
          detail: 'Gdy WAN Edge traci tunele DTLS/TLS do wszystkich kontrolerów, OMP Graceful Restart zachowuje buforowane trasy vRoutes, TLOC oraz klucze IPsec w płaszczyźnie danych przez `graceful-restart-timer` (domyślnie 43 200s = 12 godzin; maks. 604 800s = 7 dni). UWAGA: zmiana konfiguracji `omp graceful-restart` resetuje aktywne sesje OMP!'
        },
        {
          term: 'TLOC Extension w oddziałach HA z dwoma routerami',
          detail: 'Pozwala Edge-1 (podłączonemu fizycznie tylko do MPLS) oraz Edge-2 (podłączonemu tylko do Internetu) pożyczać transport WAN przez lokalne łącze krzyżowe (`tloc-extension` w `VPN 0`). Edge-1 buduje tunel IPsec o kolorze `biz-internet` przez podsieć TLOC-Extension i bramę Edge-2 — dając obu routerom pełną odporność active-active.'
        },
        {
          term: 'Skalowanie tuneli IPsec i topologie Hub-Spoke / Regional Mesh',
          detail: 'Każdy oddział z `T` TLOC-ami w pełnej siatce z `N` oddziałami tworzy `N * T^2` sesji BFD i IPsec SA. Przy 500+ lokalizacjach z 2 TLOC daje to ponad 2000 sesji BFD na oddział, przekraczając budżet PPS platform C8200/C8300. Polityki Centralized Control (`tloc-list`) redukują liczbę tuneli o ponad 90%.'
        },
        {
          term: 'Timery BFD Blackout vs App-Aware Routing (AAR) Brownout',
          detail: 'Żywotność BFD (`hello-interval * multiplier`, np. `1000ms * 7` na Internecie, `500ms * 3` na MPLS) wykrywa całkowite zerwanie łącza. AAR (`app-route poll-interval * multiplier`, domyślnie 10 min * 6 = 60 min!) monitoruje SLA (straty/opóźnienie/jitter). Ustaw AAR na `60000ms * 3` (3 min) dla sprawnego przełączania głosu/ERP bez oscylacji na łączach szerokopasmowych.'
        }
      ],
      architectureDetails: [
        'Zasady routingu i NAT dla TLOC Extension: łącze TLOC Extension między Edge-1 a Edge-2 leży w `VPN 0`, NIE powinno przenosić ruchu sterującego bez potrzeby oraz wymaga trasy domyślnej na Edge-1 kierującej na IP TLOC-Extension Edge-2 (oraz trasy powrotnej na routerze WAN/NAT Edge-2 do podsieci `/30` TLOC-Extension albo NAT dla ruchu przychodzącego z tego interfejsu!).',
        'Przycinanie MTU na TLOC Extension + GRE/IPsec: weryfikuj MTU łącza krzyżowego TLOC Extension (`ip mtu 1500` lub jumbo) i włączaj `ip tcp adjust-mss 1360` na interfejsach serwisowych SVI, aby narzut ESP + NAT-T nie ulegał fragmentacji na łączach szerokopasmowych.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przełączaj `omp graceful-restart` ani nie zmieniaj `graceful-restart-timer` na produkcyjnych routerach WAN w godzinach pracy — zmiana parametrów OMP GR zrywa całą sesję OMP i chwilowo wycofuje trasy nakładkowe! Również obniżanie BFD `hello-interval` poniżej `300 ms` na niestabilnych łączach LTE/broadband wywołuje ciągłe fałszywe flappy tuneli i lawiny przeliczeń na hubach.',
        'Deterministyczny rollback: przed wdrożeniem zmian BFD, OMP lub Control Policy zapisz rewizję Feature Profile / Device Template w Catalyst SD-WAN Manager. Jeśli nowa Centralized Control Policy wytnie za dużo TLOC-ów lub strojenie BFD wywoła flappowanie, natychmiast przywróć poprzednią wersję Configuration Group / Device Template w SD-WAN Manager (lub odłącz `apply-policy` na kontrolerze) i sprawdź stabilność w `show sdwan bfd sessions` / `show sdwan omp routes`.'
      ],
      cliTitles: [
        'Konfiguracja OMP GR, TLOC Extension i BFD/AAR na Catalyst 8300/8000V SD-WAN (cEdge)',
        'Diagnostyka OMP Graceful Restart, TLOC Extension, skali BFD i tuneli IPsec'
      ],
      expected: 'Simulated evidence (offline lab model): `show sdwan omp summary` potwierdza `graceful-restart: enabled`, `timer: 43200s`; `show sdwan omp tlocs` wykazuje oba TLOC (`mpls` i rozszerzony `biz-internet`) w stanie `up`; `show sdwan bfd summary` mieści liczbę tuneli w limicie sprzętu (`< 1000`), a `app-route` przełącza ruch głosowy w 180s po wstrzyknięciu 3% strat.',
      comparisonTable: {
        title: 'Porównanie mechanizmów skali i odporności Catalyst SD-WAN',
        headers: ['Mechanizm sterujący', 'Korzyść dla skali / dostępności', 'Wpływ na opóźnienia / konwergencję', 'Główne ryzyko projektowe'],
        rows: [
          ['OMP Graceful Restart (`43200s`)', 'Płaszczyzna danych utrzymuje trasy z cache przy izolacji kontrolerów', 'Zachowuje bieżące ścieżki do `43200s` (NIE chroni przed awarią WAN/węzła; nowe polityki/klucze wstrzymane)', 'Zmiana GR resetuje OMP; stare trasy utrzymywane do timeoutu'],
          ['TLOC Extension (Dual-Router)', 'Active-active MPLS+INET na obu Edge', 'Brak izolacji przy pojedynczym łączu WAN', 'Brak trasy powrotnej/NAT u partnera psuje rozszerzony tunel'],
          ['Hub-Spoke Control Policy', 'Redukuje liczbę tuneli BFD/IPsec o >85%', 'Dodaje skok przez Hub w ruchu spoke-spoke', 'Błędna `tloc-list` odcina komunikację regionalną'],
          ['Rozdzielone timery BFD i AAR', 'Szybki blackout (`~1.5–7s`) + stabilny brownout (`~3m`)', 'Zapobiega oscylacji TCP na broadbandzie', 'BFD <300ms na LTE powoduje chroniczne fałszywe flappy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Na Edge-1 sesje BFD rozszerzonego TLOC `biz-internet` wiszą w stanie `down`, podczas gdy natywny `biz-internet` na Edge-2 jest `up`',
          causes: [
            'Router brzegowy WAN lub modem za Edge-2 nie ma trasy powrotnej do podsieci `/30` TLOC-Extension (albo Edge-2 nie wykonuje NAT dla ruchu napływającego z interfejsu TLOC-Extension).'
          ],
          resolution: [
            'Sprawdź `show ip route` w `VPN 0` na Edge-1 i Edge-2 oraz wykonaj `ping 8.8.8.8 source GigabitEthernet0/0/1` (VPN 0) z poziomu Edge-1.',
            'Potwierdź włączenie `nat` na interfejsie WAN Edge-2 dla ruchu z TLOC-Extension albo dodaj statyczną trasę powrotną na bramie operatora.'
          ]
        },
        {
          symptom: 'Oddziałowy Catalyst 8200 wykazuje wysokie obciążenie QFP CPU i losowe rozłączenia tuneli BFD po dodaniu 400 nowych oddziałów',
          causes: [
            'Domyślna pełna siatka dystrybucji OMP TLOC przekroczyła maksymalną skalę tuneli IPsec/BFD mniejszego routera (`show sdwan bfd summary`), powodując odrzucanie pakietów echo BFD.'
          ],
          resolution: [
            'Wdróż Centralized Control Policy na kontrolerze SD-WAN, aby ograniczyć rozgłaszanie TLOC spoke-to-spoke (kierując ruch między oddziałami przez regionalne huby) i ustaw `restrict` dla niekompatybilnych kolorów (`mpls` <-> `biz-internet`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się w oddziałowym routerze WAN Edge, gdy WSZYSTKIE kontrolery Catalyst SD-WAN (vSmart) staną się niedostępne na 4 godziny przy domyślnym 12-godzinnym timerze OMP Graceful Restart?',
          a: 'Wszystkie aktywne tunele IPsec w płaszczyźnie danych, sondowanie BFD/AAR i buforowane trasy OMP vRoutes/TLOC działają całkowicie nieprzerwanie aż do 12 godzin (`43 200s`). Nie można jednak w tym czasie pobrać NOWYCH polityk, rotacji kluczy ani nowo dodanych prefiksów aż do powrotu co najmniej jednego kontrolera przed wygaśnięciem timera.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego pełna siatka SD-WAN w 800 oddziałach z dwoma transportami po cichu przeciąża małe routery C8200 i jak temu zaradzić?',
          a: 'Dwa transporty na lokalizację generują do `4 * 800 = 3200` sesji BFD/IPsec na każdy oddział — znacznie powyżej limitu BFD/SA małych routerów, wywołując wysycenie QFP CPU i timeouty BFD. Rozwiązaniem jest Centralized Control Policy dzieląca oddziały na regionalne huby (lub Hub-and-Spoke) i stosująca `restrict` między różnymi kolorami TLOC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja ciągłości OMP Graceful Restart i TLOC Extension',
        objectives: [
          'Udowodnić, że przekazywanie ruchu między oddziałami przetrwa pełną izolację kontrolerów dzięki OMP Graceful Restart.',
          'Zweryfikować routing i NAT przez łącze TLOC Extension w `VPN 0` dla pary routerów.'
        ],
        steps: [
          'Sprawdź przez `show sdwan omp summary`, czy `graceful-restart` jest włączony (`43200s`), i potwierdź ruch między Branch-1 a Hubem.',
          'Zablokuj porty DTLS/TLS do kontrolerów; potwierdź w `show sdwan control connections` stan `connect`, podczas gdy BFD i ruch danych działają bez przerw na buforowanych trasach OMP.',
          'Na parze routerów sprawdź `show sdwan omp tlocs` i przetestuj osiągalność przez podsieć TLOC-Extension.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 9: svc-f5-ltm-fullproxy-snat
  // =========================================================================
  regTopic(
    'services',
    'svc-f5-ltm-fullproxy-snat',
    {
      title: 'Архітектура F5 BIG-IP LTM Full-Proxy TCP, вичерпання портів SNAT Automap проти SNAT Pool і мультиплексування OneConnect',
      designBrief: 'Усуньте асиметричні обриви зворотного трафіку та вичерпання ефемерних портів SNAT на F5 BIG-IP LTM завдяки багатоадресним SNAT Pool, безпечному налаштуванню масок OneConnect (`255.255.255.255` проти `0.0.0.0`) і передачі `X-Forwarded-For`.',
      overview: 'На відміну від маршрутизатора або прозорого L4 NAT, F5 BIG-IP LTM працює як справжній Full-Proxy: він термінує клієнтське TCP-з’єднання в TMM (Traffic Management Microkernel) та відкриває цілком незалежне серверне TCP-з’єднання до учасника пулу — з окремими MSS, вікнами, контролем перевантаження й таймерами простою на кожному плечі. Без SNAT (або маршрутизації, де BIG-IP є шлюзом за замовчуванням) сервери відповідають клієнту напряму в обхід BIG-IP, що спричиняє асиметричне скидання пакетів. Водночас стандартний `SNAT Automap` обмежує порти ~64 тис. на один floating Self-IP і швидко викликає `Inet port exhaustion` без масштабованих SNAT Pool і мультиплексування OneConnect.',
      keyConcepts: [
        {
          term: 'Архітектура Full-Proxy TCP (клієнтське та серверне плечі)',
          detail: 'BIG-IP підтримує окремі кінцеві автомати TCP для client-to-VIP і Self-IP-to-Member. Параметри клієнта (`wscale`, SACK, MSS) та мультиплексування HTTP/2 не проходять наскрізь наосліп — LTM буферизує, інспектує, застосовує iRules/профілі та транслює трафік за налаштуваннями серверного профілю.'
        },
        {
          term: 'SNAT Automap проти ємності багатоадресного SNAT Pool',
          detail: '`SNAT Automap` підміняє вихідну IP-адресу клієнта на вихідний floating Self-IP BIG-IP, даючи ~65 535 ефемерних портів на кортеж `(SNAT_IP, Pool_Member_IP, Port)` (безпечна межа ~55 тис. з урахуванням `TIME_WAIT`). Високонавантажені API чи вузькі пули впираються в `Inet port exhaustion`, якщо не перейти на багатоадресний `SNAT Pool` (N IP = `N * 64k` портів).'
        },
        {
          term: 'Мультиплексування серверного TCP через OneConnect',
          detail: 'Потребує профілю `http`. Замість відкриття й закриття нового серверного TCP-сокету на кожен HTTP-запит, OneConnect тримає пул вільних серверних з’єднань, дозволяючи багатьом клієнтським запитам перевикористовувати активні TCP-сесії — різко зменшуючи `TIME_WAIT` на бекенді й економлячи порти SNAT.'
        },
        {
          term: 'Пастка маски джерела OneConnect (`0.0.0.0` проти `255.255.255.255`)',
          detail: 'При ввімкненому SNAT і масці `0.0.0.0` БУДЬ-ЯКИЙ клієнт може повторно використати вільний серверний сокет іншого клієнта. Маска `255.255.255.255` (`/32`) дозволяє спільні сокети лише для запитів із тієї ж IP клієнта. НІКОЛИ не вмикайте OneConnect для протоколів зі станом TCP-сесії (NTLM/Kerberos), інакше Користувач Б успадкує автентифікований сокет Користувача А!'
        },
        {
          term: 'Видимість IP клієнта (`X-Forwarded-For` / Proxy Protocol)',
          detail: 'Оскільки SNAT замінює L3-адресу клієнта, увімкніть `insert-xforwarded-for` у профілі HTTP (або очистьте старий заголовок і вставте новий через iRule для захисту від підміни), щоб WAF, SIEM і журнали бекенду отримували справжній IP клієнта.'
        }
      ],
      architectureDetails: [
        'Коли SNAT не потрібен (Inline Routed / nPath): якщо сервери пулу використовують floating Self-IP BIG-IP на серверному VLAN як шлюз за замовчуванням, зворотний трафік природно повертається через BIG-IP — усуваючи SNAT і зберігаючи нативні L3 IP клієнтів. В одноплечих (one-arm) топологіях, де сервери маршрутизуються через ядро, SNAT (або DSR/nPath) є обов’язковим.',
        'Поведінка від’єднання OneConnect та персистенція: коли одне TCP-з’єднання клієнта надсилає послідовні HTTP-запити до різних пулів (`/api` -> Pool A, `/static` -> Pool B через LTM Policy або iRule), OneConnect дозволяє LTM від’єднати серверний потік після кожної HTTP-відповіді, спрямовуючи наступний запит того ж клієнтського сокету до Pool B без закріплення за Pool A.',
        'Передумови та попередження про операційний ризик: ніколи не підключайте профіль OneConnect до Virtual Server, що обслуговує NTLM, Negotiate/Kerberos або застарілі протоколи з автентифікацією рівня TCP-з’єднання — повторне використання серверного сокету змішує контексти безпеки між користувачами! Так само не довіряйте вхідному заголовку `X-Forwarded-For` з Інтернету без попереднього видалення та вставки реального `[IP::client_addr]` на BIG-IP.',
        'Детермінований відкат: створіть архів UCS або збережіть `tmsh list ltm virtual <vs> one-line` перед зміною профілів. Якщо нові IP-адреси SNAT Pool не мають маршруту повернення чи дозволу на міжмережевому екрані, або OneConnect ламає автентифікацію, виконайте `tmsh modify ltm virtual <vs> source-address-translation { type automap } profiles delete { oneconnect }` та `tmsh save sys config`.'
      ],
      cliTitles: [
        'Налаштування багатоадресного SNAT Pool, OneConnect та очищеного XFF на F5 BIG-IP LTM (`tmsh` + шлях GUI)',
        'Діагностика таблиці з’єднань LTM, вичерпання портів SNAT і перевикористання OneConnect'
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show ltm profile one-connect PROF_ONECONNECT_API` показує `Total Reuses: 42,810` проти `New Connects: 1,120` (97.4% повторного використання); `tmsh show ltm snatpool SNAT_POOL_API_PROD` демонструє рівномірний розподіл на `.201–.204` з нулем подій `port exhaustion` у `/var/log/ltm`.',
      comparisonTable: {
        title: 'Варіанти зворотного шляху та трансляції адрес на F5 BIG-IP LTM',
        headers: ['Режим', 'IP клієнта на сервері', 'Масштаб ефемерних портів', 'Архітектурна вимога'],
        rows: [
          ['Без SNAT (Inline Routed)', 'Оригінальний IP клієнта', 'Необмежений (без SNAT на BIG-IP)', 'Шлюз за замовчуванням серверів МАЄ вказувати на floating Self-IP'],
          ['`SNAT Automap`', 'Floating Self-IP BIG-IP', '~64 тис. портів на `(Self-IP, Member, Port)`', 'Працює в one-arm мережах; ризик вичерпання при високому навантаженні'],
          ['Багатоадресний `SNAT Pool`', 'IP пулу SNAT + `X-Forwarded-For`', '`N * 64 тис.` портів на member:port', 'Підмережа SNAT Pool має маршрутизуватися назад із бекенду'],
          ['`SNAT Pool` + `OneConnect`', 'IP пулу SNAT + `X-Forwarded-For`', 'Високе перевикористання; мінімум сокетів бекенду', 'Обов’язковий профіль HTTP; небезпечно для NTLM/TCP-автентифікації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Високонавантажений API Virtual Server періодично відкидає нові TLS/HTTP з’єднання у пікові години при CPU бекенду менше 40%',
          causes: [
            'Virtual Server використовує `SNAT Automap` (один floating Self-IP) до лише 2 учасників пулу на порту 8080, вичерпавши ліміт у ~64 тис. ефемерних портів (`Inet port exhaustion` у `/var/log/ltm`).',
            'Довгі тайм-аути простою TCP на бекенді або відсутність `OneConnect` перешкоджають швидкому звільненню сокетів.'
          ],
          resolution: [
            'Замініть `SNAT Automap` на 4–8 IP у `SNAT Pool` на вихідному VLAN та перевірте маршрутизацію/ARP для нових SNAT IP.',
            'Увімкніть `OneConnect` (для безстанових HTTP/REST сервісів) і відрегулюйте `idle-timeout` / `time-wait-recycle` у профілі TCP.'
          ]
        },
        {
          symptom: 'Після додавання OneConnect до корпоративного інтранет Virtual Server користувачі час від часу бачать сесію або ім’я іншого працівника',
          causes: [
            'Застосунок використовує з’єднально-орієнтовану автентифікацію Windows NTLM/Kerberos, прив’язану до TCP-сокету, а `OneConnect` повторно використав автентифікований серверний сокет Користувача А для Користувача Б.'
          ],
          resolution: [
            'Негайно видаліть `OneConnect` із Virtual Server (`tmsh modify ltm virtual ... profiles delete { oneconnect }`) АБО застосуйте профіль `NTLM` / `ONECONNECT::reuse disable` у iRule для автентифікованих потоків.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `SNAT Automap` здатен спричинити переривання з’єднань на позначці ~65 000 підключень, навіть якщо CPU та пам’ять BIG-IP майже вільні?',
          a: 'Один floating Self-IP у `SNAT Automap` має щонайбільше 65 535 вихідних TCP-портів до конкретної пари `(IP_сервера_пулу, сервісний_порт)`. Коли тисячі короткочасних транзакцій перебувають у `TIME_WAIT` або тримають keepalive до малого пулу (наприклад, 2 сервери на 8080), ефемерні порти повністю вичерпуються (`Inet port exhaustion`), блокуючи нові серверні `SYN`. Це вирішує багатоадресний `SNAT Pool` (множачи порти на N) та/або мультиплексування `OneConnect`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ввімкнення OneConnect ламає вебзастосунки з NTLM-автентифікацією, але прискорює безстанові REST API?',
          a: 'Безстанові REST API автентифікують кожен запит окремо через HTTP-заголовки `Authorization: Bearer` чи cookie, тому спільне використання пулу серверних TCP-сокетів безпечне та зменшує навантаження `TIME_WAIT`. Натомість NTLM прив’язує особу користувача до самого TCP-з’єднання (`401 -> обмін Type 1/2/3`); пулінг OneConnect пускає запити інших клієнтів по вже автентифікованому сокету, спричиняючи витік сесії.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Порівняння SNAT Automap і SNAT Pool + коефіцієнта перевикористання OneConnect',
        objectives: [
          'Продемонструвати скорочення кількості серверних TCP-з’єднань за допомогою `OneConnect` перед пулом HTTP-серверів.',
          'Перевірити вставку заголовка `X-Forwarded-For` і трансляцію через SNAT Pool.'
        ],
        steps: [
          'Створіть Virtual Server із `SNAT Automap` без `OneConnect`, надішліть 500 послідовних запитів curl із двох клієнтів і зафіксуйте кількість сокетів/TIME_WAIT на бекенді через `ss -tan`.',
          'Приєднайте `SNAT_POOL_API_PROD` і `PROF_ONECONNECT_API`, повторіть 500 запитів та перевірте `tmsh show ltm profile one-connect` (`Total Reuses` проти `New Connects`).',
          'Видаліть тестові об’єкти командами `tmsh delete ltm virtual`, далі `snatpool` і `profile`.'
        ]
      }
    },
    {
      title: 'Architektura F5 BIG-IP LTM Full-Proxy TCP, wyczerpanie SNAT Automap vs SNAT Pool i multipleksowanie OneConnect',
      designBrief: 'Wyeliminuj asymetryczne odrzucenia ruchu powrotnego oraz wyczerpanie portów efemerycznych SNAT na F5 BIG-IP LTM poprzez wieloadresowe SNAT Pool, bezpieczne maski OneConnect (`255.255.255.255` vs `0.0.0.0`) i przekazywanie `X-Forwarded-For`.',
      overview: 'W przeciwieństwie do zwykłego routera lub przezroczystego NAT L4, F5 BIG-IP LTM działa jako pełne proxy (Full-Proxy): zamyka połączenie TCP klienta w TMM (Traffic Management Microkernel) i otwiera zupełnie osobne połączenie TCP po stronie serwerowej do członka puli — z niezależnymi parametrami MSS, skalowaniem okna, kontrolą przeciążeń i timerami bezczynności. Bez SNAT (lub routingu inline, w którym BIG-IP jest bramą domyślną serwerów) odpowiedzi serwerów omijają BIG-IP i ulegają zrzutowi asymetrycznemu. Natomiast domyślny `SNAT Automap` ogranicza pulę do ~64 tys. portów na floating Self-IP i szybko powoduje `Inet port exhaustion` bez wieloadresowych SNAT Pool i multipleksowania OneConnect.',
      keyConcepts: [
        {
          term: 'Architektura Full-Proxy TCP (strona kliencka vs serwerowa)',
          detail: 'BIG-IP utrzymuje osobne maszyny stanów TCP dla klient-VIP oraz Self-IP-Member. Opcje TCP klienta (`wscale`, SACK, MSS) i multipleksowanie HTTP/2 nie przechodzą wprost — LTM buforuje, inspekcjonuje, wykonuje iRules/profile i tłumaczy ruch zgodnie z profilem serwerowym.'
        },
        {
          term: 'SNAT Automap vs pojemność wieloadresowego SNAT Pool',
          detail: '`SNAT Automap` tłumaczy źródłowe IP klienta na wyjściowy floating Self-IP urządzenia BIG-IP, dając ~65 535 portów efemerycznych na krotkę `(SNAT_IP, Pool_Member_IP, Port)` (bezpieczny limit ~55 tys. przy `TIME_WAIT`). Obciążone API lub małe pule osiągają `Inet port exhaustion`, jeśli nie zostaną rozszerzone do wieloadresowego `SNAT Pool` (`N * 64k` portów).'
        },
        {
          term: 'Multipleksowanie serwerowych połączeń TCP przez OneConnect',
          detail: 'Wymaga profilu `http`. Zamiast otwierać i zamykać nowy socket TCP po stronie serwera dla każdego żądania HTTP, OneConnect utrzymuje pulę bezczynnych gniazd serwerowych, pozwalając wielu żądaniom klientów współdzielić aktywne sesje TCP — ograniczając `TIME_WAIT` na serwerach i oszczędzając porty SNAT.'
        },
        {
          term: 'Pułapka maski źródłowej OneConnect (`0.0.0.0` vs `255.255.255.255`)',
          detail: 'Przy aktywnym SNAT i masce `0.0.0.0` KAŻDY klient może ponownie wykorzystać dowolny wolny socket serwerowy innego klienta. Maska `255.255.255.255` (`/32`) ogranicza współdzielenie wyłącznie do żądań z tego samego IP klienta. NIGDY nie stosuj OneConnect dla protokołów wiążących tożsamość z połączeniem TCP (NTLM/Kerberos), inaczej Użytkownik B przejmie uwierzytelniony socket Użytkownika A!'
        },
        {
          term: 'Widoczność IP klienta (`X-Forwarded-For` / Proxy Protocol)',
          detail: 'Ponieważ SNAT zastępuje źródłowy adres IP klienta w warstwie L3, włącz `insert-xforwarded-for` w profilu HTTP (albo usuń przychodzący nagłówek i wstaw właściwy przez iRule w celu ochrony przed spoofingiem), aby systemy WAF, SIEM i logi aplikacji widziały prawdziwy adres klienta.'
        }
      ],
      architectureDetails: [
        'Kiedy SNAT nie jest potrzebny (Inline Routed / nPath): jeśli serwery w puli wskazują floating Self-IP na VLAN-ie serwerowym jako swoją bramę domyślną, ruch powrotny naturalnie wraca przez BIG-IP — eliminując SNAT i zachowując oryginalne IP klientów w L3. W topologiach jednoramiennych (one-arm), gdzie serwery routują przez przełącznik rdzeniowy, SNAT (lub DSR/nPath) jest obowiązkowy.',
        'Odłączanie OneConnect (Detach) i persystencja: gdy jedno połączenie TCP klienta wysyła kolejne żądania HTTP trafiające do różnych pul (`/api` -> Pool A, `/static` -> Pool B przez LTM Policy lub iRule), OneConnect pozwala LTM odłączyć przepływ serwerowy po każdej odpowiedzi HTTP, kierując kolejne żądanie z tego samego gniazda klienta do Pool B bez przywiązania do Pool A.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie włączaj profilu OneConnect na Virtual Serverze obsługującym uwierzytelnianie NTLM, Negotiate/Kerberos lub starsze aplikacje wiążące sesję z gniazdem TCP — ponowne użycie połączenia serwerowego miesza konteksty bezpieczeństwa użytkowników! Ponadto nigdy nie ufaj surowym nagłówkom `X-Forwarded-For` z Internetu bez wcześniejszego usunięcia istniejących nagłówków i wstawienia `[IP::client_addr]` po stronie BIG-IP.',
        'Deterministyczny rollback: wykonaj archiwum UCS lub zrzut `tmsh list ltm virtual <vs> one-line` przed modyfikacją profili. Jeśli brak trasy powrotnej/reguły zapory dla nowych adresów SNAT Pool lub OneConnect psuje uwierzytelnianie, uruchom `tmsh modify ltm virtual <vs> source-address-translation { type automap } profiles delete { oneconnect }` oraz `tmsh save sys config`.'
      ],
      cliTitles: [
        'Konfiguracja wieloadresowego SNAT Pool, OneConnect i oczyszczonego XFF na F5 BIG-IP LTM (`tmsh` + ścieżka GUI)',
        'Weryfikacja tablicy połączeń LTM, wyczerpania portów SNAT i ponownego użycia OneConnect'
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show ltm profile one-connect PROF_ONECONNECT_API` raportuje `Total Reuses: 42,810` przy `New Connects: 1,120` (97.4% reużycia gniazd); `tmsh show ltm snatpool SNAT_POOL_API_PROD` pokazuje równomierne użycie `.201–.204` bez żadnych wpisów `port exhaustion` w `/var/log/ltm`.',
      comparisonTable: {
        title: 'Porównanie opcji ścieżki powrotnej i translacji adresu na F5 BIG-IP LTM',
        headers: ['Tryb', 'IP klienta widziany przez serwer', 'Skala portów efemerycznych', 'Wymóg architektoniczny'],
        rows: [
          ['Bez SNAT (Inline Routed)', 'Oryginalny IP klienta', 'Nieograniczona (brak SNAT na BIG-IP)', 'Brama domyślna serwerów MUSI wskazywać na floating Self-IP'],
          ['`SNAT Automap`', 'Floating Self-IP BIG-IP', '~64 tys. portów na `(Self-IP, Member, Port)`', 'Działa w sieciach one-arm; grozi wyczerpaniem przy dużej skali'],
          ['Wieloadresowy `SNAT Pool`', 'Adresy SNAT Pool + `X-Forwarded-For`', '`N * 64 tys.` portów na member:port', 'Podsieć SNAT Pool musi mieć trasę powrotną z backendu'],
          ['`SNAT Pool` + `OneConnect`', 'Adresy SNAT Pool + `X-Forwarded-For`', 'Wysokie reużycie; minimalizuje gniazda serwerowe', 'Wymagany profil HTTP; niebezpieczny dla NTLM/sesji TCP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Obciążony Virtual Server API okresowo zrywa nowe połączenia TLS/HTTP w godzinach szczytu przy CPU serwerów poniżej 40%',
          causes: [
            'Virtual Server używa `SNAT Automap` (jeden floating Self-IP) dla zaledwie 2 serwerów na porcie 8080, wyczerpując limit ~64 tys. portów efemerycznych (`Inet port exhaustion` w `/var/log/ltm`).',
            'Długie timeouty bezczynności TCP po stronie backendu lub brak `OneConnect` blokują szybki odzysk portów.'
          ],
          resolution: [
            'Zastąp `SNAT Automap` pulą 4–8 adresów w `SNAT Pool` na wyjściowym VLAN-ie i potwierdź routing/ARP powrotny dla nowych adresów SNAT.',
            'Włącz `OneConnect` (dla bezstanowych usług HTTP/REST) i dostosuj `idle-timeout` / `time-wait-recycle` w profilu TCP.'
          ]
        },
        {
          symptom: 'Po włączeniu OneConnect na firmowym Virtual Serverze intranetu użytkownicy widzą losowo sesje innych pracowników',
          causes: [
            'Aplikacja używa uwierzytelniania Windows NTLM/Kerberos związanego bezpośrednio z gniazdem TCP zamiast tokenów na żądanie, a `OneConnect` ponownie wykorzystał uwierzytelnione gniazdo serwerowe Użytkownika A dla Użytkownika B.'
          ],
          resolution: [
            'Natychmiast usuń `OneConnect` z Virtual Servera (`tmsh modify ltm virtual ... profiles delete { oneconnect }`) LUB zastosuj profil `NTLM` / `ONECONNECT::reuse disable` w iRule dla przepływów uwierzytelnianych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `SNAT Automap` może powodować przerywanie połączeń przy ~65 000 sesjach mimo niemal zerowego obciążenia CPU i pamięci urządzenia BIG-IP?',
          a: 'Pojedynczy floating Self-IP w `SNAT Automap` dysponuje maksymalnie 65 535 źródłowymi portami TCP w kierunku danej pary `(IP_członka_puli, port_usługi)`. Gdy tysiące krótkich transakcji zalega w stanie `TIME_WAIT` lub utrzymuje keepalive wobec małej puli (np. 2 serwery na 8080), porty wyczerpują się całkowicie (`Inet port exhaustion`), blokując nowe `SYN`. Rozwiązaniem jest wieloadresowy `SNAT Pool` (mnożący porty przez N) oraz/lub multipleksowanie `OneConnect`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego włączenie OneConnect psuje aplikacje webowe oparte na uwierzytelnianiu NTLM, podczas gdy przyspiesza bezstanowe REST API?',
          a: 'Bezstanowe REST API uwierzytelniają każde żądanie nagłówkiem `Authorization: Bearer` lub ciasteczkiem, więc współdzielenie puli serwerowych gniazd TCP między klientami jest bezpieczne i redukuje `TIME_WAIT`. Z kolei NTLM wiąże tożsamość użytkownika bezpośrednio z połączeniem TCP (`401 -> wymiana Type 1/2/3`); pulowanie OneConnect wpuszcza żądania kolejnych klientów na już uwierzytelnione gniazdo serwerowe, powodując wyciek sesji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie SNAT Automap vs SNAT Pool + wskaźnik reużycia OneConnect',
        objectives: [
          'Zademonstrować redukcję liczby serwerowych połączeń TCP przy użyciu `OneConnect` przed pulą serwerów HTTP.',
          'Zweryfikować wstawianie nagłówka `X-Forwarded-For` i translację przez SNAT Pool.'
        ],
        steps: [
          'Utwórz Virtual Server z `SNAT Automap` bez `OneConnect`, wyślij 500 sekwencyjnych żądań curl z dwóch klientów i sprawdź liczbę połączeń/TIME_WAIT przez `ss -tan` na serwerach.',
          'Podepnij `SNAT_POOL_API_PROD` i `PROF_ONECONNECT_API`, powtórz 500 żądań i porównaj `Total Reuses` vs `New Connects` w `tmsh show ltm profile one-connect`.',
          'Wycofaj obiekty testowe przez `tmsh delete ltm virtual`, a następnie usuń `snatpool` i `profile`.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 10: svc-f5-gtm-dns-gslb-failover
  // =========================================================================
  regTopic(
    'services',
    'svc-f5-gtm-dns-gslb-failover',
    {
      title: 'F5 BIG-IP DNS (GTM) Wide IP, сітка iQuery, балансування Active/Passive за топологією ЦОД і компроміси DNS TTL',
      designBrief: 'Усуньте глобальний split-brain у DNS і тихі збої міжЦОДного перемикання через F5 BIG-IP DNS (GTM) Wide IP, автентифіковану TLS-сітку iQuery між GTM і LTM, Global Availability проти Topology LB та реалістичний розрахунок DNS TTL.',
      overview: 'F5 BIG-IP DNS (раніше GTM) спрямовує глобальних клієнтів між різними ЦОД та хмарними регіонами як інтелектуальний авторитетний DNS-сервер за допомогою Wide IP (`A`/`AAAA`/`CNAME`). На відміну від сліпого round-robin DNS, BIG-IP DNS спілкується пропрієтарним протоколом `iQuery` (TCP 4353 поверх mutual TLS) з локальними й віддаленими кластерами BIG-IP LTM (агенти `big3d`), миттєво отримуючи стан Virtual Server та учасників пулів. Неузгоджені сертифікати `iQuery` (`bigip_add`), кешування у рекурсивних резолверах (`LDNS`) або завеликий TTL часто тримають користувачів на мертвому ЦОД ще довго після падіння LTM.',
      keyConcepts: [
        {
          term: 'Wide IP (`wideip`), GTM Pool і зіставлення LTM Virtual Server',
          detail: 'Wide IP (`app.corp.example`) прив’язує тип запису DNS (`A`/`AAAA`) до впорядкованих пулів GTM (`Global Availability`, `Round Robin`, `Topology` або `Ratio`). Учасники GTM Pool напряму посилаються на LTM `Virtual Servers`, які моніторяться через `iQuery` (або зовнішні GTM-монітори).'
        },
        {
          term: 'Сітка iQuery та синхронізація `big3d` (TCP/4353)',
          detail: 'Кожен учасник sync-групи BIG-IP DNS встановлює TLS-сесію `iQuery` (TCP/4353) із кожним піром GTM ТА кожним керованим сервером LTM за допомогою сертифікатів пристроїв (`gtm_add` між GTM, `bigip_add` до LTM). Прострочені сертифікати або блокування TCP/4353 переводять об’єкти LTM у `Blue` (Unknown) або `Red` (Offline).'
        },
        {
          term: 'Active/Passive проти географічного Topology Load Balancing',
          detail: 'Схеми DR Active/Passive застосовують `Global Availability` (завжди повертається VIP DC1, доки VS у DC1 живий, потім перемикається на DC2). Active/Active регіональні схеми використовують правила `Topology` за IP/GeoIP резолвера `LDNS` (`Region_EU -> DC_FRA`, `Region_US -> DC_IAD`) із резервним пулом.'
        },
        {
          term: 'DNS TTL, ігнорування TTL резолверами та затримка перемикання',
          detail: 'Після відмови DC1 BIG-IP DNS за секунди припиняє видавати адресу DC1 завдяки `iQuery` — але корпоративні/провайдерські кешуючі резолвери (`LDNS`) і браузери тримають стару відповідь до закінчення `TTL` Wide IP (типово `30s`–`60s` для критичних сервісів). Агресивні провайдери інколи примусово збільшують TTL до 300с+, залишаючи хвіст трафіку.'
        },
        {
          term: 'DNS Listener проти DNS Express проти BIND',
          detail: 'DNS `Listener` BIG-IP (UDP/TCP 53 на Self-IP/Floating IP) перехоплює запити: Wide IP обробляються динамічно GTM/TMM, статичні зони можуть віддаватися з пам’яті на швидкості інтерфейсу через `DNS Express` (AXFR з Infoblox/BIND), а решта передається через `Unhandled Query Actions`.'
        }
      ],
      architectureDetails: [
        'Моніторинг через `big3d` проти прямих GTM-проб: не покладайтеся лише на прямі HTTPS-монітори GTM через WAN до VIP, якщо на майданчику є LTM! Реєструйте LTM у `DNS > GSLB > Servers` із типом `bigip` і виконайте `bigip_add`, щоб `big3d` на локальному LTM доповідав автентичний стан пулів через `iQuery` — уникаючи хибних перемикань через WAN-джиттер і миттєво реагуючи на `min-active-members`.',
        'Застереження щодо GTM Sync Group та `gtm_add`: усі вузли в групі синхронізації безперервно реплікують конфігурацію Wide IP/Pool/Topology (`gtmd`). НІКОЛИ не запускайте `gtm_add` НА активному заповненому GTM у бік нового порожнього GTM — `gtm_add` перезаписує ЛОКАЛЬНУ конфігурацію GTM конфігурацією віддаленого вузла! Завжди виконуйте `gtm_add` НА новому порожньому вузлі в напрямку до авторитативного GTM.',
        'Передумови та попередження про операційний ризик: перед налаштуванням Wide IP або `iQuery` (`bigip_add` / `iqdump`) переконайтеся, що TCP/4353 відкритий в обидва боки між усіма Self-IP GTM і LTM, а версія `big3d` на GTM `>=` версії `big3d` на LTM (оновлюйте через `big3d_install`). Не ставте глобально `TTL 0` на Wide IP без перевірки запасу QPS CPU — `TTL 0` різко збільшує кількість DNS-запитів.',
        'Детермінований відкат: зніміть `tmsh save sys ucs` та резервні копії `tmsh list gtm wideip` / `tmsh list gtm pool`. Щоб миттєво відкотити помилковий DR-перехід або правило Topology без видалення Wide IP, поверніть пріоритет пулу DC1 (`tmsh modify gtm wideip a <wip> pools modify { <dc1_pool> { order 0 } }`), переведіть проблемного учасника пулу в `disabled` або тимчасово делегуйте статичний CNAME.'
      ],
      cliTitles: [
        'Налаштування Wide IP, Active/Passive Global Availability Pool та DNS Listener (`tmsh` + GUI)',
        'Діагностика сітки `iQuery`, `big3d` та перевірка відповідей Wide IP'
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show gtm iquery all` показує `Connected` для `LTM_DC1` і `LTM_DC2`; `dig @198.51.100.53 app.corp.example A` повертає `198.51.100.10` із `TTL 30`; вимкнення `VS_APP_DC1` переводить `LTM_DC1:VS_APP_DC1` в offline через `iQuery` за `<2с`, і наступні запити `dig` негайно видають `203.0.113.10`.',
      comparisonTable: {
        title: 'Порівняння методів балансування та моніторингу BIG-IP DNS (GTM)',
        headers: ['Режим GTM / параметр', 'Розподіл трафіку', 'Фактор швидкості перемикання', 'Операційний нюанс'],
        rows: [
          ['`Global Availability`', '100% на DC1 (`order 0`) до відмови', 'TTL GTM (`30s`) + кеш LDNS', 'DC2 простоює без регулярного тестування DR'],
          ['`Topology` (Geo/Subnet)', 'Зіставляє IP/регіон `LDNS` з найближчим ЦОД', 'TTL GTM + стан пулів', 'Публічні DNS (`8.8.8.8`) без EDNS0 ECS спотворюють GeoIP'],
          ['`Round Robin` / `Ratio`', 'Розподіляє між здоровими ЦОД', 'TTL GTM + статус LTM VS', 'Потребує реплікації сесій/даних між ЦОД'],
          ['`iQuery` (монітор `bigip`)', 'Живий стан LTM VS/пулу/з’єднань', 'Оновлення <2с через TCP/4353', 'Вимагає дійсних TLS-сертифікатів і відкритого TCP/4353']
        ]
      },
      troubleshooting: [
        {
          symptom: 'LTM Virtual Server `VS_APP_DC1` зелений на LTM, але BIG-IP DNS бачить його `Blue` (Unknown) або `Red` і спрямовує все на DC2',
          causes: [
            'Порт TCP/4353 (`iQuery`) заблокований міжмережевим екраном між Self-IP GTM і LTM, АБО сертифікат пристрою LTM прострочився/оновився без повторного `bigip_add`.',
            'Або демон `big3d` на LTM старіший за версію `gtmd` на GTM.'
          ],
          resolution: [
            'Запустіть `iqdump <ltm_self_ip>` та `tmsh show gtm iquery` з CLI GTM для виявлення помилок TLS чи `certificate verify failed`.',
            'Повторіть `bigip_add <ltm_self_ip>` (і за потреби `big3d_install <ltm_self_ip>`) з bash на GTM та перевірте відкритість TCP/4353.'
          ]
        },
        {
          symptom: 'DC1 чисто перемкнувся на DC2 у журналах BIG-IP DNS, але 30% користувачів усе одно стукають на мертву адресу DC1 понад 10 хвилин',
          causes: [
            'У Wide IP або GTM Pool залишився завеликий `ttl` (`300` чи `3600` секунд), АБО внутрішні рекурсивні резолвери / DNS-кеш ОС зафіксували старий A-запис.'
          ],
          resolution: [
            'Знизьте `ttl` у GTM Pool до `30` секунд (попередньо перевіривши запас QPS) і підтвердьте `TTL 30` через `dig`.',
            'У критичних DR-сценаріях очистьте кеш внутрішніх резолверів (Infoblox/AD DNS) після зниження TTL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому використання EDNS0 Client Subnet (ECS) або централізованих хмарних DNS (`8.8.8.8`) змушує Topology Load Balancing у BIG-IP DNS відправляти європейських клієнтів до американського ЦОД?',
          a: 'Традиційний DNS Topology LB бачить IP-адресу рекурсивного резолвера (`LDNS`), а не кінцевого користувача. Якщо європейська філія пересилає DNS до центрального корпоративного резолвера або хмарного вузла у США, BIG-IP DNS бачить американську IP-адресу резолвера й повертає VIP США. Підтримка RFC 7871 EDNS Client Subnet (ECS) або розміщення резолверів локально за регіонами розв’язує цю проблему.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо інженер запустить `gtm_add <new_blank_gtm_ip>` ІЗ робочого продуктивного контролера BIG-IP DNS замість запуску НА новому порожньому вузлі?',
          a: 'Команда `gtm_add` завантажує конфігурацію GTM із вказаного віддаленого вузла та ПЕРЕЗАПИСУЄ локальну базу `bigip_gtm.conf`! Запуск її з робочого primary GTM у бік порожнього вузла миттєво зітре всі Wide IP, пули та правила Topology у продакшені. Завжди виконуйте `gtm_add` НА новому вузлі із зазначенням адреси авторитативного чинного GTM (після `.ucs` бекапу).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Налаштування Wide IP, перевірка `iQuery` і тест DR-перемикання',
        objectives: [
          'Встановити захищену сесію `iQuery` TLS між BIG-IP DNS і двома LTM Virtual Servers.',
          'Перевірити перемикання Active/Passive Global Availability та значення авторитетного TTL.'
        ],
        steps: [
          'Виконайте обмін сертифікатами через `bigip_add` і переконайтеся, що `iqdump <ltm_ip>` повертає коректний XML-статус.',
          'Створіть `POOL_APP_ACTIVE_PASSIVE` (`global-availability`, `ttl 30`) та Wide IP `app.corp.example`.',
          'Перевірте `dig @<listener_ip> app.corp.example` (очікується VIP DC1 із `TTL 30`), вимкніть `VS_APP_DC1` на LTM і підтвердьте миттєвий перехід відповіді на VIP DC2.'
        ]
      }
    },
    {
      title: 'F5 BIG-IP DNS (GTM) Wide IP, siatka iQuery, równoważenie Active/Passive w topologii DC i kompromisy DNS TTL',
      designBrief: 'Wyeliminuj globalny split-brain DNS oraz ciche awarie przełączania między centrami danych dzięki F5 BIG-IP DNS (GTM) Wide IP, uwierzytelnionej siatce TLS iQuery między GTM a LTM, Global Availability vs Topology LB oraz realistycznemu doborowi DNS TTL.',
      overview: 'F5 BIG-IP DNS (dawniej GTM) kieruje globalny ruch użytkowników między wieloma centrami danych i regionami chmurowymi jako inteligentny autorytatywny serwer DNS oparty na Wide IP (`A`/`AAAA`/`CNAME`). W odróżnieniu od ślepego round-robin DNS, BIG-IP DNS komunikuje się własnym protokołem `iQuery` (TCP 4353 w mutual TLS) z lokalnymi i zdalnymi klastrami BIG-IP LTM (agenty `big3d`), pobierając na żywo stan Virtual Serverów i członków pul. Nieaktualne certyfikaty `iQuery` (`bigip_add`), buforowanie przez resolwery `LDNS` lub zbyt wysokie TTL często utrzymują klientów na martwym DC długo po przełączeniu LTM.',
      keyConcepts: [
        {
          term: 'Wide IP (`wideip`), GTM Pool i mapowanie LTM Virtual Server',
          detail: 'Wide IP (`app.corp.example`) wiąże typ rekordu DNS (`A`/`AAAA`) z uporządkowanymi pulami GTM (`Global Availability`, `Round Robin`, `Topology` lub `Ratio`). Członkowie GTM Pool wskazują bezpośrednio na LTM `Virtual Servers` monitorowane przez `iQuery` (oraz opcjonalne zewnętrzne sondy GTM).'
        },
        {
          term: 'Siatka iQuery i synchronizacja `big3d` (TCP/4353)',
          detail: 'Każdy węzeł grupy synchronizacji BIG-IP DNS zestawia sesję TLS `iQuery` (TCP/4353) z każdym peerem GTM ORAZ każdym zarządzanym serwerem LTM przy użyciu certyfikatów urządzeń (`gtm_add` między GTM, `bigip_add` do LTM). Wygasłe certyfikaty lub blokada TCP/4353 ustawiają obiekty LTM na `Blue` (Unknown) lub `Red` (Offline).'
        },
        {
          term: 'Active/Passive vs geograficzny Topology Load Balancing',
          detail: 'Projekty DR Active/Passive wykorzystują `Global Availability` (zawsze zwracają VIP DC1 dopóki działa VS w DC1, następnie przełączają na DC2). Architektury Active/Active używają reguł `Topology` dopasowujących IP/GeoIP resolwera `LDNS` (`Region_EU -> DC_FRA`, `Region_US -> DC_IAD`) z pulą zapasową.'
        },
        {
          term: 'DNS TTL, ignorowanie TTL przez LDNS i opóźnienie failover',
          detail: 'Po awarii DC1 BIG-IP DNS w kilka sekund przestaje zwracać adres DC1 dzięki `iQuery` — lecz rekurencyjne resolwery (`LDNS`) i pamięci podręczne przeglądarek trzymają poprzednią odpowiedź aż do wygaśnięcia `TTL` Wide IP (typowo `30s`–`60s` dla krytycznych aplikacji). Agresywni operatorzy potrafią podbijać TTL do 300s+, wydłużając ogon błędnego ruchu.'
        },
        {
          term: 'DNS Listener vs DNS Express vs BIND Fallback',
          detail: 'DNS `Listener` na BIG-IP (UDP/TCP 53 na Self-IP/Floating IP) odbiera zapytania: pasujące Wide IP są obsługiwane dynamicznie przez GTM/TMM, strefy statyczne mogą być serwowane z pamięci z pełną wydajnością przez `DNS Express` (AXFR z Infoblox/BIND), a pozostałe trafiają do `Unhandled Query Actions`.'
        }
      ],
      architectureDetails: [
        'Sondowanie przez `big3d` vs bezpośrednie monitory GTM: nigdy nie polegaj wyłącznie na bezpośrednich monitorach HTTPS z GTM przez WAN do VIP-a, gdy w lokalizacji działa LTM! Dodaj LTM w `DNS > GSLB > Servers` jako typ `bigip` i wykonaj `bigip_add`, aby `big3d` na lokalnym LTM raportował autentyczny stan puli przez `iQuery` — unikając fałszywych przełączeń przez wahania WAN i reagując na `min-active-members`.',
        'Ostrzeżenie dla grupy synchronizacji GTM i `gtm_add`: wszystkie kontrolery BIG-IP DNS w grupie synchronizacji nieprzerwanie replikują konfigurację Wide IP/Pool/Topology (`gtmd`). NIGDY nie uruchamiaj `gtm_add` Z działającego produkcyjnego GTM w stronę nowego pustego węzła — `gtm_add` nadpisuje LOKALNĄ bazę GTM konfiguracją ze wskazanego peera! Zawsze wykonuj `gtm_add` NA nowo dodanym pustym węźle, wskazując autorytatywny istniejący GTM.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem Wide IP lub wymianą certyfikatów `iQuery` (`bigip_add` / `iqdump`) potwierdź dwukierunkowy dostęp TCP/4353 między wszystkimi Self-IP GTM i LTM oraz sprawdź, czy wersja `big3d` na GTM jest `>=` wersji na zarządzanych LTM (aktualizuj przez `big3d_install`). Nie ustawiaj globalnie `TTL 0` bez zweryfikowania zapasu QPS CPU — `TTL 0` zwielokrotnia liczbę zapytań DNS.',
        'Deterministyczny rollback: wykonaj `tmsh save sys ucs` i kopię `tmsh list gtm wideip` / `tmsh list gtm pool`. Aby natychmiast cofnąć niezamierzone przełączenie DC lub wadliwą regułę Topology bez usuwania Wide IP, przywróć priorytet puli DC1 (`tmsh modify gtm wideip a <wip> pools modify { <dc1_pool> { order 0 } }`), ustaw `disabled` na problematycznym członku puli lub wróć do statycznego rekordu CNAME.'
      ],
      cliTitles: [
        'Konfiguracja Wide IP, puli Active/Passive Global Availability i Listenera DNS (`tmsh` + GUI)',
        'Diagnostyka siatki `iQuery`, `big3d` oraz testy rozwiązywania Wide IP'
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show gtm iquery all` raportuje `Connected` dla `LTM_DC1` i `LTM_DC2`; `dig @198.51.100.53 app.corp.example A` zwraca `198.51.100.10` z `TTL 30`; wyłączenie `VS_APP_DC1` przełącza `LTM_DC1:VS_APP_DC1` w stan offline przez `iQuery` w `<2s`, a kolejne zapytania `dig` natychmiast zwracają `203.0.113.10`.',
      comparisonTable: {
        title: 'Porównanie trybów równoważenia i monitoringu BIG-IP DNS (GTM)',
        headers: ['Tryb GTM / ustawienie', 'Dystrybucja ruchu', 'Czynnik szybkości przełączenia', 'Pułapka operacyjna'],
        rows: [
          ['`Global Availability`', '100% do DC1 (`order 0`) aż do awarii', 'TTL GTM (`30s`) + wygaśnięcie cache LDNS', 'DC2 pozostaje bezczynne bez regularnych testów DR'],
          ['`Topology` (Geo/Subnet)', 'Dopasowuje IP/region `LDNS` do najbliższego DC', 'TTL GTM + dostępność puli zapasowej', 'Publiczne DNS (`8.8.8.8`) bez EDNS0 ECS przekłamują GeoIP'],
          ['`Round Robin` / `Ratio`', 'Rozkłada ruch na sprawne DC', 'TTL GTM + stan LTM VS', 'Wymaga zewnętrznej replikacji sesji między DC'],
          ['`iQuery` (monitor `bigip`)', 'Bieżący stan VS/puli/połączeń z LTM', 'Powiadomienie <2s po TCP/4353', 'Wymaga ważnych certyfikatów TLS i otwartego TCP/4353']
        ]
      },
      troubleshooting: [
        {
          symptom: 'LTM Virtual Server `VS_APP_DC1` świeci na zielono na LTM, ale BIG-IP DNS oznacza go na `Blue` (Unknown) lub `Red` i kieruje cały ruch na DC2',
          causes: [
            'Port TCP/4353 (`iQuery`) jest zablokowany przez zaporę między Self-IP GTM i LTM ALBO certyfikat urządzenia LTM wygasł/zmienił się bez ponownego wykonania `bigip_add`.',
            'Lub proces `big3d` na LTM jest w starszej wersji niż `gtmd` na GTM.'
          ],
          resolution: [
            'Uruchom `iqdump <ltm_self_ip>` i `tmsh show gtm iquery` w CLI GTM, aby wykryć błędy TLS lub `certificate verify failed`.',
            'Ponownie uruchom `bigip_add <ltm_self_ip>` (oraz w razie potrzeby `big3d_install <ltm_self_ip>`) z powłoki GTM i zweryfikuj łączność TCP/4353.'
          ]
        },
        {
          symptom: 'DC1 przełączyło się czysto na DC2 w logach BIG-IP DNS, ale 30% użytkowników nadal próbuje łączyć się z martwym IP DC1 przez ponad 10 minut',
          causes: [
            'Wide IP lub GTM Pool miał ustawiony wysoki `ttl` (`300` lub `3600` sekund), ALBO wewnętrzne resolwery rekurencyjne / cache DNS systemów Windows utrzymały stary rekord A.'
          ],
          resolution: [
            'Obniż `ttl` w GTM Pool do `30` sekund (po sprawdzeniu zapasu QPS) i zweryfikuj `TTL 30` poleceniem `dig`.',
            'W sytuacjach DR wyczyść cache wewnętrznych resolwerów (Infoblox/AD DNS) po obniżeniu TTL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego EDNS0 Client Subnet (ECS) lub scentralizowane chmurowe resolwery DNS (`8.8.8.8`) mogą sprawić, że Topology Load Balancing w BIG-IP DNS skieruje użytkowników z Europy do amerykańskiego centrum danych?',
          a: 'Klasyczny DNS Topology LB analizuje źródłowy adres IP resolwera rekurencyjnego (`LDNS`), a NIE adres końcowego użytkownika. Jeśli europejski oddział wysyła zapytania DNS przez scentralizowane proxy lub resolwer w USA, BIG-IP DNS widzi amerykański adres IP resolwera i zwraca VIP z USA. Obsługa RFC 7871 EDNS Client Subnet (ECS) lub lokalne resolwery w regionach rozwiązuje ten problem.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, jeśli administrator uruchomi `gtm_add <new_blank_gtm_ip>` Z działającego produkcyjnego kontrolera BIG-IP DNS zamiast uruchomić je NA nowym pustym węźle?',
          a: 'Polecenie `gtm_add` pobiera konfigurację GTM ze wskazanego zdalnego peera i NADPISUJE lokalną bazę `bigip_gtm.conf`! Uruchomienie go z produkcyjnego GTM na pusty węzeł natychmiast wymaże wszystkie Wide IP, pule i reguły Topology na serwerze produkcyjnym. Zawsze uruchamiaj `gtm_add` NA nowo dodawanym węźle, wskazując autorytatywny działający GTM (po uprzednim backupie `.ucs`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja Wide IP, weryfikacja `iQuery` i pomiar przełączenia GSLB',
        objectives: [
          'Zestawić połączenie TLS `iQuery` między BIG-IP DNS a dwoma Virtual Serverami LTM.',
          'Zweryfikować przełączenie Active/Passive Global Availability oraz odpowiedzi autorytatywne TTL.'
        ],
        steps: [
          'Wymień certyfikaty poleceniem `bigip_add` i potwierdź, że `iqdump <ltm_ip>` zwraca poprawny status XML.',
          'Utwórz `POOL_APP_ACTIVE_PASSIVE` (`global-availability`, `ttl 30`) oraz Wide IP `app.corp.example`.',
          'Odpytaj `dig @<listener_ip> app.corp.example` (powinien zwrócić VIP DC1 z `TTL 30`), wyłącz `VS_APP_DC1` na LTM i potwierdź natychmiastowe przejście na VIP DC2.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 11: svc-f5-irules-ssl-offload
  // =========================================================================
  regTopic(
    'services',
    'svc-f5-irules-ssl-offload',
    {
      title: 'Профілі F5 LTM Client/Server SSL, TLS 1.3 Cipher Groups, безпечна маршрутизація в iRules і ризики повторного шифрування',
      designBrief: 'Розгортайте TLS 1.3 offload і повторне шифрування до бекенду на BIG-IP LTM через обов’язкові Cipher Groups (`f5-secure`), SNI з повним ланцюгом сертифікатів, захист від петель 302 і CMP-сумісні iRules без глобальних змінних.',
      overview: 'Термінація SSL/TLS та повторне шифрування на F5 BIG-IP LTM переносять навантаження криптографії з вебсерверів на апаратне прискорення TMM, відкриваючи L7 HTTP-видимість, WAF та маршрутизацію URI в iRules. Сучасний TMOS 15.x–17.x накладає жорсткі вимоги TLS 1.3 (RFC 8446): увімкнення TLS 1.3 ламає старі рядки `cipher`, якщо не замінити їх на `Cipher Group`, а недбалий SSL offload запускає нескінченні цикли переадресації 302 (`X-Forwarded-Proto`) або деградує багатоядерне масштабування TMM `CMP` через глобальні змінні `$::` в iRules.',
      keyConcepts: [
        {
          term: 'Обов’язкові Cipher Groups для TLS 1.3 (TMOS 14.0+ / 17.x)',
          detail: 'При ввімкненні `TLS 1.3` у Client SSL або Server SSL профілі (зняття `no-tlsv1.3`) TMOS ВИМАГАЄ `cipher-group` (наприклад `f5-default` або `f5-secure`) замість рядків `ciphers` — інакше конфігурація відхиляється з помилкою `A cipher group must be configured when TLS 1.3 is enabled`. Cipher Groups поєднують шифри з кривими ECDHE та алгоритмами підпису.'
        },
        {
          term: 'SSL Offload проти TLS Bridging (Passthrough) проти Re-Encryption',
          detail: 'SSL Offload використовує ЛИШЕ `clientssl` (відкритий HTTP до бекенду — потребує `X-Forwarded-Proto: https`, щоб не виникали петлі 302). SSL Re-Encryption поєднує `clientssl` + `serverssl` (термінує TLS 1.3 клієнта, інспектує HTTP L7 і шифрує трафік знову до пулу з перевіркою сертифіката бекенду). SSL Passthrough оминає обидва профілі без L7-інспекції.'
        },
        {
          term: 'Багатодоменний SNI та проміжні ланцюжки сертифікатів',
          detail: 'Прив’язуйте кілька Client SSL профілів до одного Virtual Server через Server Name Indication (`sni-default` на резервному профілі + окремі `server-name`). Завжди додавайте повний проміжний `chain` CA у профіль — мобільні API й суворі клієнти відкидають рукостискання без проміжних сертифікатів.'
        },
        {
          term: 'CMP-безпечні iRules проти демоції через глобальні змінні (`$::`)',
          detail: 'BIG-IP масштабується по всіх ядрах CPU через паралельні екземпляри TMM (`CMP` — Clustered Multiprocessing). Використання змінних `$::counter` в iRule миттєво переводить УВЕСЬ Virtual Server на одне ядро (`CMP disabled`)! Застосовуйте `static::` (лише для читання) або `table` і завершуйте `HTTP::respond` командами `event disable` та `return`.'
        }
      ],
      architectureDetails: [
        'Розв’язання петлі перенаправлення 302 при HTTPS -> HTTP Offload: коли LTM термінує TLS і шле відкритий HTTP/80 на бекенд (NGINX/IIS/Spring), сервер бачить `http://` і повертає `302 Found -> https://...` по колу! Вставляйте `HTTP::header replace "X-Forwarded-Proto" "https"` і налаштовуйте застосунок довіряти цьому заголовку — або переходьте на SSL Re-Encryption (`serverssl`) у зонах PCI/Zero Trust.',
        'Пастка перевірки SAN у Server SSL: типові `serverssl` (`serverssl-insecure-compatible`) не перевіряють сертифікат сервера пулу (`peer-cert-mode ignore`). При ввімкненні суворої перевірки (`peer-cert-mode require`) з `authenticate-name` / `ca-file` переконайтеся, що сертифікати ВСІХ серверів у пулі містять спільний SAN (або wildcard), інакше перевірка одного `server-name` зламає з’єднання з учасниками пулу, що мають лише індивідуальні імена.',
        'Передумови та попередження про операційний ризик: перед вимкненням TLS 1.2 або переходом на суворий `f5-secure` перевірте клієнтську статистику в `tmsh show ltm profile client-ssl` (`TLSv1.2` проти `TLSv1.3`), щоб не відключити старі інтеграції. В iRules НІКОЛИ не пропускайте `event disable` / `return` після `HTTP::respond` або `HTTP::redirect`, якщо на Virtual Server є інші iRules або LTM Policies — інакше повторна генерація відповіді викликає TCL-помилку й обриває сокет.',
        'Детермінований відкат: зробіть резервну копію `.ucs` або `tmsh list ltm profile client-ssl` / `tmsh list ltm rule` перед зміною шифрів чи правил. Щоб миттєво відкотити проблемний Cipher Group TLS 1.3 або iRule, поверніть попередній Client SSL профіль (`tmsh modify ltm virtual <vs> profiles replace-all-with { ... }`) або від’єднайте iRule (`rules none`) та перевірте `openssl s_client -connect <vip>:443 -tls1_3`.'
      ],
      cliTitles: [
        'Профілі Client/Server SSL із TLS 1.3 Cipher Group та CMP-безпечний iRule на F5 BIG-IP (`tmsh` + GUI)',
        'Перевірка лічильників TLS, збереження CMP по ядрах TMM та тестування `openssl`'
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show ltm virtual VS_APP_443` підтверджує `CMP: enabled` на всіх ядрах TMM; `tmsh show ltm profile client-ssl` показує зростання рукостискань `TLSv1.3` з `0` `Certificate/Protocol Errors`; `openssl s_client -tls1_3` підтверджує `TLSv1.3`, `TLS_AES_256_GCM_SHA384` і `Verify return code: 0 (ok)`.',
      comparisonTable: {
        title: 'Порівняння моделей обробки SSL/TLS на F5 LTM',
        headers: ['Архітектура', 'Профілі Virtual Server', 'Видимість L7 / iRules / WAF', 'Компроміс безпеки та експлуатації'],
        rows: [
          ['SSL Offload', '`clientssl` + `http`', 'Повна L7-інспекція, кеш, ASM/AWAF', 'Відкритий бекенд; потрібен `X-Forwarded-Proto`'],
          ['SSL Re-Encryption', '`clientssl` + `serverssl` + `http`', 'Повна L7-інспекція + шифрований бекенд', 'Подвійне навантаження TLS; потрібне керування CA бекенду'],
          ['SSL Passthrough (L4)', 'Немає (`fastL4` або `tcp`)', 'Відсутня (сліпа до URI/cookies/заголовків)', 'Мінімум CPU BIG-IP; без WAF, cookie persistence та iRules'],
          ['TLS 1.3 Cipher Group', '`cipher-group /Common/f5-secure`', 'Повний L7 + 1-RTT сучасні PFS-шифри', 'Несумісно зі старими рядками `ciphers` у TMOS 14+']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Збереження Client SSL профілю завершується помилкою `01b40001:3: A cipher group must be configured when TLS 1.3 is enabled`',
          causes: [
            'Адміністратор зняв прапорець `No TLSv1.3`, залишивши застарілий рядок `Ciphers` замість `Cipher Group`.'
          ],
          resolution: [
            'У профілі Client/Server SSL (`ciphers none`) виберіть `Cipher Group` (`/Common/f5-default` або `/Common/f5-secure`), переконайтеся у відсутності `no-tlsv1.3` і збережіть зміни.'
          ]
        },
        {
          symptom: 'Ядро CPU0 на BIG-IP досягає 100%, тоді як CPU1–CPU7 завантажені майже на 0% після додавання нового iRule',
          causes: [
            'iRule звертається до застарілої глобальної змінної (`$::var`) або не-CMP команди, вимикаючи Clustered Multiprocessing (`CMP`) на Virtual Server і прив’язуючи весь трафік до TMM0.'
          ],
          resolution: [
            'Виконайте `tmsh show ltm virtual <vs>` та перевірте `CMP Mode` (і причину в `/var/log/ltm`).',
            'Замініть змінні `$::` на `static::` (константи) або таблиці `table set/lookup`, оновіть iRule та переконайтеся у поверненні `CMP: enabled`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому єдине посилання на глобальну змінну `$::` всередині F5 iRule здатне знизити пропускну здатність 8-ядерного BIG-IP у 8 разів?',
          a: 'BIG-IP масштабується на багатоядерних процесорах через Clustered Multiprocessing (CMP), запускаючи окремий екземпляр TMM на кожному ядрі. Оскільки застарілі глобальні змінні `$::var` потребують спільного блокування між усіма TMM, компілятор BIG-IP миттєво вимикає CMP для всього Virtual Server — спрямовуючи 100% трафіку на єдине ядро (`TMM0`). Використання `static::` або `table` зберігає повне масштабування CMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Що зламається при ввімкненні TLS Re-Encryption (`serverssl` з `peer-cert-mode require`) перед пулом із 4 серверів, чиї сертифікати мають лише власні імена хостів (`web01`, `web02`)?',
          a: 'Коли в одному профілі `serverssl` задані `peer-cert-mode require` та `authenticate-name`, TMM перевіряє SAN/CN кожного сервера пулу проти єдиного очікуваного імені. Якщо `web01` і `web02` подають сертифікати без спільного SAN пулу/VIP (`backend.corp.internal`), TMM відхиляє серверний TLS-обмін. Сертифікати бекенду мають містити спільний SAN (або wildcard).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Налаштування TLS 1.3 Cipher Group Offload і CMP-безпечного iRule',
        objectives: [
          'Побудувати профіль Client SSL із TLS 1.3, проміжним ланцюжком і Cipher Group.',
          'Довести збереження `CMP: enabled` зі змінними `static::`/локальними та перевірити вставку `X-Forwarded-Proto`.'
        ],
        steps: [
          'Створіть `PROF_CSSL_TLS13_PROD` із `/Common/f5-secure` (`ciphers none`) і перевірте через `openssl s_client -tls1_3`.',
          'Приєднайте `IRULE_SAFE_TLS_ROUTING` і перевірте через `tmsh show ltm virtual VS_APP_443`, що `CMP: enabled`.',
          'Виконайте запити до `/healthz` та `/api/v2/test`, підтвердьте HTTP 200 і `0` помилок виконання в `tmsh show ltm rule`.'
        ]
      }
    },
    {
      title: 'Profile F5 LTM Client/Server SSL, TLS 1.3 Cipher Groups, bezpieczny routing w iRules i pułapki ponownego szyfrowania',
      designBrief: 'Wdrażaj odciążanie TLS 1.3 i ponowne szyfrowanie do backendu na BIG-IP LTM dzięki obowiązkowym Cipher Groups (`f5-secure`), SNI z pełnym łańcuchem certyfikatów, ochronie przed pętlami 302 oraz iRules zgodnym z CMP bez globalnych zmiennych.',
      overview: 'Zakończenie SSL/TLS i ponowne szyfrowanie na F5 BIG-IP LTM przenoszą koszt kryptografii z serwerów aplikacyjnych na akcelerację TMM, zapewniając widoczność L7 HTTP, inspekcję WAF i routing URI w iRules. Nowoczesny TMOS 15.x–17.x wprowadza ścisłe wymagania TLS 1.3 (RFC 8446): włączenie TLS 1.3 odrzuca starsze ciągi `cipher`, wymagając `Cipher Group`, natomiast nieuważny SSL offload wywołuje nieskończone pętle przekierowań 302 (`X-Forwarded-Proto`) lub degraduje wielordzeniowe przetwarzanie TMM `CMP` przez zmienne globalne `$::` w iRules.',
      keyConcepts: [
        {
          term: 'Wymóg Cipher Groups dla TLS 1.3 (TMOS 14.0+ / 17.x)',
          detail: 'Gdy w profilu Client SSL lub Server SSL włączysz `TLS 1.3` (odznaczając `no-tlsv1.3`), TMOS WYMAGA użycia `cipher-group` (np. `f5-default` lub `f5-secure`) zamiast tradycyjnego ciągu `ciphers` — w przeciwnym razie zapis zgłosi błąd `A cipher group must be configured when TLS 1.3 is enabled`. Cipher Groups łączą szyfry z grupami ECDHE i algorytmami podpisu.'
        },
        {
          term: 'SSL Offload vs TLS Bridging (Passthrough) vs Re-Encryption',
          detail: 'SSL Offload używa wyłącznie `clientssl` (jawny HTTP do backendu — wymaga `X-Forwarded-Proto: https`, aby uniknąć pętli 302). SSL Re-Encryption łączy `clientssl` + `serverssl` (kończy TLS 1.3 klienta, bada L7 HTTP i ponownie szyfruje połączenie do członków puli z walidacją certyfikatu). SSL Passthrough omija oba profile bez widoczności L7.'
        },
        {
          term: 'Wielodomenowe SNI i łańcuchy certyfikatów pośrednich',
          detail: 'Podepnij wiele profili Client SSL do jednego Virtual Servera przez Server Name Indication (`sni-default` na profilu zapasowym oraz dedykowane `server-name`). Zawsze załączaj pełny certyfikat pośredni `chain` CA w profilu Client SSL — aplikacje mobilne i ścisłe API odrzucają połączenie przy braku pośredników.'
        },
        {
          term: 'Bezpieczne dla CMP iRules vs degradacja przez zmienne globalne (`$::`)',
          detail: 'BIG-IP skaluje się na wszystkie rdzenie CPU poprzez równoległe procesy TMM (`CMP` — Clustered Multiprocessing). Użycie zmiennej globalnej `$::counter` w iRule natychmiast degraduje CAŁY Virtual Server do jednego rdzenia CPU (`CMP disabled`)! Stosuj `static::` (tylko do odczytu) lub komendę `table` oraz kończ `HTTP::respond` instrukcjami `event disable` i `return`.'
        }
      ],
      architectureDetails: [
        'Rozwiązywanie pętli przekierowań 302 przy HTTPS -> HTTP Offload: gdy LTM zdejmuje TLS i wysyła jawny HTTP/80 do serwera aplikacji (NGINX/IIS/Spring), backend widzi `http://` i odpowiada `302 Found -> https://...` w nieskończoność! Wstrzykuj `HTTP::header replace "X-Forwarded-Proto" "https"` oraz skonfiguruj aplikację do honorowania tego nagłówka — lub zastosuj SSL Re-Encryption (`serverssl`) w strefach PCI/Zero Trust.',
        'Pułapka weryfikacji SAN w Server SSL: domyślny `serverssl` (`serverssl-insecure-compatible`) nie sprawdza certyfikatu serwera w puli (`peer-cert-mode ignore`). Włączając ścisłą walidację (`peer-cert-mode require`) z `authenticate-name` / `ca-file`, upewnij się, że certyfikaty WSZYSTKICH serwerów w puli zawierają wspólny wpis SAN (lub wildcard), inaczej sprawdzanie jednego `server-name` odrzuci sesje do węzłów z certyfikatami imiennymi.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wyłączeniem TLS 1.2 lub wdrożeniem rygorystycznej grupy `f5-secure` przeanalizuj statystyki wersji w `tmsh show ltm profile client-ssl` (`TLSv1.2` vs `TLSv1.3`), aby nie odciąć starszych integracji API. W iRules NIGDY nie pomijaj `event disable` / `return` po `HTTP::respond` lub `HTTP::redirect`, gdy działa wiele iRules lub LTM Policies — podwójna odpowiedź wywołuje błąd TCL i zrywa gniazdo klienta.',
        'Deterministyczny rollback: wykonaj archiwum `.ucs` oraz zapis `tmsh list ltm profile client-ssl` / `tmsh list ltm rule` przed zmianą szyfrów lub reguł. Aby natychmiast cofnąć wadliwy Cipher Group TLS 1.3 lub iRule, przywróć bazowy profil Client SSL (`tmsh modify ltm virtual <vs> profiles replace-all-with { ... }`) lub odepnij iRule (`rules none`) i przetestuj przez `openssl s_client -connect <vip>:443 -tls1_3`.'
      ],
      cliTitles: [
        'Profile Client/Server SSL z TLS 1.3 Cipher Group i iRule zgodny z CMP na F5 BIG-IP (`tmsh` + GUI)',
        'Weryfikacja liczników TLS, zachowania CMP na rdzeniach TMM i testy `openssl`'
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show ltm virtual VS_APP_443` wykazuje `CMP: enabled` na wszystkich rdzeniach TMM; `tmsh show ltm profile client-ssl` raportuje rosnące sesje `TLSv1.3` z `0` błędów certyfikatów/protokołu; `openssl s_client -tls1_3` potwierdza `TLSv1.3`, `TLS_AES_256_GCM_SHA384` i `Verify return code: 0 (ok)`.',
      comparisonTable: {
        title: 'Porównanie modeli obsługi SSL/TLS na F5 LTM',
        headers: ['Architektura', 'Podpięte profile', 'Widoczność L7 / iRules / WAF', 'Kompromis bezpieczeństwa i operacji'],
        rows: [
          ['SSL Offload', '`clientssl` + `http`', 'Pełna inspekcja L7, cache, ASM/AWAF', 'Ruch do backendu jawny; wymaga `X-Forwarded-Proto`'],
          ['SSL Re-Encryption', '`clientssl` + `serverssl` + `http`', 'Pełna inspekcja L7 + szyfrowany backend', 'Podwójny koszt CPU TLS; wymaga cyklu CA backendu'],
          ['SSL Passthrough (L4)', 'Brak (`fastL4` lub `tcp`)', 'Brak (nie widzi URI/cookies/nagłówków)', 'Najniższe CPU BIG-IP; brak WAF, cookie persistence i iRules'],
          ['TLS 1.3 Cipher Group', '`cipher-group /Common/f5-secure`', 'Pełne L7 + nowoczesne szyfry 1-RTT PFS', 'Niekompatybilne z tradycyjnymi ciągami `ciphers` w TMOS 14+']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zapis profilu Client SSL kończy się błędem `01b40001:3: A cipher group must be configured when TLS 1.3 is enabled`',
          causes: [
            'Administrator odznaczył `No TLSv1.3`, ale pozostawił przestarzały ciąg `Ciphers` zamiast przypisania `Cipher Group`.'
          ],
          resolution: [
            'W profilu Client/Server SSL (`ciphers none`) wybierz `Cipher Group` (`/Common/f5-default` lub `/Common/f5-secure`), upewnij się, że brak opcji `no-tlsv1.3`, i zapisz profil.'
          ]
        },
        {
          symptom: 'Rdzeń CPU0 na urządzeniu BIG-IP osiąga 100%, podczas gdy CPU1–CPU7 mają niemal 0% użycia po wdrożeniu nowego iRule',
          causes: [
            'iRule używa starszej zmiennej globalnej (`$::var`) lub komendy niezgodnej z CMP, wyłączając Clustered Multiprocessing (`CMP`) dla Virtual Servera i przypinając cały ruch do TMM0.'
          ],
          resolution: [
            'Sprawdź `tmsh show ltm virtual <vs>` pod kątem `CMP Mode` (oraz log `/var/log/ltm`).',
            'Zastąp zmienne `$::` stałymi `static::` lub tabelami `table set/lookup`, przeładuj iRule i potwierdź powrót `CMP: enabled`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego odwołanie się do jednej zmiennej globalnej `$::` w F5 iRule potrafi obniżyć przepustowość 8-rdzeniowego urządzenia BIG-IP aż ośmiokrotnie?',
          a: 'F5 BIG-IP skaluje się na wiele rdzeni CPU poprzez Clustered Multiprocessing (CMP), uruchamiając osobne procesy TMM na każdym rdzeniu. Ponieważ stare zmienne globalne `$::var` wymagają współdzielonej synchronizacji między wszystkimi TMM, kompilator BIG-IP natychmiast wyłącza CMP dla całego Virtual Servera — kierując 100% ruchu na jeden rdzeń (`TMM0`). Użycie `static::` lub `table` zachowuje pełne skalowanie CMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Co zawiedzie po włączeniu TLS Re-Encryption (`serverssl` z `peer-cert-mode require`) przed pulą 4 serwerów, których certyfikaty zawierają wyłącznie indywidualne nazwy hostów (`web01`, `web02`)?',
          a: 'Gdy pojedynczy profil `serverssl` ma ustawione `peer-cert-mode require` oraz `authenticate-name`, TMM weryfikuje SAN/CN certyfikatu każdego serwera w puli względem tej jednej oczekiwanej nazwy. Jeśli `web01` i `web02` prezentują certyfikaty bez wspólnego SAN puli/VIP-a (`backend.corp.internal`), TMM odrzuca uzgadnianie TLS backendu. Certyfikaty backendowe muszą zawierać wspólny SAN (lub wildcard).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja odciążania TLS 1.3 Cipher Group i bezpiecznego dla CMP iRule',
        objectives: [
          'Zbudować profil Client SSL z TLS 1.3, łańcuchem pośrednim i Cipher Group.',
          'Udowodnić zachowanie `CMP: enabled` ze zmiennymi `static::`/lokalnymi i zweryfikować wstrzykiwanie `X-Forwarded-Proto`.'
        ],
        steps: [
          'Utwórz `PROF_CSSL_TLS13_PROD` z grupą `/Common/f5-secure` (`ciphers none`) i sprawdź połączenie przez `openssl s_client -tls1_3`.',
          'Podepnij `IRULE_SAFE_TLS_ROUTING` i zweryfikuj w `tmsh show ltm virtual VS_APP_443`, czy widnieje `CMP: enabled`.',
          'Wykonaj zapytania na `/healthz` i `/api/v2/test`, potwierdzając odpowiedź HTTP 200 i `0` błędów wykonania w `tmsh show ltm rule`.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 12: svc-checkpoint-r82-clusterxl
  // =========================================================================
  regTopic(
    'services',
    'svc-checkpoint-r82-clusterxl',
    {
      title: 'Check Point R81.20/R82 ClusterXL High Availability, CCP Broadcast/Multicast, синхронізація стану та тріаж Split-Brain через `cphaprob`',
      designBrief: 'Усувайте стани split-brain ClusterXL і розриви TCP під час перемикання на шлюзах Check Point R81.20/R82 шляхом узгодження CCP Broadcast/Multicast, ізоляції мережі Sync, контролю SecureXL/pnotes і діагностики `cphaprob`.',
      overview: 'Check Point ClusterXL забезпечує стійкість High Availability (Active/Standby) та Load Sharing на шлюзах Gaia шляхом обміну сигналами Cluster Control Protocol (CCP, UDP 8116) і дельтами таблиць ядра (`fwha` / State Sync) через виділений інтерфейс Sync. У продакшені майже кожен збій ClusterXL зводиться до трьох причин: комутатори блокують CCP Multicast (`01:00:5e:...`), породжуючи `Active/Active` split-brain; перевантаження Sync-мережі губить синхронізацію сесій SecureXL; або спрацювання критичного пристрою `pnote` (`cphaprob list`) викликає раптовий failover.',
      keyConcepts: [
        {
          term: 'Cluster Control Protocol (CCP — UDP/8116) Multicast проти Broadcast',
          detail: 'За замовчуванням ClusterXL надсилає CCP Multicast (MAC `01:00:5e:...` без IGMP на UDP/8116) через Sync і контрольовані інтерфейси даних для перевірки сусіда. Віртуальні комутатори, ACI/EVPN або порти з IGMP Snooping без Querier часто блокують такий multicast — змушуючи обидва шлюзи перейти в `Active` (split-brain), доки не переключити CCP у `Broadcast` (`cphaconf set_ccp broadcast`).'
        },
        {
          term: 'Синхронізація стану та SecureXL (`fwaccel`) Sync',
          detail: 'Active-вузол реплікує таблицю з’єднань ядра, записи NAT, VPN SA та шаблони SecureXL до Standby через виділену мережу Sync (ніколи не суміщайте Sync із користувацьким трафіком!). Під час failover синхронізовані TCP-сесії продовжують роботу без скидання.'
        },
        {
          term: 'Критичні пристрої (`pnotes`) і моніторинг інтерфейсів',
          detail: 'ClusterXL відстежує внутрішні демони та стан портів через `pnotes` (`fwd`, `cphad`, `Interface Active Check`, `routed`, власні скрипти). Перехід будь-якого `pnote` у `problem` негайно запускає HA failover (`Active Attention -> Down`).'
        },
        {
          term: 'Virtual MAC (VMAC) проти Gratuitous ARP (GARP) при перемиканні',
          detail: 'З увімкненим VMAC (`Global Properties > ClusterXL > Use Virtual MAC`) ClusterXL призначає стабільний кластерний MAC (`00:1c:7f:...`) для VIP-ів, тож ARP-кеші маршрутизаторів не потребують оновлення — оновлюються лише CAM-таблиці комутаторів через GARP. Без VMAC перемикання залежить від прийняття GARP усіма хостами.'
        },
        {
          term: 'Механіка ClusterXL Split-Brain (`Active` + `Active`)',
          detail: 'Виникає, коли Sync/CCP не проходить між Member-A і Member-B, але ОБИДВА шлюзи бачать моніторені зовнішні та внутрішні інтерфейси UP. Обидва вузли заявляють права на всі кластерні VIP одночасно, псуючи CAM-таблиці й розриваючи асиметричні сесії.'
        }
      ],
      architectureDetails: [
        'Інженерні правила інтерфейсу Sync: виділіть щонайменше 1–2 з’єднані в bond L2-інтерфейси (прямий крос або ізольований VLAN) виключно для `Sync` (`1st Sync` + резервний `2nd Sync` у R81.20/R82) з MTU `>= data_MTU + 100` (оскільки Sync додає власний заголовок!). Ніколи не маршрутизуйте Sync через L3-хопи.',
        'Пастка випередження (Preemption) при поверненні вузла: у SmartConsole (`Cluster Object > ClusterXL and State Synchronization`) вимкнення preemption (`Maintain current active cluster member`) запобігає завчасному перемиканню назад на щойно перезавантажений шлюз до повної збіжності BGP/OSPF або VPN-тунелів.',
        'Передумови та попередження про операційний ризик: ніколи не змінюйте `cphaconf set_ccp broadcast` або режим VMAC наживо без усвідомлення, що режим CCP МАЄ збігатися на ОБОХ учасниках кластера одночасно (розбіжність `broadcast` проти `multicast` миттєво викликає split-brain або падіння!). Так само команда `clusterXL_admin down` безпечно переводить вузол у Standby ЛИШЕ за підтвердженої готовності та повної синхронізації партнера (`cphaprob stat` + `cphaprob syncstat`). Ніколи не запускайте `cpstop` на Active до перевірки Standby.',
        'Детермінований відкат: збережіть конфігурацію Gaia (`save config` + `show configuration > /var/tmp/gaia-baseline.txt`) і ревізію політики у SmartConsole перед зміною ClusterXL. Щоб негайно скасувати збійний режим CCP або переведення вузла, поверніть `cphaconf set_ccp multicast` на обох вузлах, виконайте `clusterXL_admin up` або встановіть попередню ревізію політики у SmartConsole.'
      ],
      cliTitles: [
        'Перевірка стану ClusterXL, інтерфейсів, синхронізації та CCP на Check Point R82 (Gaia / Expert)',
        'Безпечне переведення CCP у Broadcast і контрольоване виведення Active-вузла'
      ],
      expected: 'Simulated evidence (offline lab model): `cphaprob state` показує Local `Active` і Peer `Standby` (`Cluster Mode: High Availability (Active Up)`); `cphaprob -a if` підтверджує `UP` для всіх моніторених інтерфейсів і `Sync` на `eth3`; `cphaprob list` має нуль `problem` pnotes; `cphaprob syncstat` фіксує `0` втрачених пакетів синхронізації.',
      comparisonTable: {
        title: 'Порівняння режимів CCP і MAC-адресації в Check Point R82 ClusterXL',
        headers: ['Параметр', 'Механізм роботи', 'Сумісність із комутаторами', 'Діагностичний / аварійний ризик'],
        rows: [
          ['CCP `Multicast` (стандарт)', 'UDP/8116 на `01:00:5e:...`', 'Потребує пропускання незареєстрованого L2 mcast', 'Мовчазне блокування ACI/EVPN/vSwitch спричиняє Split-Brain'],
          ['CCP `Broadcast`', 'UDP/8116 на `ff:ff:ff:ff:ff:ff`', 'Працює на практично всіх L2/віртуальних комутаторах', 'Мінімальний оверхед; трохи ширший L2-домен'],
          ['Virtual MAC (`VMAC` ON)', 'Спільний VIP MAC `00:1c:7f:...`', 'Усуває затримку оновлення ARP на маршрутизаторах', 'Віртуальний комутатор має дозволяти переміщення MAC'],
          ['VMAC OFF (фізичний MAC)', 'Використовує MAC активного NIC + GARP', 'Проста сумісність на жорстких гіпервізорах', 'Хости, що ігнорують GARP, зависають до старіння ARP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Обидва учасники ClusterXL одночасно показують `Active` (`cphaprob state` відображає лише Local `Active`, а Peer — `Down` чи відсутній)',
          causes: [
            'Кадри CCP UDP/8116 Multicast блокуються комутатором/vSwitch (IGMP snooping без querier, фільтр портів або невідповідність Sync VLAN), через що шлюзи не бачать одне одного, хоча зовнішні порти підняті.'
          ],
          resolution: [
            'Запустіть `tcpdump -nni <sync_if> port 8116` одночасно на ОБОХ шлюзах, щоб перевірити доставку CCP-пакетів.',
            'Перевірте Sync VLAN/MTU і перемкніть CCP на `Broadcast` (`cphaconf set_ccp broadcast`) на ОБОХ вузлах, якщо фабрика фільтрує multicast.'
          ]
        },
        {
          symptom: 'Перемикання з GW-1 на GW-2 відбувається швидко, проте довгі TCP-сесії SSH або баз даних миттєво розриваються',
          causes: [
            'Інтерфейс State Sync перевантажений або менший MTU відкидав пакети синхронізації (`cphaprob syncstat` показує зростання `lost` / `sync errors`), або SmartConsole виключив певні сервіси зі State Sync.'
          ],
          resolution: [
            'Перевірте `cphaprob syncstat` і `fw ctl pstat` на втрати синхронізації або помилки шаблонів SecureXL.',
            'Виділіть для Sync окремий неперевантажений інтерфейс (`MTU >= data_MTU + 100`) і перевірте прапорець `Enable State Synchronization` в об’єкті кластера.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ввімкнення IGMP Snooping на корпоративному комутаторі без IGMP Querier може загнати Check Point ClusterXL у стан `Active/Active` split-brain?',
          a: 'CCP Multicast у Check Point надсилає кадри на link-local multicast MAC `01:00:5e:...` БЕЗ генерації звітів IGMP Membership Report! Комутатори з IGMP Snooping відкидають мультикаст-трафік до портів, що не надіслали IGMP Join — позбавляючи вузли сигналів CCP, через що кожен шлюз вважає партнера мертвим і просувається в `Active`. Перемикання на `CCP Broadcast` (`cphaconf set_ccp broadcast`) або вимкнення IGMP snooping на Sync VLAN усуває проблему.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку першу послідовність команд потрібно виконати, коли оператор повідомляє: «Standby Check Point несподівано перехопив роль Active, а старий Active показує `Ready` або `Down`»?',
          a: 'Негайно виконайте `cphaprob state`, `cphaprob -a if` і `cphaprob list` на ОБОХ вузлах. `cphaprob list` одразу вкаже точний проблемний `pnote` (наприклад `Interface Active Check`, `fwd`, `routed` або скрипт моніторингу), а `cphaprob -a if` покаже, який саме фізичний або VLAN-інтерфейс втратив лінк чи проходження CCP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Діагностика ClusterXL CCP та `pnote` failover у Gaia/SmartConsole',
        objectives: [
          'Перевірити `cphaprob state`, `cphaprob -a if`, `cphaprob list` і `cphaprob syncstat` у 2-вузловому кластері.',
          'Виконати планове переведення через `clusterXL_admin down -p` із контролем збереження TCP-сесій.'
        ],
        steps: [
          'Зафіксуйте базові показники `cphaprob state`, `cphaprob list` і `cphaprob syncstat` на обох вузлах; перехопіть UDP/8116 CCP на Sync-інтерфейсі через `tcpdump`.',
          'Відкрийте довгу SSH/HTTPS-сесію через VIP кластера, виконайте `clusterXL_admin down -p` на Active і переконайтеся у переході ролі без розриву з’єднання.',
          'Виконайте `clusterXL_admin up -p` для повернення готовності Standby та перевірте `cphaprob state` (`Active` / `Standby`).'
        ]
      }
    },
    {
      title: 'Check Point R81.20/R82 ClusterXL High Availability, CCP Broadcast/Multicast, synchronizacja stanu i triaż Split-Brain przez `cphaprob`',
      designBrief: 'Wyeliminuj stany split-brain w ClusterXL i zrywanie sesji TCP podczas przełączeń na bramach Check Point R81.20/R82 poprzez spójny tryb CCP Broadcast/Multicast, izolację sieci Sync, kontrolę SecureXL/pnote i diagnostykę `cphaprob`.',
      overview: 'Check Point ClusterXL zapewnia stanową wysoką dostępność (Active/Standby) oraz Load Sharing na bramach Gaia poprzez wymianę komunikatów Cluster Control Protocol (CCP, UDP 8116) i zmian tablic jądra (`fwha` / State Sync) po dedykowanym interfejsie Sync. W środowiskach produkcyjnych niemal każda awaria ClusterXL wynika z jednego z trzech błędów: przełączniki blokują CCP Multicast (`01:00:5e:...`), prowadząc do `Active/Active` split-brain; przeciążenie sieci Sync gubi synchronizację sesji SecureXL; lub błąd krytycznego procesu `pnote` (`cphaprob list`) wyzwala niespodziewane przełączenie.',
      keyConcepts: [
        {
          term: 'Cluster Control Protocol (CCP — UDP/8116) Multicast vs Broadcast',
          detail: 'Domyślnie ClusterXL wysyła CCP Multicast (bez-IGMP-owy MAC `01:00:5e:...` na UDP/8116) po Sync i monitorowanych interfejsach danych w celu kontroli sąsiada. Niektóre vSwitche, fabryki ACI/EVPN lub porty z IGMP Snooping bez Queriera odrzucają taki multicast — wprowadzając oba węzły w stan `Active` (split-brain), dopóki CCP nie zostanie przełączony na `Broadcast` (`cphaconf set_ccp broadcast`).'
        },
        {
          term: 'Synchronizacja stanu i SecureXL (`fwaccel`) Sync',
          detail: 'Węzeł Active replikuje wpisy tablicy połączeń jądra, translacje NAT, sesje VPN SA i szablony SecureXL do węzła Standby przez dedykowaną sieć Sync (nigdy nie łącz Sync z ciężkim ruchem użytkowników!). Podczas przełączenia zsynchronizowane sesje TCP przeżywają bez resetu.'
        },
        {
          term: 'Krytyczne komponenty (`pnotes`) i monitoring interfejsów',
          detail: 'ClusterXL nadzoruje demony wewnętrzne i kondycję interfejsów poprzez `pnotes` (`fwd`, `cphad`, `Interface Active Check`, `routed`, własne skrypty). Przejście dowolnego `pnote` w stan `problem` natychmiast wywołuje failover HA (`Active Attention -> Down`).'
        },
        {
          term: 'Virtual MAC (VMAC) vs Gratuitous ARP (GARP) przy failover',
          detail: 'Z włączonym VMAC (`Global Properties > ClusterXL > Use Virtual MAC`) ClusterXL przypisuje stały adres MAC klastra (`00:1c:7f:...`) dla VIP-ów, dzięki czemu tablice ARP routerów nie wymagają odświeżania — aktualizują się wyłącznie tablice CAM przełączników przez GARP. Bez VMAC przełączenie zależy od akceptacji GARP przez wszystkie hosty.'
        },
        {
          term: 'Mechanizm Split-Brain ClusterXL (`Active` + `Active`)',
          detail: 'Występuje, gdy Sync/CCP nie dociera między Member-A i Member-B, podczas gdy OBA węzły widzą monitorowane interfejsy zewnętrzne i wewnętrzne jako UP. Oba węzły jednocześnie ogłaszają wszystkie adresy VIP klastra, psując tablice CAM i zrywając niesymetryczne sesje.'
        }
      ],
      architectureDetails: [
        'Zasady projektowe interfejsu Sync: wydziel co najmniej 1–2 interfejsy L2 w bondzie (połączenie bezpośrednie lub izolowany VLAN) wyłącznie dla `Sync` (`1st Sync` + zapasowy `2nd Sync` w R81.20/R82) z MTU `>= data_MTU + 100` (Sync dodaje własny nagłówek!). Nigdy nie kieruj Sync przez pośrednie skoki routingu L3.',
        'Pułapka wywłaszczenia (Preemption) po powrocie węzła: w SmartConsole (`Cluster Object > ClusterXL and State Synchronization`) wyłączenie preemption (`Maintain current active cluster member`) zapobiega przedwczesnemu przejęciu ruchu przez powracającą bramę zanim zbiegną się sesje BGP/OSPF lub tunele VPN.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przełączaj `cphaconf set_ccp broadcast` ani ustawień VMAC w szczycie ruchu bez świadomości, że tryb CCP MUSI być identyczny na OBU członkach klastra jednocześnie (rozbieżność `broadcast` vs `multicast` powoduje natychmiastowy split-brain lub awarię!). Podobnie `clusterXL_admin down` bezpiecznie odciąża węzeł WYŁĄCZNIE po potwierdzeniu gotowości i pełnej synchronizacji peera (`cphaprob stat` + `cphaprob syncstat`). Nigdy nie wykonuj `cpstop` na Active przed sprawdzeniem Standby.',
        'Deterministyczny rollback: wykonaj kopię konfiguracji Gaia (`save config` + `show configuration > /var/tmp/gaia-baseline.txt`) oraz zapis rewizji polityki w SmartConsole przed edycją ClusterXL. Aby natychmiast cofnąć problematyczną zmianę CCP lub ręczne wyłączenie węzła, przywróć `cphaconf set_ccp multicast` na obu członkach, uruchom `clusterXL_admin up` lub zainstaluj poprzednią zweryfikowaną rewizję polityki w SmartConsole.'
      ],
      cliTitles: [
        'Weryfikacja stanu ClusterXL, interfejsów, synchronizacji i CCP na Check Point R82 (Gaia / Expert)',
        'Bezpieczne przełączenie CCP na Broadcast oraz kontrolowane odciążenie aktywnego członka'
      ],
      expected: 'Simulated evidence (offline lab model): `cphaprob state` wykazuje Local `Active` oraz Peer `Standby` (`Cluster Mode: High Availability (Active Up)`); `cphaprob -a if` pokazuje wszystkie monitorowane interfejsy `UP` i `Sync` na `eth3`; `cphaprob list` zgłasza zero `problem` pnotes; `cphaprob syncstat` notuje `0` utraconych pakietów sync.',
      comparisonTable: {
        title: 'Porównanie trybów CCP i adresacji MAC w Check Point R82 ClusterXL',
        headers: ['Ustawienie', 'Mechanizm działania', 'Zgodność z siecią / przełącznikami', 'Ryzyko diagnostyczne / awarii'],
        rows: [
          ['CCP `Multicast` (domyślny)', 'UDP/8116 na `01:00:5e:...`', 'Wymaga przekazywania niezarejestrowanego mcast L2', 'Ciche wycięcie w ACI/EVPN/vSwitch wywołuje Split-Brain'],
          ['CCP `Broadcast`', 'UDP/8116 na `ff:ff:ff:ff:ff:ff`', 'Działa na niemal każdym przełączniku L2 i vSwitchu', 'Minimalny narzut; nieco szersza domena rozgłoszeniowa'],
          ['Virtual MAC (`VMAC` ON)', 'Wspólny MAC VIP `00:1c:7f:...`', 'Eliminuje opóźnienia odświeżania ARP na routerach', 'Przełącznik wirtualny musi akceptować migrację MAC'],
          ['VMAC OFF (fizyczny MAC)', 'Używa MAC aktywnej karty + GARP', 'Prosta obsługa na restrykcyjnych hypervisorach', 'Hosty ignorujące GARP tracą ruch do wygaśnięcia ARP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oba węzły ClusterXL raportują jednocześnie `Active` (`cphaprob state` pokazuje tylko Local `Active`, a Peer jest `Down` lub nieobecny)',
          causes: [
            'Ramki CCP UDP/8116 Multicast są blokowane na przełączniku Sync/danych (IGMP snooping bez queriera, filtr vSwitcha lub zły VLAN), przez co obie bramy nie widzą się nawzajem mimo aktywnych łączy zewnętrznych.'
          ],
          resolution: [
            'Uruchom `tcpdump -nni <sync_if> port 8116` równocześnie na OBU bramach, aby sprawdzić, czy docierają pakiety CCP od partnera.',
            'Zweryfikuj trunkowanie i MTU Sync VLAN-u oraz przełącz tryb CCP na `Broadcast` (`cphaconf set_ccp broadcast`) na OBU członkach, jeśli fabryka filtruje multicast.'
          ]
        },
        {
          symptom: 'Przełączenie roli z GW-1 na GW-2 trwa ułamek sekundy, ale długotrwałe sesje SSH i bazodanowe natychmiast się zrywają',
          causes: [
            'Interfejs State Sync był wysycony lub mniejsze MTU odrzucało pakiety synchronizacji (`cphaprob syncstat` pokazuje rosnące `lost` / `sync errors`), bądź SmartConsole wyłączył dane usługi ze State Sync.'
          ],
          resolution: [
            'Sprawdź `cphaprob syncstat` i `fw ctl pstat` pod kątem zrzutów sync lub błędów synchronizacji szablonów SecureXL.',
            'Wydziel dla Sync osobny nieprzeciążony interfejs (`MTU >= data_MTU + 100`) i zweryfikuj opcję `Enable State Synchronization` w obiekcie klastra.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie IGMP Snooping na przełączniku korporacyjnym bez IGMP Queriera może wprowadzić Check Point ClusterXL w stan `Active/Active` split-brain?',
          a: 'CCP Multicast w Check Point wysyła ramki na adresy link-local multicast MAC (`01:00:5e:...`) BEZ wysyłania raportów IGMP Membership Report! Przełączniki z aktywnym IGMP Snooping blokują ruch multicast do portów, które nie zgłosiły IGMP Join — odcinając heartbeat CCP między członkami klastra, przez co każdy z nich uznaje partnera za martwego i awansuje na `Active`. Przełączenie na `CCP Broadcast` (`cphaconf set_ccp broadcast`) lub wyłączenie IGMP snooping na Sync VLAN rozwiązuje problem.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaką pierwszą sekwencję poleceń należy wykonać, gdy operator zgłasza: „Standby Check Point niespodziewanie przejął rolę Active, a pierwotny Active pokazuje `Ready` lub `Down`”?',
          a: 'Natychmiast wykonaj `cphaprob state`, `cphaprob -a if` oraz `cphaprob list` na OBU węzłach. `cphaprob list` precyzyjnie wskaże wadliwy `pnote` (np. `Interface Active Check`, `fwd`, `routed` albo skrypt monitorujący), natomiast `cphaprob -a if` ujawni, który monitorowany interfejs fizyczny/VLAN utracił link lub komunikację CCP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka ClusterXL CCP i przełączania `pnote` w Gaia/SmartConsole',
        objectives: [
          'Sprawdzić `cphaprob state`, `cphaprob -a if`, `cphaprob list` i `cphaprob syncstat` na dwuwęzłowym klastrze.',
          'Wykonać kontrolowane wyprowadzenie węzła przez `clusterXL_admin down -p` z weryfikacją ciągłości sesji TCP.'
        ],
        steps: [
          'Zapisz stan bazowy `cphaprob state`, `cphaprob list` i `cphaprob syncstat` na obu członkach; przechwyć ramki UDP/8116 CCP na interfejsie Sync przez `tcpdump`.',
          'Otwórz transfer SSH/HTTPS przez VIP klastra, uruchom `clusterXL_admin down -p` na węźle Active i potwierdź przejęcie roli oraz przetrwanie aktywnej sesji.',
          'Wykonaj `clusterXL_admin up -p`, aby przywrócić gotowość Standby i zweryfikuj `cphaprob state` (`Active` / `Standby`).'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 13: svc-checkpoint-maestro-vsx
  // =========================================================================
  regTopic(
    'services',
    'svc-checkpoint-maestro-vsx',
    {
      title: 'Check Point Maestro Hyperscale Orchestrator Security Groups проти віртуальних систем VSX та єдиного ланцюжка `fw monitor`',
      designBrief: 'Масштабуйте шлюзи Check Point горизонтально за допомогою Quantum Maestro Security Groups (SMO/BPE), ізолюйте багатоорендні контексти на VSX/VSNext і локалізуйте скидання пакетів між SecureXL та ядром через `fw monitor -F`.',
      overview: 'Корпоративні периметри та ядра ЦОД дедалі частіше переростають можливості 2-вузлових пар ClusterXL. Оркестратори Check Point Quantum Maestro (MHO-140/170/175) об’єднують до 52 модулів Security Gateway (SGM) в еластичні Security Groups (`SMO` Single Management Object) із апаратним L2/L4 розподілом потоків, тоді як VSX (і `VSNext` у R82) ділить фізичні шлюзи на ізольовані віртуальні системи (`VS`), віртуальні маршрутизатори й комутатори. Діагностика Maestro та VSX вимагає знання `asg`, хешування на SGM, контекстів `vsenv` і захоплення `fw monitor -F` без глобального вимкнення SecureXL.',
      keyConcepts: [
        {
          term: 'Архітектура Maestro Hyperscale Orchestrator (MHO) і SMO',
          detail: 'Подвійні комутатори MHO стоять перед модулями SGM, згрупованими у Security Groups (`SG1`). Усі SGM однієї групи мають єдину IP керування (`SMO`) і розподіляють потоки через безстановий 5-tuple хеш оркестратора з розподіленою синхронізацією стану між SGM (`Chassis` / `Site` Active/Active).'
        },
        {
          term: 'Подвійне резервування оркестраторів та BPE (Breakout Port Extender)',
          detail: 'Виробничий Maestro використовує два оркестратори (`MHO-1`, `MHO-2`), з’єднані лінками `Sync` і подвійними аплінками до кожного SGM (`eth1-X`, `eth2-X`), щоб збій оркестратора не ізолював SGM. MHO термінують зовнішні LAG-и й мапують фізичні порти в логічні інтерфейси Security Group.'
        },
        {
          term: 'VSX проти R82 VSNext (багатоорендні віртуальні системи)',
          detail: 'VSX ізолює таблиці маршрутизації, NAT, IPS та політики для кожної Virtual System (`VS0` керування/хост, `VS1` Corp, `VS2` PCI), з’єднаних віртуальними лінками `wrp` з Virtual Routers (`VR`). У R82 на Maestro/ElasticXL з’явився `VSNext` для масштабованої оркестрації багатьох VS.'
        },
        {
          term: 'SecureXL (`fwaccel`) проти ядра Firewall (`fw monitor` / `fwha`)',
          detail: 'Більшість усталених потоків Check Point оминають повільний шлях ядра `fw` через апаратне/програмне прискорення SecureXL (`fwaccel`). Застарілий `fw monitor` не бачить прискорених пакетів — у R81.20/R82 `fw monitor -F` (Unified Capture) і `cppcap` перехоплюють точки ланцюжка `i -> I -> o -> O` без вимкнення SecureXL!'
        }
      ],
      architectureDetails: [
        'Глобальна діагностика Maestro Security Group (`asg`): оскільки Security Group поводиться як єдиний логічний шлюз поверх кількох лез SGM, підключення по SSH до `SMO` дозволяє виконувати глобальні команди `g_all` / `asg` (`asg monitor`, `asg stat -v`, `asg diag verify`), перевіряючи статуси всіх SGM (`ACTIVE`/`STANDBY`), вибори SMO Master, режим розподілу і баланс CPU/пам’яті на кожному лезі.',
        'Асиметрія потоків у Dual-Site Maestro: при розтягуванні однієї Security Group на два ЦОД (Dual-Site Maestro) асиметричний вхід у DC1 та вихід у DC2 навантажують міжмайданчикові лінки MHO `Correction Layer` — тому потрібне точне узгодження маршрутизації або SNAT на майданчик.',
        'Передумови та попередження про операційний ризик: НІКОЛИ не виконуйте глобальне `fwaccel off` на навантаженій Maestro Security Group або високопродуктивному VSX-шлюзі лише заради збору `fw monitor`! Вимкнення SecureXL кидає 100% багатогігабітного трафіку на повільний шлях CPU (`fwk`), миттєво спричиняючи 100% завантаження ядер і втрати пакетів. Натомість використовуйте фільтрований `fw monitor -F "src,port,dst,port,proto"` або `fw ctl zdebug + drop` у межах `vsenv <vs_id>`. У VSX завжди перевіряйте активний контекст (`vsenv`) перед `fw unloadlocal` або правкою маршрутів — зміна у `VS0` зриває керування всіма віртуальними системами!',
        'Детермінований відкат: збережіть стан Maestro (`save config` + знімок `asg_info`) і ревізії політики SmartConsole перед додаванням/вилученням SGM або редагуванням топології VSX. Якщо оновлення SGM або пуш політики погіршують роботу Security Group, переведіть у стан `Admin Down` (`asg_blade_config` / `clusterXL_admin down`) ЛИШЕ проблемний SGM, дозволивши справним SGM узяти 100% навантаження, і відкотіть ревізію SmartConsole.'
      ],
      cliTitles: [
        'Діагностика Check Point R82 Maestro Security Group (`asg`) та віртуальних систем VSX (`vsenv`)',
        'Безпечне єдине захоплення ланцюжка (`fw monitor -F`) і трасування скидань ядра без вимкнення SecureXL'
      ],
      expected: 'Simulated evidence (offline lab model): `asg stat -v` показує всі SGM у стані `ACTIVE` з `100%` `System Health` та обраним SMO Master; `fwaccel stats -s` підтверджує `>90%` прискорених (`Accelerated`) пакетів; pcap-файл `fw monitor -F` фіксує проходження точок `i -> I -> o -> O` на власнику потоку SGM без вимкнення `fwaccel`.',
      comparisonTable: {
        title: 'Порівняння масштабованих та віртуалізованих архітектур Check Point',
        headers: ['Критерій', 'ClusterXL (2-Node HA)', 'Maestro Security Group (MHO)', 'VSX / VSNext Virtual Systems'],
        rows: [
          ['Горизонтальне масштабування', 'Макс. 2 шлюзи (Active/Standby або LS)', 'До 52 лез SGM під одним SMO', 'Логічна сегментація всередині 1–N шлюзів'],
          ['Розподіл потоків', 'Увесь трафік через Active (HA)', 'Безстановий L2/L4 хеш MHO між SGM', 'Окремі політики, NAT і маршрути на кожну VS'],
          ['Об’єкт керування', '1 об’єкт кластера + 2 учасники', '1 єдиний Single Management Object (`SMO`)', 'Хост (`VS0`) + віртуальні системи (`VS1..VSN`)'],
          ['Контекст діагностики', '`cphaprob` + `fw ctl` на кожному вузлі', '`asg monitor` / `g_all` по всіх SGM', '`vsenv <id>` перед `fw`/`ip route`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Трафік через 4-модульну Maestro Security Group зникає, хоча `fwaccel stat` і логи на SGM 1_1 виглядають чистими',
          causes: [
            'Інженер перевіряв лише SGM 1_1, тоді як 5-tuple хеш MHO спрямував проблемний потік на SGM 1_3, АБО SGM 1_3 не пройшов внутрішню перевірку `asg diag verify` чи пропустив синхронізацію політики.'
          ],
          resolution: [
            'Виконайте `asg monitor` і `asg stat -v`, щоб переконатися, що ВСІ SGM перебувають у `ACTIVE` та мають ідентичну ревізію політики (`g_all fw stat`).',
            'Використайте `g_all fw ctl zdebug + drop | grep <ip>`, щоб знайти точний SGM, який обробляє цей 5-tuple, і прочитати причину скидання.'
          ]
        },
        {
          symptom: '`fw monitor` на шлюзі VSX захоплює НУЛЬ пакетів для активної HTTPS-сесії, на яку скаржаться користувачі',
          causes: [
            'Інженер залишився у контексті `VS0` замість переходу через `vsenv <vs_id>`, АБО трафік прискорюється SecureXL (`fwaccel`) і вимагає `fw monitor -F`.'
          ],
          resolution: [
            'Виконайте `vsx stat -v` для визначення ID потрібної Virtual System, перейдіть у неї (`vsenv <vs_id>`) і зніміть трафік через `fw monitor -F "<src>,0,<dst>,443,6"` (або `cppcap`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому запуск `fwaccel off` під час живого інциденту на Check Point може перетворити локальний збій одного потоку на повне падіння шлюзу?',
          a: '`fwaccel off` вимикає апаратне/PPA прискорення SecureXL на всьому шлюзі (або VS), переводячи 100% багатогігабітних потоків — включно з резервним копіюванням і VPN-тунелями — на повільний шлях ядерних процесів (`fwk`). CPU миттєво заповнюється на 100%, скидаючи живі сесії та heartbeat кластера. Використовуйте фільтрований `fw monitor -F` або `fw ctl zdebug + drop` без вимкнення SecureXL.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому операційна перевага Maestro Security Groups (`SMO`) над об’єднанням кількох незалежних пар ClusterXL за зовнішнім маршрутизатором ECMP?',
          a: 'Зовнішній ECMP-маршрутизатор не забезпечує синхронізацію станів між парами фаєрволів: при відмові або додаванні вузла перехешування ECMP розриває активні TCP-сесії. Оркестратори Maestro керують розподілом потоків (`SMO`), автоматично синхронізують таблиці станів і власність сесій між SGM, дозволяють еластично додавати леза (`auto-clone`) без простою та керуються як єдиний об’єкт у SmartConsole.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Трасування ланцюжка VSX (`fw monitor -F`) та аудит Maestro',
        objectives: [
          'Перевірити ізоляцію контекстів `vsenv` між двома Virtual Systems.',
          'Захопити точки `i -> I -> o -> O` за допомогою `fw monitor -F` при ввімкненому SecureXL.'
        ],
        steps: [
          'Виконайте `vsx stat -v` для перегляду активних VS і переконайтеся через `fwaccel stat`, що SecureXL активний.',
          'Перейдіть у цільовий VS (`vsenv 2`), запустіть `fw monitor -F "192.0.2.10,0,198.51.100.20,443,6"` та надішліть тестовий HTTPS-запит.',
          'Проаналізуйте позначки `i` (до вхідної політики), `I` (після вхідної політики/NAT), `o` і `O` та переконайтеся у відсутності скидань у `fw ctl zdebug + drop`.'
        ]
      }
    },
    {
      title: 'Check Point Maestro Hyperscale Orchestrator Security Groups vs VSX Virtual Systems i jednolity łańcuch `fw monitor`',
      designBrief: 'Skaluj bramy Check Point poziomo dzięki Quantum Maestro Security Groups (SMO/BPE), izoluj środowiska wielodostępne na VSX/VSNext oraz lokalizuj zrzuty pakietów między SecureXL a jądrem przy użyciu `fw monitor -F`.',
      overview: 'Korporacyjne bramy brzegowe i rdzenie centrów danych coraz częściej przerastają możliwości dwuwęzłowych par ClusterXL. Orkiestratory Check Point Quantum Maestro (MHO-140/170/175) łączą do 52 modułów Security Gateway (SGM) w elastyczne Security Groups (`SMO` Single Management Object) ze sprzętową dystrybucją L2/L4, natomiast VSX (oraz `VSNext` w R82) dzieli bramy na izolowane Virtual Systems (`VS`), routery wirtualne i przełączniki. Diagnostyka Maestro i VSX wymaga znajomości `asg`, haszowania na SGM, kontekstów `vsenv` i przechwytywania `fw monitor -F` bez globalnego wyłączania SecureXL.',
      keyConcepts: [
        {
          term: 'Architektura Maestro Hyperscale Orchestrator (MHO) i SMO',
          detail: 'Podwójne przełączniki MHO stoją przed modułami SGM zgrupowanymi w Security Groups (`SG1`). Wszystkie SGM w grupie dzielą jedno IP zarządzające (`SMO`) i dystrybuują ruch przez bezstanowe haszowanie 5-krotki z rozproszoną synchronizacją stanu między SGM (`Chassis` / `Site` Active/Active).'
        },
        {
          term: 'Redundancja dwóch orkiestratorów i BPE (Breakout Port Extender)',
          detail: 'Produkcyjny Maestro wdraża dwa MHO (`MHO-1`, `MHO-2`) połączone łączami `Sync` i podwójnymi uplinkami do każdego SGM (`eth1-X`, `eth2-X`), dzięki czemu awaria orkiestratora nie odcina żadnego modułu SGM. MHO kończą zewnętrzne porty LAG i mapują je na logiczne interfejsy Security Group.'
        },
        {
          term: 'VSX vs R82 VSNext (wielodostępne systemy wirtualne)',
          detail: 'VSX izoluje tablice routingu, NAT, IPS i pakiety polityk na każdy Virtual System (`VS0` host zarządzający, `VS1` Corp, `VS2` PCI) łączony wirtualnymi łączami `wrp` z Virtual Routers (`VR`). W R82 na platformach Maestro/ElasticXL `VSNext` wprowadza skalowalną orkiestrację wielu VS.'
        },
        {
          term: 'SecureXL (`fwaccel`) vs jądro Firewall (`fw monitor` / `fwha`)',
          detail: 'Większość nawiązanych sesji Check Point omija wolną ścieżkę jądra `fw` dzięki akceleracji SecureXL (`fwaccel`). Klasyczny `fw monitor` pomija pakiety akcelerowane — w R81.20/R82 polecenia `fw monitor -F` (Unified Capture) oraz `cppcap` przechwytują punkty `i -> I -> o -> O` bez wyłączania SecureXL!'
        }
      ],
      architectureDetails: [
        'Globalna diagnostyka Maestro Security Group (`asg`): ponieważ Security Group działa jak jedna brama rozpięta na wiele modułów SGM, połączenie SSH do `SMO` daje dostęp do globalnych poleceń `g_all` / `asg` (`asg monitor`, `asg stat -v`, `asg diag verify`) weryfikujących stany SGM (`ACTIVE`/`STANDBY`), wybór SMO Master, tryb dystrybucji oraz obciążenie CPU/RAM na każdym ostrzu.',
        'Pułapka asymetrii w Dual-Site Maestro: przy rozciągnięciu jednej Security Group na dwa centra danych (Dual-Site Maestro) asymetryczne wejście w DC1 i wyjście w DC2 obciąża łącza międzymiastowe MHO `Correction Layer` — wymagając starannego uzgodnienia routingu lub SNAT.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie wykonuj globalnego `fwaccel off` na obciążonej grupie Maestro Security Group ani wydajnej bramie VSX wyłącznie po to, aby uruchomić `fw monitor`! Wyłączenie SecureXL kieruje 100% wielogigabitowego ruchu na wolną ścieżkę CPU (`fwk`), błyskawicznie wysycając rdzenie i zrywając sesje. Stosuj wyłącznie filtrowany `fw monitor -F "src,port,dst,port,proto"` lub `fw ctl zdebug + drop` w obrębie `vsenv <vs_id>`. W VSX zawsze sprawdzaj kontekst (`vsenv`) przed `fw unloadlocal` czy zmianą tras — modyfikacja w `VS0` odcina zarządzanie wszystkimi VS!',
        'Deterministyczny rollback: zapisz konfigurację Maestro (`save config` + zrzut `asg_info`) oraz rewizje polityki SmartConsole przed zmianą liczby SGM lub topologii VSX. Jeśli aktualizacja SGM lub instalacja polityki pogarsza pracę grupy, wprowadź w stan `Admin Down` (`asg_blade_config` / `clusterXL_admin down`) WYŁĄCZNIE wadliwy SGM, aby zdrowe SGM przejęły 100% ruchu, i wycofaj rewizję SmartConsole.'
      ],
      cliTitles: [
        'Diagnostyka Check Point R82 Maestro Security Group (`asg`) i systemów wirtualnych VSX (`vsenv`)',
        'Bezpieczne jednolite przechwytywanie łańcucha (`fw monitor -F`) oraz zrzuty jądra bez wyłączania SecureXL'
      ],
      expected: 'Simulated evidence (offline lab model): `asg stat -v` pokazuje wszystkie SGM w stanie `ACTIVE` ze `100%` `System Health` i wybranym SMO Master; `fwaccel stats -s` raportuje `>90%` pakietów `Accelerated`; plik pcap z `fw monitor -F` rejestruje punkty łańcucha `i -> I -> o -> O` na obsługującym SGM bez zatrzymywania `fwaccel`.',
      comparisonTable: {
        title: 'Porównanie architektur skalowalnych i zwirtualizowanych Check Point',
        headers: ['Wymiar', 'ClusterXL (2-Node HA)', 'Maestro Security Group (MHO)', 'VSX / VSNext Virtual Systems'],
        rows: [
          ['Skalowanie poziome', 'Maks. 2 bramy (Active/Standby lub LS)', 'Do 52 modułów SGM pod jednym SMO', 'Logiczna segmentacja wewnątrz 1–N bram'],
          ['Dystrybucja ruchu', 'Cały ruch na Active (tryb HA)', 'Bezstanowy hash L2/L4 MHO na wszystkie SGM', 'Osobne polityki, NAT i routing per VS'],
          ['Obiekt zarządzania', '1 obiekt klastra + 2 członków', '1 obiekt Single Management Object (`SMO`)', 'Host (`VS0`) + obiekty wirtualne (`VS1..VSN`)'],
          ['Zakres diagnostyki', '`cphaprob` + `fw ctl` per węzeł', '`asg monitor` / `g_all` na ostrzach SGM', 'Kontekst `vsenv <id>` przed `fw`/`ip route`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ruch w 4-modułowej grupie Maestro Security Group ginie, mimo że `fwaccel stat` i logi na SGM 1_1 wyglądają poprawnie',
          causes: [
            'Administrator sprawdzał wyłącznie SGM 1_1, podczas gdy haszowanie 5-krotki MHO skierowało wadliwy przepływ na SGM 1_3, ALBO SGM 1_3 nie przeszedł wewnętrznej kontroli `asg diag verify` czy synchronizacji polityki.'
          ],
          resolution: [
            'Uruchom `asg monitor` i `asg stat -v`, aby potwierdzić status `ACTIVE` oraz identyczną rewizję polityki na WSZYSTKICH SGM (`g_all fw stat`).',
            'Użyj `g_all fw ctl zdebug + drop | grep <ip>`, aby zidentyfikować konkretny SGM obsługujący daną 5-krotkę i odczytać powód zrzutu.'
          ]
        },
        {
          symptom: '`fw monitor` na bramie VSX przechwytuje ZERO pakietów dla aktywnej sesji HTTPS zgłaszanej jako przerywana',
          causes: [
            'Administrator pozostał w kontekście `VS0` zamiast przełączyć się przez `vsenv <vs_id>`, ALBO ruch jest akcelerowany przez SecureXL (`fwaccel`) i wymaga jednolitego przechwytywania `fw monitor -F`.'
          ],
          resolution: [
            'Sprawdź ID docelowego Virtual System w `vsx stat -v`, przełącz kontekst przez `vsenv <vs_id>` i uruchom `fw monitor -F "<src>,0,<dst>,443,6"` (lub `cppcap`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wykonanie `fwaccel off` podczas incydentu na żywej bramie Check Point może zmienić problem jednego przepływu w całkowity paraliż zapory?',
          a: '`fwaccel off` wyłącza sprzętową/PPA akcelerację SecureXL na całej bramie (lub VS), spychając 100% wielogigabitowego ruchu — w tym backupy i tunele VPN — na wolną ścieżkę procesorów jądra (`fwk`). CPU natychmiast osiąga 100%, zrywając aktywne sesje i pakiety heartbeat klastra. Użyj filtrowanego `fw monitor -F` lub `fw ctl zdebug + drop` bez wyłączania SecureXL.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest przewaga operacyjna Maestro Security Groups (`SMO`) nad zestawieniem kilku par ClusterXL za zewnętrznym routerem ECMP?',
          a: 'Zewnętrzne routery ECMP nie synchronizują stanu zapory między niezależnymi parami — awaria lub dołożenie węzła przeliczające ECMP zrywa aktywne sesje TCP. Orkiestratory Maestro zarządzają dystrybucją przepływów (`SMO`), automatycznie synchronizują sesje między SGM, umożliwiają elastyczną rozbudowę bez przestojów (`auto-clone`) i prezentują jeden zunifikowany obiekt w SmartConsole.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie łańcucha VSX (`fw monitor -F`) i audyt zdrowia Maestro',
        objectives: [
          'Zweryfikować izolację kontekstów `vsenv` między dwoma Virtual Systems.',
          'Przechwycić punkty `i -> I -> o -> O` za pomocą `fw monitor -F` przy włączonym SecureXL.'
        ],
        steps: [
          'Uruchom `vsx stat -v`, aby wyświetlić aktywne VS i sprawdź w `fwaccel stat`, czy SecureXL działa.',
          'Przełącz się do docelowego VS (`vsenv 2`), uruchom `fw monitor -F "192.0.2.10,0,198.51.100.20,443,6"` i wyślij testowe żądanie HTTPS.',
          'Zbadaj znaczniki `i` (przed wejściem), `I` (po wejściu/NAT), `o` i `O` oraz potwierdź brak zrzutów w `fw ctl zdebug + drop`.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 14: svc-zscaler-zia-gre-ipsec
  // =========================================================================
  regTopic(
    'services',
    'svc-zscaler-zia-gre-ipsec',
    {
      title: 'Zscaler ZIA: перенаправлення GRE проти IKEv2 IPsec, Surrogate IP, винятки SSL-інспекції та порядок правил PAC',
      designBrief: 'Проєктуйте високопродуктивний вихід філій у ZIA через основний і резервний тунелі GRE або IKEv2 IPsec без NAT для клієнтських RFC 1918 (Surrogate IP), із винятками SSL-інспекції та коректним порядком обходу PAC.',
      overview: 'Спрямування корпоративного інтернет-трафіку філій через хмарні вузли Zscaler Internet Access (ZIA PSE / ZEN) усуває локальні проксі-сервери, але неправильний вибір тунелю, помилковий NAT, збої SSL-інспекції або невдалий порядок правил PAC швидко спричиняють інциденти. Старші SASE-архітектори повинні чітко розрізняти GRE (висока швидкість, потрібен статичний публічний IP без NAT, відкритий транспорт) та IKEv2 IPsec (працює за NAT, AES-GCM, обмежена пропускна здатність тунелю), правильно вмикати Surrogate IP, будувати винятки `Do Not Inspect` і проєктувати PAC-файли.',
      keyConcepts: [
        {
          term: 'Тунелі GRE проти IKEv2 IPsec до ZIA',
          detail: 'GRE забезпечує ~1 Гбіт/с+ на тунель (2 резервні тунелі до Primary/Secondary PSE = 2 Гбіт/с+) із мінімальним навантаженням CPU, але ВИМАГАЄ виділеної статичної публічної IP без проміжного NAT (`Protocol 47`). IKEv2 IPsec підтримує NAT-T (`UDP/4500`) та динамічні/FQDN peer ID (ідеально за NAT провайдера чи SD-WAN), маючи нижчу стелю швидкості на SA (~400 Мбіт/с–1 Гбіт/с).'
        },
        {
          term: 'Внутрішні IP без NAT і механізм Surrogate IP',
          detail: 'Щоб застосовувати персоналізовані політики до не-браузерних програм (SSH, thick clients, curl, оновлення ОС) у філіальному тунелі, НЕ виконуйте source-NAT адрес RFC 1918 перед входом у GRE/IPsec! Після одноразової браузерної автентифікації (SAML/Kerberos) ZIA прив’язує ім’я користувача до його внутрішньої IP (`Surrogate IP`) на заданий час простою — але НІКОЛИ не вмикайте Surrogate IP на спільних серверах Citrix/RDS VDI!'
        },
        {
          term: 'Архітектура SSL-інспекції та винятки для закріплених сертифікатів (Pinning)',
          detail: 'ZIA виступає прямим TLS MITM-проксі за допомогою корпоративного проміжного CA (розгорнутого на пристроях через MDM). Проте застосунки з certificate pinning (банкінг, агенти оновлень, критичні ендпоїнти Apple/M365, HIPAA) ламаються при розшифруванні — вимагаючи правил `Do Not Inspect` ВИЩЕ загального правила інспекції.'
        },
        {
          term: 'Порядок оцінки PAC-файлів і пріоритет Zscaler Client Connector (ZCC)',
          detail: 'PAC-скрипт (`FindProxyForURL`) виконується згори донизу та ЗУПИНЯЄТЬСЯ на ПЕРШОМУ `return` (`DIRECT` проти `PROXY <PSE>:80`). Розміщення `isInNet(..., "10.0.0.0", "255.0.0.0")` або `shExpMatch` НИЖЧЕ загального правила `PROXY` робить виняток мертвим кодом; водночас обходи Forwarding Profile у ZCC Tunnel 2.0 (`DTLS/TLS`) спрацьовують на рівні пакетів ще до браузерного PAC.'
        }
      ],
      architectureDetails: [
        'Асиметрія MTU для GRE/IPsec та TCP MSS: GRE додає 24–28 байт; IPsec ESP+NAT-T — 50–70+ байт. Оскільки філіальний маршрутизатор заганяє користувацький трафік у ZIA-тунелі поверх 1500-байтних інтернет-каналів, ЗАВЖДИ налаштовуйте `ip mtu 1400` (або `1376` для IPsec) І `ip tcp adjust-mss 1360` на тунельному інтерфейсі чи вхідному SVI — інакше фрагментовані пакети TLS ClientHello зависнуть на шляхах із забороною фрагментації DF.',
        'Гранулярність Location і Sub-Location у ZIA: в ZIA Admin Portal (`Administration > Location Management`) прив’яжіть публічні IP Primary + Secondary тунелів до Location, увімкніть `Enforce Authentication` + `Surrogate IP` ЛИШЕ на однокористувацьких підмережах (`Sub-Location: Corp-LAN`), а для термінальних серверів чи гостьового Wi-Fi створіть окремий `Sub-Location: VDI-Servers` із ВИМКНЕНИМ Surrogate IP.',
        'Передумови та попередження про операційний ризик: перед переведенням маршруту за замовчуванням (`0.0.0.0/0`) у тунелі ZIA GRE/IPsec переконайтеся, що: (1) публічні IP тунелів уже заведені в ZIA Admin Portal, (2) проміжний кореневий сертифікат ZIA додано в усі сховища довіри (включно з Python/Java/Git!), і (3) прописані явні `/32` маршрути до зовнішніх VIP ZIA PSE через фізичний шлюз провайдера — інакше тунель зациклиться сам у себе (recursive routing)!',
        'Детермінований відкат: тримайте локальний NAT/вихід через провайдера зі збільшеною метрикою (`ip route 0.0.0.0 0.0.0.0 <ISP_GW> 250`) або керуйте через PBR-перемикач. Якщо тунель ZIA флапає чи SSL-інспекція ламає бізнес-додаток, вимкніть PBR/інтерфейс `Tunnel` для повернення на локальний вихід АБО додайте верхнє правило `Do Not Inspect` у ZIA Admin Portal (`Policy > SSL Inspection`) і натисніть `Activate`.'
      ],
      cliTitles: [
        'Подвійні GRE-тунелі ZIA, маршрути до PSE без рекурсії та MSS Clamping на IOS-XE',
        'Порядок правил PAC-файлу ZIA та перевірка шляху й SSL-сертифіката з клієнта'
      ],
      expected: 'Simulated evidence (offline lab model): `show interface Tunnel100` підтверджує `Line protocol is up`, активні keepalive та `MSS 1360`; `curl -s https://ip.zscaler.com/` фіксує вихід через `Zscaler PSE` філіальної Location; `openssl s_client` повертає `Zscaler Intermediate Root CA` для інспектованих сайтів і оригінальний CA для `login.microsoftonline.com` (`Do Not Inspect`).',
      comparisonTable: {
        title: 'Порівняння методів перенаправлення трафіку в Zscaler ZIA',
        headers: ['Метод перенаправлення', 'Швидкість і сумісність із NAT', 'Атрибуція користувача', 'Оптимальний сценарій'],
        rows: [
          ['GRE Tunnel (`Proto 47`)', '~1 Гбіт/с+ на тунель; NAT ЗАБОРОНЕНО', 'Внутрішня IP без NAT + Surrogate IP', 'Офіси/HQ зі статичною публічною IP'],
          ['IKEv2 IPsec (`UDP/4500`)', '~400M–1G на SA; підтримує NAT-T та FQDN', 'Внутрішня IP без NAT + Surrogate IP', 'Філії за провайдерським NAT / SD-WAN'],
          ['Zscaler Client Connector (`ZCC`)', 'DTLS/TLS Tunnel 2.0 з пристрою', 'Нативна ідентичність пристрою/SAML на потік', 'Мобільні ноутбуки та Zero Trust endpoints'],
          ['PAC-файл (`Explicit Proxy`)', 'Лише HTTP/HTTPS (сліпий до іншого)', 'Browser cookie / Kerberos / NTLM', 'Сервери VDI (без Surrogate IP) або резерв']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Філіальний GRE-тунель до ZIA безперервно флапає (`Up -> Down -> Up`) одразу після спрямування `0.0.0.0/0` у `Tunnel100`',
          causes: [
            'Петля рекурсивної маршрутизації: маршрутизатор філії вивчив або спрямував зовнішню адресу призначення ZIA PSE (`165.225.240.10`) всередину самого `Tunnel100` замість фізичного шлюзу провайдера!'
          ],
          resolution: [
            'Додайте явні `/32` статичні маршрути для основного й резервного ZIA PSE VIP безпосередньо на фізичний наступний перехід ISP (`198.51.100.1`) та перевірте `show ip route 165.225.240.10`.'
          ]
        },
        {
          symptom: 'Користувачі спільного термінального сервера Citrix/AVD бачать чужі попередження про блокування категорій і переплутані імена в журналах вебтрафіку',
          causes: [
            '`Surrogate IP` увімкнено на Location/Sub-Location для багатокористувацького VDI/RDS сервера, через що кожна нова автентифікація прив’язувалася до всієї спільної IP-адреси сервера.'
          ],
          resolution: [
            'Винесіть підмережу серверів VDI/RDS в окремий ZIA Sub-Location із ВИМКНЕНИМ `Surrogate IP` (`Enforce Authentication` через cookie/Kerberos або ZCC VDI mode).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому не можна виконувати source-NAT клієнтських підмереж філії перед входом у ZIA GRE або IPsec тунель, якщо ввімкнено Surrogate IP?',
          a: 'Якщо маршрутизатор філії застосує PAT до 500 користувачів за однією адресою перед тунелем, ZIA бачитиме весь трафік із єдиної IP. При ввімкненому Surrogate IP кожен наступний користувач перезаписуватиме прив’язку IP-до-користувача — змішуючи політики DLP/URL та журнали аудиту. Збереження нативних RFC 1918 адрес дозволяє ZIA точно розрізняти кожну робочу станцію.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому розміщення винятку домену після `return "PROXY ..."` або масове використання `dnsResolve(host)` у PAC-файлі погіршують роботу користувачів?',
          a: 'PAC-файл виконується послідовно в JavaScript і припиняє роботу на ПЕРШОМУ спрацьованому `return` — тому будь-який обхід після catch-all правила ніколи не виконається. Крім того, виклик `dnsResolve(host)` на кожен URL змушує браузер робити синхронний блокуючий DNS-запит на клієнті до звернення на проксі; спершу перевіряйте рядкові `shExpMatch`/`dnsDomainIs`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Захист GRE від рекурсії, порядок PAC-правил та SSL-винятки ZIA',
        objectives: [
          'Підтвердити, що явні `/32` маршрути до PSE усувають рекурсивне падіння GRE.',
          'Перевірити порядок винятків PAC та різницю сертифікатів при `Inspect` і `Do Not Inspect`.'
        ],
        steps: [
          'Налаштуйте `Tunnel100` (`ip mtu 1400`, `ip tcp adjust-mss 1360`) та перевірте `show ip route <PSE_VIP>` через фізичний лінк ISP до увімкнення PBR для `0.0.0.0/0`.',
          'Перевірте логіку PAC-файлу для `app.internal.corp`, `login.microsoftonline.com` і `example.com` у тестовій утиліті `pactester`.',
          'Переконайтеся через `openssl s_client`, що винятки повертають оригінальний CA, а решта доменів — проміжний сертифікат Zscaler.'
        ]
      }
    },
    {
      title: 'Zscaler ZIA: przekierowanie GRE vs IKEv2 IPsec, Surrogate IP, wykluczenia inspekcji SSL i kolejność reguł PAC',
      designBrief: 'Projektuj wydajny ruch wychodzący oddziałów do ZIA poprzez redundantne tunele GRE lub IKEv2 IPsec z nienatowanymi adresami RFC 1918 (Surrogate IP), wyjątkami inspekcji SSL oraz deterministyczną kolejnością obejść w plikach PAC.',
      overview: 'Kierowanie ruchu internetowego oddziałów przez chmurowe węzły Zscaler Internet Access (ZIA PSE / ZEN) eliminuje lokalne serwery proxy, lecz zły dobór protokołu tunelu, przedwczesny NAT, błędy inspekcji SSL albo zła kolejność reguł PAC szybko wywołują awarie. Starsi architekci SASE muszą rozróżniać GRE (wysoka przepustowość, wymagany stały publiczny IP bez NAT, brak szyfrowania) od IKEv2 IPsec (działa za NAT, AES-GCM, niższy limit pasma per tunel), bezpiecznie używać Surrogate IP, konfigurować wyjątki `Do Not Inspect` i pisać pliki PAC.',
      keyConcepts: [
        {
          term: 'Tunelowanie GRE vs IKEv2 IPsec do ZIA',
          detail: 'GRE zapewnia ~1 Gb/s+ na tunel (2 redundantne tunele do Primary/Secondary PSE = 2 Gb/s+) przy niskim narzucie CPU, ale WYMAGA dedykowanego stałego publicznego IP bez pośredniego NAT (`Protocol 47`). IKEv2 IPsec obsługuje NAT-T (`UDP/4500`) oraz dynamiczne/FQDN peer ID (idealny za NAT operatora lub SD-WAN) przy niższym limicie na SA (~400 Mb/s–1 Gb/s).'
        },
        {
          term: 'Nienatowane źródłowe adresy prywatne i Surrogate IP',
          detail: 'Aby stosować polityki użytkowników w aplikacjach nieprzeglądarkowych (SSH, aplikacje desktopowe, curl, aktualizacje) przez tunel oddziałowy, NIE wykonuj source-NAT adresów RFC 1918 przed tunelem GRE/IPsec! Po jednorazowym logowaniu w przeglądarce (SAML/Kerberos) ZIA wiąże nazwę użytkownika z jego wewnętrznym IP (`Surrogate IP`) na czas bezczynności — NIGDY jednak nie włączaj Surrogate IP na współdzielonych serwerach Citrix/RDS VDI!'
        },
        {
          term: 'Architektura inspekcji SSL i wyjątki dla Certificate Pinning',
          detail: 'ZIA działa jako forward proxy TLS MITM z firmowym certyfikatem pośrednim CA (wdrażanym przez MDM). Aplikacje stosujące certificate pinning (bankowość, agenty chmurowe, krytyczne endpointy Apple/M365, HIPAA) przestają działać przy deszyfracji — wymagają uporządkowanych reguł `Do Not Inspect` PRZED ogólną regułą inspekcji.'
        },
        {
          term: 'Kolejność ewaluacji PAC i pierwszeństwo Zscaler Client Connector (ZCC)',
          detail: 'Skrypt PAC (`FindProxyForURL`) wykonuje się z góry na dół i KOŃCZY na PIERWSZYM napotkanym `return` (`DIRECT` vs `PROXY <PSE>:80`). Umieszczenie obejścia `isInNet` lub `shExpMatch` PONIŻEJ ogólnej reguły `PROXY` czyni wyjątek martwym kodem; ponadto profile ZCC Tunnel 2.0 (`DTLS/TLS`) realizują obejścia na poziomie pakietów przed przeglądarkowym PAC.'
        }
      ],
      architectureDetails: [
        'Inżynieria MTU dla GRE/IPsec i TCP MSS: GRE dodaje 24–28 bajtów, a IPsec ESP+NAT-T 50–70+ bajtów. Ponieważ router oddziałowy kieruje ruch użytkowników do tuneli ZIA przez 1500-bajtowe łącza internetowe, ZAWSZE ustaw `ip mtu 1400` (lub `1376` dla IPsec) ORAZ `ip tcp adjust-mss 1360` na interfejsie tunelowym lub wejściowym SVI — inaczej pofragmentowane pakiety TLS ClientHello utkną na łączach blokujących fragmentację DF.',
        'Granulacja Location i Sub-Location w ZIA: w portalu ZIA (`Administration > Location Management`) przypisz publiczne IP tuneli Primary + Secondary do Location, włącz `Enforce Authentication` + `Surrogate IP` WYŁĄCZNIE dla podsieci jednoosobowych (`Sub-Location: Corp-LAN`), a dla serwerów terminalowych i Wi-Fi gości wydziel `Sub-Location: VDI-Servers` z WYŁĄCZONYM Surrogate IP.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed skierowaniem trasy domyślnej (`0.0.0.0/0`) w tunele ZIA GRE/IPsec potwierdź, że: (1) publiczne IP tuneli są zarejestrowane w portalu ZIA, (2) certyfikat pośredni ZIA jest zaufany we wszystkich magazynach (w tym Python/Java/Git!) oraz (3) dodano jawne trasy `/32` do publicznych VIP-ów ZIA PSE przez fizyczną bramę ISP — inaczej tunel zapętli się rekurencyjnie w samego siebie!',
        'Deterministyczny rollback: utrzymuj lokalne wyjście NAT/ISP z wyższą metryką (`ip route 0.0.0.0 0.0.0.0 <ISP_GW> 250`) lub przełącznik PBR. Jeśli tunel ZIA flappuje lub inspekcja SSL blokuje kluczową aplikację SaaS, wycofaj PBR / wyłącz interfejs `Tunnel`, przywracając ruch lokalny, ALBO dodaj najwyższy wyjątek `Do Not Inspect` w portalu ZIA (`Policy > SSL Inspection`) i kliknij `Activate`.'
      ],
      cliTitles: [
        'Podwójne tunele GRE ZIA, trasy do PSE bez rekurencji oraz MSS Clamping na IOS-XE',
        'Kolejność reguł PAC dla ZIA i weryfikacja trasy wyjścia oraz certyfikatu SSL na hoście'
      ],
      expected: 'Simulated evidence (offline lab model): `show interface Tunnel100` raportuje `Line protocol is up`, działające keepalive i `MSS 1360`; `curl -s https://ip.zscaler.com/` potwierdza wyjście przez `Zscaler PSE` przypisane do oddziału; `openssl s_client` wskazuje `Zscaler Intermediate Root CA` dla domen inspekcjonowanych oraz oryginalny CA dla `login.microsoftonline.com` (`Do Not Inspect`).',
      comparisonTable: {
        title: 'Porównanie metod przekierowania ruchu do Zscaler ZIA',
        headers: ['Metoda przekierowania', 'Przepustowość i wsparcie NAT', 'Atrybucja użytkownika', 'Najlepsze zastosowanie'],
        rows: [
          ['Tunel GRE (`Proto 47`)', '~1 Gb/s+ na tunel; NAT ZABRONIONY', 'Nienatowane IP wewnętrzne + Surrogate IP', 'Oddziały/HQ ze stałym publicznym IP'],
          ['IKEv2 IPsec (`UDP/4500`)', '~400M–1G na SA; wspiera NAT-T i FQDN', 'Nienatowane IP wewnętrzne + Surrogate IP', 'Oddziały za NAT operatora / SD-WAN'],
          ['Zscaler Client Connector (`ZCC`)', 'Tunel DTLS/TLS 2.0 na urządzeniu', 'Natywna tożsamość urządzenia/SAML na przepływ', 'Mobilne laptopy i endpointy Zero Trust'],
          ['Plik PAC (`Explicit Proxy`)', 'Tylko HTTP/HTTPS (ślepy na inne protokoły)', 'Cookie przeglądarki / Kerberos / NTLM', 'Serwery VDI (bez Surrogate IP) lub tryb awaryjny']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oddziałowy tunel GRE do ZIA nieustannie flappuje (`Up -> Down -> Up`) zaraz po skierowaniu `0.0.0.0/0` w `Tunnel100`',
          causes: [
            'Pętla routingu rekurencyjnego: router oddziałowy skierował docelowy publiczny adres IP węzła ZIA PSE (`165.225.240.10`) przez sam `Tunnel100` zamiast przez fizyczny interfejs ISP!'
          ],
          resolution: [
            'Dodaj jawne statyczne trasy `/32` dla głównego i zapasowego VIP-a ZIA PSE kierujące bezpośrednio na fizyczną bramę ISP (`198.51.100.1`) i zweryfikuj `show ip route 165.225.240.10`.'
          ]
        },
        {
          symptom: 'Użytkownicy współdzielonego serwera Citrix/AVD otrzymują cudze komunikaty blokad kategorii, a logi WWW pokazują błędne nazwy użytkowników',
          causes: [
            '`Surrogate IP` był włączony na Location/Sub-Location obejmującej wielodostępne hosty VDI/RDS, wiążąc ostatnio uwierzytelnionego użytkownika ze wspólnym adresem IP całego serwera.'
          ],
          resolution: [
            'Przenieś podsieci serwerów VDI/RDS do osobnej ZIA Sub-Location z WYŁĄCZONYM `Surrogate IP` (`Enforce Authentication` przez cookie/Kerberos lub ZCC VDI mode).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie wolno wykonywać source-NAT podsieci klienckich oddziału przed wejściem do tunelu ZIA GRE lub IPsec przy aktywnym Surrogate IP?',
          a: 'Jeśli router oddziałowy wykona PAT dla 500 stacji roboczych na jeden adres IP przed tunelem, ZIA zobaczy wszystkich 500 użytkowników z jednego adresu źródłowego. Przy włączonym Surrogate IP każde kolejne logowanie nadpisuje powiązanie IP-użytkownik — mieszając polityki DLP/URL oraz logi audytowe. Przekazanie oryginalnych prywatnych adresów RFC 1918 pozwala ZIA jednoznacznie identyfikować każdy punkt końcowy.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego umieszczenie wyjątku domeny za `return "PROXY ..."` lub nadużywanie `dnsResolve(host)` w pliku PAC obniża jakość pracy użytkowników?',
          a: 'Plik PAC wykonuje się sekwencyjnie w JavaScript i kończy działanie na PIERWSZEJ dopasowanej instrukcji `return` — przez co reguły obejścia poniżej catch-all nigdy się nie wykonają. Ponadto wywoływanie `dnsResolve(host)` dla każdego URL wymusza synchroniczne blokujące zapytanie DNS na urządzeniu przed przekazaniem żądania do proxy; najpierw sprawdzaj tekstowe `shExpMatch`/`dnsDomainIs`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ochrona GRE przed rekurencją, kolejność reguł PAC i wyjątki SSL w ZIA',
        objectives: [
          'Potwierdzić, że jawne trasy `/32` do PSE zapobiegają pętli rekurencyjnej tunelu GRE.',
          'Zweryfikować kolejność wyjątków PAC oraz różnicę certyfikatów przy `Inspect` vs `Do Not Inspect`.'
        ],
        steps: [
          'Skonfiguruj `Tunnel100` (`ip mtu 1400`, `ip tcp adjust-mss 1360`) i zweryfikuj w `show ip route <PSE_VIP>` wyjście przez fizyczny link ISP przed włączeniem PBR dla `0.0.0.0/0`.',
          'Przetestuj logikę PAC dla `app.internal.corp`, `login.microsoftonline.com` oraz `example.com` w narzędziu `pactester`.',
          'Sprawdź za pomocą `openssl s_client`, czy wykluczone domeny zwracają oryginalny CA, a pozostałe certyfikat pośredni Zscaler.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 15: svc-zscaler-zpa-appconnector
  // =========================================================================
  regTopic(
    'services',
    'svc-zscaler-zpa-appconnector',
    {
      title: 'Zscaler ZPA: архітектура брокера з вихідними App Connectors, Server Groups, подвійне шифрування та затримка мікротунелів',
      designBrief: 'Замініть застарілі VPN-концентратори з відкритими вхідними портами на вихідні групи App Connector ZPA, усуньте петлі маршруту мікротунелів через Private Service Edge і забезпечте узгоджений внутрішній DNS для Application Segments.',
      overview: 'Zscaler Private Access (ZPA) прибирає вхідні отвори на міжмережевих екранах та плоску IP-доступність корпоративних VPN за допомогою моделі брокера «зсередини назовні»: як Zscaler Client Connector (на ноутбуці), так і ZPA App Connectors (у AWS/Azure/ЦОД) встановлюють винятково вихідні TLS-з’єднання керування й даних до брокерів Zscaler Zero Trust Exchange. З’єднання зшивається лише після перевірки користувача, пристрою та прав доступу до конкретного додатка — всередині подвійного наскрізного TLS-шифрування (`Double Encryption`), де брокери Zscaler не бачать внутрішнього навантаження при використанні PKI замовника.',
      keyConcepts: [
        {
          term: 'Брокерна модель Inside-Out (нуль вхідних портів)',
          detail: 'App Connectors самі ініціюють виключно вихідні `TLS/443` сесії до ZPA Service Edges (нуль вхідного NAT чи правил брандмауера на периметрі ЦОД, повна невидимість інфраструктури зі сканувань). Користувачі підключаються через ZCC до найближчого ZPA Public Service Edge, який зшиває мікротунель.'
        },
        {
          term: 'Зв’язок Application Segment -> Server Group -> App Connector Group',
          detail: '`Application Segment` задає FQDN/IP і порти TCP/UDP (`erp.corp.internal:443`). Він прив’язується до `Server Group` (із `Dynamic Server Discovery` для розв’язання FQDN коннекторами або статичних серверів), яка посилається на одну чи кілька `App Connector Groups` у тій же мережевій зоні, що й сервери.'
        },
        {
          term: 'Подвійне шифрування (Double Encryption із PKI клієнта)',
          detail: 'Кожна сесія ZPA працює у двох вкладених шарах TLS: зовнішній транспортний TLS (ZCC <-> Broker та Broker <-> App Connector) плюс внутрішній наскрізний мікротунель TLS між ZCC та App Connector на основі корпоративного Enrollment/Signing CA замовника — унеможливлюючи перегляд приватного трафіку на брокерах Zscaler.'
        },
        {
          term: 'Затримка мікротунелю та ZPA Private Service Edge (PSE)',
          detail: 'Коли офісний працівник сидить поруч із локальним ЦОД, маршрут через хмарний ZPA Public Service Edge додає зайву WAN-петлю (`Клієнт -> Хмарний брокер -> Локальний Connector -> ERP`). Розгортання локального `ZPA Private Service Edge` на майданчику зшиває мікротунель локально за <2 мс із повним збереженням політик Zero Trust.'
        }
      ],
      architectureDetails: [
        'Dynamic Server Discovery проти мультирегіональних Server Groups: увімкнення `Dynamic Server Discovery` дозволяє ZPA обрати App Connector із найменшим RTT до розв’язаної IP-адреси — АЛЕ якщо `Server Group` об’єднує `US-East-Connectors` і `EU-West-Connectors` для загального шаблону `*.corp.internal`, європейський конектор може не мати доступу до американської підмережі! Суворо розмежовуйте Application Segments за регіональними Server Group + Connector Group (`>=2` конектори в групі для HA й почергового автооновлення).',
        'Розв’язання DNS у ZPA (`Синтетичний IP 100.64.0.0/16`): ZCC перехоплює DNS-запити до визначених FQDN Application Segment локально на ноутбуці та повертає синтетичний CGNAT IP (`100.64.x.x`) — користувач НІКОЛИ не дізнається реальну внутрішню IP ЦОД! Обраний App Connector виконує справжній DNS-пошук через свій `/etc/resolv.conf` безпосередньо перед відкриттям TCP-сокету до сервера.',
        'Передумови та попередження про операційний ризик: перед міграцією критичних додатків на ZPA переконайтеся, що кожна App Connector Group має: (1) >=2 конектори в різних зонах доступності (послідовне оновлення ОС/бінарника вимикає один конектор за раз!), (2) вихідний `TCP/443` БЕЗ SSL-інспекції (НІКОЛИ не розшифровуйте SSL-трафік ZPA App Connector до `*.private.zscaler.com` — ZPA використовує взаємний certificate pinning і MITM зламає реєстрацію!), та (3) доступ до коректного внутрішнього DNS.',
        'Детермінований відкат: зберігайте наявні маршрути VPN/прямого доступу в резерві чи тестових групах під час міграції. Щоб миттєво відкотити проблемний Application Segment у ZPA Admin Portal (`Resource Management > Application Management > Application Segments`), вимкніть проблемний FQDN/сегмент і переконайтеся, що ZCC звільнив синтетичне перехоплення `100.64.x.x` (`ipconfig /flushdns`).'
      ],
      cliTitles: [
        'Перевірка ZPA App Connector, виключення SSL-інспекції до брокера та навігація порталом ZPA',
        'Діагностика синтетичного IP клієнта (`100.64.x.x`), User Activity та логів ZPA LSS'
      ],
      expected: 'Simulated evidence (offline lab model): `systemctl status zpa-connector` показує `active (running)` із встановленими вихідними TLS-тунелями до двох ZPA-брокерів; `nslookup erp.corp.internal` на клієнті повертає синтетичний `100.64.2.15`; ZPA Diagnostics фіксує вибір `Connector-US-01` -> `10.50.10.25:443` (`Status: Open`), RTT `12 ms` та активне подвійне шифрування.',
      comparisonTable: {
        title: 'Порівняння моделей доступу Zscaler ZPA та класичного IPsec VPN',
        headers: ['Критерій', 'Класичний IPsec / SSL VPN', 'ZPA Public Service Edge', 'ZPA Private Service Edge (On-Prem)'],
        rows: [
          ['Зовнішня поверхня атаки', 'Публічний VPN VIP на TCP/UDP 443/500', 'Нуль вхідних портів (вихідний TLS)', 'Внутрішній/DMZ брокер (нуль публічних портів)'],
          ['Обсяг мережевого доступу', 'Тунель L3 IP; ризик латерального руху', 'Мікротунель лише до App/FQDN+Port (`100.64.x.x`)', 'Мікротунель лише до App/FQDN+Port'],
          ['Кампусна затримка (hairpin)', 'Локальна (при split) або через ЦОД', 'Клієнт -> Хмарний брокер -> Локальний Connector', 'Локальна <2 мс: Клієнт -> Локальний PSE -> Connector'],
          ['Приватність трафіку', 'Термінується на VPN-шлюзі', 'Подвійне шифрування (внутрішній TLS клієнта)', 'Подвійне шифрування + локальний шлях даних']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно розгорнутий ZPA App Connector лишається `Disconnected` / не проходить реєстрацію за корпоративним NGFW або ZIA',
          causes: [
            'Периметровий міжмережевий екран або ZIA SSL Inspection розшифровують вихідне з’єднання `TCP/443` конектора до хмарних брокерів ZPA, ламаючи взаємне закріплення сертифікатів.',
            'Або розбіжність годинника/NTP спричинила збій перевірки сертифіката TLS.'
          ],
          resolution: [
            'Додайте підмережу/IP App Connector до винятків SSL-інспекції (`Do Not Inspect` для `*.private.zscaler.com` / `*.zpath.net`) на периметрових NGFW та в ZIA.',
            'Перевірте синхронізацію NTP (`timedatectl status`) і перегляньте `journalctl -u zpa-connector`.'
          ]
        },
        {
          symptom: 'Користувачі отримують `Application Not Available` (`DNS_FAIL` у ZPA Diagnostics) ЛИШЕ тоді, коли ZPA обирає `Connector-Group-B`',
          causes: [
            'У `Server Group` увімкнено `Dynamic Server Discovery` одразу для Group A і Group B, але конектори в Group B використовують `/etc/resolv.conf` без внутрішньої зони або не мають правил фаєрвола до `10.50.10.25:443`.'
          ],
          resolution: [
            'Перевірте `dig +short <app_fqdn>` і `nc -zv <resolved_ip> <port>` безпосередньо з кожного App Connector у Group B.',
            'Від’єднайте Group B від цієї `Server Group`, якщо вона обслуговує інший регіон, або оновіть DNS/ACL для Group B.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Zscaler Client Connector повертає синтетичний IP із діапазону `100.64.0.0/16` для Application Segment ZPA замість реальної приватної адреси сервера?',
          a: 'Видача синтетичного CGNAT IP `100.64.x.x` приховує реальну IP-топологію ЦОД від кінцевих пристроїв, усуває конфлікти адрес, коли користувач підключається з домашніх чи партнерських мереж `192.168.x.x`/`10.x.x.x`, і дозволяє ZCC перехоплювати виключно дозволені FQDN+порти в мікротунель ZPA, тоді як остаточне DNS-розв’язання виконує App Connector усередині ЦОД.',
          difficulty: 'Principal'
        },
        {
          q: 'Як подвійне шифрування ZPA захищає приватний трафік навіть від власних хмарних брокерів Zscaler і що для цього потрібно?',
          a: 'ZPA встановлює зовнішні транспортні TLS-тунелі (Client -> Broker та Broker -> App Connector) для маршрутизації метаданих, а всередині них піднімає наскрізний внутрішній TLS-мікротунель безпосередньо між ZCC та App Connector. Завантаження власного корпоративного Enrollment/Signing Intermediate CA у ZPA гарантує, що ключі внутрішнього тунелю є лише в кінцевої точки та App Connector — роблячи вміст невидимим для брокерів Zscaler.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Трасування синтетичного DNS у ZPA, вибір App Connector та перевірка Double-TLS',
        objectives: [
          'Перевірити вихідну реєстрацію App Connector без SSL MITM.',
          'Простежити ланцюжок: синтетичний DNS `100.64.x.x` -> ZPA Broker -> DNS-пошук і TCP-з’єднання на App Connector.'
        ],
        steps: [
          'Перевірте `systemctl status zpa-connector` і `dig +short erp.corp.internal` безпосередньо на хості App Connector.',
          'На клієнті ZCC виконайте `nslookup erp.corp.internal` для підтвердження синтетичного `100.64.x.x` і відкрийте TCP/443.',
          'Змоделюйте збій DNS на Group B у ZPA Diagnostics (`User Activity` / схема LSS) і підтвердьте, що прив’язка Server Group виключно до здорової Group A повертає стабільний доступ.'
        ]
      }
    },
    {
      title: 'Zscaler ZPA: architektura brokera z wychodzącymi App Connectors, Server Groups, podwójne szyfrowanie i opóźnienia mikrotuneli',
      designBrief: 'Zastąp tradycyjne koncentratory VPN wystawiające porty wejściowe wychodzącymi grupami ZPA App Connector, wyeliminuj pętle opóźnień mikrotuneli przez Private Service Edge oraz zapewnij spójny wewnętrzny DNS dla Application Segments.',
      overview: 'Zscaler Private Access (ZPA) likwiduje otwarte porty przychodzące na zaporach oraz płaski dostęp IP korporacyjnych VPN dzięki architekturze brokera „od środka na zewnątrz”: zarówno Zscaler Client Connector (na laptopie), jak i ZPA App Connectors (w AWS/Azure/DC) nawiązują wyłącznie wychodzące połączenia TLS do brokerów Zscaler Zero Trust Exchange. Sesja jest łączona dopiero po weryfikacji tożsamości, stanu urządzenia i uprawnień do aplikacji — wewnątrz podwójnego szyfrowania TLS (`Double Encryption`), w którym brokerzy Zscaler nie mogą odszyfrować ładunku przy użyciu PKI klienta.',
      keyConcepts: [
        {
          term: 'Model brokera Inside-Out (zero portów przychodzących)',
          detail: 'App Connectory inicjują wyłącznie wychodzące sesje `TLS/443` do ZPA Service Edges (zero reguł przychodzących NAT lub zapory w centrach danych, pełna niewidoczność infrastruktury dla skanów). Użytkownicy łączą się przez ZCC do najbliższego ZPA Public Service Edge, który spina mikrotunel.'
        },
        {
          term: 'Powiązanie Application Segment -> Server Group -> App Connector Group',
          detail: '`Application Segment` definiuje nazwy FQDN/IP i porty TCP/UDP (`erp.corp.internal:443`). Wskazuje on na `Server Group` (z `Dynamic Server Discovery` dla rozwiązywania FQDN przez Connectory lub listą serwerów), która wiąże się z jedną lub wieloma `App Connector Groups` umieszczonymi blisko tych serwerów.'
        },
        {
          term: 'Podwójne szyfrowanie (Double Encryption z PKI klienta)',
          detail: 'Każda sesja ZPA działa w dwóch zagnieżdżonych warstwach TLS: zewnętrznym transporcie TLS (ZCC <-> Broker i Broker <-> App Connector) oraz wewnętrznym mikrotunelu end-to-end TLS między ZCC a App Connectorem z użyciem korporacyjnego Enrollment/Signing CA — chroniąc prywatne dane nawet przed brokerami Zscaler.'
        },
        {
          term: 'Opóźnienia mikrotunelu i ZPA Private Service Edge (PSE)',
          detail: 'Gdy pracownik w biurze łączy się z lokalnym centrum danych, ruch przez chmurowy ZPA Public Service Edge tworzy pętlę WAN (`Klient -> Chmurowy Broker -> Lokalny Connector -> ERP`). Wdrożenie lokalnego `ZPA Private Service Edge` w kampusie/DC spina mikrotunel lokalnie z opóźnieniem <2 ms przy zachowaniu pełnej polityki Zero Trust.'
        }
      ],
      architectureDetails: [
        'Dynamic Server Discovery vs wieloregionalne Server Groups: włączenie `Dynamic Server Discovery` pozwala ZPA wybrać App Connector o najniższym RTT do rozwiązanego IP — LECZ jeśli `Server Group` łączy `US-East-Connectors` i `EU-West-Connectors` pod szerokim wzorcem `*.corp.internal`, europejski konektor może nie mieć trasy do podsieci w USA! Ściśle przypisuj Application Segments do regionalnych Server Group + Connector Group (`>=2` konektory w grupie dla HA i płynnych autoaktualizacji).',
        'Rozwiązywanie DNS w ZPA (`Syntetyczny IP 100.64.0.0/16`): ZCC przechwytuje zapytania DNS dla FQDN z Application Segment lokalnie na laptopie i zwraca syntetyczny adres CGNAT (`100.64.x.x`) — użytkownik NIGDY nie otrzymuje prawdziwego prywatnego IP serwera! Wybrany App Connector wykonuje właściwe zapytanie DNS przez swój `/etc/resolv.conf` tuż przed otwarciem gniazda TCP do aplikacji.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed migracją krytycznych aplikacji do ZPA upewnij się, że każda App Connector Group ma: (1) >=2 konektory w różnych strefach/szafach (aktualizacje restartują pojedynczy konektor), (2) wychodzący `TCP/443` BEZ inspekcji SSL (NIGDY nie włączaj inspekcji SSL MITM dla ruchu ZPA App Connectorów do `*.private.zscaler.com` — ZPA stosuje wzajemny certificate pinning i MITM zerwie rejestrację!) oraz (3) dostęp do poprawnego wewnętrznego DNS.',
        'Deterministyczny rollback: w trakcie przełączania utrzymuj dotychczasowe trasy VPN/dostępu bezpośredniego w rezerwie lub dla grup pilotażowych. Aby natychmiast wycofać wadliwy Application Segment w portalu ZPA (`Resource Management > Application Management > Application Segments`), wyłącz problematyczny FQDN/segment i potwierdź zwolnienie syntetycznego przechwycenia `100.64.x.x` na kliencie (`ipconfig /flushdns`).'
      ],
      cliTitles: [
        'Weryfikacja ZPA App Connector, obejścia inspekcji SSL do brokera i nawigacja portalu ZPA',
        'Diagnostyka syntetycznego IP klienta (`100.64.x.x`), User Activity i logów ZPA LSS'
      ],
      expected: 'Simulated evidence (offline lab model): `systemctl status zpa-connector` zwraca `active (running)` z zestawionymi wychodzącymi tunelami TLS do dwóch brokerów ZPA; `nslookup erp.corp.internal` na stacji roboczej zwraca syntetyczny `100.64.2.15`; ZPA Diagnostics wykazuje wybór `Connector-US-01` -> `10.50.10.25:443` (`Status: Open`), RTT `12 ms` i aktywne podwójne szyfrowanie.',
      comparisonTable: {
        title: 'Porównanie modeli dostępu Zscaler ZPA i klasycznego IPsec VPN',
        headers: ['Wymiar', 'Klasyczny IPsec / SSL VPN', 'ZPA Public Service Edge', 'ZPA Private Service Edge (On-Prem)'],
        rows: [
          ['Ekspozycja na zaporze', 'Publiczny VIP VPN na TCP/UDP 443/500', 'Zero portów przychodzących (wychodzący TLS)', 'Lokalny broker DMZ (zero ekspozycji publicznej)'],
          ['Zakres dostępu sieciowego', 'Tunel L3 IP; ryzyko ruchu bocznego', 'Mikrotunel tylko dla App/FQDN+Port (`100.64.x.x`)', 'Mikrotunel tylko dla App/FQDN+Port'],
          ['Opóźnienie kampusowe (hairpin)', 'Lokalne (przy split) lub przez DC', 'Klient -> Chmurowy Broker -> Lokalny Connector', 'Lokalne <2 ms: Klient -> Lokalny PSE -> Connector'],
          ['Poufność ładunku', 'Odszyfrowane na bramie VPN', 'Podwójne szyfrowanie (wewnętrzny TLS klienta)', 'Podwójne szyfrowanie + lokalna ścieżka danych']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo wdrożony ZPA App Connector pozostaje w stanie `Disconnected` / nie rejestruje się za korporacyjnym NGFW lub ZIA',
          causes: [
            'Zapora brzegowa lub inspekcja SSL w ZIA deszyfrują wychodzące połączenie `TCP/443` App Connectora do chmurowych brokerów ZPA, łamiąc wzajemny certificate pinning.',
            'Lub rozjazd zegara/NTP powoduje błąd walidacji certyfikatu TLS.'
          ],
          resolution: [
            'Wyklucz podsieć/IP App Connectora z inspekcji SSL (`Do Not Inspect` dla `*.private.zscaler.com` / `*.zpath.net`) na zaporach brzegowych i w ZIA.',
            'Sprawdź synchronizację NTP (`timedatectl status`) oraz logi `journalctl -u zpa-connector`.'
          ]
        },
        {
          symptom: 'Użytkownicy otrzymują błąd `Application Not Available` (`DNS_FAIL` w ZPA Diagnostics) WYŁĄCZNIE wtedy, gdy ZPA kieruje sesję do `Connector-Group-B`',
          causes: [
            '`Server Group` ma włączone `Dynamic Server Discovery` dla obu grup A i B, lecz konektory w Group B wskazują w `/etc/resolv.conf` na DNS bez strefy wewnętrznej lub brakuje im reguł zapory do `10.50.10.25:443`.'
          ],
          resolution: [
            'Uruchom `dig +short <app_fqdn>` oraz `nc -zv <resolved_ip> <port>` bezpośrednio z każdego App Connectora w Group B.',
            'Odepnij Group B z tej `Server Group`, jeśli należy do odizolowanego regionu, lub popraw DNS/ACL dla Group B.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Zscaler Client Connector zwraca syntetyczny adres IP z puli `100.64.0.0/16` dla Application Segment w ZPA zamiast prawdziwego prywatnego IP serwera?',
          a: 'Zwracanie syntetycznego IP CGNAT `100.64.x.x` ukrywa rzeczywistą adresację centrum danych przed stacjami roboczymi, eliminuje kolizje adresów u użytkowników pracujących z domowych lub partnerskich podsieci `192.168.x.x`/`10.x.x.x` oraz pozwala ZCC przechwytywać wyłącznie dozwolone nazwy FQDN+porty do mikrotunelu ZPA, podczas gdy właściwe zapytanie DNS realizuje App Connector wewnątrz DC.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób Double Encryption w ZPA chroni prywatny ruch nawet przed własnymi brokerami chmurowymi Zscaler i co jest do tego wymagane?',
          a: 'ZPA buduje zewnętrzne tunele TLS (Klient -> Broker oraz Broker -> App Connector) do przesyłania metadanych routingu, a w nich ustanawia wewnętrzny mikrotunel end-to-end TLS bezpośrednio między ZCC a App Connectorem. Wgranie własnego korporacyjnego Enrollment/Signing Intermediate CA do ZPA gwarantuje, że klucze wewnętrznego szyfrowania posiadają wyłącznie endpoint i App Connector — czyniąc treść nieczytelną dla brokerów Zscaler.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie syntetycznego DNS w ZPA, wyboru App Connectora i Double-TLS',
        objectives: [
          'Zweryfikować wychodzącą rejestrację App Connectora bez SSL MITM.',
          'Prześledzić ścieżkę: syntetyczny DNS `100.64.x.x` -> Broker ZPA -> rozwikłanie DNS i połączenie TCP z App Connectora.'
        ],
        steps: [
          'Sprawdź `systemctl status zpa-connector` oraz `dig +short erp.corp.internal` bezpośrednio na hoście App Connectora.',
          'Na kliencie ZCC uruchom `nslookup erp.corp.internal`, aby potwierdzić syntetyczny adres `100.64.x.x` i przetestować TCP/443.',
          'Zasymuluj awarię DNS na Group B w ZPA Diagnostics (`User Activity` / schemat LSS) i potwierdź, że zawężenie Server Group wyłącznie do sprawnej Group A przywraca deterministyczny dostęp.'
        ]
      }
    }
  );

  // =========================================================================
  // SERVICES 16: svc-infoblox-nios-grid-dnssec
  // =========================================================================
  regTopic(
    'services',
    'svc-infoblox-nios-grid-dnssec',
    {
      title: 'Infoblox NIOS: Grid Master HA, Anycast BGP DNS/NTP, Split-Horizon Views, DHCP Failover і ротація ключів DNSSEC ZSK/KSK',
      designBrief: 'Побудуйте відмовостійкий корпоративний DDI на Infoblox NIOS 9.x із Grid Master HA + Grid Master Candidate, динамічним відкликанням Anycast BGP при збої `named`, впорядкованими Split-Horizon Views, DHCP Failover на TCP/647 і безпечною ротацією DNSSEC ZSK/KSK.',
      overview: 'Корпоративні сервіси DNS, DHCP та IPAM (DDI) підтримують кожну автентифікацію, SD-WAN і хмарне підключення; зупинка Infoblox NIOS паралізує розв’язання імен у всій компанії. Промислові архітектури NIOS 9.x поєднують Active/Passive Grid Master HA пару (плюс віддалений Grid Master Candidate `GMC` для DR), членів Grid, що анонсують Anycast-адреси DNS/NTP по BGP на LAN1/LAN2, впорядковані згори донизу Split-Horizon DNS Views (`Internal` проти `External`), асоціації DHCP Failover (`TCP/647`) у межах єдиного Network View та підпис DNSSEC на Grid Master із дотриманням часових вікон ротації ZSK/KSK.',
      keyConcepts: [
        {
          term: 'NIOS Grid Master HA та Grid Master Candidate (GMC)',
          detail: 'Grid Master (`GM`) володіє єдиною авторитативною базою даних Grid і передає зміни шифрованими Grid-тунелями (UDP/1194 + TCP/2114) до Grid Members. HA-пара перемикається через VRRP (`VIP` на LAN1); віддалений `GMC` отримує безперервні знімки бази і може бути підвищений (`set promote_master`) при втраті основного ЦОД.'
        },
        {
          term: 'Anycast BGP DNS/NTP та автоматичне відкликання маршрутів',
          detail: 'Члени Grid анонсують спільний Anycast `/32` loopback (`10.254.53.53/32`) у маршрутизатори ядра через BGP/OSPF ECMP. Критично важливо, що NIOS АВТОМАТИЧНО відкликає BGP-анонс Anycast при зупинці локального демона `named`/DNS — унеможливлюючи «чорну діру», коли мережева картка ще відповідає, а DNS-процес уже впав!'
        },
        {
          term: 'Split-Horizon DNS Views і пріоритет збігу (Precedence)',
          detail: 'NIOS оцінює DNS Views згори донизу за списками `Match Clients` (`Internal_LANs` -> `Internal` view; `any` -> `External` view). Розміщення надто широкого ACL (`any` чи `10.0.0.0/8`) нагорі перехоплює запити, призначені для специфічних нижчих view — віддаючи зовнішнім або філіальним клієнтам хибні приватні IP чи `NXDOMAIN`.'
        },
        {
          term: 'Асоціація DHCP Failover (TCP/647 і MCLT)',
          detail: 'Два члени NIOS обслуговують спільний діапазон IPv4 через Failover Association (синхронізація TCP/647, керування TCP/7911) у ТОМУ САМОМУ Network View. Maximum Client Lead Time (`MCLT`, зазвичай 3600с) визначає тривалість продовження оренди вцілілим вузлом перед переходом у Partner-Down — потребуючи `ip helper-address` на ОБИДВА сервери на кожному SVI.'
        },
        {
          term: 'Підпис DNSSEC на Grid Master та ротація ZSK/KSK (RFC 6781)',
          detail: 'У NIOS ЛИШЕ Grid Master може виступати первинним підписувачем зон DNSSEC (решта членів є вторинними). Ротація `ZSK` (Zone Signing Key, кожні 30–90 днів) використовує Pre-Publish, тримаючи старий і новий DNSKEY протягом `2x TTL`. Ротація `KSK` (Key Signing Key, раз на 1–2 роки) вимагає публікації нового `DS` у реєстратора ДО видалення старого KSK, інакше валідуючі резолвери видадуть `SERVFAIL`!'
        }
      ],
      architectureDetails: [
        'Прив’язка здоров’я Anycast BGP (`Grid > Member > Anycast`): ніколи не налаштовуйте статичні маршрути `/32` на маршрутизаторах ядра до VIP DNS Infoblox без перевірки стану процесу! Вбудований BGP Anycast у NIOS гарантує миттєве зняття `/32` маршруту при зависанні `named` чи під час оновлення (`Grid > Upgrade`), безшовно перенаправляючи 100% запитів на живі вузли.',
        'Розсинхронізація часу NTP та правило Network View у DHCP Failover: DHCP Failover (TCP/647) ламається (`Communications-Interrupted`), якщо різниця годинників між Primary та Secondary перевищує ~60 секунд або вузли належать до різних `Network Views`. Синхронізуйте всі члени Grid із Grid Master NTP та тримайте пару failover в одному Network View.',
        'Передумови та попередження про операційний ризик: НІКОЛИ не видаляйте старий `KSK` або запис `DS` у батьківській зоні під час ротації DNSSEC, доки `dig +dnssec <zone> DS` і `DNSKEY` не підтвердять поширення нового `DS` понад TTL батьківської зони — передчасне видалення старого KSK руйнує ланцюг довіри глобально (`SERVFAIL`). Підвищуючи `GMC` (`set promote_master`) під час DR, переконайтеся, що старий Grid Master ізольований чи вимкнений, щоб не отримати split-brain двох Grid Master!',
        'Детермінований відкат: створіть негайний резервний знімок БД Grid (`Grid > Grid Manager > Backup > Manual Backup`) перед підвищенням GMC, зміною порядку DNS Views або ротацією KSK. Для відкату проблемного порядку Views або Anycast-анонсу поверніть попередній порядок Views / вимкніть Anycast BGP на проблемному вузлі (`Grid > Grid Manager > Members > Edit > Anycast`) або відновіть файл `.bak` через `Grid > Backup`.'
      ],
      cliTitles: [
        'Діагностика Grid HA, Anycast BGP, NTP та DHCP Failover у Infoblox NIOS 9.x (CLI та WAPI REST)',
        'Валідація ланцюжка DNSSEC ZSK/KSK (`delv`/`dig`), Split-Horizon Views та `ip helper-address`'
      ],
      expected: 'Simulated evidence (offline lab model): `show status` показує `HA Status: Active` та `Grid Status: Online`; `show bgp summary` підтверджує анонс Anycast `/32` `10.254.53.53` до обох комутаторів ядра; `delv` повертає `fully validated` для ланцюжка DNSSEC (`RRSIG` + `KSK`/`ZSK` + `DS`); WAPI `/dhcp:failover` показує стан `NORMAL` на обох вузлах.',
      comparisonTable: {
        title: 'Механізми стійкості та ротації ключів Infoblox NIOS',
        headers: ['Рівень сервісу', 'Механізм HA / резервування', 'Детекція збою', 'Критична помилка експлуатації'],
        rows: [
          ['Grid Master', 'Active/Passive HA (VRRP) + віддалений `GMC`', 'VRRP + ручне/DR підвищення GMC', 'Split-brain двох Master, якщо старий GM увімкнеться'],
          ['Anycast DNS/NTP', 'NIOS BGP/OSPF `/32` Loopback ECMP', 'Автоматичне зняття маршруту при збої `named`/NTP', 'Статичні `/32` маршрути ллють запити на мертвий `named`'],
          ['DHCP Failover', 'Пара Primary/Secondary через `TCP/647`', '`MCLT` + стан `Partner-Down`', 'Зсув NTP >60с або один `ip helper-address` рве HA'],
          ['Ротація DNSSEC', 'Grid Master підписує `ZSK`/`KSK`', 'Pre-publish (`ZSK`) / Double-DS (`KSK`)', 'Видалення старого KSK до закінчення TTL `DS` -> `SERVFAIL`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зовнішні валідуючі резолвери (`1.1.1.1` / `8.8.8.8`) раптово видають `SERVFAIL` для `corp.example` одразу після ротації ключів DNSSEC у Infoblox',
          causes: [
            'Під час ротації `KSK` старий ключ KSK був видалений або прострочився до публікації нового запису `DS` у реєстратора та завершення кешування старого `DS` TTL.',
            'Або зсув часу на `Grid Master` чи збій ліцензії зірвали вчасне перепідписання `RRSIG` до завершення терміну дії підпису.'
          ],
          resolution: [
            'Виконайте `delv @1.1.1.1 corp.example A +rtrace` і `dig corp.example DS` + `dig corp.example DNSKEY`, щоб порівняти Key Tag у `DS` із поточними `KSK`.',
            'Негайно оновіть запис `DS` у реєстратора відповідно до активного KSK на Grid Master (або поверніть попередній KSK) та перевірте дати дійсності `RRSIG`.'
          ]
        },
        {
          symptom: 'DNS-запити до Anycast IP зазнають тайм-аутів у 50% філій, хоча `ping 10.254.53.53` із ядра відповідає успішно',
          causes: [
            'Процес `named` завис або зупинився на Member-2, проте мережевий стек ОС відповідав на ICMP, А маршрутизатори ядра використовували статичні ECMP `/32` маршрути замість NIOS BGP Anycast із відстеженням стану сервісу.'
          ],
          resolution: [
            'Перевірте `show bgp summary` і `show status` на Member-2; налаштуйте NIOS Anycast BGP (прив’язаний до здоров’я DNS-процесу) замість статичних маршрутів на маршрутизаторах ядра.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому маршрутизатори ядра повинні вивчати Anycast VIP DNS Infoblox динамічно через NIOS BGP/OSPF, а не через статичні `/32` маршрути ECMP?',
          a: 'За статичних `/32` ECMP-маршрутів маршрутизатор продовжуватиме слати UDP/53 запити на Member-2, доки мережева картка відповідає на ARP/ping — навіть якщо процес `named` впав, вичерпав пам’ять або оновлюється. NIOS Anycast BGP безпосередньо стежить за станом демонів DNS/NTP і миттєво відкликає `/32` анонс при збої `named`, переводячи запити на здорові вузли.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Infoblox вимагає, щоб саме Grid Master підписував зони DNSSEC, і що зламається при завчасному видаленні старого KSK під час ротації?',
          a: 'Grid Master зберігає головні приватні ключі (або клієнт HSM) для узгодженої генерації підписів `RRSIG` та їхнього розповсюдження на вторинні члени Grid. Якщо видалити старий KSK до того, як новий запис `DS` у реєстратора витіснить старі кешовані `DS` по всьому світу, валідуючі резолвери зі старим `DS` не зможуть перевірити новий `DNSKEY` і повернуть `SERVFAIL`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Аудит NIOS Grid WAPI, Split-Horizon Views і валідація DNSSEC через `delv`',
        objectives: [
          'Перевірити стан членів Grid і DHCP Failover через REST API WAPI.',
          'Переконатися у коректному пріоритеті Split-Horizon Views і цілісності ланцюжка DNSSEC `DS -> DNSKEY -> RRSIG`.'
        ],
        steps: [
          'Отримайте `/wapi/v2.12/member` і `/wapi/v2.12/dhcp:failover`, щоб підтвердити стан `NORMAL` і параметр MCLT.',
          'Надішліть тестові запити `dig` із внутрішнього й зовнішнього діапазонів, перевіряючи різні відповіді Split-Horizon Views.',
          'Виконайте `delv @10.254.53.53 app.corp.example A +rtrace` і звірте Key Tag активного KSK (прапорець `257`) із батьківським записом `DS`.'
        ]
      }
    },
    {
      title: 'Infoblox NIOS: Grid Master HA, Anycast BGP DNS/NTP, Split-Horizon Views, DHCP Failover i rotacja kluczy DNSSEC ZSK/KSK',
      designBrief: 'Zbuduj odporne korporacyjne DDI na Infoblox NIOS 9.x łączące Grid Master HA + Grid Master Candidate, dynamiczne wycofywanie tras Anycast BGP przy awarii `named`, uporządkowane Split-Horizon Views, DHCP Failover (TCP/647) oraz bezpieczną rotację kluczy DNSSEC ZSK/KSK.',
      overview: 'Korporacyjne usługi DNS, DHCP i IPAM (DDI) stanowią fundament każdego uwierzytelniania, SD-WAN oraz chmury; przestój Infoblox NIOS paraliżuje rozpoznawanie nazw w całej organizacji. Produkcyjne architektury NIOS 9.x łączą parę Active/Passive Grid Master HA (plus zdalny Grid Master Candidate `GMC` dla DR), węzły Grid ogłaszające pętle Anycast DNS/NTP przez BGP na LAN1/LAN2, ułożone od góry do dołu widoki Split-Horizon DNS (`Internal` vs `External`), pary DHCP Failover (`TCP/647`) w jednym Network View oraz podpisywanie DNSSEC na Grid Masterze z zachowaniem bezpiecznych okien rotacji ZSK/KSK.',
      keyConcepts: [
        {
          term: 'NIOS Grid Master HA i Grid Master Candidate (GMC)',
          detail: 'Grid Master (`GM`) utrzymuje jedyną autorytatywną bazę Grid do zapisu i replikuje zmiany szyfrowanymi tunelami Grid (UDP/1194 + TCP/2114) do węzłów Grid Members. Para HA przełącza się przez VRRP (`VIP` na LAN1); zdalny `GMC` otrzymuje ciągłe migawki bazy i może zostać awansowany (`set promote_master`) w przypadku utraty głównego DC.'
        },
        {
          term: 'Anycast BGP DNS/NTP i automatyczne wycofywanie tras',
          detail: 'Członkowie Grid rozgłaszają wspólne pętle Anycast `/32` (`10.254.53.53/32`) do routerów rdzeniowych przez BGP/OSPF ECMP. Kluczowe jest to, że NIOS AUTOMATYCZNIE wycofuje trasę BGP Anycast, gdy lokalny demon `named`/DNS przestanie działać — zapobiegając czarnym dziurom, w których interfejs OS jeszcze odpowiada, ale usługa DNS już nie żyje!'
        },
        {
          term: 'Split-Horizon DNS Views i kolejność dopasowania (Precedence)',
          detail: 'NIOS przetwarza DNS Views z góry na dół według list `Match Clients` (`Internal_LANs` -> widok `Internal`; `any` -> widok `External`). Umieszczenie zbyt szerokiej listy ACL (`any` lub `10.0.0.0/8`) na górze przechwytuje zapytania przeznaczone dla bardziej szczegółowych widoków poniżej — zwracając zewnętrznym lub oddziałowym klientom błędne prywatne IP lub `NXDOMAIN`.'
        },
        {
          term: 'Asocjacja DHCP Failover (TCP/647 i MCLT)',
          detail: 'Dwa serwery NIOS współdzielą zakres IPv4 przez Failover Association (synchronizacja TCP/647, sterowanie TCP/7911) w TYM SAMYM Network View. Maximum Client Lead Time (`MCLT`, typowo 3600s) ogranicza czas przedłużania dzierżaw przez ocalałego partnera przed przejęciem całej puli — wymagając konfiguracji `ip helper-address` do OBU peerów na każdym SVI.'
        },
        {
          term: 'Podpisywanie DNSSEC na Grid Masterze i rotacja ZSK/KSK (RFC 6781)',
          detail: 'W NIOS WYŁĄCZNIE Grid Master może pełnić rolę serwera głównego dla stref podpisanych DNSSEC (członkowie są serwerami zapasowymi). Rutynowa rotacja `ZSK` (Zone Signing Key, co 30–90 dni) używa Pre-Publish, utrzymując stary i nowy DNSKEY przez `2x TTL`. Rotacja `KSK` (Key Signing Key, co 1–2 lata) wymaga wgrania nowego rekordu `DS` u rejestratora PRZED usunięciem starego KSK, inaczej walidujące resolwery zwrócą `SERVFAIL`!'
        }
      ],
      architectureDetails: [
        'Integracja zdrowia Anycast BGP (`Grid > Member > Anycast`): nigdy nie konfiguruj statycznych tras `/32` na routerach rdzeniowych do VIP-ów DNS Infoblox bez powiązania z kondycją demona! Wbudowany Anycast BGP w NIOS wycofuje ogłoszenie `/32` natychmiast po awarii `named` lub w trakcie aktualizacji (`Grid > Upgrade`), bezprzerwowo kierując 100% zapytań do sprawnych węzłów.',
        'Rozjazd czasu NTP i zasada Network View dla DHCP Failover: DHCP Failover (TCP/647) ulega awarii (`Communications-Interrupted`), jeśli różnica zegarów między Primary a Secondary przekracza ~60 sekund lub serwery znajdują się w innych `Network Views`. Synchronizuj czas wszystkich węzłów Grid z Grid Master NTP i utrzymuj parę failover w jednym Network View.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie usuwaj aktywnego `KSK` ani rekordu `DS` w strefie nadrzędnej podczas rotacji DNSSEC, zanim `dig +dnssec <zone> DS` i `DNSKEY` nie potwierdzą rozpropagowania nowego `DS` poza TTL strefy nadrzędnej — przedwczesne usunięcie starego KSK zrywa łańcuch zaufania globalnie (`SERVFAIL`). Podczas awaryjnego awansu `GMC` (`set promote_master`) potwierdź wcześniejsze odłączenie lub wyłączenie pierwotnego Grid Mastera, aby uniknąć split-brain dwóch Grid Masterów!',
        'Deterministyczny rollback: wykonaj natychmiastową kopię bazy Grid (`Grid > Grid Manager > Backup > Manual Backup`) przed promocją GMC, zmianą kolejności DNS Views lub rotacją KSK. Aby wycofać wadliwy układ Views lub rozgłaszanie Anycast, przywróć kolejność Views / wyłącz Anycast BGP na wadliwym członku (`Grid > Grid Manager > Members > Edit > Anycast`) albo odtwórz plik `.bak` z `Grid > Backup`.'
      ],
      cliTitles: [
        'Diagnostyka Grid HA, Anycast BGP, NTP i DHCP Failover w Infoblox NIOS 9.x (CLI i WAPI REST)',
        'Walidacja łańcucha DNSSEC ZSK/KSK (`delv`/`dig`), Split-Horizon Views oraz `ip helper-address`'
      ],
      expected: 'Simulated evidence (offline lab model): `show status` potwierdza `HA Status: Active` i `Grid Status: Online`; `show bgp summary` wykazuje rozgłaszanie Anycast `/32` `10.254.53.53` do obu routerów rdzeniowych; `delv` potwierdza `fully validated` dla łańcucha DNSSEC (`RRSIG` + `KSK`/`ZSK` + `DS`); WAPI `/dhcp:failover` raportuje stan `NORMAL` po obu stronach.',
      comparisonTable: {
        title: 'Mechanizmy odporności i rotacji kluczy w Infoblox NIOS',
        headers: ['Warstwa usługi', 'Mechanizm HA / redundancji', 'Detekcja awarii', 'Krytyczna pułapka operacyjna'],
        rows: [
          ['Grid Master', 'Active/Passive HA (VRRP) + zdalny `GMC`', 'VRRP + ręczna/DR promocja GMC', 'Split-brain dwóch Masterów po powrocie starego GM'],
          ['Anycast DNS/NTP', 'NIOS BGP/OSPF `/32` Loopback ECMP', 'Auto-wycofanie trasy przy padzie `named`/NTP', 'Statyczne trasy `/32` kierują ruch w martwy `named`'],
          ['DHCP Failover', 'Para Primary/Secondary przez `TCP/647`', '`MCLT` + stan `Partner-Down`', 'Rozjazd NTP >60s lub pojedynczy `ip helper-address` zrywa HA'],
          ['Rotacja DNSSEC', 'Grid Master podpisuje `ZSK`/`KSK`', 'Pre-publish (`ZSK`) / Double-DS (`KSK`)', 'Usunięcie starego KSK przed wygaśnięciem TTL `DS` -> `SERVFAIL`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zewnętrzne walidujące resolwery DNS (`1.1.1.1` / `8.8.8.8`) zwracają `SERVFAIL` dla `corp.example` zaraz po rotacji kluczy DNSSEC w Infoblox',
          causes: [
            'Podczas rotacji `KSK` stary KSK został usunięty lub wygasł przed publikacją nowego rekordu `DS` u rejestratora i wygaśnięciem starego `DS` w cache.',
            'Lub dryf zegara na `Grid Master` czy problem licencji uniemożliwiły ponowne podpisanie `RRSIG` przed końcem ważności.'
          ],
          resolution: [
            'Uruchom `delv @1.1.1.1 corp.example A +rtrace` oraz `dig corp.example DS` + `dig corp.example DNSKEY`, aby porównać Key Tag z `DS` względem aktywnych `KSK`.',
            'Natychmiast zaktualizuj rekord `DS` u rejestratora pod aktywny KSK na Grid Masterze (albo przywróć poprzedni KSK) i zweryfikuj daty ważności `RRSIG`.'
          ]
        },
        {
          symptom: 'Zapytania Anycast DNS wykazują timeouty dla 50% oddziałów, mimo że `ping 10.254.53.53` z routerów rdzeniowych działa poprawnie',
          causes: [
            'Proces `named` zawiesił się lub zatrzymał na Member-2, podczas gdy stos sieciowy OS odpowiadał na ICMP, A routery rdzeniowe używały statycznych tras ECMP `/32` zamiast NIOS BGP Anycast z kontrolą stanu usługi.'
          ],
          resolution: [
            'Sprawdź `show bgp summary` i `show status` na Member-2; zastąp trasy statyczne na rdzeniu dynamicznym NIOS Anycast BGP powiązanym z kondycją procesu DNS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego routery rdzeniowe muszą uczyć się VIP-ów Anycast DNS Infoblox dynamicznie przez NIOS BGP/OSPF zamiast przez statyczne trasy ECMP `/32`?',
          a: 'Przy statycznych trasach `/32` ECMP router nadal wysyła zapytania UDP/53 do Member-2 tak długo, jak karta sieciowa odpowiada na ARP/ping — nawet gdy proces `named` uległ awarii, zabrakło mu pamięci lub trwa aktualizacja. NIOS Anycast BGP monitoruje bezpośrednio demony DNS/NTP i natychmiast wycofuje rozgłaszanie `/32` przy awarii `named`, przekierowując ruch do zdrowych członków Grid.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Infoblox wymaga, aby to Grid Master był głównym serwerem podpisującym strefy DNSSEC, i co psuje zbyt wczesne usunięcie starego KSK podczas rotacji?',
          a: 'Grid Master przechowuje autorytatywne klucze prywatne (lub połączenie z HSM) do spójnego generowania podpisów `RRSIG` i dystrybucji podpisanych stref do zapasowych członków Grid. Usunięcie starego KSK zanim nowy rekord `DS` u rejestratora zastąpi zbuforowane stare `DS` na świecie sprawia, że walidujące resolwery ze starym `DS` nie mogą zweryfikować nowego `DNSKEY` i odrzucają zapytania błędem `SERVFAIL`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt NIOS Grid WAPI, Split-Horizon Views i walidacja DNSSEC przez `delv`',
        objectives: [
          'Odpytać stan węzłów Grid oraz DHCP Failover za pomocą REST API WAPI.',
          'Zweryfikować pierwszeństwo dopasowania Split-Horizon Views oraz łańcuch zaufania DNSSEC `DS -> DNSKEY -> RRSIG`.'
        ],
        steps: [
          'Wywołaj `/wapi/v2.12/member` oraz `/wapi/v2.12/dhcp:failover`, aby potwierdzić status `NORMAL` i wartość MCLT.',
          'Wyślij testowe zapytania `dig` z zakresów wewnętrznych i zewnętrznych, potwierdzając różne odpowiedzi ze Split-Horizon Views.',
          'Uruchom `delv @10.254.53.53 app.corp.example A +rtrace` i dopasuj Key Tag aktywnego KSK (flaga `257`) do rekordu `DS` strefy nadrzędnej.'
        ]
      }
    }
  );
})();
