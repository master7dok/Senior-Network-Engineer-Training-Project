// Localized Batch 5C.1 Cisco ISE 3.3/3.4 Architecture, AAA, RADIUS/RadSec, TACACS+ & EAP Internals
// (2 subcategories, 20 topics) in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE/ISE syntax, daemon names, protocol attributes, and acronyms remain strictly in English.
// NOTE: Category 'identity-ise' already exists in cisco-uk.js / cisco-pl.js — do NOT call regCat for it.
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

  for (const vendorId of ['cisco']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // SUBCATEGORIES UNDER identity-ise (2)
  // =========================================================================
  regSub(
    'cisco',
    'ise-deployment-lifecycle',
    {
      name: 'Архітектура Cisco ISE 3.3/3.4, персони, сайзинг та оновлення',
      summary:
        'Розподілений поділ персон ISE 3.3/3.4 (PAN/MnT/PSN/pxGrid), бюджети затримок WAN RTT та масштабування сесій, рівні Smart Licensing Essentials/Advantage/Premier, розгортання на SNS/VM/AWS/Azure, оновлення Split проти Full, резервне копіювання/DR-відновлення, автоматизація ERS/OpenAPI/pxGrid та форензика MnT/Syslog.'
    },
    {
      name: 'Architektura Cisco ISE 3.3/3.4, persony, wymiarowanie i aktualizacje',
      summary:
        'Rozproszona separacja person ISE 3.3/3.4 (PAN/MnT/PSN/pxGrid), budżety opóźnień WAN RTT i skalowanie sesji, poziomy Smart Licensing Essentials/Advantage/Premier, wdrożenia SNS/VM/AWS/Azure, aktualizacje Split vs Full, kopie zapasowe i odzyskiwanie DR, automatyzacja ERS/OpenAPI/pxGrid oraz diagnostyka MnT/Syslog.'
    }
  );

  regSub(
    'cisco',
    'ise-aaa-radius-tacacs-eap',
    {
      name: 'Протоколи AAA, RADIUS/RadSec, TACACS+ та внутрішня механіка EAP',
      summary:
        'Анатомія пакетів RADIUS та захист Message-Authenticator від Blast-RADIUS, RadSec (TLS TCP/2083 і DTLS), балансування least-outstanding та кореляція CoA через Audit-Session-Id, деталі TACACS+ RFC 8907, кінцевий автомат 802.1X EAPoL, EAP-TLS 1.3 (RFC 9190), TEAP EAP Chaining, стримування застарілих PEAP/EAP-FAST і IoT MAB, суппліканти Windows/macOS/Linux, фрагментація MTU, каталоги AD/Entra ID/LDAP та тюнінг масштабів комутаторів.'
    },
    {
      name: 'Protokoły AAA, RADIUS/RadSec, TACACS+ i mechanika EAP',
      summary:
        'Anatomia ramek RADIUS oraz ochrona Message-Authenticator przed Blast-RADIUS, RadSec (TLS TCP/2083 i DTLS), równoważenie least-outstanding i korelacja CoA przez Audit-Session-Id, szczegóły TACACS+ RFC 8907, automat stanów 802.1X EAPoL, EAP-TLS 1.3 (RFC 9190), TEAP EAP Chaining, izolacja starszych PEAP/EAP-FAST i IoT MAB, suplikanci Windows/macOS/Linux, fragmentacja MTU, bazy AD/Entra ID/LDAP oraz strojenie skali przełączników dostępowych.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 1: CISCO ISE 3.3/3.4 ARCHITECTURE, PERSONAS, SIZING & UPGRADES
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. ise34-personas-pan-mnt-psn-pxgrid
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise34-personas-pan-mnt-psn-pxgrid',
    {
      title: 'Персони вузлів Cisco ISE 3.3/3.4: PAN, MnT, PSN, pxGrid та виділені розділені топології',
      designBrief:
        'Проєктуйте відмовостійкі розподілені кластери Cisco ISE 3.3/3.4, розділяючи навантаження Policy Administration (PAN), Monitoring & Troubleshooting (MnT), Policy Service (PSN) та pxGrid 2.0/pxGrid Direct між окремими апаратними або віртуальними вузлами.',
      overview:
        'Невеликі пілотні інсталяції часто запускають усі чотири персони Cisco ISE — PAN, MnT, PSN та pxGrid — на двох суміщених вузлах, проте масштабування такої моделі понад кілька тисяч пристроїв породжує гостру конкуренцію за блокування між записами бази даних, індексацією потоків syslog та живою обробкою EAP-TLS/RADIUS. У ISE 3.3/3.4 корпоративні кластери розділяють площини керування, спостережуваності, примусового контролю та брокера контексту між спеціалізованими вузлами, щоб важкі звіти MnT або масові вивантаження pxGrid ніколи не виснажували черги PSN UDP/1812 і не гальмували реплікацію PAN.',
      keyConcepts: [
        {
          term: 'Policy Administration Node (PAN) — основна та резервна площина керування',
          detail:
            'Зберігає авторитетну базу даних політик Oracle, Admin GUI та API запису ERS/OpenAPI. Primary PAN розсилає інкрементальні та повні оновлення політик через TLS/TCP `12001` (`Sync`) і Oracle `1521` на Secondary PAN та PSN; Secondary PAN працює в режимі гарячого резерву для запису політик.'
        },
        {
          term: 'Monitoring & Troubleshooting (MnT) — колектор журналів та проксі CoA',
          detail:
            'Працює у схемі Active/Active для збору подій через ISE Messaging Service (`TCP/9093`/`9094` і резервний `UDP/20514`), зберігає Live Logs та історичну аналітику в базі звітності й передає запити CoA від оператора в інтерфейсі MnT через відповідальний PSN.'
        },
        {
          term: 'Policy Service Node (PSN) — площина виконання політик доступу',
          detail:
            'Обслуговує живий трафік RADIUS (`1812/1813`), RadSec (`2083`), TACACS+ (`49`), CoA (`1700`), зонди Profiler (`DHCP`, `SNMP`, `HTTP`, `RADIUS`), портали Guest/BYOD (`8443`), Posture та TrustSec SXP. PSN кешують скомпільовані політики локально й продовжують автентифікацію навіть при втраті обох PAN.'
        },
        {
          term: 'Брокер pxGrid 2.0 та функція pxGrid Direct у ISE 3.4',
          detail:
            'pxGrid 2.0 (`TCP/8910` WebSockets/STOMP із mTLS) поширює живий контекст сесій, SGT і профілювання до NGFW, NDR та SIEM і приймає команди карантину ANC. Функція `pxGrid Direct` у ISE 3.3/3.4 безпосередньо опитує REST API зовнішніх CMDB/ServiceNow із PAN/PSN у групи ідентифікаторів без окремого агента.'
        },
        {
          term: 'Рівні масштабування: Standalone, 2-вузловий суміщений та виділений Split',
          detail:
            'Standalone (`1` вузол) годиться лише для лабораторій. Двовузловий суміщений кластер обслуговує малі кампуси. Виділений розділений кластер відокремлює `2x PAN/MnT` (або `2x PAN + 2x MnT`) від `2–50x PSN` і `2x pxGrid`, повністю ізолюючи дисковий ввід-вивід аналітики від потоків AAA.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: ізоляція PAN, MnT, PSN і pxGrid закріплює за кожним вузлом єдиний домен відмови та ресурсів. На інтервʼю підкресліть, що Primary PAN є Active/Standby для записів конфігурації, MnT працює Active/Active для потокового прийому журналів, а PSN формують горизонтально масштабовані пули примусового контролю.',
        'Передумови: синхронізуйте NTP (`stratum <= 3`) і прямі/зворотні записи DNS (`A` + `PTR`) на всіх вузлах ISE перед реєстрацією; встановіть системні сертифікати з коректними SAN та ролями `EAP Authentication`, `Admin`, `pxGrid` і `SAML`; перевірте міжмережеві дозволи для `TCP/443`, `TCP/1521`, `TCP/12001`, `TCP/9093-9094` і `TCP/8910`.',
        'Обмеження платформи: один великий розподілений кластер ISE 3.4 підтримує до `2` PAN, `2` MnT, `4` вузлів pxGrid та до `50` PSN (до `2,000,000` одночасних кінцевих пристроїв на топології `SNS-3795`/Large VM із виділеними PAN/MnT/pxGrid). Ніколи не поєднуйте `pxGrid` та `Primary PAN` у високодинамічних мережах понад `50,000` сесій.',
        'Попередження про операційний ризик: не знімайте реєстрацію Secondary PAN і не перемикайте ролі Primary PAN, доки статус `Sync` показує `In Progress` або тривають масові імпорти ERS/OpenAPI — часткова реплікація залишить PSN із застарілими правилами авторизації чи секретами NAD.',
        'Детермінований відкат: перед перетворенням одиночного вузла на розподілений кластер або розділенням персон зробіть повний Configuration Backup (`Administration > System > Backup & Restore`) і збережіть `show application status ise`; при зависанні реплікації видаліть проблемний вузол через `Deployment > Nodes > Deregister`, відновіть прапорці персон і переконайтеся, що `Sync` перейшов у `Completed`.'
      ],
      cliTitles: [
        'Перевірка сервісів виділених персон ISE 3.4 та стану внутрішніх демонів',
        'Модель топології розділеного розгортання ISE 3.4 та міжвузлових правил Firewall'
      ],
      expected:
        'Simulated evidence: `show application status ise` на `ise-pan1` підтверджує стан `running` для `Database Server` та `Application Server`, тоді як служби M&T і pxGrid винесені на `ise-mnt1/2` та `ise-pxg1`, а синхронізація через `TCP/1521`, `TCP/12001` та `TCP/9093-9094` виконується чисто.',
      comparisonTable: {
        title: 'Порівняння топологій розгортання Cisco ISE 3.4 та ізоляції персон',
        headers: ['Модель розгортання', 'Розміщення персон', 'Макс. масштаб сесій', 'Радіус відмови та конкуренція ресурсів'],
        rows: [
          ['2-Node Converged', 'Обидва вузли виконують PAN+MnT+PSN (+pxGrid)', 'Малий кампус (< 20K–50K)', 'Звіти MnT або запити pxGrid ділять CPU/диск із живим RADIUS'],
          ['Medium Hybrid Split', '2x PAN+MnT + N виділених PSN (+pxGrid)', 'Середнє підприємство (50K–250K)', 'PSN ізольовані від GUI/MnT; PAN і MnT ще ділять IOPS'],
          ['Large Dedicated Split', '2x PAN + 2x MnT + 2x pxGrid + до 50x PSN', 'Глобальна мережа (до 2M хостів)', 'Повна ізоляція записів політик, аналітики, pub-sub та AAA'],
          ['Split + Node Groups', 'Виділений поділ із регіональними PSN Node Groups', 'Багаторегіональні WAN-мережі', 'Локалізує кеш SXP, профілювання та сесій усередині регіону']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'PSN продовжують автентифікувати існуючі NAD, але новододані комутатори Catalyst або змінені Authorization Profiles не застосовуються в одному з ЦОД',
          causes: [
            'Міжмережевий екран або асиметрична маршрутизація заблокували `TCP/12001` чи `TCP/1521` між Primary PAN і проблемним PSN, через що той завис у стані `Replication Stopped` або `Out of Sync`.',
            'Розбіжність годинника понад `5 хвилин` або прострочений сертифікат `Admin` / `Messaging` зірвали TLS-реплікацію.'
          ],
          resolution: [
            'Перевірте статус синхронізації в `Administration > System > Deployment`, виконайте `show ntp` і перевірте доступність портів `1521`, `12001`, `9093-9094`.',
            'Перевірте сертифікати вузлів у `Certificates > System Certificates` та запустіть ручну синхронізацію `Sync` з Primary PAN після відновлення мережі й NTP.'
          ]
        },
        {
          symptom:
            'ISE Live Logs перестають показувати нові автентифікації в GUI, попри те що клієнти успішно проходять доступ через PSN',
          causes: [
            'Зупинився `ISE Messaging Service` (`TCP/9093-9094`) або `M&T Log Collector` на Primary MnT, чи заповнився диск MnT через нерозвантажені звіти/дампи.',
            'Виділений PSN перемкнув буфер логування на Secondary MnT, поки оператор дивився лише на Primary MnT.'
          ],
          resolution: [
            'Виконайте `show application status ise` і `show disks` на обох вузлах MnT для перевірки `M&T Log Collector` та заповнення `/opt`.',
            'Перезапустіть завислий колектор у погодженому вікні через `application stop ise` / `application start ise`, попередньо звільнивши місце на диску.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому винесення MnT на окремі виділені вузли суттєво захищає продуктивність живої 802.1X-автентифікації у великих кластерах Cisco ISE?',
          a: 'MnT виконує безперервний інтенсивний запис журналів сесій на диск та ресурсомісткі запити до історичної звітності. Перенесення MnT із PAN і PSN ізолює навантаження на дисковий ввід-вивід і піки JVM heap, завдяки чому потоки RADIUS/EAP-TLS на PSN та транзакції політик на Primary PAN зберігають стабільно низьку затримку.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається з живою дротовою та бездротовою 802.1X-автентифікацією, якщо одночасно вийдуть із ладу і Primary, і Secondary PAN на дві години?',
          a: 'Наявні PSN зберігають локальну репліку бази політик, описів NAD і конекторів до сховищ ідентичностей, тож 802.1X, MAB, TACACS+ і призначення SGT продовжують працювати без переривання. Недоступними стають лише адміністративні зміни політик, API запису ERS/OpenAPI, нові спонсорські гості на PAN та видача сертифікатів внутрішнім ISE CA.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим операційно відрізняється `pxGrid Direct` у ISE 3.4 від традиційної інтеграції `pxGrid 2.0`?',
          a: 'Класичний pxGrid 2.0 працює як двосторонній брокер WebSocket/STOMP, де зовнішні системи підписуються на теми сесій/SGT або передають команди ANC. `pxGrid Direct` перевертає потік для видимості активів: ISE сам періодично витягує JSON-атрибути із зовнішніх CMDB (наприклад, ServiceNow) через HTTPS у словники кінцевих точок без розгортання проміжного агента.',
          difficulty: 'Senior'
        },
        {
          q: 'Яким чином розділення `Primary PAN` та `Primary MnT` на різні вузли все ж дозволяє оператору запускати ручний CoA безпосередньо з екрана MnT Live Logs?',
          a: 'Коли адміністратор ініціює CoA із таблиці MnT Live Logs, MnT визначає конкретний `Authentication PSN`, якому належить даний `Audit-Session-Id`, і проксує запит внутрішньою шиною до цього PSN — після чого вже сам PSN надсилає пакет UDP `1700` CoA до комутатора або WLC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Верифікація стану розділених персон ISE 3.4 та каналу реплікації',
        objectives: [
          'Перевірити відповідність запущених демонів персонам (`PAN`, `MnT`, `PSN`, `pxGrid`) через ADE-OS CLI.',
          'Перевірити порти міжвузлової реплікації та живучість PSN за тимчасової недоступності PAN.'
        ],
        steps: [
          'Запустіть `show application status ise` і `show ntp` на кожному вузлі ISE та підтвердіть активність лише профільних сервісів.',
          'Переконайтеся, що прямий і зворотний DNS (`A` і `PTR`) узгоджено резолвляться для кожного вузла в `ise.lab.internal`.',
          'Перевірте статус синхронізації в `Deployment > Nodes`, створіть тестову групу кінцевих точок на Primary PAN і зафіксуйте швидку реплікацію на всі PSN.'
        ]
      }
    },
    {
      title: 'Persony węzłów Cisco ISE 3.3/3.4: PAN, MnT, PSN, pxGrid oraz dedykowane topologie rozdzielone',
      designBrief:
        'Projektuj odporne rozproszone klastry Cisco ISE 3.3/3.4, separując obciążenia Policy Administration (PAN), Monitoring & Troubleshooting (MnT), Policy Service (PSN) oraz pxGrid 2.0/pxGrid Direct między dedykowane urządzenia fizyczne lub VM.',
      overview:
        'Małe środowiska pilotażowe często uruchamiają wszystkie cztery persony Cisco ISE — PAN, MnT, PSN i pxGrid — na dwóch węzłach konwergentnych, jednak przenoszenie tego wzorca powyżej kilku tysięcy urządzeń powoduje ostrą rywalizację o blokady między zapisami do bazy polityk, indeksowaniem dzienników syslog a przetwarzaniem ruchu EAP-TLS/RADIUS. W ISE 3.3/3.4 produkcyjne klastry rozdzielają płaszczyzny sterowania, obserwowalności, egzekwowania polityk oraz brokera kontekstu na osobne maszyny, aby ciężkie raporty MnT lub zrzuty pxGrid nigdy nie dławiły kolejek PSN UDP/1812 ani replikacji PAN.',
      keyConcepts: [
        {
          term: 'Policy Administration Node (PAN) — główna i zapasowa płaszczyzna sterowania',
          detail:
            'Utrzymuje autorytatywną bazę polityk Oracle, panel Admin GUI oraz API zapisu ERS/OpenAPI. Primary PAN rozsyła przyrostowe i pełne aktualizacje polityk kanałem TLS/TCP `12001` (`Sync`) oraz Oracle `1521` do Secondary PAN i PSN; Secondary PAN pozostaje w gotowości zapasowej dla zapisów konfiguracji.'
        },
        {
          term: 'Monitoring & Troubleshooting (MnT) — kolektor logów i proxy CoA',
          detail:
            'Działa w trybie Active/Active dla strumieni syslog oraz ISE Messaging Service (`TCP/9093`/`9094` plus rezerwowy `UDP/20514`), przechowuje Live Logs i raporty historyczne w bazie analitycznej oraz przekazuje wywołane przez operatora żądania CoA przez właściwy węzeł PSN.'
        },
        {
          term: 'Policy Service Node (PSN) — płaszczyzna egzekwowania dostępu',
          detail:
            'Przetwarza bieżący ruch RADIUS (`1812/1813`), RadSec (`2083`), TACACS+ (`49`), CoA (`1700`), sondy Profiler (`DHCP`, `SNMP`, `HTTP`, `RADIUS`), portale Guest/BYOD (`8443`), Posture oraz TrustSec SXP. Węzły PSN buforują skompilowane polityki lokalnie i uwierzytelniają klientów nawet podczas awarii obu PAN.'
        },
        {
          term: 'Broker pxGrid 2.0 oraz pxGrid Direct w ISE 3.4',
          detail:
            'pxGrid 2.0 (`TCP/8910` WebSockets/STOMP z mTLS) rozgłasza bieżący kontekst sesji, SGT oraz profilowania do NGFW, NDR i SIEM oraz przyjmuje akcje kwarantanny ANC. Funkcja `pxGrid Direct` w ISE 3.3/3.4 natywnie pobiera atrybuty z systemów CMDB/ServiceNow przez REST API do grup urządzeń bez dedykowanego agenta.'
        },
        {
          term: 'Poziomy skali wdrożeń: Standalone, 2-węzłowy konwergentny i dedykowany Split',
          detail:
            'Standalone (`1` węzeł) nadaje się wyłącznie do laboratoriów. Klaster 2-węzłowy konwergentny obsługuje małe kampusy. Dedykowana architektura rozdzielona izoluje `2x PAN/MnT` (lub `2x PAN + 2x MnT`) od `2–50x PSN` i `2x pxGrid`, eliminując kolizje I/O dysku analityki z wątkami AAA.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: rozdzielenie PAN, MnT, PSN i pxGrid przypisuje każdemu węzłowi pojedynczą domenę awarii i zasobów. Na rozmowie wyjaśnij, że Primary PAN działa jako Active/Standby dla zapisów konfiguracji, MnT działa Active/Active dla zapisu zdarzeń, a węzły PSN tworzą poziomo skalowaną warstwę wykonawczą.',
        'Warunki wstępne: zsynchronizuj NTP (`stratum <= 3`) oraz wpisy DNS (`A` i `PTR`) na wszystkich węzłach ISE przed rejestracją; zainstaluj certyfikaty systemowe z poprawnymi SAN oraz rolami `EAP Authentication`, `Admin`, `pxGrid` i `SAML`; otwórz ruch firewall dla `TCP/443`, `TCP/1521`, `TCP/12001`, `TCP/9093-9094` i `TCP/8910`.',
        'Ograniczenia platformy: pojedynczy duży klaster ISE 3.4 obsługuje maksymalnie `2` PAN, `2` MnT, `4` węzły pxGrid oraz do `50` PSN (skalując się do `2,000,000` jednoczesnych punktów końcowych na `SNS-3795`/Large VM z wydzielonymi PAN/MnT/pxGrid). Nigdy nie łącz `pxGrid` i `Primary PAN` w środowiskach o wysokiej rotacji powyżej `50,000` sesji.',
        'Ostrzeżenie o ryzyku operacyjnym: nie wyrejestrowuj Secondary PAN ani nie zamieniaj ról Primary PAN, dopóki stan `Sync` wskazuje `In Progress` lub trwają masowe zapisy ERS/OpenAPI — częściowa replikacja pozostawi węzły PSN z nieaktualnymi regułami autoryzacji lub kluczami NAD.',
        'Deterministyczny rollback: przed promocją węzła standalone do klastra rozproszonego lub rozdziałem person wykonaj pełny Configuration Backup (`Administration > System > Backup & Restore`) i zapisz `show application status ise`; przy zacięciu replikacji usuń nowy węzeł poleceniem `Deployment > Nodes > Deregister`, przywróć flagi person i zweryfikuj stan `Sync = Completed`.'
      ],
      cliTitles: [
        'Weryfikacja usług wydzielonych person ISE 3.4 i zdrowia wewnętrznych demonów',
        'Model topologii rozdzielonej ISE 3.4 oraz matrycy reguł Firewall między węzłami'
      ],
      expected:
        'Simulated evidence: `show application status ise` na `ise-pan1` potwierdza status `running` dla `Database Server` oraz `Application Server`, podczas gdy demony M&T i pxGrid działają na dedykowanych `ise-mnt1/2` i `ise-pxg1`, a synchronizacja przez `TCP/1521`, `TCP/12001` oraz `TCP/9093-9094` przebiega bez błędów.',
      comparisonTable: {
        title: 'Porównanie modeli wdrożeń Cisco ISE 3.4 i izolacji person',
        headers: ['Model wdrożenia', 'Rozmieszczenie person', 'Maks. skala jednoczesnych sesji', 'Strefa rażenia i rywalizacja zasobów'],
        rows: [
          ['2-Node Converged', 'Oba węzły pełnią PAN+MnT+PSN (+pxGrid)', 'Mały kampus (< 20K–50K)', 'Raporty MnT i zapytania pxGrid dzielą CPU/dysk z ruchem RADIUS'],
          ['Medium Hybrid Split', '2x PAN+MnT + N dedykowanych PSN (+pxGrid)', 'Średnie przedsiębiorstwo (50K–250K)', 'PSN odizolowane od GUI/MnT; PAN i MnT wciąż dzielą IOPS dysku'],
          ['Large Dedicated Split', '2x PAN + 2x MnT + 2x pxGrid + do 50x PSN', 'Globalna sieć (do 2M urządzeń)', 'Pełna separacja zapisów polityk, analityki, pub-sub oraz AAA'],
          ['Split + Node Groups', 'Rozdzielony klaster z regionalnymi PSN Node Groups', 'Wieloregionalne sieci WAN', 'Lokalizuje pamięć podręczną SXP, profilowania i sesji w regionie']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Węzły PSN poprawnie uwierzytelniają istniejące przełączniki NAD, lecz nowo dodane przełączniki Catalyst lub zmienione Authorization Profiles nie działają w jednym z Data Center',
          causes: [
            'Zapora sieciowa lub routing asymetryczny wycięły `TCP/12001` lub `TCP/1521` między Primary PAN a danym PSN, blokując go w stanie `Replication Stopped` lub `Out of Sync`.',
            'Rozjazd zegara powyżej `5 minut` albo wygasły certyfikat `Admin` / `Messaging` przerwał replikację TLS.'
          ],
          resolution: [
            'Sprawdź status synchronizacji w `Administration > System > Deployment`, wykonaj `show ntp` oraz zweryfikuj łączność portów `1521`, `12001`, `9093-9094`.',
            'Zweryfikuj ważność certyfikatów w `Certificates > System Certificates` i wymuś `Sync` z Primary PAN po naprawie łączności i NTP.'
          ]
        },
        {
          symptom:
            'ISE Live Logs przestają pokazywać nowe uwierzytelnienia w interfejsie GUI, mimo że stacje robocze przechodzą 802.1X na węzłach PSN bez problemu',
          causes: [
            'Zatrzymała się usługa `ISE Messaging Service` (`TCP/9093-9094`) albo `M&T Log Collector` na Primary MnT, lub zapełnił się dysk MnT przez stare raporty/zrzuty.',
            'Dedykowany PSN buforuje logi do Secondary MnT, podczas gdy operator analizuje wyłącznie Primary MnT.'
          ],
          resolution: [
            'Wykonaj `show application status ise` i `show disks` na obu węzłach MnT, weryfikując status `M&T Log Collector` i zajętość `/opt`.',
            'Zrestartuj zacięty kolektor w oknie serwisowym (`application stop ise` / `application start ise`), uprzednio oczyszczając przepełniony dysk.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wydzielenie MnT na osobne dedykowane węzły skutecznie chroni wydajność uwierzytelniania 802.1X w dużych klastrach Cisco ISE?',
          a: 'MnT realizuje ciągłe intensywne zapisy dyskowe rekordów sesji oraz ciężkie zapytania raportowe. Przeniesienie MnT poza PAN i PSN izoluje obciążenie IOPS oraz skoki sterty JVM, dzięki czemu wątki RADIUS/EAP-TLS na PSN i zapisy polityk na Primary PAN utrzymują niskie i przewidywalne opóźnienia.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się z bieżącym uwierzytelnianiem przewodowym i bezprzewodowym 802.1X, jeśli zarówno Primary, jak i Secondary PAN ulegną awarii na dwie godziny?',
          a: 'Istniejące węzły PSN utrzymują lokalną replikę bazy polityk, listy NAD oraz konektorów katalogowych, więc uwierzytelnianie 802.1X, MAB, TACACS+ oraz przypisywanie SGT działają dalej nieprzerwanie. Niedostępne pozostają wyłącznie zapisy administracyjne, API zapisu ERS/OpenAPI, akceptacja nowych gości przez PAN oraz wydawanie certyfikatów wewnętrznego CA.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym operacyjnie różni się `pxGrid Direct` w ISE 3.4 od klasycznej integracji `pxGrid 2.0`?',
          a: 'Klasyczny pxGrid 2.0 pełni rolę dwukierunkowego brokera WebSocket/STOMP, w którym zewnętrzne narzędzia subskrybują tematy sesji/SGT lub wysyłają akcje ANC. `pxGrid Direct` odwraca model dla widoczności zasobów: ISE sam cyklicznie pobiera atrybuty JSON z zewnętrznych baz CMDB (np. ServiceNow) przez HTTPS do słowników urządzeń bez utrzymywania osobnego klienta pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób rozdzielenie `Primary PAN` i `Primary MnT` na różne maszyny nadal pozwala operatorowi wysłać ręczny CoA wprost z widoku MnT Live Logs?',
          a: 'Po kliknięciu CoA w MnT Live Logs węzeł MnT identyfikuje konkretny `Authentication PSN`, który obsłużył dany `Audit-Session-Id`, i przekazuje żądanie wewnętrzną magistralą do tego PSN — następnie właściwy PSN wysyła pakiet UDP `1700` CoA do przełącznika dostępowego z własnego adresu IP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja usług wydzielonych person ISE 3.4 oraz płaszczyzny replikacji',
        objectives: [
          'Zweryfikować mapowanie demonów do person (`PAN`, `MnT`, `PSN`, `pxGrid`) z poziomu ADE-OS CLI.',
          'Sprawdzić porty replikacji międzywęzłowej oraz przetrwanie sesji PSN podczas czasowego braku PAN.'
        ],
        steps: [
          'Wykonaj `show application status ise` i `show ntp` na każdym węźle ISE, potwierdzając działanie wyłącznie przypisanych usług.',
          'Sprawdź spójność rekordów DNS (`A` i `PTR`) dla każdej nazwy FQDN w domenie `ise.lab.internal`.',
          'Zweryfikuj status synchronizacji w `Deployment > Nodes`, utwórz testową grupę urządzeń na Primary PAN i potwierdź natychmiastową replikację na węzły PSN.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. ise-sizing-latency-distributed-wan
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-sizing-latency-distributed-wan',
    {
      title: 'Масштабування розподіленого ISE, ліміти WAN RTT, Node Groups та регіональне розміщення PSN',
      designBrief:
        'Коректно розраховуйте кластери Cisco ISE 3.3/3.4 за кількістю одночасних сесій, інтенсивністю автентифікацій за секунду (TPS), межами WAN RTT, групами PSN Node Groups і близькістю до Active Directory.',
      overview:
        'Більшість проблем продуктивності у корпоративному ISE виникають не через загальну кількість хостів, а тоді, коли архітектори ігнорують пікову швидкість автентифікацій (TPS), кругову затримку WAN RTT між PSN і контролерами Active Directory/OCSP або ліміти міжвузлової реплікації. Одна сесія EAP-TLS обмінюється 8–14 послідовними раундами між супплікантом, комутатором, PSN і AD/OCSP; додавання 180 ms WAN RTT на кожен крок перетворює старт зміни на шторм таймаутів.',
      keyConcepts: [
        {
          term: 'Одночасні сесії проти інтенсивності TPS та навантаження функцій',
          detail:
            'Апаратні та VM-ресурси залежать від пікового `Auth/sec` (TPS) не менше, ніж від загальної кількості активних пристроїв. Увімкнення зондів Profiler (`SNMP`, `HTTP`, `NMAP`), Posture і TrustSec SXP на тому ж PSN знижує його граничний TPS порівняно з чистим RADIUS 802.1X.'
        },
        {
          term: 'Офіційні ліміти Cisco WAN RTT (`<= 300 ms` між вузлами, `< 100 ms` до AD/NAD)',
          detail:
            'Затримка між вузлами ISE (PAN–PSN/MnT) не повинна перевищувати `300 ms` RTT без фрагментації, щоб не зупинялася реплікація Oracle/JGroups. Затримка NAD–PSN та PSN–AD/OCSP бажано має бути `< 100 ms` (ідеально `< 20–50 ms`), інакше спрацьовує `supp-timeout` суппліканта.'
        },
        {
          term: 'Групи вузлів PSN Node Groups для регіональної локалізації сесій і SXP',
          detail:
            'Обʼєднання регіональних PSN у `Node Group` утримує володіння профілюванням, привʼязки TrustSec SXP і кеш атрибутів сесій усередині того самого регіону, зберігаючи глобальну синхронізацію політик із центральних PAN.'
        },
        {
          term: 'Профілі сайзингу SNS-37xx та VM (`Eval`, `Small`, `Medium`, `Large`)',
          detail:
            'ISE використовує фіксовані профілі: `SNS-3715` / `Small VM` (16 vCPU, 32 GB RAM), `SNS-3755` / `Medium VM` (24 vCPU, 96 GB RAM) та `SNS-3795` / `Large VM` (48 vCPU, 256 GB RAM). Точне виділення ресурсів відкриває більший JVM heap і вищі таблиці сесій.'
        },
        {
          term: 'Регіональний PSN проти центрального PSN через WAN/SD-WAN',
          detail:
            'Середні й великі кампуси (`>= 500–1,000` хостів або WAN RTT `> 80–100 ms`) потребують локального/регіонального PSN поруч із локальним AD DC та дзеркалом OCSP/CRL, тоді як малі офіси з низьким RTT (`< 40 ms`) надійно працюють через два WAN-канали до регіонального хаба.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: старший архітектор розраховує ISE за чотирма осями: (1) пікові TPS під час відновлення живлення чи ранкового входу, (2) загальна кількість одночасних хостів, (3) WAN RTT до PAN, MnT, AD і OCSP, (4) активні сервіси (Profiler, Posture, TACACS+, TrustSec). PSN завжди мають бути близько і до NAD, і до каталогів AD/OCSP.',
        'Передумови: облікуйте штормове завантаження портів (`порти * комутатори`), виміряйте p95/p99 WAN RTT і втрати пакетів між регіонами й PAN/MnT, налаштуйте підмережі в AD Sites & Services для привʼязки кожного PSN до найближчого DC та перевірте швидкість дисків (`< 5 ms` затримка запису, `>= 500 MB/s`).',
        'Обмеження платформи: перевищення `300 ms` RTT між PAN і PSN провокує таймаути Oracle та черги реплікації; запуск `Medium` VM (`96 GB` RAM) на навантаженні рівня `Large` (`256 GB` RAM) викликає тривалі паузи збирання сміття JVM і перезапуски сервісів. Максимум на один кластер — `50` PSN і `2,000,000` активних сесій.',
        'Попередження про операційний ризик: розгортання локального PSN в Європі чи Азії з підключенням до AD або OCSP у США (`180 ms` RTT) повністю нівелює виграш від локального PSN — кожна сесія EAP-TLS/TEAP чекатиме трансокеанських запитів Kerberos/LDAP/OCSP.',
        'Детермінований відкат: якщо новий регіональний PSN або Node Group зазнає відставання реплікації чи таймаутів AD, тимчасово підніміть пріоритет найближчого справного центрального PSN у `aaa group server radius` на NAD, вилучіть проблемний вузол із Node Group і перевірте стабілізацію через `show aaa servers`.'
      ],
      cliTitles: [
        'Перевірка дискового вводу-виводу, профілю ресурсів ISE 3.4 та міжвузлового WAN RTT',
        'Пріоритезація регіональних PSN на Catalyst 9300 та контроль затримки відповідей'
      ],
      expected:
        'Simulated evidence: `show inventory` підтверджує профіль Large ISE VM (`48 vCPU / 256 GB`), міжрегіональний RTT до Primary PAN становить `94.4 ms` (значно нижче межі `300 ms`), а `show aaa servers` на `C9300-EU-01` фіксує `14 ms` середньої відповіді від локального `ISE-EU-PSN1` при резервному `ISE-US-PSN1`.',
      comparisonTable: {
        title: 'Матриця сайзингу вузлів Cisco ISE 3.4 та ємності функцій',
        headers: ['Платформа / Профіль VM', 'Обчислювальні ресурси та памʼять', 'Рекомендована роль', 'Критичне вузьке місце'],
        rows: [
          ['SNS-3715 / Small VM', '16 vCPU, 32 GB RAM, 600 GB+', 'Лабораторія, малий кластер або філіальний PSN', 'Низька межа JVM heap для Profiler/MnT'],
          ['SNS-3755 / Medium VM', '24 vCPU, 96 GB RAM, 1.2 TB+', 'Виділений PAN, pxGrid або середній регіональний PSN', 'Навантаження CPU при Posture + інтенсивному TLS 1.3'],
          ['SNS-3795 / Large VM', '48 vCPU, 256 GB RAM, 2.4 TB+', 'Виділений MnT або високопродуктивний PSN ЦОД', 'Потребує 10G NIC та дисковий IOPS `>= 500 MB/s`'],
          ['Regional PSN Node Group', '2+ Medium/Large PSN у регіоні', 'Міжконтинентальні мережі (`WAN RTT < 300 ms`)', 'Локальні AD DC і репліка OCSP мають бути поруч']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ноутбуки в європейському регіоні проходять 802.1X EAP-TLS за 12–18 секунд або падають із `5440 Endpoint abandoned EAP session`, попри наявність локального `ISE-EU-PSN1`',
          causes: [
            'В Active Directory Sites and Services не привʼязана підмережа `10.210.50.0/24`, тож `ISE-EU-PSN1` звертався до контролерів домену через трансатлантичний WAN (`140 ms`).',
            'Або профіль сертифікатів вказував OCSP/CRL URL лише на центральний сервер у США без локальної HTTP-репліки.'
          ],
          resolution: [
            'Перевірте `AD Diagnostic Tool` та розбивку затримок у Live Logs (`AD lookup time` проти `OCSP time`).',
            'Привʼяжіть підмережу PSN до європейського сайту AD Sites & Services та розгорніть локальний відповідач OCSP/CDP.'
          ]
        },
        {
          symptom:
            'Віддалений PSN в Азії регулярно сигналізує `Replication Queue Full` і не завершує синхронізацію з Primary PAN у Північній Америці',
          causes: [
            'RTT на WAN перевищив `300 ms` або виникли втрати пакетів / відкидання фрагментів PMTUD у тунелі IPsec.',
            'Сховище VM показало затримку запису > `15 ms` під час комітів Oracle.'
          ],
          resolution: [
            'Виміряйте RTT із забороною фрагментації (`ping -M do -s 1472`) і запустіть `tech-support disk-benchmark` на PSN.',
            'Виправте MTU/QoS для `TCP/1521` та `TCP/12001`, або виділіть окремий незалежний регіональний кластер ISE, якщо RTT стабільно перевищує `300 ms`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому WAN RTT у 150 ms значно сильніше шкодить підключенню EAP-TLS 802.1X, ніж простій автентифікації MAB?',
          a: 'MAB завершується за один обмін RADIUS `Access-Request` / `Access-Accept` (1 RTT), тоді як EAP-TLS потребує 8–14 послідовних циклів передачі кадрів EAPoL, фрагментованих сертифікатів TLS, запиту AD SID і перевірки OCSP. Множення 150 ms на десяток кроків небезпечно наближає загальний час до таймаутів `supp-timeout`.',
          difficulty: 'Senior'
        },
        {
          q: 'Які обовʼязкові архітектурні передумови мають виконуватися, щоб розмістити PSN за 180 ms WAN від Primary PAN у межах одного кластера ISE?',
          a: 'Міжвузловий RTT повинен триматися нижче `300 ms` із чистим MTU (`1500` байтів без втрати фрагментів) і пріоритетом QoS для `1521`/`12001`, а в тому ж віддаленому регіоні ОБОВʼЯЗКОВО мають працювати локальні контролери домену AD (привʼязані через AD Sites and Services) та локальний OCSP/CDP.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли старшому архітектору варто розгорнути два повністю окремі кластери ISE PAN на різних континентах замість єдиної глобальної інсталяції з регіональними PSN?',
          a: 'Коли міжконтинентальний RTT перевищує `300 ms`, коли регуляторні вимоги суверенності даних/GDPR забороняють реплікацію журналів користувачів MnT між регіонами, або коли сумарне навантаження перевищує межу одного кластера (`2,000,000` сесій / `50` PSN).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco вимагає суворого резервування vCPU, RAM та гарантованих дискових IOPS для віртуальних машин ISE замість динамічного ballooning памʼяті?',
          a: 'ISE поєднує велику JVM, базу даних Oracle та буфери MnT/Profiler; перепідписка CPU або вилучення памʼяті гіпервізором спричиняють паузи збирання сміття (`Stop-the-World`), через які дропаються UDP-пакети RADIUS і рвуться кластерні heartbeat JGroups із хибними відмовами вузлів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцінка готовності ресурсів ISE та затримок сайтів AD',
        objectives: [
          'Перевірити пропускну здатність дисків VM/пристрою та бюджети затримок RTT.',
          'Спостерігати різницю затримки RADIUS між локальним і віддаленим PSN.'
        ],
        steps: [
          'Виконайте `tech-support disk-benchmark` і `show inventory` на тестовій VM ISE, звіривши параметри з профілями `Small`/`Medium`/`Large`.',
          'Перевірте `show aaa servers` на граничному комутаторі Catalyst до та після зміни пріоритету локального і віддаленого PSN у групі.',
          'В інтерфейсі `Active Directory > Diagnostic Tool` перевірте, що PSN підключається до контролера домену з найменшим RTT.'
        ]
      }
    },
    {
      title: 'Wymiarowanie rozproszonego ISE, budżety WAN RTT, Node Groups i rozmieszczenie PSN',
      designBrief:
        'Prawidłowo wymiaruj klastry Cisco ISE 3.3/3.4 pod kątem liczby jednoczesnych sesji, wskaźnika uwierzytelnień na sekundę (TPS), granic opóźnień WAN RTT, grup PSN Node Groups i bliskości Active Directory.',
      overview:
        'Większość wąskich gardeł w korporacyjnym ISE nie wynika z samej łącznej liczby hostów, lecz z pomijania szczytowych burz uwierzytelnień (TPS), czasu opóźnień WAN RTT między PSN a serwerami Active Directory/OCSP lub limitów replikacji międzywęzłowej. Pojedyncza sesja EAP-TLS wymienia 8–14 kolejnych rund między suplikantem, przełącznikiem, PSN i AD/OCSP; dołożenie 180 ms opóźnienia WAN na każdym kroku zmienia rozruch zmiany roboczej w falę przekroczeń czasu.',
      keyConcepts: [
        {
          term: 'Jednoczesne sesje vs wskaźnik TPS i narzut aktywnych funkcji',
          detail:
            'Dobór sprzętu i maszyn VM zależy w równym stopniu od szczytowego `Auth/sec` (TPS), co od łącznej liczby urządzeń. Włączenie na tym samym PSN sond Profiler (`SNMP`, `HTTP`, `NMAP`), Posture i TrustSec SXP wyraźnie obniża jego maksymalny TPS względem samego RADIUS 802.1X.'
        },
        {
          term: 'Oficjalne limity Cisco WAN RTT (`<= 300 ms` między węzłami, `< 100 ms` do AD/NAD)',
          detail:
            'Opóźnienie między węzłami ISE (PAN–PSN/MnT) nie może przekraczać `300 ms` RTT bez fragmentacji pakietów, aby replikacja Oracle/JGroups nie stanęła. Opóźnienie NAD–PSN i PSN–AD/OCSP powinno pozostać poniżej `100 ms` (optymalnie `< 20–50 ms`), aby nie wywoływać wygaśnięcia `supp-timeout`.'
        },
        {
          term: 'Grupy węzłów PSN Node Groups dla regionalnej lokalizacji sesji i SXP',
          detail:
            'Zgrupowanie regionalnych węzłów PSN w `Node Group` utrzymuje własność profilowania, mapowania TrustSec SXP i synchronizację atrybutów sesji wewnątrz regionu, przy zachowaniu globalnej replikacji polityk z centralnych PAN.'
        },
        {
          term: 'Profile wymiarowania SNS-37xx i VM (`Eval`, `Small`, `Medium`, `Large`)',
          detail:
            'ISE dostarcza dedykowane profile: `SNS-3715` / `Small VM` (16 vCPU, 32 GB RAM), `SNS-3755` / `Medium VM` (24 vCPU, 96 GB RAM) oraz `SNS-3795` / `Large VM` (48 vCPU, 256 GB RAM). Precyzyjne przydzielenie zasobów odblokowuje większe przydziały sterty JVM i większe tabele sesji.'
        },
        {
          term: 'Regionalny PSN vs centralny PSN przez WAN/SD-WAN',
          detail:
            'Średnie i duże kampusy (`>= 500–1,000` użytkowników lub WAN RTT `> 80–100 ms`) wymagają lokalnego/regionalnego PSN ze znajdującym się obok kontrolerem AD DC i repliką OCSP/CRL, podczas gdy małe oddziały o niskim RTT (`< 40 ms`) niezawodnie korzystają z podwójnego WAN do regionalnego huba.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: doświadczony architekt wymiaruje ISE na czterech osiach: (1) szczytowy TPS przy powrocie zasilania lub starcie zmian, (2) liczba jednoczesnych sesji w sieci przewodowej/Wi-Fi/VPN, (3) WAN RTT do PAN, MnT, AD i OCSP, (4) obciążenie funkcjami (Profiler, Posture, TACACS+, TrustSec). PSN muszą leżeć blisko zarówno NAD, jak i źródeł tożsamości AD/OCSP.',
        'Warunki wstępne: zinwentaryzuj szczytowe burze restartów portów (`porty * przełączniki`), zmierz p95/p99 WAN RTT i straty pakietów do centralnych PAN/MnT, zmapuj podsieci w AD Sites & Services do najbliższego DC oraz sprawdź wydajność dysku (`< 5 ms` opóźnienia zapisu, `>= 500 MB/s`).',
        'Ograniczenia platformy: przekroczenie `300 ms` RTT między PAN a PSN wywołuje błędy czasu Oracle i zatory replikacji; uruchomienie VM `Medium` (`96 GB` RAM) przy skali `Large` (`256 GB` RAM) wywołuje pauzy GC JVM i restarty usług. Pojedynczy klaster ISE mieści maksymalnie `50` PSN oraz `2,000,000` aktywnych sesji.',
        'Ostrzeżenie o ryzyku operacyjnym: postawienie lokalnego PSN w Europie lub Azji ze wskazaniem na Active Directory albo serwer OCSP w USA (`180 ms` RTT) marnuje całą korzyść z lokalnego PSN — każda sesja EAP-TLS/TEAP utknie na transoceanicznych zapytaniach Kerberos/LDAP/OCSP.',
        'Deterministyczny rollback: jeśli nowy regionalny PSN lub Node Group wykazuje opóźnienia replikacji lub błędy czasu AD, tymczasowo podnieś priorytet najbliższej sprawnej pary centralnych PSN w `aaa group server radius` na przełącznikach, wyłącz problematyczny PSN z Node Group i potwierdź stabilność przez `show aaa servers`.'
      ],
      cliTitles: [
        'Weryfikacja wydajności dysku, profilu zasobów ISE 3.4 i międzywęzłowego WAN RTT',
        'Priorytetyzacja regionalnych PSN na Catalyst 9300 i kontrola opóźnień odpowiedzi'
      ],
      expected:
        'Simulated evidence: `show inventory` potwierdza profil Large ISE VM (`48 vCPU / 256 GB`), międzyregionalny RTT do Primary PAN wynosi `94.4 ms` (poniżej granicy `300 ms`), a `show aaa servers` na `C9300-EU-01` rejestruje `14 ms` średniego czasu odpowiedzi z lokalnego `ISE-EU-PSN1` przy zapasowym `ISE-US-PSN1`.',
      comparisonTable: {
        title: 'Macierz wymiarowania platform Cisco ISE 3.4 i pojemności funkcji',
        headers: ['Platforma / Profil VM', 'Zasoby obliczeniowe i pamięć', 'Zalecana rola w sieci', 'Główne wąskie gardło skali'],
        rows: [
          ['SNS-3715 / Small VM', '16 vCPU, 32 GB RAM, 600 GB+', 'Laboratorium, mały klaster lub oddziałowy PSN', 'Niski limit sterty JVM dla Profiler/MnT'],
          ['SNS-3755 / Medium VM', '24 vCPU, 96 GB RAM, 1.2 TB+', 'Dedykowany PAN, pxGrid lub średni regionalny PSN', 'Nasycenie CPU przy Posture + dużym ruchu TLS 1.3'],
          ['SNS-3795 / Large VM', '48 vCPU, 256 GB RAM, 2.4 TB+', 'Dedykowany MnT lub wysokowydajny PSN w DC', 'Wymaga kart 10G oraz dysku `>= 500 MB/s` IOPS'],
          ['Regional PSN Node Group', '2+ Medium/Large PSN na region', 'Sieci międzykontynentalne (`WAN RTT < 300 ms`)', 'Lokalne AD DC i replika OCSP muszą być współlokowane']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Laptopy w oddziale europejskim kończą 802.1X EAP-TLS w 12–18 sekund lub zrywają sesję z błędem `5440 Endpoint abandoned EAP session`, mimo istnienia lokalnego `ISE-EU-PSN1`',
          causes: [
            'W Active Directory Sites and Services zabrakło mapowania podsieci `10.210.50.0/24`, przez co `ISE-EU-PSN1` odpytywał kontrolery domeny przez transatlantycki WAN (`140 ms`).',
            'Lub profil certyfikatu kierował zapytania OCSP/CRL wyłącznie do centrali w USA bez lokalnej repliki HTTP.'
          ],
          resolution: [
            'Sprawdź `AD Diagnostic Tool` oraz podział opóźnień w Live Logs (`AD lookup time` vs `OCSP time`).',
            'Przypisz `10.210.50.0/24` do lokalnej witryny AD w AD Sites & Services i uruchom lokalny serwer OCSP/CDP.'
          ]
        },
        {
          symptom:
            'Zdalny PSN w regionie APAC zgłasza `Replication Queue Full` i nie kończy synchronizacji z Primary PAN w Ameryce Północnej',
          causes: [
            'WAN RTT przekroczył `300 ms` lub wystąpiły straty pakietów / dropy PMTUD przez źle dostrojony tunel IPsec.',
            'Pamięć masowa VM przekracza `15 ms` opóźnienia zapisu podczas zatwierdzeń Oracle.'
          ],
          resolution: [
            'Zmierz RTT z flagą DF (`ping -M do -s 1472`) oraz wykonaj `tech-support disk-benchmark` na PSN.',
            'Napraw MTU/QoS dla `TCP/1521` i `TCP/12001`, albo wydziel osobny niezależny klaster ISE w regionie, jeśli RTT stale przekracza `300 ms`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego opóźnienie WAN rzędu 150 ms degraduje uwierzytelnianie EAP-TLS 802.1X znacznie dotkliwiej niż zwykły MAB?',
          a: 'MAB kończy się pojedynczą wymianą `Access-Request` / `Access-Accept` (1 RTT), natomiast EAP-TLS wykonuje 8–14 sekwencyjnych rund przez EAPoL, pofragmentowane łańcuchy certyfikatów TLS, zapytanie AD SID oraz weryfikację OCSP. Pomnożenie 150 ms przez kilkanaście rund zbliża czas logowania do limitów `supp-timeout` suplikanta.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ścisłe warunki architektoniczne muszą być spełnione, aby umieścić PSN za łączem WAN 180 ms od Primary PAN w jednym klastrze ISE?',
          a: 'Międzywęzłowy RTT musi pozostać poniżej `300 ms` z pełnym MTU (`1500` bajtów bez cichych dropów fragmentacji) i ochroną QoS dla `1521`/`12001`, a w tym samym regionie muszą działać współlokowane kontrolery domeny AD (przypisane przez AD Sites and Services) oraz lokalne punkty OCSP/CDP.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy architekt powinien wdrożyć dwa całkowicie odrębne wdrożenia ISE PAN na różnych kontynentach zamiast jednego globalnego klastra z regionalnymi PSN?',
          a: 'Gdy międzyregionalny WAN RTT przekracza `300 ms`, gdy wymogi suwerenności danych lub RODO/GDPR zabraniają replikacji logów MnT między jurysdykcjami, albo gdy szczytowa liczba urządzeń przekracza limit pojedynczego klastra (`2,000,000` sesji / `50` PSN).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco wymaga 100% rezerwacji vCPU, RAM oraz szybkich dysków bez memory ballooningu dla maszyn wirtualnych ISE?',
          a: 'ISE utrzymuje ciężką maszynę JVM, bazę Oracle i bufory MnT/Profiler; przydział współdzielony CPU lub odbieranie pamięci przez hiperwizor powodują długie pauzy Garbage Collection (`Stop-the-World`), które gubią pakiety UDP RADIUS i przerywają sygnały JGroups między węzłami.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja gotowości zasobów ISE oraz opóźnień witryn AD',
        objectives: [
          'Zweryfikować przepustowość dysku VM/urządzenia oraz budżety opóźnień RTT.',
          'Zaobserwować różnicę czasu odpowiedzi RADIUS między lokalnym a zdalnym PSN.'
        ],
        steps: [
          'Uruchom `tech-support disk-benchmark` oraz `show inventory` na testowej VM ISE, porównując parametry ze specyfikacją `Small`/`Medium`/`Large`.',
          'Wykonaj `show aaa servers` na brzegowym przełączniku Catalyst przed i po zmianie kolejności lokalnego oraz zdalnego PSN w grupie serwerów.',
          'W narzędziu `Active Directory > Diagnostic Tool` potwierdź, że PSN łączy się z kontrolerem domeny o najniższym czasie RTT.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. ise-licensing-essentials-adv-premier
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-licensing-essentials-adv-premier',
    {
      title: 'Рівні ліцензування Cisco ISE 3.x (Essentials, Advantage, Premier), Device Admin та Smart Licensing',
      designBrief:
        'Точно зіставляйте функції Cisco ISE 3.x із підписками Essentials, Advantage, Premier, Device Admin і VM/Node у системі Smart Licensing Using Policy (SLUP) без зайвих перевитрат.',
      overview:
        'У Cisco ISE 3.x застарілі безстрокові пакети Base/Plus/Apex замінено моделлю підписок на одночасні сесії — Essentials, Advantage та Premier — разом із вузловими ліцензіями VM і ліцензією TACACS+ Device Admin під керуванням Smart Licensing Using Policy (SLUP). Архітектори часто переплачують за Premier для простих IoT-датчиків, яким вистачає Essentials, або випадково витрачають ліцензії Advantage/Premier через глобальне ввімкнення зондів профілювання чи перевірки Posture.',
      keyConcepts: [
        {
          term: 'Рівні одночасних сесій (`Essentials`, `Advantage`, `Premier`)',
          detail:
            '`Essentials` охоплює базовий 802.1X, MAB, Guest, базове призначення SGT і RADIUS. `Advantage` додає Profiler, BYOD/MyDevices, інтеграцію MDM/UEM, pxGrid/pxGrid Direct і оркестрацію TrustSec (та включає `Essentials`). `Premier` додає Endpoint Posture/Compliance і Threat-Centric NAC (`TC-NAC`) (і включає `Advantage` та `Essentials`).'
        },
        {
          term: 'Ліцензії ISE VM проти фізичних приладів SNS',
          detail:
            'Апаратні пристрої SNS-36xx/37xx містять ліцензію вузла в обладнанні, тоді як кожна віртуальна машина (ESXi/KVM/AWS/Azure) потребує окремої підписки `ISE-VM-S/M/L` відповідно до обчислювального профілю незалежно від кількості клієнтів.'
        },
        {
          term: 'Ліцензія Device Admin (`TACACS+`) на розгортання',
          detail:
            'Активація робочого центру Device Admin (`TACACS+` на `TCP/49`) вимагає окремої ліцензії `ISE Device Admin` на кластер (незалежно від кількості клієнтських сесій `Essentials`/`Advantage`/`Premier`).'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP) та автономна звітність RUM',
          detail:
            'SLUP у ISE 3.x звітує до Cisco Smart Software Manager (CSSM) напряму, через HTTPS-проксі, через локальний CSSM On-Premises або через офлайн-файли RUM (`Resource Utilization Measurement`). На відміну від жорсткого блокування, SLUP фіксує пікове споживання без миттєвої зупинки живих 802.1X-входів при тимчасовому сплеску.'
        },
        {
          term: 'Запобігання нецільовому споживанню рівнів (MAB IoT проти корпоративних ПК)',
          detail:
            'Активна сесія споживає лише найвищий рівень, задіяний саме для цього пристрою: камера на статичному MAB без профілювання витрачає лише `Essentials`, доки глобальний Profiler або Posture не застосують до неї додаткові атрибути.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: ліцензування ISE 3.x є конкурентним (одночасним), а не за кількістю облікових записів чи загальною базою MAC-адрес. Кампусу на 20,000 пристроїв, де о 11:00 одночасно підключено 12,000 хостів, достатньо ~12,000–13,000 одночасних ліцензій — а поділ правил (`10,000 Premier` для ноутбуків + `5,000 Essentials` для принтерів/IoT) суттєво економить бюджет.',
        'Передумови: перевірте матрицю потрібних функцій до закупівлі SKU (`pxGrid`, `Profiler`, `BYOD`, `TrustSec`, `Posture`, `TACACS+`), звірте обліковий запис CSSM Virtual Account та перевірте вихідний доступ (`TCP/443` до `smartreceiver.cisco.com`) або локальний CSSM On-Premises / графік RUM.',
        'Обмеження платформи: піковий лічильник враховує всі одночасно активні сесії RADIUS/Posture/BYOD; ноутбук, підключений одночасно до док-станції по дроту і до корпоративного Wi-Fi, займає `2` одночасні ліцензії. Відсутність `Device Admin` блокує редагування політик TACACS+.',
        'Попередження про операційний ризик: глобальне ввімкнення зондів `ISE Profiler` на всіх VLAN або залишення перевірки `Posture` у правилі за замовчуванням змушує прості принтери та телефони споживати дорогі ліцензії `Advantage`/`Premier`.',
        'Детермінований відкат: якщо нова політика призвела до перевитрати вищих рівнів, звузьте умови `Posture`/`BYOD` у правилах авторизації виключно на цільові групи `Corporate-Workstations`, вимкніть зайві зонди профілювання і перевірте зниження `Consumed Count` у `Administration > System > Licensing`.'
      ],
      cliTitles: [
        'Команди аудиту статусу Smart Licensing та споживання сесій у ISE 3.4',
        'Робочий процес офлайн-звітності RUM та політика розмежування рівнів'
      ],
      expected:
        'Simulated evidence: `show license status` підтверджує `Smart Licensing Using Policy: ENABLED` зі статусом `COMPLIANT` для кожного рівня одночасних сесій (`ISE-ESSENTIALS: 4,210`, `ISE-ADVANTAGE: 7,840`, `ISE-PREMIER: 5,110`), `ISE-VM-LARGE (6)` та `ISE-DEV-ADMIN (1)`.',
      comparisonTable: {
        title: 'Порівняння функціоналу та прав рівнів ліцензування Cisco ISE 3.x',
        headers: ['Функція / Можливість', 'Essentials', 'Advantage (включає Essentials)', 'Premier (включає Advantage)', 'Device Admin'],
        rows: [
          ['802.1X / MAB / Guest Portals', 'Включено', 'Включено', 'Включено', 'Не включено'],
          ['Базове призначення TrustSec SGT', 'Включено', 'Включено', 'Включено', 'Не включено'],
          ['Profiling / BYOD / MDM / pxGrid', 'Ні', 'Включено', 'Включено', 'Не включено'],
          ['Posture Assessment / TC-NAC', 'Ні', 'Ні', 'Включено', 'Не включено'],
          ['TACACS+ CLI/RBAC Device Admin', 'Ні', 'Ні', 'Ні', 'Окрема ліцензія']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Панель Smart Licensing показує несподівану перевитрату `ISE-ADVANTAGE` або `ISE-PREMIER`, хоча Posture запущено лише на 5,000 ноутбуках',
          causes: [
            'Зонди `Endpoint Profiling` залишилися увімкненими глобально, позначаючи 8,000 IoT/принтерів атрибутами профілювання (`Advantage`).',
            'Співробітники одночасно підключені через дріт док-станції та корпоративний Wi-Fi займають по дві ліцензії.'
          ],
          resolution: [
            'Перегляньте деталізацію в `Administration > System > Licensing > License Consumption` за функціями.',
            'Обмежте правила профілювання і Posture лише цільовими групами корпоративних пристроїв.'
          ]
        },
        {
          symptom:
            'Реєстрація ISE 3.4 Smart Licensing падає за корпоративним проксі з інспекцією SSL (`SSL Handshake Error`)',
          causes: [
            'Проксі підміняє сертифікат `smartreceiver.cisco.com` внутрішнім Proxy Sub-CA, відсутнім у `Trusted Certificates` ISE.',
            'Або проксі вимагає NTLM/Kerberos автентифікацію, несумісну зі SLUP.'
          ],
          resolution: [
            'Імпортуйте Proxy CA до `Trusted Certificates` (або додайте виняток SSL-інспекції для `smartreceiver.cisco.com`), чи перейдіть на CSSM On-Premises / офлайн-режим RUM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо в мережі працює 10,000 ноутбуків із 802.1X + Posture і 6,000 IoT-датчиків на статичному MAB без профілювання, чи потрібно купувати 16,000 ліцензій `Premier`?',
          a: 'Ні. Ліцензування ISE 3.x підраховує одночасне споживання за реально активованими функціями: 10,000 ноутбуків із Posture споживають ліцензії `Premier`, а 6,000 статичних MAB-датчиків — лише `Essentials`, якщо глобальне профілювання та Posture не застосовуються до них.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка операційна різниця між ліцензією `ISE-VM` та ліцензіями `ISE-ESSENTIALS` / `ADVANTAGE` / `PREMIER`?',
          a: 'Ліцензія `ISE-VM` оплачує право на запуск самого віртуального вузла відповідно до його обчислювального профілю (`Small`, `Medium`, `Large`; на фізичних SNS вона вбудована), тоді як `Essentials`, `Advantage` і `Premier` покривають одночасні сесії кінцевих пристроїв у кластері.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому один співробітник, який прийшов в офіс із ноутбуком у док-станції, може одночасно споживати дві ліцензії ISE?',
          a: 'ISE рахує активні сесії RADIUS за унікальною MAC-адресою інтерфейсу (`Calling-Station-Id`). Коли ноутбук одночасно підключений через Ethernet док-станції та через Wi-Fi-адаптер до корпоративного SSID, на PSN існують дві активні сесії.',
          difficulty: 'Principal'
        },
        {
          q: 'Як Smart Licensing Using Policy (SLUP) захищає безперервність роботи кампусу, якщо кластер ISE втрачає звʼязок із Cisco CSSM на 60 днів?',
          a: 'SLUP у ISE 3.x не вимикає живу автентифікацію 802.1X/MAB/TACACS+ через тимчасову втрату звʼязку з CSSM чи короткочасний сплеск споживання. Система попереджає адміністраторів і дозволяє вручну експортувати звіти `RUM` для завантаження в CSSM або використовувати локальний CSSM On-Premises.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит споживання рівнів Smart Licensing та звуження політик',
        objectives: [
          'Перевірити `show license status` і зіставити активні сесії з рівнями `Essentials`/`Advantage`/`Premier`.',
          'Перевірити вплив точкового налаштування правил Profiler/Posture на лічильник ліцензій.'
        ],
        steps: [
          'Запустіть `show license status` на Primary PAN та зафіксуйте пікові показники кожного рівня.',
          'У `Administration > System > Licensing` проаналізуйте, які саме сесії активують `Advantage` проти `Premier`.',
          'У тестовому середовищі відпрацюйте експорт офлайн-файлу `RUM` та завантаження файлу підтвердження `ACK`.'
        ]
      }
    },
    {
      title: 'Poziomy licencjonowania Cisco ISE 3.x (Essentials, Advantage, Premier), Device Admin i Smart Licensing',
      designBrief:
        'Precyzyjnie mapuj funkcje Cisco ISE 3.x do subskrypcji Essentials, Advantage, Premier, Device Admin oraz licencji węzłowych VM w modelu Smart Licensing Using Policy (SLUP) bez zbędnego zużycia wyższych pakietów.',
      overview:
        'Cisco ISE 3.x zastąpiło dawne wieczyste pakiety Base/Plus/Apex modelem subskrypcji na jednoczesne sesje — Essentials, Advantage i Premier — wspartym licencjami węzłowymi VM oraz osobną licencją TACACS+ Device Admin pod kontrolą Smart Licensing Using Policy (SLUP). Architekci często przepłacają za Premier dla prostych sensorów IoT wymagających wyłącznie Essentials lub nieświadomie zużywają pakiety Advantage/Premier przez globalne włączenie sond profilujących lub reguł Posture.',
      keyConcepts: [
        {
          term: 'Pakiety jednoczesnych sesji (`Essentials`, `Advantage`, `Premier`)',
          detail:
            '`Essentials` obejmuje podstawowe 802.1X, MAB, Guest, podstawowe przypisywanie SGT oraz RADIUS. `Advantage` dodaje Profiler, BYOD/MyDevices, integrację MDM/UEM, pxGrid/pxGrid Direct i orkiestrację TrustSec (zawierając `Essentials`). `Premier` dodaje Endpoint Posture/Compliance oraz Threat-Centric NAC (`TC-NAC`) (zawierając `Advantage` i `Essentials`).'
        },
        {
          term: 'Licencje ISE VM vs fizyczne urządzenia SNS',
          detail:
            'Fizyczne platformy SNS-36xx/37xx mają uprawnienie węzłowe wbudowane w sprzęt, natomiast każda maszyna wirtualna (ESXi/KVM/AWS/Azure) wymaga osobnej licencji `ISE-VM-S/M/L` dopasowanej do rozmiaru obliczeniowego niezależnie od liczby punktów końcowych.'
        },
        {
          term: 'Licencja Device Admin (`TACACS+`) per wdrożenie',
          detail:
            'Uruchomienie centrum roboczego Device Admin (`TACACS+` na porcie `TCP/49`) wymaga dedykowanej licencji `ISE Device Admin` dla wdrożenia i jest rozliczane całkowicie niezależnie od limitu sesji `Essentials`/`Advantage`/`Premier`.'
        },
        {
          term: 'Smart Licensing Using Policy (SLUP) i raportowanie air-gapped RUM',
          detail:
            'SLUP w ISE 3.x komunikuje się z Cisco Smart Software Manager (CSSM) bezpośrednio, przez proxy HTTPS, lokalny serwer CSSM On-Premises lub pliki offline RUM (`Resource Utilization Measurement`). SLUP śledzi szczytowe użycie bez nagłego blokowania ruchu 802.1X podczas chwilowych przekroczeń.'
        },
        {
          term: 'Unikanie przypadkowego zużycia wyższych pakietów (MAB IoT vs PC)',
          detail:
            'Aktywna sesja pobiera wyłącznie najwyższy pakiet uruchomiony dla danego urządzenia: kamera podłączona przez statyczny MAB bez profilowania zużywa jedynie `Essentials`, dopóki globalny Profiler lub reguła Posture nie zaczną jej oceniać.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: licencjonowanie ISE 3.x opiera się na jednoczesnych aktywnych sesjach, a nie na liczbie kont czy całkowitej bazie adresów MAC. Kampus z 20,000 urządzeń, w którym w szczycie o 11:00 pracuje 12,000 hostów, potrzebuje ok. 12,000–13,000 licencji — a rozdzielenie reguł (`10,000 Premier` dla laptopów + `5,000 Essentials` dla drukarek/IoT) znacząco obniża koszt.',
        'Warunki wstępne: przed zakupem SKU zweryfikuj wymagane funkcje (`pxGrid`, `Profiler`, `BYOD`, `TrustSec`, `Posture`, `TACACS+`), potwierdź właściwy Virtual Account w CSSM oraz otwórz ruch wyjściowy `TCP/443` do `smartreceiver.cisco.com` lub przygotuj lokalny CSSM On-Premises / harmonogram plików RUM.',
        'Ograniczenia platformy: licznik szczytowego użycia obejmuje jednocześnie aktywne sesje RADIUS/Posture/BYOD; laptop podpięty równocześnie kablem w stacji dokującej oraz przez Wi-Fi zajmuje `2` jednoczesne licencje. Brak licencji `Device Admin` blokuje edycję polityk TACACS+.',
        'Ostrzeżenie o ryzyku operacyjnym: globalne uruchomienie sond `ISE Profiler` we wszystkich sieciach VLAN lub umieszczenie warunków `Posture` w regułach ogólnych powoduje, że drukarki i telefony IP zużywają drogie pakiety `Advantage`/`Premier`.',
        'Deterministyczny rollback: jeśli nowa konfiguracja wywołała nieplanowany skok zużycia wyższych pakietów, zawęź warunki `Posture`/`BYOD` do docelowej grupy `Corporate-Workstations`, wyłącz zbędne sondy profilowania i sprawdź spadek `Consumed Count` w `Administration > System > Licensing`.'
      ],
      cliTitles: [
        'Polecenia audytu statusu Smart Licensing oraz zużycia sesji w ISE 3.4',
        'Procedura raportowania offline RUM oraz model ograniczania zużycia pakietów'
      ],
      expected:
        'Simulated evidence: `show license status` potwierdza `Smart Licensing Using Policy: ENABLED` ze statusem `COMPLIANT` dla wszystkich poziomów jednoczesnych (`ISE-ESSENTIALS: 4,210`, `ISE-ADVANTAGE: 7,840`, `ISE-PREMIER: 5,110`), `ISE-VM-LARGE (6)` oraz `ISE-DEV-ADMIN (1)`.',
      comparisonTable: {
        title: 'Porównanie funkcji i uprawnień pakietów licencyjnych Cisco ISE 3.x',
        headers: ['Funkcja / Możliwość', 'Essentials', 'Advantage (zawiera Essentials)', 'Premier (zawiera Advantage)', 'Device Admin'],
        rows: [
          ['802.1X / MAB / Guest Portals', 'W pakiecie', 'W pakiecie', 'W pakiecie', 'Brak'],
          ['Podstawowe przypisanie TrustSec SGT', 'W pakiecie', 'W pakiecie', 'W pakiecie', 'Brak'],
          ['Profiling / BYOD / MDM / pxGrid', 'Brak', 'W pakiecie', 'W pakiecie', 'Brak'],
          ['Posture Assessment / TC-NAC', 'Brak', 'Brak', 'W pakiecie', 'Brak'],
          ['TACACS+ CLI/RBAC Device Admin', 'Brak', 'Brak', 'Brak', 'Osobna licencja']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Panel Smart Licensing wykazuje nieoczekiwane przekroczenie `ISE-ADVANTAGE` lub `ISE-PREMIER`, mimo że Posture obejmuje tylko 5,000 laptopów',
          causes: [
            'Sondy `Endpoint Profiling` pozostały aktywne globalnie, dodając atrybuty profilowania do 8,000 urządzeń IoT i drukarek (zużycie `Advantage`).',
            'Pracownicy zadokowani po kablu Ethernet oraz jednocześnie połączeni przez Wi-Fi pobierają po dwie licencje.'
          ],
          resolution: [
            'Sprawdź szczegółowe rozbicie w `Administration > System > Licensing > License Consumption`.',
            'Zawęź reguły profilowania i Posture wyłącznie do korporacyjnych grup tożsamości.'
          ]
        },
        {
          symptom:
            'Rejestracja Smart Licensing w ISE 3.4 kończy się błędem za korporacyjnym proxy wykonującym inspekcję SSL (`SSL Handshake Error`)',
          causes: [
            'Proxy podmienia certyfikat `smartreceiver.cisco.com` wewnętrznym Proxy Sub-CA niewgranym do `Trusted Certificates` w ISE.',
            'Lub serwer proxy wymaga uwierzytelniania NTLM/Kerberos nieobsługiwanego przez transport SLUP.'
          ],
          resolution: [
            'Wgraj Proxy CA do `Trusted Certificates` (albo wyklucz `smartreceiver.cisco.com` z deszyfrowania SSL), bądź przełącz ISE na CSSM On-Premises / raportowanie offline RUM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli firma posiada 10,000 laptopów z 802.1X + Posture i 6,000 czujników IoT uwierzytelnianych statycznym MAB bez profilowania, czy musi kupić 16,000 licencji `Premier`?',
          a: 'Nie. Licencjonowanie ISE 3.x zlicza jednoczesne wykorzystanie według realnie uruchomionych funkcji: 10,000 laptopów z Posture zużyje licencje `Premier`, podczas gdy 6,000 statycznych czujników MAB zużyje wyłącznie `Essentials`, o ile globalny Profiler i Posture nie przetwarzają tych sesji IoT.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica między licencją `ISE-VM` a licencjami `ISE-ESSENTIALS` / `ADVANTAGE` / `PREMIER`?',
          a: 'Licencja `ISE-VM` uprawnia do uruchomienia samego węzła wirtualnego o określonym rozmiarze (`Small`, `Medium`, `Large`; fizyczne urządzenia SNS mają ją w cenie sprzętu), natomiast `Essentials`, `Advantage` i `Premier` licencjonują równoczesne sesje urządzeń końcowych w klastrze.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pojedynczy pracownik z laptopem w stacji dokującej może zajmować dwie jednoczesne licencje ISE?',
          a: 'ISE rozlicza aktywne sesje RADIUS według unikalnego adresu MAC (`Calling-Station-Id`). Gdy laptop ma aktywne zarówno połączenie przewodowe ze stacji dokującej, jak i kartę Wi-Fi w firmowym SSID, w bazie PSN istnieją dwie niezależne sesje.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób Smart Licensing Using Policy (SLUP) chroni działanie sieci kampusowej, gdy klaster ISE straci łączność z Cisco CSSM na 60 dni?',
          a: 'Tryb SLUP w ISE 3.x nigdy nie przerywa bieżącego uwierzytelniania 802.1X/MAB/TACACS+ przy utracie komunikacji z CSSM ani przy chwilowych skokach użycia. Operator otrzymuje alerty zgodności i może wyeksportować pliki `RUM` do ręcznego wgrania w CSSM lub używać lokalnego CSSM On-Premises.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt zużycia pakietów Smart Licensing i zawężania polityk',
        objectives: [
          'Sprawdzić `show license status` oraz powiązać aktywne sesje z poziomami `Essentials`/`Advantage`/`Premier`.',
          'Zweryfikować wpływ zawężania reguł Profiler/Posture na licznik wykorzystania.'
        ],
        steps: [
          'Wykonaj `show license status` na Primary PAN i zapisz szczytowe zużycie dla każdego pakietu.',
          'W menu `Administration > System > Licensing` sprawdź, które dokładnie sesje aktywują `Advantage` vs `Premier`.',
          'W środowisku testowym przećwicz generowanie raportu offline `RUM` oraz import pliku potwierdzenia `ACK`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. ise-install-sns-vm-azure-aws
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-install-sns-vm-azure-aws',
    {
      title: 'Платформи встановлення ISE 3.4: апаратні SNS, ESXi/KVM VM та хмара (AWS EC2 / Azure)',
      designBrief:
        'Розгортайте Cisco ISE 3.4 на фізичних приладах SNS-37xx, гіпервізорах VMware ESXi/KVM і в AWS EC2 чи Microsoft Azure із Zero-Touch Provisioning (ZTP), контролем дискових IOPS і правилами гібридної маршрутизації.',
      overview:
        'Cisco ISE 3.4 підтримує спеціалізовані сервери SNS-36xx/37xx, локальні гіпервізори (ESXi, KVM, Hyper-V, Nutanix AHV) і нативні хмарні образи в AWS EC2 та Microsoft Azure. Хоча після завантаження ADE-OS виглядає однаково, помилки інсталяції — тонке виділення дисків, відсутність 100% резервування CPU/RAM, неповний Cloud-Init ZTP у хмарі чи розміщення PAN за нестабільним VPN — призводять до пошкодження Oracle DB або 45-хвилинних циклів завантаження.',
      keyConcepts: [
        {
          term: 'Фізичні прилади Cisco SNS-36xx / SNS-37xx (CIMC та RAID-10)',
          detail:
            'Спеціалізовані сервери Cisco UCS (`SNS-3715/3755/3795` M6) із гарантованими IOPS, сертифікованими драйверами 10G/25G і керуванням через CIMC KVM. Перед інсталяцією перевіряйте прошивку CIMC та батарею контролера RAID.'
        },
        {
          term: 'Вимоги до ESXi / KVM VM (100% резервування та Thick Provisioning)',
          detail:
            'Віртуальні машини ISE потребують `100%` резервування vCPU і RAM, адаптерів `VMXNET3` (`virtio` на KVM), паравіртуальних контролерів SCSI та дисків `Thick Provision Eager Zeroed`, які видають `>= 500 MB/s` та `< 5 ms` затримки запису.'
        },
        {
          term: 'Zero-Touch Provisioning (ZTP) у ISE 3.3/3.4 через Cloud-Init / User-Data',
          detail:
            'Автоматизоване встановлення передає імʼя хоста, IP, маску, шлюз, DNS, NTP, часовий пояс, пароль admin і SSH-ключ через диск конфігурації ISO/OVF або хмарний скрипт `user-data`, виключаючи ручне введення на консолі.'
        },
        {
          term: 'Особливості розгортання в AWS EC2 та Azure Marketplace',
          detail:
            'У AWS (`c5/m5/m6i` + `gp3` EBS із заданими IOPS) та Azure (`Standard_D/E` + Premium SSD) вузли ISE отримують статичні приватні IP у VPC/VNet через Direct Connect, ExpressRoute або тунелі IPsec/RadSec. Ніколи не відкривайте інтерфейс керування (`TCP/443`) у публічний інтернет.'
        },
        {
          term: 'Гібридна хмарна топологія PAN/PSN',
          detail:
            'Хмарний PSN для філіального RadSec (`TCP/2083`) або хмарного VPN працює чудово за затримки Direct Connect/ExpressRoute `< 100–150 ms` до локального PAN/AD, тоді як винесення Primary PAN у хмару вимагає резервованих каналів та локального хмарного AD/OCSP.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: вибір між SNS, локальними VM і AWS/Azure визначається доменами відмови, гарантією дискових IOPS і близькістю до NAD та AD. Апаратні SNS повністю відокремлюють ISE від збоїв гіпервізора та СГД — критично, коли самі порти гіпервізора використовують 802.1X Closed Mode!',
        'Передумови: налаштуйте прямий і зворотний DNS (`A` + `PTR`) до завантаження ZTP; перевірте обсяг диска (`600 GB` Small, `1.2 TB` Medium, `2.4 TB` Large); увімкніть профіль `High Performance` у BIOS хостів ESXi/KVM; дозвольте в Security Groups AWS/Azure лише потрібні RFC 1918/VPN підмережі на порти `443`, `1812/1813`, `2083`, `49`, `1700`, `1521`, `12001`, `9093-9094`.',
        'Обмеження платформи: стандартний `gp2` EBS чи повільне сховище NAS завалюють `tech-support disk-benchmark` і зривають запуск `Application Server`. Хмарні екземпляри AWS/Azure не бачать L2 широкомовний трафік Profiler без пересилання DHCP helper/ERSPAN/RADIUS.',
        'Попередження про операційний ризик: ніколи не розміщуйте УСІ вузли ISE виключно всередині кластера ESXi, де vCenter, самі хости ESXi чи порти iSCSI SAN підключені до комутаторів у режимі `802.1X Closed Mode` — після знеструмлення ЦОД гіпервізори та ISE назавжди заблокують один одного.',
        'Детермінований відкат: робіть знімки (snapshots) гіпервізора ЛИШЕ на повністю вимкненій VM ISE (ніколи не робіть live-snapshot працюючої бази Oracle!), або тримайте попередній вузол вимкненим до завершення перевірок; при помилці хмарного ZTP видаліть екземпляр, скоригуйте `user-data` і перерозгорніть заново.'
      ],
      cliTitles: [
        'Конфігурація Zero-Touch Provisioning (ZTP) Cloud-Init / User-Data для ISE 3.4',
        'Післяінсталяційна перевірка дискових IOPS, інтерфейсів і готовності сервісів'
      ],
      expected:
        'Simulated evidence: ZTP `user-data` автоматично налаштовує `ise-aws-psn1` (`10.220.50.21`) у домені `ise.lab.internal`, `tech-support disk-benchmark` підтверджує `642 MB/sec` запису та затримку `1.4 ms`, а `show application status ise` показує `Application Server running`.',
      comparisonTable: {
        title: 'Порівняння цільових платформ розгортання Cisco ISE 3.4: SNS, ESXi/KVM та AWS/Azure',
        headers: ['Критерій оцінки', 'Фізичний SNS-37xx', 'Локальна VM ESXi / KVM', 'Публічна хмара (AWS EC2 / Azure)'],
        rows: [
          ['Автоматизація старту', 'CIMC ISO + файл відповідей ZTP', 'OVA / ISO + властивості OVF ZTP', 'Marketplace AMI / VHD + Cloud-Init `user-data`'],
          ['Ризик взаємного блокування 802.1X', 'Нульова залежність від гіпервізора', 'Високий, якщо ESXi-хости під 802.1X', 'Залежить від лінку Direct Connect / VPN'],
          ['Дискові IOPS і резервування', 'Гарантований апаратний RAID-10', 'Потрібен 100% резерв + Thick Eager Zeroed', 'Потрібен виділений `gp3` IOPS / Premium SSD'],
          ['Оптимальне застосування', 'Надійність ядра PAN/MnT та кампусних PSN', 'Гнучкі корпоративні кластери ЦОД', 'Хмарні VPN, філіальний RadSec і гібридний DR']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Щойно встановлена VM ISE 3.4 зависає на етапі `Application Server initializing` понад 45 хвилин або не запускає базу даних Oracle',
          causes: [
            'Використано диск `Thin Provisioned` на завантаженій СГД із затримкою понад `15–25 ms` або відсутнє `100%` резервування RAM/CPU.',
            'Прямий або зворотний DNS-запис (`PTR`) для IP-адреси вузла не розвʼязувався під час ініціалізації.'
          ],
          resolution: [
            'Перевірте `nslookup <node-ip>` і `tech-support disk-benchmark` у ADE-OS CLI.',
            'Перерозгорніть VM із диском `Thick Eager Zeroed`, повним резервом CPU/RAM і коректними записами `A` + `PTR`.'
          ]
        },
        {
          symptom:
            'Хмарний вузол ISE в AWS/Azure завантажився через ZTP чисто, але профілювання DHCP і видимість локальних пристроїв порожні',
          causes: [
            'Хмарна мережа VPC/VNet блокує L2-широкомовлення, тож пасивне профілювання не бачить запитів DHCP/ARP без явного пересилання.',
            'Security Group або NACL заблокували порти UDP `67/68` чи SNMP `161/162` від кампусних релеїв.'
          ],
          resolution: [
            'Налаштуйте `ip helper-address <cloud-psn-ip>` на кампусних SVI для передачі DHCP у профайлер (або передавайте повні атрибути `RADIUS Accounting`) та дозвольте порти профайлера в групах безпеки.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому корпоративному архітектору заборонено розміщувати ВСІ вузли ISE PSN виключно всередині віртуального кластера, чиї власні порти ESXi і СГД вимагають 802.1X Closed Mode?',
          a: 'Після повного знеструмлення ЦОД хости ESXi та порти СГД не пройдуть 802.1X-автентифікацію без запущеного ISE, а віртуальні машини ISE не зможуть завантажитися, доки хости ESXi не отримають мережу та сховище — виникає повний взаємний глухий кут. Потрібні або фізичні прилади SNS, або виняток/Critical Auth для портів інфраструктури.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому диски `Thin Provisioned` і зняття живих снапшотів працюючої VM є антипатерном для Cisco ISE?',
          a: 'ISE постійно виконує інтенсивні транзакції Oracle та MnT; тонке виділення спричиняє стрибки затримки запису понад `10 ms`, а живий снапшот заморожує операції вводу-виводу VM (`stun`) настільки довго, що транзакції бази руйнуються або зриваються кластерні heartbeat JGroups.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Zero-Touch Provisioning (ZTP) у ISE 3.4 змінює процес розгортання вузлів у AWS та Azure?',
          a: 'ZTP передає мережеві налаштування, NTP, DNS, облікові дані та SSH-ключі через Cloud-Init `user-data` під час першого старту, прибираючи ручний консольний діалог. Проте адміністратор усе одно повинен заздалегідь створити DNS `A`/`PTR` і завантажити валідні PKI-сертифікати до приєднання вузла до Primary PAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо PSN розгорнутий у хмарі AWS або Azure для обслуговування філій через RadSec, яка єдина залежність найчастіше погіршує час входу користувачів?',
          a: 'Коли хмарний PSN підключений до локального контролера AD або сервера OCSP через завантажений чи високозатримковий VPN без локальної репліки DC/OCSP усередині хмарної VPC/VNet — тоді кожна сесія EAP-TLS/TEAP чекає багаторазових переходів через WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка ZTP-розгортання ISE 3.4 та готовності дискових IOPS',
        objectives: [
          'Перевірити DNS `A`/`PTR` та NTP до першого завантаження вузла ISE.',
          'Оцінити дисковий бенчмарк і стан інтерфейсів перед реєстрацією у кластері.'
        ],
        steps: [
          'Підготуйте конфігурацію ZTP (`ise-lab01.ise.lab.internal`, DNS, NTP) через ISO або хмарний `user-data`.',
          'Переконайтеся командою `nslookup`, що резолвляться і пряме імʼя, і зворотний запис `PTR`.',
          'Виконайте `tech-support disk-benchmark` і підтвердьте затримку запису `< 5 ms` до приєднання до Primary PAN.'
        ]
      }
    },
    {
      title: 'Platformy instalacji ISE 3.4: urządzenia SNS, maszyny VM ESXi/KVM oraz chmura (AWS EC2 / Azure)',
      designBrief:
        'Wdrażaj Cisco ISE 3.4 na sprzęcie SNS-37xx, hiperwizorach VMware ESXi/KVM oraz w AWS EC2 lub Microsoft Azure z wykorzystaniem Zero-Touch Provisioning (ZTP), kontroli IOPS dysków i reguł routingu hybrydowego.',
      overview:
        'Cisco ISE 3.4 obsługuje dedykowane urządzenia SNS-36xx/37xx, lokalne hiperwizory (ESXi, KVM, Hyper-V, Nutanix AHV) oraz natywne obrazy w AWS EC2 i Microsoft Azure. Choć po uruchomieniu ADE-OS wygląda identycznie, błędy wdrożeniowe — dyski thin-provisioned, brak 100% rezerwacji CPU/RAM, braki w Cloud-Init ZTP albo stawianie PAN za niestabilnym VPN — prowadzą do uszkodzeń bazy Oracle lub 45-minutowych pętli startowych.',
      keyConcepts: [
        {
          term: 'Fizyczne urządzenia Cisco SNS-36xx / SNS-37xx (CIMC i RAID-10)',
          detail:
            'Dedykowany sprzęt Cisco UCS (`SNS-3715/3755/3795` M6) z gwarantowanymi parametrami IOPS, sterownikami kart 10G/25G i konsolą CIMC KVM. Przed instalacją sprawdź firmware CIMC oraz sprawność baterii kontrolera RAID.'
        },
        {
          term: 'Wymagania VM ESXi / KVM (100% rezerwacji i dyski Thick Provisioning)',
          detail:
            'Maszyny wirtualne ISE wymagają `100%` rezerwacji vCPU i pamięci RAM, kart `VMXNET3` (`virtio` w KVM), parawirtualnych kontrolerów SCSI oraz dysków `Thick Provision Eager Zeroed` zapewniających `>= 500 MB/s` i opóźnienie zapisu `< 5 ms`.'
        },
        {
          term: 'Zero-Touch Provisioning (ZTP) w ISE 3.3/3.4 przez Cloud-Init / User-Data',
          detail:
            'Zautomatyzowane wdrożenia przekazują nazwę hosta, adres IP, maskę, bramę, DNS, NTP, strefę czasową, hasło admin i klucz SSH przez obraz ISO/OVF lub skrypt chmurowy `user-data` — eliminując ręczną konfigurację w konsoli.'
        },
        {
          term: 'Specyfika wdrożeń w AWS EC2 i Azure Marketplace',
          detail:
            'W AWS (`c5/m5/m6i` + `gp3` EBS z zagwarantowanymi IOPS) i Azure (`Standard_D/E` + Premium SSD) węzły ISE otrzymują statyczne prywatne adresy IP VPC/VNet osiągalne przez Direct Connect, ExpressRoute lub tunele IPsec/RadSec. Nigdy nie wystawiaj interfejsu GUI (`TCP/443`) bezpośrednio do publicznego internetu.'
        },
        {
          term: 'Architektura hybrydowa PAN/PSN w chmurze',
          detail:
            'Chmurowy PSN obsługujący oddziały przez RadSec (`TCP/2083`) lub VPN działa sprawnie, gdy Direct Connect/ExpressRoute utrzymuje RTT `< 100–150 ms` do lokalnego PAN/AD; natomiast przenoszenie Primary PAN do chmury wymaga nadmiarowych łączy i lokalnego AD/OCSP w chmurze.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wybór między sprzętem SNS, lokalnym ESXi/KVM a AWS/Azure zależy od domen awarii, gwarancji IOPS dysku oraz opóźnień do NAD i AD. Urządzenia SNS izolują ISE od awarii hiperwizora i macierzy dyskowej — co jest kluczowe, gdy same porty zarządzania hiperwizorem używają 802.1X Closed Mode.',
        'Warunki wstępne: utwórz wpisy DNS (`A` i `PTR`) przed startem ZTP; zweryfikuj wymagany rozmiar dysku (`600 GB` Small, `1.2 TB` Medium, `2.4 TB` Large); ustaw profil `High Performance` w BIOS hostów ESXi/KVM; ogranicz reguły Security Groups w AWS/Azure wyłącznie do sieci RFC 1918/VPN na portach `443`, `1812/1813`, `2083`, `49`, `1700`, `1521`, `12001`, `9093-9094`.',
        'Ograniczenia platformy: domyślne dyski `gp2` EBS lub współdzielony wolny NAS nie przechodzą `tech-support disk-benchmark` i powodują przekroczenia czasu startu `Application Server`. Instancje w AWS/Azure nie widzą ruchu rozgłoszeniowego L2 dla sond Profiler bez przekazania DHCP helper/ERSPAN/RADIUS.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie hostuj WSZYSTKICH węzłów ISE wyłącznie w klastrze ESXi, którego vCenter, hosty ESXi lub porty iSCSI SAN wymagają uwierzytelnienia `802.1X Closed Mode` — po zaniku zasilania Data Center hiperwizory i ISE wzajemnie się zakleszczą.',
        'Deterministyczny rollback: wykonuj migawki (snapshots) maszyny wirtualnej wyłącznie przy całkowicie wyłączonym węźle ISE (nigdy nie rób live-snapshotu działającej bazy Oracle!) lub utrzymuj stary węzeł wyłączony do końca testów; po błędnym starcie ZTP w chmurze usuń instancję, popraw `user-data` i wdróż ją ponownie.'
      ],
      cliTitles: [
        'Konfiguracja Zero-Touch Provisioning (ZTP) Cloud-Init / User-Data dla ISE 3.4',
        'Poinstalacyjna walidacja IOPS dysku, MTU interfejsów i gotowości usług'
      ],
      expected:
        'Simulated evidence: plik `user-data` ZTP automatycznie konfiguruje `ise-aws-psn1` (`10.220.50.21`) w domenie `ise.lab.internal`, `tech-support disk-benchmark` potwierdza `642 MB/sec` zapisu przy `1.4 ms` opóźnienia, a `show application status ise` zgłasza `Application Server running`.',
      comparisonTable: {
        title: 'Porównanie środowisk wdrożeniowych Cisco ISE 3.4: SNS vs ESXi/KVM vs AWS/Azure',
        headers: ['Kryterium oceny', 'Fizyczny SNS-37xx', 'Lokalna VM ESXi / KVM', 'Chmura publiczna (AWS EC2 / Azure)'],
        rows: [
          ['Automatyzacja startu', 'CIMC ISO + plik odpowiedzi ZTP', 'OVA / ISO + właściwości OVF ZTP', 'Marketplace AMI / VHD + Cloud-Init `user-data`'],
          ['Ryzyko zakleszczenia 802.1X', 'Brak zależności od hiperwizora', 'Wysokie, gdy hosty ESXi pod 802.1X', 'Zależność od łącza Direct Connect / VPN'],
          ['Wydajność dysku i rezerwacja', 'Gwarantowany sprzętowy RAID-10', 'Wymagane 100% rezerwy + Thick Eager Zeroed', 'Wymagane dedykowane `gp3` IOPS / Premium SSD'],
          ['Najlepsze zastosowanie', 'Niezawodność rdzenia PAN/MnT i kampusowych PSN', 'Elastyczne klastry Data Center', 'Chmurowe VPN, oddziały RadSec i hybrydowy DR']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Nowa maszyna wirtualna ISE 3.4 zatrzymuje się na komunikacie `Application Server initializing` na ponad 45 minut lub nie uruchamia bazy Oracle',
          causes: [
            'Użyto dysku `Thin Provisioned` na obciążonym NAS/SAN z opóźnieniem zapisu powyżej `15–25 ms` albo bez `100%` rezerwacji RAM/CPU.',
            'Nie rozwiązywał się rekord DNS (`A` lub `PTR`) dla adresu IP węzła podczas inicjalizacji bazy.'
          ],
          resolution: [
            'Sprawdź `nslookup <node-ip>` i `tech-support disk-benchmark` w ADE-OS CLI.',
            'Wdróż VM ponownie z dyskiem `Thick Eager Zeroed`, pełną rezerwacją CPU/RAM i poprawnymi rekordami DNS `A` + `PTR`.'
          ]
        },
        {
          symptom:
            'Węzeł ISE w AWS/Azure uruchomił się poprawnie przez ZTP, lecz profilowanie DHCP i widoczność urządzeń lokalnych pozostają puste',
          causes: [
            'Sieci chmurowe VPC/VNet blokują ruch rozgłoszeniowy L2, przez co pasywne sondy nie odbierają pakietów DHCP/ARP bez przekierowania.',
            'Reguły Security Group lub NACL zablokowały porty UDP `67/68` albo SNMP `161/162` od przekaźników kampusowych.'
          ],
          resolution: [
            'Skonfiguruj `ip helper-address <cloud-psn-ip>` na kampusowych interfejsach SVI (albo przekazuj pełne atrybuty `RADIUS Accounting`) i zezwól na ruch sond w grupach bezpieczeństwa.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekt nie powinien utrzymywać WSZYSTKICH węzłów ISE PSN wyłącznie wewnątrz klastra wirtualizacji, którego własne porty ESXi i macierze wymagają 802.1X Closed Mode?',
          a: 'Po awarii zasilania w serwerowni hosty ESXi i porty pamięci masowej nie przejdą uwierzytelniania 802.1X bez działającego ISE, a maszyny wirtualne ISE nie wystartują, dopóki ESXi nie odzyska sieci i dysków — powstaje całkowity impas rozruchowy. Konieczne są fizyczne urządzenia SNS lub jawny wyjątek/Critical Auth dla portów infrastruktury.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dyski `Thin Provisioned` oraz wykonywanie migawek na działającej maszynie VM są antywzorcami dla Cisco ISE?',
          a: 'ISE wykonuje ciągłe intensywne zapisy do bazy Oracle i MnT; dyski thin wprowadzają skoki opóźnień powyżej `10 ms`, a wykonywanie migawki na żywo wstrzymuje operacje VM (`stun`) na tyle długo, by uszkodzić transakcje bazodanowe lub zerwać sygnały heartbeat JGroups.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób Zero-Touch Provisioning (ZTP) w ISE 3.4 upraszcza wdrażanie węzłów w AWS i Azure?',
          a: 'ZTP przekazuje parametry sieciowe, NTP, DNS, hasła oraz klucze SSH poprzez Cloud-Init `user-data` przy pierwszym rozruchu, eliminując interaktywny kreator konsoli. Administrator wciąż musi jednak zapewnić działające rekordy DNS `A`/`PTR` i zaufane certyfikaty PKI przed dołączeniem węzła do Primary PAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy węzeł PSN działa w chmurze AWS lub Azure na potrzeby oddziałów RadSec, jaka pojedyncza zależność najczęściej wydłuża czas logowania użytkowników?',
          a: 'Gdy chmurowy PSN łączy się z lokalnym kontrolerem AD lub serwerem OCSP przez obciążone bądź wysokoopóźnieniowe łącze VPN bez współlokowanej repliki DC/OCSP w chmurze — wtedy każda sesja EAP-TLS/TEAP czeka na wielokrotne zapytania przez WAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja rozruchu ZTP w ISE 3.4 oraz wydajności dysku IOPS',
        objectives: [
          'Zweryfikować wymagania wstępne DNS `A`/`PTR` oraz NTP przed instalacją węzła ISE.',
          'Sprawdzić wyniki benchmarku dysku i interfejsu przed rejestracją w klastrze.'
        ],
        steps: [
          'Przygotuj plik konfiguracyjny ZTP (`ise-lab01.ise.lab.internal`, DNS, NTP) w obrazie ISO lub `user-data`.',
          'Potwierdź przez `nslookup`, że rozwiązują się zarówno nazwa hosta, jak i rekord odwrotny `PTR`.',
          'Uruchom `tech-support disk-benchmark` i potwierdź opóźnienie zapisu `< 5 ms` przed dołączeniem węzła do Primary PAN.'
        ]
      }
    }
  );
})();

