// Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 3 Localization (Subcats 6–8, 16 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, REST API paths, JSON field keys, IOS-XE syntax & acronyms in English.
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

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regSub(
    'cisco',
    'catc-assurance-forensics',
    {
      name: 'Assurance, телеметрія та глибока діагностика збоїв',
      summary:
        'Оцінки здоровʼя 1–10 і сліпі зони «зелених» звітів, канали SNMP/Syslog/NetFlow/MDT/pxGrid та діагностика «No Data», кореляція онбордингу з ISE/DHCP/DNS, роумінг iCAP, Path Trace/PoE і 14-денні тренди.'
    },
    {
      name: 'Assurance, telemetria i głęboka diagnostyka awarii',
      summary:
        'Oceny zdrowia 1–10 i ślepe punkty „zielonych” raportów, strumienie SNMP/Syslog/NetFlow/MDT/pxGrid oraz diagnostyka „No Data”, korelacja onboardingu z ISE/DHCP/DNS, roaming iCAP, Path Trace/PoE i trendy 14-dniowe.'
    }
  );

  regSub(
    'cisco',
    'catc-pnp-templates-compliance',
    {
      name: 'Plug and Play (PnP), інженерія шаблонів (Velocity/Jinja2) та стандартизація',
      summary:
        'Архітектура Option 43 і SUDI для C9200/C9300/C9500, життєвий цикл Claim Day-0/1/N та RMA, шаблони Jinja2/Velocity, композитні послідовності, `configure replace` і вибір між PnP, LAN Automation і Brownfield Discovery.'
    },
    {
      name: 'Plug and Play (PnP), inżynieria szablonów (Velocity/Jinja2) i standaryzacja',
      summary:
        'Architektura Option 43 i SUDI dla C9200/C9300/C9500, cykl Claim Day-0/1/N oraz RMA, szablony Jinja2/Velocity, szablony kompozytowe, `configure replace` i wybór między PnP, LAN Automation a Brownfield Discovery.'
    }
  );

  regSub(
    'cisco',
    'catc-topology-governance',
    {
      name: 'Фізична топологія, доказовий Compliance і безпечні вікна змін',
      summary:
        'Порівняння фізичної та логічної топології, аномалії CDP/LLDP/дублікатів/100M, прозора бальна оцінка Compliance без «чорних скриньок» і запобігання колізіям міжкомандних робіт на 50 майданчиках.'
    },
    {
      name: 'Topologia fizyczna, dowodowy Compliance i bezpieczne okna zmian',
      summary:
        'Widok fizyczny vs logiczny topologii, anomalie CDP/LLDP/duplikatów/100M, przejrzysta punktacja Compliance i zapobieganie kolizjom okien zmian między zespołami w 50 lokalizacjach.'
    }
  );

  // =========================================================================
  // 1. catc-assurance-scores-green-during-outage
  // =========================================================================
  regTopic(
    'cisco',
    'catc-assurance-scores-green-during-outage',
    {
      title: 'Оцінки здоровʼя Assurance (Network, Device, Client, App, Site) та чому «10/10 Green» не рятує під час збоїв',
      designBrief:
        'Інтерпретуйте вагову шкалу здоровʼя Assurance 1–10 за вимірами Device/Client/Application/Site і поясніть точні сценарії, де Assurance показує зелені 10/10 під час серйозної відмови застосунку.',
      overview:
        'Catalyst Center агрегує телеметрію у наочні **оцінки 1–10** (`Healthy 8–10`, `Fair/Degraded 4–7`, `Poor 1–3`) для мережі, пристроїв, клієнтів, сайтів і застосунків. Проте небезпечно вважати зелений бейдж `10/10` доказом роботи бізнес-сервісів! **Assurance вимірює лише те, що бачить у межах своєї керованої телеметрії** — зовнішні фаєрволи, DNS-сервери, чорні діри провайдера MPLS, асиметрична маршрутизація та невідстежувані сервери можуть роняти трафік, поки CPU та порти світчів світяться зеленим 10/10.',
      keyConcepts: [
        {
          term: 'Пʼять доменів оцінки (Device, Client, App, Site, Network)',
          detail: '**Device Health** оцінює CPU/памʼять/температуру/лінки. **Client Health** — дротовий/бездротовий онбординг (EAP/DHCP/DNS) та RSSI/SNR. **App Health** спирається на експортер AVC/NetFlow. **Site & Network** усереднюють підсумки.'
        },
        {
          term: 'Шість класичних сценаріїв «Assurance зелений під час збою»',
          detail: '(1) Зовнішній NGFW/WAF тихо дропнув HTTPS TCP/443; (2) Впав корпоративний DNS поза видимістю NetFlow світча; (3) Асиметричний маршрут обрізав SYN/ACK на фаєрволі; (4) Порт застосунку ERP впав на рівні ОС сервера; (5) Префікс BGP зник на PE провайдера; (6) Експортер заблокований і кеш ще тримає стару оцінку до сірого стану.'
        },
        {
          term: 'Межі Assurance та активні зонди (ThousandEyes / Sensors)',
          detail: 'Пасивні лічильники світча не перевіряють end-to-end HTTP/TCP транзакцію; поєднуйте Assurance із вбудованими агентами ThousandEyes на Catalyst 9000 або бездротовими сенсорами.'
        }
      ],
      architectureDetails: [
        'Сліпа зона зваженого усереднення: на майданчику з 50 світчів один критичний аплинк на OT-фаєрвол може втрачати пакети, а загальний Site Health усе ще покаже `98% / 9`, бо 49 світчів мають `10/10` — завжди дивіться P1/P2 Issues!',
        'Налаштування порогів KPI: заводські пороги в галасливих цехах інколи дають шум; підлаштуйте ваги в `Assurance Settings` замість ігнорування червоних екранів.',
        'Передумова та ризик: ніколи не закривайте P1-інцидент застосунку лише за зеленим Network Health — звіряйте Path Trace, логи сесій фаєрвола, DNS та сокети сервера.',
        'Детермінований відкат: кастомні пороги в Assurance Settings повертаються до заводських одним скиданням без змін конфігів пристроїв.'
      ],
      cliTitles: [
        'Зіставлення зеленого Device Health із реальними втратами пакетів (IOS-XE + Firewall)',
        'Запит деградованих інцидентів незалежно від середньої оцінки сайту (REST API)'
      ],
      expected:
        'Simulated evidence: порівняння оцінок `Assurance 9/10` на світчах із синтетичними зондами фаєрвола та DNS виявляє втрати пакетів за межами видимості Catalyst Center.',
      comparisonTable: {
        title: 'Чому Assurance звітує «Зелений 10/10» під час збою сервісу',
        headers: ['Рівень збою', 'Що бачить телеметрія світча', 'Чому застосунок не працює'],
        rows: [
          ['**Політика зовнішнього фаєрвола / асиметрія**', 'Чисті CPU/RAM і порти up/up', 'SYN іде через світч нормально; фаєрвол тихо дропає асиметричне повернення'],
          ['**Збій зовнішнього DNS / Auth / БД**', 'RF і Ethernet здорові (`-58 dBm`)', 'Клієнт отримав IP, але сервіс не резолвиться або бекенд лежить'],
          ['**Чорна діра BGP у провайдера WAN**', 'Оптичний сигнал SFP на маршрутизаторі в нормі', 'Провайдер губить префікс далі по мережі; NetFlow бачить лише вихідні SYN'],
          ['**Мікросплески tail-drop (`< 300ms`)**', '5-хвилинне середнє завантаження `< 20%`', 'Черги PLC/голосу переповнюються на мілісекундах нижче вікна усереднення']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівник заводу ескалує повну зупинку веб-SAP у `PL-S01-MFG`, поки NOC показує зелений `10/10` Site Health',
          causes: ['Світчі, порти, PoE й AP на 100% здорові, але політика IPS/SSL зовнішнього NGFW або витік BGP поза межею Catalyst 9300/9500 дропає SAP.'],
          resolution: ['Запустіть **Path Trace**, перевірте `show flow monitor` на зворотний трафік, DNS-резолюцію (`nslookup`) і сесії фаєрвола (`test security-policy-match`).']
        },
        {
          symptom: 'Оцінка Site Health різко падає до `4/10` щопонеділка о 08:00 без реальних втрат пакетів',
          causes: ['Компонент Client Health враховує спроби випадкових особистих телефонів (`randomized MAC`) із відхиленим онбордингом за жорсткими порогами.'],
          resolution: ['Відкрийте деталізацію причин Client Health (`AAA`, `DHCP`, `Association`), відокремте гостьовий шум від корпоративних SSID і підкрутіть ваги KPI.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst Center Assurance може показувати `10/10` зелений Infrastructure Health під час критичного простою бізнес-застосунку?',
          a: 'B1-B2: Assurance бачить світчі й Wi-Fi, а не зовнішні фаєрволи, провайдерів, DNS чи сервери. Детальніше рівня Senior: здоровʼя пристроїв і клієнтів вимірює CPU/порти, EAP/DHCP онбординг та SNR усередині домену Cisco. Блокування зовнішніх NGFW, асиметричні дропи, чорні діри ISP BGP, прострочені TLS-сертифікати бекенда та мікросплески буферів лишають світчі 10/10 зеленими, доки не підключити синтетичні зонди ThousandEyes.',
          difficulty: 'Principal'
        },
        {
          q: 'Як одна критична проблема аплинку здатна сховатися за оцінкою Site Health `9/10` (`97%`)?',
          a: 'Site Health усереднює десятки здорових світчів доступу поверх одного проблемного аплинку розподілу/фаєрвола — маскуючи локальний збій, якщо не переглядати активні P1/P2 Issues.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка операційна різниця між пасивною телеметрією AVC/NetFlow в Assurance та інтеграцією ThousandEyes на Catalyst 9000?',
          a: 'Пасивний NetFlow бачить лише обсяг потоків і TCP-скиди локально на світчі, тоді як агенти ThousandEyes запускають активні синтетичні тести HTTP/DNS/BGP до хмари та зовнішнього WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Assurance може не помітити періодичні заїкання VoIP на заводі при середньому завантаженні порту `20%`?',
          a: 'Субсекундні мікросплески переповнюють вихідні буфери ASIC за мілісекунди та згладжуються 5-хвилинним середнім опитуванням (`show platform hardware fed active qos queue stats` бачить істинні tail-drops).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розділення здоровʼя інфраструктури та наскрізної доступності сервісу',
        objectives: ['Оффлайн JSON-фікстури `issues` і `device-health`'],
        steps: [
          'Порівняйте усереднені відсотки `site-health` із конкретними інцидентами P1.',
          'Пройдіть покроково сценарій падіння ERP, де LAN Health = 10/10, а фаєрвол/DNS ламають сесію.',
          'Визначте, які CLI-перевірки (`show flow monitor`, `show platform hardware fed ... qos`) закривають сліпі зони.'
        ]
      }
    },
    {
      title: 'Oceny zdrowia Assurance (Network, Device, Client, App, Site) i dlaczego „10/10 Green” myli podczas awarii',
      designBrief:
        'Zinterpretuj skalę ocen Assurance 1–10 w wymiarach Device/Client/Application/Site oraz wyjaśnij scenariusze, w których Assurance raportuje 10/10 podczas poważnej awarii aplikacji.',
      overview:
        'Catalyst Center agreguje telemetrię do przejrzystych **ocen 1–10** (`Healthy 8–10`, `Fair/Degraded 4–7`, `Poor 1–3`) dla sieci, urządzeń, klientów, lokalizacji i aplikacji. Śmiertelną pułapką bywa traktowanie zielonego `10/10` jako dowodu działania SLA! **Assurance mierzy wyłącznie to, co widzi w zarządzanym zakresie telemetrii** — zewnętrzne zapory, serwery DNS, czarne dziury BGP u operatora czy niesymetryczny routing mogą wycinać ruch przy 10/10 na przełącznikach.',
      keyConcepts: [
        {
          term: 'Pięć domen oceny (Device, Client, App, Site, Network)',
          detail: '**Device Health** ocenia CPU/pamięć/temperaturę/porty. **Client Health** mierzy onboarding (EAP/DHCP/DNS) i RSSI/SNR. **App Health** korzysta z eksportera AVC/NetFlow. **Site & Network** uśredniają podzbiory.'
        },
        {
          term: 'Sześć klasycznych scenariuszy „Zielony Assurance przy awarii”',
          detail: '(1) Zewnętrzny NGFW/WAF po cichu zablokował HTTPS TCP/443; (2) Padł zewnętrzny DNS poza widocznością NetFlow; (3) Asymetria wycięła SYN/ACK na zaporze; (4) Aplikacja ERP/MES zawiesiła port OS serwera; (5) Operator WAN wyciął prefiks BGP; (6) Eksporter jest zablokowany i cache chwilowo trzyma starą ocenę.'
        },
        {
          term: 'Granice Assurance i sondy syntetyczne (ThousandEyes / Sensors)',
          detail: 'Pasywne metryki przełącznika nie weryfikują transakcji HTTP/TCP end-to-end; łącz Assurance z wbudowanymi agentami ThousandEyes na Catalyst 9000 lub sensorami Wi-Fi.'
        }
      ],
      architectureDetails: [
        'Ślepy punkt średniej ważonej: na zakładzie z 50 przełącznikami 1 kluczowy uplink do zapory OT może tracić pakiety, a Site Health i tak pokaże `98% / 9`, bo 49 przełączników ma `10/10` — zawsze sprawdzaj P1/P2 Issues!',
        'Strojenie progów KPI: domyślne progi w halach o wysokim zagęszczeniu bywają zbyt głośne; dopasuj wagi w `Assurance Settings` zamiast ignorować czerwone alarmy.',
        'Warunek wstępny i ryzyko: nigdy nie zamykaj biletu P1 wyłącznie na podstawie zielonego Network Health — skoreluj Path Trace, logi sesji firewalla, DNS i gniazda serwera.',
        'Deterministyczne wycofanie: dostosowania progów w Assurance Settings można w każdej chwili zresetować do ustawień fabrycznych bez zmian w konfiguracji sieci.'
      ],
      cliTitles: [
        'Korelacja zielonego Device Health z realną utratą pakietów (IOS-XE + Firewall)',
        'Odpytywanie zdegradowanych incydentów niezależnie od średniej lokalizacji (REST API)'
      ],
      expected:
        'Simulated evidence: zestawienie `Assurance 9/10` na przełącznikach z syntetycznymi sondami zapory/DNS jednoznacznie wskazuje dropy poza widocznością Catalyst Center.',
      comparisonTable: {
        title: 'Dlaczego Assurance pokazuje `10/10` podczas awarii biznesowej',
        headers: ['Warstwa awarii', 'Co widzi telemetria przełącznika', 'Dlaczego aplikacja nie działa'],
        rows: [
          ['**Polityka zewnętrznej zapory / asymetria**', 'Czyste CPU/RAM i porty up/up', 'SYN przechodzi przez port; zapora odrzuca asymetryczny ruch zwrotny'],
          ['**Awaria zewnętrznego DNS / Auth / DB**', 'Ethernet i RF zdrowe (`-58 dBm`)', 'Klient dostaje IP, lecz aplikacja nie rozwiązuje nazwy lub baza nie żyje'],
          ['**Czarna dziura BGP u dostawcy WAN**', 'Sygnał optyczny SFP w porządku', 'ISP wycina prefiks dalej po trasie; NetFlow widzi tylko wychodzące SYN'],
          ['**Mikroszpilki tail-drop (`< 300ms`)**', 'Średnie 5-minutowe użycie `< 20%`', 'Przepełnienia buforów głosu/PLC trwają milisekundy poniżej okna próbkowania']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kierownik zakładu zgłasza całkowity brak SAP/ERP w `PL-S01-MFG`, gdy NOC wskazuje zielone `10/10` w Site Health',
          causes: ['Przełączniki, PoE i AP działają w 100%, lecz polityka IPS/SSL zewnętrznego NGFW lub wyciek BGP poza granicą C9300/C9500 wycina ruch SAP.'],
          resolution: ['Uruchom **Path Trace**, sprawdź `show flow monitor` dla ruchu powrotnego, przetestuj DNS (`nslookup`) oraz logi sesji zapory (`test security-policy-match`).']
        },
        {
          symptom: 'Site Health spada nagle do `4/10` w każdy poniedziałek o 08:00 mimo braku strat pakietów',
          causes: ['Client Health zlicza przypadkowe telefony prywatne (`randomized MAC`) z nieudanym onboardingiem według zbyt czułych progów.'],
          resolution: ['Sprawdź powody błędów Client Health (`AAA`, `DHCP`, `Association`), oddziel szum Gości od korporacyjnych SSID i dostrój wagi KPI.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst Center Assurance może raportować `10/10` Infrastructure Health podczas krytycznej awarii aplikacji biznesowej?',
          a: 'B1-B2: Assurance obserwuje przełączniki i Wi-Fi, a nie zewnętrzne zapory, operatorów, DNS czy serwery. Szczegóły Senior: zdrowie urządzeń i klientów mierzy CPU/porty, EAP/DHCP i SNR w domenie Cisco. Blokady NGFW, asymetria routingu, czarne dziury BGP, wygasłe certyfikaty serwerów i mikro-dropy buforów zostawiają przełączniki na 10/10, dopóki nie użyjesz sond ThousandEyes.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób 1 krytyczny problem z uplinkiem potrafi ukryć się za wynikiem Site Health `9/10` (`97%`)?',
          a: 'Site Health uśrednia dziesiątki sprawnych przełączników dostępowych wobec jednego wadliwego uplinku dystrybucji lub firewalla — maskując awarię bez bezpośredniego przeglądu P1/P2 Issues.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica operacyjna między pasywną telemetrią AVC/NetFlow w Assurance a integracją ThousandEyes na Catalyst 9000?',
          a: 'Pasywny NetFlow mierzy wolumen i resety lokalnie na porcie, natomiast wbudowani agenci ThousandEyes wykonują aktywne syntetyczne testy HTTP/DNS/BGP poza granicą kontrolera.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Assurance może przeoczyć rwanie głosu VoIP na zakładzie przy średnim użyciu portu `20%`?',
          a: 'Subsekundowe mikro-zatory zrzucają pakiety z buforów ASIC w skali milisekund, uśrednianej czysto w 5-minutowym oknie (`show platform hardware fed active qos queue stats` ujawnia realne tail-dropy).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Oddzielenie zdrowia infrastruktury od osiągalności aplikacji end-to-end',
        objectives: ['Fikstury JSON offline `issues` oraz `device-health`'],
        steps: [
          'Porównaj zagregowane procenty `site-health` z pojedynczymi incydentami P1.',
          'Prześledź syntetyczną awarię ERP, gdzie LAN Health = 10/10, a firewall/DNS przerywa połączenie.',
          'Wskaż komendy weryfikacji (`show flow monitor`, `show platform hardware fed ... qos`), które zamykają luki obserwacji.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. catc-telemetry-pipelines-missing-data-triage
  // =========================================================================
  regTopic(
    'cisco',
    'catc-telemetry-pipelines-missing-data-triage',
    {
      title: 'Архітектура телеметрії (SNMP/Syslog/NetFlow/gRPC MDT/IPDT) та діагностика «No Data»',
      designBrief:
        'Простежте всі 5 каналів телеметрії у Catalyst Center (SNMP traps, Syslog, IPFIX NetFlow, gRPC MDT та ISE pxGrid) і системно локалізуйте причини сірих віджетів «No Data».',
      overview:
        'Графіки Assurance стають сірими (`No Data`) навіть при статусі світча **Reachable + Managed**, коли губляться вихідні потоки телеметрії. На відміну від опитування Inventory (де контролер іде до світча), Assurance тримається на **ініційованих світчем підключеннях (outbound pushes)** до Enterprise VIP Catalyst Center — тому ACL, зворотна маршрутизація, `ip device tracking` (IPDT), розсинхрон NTP та VRF-невідповідності ламають Assurance непомітно!',
      keyConcepts: [
        {
          term: 'Пʼять вихідних потоків телеметрії від світча до контролера',
          detail: '(1) **SNMP Traps** (`UDP/162`) для аварій портів/стану; (2) **Syslog** (`UDP/514` чи TCP) для подій онбордингу; (3) **NetFlow/AVC** (`UDP/6007` чи `9995`) для метрик застосунків/TCP; (4) **gRPC Dial-Out MDT** (`TCP/25103`) для швидких лічильників KPI; (5) **ISE pxGrid** (`TCP/8910`) для контексту користувача 802.1X.'
        },
        {
          term: 'Пастки джерельного інтерфейсу (source-interface) і VRF на світчі',
          detail: 'Якщо Loopback0 або керування сидить у `Mgmt-vrf`, а експортери NetFlow/Syslog не мають `source Loopback0` чи `vrf Mgmt-vrf`, телеметрія виходить з іншою IP-адресою або не в ту таблицю маршрутизації — і колектор відкидає її!'
        },
        {
          term: 'Залежність IP Device Tracking (IPDT / SISF) для дротових клієнтів',
          detail: 'Без увімкненого `device-tracking` (`IPDT`) дротові клієнти не мають IP-адрес у Client 360 навіть за справної роботи SNMP і Syslog!'
        }
      ],
      architectureDetails: [
        'Увага на памʼять ASIC при NetFlow: увімкнення важкого Full NetFlow на кожному порту доступу здатне вичерпати таблиці потоків на молодших платформах; застосовуйте рекомендовані профілі телеметрії для відповідних моделей світчів.',
        'Передумова та ризик: агресивне ввімкнення `device-tracking` без правильних політик (ліміт записів на порт, довіра на аплинках) раніше провокувало конфлікти IP із зондами Windows Duplicate-IP, доки не налаштовані сучасні дефолти SISF.',
        'Детермінований відкат: вимикайте проблемні NetFlow-профілі сайту в `Design > Network Settings > Telemetry` з пере-провіжинінгом або знімайте конкретні `flow monitor` з інтерфейсів.'
      ],
      cliTitles: [
        'Діагностика зниклої телеметрії Assurance на Catalyst 9300/9800 (IOS-XE)',
        'Перевірка дозволів фаєрвола колектора (керування в два боки + зворотна телеметрія)'
      ],
      expected:
        'Simulated evidence: `show telemetry internal connection` та аудит ACL фаєрвола локалізують дроп потоків gRPC/TLS/Syslog/SNMP trap у бік Enterprise VIP `10.255.10.50` при статусі `Managed` без метрик.',
      comparisonTable: {
        title: 'Потік телеметрії -> Симптом втрати -> Точна CLI-перевірка',
        headers: ['Зламаний потік телеметрії', 'Симптом в Assurance', 'Перевірка CLI на комутаторі'],
        rows: [
          ['**gRPC MDT (`TCP`)**', 'Провали `No Data` на графіках CPU та інтерфейсів', '`show telemetry internal connection` (шукати `Active` проти `Connecting`)'],
          ['**Syslog / SNMP Traps**', 'Порожній таймлайн флапів портів та помилок клієнтів', '`show logging` + звірка `logging source-interface Loopback0`'],
          ['**NetFlow / AVC**', 'Панель Application Health порожня / 0 потоків', '`show flow exporter ... statistics` + перевірка лічильника відправлених пакетів'],
          ['**ISE pxGrid (`TCP/8910`)**', 'Client 360 показує лише MAC/IP без логіна AD і SGT', 'Перевірити схвалення pxGrid на ISE і сертифікати в Trustpool'],
          ['**Розсинхрон NTP (`>5s`)**', 'Телеметрія доходить, але таймлайни клієнтів з дірками', '`show ntp associations` на світчах і кластері']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий польський завод має світчі в статусі `Managed`, але Client 360 і KPI-графіки пристроїв показують `No Data` уже 48 годин',
          causes: ['Фаєрвол ЦОД відкрив `SSH/SNMP/NETCONF` від контролера до заводу (`DC -> Plant`), але заблокував **вхідну телеметрію** від світчів до VIP (`Plant -> DC VIP UDP/514, 162, 6007, TCP/25103`).'],
          resolution: ['Відкрийте вхідні порти телеметрії з `10.240.0.0/16` на Enterprise VIP `10.255.10.50`, підтвердьте перехід `show telemetry internal connection` у `Active` і дочекайтеся графіків за 10 хв.']
        },
        {
          symptom: 'Дротові ноутбуки видно по MAC-адресах, але в `Client 360` відсутні їхні IP-адреси',
          causes: ['На портах чи транках доступу відсутня політика `device-tracking` (`IPDT/SISF`), тому світч не привʼязує і не експортує IP клієнтів.'],
          resolution: ['Застосуйте стандартну `device-tracking attach-policy` через провіжинінг сайту (позначивши аплинки як trusted).']
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор може бути `Reachable` і `Managed` в інвентарі, поки Catalyst Center Assurance показує сірі порожні графіки `No Data`?',
          a: 'B1-B2: Discovery іде ВІД контролера ДО світча, а телеметрія — ВІД світча НАЗАД до контролера, тому фаєрвол чи хибний source-interface блокують зворотний потік. Детальніше рівня Senior: інвентар тягне контролер (`VIP -> Switch`), тоді як Assurance приймає ініційовані світчами потоки Syslog, SNMP traps, NetFlow і gRPC MDT на Enterprise VIP. Закриті правила, невідповідний `logging source-interface`, інший VRF чи дрейф NTP `>5s` непомітно ріжуть метрики.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `logging source-interface Loopback0` (збіг із managed IP) критичний для кореляції Syslog у Catalyst Center?',
          a: 'Assurance зіставляє вхідні syslog-пакети за IP-адресою джерела з `managementIpAddress` в інвентарі; якщо логи йдуть із транзитного `/31`, контролер не привʼяже подію до UUID світча.',
          difficulty: 'Senior'
        },
        {
          q: 'Що саме зникне в Client 360, якщо розірветься інтеграція `ISE pxGrid`, але Syslog і MDT працюватимуть далі?',
          a: 'Catalyst Center втратить автентифіковані імена користувачів (`sAMAccountName`), групи AD, статус posture та теги SGT — відображатимуться лише сирі MAC/IP без контексту ідентичності.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка функція IOS-XE на комутаторах обовʼязкова для коректного відображення IP-адрес дротових клієнтів у Assurance?',
          a: 'IOS-XE **IP Device Tracking (IPDT / SISF)** (`device-tracking`), яка збирає звʼязки IP-до-MAC на портах доступу з довірою (`trusted`) на аплинках для захисту таблиць.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика «No Data» за статистикою експортерів і зʼєднань MDT',
        objectives: ['Довідник команд IOS-XE CLI', 'Матриця портів фаєрвола Enterprise VIP'],
        steps: [
          'Проаналізуйте маркери стану `show telemetry internal connection` і `show flow exporter statistics`.',
          'Звірте симетричність правил фаєрвола (`Controller->Switch` проти `Switch->Controller VIP`).',
          'Перевірте вимогу довіри аплинків у `device-tracking`, що запобігає вичерпанню таблиці привʼязок.'
        ]
      }
    },
    {
      title: 'Architektura telemetrii (SNMP/Syslog/NetFlow/gRPC MDT/IPDT) oraz diagnostyka „No Data”',
      designBrief:
        'Prześledź wszystkie 5 kanałów telemetrii w Catalyst Center (SNMP traps, Syslog, IPFIX NetFlow, gRPC MDT i ISE pxGrid) oraz usystematyzuj diagnozę pustych wykresów „No Data”.',
      overview:
        'Wykresy Assurance szarzeją (`No Data`) mimo statusu **Reachable + Managed**, gdy gubione są strumienie wypychane przez urządzenia. W przeciwieństwie do odpytywania Inventory (kontroler -> przełącznik), Assurance opiera się na **połączeniach inicjowanych z przełącznika (outbound push)** do Enterprise VIP — stąd ACL, routing powrotny, brak `ip device tracking` (IPDT), rozjazd NTP lub zły VRF po cichu paraliżują Assurance!',
      keyConcepts: [
        {
          term: 'Pięć strumieni telemetrii wychodzącej od przełącznika do kontrolera',
          detail: '(1) **SNMP Traps** (`UDP/162`) dla awarii portów/stanu; (2) **Syslog** (`UDP/514` lub TCP) dla zdarzeń onboardingu; (3) **NetFlow/AVC** (`UDP/6007` lub `9995`) dla metryk aplikacji/TCP; (4) **gRPC Dial-Out MDT** (`TCP/25103`) dla szybkich liczników KPI; (5) **ISE pxGrid** (`TCP/8910`) dla kontekstu tożsamości 802.1X.'
        },
        {
          term: 'Pułapki `source-interface` i przypisania VRF na przełączniku',
          detail: 'Jeśli zarządzanie siedzi w `Mgmt-vrf`, a eksporterom NetFlow/Syslog brakuje `source Loopback0` lub `vrf Mgmt-vrf`, telemetria wychodzi z innego IP lub do złego VRF i zostaje odrzucona na kolektorze!'
        },
        {
          term: 'Zależność IP Device Tracking (IPDT / SISF) dla klientów przewodowych',
          detail: 'Bez włączonego `device-tracking` (`IPDT`) końcówki kablowe nie pokazują swoich adresów IP w Client 360 mimo sprawnego SNMP i Sysloga!'
        }
      ],
      architectureDetails: [
        'Wpływ NetFlow na pamięć ASIC: uruchamianie pełnego Full NetFlow na każdym porcie dostępowym może wyczerpać pamięć przepływów na słabszych modelach; dobieraj profile telemetrii pod platformę sprzętową.',
        'Warunek wstępny i ryzyko: agresywne włączanie `device-tracking` bez polityki (limit powiązań na port, zaufane trunki) powodowało dawniej konflikty IP z wykrywaniem duplikatów w Windows przed wprowadzeniem domyślnych zabezpieczeń SISF.',
        'Deterministyczne wycofanie: wyłącz problematyczne profile NetFlow lokalizacji w `Design > Network Settings > Telemetry` i wykonaj re-provisioning albo usuń wadliwe `flow monitor` z portów.'
      ],
      cliTitles: [
        'Diagnoza brakującej telemetrii Assurance na Catalyst 9300/9800 (IOS-XE)',
        'Weryfikacja reguł zapory kolektora (ruch sterujący + powrotna telemetria)'
      ],
      expected:
        'Simulated evidence: `show telemetry internal connection` i audyt ACL zapory izolują wycinane sesje gRPC/TLS/Syslog/SNMP trap do Enterprise VIP `10.255.10.50` mimo statusu `Managed`.',
      comparisonTable: {
        title: 'Strumień telemetrii -> Symptom braku -> Dokładna weryfikacja CLI',
        headers: ['Uszkodzony strumień', 'Objaw w Assurance', 'Sprawdzenie CLI na przełączniku'],
        rows: [
          ['**gRPC MDT (`TCP`)**', 'Luki `No Data` na wykresach CPU i ruchu interfejsów', '`show telemetry internal connection` (szukaj `Active` vs `Connecting`)'],
          ['**Syslog / SNMP Traps**', 'Brak osi czasu zmian stanu portów i błędów klientów', '`show logging` + sprawdzenie `logging source-interface Loopback0`'],
          ['**NetFlow / AVC**', 'Pusty panel Application Health / 0 przepływów', '`show flow exporter ... statistics` + niezerowe wysłane pakiety'],
          ['**ISE pxGrid (`TCP/8910`)**', 'Client 360 ma tylko MAC/IP bez użytkownika AD i SGT', 'Sprawdź zatwierdzenie pxGrid w ISE i certyfikaty w Trustpool'],
          ['**Dryf zegara NTP (`>5s`)**', 'Telemetria dociera, lecz osie czasu klientów mają dziury', '`show ntp associations` na przełączniku i w klastrze']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy zakład w Polsce ma przełączniki w stanie `Managed`, ale Client 360 i wykresy KPI wyświetlają `No Data` od 48 godzin',
          causes: ['Zapora DC wpuściła `SSH/SNMP/NETCONF` od kontrolera do fabryki (`DC -> Plant`), ale zablokowała **przychodzącą telemetrię** od przełączników do VIP (`Plant -> DC VIP UDP/514, 162, 6007, TCP/25103`).'],
          resolution: ['Zezwól na ruch z `10.240.0.0/16` do Enterprise VIP `10.255.10.50` na portach telemetrii, potwierdź stan `Active` w `show telemetry internal connection` i poczekaj 10 min na wykresy.']
        },
        {
          symptom: 'Przewodowe laptopy są widoczne po MAC, ale w `Client 360` brakuje im adresów IP',
          causes: ['Brak polityki `device-tracking` (`IPDT/SISF`) na portach lub trunkach dostępowych uniemożliwia naukę i eksport powiązań IP.'],
          resolution: ['Wdróż standardową politykę `device-tracking attach-policy` przez provisioning lokalizacji (oznaczając uplinki jako zaufane).']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik ma w inwentarzu status `Reachable` i `Managed`, podczas gdy Assurance pokazuje puste wykresy `No Data`?',
          a: 'B1-B2: Discovery łączy się OD kontrolera DO przełącznika, a telemetria OD przełącznika Z POWROTEM do kontrolera, więc zapora lub zły interfejs źródłowy wycina ruch powrotny. Szczegóły Senior: kolekcja jest inicjowana z `VIP -> Switch`, natomiast Assurance odbiera strumienie Syslog, SNMP traps, NetFlow i gRPC MDT wysyłane przez sprzęt na Enterprise VIP; brak reguły zwrotnej, zły `logging source-interface`, VRF albo rozjazd NTP >5s wycinają dane po cichu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `logging source-interface Loopback0` (zgodny z adresem zarządzania) jest niezbędny dla korelacji Sysloga w Catalyst Center?',
          a: 'Assurance dopasowuje przychodzące pakiety Syslog po źródłowym IP do `managementIpAddress` w bazie; wysłanie z tranzytowego `/31` uniemożliwia powiązanie zdarzenia z UUID przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dokładnie znika z widoku Client 360, gdy rozłączy się `ISE pxGrid`, mimo działającego Sysloga i MDT?',
          a: 'Catalyst Center traci uwierzytelnioną nazwę użytkownika (`sAMAccountName`), grupy AD, status posture i tagi TrustSec SGT — zostają surowe adresy MAC/IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka funkcja IOS-XE na przełącznikach jest wymagana, aby raportować adresy IP klientów przewodowych do Assurance?',
          a: 'IOS-XE **IP Device Tracking (IPDT / SISF)** (`device-tracking`), która utrzymuje tablicę powiązań IP-MAC na portach dostępowych z zaufaniem (`trusted`) na uplinkach.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Diagnoza „No Data” z użyciem liczników eksporterów i sesji MDT',
        objectives: ['Zestaw komend IOS-XE CLI', 'Macierz portów zapory dla Enterprise VIP'],
        steps: [
          'Przeanalizuj wskaźniki stanu w `show telemetry internal connection` oraz `show flow exporter statistics`.',
          'Zweryfikuj reguły zapory w obu kierunkach (`Controller->Switch` vs `Switch->Controller VIP`).',
          'Potwierdź wymóg zaufania uplinków w `device-tracking`, chroniący przed wyczerpaniem tablicy.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. catc-assurance-onboarding-ise-dhcp-dns-correlation
  // =========================================================================
  regTopic(
    'cisco',
    'catc-assurance-onboarding-ise-dhcp-dns-correlation',
    {
      title: 'Кореляція збоїв підключення клієнтів у Catalyst Center, ISE, DHCP, DNS і Wi-Fi',
      designBrief:
        'Системно діагностуйте відмови онбордингу клієнтів за 4 послідовними фазами (**L1/Wi-Fi Assoc -> L2 802.1X ISE EAP -> L3 DHCP DORA -> DNS Resolution**) у Client 360.',
      overview:
        'На тікет «Wi-Fi чи порт не пускає в цеху №2» молодший інженер звинувачує «мережу загалом». Catalyst Center **Client 360** розкладає кожну сесію на 4 чіткі часові етапи: **(1) Association / Link Up**, **(2) Authentication (ISE 802.1X / MAB через pxGrid)**, **(3) IP-адресація (DHCP DORA і NAK)** та **(4) Reachability / DNS Latency**. Зіставлення подій контролера з IOS-XE та ISE за 2 хвилини відрізняє відмову сертифіката від вичерпаного пулу DHCP!',
      keyConcepts: [
        {
          term: 'Чотирифазна локалізація помилок онбордингу',
          detail: '**Фаза 1 (Association/Auth)** вказує на RF, PMK чи EAP/ISE (`Access-Reject` / протухлий серт / таймаут). **Фаза 2 (Auth OK -> DHCP Timeout / NAK)** доводить, що ISE дав добро (`Vlan=110`), але бракує `ip helper-address`, порту `dhcp snooping trust` на транку чи вільних IP у скоупі! **Фаза 3 (IP OK -> DNS Timeout / NXDOMAIN)** вказує на DNS/AD.'
        },
        {
          term: 'Як звʼязок Catalyst Center + ISE прискорює тріаж',
          detail: 'При активному pxGrid Client 360 прямо на таймлайні виводить точну причину з Cisco ISE (`EAP-TLS client cert expired`, `Unknown CA`, `MAB not found`), рятуючи від марних перезавантажень точок доступу.'
        },
        {
          term: 'Телеметрія клієнта проти живого стану порту',
          detail: 'Assurance оновлює події з лагом ~15–60s; перед правкою профілю порту підтвердіть реальний стан через `show authentication sessions int ... details` і `show ip dhcp snooping binding`.'
        }
      ],
      architectureDetails: [
        'Класична пастка DHCP після ISE: коли ISE повертає динамічний VLAN (`Tunnel-Private-Group-ID = 140`), але `vlan 140` **не створено на світчі доступу** АБО на SVI забули `ip helper-address`, ISE світиться зеленим `Access-Accept`, а Client 360 вічно тримає клієнта у **`DHCP Timeout`**!',
        'Обмеження DNS-кореляції: якщо клієнти досягають IP-адрес, але застосунки падають через Split-DNS `NXDOMAIN`, графік DNS Response Latency у Client 360 покаже сплеск кодів помилок саме в цьому вікні.',
        'Передумова та ризик: не перевантажуйте весь C9800 WLC і не чистьте глобальні привʼязки DHCP, якщо Assurance локалізує проблему VLAN/helper на одному поверсі.',
        'Детермінований відкат: негайно відмініть тимчасові правки релею (`no ip helper-address ...`) чи політики IBNS, якщо після зміни відсоток невдач у Client 360 зріс.'
      ],
      cliTitles: [
        'Крос-рівнева перевірка CLI, коли Assurance показує DHCP Timeout після успішного ISE',
        'Логіка ізоляції фази підключення клієнта (стандарт тріажу Assurance)'
      ],
      expected:
        'Simulated evidence: кореляція живих логів ISE (`Access-Accept` ок) зі статистикою `show ip dhcp snooping statistics` чітко відділяє вичерпання пулу DHCP від відмови ISE чи таймауту DNS.',
      comparisonTable: {
        title: 'Сигнатура збою Client 360 -> Істинна причина',
        headers: ['Сигнал таймлайну Client 360', 'Хибне припущення', 'Справжня інженерна причина'],
        rows: [
          ['Association OK -> `AAA Timeout`', 'Користувач ввів невірний пароль', 'Заблоковано RADIUS `UDP/1812` до ISE PSN або розійшовся shared secret NAD'],
          ['AAA OK -> `DHCP Discover No Offer`', 'Впав глобальний DHCP-сервер', 'Призначений `VLAN 140` не існує на світчі або DHCP Snooping ріже недовірений транк!'],
          ['AAA OK -> Цикл `DHCP NAK`', 'Зламана ОС ноутбука', 'Роумінг між підмережами або сторонній DHCP / кривий relay'],
          ['DHCP OK (`10.101.10.55`) -> `DNS Timeout`', 'Зламалася Wi-Fi точка доступу', 'DNS недосяжний з VRF клієнта або UDP/53 заблоковано на фаєрволі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі ноутбуки в `DE-S07-RND` проходять Cisco ISE `Access-Accept` (Dynamic VLAN `120`), але Client 360 червоніє з `DHCP Timeout`',
          causes: ['Провіжинінг виставив політику IBNS 2.0 з `VLAN 120`, але `vlan 120` забули створити на світчах доступу (або не прописали в `allowed vlan` аплинку чи `ip helper-address` на SVI).'],
          resolution: ['Створіть `vlan 120` на стеках доступу, пропустіть на транках, перевірте `ip helper-address` на Dist SVI й переконайтесь у переході Client 360 у `10/10`.']
        },
        {
          symptom: 'Промислові сканери штрих-кодів рвуть звʼязок кожні 60 хв із `AAA Rejection` після аудиту безпеки Wi-Fi',
          causes: ['Аудит увімкнув `EAP-TLS` або відключив старий протокол без розгортання клієнтського PKI-сертифіката на OT-термінали Zebra/Honeywell.'],
          resolution: ['Звірте причину в Client 360 із кодом логів ISE MnT, перевірте інсталяцію сертифікатів на сканери й утримуйте ізольовану політику OT.']
        }
      ],
      interviewQA: [
        {
          q: 'Client 360 показує, що клієнт успішно пройшов 802.1X в ISE, але застряг на `DHCP Timeout`. Назвіть ваші топ-4 перевірки.',
          a: 'B1-B2: Перевірити наявність VLAN на світчі, дозвіл на транку, довіру DHCP Snooping на аплинку та вільні адреси в пулі DHCP. Детальніше рівня Senior: (1) чи існує повернутий ISE динамічний VLAN на світчі доступу (`show vlan id`), (2) чи дозволено його на транках вгору (`show int trunk`), (3) чи має SVI на розподілі `ip helper-address` і вільні лізи в пулі, і (4) чи стоїть `ip dhcp snooping trust` на аплинках!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Assurance потребує інтеграції ISE pxGrid для повної видимості причин збоїв підключення клієнтів?',
          a: 'Без pxGrid контролер бачить лише сирі таймаути EAP/RADIUS із syslog світча/WLC. Із pxGrid Assurance підтягує точні причини Live Auth від ISE, групи і SGT у Client 360.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Assurance розрізняє відмову RF/Association від збою DHCP під час первинного підключення по Wi-Fi?',
          a: 'Assurance послідовно відстежує 802.11 Association, 4-way handshake / EAPoL і кадри DHCP DORA; збій до DHCP Discover ізолює RF/AAA, а зависання після `DHCP Discover` доводить успіх L2 та 802.1X.',
          difficulty: 'Senior'
        },
        {
          q: 'Що викликає сплеск подій `DHCP NAK` у Client 360 саме тоді, коли працівники переходять між поверхами будівлі?',
          a: 'Невідповідність підмереж на межі L3 VLAN під час роумінгу (клієнт просить продовжити старий IP у новому VLAN) або несинхронний мапінг VLAN при Fast Transition / FlexConnect.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кореляція імітованих збоїв онбордингу (ISE проти DHCP проти DNS)',
        objectives: ['Оффлайн-сценарії таймлайнів Client 360 у `#/academy/tshoot` (інциденти #12–#13)'],
        steps: [
          'Простежте мітки часу в ланцюжку `Association -> AAA -> DHCP -> DNS`.',
          'Виконайте 4 CLI-перевірки, що відділяють `Access-Accept + відсутній VLAN` від `RADIUS timeout`.',
          'Підтвердіть точкове виправлення без перезавантаження здорових точок доступу.'
        ]
      }
    },
    {
      title: 'Korelacja onboardingu klientów w Catalyst Center, ISE, DHCP, DNS i sieci bezprzewodowej',
      designBrief:
        'Diagnozuj usterki podłączania klientów systematycznie przez 4 kolejne fazy (**L1/Wi-Fi Assoc -> L2 802.1X ISE EAP -> L3 DHCP DORA -> DNS Resolution**) w Client 360.',
      overview:
        'Przy zgłoszeniu „Wi-Fi lub port na Hali 2 nie działa” młodszy inżynier wini całą sieć. Widok **Client 360** w Catalyst Center rozbija każdą sesję na 4 deterministyczne etapy: **(1) Association / Link Up**, **(2) Authentication (ISE 802.1X / MAB przez pxGrid)**, **(3) Adresacja IP (DHCP DORA/NAK)** oraz **(4) Reachability / DNS Latency**. Korelacja z logami IOS-XE i ISE pozwala w 2 minuty odróżnić odrzucenie certyfikatu od wyczerpanej puli DHCP!',
      keyConcepts: [
        {
          term: 'Czteroetapowa lokalizacja błędów onboardingu',
          detail: '**Faza 1 (Association/Auth)** wskazuje na RF, PMK lub EAP/ISE (`Access-Reject` / wygasły certyfikat / timeout). **Faza 2 (Auth OK -> DHCP Timeout / NAK)** dowodzi akceptacji ISE (`Vlan=110`), ale wskazuje na brak `ip helper-address`, niezaufany trunk w DHCP Snooping lub pełną pulę! **Faza 3 (IP OK -> DNS Timeout / NXDOMAIN)** izoluje awarię DNS/AD.'
        },
        {
          term: 'Jak korelacja Catalyst Center i ISE oszczędza czas triażu',
          detail: 'Dzięki pxGrid Client 360 wyświetla bezpośrednio na osi czasu dokładny powód z Cisco ISE (`EAP-TLS client cert expired`, `Unknown CA`, `MAB not found`), oszczędzając zbędnych restartów AP!'
        },
        {
          term: 'Telemetria klienta vs aktualny stan portu',
          detail: 'Assurance odświeża zdarzenia z opóźnieniem ~15–60s; przed zmianą profilu portu potwierdź stan na żywo poleceniami `show authentication sessions int ... details` i `show ip dhcp snooping binding`.'
        }
      ],
      architectureDetails: [
        'Klasyczna pułapka DHCP po ISE: gdy ISE zwraca dynamiczny VLAN (`Tunnel-Private-Group-ID = 140`), ale `vlan 140` **nie istnieje na przełączniku dostępowym** LUB SVI nie ma `ip helper-address`, ISE świeci zielonym `Access-Accept`, a Client 360 więzi klienta w **`DHCP Timeout`**!',
        'Granica korelacji DNS: jeśli klienci osiągają adresy IP poprawnie, lecz aplikacje nie działają przez Split-DNS `NXDOMAIN`, wykres DNS Response Latency w Client 360 pokaże skok błędów dokładnie w tym oknie.',
        'Warunek wstępny i ryzyko: nigdy nie restartuj całego kontrolera C9800 WLC ani nie czyść globalnych tablic DHCP, gdy Assurance wskazuje lokalny brak VLAN/helpera na jednym piętrze.',
        'Deterministyczne wycofanie: natychmiast cofnij testowe zmiany `ip helper-address` lub polityki IBNS, jeśli wskaźnik błędów w Client 360 wzrośnie po zmianie.'
      ],
      cliTitles: [
        'Wielowarstwowa weryfikacja CLI, gdy Assurance zgłasza DHCP Timeout po sukcesie ISE',
        'Logika izolacji fazy podłączenia klienta (standard triażu Assurance)'
      ],
      expected:
        'Simulated evidence: korelacja logów ISE (`Access-Accept` OK) ze statystykami `show ip dhcp snooping statistics` rozgranicza wyczerpanie puli DHCP od odrzucenia ISE i timeoutu DNS.',
      comparisonTable: {
        title: 'Sygnatura błędu Client 360 -> Rzeczywista przyczyna',
        headers: ['Sygnał na osi czasu Client 360', 'Błędne założenie', 'Prawdziwa przyczyna inżynierska'],
        rows: [
          ['Association OK -> `AAA Timeout`', 'Użytkownik wpisał złe hasło', 'Ruch RADIUS `UDP/1812` do ISE PSN zablokowany lub niezgodny shared secret NAD'],
          ['AAA OK -> `DHCP Discover No Offer`', 'Padł globalny serwer DHCP', 'Przypisany `VLAN 140` nie istnieje na switchu albo DHCP Snooping blokuje niezaufany trunk!'],
          ['AAA OK -> Pętla `DHCP NAK`', 'Uszkodzony system klienta', 'Obcy serwer DHCP lub niezgodność relay po roamingu między podsieciami'],
          ['DHCP OK (`10.101.10.55`) -> `DNS Timeout`', 'Uszkodzony punkt dostępowy Wi-Fi', 'Serwer DNS nieosiągalny z VRF klienta lub blokada UDP/53 na zaporze']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie laptopy w `DE-S07-RND` przechodzą Cisco ISE `Access-Accept` (Dynamic VLAN `120`), lecz Client 360 świeci na czerwono `DHCP Timeout`',
          causes: ['Provisioning wdrożył politykę IBNS 2.0 z `VLAN 120`, ale `vlan 120` nie został utworzony na przełącznikach dostępowych (lub pominięto go w `allowed vlan` / `ip helper-address` na SVI).'],
          resolution: ['Utwórz `vlan 120` na stosach dostępowych, dopuść na uplinkach, sprawdź `ip helper-address` na Dist SVI i potwierdź powrót Client 360 do `10/10`.']
        },
        {
          symptom: 'Przemysłowe skanery kodów zrywają połączenie co 60 min z `AAA Rejection` po audycie bezpieczeństwa Wi-Fi',
          causes: ['Audyt wymusił `EAP-TLS` lub wyłączył starszą metodę bez wcześniejszego wdrożenia certyfikatów PKI na terminale Zebra/Honeywell OT.'],
          resolution: ['Skoreluj powód z Client 360 z kodem w ISE MnT, napraw profil certyfikatu skanerów i utrzymaj wydzieloną politykę OT.']
        }
      ],
      interviewQA: [
        {
          q: 'Client 360 pokazuje, że klient przeszedł 802.1X czysto, lecz utknął na `DHCP Timeout`. Podaj 4 główne kroki sprawdzenia.',
          a: 'B1-B2: Sprawdź czy dynamiczny VLAN istnieje na switchu, czy przechodzi przez trunk, czy DHCP Snooping ufa uplinkowi oraz czy pula DHCP ma wolne adresy. Szczegóły Senior: (1) weryfikacja `show vlan id` na przełączniku dostępowym, (2) obecność VLAN w `show int trunk` w górę, (3) osiągalny `ip helper-address` na SVI dystrybucji oraz wolne dzierżawy, (4) `ip dhcp snooping trust` na porcie uplink, by DHCP Offer nie było wycinane!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Assurance wymaga integracji ISE pxGrid dla pełnej diagnostyki problemów z podłączaniem klientów?',
          a: 'Bez pxGrid Catalyst Center widzi jedynie ogólne timeouty EAP/RADIUS z sysloga przełączników/WLC. Z pxGrid pobiera dokładne kody odrzuceń Live Auth z ISE, grupy i tagi SGT wprost do Client 360.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak Assurance rozróżnia problem radiowy RF/Association od błędu DHCP przy pierwszym połączeniu Wi-Fi?',
          a: 'Assurance śledzi kolejno asocjację 802.11, 4-way handshake / EAPoL i ramki DHCP DORA; przerwanie przed DHCP Discover wskazuje RF/AAA, natomiast zatrzymanie po `DHCP Discover` dowodzi przejścia L2 i 802.1X.',
          difficulty: 'Senior'
        },
        {
          q: 'Co powoduje falę zdarzeń `DHCP NAK` w Client 360 dokładnie wtedy, gdy pracownicy przemieszczają się między piętrami?',
          a: 'Niezgodność podsieci na granicy VLAN L3 podczas roamingu (klient próbuje odnowić poprzednie IP w nowym VLAN) albo niespójne mapowanie VLAN w Fast Transition / FlexConnect.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Korelacja symulowanych błędów onboardingu (ISE vs DHCP vs DNS)',
        objectives: ['Scenariusze osi czasu Client 360 offline w `#/academy/tshoot` (incydenty #12–#13)'],
        steps: [
          'Prześledź znaczniki czasu w sekwencji `Association -> AAA -> DHCP -> DNS`.',
          'Wykonaj 4 komendy CLI rozdzielające `Access-Accept + brakujący VLAN` od `RADIUS timeout`.',
          'Zweryfikuj naprawę punktową bez restartowania sprawnych punktów dostępowych.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. catc-assurance-wireless-roaming-icap-sensors
  // =========================================================================
  regTopic(
    'cisco',
    'catc-assurance-wireless-roaming-icap-sensors',
    {
      title: 'Глибокий Wireless Assurance: аналітика роумінгу, перешкоди RF, Intelligent Capture (iCAP) і сенсори',
      designBrief:
        'Локалізуйте «липких» клієнтів, обриви роумінгу 802.11r/v/k, міжканальні завади RF та не-Wi-Fi імпульси віддалено через Event Timelines, Intelligent Capture (iCAP) і активні сенсори Wi-Fi.',
      overview:
        'Детальне налаштування тегів C9800 належить профільному модулю Wi-Fi, а тут ми розбираємо саме **інструменти віддаленої криміналістики Catalyst Center Assurance** на парку до 2 000 AP! Ключові засоби: **Event Timelines** клієнта (переходи між AP та затримки в мілісекундах), **Intelligent Capture (iCAP)** (віддалене захоплення 802.11 кадрів прямо з підтримуваних AP без поїздки на завод із Wireshark-адаптером!) та **активні сенсори Wi-Fi Assurance**.',
      keyConcepts: [
        {
          term: 'Intelligent Capture (iCAP): захоплення аномалій проти планового',
          detail: 'Підтримувані моделі AP (`C9120`/`C9130`/`CW9166` тощо згідно матриці) автоматично перехоплюють повітрові кадри при збої роумінгу/онбордингу (`Anomaly Capture`) або пишуть потік на вимогу прямо у `.pcap`!'
        },
        {
          term: 'Таймлайн роумінгу клієнта та телеметрія «липких» клієнтів (sticky clients)',
          detail: 'Assurance будує криві RSSI (обрив на `-78 dBm`), SNR (`<15 dB`), завантаження каналу, CCI та час перемикання між AP (швидкий `802.11r` FT проти повільної повної ре-автентифікації EAP), коли на складі рве звʼязок робот AGV.'
        },
        {
          term: 'Активні бездротові сенсори проти пасивної телеметрії AP',
          detail: 'Виділені Cisco Sensors 24x7 імітують логін реального корпоративного клієнта (`802.1X`, `DHCP`, `DNS`, `HTTPS`), ловлячи деградацію на складах *ще до приходу ранкової зміни*.'
        }
      ],
      architectureDetails: [
        'Апаратна залежність iCAP: повний Data Packet Capture та Spectrum Capture в iCAP доступні лише на сумісних серіях AP (`C9100`/`CW` згідно з Cisco Intelligent Capture Guide); старі Wave 1 AP вимагають класичного трасування на WLC.',
        'Навантаження iCAP на радіо та CAPWAP: тримайте Data Packet Capture вузько обмеженим до `1–5` цільових MAC і на короткий час, щоб не садити пропускну здатність AP.',
        'Передумова та ризик: ніколи не екстраполюйте чисті тести сенсора у відкритому офісі на склад із високими металевими стелажами (`WHS`), де навантажувачі ховаються в радіотінях на 5/6 GHz.',
        'Детермінований відкат: обовʼязково вимикайте активні підписки `Scheduled Capture` відразу після експорту `.pcap` (`Stop`), повертаючи буфери AP у штатний режим.'
      ],
      cliTitles: [
        'Зіставлення аномалії роумінгу Catalyst Center із телеметрією C9800 / AP (IOS-XE)',
        'Процес віддаленого тріажу клієнта через Wireless Assurance'
      ],
      expected:
        'Simulated evidence: таймлайн Client 360 + `show wireless client ... mobility history` + обмежений `iCAP` `.pcap` виявляють збої роумінгу `802.11r` і падіння RSSI `-78 dBm` без виїзду в цех.',
      comparisonTable: {
        title: 'Віддалені інструменти Wireless Assurance проти виїзду інженера',
        headers: ['Функція Assurance', 'Що збирає', 'Ключова вимога до платформи'],
        rows: [
          ['**Client 360 Roaming Timeline**', 'Криві RSSI/SNR, переходи AP, коди deauth', 'C9800 WLC + потік телеметрії Assurance'],
          ['**iCAP (Anomaly / Data Capture)**', 'Повітряний `.pcap` кадрів 802.11 mgmt/EAP/data віддалено', 'Сумісні AP (`C91xx`/`CW91xx`) + увімкнений iCAP'],
          ['**RF та CleanAir Spectrum Analytics**', 'Перешкоди не-Wi-Fi (радар/BT/мікрохвилі) та CCI', 'Радіомодулі CleanAir із передачею спектра'],
          ['**Active Wireless Sensors**', 'Цілодобові синтетичні SLA-проби клієнтського підключення', 'Виділений сенсор AP/апаратура на поверсі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Логістичні роботи AGV гублять TCP-сесію ERP між прольотами №3 і №4, хоча загальний індикатор RF зелений',
          causes: ['«Липкий» клієнт тримає слабкий `-82 dBm` сигнал від AP прольоту №3 АБО збій `802.11r` FT/OKC змушує проходити повний `EAP-TLS` (`>1.2s` розрив) при кожному роумінгу.'],
          resolution: ['Відкрийте Roam Timeline + увімкніть iCAP Onboarding capture, перевірте кадр ре-асоціації/EAP, підніміть мінімальні швидкості даних / пороги RRM та звірте роботу FT із вендором NIC AGV.']
        },
        {
          symptom: 'Спроба ввімкнути iCAP Data Capture на старих складських точках доступу закінчується відмовою',
          causes: ['Стара модель AP не підтримує повний Data Capture iCAP на рівні заліза або версія WLC/AP нижча за вимоги гайду Intelligent Capture.'],
          resolution: ['Перевірте сумісність конкретної моделі AP у Cisco Intelligent Capture Deployment Guide; за потреби перемикайтесь на `radioactive-trace` (`debug wireless mac`) на Catalyst 9800 WLC.']
        }
      ],
      interviewQA: [
        {
          q: 'Як Intelligent Capture (iCAP) у Catalyst Center вирішує періодичні обриви Wi-Fi на віддалених заводах без поїздки з адаптером перехоплення?',
          a: 'B1-B2: Сумісні точки доступу самі записують радіокадри та надсилають їх у Catalyst Center під час збою або на вимогу. Детальніше рівня Senior: на підтримуваних C9100/CW91xx iCAP передає кадри 802.11 management, EAPoL/4-way handshake і data прямо в `.pcap` — віддалено розкриваючи точні причини deauth, повільних роумів чи ретрансмісій.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому активні Wireless Sensors знаходять ранкові збої на заводі раніше за пасивну клієнтську телеметрію?',
          a: 'Уночі між змінами пасивних клієнтів немає, тоді як активні сенсори безперервно тестують 802.1X, DHCP, DNS і застосунки, попереджаючи NOC ще до запуску ранкової зміни о 06:00.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відрізняє RF-перешкоди від збою роумінгу 802.11r/AAA на графіку Event Timeline у Client 360?',
          a: 'RF-проблема показує падіння RSSI (`<-75 dBm`), низький SNR, високу утилізацію каналу чи не-Wi-Fi сплески перед обривом; збій AAA/роумінгу має чистий сигнал `-55 dBm` з миттєвим таймаутом ре-асоціації чи помилкою EAP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому повний Data Packet Capture у iCAP потрібно суворо обмежувати по MAC-адресі й тривалості?',
          a: 'Потік повних даних по CAPWAP створює додаткове навантаження на CPU точки доступу та канал звʼязку; збирайте дані лише для конкретного проблемного клієнта на час відтворення.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розбір таймлайну роумінгу Client 360 та порівняння iCAP проти `ra-trace` на WLC',
        objectives: ['Оффлайн-фікстура сценарію роумінгу Client 360 (`TSHOOT_SIM_SCENARIOS`)'],
        steps: [
          'Порівняйте синтетичні графіки RSSI при роумінгу з мітками таймаутів EAP.',
          'Перевірте апаратні межі підтримки моделей AP у Cisco Intelligent Capture Deployment Guide.',
          'Зафіксуйте процедуру чистої зупинки планових захоплень трафіку.'
        ]
      }
    },
    {
      title: 'Głęboki Wireless Assurance: analityka roamingu, zakłócenia RF, Intelligent Capture (iCAP) i sensory',
      designBrief:
        'Izoluj „lepkich” klientów, zrywania roamingu 802.11r/v/k, interferencje współkanałowe RF i impulsy spoza Wi-Fi zdalnie przez Event Timelines, Intelligent Capture (iCAP) oraz aktywne sensory Wi-Fi.',
      overview:
        'Szczegółowa konfiguracja tagów C9800 należy do osobnego modułu Wi-Fi, natomiast tutaj skupiamy się na **zdalnej diagnostyce Catalyst Center Assurance** we flocie 2 000 AP! Kluczowe narzędzia to **Event Timelines** klienta (przejścia między AP w milisekundach), **Intelligent Capture (iCAP)** (zdalne zrzuty ramek 802.11 wprost z AP bez wizyty w fabryce z kartą monitorującą!) oraz **aktywne sensory Wi-Fi Assurance**.',
      keyConcepts: [
        {
          term: 'Intelligent Capture (iCAP): przechwytywanie anomalii vs planowe',
          detail: 'Obsługiwane modele AP (`C9120`/`C9130`/`CW9166` wg macierzy) automatycznie zapisują ramki radiowe przy awariach onboardingu/roamingu (`Anomaly Capture`) lub strumieniują na żądanie wprost do plików `.pcap`!'
        },
        {
          term: 'Oś czasu roamingu klienta i telemetria „sticky clients”',
          detail: 'Assurance rysuje krzywe RSSI (spadek poniżej `-78 dBm`), SNR (`<15 dB`), zajętość kanału, CCI oraz czas przełączenia między AP (`802.11r` FT vs pełny powolny EAP), gdy robot AGV traci pakiety.'
        },
        {
          term: 'Aktywne sensory bezprzewodowe vs pasywna telemetria AP',
          detail: 'Dedykowane sensory Cisco 24x7 symulują realne logowanie klientów (`802.1X`, `DHCP`, `DNS`, `HTTPS`) — wychwytując degradację w magazynach *zanim przyjdzie poranna zmiana*.'
        }
      ],
      architectureDetails: [
        'Zależność sprzętowa iCAP: pełny Data Packet Capture i Spectrum Capture wymagają kompatybilnych rodzin AP (`C9100`/`CW` wg Cisco Intelligent Capture Guide); starsze Wave 1 AP potrzebują klasycznego śledzenia na WLC.',
        'Obciążenie radia i CAPWAP przez iCAP: ograniczaj Data Packet Capture ściśle do `1–5` docelowych adresów MAC i krótkiego okna, aby nie degradować przepustowości produkcji.',
        'Warunek wstępny i ryzyko: nigdy nie uogólniaj czystych testów sensora w otwartym biurze na magazyn wysokiego składowania (`WHS`), gdzie stalowe regały ekranują pasma 5/6 GHz.',
        'Deterministyczne wycofanie: zawsze zatrzymuj `Scheduled Capture` natychmiast po eksporcie `.pcap` (`Stop`), zwalniając bufory odciążania AP.'
      ],
      cliTitles: [
        'Korelacja anomalii roamingu z Catalyst Center w telemetrii C9800 / AP (IOS-XE)',
        'Zdalny proces triażu klienta w Wireless Assurance'
      ],
      expected:
        'Simulated evidence: oś czasu Client 360 + `show wireless client ... mobility history` + zawężony `iCAP` `.pcap` wykazują zrywania `802.11r` i spadki RSSI `-78 dBm` bez wizyty na hali.',
      comparisonTable: {
        title: 'Zdalne narzędzia Wireless Assurance vs wizyta w terenie',
        headers: ['Funkcja Assurance', 'Co przechwytuje', 'Wymóg platformowy'],
        rows: [
          ['**Client 360 Roaming Timeline**', 'Krzywe RSSI/SNR, skoki między AP, kody deauth', 'C9800 WLC + strumień telemetrii Assurance'],
          ['**iCAP (Anomaly / Data Capture)**', 'Zdalny `.pcap` ramek 802.11 mgmt/EAP/data z powietrza', 'Obsługiwane AP (`C91xx`/`CW91xx`) + aktywny iCAP'],
          ['**RF i CleanAir Spectrum Analytics**', 'Zakłócenia spoza Wi-Fi (radar/BT/mikrofale) i CCI', 'Radia CleanAir nadające dane spektrum'],
          ['**Active Wireless Sensors**', 'Całodobowe syntetyczne testy SLA onboardingu', 'Dedykowany sensor AP/sprzęt przypisany do piętra']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Roboty logistyczne AGV zrywają sesje TCP ERP między nawą 3 a 4, podczas gdy ogólny stan RF jest zielony',
          causes: ['„Lepki” klient trzyma słaby sygnał `-82 dBm` z AP w nawie 3 LUB awaria `802.11r` FT/OKC wymusza pełne `EAP-TLS` (`>1.2s` przerwy) przy każdym przejściu.'],
          resolution: ['Otwórz Roam Timeline + włącz iCAP Onboarding capture, sprawdź lukę ramek reasocjacji/EAP, dostosuj minimalne prędkości nadawania / RRM oraz zweryfikuj obsługę FT z dostawcą karty AGV.']
        },
        {
          symptom: 'Próba włączenia iCAP Data Capture na starszej flocie AP w magazynie kończy się błędem',
          causes: ['Starszy model AP nie obsługuje sprzętowo pełnego Data Capture iCAP lub wersja WLC/AP nie spełnia minimum z przewodnika Intelligent Capture.'],
          resolution: ['Sprawdź zgodność modelu w Cisco Intelligent Capture Deployment Guide; awaryjnie użyj `radioactive-trace` (`debug wireless mac`) na Catalyst 9800 WLC.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak Intelligent Capture (iCAP) w Catalyst Center rozwiązuje przerywane problemy Wi-Fi w odległych fabrykach bez wysyłania inżyniera z donglem?',
          a: 'B1-B2: Obsługiwane punkty dostępowe zdalnie nagrywają ramki z powietrza wprost do Catalyst Center przy błędzie lub na żądanie. Szczegóły Senior: zgodne modele C9100/CW91xx przesyłają ramki zarządzania 802.11, EAPoL/4-way handshake i danych do plików `.pcap`, zdalnie ujawniając dokładne kody deauth, powolny roaming czy retransmisje.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego aktywne Wireless Sensors wykrywają poranne awarie w zakładzie wcześniej niż pasywna telemetria klientów?',
          a: 'W nocy między zmianami liczba pasywnych klientów spada do zera; aktywne sensory nieprzerwanie symulują 802.1X, DHCP, DNS i ruch aplikacji, alarmując NOC przed startem zmiany o 06:00.',
          difficulty: 'Senior'
        },
        {
          q: 'Co odróżnia zakłócenia RF od awarii roamingu 802.11r/AAA na osi Event Timeline w Client 360?',
          a: 'Problemy RF wykazują spadek RSSI (`<-75 dBm`), niski SNR, wysokie zajęcie kanału lub skok interferencji przed zerwaniem; usterka AAA/roamingu pokazuje dobry sygnał `-55 dBm` i natychmiastowy timeout reasocjacji lub błąd EAP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego pełny iCAP Data Packet Capture musi być ściśle ograniczony do docelowego MAC i krótkiego czasu?',
          a: 'Strumieniowanie pełnych danych przez CAPWAP obciąża CPU punktu dostępowego oraz łącze powrotne; zawężaj nagrywanie do odtwarzanego adresu MAC klienta.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Interpretacja osi roamingu Client 360 oraz porównanie iCAP z `ra-trace` WLC',
        objectives: ['Fikstura scenariusza roamingu Client 360 offline (`TSHOOT_SIM_SCENARIOS`)'],
        steps: [
          'Zbadaj syntetyczne krzywe RSSI przy przejściu AP względem znaczników timeoutu EAP.',
          'Sprawdź ograniczenia sprzętowe modeli AP w Cisco Intelligent Capture Deployment Guide.',
          'Zweryfikuj czystą procedurę zatrzymania zaplanowanego przechwytywania.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. catc-assurance-pathtrace-device360-power-env
  // =========================================================================
  regTopic(
    'cisco',
    'catc-assurance-pathtrace-device360-power-env',
    {
      title: 'Операційна криміналістика: Path Trace, Device 360, Command Runner і аналітика PoE/середовища',
      designBrief:
        'Поєднуйте Path Trace (з перевіркою ACL/NAT/ECMP), апаратну діагностику Device 360, дашборди запасу PoE та Command Runner без хибної інтерпретації багатошляхового ECMP.',
      overview:
        'Перед тим як логінитися по SSH на пʼять світчів підряд, Catalyst Center дає три швидкі поверхні тріажу: **Path Trace** (покрокова візуалізація L2/L3 інтерфейсів, ACL, NAT і QoS між двома IP), **Device 360** (графіки CPU/памʼяті/температури/вентиляторів/PSU/PoE поруч з історією конфігу) та **аналітику PoE** (попереджає про перевантаження перед підключенням камер чи AP). Знання меж Path Trace на ECMP та зовнішніх фаєрволах рятує від хибних висновків.',
      keyConcepts: [
        {
          term: 'Робота Path Trace та обмеження ECMP / не-Cisco вузлів',
          detail: 'Path Trace опитує таблиці маршрутизації/ARP/MAC уздовж **керованих Catalyst Center світчів і маршрутизаторів**, показуючи збіги ACL і статистику QoS. На ECMP чи сторонніх фаєрволах (`PAN-OS`/`FortiGate`) він розгалужує кілька шляхів або зупиняється на невідомому вузлі.'
        },
        {
          term: 'Апаратна й температурна криміналістика в Device 360',
          detail: 'Відображає багатотижневі витоки CPU/памʼяті, збої одного БЖ, температуру входу шасі (критично в неохолоджуваних шафах у цехах!), оберти вентиляторів і CRC-лічильники без ручного парсингу CLI.'
        },
        {
          term: 'Видимість бюджету та навантаження PoE',
          detail: 'Аналітика PoE у Catalyst Center показує доступні вати на стек (`802.3af/at/bt` UPOE+), споживання на порт і шафи біля межі перевантаження по всіх 2 000 світчах.'
        }
      ],
      architectureDetails: [
        'Навантаження Path Trace: запуск із прапорцями **ACL Trace / Interface Stats** робить активні запити до control plane проміжних вузлів — не ганяйте його в щільному циклі кожні 10s через ядра SVL.',
        'Правило резервування N+1 для PoE: коли Device 360 показує навантаження `950 W` на двох БЖ по `1100 W` у режимі Redundant (`1+1`), втрата ОДНОГО БЖ при стрибку напруги на заводі не вимкне камери лише за підтвердженого N+1 запасу!',
        'Передумова та ризик: Path Trace моделює маршрут на основі поточних таблиць RIB/FIB/MAC і НЕ перевіряє стан сесій чи асиметричне проходження крізь зовнішні фаєрволи (`NGFW`/`ADC`).',
        'Детермінований відкат: інструменти діагностики (Path Trace, Device 360, `show` у Command Runner) є виключно read-only та не змінюють конфігурації.'
      ],
      cliTitles: [
        'Підтвердження знахідок Device 360 по PoE, температурі та CPU в CLI (IOS-XE)',
        'Параметри перевірки Path Trace (концепт REST API / UI)'
      ],
      expected:
        'Simulated evidence: перевірки Device 360 (`show power inline`, `show environment all`) та Path Trace (`L2/L3 + ACL`) точно локалізують вузькі місця, фіксуючи межі на зовнішніх фаєрволах.',
      comparisonTable: {
        title: 'Матриця інструментів швидкого тріажу в Catalyst Center',
        headers: ['Інструмент', 'Сильні сторони', 'Критична сліпа зона / обмеження'],
        rows: [
          ['**Path Trace**', 'Швидко показує шлях L2/L3, падіння швидкості/MTU та блоки ACL Cisco', 'Не бачить усередину чужих фаєрволів; на ECMP показує всі кандидати без хешування пакета'],
          ['**Device 360**', 'Історія витоків CPU/памʼяті, PoE, температури й вентиляторів у цеху', '5-хвилинне усереднення пропускає мілісекундні мікросплески буферів'],
          ['**Command Runner**', 'Безпечний масовий read-only збір `show` через API/UI', 'Блокує `conf t`; залежить від вільних VTY і коректних облікових даних SSH']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Світч Catalyst 9300 у цеховій шафі перестає живити 4 нові Wi-Fi 6E AP, хоча іконка БЖ в Device 360 зелена',
          causes: ['Обидва БЖ живі, але ліміт виділення PoE на шасі (`show power inline`) вичерпаний АБО точкам потрібен UPOE/802.3at через LLDP-MED, якого немає.'],
          resolution: ['Перевірте `show power inline`, додайте/перерозподіліть потужність у стеку StackPower і перевірте глобально увімкнений `lldp run`.']
        },
        {
          symptom: 'Path Trace обривається на порожньому вузлі «External Cloud / Unknown Node» між ядром C9606R і підмережею серверів ЦОД',
          causes: ['Трафік проходить через inline-фаєрвол Palo Alto / FortiGate поза інвентарем Catalyst Center, де контролер не бачить наступного хопа.'],
          resolution: ['Зафіксуйте через Path Trace чисте доправлення до вхідного інтерфейсу фаєрвола і продовжте діагностику в логах сесій/політик NGFW.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Path Trace у Catalyst Center зупиняється на «Unknown Device», коли трафік іде через корпоративний фаєрвол?',
          a: 'B1-B2: Path Trace будує карту лише по пристроях Cisco, якими сам керує. Детальніше рівня Senior: Path Trace опитує таблиці маршрутизації, ARP, CAM та ACL виключно на керованих Catalyst Center пристроях; на межі некерованого Palo Alto/FortiGate чи маршрутизатора провайдера трасування зупиняється на вихідному інтерфейсі.',
          difficulty: 'Senior'
        },
        {
          q: 'Як аналітика PoE у Catalyst Center запобігає аваріям на заводі перед підключенням 15 нових камер PoE?',
          a: 'Дашборд PoE показує реальне споживання проти виділеного бюджету та резерву N+1 на випадок відмови одного БЖ — одразу виявляючи шафи, які б перевантажились при втраті одного живлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому моніторинг температури в Device 360 особливо критичний на виробництві порівняно з офісами?',
          a: 'Цехові шафи IDF стоять біля печей, рамп і запилених фільтрів; тренди температури та обертів кулерів завчасно попереджають про перегрів до аварійного відключення ASIC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому два послідовні запуски Path Trace між тими самими вузлами можуть показати різні проміжні комутатори розподілу?',
          a: 'Через балансування ECMP або LACP Port-Channel по паралельних лінках; без точного 5-tuple хешу конкретного пакета Path Trace підсвічує активних кандидатів L3/L2.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка запасу PoE N+1 і меж Path Trace через фаєрвол',
        objectives: ['Калькулятор PoE N+1 у `#/academy/cisco` та приклад `show power inline`'],
        steps: [
          'Протестуйте бюджет пари БЖ 1100W (`Redundant`) на калькуляторі PoE у `#/academy/cisco`.',
          'Пройдіть схему Path Trace до некерованого NGFW та визначте наступну точку перевірки.',
          'Огляньте типові ознаки деградації температури та вентиляторів у `show environment all`.'
        ]
      }
    },
    {
      title: 'Diagnostyka operacyjna: Path Trace, Device 360, Command Runner i analityka PoE/środowiskowa',
      designBrief:
        'Łącz Path Trace (z analizą ACL/NAT/ECMP), diagnostykę sprzętową Device 360, budżety PoE i Command Runner bez błędnej interpretacji wielościeżkowego ECMP.',
      overview:
        'Zanim zalogujesz się po SSH na pięć kolejnych przełączników, Catalyst Center oferuje trzy szybkie narzędzia triażu: **Path Trace** (wizualizacja L2/L3 hop-by-hop, ACL, NAT i QoS między dwoma IP), **Device 360** (wykresy CPU/pamięci/temperatury/wentylatorów/PSU/PoE z historią zmian) oraz **PoE Analytics** (ostrzega przed przepełnieniem przed montażem kamer czy AP). Świadomość ograniczeń Path Trace na ECMP i obcych zaporach chroni przed błędną diagnozą.',
      keyConcepts: [
        {
          term: 'Działanie Path Trace oraz limity ECMP i obcych węzłów',
          detail: 'Path Trace odpytuje tablice routingu/ARP/MAC na **zarządzanych przełącznikach i routerach Catalyst Center**, wskazując trafienia ACL i statystyki QoS. Przy ECMP lub zaporach firm trzecich (`PAN-OS`/`FortiGate`) rozwidla ścieżki lub zatrzymuje się na nieznanym skoku.'
        },
        {
          term: 'Diagnostyka sprzętowa i środowiskowa Device 360',
          detail: 'Rysuje wielotygodniowe wycieki CPU/pamięci, utratę redundancji PSU, temperatury wlotowe (kluczowe w nieklimatyzowanych szafach fabrycznych!), obroty wentylatorów i liczniki CRC bez ręcznego zbierania CLI.'
        },
        {
          term: 'Widoczność budżetu i poboru PoE',
          detail: 'Analityka PoE śledzi dostępną moc na stos (`802.3af/at/bt` UPOE+), pobór na port i szafy zbliżające się do przeciążenia we flocie 2 000 przełączników.'
        }
      ],
      architectureDetails: [
        'Obciążenie Path Trace: włączenie opcji **ACL Trace / Interface Stats** odpytuje na żywo warstwę sterowania węzłów pośrednich — unikaj gęstych automatycznych pętli co 10s przez rdzenie SVL.',
        'Zasada rezerwy PoE N+1: gdy Device 360 pokazuje obciążenie `950 W` na dwóch zasilaczach `1100 W` w trybie Redundant (`1+1`), awaria JEDNEGO PSU podczas mignięcia prądu nie odetnie kamer tylko przy zachowanym zapasie N+1!',
        'Warunek wstępny i ryzyko: Path Trace wylicza ścieżkę na bazie bieżących tablic RIB/FIB/MAC — nie weryfikuje stanowych sesji ani asymetrycznego powrotu w zaporach firm trzecich (`NGFW`/`ADC`).',
        'Deterministyczne wycofanie: narzędzia diagnostyczne (Path Trace, Device 360, `show` w Command Runner) są wyłącznie do odczytu i nie modyfikują konfiguracji.'
      ],
      cliTitles: [
        'Potwierdzenie odczytów PoE, temperatury i CPU z Device 360 w CLI (IOS-XE)',
        'Parametry zapytania Path Trace (standard REST API / UI)'
      ],
      expected:
        'Simulated evidence: kontrole Device 360 (`show power inline`, `show environment all`) i Path Trace (`L2/L3 + ACL`) wskazują dokładne wąskie gardło, zachowując jawne granice wobec zapór obcych.',
      comparisonTable: {
        title: 'Macierz narzędzi szybkiego triażu w Catalyst Center',
        headers: ['Narzędzie', 'Mocne strony', 'Krytyczna luka / ograniczenie'],
        rows: [
          ['**Path Trace**', 'Szybko pokazuje trasę L2/L3, spadki prędkości/MTU i blokady ACL Cisco', 'Nie widzi wnętrza obcych zapor; na ECMP pokazuje wszystkie ścieżki bez hasha pakietu'],
          ['**Device 360**', 'Historia wycieków CPU/RAM, poboru PoE, temperatur i wentylatorów w szafach IDF', 'Uśrednianie 5-min pomija milisekundowe mikro-zatory buforów'],
          ['**Command Runner**', 'Bezpieczne masowe zbieranie `show` read-only przez API/UI', 'Blokuje `conf t`; wymaga wolnych linii VTY i sprawnych poświadczeń SSH']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik Catalyst 9300 w szafie halowej przestaje zasilać 4 nowe AP Wi-Fi 6E mimo zielonej ikony PSU w Device 360',
          causes: ['Zasilacze są sprawne, ale przekroczono alokację mocy PoE na przełącznik (`show power inline`) LUB AP wymagają UPOE/802.3at przez LLDP-MED.'],
          resolution: ['Sprawdź `show power inline`, rozbuduj moc / balansuj StackPower i potwierdź globalne `lldp run`.']
        },
        {
          symptom: 'Path Trace zatrzymuje się na „External Cloud / Unknown Node” między rdzeniem C9606R a podsiecią serwerów DC',
          causes: ['Ruch przechodzi przez zaporę Palo Alto / FortiGate niezarządzaną w Catalyst Center, więc kontroler nie widzi dalszego sąsiedztwa.'],
          resolution: ['Użyj Path Trace do udowodnienia czystego dojścia do wejścia firewalla i przejdź do analizy sesji oraz polityk na NGFW.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Path Trace w Catalyst Center zatrzymuje się na „Unknown Device” przy przejściu przez zaporę korporacyjną?',
          a: 'B1-B2: Path Trace mapuje wyłącznie zarządzane przez siebie urządzenia Cisco. Szczegóły Senior: narzędzie buduje graf na podstawie tablic routingu, ARP, CAM i ACL pobieranych z urządzeń w inwentarzu; gdy ruch trafia na zewnętrzny Palo Alto/FortiGate lub router PE operatora, ślad kończy się na interfejsie wyjściowym.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób PoE Analytics zapobiega awariom w fabryce przed montażem 15 nowych kamer PoE?',
          a: 'Dashboard PoE zestawia faktyczny pobór z budżetem i rezerwą N+1 na wypadek utraty zasilacza — wyłapując szafy, które przekroczyłyby moc jednego PSU po awarii zasilania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego telemetria środowiskowa Device 360 jest szczególnie ważna w fabrykach względem klimatyzowanych biur?',
          a: 'Szafy halowe IDF stoją blisko pieców, doków załadunkowych i zapylonych filtrów; trendy temperatur oraz obrotów wentylatorów ostrzegają przed przegrzaniem przed awaryjnym wyłączeniem sprzętu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dwa kolejne uruchomienia Path Trace między tymi samymi końcówkami mogą wskazać inne przełączniki dystrybucyjne?',
          a: 'Równokosztowy routing `ECMP` lub agregacje LACP rozkładają przepływy na równoległe łącza; bez dokładnego hasha 5-krotki konkretnego pakietu Path Trace pokazuje wszystkich aktywnych kandydatów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Ocena zapasu PoE N+1 oraz granic Path Trace na zaporach',
        objectives: ['Kalkulator PoE N+1 w `#/academy/cisco` i przykład `show power inline`'],
        steps: [
          'Przetestuj budżet pary PSU 1100W (`Redundant`) w kalkulatorze PoE na `#/academy/cisco`.',
          'Prześledź diagram Path Trace docierający do niezarządzanego NGFW i wskaż kolejny punkt diagnozy.',
          'Sprawdź sygnatury błędów temperatury i wentylatorów w `show environment all`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. catc-assurance-historical-trends-ai-baselining
  // =========================================================================
  regTopic(
    'cisco',
    'catc-assurance-historical-trends-ai-baselining',
    {
      title: 'Історичне зберігання телеметрії, AI-бейзлайнінг, виявлення аномалій та тренди ємності',
      designBrief:
        'Використовуйте 14–90-денні історичні тренди Assurance та AI Network Analytics для виявлення поступової деградації RF, витоків памʼяті та сплесків транзитних клієнтів без втоми від хибних тривог.',
      overview:
        'Миттєві червоні тривоги ловлять лише гострі збої; **повільні хронічні деградації** (витік памʼяті IOS-XE на +1% щодня протягом 3 тижнів, поступове зашумлення каналу чи наближення ліміту транзитних клієнтів) помітні лише на **історичних трендах**. **AI Network Analytics** формує персоналізований коридор норми для кожного сайту замість жорстких порогів, дотримуючись меж **14-денного зберігання транзитних клієнтів**.',
      keyConcepts: [
        {
          term: 'Персоналізований AI-бейзлайнінг проти статичних порогів',
          detail: '45% утилізації 5 GHz на завантаженому складі в перезміну — норма для *цієї будівлі*, тоді як 45% о 03:00 ночі в неділю — аномалія. AI Analytics будує індивідуальні бази норми, знижуючи інформаційний шум.'
        },
        {
          term: 'Облік Concurrent проти 14-Day Transient клієнтів',
          detail: 'У специфікаціях аплаєнсів окремо лімітуються **Concurrent** (`25k` Standard / `40k` `-L`) і **14-Day Transient** (`75k` / `120k`) клієнти! Вантажні термінали та подвірʼя з великою ротацією машин і рандомізованих MAC-адрес спершу впираються саме в транзитну стелю!'
        },
        {
          term: 'Ретенція часових рядів і місце на дисках Assurance',
          detail: 'Assurance безперервно пише щільні часові ряди на NVMe/SSD; моніторинг `/data` і видалення давно виведених сайтів рятує базу телеметрії від зупинки запису.'
        }
      ],
      architectureDetails: [
        'Виявлення повільного витоку памʼяті: при постійному багатотижневому висхідному тренді Device Health (`>= 75%`) збирайте `show processes memory sorted` через Command Runner до перезавантаження сторожовим таймером.',
        'Межа збереження історії при міграціях: без повного NFS-бекапу Assurance під час заміни чи відновлення аплаєнса багатотижнева аналітика втрачається (залишаються лише дані конфігураційного бекапу Automation).',
        'Передумова та ризик: ігнорування наближення ліміту транзитних клієнтів (`~75 000` на `DN3-HW-APL`/`VA`) призводить до тихої втрати телеметрії й обрізання історії Client 360.',
        'Детермінований відкат: хмарні інсайти AI Analytics працюють виключно на читання телеметрії; відключення конектора зупиняє аналіз аномалій без жодного впливу на LAN/Wi-Fi.'
      ],
      cliTitles: [
        'Детектор висхідного тренду здоровʼя пристрою на Python (перевірка лінійного нахилу)',
        'Команди базової оцінки трендів памʼяті та інтерфейсів IOS-XE'
      ],
      expected:
        'Simulated evidence: аналізатор багатотижневого тренду фіксує плавне зростання утилізації TCAM/CPU/CRC (`trend_slope > threshold`) завчасно до раптового падіння світча.',
      comparisonTable: {
        title: 'Гостра тривога проти хронічного трендового аналізу',
        headers: ['Патерн', 'Найкращий інструмент', 'Корисний результат'],
        rows: [
          ['Плавне зростання памʼяті за 3 тижні (`60% -> 88%`)', 'Device 360 30-денний тренд + CLI', 'Виявити витік памʼяті IOS-XE (CSC) до аварійного перезавантаження'],
          ['Вантажний КПП із 8 000 транзитних пристроїв за тиждень', 'Аудит масштабу клієнтів (`75k` 14-дн. ліміт)', 'Перейти на `-L`/`-XL` або підчистити гостьовий флуд'],
          ['Повтори Wi-Fi щодня в перезміну о `06:00`', 'AI Analytics / теплокарта Client Health сайту', 'Налаштувати DCA/TPC і ширину каналу до наступної зміни']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Світч аварійно перезавантажується через вичерпання памʼяті приблизно кожні 45 днів, поки живий моніторинг нічого не ловить',
          causes: ['Порогові тривоги на `90%` спрацьовували за лічені хвилини до крашу; ніхто не відстежував лінійний підйом `45% -> 85%` по тижнях.'],
          resolution: ['Раз на тиждень запускайте **Device Health Trend Analyzer**, знаходьте постійні висхідні нахили >=75%, перевіряйте `show processes memory sorted` і плануйте плановий SMU/апгрейд.']
        },
        {
          symptom: 'Client 360 перестає показувати історію глибше 4 днів попри 14-денні налаштування',
          causes: ['Велика ротація гостьових або рандомізованих MAC-адрес перевищила ліміт `75 000` транзитних клієнтів за 14 днів стандартного аплаєнса або скінчився дисковий буфер.'],
          resolution: ['Звірте кількість транзитних клієнтів із Data Sheet аплаєнса та масштабуйте на `-L`/`-XL` або приборкайте флуд проб.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому таблиці сайзингу Catalyst Center окремо вказують «Concurrent Endpoints» та «Transient Endpoints over 14 Days»?',
          a: 'B1-B2: Багато тимчасових пристроїв приходять і зникають протягом двох тижнів, займаючи базу історії навіть якщо не онлайн одночасно. Детальніше рівня Senior: стандартний `DN3-HW-APL`/VA тягне `25 000` одночасних клієнтів, але має стелю `75 000` транзитних за 14 днів — логістичні хаби, гостьові портали й iOS/Android MAC-рандомізація впираються саме в 75k історії першими.',
          difficulty: 'Principal'
        },
        {
          q: 'Як AI Personalized Baselining зменшує втому від хибних тривог у 50 дуже різних будівлях?',
          a: 'Замість однакового порогу 40% каналу для всіх, ШІ вивчає історичний профіль кожної конкретної будівлі й піднімає тривогу лише на реальні відхилення від її норми змін.',
          difficulty: 'Senior'
        },
        {
          q: 'Як використати історичні метрики Assurance чи трендові скрипти на Python для попередження крашу через витік памʼяті?',
          a: 'Витягуйте щоденні значення памʼяті за 7–30 днів, фіксуйте сталий монотонний висхідний нахил вище 75–80%, визначайте процес-винуватець (`show processes memory sorted`) і оновлюйте в планове вікно.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться з історичними графіками Assurance, якщо відновити одиночний аплаєнс лише з бекапу Automation?',
          a: 'Бекап Automation містить сайти, шаблони, інвентар і метадані SWIM — без історичних баз телеметрії Assurance (для їх збереження потрібен окремий `NFS Assurance backup`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запуск `detect_monotonic_climb()` та аудит стель транзитних клієнтів',
        objectives: ['Оффлайн-датасет трендів (`labs/catc-health-trend-analyzer/`)'],
        steps: [
          'Протестуйте `detect_monotonic_climb()` на стабільному шумному ряду проти справжнього витоку памʼяті.',
          'Порівняйте Concurrent проти Transient лімітів для `DN3-HW-APL` та `DN3-HW-APL-L`.',
          'Перевірте межу збереження даних між Automation і Assurance NFS бекапами.'
        ]
      }
    },
    {
      title: 'Retencja historii telemetrii, AI Baselining, wykrywanie anomalii i trendy pojemności',
      designBrief:
        'Wykorzystuj 14–90-dniowe trendy Assurance i AI Network Analytics do wychwytywania stopniowej degradacji RF, wycieków pamięci oraz wzrostu klientów przejściowych bez zmęczenia alarmami.',
      overview:
        'Alarmy na żywo łapią tylko ostre awarie; **powolne chroniczne degradacje** (wyciek pamięci IOS-XE rosnący o 1% dziennie przez 3 tygodnie czy rosnące zakłócenia kanału) widać wyłącznie na **trendach historycznych**. **AI Network Analytics** uczy się dynamicznych progów dla konkretnego budynku zamiast sztywnych limitów, pracując przy jawnych limitach **14-dniowej retencji klientów tymczasowych**.',
      keyConcepts: [
        {
          term: 'Spersonalizowany AI Baselining vs sztywne progi',
          detail: '45% zajętości 5 GHz w magazynie podczas zmiany dziennej to norma dla *tej hali*, natomiast 45% w niedzielę o 03:00 w nocy to anomalia. AI Analytics buduje indywidualne profile bazowe, eliminując szum alarmowy.'
        },
        {
          term: 'Klienci Concurrent vs 14-Day Transient w wymiarowaniu',
          detail: 'Karty katalogowe podają osobno **Concurrent** (`25k` Standard / `40k` `-L`) oraz **14-Day Transient** (`75k` / `120k`)! Place załadunkowe czy portale gościnne z rotacją ciężarówek i losowaniem MAC przekraczają najpierw właśnie limit transient!'
        },
        {
          term: 'Retencja szeregów czasowych i zapas dyskowy Assurance',
          detail: 'Assurance zapisuje gęste metryki na dyskach NVMe/SSD; nadzór `/data` oraz usuwanie nieużywanych starych lokalizacji chroni przed zatrzymaniem zbierania danych.'
        }
      ],
      architectureDetails: [
        'Wykrywanie cichych wycieków pamięci: przy wielotygodniowym trendzie wzrostowym Device Health (`>= 75%`) zbieraj `show processes memory sorted` przez Command Runner przed awaryjnym resetem watchdog.',
        'Zakres migracji i kopii: odtworzenie klastra z samej kopii Automation nie przywraca wielotygodniowej historii wykresów Assurance — wymagany jest pełny `NFS Assurance backup`.',
        'Warunek wstępny i ryzyko: ignorowanie rosnącej liczby klientów przejściowych (`~75 000` na `DN3-HW-APL`/`VA`) prowadzi do cichej utraty telemetrii i skrócenia historii Client 360.',
        'Deterministyczne wycofanie: chmurowe funkcje AI Analytics analizują telemetrię wyłącznie w trybie odczytu; ich odłączenie zatrzymuje analitykę bez jakiegokolwiek wpływu na ruch w sieci.'
      ],
      cliTitles: [
        'Detektor trendu nachylenia zdrowia urządzenia w Pythonie (regresja liniowa)',
        'Polecenia bazy trendów pamięci i błędów interfejsu w IOS-XE'
      ],
      expected:
        'Simulated evidence: wielotygodniowy analizator regresji wykrywa stopniowe narastanie TCAM/CPU/CRC (`trend_slope > threshold`) z wyprzedzeniem przed nagłą awarią przełącznika.',
      comparisonTable: {
        title: 'Nagły alarm vs analiza przewlekłych trendów historycznych',
        headers: ['Wzorzec', 'Najlepsze narzędzie', 'Praktyczny efekt'],
        rows: [
          ['Stały 3-tygodniowy wzrost pamięci (`60% -> 88%`)', 'Trend 30-dniowy pamięci Device 360 + CLI', 'Wykrycie wycieku pamięci IOS-XE (CSC) przed nieplanowanym restartem'],
          ['Brama logistyczna z 8 000 tymczasowych urządzeń tygodniowo', 'Audyt skali klientów (limit `75k` / 14 dni)', 'Przejście na `-L`/`-XL` lub ograniczenie szumu losowych sond MAC'],
          ['Powtórzenia Wi-Fi codziennie na zmianie o `06:00`', 'AI Analytics / mapa cieplna Client Health', 'Dostrojenie DCA/TPC i szerokości kanałów przed kolejną zmianą']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik niespodziewanie restartuje się przez brak pamięci co ok. 45 dni mimo braku wcześniejszych alarmów NOC',
          causes: ['Progi alarmowe na `90%` odpalały się na minuty przed padem; nikt nie śledził wielotygodniowego trendu `45% -> 85%`.'],
          resolution: ['Co tydzień uruchamiaj **Device Health Trend Analyzer** wychwytujący trwałe nachylenie >=75%, sprawdzaj `show processes memory sorted` i planuj okno na SMU/upgrade.']
        },
        {
          symptom: 'Client 360 traci historię starszą niż 4 dni mimo ustawionej 14-dniowej retencji',
          causes: ['Wysoka rotacja gości lub losowych MAC przekroczyła budżet `75 000` klientów transient w 14 dni dla standardowego urządzenia lub wyczerpała bufor dyskowy.'],
          resolution: ['Porównaj liczbę klientów transient z limitami z karty katalogowej, przeskaluj na `-L`/`-XL` lub wyeliminuj zalew losowych sond MAC.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego specyfikacje wymiarowania Catalyst Center podają oddzielnie „Concurrent Endpoints” oraz „Transient Endpoints over 14 Days”?',
          a: 'B1-B2: Wiele tymczasowych urządzeń pojawia się i znika w ciągu dwóch tygodni, zużywając bazę historii nawet gdy nie są online naraz. Szczegóły Senior: standardowy `DN3-HW-APL`/VA obsługuje `25 000` jednoczesnych klientów, lecz ma limit `75 000` przejściowych w 14 dni — place przeładunkowe, sieci gościnne i losowanie MAC w iOS/Androidzie najpierw wyczerpują pulę 75k.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak AI Personalized Baselining ogranicza zmęczenie alarmami w 50 zróżnicowanych budynkach?',
          a: 'Zamiast sztywnego progu 40% zajętości kanału dla każdego obiektu, AI uczy się historycznej normy danej hali i alarmuje dopiero przy realnych odstępstwach od typowych godzin zmian.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak wykorzystać historyczne metryki Assurance lub skrypty trendów w Pythonie do wyłapania wycieku pamięci przed awarią?',
          a: 'Próbkuj dzienne zużycie RAM z 7–30 dni, wyłapuj monotoniczny trend wzrostowy ponad ~75–80%, zlokalizuj proces (`show processes memory sorted`) i zaplanuj kontrolowaną aktualizację.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie z historycznymi wykresami Assurance, gdy odbudujesz pojedyncze urządzenie wyłącznie z kopii Automation?',
          a: 'Kopie Automation przechowują tylko lokalizacje, szablony, inwentarz i metadane SWIM — bez historycznych szeregów czasowych telemetrii Assurance (wymagających pełnego `NFS Assurance backup`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie `detect_monotonic_climb()` i przegląd limitów skali transient',
        objectives: ['Zestaw danych trendów offline (`labs/catc-health-trend-analyzer/`)'],
        steps: [
          'Przetestuj `detect_monotonic_climb()` na stabilnym zaszumionym szeregu vs powolnym wycieku pamięci.',
          'Porównaj limity Concurrent vs Transient dla `DN3-HW-APL` i `DN3-HW-APL-L`.',
          'Zweryfikuj różnicę zakresu retencji między kopią Automation a Assurance NFS.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. catc-pnp-architecture-option43-sudi-platforms
  // =========================================================================
  regTopic(
    'cisco',
    'catc-pnp-architecture-option43-sudi-platforms',
    {
      title: 'Архітектура Plug and Play (PnP): DHCP Option 43, DNS `pnpserver`, SUDI X.509 і платформи C9200/C9300/C9500',
      designBrief:
        'Побудуйте надійний Zero-Touch онбординг PnP для C9200, C9300 та C9500 через Option 43 / DNS / Cloud Redirect, апаратний сертифікат SUDI X.509 і правильну очистку перед першим стартом.',
      overview:
        '**Cisco Network Plug and Play (PnP)** позбавляє ручної заливки тисяч світчів на складі: достатньо розпакувати коробку у `PL-S01-MFG`, увімкнути аплинк і світч сам знайде Catalyst Center. На практиці PnP найчастіше гальмує через 3 деталі: **(1)** синтаксис рядка Option 43 (`5A1D;B2;K4;I<IP>;J80/443`), **(2)** залишковий `startup-config`/`vlan.dat`, що блокує агент PnP, і **(3)** **різну поведінку платформ C9200/C9300 проти C9500 SVL** під час Day-0!',
      keyConcepts: [
        {
          term: 'Порядок виявлення PnP (Option 43 -> DNS `pnpserver` -> Cloud Redirect)',
          detail: 'Чистий Catalyst отримує IP по DHCP у VLAN 1 (або на порту керування), читає **DHCP Option 43** (`5A1D;B2;K4;I<VIP>;J443` чи `J80`), далі шукає DNS **`pnpserver.<domain>`** і нарешті звертається до хмари Cisco PnP Connect (`devicehelper.cisco.com`) за наявності доступу в інтернет.'
        },
        {
          term: 'Апаратна перевірка ідентичності SUDI X.509',
          detail: 'Кожен апаратний Catalyst має вбудований у чип ACT2/Trust Anchor сертифікат **SUDI (Secure Unique Device Identifier)**, що дозволяє сесії PnP HTTPS (`TCP/443`) криптографічно довести автентичність заліза!'
        },
        {
          term: 'Обмеження платформ (`C9200` проти `C9300` проти `C9500` Stack/SVL PnP)',
          detail: 'Одиночні й зібрані в стек StackWise C9200/C9300 проходять Day-0 PnP автоматично (активний світч керує всім стеком). Для пари **C9500 StackWise Virtual (SVL)** НЕ запускайте в сліпу сирий Day-0 PnP одразу на формування SVL — налаштуйте шасі SVL/DAD за покроковою процедурою до або поза одиничним Day-0!'
        }
      ],
      architectureDetails: [
        'Вимога «чистого аркуша»: агент PnP запускається ТІЛЬКИ за відсутності `startup-config` (`Config Register 0x2102`, порожній NVRAM). Навіть один тестовий рядок блокує PnP — потрібні `write erase`, `delete flash:vlan.dat`, `delete nvram:*.cer` і перезавантаження.',
        'Опція `K4` HTTPS (`J443`) проти HTTP (`J80`): HTTP інколи беруть на ізольованих стендах підготовки, але в корпоративному продакшені безпечним стандартом є HTTPS (`J443`) із довіреним CA та SUDI.',
        'Передумова та ризик: ніколи не вмикайте авто-підтвердження (**Auto-Claim / Cloud Redirect**) в неперевіреній мережі стенду, де неперевірений комутатор випадково отримає бойові шаблони та Golden-конфіг.',
        'Детермінований відкат: тримайте комплект OOB-консолі на майданчику; якщо PnP застряг напівдорозі, скиньте агент, виконайте `write erase`, перевірте `show pnp trace` та Option 43 або залийте перевірений шаблон локально.'
      ],
      cliTitles: [
        'Конфігурація DHCP Option 43 в IOS-XE та діагностика PnP з консолі світча',
        'Повне очищення після стендового тесту для повторного запуску Zero-Touch PnP'
      ],
      expected:
        'Simulated evidence: DHCP `Option 43` `5A1N;B2;K4;I10.255.10.50;J443` і довіра SUDI/TLS автоматично заводять чисті `C9200`/`C9300` у чергу PnP Unclaimed без ручної заливки через консоль.',
      comparisonTable: {
        title: 'Підтримка та нюанси PnP на платформах Catalyst',
        headers: ['Платформа', 'Особливість PnP', 'Необхідний запобіжник підготовки'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'Швидкий старт PnP через VLAN 1 DHCP; менший flash', 'Передбачити `install remove inactive` перед Day-0 Golden-апгрейдом'],
          ['**Catalyst 9300 StackWise**', 'Зʼєднати кабелі StackWise ДО ввімкнення живлення, щоб Master провів PnP для всього стеку', 'Задати явні `switch priority` і звірити ліцензійний SKU'],
          ['**Catalyst 9500 (Standalone / SVL)**', 'Нюанс `Gi0/0` (`Mgmt-vrf`) проти routed-порту; **SVL потребує двошасійної підготовки**', 'Сформувати чи підготувати SVL поетапно до фінального Claim у Catalyst Center']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий Catalyst 9300 на складі отримав IP по DHCP `10.240.99.45`, але не зʼявляється у PnP Catalyst Center',
          causes: ['На транку відсутній потрібний VLAN 99, помилка синтаксису Option 43 (`5A1D;K4...` без `;B2;`) або ACL закрив TCP/443/80 на `10.255.10.50`.'],
          resolution: ['Перевірте `show pnp trace` по консолі, підтвердіть розбір IP контролера з Option 43, доступність `10.255.10.50:443` або резервний A-запис DNS `pnpserver.corp.example`.']
        },
        {
          symptom: 'Перевикористаний тестовий світч завантажується прямо в CLI-привітання замість запуску PnP',
          causes: ['На NVRAM/flash залишився `startup-config` або файли `pnp-tech-discovery-cfg`, що блокують агент PnP.'],
          resolution: ['Виконайте `write erase`, `delete /force flash:vlan.dat`, `delete /force flash:pnp*` і `reload` без збереження конфігу.']
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точний порядок виявлення, яким керується чистий Catalyst 9300 у PnP, і розшифруйте рядок `5A1D;B2;K4;I10.255.10.50;J443`.',
          a: 'B1-B2: Спершу дивиться DHCP Option 43, потім DNS `pnpserver`, а далі хмарний редирект Cisco. Детальніше рівня Senior: без startup-config світч іде по DHCP у VLAN 1 і по черзі перевіряє: (1) Option 43 (`5A`=Cisco PnP, `1D`=версія, `B2`=IPv4, `K4`=HTTPS/HTTP, `I`=IP контролера, `J`=порт `443`/`80`), (2) DNS-запит `pnpserver.<domain>`, (3) хмарний `devicehelper.cisco.com` (Smart Account).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому комутатор, присланий після стендової перевірки, часто не запускає PnP на віддаленому заводі?',
          a: 'Навіть єдиний збережений тестовий рядок у `startup-config` або файли `pnp*` на flash блокують старт агента PnP! Перед відправкою обовʼязкові `write erase`, `delete vlan.dat` та чистий `reload`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим відрізняється робота PnP на 3-модульному стеку Catalyst 9300 StackWise від пари Catalyst 9500 StackWise Virtual (SVL)?',
          a: 'Фізично зʼєднаний стек C9300 сам обʼєднується при старті й проходить PnP через обраний Stack Active. Натомість C9500 SVL вимагає явної конфігурації SVL/DAD на двох шасі з перетворенням через перезавантаження — єдиний Zero-Touch PnP не збере готовий SVL із двох чистих коробок.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо сертифікат SUDI потрібен усередині PnP онбордингу Catalyst Center?',
          a: 'Заводський апаратний сертифікат X.509 SUDI криптографічно підтверджує серійний номер у TLS-рукостисканні, не даючи підставним хостам видати себе за замовлений комутатор при Claim.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка синтаксису Option 43 та скрипту очистки під чистий PnP',
        objectives: ['Специфікація DHCP Option 43', 'Приклад виводу `show pnp trace`'],
        steps: [
          'Розберіть кожне поле `5A1D;B2;K4;I10.255.10.50;J443` і звірте резервний DNS A-запис `pnpserver`.',
          'Перевірте команди очистки `vlan.dat` та артефактів `pnp*` перед відвантаженням світчів.',
          'Порівняйте обмеження Day-0 на C9200, C9300 StackWise та C9500 SVL.'
        ]
      }
    },
    {
      title: 'Architektura Plug and Play (PnP): DHCP Option 43, DNS `pnpserver`, SUDI X.509 i platformy C9200/C9300/C9500',
      designBrief:
        'Zaprojektuj bezdotykowy onboarding PnP dla C9200, C9300 i C9500 przez Option 43 / DNS / Cloud Redirect, sprzętową weryfikację SUDI X.509 i poprawne czyszczenie przed rozruchem.',
      overview:
        '**Cisco Network Plug and Play (PnP)** eliminuje ręczny staging tysięcy przełączników w magazynie: wyjmujesz sprzęt z pudełka w `PL-S01-MFG`, wpinasz uplink, a przełącznik sam odnajduje Catalyst Center. W praktyce PnP blokują 3 detale: **(1)** składnia Option 43 (`5A1D;B2;K4;I<IP>;J80/443`), **(2)** resztki `startup-config`/`vlan.dat` wyłączające agenta PnP oraz **(3)** **różnice między C9200/C9300 a parami C9500 SVL** w procesie Day-0!',
      keyConcepts: [
        {
          term: 'Kolejność wykrywania PnP (Option 43 -> DNS `pnpserver` -> Cloud Redirect)',
          detail: 'Czysty Catalyst startuje z DHCP w VLAN 1 (lub na porcie mgmt), sprawdza **DHCP Option 43** (`5A1D;B2;K4;I<VIP>;J443` lub `J80`), następnie pyta DNS o **`pnpserver.<domain>`**, a na końcu łączy się z chmurą Cisco PnP Connect (`devicehelper.cisco.com`).'
        },
        {
          term: 'Sprzętowa weryfikacja tożsamości SUDI X.509',
          detail: 'Każdy sprzętowy Catalyst posiada w układzie ACT2/Trust Anchor fabryczny certyfikat **SUDI (Secure Unique Device Identifier)** pozwalający sesji PnP HTTPS (`TCP/443`) kryptograficznie potwierdzić autentyczność sprzętu!'
        },
        {
          term: 'Ograniczenia platform (`C9200` vs `C9300` vs `C9500` Stack/SVL PnP)',
          detail: 'Pojedyncze lub spięte kablem StackWise modele C9200/C9300 wspierają Day-0 PnP (przełącznik Active prowadzi cały stos). Na **parach C9500 StackWise Virtual (SVL)** nie oczekuj magicznego zbudowania SVL jednym surowym PnP — najpierw przygotuj SVL/DAD sekwencyjnie według dokumentacji!'
        }
      ],
      architectureDetails: [
        'Wymóg czystego NVRAM: agent PnP startuje TYLKO przy braku `startup-config` (`Config Register 0x2102`, pusty NVRAM). Jedna testowa linia blokuje PnP — wymagane jest `write erase` + `delete flash:vlan.dat` + `delete nvram:*.cer` + reload.',
        'Opcja `K4` HTTPS (`J443`) vs HTTP (`J80`): HTTP spotyka się czasem w izolowanym labelem stagingowym VLAN, natomiast standardem produkcyjnym w sieci WAN jest HTTPS (`J443`) z zaufanym CA i SUDI.',
        'Warunek wstępny i ryzyko: nigdy nie włączaj **Auto-Claim / Cloud Redirect** w niezaufanej sieci przejściowej, gdzie niezweryfikowany sprzęt mógłby sam pobrać produkcyjne szablony Day-0 i konfigurację Golden.',
        'Deterministyczne wycofanie: trzymaj zestaw konsolowy OOB w lokalizacji; przy zacięciu PnP przerwij agenta z konsoli, wykonaj `write erase`, zbadaj `show pnp trace` oraz Option 43 lub wgraj sprawdzony bootstrap lokalnie.'
      ],
      cliTitles: [
        'Konfiguracja DHCP Option 43 w IOS-XE oraz diagnostyka PnP z konsoli przełącznika',
        'Pełne czyszczenie po testach warsztatowych przed ponownym Zero-Touch PnP'
      ],
      expected:
        'Simulated evidence: DHCP `Option 43` `5A1N;B2;K4;I10.255.10.50;J443` i zaufanie SUDI/TLS łączą fabryczne `C9200`/`C9300` do kolejki PnP Unclaimed bez ręcznej konfiguracji z konsoli.',
      comparisonTable: {
        title: 'Zachowanie i ograniczenia PnP dla rodzin Catalyst',
        headers: ['Platforma', 'Specyfika PnP', 'Wymagane zabezpieczenie stagingu'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'Czysty start PnP na VLAN 1 DHCP; mniejszy flash', 'Zaplanuj `install remove inactive` przed aktualizacją Golden w Day-0'],
          ['**Catalyst 9300 StackWise**', 'Spnij kable StackWise PRZED podaniem zasilania, aby Master obsłużył PnP całego stosu', 'Ustaw jawne `switch priority` i sprawdź licencję SKU'],
          ['**Catalyst 9500 (Standalone / SVL)**', 'Uwaga na `Gi0/0` (`Mgmt-vrf`) vs port routowany; **SVL wymaga etapowego przygotowania**', 'Przygotuj parę SVL przed pełnym Claim w Catalyst Center']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Fabrycznie nowy Catalyst 9300 w magazynie pobiera IP z DHCP `10.240.99.45`, lecz nie pojawia się w Catalyst Center PnP',
          causes: ['Na uplinku brakuje VLAN 99, literówka w Option 43 (`5A1D;K4...` bez `;B2;`) lub ACL zablokował TCP/443/80 do `10.255.10.50`.'],
          resolution: ['Sprawdź `show pnp trace` przez konsolę: potwierdź poprawny odczyt IP kontrolera z Option 43, testuj ruch do `10.255.10.50:443` albo użyj rekordu DNS `pnpserver.corp.example`.']
        },
        {
          symptom: 'Ponownie użyty przełącznik labowy uruchamia się ze zwykłym wierszem poleceń CLI zamiast klienta PnP',
          causes: ['Pozostałości `startup-config` lub plików `pnp-tech-discovery-cfg` we flash/NVRAM zablokowały automatycznego agenta PnP.'],
          resolution: ['Wykonaj `write erase`, `delete /force flash:vlan.dat`, `delete /force flash:pnp*` i `reload` bez zapisywania konfiguracji.']
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną kolejność wykrywania stosowaną przez czysty Catalyst 9300 w PnP i rozkoduj `5A1D;B2;K4;I10.255.10.50;J443`.',
          a: 'B1-B2: Najpierw sprawdza DHCP Option 43, potem DNS `pnpserver`, a na końcu chmurę Cisco. Szczegóły Senior: bez startup-config przełącznik pobiera DHCP na VLAN 1 i sprawdza kolejno: (1) Option 43 (`5A`=Cisco PnP, `1D`=wersja, `B2`=IPv4, `K4`=HTTPS/HTTP, `I`=IP kontrolera, `J`=port `443`/`80`), (2) zapytanie DNS `pnpserver.<domain>`, (3) przekierowanie z chmury `devicehelper.cisco.com` (Smart Account).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przełącznik wysłany prosto po testach na stole warsztatowym często odmawia uruchomienia PnP w zakładzie?',
          a: 'Nawet jedna zapisana linijka testowa w `startup-config` lub ślady `pnp*` na flash blokują agenta PnP! Wymagane są `write erase`, `delete vlan.dat` i czysty `reload`.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różni się PnP na 3-częściowym stosie Catalyst 9300 StackWise od pary Catalyst 9500 StackWise Virtual (SVL)?',
          a: 'Fizycznie spięty stos C9300 formuje się przy rozruchu i wykonuje PnP przez wybrany Stack Active. Para C9500 SVL wymaga natomiast jawnej konfiguracji SVL/DAD na obu obudowach i konwersji z restartem — jednorazowe Zero-Touch PnP nie sklei samo pary SVL z dwóch czystych urządzeń.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego certyfikat SUDI jest istotny w onboardingu PnP Catalyst Center?',
          a: 'Fabryczny certyfikat sprzętowy X.509 SUDI daje kryptograficzny dowód tożsamości numeru seryjnego podczas sesji TLS, blokując podszywanie się obcych hostów przy Claim.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja składni Option 43 i skryptu czyszczenia przed czystym PnP',
        objectives: ['Specyfikacja DHCP Option 43', 'Przykładowe wyjście `show pnp trace`'],
        steps: [
          'Rozbij każde pole ciągu `5A1D;B2;K4;I10.255.10.50;J443` i zweryfikuj zapasowy rekord A `pnpserver` w DNS.',
          'Sprawdź komendy usuwające pozostałości `vlan.dat` i plików `pnp*` przed wysyłką sprzętu.',
          'Porównaj ograniczenia procesu Day-0 na C9200, C9300 StackWise i C9500 SVL.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. catc-pnp-claiming-rma-greenfield-brownfield
  // =========================================================================
  regTopic(
    'cisco',
    'catc-pnp-claiming-rma-greenfield-brownfield',
    {
      title: 'Життєвий цикл PnP: Claim, етапи Day-0/1/N, порядок образів, Partial Onboarding та RMA',
      designBrief:
        'Керуйте наскрізним процесом PnP Claim, розділенням Day-0 bootstrap проти Day-1/Day-N, обовʼязковою черговістю оновлення образів і надійним відновленням з Partial Provisioning.',
      overview:
        'Щойно новий комутатор обʼявився, інженер виконує **Claim**: привʼязує серійник -> Site -> Golden Image -> Day-0 Bootstrap шаблон і змінні. Чітке розділення **Day 0 (мінімальна досяжність і керування)**, **Day 1 (успадкування мережевих профілів сайту)** і **Day N (оперативні зміни шаблонів і Compliance)** не дає перевантажити Day-0 та зупиняє зависання **Partial Provisioning**!',
      keyConcepts: [
        {
          term: 'Розмежування Day 0, Day 1 і Day N',
          detail: '**Day 0** заливає лише мінімальний bootstrap (hostname, Loopback0, аплинк/маршрут, SSH/SNMPv3, management ACL), не рвучи звʼязку PnP. **Day 1** додає мережеві налаштування сайту (Syslog/NTP/ISE/QoS). **Day N** веде щоденні зміни VLAN/портів.'
        },
        {
          term: 'Пастка послідовності Golden Image під час PnP Claim',
          detail: 'Якщо при Claim ви подаєте новий Golden Image разом із важким Day-0 шаблоном під свіжі команди 17.12 на світч, що приїхав на 17.6, PnP зобовʼязаний **оновити образ ДО виконання версійно-залежного шаблону**!'
        },
        {
          term: 'Відновлення з Partial Provisioning через PnP «Reset»',
          detail: 'Якщо Day-0 відключив інтерфейс PnP посеред скрипту, задача висне в `Onboarding Failed / Partial`. Відновлення йде через кнопку **Reset** у PnP, очистку консоллю та коректний шаблон.'
        }
      ],
      architectureDetails: [
        'Критичне правило Day-0: НІКОЛИ не пишіть `no interface Vlan1` або `shutdown` на транспортному інтерфейсі PnP на початку Day-0 шаблону до того, як піднялись Loopback0 та маршрутизація — ви самі обірвете HTTPS-сесію PnP!',
        'Pre-Provisioning (Zero-Touch на філії): завантажуйте очікувані серійні номери з Smart Account/BOM наперед ще до приїзду коробки, щоб персонал на місці лише зʼєднав кабелі.',
        'Передумова та ризик: Claim помилкового серійника у чужу країну роздасть конфліктні `Loopback0` і регіональні секрети AAA в живу мережу.',
        'Детермінований відкат: натисніть **Actions > Reset** у `Provision > Plug and Play` для повернення в `Unclaimed` або очистіть NVRAM по консолі й перезавантажте.'
      ],
      cliTitles: [
        'Безпечний мінімальний шаблон Day-0 PnP Bootstrap (доступ C9300)',
        'Матриця перевірок до Claim (API / консоль)'
      ],
      expected:
        'Simulated evidence: мінімальний Day-0 PnP Claim пушить лише досяжний SSH/Routing каркас без блокування аплинків, а заміна RMA проходить через `Reset`/перевʼязку серійника до приєднання шаблонів.',
      comparisonTable: {
        title: 'Розділення відповідальності між Day-0, Day-1 та Day-N',
        headers: ['Фаза', 'Склад та обсяг', 'Стратегія відновлення збоїв'],
        rows: [
          ['**Day 0 (PnP Bootstrap)**', 'Апгрейд образу + мінімум Hostname, Loopback0, аплинк, SSH/SNMPv3', 'PnP **Reset** + консольне очищення (`write erase`)'],
          ['**Day 1 (Site Onboarding)**', 'Мережеві налаштування сайту (NTP/DNS/Syslog/AAA/Telemetry) + профілі', 'Повторний Provision із перевіркою дифу CLI'],
          ['**Day N (Operations)**', 'Нові VLAN, порти IBNS2, QoS, усунення дрейфу', 'Compliance Fix / відкат із передзмінного знімку']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Світч пройшов Claim, скачав Golden Image, ребутнувся, а потім застряг у `Error / Contact Lost` посеред Day-0 шаблону',
          causes: ['Day-0 шаблон на перших рядках вимкнув `Vlan1` або перетер `allowed vlan` транку до того, як піднялась досяжність Loopback0 через OSPF!'],
          resolution: ['Лишайте Day-0 мінімальним (`аплинк + Loopback0 + маршрут`), не чіпаючи транзитний VLAN PnP до переключення Day-1; виконайте PnP **Reset**, консольний `write erase` та повторний Claim.']
        },
        {
          symptom: 'Новий заводський C9300 провалює Day-0 шаблон із помилками синтаксису сучасних команд',
          causes: ['Пристрій прибув зі складу на старій IOS-XE `17.3`, а шаблон містив синтаксис `17.12` без попереднього апгрейду образу.'],
          resolution: ['Додайте Golden Image прямо в сценарій PnP Claim, щоб Catalyst Center спершу оновив і перезавантажив IOS-XE перед виконанням Day-0 CLI.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Day-0 шаблон PnP має бути мінімальним замість 800 рядків повного Access QoS, IBNS 2.0 і вимкнення VLAN 1?',
          a: 'B1-B2: Великий шаблон здатен обірвати PnP-зʼєднання посеред заливки або впасти на старій версії ОС. Детальніше рівня Senior: Day-0 працює по крихкому транспорті (`VLAN 1 DHCP`); передчасний `shutdown Vlan1` чи жорсткі ACL до стабілізації Loopback0 відрізають контролер напівдорозі! Мінімальний Day-0 дає стійкий доступ, а стандарти додає Day-1.',
          difficulty: 'Principal'
        },
        {
          q: 'Як безпечно прийняти новий світч зі старою IOS-XE `17.3`, коли корпоративні шаблони вимагають синтаксису `17.12`?',
          a: 'Призначте цільовий Golden Image у самому плані PnP Claim — Catalyst Center автоматично заллє й активує `17.12` *до того*, як запустить CLI bootstrap-шаблон.',
          difficulty: 'Senior'
        },
        {
          q: 'Як працює попередній Claim (Zero-Touch на філії) ще до фізичної доставки коробки курʼєром?',
          a: 'Імпортуйте серійний номер зі Smart Account / специфікації BOM у PnP завчасно, задавши Site, Golden Image та змінні Day-0 — локальним працівникам лишається увімкнути патчкорди й живлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Який правильний порядок відновлення, якщо Day-0 PnP завис у статусі `Error` напівдорозі?',
          a: 'Не залишайте напівконфігурований світч: зробіть **PnP Reset** у Catalyst Center (виправивши шаблон), підключіться по консолі, виконайте `write erase` + `delete vlan.dat` + `reload` і запустіть чистий Claim знову.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розділення безпечного Day-0 Bootstrap та профілів Day-1 Provisioning',
        objectives: ['Синтетичний BOM нової філії (`C9200`/`C9300`)'],
        steps: [
          'Перевірте приклад Day-0 шаблону, переконавшись, що `Loopback0` і аплинк ідуть ДО жорстких обмежень доступу.',
          'Упорядкуйте 4 залежності Claim (`Serial Match -> Golden Image -> Day-0 Preview -> Claim`).',
          'Задокументуйте кроки відкату PnP Reset при збої `Partial Onboarding`.'
        ]
      }
    },
    {
      title: 'Cykl życia PnP: Claim, etapy Day-0/1/N, kolejność obrazów, Partial Onboarding i RMA',
      designBrief:
        'Zarządzaj pełnym procesem PnP Claim, podziałem Day-0 bootstrap vs Day-1/Day-N, kolejnością aktualizacji obrazu oraz deterministycznym odzyskiwaniem z Partial Provisioning.',
      overview:
        'Gdy niezarejestrowany przełącznik zgłosi się do kontrolera, wykonujesz **Claim**: przypisujesz numer seryjny -> lokalizację -> Golden Image -> szablon Day-0 + zmienne. Rozdzielenie **Day 0 (osiągalność bazowa)**, **Day 1 (dziedziczenie i Network Profiles)** i **Day N (bieżące zmiany i Compliance)** zapobiega przeładowaniu Day-0 i blokuje martwe stany **Partial Provisioning**!',
      keyConcepts: [
        {
          term: 'Podział odpowiedzialności Day 0 vs Day 1 vs Day N',
          detail: '**Day 0** wgrywa minimum startowe (hostname, Loopback0, uplink/routing, SSH/SNMPv3, management ACL), nie przerywając transportu PnP. **Day 1** nakłada ustawienia lokalizacji i profile. **Day N** utrzymuje bieżące VLAN-y/porty.'
        },
        {
          term: 'Pułapka kolejności Golden Image podczas PnP Claim',
          detail: 'Gdy przełącznik z magazynu przychodzi z 17.6, a ciężki szablon Day-0 używa komend z 17.12, PnP musi **zaktualizować obraz PRZED wykonaniem szablonu zależnego od wersji**!'
        },
        {
          term: 'Odzyskiwanie z Partial Provisioning przez PnP „Reset”',
          detail: 'Gdy Day-0 odetnie sesję PnP w połowie skryptu, zadanie wisi jako `Onboarding Failed / Partial`. Odzyskanie polega na wykonaniu **Reset** w PnP, wyczyszczeniu konsolą i ponownym Claim.'
        }
      ],
      architectureDetails: [
        'Krytyczna zasada Day-0: NIGDY nie wyłączaj `interface Vlan1` ani nie tnij dozwolonych VLAN-ów trunka na początku szablonu Day-0 przed ustabilizowaniem Loopback0/OSPF — sam zerwiesz sesję HTTPS PnP!',
        'Pre-Provisioning (Zero-Touch w oddziale): wgrywaj numery seryjne ze Smart Account/BOM zanim kurier dostarczy paczki, aby obsługa lokalna jedynie wpięła zasilanie i kable.',
        'Warunek wstępny i ryzyko: przypisanie złego numeru seryjnego do błędnej lokalizacji w innym kraju rozpropaguje kolizyjne `Loopback0` i sekrety AAA.',
        'Deterministyczne wycofanie: kliknij **Actions > Reset** w `Provision > Plug and Play`, aby cofnąć do `Unclaimed` lub wyczyść NVRAM z konsoli i zrestartuj.'
      ],
      cliTitles: [
        'Bezpieczny minimalny szablon Day-0 PnP Bootstrap (dostęp C9300)',
        'Macierz walidacji przed Claim (API / konsola)'
      ],
      expected:
        'Simulated evidence: rygorystyczny Day-0 PnP Claim wysyła wyłącznie minimalną osiągalność SSH/Routingu bez blokowania uplinków, a wymiany RMA przechodzą czysto przez `Reset`/przepięcie numeru.',
      comparisonTable: {
        title: 'Podział ról między Day-0, Day-1 i Day-N',
        headers: ['Faza', 'Zakres i zawartość', 'Strategia naprawy awarii'],
        rows: [
          ['**Day 0 (PnP Bootstrap)**', 'Aktualizacja obrazu + minimalne Hostname, Loopback0, Uplink, SSH/SNMPv3', 'PnP **Reset** + czyszczenie z konsoli (`write erase`)'],
          ['**Day 1 (Site Onboarding)**', 'Ustawienia lokalizacji (NTP/DNS/Syslog/AAA/Telemetry) + Profile', 'Ponowny Provision z weryfikacją diffu CLI'],
          ['**Day N (Operations)**', 'Nowe VLAN-y, porty IBNS2, QoS, usuwanie dryfu', 'Compliance Fix / wycofanie z migawki przed zmianą']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik przechodzi Claim, pobiera Golden Image, restartuje się i zatrzymuje w `Error / Contact Lost` w trakcie szablonu Day-0',
          causes: ['Szablon Day-0 wyłączył `Vlan1` lub nadpisał `allowed vlan` przed osiągnięciem zbieżności OSPF dla Loopback0!'],
          resolution: ['Utrzymuj Day-0 minimalny (`uplink + Loopback0 + routing`) aż do przełączenia w Day-1; wykonaj PnP **Reset**, `write erase` z konsoli i czysty reclaim.']
        },
        {
          symptom: 'Nowy fabryczny C9300 odrzuca szablon Day-0 z błędami składni nowoczesnych komend',
          causes: ['Sprzęt przyjechał na starszym IOS-XE `17.3`, a szablon używał składni `17.12` przed aktualizacją systemu.'],
          resolution: ['Przypnij Golden Image w planie PnP Claim, aby kontroler zaktualizował i zrestartował przełącznik do `17.12` PRZED uruchomieniem CLI Day-0.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego szablon PnP Day-0 powinien być ściśle minimalny zamiast zawierać 800 linii pełnego QoS, IBNS 2.0 i wyłączenia VLAN 1?',
          a: 'B1-B2: Duży szablon łatwo zrywa sesję PnP w połowie lub pada na starszym oprogramowaniu. Szczegóły Senior: Day-0 biegnie po kruchym kanale rozruchowym (`VLAN 1 DHCP`); wyłączenie VLAN 1 czy wdrożenie restrykcyjnych ACL zanim ustabilizuje się Loopback0 odcina kontroler w trakcie wdrożenia. Day-0 zapewnia wyłącznie dojście, resztę robi Day-1.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak obsłużyć fabrycznie nowy sprzęt ze starym IOS-XE `17.3`, gdy standardowe szablony wymagają komend z `17.12`?',
          a: 'Określ docelowy Golden Image w samym przepływie PnP Claim, aby Catalyst Center automatycznie wgrał i aktywował `17.12` *przed* uruchomieniem szablonu CLI bootstrap.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak działa pre-claiming (Zero-Touch w oddziale), zanim paczka ze sprzętem w ogóle dotrze na miejsce?',
          a: 'Wgrywasz oczekiwane numery seryjne ze Smart Account / BOM do PnP wcześniej, przypisując Site, Golden Image i zmienne Day-0 — lokalny personel tylko podłącza prąd i kable.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest poprawna procedura naprawcza, gdy Day-0 PnP utknie w stanie `Error` w połowie konfiguracji?',
          a: 'Nie zostawiaj pół-skonfigurowanego przełącznika: uruchom **PnP Reset** w Catalyst Center (poprawiając szablon), wejdź po konsoli, wykonaj `write erase` + `delete vlan.dat` + `reload` i wykonaj czysty ponowny Claim.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Oddzielenie bezpiecznego Day-0 Bootstrap od profili Day-1 Provisioning',
        objectives: ['Symulowany BOM nowego oddziału (`C9200`/`C9300`)'],
        steps: [
          'Zweryfikuj wzorcowy szablon Day-0 sprawdzając, że `Loopback0` i uplink stoją PRZED blokadami zarządzania.',
          'Ułóż w kolejności 4 zależności Claim (`Serial Match -> Golden Image -> Day-0 Preview -> Claim`).',
          'Udokumentuj kroki wycofania PnP Reset przy błędzie `Partial Onboarding`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. catc-templates-velocity-vs-jinja2-syntax-variables
  // =========================================================================
  regTopic(
    'cisco',
    'catc-templates-velocity-vs-jinja2-syntax-variables',
    {
      title: 'Інженерія Template Editor: Apache Velocity (VTL) проти Jinja2, валідація змінних і пастки циклів',
      designBrief:
        'Пишіть надійні шаблони Day-N у Catalyst Center на Jinja2 й Apache Velocity VTL із жорсткою валідацією вводу, захисними умовами та уникненням пастки числових імен у Velocity.',
      overview:
        '**Template Editor** у Catalyst Center підтримує два рушії: сучасний **Jinja2** (`{{ var }}`, `{% if %}`, `{% for %}`) і застарілий **Apache Velocity (VTL)** (`$var`, `#if()`, `#foreach()`). Розуміння, коли обирати Jinja2, чому Velocity ламається на змінних із цифр (`$1vlan`), як **Source-Bound Variables** тягнуть дані з інвентарю та як ставити перевірки порожніх полів, рятує від битих конфігів.',
      keyConcepts: [
        {
          term: 'Правила вибору Jinja2 проти Apache Velocity (VTL)',
          detail: 'Обирайте **Jinja2** для всіх нових шаблонів Day-0/Day-N завдяки фільтрам (`| default()`) і сумісності з Python/Ansible. **Velocity** лишайте лише для підтримки спадкових шаблонів `#foreach`, памʼятаючи, що в VTL **змінні мусять починатися з літери (ніколи з цифри)**.'
        },
        {
          term: 'Користувацький ввід проти привʼязки до інвентарю (Bound Variables)',
          detail: 'Задавайте регулярні вирази й діапазони для змінних або **привʼязуйте їх напряму до БД Catalyst Center** (`__device.hostname`, `interface.portName`), щоб уникнути людських опечаток.'
        },
        {
          term: 'Обовʼязкова перевірка невизначених / порожніх значень',
          detail: 'Завжди огортайте опційні блоки в `{% if voice_vlan is defined and voice_vlan %}`, щоб пусте значення не згенерувало обрізану команду `switchport voice vlan ` на 400 світчах!'
        }
      ],
      architectureDetails: [
        'Інтерактивні команди: для запитів із підтвердженням у VTL/Jinja2 існують `#INTERACTIVE` / `<IQ>` / `<R>`, проте краще уникати їх через неінтерактивні прапорці IOS-XE.',
        'Безпека циклів по інтерфейсах: обмежуйте `{% for %}` явною перевіркою ролі (`if "GigabitEthernet" in intf.portName and intf.isUplink == false`), щоб стандартизація edge-портів НІКОЛИ не чіпала аплинки `TenGigE`/`TwentyFiveGigE`!',
        'Передумова та ризик: ніколи не редагуйте активну зафіксовану версію шаблону всліпу — зміна однієї умови впливає на всі привʼязані Network Profiles.',
        'Детермінований відкат: кожен Commit у Template Editor нумерується послідовно (`v1 -> v2 -> v3`); порівняйте дифи, поверніть чисту версію (`v2`) і перегляньте Preview перед повторним розгортанням.'
      ],
      cliTitles: [
        'Продакшн-шаблон Jinja2 для стандартизації Access + Voice портів (із захистом аплинків!)',
        'Еквівалент на Apache Velocity (VTL) і застереження щодо назв змінних'
      ],
      expected:
        'Simulated evidence: цикли `{% for intf in access_ports %}` у Jinja2 безпечно налаштовують VLAN і Voice VLAN на портах доступу, виключаючи транки та аплинки Port-Channel.',
      comparisonTable: {
        title: 'Jinja2 проти Apache Velocity (VTL) у Catalyst Center',
        headers: ['Вимір', 'Рушій Jinja2', 'Apache Velocity (VTL)'],
        rows: [
          ['**Синтаксис**', '`{{ var }}`, `{% if %}`, `{% for %}`', '`$var`, `#if()`, `#foreach()`'],
          ['**Імена змінних**', 'Ідентифікатори Python (літера / `_`)', 'Суворо з латинської літери (`a-zA-Z`); цифри ламають парсер!'],
          ['**Фільтри та дефолти**', 'Багаті фільтри (`default()`, `upper`, `trim`)', 'Базові рядкові хелпери Java (`#if` громіздкий для null)'],
          ['**Стандарт вибору**', '**Основний стандарт для 2.3.7.x / 3.x**', 'Лише підтримка легасі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Шаблон Velocity падає на `Simulate` із нерозпізнаним токеном `$1_vlan`',
          causes: ['Apache Velocity категорично забороняє імена змінних, що починаються з цифри (`$1_vlan`, `$2nd_dns`).'],
          resolution: ['Перейменуйте змінну так, щоб починалася з літери (`$primaryVlan`, `$secondaryDns`), або перенесіть шаблон на Jinja2.']
        },
        {
          symptom: 'Шаблон стандартизації портів доступу в Будівлі 4 вимкнув аплинк ядра `TenGigabitEthernet1/1/1`!',
          causes: ['Цикл `{% for %}` не мав фільтра, що відрізняє `ACCESS` порти від `TRUNK`/`UPLINK` в обʼєкті інтерфейсів.'],
          resolution: ['Фільтруйте явно по `role == "ACCESS"` І перевіряйте **Template Preview (`Simulation`)** на реальному пристрої Будівлі 4 перед пушем!']
        }
      ],
      interviewQA: [
        {
          q: 'Що обрати для нових шаблонів у Catalyst Center 2.3.7/3.x — Jinja2 чи Apache Velocity, і яка синтаксична пастка є у Velocity?',
          a: 'B1-B2: Обирайте Jinja2 через Python-синтаксис і фільтри; у Velocity змінні не можна починати з цифри. Детальніше рівня Senior: Jinja2 дає фільтри `default()`, контроль пробілів і єдність з Ansible/Python. Velocity (`VTL`) видає помилки розбору при назвах на кшталт `$1vlan`, тому обовʼязкові жорсткі правила іменування та Simulation до деплою.',
          difficulty: 'Senior'
        },
        {
          q: 'Як гарантувати, що цикл Jinja2 для опису й `portfast` на 48-портовому світчі ніколи не зачепить аплинк-транки?',
          a: 'Не перебирайте сирі `interfaces` наосліп: додавайте явну умову `if port.role == "ACCESS"` (чи виключення `Te|Hu|Twe|Po`) І перевіряйте згенерований CLI у Preview.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому змінні шаблонів варто привʼязувати до Inventory/Site Bindings разом із regex-перевіркою?',
          a: 'Привʼязка до атрибутів інвентарю прибирає ручні опечатки копіпасту, а regex відсіює биті формати IP/VLAN до початку SSH-сесії.',
          difficulty: 'Senior'
        },
        {
          q: 'Що трапиться операційно, якщо опційна змінна (`voice_vlan`) без захисту `{% if voice_vlan %}` лишиться порожньою?',
          a: 'Jinja2 згенерує обрізаний рядок (`switchport voice vlan `), що викличе `% Incomplete command` на IOS-XE і переведе пристрій у Partial Execution / Non-Compliant.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація Simulation Preview у Jinja2 і правил перевірки змінних',
        objectives: ['Фрагмент Jinja2 для портів доступу + фікстура змінних пристрою'],
        steps: [
          'Простежте, як `{% if port.role == "ACCESS" %}` безпечно минає аплинки `Po1`/`Twe1/1/1`.',
          'Перевірте кейс порожнього `voice_vlan` (`null`/`""`), довівши, що умова прибирає битий рядок CLI.',
          'Порівняйте пастку `$1vlan` у Velocity зі стандартом `vlan_primary`.'
        ]
      }
    },
    {
      title: 'Inżynieria Template Editor: Apache Velocity (VTL) vs Jinja2, walidacja zmiennych i pułapki pętli',
      designBrief:
        'Twórz niezawodne szablony Day-N w Catalyst Center w Jinja2 oraz Apache Velocity VTL z twardą walidacją wejścia, warunkami ochronnymi i unikaniem pułapki zmiennych cyfrowych w Velocity.',
      overview:
        '**Template Editor** wspiera dwa silniki: nowoczesny **Jinja2** (`{{ var }}`, `{% if %}`, `{% for %}`) oraz starszy **Apache Velocity (VTL)** (`$var`, `#if()`, `#foreach()`). Wiedza, kiedy wybrać Jinja2, dlaczego Velocity sypie się na zmiennych od cyfry (`$1vlan`), jak **Source-Bound Variables** pobierają atrybuty z inwentarza i jak zabezpieczać puste pola, chroni przed wdrożeniem uszkodzonego CLI.',
      keyConcepts: [
        {
          term: 'Zasady wyboru Jinja2 vs Apache Velocity (VTL)',
          detail: 'Wybieraj **Jinja2** dla wszystkich nowych szablonów Day-0/Day-N — składnia znana z Pythona/Ansible, filtry `| default()`. **Velocity** zostawiaj wyłącznie dla starszych szablonów `#foreach`, pilnując zasady VTL, że **zmienne MUSZĄ zaczynać się od litery (nigdy cyfry)**.'
        },
        {
          term: 'Ręczne dane wejściowe vs powiązanie z inwentarzem (Bound Variables)',
          detail: 'Nakładaj maski regex/zakresy lub **wiąż zmienne wprost z bazą Catalyst Center** (`__device.hostname`, `interface.portName`), eliminując pomyłki przy wpisywaniu IP i nazw.'
        },
        {
          term: 'Obowiązkowe strażniki wartości pustych / niezdefiniowanych',
          detail: 'Zawsze otaczaj opcjonalne bloki warunkiem `{% if voice_vlan is defined and voice_vlan %}`, aby brak parametru nie wygenerował uciętej linii `switchport voice vlan ` na 400 przełącznikach!'
        }
      ],
      architectureDetails: [
        'Polecenia interaktywne: VTL/Jinja2 używają dyrektyw `#INTERACTIVE` / `<IQ>` / `<R>`, ale lepiej unikać dialogów stosując nieinteraktywne flagi IOS-XE.',
        'Bezpieczeństwo pętli po interfejsach: filtruj `{% for %}` jawnie rolą (`if "GigabitEthernet" in intf.portName and intf.isUplink == false`), aby standaryzacja portów brzegowych NIGDY nie dotknęła uplinków `TenGigE`/`TwentyFiveGigE`!',
        'Warunek wstępny i ryzyko: nigdy nie edytuj w ciemno zatwierdzonego szablonu podpiętego do produkcyjnych profili — zmiana jednego `#if`/`{% if %}` przechodzi na wszystkie przypisane lokalizacje.',
        'Deterministyczne wycofanie: Template Editor wersjonuje każdy Commit (`v1 -> v2 -> v3`); porównaj różnice, wróć do sprawdzonej rewizji (`v2`) i zweryfikuj Preview przed wdrożeniem.'
      ],
      cliTitles: [
        'Produkcyjny szablon Jinja2 dla standardu portów Access + Voice (z ochroną uplinków!)',
        'Odpowiednik Apache Velocity (VTL) oraz przestroga dotycząca nazw zmiennych'
      ],
      expected:
        'Simulated evidence: pętle `{% for intf in access_ports %}` w Jinja2 bezpiecznie konfigurują VLAN-y danych i głosu na brzegu, jawnie pomijając trunki i uplinki Port-Channel.',
      comparisonTable: {
        title: 'Jinja2 vs Apache Velocity (VTL) w Catalyst Center',
        headers: ['Wymiar', 'Silnik Jinja2', 'Apache Velocity (VTL)'],
        rows: [
          ['**Styl składni**', '`{{ var }}`, `{% if %}`, `{% for %}`', '`$var`, `#if()`, `#foreach()`'],
          ['**Nazewnictwo zmiennych**', 'Identyfikatory Pythona (litera / `_`)', 'Musi zaczynać się od litery (`a-zA-Z`); cyfry psują parser!'],
          ['**Filtry / wartości domyślne**', 'Bogate filtry (`default()`, `upper`, `trim`)', 'Ograniczone metody Java (`#if` z nullami bywa rozwlekły)'],
          ['**Zalecany standard**', '**Standard dla nowych wdrożeń 2.3.7.x / 3.x**', 'Tylko utrzymanie starszych szablonów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Szablon Velocity nie przechodzi kompilacji podczas `Simulate` z błędem tokenu `$1_vlan`',
          causes: ['Apache Velocity bezwzględnie zabrania nazw zmiennych zaczynających się od cyfry (`$1_vlan`, `$2nd_dns`).'],
          resolution: ['Zmień nazwę na zaczynającą się od litery (`$primaryVlan`, `$secondaryDns`) lub przepisz szablon na Jinja2.']
        },
        {
          symptom: 'Szablon standaryzacji portów dostępowych w Budynku 4 wyłączył uplink rdzeniowy `TenGigabitEthernet1/1/1`!',
          causes: ['Pętla `{% for %}` nie filtrowała `role == "ACCESS"` przeciwko portom `TRUNK`/`UPLINK`.'],
          resolution: ['Filtruj jawnie po liście portów lub `role == "ACCESS"` ORAZ sprawdzaj **Template Preview (`Simulation`)** na konkretnym urządzeniu przed wdrożeniem!']
        }
      ],
      interviewQA: [
        {
          q: 'Czy do nowych szablonów w Catalyst Center 2.3.7/3.x wybierzesz Jinja2 czy Apache Velocity, i jaka pułapka składniowa czyha w Velocity?',
          a: 'B1-B2: Wybierz Jinja2 ze względu na składnię Pythona i filtry; w Velocity nazwy zmiennych nie mogą zaczynać się od cyfry. Szczegóły Senior: Jinja2 zapewnia filtry `default()`, kontrolę białych znaków i spójność z Ansible. Velocity (`VTL`) rzuca błędy przy identyfikatorach typu `$1vlan`, wymagając rygoru nazewnictwa i symulacji przed wdrożeniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zagwarantujesz, że pętla Jinja2 aktualizująca opisy i `portfast` na 48-portowym przełączniku nigdy nie ruszy trunków uplink?',
          a: 'Nie iteruj po surowym `interfaces`: wymuszaj jawny warunek (`if port.role == "ACCESS"` lub wykluczenia `Te|Hu|Twe|Po`) ORAZ sprawdzaj wyrenderowany CLI na obowiązkowym podglądzie Preview.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zmienne szablonów warto powiązać z atrybutami inwentarza wraz z walidacją regex?',
          a: 'Wiązanie z inwentarzem eliminuje błędy ręcznego przepisywania IP czy nazw, a walidacja regex odrzuca złe wartości jeszcze przed połączeniem SSH z urządzeniem.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie operacyjnie, gdy opcjonalna zmienna (`voice_vlan`) pozbawiona warunku `{% if voice_vlan %}` pozostanie pusta?',
          a: 'Jinja2 wygeneruje ułomną linię (`switchport voice vlan `), powodując błąd parsera IOS-XE (`% Incomplete command`) i zostawiając przełącznik w stanie Partial Execution / Non-Compliant.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja Simulation Preview w Jinja2 i reguł poprawności zmiennych',
        objectives: ['Szablon Jinja2 dla portów dostępowych + fikstura zmiennych urządzenia'],
        steps: [
          'Prześledź, jak `{% if port.role == "ACCESS" %}` bezpiecznie omija uplinki `Po1`/`Twe1/1/1`.',
          'Przetestuj pusty `voice_vlan` (`null`/`""`), potwierdzając pominięcie błędnej linii CLI.',
          'Zestaw pułapkę `$1vlan` w Velocity ze standardem nazewnictwa `vlan_primary`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. catc-composite-templates-preview-drift-rollback
  // =========================================================================
  regTopic(
    'cisco',
    'catc-composite-templates-preview-drift-rollback',
    {
      title: 'Композитні шаблони, версіонування, Configuration Preview, часткове виконання та відкат',
      designBrief:
        'Складіть модульні Composite Templates у безпечному порядку (`NTP -> Syslog -> SNMP -> Cleanup`), перевіряйте індивідуальний Preview CLI, враховуйте часткове виконання IOS-XE і виконуйте детермінований відкат.',
      overview:
        'Монолітні 500-рядкові шаблони не масштабуються на 50 різних майданчиків. Будуйте **невеликі модульні шаблони** (`Tpl-NTP`, `Tpl-Syslog`, `Tpl-SNMPv3`, `Tpl-Cleanup`), поєднані в **Composite Templates**! Критично: Configuration **Preview** (покращений у `2.3.7+`) потрібно перевіряти до запуску, оскільки IOS-XE виконує команди построково і при помилці на рядку 15 рядки 1–14 вже лишаються в робочій конфігурації!',
      keyConcepts: [
        {
          term: 'Порядок модулів у Composite Template (`Sequence Order`)',
          detail: 'Задавайте чітку чергу: Крок 1 — VLAN -> Крок 2 — нові SNMPv3/NTP -> Крок 3 — прибирання старого SNMPv2c (`Cleanup`). Модулі легко перевикористовувати між офісними та цеховими профілями!'
        },
        {
          term: 'Обовʼязковий Configuration Preview перед Deploy',
          detail: 'Preview рендерить ТОЧНІ команди IOS-XE для конкретного комутатора з підставленими змінними ДО натискання Deploy — ловлячи зайві `no`-команди чи порожні змінні без жодного ризику для трафіку.'
        },
        {
          term: 'Реалії часткового виконання (проти атомарного Junos `commit`)',
          detail: 'На відміну від Junos, стандартне розгортання CLI в Catalyst Center не має атомарного відкату всього файлу: якщо рядок 15 з 40 дав `% Invalid input`, рядки 1–14 УЖЕ працюють у `running-config`!'
        }
      ],
      architectureDetails: [
        'Винятки майданчиків через параметри: замість 12 копій шаблону NTP передавайте в єдиний версіонований шаблон змінну `ntp_list` або прапорець винятку.',
        'Дрейф наміру проти робочого стану: Compliance порівнює архіви з еталоном, відокремлюючи косметичне пересортування рядків від реальних несанкціонованих ручних змін (`Config Drift`).',
        'Передумова та ризик: НІКОЛИ не вмикайте сліпе «автовиправлення дрейфу конфігурацій» на 2 000 світчів — контролер без відома CAB затре аварійний фікс, зроблений уночі під час інциденту.',
        'Детермінований відкат: завжди знімайте **Configuration Archive (`copy run flash:pre-chg.cfg`)** ДО деплою; при частковому збої повертайте конфіг атомарно через `configure replace flash:pre-chg.cfg`!'
      ],
      cliTitles: [
        'Безпечне архівування і детермінований атомарний відкат (`configure replace`)',
        'Приклад модульної послідовності очищення у Composite Template'
      ],
      expected:
        'Simulated evidence: перевірка дифу в `Template Preview` + знімок `archive` забезпечують детермінований відкат `configure replace flash:...` за `<10 хв` при збої композитного пушу.',
      comparisonTable: {
        title: 'Атомарний Junos Commit проти построчного деплою шаблону IOS-XE',
        headers: ['Ситуація', 'Наслідок часткової помилки', 'Запобіжний контроль / відновлення'],
        rows: [
          ['**Рядок 14 із 30 дає `% Invalid input`**', 'Рядки 1–13 лишаються в `running-config` (`Partial Failure`)', 'Створити знімок `flash:` до змін -> виконати `configure replace ... force`'],
          ['**Неперевірена порожня змінна**', 'Може видалити ACL чи призначити невірний VLAN', 'Обовʼязковий огляд Config **Preview** + сканер забороненого CLI'],
          ['**Помилковий порядок Cleanup**', 'Знесення старого ACL/SNMP до налаштування нового -> втрата доступу!', 'Ставити модуль **Cleanup** ОСТАННІМ у Composite після перевірки нового доступу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Composite Template прибирання SNMPv2c і увімкнення SNMPv3 падає на 22-му рядку, залишаючи світч напівналаштованим',
          causes: ['Першим ішов `no snmp-server community OLD`, поки контролер сам опитував пристрій по SNMPv2c, АБО 22-й рядок відхилив парсер, лишивши рядки 1–21 активними!'],
          resolution: ['Завжди ставте **додавання нового** (SNMPv3/NTP/Syslog) ПЕРЕД модулем **Cleanup** (`no ...`), дивіться `Preview` і майте `flash:pre-chg.cfg` для миттєвого `configure replace`.']
        },
        {
          symptom: 'Світч щодня потрапляє у `Configuration Drift`, навіть після двох успішних застосувань Golden Template',
          causes: ['Локальний скрипт EEM змінює опис порту АБО IOS-XE нормалізує запис команд (розгортає маски/порядок) інакше за сирий текст шаблону.'],
          resolution: ['Порівняйте Expected проти Observed у Compliance diff та приведіть синтаксис шаблону до канонічного виводу `show running-config` в IOS-XE.']
        }
      ],
      interviewQA: [
        {
          q: 'Якщо 40-рядковий CLI-шаблон Catalyst Center падає із синтаксичною помилкою на 25-му рядку, у якому стані лишається Catalyst 9300?',
          a: 'B1-B2: Рядки 1–24 лишаються активними на світчі, бо стандартний IOS-XE виконує команди послідовно без повного авто-відкату. Детальніше рівня Senior: без явної логіки транзакцій частковий збій залишає перші 24 рядки в `running-config` і зупиняє 25–40 (`Partial Execution`). Саме тому потрібні перегляд Configuration Preview і попередній знімок на flash під `configure replace ... force`.',
          difficulty: 'Principal'
        },
        {
          q: 'У Composite Template міграції 2 000 світчів зі старого SNMPv2c/NTP на SNMPv3/новий NTP чому `Cleanup` мусить стояти останнім?',
          a: 'Видалення старого SNMP/ACL/AAA до перевірки працездатності нового SNMPv3/AAA здатне обірвати звʼязок із контролером посеред деплою. Правило: Додати нове -> Перевірити -> Прибрати старе останнім.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери рівня Senior не вмикають сліпе «авто-виправлення дрейфу конфігурації» у виробничих кампусах?',
          a: 'Термінові нічні фікси на світчах під час інцидентів ще не занесені в шаблони; автоматичний перезапис зітре аварійний обхідний шлях без CAB і миттєво повторить інцидент.',
          difficulty: 'Principal'
        },
        {
          q: 'Як версіонування в Template Editor допомагає при помилці в новому коміті шаблону?',
          a: 'Кожен Commit створює незмінну ревізію (`v1`, `v2`, `v3`) зі зручним порівнянням дифу, дозволяючи швидко переглянути зміни й відкотити активну версію до попередньої стабільної.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання відкату часткового виконання (`configure replace`) і черги Composite',
        objectives: ['Процедура архіву IOS-XE `configure replace`', 'Черга Composite Template'],
        steps: [
          'Перегляньте `show archive config differences` для точного контролю змін до і після.',
          'Побудуйте 4-етапну чергу Composite із розміщенням Cleanup в самому кінці.',
          'Перевірте кейс `comp-ntp-drift` у вкладці Compliance & Change (`Expected/Observed/Rollback`).'
        ]
      }
    },
    {
      title: 'Szablony kompozytowe, wersjonowanie, Configuration Preview, częściowe wykonanie i wycofanie',
      designBrief:
        'Łącz modułowe Composite Templates we właściwej kolejności (`NTP -> Syslog -> SNMP -> Cleanup`), analizuj Preview CLI dla każdego urządzenia, radź sobie z częściowym wykonaniem IOS-XE i stosuj deterministyczny rollback.',
      overview:
        'Monolityczne 500-liniowe szablony nie skalują się w 50 lokalizacjach. Projektuj **małe modułowe szablony** (`Tpl-NTP`, `Tpl-Syslog`, `Tpl-SNMPv3`, `Tpl-Cleanup`) spinane w **Composite Templates**! Kluczowe: **Configuration Preview** (ulepszony w `2.3.7+`) musi być sprawdzony przed wdrożeniem, ponieważ IOS-XE wykonuje linie sekwencyjnie i błąd w linii 15 pozostawia linie 1–14 aktywne w `running-config`!',
      keyConcepts: [
        {
          term: 'Kolejność modułów w Composite Template (`Sequence Order`)',
          detail: 'Ustalaj sztywną kolejność: Krok 1 VLAN-y -> Krok 2 nowe SNMPv3/NTP -> Krok 3 czyszczenie starego SNMPv2c (`Cleanup`). Moduły pozostają wielokrotnego użytku między profilami biur i fabryk!'
        },
        {
          term: 'Obowiązkowy Configuration Preview przed Deploy',
          detail: 'Preview renderuje DOKŁADNE komendy IOS-XE dla konkretnych przełączników przed wciśnięciem Deploy — wyłapując niezamierzone `no` lub puste zmienne bez ryzyka dla produkcji.'
        },
        {
          term: 'Częściowe wykonanie vs atomowy `commit` z Junos',
          detail: 'W odróżnieniu od Junos zwykłe wdrożenie CLI w Catalyst Center nie cofa automatycznie całego pliku: jeśli linia 15 z 40 rzuci `% Invalid input`, linie 1–14 SĄ JUŻ aktywne w `running-config`!'
        }
      ],
      architectureDetails: [
        'Wyjątki lokalizacyjne przez parametry: zamiast utrzymywać 12 osobnych szablonów NTP, przekazuj do jednego szablonu listę `ntp_list` lub flagę wyjątku.',
        'Dryf intencji vs stanu operacyjnego: Compliance porównuje archiwa ze wzorcem Golden, rozróżniając kosmetyczną kolejność linii od nieautoryzowanych ręcznych zmian (`Config Drift`).',
        'Warunek wstępny i ryzyko: NIGDY nie włączaj ślepego „auto-naprawiania dryfu” w 2 000 przełącznikach — nocna awaryjna poprawka wdrożona podczas incydentu zostanie nadpisana bez zgody CAB.',
        'Deterministyczne wycofanie: zawsze twórz migawkę **Configuration Archive (`copy run flash:pre-chg.cfg`)** PRZED wdrożeniem; przy częściowym błędzie cofnij atomowo przez `configure replace flash:pre-chg.cfg`!'
      ],
      cliTitles: [
        'Bezpieczna archiwizacja konfiguracji i deterministyczny rollback (`configure replace`)',
        'Przykład modułowej sekwencji porządkującej w Composite Template'
      ],
      expected:
        'Simulated evidence: przegląd różnic w `Template Preview` + migawka `archive` umożliwiają deterministyczny powrót przez `configure replace flash:...` w `<10 min` po nieudanym wdrożeniu kompozytowym.',
      comparisonTable: {
        title: 'Atomowy Junos Commit vs sekwencyjne wdrożenie IOS-XE',
        headers: ['Etap', 'Skutek błędu częściowego', 'Kontrola zapobiegawcza / wycofanie'],
        rows: [
          ['**Linia 14 z 30 rzuca `% Invalid input`**', 'Linie 1–13 zostają w `running-config` (`Partial Failure`)', 'Migawka `flash:` przed zmianą -> `configure replace ... force`'],
          ['**Niesprawdzona pusta zmienna**', 'Może usunąć ACL lub przypisać zły VLAN', 'Obowiązkowa inspekcja Config **Preview** + skaner zakazanych komend'],
          ['**Błędna kolejność Cleanup**', 'Kasuje stary ACL/SNMP przed nowym dostępem -> odcięcie!', 'Umieść moduł **Cleanup** NA KOŃCU Composite po sprawdzeniu nowego dostępu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Composite Template czyszczący SNMPv2c i włączający SNMPv3 zawodzi w linii 22, zostawiając przełączniki w pół-konfiguracji',
          causes: ['W pierwszej sekwencji poszło `no snmp-server community OLD`, gdy kontroler nadal odpytywał przez SNMPv2c, LUB linia 22 odrzuciła składnię w połowie pliku!'],
          resolution: ['Zawsze umieszczaj **dodawanie** nowych usług (SNMPv3/NTP/Syslog) PRZED modułem **Cleanup** (`no ...`), weryfikuj `Preview` i miej `flash:pre-chg.cfg` pod `configure replace`.']
        },
        {
          symptom: 'Przełącznik codziennie wpada w `Configuration Drift` mimo dwukrotnego wdrożenia Golden Template',
          causes: ['Lokalny skrypt EEM zmienia opisy portów ALBO IOS-XE formatuje maski/kolejność w `running-config` inaczej niż surowy tekst szablonu.'],
          resolution: ['Porównaj Expected vs Observed w Compliance diff i dopasuj składnię szablonu do kanonicznego wyjścia `show running-config` w IOS-XE.']
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli 40-liniowy szablon CLI Catalyst Center zawiedzie z błędem składni w linii 25, w jakim stanie zostaje Catalyst 9300?',
          a: 'B1-B2: Linie 1–24 pozostają aktywne na urządzeniu, bo IOS-XE aplikuje komendy linijka po linijce bez automatycznego wycofania. Szczegóły Senior: bez mechanizmu transakcyjnego częściowy błąd zostawia pierwsze 24 linie w `running-config` i przerywa 25–40 (`Partial Execution`). Dlatego kluczowe są Configuration Preview oraz zapisana migawka flash pod `configure replace ... force`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w Composite Template migrującym 2 000 przełączników ze starego SNMPv2c/NTP na SNMPv3/nowy NTP moduł `Cleanup` musi iść ostatni?',
          a: 'Usunięcie starego SNMP/ACL/AAA przed potwierdzeniem nowego dostępu grozi odcięciem kontrolera w trakcie zmiany. Zasada: Dodaj nowe -> Zweryfikuj -> Usuń stare na końcu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego doświadczeni inżynierowie unikają włączania bezobsługowego „auto-remediate config drift” w kampusach produkcyjnych?',
          a: 'Awaryjne obejścia wprowadzone ręcznie podczas incydentu nie trafiły jeszcze do szablonów; automatyczne nadpisanie bez CAB błyskawicznie przywróci awarię.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak wersjonowanie w Template Editor ułatwia reakcję na błąd w nowo zatwierdzonym szablonie?',
          a: 'Każdy Commit zapisuje niezmienną rewizję (`v1`, `v2`, `v3`) z porównaniem zmian obok siebie, co pozwala natychmiast wrócić do ostatniej sprawnej wersji szablonu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przećwiczenie rollbacku częściowego (`configure replace`) oraz kolejności Composite',
        objectives: ['Procedura archiwum IOS-XE `configure replace`', 'Kolejność Composite Template'],
        steps: [
          'Sprawdź `show archive config differences` potwierdzający różnicę przed i po zmianie.',
          'Prześledź 4-etapową sekwencję Composite trzymającą Cleanup jako ostatni krok.',
          'Zweryfikuj przypadek `comp-ntp-drift` w zakładce Compliance & Change (`Expected/Observed/Rollback`).'
        ]
      }
    }
  );

  // =========================================================================
  // 11. catc-templates-standardization-vlan-ntp-syslog-radius
  // =========================================================================
  regTopic(
    'cisco',
    'catc-templates-standardization-vlan-ntp-syslog-radius',
    {
      title: 'Стандартизовані шаблони: VLAN, NTP, Syslog, SNMPv3, RADIUS/IBNS2 і порти Access/Voice',
      designBrief:
        'Побудуйте повторювані Golden Templates для 50 сайтів: базу L2 VLAN, захищений NTP/Syslog/SNMPv3, залежності RADIUS/CoA, стандарти портів доступу й голосового VLAN та винятки для цехів.',
      overview:
        'Стандартизація 2 000 кампусних світчів прибирає «унікальні сніжинки» конфігів у 10 країнах. Модульні стандарти включають: **(1) Базові корпоративні VLAN**, **(2) NTP та Syslog із source Loopback0**, **(3) SNMPv3 AuthPriv + Mgmt ACL**, **(4) RADIUS/ISE з перевіркою спільного секрету CoA**, та **(5) Стандартизовані порти Access/Voice** з обережними прапорцями для промислових цехів OT.',
      keyConcepts: [
        {
          term: 'Залежності шаблонів RADIUS (`source-interface` + синхронізація ISE NAD)',
          detail: 'НІКОЛИ не деплойте новий `radius server` / `aaa` шаблон, доки `ip radius source-interface Loopback0` і спільний ключ точно не збігаються із записом Network Device у Cisco ISE!'
        },
        {
          term: 'Стандартизований профіль порту Access + Voice VLAN',
          detail: 'Поєднує `switchport mode access`, data і `switchport voice vlan`, `spanning-tree portfast`, `bpduguard enable`, `storm-control`, `ip dhcp snooping limit rate` та уніфікований опис (`CORP-EDGE`/`OT-CELL`).'
        },
        {
          term: 'Керовані винятки майданчиків (`is_ot_plant`, `has_voice`)',
          detail: 'Моделюйте особливості цехів через параметри (`enable_voice_vlan=false` у роботів/складів), а не через 10 роздвоєних копій одного шаблону!'
        }
      ],
      architectureDetails: [
        'Безпека створення VLAN: стандартизація VLAN ID (`110 Data`, `120 Voice`, `130 Guest`, `140 OT-PLC`) виключає чорні діри при динамічному призначенні VLAN від Cisco ISE.',
        'Гігієна вимкнення спадкових протоколів: видаляйте відкритий Telnet і SNMPv2c (`no transport input telnet`, `no snmp-server community public/private`) ЛИШЕ ПІСЛЯ тестування робочого SSHv2 та SNMPv3.',
        'Передумова та ризик: сліпе накидання `spanning-tree bpduguard enable` чи `portfast` на порти, до яких підключено невеликі цехові комутатори (`PLC/HMI`), миттєво переведе конвеєр у `err-disable`! Явно тегуйте OT-інтерфейси (`ot_edge=true`).',
        'Детермінований відкат: спочатку розгортайте на 1 тестовому світчі, документуйте межі `errdisable recovery cause bpduguard` і тримайте знімок `configure replace`.'
      ],
      cliTitles: [
        'Базовий стандарт Access, Voice VLAN та залежностей RADIUS (Jinja2 Preview)',
        'Передумови шаблонів RADIUS та CoA (збіг IP та секрету в Cisco ISE NAD)'
      ],
      expected:
        'Simulated evidence: стандартизований шаблон Day-N вирівнює VLAN, NTP, Syslog, SNMPv3 і привʼязки RADIUS/ISE у brownfield-шафах після перевірки Preview.',
      comparisonTable: {
        title: 'Стандартні модулі шаблонів і контроль винятків',
        headers: ['Модуль шаблону', 'Глобальний стандарт', 'Керований виняток майданчика'],
        rows: [
          ['**VLAN**', '110 Data, 120 Voice, 130 Guest, 140 OT', 'Додаткові локальні VLAN верстатів через цикл списку'],
          ['**NTP / Syslog**', 'Регіональний NTP + глобальний SIEM', 'Локальний заводський сервер NTP при втраті WAN'],
          ['**Порти доступу**', 'PortFast + BPDU Guard + Voice VLAN + 802.1X', 'Порти OT-комірок без Voice VLAN і перевірка промислових кілець перед BPDU Guard'],
          ['**RADIUS / AAA**', 'Регіональні ISE PSN + `source Loopback0`', 'Локальний виживаний PSN заводу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Стандартизований шаблон користувацьких портів миттєво перевів 4 порти робототехнічної комірки в `err-disable`',
          causes: ['До цих портів у цеху були підключені невеликі IE/некеровані міні-світчі, що шлють BPDU, а шаблон безумовно увімкнув `bpduguard enable`.'],
          resolution: ['Відновіть порт (`shutdown`/`no shutdown` після корекції ролі порту на міст-світч) та перевіряйте `role == "USER_EDGE"` у шаблонах доступу.']
        },
        {
          symptom: 'IP-телефони завантажуються в Data VLAN 110 без Voice VLAN 120 після стандартизації',
          causes: ['У шаблоні пропустили `switchport voice vlan 120` АБО вимкнули глобальний `lldp run`/`cdp run`.'],
          resolution: ['Додайте обидва параметри (`switchport voice vlan {{ voice_vlan }}` і `lldp run` + `cdp run`) у базові шаблони сайту.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому шаблон `RADIUS` у Catalyst Center обовʼязково звіряється з записами ISE NAD ПЕРЕД деплоєм на 50 майданчиків?',
          a: 'B1-B2: Якщо спільний секрет чи IP джерела не збігаються з Cisco ISE, 802.1X зламається скрізь. Детальніше рівня Senior: заміна `ip radius source-interface Loopback0` чи ключа CoA без дзеркальної зміни в Cisco ISE NAD породжує `Invalid Authenticator` і блокує UDP 1812/1700 CoA на всіх портах доступу.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка небезпечна різниця існує між застосуванням `spanning-tree bpduguard enable` в офісі проти промислового цеху OT?',
          a: 'В офісі до розетки вмикається ПК чи телефон; у цеху за розеткою часто стоять DIN-рейкові міні-світчі ПЛК, що законно шлють BPDU — сліпий BPDU Guard миттєво покладе лінію в `err-disable`.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо керувати відхиленнями через булеві змінні в ОДНОМУ шаблоні замість 10 окремих копій по країнах?',
          a: 'Дублікати шаблонів миттєво розʼїжджаються при першому ж оновленні Syslog чи шифрів; єдиний параметризований майстер-шаблон гарантує однакові оновлення безпеки для всіх 50 сайтів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка перевірка при видаленні Telnet і SNMPv2c гарантує, що ви не відріжете власне віддалене керування?',
          a: 'Спершу перевірте живі сесії SSHv2 (`transport input ssh`), SNMPv3 AuthPriv і дозволи `ACL_CATC_ONLY` на тестовому пристрої, і лише потім прибирайте `telnet` та старі community strings.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка Compliance Diff на відсутні NTP/Syslog та стандарти Voice/OT',
        objectives: ['Вкладка Compliance & Change (`comp-ntp-drift`) у `#/academy/catalyst-center`'],
        steps: [
          'Порівняйте Expected, Observed і Diff у сценарії `comp-ntp-drift`.',
          'Простежте, як `port.role` відділяє офісні порти з Voice VLAN від міжсвітчевих OT-ліній.',
          'Підтвердіть готовність детермінованого відкату (`configure replace`) до викатки.'
        ]
      }
    },
    {
      title: 'Standardowe szablony enterprise: VLAN, NTP, Syslog, SNMPv3, RADIUS/IBNS2 i porty Access/Voice',
      designBrief:
        'Zbuduj powtarzalne Golden Templates dla 50 lokalizacji: bazowe VLAN-y L2, utwardzony NTP/Syslog/SNMPv3, zależności RADIUS/CoA, profile portów Access/Voice oraz wyjątki dla fabryk OT.',
      overview:
        'Standaryzacja 2 000 przełączników eliminuje ręczne „płatki śniegu” w 10 krajach. Modułowe wzorce obejmują: **(1) Bazowe VLAN-y**, **(2) NTP i Syslog ze źródłem Loopback0**, **(3) SNMPv3 AuthPriv + Mgmt ACL**, **(4) RADIUS/ISE z weryfikacją klucza CoA** oraz **(5) Standardy portów Access/Voice** z bezpiecznymi flagami dla stref przemysłowych OT.',
      keyConcepts: [
        {
          term: 'Zależności szablonu RADIUS (`source-interface` + synchronizacja ISE NAD)',
          detail: 'NIGDY nie wdrażaj nowego `radius server` / `aaa` bez potwierdzenia, że `ip radius source-interface Loopback0` i klucz współdzielony zgadzają się w 100% z wpisem Network Device w Cisco ISE!'
        },
        {
          term: 'Standardowy profil portu Access + Voice VLAN',
          detail: 'Łączy `switchport mode access`, dane i `switchport voice vlan`, `spanning-tree portfast`, `bpduguard enable`, `storm-control`, `ip dhcp snooping limit rate` oraz spójny opis (`CORP-EDGE`/`OT-CELL`).'
        },
        {
          term: 'Kontrolowane flagi wyjątków (`is_ot_plant`, `has_voice`)',
          detail: 'Modeluj różnice zakładów przez parametry boolowskie (`enable_voice_vlan=false` na halach PLC/magazynach) zamiast tworzyć 10 osobnych kopii szablonu!'
        }
      ],
      architectureDetails: [
        'Higiena VLAN: jednolita baza VLAN ID (`110 Data`, `120 Voice`, `130 Guest`, `140 OT-PLC`) zapobiega czarnym dziurom przy dynamicznym przydzielaniu VLAN przez Cisco ISE.',
        'Bezpieczne wygaszanie starych protokołów: usuwaj otwarty Telnet i SNMPv2c (`no transport input telnet`, `no snmp-server community public/private`) DOPIERO PO potwierdzeniu działania SSHv2 i SNMPv3.',
        'Warunek wstępny i ryzyko: wdrożenie `spanning-tree bpduguard enable` lub `portfast` na portach podłączonych do małych przemysłowych switchy OT (`PLC/HMI`) natychmiast wprowadzi linię produkcyjną w `err-disable`! Taguj porty OT jawnie (`ot_edge=true`).',
        'Deterministyczne wycofanie: testuj najpierw na 1 przełączniku pilotażowym, utrzymuj udokumentowane `errdisable recovery` oraz migawkę `configure replace`.'
      ],
      cliTitles: [
        'Standardowy szablon bazowy Access, Voice VLAN i zależności RADIUS (Jinja2 Preview)',
        'Wymagania wstępne szablonów RADIUS i CoA (zgodność IP i klucza z Cisco ISE NAD)'
      ],
      expected:
        'Simulated evidence: ustandaryzowana baza Day-N wyrównuje VLAN-y, NTP, Syslog, SNMPv3 i powiązania RADIUS/ISE w istniejących szafach po kontroli diffu Preview.',
      comparisonTable: {
        title: 'Standardowe moduły szablonów i kontrola wyjątków',
        headers: ['Moduł szablonu', 'Globalny standard', 'Kontrolowany wyjątek oddziału'],
        rows: [
          ['**VLAN**', '110 Data, 120 Voice, 130 Guest, 140 OT', 'Dodatkowe VLAN-y starych maszyn podawane listą lokalną'],
          ['**NTP / Syslog**', 'Regionalny NTP + globalny SIEM', 'Lokalny serwer NTP w fabryce na wypadek izolacji WAN'],
          ['**Porty dostępowe**', 'PortFast + BPDU Guard + Voice VLAN + 802.1X', 'Komórki OT bez Voice VLAN + kontrola pierścieni przemysłowych przed BPDU Guard'],
          ['**RADIUS / AAA**', 'Regionalne węzły ISE PSN + `source Loopback0`', 'Lokalny zapasowy PSN w zakładzie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wdrożenie standardu portów końcowych wyłączyło w `err-disable` 4 porty celi zrobotyzowanej na hali',
          causes: ['Do portów wpięto przemysłowe przełączniki IE/niezarządzalne wysyłające BPDU, a szablon bezwarunkowo włączył `bpduguard enable`.'],
          resolution: ['Przywróć port (`shutdown`/`no shutdown` po zmianie roli łącza) i wymuszaj warunek `role == "USER_EDGE"` w szablonach dostępowych.']
        },
        {
          symptom: 'Telefony VoIP startują w Data VLAN 110 i nie dostają adresu głosowego po standaryzacji portów',
          causes: ['Szablon pominął `switchport voice vlan 120` LUB wyłączono globalnie `lldp run`/`cdp run`.'],
          resolution: ['Zapewnij zarówno `switchport voice vlan {{ voice_vlan }}`, jak i globalne `lldp run` oraz `cdp run` w szablonie lokalizacji.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego szablon `RADIUS` w Catalyst Center wymaga weryfikacji zgodności z wpisami ISE NAD PRZED wdrożeniem na 50 zakładach?',
          a: 'B1-B2: Jeśli klucz lub źródłowe IP nie zgadzają się z Cisco ISE, 802.1X przestaje działać wszędzie. Szczegóły Senior: zmiana `ip radius source-interface Loopback0` czy sekretu CoA bez równoległej zmiany NAD w ISE wywołuje `Invalid Authenticator` i blokuje ruch UDP 1812/1700 na wszystkich portach.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka groźna różnica dzieli wdrożenie `spanning-tree bpduguard enable` w biurze od hali produkcyjnej OT?',
          a: 'W biurze do gniazda podłącza się PC lub telefon; na produkcji często stoją małe switche na szynie DIN przy maszynach wysyłające legalne BPDU — ślepy BPDU Guard natychmiast zablokuje linię stanem `err-disable`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wyjątki należy modelować flagami w JEDNYM szablonie głównym zamiast utrzymywać 10 kopii krajowych?',
          a: 'Duplikaty krajowe szybko się rozjeżdżają przy aktualizacjach bezpieczeństwa; jeden parametryzowany wzorzec gwarantuje automatyczne dziedziczenie globalnych poprawek przy zachowaniu jawnych wyjątków.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka weryfikacja przy usuwaniu Telnetu i SNMPv2c chroni przed utratą zdalnego dostępu zarządzania?',
          a: 'Przetestuj aktywne sesje SSHv2 (`transport input ssh`), SNMPv3 AuthPriv oraz `ACL_CATC_ONLY` na przełączniku testowym ZANIM usuniesz `telnet` i stare ciągi community.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Analiza Compliance Diff dla braków NTP/Syslog oraz standardów Voice/OT',
        objectives: ['Zakładka Compliance & Change (`comp-ntp-drift`) w `#/academy/catalyst-center`'],
        steps: [
          'Zbadaj Expected, Observed i Diff w scenariuszu `comp-ntp-drift`.',
          'Prześledź, jak `port.role` oddziela porty biurowe z Voice VLAN od między-switchowych łączy OT.',
          'Potwierdź gotowość deterministycznego wycofania (`configure replace`) przed wdrożeniem.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. catc-pnp-brownfield-lan-automation-vs-discovery
  // =========================================================================
  regTopic(
    'cisco',
    'catc-pnp-brownfield-lan-automation-vs-discovery',
    {
      title: 'Greenfield LAN Automation і PnP проти Brownfield Discovery: сценарії нової філії та поглинутого заводу',
      designBrief:
        'Чітко обирайте між Single-Switch PnP, Greenfield LAN Automation (IS-IS routed underlay) і Brownfield Discovery для нових офісів та поглинутих виробничих майданчиків без стирання робочих конфігів.',
      overview:
        'Деталі фабрики LISP/VXLAN SD-Access належать наступній фазі, однак **провіжинінг у Catalyst Center** вимагає чітко розрізняти **PnP**, **LAN Automation** і **Brownfield Discovery**! Підключення нової чистої філії (`C9300` із коробок) кардинально відрізняється від інтеграції купленого заводу (`ACQ-OLDPLANT`) із живим STP, старими VLAN і працюючими верстатами.',
      keyConcepts: [
        {
          term: 'Звичайний PnP проти автоматизованого LAN Automation (IS-IS)',
          detail: '**Standard PnP** налаштовує незалежні світчі статичним Day-0 шаблоном (чудово для класичного L2/L3 доступу). **LAN Automation** бере насіннєві світчі (`Seed Switch`) + пул `LAN` і сама по PnP будує маршрутизований `/31` IS-IS андерлей на порожніх світчах!'
        },
        {
          term: 'Залізне правило Brownfield (лише Discovery для живих заводів)',
          detail: 'НІКОЛИ не запускайте LAN Automation чи PnP `write erase` на працюючому заводі! Поглинуті сайти заходять через Quarantine Discovery Area -> Бекапи -> поступова стандартизація Day-N.'
        },
        {
          term: 'Синхронізація WAN-виходу нової філії',
          detail: 'Перед тим як монтажники увімкнуть нові стеки доступу C9300, переконайтеся, що маршрутизатор C8300 має шлях до контролера та DHCP Option 43 / DNS `pnpserver`.'
        }
      ],
      architectureDetails: [
        'Пастка Seed-порту LAN Automation: якщо за цільовим портом Seed стоїть живий STP-світч або сторонній DHCP, LAN Automation провалиться або поламає звʼязок.',
        'Передумова та ризик: запуск LAN Automation на активному аплинку розподілу з живими виробничими VLAN переформатує транк на маршрутизований `/31` P2P інтерфейс і покладе трафік!',
        'Детермінований відкат: натисніть **Stop LAN Automation** після стабілізації, відновіть помилково перетворені Seed-порти з `flash:backup.cfg` або переведіть brownfield-сайт назад у пасивний Discovery.'
      ],
      cliTitles: [
        'Матриця рішень: нова філія Greenfield проти поглинутого заводу Brownfield',
        'Перевірка результату андерлею LAN Automation після зупинки (IOS-XE)'
      ],
      expected:
        'Simulated evidence: чітке розмежування механізмів тримає живі brownfield-заводи на Loopback0 Discovery і шаблонах Compliance, резервуючи LAN Automation/PnP суворо для чистих greenfield-побудов.',
      comparisonTable: {
        title: 'Вибір механізму онбордингу в Catalyst Center',
        headers: ['Механізм', 'Потрібен чистий світч?', 'Цільовий сценарій', 'Критична помилка використання'],
        rows: [
          ['**Standard PnP Claim**', 'Так (`write erase`)', 'Нові стеки/філії з Day-0 bootstrap', 'Day-0 вимкнув VLAN 1 до стабілізації маршруту'],
          ['**LAN Automation (Seed)**', 'Так (порожні світчі)', 'Новий кампус із маршрутизованим доступом (`IS-IS /31`)', 'Перетворює живі транки Seed на L3 P2P -> кладе старі VLAN!'],
          ['**SNMP/SSH Discovery**', 'Ні (живий brownfield)', 'Працюючі заводи й M&A (`ACQ`)', 'Сліпий пуш Switching Profiles до зняття бекапів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після натискання «Stop LAN Automation» 6 нових світчів доступу стали недосяжні',
          causes: ['Натиснули Stop до повного сходження IS-IS і Loopback0 на всіх хопах АБО вичерпався пул `/31`+`/32` у `LAN` IP pool.'],
          resolution: ['Виділяйте пул `LAN` із запасом (`>= 4x` лінків + loopback), чекайте явного статусу `Completed` у UI та `show isis neighbors` ПЕРЕД зупинкою LAN Automation.']
        },
        {
          symptom: 'Новий філіальний світч стоїть у картонній коробці підключений, але WAN-роутер не видав Option 43',
          causes: ['У пулі DHCP на маршрутизаторі забули `option 43 ascii` і внутрішній DNS не мав A-запису `pnpserver.<domain>`.'],
          resolution: ['Створіть глобальний запис DNS `pnpserver` у корпоративному DNS і додайте Option 43 у філіальні пули для бездоганного підхоплення PnP.']
        }
      ],
      interviewQA: [
        {
          q: 'Які механізми онбордингу Catalyst Center застосовуються для поглинутого живого заводу проти нової філії з нуля?',
          a: 'B1-B2: Для живого заводу — Discovery у карантинну зону, для чистих філій — Zero-Touch PnP. Детальніше рівня Senior: на живому заводі заборонені PnP-скидання і LAN Automation, бо вони вимагають чистих коробок і перетворюють порти Seed на `/31` IS-IS L3! Живі майданчики ідуть через Discovery у M&A Staging Area + бекапи, а чисті будівлі — через PnP або LAN Automation.',
          difficulty: 'Principal'
        },
        {
          q: 'Що трапиться, якщо пул `LAN` вичерпає підмережі `/31` посеред хвилі LAN Automation?',
          a: 'Решта нових світчів спершу отримають тимчасові IP по DHCP, але не зможуть сформувати P2P IS-IS лінки; треба безпечно зупинитися, додати неперетинний пул `LAN` і повторити запуск.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо архітектори створюють глобальний DNS-запис `pnpserver.<domain>`, навіть якщо скрізь прописують DHCP Option 43?',
          a: 'DNS `pnpserver` працює універсальним резервним механізмом щоразу, коли локальний DHCP-сервер (Windows/Infoblox/ISR) пропустив або помилився в синтаксисі Option 43.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому потрібно дочекатися підтвердження збіжності (`show isis neighbors`) перед натисканням **Stop** у LAN Automation?',
          a: 'Передчасна зупинка обриває незавершені Day-0 пуші чи оголошення Loopback0 у IS-IS, ізолюючи напівонборджені комутатори без SSH-доступу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Класифікація сценаріїв нової філії, Routed Seed і Brownfield заводу',
        objectives: ['3 синтетичні профілі онбордингу (нова філія C9300, чистий кампус на 20 шаф, поглинутий завод)'],
        steps: [
          'Привʼяжіть кожен профіль до PnP, LAN Automation або Quarantine Discovery.',
          'Порахуйте необхідну кількість `/31` P2P та `/32` Loopback IP у пулі `LAN` для двозвʼязного кампусу з 20 світчів (`>= 40 P2P /31 + 22 /32`).',
          'Перевірте подвійну відмовостійкість `option 43` і DNS `pnpserver`.'
        ]
      }
    },
    {
      title: 'Greenfield LAN Automation i PnP vs Brownfield Discovery: nowy oddział vs przejęta fabryka',
      designBrief:
        'Dobieraj deterministycznie między Single-Switch PnP, Greenfield LAN Automation (IS-IS routed underlay) i Brownfield Discovery w nowych biurach oraz przejmowanych zakładach bez niszczenia żywej sieci.',
      overview:
        'Szczegóły tkaniny LISP/VXLAN SD-Access należą do kolejnego etapu, ale **provisioning Catalyst Center** wymaga ścisłego rozróżnienia **PnP**, **LAN Automation** i **Brownfield Discovery**! Wdrożenie czystego nowego oddziału (`C9300` prosto z pudełek) różni się zasadniczo od przejętej fabryki (`ACQ-OLDPLANT`) z żywym STP, starymi VLAN-ami i maszynami produkcyjnymi.',
      keyConcepts: [
        {
          term: 'Standardowy PnP vs automatyczne LAN Automation (IS-IS)',
          detail: '**Standard PnP** konfiguruje niezależne przełączniki statycznym szablonem Day-0 (świetny dla tradycyjnego dostępu L2/L3). **LAN Automation** używa pary przełączników Seed (`Seed Switch`) + puli `LAN`, aby po PnP samoczynnie zbudować routing IS-IS `/31` na czystym dostępie!'
        },
        {
          term: 'Żelazna zasada Brownfield (tylko Discovery w działających zakładach)',
          detail: 'NIGDY nie uruchamiaj LAN Automation ani PnP `write erase` na działającej fabryce! Przejęte obiekty wchodzą przez Quarantine Discovery Area -> Kopie zapasowe -> stopniową standaryzację Day-N.'
        },
        {
          term: 'Synchronizacja wyjścia WAN nowego oddziału',
          detail: 'Zanim technicy podłączą nowe stosy dostępowe C9300, upewnij się, że router C8300 ma łączność zarządzania do kontrolera oraz skonfigurowane DHCP Option 43 / DNS `pnpserver`.'
        }
      ],
      architectureDetails: [
        'Pułapka portu Seed w LAN Automation: jeśli za portem Seed stoi działający switch STP lub obcy DHCP, LAN Automation nie zbuduje spójnego IS-IS.',
        'Warunek wstępny i ryzyko: odpalenie LAN Automation na aktywnym porcie dystrybucyjnym przenoszącym produkcyjne VLAN-y przekonwertuje trunk na routowane łącze P2P `/31`, przerywając ruch!',
        'Deterministyczne wycofanie: kliknij **Stop LAN Automation** po pełnej zbieżności, przywróć omyłkowo przełączone porty Seed z `flash:backup.cfg` lub zostaw zakład brownfield wyłącznie w pasywnym Discovery.'
      ],
      cliTitles: [
        'Macierz decyzyjna: nowy oddział Greenfield vs przejęta fabryka Brownfield',
        'Weryfikacja efektów podkładu LAN Automation po zatrzymaniu (IOS-XE)'
      ],
      expected:
        'Simulated evidence: wyraźny podział procesów utrzymuje zakłady brownfield w kontrolowanym Discovery po Loopback0 i Compliance, zostawiając LAN Automation/PnP wyłącznie dla czystych budów greenfield.',
      comparisonTable: {
        title: 'Dobór właściwego mechanizmu wdrażania w Catalyst Center',
        headers: ['Mechanizm', 'Wymaga czystego switcha?', 'Docelowe użycie', 'Krytyczne zagrożenie przy złym użyciu'],
        rows: [
          ['**Standard PnP Claim**', 'Tak (`write erase`)', 'Nowe przełączniki/stosy w oddziałach', 'Szablon Day-0 gasi VLAN 1 w trakcie sesji bootstrap'],
          ['**LAN Automation (Seed)**', 'Tak (czysty dostęp)', 'Nowy kampus z dostępem routowanym (`IS-IS /31`)', 'Konwertuje żywe trunki na Seed do L3 P2P -> odcina istniejące VLAN-y!'],
          ['**SNMP/SSH Discovery**', 'Nie (żywy brownfield)', 'Istniejące zakłady i przejęcia (`ACQ`)', 'Ślepe wypychanie Switching Profiles przed zrobieniem kopii zapasowych']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po kliknięciu „Stop LAN Automation” 6 nowych przełączników dostępowych straciło osiągalność',
          causes: ['Kliknięto Stop przed pełną zbieżnością IS-IS i Loopback0 na wszystkich skokach LUB pula `LAN` wyczerpała adresy `/31`+`/32` w połowie procesu.'],
          resolution: ['Wymiaruj pulę `LAN` z zapasem (`>= 4x` linki + loopbacki), czekaj na jawny status `Completed` w UI oraz `show isis neighbors` PRZED zatrzymaniem!']
        },
        {
          symptom: 'Nowy przełącznik w oddziale stoi wpięty do sieci, ale router WAN nie podał Option 43',
          causes: ['Pula DHCP na routerze oddziału pominęła `option 43 ascii`, a wewnętrzny DNS nie miał rekordu A `pnpserver.<domain>`.'],
          resolution: ['Dodaj globalny rekord DNS `pnpserver` w firmowym DNS oraz dopisz Option 43 w lokalnych pulach DHCP oddziałów.']
        }
      ],
      interviewQA: [
        {
          q: 'Które mechanizmy wdrożeniowe Catalyst Center zastosujesz dla świeżo przejętej fabryki, a które dla zupełnie nowego oddziału?',
          a: 'B1-B2: Discovery w strefie kwarantanny dla przejętej fabryki oraz Zero-Touch PnP dla czystego oddziału. Szczegóły Senior: w działającej fabryce nie wolno używać resetów PnP ani LAN Automation, bo wymagają czystych przełączników i zamieniają porty Seed w routowane `/31` IS-IS! Obiekty M&A wchodzą przez pasywne Discovery w Staging Area, a czyste lokalizacje przez PnP lub LAN Automation.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy pula `LAN` wyczerpie podsieci `/31` w połowie wykrywania LAN Automation?',
          a: 'Kolejne przełączniki pobiorą początkowe IP z DHCP, lecz nie zestawią łączy P2P IS-IS; należy bezpiecznie zatrzymać proces, przypisać dodatkową nienakładającą się pulę `LAN` i wznowić.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekci tworzą globalny rekord DNS `pnpserver.<domain>`, nawet gdy oddziały używają DHCP Option 43?',
          a: 'DNS `pnpserver` pełni rolę niezawodnego zapasowego mechanizmu za każdym razem, gdy lokalny serwer DHCP pominie lub przekręci ciąg Option 43.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przed kliknięciem **Stop** w LAN Automation trzeba sprawdzić zbieżność (`show isis neighbors`)?',
          a: 'Przedwczesne przerwanie zatrzymuje aktywne zadania Day-0 lub niedokończone rozgłaszanie Loopback0 w IS-IS — zostawiając przełączniki bez dostępu SSH.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Klasyfikacja planów dla nowego oddziału, Routed Seed i fabryki Brownfield',
        objectives: ['3 syntetyczne profile (nowy oddział C9300, zielony kampus 20 szaf, przejęta fabryka)'],
        steps: [
          'Przyporządkuj każdy scenariusz do PnP, LAN Automation lub Quarantine Discovery.',
          'Policz wymaganą liczbę podsieci `/31` P2P oraz `/32` Loopback w puli `LAN` dla kampusu 20 przełączników (`>= 40 P2P /31 + 22 /32`).',
          'Zweryfikuj podwójną ścieżkę startową `option 43` oraz DNS `pnpserver`.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. catc-topology-physical-vs-logical-abstraction
  // =========================================================================
  regTopic(
    'cisco',
    'catc-topology-physical-vs-logical-abstraction',
    {
      title: 'Анатомія топології: Physical проти Logical подання, StackWise, SVL, WLC та Port-Channel',
      designBrief:
        'Точно читайте графи CDP/LLDP/Port-Channel у Catalyst Center, перемикаючись між фізичними шасі та логічними абстракціями SVL/MEC без приховування відмов одного плеча.',
      overview:
        'Карта топології Catalyst Center зводить **CDP, LLDP, ARP/MAC, StackWise, SVL і EtherChannel (`Port-channel`)** по світчах, маршрутизаторах, WLC, AP та сторонніх фаєрволах. Пастка **згорнутого логічного вигляду (`Logical`)**: він малює ОДНУ красиву зелену лінію (`Po11`) між `DIST-SW03` та `ACC-SW11`, приховуючи те, що оптика Member-2 (`Te2/1/1`) давно погасла і шафа тримається на одному кабелі!',
      keyConcepts: [
        {
          term: 'Фізичний поінтерфейсний вигляд проти згорнутої логічної групи',
          detail: '**Logical View** групує агреговані канали (`Port-channel10`, SVL MEC) і стеки для огляду схеми. **Physical View** розгортає кожне шасі стеку (`Switch 1/2/3`) та окремі 10G/25G лінки (`Te1/1/1` Up проти `Te2/1/1` Down), потрібні для аудиту відмовостійкості!'
        },
        {
          term: 'Ролі протоколів виявлення (CDP проти LLDP проти CAPWAP)',
          detail: 'Пристрої Cisco обмінюються розширеним **CDP**, тоді як **LLDP** бачить сторонні світчі/фаєрволи/IP-телефони (`LLDP-MED`). Точки доступу відображаються логічно під WLC і фізично в конкретних PoE-портах комутатора.'
        },
        {
          term: 'Доказ фізичного рознесення аплинків (`Cross-Stack EtherChannel`)',
          detail: 'Розгортання фізичних звʼязків підтверджує, що 1-й аплинк іде з `Member 1` у Core A, а 2-й — з `Member 2` у Core B, ловлячи монтажну помилку «обидва аплинки в одному шасі»!'
        }
      ],
      architectureDetails: [
        'Валідація фізичної диверсифікації: двозвʼязний стек C9300 мусить розносити кабелі по різних фізичних членах стеку й різних шасі SVL; аудит у Physical View зупиняє SPOF ще до відмови БЖ.',
        'Мапінг PoE-портів AP: CDP/LLDP на портах доступу точно привʼязує точку доступу до порту `Gi2/0/48` і швидкості (`2.5G` mGig чи `1G`), миттєво локалізуючи збої живлення.',
        'Передумова та ризик: НІКОЛИ не плануйте апгрейд розподілу чи демонтаж кабелю лише по згорнутій логічній карті; спершу розгорніть учасників Port-Channel і виконайте `show etherchannel summary`!',
        'Детермінований відкат: Topology Explorer працює суворо на читання; виправлення фізичного кабельовання чи каналів потребує планового вікна.'
      ],
      cliTitles: [
        'Перевірка реальної фізичної диверсифікації за логічним Port-Channel (IOS-XE)',
        'Пряме завантаження графа фізичної топології через Catalyst Center API'
      ],
      expected:
        'Simulated evidence: кореляція `/topology/physical-topology` і `show lldp neighbors detail` точно відділяє фізичні лінки окремих членів стеку від логічних агрегацій Port-Channel.',
      comparisonTable: {
        title: 'Порівняння виглядів топології та ризиків, видимих лише в Physical View',
        headers: ['Архітектурний випадок', 'Згорнутий Logical View', 'Що відкриває Physical Member View'],
        rows: [
          ['**Деградований 2x10G MEC (`Po11`)**', 'Малює `Po11` зеленим Up/Up', '`Te1/1/1` Up + `Te2/1/1` **Down** -> нуль резервування!'],
          ['**Обидва аплинки на Stack Member 1**', 'Показує дві акуратні резервні лінії', 'Обидва `Te1/1/1` і `Te1/1/2` у Chassis 1 -> SPOF одного світча!'],
          ['**Пара SVL (`C9500-48Y4C`)**', 'Одна іконка Distribution Switch', 'Два окремі фізичні шасі, зʼєднані лінками SVL `Hu1/0/49,51` і DAD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перезавантаження одного комутатора розподілу відключає всю 3-модульну шафу, хоча на топології `Po11` був зеленим',
          causes: ['Логічний `Po11` тримався Up на 1 живому лінку, поки другий оптичний аплинк (`Te2/1/1`) давно лежав (`port-channel-member-loss`, прихований у логічному вигляді).'],
          resolution: ['Завжди перемикайтеся в **Physical Link View** і запускайте `show etherchannel summary`, перевіряючи статус `P` на КОЖНОМУ фізичному порту перед роботами на розподілі.']
        },
        {
          symptom: 'Світчі Cisco висять у повітрі відірваними від фаєрволів Palo Alto / Fortinet на схемі',
          causes: ['Сторонні фаєрволи не підтримують пропрієтарний CDP, а стандартний LLDP не увімкнено на їхніх інтерфейсах.'],
          resolution: ['Увімкніть симетричний **LLDP** на межових інтерфейсах Cisco та NGFW для коректної побудови L2-ребер у топології.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому згорнута логічна топологія в Catalyst Center може ввести в оману прямо перед перезавантаженням комутатора розподілу?',
          a: 'B1-B2: Агрегований канал світиться зеленим, навіть якщо половина фізичних кабелів у ньому вже обірвана. Детальніше рівня Senior: логічний EtherChannel (`Po11`) показує `Up` доки живий хоч один порт — маскуючи мертвий другий кабель (`Te2/1/1 Down`) або підключення обох волокон до одного члена стеку. Завжди дивіться Physical View і `show etherchannel summary`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому NGFW Palo Alto або світчі Aruba часто лишаються «односторонніми сусідами» чи відсутні на схемі без додаткових налаштувань?',
          a: 'Протокол CDP належить Cisco (сторонні пристрої його відкидають або не надсилають); увімкнення IEEE **LLDP** на обох кінцях межового лінку закриває пробіл топології.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку практичну користь для експлуатації дає кореляція CDP/LLDP між комутаторами доступу й точками Wi-Fi?',
          a: 'Вона показує точний фізичний порт PoE (`Gi2/0/48`) та узгоджену швидкість (`2.5G` mGig проти `1G`) кожної стельової AP — у рази прискорюючи пошук проблем кабелю чи живлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `labs/catc-topology-graph-builder/` або Topology Explorer автоматично доводять фізичну диверсифікацію?',
          a: 'Аналізатор графа перевіряє степінь звʼязності кожного логічного світча (`>= 2` незалежні батьківські вузли/шасі на повній швидкості) замість довіри до єдиного Port-Channel.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перемикання Physical/Logical і моделювання втрати лінку в Topology Explorer',
        objectives: ['Вкладка 4 (Topology Explorer) у `#/academy/catalyst-center`'],
        steps: [
          'Відкрийте топологію `PL-S01-MFG` і перемкніться між `Physical Chassis` і `Logical Device / Port-Channel`.',
          'Перегляньте підсвічені аномалії (`port-channel-member-loss`, `unexpected-link-speed`, `one-sided-neighbor`).',
          'Перейдіть у `DE-S07-RND` та імітуйте відмову `D3`, щоб довести ізоляцію однолінійного `ACC-LAB2`.'
        ]
      }
    },
    {
      title: 'Anatomia topologii: widok Physical vs Logical, StackWise, SVL, WLC i Port-Channel',
      designBrief:
        'Czytaj precyzyjnie grafy CDP/LLDP/Port-Channel w Catalyst Center, przełączając między widokiem fizycznych podwozi a logiczną abstrakcją SVL/MEC bez ukrywania awarii pojedynczego ramienia.',
      overview:
        'Mapa topologii Catalyst Center koreluje **CDP, LLDP, ARP/MAC, StackWise, SVL i EtherChannel (`Port-channel`)** na przełącznikach, routerach, WLC, AP i zaporach obcych. Pułapka **zwiniętego widoku logicznego (`Logical`)**: rysuje JEDNĄ zieloną linię (`Po11`) między `DIST-SW03` a `ACC-SW11`, ukrywając fakt, że światłowód Member-2 (`Te2/1/1`) zgasł dni temu i szafa wisi na jednym łączu!',
      keyConcepts: [
        {
          term: 'Widok fizyczny interfejsów vs zwinięta grupa logiczna',
          detail: '**Logical View** grupuje zagregowane kanały (`Port-channel10`, SVL MEC) i stosy dla czytelności makro. **Physical View** rozwija każdą obudowę (`Switch 1/2/3`) oraz pojedyncze łącza 10G/25G (`Te1/1/1` Up vs `Te2/1/1` Down) potrzebne w audytach redundancji!'
        },
        {
          term: 'Role protokołów wykrywania (CDP vs LLDP vs CAPWAP)',
          detail: 'Sprzęt Cisco wymienia **CDP**, natomiast **LLDP** odkrywa przełączniki obce, zapory i telefony VoIP (`LLDP-MED`). Punkty dostępowe wiszą logicznie pod WLC i fizycznie na konkretnych portach PoE przełącznika.'
        },
        {
          term: 'Dowód fizycznej dywersyfikacji (`Cross-Stack EtherChannel`)',
          detail: 'Rozwinięcie łączy fizycznych potwierdza, że 1. uplink wychodzi z `Member 1` do Core A, a 2. z `Member 2` do Core B — wyłapując błędy okablowania „oba kable w tym samym członku stosu”!'
        }
      ],
      architectureDetails: [
        'Walidacja dywersyfikacji fizycznej: 2-elementowy stos C9300 musi mieć łącza rozłożone na oba fizyczne członki i różne obudowy SVL; kontrola Physical View wyłapuje SPOF przed utratą PSU.',
        'Mapowanie portów PoE AP: CDP/LLDP precyzyjnie wiąże sufitowy AP z portem `Gi2/0/48` i prędkością (`2.5G` mGig vs `1G`), błyskawicznie wskazując awarię okablowania lub PoE.',
        'Warunek wstępny i ryzyko: NIGDY nie planuj aktualizacji dystrybucji ani wypięcia kabla wyłącznie na podstawie zwiniętej mapy logicznej; rozwiń członków Port-Channel i uruchom `show etherchannel summary`!',
        'Deterministyczne wycofanie: Topology Explorer służy wyłącznie do odczytu; naprawa okablowania czy agregacji wymaga zaplanowanego okna prac.'
      ],
      cliTitles: [
        'Sprawdzenie realnej dywersyfikacji fizycznej za logicznym Port-Channelem (IOS-XE)',
        'Pobranie grafu topologii fizycznej bezpośrednio przez Catalyst Center API'
      ],
      expected:
        'Simulated evidence: korelacja `/topology/physical-topology` i `show lldp neighbors detail` precyzyjnie oddziela fizyczne łącza członków stosu od logicznych wiązek Port-Channel.',
      comparisonTable: {
        title: 'Widoki topologii i ryzyka widoczne wyłącznie w Physical View',
        headers: ['Przypadek architektury', 'Zwinięty Logical View', 'Co ujawnia Physical Member View'],
        rows: [
          ['**Zdegradowany 2x10G MEC (`Po11`)**', 'Pokazuje zielony `Po11` Up/Up', '`Te1/1/1` Up + `Te2/1/1` **Down** -> zero redundancji!'],
          ['**Oba uplinki na Stack Member 1**', 'Pokazuje schludne dwie linie', 'Oba `Te1/1/1` i `Te1/1/2` na Chassis 1 -> pojedynczy punkt awarii!'],
          ['**Para SVL (`C9500-48Y4C`)**', 'Jedna ikona Distribution Switch', 'Dwie niezależne obudowy połączone linkami SVL `Hu1/0/49,51` i DAD']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Restart przełącznika dystrybucji odcina 3-elementową szafę, mimo że mapa pokazywała zielone `Po11`',
          causes: ['Logiczny `Po11` pozostawał Up na jednym ocalałym łączu, gdy drugi światłowód (`Te2/1/1`) spadł dni wcześniej (`port-channel-member-loss` ukryte w widoku logicznym).'],
          resolution: ['Zawsze przełączaj na **Physical Link View** oraz wykonuj `show etherchannel summary`, sprawdzając stan `P` każdego fizycznego portu przed pracami na dystrybucji.']
        },
        {
          symptom: 'Przełączniki Cisco wiszą niepołączone z zaporami Palo Alto / Fortinet na mapie topologii',
          causes: ['Zewnętrzni producenci wyłączają własnościowy CDP, a standardowy LLDP nie został włączony na interfejsach zapory.'],
          resolution: ['Włącz symetrycznie **LLDP** na stykach Cisco oraz NGFW, aby Catalyst Center spiął krawędzie warstwy 2.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zwinięty widok logiczny topologii w Catalyst Center potrafi wprowadzić w błąd tuż przed aktualizacją dystrybucji?',
          a: 'B1-B2: Zwinięty link pokazuje wiązkę jako zieloną nawet wtedy, gdy połowa fizycznych kabli padła. Szczegóły Senior: logiczny EtherChannel (`Po11`) zgłasza `Up` dopóki działa choćby jeden port — ukrywając martwy zapasowy światłowód (`Te2/1/1 Down`) lub podpięcie obu kabli do jednego członka stosu. Zawsze sprawdzaj Physical View i `show etherchannel summary`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zapory Palo Alto lub przełączniki Aruba często występują jako „jednostronni sąsiedzi” lub znikają bez konfiguracji?',
          a: 'Cisco CDP jest protokołem własnościowym (ignorowanym przez obcy sprzęt); symetryczne włączenie IEEE **LLDP** po obu stronach łącza domyka brakujące krawędzie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką wartość operacyjną daje korelacja CDP/LLDP między przełącznikami dostępowymi a punktami dostępowymi Wi-Fi?',
          a: 'Wskazuje dokładny fizyczny port PoE (`Gi2/0/48`) oraz wynegocjowaną prędkość (`2.5G` mGig vs `1G`) każdego AP — błyskawicznie zawężając diagnozę kabla czy PoE.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `labs/catc-topology-graph-builder/` lub Topology Explorer automatycznie udowadniają fizyczną dywersyfikację?',
          a: 'Badają stopień powiązań każdego logicznego przełącznika, potwierdzając uplinki do `>= 2` różnych urządzeń/obudów nadrzędnych przy pełnej prędkości zamiast liczenia samych Port-Channeli.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przełączanie Physical/Logical i symulacja utraty łącza w Topology Explorer',
        objectives: ['Zakładka 4 (Topology Explorer) w `#/academy/catalyst-center`'],
        steps: [
          'Otwórz topologię `PL-S01-MFG` i przełącz się między `Physical Chassis` a `Logical Device / Port-Channel`.',
          'Zbadaj wyróżnione anomalie (`port-channel-member-loss`, `unexpected-link-speed`, `one-sided-neighbor`).',
          'Przełącz się na `DE-S07-RND` i zasymuluj awarię `D3`, dowodząc odcięcia jednokablowego `ACC-LAB2`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. catc-topology-stale-lldp-duplicates-speed-anomalies
  // =========================================================================
  regTopic(
    'cisco',
    'catc-topology-stale-lldp-duplicates-speed-anomalies',
    {
      title: 'Аномалії топології: застарілі CDP/LLDP, дублікати імен, заміна стеку та падіння швидкості',
      designBrief:
        'Розпізнайте причини, через які автозбудовані карти брешуть (`180s` кеш CDP, відсутній LLDP, дублікати sysName, заміна модулів стеку, падіння до 100M) та автоматизуйте перевірку фактів.',
      overview:
        'Автоматичне виявлення CDP/LLDP неймовірно корисне, але **ніколи не дорівнює миттєвій живій фізиці на 100%**! Таймери кешу (`180s` CDP / `120s` LLDP) тримають «привидів» після перемикання патчкордів, M&A дублікати імен зливають два різні сайти на одному графі, а побита оптика тихо опускає лінк `1G` до **`100M`**, лишаючи іконку зеленою.',
      keyConcepts: [
        {
          term: 'Застарілий кеш сусідів (`180s CDP` / `120s LLDP`) і затримка синку',
          detail: 'Коли монтажник переставив AP на інший порт, старий інтерфейс тримає запис CDP до спливу 180s — І карта Catalyst Center лишає старе ребро до наступного циклу синхронізації!'
        },
        {
          term: 'Односторонні сусіди та вимкнений LLDP',
          detail: 'Якщо Світч A крутить CDP+LLDP, а Фаєрвол B ріже CDP чи тримає пасивний LLDP, на карті виникають розірвані асиметричні лінки.'
        },
        {
          term: 'Неочікувана швидкість лінку (`100M`/`1G` замість `10G`/`25G`)',
          detail: 'Брудний конектор або старий Cat5e знижує швидкість лінку — карта все одно показує зелений «Up», якщо явно не порівнювати `actual_mbps < expected_mbps`!'
        }
      ],
      architectureDetails: [
        'Колізія дублікатів hostname: як у M&A кейсі `DE-S07-RND`, два різні світчі з іменем `RND-SW-01` заплутують текстове співставлення CDP Device ID — суворо дотримуйте стандарту `CC-SSS-TYP-SWNN`.',
        'Заміна члена стеку: фізична заміна Member 2 залишає старі звʼязки до оновлення таблиць Physical Component через `Resync`.',
        'Передумова та ризик: ніколи не вимикайте «зайвий» порт, спираючись лише на кешовану топологію без живих `show cdp neighbors` та `show interfaces status`!',
        'Детермінований відкат: запустіть безпечний Inventory Resync і за потреби `clear cdp table` (відновлюється за ~60s) при аудиті застарілих звʼязків.'
      ],
      cliTitles: [
        'Жива CLI-верифікація аномалій карти топології (IOS-XE)',
        'Детектор неочікуваної швидкості лінків та «осиротілих» аплинків на Python'
      ],
      expected:
        'Simulated evidence: аудитор топології знаходить односторонні лінки LLDP, деградацію швидкості (`100M` на гігабітних транках) та застарілі сусідства перед початком робіт.',
      comparisonTable: {
        title: 'Вісім аномалій топології в навчальному стенді',
        headers: ['Тип аномалії', 'Чому авто-карта помиляється', 'Точна перевірка фактів'],
        rows: [
          ['**Stale CDP / LLDP**', 'Кеш 180s/120s + лаг опитування тримає старий порт після переносу', 'Дивитись зворотний відлік `Holdtime` + Resync'],
          ['**One-Sided Neighbor**', 'Фаєрвол ріже CDP; асиметричний LLDP', 'Увімкнути `lldp transmit/receive` симетрично на межі'],
          ['**Missing LLDP**', '`no lldp run` ховає не-Cisco телефони/світчі', 'Стандартизувати `lldp run` глобально в базових шаблонах'],
          ['**Duplicate Hostname**', 'Дві M&A шафи з `SW-01` плутають ребра', 'Звіряти серійники/FQDN + перейменувати за стандартом'],
          ['**Stack Replacement**', 'Заміна Member 2 тимчасово лишає старого привидного сусіда', '`show switch` + Inventory Resync на контролері'],
          ['**Port-Channel Loss**', 'Логічний канал зелений при 1 мертвому кабелі', 'Розгорнути фізичні лінки / `show etherchannel summary`'],
          ['**Missing Redundant Uplink**', 'Єдине волокно лише в Standby SVL', 'Аудит степеня вузла (`>= 2` різні батьки)'],
          ['**Unexpected Speed**', 'Битий кабель/SFP опустив 2.5G AP на 100M чи 10G на 1G', 'Порівнювати `actual_mbps < expected_mbps`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Схема показує точку `PL-S01-AP01` підключеною одночасно до `Gi1/0/22` І `Te2/0/48` після перекомутації',
          causes: ['Монтажник переставив патчкорд 60 секунд тому; `Gi1/0/22` ще тримає старий CDP-запис до завершення 180s TTL (`stale-cdp`), а знімок схопив момент переходу.'],
          resolution: ['Перевірте `show interfaces status` (`Gi1/0/22` вже `notconnect`), зачекайте 180s або зробіть `clear cdp table` (не перериває трафік) і оновіть Resync.']
        },
        {
          symptom: 'Цеховий світч `ACC-OT-35` світиться зеленим `up`, але HMI-панель гальмує при передачі відеоінспекції',
          causes: ['Пошкоджений патчкорд чи розʼєм узгодив **`100M`** замість `1G` (`unexpected-link-speed`), тоді як індикатор статусу лишився зеленим (`up`).'],
          resolution: ['Порівняйте `actual < expected` швидкість, перевірте оптичний DOM / мідь через TDR (`test cable-diagnostics tdr`) і замініть кабель чи SFP.']
        }
      ],
      interviewQA: [
        {
          q: 'Назвіть чотири конкретні причини, чому авто-відкрита топологія Catalyst Center не завжди точно відбиває фізичну реальність.',
          a: 'B1-B2: Старі кеші лишаються після перемикань, фаєрволи ріжуть один бік, дубльовані імена зливають пристрої, а бандли ховають згаслі кабелі. Детальніше рівня Senior: (1) таймери 180s CDP / 120s LLDP і лаг Resync (`stale-cdp`), (2) односторонній CDP/LLDP через фаєрволи, (3) згорнуті Port-Channels маскують мертву ногу, (4) дублікати імен у M&A або тихе падіння швидкості до `100M`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як по CLI IOS-XE визначити, чи запис CDP на порту є застарілим «привидом», чи живим сусідом?',
          a: 'Виконайте `show cdp neighbors` кілька разів за 65 секунд: активний сусід щохвилини скидає `Holdtime` назад до ~180s, а застарілий невпинно рахує до нуля.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому деградація швидкості (`10G -> 1G` чи `1G -> 100M`) не ловиться базовим моніторингом Up/Down?',
          a: 'Обидва боки коректно піднімають фізичний носій і статус `connected` на нижчій частоті — необхідна автоматична звірка `speed` проти `expected_bandwidth`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `labs/catc-topology-graph-builder/` відрізняє здорову резервовану шафу від одноплечої?',
          a: 'Скрипт перевіряє фізичне розгалуження сусідів кожного логічного світча, вимагаючи `>= 2` окремі батьківські пристрої з повною проєктною швидкістю.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення та виправлення 8 аномалій топології кампусу',
        objectives: ['Вкладка 4 у `#/academy/catalyst-center` (`PL-S01-MFG` і `DE-S07-RND`)'],
        steps: [
          'Перевірте на `PL-S01-MFG` лінк `L6` (падіння до `100M`) та `L5` (`port-channel-member-loss`).',
          'Проаналізуйте на `DE-S07-RND` колізію імен (`RND-SW-01`) та одиничний лінк `D3`.',
          'Протестуйте роботу `flag_topology_anomalies()`, що ловить і розриви, і деградацію швидкості.'
        ]
      }
    },
    {
      title: 'Anomalie topologii: nieaktualne CDP/LLDP, duplikaty nazw, wymiana stosu i spadki prędkości',
      designBrief:
        'Zidentyfikuj powody przekłamań map automatycznych (`180s` cache CDP, brak LLDP, zduplikowane nazwy, wymiana członków stosu, spadki do 100M) i zbuduj deterministyczną weryfikację.',
      overview:
        'Automatyczne wykrywanie CDP/LLDP jest bardzo pomocne, ale **nigdy nie zastępuje ślepo weryfikacji na żywo**! Czasy wygasania (`180s` CDP / `120s` LLDP) zostawiają duchy po przepięciu kabli, duplikaty nazw M&A zlewają osobne budynki, a brudny światłowód potrafi zbić `1G` do **`100M`** przy nadal zielonej ikonie połączenia.',
      keyConcepts: [
        {
          term: 'Nieaktualna pamięć sąsiadów (`180s CDP` / `120s LLDP`) i opóźnienie synchronizacji',
          detail: 'Po przepięciu AP na inny port stary interfejs trzyma wpis CDP aż do wygaśnięcia 180s — a mapa Catalyst Center utrzymuje stare połączenie aż do kolejnego cyklu Resync!'
        },
        {
          term: 'Jednostronni sąsiedzi i brak widoczności LLDP',
          detail: 'Gdy Przełącznik A wysyła CDP+LLDP, a Zapora B wycina CDP lub ma pasywny LLDP, topologia rysuje urwane asymetryczne krawędzie.'
        },
        {
          term: 'Nieoczekiwana prędkość łącza (`100M`/`1G` zamiast `10G`/`25G`)',
          detail: 'Uszkodzona skrętka lub złącze optyczne zaniża prędkość — mapa wciąż rysuje zieloną linię „connected”, jeśli jawnie nie audytujesz progów `actual_mbps < expected_mbps`!'
        }
      ],
      architectureDetails: [
        'Kolizja duplikatów nazw: jak w przypadku `DE-S07-RND`, dwa przełączniki o nazwie `RND-SW-01` mylą dopasowanie po Device ID — wymuszaj jednoznaczne nazewnictwo `CC-SSS-TYP-SWNN`.',
        'Wymiana członka stosu: fizyczna podmiana Member 2 zostawia przejściowo stare powiązania portów do czasu odświeżenia Physical Component przez `Resync`.',
        'Warunek wstępny i ryzyko: nigdy nie wyłączaj „nadmiarowego” łącza wyłącznie na bazie zbuforowanej mapy bez sprawdzenia na żywo `show cdp neighbors` i `show interfaces status`!',
        'Deterministyczne wycofanie: wywołaj bezpieczny Inventory Resync na sąsiadujących przełącznikach i przy audycie duchów użyj `clear cdp table` (odbudowuje się samoczynnie w ~60s).'
      ],
      cliTitles: [
        'Weryfikacja CLI na żywo wobec anomalii mapy topologii (IOS-XE)',
        'Detektor nieoczekiwanej prędkości łącza i pojedynczych uplinków w Pythonie'
      ],
      expected:
        'Simulated evidence: audytor topologii wychwytuje jednostronne łącza LLDP, spadki prędkości (`100M` na trunkach gigabitowych) oraz wygasające wpisy sąsiedztwa przed zmianami.',
      comparisonTable: {
        title: 'Osiem niezgodności wykrywania topologii w warsztacie',
        headers: ['Typ anomalii', 'Dlaczego automat się myli', 'Dokładna weryfikacja'],
        rows: [
          ['**Stale CDP / LLDP**', 'TTL 180s/120s + lag synchronizacji zostawia przeniesiony port', 'Sprawdź odliczanie `Holdtime` + wykonaj Resync'],
          ['**One-Sided Neighbor**', 'Zapora blokuje CDP; asymetryczny LLDP', 'Włącz symetrycznie `lldp transmit/receive` na styku'],
          ['**Missing LLDP**', 'Globalne `no lldp run` ukrywa telefony i sprzęt obcy', 'Ustandaryzuj `lldp run` globalnie w szablonach'],
          ['**Duplicate Hostname**', 'Dwie szafy M&A mają nazwę `SW-01` -> mieszanie węzłów', 'Porównaj numery seryjne/FQDN i ujednolić nazwy'],
          ['**Stack Replacement**', 'Podmieniony Member 2 trzyma chwilowo stare ślady', '`show switch` + Inventory Resync w kontrolerze'],
          ['**Port-Channel Loss**', 'Logiczna wiązka zielona mimo utraty 1 kabla', 'Rozwiń fizyczne porty / `show etherchannel summary`'],
          ['**Missing Redundant Uplink**', 'Pojedyncze włókno tylko do Standby SVL', 'Audyt stopnia wierzchołka (`>= 2` różnych rodziców)'],
          ['**Unexpected Speed**', 'Słaby kabel/wkładka zbiła AP 2.5G do 100M lub 10G do 1G', 'Porównaj `actual_mbps < expected_mbps` w audycie portów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Diagram pokazuje punkt `PL-S01-AP01` wpięty równocześnie do `Gi1/0/22` ORAZ `Te2/0/48` po pracach kablowych',
          causes: ['Technik przepiął kabel 60 sekund temu; `Gi1/0/22` utrzymuje jeszcze wpis CDP do wygaśnięcia 180s TTL (`stale-cdp`), a migawka złapała moment zmiany.'],
          resolution: ['Potwierdź w `show interfaces status`, że `Gi1/0/22` ma status `notconnect`, poczekaj 180s lub użyj `clear cdp table` bez wpływu na ruch i uruchom Resync.']
        },
        {
          symptom: 'Przełącznik `ACC-OT-35` świeci na zielono `up` w topologii, ale panel HMI tnie przy przesyle obrazu wizyjnego',
          causes: ['Uszkodzony patchcord lub końcówka wynegocjowała **`100M`** zamiast `1G` (`unexpected-link-speed`), zostawiając zielony status `up`.'],
          resolution: ['Audytuj prędkość (`actual < expected`), sprawdź optykę DOM lub kable przez TDR (`test cable-diagnostics tdr`) i wymień wkładkę lub przewód.']
        }
      ],
      interviewQA: [
        {
          q: 'Podaj cztery konkretne powody, dla których automatycznie odkryty diagram topologii w Catalyst Center nie zawsze odzwierciedla stan fizyczny.',
          a: 'B1-B2: Cache zostają po przepięciach, zapory ukrywają jedną stronę, duplikaty nazw zlewają urządzenia, a agregacje maskują zerwane kable. Szczegóły Senior: (1) czasy podtrzymania 180s CDP / 120s LLDP i opóźnienie Resync (`stale-cdp`), (2) asymetryczne CDP/LLDP na zaporach, (3) zwinięte Port-Channele z martwym łączem, (4) duplikaty nazw w M&A albo cichy spadek prędkości do `100M`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak po CLI IOS-XE sprawdzisz, czy wpis CDP na porcie jest starym duchem, czy aktywnie odświeżanym sąsiadem?',
          a: 'Wywołaj `show cdp neighbors` kilkakrotnie w ciągu 65 sekund: żywy sąsiad odnawia `Holdtime` do ~180s co 60s hello, natomiast duch stale odlicza w dół do 0s.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego spadek prędkości (`10G -> 1G` lub `1G -> 100M`) omija podstawowe monitorowanie Up/Down?',
          a: 'Oba końce zestawiają nośną i stan `connected` przy niższej przepływności — potrzebne jest automatyczne porównanie `speed` z `expected_bandwidth`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `labs/catc-topology-graph-builder/` odróżnia poprawnie redundantną szafę od szafy z pojedynczym uplinkiem?',
          a: 'Ocenia dywersyfikację fizyczną każdego logicznego przełącznika, wymagając łączy do `>= 2` różnych przełączników/obudów nadrzędnych przy pełnej prędkości zamiast liczenia samych Port-Channeli.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Wykrycie i korekta 8 anomalii odkrywania na grafach kampusu',
        objectives: ['Zakładka 4 w `#/academy/catalyst-center` (`PL-S01-MFG` i `DE-S07-RND`)'],
        steps: [
          'Zbadaj na `PL-S01-MFG` łącze `L6` (spadek do `100M`) oraz `L5` (`port-channel-member-loss`).',
          'Sprawdź w `DE-S07-RND` kolizję nazw (`RND-SW-01`) oraz osierocony link `D3`.',
          'Zweryfikuj logikę `flag_topology_anomalies()` wychwytującą zarówno zerwane łącza, jak i spadki prędkości.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. catc-evidence-compliance-scoring-rules
  // =========================================================================
  regTopic(
    'cisco',
    'catc-evidence-compliance-scoring-rules',
    {
      title: 'Доказовий Compliance мережі: прозорі правила оцінки, дифи Expected-vs-Observed і ворота змін',
      designBrief:
        'Відмовтесь від непрозорих довільних балів ризику, побудувавши доказовий скоринг Compliance за дрейфом конфігурації, EoL ПЗ, VLAN, бекапами, резервуванням та готовністю flash.',
      overview:
        'Управлінські оцінки нічого не варті, якщо ніхто не пояснить, **як вийшло `72 / 100` і чому світч заблокував вікно змін**! Інженерний Compliance базується на явних **перевірюваних інваріантах**: (1) Golden Intent проти Running Config, (2) збіг Golden SW, (3) життєвий цикл заліза, (4) свіжий бекап, (5) подвійні аплинки, (6) вільний flash `>= 2.5x`, (7) гігієна VLAN/описів — видаючи чіткий пакет Expected/Observed/Diff/Rollback на пристрій.',
      keyConcepts: [
        {
          term: 'Прозорий ваговий скоринг (без «чорної скриньки»)',
          detail: 'Задавайте відкриті штрафи (`score = 100 - sum(rule.weight)`): Config Drift `-20`, Unsupported SW `-20`, брак резерву `-15`, немає бекапу `-10`, брак flash `-10`, невідповідні VLAN `-10`, EoSW HW `-10`, без опису `-5` — у парі з жорсткими стоп-блокерами!'
        },
        {
          term: 'Усунення хибних спрацьовувань (Compliance False Positives)',
          detail: 'Хибні тривоги зʼявляються, коли правило падає через перестановку рядків, мітки часу чи інтерфейс `Null0`. Тримайте винятки та канонічний синтаксис IOS-XE у Golden-перевірках.'
        },
        {
          term: 'Передзмінний чеклист доказів (Expected -> Observed -> Impact -> Rollback)',
          detail: 'Ніколи не просіть схвалення CAB наосліп: додавайте Expected State, Observed Diff, радіус впливу, команду перевірки, див виправлення та детермінований відкат.'
        }
      ],
      architectureDetails: [
        'Тристоронній дрейф Intent / Running / Startup: `running-config` може відповідати еталону, поки `startup-config` не збережено або архів контролера застарів — перевіряйте і `show archive config differences`, і час архіву!',
        'Гігієна без хибних тривог: коли дашборд кричить на 1 500 світчів через пробіл у банері, команда вимикає алерти взагалі — фільтруйте пробіли й динамічні коментарі.',
        'Передумова та ризик: не знімайте в ручному режимі блокер `BLOCK_HIGH_RISK` (наприклад, на цеховому світчі без другого аплинку й без місця на `flash-3:`) заради квартальної статистики патчингу.',
        'Детермінований відкат: кожне виправлення Compliance мусить спочатку зняти `flash:pre-remediation.cfg` і після викатки підтвердити повернення оцінки вище `>= 85/100`.'
      ],
      cliTitles: [
        'Прозорі правила оцінки Compliance і логіка воріт (специфікація `catc-tools.js`)',
        'Усунення хибного спрацьовування Compliance (канонічний шаблон IOS-XE)'
      ],
      expected:
        'Simulated evidence: детермінований Python-двигун обчислює прозорий ваговий бал готовності (`40%` збір, `30%` flash/SWIM, `15%` HA, `15%` гігієна), блокуючи `Ready` на жорстких перешкодах.',
      comparisonTable: {
        title: 'Сигнал Compliance -> Операційна дія',
        headers: ['Виявлений факт', 'Штраф і вплив на ворота', 'Обовʼязкова дія оператора'],
        rows: [
          ['**Немає свіжого бекапу**', '`-10` + жорсткий блокер', 'Зняти архів конфігу / `copy run` перед БУДЬ-ЯКОЮ зміною!'],
          ['**Брак flash (`<2.5x`)**', '`-10` + жорсткий блокер', 'Виконати `install remove inactive` на всіх членах стеку'],
          ['**Одиночний аплинк (`Po1` деградував)**', '`-15` (`HOLD` / `BLOCK`)', 'Відновити подвійний аплинк до планового ребуту'],
          ['**Дрейф Golden Config (`NTP`)**', '`-20` (`HOLD_REMEDIATE`)', 'Переглянути див Expected vs Observed -> Preview -> стандартизувати']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Дашборд позначає 1 400 світчів `Non-Compliant` відразу після додавання правила SNMP/NTP, хоча конфіги ідентичні',
          causes: ['Правило звіряло сирий префікс `/24` чи коментарі `!` замість канонічного формату IOS-XE, або порівняло застарілий архів.'],
          resolution: ['Виконайте Resync архівів конфігурацій, перепишіть регулярки під точний вивід `show running-config` і виключіть динамічні рядки.']
        },
        {
          symptom: 'Критичний цеховий світч `MX-S40-MFG-SW15` просять оновити в обхід червоного прапорця попри малий flash (`1120 MB < 3100 MB`) та 1 лінк',
          causes: ['Менеджер дивився лише на середню оцінку по регіону замість обʼєктного стоп-блокера (`Score 40/100 BLOCK_HIGH_RISK`).'],
          resolution: ['Зафіксуйте жорстку політику воріт, яка забороняє `APPROVE` при flash `< 2.5x`, відсутньому бекапі або падінні плеча Po1.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому корпоративний Compliance Dashboard НЕ МОЖЕ рахувати загадковий рейтинг 0–100 без прозорих ваг правил?',
          a: 'B1-B2: Команда має чітко бачити, що саме зламано і що виправити перед вікном змін. Детальніше рівня Senior: непрозорий бал вбиває довіру CAB та інженерів; відкриті вагові штрафи в парі з жорсткими блокерами безпеки (немає бекапу, `<2.5x` flash, деградація HA) дають відтворюване рішення go/no-go.',
          difficulty: 'Principal'
        },
        {
          q: 'Що зазвичай викликає «хибне спрацьовування Compliance» на тисячах Catalyst-світчів після додавання нової перевірки?',
          a: 'Розбіжність між скороченням автора (`/24` чи порядок ACE) і канонічним збереженням у NVRAM IOS-XE, застарілі архіви до Resync або невідфільтровані динамічні рядки (`ntp clock-period`, сертифікати).',
          difficulty: 'Senior'
        },
        {
          q: 'Навіть якщо світч набрав `85 / 100` у загальному рейтингу, які дві одиничні передумови зобовʼязані примусово виставити `HOLD` перед SWIM чи шаблоном?',
          a: 'Відсутність перевіреного передзмінного бекапу конфігурації ТА брак вільного flash (`< 2.5x`) на будь-якому члені стеку — бо будь-яка з цих проблем робить просту помилку невідновною.',
          difficulty: 'Principal'
        },
        {
          q: 'Як вкладка 5 у `#/academy/catalyst-center` перевіряє правильність оцінки ризику змін?',
          a: 'Вкладка 5 виводить точну формулу штрафів поруч з Expected, Observed, Diff, Impact, Validation, Remediation і Rollback, оцінюючи рішення `APPROVE`, `HOLD` або `BLOCK`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка воріт змін Compliance в `#/academy/catalyst-center`',
        objectives: ['Вкладка 5 (Compliance & Change Dashboard) у `#/academy/catalyst-center`'],
        steps: [
          'Проаналізуйте `PL-S01-MFG-SW12` (`Score 70/100 HOLD_REMEDIATE_FIRST`) і перевірте ваги штрафів.',
          'Переключіться на `MX-S40-MFG-SW15` (`Score 40/100 BLOCK_HIGH_RISK`) та зафіксуйте блокери flash і Po1.',
          'Перевірте наявність команд валідації та детермінованого відкату перед схваленням змін.'
        ]
      }
    },
    {
      title: 'Dowodowy Compliance sieci: przejrzyste reguły punktacji, diffy Expected-vs-Observed i bramki zmian',
      designBrief:
        'Wyeliminuj arbitralne oceny ryzyka, budując oparty na dowodach scoring Compliance z dryfu konfiguracji, EoL OS, spójności VLAN, kopii zapasowych, redundancji i gotowości flash.',
      overview:
        'Wskaźniki zarządcze nie mają wartości, jeśli nikt nie potrafi wyjaśnić, **skąd wzięło się `72 / 100` i dlaczego switch zablokował zmianę**! Inżynierski Compliance bazuje na jawnych **weryfikowalnych niezmiennikach**: (1) Golden Config vs Running Config, (2) Golden SW, (3) cykl życia sprzętu, (4) aktualny backup, (5) podwójny uplink, (6) pamięć flash `>= 2.5x`, (7) higiena VLAN/opisów — dając przejrzysty zestaw Expected/Observed/Diff/Rollback.',
      keyConcepts: [
        {
          term: 'Przejrzysta punktacja ważona (zero czarnych skrzynek)',
          detail: 'Definiuj jawne kary (`score = 100 - sum(rule.weight)`): Config Drift `-20`, Unsupported SW `-20`, brak redundancji `-15`, brak kopii `-10`, mało flash `-10`, błędy VLAN `-10`, EoSW HW `-10`, brak opisu `-5` — wraz z twardymi blokadami!'
        },
        {
          term: 'Rozwiązywanie fałszywych alarmów Compliance (False Positives)',
          detail: 'Fałszywe alarmy powstają, gdy reguła potyka się o kolejność linii, znaczniki czasu lub puste interfejsy (`Null0`). Stosuj filtry wykluczeń i kanoniczną składnię IOS-XE we wzorcach Golden!'
        },
        {
          term: 'Przedzmianowa checklista dowodów (Expected -> Observed -> Impact -> Rollback)',
          detail: 'Nigdy nie proś CAB o zgodę w ciemno: dołączaj stan docelowy, obserwowaną różnicę, zasięg awarii, komendę weryfikacji, naprawę i deterministyczny plan powrotu.'
        }
      ],
      architectureDetails: [
        'Trójstronny dryf Intent / Running / Startup: `running-config` może być zgodny z wzorcem, lecz brak `write memory` lub nieaktualne archiwum w kontrolerze myli audyt — sprawdzaj `show archive config differences` i czas archiwum!',
        'Higiena przeciw ślepocie alarmowej: fałszywe alarmy na 1 500 switchach przez spację w banerze sprawiają, że zespół wyłącza powiadomienia — czyść parsery ze znaków białych.',
        'Warunek wstępny i ryzyko: nie omijaj ręcznie blokady `BLOCK_HIGH_RISK` (np. przełącznika fabrycznego z małym `flash-3:` i jednym łączem) wyłącznie pod kwartalne KPI łatania.',
        'Deterministyczne wycofanie: każda naprawa Compliance musi najpierw zapisać `flash:pre-remediation.cfg` i potwierdzić po zmianie powrót punktacji powyżej `>= 85/100`.'
      ],
      cliTitles: [
        'Przejrzysta punktacja Compliance i logika bramek (specyfikacja `catc-tools.js`)',
        'Naprawa fałszywego alarmu Compliance (kanoniczny wzorzec IOS-XE)'
      ],
      expected:
        'Simulated evidence: deterministyczny silnik Python wylicza przejrzystą gotowość (`40%` kolekcja, `30%` flash/SWIM, `15%` HA, `15%` higiena) i blokuje status `Ready` przy twardych przeszkodach.',
      comparisonTable: {
        title: 'Sygnał Compliance -> Reakcja operacyjna',
        headers: ['Wynik dowodowy', 'Kara i wpływ na bramkę', 'Wymagane działanie operatora'],
        rows: [
          ['**Brak świeżej kopii zapasowej**', '`-10` + twarda blokada', 'Wykonaj archiwum / `copy run` przed JAKĄKOLWIEK zmianą!'],
          ['**Mało pamięci flash (`<2.5x`)**', '`-10` + twarda blokada', 'Uruchom `install remove inactive` na wszystkich członkach stosu'],
          ['**Pojedynczy uplink (`Po1` zdegradowany)**', '`-15` (`HOLD` / `BLOCK`)', 'Przywróć oba łącza przed planowanym restartem'],
          ['**Dryf Golden Config (`NTP`)**', '`-20` (`HOLD_REMEDIATE`)', 'Sprawdź diff Expected vs Observed -> Preview -> ustandaryzuj']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dashboard oznacza 1 400 przełączników jako `Non-Compliant` od razu po dodaniu reguły SNMP/NTP mimo zgodnych konfiguracji',
          causes: ['Reguła szukała skróconej maski `/24` lub komentarzy `!` zamiast kanonicznego formatu IOS-XE albo porównała stare archiwum sprzed Resyncu.'],
          resolution: ['Wywołaj Resync archiwów konfiguracji, zapisz wyrażenia regularne w dokładnym formacie `show running-config` i wyklucz zmienne znaczniki czasu.']
        },
        {
          symptom: 'Krytyczny przełącznik halowy `MX-S40-MFG-SW15` otrzymał ręczne obejście mimo braku flash (`1120 MB < 3100 MB`) i utraty jednego uplinka',
          causes: ['Zespół patrzył na średni wynik regionu zamiast jednostkowej bramki dowodowej (`Score 40/100 BLOCK_HIGH_RISK`).'],
          resolution: ['Wymuś zautomatyzowaną bramkę blokującą `APPROVE`, gdy flash `< 2.5x`, brak kopii lub zdegradowane HA/Po1!']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Compliance Dashboard NIGDY nie powinien wyliczać arbitralnych punktów 0–100 bez jawnych wag reguł?',
          a: 'B1-B2: Zespół musi wiedzieć dokładnie, co zawiodło i co trzeba naprawić przed oknem zmian. Szczegóły Senior: czarna skrzynka niszczy zaufanie CAB i inżynierów; przejrzyste odliczenia połączone z twardymi blokadami bezpieczeństwa (brak kopii, `<2.5x` flash, zdegradowane HA) dają odtwarzalną decyzję go/no-go.',
          difficulty: 'Principal'
        },
        {
          q: 'Co zazwyczaj wywołuje „Compliance False Positive” na ponad 1 000 przełączników po dodaniu nowej reguły Golden?',
          a: 'Różnica między skróconą składnią autora (`/24` lub kolejność linii ACE) a kanonicznym zapisem w NVRAM IOS-XE, nieaktualne archiwa przed Resynkiem albo nieodfiltrowane linie dynamiczne (`ntp clock-period`, certyfikaty).',
          difficulty: 'Senior'
        },
        {
          q: 'Nawet jeśli przełącznik ma ogólny wynik `85 / 100`, jakie dwa pojedyncze braki muszą bezwzględnie wymusić `HOLD` przed zmianą SWIM czy szablonu?',
          a: 'Brak zweryfikowanej kopii zapasowej sprzed zmiany ORAZ za mało wolnego miejsca flash (`< 2.5x`) na dowolnym członku stosu — każda z tych luk zamienia drobny błąd w trudną awarię.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób zakładka 5 w `#/academy/catalyst-center` weryfikuje ocenę ryzyka zmiany?',
          a: 'Pokazuje dokładne odliczenia reguł obok rekordów Expected, Observed, Diff, Impact, Validation, Remediation i Rollback, sprawdzając decyzję `APPROVE` vs `HOLD` vs `BLOCK`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Ocena dowodowych bramek zmian Compliance w `#/academy/catalyst-center`',
        objectives: ['Zakładka 5 (Compliance & Change Dashboard) w `#/academy/catalyst-center`'],
        steps: [
          'Zbadaj `PL-S01-MFG-SW12` (`Score 70/100 HOLD_REMEDIATE_FIRST`) i sprawdź wagi potrąceń.',
          'Przełącz na `MX-S40-MFG-SW15` (`Score 40/100 BLOCK_HIGH_RISK`) i potwierdź blokady flash oraz Po1.',
          'Zweryfikuj komendy walidacji i deterministycznego wycofania przed wydaniem zgody na zmianę.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. catc-multisite-maintenance-collision-freeze
  // =========================================================================
  regTopic(
    'cisco',
    'catc-multisite-maintenance-collision-freeze',
    {
      title: 'Запобігання колізіям вікон на 50 сайтах, Change Freezes і міжкомандна координація',
      designBrief:
        'Не допускайте накладання робіт різних команд (наприклад, WAN/SD-WAN cutover одночасно з SWIM або оновленням Cisco ISE) у 50 локаціях через календарі заморозок і ITSM-ворота.',
      overview:
        'У масштабі 50 міжнародних майданчиків важкі збої рідко виникають від однієї помилки — найчастіше **дві команди незалежно зачіпають суміжні шари в одну годину**! Наприклад: команда WAN перезавантажує резервний C8300/фаєрвол у ЦОД о 01:00 UTC саме тоді, коли автоматизація кампусу запускає SWIM чи оновлення Cisco ISE PSN на залежному заводі. Запобігають цьому синхронізовані календарі заморозок і програмні перевірки перед виконанням.',
      keyConcepts: [
        {
          term: 'Матриця заборонених перетинів (Underlay + WAN + Identity + Controller)',
          detail: 'НІКОЛИ не накладайте: (1) SWIM доступу/розподілу + патчі регіональних ISE PSN, (2) пуш LAN-шаблонів на філії + перемикання WAN-каналу, (3) оновлення самого кластера Catalyst Center + будь-які автоматичні SWIM/PnP/GitOps задачі!'
        },
        {
          term: 'Календарі Change Freeze та графіків заводських змін',
          detail: 'Ведіть програмні JSON/ITSM чорні вікна (`MFG_SHIFT_FREEZE`, `QUARTER_END_FINANCE`, `DC_CORE_FREEZE`), які перевіряють пайплайни до відправки `POST`-мутацій.'
        },
        {
          term: 'Явне блокування пристрою / відкриті тікети змін',
          detail: 'Опитуйте відкриті зміни ServiceNow + чергу `/task` у Catalyst Center до старту хвилі, щоб два інженери не заливали шаблони на одну будівлю одночасно.'
        }
      ],
      architectureDetails: [
        'Дисципліна під час апгрейду контролера: на 2–4 години оновлення Catalyst Center переводьте ВСІ регіональні cron-задачі (PnP, SWIM, NetBox-пуші) у **Maintenance Freeze**, щоб уникнути шторму HTTP 503 та напівзавершених станів.',
        'Міжвендорне розведення на заводах (`Catalyst LAN` + `PAN-OS` + `Aruba/C9800`): розносьте роботи на різні ночі з 24-годинним прогрівом між шарами, щоб першопричина можливої деградації лишалася очевидною.',
        'Передумова та ризик: перевіряйте не лише глобальний корпоративний календар заморозок, а й локальні свята та змінні графіки в 10 країнах (свято в Німеччині — робочий день у Мексиці й Сінгапурі!).',
        'Детермінований відкат: тримайте власників суміжних CHG-тікетів на звʼязку під час суміжних глобальних вікон і зупиняйте черги SWIM/Provision за найменшого тривожного сигналу від WAN чи ISE.'
      ],
      cliTitles: [
        'Програмні ворота колізій вікон і Change Freeze на Python (3.11+)',
        'Чеклист міжшарової перевірки залежностей до старту вікна'
      ],
      expected:
        'Simulated evidence: програмні ITSM-ворота перевіряють регіональні вікна заморозки, паралельні ID обслуговування на сайті й залежності спільного ЦОД до затвердження заводської хвилі.',
      comparisonTable: {
        title: 'Небезпечні перетини робіт різних команд та безпечне рознесення',
        headers: ['Одночасне накладання (ЗАБОРОНЕНО)', 'Механізм комбінованого збою', 'Безпечне правило рознесення'],
        rows: [
          ['SWIM світчів + апгрейд ISE PSN', 'Світчі ребутяться й шлють 802.1X, поки ISE в перезапуску -> масовий блок цеху!', 'Розносити >= 24 год; перевіряти `Healthy` ISE перед SWIM'],
          ['Оновлення Catalyst Center + CI/CD шаблонів', 'CI/CD ловить `503` напівдорозі, лишаючи змішаний стан на філіях', 'Призупинити всі автоматичні пайплайни на час апгрейду кластера'],
          ['SWIM ядра кампусу + перемикання WAN фаєрвола', 'Два флапи керування маскують причину й перевантажують NOC', '1 рівень інфраструктури за ніч + чистий прогрів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі оновлені `C9300` у Чехії успішно піднялись на `17.12.4`, але 100% робочих станцій у цеху 25 хв мають `Auth-Fail`',
          causes: ['Команда безпеки проводила `Split Upgrade` патча Cisco ISE PSN рівно у тому самому вікні `02:00 UTC` — тож світчі масово запросили 802.1X при недоступних PSN!'],
          resolution: ['Інтегруйте міжкомандний календар заморозок та обовʼязкову функцію `evaluate_window_collision()`, що звіряє здоровʼя Cisco ISE й WAN перед відкриттям хвилі SWIM.']
        },
        {
          symptom: 'Нічний GitOps-скрипт частково накотив шаблони на 12 сайтів і впав з HTTP `503`',
          causes: ['Команда платформи розпочала апгрейд кластера Catalyst Center `2.3.7 -> 3.x` саме під час невідключеного нічного cron GitOps.'],
          resolution: ['Додайте прапорець Maintenance Mode / ворота ITSM-заморозки, що блокують запуск планових API-пайплайнів під час оновлень контролера.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому оновлення світчів через SWIM в одну ніч із патчем Cisco ISE PSN здатне покласти завод, навіть якщо обидві зміни самі по собі коректні?',
          a: 'B1-B2: Ребут світчів змушує всі кінцеві точки заново проходити 802.1X, що провалюється при перезавантаженні ISE. Детальніше рівня Senior: коли 40 комутаторів одночасно підіймаються після ребуту, сотні пристроїв скидають кешовані сесії та шлють лавину 802.1X/MAB-запитів; якщо регіональний PSN у цей момент перезавантажується, порти без наперед вивіреного Critical Auth блокують виробництво. Завжди розводьте шари мінімум на 24 години.',
          difficulty: 'Principal'
        },
        {
          q: 'Як локальні свята та змінні графіки в 10 країнах впливають на автоматизовані глобальні кампанії Catalyst Center?',
          a: 'Національне свято в Німеччині може бути звичайною цілодобовою зміною в Мексиці чи Сінгапурі, а квартальні фінансові заморозки закривають офіси, поки цехи працюють у вихідні — планувальник хвиль мусить звіряти по-сайтний календар.',
          difficulty: 'Senior'
        },
        {
          q: 'Які запобіжники мають спрацювати щодо зовнішньої API-автоматизації перед стартом оновлення самого контролера Catalyst Center?',
          a: 'Переведіть у паузу CI/CD GitOps-пайплайни шаблонів, синхронізацію NetBox і завдання авто-Claim PnP, щоб не ловити шторми HTTP 503 та частково незавершені операції протягом 2–4 год оновлення.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо посеред 3-сайтної кампанії SWIM стався обрив магістрального WAN-провайдера, яке рішення має прийняти NOC?',
          a: 'Миттєво зупинити нестартовані хвилі через Stop Condition, дати вже перезавантаженим вузлам стабілізуватися локально (`auto-abort-timer`/OOB-контроль) і перенести решту сайтів до відновлення резерву WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Контроль колізій вікон обслуговування та національних календарів',
        objectives: ['Оффлайн-фікстура відкритих змін ITSM (`evaluate_window_collision()`)'],
        steps: [
          'Запустіть `evaluate_window_collision()` і переконайтесь, що обслуговування `GLOBAL` ISE блокує старт заводського SWIM.',
          'Побудуйте багатошаровий графік, рознісши WAN, ISE, кластер Catalyst Center і кампусний SWIM.',
          'Зафіксуйте кроки аварійної зупинки й комунікаційного містка.'
        ]
      }
    },
    {
      title: 'Zapobieganie kolizjom prac w 50 lokalizacjach, Change Freezes i koordynacja międzyzespołowa',
      designBrief:
        'Zapobiegaj nakładaniu się zmian różnych zespołów (np. cięcie WAN/SD-WAN w tym samym czasie co SWIM Catalyst Center lub aktualizacja ISE) w 50 lokalizacjach za pomocą kalendarzy zamrożeń i bramek ITSM.',
      overview:
        'W skali 50 międzynarodowych zakładów poważne awarie rzadko wynikają z jednego błędu — najczęściej wybuchają, gdy **dwa zespoły dotykają zależnych warstw w tym samym oknie**! Przykład: zespół WAN restartuje zapasowy C8300/zaporę w DC o 01:00 UTC dokładnie wtedy, gdy automatyzacja kampusu odpala SWIM lub restart ISE PSN w zakładzie opartym na tym DC. Zapobiegają temu wspólne kalendarze zamrożeń i blokady przed wykonaniem.',
      keyConcepts: [
        {
          term: 'Macierz zakazanych kolizji (Underlay + WAN + Identity + Controller)',
          detail: 'NIGDY nie łącz równocześnie: (1) SWIM dostępu/dystrybucji + łatki regionalnych ISE PSN, (2) wdrożeń szablonów LAN oddziału + przełączeń łączy WAN, (3) aktualizacji samego klastra Catalyst Center + jakichkolwiek zadań SWIM/PnP/GitOps!'
        },
        {
          term: 'Blokady Change Freeze i kalendarze zmian fabrycznych',
          detail: 'Utrzymuj programowe okna zamrożeń (`MFG_SHIFT_FREEZE`, `QUARTER_END_FINANCE`, `DC_CORE_FREEZE`) sprawdzane automatycznie przed wysłaniem mutacji `POST`.'
        },
        {
          term: 'Jawna blokada urządzenia / aktywne bilety zmian',
          detail: 'Odpytuj aktywne zmiany ServiceNow oraz kolejkę `/task` Catalyst Center przed startem fali, aby dwóch inżynierów nie wpychało sprzecznych szablonów na ten sam budynek.'
        }
      ],
      architectureDetails: [
        'Dyscyplina podczas aktualizacji kontrolera: na czas 2–4-godzinnego upgrade’u Catalyst Center przełączaj WSZYSTKIE crony PnP/SWIM/NetBox w tryb **Paused / Maintenance Freeze**, aby uniknąć fal HTTP 503 i urwanych zadań.',
        'Rozdzielenie między dostawcami w fabrykach (`Catalyst LAN` + `PAN-OS` + `Aruba/C9800`): realizuj warstwy w osobne noce z minimum 24-godzinnym okresem stabilizacji, aby przyczyna ewentualnej regresji była jednoznaczna.',
        'Warunek wstępny i ryzyko: sprawdzaj zarówno globalny kalendarz korporacyjny, jak i lokalne święta czy grafiki zmianowe w 10 krajach (dzień wolny w Niemczech to pełna produkcja w Meksyku czy Singapurze!).',
        'Deterministyczne wycofanie: utrzymuj właścicieli równoległych zmian CHG na wspólnym moście komunikacyjnym i natychmiast wstrzymuj kolejki SWIM/Provision po każdym alarmie WAN lub ISE.'
      ],
      cliTitles: [
        'Programowa bramka kolizji okien serwisowych i zamrożeń w Pythonie (3.11+)',
        'Checklista weryfikacji zależności międzywarstwowych przed otwarciem okna'
      ],
      expected:
        'Simulated evidence: programowa bramka ITSM weryfikuje regionalne okna zamrożeń, otwarte ID zmian na lokalizacji oraz okna współdzielonego DC przed akceptacją fali fabrycznej.',
      comparisonTable: {
        title: 'Groźne kolizje prac międzyzespołowych i bezpieczna separacja',
        headers: ['Równoczesne nakładanie (ZAKAZANE)', 'Mechanizm złożonej awarii', 'Bezpieczna zasada rozdziału'],
        rows: [
          ['Fala SWIM + aktualizacja ISE PSN', 'Przełączniki po restarcie ślą 802.1X, gdy ISE restartuje usługi -> masowa blokada!', 'Odstęp >= 24 h; sprawdź `Healthy` ISE przed SWIM'],
          ['Upgrade Catalyst Center + zadania CI/CD szablonów', 'CI/CD dostaje `503` w połowie, zostawiając mieszany stan w oddziałach', 'Zatrzymaj zautomatyzowane potoki przed aktualizacją klastra'],
          ['SWIM rdzenia kampusu + przełączenie zapory WAN', 'Równoległe flapy utrudniają diagnozę i przeciążają NOC', '1 warstwa infrastruktury na okno + czysty okres stabilizacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie zaktualizowane `C9300` w Czechach wstały na `17.12.4`, lecz 100% stacji roboczych ma `Auth-Fail` przez 25 min',
          causes: ['Zespół bezpieczeństwa wykonywał `Split Upgrade` Cisco ISE PSN dokładnie w tym samym oknie `02:00 UTC` — przełączniki żądały 802.1X w trakcie restartu PSN!'],
          resolution: ['Wdróż wspólny kalendarz zamrożeń ITSM oraz bramkę `evaluate_window_collision()` sprawdzającą stan ISE i WAN przed każdą falą SWIM.']
        },
        {
          symptom: 'Nocny skrypt GitOps wdrożył częściowo szablony na 12 lokalizacji i przerwał z HTTP `503`',
          causes: ['Zespół platformy zaczął aktualizację klastra Catalyst Center `2.3.7 -> 3.x` w chwili uruchomienia niewyciszonego crona GitOps.'],
          resolution: ['Dodaj automatyczną flagę Maintenance Mode / bramkę ITSM blokującą zaplanowane potoki API przed pracami na kontrolerze.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego aktualizacja przełączników przez SWIM tej samej nocy co łatka Cisco ISE PSN potrafi unieruchomić zakład mimo poprawności obu prac osobno?',
          a: 'B1-B2: Restart przełączników zmusza wszystkie końcówki do ponownego uwierzytelnienia naraz, co zawodzi przy restarcie ISE. Szczegóły Senior: gdy 40 przełączników wstaje po SWIM, setki hostów zrzucają sesje i wysyłają falę zapytań 802.1X/MAB; niedostępny PSN blokuje porty pozbawione sprawdzonego Critical Auth. Zawsze rozdzielaj warstwy o min. 24 godziny.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak lokalne święta i zmiany produkcyjne w 10 krajach wpływają na globalne kampanie Catalyst Center?',
          a: 'Święto narodowe w Niemczech jest normalnym dniem zmianowym w Meksyku czy Singapurze, a zamrożenia końca kwartału blokują biura, gdy fabryki działają w weekendy — planer musi sprawdzać kalendarz per lokalizacja.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie zabezpieczenia muszą działać wobec zewnętrznej automatyzacji API przed startem aktualizacji samego klastra Catalyst Center?',
          a: 'Wstrzymaj potoki szablonów CI/CD GitOps, synchronizację NetBox i auto-claim PnP przed oknem klastra, aby klienci nie trafiali na HTTP 503 ani pół-ukończone zadania podczas 2–4-godzinnego upgrade’u.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy w trakcie 3-zakładowej kampanii SWIM wystąpi awaria operatora WAN, jaką decyzję powinien natychmiast podjąć NOC?',
          a: 'Natychmiast zatrzymać nierozpoczęte fale przez Stop Condition, pozwolić przełącznikom już w trakcie restartu ustabilizować się lokalnie (`auto-abort-timer`/OOB) i przełożyć kolejne lokalizacje do powrotu redundancji WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Egzekwowanie bramek kolizji okien serwisowych i kalendarzy krajowych',
        objectives: ['Fikstura otwartych zmian ITSM offline (`evaluate_window_collision()`)'],
        steps: [
          'Uruchom `evaluate_window_collision()` potwierdzając, że okno `GLOBAL` ISE blokuje start fabrycznego SWIM.',
          'Zbuduj wielowarstwowy harmonogram rozdzielający WAN, ISE, klaster Catalyst Center i kampusowy SWIM.',
          'Udokumentuj kroki awaryjnego przerwania i eskalacji na moście incydentowym.'
        ]
      }
    }
  );
})();
