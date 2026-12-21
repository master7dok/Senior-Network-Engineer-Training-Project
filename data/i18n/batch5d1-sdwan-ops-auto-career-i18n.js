// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Module 2 Localization (13 Topics: sdwan-ops-auto-career)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, JSON keys, Python/Terraform/Ansible identifiers, protocol names, RFCs, IP addresses & acronyms in English.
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
    'sdwan-ops-auto-career',
    {
      name: 'Експлуатація Day-2, автоматизація, міграція, TCO та лідерство рівня Principal',
      summary:
        'Матриці діагностики CLI, пошук відкидань QFP/packet-trace/FIA, Analytics і потокова телеметрія, кампанії оновлення 50 майданчиків, порядок оновлення від контролерів до граничних вузлів, процеси RMA, автоматизація через REST API/Python/Terraform/Ansible, міграція наявних мереж, розрахунок WAN TCO та захист архітектури рівня Principal.'
    },
    {
      name: 'Eksploatacja Day-2, automatyzacja, migracja, TCO i przywództwo Principal',
      summary:
        'Macierze diagnostyki CLI, analiza odrzuceń QFP/packet-trace/FIA, Analytics i telemetria strumieniowa, kampanie aktualizacji 50 lokalizacji, kolejność aktualizacji od kontrolerów do węzłów brzegowych, procedury RMA, automatyzacja REST API/Python/Terraform/Ansible, migracja sieci brownfield, rachunek TCO dla WAN oraz obrona architektury na poziomie Principal.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-ops-show-sdwan-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ops-show-sdwan-matrix',
    {
      title: 'Матриця експлуатаційної діагностики CLI — основні команди `show sdwan` за площинами й типами збоїв',
      designBrief:
        'Створіть відтворювану матрицю діагностики за площинами, яка прямо зіставляє кожний симптом Catalyst SD-WAN із точними командами `show sdwan` для базової мережі, керування, даних, OMP і політик.',
      overview:
        'Під час критичних збоїв WAN хаотичне перемикання між екранами GUI забирає дорогоцінні хвилини. Досвідчені інженери Catalyst SD-WAN діагностують несправності знизу вгору за **п’ятьма окремими площинами**: (1) **Underlay/Transport** (канали, IP-адреси, NAT, DNS), (2) **Control Plane** (DTLS/TLS до vBond/vSmart/vManage), (3) **OMP Plane** (префікси, TLOC, сервіси), (4) **Data Plane** (IPsec, BFD, AAR) і (5) **Policy/Application Plane** (DPI, DIA, ZBFW).',
      keyConcepts: [
        {
          term: 'Ізоляція площин знизу вгору',
          detail:
            'Ніколи не налагоджуйте маршрути OMP, якщо впали Control Connections; ніколи не шукайте причину в AAR steering, якщо нестабільні сеанси BFD. Спочатку ізолюйте найнижчу проблемну площину, щоб визначити першопричину за 5 хвилин.'
        },
        {
          term: 'Коди причин помилок',
          detail:
            'Команда `show sdwan control connections-history` розкриває точні коди причин відмов (`BID_NO_RESP`, `CERT_EXPIRED`, `SYS_IP_DUP`, `ERR_NAT_FAIL`, `ERR_AUTH`), перетворюючи нечіткі сповіщення про втрату зв’язку на конкретні завдання.'
        },
        {
          term: 'Ракурс Edge проти Controller',
          detail:
            'Завжди порівнюйте стан на *Edge* (`show sdwan omp routes`) зі станом на *Controller (vSmart)* (`show omp routes`), коли маршрути наявні на одному майданчику, але загадково зникають у віддалених філіях.'
        }
      ],
      architectureDetails: [
        {
          title: 'Зіставлення команд за 5 площинами',
          detail:
            'Underlay: `show ip interface brief`, `ping vrf 0`. Control: `show sdwan control connections`, `connections-history`. OMP: `show sdwan omp peers`, `omp tlocs`, `omp routes`. Data: `show sdwan bfd sessions`, `ipsec outbound-connections`. Policy: `show sdwan policy from-vsmart`, `app-route stats`.'
        },
        {
          title: 'Швидке фільтрування у виводі CLI',
          detail:
            'Використовуйте фільтри IOS-XE (`| include`, `| exclude`, `| count`) і `show sdwan running-config` на завантажених концентраторах із тисячами маршрутів, щоб потік тексту в терміналі не приховав проблемного вузла.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Надавайте перевагу командам лише для читання `show` перед увімкненням налагодження. **Ризик:** запуск необмежених команд `debug` на високопродуктивних концентраторах Catalyst 8500 різко навантажує CPU і може призвести до втрати пакетів підтримання BFD, поглиблюючи активний інцидент.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Діагностика лише для читання не несе жодного ризику відкату. Якщо під час інциденту збирається `admin-tech` (`request platform software sdwan admin-tech`), одразу збережіть архів у локальній bootflash або вивантажте на зовнішній сервер, щоб TAC міг зіставити журнали після відновлення.'
        }
      ],
      cliTitles: [
        'Шпаргалка швидкої перевірки стану за 5 площинами (Simulated evidence)',
        'Діагностика політик і Application-Aware Routing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): інженери послідовно перевіряють Control (`up`), OMP (`established`), BFD (`up` на всіх очікуваних транспортах), IPsec (кількість вихідних SA відповідає вузлам) та `app-route stats` (дотримання SLA щодо втрат, затримки та джитера).',
      troubleshooting: [
        {
          symptom: 'Команда `show sdwan control connections` безперервно показує для Validator стан `connect` / `BID_NO_RESP`',
          causes: [
            'Вищестоящий ISP або міжмережевий екран блокує порти UDP 12346-12446 для DTLS.',
            'Неправильне значення `organization-name`, застарілий запис DNS або відсутній маршрут за замовчуванням у VPN 0.'
          ],
          resolution: [
            'Перевірте `ping` і `traceroute` у VPN 0 до публічної IP-адреси Validator.',
            'Перегляньте `show sdwan control connections-history` і журнали сеансів міжмережевого екрана на предмет відкидання UDP 12346.'
          ]
        },
        {
          symptom: 'Control connections і OMP у стані UP, але філії не можуть передавати користувацький трафік між собою',
          causes: [
            'Symmetric NAT або міжмережевий екран блокує площину даних IPsec (UDP 12346/4500), попри дозвіл для площини керування.',
            'Сеанси BFD між філіями не піднімаються через чорну діру MTU або асиметричну маршрутизацію WAN.'
          ],
          resolution: [
            'Виконайте `show sdwan bfd sessions` та `show sdwan ipsec outbound-connections`, щоб перевірити SA площини даних.',
            'Протестуйте ping з прапорцем DF (`ping 192.0.2.2 size 1400 df-bit`) через транспортні інтерфейси для виявлення обрізання MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якого точного порядку 5 площин ви дотримуєтеся під час діагностики непрацюючої філії SD-WAN?',
          a: 'B1-B2: Починаємо знизу з інтернету та IP, далі перевіряємо з’єднання з контролерами, маршрути, тунелі та, зрештою, політики. Деталі Senior: Рухайтеся суворо знизу вгору: (1) Underlay/VPN 0 доступність і NAT, (2) Control Plane DTLS/TLS (`control connections`), (3) OMP (`omp peers`/`routes`), (4) Data Plane (`bfd sessions`/`ipsec`) і (5) Policy/AAR (`policy from-vsmart`/`app-route stats`). Зупинка на першій несправній площині суттєво скорочує MTTR.'
        },
        {
          q: 'Яка єдина команда розкриває точну причину, чому маршрутизатор перестав підключатися до контролерів?',
          a: 'B1-B2: Команда `show sdwan control connections-history` показує, чому розірвалося останнє з’єднання. Деталі Senior: На відміну від поточних таблиць з’єднань (які показують лише активні стани `up`/`connect`), `connections-history` зберігає мітки часу й точні коди відмов, як-от `CERT_EXPIRED`, `SYS_IP_DUP`, `ERR_NAT_FAIL` або `BID_NO_RESP`.'
        },
        {
          q: 'Як філія може мати справні з’єднання Control Plane до vSmart, але передавати НУЛЬ користувацького трафіку?',
          a: 'B1-B2: Керівне з’єднання працює, але сам шифрований тунель даних між філіями заблоковано. Деталі Senior: Керівні з’єднання DTLS/TLS установлюються лише з Controllers/Validators. Тунелі даних IPsec формуються безпосередньо точка-точка між TLOC філій (часто проходячи через інші прив’язки NAT або екрани ISP). Перевірка `show sdwan bfd sessions` та `ipsec outbound-connections` миттєво виявляє блокування площини даних.'
        },
        {
          q: 'Чому досвідчені інженери уникають запуску необмежених команд `debug` на промислових концентраторах Catalyst 8500?',
          a: 'B1-B2: Налагодження може перевантажити процесор маршрутизатора та розірвати справні тунелі. Деталі Senior: Високошвидкісні концентратори обробляють десятки тисяч пакетів за секунду. Нефільтрований вивід `debug` перевантажує CPU площини керування й консольні буфери, затримуючи таймери BFD/OMP. Натомість використовуйте точкові фільтри `show`, `packet-trace` та лічильники QFP.'
        }
      ],
      labExercise: {
        title: 'Створіть 1-сторінковий довідник тріажу NOC',
        objectives: [
          'Зіставити 5 типових симптомів збоїв із точними командами `show sdwan`.',
          'Задокументувати 6 кодів помилок `connections-history` та способи їх усунення.',
          'Визначити критерії ескалації до Cisco TAC зі збором `admin-tech`.'
        ],
        steps: [
          'Побудуйте таблицю зі стовпцями: Площина, Симптом, Основна команда CLI, Ознака справного виводу.',
          'Зіставте `CERT_EXPIRED`, `SYS_IP_DUP`, `ORG_MISMATCH` і `BID_NO_RESP` із кроками відновлення.',
          'Потренуйтеся аналізувати змодельовані виводи без здогадок через GUI.'
        ]
      }
    },
    {
      title: 'Macierz diagnostyki eksploatacyjnej CLI — podstawowe polecenia `show sdwan` według płaszczyzn i awarii',
      designBrief:
        'Utwórz powtarzalną macierz diagnostyczną według płaszczyzn, przypisującą każdemu objawowi Catalyst SD-WAN dokładne polecenia `show sdwan` dla sieci bazowej, sterowania, danych, OMP i polityk.',
      overview:
        'Podczas poważnych awarii WAN chaotyczne przełączanie się między ekranami GUI marnuje cenne minuty. Doświadczeni inżynierowie Catalyst SD-WAN diagnozują usterki oddolnie w **pięciu odrębnych płaszczyznach**: (1) **Underlay/Transport** (łącza, adresy IP, NAT, DNS), (2) **Control Plane** (DTLS/TLS do vBond/vSmart/vManage), (3) **OMP Plane** (prefiksy, TLOC, usługi), (4) **Data Plane** (IPsec, BFD, AAR) oraz (5) **Policy/Application Plane** (DPI, DIA, ZBFW).',
      keyConcepts: [
        {
          term: 'Oddolna izolacja płaszczyzn',
          detail:
            'Nigdy nie diagnozuj tras OMP, jeśli nie działają połączenia Control Connections; nigdy nie sprawdzaj kierowania AAR, jeśli sesje BFD niestabilnie falują. Najpierw wyizoluj najniższą wadliwą płaszczyznę, aby zidentyfikować przyczynę źródłową w ciągu 5 minut.'
        },
        {
          term: 'Kody przyczyn błędów',
          detail:
            'Polecenie `show sdwan control connections-history` ujawnia dokładne kody przyczyn awarii (`BID_NO_RESP`, `CERT_EXPIRED`, `SYS_IP_DUP`, `ERR_NAT_FAIL`, `ERR_AUTH`), zamieniając ogólne alerty o rozłączeniu w konkretne zgłoszenia.'
        },
        {
          term: 'Perspektywa Edge vs Controller',
          detail:
            'Zawsze porównuj widok *Edge* (`show sdwan omp routes`) z widokiem *Controller (vSmart)* (`show omp routes`), gdy trasy istnieją w jednej lokalizacji, ale znikają w zdalnych oddziałach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Mapowanie poleceń dla 5 płaszczyzn',
          detail:
            'Underlay: `show ip interface brief`, `ping vrf 0`. Control: `show sdwan control connections`, `connections-history`. OMP: `show sdwan omp peers`, `omp tlocs`, `omp routes`. Data: `show sdwan bfd sessions`, `ipsec outbound-connections`. Policy: `show sdwan policy from-vsmart`, `app-route stats`.'
        },
        {
          title: 'Szybkie filtrowanie w przekierowanym CLI',
          detail:
            'Stosuj filtry potokowe IOS-XE (`| include`, `| exclude`, `| count`) oraz `show sdwan running-config` na obciążonych koncentratorach z tysiącami tras, aby natłok wyjścia w terminalu nie przesłonił wadliwego węzła.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed włączeniem debugowania zawsze wybieraj polecenia tylko do odczytu `show`. **Ryzyko:** uruchomienie nieograniczonych poleceń `debug` na wysokowydajnych koncentratorach Catalyst 8500 gwałtownie obciąża CPU i może zrywać pakiety utrzymania BFD, pogarszając trwający incydent.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Diagnostyka tylko do odczytu nie wiąże się z żadnym ryzykiem wycofania zmian. Jeśli w trakcie incydentu zbierany jest pakiet `admin-tech` (`request platform software sdwan admin-tech`), natychmiast zapisz go w lokalnej pamięci bootflash lub poza urządzeniem, aby TAC mógł skorelować logi po przywróceniu usług.'
        }
      ],
      cliTitles: [
        'Ściągawka szybkiej kontroli stanu dla 5 płaszczyzn (Simulated evidence)',
        'Diagnostyka polityk i Application-Aware Routing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): inżynierowie przechodzą kolejno przez Control (`up`), OMP (`established`), BFD (`up` na oczekiwanych transportach), IPsec (liczba wychodzących SA zgodna z węzłami równorzędnymi) oraz `app-route stats` (weryfikacja zgodności SLA dla strat, opóźnień i jittera).',
      troubleshooting: [
        {
          symptom: 'Polecenie `show sdwan control connections` stale pokazuje dla Validator stan `connect` / `BID_NO_RESP`',
          causes: [
            'Nadrzędny ISP lub zapora blokuje porty UDP 12346-12446 dla DTLS.',
            'Nieprawidłowa wartość `organization-name`, nieaktualny rekord DNS lub brak trasy domyślnej w VPN 0.'
          ],
          resolution: [
            'Zweryfikuj `ping` i `traceroute` w VPN 0 do publicznego adresu IP Validatora.',
            'Sprawdź `show sdwan control connections-history` oraz logi sesji zapory pod kątem odrzucania UDP 12346.'
          ]
        },
        {
          symptom: 'Połączenia sterujące i OMP są w stanie UP, lecz oddziały nie przesyłają między sobą ruchu danych',
          causes: [
            'Symmetric NAT lub zapora blokuje płaszczyznę danych IPsec (UDP 12346/4500), mimo przepuszczania płaszczyzny sterowania.',
            'Sesje BFD między oddziałami nie działają z powodu czarnej dziury MTU lub asymetrycznego routingu WAN.'
          ],
          resolution: [
            'Uruchom `show sdwan bfd sessions` oraz `show sdwan ipsec outbound-connections`, aby zweryfikować SA płaszczyzny danych.',
            'Przetestuj ping z flagą DF (`ping 192.0.2.2 size 1400 df-bit`) na interfejsach transportowych w celu wykrycia przycinania MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakiej dokładnej kolejności 5 płaszczyzn przestrzegasz podczas diagnostyki niedziałającego oddziału SD-WAN?',
          a: 'B1-B2: Zaczynamy od dołu od internetu i IP, potem sprawdzamy połączenia z kontrolerami, trasy, tunele, a na końcu polityki. Szczegóły Senior: Postępuj ściśle oddolnie: (1) Underlay/VPN 0 osiągalność i NAT, (2) Control Plane DTLS/TLS (`control connections`), (3) OMP (`omp peers`/`routes`), (4) Data Plane (`bfd sessions`/`ipsec`) oraz (5) Policy/AAR (`policy from-vsmart`/`app-route stats`). Zatrzymanie się na pierwszej uszkodzonej płaszczyźnie radykalnie skraca MTTR.'
        },
        {
          q: 'Które pojedyncze polecenie ujawnia dokładny powód przerwania połączeń routera z kontrolerami?',
          a: 'B1-B2: `show sdwan control connections-history` pokazuje, dlaczego ostatnie połączenie zostało przerwane. Szczegóły Senior: W przeciwieństwie do bieżących tabel połączeń (pokazujących tylko aktualne stany `up`/`connect`), `connections-history` zachowuje znaczniki czasu i dokładne kody błędów, takie jak `CERT_EXPIRED`, `SYS_IP_DUP`, `ERR_NAT_FAIL` czy `BID_NO_RESP`.'
        },
        {
          q: 'Jak to możliwe, że oddział ma sprawne połączenia Control Plane do vSmart, ale nie przesyła ŻADNEGO ruchu użytkowników?',
          a: 'B1-B2: Połączenie sterujące działa, ale właściwy zaszyfrowany tunel danych między oddziałami jest zablokowany. Szczegóły Senior: Połączenia sterujące DTLS/TLS są zestawiane wyłącznie z Controllers/Validators. Tunele danych IPsec powstają bezpośrednio peer-to-peer między TLOC oddziałów (często przechodząc przez inne mapowania NAT lub zapory ISP). Sprawdzenie `show sdwan bfd sessions` i `ipsec outbound-connections` natychmiast wykrywa blokadę płaszczyzny danych.'
        },
        {
          q: 'Dlaczego doświadczeni inżynierowie unikają uruchamiania niefiltrowanych poleceń `debug` na produkcyjnych koncentratorach Catalyst 8500?',
          a: 'B1-B2: Debugowanie może przeciążyć procesor routera i zerwać sprawne tunele. Szczegóły Senior: Szybkie koncentratory przetwarzają dziesiątki tysięcy pakietów na sekundę. Niefiltrowane wyjście `debug` zalewa CPU płaszczyzny sterowania i bufory konsoli, opóźniając timery BFD/OMP. Zamiast tego stosuj celowane filtry `show`, `packet-trace` oraz liczniki QFP.'
        }
      ],
      labExercise: {
        title: 'Utwórz 1-stronicowy podręcznik triażu NOC',
        objectives: [
          'Przypisać 5 typowych objawów awarii do dokładnych poleceń `show sdwan`.',
          'Udokumentować 6 kodów błędów `connections-history` oraz sposoby naprawy.',
          'Zdefiniować kryteria eskalacji do Cisco TAC wraz ze zbiorem `admin-tech`.'
        ],
        steps: [
          'Zbuduj tabelę z kolumnami: Płaszczyzna, Objaw, Główne polecenie CLI, Wskaźnik poprawnego wyjścia.',
          'Przypisz kody `CERT_EXPIRED`, `SYS_IP_DUP`, `ORG_MISMATCH` i `BID_NO_RESP` do kroków naprawczych.',
          'Przećwicz analizę symulowanych wyników bez zgadywania w GUI.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. sdwan5d1-ops-packet-trace-fia
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ops-packet-trace-fia',
    {
      title: 'Діагностика пересилання пакетів — `show platform hardware qfp`, `packet-trace` і причини відкидання у FIA',
      designBrief:
        'Точно діагностуйте непомітне відкидання пакетів у площині даних на маршрутизаторах IOS-XE Catalyst 8000 SD-WAN за допомогою лічильників відкидання QFP, умовного `debug platform packet-trace` та аналізу Feature Invocation Array (FIA).',
      overview:
        'Коли маршрути виглядають коректними, а BFD перебуває у стані UP, але конкретні пакети застосунку зникають усередині маршрутизатора Catalyst 8000, звичайна команда `show ip route` не пояснить, *чому* ASIC пересилання відкинув пакет. Процесор **Quantum Flow Processor (QFP)** в IOS-XE надає **глобальні лічильники відкидання** та **умовний `packet-trace` із FIA**, показуючи точну функцію (ZBFW, NAT, IPS, App-Route, ACL, SD-WAN Policy або MTU), яка відкинула пакет на апаратному рівні.',
      keyConcepts: [
        {
          term: 'Глобальна статистика відкидань QFP',
          detail:
            'Команда `show platform hardware qfp active statistics drop` миттєво видає загальносистемний реєстр відкинутих пакетів із групуванням за точною причиною (`IpsecTailDrop`, `ZoneFirewallDrop`, `SdwanPolicyDrop`, `BadIpChecksum`, `MtuDrop`).'
        },
        {
          term: 'Умовний Packet-Trace',
          detail:
            'На відміну від ресурсомісткого `debug ip packet`, зв’язка `debug platform condition` + `packet-trace` відбирає *лише* пакети, що відповідають заданим IP/порту/протоколу, безпосередньо у площині пересилання — безпечно для промислових концентраторів за вузького фільтра.'
        },
        {
          term: 'Шлях FIA (Feature Invocation Array)',
          detail:
            'Команда `show platform packet-trace packet <N>` показує кожен крок обробки від `INGRESS`-інтерфейсу -> Decapsulation -> ACL -> ZBFW -> App-Route -> Policy -> `DROP` (із точним кодом причини та назвою правила).'
        }
      ],
      architectureDetails: [
        {
          title: 'Безпечне обмеження умов у продакшені',
          detail:
            'Завжди задавайте вузький фільтр `debug platform condition ipv4 <src-ip>/32 <dst-ip>/32 both` і обмежуйте обсяг захоплення (`packet-trace packet 128 fia-trace`). Негайно після діагностики виконуйте `clear platform condition all`.'
        },
        {
          title: 'Техніка порівняння дельти лічильників',
          detail:
            'Використовуйте `show platform hardware qfp active statistics drop clear` лише під час діагностики з низьким впливом, або краще двічі виконайте `show ... drop` з інтервалом 10 секунд і порівняйте різницю, щоб не стерти базову телеметрію для NOC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не запускайте `packet-trace` із необмеженим фільтром `any any` на навантаженому концентраторі. **Ризик:** залишена на невизначений час умова `debug platform condition` вичерпує буфери пам’яті QFP і погіршує видимість пересилання для інших інженерів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Обов’язкове очищення після кожного сеансу: `debug platform condition stop`, `no debug platform packet-trace` та `clear platform condition all` (перевірте нульову кількість активних умов через `show platform conditions`).'
        }
      ],
      cliTitles: [
        'Перевірка лічильників відкидання QFP (Simulated evidence)',
        'Точковий Packet-Trace із причиною відкидання FIA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): глобальні лічильники QFP виявляють `ZbfwDrop` (`14,280` пакетів) як головну причину відкидання, а `show platform packet-trace packet 3` точно визначає проблемну функцію та правило (`SD-WAN ZBFW: rule-corp-to-cloud-deny`).',
      troubleshooting: [
        {
          symptom: 'У підсумку `packet-trace` показано `0 packets captured`, хоча ping не проходить',
          causes: [
            'Трафік іде асиметричним шляхом і потрапляє на інший маршрутизатор або інтерфейс.',
            'IP-адреса в умові фільтра не збігається через pre-NAT і post-NAT (або вказано хибний напрямок/VRF).'
          ],
          resolution: [
            'Тимчасово трохи розширте умову, вказавши лише адресу призначення `/32` (`ipv4 0.0.0.0/0 10.251.5.10/32 both`).',
            'Перевірте вхідну маршрутизацію та `show ip nat translations`, щоб упевнитися у трансльованих адресах.'
          ]
        },
        {
          symptom: 'У QFP зростають лічильники `IpsecDecapFail` або `AntiReplay` на швидкісних концентраторах',
          causes: [
            'Пакети надходять із порушенням порядку через два інтернет-канали ECMP, перевищуючи вікно anti-replay IPsec.',
            'Пошкоджений SPI або застаріла Security Association після перезавантаження сусіда.'
          ],
          resolution: [
            'Збільште вікно anti-replay IPsec (`replay-window 1024`) на інтернет-каналах із високим джитером.',
            'Перевірте `show sdwan ipsec inbound-connections`, час безперервної роботи вузла та події зміни ключів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `debug platform packet-trace` суттєво безпечніший за `debug ip packet` на маршрутизаторах Catalyst 8000?',
          a: 'B1-B2: Він аналізує пакети апаратно за вузькими фільтрами замість того, щоб перевантажувати головний процесор маршрутизатора. Деталі Senior: `debug ip packet` спрямовує кожен відібраний пакет до програмного CPU IOS-XE, що виводить із ладу швидкісні концентратори. `packet-trace` використовує апаратні умовні тригери QFP з обмеженими кільцевими буферами (наприклад, 64-128 пакетів), розкриваючи всі кроки FIA з мізерним навантаженням на CPU.'
        },
        {
          q: 'Яку першу команду ви виконуєте, коли маршрути та BFD справні, але пакети зникають усередині C8300?',
          a: 'B1-B2: Перевіряємо глобальний список лічильників відкидання QFP, щоб побачити, яка категорія зростає. Деталі Senior: `show platform hardware qfp active statistics drop` одразу вказує, чи належать втрати до `ZbfwDrop`, `SdwanDataPolicyDrop`, `IpsecDecapFail`, `TailDrop` чи `MtuDrop`, дозволяючи прицільно спрямувати наступний `packet-trace` на проблемну функцію.'
        },
        {
          q: 'Що обов’язково потрібно виконати після завершення сеансу `packet-trace` у промисловій мережі?',
          a: 'B1-B2: Зупинити й очистити всі умови налагодження платформи, щоб нічого не залишалося ввімкненим. Деталі Senior: Виконайте `debug platform condition stop` і `clear platform condition all`, а потім переконайтеся, що `show platform conditions` порожній. Забуті умови займають буфери пам’яті QFP і заважають захопленням інших інженерів.'
        },
        {
          q: 'Як `packet-trace` допомагає виявити відкидання IPsec anti-replay, спричинене перевпорядкуванням пакетів в ECMP?',
          a: 'B1-B2: Трасування FIA показує, що пакет відкидається безпосередньо під час розшифрування IPsec із причиною anti-replay. Деталі Senior: Коли трафік розподіляється двома каналами ISP із різною затримкою, пакети приходять із розбіжністю порядку за межами стандартного вікна IPsec (наприклад, 512). FIA фіксує точну причину (`AntiReplayCheckFail`), сигналізуючи про потребу збільшити `replay-window` або припинити попакетне балансування.'
        }
      ],
      labExercise: {
        title: 'Проведіть навчальний розбір відкидань QFP і FIA',
        objectives: [
          'Розрізняти 5 типових категорій відкидання QFP.',
          'Скласти правильно обмежений фільтр `packet-trace` і послідовність очищення.',
          'Інтерпретувати вивід FIA із зазначенням ZBFW проти Data Policy.'
        ],
        steps: [
          'Зіставте `ZbfwDrop`, `TailDrop`, `IpsecDecapFail`, `SdwanDataPolicyDrop` і `MtuDrop` з імовірними першопричинами.',
          'Напишіть 6-рядкову послідовність команд `debug platform condition` для однієї проблемної пари хостів.',
          'Переконайтеся, що команди очищення (`stop`, `clear platform condition all`) завжди включені.'
        ]
      }
    },
    {
      title: 'Diagnostyka przekazywania pakietów — `show platform hardware qfp`, `packet-trace` i przyczyny odrzucenia w FIA',
      designBrief:
        'Precyzyjnie diagnozuj niezauważalne odrzucanie pakietów w płaszczyźnie danych na routerach IOS-XE Catalyst 8000 SD-WAN za pomocą liczników odrzuceń QFP, warunkowego `debug platform packet-trace` i analizy Feature Invocation Array (FIA).',
      overview:
        'Gdy trasy wyglądają poprawnie, a BFD jest w stanie UP, lecz wybrane pakiety aplikacji znikają wewnątrz routera Catalyst 8000, standardowe `show ip route` nie wyjaśni, *dlaczego* układ ASIC przekazywania odrzucił pakiet. Procesor **Quantum Flow Processor (QFP)** w IOS-XE udostępnia **globalne liczniki odrzuceń** oraz **warunkowy `packet-trace` z FIA**, ujawniając dokładną funkcję (ZBFW, NAT, IPS, App-Route, ACL, SD-WAN Policy lub MTU), która odrzuciła pakiet sprzętowo.',
      keyConcepts: [
        {
          term: 'Globalne statystyki odrzuceń QFP',
          detail:
            'Polecenie `show platform hardware qfp active statistics drop` daje natychmiastowy rejestr odrzuconych pakietów w skali całego routera z podziałem na dokładne przyczyny (`IpsecTailDrop`, `ZoneFirewallDrop`, `SdwanPolicyDrop`, `BadIpChecksum`, `MtuDrop`).'
        },
        {
          term: 'Warunkowy Packet-Trace',
          detail:
            'W przeciwieństwie do obciążającego CPU `debug ip packet`, kombinacja `debug platform condition` + `packet-trace` próbkuje *wyłącznie* pakiety pasujące do konkretnego IP/portu/protokołu bezpośrednio w płaszczyźnie przekazywania — bezpiecznie na koncentratorach produkcyjnych przy wąskim filtrze.'
        },
        {
          term: 'Ścieżka FIA (Feature Invocation Array)',
          detail:
            'Inspekcja `show platform packet-trace packet <N>` wyświetla każdy krok przetwarzania od interfejsu `INGRESS` -> Decapsulation -> ACL -> ZBFW -> App-Route -> Policy -> `DROP` (wraz z dokładnym kodem przyczyny i nazwą reguły).'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezpieczne zawężanie warunków w produkcji',
          detail:
            'Zawsze definiuj wąski filtr `debug platform condition ipv4 <src-ip>/32 <dst-ip>/32 both` i ograniczaj liczbę przechwytywanych pakietów (`packet-trace packet 128 fia-trace`). Natychmiast po diagnozie uruchom `clear platform condition all`.'
        },
        {
          title: 'Technika porównania przyrostu liczników',
          detail:
            'Używaj `show platform hardware qfp active statistics drop clear` tylko przy diagnostyce o niskim wpływie lub lepiej uruchom `show ... drop` dwukrotnie w odstępie 10 sekund i porównaj różnicę, aby nie kasować bazowej telemetrii dla NOC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie uruchamiaj `packet-trace` z nieograniczonym dopasowaniem `any any` na obciążonym koncentratorze. **Ryzyko:** pozostawienie aktywnego `debug platform condition` na stałe zużywa bufory pamięci QFP i ogranicza widoczność przekazywania kolejnym inżynierom.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Obowiązkowe sprzątanie po każdej sesji: `debug platform condition stop`, `no debug platform packet-trace` oraz `clear platform condition all` (zweryfikuj brak aktywnych warunków przez `show platform conditions`).'
        }
      ],
      cliTitles: [
        'Inspekcja liczników odrzuceń QFP (Simulated evidence)',
        'Celowany Packet-Trace z przyczyną odrzucenia FIA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): globalne odrzucenia QFP izolują `ZbfwDrop` (`14,280` pakietów) jako główną przyczynę strat, a `show platform packet-trace packet 3` wskazuje dokładną funkcję i regułę (`SD-WAN ZBFW: rule-corp-to-cloud-deny`).',
      troubleshooting: [
        {
          symptom: 'Podsumowanie `packet-trace` pokazuje `0 packets captured`, mimo że ping nie przechodzi',
          causes: [
            'Ruch podąża ścieżką asymetryczną i trafia do innego routera lub interfejsu.',
            'Adres IP w warunku filtra nie zgadza się przez różnicę pre-NAT i post-NAT (lub błędny kierunek/VRF).'
          ],
          resolution: [
            'Tymczasowo lekko poszerz warunek, używając tylko docelowego `/32` (`ipv4 0.0.0.0/0 10.251.5.10/32 both`).',
            'Zweryfikuj routing wejściowy oraz `show ip nat translations`, aby sprawdzić adresy po translacji.'
          ]
        },
        {
          symptom: 'QFP pokazuje rosnące liczniki `IpsecDecapFail` lub `AntiReplay` na szybkich koncentratorach',
          causes: [
            'Pakiety docierają poza kolejnością przez dwa równoległe łącza ECMP, przekraczając okno anti-replay IPsec.',
            'Uszkodzony SPI lub nieaktualne Security Association po restarcie węzła równorzędnego.'
          ],
          resolution: [
            'Zwiększ okno anti-replay IPsec (`replay-window 1024`) na łączach internetowych o dużym jitterze.',
            'Sprawdź `show sdwan ipsec inbound-connections`, czas pracy węzła i zdarzenia renegocjacji kluczy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `debug platform packet-trace` jest znacznie bezpieczniejsze niż `debug ip packet` na routerach Catalyst 8000?',
          a: 'B1-B2: Analizuje pakiety sprzętowo przy użyciu wąskich filtrów zamiast zalewać główny procesor routera. Szczegóły Senior: `debug ip packet` kieruje każdy dopasowany pakiet do programowego CPU IOS-XE i paraliżuje szybkie koncentratory. `packet-trace` wykorzystuje sprzętowe wyzwalacze warunkowe QFP z ograniczonymi buforami kołowymi (np. 64-128 pakietów), pokazując pełne kroki FIA przy pomijalnym obciążeniu CPU.'
        },
        {
          q: 'Jakie jest absolutnie pierwsze polecenie, które uruchamiasz, gdy trasy i BFD są zdrowe, a pakiety znikają wewnątrz C8300?',
          a: 'B1-B2: Sprawdzamy globalną listę liczników odrzuceń QFP, aby zobaczyć, która kategoria rośnie. Szczegóły Senior: `show platform hardware qfp active statistics drop` natychmiast wskazuje, czy odrzucenia dotyczą `ZbfwDrop`, `SdwanDataPolicyDrop`, `IpsecDecapFail`, `TailDrop` czy `MtuDrop` — pozwalając precyzyjnie wycelować kolejny `packet-trace` w właściwą funkcję.'
        },
        {
          q: 'Co musisz zawsze wykonać po zakończeniu sesji `packet-trace` w środowisku produkcyjnym?',
          a: 'B1-B2: Wyłączyć i wyczyścić wszystkie warunki debugowania platformy, aby nic nie zostało uruchomione. Szczegóły Senior: Wykonaj `debug platform condition stop` oraz `clear platform condition all`, a następnie potwierdź, że `show platform conditions` jest puste. Zapomniane warunki zajmują bufory pamięci QFP i zakłócają przechwytywanie kolejnych inżynierów.'
        },
        {
          q: 'W jaki sposób `packet-trace` może ujawnić odrzucenie IPsec anti-replay wywołane zmianą kolejności w ECMP?',
          a: 'B1-B2: Ślad FIA pokazuje, że pakiet jest odrzucany dokładnie podczas deszyfrowania IPsec z powodu anti-replay. Szczegóły Senior: Gdy ruch jest rozdzielany na dwa łącza ISP o różnych opóźnieniach, pakiety docierają poza kolejnością wykraczającą poza domyślne okno IPsec (np. 512). FIA rejestruje dokładny powód (`AntiReplayCheckFail`), wskazując potrzebę powiększenia `replay-window` lub wyłączenia równoważenia per-pakiet.'
        }
      ],
      labExercise: {
        title: 'Przeprowadź symulowane ćwiczenie triażu odrzuceń QFP i FIA',
        objectives: [
          'Rozróżnić 5 typowych kategorii odrzuceń QFP.',
          'Zapisać poprawnie zawężony filtr `packet-trace` oraz sekwencję czyszczenia.',
          'Zinterpretować wyjście FIA wskazujące ZBFW względem Data Policy.'
        ],
        steps: [
          'Przypisz `ZbfwDrop`, `TailDrop`, `IpsecDecapFail`, `SdwanDataPolicyDrop` i `MtuDrop` do prawdopodobnych przyczyn źródłowych.',
          'Napisz 6-wierszową sekwencję `debug platform condition` dla jednej pary hostów z problemem.',
          'Upewnij się, że polecenia sprzątające (`stop`, `clear platform condition all`) są zawsze uwzględnione.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. sdwan5d1-ops-analytics-telemetry
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ops-analytics-telemetry',
    {
      title: 'Спостережуваність — Cisco SD-WAN Analytics, SNMP, Syslog, потокова телеметрія й сповіщення',
      designBrief:
        'Створіть систему завчасного спостереження за WAN, поєднавши Cisco Catalyst SD-WAN Analytics, вибіркові сповіщення SNMPv3/Syslog і потокову телеметрію на основі моделей (gNMI/YANG), щоб виявляти погіршення якості ще до звернень користувачів до служби підтримки.',
      overview:
        'Реактивна експлуатація чекає, поки користувачі поскаржаться на «повільні дзвінки Teams». Сучасна спостережуваність SD-WAN поєднує **три взаємодоповнювальні потоки телеметрії**: **Catalyst SD-WAN Analytics** (хмарний ML-аналіз базових рівнів, порівняння операторів ISP, оцінка здоров’я застосунків), **SNMPv3/Syslog** (детерміновані сповіщення про події до SIEM/ITSM) і **Streaming Telemetry** (високочастотна доставка метрик через gNMI/YANG/REST API до Prometheus/Grafana або ThousandEyes).',
      keyConcepts: [
        {
          term: 'Опитування (SNMP) проти надсилання (Streaming Telemetry)',
          detail:
            'Опитування 1,000 маршрутизаторів кожні 60 секунд через SNMP витрачає CPU і пропускає 15-секундні мікросплески. Потокова телеметрія на основі моделей *надсилає* метрики інтерфейсів, BFD і AAR безперервно через TLS/gRPC із меншими накладними витратами й вищою точністю.'
        },
        {
          term: 'Гігієна дієвих сповіщень (без шуму)',
          detail:
            'Відокремлюйте **критичні пейджингові сповіщення** (повна недоступність майданчика, втрата обох транспортів, закінчення сертифіката <30д, втрата кворуму Manager) від **попереджень лише для тікетів** (коротке миготіння одного ISP із відновленням за 2м, дрейф RTT SaaS).'
        },
        {
          term: 'Наскрізна синтетична видимість',
          detail:
            'SD-WAN Analytics чудово бачить стан underlay та overlay WAN, тоді як інтеграція **ThousandEyes Enterprise Agents** на маршрутизаторах Catalyst 8300/8200 закриває сліпу зону всередині мереж сторонніх ISP і хмарних провайдерів SaaS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Безпека SNMPv3 та Syslog',
          detail:
            'Забороніть рядки спільноти SNMPv1/v2c у продакшені. Вимога **SNMPv3 `authPriv`** (SHA-256 + AES-128/256) з обмеженням через ACL лише для читання, а Syslog надсилайте через **TLS (RFC 5425)** або виділений out-of-band VPN 512 керування.'
        },
        {
          title: 'Інтеграція Webhook Manager та ITSM',
          detail:
            'Використовуйте **Alarm Notifications** у Manager із webhook-запитами для автоматичного створення дедуплікованих тікетів ServiceNow/Jira та сповіщень у кризові канали Slack/Teams — запобігаючи шторму сповіщень, коли обрив оптики оператора зачіпає 40 філій одночасно.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не експортуйте необроблені журнали потоків/DPI через нелімітований промисловий канал WAN на малих філіях із LTE. **Ризик:** надто агресивні інтервали телеметрії (наприклад, повний експорт таблиць кожні 5s) здатні заповнити диск Elasticsearch у Manager понад 90%, загрожуючи стабільності кластера.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спочатку розгорніть нові цілі колекторів SNMPv3/Syslog/телеметрії через окремий Feature Template на пілотній групі з 5 майданчиків, перевіряючи навантаження CPU Manager і швидкість приймання колектора перед поширенням на всю фабрику.'
        }
      ],
      cliTitles: [
        'Перевірка стану Syslog, SNMPv3 і телеметрії App-Route (Simulated evidence)',
        'Приклад корисного навантаження Webhook тривоги Manager (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): маршрутизатор застосовує SNMPv3 `SHA256/AES128` і спрямовує інформаційний Syslog через VPN 512 на `10.100.50.10`. Критичні тривоги про падіння BFD формують структурований JSON webhook для автоматизованої кореляції в ITSM.',
      troubleshooting: [
        {
          symptom: 'Панель NOC показує застарілі або відсутні графіки SD-WAN для кількох філій, хоча майданчики онлайн',
          causes: [
            'Диск бази статистики Manager (`elasticsearch`) переповнений або перевантажений надмірним терміном зберігання телеметрії.',
            'Міжмережевий екран блокує передавання статистики DTLS/HTTPS від філії назад до Manager.'
          ],
          resolution: [
            'Перевірте на Manager `df -h /opt/data` і `request nms statistics-db status`.',
            'Зменште кількість днів зберігання статистики або вивантажуйте довгострокові метрики до зовнішнього колектора Analytics/Grafana.'
          ]
        },
        {
          symptom: 'Команда експлуатації ігнорує сповіщення SD-WAN через сильну втому від тривог (500+ листів на день)',
          causes: [
            'Пороги тривог спрацьовують на короткочасні субсекундні миготіння BFD або поодинокі сплески джитера.',
            'Відсутня кореляція «батько-дитина» (1 збій ISP генерує 50 дублікатів сповіщень).'
          ],
          resolution: [
            'Додайте вікна згладжування (наприклад, сповіщення лише при недоступності >120s) і спрямовуйте події `Warning` на дашборди, залишаючи виклики `Critical` для повної втрати майданчика чи обох каналів.',
            'Упровадьте дедуплікацію за `site_id` у конвеєрі webhook/SIEM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому потокова телеметрія перевершує класичне опитування SNMP у великих фабриках SD-WAN?',
          a: 'B1-B2: Маршрутизатори самі надсилають свіжі оновлення автоматично, замість того щоб чекати щохвилинного запиту від сервера моніторингу. Деталі Senior: Опитування SNMP погано масштабується за сотні пристроїв і пропускає короткі мікросплески між циклами опитування. Потокова телеметрія на основі моделей ефективно передає структуровані метрики YANG/gNMI через постійні сеанси, фіксуючи короткі сплески втрат і джитера з меншим навантаженням на CPU.'
        },
        {
          q: 'Як запобігти втомі від сповіщень під час моніторингу 500 філій SD-WAN?',
          a: 'B1-B2: Викликайте інженерів лише при реальних збоях і фільтруйте короткі збої. Деталі Senior: Поділіть тривоги на Pager (`Critical`: майданчик недоступний >2m, втрата кворуму Manager, сертифікат <30d) і Ticket/Dashboard (`Warning`: деградація одного каналу, автоматично компенсована AAR). Додайте кореляцію «батько-дитина», щоб збій одного оператора створював один головний інцидент замість 50 зайвих викликів.'
        },
        {
          q: 'Яка сліпа зона все одно залишається в Catalyst SD-WAN Analytics і як її закрити?',
          a: 'B1-B2: Система добре бачить власні маршрутизатори, але не зазирає всередину мережі ISP або серверів SaaS. Деталі Senior: Розміщення ThousandEyes Enterprise Agents на маршрутизаторах Catalyst 8200/8300 забезпечує покрокову візуалізацію BGP і маршруту через магістралі сторонніх ISP та точки входу SaaS, за лічені хвилини розмежовуючи проблеми «нашого WAN», «пірингу оператора» та «хмарного застосунку».'
        },
        {
          q: 'Чому потрібно відстежувати дисковий I/O Manager і простір `/opt/data` окремо від стану філіальних маршрутизаторів?',
          a: 'B1-B2: Якщо диск Manager переповниться, ви втратите видимість і керування конфігураціями всієї мережі. Деталі Senior: Агресивний збір статистики непомітно заповнює Elasticsearch/OpenSearch. Завчасне сповіщення при `/opt/data > 70%`, відставанні Kafka та зростанні heap Neo4j запобігає прихованій деградації кластера задовго до провалу вікна змін.'
        }
      ],
      labExercise: {
        title: 'Спроєктуйте матрицю критичності сповіщень для 200 майданчиків SD-WAN',
        objectives: [
          'Розмежувати критичні пейджингові сповіщення та попереджувальні тікети.',
          'Визначити профіль безпеки SNMPv3/Syslog.',
          'Спроєктувати логіку дедуплікації webhook за `site_id`.'
        ],
        steps: [
          'Створіть 6 правил сповіщень для подій: Site Down, Dual-ISP Loss, Single-ISP Flap, Cert Expiry, Manager Disk >75% і Controller Disconnect.',
          'Призначте кожному правилу таймер затримки, рівень важливості та призначення (PagerDuty проти Jira проти Dashboard).',
          'Задокументуйте вимоги до шифрування out-of-band Syslog у VPN 512.'
        ]
      }
    },
    {
      title: 'Obserwowalność — Cisco SD-WAN Analytics, SNMP, Syslog, telemetria strumieniowa i alerty',
      designBrief:
        'Zbuduj system proaktywnej obserwacji WAN, łącząc Cisco Catalyst SD-WAN Analytics, selektywne alerty SNMPv3/Syslog i telemetrię strumieniową opartą na modelach (gNMI/YANG), aby wykrywać pogorszenie jakości przed zgłoszeniami użytkowników do pomocy technicznej.',
      overview:
        'Reaktywne utrzymanie sieci czeka, aż użytkownicy zgłoszą „wolne połączenia Teams”. Nowoczesna obserwowalność SD-WAN łączy **trzy uzupełniające się strumienie telemetrii**: **Catalyst SD-WAN Analytics** (chmurowe wyznaczanie linii bazowych ML, porównania operatorów ISP, ocena kondycji aplikacji), **SNMPv3/Syslog** (deterministyczne alerty zdarzeń wysyłane do SIEM/ITSM) oraz **Streaming Telemetry** (wysokoczęstotliwościowe wypychanie metryk przez gNMI/YANG/REST API do Prometheus/Grafana lub ThousandEyes).',
      keyConcepts: [
        {
          term: 'Odpytywanie (SNMP) vs Wypychanie (Streaming Telemetry)',
          detail:
            'Odpytywanie 1,000 routerów co 60 sekund przez SNMP marnuje CPU i gubi 15-sekundowe mikrozakłócenia. Telemetria strumieniowa oparta na modelach *wypycha* metryki interfejsów, BFD i AAR w sposób ciągły przez TLS/gRPC przy niższym narzucie i większej dokładności.'
        },
        {
          term: 'Higiena użytecznych alertów (zero szumu)',
          detail:
            'Oddziel **krytyczne alerty wzywające dyżurnego** (całkowity brak lokalizacji, awaria obu transportów, wygaśnięcie certyfikatu <30d, utrata kworum Manager) od **ostrzeżeń wyłącznie do zgłoszeń** (krótkie wahnięcie jednego ISP naprawione poniżej 2m, dryf RTT SaaS).'
        },
        {
          term: 'Syntetyczna widoczność end-to-end',
          detail:
            'SD-WAN Analytics doskonale widzi stan warstwy underlay i overlay WAN, natomiast osadzenie **ThousandEyes Enterprise Agents** na routerach Catalyst 8300/8200 likwiduje martwe pole wewnątrz sieci zewnętrznych ISP i dostawców SaaS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezpieczeństwo SNMPv3 i Syslog',
          detail:
            'Zakaż ciągów community SNMPv1/v2c w produkcji. Wymagaj **SNMPv3 `authPriv`** (SHA-256 + AES-128/256) ograniczonego przez listy ACL tylko do odczytu oraz przesyłaj Syslog przez **TLS (RFC 5425)** lub wydzielony out-of-band VPN 512 zarządzania.'
        },
        {
          title: 'Integracja Webhook Manager i ITSM',
          detail:
            'Wykorzystuj **Alarm Notifications** w Managerze z webhookami do automatycznego zakładania zduplikowanych zgłoszeń ServiceNow/Jira oraz powiadomień w kanałach kryzysowych Slack/Teams — zapobiegając burzom alertów, gdy awaria światłowodu operatora dotyka 40 oddziałów naraz.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie eksportuj surowych logów przepływów/DPI przez nieograniczone łącze produkcyjne WAN z małych oddziałów LTE. **Ryzyko:** zbyt agresywne interwały telemetrii (np. pełne eksporty tabel co 5s) mogą zapełnić dysk Elasticsearch w Managerze powyżej 90%, zagrażając stabilności klastra.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdróż nowe cele kolektorów SNMPv3/Syslog/telemetrii poprzez osobny Feature Template na 5-lokalizacyjnym pilotażu, weryfikując obciążenie CPU Managera i wydajność przyjmowania danych kolektora przed wdrożeniem w całym fabricu.'
        }
      ],
      cliTitles: [
        'Weryfikacja stanu Syslog, SNMPv3 i telemetrii App-Route (Simulated evidence)',
        'Przykład ładunku JSON webhooka alarmu Managera (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): router wymusza SNMPv3 `SHA256/AES128` i kieruje informacyjny Syslog przez VPN 512 do `10.100.50.10`. Krytyczne alarmy awarii BFD emitują ustrukturyzowane webhooki JSON gotowe do automatycznej korelacji w ITSM.',
      troubleshooting: [
        {
          symptom: 'Pulpit NOC pokazuje nieaktualne lub brakujące wykresy SD-WAN dla części oddziałów mimo ich działania',
          causes: [
            'Dysk bazy statystyk Managera (`elasticsearch`) przepełniony lub przeciążony zbyt długą retencją telemetrii.',
            'Zapora blokuje wysyłanie statystyk DTLS/HTTPS z oddziału z powrotem do Managera.'
          ],
          resolution: [
            'Sprawdź na Managerze `df -h /opt/data` oraz `request nms statistics-db status`.',
            'Skróć liczbę dni retencji statystyk lub przekieruj długoterminowe metryki do zewnętrznego kolektora Analytics/Grafana.'
          ]
        },
        {
          symptom: 'Zespół operacyjny ignoruje alerty SD-WAN z powodu zmęczenia powiadomieniami (500+ maili dziennie)',
          causes: [
            'Progi alertów wyzwalane są przez przejściowe subsekundowe wahnięcia BFD lub pojedyncze skoki jittera.',
            'Brak korelacji nadrzędny-podrzędny (1 awaria ISP generuje 50 zduplikowanych alertów).'
          ],
          resolution: [
            'Dodaj okna tłumienia (np. alert dopiero przy niedostępności >120s) i kieruj zdarzenia `Warning` na pulpity, rezerwując wywołania `Critical` dla całkowitej utraty lokalizacji lub obu łączy.',
            'Wdróż deduplikację według `site_id` w potoku webhook/SIEM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego telemetria strumieniowa przewyższa klasyczne odpytywanie SNMP w dużych fabricach SD-WAN?',
          a: 'B1-B2: Routery same wysyłają bieżące aktualizacje automatycznie zamiast czekać, aż serwer monitorujący zapyta co minutę. Szczegóły Senior: Odpytywanie SNMP słabo skaluje się powyżej setek urządzeń i gubi krótkie mikrozakłócenia między cyklami. Telemetria strumieniowa oparta na modelach sprawnie wypycha ustrukturyzowane metryki YANG/gNMI przez trwałe sesje, wychwytując chwilowe skoki strat i jittera przy mniejszym obciążeniu CPU.'
        },
        {
          q: 'Jak zapobiegać zmęczeniu alertami podczas monitorowania 500 oddziałów SD-WAN?',
          a: 'B1-B2: Wzywaj inżynierów tylko do rzeczywistych awarii i tłum krótkie mignięcia. Szczegóły Senior: Rozdziel alerty na Pager (`Critical`: lokalizacja nieosiągalna >2m, utrata kworum Managera, certyfikat <30d) oraz Ticket/Dashboard (`Warning`: degradacja pojedynczego łącza automatycznie złagodzona przez AAR). Dodaj korelację nadrzędny-podrzędny, aby awaria jednego operatora otwierała jeden incydent główny zamiast 50 zbędnych wezwań.'
        },
        {
          q: 'Jakie martwe pole nadal posiada Catalyst SD-WAN Analytics i jak je zamknąć?',
          a: 'B1-B2: Widzi dobrze własne routery, ale nie zagląda do wnętrza routerów ISP ani serwerów dostawcy SaaS. Szczegóły Senior: Osadzenie ThousandEyes Enterprise Agents na routerach Catalyst 8200/8300 zapewnia wizualizację trasy i BGP hop-by-hop w sieciach zewnętrznych operatorów ISP oraz punktach wejścia SaaS — rozdzielając problemy „naszego WAN”, „peeringu operatora” i „aplikacji chmurowej” w kilka minut.'
        },
        {
          q: 'Dlaczego trzeba monitorować operacje dyskowe Managera i miejsce w `/opt/data` niezależnie od kondycji routerów oddziałowych?',
          a: 'B1-B2: Jeśli dysk Managera się zapełni, tracisz widoczność oraz kontrolę nad konfiguracją całej sieci. Szczegóły Senior: Agresywne zbieranie statystyk po cichu zapełnia Elasticsearch/OpenSearch. Proaktywne alerty przy `/opt/data > 70%`, opóźnieniu Kafki i stercie Neo4j zapobiegają cichej degradacji klastra na długo przed niepowodzeniem okna zmian.'
        }
      ],
      labExercise: {
        title: 'Zaprojektuj macierz ważności alertów dla 200 lokalizacji SD-WAN',
        objectives: [
          'Oddzielić krytyczne alerty Pager od ostrzegawczych zgłoszeń Ticket.',
          'Określić profil bezpieczeństwa SNMPv3/Syslog.',
          'Zaprojektować logikę deduplikacji webhooków po `site_id`.'
        ],
        steps: [
          'Utwórz 6 reguł alertów obejmujących Site Down, Dual-ISP Loss, Single-ISP Flap, Cert Expiry, Manager Disk >75% i Controller Disconnect.',
          'Przypisz każdej regule timer tłumienia, poziom ważności i miejsce docelowe (PagerDuty vs Jira vs Dashboard).',
          'Udokumentuj wymagania szyfrowania out-of-band Syslog w VPN 512.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. sdwan5d1-ops-upgrade-campaign-50
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ops-upgrade-campaign-50',
    {
      title: 'Міжнародна кампанія оновлення 50 майданчиків — кільця, матриця сумісності та відкат',
      designBrief:
        'Сплануйте й виконайте міжнародну кампанію оновлення ПЗ IOS-XE SD-WAN на 50 майданчиках із низьким ризиком, перевіривши матрицю сумісності та використавши поетапні кільця розгортання, попереднє кешування образів і швидкий відкат до попереднього розділу.',
      overview:
        'Одночасне оновлення 50 міжнародних філій у різних часових поясах — прямий шлях до глобального збою. Дисциплінована **кампанія оновлення** перевіряє кожну апаратну модель за **Cisco Compatibility Matrix**, завчасно доставляє образи поза робочим навантаженням (*завантаження без активації*), виконується у **4 концентричних кільцях** (Lab -> Canary -> Регіональні хвилі -> Критичні вузли) і витримує **48-годинний період спостереження** між кільцями з миттєвим відкатом на другий розділ.',
      keyConcepts: [
        {
          term: 'Попереднє завантаження проти активації',
          detail:
            'Передайте образ IOS-XE `.bin` обсягом ~1.2 GB у flash філії в робочий час (із чергуванням/обмеженням швидкості) *за кілька днів до* вікна обслуговування. Нічна активація перетворюється на передбачуване перезавантаження за 12-18 хвилин замість ризикованого годинного завантаження через WAN.'
        },
        {
          term: 'Кільцева модель розгортання',
          detail:
            'Ring 0: лабораторія/стенд (1 тиждень спостереження). Ring 1: 3 низькоризикові пілотні філії (48 год спостереження). Ring 2: 15-20 стандартних філій, поділених за регіональними часовими поясами. Ring 3: решта стандартних майданчиків. Ring 4: двомаршрутизаторні штаб-квартири, ЦОД і межі MRF (дренуються по одному вузлу).'
        },
        {
          term: 'Швидкий відкат із подвійним розділом',
          detail:
            'IOS-XE SD-WAN зберігає **попередній еталонний образ** локально в bootflash/розділі. Якщо перевірка після оновлення не пройде, `request platform software sdwan software activate <old-ver>` виконує відкат за одне перезавантаження без повторного завантаження файлу.'
        }
      ],
      architectureDetails: [
        {
          title: 'Перевірка за Compatibility Matrix',
          detail:
            'Перед завантаженням образів перевірте в офіційній Cisco Compatibility Matrix кожну комбінацію версій Manager/Controller/Validator, випуску IOS-XE edge, апаратного SKU Catalyst 8000/ISR, Smart Licensing та сумісності API Cloud OnRamp.'
        },
        {
          title: 'Попередній аудит місця у Flash і Bootvar',
          detail:
            'Перевірте вільний простір `bootflash:` на всіх 50 маршрутизаторах через Python/Manager API до початку підготовки. Очистьте застарілі `.bin`-файли, щоб кожен маршрутизатор мав ≥2.5 GB вільного місця для поточного й цільового образів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед активацією переконайтеся в доступності **out-of-band (OOB) / стільникової консолі** для віддалених майданчиків з одним маршрутизатором. **Ризик:** запуск активації з вимкненим `auto-rollback` може ізолювати віддалену філію, якщо новий образ має помилку транспортного драйвера.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Залишайте автоматичний відкат `confirm-timeout` увімкненим (типово 15 хвилин на критичних майданчиках), щоб у разі нездатності оновленого маршрутизатора відновити Control Connections до Manager після перезавантаження він автоматично повернувся до попереднього еталонного розділу.'
        }
      ],
      cliTitles: [
        'Передоновлювальний аудит Flash та програмних розділів (Simulated evidence)',
        'Активація цільового образу та підтвердження після періоду спостереження (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): перевірка перед оновленням підтверджує `4.1 GB` вільного простору у flash і підготовлений `17.15.02a.0.1`. Валідація після перезавантаження підтверджує підняті керівні з’єднання й BFD перед закріпленням образу командою `set-default`.',
      troubleshooting: [
        {
          symptom: 'Передавання образу зависає на 20-40% або переривається за тайм-аутом на повільних філіях',
          causes: [
            'Недостатньо вільного місця у `bootflash:`, що призводить до помилки запису.',
            'Перевантажений канал WAN або асиметричний MTU відкидає великі пакети HTTPS/SCP під час передавання образу.'
          ],
          resolution: [
            'Видаліть застарілі `.bin`-файли командою `request platform software sdwan software remove`.',
            'Завантажуйте образи у непікові місцеві години або використовуйте локальний регіональний HTTP/FTP-репозиторій.'
          ]
        },
        {
          symptom: 'Маршрутизатор перезавантажився у нову версію IOS-XE, але не може відновити Control Connections до Manager',
          causes: [
            'Відома помилка в цільовому випуску або невідповідність сертифіката/шифрів DTLS.',
            'Інтерфейс WAN не зміг узгодити швидкість/дуплекс після оновлення драйвера.'
          ],
          resolution: [
            'Дочекайтеся автоматичного відкату `confirm-timeout` (або запустіть ручне `activate <old-version>` через OOB-консоль).',
            'Негайно зупиніть кільце оновлення (`Stop-the-Line`) і відкрийте звернення до Cisco TAC перед переходом до наступної хвилі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в кампанії оновлення на 50 майданчиків розділяють етапи «download/stage» і «activate»?',
          a: 'B1-B2: Завантаження великих файлів уночі марнує вікно обслуговування та створює ризик тайм-аутів. Деталі Senior: Доставка образу IOS-XE (~1.2 GB) за кілька днів наперед прибирає обмеження пропускної здатності WAN з етапу виконання зміни. Нічні вікна скорочуються до передбачуваних 15-хвилинних перезавантажень, що різко знижує втому команди та ризики.'
        },
        {
          q: 'Що таке правило «Stop-the-Line» у кільцевій кампанії оновлення?',
          a: 'B1-B2: Суворе правило, яке зупиняє всю кампанію, якщо бодай один пілотний майданчик натрапив на серйозну помилку. Деталі Senior: Ніколи не запускайте Ring 2 після нестабільного Ring 1. Визначте кількісні критерії виходу (0 несподіваних перезавантажень, стабільні SLA BFD/AAR, чисті дельти відкидань QFP, CPU/пам’ять у межах ±10% від базового рівня протягом 48 годин). Будь-яке порушення зупиняє кампанію до з’ясування першопричини.'
        },
        {
          q: 'Як відкат із подвійним розділом захищає під час невдалого оновлення IOS-XE SD-WAN?',
          a: 'B1-B2: Маршрутизатор зберігає старе робоче ПЗ, тому може швидко перемкнутися назад, якщо нове не запрацює. Деталі Senior: Не виконуючи `set-default` до успішного проходження перевірок після оновлення, маршрутизатор утримує обидва образи локально. У поєднанні з авто-відкатом при втраті зв’язку з Manager ізольовані філії автоматично відновлюються приблизно за 15 хвилин.'
        },
        {
          q: 'Чому вузли MRF Borders і двомаршрутизаторні штаб-квартири завжди розміщують в ОСТАННЬОМУ кільці?',
          a: 'B1-B2: Бо помилка на них зачепить сотні майданчиків одночасно, а не один невеликий офіс. Деталі Senior: Кільця 0-3 перевіряють стабільність драйверів, масштабування OMP/BFD і сумісність політик на ізольованих майданчиках із малим радіусом ураження. Лише після підтвердження релізу на реальному трафіку можна по одному виводити з роботи й оновлювати критичні Borders і HQ.'
        }
      ],
      labExercise: {
        title: 'Складіть план міжнародної кампанії оновлення на 50 майданчиків',
        objectives: [
          'Розподілити 50 майданчиків між 4 кільцями (часові пояси AMER/EMEA/APAC).',
          'Визначити попередні перевірки пам’яті flash та доступності OOB.',
          'Сформулювати кількісні критерії Go/No-Go та Stop-the-Line.'
        ],
        steps: [
          'Розподіліть майданчики в Ring 0 (Lab), Ring 1 (3 Canary), Ring 2 (15 EMEA), Ring 3 (26 AMER/APAC) і Ring 4 (6 Hub/Border вузлів).',
          'Розрахуйте сумарні вимоги до сховища для попереднього кешування (2.5 GB/маршрутизатор) та тривалість нічного перезавантаження.',
          'Запишіть точні кроки ескалації відкату й часові обмеження.'
        ]
      }
    },
    {
      title: 'Międzynarodowa kampania aktualizacji 50 lokalizacji — pierścienie, macierz zgodności i wycofanie zmian',
      designBrief:
        'Zaplanuj i przeprowadź międzynarodową kampanię aktualizacji oprogramowania IOS-XE SD-WAN w 50 lokalizacjach z niskim ryzykiem, weryfikując macierz zgodności i stosując etapowe pierścienie wdrożeń, wcześniejsze buforowanie obrazów oraz szybki powrót do poprzedniej partycji.',
      overview:
        'Jednoczesna aktualizacja 50 międzynarodowych oddziałów w różnych strefach czasowych to przepis na globalną awarię. Zdyscyplinowana **kampania aktualizacji** weryfikuje każdy model sprzętu w **Cisco Compatibility Matrix**, wcześniej pobiera obrazy poza szczytem (*pobranie bez aktywacji*), realizuje wdrożenie w **4 koncentrycznych pierścieniach** (Lab -> Canary -> Fale regionalne -> Węzły kluczowe) i wymusza **48-godzinną bramkę wygrzewania** między pierścieniami z szybkim powrotem na drugą partycję.',
      keyConcepts: [
        {
          term: 'Wcześniejsze pobranie vs aktywacja',
          detail:
            'Wyślij obraz IOS-XE `.bin` o rozmiarze ~1.2 GB do pamięci flash oddziału w godzinach roboczych (z kolejkowaniem/ograniczeniem pasma) *na kilka dni przed* oknem serwisowym. Nocna aktywacja staje się przewidywalnym 12-18 minutowym restartem zamiast ryzykownego godzinnego pobierania przez WAN.'
        },
        {
          term: 'Model wdrożenia pierścieniowego',
          detail:
            'Ring 0: laboratorium/środowisko testowe (1 tydzień wygrzewania). Ring 1: 3 oddziały kanarkowe o niskim ryzyku (48h wygrzewania). Ring 2: 15-20 standardowych oddziałów podzielonych według stref czasowych. Ring 3: pozostałe standardowe lokalizacje. Ring 4: dwurouterowe centrale HQ, DC i węzły MRF Border (odwadniane pojedynczo).'
        },
        {
          term: 'Szybkie wycofanie z dwiema partycjami',
          detail:
            'IOS-XE SD-WAN przechowuje **poprzedni złoty obraz** lokalnie w bootflash/partycji. Jeśli weryfikacja po aktualizacji zawiedzie, `request platform software sdwan software activate <old-ver>` przywraca poprzednią wersję w jednym restarcie bez ponownego pobierania.'
        }
      ],
      architectureDetails: [
        {
          title: 'Bramka Compatibility Matrix',
          detail:
            'Przed pobraniem obrazów sprawdź w oficjalnej Cisco Compatibility Matrix każdą kombinację wersji Manager/Controller/Validator, wydania IOS-XE edge, sprzętu Catalyst 8000/ISR, Smart Licensing oraz zgodności API Cloud OnRamp.'
        },
        {
          title: 'Audyt pamięci Flash i zmiennej rozruchowej',
          detail:
            'Przeprowadź audyt wolnego miejsca `bootflash:` na wszystkich 50 routerach przez Python/Manager API przed rozpoczęciem dystrybucji. Usuń zbędne obrazy `.bin`, aby każdy router zachował ≥2.5 GB wolnego miejsca na bieżący i docelowy obraz.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed aktywacją zweryfikuj osiągalność **konsoli out-of-band (OOB) / komórkowej** w zdalnych lokalizacjach z jednym routerem. **Ryzyko:** automatyczna aktywacja z wyłączonym `auto-rollback` może odciąć zdalny oddział, jeśli nowy obraz zawiera błąd sterownika transportu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Pozostaw włączony automatyczny powrót `confirm-timeout` (domyślnie 15 minut w lokalizacjach krytycznych), aby w razie nieodzyskania połączeń Control Connections do Managera po restarcie router automatycznie wrócił do poprzedniej złotej partycji.'
        }
      ],
      cliTitles: [
        'Audyt pamięci Flash i partycji oprogramowania przed aktualizacją (Simulated evidence)',
        'Aktywacja docelowego obrazu i zatwierdzenie po wygrzewaniu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): kontrola przed aktualizacją potwierdza `4.1 GB` wolnej pamięci flash oraz przygotowany obraz `17.15.02a.0.1`. Walidacja po restarcie potwierdza aktywne połączenia sterujące i BFD przed ustawieniem obrazu na stałe poleceniem `set-default`.',
      troubleshooting: [
        {
          symptom: 'Wysyłanie obrazu zatrzymuje się na 20-40% lub przekracza limit czasu w wolnych oddziałach',
          causes: [
            'Niewystarczająca ilość wolnego miejsca w `bootflash:` powodująca błąd zapisu.',
            'Wysycone łącze WAN lub asymetryczne MTU odrzucające duże pakiety transferu HTTPS/SCP.'
          ],
          resolution: [
            'Usuń nieaktualne pliki `.bin` za pomocą `request platform software sdwan software remove`.',
            'Rozprowadzaj obrazy poza godzinami szczytu lokalnego lub użyj lokalnego regionalnego repozytorium HTTP/FTP.'
          ]
        },
        {
          symptom: 'Router uruchomił nową wersję IOS-XE, ale nie odzyskuje połączeń Control Connections z Managerem',
          causes: [
            'Znany błąd w docelowym wydaniu lub niezgodność certyfikatu/szyfrów DTLS.',
            'Interfejs WAN nie wynegocjował poprawnie prędkości/dupleksu po aktualizacji sterownika.'
          ],
          resolution: [
            'Poczekaj na automatyczne wycofanie `confirm-timeout` (lub uruchom ręczne `activate <old-version>` przez konsolę OOB).',
            'Natychmiast wstrzymaj pierścień aktualizacji (`Stop-the-Line`) i otwórz zgłoszenie Cisco TAC przed uruchomieniem kolejnej fali.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w kampanii aktualizacji 50 lokalizacji rozdziela się „pobranie/przygotowanie” od „aktywacji”?',
          a: 'B1-B2: Pobieranie dużych plików w nocy marnuje okno serwisowe i grozi przekroczeniem limitów czasu. Szczegóły Senior: Przesłanie obrazu IOS-XE (~1.2 GB) z kilkudniowym wyprzedzeniem eliminuje wąskie gardła pasma WAN z samej nocy zmiany. Okna serwisowe skracają się do przewidywalnych 15-minutowych restartów, co znacząco zmniejsza zmęczenie zespołu i ryzyko.'
        },
        {
          q: 'Czym jest bramka „Stop-the-Line” w pierścieniowej kampanii aktualizacji?',
          a: 'B1-B2: Ścisła reguła zatrzymująca całą aktualizację, jeśli choć jedna lokalizacja pilotażowa trafi na poważny błąd. Szczegóły Senior: Nigdy nie przechodź do Ring 2 po niestabilnym Ring 1. Zdefiniuj ilościowe kryteria wyjścia (0 nieoczekiwanych restartów, stabilne SLA BFD/AAR, czyste przyrosty odrzuceń QFP, CPU/pamięć w granicach ±10% bazy przez 48 godzin). Każde naruszenie zatrzymuje kampanię do wyjaśnienia przyczyny źródłowej.'
        },
        {
          q: 'Jak powrót na drugą partycję chroni podczas nieudanej aktualizacji IOS-XE SD-WAN?',
          a: 'B1-B2: Router przechowuje stare działające oprogramowanie, więc może szybko do niego wrócić, jeśli nowe zawiedzie. Szczegóły Senior: Powstrzymując się od `set-default` do momentu pomyślnej walidacji po aktualizacji, router utrzymuje oba obrazy lokalnie. W połączeniu z auto-rollbackiem przy utracie łączności z Managerem odcięte oddziały wracają samoczynnie w około 15 minut.'
        },
        {
          q: 'Dlaczego węzły MRF Borders oraz podwójne routery w HQ powinny zawsze trafić do OSTATNIEGO pierścienia?',
          a: 'B1-B2: Ponieważ błąd na nich dotyka setek lokalizacji jednocześnie, a nie jednego małego biura. Szczegóły Senior: Pierścienie 0-3 sprawdzają stabilność sterowników, skalę OMP/BFD i zgodność polityk w izolowanych lokalizacjach o małym promieniu rażenia. Dopiero po udowodnieniu stabilności wydania w realnym ruchu odwadnia się i aktualizuje kolejno krytyczne węzły Border oraz HQ.'
        }
      ],
      labExercise: {
        title: 'Opracuj plan międzynarodowej kampanii aktualizacji dla 50 lokalizacji',
        objectives: [
          'Rozłożyć 50 lokalizacji na 4 pierścienie (strefy czasowe AMER/EMEA/APAC).',
          'Określić wcześniejsze sprawdzenia pamięci flash i weryfikację OOB.',
          'Zdefiniować ilościowe bramki Go/No-Go oraz Stop-the-Line.'
        ],
        steps: [
          'Przydziel lokalizacje do Ring 0 (Lab), Ring 1 (3 Canary), Ring 2 (15 EMEA), Ring 3 (26 AMER/APAC) i Ring 4 (6 węzłów Hub/Border).',
          'Oblicz całkowite zapotrzebowanie na miejsce do wcześniejszego buforowania (2.5 GB/router) i czas nocnego restartu.',
          'Zapisz dokładne kroki eskalacji wycofania zmian oraz limity czasowe.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. sdwan5d1-ops-controller-upgrade-order
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ops-controller-upgrade-order',
    {
      title: 'Порядок оновлення контролерів і граничних вузлів — залежності Manager → Validator → Controller → Edge',
      designBrief:
        'Опануйте обов’язкову послідовність оновлення Catalyst SD-WAN (`Manager -> Validator -> Controller -> Edge`), правила сумісності версій і запобіжні заходи під час обслуговування кластера, щоб не втратити доступ до площини керування.',
      overview:
        'На відміну від автономних маршрутизаторів, компоненти Catalyst SD-WAN вимагають **суворої послідовності оновлення згори донизу**: **Manager (vManage) першим -> Validator (vBond) другим -> Controller (vSmart) третім -> Edge Routers (cEdge/vEdge) останніми**. Порушення порядку оновлення або непідтримуваний стрибок між основними версіями може розірвати керівні з’єднання DTLS, заблокувати застосування шаблонів або ізолювати граничні вузли від фабрики.',
      keyConcepts: [
        {
          term: 'Суворий ланцюг залежностей',
          detail:
            'Manager має бути найновішим, щоб розуміти схеми API/YANG новіших Controllers та Edges. Validators мають відповідати або перевищувати версію Controllers для посередництва в підключенні DTLS. Controllers мають відповідати або перевищувати версію Edges для компіляції нових конструкцій політик.'
        },
        {
          term: 'Вікно зворотної сумісності',
          detail:
            'Cisco гарантує, що контролери версії `N` підтримують граничні вузли старіших підтримуваних версій (наприклад, `N-1`, `N-2` згідно з Compatibility Matrix). Це дозволяє безпечно оновити площину керування за *кілька тижнів* до оновлення першої філії.'
        },
        {
          term: 'Послідовність оновлення контролерів без простою',
          detail:
            'Оновлюйте **по одному Controller (vSmart)** і **по одному Validator (vBond)**, очікуючи стабілізації всіх керівних з’єднань між вузлами, щоб фабрика ніколи не втрачала 100% покриття площини керування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правила оновлення кластера Manager',
          detail:
            'Зробіть свіжу резервну копію Config DB безпосередньо перед оновленням. Дотримуйтеся точної інструкції Cisco для конкретної версії кластера (у 3-вузлових кластерах вузли оновлюються послідовно або через оркестрований кластерний сценарій залежно від гілки релізу).'
        },
        {
          title: 'Період спостереження за контролерами',
          detail:
            'Після завершення оновлення Manager -> Validator -> Controller витримайте **3–7-денний період спостереження**, перевіряючи тестове застосування шаблонів, оновлення сертифікатів і збір телеметрії перед початком Edge Ring 1.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевірте точну **матрицю маршрутів оновлення** — деякі великі переходи вимагають проміжного випуску (наприклад, `20.9 -> 20.12 -> 20.15`). **Ризик:** оновлення Edge-маршрутизатора до версії, *новішої* за його Controller, ламає застосування політик і може розірвати сусідство OMP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Переконайтеся, що знімки VMware/KVM/Cloud або еталонні резервні копії Config DB існують *лише для аварійного відкату* — ніколи не відкочуйте один вузол кластера Manager через VM snapshot, поки інші вузли працюють (відкат знімка руйнує кворум кластера та ідентифікатори транзакцій Neo4j!).'
        }
      ],
      cliTitles: [
        'Аудит відповідності версій площини керування (Simulated evidence)',
        'Перевірка синхронізації кластера Manager після оновлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): кластер Manager (`3/3` вузли), Validators та Controllers узгоджено переходять на `20.15.1` без жодної зупиненої служби NMS, а всі керівні з’єднання граничних вузлів показують стан `up`.',
      troubleshooting: [
        {
          symptom: 'Після оновлення Manager застосування Device Template до старіших Edges завершується помилкою схеми YANG',
          causes: [
            'Відома несумісність зворотного зв’язку між версією Manager і надто старим випуском Edge (`N-3` або EOL).',
            'Застаріла кешована схема шаблону в сеансі браузера чи API.'
          ],
          resolution: [
            'Перевірте точну сумісність Manager-to-Edge у Cisco Compatibility Matrix.',
            'Оновіть проблемний пілотний Edge до підтримуваного проміжного випуску перед повторним застосуванням шаблонів функцій.'
          ]
        },
        {
          symptom: 'Відкат VM snapshot одного вузла кластера Manager миттєво ламає весь 3-вузловий кластер',
          causes: [
            'Повернення стану диска одного вузла в минуле розсинхронізує порядкові номери Neo4j/Kafka відносно двох інших активних вузлів.'
          ],
          resolution: [
            'Ніколи не застосовуйте VM-знімки окремих вузлів на активних кластерах. Ізолюйте й коректно вилучіть зламаний вузол, розгорніть новий OVA відповідної версії та приєднайте його заново через керування кластером.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Який обов’язковий порядок оновлення компонентів Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Спочатку Manager, далі Validator, потім Controller і наприкінці — Edge-маршрутизатори. Деталі Senior: Manager (`vManage`) має йти першим, щоб підтримувати схеми API/YANG нижчих вузлів. Далі йде Validator (`vBond`) для посередництва в оновлених рукостисканнях DTLS, потім Controller (`vSmart`) для передавання нових політик і атрибутів OMP, і наостанок Edge (`cEdge`/`vEdge`) кільцями.'
        },
        {
          q: 'Чому можна оновити всі Controllers за кілька тижнів до оновлення будь-якого граничного маршрутизатора філії?',
          a: 'B1-B2: Новіші Controllers спроєктовані так, щоб безпечно працювати зі старішими Edge протягом перехідного періоду. Деталі Senior: Гарантії зворотної сумісності дозволяють площині керування версії `N` керувати граничними вузлами версій `N-1` / `N-2` (згідно з Compatibility Matrix). Відокремлення періоду спостереження площини керування (3-7 днів) від хвиль оновлення Edge зменшує одночасний ризик.'
        },
        {
          q: 'Що станеться, якщо випадково оновити філіальний маршрутизатор до версії, НОВІШОЇ за Manager/Controller?',
          a: 'B1-B2: Це порушує сумісність і може зламати керування, шаблони або політики. Деталі Senior: Controllers не можуть скомпілювати схеми політик, запроваджені в новішому релізі Edge, що викликає помилки прив’язки шаблонів, непередбачувані розриви узгодження функцій OMP та втрату підтримки TAC.'
        },
        {
          q: 'Чому суворо заборонено відновлювати VMware-знімок ОДНОГО вузла у 3-вузловому кластері Manager?',
          a: 'B1-B2: Це повертає цей вузол у минуле й дезорієнтує два інші активні вузли. Деталі Senior: Neo4j, Kafka й Elasticsearch реплікують суворо монотонні журнали транзакцій. Відкат одного вузла в часі розсинхронізує стан кластера і спричиняє split-brain або пошкодження даних. Замість цього використовуйте офіційні резервні копії Config DB або чисту заміну вузла.'
        }
      ],
      labExercise: {
        title: 'Складіть графік безперервного оновлення площини керування',
        objectives: [
          'Упорядкувати Manager, Validator-1, Validator-2, Controller-1, Controller-2 та Edge Ring 1.',
          'Додати обов’язкові перевірки валідації між кожним кроком.',
          'Розмежувати правила використання знімків і резервних копій Config DB.'
        ],
        steps: [
          'Розплануйте 3-тижневий календар, відокремивши оновлення площини керування від Edge Ring 1.',
          'Запишіть 3 команди перевірки стану, обов’язкові між оновленнями `vSmart-1` і `vSmart-2`.',
          'Перевірте правило проміжного переходу версій за офіційною Compatibility Matrix.'
        ]
      }
    },
    {
      title: 'Kolejność aktualizacji kontrolerów i węzłów brzegowych — zależności Manager → Validator → Controller → Edge',
      designBrief:
        'Opanuj wymaganą kolejność aktualizacji Catalyst SD-WAN (`Manager -> Validator -> Controller -> Edge`), zasady zgodności wersji i środki ostrożności przy konserwacji klastra, aby uniknąć utraty dostępu do płaszczyzny sterowania.',
      overview:
        'W przeciwieństwie do samodzielnych routerów, komponenty Catalyst SD-WAN wymuszają **ścisłą kolejność aktualizacji od góry do dołu**: **najpierw Manager (vManage) -> następnie Validator (vBond) -> później Controller (vSmart) -> na końcu Edge Routers (cEdge/vEdge)**. Aktualizacja w złej kolejności lub nieobsługiwany przeskok między głównymi wersjami mogą zerwać połączenia sterujące DTLS, odrzucać szablony lub odciąć węzły brzegowe od fabricu.',
      keyConcepts: [
        {
          term: 'Ścisły łańcuch zależności',
          detail:
            'Manager musi być najnowszy, aby rozumieć schematy API/YANG nowszych Controllers i Edges. Validators muszą dorównywać lub przewyższać wersją Controllers, aby pośredniczyć w przyłączaniu DTLS. Controllers muszą dorównywać lub przewyższać Edges, aby kompilować nowe konstrukcje polityk.'
        },
        {
          term: 'Okno zgodności wstecznej',
          detail:
            'Cisco gwarantuje, że kontrolery w wydaniu `N` obsługują węzły brzegowe na starszych wspieranych wydaniach (np. `N-1`, `N-2` według Compatibility Matrix). Pozwala to czysto zaktualizować płaszczyznę sterowania na *kilka tygodni* przed dotknięciem pierwszego oddziału.'
        },
        {
          term: 'Bezprzerwowa kolejność aktualizacji kontrolerów',
          detail:
            'Aktualizuj **po jednym Controller (vSmart)** oraz **po jednym Validator (vBond)**, czekając na ustabilizowanie wszystkich połączeń sterujących między węzłami, aby fabric nigdy nie utracił 100% pokrycia płaszczyzny sterowania.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasady aktualizacji klastra Manager',
          detail:
            'Wykonaj świeżą kopię zapasową Config DB bezpośrednio przed aktualizacją. Postępuj dokładnie według instrukcji Cisco dla danej wersji klastra (w klastrach 3-węzłowych węzły aktualizowane są sekwencyjnie lub przez orkiestrowany proces klastra zależnie od linii wydania).'
        },
        {
          title: 'Okres wygrzewania kontrolerów',
          detail:
            'Po zakończeniu aktualizacji Manager -> Validator -> Controller zachowaj **3–7 dniowy okres wygrzewania**, weryfikując próbne wypychanie szablonów, odnawianie certyfikatów i zbieranie telemetrii przed startem Edge Ring 1.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Sprawdź dokładną **macierz ścieżek aktualizacji** — niektóre większe przejścia wymagają wydania pośredniego (np. `20.9 -> 20.12 -> 20.15`). **Ryzyko:** aktualizacja routera Edge do wersji *nowszej* niż jego Controller psuje wypychanie polityk i może zerwać sesje OMP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Upewnij się, że migawki VMware/KVM/Cloud lub złote kopie zapasowe Config DB istnieją *wyłącznie do awaryjnego wycofania* — nigdy nie przywracaj pojedynczego węzła zgrupowanego Managera z migawki VM, gdy pozostałe działają (przywrócenie migawki psuje kworum klastra i identyfikatory transakcji Neo4j!).'
        }
      ],
      cliTitles: [
        'Audyt zgodności wersji płaszczyzny sterowania (Simulated evidence)',
        'Weryfikacja synchronizacji klastra Manager po aktualizacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): klaster Manager (`3/3` węzły), Validators oraz Controllers zbiegają się spójnie na wersji `20.15.1` bez żadnych niedziałających usług NMS, a wszystkie połączenia sterujące węzłów Edge zgłaszają stan `up`.',
      troubleshooting: [
        {
          symptom: 'Po aktualizacji Managera wypchnięcie Device Template do starszych Edges kończy się błędem schematu YANG',
          causes: [
            'Znana niezgodność wsteczna między wydaniem Managera a bardzo starym wydaniem Edge (`N-3` lub EOL).',
            'Nieaktualny zbuforowany schemat szablonu w sesji przeglądarki lub API.'
          ],
          resolution: [
            'Zweryfikuj dokładną parę Manager-do-Edge w Cisco Compatibility Matrix.',
            'Zaktualizuj pilotażowy węzeł Edge do wspieranego wydania pośredniego przed ponownym wypchnięciem szablonów funkcji.'
          ]
        },
        {
          symptom: 'Przywrócenie migawki VM jednego węzła klastra Manager natychmiast psuje cały 3-węzłowy klaster',
          causes: [
            'Cofnięcie stanu dysku jednego węzła rozsynchronizowuje numery sekwencyjne Neo4j/Kafka względem dwóch działających węzłów równorzędnych.'
          ],
          resolution: [
            'Nigdy nie używaj migawek VM pojedynczego węzła na aktywnych klastrach. Odizoluj i czysto usuń uszkodzony węzeł, wdróż świeże OVA w tej samej wersji i dołącz ponownie przez zarządzanie klastrem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest obowiązkowa kolejność aktualizacji komponentów Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Najpierw Manager, potem Validator, następnie Controller, a na końcu routery Edge. Szczegóły Senior: Manager (`vManage`) musi prowadzić, aby obsługiwać schematy API/YANG węzłów podrzędnych. Validator (`vBond`) następuje po nim, pośrednicząc w zaktualizowanych uzgodnieniach DTLS, potem Controller (`vSmart`), aby serwować nowe polityki i atrybuty OMP, a na końcu routery Edge (`cEdge`/`vEdge`) w pierścieniach.'
        },
        {
          q: 'Dlaczego można zaktualizować wszystkie Controllers na kilka tygodni przed aktualizacją jakiegokolwiek routera Edge w oddziale?',
          a: 'B1-B2: Nowsze Controllers są zaprojektowane tak, aby bezpiecznie współpracować ze starszymi routerami Edge w okresie przejściowym. Szczegóły Senior: Gwarancje zgodności wstecznej pozwalają płaszczyźnie sterowania `N` zarządzać węzłami brzegowymi w wersjach `N-1` / `N-2` (zgodnie z Compatibility Matrix). Oddzielenie wygrzewania płaszczyzny sterowania (3-7 dni) od fal Edge zmniejsza jednoczesne ryzyko.'
        },
        {
          q: 'Co się stanie, jeśli przypadkowo zaktualizujesz router oddziałowy do wersji NOWSZEJ niż Twój Manager/Controller?',
          a: 'B1-B2: Narusza to zgodność i może zepsuć zarządzanie, szablony lub polityki. Szczegóły Senior: Controllers nie potrafią skompilować schematów polityk wprowadzonych w nowszym wydaniu Edge, co powoduje błędy przypinania szablonów, nieoczekiwane zrywanie negocjacji funkcji OMP oraz utratę wsparcia TAC.'
        },
        {
          q: 'Dlaczego przywracanie migawki VMware JEDNEGO węzła w 3-węzłowym klastrze Manager jest surowo zabronione?',
          a: 'B1-B2: Cofa to ten węzeł w czasie i dezorientuje pozostałe dwa aktywne węzły. Szczegóły Senior: Neo4j, Kafka i Elasticsearch replikują ściśle monotoniczne dzienniki transakcji. Cofnięcie jednego węzła w czasie rozsynchronizowuje stan klastra i wywołuje split-brain lub uszkodzenie bazy. Zamiast tego używaj oficjalnych kopii zapasowych Config DB albo czystej wymiany węzła.'
        }
      ],
      labExercise: {
        title: 'Zaplanuj bezprzerwowy harmonogram aktualizacji płaszczyzny sterowania',
        objectives: [
          'Uporządkować Manager, Validator-1, Validator-2, Controller-1, Controller-2 oraz Edge Ring 1.',
          'Wstawić obowiązkowe bramki walidacyjne między każdym krokiem.',
          'Rozróżnić zasady stosowania migawek względem kopii zapasowych Config DB.'
        ],
        steps: [
          'Rozpisz 3-tygodniowy kalendarz oddzielający aktualizacje płaszczyzny sterowania od Edge Ring 1.',
          'Zapisz 3 polecenia kontroli stanu wymagane między aktualizacją `vSmart-1` i `vSmart-2`.',
          'Zweryfikuj regułę wydania pośredniego w oficjalnej Compatibility Matrix.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. sdwan5d1-ops-rma-device-replace
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ops-rma-device-replace',
    {
      title: 'RMA й заміна обладнання — відкликання сертифіката, заміна серійного номера та відновлення початкових налаштувань',
      designBrief:
        'Швидко й безпечно замініть несправні граничні вузли Catalyst 8000 SD-WAN за процедурою RMA, синхронізувавши серійні номери Smart Account, анулювавши сертифікат старого пристрою, перенісши прив’язку шаблону та виконавши автоматичний початковий запуск.',
      overview:
        'Коли у філіальному маршрутизаторі виходить з ладу апаратне забезпечення, сама фізична заміна пристрою не поверне майданчик в онлайн — адже Catalyst SD-WAN автентифікує кожен маршрутизатор за **апаратним сертифікатом SUDI/TPM і серійним номером шасі в Smart Account**. Акуратна процедура RMA переносить **Device Template, System IP, Site ID і змінні** майданчика на замінне шасі, одночасно **анулюючи старий несправний серійний номер**, щоб він не зміг видати себе за філію в разі повторного увімкнення.',
      keyConcepts: [
        {
          term: 'Процес Replace Device (Manager)',
          detail:
            'Сучасний інтерфейс Manager автоматизує заміну серійного номера несправного шасі на серійний номер замінного шасі — зберігаючи 100% змінних пристрою, імен хостів, System IP і Site ID без видалення історичних метаданих.'
        },
        {
          term: 'Обов’язкове анулювання сертифіката',
          detail:
            'Позначте стан сертифіката несправного/повернутого маршрутизатора як **Invalid** у Manager і надішліть оновлений список до Controllers/Validators (`Send to Controllers`). Ніколи не залишайте вкрадене чи повернене за RMA шасі довіреним.'
        },
        {
          term: 'Початковий запуск Day-0 (`ciscosdwan.cfg`)',
          detail:
            'Заздалегідь сформуйте конфігурацію початкового запуску Day-0 для замінного маршрутизатора (з Org Name, Validator FQDN, OTP/UUID та WAN IP у VPN 0) на USB-носії для філій без DHCP / зі статичними IP — дозволяючи місцевому нетехнічному персоналу відновити роботу філії за лічені хвилини.'
        }
      ],
      architectureDetails: [
        {
          title: 'Синхронізація Smart Account / PnP',
          detail:
            'Переконайтеся, що серійний номер замінного шасі з’явився у вашому Cisco Smart Account / Virtual Account (Plug and Play Connect), і виконайте `Sync Smart Account` у Manager перед створенням файлів початкового запуску.'
        },
        {
          title: 'Попереднє узгодження версії ПЗ',
          detail:
            'Забезпечте, щоб замінний маршрутизатор постачався з (або був прошитий через USB до) **еталонним образом IOS-XE SD-WAN у режимі controller mode**, який відповідає промисловому середовищу, ще до відправлення до філії.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевірте, що старий маршрутизатор вимкнений/від’єднаний, перш ніж прив’язувати ідентичний `system-ip` до заміни. **Ризик:** неанульований сертифікат шасі, поверненого за RMA, залишає дійсну клоновану ідентичність на обладнанні, переданому сторонній логістиці.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Експортуйте точні CSV-змінні шаблону старого маршрутизатора перед натисканням Replace Device. Якщо замінне шасі виявиться несправним (DOA), повторно прив’яжіть той самий CSV до резервного складського шасі за 5 хвилин.'
        }
      ],
      cliTitles: [
        'Перевірка режиму Controller-Mode і серійного номера замінного маршрутизатора (Simulated evidence)',
        'Валідація відновлення Control та OMP після RMA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): замінне шасі завантажується в режимі `Controller-Managed` із використанням заздалегідь підготовленої USB-конфігурації початкового запуску, реєструється у Validator, отримує перенесений шаблон і піднімає Control + BFD + OMP із початковими `site-id` та `system-ip`.',
      troubleshooting: [
        {
          symptom: 'Замінний маршрутизатор залишається у режимі `Autonomous` або відхиляє конфігурацію початкового запуску',
          causes: [
            'Маршрутизатор із заводу завантажився у класичному режимі IOS-XE Autonomous замість режиму Controller-Managed.',
            'Файл початкового запуску не має назви `ciscosdwan.cfg` у кореневому каталозі USB-накопичувача FAT32.'
          ],
          resolution: [
            'Виконайте `controller-mode enable` на консолі (ініціює очищення та перезавантаження в режим SD-WAN).',
            'Перевірте форматування USB у FAT32 і точну назву файлу `ciscosdwan.cfg` у корені диска.'
          ]
        },
        {
          symptom: 'Замінний маршрутизатор доходить до Validator, але не проходить автентифікацію (`CHASSIS_NOT_VALID`)',
          causes: [
            'Новий серійний номер шасі відсутній у `Sync Smart Account` в Manager або не позначений як `Valid`.',
            'Оновлений список серійних номерів ще не передано через `Send to Controllers`.'
          ],
          resolution: [
            'Запустіть `Sync Smart Account` у Manager, переконайтеся, що нове шасі має статус `Valid`, і натисніть `Send to Controllers`.',
            'Перевірте точність годинника NTP на замінному маршрутизаторі перед повторними спробами рукостискання сертифікатів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому просте перенесення файлу конфігурації на резервний SD-WAN-маршрутизатор НЕ працює так, як у класичному IOS?',
          a: 'B1-B2: Тому що SD-WAN перевіряє вбудований апаратний серійний номер і сертифікат безпеки кожного маршрутизатора. Деталі Senior: Catalyst SD-WAN забезпечує ідентичність нульової довіри через апаратні сертифікати TPM/SUDI, прив’язані до серійних номерів Smart Account (`vedge.csv`). Запасне шасі має бути синхронізоване, позначене `Valid` і прив’язане до змінних шаблону майданчика через процес Replace Device.'
        },
        {
          q: 'Чому під час RMA обов’язково потрібно анулювати сертифікат несправного маршрутизатора?',
          a: 'B1-B2: Щоб ніхто не зміг пізніше під’єднати старий повернений маршрутизатор і видати його за вашу філію. Деталі Senior: Позначення старого шасі як `Invalid` і запуск `Send to Controllers` глобально відкликає довіру до нього площини керування на всіх Validator та Controller, захищаючи від крадіжки, перепродажу чи випадкового повторного використання в лабораторії.'
        },
        {
          q: 'Як зробити RMA філії швидким, коли ISP використовує статичні публічні IP (без DHCP)?',
          a: 'B1-B2: Запишіть невеликий готовий файл початкового запуску на USB-флешку, щоб місцевий персонал просто її під’єднав. Деталі Senior: Згенеруйте `ciscosdwan.cfg` у Manager зі статичним IP у VPN 0, шлюзом за замовчуванням, DNS, Org Name і Validator FQDN. Місцевий нетехнічний персонал вставляє USB-носій у порт, вмикає живлення, і маршрутизатор підключається автоматично без жодного введення команд у консолі.'
        },
        {
          q: 'Яка типова помилка трапляється, коли абсолютно новий Catalyst 8200/8300 прибуває прямо від Cisco?',
          a: 'B1-B2: Він часто завантажується у звичайному режимі IOS-XE замість режиму SD-WAN. Деталі Senior: Під час передпродажної підготовки перевіряйте `show version | include operating mode`. Якщо там Autonomous mode, переведіть у SD-WAN командою `controller-mode enable` й оновіть до еталонного релізу IOS-XE *до* відправлення заміни на віддалений майданчик без кваліфікованих інженерів.'
        }
      ],
      labExercise: {
        title: 'Виконайте симульований чекліст заміни обладнання за RMA',
        objectives: [
          'Упорядкувати резервне копіювання/анулювання старого шасі та синхронізацію нового серійного номера.',
          'Підготувати чекліст початкового запуску Day-0 через USB.',
          'Перевірити стан безпеки нульової довіри та маршрутизації після заміни.'
        ],
        steps: [
          'Перелічіть точні кроки в Manager: Export CSV -> Sync Smart Account -> Replace Device -> Invalidate Old -> Send to Controllers.',
          'Перевірте обов’язкові поля `ciscosdwan.cfg` (Org, vBond FQDN, статичний IP VPN 0, шлюз, DNS).',
          'Запишіть 3 перевірки валідації після заміни, які доводять коректне повернення Site-ID і System-IP.'
        ]
      }
    },
    {
      title: 'RMA i wymiana sprzętu — unieważnienie certyfikatu, zmiana numeru seryjnego i odtworzenie konfiguracji początkowej',
      designBrief:
        'Szybko i bezpiecznie wymień uszkodzone węzły brzegowe Catalyst 8000 SD-WAN w procedurze RMA, synchronizując numery seryjne Smart Account, unieważniając certyfikat starego urządzenia, przenosząc powiązanie szablonu i wykonując automatyczny rozruch początkowy.',
      overview:
        'Gdy router oddziałowy ulega awarii sprzętowej, sama wymiana urządzenia nigdy nie przywróci lokalizacji do sieci — ponieważ Catalyst SD-WAN uwierzytelnia każdy router za pomocą **sprzętowego certyfikatu SUDI/TPM i numeru seryjnego obudowy w Smart Account**. Czysta procedura RMA przenosi **Device Template, System IP, Site ID i zmienne** lokalizacji na obudowę zastępczą, jednocześnie **unieważniając stary uszkodzony numer seryjny**, aby nie mógł podszywać się pod oddział po ponownym uruchomieniu.',
      keyConcepts: [
        {
          term: 'Procedura Replace Device (Manager)',
          detail:
            'Nowoczesny interfejs Manager automatyzuje zamianę numeru seryjnego uszkodzonej obudowy na numer seryjny obudowy zastępczej — zachowując 100% zmiennych urządzenia, nazw hostów, System IP i Site ID bez usuwania danych historycznych.'
        },
        {
          term: 'Obowiązkowe unieważnienie certyfikatu',
          detail:
            'Oznacz stan certyfikatu uszkodzonego/zwracanego routera jako **Invalid** w Managerze i wypchnij zaktualizowaną listę do Controllers/Validators (`Send to Controllers`). Nigdy nie pozostawiaj skradzionej lub zwróconej w RMA obudowy jako zaufanej.'
        },
        {
          term: 'Rozruch początkowy Day-0 (`ciscosdwan.cfg`)',
          detail:
            'Wygeneruj wcześniej konfigurację rozruchową Day-0 dla routera zastępczego (zawierającą Org Name, Validator FQDN, OTP/UUID oraz IP WAN w VPN 0) na nośniku USB dla oddziałów bez DHCP / ze statycznym IP — pozwalając lokalnemu personelowi nietechnicznemu przywrócić oddział w kilka minut.'
        }
      ],
      architectureDetails: [
        {
          title: 'Synchronizacja Smart Account / PnP',
          detail:
            'Potwierdź, że numer seryjny obudowy zastępczej widnieje w Twoim Cisco Smart Account / Virtual Account (Plug and Play Connect) i uruchom `Sync Smart Account` w Managerze przed wygenerowaniem plików rozruchowych.'
        },
        {
          title: 'Wcześniejsze dopasowanie wersji oprogramowania',
          detail:
            'Upewnij się, że router zastępczy jest dostarczony z (lub zaktualizowany przez USB do) **złotego obrazu IOS-XE SD-WAN w trybie controller mode** zgodnego z produkcją jeszcze przed wysyłką do oddziału.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zweryfikuj, czy stary router jest wyłączony/odłączony przed przypisaniem identycznego `system-ip` do zamiennika. **Ryzyko:** brak unieważnienia certyfikatu obudowy zwróconej w RMA pozostawia ważną sklonowaną tożsamość na sprzęcie przekazanym zewnętrznej logistyce.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wyeksportuj dokładne zmienne CSV szablonu starego routera przed kliknięciem Replace Device. Jeśli obudowa zastępcza okaże się uszkodzona (DOA), przypisz ten sam plik CSV do zapasowej obudowy z półki w ciągu 5 minut.'
        }
      ],
      cliTitles: [
        'Weryfikacja trybu Controller-Mode i numeru seryjnego routera zastępczego (Simulated evidence)',
        'Walidacja odzyskania Control i OMP po RMA (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): obudowa zastępcza uruchamia się w trybie `Controller-Managed` z użyciem wcześniej przygotowanej konfiguracji USB, rejestruje się w Validatorze, pobiera przeniesiony szablon i podnosi Control + BFD + OMP pod pierwotnym `site-id` oraz `system-ip`.',
      troubleshooting: [
        {
          symptom: 'Router zastępczy pozostaje w trybie `Autonomous` lub odrzuca konfigurację rozruchową',
          causes: [
            'Fabrycznie nowy router uruchomił się w klasycznym trybie IOS-XE Autonomous zamiast trybu Controller-Managed.',
            'Plik rozruchowy nie nazywa się `ciscosdwan.cfg` w katalogu głównym dysku USB FAT32.'
          ],
          resolution: [
            'Uruchom `controller-mode enable` na konsoli (powoduje wyczyszczenie i restart do trybu SD-WAN).',
            'Zweryfikuj formatowanie USB FAT32 oraz dokładną nazwę pliku `ciscosdwan.cfg` w katalogu głównym.'
          ]
        },
        {
          symptom: 'Router zastępczy dociera do Validatora, ale uwierzytelnianie kończy się błędem (`CHASSIS_NOT_VALID`)',
          causes: [
            'Brak nowego numeru seryjnego w Manager `Sync Smart Account` lub brak oznaczenia jako `Valid`.',
            'Zaktualizowana lista numerów seryjnych nie została jeszcze wypchnięta przez `Send to Controllers`.'
          ],
          resolution: [
            'Uruchom `Sync Smart Account` w Managerze, potwierdź status `Valid` nowej obudowy i kliknij `Send to Controllers`.',
            'Zweryfikuj dokładność zegara NTP na routerze zastępczym przed ponownym uzgadnianiem certyfikatu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego samo przeniesienie pliku konfiguracji na zapasowy router SD-WAN NIE działa tak jak w klasycznym IOS?',
          a: 'B1-B2: Ponieważ SD-WAN sprawdza wbudowany sprzętowy numer seryjny i certyfikat bezpieczeństwa każdego routera. Szczegóły Senior: Catalyst SD-WAN wymusza tożsamość zero-trust przez sprzętowe certyfikaty TPM/SUDI powiązane z numerami seryjnymi Smart Account (`vedge.csv`). Zapasowa obudowa musi zostać zsynchronizowana, oznaczona jako `Valid` i powiązana ze zmiennymi szablonu lokalizacji w procedurze Replace Device.'
        },
        {
          q: 'Dlaczego podczas RMA trzeba unieważnić certyfikat uszkodzonego routera?',
          a: 'B1-B2: Aby nikt nie mógł później podłączyć starego zwróconego routera i podszyć się pod Twój oddział. Szczegóły Senior: Oznaczenie starej obudowy jako `Invalid` i uruchomienie `Send to Controllers` globalnie cofa jej zaufanie w płaszczyźnie sterowania na każdym Validatorze i Controllerze, chroniąc przed kradzieżą, odsprzedażą lub przypadkowym ponownym użyciem w laboratorium.'
        },
        {
          q: 'Jak przyspieszyć RMA w oddziale, gdy ISP używa statycznych publicznych adresów IP (bez DHCP)?',
          a: 'B1-B2: Umieść mały gotowy plik rozruchowy na dysku USB, aby lokalny personel tylko go podłączył. Szczegóły Senior: Wygeneruj `ciscosdwan.cfg` w Managerze zawierający statyczny IP w VPN 0, bramę domyślną, DNS, Org Name i Validator FQDN. Lokalny pracownik nietechniczny wkłada dysk USB do portu, włącza zasilanie, a router przyłącza się automatycznie bez wpisywania komend w konsoli.'
        },
        {
          q: 'Jaki częsty błąd zdarza się, gdy fabrycznie nowy Catalyst 8200/8300 przychodzi prosto z Cisco?',
          a: 'B1-B2: Często uruchamia się w zwykłym trybie IOS-XE zamiast trybu SD-WAN. Szczegóły Senior: Podczas przygotowania weryfikuj `show version | include operating mode`. Jeśli to Autonomous mode, przekonwertuj go za pomocą `controller-mode enable` i zaktualizuj do złotego wydania IOS-XE *przed* wysyłką zamiennika do zdalnej lokalizacji bez wykwalifikowanych inżynierów.'
        }
      ],
      labExercise: {
        title: 'Wykonaj symulowaną listę kontrolną wymiany RMA',
        objectives: [
          'Uporządkować kopię zapasową/unieważnienie starej obudowy i synchronizację nowego numeru seryjnego.',
          'Przygotować listę kontrolną rozruchu Day-0 z USB.',
          'Zweryfikować stan zero-trust oraz routingu po wymianie.'
        ],
        steps: [
          'Wypisz dokładne kroki w Managerze: Export CSV -> Sync Smart Account -> Replace Device -> Invalidate Old -> Send to Controllers.',
          'Sprawdź wymagane pola `ciscosdwan.cfg` (Org, vBond FQDN, statyczny IP VPN 0, brama, DNS).',
          'Zapisz 3 kontrole walidacyjne po wymianie potwierdzające powrót oryginalnego Site-ID/System-IP.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. sdwan5d1-auto-rest-api-auth
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-auto-rest-api-auth',
    {
      title: 'REST API Catalyst SD-WAN — автентифікація сеансів, токени XSRF, поділ на сторінки та обмеження частоти запитів',
      designBrief:
        'Безпечно й надійно використовуйте REST API Catalyst SD-WAN Manager в автоматизації робочого середовища, реалізувавши сеансові файли cookie (`JSESSIONID`), заголовки токенів XSRF, перевірку сертифікатів TLS, поділ на сторінки та обмеження частоти запитів зі збільшенням пауз.',
      overview:
        'Кожен клік у веб-інтерфейсі Catalyst SD-WAN Manager викликає документований **REST API** (`https://<manager>/dataservice/...`). Промислові сценарії автоматизації мають дотримуватися суворої **безпеки сеансів**: автентифікуватися через `/j_security_check` для отримання cookie `JSESSIONID`, запитувати анти-CSRF токен із `/dataservice/client/token` (заголовок `X-XSRF-TOKEN` для всіх викликів POST/PUT/DELETE), **завжди виконувати перевірку сертифікатів TLS**, коректно обробляти великі парки пристроїв і виконувати відступ (backoff) при `429`/обмеженні частоти запитів.',
      keyConcepts: [
        {
          term: 'Подвійний захист токенами (`JSESSIONID` + `X-XSRF-TOKEN`)',
          detail:
            'Запити `GET` лише для читання потребують тільки автентифікованого сеансового cookie `JSESSIONID`. Мутувальні запити (`POST`, `PUT`, `DELETE`) *додатково* вимагають заголовок `X-XSRF-TOKEN`, отриманий через `GET /dataservice/client/token`.'
        },
        {
          term: 'Сувора валідація TLS (жодних небезпечних прапорців)',
          detail:
            'Ніколи не вимикайте перевірку сертифікатів TLS у промислових скриптах. Завантажуйте довірений пакет Enterprise Root CA через `ssl.create_default_context(cafile=...)` або `REQUESTS_CA_BUNDLE`, щоб автоматизація залишалася захищеною від перехоплення облікових даних (MITM).'
        },
        {
          term: 'Обмеження частоти, паралелізм і вихід із сеансу',
          detail:
            'Manager обмежує кількість одночасних викликів API, щоб захистити чутливість Neo4j і вебінтерфейсу. Повторно використовуйте один постійний сеанс на завдання, обмежуйте кількість паралельних потоків, реалізуйте експоненційний backoff на HTTP `429`/`503` і завжди викликайте `/logout` у блоці `finally`, щоб сеанси не витікали.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виділений сервісний обліковий запис RBAC',
          detail:
            'Створюйте API-користувачів із мінімальними привілеями (наприклад, `readonly-auditor` проти `iac-deployer`) замість використання `admin`. Передавайте облікові дані виключно через змінні середовища або Secrets Manager (Vault/AWS SM) — ніколи не зберігайте паролі у коді.'
        },
        {
          title: 'Опитування статусу асинхронних завдань',
          detail:
            'Прив’язка шаблонів і оновлення ПЗ миттєво повертають `processId` (`{"id": "..."}`). Автоматизація має опитувати `GET /dataservice/device/action/status/<processId>` до переходу `status == "done"`, а не вважати операцію успішною одразу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевіряйте URL-адреси та корисні навантаження API на тестовому Manager або dry-run ендпоїнті перед зміною промислових шаблонів. **Ризик:** неконтрольовані паралельні цикли `GET` по 1,000 маршрутизаторах можуть вичерпати ресурси веб-інтерфейсу Manager для чергових інженерів NOC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди зберігайте поточне корисне навантаження JSON (`GET`) у версіонований файл резервної копії *перед* виконанням будь-якого мутувального `PUT` чи `POST`, що забезпечує миттєвий програмний відкат у разі провалу валідаційного тесту.'
        }
      ],
      cliTitles: [
        'Процес автентифікації сеансу API та заголовка XSRF (Simulated evidence)',
        'Приклад JSON-відповіді: /dataservice/device (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): автентифікація успішно проходить із перевіреним TLS через корпоративний Root CA, отримує дійсний `X-XSRF-TOKEN` і повертає структурований JSON-інвентар із `/dataservice/device`, підтверджуючи, що `EDGE-LON-01` має 4 керівні з’єднання та `6/6` сеансів BFD у стані UP.',
      troubleshooting: [
        {
          symptom: 'API `GET` повертає HTTP 200, але кожен `POST`/`PUT` завершується помилкою HTTP 403 Forbidden',
          causes: [
            'Відсутній або застарілий HTTP-заголовок `X-XSRF-TOKEN` у мутувальних запитах.',
            'Роль RBAC сервісного облікового запису має права лише для читання (Read-Only).'
          ],
          resolution: [
            'Отримайте свіжий токен із `/dataservice/client/token` з тим самим сховищем cookie і додайте `X-XSRF-TOKEN`.',
            'Перевірте права User Group у Manager для сервісного облікового запису API.'
          ]
        },
        {
          symptom: 'Скрипти періодично отримують HTTP 429 або гальмують інтерфейс Manager під час планових запусків cron',
          causes: [
            'Надто багато одночасних потоків API одночасно навантажують ендпоїнти `/dataservice/statistics`.',
            'Скрипт ніколи не завершує сеанс, вичерпуючи активні слоти HTTP-сеансів.'
          ],
          resolution: [
            'Обмежте паралелізм до 2-4 воркерів, додайте експоненційний backoff із джитером при 429/503 і викликайте `/logout` у блоці `finally`.',
            'Кешуйте повільно змінні дані інвентаризації замість повторного опитування щохвилини.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому виклики `POST` і `PUT` до Catalyst SD-WAN Manager повертають 403 навіть одразу після входу?',
          a: 'B1-B2: У вас є cookie входу, але ви забули додатковий токен безпеки, потрібний для внесення змін. Деталі Senior: Manager застосовує захист від Cross-Site Request Forgery. Після того як `/j_security_check` встановлює `JSESSIONID`, кожен мутувальний виклик повинен також містити заголовок `X-XSRF-TOKEN`, отриманий через `GET /dataservice/client/token`.'
        },
        {
          q: 'Чому промислові скрипти SD-WAN API НІКОЛИ не повинні вимикати перевірку сертифікатів TLS?',
          a: 'B1-B2: Вимкнення перевірки сертифікатів дозволяє зловмисникам непомітно вкрасти пароль адміністратора. Деталі Senior: Відключення валідації TLS піддає токени API та облікові дані атаці man-in-the-middle. Завжди налаштовуйте довірений пакет Enterprise Root CA через `cafile` / `REQUESTS_CA_BUNDLE`, щоб з’єднання аварійно закривалися при підміні чи простроченні сертифікатів.'
        },
        {
          q: 'Як відстежити, чи справді успішно завершилося застосування шаблону, запущене через REST API?',
          a: 'B1-B2: Збережіть повернутий ідентифікатор завдання і перевіряйте його ендпоїнт статусу, доки не з’явиться повідомлення про завершення. Деталі Senior: Мутувальні ендпоїнти асинхронні й одразу повертають HTTP 200 із `processId`. Опитуйте `GET /dataservice/device/action/status/<processId>` із затримкою, доки `status` не стане `done` або `failure`, а потім розберіть журнали валідації по кожному пристрою.'
        },
        {
          q: 'Яка проста звичка запобігає поступовому падінню чи уповільненню веб-інтерфейсу Manager через cron-скрипти?',
          a: 'B1-B2: Акуратно завершувати сеанс після роботи й обмежувати кількість одночасних запитів. Деталі Senior: Повторно використовуйте постійні сеанси, обмежуйте паралелізм, віддавайте перевагу груповим/підсумковим ендпоїнтам замість циклів по кожному пристрою, додавайте backoff при `429`/`503` і завжди закривайте сеанси через `/logout` у блоці `try/finally`.'
        }
      ],
      labExercise: {
        title: 'Спроєктуйте безпечний процес аудиту лише для читання через REST API',
        objectives: [
          'Простежити життєвий цикл `/j_security_check`, `/client/token`, `/device` і `/logout`.',
          'Перевірити підключення пакета TLS CA та облікових даних зі змінних середовища.',
          'Задокументувати логіку асинхронного опитування `processId`.'
        ],
        steps: [
          'Намалюйте 4-крокову діаграму послідовності HTTPS, виділивши cookie jar і заголовок `X-XSRF-TOKEN`.',
          'Перелічіть 3 групи RBAC із мінімальними привілеями для облікових записів API (`auditor`, `ops-triage`, `iac-deployer`).',
          'Визначте параметри експоненційного backoff для відповідей HTTP `429`/`503`.'
        ]
      }
    },
    {
      title: 'REST API Catalyst SD-WAN — uwierzytelnianie sesji, tokeny XSRF, stronicowanie i limity częstotliwości żądań',
      designBrief:
        'Bezpiecznie i niezawodnie korzystaj z REST API Catalyst SD-WAN Manager w automatyzacji produkcyjnej, wdrażając sesyjne pliki cookie (`JSESSIONID`), nagłówki tokenów XSRF, sprawdzanie certyfikatów TLS, stronicowanie i ograniczanie częstotliwości żądań z wydłużaniem przerw.',
      overview:
        'Każde kliknięcie w GUI Catalyst SD-WAN Manager wywołuje udokumentowane **REST API** (`https://<manager>/dataservice/...`). Produkcyjne skrypty automatyzacji muszą przestrzegać ścisłego **bezpieczeństwa sesji**: uwierzytelniać się przez `/j_security_check`, aby uzyskać plik cookie `JSESSIONID`, pobierać token anty-CSRF z `/dataservice/client/token` (nagłówek `X-XSRF-TOKEN` dla wszystkich żądań POST/PUT/DELETE), **zawsze wymuszać weryfikację certyfikatów TLS**, sprawnie obsługiwać duże floty i łagodnie wycofywać się (backoff) przy `429`/limitach żądań.',
      keyConcepts: [
        {
          term: 'Podwójne zabezpieczenie tokenami (`JSESSIONID` + `X-XSRF-TOKEN`)',
          detail:
            'Żądania `GET` tylko do odczytu wymagają wyłącznie uwierzytelnionego pliku cookie sesji `JSESSIONID`. Żądania modyfikujące (`POST`, `PUT`, `DELETE`) *dodatkowo* wymagają nagłówka `X-XSRF-TOKEN` pobranego z `GET /dataservice/client/token`.'
        },
        {
          term: 'Ścisła walidacja TLS (zero flag wyłączających weryfikację)',
          detail:
            'Nigdy nie wyłączaj weryfikacji certyfikatów TLS w skryptach produkcyjnych. Załaduj zaufany pakiet Enterprise Root CA przez `ssl.create_default_context(cafile=...)` lub `REQUESTS_CA_BUNDLE`, aby automatyzacja pozostała odporna na kradzież poświadczeń MITM.'
        },
        {
          term: 'Limity żądań, współbieżność i wylogowanie',
          detail:
            'Manager ogranicza równoczesne wywołania API, aby chronić responsywność Neo4j i GUI. Ponownie używaj jednej trwałej sesji na zadanie, ograniczaj wątki równoległe, stosuj wykładniczy backoff dla HTTP `429`/`503` i zawsze wywołuj `/logout` w bloku `finally`, aby sesje nie wyciekały.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dedykowane konto usługowe RBAC',
          detail:
            'Twórz konta API o najmniejszych uprawnieniach (np. `readonly-auditor` vs `iac-deployer`) zamiast używać `admin`. Wstrzykuj poświadczenia wyłącznie przez zmienne środowiskowe lub Secrets Manager (Vault/AWS SM) — nigdy nie wpisuj haseł na sztywno w kodzie.'
        },
        {
          title: 'Odpytywanie statusu zadań asynchronicznych',
          detail:
            'Przypinanie szablonów i aktualizacje oprogramowania zwracają natychmiast `processId` (`{"id": "..."}`). Automatyzacja musi odpytywać `GET /dataservice/device/action/status/<processId>`, aż `status == "done"`, zamiast zakładać natychmiastowy sukces.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Sprawdź adresy URL i ładunki API na testowym Managerze lub punkcie końcowym dry-run przed modyfikacją szablonów produkcyjnych. **Ryzyko:** nieograniczone równoległe pętle `GET` na 1,000 routerach potrafią zagłodzić interfejs WWW Managera dla dyżurnych inżynierów NOC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze zapisuj bieżący ładunek JSON (`GET`) do wersjonowanego pliku kopii zapasowej *przed* wysłaniem jakiegokolwiek modyfikującego `PUT` lub `POST`, co umożliwia natychmiastowe programowe wycofanie zmiany w razie niepowodzenia testów walidacyjnych.'
        }
      ],
      cliTitles: [
        'Przepływ uwierzytelniania sesji API i nagłówka XSRF (Simulated evidence)',
        'Przykładowa odpowiedź JSON: /dataservice/device (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): uwierzytelnianie kończy się sukcesem przez zweryfikowany TLS z użyciem firmowego Root CA, pobiera ważny `X-XSRF-TOKEN` i zwraca ustrukturyzowany inwentarz JSON z `/dataservice/device` potwierdzający, że `EDGE-LON-01` ma 4 połączenia sterujące i `6/6` sesji BFD w stanie UP.',
      troubleshooting: [
        {
          symptom: 'Wywołanie API `GET` zwraca HTTP 200, ale każde `POST`/`PUT` kończy się błędem HTTP 403 Forbidden',
          causes: [
            'Brakujący lub nieaktualny nagłówek HTTP `X-XSRF-TOKEN` przy żądaniach modyfikujących.',
            'Rola RBAC konta usługowego ma wyłącznie uprawnienia Read-Only.'
          ],
          resolution: [
            'Pobierz świeży token z `/dataservice/client/token` przy użyciu tego samego zestawu plików cookie i dołącz `X-XSRF-TOKEN`.',
            'Sprawdź uprawnienia User Group w Managerze dla konta usługowego API.'
          ]
        },
        {
          symptom: 'Skrypty sporadycznie otrzymują HTTP 429 lub spowalniają GUI Managera podczas cyklicznych zadań cron',
          causes: [
            'Zbyt wiele równoległych wątków API uderzających naraz w punkty końcowe `/dataservice/statistics`.',
            'Skrypt nigdy się nie wylogowuje, wyczerpując aktywne sloty sesji HTTP.'
          ],
          resolution: [
            'Ogranicz współbieżność do 2-4 wątków roboczych, dodaj wykładniczy backoff z jitterem dla 429/503 i wywołuj `/logout` w bloku `finally`.',
            'Buforuj wolno zmieniające się dane inwentaryzacji zamiast odpytywać je co minutę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wywołania `POST` i `PUT` do Catalyst SD-WAN Manager zwracają 403 nawet zaraz po zalogowaniu?',
          a: 'B1-B2: Masz plik cookie logowania, ale zapomniałeś o dodatkowym tokenie bezpieczeństwa wymaganym do wprowadzania zmian. Szczegóły Senior: Manager wymusza ochronę przed Cross-Site Request Forgery. Po tym, jak `/j_security_check` ustawi `JSESSIONID`, każde żądanie modyfikujące musi dodatkowo zawierać nagłówek `X-XSRF-TOKEN` pobrany przez `GET /dataservice/client/token`.'
        },
        {
          q: 'Dlaczego produkcyjne skrypty API SD-WAN NIGDY nie mogą wyłączać weryfikacji certyfikatów TLS?',
          a: 'B1-B2: Wyłączenie sprawdzania certyfikatów pozwala napastnikom po cichu wykraść hasło administratora. Szczegóły Senior: Wyłączenie walidacji TLS naraża tokeny API i poświadczenia na przechwycenie man-in-the-middle. Zawsze konfiguruj zaufany pakiet Enterprise Root CA przez `cafile` / `REQUESTS_CA_BUNDLE`, aby połączenia kończyły się błędem przy fałszywych lub wygasłych certyfikatach.'
        },
        {
          q: 'Jak sprawdzić, czy wypchnięcie szablonu uruchomione przez REST API faktycznie się powiodło?',
          a: 'B1-B2: Zapisz zwrócony identyfikator zadania i odpytuj jego punkt końcowy statusu, aż zgłosi zakończenie. Szczegóły Senior: Punkty końcowe modyfikacji działają asynchronicznie i od razu zwracają HTTP 200 z `processId`. Odpytuj `GET /dataservice/device/action/status/<processId>` z narastającą przerwą, aż `status` przyjmie wartość `done` lub `failure`, a następnie przeanalizuj logi walidacji dla poszczególnych urządzeń.'
        },
        {
          q: 'Jaki prosty nawyk zapobiega powolnemu zawieszaniu lub spowalnianiu interfejsu WWW Managera przez skrypty cron?',
          a: 'B1-B2: Wyloguj się czysto po zakończeniu i ogranicz liczbę równoczesnych żądań. Szczegóły Senior: Ponownie używaj trwałych sesji, ograniczaj współbieżność, wybieraj punkty zbiorcze zamiast pętli po każdym urządzeniu, dodawaj backoff przy `429`/`503` i zawsze zamykaj sesje przez `/logout` w bloku `try/finally`.'
        }
      ],
      labExercise: {
        title: 'Rozpisz bezpieczny przepływ audytu REST API tylko do odczytu',
        objectives: [
          'Prześledzić cykl życia `/j_security_check`, `/client/token`, `/device` i `/logout`.',
          'Zweryfikować wstrzykiwanie pakietu TLS CA oraz poświadczeń ze zmiennych środowiskowych.',
          'Udokumentować logikę asynchronicznego odpytywania `processId`.'
        ],
        steps: [
          'Narysuj 4-etapowy diagram sekwencji HTTPS podkreślający cookie jar oraz nagłówek `X-XSRF-TOKEN`.',
          'Wymień 3 grupy RBAC o najmniejszych uprawnieniach dla kont API (`auditor`, `ops-triage`, `iac-deployer`).',
          'Zaprojektuj parametry wykładniczego backoff dla odpowiedzi HTTP `429`/`503`.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. sdwan5d1-auto-python-inventory
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-auto-python-inventory',
    {
      title: 'Автоматизація інвентаризації та перевірок стану на Python — аудит керівних з’єднань, відмов BFD і строків дії сертифікатів',
      designBrief:
        'Створіть інструмент аудиту на Python 3.11+ без зовнішніх залежностей (зі стандартними `urllib`/`json`/`ssl` або підготовленими тестовими даними JSON), щоб безперервно виявляти недоступні граничні вузли, зменшення кількості сеансів BFD, аномалії площини керування й сертифікати, строк дії яких добігає кінця.',
      overview:
        'Ручні перевірки у таблицях пропускають прихований дрейф — наприклад, коли філія втрачає 1 із 4 сеансів BFD або сертифікат спливає за 25 днів. Чистий **скрипт аудиту на Python** отримує стан пристроїв, керівних з’єднань, лічильників BFD і чинності сертифікатів із JSON-експортів або REST API Manager, застосовує детерміновані **пороги pass/warn/fail** і формує машинозчитувані звіти для CI/CD або NOC.',
      keyConcepts: [
        {
          term: 'Архітектура на stdlib без зовнішніх залежностей',
          detail:
            'Використання стандартної бібліотеки Python 3.11+ (`json`, `dataclasses`, `datetime`, `ssl`, `urllib.request`) усуває крихкі зовнішні пакети, прискорює збирання контейнерів і легко проходить суворі корпоративні перевірки безпеки.'
        },
        {
          term: 'Детерміновані пороги відповідності',
          detail:
            'Перевіряйте конкретні інваріанти для кожного майданчика: `reachability == "reachable"`, `bfdSessionsUp == bfdSessions`, `controlConnections >= expected_min` і `days_until_cert_expiry >= 60` (Warn на 60д, Critical на 30д).'
        },
        {
          term: 'Дієвий структурований вивід',
          detail:
            'Формуйте одночасно зручну для читання підсумкову таблицю (відсортовану від найгірших випадків) і суворий JSON-звіт (`findings[]`, `severity`, `remediation`), придатний для нічного запуску в GitHub Actions/GitLab CI або надсилання до Slack/Teams через webhook.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відокремлення I/O від чистої оцінки',
          detail:
            'Відокремлюйте отримання даних через HTTP API від чистих функцій оцінки стану на Python, щоб правила аудиту можна було на 100% тестувати модульно в автономному режимі за допомогою тестових файлів JSON (`unittest`), жодного разу не торкаючись живих мережевих пристроїв.'
        },
        {
          title: 'Керування кодами завершення',
          detail:
            'Повертайте код завершення `0`, коли всі пристрої проходять перевірку, `1` для попереджень (наприклад, сертифікат <60д) і `2` для критичних знахідок (наприклад, майданчик недоступний / деградація BFD), дозволяючи автоматично блокувати ворота CI/CD перед оновленнями.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди запускайте аудит інвентаризації під обліковим записом Manager лише для читання з увімкненою перевіркою TLS (`ssl.create_default_context()`). **Ризик:** ніколи не комітьте живі знімки інвентаризації з реальними IP-адресами чи серійними номерами у публічні Git-репозиторії.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Аудити стану лише для читання не вносять жодних змін до маршрутизаторів чи шаблонів Manager. Зберігайте пороги аудиту під контролем версій у Git, щоб коригування правил сповіщень проходило через Pull Request і легко відкочувалося.'
        }
      ],
      cliTitles: [
        'Фрагмент чистої функції оцінки стану на Python (Simulated evidence)',
        'Приклад CLI-виводу аудиту (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): чиста функція оцінки детерміновано перевіряє доступність, співвідношення BFD і строк дії сертифікатів, виводячи рівні критичності від найгіршого до справного (`CRIT`, `WARN`, `PASS`) та ненульові коди завершення для перевірок у CI/CD.',
      troubleshooting: [
        {
          symptom: 'Скрипт аварійно завершується з `KeyError` або `TypeError` на щойно підключених неналаштованих маршрутизаторах',
          causes: [
            'Manager повертає `null` або пропускає поля `bfdSessionsUp` чи `certExpiry` для маршрутизаторів, які ще не повністю прив’язані до шаблону.'
          ],
          resolution: [
            'Використовуйте захисне звернення `.get()` із безпечними значеннями за замовчуванням і явно класифікуйте відсутню телеметрію як `UNKNOWN`, замість того щоб ламати аудит усього парку.'
          ]
        },
        {
          symptom: 'Розрахунок строку дії сертифіката видає хибну кількість днів на межі переходу на літній час або часових поясів',
          causes: [
            'Порівняння наївних об’єктів `datetime` із часово-обізнаними (timezone-aware) мітками часу UTC від API Manager.'
          ],
          resolution: [
            'Завжди нормалізуйте обидві мітки часу до `timezone.utc` перед відніманням (`(expiry - now).days`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Python-аудиторі SD-WAN варто відокремлювати завантаження з API від логіки оцінки стану?',
          a: 'B1-B2: Щоб можна було безпечно протестувати всі правила сповіщень офлайн без живих маршрутизаторів. Деталі Senior: Чисті функції оцінки приймають розпарсені словники JSON і повертають структуровані висновки. Можна написати швидкі набори `unittest`, що покривають граничні випадки (деградація BFD, завершення сертифіката, поля null) у CI/CD перед запуском на продакшені.'
        },
        {
          q: 'Чому перевірка `bfdSessionsUp < bfdSessions` корисніша, ніж лише перевірка `reachability == reachable`?',
          a: 'B1-B2: Філія все ще може бути онлайн через один канал, тоді як її резервний інтернет або тунель MPLS непомітно впав. Деталі Senior: SD-WAN із двома ISP приховує відмову одного каналу від користувачів завдяки плавному перемиканню. Аудит точних співвідношень BFD виявляє часткові збої та мертві резервні канали *до того*, як відмовить основний канал і станеться повний простій.'
        },
        {
          q: 'Як коди завершення роблять Python-скрипт аудиту безпосередньо корисним в автоматизованих конвеєрах оновлення?',
          a: 'B1-B2: Зелений (0) означає безпечно продовжувати; червоний (ненульовий) автоматично зупиняє конвеєр. Деталі Senior: Запуск аудитора як попередньої перевірки перед кампанією оновлення блокує виконання, якщо будь-яке цільове кільце містить деградований BFD, недоступних сусідів або прострочені сертифікати — запобігаючи накладанню збоїв.'
        },
        {
          q: 'Які практики безпеки мають регулювати автоматизований експорт інвентаризації SD-WAN?',
          a: 'B1-B2: Використовуйте облікові записи лише для читання, перевіряйте сертифікати TLS і не зберігайте експортовані файли в публічних репозиторіях. Деталі Senior: Забезпечуйте мінімальні привілеї RBAC у Manager, завантажуйте облікові дані через змінні середовища/Vault, перевіряйте сертифікати HTTPS належним пакетом Root CA і маскуйте чутливі серійні номери та публічні IP перед архівуванням артефактів.'
        }
      ],
      labExercise: {
        title: 'Створіть специфікацію автономно тестованого аудитора парку SD-WAN',
        objectives: [
          'Спроєктувати схему тестового вхідного JSON із 4 різними станами майданчиків.',
          'Визначити пороги `PASS`, `WARN`, `CRIT` та коди завершення.',
          'Написати ідеї для 5 модульних тестів `unittest`, що покривають граничні випадки.'
        ],
        steps: [
          'Створіть записи фікстури, які представляють: Healthy, BFD Degraded, Cert <60d, Cert <30d та Unreachable.',
          'Переконайтеся, що всі обчислення дат використовують часово-обізнані мітки UTC.',
          'Перевірте очікуваний табличний вивід у CLI та поведінку ненульового коду завершення.'
        ]
      }
    },
    {
      title: 'Automatyzacja inwentaryzacji i kontroli stanu w Pythonie — audyt połączeń sterujących, awarii BFD i terminów ważności certyfikatów',
      designBrief:
        'Utwórz narzędzie audytowe w Pythonie 3.11+ bez zewnętrznych zależności (ze standardowymi `urllib`/`json`/`ssl` lub przygotowanymi danymi testowymi JSON), aby stale wykrywać niedostępne węzły brzegowe, spadki liczby sesji BFD, anomalie płaszczyzny sterowania i wygasające certyfikaty.',
      overview:
        'Ręczne przeglądy w arkuszach kalkulacyjnych przeoczają cichy dryf — na przykład utratę 1 z 4 sesji BFD w oddziale lub wygaśnięcie certyfikatu za 25 dni. Czysty **skrypt audytowy w Pythonie** pobiera stan urządzeń, połączeń sterujących, liczników BFD i ważności certyfikatów z eksportów JSON lub REST API Managera, stosuje deterministyczne **progi pass/warn/fail** i generuje czytelne dla maszyn raporty dla CI/CD lub NOC.',
      keyConcepts: [
        {
          term: 'Architektura stdlib bez zewnętrznych zależności',
          detail:
            'Wykorzystanie biblioteki standardowej Pythona 3.11+ (`json`, `dataclasses`, `datetime`, `ssl`, `urllib.request`) eliminuje kruche pakiety zewnętrzne, przyspiesza budowanie kontenerów i bez trudu przechodzi rygorystyczne firmowe skany bezpieczeństwa.'
        },
        {
          term: 'Deterministyczne progi zgodności',
          detail:
            'Sprawdzaj konkretne niezmienniki dla każdej lokalizacji: `reachability == "reachable"`, `bfdSessionsUp == bfdSessions`, `controlConnections >= expected_min` oraz `days_until_cert_expiry >= 60` (Warn przy 60d, Critical przy 30d).'
        },
        {
          term: 'Użyteczne wyjście ustrukturyzowane',
          detail:
            'Emituj zarówno czytelną tabelę podsumowania (posortowaną od najgorszych przypadków), jak i ścisły raport JSON (`findings[]`, `severity`, `remediation`), odpowiedni dla nocnych uruchomień GitHub Actions/GitLab CI lub webhooków Slack/Teams.'
        }
      ],
      architectureDetails: [
        {
          title: 'Rozdzielenie I/O od czystej ewaluacji',
          detail:
            'Oddziel pobieranie przez HTTP API od czystych funkcji oceniających stan w Pythonie, dzięki czemu reguły audytu mogą być w 100% testowane jednostkowo offline na plikach testowych JSON (`unittest`) bez dotykania żywych urządzeń sieciowych.'
        },
        {
          title: 'Zarządzanie kodami wyjścia',
          detail:
            'Zwracaj kod wyjścia `0`, gdy wszystkie urządzenia spełniają wymogi, `1` dla ostrzeżeń (np. certyfikat <60d) i `2` dla ustaleń krytycznych (np. lokalizacja nieosiągalna / zdegradowane BFD), umożliwiając automatyczne blokowanie bramek CI/CD przed aktualizacjami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze uruchamiaj audyty inwentaryzacji z konta Managera tylko do odczytu i włączoną weryfikacją TLS (`ssl.create_default_context()`). **Ryzyko:** nigdy nie zatwierdzaj do publicznych repozytoriów Git zrzutów inwentarza zawierających prawdziwe adresy IP lub numery seryjne.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Audyty stanu tylko do odczytu nie wprowadzają żadnych zmian na routerach ani w szablonach Managera. Wersjonuj progi audytu w Git, aby strojenie reguł alertów przechodziło przegląd Pull Request i mogło zostać czysto cofnięte.'
        }
      ],
      cliTitles: [
        'Fragment czystej funkcji oceny stanu w Pythonie (Simulated evidence)',
        'Przykładowe wyjście audytu CLI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): czysta funkcja oceniająca deterministycznie sprawdza osiągalność, proporcje BFD oraz ważność certyfikatów, raportując poziomy ważności od najgorszego (`CRIT`, `WARN`, `PASS`) i niezerowe kody wyjścia dla bramek CI/CD.',
      troubleshooting: [
        {
          symptom: 'Skrypt przerywa działanie błędem `KeyError` lub `TypeError` na świeżo przyłączonych nieskonfigurowanych routerach',
          causes: [
            'Manager zwraca `null` lub pomija pola `bfdSessionsUp` albo `certExpiry` dla routerów, które nie są jeszcze w pełni przypięte do szablonu.'
          ],
          resolution: [
            'Stosuj defensywne odczyty `.get()` z bezpiecznymi wartościami domyślnymi i klasyfikuj brakującą telemetrię jawnie jako `UNKNOWN`, zamiast przerywać audyt całej floty.'
          ]
        },
        {
          symptom: 'Obliczanie terminu wygaśnięcia certyfikatu podaje błędną liczbę dni na granicy zmiany czasu lub stref czasowych',
          causes: [
            'Porównywanie naiwnych obiektów `datetime` ze znacznikami czasu UTC świadomymi strefy (timezone-aware) z API Managera.'
          ],
          resolution: [
            'Zawsze normalizuj oba znaczniki czasu do `timezone.utc` przed odejmowaniem (`(expiry - now).days`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w audytorze SD-WAN w Pythonie należy oddzielić pobieranie z API od logiki oceny kondycji?',
          a: 'B1-B2: Aby móc bezpiecznie przetestować wszystkie reguły alertów offline bez potrzeby posiadania żywych routerów. Szczegóły Senior: Czyste funkcje oceniające przyjmują sparsowane słowniki JSON i zwracają ustrukturyzowane wyniki. Możesz napisać szybkie zestawy `unittest` sprawdzające przypadki brzegowe (degradacja BFD, wygasający certyfikat, pola null) w CI/CD przed uruchomieniem produkcyjnym.'
        },
        {
          q: 'Dlaczego sprawdzanie `bfdSessionsUp < bfdSessions` jest bardziej użyteczne niż samo sprawdzanie `reachability == reachable`?',
          a: 'B1-B2: Oddział może nadal działać na jednym łączu, podczas gdy jego zapasowy internet lub tunel MPLS po cichu przestał działać. Szczegóły Senior: SD-WAN z dwoma ISP ukrywa awarię pojedynczego łącza przed użytkownikami dzięki płynnym przełączeniom. Audyt dokładnych proporcji BFD wykrywa częściowe degradacje i martwe łącza zapasowe *zanim* padnie łącze główne i nastąpi całkowity przestój.'
        },
        {
          q: 'W jaki sposób kody wyjścia czynią skrypt audytowy w Pythonie bezpośrednio użytecznym w zautomatyzowanych potokach aktualizacji?',
          a: 'B1-B2: Zielony (0) oznacza bezpieczną kontynuację; czerwony (niezerowy) automatycznie zatrzymuje potok. Szczegóły Senior: Uruchomienie audytora jako bramki wstępnej przed kampanią aktualizacji blokuje wykonanie, jeśli dowolny pierścień docelowy zawiera zdegradowane BFD, nieosiągalne węzły lub wygasające certyfikaty — zapobiegając nakładającym się awariom.'
        },
        {
          q: 'Jakie praktyki bezpieczeństwa muszą obowiązywać przy zautomatyzowanym eksporcie inwentarza SD-WAN?',
          a: 'B1-B2: Używaj logowań tylko do odczytu, weryfikuj certyfikaty TLS i trzymaj wyeksportowane pliki poza publicznymi repozytoriami. Szczegóły Senior: Wymuszaj rolę RBAC Managera o najmniejszych uprawnieniach tylko do odczytu, ładuj poświadczenia przez zmienne środowiskowe/Vault, weryfikuj certyfikaty HTTPS właściwym pakietem Root CA i maskuj wrażliwe numery seryjne oraz publiczne IP przed archiwizacją artefaktów.'
        }
      ],
      labExercise: {
        title: 'Zaprojektuj specyfikację audytora floty SD-WAN testowalnego offline',
        objectives: [
          'Zaprojektować schemat danych testowych JSON z 4 różnymi stanami lokalizacji.',
          'Określić progi `PASS`, `WARN`, `CRIT` oraz kody wyjścia.',
          'Zapisać pomysły na 5 przypadków testowych `unittest` pokrywających przypadki brzegowe.'
        ],
        steps: [
          'Utwórz wpisy danych testowych reprezentujące: Healthy, BFD Degraded, Cert <60d, Cert <30d oraz Unreachable.',
          'Upewnij się, że cała arytmetyka dat korzysta ze znaczników czasu UTC świadomych strefy.',
          'Zweryfikuj oczekiwane wyjście tabeli CLI i zachowanie niezerowego kodu wyjścia.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. sdwan5d1-auto-ansible-terraform
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-auto-ansible-terraform',
    {
      title: 'Інфраструктура як код — робочі процеси з провайдером Terraform `sdwan` і колекцією Ansible',
      designBrief:
        'Налагодьте керування конфігураціями Catalyst SD-WAN у промисловому масштабі, поєднавши провайдер Terraform `CiscoDevNet/sdwan` для декларативного опису стану політик і шаблонів із колекцією Ansible `cisco.catalystwan` для операційних процедур Day-0/Day-2.',
      overview:
        'Проклацування 40 екранів GUI Manager для створення шаблонів функцій призводить до людських одруківок і недокументованого дрейфу конфігурацій. **Infrastructure as Code (IaC)** зберігає шаблони, локалізовані/централізовані політики та змінні майданчиків у Git із обов’язковим рецензуванням через Pull Request. Використовуйте **Terraform (`CiscoDevNet/sdwan`)** для декларативного життєвого циклу й виявлення дрейфу та **Ansible (`cisco.catalystwan`)** для процедурних завдань Day-2 (оновлення ПЗ, резервні копії, аудит інвентаризації).',
      keyConcepts: [
        {
          term: 'Декларативний (Terraform) проти процедурного (Ansible)',
          detail:
            'Terraform відстежує **бажаний стан** у `terraform.tfstate`, автоматично обчислюючи точні відмінності (`terraform plan`) і фіксуючи ручні правки через GUI. Ansible найкраще підходить для **впорядкованих процедур** (дренувати маршрутизатор -> оновити -> перевірити -> відновити).'
        },
        {
          term: 'Безпека та блокування віддаленого стану',
          detail:
            'Ніколи не комітьте `terraform.tfstate` до Git і не тримайте його локально на одному ноутбуці. Використовуйте шифрований віддалений бекенд (S3 + блокування DynamoDB, Terraform Cloud або Azure Blob) з RBAC, щоб паралельні запуски CI не пошкодили стан.'
        },
        {
          term: 'Перевірки GitOps PR',
          detail:
            'Вимагайте, щоб кожна зміна політики чи шаблону проходила автоматичні `terraform fmt`, `terraform validate`, `terraform plan` і схвалення архітектора в Pull Request перед запуском `terraform apply` у запланованому вікні обслуговування.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запобігання розсинхронізації GUI та IaC',
          detail:
            'Встановіть суворе правило: **якщо об’єктом керує Terraform, заблокуйте ручне редагування в GUI** (або обмежте NOC правами лише для читання). Виявляйте неавторизовані екстрені виправлення за допомогою нічного запланованого завдання `terraform plan -detailed-exitcode`.'
        },
        {
          title: 'Повторне використання модулів між регіонами',
          detail:
            'Абстрагуйте повторювані типові схеми філій (Small Single-Edge, Standard Dual-Edge, MRF Border) у перевикористовувані модулі Terraform із параметрами `site_id`, `system_ip`, `region_id` і транспортними CIDR.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Завжди уважно перевіряйте `terraform plan` на наявність **деструктивних операцій `-/+ replace`** для активних політик або шаблонів. **Ризик:** виконання `terraform destroy` щодо спільного глобального prefix-list чи класу SLA миттєво зачепить усі прив’язані промислові філії.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо щойно застосована політика спричинила небажаний вплив на маршрутизацію, виконайте `git revert <commit>` і дозвольте конвеєру CI/CD чисто запустити `terraform apply`, повертаючи попередній перевірений коміт Git.'
        }
      ],
      cliTitles: [
        'Фрагмент провайдера Terraform `sdwan` (Simulated evidence)',
        'Фрагмент операційного сценарію Ansible Day-2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Terraform декларативно описує відтворювані об’єкти політик SD-WAN із віддаленим станом і планом змін, тоді як Ansible виконує процедурні запити інвентаризації лише для читання з обліковими даними зі змінних середовища.',
      troubleshooting: [
        {
          symptom: '`terraform plan` пропонує перестворити (`-/+`) політику, яку ніхто не змінював',
          causes: [
            'Хтось відредагував об’єкт безпосередньо в GUI Manager, спричинивши дрейф відносно Git.',
            'Оновлення версії провайдера змінило типову поведінку необов’язкового поля.'
          ],
          resolution: [
            'Перегляньте Audit Log у Manager, щоб виявити ручне виправлення в GUI; або перенесіть зміну до Git (`import`/оновлення HCL), або відкотіть її під час вікна обслуговування.',
            'Зафіксуйте точні версії провайдера (`~> 0.6.x`) у `.terraform.lock.hcl`.'
          ]
        },
        {
          symptom: 'Конвеєр CI/CD завершується помилкою «Error acquiring the state lock»',
          causes: [
            'Попередній запуск конвеєра аварійно зупинився посеред виконання, залишивши зависле блокування, або два PR запустили `apply` одночасно.'
          ],
          resolution: [
            'Перевірте у Manager Task View, що немає активного `apply`, перш ніж вручну виконати `terraform force-unlock <LOCK_ID>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли варто використовувати Terraform, а коли Ansible для Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Terraform використовуйте для створення й відстеження політик і шаблонів; Ansible — для покрокових операційних завдань, як-от оновлення чи резервне копіювання. Деталі Senior: Terraform (`CiscoDevNet/sdwan`) є декларативним — ідеальний для Config Groups, Feature Profiles, Prefix Lists і виявлення дрейфу. Ansible (`cisco.catalystwan`) є процедурним — ідеальний для підключення Day-0, попередніх аудитів, дренування маршрутизаторів і запуску резервних копій.'
        },
        {
          q: 'Чому додавання файлу `terraform.tfstate` до Git-репозиторію є поганою практикою?',
          a: 'B1-B2: Файли стану можуть містити секрети й спричиняти конфлікти, коли двоє інженерів працюють одночасно. Деталі Senior: Стан зберігає чутливі атрибути у відкритому тексті та не має атомарного блокування в Git. Завжди використовуйте шифровані віддалені бекенди стану з таблицями блокувань (S3+DynamoDB, Terraform Cloud або Azure Blob) і суворим доступом IAM.'
        },
        {
          q: 'Як обробити екстрене нічне виправлення о 2-й ночі, зроблене прямо в GUI Manager, щоб не зламати Terraform?',
          a: 'B1-B2: Одразу задокументуйте його і наступного ранку оновіть Git у відповідність, щоб Terraform не скасував правку. Деталі Senior: Запускайте нічне завдання `terraform plan -detailed-exitcode`, яке сигналізує про позаплановий дрейф. Перегляньте виправлення, зафіксуйте відповідну зміну HCL через прискорений PR і повторно підтвердьте чистий план «No changes».'
        },
        {
          q: 'Який найбільший ризик масштабного впливу під час сліпого запуску `terraform apply` у SD-WAN?',
          a: 'B1-B2: Видалення чи заміна спільного об’єкта може зламати десятки філій одразу. Деталі Senior: Завжди перевіряйте вивід `plan` на рядки `destroy` або `-/+ replace` для спільних об’єктів (site-lists, prefix-lists, SLA classes, global policies). Додавайте `lifecycle { prevent_destroy = true }` до базових об’єктів і спершу виконуйте `apply` на тестовому Manager.'
        }
      ],
      labExercise: {
        title: 'Спроєктуйте конвеєр GitOps для змін політик SD-WAN',
        objectives: [
          'Відокремити декларативні репозиторії Terraform від операційних плейбуків Ansible.',
          'Визначити перевірки валідації PR (`fmt`, `validate`, `plan`).',
          'Задокументувати екстрене узгодження дрейфу за процедурою break-glass.'
        ],
        steps: [
          'Окресліть структуру каталогів репозиторію (`modules/`, `envs/staging/`, `envs/prod/`, `playbooks/`).',
          'Визначте правила шифрованого віддаленого бекенду стану й блокування.',
          'Напишіть 4-кроковий чекліст узгодження після аварійного виправлення в GUI о 2-й ночі.'
        ]
      }
    },
    {
      title: 'Infrastruktura jako kod — procedury z dostawcą Terraform `sdwan` i kolekcją Ansible',
      designBrief:
        'Wprowadź zarządzanie konfiguracją Catalyst SD-WAN na skalę przemysłową, łącząc dostawcę Terraform `CiscoDevNet/sdwan` do deklaratywnego opisu stanu polityk i szablonów z kolekcją Ansible `cisco.catalystwan` dla procedur operacyjnych Day-0/Day-2.',
      overview:
        'Przeklikiwanie 40 ekranów GUI Managera w celu budowania szablonów funkcji prowadzi do błędów ludzkich i nieudokumentowanego dryfu. **Infrastructure as Code (IaC)** przechowuje szablony, polityki lokalne/centralne oraz zmienne lokalizacji w Git z obowiązkowym przeglądem Pull Request. Stosuj **Terraform (`CiscoDevNet/sdwan`)** do deklaratywnego cyklu życia i wykrywania dryfu oraz **Ansible (`cisco.catalystwan`)** do proceduralnych zadań Day-2 (aktualizacje oprogramowania, kopie zapasowe, audyty inwentarza).',
      keyConcepts: [
        {
          term: 'Deklaratywny (Terraform) vs proceduralny (Ansible)',
          detail:
            'Terraform śledzi **stan docelowy** w `terraform.tfstate`, automatycznie wyliczając dokładne różnice (`terraform plan`) i wykrywając ręczne zmiany w GUI. Ansible doskonale sprawdza się w **uporządkowanych procedurach** (odwadnianie routera -> aktualizacja -> walidacja -> przywrócenie).'
        },
        {
          term: 'Bezpieczeństwo i blokowanie zdalnego stanu',
          detail:
            'Nigdy nie zapisuj `terraform.tfstate` w Git ani lokalnie na jednym laptopie. Używaj szyfrowanego zdalnego backendu (S3 + blokada DynamoDB, Terraform Cloud lub Azure Blob) z RBAC, aby równoległe uruchomienia CI nigdy nie uszkodziły stanu.'
        },
        {
          term: 'Bramki Pull Request w GitOps',
          detail:
            'Wymagaj, aby każda zmiana polityki lub szablonu przeszła automatyczne `terraform fmt`, `terraform validate`, `terraform plan` i akceptację architekta w Pull Request przed wykonaniem `terraform apply` w zaplanowanym oknie serwisowym.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zapobieganie rozjazdowi GUI i IaC',
          detail:
            'Ustanów ścisłą zasadę: **jeśli obiekt jest zarządzany przez Terraform, zablokuj ręczną edycję w GUI** (lub ogranicz NOC do odczytu). Wykrywaj nieautoryzowane doraźne poprawki nocnym zadaniem `terraform plan -detailed-exitcode`.'
        },
        {
          title: 'Ponowne użycie modułów w regionach',
          detail:
            'Wyodrębnij powtarzalne wzorce oddziałów (Small Single-Edge, Standard Dual-Edge, MRF Border) do wielokrotnego użytku modułów Terraform sparametryzowanych przez `site_id`, `system_ip`, `region_id` i transportowe CIDR.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zawsze uważnie sprawdzaj `terraform plan` pod kątem **destrukcyjnych operacji `-/+ replace`** na aktywnych politykach lub szablonach. **Ryzyko:** wykonanie `terraform destroy` na współdzielonej globalnej liście prefix-list lub klasie SLA natychmiast dotyka wszystkich podpiętych oddziałów produkcyjnych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli nowo wdrożona polityka wywołała nieoczekiwany wpływ na routing, wykonaj `git revert <commit>` i pozwól potokowi CI/CD czysto uruchomić `terraform apply`, przywracając poprzedni sprawdzony commit Git.'
        }
      ],
      cliTitles: [
        'Fragment konfiguracji dostawcy Terraform `sdwan` (Simulated evidence)',
        'Fragment operacyjnego playbooka Ansible Day-2 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Terraform deklaruje powtarzalne obiekty polityk SD-WAN ze zdalnym stanem i różnicami planu, natomiast Ansible wykonuje proceduralne zapytania inwentaryzacji tylko do odczytu z poświadczeniami ze zmiennych środowiskowych.',
      troubleshooting: [
        {
          symptom: '`terraform plan` proponuje ponowne utworzenie (`-/+`) polityki, której nikt nie zmieniał',
          causes: [
            'Ktoś zmodyfikował obiekt bezpośrednio w GUI Managera, powodując dryf względem Git.',
            'Aktualizacja wersji dostawcy zmieniła domyślne zachowanie pola opcjonalnego.'
          ],
          resolution: [
            'Przejrzyj Audit Log w Managerze, aby zidentyfikować zmianę w GUI; przenieś poprawkę do Git (`import`/aktualizacja HCL) lub wycofaj ją w oknie serwisowym.',
            'Przypnij dokładne wersje dostawcy (`~> 0.6.x`) w pliku `.terraform.lock.hcl`.'
          ]
        },
        {
          symptom: 'Potok CI/CD kończy się błędem „Error acquiring the state lock”',
          causes: [
            'Poprzedni potok przerwał pracę w trakcie działania, zostawiając wiszącą blokadę, lub dwa PR uruchomiły `apply` równocześnie.'
          ],
          resolution: [
            'Sprawdź w Manager Task View, czy nie trwa żadne aktywne `apply` przed ręcznym uruchomieniem `terraform force-unlock <LOCK_ID>`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy należy używać Terraforma, a kiedy Ansible w przypadku Cisco Catalyst SD-WAN?',
          a: 'B1-B2: Terraforma używaj do budowania i śledzenia polityk/szablonów; Ansible do zadań krok po kroku, takich jak aktualizacje czy kopie zapasowe. Szczegóły Senior: Terraform (`CiscoDevNet/sdwan`) jest deklaratywny — idealny dla Config Groups, Feature Profiles, Prefix Lists i wykrywania dryfu. Ansible (`cisco.catalystwan`) jest proceduralny — idealny do wdrażania Day-0, audytów wstępnych, odwadniania routerów i wyzwalania kopii zapasowych.'
        },
        {
          q: 'Dlaczego zapisywanie pliku `terraform.tfstate` w repozytorium Git jest złą praktyką?',
          a: 'B1-B2: Pliki stanu mogą zawierać sekrety i powodować konflikty, gdy dwóch inżynierów pracuje jednocześnie. Szczegóły Senior: Stan przechowuje wrażliwe atrybuty jawnym tekstem i nie zapewnia atomowego blokowania w Git. Zawsze korzystaj z szyfrowanych zdalnych backendów stanu z tabelami blokad (S3+DynamoDB, Terraform Cloud lub Azure Blob) i ścisłą kontrolą IAM.'
        },
        {
          q: 'Jak obsłużyć awaryjną poprawkę o 2 w nocy wykonaną bezpośrednio w GUI Managera bez psucia Terraforma?',
          a: 'B1-B2: Od razu ją udokumentuj i następnego ranka zaktualizuj Git do zgodności, aby Terraform jej nie cofnął. Szczegóły Senior: Uruchamiaj nocne zadanie `terraform plan -detailed-exitcode`, które sygnalizuje dryf spoza procesu. Przejrzyj poprawkę, zatwierdź odpowiadającą zmianę HCL w szybkim PR i potwierdź czysty plan „No changes”.'
        },
        {
          q: 'Jakie jest największe ryzyko szerokiego rażenia przy ślepym uruchamianiu `terraform apply` w SD-WAN?',
          a: 'B1-B2: Usunięcie lub zastąpienie obiektu współdzielonego może unieruchomić dziesiątki oddziałów naraz. Szczegóły Senior: Zawsze przeglądaj wyjście `plan` pod kątem linii `destroy` lub `-/+ replace` na obiektach współdzielonych (site-lists, prefix-lists, klasy SLA, polityki globalne). Dodaj `lifecycle { prevent_destroy = true }` do obiektów bazowych i najpierw stosuj zmiany na testowym Managerze.'
        }
      ],
      labExercise: {
        title: 'Zaprojektuj potok GitOps dla zmian polityk SD-WAN',
        objectives: [
          'Oddzielić deklaratywne repozytoria Terraform od operacyjnych playbooków Ansible.',
          'Zdefiniować bramki walidacji PR (`fmt`, `validate`, `plan`).',
          'Udokumentować procedurę uzgadniania dryfu po awaryjnej zmianie break-glass.'
        ],
        steps: [
          'Rozpisz strukturę katalogów repozytorium (`modules/`, `envs/staging/`, `envs/prod/`, `playbooks/`).',
          'Określ wymagania szyfrowanego zdalnego backendu stanu oraz blokowania.',
          'Napisz 4-etapową listę kontrolną uzgodnienia po nocnej poprawce w GUI o 2:00.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. sdwan5d1-mig-mpls-to-sdwan-phases
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-mig-mpls-to-sdwan-phases',
    {
      title: 'Міграція наявної MPLS/DMVPN до SD-WAN — паралельний оверлей, критерії переходу між хвилями та перемикання',
      designBrief:
        'Очольте керовану глобальну міграцію з попередніх маршрутизаторів MPLS/DMVPN на Catalyst SD-WAN із паралельною підготовкою оверлею, співіснуванням шлюзів TLOC у ЦОД, перемиканням хвилями й чітко визначеними вікнами відкату.',
      overview:
        'Одномоментний демонтаж наявних маршрутизаторів MPLS/DMVPN за одну ніч неминуче призводить до критичних простоїв бізнесу. Корпоративні міграції досягають успіху завдяки **шаблону паралельного оверлею (Strangler Fig Pattern)**: встановлюйте концентратори SD-WAN у ЦОД *позаду* міжмережевих екранів ядра із взаємною редистрибуцією в наявну MPLS/BGP, мігруйте філії **структурованими хвилями** (пілот -> малі -> середні -> флагманські), підтримуйте подвійну маршрутизацію до бізнес-підтвердження та скасовуйте старі канали MPLS лише після 30-денної бездоганної перевірки під навантаженням.',
      keyConcepts: [
        {
          term: 'Міст співіснування в ЦОД',
          detail:
            'Підключайте концентратори Catalyst SD-WAN у ЦОД безпосередньо до наявного ядра ЦОД / MPLS PE через eBGP із суворим **тегуванням маршрутів / контролем AS-path**, щоб переведені на SD-WAN майданчики безперебійно спілкувалися з немігрованими майданчиками MPLS — запобігаючи петлям взаємної редистрибуції.'
        },
        {
          term: 'Запобігання петлям за допомогою BGP Communities',
          detail:
            'Позначайте кожен маршрут, що надходить у SD-WAN із MPLS, унікальною спільнотою (наприклад, `65000:100`) і забороняйте його повторне анонсування назад у MPLS на іншому концентраторі ЦОД. Жодних винятків.'
        },
        {
          term: 'Готовність хвилі та гіперопіка',
          detail:
            'Ніколи не мігруйте майданчик, доки канали WAN не пройдуть чисті тести, схеми LAN не зійдуться з фактичними портами комутаторів, правила міжмережевих екранів не будуть перевірені, а на місці не чергуватиме технічний персонал. Забезпечуйте 24–48-годинний посилений моніторинг (hypercare) після кожної хвилі.'
        }
      ],
      architectureDetails: [
        {
          title: '4-етапний план міграції',
          detail:
            'Етап 1: площина керування + концентратори співіснування у ЦОД. Етап 2: пілот (3–5 низькоризикових майданчиків із перевіркою VoIP, ERP, принтерів, зчитувачів перепусток). Етап 3: регіональні конвеєрні хвилі (повторювано по 5–10 майданчиків на тиждень). Етап 4: виведення з експлуатації MPLS/DMVPN і розірвання контрактів із операторами.'
        },
        {
          title: 'Шаблон перемикання локальної мережі',
          detail:
            'Заздалегідь змонтуйте та підключіть новий маршрутизатор SD-WAN поруч із наявним маршрутизатором ISR/DMVPN. Під час вікна перемикання перенесіть лише один аплинк LAN (або змініть метрику VRRP/OSPF/BGP), щоб відкат буквально зводився до повернення одного патч-корду менш ніж за 2 хвилини.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'За кілька тижнів до перемикання проведіть аудит конфігурацій старих маршрутизаторів на приховані сюрпризи (*локальні пули DHCP, аналогові голосові порти FXO/FXS, послідовні канали WAN, site-to-site crypto maps, IP helpers*). **Ризик:** взаємна редистрибуція BGP без тегів маршрутів створює глобальні петлі маршрутизації між ЦОД.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Залишайте старий маршрутизатор увімкненим і незмінним (з активним каналом MPLS) протягом ночі перемикання та 48-годинного періоду перевірки. Якщо критична ERP або телефонія відмовить, поверніть патч-корд LAN або пріоритет BGP за 5 хвилин.'
        }
      ],
      cliTitles: [
        'Політика BGP запобігання петлям для співіснування концентратора ЦОД (Simulated evidence)',
        'Чекліст відповідності філії до та після перемикання (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): концентратор ЦОД застосовує тегування спільнот BGP (`65000:100` на вході з MPLS із блокуванням на виході назад у MPLS), усуваючи петлі між двома ЦОД і дозволяючи мігрованим філіям SD-WAN безперебійно досягати немігрованих майданчиків.',
      troubleshooting: [
        {
          symptom: 'Після перемикання на мігрованому майданчику трафік раптово зациклюється між двома концентраторами ЦОД',
          causes: [
            'Пропущено фільтр BGP community під час взаємної редистрибуції між SD-WAN OMP і наявною MPLS.',
            'Один концентратор ЦОД редистрибує маршрут, отриманий із MPLS, назад у MPLS із нижчою AD/метрикою.'
          ],
          resolution: [
            'Перевірте теги спільнот у `route-map` одночасно на *кожному* концентраторі ЦОД.',
            'Перегляньте `show ip bgp <prefix>` AS-path і спільноти як на концентраторах ЦОД, так і на маршрутизаторах ядра ЦОД.'
          ]
        },
        {
          symptom: 'Філіальні VoIP-телефони чи локальні принтери припиняють працювати одразу після заміни маршрутизатора на SD-WAN',
          causes: [
            'На старому маршрутизаторі працював локальний пул DHCP, `ip helper-address` або аналоговий голосовий шлюз FXS/SRST, пропущений під час обстеження.',
            'Мітки QoS DSCP (`EF`) зрізаються або не обслуговуються в чергах на новому широкосмуговому каналі.'
          ],
          resolution: [
            'Звіряйте повну поточну конфігурацію старого маршрутизатора з чеклістом шаблонів SD-WAN перед кожним перемиканням.',
            'Підтвердьте, що ретрансляція DHCP, голосовий VLAN і політики формування QoS відповідають попередній поведінці.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому під час міграції філій старі маршрутизатори MPLS залишають підключеними в ЦОД?',
          a: 'B1-B2: Щоб уже переведені філії SD-WAN могли й надалі спілкуватися зі старими філіями, які ще не перенесли. Деталі Senior: Встановлення концентраторів SD-WAN у ЦОД паралельно з наявними MPLS PE створює тимчасовий міст співіснування. У поєднанні із суворим запобіганням петлям через BGP community/route-tag майданчики безпечно мігрують хвиля за хвилею без єдиного ризикованого «великого перемикання».'
        },
        {
          q: 'Що запобігає катастрофічним петлям маршрутизації під час редистрибуції між SD-WAN і наявною MPLS у двох ЦОД?',
          a: 'B1-B2: Позначення маршрутів, що приходять із MPLS, так, щоб другий ЦОД відмовлявся відправляти їх назад у MPLS. Деталі Senior: Проставляйте на вхідних маршрутах MPLS спільноту BGP (наприклад, `65000:100`) і забороняйте саме цю спільноту на виході в напрямку MPLS на *всіх* концентраторах ЦОД. Застосуйте симетричне тегування у зворотному напрямку (`65000:200`), щоб гарантувати безпетльове подвійне підключення.'
        },
        {
          q: 'Які приховані функції старих маршрутизаторів найчастіше стають несподіванкою в ніч перемикання?',
          a: 'B1-B2: Старі телефонні лінії, локальні сервери DHCP і спеціальні резервні VPN, сховані в конфігурації маршрутизатора. Деталі Senior: За кілька тижнів до перемикання автоматично аналізуйте `show running-config` старого пристрою на наявність пулів DHCP, `ip helper-address`, аналогової телефонії FXS/FXO/PRI, SRST, статичних NAT, нестандартних ACL і старих crypto maps — жоден із цих елементів не переноситься автоматично базовими шаблонами маршрутизації.'
        },
        {
          q: 'Як довго варто тримати активним старий канал MPLS після перемикання філії на SD-WAN?',
          a: 'B1-B2: Тримати його як страхову сітку пару тижнів перед розірванням контракту. Деталі Senior: Залишайте старий маршрутизатор увімкненим протягом 48-годинного випробування для миттєвого фізичного відкату за 5 хвилин. Подавайте заявку оператору на відключення каналу лише після 30 днів чистої телеметрії SLA, яка охоплює повний цикл закриття місяця.'
        }
      ],
      labExercise: {
        title: 'Створіть план міграції наявної мережі MPLS до SD-WAN',
        objectives: [
          'Спроєктувати співіснування двох ЦОД із запобіганням петлям через BGP community.',
          'Скласти передміграційний чекліст виявлення прихованих налаштувань у старій конфігурації.',
          'Визначити дерево рішень для 5-хвилинного відкату.'
        ],
        steps: [
          'Зіставте `route-map` із `65000:100` (MPLS->SD-WAN) і `65000:200` (SD-WAN->MPLS) між DC-A та DC-B.',
          'Перелічіть 8 прихованих елементів старої конфігурації, які слід перевірити до призначення перемикання філії.',
          'Задокументуйте погодинний графік ночі перемикання (T-60m підготовка -> T-0 перемикання -> T+30m перевірка -> рішення Go/No-Go).'
        ]
      }
    },
    {
      title: 'Migracja istniejącej MPLS/DMVPN do SD-WAN — równoległa nakładka, kryteria przejścia między falami i przełączenie',
      designBrief:
        'Poprowadź kontrolowaną globalną migrację ze starszych routerów MPLS/DMVPN do Catalyst SD-WAN z równoległym przygotowaniem nakładki, współistnieniem bram TLOC w DC, przełączaniem falami i jednoznacznie ustalonymi oknami wycofania zmian.',
      overview:
        'Wyrywanie starszych routerów MPLS/DMVPN z dnia na dzień grozi katastrofalnym przestojem biznesowym. Migracje korporacyjne odnoszą sukces dzięki **wzorcowi równoległej nakładki (Strangler Fig Pattern)**: zainstaluj koncentratory SD-WAN w centrum danych *za* zaporami rdzeniowymi z wzajemną redystrybucją do starego MPLS/BGP, migruj oddziały **uporządkowanymi falami** (pilotaż -> małe -> średnie -> flagowe), utrzymuj podwójny routing do momentu akceptacji biznesowej i anuluj stare łącza MPLS dopiero po 30-dniowym bezawaryjnym wygrzewaniu.',
      keyConcepts: [
        {
          term: 'Most współistnienia w centrum danych',
          detail:
            'Podłącz koncentratory Catalyst SD-WAN w DC bezpośrednio do istniejącego rdzenia DC / MPLS PE przez eBGP ze ścisłym **tagowaniem tras / kontrolą AS-path**, aby zmigrowane lokalizacje SD-WAN komunikowały się płynnie z niezmigrowanymi lokalizacjami MPLS — zapobiegając pętlom wzajemnej redystrybucji.'
        },
        {
          term: 'Zapobieganie pętlom za pomocą BGP Communities',
          detail:
            'Oznacz każdą trasę wchodzącą do SD-WAN z MPLS unikalną społecznością (np. `65000:100`) i zablokuj jej ponowne rozgłaszanie z powrotem do MPLS na innym koncentratorze DC. Zero wyjątków.'
        },
        {
          term: 'Gotowość fali i wzmożona opieka (Hypercare)',
          detail:
            'Nigdy nie migruj lokalizacji, dopóki łącza WAN nie przejdą czystych testów, schematy LAN nie zgadzają się z rzeczywistymi portami przełączników, reguły zapór nie są zweryfikowane, a na miejscu nie jest zaplanowane wsparcie techniczne. Zapewnij 24–48 godzinny monitoring hypercare po każdej fali.'
        }
      ],
      architectureDetails: [
        {
          title: '4-fazowy plan migracji',
          detail:
            'Faza 1: płaszczyzna sterowania + koncentratory współistnienia w DC. Faza 2: pilotaż (3–5 lokalizacji o niskim ryzyku sprawdzających VoIP, ERP, drukarki, czytniki kart). Faza 3: regionalne fale fabryczne (powtarzalne 5–10 lokalizacji tygodniowo). Faza 4: wyłączenie starego MPLS/DMVPN i wypowiedzenie umów operatorskich.'
        },
        {
          title: 'Wzorzec przełączenia starej sieci LAN',
          detail:
            'Zamontuj i okabluj nowy router SD-WAN obok starego routera ISR/DMVPN z wyprzedzeniem. W oknie przełączenia przenieś tylko jedno łącze nadrzędne LAN (lub zmień metrykę VRRP/OSPF/BGP), aby wycofanie sprowadzało się dosłownie do przełożenia jednego kabla krosowego w <2 minuty.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przeprowadź audyt konfiguracji starych routerów pod kątem ukrytych niespodzianek (*lokalne pule DHCP, analogowe porty głosowe FXO/FXS, łącza szeregowe WAN, site-to-site crypto maps, IP helpers*) na tygodnie przed przełączeniem. **Ryzyko:** wzajemna redystrybucja BGP bez tagów tras tworzy globalne pętle routingu między DC.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Pozostaw stary router włączony i nienaruszony (z aktywnym łączem MPLS) przez całą noc przełączenia oraz 48-godzinne wygrzewanie. Jeśli krytyczny system ERP lub głosowy zawiedzie, przywróć stary kabel LAN lub preferencję BGP w ciągu 5 minut.'
        }
      ],
      cliTitles: [
        'Polityka BGP zapobiegania pętlom dla współistnienia koncentratora DC (Simulated evidence)',
        'Lista kontrolna zgodności oddziału przed i po przełączeniu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): koncentrator DC wymusza tagowanie społeczności BGP (`65000:100` na wejściu z MPLS, blokowane na wyjściu z powrotem do MPLS), eliminując pętle routingu między dwoma DC i pozwalając zmigrowanym oddziałom SD-WAN płynnie osiągać niezmigrowane lokalizacje.',
      troubleshooting: [
        {
          symptom: 'Zmigrowana lokalizacja nagle doświadcza zapętlenia ruchu między dwoma koncentratorami DC po przełączeniu',
          causes: [
            'Brakujący filtr BGP community podczas wzajemnej redystrybucji między SD-WAN OMP a starym MPLS.',
            'Jeden z koncentratorów DC redystrybuuje trasę poznaną z MPLS z powrotem do MPLS z niższym AD/metryką.'
          ],
          resolution: [
            'Zweryfikuj tagi społeczności w `route-map` jednocześnie na *każdym* koncentratorze DC.',
            'Sprawdź `show ip bgp <prefix>` AS-path i społeczności zarówno na koncentratorach DC, jak i routerach rdzeniowych DC.'
          ]
        },
        {
          symptom: 'Telefony VoIP w oddziale lub lokalne drukarki przestają działać zaraz po wymianie routera na SD-WAN',
          causes: [
            'Stary router utrzymywał lokalną pulę DHCP, `ip helper-address` albo analogową bramkę głosową FXS/SRST pominiętą podczas rozpoznania.',
            'Oznaczenia QoS DSCP (`EF`) są usuwane lub niekolejkowane na nowym łączu szerokopasmowym.'
          ],
          resolution: [
            'Porównaj pełną bieżącą konfigurację starego routera z listą kontrolną szablonu SD-WAN przed każdym przełączeniem.',
            'Potwierdź, że przekazywanie DHCP, głosowy VLAN i polityki kształtowania QoS odpowiadają dotychczasowemu działaniu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podczas migracji oddziałów utrzymuje się stare routery MPLS podłączone w centrum danych?',
          a: 'B1-B2: Aby nowo zmigrowane oddziały SD-WAN mogły nadal komunikować się ze starymi oddziałami, które jeszcze nie zostały przeniesione. Szczegóły Senior: Zainstalowanie koncentratorów SD-WAN w DC równolegle ze starymi MPLS PE tworzy tymczasowy most współistnienia. W połączeniu ze ścisłym zapobieganiem pętlom przez BGP community/route-tag lokalizacje migrują bezpiecznie fala po fali bez ryzykownego „wielkiego przełączenia jednego dnia”.'
        },
        {
          q: 'Co zapobiega katastrofalnym pętlom routingu podczas redystrybucji między SD-WAN a starym MPLS w dwóch centrach danych?',
          a: 'B1-B2: Oznaczanie tras przychodzących z MPLS, aby drugie centrum danych odmawiało odesłania ich z powrotem do MPLS. Szczegóły Senior: Oznaczaj przychodzące trasy MPLS społecznością BGP (np. `65000:100`) i blokuj dokładnie tę społeczność na wyjściu w stronę MPLS na *wszystkich* koncentratorach DC. Zastosuj symetryczne tagowanie w drugą stronę (`65000:200`), aby zagwarantować bezpętlowy dual-homing.'
        },
        {
          q: 'Jakie ukryte funkcje starych routerów najczęściej zaskakują zespoły w noc przełączenia?',
          a: 'B1-B2: Stare linie telefoniczne, lokalne serwery DHCP i specjalne zapasowe VPN ukryte na routerze. Szczegóły Senior: Zawsze automatycznie analizuj `show running-config` starego sprzętu na tygodnie przed przełączeniem pod kątem pul DHCP, `ip helper-address`, analogowego głosu FXS/FXO/PRI, SRST, statycznych NAT, niestandardowych ACL i starych crypto maps — nic z tego nie migruje automatycznie przez proste szablony routingu.'
        },
        {
          q: 'Jak długo należy utrzymywać aktywne stare łącze MPLS po przełączeniu oddziału na SD-WAN?',
          a: 'B1-B2: Trzymaj je jako siatkę bezpieczeństwa przez kilka tygodni przed wypowiedzeniem umowy. Szczegóły Senior: Pozostaw stary router włączony podczas 48-godzinnego wygrzewania dla natychmiastowego 5-minutowego wycofania fizycznego. Zlecenie odłączenia u operatora składaj dopiero po 30 dniach czystej telemetrii SLA obejmującej pełny cykl zamknięcia miesiąca biznesowego.'
        }
      ],
      labExercise: {
        title: 'Zbuduj podręcznik migracji sieci brownfield z MPLS do SD-WAN',
        objectives: [
          'Zaprojektować współistnienie dwóch DC z zapobieganiem pętlom przez BGP community.',
          'Przygotować przedmigracyjną listę kontrolną odkrywania ukrytych elementów starej konfiguracji.',
          'Zdefiniować drzewo decyzyjne 5-minutowego wycofania zmian.'
        ],
        steps: [
          'Rozpisz `route-map` z `65000:100` (MPLS->SD-WAN) i `65000:200` (SD-WAN->MPLS) w DC-A i DC-B.',
          'Wypisz 8 ukrytych elementów starej konfiguracji wymagających audytu przed zaplanowaniem przełączenia oddziału.',
          'Udokumentuj harmonogram nocy przełączenia (T-60m przygotowanie -> T-0 zamiana -> T+30m test dymny -> bramka Go/No-Go).'
        ]
      }
    }
  );

  // =========================================================================
  // 11. sdwan5d1-fin-tco-roi-circuit-math
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-fin-tco-roi-circuit-math',
    {
      title: 'TCO мережі WAN і фінансове планування — заміна MPLS, розрахунок DIA й поновлення контрактів',
      designBrief:
        'Підготуйте обґрунтований трирічний бізнес-план для WAN із розрахунком сукупної вартості володіння (TCO) і ROI, порівнявши традиційний MPLS та гібридну SD-WAN (DIA + широкосмуговий доступ/LTE) і врахувавши приховані витрати на ліцензії, підтримку й вихідний хмарний трафік.',
      overview:
        'Провідні архітектори виграють погодження бюджетів у кабінеті CFO, а не лише в CLI. Переконлива **модель TCO для SD-WAN** чесно зважує **економію** (відмова від дорогої смуги MPLS, скасування обслуговування застарілого обладнання, зниження вихідного хмарного трафіку через colocation) проти **нових витрат** (періодичні підписки Cisco DNA Advantage/Premier, подвійні канали DIA/broadband, резервування LTE/5G, віртуальні машини шлюзів Colo/Cloud, ліцензування SSE та трудовитрати на міграцію).',
      keyConcepts: [
        {
          term: 'Арбітраж питомої вартості за Mbps',
          detail:
            'Виділений MPLS часто коштує у 5–15 разів дорожче за Mbps, ніж бізнес-клас broadband/DIA у Північній Америці та Західній Європі — проте MPLS усе ще зберігає переваги SLA на ринках, що розвиваються, або у чутливих до джитера торговельних хабах.'
        },
        {
          term: 'Приховані пастки витрат',
          detail:
            'Недосвідчені бізнес-плани забувають про **періодичні поновлення підписок Cisco DNA** (3- або 5-річні), **обчислювальні ресурси + вихідний трафік C8000V у хмарі**, **ліцензії SSE/Umbrella**, **послуги smart-hands із монтажу у філіях** та **штрафи за дострокове розірвання (ETFs)** чинних контрактів MPLS.'
        },
        {
          term: 'Поетапне узгодження строків контрактів',
          detail:
            'Прив’язуйте хвилі міграції SD-WAN до природних **дат завершення контрактів MPLS**, щоб уникнути каральних штрафів ETF від операторів і водночас одразу фіксувати економію після відключення застарілих каналів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Закладання зростання пропускної здатності',
          detail:
            'Враховуйте 20–30% щорічного зростання трафіку (відеоконференції, хмарні резервні копії, SaaS). Заміна каналу MPLS 20 Mbps на 200 Mbps DIA + 200 Mbps broadband часто коштує *менше* на місяць, забезпечуючи у 20 разів більшу ємність.'
        },
        {
          title: '3-річний NPV і термін окупності',
          detail:
            'Надайте керівництву три чіткі цифри: **разові витрати на перехід** (обладнання, монтаж, подвійне накладання каналів), **щорічна операційна економія** та **місяць беззбитковості** (зазвичай 12–20 місяць у добре спланованих програмах заміни MPLS).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вважайте, що глобальні ціни на broadband дорівнюють тарифам мегаполісів США/ЄС. **Ризик:** недооцінка місяців «подвійної оплати» (одночасна оплата старого MPLS і нового DIA протягом 6-місячної міграції) підриває довіру CFO посеред проєкту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Підготуйте **таблицю чутливості** (оптимістичний, базовий і консервативний сценарій із запасом +20% витрат), щоб навіть якщо певний регіон утримуватиме MPLS довше запланованого, бізнес-план залишався ROI-позитивним.'
        }
      ],
      cliTitles: [
        'Синтетична 3-річна модель порівняння TCO для 50 майданчиків (Simulated evidence)',
        'Формат трекера узгодження поновлення каналів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): прозора 3-річна синтетична фінансова модель протиставляє `$2.52M` для класичного MPLS проти `$1.52M` операційних витрат гібридної SD-WAN плюс `$480K` вартості переходу — що дає ~$519K чистої економії й окупність за ~17 місяців.',
      troubleshooting: [
        {
          symptom: 'CFO відхиляє пропозицію SD-WAN, бо витрати 1-го року ВИЩІ за наявний MPLS',
          causes: [
            'Пропозиція змішала початкове обладнання, трудовитрати на міграцію та подвійну оплату каналів без відокремлення CapEx/переходу 1-го року від економії OpEx у 2–3 роках.'
          ],
          resolution: [
            'Подайте чіткий 3-річний графік грошових потоків із виділеним точним місяцем беззбитковості та оцініть уникнуті витрати на розширення смуги MPLS (зростання 20–30% р/р).'
          ]
        },
        {
          symptom: 'Фактичні витрати 2-го року перевищують затверджений бюджет на 25%',
          causes: [
            'Забули врахувати поновлення підписок Cisco DNA, SmartNet, плату за хмарний egress або операторські штрафи за дострокове розірвання (ETFs).'
          ],
          resolution: [
            'Складіть вичерпний чекліст TCO — Канали, Обладнання, Ліцензії DNA, Хмарні обчислення/Egress, SSE, Smart-Hands, Подвійна оплата, ETFs та Навчання персоналу — перед поданням на затвердження.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які найпоширеніші приховані витрати люди забувають у бізнес-плані SD-WAN?',
          a: 'B1-B2: Періодичні ліцензії на ПЗ, одночасну оплату старих і нових каналів під час міграції та витрати на встановлення. Деталі Senior: Включайте поновлення підписок DNA Advantage/Premier, ліцензування SSE/Umbrella, вартість обчислень + вихідного трафіку C8000V у хмарі, монтажні послуги smart-hands, штрафи Early Termination Fees (ETFs) та місяці перекриття «double-bubble».'
        },
        {
          q: 'Що таке витрати «double-bubble» під час міграції з MPLS на SD-WAN?',
          a: 'B1-B2: Одночасна оплата і старого каналу MPLS, і нового інтернет-каналу під час переведення майданчиків. Деталі Senior: Безпечна міграція з паралельним оверлеєм вимагає перекриття обох каналів на кожному майданчику протягом 2–6 місяців (інсталяція, тестування, перемикання, 30-денний резерв). Явне закладання цього в бюджет на старті запобігає несподіваним фінансовим ескалаціям посеред проєкту.'
        },
        {
          q: 'Як мінімізувати операторські штрафи Early Termination Fees (ETFs) під час міжнародного розгортання?',
          a: 'B1-B2: Плануйте міграцію кожного майданчика якраз на час завершення його старого контракту MPLS. Деталі Senior: Занесіть усі дати закінчення контрактів і суми штрафів ETF до таблиці закупівель CSV, а потім упорядкуйте хвилі міграції 1–4, починаючи з помісячних договорів і тих, що завершуються — зводячи ETFs майже до нуля.'
        },
        {
          q: 'Чому заміна 20 Mbps MPLS на 200 Mbps DIA створює стратегічну цінність окрім прямої економії?',
          a: 'B1-B2: Ви отримуєте значно вищу швидкість за менші гроші, тож хмарні застосунки нарешті працюють плавно. Деталі Senior: Окрім нижчої щомісячної плати, DIA дає змогу уникнути дорогої модернізації MPLS для зростання Teams/Zoom/SaaS і прибирає вузькі місця центральних міжмережевих екранів ЦОД завдяки локальному виходу — перетворюючи ІТ із центру витрат на чинник продуктивності бізнесу.'
        }
      ],
      labExercise: {
        title: 'Побудуйте робочу таблицю 3-річного бізнес-плану SD-WAN',
        objectives: [
          'Відокремити поточний OpEx від разових витрат на перехід.',
          'Розрахувати місяць беззбитковості та 3-річну чисту економію.',
          'Додати рядки аналізу чутливості (Conservative/Base/Best-case).'
        ],
        steps: [
          'Змоделюйте парк із 25 майданчиків, порівнявши подвійний MPLS проти DIA+Broadband+LTE на синтетичних припущеннях у USD.',
          'Явно виділіть окремими рядками підписки DNA, SSE, smart-hands і 4 місяці перекриття double-bubble.',
          'Напишіть 3-реченнєве керівне резюме для аудиторії CFO.'
        ]
      }
    },
    {
      title: 'TCO sieci WAN i planowanie finansowe — zastąpienie MPLS, wymiarowanie DIA i odnowienie umów',
      designBrief:
        'Przygotuj uzasadniony trzyletni biznesplan dla WAN z obliczeniem całkowitego kosztu posiadania (TCO) i ROI, porównując tradycyjny MPLS i hybrydową SD-WAN (DIA + dostęp szerokopasmowy/LTE) oraz uwzględniając ukryte koszty licencji, wsparcia i ruchu wychodzącego z chmury.',
      overview:
        'Architekci Principal zdobywają akceptację budżetów w gabinecie CFO, a nie tylko w CLI. Wiarygodny **model TCO dla SD-WAN** uczciwie zestawia **oszczędności** (rezygnacja z drogiego pasma MPLS, wycofanie serwisu starego sprzętu, obniżenie chmurowego egressu przez kolokację) z **nowymi kosztami** (cykliczne subskrypcje Cisco DNA Advantage/Premier, podwójne łącza DIA/broadband, zapasowe LTE/5G, maszyny wirtualne bram Colo/Cloud, licencjonowanie SSE oraz nakład pracy migracyjnej).',
      keyConcepts: [
        {
          term: 'Arbitraż kosztu jednostkowego za Mbps',
          detail:
            'Dedykowany MPLS kosztuje często 5–15 razy więcej za Mbps niż biznesowy broadband/DIA w Ameryce Północnej i Europie Zachodniej — jednak MPLS wciąż zachowuje przewagę SLA na rynkach wschodzących lub w wrażliwych na jitter węzłach tradingowych.'
        },
        {
          term: 'Pułapki ukrytych kosztów',
          detail:
            'Niedopracowane biznesplany zapominają o **cyklicznych odnowieniach subskrypcji Cisco DNA** (3- lub 5-letnich), **zasobach obliczeniowych + ruchu wychodzącym C8000V w chmurze**, **licencjach SSE/Umbrella**, **instalacji smart-hands w oddziałach** oraz **karach za wcześniejsze zerwanie (ETFs)** obecnych umów MPLS.'
        },
        {
          term: 'Wyrównanie fal do wygasania umów',
          detail:
            'Dopasuj fale migracji SD-WAN do naturalnych **dat wygaśnięcia kontraktów MPLS**, aby uniknąć dotkliwych kar ETF u operatorów, jednocześnie natychmiast przechwytując oszczędności po odłączeniu starych łączy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Uwzględnienie wzrostu przepustowości',
          detail:
            'Wlicz 20–30% rocznego wzrostu ruchu (wideokonferencje, kopie chmurowe, SaaS). Zastąpienie łącza MPLS 20 Mbps łączem 200 Mbps DIA + 200 Mbps broadband często kosztuje *mniej* miesięcznie, zapewniając 20-krotnie większą pojemność.'
        },
        {
          title: '3-letnie NPV i okres zwrotu',
          detail:
            'Przedstaw zarządowi trzy precyzyjne liczby: **jednorazowy koszt przejścia** (sprzęt, instalacja, podwójne opłaty w trakcie przejścia), **roczne oszczędności operacyjne** oraz **miesiąc progu rentowności** (zazwyczaj miesiąc 12–20 w dobrze zaplanowanych programach wymiany MPLS).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zakładaj, że globalne ceny broadbandu dorównują stawkom metropolii USA/UE. **Ryzyko:** niedoszacowanie miesięcy „podwójnej bańki” (płacenia jednocześnie za stary MPLS i nowy DIA podczas 6-miesięcznej migracji) podważa zaufanie CFO w połowie projektu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przygotuj **tabelę wrażliwości** (wariant optymistyczny, bazowy i konserwatywny z +20% buforem kosztów), aby nawet w razie dłuższego utrzymania MPLS w jednym z regionów biznesplan pozostał rentowny (ROI-dodatni).'
        }
      ],
      cliTitles: [
        'Syntetyczny 3-letni model porównania TCO dla 50 lokalizacji (Simulated evidence)',
        'Format arkusza wyrównania odnowień łączy (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przejrzysty 3-letni syntetyczny model finansowy zestawia `$2.52M` klasycznego MPLS z `$1.52M` kosztów bieżących hybrydowej SD-WAN plus `$480K` kosztów przejścia — dając ~$519K oszczędności netto i okres zwrotu ~17 miesięcy.',
      troubleshooting: [
        {
          symptom: 'CFO odrzuca propozycję SD-WAN, ponieważ wydatki w 1. roku są WYŻSZE niż przy starym MPLS',
          causes: [
            'Wniosek połączył początkowy zakup sprzętu, koszty pracy migracyjnej i podwójne opłaty za łącza bez oddzielenia nakładów CapEx/przejścia w 1. roku od oszczędności OpEx w latach 2–3.'
          ],
          resolution: [
            'Przedstaw czytelny 3-letni wykres przepływów pieniężnych wskazujący dokładny miesiąc zwrotu i oszacuj uniknięte koszty rozbudowy pasma MPLS (wzrost 20–30% r/r).'
          ]
        },
        {
          symptom: 'Rzeczywiste wydatki w 2. roku przekraczają zatwierdzony budżet o 25%',
          causes: [
            'Pominięto odnowienia subskrypcji Cisco DNA, SmartNet, opłaty za ruch wychodzący z chmury lub kary operatorskie za wcześniejsze zerwanie umów (ETFs).'
          ],
          resolution: [
            'Zbuduj wyczerpującą listę kontrolną TCO obejmującą Łącza, Sprzęt, Licencje DNA, Compute/Egress w chmurze, SSE, Smart-Hands, Podwójną bańkę, ETFs i Szkolenia przed wystąpieniem o akceptację.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie są najczęstsze ukryte koszty pomijane w biznesplanie SD-WAN?',
          a: 'B1-B2: Cykliczne licencje oprogramowania, płacenie za stare i nowe łącza podczas migracji oraz opłaty instalacyjne. Szczegóły Senior: Uwzględnij odnowienia subskrypcji DNA Advantage/Premier, licencje SSE/Umbrella, opłaty compute + egress dla C8000V w chmurze, robociznę instalacyjną smart-hands, kary Early Termination Fees (ETFs) i miesiące nakładki „double-bubble”.'
        },
        {
          q: 'Czym jest koszt „double-bubble” podczas migracji z MPLS do SD-WAN?',
          a: 'B1-B2: Płaceniem jednocześnie za stare łącze MPLS i nowe łącze internetowe w trakcie przenoszenia oddziałów. Szczegóły Senior: Bezpieczna migracja z równoległą nakładką wymaga utrzymywania obu łączy w lokalizacji przez 2–6 miesięcy (instalacja, wygrzewanie, przełączenie, 30-dniowy bufor). Jawne zaplanowanie tego w budżecie zapobiega niespodziewanym eskalacjom finansowym w trakcie projektu.'
        },
        {
          q: 'Jak zminimalizować kary operatorskie Early Termination Fees (ETFs) podczas międzynarodowego wdrożenia?',
          a: 'B1-B2: Zaplanuj migrację każdego oddziału dokładnie w okolicach wygaśnięcia jego starej umowy MPLS. Szczegóły Senior: Zbierz wszystkie daty końca umów operatorskich i kwoty kar ETF w pliku CSV zakupów, a następnie ułóż fale migracji 1–4 zaczynając od umów bezterminowych i wygasających — utrzymując ETFs blisko zera.'
        },
        {
          q: 'Dlaczego zastąpienie 20 Mbps MPLS łączem 200 Mbps DIA tworzy wartość strategiczną wykraczającą poza proste oszczędności?',
          a: 'B1-B2: Zyskujesz znacznie wyższą prędkość za niższe pieniądze, dzięki czemu aplikacje chmurowe działają płynnie. Szczegóły Senior: Oprócz niższej stawki miesięcznej, DIA pozwala uniknąć kosztownej rozbudowy MPLS pod wzrost Teams/Zoom/SaaS i usuwa wąskie gardła centralnych zapór w DC dzięki lokalnemu wyjściu — zamieniając IT z centrum kosztów w czynnik zwiększający produktywność biznesu.'
        }
      ],
      labExercise: {
        title: 'Zbuduj arkusz 3-letniego biznesplanu SD-WAN',
        objectives: [
          'Oddzielić bieżący OpEx od jednorazowych kosztów przejścia.',
          'Obliczyć miesiąc progu rentowności i 3-letnie oszczędności netto.',
          'Dodać wiersze analizy wrażliwości (Conservative/Base/Best-case).'
        ],
        steps: [
          'Zamodeluj flotę 25 lokalizacji, porównując podwójny MPLS z DIA+Broadband+LTE na syntetycznych założeniach w USD.',
          'Wyodrębnij w osobnych pozycjach subskrypcje DNA, SSE, smart-hands oraz 4 miesiące nakładki double-bubble.',
          'Napisz 3-zdaniowe podsumowanie zarządcze dla odbiorcy na poziomie CFO.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. sdwan5d1-car-design-defense-rubric
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-car-design-defense-rubric',
    {
      title: 'Захист архітектури на рівні Senior/Principal — відповіді на заперечення щодо компромісів, відмов і масштабування',
      designBrief:
        'Підготуйтеся до засідань архітектурних рад (ARB) і співбесід рівня Principal за структурованими критеріями захисту, які допоможуть стисло пояснити компроміси, зони відмов, межі масштабування, прогалини безпеки й відповісти на заперечення щодо вартості.',
      overview:
        'Самої технічної майстерності недостатньо для проходження Principal Architecture Review Board або співбесіди рівня Staff/Principal. Рецензенти перевіряють, чи здатні ви **чесно назвати свої компроміси**, кількісно оцінити **радіус ураження та час відновлення після відмов**, обґрунтувати **чому відкинули альтернативи**, і чітко перемикатися між **рівнем керівництва (бізнес-ризики/вартість)** та **інженерним рівнем (пакети/площина керування)**.',
      keyConcepts: [
        {
          term: '4-крокова формула захисту',
          detail:
            'Відповідайте на кожне складне заперечення за структурою: (1) **Пряме рішення** (одне речення), (2) **Кількісний компроміс** (чим поступилися), (3) **Сценарій відмови та пом’якшення** (що зламається першим і як відновиться) і (4) **Тригер перегляду** (коли ви змінили б проєкт).'
        },
        {
          term: 'Посилення альтернатив (Steel-Manning)',
          detail:
            'Ніколи не принижуйте альтернативні підходи. Визнайте, де інший варіант виграє (наприклад: «Прямий IPsec дешевший для крихітних роздрібних точок, але не витримує нашого SLA затримки для реплікації БД ERP, тому ми обрали концентратори Colo MVE»).'
        },
        {
          term: 'Огляд проєкту з пріоритетом відмов',
          detail:
            'Завжди самі першими озвучуйте *найгірший сценарій одиничної відмови* вашої архітектури (наприклад, втрату всього регіону AWS, обрив оптики ISP, прострочений Root CA) — із перевіреними таймерами відновлення та відповідальними за інструкції.'
        }
      ],
      architectureDetails: [
        {
          title: 'Типові категорії заперечень ARB',
          detail:
            'Очікуйте перевірку за п’ятьма осями: **Масштаб** (що зламається при 3x зростанні майданчиків?), **Безпека** (що станеться при обході DIA?), **DR** (що якщо впаде основний хмарний регіон?), **Експлуатація** (хто лагодитиме це о 3-й ночі?) і **Вартість** (чому не дешевший варіант лише на broadband?).'
        },
        {
          title: 'Перемикання висоти розмови',
          detail:
            'Зчитуйте аудиторію: дайте VP/CFO ризики SLA, термін окупності та вплив на графік за 30 секунд; залиште таймери OMP, причини відкидання FIA та значення BGP MED для колег рівня Principal, які попросять заглибитися.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не захищайте неперевірене твердження як доконаний факт («нульовий простій гарантовано»). **Ризик:** приховування відомих обмежень або видавання думок за абсолютні істини миттєво руйнує довіру під час перехресного опитування в ARB чи на співбесіді.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо рецензент виявить реальну прогалину під час захисту, перегрупуйтеся конструктивно: визнайте недолік, зафіксуйте його як відкритий пункт дій у Architecture Decision Record (ADR) із відповідальним і тестом пом’якшення, замість того щоб ставати в глуху оборону.'
        }
      ],
      cliTitles: [
        'Шаблон 1-сторінкового Architecture Decision Record (ADR) (Simulated evidence)',
        'Чекліст самоперевірки готовності перед ARB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): стислий ADR і 5-пунктовий чекліст ARB озброюють кандидатів рівня Principal інструментами об’єктивного захисту проєктних рішень щодо масштабу, вартості, зон відмов та експлуатації Day-2.',
      troubleshooting: [
        {
          symptom: 'Архітектурний огляд застрягає в нескінченних суперечках про функції вендорів або гіпотетичні крайні випадки',
          causes: [
            'Відсутні зафіксовані на папері критерії прийняття рішень (SLA, ліміт бюджету, вимоги комплаєнсу), узгоджені до початку зустрічі.'
          ],
          resolution: [
            'Прив’язуйте кожну дискусію назад до явних вимог і виносьте невирішені гіпотези в обмежене часом дослідження/POC у межах ADR.'
          ]
        },
        {
          symptom: 'Кандидат дає технічно бездоганні відповіді щодо CLI, але отримує відмову на рівні Principal',
          causes: [
            'Одразу перейшов до команд без уточнення бізнес-масштабу, обмежень, компромісів відмов чи операційної готовності.'
          ],
          resolution: [
            'Починайте кожну відповідь щодо проєктування з 3 уточнювальних запитань (масштаб/кількість майданчиків, SLA/комплаєнс, бюджет/команда експлуатації), а далі застосовуйте 4-крокову формулу захисту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як чітко відповісти керівнику, коли він запитує: «Навіщо ми витрачаємо гроші на MRF Borders замість того, щоб залишити все просто?»',
          a: 'B1-B2: Чітко скажіть, що проста плоска сітка впирається у фізичні межі на нашому масштабі та спричиняє більші збої. Деталі Senior: Застосуйте 4-крокову формулу: (1) Рішення — MRF ізолює збої регіонально; (2) Компроміс — невелика додаткова вартість Colo/Border; (3) Сценарій відмови — не дає миготінням ISP в одному регіоні перевантажити 600 глобальних маршрутизаторів; (4) Тригер перегляду — для <200 майданчиків в одному регіоні плоска сітка справді була б кращою.'
        },
        {
          q: 'Чому архітектори рівня Principal завжди записують в ADR альтернативи, які вони ВІДКИНУЛИ?',
          a: 'B1-B2: Щоб ніхто не витрачав час на повторні суперечки щодо тих самих старих варіантів через шість місяців. Деталі Senior: Фіксація відхилених варіантів із конкретними кількісними причинами (затримка, вартість, ліцензійні ліміти, зручність підтримки) зберігає інституційну пам’ять і запобігає повторним порожнім дискусіям під час аудитів або зміни керівництва.'
        },
        {
          q: 'Який найшвидший спосіб втратити довіру під час захисту архітектури на рівні Senior/Principal?',
          a: 'B1-B2: Стверджувати, що ваш проєкт не має жодних мінусів або не може відмовити. Деталі Senior: Кожна архітектура обмінює один ризик на інший (складність проти радіуса ураження, вартість проти затримки, гнучкість проти стандартизації). Відверте визнання сценаріїв відмов і демонстрація перевірених заходів пом’якшення миттєво формують довіру керівництва.'
        },
        {
          q: 'Як плавно перемикати рівень деталізації спілкування між CFO та провідним мережевим інженером?',
          a: 'B1-B2: Дайте CFO гроші, ризики та терміни; дайте інженеру точні технічні деталі проєкту. Деталі Senior: Починайте з 30-секундного керівного обрамлення (бізнес-результат, вартість, ризик відкату). Глибокі технічні докази (сумаризацію OMP, відкидання QFP, BGP MED) тримайте на другому шарі для уточнювальних запитань, щоб жодна аудиторія не втратила інтересу.'
        }
      ],
      labExercise: {
        title: 'Захистіть свою архітектуру MRF + Multicloud в 1-сторінковому ADR',
        objectives: [
          'Заповнити ADR-042 із конкретним контекстом, компромісами, сценаріями відмов і тригером перегляду.',
          'Перелічити 2 відкинуті альтернативи з чесно сформульованими плюсами й мінусами.',
          'Відпрацювати 90-секундний керівний виступ.'
        ],
        steps: [
          'Складіть розділи Context, Decision, Trade-Offs, Failure Mode і Revisit Trigger на основі синтетичних даних для 600 майданчиків.',
          'Сформулюйте 2 жорсткі заперечення рецензентів (Вартість, Безпека) і дайте відповідь на кожне за 4-кроковою формулою захисту.',
          'Оцініть свій чернетку за 5-пунктовим чеклістом готовності до ARB.'
        ]
      }
    },
    {
      title: 'Obrona architektury na poziomie Senior/Principal — odpowiedzi na zastrzeżenia dotyczące kompromisów, awarii i skalowania',
      designBrief:
        'Przygotuj się do posiedzeń rad architektonicznych (ARB) i rozmów na poziomie Principal według uporządkowanych kryteriów obrony, które pomogą zwięźle wyjaśnić kompromisy, domeny awarii, limity skali, luki bezpieczeństwa i odpowiedzieć na zastrzeżenia dotyczące kosztów.',
      overview:
        'Sama biegłość techniczna nie wystarczy, aby przejść Principal Architecture Review Board lub rozmowę na poziomie Staff/Principal. Recenzenci sprawdzają, czy potrafisz **uczciwie nazwać swoje kompromisy**, oszacować ilościowo **promień rażenia i czas odzyskiwania po awarii**, uzasadnić **dlaczego odrzuciłeś alternatywy** oraz sprawnie przełączać się między **pułapem zarządczym (ryzyko biznesowe/koszt)** a **pułapem inżynierskim (pakiety/płaszczyzna sterowania)**.',
      keyConcepts: [
        {
          term: '4-częściowa formuła obrony',
          detail:
            'Odpowiadaj na każde trudne zastrzeżenie według schematu: (1) **Bezpośrednia decyzja** (jedno zdanie), (2) **Ilościowy kompromis** (z czego zrezygnowano), (3) **Tryb awarii i mitygacja** (co psuje się pierwsze i jak się podnosi) oraz (4) **Warunek rewizji** (kiedy zmieniłbyś projekt).'
        },
        {
          term: 'Rzetelne przedstawianie alternatyw (Steel-Manning)',
          detail:
            'Nigdy nie deprecjonuj konkurencyjnych rozwiązań. Wskaż, gdzie alternatywa wygrywa (np. „Bezpośredni IPsec jest tańszy dla małych punktów detalicznych, ale nie spełnia naszego SLA opóźnień dla replikacji bazy ERP, dlatego wybraliśmy koncentratory Colo MVE”).'
        },
        {
          term: 'Przeglądy projektu skupione na awariach',
          detail:
            'Zawsze sam bez pytania przedstaw *najgorszy scenariusz pojedynczej awarii* swojej architektury (np. utrata całego regionu AWS, przerwanie światłowodu ISP, wygasły Root CA) — wraz ze zweryfikowanymi czasami odzyskiwania i właścicielami procedur.'
        }
      ],
      architectureDetails: [
        {
          title: 'Klasyczne kategorie zastrzeżeń ARB',
          detail:
            'Spodziewaj się dociekań w pięciu osiach: **Skala** (co pęknie przy 3x większej liczbie lokalizacji?), **Bezpieczeństwo** (co dzieje się przy ominięciu DIA?), **DR** (co jeśli padnie główny region chmurowy?), **Operacje** (kto naprawi to o 3:00 w nocy?) i **Koszt** (dlaczego nie tańszy wariant wyłącznie broadband?).'
        },
        {
          title: 'Przełączanie pułapu komunikacji',
          detail:
            'Czytaj salę: przekaż VP/CFO ryzyko SLA, okres zwrotu i wpływ na harmonogram w 30 sekund; zostaw timery OMP, powody odrzuceń FIA i wartości BGP MED dla kolegów Principal, którzy poproszą o zejście głębiej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie broń niezweryfikowanego twierdzenia jako faktu („zero przestojów gwarantowane”). **Ryzyko:** ukrywanie znanych ograniczeń lub przedstawianie opinii jako prawd absolutnych natychmiast niszczy wiarygodność podczas weryfikacji ARB lub rozmowy kwalifikacyjnej.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli recenzent odkryje realną lukę podczas obrony, zareaguj konstruktywnie: przyznaj brak, zapisz go jako otwarte zadanie w Architecture Decision Record (ADR) z właścicielem i testem łagodzącym, zamiast bronić się na siłę.'
        }
      ],
      cliTitles: [
        'Szablon 1-stronicowego Architecture Decision Record (ADR) (Simulated evidence)',
        'Karta samooceny gotowości przed przeglądem ARB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zwięzły ADR oraz 5-punktowa karta oceny ARB przygotowują kandydatów Principal do obiektywnej obrony decyzji projektowych w obszarach skali, kosztów, domen awarii i utrzymania Day-2.',
      troubleshooting: [
        {
          symptom: 'Przegląd architektury grzęźnie w jałowej debacie o funkcjach dostawców lub hipotetycznych przypadkach brzegowych',
          causes: [
            'Brak spisanych kryteriów decyzyjnych (SLA, limit budżetu, wymagania zgodności) uzgodnionych przed spotkaniem.'
          ],
          resolution: [
            'Kieruj każdą dyskusję z powrotem do jawnych wymagań, a nierozstrzygnięte hipotezy zapisuj jako ograniczone czasowo zadanie badawcze/POC w ADR.'
          ]
        },
        {
          symptom: 'Kandydat udziela bardzo trafnych odpowiedzi z CLI, lecz zostaje odrzucony na poziomie Principal',
          causes: [
            'Przeszedł od razu do poleceń bez doprecyzowania skali biznesowej, ograniczeń, kompromisów awaryjnych czy gotowości operacyjnej.'
          ],
          resolution: [
            'Zaczynaj każdą odpowiedź projektową od 3 pytań doprecyzowujących (skala/lokalizacje, SLA/zgodność, budżet/zespół utrzymania), a następnie zastosuj 4-częściową formułę obrony.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak rzeczowo odpowiedzieć członkowi zarządu, gdy pyta: „Po co wydajemy pieniądze na MRF Borders zamiast utrzymać prostą architekturę?”',
          a: 'B1-B2: Stwierdź jasno, że prosta płaska siatka osiąga twarde limity przy naszej skali i powoduje większe awarie. Szczegóły Senior: Zastosuj 4-częściową formułę: (1) Decyzja — MRF izoluje usterki regionalnie; (2) Kompromis — niewielki dodatkowy koszt Colo/Border; (3) Tryb awarii — zapobiega destabilizacji 600 globalnych routerów przez wahnięcia ISP w jednym regionie; (4) Warunek rewizji — dla <200 lokalizacji w jednym regionie płaska siatka faktycznie byłaby lepsza.'
        },
        {
          q: 'Dlaczego architekci Principal zawsze zapisują w ADR alternatywy, które ODRZUCILI?',
          a: 'B1-B2: Aby nikt nie marnował czasu na ponowne dyskutowanie tych samych starych opcji sześć miesięcy później. Szczegóły Senior: Zapisanie odrzuconych wariantów wraz z konkretnymi liczbami (opóźnienie, koszt, limity licencyjne, utrzymywalność) zachowuje pamięć instytucjonalną i zapobiega powtarzającym się sporom podczas audytów lub zmian kierownictwa.'
        },
        {
          q: 'Jaki jest najszybszy sposób na utratę wiarygodności podczas obrony architektury na poziomie Senior/Principal?',
          a: 'B1-B2: Twierdzenie, że Twój projekt nie ma żadnych wad ani nie może zawieść. Szczegóły Senior: Każda architektura wymienia jedno ryzyko na inne (złożoność vs promień rażenia, koszt vs opóźnienie, zwinność vs standaryzacja). Otwarte wskazanie trybów awarii i pokazanie zweryfikowanych zabezpieczeń natychmiast buduje zaufanie zarządu.'
        },
        {
          q: 'Jak płynnie zmieniać pułap komunikacji między CFO a głównym inżynierem sieci?',
          a: 'B1-B2: Przekaż CFO liczby, ryzyko i harmonogram; inżynierowi podaj dokładne szczegóły techniczne projektu. Szczegóły Senior: Zacznij od 30-sekundowego ujęcia zarządczego (efekt biznesowy, koszt, ryzyko wycofania). Głębokie dowody techniczne (sumaryzację OMP, odrzucenia QFP, BGP MED) zachowaj warstwę głębiej na pytania uzupełniające, aby żadna ze stron się nie wyłączyła.'
        }
      ],
      labExercise: {
        title: 'Obroń architekturę MRF + Multicloud w 1-stronicowym ADR',
        objectives: [
          'Wypełnić ADR-042 konkretnym kontekstem, kompromisami, trybami awarii i warunkiem rewizji.',
          'Wymienić 2 odrzucone alternatywy z rzetelnie opisanymi zaletami i wadami.',
          'Przećwiczyć 90-sekundowe podsumowanie dla zarządu.'
        ],
        steps: [
          'Przygotuj sekcje Context, Decision, Trade-Offs, Failure Mode i Revisit Trigger na bazie syntetycznych danych dla 600 lokalizacji.',
          'Zapisz 2 trudne zastrzeżenia recenzentów (Koszt, Bezpieczeństwo) i odpowiedz na każde 4-częściową formułą obrony.',
          'Oceń swój szkic według 5-punktowej listy kontrolnej ARB.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. sdwan5d1-car-major-incident-comms
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-car-major-incident-comms',
    {
      title: 'Керівництво під час значного інциденту WAN — спільна діагностика на конференції, зв’язок із зацікавленими сторонами й дії після аналізу',
      designBrief:
        'Спокійно керуйте усуненням критичних відмов WAN рівня P1, відокремлюючи технічну діагностику від спілкування із зацікавленими сторонами, чітко дотримуючись ролей на спільній конференції, надаючи керівництву стислі оновлення й аналізуючи інциденти без пошуку винних.',
      overview:
        'Під час глобального збою WAN рівня P1 найкращий технічний інженер **ніколи** не повинен водночас виконувати роль речника перед керівництвом. Високоефективні команди розмежовують три явні ролі на кризовій конференції: **Incident Commander (IC)** (керує таймінгом, рішеннями та комунікацією із зацікавленими сторонами), **Technical Lead** (спрямовує перевірку гіпотез через CLI/телеметрію) і **Scribe** (фіксує мітки часу, виконані команди та перевірені гіпотези) — завершуючи кожен збій **беззвинувачувальним постмортемом**, що дає відстежувані інженерні покращення.',
      keyConcepts: [
        {
          term: 'Розділення трьох ролей на конференції',
          detail:
            'IC стежить за часом і інформує керівництво кожні 15–30 хвилин. Tech Lead перевіряє гіпотези знизу вгору без відволікань. Scribe записує кожну мітку часу, спробу зміни та результат, щоб ніхто двічі не виконував ту саму невдалу команду.'
        },
        {
          term: 'Гіпотезо-орієнтована діагностика',
          detail:
            'Припиніть хаотичні зміни конфігурації під час збоїв! Сформулюйте одну перевірну гіпотезу («падіння пірингу оператора ISP-1 у Франкфурті»), призначте одного виконавця для її тестування, прочитайте факти (`Simulated evidence` / телеметрію) і оновіть статус для команди.'
        },
        {
          term: 'Беззвинувачувальний постмортем (COE)',
          detail:
            'Зосереджуйте розбір інциденту виключно на **слабких місцях системи** (відсутнє сповіщення, відсутність воріт відкату, недокументована залежність) — ніколи не звинувачуючи окремого інженера. Відстежуйте кожен пункт дій із відповідальним, пріоритетом і строком виконання.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чітка 4-рядкова структура оновлення для керівництва',
          detail:
            'Кожне оновлення P1 містить 4 рядки: **Вплив** (хто / які майданчики чи застосунки зачеплено), **Поточний статус** (локалізуємо / досліджуємо / відновлено), **Наступна дія** (один конкретний крок з ETA) і **Час наступного оновлення** (наприклад, 14:30 UTC).'
        },
        {
          title: 'Спочатку відновлення, потім першопричина',
          detail:
            'Під час активного P1 ставте у пріоритет **відновлення сервісу** (відкат недавньої зміни, дренування проблемного концентратора, перемикання оператора) перед багатогодинним збором трасувань пакетів для ідеального доказу першопричини.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Підтримуйте позасмугові канали зв’язку (мобільний додзвін, мобільний Teams/Slack, резервний стільниковий канал), щоб кризова конференція працювала, навіть якщо впаде корпоративна WAN/VPN. **Ризик:** внесення несанкціонованих здогадкових змін у CLI під час P1 часто створює *другий* паралельний збій.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Фіксуйте кожне екстрене пом’якшення, виконане під час конференції, у заявці на зміну, щоб тимчасові обхідні рішення (наприклад, обхід концентратора, знижений пріоритет VRRP, тимчасовий ACL) були акуратно скасовані після усунення першопричини.'
        }
      ],
      cliTitles: [
        'Шаблон оновлення P1 для керівництва та зацікавлених сторін (Simulated evidence)',
        'Трекер пунктів дій беззвинувачувального постмортему (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): чітке 4-рядкове керівне оновлення стисло повідомляє про вплив, статус, час до відкату та час наступного зв’язку; постмортем перетворює інцидент на 3 конкретні закріплені інженерні запобіжники.',
      troubleshooting: [
        {
          symptom: 'Конференція P1 перетворюється на хаос: 25 людей говорять одночасно, а віцепрезиденти перебивають діагностику',
          causes: [
            'Відсутня роль Incident Commander; технічних інженерів змушують наживо відповідати на запитання керівництва про статус.'
          ],
          resolution: [
            'Розділіть потік на одну сфокусовану технічну робочу конференцію та один канал комунікації для керівництва/стейкхолдерів, який IC оновлює кожні 15 хвилин.'
          ]
        },
        {
          symptom: 'Той самий тип збою SD-WAN повторюється двічі протягом одного кварталу',
          causes: [
            'Постмортем зупинився на формулюванні «людська помилка» замість впровадження автоматизованих запобіжників (воріт canary, перевірок CI, сповіщень).'
          ],
          resolution: [
            'Щомісяця перевіряйте відкриті пункти дій постмортемів; вимагайте закриття запобіжних інженерних завдань P1 перед плануванням нових функціональних релізів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Incident Commander НЕ повинен бути тією самою людиною, яка вводить команди CLI під час інциденту P1?',
          a: 'B1-B2: Введення виправлень одночасно з відповідями керівництву псує обидві справи. Деталі Senior: Розмежування IC (комунікація, таймінг, рішення), Tech Lead (перевірка гіпотез) і Scribe (ведення хронології) дозволяє інженерам зосередитися на відновленні пакетів і площини керування, поки зацікавлені сторони отримують спокійні передбачувані оновлення кожні 15 хвилин.'
        },
        {
          q: 'Яке золоте правило інцидентів P1: спершу шукати першопричину чи відновлювати сервіс?',
          a: 'B1-B2: Спочатку відновити сервіс — глибоку загадку з’ясовуватимете після. Деталі Senior: Під час активного впливу на бізнес негайно відкочуйте недавні зміни, дренуйте хворі вузли або переводьте трафік на іншого оператора, щоб знизити MTTR. Знімайте базові знімки (`admin-tech`, лічильники QFP) швидко *лише* тоді, коли це не затримує відновлення.'
        },
        {
          q: 'Які 4 елементи мають бути в кожному повідомленні-оновленні P1 для керівництва?',
          a: 'B1-B2: Хто постраждав, що відбувається зараз, що робимо далі й коли надійде наступне оновлення. Деталі Senior: Уникайте жаргону: (1) Вплив (майданчики/застосунки/користувачі), (2) Поточний статус, (3) Наступна конкретна дія + ETA і (4) Час наступного оновлення. Керівництво цінує передбачуваність більше за передчасні здогадки.'
        },
        {
          q: 'Чому «беззвинувачувальні» постмортеми запобігають повторним збоям набагато краще, ніж покарання інженерів?',
          a: 'B1-B2: Коли люди бояться звільнення, вони приховують помилки замість того, щоб допомогти полагодити зламану систему. Деталі Senior: Беззвинувачувальні COE виявляють відсутні автоматизовані запобіжники (наприклад, брак воріт canary в CI, двозначні інструкції, пропущені сповіщення). Виправлення системи гарантує, що *жоден* інженер не зможе повторити ту саму аварію.'
        }
      ],
      labExercise: {
        title: 'Проведіть настільну симуляцію збою WAN рівня P1',
        objectives: [
          'Розподілити ролі IC, Tech Lead та Scribe.',
          'Написати 2 прив’язані до часу оновлення для керівництва (Investigating -> Mitigating).',
          'Сформувати 3 конкретні закріплені пункти дій постмортему.'
        ],
        steps: [
          'Змоделюйте інцидент P1, спричинений неперевіреною зміною контрольної політики Border, яка зачепила 18 майданчиків EMEA.',
          'Підготуйте Update #1 (T+10m, дослідження) і Update #2 (T+25m, відкат коміту Git).',
          'Напишіть беззвинувачувальний постмортем із 3 пунктів, перетворюючи симптоми на автоматизовані запобіжні ворота.'
        ]
      }
    },
    {
      title: 'Kierowanie poważnym incydentem WAN — diagnostyka na telekonferencji, kontakt z interesariuszami i działania po analizie',
      designBrief:
        'Spokojnie kieruj usuwaniem krytycznych awarii WAN poziomu P1, oddzielając diagnostykę techniczną od komunikacji z interesariuszami, przestrzegając podziału ról na telekonferencji, przekazując zwięzłe aktualizacje kierownictwu i analizując incydenty bez szukania winnych.',
      overview:
        'Podczas globalnej awarii WAN poziomu P1 najlepszy inżynier techniczny **nigdy** nie powinien jednocześnie pełnić funkcji rzecznika przed zarządem. Skuteczne zespoły rozdzielają trzy jawne role na mostku kryzysowym: **Incident Commander (IC)** (zarządza zegarem, decyzjami i komunikacją z interesariuszami), **Technical Lead** (kieruje weryfikacją hipotez przez CLI/telemetrię) oraz **Scribe** (zapisuje znaczniki czasu, wykonane polecenia i przetestowane hipotezy) — kończąc każdą awarię **bezobwiniającym postmortem**, który przynosi śledzone poprawki inżynierskie.',
      keyConcepts: [
        {
          term: 'Podział trzech ról na mostku kryzysowym',
          detail:
            'IC pilnuje czasu i informuje kierownictwo co 15–30 minut. Tech Lead testuje hipotezy oddolnie bez rozpraszania uwagi. Scribe zapisuje każdy znacznik czasu, próbę zmiany i wynik, aby nikt nie powtarzał dwukrotnie tego samego nieudanego polecenia.'
        },
        {
          term: 'Triaż oparty na hipotezach',
          detail:
            'Zatrzymaj losowe zmiany konfiguracji podczas awarii! Postaw jedną weryfikowalną hipotezę („spadek peeringu operatora ISP-1 we Frankfurcie”), wyznacz jedną osobę do jej sprawdzenia, odczytaj fakty (`Simulated evidence` / telemetrię) i zaktualizuj tablicę.'
        },
        {
          term: 'Bezobwiniające postmortem (COE)',
          detail:
            'Skupiaj przeglądy po incydencie wyłącznie na **słabościach systemu** (brakujący alert, brak bramki wycofania, nieudokumentowana zależność) — nigdy nie obwiniając pojedynczego inżyniera. Śledź każde zadanie naprawcze z właścicielem, priorytetem i terminem.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zwięzła 4-wierszowa struktura aktualizacji dla zarządu',
          detail:
            'Każda aktualizacja P1 zawiera 4 linie: **Wpływ** (kogo / jakich lokalizacji lub aplikacji dotyczy), **Bieżący status** (łagodzimy / badamy / przywrócono), **Następne działanie** (jeden konkretny krok z ETA) oraz **Czas kolejnej aktualizacji** (np. 14:30 UTC).'
        },
        {
          title: 'Najpierw przywrócenie usług, potem przyczyna źródłowa',
          detail:
            'Podczas aktywnego incydentu P1 stawiaj **przywrócenie usługi** (wycofanie ostatniej zmiany, odwodnienie wadliwego koncentratora, przełączenie operatora) ponad wielogodzinne zbieranie śladów pakietów dla idealnego dowodu przyczyny źródłowej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Utrzymuj pozapasmowe kanały łączności (telekonferencja komórkowa, Teams/Slack na telefonie, zapasowe łącze LTE), aby mostek kryzysowy przetrwał nawet upadek firmowego WAN/VPN. **Ryzyko:** wprowadzanie niezatwierdzonych spekulacyjnych zmian CLI podczas P1 często wywołuje *drugą* równoległą awarię.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rejestruj każde awaryjne obejście wykonane na mostku w zgłoszeniu zmiany, aby tymczasowe obejścia (np. ominięcie koncentratora, obniżony priorytet VRRP, tymczasowa lista ACL) zostały czysto cofnięte po usunięciu przyczyny źródłowej.'
        }
      ],
      cliTitles: [
        'Szablon aktualizacji P1 dla kierownictwa i interesariuszy (Simulated evidence)',
        'Rejestr zadań naprawczych bezobwiniającego postmortem (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przejrzysta 4-wierszowa aktualizacja zarządcza zwięźle przekazuje wpływ, status, czas do wycofania i porę kolejnej wiadomości; postmortem przekształca incydent w 3 konkretne, przypisane zabezpieczenia inżynierskie.',
      troubleshooting: [
        {
          symptom: 'Mostek P1 staje się chaotyczny: 25 osób mówi naraz, a dyrektorzy przerywają diagnostykę',
          causes: [
            'Brak roli Incident Commandera; inżynierowie techniczni są zmuszani do odpowiadania na bieżąco na pytania statusowe kierownictwa.'
          ],
          resolution: [
            'Rozdziel komunikację na jeden skupiony techniczny mostek roboczy oraz jeden kanał informacyjny dla zarządu i interesariuszy aktualizowany co 15 minut przez IC.'
          ]
        },
        {
          symptom: 'Ten sam rodzaj awarii SD-WAN powtarza się dwukrotnie w tym samym kwartale',
          causes: [
            'Postmortem zatrzymało się na „błędzie ludzkim” zamiast wdrożenia zautomatyzowanych barier ochronnych (bramek canary, testów CI, alertów).'
          ],
          resolution: [
            'Co miesiąc przeglądaj otwarte zadania z postmortem; wymagaj zamknięcia prewencyjnych zadań inżynierskich P1 przed planowaniem wdrożeń nowych funkcji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Incident Commander NIE powinien być tą samą osobą, która wpisuje polecenia CLI podczas awarii P1?',
          a: 'B1-B2: Wpisywanie poprawek przy jednoczesnym odpowiadaniu na pytania zarządu psuje oba zadania. Szczegóły Senior: Rozdzielenie IC (komunikacja, zegar, decyzje), Tech Leada (weryfikacja hipotez) i Scribe’a (zapis osi czasu) pozwala inżynierom skupić się na przywracaniu pakietów i sterowania, podczas gdy interesariusze dostają spokojne, przewidywalne aktualizacje co 15 minut.'
        },
        {
          q: 'Jaka jest złota zasada incydentów P1: najpierw szukać przyczyny źródłowej czy przywracać usługę?',
          a: 'B1-B2: Najpierw przywrócić usługę — głęboką zagadkę wyjaśnia się później. Szczegóły Senior: Podczas aktywnego wpływu na biznes natychmiast wycofaj ostatnie zmiany, odwadniaj chore węzły lub przełącz operatorów, aby obniżyć MTTR. Zbieraj szybkie zrzuty (`admin-tech`, liczniki QFP) *tylko* wtedy, gdy nie opóźnia to przywrócenia ruchu.'
        },
        {
          q: 'Jakie 4 elementy należą do każdej wiadomości aktualizującej P1 dla kierownictwa?',
          a: 'B1-B2: Kogo dotyczy awaria, co dzieje się teraz, co robimy dalej i kiedy przyjdzie kolejna informacja. Szczegóły Senior: Unikaj żargonu: (1) Wpływ (lokalizacje/aplikacje/użytkownicy), (2) Bieżący status, (3) Następne konkretne działanie + ETA oraz (4) Czas kolejnej aktualizacji. Zarząd ceni przewidywalność bardziej niż przedwczesne domysły.'
        },
        {
          q: 'Dlaczego „bezobwiniające” postmortem zapobiega kolejnym awariom znacznie lepiej niż karanie inżynierów?',
          a: 'B1-B2: Gdy ludzie boją się zwolnienia, ukrywają błędy zamiast pomagać naprawić wadliwy system. Szczegóły Senior: Bezobwiniające COE ujawniają brakujące zautomatyzowane zabezpieczenia (np. brak bramek canary w CI, niejednoznaczne procedury, brakujące alerty). Naprawa systemu gwarantuje, że *żaden* inżynier nie wywoła ponownie dokładnie tej samej awarii.'
        }
      ],
      labExercise: {
        title: 'Przeprowadź stolikową symulację poważnej awarii WAN poziomu P1',
        objectives: [
          'Przydzielić role IC, Tech Lead i Scribe.',
          'Napisać 2 osadzone w czasie aktualizacje zarządcze (Investigating -> Mitigating).',
          'Wypracować 3 konkretne, przypisane działania naprawcze postmortem.'
        ],
        steps: [
          'Zasymuluj awarię P1 wywołaną nieprzetestowaną zmianą polityki sterującej Border obejmującą 18 lokalizacji EMEA.',
          'Przygotuj Update #1 (T+10m, badanie) i Update #2 (T+25m, wycofanie commitu Git).',
          'Napisz bezobwiniające 3-punktowe postmortem przekształcające objawy w zautomatyzowane bramki prewencyjne.'
        ]
      }
    }
  );
})();
