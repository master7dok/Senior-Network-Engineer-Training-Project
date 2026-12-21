// Batch 5D.2C EVPN Multi-Site, DCI & NDFC Masterclass — Advanced Operations & Troubleshooting Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, EuroForge identifiers, and acronyms in English.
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
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'evpn-multisite-dci-ndfc-masterclass',
    {
      name: 'EVPN Multi-Site, DCI та NDFC: майстер-клас рівня Expert',
      summary:
        'Корпоративна інженерія мультисайтових фабрик VXLAN BGP EVPN на Cisco Nexus 9000 NX-OS 10.4(x) та Nexus Dashboard: Anycast BGW, Inter-Site Networks, політики DCI, оркестрація NDFC, обслуговування GIR та міжсайтова діагностика.'
    },
    {
      name: 'EVPN Multi-Site, DCI i NDFC: kurs mistrzowski poziomu Expert',
      summary:
        'Inżynieria wieloobiektowych fabryk VXLAN BGP EVPN na Cisco Nexus 9000 NX-OS 10.4(x) i Nexus Dashboard: Anycast BGW, sieci Inter-Site Network, polityki DCI, orkiestracja NDFC, utrzymanie GIR oraz diagnostyka międzyośrodkowa.'
    }
  );

  regSub(
    'cisco',
    'ms-advanced-operations',
    {
      name: 'Поглиблена мультисайтова експлуатація та діагностика',
      summary:
        'Мультисайтові операційні базові рівні, телеметрія gNMI/NX-API і кореляція syslog за NTP, аналіз міжсайтових лічильників і захоплення пакетів, видимість маршрутів EVPN Multi-Site, аудит дрейфу, ізоляція хибнозелених збоїв, вибіркові відмови MTU/DCI, перевантаження резервного копіювання, розбіжності контролера й ASIC та управління великими інцидентами.'
    },
    {
      name: 'Zaawansowane operacje wieloobiektowe i diagnostyka',
      summary:
        'Wieloobiektowe linie bazowe, telemetria gNMI/NX-API i korelacja syslog według NTP, analiza liczników międzyośrodkowych oraz przechwytywania pakietów, widoczność tras EVPN Multi-Site, audyt dryfu, izolacja fałszywie zielonych awarii, selektywne usterki MTU/DCI, wysycenie kopii zapasowych, rozbieżności kontrolera i ASIC oraz dowodzenie dużymi incydentami.'
    }
  );

  // =========================================================================
  // 1. ms5d2c-ops-baselines-health-kpis
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-baselines-health-kpis',
    {
      title: 'Промислові мультисайтові операційні базові рівні, аналіз трендів ємності та знімки Golden State',
      designBrief:
        'Сформуйте кількісні базові рівні Golden State між DC-ALPHA, DC-BETA та DR-GAMMA, відстежуйте тренди TCAM/MAC/EVPN на обладнанні NX-OS 10.4(x) та автоматизуйте передзмінні знімки здоровʼя через ND-CLUSTER-01.',
      overview:
        'Усунення деградації мультисайтової фабрики без зафіксованого **Golden State** змушує інженерів вгадувати, чи 18 400 маршрутів EVPN Type-2, 68% заповнення LPM TCAM або 140 мс RTT по DCI до `DR-GAMMA` є симптомом, чи нормою. У середовищі EuroForge (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, `ISN-RS-01/02` і `ND-CLUSTER-01`) зріла експлуатація визначає чіткі **пошарові діапазони KPI**: оптичні запаси DOM андерлею, лічильники RIB/L2RIB/FIB BGP EVPN, стан Anycast VIP проти PIP на BGW та апаратні таблиці (`show hardware capacity`). Поєднання щоденних знімків із пороговими трендами виявляє тихе вичерпання ресурсів—наприклад, зростання `/32` Type-2 у `TENANT-ERP` або скидання черг під час бекапів на `DCI-CARRIER-A`—до виникнення аварії.',
      keyConcepts: [
        {
          term: 'Архітектура мультисайтових знімків Golden State',
          detail: 'Еталонний знімок фіксує детерміновану read-only телеметрію у трьох площинах: (1) Underlay і DCI (`show ip ospf neighbors`, `show bgp ipv4 unicast summary`, оптика DOM), (2) Overlay Control Plane (`show bgp l2vpn evpn summary`, `show nve multisite dci-links`, `show l2route summary`) та (3) ресурси ASIC (`show hardware capacity`, `show system internal forwarding`).'
        },
        {
          term: 'Пороги запасу апаратних таблиць і TCAM',
          detail: 'ASIC Cloud Scale на Nexus 9300/9500 мають жорсткі ліміти для Host (`/32` IPv4 / MAC), LPM (`/24`–`/31` Type-5) та банків ACL/QoS TCAM. Попередження на 70% і критична ескалація на 85% запобігають тихим відмовам інсталяції маршрутів під час масштабування `TENANT-ERP` або `TENANT-OT-WMS`.'
        },
        {
          term: 'Базові рівні завантаження, RTT і мікровсплесків DCI',
          detail: 'Оцінюйте `DCI-CARRIER-A` і `DCI-CARRIER-B` не лише за 5-хвилинними середніми SNMP, а й за 1- та 10-секундними скиданнями вихідних черг, оптичним прийомом (dBm) і базовим RTT (`DC-ALPHA <-> DC-BETA` проти `DC-ALPHA <-> DR-GAMMA`), щоб відрізняти ріст реплікації від перемаршрутизації оператора.'
        },
        {
          term: 'Коридори фонової плинності Control Plane',
          detail: 'Зафіксуйте типові добові темпи оновлень BGP EVPN, лічильники міграцій MAC (`show l2route mac-move`) та коефіцієнт пригнічення ARP (`show ip arp suppression-cache statistics`), щоб петлі міграції ВМ або флапи хостів одразу виділялися.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр збору мультисайтових базових рівнів EuroForge',
          detail:
            'ASCII-схема конвеєра:\n```\n[DC-ALPHA / DC-BETA / DR-GAMMA Leaves, Spines & BGWs] + [ISN-RS-01/02]\n         | (Scheduled NX-API / gNMI / NDFC Pre-Check Snapshots)\n         v\n[ND-CLUSTER-01 (NDFC + NDI)] ---> Golden Baseline Store (T0 / Daily / Pre-Change)\n         |---> Delta Engine: Diffs BGP counts, NVE peers, TCAM %, CRC & Buffer Drops\n         |---> Capacity Forecast: Projects 30/60/90-day Host/LPM/DCI runway\n```'
        },
        {
          title: 'Дисципліна дельти До-Зміни проти Після-Зміни',
          detail:
            'Кожна планова зміна на `ALPHA-BGW-01/02`, `FW-ALPHA-HA` чи `ISN-RS-01/02` спершу порівнює свіжий знімок (`T_pre`) з еталоном Golden State, а потім порівнює `T_post` із `T_pre`. Звірка лише із застарілим місячним знімком маскує поступовий дрейф попередніх змін.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед запуском скриптів збору базового рівня або `show tech-support` на `DC-ALPHA`, `DC-BETA` та `DR-GAMMA` рознесіть вікна опитування CLI/NX-API у часі й обмежте паралельність на сайт, щоб не навантажувати CPU control plane на BGW і колекторах `ND-CLUSTER-01` у пікові години `TENANT-ERP`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Аудит базових KPI є повністю read-only (`show` / telemetry GET); якщо нова підписка телеметрії чи завдання опитування підвищує CPU `nginx`/`telemetry` на Leaf або BGW, вимкніть лише нову підписку (`no subscription`) або призупиніть завдання збору в NDFC, повернувши попередній інтервал.'
        },
        { term: 'Передумова та ризик', title: 'Передумова та ризик', detail: 'Передумова та ризик: синхронізуйте NTP на всіх фабриках і зніміть базові KPI до початку робіт; розбіжність годинників спотворює кореляцію першопричин.' }
      ],
      cliTitles: [
        'Збір Golden-State KPI та ресурсів ASIC на BGW/Leaf у EuroForge (Simulated evidence)',
        'Симульований запис базового знімка NX-API / NDFC KPI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-BGW-01` підтверджує чисті DCI та fabric-лінки, узгоджену кількість маршрутів EVPN (~18.4k у `DC-ALPHA`, `DC-BETA` і `DR-GAMMA`), заповнення LPM/Host нижче 70% і нульову дельту CRC у записі `ND-CLUSTER-01`.',
      comparisonTable: {
        title: 'Коридор мультисайтових операційних KPI EuroForge і пороги ескалації',
        headers: ['Домен KPI', 'Авторитетна перевірка / Метрика', 'Здоровий коридор Golden', 'Поріг Warning / Critical'],
        rows: [
          ['Оптика Underlay і DCI', '`show interface transceiver details`, CRC/input errors', 'Rx у межах DOM-норми; 0 CRC/хв', '> 1 CRC/хв або Rx у межах 2 дБ до Lo-Warn'],
          ['EVPN Control Plane', '`show bgp l2vpn evpn summary`, `show l2route summary`', 'Усі `ISN-RS-01/02` і Spine RR Established; стабільний PfxRcd', 'Раптове падіння > 5% або тривалий `OutQ` > 0'],
          ['Ресурси ASIC', '`show hardware capacity forwarding`', 'Host/MAC/LPM/ACL TCAM < 70%', '70–84% Warning; >= 85% Critical стоп на нові VRF'],
          ['Мікровсплески й втрати DCI', '1s/10s скидання QoS черг і ECN', '0 drop у чергах EF/AF31; < 0.1% BE drop', 'Будь-які drop у чергах DSCP `TENANT-ERP` / control plane'],
          ['Міжсайтова затримка', 'IP SLA / синтетичний зонд `DC-ALPHA <-> DC-BETA / DR-GAMMA`', 'ALPHA-BETA ~4 мс; ALPHA-GAMMA ~18 мс (+/- 1 мс)', 'Стрибок RTT > 25% (перемаршрутизація оптики оператора)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нові підмережі `TENANT-ERP` не пересилають трафік на старішому `GAMMA-LEAF-01`, тоді як `DC-ALPHA` і `DC-BETA` працюють штатно',
          causes: [
            'Заповнення апаратної таблиці LPM/Host на `GAMMA-LEAF-01` непомітно перетнуло 95% через неагреговані зовнішні маршрути BGP у `TENANT-SHARED`.',
            'Через відсутність моніторингу трендів ємності в `ND-CLUSTER-01` ASIC відхилив нові записи FIB, хоча `show bgp l2vpn evpn` лишався зеленим.'
          ],
          resolution: [
            'Порівняйте `show hardware capacity forwarding` на `GAMMA-LEAF-01` з еталоном Golden State для підтвердження вичерпання LPM.',
            'Агрегуйте чи відфільтруйте зайві зовнішні префікси на межі Border, оновіть FIB після падіння заповнення нижче 75% та увімкніть сповіщення NDI.'
          ]
        },
        {
          symptom: 'Місячний звіт показує середнє завантаження `DCI-CARRIER-A` 38%, але сесії сканерів `TENANT-OT-WMS` щоночі рвуться',
          causes: [
            'Пʼятихвилинні середні значення SNMP маскують 150-мілісекундні мікровсплески під час знімків сховища о `23:00`, що переповнюють буфери на `ALPHA-BGW-01`.',
            'Не було базового рівня 1s/10s скидань черг QoS, щоб відокремити середню смугу від миттєвого перевантаження.'
          ],
          resolution: [
            'Увімкніть потокову телеметрію скидань вихідних черг `DCI-CARRIER-A` з інтервалом < 10 с та зафіксуйте піки сплесків.',
            'Застосуйте шейпінг і пріоритезацію QoS для відділення `TENANT-OT-WMS` і `TENANT-ERP` від фонового трафіку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 5-хвилинні графіки SNMP часто приховують перевантаження DCI у мультисайтових фабриках EVPN?',
          a: 'B1-B2: Пʼятихвилинні середні згладжують короткі сплески трафіку, приховуючи втрати пакетів, що шкодять застосункам. Деталі Senior: Сплески реплікації або TCP incast заповнюють буфери 100G за десятки мілісекунд. Усереднений за 300 с двосекундний сплеск майже непомітний у SNMP, натомість 1-секундні лічильники черг gNMI/MDT і `show queuing interface` точно фіксують вікно перевантаження. Уточнення: Які шляхи EuroForge потребують телеметрії черг < 10 с? `DCI-CARRIER-A`, `DCI-CARRIER-B` і транки сервісної вставки `FW-ALPHA-HA`/`FW-BETA-HA`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що має входити до мінімального, але авторитетного мультисайтового знімка Golden State перед зміною на BGW?',
          a: 'B1-B2: Збережіть лічильники BGP EVPN, стан пірів NVE і DCI-лінків, ресурси обладнання та лічильники помилок інтерфейсів до редагування конфігу. Деталі Senior: На `ALPHA-BGW-01/02` зафіксуйте `show nve multisite dci-links`, `show nve multisite fabric-links`, `show bgp l2vpn evpn summary`, `show l2route summary`, `show hardware capacity forwarding` і `show interface counters errors` із синхронізованими UTC-мітками. Це дозволяє миттєво розмежувати втрату control plane, вичерпання ASIC та оптичні помилки. Уточнення: Чому порівнювати після зміни з `T_pre`, а не з місячним еталоном? Попередні схвалені зміни спотворюють старі знімки.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як `show bgp l2vpn evpn` може показувати повну збіжність маршрутів, коли Leaf скидає пакети для нової підмережі `TENANT-ERP`?',
          a: 'B1-B2: BGP у control plane може тримати маршрут, навіть якщо апаратна таблиця комутатора переповнена й не може його записати. Деталі Senior: Коли Host або LPM TCAM на Nexus 9300 досягає 100%, MP-BGP продовжує приймати маршрути Type-2/Type-5 у RIB, але інсталяція ULIB/FIB тихо відхиляється (`show forwarding route` не містить префікса). Відстеження `show hardware capacity forwarding` проти порогів 70%/85% запобігає цьому розриву. Уточнення: Яка команда NX-OS підтверджує запис префікса у ASIC FIB? `show forwarding ipv4 route <prefix> vrf <tenant>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Спроєктуйте політику управління трендами ємності для EuroForge за умови подвоєння щільності ВМ у `TENANT-ERP`, `TENANT-OT-WMS` та `TENANT-SHARED` за 12 місяців.',
          a: 'B1-B2: Щомісяця відстежуйте ріст MAC, хостів, LPM і смуги DCI та реагуйте задовго до лімітів обладнання. Деталі Senior: Збирайте щоденні знімки gNMI/NDFC у `ND-CLUSTER-01`, будуйте 30/90-денні прогнози за моделлю ASIC кожного Leaf, запровадьте жорсткий поріг 75% VRF/LPM у шаблонах NDFC та перевіряйте запас аварійного перемикання `DR-GAMMA` з розрахунком на повну міграцію активного навантаження з `DC-ALPHA`. Додайте щоквартальний аудит агрегації Type-5 на `FW-ALPHA-HA`/`FW-BETA-HA`. Уточнення: Чому розмір `DR-GAMMA` рахують за відмовою `DC-ALPHA`, а не за звичайним навантаженням? При евакуації сайту 100% хост-маршрутів і трафіку `TENANT-ERP` лягають на BGW `DR-GAMMA` одночасно.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Формування та порівняння мультисайтового знімка Golden Baseline',
        objectives: [
          'Зібрати узгоджений контрольний перелік рівнів 1–13 на `ALPHA-BGW-01`, `BETA-BGW-01` і `ISN-RS-01`',
          'Оцінити запас TCAM/LPM та виявити приховане насичення, замасковане 5-хвилинними середніми SNMP'
        ],
        steps: [
          'Зафіксуйте виводи `show hardware capacity forwarding`, `show bgp l2vpn evpn summary` та `show nve multisite dci-links` як базовий рівень `T0` для всіх трьох сайтів EuroForge.',
          'Змоделюйте додавання 4 000 зовнішніх `/24` Type-5 префіксів у `TENANT-SHARED` та оцініть дельту відсотка LPM і `show l2route summary`.',
          'Задокументуйте пороги попередження (70%) й критичної ескалації (85%) та гейти знімків до/після зміни в операційному runbook.'
        ]
      }
    },
    {
      title: 'Produkcyjne wieloobiektowe linie bazowe, analiza trendów pojemności i migawki Golden State',
      designBrief:
        'Ustanów ilościowe linie bazowe Golden State między DC-ALPHA, DC-BETA i DR-GAMMA, śledź trendy skali TCAM/MAC/EVPN w sprzęcie NX-OS 10.4(x) oraz automatyzuj migawki kondycji przed zmianami przez ND-CLUSTER-01.',
      overview:
        'Diagnostyka zdegradowanej fabryki wieloobiektowej bez zarejestrowanego **Golden State** zmusza inżynierów do zgadywania, czy 18 400 tras EVPN Type-2, 68% zajętości LPM TCAM lub 140 ms RTT przez DCI do `DR-GAMMA` to symptom awarii, czy stan normalny. W środowisku EuroForge (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`, `ISN-RS-01/02` oraz `ND-CLUSTER-01`) dojrzałe operacje definiują jawne **warstwowe progi KPI**: marginesy optyki DOM w underlay, liczniki RIB/L2RIB/FIB BGP EVPN, stan Anycast VIP vs PIP na BGW i tablice sprzętowe (`show hardware capacity`). Połączenie codziennych migawek z trendami progowymi wykrywa ciche wyczerpywanie zasobów—takie jak wzrost `/32` Type-2 w `TENANT-ERP` lub zrzuty kolejek kopii zapasowych na `DCI-CARRIER-A`—zanim dojdzie do przestoju.',
      keyConcepts: [
        {
          term: 'Architektura wieloobiektowych migawek Golden State',
          detail: 'Migawka referencyjna rejestruje deterministyczną telemetrię read-only w trzech płaszczyznach: (1) Underlay i DCI (`show ip ospf neighbors`, `show bgp ipv4 unicast summary`, DOM), (2) Overlay Control Plane (`show bgp l2vpn evpn summary`, `show nve multisite dci-links`, `show l2route summary`) oraz (3) zasoby ASIC (`show hardware capacity`, `show system internal forwarding`).'
        },
        {
          term: 'Progi zapasu tablic sprzętowych i TCAM',
          detail: 'Układy Cloud Scale ASIC na Nexus 9300/9500 narzucają twarde limity dla banków Host (`/32` IPv4 / MAC), LPM (`/24`–`/31` Type-5) i ACL/QoS TCAM. Ostrzeżenia przy 70% i alarmy krytyczne przy 85% zapobiegają cichym błędom instalacji tras podczas skalowania `TENANT-ERP` czy `TENANT-OT-WMS`.'
        },
        {
          term: 'Linie bazowe obciążenia, RTT i mikrowybuchów DCI',
          detail: 'Monitoruj `DCI-CARRIER-A` i `DCI-CARRIER-B` nie tylko 5-minutowymi średnimi SNMP, lecz także 1- i 10-sekundowymi zrzutami kolejek wyjściowych, mocą odbioru optycznego (dBm) i bazowym RTT (`DC-ALPHA <-> DC-BETA` vs `DC-ALPHA <-> DR-GAMMA`), by odróżnić wzrost replikacji od zmian trasy operatora.'
        },
        {
          term: 'Korytarze stabilności Control Plane',
          detail: 'Zapisz normalne dobowe tempo aktualizacji BGP EVPN, liczniki migracji MAC (`show l2route mac-move`) i współczynnik tłumienia ARP (`show ip arp suppression-cache statistics`), aby pętle migracji VM lub niestabilność hostów były natychmiast widoczne.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok zbierania wieloobiektowych linii bazowych EuroForge',
          detail:
            'Schemat ASCII potoku:\n```\n[DC-ALPHA / DC-BETA / DR-GAMMA Leaves, Spines & BGWs] + [ISN-RS-01/02]\n         | (Scheduled NX-API / gNMI / NDFC Pre-Check Snapshots)\n         v\n[ND-CLUSTER-01 (NDFC + NDI)] ---> Golden Baseline Store (T0 / Daily / Pre-Change)\n         |---> Delta Engine: Diffs BGP counts, NVE peers, TCAM %, CRC & Buffer Drops\n         |---> Capacity Forecast: Projects 30/60/90-day Host/LPM/DCI runway\n```'
        },
        {
          title: 'Dyscyplina różnicowania Przed-Zmianą vs Po-Zmianie',
          detail:
            'Każda planowana zmiana na `ALPHA-BGW-01/02`, `FW-ALPHA-HA` czy `ISN-RS-01/02` najpierw porównuje świeżą migawkę (`T_pre`) z bazą Golden State, a następnie porównuje `T_post` z `T_pre`. Porównywanie wyłącznie ze starą miesięczną bazą maskuje wcześniejszy dryf.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed uruchomieniem skryptów zbierających linię bazową lub `show tech-support` w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA` rozłóż w czasie okna odpytywania CLI/NX-API i ogranicz współbieżność na obiekt, aby nie przeciążyć CPU płaszczyzny sterowania BGW oraz kolektorów `ND-CLUSTER-01` w godzinach szczytu `TENANT-ERP`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Audyt linii bazowych KPI jest w pełni read-only (`show` / telemetry GET); jeśli nowa subskrypcja telemetrii lub zadanie odpytujące podnosi CPU `nginx`/`telemetry` na Leaf lub BGW, wyłącz wyłącznie nową subskrypcję (`no subscription`) lub wstrzymaj zadanie NDFC, przywracając poprzedni interwał.'
        },
        { term: 'Warunek wstępny i ryzyko', title: 'Warunek wstępny i ryzyko', detail: 'Warunek wstępny i ryzyko: zsynchronizuj NTP we wszystkich fabrykach i zapisz bazowe KPI przed pracami; rozbieżność zegarów zniekształca korelację przyczyn źródłowych.' }
      ],
      cliTitles: [
        'Zbieranie KPI Golden-State i zasobów ASIC na BGW/Leaf w EuroForge (Simulated evidence)',
        'Symulowany rekord migawki KPI NX-API / NDFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-BGW-01` potwierdza czyste łącza DCI i fabric, spójną liczbę tras EVPN (~18.4k w `DC-ALPHA`, `DC-BETA` i `DR-GAMMA`), zajętość LPM/Host poniżej 70% oraz zerową deltę CRC w rekordzie `ND-CLUSTER-01`.',
      comparisonTable: {
        title: 'Korytarz wieloobiektowych KPI operacyjnych EuroForge i progi eskalacji',
        headers: ['Domena KPI', 'Autorytatywny pomiar / Metryka', 'Zdrowy zakres Golden', 'Próg Warning / Critical'],
        rows: [
          ['Optyka Underlay i DCI', '`show interface transceiver details`, błędy CRC/input', 'Rx w normie DOM; 0 CRC/min', '> 1 CRC/min lub Rx w promieniu 2 dB od Lo-Warn'],
          ['EVPN Control Plane', '`show bgp l2vpn evpn summary`, `show l2route summary`', 'Wszystkie `ISN-RS-01/02` i Spine RR Established; stabilne PfxRcd', 'Nagły spadek tras > 5% lub ciągłe `OutQ` > 0'],
          ['Skala sprzętowa ASIC', '`show hardware capacity forwarding`', 'Host/MAC/LPM/ACL TCAM < 70%', '70–84% Warning; >= 85% Critical blokada nowych VRF'],
          ['Mikrowybuchy i straty DCI', '1s/10s zrzuty kolejek QoS i ECN', '0 drop w kolejkach EF/AF31; < 0.1% BE drop', 'Jakikolwiek drop w kolejkach DSCP `TENANT-ERP` / control plane'],
          ['Opóźnienie międzyośrodkowe', 'IP SLA / sonda `DC-ALPHA <-> DC-BETA / DR-GAMMA`', 'ALPHA-BETA ~4 ms; ALPHA-GAMMA ~18 ms (+/- 1 ms)', 'Skok RTT > 25% wskazujący zmianę trasy operatora']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo dodane podsieci `TENANT-ERP` nie przekazują ruchu na starszym `GAMMA-LEAF-01`, podczas gdy `DC-ALPHA` i `DC-BETA` działają poprawnie',
          causes: [
            'Zajętość sprzętowej tablicy LPM/Host na `GAMMA-LEAF-01` po cichu przekroczyła 95% z powodu niesumaryzowanych tras zewnętrznych BGP w `TENANT-SHARED`.',
            'Z powodu braku monitoringu trendów pojemności w `ND-CLUSTER-01` układ ASIC odrzucił nowe wpisy FIB mimo zielonego `show bgp l2vpn evpn`.'
          ],
          resolution: [
            'Porównaj `show hardware capacity forwarding` na `GAMMA-LEAF-01` z linią bazową Golden State, aby potwierdzić wyczerpanie LPM.',
            'Zsumaryzuj lub odfiltruj zbędne prefiksy zewnętrzne na granicy Border, odśwież FIB po spadku zajętości poniżej 75% i włącz alerty NDI.'
          ]
        },
        {
          symptom: 'Raport miesięczny pokazuje średnie obciążenie `DCI-CARRIER-A` na poziomie 38%, lecz sesje skanerów `TENANT-OT-WMS` zrywają się co noc',
          causes: [
            'Pięciominutowe średnie SNMP ukrywają 150-milisekundowe mikrowybuchy podczas nocnych migawek pamięci masowej o `23:00`, które przepełniają bufory na `ALPHA-BGW-01`.',
            'Brakowało 1s/10s linii bazowej zrzutów kolejek QoS oddzielającej średnie pasmo od chwilowego nasycenia.'
          ],
          resolution: [
            'Włącz strumieniową telemetrię liczników zrzutów kolejek wyjściowych `DCI-CARRIER-A` z interwałem < 10 s i zmierz szczyty wybuchów.',
            'Wdróż kształtowanie ruchu i priorytetyzację QoS oddzielającą `TENANT-OT-WMS` i `TENANT-ERP` od ruchu masowego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 5-minutowe wykresy SNMP często przegapiają przeciążenia DCI w wieloobiektowych fabrykach EVPN?',
          a: 'B1-B2: Pięciominutowe średnie wygładzają krótkie skoki ruchu, ukrywając straty pakietów szkodzące aplikacjom. Szczegóły Senior: Wybuchy replikacji lub TCP incast zapełniają bufory 100G w dziesiątkach milisekund. Uśredniony przez 300 s dwusekundowy skok jest ledwo widoczny w SNMP, natomiast 1-sekundowe liczniki gNMI/MDT oraz `show queuing interface` precyzyjnie pokazują okno przeciążenia. Uzupełnienie: Które ścieżki EuroForge wymagają telemetrii kolejek < 10 s? `DCI-CARRIER-A`, `DCI-CARRIER-B` oraz łącza serwisowe `FW-ALPHA-HA`/`FW-BETA-HA`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co powinno znaleźć się w minimalnej, ale autorytatywnej wieloobiektowej migawce Golden State przed zmianą na BGW?',
          a: 'B1-B2: Zarejestruj liczniki BGP EVPN, stan peerów NVE i łączy DCI, zasoby sprzętowe oraz liczniki błędów interfejsów przed edycją konfiguracji. Szczegóły Senior: Na `ALPHA-BGW-01/02` zbierz `show nve multisite dci-links`, `show nve multisite fabric-links`, `show bgp l2vpn evpn summary`, `show l2route summary`, `show hardware capacity forwarding` oraz `show interface counters errors` ze zsynchronizowanymi znacznikami UTC. Pozwala to natychmiast oddzielić utratę control plane od wyczerpania ASIC i błędów optyki. Uzupełnienie: Dlaczego porównywać stan po zmianie z `T_pre` zamiast z 30-dniową bazą? Wcześniejsze zatwierdzone zmiany zniekształcają stare migawki.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób `show bgp l2vpn evpn` może wykazywać pełną konwergencję tras, podczas gdy Leaf gubi pakiety dla nowej podsieci `TENANT-ERP`?',
          a: 'B1-B2: Płaszczyzna sterowania BGP może trzymać trasę nawet wtedy, gdy tablica sprzętowa przełącznika jest pełna i nie może jej zainstalować. Szczegóły Senior: Gdy Host lub LPM TCAM na Nexus 9300 osiągnie 100%, MP-BGP nadal przyjmuje trasy Type-2/Type-5 do RIB, lecz instalacja ULIB/FIB po cichu zawodzi (brak prefiksu w `show forwarding route`). Śledzenie `show hardware capacity forwarding` względem progów 70%/85% zapobiega tej rozbieżności. Uzupełnienie: Która komenda NX-OS potwierdza wpis w ASIC FIB? `show forwarding ipv4 route <prefix> vrf <tenant>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Zaprojektuj politykę zarządzania trendami pojemności dla EuroForge przy podwojeniu gęstości VM w `TENANT-ERP`, `TENANT-OT-WMS` i `TENANT-SHARED` w ciągu 12 miesięcy.',
          a: 'B1-B2: Śledź co miesiąc przyrost MAC, hostów, LPM i pasma DCI, reagując znacznie przed osiągnięciem limitów sprzętu. Szczegóły Senior: Zbieraj codzienne migawki gNMI/NDFC do `ND-CLUSTER-01`, obliczaj prognozy 30/90-dniowe per profil ASIC Leafów, wprowadź twardą bramkę 75% VRF/LPM w szablonach NDFC i weryfikuj zapas `DR-GAMMA` dla pełnej ewakuacji aktywnego ruchu z `DC-ALPHA`. Dodaj kwartalny audyt sumaryzacji Type-5 na granicach `FW-ALPHA-HA`/`FW-BETA-HA`. Uzupełnienie: Dlaczego wymiarować `DR-GAMMA` pod awarię `DC-ALPHA`, a nie ruch normalny? Ewakuacja ośrodka przenosi jednocześnie 100% tras hostów i ruchu `TENANT-ERP` na BGW `DR-GAMMA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Tworzenie i porównywanie wieloobiektowej migawki Golden Baseline',
        objectives: [
          'Zebrać spójną listę kontrolną warstw 1–13 na `ALPHA-BGW-01`, `BETA-BGW-01` i `ISN-RS-01`',
          'Obliczyć zapas TCAM/LPM oraz wykryć ciche nasycenie maskowane przez 5-minutowe średnie SNMP'
        ],
        steps: [
          'Zapisz wyniki `show hardware capacity forwarding`, `show bgp l2vpn evpn summary` i `show nve multisite dci-links` jako linię bazową `T0` dla wszystkich trzech ośrodków EuroForge.',
          'Zasymuluj dodanie 4000 zewnętrznych prefiksów `/24` Type-5 do `TENANT-SHARED` i oceń przyrost procentowy LPM oraz `show l2route summary`.',
          'Udokumentuj progi ostrzeżeń (70%) i alarmów krytycznych (85%) oraz bramki migawek przed/po zmianie w runbooku operacyjnym.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. ms5d2c-ops-telemetry-syslog-ntp
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-telemetry-syslog-ntp',
    {
      title: 'Потокова телеметрія (gNMI/NX-API), кореляція Syslog, точний час NTP та потоки подій контролера',
      designBrief:
        'Побудуйте субсекундну спостережуваність у EuroForge за допомогою NX-OS 10.4(x) Model-Driven Telemetry (gNMI/gRPC), NX-API, структурованого RFC 5424 syslog, суворого NTP Stratum-1/2 і потоків подій ND-CLUSTER-01.',
      overview:
        'Кореляція міжсайтового мікрозбою між `DC-ALPHA`, `ISN-RS-01` і `DC-BETA` неможлива, якщо `ALPHA-BGW-01` пише логи в локальному часовому поясі без мілісекунд, а `BETA-LEAF-02` відстає на 14 секунд від UTC. Сучасна експлуатація NX-OS 10.4(x) поєднує **Model-Driven Telemetry (MDT)** через gNMI/gRPC dial-out і dial-in, **NX-API REST/JSON-RPC** для миттєвих знімків стану, структурований **RFC 5424 syslog** із мілісекундами та потоки подій **Nexus Dashboard Insights (`ND-CLUSTER-01`)**. Точна синхронізація **NTP** (RFC 5905) на кожному Leaf, Spine, BGW, маршрутному сервері ISN та NGFW перетворює розрізнені логи на єдину причинно-наслідкову хронологію.',
      keyConcepts: [
        {
          term: 'Model-Driven Telemetry (gNMI / gRPC Dial-Out та Dial-In)',
          detail: 'На відміну від періодичних опитувань SNMP MIB, `feature telemetry` у NX-OS 10.4(x) транслює структуровані шляхи DME/YANG (`sys/bgp`, `sys/eps/epId-1`, `sys/intf/phys-*`) у GPB чи JSON поверх gRPC що 1–10 с або за тригером `on-change` на колектори `ND-CLUSTER-01`.'
        },
        {
          term: 'Мілісекундна точність NTP і дисципліна часових поясів',
          detail: 'Кожен вузол `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` та `ISN-RS-01/02` має синхронізуватися з резервованими NTP-серверами (`10.200.10.20`, `10.200.10.21`) у `VRF management` із `clock timezone UTC 0 0` та `logging timestamp milliseconds`, щоб флапи BGP, таймаути BFD і скидання NGFW збігалися до мілісекунди.'
        },
        {
          term: 'Потоки подій On-Change проти періодичних сенсорів',
          detail: 'Застосовуйте підписки **on-change** для змін станів (BGP, піри NVE, статус інтерфейсів, переміщення MAC) та **періодичні** підписки (5–10 с) для лічильників (скидання черг, дельти CRC, CPU/TCAM), щоб не перевантажувати колектори й не втрачати сплески.'
        },
        {
          term: 'Кореляція Syslog і журналу подій контролера NDI',
          detail: 'Зіставлення syslog NX-OS (`%BGP-5-ADJCHANGE`, `%BFD-5-SESSION_STATE_DOWN`, `%NVE-5-PEER_STATE`) із журналом розгортань NDFC на `ND-CLUSTER-01` одразу показує, чи спричинив збій шаблон контролера, лінк оператора або ручне редагування CLI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Єдина архітектура телеметрії, Syslog і NTP у EuroForge',
          detail:
            'ASCII-архітектура спостережуваності:\n```\n[ALPHA/BETA/GAMMA Leaves, Spines, BGWs] + [ISN-RS-01/02] + [FW-ALPHA/BETA-HA]\n   |-- NTP (UDP 123, UTC msec) <-------- [NTP Core 10.200.10.20 / .21]\n   |-- gRPC MDT / gNMI (TCP 50004) ----> [ND-CLUSTER-01 NDI Collector 10.200.10.60]\n   |-- RFC 5424 Syslog (msec UTC) -----> [Central SIEM + NDI Log Correlator]\n   |-- NDFC Audit Stream --------------> [Change vs Fault Correlation Timeline]\n```'
        },
        {
          title: 'Узгодженість VRF керування та source-interface',
          detail:
            'Привʼязуйте призначення NTP, syslog і dial-out телеметрії до `use-vrf management` (`mgmt0`) або виділеного loopback однаково на всіх сайтах. Змішування in-band `default` VRF для syslog з OOB `management` для gNMI створює сліпі зони саме під час аварій андерлею чи DCI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розгортайте агресивні 1-секундні dial-out підписки телеметрії на широкі піддерева DME (`depth unbounded` на повних таблицях RIB/MAC) на робочих Leaf або BGW без перевірки пропускної здатності колектора та CPU процесу `telemetry`; надмірні підписки накопичують черги й скидають GPB-повідомлення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною конфігурації телеметрії зніміть `checkpoint pre-telemetry` і протестуйте нові сенсорні групи на одному канарейковому Leaf (`ALPHA-LEAF-01`). У разі зростання CPU чи відставання колектора видаліть лише нову `subscription` (`no subscription 610`) без впливу на BGP/NVE.'
        }
      ],
      cliTitles: [
        'Налаштування UTC NTP із мілісекундами, Syslog і MDT телеметрії у NX-OS 10.4(x) (Simulated evidence)',
        'Перевірка корельованих міжсайтових логів Syslog і стану транспорту телеметрії (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ntp peer-status` підтверджує субмілісекундну синхронізацію між сайтами, `show telemetry transport` показує активну сесію gRPC/GPB до `ND-CLUSTER-01`, а UTC syslog із мілісекундами відтворює 17 мс поширення від втрати BFD на `ALPHA-BGW-01` до відкликання маршрутів на `BETA-BGW-01`.',
      comparisonTable: {
        title: 'Механізми мультисайтової спостережуваності у NX-OS 10.4(x) і Nexus Dashboard',
        headers: ['Площина телеметрії', 'Транспорт / Протокол', 'Періодичність / Тригер', 'Основне операційне призначення'],
        rows: [
          ['Model-Driven Telemetry (Dial-Out)', 'gRPC / GPB або JSON', 'Інтервал 5–10 с або on-change', 'Безперервний потік KPI інтерфейсів, черг, BGP і NVE у `ND-CLUSTER-01`'],
          ['gNMI Dial-In', 'gRPC / Protobuf (TLS)', 'За запитом / потокова підписка', 'Запити з боку колектора та точкові перевірки автоматизації'],
          ['NX-API REST / JSON-RPC', 'HTTPS (`POST /ins`)', 'За запитом / до і після змін', 'Структуровані знімки CLI/DME для порівняння Golden State'],
          ['Syslog (RFC 5424 / msec UTC)', 'UDP/TCP 514 або TLS 6514', 'Подієвий (миттєвий)', 'Відновлення причинності між `DC-ALPHA`, `ISN-RS-01`, `DC-BETA` і `FW-ALPHA-HA`'],
          ['SNMPv3 опитування / пастки', 'UDP 161/162', 'Опитування кожні 60–300 с', 'Базовий резерв для апаратних датчиків; недостатній для мікровсплесків']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Часова шкала NDI на `ND-CLUSTER-01` показує, що `BETA-BGW-01` відкликав маршрути за 8 секунд ДО того, як `ALPHA-BGW-01` зафіксував флап інтерфейсу',
          causes: [
            'На `ALPHA-BGW-01` бракувало `clock timezone UTC 0 0` або `ntp server` вказував у `default` VRF замість `use-vrf management`, що спричинило зсув годинника.',
            'Без синхронізованого NTP (`Reach 377`) та `logging timestamp milliseconds` кореляція перевертає причину та наслідок.'
          ],
          resolution: [
            'Уніфікуйте `clock timezone UTC 0 0`, `ntp server ... use-vrf management` і `logging timestamp milliseconds` у всіх фабриках EuroForge.',
            'Перевіряйте відхилення < 5 мс у `show ntp peer-status` на кожному Leaf, Spine, BGW, ISN і міжмережевому екрані.'
          ]
        },
        {
          symptom: 'Сесія gRPC телеметрії на `ALPHA-LEAF-02` періодично розривається під час сплесків `TENANT-ERP`, залишаючи прогалини у графіках NDI',
          causes: [
            '`destination-profile` телеметрії було привʼязано до in-band `default` VRF на завантаженому лінку замість `use-vrf management`, або група сенсорів запитувала `depth unbounded` на великій таблиці BGP.',
            'Зворотний тиск TCP на `mgmt0` змусив агент телеметрії NX-OS скидати буферизовані кадри GPB.'
          ],
          resolution: [
            'Обмежте шляхи сенсорів цільовими піддеревами DME (`depth 1`) і розділіть подієві підписки on-change та 10-секундні лічильники.',
            'Закріпіть `use-vrf management` у `destination-profile` та перевірте відсутність `Dropped` у `show telemetry transport`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому всі мультисайтові комутатори Nexus мають вести журнали у UTC з мілісекундами та синхронним NTP замість локального часу майданчика?',
          a: 'B1-B2: Різні часові пояси чи розсинхронізовані годинники унеможливлюють визначення того, який сайт відмовив першим. Деталі Senior: Коли `DC-ALPHA` (CET), `DR-GAMMA` (GMT) і `ND-CLUSTER-01` (UTC) фіксують флап EVPN Multi-Site, зміщення навіть на 1 секунду руйнує порядок між BFD Down, відкликанням BGP і перемиканням NGFW. `clock timezone UTC 0 0`, `logging timestamp milliseconds` і Stratum-2 NTP (`Reach 377`) утримують кореляцію в межах одиниць мілісекунд. Уточнення: Що станеться, якщо NTP вказано у `default` VRF на Leaf із доступом лише через `mgmt0`? NTP залишиться несинхронізованим (`Reach 0`) без `use-vrf management`.',
          difficulty: 'Foundation'
        },
        {
          q: 'У чому операційна різниця між потоковою телеметрією gNMI dial-out і знімками NX-API REST у NX-OS 10.4(x)?',
          a: 'B1-B2: Телеметрія безперервно транслює живі оновлення, тоді як NX-API виконує точкові запити стану за вимогою. Деталі Senior: Model-Driven Telemetry безперервно надсилає оновлення DME/YANG через gRPC/GPB (періодично або `on-change`) до `ND-CLUSTER-01` для виявлення трендів і аномалій. NX-API REST/JSON-RPC працює за моделлю запит-відповідь для порівняння еталонів до/після змін. Уточнення: Чому слід уникати `depth unbounded` на динамічних таблицях BGP із кроком 1 с? Це навантажує CPU комутатора і перевантажує колектор.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як запобігти сліпим зонам телеметрії та syslog під час серйозної аварії DCI або андерлею Spine-Leaf?',
          a: 'B1-B2: Надсилайте логи й телеметрію через окрему мережу керування (`mgmt0`), щоб збої data plane не блокували моніторинг. Деталі Senior: У EuroForge привʼязка `telemetry destination-profile use-vrf management`, `logging server ... use-vrf management` і `ntp ... use-vrf management` ізолює спостережуваність на виділених OOB-комутаторах. Для додаткової надійності підтримуйте резервні колектори, щоб щонайменше одна площина телеметрії пережила інцидент. Уточнення: Що перевірити, якщо `show telemetry transport` показує `Reconnecting`? Досяжність у `use-vrf management`, правила NGFW для TCP 50004 і валідність TLS-сертифікатів.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час періодичного сповільнення `TENANT-ERP` між `DC-ALPHA` і `DC-BETA` syslog чистий, але користувачі скаржаться на 3-секундні зависання щогодини. Як адаптувати телеметрію?',
          a: 'B1-B2: Syslog фіксує лише зміни станів лінків чи пірів, тому для виявлення сплесків трафіку потрібна високочастотна телеметрія лічильників і черг. Деталі Senior: Додайте 1–5-секундні MDT-підписки на скидання вихідних черг QoS, кадри паузи, піки `DCI-CARRIER-A/B` і `on-change` DME-шляхи переміщення MAC (`show l2route mac-move`), зіставлені з логами таблиці сесій `FW-ALPHA-HA`. Мілісекундна кореляція із трасами застосунку виявить короткі перевантаження чи L2-флуд без падіння портів. Уточнення: Чому після ізоляції варто зменшити 1-секундні сенсори? Це зберігає місце колектора та запас CPU.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кореляція міжсайтових подій BFD і EVPN через UTC Syslog і gNMI',
        objectives: [
          'Перевірити синхронізацію NTP < 5 мс і UTC-логування з мілісекундами на двох сайтах та ISN',
          'Підтвердити роботу транспорту gRPC і відстежити послідовність подій на `ALPHA-BGW-01`, `ISN-RS-01` і `BETA-BGW-01`'
        ],
        steps: [
          'Перевірте `show ntp peer-status` і `show running-config | include logging|ntp|clock` на `ALPHA-BGW-01`, `ISN-RS-01` і `BETA-BGW-01`.',
          'Увімкніть `feature telemetry` з обмеженою групою сенсорів `sys/bgp` та `sys/eps` на `10.200.10.60:50004` (`use-vrf management`) і перевірте `show telemetry transport`.',
          'Змоделюйте контрольований зрив таймера BFD на `DCI-CARRIER-A` та відтворіть мілісекундну хронологію на всіх трьох вузлах.'
        ]
      }
    },
    {
      title: 'Telemetria strumieniowa (gNMI/NX-API), korelacja Syslog, precyzyjny czas NTP i strumienie zdarzeń kontrolera',
      designBrief:
        'Zbuduj subsekundową obserwowalność w EuroForge za pomocą NX-OS 10.4(x) Model-Driven Telemetry (gNMI/gRPC), NX-API, ustrukturyzowanego syslog RFC 5424, ścisłej dyscypliny NTP Stratum-1/2 i strumieni zdarzeń ND-CLUSTER-01.',
      overview:
        'Korelacja międzyośrodkowej mikroawarii między `DC-ALPHA`, `ISN-RS-01` i `DC-BETA` jest niemożliwa, jeśli `ALPHA-BGW-01` loguje w czasie lokalnym bez milisekund, a `BETA-LEAF-02` spóźnia się o 14 sekund względem UTC. Nowoczesna eksploatacja NX-OS 10.4(x) łączy **Model-Driven Telemetry (MDT)** przez gNMI/gRPC dial-out i dial-in, **NX-API REST/JSON-RPC** do migawek stanu na żądanie, ustrukturyzowany **RFC 5424 syslog** z milisekundami oraz strumienie zdarzeń **Nexus Dashboard Insights (`ND-CLUSTER-01`)**. Precyzyjna synchronizacja **NTP** (RFC 5905) na każdym Leafie, Spinie, BGW, serwerze tras ISN i zaporze zmienia rozproszone logi w spójną oś czasu.',
      keyConcepts: [
        {
          term: 'Model-Driven Telemetry (gNMI / gRPC Dial-Out i Dial-In)',
          detail: 'W przeciwieństwie do okresowych odpytań SNMP MIB, `feature telemetry` w NX-OS 10.4(x) strumieniuje ścieżki DME/YANG (`sys/bgp`, `sys/eps/epId-1`, `sys/intf/phys-*`) w GPB lub JSON przez gRPC co 1–10 s lub w trybie `on-change` do kolektorów `ND-CLUSTER-01`.'
        },
        {
          term: 'Milisekundowa dokładność NTP i dyscyplina strefy czasowej',
          detail: 'Każdy węzeł w `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` i `ISN-RS-01/02` musi synchronizować się z redundantnymi serwerami NTP (`10.200.10.20`, `10.200.10.21`) w `VRF management` z `clock timezone UTC 0 0` i `logging timestamp milliseconds`, aby zdarzenia BGP, BFD i zapór zgadzały się co do milisekundy.'
        },
        {
          term: 'Strumienie On-Change vs okresowe sensory liczników',
          detail: 'Używaj subskrypcji **on-change** dla zmian stanów (BGP, peery NVE, stan interfejsów, ruchy MAC) oraz **okresowych** (5–10 s) dla liczników (zrzuty kolejek, przyrosty CRC, CPU/TCAM), aby nie przepełniać kolektorów i nie tracić skoków.'
        },
        {
          term: 'Korelacja Syslog i dziennika zdarzeń kontrolera NDI',
          detail: 'Zestawienie syslog NX-OS (`%BGP-5-ADJCHANGE`, `%BFD-5-SESSION_STATE_DOWN`, `%NVE-5-PEER_STATE`) z dziennikiem wdrożeń NDFC na `ND-CLUSTER-01` natychmiast ujawnia, czy usterka wynikła z szablonu kontrolera, łącza operatora czy ręcznej edycji CLI.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zunifikowana architektura telemetrii, Syslog i NTP w EuroForge',
          detail:
            'Schemat ASCII obserwowalności:\n```\n[ALPHA/BETA/GAMMA Leaves, Spines, BGWs] + [ISN-RS-01/02] + [FW-ALPHA/BETA-HA]\n   |-- NTP (UDP 123, UTC msec) <-------- [NTP Core 10.200.10.20 / .21]\n   |-- gRPC MDT / gNMI (TCP 50004) ----> [ND-CLUSTER-01 NDI Collector 10.200.10.60]\n   |-- RFC 5424 Syslog (msec UTC) -----> [Central SIEM + NDI Log Correlator]\n   |-- NDFC Audit Stream --------------> [Change vs Fault Correlation Timeline]\n```'
        },
        {
          title: 'Spójność VRF zarządzania i source-interface',
          detail:
            'Przypnij cele NTP, syslog i telemetrii dial-out do `use-vrf management` (`mgmt0`) lub dedykowanego loopbacku spójnie we wszystkich ośrodkach. Mieszanie pasmowego `default` VRF dla syslog z OOB `management` dla gNMI tworzy martwe pola właśnie podczas awarii underlay lub DCI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj agresywnych 1-sekundowych subskrypcji telemetrii dial-out na szerokie poddrzewa DME (`depth unbounded` na pełnych tablicach RIB/MAC) na produkcyjnych Leafach lub BGW bez weryfikacji wydajności kolektora i CPU procesu `telemetry`; zbyt duże subskrypcje kolejkuje się i gubi komunikaty GPB.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zmianami telemetrii utwórz `checkpoint pre-telemetry` i przypisz nowe grupy sensorów najpierw do pojedynczego przełącznika kanarkowego (`ALPHA-LEAF-01`). Jeśli CPU lub opóźnienie kolektora wzrośnie, usuń tylko nową `subscription` (`no subscription 610`) bez wpływu na przekazywanie BGP/NVE.'
        }
      ],
      cliTitles: [
        'Konfiguracja NTP UTC z milisekundami, Syslog i telemetrii MDT w NX-OS 10.4(x) (Simulated evidence)',
        'Weryfikacja skorelowanych logów Syslog i stanu transportu telemetrii między ośrodkami (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ntp peer-status` potwierdza submilisekundową synchronizację między ośrodkami, `show telemetry transport` wykazuje aktywną sesję gRPC/GPB do `ND-CLUSTER-01`, a syslog UTC z milisekundami odtwarza dokładną propagację 17 ms od utraty BFD na `ALPHA-BGW-01` do wycofania tras na `BETA-BGW-01`.',
      comparisonTable: {
        title: 'Mechanizmy obserwowalności wieloobiektowej w NX-OS 10.4(x) i Nexus Dashboard',
        headers: ['Płaszczyzna telemetrii', 'Transport / Protokół', 'Częstotliwość / Wyzwalacz', 'Główne zastosowanie operacyjne'],
        rows: [
          ['Model-Driven Telemetry (Dial-Out)', 'gRPC / GPB lub JSON', 'Interwał 5–10 s lub on-change', 'Ciągłe strumieniowanie KPI interfejsów, kolejek, BGP i NVE do `ND-CLUSTER-01`'],
          ['gNMI Dial-In', 'gRPC / Protobuf (TLS)', 'Na żądanie / subskrypcja strumieniowa', 'Zapytania inicjowane przez kolektor i celowane testy automatyzacji'],
          ['NX-API REST / JSON-RPC', 'HTTPS (`POST /ins`)', 'Na żądanie / przed-po zmianie', 'Ustrukturyzowane migawki CLI/DME do porównań Golden State'],
          ['Syslog (RFC 5424 / msec UTC)', 'UDP/TCP 514 lub TLS 6514', 'Zdarzeniowy (natychmiastowy)', 'Szeregowanie przyczynowości między `DC-ALPHA`, `ISN-RS-01`, `DC-BETA` i `FW-ALPHA-HA`'],
          ['Odpytywanie / pułapki SNMPv3', 'UDP 161/162', 'Odpytywanie co 60–300 s', 'Podstawowy zapas dla czujników środowiskowych; niewystarczający dla mikrowybuchów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oś czasu NDI na `ND-CLUSTER-01` pokazuje, że `BETA-BGW-01` wycofał trasy 8 sekund PRZED tym, jak `ALPHA-BGW-01` zalogował drgnięcie interfejsu',
          causes: [
            'Na `ALPHA-BGW-01` brakowało `clock timezone UTC 0 0` lub `ntp server` wskazywał na `default` VRF zamiast `use-vrf management`, co wywołało dryf zegara.',
            'Bez zsynchronizowanego NTP (`Reach 377`) i `logging timestamp milliseconds` korelacja odwraca przyczynę ze skutkiem.'
          ],
          resolution: [
            'Ujednolić `clock timezone UTC 0 0`, `ntp server ... use-vrf management` i `logging timestamp milliseconds` we wszystkich fabrykach EuroForge.',
            'Potwierdzaj odchyłkę < 5 ms w `show ntp peer-status` na każdym Leafie, Spinie, BGW, ISN i zaporze przed oceną przyczynowości.'
          ]
        },
        {
          symptom: 'Sesja gRPC telemetrii na `ALPHA-LEAF-02` zrywa się okresowo podczas skoków ruchu `TENANT-ERP`, zostawiając luki na wykresach NDI',
          causes: [
            '`destination-profile` telemetrii był przypięty do pasmowego `default` VRF na przeciążonym łączu zamiast `use-vrf management` lub grupa sensorów odpytywała `depth unbounded` na dużej tablicy BGP.',
            'Przeciążenie TCP na `mgmt0` zmusiło agenta telemetrii NX-OS do porzucania buforowanych ramek GPB.'
          ],
          resolution: [
            'Zawęź ścieżki sensorów do wybranych poddrzew DME (`depth 1`) i rozdziel subskrypcje zdarzeniowe on-change od 10-sekundowych liczników.',
            'Przypnij `use-vrf management` w `destination-profile` i zweryfikuj brak `Dropped` w `show telemetry transport`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wszystkie wieloobiektowe przełączniki Nexus muszą logować w UTC z milisekundami i zsynchronizowanym NTP zamiast lokalnego czasu ośrodka?',
          a: 'B1-B2: Różne strefy czasowe lub rozjechane zegary uniemożliwiają ustalenie, który obiekt uległ awarii jako pierwszy. Szczegóły Senior: Gdy `DC-ALPHA` (CET), `DR-GAMMA` (GMT) i `ND-CLUSTER-01` (UTC) logują zdarzenia wokół drgnięcia EVPN Multi-Site, przesunięcie o 1 sekundę zaburza kolejność między BFD Down, wycofaniem BGP i przełączeniem zapory. `clock timezone UTC 0 0`, `logging timestamp milliseconds` oraz Stratum-2 NTP (`Reach 377`) utrzymują korelację z dokładnością do pojedynczych milisekund. Uzupełnienie: Co się stanie, gdy NTP wskazuje na `default` VRF na Leafie z łącznością tylko przez `mgmt0`? NTP pozostanie niezsynchronizowany (`Reach 0`) bez `use-vrf management`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest operacyjna różnica między strumieniową telemetrią gNMI dial-out a migawkami NX-API REST w NX-OS 10.4(x)?',
          a: 'B1-B2: Telemetria ciągle strumieniuje bieżące zmiany, podczas gdy NX-API wykonuje jednorazowe zapytania o stan na żądanie. Szczegóły Senior: Model-Driven Telemetry wypycha aktualizacje DME/YANG ciągle przez gRPC/GPB (okresowo lub `on-change`) do `ND-CLUSTER-01` na potrzeby wykrywania trendów i anomalii. NX-API REST/JSON-RPC działa w trybie żądanie-odpowiedź do deterministycznych porównań przed/po zmianie. Uzupełnienie: Dlaczego unikać `depth unbounded` na zmiennych tablicach BGP z interwałem 1 s? Powoduje skok CPU przełącznika i ryzyko porzuceń na kolektorze.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak zapobiec martwym polom telemetrii i syslog podczas poważnej awarii DCI lub underlay Spine-Leaf?',
          a: 'B1-B2: Wysyłaj logi i telemetrię wydzieloną siecią zarządzania (`mgmt0`), aby awarie data plane nie blokowały monitoringu. Szczegóły Senior: W EuroForge powiązanie `telemetry destination-profile use-vrf management`, `logging server ... use-vrf management` i `ntp ... use-vrf management` izoluje ruch obserwowalności na dedykowanych przełącznikach OOB. Podtrzymuj redundantne kolektory, by przynajmniej jedna płaszczyzna telemetrii przetrwała awarię. Uzupełnienie: Co sprawdzić, gdy `show telemetry transport` pokazuje `Reconnecting`? Osiągalność w `use-vrf management`, reguły zapory dla TCP 50004 oraz ważność certyfikatu TLS.',
          difficulty: 'Senior'
        },
        {
          q: 'Podczas okresowego spowolnienia `TENANT-ERP` między `DC-ALPHA` i `DC-BETA` syslog jest czysty, a użytkownicy zgłaszają 3-sekundowe zacięcia co godzinę. Jak dostosować telemetrię?',
          a: 'B1-B2: Syslog rejestruje tylko zmiany stanów łączy lub peerów, więc do wykrycia krótkich skoków ruchu potrzebna jest szybka telemetria kolejek i liczników. Szczegóły Senior: Dodaj 1–5-sekundowe subskrypcje MDT na zrzuty wyjściowych kolejek QoS, ramki pauzy, szczyty `DCI-CARRIER-A/B` i ścieżki DME `on-change` dla ruchów MAC (`show l2route mac-move`), skorelowane z logami tablicy sesji `FW-ALPHA-HA`. Milisekundowa korelacja ze śladami aplikacji ujawni krótkie zatory lub pętle L2 bez zrywania interfejsów. Uzupełnienie: Dlaczego po izolacji ograniczyć zbędne sensory 1-sekundowe? Oszczędza to pamięć kolektora i zapas CPU.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Korelacja międzyośrodkowych zdarzeń BFD i EVPN przez UTC Syslog i gNMI',
        objectives: [
          'Zweryfikować synchronizację NTP < 5 ms i logowanie UTC z milisekundami w dwóch ośrodkach oraz na ISN',
          'Potwierdzić transport gRPC i prześledzić sekwencję zdarzeń na `ALPHA-BGW-01`, `ISN-RS-01` i `BETA-BGW-01`'
        ],
        steps: [
          'Sprawdź `show ntp peer-status` i `show running-config | include logging|ntp|clock` na `ALPHA-BGW-01`, `ISN-RS-01` i `BETA-BGW-01`.',
          'Włącz `feature telemetry` z zawężoną grupą sensorów `sys/bgp` i `sys/eps` kierowaną do `10.200.10.60:50004` (`use-vrf management`) i sprawdź `show telemetry transport`.',
          'Zasymuluj kontrolowane wygaśnięcie timera BFD na `DCI-CARRIER-A` i odtwórz milisekundową oś czasu na wszystkich trzech węzłach.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. ms5d2c-ops-cross-site-packet-triage
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-cross-site-packet-triage',
    {
      title: 'Міжсайтовий аналіз помилок інтерфейсів (show interface counters errors), збіжність Underlay та розбір захоплення пакетів',
      designBrief:
        'Діагностуйте тиху деградацію оптики Layer 1 на транках DCI, відстежуйте флапи збіжності IGP/BFD на шляхах Spine ECMP та безпечно захоплюйте інкапсульований VXLAN-трафік через Ethanalyzer і ERSPAN.',
      overview:
        'Лінкам не обовʼязково опускати `line-protocol`, щоб зруйнувати міжсайтову пропускну здатність. Один забруднений 100G QSFP28 на `ALPHA-BGW-01` у бік `DCI-CARRIER-A` може накопичувати `FCS-Err` і `Rcv-Err` на рівні 10^-5 BER—достатньо низькому, щоб дрібні keepalive BGP/BFD виживали, але нищівному для 1450-байтних TCP-потоків `TENANT-ERP` в одному бакеті ECMP. Ефективна міжсайтова діагностика поєднує **ізоляцію лічильників помилок/DOM** (`show interface counters errors`, `show interface transceiver details`), **кореляцію збіжності андерлею** (`show bfd neighbors`, `show ip ospf event-history`) і **цільове захоплення пакетів** (`ethanalyzer` для control plane на CPU та апаратний **SPAN/ERSPAN** для транзитного data plane в ASIC).',
      keyConcepts: [
        {
          term: 'Тиха деградація оптики та поляризація ECMP',
          detail: 'Оскільки малі пакети BGP/BFD (~64–90 байтів) мають значно нижчу ймовірність бітової помилки, ніж 1500+ байтні кадри VXLAN, дефектне волокно чи лінія оптики викликає вибіркові ретрансмісії TCP лише для потоків, що хешуються на цей лінк.'
        },
        {
          term: 'Межа області дії Ethanalyzer (Control Plane проти Data Plane)',
          detail: 'На Nexus 9000 `ethanalyzer local interface inband` захоплює **лише трафік, спрямований до CPU супервізора або створений ним** (BGP, OSPF, ARP, ICMP на SVI). Транзитні потоки VXLAN між `DC-ALPHA` і `DC-BETA` проходять апаратно через ASIC і вимагають **SPAN** або **ERSPAN**.'
        },
        {
          term: 'Флапи IGP / BFD в андерлеї та демпфування',
          detail: 'Повторювані субсекундні флапи оптики на `DCI-CARRIER-A` запускають швидкі падіння BFD (`3 x 50 мс` або `3 x 300 мс`), спричиняючи перехешування ECMP і шторм BGP next-hop. Без `carrier-delay` або IP Event Dampening кожен флап знову перериває потоки.'
        },
        {
          term: 'Міжсайтове зіставлення зовнішніх і внутрішніх заголовків VXLAN',
          detail: 'Використовуючи ERSPAN або зовнішні тапи на `ALPHA-BGW-01` і `BETA-BGW-01`, фільтруйте зовнішній UDP порт `4789` та зовнішні VTEP VIP (`10.101.254.100` <-> `10.102.254.100`), а далі перевіряйте внутрішній `VNI`, DSCP і прапори `DF`/TCP MSS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Межа захоплення: Control Plane (Ethanalyzer) проти Data Plane (ERSPAN)',
          detail:
            'ASCII-діаграма області захоплення:\n```\n[Server Flow] -> [ALPHA-LEAF-01] -> [ALPHA-BGW-01 ASIC] ===(UDP 4789)===> [DCI-CARRIER-A]\n                       |                    |\n                (CPU-punted BGP/ARP)   (HW-Switched Transit)\n                       v                    v\n                 [Ethanalyzer]       [SPAN / ERSPAN Session]\n                 (Control Plane)     (Data Plane Outer+Inner)\n```'
        },
        {
          title: 'Синхронізований міжсайтовий процес захоплення',
          detail:
            'Завжди запускайте одночасні захоплення на виході `ALPHA-BGW-01` (`DCI-CARRIER-A`) та на вході `BETA-BGW-01` (`DCI-CARRIER-A`) з ідентичними фільтрами 5-tuple і UTC-мітками NTP. Порівняння кількості надісланих і прийнятих пакетів однозначно доводить втрати на стороні оператора.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не запускайте нефільтрований `ethanalyzer` (`limit-captured-frames 0` без суворого `capture-filter`) чи нелімітований ERSPAN на 100G-транку DCI у години пік; надмірне захоплення CPU або реплікація ERSPAN можуть перевантажити чергу CoPP супервізора чи подвоїти трафік DCI.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди задавайте `limit-captured-frames 500` і суворий `capture-filter` у `ethanalyzer`, а сесії ERSPAN створюйте з `mtu 1500` та ACL-фільтром у стані `shut` до перевірки. Видаліть сесії (`no monitor session 10`) одразу після збору доказів або плавно відведіть трафік із деградованого лінка через `bgp graceful-shutdown` перед заміною оптики.'
        }
      ],
      cliTitles: [
        'Перевірка помилок інтерфейсу DCI, оптичного DOM і збіжності андерлею (Simulated evidence)',
        'Обмежене захоплення Control Plane (Ethanalyzer) та Data Plane (ERSPAN) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 counters errors` виявляє 14 820 помилок `FCS-Err`/`Rcv-Err`, повʼязаних із рівнем `-11.84 dBm` на лінії 2 `DCI-CARRIER-A`, а точковий `ethanalyzer` ізолює трафік BGP/BFD, тоді як ACL-фільтрований ERSPAN захоплює апаратні кадри VXLAN UDP 4789.',
      comparisonTable: {
        title: 'Діагностична матриця міжсайтових лічильників і захоплення пакетів',
        headers: ['Ознака збою', 'Первинний доказ NX-OS', 'Інструмент захоплення / ізоляції', 'Першопричина і наступний крок'],
        rows: [
          ['Зростають `FCS-Err` / `Rcv-Err`, `OutDiscards` = 0', '`show interface counters errors` + `transceiver details`', 'Перевірка DOM оптики; пакетне захоплення не потрібне', 'Брудне волокно, дефектний QSFP28 або затухання DWDM; відвести BGP і замінити'],
          ['Зростають `OutDiscards`, `FCS-Err` = 0', '`show queuing interface` + 1s MDT скидання', 'ACL-ERSPAN для перевірки внутрішнього DSCP/сплеску', 'Переповнення вихідних буферів DCI; налаштувати QoS-шейпінг/ECMP'],
          ['Флапи BGP/BFD без падіння фізики', '`show bfd neighbors`, `show ip ospf event-history`', '`ethanalyzer` із фільтром `port 179 or port 3784`', 'Перевантаження андерлею, скидання CoPP або мікрообриви оператора'],
          ['Пакети VXLAN тихо зникають у транзиті', '`show forwarding` + синхронні лічильники BGW', 'ACL-ERSPAN на `ALPHA-BGW-01` і `BETA-BGW-01`', 'Порівнює вихід UDP 4789 із входом, доводячи втрати оператора чи фабрики']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Половина TCP-зʼєднань `TENANT-ERP` між `DC-ALPHA` і `DC-BETA` гальмує до ~400 КБ/с, хоча `ping` між BGW показує 0% втрат',
          causes: [
            'Лінія 2 оптики на `ALPHA-BGW-01` `Eth1/49` (`DCI-CARRIER-A`) має рівень прийому `-11.84 dBm` і накопичує `FCS-Err`, гублячи ~1.5% 1500B кадрів.',
            '64-байтні ICMP-тести здебільшого проходять і хешуються на справний лінк `DCI-CARRIER-B`, створюючи ілюзію чистої мережі.'
          ],
          resolution: [
            'Виконайте `show interface counters errors` і `show interface transceiver details` на всіх аплінках DCI на `ALPHA-BGW-01/02` і `BETA-BGW-01/02`.',
            'Плавно відведіть трафік з `Eth1/49` через `bgp graceful-shutdown` або `shutdown` після перевірки запасу `DCI-CARRIER-B`, потім очистіть або замініть оптику.'
          ]
        },
        {
          symptom: 'Інженер запустив `ethanalyzer local interface inband` на `ALPHA-BGW-01` і не побачив пакетів `TENANT-ERP` VXLAN, вирішивши, що трафік не доходить до BGW',
          causes: [
            '`ethanalyzer` захоплює лише кадри, що потрапляють на CPU супервізора, тоді як інкапсуляція/декапсуляція VXLAN виконується апаратно на лінійній швидкості в ASIC Cloud Scale.',
            'Хибне тлумачення відсутності трафіку в CPU-захопленні марнує час на здорові компоненти control plane.'
          ],
          resolution: [
            'Використайте ACL-фільтрований `monitor session type erspan-source` на DCI/fabric-інтерфейсі BGW або перевірте апаратні лічильники (`show policy-map interface`).',
            'Порівняйте лічильники вихідних пакетів UDP 4789 на `ALPHA-BGW-01` та вхідних на `BETA-BGW-01`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якої найбільшої помилки припускаються інженери при використанні `ethanalyzer` на VXLAN BGW Cisco Nexus 9000?',
          a: 'B1-B2: Очікують побачити в `ethanalyzer` звичайний серверний VXLAN data-plane трафік. Деталі Senior: `ethanalyzer` фіксує лише кадри, підняті до CPU супервізора або згенеровані ним (BGP, OSPF, BFD, ARP, ICMP до SVI). Транзитні пакети VXLAN між `DC-ALPHA` і `DC-BETA` не залишають конвеєр ASIC Cloud Scale. Для перевірки транзиту використовуйте апаратний SPAN/ERSPAN. Уточнення: Який ризик несе запуск `ethanalyzer` без `limit-captured-frames` і фільтрів під час шторму? Високе навантаження CPU або втрата CoPP-пакетів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як лічильники `FCS-Err` та `OutDiscards` у `show interface counters errors` вказують на зовсім різні причини на `DCI-CARRIER-A`?',
          a: 'B1-B2: `FCS-Err` свідчить про фізичне пошкодження лінка чи оптики, тоді як `OutDiscards` означає скидання через переповнення буфера черги. Деталі Senior: Зростання `FCS-Err`/`Rcv-Err` означає пошкоджені біти від несправного QSFP28, брудного патч-корду чи прольоту DWDM. Зростання `OutDiscards` показує, що пакети прийшли цілими, але перевищили буфер виходу через перевантаження або мікровсплески DCI. Уточнення: Чому при 1% `FCS-Err` сесія `BGP Established` виживає, а `TENANT-ERP` зупиняється? Keepalive короткі й повторювані, а пропускна здатність TCP обвалюється при 1% втрат.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому під час захоплення VXLAN між `DC-ALPHA` і `DC-BETA` через ERSPAN варто фільтрувати за зовнішніми VTEP VIP і запускати захоплення одночасно на обох сайтах?',
          a: 'B1-B2: Фільтр за зовнішнім UDP 4789 обмежує обсяг дампу, а порівняння обох кінців доводить, чи губив пакети оператор. Деталі Senior: ACL `udp host 10.101.254.100 host 10.102.254.100 eq 4789` відсікає сторонній локальний трафік. Звірка порядкових номерів або внутрішніх IP ID на виході `ALPHA-BGW-01` і вході `BETA-BGW-01` за хвилини відокремлює втрати оператора від локального Leaf чи NGFW. Уточнення: Навіщо задавати `mtu 1500` або усічення при захопленні jumbo 9000B? Щоб сам трафік ERSPAN не фрагментувався й не забивав канал моніторингу.',
          difficulty: 'Senior'
        },
        {
          q: 'Оператор запевняє, що `DCI-CARRIER-A` чистий, проте `show bfd neighbors` на `ALPHA-BGW-01` зафіксував три 400-мс зриви вночі з нулем `FCS-Err`. Як довести джерело проблеми?',
          a: 'B1-B2: Перевірте скидання CoPP, історію оптичної потужності Rx і події перемикання захисту оператора разом із мітками часу BFD. Деталі Senior: Чисті оптичні перемикання APS/ROADM у кільцях оператора можуть губити кадри протягом 200–400 мс без пошкоджених FCS-кадрів. Зіставте UTC-мілісекунди `BFD-5-SESSION_STATE_DOWN` зі статистикою `show policy-map interface control-plane` (виключивши CoPP), історією DOM та одночасними логами `ISN-RS-01`. Якщо `ALPHA-BGW-01` і `BETA-BGW-01` втратили BFD до `ISN-RS-01` на `DCI-CARRIER-A` в ту саму мілісекунду за стабільності `DCI-CARRIER-B`, ви маєте обʼєктивний доказ на трасі оператора. Уточнення: Як зменшити хибні спрацювання BFD при 50-мс оптичному APS? Підняти таймери BFD (наприклад, `300 мс x 3`) вище часу перемикання APS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція втрат на брудному волокні ECMP проти апаратного захоплення VXLAN',
        objectives: [
          'Розрізняти оптичні аномалії `FCS-Err` і скидання перевантаження `OutDiscards` на двох каналах DCI',
          'Побудувати ACL-обмежений фільтр ERSPAN для зовнішнього VXLAN UDP 4789 без перевантаження CPU чи DCI'
        ],
        steps: [
          'Перевірте `show interface counters errors` та `show interface transceiver details` на `Eth1/49-52` на `ALPHA-BGW-01` і `BETA-BGW-01`.',
          'Складіть команду `ethanalyzer`, що захоплює лише BGP/BFD до `ISN-RS-01` (`limit-captured-frames 200`).',
          'Налаштуйте обмежену сесію ERSPAN для зовнішнього UDP `4789` між `10.101.254.100` і `10.102.254.100`, перевірте аналіз пакетів і чисто видаліть сесію.'
        ]
      }
    },
    {
      title: 'Międzyośrodkowa analiza błędów interfejsów (show interface counters errors), konwergencja Underlay i diagnostyka przechwytywania pakietów',
      designBrief:
        'Diagnozuj cichą degradację optyki Layer 1 na łączach DCI, śledź wahania konwergencji IGP/BFD na ścieżkach Spine ECMP oraz bezpiecznie przechwytuj ruch VXLAN za pomocą Ethanalyzer i ERSPAN.',
      overview:
        'Łącze nie musi stracić `line-protocol`, aby sparaliżować przepustowość międzyośrodkową. Pojedynczy zabrudzony moduł 100G QSFP28 na `ALPHA-BGW-01` w stronę `DCI-CARRIER-A` może gromadzić `FCS-Err` i `Rcv-Err` na poziomie 10^-5 BER—wystarczająco niskim, by małe keepalive BGP/BFD przeżywały, ale niszczącym 1450-bajtowe przepływy TCP `TENANT-ERP` w jednym wiadrze ECMP. Skuteczna diagnostyka łączy **izolację liczników błędów i DOM** (`show interface counters errors`, `show interface transceiver details`), **korelację konwergencji underlay** (`show bfd neighbors`, `show ip ospf event-history`) oraz **celowane przechwytywanie pakietów** (`ethanalyzer` dla płaszczyzny sterowania CPU i sprzętowy **SPAN/ERSPAN** dla tranzytowego data plane w ASIC).',
      keyConcepts: [
        {
          term: 'Cicha degradacja optyki i polaryzacja ECMP',
          detail: 'Ponieważ małe pakiety BGP/BFD (~64–90 bajtów) mają znacznie niższe prawdopodobieństwo błędu bitowego niż ramki VXLAN 1500+ B, wadliwy światłowód powoduje selektywne retransmisje TCP wyłącznie dla przepływów haszowanych na to łącze.'
        },
        {
          term: 'Granica działania Ethanalyzer (Control Plane vs Data Plane)',
          detail: 'Na Nexus 9000 `ethanalyzer local interface inband` przechwytuje **wyłącznie ruch kierowany do CPU nadzorcy lub z niego wychodzący** (BGP, OSPF, ARP, ICMP do SVI). Przekazywany sprzętowo ruch VXLAN między `DC-ALPHA` i `DC-BETA` omija CPU i wymaga **SPAN** lub **ERSPAN**.'
        },
        {
          term: 'Wahania IGP / BFD w underlay i tłumienie',
          detail: 'Powtarzające się subsekundowe zaniki optyki na `DCI-CARRIER-A` wyzwalają szybkie spadki BFD (`3 x 50 ms` lub `3 x 300 ms`), powodując przeliczanie ECMP i fluktuację next-hopów BGP. Bez `carrier-delay` lub IP Event Dampening łącze cyklicznie przerywa przepływy.'
        },
        {
          term: 'Dopasowanie zewnętrznych i wewnętrznych nagłówków VXLAN między ośrodkami',
          detail: 'Korzystając z ERSPAN lub zewnętrznych sond na `ALPHA-BGW-01` i `BETA-BGW-01`, filtruj po zewnętrznym UDP `4789` i VIP-ach VTEP (`10.101.254.100` <-> `10.102.254.100`), a następnie badaj wewnętrzny `VNI`, DSCP oraz flagi `DF`/TCP MSS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Granica przechwytywania: Control Plane (Ethanalyzer) vs Data Plane (ERSPAN)',
          detail:
            'Schemat ASCII zakresu przechwytywania:\n```\n[Server Flow] -> [ALPHA-LEAF-01] -> [ALPHA-BGW-01 ASIC] ===(UDP 4789)===> [DCI-CARRIER-A]\n                       |                    |\n                (CPU-punted BGP/ARP)   (HW-Switched Transit)\n                       v                    v\n                 [Ethanalyzer]       [SPAN / ERSPAN Session]\n                 (Control Plane)     (Data Plane Outer+Inner)\n```'
        },
        {
          title: 'Zsynchronizowany międzyośrodkowy przepływ przechwytywania',
          detail:
            'Zawsze uruchamiaj jednoczesne sesje na wyjściu `ALPHA-BGW-01` (`DCI-CARRIER-A`) i wejściu `BETA-BGW-01` (`DCI-CARRIER-A`) z identycznymi filtrami 5-tuple i znacznikami czasu NTP UTC. Porównanie pakietów wysłanych i odebranych jednoznacznie dowodzi strat w sieci operatora.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie uruchamiaj niefiltrowanego `ethanalyzer` (`limit-captured-frames 0` bez ścisłego `capture-filter`) ani nielimitowanego ERSPAN na 100G łączu DCI w godzinach szczytu; nadmierne przechwytywanie CPU lub replikacja ERSPAN mogą przeciążyć kolejkę CoPP lub podwoić obciążenie DCI.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze ustawiaj `limit-captured-frames 500` i ścisły `capture-filter` w `ethanalyzer`, a sesje ERSPAN twórz z `mtu 1500` i filtrem ACL w stanie `shut` przed włączeniem. Usuń sesje diagnostyczne (`no monitor session 10`) zaraz po zebraniu dowodów lub odciąż zdegradowane łącze przez `bgp graceful-shutdown` przed wymianą optyki.'
        }
      ],
      cliTitles: [
        'Inspekcja błędów interfejsu DCI, optyki DOM i konwergencji underlay (Simulated evidence)',
        'Zawężone przechwytywanie Control Plane (Ethanalyzer) i Data Plane (ERSPAN) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 counters errors` ujawnia 14 820 błędów `FCS-Err`/`Rcv-Err` powiązanych z poziomem `-11.84 dBm` na ścieżce 2 `DCI-CARRIER-A`, celowany `ethanalyzer` izoluje ruch BGP/BFD, a ERSPAN z filtrem ACL przechwytuje sprzętowe ramki VXLAN UDP 4789.',
      comparisonTable: {
        title: 'Macierz diagnostyczna liczników międzyośrodkowych i przechwytywania pakietów',
        headers: ['Sygnatura usterki', 'Podstawowy dowód NX-OS', 'Narzędzie przechwytywania / izolacji', 'Przyczyna źródłowa i kolejne działanie'],
        rows: [
          ['Rosną `FCS-Err` / `Rcv-Err`, `OutDiscards` = 0', '`show interface counters errors` + `transceiver details`', 'Kontrola DOM optyki; brak potrzeby sniffera na start', 'Zabrudzony światłowód, wadliwy QSFP28 lub tłumienie DWDM; odciąż BGP i wymień'],
          ['Rosną `OutDiscards`, `FCS-Err` = 0', '`show queuing interface` + 1s zrzuty MDT', 'ACL-ERSPAN badający wewnętrzne DSCP/wybuchy', 'Przepełnienie buforów wyjściowych DCI; wdróż kształtowanie QoS/ECMP'],
          ['Wahania BGP/BFD bez spadku fizycznego', '`show bfd neighbors`, `show ip ospf event-history`', '`ethanalyzer` z filtrem `port 179 or port 3784`', 'Zator w underlay, zrzuty CoPP lub mikroprzerwy operatora'],
          ['Pakiety VXLAN giną po cichu w tranzycie', '`show forwarding` + jednoczesne liczniki BGW', 'ACL-ERSPAN na `ALPHA-BGW-01` i `BETA-BGW-01`', 'Porównuje wyjście UDP 4789 z wejściem, dowodząc strat operatora lub fabryki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połowa sesji TCP `TENANT-ERP` między `DC-ALPHA` i `DC-BETA` zwalnia do ~400 KB/s, podczas gdy `ping` między BGW wykazuje 0% strat',
          causes: [
            'Ścieżka 2 optyki na `ALPHA-BGW-01` `Eth1/49` (`DCI-CARRIER-A`) ma moc odbioru `-11.84 dBm` i gromadzi `FCS-Err`, tracąc ~1.5% ramek 1500B.',
            '64-bajtowe pakiety ICMP przeważnie przechodzą i trafiają na zdrowe łącze `DCI-CARRIER-B`, dając fałszywy obraz czystości.'
          ],
          resolution: [
            'Wykonaj `show interface counters errors` i `show interface transceiver details` na wszystkich łączach DCI na `ALPHA-BGW-01/02` i `BETA-BGW-01/02`.',
            'Łagodnie odciąż `Eth1/49` przez `bgp graceful-shutdown` lub `shutdown` po potwierdzeniu zapasu na `DCI-CARRIER-B`, a następnie wyczyść lub wymień moduł optyczny.'
          ]
        },
        {
          symptom: 'Inżynier uruchomił `ethanalyzer local interface inband` na `ALPHA-BGW-01` i nie zobaczył żadnych pakietów VXLAN `TENANT-ERP`, uznając, że ruch nie dociera do BGW',
          causes: [
            '`ethanalyzer` przechwytuje wyłącznie ramki trafiające do CPU nadzorcy, podczas gdy enkapsulacja/dekapsulacja VXLAN działa sprzętowo z pełną prędkością w układzie ASIC Cloud Scale.',
            'Błędna interpretacja braku ruchu w przechwytywaniu CPU marnuje czas na zdrowe komponenty płaszczyzny sterowania.'
          ],
          resolution: [
            'Zastosuj filtrowany przez ACL `monitor session type erspan-source` na porcie DCI/fabric BGW lub sprawdź liczniki sprzętowe (`show policy-map interface`).',
            'Porównaj liczniki wychodzących pakietów UDP 4789 na `ALPHA-BGW-01` z przychodzącymi na `BETA-BGW-01`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki jest najczęstszy błąd inżynierów używających `ethanalyzer` na VXLAN BGW Cisco Nexus 9000?',
          a: 'B1-B2: Oczekiwanie, że `ethanalyzer` pokaże zwykły ruch serwer-serwer VXLAN data plane. Szczegóły Senior: `ethanalyzer` rejestruje tylko ramki przekazane do CPU nadzorcy lub przez nie wygenerowane (BGP, OSPF, BFD, ARP, ICMP do SVI). Tranzytowe pakiety VXLAN między `DC-ALPHA` i `DC-BETA` pozostają w potoku ASIC Cloud Scale. Do inspekcji tranzytu używaj sprzętowego SPAN/ERSPAN. Uzupełnienie: Jakie ryzyko niesie `ethanalyzer` bez `limit-captured-frames` i filtrów podczas burzy? Wysokie użycie CPU lub utratę pakietów CoPP.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak `FCS-Err` i `OutDiscards` w `show interface counters errors` wskazują na zupełnie różne przyczyny na `DCI-CARRIER-A`?',
          a: 'B1-B2: `FCS-Err` oznacza fizyczne uszkodzenie łącza lub optyki, natomiast `OutDiscards` oznacza zrzuty z powodu przepełnienia kolejki. Szczegóły Senior: Rosnące `FCS-Err`/`Rcv-Err` sygnalizują uszkodzone bity z wadliwego QSFP28, brudnego patchcordu lub odcinka DWDM. Rosnące `OutDiscards` oznaczają, że poprawne pakiety przekroczyły bufor wyjściowy przez nasycenie lub mikrowybuchy DCI. Uzupełnienie: Dlaczego przy 1% `FCS-Err` sesja `BGP Established` trwa, a `TENANT-ERP` staje? Keepalive są małe i ponawiane, natomiast przepustowość TCP załamuje się przy 1% strat.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego przy przechwytywaniu VXLAN między `DC-ALPHA` i `DC-BETA` przez ERSPAN należy filtrować po zewnętrznych VTEP VIP i uruchamiać sesje jednocześnie w obu ośrodkach?',
          a: 'B1-B2: Filtrowanie po zewnętrznym UDP 4789 ogranicza wolumen, a porównanie obu końców dowodzi, czy operator gubił pakiety. Szczegóły Senior: ACL `udp host 10.101.254.100 host 10.102.254.100 eq 4789` eliminuje zbędny ruch lokalny. Zestawienie numerów sekwencyjnych lub wewnętrznych IP ID opuszczających `ALPHA-BGW-01` z docierającymi do `BETA-BGW-01` w kilka minut oddziela straty w sieci operatora od lokalnego Leaf lub zapory. Uzupełnienie: Po co ustawiać `mtu 1500` lub przycinanie przy ruchu jumbo 9000B? Aby sam ruch ERSPAN nie ulegał fragmentacji i nie wysycał łącza monitorującego.',
          difficulty: 'Senior'
        },
        {
          q: 'Operator twierdzi, że `DCI-CARRIER-A` jest czyste, ale `show bfd neighbors` na `ALPHA-BGW-01` odnotował w nocy trzy 400-ms przerwy z zerem `FCS-Err`. Jak udowodnić źródło problemu?',
          a: 'B1-B2: Sprawdź zrzuty CoPP, historię mocy optycznej Rx i zdarzenia przełączeń protekcji operatora wraz ze znacznikami BFD. Szczegóły Senior: Czyste przełączenia optyczne APS/ROADM w pierścieniach operatora mogą gubić ramki przez 200–400 ms bez generowania uszkodzonych ramek FCS. Skoreluj milisekundowe znaczniki `BFD-5-SESSION_STATE_DOWN` ze statystykami `show policy-map interface control-plane` (wykluczając CoPP), historią DOM oraz jednoczesnymi logami `ISN-RS-01`. Jeśli `ALPHA-BGW-01` i `BETA-BGW-01` zerwały BFD do `ISN-RS-01` na `DCI-CARRIER-A` w tej samej milisekundzie przy stabilnym `DCI-CARRIER-B`, masz obiektywny dowód na trasie operatora. Uzupełnienie: Jak ograniczyć fałszywe alarmy BFD przy 50-ms przełączeniu APS? Ustawić timery BFD (np. `300 ms x 3`) powyżej czasu przełączenia APS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Izolacja strat na brudnym światłowodzie ECMP vs sprzętowe przechwytywanie VXLAN',
        objectives: [
          'Odróżniać anomalie optyczne `FCS-Err` od zrzutów przeciążeniowych `OutDiscards` na dwóch łączach DCI',
          'Zbudować filtrowaną przez ACL sesję ERSPAN dla zewnętrznego VXLAN UDP 4789 bez przeciążenia CPU ani DCI'
        ],
        steps: [
          'Sprawdź `show interface counters errors` i `show interface transceiver details` na `Eth1/49-52` na `ALPHA-BGW-01` i `BETA-BGW-01`.',
          'Skonstruuj polecenie `ethanalyzer` dopasowujące wyłącznie ruch BGP/BFD do `ISN-RS-01` (`limit-captured-frames 200`).',
          'Skonfiguruj ograniczoną sesję ERSPAN dla zewnętrznego UDP `4789` między `10.101.254.100` i `10.102.254.100`, zweryfikuj analizę pakietów, a następnie czysto usuń sesję.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. ms5d2c-ops-evpn-route-visibility
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-evpn-route-visibility',
    {
      title: 'Міжсайтова видимість маршрутів EVPN (show bgp l2vpn evpn, show nve peers, show nve multisite) і кореляція змін',
      designBrief:
        'Відстежуйте ланцюжки перезапису маршрутів EVPN Type-2, Type-3 та Type-5 через Local Leaf -> Site BGW -> ISN-RS -> Remote BGW -> Remote Leaf, перевіряйте стан Multi-Site VIP/PIP та зіставляйте аномалії маршрутів зі змінами.',
      overview:
        'В одній фабриці EVPN хост-маршрут має один next-hop: вихідний Leaf VTEP. У мультисайтовій мережі EuroForge **Border Gateway (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`, `GAMMA-BGW-01/02`)** працює як **VXLAN-ретранслятор із next-hop-self**, термінуючи локальні тунелі на своєму VTEP `Loopback0/1` і повторно анонсуючи маршрути EVPN Type-2/Type-3/Type-5 через `DCI-CARRIER-A/B` до `ISN-RS-01/02` зі своїм **Multi-Site Anycast VIP** (`10.101.254.100`). Повна видимість вимагає перевірки трьох площин по черзі: (1) стан `show nve multisite` (VIP, DCI-links, Fabric-links), (2) поділ `show nve peers` на локальні VTEP `Fabric` і віддалені VIP `DCI` та (3) `show bgp l2vpn evpn` + `show l2route` у звʼязці з часом змін NDFC/CLI.',
      keyConcepts: [
        {
          term: 'Перезапис Next-Hop на Multi-Site BGW (Fabric VTEP <-> Anycast VIP)',
          detail: '`ALPHA-BGW-01` вивчає хост `TENANT-ERP` `10.11.10.50/32` від `ALPHA-LEAF-01` (`10.101.0.11`), переоголошує EVPN Type-2/Type-5 до `ISN-RS-01/02` із next-hop `10.101.254.100` (Anycast VIP), а `BETA-BGW-01` перезаписує його на свій локальний VTEP/VIP для Leaf у `DC-BETA`.'
        },
        {
          term: 'Split-Horizon і відстеження DCI-Links та Fabric-Links',
          detail: '`show nve multisite dci-links` і `show nve multisite fabric-links` визначають, чи має право BGW пересилати трафік між локальною фабрикою та DCI. При втраті всіх DCI-лінків BGW відкликає Anycast VIP, щоб уникнути асиметричного blackholing.'
        },
        {
          term: 'Сегментація пірів NVE та узгодженість Route-Target',
          detail: 'На `ALPHA-BGW-01` `show nve peers` розділяє внутрішні Leaf як `Fabric` і віддалені VIP `DC-BETA`/`DR-GAMMA` як `DCI`. Відсутність пірів `DCI` за активного `BGP Established` вказує на відсутній `multisite ingress-replication`, невідповідність RT або втрату досяжності VIP.'
        },
        {
          term: 'Кореляція змін за віком маршрутів Type-2/3/5',
          detail: 'Коли підмережа зникає в `DC-BETA`, зіставте вік шляху (`Last update`) у `show bgp l2vpn evpn vni <vni>` із журналом розгортань `ND-CLUSTER-01`, щоб знайти нові `route-map`, пропущені прапори `multisite` на VNI чи зміни `route-target`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ланцюжок контролю EVPN Multi-Site і перезапису Next-Hop у EuroForge',
          detail:
            'ASCII-ланцюжок перезапису:\n```\n[ALPHA-LEAF-01: 10.101.0.11] --(iBGP EVPN NH=10.101.0.11)--> [ALPHA-BGW-01/02]\n                                                                   | (Rewrite NH -> VIP 10.101.254.100)\n                                                                   v (eBGP EVPN via DCI-CARRIER-A/B)\n[ISN-RS-01 / ISN-RS-02] --(Preserves NH=10.101.254.100)--> [BETA-BGW-01/02]\n                                                                   | (Rewrite NH -> BETA-BGW VTEP)\n                                                                   v (iBGP EVPN)\n                                                            [BETA-LEAF-01]\n```'
        },
        {
          title: 'Межа вибіркового розтягування VNI (`multisite` проти локальних)',
          detail:
            'Не кожен VNI у EuroForge має розтягуватися між сайтами: цехові L2VNI `TENANT-OT-WMS` лишаються локальними в `DC-ALPHA`, тоді як L3VNI та вибрані L2VNI `TENANT-ERP` явно мають `multisite ingress-replication` на BGW. Завжди перевіряйте прапор `MS` у `show nve vni <vni>`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не виконуйте `clear bgp l2vpn evpn *` і не перемикайте `evpn multisite border-gateway` на обох `ALPHA-BGW-01` і `ALPHA-BGW-02` одночасно під час пошуку зниклих маршрутів; скидання обох BGW обриває все міжсайтове пересилання `TENANT-ERP` і `TENANT-SHARED` для `DC-ALPHA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед зміною `route-map`, `route-target` або параметрів `nve1` `multisite` VNI на BGW зніміть `checkpoint pre-evpn-vis` та перевірте правку на одному неактивному BGW або тестовому VRF/VNI, щоб `rollback running-config checkpoint pre-evpn-vis` детерміновано відновив анонси EVPN.'
        }
      ],
      cliTitles: [
        'Перевірка стану Multi-Site лінків BGW, пірів NVE і прапорів розтягування VNI (Simulated evidence)',
        'Трасування міжсайтового Next-Hop Type-2/Type-5 і кореляція часу на BETA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-BGW-01` підтверджує `Site ID 101`, активні `dci-links` і `fabric-links`, розділених пірів `Fabric` і `DCI`, а `BETA-BGW-01` показує Type-5 маршрут `10.11.10.0/24` від `ISN-RS-01` із VIP `10.101.254.100` та віком `00:14:22` для кореляції змін.',
      comparisonTable: {
        title: 'Контрольні точки видимості EVPN Multi-Site у площинах EuroForge',
        headers: ['Контрольна команда', 'Роль вузла', 'Ознака норми', 'Підказка про збій / помилку'],
        rows: [
          ['`show nve multisite dci-links` / `fabric-links`', 'BGW (`ALPHA/BETA/GAMMA`)', 'Обидва типи лінків у стані `Up`', 'Відсутній `dci-tracking` чи `fabric-tracking` ламає відмовостійкість'],
          ['`show nve peers`', 'BGW', 'Піри `Fabric` = локальні Leaf; `DCI` = віддалені VIP', 'Немає піра `DCI`: недосяжний VIP або відсутній `multisite` на VNI'],
          ['`show bgp l2vpn evpn <prefix>`', '`ISN-RS-01` / BGW', 'Next-hop = VIP вихідного BGW (`10.101.254.100`), валідний RMAC', 'Витік IP локального Leaf на ISN або невідповідність RT'],
          ['`show l2route evpn mac-ip`', 'Віддалений Leaf (`BETA-LEAF-01`)', 'Хост синхронізований із локальними таблицями MAC/ARP', 'Зависання в BGP без `l2route` означає відсутній VRF/L2VNI'],
          ['Вік шляху BGP проти журналу NDFC', '`ND-CLUSTER-01` + BGW', 'Вік маршруту збігається з плановим вікном', 'Збіг із неплановим пушем або CLI-правкою = пряма причина']
        ]
      },
      troubleshooting: [
        {
          symptom: '`ISN-RS-01` містить маршрути EVPN Type-2 для `TENANT-ERP` із `DC-ALPHA`, але `BETA-LEAF-01` їх не встановлює, а в `show nve peers` на `BETA-BGW-01` немає `10.101.254.100`',
          causes: [
            'На VNI на `BETA-BGW-01/02` не налаштовано `multisite ingress-replication` (чи `multisite mcast-group`), або відрізняється імпорт `Route-Target` для `TENANT-ERP`.',
            'Або на `BETA-BGW-01` відсутній маршрут андерлею до Anycast VIP `10.101.254.100/32`, тому BGP відхиляє next-hop.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn` на `BETA-BGW-01` на предмет `inaccessible` next-hop `10.101.254.100` та `show ip route 10.101.254.100`.',
            'Звірте прапори реплікації Multi-Site у `show nve vni` і відповідність `route-target import/export` між `DC-ALPHA` і `DC-BETA`.'
          ]
        },
        {
          symptom: 'Міжсайтовий трафік працює через `ALPHA-BGW-01`, але зникає щоразу, коли потоки хешуються на `ALPHA-BGW-02`',
          causes: [
            '`ALPHA-BGW-02` втратив аплінк `evpn multisite fabric-tracking` до `ALPHA-SPINE-01/02` або не отримав новий L2VNI/L3VNI в `interface nve1`.',
            'Оскільки обидва BGW ділять Anycast VIP `10.101.254.100`, віддалені сайти продовжують надсилати половину зворотного трафіку на пошкоджений `ALPHA-BGW-02`.'
          ],
          resolution: [
            'Порівняйте `show nve multisite fabric-links`, `show nve multisite dci-links` і `show nve vni` паралельно на `ALPHA-BGW-01` і `ALPHA-BGW-02`.',
            'Відновіть відсутній VNI чи fabric-лінк на `ALPHA-BGW-02` та перевірте коректність відкликання VIP через `tracking`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show nve peers` на `ALPHA-BGW-01` показує одночасно VTEP окремих Leaf і віддалені Anycast VIP інших BGW?',
          a: 'B1-B2: BGW зʼєднує локальну фабрику з міжсайтовим DCI, підтримуючи два окремі набори пірів VXLAN. Деталі Senior: В EVPN Multi-Site `ALPHA-BGW-01` будує сусідства `Fabric` до локальних Leaf (`10.101.0.x`) і сусідства `DCI` до Anycast VIP віддалених BGW (`10.102.254.100`, `10.103.254.100`), термінуючи та переінкапсулюючи VXLAN, щоб масштаб локальних VTEP не протікав між сайтами. Уточнення: Що станеться, якщо IP локального Leaf просочиться на `ISN-RS-01`? Віддалені Leaf не матимуть маршруту до нього в DCI, що спричинить тихий blackholing.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що трапиться операційно, якщо на `ALPHA-BGW-01` відсутній або невірно налаштований `evpn multisite dci-tracking`?',
          a: 'B1-B2: При падінні всіх лінків DCI без tracking BGW може далі притягувати локальний трафік на спільний Anycast VIP і губити його. Деталі Senior: Із `evpn multisite dci-tracking` втрата всіх DCI-лінків на `ALPHA-BGW-01` змушує його припинити притягувати міжсайтовий трафік із фабрики, переводячи потоки на `ALPHA-BGW-02`. Аналогічно `fabric-tracking` зупиняє приймання DCI-трафіку ізольованим BGW. Уточнення: Які команди швидко перевіряють обидва стани? `show nve multisite dci-links` та `show nve multisite fabric-links`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'У `show bgp l2vpn evpn` на `BETA-BGW-01` видно маршрут Type-5 від `ISN-RS-01`, але `BETA-LEAF-01` його не отримує. Назвіть три причини.',
          a: 'B1-B2: Перевірте досяжність next-hop до віддаленого BGW VIP, імпорт Route-Target VRF і привʼязку L3VNI. Деталі Senior: По-перше, якщо на `BETA-BGW-01` немає андерлей-маршруту до `10.101.254.100` (`inaccessible`), BGP не обере шлях як best. По-друге, невідповідність `route-target` на `TENANT-ERP` блокує імпорт у VRF. По-третє, пропущений `vni <L3VNI> associate-vrf` або політика `next-hop-self` на `BETA-BGW-01` зупиняє експорт до `BETA-LEAF-01`. Уточнення: Яка команда підтверджує експорт із `BETA-BGW-01` на `BETA-LEAF-01`? `show bgp l2vpn evpn neighbors <BETA-LEAF-01-IP> advertised-routes`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як зіставити часові мітки шляхів `show bgp l2vpn evpn` із подіями контролера під час розслідування періодичної відмови одного BGW?',
          a: 'B1-B2: Порівняйте вік оновлень BGP на обох BGW сайту з журналом аудиту NDFC за синхронним часом UTC. Деталі Senior: Якщо `ALPHA-BGW-01` показує вік шляху `42d`, а `ALPHA-BGW-02` — `00:08:15` для `TENANT-ERP`, перевірте історію розгортань `ND-CLUSTER-01` і UTC syslog біля `T - 8m15s`. Розбіжність часто викриває частково невдалий пуш шаблону, помилкову правку `route-map` або локальний флап андерлею на `ALPHA-BGW-02`. Попарний diff `show nve vni` і `show bgp l2vpn evpn` виявляє асиметричний дрейф. Уточнення: Чи варто скидати BGP на `ALPHA-BGW-01` для «синхронізації»? Ні—виправлення `ALPHA-BGW-02` зберігає здоровий шлях.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Трасування маршрутів EVPN Type-2 і Type-5 між двома сайтами EuroForge',
        objectives: [
          'Простежити точні зміни next-hop від `ALPHA-LEAF-01` через `ALPHA-BGW-01` та `ISN-RS-01` до `BETA-LEAF-01`',
          'Виявити асиметричний дрейф Anycast BGW між `ALPHA-BGW-01` та `ALPHA-BGW-02`'
        ],
        steps: [
          'Виконайте `show nve multisite status`, `show nve multisite dci-links` і `show nve peers` на `ALPHA-BGW-01` і `ALPHA-BGW-02`.',
          'Перевірте `show bgp l2vpn evpn` для `10.11.10.0/24` на `ALPHA-LEAF-01`, `ALPHA-BGW-01`, `ISN-RS-01` і `BETA-BGW-01`, фіксуючи Next-Hop і Router-MAC на кожному переході.',
          'Порівняйте вік шляху BGP (`age`) із симульованим журналом змін `ND-CLUSTER-01` для підтвердження причинності.'
        ]
      }
    },
    {
      title: 'Międzyośrodkowa widoczność tras EVPN (show bgp l2vpn evpn, show nve peers, show nve multisite) i korelacja zmian',
      designBrief:
        'Śledź łańcuchy przepisywania tras EVPN Type-2, Type-3 i Type-5 przez Local Leaf -> Site BGW -> ISN-RS -> Remote BGW -> Remote Leaf, weryfikuj stan Multi-Site VIP/PIP i koreluj anomalie tras ze zmianami.',
      overview:
        'W pojedynczej fabryce EVPN trasa hosta ma jeden next-hop: źródłowy Leaf VTEP. W architekturze EuroForge Multi-Site **Border Gateway (`ALPHA-BGW-01/02`, `BETA-BGW-01/02`, `GAMMA-BGW-01/02`)** działa jako **przekaźnik VXLAN z next-hop-self**, kończąc lokalne tunele na swoim `Loopback0/1` VTEP i ponownie rozgłaszając trasy EVPN Type-2/Type-3/Type-5 przez `DCI-CARRIER-A/B` do `ISN-RS-01/02` z własnym **Multi-Site Anycast VIP** (`10.101.254.100`). Pełna widoczność wymaga kolejnej kontroli trzech płaszczyzn: (1) stanu `show nve multisite` (VIP, DCI-links, Fabric-links), (2) podziału `show nve peers` na `Fabric` i `DCI` oraz (3) `show bgp l2vpn evpn` + `show l2route` skorelowanych z osią zmian NDFC/CLI.',
      keyConcepts: [
        {
          term: 'Przepisywanie Next-Hop na Multi-Site BGW (Fabric VTEP <-> Anycast VIP)',
          detail: '`ALPHA-BGW-01` uczy się hosta `TENANT-ERP` `10.11.10.50/32` od `ALPHA-LEAF-01` (`10.101.0.11`), re-oryginuje trasę EVPN Type-2/Type-5 do `ISN-RS-01/02` z next-hopem `10.101.254.100` (Anycast VIP), a `BETA-BGW-01` przepisuje go ponownie na swój lokalny VTEP/VIP dla Leafów w `DC-BETA`.'
        },
        {
          term: 'Split-Horizon i śledzenie DCI-Links oraz Fabric-Links',
          detail: '`show nve multisite dci-links` oraz `show nve multisite fabric-links` decydują, czy BGW może przekazywać ruch między lokalną fabryką a DCI. Gdy wszystkie łącza DCI zawiodą, BGW wycofuje Anycast VIP, zapobiegając asymetrycznemu blackholingowi.'
        },
        {
          term: 'Segmentacja peerów NVE i spójność Route-Target',
          detail: 'Na `ALPHA-BGW-01` `show nve peers` dzieli lokalne Leafy jako `Fabric`, a zdalne VIP `DC-BETA`/`DR-GAMMA` jako `DCI`. Brak peerów `DCI` przy aktywnym `BGP Established` wskazuje zwykle na brak `multisite ingress-replication`, niezgodność RT lub brak osiągalności VIP.'
        },
        {
          term: 'Korelacja zmian po wieku tras Type-2/3/5',
          detail: 'Gdy podsieć znika w `DC-BETA`, porównaj wiek ścieżki (`Last update`) w `show bgp l2vpn evpn vni <vni>` ze znacznikami wdrożeń `ND-CLUSTER-01`, aby wykryć nowe `route-map`, pominięte flagi `multisite` VNI czy edycje `route-target`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Łańcuch sterowania EVPN Multi-Site i przepisywania Next-Hop w EuroForge',
          detail:
            'Schemat ASCII przepisywania:\n```\n[ALPHA-LEAF-01: 10.101.0.11] --(iBGP EVPN NH=10.101.0.11)--> [ALPHA-BGW-01/02]\n                                                                   | (Rewrite NH -> VIP 10.101.254.100)\n                                                                   v (eBGP EVPN via DCI-CARRIER-A/B)\n[ISN-RS-01 / ISN-RS-02] --(Preserves NH=10.101.254.100)--> [BETA-BGW-01/02]\n                                                                   | (Rewrite NH -> BETA-BGW VTEP)\n                                                                   v (iBGP EVPN)\n                                                            [BETA-LEAF-01]\n```'
        },
        {
          title: 'Granica selektywnego rozciągania VNI (`multisite` vs lokalne)',
          detail:
            'Nie każdy VNI w EuroForge powinien rozciągać się między ośrodkami: lokalne L2VNI `TENANT-OT-WMS` pozostają w `DC-ALPHA`, podczas gdy L3VNI i wybrane L2VNI `TENANT-ERP` posiadają jawnie `multisite ingress-replication` na BGW. Zawsze sprawdzaj flagę `MS` w `show nve vni <vni>`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wykonuj `clear bgp l2vpn evpn *` ani nie przełączaj `evpn multisite border-gateway` jednocześnie na obu `ALPHA-BGW-01` i `ALPHA-BGW-02` podczas diagnozy brakujących tras; wyczyszczenie obu BGW zrywa całe międzyośrodkowe przekazywanie `TENANT-ERP` i `TENANT-SHARED` z `DC-ALPHA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed modyfikacją `route-map`, `route-target` lub `nve1` `multisite` VNI na BGW utwórz `checkpoint pre-evpn-vis` i przetestuj zmianę na jednym nieaktywnym BGW lub pojedynczym testowym VRF/VNI, aby `rollback running-config checkpoint pre-evpn-vis` przywrócił poprzednie rozgłoszenia EVPN.'
        }
      ],
      cliTitles: [
        'Weryfikacja stanu łączy Multi-Site BGW, peerów NVE i flag rozciągania VNI (Simulated evidence)',
        'Śledzenie międzyośrodkowego Next-Hop Type-2/Type-5 i korelacja czasu na BETA-BGW-01 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-BGW-01` potwierdza `Site ID 101`, aktywne `dci-links` i `fabric-links`, rozdzielonych peerów `Fabric` i `DCI`, a `BETA-BGW-01` pokazuje trasę Type-5 `10.11.10.0/24` z `ISN-RS-01` z VIP `10.101.254.100` i dokładnym wiekiem `00:14:22` do korelacji zmian.',
      comparisonTable: {
        title: 'Punkty kontrolne widoczności EVPN Multi-Site w płaszczyznach EuroForge',
        headers: ['Komenda kontrolna', 'Rola węzła', 'Wskaźnik prawidłowy', 'Wskazówka awarii / błędu'],
        rows: [
          ['`show nve multisite dci-links` / `fabric-links`', 'BGW (`ALPHA/BETA/GAMMA`)', 'Oba rodzaje łączy `Up`', 'Brak `dci-tracking` lub `fabric-tracking` psuje przełączanie'],
          ['`show nve peers`', 'BGW', 'Peery `Fabric` = lokalne Leafy; `DCI` = zdalne VIP', 'Brak peera `DCI`: brak osiągalności VIP lub brak `multisite` na VNI'],
          ['`show bgp l2vpn evpn <prefix>`', '`ISN-RS-01` / BGW', 'Next-hop = VIP źródłowego BGW (`10.101.254.100`), ważny RMAC', 'Wyciek IP lokalnego Leafa na ISN lub niezgodność RT'],
          ['`show l2route evpn mac-ip`', 'Zdalny Leaf (`BETA-LEAF-01`)', 'Host zsynchronizowany z lokalnymi tablicami MAC/ARP', 'Utknięcie w BGP bez `l2route` wskazuje brak lokalnego VRF/L2VNI'],
          ['Wiek ścieżki BGP vs log NDFC', '`ND-CLUSTER-01` + BGW', 'Wiek trasy odpowiada planowanemu oknu', 'Zbieżność z nieplanowanym wdrożeniem/CLI = bezpośrednia przyczyna']
        ]
      },
      troubleshooting: [
        {
          symptom: '`ISN-RS-01` posiada trasy EVPN Type-2 dla `TENANT-ERP` z `DC-ALPHA`, ale `BETA-LEAF-01` ich nie instaluje, a `show nve peers` na `BETA-BGW-01` nie ma `10.101.254.100`',
          causes: [
            'VNI na `BETA-BGW-01/02` nie ma `multisite ingress-replication` (lub `multisite mcast-group`) albo `Route-Target` importu dla `TENANT-ERP` różni się między `DC-ALPHA` i `DC-BETA`.',
            'Ewentualnie `BETA-BGW-01` nie ma trasy underlay do Anycast VIP `10.101.254.100/32`, przez co BGP odrzuca next-hop.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn` na `BETA-BGW-01` pod kątem `inaccessible` next-hop `10.101.254.100` oraz `show ip route 10.101.254.100`.',
            'Zweryfikuj flagi replikacji Multi-Site w `show nve vni` oraz spójność `route-target import/export` między `DC-ALPHA` i `DC-BETA`.'
          ]
        },
        {
          symptom: 'Ruch międzyośrodkowy działa przez `ALPHA-BGW-01`, ale zanika za każdym razem, gdy przepływy haszują się na `ALPHA-BGW-02`',
          causes: [
            '`ALPHA-BGW-02` stracił łącze `evpn multisite fabric-tracking` do `ALPHA-SPINE-01/02` lub pominięto na nim nowy L2VNI/L3VNI w `interface nve1`.',
            'Ponieważ `ALPHA-BGW-01` i `ALPHA-BGW-02` współdzielą Anycast VIP `10.101.254.100`, zdalne ośrodki nadal haszują połowę ruchu zwrotnego na uszkodzony `ALPHA-BGW-02`.'
          ],
          resolution: [
            'Porównaj `show nve multisite fabric-links`, `show nve multisite dci-links` oraz `show nve vni` równolegle na `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
            'Napraw brakujący VNI lub łącze fabric na `ALPHA-BGW-02` i zweryfikuj prawidłowe wycofanie VIP przez mechanizm `tracking`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show nve peers` na `ALPHA-BGW-01` pokazuje zarówno VTEP pojedynczych Leafów, jak i zdalne Anycast VIP innych BGW?',
          a: 'B1-B2: BGW spina lokalną fabrykę z międzyośrodkowym DCI, utrzymując dwa oddzielne zbiory peerów VXLAN. Szczegóły Senior: W EVPN Multi-Site `ALPHA-BGW-01` zestawia relacje `Fabric` do lokalnych Leafów (`10.101.0.x`) oraz relacje `DCI` do Anycast VIP zdalnych BGW (`10.102.254.100`, `10.103.254.100`), kończąc i ponownie enkapsulując VXLAN, aby skala VTEP nie wyciekała między ośrodkami. Uzupełnienie: Co się stanie, jeśli IP lokalnego Leafa wycieknie na `ISN-RS-01`? Zdalne Leafy nie znają tras do lokalnych VTEP w DCI, co powoduje cichy blackholing.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co się stanie operacyjnie, jeśli na `ALPHA-BGW-01` brakuje lub błędnie skonfigurowano `evpn multisite dci-tracking`?',
          a: 'B1-B2: Po utracie wszystkich łączy DCI bez tracking BGW może nadal przyciągać lokalny ruch na wspólny Anycast VIP i go tracić. Szczegóły Senior: Z `evpn multisite dci-tracking` awaria wszystkich łączy DCI na `ALPHA-BGW-01` automatycznie powstrzymuje go przed przyciąganiem ruchu międzyośrodkowego z fabryki, kierując przepływy na `ALPHA-BGW-02`. Analogicznie `fabric-tracking` chroni przed przyciąganiem ruchu z DCI przez odizolowany BGW. Uzupełnienie: Które komendy szybko sprawdzają oba stany? `show nve multisite dci-links` i `show nve multisite fabric-links`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W `show bgp l2vpn evpn` na `BETA-BGW-01` widać trasę Type-5 z `ISN-RS-01`, ale `BETA-LEAF-01` jej nie otrzymuje. Wymień trzy przyczyny.',
          a: 'B1-B2: Sprawdź osiągalność next-hopu zdalnego BGW VIP, import Route-Target VRF oraz powiązanie L3VNI. Szczegóły Senior: Po pierwsze, jeśli `BETA-BGW-01` nie ma trasy underlay do `10.101.254.100` (`inaccessible`), BGP nie wybierze ścieżki jako best. Po drugie, niezgodność `route-target` w `TENANT-ERP` odrzuca trasę z VRF. Po trzecie, brak `vni <L3VNI> associate-vrf` lub polityki `next-hop-self` na `BETA-BGW-01` blokuje eksport do `BETA-LEAF-01`. Uzupełnienie: Które polecenie potwierdza eksport z `BETA-BGW-01` do `BETA-LEAF-01`? `show bgp l2vpn evpn neighbors <BETA-LEAF-01-IP> advertised-routes`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak korelować znaczniki czasu ścieżek `show bgp l2vpn evpn` ze zdarzeniami kontrolera podczas diagnozy okresowej awarii jednego BGW?',
          a: 'B1-B2: Porównuj wiek aktualizacji BGP na obu BGW ośrodka z dziennikiem audytu NDFC według zsynchronizowanego czasu UTC. Szczegóły Senior: Gdy `ALPHA-BGW-01` wykazuje wiek ścieżki `42d`, a `ALPHA-BGW-02` `00:08:15` dla `TENANT-ERP`, sprawdź historię wdrożeń `ND-CLUSTER-01` i UTC syslog w okolicach `T - 8m15s`. Rozbieżność często ujawnia nieudany przyrostowy push szablonu, przypadkową edycję `route-map` lub lokalny flap underlay na `ALPHA-BGW-02`. Porównanie `show nve vni` i `show bgp l2vpn evpn` między parą BGW wskazuje asymetryczny dryf. Uzupełnienie: Czy czyścić BGP na `ALPHA-BGW-01` dla „synchronizacji”? Nie—naprawa `ALPHA-BGW-02` nie przerywa zdrowej ścieżki.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Śledzenie tras EVPN Type-2 i Type-5 między dwoma ośrodkami EuroForge',
        objectives: [
          'Prześledzić dokładne transformacje next-hop od `ALPHA-LEAF-01` przez `ALPHA-BGW-01` i `ISN-RS-01` do `BETA-LEAF-01`',
          'Wykryć asymetryczny dryf Anycast BGW między `ALPHA-BGW-01` i `ALPHA-BGW-02`'
        ],
        steps: [
          'Wykonaj `show nve multisite status`, `show nve multisite dci-links` i `show nve peers` na `ALPHA-BGW-01` i `ALPHA-BGW-02`.',
          'Sprawdź `show bgp l2vpn evpn` dla `10.11.10.0/24` na `ALPHA-LEAF-01`, `ALPHA-BGW-01`, `ISN-RS-01` i `BETA-BGW-01`, notując Next-Hop oraz Router-MAC na każdym skoku.',
          'Porównaj wiek ścieżki BGP (`age`) z symulowanym dziennikiem wdrożeń `ND-CLUSTER-01`, aby wykazać związek przyczynowy.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. ms5d2c-ops-drift-compliance-auditing
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-drift-compliance-auditing',
    {
      title: 'Безперервне управління дрейфом конфігурацій і реконструкція хронології змін до інциденту',
      designBrief:
        'Усувайте несанкціонований ручний дрейф CLI у фабриках під керуванням NDFC (DC-ALPHA, DC-BETA, DR-GAMMA), розмежовуйте безпечні винятки від небезпечних Out-of-Sync і відтворюйте точну хронологію змін перед інцидентом.',
      overview:
        'Навіть у добре автоматизованих фабриках NDFC під час термінових інцидентів виникає **дрейф конфігурації**: інженер заходить по SSH на `ALPHA-LEAF-02`, змінює MTU порту, додає статичний маршрут у `TENANT-SHARED` чи змінює VLAN доступу—і забуває узгодити `ND-CLUSTER-01`. За кілька днів інший запуск NDFC `Recalculate & Deploy` або стирає аварійний фікс (повторюючи збій), або блокує розгортання статусом `Out-of-Sync` на 40 комутаторах. Зріле управління дрейфом поєднує моніторинг **відповідності NDFC (`CC`)**, NX-OS `show accounting log` + diff-архіви та сувору **реконструкцію хронології** перед будь-яким виправленням.',
      keyConcepts: [
        {
          term: 'Класифікація дрейфу наміру проти робочого стану',
          detail: 'Поділяйте знахідки NDFC `Out-of-Sync` на три категорії: (1) **небезпечний операційний дрейф** (змінені `route-map`, розбіжність `vPC` MTU, ручні правки RT), (2) **тіньові аварійні фікси**, які потрібно перенести в шаблони NDFC, та (3) **очікувані діагностичні профілі**, оформлені через затверджений freeform/policy.'
        },
        {
          term: 'Реконструкція передінцидентної хронології змін',
          detail: 'Відновлюйте вікно 24–72 години до інциденту з чотирьох джерел: історії розгортань NDFC, NX-OS `show accounting log` (точна команда CLI, користувач, IP, час), diff резервних копій у `bootflash:`/Git і часової шкали аномалій NDI на `ND-CLUSTER-01`.'
        },
        {
          term: 'Чому сліпий «Deploy All» на фабриках Out-of-Sync небезпечний',
          detail: 'Натискання `Recalculate & Deploy` нарозбір на фабриці `Out-of-Sync` може згенерувати команди видалення `no ...` для ручних VRF, статичних маршрутів або аварійних ACL, від яких залежить живий трафік `TENANT-ERP`.'
        },
        {
          term: 'Процес узгодження екстрених CLI-правок (Break-Glass)',
          detail: 'Коли SSH-правка неминуча під час Sev-1, одразу привʼяжіть її до інциденту, перенесіть у політику або freeform-блок NDFC упродовж 24 годин і перевірте `Pending Config` на відсутність небажаних видалень.'
        }
      ],
      architectureDetails: [
        {
          title: 'Конвеєр виявлення дрейфу та реконструкції хронології у EuroForge',
          detail:
            'ASCII-процес управління:\n```\n[Emergency / Ad-Hoc SSH Edit on ALPHA-LEAF-02] ---> [NX-OS Accounting Log + Archive Diff]\n         |\n         v (NDFC Periodic Compliance Poll)\n[ND-CLUSTER-01 Flags: Out-of-Sync (CC)] ---> [Preview Diff (Pending Config)]\n         |---> Safe Policy? ---> [Import into NDFC Freeform/Template -> Deploy]\n         |---> Unauthorized? --> [Ticket Correlation -> Staged Rollback/Reconcile]\n```'
        },
        {
          title: 'Кореляція NX-OS Accounting Log і контрольних точок',
          detail:
            'Увімкніть `aaa accounting default` (і локальний `show accounting log`) та автоматичне архівування конфігів (`feature scheduler` або резервне копіювання NDFC) у `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` та `ISN-RS-01/02`, щоб навіть незадокументовані CLI-правки лишали слід.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не запускайте NDFC `Deploy` для зняття тривоги `Out-of-Sync` без посторінкової перевірки всього `Pending Config` (особливо рядків `no ...` та `shut`) на всіх пристроях; автоматичне стирання невідомого дрейфу може розірвати активні лінки `TENANT-ERP` або `FW-ALPHA-HA`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед узгодженням дрейфу через NDFC чи CLI збережіть поточну конфігурацію (`copy running-config bootflash:pre-reconcile.cfg`) і створіть NX-OS `checkpoint pre-reconcile`. Узгоджуйте по одному комутатору чи парі у схваленому вікні, щоб `rollback running-config checkpoint pre-reconcile` миттєво повернув стан.'
        }
      ],
      cliTitles: [
        'Реконструкція останніх CLI-змін і diff конфігурації у NX-OS 10.4(x) (Simulated evidence)',
        'Симульований звіт дрейфу відповідності NDFC (ND-CLUSTER-01) і перегляд змін (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show accounting log` виявляє точного SSH-користувача (`netops-oncall`), час (`01:42:11`) і команди CLI, що знизили MTU `Eth1/14` до `1500`, а `show diff rollback-patch` та перегляд `ND-CLUSTER-01` підтверджують точний збіг перед виправленням.',
      comparisonTable: {
        title: 'Джерела аудиту дрейфу й хронології змін у EuroForge',
        headers: ['Артефакт аудиту', 'Основне джерело', 'Що саме доводить', 'Сліпа зона при ізольованому використанні'],
        rows: [
          ['Відповідність NDFC (`CC`)', '`ND-CLUSTER-01`', 'Точна дельта між наміром контролера та `running-config`', 'Не завжди показує, *хто* і *навіщо* виконав SSH-команду'],
          ['NX-OS `show accounting log`', 'Кожен Leaf / Spine / BGW / ISN', 'Точна команда CLI, користувач, IP-джерело та час', 'Локальний буфер перезаписується без відправки у SIEM/TACACS+'],
          ['`show diff rollback-patch`', 'Checkpoint NX-OS проти `running-config`', 'Порядковий семантичний diff проти знімка до зміни', 'Вимагає дисциплінованого створення checkpoint до змін'],
          ['Історія розгортань NDFC', '`ND-CLUSTER-01`', 'Схвалені пуші контролера, версії шаблонів і статуси', 'Не бачить прямих позасмугових CLI-правок по SSH'],
          ['Кореляція змін NDI', '`ND-CLUSTER-01` NDI', 'Накладення сплесків збоїв на часову шкалу змін', 'Потребує синхронного NTP на комутаторах і контролері']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кожен запуск NDFC `Recalculate & Deploy` у `DC-BETA` пропонує видалити статичний маршрут `TENANT-SHARED`, потрібний для `FW-BETA-HA`',
          causes: [
            'Під час минулого інциденту інженер додав статичний маршрут напряму через SSH на `BETA-BGW-01/02`, не створивши відповідної політики чи freeform у NDFC.',
            'Оскільки NDFC вважає власну базу авторитетною, кожна синхронізація намагається стерти немодельовані рядки CLI.'
          ],
          resolution: [
            'НЕ натискайте Deploy; скопіюйте точну конфігурацію маршруту з `Pending Config`.',
            'Додайте відповідну політику статичного маршруту (або freeform) у `ND-CLUSTER-01`, перевірте відсутність деструктивних рядків `no` у `Recalculate` і поверніть `In-Sync`.'
          ]
        },
        {
          symptom: 'Мультисайтова аварія почалася о `02:00 UTC`, проте NDFC показує нуль розгортань із `18:00 UTC` попереднього дня',
          causes: [
            'Хтось оминув `ND-CLUSTER-01` і змінив `ISN-RS-01` або `ALPHA-BGW-01` напряму по CLI, або зовнішня зміна на `FW-ALPHA-HA` чи каналі оператора змінила маршрутизацію.',
            'Опора виключно на журнал розгортань контролера не фіксує ручних CLI-правок і зовнішніх змін.'
          ],
          resolution: [
            'Перевірте `show accounting log` і журнали TACACS+ на BGW та `ISN-RS-01/02` у вікні `01:45–02:05 UTC`.',
            'Запустіть `show diff rollback-patch` проти останньої еталонної копії, щоб виявити невідстежені зміни CLI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому небезпечно наосліп натискати «Deploy» на комутаторі NDFC зі статусом `Out-of-Sync` під час виробничого інциденту?',
          a: 'B1-B2: NDFC може видалити екстрені CLI-виправлення чи немодельовані маршрути, на яких зараз тримаються робочі застосунки. Деталі Senior: NDFC вважає свій намір у БД істиною; якщо інженер раніше додав статичний маршрут `TENANT-ERP`, QoS-політику чи сусіда BGP через SSH без оновлення NDFC, `Recalculate & Deploy` згенерує команди `no ...` для їх стирання. Завжди переглядайте кожен рядок `Pending Config`. Уточнення: Як правильно оформити постійну позасмугову CLI-правку? Імпортувати її в політику чи freeform-блок NDFC до розгортання.',
          difficulty: 'Foundation'
        },
        {
          q: 'Які чотири джерела потрібно обʼєднати, щоб побудувати повну передінцидентну хронологію змін у EuroForge?',
          a: 'B1-B2: Поєднайте історію розгортань NDFC, журнали обліку команд комутатора, diff конфігурацій і часову шкалу NDI/syslog. Деталі Senior: Історія NDFC фіксує планові пуші контролера; `show accounting log` / TACACS+ фіксує прямі SSH-правки; порівняння з еталонами (`show diff rollback-patch`) виявляє точні зміни рядків; NDI/syslog привʼязує початок симптомів до мілісекунди. Уточнення: Чому локальний `show accounting log` може не мати змін триденної давнини? Його кільцевий буфер перезаписується при інтенсивній автоматизації без централізованого TACACS+/SIEM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як правильно супроводжувати легітимну екстрену CLI-правку Sev-1 на `ALPHA-BGW-01` у фабриці під керуванням NDFC?',
          a: 'B1-B2: Негайно зафіксуйте екстрену зміну в тікеті та перенесіть її до NDFC упродовж 24 годин, щоб наступні розгортання її не затерли. Деталі Senior: Зробіть `checkpoint` до правки, внесіть мінімальний точковий фікс, занотуйте в інциденті, а потім змоделюйте намір у `ND-CLUSTER-01` (через шаблон або `freeform`), переконавшись, що `Recalculate` повертає `In-Sync` без небажаних diff. Уточнення: Чому не можна залишати комутатори в постійному `Out-of-Sync`? Втрачається безпека автоматизованих оновлень і накопичується прихований дрейф.',
          difficulty: 'Senior'
        },
        {
          q: 'Припустімо, `ALPHA-BGW-01` і `ALPHA-BGW-02` показують `In-Sync` у `ND-CLUSTER-01`, проте `ISN-RS-01` демонструє асиметричний пріоритет маршрутів. Як усе ще можливий дрейф?',
          a: 'B1-B2: Могли змінитися зовнішні вузли поза сферою NDFC (`ISN-RS-01`, `FW-ALPHA-HA`, `DCI-CARRIER-A`) або операційний стан на кшталт `bgp graceful-shutdown`. Деталі Senior: Комплаєнс NDFC перевіряє лише керовані пристрої та модельовані блоки конфігурації. Ручні правки на некерованих маршрутних серверах ISN, міжмережевих екранах або роутерах оператора—чи тимчасові runtime-стани—створюють асиметрію за зеленого `In-Sync` у фабриці. Поширте архівування й аудит на `ISN-RS-01/02` та `FW-ALPHA/BETA-HA`. Уточнення: Як залучити `ISN-RS-01/02` під аудит NDFC? Додати їх у зовнішню або LAN Classic фабрику в режимі аудиту чи управління.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Реконструкція позасмугового CLI-дрейфу та безпечне узгодження з NDFC',
        objectives: [
          'Використовувати `show accounting log` і `show diff rollback-patch` для точного пошуку несанкціонованих CLI-правок',
          'Класифікувати рядки `Pending Config` у NDFC перед вибором між Deploy та імпортом наміру'
        ],
        steps: [
          'Створіть базовий `checkpoint golden-test` на лабораторному Leaf, після чого змініть MTU інтерфейсу та `maximum-paths` BGP через CLI.',
          'Перегляньте `show accounting log` і `show diff rollback-patch checkpoint golden-test running-config` для відновлення хронології.',
          'Проаналізуйте симульований перегляд NDFC `Pending Config` і визначте критерії прийняття перезапису NDFC проти імпорту аварійного фіксу.'
        ]
      }
    },
    {
      title: 'Ciągłe zarządzanie dryfem konfiguracji i rekonstrukcja osi czasu zmian przed incydentem',
      designBrief:
        'Wyeliminuj nieudokumentowany ręczny dryf CLI w fabrykach zarządzanych przez NDFC (DC-ALPHA, DC-BETA, DR-GAMMA), odróżniaj bezpieczne wyjątki od ryzykownych stanów Out-of-Sync i odtwarzaj dokładną oś zmian przed awarią.',
      overview:
        'Nawet w dobrze zautomatyzowanych fabrykach NDFC podczas pilnych incydentów pojawia się **dryf konfiguracji**: inżynier loguje się bezpośrednio przez SSH na `ALPHA-LEAF-02`, zmienia MTU portu, dodaje trasę statyczną w `TENANT-SHARED` lub koryguje VLAN dostępowy—zapominając zaktualizować `ND-CLUSTER-01`. Kilka dni później niezwiązane wdrożenie NDFC `Recalculate & Deploy` nadpisuje poprawkę awaryjną (powtarzając awarię) albo blokuje wdrożenia statusem `Out-of-Sync` na 40 przełącznikach. Dojrzałe zarządzanie łączy stały monitoring **NDFC Configuration Compliance (`CC`)**, NX-OS `show accounting log` + porównania archiwów oraz ścisłą **rekonstrukcję osi czasu** przed każdą naprawą.',
      keyConcepts: [
        {
          term: 'Klasyfikacja dryfu intencji względem stanu bieżącego',
          detail: 'Dziel wykrycia NDFC `Out-of-Sync` na trzy grupy: (1) **ryzykowny dryf operacyjny** (zmienione `route-map`, niezgodność `vPC` MTU, ręczne edycje RT), (2) **ukryte poprawki awaryjne**, które należy przenieść do szablonów NDFC, oraz (3) **zatwierdzone profile diagnostyczne** realizowane przez szablony/freeform.'
        },
        {
          term: 'Rekonstrukcja osi czasu zmian przed incydentem',
          detail: 'Odtwarzaj okno 24–72 godzin przed awarią z czterech źródeł: historii wdrożeń NDFC, NX-OS `show accounting log` (dokładna komenda CLI, użytkownik, IP, czas), różnic kopii zapasowych w `bootflash:`/Git oraz osi anomalii NDI na `ND-CLUSTER-01`.'
        },
        {
          term: 'Dlaczego ślepe „Deploy All” w fabryce Out-of-Sync jest groźne',
          detail: 'Kliknięcie `Recalculate & Deploy` na fabryce `Out-of-Sync` bez analizy potrafi wygenerować komendy `no ...` usuwające ręczne VRF-y, trasy statyczne czy awaryjne listy ACL podtrzymujące żywy ruch `TENANT-ERP`.'
        },
        {
          term: 'Proces uzgadniania awaryjnych zmian CLI (Break-Glass)',
          detail: 'Gdy edycja SSH jest konieczna podczas Sev-1, od razu powiąż ją ze zgłoszeniem, przenieś do polityki lub bloku freeform NDFC w ciągu 24 godzin i sprawdź podgląd `Pending Config` pod kątem braku niechcianych usunięć.'
        }
      ],
      architectureDetails: [
        {
          title: 'Potok wykrywania dryfu i rekonstrukcji osi czasu w EuroForge',
          detail:
            'Schemat ASCII zarządzania:\n```\n[Emergency / Ad-Hoc SSH Edit on ALPHA-LEAF-02] ---> [NX-OS Accounting Log + Archive Diff]\n         |\n         v (NDFC Periodic Compliance Poll)\n[ND-CLUSTER-01 Flags: Out-of-Sync (CC)] ---> [Preview Diff (Pending Config)]\n         |---> Safe Policy? ---> [Import into NDFC Freeform/Template -> Deploy]\n         |---> Unauthorized? --> [Ticket Correlation -> Staged Rollback/Reconcile]\n```'
        },
        {
          title: 'Korelacja NX-OS Accounting Log i punktów kontrolnych',
          detail:
            'Włącz `aaa accounting default` (oraz lokalny `show accounting log`) i automatyczną archiwizację konfiguracji (`feature scheduler` lub harmonogram NDFC) w `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` i `ISN-RS-01/02`, aby nawet nieudokumentowane edycje CLI zostawiały ślad audytowy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie uruchamiaj NDFC `Deploy` w celu wyczyszczenia alarmu `Out-of-Sync` bez przeczytania każdej linii `Pending Config` (zwłaszcza poleceń `no ...` i `shut`) na wszystkich urządzeniach; automatyczne nadpisanie nieznanego dryfu może zerwać aktywne łącza `TENANT-ERP` lub `FW-ALPHA-HA`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed uzgadnianiem dryfu przez NDFC lub CLI zarchiwizuj bieżącą konfigurację (`copy running-config bootflash:pre-reconcile.cfg`) i utwórz `checkpoint pre-reconcile`. Uzgadniaj po jednym przełączniku lub parze w zatwierdzonym oknie, aby `rollback running-config checkpoint pre-reconcile` natychmiast cofnął regresję.'
        }
      ],
      cliTitles: [
        'Rekonstrukcja ostatnich zmian CLI i porównanie konfiguracji w NX-OS 10.4(x) (Simulated evidence)',
        'Symulowany raport dryfu zgodności NDFC (ND-CLUSTER-01) i podgląd zmian (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show accounting log` wskazuje dokładnego użytkownika SSH (`netops-oncall`), czas (`01:42:11`) i polecenia CLI obniżające MTU `Eth1/14` do `1500`, a `show diff rollback-patch` wraz z podglądem `ND-CLUSTER-01` potwierdzają pełną zgodność przed korektą.',
      comparisonTable: {
        title: 'Źródła audytu dryfu i rekonstrukcji osi czasu w EuroForge',
        headers: ['Artefakt audytu', 'Główne źródło', 'Co dokładnie udowadnia', 'Martwe pole przy użyciu w izolacji'],
        rows: [
          ['Zgodność NDFC (`CC`)', '`ND-CLUSTER-01`', 'Dokładna różnica między intencją kontrolera a `running-config`', 'Nie zawsze pokazuje, *kto* i *dlaczego* wydał komendę SSH'],
          ['NX-OS `show accounting log`', 'Każdy Leaf / Spine / BGW / ISN', 'Dokładna komenda CLI, użytkownik, źródłowe IP i czas', 'Lokalny bufor kołowy nadpisuje się bez wysyłki do SIEM/TACACS+'],
          ['`show diff rollback-patch`', 'Checkpoint NX-OS vs `running-config`', 'Semantyczny diff linia po linii względem migawki przed zmianą', 'Wymaga zdyscyplinowanego tworzenia checkpointów przed zmianami'],
          ['Historia wdrożeń NDFC', '`ND-CLUSTER-01`', 'Zatwierdzone wdrożenia kontrolera, wersje szablonów i wyniki', 'Niewidoczna dla bezpośrednich edycji CLI przez SSH'],
          ['Korelacja zmian NDI', '`ND-CLUSTER-01` NDI', 'Skoki awarii nałożone czasowo na zmiany konfiguracji', 'Wymaga zsynchronizowanego NTP na przełącznikach i kontrolerze']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Każde NDFC `Recalculate & Deploy` w `DC-BETA` proponuje usunięcie trasy statycznej `TENANT-SHARED` wymaganej przez `FW-BETA-HA`',
          causes: [
            'Podczas wcześniejszego incydentu inżynier dodał trasę statyczną bezpośrednio przez SSH na `BETA-BGW-01/02`, nie tworząc pasującej polityki lub bloku freeform w NDFC.',
            'Ponieważ NDFC traktuje swoją bazę jako nadrzędną, każda synchronizacja próbuje usunąć nieujęte w modelu linie CLI.'
          ],
          resolution: [
            'NIE klikaj Deploy; odczytaj dokładną definicję trasy z `Pending Config`.',
            'Utwórz odpowiednią politykę trasy statycznej (lub freeform) w `ND-CLUSTER-01`, potwierdź w `Recalculate` brak destrukcyjnych linii `no` i przywróć stan `In-Sync`.'
          ]
        },
        {
          symptom: 'Awaria wieloobiektowa rozpoczęła się o `02:00 UTC`, jednak NDFC wykazuje zero wdrożeń od `18:00 UTC` poprzedniego dnia',
          causes: [
            'Ktoś ominął `ND-CLUSTER-01` i zmodyfikował `ISN-RS-01` lub `ALPHA-BGW-01` bezpośrednio przez CLI albo zmiana zewnętrzna na `FW-ALPHA-HA` czy u operatora zmieniła routing.',
            'Opieranie się wyłącznie na historii wdrożeń kontrolera pomija bezpośrednie edycje CLI i zmiany u zewnętrznych peerów.'
          ],
          resolution: [
            'Sprawdź `show accounting log` i logi TACACS+ na BGW oraz `ISN-RS-01/02` w oknie `01:45–02:05 UTC`.',
            'Uruchom `show diff rollback-patch` względem ostatniej bazowej kopii zapasowej, aby wykryć nieśledzone edycje CLI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego klikanie na ślepo „Deploy” na przełączniku NDFC w stanie `Out-of-Sync` jest niebezpieczne podczas incydentu produkcyjnego?',
          a: 'B1-B2: NDFC może usunąć awaryjne poprawki CLI lub nieujęte w modelu trasy, z których korzystają żywe aplikacje. Szczegóły Senior: NDFC traktuje swoją bazę intencji jako źródło prawdy; jeśli inżynier wcześniej dodał trasę statyczną `TENANT-ERP`, politykę QoS lub sąsiada BGP przez SSH bez aktualizacji NDFC, `Recalculate & Deploy` wygeneruje polecenia `no ...` kasujące te zmiany. Zawsze weryfikuj każdą linię `Pending Config`. Uzupełnienie: Jak poprawnie utrwalić potrzebną zmianę CLI? Przenieść ją do polityki lub bloku freeform NDFC przed wdrożeniem.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jakie cztery źródła należy połączyć, aby zbudować kompletną oś czasu zmian przed incydentem w EuroForge?',
          a: 'B1-B2: Połącz historię wdrożeń NDFC, logi rozliczania poleceń przełącznika, porównania konfiguracji oraz oś czasu NDI/syslog. Szczegóły Senior: Historia NDFC rejestruje planowane wdrożenia kontrolera; `show accounting log` / TACACS+ rejestruje bezpośrednie edycje SSH; porównania z kopiami wzorcowymi (`show diff rollback-patch`) pokazują dokładne linie; NDI/syslog wiąże początek symptomów z dokładnością do milisekundy. Uzupełnienie: Dlaczego lokalny `show accounting log` może nie zawierać zmian sprzed trzech dni? Jego bufor kołowy nadpisuje się przy dużej automatyzacji bez centralnego TACACS+/SIEM.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak prawidłowo obsłużyć uzasadnioną awaryjną zmianę CLI podczas Sev-1 na `ALPHA-BGW-01` w fabryce zarządzanej przez NDFC?',
          a: 'B1-B2: Natychmiast udokumentuj zmianę w zgłoszeniu i przenieś ją do NDFC w ciągu 24 godzin, aby kolejne wdrożenia jej nie nadpisały. Szczegóły Senior: Utwórz `checkpoint` przed edycją, wprowadź minimalną poprawkę CLI, zapisz ją w zgłoszeniu incydentu, a następnie zamodeluj intencję w `ND-CLUSTER-01` (przez szablon lub `freeform`), potwierdzając, że `Recalculate` osiąga `In-Sync` bez niespodziewanych różnic. Uzupełnienie: Dlaczego nie zostawiać przełączników na stałe w `Out-of-Sync`? Traci się bezpieczeństwo zautomatyzowanych wdrożeń i narasta ukryty dryf.',
          difficulty: 'Senior'
        },
        {
          q: 'Załóżmy, że `ALPHA-BGW-01` i `ALPHA-BGW-02` pokazują `In-Sync` w `ND-CLUSTER-01`, ale `ISN-RS-01` wykazuje asymetryczną preferencję tras. Jak nadal może występować dryf?',
          a: 'B1-B2: Zmianie mogły ulec urządzenia poza zakresem NDFC (`ISN-RS-01`, `FW-ALPHA-HA`, `DCI-CARRIER-A`) lub stany operacyjne takie jak `bgp graceful-shutdown`. Szczegóły Senior: Zgodność NDFC audytuje tylko urządzenia i bloki objęte zakresem zarządzanej fabryki. Ręczne zmiany na niezarządzanych serwerach tras ISN, zaporach czy routerach operatora—bądź przejściowe stany runtime—tworzą asymetrię mimo zielonego `In-Sync` w fabryce. Rozszerz archiwizację i audyt na `ISN-RS-01/02` oraz `FW-ALPHA/BETA-HA`. Uzupełnienie: Jak objąć `ISN-RS-01/02` audytem NDFC? Umieścić je w fabryce External lub LAN Classic w trybie audytu bądź zarządzania.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Rekonstrukcja pozapasmowego dryfu CLI i bezpieczne uzgadnianie z NDFC',
        objectives: [
          'Wykorzystywać `show accounting log` i `show diff rollback-patch` do wskazywania nieautoryzowanych zmian CLI',
          'Klasyfikować linie `Pending Config` w NDFC przed wyborem między Deploy a importem intencji'
        ],
        steps: [
          'Utwórz bazowy `checkpoint golden-test` na laboratoryjnym Leafie, a następnie zmień MTU interfejsu oraz `maximum-paths` BGP przez CLI.',
          'Sprawdź `show accounting log` i `show diff rollback-patch checkpoint golden-test running-config`, aby odtworzyć oś czasu edycji.',
          'Przeanalizuj symulowany podgląd NDFC `Pending Config` i określ zasady wyboru między nadpisaniem z NDFC a importem poprawki awaryjnej.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. ms5d2c-ops-false-green-app-vs-evpn
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-false-green-app-vs-evpn',
    {
      title: 'Розбір: Моніторинг зелений і EVPN здоровий, але застосунок/DNS не працює (Ізоляція App/DB/DNS проти мережі)',
      designBrief:
        'Розвʼязуйте ескалації «усе в NDFC/NDI зелене, але TENANT-ERP падає», доводячи справність фабрики детермінованими зондами й ізолюючи збої DNS, стану NGFW/TCP MSS та застосунку/БД.',
      overview:
        'Один із найскладніших сценаріїв рівня Principal — інцидент **«хибнозелений»**: `ND-CLUSTER-01` показує 100% зелені фабрики, `show bgp l2vpn evpn` стабільний між `DC-ALPHA` і `DC-BETA`, а ICMP `ping` проходить—проте веб-рівень `TENANT-ERP` зависає під час звернень до БД у `DC-BETA` чи резолверів DNS у `TENANT-SHARED`. Звинувачення оверлею EVPN марнує години, коли проблема лежить на **межі рівнів 14–17**: split-brain DNS у `TENANT-SHARED`, асиметрична маршрутизація станів або таймаути на `FW-ALPHA-HA`/`FW-BETA-HA`, прострочені TLS-сертифікати, вичерпання пулу зʼєднань БД або `iptables`/NIC offload на хості. Детерміновані **докази межі мережа-застосунок** швидко відокремлюють транспорт від сервісу.',
      keyConcepts: [
        {
          term: 'Чому зелений ICMP Ping і BGP недостатні для доказу роботи сервісу',
          detail: 'ICMP Echo використовує дрібні безстанові пакети, які оминають інспекцію портів TCP 443/1521 на міжмережевому екрані, резолвінг DNS, черги сокетів ОС і TLS-рукостискання. Зелений `ping` доводить базову IP-досяжність, а не справність L4–L7.'
        },
        {
          term: 'Міжсайтовий DNS і сервісна досяжність (`TENANT-SHARED`)',
          detail: 'Коли `TENANT-ERP` у `DC-ALPHA` звертається до DNS `TENANT-SHARED` (`10.13.53.10`) у `DC-BETA` (або локальних Anycast DNS VIP), застарілі записи після DR-тестів, фрагментація UDP EDNS0 або блокування TCP/53 імітують мережеву аварію.'
        },
        {
          term: 'Асиметрія станів Stateful Firewall (`FW-ALPHA-HA` / `FW-BETA-HA`)',
          detail: 'У мультисайтових схемах із локальними парами NGFW, якщо `TENANT-ERP` шле SYN через `FW-ALPHA-HA`, а зворотний SYN-ACK повертається через DCI і `FW-BETA-HA` (який не знає про сесію), stateful-інспекція тихо скидає пакет за зелених таблиць EVPN.'
        },
        {
          term: 'Детермінований доказ TCP-рукостискання та сокета',
          detail: 'Пряме TCP-підключення (`nc -vz`, `curl -v` або L4-зонд) із підмережі джерела до IP:порт сервісу чітко ділить транспорт L1–L15 (`SYN -> SYN-ACK` за < 5 мс) від перевантаження L16–L17 у БД/застосунку (TCP встановлюється, далі `RST` чи HTTP 503).'
        }
      ],
      architectureDetails: [
        {
          title: 'Межа ізоляції мережі та App/DNS/Firewall у EuroForge',
          detail:
            'ASCII-логіка ізоляції:\n```\n[App Timeout in DC-ALPHA (TENANT-ERP)] -> 1) Verify EVPN Type-2/5 + L3VNI FIB on ALPHA/BETA Leaves\n   |-> 2) Test DNS Lookup (`dig @10.13.53.10`) -> Fails? Isolate UDP/TCP 53 & TENANT-SHARED Route\n   |-> 3) Test Raw TCP Port (`SYN -> SYN-ACK` vs RST/Drop):\n          * No SYN-ACK, EVPN clean -> Inspect FW-ALPHA-HA / FW-BETA-HA Drops (Asymmetry/Policy)\n          * SYN-ACK < 5ms, App Hangs -> Hand Off Packet + Socket Proof to App/DB Owners\n```'
        },
        {
          title: 'Забезпечення симетрії між `FW-ALPHA-HA` і `FW-BETA-HA`',
          detail:
            'Переконайтеся, що Type-5 маршрути `TENANT-ERP` від `FW-ALPHA-HA` мають вищий Local Preference чи коротший AS-Path у `DC-ALPHA`, а `FW-BETA-HA` — у `DC-BETA` (або використовується SNAT / виділені сервісні VRF), щоб між-VRF потоки не проходили крізь різні екрани.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вимикайте stateful-перевірки TCP та не обходьте політики безпеки `FW-ALPHA-HA`/`FW-BETA-HA` під час діагностики «для перевірки»; це порушує сегментацію між `TENANT-ERP`, `TENANT-OT-WMS` і `TENANT-SHARED`. Спершу збирайте логи сесій/скидань і точкові дампи.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тримайте діагностичні тести у режимі read-only (`dig`, `nc`, `show bgp`, пошук сесій NGFW та обмежені дампи). Якщо потрібна схвалена правка маршрутної політики на межі `FW-ALPHA-HA`, попередньо зробіть знімок обох конфігурацій для миттєвого відкату.'
        }
      ],
      cliTitles: [
        'Доказ чистого EVPN Overlay та Border-шляху на ALPHA-LEAF-01 і ALPHA-BGW-01 (Simulated evidence)',
        'Перевірка DNS, TCP-рукостискання та таймінгів на рівні хоста і NGFW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-LEAF-01` підтверджує чисте розвʼязання FIB до `FW-ALPHA-HA` і `DC-BETA` BGW VIP, `dig` відповідає за 3 мс, чистий TCP `1521` зʼєднується за 4 мс (`connect=0.004s`), а HTTP `starttransfer=15.002s / http=503` обʼєктивно доводить проблему на рівні застосунку/БД, а не EVPN.',
      comparisonTable: {
        title: 'Ізоляція хибнозелених симптомів: Мережа vs DNS vs Firewall vs App/DB',
        headers: ['Спостережуваний симптом', 'Стан EVPN / FIB', 'Результат граничного тесту', 'Справжній власник збою і крок'],
        rows: [
          ['`ping` OK, `dig` періодично таймаутить', 'Чистий Type-5 до `TENANT-SHARED`', 'UDP 53 не відповідає або дає `SERVFAIL`', 'Команда DNS / інспекція UDP 53 на `FW-ALPHA-HA` чи збій служби DNS'],
          ['`ping` OK, TCP `SYN` без `SYN-ACK`', 'Чисті Type-2/5 на обох сайтах', '`nc -vz` таймаутить; `FW-BETA-HA` логує пропуск `SYN`', 'Мережа/Безпека: асиметрична маршрутизація між `FW-ALPHA-HA`/`FW-BETA-HA`'],
          ['TCP `SYN-ACK` за 4 мс, HTTP/БД висить 15 с', 'Чисті Type-2/5 і 0 втрат DCI', '`time_connect=0.004s`, `time_starttransfer=15s`', 'Команда App/DB: блокування пулу зʼєднань або повільний SQL'],
          ['TCP зʼєднується, миттєвий TLS/RST збій', 'Чисті L1–L13 та лічильники NVE', '`openssl s_client` показує прострочений сертифікат', 'Команда App/Platform: прострочений сертифікат або помилка SNI/проксі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після міграції ВМ `TENANT-ERP` із `DC-ALPHA` в `DC-BETA` між-VRF виклики до `TENANT-SHARED` тихо не проходять, хоча трафік усередині VRF працює',
          causes: [
            'Переміщена ВМ у `DC-BETA` надсилає між-VRF трафік через `FW-BETA-HA`, а зворотний трафік із `TENANT-SHARED` (що досі в `DC-ALPHA`) іде через `FW-ALPHA-HA`.',
            'Оскільки `FW-ALPHA-HA` не має запису сесії для `SYN`, що пройшов через `FW-BETA-HA`, він тихо відкидає `SYN-ACK`.'
          ],
          resolution: [
            'Перевірте таблиці сесій одночасно на `FW-ALPHA-HA` і `FW-BETA-HA` під час тестового `nc -vz`.',
            'Відновіть симетричний шлях через локальні пріоритети на межі Border (AS-Path / MED / Local-Pref) або SNAT.'
          ]
        },
        {
          symptom: '`ND-CLUSTER-01` на 100% зелений, проте пакетні завдання `TENANT-ERP` падають із `UnknownHostException` у `DC-ALPHA` та `DC-BETA`',
          causes: [
            'Після планового тесту DR у `DR-GAMMA` вторинні резолвери `TENANT-SHARED` закешували застарілі записи або DNS-ALG на NGFW відкинув великі відповіді EDNS0 UDP.',
            'BGP EVPN і `show nve peers` при цьому повністю здорові, бо IP-транспорт працює.'
          ],
          resolution: [
            'Виконайте `dig @10.13.53.10 +bufsize=1232` та `dig +tcp @10.13.53.10` з ураженої підмережі, щоб розмежувати записи DNS і фрагментацію UDP/ALG.',
            'Передайте застарілі записи адміністраторам DNS або скоригуйте інспекцію EDNS0/UDP на NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому чистий `ping` між `DC-ALPHA` і `DC-BETA` не доводить, що `TENANT-ERP` може дістатися своєї БД?',
          a: 'B1-B2: `ping` перевіряє лише базову IP-досяжність малими пакетами, оминаючи NGFW, порти TCP, DNS і сервіси застосунку. Деталі Senior: ICMP Echo не тестує правила станів TCP 1521/443 на NGFW, резолвінг EDNS0 DNS у `TENANT-SHARED`, черги сокетів ОС чи TLS. Завжди доповнюйте `show forwarding` утилітою `dig` і чистим виміром часу TCP (`nc -vz` / `curl -w`), щоб відокремити транспорт від L4–L7. Уточнення: Що доводить `time_connect=0.004s` за `time_starttransfer=15s`? Мережа й NGFW пропустили TCP за 4 мс; затримка у застосунку чи БД.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як виникає асиметрія stateful-екранів у мультисайтовій фабриці EVPN з `FW-ALPHA-HA` і `FW-BETA-HA`?',
          a: 'B1-B2: Вихідний пакет іде через NGFW одного сайту, а зворотний повертається через NGFW іншого сайту, який його блокує. Деталі Senior: Якщо `TENANT-ERP` у `DC-ALPHA` виходить до `TENANT-SHARED` через `FW-ALPHA-HA`, але `TENANT-SHARED` обирає Type-5 сумарний маршрут від `FW-BETA-HA` у `DC-BETA`, зворотний `SYN-ACK` приходить на `FW-BETA-HA` без активної сесії й тихо скидається. Таблиці EVPN при цьому зелені. Уточнення: Як швидко це довести? Одночасно перевірити лічильники невідомих сесій на `FW-ALPHA-HA` і `FW-BETA-HA` під час одного TCP-тесту.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Власник застосунку наполягає, що «мережа губить пакети», бо API `TENANT-ERP` повертає HTTP 503 кожні 20 секунд за зеленого NDFC. Які докази закриють суперечку?',
          a: 'B1-B2: Надайте перевірку FIB, нульові лічильники втрат на інтерфейсах/DCI та розкладку часу TCP-connect проти першого байта в `curl`. Деталі Senior: Зберіть три факти з одного 5-хвилинного вікна: (1) нульові дельти CRC/черг на `ALPHA-LEAF-01` і `ALPHA-BGW-01` з валідним `show forwarding`, (2) трасу TCP/ERSPAN, де `SYN -> SYN-ACK` завершується за < 5 мс із подальшою відповіддю HTTP `503` від самого сервера, і (3) метрики `curl -w` зі стабільним `time_connect` < 5 мс. HTTP 503 генерує сокет сервера, а не EVPN. Уточнення: А якщо ретрансмітується сам TCP `SYN`? Тоді проблема в мережі, NGFW або локальному NIC/`iptables`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як EuroForge має спроєктувати DNS (`TENANT-SHARED`) і stateful NGFW (`FW-ALPHA-HA`/`FW-BETA-HA`), щоб мобільність ВМ між сайтами не створювала хибнозелених збоїв?',
          a: 'B1-B2: Закріпіть локальні сервіси сайту через Anycast/пріоритети та забезпечте симетричну маршрутизацію крізь NGFW. Деталі Senior: Використовуйте локальні Anycast DNS VIP або GSLB для `TENANT-SHARED`, щоб хости `DC-ALPHA` запитували локальний DNS, та впровадьте жорсткі пріоритети маршрутів Border (AS-Path/MED або SNAT на виході NGFW / окремі сервісні VRF), щоб між-VRF сесії лишалися на NGFW вихідного сайту—або кластеруйте стани лише там, де дозволяє затримка DCI. Уточнення: Що станеться при розтягуванні stateful-кластера на 20 мс канал `DR-GAMMA`? Затримка синхронізації станів спричинить скидання під час сплесків.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Доказ межі Мережа-проти-Застосунку у мультисайтовій фабриці',
        objectives: [
          'Поєднати перевірку FIB у NX-OS із таймінгами `dig`, `nc` і `curl` для точного визначення джерела затримок',
          'Виявити асиметрію stateful-екранів між `FW-ALPHA-HA` і `FW-BETA-HA`'
        ],
        steps: [
          'Перевірте `show ip route vrf TENANT-ERP` та `show forwarding ipv4 route vrf TENANT-ERP` на `ALPHA-LEAF-01` для DNS `TENANT-SHARED` (`10.13.53.10`) і БД `DC-BETA` (`10.11.20.40`).',
          'Виконайте тести `dig`, `nc -vz` та `curl -w` із тестового хоста й класифікуйте відмову за DNS, L4 TCP або L7 `time_starttransfer`.',
          'Проаналізуйте асиметричні зворотні шляхи між `FW-ALPHA-HA` та `FW-BETA-HA` і задокументуйте виправлення маршрутної політики.'
        ]
      }
    },
    {
      title: 'Diagnostyka: Monitoring zielony i EVPN zdrowe, ale aplikacja/DNS nie działa (Izolacja App/DB/DNS vs sieć)',
      designBrief:
        'Rozwiązuj eskalacje „wszystko w NDFC/NDI jest zielone, ale TENANT-ERP nie działa”, udowadniając kondycję fabryki deterministycznymi sondami i izolując błędy DNS, stanu zapory/TCP MSS oraz aplikacji/BD.',
      overview:
        'Jednym z najtrudniejszych scenariuszy poziomu Principal jest incydent **„fałszywie zielony”**: `ND-CLUSTER-01` pokazuje 100% zielone fabryki, `show bgp l2vpn evpn` jest stabilne między `DC-ALPHA` i `DC-BETA`, a ICMP `ping` przechodzi—jednak warstwa web `TENANT-ERP` przekracza limit czasu przy próbach połączenia z bazą danych w `DC-BETA` lub DNS w `TENANT-SHARED`. Obwinianie nakładki EVPN marnuje godziny, gdy usterka leży na **granicy warstw 14–17**: split-brain DNS w `TENANT-SHARED`, asymetryczny routing stanów lub limity sesji na `FW-ALPHA-HA`/`FW-BETA-HA`, wygasłe certyfikaty TLS, wyczerpanie puli połączeń BD czy `iptables`/offload NIC na hoście. Deterministyczne **dowody granicy sieć-aplikacja** szybko rozdzielają transport od usług.',
      keyConcepts: [
        {
          term: 'Dlaczego zielony ICMP Ping i BGP nie dowodzą działania aplikacji',
          detail: 'ICMP Echo używa małych bezstanowych pakietów omijających inspekcję portów TCP 443/1521 na zaporze, rozwiązywanie DNS, kolejki gniazd OS i uzgadnianie TLS. Zielony `ping` potwierdza podstawową osiągalność IP—nigdy działanie L4–L7.'
        },
        {
          term: 'Międzyośrodkowy DNS i osiągalność usług (`TENANT-SHARED`)',
          detail: 'Gdy `TENANT-ERP` w `DC-ALPHA` rozwiązuje nazwy przez DNS `TENANT-SHARED` (`10.13.53.10`) w `DC-BETA` (lub lokalne Anycast DNS VIP), nieaktualne rekordy po testach DR, fragmentacja UDP EDNS0 lub blokada TCP/53 imitują awarię sieci.'
        },
        {
          term: 'Asymetria stanowa zapory (`FW-ALPHA-HA` / `FW-BETA-HA`)',
          detail: 'W projektach wieloobiektowych z parami zapór na ośrodek, jeśli `TENANT-ERP` wysyła SYN przez `FW-ALPHA-HA`, a powrotny SYN-ACK wraca przez DCI i `FW-BETA-HA` (nieposiadający wpisu sesji), inspekcja stanowa po cichu zrzuca pakiet przy zdrowych tablicach EVPN.'
        },
        {
          term: 'Deterministyczny test uzgadniania TCP i gniazda',
          detail: 'Surowe połączenie TCP (`nc -vz`, `curl -v` lub sonda L4) z podsieci źródłowej do docelowego IP:portu oddziela transport L1–L15 (`SYN -> SYN-ACK` w < 5 ms) od przeciążenia L16–L17 w aplikacji/BD (TCP się łączy, po czym następuje `RST` lub HTTP 503).'
        }
      ],
      architectureDetails: [
        {
          title: 'Granica izolacji sieć vs App/DNS/Firewall w EuroForge',
          detail:
            'Schemat ASCII decyzji izolacji:\n```\n[App Timeout in DC-ALPHA (TENANT-ERP)] -> 1) Verify EVPN Type-2/5 + L3VNI FIB on ALPHA/BETA Leaves\n   |-> 2) Test DNS Lookup (`dig @10.13.53.10`) -> Fails? Isolate UDP/TCP 53 & TENANT-SHARED Route\n   |-> 3) Test Raw TCP Port (`SYN -> SYN-ACK` vs RST/Drop):\n          * No SYN-ACK, EVPN clean -> Inspect FW-ALPHA-HA / FW-BETA-HA Drops (Asymmetry/Policy)\n          * SYN-ACK < 5ms, App Hangs -> Hand Off Packet + Socket Proof to App/DB Owners\n```'
        },
        {
          title: 'Zapewnienie symetrii między `FW-ALPHA-HA` a `FW-BETA-HA`',
          detail:
            'Zweryfikuj, czy trasy Type-5 `TENANT-ERP` z `FW-ALPHA-HA` mają wyższy Local Preference lub preferowany AS-Path w `DC-ALPHA`, a `FW-BETA-HA` w `DC-BETA` (albo użyj SNAT / dedykowanych VRF serwisowych), aby ruch między-VRF nie wchodził jedną zaporą i nie wychodził drugą.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wyłączaj stanowej inspekcji TCP ani nie omijaj polityk bezpieczeństwa `FW-ALPHA-HA`/`FW-BETA-HA` podczas diagnostyki, by „sprawdzić czy to zapora”; narusza to segmentację między `TENANT-ERP`, `TENANT-OT-WMS` i `TENANT-SHARED`. Najpierw sprawdzaj logi sesji/zrzutów oraz celowane zrzuty pakietów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj testy izolacyjne w trybie read-only (`dig`, `nc`, `show bgp`, podgląd sesji zapory i ograniczone przechwytywanie). Jeśli konieczna jest zatwierdzona korekta polityki tras na styku `FW-ALPHA-HA`, zrób wcześniej migawkę obu konfiguracji do szybkiego wycofania.'
        }
      ],
      cliTitles: [
        'Dowód czystego EVPN Overlay i ścieżki Border na ALPHA-LEAF-01 i ALPHA-BGW-01 (Simulated evidence)',
        'Test DNS, uzgadniania TCP i czasów odpowiedzi na hoście oraz zaporze (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ALPHA-LEAF-01` potwierdza prawidłową ścieżkę FIB do `FW-ALPHA-HA` i VIP BGW `DC-BETA`, `dig` odpowiada w 3 ms, surowe TCP `1521` łączy się w 4 ms (`connect=0.004s`), a HTTP `starttransfer=15.002s / http=503` stanowi obiektywny dowód usterki w warstwie aplikacji/BD, a nie EVPN.',
      comparisonTable: {
        title: 'Izolacja fałszywie zielonych symptomów: Sieć vs DNS vs Firewall vs App/DB',
        headers: ['Obserwowany symptom', 'Stan EVPN / FIB', 'Wynik testu granicznego', 'Właściwy właściciel awarii i krok'],
        rows: [
          ['`ping` OK, `dig` okresowo przekracza czas', 'Czyste Type-5 do `TENANT-SHARED`', 'UDP 53 nie odpowiada lub zwraca `SERVFAIL`', 'Zespół DNS / inspekcja UDP 53 na `FW-ALPHA-HA` lub awaria usługi DNS'],
          ['`ping` OK, TCP `SYN` bez `SYN-ACK`', 'Czyste Type-2/5 w obu ośrodkach', '`nc -vz` przekracza czas; `FW-BETA-HA` loguje brak `SYN`', 'Sieć/Bezpieczeństwo: asymetria routingu między `FW-ALPHA-HA`/`FW-BETA-HA`'],
          ['TCP `SYN-ACK` w 4 ms, HTTP/BD wisi 15 s', 'Czyste Type-2/5 i 0 strat DCI', '`time_connect=0.004s`, `time_starttransfer=15s`', 'Zespół App/DB: blokada puli połączeń lub powolne zapytanie SQL'],
          ['TCP łączy się, natychmiastowy błąd TLS/RST', 'Czyste L1–L13 i liczniki NVE', '`openssl s_client` pokazuje wygasły certyfikat', 'Zespół App/Platform: wygasły certyfikat lub błąd SNI/proxy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po migracji VM `TENANT-ERP` z `DC-ALPHA` do `DC-BETA` wywołania między-VRF do `TENANT-SHARED` po cichu zawodzą, podczas gdy ruch w obrębie VRF działa',
          causes: [
            'Przeniesiona VM w `DC-BETA` wysyła ruch między-VRF przez `FW-BETA-HA`, natomiast ruch zwrotny z `TENANT-SHARED` (nadal w `DC-ALPHA`) wraca przez `FW-ALPHA-HA`.',
            'Ponieważ `FW-ALPHA-HA` nie ma wpisu sesji TCP dla `SYN` wysłanego przez `FW-BETA-HA`, po cichu odrzuca `SYN-ACK`.'
          ],
          resolution: [
            'Sprawdź jednocześnie tablice sesji na `FW-ALPHA-HA` i `FW-BETA-HA` podczas testu `nc -vz`.',
            'Przywróć symetryczną ścieżkę przez preferencje tras na granicy (AS-Path / MED / Local-Pref) lub SNAT.'
          ]
        },
        {
          symptom: '`ND-CLUSTER-01` jest w 100% zielony, ale zadania wsadowe `TENANT-ERP` kończą się błędem `UnknownHostException` w `DC-ALPHA` i `DC-BETA`',
          causes: [
            'Po planowym teście DR w `DR-GAMMA` zapasowe resolvery `TENANT-SHARED` zapisały stare rekordy w cache lub DNS-ALG na zaporze odrzucił większe odpowiedzi EDNS0 UDP.',
            'BGP EVPN i `show nve peers` pozostają w pełni zdrowe, ponieważ transport IP działa.'
          ],
          resolution: [
            'Wykonaj `dig @10.13.53.10 +bufsize=1232` oraz `dig +tcp @10.13.53.10` z dotkniętej podsieci, aby oddzielić stare rekordy DNS od fragmentacji UDP/ALG.',
            'Przekaż nieaktualne rekordy administratorom DNS lub skoryguj inspekcję EDNS0/UDP na zaporze.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego czysty `ping` między `DC-ALPHA` a `DC-BETA` nie udowadnia, że `TENANT-ERP` może połączyć się ze swoją bazą danych?',
          a: 'B1-B2: `ping` sprawdza wyłącznie podstawową osiągalność IP małymi pakietami, omijając zapory, porty TCP, DNS i usługi aplikacji. Szczegóły Senior: ICMP Echo nie testuje reguł stanowych TCP 1521/443 na zaporze, zapytań EDNS0 DNS w `TENANT-SHARED`, kolejek gniazd OS ani uzgadniania TLS. Zawsze uzupełniaj `show forwarding` narzędziem `dig` i pomiarem czystego połączenia TCP (`nc -vz` / `curl -w`), aby oddzielić transport od warstw L4–L7. Uzupełnienie: Co oznacza `time_connect=0.004s` przy `time_starttransfer=15s`? Sieć i zapora przepuściły TCP w 4 ms; opóźnienie leży w aplikacji/BD.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak powstaje asymetria zapór stanowych w wieloobiektowej fabryce EVPN z `FW-ALPHA-HA` i `FW-BETA-HA`?',
          a: 'B1-B2: Pakiet wychodzący przechodzi przez zaporę jednego ośrodka, a powrotny wraca przez zaporę drugiego ośrodka, która go odrzuca. Szczegóły Senior: Jeśli `TENANT-ERP` w `DC-ALPHA` łączy się z `TENANT-SHARED` przez `FW-ALPHA-HA`, lecz `TENANT-SHARED` preferuje sumaryczną trasę Type-5 od `FW-BETA-HA` w `DC-BETA`, powrotny `SYN-ACK` trafia na `FW-BETA-HA` bez pasującej sesji i zostaje po cichu odrzucony. Tablice EVPN wyglądają wtedy idealnie. Uzupełnienie: Jak szybko to udowodnić? Jednocześnie sprawdzić liczniki nieznanych sesji na `FW-ALPHA-HA` i `FW-BETA-HA` podczas pojedynczego testu TCP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Właściciel aplikacji upiera się, że „sieć gubi pakiety”, bo API `TENANT-ERP` zwraca HTTP 503 co 20 sekund przy zielonym NDFC. Jakie dowody rozstrzygają spór?',
          a: 'B1-B2: Przedstaw weryfikację FIB, zerowe liczniki strat na interfejsach/DCI oraz podział czasów TCP-connect vs pierwszego bajtu w `curl`. Szczegóły Senior: Zbierz trzy artefakty z tego samego 5-minutowego okna: (1) zerowe przyrosty CRC/zrzutów kolejek na `ALPHA-LEAF-01` i `ALPHA-BGW-01` wraz z poprawnym `show forwarding`, (2) ślad TCP/ERSPAN pokazujący `SYN -> SYN-ACK` w < 5 ms i odpowiedź HTTP `503` wygenerowaną przez sam serwer oraz (3) metryki `curl -w` ze stałym `time_connect` < 5 ms. HTTP 503 pochodzi z gniazda serwera, nie z EVPN. Uzupełnienie: A jeśli retransmisji ulega sam TCP `SYN`? Wtedy usterka leży w sieci, zaporze lub NIC/`iptables` hosta.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak EuroForge powinno zaprojektować DNS (`TENANT-SHARED`) i zapory stanowe (`FW-ALPHA-HA`/`FW-BETA-HA`), aby mobilność VM między ośrodkami nie tworzyła fałszywie zielonych awarii?',
          a: 'B1-B2: Zakotwicz usługi lokalne przez Anycast/preferencje na ośrodek i wymuś symetryczny routing przez zapory. Szczegóły Senior: Zastosuj lokalne Anycast DNS VIP lub GSLB dla `TENANT-SHARED`, aby hosty `DC-ALPHA` odpytywały lokalny DNS, oraz wymuś ścisłe preferencje tras granicznych (AS-Path/MED lub SNAT na wyjściu zapory / dedykowane VRF serwisowe), tak aby przepływy między-VRF pozostawały przy zaporze ośrodka źródłowego—albo stosuj klastry z synchronizacją stanu tylko tam, gdzie pozwala opóźnienie DCI. Uzupełnienie: Co się dzieje przy rozciągnięciu klastra stanowego przez 20-ms łącze `DR-GAMMA`? Opóźnienie synchronizacji stanów powoduje zrzuty przy skokach ruchu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Dowód granicy Sieć-vs-Aplikacja w fabryce wieloobiektowej',
        objectives: [
          'Połączyć weryfikację FIB w NX-OS z czasami `dig`, `nc` i `curl` w celu wskazania źródła opóźnień',
          'Wykryć asymetrię zapór stanowych między `FW-ALPHA-HA` i `FW-BETA-HA`'
        ],
        steps: [
          'Sprawdź `show ip route vrf TENANT-ERP` oraz `show forwarding ipv4 route vrf TENANT-ERP` na `ALPHA-LEAF-01` dla DNS `TENANT-SHARED` (`10.13.53.10`) i BD `DC-BETA` (`10.11.20.40`).',
          'Uruchom testy `dig`, `nc -vz` i `curl -w` z hosta testowego oraz sklasyfikuj awarię jako DNS, L4 TCP lub L7 `time_starttransfer`.',
          'Przeanalizuj asymetryczne ścieżki powrotne między `FW-ALPHA-HA` a `FW-BETA-HA` i udokumentuj poprawkę polityki tras.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. ms5d2c-ops-single-tenant-or-mtu-loss
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-single-tenant-or-mtu-loss',
    {
      title: 'Розбір: Ізоляція одного тенанта, вибіркове зникнення великих пакетів MTU і втрата одного шляху DCI',
      designBrief:
        'Ізолюйте відмови одного тенанта EVPN (ізоляція TENANT-OT-WMS за справного TENANT-ERP), виявляйте тихі діри MTU VXLAN на DCI-CARRIER-A/B перевірками DF-bit і знаходьте збій одного шляху ECMP DCI.',
      overview:
        'Часткові збої значно підступніші за повне падіння фабрики. У EuroForge повторюються три класичні часткові сценарії: (1) **Ізоляція одного тенанта**, коли `TENANT-OT-WMS` не працює між `DC-ALPHA` та `DR-GAMMA`, поки `TENANT-ERP` працює чисто (що одразу виключає андерлей і вказує на RT, привʼязку L3VNI або політику VRF); (2) **Вибіркове блокування великих пакетів MTU**, де SSH і `ping` проходять, але SMB/TLS/БД зависають, бо інкапсуляція VXLAN додає 50–54 байти (або 78+ з CloudSec) на трасі оператора з лімітом 1500B; (3) **Втрата одного шляху DCI**, коли потоки на `DCI-CARRIER-B` працюють, а потоки на `DCI-CARRIER-A` тихо губляться.',
      keyConcepts: [
        {
          term: 'Ізоляція одного тенанта проти спільного андерлею',
          detail: 'Оскільки `TENANT-ERP`, `TENANT-OT-WMS` і `TENANT-SHARED` використовують однакові волокна `DCI-CARRIER-A/B`, аплінки Spine ECMP і тунелі BGW NVE, відмова **лише одного тенанта** виключає Layer 1, OSPF/BGP андерлею та досяжність VIP, фокусуючи пошук на VRF, L3VNI, `multisite` на VNI чи Route-Target.'
        },
        {
          term: 'Арифметика накладних витрат VXLAN і діри MTU оператора',
          detail: 'Звичайний IP-пакет 1500B (`1514B` L2) стає `1550B`–`1554B` IP (зовнішній IP `20B` + UDP `8B` + VXLAN `8B` + внутрішній Ethernet `14B` + `4B` опційно 802.1Q) із прапором `DF=1` від ASIC Nexus. Якщо `DCI-CARRIER-A` тихо скидає кадри > 1500B, дрібні пакети проходять, а великі зникають без ICMP `Fragmentation Needed`.'
        },
        {
          term: 'Методика перевірок із прапором DF=1 по кожному каналу',
          detail: 'Виконайте `ping <remote-BGW-VIP> df-bit packet-size 1550` (а також `1600`, `8900`) на `ALPHA-BGW-01` окремо з вихідних P2P-інтерфейсів `DCI-CARRIER-A` і `DCI-CARRIER-B`, щоб викрити точну межу MTU кожного оператора.'
        },
        {
          term: 'Ізоляція окремого шляху ECMP на DCI',
          detail: 'Коли `ALPHA-BGW-01` балансує між `DCI-CARRIER-A` і `DCI-CARRIER-B`, привʼязка тестів до фізичного P2P-інтерфейсу або перебір портів джерела викриває втрати чи менший MTU на одному операторі, замасковані ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Бюджет інкапсуляції VXLAN проти межі MTU оператора DCI',
          detail:
            'ASCII-бюджет MTU:\n```\nInner Host IP (1500B, DF=1) + Inner Eth (14B) = 1514B\n  + VXLAN (8B) + UDP (8B) + Outer IP (20B) = 1550B Outer IP (1564B Outer Eth)\n  (+ optional CloudSec/IPsec = 1600B+)\n\n[ALPHA-BGW-01 MTU 9216] ===> [DCI-CARRIER-A (Policed @ 1500B!)] --X DROPPED SILENTLY\n                       ===> [DCI-CARRIER-B (MTU 9000)]         --> PASSES\n```'
        },
        {
          title: 'Перевірка узгодженості L3VNI по VRF на всіх сайтах',
          detail:
            'Щоб `TENANT-OT-WMS` маршрутизувався між `DC-ALPHA` і `DR-GAMMA`, його L3VNI (`50012`) має бути в `vrf context`, привʼязаний до `vlan <id> vn-segment 50012`, доданий як `member vni 50012 associate-vrf` під `interface nve1` на **кожному** Leaf і BGW та активований для `multisite`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не зменшуйте `system jumbomtu` чи MTU на робочих інтерфейсах DCI або P2P Spine-Leaf посеред інциденту без оцінки `mtu-ignore` в OSPF/IS-IS та вимог VXLAN; асиметричний MTU в OSPF миттєво зупиняє сусідство у стані `EXSTART`/`EXCHANGE`, руйнуючи весь андерлей.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо `DCI-CARRIER-A` тимчасово обмежує MTU < 1550B до ремонту оператором, не зменшуйте MTU фабрики—відведіть трафік із `DCI-CARRIER-A` через `bgp graceful-shutdown` на `DCI-CARRIER-B` або тимчасово застосуйте `ip tcp adjust-mss 1360` лише на SVI ураженого тенанта після `checkpoint pre-mss`.'
        }
      ],
      cliTitles: [
        'Перевірки DF-bit MTU по каналах і ізоляція одного шляху DCI на ALPHA-BGW-01 (Simulated evidence)',
        'Ізоляція збою NVE, VRF і Route-Target для одного тенанта (TENANT-OT-WMS) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): зонди `df-bit` доводять, що `DCI-CARRIER-A` пропускає 1472B (1500B IP), але скидає 1550B VXLAN, тоді як `DCI-CARRIER-B` пропускає 1600B; у перевірці одного тенанта `show nve vni 50012` викриває стан `Down` на `GAMMA-BGW-01` через відсутній L3VNI SVI (`Vlan2012`).',
      comparisonTable: {
        title: 'Сигнатури часткових мультисайтових збоїв: Один тенант vs MTU vs Один шлях DCI',
        headers: ['Характер збою', 'Зона ураження', 'Діагностична ознака', 'Негайне помʼякшення'],
        rows: [
          ['Ізоляція одного тенанта (`TENANT-OT-WMS`)', '1 VRF / L3VNI; інші VRF на 100% здорові', '`show nve vni <l3vni>` `Down`, відсутній RT чи VRF ACL', 'Виправити SVI/`nve1` L3VNI або політику RT лише для цього VRF'],
          ['Діра VXLAN MTU на DCI', 'Усі тенанти; SSH/`ping` OK, великі TLS/SMB висять', '`ping ... df-bit packet-size 1550` 100% втрат', 'Відвести трафік з вузького каналу (`DCI-CARRIER-A`) або clamp MSS'],
          ['Деградація одного шляху DCI', '~50% міжсайтових потоків гальмує/падає', 'Привʼязаний тест до `DCI-CARRIER-A` падає; `B` OK', 'Плавний відвід BGP зі збійного каналу та ескалація оператору'],
          ['Нерозтягнутий L2VNI', 'L3 працює; розтягнута підмережа L2 не працює', 'На L2VNI бракує `multisite ingress-replication` на BGW', 'Додати `multisite` реплікацію й перевірити Type-3 IMET піра']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SSH між `DC-ALPHA` і `DC-BETA` у `TENANT-ERP` працює, але HTTPS-пакети > 1400 байтів зависають приблизно в 50% сесій',
          causes: [
            'Планові роботи оператора на `DCI-CARRIER-A` скинули проміжний MTU транспорту MPLS/QinQ до `1500B`, поки `DCI-CARRIER-B` лишився на `9000B`.',
            'Оскільки `ALPHA-BGW-01` хешує половину потоків UDP 4789 на `DCI-CARRIER-A` із `DF=1`, кожен великий кадр на цьому бакеті ECMP тихо скидається.'
          ],
          resolution: [
            'Запустіть `ping <peer> source <link-ip> packet-size 1550 df-bit` окремо через `DCI-CARRIER-A` і `DCI-CARRIER-B`.',
            'Увімкніть `bgp graceful-shutdown` або `shutdown` на `DCI-CARRIER-A` (перевіривши запас `DCI-CARRIER-B`), доки оператор не поверне MTU >= 1600B.'
          ]
        },
        {
          symptom: '`TENANT-OT-WMS` втратив звʼязок із `DR-GAMMA` одразу після додавання `GAMMA-BGW-02`, тоді як `TENANT-ERP` і `TENANT-SHARED` працюють бездоганно',
          causes: [
            'На `GAMMA-BGW-02` пропустили `vlan 2012` (`vn-segment 50012`) або `interface Vlan2012` (`vrf member TENANT-OT-WMS` + `ip forward`), залишивши L3VNI `50012` на `nve1` у стані `Down`.',
            'Спільний андерлей і інші VNI працюють, бо їхні SVI й L3VNI налаштовані.'
          ],
          resolution: [
            'Перевірте `show nve vni 50012` та `show interface Vlan2012` на `GAMMA-BGW-01` і `GAMMA-BGW-02`.',
            'Створіть відсутній L3VNI VLAN/SVI (`ip forward`, `no shut`) і підтвердьте перехід `show nve vni 50012` у `Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ліміт MTU 1500 байтів на `DCI-CARRIER-A` ламає великі передачі VXLAN TCP, коли `ping` і SSH продовжують працювати?',
          a: 'B1-B2: VXLAN додає 50+ байтів зовнішніх заголовків, через що звичайні 1500-байтні пакети перевищують ліміт 1500B і скидаються оператором. Деталі Senior: Внутрішній 1500B IP-кадр після інкапсуляції VXLAN стає 1550–1554B зовні з `DF=1`. Короткі натискання SSH і 64B `ping` вміщуються в 1500B, а масові сегменти HTTP/SMB/БД тихо зникають у мережі оператора без повернення ICMP `Fragmentation Needed`. Уточнення: Який найшвидший CLI-тест на `ALPHA-BGW-01` це викриває? `ping <dci-peer> source <p2p-ip> packet-size 1550 df-bit`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли `TENANT-OT-WMS` не працює між `DC-ALPHA` і `DR-GAMMA`, а `TENANT-ERP` працює ідеально, які рівні 17-рівневого дерева можна одразу виключити?',
          a: 'B1-B2: Можна виключити спільну оптику, OSPF/BGP андерлею, досяжність VTEP і базове зʼєднання DCI. Деталі Senior: Оскільки `TENANT-ERP` користується тими самими Spine, VIP BGW, `ISN-RS-01/02` і каналами `DCI-CARRIER-A/B`, фізичний рівень і андерлей здорові. Зосередьтесь на привʼязці L3VNI/L2VNI в `nve1` (`show nve vni`), імпорті/експорті Route-Target VRF, лімітах TCAM і політиках NGFW саме для `TENANT-OT-WMS`. Уточнення: Яка часта помилка залишає L3VNI у стані `Down` на BGW? Відсутній `interface Vlan<id>` з `ip forward` та `vrf member`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому зменшення `system jumbomtu` у фабриці Nexus НЕ вирішує проблему вузького MTU оператора DCI — і що станеться при односторонньому зниженні MTU на P2P лінку OSPF?',
          a: 'B1-B2: Зменшення MTU фабрики не стискає пакети хостів без MSS-клемпінгу, а невідповідність MTU в OSPF рве сусідство андерлею. Деталі Senior: OSPF передає MTU інтерфейсу у пакетах DBD; одностороння зміна без `ip ospf mtu-ignore` зупиняє сусідство у стані `EXSTART`, обвалюючи канал сайту до DCI. Залишайте MTU фабрики `9216`, відводьте трафік із вузького каналу (`bgp graceful-shutdown`) на здоровий `9000B` канал або застосовуйте точковий `ip tcp adjust-mss` лише за відсутності jumbo-шляху. Уточнення: Який мінімальний зовнішній MTU безпечний для VXLAN без CloudSec? Щонайменше 1550–1600B (рекомендовано 9216B).',
          difficulty: 'Senior'
        },
        {
          q: 'Як ізолювати чорну діру на одному каналі оператора, коли `ALPHA-BGW-01` балансує ECMP через `DCI-CARRIER-A` і `DCI-CARRIER-B`?',
          a: 'B1-B2: Протестуйте кожен інтерфейс оператора напряму з явним source IP та перевірте поінтерфейсні лічильники й next-hop BGP. Деталі Senior: Звичайний ping між VIP BGW потрапляє лише в один бакет ECMP. Закріпіть зонди `df-bit` (`1472B`, `1550B`, `8900B`) на кожній фізичній підмережі P2P (`10.250.1.x` проти `10.250.2.x`), порівняйте `show interface counters errors` / `OutDiscards` та перевірте `show routing hash` чи ERSPAN для UDP 4789. Після підтвердження виведіть проблемний лінк через BGP graceful-shutdown, не зачіпаючи `DCI-CARRIER-B`. Уточнення: Чому спершу `bgp graceful-shutdown`, а не одразу `shut`? Це дозволяє BGP перелаштуватися на `DCI-CARRIER-B` до обриву фізики.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Тестування MTU з DF-bit по каналах та аудит L3VNI одного тенанта',
        objectives: [
          'Розрахувати точний зовнішній розмір кадру VXLAN і виконати `df-bit` тести через `DCI-CARRIER-A` і `DCI-CARRIER-B`',
          'Провести наскрізний аудит L3VNI `50012` (`TENANT-OT-WMS`) між BGW `DC-ALPHA` і `DR-GAMMA`'
        ],
        steps: [
          'Виконайте `ping ... df-bit` розміром `1472`, `1550` і `1600` байтів, закріплений окремо на P2P-інтерфейсах `DCI-CARRIER-A` і `DCI-CARRIER-B`.',
          'Змоделюйте пропуск L3VNI SVI (`Vlan2012`) на `GAMMA-BGW-02` і зафіксуйте стан `Down` у `show nve vni 50012` за активного `TENANT-ERP`.',
          'Відновіть SVI та перевірте інсталяцію Type-5 маршрутів і пересилання `TENANT-OT-WMS` у `DR-GAMMA`.'
        ]
      }
    },
    {
      title: 'Diagnostyka: Izolacja pojedynczego tenanta, selektywne czarne dziury MTU i utrata jednej ścieżki DCI',
      designBrief:
        'Izoluj awarie pojedynczego tenanta EVPN (odcięcie TENANT-OT-WMS przy działającym TENANT-ERP), wykrywaj ciche czarne dziury MTU VXLAN na DCI-CARRIER-A/B sondami DF-bit oraz wskazuj awarię jednej ścieżki ECMP DCI.',
      overview:
        'Częściowe awarie są znacznie trudniejsze niż całkowity upadek fabryki. W EuroForge powtarzają się trzy klasyczne scenariusze: (1) **Izolacja pojedynczego tenanta**, gdzie `TENANT-OT-WMS` nie działa między `DC-ALPHA` a `DR-GAMMA`, podczas gdy `TENANT-ERP` działa poprawnie (co od razu wyklucza underlay i kieruje na RT, powiązanie L3VNI lub politykę VRF); (2) **Selektywne czarne dziury MTU**, gdzie SSH i `ping` przechodzą, a SMB/TLS/BD wiszą, bo VXLAN dodaje 50–54 bajty (lub 78+ z CloudSec) na łączu operatora ograniczonym do 1500B; (3) **Utrata jednej ścieżki DCI**, gdzie przepływy na `DCI-CARRIER-B` działają, a na `DCI-CARRIER-A` giną po cichu.',
      keyConcepts: [
        {
          term: 'Izolacja pojedynczego tenanta vs wspólny underlay',
          detail: 'Ponieważ `TENANT-ERP`, `TENANT-OT-WMS` i `TENANT-SHARED` współdzielą te same światłowody `DCI-CARRIER-A/B`, łącza Spine ECMP i tunele BGW NVE, awaria **tylko jednego tenanta** wyklucza Layer 1, OSPF/BGP underlay oraz osiągalność VIP, zawężając diagnozę do VRF, L3VNI, `multisite` VNI lub Route-Target.'
        },
        {
          term: 'Arytmetyka narzutu VXLAN i czarnej dziury MTU operatora',
          detail: 'Standardowy pakiet IP 1500B (`1514B` L2) rośnie do `1550B`–`1554B` IP (zewnętrzny IP `20B` + UDP `8B` + VXLAN `8B` + wewnętrzny Ethernet `14B` + `4B` opcjonalny 802.1Q) z flagą `DF=1` ustawianą przez ASIC Nexus. Jeśli `DCI-CARRIER-A` po cichu zrzuca ramki > 1500B, małe pakiety przechodzą, a duże znikają bez ICMP `Fragmentation Needed`.'
        },
        {
          term: 'Metodyka testów z flagą DF=1 dla każdego łącza',
          detail: 'Wykonaj `ping <remote-BGW-VIP> df-bit packet-size 1550` (oraz `1600`, `8900`) na `ALPHA-BGW-01` osobno przez źródłowe interfejsy P2P `DCI-CARRIER-A` i `DCI-CARRIER-B`, aby ujawnić dokładny limit MTU każdego operatora.'
        },
        {
          term: 'Izolacja pojedynczej ścieżki ECMP na DCI',
          detail: 'Gdy `ALPHA-BGW-01` rozkłada ruch między `DCI-CARRIER-A` i `DCI-CARRIER-B`, przypięcie sond do fizycznego łącza P2P lub zmiana portów źródłowych ujawnia straty bądź zaniżone MTU na jednym operatorze maskowane przez ECMP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Budżet enkapsulacji VXLAN vs limit MTU operatora DCI',
          detail:
            'Schemat ASCII budżetu MTU:\n```\nInner Host IP (1500B, DF=1) + Inner Eth (14B) = 1514B\n  + VXLAN (8B) + UDP (8B) + Outer IP (20B) = 1550B Outer IP (1564B Outer Eth)\n  (+ optional CloudSec/IPsec = 1600B+)\n\n[ALPHA-BGW-01 MTU 9216] ===> [DCI-CARRIER-A (Policed @ 1500B!)] --X DROPPED SILENTLY\n                       ===> [DCI-CARRIER-B (MTU 9000)]         --> PASSES\n```'
        },
        {
          title: 'Weryfikacja spójności L3VNI per VRF między ośrodkami',
          detail:
            'Aby `TENANT-OT-WMS` trasował się między `DC-ALPHA` i `DR-GAMMA`, jego L3VNI (`50012`) musi istnieć w `vrf context`, mieć mapowanie `vlan <id> vn-segment 50012`, wpis `member vni 50012 associate-vrf` pod `interface nve1` na **każdym** Leafie i BGW oraz obsługę `multisite`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zmniejszaj `system jumbomtu` ani MTU na działających łączach DCI lub P2P Spine-Leaf w trakcie awarii bez analizy `mtu-ignore` w OSPF/IS-IS i wymogów VXLAN; asymetryczne MTU w OSPF natychmiast zawiesza sąsiedztwo w stanie `EXSTART`/`EXCHANGE`, zrywając cały underlay.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli `DCI-CARRIER-A` czasowo narzuca limit < 1550B do czasu naprawy przez operatora, nie obniżaj MTU fabryki—odciąż `DCI-CARRIER-A` przez `bgp graceful-shutdown` na `DCI-CARRIER-B` lub zastosuj tymczasowo `ip tcp adjust-mss 1360` wyłącznie na SVI dotkniętego tenanta po utworzeniu `checkpoint pre-mss`.'
        }
      ],
      cliTitles: [
        'Sondy DF-bit MTU dla każdego operatora i izolacja jednej ścieżki DCI na ALPHA-BGW-01 (Simulated evidence)',
        'Izolacja awarii NVE, VRF i Route-Target jednego tenanta (TENANT-OT-WMS) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): sondy `df-bit` dowodzą, że `DCI-CARRIER-A` przepuszcza 1472B (1500B IP), lecz gubi 1550B VXLAN, podczas gdy `DCI-CARRIER-B` przepuszcza 1600B; w teście pojedynczego tenanta `show nve vni 50012` ujawnia stan `Down` na `GAMMA-BGW-01` z powodu braku SVI L3VNI (`Vlan2012`).',
      comparisonTable: {
        title: 'Sygnatury częściowych awarii wieloobiektowych: Jeden tenant vs MTU vs Jedna ścieżka DCI',
        headers: ['Wzorzec awarii', 'Zakres oddziaływania', 'Sygnatura diagnostyczna', 'Natychmiastowe złagodzenie'],
        rows: [
          ['Izolacja jednego tenanta (`TENANT-OT-WMS`)', '1 VRF / L3VNI; pozostałe VRF w 100% zdrowe', '`show nve vni <l3vni>` `Down`, brak RT lub ACL VRF', 'Napraw SVI/`nve1` L3VNI lub politykę RT tylko dla tego VRF'],
          ['Czarna dziura VXLAN MTU na DCI', 'Wszystkie tenanci; SSH/`ping` OK, duże TLS/SMB wiszą', '`ping ... df-bit packet-size 1550` 100% strat', 'Odciąż operatora z niższym MTU (`DCI-CARRIER-A`) lub clamp MSS'],
          ['Uszkodzenie jednej ścieżki DCI', '~50% przepływów międzyośrodkowych degraduje/wygasa', 'Sonda przypięta do `DCI-CARRIER-A` zawodzi; `B` OK', 'Łagodne wycofanie BGP z wadliwej ścieżki i zgłoszenie operatorowi'],
          ['Nierozciągnięty L2VNI', 'L3 trasowane OK; rozciągnięta podsieć L2 zawodzi', 'L2VNI nie ma `multisite ingress-replication` na BGW', 'Dodaj replikację `multisite` i zweryfikuj peera Type-3 IMET']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Logowania SSH między `DC-ALPHA` i `DC-BETA` działają w `TENANT-ERP`, ale transfery HTTPS > 1400 bajtów zawieszają się dla ~50% sesji',
          causes: [
            'Prace operatora na `DCI-CARRIER-A` zresetowały MTU pośredniego transportu MPLS/QinQ do `1500B`, podczas gdy `DCI-CARRIER-B` zachował `9000B`.',
            'Ponieważ `ALPHA-BGW-01` kieruje 50% przepływów UDP 4789 na `DCI-CARRIER-A` z `DF=1`, każdy duży pakiet na tym wiadrze ECMP ginie po cichu.'
          ],
          resolution: [
            'Uruchom `ping <peer> source <link-ip> packet-size 1550 df-bit` niezależnie przez `DCI-CARRIER-A` i `DCI-CARRIER-B`.',
            'Zastosuj `bgp graceful-shutdown` lub `shutdown` na łączach `DCI-CARRIER-A` (po weryfikacji zapasu `DCI-CARRIER-B`) do czasu przywrócenia MTU >= 1600B.'
          ]
        },
        {
          symptom: '`TENANT-OT-WMS` utracił łączność z `DR-GAMMA` zaraz po dodaniu `GAMMA-BGW-02`, podczas gdy `TENANT-ERP` i `TENANT-SHARED` działają bez zakłóceń',
          causes: [
            'Na `GAMMA-BGW-02` pominięto `vlan 2012` (`vn-segment 50012`) lub `interface Vlan2012` (`vrf member TENANT-OT-WMS` + `ip forward`), pozostawiając L3VNI `50012` na `nve1` w stanie `Down`.',
            'Wspólny underlay oraz pozostałe VNI działają, ponieważ ich SVI i L3VNI zostały skonfigurowane.'
          ],
          resolution: [
            'Sprawdź `show nve vni 50012` oraz `show interface Vlan2012` na obu `GAMMA-BGW-01` i `GAMMA-BGW-02`.',
            'Utwórz brakujący VLAN/SVI L3VNI (`ip forward`, `no shut`) i potwierdź przejście `show nve vni 50012` w stan `Up`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego limit MTU 1500 bajtów na `DCI-CARRIER-A` psuje duże transfery VXLAN TCP, podczas gdy `ping` i SSH nadal działają?',
          a: 'B1-B2: VXLAN dodaje ponad 50 bajtów zewnętrznego nagłówka, przez co normalne pakiety 1500B przekraczają limit 1500B i są odrzucane przez operatora. Szczegóły Senior: Wewnętrzne ramki IP 1500B po enkapsulacji VXLAN stają się pakietami 1550–1554B (`DF=1`). Małe znaki SSH i 64B `ping` mieszczą się w 1500B, lecz duże segmenty HTTP/SMB/BD znikają u operatora bez zwrotu ICMP `Fragmentation Needed`. Uzupełnienie: Jaki jest najszybszy test CLI na `ALPHA-BGW-01` wykrywający ten problem? `ping <dci-peer> source <p2p-ip> packet-size 1550 df-bit`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Gdy `TENANT-OT-WMS` zawodzi między `DC-ALPHA` i `DR-GAMMA`, a `TENANT-ERP` działa idealnie, jakie warstwy 17-warstwowego drzewa można od razu wykluczyć?',
          a: 'B1-B2: Można wykluczyć wspólny światłowód, OSPF/BGP underlay, osiągalność VTEP i podstawową łączność DCI. Szczegóły Senior: Skoro `TENANT-ERP` korzysta z tych samych Spine’ów, VIP BGW, `ISN-RS-01/02` i łączy `DCI-CARRIER-A/B`, warstwa L1 i underlay są zdrowe. Skup się na powiązaniach L3VNI/L2VNI w `nve1` (`show nve vni`), imporcie/eksporcie Route-Target VRF, limitach TCAM i politykach zapory specyficznych dla `TENANT-OT-WMS`. Uzupełnienie: Jakie typowe przeoczenie na BGW zostawia L3VNI w stanie `Down`? Brak `interface Vlan<id>` z `ip forward` i `vrf member`.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego zmniejszenie `system jumbomtu` w fabryce Nexus NIE naprawia niezgodności MTU u operatora DCI — i co się stanie po jednostronnym obniżeniu MTU na łączu P2P OSPF?',
          a: 'B1-B2: Obniżenie MTU fabryki nie zmniejsza pakietów hostów bez MSS clampingu, a niezgodne MTU OSPF zrywa sąsiedztwo underlay. Szczegóły Senior: OSPF wpisuje MTU interfejsu w pakiety DBD; jednostronna zmiana bez `ip ospf mtu-ignore` zatrzymuje sąsiedztwo w stanie `EXSTART`, odcinając drogę ośrodka do DCI. Zostaw MTU fabryki na `9216`, odciąż wąski kanał (`bgp graceful-shutdown`) na zdrową ścieżkę `9000B` lub zastosuj celowany `ip tcp adjust-mss` tylko w braku ścieżki jumbo. Uzupełnienie: Jakie minimalne zewnętrzne MTU jest bezpieczne dla VXLAN bez CloudSec? Minimum 1550–1600B (zalecane 9216B).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak odizolować czarną dziurę pojedynczego operatora, gdy `ALPHA-BGW-01` równoważy ruch ECMP przez `DCI-CARRIER-A` i `DCI-CARRIER-B`?',
          a: 'B1-B2: Przetestuj każdy interfejs operatora osobno jawnym adresem źródłowym i porównaj liczniki interfejsów oraz next-hopy BGP. Szczegóły Senior: Zwykły ping między VIP BGW trafia tylko w jedno wiadro ECMP. Przypnij sondy `df-bit` (`1472B`, `1550B`, `8900B`) do każdej fizycznej podsieci P2P (`10.250.1.x` vs `10.250.2.x`), porównaj `show interface counters errors` / `OutDiscards` oraz użyj `show routing hash` lub ERSPAN dla UDP 4789. Po potwierdzeniu wycofaj wadliwe łącze przez BGP graceful-shutdown bez przerywania `DCI-CARRIER-B`. Uzupełnienie: Dlaczego najpierw `bgp graceful-shutdown` zamiast od razu `shut`? Pozwala BGP przełączyć trasy na `DCI-CARRIER-B` przed zerwaniem warstwy fizycznej.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Testowanie MTU z DF-bit na łączach i audyt L3VNI pojedynczego tenanta',
        objectives: [
          'Obliczyć dokładne zewnętrzne rozmiary ramek VXLAN i przeprowadzić testy `df-bit` przez `DCI-CARRIER-A` oraz `DCI-CARRIER-B`',
          'Przeprowadzić pełny audyt L3VNI `50012` (`TENANT-OT-WMS`) między BGW `DC-ALPHA` i `DR-GAMMA`'
        ],
        steps: [
          'Wykonaj `ping ... df-bit` o rozmiarach `1472`, `1550` i `1600` bajtów przypięte osobno do końcówek P2P `DCI-CARRIER-A` i `DCI-CARRIER-B`.',
          'Zasymuluj brak SVI L3VNI (`Vlan2012`) na `GAMMA-BGW-02` i zaobserwuj stan `Down` w `show nve vni 50012` przy działającym `TENANT-ERP`.',
          'Przywróć SVI i zweryfikuj instalację tras Type-5 oraz przekazywanie ruchu `TENANT-OT-WMS` w `DR-GAMMA`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. ms5d2c-ops-backup-saturation-external-rt
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-backup-saturation-external-rt',
    {
      title: 'Розбір: Нічне перевантаження DCI резервним копіюванням і витік зовнішніх політик WAN/BGP між сайтами',
      designBrief:
        'Усувайте нічне виснаження черг DCI о 02:00 UTC через нешейповані потоки бекапів/реплікації та запобігайте витоку зовнішніх маршрутів WAN/BGP або тромбонінгу між BGW EuroForge.',
      overview:
        'Дві серйозні мультисайтові проблеми рідко виглядають як збої обладнання: (1) **Нічне перевантаження DCI**, коли реплікація знімків о `01:00–04:00 UTC` із `DC-ALPHA` у `DR-GAMMA` забиває спільні буфери `DCI-CARRIER-A/B`, придушуючи транзакції `TENANT-ERP` і навіть зриваючи таймери BGP/BFD без захисту DSCP control plane; і (2) **Витік політик WAN/BGP**, коли пропущені теги `route-map`, петлі `SoO` або надто широкі зовнішні анонси `/16` перенаправляють WAN-трафік `DC-BETA` крізь межі `DC-ALPHA`, створюючи паразитний тромбонінг через DCI.',
      keyConcepts: [
        {
          term: 'Збереження зовнішнього DSCP VXLAN (`qos copy-policy` / Trust DSCP)',
          detail: 'Інкапсуляція VXLAN має переносити внутрішній DSCP тенанта (`EF`/`CS6` для BGP/BFD та `AF31` для `TENANT-ERP`, проти `CS1`/Scavenger для бекапів) у зовнішній IP-заголовок, щоб черги `DCI-CARRIER-A/B` захищали control plane та інтерактивний трафік під час піків бекапів.'
        },
        {
          term: 'Голодування черг Control Plane та ERP під навантаженням бекапів',
          detail: 'Коли масова реплікація TCP/NVMe заповнює 100% каналу DCI без вихідного шейпінгу QoS чи WRED, затримка в черзі зростає з 18 мс до 300+ мс, викликаючи таймаути `TENANT-ERP` та падіння BFD, якщо `CS6` потрапляє до Best Effort.'
        },
        {
          term: 'Витік політик WAN/BGP і міжсайтовий тромбонінг',
          detail: 'Якщо Border Leaf у `DC-ALPHA` імпортує зовнішнє зведення WAN `/16` і переекспортує його в EVPN Type-5 без тегів спільнот сайту (`65100:101`), сервери `DC-BETA` можуть ходити до локальних філій WAN `DC-BETA` крізь DCI через `DC-ALPHA`.'
        },
        {
          term: 'Запобігання петлям між зовнішнім WAN і Multi-Site EVPN',
          detail: 'Завжди позначайте зовнішні маршрути на межах `DC-ALPHA` і `DC-BETA` окремими BGP communities (`route-tag`/`SoO`), забороняючи повторний експорт префіксів `DC-ALPHA` назад у WAN-маршрутизатори `DC-BETA`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Потоки перевантаження DCI бекапами та тромбонінгу WAN-політик',
          detail:
            'ASCII-карта перевантаження й витоку:\n```\n1) Backup Saturation (02:00 UTC):\n   [ALPHA Backup CS1] ==(Unshaped 98G)==> [DCI-CARRIER-A/B] --> Starves [TENANT-ERP AF31] & [BFD CS6]\n\n2) External WAN Route Leakage:\n   [WAN Branch] ---> [DC-ALPHA Border] ==(Type-5 w/o Site Tag)==> [DCI] ===> [DC-BETA Hosts]\n   (DC-BETA hosts trombone across DCI instead of using local DC-BETA WAN gateway!)\n```'
        },
        {
          title: 'Тегування виходу на Border і пріоритет локального WAN',
          detail:
            'Кожна межа EuroForge ставить спільноту виходу сайту (`65100:101` для `DC-ALPHA`, `65100:102` для `DC-BETA`) і піднімає `LOCAL_PREF` (наприклад, `200` локально проти `150` віддалено), блокуючи переанонс чужих сайтових WAN-маршрутів назад у WAN-ядро.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не застосовуйте обмежувальну `route-map` чи `qos service-policy` на `ALPHA-BGW-01/02` або Border Leaf під час пікового навантаження чи бекапів без перевірки неявного `deny` і частки смуги `class-default`; пропущений фінальний `permit` або 0% `class-default` миттєво зупиняють весь трафік.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Створіть `checkpoint pre-qos-rt-fix` на цільовому BGW/Border, спершу розгорніть політики QoS із безпечними гарантіями смуги та перевіряйте кількість префіксів `show bgp ipv4 unicast` / `show bgp l2vpn evpn` після правок `route-map`. Відкотіть миттєво через `no service-policy output ...` або `rollback running-config checkpoint pre-qos-rt-fix`.'
        }
      ],
      cliTitles: [
        'Перевірка скидань вихідних черг DCI та класифікації бекапів на ALPHA-BGW-01 (Simulated evidence)',
        'Блокування витоку зовнішніх WAN-маршрутів і тромбонінгу на Border/BGW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show queuing interface Ethernet1/49` ізолює 4.8 млн скидань у черзі `q-default`/`CS1` бекапів за нуля втрат у `q3` (`AF31` `TENANT-ERP`), а `RM-WAN-OUT-ALPHA` використовує community `65100:102`, щоб зупинити петлі й тромбонінг WAN-префіксів `DC-BETA` через `DC-ALPHA`.',
      comparisonTable: {
        title: 'Довідник розбору перевантаження DCI та витоку зовнішніх політик WAN',
        headers: ['Операційний симптом', 'Часовий / топологічний шаблон', 'Первинна перевірка', 'Структурне виправлення'],
        rows: [
          ['Нічні сплески затримки (`01:00–04:00 UTC`)', 'Збігаються із завданнями бекапів/реплікації', '`show queuing interface`, 1s MDT скидання', 'Маркувати бекапи `CS1`, увімкнути довіру DSCP назовні і QoS-шейпінг'],
          ['Падіння BGP/BFD під час піків трафіку', 'Завантаження DCI біля 100%, голодування контролю', '`show policy-map interface`, статистика CoPP', 'Гарантувати суворий пріоритет `CS6` на BGW і в `DCI-CARRIER-A/B`'],
          ['WAN-трафік `DC-BETA` іде крізь DCI `DC-ALPHA`', 'Високе базове навантаження DCI цілодобово', '`show bgp l2vpn evpn <wan-prefix>` LP/origin', 'Сайтові спільноти (`65100:101/102`) + вищий локальний `LP`'],
          ['Петля маршрутизації WAN <-> EVPN / флап', 'Той самий зовнішній префікс стрибає між сайтами', '`show bgp ipv4 unicast` плинність AS-Path/tag', 'Заборонити вихідний експорт спільнот чужого сайту в `route-map` WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щоночі о `02:00 UTC` сесії `TENANT-ERP` між `DC-ALPHA` і `DR-GAMMA` завмирають, а `ALPHA-BGW-01` логує `BFD-5-SESSION_STATE_DOWN`',
          causes: [
            'Немаркована реплікація сховищ `TENANT-SHARED` насичує `DCI-CARRIER-A/B` на 98%+, а зовнішній заголовок VXLAN не зберіг відмінностей DSCP.',
            'Черги оператора скидали немаркований трафік BFD/BGP разом із масовими кадрами бекапів.'
          ],
          resolution: [
            'Перевірте `show queuing interface` на DCI-портах `ALPHA-BGW-01` о `02:00 UTC` і перевірте зовнішній DSCP через ERSPAN.',
            'Класифікуйте бекапи як `CS1` з обмеженням смуги, збережіть `AF31` (`TENANT-ERP`) та `CS6` (BGP/BFD) у зовнішньому VXLAN і узгодьте класи QoS з оператором.'
          ]
        },
        {
          symptom: 'Нова філіальна підмережа WAN `10.180.40.0/24` у `DC-BETA` додала 8 Гбіт/с несподіваного трафіку через `DCI-CARRIER-A`',
          causes: [
            'Правка `route-map` на Border Leaf `DC-ALPHA` редистрибувала ширший префікс `/16` або виставила `LOCAL_PREF 200` у `DC-ALPHA` без фільтрації сайтових спільнот.',
            'Хости `DC-BETA` почали маршрутизувати трафік до філії крізь `DC-ALPHA` замість локального WAN-шлюзу `DC-BETA`.'
          ],
          resolution: [
            'Перевірте `show bgp l2vpn evpn 10.180.40.0` на `BETA-LEAF-01` і `ISN-RS-01`, щоб побачити, чия межа виграє `LOCAL_PREF`.',
            'Упровадьте спільноти `65100:101`/`65100:102` і `LOCAL_PREF 200` для локальної межі проти `150` для резервної межі іншого сайту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як нічна реплікація сховищ може зривати BGP/BFD на `DCI-CARRIER-A`, навіть коли оптичне волокно має нуль помилок CRC?',
          a: 'B1-B2: Нешейпований масовий трафік переповнює буфери виходу, створюючи затримки в чергах і скидання, що голодують BGP і BFD. Деталі Senior: Якщо бекапи потрапляють у ту саму чергу Best Effort, що й BFD (`UDP 3784`) та BGP (`TCP 179`)—через відсутність копіювання DSCP у VXLAN чи пріоритету `CS6` у оператора—затримка перевищує `3 x BFD` і рве сесії. Уточнення: Які мітки DSCP слід розводити в DCI? `CS6` для control plane, `AF31`/`EF` для `TENANT-ERP` і лімітований `CS1` для нічних бекапів.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому перенесення внутрішнього DSCP у зовнішній IP-заголовок VXLAN є критичним на `ALPHA-BGW-01`?',
          a: 'B1-B2: Маршрутизатори оператора дивляться лише на зовнішній IP-заголовок пакетів VXLAN під час вибору черги QoS. Деталі Senior: Транзитні вузли `DCI-CARRIER-A/B` не заглядають усередину UDP 4789. Якщо NX-OS не копіює внутрішній DSCP у зовнішній ToS, транзакції `TENANT-ERP` і бекапи `CS1` виглядають однаково й однаково губляться при насиченні. Уточнення: Яка команда показує чергу зі скиданнями на BGW? `show queuing interface <intf>` (та `show policy-map interface`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як запобігти витоку зовнішніх маршрутів WAN, вивчених у `DC-ALPHA`, назовні через WAN-маршрутизатори `DC-BETA` з утворенням петлі?',
          a: 'B1-B2: Позначайте зовнішні маршрути на кожній межі сайту спільнотами BGP і блокуйте повторний анонс чужих сайтових маршрутів у зовнішній WAN. Деталі Senior: Додавайте `65100:101` на вході WAN `DC-ALPHA` і `65100:102` у `DC-BETA`. На вихідних `route-map` WAN у `DC-ALPHA` явно ставте `deny` на `65100:102` (і навпаки в `DC-BETA`), одночасно тримаючи `LOCAL_PREF 200` локально проти `150` для віддаленого резерву. Уточнення: Що трапиться без фінального `permit` у `route-map`? Зникнуть і локальні маршрути.',
          difficulty: 'Senior'
        },
        {
          q: 'Сервери `DC-BETA` раптом почали гнати 10 Гбіт/с трафіку до філії WAN через `DCI-CARRIER-A` у `DC-ALPHA`, хоча власний канал WAN у `DC-BETA` справний. Як знайти й усунути причину?',
          a: 'B1-B2: Перевірте `show bgp l2vpn evpn` для цих префіксів WAN, щоб зʼясувати, чому межа `DC-ALPHA` виграє best-path BGP перед локальною межею `DC-BETA`. Деталі Senior: Типові причини — специфічніший `/24` із `DC-ALPHA` проти `/16` у `DC-BETA`, випадковий `LOCAL_PREF 250` на межі `DC-ALPHA` або падіння eBGP-сесії WAN у `DC-BETA`. Порівняйте довжину префікса, `LOCAL_PREF` і AS-Path на `BETA-LEAF-01`, поверніть симетричну гранулярність і локальний `LP 200`, після чого трафік DCI миттєво впаде. Уточнення: Чому не фіксувати це статичним маршрутом на Leaf? Статика зламає автоматичний резерв при реальному падінні WAN `DC-BETA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Відділення масового бекапу від ERP і блокування витоку WAN BGP',
        objectives: [
          'Діагностувати насичення вихідних черг за допомогою `show queuing interface` без хибного звинувачення лінків',
          'Спроєктувати фільтрацію BGP communities (`65100:101` / `65100:102`) проти петель і тромбонінгу WAN'
        ],
        steps: [
          'Проаналізуйте виводи `show queuing interface` і `show policy-map interface` на `ALPHA-BGW-01` під час змодельованого піку бекапів.',
          'Перевірте збереження зовнішнього DSCP VXLAN для `CS6` (контроль), `AF31` (`TENANT-ERP`) і `CS1` (бекапи).',
          'Складіть і перевірте `RM-WAN-OUT-ALPHA` і `RM-WAN-OUT-BETA`, що віддають перевагу локальному виходу (`LP 200`) і блокують повернення чужих маршрутів у WAN.'
        ]
      }
    },
    {
      title: 'Diagnostyka: Nocne wysycenie DCI kopiami zapasowymi oraz wyciek polityk zewnętrznych WAN/BGP między ośrodkami',
      designBrief:
        'Rozwiązuj nocne głodzenie kolejek DCI o 02:00 UTC spowodowane niekształtowanymi strumieniami backupu/replikacji i zapobiegaj wyciekom tras WAN/BGP lub tromboningowi przez BGW EuroForge.',
      overview:
        'Dwie dotkliwe awarie wieloobiektowe rzadko wyglądają jak usterki sprzętu: (1) **Nocne wysycenie DCI**, gdy replikacja migawek o `01:00–04:00 UTC` z `DC-ALPHA` do `DR-GAMMA` zapełnia wspólne bufory `DCI-CARRIER-A/B`, głodząc transakcje `TENANT-ERP` i zrywając timery BGP/BFD bez ochrony DSCP control plane; oraz (2) **Wyciek polityk WAN/BGP**, gdzie brak tagów `route-map`, pętle `SoO` lub zbyt szerokie zewnętrzne rozgłoszenia `/16` ściągają ruch WAN `DC-BETA` przez granice `DC-ALPHA`, zalewając DCI niepożądanym tromboningiem.',
      keyConcepts: [
        {
          term: 'Zachowanie zewnętrznego DSCP VXLAN (`qos copy-policy` / Trust DSCP)',
          detail: 'Enkapsulacja VXLAN musi przenosić wewnętrzny DSCP tenanta (`EF`/`CS6` dla BGP/BFD i `AF31` dla `TENANT-ERP` vs `CS1`/Scavenger dla kopii zapasowych) do zewnętrznego nagłówka IP, aby kolejki `DCI-CARRIER-A/B` chroniły płaszczyznę sterowania i ruch interaktywny podczas szczytów backupu.'
        },
        {
          term: 'Głodzenie kolejek Control Plane i ERP pod obciążeniem backupu',
          detail: 'Gdy masowa replikacja TCP/NVMe wysyca 100% łącza DCI bez wyjściowego kształtowania QoS lub WRED, opóźnienie kolejek rośnie z 18 ms do 300+ ms, powodując przekroczenia czasu `TENANT-ERP` i zerwania BFD, jeśli `CS6` trafia do Best Effort.'
        },
        {
          term: 'Wyciek polityk WAN/BGP i międzyośrodkowy tromboning',
          detail: 'Jeśli Border Leaf w `DC-ALPHA` zaimportuje zewnętrzne podsumowanie WAN `/16` i wyeksportuje je do EVPN Type-5 bez tagów społeczności ośrodka (`65100:101`), serwery `DC-BETA` mogą kierować ruch do lokalnych oddziałów WAN `DC-BETA` okrężnie przez `DC-ALPHA`.'
        },
        {
          term: 'Zapobieganie pętlom między zewnętrznym WAN a Multi-Site EVPN',
          detail: 'Zawsze oznaczaj trasy zewnętrzne odbierane na granicach `DC-ALPHA` i `DC-BETA` odrębnymi społecznościami BGP (`route-tag`/`SoO`), blokując ponowny eksport prefiksów `DC-ALPHA` przez routery WAN `DC-BETA` z powrotem do rdzenia WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepływy przeciążenia DCI kopiami i tromboningu polityk WAN',
          detail:
            'Mapa ASCII przeciążenia i wycieku:\n```\n1) Backup Saturation (02:00 UTC):\n   [ALPHA Backup CS1] ==(Unshaped 98G)==> [DCI-CARRIER-A/B] --> Starves [TENANT-ERP AF31] & [BFD CS6]\n\n2) External WAN Route Leakage:\n   [WAN Branch] ---> [DC-ALPHA Border] ==(Type-5 w/o Site Tag)==> [DCI] ===> [DC-BETA Hosts]\n   (DC-BETA hosts trombone across DCI instead of using local DC-BETA WAN gateway!)\n```'
        },
        {
          title: 'Tagowanie wyjść granicznych i preferencja lokalnego WAN',
          detail:
            'Każda granica EuroForge nadaje społeczność wyjścia ośrodka (`65100:101` dla `DC-ALPHA`, `65100:102` dla `DC-BETA`) i podnosi `LOCAL_PREF` (np. `200` lokalnie vs `150` zdalnie), odrzucając ponowny eksport obcych tras WAN do własnych routerów WAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj restrykcyjnych `route-map` ani `qos service-policy` na `ALPHA-BGW-01/02` lub Border Leafach w godzinach szczytu lub backupu bez weryfikacji niejawnego `deny` oraz przydziału pasma `class-default`; brak końcowego `permit` lub 0% `class-default` natychmiast odcina ruch.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utwórz `checkpoint pre-qos-rt-fix` na docelowym BGW/Border, wdrażaj nowe polityki QoS z bezpiecznymi rezerwacjami pasma i sprawdzaj liczbę prefiksów `show bgp ipv4 unicast` / `show bgp l2vpn evpn` po edycji `route-map`. Cofnij natychmiast przez `no service-policy output ...` lub `rollback running-config checkpoint pre-qos-rt-fix`.'
        }
      ],
      cliTitles: [
        'Weryfikacja zrzutów kolejek wyjściowych DCI i klasyfikacji backupu na ALPHA-BGW-01 (Simulated evidence)',
        'Blokowanie wycieku zewnętrznych tras WAN i tromboningu na Border/BGW (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show queuing interface Ethernet1/49` izoluje 4.8 mln zrzutów w kolejce `q-default`/`CS1` backupu przy zerowych stratach w `q3` (`AF31` `TENANT-ERP`), a `RM-WAN-OUT-ALPHA` używa społeczności `65100:102`, aby zatrzymać pętle i tromboning prefiksów WAN `DC-BETA` przez `DC-ALPHA`.',
      comparisonTable: {
        title: 'Przewodnik diagnostyczny: Nasycenie DCI vs wyciek zewnętrznych polityk WAN',
        headers: ['Symptom operacyjny', 'Wzorzec czasu / topologii', 'Podstawowa weryfikacja', 'Naprawa strukturalna'],
        rows: [
          ['Nocne skoki opóźnień (`01:00–04:00 UTC`)', 'Korelują z zadaniami backupu/replikacji', '`show queuing interface`, 1s zrzuty MDT', 'Oznacz backup jako `CS1`, zachowaj zewnętrzny DSCP i kształtowanie QoS'],
          ['Spadki BGP/BFD podczas skoków ruchu', 'Zajętość DCI ~100%, głodzenie sterowania', '`show policy-map interface`, statystyki CoPP', 'Zagwarantuj ścisły priorytet `CS6` na BGW i w `DCI-CARRIER-A/B`'],
          ['Ruch WAN `DC-BETA` idzie przez DCI `DC-ALPHA`', 'Wysoka linia bazowa DCI przez całą dobę', '`show bgp l2vpn evpn <wan-prefix>` LP/origin', 'Społeczności ośrodka (`65100:101/102`) + wyższe lokalne `LP`'],
          ['Pętla routingu WAN <-> EVPN / fluktuacja', 'Ten sam prefiks zewnętrzny skacze między ośrodkami', '`show bgp ipv4 unicast` zmiany AS-Path/tag', 'Odrzucaj społeczności obcego ośrodka na wyjściowej `route-map` WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Każdej nocy o `02:00 UTC` sesje `TENANT-ERP` między `DC-ALPHA` i `DR-GAMMA` zamierają, a `ALPHA-BGW-01` loguje `BFD-5-SESSION_STATE_DOWN`',
          causes: [
            'Nieoznaczona replikacja pamięci masowej `TENANT-SHARED` wysyca `DCI-CARRIER-A/B` w 98%+, a zewnętrzny nagłówek VXLAN nie zachował rozróżnienia DSCP.',
            'Kolejki operatora zrzucały nieoznakowany ruch BFD/BGP razem z masowymi ramkami kopii zapasowych.'
          ],
          resolution: [
            'Sprawdź `show queuing interface` na portach DCI `ALPHA-BGW-01` o `02:00 UTC` oraz zewnętrzny DSCP przez ERSPAN.',
            'Sklasyfikuj backup jako `CS1` z limitem pasma, zachowaj `AF31` (`TENANT-ERP`) i `CS6` (BGP/BFD) w zewnętrznym VXLAN oraz uzgodnij klasy QoS z operatorem.'
          ]
        },
        {
          symptom: 'Nowa podsieć oddziałowa WAN `10.180.40.0/24` w `DC-BETA` dodała 8 Gb/s nieoczekiwanego ruchu przez `DCI-CARRIER-A`',
          causes: [
            'Edycja `route-map` na Border Leafie `DC-ALPHA` rozgłosiła szerszy prefiks `/16` lub ustawiła `LOCAL_PREF 200` w `DC-ALPHA` bez filtrowania społeczności ośrodka.',
            'Hosty `DC-BETA` zaczęły kierować ruch do oddziału przez `DC-ALPHA` zamiast lokalnej bramy WAN `DC-BETA`.'
          ],
          resolution: [
            'Sprawdź `show bgp l2vpn evpn 10.180.40.0` na `BETA-LEAF-01` i `ISN-RS-01`, aby zobaczyć, która granica wygrywa `LOCAL_PREF`.',
            'Wymuś społeczności `65100:101`/`65100:102` oraz `LOCAL_PREF 200` dla lokalnego wyjścia vs `150` dla zapasowej granicy zdalnego ośrodka.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób nocna replikacja pamięci masowej może zrywać BGP/BFD na `DCI-CARRIER-A`, nawet gdy światłowód ma zero błędów CRC?',
          a: 'B1-B2: Niekształtowany ruch masowy przepełnia bufory wyjściowe, powodując opóźnienia kolejek i zrzuty głodzące BGP oraz BFD. Szczegóły Senior: Jeśli strumienie backupu trafiają do tej samej kolejki Best Effort co BFD (`UDP 3784`) i BGP (`TCP 179`)—przez brak kopiowania DSCP do VXLAN lub priorytetu `CS6` u operatora—opóźnienie kolejki przekracza `3 x BFD` i zrywa sesje. Uzupełnienie: Jakie oznaczenia DSCP powinny być rozdzielone na DCI? `CS6` dla control plane, `AF31`/`EF` dla `TENANT-ERP` i ograniczony `CS1` dla nocnych kopii.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego kopiowanie wewnętrznego DSCP do zewnętrznego nagłówka IP VXLAN ma kluczowe znaczenie na `ALPHA-BGW-01`?',
          a: 'B1-B2: Routery operatora sprawdzają wyłącznie zewnętrzny nagłówek IP pakietów VXLAN przy wyborze kolejki QoS. Szczegóły Senior: Węzły tranzytowe `DCI-CARRIER-A/B` nie zaglądają do wnętrza UDP 4789. Dopóki NX-OS nie przeniesie wewnętrznego DSCP do zewnętrznego pola ToS, transakcje `TENANT-ERP` i backup `CS1` wyglądają dla operatora identycznie i jednakowo giną przy nasyceniu. Uzupełnienie: Która komenda pokazuje kolejkę ze zrzutami na BGW? `show queuing interface <intf>` (oraz `show policy-map interface`).',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak powstrzymać zewnętrzne trasy WAN poznane w `DC-ALPHA` przed wyciekiem przez routery WAN `DC-BETA` i utworzeniem aktywnej pętli routingu?',
          a: 'B1-B2: Oznaczaj trasy zewnętrzne na każdej granicy ośrodka społecznościami BGP i blokuj ponowne rozgłaszanie tras obcego ośrodka do zewnętrznego WAN. Szczegóły Senior: Nadawaj `65100:101` na wejściu WAN `DC-ALPHA` i `65100:102` w `DC-BETA`. Na wyjściowych `route-map` WAN w `DC-ALPHA` jawnie stosuj `deny` dla `65100:102` (i odwrotnie w `DC-BETA`), utrzymując `LOCAL_PREF 200` lokalnie vs `150` dla ścieżki zapasowej. Uzupełnienie: Co się stanie bez końcowej klauzuli `permit` w `route-map`? Wycięte zostaną też poprawne trasy lokalne.',
          difficulty: 'Senior'
        },
        {
          q: 'Serwery `DC-BETA` nagle wysyłają 10 Gb/s ruchu do oddziału WAN przez `DCI-CARRIER-A` w `DC-ALPHA`, mimo sprawnego własnego łącza WAN w `DC-BETA`. Jak to zdiagnozować i naprawić?',
          a: 'B1-B2: Sprawdź `show bgp l2vpn evpn` dla tych prefiksów WAN, aby zobaczyć, dlaczego granica `DC-ALPHA` wygrywa best-path BGP z lokalną granicą `DC-BETA`. Szczegóły Senior: Częste przyczyny to bardziej szczegółowy `/24` z `DC-ALPHA` vs `/16` w `DC-BETA`, przypadkowy `LOCAL_PREF 250` na granicy `DC-ALPHA` lub zerwana sesja eBGP WAN w `DC-BETA`. Porównaj długość prefiksu, `LOCAL_PREF` i AS-Path na `BETA-LEAF-01`, przywróć symetryczną granularność i lokalne `LP 200`, po czym ruch DCI natychmiast spadnie. Uzupełnienie: Dlaczego nie naprawiać tego trasą statyczną na Leafach? Statyka psuje automatyczny failover przy realnej awarii WAN `DC-BETA`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Oddzielenie masowego backupu od ERP i blokowanie wycieku WAN BGP',
        objectives: [
          'Diagnozować wysycenie kolejek wyjściowych przez `show queuing interface` bez błędnego obwiniania łączy',
          'Zaprojektować filtrowanie społeczności BGP (`65100:101` / `65100:102`) przeciw pętlom i tromboningowi WAN'
        ],
        steps: [
          'Przeanalizuj wyniki `show queuing interface` i `show policy-map interface` na `ALPHA-BGW-01` podczas zasymulowanego szczytu backupu.',
          'Zweryfikuj zachowanie zewnętrznego DSCP VXLAN dla `CS6` (sterowanie), `AF31` (`TENANT-ERP`) i `CS1` (backup).',
          'Napisz i prześledź `RM-WAN-OUT-ALPHA` oraz `RM-WAN-OUT-BETA` preferujące lokalne wyjście (`LP 200`) i blokujące powrót obcych tras do WAN.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. ms5d2c-ops-ndfc-success-data-broken
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-ndfc-success-data-broken',
    {
      title: 'Розбір: Контролер звітує про успішне розгортання і відповідність, але пересилання Data Plane не працює',
      designBrief:
        'Розвʼязуйте найпідступніший збій керованої фабрики: NDFC показує «Deployment Success» і «In-Sync», але ASIC FIB, узгодженість vPC, стан NVE або розвʼязання VTEP/RMAC зривають пересилання у data plane.',
      overview:
        'Статус контролера **«Deployment Success» та «In-Sync»** доводить лише одне: NX-OS прийняв синтаксис CLI/NX-API від `ND-CLUSTER-01` без помилки парсера. Він **не** гарантує, що `interface nve1` підняв VNI, що пара vPC пройшла перевірки Type-1, що BGP EVPN імпортував Route-Target або що ASIC Cloud Scale запрограмував апаратну суміжність. Коли `ND-CLUSTER-01` світиться зеленим, а `TENANT-ERP` губить пакети між `DC-ALPHA` і `DC-BETA`, інженери рівня Principal ігнорують зелений значок і перевіряють **чотири runtime/апаратні рівні**: (1) стан NVE і VNI (`show nve vni`), (2) узгодженість vPC (`show vpc consistency-parameters`), (3) апаратний FIB (`show forwarding ipv4 route`) і (4) реальну досяжність.',
      keyConcepts: [
        {
          term: 'Прийняття синтаксису проти операційного стану Runtime',
          detail: 'NDFC звіряє текст конфігурації з `running-config` (`In-Sync`). Якщо для нового VNI на одному Leaf бракує `vlan <id>` чи `interface Vlan<id>` або впав `source-interface` на `nve1`, синтаксис проходить чисто (`Deployment Success`), але пересилання не працює.'
        },
        {
          term: 'Узгодженість vPC і тихе блокування портів',
          detail: 'Розгортання `vn-segment` на `ALPHA-LEAF-01` без ідентичного відображення VLAN-to-VNI на парі `ALPHA-LEAF-02` проходить локальні перевірки CLI, проте `show vpc consistency-parameters` призупиняє VLAN на другому вузлі vPC, гублячи 50% трафіку серверів LACP.'
        },
        {
          term: 'Розбіжність між Control-Plane RIB і ASIC Cloud Scale FIB',
          detail: 'При вичерпанні TCAM/LPM, нерозвʼязаному RMAC або рідкісному збої синхронізації ПЗ->ASIC `show bgp l2vpn evpn` і `show ip route vrf` виглядають заповненими, тоді як `show forwarding ipv4 route` показує `Drop` або відсутню суміжність.'
        },
        {
          term: 'Розрив наміру: правильний синтаксис, хибна семантика',
          detail: 'Помилковий `route-target` (`65100:50999` замість `65100:50011`) чи привʼязка профілю до не тієї групи Leaf залишають NDFC у статусі `In-Sync` і `Success`, повністю ізолюючи тенанта.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розрив між прийняттям синтаксису NDFC та виконанням у Data Plane ASIC',
          detail:
            'ASCII-схема розриву верифікації:\n```\n[ND-CLUSTER-01 NDFC] --(NX-API Push)--> [NX-OS Parser: 200 OK -> "Deployment Success / In-Sync"]\n                                                  |\n   +----------------------------------------------+----------------------------------------------+\n   |                                              |                                              |\n   v (Runtime State)                              v (vPC Consistency)                            v (ASIC FIB)\n[show nve vni: Down?]                    [show vpc consistency: Suspend?]               [show forwarding: Missing/Drop?]\n```'
        },
        {
          title: 'Обовʼязкові гейти перевірки Data Plane після розгортання',
          detail:
            'Ніколи не закривайте заявку на зміну NDFC лише за статусом `Completed / In-Sync`. Проводьте автоматизовану післязмінну перевірку: `show nve vni` = `Up`, `show vpc` без призупинених VLAN, наявність префіксів у `show bgp l2vpn evpn` та запис у `show forwarding ipv4 route`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Коли NDFC показує `Success`, але data plane не працює, ніколи не тисніть `Deploy` повторно наосліп і не перезавантажуйте Leaf без попереднього збору `show forwarding`, `show vpc consistency-parameters` та `show nve vni`; перезавантаження стирає докази збою програмування ASIC для Cisco TAC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо нова мережа чи VRF, розгорнута через NDFC, порушує пересилання попри `Deployment Success`, спершу збережіть runtime-докази, після чого відкотіть зміну в NDFC (`Detach` / повернення до попередньої ревізії шаблону з переглядом `Pending Config`) або через передзмінний `checkpoint`.'
        }
      ],
      cliTitles: [
        'Виявлення призупиненого стану NVE і vPC за зеленим значком NDFC «In-Sync» (Simulated evidence)',
        'Виявлення розбіжності RIB-to-ASIC Hardware FIB на Leaf Cloud Scale (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): попри `Deployment Success` та `In-Sync` у `ND-CLUSTER-01`, `show vpc consistency-parameters vlans` викриває невідповідність VLAN-to-VNI (`101110` проти `101119`), що блокує `Vlan1110` на парі vPC, а `show forwarding ipv4 route` фіксує стан `Drop` між RIB і ASIC.',
      comparisonTable: {
        title: 'Чому «Success / In-Sync» у NDFC може співіснувати з відмовою Data Plane',
        headers: ['Рівень збою', 'Чому NDFC лишається зеленим', 'Авторитетна перевірка на комутаторі', 'Шлях виправлення'],
        rows: [
          ['Невідповідність vPC VLAN/VNI Type-1', 'Кожен комутатор прийняв валідний локальний CLI', '`show vpc consistency-parameters vlans`', 'Узгодити привʼязку мережі/VNI в NDFC на обох пірах vPC та перерозгорнути'],
          ['Операційний стан `Down` VNI в NVE', '`member vni` присутній у тексті конфігу', '`show nve vni <vni>` + `show vlan id <id>`', 'Створити пропущений `vn-segment` / SVI або підняти `source-interface` `nve1`'],
          ['Семантична одруківка Route-Target', 'Синтаксично валідний `rt` застосовано чисто', '`show bgp l2vpn evpn` + `show vrf detail`', 'Виправити параметр `route-target` у шаблоні NDFC і перевірити імпорт EVPN'],
          ['Вичерпання ASIC FIB / LPM', 'Control plane прийняв CLI і маршрути BGP', '`show forwarding ipv4 route` + `show hardware capacity`', 'Звільнити ресурс LPM/Host TCAM, зібрати діагностику, оновити FIB']
        ]
      },
      troubleshooting: [
        {
          symptom: '`ND-CLUSTER-01` розгорнув `Vlan1110` (`TENANT-ERP`) на `ALPHA-LEAF-01` і `ALPHA-LEAF-02` зі статусом `Success`, але 50% трафіку серверів ESXi губиться',
          causes: [
            'Профіль-виняток на `ALPHA-LEAF-02` зіставив `Vlan1110` із `vn-segment 101119` замість `101110`; кожен комутатор пройшов синтаксичний аудит NDFC окремо.',
            'Перевірка узгодженості vPC виявила конфлікт VNI і призупинила `Vlan1110` на портах vPC `ALPHA-LEAF-02`.'
          ],
          resolution: [
            'Виконайте `show vpc brief` і `show vpc consistency-parameters vlans` на обох `ALPHA-LEAF-01` і `ALPHA-LEAF-02`.',
            'Видаліть конфліктний override у `ND-CLUSTER-01`, розгорніть єдиний `vn-segment 101110` і підтвердьте вихід `Vlan1110` зі стану suspend.'
          ]
        },
        {
          symptom: 'NDFC `In-Sync` підтверджує наявність нової підмережі `TENANT-SHARED` на `BETA-LEAF-01`, і `show ip route` її показує, проте пакети гинуть на `BETA-LEAF-01`',
          causes: [
            'Запис апаратного FIB у `show forwarding ipv4 route` показує `Drop` через переповнення LPM або нерозвʼязану суміжність Router-MAC віддаленого BGW.',
            'Комплаєнс контролера звіряє лише текст `running-config`, а не апаратні таблиці ASIC.'
          ],
          resolution: [
            'Виконайте `show forwarding ipv4 route <prefix> vrf TENANT-SHARED` та `show hardware capacity forwarding` на `BETA-LEAF-01`.',
            'Усуньте вичерпання TCAM або відсутню суміжність RMAC/NVE, зніміть `show tech-support forwarding` за підозри на баг ASIC і перевірте `show forwarding`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що насправді доводять статуси NDFC «Deployment Success» і «In-Sync» — і чого вони НЕ доводять?',
          a: 'B1-B2: Вони доводять, що комутатор прийняв текст конфігурації без синтаксичних помилок, а не те, що пакети реально ходять у залізі. Деталі Senior: `Deployment Success` підтверджує коміт NX-API/CLI, а `In-Sync` — відповідність `running-config` наміру контролера. Це не доводить стан `Up` для `nve1` VNI, проходження vPC Type-1 consistency, імпорт Route-Target чи запис у ASIC FIB. Уточнення: Назвіть три runtime-команди після кожного пушу NDFC. `show nve vni`, `show vpc brief` і `show forwarding ipv4 route`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як пара vPC (`ALPHA-LEAF-01` і `ALPHA-LEAF-02`) може обидва показувати `In-Sync` у `ND-CLUSTER-01`, одночасно блокуючи робочий VLAN?',
          a: 'B1-B2: Кожен комутатор може мати валідний локальний синтаксис, що конфліктує з партнером vPC, викликаючи runtime-блокування. Деталі Senior: Якщо локальний override призначив `Vlan1110` на `101110` на `ALPHA-LEAF-01` і на `101119` на `ALPHA-LEAF-02`, обидва конфіги валідні для своїх шаблонів. У роботі CFS/vPC Type-1 виявляє розбіжність і блокує `Vlan1110` на вторинному вузлі. Уточнення: Який симптом бачать сервери на LACP? Детерміновані 50% втрат залежно від хешу port-channel.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Ви бачите префікс у `show ip route vrf TENANT-ERP` на `BETA-LEAF-01`, але `show forwarding ipv4 route` показує `Drop`. Які основні причини?',
          a: 'B1-B2: Переповнення апаратних таблиць, нерозвʼязана суміжність VTEP/RMAC або розсинхронізація ПЗ з ASIC. Деталі Senior: Спершу перевірте `show hardware capacity forwarding` на вичерпання Host/LPM TCAM. Далі перевірте EVPN Router-MAC та суміжність піра NVE (`show nve peers`, `show forwarding adjacency`). Якщо ресурси й суміжності в нормі, зніміть `show tech-support forwarding` до будь-якого рестарту процесу. Уточнення: Чому не можна перезавантажувати Leaf до збору `show forwarding`? Ребут стирає форензичний стан ASIC для RCA.',
          difficulty: 'Senior'
        },
        {
          q: 'Спроєктуйте автоматизований гейт валідації після розгортання для `ND-CLUSTER-01`, щоб «хибнозелені» пуші NDFC зупинялися у CI/CD.',
          a: 'B1-B2: Після кожного пушу NDFC автоматично опитуйте комутатори через NX-API/gNMI для перевірки NVE, vPC, BGP EVPN і ASIC FIB. Деталі Senior: Побудуйте етап перевірки за вебхуком `ND-CLUSTER-01`: (1) `0` призупинених VLAN у `show vpc brief`, (2) стан `Up` усіх цільових VNI у `show nve vni`, (3) очікувані префікси Type-2/Type-5 у `show bgp l2vpn evpn`, (4) `show hardware capacity` < 80% і ненульова суміжність `show forwarding` для тестових префіксів, і (5) авто-сповіщення/відкат при порушенні будь-якої умови. Уточнення: Навіщо перевіряти саме `show forwarding`, а не лише `show ip route`? Лише `show forwarding` доводить інсталяцію в ASIC Cloud Scale.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Аудит поза зеленими значками контролера (Успіх NDFC проти перевірки ASIC)',
        objectives: [
          'Виявляти блокування VLAN/VNI на vPC у runtime попри чистий синтаксис CLI',
          'Звіряти відповідність RIB-to-ASIC через `show ip route` і `show forwarding ipv4 route`'
        ],
        steps: [
          'Розгляньте симульований лог NDFC `Deployment Success` для `ALPHA-LEAF-01/02` і назвіть три runtime-перевірки, яких не виконує синтаксичний аудит NDFC.',
          'Перевірте `show vpc consistency-parameters vlans`, щоб знайти конфлікт VNI, який блокує робочий VLAN.',
          'Порівняйте `show ip route vrf TENANT-ERP` із `show forwarding ipv4 route vrf TENANT-ERP` для перевірки RMAC і VTEP next-hop у залізі.'
        ]
      }
    },
    {
      title: 'Diagnostyka: Kontroler raportuje sukces wdrożenia i zgodność, lecz przekazywanie Data Plane zawodzi',
      designBrief:
        'Rozwiązuj najbardziej podstępny tryb awarii zarządzanej fabryki: NDFC pokazuje „Deployment Success” i „In-Sync”, podczas gdy ASIC FIB, spójność vPC, stan NVE lub rozwiązywanie VTEP/RMAC blokują przekazywanie w data plane.',
      overview:
        'Komunikat kontrolera **„Deployment Success” i „In-Sync”** udowadnia tylko jedno: NX-OS zaakceptował składnię CLI/NX-API wygenerowaną przez `ND-CLUSTER-01` bez błędu parsera. Nie **gwarantuje** on, że `interface nve1` podniósł VNI, para vPC przeszła kontrole Type-1, BGP EVPN zaimportował Route-Target ani że układ ASIC Cloud Scale zaprogramował przyległość sprzętową. Gdy `ND-CLUSTER-01` świeci na zielono, a `TENANT-ERP` gubi pakiety między `DC-ALPHA` i `DC-BETA`, inżynierowie Principal omijają zieloną etykietę i sprawdzają **cztery warstwy runtime/sprzętowe**: (1) stan NVE i VNI (`show nve vni`), (2) spójność vPC (`show vpc consistency-parameters`), (3) sprzętowy FIB (`show forwarding ipv4 route`) oraz (4) rzeczywistą osiągalność.',
      keyConcepts: [
        {
          term: 'Akceptacja składni vs operacyjny stan Runtime',
          detail: 'NDFC porównuje tekst konfiguracji z `running-config` (`In-Sync`). Jeśli nowemu VNI brakuje `vlan <id>` lub `interface Vlan<id>` na jednym Leafie albo spadł `source-interface` `nve1`, składnia przechodzi czysto (`Deployment Success`), lecz przekazywanie nie działa.'
        },
        {
          term: 'Spójność vPC i ciche zawieszanie portów',
          detail: 'Wdrożenie `vn-segment` na `ALPHA-LEAF-01` bez identycznego mapowania VLAN-to-VNI na sąsiedzie `ALPHA-LEAF-02` przechodzi lokalne testy CLI, ale `show vpc consistency-parameters` zawiesza VLAN na drugim węźle vPC, gubiąc 50% ruchu serwerów LACP.'
        },
        {
          term: 'Rozbieżność między Control-Plane RIB a ASIC Cloud Scale FIB',
          detail: 'Przy wyczerpaniu TCAM/LPM, nierozwiązanym RMAC lub rzadkim błędzie synchronizacji oprogramowania z ASIC `show bgp l2vpn evpn` i `show ip route vrf` wyglądają poprawnie, podczas gdy `show forwarding ipv4 route` pokazuje `Drop` lub brak przyległości.'
        },
        {
          term: 'Luka intencji: poprawna składnia, błędna semantyka',
          detail: 'Literówka w `route-target` (`65100:50999` zamiast `65100:50011`) lub przypięcie szablonu do złej grupy Leafów zostawia NDFC w stanie `In-Sync` i `Success`, całkowicie izolując tenanta.'
        }
      ],
      architectureDetails: [
        {
          title: 'Luka między akceptacją składni NDFC a wykonaniem w Data Plane ASIC',
          detail:
            'Schemat ASCII luki weryfikacji:\n```\n[ND-CLUSTER-01 NDFC] --(NX-API Push)--> [NX-OS Parser: 200 OK -> "Deployment Success / In-Sync"]\n                                                  |\n   +----------------------------------------------+----------------------------------------------+\n   |                                              |                                              |\n   v (Runtime State)                              v (vPC Consistency)                            v (ASIC FIB)\n[show nve vni: Down?]                    [show vpc consistency: Suspend?]               [show forwarding: Missing/Drop?]\n```'
        },
        {
          title: 'Obowiązkowe bramki weryfikacji Data Plane po wdrożeniu',
          detail:
            'Nigdy nie zamykaj zgłoszenia zmiany NDFC wyłącznie na podstawie statusu `Completed / In-Sync`. Uzależniaj każde wdrożenie `ND-CLUSTER-01` od automatycznych testów: `show nve vni` = `Up`, `show vpc` bez zawieszonych VLAN-ów, obecności prefiksów `show bgp l2vpn evpn` i wpisu `show forwarding ipv4 route`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Gdy NDFC raportuje `Success`, a data plane zawodzi, nigdy nie klikaj ślepo ponownie `Deploy` ani nie restartuj Leafa bez zebrania `show forwarding`, `show vpc consistency-parameters` oraz `show nve vni`; restart niszczy ulotny stan ASIC/L2RIB potrzebny Cisco TAC do diagnozy.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli nowa sieć lub VRF wdrożony przez NDFC przerywa ruch mimo `Deployment Success`, najpierw zapisz dowody runtime, a potem wycofaj zmianę w NDFC (`Detach` / powrót do poprzedniej rewizji szablonu z podglądem `Pending Config`) lub użyj wcześniejszego `checkpoint` na przełączniku.'
        }
      ],
      cliTitles: [
        'Wykrywanie zawieszonego stanu NVE i vPC za zieloną etykietą NDFC „In-Sync” (Simulated evidence)',
        'Wykrywanie rozbieżności RIB-to-ASIC Hardware FIB na Leafie Cloud Scale (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): mimo statusu `Deployment Success` i `In-Sync` w `ND-CLUSTER-01`, `show vpc consistency-parameters vlans` ujawnia niezgodność mapowania VLAN-to-VNI (`101110` vs `101119`) zawieszającą `Vlan1110` na parze vPC, a `show forwarding ipv4 route` wykrywa stan `Drop` między RIB a ASIC.',
      comparisonTable: {
        title: 'Dlaczego „Success / In-Sync” w NDFC może współistnieć z awarią Data Plane',
        headers: ['Warstwa usterki', 'Dlaczego NDFC pozostaje zielony', 'Autorytatywna weryfikacja na przełączniku', 'Ścieżka naprawy'],
        rows: [
          ['Niezgodność vPC VLAN/VNI Type-1', 'Każdy przełącznik przyjął poprawny lokalny CLI', '`show vpc consistency-parameters vlans`', 'Uzgodnij przypięcie sieci/VNI w NDFC na obu peerach vPC i wdróż ponownie'],
          ['Stan operacyjny `Down` VNI w NVE', '`member vni` istnieje w tekście konfiguracji', '`show nve vni <vni>` + `show vlan id <id>`', 'Utwórz brakujący `vn-segment` / SVI lub podnieś `source-interface` `nve1`'],
          ['Semantyczna literówka Route-Target', 'Poprawna składniowo wartość `rt` wdrożona czysto', '`show bgp l2vpn evpn` + `show vrf detail`', 'Popraw parametr `route-target` w szablonie NDFC i zweryfikuj import EVPN'],
          ['Wyczerpanie ASIC FIB / LPM', 'Control plane przyjął CLI i trasy BGP', '`show forwarding ipv4 route` + `show hardware capacity`', 'Zwolnij miejsce w LPM/Host TCAM, zbierz diagnostykę i przeładuj FIB']
        ]
      },
      troubleshooting: [
        {
          symptom: '`ND-CLUSTER-01` wdrożył `Vlan1110` (`TENANT-ERP`) na `ALPHA-LEAF-01` i `ALPHA-LEAF-02` ze statusem `Success`, lecz 50% ruchu z dwuhomowanych hostów ESXi ginie',
          causes: [
            'Nadpisanie na `ALPHA-LEAF-02` zmapowało `Vlan1110` na `vn-segment 101119` zamiast `101110`; każdy przełącznik przeszedł osobno kontrolę składni NDFC.',
            'Kontrola spójności vPC wykryła niezgodność VNI i zawiesiła `Vlan1110` na portach członkowskich vPC `ALPHA-LEAF-02`.'
          ],
          resolution: [
            'Wykonaj `show vpc brief` oraz `show vpc consistency-parameters vlans` na obu `ALPHA-LEAF-01` i `ALPHA-LEAF-02`.',
            'Usuń kolidujące nadpisanie w `ND-CLUSTER-01`, wdróż spójny `vn-segment 101110` i potwierdź wyjście `Vlan1110` ze stanu zawieszenia.'
          ]
        },
        {
          symptom: 'NDFC `In-Sync` potwierdza nową podsieć `TENANT-SHARED` na `BETA-LEAF-01`, a `show ip route` ją wyświetla, lecz pakiety giną na `BETA-LEAF-01`',
          causes: [
            'Wpis sprzętowego FIB w `show forwarding ipv4 route` pokazuje `Drop` z powodu przepełnienia LPM lub nierozwiązanej przyległości Router-MAC zdalnego BGW.',
            'Zgodność kontrolera sprawdza wyłącznie tekst `running-config`—nie sprzętowe tablice ASIC.'
          ],
          resolution: [
            'Wykonaj `show forwarding ipv4 route <prefix> vrf TENANT-SHARED` oraz `show hardware capacity forwarding` na `BETA-LEAF-01`.',
            'Usuń wyczerpanie TCAM lub brakującą przyległość RMAC/NVE, zbierz `show tech-support forwarding` przy podejrzeniu błędu ASIC i ponownie sprawdź `show forwarding`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co naprawdę udowadniają statusy NDFC „Deployment Success” i „In-Sync” — a czego NIE udowadniają?',
          a: 'B1-B2: Udowadniają, że przełącznik przyjął tekst konfiguracji bez błędów składni, a nie to, że pakiety faktycznie przechodzą w sprzęcie. Szczegóły Senior: `Deployment Success` potwierdza zatwierdzenie NX-API/CLI, a `In-Sync` zgodność `running-config` z intencją kontrolera. Nie potwierdza to stanu `Up` dla `nve1` VNI, zaliczenia testów spójności vPC Type-1, importu Route-Target ani wpisu w ASIC FIB. Uzupełnienie: Wymień trzy komendy runtime wymagane po wdrożeniu NDFC. `show nve vni`, `show vpc brief` i `show forwarding ipv4 route`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak para vPC (`ALPHA-LEAF-01` i `ALPHA-LEAF-02`) może wykazywać `In-Sync` w `ND-CLUSTER-01`, jednocześnie zawieszając produkcyjny VLAN?',
          a: 'B1-B2: Każdy przełącznik może mieć poprawną składnię lokalną, która jest sprzeczna z partnerem vPC, wywołując zawieszenie w runtime. Szczegóły Senior: Jeśli nadpisanie na poziomie przełącznika przypisało `Vlan1110` do `101110` na `ALPHA-LEAF-01` i `101119` na `ALPHA-LEAF-02`, obie konfiguracje są poprawne względem własnych szablonów. W runtime CFS/vPC Type-1 wykrywa konflikt i zawiesza `Vlan1110` na drugim peerze. Uzupełnienie: Jaki objaw widzą serwery na LACP? Deterministyczne 50% strat pakietów zależnie od hasha port-channel.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Widzisz prefiks w `show ip route vrf TENANT-ERP` na `BETA-LEAF-01`, ale `show forwarding ipv4 route` wskazuje `Drop`. Jakie są główne przyczyny?',
          a: 'B1-B2: Wyczerpanie tablic sprzętowych, nierozwiązana przyległość VTEP/RMAC lub desynchronizacja oprogramowania z ASIC. Szczegóły Senior: Najpierw sprawdź `show hardware capacity forwarding` pod kątem wyczerpania Host/LPM TCAM. Następnie zweryfikuj EVPN Router-MAC i przyległość peera NVE (`show nve peers`, `show forwarding adjacency`). Jeśli zasoby i przyległości są poprawne, zbierz `show tech-support forwarding` przed jakimkolwiek restartem procesu. Uzupełnienie: Dlaczego nie restartować Leafa przed zebraniem `show forwarding`? Restart niszczy stan śledczy ASIC potrzebny do RCA.',
          difficulty: 'Senior'
        },
        {
          q: 'Zaprojektuj zautomatyzowaną bramkę walidacji po wdrożeniu dla `ND-CLUSTER-01`, aby „fałszywie zielone” wdrożenia NDFC były zatrzymywane w potokach CI/CD.',
          a: 'B1-B2: Po każdym wdrożeniu NDFC automatycznie odpytuj przełączniki przez NX-API/gNMI w celu weryfikacji NVE, vPC, BGP EVPN i ASIC FIB. Szczegóły Senior: Zbuduj etap weryfikacji wyzwalany webhookiem `ND-CLUSTER-01`: (1) `0` zawieszonych VLAN-ów w `show vpc brief`, (2) stan `Up` wszystkich docelowych VNI w `show nve vni`, (3) oczekiwane prefiksy Type-2/Type-5 w `show bgp l2vpn evpn`, (4) `show hardware capacity` < 80% i nieodrzucająca przyległość `show forwarding` dla prefiksów kanarkowych oraz (5) automatyczny alert/wycofanie w razie niespełnienia dowolnego warunku. Uzupełnienie: Po co sprawdzać `show forwarding` zamiast samego `show ip route`? Tylko `show forwarding` dowodzi instalacji w ASIC Cloud Scale.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt poza zielonymi etykietami kontrolera (Sukces NDFC vs weryfikacja ASIC)',
        objectives: [
          'Wykrywać zawieszenie VLAN/VNI w vPC w runtime mimo poprawnej składni CLI',
          'Weryfikować spójność RIB-to-ASIC poleceniami `show ip route` i `show forwarding ipv4 route`'
        ],
        steps: [
          'Przejrzyj symulowany log NDFC `Deployment Success` dla `ALPHA-LEAF-01/02` i wskaż trzy kontrole runtime, których nie obejmuje audyt składni NDFC.',
          'Sprawdź `show vpc consistency-parameters vlans`, aby wykryć niezgodny VNI zawieszający produkcyjny VLAN.',
          'Porównaj `show ip route vrf TENANT-ERP` z `show forwarding ipv4 route vrf TENANT-ERP`, weryfikując wpis RMAC i VTEP next-hop w sprzęcie.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. ms5d2c-ops-incident-command-rca
  // =========================================================================
  regTopic(
    'cisco',
    'ms5d2c-ops-incident-command-rca',
    {
      title: 'Управління великими мультисайтовими інцидентами, збереження доказів під час відновлення і виконавчий RCA',
      designBrief:
        'Керуйте аваріями Sev-1 між DC-ALPHA, DC-BETA і DR-GAMMA з чітким розмежуванням Incident Commander / Tech Lead, 90-секундним блокуванням збору доказів перед помʼякшенням, безпечним відновленням через GIR/BGP і беззвинувачувальним RCA.',
      overview:
        'Під час аварії Sev-1, що вражає `TENANT-ERP` між `DC-ALPHA` і `DC-BETA`, хаотична діагностика породжує вторинні збої: троє інженерів одночасно заходять по SSH на `ALPHA-BGW-01`, один перезапускає BGP, поки інший запускає пуш NDFC, знищуючи докази першопричини й подвоюючи час відновлення. Інженери рівня Principal запроваджують дисциплінований **Major Incident Command**: відокремлюють **Incident Commander (IC)** (комунікації, заморожування змін) від **Technical Lead** (дошка гіпотез, **90-секундний read-only збір доказів** перед будь-якою дією та кероване відновлення через GIR або плавний дренаж BGP). Опісля **виконавчий пост-інцидентний RCA** перетворює низькорівневі знахідки EVPN/ASIC на фактичну хронологію та системні запобіжники.',
      keyConcepts: [
        {
          term: 'Розподіл ролей: Incident Commander vs Technical Lead vs Scribe',
          detail: '**IC** керує стейкхолдерами, порядком на дзвінку та режимом заморожування змін; **Tech Lead** веде 17-рівневу дошку гіпотез і схвалює кожну дію CLI/NDFC; **Scribe** фіксує UTC-час, виконані команди та шляхи до артефактів, виключаючи паралельні несанкціоновані правки.'
        },
        {
          term: '90-секундне блокування збереження доказів перед помʼякшенням',
          detail: 'Навіть під тиском Sev-1 виділіть 60–90 секунд на скриптований read-only знімок (`show nve peers`, `show nve multisite`, `show bgp l2vpn evpn`, `show interface counters errors`, `show accounting log`, `show hardware capacity`) до виконання `bgp graceful-shutdown`, GIR або перемикань.'
        },
        {
          term: 'Кероване відновлення сервісу (GIR / Плавний дренаж замість сліпих рестартів)',
          detail: 'Відновлюйте сервіс детермінованим переведенням трафіку—наприклад, через NX-OS **GIR (`system mode maintenance`)** на проблемному Spine/BGW або `bgp graceful-shutdown` на `DCI-CARRIER-A`—замість сліпих `reload` чи `clear bgp *`.'
        },
        {
          term: 'Структура виконавчого й беззвинувачувального інженерного RCA',
          detail: 'Зрілий RCA розділяє **Тригер** (наприклад, обрив оптики + відсутній `dci-tracking`), **Системні прогалини** (немоніторений TCAM, відсутній гейт після деплою), **Перевірені докази** (UTC-логи), **Вплив на бізнес** і **Конкретні запобіжні заходи** з відповідальними—без пошуку винних осіб.'
        }
      ],
      architectureDetails: [
        {
          title: 'Життєвий цикл управління інцидентом Sev-1 і безпечного відновлення в EuroForge',
          detail:
            'ASCII-життєвий цикл інциденту:\n```\n[Sev-1 Alert] -> [Bridge Freeze: 1 IC + 1 Tech Lead + 1 Scribe]\n       |\n       v (T+0 to T+2m: Read-Only 90s Evidence Lock across BGWs / Leaves / ND-CLUSTER-01)\n[Hypothesis Board] -> Isolate Blast Radius (Single Tenant vs Single Carrier vs Full Site)\n       |\n       v (Checkpoint + Controlled Restore: GIR Isolate / BGP Graceful Drain / Failover)\n[Verify Data-Plane + App Health] -> [Release Bridge] -> [Blameless Executive & Technical RCA]\n```'
        },
        {
          title: 'Заздалегідь підготовлений пакет read-only збору доказів',
          detail:
            'Тримайте на `ND-CLUSTER-01` (або бастіоні) готовий NX-API/Python read-only скрипт першого реагування, що за < 90 секунд знімає синхронізований стан `T_incident` із `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` та `ISN-RS-01/02` для незмінного архіву RCA.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не дозволяйте двом інженерам одночасно запускати конкуруючі дії помʼякшення (наприклад, пуш NDFC на `ND-CLUSTER-01` паралельно з ручним CLI чи ввімкненням GIR на `ALPHA-BGW-01`); паралельні зміни псують конфігурацію й затягують Sev-1.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед кожним кроком помʼякшення Sev-1 (GIR `system mode maintenance`, `bgp graceful-shutdown`, перемикання NGFW) знімайте явний `checkpoint pre-sev1-mitigation` та озвучуйте 60-секундний критерій відміни на містку (наприклад, «якщо втрати `TENANT-ERP` не зникають за 60 с після ізоляції `ALPHA-BGW-02`, негайно виконуємо `no system mode maintenance`»).'
        }
      ],
      cliTitles: [
        '90-секундне блокування збереження доказів Sev-1 перед помʼякшенням (Simulated evidence)',
        'Кероване міжсайтове відновлення сервісу через GIR / плавний дренаж BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): 90-секундний read-only пакет фіксує `accounting log`, стан NVE/BGP, помилки інтерфейсів і `checkpoint pre-sev1-mitigation` на `ALPHA-BGW-02`, після чого `system mode maintenance` (GIR) плавно ізолює збійний BGW, щоб `ALPHA-BGW-01` відновив трафік `TENANT-ERP` без руйнування форензичних даних.',
      comparisonTable: {
        title: 'Хаотичне гасіння Sev-1 проти структурованого управління інцидентом',
        headers: ['Операційний вимір', 'Хаотичне гасіння пожежі', 'Incident Command рівня Principal'],
        rows: [
          ['Влада на містку', 'Кілька інженерів запускають суперечливі CLI/NDFC правки', '1 IC (комунікації/заморозка) + 1 Tech Lead (дії) + 1 Scribe'],
          ['Поводження з доказами', 'Миттєві `clear bgp *` / `reload` знищують форензику', '90s read-only знімок + `checkpoint` перед помʼякшенням'],
          ['Спосіб помʼякшення', 'Сліпі перезапуски або грубе `shutdown` інтерфейсів', 'Цільова ізоляція GIR, `bgp graceful-shutdown` чи перевірений failover'],
          ['Дисципліна відкату', 'Імпровізований ручний відкат у паніці', 'Заздалегідь озвучений 60s критерій + детермінований `checkpoint`'],
          ['Пост-інцидентний RCA', 'Пошук винних або розмите «тимчасовий збій BGP»', 'Фактична UTC-хронологія, системні прогалини і відповідальні за заходи']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час Sev-1 у `DC-ALPHA` інженер виконав `reload` на `ALPHA-BGW-02`, що тимчасово повернуло трафік—і та сама аварія повторилася за 72 години без жодних логів причини',
          causes: [
            'Перезавантаження стерло летючий стан `show forwarding`, L2RIB і `show accounting log` у памʼяті до збору read-only пакета доказів.',
            'Без знання, чи причиною було вичерпання LPM, рух MAC чи мікропетля оператора, неможливо було впровадити постійне виправлення.'
          ],
          resolution: [
            'Запровадьте обовʼязковий 90-секундний скриптований збір доказів + `checkpoint` перед будь-яким GIR чи перезавантаженням.',
            'Поєднуйте GIR (`system mode maintenance`) для швидкого відновлення сервісу зі збереженими файлами `show tech-support` для офлайн-RCA.'
          ]
        },
        {
          symptom: 'Двоє інженерів одночасно запустили NDFC `Deploy` з `ND-CLUSTER-01` і перемкнули `DCI-CARRIER-A` по SSH, перетворивши часткову деградацію на повну ізоляцію `DC-ALPHA`',
          causes: [
            'Відсутність режиму заморожування змін від Incident Commander дозволила неузгоджені дії в площинах контролера і CLI.',
            'Паралельні дії приховали ефект кожної зміни й обірвали здоровий канал `DCI-CARRIER-B`.'
          ],
          resolution: [
            'Призначте єдиного IC, який блокує розгортання `ND-CLUSTER-01` і обмежує SSH лише схваленими Tech Lead командами.',
            'Відкотіть конфліктну правку через `checkpoint`, підтвердьте стабільність одного шляху та вносьте по одному кроку послідовно.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому керівник інциденту рівня Principal наполягає на 60–90-секундному блокуванні збору доказів перед перезавантаженням або скиданням BGP під час Sev-1?',
          a: 'B1-B2: Перезавантаження чи очищення BGP знищує живий стан, потрібний для пошуку першопричини, майже гарантуючи повтор аварії. Деталі Senior: Перехідні розбіжності послідовностей L2RIB, стани `Drop` у ASIC FIB, дельти помилок портів і локальні логи обліку зникають після `reload` або `clear bgp *`. Скриптований 90-секундний read-only збір майже не впливає на MTTR, зате дає змогу остаточно закрити причину після відновлення сервісу. Уточнення: Що робити одразу після збору доказів? Плавно відвести трафік через GIR або `bgp graceful-shutdown`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Як розподіляються обовʼязки Incident Commander (IC) і Technical Lead під час великої мультисайтової аварії?',
          a: 'B1-B2: IC керує комунікаціями, ролями та дисципліною, а Tech Lead спрямовує технічну діагностику й відновлення. Деталі Senior: Відокремлення IC від Tech Lead не дає відволікати старшого інженера на `ALPHA-BGW-01` кожні 5 хвилин запитами ETA для менеджменту. IC контролює change freeze (блокує несанкціоновані пуші NDFC чи паралельні CLI-правки), таймери та інформування бізнесу; Tech Lead веде 17-рівневу дошку гіпотез і схвалює послідовні дії. Уточнення: Хто фіксує точний час команд? Виділений Scribe.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому NX-OS Graceful Insertion and Removal (GIR / `system mode maintenance`) кращий за `shutdown` або `reload` при виведенні збійного BGW?',
          a: 'B1-B2: GIR плавно переводить BGP і трафік на резервний BGW перед ізоляцією вузла, мінімізуючи втрати пакетів. Деталі Senior: Різкий `shutdown` лінків чи `reload` `ALPHA-BGW-02` губить пакети в польоті, доки віддалені `BETA-BGW-01` і `DR-GAMMA` не виявлять втрату пірів. GIR спершу активує graceful-shutdown/ізоляцію BGP у `maintenance-mode`, плавно переводячи потоки на `ALPHA-BGW-01` і залишаючи `ALPHA-BGW-02` онлайн для офлайн-аналізу. Уточнення: Яка команда відкату за 60 с, якщо GIR погіршить стан? `no system mode maintenance`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відрізняє готовий для керівництва Principal Post-Incident RCA від слабкого звіту «людська помилка / збій мережі»?',
          a: 'B1-B2: Сильний RCA доводить хронологію реальними логами, викриває системні прогалини замість звинувачень і призначає вимірні виправлення. Деталі Senior: Структуруйте RCA у пʼять фактологічних блоків: (1) Вплив на бізнес і радіус ураження (тривалість `TENANT-ERP`, неторкнуті тенанти), (2) Синхронізована в UTC хронологія (`T0` зміна/збій -> виявлення -> 90s збір -> GIR відновлення), (3) Технічна першопричина й системні прогалини (відсутній `dci-tracking`, немає перевірки `show forwarding`, дрейф), (4) Чому спрацювало відновлення, і (5) Запобіжні інженерні контролі (CI-гейти, 1s MDT алерти, runbook) з власниками й строками. Уточнення: Як не дати задачам з RCA загубитися в беклозі? Привʼязати до гейтів релізів або щоквартальних оглядів надійності.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Проведення 90-секундного збору доказів, ізоляції GIR і підготовки виконавчого RCA',
        objectives: [
          'Виконати безпечний read-only збір доказів і створити `checkpoint` до початку помʼякшення',
          'Скласти чіткий 5-секційний виконавчий і технічний RCA із поділом на тригер, системну прогалину, докази та заходи'
        ],
        steps: [
          'Виконайте 90-секундний збір (`show clock`, `show accounting log`, `show nve multisite`, `show bgp l2vpn evpn`, `show hardware capacity`, `checkpoint`) на лабораторному BGW.',
          'Сплануйте ізоляцію GIR `system mode maintenance` на `ALPHA-BGW-02` із записаним 60-секундним критерієм скасування (`no system mode maintenance`).',
          'Підготуйте 1-сторінковий виконавчий RCA зі структурою: Тригер, Вплив, Хронологія UTC, Першопричина проти системних прогалин та 3 запобіжні контролі з власниками.'
        ]
      }
    },
    {
      title: 'Dowodzenie dużymi incydentami wieloobiektowymi, zabezpieczanie dowodów przy przywracaniu usług oraz wykonawczy RCA',
      designBrief:
        'Prowadź awarie Sev-1 między DC-ALPHA, DC-BETA i DR-GAMMA z wyraźnym podziałem Incident Commander / Tech Lead, 90-sekundową blokadą zbierania dowodów przed mitygacją, bezpiecznym przywracaniem przez GIR/BGP oraz bezobwiniającym RCA.',
      overview:
        'Podczas awarii Sev-1 dotykającej `TENANT-ERP` między `DC-ALPHA` i `DC-BETA` nieskoordynowana diagnostyka powoduje awarie wtórne: trzech inżynierów loguje się jednocześnie przez SSH na `ALPHA-BGW-01`, jeden restartuje BGP, gdy drugi wypycha NDFC, niszcząc dowody przyczyny źródłowej i podwajając czas odzyskania. Inżynierowie poziomu Principal egzekwują ustrukturyzowany **Major Incident Command**: oddzielają **Incident Commandera (IC)** (komunikacja, zamrożenie zmian) od **Technical Leada** (tablica hipotez, **90-sekundowa blokada dowodowa read-only** przed działaniem oraz deterministyczne przywracanie przez GIR lub łagodne wygaszenie BGP). Następnie **wykonawczy RCA po incydencie** przekłada ustalenia EVPN/ASIC na opartą na faktach oś czasu i zabezpieczenia systemowe.',
      keyConcepts: [
        {
          term: 'Podział ról: Incident Commander vs Technical Lead vs Scribe',
          detail: '**IC** zarządza komunikacją biznesową, dyscypliną mostka i zamrożeniem zmian; **Tech Lead** prowadzi 17-warstwową tablicę hipotez i zatwierdza każdą akcję CLI/NDFC; **Scribe** zapisuje znaczniki UTC, wykonane komendy i ścieżki artefaktów, eliminując równoległe samowolne edycje.'
        },
        {
          term: '90-sekundowa blokada zabezpieczenia dowodów przed mitygacją',
          detail: 'Nawet pod presją Sev-1 poświęć 60–90 sekund na skryptową migawkę read-only (`show nve peers`, `show nve multisite`, `show bgp l2vpn evpn`, `show interface counters errors`, `show accounting log`, `show hardware capacity`) przed uruchomieniem `bgp graceful-shutdown`, izolacji GIR lub przełączeń.'
        },
        {
          term: 'Kontrolowane przywracanie usługi (GIR / łagodne odciążenie zamiast ślepych restartów)',
          detail: 'Przywracaj usługi deterministycznym przekierowaniem ruchu—np. przez NX-OS **GIR (`system mode maintenance`)** na wadliwym Spinie/BGW lub `bgp graceful-shutdown` na `DCI-CARRIER-A`—zamiast ślepego `reload` czy `clear bgp *`.'
        },
        {
          term: 'Struktura wykonawczego i bezobwiniającego RCA inżynierskiego',
          detail: 'Dojrzały RCA rozdziela **Wyzwalacz** (np. przerwanie światłowodu + brak `dci-tracking`), **Luki systemowe** (niemonitorowany TCAM, brak bramki po wdrożeniu), **Zweryfikowane dowody** (logi UTC), **Wpływ na biznes** oraz **Konkretne działania naprawcze** z właścicielami—nigdy nie obwiniając ludzi.'
        }
      ],
      architectureDetails: [
        {
          title: 'Cykl życia dowodzenia incydentem Sev-1 i bezpiecznego odzyskiwania w EuroForge',
          detail:
            'Schemat ASCII cyklu incydentu:\n```\n[Sev-1 Alert] -> [Bridge Freeze: 1 IC + 1 Tech Lead + 1 Scribe]\n       |\n       v (T+0 to T+2m: Read-Only 90s Evidence Lock across BGWs / Leaves / ND-CLUSTER-01)\n[Hypothesis Board] -> Isolate Blast Radius (Single Tenant vs Single Carrier vs Full Site)\n       |\n       v (Checkpoint + Controlled Restore: GIR Isolate / BGP Graceful Drain / Failover)\n[Verify Data-Plane + App Health] -> [Release Bridge] -> [Blameless Executive & Technical RCA]\n```'
        },
        {
          title: 'Wstępnie przygotowany pakiet diagnostyczny read-only',
          detail:
            'Utrzymuj na `ND-CLUSTER-01` (lub hoście bastionowym) skrypt pierwszej reakcji NX-API/Python read-only, który w < 90 sekund pobiera zsynchronizowany stan `T_incident` z `DC-ALPHA`, `DC-BETA`, `DR-GAMMA` i `ISN-RS-01/02`, zapisując niezmienne artefakty do RCA.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zezwalaj dwóm inżynierom na jednoczesne wdrażanie konkurencyjnych mitygacji (np. wdrożenie NDFC z `ND-CLUSTER-01` równolegle z ręcznym CLI lub aktywacją trybu GIR na `ALPHA-BGW-01`); równoległe zmiany psują konfigurację i wydłużają przestój Sev-1.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed każdym krokiem mitygacji Sev-1 (GIR `system mode maintenance`, `bgp graceful-shutdown`, failover zapory) utwórz jawny `checkpoint pre-sev1-mitigation` i wypowiedz na głos 60-sekundowe kryterium przerwania (np. „jeśli straty `TENANT-ERP` nie spadną w ciągu 60 s po odizolowaniu `ALPHA-BGW-02`, natychmiast wykonujemy `no system mode maintenance`”).'
        }
      ],
      cliTitles: [
        '90-sekundowa blokada zabezpieczenia dowodów Sev-1 przed mitygacją (Simulated evidence)',
        'Kontrolowane międzyośrodkowe przywracanie usługi przez GIR / łagodne odciążenie BGP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): 90-sekundowy pakiet read-only rejestruje `accounting log`, stan NVE/BGP, błędy interfejsów oraz `checkpoint pre-sev1-mitigation` na `ALPHA-BGW-02`, po czym `system mode maintenance` (GIR) łagodnie izoluje wadliwy BGW, pozwalając `ALPHA-BGW-01` przywrócić ruch `TENANT-ERP` bez utraty danych śledczych.',
      comparisonTable: {
        title: 'Chaotyczne gaszenie Sev-1 vs ustrukturyzowane dowodzenie incydentem',
        headers: ['Wymiar operacyjny', 'Chaotyczne gaszenie pożaru', 'Incident Command poziomu Principal'],
        rows: [
          ['Władza na mostku', 'Wielu inżynierów uruchamia sprzeczne zmiany CLI/NDFC', '1 IC (komunikacja/zamrożenie) + 1 Tech Lead (akcje) + 1 Scribe'],
          ['Postępowanie z dowodami', 'Natychmiastowe `clear bgp *` / `reload` niszczy ślady', '90s migawka read-only + `checkpoint` przed mitygacją'],
          ['Metoda mitygacji', 'Ślepe restarty lub gwałtowne `shutdown` portów', 'Celowana izolacja GIR, `bgp graceful-shutdown` lub sprawdzony failover'],
          ['Dyscyplina wycofania', 'Improwizowane ręczne cofanie w panice', 'Zadeklarowane 60s kryterium przerwania + deterministyczny `checkpoint`'],
          ['RCA po incydencie', 'Szukanie winnych lub ogólnik „chwilowy błąd BGP”', 'Oś czasu UTC oparta na faktach, luki systemowe i właściciele działań']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas Sev-1 w `DC-ALPHA` inżynier wykonał `reload` na `ALPHA-BGW-02`, co chwilowo przywróciło ruch—i dokładnie ta sama awaria wróciła po 72 godzinach bez żadnych logów przyczyny',
          causes: [
            'Restart skasował ulotny stan `show forwarding`, L2RIB i `show accounting log` w pamięci przed zebraniem pakietu dowodowego read-only.',
            'Bez wiedzy, czy przyczyną było wyczerpanie LPM, ruch MAC czy mikropętla operatora, nie można było wdrożyć trwałej poprawki.'
          ],
          resolution: [
            'Egzekwuj obowiązkowy 90-sekundowy skryptowy zrzut dowodów + `checkpoint` przed każdym GIR lub restartem urządzenia.',
            'Łącz GIR (`system mode maintenance`) do szybkiego przywrócenia usług z zachowanymi plikami `show tech-support` do analizy RCA offline.'
          ]
        },
        {
          symptom: 'Dwóch inżynierów jednocześnie uruchomiło NDFC `Deploy` z `ND-CLUSTER-01` i przełączyło `DCI-CARRIER-A` przez SSH, zamieniając częściową degradację w pełną izolację `DC-ALPHA`',
          causes: [
            'Brak dyscypliny zamrożenia zmian ze strony Incident Commandera pozwolił na nieskoordynowane akcje w płaszczyznach kontrolera i CLI.',
            'Równoległe działania ukryły skutek poszczególnych kroków i zerwały pozostałą zdrową ścieżkę `DCI-CARRIER-B`.'
          ],
          resolution: [
            'Wyznacz jednego IC blokującego wdrożenia `ND-CLUSTER-01` i ograniczającego SSH do komend zatwierdzonych przez Tech Leada.',
            'Wycofaj kolidującą edycję przez `checkpoint`, potwierdź stabilność pojedynczej ścieżki i wykonuj po jednym kroku sekwencyjnie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Principal Incident Lead nalega na 60–90-sekundową blokadę zbierania dowodów przed restartem lub czyszczeniem BGP podczas Sev-1?',
          a: 'B1-B2: Restart lub wyczyszczenie BGP niszczy żywy stan potrzebny do wykrycia prawdziwej przyczyny, niemal gwarantując powrót awarii. Szczegóły Senior: Przejściowe niezgodności sekwencji L2RIB, stany `Drop` w ASIC FIB, przyrosty błędów interfejsów i lokalne logi rozliczeń znikają po `reload` lub `clear bgp *`. Skryptowe 90-sekundowe zebranie danych read-only minimalnie wpływa na MTTR, a umożliwia trwałą naprawę po przywróceniu usługi. Uzupełnienie: Co zrobić natychmiast po zebraniu dowodów? Przekierować ruch czysto przez GIR lub `bgp graceful-shutdown`.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jak różnią się obowiązki Incident Commandera (IC) i Technical Leada na mostku dużej awarii wieloobiektowej?',
          a: 'B1-B2: IC zarządza komunikacją, rolami i dyscypliną, podczas gdy Tech Lead kieruje diagnostyką techniczną i naprawami. Szczegóły Senior: Oddzielenie IC od Tech Leada chroni starszego inżyniera diagnozującego `ALPHA-BGW-01` przed odrywaniem co 5 minut przez pytania biznesowe o ETA. IC pilnuje zamrożenia zmian (blokując nieautoryzowane wdrożenia NDFC czy równoległe edycje SSH), liczników czasu i komunikatów; Tech Lead prowadzi 17-warstwową tablicę hipotez i zatwierdza pojedyncze kroki. Uzupełnienie: Kto zapisuje dokładne znaczniki czasu poleceń? Dedykowany Scribe.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego NX-OS Graceful Insertion and Removal (GIR / `system mode maintenance`) jest lepsze od `shutdown` lub `reload` przy wycofywaniu wadliwego BGW?',
          a: 'B1-B2: GIR łagodnie przenosi BGP i ruch na zapasowy BGW przed odizolowaniem przełącznika, minimalizując straty pakietów. Szczegóły Senior: Gwałtowne wyłączenie portów czy `reload` `ALPHA-BGW-02` gubi pakiety w locie, zanim zdalne `BETA-BGW-01` i `DR-GAMMA` wykryją śmierć peera. GIR najpierw aktywuje łagodne wygaszenie/izolację BGP w `maintenance-mode`, płynnie przerzucając ruch na `ALPHA-BGW-01` i utrzymując `ALPHA-BGW-02` online do inspekcji offline. Uzupełnienie: Jaka komenda cofa GIR w 60 s w razie pogorszenia? `no system mode maintenance`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co odróżnia gotowy dla zarządu raport Principal Post-Incident RCA od słabego raportu „błąd ludzki / usterka sieci”?',
          a: 'B1-B2: Mocny RCA udowadnia oś czasu realnymi logami, wskazuje luki systemowe zamiast obwiniania ludzi i przypisuje mierzalne poprawki. Szczegóły Senior: Ustrukturyzuj RCA w pięć opartych na faktach sekcji: (1) Wpływ na biznes i promień rażenia (czas przestoju `TENANT-ERP`, niedotknięci tenanci), (2) Oś przyczynowa w UTC (`T0` zmiana/awaria -> wykrycie -> blokada 90s -> odzyskanie GIR), (3) Techniczna przyczyna źródłowa i luki systemowe (brak `dci-tracking`, brak testu `show forwarding`, dryf), (4) Dlaczego mitygacja zadziałała oraz (5) Terminowe zabezpieczenia inżynierskie (bramki CI, alerty 1s MDT, runbook) z właścicielami. Uzupełnienie: Jak zapobiec utknięciu zadań po RCA w backlogu? Powiązać je z bramkami zmian lub kwartalnymi przeglądami niezawodności.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Przeprowadzenie 90-sekundowej blokady dowodów, izolacji GIR i wykonawczego RCA',
        objectives: [
          'Wykonać bezpieczne zebranie dowodów read-only i utworzyć `checkpoint` przed uruchomieniem mitygacji',
          'Sporządzić zwięzły 5-częściowy raport wykonawczy i techniczny RCA z podziałem na wyzwalacz, lukę systemową, dowody i działania'
        ],
        steps: [
          'Wykonaj 90-sekundowe zbieranie danych (`show clock`, `show accounting log`, `show nve multisite`, `show bgp l2vpn evpn`, `show hardware capacity`, `checkpoint`) na laboratoryjnym BGW.',
          'Zaplanuj izolację GIR `system mode maintenance` na `ALPHA-BGW-02` z zapisanym 60-sekundowym kryterium przerwania (`no system mode maintenance`).',
          'Napisz 1-stronicowy wykonawczy RCA ze strukturą: Wyzwalacz, Wpływ, Oś czasu UTC, Przyczyna źródłowa vs Luki systemowe oraz 3 kontrole zapobiegawcze z właścicielami.'
        ]
      }
    }
  );
})();
