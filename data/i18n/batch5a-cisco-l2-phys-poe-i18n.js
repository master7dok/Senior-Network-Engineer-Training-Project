// Localized Batch 5A — Cisco Campus L2 Segmentation, Physical Media/Optics, Optical Link Budgets,
// IEEE 802.3bt PoE/StackPower & Industrial OT Switching (10 Principal/Senior Topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, interface names, units, protocol acronyms, and platform SKUs remain strictly in English.
// NEVER store cliConfigs[].code in i18n overlays (cliTitles only).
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

  // =========================================================================
  // CATEGORY & SUBCATEGORIES UNDER cisco
  // =========================================================================
  regCat(
    'cisco',
    'cisco-physical-poe-l2sec',
    {
      name: 'Кампусна L2-сегментація, фізична оптика, PoE та промислова OT-комутація',
      summary:
        'Сегментація VLAN/PVLAN/QinQ, DHCP Snooping/DAI/IPSG із тюнінгом для промислових PLC, Port-Security, мідні/mGig/SFP/QSFP28 трансивери, оптичні бюджети dB/dBm, проєктування IEEE 802.3bt PoE/StackPower та промислова OT-комутація.'
    },
    {
      name: 'Kampusowa segmentacja L2, warstwa optyczna, PoE i przełączanie OT',
      summary:
        'Segmentacja VLAN/PVLAN/QinQ, DHCP Snooping/DAI/IPSG z wyjątkami dla przemysłowych sterowników PLC, Port-Security, transceivery miedziane/mGig/SFP/QSFP28, budżety optyczne dB/dBm, planowanie IEEE 802.3bt PoE/StackPower oraz przełączanie w sieciach OT.'
    }
  );

  regSub(
    'cisco',
    'campus-l2-sec-ot',
    {
      name: 'VLAN, безпека першого кроку (FHS) та промислова OT-комутація',
      summary:
        'Корпоративна сегментація VLAN/PVLAN/QinQ, безпека VTPv3, DHCP Snooping/DAI/IPSG із винятками для PLC, Port-Security/Storm-Control, тріаж L1 проти черг буферів та кільця REP/MRP.'
    },
    {
      name: 'Sieci VLAN, bezpieczeństwo pierwszego skoku (FHS) i przełączanie OT',
      summary:
        'Korporacyjna segmentacja VLAN/PVLAN/QinQ, bezpieczeństwo VTPv3, DHCP Snooping/DAI/IPSG z wyjątkami dla PLC, Port-Security/Storm-Control, rozróżnianie błędów L1 od zrzutów buforów oraz pierścienie REP/MRP.'
    }
  );

  regSub(
    'cisco',
    'campus-optics-poe-power',
    {
      name: 'Фізичне середовище, оптичні бюджети та інженерія PoE / StackPower',
      summary:
        'Мідні кабелі/mGig/TDR, вибір SFP+/SFP28/QSFP28/DAC/AOC/FEC, математика оптичного бюджету dB/dBm, 802.3af/at/bt UPOE+, зниження потужності БЖ 115V/230V та StackPower N+1.'
    },
    {
      name: 'Media fizyczne, budżety optyczne oraz inżynieria PoE / StackPower',
      summary:
        'Okablowanie miedziane/mGig/TDR, dobór SFP+/SFP28/QSFP28/DAC/AOC/FEC, obliczenia budżetu optycznego dB/dBm, 802.3af/at/bt UPOE+, derating zasilaczy 115V/230V oraz StackPower N+1.'
    }
  );

  // =========================================================================
  // 1. c9k-sec-vlan-pvlan-qinq
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-sec-vlan-pvlan-qinq',
    {
      title: 'VLAN, Private VLAN (Isolated/Community/Promiscuous), QinQ та VTPv3 / SVI Autostate',
      designBrief:
        'Сегментуйте мультитенантні DMZ та кампусні лабораторії за допомогою Private VLAN, прозоро транспортуйте клієнтські VLAN крізь тунелі 802.1Q QinQ із запасом MTU +4 байти, усувайте перезапис бази VTPv1/v2 через VTPv3/Off та керуйте станами up/down SVI через autostate.',
      overview:
        'Відмови L2-сегментації рідко виникають через базове тегування 802.1Q — вони спалахують через приховані автомати стану, що тихо взаємодіють між комутаторами. Застарілі VTPv1/v2 зберігають базу VLAN у `vlan.dat` поза межами `running-config` і перезаписують весь кампус щоразу, коли підключається комутатор із вищим номером ревізії. Private VLAN (PVLAN) забезпечують ізоляцію всередині підмережі на спільних SVI, тунелювання 802.1Q (QinQ) додає 4-байтовий зовнішній тег S-VLAN, який ламає стандартні транки з 1500-байтовим MTU, а SVI `autostate` прив’язує доступність L3-інтерфейсу до портів у стані Spanning Tree Forwarding.',
      keyConcepts: [
        {
          term: 'Перезапис ревізії VTPv1/v2 проти `vtp mode off` / VTPv3 Primary Server',
          detail:
            'У режимах VTPv1/v2 Server/Client будь-який комутатор із тим самим іменем домену та вищим числом `Configuration Revision` синхронно замінює весь кампусний файл `vlan.dat`. Використовуйте `vtp mode off` (або `transparent`) на детермінованих кампусах Catalyst 9000, або впроваджуйте **VTPv3**, де ЛИШЕ один вручну підвищений `primary server` із прихованим/SHA-паролем може анонсувати визначення звичайного (1–1005), розширеного (1006–4094) діапазонів та Private VLAN.'
        },
        {
          term: 'Топологія Private VLAN (Primary, Isolated, Community та Promiscuous)',
          detail:
            'Primary VLAN розподіляє трафік донизу від портів **Promiscuous** (маршрутизатори, міжмережеві екрани, спільні шлюзи) до вторинних VLAN. Хости у вторинному **Isolated** VLAN можуть спілкуватися ЛИШЕ з promiscuous-портами (ніколи між собою); хости у вторинному **Community** VLAN можуть спілкуватися з вузлами тієї самої спільноти ТА з promiscuous-портами, залишаючись заблокованими від інших спільнот та isolated-портів.'
        },
        {
          term: 'Прив’язка PVLAN до SVI та поширення транками між комутаторами',
          detail:
            'На L3-шлюзі Catalyst 9300 налаштовуйте SVI ЛИШЕ на **Primary VLAN** (`interface Vlan100`) і прив’язуйте вторинні VLAN через `private-vlan mapping 201,301`. На міжкомутаторних транках стандартний `switchport mode trunk` передає всі VLAN, тоді як `switchport mode private-vlan trunk promiscuous` або `isolated` переписує вторинні/первинні теги на межах довіри перед сусідами без підтримки PVLAN.'
        },
        {
          term: 'Тунелювання 802.1Q (QinQ), запас MTU +4 байти та `l2protocol-tunnel`',
          detail:
            'Команда `switchport mode dot1q-tunnel` додає попереду клієнтського заголовка 802.1Q C-VLAN зовнішній 4-байтовий тег провайдерського S-VLAN (типово EtherType `0x8100`), збільшуючи максимальний кадр Ethernet з 1522 до **1526 байтів** (і більше для baby giants із подвійним тегом). Завжди підвищуйте `system mtu 1526` або `system mtu 9100` глобально (на Cat 9K потрібне перезавантаження) та вмикайте `l2protocol-tunnel cdp|lldp|stp` + `cos`, якщо клієнтські керівні кадри мають проходити тунель.'
        },
        {
          term: 'SVI `autostate` проти `no autostate` та `switchport autostate exclude`',
          detail:
            'Типово (`autostate` увімкнено) SVI залишається у стані `up/down` (`line protocol is down`), доки хоча б один L2-порт цього VLAN не перейде у стан STP Forwarding. Додавання `switchport autostate exclude` на транку не дає постійному аплінку штучно тримати SVI доступу піднятим, коли всі локальні порти доступу падають; натомість `no autostate` примусово тримає SVI у стані `up/up` (корисно для out-of-band підготовки або віртуальних SVI ціною анонсування маршруту підмережі навіть за повної недосяжності фізичних хостів).'
        }
      ],
      architectureDetails: [
        'Правило взаємодії VTP та PVLAN: у VTPv1/v2 Cisco IOS-XE суворо забороняє конфігурацію Private VLAN, якщо комутатор не працює в `vtp mode transparent`. У VTPv3 поширення Private VLAN працює в режимі Server/Client, однак Cisco прямо застерігає: **ніколи не перемикайте режим VTP із `transparent` у `client` або `server`, поки Private VLAN уже активні**, оскільки помилки звірки бази можуть скинути прив’язки вторинних VLAN до первинних. Тримайте `vtp mode off` або `vtp mode transparent` на комутаторах доступу, якщо централізоване керування VTPv3 Primary Server не пройшло аудит.',
        'Передумови та обмеження платформи: на Catalyst 9300/9400/9500 (IOS-XE 17.15) Private VLAN не можна прив’язувати до RSPAN VLAN, fallback/voice VLAN або native VLAN транків IEEE 802.1Q, що переносять promiscuous-трафік без узгодження тегів; максимальна кількість активних VLAN залежить від шаблону SDM (до 4094 VLAN ID, 1000–4000 активних екземплярів STP/PVLAN залежно від платформи/режиму). Зміна `system mtu` на Catalyst 9000 потребує `write memory` і перезавантаження шасі/стека для перепрограмування буферів пересилання UADP.',
        'Попередження про операційний ризик: увімкнення `switchport mode dot1q-tunnel` із `l2protocol-tunnel stp` без відокремлення клієнтських BPDU від екземпляра STP провайдера або без підвищення `system mtu >= 1526` спричиняє тихі чорні діри TCP-фрагментації на 1500-байтових клієнтських навантаженнях ТА створює ризик злиття виборів кореня клієнтського STP із кампусним ядром. Так само налаштування `no autostate` на резервованих SVI рівня розподілу без динамічного відстеження FHRP/маршрутизації може створити чорну діру для вхідного трафіку на ізольований комутатор, де впали всі локальні порти доступу.',
        'Детермінований відкат (Rollback): заархівуйте `flash:vlan.dat` і `show running-config` (`copy running-config flash:pre-l2seg.cfg`) перед зміною режиму VTP, прив’язок PVLAN або `system mtu`. Щоб негайно усунути небажану ізоляцію PVLAN без перезавантаження, приберіть `switchport mode private-vlan ...` на проблемних портах доступу та `no private-vlan mapping` на Primary SVI, залишаючи `vtp mode transparent` незмінним; для відкату QinQ видаліть `switchport mode dot1q-tunnel` і `no l2protocol-tunnel` на вхідному UNI-порту.'
      ],
      cliTitles: [
        'Налаштування безпеки VTPv3, Private VLAN, Primary SVI та QinQ UNI на Catalyst 9300',
        'Перевірка VTPv3, прив’язки Private VLAN, QinQ та SVI Autostate'
      ],
      expected:
        'Simulated evidence (offline lab model): `show vtp status` повідомляє `VTP Operating Mode: Transparent` (VTPv3); `show vlan private-vlan` відображає Primary `100`, прив’язаний до Isolated `201` (`Gi1/0/10`), Community `301` (`Gi1/0/11`) та Promiscuous (`Gi1/0/24`, `Vl100`); `show system mtu` показує `Global Ethernet MTU is 9100 bytes`; `show dot1q-tunnel` містить `Gi1/0/20`, що тунелює зовнішній S-VLAN `550`.',
      comparisonTable: {
        title: 'Матриця ролей портів Private VLAN і ризиків режимів VTP (Catalyst 9000)',
        headers: ['Функція / Роль', 'Досяжні цілі', 'Поведінка SVI / транка', 'Операційна пастка'],
        rows: [
          ['PVLAN Isolated (`201`)', 'ЛИШЕ порти Promiscuous і Primary SVI', 'Блокує L2 peer-to-peer у тому самому VLAN', 'Не може зв’язатися з іншим isolated-хостом навіть через підміну MAC'],
          ['PVLAN Community (`301`)', 'Сусіди тієї самої Community + Promiscuous/SVI', 'Дозволяє L2 всередині спільноти; блокує інші спільноти', 'Забутий `private-vlan mapping` на Primary SVI ламає доступ до шлюзу'],
          ['PVLAN Promiscuous (`100`)', 'Усі порти Isolated, Community та Promiscuous', 'Переписує вторинні теги у Primary `100`', 'Прив’язка SVI безпосередньо до вторинного VLAN `201/301` недійсна'],
          ['VTPv1/v2 Server/Client', 'Синхронізує лише VLAN 1–1005', 'Перезаписує `vlan.dat` при вищій ревізії', 'Лабораторний комутатор стирає всю продуктивну таблицю VLAN'],
          ['VTPv3 Primary Server', 'Синхронізує VLAN 1–4094 + PVLAN', 'Лише 1 підвищений Primary може розсилати оновлення', 'Перемикання з режиму `transparent` за активних PVLAN завершується помилкою']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після увімкнення ізоляції Private VLAN на VLAN 200 хости у Community VLAN 301 пінгують один одного в межах однієї шафи, але не можуть досягти шлюзу SVI 10.200.10.1 чи міжмережевого екрана',
          causes: [
            'На Primary SVI `interface Vlan200` відсутній `private-vlan mapping 201,301`, або інженер помилково створив `interface Vlan301` на вторинному VLAN замість прив’язки на Primary SVI.',
            'Аплінк-транк чи порт міжмережевого екрана (`switchport mode private-vlan promiscuous`) не має `switchport private-vlan mapping 200 201,301`, або проміжні транкові комутатори вилучили вторинний VLAN `301` з `allowed vlan`.'
          ],
          resolution: [
            'Виконайте `show vlan private-vlan` і `show interfaces Vlan200`, щоб перевірити асоціацію вторинних VLAN `201,301` із VLAN `200` та їхнє відображення під `interface Vlan200`.',
            'Переконайтеся, що `vlan 200`, `201` і `301` створені та дозволені на кожному проміжному транковому лінку, а порт шлюзу має `private-vlan mapping 200 201,301`.'
          ]
        },
        {
          symptom:
            'Клієнтські VLAN усередині тунелю 802.1Q QinQ чисто пропускають малі 100-байтові ping-пакети між двома ядрами Catalyst 9300, але 1500-байтові кадри SSH/TLS тихо губляться, а LACP не збирається в бандл',
          causes: [
            '`system mtu` на одному чи кількох комутаторах ядра/доступу залишився на рівні `1500` байтів і тихо відкидає 1526-байтові кадри QinQ з подвійним тегом (`1500` навантаження + `18` Ethernet/FCS + `4` C-tag + `4` S-tag).',
            'На UNI-порту `switchport mode dot1q-tunnel` пропущено `l2protocol-tunnel lacp` (або `stp`/`cdp`), через що комутатор локально поглинає/відкидає клієнтські LACP PDU замість тунелювання.'
          ],
          resolution: [
            'Перевірте `show system mtu` на кожному комутаторі транзитного шляху QinQ та заплануйте перезавантаження для підняття `system mtu 9100` (мінімум `1526` для стандартного навантаження 1500B).',
            'Додайте `l2protocol-tunnel lacp` (а також `stp`/`lldp` за потреби) плюс `l2protocol-tunnel drop-threshold` / `shutdown-threshold` на UNI-порту та перевірте лічильники `show l2protocol-tunnel interface <id>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому оновлення комутатора доступу з VTPv2 Transparent до VTPv3 Primary Server може спричинити аварію, якщо на комутаторі вже активні Private VLAN?',
          a: 'Cisco Catalyst 9000 IOS-XE вимагає, щоб комутатори з локальними Private VLAN залишалися у прозорому режимі VTP під час міграції з VTPv2, і прямо застерігає проти перемикання режиму VTP із `transparent` у `client` або `server` за наявності активних PVLAN. Це може пошкодити прив’язки вторинних VLAN до первинних або спричинити розбіжність бази VTP із VTPv3 Primary Server, який ще не анонсував відповідні записи PVLAN. Готуйте визначення домену й primary-server VTPv3 у контрольованому вікні після експорту `vlan.dat` та перевірки паритету PVLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'У DMZ VLAN, сегментованому за допомогою Private VLAN (Primary 100, Isolated 201, Community 301), чому хости в Community 301 досягають один одного, але не можуть зв’язатися зі своїм типовим шлюзом 10.100.10.1?',
          a: 'Внутрішньоспільнотна L2-комутація відбувається безпосередньо всередині вторинного VLAN 301 між хост-портами, тому вузли спілкуються навіть без прив’язки на Primary SVI. Досягнення типового шлюзу потребує трансляції кадрів вторинного VLAN 301 у Primary VLAN 100 у напрямку L3 SVI або promiscuous-порту маршрутизатора. Якщо на `interface Vlan100` (або на promiscuous-порту міжмережевого екрана) відсутній `private-vlan mapping 201,301`, зворотний трафік і ARP-відповіді від шлюзу ніколи не досягають VLAN 301.',
          difficulty: 'Senior'
        },
        {
          q: 'Підприємство пропускає тунель 802.1Q QinQ між двома будівлями на базі Catalyst 9300; ICMP ping працює, але передачі HTTPS зриваються, а корінь STP віддаленої філії протікає у провайдерський VLAN. Які два параметри QinQ пропущено?',
          a: 'По-перше, `system mtu` залишився 1500 байтів замість >= 1526 байтів (зазвичай `system mtu 9100`), через що зовнішній 4-байтовий тег S-VLAN виштовхує повні 1500-байтові пакети TCP/TLS за апаратну межу кадру, тоді як малі ICMP echo проходять. По-друге, було неправильно налаштовано або пропущено `l2protocol-tunnel stp`: без коректної інкапсуляції L2PT (перезапис на multicast MAC `0100.0ccd.cdd0`) та ізоляції STP (`bpdufilter` / окремий S-VLAN) клієнтські BPDU або конфліктують із провайдерським STP, або протікають крізь транзитний VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли варто налаштовувати `no autostate` проти `switchport autostate exclude` на SVI Catalyst 9300, і яку чорну діру маршрутизації може створити `no autostate`?',
          a: 'Застосовуйте `switchport autostate exclude` на міжкомутаторних транках, коли SVI має перейти у стан `up/down` і відкликати маршрут підмережі, якщо впадуть усі локальні порти доступу цього VLAN — це не дає ізольованому транку штучно тримати SVI піднятим. Залиште `no autostate` для управлінських/loopback-подібних SVI або попередньої підготовки перед впровадженням, де SVI має бути up за нульової кількості активних фізичних портів; при необережному використанні в мультихомінговій кампусній підмережі OSPF/BGP продовжує анонсувати префікс у комутатор, де впали всі порти доступу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Ізоляція PVLAN, прив’язка Primary SVI та перевірка MTU QinQ',
        objectives: [
          'Налаштувати Primary VLAN 100, Isolated 201 та Community 301 у прозорому режимі VTP із `private-vlan mapping` на `Vlan100`.',
          'Перевірити L2-ізоляцію між Isolated-портами, досяжність усередині Community та роботу QinQ `system mtu` + `l2protocol-tunnel`.'
        ],
        steps: [
          'Задайте `vtp version 3` та `vtp mode transparent`, потім визначте VLAN 201 (isolated), 301 (community) і 100 (primary з асоціацією 201,301).',
          'Призначте два тестові хости до Isolated 201 і два до Community 301; прив’яжіть шлюз SVI `Vlan100` командою `private-vlan mapping 201,301`.',
          'Переконайтеся, що Isolated-хости досягають шлюзу `Vlan100`, але не пінгують один одного, тоді як хости Community 301 пінгують і один одного, і `Vlan100`.',
          'Налаштуйте `switchport mode dot1q-tunnel` на тестовому UNI-порту, перевірте `show system mtu` та підтвердьте проходження 1500-байтових кадрів із `df-bit` крізь транк із подвійним тегуванням.'
        ]
      }
    },
    {
      title: 'Sieci VLAN, Private VLAN (Isolated/Community/Promiscuous), QinQ oraz VTPv3 / SVI Autostate',
      designBrief:
        'Segmentuj wielodostępne strefy DMZ i laboratoria kampusowe za pomocą Private VLAN, przenoś sieci VLAN klientów przez tunele 802.1Q QinQ z zapasem +4 bajtów MTU, wyeliminuj nadpisywanie bazy VTPv1/v2 dzięki VTPv3/Off oraz steruj stanem up/down interfejsów SVI przez autostate.',
      overview:
        'Awarie segmentacji L2 rzadko wynikają z samego tagowania 802.1Q — wybuchają wskutek ukrytych automatów stanu współdziałających po cichu między przełącznikami. Starszy protokół VTPv1/v2 przechowuje bazę VLAN w pliku `vlan.dat` poza `running-config` i nadpisuje cały kampus za każdym razem, gdy podłączony zostanie przełącznik z wyższym numerem rewizji. Sieci Private VLAN (PVLAN) wymuszają izolację wewnątrz podsieci na wspólnych SVI, tunelowanie 802.1Q (QinQ) dokłada 4-bajtowy zewnętrzny tag S-VLAN łamiący standardowe trunki o MTU 1500 bajtów, a mechanizm SVI `autostate` uzależnia dostępność interfejsu L3 od portów w stanie Spanning Tree Forwarding.',
      keyConcepts: [
        {
          term: 'Nadpisanie rewizji VTPv1/v2 kontra `vtp mode off` / VTPv3 Primary Server',
          detail:
            'W trybach VTPv1/v2 Server/Client dowolny przełącznik dołączający z tą samą nazwą domeny i wyższym numerem `Configuration Revision` synchronicznie zastępuje cały kampusowy plik `vlan.dat`. Stosuj `vtp mode off` (lub `transparent`) w deterministycznych kampusach Catalyst 9000 albo wymuś **VTPv3**, gdzie WYŁĄCZNIE jeden ręcznie promowany `primary server` z ukrytym hasłem SHA może rozgłaszać definicje normalnego (1–1005), rozszerzonego (1006–4094) zakresu oraz Private VLAN.'
        },
        {
          term: 'Topologia Private VLAN (Primary, Isolated, Community i Promiscuous)',
          detail:
            'Sieć Primary VLAN rozprowadza ruch w dół od portów **Promiscuous** (routery, zapory, wspólne bramy) do sieci wtórnych. Hosty w sieci wtórnej **Isolated** mogą rozmawiać WYŁĄCZNIE z portami promiscuous (nigdy między sobą); hosty w sieci wtórnej **Community** komunikują się z węzłami tej samej społeczności ORAZ z portami promiscuous, pozostając odcięte od innych społeczności i portów isolated.'
        },
        {
          term: 'Mapowanie SVI PVLAN oraz propagacja trunkami między przełącznikami',
          detail:
            'Na bramie L3 Catalyst 9300 konfiguruj SVI WYŁĄCZNIE na **Primary VLAN** (`interface Vlan100`) i wiąż sieci wtórne poleceniem `private-vlan mapping 201,301`. Na trunkach międzyprzełącznikowych standardowy `switchport mode trunk` przenosi wszystkie VLAN-y, natomiast `switchport mode private-vlan trunk promiscuous` lub `isolated` przepisuje tagi wtórne/pierwotne na granicach zaufania przed urządzeniami bez obsługi PVLAN.'
        },
        {
          term: 'Tunelowanie 802.1Q (QinQ), zapas +4 bajtów MTU oraz `l2protocol-tunnel`',
          detail:
            'Ustawienie `switchport mode dot1q-tunnel` dokłada zewnętrzny 4-bajtowy tag S-VLAN operatora (domyślnie EtherType `0x8100`) przed nagłówkiem C-VLAN 802.1Q klienta, zwiększając maksymalną ramkę Ethernet z 1522 do **1526 bajtów** (lub więcej przy podwójnie tagowanych baby giants). Zawsze podnieś globalnie `system mtu 1526` lub `system mtu 9100` (na Cat 9K wymagany jest restart) i włącz `l2protocol-tunnel cdp|lldp|stp` + `cos`, jeśli ramki sterujące klienta mają przechodzić przez tunel.'
        },
        {
          term: 'SVI `autostate` kontra `no autostate` oraz `switchport autostate exclude`',
          detail:
            'Domyślnie (przy włączonym `autostate`) interfejs SVI pozostaje w stanie `up/down` (`line protocol is down`), dopóki co najmniej jeden port L2 obsługujący ten VLAN nie osiągnie stanu STP Forwarding. Dodanie `switchport autostate exclude` na trunku zapobiega sztucznemu utrzymywaniu dostępowego SVI w stanie up przez stały uplink, gdy wszystkie lokalne porty dostępowe padną; z kolei `no autostate` wymusza bezwarunkowo stan `up/up` (przydatne przy przygotowaniu out-of-band lub wirtualnych SVI kosztem rozgłaszania trasy podsieci mimo zera osiągalnych hostów fizycznych).'
        }
      ],
      architectureDetails: [
        'Zasada interakcji VTP i PVLAN: w VTPv1/v2 system Cisco IOS-XE rygorystycznie zabrania konfiguracji Private VLAN, jeśli przełącznik nie działa w trybie `vtp mode transparent`. W VTPv3 propagacja Private VLAN działa w trybie Server/Client, lecz Cisco wyraźnie ostrzega: **nigdy nie przełączaj trybu VTP z `transparent` na `client` lub `server`, gdy sieci Private VLAN są już aktywne**, ponieważ błędy uzgadniania bazy mogą zerwać skojarzenia VLAN-ów wtórnych z pierwotnym. Utrzymuj `vtp mode off` lub `vtp mode transparent` na przełącznikach dostępowych, chyba że scentralizowane zarządzanie VTPv3 Primary Server zostało poddane audytowi.',
        'Warunki wstępne i limity platformy: na Catalyst 9300/9400/9500 (IOS-XE 17.15) sieci Private VLAN nie mogą mapować się na sieci RSPAN VLAN, fallback/voice VLAN ani native VLAN trunków IEEE 802.1Q przenoszących ruch promiscuous bez wyrównania tagów; maksymalna liczba aktywnych VLAN-ów zależy od szablonu SDM (do 4094 VLAN ID, 1000–4000 aktywnych instancji STP/PVLAN w zależności od platformy/trybu). Zmiana `system mtu` na Catalyst 9000 wymaga `write memory` oraz restartu obudowy/stosu w celu przeprogramowania buforów przekazywania UADP.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `switchport mode dot1q-tunnel` z `l2protocol-tunnel stp` bez odseparowania ramek BPDU klienta od instancji STP operatora lub bez podniesienia `system mtu >= 1526` powoduje ciche czarne dziury fragmentacji TCP dla ładunków 1500 bajtów ORAZ ryzyko połączenia elekcji korzenia STP klienta z rdzeniem kampusu. Podobnie konfiguracja `no autostate` na nadmiarowych SVI dystrybucyjnych L3 bez dynamicznego śledzenia FHRP/routingu może skierować ruch przychodzący w czarną dziurę na odizolowany przełącznik, którego wszystkie lokalne porty dostępowe padły.',
        'Deterministyczny rollback: zarchiwizuj `flash:vlan.dat` i `show running-config` (`copy running-config flash:pre-l2seg.cfg`) przed zmianą trybu VTP, mapowań PVLAN lub `system mtu`. Aby natychmiast wycofać niezamierzoną izolację PVLAN bez restartu, usuń `switchport mode private-vlan ...` z dotkniętych portów brzegowych oraz `no private-vlan mapping` z Primary SVI, utrzymując `vtp mode transparent`; aby wycofać QinQ, usuń `switchport mode dot1q-tunnel` i `no l2protocol-tunnel` z wejściowego portu UNI.'
      ],
      cliTitles: [
        'Konfiguracja bezpieczeństwa VTPv3, Private VLAN, Primary SVI i QinQ UNI na Catalyst 9300',
        'Weryfikacja VTPv3, skojarzeń Private VLAN, QinQ i SVI Autostate'
      ],
      expected:
        'Simulated evidence (offline lab model): `show vtp status` raportuje `VTP Operating Mode: Transparent` (VTPv3); `show vlan private-vlan` wyświetla Primary `100` zmapowany do Isolated `201` (`Gi1/0/10`), Community `301` (`Gi1/0/11`) oraz Promiscuous (`Gi1/0/24`, `Vl100`); `show system mtu` pokazuje `Global Ethernet MTU is 9100 bytes`; `show dot1q-tunnel` wymienia `Gi1/0/20` tunelujący zewnętrzny S-VLAN `550`.',
      comparisonTable: {
        title: 'Macierz ról portów Private VLAN i ryzyk trybów VTP (Catalyst 9000)',
        headers: ['Funkcja / Rola', 'Osiągalne cele', 'Zachowanie SVI / trunka', 'Pułapka operacyjna'],
        rows: [
          ['PVLAN Isolated (`201`)', 'WYŁĄCZNIE porty Promiscuous i Primary SVI', 'Blokuje L2 peer-to-peer w tym samym VLAN-ie', 'Nie może skomunikować się z innym hostem isolated nawet przy podmianie MAC'],
          ['PVLAN Community (`301`)', 'Węzły tej samej Community + Promiscuous/SVI', 'Zezwala na L2 wewnątrz społeczności; blokuje inne społeczności', 'Pominięcie `private-vlan mapping` na Primary SVI odcina bramę'],
          ['PVLAN Promiscuous (`100`)', 'Wszystkie porty Isolated, Community i Promiscuous', 'Przepisuje tagi wtórne na Primary `100`', 'Podpinanie SVI bezpośrednio do wtórnego VLAN-u `201/301` jest nieprawidłowe'],
          ['VTPv1/v2 Server/Client', 'Synchronizuje wyłącznie VLAN-y 1–1005', 'Nadpisuje `vlan.dat` przy wyższej rewizji', 'Przełącznik laboratoryjny kasuje całą produkcyjną tabelę VLAN'],
          ['VTPv3 Primary Server', 'Synchronizuje VLAN-y 1–4094 + PVLAN', 'Tylko 1 promowany Primary może wysyłać aktualizacje', 'Wyjście z trybu `transparent` przy aktywnych PVLAN kończy się błędem']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po włączeniu izolacji Private VLAN w VLAN-ie 200 hosty w Community VLAN 301 pingują się nawzajem w tej samej szafie, ale nie osiągają bramy SVI 10.200.10.1 ani zapory',
          causes: [
            'Na Primary SVI `interface Vlan200` brakuje `private-vlan mapping 201,301` lub inżynier omyłkowo utworzył `interface Vlan301` na wtórnym VLAN-ie zamiast mapować go na Primary SVI.',
            'Trunk uplink lub port zapory (`switchport mode private-vlan promiscuous`) nie ma `switchport private-vlan mapping 200 201,301` lub pośrednie przełączniki trunkowe wycięły wtórny VLAN `301` z `allowed vlan`.'
          ],
          resolution: [
            'Wykonaj `show vlan private-vlan` i `show interfaces Vlan200`, aby potwierdzić skojarzenie wtórnych VLAN-ów `201,301` z VLAN `200` i ich mapowanie pod `interface Vlan200`.',
            'Upewnij się, że `vlan 200`, `201` i `301` są utworzone oraz dopuszczone na każdym pośrednim łączu trunk, a port bramy używa `private-vlan mapping 200 201,301`.'
          ]
        },
        {
          symptom:
            'Sieci VLAN klienta w tunelu 802.1Q QinQ przepuszczają małe 100-bajtowe pingi między dwoma rdzeniami Catalyst 9300, ale 1500-bajtowe ramki SSH/TLS są po cichu gubione, a LACP nie zestawia wiązki',
          causes: [
            '`system mtu` na co najmniej jednym przełączniku rdzeniowym/dostępowym pozostał na poziomie `1500` bajtów, po cichu odrzucając 1526-bajtowe podwójnie tagowane ramki QinQ (`1500` ładunku + `18` Ethernet/FCS + `4` C-tag + `4` S-tag).',
            'Port UNI `switchport mode dot1q-tunnel` pomija `l2protocol-tunnel lacp` (lub `stp`/`cdp`), przez co przełącznik lokalnie konsumuje/odrzuca ramki LACP PDU klienta zamiast je tunelować.'
          ],
          resolution: [
            'Sprawdź `show system mtu` na każdym przełączniku ścieżki tranzytowej QinQ i zaplanuj restart podnoszący `system mtu 9100` (minimum `1526` dla standardowych ładunków 1500B).',
            'Dodaj `l2protocol-tunnel lacp` (oraz `stp`/`lldp` według potrzeb) plus `l2protocol-tunnel drop-threshold` / `shutdown-threshold` na porcie UNI i zweryfikuj liczniki `show l2protocol-tunnel interface <id>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego aktualizacja przełącznika dostępowego z VTPv2 Transparent do VTPv3 Primary Server może mimo wszystko wywołać awarię, jeśli na przełączniku działały już sieci Private VLAN?',
          a: 'System Cisco Catalyst 9000 IOS-XE wymaga, aby przełączniki z lokalnymi sieciami Private VLAN pozostawały w trybie VTP transparent podczas migracji z VTPv2, i wyraźnie ostrzega przed przełączaniem trybu VTP bezpośrednio z transparent do client lub server przy istniejących PVLAN. Może to unieważnić powiązania wtórne-pierwotne lub wywołać niezgodność bazy VTP względem serwera VTPv3 Primary, który jeszcze nie rozgłosił pasujących wpisów PVLAN. Przygotuj definicje domeny i primary-server VTPv3 w kontrolowanym oknie po wyeksportowaniu `vlan.dat` i zweryfikowaniu spójności PVLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'W sieci DMZ VLAN posegmentowanej za pomocą Private VLAN (Primary 100, Isolated 201, Community 301) dlaczego hosty w Community 301 komunikują się między sobą, a mimo to nie osiągają bramy domyślnej 10.100.10.1?',
          a: 'Przełączanie L2 wewnątrz społeczności odbywa się bezpośrednio we wtórnym VLAN-ie 301 pomiędzy portami hostów, więc węzły rozmawiają nawet bez mapowania Primary SVI. Dotarcie do bramy domyślnej wymaga przetłumaczenia ramek wtórnego VLAN-u 301 na Primary VLAN 100 w kierunku L3 SVI lub portu promiscuous routera. Jeśli brakuje `private-vlan mapping 201,301` na `interface Vlan100` (lub na porcie promiscuous zapory), ruch powrotny i odpowiedzi ARP z bramy nigdy nie docierają do VLAN-u 301.',
          difficulty: 'Senior'
        },
        {
          q: 'Przedsiębiorstwo zestawia operatorski tunel 802.1Q QinQ między dwoma budynkami na Catalyst 9300; pingi ICMP działają, lecz transfery HTTPS zawodzą, a korzeń STP zdalnego oddziału wycieka do VLAN-u operatora. Jakie dwa ustawienia QinQ pominięto?',
          a: 'Po pierwsze, `system mtu` pozostawiono na poziomie 1500 bajtów zamiast >= 1526 bajtów (typowo `system mtu 9100`), co sprawia, że zewnętrzny 4-bajtowy tag S-VLAN wypycha pełne 1500-bajtowe pakiety TCP/TLS ponad sprzętowy limit ramki, podczas gdy małe echa ICMP przechodzą. Po drugie, błędnie skonfigurowano lub pominięto `l2protocol-tunnel stp`: bez poprawnej enkapsulacji L2PT (przepisanie na multicastowy MAC `0100.0ccd.cdd0`) oraz izolacji STP (`bpdufilter` / osobny S-VLAN) ramki BPDU klienta kolidują z STP operatora albo wyciekają przez VLAN tranzytowy.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy należy skonfigurować `no autostate` zamiast `switchport autostate exclude` na SVI Catalyst 9300 i jaką czarną dziurę routingu może wprowadzić `no autostate`?',
          a: 'Zastosuj `switchport autostate exclude` na trunkach międzyprzełącznikowych, gdy chcesz, aby SVI przeszedł w `up/down` i wycofał trasę podsieci po awarii wszystkich lokalnych portów dostępowych w tym VLAN-ie, co zapobiega sztucznemu podtrzymywaniu SVI przez odizolowany trunk. Zarezerwuj `no autostate` dla SVI zarządzania/typu loopback lub przedprodukcyjnego przygotowania, gdzie SVI musi pozostać aktywny przy zerze fizycznych portów; użyte nieostrożnie w podsieci multi-homed kampusu sprawia, że OSPF/BGP nadal rozgłasza prefiks do przełącznika z wyłączonymi wszystkimi portami dostępowymi.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja PVLAN, mapowanie Primary SVI i weryfikacja MTU QinQ',
        objectives: [
          'Skonfigurować Primary VLAN 100, Isolated 201 i Community 301 w trybie VTP transparent z `private-vlan mapping` na `Vlan100`.',
          'Zweryfikować izolację L2 między portami Isolated, osiągalność wewnątrz Community oraz działanie QinQ `system mtu` + `l2protocol-tunnel`.'
        ],
        steps: [
          'Ustaw `vtp version 3` i `vtp mode transparent`, a następnie zdefiniuj sieci VLAN 201 (isolated), 301 (community) i 100 (primary z powiązaniem 201,301).',
          'Przypisz dwa testowe hosty do Isolated 201 i dwa do Community 301; podepnij bramę SVI `Vlan100` za pomocą `private-vlan mapping 201,301`.',
          'Potwierdź, że hosty Isolated osiągają bramę `Vlan100`, lecz nie pingują siebie nawzajem, natomiast hosty Community 301 pingują zarówno siebie nawzajem, jak i `Vlan100`.',
          'Skonfiguruj `switchport mode dot1q-tunnel` na testowym porcie UNI, sprawdź `show system mtu` i potwierdź przejście 1500-bajtowych ramek z `df-bit` przez trunk z podwójnym tagowaniem.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. c9k-sec-fhs-dai-ipsg-ot
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-sec-fhs-dai-ipsg-ot',
    {
      title: 'DHCP Snooping, Option 82, Dynamic ARP Inspection, IP Source Guard та винятки для промислових PLC',
      designBrief:
        'Розгортайте DHCP Snooping, узгодження релею Option 82, Dynamic ARP Inspection та IP Source Guard у корпоративних мережах і виробничих OT-комірках без втрати PLC зі статичним IP чи штормів rate-limit DAI.',
      overview:
        'First-Hop Security (FHS) будує авторитетну базу відповідності IP-MAC-Порт через `ip dhcp snooping` і захищає її за допомогою Dynamic ARP Inspection (DAI) від отруєння ARP та IP Source Guard (IPSG) від спуфінгу IP/MAC. У реальних корпоративних кампусах і виробничих OT-комірках наївне розгортання спричиняє миттєві збої: IOS-XE типово додає DHCP Option 82 з `giaddr = 0.0.0.0` (через що вищі релеї відкидають пакети), PLC і промислові камери зі статичним IP зникають із мережі, бо ніколи не надсилають DHCP, а ліміт 15 pps `arp-inspection` переводить у `err-disable` шумні HMI чи ненастроєні транки.',
      keyConcepts: [
        {
          term: 'Стійкість бази DHCP Snooping і межі довірених аплінків',
          detail:
            'Увімкнення `ip dhcp snooping` глобально й для окремих VLAN відкидає несанкціоновані DHCP Offer/ACK на недовірених портах, записуючи динамічні прив’язки `(MAC, IP, Lease, VLAN, Interface)`. Налаштуйте `ip dhcp snooping database flash:dhcp_snooping.db`, щоб прив’язки переживали перезавантаження комутатора, і позначайте ЛИШЕ авторизовані аплінк-транки (`ip dhcp snooping trust`) — ніколи не порти доступу.'
        },
        {
          term: 'Пастка відкидання релеєм DHCP Option 82 (`giaddr=0.0.0.0`)',
          detail:
            'Типово на Catalyst 9000 опція `ip dhcp snooping information option` **увімкнена**. L2-комутатор доступу вставляє Option 82 (Circuit-ID / Remote-ID) у клієнтські Discover, поки `giaddr` лишається `0.0.0.0`. Згідно з RFC 3046 вищий L3-релей (`ip helper-address`) або сторонній DHCP-сервер відкидає пакети з `giaddr=0.0.0.0`, що містять Option 82, якщо на SVI/глобальній конфігурації релею не задано `ip dhcp relay information trusted` АБО на L2-комутаторі доступу не задано `no ip dhcp snooping information option`.'
        },
        {
          term: 'Валідація Dynamic ARP Inspection (DAI) та `err-disable` через ліміт швидкості',
          detail:
            '`ip arp inspection vlan <list>` перехоплює кожен ARP-пакет на недовірених портах і звіряє його з таблицею прив’язок DHCP Snooping (плюс опційна перевірка заголовків `validate dst-mac src-mac ip`). Для недовірених портів діє суворий типовий ліміт **15 пакетів/с** (`ip arp inspection limit rate 15`): агресивні сканери PLC, хости віртуалізації чи помилково налаштовані транки без `ip arp inspection trust` швидко отримують `err-disabled` (`arp-inspection`).'
        },
        {
          term: 'Винятки для PLC зі статичним IP: `ip source binding` проти `arp access-list`',
          detail:
            'Промислові PLC, контролери CNC і термопринтери зі статичним IP ніколи не надсилають DHCP, тому DAI і IPSG (`ip verify source`) типово блокують їхній трафік. Додавання `ip source binding <mac> vlan <v> <ip> interface <intf>` записує постійний статичний рядок у таблицю прив’язок Snooping — задовольняючи **одночасно DAI і IPSG**! Натомість `arp access-list`, підключений через `ip arp inspection filter <acl> vlan <v>`, дозволяє статичний ARP лише для DAI, а додавання ключового слова `static` небезпечно змушує DAI ігнорувати УСІ динамічні прив’язки DHCP у всьому VLAN.'
        },
        {
          term: 'Споживання TCAM для IP Source Guard (IPSG) та режим Port-Security',
          detail:
            'Увімкнення `ip verify source` програмує апаратні PACL в ASIC UADP для фільтрації вхідного вихідного IP на порт; додавання `port-security` (`ip verify source port-security`) перевіряє як вихідну IP, так і вихідну MAC-адресу (`DHCP Option 82` або статичну прив’язку + Port-Security MAC) за рахунок додаткових записів Security ACL TCAM на щільних стеках доступу.'
        }
      ],
      architectureDetails: [
        'Архітектурне рішення щодо Option 82 на межі L2/L3: у чистих кампусах L2-доступу + L3 SVI розподілу заздалегідь визначте, чи споживають сервери Infoblox/ISE/DHCP телеметрію Option 82 Circuit-ID. Якщо вона не потрібна, налаштуйте `no ip dhcp snooping information option` глобально на всіх L2-комутаторах доступу, щоб вищі релеї ніколи не відкидали Discover із `giaddr=0.0.0.0`; якщо Option 82 потрібна для обліку IP на рівні порту, увімкніть `ip dhcp relay information trusted` на L3 SVI рівня розподілу (і перевірте сумісність relay-agent на DHCP-сервері).',
        'Передумови та обмеження платформи: перед примусовим увімкненням `ip arp inspection vlan` або `ip verify source` у виробничій комірці проінвентаризуйте 100% пристроїв зі статичним IP (`show ip arp`, `show mac address-table`) і дочекайтеся принаймні одного повного циклу поновлення оренди DHCP (або попередньо засійте `flash:dhcp_snooping.db` + статичні записи `ip source binding`). TCAM Security ACL в UADP Catalyst 9300 масштабує скінченну кількість динамічних прив’язок хостів IPSG — контролюйте `show platform hardware fed switch active fwd-asic resource tcam utilization`, поєднуючи IPSG з великими DACL чи TrustSec SGACL.',
        'Попередження про операційний ризик: застосування `ip arp inspection filter <acl> vlan <id> static` наказує IOS-XE повністю ігнорувати базу прив’язок DHCP Snooping і відкидати КОЖНОГО хоста, якого немає в `<acl>`, миттєво блокуючи всі динамічні DHCP-вузли в цьому VLAN! Так само встановлення `ip arp inspection trust` на цілий порт багатопристроєвої комірки PLC вимикає захист від підміни ARP на цій розетці — тримайте `trust` суворо на міжкомутаторних транках і вносьте окремі статичні вузли до білого списку через `ip source binding` або правила `arp access-list` без `static`.',
        'Детермінований відкат (Rollback): експортуйте перед змінами `show ip dhcp snooping binding` і базову конфігурацію (`copy running-config flash:pre-fhs.cfg`). Якщо виробничі PLC чи клієнти втратять пересилання ARP/IP після перемикання, знімайте обмеження у зворотному порядку залежностей (`no ip verify source` на зачеплених портах, потім `no ip arp inspection vlan <id>`, відновлюючи інтерфейси в `err-disabled` через `shutdown` / `no shutdown`), і спочатку поверніть динамічне виявлення DHCP перед повторним введенням статичних прив’язок.'
      ],
      cliTitles: [
        'Конфігурація DHCP Snooping, DAI, IPSG та винятків для статичних PLC на Catalyst 9300',
        'Перевірка таблиці прив’язок FHS, лічильників відкидань DAI, IPSG та TCAM'
      ],
      expected:
        'Simulated evidence (offline lab model): `show ip dhcp snooping binding` відображає динамічні оренди DHCP у VLAN `20` поряд зі статичними записами `ip source binding` (`10.40.20.11`, `10.40.20.12`) у VLAN `40`; `show ip verify source` показує активний режим фільтра `ip-mac` (`active`) на `Gi1/0/12` та `Gi1/0/20`; `show ip arp inspection statistics vlan 40` фіксує нульові `ACL Drops` та `DHCP Drops`.',
      comparisonTable: {
        title: 'Методи винятків для PLC зі статичним IP під DAI та IPSG (IOS-XE 17.15)',
        headers: ['Метод', 'Задовольняє DAI?', 'Задовольняє IPSG?', 'DHCP-клієнти в тому ж VLAN', 'Операційний компроміс'],
        rows: [
          ['`ip source binding <mac> vlan <v> <ip> intf`', 'Так (наповнює БД Snooping)', 'Так (програмує PACL IPSG)', 'Не зачеплені (співіснують чисто)', 'Потрібно оновлювати конфіг при зміні порту PLC'],
          ['`arp access-list` + `ip arp inspection filter <acl> vlan <v>`', 'Так (перевіряє БД, потім ACL)', 'Ні (IPSG ігнорує ARP ACL)', 'Не зачеплені (БД перевіряється першою)', 'Марний, якщо на порту також діє `ip verify source`'],
          ['`ip arp inspection filter <acl> vlan <v> static`', 'Так (ЛИШЕ ACL)', 'Ні', 'ВІДКИНУТО (обходить БД Snooping!)', 'Високоризикована пастка: ламає всіх динамічних DHCP-хостів у VLAN'],
          ['`ip arp inspection trust` на порту доступу', 'Повністю обходить DAI', 'Ні', 'Не зачеплені', 'Усуває захист від ARP-спуфінгу на цій розетці']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після увімкнення DHCP Snooping на філіальному стеку Catalyst 9300 із уже довіреними транковими аплінками DHCP-клієнти надсилають Discover, які доходять до L3 SVI розподілу, але релей відкидає їх перед пересиланням',
          causes: [
            'Типово увімкнена на L2-комутаторі доступу `ip dhcp snooping information option` вставила DHCP Option 82, поки `giaddr` лишався `0.0.0.0`, що викликало відхилення за RFC 3046 на вищому L3-релеї SVI.',
            'На вищому комутаторі розподілу відсутній `ip dhcp relay information trusted` глобально або на рівні SVI (`ip dhcp relay information trust-all`).'
          ],
          resolution: [
            'Виконайте `show ip dhcp snooping` для перевірки стану вставки Option 82 та звірте `show ip dhcp snooping statistics` на комутаторах доступу й розподілу.',
            'Або налаштуйте `no ip dhcp snooping information option` на L2-комутаторі доступу (якщо відстеження Option 82 не використовується), або додайте `ip dhcp relay information trusted` на вищому L3 SVI.'
          ]
        },
        {
          symptom:
            'Промислова камера машинного зору зі статичним IP пропускає пакети одразу після вимкнення IPSG, але втрачає як ARP, так і IP-трафік щоразу, коли на Gi1/0/14 увімкнено ip verify source та DAI',
          causes: [
            'Інженер створив лише `arp access-list` (який задовольняє DAI, але не IPSG) та пропустив `ip source binding` або явне резервування DHCP.',
            'Статичний запис `ip source binding` вказує неправильний інтерфейс (`Gi1/0/13` замість `Gi1/0/14`) або не має узгодження MAC із `port-security`.'
          ],
          resolution: [
            'Виконайте `show ip verify source interface Gi1/0/14` та `show ip dhcp snooping binding interface Gi1/0/14`, щоб перевірити наявність валідної прив’язки.',
            'Додайте `ip source binding <camera-mac> vlan <vlan> <camera-ip> interface Gi1/0/14` (або переведіть камеру на DHCP-резервацію з прив’язкою MAC) і перевірте, що `show ip arp inspection statistics` припиняє нарощувати відкидання.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому увімкнення `ip dhcp snooping` на комутаторі доступу Catalyst 9300 миттєво ламає отримання оренди DHCP в ізольованому VLAN, навіть якщо вищий аплінк розподілу вже налаштовано з `ip dhcp snooping trust`?',
          a: 'В IOS-XE опція `ip dhcp snooping information option` увімкнена типово. L2-комутатор доступу вставляє DHCP Option 82 у клієнтські Discover, поки `giaddr` усе ще дорівнює `0.0.0.0`. Коли цей Discover потрапляє на вищий L3 SVI, що працює як DHCP-релей (`ip helper-address`), Cisco IOS-XE типово відхиляє пакети з Option 82 при `giaddr = 0.0.0.0`, якщо на релеї не налаштовано `ip dhcp relay information trusted` або на L2-комутаторі доступу не задано `no ip dhcp snooping information option`.',
          difficulty: 'Principal'
        },
        {
          q: 'Інженер додає `ip arp inspection filter PLC_ARP_ACL vlan 40 static`, щоб додати до білого списку три PLC Siemens зі статичним IP, і всі 40 інженерних ноутбуків на DHCP у VLAN 40 миттєво втрачають розв’язання ARP. Чому?',
          a: 'Додавання ключового слова `static` до `ip arp inspection filter` наказує DAI повністю пропустити базу прив’язок DHCP Snooping і перевіряти ЛИШЕ статичний ARP ACL у VLAN 40. Оскільки 40 ноутбуків DHCP відсутні у `PLC_ARP_ACL`, DAI відкидає кожен ARP-пакет ноутбуків. Вилучення `static` дозволяє DAI спочатку звертатися до бази прив’язок Snooping і переходити до ARP ACL лише для статичних хостів без DHCP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим операційно відрізняється `ip source binding` від `arp access-list`, коли на виробничій комірці примусово працюють і Dynamic ARP Inspection, і IP Source Guard (`ip verify source`)?',
          a: '`arp access-list` перевіряє лише L2 ARP-пакети для DAI — він НЕ програмує апаратний PACL, що використовується IP Source Guard (`ip verify source`), тому IPSG продовжує відкидати всі IP-пакети від PLC зі статичним IP. Натомість `ip source binding <mac> vlan <v> <ip> interface <intf>` безпосередньо наповнює таблицю прив’язок Snooping, одночасно задовольняючи як ARP-перевірку DAI, так і апаратну IP/MAC-фільтрацію IPSG.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому необмежені сплески ARP на недовіреному порту Catalyst 9300 переводять порт у стан `err-disabled` (`arp-inspection`) уже при 15 пакетах/с, і як безпечно підібрати поріг для промислових контролерів?',
          a: 'Cisco DAI встановлює типовий ліміт 15 ARP-пакетів/с (`burst interval 1`) на кожному недовіреному інтерфейсі для захисту CPU комутатора від DoS-флуду перенаправлення ARP. Аплінк-транк без `ip arp inspection trust` або гіпервізор/промисловий шлюз, що опитує десятки PLC, легко перевищує 15 pps і потрапляє в `err-disabled`. Завжди довіряйте міжкомутаторним транкам, заміряйте пікові легітимні частоти ARP на портах OT-шлюзів і налаштовуйте `ip arp inspection limit rate <pps> burst interval <sec>` (напр., 30–50 pps) разом із контрольованим `errdisable recovery cause arp-inspection`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Налагодження DHCP Snooping Option 82, DAI та IPSG зі статичними винятками PLC',
        objectives: [
          'Чисто усунути відкидання релеєм Option 82 з `giaddr=0.0.0.0` між L2-комутатором доступу та L3 SVI розподілу.',
          'Налаштувати DAI + IPSG на VLAN 40 зі статичним винятком `ip source binding` для PLC без DHCP поряд із динамічними ноутбуками DHCP.'
        ],
        steps: [
          'Увімкніть `ip dhcp snooping` на VLAN 20 і 40 з `ip dhcp snooping trust` на аплінку та перевірте відмову DHCP, коли Option 82 активна без довіри релею.',
          'Налаштуйте `no ip dhcp snooping information option` (або `ip dhcp relay information trusted` на L3-релеї) та переконайтеся, що оренди DHCP заповнюють `show ip dhcp snooping binding`.',
          'Увімкніть `ip arp inspection vlan 20,40` із `validate src-mac dst-mac ip` та `ip verify source` на портах доступу; зафіксуйте втрату зв’язку з тестовим PLC зі статичним IP.',
          'Додайте `ip source binding <mac> vlan 40 <ip> interface <intf>` і підтвердьте успішність як ARP-розв’язання, так і проходження IP-трафіку без вимкнення DAI/IPSG для динамічних портів.'
        ]
      }
    },
    {
      title: 'DHCP Snooping, Option 82, Dynamic ARP Inspection, IP Source Guard i wyjątki dla przemysłowych PLC',
      designBrief:
        'Wdróż DHCP Snooping, uzgodnienie przekaźnika Option 82, Dynamic ARP Inspection oraz IP Source Guard w sieciach korporacyjnych i komórkach produkcyjnych OT bez odcinania sterowników PLC ze statycznym IP ani wywoływania burz rate-limit DAI.',
      overview:
        'First-Hop Security (FHS) buduje autorytatywną bazę powiązań IP-MAC-Port za pomocą `ip dhcp snooping` i egzekwuje ją poprzez Dynamic ARP Inspection (DAI) przeciwko zatruwaniu ARP oraz IP Source Guard (IPSG) przeciwko podszywaniu IP/MAC. W rzeczywistych kampusach i przemysłowych komórkach OT naiwne wdrożenie wywołuje natychmiastowe awarie: IOS-XE domyślnie wstawia DHCP Option 82 z `giaddr = 0.0.0.0` (przez co nadrzędne przekaźniki odrzucają pakiety), sterowniki PLC i kamery przemysłowe ze statycznym IP znikają, bo nigdy nie wysyłają DHCP, a limit 15 pps `arp-inspection` przełącza w `err-disable` głośne panele HMI lub nieskonfigurowane trunki.',
      keyConcepts: [
        {
          term: 'Trwałość bazy DHCP Snooping i granice zaufanych uplinków',
          detail:
            'Włączenie `ip dhcp snooping` globalnie i dla wybranych sieci VLAN odrzuca nieautoryzowane komunikaty DHCP Offer/ACK na niezaufanych portach, zapisując dynamiczne wiązania `(MAC, IP, Lease, VLAN, Interface)`. Skonfiguruj `ip dhcp snooping database flash:dhcp_snooping.db`, aby wiązania przetrwały restart przełącznika, i oznaczaj WYŁĄCZNIE autoryzowane trunki uplink (`ip dhcp snooping trust`) — nigdy porty dostępowe.'
        },
        {
          term: 'Pułapka odrzucania przez przekaźnik DHCP Option 82 (`giaddr=0.0.0.0`)',
          detail:
            'Domyślnie na Catalyst 9000 opcja `ip dhcp snooping information option` jest **włączona**. Przełącznik dostępowy L2 wstawia Option 82 (Circuit-ID / Remote-ID) do pakietów Discover klienta, gdy `giaddr` wciąż wynosi `0.0.0.0`. Zgodnie z RFC 3046 nadrzędny przekaźnik L3 (`ip helper-address`) lub serwer DHCP innej firmy odrzuca pakiety `giaddr=0.0.0.0` zawierające Option 82, dopóki na SVI/globalnej konfiguracji przekaźnika nie ustawi się `ip dhcp relay information trusted` LUB `no ip dhcp snooping information option` na przełączniku dostępowym L2.'
        },
        {
          term: 'Walidacja Dynamic ARP Inspection (DAI) i `err-disable` od limitu szybkości',
          detail:
            '`ip arp inspection vlan <list>` przechwytuje każdy pakiet ARP na portach niezaufanych i weryfikuje go względem tabeli wiązań DHCP Snooping (plus opcjonalna spójność nagłówków `validate dst-mac src-mac ip`). Porty niezaufane podlegają domyślnemu rygorystycznemu limitowi **15 pakietów/s** (`ip arp inspection limit rate 15`): agresywne skanery PLC, hosty wirtualizacji czy błędnie skonfigurowane trunki bez `ip arp inspection trust` szybko przechodzą w `err-disabled` (`arp-inspection`).'
        },
        {
          term: 'Wyjątki dla PLC ze statycznym IP: `ip source binding` kontra `arp access-list`',
          detail:
            'Przemysłowe sterowniki PLC, kontrolery CNC i drukarki termiczne ze statycznym IP nigdy nie wysyłają DHCP, więc DAI oraz IPSG (`ip verify source`) domyślnie odrzucają ich ruch. Dodanie `ip source binding <mac> vlan <v> <ip> interface <intf>` wstrzykuje trwały wpis statyczny do tabeli wiązań Snooping — spełniając **zarówno wymagania DAI, jak i IPSG**! Alternatywnie `arp access-list` podpięty przez `ip arp inspection filter <acl> vlan <v>` dopuszcza statyczny ARP tylko dla DAI, natomiast dodanie słowa kluczowego `static` niebezpiecznie nakazuje DAI ignorować WSZYSTKIE dynamiczne wiązania DHCP w całym VLAN-ie.'
        },
        {
          term: 'Narzut TCAM dla IP Source Guard (IPSG) i tryb Port-Security',
          detail:
            'Włączenie `ip verify source` programuje sprzętowe listy PACL w układach ASIC UADP filtrujące wejściowy źródłowy adres IP na port; dodanie `port-security` (`ip verify source port-security`) egzekwuje zarówno źródłowy IP, jak i źródłowy MAC (`DHCP Option 82` lub statyczne wiązanie + MAC z Port-Security) kosztem dodatkowych wpisów Security ACL TCAM na gęstych stosach dostępowych.'
        }
      ],
      architectureDetails: [
        'Decyzja projektowa dla Option 82 na granicy L2/L3: w czystych kampusach z dostępem L2 i SVI dystrybucji L3 zdecyduj z góry, czy serwery Infoblox/ISE/DHCP wykorzystują telemetrię Option 82 Circuit-ID. Jeśli nie jest wymagana, skonfiguruj `no ip dhcp snooping information option` globalnie na wszystkich przełącznikach dostępowych L2, aby nadrzędne przekaźniki nigdy nie odrzucały komunikatów Discover z `giaddr=0.0.0.0`; jeśli Option 82 jest wymagana do rozliczania IP na poziomie portu, włącz `ip dhcp relay information trusted` na dystrybucyjnych SVI L3 (i zweryfikuj kompatybilność agenta przekaźnika na serwerze DHCP).',
        'Warunki wstępne i limity platformy: przed wymuszeniem `ip arp inspection vlan` lub `ip verify source` w komórce produkcyjnej zinwentaryzuj 100% urządzeń ze statycznym IP (`show ip arp`, `show mac address-table`) i odczekaj co najmniej jeden pełny cykl odnowienia dzierżawy DHCP (lub wstępnie zasil `flash:dhcp_snooping.db` + statyczne wpisy `ip source binding`). Pamięć Security ACL TCAM układu UADP Catalyst 9300 obsługuje skończoną liczbę dynamicznych wiązań hostów IPSG — monitoruj `show platform hardware fed switch active fwd-asic resource tcam utilization` przy łączeniu IPSG z dużymi listami DACL lub TrustSec SGACL.',
        'Ostrzeżenie o ryzyku operacyjnym: zastosowanie `ip arp inspection filter <acl> vlan <id> static` nakazuje IOS-XE całkowite pominięcie bazy wiązań DHCP Snooping i odrzucenie KAŻDEGO hosta niewymienionego w `<acl>`, co natychmiast odcina wszystkie dynamiczne punkty końcowe DHCP w tym VLAN-ie! Podobnie ustawienie `ip arp inspection trust` na całym porcie wielourządzeniowej komórki PLC wyłącza ochronę przed podszywaniem ARP dla tego gniazda — utrzymuj `trust` ściśle na trunkach międzyprzełącznikowych, a pojedyncze statyczne urządzenia dopuszczaj przez `ip source binding` lub reguły `arp access-list` bez słowa `static`.',
        'Deterministyczny rollback: wyeksportuj przed zmianą `show ip dhcp snooping binding` oraz bazę konfiguracji (`copy running-config flash:pre-fhs.cfg`). Jeśli produkcyjne PLC lub klienci utracą przekazywanie ARP/IP po przełączeniu, wycofuj wymuszanie w odwrotnej kolejności zależności (`no ip verify source` na dotkniętych portach, następnie `no ip arp inspection vlan <id>`, przywracając porty `err-disabled` z `arp-inspection` poprzez `shutdown` / `no shutdown`), i przywróć najpierw dynamiczne wykrywanie DHCP przed ponownym wprowadzeniem wiązań statycznych.'
      ],
      cliTitles: [
        'Konfiguracja DHCP Snooping, DAI, IPSG i wyjątków dla statycznych PLC na Catalyst 9300',
        'Weryfikacja tabeli wiązań FHS, liczników odrzuceń DAI, IPSG i TCAM'
      ],
      expected:
        'Simulated evidence (offline lab model): `show ip dhcp snooping binding` wyświetla dynamiczne dzierżawy DHCP w VLAN-ie `20` obok statycznych wpisów `ip source binding` (`10.40.20.11`, `10.40.20.12`) w VLAN-ie `40`; `show ip verify source` pokazuje aktywny tryb filtrowania `ip-mac` (`active`) na `Gi1/0/12` i `Gi1/0/20`; `show ip arp inspection statistics vlan 40` raportuje zero odrzuceń `ACL Drops` oraz `DHCP Drops`.',
      comparisonTable: {
        title: 'Metody wyjątków dla statycznych PLC pod DAI i IPSG (IOS-XE 17.15)',
        headers: ['Metoda', 'Spełnia DAI?', 'Spełnia IPSG?', 'Klienci DHCP w tym samym VLAN-ie', 'Kompromis operacyjny'],
        rows: [
          ['`ip source binding <mac> vlan <v> <ip> intf`', 'Tak (zasila bazę Snooping)', 'Tak (programuje PACL IPSG)', 'Bez wpływu (współistnieją czysto)', 'Wymaga aktualizacji konfiguracji przy zmianie portu PLC'],
          ['`arp access-list` + `ip arp inspection filter <acl> vlan <v>`', 'Tak (najpierw baza, potem ACL)', 'Nie (IPSG ignoruje ARP ACL)', 'Bez wpływu (baza sprawdzana pierwsza)', 'Bezużyteczne, jeśli na porcie wymuszono także `ip verify source`'],
          ['`ip arp inspection filter <acl> vlan <v> static`', 'Tak (TYLKO ACL)', 'Nie', 'ODRZUCONO (omija bazę Snooping!)', 'Pułapka wysokiego ryzyka: odcina wszystkie dynamiczne hosty DHCP w VLAN-ie'],
          ['`ip arp inspection trust` na porcie brzegowym', 'Całkowicie omija DAI', 'Nie', 'Bez wpływu', 'Likwiduje ochronę przed spoofingiem ARP na tym gnieździe']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po włączeniu DHCP Snooping na oddziałowym stosie Catalyst 9300 z już zaufanymi trunkami uplink klienci DHCP wysyłają komunikaty Discover docierające do dystrybucyjnego SVI L3, lecz przekaźnik odrzuca je przed przekazaniem dalej',
          causes: [
            'Domyślna na przełączniku dostępowym L2 funkcja `ip dhcp snooping information option` wstawiła DHCP Option 82, gdy `giaddr` wynosił `0.0.0.0`, wywołując odrzucenie wg RFC 3046 na nadrzędnym SVI przekaźnika L3.',
            'Nadrzędny przełącznik dystrybucyjny nie ma ustawienia `ip dhcp relay information trusted` globalnie lub na poziomie SVI (`ip dhcp relay information trust-all`).'
          ],
          resolution: [
            'Wykonaj `show ip dhcp snooping`, aby potwierdzić stan wstawiania Option 82 i sprawdź `show ip dhcp snooping statistics` na przełącznikach dostępowych i dystrybucyjnych.',
            'Skonfiguruj `no ip dhcp snooping information option` na przełączniku dostępowym L2 (jeśli śledzenie Option 82 nie jest używane) albo dodaj `ip dhcp relay information trusted` na nadrzędnym SVI L3.'
          ]
        },
        {
          symptom:
            'Przemysłowa kamera wizyjna ze statycznym IP przepuszcza pakiety natychmiast po wyłączeniu IPSG, ale traci zarówno ruch ARP, jak i IP za każdym razem, gdy na Gi1/0/14 włączone są ip verify source i DAI',
          causes: [
            'Inżynier utworzył wyłącznie `arp access-list` (który spełnia wymagania DAI, lecz nie IPSG) i pominął `ip source binding` lub jawną rezerwację DHCP.',
            'Statyczny wpis `ip source binding` wskazuje błędny interfejs (`Gi1/0/13` zamiast `Gi1/0/14`) lub nie ma dopasowania MAC z `port-security`.'
          ],
          resolution: [
            'Wykonaj `show ip verify source interface Gi1/0/14` i `show ip dhcp snooping binding interface Gi1/0/14`, aby sprawdzić istnienie prawidłowego wiązania.',
            'Dodaj `ip source binding <camera-mac> vlan <vlan> <camera-ip> interface Gi1/0/14` (lub zamień konfigurację kamery na rezerwację DHCP przypiętą do MAC) i potwierdź, że `show ip arp inspection statistics` przestaje naliczać odrzucenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie `ip dhcp snooping` na przełączniku dostępowym Catalyst 9300 natychmiast przerywa dzierżawy DHCP w odizolowanym VLAN-ie, mimo że nadrzędny uplink dystrybucji ma już skonfigurowane `ip dhcp snooping trust`?',
          a: 'W systemie IOS-XE opcja `ip dhcp snooping information option` jest domyślnie włączona. Przełącznik dostępowy L2 wstrzykuje DHCP Option 82 do komunikatów Discover klienta, gdy `giaddr` wciąż wynosi `0.0.0.0`. Gdy ten pakiet Discover trafia do nadrzędnego SVI L3 działającego jako przekaźnik DHCP (`ip helper-address`), IOS-XE domyślnie odrzuca pakiety z Option 82 i `giaddr = 0.0.0.0`, chyba że na przekaźniku skonfigurowano `ip dhcp relay information trusted` albo na przełączniku dostępowym L2 wyłączono ją przez `no ip dhcp snooping information option`.',
          difficulty: 'Principal'
        },
        {
          q: 'Inżynier dodaje `ip arp inspection filter PLC_ARP_ACL vlan 40 static`, aby przepuścić trzy sterowniki Siemens PLC ze statycznym IP, a wszystkie 40 laptopów inżynierskich z DHCP w VLAN-ie 40 natychmiast traci rozwiązywanie ARP. Dlaczego?',
          a: 'Dopisanie słowa kluczowego `static` do `ip arp inspection filter` nakazuje DAI całkowicie pominąć bazę wiązań DHCP Snooping i oceniać WYŁĄCZNIE statyczną listę ARP ACL w VLAN-ie 40. Ponieważ 40 laptopów DHCP nie figuruje w `PLC_ARP_ACL`, DAI odrzuca każdy pakiet ARP z laptopów. Pominięcie słowa `static` pozwala DAI najpierw odpytać bazę wiązań Snooping i sięgać do ARP ACL tylko dla statycznych hostów bez DHCP.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym operacyjnie różni się `ip source binding` od `arp access-list`, gdy w komórce produkcyjnej wymuszone są jednocześnie Dynamic ARP Inspection oraz IP Source Guard (`ip verify source`)?',
          a: '`arp access-list` weryfikuje wyłącznie pakiety ARP warstwy 2 dla DAI — NIE programuje sprzętowej listy PACL używanej przez IP Source Guard (`ip verify source`), więc IPSG nadal odrzuca wszystkie pakiety IP ze statycznego PLC. Natomiast `ip source binding <mac> vlan <v> <ip> interface <intf>` zasila bezpośrednio tabelę wiązań Snooping, spełniając jednocześnie walidację ARP przez DAI oraz sprzętowe filtrowanie IP/MAC przez IPSG.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nieograniczone serie pakietów ARP na niezaufanym porcie Catalyst 9300 wywołują stan `err-disabled` (`arp-inspection`) już przy 15 pakietach na sekundę i jak bezpiecznie dobrać próg dla sterowników przemysłowych?',
          a: 'Cisco DAI wymusza domyślny limit szybkości 15 pakietów ARP na sekundę (`burst interval 1`) na każdym niezaufanym interfejsie, aby chronić procesor przełącznika przed zalewem ARP kierowanym do CPU. Trunk uplink bez `ip arp inspection trust` lub hiperwizor/brama przemysłowa skanująca wiele PLC z łatwością przekracza 15 pps i trafia w `err-disabled`. Zawsze ufaj trunkom międzyprzełącznikowym, zmierz szczytowe legalne natężenie ARP na portach bram OT i dostrój `ip arp inspection limit rate <pps> burst interval <sec>` (np. 30–50 pps) w parze z kontrolowanym `errdisable recovery cause arp-inspection`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie DHCP Snooping Option 82, DAI i IPSG z wyjątkami statycznych PLC',
        objectives: [
          'Czysto rozwiązać problem odrzucania Option 82 z `giaddr=0.0.0.0` przez przekaźnik między przełącznikiem dostępowym L2 a SVI dystrybucji L3.',
          'Skonfigurować DAI + IPSG w VLAN-ie 40 ze statycznym wyjątkiem `ip source binding` dla PLC bez DHCP obok dynamicznych laptopów DHCP.'
        ],
        steps: [
          'Włącz `ip dhcp snooping` w VLAN-ach 20 i 40 z `ip dhcp snooping trust` na uplinku i przetestuj awarię DHCP przy aktywnej opcji Option 82 bez zaufania przekaźnika.',
          'Skonfiguruj `no ip dhcp snooping information option` (lub `ip dhcp relay information trusted` na przekaźniku L3) i potwierdź, że dzierżawy DHCP wypełniają `show ip dhcp snooping binding`.',
          'Włącz `ip arp inspection vlan 20,40` z `validate src-mac dst-mac ip` oraz `ip verify source` na portach brzegowych; zaobserwuj odcięcie testowego PLC ze statycznym IP.',
          'Dodaj `ip source binding <mac> vlan 40 <ip> interface <intf>` i zweryfikuj poprawne rozwiązywanie ARP oraz przepływ danych IP bez wyłączania DAI/IPSG dla portów dynamicznych.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. c9k-sec-portsec-storm-macflap
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-sec-portsec-storm-macflap',
    {
      title: 'Port-Security, флуд Unknown Unicast, Storm Control та усунення MAC Flap',
      designBrief:
        'Налаштовуйте Port-Security для робочих місць із двома MAC (VoIP/док-станції) без самоспричинених відмов, обмежуйте мікрошторми broadcast/multicast через пороги гістерезису, стримуйте флуд unknown unicast та локалізуйте петлі `%SW_MATM-4-MACFLAP_NOTIF`.',
      overview:
        'Аномалії L2 на рівні доступу часто переростають у загальнокампусні сповільнення ще до того, як хтось помітить один вимкнений порт. Агресивний `port-security` без старіння неактивності блокує спільні hot-desking місця щоразу, коли за IP-телефоном підключається другий ноутбук; надто жорсткий `storm-control` вимикає легітимний трафік multicast/VDI; а асиметрична маршрутизація чи розбіжність таймерів CAM/ARP спричиняє постійний флуд unknown unicast крізь усі транки. Тим часом аварії `%SW_MATM-4-MACFLAP_NOTIF` вказують або на петлю в некерованому настільному мінікомутаторі, або на неправильне об’єднання NIC двопортового сервера.',
      keyConcepts: [
        {
          term: 'Динамічний, Sticky та статичний Port-Security і ліміти для VoIP/ПК із двома MAC',
          detail:
            'На робочих місцях із ПК за IP-телефоном Cisco (`switchport voice vlan 110`) один порт бачить щонайменше 2–3 MAC-адреси одночасно (MAC телефону в data/voice VLAN + MAC ноутбука + MAC док-станції USB-C). Налаштовуйте `switchport port-security maximum 3`, опційні обмеження на VLAN (`maximum 2 vlan access` і `maximum 1 vlan voice`) та `aging time 60` + `aging type inactivity`, щоб змінні док-станції чисто виходили за часом неактивності замість забивання постійних записів `sticky`.'
        },
        {
          term: 'Режими порушення: `shutdown` проти `restrict` і `protect`',
          detail:
            '`shutdown` (типово) миттєво переводить порт у `err-disabled` — обриваючи і IP-телефон, і робочу станцію до ручного скидання чи авто-відновлення (`errdisable recovery cause psecure-violation`). `restrict` відкидає кадри неавторизованого вихідного MAC, зберігаючи легітимні вивчені MAC (зокрема IP-телефон!) онлайн І генерує SNMP/Syslog трапи + лічильники порушень. `protect` тихо відкидає без логування чи лічильників, засліплюючи SOC і NOC.'
        },
        {
          term: 'Гістерезис підняття/спадання Storm-Control і керування дією',
          detail:
            '`storm-control broadcast level 10.00 5.00` (у відсотках швидкості порту або детермінованих `bps` / `pps`) активує апаратне приглушення при досягненні `10%` вхідного широкомовного трафіку і повертає нормальне пересилання лише після зниження нижче `5%`. Завжди поєднуйте спершу зі `storm-control action trap` на чутливих аплінках або портах IoT, залишаючи `storm-control action shutdown` суворо для недовірених гостьових/конференц-розеток.'
        },
        {
          term: 'Флуд Unknown Unicast (`switchport block unicast` та розбіжність таймерів CAM/ARP)',
          detail:
            'Коли комутатор отримує unicast-кадр, чий MAC призначення відсутній у таблиці CAM (типове старіння 300 секунд), тоді як ARP-таблиця маршрутизатора розподілу все ще кешує IP (типовий таймаут 4 години / 14 400 секунд), комутатор розсилає кожен пакет у ВСІ порти цього VLAN — імітуючи широкомовний шторм! Пом’якшення включає узгодження старіння ARP та MAC (або `mac address-table aging-time`), застосування `switchport block unicast` на чисто периферійних портах, яким ніколи не потрібен невідомий флуд, і виправлення шляхів асиметричної маршрутизації.'
        },
        {
          term: 'Тріаж аварій `%SW_MATM-4-MACFLAP_NOTIF`',
          detail:
            'Стрибки MAC-адрес виникають, коли ідентичний вихідний MAC швидко приходить із двох різних інтерфейсів (`Gi1/0/18` і `Po1`). Розрізняйте три першопричини: (1) некерований 5-портовий настільний мінікомутатор, закільцьований у дві настінні розетки, (2) сервер із двома NIC у режимі `balance-rr` / активний-активний NIC teaming без LACP поверх незалежних портів або (3) міст гіпервізора / MAC віртуальної машини, що мігрує туди-сюди між неузгодженими аплінками.'
        }
      ],
      architectureDetails: [
        'Ергономіка Port-Security і док-станцій: сучасні ноутбуки з док-станціями USB-C/Thunderbolt показують вшитий MAC дока поряд із Wi-Fi/PXE або віртуальним адаптером, тоді як IP-телефони Cisco реєструються і у voice VLAN, і тимчасово в access VLAN через CDP/LLDP. Задання `maximum 1` або `sticky` без `aging` гарантує понеділкові заявки про блокування на поверхах із hot-desking. Використання динамічного вивчення з `maximum 3` (`maximum 2 vlan access`, `maximum 1 vlan voice`), `aging time 60`, `aging type inactivity` і `violation restrict` зупиняє несанкціоновані концентратори, зберігаючи доступність VoIP 911/112.',
        'Передумови та обмеження платформи: ніколи не вмикайте `switchport port-security` на транкових аплінках, портах-учасниках EtherChannel (`Po1`), призначеннях SPAN або концентраторах 802.1X multi-host із десятками пристроїв за портом без належного масштабування `maximum`; Catalyst 9300 застосовує апаратні пороги `storm-control` на зріз ASIC дискретними кроками відсотків/pps (`show storm-control` показує округлені апаратні значення). `switchport block unicast` блокує вихідний флуд unknown unicast у напрямку порту доступу — ніколи не застосовуйте його на міжкомутаторних транках або портах із «мовчазними» серверами, що очікують початкової досяжності ARP/unicast без попереднього навчання вгору.',
        'Попередження про операційний ризик: поєднання `storm-control unicast` із надто жорстким порогом (напр., `level 10.00`) на 1G-порту доступу, що обслуговує робочу станцію multicast/VDI або приймач резервних копій, може відкидати легітимний TCP-трафік під час тимчасових промахів CAM або високонавантажених сплесків, а `storm-control action shutdown` на немаркованому порту конференц-зали може вимкнути всю президію. Так само гасіння шторму MAC flap вимкненням STP замість пошуку фізичної петлі перетворює локальний флеп на загальнокампусний широкомовний колапс.',
        'Детермінований відкат (Rollback): зафіксуйте базові налаштування `show port-security` і `show storm-control` перед масовим захистом портів доступу (`copy running-config flash:pre-portsec.cfg`). Якщо порти hot-desking заблокують легітимних користувачів, перемкніть `violation shutdown` на `violation restrict` (або підніміть `maximum` / увімкніть `aging type inactivity`), відновіть порти з `err-disabled` (`errdisable recovery cause psecure-violation`), а якщо `switchport block unicast` зламає тихі IoT-сенсори, негайно виконайте `no switchport block unicast` на відповідних інтерфейсах.'
      ],
      cliTitles: [
        'Налаштування Port-Security для VoIP/ПК, Storm-Control і захисту від флуду Unknown Unicast на Catalyst 9300',
        'Тріаж Port-Security, Storm-Control, Unknown Unicast та MAC Flap'
      ],
      expected:
        'Simulated evidence (offline lab model): `show port-security interface Gi1/0/22` підтверджує `Port Status: Secure-up`, `Violation Mode: Restrict`, `Maximum MAC Addresses: 3`, `Aging Time: 60 mins`, `Aging Type: Inactivity`; `show storm-control broadcast` показує `Filter State: Forwarding` із `Upper: 10.00%` / `Lower: 5.00%`; `show mac address-table notification mac-move` визначає точний MAC, що стрибає, VLAN та конкуруючі порти.',
      comparisonTable: {
        title: 'Режими порушення Port-Security та дії Storm-Control',
        headers: ['Контроль / Режим', 'Вплив на трафік при порушенні', 'Syslog / SNMP Trap', 'Рекомендований сценарій у кампусі'],
        rows: [
          ['Port-Security `shutdown`', 'Відкидає весь трафік (`err-disabled`), вкл. IP-телефон', 'Так (миттєвий трап)', 'Бездоглядні розетки у публічних холах'],
          ['Port-Security `restrict`', 'Відкидає лише зайвий MAC; валідний телефон/ПК працює', 'Так (обмежений трап + лічильник)', 'Корпоративні робочі місця VoIP + hot-desking'],
          ['Port-Security `protect`', 'Тихо відкидає зайвий MAC', 'Ні (нульова видимість)', 'Уникайте в продакшені; сліпить моніторинг SOC/NOC'],
          ['Storm-Control `action trap`', 'Обмежує трафік вище верхнього порогу до < нижнього', 'Так (сповіщення SNMP/Syslog)', 'Аплінки, комірки IoT та критичні порти AP'],
          ['Storm-Control `action shutdown`', 'Повністю переводить порт у `err-disabled` при перевищенні', 'Так', 'Недовірені гостьові та конференц-порти Ethernet']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Користувачі, які підключають новий ноутбук до ПК-порту IP-телефона Cisco, одразу втрачають і голос, і дані, поки show port-security показує зростання Security Violation Count на Gi1/0/22',
          causes: [
            'Порт використовує `switchport port-security maximum 1` (або `maximum 2` зі sticky MAC, зайнятими док-станцією попереднього користувача) у поєднанні з `violation shutdown`.',
            'Постійні записи `sticky` не мали `aging time` / `aging type inactivity`, вичерпавши слоти MAC на робочих місцях hot-desk.'
          ],
          resolution: [
            'Виконайте `show port-security interface Gi1/0/22` і `show port-security address interface Gi1/0/22`, щоб перевірити зайняті слоти MAC проти `Maximum MAC Addresses`.',
            'Очистіть застарілі записи (`clear port-security sticky interface Gi1/0/22`), підніміть `maximum 3` (`maximum 2 vlan access`, `maximum 1 vlan voice`), додайте `aging time 60` + `aging type inactivity` і перейдіть на `violation restrict`.'
          ]
        },
        {
          symptom:
            'Catalyst 9300 реєструє %SW_MATM-4-MACFLAP_NOTIF кожні 2 секунди між Gi1/0/18 і транком Po1, тоді як лічильники змін топології STP не ростуть',
          causes: [
            'Сервер із двома NIC або хост ESXi, підключений до `Gi1/0/18` та іншого комутатора доступу за `Po1`, використовує активний-активний NIC teaming (`balance-rr` / `ALB`) без LACP/EtherChannel, надсилаючи один MAC із двох різних портів.',
            'Некерований мінікомутатор або бездротовий міст на `Gi1/0/18` закільцьовує клієнтські кадри назад крізь іншу настінну розетку, фільтруючи BPDU STP.'
          ],
          resolution: [
            'Виконайте `show mac address-table notification mac-move` та `show logging | include MACFLAP`, щоб зафіксувати точний OUI проблемного MAC і вихідні порти.',
            'Перевірте CDP/LLDP (`show lldp neighbors`) і коротко вимкніть `Gi1/0/18`, щоб відрізнити неправильний teaming NIC сервера (виправити на LACP active-active або active-standby) від несанкціонованого настільного хаба (увімкнути BPDU Guard + Port-Security).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому кампусні архітектори часто обирають `switchport port-security violation restrict` замість `shutdown` на портах переговорних кімнат та VoIP-столів, і чому не рекомендується `protect`?',
          a: 'За `violation shutdown` підключення другого неавторизованого пристрою за IP-телефоном миттєво переводить увесь інтерфейс у `err-disabled` — обриваючи активний дзвінок VoIP/911 і вимагаючи відновлення порту службою підтримки. `restrict` відкидає кадри лише від неавторизованого надлишкового MAC, залишаючи вже авторизований телефон і ноутбук онлайн, та генерує syslog/SNMP сповіщення про порушення; `protect` відкидає мовчки без лічильників порушень або сповіщень, приховуючи спроби підключення сторонніх комутаторів від моніторингу безпеки.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли на порту налаштовано `switchport port-security` для IP-телефона (VLAN 110) і ноутбука в док-станції (VLAN 10), де ноутбуки міняються двічі на день, чому `sticky` без `aging` спричиняє понеділкові звернення до підтримки?',
          a: 'Навчання `sticky` MAC перетворює динамічно вивчені MAC-адреси на постійні записи конфігурації, які типово ніколи не застарівають (`Aging Time: 0 mins`). Щойно два різні ноутбуки hot-desking та IP-телефон займуть слоти `maximum 3`, четвертий легітимний ноутбук пізніше викликає миттєве порушення безпеки. Заміна `sticky` динамічним навчанням із `aging time 60` і `aging type inactivity` (або ввімкнення `aging static`, якщо `sticky` обов’язковий) автоматично звільняє невикористовувані MAC-адреси доків.',
          difficulty: 'Senior'
        },
        {
          q: 'Як працюють пороги гістерезису підняття/спадання `storm-control` (`level 10.00 5.00`) з `action shutdown` проти `action trap`, і чому задання `storm-control unicast` може порушити асиметричні навантаження або навантаження з холодним кешем?',
          a: 'Широкомовний/груповий трафік пересилається нормально, доки вхідна швидкість не перевищить поріг підняття (`10.00%`), після чого ASIC відкидає надлишкові штормові пакети (і надсилає трапи або вимикає порт за `action shutdown`), доки трафік не впаде нижче порогу спадання (`5.00%`) — це усуває часті коливання. Застосування `storm-control unicast` дроселює ВЕСЬ unicast-трафік (або невідомий/відомий unicast залежно від платформи) під час великих резервних копій або тимчасових промахів CAM-таблиці, створюючи ризик зупинки пропускної здатності застосунків замість ізоляції справжніх L2-штормів.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли `%SW_MATM-4-MACFLAP_NOTIF` сигналізує між `Gi1/0/5` і `Po1` на Catalyst 9300, як відрізнити петлю некерованого мінікомутатора від неправильно об’єднаного двопортового сервера?',
          a: 'Перевірте `show mac address-table notification mac-move`: помилка NIC teaming сервера (`balance-rr` або режим без участі комутатора між двома різними комутаторами) змушує коливатися між `Gi1/0/5` і `Po1` ЛИШЕ один MAC із OUI цього сервера за нормального завантаження й нульового зростання STP TCN. Натомість петля некерованого мінікомутатора зазвичай викликає одночасні стрибки десятків різних клієнтських/маршрутизаторних MAC поряд зі стрімким зростанням лічильників broadcast, високих черг CPU punt та змін топології STP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Налаштування Port-Security для двох MAC, гістерезису Storm-Control та діагностики MAC Flap',
        objectives: [
          'Перевірити роботу VoIP + ноутбука з двома MAC у режимі `violation restrict` та `aging type inactivity`.',
          'Змоделювати та відстежити подію MAC flap через `show mac address-table notification mac-move`.'
        ],
        steps: [
          'Налаштуйте `Gi1/0/10` з access VLAN 20, voice VLAN 110, `port-security maximum 3`, `aging time 60`, `aging type inactivity` і `violation restrict`.',
          'Підключіть голосовий телефон + основний ноутбук, переконайтеся, що `show port-security address` відображає авторизовані записи, потім додайте третій сторонній MAC і перевірте, що голос/основний трафік не переривається, поки зростає `Security Violation Count`.',
          'Увімкніть `mac address-table notification mac-move` глобально та змоделюйте появу однакового вихідного MAC поперемінно на двох портах доступу; перевірте `show logging` і `show mac address-table notification mac-move`.',
          'Переконайтеся, що `storm-control broadcast level 10.00 5.00` з `action trap` коректно округлюється до апаратних інтервалів UADP у `show storm-control broadcast`.'
        ]
      }
    },
    {
      title: 'Port-Security, zalewanie Unknown Unicast, Storm Control i usuwanie MAC Flap',
      designBrief:
        'Dostrojenie Port-Security dla stanowisk z dwoma adresami MAC (VoIP/stacje dokujące) bez wywoływania własnych awarii, ograniczenie mikroburz broadcast/multicast przez progi histerezy, powstrzymywanie zalewania unknown unicast oraz izolowanie pętli `%SW_MATM-4-MACFLAP_NOTIF`.',
      overview:
        'Anomalie warstwy 2 na brzegu sieci często przeradzają się w spowolnienia całego kampusu, zanim ktokolwiek zauważy pojedynczy wyłączony port. Agresywny `port-security` bez wygaszania nieaktywności blokuje współdzielone stanowiska hot-desk za każdym razem, gdy za telefonem IP zostanie podłączony drugi laptop; zbyt ciasny `storm-control` odcina poprawny ruch multicast/VDI; a asymetryczny routing lub rozjazd timerów CAM/ARP wywołuje ciągłe zalewanie ruchem unknown unicast przez wszystkie trunki. Jednocześnie alarmy `%SW_MATM-4-MACFLAP_NOTIF` wskazują na pętlę w niezarządzalnym miniprzełączniku biurkowym lub błędną agregację kart NIC na serwerze dwuportowym.',
      keyConcepts: [
        {
          term: 'Dynamiczny, Sticky i statyczny Port-Security oraz limity dla stanowisk VoIP/PC z dwoma MAC',
          detail:
            'Na biurkach łączących komputer za telefonem Cisco IP (`switchport voice vlan 110`) pojedynczy port widzi co najmniej 2–3 adresy MAC jednocześnie (MAC telefonu w sieci data/voice + MAC laptopa + MAC stacji dokującej USB-C). Skonfiguruj `switchport port-security maximum 3`, opcjonalne limity na VLAN (`maximum 2 vlan access` i `maximum 1 vlan voice`) oraz `aging time 60` + `aging type inactivity`, aby wymieniane stacje dokujące wygasały czysto zamiast zapychać trwałe wpisy `sticky`.'
        },
        {
          term: 'Tryby naruszenia: `shutdown` kontra `restrict` i `protect`',
          detail:
            '`shutdown` (domyślny) natychmiast wprowadza port w `err-disabled` — przerywając zarówno działanie telefonu IP, jak i stacji roboczej do czasu ręcznego odblokowania lub auto-odzyskania (`errdisable recovery cause psecure-violation`). `restrict` odrzuca ramki z nieautoryzowanego źródłowego MAC, utrzymując już nauczone poprawne adresy MAC (w tym telefon IP!) online ORAZ generuje trapy SNMP/Syslog + liczniki naruszeń. `protect` odrzuca po cichu bez logowania ani liczników, oślepiając zespoły SOC i NOC.'
        },
        {
          term: 'Histereza progów narastania/opadania Storm-Control i zarządzanie akcją',
          detail:
            '`storm-control broadcast level 10.00 5.00` (procent przepustowości portu albo deterministyczne `bps` / `pps`) aktywuje sprzętowe tłumienie po przekroczeniu `10%` ruchu rozgłoszeniowego na wejściu i wznawia normalne przekazywanie dopiero po spadku poniżej `5%`. Zawsze zaczynaj od `storm-control action trap` na wrażliwych uplinkach produkcyjnych lub portach IoT, rezerwując `storm-control action shutdown` wyłącznie dla niezaufanych gniazd gościnnych i konferencyjnych.'
        },
        {
          term: 'Zalewanie Unknown Unicast (`switchport block unicast` oraz rozjazd timerów CAM/ARP)',
          detail:
            'Gdy przełącznik otrzymuje ramkę unicast, której docelowy MAC nie znajduje się w tabeli CAM (domyślny czas wygasania 300 sekund), podczas gdy tabela ARP routera dystrybucyjnego nadal buforuje adres IP (domyślny timeout 4 godziny / 14 400 sekund), przełącznik rozsyła każdy pakiet na WSZYSTKIE porty w tym VLAN-ie — imitując burzę rozgłoszeniową! Łagodzenie obejmuje wyrównanie wygasania ARP i MAC (lub `mac address-table aging-time`), zastosowanie `switchport block unicast` na czysto brzegowych portach niewymagających nieznanego zalewania oraz naprawę ścieżek routingu asymetrycznego.'
        },
        {
          term: 'Triaż alarmów `%SW_MATM-4-MACFLAP_NOTIF`',
          detail:
            'Przeskoki MAC pojawiają się, gdy dokładnie ten sam źródłowy MAC dociera szybko przez dwa różne interfejsy (`Gi1/0/18` oraz `Po1`). Rozróżniaj trzy przyczyny źródłowe: (1) niezarządzalny 5-portowy miniprzełącznik biurkowy zapętlony do dwóch gniazd ściennych, (2) serwer z dwoma kartami NIC skonfigurowany w trybie `balance-rr` / aktywny-aktywny NIC teaming bez LACP na niezależnych portach albo (3) most hiperwizora / MAC maszyny wirtualnej migrujący tam i z powrotem po nieskoordynowanych uplinkach.'
        }
      ],
      architectureDetails: [
        'Ergonomia Port-Security i stacji dokujących: nowoczesne laptopy ze stacjami dokującymi USB-C/Thunderbolt prezentują wbudowany adres MAC stacji obok karty Wi-Fi/PXE lub wirtualnego adaptera, a telefony Cisco IP rejestrują się zarówno w voice VLAN, jak i tymczasowo w access VLAN przez CDP/LLDP. Ustawienie `maximum 1` lub `sticky` bez `aging` gwarantuje poniedziałkowe zgłoszenia o blokadach na piętrach hot-desking. Użycie dynamicznego uczenia z `maximum 3` (`maximum 2 vlan access`, `maximum 1 vlan voice`), `aging time 60`, `aging type inactivity` i `violation restrict` powstrzymuje nieautoryzowane koncentratory, zachowując dostępność połączeń alarmowych VoIP.',
        'Warunki wstępne i limity platformy: nigdy nie włączaj `switchport port-security` na trunkach uplink, portach składowych EtherChannel (`Po1`), portach docelowych SPAN ani koncentratorach 802.1X multi-host z dziesiątkami urządzeń za portem bez odpowiedniego dobrania `maximum`; Catalyst 9300 wymusza sprzętowe progi `storm-control` na wycinek ASIC w dyskretnych przedziałach procentowych/pps (`show storm-control` ujawnia zaokrąglone wartości sprzętowe). `switchport block unicast` blokuje zalewanie unknown unicast wychodzące w stronę portu dostępowego — nigdy nie stosuj go na trunkach międzyprzełącznikowych ani na portach obsługujących ciche serwery oczekujące początkowej osiągalności ARP/unicast bez wcześniejszego nauczenia w górę sieci.',
        'Ostrzeżenie o ryzyku operacyjnym: łączenie `storm-control unicast` ze zbyt agresywnym progiem (np. `level 10.00`) na porcie dostępowym 1G obsługującym stację multicast/VDI lub odbiornik kopii zapasowych może odrzucać poprawny ruch TCP podczas chwilowych chybień CAM lub intensywnych serii pakietów, natomiast `storm-control action shutdown` na nieoznaczonym porcie sali konferencyjnej może wyłączyć całe prezydium. Podobnie tłumienie burzy MAC flap poprzez wyłączenie STP zamiast znalezienia fizycznej pętli zamienia lokalne przeskoki w ogólnokampusowe załamanie rozgłoszeniowe.',
        'Deterministyczny rollback: zapisz bazowe ustawienia `show port-security` i `show storm-control` przed masowym utwardzaniem portów dostępowych (`copy running-config flash:pre-portsec.cfg`). Jeśli porty hot-desking zablokują uprawnionych użytkowników, zmień `violation shutdown` na `violation restrict` (lub zwiększ `maximum` / włącz `aging type inactivity`), przywróć porty w `err-disabled` (`errdisable recovery cause psecure-violation`), a jeśli `switchport block unicast` zablokuje ciche czujniki IoT, usuń natychmiast `no switchport block unicast` na odpowiednich interfejsach.'
      ],
      cliTitles: [
        'Konfiguracja Port-Security dla VoIP/PC, Storm-Control i ochrony przed Unknown Unicast na Catalyst 9300',
        'Triaż Port-Security, Storm-Control, Unknown Unicast oraz MAC Flap'
      ],
      expected:
        'Simulated evidence (offline lab model): `show port-security interface Gi1/0/22` potwierdza `Port Status: Secure-up`, `Violation Mode: Restrict`, `Maximum MAC Addresses: 3`, `Aging Time: 60 mins`, `Aging Type: Inactivity`; `show storm-control broadcast` pokazuje `Filter State: Forwarding` z `Upper: 10.00%` / `Lower: 5.00%`; `show mac address-table notification mac-move` wskazuje dokładny skaczący adres MAC, VLAN i konkurujące porty.',
      comparisonTable: {
        title: 'Tryby naruszenia Port-Security i akcje Storm-Control',
        headers: ['Mechanizm / Tryb', 'Wpływ na ruch przy naruszeniu', 'Syslog / SNMP Trap', 'Zalecane zastosowanie w kampusie'],
        rows: [
          ['Port-Security `shutdown`', 'Odrzuca cały ruch (`err-disabled`) wraz z telefonem IP', 'Tak (natychmiastowy trap)', 'Nienadzorowane gniazda w publicznych holach'],
          ['Port-Security `restrict`', 'Odrzuca tylko nadmiarowy MAC; poprawny telefon/PC działa', 'Tak (limitowany trap + licznik)', 'Korporacyjne stanowiska VoIP + hot-desking'],
          ['Port-Security `protect`', 'Odrzuca nadmiarowy MAC po cichu', 'Nie (zerowa widoczność)', 'Unikać w produkcji; oślepia monitoring SOC/NOC'],
          ['Storm-Control `action trap`', 'Dławi ruch powyżej progu narastania aż spadnie < opadania', 'Tak (alert SNMP/Syslog)', 'Uplinki, komórki IoT i krytyczne porty AP'],
          ['Storm-Control `action shutdown`', 'Całkowicie wyłącza port w `err-disabled` po przekroczeniu', 'Tak', 'Niezaufane konferencyjne/gościnne porty Ethernet']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Użytkownicy podłączający nowy laptop do portu PC w telefonie Cisco IP natychmiast tracą jednocześnie głos i dane, podczas gdy show port-security wykazuje wzrost Security Violation Count na Gi1/0/22',
          causes: [
            'Port korzysta z `switchport port-security maximum 1` (lub `maximum 2` ze wpisami sticky MAC wciąż zajętymi przez zadokowany laptop poprzedniego użytkownika) w połączeniu z `violation shutdown`.',
            'Trwałe wpisy `sticky` nie miały `aging time` / `aging type inactivity`, wyczerpując limit slotów MAC na stanowiskach hot-desk.'
          ],
          resolution: [
            'Wykonaj `show port-security interface Gi1/0/22` oraz `show port-security address interface Gi1/0/22`, aby porównać zajęte sloty MAC z `Maximum MAC Addresses`.',
            'Wyczyść nieaktualne wpisy (`clear port-security sticky interface Gi1/0/22`), podnieś `maximum 3` (`maximum 2 vlan access`, `maximum 1 vlan voice`), dodaj `aging time 60` + `aging type inactivity` i przejdź na `violation restrict`.'
          ]
        },
        {
          symptom:
            'Catalyst 9300 loguje %SW_MATM-4-MACFLAP_NOTIF co 2 sekundy między Gi1/0/18 a trunkiem Po1, podczas gdy liczniki zmian topologii STP pozostają płaskie',
          causes: [
            'Serwer z dwiema kartami NIC lub host ESXi podpięty do `Gi1/0/18` i innego przełącznika dostępowego za `Po1` używa aktywny-aktywny NIC teaming (`balance-rr` / `ALB`) bez LACP/EtherChannel, nadając ten sam MAC z dwóch różnych portów.',
            'Niezarządzalny miniprzełącznik lub most bezprzewodowy na `Gi1/0/18` zapętla ramki klientów z powrotem przez inne gniazdo ścienne, filtrując ramki BPDU STP.'
          ],
          resolution: [
            'Wykonaj `show mac address-table notification mac-move` i `show logging | include MACFLAP`, aby uchwycić dokładny prefiks OUI skaczącego MAC-a oraz porty źródłowe.',
            'Sprawdź CDP/LLDP (`show lldp neighbors`) i wyłącz na chwilę `Gi1/0/18`, aby ustalić, czy MAC należy do wielointerfejsowej karty serwera (napraw przez konfigurację LACP active-active lub active-standby), czy do obcego koncentratora biurkowego (włącz BPDU Guard + Port-Security).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekci kampusowi często wybierają `switchport port-security violation restrict` zamiast `shutdown` na portach sal konferencyjnych i biurek VoIP, oraz dlaczego odradza się `protect`?',
          a: 'Przy `violation shutdown` podłączenie drugiego nieautoryzowanego urządzenia za telefonem IP natychmiast wprowadza cały interfejs w stan `err-disabled` — przerywając aktywne połączenie VoIP/alarmowe i wymagając odblokowania portu przez helpdesk. `restrict` odrzuca wyłącznie ramki z nieautoryzowanego nadmiarowego MAC, utrzymując już autoryzowany telefon i laptop online oraz generuje alerty syslog/SNMP o naruszeniu; `protect` odrzuca po cichu bez inkrementacji liczników naruszeń ani alertów, ukrywając próby podpinania nieautoryzowanych switchy przed monitoringiem bezpieczeństwa.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy konfigurujesz `switchport port-security` na porcie obsługującym telefon IP (VLAN 110) oraz zadokowanego laptopa (VLAN 10), gdzie laptopy zmieniają się dwa razy dziennie, dlaczego `sticky` bez `aging` wywołuje poniedziałkowe zgłoszenia serwisowe?',
          a: 'Uczenie `sticky` MAC przekształca dynamicznie poznane adresy MAC w trwałe wpisy konfiguracji, które domyślnie nigdy nie wygasają (`Aging Time: 0 mins`). Gdy dwa różne laptopy hot-desking oraz telefon IP zajmą `maximum 3` sloty tabeli, czwarty uprawniony laptop przybywający później wywołuje natychmiastowe naruszenie bezpieczeństwa. Zastąpienie `sticky` dynamicznym uczeniem z `aging time 60` oraz `aging type inactivity` (lub włączenie `aging static`, jeśli `sticky` jest wymagane) automatycznie zwalnia nieużywane adresy MAC stacji dokujących.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak działają progi histerezy narastania i opadania `storm-control` (`level 10.00 5.00`) z `action shutdown` kontra `action trap` i dlaczego ustawienie `storm-control unicast` może zakłócić ruch asymetryczny lub z zimnym buforem?',
          a: 'Ruch broadcast/multicast jest przekazywany normalnie do momentu przekroczenia progu narastania (`10.00%`), kiedy układ ASIC odrzuca nadmiarowe pakiety burzowe (i wysyła trapy lub wprowadza `err-disabled` przy `action shutdown`), dopóki natężenie wejściowe nie spadnie poniżej progu opadania (`5.00%`) — zapobiegając szybkim oscylacjom. Zastosowanie `storm-control unicast` dławi CAŁY ruch unicast (lub nieznany/znany unicast zależnie od platformy) podczas dużych kopii zapasowych lub chwilowych chybień w tabeli CAM, grożąc zablokowaniem przepustowości aplikacji zamiast odizolowania rzeczywistych burz L2.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy alarm `%SW_MATM-4-MACFLAP_NOTIF` pojawia się między `Gi1/0/5` a `Po1` na Catalyst 9300, jak odróżnisz pętlę niezarządzalnego miniprzełącznika od błędnie zagregowanego serwera z dwiema kartami NIC?',
          a: 'Sprawdź `show mac address-table notification mac-move`: błąd agregacji NIC na serwerze (`balance-rr` lub tryb niezależny od przełącznika na dwóch osobnych switchach) powoduje oscylowanie między `Gi1/0/5` a `Po1` WYŁĄCZNIE jednego adresu MAC tego serwera przy normalnym obciążeniu i zerowym wzroście STP TCN. Natomiast pętla niezarządzalnego miniprzełącznika powoduje zazwyczaj jednoczesne przeskoki dziesiątek różnych adresów MAC klientów i routerów wraz z gwałtownym wzrostem liczników broadcast, wysokim obciążeniem kolejek punt CPU oraz zmianami topologii STP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie Port-Security dla dwóch MAC, histerezy Storm-Control i diagnostyki MAC Flap',
        objectives: [
          'Zweryfikować działanie VoIP + laptopa z dwoma MAC przy użyciu `violation restrict` oraz `aging type inactivity`.',
          'Wywołać i prześledzić symulowane zdarzenie MAC flap za pomocą `show mac address-table notification mac-move`.'
        ],
        steps: [
          'Skonfiguruj `Gi1/0/10` z access VLAN 20, voice VLAN 110, `port-security maximum 3`, `aging time 60`, `aging type inactivity` i `violation restrict`.',
          'Podłącz telefon głosowy + główny laptop, potwierdź że `show port-security address` pokazuje autoryzowane wpisy, następnie wprowadź trzeci nieautoryzowany MAC i potwierdź ciągłość ruchu głosu/głównego laptopa podczas wzrostu `Security Violation Count`.',
          'Włącz globalnie `mac address-table notification mac-move` i zasymuluj naprzemienne pojawianie się tego samego źródłowego MAC na dwóch portach dostępowych; sprawdź `show logging` i `show mac address-table notification mac-move`.',
          'Zweryfikuj, czy `storm-control broadcast level 10.00 5.00` z `action trap` czysto zaokrągla się do sprzętowych przedziałów UADP w `show storm-control broadcast`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. c9k-phy-l1-vs-buffer-triage
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-phy-l1-vs-buffer-triage',
    {
      title: 'Відокремлення помилок фізичного рівня L1 від втрат у чергах буферів ASIC',
      designBrief:
        'Відрізняйте фізичну деградацію L1 (CRC, Align-Err, Runts, Late-Collisions, Symbol-Err) від реального переповнення буферів ASIC через мікросплески або QoS (`output drops`, `NoBuffer`, втрати в чергах FED), перш ніж витрачати вікна простою на заміну справних кабелів чи оптики.',
      overview:
        'Одна з найдорожчих помилок експлуатації в кампусах і ЦОД — плутати фізичне пошкодження L1 із переповненням вихідних черг буферів ASIC. Команди багаторазово замінюють бездоганні трансивери SFP+ та патч-корди OM4, коли перепад швидкості `25G -> 1G` або масивний бекап СГД переповнює вихідні буфери комутатора (`TotalOutputDrops`). І навпаки, підкручування QoS WRED чи лімітів черг ніколи не вилікує `CRC`, `Align-Err`, `Symbol-Err` або `Late-Collisions`, спричинені забрудненими ферулами волокна, електромагнітними завадами, розбіжністю дуплексу чи деградацією лазера.',
      keyConcepts: [
        {
          term: 'Таксономія фізичних помилок L1 (`CRC`, `Align-Err`, `Runts`, `Giants`, `Late-Collisions`)',
          detail:
            '`CRC` (помилка контрольної суми FCS у кадрах >=64B) сигналізує про електричний шум, брудні торці оптики, затухання або несправність лазерного діода. `Align-Err` означає кадри, що не закінчуються на межі 8-бітного октета разом із хибною FCS (зазвичай колізії half-duplex або зсув тактування). `Runts` (<64B + хибна FCS) та `Late-Collisions` (>512 бітових інтервалів від початку кадру) майже завжди вказують на розбіжність half/full duplex або перевищення ліміту 100 м для міді; `Giants` перевищують MTU інтерфейсу без увімкнених jumbo-кадрів.'
        },
        {
          term: 'Втрати у вихідних буферах ASIC (`output drops`, `OutDiscards`, статистика черг FED)',
          detail:
            'Коли іншим чином чистий інтерфейс (`0 CRC`, `0 Input Errors`) губить пакети на виході (`TotalOutputDrops`), ASIC UADP чисто прийняв валідні кадри Ethernet на вході та відкинув їх виключно тому, що вихідна черга порту або спільний пул пакетних буферів вичерпав глибину під час мікросплеску чи перепідписки fan-in (напр., кілька джерел 10G сходяться в один філіальний аплінк 1G).'
        },
        {
          term: 'Криміналістична межа напрямку Input проти Output',
          detail:
            'Вхідні збої `CRC` / `Rcv-Err` / `Symbol-Err` зароджуються **вище за потоком** від локального порту (передавач далекого кінця, патч-корд, настінна розетка або локальний фотодіод Rx). Вихідні `output drops` зароджуються **на локальній вихідній черзі комутатора або нижче неї** (перевантаження черги, відсутній QoS shaping або призупинений/повільний приймач) — ніколи не через брудний патч-корд на цьому вихідному порту.'
        },
        {
          term: 'Інспекція апаратних черг UADP Catalyst 9300 (`show platform hardware fed`)',
          detail:
            'Стандартна команда `show interfaces` агрегує всі вихідні втрати в єдиний лічильник `TotalOutputDrops`. Запуск `show platform hardware fed switch active qos queue stats interface <intf>` розкриває почергові (`Queue 0..7`) лічильники постановки/відкидання і відокремлює втрати суворо пріоритетного голосу від tail-drop трафіку Best-Effort/Scavenger чи вичерпання спільного глобального пулу буферів.'
        },
        {
          term: 'Застереження щодо Stomped CRC / наскрізної комутації Cut-Through між комутаторами',
          detail:
            'На комутаторах ЦОД із наскрізною комутацією (напр., Nexus) вищий порт, що отримав пошкоджений кадр, може переслати його далі з навмисно інвертованою («stomped») FCS, тож нижчі комутатори Catalyst рахуватимуть помилки `CRC`, хоча сам нижчий оптичний лінк абсолютно чистий. Завжди перевіряйте лічильники на кожному хопі вздовж усього шляху від порту джерела до отримувача!'
        }
      ],
      architectureDetails: [
        'Дисципліна дельти лічильників замість накопичувальних сум: ніколи не ставте діагноз за сирими лічильниками за весь час аптайму, які могли зафіксувати витягнутий кабель два роки тому! Безпечно обнуліть CLI-лічильники на діагностичному зрізі (`clear counters <intf>` — зауважте, це скидає лише відносні лічильники CLI, а не SNMP OID `ifInErrors`/`ifOutDiscards`) або зробіть два часові знімки з інтервалом 30–60 секунд, щоб виміряти точні помилки/с проти відкидань/с під активним навантаженням застосунку.',
        'Передумови та обмеження платформи: ASIC UADP 2.0/3.0 на Catalyst 9300 динамічно ділять пам’ять вихідних пакетних буферів між портами на одному ядрі ASIC (`~16–32 MB` на зріз ASIC залежно від моделі). Хоча `qos queue-softmax-multiplier` (напр., підвищення буферизації зі стандартних 100% до 1200% на C9300) розширює поглинання сплесків при перепадах швидкості (`10G -> 1G`), фізична пам’ять буфера скінченна — відведення одній черзі 1200% запасу зменшує доступність спільного буфера для сусідніх портів на цьому ASIC UADP.',
        'Попередження про операційний ризик: виконання `clear counters` без попередньої фіксації базових значень SNMP/DOM знищує короткострокові візуальні підказки для суміжних команд, тоді як сліпе ввімкнення IEEE 802.3x Ethernet Flow Control (`flowcontrol receive/send on`) для маскування `output drops` поширює блокування head-of-line назад угору в транки ядра — зупиняючи непов’язані здорові VLAN і сервери по всій шафі.',
        'Детермінований відкат (Rollback): залишайте всі кроки фізичної діагностики в режимі лише читання (`show interfaces`, `show platform hardware fed`, `show interfaces transceiver detail`) до затвердженого вікна змін. Якщо збільшення `queue-softmax-multiplier` у `policy-map` QoS погіршує втрати на сусідніх портах, поверніть `queue-buffers ratio` / `queue-softmax-multiplier` до збереженого базового стану (`configure replace flash:pre-qos-triage.cfg` або `no service-policy output <policy>`).'
      ],
      cliTitles: [
        'Набір криміналістичних команд Catalyst 9300 для розмежування помилок L1 і втрат буфера ASIC',
        'Контрольоване налаштування буфера Softmax для пом’якшення мікросплесків 10G-у-1G'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces counters errors` показує `0` Align-Err, `0` FCS-Err, `0` Rcv-Err і `0` Late-Col на справних фізичних лінках, тоді як `show platform hardware fed switch active qos queue stats interface Gi1/0/8` чітко ізолює відкидання пакетів саме у `Queue 2 Enqueue-Drops / Tail-Drops` під час мікросплесків `10G->1G`.',
      comparisonTable: {
        title: 'Діагностична матриця фізичних збоїв L1 проти переповнення буферів ASIC',
        headers: ['Лічильник / Телеметрія', 'Кореневий рівень', 'Типова першопричина', 'Коригувальна дія'],
        rows: [
          ['Зростають `CRC` + `Rcv-Err`; `0 output drops`', 'Layer 1 (Фізичний)', 'Брудний конектор оптики, перегин патч-корду, зношений лазер SFP, EMI', 'Очистити волокно One-Click клінером, замінити патч/SFP, перевірити DOM Rx/Tx'],
          ['`Late-Collisions` + `Align-Err` + `CRC`', 'Layer 1 / Дуплекс L2', 'Розбіжність half/full duplex (одна сторона жорстко, інша auto) або >100 м міді', 'Виставити на обох кінцях `speed auto` + `duplex auto` (або однаково вручну)'],
          ['`0 CRC` + `0 Input Errors`; зростає `TotalOutputDrops`', 'Черга ASIC (L2/QoS)', 'Мікросплески, перепідписка fan-in `10G->1G`, QoS tail-drop', 'НЕ міняйте кабелі; перевірте QoS shaping/черги/ECMP/буфери softmax'],
          ['Зростають `Giants` на транку', 'Розбіжність L2 MTU', 'Кадри QinQ/VXLAN/Jumbo на порту з 1500B MTU', 'Підняти `system mtu` >= потрібного оверхеду + перезавантажити шасі']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Медична станція візуалізації 1Gbps на Gi1/0/8 має повільне завантаження DICOM, тоді як show interfaces фіксує 4500 Late-Collisions і 1200 помилок CRC із дуплексом, заданим вручну на хості',
          causes: [
            'NIC робочої станції було жорстко закріплено на `1000/Full` (або `100/Full`), тоді як порт Catalyst 9300 лишався в `auto`/`auto`; паралельне автоузгодження відкотилося в half-duplex на комутаторі, викликаючи колізії після 512 бітових інтервалів (`Late-Collisions`) щоразу при одночасній передачі.',
            'Перевищення 100-метрового вікна затримки поширення Cat5e/Cat6 також здатне спричинити справжні пізні колізії.'
          ],
          resolution: [
            'Виконайте `show interfaces Gi1/0/8 status` та `show interfaces Gi1/0/8`, щоб зафіксувати розбіжність узгодження `Half-duplex` проти `Full-duplex`.',
            'Налаштуйте як NIC в ОС робочої станції, так і порт Catalyst на `speed auto` + `duplex auto` (обов’язково для Gigabit Ethernet IEEE 802.3ab), скиньте лічильники і підтвердьте нульовий приріст `Late-Collisions` та `CRC`.'
          ]
        },
        {
          symptom:
            'Трафік резервного копіювання СГД між сервером 25G та філіальним маршрутизатором 1G зазнає масових ретрансмісій TCP під час сплесків, хоча CRC, Align-Err і сигнали оптичного DOM залишаються нульовими',
          causes: [
            'Перепад швидкості (`25G -> 1G`) створює миттєві мікросплески 25:1, які переповнюють буфер вихідної черги UADP на інтерфейсі 1G, навіть коли 5-хвилинне середнє завантаження SNMP показує <40%.',
            'Типовий `queue-softmax-multiplier 100` обмежує еластичність поглинання сплесків однієї черги зі спільного пулу ASIC.'
          ],
          resolution: [
            'Перевірте `show platform hardware fed switch active qos queue stats interface <1G-port>` двома замірами з інтервалом 10 секунд під час бекапу, щоб підтвердити зростання `Tail-Drop` / `Buffer-Drop` у черзі Best-Effort.',
            'Підлаштуйте `qos queue-softmax-multiplier` (напр., `400` у тестовому стенді) або застосуйте TCP shaping для бекапів / модернізуйте вузьке місце з 1G до 10G/mGig — ніколи не замінюйте справні оптичні кабелі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На Catalyst 9300 інтерфейс Gi1/0/1 показує 0 CRC і 0 Input Errors, проте TotalOutputDrops зростає на тисячі за хвилину, тоді як графіки завантаження порту показують 28%. Чому заміна патч-корду марна?',
          a: 'Нульові `CRC`, `Align-Err` та `Input Errors` підтверджують, що вхідні кадри дійшли фізичним середовищем побітово точно й пройшли валідацію L1/FCS. `TotalOutputDrops` виникає всередині рушія вихідних черг ASIC UADP комутатора, коли субмілісекундні мікросплески (напр., багатопортовий fan-in або перепад 10G-у-1G) перевищують глибину буфера вихідної черги — те, що 5-хвилинне усереднення SNMP повністю приховує. Заміна вихідного патч-корду ніяк не змінює внутрішню буферизацію черг ASIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Які саме умови фізичного рівня розрізняють Align-Err, Late-Collisions та чисті помилки CRC у show interfaces counters errors на порту 1G/10G?',
          a: 'Чистий `CRC` означає, що кадр прибув на чистій межі 8-бітного октета, але не пройшов 32-бітну контрольну суму FCS (брудне волокно, слабкий оптичний Rx-сигнал, деградація лазера або затухання/EMI в кабелі). `Align-Err` означає, що бітовий потік обірвався посеред байта (неціла кількість октетів) плюс хибна FCS — характерно для колізій half-duplex або грубого розсинхрону тактування PHY. `Late-Collisions` виникають виключно в напівдуплексному CSMA/CD після перших 512 бітових інтервалів (64 байти), доводячи або розбіжність half/full duplex, або перевищення допустимої довжини кабелю за часом слоту Ethernet.',
          difficulty: 'Senior'
        },
        {
          q: 'Аплінк сервера 10G фіксує одночасне зростання Rcv-Err і CRC із тією самою швидкістю на Switch A, тоді як NIC сервера показує нуль tx_errors. Які фізичні компоненти входять у підозрювану зону?',
          a: 'NIC сервера бачить нуль `tx_errors`, оскільки кадри чисто виходять із MAC-рівня NIC до того, як зазнають фізичної деградації нижче за потоком. Підозрювана межа охоплює суворо **лазер передавача Tx трансивера сервера**, **оптичний патч-корд / горизонтальну магістраль / муфти патч-панелей** та **локальний фотодіод/кошик Rx на Switch A**. Першочергове очищення конекторів та перевірка рівнів DOM Tx/Rx на обох кінцях за лічені хвилини відділяє забруднене волокно від несправної оптики.',
          difficulty: 'Senior'
        },
        {
          q: 'Як довести в CLI IOS-XE на Catalyst 9300, чи виникла втрата пакетів на виході через tail-drop класу QoS (BE проти EF), чи через глобальне вичерпання спільного пулу буферів UADP?',
          a: 'Виконайте `show platform hardware fed switch active qos queue stats interface <intf>` разом із `show policy-map interface <intf>`. Почергові лічильники FED точно показують, яка апаратна черга (`0–7`) наростила `Enqueue-Drops` проти `WRED-Drops` (визначаючи, напр., Queue 2 BE проти пріоритетної Queue 0 EF), тоді як `show platform hardware fed switch active qos buffer-stats` виявляє, чи досяг глобальний пул спільної пам’яті ASIC UADP виснаження одночасно на багатьох портах.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Відокремлення збоїв L1 CRC/Duplex від вихідних втрат мікросплесків UADP',
        objectives: [
          'Відтворити та діагностувати збій розбіжності дуплексу `Late-Collisions` + `CRC` проти чистого на L1 збою перепаду швидкості `TotalOutputDrops`.',
          'Зіставити `show interfaces counters errors` із `show platform hardware fed switch active qos queue stats`.'
        ],
        steps: [
          'На тестовому лінку 1G навмисно налаштуйте `duplex half` з одного боку та `duplex auto` на сусіді; згенеруйте двосторонній трафік і спостерігайте спільне зростання `Late-Collisions`, `Align-Err` та `CRC`.',
          'Поверніть `duplex auto` з обох боків і переконайтеся, що помилки L1 повністю припинили зростати.',
          'Далі подайте одночасні сплески з двох джерел 10G в один вихідний порт 1G; перевірте, що `CRC` лишається `0`, тоді як `TotalOutputDrops` і статистика черг FED зростають.',
          'Застосуйте політику QoS shaping / підлаштуйте `queue-buffers ratio` та виміряйте зниження вихідних tail-drops.'
        ]
      }
    },
    {
      title: 'Izolowanie błędów okablowania warstwy L1 od zrzutów buforów kolejek ASIC',
      designBrief:
        'Odróżniaj fizyczną degradację L1 (CRC, Align-Err, Runts, Late-Collisions, Symbol-Err) od prawidłowego nasycenia buforów ASIC podczas mikroburz lub QoS (`output drops`, `NoBuffer`, zrzuty kolejek FED), zanim stracisz okna serwisowe na wymianę sprawnych kabli lub optyki.',
      overview:
        'Jedną z najkosztowniejszych pomyłek w utrzymaniu kampusów i centrów danych jest mylenie fizycznego uszkodzenia warstwy L1 ze zrzutami wyjściowych buforów kolejek ASIC. Zespoły wielokrotnie wymieniają idealne transceivery SFP+ i patchcordy OM4, gdy spadek prędkości `25G -> 1G` lub masywny backup pamięci masowej wysyca bufory wyjściowe przełącznika (`TotalOutputDrops`). I odwrotnie, strojenie QoS WRED czy limitów kolejek nigdy nie wyleczy błędów `CRC`, `Align-Err`, `Symbol-Err` ani `Late-Collisions` wywołanych zabrudzonymi ferrulami światłowodów, zakłóceniami EMI, niezgodnością dupleksu czy starzeniem się lasera.',
      keyConcepts: [
        {
          term: 'Taksonomia błędów fizycznych L1 (`CRC`, `Align-Err`, `Runts`, `Giants`, `Late-Collisions`)',
          detail:
            '`CRC` (błąd sumy kontrolnej FCS w ramkach >=64B) sygnalizuje zakłócenia elektryczne, zabrudzone czoła światłowodu, tłumienie lub uszkodzenie diody laserowej. `Align-Err` oznacza ramki niekończące się na granicy 8-bitowego oktetu z błędną FCS (zwykle kolizje half-duplex lub dryf zegara). `Runts` (<64B + zła FCS) oraz `Late-Collisions` (>512 czasów bitowych w głąb ramki) niemal zawsze wskazują niezgodność half/full duplex lub przekroczenie limitu 100 m dla miedzi; `Giants` przekraczają MTU interfejsu bez obsługi jumbo.'
        },
        {
          term: 'Zrzuty wyjściowych buforów ASIC (`output drops`, `OutDiscards`, statystyki kolejek FED)',
          detail:
            'Gdy poza tym czysty interfejs (`0 CRC`, `0 Input Errors`) gubi pakiety na wyjściu (`TotalOutputDrops`), układ ASIC UADP poprawnie odebrał prawidłowe ramki Ethernet na wejściu i odrzucił je wyłącznie dlatego, że wyjściowa kolejka portu lub wspólna pula buforów pakietowych wyczerpała pojemność podczas mikroburzy albo nadsubskrypcji fan-in (np. zbieganie się wielu źródeł 10G na jeden oddziałowy uplink 1G).'
        },
        {
          term: 'Kryminalistyczna granica kierunkowości Input kontra Output',
          detail:
            'Wejściowe błędy `CRC` / `Rcv-Err` / `Symbol-Err` powstają **powyżej** lokalnego portu (nadajnik po drugiej stronie, patchcord, gniazdo ścienne lub lokalna fotodioda Rx). Wyjściowe `output drops` powstają **w lokalnej wyjściowej kolejce przełącznika lub poniżej niej** (przeciążenie kolejki, brak kształtowania QoS albo wstrzymany/powolny odbiorca) — nigdy przez brudny patchcord na tym porcie wyjściowym.'
        },
        {
          term: 'Inspekcja sprzętowych kolejek UADP Catalyst 9300 (`show platform hardware fed`)',
          detail:
            'Standardowe `show interfaces` agreguje odrzucenia wyjściowe w jeden licznik `TotalOutputDrops`. Wykonanie `show platform hardware fed switch active qos queue stats interface <intf>` ujawnia liczniki kolejkowania/zrzutów per kolejka (`Queue 0..7`) i odróżnia zrzuty ruchu głosowego ścisłego priorytetu od tail-dropów ruchu Best-Effort/Scavenger czy wyczerpania wspólnej globalnej puli buforów.'
        },
        {
          term: 'Zastrzeżenie Stomped CRC / przełączania Cut-Through między przełącznikami',
          detail:
            'Na przełącznikach centrów danych pracujących w trybie cut-through (np. Nexus) port wyżej może przekazać uszkodzoną ramkę z celowo odwróconą („stomped”) sumą FCS, przez co poniższe przełączniki Catalyst zliczają błędy `CRC`, mimo że samo poniższe łącze światłowodowe jest czyste. Zawsze sprawdzaj liczniki na każdym skoku wzdłuż trasy od portu źródłowego do docelowego!'
        }
      ],
      architectureDetails: [
        'Dyscyplina delty liczników ponad wartościami skumulowanymi: nigdy nie diagnozuj na podstawie surowych liczników z całego czasu pracy urządzenia, które mogą pamiętać wypięty kabel sprzed dwóch lat! Bezpiecznie wyzeruj liczniki CLI jako punkt bazowy (`clear counters <intf>` — pamiętaj, że resetuje to wyłącznie względne liczniki CLI, a nie OID-y SNMP `ifInErrors`/`ifOutDiscards`) lub wykonaj dwa migawkowe pomiary w odstępie 30–60 sekund, aby zmierzyć dokładne błędy/s kontra odrzucenia/s pod aktywnym obciążeniem aplikacji.',
        'Warunki wstępne i limity platformy: układy ASIC UADP 2.0/3.0 w Catalyst 9300 dynamicznie współdzielą pamięć wyjściowych buforów pakietowych między portami tego samego rdzenia ASIC (`~16–32 MB` na wycinek ASIC zależnie od modelu). Choć `qos queue-softmax-multiplier` (np. zwiększenie buforowania z domyślnych 100% do 1200% na C9300) poprawia pochłanianie mikroburz przy spadkach prędkości (`10G -> 1G`), fizyczna pamięć bufora jest skończona — przydzielenie jednej kolejce zapasu 1200% zmniejsza dostępną pamięć wspólną dla sąsiednich portów w tym układzie ASIC UADP.',
        'Ostrzeżenie o ryzyku operacyjnym: wywołanie `clear counters` bez wcześniejszego zapisania bazowych wartości SNMP/DOM niszczy krótkoterminowe wskazówki wizualne dla innych zespołów, natomiast bezrefleksyjne włączenie IEEE 802.3x Ethernet Flow Control (`flowcontrol receive/send on`) w celu ukrycia `output drops` propaguje blokowanie head-of-line wstecz do trunków rdzeniowych — zatrzymując niezwiązane zdrowe sieci VLAN i serwery w całej szafie.',
        'Deterministyczny rollback: wykonuj wszystkie kroki diagnostyki fizycznej w trybie tylko do odczytu (`show interfaces`, `show platform hardware fed`, `show interfaces transceiver detail`) aż do zatwierdzonego okna zmian. Jeśli zwiększenie `queue-softmax-multiplier` wewnątrz `policy-map` QoS pogarsza odrzucenia na sąsiednich portach, przywróć `queue-buffers ratio` / `queue-softmax-multiplier` do zapisanej bazy (`configure replace flash:pre-qos-triage.cfg` lub `no service-policy output <policy>`).'
      ],
      cliTitles: [
        'Zestaw poleceń kryminalistycznych Catalyst 9300 do rozróżniania błędów L1 od zrzutów buforów ASIC',
        'Kontrolowane strojenie bufora Softmax w celu łagodzenia mikroburz 10G-na-1G'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces counters errors` wykazuje `0` Align-Err, `0` FCS-Err, `0` Rcv-Err oraz `0` Late-Col na zdrowych łączach fizycznych, podczas gdy `show platform hardware fed switch active qos queue stats interface Gi1/0/8` wyraźnie izoluje odrzucenia pakietów w `Queue 2 Enqueue-Drops / Tail-Drops` podczas mikroburz `10G->1G`.',
      comparisonTable: {
        title: 'Macierz diagnostyczna usterek fizycznych L1 kontra przeciążenia buforów ASIC',
        headers: ['Licznik / Sygnał telemetrii', 'Warstwa źródłowa', 'Typowa przyczyna źródłowa', 'Działanie naprawcze'],
        rows: [
          ['Rosnące `CRC` + `Rcv-Err`; `0 output drops`', 'Warstwa 1 (Fizyczna)', 'Brudne złącze światłowodu, zgięty patchcord, słabnący laser SFP, EMI', 'Wyczyścić włókno czyścikiem One-Click, wymienić patch/SFP, sprawdzić DOM Rx/Tx'],
          ['`Late-Collisions` + `Align-Err` + `CRC`', 'Warstwa 1 / Dupleks L2', 'Niezgodność half/full duplex (jedna strona na sztywno, druga auto) lub >100 m miedzi', 'Wymusić po obu stronach `speed auto` + `duplex auto` (lub zgodne ręcznie)'],
          ['`0 CRC` + `0 Input Errors`; rosnące `TotalOutputDrops`', 'Kolejka ASIC (L2/QoS)', 'Mikroburze, nadsubskrypcja fan-in `10G->1G`, QoS tail-drop', 'NIE wymieniać kabli; sprawdzić kształtowanie QoS/kolejki/ECMP/bufory softmax'],
          ['Rosnące `Giants` na trunku', 'Niezgodność MTU L2', 'Ramki QinQ/VXLAN/Jumbo trafiające w port o MTU 1500B', 'Podnieść `system mtu` >= wymaganego narzutu + zrestartować przełącznik']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Stacja obrazowania medycznego 1Gbps na Gi1/0/8 doświadcza powolnych wysyłek DICOM, podczas gdy show interfaces pokazuje 4500 Late-Collisions i 1200 błędów CRC z dupleksem ustawionym ręcznie na hoście',
          causes: [
            'Karta NIC stacji roboczej została ustawiona na sztywno na `1000/Full` (lub `100/Full`), podczas gdy port Catalyst 9300 pozostał w `auto`/`auto`; równoległa autonegocjacja spadła do half-duplex na przełączniku, powodując kolizje po 512 czasach bitowych (`Late-Collisions`) przy każdej jednoczesnej transmisji.',
            'Przekroczenie 100-metrowego okna opóźnienia propagacji Cat5e/Cat6 również może wywołać prawdziwe późne kolizje.'
          ],
          resolution: [
            'Wykonaj `show interfaces Gi1/0/8 status` oraz `show interfaces Gi1/0/8`, aby potwierdzić niezgodność negocjacji `Half-duplex` kontra `Full-duplex`.',
            'Skonfiguruj zarówno kartę NIC systemu stacji roboczej, jak i port Catalyst na `speed auto` + `duplex auto` (obowiązkowe dla Gigabit Ethernet IEEE 802.3ab), wyzeruj liczniki i potwierdź zero przyrostów `Late-Collisions` i `CRC`.'
          ]
        },
        {
          symptom:
            'Ruch kopii zapasowych pamięci masowej między serwerem 25G a routerem oddziałowym 1G doświadcza silnych retransmisji TCP podczas serii pakietów, gdy CRC, Align-Err i alarmy optyczne DOM wynoszą zero',
          causes: [
            'Spadek prędkości (`25G -> 1G`) tworzy chwilowe mikroburze 25:1 przepełniające bufor kolejki wyjściowej UADP na interfejsie 1G, mimo że 5-minutowa średnia utylizacja SNMP wskazuje <40%.',
            'Domyślny `queue-softmax-multiplier 100` ogranicza elastyczność pochłaniania serii pakietów przez pojedynczą kolejkę ze wspólnej puli ASIC.'
          ],
          resolution: [
            'Sprawdź `show platform hardware fed switch active qos queue stats interface <1G-port>` w dwóch 10-sekundowych odstępach podczas backupu, aby potwierdzić przyrost `Tail-Drop` / `Buffer-Drop` w kolejce Best-Effort.',
            'Dostrój `qos queue-softmax-multiplier` (np. `400` w środowisku testowym) albo kształtuj ruch backupowy TCP / podnieś wąskie gardło z 1G na 10G/mGig — nigdy nie wymieniaj czystych kabli światłowodowych.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Na Catalyst 9300 port Gi1/0/1 wykazuje 0 CRC i 0 Input Errors, lecz TotalOutputDrops rośnie o tysiące na minutę, gdy wykresy obciążenia pokazują 28%. Dlaczego wymiana patchcordu nie ma sensu?',
          a: 'Zerowe wartości `CRC`, `Align-Err` oraz `Input Errors` potwierdzają, że ramki wejściowe dotarły przez medium fizyczne bezbłędnie co do bitu i przeszły walidację L1/FCS. `TotalOutputDrops` zachodzi wewnątrz silnika kolejkowania wyjściowego układu ASIC UADP przełącznika, gdy submilisekundowe mikroburze (np. zbieganie się wielu portów lub niedopasowanie 10G-na-1G) przekraczają głębokość bufora kolejki wyjściowej — co 5-minutowe uśrednianie SNMP całkowicie ukrywa. Wymiana wyjściowego patchcordu w żaden sposób nie zmienia wewnętrznego buforowania kolejek ASIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie dokładnie warunki warstwy fizycznej odróżniają Align-Err, Late-Collisions i czyste błędy CRC w show interfaces counters errors na porcie 1G/10G?',
          a: 'Czyste `CRC` oznacza, że ramka dotarła na czystej granicy 8-bitowego oktetu, lecz nie przeszła 32-bitowej sumy kontrolnej FCS (brudny światłowód, niska moc optyczna Rx, słabnący laser lub tłumienie/EMI w kablu). `Align-Err` oznacza strumień bitów zakończony w połowie bajtu (niecałkowita liczba oktetów) plus złą FCS — typowe dla kolizji half-duplex lub silnego rozjazdu zegara PHY. `Late-Collisions` występują wyłącznie w half-duplex CSMA/CD po pierwszych 512 czasach bitowych (64 bajtach), dowodząc albo niezgodności half/full duplex, albo przekroczenia maksymalnej długości kabla dla czasu szczeliny Ethernet.',
          difficulty: 'Senior'
        },
        {
          q: 'Uplink serwera 10G rejestruje jednoczesny wzrost Rcv-Err i CRC w dokładnie tym samym tempie na Switchu A, podczas gdy karta NIC serwera wykazuje zero tx_errors. Które elementy fizyczne leżą w podejrzanej granicy?',
          a: 'Karta NIC serwera widzi zero `tx_errors`, ponieważ ramki opuszczają warstwę MAC karty czysto, zanim napotkają fizyczną degradację dalej na trasie. Podejrzany obszar obejmuje ściśle **laser nadajnika Tx transceivera serwera**, **patchcord światłowodowy / poziome okablowanie / złącza paneli krosowych** oraz **lokalną fotodiodę/gniazdo Rx na Switchu A**. Najpierw wyczyszczenie złączy i sprawdzenie poziomów DOM Tx/Rx po obu stronach w kilka minut oddziela brudne włókno od uszkodzonej optyki.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak udowodnisz w CLI IOS-XE na Catalyst 9300, czy wyjściowa utrata pakietów wynikała z tail-dropu klasy QoS (BE kontra EF), czy z globalnego wyczerpania wspólnej puli buforów UADP?',
          a: 'Uruchom `show platform hardware fed switch active qos queue stats interface <intf>` razem z `show policy-map interface <intf>`. Liczniki FED per kolejka precyzyjnie ujawniają, która kolejka sprzętowa (`0–7`) inkrementowała `Enqueue-Drops` zamiast `WRED-Drops` (identyfikując np. Queue 2 BE kontra priorytetową Queue 0 EF), natomiast `show platform hardware fed switch active qos buffer-stats` pokazuje, czy globalna pula wspólnej pamięci układu ASIC UADP osiągnęła wyczerpanie jednocześnie na wielu portach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Oddzielanie usterek L1 CRC/Duplex od wyjściowych zrzutów mikroburz UADP',
        objectives: [
          'Odtworzyć i zdiagnozować usterkę niezgodności dupleksu `Late-Collisions` + `CRC` względem czystej na L1 usterki spadku prędkości `TotalOutputDrops`.',
          'Skorelować `show interfaces counters errors` z `show platform hardware fed switch active qos queue stats`.'
        ],
        steps: [
          'Na testowym łączu 1G celowo skonfiguruj `duplex half` po jednej stronie i `duplex auto` na sąsiedzie; wygeneruj ruch dwukierunkowy i obserwuj jednoczesny wzrost `Late-Collisions`, `Align-Err` oraz `CRC`.',
          'Przywróć `duplex auto` po obu stronach i potwierdź, że błędy L1 całkowicie przestały narastać.',
          'Następnie wyślij jednoczesne serie z dwóch źródeł 10G przez pojedynczy port wyjściowy 1G; sprawdź, czy `CRC` pozostaje `0`, gdy `TotalOutputDrops` i statystyki kolejek FED rosną.',
          'Zastosuj politykę QoS shaping / dostosuj `queue-buffers ratio` i zmierz spadek wyjściowych tail-dropów.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. c9k-sec-ot-industrial-switching
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-sec-ot-industrial-switching',
    {
      title: 'Промислова OT-комутація на підприємстві: Catalyst IE3x00, сегменти REP та кільця PROFINET MRP',
      designBrief:
        'Проєктуйте комутацію для жорстких умов цехів на базі комутаторів Catalyst IE3x00 на DIN-рейку (-40°C до +75°C), порівнюйте сегменти Cisco REP із кільцями PROFINET MRP IEC 62439-2, ізолюйте межі STP між IT та OT і плануйте безперервне обслуговування виробництва.',
      overview:
        'Виробничі цехи руйнують усі припущення офісних ІТ-шаф із кондиціонуванням. Електричні шафи не мають HVAC (екстремуми довкілля `-40°C до +75°C`), подвійні вводи живлення 24V/48V DC замінюють стійки ДБЖ змінного струму, а високошвидкісні контури PROFINET IRT або EtherNet/IP CIP Motion зупиняють цілі конвеєри, якщо відновлення L2 перевищує 50–200 мс. Захищені комутатори Cisco Catalyst IE3200/IE3300/IE3400 Rugged працюють під повноцінною IOS-XE поряд із промисловими детермінованими кільцевими протоколами — **Resilient Ethernet Protocol (REP)** і **Media Redundancy Protocol (MRP)** — що вимагає суворої L2-ізоляції межі IT/OT та узгодження змін зі змінами цеху.',
      keyConcepts: [
        {
          term: 'Апаратні межі Catalyst IE3x00 проти офісних комутаторів шаф C9200/C9300',
          detail:
            'Безвентиляторні комутатори Catalyst IE3300/IE3400 Rugged на DIN-рейку з конвекційним охолодженням і класом захисту IP30 спроєктовані для діапазону довкілля **-40°C до +75°C** із резервованими входами живлення DC (`9.6–60 VDC`), сухими контактами аварійних реле та варіантами конформного покриття плат. Стандартні шафові Catalyst 9200/9300 покладаються на активні вентилятори, розраховані приблизно на `0°C до +45°C`, і швидко виходять з ладу від пилу та спеки всередині неохолоджуваних шаф керування NEMA.'
        },
        {
          term: 'Сегменти Resilient Ethernet Protocol (`REP`) та блокування Alternate-порту',
          detail:
            'REP — це пропрієтарна альтернатива STP від Cisco, що забезпечує детерміновану збіжність кільця ~50 мс уздовж ланцюжка портів зі спільним `rep segment <id>`. Два порти Edge замикають сегмент (часто `edge` та `edge primary`, або `edge no-neighbor` у бік комутаторів розподілу без REP), тоді як один порт Alternate (`ALT`) чисто блокує трафік у сталому стані та миттєво розблоковується при розриві волокна. Балансування VLAN розподіляє парні/непарні VLAN між протилежними кінцями (`rep block port <id> vlan ...`).'
        },
        {
          term: 'PROFINET Media Redundancy Protocol (`MRP` / IEC 62439-2)',
          detail:
            'На відміну від суто Cisco-орієнтованого REP, **MRP** — це міжнародний стандарт IEC, який нативно підтримується на Catalyst IE3300/IE3400 (включений без окремої ліцензії починаючи з IOS-XE 17.7.1) та сторонніх контролерах/приводах PROFINET PLC. Один **Media Redundancy Manager (`MRM`)** (або `Auto-Manager`) генерує тестові кільцеві кадри та блокує один кільцевий порт до розриву лінка, тоді як до **50 вузлів кільця** працюють як **Clients (`MRC`)** із профілями відновлення `30 мс`, `200 мс` або `500 мс`.'
        },
        {
          term: 'Ізоляція межі STP між IT та OT (`edge no-neighbor` і L3-демаркація Purdue)',
          detail:
            'Ніколи не розтягуйте корпоративні офісні домени Rapid-PVST+ або MSTP безпосередньо в цехові кільця PLC! Термінуйте сегменти REP на комутаторах розподілу комірки Catalyst 9300/9500 через `rep segment <id> edge no-neighbor` (або термінуйте кільця MRP на L3-маршрутизованому міжмережевому екрані зони Cell/Area чи Industrial DMZ), щоб перемикання патч-кордів в ІТ-шафі чи скидання STP TCN ніколи не зривали промислові сторожові таймери PROFINET.'
        },
        {
          term: 'Обмеження обслуговування заводу та чутливість субсекундних watchdog-таймерів',
          detail:
            'Цикли I/O живих PLC зазвичай задають сторожові таймери `4 мс–32 мс` (`3x` пропущені пакети = аварійний E-stop конвеєра!). Команди, які вважаються нешкідливими в ІТ-офісах — наприклад `test cable-diagnostics tdr`, перехоплення кореня STP, преемптивне перебалансування `rep` або перезавантаження ПЗ без подвійного резервованого шляху — ПОВИННІ чекати виключно планового перезміння або вихідного простою лінії.'
        }
      ],
      architectureDetails: [
        'Архітектурний вибір REP проти MRP: стандартизуйте **MRP (`IEC 62439-2`)** щоразу, коли сторонні комутатори Siemens/Rockwell/Beckhoff або вбудовані 2-портові кільцеві інтерфейси PLC беруть безпосередню участь у кільці L2 (`no profinet mrp` вимикає типову автоконфігурацію PROFINET GSD, якщо потрібне явне CLI-керування `mrp ring <id>`). Обирайте **REP**, коли 100% учасників кільця — це комутатори Cisco Catalyst IE/C9300, яким потрібне розділення трафіку по VLAN на два аплінки розподілу або ланцюжки >50 вузлів.',
        'Передумови та обмеження платформи: усі комутатори всередині сегмента REP ПОВИННІ мати апаратну підтримку Cisco REP (`C9300` підтримує REP на IOS-XE 17.x; `IE3300/IE3400` підтримує і REP, і MRP). Кожен лінк REP працює точка-точка full-duplex (`>= 100 Mbps`) із hello-пакетами Link Status Layer (`LSL`) — вставлення некерованого медіаконвертера без REP або напівдуплексного хаба всередину сегмента REP зриває виявлення сусідів LSL і залишає сегмент із петлею! MRP підтримує до 50 пристроїв у кільці з однаковими збіжними UUID `domain-id` (`FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF` або явний UUID кільця) та суворо ОДНИМ активним MRM.',
        'Попередження про операційний ризик: підключення обох кінців неналаштованого кільця REP/MRP або кільця з розбіжним доменом до наявного STP-моста ДО визначення портів блокування `edge` / `MRM` створює миттєвий широкомовний шторм L2, який за лічені мілісекунди сліпить циклічний трафік PLC Profinet/EtherNet/IP. Крім того, увімкнення REP `preempt` без `delay` спричиняє додатковий збій трафіку в момент відновлення відремонтованого волокна.',
        'Детермінований відкат (Rollback): підготуйте конфігурації кілець IE3x00 на стенді зі знімками `archive` / `configure replace` (`copy running-config flash:pre-ot-ring.cfg`) ДО фізичного замикання кільця. Якщо запущене кільце REP чи MRP виявляє петлю або коливання двох менеджерів при ввімкненні, негайно вимкніть вторинний порт замикання кільця (`shutdown` на призначеному заблокованому інтерфейсі `ALT` / `MRM`), щоб розірвати фізичне коло, стабілізувати циклічний трафік PLC основним шляхом і перевірити `show rep topology` / `show mrp ring` перед повторним замиканням.'
      ],
      cliTitles: [
        'Конфігурація REP Primary Edge та менеджера кільця PROFINET MRP на Catalyst IE3400 / C9300',
        'Топологія сегмента REP, порт Alternate, кільце MRP та екологічна телеметрія'
      ],
      expected:
        'Simulated evidence (offline lab model): `show rep topology` відображає повний сегмент `10` із Primary Edge (`Pri*`), Secondary Edge (`Sec`) та призначеним блокувальним портом Alternate (`Alt`); `show mrp ring 1` підтверджує `Ring State: Closed`, `Role: Manager`, `Port 1: Forwarding`, `Port 2: Blocked`; `show environment all` показує внутрішні температури безпечно в межах `-40C to +75C` для IE3x00.',
      comparisonTable: {
        title: 'Порівняння промислових кільцевих протоколів і платформ комутації (IT проти OT)',
        headers: ['Параметр', 'Cisco REP (`rep segment`)', 'PROFINET MRP (IEC 62439-2)', 'Стандартний кампусний RSTP/MSTP'],
        rows: [
          ['Охоплення вендорів', 'Пропрієтарний Cisco (C9300 + Catalyst IE)', 'Відкритий стандарт (IE3x00 + PLC/приводи)', 'Відкритий IEEE 802.1w / 802.1s'],
          ['Час збіжності', '~50 мс детерміноване перемикання кільця', 'Профілі 30 мс / 200 мс / 500 мс', '200 мс–2000+ мс у глибоких кільцях'],
          ['Макс. діаметр кільця', 'Гнучкі ланцюжки/сегменти (розподіл VLAN)', 'До 50 вузлів на замкнуте кільце MRP', 'Типовий макс. діаметр IEEE STP — 7 хопів'],
          ['Умови середовища', 'IE3x00 `-40°C до +75°C` безвентиляторний на DIN-рейку', 'IE3x00 `-40°C до +75°C` безвентиляторний на DIN-рейку', 'Шафові C9200/9300 `0°C до +45°C` із вентиляторами'],
          ['Ізоляція IT/OT', '`edge no-neighbor` блокує вихід STP назовні', 'Тримати в межах комірки; маршрутизувати через L3 МСМ комірки', 'Спільний домен BPDU загрожує заводським TCN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Щойно запущене кільце REP на Catalyst IE3300 не обирає блокувальний порт Alternate і викликає широкомовний шторм L2 при підключенні другого аплінка кільця',
          causes: [
            'Один із проміжних комутаторів у кільці залишився без `rep segment 10` або містить сторонній медіаконвертер, що відкидає кадри REP LSL, лишаючи сегмент розірваним (`Incomplete` топологія) за фізично замкнутого кола.',
            'На кінцевих портах відсутній `edge` (або `edge no-neighbor` у бік комутатора розподілу без REP), що не дає REP завершити сегмент та запустити вибори порту Alternate.'
          ],
          resolution: [
            'Негайно вимкніть (`shutdown`) один кільцевий порт, щоб розірвати фізичну L2-петлю і відновити трафік PLC.',
            'Виконайте `show rep topology detail` на кожному комутаторі ланцюжка для перевірки наскрізного виявлення сегмента та переконайтеся, що обидва кінці мають узгоджений `rep segment <id> edge` (або `edge no-neighbor`) перед повторним увімкненням порту замикання.'
          ]
        },
        {
          symptom:
            'Промислове кільце PROFINET MRP на комутаторах IE3400 повідомляє про двох Media Redundancy Manager або відмовляється чисто замикатися після заміни стороннього вузла PLC у кільці',
          causes: [
            'Замінений PLC або HMI завантажився із заводською роллю `MRM` (Manager) замість `MRC` (Client) поряд із Catalyst IE3400 у режимі `mode manager`.',
            'Розбіжність UUID `domain-id` або рядка `domain-name` на заміненому вузлі не дає тестовим кадрам MRP обійти повне кільце.'
          ],
          resolution: [
            'Виконайте `show mrp ring 1` та `show mrp ports` на IE3400 для перевірки `Ring State` (`Open` проти `Closed`) і пошуку конфліктних пріоритетів MRM.',
            'Переконайтеся, що замінений PLC/привід явно налаштований як `MRC` (Client) з ідентичним UUID `domain-id` та часом відновлення (`200 ms`), потім перевірте `Ring State: Closed` з одним портом менеджера у стані `Blocked`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому виробничі OT-комірки розгортають комутатори Catalyst IE3300/IE3400 із REP чи MRP замість шафових Catalyst 9200/9300 під Rapid-PVST+?',
          a: 'По-перше, фізична витривалість: заводські шафи керування не мають кондиціонування (`-40°C до +75°C`), вимагають монтажу на DIN-рейку, безвентиляторного конвекційного охолодження та подвійного живлення DC, чого шафові C9200/9300 не витримають. По-друге, детермінованість: Rapid-PVST+ деградує в глибоких багатохопових заводських кільцях і викликає глобальні скидання MAC при змінах топології, тоді як REP (`~50 мс`) та MRP (`30–200 мс`) задовольняють сторожові таймери PLC I/O без витоку BPDU між комірками.',
          difficulty: 'Senior'
        },
        {
          q: 'При підключенні кільця Cisco REP (сегмент 10) до кампусної пари розподілу MSTP що станеться, якщо інженер забуде `edge` або поставить усередину сегмента комутатор без підтримки REP?',
          a: 'Без `edge` (зокрема `edge no-neighbor` при термінації в комутатор розподілу з MSTP/без REP) протокол REP не може визначити, де завершується сегмент, і не обирає блокувальний порт Alternate (`ALT`) — залишаючи повну L2-петлю, якщо обидва кінці потрапляють в один широкомовний домен. Вставлення будь-якого комутатора без REP усередині кільця блокує керівні кадри LSL, розриваючи одне логічне кільце на два незалежні неповні відкриті сегменти.',
          difficulty: 'Principal'
        },
        {
          q: 'За яких експлуатаційних умов потрібно обрати IEC 62439-2 MRP замість Cisco REP на автомобільному чи пакувальному заводі?',
          a: 'Обирайте MRP щоразу, коли кільце включає пристрої не-Cisco — такі як комутатори Siemens SCALANCE, контролери PROFINET PLC із двома інтегрованими кільцевими портами або сервоприводи роботів у ролі Media Redundancy Clients (`MRC`). REP є пропрієтарним для Cisco і відмовляється утворювати піринг зі сторонніми комутаторами, тоді як MRP забезпечує відкритий стандарт субсекундного захисту кільця на змішаному обладнанні автоматизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому виконання, здавалося б, нешкідливої зміни кореня spanning-tree або `test cable-diagnostics` під час денної зміни заводу може зупинити пакувальну лінію, навіть якщо REP сходиться за 50 мс?',
          a: 'Високошвидкісне керування рухом і цикли PROFINET IRT / CIP Safety I/O задають суб-50-мс сторожові таймери (часто 4–16 мс на 3 пропущені циклічні кадри). Запуск `test cable-diagnostics tdr` фізично вимикає/перезапускає Ethernet PHY на кілька секунд, а преемптивна зміна топології STP/REP спричиняє коротку втрату чи розбіжність порядку кадрів — миттєво спрацьовують реле безпеки PLC і відбувається аварійна зупинка E-stop верстатів. Усі активні фізичні діагностики та переключення топології допускаються виключно у вікна зупиненої лінії.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка відмовостійкості сегмента REP проти кільця PROFINET MRP на Catalyst IE3x00',
        objectives: [
          'Побудувати замкнуте кільце REP Segment 10 із `edge primary` та детермінованим обранням порту `ALT`.',
          'Налаштувати кільце MRP (`mode manager` + узгоджений `domain-id`) і перевірити `Ring State: Closed` із чистим блокуванням порту.'
        ],
        steps: [
          'Зберіть три комутатори у замкнутий трикутник; налаштуйте `rep segment 10 edge primary` на Switch 1, `rep segment 10 edge` на Switch 3 і `rep segment 10` на Switch 2 ДО ввімкнення фінального кільцевого лінка.',
          'Підніміть усі лінки кільця та підтвердьте, що `show rep topology` показує один заблокований порт `Alt` і нуль широкомовних штормів.',
          'Вимкніть основний транзитний лінк у Segment 10, переконайтеся, що порт `Alt` миттєво розблокувався, і дослідіть поведінку `rep preempt delay` при відновленні.',
          'На тестовій парі IE3x00 вимкніть автоматичний `profinet mrp`, налаштуйте `mrp ring 1 mode manager` із явним UUID `domain-id` та перевірте, що `show mrp ring 1` показує один порт `Forwarding` і один `Blocked`.'
        ]
      }
    },
    {
      title: 'Przemysłowe przełączanie OT: Catalyst IE3x00, segmenty REP i pierścienie PROFINET MRP',
      designBrief:
        'Projektuj przełączanie w trudnych warunkach hal produkcyjnych za pomocą przełączników Catalyst IE3x00 na szynę DIN (-40°C do +75°C), porównuj segmenty Cisco REP z pierścieniami PROFINET MRP IEC 62439-2, izoluj granice STP między IT i OT oraz planuj bezprzerwowe prace serwisowe.',
      overview:
        'Hale produkcyjne obalają każde założenie klimatyzowanych szaf biurowych IT. Szafy sterownicze nie mają klimatyzacji (ekstrema otoczenia `-40°C do +75°C`), podwójne zasilanie 24V/48V DC zastępuje szafowe zasilacze AC UPS, a szybkie pętle PROFINET IRT czy EtherNet/IP CIP Motion zatrzymują całe linie montażowe, jeśli odzyskiwanie L2 przekracza 50–200 ms. Przemysłowe przełączniki Cisco Catalyst IE3200/IE3300/IE3400 Rugged działają pod pełnym IOS-XE wraz z deterministycznymi protokołami pierścieniowymi — **Resilient Ethernet Protocol (REP)** oraz **Media Redundancy Protocol (MRP)** — wymagając ścisłej separacji granicy L2 IT/OT oraz harmonogramu zmian zgranego ze zmianami produkcyjnymi.',
      keyConcepts: [
        {
          term: 'Specyfikacja sprzętowa Catalyst IE3x00 kontra szafowe C9200/C9300',
          detail:
            'Bez­wentylatorowe przełączniki Catalyst IE3300/IE3400 Rugged na szynę DIN z chłodzeniem konwekcyjnym i klasą szczelności IP30 zaprojektowano do pracy w otoczeniu **-40°C do +75°C** z redundantnymi wejściami DC (`9.6–60 VDC`), stykami przekaźników alarmowych i opcjonalnym lakierowaniem ochronnym. Standardowe szafowe Catalyst 9200/9300 wykorzystują aktywne wentylatory dla zakresu ok. `0°C do +45°C` i szybko ulegają awariom od pyłu oraz przegrzania w niechłodzonych szafach NEMA.'
        },
        {
          term: 'Segmenty Resilient Ethernet Protocol (`REP`) i blokowanie portu Alternate',
          detail:
            'REP to własnościowa alternatywa Cisco dla STP zapewniająca deterministyczną zbieżność pierścienia ~50 ms w łańcuchu portów współdzielących `rep segment <id>`. Dwa porty Edge zamykają segment (często `edge` i `edge primary`, lub `edge no-neighbor` od strony przełączników dystrybucyjnych bez REP), podczas gdy pojedynczy port Alternate (`ALT`) czysto blokuje ruch w stanie ustalonym i natychmiast odblokowuje się po przerwaniu włókna. Równoważenie VLAN rozdziela parzyste/nieparzyste sieci VLAN na przeciwległe końce (`rep block port <id> vlan ...`).'
        },
        {
          term: 'PROFINET Media Redundancy Protocol (`MRP` / IEC 62439-2)',
          detail:
            'W przeciwieństwie do ograniczonego do Cisco protokołu REP, **MRP** to międzynarodowy standard IEC obsługiwany natywnie na Catalyst IE3300/IE3400 (włączony bez osobnej licencji od IOS-XE 17.7.1) oraz w sterownikach/napędach PROFINET PLC innych producentów. Jeden **Media Redundancy Manager (`MRM`)** (lub `Auto-Manager`) wysyła ramki testowe pierścienia i blokuje jeden port pierścieniowy do czasu przerwania łącza, podczas gdy maksymalnie **50 węzłów pierścienia** pracuje jako **Clients (`MRC`)** z profilami odzyskiwania `30 ms`, `200 ms` lub `500 ms`.'
        },
        {
          term: 'Izolacja granicy STP IT/OT (`edge no-neighbor` i demarkacja L3 Purdue)',
          detail:
            'Nigdy nie rozciągaj biurowych domen Rapid-PVST+ lub MSTP bezpośrednio do pierścieni PLC na hali! Zamykaj segmenty REP na przełącznikach dystrybucyjnych komórek Catalyst 9300/9500 przez `rep segment <id> edge no-neighbor` (lub kończ pierścienie MRP na routowanej L3 zaporze strefy Cell/Area albo Industrial DMZ), aby przepięcia kabli w szafie IT lub opróżnianie tablic przez STP TCN nigdy nie zrywały przemysłowych watchdogów PROFINET.'
        },
        {
          term: 'Ograniczenia prac serwisowych na produkcji i subsekundowa czułość watchdogów',
          detail:
            'Cykle I/O działających sterowników PLC typowo wymuszają watchdogi `4 ms–32 ms` (`3x` utracone pakiety = awaryjny E-stop przenośnika!). Polecenia uznawane za nieszkodliwe w biurach IT — takie jak `test cable-diagnostics tdr`, wywłaszczenie korzenia STP, preempcyjne równoważenie `rep` czy restart oprogramowania bez dwutorowej redundancji — MUSZĄ czekać wyłącznie na planowane okno zmiany załogi lub weekendowy postój linii.'
        }
      ],
      architectureDetails: [
        'Decyzja architektoniczna REP kontra MRP: standaryzuj **MRP (`IEC 62439-2`)** zawsze wtedy, gdy w pierścieniu L2 biorą udział przełączniki firm trzecich (Siemens/Rockwell/Beckhoff) lub wbudowane 2-portowe interfejsy pierścieniowe PLC (`no profinet mrp` wyłącza domyślną autokonfigurację PROFINET GSD, gdy wymagana jest jawna kontrola CLI `mrp ring <id>`). Wybieraj **REP**, gdy 100% członków pierścienia stanowią przełączniki Cisco Catalyst IE/C9300 wymagające podziału ruchu na poziomie VLAN przez podwójne uplinki dystrybucyjne lub łańcuchy >50 węzłów.',
        'Warunki wstępne i limity platformy: wszystkie przełączniki wewnątrz segmentu REP MUSZĄ być sprzętem obsługującym Cisco REP (`C9300` wspiera REP w IOS-XE 17.x; `IE3300/IE3400` wspiera zarówno REP, jak i MRP). Każde łącze REP działa punkt-punkt full-duplex (`>= 100 Mbps`) z pakietami hello Link Status Layer (`LSL`) — wstawienie niezarządzalnego konwertera mediów bez REP lub koncentratora half-duplex do wnętrza segmentu REP zrywa wykrywanie sąsiadów LSL i zostawia segment z pętlą! MRP obsługuje do 50 urządzeń w pierścieniu o identycznych UUID `domain-id` (`FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF` lub jawny UUID pierścienia) i ściśle JEDNYM aktywnym MRM.',
        'Ostrzeżenie o ryzyku operacyjnym: podłączenie obu końców nieskonfigurowanego lub niezgodnego domenowo pierścienia REP/MRP do istniejącego mostka STP PRZED wyznaczeniem portów blokujących `edge` / `MRM` powoduje natychmiastową burzę rozgłoszeniową L2, która w ciągu milisekund oślepia cykliczny ruch Profinet/EtherNet/IP sterowników PLC. Ponadto włączenie REP `preempt` bez `delay` wywołuje dodatkową przerwę w ruchu po naprawieniu i powrocie światłowodu.',
        'Deterministyczny rollback: przygotuj konfiguracje pierścieni IE3x00 na stole testowym z migawkami `archive` / `configure replace` (`copy running-config flash:pre-ot-ring.cfg`) PRZED fizycznym zamknięciem pierścienia. Jeśli uruchamiany pierścień REP lub MRP wykazuje pętle albo oscylacje dwóch menedżerów podczas przełączenia, natychmiast wyłącz zapasowy port zamykający pierścień (`shutdown` na wyznaczonym zablokowanym interfejsie `ALT` / `MRM`), aby rozerwać fizyczne koło, ustabilizować cykliczny ruch PLC główną ścieżką oraz sprawdzić `show rep topology` / `show mrp ring` przed ponownym zamknięciem.'
      ],
      cliTitles: [
        'Konfiguracja REP Primary Edge i menedżera pierścienia PROFINET MRP na Catalyst IE3400 / C9300',
        'Topologia segmentu REP, port Alternate, pierścień MRP i telemetria środowiskowa'
      ],
      expected:
        'Simulated evidence (offline lab model): `show rep topology` wyświetla kompletny Segment `10` z Primary Edge (`Pri*`), Secondary Edge (`Sec`) i wyznaczonym portem blokującym Alternate (`Alt`); `show mrp ring 1` potwierdza `Ring State: Closed`, `Role: Manager`, `Port 1: Forwarding`, `Port 2: Blocked`; `show environment all` raportuje temperatury wewnętrzne bezpiecznie w granicach `-40C to +75C` dla IE3x00.',
      comparisonTable: {
        title: 'Porównanie przemysłowych protokołów pierścieniowych i platform przełączania (IT vs OT)',
        headers: ['Kryterium', 'Cisco REP (`rep segment`)', 'PROFINET MRP (IEC 62439-2)', 'Standardowy kampusowy RSTP/MSTP'],
        rows: [
          ['Zasięg dostawców', 'Własnościowy Cisco (C9300 + Catalyst IE)', 'Otwarty standard (IE3x00 + PLC/napędy)', 'Otwarty IEEE 802.1w / 802.1s'],
          ['Czas zbieżności', '~50 ms deterministyczne przełączenie pierścienia', 'Profile 30 ms / 200 ms / 500 ms', '200 ms–2000+ ms w głębokich pierścieniach'],
          ['Maks. średnica pierścienia', 'Elastyczne łańcuchy/segmenty (podział VLAN)', 'Do 50 węzłów w zamkniętym pierścieniu MRP', 'Domyślny limit średnicy IEEE STP: 7 skoków'],
          ['Specyfikacja środowiskowa', 'IE3x00 `-40°C do +75°C` bez wentylatorów na szynę DIN', 'IE3x00 `-40°C do +75°C` bez wentylatorów na szynę DIN', 'Szafowe C9200/9300 `0°C do +45°C` z wentylatorami'],
          ['Izolacja IT/OT', '`edge no-neighbor` blokuje wyciek STP w górę', 'Trzymać w komórce; routować na zaporze L3 komórki', 'Wspólna domena BPDU grozi zakładowym TCN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Nowo uruchamiany pierścień REP na Catalyst IE3300 nie wybiera portu blokującego Alternate i wywołuje burzę rozgłoszeniową L2 po wpięciu drugiego uplinku pierścienia',
          causes: [
            'Jeden z przełączników pośrednich w pierścieniu pozostał bez konfiguracji `rep segment 10` albo ma konwerter mediów innej firmy odrzucający ramki REP LSL, utrzymując segment otwarty (topologia `Incomplete`) przy fizycznie zamkniętej pętli.',
            'Porty brzegowe nie mają `edge` (lub `edge no-neighbor` od strony przełącznika dystrybucyjnego bez REP), uniemożliwiając REP zakończenie segmentu i elekcję portu Alternate.'
          ],
          resolution: [
            'Natychmiast wyłącz (`shutdown`) jeden port pierścienia, aby rozerwać fizyczną pętlę L2 i przywrócić ruch PLC.',
            'Wykonaj `show rep topology detail` na każdym przełączniku w łańcuchu, aby potwierdzić spójne wykrycie segmentu oraz upewnić się, że oba końce mają zgodne `rep segment <id> edge` (lub `edge no-neighbor`) przed ponownym włączeniem portu zamykającego.'
          ]
        },
        {
          symptom:
            'Przemysłowy pierścień PROFINET MRP na przełącznikach IE3400 zgłasza dwóch Media Redundancy Managerów lub odmawia czystego zamknięcia po wymianie węzła PLC innej firmy',
          causes: [
            'Zastępczy sterownik PLC lub HMI uruchomił się z fabryczną rolą `MRM` (Manager) zamiast `MRC` (Client) obok pracującego jako `mode manager` Catalysta IE3400.',
            'Niezgodny UUID `domain-id` lub ciąg `domain-name` na wymienionym węźle uniemożliwia ramkom testowym MRP okrążenie pierścienia.'
          ],
          resolution: [
            'Wykonaj `show mrp ring 1` oraz `show mrp ports` na IE3400, aby sprawdzić `Ring State` (`Open` kontra `Closed`) i wykryć konfliktujące priorytety MRM.',
            'Zweryfikuj, czy wymieniony PLC/napęd jest jawnie ustawiony jako `MRC` (Client) z identycznym UUID `domain-id` i czasem odzyskiwania (`200 ms`), a następnie potwierdź `Ring State: Closed` z jednym portem menedżera w stanie `Blocked`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego komórki produkcyjne OT wdrażają przełączniki Catalyst IE3300/IE3400 z REP lub MRP zamiast szafowych Catalyst 9200/9300 działających w Rapid-PVST+?',
          a: 'Po pierwsze, przetrwanie fizyczne: fabryczne szafy sterownicze nie mają klimatyzacji (`-40°C do +75°C`), wymagają montażu na szynie DIN, bezwentylatorowego chłodzenia konwekcyjnego i podwójnych zasilaczy DC, czego szafowe C9200/9300 nie przetrwają. Po drugie, determinizm: Rapid-PVST+ degraduje się w głębokich wieloskokowych pierścieniach fabrycznych i wyzwala globalne czyszczenie tablic MAC przy zmianach topologii, natomiast REP (`~50 ms`) i MRP (`30–200 ms`) mieszczą się w timerach watchdog PLC I/O bez wycieku ramek BPDU między komórkami.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas podłączania pierścienia Cisco REP (segment 10) do kampusowej pary dystrybucyjnej MSTP co się stanie, jeśli inżynier zapomni `edge` lub wepnie w segment przełącznik bez obsługi REP?',
          a: 'Bez `edge` (a konkretnie `edge no-neighbor` przy zamykaniu na przełącznik dystrybucyjny z MSTP/bez REP) protokół REP nie rozpozna miejsca zakończenia pierścienia i nie wybierze blokującego portu Alternate (`ALT`) — zostawiając pełną pętlę L2, jeśli oba końce trafią do tej samej domeny rozgłoszeniowej. Wstawienie dowolnego przełącznika bez REP w środek pierścienia blokuje ramki sterujące LSL, rozrywając jeden logiczny pierścień na dwa niezależne niekompletne segmenty otwarte.',
          difficulty: 'Principal'
        },
        {
          q: 'W jakich warunkach operacyjnych musisz wybrać IEC 62439-2 MRP zamiast Cisco REP w fabryce motoryzacyjnej lub linii pakującej?',
          a: 'Wybierz MRP zawsze wtedy, gdy w pierścieniu pracują urządzenia spoza ekosystemu Cisco — takie jak przełączniki Siemens SCALANCE, sterowniki PROFINET PLC ze zintegrowanymi dwoma portami pierścieniowymi czy kontrolery napędów robotów pełniące rolę Media Redundancy Clients (`MRC`). REP jest własnościowym protokołem Cisco i nie nawiąże relacji z przełącznikami firm trzecich, podczas gdy MRP zapewnia otwarty standard subsekundowej ochrony pierścienia na mieszanym sprzęcie automatyki.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego uruchomienie pozornie nieszkodliwej zmiany korzenia spanning-tree lub `test cable-diagnostics` podczas pracy zmiany produkcyjnej może zatrzymać linię pakującą, nawet jeśli REP zbiega w 50 ms?',
          a: 'Szybkie sterowanie ruchem i cykle PROFINET IRT / CIP Safety I/O egzekwują sub-50-ms watchdogi (często 4–16 ms na 3 utracone ramki cykliczne). Wykonanie `test cable-diagnostics tdr` fizycznie wyłącza/resetuje warstwę Ethernet PHY na kilka sekund, a preempcja topologii STP/REP wywołuje chwilową utratę lub przetasowanie ramek — natychmiast wyzwalając przekaźniki bezpieczeństwa PLC i awaryjne zatrzymanie maszyn E-stop. Wszelka aktywna diagnostyka fizyczna oraz przełączenia topologii należą wyłącznie do okien zatrzymanej linii.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja przełączania segmentu REP kontra pierścień PROFINET MRP na Catalyst IE3x00',
        objectives: [
          'Zbudować zamknięty pierścień REP Segment 10 z `edge primary` i deterministyczną elekcją portu `ALT`.',
          'Skonfigurować pierścień MRP (`mode manager` + zgodny `domain-id`) oraz zweryfikować `Ring State: Closed` z czystym blokowaniem portu.'
        ],
        steps: [
          'Zestaw trzy przełączniki w zamknięty trójkąt; skonfiguruj `rep segment 10 edge primary` na Switch 1, `rep segment 10 edge` na Switch 3 oraz `rep segment 10` na Switch 2 PRZED włączeniem ostatniego łącza pierścienia.',
          'Podnieś wszystkie łącza pierścienia i potwierdź, że `show rep topology` wskazuje jeden zablokowany port `Alt` przy zerowych burzach rozgłoszeniowych.',
          'Wyłącz główne łącze tranzytowe w Segment 10, zweryfikuj natychmiastowe odblokowanie portu `Alt` i sprawdź działanie `rep preempt delay` po przywróceniu łącza.',
          'Na parze testowej IE3x00 wyłącz automatyczny `profinet mrp`, skonfiguruj `mrp ring 1 mode manager` z jawnym UUID `domain-id` i potwierdź, że `show mrp ring 1` raportuje jeden port `Forwarding` oraz jeden `Blocked`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. c9k-phy-copper-mgig-tdr
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-phy-copper-mgig-tdr',
    {
      title: 'Корпоративна мідь, mGig (2.5G/5G/10GBASE-T), нагрів кабелів від PoE та діагностика TDR',
      designBrief:
        'Проєктуйте мультигігабітні (2.5G/5G/10GBASE-T) горизонтальні траси поверх наявних Cat5e/Cat6 проти Cat6A, розраховуйте теплове зниження допустимої довжини при 60W/90W PoE у пучках, зберігайте роботу Auto-MDIX та безпечно інтерпретуйте діагностику TDR в IOS-XE.',
      overview:
        'Оновлення точок доступу Wi-Fi 6E/7 і швидкісних робочих місць часто впирається у 15-річні траси Cat5e та Cat6, замуровані в бетонних стінах. Мультигігабіт IEEE 802.3bz (`2.5G` і `5GBASE-T`) рятує стару мідь до 100 метрів без перекладання кабелю, тоді як `10GBASE-T` упирається в сувору стелю 55 метрів через міжкабельну перехресну заваду (alien crosstalk) на неекранованому Cat6. Водночас передавання 60W–90W IEEE 802.3bt PoE крізь щільно стягнуті пучки з 48 кабелів нагріває внутрішні жили, збільшує затухання і робить безпечну діагностику TDR (`test cable-diagnostics tdr`) незамінною для пошуку розщеплених або розірваних пар.',
      keyConcepts: [
        {
          term: 'Обмеження відстані IEEE 802.3bz mGig (`2.5G` / `5GBASE-T`) проти `10GBASE-T`',
          detail:
            '`2.5GBASE-T` працює на **100 м** по стандартному **Cat5e**; `5GBASE-T` досягає **100 м** по **Cat6** (і зазвичай до 100 м по якісному Cat5e з низькою міжкабельною завадою). Натомість `10GBASE-T` (IEEE 802.3an) обмежується **55 м** (або 37 м при сильному alien crosstalk у пучку) на неекранованому Cat6 і вимагає **Cat6A** (або екранованого Cat6) для повної дальності **100 м**.'
        },
        {
          term: 'Тепловий дерейтинг пучків PoE (TIA-568.2-D і кабелі NEC / UL LP)',
          detail:
            'Передавання 60W–90W постійного струму по 4 парах нагріває щільно стягнуті горизонтальні пучки (підвищення внутрішньої температури на `+10°C до +15°C`). Вища температура міді збільшує затухання (`~0.4%/°C` зростання вносимих втрат), скорочуючи максимальну дальність 100 м у спекотних пленум-стелях `>45°C`! Закладання 23AWG **Cat6A** із сертифікацією **UL LP** (Limited Power) знижує опір постійному струму (`DCR`) і втрати тепла до 40% порівняно з тонким 24/26AWG Cat5e.'
        },
        {
          term: 'Залежність Auto-MDIX від `speed auto` та `duplex auto`',
          detail:
            'На мідних портах Catalyst 9300 функція Auto-MDIX (`mdix auto`) автоматично розпізнає та перехрещує пари TX/RX — **ЛИШЕ коли одночасно налаштовано `speed auto` і `duplex auto`**. Ручне блокування `speed 1000` або `duplex full` тихо вимикає Auto-MDIX в апаратурі й зриває прямі лінки без перехресного обтиску навіть за цілого кабелю.'
        },
        {
          term: 'Зниження швидкості mGig та автоузгодження (`speed auto 100 1000 2500 5000 10000`)',
          detail:
            'Порти Catalyst 9300UXM / 9300X-48HX анонсують `100M/1G/2.5G/5G/10G` через автоузгодження IEEE 802.3bz/an (`Fast Link Pulse` + Next Page). Якщо патч-панель вносить надмірні перехресні завади NEXT/ANEXT на 75-метровій трасі Cat6, кінцеві пристрої безпечно знижуються до `5G` або `2.5G` — або можуть бути обмежені (`speed auto 1000 2500 5000`), щоб припинити нестабільні зриви на `10G`.'
        },
        {
          term: 'Рефлектометр часової області IOS-XE (`test cable-diagnostics tdr`)',
          detail:
            'TDR надсилає електричні імпульси по всіх 4 кручених парах (`Pair A: 1-2`, `Pair B: 3-6`, `Pair C: 4-5`, `Pair D: 7-8`) і вимірює відбиття імпедансу, показуючи `Normal`, `Open`, `Short` або `Impedance Mismatch` із точністю ~1–2 метри до дефекту. Старі NIC 10/100BASE-T термінують лише 2 пари, що часто дає хибні попередження `Open` на парах C/D.'
        }
      ],
      architectureDetails: [
        'Стандарт прокладання для Greenfield проти Brownfield: у кожній новій шафі, що живить точки доступу Wi-Fi 6E/7 та пристрої UPOE+, закладайте подвійні екрановані або F/UTP траси **Cat6A** 23AWG (`<= 90 м` стаціонарний лінк + `<= 10 м` патч-корди = `100 м` канал), сертифіковані за TIA-568.2-D (`Alien Crosstalk` + `DC Resistance Unbalance`) та сформовані вільними стрічками-липучками (<= 24 кабелі в пучку) замість тугих пластикових стяжок у некондиціонованих просторах за стелею.',
        'Передумови та обмеження платформи: усі лінки Gigabit (`1000BASE-T`) та Multi-Gigabit (`2.5G/5G/10GBASE-T`) ПОВИННІ мати **4 суцільні мідні пари** (`8 жил`) і **ввімкнене Auto-Negotiation** згідно зі стандартами IEEE; розщеплення одного кабелю Cat5e на дві розетки 100M голос/дані повністю вбиває Gigabit/mGig і 4-парне PoE 802.3bt. На Catalyst 9300X-48HX інтерфейси 10GBASE-T споживають значно більше енергії PHY (~2–4W на порт), ніж 1GBASE-T, що впливає на тепловідведення шасі та власні витрати БЖ.',
        'Попередження про операційний ризик: виконання `test cable-diagnostics tdr interface <id>` **короткочасно розриває / флапає фізичний лінк Ethernet приблизно на 5–10 секунд** під час подачі імпульсів у мідні пари! Ніколи не запускайте TDR у робочі години на активній точці доступу з дзвінками Wi-Fi, IP-телефоні чи порту промислового PLC — плануйте його суворо в погоджене вікно ізольованого тесту або на вже непрацюючих портах.',
        'Детермінований відкат (Rollback): збережіть базову конфігурацію порту (`show running-config interface <id>`) перед обмеженням швидкостей mGig або зміною `mdix auto`. Якщо фіксація `speed auto 1000 2500 5000` усе ще флапає на зношеній горизонтальній проводці, поверніть `default speed` / `speed auto` або знизьтеся чисто до `1000` з одночасним замовленням повторного розшиття кабелю; якщо `mdix auto` зламався після ручної фіксації швидкості/дуплексу, негайно відновіть `speed auto` і `duplex auto`.'
      ],
      cliTitles: [
        'Політика тюнінгу анонсування швидкості mGig та Auto-MDIX на Catalyst 9300X',
        'Діагностика швидкості лінка mGig, помилок PHY та кабельного TDR'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces Te1/0/5 status` відображає `a-5000` (`5Gbps` mGig) і `a-full` дуплекс поверх наявного Cat6; `show cable-diagnostics tdr interface Te1/0/5` виводить усі чотири пари (`Pair A`, `Pair B`, `Pair C`, `Pair D`) у стані `Normal` на відстані `72 +/- 2 meters`.',
      comparisonTable: {
        title: 'Стандарти корпоративної витої пари та теплові обмеження',
        headers: ['Швидкість Ethernet', 'Макс. дальність Cat5e', 'Макс. дальність Cat6', 'Макс. дальність Cat6A', 'Правило пар і Auto-Neg'],
        rows: [
          ['`1000BASE-T` (1G)', '100 м', '100 м', '100 м', '4 пари; Auto-Neg обов’язковий'],
          ['`2.5GBASE-T` (mGig)', '100 м', '100 м', '100 м', '4 пари; Auto-Neg IEEE 802.3bz'],
          ['`5GBASE-T` (mGig)', 'До 100 м (низький шум)*', '100 м', '100 м', '4 пари; Auto-Neg IEEE 802.3bz'],
          ['`10GBASE-T` (10G)', 'Не підтримується', '55 м (37 м високий ANEXT)', '100 м', '4 пари; суворий ліміт alien crosstalk'],
          ['Тепловий ліміт 60W/90W PoE', 'Сильний нагрів у пучках', 'Помірний нагрів', 'Найнижчий DCR (23AWG серії LP)', 'Знижуйте макс. довжину каналу в пленумах >45°C']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Порт mGig на C9300X-48HX узгоджує лише 1Gbps замість 5Gbps/10Gbps із точкою доступу Wi-Fi 6E на відстані 72 метри по наявному кабелю Cat6',
          causes: [
            'Спроба навчання `10GBASE-T` зривається далі 55 метрів на неекранованому Cat6 через міжкабельну перехресну заваду (ANEXT), або проміжний патч-корд Cat5e чи окислений модуль keystone змушують знизитися до `1000BASE-T`.',
            'Шаблон конфігурації порту комутатора зі старого стандарту обмежує `speed auto 100 1000`.'
          ],
          resolution: [
            'Перевірте `show interfaces Te1/0/5 capabilities` та `show running-config interface Te1/0/5`, щоб переконатися в анонсуванні швидкостей `2500` і `5000`.',
            'Замініть усі патч-корди Cat5e на сертифіковані Cat6A, погодьте коротке вікно для запуску `test cable-diagnostics tdr` і чисто обмежте узгодження на `speed auto 1000 2500 5000`, щоб лінк стабільно зафіксувався на `5G`.'
          ]
        },
        {
          symptom:
            'Після встановлення патч-корду до настінної розетки порт GigabitEthernet1/0/15 залишається у стані down/down, а TDR повідомляє Pair A/B Normal на 38m, тоді як Pair C/D Open на 38m',
          causes: [
            'Застарілий 2-парний розгалужувач Ethernet або помилково обтиснутий патч-корд з’єднує лише контакти `1-2` і `3-6`, залишаючи `4-5` та `7-8` (`Pair C/D`) розірваними — це унеможливлює лінк 1G/mGig (і ламає 4-парне PoE).',
            'Обірвана жила на розшитті в настінній розетці за 38 метрів перервала Pair C/D.'
          ],
          resolution: [
            'Звірте відстань `38m` за TDR із кресленнями кабельних трас будівлі (`38m` відповідає настінній розетці робочого місця проти патч-панелі на `1–2m`).',
            'Спершу замініть патч-корд робочої станції (несправність `1–2m` проти `38m` на розетці), приберіть будь-який 2-парний розгалужувач і повторно розшийте контакти `4-5` / `7-8` у настінному модулі keystone.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Підприємство хоче встановити точки доступу Wi-Fi 6E/7, яким потрібні аплінки 5 Gbps і 60W UPOE на 85-метрових горизонтальних трасах із наявного кабелю Cat5e/Cat6. Чи зможе mGig це забезпечити без перетягування Cat6A?',
          a: 'Так, для `2.5G` і зазвичай `5G` — стандарт IEEE 802.3bz (`mGig`) спеціально знижує частоту лінійного кодування, завдяки чому `2.5GBASE-T` досягає 100 метрів на Cat5e, а `5GBASE-T` — 100 метрів на Cat6 (і на багатьох протестованих трасах Cat5e), уникаючи дорогого перекладання кабелів за стелею. Лише `10GBASE-T` не працює далі 55 метрів на неекранованому Cat6 і вимагає Cat6A для 100-метрових ліній.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому подача 90W 802.3bt PoE крізь 48 щільно стягнутих кабелів Cat5e у спекотному пленумі стелі викликає періодичні зриви лінків, хоча довжина кожної лінії становить 88 метрів?',
          a: 'Передавання високих постійних струмів (до 960 mA на пару) всередині великих щільно зв’язаних жгутів тонкого 24AWG Cat5e утримує тепло в центральних кабелях, піднімаючи температуру внутрішніх жил на 10–15°C вище температури повітря в пленумі. Електричний опір міді та загасання сигналу різко зростають із температурою, з’їдаючи запас затухання каналу за межі стандартів 802.3bz/an на 88 метрах. Пом’якшуйте меншими нетугими пучками на липучках, кабелем 23AWG Cat6A UL-LP та тепловим дерейтингом.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому мережевий інженер ніколи не повинен бездумно запускати test cable-diagnostics tdr на живому продакшн-аплінку Catalyst 9300 або інтерфейсі PLC у робочі години?',
          a: 'Виконання `test cable-diagnostics tdr interface <id>` тимчасово переводить Ethernet PHY в офлайн (близько `5–10 секунд` розриву лінка), поки в мідні пари надсилаються вимірювальні імпульси. Недбалий запуск на активній точці доступу, IP-телефоні чи промисловому контролері обриває живі дзвінки і зриває субсекундні сторожові таймери PLC — до того ж старі пристрої 100BASE-T можуть усе одно видавати оманливий статус `Open` на незадіяних парах C/D.',
          difficulty: 'Senior'
        },
        {
          q: 'Ручне задання `speed 1000` і `duplex full` на мідному порту Catalyst 9300, підключеному до патч-панелі без підтримки MDIX, зриває підняття лінка, хоча обидва пристрої підтримують Gigabit. Чому?',
          a: 'Функція Cisco IOS-XE Auto-MDIX (`mdix auto`) працює апаратно виключно під час автоузгодження IEEE 802.3ab (`speed auto` і `duplex auto`). Ручне примусове задання `speed 1000` або `duplex full` вимикає Auto-Negotiation — і водночас вимикає Auto-MDIX — залишаючи пряму розводку TX-до-TX / RX-до-RX без автоматичного перехрещення, а також порушує обов’язкову вимогу стандарту IEEE 1000BASE-T щодо Auto-Negotiation.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка зниження швидкості mGig, Auto-MDIX і безпечної локалізації несправностей TDR',
        objectives: [
          'Перевірити анонсування швидкостей mGig (`1000/2500/5000`) та поведінку Auto-MDIX на порту Catalyst 9300X.',
          'Виконати `test cable-diagnostics tdr` на ізольованому тестовому порту та зіставити стан пар із навмисно обірваними/розщепленими патч-кордами.'
        ],
        steps: [
          'Підключіть мультигігабітний пристрій до `Te1/0/5`; перевірте, що `show interfaces Te1/0/5 status` і `capabilities` анонсують `1000/2500/5000/10000`.',
          'Перевірте фіксацію `speed 1000` проти `speed auto` та дослідіть операційний стан `mdix` у `show controllers ethernet-controller` / `show interfaces`.',
          'Під час погодженого ізольованого тесту запустіть `test cable-diagnostics tdr interface Te1/0/5`, зафіксуйте коротке скидання PHY лінка, зачекайте 10 секунд і прочитайте `show cable-diagnostics tdr`.',
          'Вставте 2-парний тестовий шнур і переконайтеся, що TDR позначає Pair A/B як `Normal`, а Pair C/D як `Open` на точній довжині шнура.'
        ]
      }
    },
    {
      title: 'Okablowanie miedziane, mGig (2.5G/5G/10GBASE-T), nagrzewanie PoE i diagnostyka TDR',
      designBrief:
        'Projektuj wielogigabitowe (2.5G/5G/10GBASE-T) trasy poziome na istniejącym okablowaniu Cat5e/Cat6 kontra Cat6A, obliczaj termiczny derating wiązek dla 60W/90W PoE, zachowuj działanie Auto-MDIX i bezpiecznie interpretuj diagnostykę TDR w IOS-XE.',
      overview:
        'Modernizacja punktów dostępowych Wi-Fi 6E/7 i szybkich stacji roboczych często zderza się z 15-letnim okablowaniem Cat5e i Cat6 zatopionym w betonowych ścianach. Wielogigabitowy standard IEEE 802.3bz (`2.5G` i `5GBASE-T`) ratuje starszą miedź na dystansie do 100 metrów bez wymiany okablowania, podczas gdy `10GBASE-T` napotyka twardy limit 55 metrów przez przesłuch obcy (alien crosstalk) w nieekranowanym Cat6. Jednocześnie przesyłanie 60W–90W IEEE 802.3bt PoE przez ciasno spięte wiązki 48 przewodów podgrzewa wewnętrzne żyły, podnosi tłumienie i sprawia, że bezpieczna diagnostyka TDR (`test cable-diagnostics tdr`) staje się niezbędna do wykrywania par rozdzielonych lub przerwanych.',
      keyConcepts: [
        {
          term: 'Limity zasięgu IEEE 802.3bz mGig (`2.5G` / `5GBASE-T`) kontra `10GBASE-T`',
          detail:
            '`2.5GBASE-T` działa na **100 m** po standardowym **Cat5e**; `5GBASE-T` osiąga **100 m** na **Cat6** (i typowo do 100 m na zgodnym Cat5e o niskim przesłuchu obcym). Natomiast `10GBASE-T` (IEEE 802.3an) kończy się na **55 m** (lub 37 m przy silnym alien crosstalk w wiązce) na nieekranowanym Cat6 i wymaga **Cat6A** (lub ekranowanego Cat6) dla pełnych **100 m**.'
        },
        {
          term: 'Termiczny derating wiązek PoE (TIA-568.2-D i okablowanie NEC / UL LP)',
          detail:
            'Dostarczanie 60W–90W prądu stałego po 4 parach podgrzewa ciasno spięte wiązki poziome (wzrost temperatury wewnętrznej o `+10°C do +15°C`). Wyższa temperatura miedzi zwiększa tłumienie (`~0.4%/°C` wzrostu strat wtrąceniowych), skracając maksymalny zasięg 100 m w gorących przestrzeniach nadsufitowych `>45°C`! Wybór 23AWG **Cat6A** z certyfikacją **UL LP** (Limited Power) obniża rezystancję stałoprądową (`DCR`) i straty cieplne nawet o 40% względem cienkiego 24/26AWG Cat5e.'
        },
        {
          term: 'Zależność Auto-MDIX od `speed auto` i `duplex auto`',
          detail:
            'Na miedzianych portach Catalyst 9300 mechanizm Auto-MDIX (`mdix auto`) automatycznie wykrywa i krzyżuje pary TX/RX — **WYŁĄCZNIE gdy jednocześnie skonfigurowano `speed auto` i `duplex auto`**. Ręczne zablokowanie `speed 1000` lub `duplex full` po cichu wyłącza Auto-MDIX sprzętowo i zrywa połączenia bez krosowania nawet przy sprawnym okablowaniu.'
        },
        {
          term: 'Redukcja prędkości mGig i autonegocjacja (`speed auto 100 1000 2500 5000 10000`)',
          detail:
            'Porty Catalyst 9300UXM / 9300X-48HX rozgłaszają `100M/1G/2.5G/5G/10G` poprzez autonegocjację IEEE 802.3bz/an (`Fast Link Pulse` + Next Page). Jeśli panel krosowy wprowadza nadmierne przesłuchy NEXT/ANEXT na 75-metrowym odcinku Cat6, urządzenia bezpiecznie schodzą do `5G` lub `2.5G` — albo można je przypiąć (`speed auto 1000 2500 5000`), aby powstrzymać niestabilne zrywanie na `10G`.'
        },
        {
          term: 'Reflektometr domenowy IOS-XE (`test cable-diagnostics tdr`)',
          detail:
            'TDR wysyła impulsy elektryczne po wszystkich 4 skręconych parach (`Pair A: 1-2`, `Pair B: 3-6`, `Pair C: 4-5`, `Pair D: 7-8`) i mierzy odbicia impedancji, raportując `Normal`, `Open`, `Short` lub `Impedance Mismatch` z dokładnością ~1–2 metrów do usterki. Starsze karty NIC 10/100BASE-T kończą tylko 2 pary, często wywołując fałszywe ostrzeżenia `Open` na parach C/D.'
        }
      ],
      architectureDetails: [
        'Standard okablowania Greenfield kontra Brownfield: w każdej nowej szafie zasilającej punkty dostępowe Wi-Fi 6E/7 oraz urządzenia UPOE+ specyfikuj podwójne ekranowane lub F/UTP tory poziome **Cat6A** 23AWG (`<= 90 m` łącze stałe + `<= 10 m` patchcordy = `100 m` kanał) testowane wg TIA-568.2-D (`Alien Crosstalk` + `DC Resistance Unbalance`) i spinane luźnymi opaskami rzepowymi (<= 24 kable na wiązkę) zamiast ciasnych opasek zaciskowych w niechłodzonych sufitach podwieszanych.',
        'Warunki wstępne i limity platformy: wszystkie łącza Gigabit (`1000BASE-T`) oraz Multi-Gigabit (`2.5G/5G/10GBASE-T`) MUSZĄ używać **4 ciągłych par miedzianych** (`8 żył`) i mieć **włączoną Autonegocjację** zgodnie ze standardami IEEE; rozdzielenie 1 kabla Cat5e na dwa gniazda 100M głos/dane całkowicie zabija Gigabit/mGig oraz 4-parowe PoE 802.3bt. Na Catalyst 9300X-48HX układy PHY dla 10GBASE-T pobierają znacznie więcej mocy (~2–4W na port) niż 1GBASE-T, wpływając na oddawanie ciepła i obciążenie bazowe zasilaczy.',
        'Ostrzeżenie o ryzyku operacyjnym: wykonanie `test cable-diagnostics tdr interface <id>` **chwilowo przerywa / flapuje fizyczne łącze Ethernet na ok. 5–10 sekund** podczas impulsowania par miedzianych! Nigdy nie uruchamiaj TDR w godzinach pracy na aktywnym AP przenoszącym rozmowy Wi-Fi, telefonie IP ani porcie przemysłowego PLC — planuj go wyłącznie w zatwierdzonym oknie testu izolowanego lub na portach już leżących.',
        'Deterministyczny rollback: wyeksportuj bazową konfigurację portu (`show running-config interface <id>`) przed ograniczeniem prędkości mGig lub zmianą `mdix auto`. Jeśli wymuszenie `speed auto 1000 2500 5000` nadal flapuje na zdegradowanym okablowaniu poziomym, przywróć `default speed` / `speed auto` lub zejdź czysto do `1000`, zgłaszając zlecenie ponownego zarobienia okablowania; jeśli `mdix auto` przestał działać po sztywnym ustawieniu prędkości/dupleksu, natychmiast przywróć `speed auto` i `duplex auto`.'
      ],
      cliTitles: [
        'Strojenie rozgłaszania prędkości mGig i polityka Auto-MDIX na Catalyst 9300X',
        'Polecenia diagnostyczne prędkości łącza mGig, błędów PHY oraz kabla TDR'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces Te1/0/5 status` wyświetla `a-5000` (`5Gbps` mGig) oraz dupleks `a-full` na starszym Cat6; `show cable-diagnostics tdr interface Te1/0/5` wypisuje wszystkie cztery pary (`Pair A`, `Pair B`, `Pair C`, `Pair D`) w stanie `Normal` na długości `72 +/- 2 meters`.',
      comparisonTable: {
        title: 'Standardy korporacyjnej skrętki miedzianej i limity termiczne',
        headers: ['Prędkość Ethernet', 'Maks. zasięg Cat5e', 'Maks. zasięg Cat6', 'Maks. zasięg Cat6A', 'Zasada par i Auto-Neg'],
        rows: [
          ['`1000BASE-T` (1G)', '100 m', '100 m', '100 m', '4 pary; Auto-Neg obowiązkowe'],
          ['`2.5GBASE-T` (mGig)', '100 m', '100 m', '100 m', '4 pary; Auto-Neg IEEE 802.3bz'],
          ['`5GBASE-T` (mGig)', 'Do 100 m (niskie zakłócenia)*', '100 m', '100 m', '4 pary; Auto-Neg IEEE 802.3bz'],
          ['`10GBASE-T` (10G)', 'Nieobsługiwane', '55 m (37 m wysoki ANEXT)', '100 m', '4 pary; rygorystyczny limit alien crosstalk'],
          ['Zasada ciepła 60W/90W PoE', 'Wysoki przyrost temp. w wiązkach', 'Umiarkowany przyrost temp.', 'Najniższy DCR (23AWG z certyfikatem LP)', 'Obniżaj maks. długość kanału w sufitach >45°C']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Port mGig w C9300X-48HX negocjuje tylko 1Gbps zamiast 5Gbps/10Gbps z punktem dostępowym Wi-Fi 6E na dystansie 72 metrów po starszym okablowaniu Cat6',
          causes: [
            'Próba treningu `10GBASE-T` zawodzi powyżej 55 metrów na nieekranowanym Cat6 przez przesłuch obcy (ANEXT), lub pośredni patchcord Cat5e albo skorodowany moduł keystone wymusza spadek do `1000BASE-T`.',
            'Konfiguracja portu ze starszego szablonu ogranicza `speed auto 100 1000`.'
          ],
          resolution: [
            'Sprawdź `show interfaces Te1/0/5 capabilities` i `show running-config interface Te1/0/5`, aby upewnić się, że prędkości `2500` i `5000` są rozgłaszane.',
            'Wymień wszelkie patchcordy Cat5e na certyfikowane Cat6A, zaplanuj krótkie okno na wykonanie `test cable-diagnostics tdr` i czysto ogranicz negocjację do `speed auto 1000 2500 5000`, aby łącze stabilnie zestawiło się na `5G`.'
          ]
        },
        {
          symptom:
            'Po podpięciu patchcordu do gniazda ściennego GigabitEthernet1/0/15 pozostaje w stanie down/down, a TDR raportuje Pair A/B Normal na 38m, podczas gdy Pair C/D Open na 38m',
          causes: [
            'Starszy 2-parowy rozdzielacz Ethernet lub błędnie zarobiony patchcord łączy wyłącznie piny `1-2` i `3-6`, zostawiając piny `4-5` i `7-8` (`Pair C/D`) otwarte — uniemożliwiając trening 1G/mGig (lub psując 4-parowe PoE).',
            'Przerwana żyła w gnieździe ściennym 38 metrów dalej odcięła parę C/D.'
          ],
          resolution: [
            'Porównaj dystans `38m` z TDR z dokumentacją tras kablowych budynku (`38m` odpowiada gniazdu przy biurku zamiast panelu krosowego na `1–2m`).',
            'Najpierw wymień patchcord stacji roboczej (usterka na `1–2m` kontra `38m` przy gnieździe), usuń wszelkie 2-parowe rozdzielacze i zarób ponownie piny `4-5` / `7-8` w module keystone gniazda.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przedsiębiorstwo chce wdrożyć punkty dostępowe Wi-Fi 6E/7 wymagające uplinków 5 Gbps i 60W UPOE na 85-metrowych odcinkach poziomych istniejącego okablowania Cat5e/Cat6. Czy mGig to obsłuży bez ciągnięcia nowych kabli Cat6A?',
          a: 'Tak dla `2.5G` i zazwyczaj `5G` — standard IEEE 802.3bz (`mGig`) celowo obniża częstotliwość kodowania liniowego, dzięki czemu `2.5GBASE-T` osiąga 100 metrów na Cat5e, a `5GBASE-T` osiąga 100 metrów na Cat6 (oraz na wielu sprawdzonych trasach Cat5e), pozwalając uniknąć kosztownego przekładania kabli w sufitach. Jedynie `10GBASE-T` zawodzi powyżej 55 metrów na nieekranowanym Cat6 i wymaga Cat6A dla tras 100-metrowych.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przesyłanie 90W 802.3bt PoE przez 48 ciasno spiętych przewodów Cat5e w gorącym suficie podwieszanym wywołuje okresowe zrywanie łączy, mimo że każdy odcinek mierzy 88 metrów?',
          a: 'Dostarczanie wysokich prądów stałych (do 960 mA na parę) wewnątrz dużych, ciasno spiętych wiązek 24AWG Cat5e zatrzymuje ciepło w środkowych kablach, podnosząc temperaturę żył wewnętrznych o 10–15°C ponad powietrze otoczenia. Rezystancja miedzi i tłumienie sygnału rosną gwałtownie wraz z temperaturą, zjadając zapas tłumienia kanału poniżej progów 802.3bz/an przy 88 metrach. Ograniczaj zjawisko przez mniejsze, luźne wiązki na rzepach, okablowanie 23AWG Cat6A UL-LP oraz derating termiczny.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynier sieciowy nigdy nie powinien odruchowo uruchamiać test cable-diagnostics tdr na produkcyjnym uplinku Catalyst 9300 ani interfejsie PLC w godzinach pracy?',
          a: 'Wywołanie `test cable-diagnostics tdr interface <id>` chwilowo wyłącza warstwę Ethernet PHY offline (około `5–10 sekund` zerwania łącza) podczas wysyłania impulsów reflektometrycznych po parach miedzianych. Uruchomienie go na działającym AP, telefonie IP lub sterowniku przemysłowym rozłącza trwające rozmowy i wyzwala subsekundowe watchdogi PLC — a starsze urządzenia 100BASE-T mogą dodatkowo wypisać mylący status `Open` na nieużywanych parach C/D.',
          difficulty: 'Senior'
        },
        {
          q: 'Ustawienie na sztywno `speed 1000` i `duplex full` na miedzianym porcie Catalyst 9300 podłączonym do panelu krosowego bez MDIX przerywa podniesienie łącza, choć oba końce obsługują Gigabit. Dlaczego?',
          a: 'Mechanizm Cisco IOS-XE Auto-MDIX (`mdix auto`) działa sprzętowo wyłącznie podczas autonegocjacji IEEE 802.3ab (`speed auto` i `duplex auto`). Ręczne wymuszenie `speed 1000` lub `duplex full` wyłącza Auto-Negotiation — i jednocześnie wyłącza Auto-MDIX — przez co proste pary TX-do-TX / RX-do-RX nie potrafią się automatycznie skrosować, a ponadto narusza obowiązkową specyfikację Auto-Negotiation w IEEE 1000BASE-T.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja redukcji prędkości mGig, Auto-MDIX oraz bezpiecznej lokalizacji usterek TDR',
        objectives: [
          'Zweryfikować rozgłaszanie prędkości mGig (`1000/2500/5000`) i zachowanie Auto-MDIX na porcie Catalyst 9300X.',
          'Uruchomić `test cable-diagnostics tdr` na odizolowanym porcie testowym i skorelować stan par z celowo rozłączonymi/rozdzielonymi patchcordami.'
        ],
        steps: [
          'Podłącz urządzenie wielogigabitowe do `Te1/0/5`; zweryfikuj, czy `show interfaces Te1/0/5 status` oraz `capabilities` rozgłaszają `1000/2500/5000/10000`.',
          'Przetestuj ręczne `speed 1000` kontra `speed auto` i sprawdź stan operacyjny `mdix` w `show controllers ethernet-controller` / `show interfaces`.',
          'Podczas zatwierdzonego testu izolowanego uruchom `test cable-diagnostics tdr interface Te1/0/5`, zaobserwuj krótki reset łącza PHY, odczekaj 10 sekund i odczytaj `show cable-diagnostics tdr`.',
          'Wepnij 2-parowy przewód testowy i potwierdź, że TDR oznacza Pair A/B jako `Normal`, a Pair C/D jako `Open` na dokładnej długości przewodu.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. c9k-phy-transceivers-fec-dac
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-phy-transceivers-fec-dac',
    {
      title: 'Стандарти трансиверів: SFP/SFP+/SFP28/QSFP28, DAC/AOC, CWDM/DWDM і розбіжності RS-FEC',
      designBrief:
        'Підбирайте оптичні та мідні трансивери для 1G/10G/25G/40G/100G, усувайте тихі чорні діри непіднятого лінка 25G/100G через розбіжність RS-FEC Clause 108/91 при чистому оптичному сигналі, проєктуйте полярність MPO-12 Type-B та розгалуження 4x25G і розрізняйте DAC, AOC та CWDM/DWDM.',
      overview:
        'Перехід кампусних аплінків із 10G (`SFP+`) на 25G (`SFP28`) та 100G (`QSFP28`) приносить приховані збої фізичного рівня, що збивають із пантелику інженерів, звиклих до оптики 1G/10G. Лінк може мати ідеальну вхідну потужність `-3.0 dBm`, але ніколи не підніматися, бо одна сторона типово вмикає Clause 108 Reed-Solomon Forward Error Correction (`RS-FEC`), а сусід примусово ставить `fec off`. Водночас `40GBASE-SR4` та `100GBASE-SR4` вимагають полярності MPO-12 **Type-B** замість Type-A, і лише паралельна оптика SR4 — ніколи не дуплексна LC `100GBASE-LR4` — розгалужується на `4x25G` лінії.',
      keyConcepts: [
        {
          term: 'Форм-фактори трансиверів і дальність середовища (`SFP` -> `QSFP28`)',
          detail:
            '`SFP` (1G), `SFP+` (10G: `SR` 300 м OM3/400 м OM4 @850nm; `LR` 10 км @1310nm; `ER` 40 км @1550nm; `ZR` 80 км @1550nm), `SFP28` (25G: `SR` 70 м OM3/100 м OM4; `LR` 10 км SMF), `QSFP+` (40G: `SR4` MPO MMF / `LR4` LC SMF) та `QSFP28` (100G: `SR4` 100 м OM4 MPO-12, `LR4` 10 км дуплексний LC CWDM4-лямбда, `DR`/`FR1` однолямбдовий PAM4).'
        },
        {
          term: 'Корекція помилок 25G / 100G Forward Error Correction (`fec cl108`, `cl91`, `cl74`, `fec off`)',
          detail:
            'NRZ-трансивери 25G/100G мають вищий сирий бітовий рівень помилок на швидкості 25 Gbps на лінію та покладаються на **RS-FEC**: IEEE **Clause 108** (`fec cl108`) для 25GBASE-SR/LR/CR, **Clause 91** (`fec cl91`) для 100GBASE-SR4/LR4 та низьколатентний FireCode FC-FEC **Clause 74** (`fec cl74`) на коротких мідних DAC. Обидва кінці ПОВИННІ узгодити точний режим FEC — якщо Switch A працює з `cl108`, а серверний NIC або сусід примусово ставить `fec off`, **DOM Rx показує чисту потужність, проте інтерфейс назавжди лишається `down/notconnect`**!'
        },
        {
          term: 'Паралельна полярність MPO-12 Type-B проти дуплексної LC-оптики `LR4`',
          detail:
            '`40GBASE-SR4` і `100GBASE-SR4` передають по 4 волокнах (`Pins 1–4`) і приймають по 4 волокнах (`Pins 9–12`) всередині ферули **MPO-12** (`Pins 5–8` не використовуються). Наскрізне патчування потребує зворотної полярності **Type-B (Key-Up до Key-Up)**, щоб лінія TX 1 потрапляла на RX 12 сусіда (`1<->12, 2<->11`). Натомість `100GBASE-LR4` мультиплексує 4 довжини хвиль (1295–1310 nm LAN-WDM) по єдиній стандартній **дуплексній LC** парі одномодового волокна.'
        },
        {
          term: 'Пасивний Twinax DAC проти активного AOC та правила розгалуження `4x25G`',
          detail:
            'Пасивний Twinax **DAC** (`0.5м–5м`) забезпечує наднизьку затримку, ~0.1W споживання та мінімальну вартість у межах стійки — але не має оптичної телеметрії DOM і має жорсткий радіус згину. **AOC** (`1м–30м`) постійно інтегрує оптику на тонкому стійкому до згинів волокні. Лише 4-лінійна паралельна оптика (`QSFP-100G-SR4`, `QSFP-40G-SR4` або `QSFP-4X25G-AOC/DAC`) розгалужується через `hw-module` / `interface breakout` на 4 незалежні лінії `25G`/`10G`; `100GBASE-LR4` не може розгалужуватися на 4 LC-порти.'
        },
        {
          term: 'Оптичне мультиплексування довжин хвиль CWDM проти DWDM',
          detail:
            '**CWDM** розносить канали з інтервалом 20 nm (`1270–1610 nm`, до 18 пасивних каналів), використовуючи дешеві неохолоджувані лазери для коротких метро-прольотів (<40–70 км), і **не може** підсилюватися EDFA (лише C-діапазон `1550 nm`). **DWDM** ущільнює 40–96+ каналів із вузьким кроком `50/100 GHz` (`0.4–0.8 nm`) суворо в межах C-діапазону `1530–1565 nm`, дозволяючи багатосоткілометрове оптичне підсилення EDFA.'
        }
      ],
      architectureDetails: [
        'Детермінований стандарт сумісності 25G/100G: підключаючи порти 25G Catalyst 9300X/9500/9600 до сторонніх серверів, міжмережевих екранів чи комутаторів не-Cisco, ніколи не припускайте, що `fec auto` узгодиться однаково між кремнієм різних вендорів! Задокументуйте явну політику FEC інтерфейсів (`fec cl108` для `SFP-25G-SR-S` / `LR-S`, `fec cl74` або `cl108` згідно з матрицею NIC для DAC >2 м) і перевіряйте `show interfaces <id>` на предмет `Fec is cl108` проти `Fec is off` щоразу, коли рівні світла чисті, а протокол лежить.',
        'Передумови та обмеження платформи: перед встановленням сторонньої чи швидкіснішої оптики перевіряйте матрицю апаратної сумісності (`show inventory`, Catalyst 9300 NM-8X проти NM-2Q проти C9300X-NM-4C), підтримку DOM (`service unsupported-transceiver` допускається лише з суворими застереженнями тесту/TAC, враховуючи, що стороння оптика не має PHY-підтримки Cisco TAC), і переконайтеся, що розгалуження QSFP28 (`hw-module breakout` / `interface breakout`) підтримується ЛИШЕ на конкретних портах Catalyst 9500/9600/9300X — і ніколи при змішуванні `40G/100G` у спільних групах портів без перевірки правил груп портів ASIC.',
        'Попередження про операційний ризик: змішування прямих магістралей MPO Type-A з патч-кордами Type-B без непарної кількості перевертань полярності тихо з’єднує лінії Tx комутатора напряму в Tx сусіда (`-40 dBm` Rx на всіх 4 лініях!). Ще гірше, втикання неключованого багатомодового волокна `850 nm` `SR4` в одномодову оптику `LR4` — або примусове вимкнення `fec off` на граничній 100-метровій трасі OM3 25G-SR — породжує бітові помилки (`Symbol-Err` / `CRC`), які тихо гублять пакети під навантаженням.',
        'Детермінований відкат (Rollback): тримайте на майданчику перевірені запасні трансивери з кодуванням Cisco (`SFP-10G-SR-S`, `SFP-25G-SR-S`, `QSFP-100G-SR4-S`) до початку робіт. Якщо модернізація `25G` чи розгалуження `4x25G` не піднімає FEC або полярність у вікні обслуговування, поверніть `fec auto` (або скасуйте `no hw-module breakout ...`), перевстановіть попередню перевірену оптику/DAC і підтвердьте через `show interfaces <id>` узгодження `Fec is` + чисті лічильники.'
      ],
      cliTitles: [
        'Узгодження 25G RS-FEC та конфігурація розгалуження QSFP28 4x25G на Catalyst 9500 / 9300X',
        'Діагностика операційного стану FEC, EEPROM трансивера, DOM та розгалуження'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces TwentyFiveGigE1/1/1` показує `Full-duplex, 25Gb/s, media type is SFP-25GBase-SR` та `Fec is cl108`; `show interfaces HundredGigE1/0/49 transceiver detail` виводить усі 4 оптичні лінії (`Lane 0..3`) у межах нормальних порогів Tx/Rx dBm та струму зміщення лазера (Laser Bias).',
      comparisonTable: {
        title: 'Матриця вибору корпоративних трансиверів, кабелів та FEC',
        headers: ['Середовище / Стандарт', 'Конектор і волокно', 'Макс. дальність', 'Режим FEC', 'Підтримка Breakout?'],
        rows: [
          ['`10GBASE-SR` / `LR`', 'Дуплексний LC (`MMF OM4` / `SMF OS2`)', '400 м (`SR`) / 10 км (`LR`)', 'Немає (64b/66b)', 'Ні'],
          ['`25GBASE-SR` / `LR`', 'Дуплексний LC (`MMF OM4` / `SMF OS2`)', '100 м (`SR`) / 10 км (`LR`)', 'RS-FEC `cl108` (або `cl74` DAC)', 'Ні'],
          ['`100GBASE-SR4`', 'MPO-12 Type-B (`MMF OM4`)', '100 м (`OM4`)', 'RS-FEC `cl91`', 'Так (`4x 25G-SR`)'],
          ['`100GBASE-LR4`', 'Дуплексний LC (`SMF OS2`, 4x LAN-WDM)', '10 км', 'RS-FEC `cl91` (опційно/вендор)', 'Ні (WDM поверх 1 пари LC)'],
          ['Пасивний Twinax `DAC` / `AOC`', 'Фіксовані `SFP28` / `QSFP28`', '`0.5–5 м` DAC / `1–30 м` AOC', '`cl74` / `cl108` / `cl91`', 'Існують кабелі `QSFP-4X25G`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Оптичне з’єднання 25GBASE-SR між Catalyst 9500 і серверним NIC показує чисте світло DOM Rx (-3.1 dBm) з обох боків, проте стабільно лишається в down/down',
          causes: [
            'Cisco IOS-XE типово застосувала `fec cl108` (Clause 108 RS-FEC) для 25GBASE-SR, тоді як драйвер стороннього NIC типово виставив `fec off` або `cl74` (FC-FEC) — блокуючи вирівнювання ліній PCS попри сильне оптичне світло.',
            'Розбіжність швидкості, якщо порт комутатора використовує дводіапазонну оптику 10G/25G (`SFP-10/25G-CSR-S`) і примусово закріплений на `speed 10000`.'
          ],
          resolution: [
            'Виконайте `show interfaces TwentyFiveGigE1/1/1` (`Fec is ...`) в IOS-XE та `ethtool --show-fec ethX` на Linux NIC для порівняння активних режимів FEC.',
            'Явно узгодьте обидва кінці (`fec cl108` на Catalyst 9500 та `ethtool --set-fec ethX encoding rs` на NIC) і підтвердьте перехід лінка в `up/up`.'
          ]
        },
        {
          symptom:
            'Кабель розгалуження 4x25G із порту QSFP-100G-SR4 не піднімає жодного підінтерфейсу 25G, а порт QSFP28 100G-LR4 взагалі відхиляє конфігурацію breakout',
          causes: [
            'На порту `100G-SR4` у магістралі MPO-12 застосували прямий кабель **Type-A** замість перехресної полярності **Type-B**, спрямувавши Tx у Tx на всіх чотирьох лініях (DOM Rx читає `-40 dBm`).',
            '`100GBASE-LR4` використовує оптичне WDM-мультиплексування на 1 дуплексну одномодову пару LC і НЕ надає 4 незалежні фізичні волокна для виводу 4x25G LC.'
          ],
          resolution: [
            'Перевірте почергову потужність DOM Rx через `show interfaces Hu1/0/49 transceiver detail` (`-40 dBm` підтверджує збіг Tx-у-Tx); замініть на джгут/магістраль MPO-12 Type-B.',
            'Замініть `100GBASE-LR4` на `QSFP-100G-PSM4` (SMF MPO-12) або `QSFP-100G-SR4` (MMF MPO-12), коли потрібне справжнє оптичне розгалуження `4x25G`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому патч-корд 40G-SR4 або 100G-SR4 MPO-12 може бути фізично вставлений із чистим рівнем світла на вимірювачі, але залишати всі 4 лінії мертвими (down/notconnect), якщо технік проклав пряму магістраль MPO Type-A замість Type-B?',
          a: 'Паралельна оптика `SR4` передає по волокнах `1–4` і приймає по волокнах `9–12` у ферулі MPO-12. Прямий шнур Type-A з’єднує Волокно 1 напряму з Волокном 1 (`Tx -> Tx` та `Rx -> Rx`), тому кожен трансивер дивиться в темний приймальний фотодіод сусіда (`-40 dBm`), тоді як оптичний ватметр на контактах 1–4 показує яскраве світло! Лише шнур зі зворотною полярністю Type-B відображає `1<->12`, `2<->11`, `3<->10` і `4<->9` (`Tx -> Rx`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому QSFP28 100GBASE-SR4 чисто розгалужується на чотири порти SFP28 25GBASE-SR через джгут MPO-на-4xLC, тоді як QSFP28 100GBASE-LR4 не може?',
          a: '`100GBASE-SR4` передає чотири незалежні просторові лінії 25G по 8 окремих багатомодових волокнах усередині конектора MPO-12, завдяки чому джгут MPO-на-4xLC природно зіставляє кожну пару волокон з окремою оптикою `SFP-25G-SR`. Натомість `100GBASE-LR4` об’єднує всі чотири сигнали 25G на ОДНУ одномодову пару волокон за допомогою спеціальних довжин хвиль LAN-WDM (`1295–1310 nm`) усередині самого трансивера, що несумісно зі стандартною оптикою 1310 nm `25GBASE-LR`.',
          difficulty: 'Principal'
        },
        {
          q: 'На лінку 25G між аплінком Catalyst 9300X і серверним NIC Linux що змушує show interfaces показувати Fec is cl108 проти fec off, і як діагностувати тиху розбіжність FEC?',
          a: 'За `fec auto` Cisco IOS-XE типово активує IEEE Clause 108 RS-FEC (`cl108`) для оптики `25GBASE-SR/LR`, тоді як прошивка деяких сторонніх NIC вимикає FEC (`fec off`) або примусово ставить Clause 74 (`cl74`). Оскільки оптичне світло все одно досягає фотодіода, DOM показує здорову потужність Rx (напр., `-3 dBm`), проте синхронізація PCS зривається, і лінк залишається `down/notconnect`. Зіставлення `show interfaces <id>` (`Fec is ...`) з `ethtool --show-fec` миттєво викриває розбіжність.',
          difficulty: 'Principal'
        },
        {
          q: 'Проєктуючи з’єднання ToR-до-Spine усередині будівлі IDF/MDF, як ви обираєте між пасивним Twinax DAC, активним оптичним кабелем (AOC) та дискретною оптикою SFP28-SR/QSFP28-SR4?',
          a: 'У межах точно тієї самої стійки (`<= 3–5 м`) обирайте **пасивний Twinax DAC** заради найнижчої ціни, субватного енергоспоживання та мінімальної затримки (приймаючи товстий радіус згину й нульовий оптичний DOM). Для крос-з’єднань сусідніх стійок (`5–30 м`) із тісними кабельними лотками обирайте легкий **AOC** замість жорсткого DAC. Для структурованих горизонтальних патч-панелей, міжповерхових стояків або незалежної заміни трансиверів без перетягування всього кабелю стандартизуйте дискретну оптику **SFP28-SR / QSFP28-SR4**.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка режиму 25G RS-FEC, багатоканального DOM та передумов Breakout',
        objectives: [
          'Перевірити поведінку `fec cl108`, `fec cl74` і `fec off` та телеметрію DOM на інтерфейсах 25G/100G.',
          'Підтвердити схему контактів MPO-12 Type-B та межі підтримуваного розгалуження QSFP28.'
        ],
        steps: [
          'Виконайте `show interfaces Tw1/1/1` і `show interfaces Tw1/1/1 transceiver detail` на тестовому порту 25G для фіксації активного режиму FEC та показників оптики в dBm.',
          'Тимчасово задайте `fec off` на одному боці, залишаючи `fec cl108` на сусіді; переконайтеся, що DOM Rx лишається чистим, а протокол падає в `down/notconnect`.',
          'Відновіть однаковий `fec cl108` (або `fec auto`) та підтвердьте миттєве повернення лінка.',
          'Перевірте порт 100G `QSFP-100G-SR4` командою `show interfaces Hu1/0/49 transceiver detail`, щоб підтвердити симетрію Tx/Rx по кожній із 4 ліній (`0..3`).'
        ]
      }
    },
    {
      title: 'Standardy transceiverów: SFP/SFP+/SFP28/QSFP28, DAC/AOC, CWDM/DWDM oraz niezgodności RS-FEC',
      designBrief:
        'Dobieraj transceivery optyczne i miedziane w zakresach 1G/10G/25G/40G/100G, eliminuj czarne dziury niedziałających łączy 25G/100G z powodu niezgodności RS-FEC Clause 108/91 mimo czystego światła, projektuj polaryzację MPO-12 Type-B oraz breakout 4x25G i rozróżniaj DAC, AOC oraz CWDM/DWDM.',
      overview:
        'Przejście uplinków kampusowych z 10G (`SFP+`) na 25G (`SFP28`) i 100G (`QSFP28`) wprowadza ciche tryby awarii warstwy fizycznej mylące inżynierów przyzwyczajonych do optyki 1G/10G. Łącze może mieć idealną moc odbiorczą `-3.0 dBm`, a mimo to nigdy nie wstać, ponieważ jedna strona domyślnie używa Clause 108 Reed-Solomon Forward Error Correction (`RS-FEC`), podczas gdy druga wymusza `fec off`. Jednocześnie `40GBASE-SR4` i `100GBASE-SR4` wymagają polaryzacji MPO-12 **Type-B** zamiast Type-A, a wyłącznie równoległa optyka SR4 — nigdy dupleksowa LC `100GBASE-LR4` — rozdziela się na linie `4x25G`.',
      keyConcepts: [
        {
          term: 'Formaty transceiverów i zasięg mediów (`SFP` -> `QSFP28`)',
          detail:
            '`SFP` (1G), `SFP+` (10G: `SR` 300 m OM3/400 m OM4 @850nm; `LR` 10 km @1310nm; `ER` 40 km @1550nm; `ZR` 80 km @1550nm), `SFP28` (25G: `SR` 70 m OM3/100 m OM4; `LR` 10 km SMF), `QSFP+` (40G: `SR4` MPO MMF / `LR4` LC SMF) oraz `QSFP28` (100G: `SR4` 100 m OM4 MPO-12, `LR4` 10 km dupleksowe LC CWDM4-lambda, `DR`/`FR1` jednofalowe PAM4).'
        },
        {
          term: 'Korekcja błędów 25G / 100G Forward Error Correction (`fec cl108`, `cl91`, `cl74`, `fec off`)',
          detail:
            'Transceivery NRZ 25G/100G mają wyższy surowy współczynnik błędów bitowych przy 25 Gbps na linię i polegają na **RS-FEC**: IEEE **Clause 108** (`fec cl108`) dla 25GBASE-SR/LR/CR, **Clause 91** (`fec cl91`) dla 100GBASE-SR4/LR4 oraz niskolatencyjny FireCode FC-FEC **Clause 74** (`fec cl74`) na krótkich miedzianych kablach DAC. Obie strony MUSZĄ uzgodnić dokładny tryb FEC — jeśli Switch A używa `cl108`, a karta NIC serwera lub sąsiad wymusza `fec off`, **moc DOM Rx jest wzorowa, lecz interfejs pozostaje trwale `down/notconnect`**!'
        },
        {
          term: 'Równoległa polaryzacja MPO-12 Type-B kontra dupleksowa optyka LC `LR4`',
          detail:
            '`40GBASE-SR4` i `100GBASE-SR4` nadają po 4 włóknach (`Pins 1–4`) oraz odbierają po 4 włóknach (`Pins 9–12`) wewnątrz ferruli **MPO-12** (`Pins 5–8` nieużywane). Krosowanie koniec-do-końca wymaga odwróconej polaryzacji **Type-B (Key-Up do Key-Up)**, aby linia TX 1 trafiła na RX 12 sąsiada (`1<->12, 2<->11`). Natomiast `100GBASE-LR4` multipleksuje 4 długości fal (1295–1310 nm LAN-WDM) po jednej standardowej parze **dupleksowej LC** światłowodu jednomodowego.'
        },
        {
          term: 'Pasywny Twinax DAC kontra aktywny AOC oraz zasady breakout `4x25G`',
          detail:
            'Pasywny Twinax **DAC** (`0.5 m–5 m`) zapewnia ultraniskie opóźnienie, pobór ~0.1W i najniższy koszt wewnątrz szafy — lecz brakuje mu optycznych odczytów DOM i ma sztywny promień gięcia. **AOC** (`1 m–30 m`) trwale integruje optykę na cienkim włóknie odpornym na zginanie. Wyłącznie 4-liniowa optyka równoległa (`QSFP-100G-SR4`, `QSFP-40G-SR4` lub `QSFP-4X25G-AOC/DAC`) rozbija się przez `hw-module` / `interface breakout` na 4 niezależne linie `25G`/`10G`; `100GBASE-LR4` nie może rozdzielić się na 4 porty LC.'
        },
        {
          term: 'Multipleksacja długości fal optycznych CWDM kontra DWDM',
          detail:
            '**CWDM** rozstawia kanały co 20 nm (`1270–1610 nm`, do 18 kanałów pasywnych) przy użyciu tanich niechłodzonych laserów na krótkie odcinki metropolitalne (<40–70 km) i **nie może** być wzmacniana przez EDFA (tylko pasmo C `1550 nm`). **DWDM** upycha 40–96+ kanałów w wąskim odstępie `50/100 GHz` (`0.4–0.8 nm`) ściśle w paśmie C `1530–1565 nm`, umożliwiając wielusetkilometrowe wzmocnienie optyczne EDFA.'
        }
      ],
      architectureDetails: [
        'Deterministyczny standard interoperacyjności 25G/100G: łącząc porty 25G Catalyst 9300X/9500/9600 z serwerami, zaporami lub przełącznikami innych firm, nigdy nie zakładaj, że `fec auto` zestroi się identycznie między układami różnych producentów! Udokumentuj jawną politykę FEC interfejsów (`fec cl108` dla `SFP-25G-SR-S` / `LR-S`, `fec cl74` lub `cl108` wg macierzy NIC dla kabli DAC >2 m) i sprawdzaj `show interfaces <id>` pod kątem `Fec is cl108` kontra `Fec is off`, gdy poziomy światła są czyste, a protokół leży.',
        'Warunki wstępne i limity platformy: przed włożeniem optyki firm trzecich lub wyższej prędkości zweryfikuj macierz kompatybilności sprzętowej (`show inventory`, Catalyst 9300 NM-8X kontra NM-2Q kontra C9300X-NM-4C), obsługę DOM (`service unsupported-transceiver` wyłącznie z rygorystycznymi zastrzeżeniami testowymi/TAC, pamiętając że wkładki innych firm nie mają wsparcia Cisco TAC PHY), oraz upewnij się, że breakout QSFP28 (`hw-module breakout` / `interface breakout`) jest wspierany WYŁĄCZNIE na określonych portach Catalyst 9500/9600/9300X — i nigdy przy mieszaniu prędkości `40G/100G` w dzielonych grupach portów bez sprawdzenia reguł grup ASIC.',
        'Ostrzeżenie o ryzyku operacyjnym: łączenie prostych magistral MPO Type-A z patchcordami Type-B bez nieparzystej liczby odwróceń polaryzacji po cichu kieruje linie Tx przełącznika wprost w Tx sąsiada (`-40 dBm` Rx na wszystkich 4 liniach!). Co gorsza, wpięcie nieoznaczonego wielomodowego włókna `850 nm` `SR4` do jednomodowej wkładki `LR4` — lub wymuszenie `fec off` na granicznej 100-metrowej trasie OM3 25G-SR — generuje błędy bitowe (`Symbol-Err` / `CRC`) gubiące pakiety pod obciążeniem.',
        'Deterministyczny rollback: przygotuj zweryfikowane zapasowe wkładki kodowane Cisco (`SFP-10G-SR-S`, `SFP-25G-SR-S`, `QSFP-100G-SR4-S`) przed oknem prac. Jeśli modernizacja `25G` lub breakout `4x25G` nie uzgodni FEC lub polaryzacji w trakcie okna serwisowego, przywróć `fec auto` (lub wycofaj `no hw-module breakout ...`), osadź ponownie poprzednią zweryfikowaną optykę/DAC i sprawdź w `show interfaces <id>` wyrównanie `Fec is` + czyste liczniki.'
      ],
      cliTitles: [
        'Uzgodnienie 25G RS-FEC i konfiguracja breakout QSFP28 4x25G na Catalyst 9500 / 9300X',
        'Diagnostyka stanu operacyjnego FEC, EEPROM transceivera, DOM oraz breakoutu'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces TwentyFiveGigE1/1/1` wyświetla `Full-duplex, 25Gb/s, media type is SFP-25GBase-SR` oraz `Fec is cl108`; `show interfaces HundredGigE1/0/49 transceiver detail` pokazuje wszystkie 4 tory optyczne (`Lane 0..3`) w prawidłowych progach Tx/Rx dBm i prądu polaryzacji lasera (Laser Bias).',
      comparisonTable: {
        title: 'Macierz doboru korporacyjnych transceiverów, połączeń i FEC',
        headers: ['Medium / Standard', 'Złącze i włókno', 'Maks. zasięg', 'Tryb FEC', 'Obsługa Breakout?'],
        rows: [
          ['`10GBASE-SR` / `LR`', 'Dupleksowe LC (`MMF OM4` / `SMF OS2`)', '400 m (`SR`) / 10 km (`LR`)', 'Brak (64b/66b)', 'Nie'],
          ['`25GBASE-SR` / `LR`', 'Dupleksowe LC (`MMF OM4` / `SMF OS2`)', '100 m (`SR`) / 10 km (`LR`)', 'RS-FEC `cl108` (lub `cl74` DAC)', 'Nie'],
          ['`100GBASE-SR4`', 'MPO-12 Type-B (`MMF OM4`)', '100 m (`OM4`)', 'RS-FEC `cl91`', 'Tak (`4x 25G-SR`)'],
          ['`100GBASE-LR4`', 'Dupleksowe LC (`SMF OS2`, 4x LAN-WDM)', '10 km', 'RS-FEC `cl91` (opcjonalnie/dostawca)', 'Nie (WDM na 1 parze LC)'],
          ['Pasywny Twinax `DAC` / `AOC`', 'Zintegrowane `SFP28` / `QSFP28`', '`0.5–5 m` DAC / `1–30 m` AOC', '`cl74` / `cl108` / `cl91`', 'Istnieją warianty `QSFP-4X25G`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Światłowodowe połączenie 25GBASE-SR między Catalyst 9500 a kartą NIC serwera zgłasza czyste światło DOM Rx (-3.1 dBm) po obu stronach, ale uporczywie pozostaje w stanie down/down',
          causes: [
            'Cisco IOS-XE domyślnie włączył `fec cl108` (Clause 108 RS-FEC) dla 25GBASE-SR, podczas gdy sterownik karty NIC innej firmy domyślnie ustawił `fec off` lub `cl74` (FC-FEC) — uniemożliwiając synchronizację linii PCS mimo silnego światła optycznego.',
            'Niezgodność prędkości, jeśli port przełącznika obsługuje dwuprędkościową optykę 10G/25G (`SFP-10/25G-CSR-S`) i jest przypięty na `speed 10000`.'
          ],
          resolution: [
            'Wykonaj `show interfaces TwentyFiveGigE1/1/1` (`Fec is ...`) w IOS-XE oraz `ethtool --show-fec ethX` na karcie NIC w Linuksie, aby porównać aktywne tryby FEC.',
            'Wyrównaj jawnie oba końce (`fec cl108` na Catalyst 9500 i `ethtool --set-fec ethX encoding rs` na karcie NIC), po czym potwierdź przejście łącza do stanu `up/up`.'
          ]
        },
        {
          symptom:
            'Wiązka breakout 4x25G z portu QSFP-100G-SR4 nie podnosi żadnego podinterfejsu 25G, natomiast port QSFP28 100G-LR4 całkowicie odrzuca konfigurację breakout',
          causes: [
            'Na porcie `100G-SR4` w magistrali MPO-12 użyto prostego kabla **Type-A** zamiast skrzyżowanej polaryzacji **Type-B**, kierując Tx w Tx na wszystkich czterech torach (DOM Rx pokazuje `-40 dBm`).',
            '`100GBASE-LR4` wykorzystuje optyczną multipleksację WDM na 1 dupleksowej parze światłowodu jednomodowego LC i NIE udostępnia 4 niezależnych włókien fizycznych pod rozgałęzienie 4x25G LC.'
          ],
          resolution: [
            'Sprawdź moc Rx dla każdego toru w DOM przez `show interfaces Hu1/0/49 transceiver detail` (`-40 dBm` potwierdza niezgodność polaryzacji Tx-do-Tx); wymień na wiązkę/magistralę MPO-12 Type-B.',
            'Zastąp `100GBASE-LR4` wkładką `QSFP-100G-PSM4` (SMF MPO-12) lub `QSFP-100G-SR4` (MMF MPO-12), gdy wymagany jest prawdziwy optyczny breakout `4x25G`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego patchcord 40G-SR4 lub 100G-SR4 MPO-12 może wydawać się fizycznie osadzony z czystym światłem na mierniku, lecz zostawiać wszystkie 4 tory martwe (down/notconnect), gdy technik użyje prostej magistrali MPO Type-A zamiast Type-B?',
          a: 'Równoległa optyka `SR4` nadaje na włóknach `1–4` i odbiera na włóknach `9–12` we wtyczce MPO-12. Prosty kabel Type-A łączy Włókno 1 bezpośrednio z Włóknem 1 (`Tx -> Tx` oraz `Rx -> Rx`), więc każdy transceiver patrzy na ciemną fotodiodę odbiorczą partnera (`-40 dBm`), podczas gdy miernik mocy przyłożony do pinów 1–4 widzi jasne światło! Dopiero kabel Type-B o odwróconej polaryzacji mapuje `1<->12`, `2<->11`, `3<->10` oraz `4<->9` (`Tx -> Rx`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego transceiver 100GBASE-SR4 QSFP28 czysto rozgałęzia się do czterech portów przełącznika 25GBASE-SR SFP28 za pomocą wiązki MPO-na-4xLC, podczas gdy 100GBASE-LR4 QSFP28 nie potrafi?',
          a: '`100GBASE-SR4` przesyła cztery niezależne tory przestrzenne 25G przez 8 odrębnych włókien wielomodowych wewnątrz złącza MPO-12, dzięki czemu wiązka MPO-na-4xLC dupleks naturalnie dopasowuje każdą parę włókien do osobnej optyki `SFP-25G-SR`. Z kolei `100GBASE-LR4` łączy wszystkie cztery sygnały 25G na JEDNEJ parze włókien jednomodowych przy użyciu specjalnych fal LAN-WDM (`1295–1310 nm`) wewnątrz samego transceivera, niekompatybilnych ze standardową optyką 1310 nm `25GBASE-LR`.',
          difficulty: 'Principal'
        },
        {
          q: 'Na łączu 25G między uplinkiem Catalyst 9300X a kartą NIC serwera Linux co powoduje wyświetlanie Fec is cl108 kontra fec off w show interfaces i jak zdiagnozować cichą niezgodność FEC?',
          a: 'Przy `fec auto` system Cisco IOS-XE domyślnie włącza IEEE Clause 108 RS-FEC (`cl108`) dla optyki `25GBASE-SR/LR`, podczas gdy firmware części kart NIC innych firm wyłącza FEC (`fec off`) lub wymusza Clause 74 (`cl74`). Ponieważ światło optyczne nadal dociera do fotodiody, DOM wykazuje zdrową moc Rx (np. `-3 dBm`), lecz synchronizacja PCS nie dochodzi do skutku, więc łącze zostaje `down/notconnect`. Skorelowanie `show interfaces <id>` (`Fec is ...`) z `ethtool --show-fec` natychmiast ujawnia niezgodność.',
          difficulty: 'Principal'
        },
        {
          q: 'Projektując połączenia ToR-do-Spine wewnątrz pomieszczenia IDF/MDF, jak wybierasz między pasywnym Twinax DAC, aktywnym kablem optycznym (AOC) oraz dyskretnymi wkładkami SFP28-SR/QSFP28-SR4?',
          a: 'Wewnątrz dokładnie tej samej szafy (`<= 3–5 m`) wybierz **pasywny Twinax DAC** dla najniższego kosztu, subwatowego poboru mocy i najniższych opóźnień (akceptując gruby promień gięcia i brak DOM). Do krosowań między sąsiednimi szafami (`5–30 m`) w ciasnych korytach kablowych wybierz lekki **AOC** zamiast sztywnych kabli DAC. Do strukturalnych poziomych paneli krosowych, pionów międzypiętrowych lub niezależnej wymiany zapasowych transceiverów bez wymiany całych kabli standaryzuj dyskretną optykę **SFP28-SR / QSFP28-SR4**.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inspekcja trybu 25G RS-FEC, wielotorowego DOM i warunków wstępnych Breakout',
        objectives: [
          'Zweryfikować zachowanie `fec cl108`, `fec cl74` i `fec off` oraz telemetrię DOM na interfejsach 25G/100G.',
          'Sprawdzić mapowanie pinów MPO-12 Type-B oraz wspierane granice rozgałęzienia QSFP28.'
        ],
        steps: [
          'Uruchom `show interfaces Tw1/1/1` oraz `show interfaces Tw1/1/1 transceiver detail` na testowym porcie 25G, aby zapisać aktywny tryb FEC i odczyty optyczne w dBm.',
          'Ustaw tymczasowo `fec off` po jednej stronie, pozostawiając `fec cl108` u partnera; potwierdź, że DOM Rx pozostaje czyste, podczas gdy protokół spada do `down/notconnect`.',
          'Przywróć zgodne `fec cl108` (lub `fec auto`) i potwierdź natychmiastowe podniesienie łącza.',
          'Skontroluj port 100G `QSFP-100G-SR4` za pomocą `show interfaces Hu1/0/49 transceiver detail`, aby zweryfikować symetrię Tx/Rx wszystkich torów (`0..3`).'
        ]
      }
    }
  );

  // =========================================================================
  // 8. c9k-phy-optical-budgets-dom
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-phy-optical-budgets-dom',
    {
      title: 'Оптична математика (dBm/dB), бюджети лінків, атенюатори та локалізація збоїв DOM/OTDR',
      designBrief:
        'Розраховуйте найгірші оптичні бюджети одномодових і багатомодових лінків у dBm/dB, підбирайте вбудовані оптичні атенюатори для запобігання насиченню фотодіодів ER/ZR, діагностуйте старіння лазера через DOM Bias Current та локалізуйте обриви темного волокна за допомогою OTDR.',
      overview:
        'Кампусні кільця на темному волокні та стики metro-Ethernet передбачувано відмовляють, коли інженери вгадують дальність трансиверів лише за кілометровими ярликами. `SFP-10G-LR`, розрахований на «10 км», може впасти вже на 6 км, якщо брудні муфти патч-панелей з’їдають весь його найгірший бюджет потужності `6.2 dB` — тоді як підключення оптики `40 km ER` або `80 km ZR` через короткий 500-метровий кампусний патч без прохідного оптичного атенюатора насичує та пошкоджує приймальний фотодіод! Володіння логарифмічною математикою бюджетів `dBm`/`dB`, криміналістикою трендів Digital Optical Monitoring (`DOM`) та інтерпретацією подій OTDR запобігає аваріям ще до зварювання волокна.',
      keyConcepts: [
        {
          term: 'Логарифмічні `dBm` (абсолютна потужність) проти `dB` (відносні втрати/підсилення)',
          detail:
            '`dBm` вимірює абсолютну оптичну потужність відносно `1 mW` (`0 dBm = 1 mW`, `-10 dBm = 0.1 mW`, `-20 dBm = 0.01 mW`, `+3 dBm = 2 mW`), тоді як `dB` вимірює відносні втрати або підсилення. **Ніколи не додавайте два значення `dBm` напряму**; натомість обчислюйте `Expected Rx (dBm) = Tx Launch (dBm) - Total Path Loss (dB)` та перевіряйте, що `Expected Rx >= Rx Sensitivity (dBm)` і `<= Rx Overload (dBm)`.'
        },
        {
          term: 'Інженерна формула найгіршого оптичного бюджету лінка',
          detail:
            'Обчислюйте Total Path Loss (`dB`) = `(Відстань км × Втрати волокна dB/км)` + `(Пари конекторів × 0.5 dB)` + `(Зварні з’єднання × 0.1 dB)` + **`3.0 dB` запас на старіння/ремонт**. Стандартне затухання SMF OS2 становить **~0.35 dB/km @ 1310 nm** (`LR`) і **~0.25 dB/km @ 1550 nm** (`ER`/`ZR`), тоді як MMF OM3/OM4 втрачає **~3.5 dB/km @ 850 nm** (`SR`).'
        },
        {
          term: 'Насичення перевантаження приймача та прохідні оптичні атенюатори',
          detail:
            '`SFP-10G-ER` випромінює до `+4.0 dBm` (`Rx Overload: -1.0 dBm`), а `SFP-10G-ZR` — `0 до +4.0 dBm` (`Rx Overload: -7.0 dBm`). З’єднання оптики `ZR` напряму через 2-метровий патч-корд подає `+2 dBm` на межу `-7 dBm` (перевантаження +9 dB!), заливаючи вхід помилками `CRC` або спалюючи приймач APD, якщо фіксовані прохідні **оптичні атенюатори LC** (напр., `5 dB`, `10 dB` або `15 dB`) не знизять Rx у робочу зону `-12 до -18 dBm`.'
        },
        {
          term: 'Телеметрія DOM: потужність Rx/Tx, струм зміщення лазера (`mA`) та пороги',
          detail:
            '`show interfaces <id> transceiver detail` виводить `Temp`, `Voltage`, `Current` (Laser Bias mA), `Tx Power` і `Rx Power` у порівнянні із заводськими порогами аварії High/Low (`++`/`--`) та попередження (`+`/`-`). Зростання **Laser Bias Current** за стабільної потужності Tx сигналізує про деградацію лазерного діода перед виходом із ладу; раптове падіння Rx при стабільному віддаленому Tx однозначно вказує на забруднене/зігнуте волокно чи втрати в муфті.'
        },
        {
          term: 'Локалізація збоїв OTDR та дисципліна безпеки очей при роботі з лазером',
          detail:
            'DOM вимірює ЛИШЕ сумарні наскрізні втрати — він не підкаже, чи сидять `12 dB` втрат на брудному патч-корді за 2 метри, чи на роздавленій муфті в каналізації за 9 км. **OTDR** (`Optical Time Domain Reflectometer`) будує графік зворотного розсіяння за відстанню проти втрат (`dB`), точно виявляючи макрозгини (більші втрати на `1550 nm`, ніж на `1310 nm`!), брудні конектори (високий пік відбиття) та розриви. **Правило безпеки очей:** НІКОЛИ не дивіться в живе волокно та не оглядайте порти `ER`/`ZR`/EDFA класу 1M/3R незахищеним оптичним мікроскопом — завжди використовуйте цифровий відеозонд і чистьте конектори очищувачами One-Click!'
        }
      ],
      architectureDetails: [
        'Перевірка бюджету лінка перед замовленням оптики: завжди рахуйте найгірший запас як **Мінімальний Tx** мінус **Мінімальна чутливість Rx** (`SFP-10G-LR`: `-8.2 dBm - (-14.4 dBm) = 6.2 dB` макс. втрат; `SFP-10G-ER`: `-4.7 dBm - (-15.8 dBm) = 11.1 dB` макс. втрат) замість типових цифр із даташиту! Рахуйте кожну пару муфт патч-панелей (`0.5 dB` типовий найгірший допуск TIA-568, `0.75 dB` консервативний) плюс майбутні ремонтні зварки (`3.0 dB` запас міцності).',
        'Передумови та обмеження платформи: підтверджуйте відповідність одномодового (`OS2`, жовта оболонка, 9/125 um) та багатомодового (`OM3/OM4`, бірюзова/фіолетова оболонка, 50/125 um) волокна — підключення одномодової оптики `SMF` 1310 nm `LR` напряму до багатомодового `OM3` MMF без модо-узгоджувального патч-корду викликає диференційну модову затримку (`DMD`), сильний джиттер та втрати далі ~30–100 м. В IOS-XE опитування DOM (`transceiver type all` / `monitoring`) типово ввімкнене для оптики з кодуванням Cisco; пасивні DAC без DOM показують `N/A`.',
        'Попередження про операційний ризик: встановлення трансиверів `10GBASE-ER` або `10GBASE-ZR` на коротких кампусних прольотах темного волокна (<10–15 км) без попереднього вимірювання вхідної оптичної потужності Rx оптичним ватметром (`OPM`) загрожує засліпленням або незворотним пошкодженням чутливих лавинних фотодіодів (`APD`)! Так само згинання одномодових патч-кордів `1550 nm` сильніше за мінімальний радіус ~30 мм у забитих кабельних органайзерах стійки викликає величезне затухання, залежне від довжини хвилі.',
        'Детермінований відкат (Rollback): зберігайте знімки DOM до перемикання (`show interfaces transceiver detail` по портах) і марковані одномодові атенюатори LC `5 dB` / `10 dB` у кожному комплекті ЗІП MDF. Якщо модернізований проліт `ER`/`ZR` повідомляє `Rx Power ++ High Alarm` або сплески помилок `CRC`, негайно виконайте `shutdown` лінка до настання пошкодження, встановіть симетричні фіксовані атенюатори LC на **обидва порти Rx** (спершу перевіривши через OPM!), очистьте всі ферули та чисто відновіть трафік.'
      ],
      cliTitles: [
        'Політика моніторингу порогів оптичного DOM та Syslog-сповіщень в IOS-XE',
        'Діагностичний набір кореляції телеметрії DOM, струму лазера та CRC'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces Te1/1/1 transceiver detail` повідомляє `Temperature: 36.2 C`, `Voltage: 3.31 V`, `Current: 22.4 mA`, `Tx Power: -2.1 dBm` та `Rx Power: -13.4 dBm` (усі параметри чисті без аварій `++` / `--` після встановлення `10 dB` Rx-атенюатора на короткому прольоті `ER`), а лічильники `CRC` лишаються `0`.',
      comparisonTable: {
        title: 'Матриця оптичних специфікацій і бюджетів Cisco 10GBASE',
        headers: ['PID оптики', 'Довжина хвилі й волокно', 'Діапазон Tx (dBm)', 'Чутливість / Перевантаження Rx (dBm)', 'Найгірший бюджет потужності'],
        rows: [
          ['`SFP-10G-SR-S`', '850 nm MMF (`OM3/OM4`)', '`-7.3` до `-1.0`', '`-9.9` / `-1.0`', '`2.6 dB` (`300 м OM3 / 400 м OM4`)'],
          ['`SFP-10G-LR-S`', '1310 nm SMF (`OS2`)', '`-8.2` до `+0.5`', '`-14.4` / `+0.5`', '`6.2 dB` (номінально `10 км`)'],
          ['`SFP-10G-ER-S`', '1550 nm SMF (`OS2`)', '`-4.7` до `+4.0`', '`-15.8` / `-1.0`', '`11.1 dB` (номінально `40 км`; атенюатор <15 км)'],
          ['`SFP-10G-ZR-S`', '1550 nm SMF (`OS2`)', '`0.0` до `+4.0`', '`-24.0` / `-7.0`', '`24.0 dB` (номінально `80 км`; ОБОВ’ЯЗКОВИЙ атенюатор на коротких!)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Лінк 10GBASE-ER на темному волокні через 3-кілометровий кампусний проліт демонструє масові вхідні помилки CRC і сигнал Rx High Alarm (+2.4 dBm) у телеметрії DOM',
          causes: [
            'Віддалений передавач `SFP-10G-ER` випромінює `+3.6 dBm` крізь лише `1.2 dB` втрат траси (`3 км * 0.25 dB/км + 0.45 dB`), подаючи `+2.4 dBm` при межі перевантаження приймача `-1.0 dBm`.',
            'Насичення фотодіода обрізає оптичні імпульси й викликає масові вхідні помилки FCS/CRC.'
          ],
          resolution: [
            'Негайно вимкніть (`shutdown`) лінк для захисту приймального фотодіода, а потім виміряйте фактичне вхідне світло оптичним ватметром.',
            'Встановіть фіксований одномодовий атенюатор LC `10 dB` безпосередньо на порт **Rx** кожної оптики (`+2.4 - 10 = -7.6 dBm`, безпечно в межах `-15.8` до `-1.0 dBm`), увімкніть порт і переконайтеся, що помилки `CRC` впали до нуля.'
          ]
        },
        {
          symptom:
            'Одномодова магістраль 10GBASE-LR завдовжки 15 км за ніч просіла з -6.8 dBm до -19.5 dBm потужності Rx, тоді як локальна потужність Tx і струм зміщення лазера абсолютно нормальні',
          causes: [
            'Потрапляння води в зварну муфту, випадковий макрозгин патч-корду в забитому лотку або забруднений конектор патч-панелі додали `~12.7 dB` зовнішніх втрат на трасі.',
            'Зауважте, що `10GBASE-LR` має бюджет лише `6.2 dB` (`-8.2` до `-14.4 dBm`); на 15 км (`~5.25 dB` втрат самого волокна) будь-яке незначне погіршення опускає Rx нижче чутливості `-14.4 dBm`.'
          ],
          resolution: [
            'Перевірте `Tx Power` у DOM віддаленого комутатора (`show interfaces transceiver detail`), щоб виключити відмову віддаленого лазера, потім очистьте всі доступні конектори LC у MDF/IDF та огляньте радіуси згину патч-кордів.',
            'Направте волоконних техніків із дводіапазонним (`1310/1550 nm`) **OTDR** для точного визначення кілометрової позначки макрозгину/втрат на зварці та перейдіть на оптику `10GBASE-ER` (бюджет `11.1 dB`) для належного запасу на старіння на 15 км.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Проведіть точний розрахунок оптичного бюджету для 22-кілометрового одномодового прольоту OS2 1310 nm 10GBASE-LR, що містить 4 пари конекторів LC і 6 зварних з’єднань (Tx Min = -8.2 dBm, Rx Sensitivity = -14.4 dBm). Чи пройде проліт із запасом 3 dB на старіння?',
          a: 'Рахуємо сумарні втрати траси: `(22 км × 0.35 dB/км) = 7.7 dB` втрат волокна + `(4 пари × 0.5 dB) = 2.0 dB` втрат конекторів + `(6 зварок × 0.1 dB) = 0.6 dB` втрат зварки + `3.0 dB` запас на старіння = **`13.3 dB` сумарний необхідний бюджет**. Водночас `SFP-10G-LR` надає лише `(-8.2 dBm) - (-14.4 dBm) = 6.2 dB` найгіршого бюджету! Проліт провалюється з дефіцитом `7.1 dB` і вимагає `10GBASE-ER` (`1550 nm`: `22 × 0.25 = 5.5 dB` + `2.6 dB` + `3.0 dB` = `11.1 dB`, що точно відповідає бюджету ER `11.1 dB`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому з’єднання двох трансиверів 10GBASE-ZR (Tx 0 до +4 dBm, Rx Overload -7 dBm) через 2-метровий патч-кабель усередині MDF спричиняє масові помилки CRC або вихід трансивера з ладу, і який саме прохідний компонент це виправляє?',
          a: 'Через 2-метровий патч-корд (~0.5 dB втрат на конекторах) передавач `ZR` із виходом `+2 dBm` подає `+1.5 dBm` у чутливий фотодіод APD, розрахований максимум на `-7 dBm` на вході — перевантажуючи його на `+8.5 dB`. Це оптичне перевантаження насичує підсилювач, спотворюючи фронти імпульсів (злива `CRC`) і створюючи ризик незворотного пошкодження приймача. Вставте фіксований **прохідний одномодовий оптичний атенюатор LC** (напр., `10 dB` або `15 dB` на кожне плече Rx), щоб безпечно опустити потужність Rx до `-13.5 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'У виводі show interfaces transceiver detail на Catalyst 9500 потужність Rx досі становить -5.2 dBm (у межах норми), проте Laser Bias Current піднявся до порогу High Warning (+W). Що це пророкує?',
          a: 'Схема автоматичного керування потужністю (APC) трансивера підвищує електричний струм накачування (`Laser Bias mA`), щоб змусити старіючий або термічно зношений лазерний діод утримувати номінальний оптичний вихід Tx (`dBm`). Поява High Warning на Laser Bias, поки оптичні Tx/Rx усе ще здаються зеленими, пророкує неминучу катастрофічну відмову лазера за кілька днів або тижнів — проактивно заплануйте заміну оптики до виникнення позапланової аварії.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому оптика 1550 nm (ER/ZR) має нижче затухання у волокні на кілометр (~0.25 dB/km), ніж 1310 nm (LR, ~0.35 dB/km), але значно чутливіша до тугих макрозгинів патч-кордів у забитих кабельних лотках?',
          a: 'Релеївське розсіяння різко падає на довших хвилях (`1550 nm` проти `1310 nm`), забезпечуючи менше кілометрове затухання в прямому одномодовому склі. Однак довший `1550 nm` діаметр модового поля трохи глибше проникає в оболонку волокна, тому перевищення мінімального радіуса згину (`~30 mm`) дозволяє світлу стрімко виходити з серцевини — тож рефлектограма OTDR фіксує значно вищі втрати на згині на `1550 nm`, ніж на `1310 nm`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Аудит оптичного бюджету, інспекція зміщення DOM і розрахунок атенюаторів',
        objectives: [
          'Обчислити повні бюджети втрат траси в dB/dBm для кампусних лінків 10GBASE-LR проти 10GBASE-ER.',
          'Зіставити потужність DOM Tx/Rx і струм зміщення лазера (Laser Bias Current) із лічильниками CRC.'
        ],
        steps: [
          'Проінвентаризуйте реальне або змодельоване 12-кілометрове кільце SMF (3 патч-панелі = 6 пар конекторів, 4 зварки) та обчисліть найгірші втрати на 1310 nm проти 1550 nm з урахуванням запасу 3.0 dB на старіння.',
          'Визначте, чому `SFP-10G-LR` не проходить перевірку бюджету, та підберіть пару `SFP-10G-ER` разом із потрібним Rx-атенюатором для стендового тестування на короткому шляху (`< 2 км`).',
          'Перевірте `show interfaces transceiver detail` на активних оптичних аплінках і позначте кожен трансивер, що перевищує `70%` наближення до High Bias Warning або Low Rx Warning.',
          'Перевірте протокол очищення One-Click та суворо дотримуйтесь правила ніколи не заглядати в активні порти SMF без оптичної фільтрації.'
        ]
      }
    },
    {
      title: 'Matematyka mocy optycznej (dBm/dB), budżety łączy, tłumiki i lokalizacja usterek DOM/OTDR',
      designBrief:
        'Obliczaj najgorsze budżety łączy światłowodowych jednomodowych i wielomodowych w dBm/dB, dobieraj tłumiki optyczne w linii zapobiegające przesterowaniu fotodiod ER/ZR, diagnozuj starzenie lasera poprzez DOM Bias Current oraz lokalizuj uszkodzenia ciemnego włókna za pomocą OTDR.',
      overview:
        'Pierścienie kampusowe na ciemnym włóknie oraz styki metro-Ethernet zawodzą przewidywalnie wtedy, gdy inżynierowie oceniają zasięg transceivera wyłącznie po etykiecie kilometrowej. `SFP-10G-LR` oznaczony jako „10 km” potrafi spaść na 6 km, jeśli brudne złącza na panelach krosowych pochłoną cały jego najgorszy budżet mocy `6.2 dB` — natomiast podłączenie optyki `40 km ER` lub `80 km ZR` przez krótki 500-metrowy odcinek kampusowy bez tłumika optycznego przesterowuje i uszkadza fotodiodę odbiorczą! Opanowanie logarytmicznej matematyki `dBm`/`dB`, analizy trendów Digital Optical Monitoring (`DOM`) oraz interpretacji zdarzeń OTDR zapobiega awariom jeszcze przed spawaniem włókien.',
      keyConcepts: [
        {
          term: 'Logarytmiczne `dBm` (moc bezwzględna) kontra `dB` (względna strata/zysk)',
          detail:
            '`dBm` wyraża bezwzględną moc optyczną odniesioną do `1 mW` (`0 dBm = 1 mW`, `-10 dBm = 0.1 mW`, `-20 dBm = 0.01 mW`, `+3 dBm = 2 mW`), podczas gdy `dB` wyraża względną stratę lub wzmocnienie. **Nigdy nie dodawaj bezpośrednio dwóch wartości `dBm`**; zamiast tego licz `Expected Rx (dBm) = Tx Launch (dBm) - Total Path Loss (dB)` i sprawdzaj, czy `Expected Rx >= Rx Sensitivity (dBm)` oraz `<= Rx Overload (dBm)`.'
        },
        {
          term: 'Inżynierski wzór najgorszego budżetu łącza optycznego',
          detail:
            'Oblicz Total Path Loss (`dB`) = `(Dystans km × Tłumienność włókna dB/km)` + `(Pary złączy × 0.5 dB)` + `(Spawy termiczne × 0.1 dB)` + **`3.0 dB` margines starzenia/napraw**. Standardowe tłumienie OS2 SMF wynosi **~0.35 dB/km @ 1310 nm** (`LR`) oraz **~0.25 dB/km @ 1550 nm** (`ER`/`ZR`), podczas gdy OM3/OM4 MMF traci **~3.5 dB/km @ 850 nm** (`SR`).'
        },
        {
          term: 'Przesterowanie odbiornika i tłumiki optyczne w linii',
          detail:
            '`SFP-10G-ER` nadaje z mocą do `+4.0 dBm` (`Rx Overload: -1.0 dBm`), a `SFP-10G-ZR` z `0 do +4.0 dBm` (`Rx Overload: -7.0 dBm`). Zestawienie wkładek `ZR` bezpośrednio na 2-metrowym patchcordzie wprowadza `+2 dBm` w granicę `-7 dBm` (przeciążenie +9 dB!), zalewając wejście błędami `CRC` lub wypalając odbiornik APD, jeśli stałe **tłumiki optyczne LC** w linii (np. `5 dB`, `10 dB` lub `15 dB`) nie obniżą mocy Rx w bezpieczne okno `-12 do -18 dBm`.'
        },
        {
          term: 'Telemetria DOM: moc Rx/Tx, prąd polaryzacji lasera (`mA`) i progi',
          detail:
            '`show interfaces <id> transceiver detail` pokazuje `Temp`, `Voltage`, `Current` (Laser Bias mA), `Tx Power` oraz `Rx Power` zestawione z fabrycznymi progami alarmów High/Low (`++`/`--`) i ostrzeżeń (`+`/`-`). Rosnący **Laser Bias Current** przy stabilnej mocy Tx zwiastuje degradację diody laserowej zbliżającej się do końca żywotności; nagły spadek Rx przy stabilnym zdalnym Tx wskazuje wyłącznie brudne/zgięte włókno lub straty na złączu.'
        },
        {
          term: 'Lokalizacja usterek OTDR i dyscyplina bezpieczeństwa wzroku dla laserów',
          detail:
            'DOM mierzy WYŁĄCZNIE sumaryczną stratę koniec-do-końca — nie wskaże, czy `12 dB` straty leży na brudnym patchcordzie 2 metry dalej, czy na zgniecionym spawie 9 km w kanalizacji. **OTDR** (`Optical Time Domain Reflectometer`) kreśli rozproszenie wsteczne w funkcji dystansu i tłumienia (`dB`), wskazując makrozgięcia (wyższe tłumienie na `1550 nm` niż na `1310 nm`!), brudne złącza (wysoki pik odbicia) i przerwania. **Zasada ochrony wzroku:** NIGDY nie patrz w aktywny światłowód ani nie badaj portów `ER`/`ZR`/EDFA klasy 1M/3R nieosłoniętym mikroskopem optycznym — zawsze używaj cyfrowej sondy wideo oraz czyść złącza czyścikami One-Click!'
        }
      ],
      architectureDetails: [
        'Weryfikacja budżetu przed zamówieniem optyki: zawsze licz najgorszy margines jako **Minimalny Tx** minus **Minimalna czułość Rx** (`SFP-10G-LR`: `-8.2 dBm - (-14.4 dBm) = 6.2 dB` maks. straty; `SFP-10G-ER`: `-4.7 dBm - (-15.8 dBm) = 11.1 dB` maks. straty) zamiast typowych wartości katalogowych! Policz każdą parę gniazd na panelach krosowych (`0.5 dB` typowa najgorsza norma TIA-568, `0.75 dB` konserwatywnie) plus przyszłe spawy naprawcze (`3.0 dB` margines bezpieczeństwa).',
        'Warunki wstępne i limity platformy: potwierdź zgodność włókna jednomodowego (`OS2`, żółta powłoka, 9/125 um) z wielomodowym (`OM3/OM4`, turkusowa/fioletowa powłoka, 50/125 um) — wpięcie optyki `SMF` 1310 nm `LR` bezpośrednio w wielomodowy tor `OM3` MMF bez patchcordu dopasowującego mody (mode-conditioning) wywołuje różnicowe opóźnienie modowe (`DMD`), silny jitter i zrywanie po ~30–100 m. W IOS-XE odpytywanie DOM (`transceiver type all` / `monitoring`) jest domyślnie aktywne na wkładkach kodowanych Cisco; pasywne kable DAC bez DOM raportują `N/A`.',
        'Ostrzeżenie o ryzyku operacyjnym: instalacja transceiverów `10GBASE-ER` lub `10GBASE-ZR` na krótkich kampusowych odcinkach ciemnego włókna (<10–15 km) bez uprzedniego pomiaru mocy Rx miernikiem mocy optycznej (`OPM`) grozi oślepieniem lub trwałym uszkodzeniem czułych fotodiod lawinowych (`APD`)! Podobnie zginanie jednomodowych patchcordów `1550 nm` poniżej minimalnego promienia ~30 mm w przepełnionych organizerach szaf powoduje ogromne tłumienie zależne od długości fali.',
        'Deterministyczny rollback: zachowaj bazowe zrzuty DOM przed przełączeniem (`show interfaces transceiver detail` dla portów) i opisane tłumiki jednomodowe LC `5 dB` / `10 dB` w każdym zestawie zapasowym MDF. Jeśli zmodernizowane łącze `ER`/`ZR` zgłasza `Rx Power ++ High Alarm` lub serie błędów `CRC`, natychmiast wykonaj `shutdown` łącza zanim dojdzie do uszkodzenia, zainstaluj symetryczne stałe tłumiki LC na **obu portach Rx** (najpierw zmierz miernikiem OPM!), wyczyść wszystkie ferrule i czysto przywróć ruch.'
      ],
      cliTitles: [
        'Polityka monitorowania progów optycznego DOM i alertów Syslog w IOS-XE',
        'Zestaw diagnostyczny korelacji telemetrii DOM, prądu lasera i błędów CRC'
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces Te1/1/1 transceiver detail` raportuje `Temperature: 36.2 C`, `Voltage: 3.31 V`, `Current: 22.4 mA`, `Tx Power: -2.1 dBm` oraz `Rx Power: -13.4 dBm` (wszystkie wartości wolne od alarmów `++` / `--` po wpięciu tłumika Rx `10 dB` na krótkim łączu `ER`), podczas gdy liczniki `CRC` pozostają na `0`.',
      comparisonTable: {
        title: 'Macierz specyfikacji optycznych i budżetów Cisco 10GBASE',
        headers: ['PID optyki', 'Długość fali i włókno', 'Zakres Tx (dBm)', 'Czułość / Przesterowanie Rx (dBm)', 'Najgorszy budżet mocy'],
        rows: [
          ['`SFP-10G-SR-S`', '850 nm MMF (`OM3/OM4`)', '`-7.3` do `-1.0`', '`-9.9` / `-1.0`', '`2.6 dB` (`300 m OM3 / 400 m OM4`)'],
          ['`SFP-10G-LR-S`', '1310 nm SMF (`OS2`)', '`-8.2` do `+0.5`', '`-14.4` / `+0.5`', '`6.2 dB` (znamionowo `10 km`)'],
          ['`SFP-10G-ER-S`', '1550 nm SMF (`OS2`)', '`-4.7` do `+4.0`', '`-15.8` / `-1.0`', '`11.1 dB` (znamionowo `40 km`; tłumik <15 km)'],
          ['`SFP-10G-ZR-S`', '1550 nm SMF (`OS2`)', '`0.0` do `+4.0`', '`-24.0` / `-7.0`', '`24.0 dB` (znamionowo `80 km`; WYMAGA tłumika krótko!)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Łącze 10GBASE-ER na ciemnym włóknie przez 3-kilometrowy odcinek kampusowy wykazuje masowe wejściowe błędy CRC i alarm Rx High Alarm (+2.4 dBm) w telemetrii DOM',
          causes: [
            'Zdalny nadajnik `SFP-10G-ER` emituje `+3.6 dBm` przy zaledwie `1.2 dB` straty trasy (`3 km * 0.25 dB/km + 0.45 dB`), dostarczając `+2.4 dBm` wobec limitu przesterowania odbiornika `-1.0 dBm`.',
            'Nasycenie fotodiody obcina impulsy optyczne i wyzwala lawinę wejściowych błędów FCS/CRC.'
          ],
          resolution: [
            'Natychmiast wyłącz (`shutdown`) łącze w celu ochrony fotodiody odbiorczej, a następnie zmierz rzeczywiste światło przychodzące miernikiem mocy optycznej.',
            'Zainstaluj stały tłumik jednomodowy LC `10 dB` bezpośrednio na porcie **Rx** każdej wkładki (`+2.4 - 10 = -7.6 dBm`, bezpiecznie między `-15.8` a `-1.0 dBm`), włącz łącze ponownie i potwierdź spadek błędów `CRC` do zera.'
          ]
        },
        {
          symptom:
            'Jednomodowy trunk 10GBASE-LR o długości 15 km spadł przez noc z -6.8 dBm do -19.5 dBm mocy Rx, podczas gdy lokalna moc Tx i prąd polaryzacji lasera pozostają całkowicie w normie',
          causes: [
            'Wniknięcie wody do mufy spawanej, przypadkowe makrozgięcie patchcordu w zatłoczonym korytku albo zabrudzone złącze na przełącznicy wprowadziły `~12.7 dB` dodatkowej straty zewnętrznej.',
            'Pamiętaj, że `10GBASE-LR` dysponuje budżetem zaledwie `6.2 dB` (`-8.2` do `-14.4 dBm`); na 15 km (`~5.25 dB` samej straty włókna) jakiekolwiek drobne pogorszenie spycha Rx poniżej czułości `-14.4 dBm`.'
          ],
          resolution: [
            'Sprawdź `Tx Power` w DOM zdalnego przełącznika (`show interfaces transceiver detail`), aby wykluczyć awarię zdalnego lasera, następnie wyczyść wszystkie dostępne złącza LC w MDF/IDF i sprawdź promienie gięcia patchcordów.',
            'Wyślij techników światłowodowych z dwufalowym (`1310/1550 nm`) **OTDR**, aby wskazać dokładny kilometr makrozgięcia/straty spawu, oraz wymień optykę na `10GBASE-ER` (budżet `11.1 dB`) dla właściwego zapasu starzeniowego na 15 km.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przeprowadź dokładne obliczenia budżetu optycznego dla 22-kilometrowego odcinka jednomodowego OS2 1310 nm 10GBASE-LR zawierającego 4 pary złączy LC i 6 spawów termicznych (Tx Min = -8.2 dBm, Rx Sensitivity = -14.4 dBm). Czy ten odcinek przejdzie z marginesem starzenia 3 dB?',
          a: 'Obliczamy całkowitą stratę ścieżki: `(22 km × 0.35 dB/km) = 7.7 dB` straty włókna + `(4 pary × 0.5 dB) = 2.0 dB` straty złączy + `(6 spawów × 0.1 dB) = 0.6 dB` straty spawów + `3.0 dB` margines starzeniowy = **`13.3 dB` całkowitego wymaganego budżetu**. Tymczasem `SFP-10G-LR` oferuje jedynie `(-8.2 dBm) - (-14.4 dBm) = 6.2 dB` najgorszego budżetu! Odcinek nie przechodzi z deficytem `7.1 dB` i wymaga `10GBASE-ER` (`1550 nm`: `22 × 0.25 = 5.5 dB` + `2.6 dB` + `3.0 dB` = `11.1 dB`, co dokładnie mieści się w budżecie ER `11.1 dB`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego spięcie dwóch transceiverów 10GBASE-ZR (Tx 0 do +4 dBm, Rx Overload -7 dBm) przez 2-metrowy patchcord w szafie MDF powoduje lawinę błędów CRC lub uszkodzenie wkładki i jaki dokładnie element pasywny temu zapobiega?',
          a: 'Na 2-metrowym patchcordzie (~0.5 dB straty złączy) nadajnik `ZR` emitujący `+2 dBm` dostarcza `+1.5 dBm` do czułej fotodiody APD obliczonej maksymalnie na `-7 dBm` na wejściu — przesterowując ją o `+8.5 dB`. To przeciążenie optyczne nasyca wzmacniacz, zniekształca zbocza sygnału (lawina `CRC`) i grozi trwałym uszkodzeniem odbiornika. Wstaw stały **jednomodowy tłumik optyczny LC w linii** (np. `10 dB` lub `15 dB` po stronie Rx każdego toru), aby bezpiecznie zbić moc Rx do `-13.5 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'Na wydruku show interfaces transceiver detail w Catalyst 9500 moc Rx wciąż wynosi -5.2 dBm (w normie), lecz Laser Bias Current wspiął się do progu High Warning (+W). Co to zapowiada?',
          a: 'Układ automatycznej kontroli mocy (APC) transceivera zwiększa prąd sterujący (`Laser Bias mA`), aby zmusić starzejącą się lub przegrzaną diodę laserową do utrzymania znamionowej mocy wyjściowej Tx (`dBm`). Osiągnięcie High Warning na Laser Bias przy wciąż zielonych odczytach Tx/Rx zapowiada nieuchronną katastrofalną śmierć lasera w ciągu dni lub tygodni — proaktywnie zaplanuj wymianę optyki przed nieplanowaną awarią.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego optyka 1550 nm (ER/ZR) wykazuje niższe tłumienie włókna na kilometr (~0.25 dB/km) niż 1310 nm (LR, ~0.35 dB/km), a mimo to jest znacznie wrażliwsza na ciasne makrozgięcia patchcordów w zatłoczonych korytach kablowych?',
          a: 'Rozpraszanie Rayleigha gwałtownie spada dla dłuższych fal (`1550 nm` względem `1310 nm`), dając niższe tłumienie kilometrowe w prostym szkle jednomodowym. Jednak większa średnica pola modowego fali `1550 nm` wnika nieco głębiej w płaszcz światłowodu, więc przekroczenie minimalnego promienia gięcia (`~30 mm`) pozwala światłu szybko uciekać z rdzenia — przez co wykres OTDR wykazuje drastycznie większe straty na zgięciu przy `1550 nm` niż przy `1310 nm`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt budżetu optycznego, inspekcja prądu polaryzacji DOM i dobór tłumików',
        objectives: [
          'Obliczyć kompletne budżety strat trasy w dB/dBm dla łączy kampusowych 10GBASE-LR kontra 10GBASE-ER.',
          'Skorelować moc DOM Tx/Rx i prąd polaryzacji lasera (Laser Bias Current) z licznikami CRC.'
        ],
        steps: [
          'Zinwentaryzuj rzeczywisty lub zamodelowany 12-kilometrowy pierścień SMF (3 panele krosowe = 6 par złączy, 4 spawy) i oblicz najgorsze tłumienie dla 1310 nm kontra 1550 nm wraz z marginesem starzeniowym 3.0 dB.',
          'Uzasadnij, dlaczego `SFP-10G-LR` nie przechodzi walidacji budżetu, oraz dobierz parę `SFP-10G-ER` wraz z wymaganym tłumikiem Rx dla testu stołowego na krótkim torze (`< 2 km`).',
          'Sprawdź `show interfaces transceiver detail` na aktywnych uplinkach światłowodowych i oznacz każdą wkładkę przekraczającą `70%` dystansu w stronę High Bias Warning lub Low Rx Warning.',
          'Zweryfikuj procedurę czyszczenia One-Click i nigdy nie zaglądaj bezpośrednio w aktywne porty SMF bez odpowiedniego filtrowania optycznego.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. c9k-poe-standards-lldp-ap
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-poe-standards-lldp-ap',
    {
      title: 'IEEE 802.3af/at/bt (PoE/PoE+/UPOE/UPOE+), узгодження LLDP-MED та Perpetual/Fast PoE',
      designBrief:
        'Запобігайте переходу точок доступу Wi-Fi 6E/7 у режим зниженого живлення через відсутність TLV LLDP-MED/CDP PoE, усувайте спрацювання ліміту пускового струму Imax через 2x-mode, точно розраховуйте класи 802.3bt 60W/90W і зберігайте живлення камер/AP під час перезавантажень IOS-XE xFSU через Perpetual & Fast PoE.',
      overview:
        'Сучасні точки доступу Wi-Fi 6E/7, моторизовані камери PTZ і будівничі світильники IoT регулярно виходять за межу `30W` 802.3at PoE+ у діапазони `60W` (802.3bt Type 3 / Cisco UPOE) та `90W` (802.3bt Type 4 / Cisco UPOE+). Оскільки фізична резисторна класифікація L1 на пристроях до стандарту bt або під час багатоетапного рукостискання часто зупиняється на 15.4W/30W, **узгодження канального рівня LLDP-MED (`Power-via-MDI TLV`)** або **CDP** стає обов’язковим для розблокування всіх радіомодулів AP. Водночас вимкнення `lldp run`, піки пускового струму `Imax` або забуття Perpetual/Fast PoE вимикають цілі поверхи під час теплих оновлень IOS-XE.',
      keyConcepts: [
        {
          term: 'IEEE 802.3af / 802.3at / Cisco UPOE / IEEE 802.3bt Type 3 та Type 4',
          detail:
            '`802.3af` (Type 1, Class 0–3): **15.4W PSE** / 12.95W PD (2 пари). `802.3at` (Type 2 PoE+, Class 4): **30.0W PSE** / 25.5W PD (2 пари). `Cisco UPOE` (до-bt) та `802.3bt Type 3` (Class 5–6): **60.0W PSE** / 51.0W PD (4 пари). `802.3bt Type 4` (`Cisco UPOE+`, Class 7–8): **90.0W PSE** / **71.3W PD** по всіх 4 мідних парах.'
        },
        {
          term: 'Апаратна класифікація проти узгодження потужності за TLV LLDP-MED / CDP',
          detail:
            'Під час підняття лінка комутатор вимірює сигнатуру PD `24.9 kOhm` і виконує 1-подійну (802.3af), 2-подійну (802.3at) або багатоподійну (802.3bt) апаратну класифікацію. Потужні AP Cisco (напр., C9136/C9166) часто стартують спочатку на 15.4W/30W і надсилають **LLDP `Power-via-MDI` TLV** (або CDP), щоб динамічно запросити 45W–60W. Якщо `lldp run` вимкнено або `power inline` блокує TLV, AP працює в **деградованому режимі** (вимикає радіо 6 GHz або знижує 4x4 MIMO до 2x2)!'
        },
        {
          term: 'Пом’якшення пускових струмів (`power inline port 2x-mode`)',
          detail:
            'Деякі сторонні камери, моторизовані сенсори та LED-контролери PoE мають високі ємнісні піки пускового струму при старті, що перевищують стандартний апаратний ліміт `Imax` навіть за сталого споживання `<20W`, спричиняючи `%ILPOWER-3-CONTROLLER_PORT_ERR: Power Controller reports power Imax error detected`. Команда `power inline port 2x-mode` подвоює допустимий поріг стартового кидка струму на порту (вимагає `shutdown` / `no shutdown` для переініціалізації контролера PoE).'
        },
        {
          term: 'Вплив на бюджет: `power inline auto` проти `power inline static max <mW>`',
          detail:
            '`power inline auto` (типово) резервує з пулу комутатора лише узгоджений клас потужності (напр., 15.4W або запитані через LLDP 42.5W). Команда `power inline static max 60000` жорстко блокує 60W із пулу PoE назавжди — навіть якщо порт порожній або живить 8-ватний IP-телефон — без потреби зменшуючи корисну ємність шафи вдвічі.'
        },
        {
          term: 'Perpetual PoE (`perpetual-poe-ha`) та Fast PoE (`fast-poe`)',
          detail:
            '**Perpetual PoE** тримає апаратні шини контролера PoE безперервно під напругою під час планових **теплих перезавантажень IOS-XE та оновлень xFSU**, тож точки доступу Wi-Fi, зчитувачі карток та IP-камери не перезавантажуються під час обслуговування ПЗ комутатора. **Fast PoE** зберігає зобов’язання живлення портів у NVRAM, тому після **незапланованого знеструмлення AC** комутатор повертає вихід PoE за **15–20 секунд** після подачі живлення — задовго до завершення завантаження IOS-XE.'
        }
      ],
      architectureDetails: [
        'Обов’язкове керування LLDP/CDP для шаф Wi-Fi 6E/7: ніколи не вилучайте `lldp run` із кампусних комутаторів доступу, що живлять багатодіапазонні AP Wi-Fi 6E/7 — навіть якщо активний CDP — оскільки точки доступу Cisco та інших вендорів покладаються на IEEE 802.3at/bt LLDP TLV (`tlv-select power-management`) для узгодження дробових ватів (напр., 42.5W замість марнування 60W) і підтвердження підтримки dual-PSE/UPOE+ перед увімкненням радіо 6 GHz та модулів USB/IoT.',
        'Передумови та обмеження платформи: Perpetual PoE (`power inline port perpetual-poe-ha`) і Fast PoE (`power inline port fast-poe`) вимагають PoE-сумісного заліза Catalyst 9300/9400 (моделі `-P`, `-U`, `-H`, `-UXM`, `-HX` — НЕ суто дата-моделі `-T`) та діють під час теплих перезавантажень/xFSU ЛИШЕ якщо сам комутатор не втрачає вхідне живлення AC/DC (для Perpetual PoE) або використовує підтримуване збереження в NVRAM (для Fast PoE). Зауважте, що оновлення мікрокоду контролера PoE в IOS-XE (рідко при великих стрибках версій) усе одно може вимагати разового скидання контролера PoE.',
        'Попередження про операційний ризик: бездумне ввімкнення `power inline port 2x-mode` на нестандартних сплітерах чи пошкодженій горизонтальній проводці маскує межі захисту від короткого замикання — застосовуйте `2x-mode` суворо до перевірених PD, що видають помилки пускового струму `Imax`, після підтвердження чистого здоров’я пар через TDR! Так само примусове `power inline four-pair forced` на застарілих 2-парних пасивних інжекторах загрожує пошкодженням нестандартних пристроїв.',
        'Детермінований відкат (Rollback): збережіть `show power inline` та `show lldp neighbors detail` перед зміною політик PoE на портах (`copy running-config flash:pre-poe.cfg`). Якщо `2x-mode` або `static`-резервування викличе вичерпання пулу PoE (`%ILPOWER-5-IEEE_DISCONNECT` / відмова сусіднім портам), негайно поверніть `power inline auto`, приберіть `no power inline port 2x-mode` із наступним `shutdown` / `no shutdown` та увімкніть `lldp run` глобально.'
      ],
      cliTitles: [
        'Конфігурація UPOE+ LLDP-MED, Perpetual/Fast PoE та 2x-Mode Inrush на Catalyst 9300',
        'Перевірка розподілу PoE, LLDP Power TLV, Perpetual/Fast PoE та діагностики збоїв'
      ],
      expected:
        'Simulated evidence (offline lab model): `show power inline` показує, що `Te1/0/1` виділяє `45.0W` (`Class 6` / `802.3bt Type 3`) через узгодження LLDP `Power-via-MDI`, поки `Power Budget` лишається здоровим; `show power inline Te1/0/1 detail` підтверджує `Perpetual PoE: enabled`, `Fast PoE: enabled` та нуль помилок контролера `Imax` / `Tstart`.',
      comparisonTable: {
        title: 'Порівняння стандартів IEEE та Cisco PoE (Cat 9300 UPOE+)',
        headers: ['Стандарт', 'Макс. вихід PSE', 'Макс. потужність PD', 'Використані пари міді', 'Узгодження та типовий пристрій'],
        rows: [
          ['IEEE `802.3af` (Type 1)', '15.4 W', '12.95 W', '2 пари', '1-подійна апаратна класифікація; базові IP-телефони, СКД'],
          ['IEEE `802.3at` (Type 2 PoE+)', '30.0 W', '25.5 W', '2 пари', '2-подійна апаратна + LLDP/CDP; фіксовані камери, Wi-Fi 5 AP'],
          ['Cisco `UPOE` (до-bt)', '60.0 W', '51.0 W', '4 пари', '2-подійна + LLDP/CDP (`>30W`); Wi-Fi 6 AP, тонкі клієнти'],
          ['IEEE `802.3bt` Type 3', '60.0 W (Class 5–6)', '45.0 / 51.0 W', '4 пари', 'Багатоподійна HW + LLDP; Wi-Fi 6E AP, відеоконференц-системи'],
          ['IEEE `802.3bt` Type 4 (`UPOE+`)', '90.0 W (Class 7–8)', '71.3 W', '4 пари', 'Багатоподійна HW + LLDP; Wi-Fi 7 AP, обігрів PTZ, LED-панелі']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Точки доступу Cisco Catalyst 9136/9166 чисто перезавантажуються після обслуговування комутатора, але повідомляють у WLC про Low Power Degraded Mode, тоді як show power inline показує 15.4W IEEEPD',
          causes: [
            '`lldp run` або інтерфейсні `lldp transmit/receive` були вимкнені на комутаторі (або водночас вимкнено `cdp`), що заблокувало запит AP через LLDP `Power-via-MDI` на `45W–60W`.',
            'PoE на інтерфейсі було статично обмежено через `power inline auto max 15400` або взаємодію зі старим шаблоном `power inline port poe-ha`.'
          ],
          resolution: [
            'Виконайте `show power inline <intf> detail` та `show lldp neighbors <intf> detail`, щоб перевірити, чи відбувається обмін TLV `Power-via-MDI`.',
            'Увімкніть `lldp run` глобально (плюс `lldp transmit` / `lldp receive` на портах AP) і приберіть низькі обмеження `max` (`power inline auto`), потім переконайтеся, що AP піднімає бюджет до `45W–60W` без перезавантаження.'
          ]
        },
        {
          symptom:
            'Сторонні вуличні PTZ-камери PoE нестабільно відмовляють при старті з %ILPOWER-3-CONTROLLER_PORT_ERR Imax detected попри достатній бюджет PoE комутатора',
          causes: [
            'Калібрування мотора й заряджання конденсаторів ІЧ-підсвітки на сторонній камері спричиняють короткий пусковий сплеск струму, що перевищує стандартний ліміт `1x` контролера комутатора.',
            '`2x-mode` було додано в конфіг без перезапуску інтерфейсу (`shutdown` / `no shutdown`) для перепрограмування контролера PoE.'
          ],
          resolution: [
            'Перевірте `show logging | include ILPOWER` та `show power inline <intf> detail` на наявність `Power Controller reports power Imax error` або `Power Denied`.',
            'Підтвердьте справність горизонтальних мідних пар через TDR у сервісному вікні, налаштуйте `power inline port 2x-mode` і виконайте `shutdown`, а потім `no shutdown` на порту камери, щоб контролер прийняв пусковий струм.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Точка доступу Cisco Wi-Fi 6E завантажується на комутаторі C9300-48U, чисто підключається до WLC C9800, але вимикає радіо 6 GHz і працює в деградованому режимі 2x2 RF, тоді як show power inline показує виділеними лише 15.4W. Чому?',
          a: 'Багато корпоративних AP проходять початкову апаратну класифікацію L1 на 15.4W (`802.3af`) або 30W (`802.3at`) для запуску ОС, а потім використовують **LLDP-MED (`Power-via-MDI TLV`)** або CDP, щоб попросити у комутатора повні `45W–60W` перед увімкненням усіх радіоланцюгів (`4x4 MIMO`, `6 GHz` та USB/BLE). Якщо `lldp run` вимкнено або заблоковано, комутатор не надає більшу потужність, і AP навмисно переходить у деградований малопотужний режим RF.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між Perpetual PoE та Fast PoE на комутаторі Catalyst 9300 під час оновлення IOS-XE xFSU проти повного знеструмлення будівлі?',
          a: '**Perpetual PoE** (`perpetual-poe-ha`) безперервно тримає виходи живлення PoE активними під час планових перезавантажень ПЗ, збоїв процесу та оновлень **xFSU**, доки саме шасі комутатора отримує живлення AC — не даючи AP і камерам вимикатись чи перезавантажуватися. **Fast PoE** (`fast-poe`) спрацьовує після **холодного знеструмлення AC**: він читає збережені налаштування портів із NVRAM, щоб відновити PoE за ~15–20 секунд після появи напруги в розетці, ще до завершення завантаження IOS-XE.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому нестандартна PoE-камера чи LED-світильник PoE інколи викликають %ILPOWER-3-CONTROLLER_PORT_ERR: Imax error під час старту попри стале споживання лише 18W, і як це виправляє power inline port 2x-mode?',
          a: 'Контролери PoE комутатора забезпечують субмілісекундні апаратні пороги перевантаження за струмом (`Imax`) для захисту мікросхем PSE від коротких замикань. Нестандартні ємнісні/індуктивні двигуни чи обігрівачі всередині сторонніх PD споживають різкий стартовий імпульс струму вище стандартних лімітів `Imax`, навіть коли в сталому режимі потужність не перевищує 18W. Команда `power inline port 2x-mode` (із наступним `shut`/`no shut` порту) подвоює допустимий поріг перехідного пускового струму.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому резервування `power inline static max 30000` зменшує корисну щільність портів PoE у шафі порівняно з `power inline auto` разом із LLDP-MED?',
          a: '`power inline static max 30000` назавжди віднімає 30.0W із глобального пулу PoE комутатора в ту мить, коли команда зберігається в CLI — навіть якщо порт перебуває у стані `notconnect` або живить 7-ватний телефон. Натомість `power inline auto` у парі з LLDP-MED узгоджує точну потужність із кроком `0.1W` (напр., виділяючи 18.2W замість 30W або 42.5W замість 60W), звільняючи зарезервовані даремно вати для підключення більшої кількості пристроїв без додавання БЖ.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Перевірка підвищення PoE через LLDP-MED, 2x-Mode і збереження Perpetual PoE при перезавантаженні',
        objectives: [
          'Продемонструвати, як вимкнення проти ввімкнення `lldp run` змінює виділену потужність на порту багатодіапазонної AP.',
          'Налаштувати `perpetual-poe-ha` та `fast-poe` і перевірити збереження апаратного живлення PoE під час теплого перезавантаження.'
        ],
        steps: [
          'Підключіть AP із підтримкою LLDP або тестер PoE до `Te1/0/1` за вимкненого `no lldp run` (і `no cdp enable`); зафіксуйте, що `show power inline` лишається обмеженим апаратним класом.',
          'Увімкніть `lldp run` глобально і підтвердьте, що `show lldp neighbors Te1/0/1 detail` + `show power inline` динамічно підвищують виділений бюджет.',
          'Налаштуйте `power inline port perpetual-poe-ha` і `power inline port fast-poe`, перевірте, що `show power inline Te1/0/1 detail` позначає обидві функції увімкненими.',
          'Під час лабораторного перезавантаження (`reload`) простежте, що підключений PD безперервно зберігає живлення протягом усієї послідовності завантаження IOS-XE.'
        ]
      }
    },
    {
      title: 'Standardy IEEE 802.3af/at/bt (PoE/PoE+/UPOE/UPOE+), negocjacja LLDP-MED i Perpetual/Fast PoE',
      designBrief:
        'Zapobiegaj przechodzeniu punktów dostępowych Wi-Fi 6E/7 w tryb obniżonej mocy z powodu braku TLV LLDP-MED/CDP PoE, rozwiązuj wyłączenia od prądu rozruchowego Imax przez 2x-mode, precyzyjnie dobieraj klasy mocy 802.3bt 60W/90W i podtrzymuj zasilanie kamer/AP podczas przeładowań IOS-XE xFSU dzięki Perpetual & Fast PoE.',
      overview:
        'Nowoczesne punkty dostępowe Wi-Fi 6E/7, zmotoryzowane kamery PTZ oraz oprawy IoT rutynowo przekraczają granicę `30W` 802.3at PoE+ w stronę `60W` (802.3bt Type 3 / Cisco UPOE) oraz `90W` (802.3bt Type 4 / Cisco UPOE+). Ponieważ fizyczna klasyfikacja rezystancyjna L1 w starszych urządzeniach lub wielozdarzeniowych uzgodnieniach często zatrzymuje się na 15.4W/30W, **negocjacja warstwy łącza danych LLDP-MED (`Power-via-MDI TLV`)** lub **CDP** staje się obowiązkowa do odblokowania pełnych torów radiowych AP. Jednocześnie wyłączenie `lldp run`, szpilki rozruchowe `Imax` czy pominięcie Perpetual/Fast PoE wyłączają całe piętra podczas ciepłych aktualizacji IOS-XE.',
      keyConcepts: [
        {
          term: 'IEEE 802.3af / 802.3at / Cisco UPOE / IEEE 802.3bt Type 3 i Type 4',
          detail:
            '`802.3af` (Type 1, Class 0–3): **15.4W PSE** / 12.95W PD (2 pary). `802.3at` (Type 2 PoE+, Class 4): **30.0W PSE** / 25.5W PD (2 pary). `Cisco UPOE` (przed-bt) i `802.3bt Type 3` (Class 5–6): **60.0W PSE** / 51.0W PD (4 pary). `802.3bt Type 4` (`Cisco UPOE+`, Class 7–8): **90.0W PSE** / **71.3W PD** po wszystkich 4 parach miedzianych.'
        },
        {
          term: 'Klasyfikacja sprzętowa kontra negocjacja mocy przez TLV LLDP-MED / CDP',
          detail:
            'Podczas podnoszenia łącza przełącznik mierzy sygnaturę `24.9 kOhm` urządzenia PD i wykonuje klasyfikację sprzętową 1-zdarzeniową (802.3af), 2-zdarzeniową (802.3at) lub wielozdarzeniową (802.3bt). Punkty dostępowe Cisco dużej mocy (np. C9136/C9166) często startują wstępnie na 15.4W/30W i wysyłają **LLDP `Power-via-MDI` TLV** (lub CDP), aby dynamicznie wynegocjować 45W–60W. Gdy `lldp run` jest wyłączone lub `power inline` blokuje TLV, AP pozostaje w **trybie zdegradowanym** (wyłączając radio 6 GHz lub redukując 4x4 MIMO do 2x2)!'
        },
        {
          term: 'Łagodzenie prądu rozruchowego (`power inline port 2x-mode`)',
          detail:
            'Niektóre kamery firm trzecich, napędy czujników i sterowniki LED PoE wykazują przy starcie wysokie pojemnościowe udary rozruchowe przekraczające standardowe limity sprzętowe `Imax` nawet przy poborze ustalonym `<20W`, wywołując `%ILPOWER-3-CONTROLLER_PORT_ERR: Power Controller reports power Imax error detected`. Konfiguracja `power inline port 2x-mode` podwaja dopuszczalny próg rozruchowy portu (wymaga `shutdown` / `no shutdown` do reinicjalizacji kontrolera PoE).'
        },
        {
          term: 'Wpływ na budżet: `power inline auto` kontra `power inline static max <mW>`',
          detail:
            '`power inline auto` (domyślne) rezerwuje z puli przełącznika wyłącznie wynegocjowaną klasę mocy (np. 15.4W lub żądane przez LLDP 42.5W). Polecenie `power inline static max 60000` na stałe blokuje 60W z puli PoE — nawet gdy port jest niepodłączony lub zasila 8-watowy telefon IP — niepotrzebnie zmniejszając użyteczną pojemność szafy o połowę.'
        },
        {
          term: 'Perpetual PoE (`perpetual-poe-ha`) i Fast PoE (`fast-poe`)',
          detail:
            '**Perpetual PoE** utrzymuje sprzętowe szyny kontrolera PoE pod ciągłym napięciem podczas planowanych **ciepłych przeładowań IOS-XE i aktualizacji xFSU**, dzięki czemu AP Wi-Fi, czytniki kart i kamery IP nigdy nie restartują się w trakcie prac serwisowych oprogramowania przełącznika. **Fast PoE** zapisuje zobowiązania zasilania portów w pamięci NVRAM, więc po **nieplanowanym zaniku zasilania AC** przełącznik przywraca wyjście PoE w ciągu **15–20 sekund** od powrotu napięcia — na długo przed zakończeniem rozruchu IOS-XE.'
        }
      ],
      architectureDetails: [
        'Obowiązkowe utrzymanie LLDP/CDP dla szaf Wi-Fi 6E/7: nigdy nie usuwaj `lldp run` z kampusowych przełączników dostępowych obsługujących wieloradiowe AP Wi-Fi 6E/7 — nawet przy aktywnym CDP — ponieważ punkty dostępowe Cisco i innych producentów opierają się na IEEE 802.3at/bt LLDP TLV (`tlv-select power-management`) w celu negocjowania ułamkowych watów (np. 42.5W zamiast marnowania 60W) i potwierdzenia możliwości dual-PSE/UPOE+ przed włączeniem radia 6 GHz i modułów USB/IoT.',
        'Warunki wstępne i limity platformy: Perpetual PoE (`power inline port perpetual-poe-ha`) i Fast PoE (`power inline port fast-poe`) wymagają sprzętu Catalyst 9300/9400 z obsługą PoE (modele `-P`, `-U`, `-H`, `-UXM`, `-HX` — NIE same modele bez PoE `-T`) i działają podczas ciepłych przeładowań/xFSU WYŁĄCZNIE wtedy, gdy sam przełącznik utrzymuje nieprzerwane wejście AC/DC (dla Perpetual PoE) lub korzysta ze wspieranego podtrzymania NVRAM (dla Fast PoE). Pamiętaj, że aktualizacje mikrokodu samego kontrolera PoE w IOS-XE (rzadkie przy dużych skokach gałęzi) mogą nadal wymusić jednorazowy reset kontrolera PoE.',
        'Ostrzeżenie o ryzyku operacyjnym: bezkrytyczne włączanie `power inline port 2x-mode` na niezgodnych rozdzielaczach lub uszkodzonym okablowaniu poziomym maskuje marginesy zabezpieczenia przeciwzwarciowego — stosuj `2x-mode` wyłącznie na zweryfikowanych urządzeniach PD rzucających błędy rozruchu `Imax` po potwierdzeniu czystego stanu par w TDR! Podobnie wymuszanie `power inline four-pair forced` na starszych 2-parowych pasywnych iniektorach grozi uszkodzeniem niestandardowych urządzeń końcowych.',
        'Deterministyczny rollback: wykonaj migawkę `show power inline` i `show lldp neighbors detail` przed zmianą polityk PoE portów (`copy running-config flash:pre-poe.cfg`). Jeśli `2x-mode` lub alokacja `static` wywoła wyczerpanie puli PoE (`%ILPOWER-5-IEEE_DISCONNECT` / odmowę na sąsiednich portach), natychmiast przywróć `power inline auto`, usuń `no power inline port 2x-mode` wraz z `shutdown` / `no shutdown` i włącz ponownie `lldp run` globalnie.'
      ],
      cliTitles: [
        'Konfiguracja UPOE+ LLDP-MED, Perpetual/Fast PoE i 2x-Mode Inrush na Catalyst 9300',
        'Weryfikacja alokacji PoE, LLDP Power TLV, Perpetual/Fast PoE oraz usterek'
      ],
      expected:
        'Simulated evidence (offline lab model): `show power inline` pokazuje `Te1/0/1` przydzielający `45.0W` (`Class 6` / `802.3bt Type 3`) poprzez negocjację LLDP `Power-via-MDI`, podczas gdy `Power Budget` pozostaje zdrowy; `show power inline Te1/0/1 detail` potwierdza `Perpetual PoE: enabled`, `Fast PoE: enabled` i zero błędów kontrolera `Imax` / `Tstart`.',
      comparisonTable: {
        title: 'Porównanie standardów IEEE i Cisco PoE (Cat 9300 UPOE+)',
        headers: ['Standard', 'Maks. moc PSE', 'Maks. moc PD', 'Użyte pary miedzi', 'Negocjacja i typowe urządzenie'],
        rows: [
          ['IEEE `802.3af` (Type 1)', '15.4 W', '12.95 W', '2 pary', '1-zdarzeniowa klasa HW; podstawowe telefony IP, kontrola dostępu'],
          ['IEEE `802.3at` (Type 2 PoE+)', '30.0 W', '25.5 W', '2 pary', '2-zdarzeniowa HW + LLDP/CDP; stałe kamery, AP Wi-Fi 5'],
          ['Cisco `UPOE` (przed-bt)', '60.0 W', '51.0 W', '4 pary', '2-zdarzeniowa + LLDP/CDP (`>30W`); AP Wi-Fi 6, thin clienty'],
          ['IEEE `802.3bt` Type 3', '60.0 W (Class 5–6)', '45.0 / 51.0 W', '4 pary', 'Wielozdarzeniowa HW + LLDP; AP Wi-Fi 6E, wideokonferencje'],
          ['IEEE `802.3bt` Type 4 (`UPOE+`)', '90.0 W (Class 7–8)', '71.3 W', '4 pary', 'Wielozdarzeniowa HW + LLDP; AP Wi-Fi 7, grzałki PTZ, LED']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Punkty dostępowe Cisco Catalyst 9136/9166 restartują się czysto po pracach serwisowych na przełączniku, ale zgłaszają na WLC tryb Low Power Degraded Mode, gdy show power inline pokazuje 15.4W IEEEPD',
          causes: [
            '`lldp run` lub interfejsowe `lldp transmit/receive` zostały wyłączone na przełączniku (albo równocześnie wyłączono `cdp`), blokując żądanie LLDP `Power-via-MDI` punktu AP o `45W–60W`.',
            'Moc PoE na interfejsie była statycznie ograniczona przez `power inline auto max 15400` albo kolizję ze starym szablonem `power inline port poe-ha`.'
          ],
          resolution: [
            'Wykonaj `show power inline <intf> detail` oraz `show lldp neighbors <intf> detail`, aby sprawdzić, czy wymieniane są komunikaty TLV `Power-via-MDI`.',
            'Włącz `lldp run` globalnie (plus `lldp transmit` / `lldp receive` na portach AP) i usuń niskie limity `max` (`power inline auto`), po czym potwierdź podniesienie mocy AP do `45W–60W` bez restartu.'
          ]
        },
        {
          symptom:
            'Zewnętrzne kamery PTZ PoE firm trzecich losowo zawodzą podczas rozruchu z komunikatem %ILPOWER-3-CONTROLLER_PORT_ERR Imax detected mimo dużego zapasu budżetu PoE na przełączniku',
          causes: [
            'Kalibracja silników i ładowanie kondensatorów oświetlaczy IR w kamerze innej firmy wywołują krótką szpilkę rozruchową przekraczającą standardowy próg prądu `1x` kontrolera przełącznika.',
            'Tryb `2x-mode` wpisano do konfiguracji bez zresetowania interfejsu (`shutdown` / `no shutdown`) w celu przeprogramowania kontrolera PoE.'
          ],
          resolution: [
            'Sprawdź `show logging | include ILPOWER` oraz `show power inline <intf> detail` pod kątem `Power Controller reports power Imax error` lub `Power Denied`.',
            'Potwierdź czystość par miedzianych przez TDR w oknie serwisowym, skonfiguruj `power inline port 2x-mode` i wykonaj `shutdown`, a następnie `no shutdown` na porcie kamery, aby kontroler akceptował prąd rozruchowy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Punkt dostępowy Cisco Wi-Fi 6E uruchamia się na przełączniku C9300-48U, bez problemu rejestruje w kontrolerze C9800 WLC, lecz wyłącza radio 6 GHz i pracuje w zdegradowanym trybie RF 2x2, podczas gdy show power inline pokazuje przydzielone zaledwie 15.4W. Dlaczego?',
          a: 'Wiele korporacyjnych punktów AP kończy wstępną klasyfikację sprzętową L1 na poziomie 15.4W (`802.3af`) lub 30W (`802.3at`) wyłącznie do uruchomienia systemu, a następnie używa **LLDP-MED (`Power-via-MDI TLV`)** lub CDP do poproszenia przełącznika o pełne `45W–60W` przed zasileniem wszystkich torów radiowych (`4x4 MIMO`, `6 GHz` oraz USB/BLE). Jeśli `lldp run` jest wyłączone lub zablokowane, przełącznik odmawia wyższej alokacji i AP celowo przechodzi w zdegradowany tryb RF niskiej mocy.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między Perpetual PoE a Fast PoE na przełączniku Catalyst 9300 podczas aktualizacji IOS-XE xFSU w porównaniu z przerwą w zasilaniu elektrycznym budynku?',
          a: '**Perpetual PoE** (`perpetual-poe-ha`) utrzymuje wyjścia zasilania PoE w sposób ciągły podczas planowanych restartów oprogramowania, awarii procesów oraz aktualizacji **xFSU**, dopóki obudowa przełącznika zachowuje zasilanie AC — zapobiegając rozłączaniu lub restartom AP i kamer. **Fast PoE** (`fast-poe`) działa po **zimnym zaniku zasilania AC**: odczytuje zapisane przydziały portów z pamięci NVRAM, aby przywrócić PoE w ciągu ~15–20 sekund od powrotu napięcia z sieci, zanim IOS-XE zakończy rozruch.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego niestandardowa kamera PoE lub oprawa LED PoE czasami wyzwala %ILPOWER-3-CONTROLLER_PORT_ERR: Imax error podczas rozruchu mimo pobierania jedynie 18W w stanie ustalonym i jak naprawia to power inline port 2x-mode?',
          a: 'Kontrolery PoE przełącznika egzekwują submilisekundowe sprzętowe progi nadprądowe (`Imax`), aby chronić elektronikę PSE przed zwarciami. Niezgodne silniki pojemnościowe/indukcyjne lub grzałki w urządzeniach PD firm trzecich pobierają przy starcie ostry impuls prądowy powyżej standardowych limitów `Imax`, nawet jeśli moc ustalona wynosi 18W. Skonfigurowanie `power inline port 2x-mode` (z późniejszym `shut`/`no shut` portu) podwaja dopuszczalny próg chwilowego prądu rozruchowego.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego rezerwacje power inline static max 30000 zmniejszają użyteczną gęstość portów PoE w szafie w porównaniu z power inline auto połączonym z LLDP-MED?',
          a: '`power inline static max 30000` na stałe odejmuje 30.0W z globalnej puli PoE przełącznika w chwili zapisania polecenia CLI — nawet jeśli port ma status `notconnect` albo zasila 7-watowy telefon. Z kolei `power inline auto` w parze z LLDP-MED negocjuje dokładne przyrosty co `0.1W` (np. przyznając 18.2W zamiast 30W lub 42.5W zamiast 60W), uwalniając zamrożone waty do obsługi większej liczby urządzeń bez dokładania zasilaczy.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja podniesienia PoE przez LLDP-MED, 2x-Mode oraz zachowania Perpetual PoE podczas przeładowania',
        objectives: [
          'Zademonstrować, jak wyłączenie kontra włączenie `lldp run` zmienia przydzieloną moc na porcie wieloradiowego AP.',
          'Skonfigurować `perpetual-poe-ha` i `fast-poe` oraz zweryfikować utrzymanie sprzętowego zasilania PoE podczas ciepłego restartu.'
        ],
        steps: [
          'Podłącz AP z obsługą LLDP lub tester PoE do `Te1/0/1` przy wyłączonym `no lldp run` (oraz `no cdp enable`); odnotuj, że `show power inline` pozostaje ograniczony do klasy sprzętowej.',
          'Włącz globalnie `lldp run` i potwierdź, że `show lldp neighbors Te1/0/1 detail` + `show power inline` dynamicznie podnoszą przydzielony budżet.',
          'Skonfiguruj `power inline port perpetual-poe-ha` oraz `power inline port fast-poe`, a następnie sprawdź, czy `show power inline Te1/0/1 detail` wykazuje obie funkcje jako włączone.',
          'Podczas restartu laboratoryjnego (`reload`) zaobserwuj, że podpięty PD zachowuje zasilanie nieprzerwanie przez całą sekwencję startową IOS-XE.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. c9k-poe-psu-derating-stackpower
  // =========================================================================
  regTopic(
    'cisco',
    'c9k-poe-psu-derating-stackpower',
    {
      title: 'Підбір БЖ PoE на Catalyst 9300, дерейтинг 115V проти 230V та архітектура StackPower N+1',
      designBrief:
        'Проєктуйте електроживлення шаф Catalyst 9300/9300X/9300LM за верифікованими бюджетами БЖ із даташитів, враховуйте зниження потужності 1900W@230V проти 1500W@115V, будуйте пули 4-комутаторного StackPower Share проти Redundant N+1 на подвійних вводах ДБЖ і запобігайте вичерпанню PoE.',
      overview:
        'Високощільні впровадження UPOE+ тихо провалюються під час електротехнічного планування, коли архітектори сліпо копіюють максимальні цифри PoE з даташитів без урахування дерейтингу БЖ між `115V і 230V AC`, базового споживання самого шасі, несумісності БЖ `C9300LM` із `C9300` та математики резервування StackPower. Блок `PWR-C1-1900WAC-P` видає `1900W` у мережі `230V`, але знижується до **`1500W` у стандартних північноамериканських лініях `115V`** — зрізаючи `800W` із двоблокової шафи `C9300X-48HX` ще до того, як резервування StackPower `N+1` зарезервує хоча б один запасний БЖ!',
      keyConcepts: [
        {
          term: 'Лінійка БЖ Catalyst 9300 і дерейтинг `1900WAC-P` між `230V` та `115V`',
          detail:
            'Стандартні модульні БЖ Platinum AC для C9300/C9300X включають `PWR-C1-350WAC-P` (`350W`), `715WAC-P` (`715W`), `1100WAC-P` (`1100W`) та `1900WAC-P` (**1900W @ 230V AC** проти **дерейтингу 1500W @ 115V AC**). Комутатори з фіксованими аплінками **`C9300LM`** використовують фізично інше сімейство БЖ — **`PWR-C6-600WAC` (600W)** і **`PWR-C6-1KWAC` (1000W)** — яке несумісне зі складом запчастин `PWR-C1` і не має портів StackPower.'
        },
        {
          term: 'Верифіковані за даташитом доступні бюджети PoE для C9300 / C9300X',
          detail:
            'Власне споживання системи та вентиляторів шасі суттєво різниться залежно від ASIC/щільності mGig PHY: **`C9300-48P`** видає **437W** (`1x 715W`), **822W** (`1x 1100W`), **1172W** (`1100W+350W`) і **1440W** (повні 48x 30W PoE+); **`C9300-48H`** (UPOE+) видає **822W** (`1x 1100W`), **1622W** (`1x 1900W@230V`), до **2880W** макс.; **`C9300X-48HX`** (mGig UPOE+) видає **590W** (`1x 1100W` типово), **1390W** (`1x 1900W@230V`), до **3290W** (`2x 1900W@230V`).'
        },
        {
          term: 'Cisco StackPower: до 4 комутаторів у кільці та поділ 8-юнітового стека',
          detail:
            'StackPower об’єднує БЖ **до 4 комутаторів** у спільне кільце DC (`C9300-SPWR-30CM` / `150CM` кабелі; `C9300L` та `C9300LM` НЕ мають StackPower). 8-членний стек даних StackWise-480/1T ПОВИНЕН бути розбитий на **два незалежні 4-комутаторні пули StackPower** (`power1` на членах 1–4, `power2` на членах 5–8) — підключення 5+ комутаторів в одне кільце StackPower не проходить валідацію.'
        },
        {
          term: 'Режими StackPower: `Share` (`power-sharing`) проти `Redundant` (`N+1`)',
          detail:
            '`mode power-sharing` (типовий `Share`) об’єднує 100% потужності БЖ після вирахування витрат шасі — максимізуючи вати PoE, але відключаючи порти, якщо відмова БЖ перевищить залишок запасу. **`mode redundant`** резервує потужність **одного найбільшого БЖ** у пулі живлення (напр., `1900W` при змішуванні з `1100W`!), щоб втрата БУДЬ-ЯКОГО одного БЖ не вимкнула жодного споживача PoE, автоматично переходячи в режим Share до заміни.'
        },
        {
          term: 'Диверсифікація двох вводів ДБЖ і формула найгіршого вичерпання PoE',
          detail:
            'Завжди підключайте **PSU-A** кожного комутатора до **ДБЖ/Щита A**, а **PSU-B** до **ДБЖ/Щита B** (враховуючи, що `PWR-C1-1900WAC-P` використовує шнури IEC C20/C19 замість C14/C15 та має стелю `1500W` при 115V). Обчислюйте **Survivable PoE Budget** = `(Сумарні встановлені вати БЖ @ фактична напруга лінії) - (Сума базової потужності шасі) - (Потужність одного найбільшого БЖ)` — і перевіряйте `Remaining PoE >= Peak Demand + 15%` перед прийманням шафи.'
        }
      ],
      architectureDetails: [
        'Штраф за змішування неоднорідних БЖ у режимі StackPower Redundant: оскільки StackPower `mode redundant` віднімає **один найбільший встановлений БЖ** у всьому 4-комутаторному пулі як резерв, встановлення ОДНОГО `1900WAC-P` поряд із сімома `1100WAC-P` резервує `1900W` — марнуючи `800W` резерву, якщо відмовить лише `1100WAC-P`! Підтримуйте однакові номінали БЖ всередині кожного 4-комутаторного пулу StackPower (`усі 1100WAC-P` або `усі 1900WAC-P`) для оптимальної ефективності.',
        'Передумови та обмеження платформи: StackPower (`stack-power stack <name>`) потребує сумісних комутаторів Catalyst 9300/9300X (`<= 4` на кільце, замкнуте кільце наполегливо рекомендується замість відкритого шлейфу для виживання при обриві одного кабелю) і НІКОЛИ не суміщається з `C9300L`, `C9300LM` чи старими петлями 3850 StackPower XPS різних поколінь шасі. Перевіряйте номінали автоматів в електрощитах (`розетки 20A @ 208/230V` для повної віддачі 1900W у `1900WAC-P`, бо стандартні лінії `15A/115V` вибивають або обмежуються на 1500W!).',
        'Попередження про операційний ризик: експлуатація високощільних шаф UPOE+ у StackPower `mode power-sharing` (типово) без `mode redundant` створює хибне відчуття безпеки, коли `show power inline` показує великий запас `Remaining(W)`: у ту мить, коли відмовляє БЖ або електрики вимикають один промінь ДБЖ на обслуговування, шафа миттєво просідає нижче активного навантаження PoE і починає довільно скидати порти за пріоритетом (`power inline port priority high|low`), якщо `mode redundant` не було задано завчасно.',
        'Детермінований відкат (Rollback): задокументуйте базові показники `show stack-power` і `show power inline` (`copy running-config flash:pre-stackpower.cfg`) перед зміною режимів StackPower чи додаванням комутаторів. Якщо перемикання живого пулу StackPower із `power-sharing` у `mode redundant` спричиняє негайне скидання PoE-навантаження через те, що пік перевищує `(Total - Largest PSU)`, негайно поверніться командою `mode power-sharing`, доки не будуть встановлені додаткові БЖ або другі вводи ДБЖ, та призначте `power inline port priority high` критичним AP та камерам безпеки.'
      ],
      cliTitles: [
        'Пул резервування StackPower N+1 та політика пріоритетів портів на Catalyst 9300',
        'Аудит топології кільця StackPower, дерейтингу вхідної напруги БЖ та залишку PoE'
      ],
      expected:
        'Simulated evidence (offline lab model): `show stack-power` підтверджує `Power stack name: POD_A_PWR1`, `Stack Mode: Redundant`, `Topology: Ring` для комутаторів `1–4` із `Reserved Power`, рівним одному найбільшому БЖ (`1100W` або `1900W`); `show env power all` показує `OK` в обох слотах БЖ та виділяє максимальний номінал `1500W`, якщо `PWR-C1-1900WAC-P` підключено до входу `115V AC`.',
      comparisonTable: {
        title: 'Матриця БЖ та ємності PoE Catalyst 9300 / 9300X / 9300LM (довідник даташиту)',
        headers: ['Модель комутатора / БЖ', 'Ввід / підтримка StackPower', 'Бюджет PoE з 1 БЖ', 'Бюджет із 2 / макс. БЖ', 'Ключова примітка проєкту'],
        rows: [
          ['`C9300-48P` (PoE+ 30W)', 'Модульний `PWR-C1`; StackPower ТАК', '437W (`715W`) / 822W (`1100W`)', '1172W (`1100+350`) / 1440W макс.', 'Повні 48x 30W = 1440W бюджет'],
          ['`C9300-48H` (UPOE+ 90W)', 'Модульний `PWR-C1`; StackPower ТАК', '822W (`1100W`) / 1622W (`1900W@230V`)', 'До 2880W загального PoE', '~278W базове споживання шасі на комутатор'],
          ['`C9300X-48HX` (mGig 90W)', 'Модульний `PWR-C1`; StackPower ТАК', '590W (`1100W`) / 1390W (`1900W@230V`)', 'До 3290W (`2x 1900W@230V`)', '~510W базове споживання шасі+10G PHY'],
          ['БЖ `PWR-C1-1900WAC-P`', 'Дводіапазонний AC (шнур C19/C20)', '1900W @230V / **1500W @115V**', 'Пара 3800W@230V / 3000W@115V', 'Втрачає 400W на кожному БЖ у мережах 115V США!'],
          ['`C9300LM` (`PWR-C6`)', '`PWR-C6-600W/1KW`; **Без StackPower**', '420W (`600W` 24U) / 790W (`1KW` 48U)', 'Лише подвійне внутрішнє резервування БЖ', 'Несумісний зі складами запчастин `PWR-C1`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Шафа C9300X-48HX, укомплектована подвійними БЖ PWR-C1-1900WAC-P, скидає порти 60W PoE під піковим навантаженням попри очікувані за даташитом 3290W',
          causes: [
            'PDU шафи подають **115V AC** замість **208V/230V AC**, автоматично знижуючи кожен `1900WAC-P` із `1900W` до `1500W` (`-800W` на двох БЖ -> корисний PoE падає з `3290W` до `~2490W`).',
            'Режим StackPower `mode redundant` (або надмірне виділення `power inline static`) зарезервував ще `1500W` на резервний БЖ, залишивши лише `~990W` робочого PoE.'
          ],
          resolution: [
            'Виконайте `show env power all` та `show stack-power detail`, щоб перевірити фактичну вхідну напругу / номінал віддачі БЖ (`1500W` проти `1900W`) і зарезервовані вати StackPower.',
            'Підведіть лінії ДБЖ `208V/230V` (розетки `C19/C20`), щоб розкрити повні `1900W` на БЖ, або перерозподіліть важкі порти 90W UPOE+ на додатковий комутатор усередині 4-членного пулу StackPower.'
          ]
        },
        {
          symptom:
            'Розширення чинного 4-комутаторного кільця StackPower до 5-го учасника стека Catalyst 9300 викликає помилки кільця StackPower і не ділить живлення на новий комутатор',
          causes: [
            'Кільця Cisco Catalyst 9300 StackPower мають жорстке апаратне обмеження **4 комутатори** на пул StackPower (`stack-power stack`), хоча стек даних StackWise масштабується до 8 членів.',
            'У стійці змішано розірваний шлейф або несумісний комутатор `C9300L`/`C9300LM` без портів StackPower.'
          ],
          resolution: [
            'Виконайте `show stack-power` та `show switch`, щоб перевірити кількість членів і PID моделей (`C9300` проти `C9300L/LM`).',
            'Розділіть 5–8-членний стек даних чисто на два незалежні замкнуті кільця StackPower (`Ring A: Sw 1–4`, `Ring B: Sw 5–8`) і забезпечте однорідні подвійні БЖ у кожному пулі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому розгортання C9300X-48HX із двома блоками живлення PWR-C1-1900WAC-P у стандартній північноамериканській шафі IDF 115V/15A все одно лишає шафу нижче її бюджету PoE 3290W за даташитом ще до врахування резервування StackPower?',
          a: '`PWR-C1-1900WAC-P` видає `1900W` **ЛИШЕ на напрузі 200–240V AC** (`3290W` PoE після вирахування `~510W` власних витрат шасі й mGig PHY). При підключенні до `100–120V AC` (`115V` номінально) БЖ внутрішньо знижує вихідну потужність до **`1500W` на БЖ** — зменшуючи сумарний вхід на `800W` (`3000W - 510W = 2490W` макс. PoE) — і потребує сильнострумових ліній 20A / шнурів C19 замість звичайних офісних розеток 15A.',
          difficulty: 'Principal'
        },
        {
          q: 'У 4-комутаторному пулі StackPower, що містить два 1900WAC-P (@ 230V) і шість 1100WAC-P БЖ у режимі mode redundant, скільки ватів IOS-XE резервує з корисного пулу, і що відбувається в мить відмови одного 1900WAC-P?',
          a: 'StackPower `mode redundant` завжди віднімає потужність **одного найбільшого БЖ** у стеку живлення — отже IOS-XE резервує `1900W` (`(2×1900 + 6×1100) = 10 400W` брутто мінус витрати шасі мінус `1900W` резерву). У мить відмови одного `1900WAC-P` жоден порт PoE не вимикається, бо резерв `1900W` повністю покриває втрату, а StackPower автоматично переходить у режим `power-sharing` до заміни несправного БЖ.',
          difficulty: 'Principal'
        },
        {
          q: '8-членному стеку даних Catalyst 9300 потрібне резервування StackPower. Як потрібно з’єднати кільце StackPower кабелями, і чому моделі C9300L та C9300LM змінюють вашу стратегію ЗІП у IDF?',
          a: 'Одне кільце StackPower підтримує максимум **4 комутатори**, тому 8-членний стек даних StackWise мусить бути з’єднаний як **два окремі 4-комутаторні кільця StackPower** (комутатори `1–4` у Pool A та `5–8` у Pool B). Крім того, `C9300L` узагалі не має StackPower, а `C9300LM` одночасно не має StackPower І використовує окреме сімейство БЖ `PWR-C6-600WAC` / `PWR-C6-1KWAC` — вимагаючи окремих запасних БЖ замість спільного складу `PWR-C1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Пройдіть за вашою формулою розрахунку ємності, щоб перевірити, чи зможуть два комутатори C9300-48H у StackPower mode redundant (кожен із 2x 1100WAC-P, 230V) безпечно витримати 32 AP Wi-Fi 6E по 45W кожна плюс 20 IP-телефонів по 12W кожен після відмови одного БЖ.',
          a: 'Кожен `C9300-48H` резервує `~278W` на шасі/вентилятори (`1100W - 822W` за бюджетом даташиту на один БЖ), тож два комутатори резервують `556W` (`4400W - 556W = 3844W` загальний пул PoE). У `mode redundant` StackPower резервує один найбільший БЖ `1100W`, залишаючи **`2744W` виживаного PoE** (`3844 - 1100`). Необхідне навантаження пристроїв становить `(32 × 45W) + (20 × 12W) = 1440W + 240W = 1680W`. Оскільки `1680W <= 2744W` (запас `1064W`), пара переживає відмову будь-якого одного БЖ на подвійних вводах ДБЖ без жодного вимкнення портів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: Моделювання дерейтингу БЖ 115V/230V і конфігурація 4-комутаторного StackPower N+1',
        objectives: [
          'Перевірити резервування потужності StackPower у режимі Redundant проти Share та скидання портів за пріоритетом PoE.',
          'Провести аудит специфікації шафи щодо дерейтингу `115V` проти `230V` і сумісності БЖ `C9300LM`.'
        ],
        steps: [
          'З’єднайте 2–4 комутатори Catalyst 9300 у замкнуте кільце StackPower (`C9300-SPWR-30CM/150CM`) та перевірте типовий режим `Share` у `show stack-power`.',
          'Налаштуйте `stack-power stack POD_A_PWR1` із `mode redundant` та підтвердьте, що `Reserved Power` зріс точно на потужність одного найбільшого БЖ.',
          'Призначте `power inline port priority high` портам AP і `low` допоміжним портам; перевірте `show power inline priority` та номінали напруги у `show env power all`.',
          'Змоделюйте вимкнення одного шнура БЖ у лабораторії та переконайтеся, що `mode redundant` не скидає жодної AP, чисто переходячи у тимчасовий режим до відновлення.'
        ]
      }
    },
    {
      title: 'Dobór zasilaczy PoE w Catalyst 9300, derating 115V kontra 230V i architektura StackPower N+1',
      designBrief:
        'Projektuj zasilanie szaf Catalyst 9300/9300X/9300LM w oparciu o zweryfikowane w kartach katalogowych budżety zasilaczy, uwzględniaj derating 1900W@230V kontra 1500W@115V, buduj 4-przełącznikowe pule StackPower Share kontra Redundant N+1 na dwóch niezależnych obwodach UPS i zapobiegaj wyczerpaniu PoE.',
      overview:
        'Wdrożenia UPOE+ o wysokiej gęstości po cichu zawodzą na etapie planowania elektrycznego, gdy architekci kopiują bezkrytycznie maksymalne wartości PoE z kart katalogowych bez uwzględnienia deratingu zasilaczy między `115V a 230V AC`, bazowego zużycia obudowy, niekompatybilności zasilaczy `C9300LM` z `C9300` oraz matematyki redundancji StackPower. Zasilacz `PWR-C1-1900WAC-P` dostarcza `1900W` w sieci `230V`, lecz obniża moc do **`1500W` na standardowych obwodach północnoamerykańskich `115V`** — ucinając `800W` z szafy `C9300X-48HX` z dwoma zasilaczami, zanim jeszcze redundancja StackPower `N+1` zarezerwuje choćby jeden zasilacz zapasowy!',
      keyConcepts: [
        {
          term: 'Rodzina zasilaczy Catalyst 9300 i derating `1900WAC-P` między `230V` a `115V`',
          detail:
            'Standardowe modularne zasilacze Platinum AC dla C9300/C9300X obejmują `PWR-C1-350WAC-P` (`350W`), `715WAC-P` (`715W`), `1100WAC-P` (`1100W`) oraz `1900WAC-P` (**1900W @ 230V AC** kontra **obniżone 1500W @ 115V AC**). Przełączniki ze stałymi uplinkami **`C9300LM`** używają fizycznie odrębnej rodziny zasilaczy — **`PWR-C6-600WAC` (600W)** oraz **`PWR-C6-1KWAC` (1000W)** — która nie pasuje do zapasów `PWR-C1` i nie posiada portów StackPower.'
        },
        {
          term: 'Zweryfikowane katalogowo dostępne budżety PoE dla C9300 / C9300X',
          detail:
            'Bazowy pobór systemu i wentylatorów obudowy różni się istotnie zależnie od gęstości ASIC/mGig PHY: **`C9300-48P`** oferuje **437W** (`1x 715W`), **822W** (`1x 1100W`), **1172W** (`1100W+350W`) i **1440W** (pełne 48x 30W PoE+); **`C9300-48H`** (UPOE+) oferuje **822W** (`1x 1100W`), **1622W** (`1x 1900W@230V`), aż do **2880W** maks.; **`C9300X-48HX`** (mGig UPOE+) oferuje **590W** (`1x 1100W` domyślnie), **1390W** (`1x 1900W@230V`), aż do **3290W** (`2x 1900W@230V`).'
        },
        {
          term: 'Cisco StackPower: maksymalnie 4 przełączniki w pierścieniu i podział stosu 8-członkowego',
          detail:
            'StackPower łączy zasilacze **maksymalnie 4 przełączników** we wspólny pierścień DC (kable `C9300-SPWR-30CM` / `150CM`; `C9300L` oraz `C9300LM` NIE posiadają StackPower). 8-członkowy stos danych StackWise-480/1T MUSI zostać podzielony na **dwie niezależne 4-przełącznikowe pule StackPower** (`power1` na członkach 1–4, `power2` na członkach 5–8) — spięcie 5+ przełączników w jeden pierścień StackPower nie przechodzi walidacji.'
        },
        {
          term: 'Tryby StackPower: `Share` (`power-sharing`) kontra `Redundant` (`N+1`)',
          detail:
            '`mode power-sharing` (domyślny `Share`) sumuje 100% pojemności zasilaczy po odjęciu potrzeb obudowy — maksymalizując waty PoE przy jednoczesnym zrzucaniu portów, jeśli awaria zasilacza przekroczy pozostały zapas. **`mode redundant`** rezerwuje moc **pojedynczego największego zasilacza** w puli zasilania (np. `1900W` przy mieszaniu z `1100W`!), aby utrata DOWOLNEGO jednego zasilacza nie wyłączyła żadnego urządzenia PoE, automatycznie przechodząc w tryb Share do czasu wymiany.'
        },
        {
          term: 'Dywersyfikacja dwóch torów UPS i matematyka najgorszego wyczerpania PoE',
          detail:
            'Zawsze podłączaj **PSU-A** każdego przełącznika do **UPS/Rozdzielnicy A**, a **PSU-B** do **UPS/Rozdzielnicy B** (pamiętając, że `PWR-C1-1900WAC-P` używa przewodów IEC C20/C19 zamiast C14/C15 oraz ma limit `1500W` na 115V). Obliczaj **Survivable PoE Budget** = `(Suma zainstalowanych watów PSU @ rzeczywiste napięcie linii) - (Suma mocy bazowej obudów) - (Moc największego pojedynczego PSU)` — i sprawdzaj `Remaining PoE >= Peak Demand + 15%` przed odbiorem szaf.'
        }
      ],
      architectureDetails: [
        'Kara za mieszanie niejednorodnych zasilaczy w trybie StackPower Redundant: ponieważ StackPower `mode redundant` odejmuje **pojedynczy największy zainstalowany zasilacz** w całej 4-przełącznikowej puli jako rezerwę awaryjną, umieszczenie JEDNEGO `1900WAC-P` obok siedmiu `1100WAC-P` rezerwuje `1900W` — marnując `800W` zapasu, gdy padnie tylko `1100WAC-P`! Utrzymuj jednolite moce zasilaczy w każdej 4-przełącznikowej puli StackPower (`wszystkie 1100WAC-P` lub `wszystkie 1900WAC-P`) dla optymalnej efektywności.',
        'Warunki wstępne i limity platformy: StackPower (`stack-power stack <name>`) wymaga zgodnych przełączników Catalyst 9300/9300X (`<= 4` na pierścień, zamknięty pierścień jest mocno zalecany ponad otwarty łańcuch dla przetrwania przerwania jednego kabla) i NIGDY nie współpracuje z `C9300L`, `C9300LM` ani starszymi pętlami 3850 StackPower XPS między niezgodnymi generacjami obudów. Zweryfikuj dobór wyłączników w rozdzielnicach (`gniazda 20A @ 208/230V` dla pełnych 1900W w `1900WAC-P`, gdyż zwykłe obwody `15A/115V` wyzwalają zabezpieczenia lub redukują moc do 1500W!).',
        'Ostrzeżenie o ryzyku operacyjnym: utrzymywanie gęstych szaf UPOE+ w StackPower `mode power-sharing` (domyślnym) bez `mode redundant` stwarza fałszywe poczucie bezpieczeństwa, gdy `show power inline` wyświetla duży zapas `Remaining(W)`: w chwili awarii zasilacza lub wyłączenia jednego toru UPS do prac konserwacyjnych szafa natychmiast spada poniżej aktywnego obciążenia PoE i zaczyna arbitralnie zrzucać porty według priorytetu (`power inline port priority high|low`), chyba że `mode redundant` wdrożono zawczasu.',
        'Deterministyczny rollback: zapisz bazowe odczyty `show stack-power` i `show power inline` (`copy running-config flash:pre-stackpower.cfg`) przed zmianą trybów StackPower lub dodaniem przełączników. Jeśli przełączenie działającej puli StackPower z `power-sharing` na `mode redundant` wywoła natychmiastowe zrzucanie obciążenia PoE z powodu szczytu przekraczającego `(Total - Largest PSU)`, wycofaj się natychmiast poleceniem `mode power-sharing` do czasu zainstalowania dodatkowych zasilaczy lub drugich obwodów UPS, i przypisz `power inline port priority high` krytycznym AP oraz kamerom bezpieczeństwa.'
      ],
      cliTitles: [
        'Konfiguracja puli nadmiarowej StackPower N+1 i polityki priorytetów portów na Catalyst 9300',
        'Audyt topologii pierścienia StackPower, deratingu napięcia wejściowego PSU i zapasu PoE'
      ],
      expected:
        'Simulated evidence (offline lab model): `show stack-power` potwierdza `Power stack name: POD_A_PWR1`, `Stack Mode: Redundant`, `Topology: Ring` na przełącznikach `1–4` z `Reserved Power` równym pojedynczemu największemu PSU (`1100W` lub `1900W`); `show env power all` raportuje `OK` w obu zatokach PSU oraz wyróżnia maksymalny limit `1500W`, jeśli `PWR-C1-1900WAC-P` pracuje na wejściu `115V AC`.',
      comparisonTable: {
        title: 'Macierz zasilaczy i pojemności PoE Catalyst 9300 / 9300X / 9300LM (dane katalogowe)',
        headers: ['Model przełącznika / PSU', 'Zasilanie / obsługa StackPower', 'Budżet PoE z 1 PSU', 'Budżet z 2 / maks. PSU', 'Kluczowa uwaga projektowa'],
        rows: [
          ['`C9300-48P` (PoE+ 30W)', 'Modularny `PWR-C1`; StackPower TAK', '437W (`715W`) / 822W (`1100W`)', '1172W (`1100+350`) / 1440W maks.', 'Pełne 48x 30W = 1440W budżetu'],
          ['`C9300-48H` (UPOE+ 90W)', 'Modularny `PWR-C1`; StackPower TAK', '822W (`1100W`) / 1622W (`1900W@230V`)', 'Do 2880W łącznego PoE', '~278W bazowego poboru obudowy na przełącznik'],
          ['`C9300X-48HX` (mGig 90W)', 'Modularny `PWR-C1`; StackPower TAK', '590W (`1100W`) / 1390W (`1900W@230V`)', 'Do 3290W (`2x 1900W@230V`)', '~510W bazowego poboru obudowy+10G PHY'],
          ['Zasilacz `PWR-C1-1900WAC-P`', 'Dwuzakresowy AC (kabel C19/C20)', '1900W @230V / **1500W @115V**', 'Para 3800W@230V / 3000W@115V', 'Traci 400W na każdym PSU w sieciach 115V USA!'],
          ['`C9300LM` (`PWR-C6`)', '`PWR-C6-600W/1KW`; **Brak StackPower**', '420W (`600W` 24U) / 790W (`1KW` 48U)', 'Wyłącznie wewnętrzna redundancja 2x PSU', 'Niezgodny z pulą części zamiennych `PWR-C1`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Szafa C9300X-48HX wyposażona w podwójne zasilacze PWR-C1-1900WAC-P zrzuca porty 60W PoE podczas szczytowego użycia mimo oczekiwań katalogowych 3290W',
          causes: [
            'Listwy PDU w szafie dostarczają **115V AC** zamiast **208V/230V AC**, automatycznie obniżając moc każdego `1900WAC-P` z `1900W` do `1500W` (`-800W` na dwóch zasilaczach -> użyteczne PoE spada z `3290W` do `~2490W`).',
            'StackPower `mode redundant` (lub nadmiarowa rezerwacja `power inline static`) zarezerwował kolejne `1500W` na zapasowy zasilacz, zostawiając jedynie `~990W` operacyjnego PoE.'
          ],
          resolution: [
            'Wykonaj `show env power all` i `show stack-power detail`, aby zweryfikować rzeczywiste napięcie wejściowe / znamionową wydajność PSU (`1500W` kontra `1900W`) oraz zarezerwowane waty StackPower.',
            'Doprowadź obwody UPS `208V/230V` (gniazda `C19/C20`), aby odblokować pełne `1900W` na zasilacz, albo rozłóż ciężkie porty 90W UPOE+ na dodatkowy przełącznik w 4-członkowej puli StackPower.'
          ]
        },
        {
          symptom:
            'Rozbudowa istniejącego 4-przełącznikowego pierścienia StackPower o 5. członka stosu Catalyst 9300 powoduje błędy pierścienia StackPower i nie współdzieli zasilania z nowym przełącznikiem',
          causes: [
            'Pierścienie Cisco Catalyst 9300 StackPower narzucają twardy limit sprzętowy **4 przełączników** na pulę StackPower (`stack-power stack`), mimo że stos danych StackWise skaluje się do 8 członków.',
            'W szafie zmieszano otwarty łańcuch lub niekompatybilny przełącznik `C9300L`/`C9300LM` pozbawiony portów StackPower.'
          ],
          resolution: [
            'Wykonaj `show stack-power` oraz `show switch`, aby zweryfikować liczbę członków i numery PID modeli (`C9300` kontra `C9300L/LM`).',
            'Podziel 5–8-członkowy stos danych czysto na dwa niezależne zamknięte pierścienie StackPower (`Ring A: Sw 1–4`, `Ring B: Sw 5–8`) i zapewnij jednolite podwójne zasilacze w każdej puli.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wdrożenie C9300X-48HX z podwójnymi zasilaczami PWR-C1-1900WAC-P w standardowej północnoamerykańskiej szafie IDF 115V/15A nadal nie osiąga katalogowego budżetu PoE 3290W jeszcze przed dodaniem redundancji StackPower?',
          a: '`PWR-C1-1900WAC-P` dostarcza `1900W` **WYŁĄCZNIE przy napięciu 200–240V AC** (`3290W` PoE po odliczeniu `~510W` narzutu obudowy i mGig PHY). Po podłączeniu do `100–120V AC` (`115V` nominalnie) zasilacz wewnętrznie obniża wydajność wyjściową do **`1500W` na PSU** — redukując łączne wejście o `800W` (`3000W - 510W = 2490W` maks. PoE) — i wymaga wysokoprądowych obwodów 20A/kabli C19 zamiast zwykłych gniazd biurowych 15A.',
          difficulty: 'Principal'
        },
        {
          q: 'W 4-przełącznikowej puli StackPower zawierającej dwa zasilacze 1900WAC-P (@ 230V) i sześć 1100WAC-P w trybie mode redundant ile watów IOS-XE rezerwuje z użytecznej puli i co dzieje się w chwili awarii jednego 1900WAC-P?',
          a: 'StackPower `mode redundant` zawsze odejmuje moc **pojedynczego największego zasilacza** w stosie zasilania — więc IOS-XE rezerwuje `1900W` (`(2×1900 + 6×1100) = 10 400W` brutto minus narzuty obudów minus `1900W` rezerwy). W chwili awarii jednego `1900WAC-P` żaden port PoE nie spada, ponieważ rezerwa `1900W` pochłania stratę, a StackPower automatycznie przechodzi w tryb `power-sharing` do momentu wymiany uszkodzonego PSU.',
          difficulty: 'Principal'
        },
        {
          q: '8-członkowy stos danych Catalyst 9300 wymaga redundancji StackPower. Jak musisz okablować pierścień StackPower i dlaczego modele C9300L oraz C9300LM zmieniają strategię zapasów w IDF?',
          a: 'Pojedynczy pierścień StackPower obsługuje najwyżej **4 przełączniki**, więc 8-członkowy stos danych StackWise musi być okablowany jako **dwa osobne 4-przełącznikowe pierścienie StackPower** (Przełączniki `1–4` w Pool A i `5–8` w Pool B). Ponadto `C9300L` całkowicie nie posiada StackPower, a `C9300LM` zarówno nie ma StackPower, JAK I używa odrębnej rodziny zasilaczy `PWR-C6-600WAC` / `PWR-C6-1KWAC` — wymagając osobnych zapasowych PSU zamiast współdzielenia magazynu `PWR-C1`.',
          difficulty: 'Senior'
        },
        {
          q: 'Przejdź przez swój wzór wyliczania pojemności, aby sprawdzić, czy dwa przełączniki C9300-48H w StackPower mode redundant (każdy z 2x 1100WAC-P, 230V) bezpiecznie utrzymają 32 AP Wi-Fi 6E pobierające po 45W plus 20 telefonów IP po 12W po awarii pojedynczego PSU.',
          a: 'Każdy `C9300-48H` rezerwuje `~278W` na obudowę/wentylatory (`1100W - 822W` wg katalogowego budżetu z jednym zasilaczem), więc dwa przełączniki rezerwują `556W` (`4400W - 556W = 3844W` łącznej puli PoE). W `mode redundant` StackPower rezerwuje jeden największy zasilacz `1100W`, pozostawiając **`2744W` gwarantowanego PoE** (`3844 - 1100`). Wymagane obciążenie końcówek wynosi `(32 × 45W) + (20 × 12W) = 1440W + 240W = 1680W`. Ponieważ `1680W <= 2744W` (zapas `1064W`), para przetrwa awarię dowolnego pojedynczego zasilacza na dwóch torach UPS bez zrzucenia żadnego portu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modelowanie deratingu zasilaczy 115V/230V oraz konfiguracja 4-przełącznikowego StackPower N+1',
        objectives: [
          'Zweryfikować rezerwacje mocy StackPower w trybie Redundant kontra Share oraz zrzucanie PoE według priorytetu.',
          'Przeprowadzić audyt zestawienia materiałowego szafy pod kątem deratingu `115V` kontra `230V` i zgodności PSU `C9300LM`.'
        ],
        steps: [
          'Połącz 2 do 4 przełączników Catalyst 9300 w zamknięty pierścień StackPower (`C9300-SPWR-30CM/150CM`) i sprawdź domyślny tryb `Share` w `show stack-power`.',
          'Skonfiguruj `stack-power stack POD_A_PWR1` z `mode redundant` i potwierdź, że `Reserved Power` wzrósł dokładnie o moc pojedynczego największego PSU.',
          'Przypisz `power inline port priority high` do portów AP i `low` do portów pomocniczych; zweryfikuj `show power inline priority` oraz napięcia znamionowe w `show env power all`.',
          'Zasymuluj odłączenie jednego przewodu zasilającego PSU w laboratorium i potwierdź, że `mode redundant` nie zrzuca żadnego AP, przechodząc czysto w tryb tymczasowy do momentu przywrócenia zasilania.'
        ]
      }
    }
  );
})();
