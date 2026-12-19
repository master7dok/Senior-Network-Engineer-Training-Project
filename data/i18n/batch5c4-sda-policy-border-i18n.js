// Batch 5C.4 Cisco SD-Access Enterprise Fabric Masterclass — Policy Plane & Border/Fusion Localization (20 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, JSON keys, protocol names, RFCs, IP addresses, ports & acronyms in English.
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
    'sda-enterprise-fabric-masterclass',
    {
      name: 'Cisco SD-Access Enterprise Fabric — Майстер-клас',
      summary:
        'Інженерія Cisco SD-Access рівня Principal: площина політик Catalyst Center і ISE TrustSec, макро- та мікросегментація VN/SGT, маршрутизація Border/Fusion, спільні сервіси, Multi-Site транзит, інтеграція з DC/SD-WAN і пошук несправностей у продакшні.'
    },
    {
      name: 'Cisco SD-Access Enterprise Fabric — Masterclass',
      summary:
        'Inżynieria Cisco SD-Access poziomu Principal: płaszczyzna polityk Catalyst Center i ISE TrustSec, makro- i mikrosegmentacja VN/SGT, routing Border/Fusion, usługi wspólne, tranzyt Multi-Site, integracja z DC/SD-WAN oraz troubleshooting produkcyjny.'
    }
  );

  regSub(
    'cisco',
    'sda-policy-vn-sgt-ise',
    {
      name: 'Площина політик: VN, SGT, ISE pxGrid та застосування TrustSec',
      summary:
        'Синхронізація Catalyst Center–ISE через pxGrid/ERS, шаблони автентифікації у фабриці, VXLAN-GPO проти меж SXP, вихідне застосування SGACL, fallback для невідомого SGT, патерни VN+SGT, пріоритет IP-SGT, поетапне впровадження матриці, масштаб TCAM на Catalyst 9000, узгодженість політик із NGFW і траблшутинг.'
    },
    {
      name: 'Płaszczyzna polityk: VN, SGT, ISE pxGrid i egzekwowanie TrustSec',
      summary:
        'Synchronizacja Catalyst Center–ISE przez pxGrid/ERS, szablony uwierzytelniania w fabryce, VXLAN-GPO vs granice SXP, wyjściowe egzekwowanie SGACL, obsługa nieznanego SGT, wzorce VN+SGT, pierwszeństwo IP-SGT, etapowe wdrażanie macierzy, skala TCAM na Catalyst 9000, spójność z NGFW i troubleshooting.'
    }
  );

  regSub(
    'cisco',
    'sda-border-fusion-shared',
    {
      name: 'Вузли Border, маршрутизація Fusion, спільні сервіси та транзит',
      summary:
        'Семантика Internal/External/Anywhere Border, автоматизований проти ручного L3 hand-off, Fusion Router проти Firewall, VRF leaking спільних сервісів, асиметрія dual-border ECMP, сумаризація та route-maps, IP проти SD-Access транзиту, інтеграція з ACI/EVPN і SD-WAN та траблшутинг Border.'
    },
    {
      name: 'Węzły Border, routing Fusion, usługi wspólne i tranzyt',
      summary:
        'Semantyka Internal/External/Anywhere Border, zautomatyzowany vs ręczny L3 hand-off, Fusion Router vs Firewall, VRF leaking usług wspólnych, asymetria dual-border ECMP, sumaryzacja i route-mapy, tranzyt IP vs SD-Access, integracja z ACI/EVPN oraz SD-WAN i troubleshooting Border.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 1: sda-policy-vn-sgt-ise (Topics 1–10)
  // =========================================================================

  // 1. sda5c4-policy-ise-pxgrid-sync
  regTopic(
    'cisco',
    'sda5c4-policy-ise-pxgrid-sync',
    {
      title: 'Життєвий цикл синхронізації Catalyst Center + Cisco ISE pxGrid і TrustSec',
      designBrief:
        'Спроєктуйте відмовостійку синхронізацію площини керування між Cisco Catalyst Center і Cisco ISE через ERS REST API, WebSockets pxGrid 2.0, RADIUS/CoA та провіжинінг Group-Based Policy (GBP), щоб Virtual Networks, Scalable Groups і SGACL залишалися строго узгодженими.',
      overview:
        'У Cisco SD-Access **Cisco ISE виступає автором політик і рушієм Identity/TrustSec під час виконання**, тоді як **Cisco Catalyst Center є оркестратором фабрики**. Вони взаємодіють через **два окремі канали керування**: (1) **ERS (External RESTful Services, TCP 9060)** для CRUD-операцій над Security Groups (SGT), SGACL, комірками матриці політик і мережевими пристроями та (2) **pxGrid 2.0 (TCP 8910, STOMP over WebSockets + REST)** для подій сесій у реальному часі, сповіщень про зміни SGT/SGACL і потокової телеметрії в Assurance. Збій будь-якого каналу спричиняє прихований дрейф політик — комутатори фабрики можуть застосовувати застарілі правила, навіть якщо інтерфейс Catalyst Center виглядає справним.',
      keyConcepts: [
        {
          term: 'Двоканальна відповідальність (ERS проти pxGrid 2.0)',
          detail: 'ERS (TCP 9060) виконує синхронні API-виклики push/pull між Catalyst Center і Cisco ISE Primary Administration Node (PAN). pxGrid 2.0 (TCP 8910) доставляє асинхронні pub/sub сповіщення (`com.cisco.ise.config.trustsec`, `com.cisco.ise.session`) від вузлів ISE pxGrid/MnT до Catalyst Center. Довіра сертифікатів (SAN/EKU відповідно до FQDN) обовʼязкова для обох каналів.'
        },
        {
          term: 'Авторитетне джерело та правила власності',
          detail: 'У Cisco SD-Access **ISE володіє визначеннями SGT, SGACL і матрицею TrustSec**. Catalyst Center надсилає зміни Group-Based Access Control (GBAC) через ERS у ISE, чекає коміту ISE, а потім отримує оновлений generation ID через pxGrid/ERS перед розгортанням змін на рівні фабрики. Прямі позапланові правки в ISE без зворотної синхронізації створюють конфлікти узгодження.'
        },
        {
          term: 'Розподіл Group-Based Policy (GBP) проти завантаження через RADIUS',
          detail: 'Virtual Networks (VN) і привʼязки IP-Pool-to-VN надсилаються з Catalyst Center через NETCONF/CLI на вузли фабрики. Натомість **SGT, SGACL і Environment Data** завантажуються вузлами Fabric Edge/Border напряму з **ISE PSN через RADIUS (UDP 1812/1813 + CoA UDP 1700)** за допомогою автентифікованих PAC/shared-secret завантажень CTS — НЕ через Catalyst Center!'
        }
      ],
      architectureDetails: [
        'Підводний камінь життєвого циклу сертифікатів: pxGrid 2.0 використовує mutual TLS (mTLS) або сертифікат + облікові дані клієнта на TCP 8910. Сертифікати вузлів Catalyst Center і ISE pxGrid потребують обох прапорців Extended Key Usage (EKU) — `Client Authentication` і `Server Authentication`, а також точного збігу FQDN/SAN. Протерміновані ланцюжки CA непомітно ламають синхронізацію матриці в реальному часі.',
        'Топологія розгортання: завжди виділяйте щонайменше дві персони ISE pxGrid (Active + Standby) у розподілених середовищах (`>= 5,000` кінцевих точок) і перевіряйте, що міжмережеві екрани пропускають TCP 8910 (pxGrid 2.0), TCP 9060 (ERS), TCP 443 (OpenAPI), UDP 1812/1813 (RADIUS) і UDP 1700 (CoA) двонаправлено між VIP Catalyst Center, PAN та вузлами фабрики.',
        'Передумова та попередження про ризик: ніколи не натискайте "Force Resync" і не перевипускайте сертифікат Catalyst Center–ISE pxGrid у години пікової автентифікації; розрив сесії pxGrid тимчасово зупиняє збір Endpoint Analytics, контекст ідентичності Assurance та поширення дельт TrustSec.',
        'Детермінований відкат: експортуйте конфігурацію ISE TrustSec (JSON-резервна копія SGT/SGACL/Matrix) і зафіксуйте поточний generation ID `cts environment-data` та статус інтеграції ISE у Catalyst Center перед оновленням сертифікатів або міграцією персон PAN/pxGrid; відновіть попередній ланцюжок довіри сертифікатів, якщо стан `ACTIVE` не повернеться протягом 5 хвилин.'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Перевірка ISE TrustSec Environment Data та готовності CoA (Simulated)',
        'Перевірка інтеграції Catalyst Center ERS / pxGrid (Simulated cURL)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts environment-data` повертає `Current state = COMPLETE` і `Last status = Successful` із заповненою таблицею Security Group Name Table. Перевірки доступності успішні на TCP 9060 (ERS) і TCP 8910 (pxGrid 2.0), а Catalyst Center відображає стан інтеграції ISE `ACTIVE` без невирішених конфліктів матриці.',
      comparisonTable: {
        title: 'Канали площини керування Catalyst Center ↔ ISE ↔ Fabric Node',
        headers: ['Канал / Протокол', 'Порт', 'Кінцеві точки', 'Основна функція', 'Наслідок відмови'],
        rows: [
          ['ERS REST API', '`TCP 9060`', 'Catalyst Center ↔ ISE PAN', 'CRUD для SGT, SGACL, Matrix, NAD', 'Неможливо надсилати/зчитувати зміни GBAC; помилки синхронізації в UI'],
          ['pxGrid 2.0 (WebSocket/REST)', '`TCP 8910`', 'Catalyst Center ↔ ISE pxGrid', 'Pub/sub сесій, ANC, події змін TrustSec', 'Застаріла ідентичність в Assurance; втрата дельт синхронізації'],
          ['ISE OpenAPI', '`TCP 443`', 'Catalyst Center ↔ ISE PAN', 'Масові запити TrustSec і стану системи', 'Неповна інвентаризація / синхронізація онбордингу'],
          ['RADIUS + завантаження CTS', '`UDP 1812/1813`', 'Fabric Edge/Border ↔ ISE PSN', 'AuthN/Z кінцевих точок, env-data, pull SGACL', 'Комутатори не оновлюють SGACL / PAC'],
          ['RADIUS CoA', '`UDP 1700`', 'ISE PSN → Fabric Edge', 'Повідомлення про зміну матриці, переоцінка SGT/SGACL, bounce', 'Застаріла політика діє до періодичного таймера']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий SGT або контракт GBAC, створений у Catalyst Center, зависає у статусі "Pending Sync" і не потрапляє на вузли Fabric Edge',
          causes: [
            'Служба ISE ERS вимкнена на PAN або API-користувач не має прав ERS Admin.',
            'Сертифікат pxGrid 2.0 протермінований, не має EKU `Client Authentication` або містить невідповідний SAN.',
            'Міжмережевий екран непомітно блокує `TCP 8910` або `TCP 9060` між VIP Catalyst Center і вузлом ISE.'
          ],
          resolution: [
            'Перевірте стан служб ERS/pxGrid на ISE PAN, а також EKU і термін дії сертифікатів у ISE Administration > System > Certificates.',
            'Виконайте перевірку TCP-сокетів на 9060/8910 зі shell Catalyst Center і підтвердіть точну синхронізацію NTP (розходження `< 2s`).',
            'Запустіть ручну повторну синхронізацію TrustSec у Catalyst Center System > Settings > Authentication and Policy Servers та перевірте зростання лічильника генерації CoA.'
          ]
        },
        {
          symptom: 'І Catalyst Center, і ISE показують оновлений SGACL, але комутатор Fabric Edge продовжує застосовувати старе правило',
          causes: [
            'RADIUS CoA від ISE PSN (`UDP 1700`) заблоковано або обмежено за швидкістю до loopback комутатора.',
            'Оновлення CTS environment-data на комутаторі не вдалося через протермінований RADIUS shared secret / PAC.',
            'Завантаження політики придушене, оскільки на комутаторі відсутнє `cts role-based enforcement` для цієї пари SGT.'
          ],
          resolution: [
            'Перевірте `show cts refresh stats` і `show aaa servers` на комутаторі Fabric Edge.',
            'Виконайте `cts refresh policy` або `cts refresh environment-data` (низькоризикове завантаження pull) і підтвердіть `Last status = Successful`.',
            'Переконайтеся, що міжмережевий екран дозволяє `UDP 1700` від кожного ISE PSN до underlay loopback (`Loopback0`) вузлів Fabric Edge.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому SD-Access потребує одночасно ERS (TCP 9060) і pxGrid 2.0 (TCP 8910) між Catalyst Center та Cisco ISE?',
          a: 'B1-B2: ERS використовується для внесення змін конфігурації, а pxGrid транслює живі сповіщення та дані сесій. Детальніше рівня Senior: ERS — це синхронний REST CRUD до ISE PAN для створення/оновлення SGT, SGACL, комірок матриці та мережевих пристроїв. pxGrid 2.0 застосовує STOMP over WebSockets і REST до вузлів pxGrid для асинхронних сповіщень про зміни (`config.trustsec`), оновлень каталогу сесій і телеметрії Endpoint Analytics. Втрата ERS зупиняє провіжинінг; втрата pxGrid призводить до застарілого стану й «сліпого» Assurance.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи надсилає Catalyst Center ACE-правила SGACL напряму на кожен комутатор Fabric Edge через NETCONF?',
          a: 'B1-B2: Ні — комутатори завантажують SGACL напряму з Cisco ISE через RADIUS. Детальніше рівня Senior: Catalyst Center оркеструє Virtual Networks, LISP, VXLAN і шаблони автентифікації через NETCONF/CLI та записує обʼєкти політик TrustSec у ISE через ERS. Щойно ISE фіксує політику, він надсилає RADIUS CoA (`UDP 1700`) з новим generation ID політики; після цього кожен комутатор сам забирає потрібні environment data і релевантні SGACL через RADIUS (`UDP 1812`) зі свого PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться з наявними кінцевими точками фабрики, якщо канал pxGrid між Catalyst Center і ISE зникне на дві години?',
          a: 'B1-B2: Наявний трафік площини даних і RADIUS-автентифікації працюватимуть у штатному режимі. Детальніше рівня Senior: Оскільки автентифікація кінцевих точок і завантаження SGT/SGACL виконуються напряму між комутаторами та ISE PSN через RADIUS, пересилання трафіку не переривається. Проте Catalyst Center припиняє отримувати контекст сесій у реальному часі, сповіщення про зміни SGT і оновлення ANC, що створює «сліпі зони» в UI/Assurance та затримує поширення матриці GBAC із Catalyst Center.',
          difficulty: 'Senior'
        },
        {
          q: 'Які поля сертифіката найчастіше ламають інтеграцію pxGrid 2.0 після оновлення PKI?',
          a: 'B1-B2: Неправильний FQDN у SAN, протермінований ланцюжок CA або відсутні прапорці EKU. Детальніше рівня Senior: mTLS у pxGrid 2.0 вимагає одночасно обох EKU (`TLS Web Server Authentication` і `TLS Web Client Authentication`) на сертифікатах вузлів, точного збігу FQDN у SAN (зворотний DNS опційний, але рекомендований) і повного ланцюжка проміжних/кореневих CA у довірених сховищах Catalyst Center та ISE — а також розходження NTP не більше кількох секунд.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Простежте зміну матриці TrustSec наскрізно через ERS, pxGrid і CoA',
        objectives: [
          'Відобразити кожне повідомлення площини керування, що ініціюється додаванням однієї комірки SGACL',
          'Визначити, яка відмова ламає провіжинінг, а яка — поточне застосування політики'
        ],
        steps: [
          'Намалюйте послідовність повідомлень від Catalyst Center UI → ERS (`TCP 9060`) → ISE PAN → pxGrid (`TCP 8910`) → ISE PSN → RADIUS CoA (`UDP 1700`) → Fabric Edge `UDP 1812` завантаження SGACL.',
          'Зафіксуйте базовий вивід `show cts environment-data` і `show cts role-based permissions` (симульований аркуш).',
          'Змоделюйте блокування `UDP 1700` при дозволених `TCP 9060/8910` і спрогнозуйте, коли комутатор Fabric Edge зрештою зійдеться (таймер періодичного оновлення проти ручного `cts refresh policy`).'
        ]
      }
    },
    {
      title: 'Cykl życia synchronizacji Catalyst Center + Cisco ISE pxGrid i TrustSec',
      designBrief:
        'Zaprojektuj odporną na awarie synchronizację płaszczyzny sterowania między Cisco Catalyst Center a Cisco ISE przez ERS REST API, WebSockets pxGrid 2.0, RADIUS/CoA oraz aprowizację Group-Based Policy (GBP), tak aby Virtual Networks, Scalable Groups i SGACL pozostawały ściśle spójne.',
      overview:
        'W Cisco SD-Access **Cisco ISE jest autorem polityk i silnikiem Identity/TrustSec w czasie wykonywania**, podczas gdy **Cisco Catalyst Center pełni rolę orkiestratora fabryki**. Komunikują się one za pomocą **dwóch odrębnych kanałów sterowania**: (1) **ERS (External RESTful Services, TCP 9060)** do operacji CRUD na Security Groups (SGT), SGACL, komórkach macierzy polityk i urządzeniach sieciowych oraz (2) **pxGrid 2.0 (TCP 8910, STOMP over WebSockets + REST)** do zdarzeń sesji w czasie rzeczywistym, powiadomień o zmianach SGT/SGACL oraz strumieniowania telemetrii do Assurance. Zerwanie któregokolwiek kanału powoduje cichy dryf polityk — przełączniki fabryki mogą egzekwować nieaktualne reguły, mimo że interfejs Catalyst Center wygląda na zdrowy.',
      keyConcepts: [
        {
          term: 'Dwa kanały autorytatywne (ERS vs pxGrid 2.0)',
          detail: 'ERS (TCP 9060) wykonuje synchroniczne operacje API push/pull między Catalyst Center a Cisco ISE Primary Administration Node (PAN). pxGrid 2.0 (TCP 8910) dostarcza asynchroniczne powiadomienia pub/sub (`com.cisco.ise.config.trustsec`, `com.cisco.ise.session`) z węzłów ISE pxGrid/MnT do Catalyst Center. Zaufanie do certyfikatów (SAN/EKU zgodne z FQDN) jest obowiązkowe dla obu kanałów.'
        },
        {
          term: 'Źródło autorytatywne i zasady własności',
          detail: 'W Cisco SD-Access **ISE jest właścicielem definicji SGT, SGACL i macierzy TrustSec**. Catalyst Center wypycha zmiany Group-Based Access Control (GBAC) przez ERS do ISE, czeka na zatwierdzenie w ISE, a następnie odbiera zaktualizowany generation ID przez pxGrid/ERS przed wdrożeniem zmian w fabryce. Bezpośrednie zmiany poza pasmem w ISE bez ponownej synchronizacji powodują konflikty uzgadniania.'
        },
        {
          term: 'Dystrybucja Group-Based Policy (GBP) vs pobieranie przez RADIUS',
          detail: 'Virtual Networks (VN) i powiązania IP-Pool-to-VN są wypychane przez Catalyst Center za pośrednictwem NETCONF/CLI na węzły fabryki. Z kolei **SGT, SGACL i Environment Data** są pobierane przez węzły Fabric Edge/Border bezpośrednio z **ISE PSN przez RADIUS (UDP 1812/1813 + CoA UDP 1700)** z użyciem uwierzytelnianych pobrań CTS (PAC/shared-secret) — NIE przez Catalyst Center!'
        }
      ],
      architectureDetails: [
        'Pułapka cyklu życia certyfikatów: pxGrid 2.0 wykorzystuje mutual TLS (mTLS) lub certyfikat + poświadczenia klienta na TCP 8910. Certyfikaty węzłów Catalyst Center oraz ISE pxGrid wymagają obu flag Extended Key Usage (EKU): `Client Authentication` i `Server Authentication` oraz zgodnych wpisów FQDN/SAN. Wygasłe łańcuchy CA po cichu przerywają synchronizację macierzy w czasie rzeczywistym.',
        'Topologia wdrożenia: zawsze dedykuj co najmniej dwie persony ISE pxGrid (Active + Standby) we wdrożeniach rozproszonych (`>= 5,000` punktów końcowych) i upewnij się, że zapory przepuszczają dwukierunkowo TCP 8910 (pxGrid 2.0), TCP 9060 (ERS), TCP 443 (OpenAPI), UDP 1812/1813 (RADIUS) oraz UDP 1700 (CoA) między adresami VIP Catalyst Center, PAN i węzłami fabryki.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie uruchamiaj "Force Resync" ani nie odnawiaj certyfikatu Catalyst Center–ISE pxGrid w godzinach szczytu uwierzytelniania; zerwanie sesji pxGrid chwilowo wstrzymuje zbieranie Endpoint Analytics, kontekst tożsamości w Assurance oraz propagację delt TrustSec.',
        'Deterministyczne wycofanie: wyeksportuj konfigurację ISE TrustSec (kopia JSON dla SGT/SGACL/Matrix) oraz zapisz bieżący generation ID z `cts environment-data` i status integracji ISE w Catalyst Center przed wymianą certyfikatów lub migracją person PAN/pxGrid; przywróć poprzedni łańcuch zaufania certyfikatów, jeśli stan `ACTIVE` nie powróci w ciągu 5 minut.'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Weryfikacja ISE TrustSec Environment Data i gotowości CoA (Simulated)',
        'Sprawdzenie integracji Catalyst Center ERS / pxGrid (Simulated cURL)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts environment-data` zwraca `Current state = COMPLETE` i `Last status = Successful` z wypełnioną tabelą Security Group Name Table. Testy osiągalności kończą się sukcesem na TCP 9060 (ERS) oraz TCP 8910 (pxGrid 2.0), a Catalyst Center raportuje stan integracji ISE `ACTIVE` bez oczekujących konfliktów macierzy.',
      comparisonTable: {
        title: 'Kanały płaszczyzny sterowania Catalyst Center ↔ ISE ↔ Fabric Node',
        headers: ['Kanał / Protokół', 'Port', 'Punkty końcowe', 'Główna funkcja', 'Skutek awarii'],
        rows: [
          ['ERS REST API', '`TCP 9060`', 'Catalyst Center ↔ ISE PAN', 'CRUD dla SGT, SGACL, Matrix, NAD', 'Brak możliwości push/pull zmian GBAC; błędy synchronizacji w UI'],
          ['pxGrid 2.0 (WebSocket/REST)', '`TCP 8910`', 'Catalyst Center ↔ ISE pxGrid', 'Pub/sub sesji, ANC, zdarzenia zmian TrustSec', 'Nieaktualna tożsamość w Assurance; utracone delty synchronizacji'],
          ['ISE OpenAPI', '`TCP 443`', 'Catalyst Center ↔ ISE PAN', 'Zbiorcze zapytania TrustSec i stanu systemu', 'Niepełna inwentaryzacja / synchronizacja onboardingu'],
          ['RADIUS + pobieranie CTS', '`UDP 1812/1813`', 'Fabric Edge/Border ↔ ISE PSN', 'AuthN/Z endpointów, env-data, pull SGACL', 'Przełączniki nie odświeżają SGACL / PAC'],
          ['RADIUS CoA', '`UDP 1700`', 'ISE PSN → Fabric Edge', 'Powiadomienie o zmianie macierzy, re-ewaluacja SGT/SGACL, bounce', 'Stara polityka utrzymuje się do okresowego timera']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowy SGT lub kontrakt GBAC utworzony w Catalyst Center utknął w stanie "Pending Sync" i nigdy nie trafia na węzły Fabric Edge',
          causes: [
            'Usługa ISE ERS jest wyłączona na PAN lub konto API nie ma uprawnień ERS Admin.',
            'Certyfikat pxGrid 2.0 wygasł, nie posiada EKU `Client Authentication` albo ma niezgodny wpis SAN.',
            'Zapora po cichu odrzuca `TCP 8910` lub `TCP 9060` między VIP Catalyst Center a węzłem ISE.'
          ],
          resolution: [
            'Sprawdź stan usług ERS/pxGrid na ISE PAN oraz EKU i datę ważności certyfikatu w ISE Administration > System > Certificates.',
            'Wykonaj test gniazd TCP na portach 9060/8910 z powłoki Catalyst Center i potwierdź dokładną synchronizację NTP (odchyłka `< 2s`).',
            'Wywołaj ręczną resynchronizację TrustSec w Catalyst Center System > Settings > Authentication and Policy Servers i zweryfikuj przyrost licznika generacji CoA.'
          ]
        },
        {
          symptom: 'Zarówno Catalyst Center, jak i ISE wyświetlają zaktualizowaną listę SGACL, ale przełącznik Fabric Edge nadal egzekwuje starą regułę',
          causes: [
            'Komunikat CoA z ISE PSN (`UDP 1700`) jest blokowany lub ograniczany szybkościowo w drodze do loopback przełącznika.',
            'Odświeżanie CTS environment-data na przełączniku nie powiodło się z powodu wygasłego RADIUS shared secret / PAC.',
            'Pobieranie polityki zostało pominięte, ponieważ na przełączniku brakuje `cts role-based enforcement` dla danej pary SGT.'
          ],
          resolution: [
            'Sprawdź `show cts refresh stats` i `show aaa servers` na przełączniku Fabric Edge.',
            'Uruchom `cts refresh policy` lub `cts refresh environment-data` (bezpieczne pobranie pull) i potwierdź `Last status = Successful`.',
            'Upewnij się, że zapora przepuszcza `UDP 1700` ze wszystkich serwerów ISE PSN do adresów underlay (`Loopback0`) przełączników Fabric Edge.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego SD-Access wymaga jednocześnie ERS (TCP 9060) i pxGrid 2.0 (TCP 8910) między Catalyst Center a Cisco ISE?',
          a: 'B1-B2: ERS służy do wprowadzania zmian konfiguracyjnych, a pxGrid strumieniuje bieżące powiadomienia i dane sesji. Szczegół Senior: ERS to synchroniczny REST CRUD względem ISE PAN do tworzenia i aktualizacji SGT, SGACL, komórek macierzy oraz urządzeń sieciowych. pxGrid 2.0 używa STOMP over WebSockets i REST względem węzłów pxGrid do asynchronicznych powiadomień o zmianach (`config.trustsec`), aktualizacji katalogu sesji i telemetrii Endpoint Analytics. Utrata ERS blokuje aprowizację; utrata pxGrid powoduje nieaktualny stan i brak widoczności w Assurance.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy Catalyst Center wypycha wpisy ACE list SGACL bezpośrednio na każdy przełącznik Fabric Edge przez NETCONF?',
          a: 'B1-B2: Nie — przełączniki pobierają SGACL bezpośrednio z Cisco ISE przez RADIUS. Szczegół Senior: Catalyst Center orkiestruje Virtual Networks, LISP, VXLAN oraz szablony uwierzytelniania przez NETCONF/CLI i zapisuje obiekty polityki TrustSec w ISE przez ERS. Po zatwierdzeniu polityki ISE wysyła RADIUS CoA (`UDP 1700`) informując przełączniki o nowym generation ID; następnie każdy przełącznik pobiera niezbędne environment data i właściwe SGACL przez RADIUS (`UDP 1812`) ze swojego PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Co stanie się z istniejącymi punktami końcowymi w fabryce, jeśli połączenie pxGrid między Catalyst Center a ISE zostanie przerwane na dwie godziny?',
          a: 'B1-B2: Istniejący ruch w płaszczyźnie danych i uwierzytelnienia RADIUS nadal działają normalnie. Szczegół Senior: Ponieważ uwierzytelnianie endpointów oraz pobieranie SGT/SGACL odbywają się bezpośrednio między przełącznikami a serwerami ISE PSN przez RADIUS, przekazywanie pakietów nie zostaje przerwane. Catalyst Center przestaje jednak otrzymywać kontekst sesji w czasie rzeczywistym, powiadomienia o zmianach SGT i aktualizacje ANC, co tworzy martwe punkty w UI/Assurance i opóźnia propagację macierzy GBAC z Catalyst Center.',
          difficulty: 'Senior'
        },
        {
          q: 'Które pola certyfikatu najczęściej psują integrację pxGrid 2.0 po odnowieniu PKI?',
          a: 'B1-B2: Błędny FQDN w SAN, wygasły łańcuch CA lub brakujące flagi EKU. Szczegół Senior: Mechanizm mTLS w pxGrid 2.0 wymaga obu rozszerzeń EKU (`TLS Web Server Authentication` i `TLS Web Client Authentication`) na certyfikatach węzłów, dokładnego dopasowania FQDN w polu SAN (odwrotny DNS jest opcjonalny, lecz zalecany) oraz pełnego łańcucha pośrednich i głównych CA w zaufanych magazynach Catalyst Center i ISE — a także odchyłki NTP nieprzekraczającej kilku sekund.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Prześledź zmianę macierzy TrustSec od początku do końca przez ERS, pxGrid i CoA',
        objectives: [
          'Zmapować każdy komunikat płaszczyzny sterowania wywołany dodaniem jednej komórki SGACL',
          'Wskazać, która awaria psuje aprowizację, a która bieżące egzekwowanie polityki'
        ],
        steps: [
          'Narysuj sekwencję komunikatów od Catalyst Center UI → ERS (`TCP 9060`) → ISE PAN → pxGrid (`TCP 8910`) → ISE PSN → RADIUS CoA (`UDP 1700`) → Fabric Edge `UDP 1812` pobieranie SGACL.',
          'Zapisz wynik bazowy poleceń `show cts environment-data` oraz `show cts role-based permissions` (arkusz symulowany).',
          'Zasymuluj blokowanie `UDP 1700` przy przepuszczaniu `TCP 9060/8910` i przewidź, kiedy przełącznik Fabric Edge ostatecznie się zbiegnie (domyślny timer odświeżania vs ręczne `cts refresh policy`).'
        ]
      }
    }
  );

  // 2. sda5c4-policy-auth-templates
  regTopic(
    'cisco',
    'sda5c4-policy-auth-templates',
    {
      title: 'Архітектура політик: шаблони автентифікації (Open/Closed/Low Impact/Easy Connect) у фабриці',
      designBrief:
        'Оберіть і спроєктуйте правильний шаблон автентифікації хостів IBNS 2.0 — Open, Closed, Low Impact або Easy Connect — для кожного профілю портів SD-Access Edge, щоб уникнути блокування безекранних OT/медичних пристроїв і зберегти доступність DHCP/DNS до автентифікації.',
      overview:
        'Кожен порт доступу SD-Access Fabric Edge виконує **політику IBNS 2.0 `policy-map type control subscriber`**, розгорнуту Catalyst Center із чотирьох стандартних шаблонів: **Open Auth**, **Closed Auth**, **Low Impact** або **Easy Connect** (No Auth / пасивний). Помилковий вибір шаблону є головною причиною збоїв Day-1 під час міграції кампусу: розгортання **Closed Auth** до готовності саплікантів і профілювання відключає принтери, зчитувачі карток і PXE-інсталяції; постійне залишення **Open Auth** обходить контроль NAC і покладається лише на видимість/CoA.',
      keyConcepts: [
        {
          term: 'Open Authentication (пріоритет видимості)',
          detail: 'Вмикає `authentication open` на порту, одразу пропускаючи ВЕСЬ IP-трафік (з урахуванням стандартного/резервного SGT або ACL) і паралельно запускаючи 802.1X/MAB у фоновому режимі. Ідеально для brownfield-міграцій і циклів профілювання перед жорстким блокуванням; небезпечно як постійний режим, бо неавтентифіковані пристрої вільно взаємодіють до отримання CoA/dACL.'
        },
        {
          term: 'Closed Authentication (барʼєр Zero Trust)',
          detail: 'Відкидає весь не-EAPoL трафік, доки ISE не поверне `Access-Accept` із VLAN/VN, SGT або dACL. У разі збою/таймауту застосовує **Critical Auth** (fail-open VLAN/VN/SGT) або блокує трафік. Обовʼязково для високозахищених корпоративних/оборонних зон, **але** ламає застарілі пристрої PXE/WOL/зі статичним IP без MAB або EAP-саплікантів.'
        },
        {
          term: 'Low Impact та Easy Connect (прагматичний компроміс)',
          detail: '**Low Impact** застосовує обмежувальний pre-auth ACL на інтерфейсі (дозволяє лише DHCP, DNS, PXE, AD/SCCM і EAPoL) разом з `authentication open`, доки ISE не надасть повний доступ — оптимально для розгортання образів/філій. **Easy Connect** (шаблон `No Authentication` у Catalyst Center) повністю пропускає 802.1X/MAB і статично призначає IP Pool/VN + типовий SGT (для простих OT/сенсорів будівлі зі статичним профілюванням).'
        }
      ],
      architectureDetails: [
        'Режими хостів (Host Modes) у фабриці: SD-Access стандартизує **`multi-auth`** (підтримує 1 пристрій voice-домену + кілька пристроїв data-домену, кожен автентифікується окремо й отримує власний SGT) для портів доступу з IP-телефонами та послідовно підключеними ПК, або **`multi-domain`** (1 voice + 1 data). Уникайте `single-host` за IP-телефонами.',
        'Пастка pre-auth IPv4/IPv6 у Low Impact: забутий дозвіл `permit udp any eq bootps any eq bootpc` або IPv6 SLAAC/DHCPv6 (`UDP 546/547`, ICMPv6 NS/NA/RS/RA) у pre-auth ACL шаблону Low Impact призводить до зависання кінцевих точок ще до того, як ISE отримає MAB-запит.',
        'Передумова та попередження про ризик: перемикання активного поверху будівлі з `Open` на `Closed` у Catalyst Center замінює IBNS-політику на рівні портів; будь-який пристрій без відповідного правила авторизації ISE або дійсного сертифіката негайно втратить мережевий звʼязок.',
        'Детермінований відкат: тримайте локальний шаблон `Open Auth`, призначений для резервної групи портів, і зафіксуйте лічильники `show access-session brief` перед зміною шаблонів; виконайте відкат, перепризначивши `Open Authentication` у Catalyst Center Host Onboarding > Port Assignment і запустивши Deploy.'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Перевірка розгорнутого шаблону IBNS 2.0 Low Impact (Simulated)',
        'Fabric Edge (IOS XE 17.12) — Мінімальний Pre-Auth ACL для режиму Low Impact (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show access-session interface Gi1/0/12 details` підтверджує успішний `dot1x` зі статусом `Authz Success`, призначений VN-відображений VLAN `1022` та привʼязаний SGT `4` (`Employees`). Неавтентифіковані порти в режимі Low Impact можуть отримувати DHCP і звертатися до DNS/ISE redirect, водночас блокуючи латеральний SMB/SSH/RDP.',
      comparisonTable: {
        title: 'Матриця порівняння шаблонів автентифікації SD-Access',
        headers: ['Шаблон', 'Трафік до автентифікації', 'Порядок 802.1X / MAB', 'Поведінка Critical Auth', 'Найкращий етап розгортання'],
        rows: [
          ['**Open Auth**', 'Весь трафік дозволено', '802.1X, потім MAB (налаштовується)', 'Трафік залишається відкритим; логує unauth', 'Етап виявлення та профілювання у brownfield'],
          ['**Low Impact**', 'Лише pre-auth ACL (DHCP/DNS/PXE)', '802.1X, потім MAB', 'Переходить у Critical VLAN/SGT або ACL', 'Поетапна корпоративна міграція / образи ПК'],
          ['**Closed Auth**', 'Лише EAPoL (весь IP заблоковано)', '802.1X, потім MAB', 'Потребує явного Critical Auth SGT/VN', 'Зрілий кампус Zero Trust / захищені зони'],
          ['**Easy Connect** (`No Auth`)', 'Миттєвий повний доступ у призначений VN', 'Відсутній (статичний VN/SGT на порт)', 'Н/З (немає залежності від RADIUS)', 'Ізольовані OT/BMS/застарілі сенсори зі статичним SGT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кінцеві точки на портах Closed Auth не отримують DHCP-адреси під час завантаження PXE або розгортання образу ОС',
          causes: [
            'PXE NIC не має сапліканта 802.1X, а MAB зазнає невдачі, оскільки MAC ще не зареєстрований в ISE Endpoint Identity Group.',
            'На порту немає винятку pre-auth ACL режиму Low Impact для підмереж DHCP/TFTP/PXE.'
          ],
          resolution: [
            'Тимчасово переведіть стендові порти інсталяції у шаблон **Low Impact** із дозволами DHCP/TFTP/SCCM або виділіть окрему групу профілювання MAB у ISE.',
            'Перевірте через `show access-session interface Gi1/0/x details`, що спроба `mab` досягає ISE й повертає тимчасовий SGT/VN.'
          ]
        },
        {
          symptom: 'IP-телефон реєструється, але підключений за ним ПК відхиляється з помилкою `authz fail`',
          causes: [
            'На порту доступу помилково налаштовано `single-host` або `multi-host` замість `multi-auth`.',
            'Таблиця `device-tracking` комутатора досягла ліміту `IPDT_MAX` на цьому порту через віртуальні машини/док-станції.'
          ],
          resolution: [
            'Підтвердіть `access-session host-mode multi-auth` на інтерфейсі доступу.',
            'Перегляньте `show device-tracking database interface Gi1/0/x` і збільште ліміт привʼязок у політиці, якщо за портом легально підключено гіпервізори/док-станції.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому досвідчені архітектори SD-Access часто впроваджують Low Impact замість миттєвого переходу на Closed Auth у Day 1?',
          a: 'B1-B2: Low Impact обмежує ризики до автентифікації, водночас запобігаючи раптовим простоям непрофільованих пристроїв. Детальніше рівня Senior: Closed Auth блокує DHCP, виявлення ARP/IP і PXE до завершення EAP/MAB, що миттєво ламає незадокументовані принтери, зчитувачі карток і процеси Windows Autopilot/SCCM. Low Impact зберігає працездатність DHCP/DNS/SCCM через вузький pre-auth ACL, щоб профілювання й виявлення завершилися безпечно перед переходом на Closed Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка операційна різниця в SD-Access між режимами хостів `multi-domain` і `multi-auth`?',
          a: 'B1-B2: `multi-domain` дозволяє один голосовий пристрій і один пристрій даних; `multi-auth` дозволяє один голосовий пристрій і кілька пристроїв даних. Детальніше рівня Senior: У режимі `multi-auth` кожна підключена MAC-адреса (наприклад, ноутбук + USB-док + тестова VM) проходить окрему сесію 802.1X/MAB і може отримати власний SGT і VN-VLAN — це критично для лабораторій та hot-desk док-станцій на одному порту комутатора.',
          difficulty: 'Senior'
        },
        {
          q: 'Як SD-Access обробляє автентифікацію, якщо всі сервери ISE PSN стають недоступними через WAN?',
          a: 'B1-B2: Комутатор застосовує Critical Authentication (fail-open), щоб утримувати користувачів підключеними у заздалегідь визначеному VN/SGT. Детальніше рівня Senior: Шаблони IBNS 2.0 містять тригери `event agent-found` / `event authentication-failure` і `AAA_SERVER_DEAD`. При виявленні недоступності сервера вже автентифіковані сесії залишаються активними, а нові потрапляють у налаштований Critical Auth VLAN/VN (та опційно `service-template DEFAULT_CRITICAL_VOICE_TEMPLATE` для телефонів) до відновлення PSN, коли запускаються `cts refresh` і повторна автентифікація.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли шаблон Easy Connect (`No Authentication`) є прийнятним у корпоративній фабриці SD-Access?',
          a: 'B1-B2: Лише для простих пристроїв, які не здатні надійно виконувати 802.1X або MAB, і розміщених у жорстко ізольованому VN. Детальніше рівня Senior: Easy Connect повністю пропускає RADIUS і статично привʼязує порт до виділеного VN + SGT. Це допустимо виключно для фізично захищених шаф OT/HVAC/сенсорів із суворими вихідними SGACL та інспекцією NGFW — ніколи для відкритих настінних розеток у коридорах.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Поетапна міграція Open Auth → Low Impact → Closed Auth',
        objectives: [
          'Спроєктувати 3-фазне перемикання шаблонів портів без простою',
          'Перевірити дозволи DHCP/DNS/EAPoL у pre-auth ACL режиму Low Impact'
        ],
        steps: [
          'Напишіть pre-auth ACL для Low Impact, що дозволяє DHCPv4, DHCPv6, DNS і портал ISE posture (`192.0.2.15:8443`), водночас блокуючи латеральний трафік RFC 1918.',
          'Зіставте 3 класи пристроїв (корпоративний ноутбук, IP-телефон + ПК, некерований сенсор HVAC) із режимом host-mode і шаблоном IBNS.',
          'Визначте чіткі критерії виходу (`<1%` неавтентифікованих сесій протягом 14 днів, перевірений Critical Auth) перед переведенням комутаційної шафи в Closed Auth.'
        ]
      }
    },
    {
      title: 'Architektura polityk: szablony uwierzytelniania (Open/Closed/Low Impact/Easy Connect) w fabryce',
      designBrief:
        'Dobierz i zaprojektuj właściwy szablon uwierzytelniania hostów IBNS 2.0 — Open, Closed, Low Impact lub Easy Connect — dla każdego profilu portów SD-Access Edge, unikając odcięcia urządzeń headless OT/medycznych i zachowując osiągalność DHCP/DNS przed uwierzytelnieniem.',
      overview:
        'Każdy port dostępowy SD-Access Fabric Edge wykonuje **politykę IBNS 2.0 `policy-map type control subscriber`**, wdrażaną przez Catalyst Center na bazie czterech standardowych szablonów: **Open Auth**, **Closed Auth**, **Low Impact** lub **Easy Connect** (No Auth / pasywny). Wybór złego szablonu to główna przyczyna awarii Day-1 podczas migracji kampusu: uruchomienie **Closed Auth** przed gotowością suplikantów i profilowania odcina drukarki, czytniki kart i instalacje PXE; trwałe pozostawienie **Open Auth** omija bramkę NAC i polega wyłącznie na widoczności/CoA.',
      keyConcepts: [
        {
          term: 'Open Authentication (widoczność na pierwszym miejscu)',
          detail: 'Ustawia `authentication open` na porcie, natychmiast przepuszczając CAŁY ruch IP (z domyślnym/zapasowym SGT lub ACL) i jednocześnie uruchamiając 802.1X/MAB w tle. Idealne dla migracji brownfield i kampanii profilowania przed wymuszeniem; niebezpieczne jako stan docelowy, ponieważ nieuwierzytelnione urządzenia komunikują się do momentu dostarczenia CoA/dACL.'
        },
        {
          term: 'Closed Authentication (bramka Zero Trust)',
          detail: 'Odrzuca cały ruch inny niż EAPoL do czasu, aż ISE zwróci `Access-Accept` z VLAN/VN, SGT lub dACL. W razie błędu/timeoutu stosuje **Critical Auth** (fail-open VLAN/VN/SGT) lub blokuje ruch. Wymagane dla stref korporacyjnych/obronnych o wysokim bezpieczeństwie, **lecz** blokuje starsze urządzenia PXE/WOL/ze statycznym IP pozbawione MAB lub suplikanta EAP.'
        },
        {
          term: 'Low Impact i Easy Connect (pragmatyczny środek)',
          detail: '**Low Impact** nakłada restrykcyjny pre-auth ACL na interfejs (przepuszcza wyłącznie DHCP, DNS, PXE, AD/SCCM oraz EAPoL) wraz z `authentication open` do czasu przyznania pełnego dostępu przez ISE — idealne dla instalacji obrazów/oddziałów. **Easy Connect** (szablon `No Authentication` w Catalyst Center) całkowicie pomija 802.1X/MAB i statycznie przypisuje IP Pool/VN + domyślny SGT (dla prostych czujników OT/BMS ze statycznym profilowaniem).'
        }
      ],
      architectureDetails: [
        'Tryby hostów (Host Modes) w fabryce: SD-Access standaryzuje **`multi-auth`** (obsługuje 1 urządzenie domeny voice + wiele urządzeń domeny data, każde uwierzytelniane indywidualnie z własnym SGT) dla portów dostępowych z telefonami IP/łańcuchowo podłączonymi PC lub **`multi-domain`** (1 voice + 1 data). Unikaj `single-host` za telefonami IP.',
        'Pułapka pre-auth IPv4/IPv6 w Low Impact: pominięcie wpisu `permit udp any eq bootps any eq bootpc` lub IPv6 SLAAC/DHCPv6 (`UDP 546/547`, ICMPv6 NS/NA/RS/RA) w pre-auth ACL trybu Low Impact sprawia, że endpointy zawieszają się, zanim ISE w ogóle otrzyma wyzwalacz MAB.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie aktywnego piętra budynku z `Open` na `Closed` w Catalyst Center podmienia politykę IBNS na portach; każdy punkt końcowy bez dopasowanej reguły autoryzacji ISE lub ważnego certyfikatu natychmiast traci łączność sieciową.',
        'Deterministyczne wycofanie: utrzymuj przypisany lokalnie szablon `Open Auth` dla alternatywnej grupy portów i zapisz liczniki `show access-session brief` przed zmianą szablonów; wycofaj zmianę, przypisując ponownie `Open Authentication` w Catalyst Center Host Onboarding > Port Assignment i uruchamiając Deploy.'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Inspekcja wdrożonego szablonu IBNS 2.0 Low Impact (Simulated)',
        'Fabric Edge (IOS XE 17.12) — Minimalny Pre-Auth ACL dla trybu Low Impact (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show access-session interface Gi1/0/12 details` potwierdza powodzenie `dot1x` ze stanem `Authz Success`, przypisany VLAN `1022` odwzorowany na VN oraz powiązany SGT `4` (`Employees`). Nieuwierzytelnione porty w trybie Low Impact mogą pobierać DHCP i sięgać do DNS/przekierowania ISE, jednocześnie blokując ruch boczny SMB/SSH/RDP.',
      comparisonTable: {
        title: 'Macierz porównania szablonów uwierzytelniania SD-Access',
        headers: ['Szablon', 'Ruch przed uwierzytelnieniem', 'Kolejność 802.1X / MAB', 'Zachowanie Critical Auth', 'Najlepszy etap wdrożenia'],
        rows: [
          ['**Open Auth**', 'Cały ruch dozwolony', '802.1X, potem MAB (konfigurowalne)', 'Ruch pozostaje otwarty; loguje unauth', 'Faza odkrywania i profilowania brownfield'],
          ['**Low Impact**', 'Tylko pre-auth ACL (DHCP/DNS/PXE)', '802.1X, potem MAB', 'Przechodzi na Critical VLAN/SGT lub ACL', 'Etapowa migracja korporacyjna / instalacja obrazów PC'],
          ['**Closed Auth**', 'Tylko EAPoL (cały ruch IP zablokowany)', '802.1X, potem MAB', 'Wymaga jawnego Critical Auth SGT/VN', 'Dojrzały kampus Zero Trust / strefy chronione'],
          ['**Easy Connect** (`No Auth`)', 'Natychmiastowy pełny dostęp do przypisanego VN', 'Brak (statyczny VN/SGT portu)', 'N/D (brak zależności od RADIUS)', 'Odizolowane OT/BMS/legacy czujniki ze statycznym SGT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Punkty końcowe na portach Closed Auth nie pobierają adresów DHCP podczas rozruchu PXE lub instalacji systemu operacyjnego',
          causes: [
            'Karta sieciowa PXE nie ma suplikanta 802.1X, a MAB kończy się niepowodzeniem, ponieważ adres MAC nie znajduje się jeszcze w ISE Endpoint Identity Group.',
            'Port nie posiada wyjątku pre-auth ACL w trybie Low Impact dla podsieci serwerów DHCP/TFTP/PXE.'
          ],
          resolution: [
            'Tymczasowo przenieś porty stanowisk imagingowych do szablonu **Low Impact** z wyjątkami DHCP/TFTP/SCCM lub wydziel grupę profilowania MAB w ISE.',
            'Zweryfikuj za pomocą `show access-session interface Gi1/0/x details`, czy próba `mab` dociera do ISE i zwraca tymczasowy SGT/VN.'
          ]
        },
        {
          symptom: 'Telefon IP rejestruje się poprawnie, ale komputer podłączony za nim jest odrzucany z błędem `authz fail`',
          causes: [
            'Port dostępowy błędnie skonfigurowano jako `single-host` lub `multi-host` zamiast `multi-auth`.',
            'Tabela `device-tracking` przełącznika osiągnęła limit `IPDT_MAX` na tym porcie z powodu maszyn wirtualnych lub stacji dokujących.'
          ],
          resolution: [
            'Potwierdź ustawienie `access-session host-mode multi-auth` na interfejsie dostępowym.',
            'Sprawdź `show device-tracking database interface Gi1/0/x` i zwiększ limit powiązań w polityce, jeśli za portem legalnie działają hiperwizory/stacje dokujące.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego doświadczeni architekci SD-Access często wdrażają Low Impact zamiast od razu uruchamiać Closed Auth w Day 1?',
          a: 'B1-B2: Low Impact ogranicza ekspozycję przed uwierzytelnieniem, jednocześnie zapobiegając nagłym awariom nieprofilowanych urządzeń. Szczegół Senior: Closed Auth blokuje DHCP, rozpoznawanie ARP/IP i PXE do zakończenia EAP/MAB, co natychmiast przerywa działanie nieudokumentowanych drukarek, czytników kart i instalacji Windows Autopilot/SCCM. Low Impact utrzymuje DHCP/DNS/SCCM dzięki wąskiej liście pre-auth ACL, aby profilowanie i odkrywanie przebiegły bezpiecznie przed przejściem na Closed Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest operacyjna różnica w SD-Access między trybami hosta `multi-domain` a `multi-auth`?',
          a: 'B1-B2: `multi-domain` zezwala na jedno urządzenie głosowe i jedno urządzenie danych; `multi-auth` dopuszcza jedno urządzenie głosowe i wiele urządzeń danych. Szczegół Senior: W trybie `multi-auth` każdy adres MAC poniżej portu (np. laptop + stacja dokująca USB + testowa VM) przechodzi niezależną sesję 802.1X/MAB i może otrzymać odrębny SGT oraz VN-VLAN — co jest kluczowe dla laboratoriów i stacji dokujących hot-desk współdzielących jeden port przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak SD-Access obsługuje uwierzytelnianie, gdy wszystkie serwery ISE PSN staną się nieosiągalne przez WAN?',
          a: 'B1-B2: Przełącznik uruchamia Critical Authentication (fail-open), aby utrzymać użytkowników w predefiniowanym VN/SGT. Szczegół Senior: Szablony IBNS 2.0 zawierają wyzwalacze `event agent-found` / `event authentication-failure` oraz `AAA_SERVER_DEAD`. Po wykryciu niedostępności serwera aktywne sesje pozostają podtrzymane, a nowe trafiają do skonfigurowanego Critical Auth VLAN/VN (oraz opcjonalnie `service-template DEFAULT_CRITICAL_VOICE_TEMPLATE` dla telefonów) do czasu powrotu PSN, gdy uruchamiane są `cts refresh` i ponowne uwierzytelnienie.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy szablon Easy Connect (`No Authentication`) jest akceptowalny w korporacyjnej fabryce SD-Access?',
          a: 'B1-B2: Wyłącznie dla prostych urządzeń nieobsługujących niezawodnie 802.1X ani MAB, umieszczonych w ściśle odizolowanym VN. Szczegół Senior: Easy Connect całkowicie pomija RADIUS i statycznie wiąże port z dedykowanym VN + SGT. Jest to dopuszczalne tylko dla fizycznie zabezpieczonych szaf OT/HVAC/czujników z restrykcyjnymi wyjściowymi SGACL i inspekcją NGFW — nigdy na ogólnodostępnych gniazdach korytarzowych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Etapowa migracja Open Auth → Low Impact → Closed Auth',
        objectives: [
          'Zaprojektować 3-fazowe przełączenie szablonów portów bez przestoju',
          'Zweryfikować wyjątki DHCP/DNS/EAPoL w liście pre-auth ACL trybu Low Impact'
        ],
        steps: [
          'Napisz pre-auth ACL dla Low Impact dopuszczający DHCPv4, DHCPv6, DNS i portal ISE posture (`192.0.2.15:8443`), jednocześnie blokując ruch boczny RFC 1918.',
          'Przypisz 3 klasy urządzeń (laptop korporacyjny, telefon IP + PC, niezarządzany czujnik HVAC) do trybu host-mode i szablonu IBNS.',
          'Określ dokładne kryteria wyjścia (`<1%` nieuwierzytelnionych sesji przez 14 dni, przetestowany Critical Auth) przed przełączeniem szafy na Closed Auth.'
        ]
      }
    }
  );

  // 3. sda5c4-policy-vxlan-gpo-vs-sxp
  regTopic(
    'cisco',
    'sda5c4-policy-vxlan-gpo-vs-sxp',
    {
      title: 'Поширення Inline SGT через VXLAN-GPO проти меж пірингу SXP v4/v5',
      designBrief:
        'Зберігайте ідентичність Scalable Group Tag (SGT) наскрізно, передаючи теги inline всередині заголовка SD-Access VXLAN-GPO по фабриці, та вибірково розміщуйте межі пірингу SXP v4/v5 лише там, де non-CTS вузли, міжмережеві екрани або застарілі WAN-канали зрізають тег CMD/GPO.',
      overview:
        'Усередині фабрики SD-Access **SGT НІКОЛИ не залежать від SXP** між вузлами Fabric Edge та Fabric Border. Натомість вхідний комутатор вставляє 16-бітний SGT безпосередньо в заголовок **VXLAN Group Policy Option (VXLAN-GPO)** (`G-bit = 1`, поле `Group Policy ID`), залишаючи underlay повністю необізнаним про TrustSec. **SXP (SGT Exchange Protocol, TCP 64999)** зʼявляється лише на **межах фабрики** — наприклад, для експорту привʼязок IP-to-SGT із SD-Access Border або ISE PSN до Firepower/PAN-OS NGFW, non-CTS маршрутизатора Fusion або застарілого кампусного комутатора, який не розуміє тегів CMD або VXLAN-GPO.',
      keyConcepts: [
        {
          term: 'VXLAN-GPO (Inline-тегування всередині фабрики)',
          detail: 'Заголовок VXLAN за RFC 7348 резервує 32 біти у полях прапорців/резерву. Cisco SD-Access встановлює **G-bit** (`0x08` у байті прапорців 0) і записує 16-бітний **SGT** у Group Policy ID (байти 2–3), а також 24-бітний **VNID (LISP Instance ID)** у байти 4–6. Нуль додаткових байтів понад стандартний оверхед VXLAN у 50 байтів та пересилання на швидкості ASIC.'
        },
        {
          term: 'IEEE 802.1AE CMD (Inline-тегування від хопа до хопа)',
          detail: 'Поза тунелем VXLAN (наприклад, Border → Fusion Catalyst 9500 через маршрутизований L3 hand-off) Cisco Metadata (**CMD**, EtherType `0x8909`, 8-байтний shim) переносить SGT inline всередині кадру Ethernet. Потребує CTS-сумісного заліза на **кожному хопі** — один простий транзитний L2/L3 комутатор або MPLS PE зрізає CMD.'
        },
        {
          term: 'SXP v4 проти v5 (позасмугова рефлексія площини керування)',
          detail: 'SXP (`TCP 64999`) працює в режимі сесії Speaker/Listener/Both, передаючи привʼязки IP-to-SGT через non-CTS пристрої. **SXP v4** додає виявлення петель, hold-таймери та keepalive (рекомендований базовий рівень). **SXP v5** додає **фільтрацію SGT** та **обмеження за доменами/підмережами**, щоб Border або ISE PSN не засипали малий міжмережевий екран філії 50 000 зайвих привʼязок.'
        }
      ],
      architectureDetails: [
        'Правило межі подвійної інкапсуляції: при виході з Fabric Border до **non-CTS** маршрутизатора Fusion VXLAN-GPO декапсулюється, і SGT **втрачається на каналі**. Необхідно завершити політику на Border (вихідний SGACL), перейти на CMD (`cts manual` на підінтерфейсі hand-off) АБО експортувати привʼязки IP-SGT через **SXP v4/v5** (або pxGrid) на нижчий міжмережевий екран/маршрутизатор.',
        'Перевірка реального MTU: стандартний SD-Access VXLAN-GPO додає **50 байтів** (14B зовнішній Eth + 20B зовнішній IPv4 + 8B UDP 4789 + 8B VXLAN-GPO), збільшуючи внутрішній кадр 1500B до **1550B** (або **1570B** із зовнішнім IPv6, плюс ще до 8B, якщо в underlay працює CMD/MACsec). Завжди проєктуйте MTU в underlay **≥ 9100B** (jumbo на Catalyst 9000).',
        'Передумова та попередження про ризик: увімкнення пірингу SXP від **кожного** комутатора доступу напряму до ISE вичерпує TCP-зʼєднання та памʼять CPU; термінуйте загальнофабричний SXP виключно на виділених **персонах ISE SXP** або вузлах **Border/Control-Plane** — ніколи не будуйте full-mesh SXP по шафах доступу.',
        'Детермінований відкат: видаляйте помилкові піри SXP командою `no cts sxp connection peer <IP>` і перевіряйте через `show cts sxp connections` відсутність застарілих пірів `On`; inline VXLAN-GPO продовжує працювати незалежно всередині фабрики.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Підінтерфейс Inline CMD Hand-Off (Simulated)',
        'Конфігурація ISE / Border SXP v4/v5 Speaker-Listener (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Усередині фабрики кадри VXLAN-GPO несуть `G-bit=1` і 16-бітний SGT нативно без жодної сесії SXP. На Border `show cts sxp connections brief` підтверджує стан `On` із `Version 4/5` до non-CTS пірів NGFW/WAN (`192.0.2.50/60`), а `show cts interface` підтверджує поширення CMD там, де воно підтримується.',
      comparisonTable: {
        title: 'Порівняння механізмів поширення SGT',
        headers: ['Механізм', 'Площина', 'Інкапсуляція / Порт', 'Масштаб і затримка', 'Де застосовувати'],
        rows: [
          ['**VXLAN-GPO**', 'Площина даних (inline)', 'UDP `4789`, G-bit + 16-біт GP-ID', 'Швидкість ASIC; нуль службового трафіку', 'Усередині фабрики SD-Access (Edge ↔ Border ↔ Wireless)'],
          ['**CMD** (`0x8909`)', 'Площина даних (inline)', '8-байтний L2 shim (або MACsec)', 'Швидкість ASIC; втрачається на non-CTS хопах', 'Border ↔ Fusion C9500, прямі лінки TrustSec'],
          ['**SXP v4**', 'Площина керування (TCP)', '`TCP 64999` (таблиця IP↔SGT)', 'Обмежено CPU/RAM; ~50k–200k привʼязок', 'Перетин non-CTS WAN, маршрутизаторів або старих комутаторів'],
          ['**SXP v5**', 'Площина керування (TCP)', '`TCP 64999` + фільтри підмереж/SGT', 'Менше памʼяті завдяки обмеженим доменам', 'Міжрегіональні Border, фаєрволи, вибірковий обмін'],
          ['**pxGrid 2.0**', 'Площина керування (API)', '`TCP 8910` (WebSocket/REST)', 'Pub/sub push; високий масштаб потоків ідентичності', 'ISE ↔ Firepower FMC / PAN-OS / Catalyst Center']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зʼєднання SXP зависає у стані `Pending On` або `Off` між SD-Access Border і нижчим міжмережевим екраном',
          causes: [
            'Міжмережевий екран/ACL блокує `TCP 64999` або невідповідність source-IP налаштованому peer IP.',
            'Розбіжність пароля SXP або вимкнено узгодження несумісної версії SXP.',
            'Невідповідність VRF: сесію SXP налаштовано у Global Routing Table замість відповідного транспортного VRF.'
          ],
          resolution: [
            'Перевірте доступність `TCP 64999` від точного `source-ip` до IP піра.',
            'Узгодьте `password` і підтвердіть підтримку версії (`version 4` / `5`) на обох сторонах.',
            'Перегляньте `show cts sxp connections` і перевірте контекст VRF, якщо піринг працює не в глобальному VRF.'
          ]
        },
        {
          symptom: 'Пакети прибувають на Fusion Catalyst 9500 із SGT `0 (Unknown)`, попри справний VXLAN-GPO усередині фабрики',
          causes: [
            'На інтерфейсі hand-off вузла Border налаштовано `no propagate sgt` або відсутнє `cts manual`.',
            'Проміжний транзитний L2-комутатор або оптичний конвертер без підтримки CTS зрізав заголовок CMD `0x8909`.'
          ],
          resolution: [
            'Переконайтеся, що `show cts interface` на виході Border і вході Fusion показує `CTS enabled` і `propagate sgt`.',
            'Перевірте фізичний/L2-шлях на наявність non-CTS пристроїв; якщо їх не можна прибрати, замініть inline CMD на SXP v4/v5 або pxGrid до вузла застосування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи використовує фабрика SD-Access протокол SXP між комутаторами Fabric Edge і Fabric Border для обміну SGT?',
          a: 'B1-B2: Ні — усередині фабрики SD-Access SGT передаються inline всередині заголовка VXLAN-GPO. Детальніше рівня Senior: Встановлення G-bit (`0x08`) у VXLAN записує 16-бітний SGT у поле Group Policy ID поруч із 24-бітним VNID/Instance ID. Маршрутизатори underlay просто пересилають пакети UDP 4789 і не потребують жодної конфігурації TrustSec або SXP. SXP потрібен лише на межах, де non-CTS пристрої зрізають inline-теги.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку проблему вирішує SXP v5 порівняно з SXP v4?',
          a: 'B1-B2: SXP v5 додає фільтрацію та обмеження за доменами, щоб піри не отримували зайві привʼязки IP-to-SGT. Детальніше рівня Senior: У великих кампусах із 100k+ кінцевими точками SXP v4 надсилає всю базу даних, якщо її не відфільтровано вручну через ACL/VRF на стороні speaker. SXP v5 запроваджує нативні оголошення доменів/фільтрів SGT, утримуючи таблиці привʼязок у межах лімітів TCAM/RAM невеликих платформ.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому inline-поширення CMD непомітно ламається на багатьох стандартних каналах MPLS або Carrier Ethernet?',
          a: 'B1-B2: Non-CTS комутатори та маршрутизатори не розуміють EtherType `0x8909` і відкидають або зрізають заголовок. Детальніше рівня Senior: CMD вставляє 8-байтний shim одразу після вихідної MAC-адреси (або всередині заголовка MACsec). Будь-який проміжний ASIC без підтримки парсингу CTS трактує його як пошкоджений/невідомий EtherType або відкидає кадри, що перевищують MTU. Через сторонні WAN інкапсулюйте у VXLAN-GPO/SD-WAN/IPsec або використовуйте SXP/pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'Між Catalyst 9500 Border і міжмережевим екраном Palo Alto/Firepower краще розгортати SXP чи pxGrid?',
          a: 'B1-B2: Віддавайте перевагу pxGrid 2.0, коли він доступний, для масштабованого контексту в реальному часі, а SXP використовуйте лише для статичних або специфічних VRF-привʼязок. Детальніше рівня Senior: pxGrid транслює багаті метадані сесій (імʼя користувача, група AD, posture, SGT, IP) напряму з ISE через REST/WebSockets без навантаження на CPU комутатора Border. SXP залишається корисним для статичних привʼязок підмережа-до-SGT або пристроїв, що вміють працювати лише зі speaker на `TCP 64999`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спроєктуйте поширення SGT у гібридній топології Fabric + Legacy WAN + NGFW',
        objectives: [
          'Обрати inline VXLAN-GPO, inline CMD, SXP v4/v5 або pxGrid для кожного сегмента каналу',
          'Точно розрахувати бюджет MTU через межі інкапсуляції'
        ],
        steps: [
          'Дано: Edge C9300 → Underlay Spine C9500 → Border C9500 → Fusion C9500 → NGFW → Legacy Branch Router. Призначте оптимальний механізм транспортування SGT для кожного з 5 хопів.',
          'Обчисліть точний байтовий оверхед кадру на хопі underlay VXLAN-GPO (зовнішній IPv4 проти IPv6, із MACsec та без нього).',
          'Задокументуйте політику фільтрації SXP v5 listener, щоб NGFW зберігав лише ті SGT, які стосуються корпоративних/підрядницьких VRF.'
        ]
      }
    },
    {
      title: 'Propagacja Inline SGT przez VXLAN-GPO vs granice peerowania SXP v4/v5',
      designBrief:
        'Zachowuj tożsamość Scalable Group Tag (SGT) od końca do końca, przenosząc tagi inline wewnątrz nagłówka SD-Access VXLAN-GPO w fabryce oraz wybiórczo umieszczając granice peerowania SXP v4/v5 tylko tam, gdzie węzły non-CTS, zapory lub starsze łącza WAN usuwają tag CMD/GPO.',
      overview:
        'Wewnątrz fabryki SD-Access **tagi SGT NIGDY nie zależą od SXP** między węzłami Fabric Edge a Fabric Border. Zamiast tego przełącznik wejściowy umieszcza 16-bitowy SGT bezpośrednio w nagłówku **VXLAN Group Policy Option (VXLAN-GPO)** (`G-bit = 1`, pole `Group Policy ID`), pozostawiając warstwę underlay całkowicie nieświadomą TrustSec. **SXP (SGT Exchange Protocol, TCP 64999)** pojawia się dopiero na **granicach fabryki** — np. do eksportu powiązań IP-to-SGT z SD-Access Border lub ISE PSN do zapory Firepower/PAN-OS NGFW, routera Fusion non-CTS albo starszego przełącznika kampusowego nieobsługującego tagów CMD ani VXLAN-GPO.',
      keyConcepts: [
        {
          term: 'VXLAN-GPO (tagowanie inline w fabryce)',
          detail: 'Nagłówek VXLAN według RFC 7348 rezerwuje 32 bity w polach flag/rezerwy. Cisco SD-Access ustawia **G-bit** (`0x08` w bajcie flag 0) i wpisuje 16-bitowy **SGT** w pole Group Policy ID (bajty 2–3) oraz 24-bitowy **VNID (LISP Instance ID)** w bajty 4–6. Zero dodatkowych bajtów ponad standardowy narzut 50 bajtów VXLAN oraz przekazywanie z prędkością ASIC.'
        },
        {
          term: 'IEEE 802.1AE CMD (tagowanie inline skok po skoku)',
          detail: 'Poza tunelem VXLAN (np. Border → Fusion Catalyst 9500 przez routowany L3 hand-off) Cisco Metadata (**CMD**, EtherType `0x8909`, 8-bajtowy shim) przenosi SGT inline wewnątrz ramki Ethernet. Wymaga sprzętu obsługującego CTS na **każdym przeskoku** — pojedynczy prosty przełącznik tranzytowy L2/L3 lub MPLS PE usuwa CMD.'
        },
        {
          term: 'SXP v4 vs v5 (poza pasmem w płaszczyźnie sterowania)',
          detail: 'SXP (`TCP 64999`) działa jako sesja Speaker/Listener/Both przenosząca powiązania IP-to-SGT przez urządzenia non-CTS. **SXP v4** dodaje wykrywanie pętli, timery hold i komunikaty keepalive (zalecany poziom bazowy). **SXP v5** dodaje **filtrowanie SGT** oraz **zakresowanie domen/podsieci**, dzięki czemu Border lub ISE PSN nie zasypuje małej zapory oddziałowej 50 000 zbędnych powiązań.'
        }
      ],
      architectureDetails: [
        'Zasada granicy podwójnej enkapsulacji: przy wyjściu z Fabric Border do routera Fusion **non-CTS** następuje dekapsulacja VXLAN-GPO i SGT **ginie na łączu**. Należy zakończyć politykę na Border (wyjściowy SGACL), przełączyć na CMD (`cts manual` na podinterfejsie hand-off) LUB wyeksportować powiązania IP-SGT przez **SXP v4/v5** (albo pxGrid) do zapory/routera poniżej.',
        'Rzeczywistość MTU: standardowy SD-Access VXLAN-GPO dodaje **50 bajtów** (14B zewnętrzny Eth + 20B zewnętrzny IPv4 + 8B UDP 4789 + 8B VXLAN-GPO), powiększając ramkę wewnętrzną 1500B do **1550B** (lub **1570B** przy zewnętrznym IPv6, plus do 8B więcej, jeśli na underlay działa CMD/MACsec). Zawsze projektuj MTU warstwy underlay **≥ 9100B** (jumbo na Catalyst 9000).',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie peerowania SXP z **każdego** przełącznika dostępowego bezpośrednio do ISE wyczerpuje sesje TCP i pamięć CPU; kończ fabryczny SXP wyłącznie na dedykowanych **personach ISE SXP** lub węzłach **Border/Control-Plane** — nigdy nie buduj pełnej siatki SXP w szafach dostępowych.',
        'Deterministyczne wycofanie: usuń błędne peery SXP poleceniem `no cts sxp connection peer <IP>` i potwierdź przez `show cts sxp connections`, że nie ma nieaktualnych sesji `On`; inline VXLAN-GPO działa nadal niezależnie wewnątrz fabryki.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Podinterfejs Inline CMD Hand-Off (Simulated)',
        'Konfiguracja ISE / Border SXP v4/v5 Speaker-Listener (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Wewnątrz fabryki ramki VXLAN-GPO przenoszą `G-bit=1` oraz 16-bitowy SGT natywnie bez żadnych sesji SXP. Na Border `show cts sxp connections brief` potwierdza stan `On` w `Version 4/5` względem peerów non-CTS NGFW/WAN (`192.0.2.50/60`), a `show cts interface` weryfikuje propagację CMD tam, gdzie jest obsługiwana.',
      comparisonTable: {
        title: 'Porównanie mechanizmów propagacji SGT',
        headers: ['Mechanizm', 'Płaszczyzna', 'Enkapsulacja / Port', 'Skala i opóźnienie', 'Gdzie stosować'],
        rows: [
          ['**VXLAN-GPO**', 'Płaszczyzna danych (inline)', 'UDP `4789`, G-bit + 16-bit GP-ID', 'Prędkość ASIC; zero ruchu sterującego', 'Wewnątrz fabryki SD-Access (Edge ↔ Border ↔ Wireless)'],
          ['**CMD** (`0x8909`)', 'Płaszczyzna danych (inline)', '8-bajtowy L2 shim (lub MACsec)', 'Prędkość ASIC; ginie na hopach non-CTS', 'Border ↔ Fusion C9500, bezpośrednie łącza TrustSec'],
          ['**SXP v4**', 'Płaszczyzna sterowania (TCP)', '`TCP 64999` (tabela IP↔SGT)', 'Ograniczone CPU/RAM; ~50k–200k wpisów', 'Przejście przez non-CTS WAN, routery lub starsze przełączniki'],
          ['**SXP v5**', 'Płaszczyzna sterowania (TCP)', '`TCP 64999` + filtry podsieci/SGT', 'Mniejsze zużycie pamięci dzięki domenom', 'Międzyregionalne Bordery, zapory, wymiana selektywna'],
          ['**pxGrid 2.0**', 'Płaszczyzna sterowania (API)', '`TCP 8910` (WebSocket/REST)', 'Pub/sub push; duża skala źródeł tożsamości', 'ISE ↔ Firepower FMC / PAN-OS / Catalyst Center']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połączenie SXP utknęło w stanie `Pending On` lub `Off` między SD-Access Border a zaporą poniżej',
          causes: [
            'Zapora/ACL blokuje `TCP 64999` lub adres source-IP nie odpowiada skonfigurowanemu IP peera.',
            'Niezgodność hasła SXP lub wyłączona negocjacja wersji SXP.',
            'Niezgodność VRF: sesję SXP skonfigurowano w Global Routing Table zamiast w dopasowanym VRF transportowym.'
          ],
          resolution: [
            'Sprawdź osiągalność `TCP 64999` z dokładnego adresu `source-ip` do IP peera.',
            'Uzgodnij `password` i potwierdź zgodność wersji (`version 4` / `5`) po obu stronach.',
            'Sprawdź `show cts sxp connections` oraz kontekst VRF, jeśli peerowanie działa poza globalnym VRF.'
          ]
        },
        {
          symptom: 'Pakiety docierające do Fusion Catalyst 9500 mają SGT `0 (Unknown)`, mimo działającego VXLAN-GPO wewnątrz fabryki',
          causes: [
            'Interfejs hand-off na Border ma wpis `no propagate sgt` lub brakuje `cts manual`.',
            'Pośredni przełącznik tranzytowy L2 lub konwerter optyczny bez obsługi CTS usunął nagłówek CMD `0x8909`.'
          ],
          resolution: [
            'Sprawdź, czy `show cts interface` na wyjściu Border i wejściu Fusion pokazuje `CTS enabled` oraz `propagate sgt`.',
            'Zweryfikuj ścieżkę fizyczną/L2 pod kątem urządzeń non-CTS; jeśli nie można ich ominąć, zastąp inline CMD przez SXP v4/v5 lub pxGrid do węzła egzekwowania.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy fabryka SD-Access używa protokołu SXP między przełącznikami Fabric Edge a Fabric Border do wymiany SGT?',
          a: 'B1-B2: Nie — wewnątrz fabryki SD-Access tagi SGT podróżują inline w nagłówku VXLAN-GPO. Szczegół Senior: Ustawienie G-bit (`0x08`) w VXLAN wpisuje 16-bitowy SGT do pola Group Policy ID obok 24-bitowego VNID/Instance ID. Routery underlay przekazują jedynie pakiety UDP 4789 i nie wymagają żadnej konfiguracji TrustSec ani SXP. SXP jest potrzebny wyłącznie na granicach, gdzie urządzenia non-CTS usuwają tagi inline.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki problem rozwiązuje SXP v5 w porównaniu z SXP v4?',
          a: 'B1-B2: SXP v5 dodaje filtrowanie i zakresowanie domen, aby peery nie odbierały zbędnych powiązań IP-to-SGT. Szczegół Senior: W dużych kampusach z ponad 100k punktów końcowych SXP v4 wysyła całą bazę danych, jeśli nie zostanie ręcznie przefiltrowana listami ACL/VRF na speakerze. SXP v5 wprowadza natywne ogłoszenia domen/filtrów SGT, utrzymując tabele powiązań w limitach TCAM/RAM mniejszych platform.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego propagacja inline CMD po cichu zawodzi w wielu standardowych sieciach MPLS lub Carrier Ethernet?',
          a: 'B1-B2: Przełączniki i routery non-CTS nie rozumieją EtherType `0x8909` i odrzucają lub usuwają ten nagłówek. Szczegół Senior: CMD wstawia 8-bajtowy shim tuż za źródłowym adresem MAC (lub wewnątrz nagłówka MACsec). Każdy pośredni ASIC bez parsera CTS traktuje go jako nieznany/błędny EtherType albo odrzuca ramki przekraczające MTU. Przez obce sieci WAN należy enkapsulować ruch w VXLAN-GPO/SD-WAN/IPsec albo użyć SXP/pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'Między Catalyst 9500 Border a zaporą Palo Alto/Firepower lepiej wdrożyć SXP czy pxGrid?',
          a: 'B1-B2: Wybieraj pxGrid 2.0, gdy jest dostępny, dla skalowalnego kontekstu w czasie rzeczywistym, a SXP stosuj tylko dla statycznych lub specyficznych powiązań VRF. Szczegół Senior: pxGrid strumieniuje bogate metadane sesji (użytkownik, grupa AD, posture, SGT, IP) bezpośrednio z ISE przez REST/WebSockets bez obciążania CPU przełącznika Border. SXP pozostaje użyteczny dla statycznych mapowań podsieć-do-SGT lub urządzeń konsumujących wyłącznie speaker na `TCP 64999`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zaprojektuj propagację SGT w hybrydowej topologii Fabric + Legacy WAN + NGFW',
        objectives: [
          'Dobrać inline VXLAN-GPO, inline CMD, SXP v4/v5 lub pxGrid dla każdego segmentu łącza',
          'Dokładnie wyliczyć budżet MTU na granicach enkapsulacji'
        ],
        steps: [
          'Dane: Edge C9300 → Underlay Spine C9500 → Border C9500 → Fusion C9500 → NGFW → Legacy Branch Router. Przypisz optymalny mechanizm transportu SGT dla każdego z 5 przeskoków.',
          'Policz dokładny narzut bajtowy ramki na przeskoku underlay VXLAN-GPO (zewnętrzny IPv4 vs IPv6, z MACsec i bez).',
          'Opisz politykę filtrowania SXP v5 listener, aby NGFW przechowywał wyłącznie SGT istotne dla VRF korporacyjnych i podwykonawców.'
        ]
      }
    }
  );

  // 4. sda5c4-policy-egress-sgacl-unknown-sgt
  regTopic(
    'cisco',
    'sda5c4-policy-egress-sgacl-unknown-sgt',
    {
      title: 'Вихідне застосування SGACL на вузлах Fabric Edge і поведінка fallback для Unknown SGT',
      designBrief:
        'Послідовно застосовуйте SGACL Cisco TrustSec на вихідному ASIC Fabric Edge (ніколи зайво на проміжних хопах), розумійте точний пріоритет пошуку вихідного SGT і запобігайте тихому дозволу всього трафіку або blackhole через обробку Unknown SGT (`0`).',
      overview:
        'TrustSec застосовує контракти **source-SGT → destination-SGT** на **виході (egress)** — тобто комутатор призначення Fabric Edge аналізує пакет із VXLAN-GPO (що несе source SGT), знаходить локальний SGT кінцевої точки призначення та застосовує відповідний SGACL в апаратному забезпеченні. **Вихідне застосування обовʼязкове** з двох причин: (1) вхідний комутатор може не знати destination SGT для невідомого/першого пакета потоку, і (2) воно гарантує однакову політику незалежно від того, який Border, AP або Edge впустив трафік. Коли збіги SGACL падають у **`SGT 0 (Unknown)`**, неперевірена комірка за замовчуванням (`Unknown → Any = Permit` проти `Deny`) стає критичним важелем безпеки або збою.',
      keyConcepts: [
        {
          term: 'Чому вихідне застосування перемагає',
          detail: 'Кожен Fabric Edge призначення володіє авторитетним локальним записом автентифікації (`dSGT`) для безпосередньо підключених дротових/бездротових хостів. Оскільки вхідний комутатор вкладає `sSGT` у VXLAN-GPO, вихідний ASIC завжди має **обидва** значення `{sSGT, dSGT}` до відправки кадру на порт хоста.'
        },
        {
          term: 'Виняток: вхідне відкидання / бездротові та Border-сценарії',
          detail: 'Коли **Border** надсилає трафік до зовнішнього non-CTS домену (чий `dSGT` є статичним SGT підмережі або `Unknown 0`), Border діє як *останній CTS-сумісний вузол* і виконує вихідне застосування на інтерфейсі hand-off! Аналогічно у SD-Access Wireless Fabric Edge (FE), до якого підключено AP, застосовує SGACL для потоків wired-to-wireless і wireless-to-wired.'
        },
        {
          term: 'Семантика Unknown SGT (`0`) і порядок fallback',
          detail: 'Пакет отримує `sSGT = 0`, коли: (a) вихідний хост не пройшов AuthN / не автентифікований на Open Auth, (b) відсутня привʼязка IP-to-SGT на вході зовнішнього Border, або (c) non-CTS хоп зрізав CMD. **Комірка за замовчуванням (`Any → Any` / `Unknown → Any`)** керує незбіжними парами: `Permit` = ризик відкритого fail-safe; `Deny` = миттєвий збій для незареєстрованих серверів NTP/DNS/моніторингу!'
        }
      ],
      architectureDetails: [
        'Пріоритет апаратного пошуку на Catalyst 9300/9500: (1) точна комірка SGACL `{sSGT, dSGT}` у RBACL TCAM, (2) якщо конкретної комірки немає — fallback до комірки TrustSec **Default Policy** (`Unknown/Any`), (3) застосовується лише за умови ввімкненого `cts role-based enforcement` глобально ТА на SVI/інтерфейсі призначення (або L3 VLAN).',
        'Локальний intra-VLAN на одному комутаторі: на SVI Anycast Gateway у SD-Access `cts role-based enforcement` має бути ввімкнено на **кожному** SVI у VN (Catalyst Center вмикає його автоматично на розгорнутих фабричних SVI). Якщо пропустити його на SVI, доданому вручну, трафік усередині фабрики тихо обходить SGACL!',
        'Передумова та попередження про ризик: зміна комірки матриці ISE **Default** із `Permit IP` на `Deny IP` у живому кампусі миттєво відкидає весь трафік від будь-якого непривʼязаного зовнішнього сервера, принтера чи SNMP-поллера, класифікованого як `SGT 0 (Unknown)`. Ніколи не перемикайте Default на Deny без тижнів збору лічильників у Monitor Mode, що підтверджують відсутність легітимного трафіку `SGT 0`.',
        'Детермінований відкат: поверніть комірку ISE Matrix Default у `Permit IP` і запустіть CoA push (`Deploy` в ISE) або тимчасово вимкніть застосування на ураженому SVI командою `no cts role-based enforcement` під час аварійного простою (обовʼязково увімкніть знову після RCA!).'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Перевірка привʼязок вихідного SGACL та спрацювань Unknown SGT (Simulated)',
        'Перевірка глобальних і SVI прапорців застосування на Anycast Gateway (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts role-based counters` відображає ненульові лічильники `HW-Denied`, що відповідають апаратним відкиданням (наприклад, `10 -> 20: 312` і `0 -> 20: 1428`), підтверджуючи роботу ASIC замість перенаправлення на CPU (`SW-Denied = 0`). SVI Anycast показують активне `cts role-based enforcement`.',
      comparisonTable: {
        title: 'Де фактично виконується застосування політик TrustSec',
        headers: ['Потік трафіку', 'Хто призначає Source SGT', 'Хто знає Dest SGT', 'Вузол застосування (Egress)', 'Типова сліпа зона'],
        rows: [
          ['Дротовий хост A → Дротовий хост B (та сама фабрика)', 'Вхідний Edge (`A`) через ISE AuthZ', 'Вихідний Edge (`B`) через локальну сесію', 'Вихідний Edge (`B`)', 'На SVI відсутнє `cts role-based enforcement`'],
          ['Дротовий хост → Зовнішній сервер DC', 'Вхідний Edge через VXLAN-GPO', 'Border через статичну карту підмережі/SXP', 'Інтерфейс hand-off Fabric Border', 'Зовнішня підмережа не привʼязана → `dSGT 0`'],
          ['Зовнішній сервер → Дротовий хост', 'Border через карту підмережі/SXP', 'Вихідний Edge через локальну сесію', 'Вихідний Edge (порт хоста)', 'Відсутня карта SGT на Border → `sSGT 0`'],
          ['Бездротовий клієнт → Дротовий хост', 'Вхідний Edge (порт AP) через ISE', 'Вихідний Edge через локальну сесію', 'Вихідний Edge (дротовий хост)', 'Старий flex/central WLC в обхід FE'],
          ['Хост A → Хост B (той самий комутатор Edge)', 'Локальна сесія (`A`)', 'Локальна сесія (`B`)', 'Локальний Edge ASIC (egress)', 'Пропущено `vlan-list` enforcement']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Очікуване блокування SGACL між `Contractors (10)` і `PCI_Servers (20)` НЕ відбувається (`HW-Denied = 0`)',
          causes: [
            'Глобальне `cts role-based enforcement` або застосування на SVI/VLAN-list вимкнено на Fabric Edge призначення.',
            'Трафік надходить із `sSGT = 0` (наприклад, відсутній VXLAN-GPO чи привʼязка на Border) і потрапляє на типове правило `0 -> 20: Permit IP`.',
            'Комірку матриці завантажено у режимі **Monitor Mode** (`RBACL Monitor All = TRUE`).'
          ],
          resolution: [
            'Перевірте `show cts role-based enforcement` і `show run interface VlanX` на Fabric Edge **призначення**.',
            'Перегляньте `show cts role-based permissions from 10 to 20` і підтвердіть, що прапорець Monitor має значення `FALSE`.',
            'Перевірте привʼязку source SGT пакета на вхідному комутаторі (`show cts role-based sgt-map`) і на hand-off вузла Border.'
          ]
        },
        {
          symptom: 'Легітимний трафік моніторингу/DNS/NTP раптово зупинився після посилення комірки Default матриці TrustSec',
          causes: [
            'Інфраструктурні сервери за межами фабрики не мають статичних привʼязок IP-to-SGT підмереж на Border/ISE і тому заходять у фабрику з тегом `SGT 0 (Unknown)`.'
          ],
          resolution: [
            'Перевірте `show cts role-based counters | include ^0 ` на Border і Edge, щоб виявити відкинуті пари `0 -> X`.',
            'Призначте явні привʼязки IP-to-SGT для підмереж (`10.10.50.0/24 -> Shared_Services`) в ISE та розгорніть вузькі правила permit перед повторним посиленням Default до Deny.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco TrustSec застосовує SGACL на вихідному комутаторі, а не на вхідному?',
          a: 'B1-B2: Вихідний комутатор завжди знає точний SGT кінцевої точки призначення, тоді як вхідний переносить source SGT усередині VXLAN-GPO. Детальніше рівня Senior: На першому пакеті потоку або при зовнішньому вході вхідний комутатор може не мати привʼязки destination IP-to-SGT; очікування до виходу дозволяє авторитетному комутатору, що володіє портом призначення, надійно зіставити пару `{sSGT, dSGT}` в апаратному ASIC — уникаючи непослідовної фільтрації та економлячи вхідний TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо Fabric Edge отримає пакет із `sSGT = 0 (Unknown)` і явної комірки `Unknown -> Dest` не існує?',
          a: 'B1-B2: Відбудеться перехід до комірки Default матриці TrustSec (`Any -> Any` / `Default`). Детальніше рівня Senior: Із коробки ISE поставляється з Default = `Permit IP`, що означає тихий обхід мікросегментації для непривʼязаного трафіку `SGT 0`! Найкраща практика — додати явні привʼязки для всіх спільних/зовнішніх підмереж, перевірити лічильники `0 -> X` у Monitor Mode і лише після цього перемкнути комірку Default на Deny.',
          difficulty: 'Senior'
        },
        {
          q: 'У виводі `show cts role-based counters`, яка різниця між `SW-Denied` і `HW-Denied`?',
          a: 'B1-B2: `HW-Denied` рахує пакети, відкинуті в ASIC комутатора на лінійній швидкості; `SW-Denied` рахує пакети, відправлені на CPU і відкинуті програмно. Детальніше рівня Senior: Високе значення `HW-Denied` є нормальним під час штатного застосування SGACL. Ненульові `SW-Denied` або `SW-Permitted` свідчать про вичерпання TCAM, непідтримувані опції ACE або виняткові/службові пакети на CPU, які потребують негайного розслідування.',
          difficulty: 'Senior'
        },
        {
          q: 'Для трафіку від користувача всередині SD-Access до застарілого сервера за non-CTS маршрутизатором, який пристрій має застосовувати SGACL?',
          a: 'B1-B2: Вузол SD-Access Fabric Border застосовує його на виході до інтерфейсу non-CTS hand-off. Детальніше рівня Senior: Оскільки нижчий маршрутизатор не розуміє CMD або VXLAN-GPO, Border є останнім TrustSec-сумісним хопом. Він відображає підмережу сервера призначення на статичний/SXP `dSGT`, перевіряє пару `{sSGT, dSGT}` і відкидає заборонені потоки до декапсуляції на зовнішній hand-off.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит вихідного застосування та посилення Unknown-SGT',
        objectives: [
          'Простежити пошук `{sSGT, dSGT}` у внутрішньофабричних і Border-потоках',
          'Усунути сліпі зони `SGT 0` перед перемиканням Default на Deny'
        ],
        steps: [
          'Простежте пакет від `Employees (4)` на Edge-1 до `PCI_Servers (20)` на Edge-2 і визначте точний ASIC, який виконує пошук SGACL.',
          'Змоделюйте непривʼязаний NTP-сервер (`10.10.50.123`), що відповідає `Employees (4)`; поясніть, чому `0 -> 4` відкидається, якщо Default = Deny.',
          'Складіть чек-лист перевірок виводу `show cts role-based counters`, `show cts role-based enforcement` і `show cts role-based permissions`, необхідних перед погодженням Change Freeze.'
        ]
      }
    },
    {
      title: 'Wyjściowe egzekwowanie SGACL na węzłach Fabric Edge oraz zachowanie fallback Unknown-SGT',
      designBrief:
        'Konsekwentnie egzekwuj SGACL Cisco TrustSec w wyjściowym ASIC przełącznika Fabric Edge (nigdy zbędnie na przeskokach pośrednich), poznaj dokładne pierwszeństwo wyszukiwania źródłowego SGT i zapobiegaj cichemu przepuszczaniu wszystkiego lub blackhole spowodowanym obsługą Unknown SGT (`0`).',
      overview:
        'TrustSec egzekwuje kontrakty **source-SGT → destination-SGT** na **wyjściu (egress)** — czyli docelowy przełącznik Fabric Edge sprawdza pakiet przychodzący z VXLAN-GPO (niosący source SGT), odczytuje lokalny SGT punktu końcowego i stosuje pasującą listę SGACL sprzętowo. **Egzekwowanie wyjściowe jest obowiązkowe** z dwóch powodów: (1) przełącznik wejściowy może nie znać destination SGT dla nieznanego/pierwszego pakietu przepływu oraz (2) gwarantuje spójną politykę niezależnie od tego, który Border, AP lub Edge wprowadził ruch. Gdy reguły SGACL wpadają w **`SGT 0 (Unknown)`**, niezweryfikowana komórka domyślna (`Unknown → Any = Permit` vs `Deny`) staje się potężnym źródłem ryzyka bezpieczeństwa lub awarii.',
      keyConcepts: [
        {
          term: 'Dlaczego egzekwowanie wyjściowe wygrywa',
          detail: 'Każdy docelowy Fabric Edge posiada autorytatywny lokalny rekord uwierzytelnienia (`dSGT`) dla bezpośrednio podłączonych hostów przewodowych/bezprzewodowych. Ponieważ przełącznik wejściowy zapisuje `sSGT` w VXLAN-GPO, wyjściowy ASIC zawsze zna **obie** wartości `{sSGT, dSGT}` przed wysłaniem ramki na port hosta.'
        },
        {
          term: 'Wyjątek: odrzucanie na wejściu / przypadki Wireless i Border',
          detail: 'Gdy **Border** wysyła ruch do zewnętrznej domeny non-CTS (której `dSGT` pochodzi ze statycznej mapy podsieci lub ma wartość `Unknown 0`), Border działa jako *ostatni węzeł świadomy CTS* i wykonuje egzekwowanie wyjściowe na interfejsie hand-off! Podobnie w SD-Access Wireless przełącznik Fabric Edge (FE) podłączony do AP egzekwuje SGACL dla przepływów wired-to-wireless i wireless-to-wired.'
        },
        {
          term: 'Semantyka Unknown SGT (`0`) i kolejność fallback',
          detail: 'Pakiet otrzymuje `sSGT = 0`, gdy: (a) host źródłowy nie przeszedł AuthN / jest nieuwierzytelniony w Open Auth, (b) brakuje powiązania IP-to-SGT na wejściu zewnętrznego Border lub (c) hop non-CTS usunął CMD. **Komórka domyślna (`Any → Any` / `Unknown → Any`)** rozstrzyga niedopasowane pary: `Permit` = ryzyko otwartego fail-safe; `Deny` = natychmiastowa awaria dla niezmapowanych serwerów NTP/DNS/monitoringu!'
        }
      ],
      architectureDetails: [
        'Kolejność wyszukiwania sprzętowego na Catalyst 9300/9500: (1) dokładna komórka SGACL `{sSGT, dSGT}` w RBACL TCAM, (2) w razie braku dedykowanej komórki — fallback do komórki TrustSec **Default Policy** (`Unknown/Any`), (3) działa wyłącznie, gdy `cts role-based enforcement` jest włączone globalnie ORAZ na docelowym SVI/interfejsie (lub L3 VLAN).',
        'Ruch lokalny intra-VLAN na jednym przełączniku: na SVI Anycast Gateway w SD-Access polecenie `cts role-based enforcement` musi być aktywne na **każdym** SVI w danym VN (Catalyst Center włącza je automatycznie na wdrożonych SVI fabryki). Pominięcie go na ręcznie dodanym SVI powoduje ciche omijanie SGACL w ruchu wewnątrzfabrycznym!',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana komórki macierzy ISE **Default** z `Permit IP` na `Deny IP` w działającym kampusie natychmiast odcina cały ruch z niezmapowanych zewnętrznych serwerów, drukarek czy odpytywaczy SNMP sklasyfikowanych jako `SGT 0 (Unknown)`. Nigdy nie przełączaj Default na Deny bez tygodni obserwacji liczników w Monitor Mode potwierdzających brak legalnego ruchu `SGT 0`.',
        'Deterministyczne wycofanie: przywróć komórkę ISE Matrix Default do `Permit IP` i wykonaj push CoA (`Deploy` w ISE) albo tymczasowo wyłącz egzekwowanie na dotkniętym SVI poleceniem `no cts role-based enforcement` podczas awarii (włącz ponownie po RCA!).'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Weryfikacja powiązań wyjściowych SGACL i trafień Unknown SGT (Simulated)',
        'Sprawdzenie globalnych i SVI flag egzekwowania na Anycast Gateway (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts role-based counters` wykazuje niezerowe liczniki `HW-Denied` odpowiadające sprzętowym odrzuceniom (np. `10 -> 20: 312` i `0 -> 20: 1428`), potwierdzając egzekwowanie w ASIC zamiast przekierowania do CPU (`SW-Denied = 0`). Interfejsy Anycast SVI raportują aktywne `cts role-based enforcement`.',
      comparisonTable: {
        title: 'Gdzie faktycznie odbywa się egzekwowanie polityk TrustSec',
        headers: ['Przepływ ruchu', 'Kto przypisuje Source SGT', 'Kto zna Dest SGT', 'Węzeł egzekwujący (Egress)', 'Częsta martwa strefa'],
        rows: [
          ['Host przewodowy A → Host przewodowy B (ta sama fabryka)', 'Wejściowy Edge (`A`) przez ISE AuthZ', 'Wyjściowy Edge (`B`) przez lokalną sesję', 'Wyjściowy Edge (`B`)', 'SVI bez `cts role-based enforcement`'],
          ['Host przewodowy → Zewnętrzny serwer DC', 'Wejściowy Edge przez VXLAN-GPO', 'Border przez statyczną mapę podsieci/SXP', 'Hand-off na Fabric Border', 'Niezmapowana podsieć zewnętrzna → `dSGT 0`'],
          ['Zewnętrzny serwer → Host przewodowy', 'Border przez mapę podsieci/SXP', 'Wyjściowy Edge przez lokalną sesję', 'Wyjściowy Edge (port hosta)', 'Brak mapy SGT na Border → `sSGT 0`'],
          ['Klient bezprzewodowy → Host przewodowy', 'Wejściowy Edge (port AP) przez ISE', 'Wyjściowy Edge przez lokalną sesję', 'Wyjściowy Edge (host przewodowy)', 'Stary flex/central WLC omijający FE'],
          ['Host A → Host B (ten sam przełącznik Edge)', 'Lokalna sesja (`A`)', 'Lokalna sesja (`B`)', 'Lokalny Edge ASIC (egress)', 'Pominięta lista `vlan-list` enforcement']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oczekiwane odrzucanie SGACL między `Contractors (10)` a `PCI_Servers (20)` NIE działa (`HW-Denied = 0`)',
          causes: [
            'Globalne `cts role-based enforcement` lub egzekwowanie na SVI/VLAN-list jest wyłączone na docelowym Fabric Edge.',
            'Ruch nadchodzi z `sSGT = 0` (np. brak VXLAN-GPO lub mapowania na Border) i trafia w domyślną regułę `0 -> 20: Permit IP`.',
            'Komórka macierzy została pobrana w trybie **Monitor Mode** (`RBACL Monitor All = TRUE`).'
          ],
          resolution: [
            'Zweryfikuj `show cts role-based enforcement` oraz `show run interface VlanX` na **docelowym** Fabric Edge.',
            'Sprawdź `show cts role-based permissions from 10 to 20` i upewnij się, że flaga Monitor ma wartość `FALSE`.',
            'Zweryfikuj powiązanie source SGT pakietu na przełączniku wejściowym (`show cts role-based sgt-map`) i na hand-offie Border.'
          ]
        },
        {
          symptom: 'Legalny ruch monitoringu/DNS/NTP nagle przestał działać po zaostrzeniu komórki Default macierzy TrustSec',
          causes: [
            'Serwery infrastruktury spoza fabryki nie mają statycznych mapowań podsieci IP-to-SGT na Border/ISE i dlatego wchodzą do fabryki z tagiem `SGT 0 (Unknown)`.'
          ],
          resolution: [
            'Przejrzyj `show cts role-based counters | include ^0 ` na Borderach i Edge’ach, aby zidentyfikować odrzucone pary `0 -> X`.',
            'Przypisz jawne mapowania podsieci IP-to-SGT (`10.10.50.0/24 -> Shared_Services`) w ISE i wdróż wąskie reguły permit przed ponownym zaostrzeniem Default do Deny.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco TrustSec egzekwuje listy SGACL na przełączniku wyjściowym zamiast wejściowego?',
          a: 'B1-B2: Przełącznik wyjściowy zawsze zna dokładny SGT punktu końcowego docelowego, natomiast przełącznik wejściowy przenosi source SGT w VXLAN-GPO. Szczegół Senior: Przy pierwszym pakiecie przepływu lub ruchu zewnętrznym przełącznik wejściowy może nie znać mapowania docelowego IP-to-SGT; odłożenie decyzji do wyjścia pozwala autorytatywnemu przełącznikowi posiadającemu port docelowy niezawodnie dopasować parę `{sSGT, dSGT}` w ASIC — eliminując niespójne filtrowanie i oszczędzając wejściowy TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy Fabric Edge odbierze pakiet z `sSGT = 0 (Unknown)`, a jawna komórka `Unknown -> Dest` nie istnieje?',
          a: 'B1-B2: Nastąpi fallback do komórki Default macierzy TrustSec (`Any -> Any` / `Default`). Szczegół Senior: Domyślnie ISE uruchamia się z Default ustawionym na `Permit IP`, co oznacza, że niezmapowany ruch `SGT 0` po cichu omija mikrosegmentację! Najlepszą praktyką jest dodanie jawnych mapowań dla wszystkich współdzielonych/zewnętrznych podsieci, audyt liczników `0 -> X` w Monitor Mode i dopiero potem przestawienie Default na Deny.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym w wyjściu `show cts role-based counters` różni się `SW-Denied` od `HW-Denied`?',
          a: 'B1-B2: `HW-Denied` zlicza pakiety odrzucone w ASIC przełącznika z pełną prędkością łącza; `SW-Denied` oznacza pakiety przekierowane do CPU i odrzucone programowo. Szczegół Senior: Wysoki licznik `HW-Denied` jest normalny przy poprawnym egzekwowaniu SGACL. Niezerowe `SW-Denied` lub `SW-Permitted` wskazują na wyczerpanie TCAM, nieobsługiwane opcje ACE albo pakiety wyjątków trafiające do CPU, co wymaga pilnego sprawdzenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Dla ruchu od użytkownika w SD-Access do starszego serwera za routerem non-CTS, które urządzenie musi egzekwować SGACL?',
          a: 'B1-B2: Węzeł SD-Access Fabric Border egzekwuje regułę na wyjściu w stronę interfejsu hand-off non-CTS. Szczegół Senior: Ponieważ router poniżej nie interpretuje CMD ani VXLAN-GPO, Border jest ostatnim przeskokiem świadomym TrustSec. Mapuje podsieć serwera docelowego na statyczny/SXP `dSGT`, sprawdza parę `{sSGT, dSGT}` i odrzuca zabronione przepływy przed dekapsulacją na zewnętrzny hand-off.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt egzekwowania wyjściowego i utwardzania Unknown-SGT',
        objectives: [
          'Prześledzić dopasowanie `{sSGT, dSGT}` w przepływach wewnątrzfabrycznych i przez Border',
          'Wyeliminować martwe strefy `SGT 0` przed przełączeniem Default na Deny'
        ],
        steps: [
          'Prześledź pakiet od `Employees (4)` na Edge-1 do `PCI_Servers (20)` na Edge-2 i wskaż dokładny układ ASIC wykonujący lookup SGACL.',
          'Zasymuluj niezmapowany serwer NTP (`10.10.50.123`) odpowiadający do `Employees (4)`; wyjaśnij, dlaczego `0 -> 4` jest odrzucane przy Default = Deny.',
          'Przygotuj listę kontrolną poleceń `show cts role-based counters`, `show cts role-based enforcement` oraz `show cts role-based permissions` wymaganą przed zatwierdzeniem Change Freeze.'
        ]
      }
    }
  );

  // 5. sda5c4-policy-vn-macro-sgt-micro
  regTopic(
    'cisco',
    'sda5c4-policy-vn-macro-sgt-micro',
    {
      title: 'Патерни проєктування макросегментації рівня VN у поєднанні з мікросегментацією SGT',
      designBrief:
        'Уникайте розростання VN і вибухового зростання матриці політик, використовуючи Virtual Networks (VRF/VNID) виключно для жорсткої L3-ізоляції та меж інспекції міжмережевих екранів, а рольовий контроль латерального трафіку розміщуйте у Scalable Groups (SGT) усередині кожного VN.',
      overview:
        'SD-Access надає архітекторам **дві ортогональні площини сегментації**: **макросегментацію через Virtual Networks (VN / VRF / LISP Instance ID)** та **мікросегментацію через Scalable Groups (SGT)**. Класична антипатерн-помилка початківців — створення **50 VN** (по одному на відділ: HR, Finance, Sales, Engineering…), що змушує підтримувати 50 BGP VRF-Lite hand-off на кожному Border, 50 зон на Fusion Firewall і заплутаний route leaking! Інженери рівня Principal тримають **кількість VN мінімальною (типово 3–8 на майданчик)** для реальної комплаєнс-/trust-ізоляції, а гранулярні рольові політики виражають через **SGT усередині кожного VN**.',
      keyConcepts: [
        {
          term: 'VN = Таблиця маршрутизації та межа комплаєнсу (макро)',
          detail: 'Кожен VN відображається 1:1 у VRF на Border/Edge та 24-бітний LISP Instance ID / VXLAN VNID. Хости в різних VN **не можуть напряму спілкуватися всередині фабрики** — між-VN трафік МУСИТЬ виходити через Border до Fusion Firewall або Router. Ідеально підходить для `CORP`, `GUEST`, `OT_BMS`, `PCI` та `INFRA_VN`.'
        },
        {
          term: 'SGT = Рольова політика всередині VN (мікро)',
          detail: 'SGT спільно використовують одну таблицю маршрутизації VRF, тобто нуль додаткових сесій BGP, нуль зайвих SVI L3 hand-off і жодного hairpinning через Fusion Firewall! `Employees`, `Contractors`, `Printers`, `VoIP` і `Cameras` співіснують у `CORP_VN`, поки SGACL нативно блокують east-west трафік на ASIC вузла Edge.'
        },
        {
          term: 'Правило межі Extranet / Shared Services',
          detail: 'Кожен користувацький VN потребує спільних сервісів (`DNS`, `DHCP`, `AD`, `ISE`, `NTP`). Замість створення VN із перехресним leaking між собою маршрутизуйте спільні сервіси централізовано через **Fusion Firewall / Global Routing Table** (або виділений VRF `SHARED_SERVICES`) і застосовуйте контракти SGT для доступу до AD/DNS/SCCM.'
        }
      ],
      architectureDetails: [
        'Кількісна оцінка ризику розростання VN: кожен зайвий VN споживає: (1) інстанс VRF + SVI Anycast Gateway на кожному Fabric Edge, (2) виділений L3 VLAN + eBGP VRF-Lite сесію на кожному Fabric Border (помножте на 2 Border!), (3) інтерфейс/зону + політику маршрутизації на кожному Fusion Firewall, і (4) додаткову памʼять TCAM/RIB. У більшості глобальних компаній тримайте **≤ 8–12 VN**.',
        'Особлива роль `INFRA_VN`: Catalyst Center резервує **`INFRA_VN`** (відображений на Global Routing Table / транспорт underlay) спеціально для **Access Points** та **комутаторів Extended Node**, щоб службовий трафік досягав WLC/Catalyst Center без просочування у користувацькі VRF.',
        'Коли новий VN СПРАВДІ виправданий: (a) законодавча/регуляторна ізоляція (PCI DSS, HIPAA, розділення OT Purdue), що вимагає **stateful-інспекції міжмережевого екрана** між зонами, (b) повністю окремий вихід в Інтернет/NAT (наприклад, прямий вихід Guest DMZ), або (c) перекриття IP-просторів між придбаними компаніями (M&A).',
        'Передумова та попередження про ризик: перенесення підмережі/пулу з `CORP_VN` у новостворений `OT_VN` змінює його LISP Instance ID, VRF hand-off на Border, контекст DHCP relay та маршрут — плануйте вікно обслуговування і мігруйте по одному пулу замість масового редагування живих майданчиків.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Огляд компактної архітектури з 4 VN (Simulated)',
        'Перевірка мікросегментації SGT усередині одного VN/VRF (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Лише 4 користувацькі VN (`CORP_VN`, `GUEST_VN`, `OT_BMS_VN`, `PCI_VN`) відображаються у `show vrf brief` і `show lisp instance-id * summary`, зберігаючи піринг Border VRF-Lite чистим, тоді як 4+ окремих SGT забезпечують мікросегментацію всередині `CORP_VN` без додаткових VRF.',
      comparisonTable: {
        title: 'Матриця рішень: макросегментація (VN) проти мікросегментації (SGT)',
        headers: ['Вимога', 'Створювати новий VN (макро)?', 'Створювати новий SGT (мікро)?', 'Архітектурне обґрунтування'],
        rows: [
          ['Ізолювати Guest Wi-Fi до окремого Internet DMZ', '**ТАК**', 'Опційно', 'Жорстке L3-розділення маршрутів + окремий вихідний FW'],
          ['Заборонити Contractors доступ до HR-ресурсів у кампусі', 'Ні', '**ТАК**', 'Та сама зона довіри й маршрутизація; east-west SGACL на Edge'],
          ['PCI DSS CDE із вимогою stateful IDS/IPS інспекції', '**ТАК**', 'ТАК (усередині PCI)', 'Між-VN трафік примусово йде через Fusion NGFW'],
          ['Заборонити принтерам/камерам прямий звʼязок peer-to-peer', 'Ні', '**ТАК**', 'Intra-VN SGACL `Printer -> Printer: Deny`'],
          ['Розділити M&A філію з перекриттям `10.10.0.0/16`', '**ТАК**', 'Ні', 'SGT не вирішують перекриття IP-маршрутизації'],
          ['Захистити OT/SCADA HVAC PLC від корпоративних ПК', '**ТАК** (`OT_VN`)', 'ТАК (за класом пристроїв)', 'Межа Purdue + stateful промисловий DPI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Департамент, виділений в окремий VN (`HR_VN`), втрачає доступ до принтерів, VoIP і внутрішніх додатків у `CORP_VN`',
          causes: [
            'Окремі VN не можуть напряму маршрутизуватися один до одного всередині фабрики SD-Access; маршрутизатор/фаєрвол Fusion не має політики між-VN leak/NAT або правила блокують `HR_VN -> CORP_VN`.'
          ],
          resolution: [
            'Поверніть `HR` назад у `CORP_VN` та призначте SGT `HR_Users` із правами SGACL до внутрішніх додатків і принтерів.',
            'Якщо комплаєнс справді вимагає окремого VN, явно дозвольте потрібні порти на Fusion Firewall (із симетричною маршрутизацією!).'
          ]
        },
        {
          symptom: 'Catalyst Border працює повільно/нестабільно або видає попередження про масштаб VRF-Lite після додавання 25+ VN',
          causes: [
            'Надмірна сегментація створила по VN на кожен бізнес-підрозділ замість доменів безпеки/маршрутизації, помноживши сесії BGP, таймери BFD і підінтерфейси Fusion.'
          ],
          resolution: [
            'Проведіть аудит раціоналізації VN: обʼєднайте VN з однаковими таблицями маршрутизації, вихідними фаєрволами та межами комплаєнсу в один VN із гранулярними SGT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому створення окремої Virtual Network (VN) для кожного відділу компанії вважається антипатерном SD-Access?',
          a: 'B1-B2: Занадто багато VN множать VRF, сесії Border BGP і політики фаєрволів без реальної користі. Детальніше рівня Senior: Кожен VN створює окремий VRF/VNID на кожному Edge, виділений L3 VRF-Lite hand-off + сесію eBGP на кожному Border і змушує весь міжвідділовий трафік проходити через Fusion Firewall (hairpinning). Найкраща практика — 3–8 VN для жорстких меж L3/комплаєнсу та SGT для відомчої мікросегментації.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можна заблокувати взаємодію між двома хостами в одній підмережі (`10.20.22.0/24`) усередині `CORP_VN` у SD-Access?',
          a: 'B1-B2: Так — за допомогою мікросегментації SGT (наприклад, `Contractors -> Contractors: Deny`) на Anycast Gateway / ASIC вузла Edge. Детальніше рівня Senior: SD-Access вмикає `cts role-based enforcement` на intra-VN SVI і застосовує L2/L3 SGACL апаратно навіть для east-west трафіку в одній підмережі (мікросегментація `Intra-VN`), усуваючи потребу в застарілих PVLAN у більшості проєктів.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке спеціальне призначення `INFRA_VN` у Cisco SD-Access?',
          a: 'B1-B2: `INFRA_VN` ізолює пристрої інфраструктури фабрики, як-от Access Points та Extended Nodes, від користувацьких VRF. Детальніше рівня Senior: Він відображається на Global Routing Table в underlay (VNID `4097` / базовий overlay), щоб AP безпечно досягали Catalyst Center, WLC, NTP і сервісів CAPWAP/площини керування без розкриття IP-адрес керування фабрикою всередині `CORP_VN` або `GUEST_VN`.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли окремий VN є обовʼязковим, навіть якщо SGT уже існують?',
          a: 'B1-B2: Коли потрібна підтримка перекриття IP-адрес, окремий вихід маршрутизації/Інтернету або обовʼязкова stateful-інспекція міжмережевого екрана між зонами. Детальніше рівня Senior: SGACL є stateless L3/L4 ACL на комутаторах — вони не виконують IPS/App-ID/TLS decryption і не розділяють перекриті адреси RFC 1918. Межі комплаєнсу, такі як PCI, OT/Purdue або Guest DMZ, вимагають окремих VN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Раціоналізуйте надмірно сегментований проєкт кампусу з 22 VN до компактного дизайну',
        objectives: [
          'Відокремити вимоги макросегментації від правил мікросегментації',
          'Мінімізувати інтерфейси Fusion Firewall і сесії BGP VRF-Lite'
        ],
        steps: [
          'Маючи 22 запропоновані VN (HR, Legal, Sales, Dev, QA, Guest, PCI, CCTV, HVAC, Badges, Printers, VoIP тощо), зведіть їх до 4–5 VN + 12 SGT.',
          'Підрахуйте зекономлені сесії eBGP на Border (за умови двох Border: `2 × (22 - 5) = 34` менше сусідів BGP!).',
          'Позначте 2 міжграничні потоки, які все ще потребують stateful-інспекції на Fusion Firewall.'
        ]
      }
    },
    {
      title: 'Wzorce projektowe makrosegmentacji poziomu VN połączonej z mikrosegmentacją SGT',
      designBrief:
        'Unikaj rozrostu VN i eksplozji macierzy polityk, stosując Virtual Networks (VRF/VNID) wyłącznie dla twardej izolacji L3 oraz granic inspekcji zapór, a role i kontrolę ruchu bocznego umieszczając w Scalable Groups (SGT) wewnątrz każdego VN.',
      overview:
        'SD-Access oferuje architektom **dwie ortogonalne płaszczyzny segmentacji**: **makrosegmentację przez Virtual Networks (VN / VRF / LISP Instance ID)** oraz **mikrosegmentację przez Scalable Groups (SGT)**. Klasyczny antywzorzec początkujących polega na tworzeniu **50 VN** (po jednym na dział: HR, Finance, Sales, Engineering…), co wymusza 50 hand-offów BGP VRF-Lite na każdym Border, 50 stref w zaporze Fusion i kłopotliwe wyciekanie tras (route leaking)! Inżynierowie poziomu Principal utrzymują **minimalną liczbę VN (zwykle 3–8 na lokalizację)** dla realnych granic zgodności/zaufania, a szczegółowe polityki ról wyrażają przez **SGT wewnątrz każdego VN**.',
      keyConcepts: [
        {
          term: 'VN = Tabela routingu i granica zgodności (makro)',
          detail: 'Każdy VN mapuje się 1:1 na VRF na Borderach/Edge’ach oraz 24-bitowy LISP Instance ID / VXLAN VNID. Hosty w różnych VN **nie mogą komunikować się bezpośrednio wewnątrz fabryki** — ruch między-VN MUSI wyjść przez Border do Fusion Firewall lub Router. Idealne dla `CORP`, `GUEST`, `OT_BMS`, `PCI` oraz `INFRA_VN`.'
        },
        {
          term: 'SGT = Polityka ról wewnątrz VN (mikro)',
          detail: 'SGT współdzielą tę samą tabelę routingu VRF — zero dodatkowych sesji BGP, zero dodatkowych SVI L3 hand-off i bez zawracania ruchu (hairpinning) przez Fusion Firewall! `Employees`, `Contractors`, `Printers`, `VoIP` i `Cameras` współistnieją w `CORP_VN`, podczas gdy SGACL natywnie wymuszają blokady east-west w układzie ASIC na Edge.'
        },
        {
          term: 'Zasada granicy Extranet / Shared Services',
          detail: 'Każdy VN użytkowników potrzebuje usług wspólnych (`DNS`, `DHCP`, `AD`, `ISE`, `NTP`). Zamiast tworzyć VN wymagające wzajemnego leakingu w siatce, kieruj usługi wspólne centralnie w **Fusion Firewall / Global Routing Table** (lub dedykowanym VRF `SHARED_SERVICES`) i stosuj kontrakty SGT określające dostęp do AD/DNS/SCCM.'
        }
      ],
      architectureDetails: [
        'Ilościowe ryzyko eksplozji VN: każdy dodatkowy VN zużywa: (1) instancję VRF + SVI Anycast Gateway na każdym Fabric Edge, (2) dedykowany L3 VLAN + sesję eBGP VRF-Lite na każdym Fabric Border (razy 2 Bordery!), (3) interfejs/strefę + politykę routingu na każdym Fusion Firewall oraz (4) dodatkową pamięć TCAM/RIB. W większości globalnych firm utrzymuj **≤ 8–12 VN**.',
        'Specjalna rola `INFRA_VN`: Catalyst Center rezerwuje **`INFRA_VN`** (mapowany do Global Routing Table / transportu underlay) specjalnie dla **Access Points** i przełączników **Extended Node**, aby ruch zarządzania docierał do WLC/Catalyst Center bez wyciekania do VRF użytkowników.',
        'Kiedy nowy VN JEST uzasadniony: (a) izolacja prawna/regulacyjna (PCI DSS, HIPAA, separacja OT Purdue) wymagająca **inspekcji stanowej zapory** między strefami, (b) całkowicie oddzielne wyjście do Internetu/NAT (np. bezpośredni breakout Guest DMZ) albo (c) nakładające się przestrzenie IP po przejęciach firm (M&A).',
        'Warunek wstępny i ostrzeżenie o ryzyku: przeniesienie podsieci/puli z `CORP_VN` do nowo utworzonego `OT_VN` zmienia jej LISP Instance ID, VRF hand-off na Border, kontekst przekaźnika DHCP i ścieżkę routingu — zaplanuj okno serwisowe i migruj po jednej puli zamiast hurtowo edytować działające lokalizacje.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Przegląd lekkiej architektury 4 VN (Simulated)',
        'Weryfikacja mikrosegmentacji SGT w ramach jednego VN/VRF (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Tylko 4 użytkownika VN (`CORP_VN`, `GUEST_VN`, `OT_BMS_VN`, `PCI_VN`) pojawiają się w `show vrf brief` oraz `show lisp instance-id * summary`, zachowując przejrzyste peerowanie Border VRF-Lite, podczas gdy 4+ odrębnych SGT realizuje mikrosegmentację wewnątrz `CORP_VN` bez dodatkowych VRF.',
      comparisonTable: {
        title: 'Macierz decyzji: makrosegmentacja (VN) vs mikrosegmentacja (SGT)',
        headers: ['Wymaganie', 'Użyć nowego VN (makro)?', 'Użyć nowego SGT (mikro)?', 'Uzasadnienie architektoniczne'],
        rows: [
          ['Izolacja Guest Wi-Fi do oddzielnego Internet DMZ', '**TAK**', 'Opcjonalnie', 'Twarda separacja tras L3 + oddzielna zapora wyjściowa'],
          ['Blokada Contractors do udziałów HR w kampusie', 'Nie', '**TAK**', 'Ta sama strefa zaufania i routing; SGACL east-west na Edge'],
          ['PCI DSS CDE wymagające stanowej inspekcji IDS/IPS', '**TAK**', 'TAK (wewnątrz PCI)', 'Ruch między-VN wymuszony przez Fusion NGFW'],
          ['Zablokowanie komunikacji peer-to-peer drukarek/kamer', 'Nie', '**TAK**', 'Intra-VN SGACL `Printer -> Printer: Deny`'],
          ['Separacja przejętej spółki z nakładającym się `10.10.0.0/16`', '**TAK**', 'Nie', 'SGT nie rozwiązuje problemu nakładających się adresów IP'],
          ['Ochrona OT/SCADA HVAC PLC przed komputerami korporacyjnymi', '**TAK** (`OT_VN`)', 'TAK (per klasa urządzeń)', 'Granica Purdue + stanowa przemysłowa inspekcja DPI']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dział wydzielony do dedykowanego VN (`HR_VN`) traci dostęp do drukarek, VoIP i aplikacji wewnętrznych w `CORP_VN`',
          causes: [
            'Oddzielne VN nie mogą routować się bezpośrednio między sobą wewnątrz fabryki SD-Access; router/zapora Fusion nie ma polityki leak/NAT między VN lub reguły blokują `HR_VN -> CORP_VN`.'
          ],
          resolution: [
            'Skonsoliduj `HR` z powrotem w `CORP_VN` i przypisz SGT `HR_Users` z regułami SGACL do aplikacji wewnętrznych/drukarek.',
            'Jeśli zgodność bezwzględnie wymaga oddzielnego VN, jawnie zezwól na wymagane porty na zaporze Fusion Firewall (z symetrycznym routingiem!).'
          ]
        },
        {
          symptom: 'Catalyst Border działa wolno/niestabilnie lub zgłasza ostrzeżenia skali VRF-Lite po dodaniu ponad 25 VN',
          causes: [
            'Nadmierna segmentacja utworzyła osobny VN dla każdej jednostki biznesowej zamiast domen bezpieczeństwa/routingu, zwielokrotniając sesje BGP, timery BFD i podinterfejsy Fusion.'
          ],
          resolution: [
            'Przeprowadź audyt racjonalizacji VN: połącz VN o identycznych tabelach routingu, zaporach wyjściowych i zakresie zgodności w jeden VN z bardziej szczegółowymi SGT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego tworzenie osobnej Virtual Network (VN) dla każdego działu firmy uchodzi za antywzorzec SD-Access?',
          a: 'B1-B2: Zbyt wiele VN mnoży VRF, sesje Border BGP oraz polityki zapór bez realnego zysku. Szczegół Senior: Każdy VN tworzy osobny VRF/VNID na każdym Edge, dedykowany L3 VRF-Lite hand-off + sesję eBGP na każdym Border oraz wymusza zawracanie całego ruchu międzydziałowego przez zaporę Fusion. Najlepszą praktyką jest 3–8 VN dla twardych granic L3/zgodności i SGT do mikrosegmentacji działowej.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy dwa hosty w tej samej podsieci (`10.20.22.0/24`) wewnątrz `CORP_VN` mogą zostać zablokowane przed rozmową ze sobą w SD-Access?',
          a: 'B1-B2: Tak — przez mikrosegmentację SGT (np. `Contractors -> Contractors: Deny`) na Anycast Gateway / ASIC przełącznika Edge. Szczegół Senior: SD-Access aktywuje `cts role-based enforcement` na intra-VN SVI i egzekwuje L2/L3 SGACL sprzętowo nawet dla ruchu east-west w tej samej podsieci (mikrosegmentacja `Intra-VN`), eliminując w większości projektów konieczność stosowania starszych PVLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie jest specjalne zadanie `INFRA_VN` w Cisco SD-Access?',
          a: 'B1-B2: `INFRA_VN` izoluje urządzenia infrastruktury fabryki, takie jak Access Points oraz Extended Nodes, od VRF użytkowników. Szczegół Senior: Mapuje się on do Global Routing Table warstwy underlay (VNID `4097` / domyślny overlay), aby AP bezpiecznie osiągały Catalyst Center, WLC, NTP oraz usługi CAPWAP/płaszczyzny sterowania bez ujawniania adresów IP zarządzania fabryką wewnątrz `CORP_VN` lub `GUEST_VN`.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy osobny VN jest obowiązkowy, nawet jeśli SGT już istnieją?',
          a: 'B1-B2: Gdy wymagana jest obsługa nakładających się adresów IP, oddzielne wyjście routingu/Internetu albo obowiązkowa stanowa inspekcja zapory między strefami. Szczegół Senior: SGACL to bezstanowe listy L3/L4 ACL na przełącznikach — nie realizują IPS/App-ID/TLS decryption ani nie rozdzielają nakładających się przestrzeni RFC 1918. Granice zgodności jak PCI, OT/Purdue czy Guest DMZ wymagają osobnych VN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zracjonalizuj przesegmentowaną propozycję kampusu z 22 VN do lekkiego projektu',
        objectives: [
          'Oddzielić wymagania makrosegmentacji od reguł mikrosegmentacji',
          'Zminimalizować liczbę interfejsów Fusion Firewall i sesji BGP VRF-Lite'
        ],
        steps: [
          'Z 22 proponowanych VN (HR, Legal, Sales, Dev, QA, Guest, PCI, CCTV, HVAC, Badges, Printers, VoIP itd.) zredukuj projekt do 4–5 VN + 12 SGT.',
          'Policz zaoszczędzone sesje eBGP na Borderach (przy dwóch Borderach: `2 × (22 - 5) = 34` mniej sąsiadów BGP!).',
          'Wskaż 2 przepływy międzygraniczne, które nadal wymagają stanowej inspekcji na zaporze Fusion Firewall.'
        ]
      }
    }
  );

  // 6. sda5c4-policy-ip-sgt-bindings-precedence
  regTopic(
    'cisco',
    'sda5c4-policy-ip-sgt-bindings-precedence',
    {
      title: 'Динамічні привʼязки IP-to-SGT, статичні мапінги SGT і пріоритет джерел',
      designBrief:
        'Забезпечте детерміновану класифікацію IP-to-SGT, коли кілька джерел конкурують за одну й ту саму IP-адресу (динамічна автентифікація ISE, статичний хост CLI, мапінг підмережі, VLAN, SXP, LISP/Cached), використовуючи правила пріоритету привʼязок Cisco TrustSec.',
      overview:
        'Комутатор Catalyst 9000 Fabric Edge або Border може дізнаватися привʼязку IP-to-SGT із **шести різних джерел одночасно**: статичної конфігурації хоста (`CLI`), динамічної автентифікації хоста (`LOCAL` через 802.1X/MAB + SISF Device Tracking), мапінгу `VLAN`, `SXP`, `LISP` (віддалена кінцева точка фабрики) або статичного мапінгу `SUBNET`. Якщо інженер несвідомо додасть широкий мапінг `subnet` або забуде, що **`CLI` може переважати інші джерела**, трафік класифікується під неправильним SGT — спричиняючи неочевидні блокування SGACL.',
      keyConcepts: [
        {
          term: 'Точний порядок пріоритету джерел (IOS XE TrustSec)',
          detail: 'Від найвищого до найнижчого пріоритету на Catalyst 9000 (IOS XE 17.x): **`INTERNAL` (власний/loopback)** > **`LOCAL` (динамічний хост 802.1X/MAB)** > **`CLI` (статичний хост `/32`)** — *перевіряйте для конкретного релізу IOS XE! На деяких платформах/режимах `/32` `CLI` переважає `LOCAL` проти `SXP`* > **`VLAN`** > **`SXP`** > **`SUBNET` (префікс `< /32`)** > **`UNKNOWN` (`0`)**. Завжди перевіряйте активний пріоритет командою `show cts role-based sgt-map all`!'
        },
        {
          term: 'Найдовший префікс (Longest-Prefix Match) + вибір джерела',
          detail: 'Мапінг хоста `/32` завжди перемагає мапінг підмережі `/24` незалежно від нижчого рангу джерела. Лише за однакової довжини префікса пріоритет джерела визначає переможця (наприклад, `/32 LOCAL` перемагає `/32 SXP`).'
        },
        {
          term: 'Залежність динамічних привʼязок від Device Tracking (SISF)',
          detail: '802.1X/MAB автентифікує **MAC-адресу**, а НЕ IP! SD-Access покладається на **SISF (Switch Integrated Security Features / Device Tracking)**, який аналізує ARP/DHCP/ND, щоб прикріпити IPv4/IPv6-адресу кінцевої точки до її автентифікованого SGT та опублікувати її в LISP + ISE.'
        }
      ],
      architectureDetails: [
        'Прихована пастка пріоритету на вузлах Border: додавання широкого `cts role-based sgt-map 10.0.0.0/8 sgt 50` перехоплює неавтентифіковані зовнішні IP — добре як fallback, **доки** точний запис `/32` через SXP не зникне, непомітно перекласифікувавши критичний PCI-сервер у SGT 50!',
        'Приватні розширення IPv6 та хости з кількома IP: один ноутбук може одночасно мати link-local IPv6, тимчасову SLAAC IPv6, DHCPv6 та IPv4-адресу. Політика SISF Device Tracking (`IPDT_MAX_10`) має бути достатнього розміру, щоб вторинні IP не відкидалися з таблиці SGT.',
        'Передумова та попередження про ризик: уникайте жорсткого прописування статичних хостових записів `cts role-based sgt-map` напряму через CLI на Fabric Edge — Catalyst Center трактує CLI-правки як позаплановий дрейф і перезапише їх або увійде в конфлікт із динамічною авторизацією ISE.',
        'Детермінований відкат: видаліть конфліктні статичні CLI-записи командою `no cts role-based sgt-map vrf <VN> <prefix> sgt <tag>` та підтвердіть, що очікуване джерело `LOCAL` або `SXP` чисто зʼявилося знову у `show cts role-based sgt-map all`.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Перевірка конкуруючих привʼязок IP-to-SGT і джерел (Simulated)',
        'Fabric Edge — Перевірка звʼязку SISF Device Tracking з IP-SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts role-based sgt-map vrf CORP_VN 10.10.50.10` повертає `SGT 52 (SXP)` за правилом найдовшого префікса поверх ширшої підмережі `10.10.50.0/24 -> 50 (CLI)`. Device Tracking показує привʼязки IPv4 та IPv6 у стані `REACHABLE` для MAC `0050.56aa.1122`.',
      comparisonTable: {
        title: 'Типові джерела привʼязок IP-to-SGT у Cisco IOS XE',
        headers: ['Тег джерела', 'Як вивчається', 'Гранулярність префікса', 'Типовий пріоритет / роль', 'Ключове операційне застереження'],
        rows: [
          ['`INTERNAL`', 'Власний IP / loopback комутатора', '`/32` або `/128`', 'Найвищий (локальний SGT пристрою)', 'Призначається через CTS env-data / SGT пристрою'],
          ['`LOCAL`', '802.1X / MAB / WebAuth + SISF', '`/32` або `/128`', 'Авторитетне для портів доступу', 'Потребує справного snooping ARP/DHCP/ND'],
          ['`CLI` (хост)', 'Ручний статичний запис `/32`', '`/32` або `/128`', 'Переважає SXP; звірте з LOCAL у релізі', 'Створює дрейф, якщо не керується з ISE/CatC'],
          ['`SXP`', 'Отримано від SXP Speaker (`TCP 64999`)', '`/32` або підмережа', 'Нижче `LOCAL`; вище широкого CLI-subnet', 'Стежте за застарілими записами після обриву лінка'],
          ['`LISP`', 'Вивчено від вузла Control-Plane', '`/32` або `/128`', 'Ідентичність віддаленого хоста фабрики', 'Потребує коректної реєстрації LISP EID'],
          ['`SUBNET` (CLI/ISE)', 'Статичний мапінг префікса (`< /32`)', '`/8`–`/31`', 'Найнижчий ненульовий fallback', 'Широкі префікси маскують непривʼязані хости `SGT 0`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хост успішно проходить 802.1X (`Authz Success`) на ISE, але `show cts role-based sgt-map` НЕ містить запису для його IP',
          causes: [
            'Відсутній SISF Device Tracking (`device-tracking attach-policy`) або перевищено ліміт `IPDT_MAX` на порту.',
            'Хост має статичний IP і не надсилав ARP/gARP/DHCP після завершення автентифікації.'
          ],
          resolution: [
            'Перегляньте `show device-tracking database interface Gi1/0/x`, щоб перевірити стан IP-to-MAC (`REACHABLE`).',
            'Переконайтеся, що політика Catalyst Center `IPDT_MAX_10` прикріплена, і пропінгуйте хост з Anycast Gateway для ініціювання виявлення ARP.'
          ]
        },
        {
          symptom: 'Зовнішній AD-сервер отримує неправильний SGT `50` замість `52` після перезавантаження Border',
          causes: [
            'Піринг SXP до ISE ще відновлювався, тому спрацювало ширше статичне правило `/24` fallback (`50`), поки не завантажилися записи `/32` SXP.'
          ],
          resolution: [
            'Переконайтеся, що `show cts sxp connections brief` показує `On`, і перевірте `show cts role-based sgt-map vrf CORP_VN <IP>`, щоб підтвердити перезапис `/24` fallback записом `/32 SXP`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому привʼязка `/32` SXP перемагає привʼязку підмережі `/24` CLI на SD-Access Border?',
          a: 'B1-B2: TrustSec спочатку виконує пошук найдовшого префікса (longest-prefix match) і лише потім порівнює пріоритет джерела привʼязки. Детальніше рівня Senior: Як і у звичайній таблиці маршрутизації RIB, точніший запис хоста `/32` завжди перемагає агрегат `/24` незалежно від того, чи прийшов `/24` зі статичного CLI. Це дозволяє безпечно розгортати грубі fallback-підмережі, перевизначаючи окремі сервери точними `/32` SXP-записами.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому неправильна конфігурація SISF Device Tracking на порту Fabric Edge ламає мапінг IP-to-SGT?',
          a: 'B1-B2: 802.1X/MAB автентифікує MAC-адресу рівня 2, а не IP-адресу. Детальніше рівня Senior: SISF перехоплює DHCP, ARP і IPv6 Neighbor Discovery, щоб зіставити активні IPv4/IPv6-адреси з кожною MAC-адресою. Без цього запису IP-MAC комутатор не може опублікувати привʼязку IP-SGT у LISP/TrustSec або коректно позначити маршрутизовані пакети.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час дивних відкидань пакетів архітекторам слід перевіряти і `sgt-map` у площині керування IOS XE, І апаратну таблицю `platform software fed`?',
          a: 'B1-B2: Іноді програмна таблиця CPU показує правильний SGT, тоді як апаратна таблиця ASIC застаріла або не змогла запрограмуватися. Детальніше рівня Senior: Розсинхронізація між IOSd і FED (Forwarding Engine Driver) виникає при вичерпанні TCAM або рідкісних дефектах IOS XE. Порівняння `show cts role-based sgt-map` із `show platform software fed switch active cts ...` миттєво локалізує розбіжність між ПЗ та ASIC.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому небезпека використання `cts role-based sgt-map 0.0.0.0/0 sgt X` на вузлі Border?',
          a: 'B1-B2: Це маскує кожну неавтентифіковану або невідому зовнішню IP-адресу під довірений SGT, обходячи контроль `SGT 0`. Детальніше рівня Senior: Привʼязка маршруту за замовчуванням до ненульового SGT фактично перетворює невідомий Інтернет-/партнерський трафік на відому групу, руйнуючи принцип найменших привілеїв SGACL і видимість непривʼязаних внутрішніх підмереж під час впровадження Audit/Monitor.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розвʼяжіть конфлікти пріоритету багатоджерельних привʼязок IP-to-SGT',
        objectives: [
          'Спрогнозувати переможний SGT для 5 комбінацій префіксів/джерел, що перекриваються',
          'Перевірити dual-stack (IPv4 + IPv6) привʼязки SISF Device Tracking'
        ],
        steps: [
          'Дано: `10.10.50.0/24 (CLI -> 50)`, `10.10.50.10/32 (SXP -> 52)` і `10.10.50.10/32 (LOCAL -> 54)`. Визначте переможця на Fabric Edge і поясніть чому.',
          'Простежте, що станеться, якщо ноутбук Windows увімкне тимчасові IPv6-адреси на порту з політикою `IPDT_MAX_2`.',
          'Задокументуйте точні CLI-команди для порівняння привʼязок у площині керування проти ASIC FED.'
        ]
      }
    },
    {
      title: 'Dynamiczne powiązania IP-to-SGT, statyczne mapowania SGT i pierwszeństwo źródeł',
      designBrief:
        'Kontroluj deterministyczną klasyfikację IP-to-SGT, gdy wiele źródeł konkuruje o ten sam adres IP (dynamiczne uwierzytelnianie ISE, statyczny host CLI, mapowanie podsieci, VLAN, SXP, LISP/Cached), wykorzystując reguły pierwszeństwa powiązań Cisco TrustSec.',
      overview:
        'Przełącznik Catalyst 9000 Fabric Edge lub Border może poznawać powiązanie IP-to-SGT z **sześciu różnych źródeł jednocześnie**: statycznej konfiguracji hosta (`CLI`), dynamicznego uwierzytelniania hosta (`LOCAL` przez 802.1X/MAB + SISF Device Tracking), mapowania `VLAN`, `SXP`, `LISP` (zdalny endpoint fabryki) lub statycznego mapowania `SUBNET`. Jeśli inżynier nieświadomie doda szerokie mapowanie `subnet` albo zapomni, że **`CLI` może nadpisywać inne źródła**, ruch otrzymuje błędny SGT — powodując trudne do zdiagnozowania odrzucenia SGACL.',
      keyConcepts: [
        {
          term: 'Dokładna kolejność pierwszeństwa źródeł (IOS XE TrustSec)',
          detail: 'Od najwyższego do najniższego priorytetu na Catalyst 9000 (IOS XE 17.x): **`INTERNAL` (własny/loopback)** > **`LOCAL` (dynamiczny host 802.1X/MAB)** > **`CLI` (statyczny host `/32`)** — *zweryfikuj dla konkretnej wersji IOS XE! Na niektórych platformach/trybach host `/32` `CLI` wygrywa z `LOCAL` vs `SXP`* > **`VLAN`** > **`SXP`** > **`SUBNET` (prefiks `< /32`)** > **`UNKNOWN` (`0`)**. Zawsze sprawdzaj aktywne pierwszeństwo przez `show cts role-based sgt-map all`!'
        },
        {
          term: 'Najdłuższy prefiks (Longest-Prefix Match) + rozstrzyganie źródłem',
          detail: 'Mapowanie hosta `/32` zawsze wygrywa z mapowaniem podsieci `/24` niezależnie od niższego rzędu źródła. Dopiero gdy długości prefiksów są równe, priorytet źródła wskazuje zwycięzcę (np. `/32 LOCAL` wygrywa z `/32 SXP`).'
        },
        {
          term: 'Zależność dynamicznych powiązań od Device Tracking (SISF)',
          detail: '802.1X/MAB uwierzytelnia **adres MAC**, a NIE IP! SD-Access opiera się na **SISF (Switch Integrated Security Features / Device Tracking)** nasłuchującym ARP/DHCP/ND, aby powiązać adres IPv4/IPv6 punktu końcowego z jego uwierzytelnionym SGT i opublikować go w LISP + ISE.'
        }
      ],
      architectureDetails: [
        'Cicha pułapka pierwszeństwa na węzłach Border: dodanie szerokiego wpisu `cts role-based sgt-map 10.0.0.0/8 sgt 50` wyłapuje nieuwierzytelnione zewnętrzne IP — to dobry fallback, **dopóki** dokładny wpis `/32` przez SXP nie przestanie przychodzić, po cichu przeklasyfikowując krytyczny serwer PCI jako SGT 50!',
        'Rozszerzenia prywatności IPv6 i hosty wieloadresowe: jeden laptop może równocześnie posiadać link-local IPv6, tymczasowy adres SLAAC IPv6, DHCPv6 i adres IPv4. Polityka SISF Device Tracking (`IPDT_MAX_10`) musi mieć odpowiedni rozmiar, aby dodatkowe adresy IP nie wypadały z tabeli SGT.',
        'Warunek wstępny i ostrzeżenie o ryzyku: unikaj ręcznego wpisywania statycznych wpisów `cts role-based sgt-map` na CLI węzła Fabric Edge — Catalyst Center traktuje ręczne wpisy jako dryf konfiguracyjny i nadpisze je albo wejdzie w konflikt z dynamiczną autoryzacją ISE.',
        'Deterministyczne wycofanie: usuń kolidujące statyczne wpisy CLI poleceniem `no cts role-based sgt-map vrf <VN> <prefix> sgt <tag>` i potwierdź, że oczekiwane źródło `LOCAL` lub `SXP` poprawnie wróciło w `show cts role-based sgt-map all`.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Inspekcja konkurujących powiązań IP-to-SGT i źródeł (Simulated)',
        'Fabric Edge — Inspekcja powiązania SISF Device Tracking z IP-SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts role-based sgt-map vrf CORP_VN 10.10.50.10` rozwiązuje się do `SGT 52 (SXP)` dzięki dopasowaniu najdłuższego prefiksu nad szerszą regułą `10.10.50.0/24 -> 50 (CLI)`. Device Tracking wyświetla powiązania IPv4 i IPv6 w stanie `REACHABLE` dla MAC `0050.56aa.1122`.',
      comparisonTable: {
        title: 'Typowe źródła powiązań IP-to-SGT w Cisco IOS XE',
        headers: ['Tag źródła', 'Sposób nauki', 'Szczegółowość prefiksu', 'Typowy priorytet / rola', 'Kluczowa uwaga operacyjna'],
        rows: [
          ['`INTERNAL`', 'Własne IP / loopback przełącznika', '`/32` lub `/128`', 'Najwyższy (lokalny SGT urządzenia)', 'Przypisywany przez CTS env-data / SGT urządzenia'],
          ['`LOCAL`', '802.1X / MAB / WebAuth + SISF', '`/32` lub `/128`', 'Autorytatywny dla portów dostępowych', 'Wymaga sprawnego snooping ARP/DHCP/ND'],
          ['`CLI` (host)', 'Ręczny statyczny wpis `/32`', '`/32` lub `/128`', 'Nadpisuje SXP; sprawdź vs LOCAL w wersji', 'Tworzy dryf poza kontrolą ISE/CatC'],
          ['`SXP`', 'Otrzymane z SXP Speaker (`TCP 64999`)', '`/32` lub podsieć', 'Poniżej `LOCAL`; powyżej szerokiego CLI-subnet', 'Uważaj na nieaktualne wpisy po utracie łącza'],
          ['`LISP`', 'Poznane z węzła Control-Plane', '`/32` lub `/128`', 'Tożsamość zdalnego hosta fabryki', 'Wymaga poprawnej rejestracji LISP EID'],
          ['`SUBNET` (CLI/ISE)', 'Statyczne mapowanie prefiksu (`< /32`)', '`/8`–`/31`', 'Najniższy niezerowy fallback', 'Szerokie prefiksy maskują niezmapowane hosty `SGT 0`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host pomyślnie przechodzi 802.1X (`Authz Success`) na ISE, lecz `show cts role-based sgt-map` NIE pokazuje wpisu dla jego IP',
          causes: [
            'Brakuje SISF Device Tracking (`device-tracking attach-policy`) lub przekroczono limit `IPDT_MAX` na porcie.',
            'Host ma statyczny adres IP i nie wyemitował ARP/gARP/DHCP od czasu zakończenia uwierzytelnienia.'
          ],
          resolution: [
            'Sprawdź `show device-tracking database interface Gi1/0/x`, aby potwierdzić stan IP-to-MAC (`REACHABLE`).',
            'Zweryfikuj przypięcie polityki Catalyst Center `IPDT_MAX_10` i wyślij ping do hosta z Anycast Gateway, aby wymusić odkrycie ARP.'
          ]
        },
        {
          symptom: 'Zewnętrzny serwer AD otrzymuje błędny SGT `50` zamiast `52` po restarcie Bordera',
          causes: [
            'Sesja SXP do ISE jeszcze się łączyła, więc szersza statyczna reguła `/24` fallback (`50`) dopasowywała ruch do czasu pobrania wpisów `/32` SXP.'
          ],
          resolution: [
            'Upewnij się, że `show cts sxp connections brief` ma status `On`, i sprawdź `show cts role-based sgt-map vrf CORP_VN <IP>`, czy `/32 SXP` nadpisał fallback `/24`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego powiązanie `/32` SXP wygrywa z mapowaniem podsieci `/24` CLI na SD-Access Border?',
          a: 'B1-B2: TrustSec najpierw wykonuje dopasowanie najdłuższego prefiksu (longest-prefix match), a dopiero potem sprawdza priorytet źródła. Szczegół Senior: Podobnie jak w tabeli routingu RIB, bardziej szczegółowy wpis hosta `/32` zawsze wygrywa z agregatem `/24` niezależnie od tego, czy `/24` pochodzi ze statycznego CLI. Pozwala to bezpiecznie utrzymywać ogólne fallbacki podsieci i nadpisywać pojedyncze serwery wpisami `/32` SXP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego błędna konfiguracja SISF Device Tracking na porcie Fabric Edge psuje mapowanie IP-to-SGT?',
          a: 'B1-B2: 802.1X/MAB uwierzytelnia adres MAC warstwy 2, a nie adres IP. Szczegół Senior: SISF analizuje DHCP, ARP i IPv6 Neighbor Discovery, aby skorelować aktywne adresy IPv4/IPv6 każdego MAC. Bez tego rekordu IP-MAC przełącznik nie może opublikować powiązania IP-SGT do LISP/TrustSec ani poprawnie oznaczać pakietów routowanych.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przy nietypowych odrzuceniach pakietów architekci powinni sprawdzać zarówno `sgt-map` płaszczyzny sterowania IOS XE, jak i tabelę sprzętową `platform software fed`?',
          a: 'B1-B2: Czasem programowa tabela CPU pokazuje poprawny SGT, podczas gdy tabela sprzętowa ASIC jest nieaktualna lub nie została zaprogramowana. Szczegół Senior: Rozbieżności między IOSd a FED (Forwarding Engine Driver) zdarzają się przy wyczerpaniu TCAM lub rzadkich defektach IOS XE. Porównanie `show cts role-based sgt-map` z `show platform software fed switch active cts ...` natychmiast wskazuje desynchronizację między oprogramowaniem a ASIC.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ryzyko niesie wpis `cts role-based sgt-map 0.0.0.0/0 sgt X` na węźle Border?',
          a: 'B1-B2: Maskuje każdy nieuwierzytelniony lub nieznany zewnętrzny adres IP pod zaufanym SGT, omijając kontrolę `SGT 0`. Szczegół Senior: Mapowanie trasy domyślnej na niezerowy SGT zamienia nieznany ruch z Internetu lub sieci partnera w znaną grupę, łamiąc zasadę najmniejszych uprawnień SGACL i odbierając widoczność niezmapowanych podsieci wewnętrznych podczas audytu/Monitor Mode.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozwiąż konflikty pierwszeństwa wieloźródłowych powiązań IP-to-SGT',
        objectives: [
          'Przewidzieć zwycięski SGT dla 5 nakładających się kombinacji prefiksów i źródeł',
          'Zweryfikować powiązania dual-stack (IPv4 + IPv6) SISF Device Tracking'
        ],
        steps: [
          'Dane: `10.10.50.0/24 (CLI -> 50)`, `10.10.50.10/32 (SXP -> 52)` oraz `10.10.50.10/32 (LOCAL -> 54)`. Wskaż zwycięzcę na Fabric Edge i uzasadnij.',
          'Prześledź skutek włączenia tymczasowych adresów IPv6 na laptopie Windows podłączonym do portu z polityką `IPDT_MAX_2`.',
          'Zapisz dokładne polecenia CLI do porównania powiązań płaszczyzny sterowania z tabelą ASIC FED.'
        ]
      }
    }
  );

  // 7. sda5c4-policy-matrix-rollout-modes
  regTopic(
    'cisco',
    'sda5c4-policy-matrix-rollout-modes',
    {
      title: 'Впровадження матриці політик Cisco TrustSec: Monitor Mode, Audit, Selective Enforce, Full Enforce',
      designBrief:
        'Мінімізуйте ризики застосування корпоративних SGACL TrustSec за допомогою дисциплінованого 4-етапного розгортання — Monitor Mode, аудит лічильників/потоків, вибіркове застосування комірок (Selective Enforce) та повне застосування (Full Enforce) — із вимірюваними критеріями переходу без простоїв і миттєвим відкатом на рівні окремої комірки.',
      overview:
        'Увімкнення **Full Enforcement (`Deny`)** у кампусі на 10 000 користувачів за одне вікно обслуговування небезпечне для карʼєри. Продакшн-розгортання SD-Access використовують **4-етапне поетапне впровадження** у Cisco ISE / Catalyst Center: (1) **Monitor Mode (прапорець `monitor` на SGACL або комірку матриці)** фіксує, що *було б* відкинуто, без втрати жодного пакета, (2) **Audit & Tuning** аналізує логи потоків/лічильники для виявлення тіньових додатків (старий SNMP, спулери друку, порти SCCM), (3) **Selective Enforce** вмикає блокування спершу для низькоризикових/високоцінних комірок (наприклад, `Guest -> Corp`, `IoT -> PCI`, `Contractors -> Prod`), і (4) **Full Enforce** закриває решту east-west комірок та наостанок посилює Default `Unknown (0)`.',
      keyConcepts: [
        {
          term: 'Механіка Monitor Mode проти Permit-Log',
          detail: 'У ISE/IOS XE SGACL у режимі **Monitor Mode** містить справжні ACE `deny` з **увімкненим прапорцем monitor**: апаратний ASIC зіставляє ACE, інкрементує лічильник `Monitored` / `HW-Monitor` **і все одно пропускає пакет**. Попередження: НЕ плутайте `deny ... log` (перенаправляє пакети на CPU комутатора й обвалює пропускну здатність!) із **TrustSec Monitor Mode** (апаратні лічильники, нуль punt!).'
        },
        {
          term: 'Спочатку високоцінні (порядок Selective Enforce)',
          detail: 'Застосовуйте політики за спаданням співвідношення «виграш у безпеці / радіус ураження»: (1) `Unauthenticated / Quarantine -> Any`, (2) `Contractors / IoT / Cameras / Printers -> Corp Servers та Peer-to-Peer`, (3) `Employees -> PCI / Admin / OT`, і (4) `Unknown (0) -> Any` **останнім**.'
        },
        {
          term: 'Керовані вікна змін і покоміркове перемикання',
          detail: 'Кожна комірка SGACL перемикається незалежно між Monitor і Enforce через RADIUS CoA — якщо застосування ламає прихований фінансовий додаток, ви перемикаєте **лише цю одну комірку** назад у Monitor за < 30 секунд без вимкнення TrustSec у всьому кампусі.'
        }
      ],
      architectureDetails: [
        'Дисципліна скидання апаратних лічильників: завжди фіксуйте часові мітки бази та очищуйте лічильники (`clear cts role-based counters`) одразу після входу в Monitor Mode, а потім спостерігайте **щонайменше один повний бізнес-цикл** (включно з резервним копіюванням наприкінці місяця, patch Tuesday і квартальними аудитами!) перед увімкненням блокування для критичних серверних комірок.',
        'Попередження про CPU Punt (ключове слово `log`): додавання `log` до високонавантажених ACE у SGACL на Catalyst 9300/9500 примушує потоки перенаправлятися на CPU площини керування (`IOSd`). Замість `log` використовуйте **апаратні лічильники ASIC** (`show cts role-based counters`) або **Flexible NetFlow / Encrypted Traffic Analytics** з експортом у Stealthwatch/SIEM!',
        'Передумова та попередження про ризик: ніколи не вимикайте глобальний перемикач ISE `RBACL Monitor All` зненацька — якщо десятки старих SGACL створювалися у припущенні, що Monitor All активний, його вимкнення увімкне блокування **всіх** них одночасно на кожному комутаторі.',
        'Детермінований відкат: перемкніть проблемну комірку назад у `Monitor` в ISE TrustSec Matrix (або Catalyst Center Group-Based Access Control) і натисніть `Deploy`; CoA відновлює пересилання пакетів за лічені секунди, зберігаючи видимість лічильників для RCA.'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Перевірка лічильників Monitor Mode без відкидання трафіку (Simulated)',
        'Перевірка перед впровадженням — переконатися, що глобальний перемикач Monitor вимкнено перед Selective Enforce (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts role-based counters` відображає ненульові спрацювання `HW-Monitor` (`842`) при `HW-Denied = 0` для `Printers (12) -> Employees (4)`, підтверджуючи, що Monitor Mode відстежує потенційні блокування в ASIC без простою продакшну та без punt на CPU.',
      comparisonTable: {
        title: '4-етапний план впровадження матриці політик Cisco TrustSec',
        headers: ['Етап', 'Типова тривалість', 'Поведінка відкидання', 'Основні інструменти', 'Критерій переходу далі'],
        rows: [
          ['**1. Monitor Mode**', '2–4 тижні', 'Нуль відкидань (рахує `HW-Monitor`)', 'ISE Matrix + `show cts role-based counters` + NetFlow', 'Усі top talkers і тіньові додатки зіставлені з SGT'],
          ['**2. Audit & Tune**', '2–4 тижні (1 кінець місяця)', 'Нуль відкидань (уточнення ACE)', 'SIEM/SNA/Catalyst Center GBAC Analytics', 'Спрацювань `HW-Monitor` = 0 або підтверджено шкідливі'],
          ['**3. Selective Enforce**', '4–8 тижнів (хвилями)', 'Блокує ЛИШЕ обрані комірки', 'Покомірковий перемикач Enforce через CoA', 'Нуль тікетів Sev-1/Sev-2 на хвилю'],
          ['**4. Full Enforce**', 'Постійна експлуатація', 'Усі комірки + посилений `Unknown (0)`', 'Щоквартальний огляд матриці + автоперевірки CI/CD', '100% покриття політик і задокументовані винятки']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комірку переведено з Monitor у Enforce в ISE, але комутатори продовжують пропускати заборонений трафік і збільшувати `HW-Monitor`',
          causes: [
            'На комутаторі Fabric Edge все ще активний локальний CLI-прапорець `cts role-based monitor` (`RBACL Monitor All = TRUE`).',
            'Оновлення CoA не дійшло до комутатора через блокування `UDP 1700` міжмережевим екраном.'
          ],
          resolution: [
            'Виконайте `show cts role-based permissions from X to Y` і перевірте значення `RBACL Monitor All`.',
            'Приберіть глобальний CLI-прапорець monitor лише після перевірки готовності всіх інших комірок, потім виконайте `cts refresh policy`.'
          ]
        },
        {
          symptom: 'CPU Fabric Edge підскакує до 85% одразу після ввімкнення деталізованої політики аудиту SGACL',
          causes: [
            'Інженер додав ключове слово `log` до високонавантажених ACE `permit`/`deny` замість використання апаратного TrustSec Monitor Mode або NetFlow.'
          ],
          resolution: [
            'Негайно приберіть ключове слово `log` з ACE SGACL через ISE і покладайтеся на лічильники `HW-Monitor` / `HW-Denied` плюс апаратний експорт NetFlow/Stealthwatch.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка різниця між TrustSec Monitor Mode і додаванням ключового слова `log` до ACE у SGACL?',
          a: 'B1-B2: Monitor Mode безпечно рахує потенційні блокування в апаратному забезпеченні; `log` перенаправляє пакети на CPU комутатора і може обвалити продуктивність. Детальніше рівня Senior: У режимі Monitor Mode ASIC зіставляє ACE та збільшує лічильники `HW-Monitor`, пересилаючи пакети на лінійній швидкості. Додавання `log` на активних потоках змушує відправляти кожен відповідний пакет на CPU (обмежується та перевантажує процесор), що робить його небезпечним для загальнокампусного аудиту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому вікно аудиту має охоплювати щонайменше один повний цикл кінця місяця перед переведенням серверних SGACL у Full Enforce?',
          a: 'B1-B2: Рідкісні планові завдання (резервне копіювання, білінг, патчінг, скани комплаєнсу) запускаються щомісяця й можуть не потрапити у 48-годинний тест. Детальніше рівня Senior: 72-годинний прогін Monitor Mode регулярно пропускає щомісячні агенти бекапів, patch Tuesday SCCM і квартальні фінансові експорти. Щонайменше 30 днів — бажано разом із NetFlow для точного визначення портів призначення — усувають несподівані збої Sev-1.',
          difficulty: 'Senior'
        },
        {
          q: 'У якому порядку слід вибірково застосовувати комірки в greenfield/brownfield кампусі?',
          a: 'B1-B2: Починайте з груп із малим радіусом ураження та високим ризиком (IoT, Printers, Cameras, Contractors, Quarantine), залишаючи Core Infrastructure та `Unknown (0)` наостанок. Детальніше рівня Senior: Блокування `Printers -> Printers` або `Cameras -> Corp` миттєво зменшує поверхню латеральної атаки з мінімальним бізнес-ризиком. Посилення `Unknown (0) -> Any` є строго фінальним кроком після аудиту привʼязок SGT для всіх зовнішніх підмереж і серверів.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо ввімкнення `Employees -> Finance_Servers` зламало критичний застарілий додаток о 10:00 ранку, який найшвидший точковий відкат?',
          a: 'B1-B2: Перемкніть лише цю єдину комірку матриці назад у Monitor Mode в ISE/Catalyst Center і натисніть deploy. Детальніше рівня Senior: ISE надішле CoA (`UDP 1700`), який зачепить виключно комірку `{Employees, Finance_Servers}`, відновивши звʼязок менш ніж за 30 секунд при збереженні всіх інших активних SGACL та продовженні збору `HW-Monitor` для пошуку відсутнього порту TCP/UDP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудуйте 4-хвильовий графік Selective Enforcement та плейбук відкату',
        objectives: [
          'Проранжувати 10 комірок матриці за співвідношенням виграшу безпеки до радіусу ураження',
          'Визначити кількісні критерії переведення з Monitor до Enforce'
        ],
        steps: [
          'Розподіліть 10 пар SGT (наприклад, `Guest -> Corp`, `Cameras -> Servers`, `Contractors -> Prod`, `Employees -> PCI`, `Unknown -> Any`) по хвилях 1–4.',
          'Укажіть точні кроки перевірки `show cts role-based counters` і NetFlow за 24 години до та через 1 годину після кожної хвилі.',
          'Напишіть 3-крокову процедуру точкового відкату, якщо хвиля 3 спричинить таймаут додатку (без глобального вимкнення `cts role-based enforcement`!).'
        ]
      }
    },
    {
      title: 'Wdrażanie macierzy polityk Cisco TrustSec: Monitor Mode, Audit, Selective Enforce, Full Enforce',
      designBrief:
        'Ogranicz ryzyko egzekwowania korporacyjnych list SGACL TrustSec dzięki zdyscyplinowanemu 4-etapowemu wdrożeniu — Monitor Mode, audyt liczników/przepływów, selektywne egzekwowanie komórek (Selective Enforce) oraz pełne egzekwowanie (Full Enforce) — z mierzalnymi bramkami wyjścia bez przestoju i natychmiastowym wycofaniem pojedynczej komórki.',
      overview:
        'Włączenie **Full Enforcement (`Deny`)** w kampusie na 10 000 użytkowników podczas jednego okna serwisowego to ogromne ryzyko operacyjne. Wdrożenia produkcyjne SD-Access stosują **4-etapowy rollout** w Cisco ISE / Catalyst Center: (1) **Monitor Mode (flaga `monitor` dla SGACL lub komórki macierzy)** rejestruje, co *zostałoby* odrzucone bez gubienia ani jednego pakietu, (2) **Audit & Tuning** analizuje logi przepływów i liczniki w celu wykrycia aplikacji w cieniu (stary SNMP, kolejki druku, porty SCCM), (3) **Selective Enforce** egzekwuje najpierw komórki o małym promieniu rażenia i dużej wartości bezpieczeństwa (np. `Guest -> Corp`, `IoT -> PCI`, `Contractors -> Prod`), a (4) **Full Enforce** zamyka pozostałe komórki east-west i na samym końcu utwardza Default `Unknown (0)`.',
      keyConcepts: [
        {
          term: 'Mechanika Monitor Mode vs Permit-Log',
          detail: 'W ISE/IOS XE lista SGACL w trybie **Monitor Mode** zawiera prawdziwe reguły `deny` z **włączoną flagą monitor**: układ ASIC dopasowuje wpis ACE, zwiększa licznik `Monitored` / `HW-Monitor` **i nadal przekazuje pakiet**. Ostrzeżenie: NIE myl `deny ... log` (przekierowuje pakiety do CPU przełącznika i dławi przepustowość!) z **TrustSec Monitor Mode** (liczniki sprzętowe, zero punt!).'
        },
        {
          term: 'Najpierw wysoka wartość (kolejność Selective Enforce)',
          detail: 'Wdrażaj reguły w malejącej kolejności stosunku ryzyka do promienia rażenia: (1) `Unauthenticated / Quarantine -> Any`, (2) `Contractors / IoT / Cameras / Printers -> Corp Servers i Peer-to-Peer`, (3) `Employees -> PCI / Admin / OT`, a (4) `Unknown (0) -> Any` **jako ostatnie**.'
        },
        {
          term: 'Kontrolowane okna zmian i przełączanie per komórka',
          detail: 'Każda komórka SGACL przełącza się niezależnie między Monitor a Enforce przez RADIUS CoA — jeśli egzekwowanie zepsuje ukrytą aplikację finansową, cofasz **wyłącznie tę jedną komórkę** do Monitor w < 30 sekund bez wyłączania TrustSec w całym kampusie.'
        }
      ],
      architectureDetails: [
        'Dyscyplina zerowania liczników sprzętowych: zawsze zapisuj znaczniki czasu i czyść liczniki (`clear cts role-based counters`) zaraz po wejściu w Monitor Mode, a następnie obserwuj **co najmniej jeden pełny cykl biznesowy** (włącznie z kopiami na koniec miesiąca, patch Tuesday i audytami kwartalnymi!) przed egzekwowaniem krytycznych komórek serwerowych.',
        'Ostrzeżenie o CPU Punt (słowo kluczowe `log`): dodanie `log` do intensywnych wpisów ACE na przełącznikach Catalyst 9300/9500 kieruje dopasowane przepływy do CPU płaszczyzny sterowania (`IOSd`). Zamiast `log` używaj **sprzętowych liczników ASIC** (`show cts role-based counters`) lub **Flexible NetFlow / Encrypted Traffic Analytics** eksportowanych do Stealthwatch/SIEM!',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie wyłączaj niespodziewanie globalnego przełącznika ISE `RBACL Monitor All` — jeśli dziesiątki starszych SGACL napisano przy założeniu aktywnego Monitor All, jego wyłączenie wymusi **wszystkie** naraz na każdym przełączniku.',
        'Deterministyczne wycofanie: przełącz problematyczną komórkę z powrotem na `Monitor` w ISE TrustSec Matrix (lub Catalyst Center Group-Based Access Control) i uruchom `Deploy`; CoA przywraca ruch w kilka sekund, zachowując liczniki do RCA.'
      ],
      cliTitles: [
        'Fabric Edge (IOS XE 17.12) — Inspekcja liczników Monitor Mode bez odrzucania ruchu (Simulated)',
        'Sprawdzenie wdrożeniowe — upewnienie się, że globalne nadpisanie Monitor jest wyłączone przed Selective Enforce (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show cts role-based counters` wykazuje niezerowe trafienia `HW-Monitor` (`842`) przy `HW-Denied = 0` dla `Printers (12) -> Employees (4)`, potwierdzając, że Monitor Mode zlicza potencjalne odrzucenia w sprzęcie ASIC bez przestoju produkcyjnego i bez punt do CPU.',
      comparisonTable: {
        title: '4-etapowy plan wdrożenia macierzy polityk Cisco TrustSec',
        headers: ['Etap', 'Typowy czas', 'Zachowanie odrzucania', 'Główne narzędzia', 'Bramka przejścia dalej'],
        rows: [
          ['**1. Monitor Mode**', '2–4 tygodnie', 'Zero odrzuceń (zlicza `HW-Monitor`)', 'ISE Matrix + `show cts role-based counters` + NetFlow', 'Wszystkie top talkers i aplikacje w cieniu zmapowane na SGT'],
          ['**2. Audit & Tune**', '2–4 tygodnie (1 koniec miesiąca)', 'Zero odrzuceń (strojenie ACE)', 'SIEM/SNA/Catalyst Center GBAC Analytics', '`HW-Monitor` = 0 lub potwierdzone jako złośliwe'],
          ['**3. Selective Enforce**', '4–8 tygodni (falami)', 'Odrzuca TYLKO wybrane komórki', 'Przełącznik Enforce per komórka przez CoA', 'Zero zgłoszeń Sev-1/Sev-2 na falę'],
          ['**4. Full Enforce**', 'Utrzymanie ciągłe', 'Wszystkie komórki + utwardzony `Unknown (0)`', 'Kwartalny przegląd macierzy + testy CI/CD', '100% pokrycia polityki i udokumentowane wyjątki']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Komórkę przestawiono z Monitor na Enforce w ISE, ale przełączniki nadal przepuszczają zabroniony ruch i zwiększają `HW-Monitor`',
          causes: [
            'Lokalne nadpisanie CLI `cts role-based monitor` (`RBACL Monitor All = TRUE`) jest nadal aktywne na przełączniku Fabric Edge.',
            'Odświeżenie CoA nie dotarło do przełącznika z powodu blokady `UDP 1700` na zaporze.'
          ],
          resolution: [
            'Uruchom `show cts role-based permissions from X to Y` i sprawdź wartość `RBACL Monitor All`.',
            'Usuń globalne nadpisanie monitor w CLI dopiero po upewnieniu się, że pozostałe komórki są gotowe, a następnie wykonaj `cts refresh policy`.'
          ]
        },
        {
          symptom: 'CPU przełącznika Fabric Edge skacze do 85% natychmiast po włączeniu szczegółowej polityki audytu SGACL',
          causes: [
            'Inżynier dodał słowo kluczowe `log` do ruchliwych reguł `permit`/`deny` zamiast używać sprzętowego TrustSec Monitor Mode lub NetFlow.'
          ],
          resolution: [
            'Natychmiast usuń słowo kluczowe `log` z wpisów ACE SGACL przez ISE i oprzyj się na licznikach `HW-Monitor` / `HW-Denied` oraz sprzętowym eksporcie NetFlow/Stealthwatch.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym różni się TrustSec Monitor Mode od dodania słowa kluczowego `log` do wpisu ACE w SGACL?',
          a: 'B1-B2: Monitor Mode bezpiecznie zlicza niedoszłe odrzucenia sprzętowo; `log` kieruje pasujące pakiety do CPU przełącznika i może załamać wydajność. Szczegół Senior: W trybie Monitor Mode ASIC dopasowuje reguły ACE i zwiększa liczniki `HW-Monitor`, przekazując pakiety z pełną prędkością. Dodanie `log` dla dużego ruchu powoduje punt-to-CPU każdego pasującego pakietu (ograniczanie przepływu i skok CPU), co czyni tę opcję niebezpieczną w audycie całego kampusu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego okno audytu powinno obejmować co najmniej jeden pełny koniec miesiąca przed przełączeniem serwerowych SGACL na Full Enforce?',
          a: 'B1-B2: Rzadkie zadania cykliczne (kopie zapasowe, rozliczenia, łatanie, skany zgodności) uruchamiają się raz w miesiącu i łatwo je pominąć w teście 48-godzinnym. Szczegół Senior: Audyt trwający 72 godziny zwykle nie wykrywa miesięcznych backupów, ruchu patch Tuesday SCCM ani kwartalnych eksportów finansowych. Co najmniej 30 dni — najlepiej z NetFlow mapującym konkretne porty docelowe — eliminuje niespodziewane awarie Sev-1.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej kolejności należy wybiórczo egzekwować komórki w kampusie greenfield/brownfield?',
          a: 'B1-B2: Zacznij od grup o małym promieniu rażenia i wysokim ryzyku (IoT, Printers, Cameras, Contractors, Quarantine), zostawiając infrastrukturę kluczową i `Unknown (0)` na koniec. Szczegół Senior: Zablokowanie `Printers -> Printers` lub `Cameras -> Corp` od razu zmniejsza powierzchnię ataku bocznego przy minimalnym ryzyku biznesowym. Zaostrzenie `Unknown (0) -> Any` jest ściśle ostatnim krokiem po audycie mapowań SGT dla wszystkich zewnętrznych podsieci i serwerów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli egzekwowanie `Employees -> Finance_Servers` zablokowało krytyczną starszą aplikację o 10:00 rano, jakie jest najszybsze punktowe wycofanie?',
          a: 'B1-B2: Przełącz wyłącznie tę jedną komórkę macierzy z powrotem na Monitor Mode w ISE/Catalyst Center i wykonaj deploy. Szczegół Senior: ISE wysyła CoA (`UDP 1700`) obejmujący jedynie komórkę `{Employees, Finance_Servers}`, przywracając łączność w mniej niż 30 sekund przy zachowaniu pozostałych egzekwowanych SGACL oraz liczników `HW-Monitor` wskazujących brakujący port TCP/UDP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbuduj 4-falowy harmonogram Selective Enforcement i playbook wycofania',
        objectives: [
          'Uszeregować 10 komórek macierzy według zysku bezpieczeństwa względem promienia rażenia',
          'Określić ilościowe kryteria awansu z Monitor do Enforce'
        ],
        steps: [
          'Podziel 10 par SGT (np. `Guest -> Corp`, `Cameras -> Servers`, `Contractors -> Prod`, `Employees -> PCI`, `Unknown -> Any`) na fale 1–4.',
          'Wskaż dokładne kroki weryfikacji `show cts role-based counters` i NetFlow 24 godziny przed oraz 1 godzinę po każdej fali.',
          'Napisz 3-etapową procedurę punktowego wycofania na wypadek przekroczenia czasu odpowiedzi aplikacji w fali 3 (bez globalnego wyłączania `cts role-based enforcement`!).'
        ]
      }
    }
  );

  // 8. sda5c4-policy-tcam-scale-c9k
  regTopic(
    'cisco',
    'sda5c4-policy-tcam-scale-c9k',
    {
      title: 'Споживання ресурсів TCAM для SGACL та обмеження масштабу матриці на Catalyst 9200/9300/9500',
      designBrief:
        'Точно розраховуйте розгортання SGACL TrustSec відносно бюджету TCAM UADP ASIC на платформах Catalyst 9200, 9300 і 9500, щоб запобігти тихому переходу на програмну обробку CPU, помилкам `TCAM_FULL` та асиметричним відкиданням у міру зростання кількості SGT.',
      overview:
        'Хоча Cisco TrustSec масштабується **на порядки краще** за IP-ACL (обʼєднуючи 10 000 IP під 1 SGT), **памʼять TCAM на комутаторах Catalyst 9200, 9300 і 9500 усе одно скінченна**! Комутатор Fabric Edge завантажує **лише ті SGACL, які стосуються SGT, локально присутніх (source/dest) на цьому комутаторі** — тому використання апаратного ресурсу визначається **унікальним добутком `(sSGT, dSGT) × ACE`**. Розгортання роздутої матриці 50×50 із 40-рядковими SGACL плюс dACL, PBR і QoS на компактному Catalyst 9200/9300 може переповнити **зріз TCAM Security ACL / SGACL**, викликаючи збої апаратного програмування або перенаправлення трафіку на CPU!',
      keyConcepts: [
        {
          term: 'Завантаження лише релевантної політики (величезна перевага масштабу)',
          detail: 'Fabric Edge **не** зберігає всю корпоративну матрицю TrustSec! Він завантажує тільки SGACL для SGT, які зараз автентифіковані локально (як `dSGT`), та їхніх дозволених/заборонених пірів `sSGT`. Примітка: **вузол Border** бачить трафік усіх VRF/SGT, тому саме він відчуває найбільший тиск на TCAM.'
        },
        {
          term: 'Декартове множення та розширення діапазонів портів L4 (LOU)',
          detail: 'Використання операторів `gt`, `lt`, `neq` або `range` для TCP/UDP споживає **Logical Operation Units (LOU)**; щойно LOU заповнюються, ASIC розкладає один рядок ACE на багато записів TCAM! Гірше того, застосування одного 30-рядкового SGACL до 20 комірок `(sSGT, dSGT)` множить записи TCAM (`20 × 30 = 600`), якщо платформа не виконує ефективну дедуплікацію.'
        },
        {
          term: 'Вибір шаблону SDM (Catalyst 9200 проти 9300 проти 9500)',
          detail: 'ASIC UADP 2.0/3.0 ділять TCAM між L2/L3 пересиланням, QoS, Security ACL (RACL/PACL/dACL/SGACL) та NetFlow. Catalyst 9200 має значно менший масштаб ACL/SGACL, ніж 9300/9300X/9500 — завжди звіряйте **Cisco Verified Scale / SDM Datasheet** для точного SKU та гілки IOS XE перед впровадженням великих матриць!'
        }
      ],
      architectureDetails: [
        'Орієнтовна шкала (завжди перевіряйте точні release notes Cisco для вашого PID!): Catalyst 9200/9200L (UADP Mini) призначений для малих шаф доступу (`~1–2K` записів security ACL/SGACL залежно від SDM); Catalyst 9300/9300X (UADP 2.0/2.0-XL) забезпечує суттєво більший масштаб (`~5K–18K` записів ACL/SGACL у SDM `access`/`distribution`); Catalyst 9500/9500H (UADP 3.0 / Silicon One) масштабується набагато вище для Border/агрегації.',
        'Множник Dual-Stack IPv4 + IPv6: кожен dual-stack SGACL споживає **у 2×–4× більшу ширину TCAM** для записів IPv6 (128-бітні адреси проти 32-бітних IPv4) на багатьох поколіннях UADP ASIC. Компактна політика IPv4 може раптово переповнити TCAM у день увімкнення IPv6 по всій фабриці.',
        'Передумова та попередження про ризик: зміна шаблону Switch Database Manager (`sdm prefer`) **вимагає повного перезавантаження комутатора/стека**! Ніколи не змінюйте SDM-шаблони в робочі години й не комбінуйте великі користувацькі **dACL** + великі **SGACL** на одній шафі Catalyst 9200/9300 без аудиту `show platform hardware fed ... tcam utilization`.',
        'Детермінований відкат: зафіксуйте попередній `sdm prefer` і повний знімок TCAM перед змінами; якщо оновлення SGACL викликає syslog-помилки `RBACL TCAM full`, негайно спростіть надлишкові SGACL до агрегатних `Permit/Deny IP` або перенесіть некритичну інспекцію на Border/NGFW, після чого поверніть попередній шаблон SDM через перезавантаження, якщо він змінювався.'
      ],
      cliTitles: [
        'Catalyst 9300 Fabric Edge (IOS XE 17.12) — Аудит використання TCAM для Security / SGACL (Simulated)',
        'Перевірка кількості комірок матриці політик і виявлення помилок апаратного програмування (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `fwd-asic resource tcam utilization` показує `Security ACL OUT` на рівні `75.9%` (`3890 / 5120`), сигналізуючи про тиск вихідних SGACL, та `LOU Operators` на рівні `71.8%` ще до повного збою. У сталому режимі помилки `TCAM_FULL` у syslog відсутні.',
      comparisonTable: {
        title: 'Орієнтовні фактори TCAM та масштабу TrustSec на Catalyst 9000 (звіряйте release notes)',
        headers: ['Сімейство платформ', 'Сімейство ASIC', 'Типова роль у фабриці', 'Відносний запас SGACL/TCAM', 'Головне вузьке місце масштабу'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP Mini', 'Малий Edge філії (обмежені функції SDA)', 'Низький (перевірте ліміти PID)', 'Малий зріз Security ACL; уникайте міксу великих dACL+SGACL'],
          ['**Catalyst 9300 / 9300L**', 'UADP 2.0', 'Стандартний кампусний Fabric Edge', 'Помірний (SDM `access`/`security`)', 'Вихідний `OUT` Security TCAM + подвійна ширина IPv6 + LOU'],
          ['**Catalyst 9300X**', 'UADP 2.0-XL', 'Високощільний Edge / малий Border', 'Високий (розширений TCAM/MACsec)', 'Великі матриці multi-VN + IPv6 SGACL'],
          ['**Catalyst 9500 / 9500H**', 'UADP 3.0 / Silicon One', 'Fabric Border / Control-Plane / Spine', 'Дуже високий (перевірте модель Silicon One)', 'Бачить УСІ SGT/VRF; вибух LOU/ACE на масштабі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор записує `%FED_ACL-3-TCAM_FULL`, і трафік між новоавтентифікованими SGT або падає, або йде через CPU з величезною затримкою',
          causes: [
            'Вихідний зріз TCAM `Security ACL OUT` вичерпано через перекриття dACL + надмірно довгі SGACL + dual-stack IPv6 ACE.',
            'Забагато операторів `gt`/`lt`/`range` вичерпали регістри LOU, спричинивши розширення записів ACE у TCAM.'
          ],
          resolution: [
            'Приберіть надлишкові **dACL** там, де політику вже покриває SGT/SGACL (не застосовуйте двічі!).',
            'Зведіть деталізовані діапазони портів у меншу кількість шаблонів SGACL або перенесіть складну L4-інспекцію на Fusion NGFW.',
            'Розгляньте перезавантаження у шаблон `sdm prefer` із більшим бюджетом ACL у вікно обслуговування або оновлення перевантажених Border до 9300X/9500H.'
          ]
        },
        {
          symptom: 'Додавання 10 підмереж IPv6 миттєво підвищує використання `OUT` Security ACL TCAM на 40%',
          causes: [
            'Кожен IPv6 ACE займає у 2×–4× ширші комірки TCAM, ніж IPv4 ACE на UADP ASIC.'
          ],
          resolution: [
            'Повторно виконайте `fwd-asic resource tcam utilization`, звертаючи увагу на колонки `V4` проти `V6`.',
            'Окремо закладіть бюджет під IPv6 SGACL і протестуйте найгірший розмір матриці на лабораторному залізі перед увімкненням dual-stack TrustSec у всьому кампусі.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор Fabric Edge рідко потребує зберігати всю корпоративну матрицю TrustSec у TCAM?',
          a: 'B1-B2: Він завантажує лише ті SGACL, які стосуються SGT, присутніх зараз на цьому комутаторі. Детальніше рівня Senior: Завдяки завантаженню релевантної політики, що ініціюється локальною автентифікацією, комутатор доступу лише з `Employees`, `Printers` і `VoIP` пропускає всі SGACL для `OT`/`PCI`/`Lab`. Натомість **Fabric Border** пропускає трафік усіх VN і SGT, тому саме TCAM вузла Border є реальною стелею масштабу кампусу.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому комбінування операторів портів `range` / `neq` усередині SGACL може різко збільшити споживання TCAM?',
          a: 'B1-B2: ASIC комутатора вичерпує регістри LOU (Logical Operation Unit) і розбиває один рядок на багато записів TCAM. Детальніше рівня Senior: ASIC прискорюють порівняння портів (`range`, `gt`, `lt`, `neq`) за допомогою невеликого пулу апаратних регістрів LOU (~128–256 залежно від платформи). Коли пул вичерпано, кожне правило діапазону розкладається на кілька двійкових масок ACE, стрімко заповнюючи зріз `OUT` Security ACL TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому поєднання великих динамічних ACL (dACL) І SGACL на одному порту Catalyst 9300 ризиковане для TCAM?',
          a: 'B1-B2: Обидва механізми ділять той самий обмежений ресурс Security ACL TCAM в ASIC комутатора. Детальніше рівня Senior: dACL споживають унікальні записи на користувача/порт (масштабуються лінійно до кількості хостів!), нівелюючи перевагу агрегації ролей TrustSec. Використовуйте SGACL для постійної сегментації, а dACL залишайте виключно для вузьких винятків pre-auth/posture/quarantine.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому архітектори повинні перевіряти саме `Security ACL OUT` на комутаторах SD-Access?',
          a: 'B1-B2: Оскільки SGACL TrustSec застосовуються на виході (egress), вони інтенсивно споживають зріз `OUT` TCAM. Детальніше рівня Senior: Інженери часто дивляться лише на вхідний ACL і вважають, що мають 70% запасу, тоді як вихідний `OUT` TCAM непомітно досягає 99% через застосування SGACL і викликає `TCAM_FULL` при наступному CoA від ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оцініть відбиток SGACL у TCAM і реорганізуйте матрицю, що переростає ліміт',
        objectives: [
          'Виявити множники LOU/IPv6/dACL за симульованим виводом FED',
          'Перепроєктувати користувацькі dACL та роздуті SGACL у компактну рольову матрицю'
        ],
        steps: [
          'Маючи `OUT` TCAM на `75.9%` (`3890/5120`) і `LOUs` на `71.8%` (`184/256`), запропонуйте 3 негайні зміни, які зменшать кількість записів TCAM на `> 40%` без зниження безпеки.',
          'Розрахуйте прогнозований вплив увімкнення dual-stack IPv6 для всіх 25 наявних IPv4 SGACL (прийміть множник ширини 2×).',
          'Задокументуйте безпечний чек-лист перезавантаження для зміни `sdm prefer` на стеку з двох Catalyst 9300.'
        ]
      }
    },
    {
      title: 'Zużycie zasobów TCAM dla SGACL i limity skali macierzy na Catalyst 9200/9300/9500',
      designBrief:
        'Precyzyjnie wymiaruj wdrożenia SGACL TrustSec względem budżetu TCAM układów UADP ASIC na platformach Catalyst 9200, 9300 i 9500, aby zapobiec cichemu przechodzeniu na przetwarzanie CPU, błędom `TCAM_FULL` oraz asymetrycznym odrzuceniom wraz ze wzrostem liczby SGT.',
      overview:
        'Mimo że Cisco TrustSec skaluje się **o rzędy wielkości lepiej** niż listy IP ACL (grupując 10 000 IP pod 1 SGT), **pamięć TCAM w przełącznikach Catalyst 9200, 9300 i 9500 wciąż jest ograniczona**! Przełącznik Fabric Edge pobiera **wyłącznie te SGACL, które dotyczą SGT obecnych lokalnie (source/dest) na tym przełączniku** — dlatego zużycie sprzętu zależy od **unikalnego iloczynu `(sSGT, dSGT) × ACE`**. Wypchnięcie rozrośniętej macierzy 50×50 pełnej 40-liniowych SGACL wraz z dACL, PBR i QoS na kompaktowego Catalyst 9200/9300 może przepełnić **obszar Security ACL / SGACL TCAM**, prowadząc do błędów programowania sprzętowego lub kierowania pakietów do CPU!',
      keyConcepts: [
        {
          term: 'Pobieranie wyłącznie istotnej polityki (ogromny zysk skali)',
          detail: 'Fabric Edge **nie** przechowuje całej macierzy korporacyjnej TrustSec! Pobiera jedynie SGACL odpowiadające lokalnie uwierzytelnionym SGT (`dSGT`) oraz ich dozwolonym/zabronionym peerom `sSGT`. Uwaga: **węzeł Border** obsługuje ruch wszystkich VRF/SGT, więc ponosi największe obciążenie TCAM.'
        },
        {
          term: 'Mnożenie kartezjańskie i rozszerzanie zakresów portów L4 (LOU)',
          detail: 'Używanie operatorów `gt`, `lt`, `neq` lub `range` dla TCP/UDP zużywa **Logical Operation Units (LOU)**; po ich wyczerpaniu ASIC rozbija pojedynczy wpis ACE na wiele rekordów TCAM! Co gorsza, użycie jednego 30-liniowego SGACL w 20 komórkach `(sSGT, dSGT)` mnoży wpisy TCAM (`20 × 30 = 600`), jeśli platforma nie wykona deduplikacji.'
        },
        {
          term: 'Dobór szablonu SDM (Catalyst 9200 vs 9300 vs 9500)',
          detail: 'Układy UADP 2.0/3.0 dzielą TCAM między forwarding L2/L3, QoS, Security ACL (RACL/PACL/dACL/SGACL) i NetFlow. Catalyst 9200 dysponuje znacznie mniejszą skalą ACL/SGACL niż 9300/9300X/9500 — zawsze sprawdzaj **Cisco Verified Scale / SDM Datasheet** dla dokładnego SKU i gałęzi IOS XE przed wdrożeniem dużych macierzy!'
        }
      ],
      architectureDetails: [
        'Orientacyjna skala (zawsze weryfikuj dokładne release notes Cisco dla swojego PID!): Catalyst 9200/9200L (UADP Mini) celuje w małe szafy dostępowe (`~1–2K` wpisów security ACL/SGACL zależnie od SDM); Catalyst 9300/9300X (UADP 2.0/2.0-XL) oferuje znacznie wyższą skalę (`~5K–18K` wpisów w SDM `access`/`distribution`); Catalyst 9500/9500H (UADP 3.0 / Silicon One) skaluje się jeszcze wyżej dla Borderów i agregacji.',
        'Mnożnik Dual-Stack IPv4 + IPv6: każda lista dual-stack SGACL zajmuje **2×–4× szersze wpisy TCAM** dla reguł IPv6 (adresy 128-bitowe vs 32-bitowe IPv4) w wielu generacjach UADP ASIC. Kompaktowa polityka IPv4 może niespodziewanie przepełnić TCAM w dniu uruchomienia IPv6 w VN.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana szablonu Switch Database Manager (`sdm prefer`) **wymaga pełnego restartu przełącznika/stosu**! Nigdy nie zmieniaj szablonów SDM w godzinach pracy i nie łącz dużych list **dACL** z dużymi **SGACL** na tej samej szafie Catalyst 9200/9300 bez audytu `show platform hardware fed ... tcam utilization`.',
        'Deterministyczne wycofanie: zapisz początkowe `sdm prefer` i zrzut TCAM przed zmianą; jeśli wypchnięcie SGACL wywoła logi `RBACL TCAM full`, natychmiast uprość zbędne SGACL do agregatów `Permit/Deny IP` lub przenieś mniej krytyczną inspekcję na Border/NGFW, a następnie zrestartuj do poprzedniego SDM, jeśli był zmieniany.'
      ],
      cliTitles: [
        'Catalyst 9300 Fabric Edge (IOS XE 17.12) — Audyt wykorzystania TCAM dla Security / SGACL (Simulated)',
        'Inspekcja liczby komórek macierzy polityk i wykrywanie błędów programowania sprzętowego (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `fwd-asic resource tcam utilization` pokazuje `Security ACL OUT` na poziomie `75.9%` (`3890 / 5120`), wskazując presję wyjściowych SGACL oraz `LOU Operators` na poziomie `71.8%` zanim dojdzie do pełnej awarii. W stanie ustalonym brak alertów `TCAM_FULL`.',
      comparisonTable: {
        title: 'Orientacyjne czynniki TCAM i skali TrustSec dla Catalyst 9000 (sprawdź release notes)',
        headers: ['Rodzina platform', 'Rodzina ASIC', 'Typowa rola w fabryce', 'Względny zapas SGACL/TCAM', 'Główne wąskie gardło skali'],
        rows: [
          ['**Catalyst 9200 / 9200L**', 'UADP Mini', 'Mały Edge oddziałowy (ograniczone SDA)', 'Niski (sprawdź limity PID)', 'Mały wycinek Security ACL; unikaj dużego miksu dACL+SGACL'],
          ['**Catalyst 9300 / 9300L**', 'UADP 2.0', 'Standardowy kampusowy Fabric Edge', 'Umiarkowany (SDM `access`/`security`)', 'Wyjściowy `OUT` Security TCAM + podwójna szerokość IPv6 + LOU'],
          ['**Catalyst 9300X**', 'UADP 2.0-XL', 'Gęsty Edge / mały Border', 'Wysoki (rozszerzony TCAM/MACsec)', 'Duże macierze multi-VN + IPv6 SGACL'],
          ['**Catalyst 9500 / 9500H**', 'UADP 3.0 / Silicon One', 'Fabric Border / Control-Plane / Spine', 'Bardzo wysoki (sprawdź model Silicon One)', 'Widzi WSZYSTKIE SGT/VRF; eksplozja LOU/ACE w skali']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik loguje `%FED_ACL-3-TCAM_FULL`, a ruch między nowo uwierzytelnionymi SGT jest odrzucany lub kierowany do CPU z ogromnymi opóźnieniami',
          causes: [
            'Wyjściowy obszar TCAM `Security ACL OUT` został wyczerpany przez nakładające się dACL + zbyt obszerne SGACL + wpisy dual-stack IPv6 ACE.',
            'Zbyt wiele operatorów `gt`/`lt`/`range` wyczerpało rejestry LOU, powodując eksplozję wpisów ACE w TCAM.'
          ],
          resolution: [
            'Usuń zbędne listy **dACL**, tam gdzie politykę pokrywa już SGT/SGACL (nie egzekwuj podwójnie!).',
            'Skonsoliduj szczegółowe zakresy portów w mniej szablonów SGACL lub przenieś złożoną inspekcję L4 na Fusion NGFW.',
            'Rozważ restart do szablonu `sdm prefer` o większej puli ACL podczas okna serwisowego lub wymianę przeciążonych Borderów na 9300X/9500H.'
          ]
        },
        {
          symptom: 'Dodanie 10 podsieci IPv6 powoduje nagły wzrost użycia `OUT` Security ACL TCAM o 40%',
          causes: [
            'Każdy wpis IPv6 ACE zajmuje 2×–4× szersze pozycje TCAM niż wpis IPv4 ACE w układach UADP ASIC.'
          ],
          resolution: [
            'Ponownie uruchom `fwd-asic resource tcam utilization`, porównując kolumny `V4` i `V6`.',
            'Zaplanuj oddzielny budżet dla IPv6 SGACL i przetestuj maksymalny rozmiar macierzy w laboratorium przed uruchomieniem dual-stack TrustSec w całym kampusie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik Fabric Edge rzadko musi trzymać całą korporacyjną macierz TrustSec w TCAM?',
          a: 'B1-B2: Pobiera wyłącznie listy SGACL odpowiadające SGT aktualnie obecnym na tym przełączniku. Szczegół Senior: Dzięki mechanizmowi pobierania istotnej polityki wyzwalanego lokalnym uwierzytelnieniem, przełącznik dostępowy obsługujący tylko `Employees`, `Printers` i `VoIP` pomija wszystkie SGACL dla `OT`/`PCI`/`Lab`. W przeciwieństwie do niego **Fabric Border** przenosi ruch każdego VN i SGT, więc to TCAM Bordera stanowi rzeczywisty sufit kampusu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego łączenie operatorów portów `range` / `neq` w SGACL potrafi gwałtownie zwiększyć zajętość TCAM?',
          a: 'B1-B2: Układ ASIC wyczerpuje rejestry LOU (Logical Operation Unit) i rozbija jedną linię na wiele wpisów TCAM. Szczegół Senior: ASIC przyspieszają porównania portów (`range`, `gt`, `lt`, `neq`) za pomocą małej puli sprzętowych rejestrów LOU (~128–256 zależnie od platformy). Po ich wyczerpaniu każda reguła zakresu rozwija się na wiele binarnych masek ACE, szybko wypełniając obszar `OUT` Security ACL TCAM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego jednoczesne stosowanie dużych dynamicznych ACL (dACL) i SGACL na tym samym porcie Catalyst 9300 jest ryzykowne dla TCAM?',
          a: 'B1-B2: Oba mechanizmy współdzielą tę samą ograniczoną pamięć Security ACL TCAM w ASIC przełącznika. Szczegół Senior: Listy dACL zajmują unikalne wpisy per punkt końcowy/port (skalując się wraz z liczbą hostów!), co niweluje korzyść agregacji ról w TrustSec. Stosuj SGACL do stałej segmentacji, a dACL zostaw wyłącznie dla wąskich wyjątków pre-auth/posture/quarantine.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekci powinni kontrolować właśnie `Security ACL OUT` na przełącznikach SD-Access?',
          a: 'B1-B2: Ponieważ SGACL TrustSec są egzekwowane na wyjściu (egress), mocno obciążając obszar `OUT` TCAM. Szczegół Senior: Inżynierowie często sprawdzają jedynie wejściowe ACL i zakładają 70% zapasu, podczas gdy wyjściowy `OUT` TCAM po cichu osiąga 99% z powodu egzekwowania SGACL i wywołuje `TCAM_FULL` przy kolejnym CoA z ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Oszacuj zużycie TCAM przez SGACL i uprość przepełnioną macierz',
        objectives: [
          'Wykryć mnożniki LOU/IPv6/dACL na podstawie symulowanego wyjścia FED',
          'Przekształcić per-user dACL i rozrośnięte SGACL w lekką macierz ról'
        ],
        steps: [
          'Mając `OUT` TCAM na `75.9%` (`3890/5120`) i `LOUs` na `71.8%` (`184/256`), wskaż 3 natychmiastowe zmiany obniżające liczbę wpisów TCAM o `> 40%` bez osłabiania bezpieczeństwa.',
          'Oblicz przewidywany wpływ uruchomienia dual-stack IPv6 na wszystkich 25 istniejących listach IPv4 SGACL (przyjmij mnożnik szerokości 2×).',
          'Zapisz bezpieczną listę kontrolną restartu dla zmiany `sdm prefer` na stosie dwóch przełączników Catalyst 9300.'
        ]
      }
    }
  );

  // 9. sda5c4-policy-cross-domain-ngfw-dc
  regTopic(
    'cisco',
    'sda5c4-policy-cross-domain-ngfw-dc',
    {
      title: 'Міждоменна узгодженість політик: SD-Access Edge до NGFW (Firepower/PAN-OS) і Data Center',
      designBrief:
        'Підтримуйте єдину політику на основі ідентичності від периметра кампусу SD-Access через NGFW Cisco Firepower (FTD/FMC) або Palo Alto Networks (PAN-OS) до фабрик Data Center (ACI EPG / NX-OS EVPN) без втрати ідентичності SGT на межах маршрутизації та без дублювання крихких списків IP.',
      overview:
        'Кампусні SGT втрачають сенс, якщо ідентичність зникає на міжмережевому екрані Data Center! **Міждоменна узгодженість політик** переносить роль користувача кампусу (`SGT`, групу AD, posture) за ланцюгом **SD-Access Edge → Border → NGFW (Firepower/PAN-OS) → Data Center (ACI EPG / VXLAN EVPN)**, щоб правила фаєрвола зіставляли **`Contractors → PCI_Web_EPG`** замість крихкого `10.20.22.0/24 → 10.100.40.0/24`. Спосіб інтеграції залежить від вендора: **Cisco Firepower (FMC)** отримує SGT нативно через **pxGrid 2.0** (та опційно inline CMD/SXP), тоді як **Palo Alto PAN-OS** споживає **метадані ідентичності/SGT з ISE через pxGrid/syslog/User-ID або Dynamic Address Groups (DAG)** — а **Cisco ACI** обмінюється контрактами SGT↔EPG через **інтеграцію ISE/Multi-Domain**!',
      keyConcepts: [
        {
          term: 'Cisco Firepower (FMC / FTD) + ISE pxGrid',
          detail: 'FMC підписується на ISE **pxGrid 2.0** (або опційний SXP/CMD), щоб отримувати в реальному часі привʼязки IP→SGT, назви Security Group, користувачів AD і статус posture. Політики контролю доступу FTD тоді зіставляють **`ISE Attributes > SGT`** разом із App-ID, IPS та розшифруванням TLS — жодних ручних правок підмереж при роумінгу користувачів!'
        },
        {
          term: 'Palo Alto PAN-OS + ISE (User-ID / Dynamic Address Groups)',
          detail: 'PAN-OS **не** розбирає Cisco CMD (`0x8909`) inline на лінії! Натомість архітектори передають **атрибути сесій/SGT з ISE** у PAN-OS через **pxGrid/плагін Panorama, API/XML User-ID або ISE Syslog Listener**, заповнюючи **Dynamic Address Groups (DAG)** (`tag: sgt_Contractors`). Правила безпеки зіставляють DAG + User-ID + App-ID.'
        },
        {
          term: 'Трансляція контрактів Campus SGT ↔ Data Center ACI EPG',
          detail: 'На межі SD-Access Border ↔ ACI Border Leaf **SGT зіставляються з ACI EPG/pcTag** через **інтеграцію ISE–ACI (pxGrid/SXP)** або статичні привʼязки підмереж external-EPG. Ніколи не тримайте два конкуруючі авторитетні джерела для одного контракту — визначте єдине джерело правди (ISE для ролей користувачів, ACI для рівнів додатків DC).'
        }
      ],
      architectureDetails: [
        'Найкраща практика розподілу відповідальності: нехай **SGACL на SD-Access Edge** зупиняють швидкий east-west L3/L4 латеральний рух усередині кампусу (`Printer -> Laptop: Deny`). Нехай **Fusion NGFW** виконують stateful L7-інспекцію, App-ID, IPS, URL-фільтрацію та TLS-дешифрування на межах **між VN / Campus-to-DC / Інтернет**.',
        'Сліпа зона NAT і проксі: якщо маршрутизатор Fusion або фаєрвол філії виконує **Source NAT (SNAT)** до потрапляння трафіку на NGFW, останній бачить **підмінений IP**, що ламає пошук IP-to-SGT через pxGrid/SXP! Завжди розміщуйте NGFW, які працюють з ідентичністю, **до** вихідного SNAT (або передавайте ідентичність у HTTP/XFF/логах проксі).',
        'Передумова та попередження про ризик: переведення політик NGFW із правил за IP-підмережами на правила за SGT/DAG до перевірки затримки надходження pxGrid/User-ID залишає роумінгових Wi-Fi клієнтів тимчасово нерозпізнаними (`unknown` user/tag → блокується суворими правилами!). Спочатку запустіть паралельне тіньове логування / лічильники хітів.',
        'Детермінований відкат: під час перемикання тримайте старі IP-префіксні правила вимкненими одразу під новими правилами SGT/DAG; якщо синхронізація pxGrid/DAG відстає або падає, негайно поверніть резервне правило за підмережами на час діагностики потоку телеметрії.'
      ],
      cliTitles: [
        'Cisco FTD / FMC — Перевірка кешу привʼязок pxGrid IP-to-SGT (Simulated)',
        'Palo Alto PAN-OS 11.1 — Перевірка Dynamic Address Group (DAG), заповненої з ISE (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Cisco FTD відображає `14,820` активних привʼязок pxGrid IP-to-SGT у `show user-identity sgt all`. PAN-OS показує `10.20.22.88`, динамічно зареєстрований у `sgt_Contractors` через `ise-pxgrid-sync`, зіставляючи потрібну політику App-ID/DAG без ручного оновлення IP-груп.',
      comparisonTable: {
        title: 'Варіанти міждоменної передачі ідентичності (SD-Access → NGFW / DC)',
        headers: ['Цільова платформа', 'Читає Inline CMD?', 'Рекомендоване джерело ідентичності', 'Обʼєкт зіставлення політики', 'Затримка / застереження'],
        rows: [
          ['**Cisco FTD / FMC**', 'Ні (CMD зрізається; pxGrid/SXP)', '**pxGrid 2.0** (основний) / SXP', 'Атрибут ISE (`SGT` + User + Posture)', 'Майже в реальному часі; перевіряйте стан ADI'],
          ['**Palo Alto PAN-OS**', 'Ні (`0x8909` не підтримується)', '**pxGrid / Panorama / XML User-ID / Syslog**', 'Dynamic Address Group (`sgt_*`) + User-ID', 'Стежте за ротацією IP і лімітами API'],
          ['**Cisco ACI (DC Fabric)**', 'Border Leaf транслює через ISE/SXP', '**Інтеграція ISE–ACI** (SXP/pxGrid)', 'Контракти EPG / External EPG (`pcTag`)', 'Уникайте перекриття повноважень SGT↔EPG'],
          ['**NX-OS VXLAN EVPN**', 'Залежить від заліза (окремі Cloud Scale)', 'Inline SGT або SXP/pxGrid до DC FW', 'DCI NGFW або VRF/SGACL (де підтримується)', 'Звірте точну матрицю SKU Nexus 9300/9500']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач кампусу переходить на інший VLAN/IP і тимчасово блокується правилом PAN-OS/FTD для `sgt_Employees`',
          causes: [
            'Затримка доставки pxGrid/User-ID (або втрачене оновлення accounting) залишила фаєрвол зі старою IP-адресою користувача.',
            'Оренда DHCP оновилася швидше, ніж очистилася застаріла привʼязка IP-to-SGT, спричинивши колізію двох користувачів на одному IP.'
          ],
          resolution: [
            'Перевірте актуальність часових міток у `show user-identity sgt` (FTD) або `show object registered-ip` (PAN-OS).',
            'Переконайтеся, що ISE коректно надсилає оновлення Accounting-Start/Interim, скоротіть таймаути User-ID/pxGrid і перевірте відсутність дубльованих IP у пулах DHCP.'
          ]
        },
        {
          symptom: 'Правило FTD із `SGT = Contractors` показує нуль спрацювань, хоча статус pxGrid — `Connected`',
          causes: [
            'Source NAT на вищому маршрутизаторі підмінив `10.20.22.88` адресою з пулу NAT до приходу пакетів на FTD.',
            'Невідповідність Virtual System / Realm завадила ADI зіставити IP із зоною політики.'
          ],
          resolution: [
            'Перевірте на захопленні трафіку FTD, що вихідний IP пакета збігається з реальним кампусним IP у `show user-identity sgt`.',
            'Перенесіть SNAT за FTD або перевірте зіставлення VRF/Realm у налаштуваннях інтеграції ISE всередині FMC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи розпізнає Palo Alto PAN-OS нативно inline-теги Cisco TrustSec CMD (`0x8909`) у кадрах Ethernet?',
          a: 'B1-B2: Ні — PAN-OS не читає inline-теги Cisco CMD безпосередньо на інтерфейсах площини даних. Детальніше рівня Senior: Щоб зберегти ідентичність SGT з SD-Access на фаєрволах Palo Alto, архітектори передають телеметрію сесій/SGT з ISE через pxGrid/плагін Panorama, XML API User-ID або парсери syslog у Dynamic Address Groups (DAG), а потім зіставляють DAG + User-ID + App-ID у політиці безпеки — при вимкненому вищому SNAT.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому варто залишати L7-інспекцію (App-ID/IPS/TLS) на NGFW замість спроб відтворити все у SGACL на комутаторах?',
          a: 'B1-B2: SGACL на комутаторах — це stateless L3/L4 ACL, які не інспектують корисне навантаження, сигнатури або зашифровані потоки. Детальніше рівня Senior: ASIC Catalyst виконують швидку east-west L3/L4-ізоляцію всередині VN на лінійній швидкості. Stateful L7-контроль належить вузьким місцям між VN / Campus-to-DC / Інтернет на виділених NGFW, що отримують ідентичність через pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'Що миттєво ламає зіставлення правил на основі pxGrid, якщо вставити це між SD-Access Border і NGFW?',
          a: 'B1-B2: Source NAT (SNAT) приховує реальну IP-адресу кінцевої точки, яку ISE привʼязав до SGT. Детальніше рівня Senior: pxGrid/SXP зіставляють `{IP -> SGT}`. Якщо проміжний маршрутизатор/балансувальник транслює клієнтські IP у спільний пул до інспекції фаєрволом, пошук на NGFW завершується промахом (або зіставляє чужого користувача!). Не застосовуйте NAT, доки трафік не пройде NGFW.',
          difficulty: 'Senior'
        },
        {
          q: 'Як узгоджено поєднати кампусні SGT із Cisco ACI EPG на межі Campus-to-DC?',
          a: 'B1-B2: Залиште ISE авторитетом ролей користувачів, а ACI — авторитетом рівнів додатків DC, виконуючи трансляцію через інтеграцію ISE–ACI або SXP/L3Out. Детальніше рівня Senior: Відображайте кампусні SGT (`Employees`, `Contractors`) на зовнішні/трансльовані контракти EPG через pxGrid/SXP або Fusion NGFW між SD-Access Border і ACI Border Leaf. Уникайте ручного дублювання суперечливих таблиць підмереж на обох контролерах.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Архітектура наскрізної трансляції політик (Campus → NGFW → ACI)',
        objectives: [
          'Спроєктувати єдине іменування ролей у ISE, FTD/PAN-OS і ACI',
          'Запобігти сліпим зонам SNAT і затримкам User-ID'
        ],
        steps: [
          'Простежте підрядника (`10.20.22.88`, `SGT 10`), який відкриває HTTPS до вебсервера PCI (`10.100.40.15`, ACI `Web_EPG`). Покажіть кожен пошук ідентичності на Edge, Border, NGFW і ACI.',
          'Визначте, у якій точці розміщення SNAT зламає політику, і перенесіть його на безпечний хоп.',
          'Опишіть резервний операційний план, якщо канал pxGrid до FMC/Panorama недоступний протягом 30 хвилин.'
        ]
      }
    },
    {
      title: 'Spójność polityk między domenami: SD-Access Edge do NGFW (Firepower/PAN-OS) i Data Center',
      designBrief:
        'Utrzymuj jednolitą politykę opartą na tożsamości od brzegu kampusu SD-Access przez zapory NGFW Cisco Firepower (FTD/FMC) lub Palo Alto Networks (PAN-OS) aż po fabryki Data Center (ACI EPG / NX-OS EVPN) bez utraty tożsamości SGT na granicach routingu i bez powielania kruchych list IP.',
      overview:
        'Kampusowe tagi SGT tracą sens, jeśli tożsamość znika na zaporze Data Center! **Spójność polityk między domenami** przenosi rolę użytkownika kampusu (`SGT`, grupę AD, posture) na trasie **SD-Access Edge → Border → NGFW (Firepower/PAN-OS) → Data Center (ACI EPG / VXLAN EVPN)**, aby reguły zapory dopasowywały **`Contractors → PCI_Web_EPG`** zamiast kruchych adresów `10.20.22.0/24 → 10.100.40.0/24`. Integracja różni się zależnie od dostawcy: **Cisco Firepower (FMC)** konsumuje SGT natywnie przez **pxGrid 2.0** (i opcjonalnie inline CMD/SXP), podczas gdy **Palo Alto PAN-OS** odbiera **metadane tożsamości/SGT z ISE przez pxGrid/syslog/User-ID lub Dynamic Address Groups (DAG)** — a **Cisco ACI** wymienia kontrakty SGT↔EPG poprzez **integrację ISE/Multi-Domain**!',
      keyConcepts: [
        {
          term: 'Cisco Firepower (FMC / FTD) + ISE pxGrid',
          detail: 'FMC subskrybuje ISE **pxGrid 2.0** (lub opcjonalnie SXP/CMD), aby pobierać na żywo powiązania IP→SGT, nazwy Security Group, użytkowników AD i status posture. Reguły Access Control Policy na FTD dopasowują następnie **`ISE Attributes > SGT`** wraz z App-ID, IPS i deszyfrowaniem TLS — bez ręcznych zmian podsieci przy roamingu użytkowników!'
        },
        {
          term: 'Palo Alto PAN-OS + ISE (User-ID / Dynamic Address Groups)',
          detail: 'PAN-OS **nie** parsuje Cisco CMD (`0x8909`) inline w ramce Ethernet! Zamiast tego architekci zasilają PAN-OS **atrybutami sesji/SGT z ISE** przez **pxGrid/wtyczkę Panorama, API/XML User-ID lub ISE Syslog Listener**, wypełniając **Dynamic Address Groups (DAG)** (`tag: sgt_Contractors`). Reguły bezpieczeństwa dopasowują DAG + User-ID + App-ID.'
        },
        {
          term: 'Tłumaczenie kontraktów Campus SGT ↔ Data Center ACI EPG',
          detail: 'Na granicy SD-Access Border ↔ ACI Border Leaf **tagi SGT mapują się na ACI EPG/pcTag** przez **integrację ISE–ACI (pxGrid/SXP)** lub statyczne przypisania podsieci external-EPG. Nigdy nie utrzymuj dwóch konkurencyjnych źródeł edytujących ten sam kontrakt — wyznacz jedno źródło prawdy (ISE dla ról tożsamości, ACI dla warstw aplikacji DC).'
        }
      ],
      architectureDetails: [
        'Najlepsza praktyka podziału ról: pozwól **SGACL na SD-Access Edge** zatrzymywać szybki ruch boczny east-west L3/L4 wewnątrz kampusu (`Printer -> Laptop: Deny`). Niech **Fusion NGFW** egzekwują stanową inspekcję L7, App-ID, IPS, filtrowanie URL i deszyfrowanie TLS na granicach **między-VN / Campus-to-DC / Internet**.',
        'Martwa strefa NAT i proxy: jeśli router Fusion lub zapora oddziałowa wykonuje **Source NAT (SNAT)** zanim ruch dotrze do NGFW, zapora widzi **przetłumaczone IP**, co psuje lookup IP-to-SGT przez pxGrid/SXP! Zawsze umieszczaj NGFW świadome tożsamości **przed** wyjściowym SNAT (albo przekazuj tożsamość w logach HTTP/XFF/proxy).',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie polityk NGFW z reguł podsieciowych na SGT/DAG przed zweryfikowaniem opóźnienia synchronizacji pxGrid/User-ID sprawia, że przemieszczający się użytkownicy Wi-Fi są chwilowo nierozpoznani (`unknown` user/tag → odrzucenie przez restrykcyjne reguły!). Najpierw uruchom równoległe logowanie w cieniu / liczniki trafień.',
        'Deterministyczne wycofanie: zostaw starsze reguły podsieci IP wyłączone bezpośrednio pod nowymi regułami SGT/DAG podczas przełączania; w razie opóźnień lub awarii pxGrid/DAG natychmiast włącz regułę zapasową opartą na podsieciach na czas diagnozy telemetrii.'
      ],
      cliTitles: [
        'Cisco FTD / FMC — Weryfikacja pamięci podręcznej powiązań pxGrid IP-to-SGT (Simulated)',
        'Palo Alto PAN-OS 11.1 — Weryfikacja Dynamic Address Group (DAG) zasilanej przez ISE (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Cisco FTD wyświetla `14,820` aktywnych mapowań pxGrid IP-to-SGT w `show user-identity sgt all`. PAN-OS pokazuje `10.20.22.88` dynamicznie zarejestrowany w `sgt_Contractors` przez `ise-pxgrid-sync`, dopasowując właściwą politykę App-ID/DAG bez ręcznej aktualizacji grup adresowych IP.',
      comparisonTable: {
        title: 'Opcje przekazywania tożsamości między domenami (SD-Access → NGFW / DC)',
        headers: ['Platforma docelowa', 'Czyta Inline CMD?', 'Zalecany kanał tożsamości', 'Obiekt dopasowania polityki', 'Opóźnienie / uwaga'],
        rows: [
          ['**Cisco FTD / FMC**', 'Nie (CMD usuwane; pxGrid/SXP)', '**pxGrid 2.0** (główny) / SXP', 'Atrybut ISE (`SGT` + User + Posture)', 'Niemal w czasie rzeczywistym; kontroluj zdrowie ADI'],
          ['**Palo Alto PAN-OS**', 'Nie (`0x8909` nieobsługiwane)', '**pxGrid / Panorama / XML User-ID / Syslog**', 'Dynamic Address Group (`sgt_*`) + User-ID', 'Uważaj na rotację IP i limity API'],
          ['**Cisco ACI (DC Fabric)**', 'Border Leaf tłumaczy przez ISE/SXP', '**Integracja ISE–ACI** (SXP/pxGrid)', 'Kontrakty EPG / External EPG (`pcTag`)', 'Unikaj nakładania uprawnień SGT↔EPG'],
          ['**NX-OS VXLAN EVPN**', 'Zależnie od sprzętu (wybrane Cloud Scale)', 'Inline SGT lub SXP/pxGrid do DC FW', 'DCI NGFW lub VRF/SGACL (gdzie wspierane)', 'Sprawdź dokładną macierz SKU Nexus 9300/9500']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik kampusu przechodzi na inny VLAN/IP i zostaje chwilowo zablokowany przez regułę PAN-OS/FTD dla `sgt_Employees`',
          causes: [
            'Opóźnienie pozyskiwania pxGrid/User-ID (lub pominięta aktualizacja accounting) sprawiło, że zapora dopasowywała poprzedni adres IP użytkownika.',
            'Dzierżawa DHCP odnowiła się szybciej niż wygasło stare mapowanie IP-to-SGT, wywołując kolizję dwóch użytkowników pod jednym IP.'
          ],
          resolution: [
            'Sprawdź świeżość znaczników czasu w `show user-identity sgt` (FTD) lub `show object registered-ip` (PAN-OS).',
            'Upewnij się, że ISE wysyła poprawnie komunikaty Accounting-Start/Interim, skróć timeouty User-ID/pxGrid i sprawdź brak duplikatów IP w zakresach DHCP.'
          ]
        },
        {
          symptom: 'Reguła FTD wskazująca `SGT = Contractors` ma zero trafień, mimo że status pxGrid to `Connected`',
          causes: [
            'Source NAT na routerze powyżej przepisał `10.20.22.88` na adres z puli NAT zanim pakiety trafiły do FTD.',
            'Niezgodność Virtual System / Realm uniemożliwiła ADI przypisanie IP do strefy polityki.'
          ],
          resolution: [
            'Sprawdź na przechwyceniu pakietów FTD, czy źródłowe IP zgadza się z rzeczywistym adresem kampusowym w `show user-identity sgt`.',
            'Przenieś SNAT za FTD albo sprawdź mapowanie VRF/Realm w ustawieniach integracji ISE wewnątrz FMC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy Palo Alto PAN-OS natywnie parsuje inline tagi Cisco TrustSec CMD (`0x8909`) w ramkach Ethernet?',
          a: 'B1-B2: Nie — PAN-OS nie odczytuje bezpośrednio inline tagów Cisco CMD na interfejsach płaszczyzny danych. Szczegół Senior: Aby zachować tożsamość SGT z SD-Access na zaporach Palo Alto, architekci przesyłają telemetrię sesji/SGT z ISE przez pxGrid/wtyczkę Panorama, XML API User-ID lub parsery syslog do Dynamic Address Groups (DAG), a następnie dopasowują DAG + User-ID + App-ID w polityce bezpieczeństwa — przy wyłączonym wcześniejszym SNAT.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inspekcję L7 (App-ID/IPS/TLS) warto zostawić na NGFW zamiast odtwarzać ją w listach SGACL na przełącznikach?',
          a: 'B1-B2: Przełącznikowe SGACL to bezstanowe listy L3/L4 — nie badają zawartości aplikacji, sygnatur ani ruchu szyfrowanego. Szczegół Senior: Układy ASIC Catalyst realizują błyskawiczną izolację east-west L3/L4 wewnątrz VN. Stanowa kontrola L7 powinna znajdować się w wąskich gardłach między-VN / Campus-to-DC / Internet na dedykowanych NGFW zasilanych tożsamością z pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'Co natychmiast psuje dopasowywanie reguł opartych na pxGrid, jeśli zostanie wstawione między SD-Access Border a NGFW?',
          a: 'B1-B2: Source NAT (SNAT) ukrywa rzeczywisty adres IP punktu końcowego powiązany przez ISE z SGT. Szczegół Senior: pxGrid/SXP korelują `{IP -> SGT}`. Jeśli router pośredni lub load balancer zamieni adresy klientów na wspólną pulę przed inspekcją zapory, wyszukiwanie na NGFW nie znajdzie wpisu (lub dopasuje niewłaściwego użytkownika!). Nie stosuj NAT przed przejściem ruchu przez NGFW.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak spójnie wyrównać kampusowe SGT z Cisco ACI EPG na granicy Campus-to-DC?',
          a: 'B1-B2: Zachowaj ISE jako autorytet ról użytkowników, a ACI jako autorytet warstw aplikacji DC, tłumacząc je przez integrację ISE–ACI lub SXP/L3Out. Szczegół Senior: Mapuj kampusowe SGT (`Employees`, `Contractors`) na kontrakty zewnętrznych/tłumaczonych EPG przez pxGrid/SXP albo zaporę Fusion NGFW między SD-Access Border a ACI Border Leaf. Unikaj ręcznego utrzymywania dwóch sprzecznych tabel podsieci na obu kontrolerach.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Architektura spójnego tłumaczenia polityk (Campus → NGFW → ACI)',
        objectives: [
          'Zaprojektować jednolite nazewnictwo ról w ISE, FTD/PAN-OS i ACI',
          'Zapobiec martwym strefom SNAT oraz opóźnieniom User-ID'
        ],
        steps: [
          'Prześledź podwykonawcę (`10.20.22.88`, `SGT 10`) otwierającego HTTPS do serwera WWW PCI (`10.100.40.15`, ACI `Web_EPG`). Wskaż każde wyszukiwanie tożsamości na Edge, Border, NGFW i ACI.',
          'Określ, w którym miejscu włączenie SNAT zepsułoby politykę, i przenieś go na bezpieczny przeskok.',
          'Opisz zapasową procedurę operacyjną na wypadek 30-minutowej niedostępności łącza pxGrid do FMC/Panorama.'
        ]
      }
    }
  );

  // 10. sda5c4-policy-tshoot-stale-sgt-sync
  regTopic(
    'cisco',
    'sda5c4-policy-tshoot-stale-sgt-sync',
    {
      title: 'Пошук несправностей площини політик: застарілі SGT, збої синхронізації ISE та рольові лічильники',
      designBrief:
        'Застосовуйте системний, заснований на доказах 6-кроковий робочий процес траблшутингу для локалізації збоїв площини політик SD-Access — застарілих привʼязок IP-to-SGT, пропущених оновлень CoA, відсутніх тегів VXLAN-GPO, розбіжностей лічильників SGACL та прихованої розсинхронізації ISE/Catalyst Center.',
      overview:
        'Коли користувач повідомляє: **«мій додаток працював учора, а сьогодні зламався після пересадки або оновлення політики»**, випадковий перезапуск конфігурації марнує години. Інженери рівня Principal перевіряють площину політик SD-Access **строго у порядку проходження пакета**: (1) **Ідентичність / AuthZ** на вхідному Edge (`access-session` + SISF), (2) **Привʼязка IP→SGT** (`sgt-map` + реєстрація LISP EID), (3) **Inline-транспорт** (`VXLAN-GPO` / `CMD` / `SXP`), (4) **Синхронізація ISE та завантаження політики** (`environment-data` + `permissions`), (5) **Програмування вихідного ASIC** (`FED` + `TCAM` + `SVI enforcement`) і (6) **Доказ лічильниками** (`HW-Denied` проти `SW-Denied` проти `HW-Monitor`).',
      keyConcepts: [
        {
          term: 'Симптоми застарілої привʼязки IP-to-SGT',
          detail: 'Виникає після швидкого повторного використання DHCP, некоректного роумінгу Wi-Fi/дротового порту, короткого flapping лінка або втраченого видалення SXP. SGT попереднього користувача затримується на IP, викликаючи загадкові періодичні відмови доступу або витік привілеїв до спрацювання старіння `device-tracking` чи таймауту мобільності LISP.'
        },
        {
          term: 'Пастка 3-рівневої розсинхронізації (ISE UI проти Switch IOSd проти FED ASIC)',
          detail: 'Політика може світитися зеленим у Catalyst Center/ISE (Рівень 1), поки IOSd на комутаторі тримає старий generation ID (Рівень 2 — пропущений CoA), АБО IOSd має нове правило, поки апаратний ASIC (Рівень 3 — FED) не зміг його запрограмувати через `TCAM_FULL`. Завжди перевіряйте всі три!'
        },
        {
          term: 'Метод дельти лічильників при тріажі',
          detail: 'Виконайте `show cts role-based counters`, зачекайте 10 секунд, відтворюючи невдалий ping/TCP SYN, і запустіть команду повторно — лише **приріст (дельта)** у `HW-Denied` або `SW-Denied` для точної пари `{sSGT, dSGT}` доводить, що пакет відкинув саме TrustSec (а не маршрутизація, фаєрвол чи LISP!).'
        }
      ],
      architectureDetails: [
        'Найшвидший відсіювач хибних гіпотез: якщо `HW-Denied` для `{sSGT, dSGT}` **НЕ** зростає під час відтворення збою, **негайно припиніть звинувачувати TrustSec**! Перевірте натомість розвʼязання LISP `RLOC`, таблицю маршрутизації / default route на Border або логи Fusion Firewall.',
        'Ознака застарілого SGT при мобільності: коли ноутбук відключається від Edge-1 і підключається до Edge-2 за секунди, Edge-2 має зареєструвати новий `MAC/IP + SGT` на **вузлі Control-Plane** (оновлення послідовності мобільності LISP). Якщо Edge-1 усе ще тримає активну `access-session` (наприклад, довгий таймер reauth/inactivity за хабом/доком), перевірте конфліктні реєстрації через `show lisp instance-id X ipv4 server`.',
        'Передумова та попередження про ризик: уникайте глобального запуску `clear cts environment-data` або `clear access-session` під час живих інцидентів — використовуйте **точковий** `cts refresh policy` (безпечний pull) або попортовий `clear access-session interface Gi1/0/x`, щоб обмежити радіус ураження.',
        'Детермінований відкат: збережіть повні діагностичні знімки до інциденту (`show tech-support cts`, `show cts role-based counters`, `show access-session`) перед будь-якою командою `clear` чи `refresh`, щоб Cisco TAC/RCA мав точні докази застарілого стану.'
      ],
      cliTitles: [
        '6-кроковий скрипт тріажу площини політик — Fabric Edge (IOS XE 17.12) (Simulated)',
        'Безпечне неруйнівне оновлення та очищення застарілого SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Порівняння `show cts role-based counters from 4 to 20` до та після відтворення показує, чи виріс `HW-Denied` (`+5` відкидань на повторах SYN). Порівняння IOSd із `platform software fed` підтверджує чистоту синхронізації політики в апаратному ASIC.',
      comparisonTable: {
        title: 'Швидкий довідник сигнатур збоїв політики SD-Access',
        headers: ['Спостережуваний симптом', 'Найімовірніша першопричина', 'Вирішальна команда перевірки', 'Точкове виправлення'],
        rows: [
          ['`HW-Denied` зростає при відтворенні', 'Навмисна або хибна комірка SGACL', '`show cts role-based permissions from X to Y`', 'Виправити ACE в ISE → push CoA'],
          ['`SW-Denied` > 0 і високий CPU', 'Переповнення TCAM або `log` в ACE', '`show platform hardware fed ... tcam utilization`', 'Прибрати `log`; скоротити/обʼєднати SGACL'],
          ['`sgt-map` показує старий чужий SGT', 'Застаріла привʼязка DHCP/SISF/SXP після роумінгу', '`show device-tracking database` + `show lisp ... server`', 'Очистити сесію одного порту / перевірити видалення SXP'],
          ['ISE показує нове правило; комутатор — старе', 'Заблокований CoA (`UDP 1700`) або збій секрету', '`show cts refresh stats` + `show aaa servers`', 'Дозволити `UDP 1700`; виконати `cts refresh policy`'],
          ['Трафік проходить попри комірку `Deny`', 'На SVI відсутнє enforcement або ввімкнено Monitor', '`show run int VlanX` + `permissions default`', 'Увімкнути `cts role-based enforcement`; вимкнути Monitor']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач переїхав із будівлі A в будівлю B й отримує `Access Denied` до внутрішніх серверів, тоді як у будівлі A все працює',
          causes: [
            'Комутатор Edge у будівлі B не зміг оновити SGACL / environment-data з ISE PSN (проблема `UDP 1812/1700`).',
            'Вузол Control-Plane досі тримає застарілий запис RLOC/SGT із будівлі A (повільне оновлення мобільності LISP).'
          ],
          resolution: [
            'Порівняйте `show cts environment-data` і `show cts role-based permissions from X to Y` на Edge-A та Edge-B.',
            'Перевірте, що `show lisp instance-id <ID> ipv4 server <IP>/32` вказує на loopback Edge-B з оновленим SGT.'
          ]
        },
        {
          symptom: 'Власник додатка стверджує, що TrustSec заблокував сервіс, але `show cts role-based counters` показує нульову дельту на `HW-Denied` і `SW-Denied`',
          causes: [
            'Пакет НЕ відкидається SGACL — імовірніше промах LISP RLOC, втрата маршруту за замовчуванням на Border, блокування Fusion Firewall або локальний фаєрвол сервера.'
          ],
          resolution: [
            'Доведіть нульову дельту лічильників під час живого повтору TCP SYN, а потім негайно перейдіть до `ping vrf`, `show lisp ... map-cache` і логів відкидань Fusion NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Який єдиний найшвидший спосіб довести або спростувати, що саме SGACL TrustSec відкидає проблемний потік?',
          a: 'B1-B2: Перевірте `show cts role-based counters from <sSGT> to <dSGT>` до та після відтворення трафіку. Детальніше рівня Senior: Лише позитивна дельта лічильників у `HW-Denied` або `SW-Denied` для цієї точної пари під час тесту доводить відкидання TrustSec. Якщо лічильники не змінилися, негайно переходьте до LISP map-cache, маршрутизації або stateful-фаєрвола замість марної правки SGACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інтерфейс Catalyst Center може показувати зелену позначку "Synced", поки комутатор Fabric Edge усе ще застосовує вчорашній SGACL?',
          a: 'B1-B2: Catalyst Center перевіряє синхронізацію з ISE, а НЕ доставку RADIUS CoA на кожен окремий комутатор доступу. Детальніше рівня Senior: Якщо CoA `UDP 1700` заблоковано до loopback одного комутатора або розійшовся RADIUS secret, ISE успішно зафіксував новий generation ID (зелений у CatC), поки цей окремий комутатор застряг на старих правилах до `cts refresh policy` або періодичного оновлення.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому слід уникати сліпого запуску `clear cts environment-data` під час активного інциденту P1?',
          a: 'B1-B2: Це глобально стирає локальну таблицю назв SGT і контекст політики, розширюючи збій, якщо ISE недоступний. Детальніше рівня Senior: Якщо першопричиною є проблема доступності RADIUS/ISE, очищення environment-data знищує кешований робочий стан на кожному порту комутатора. Завжди спочатку зберігайте виводи і використовуйте неруйнівний `cts refresh policy` або точкове скидання одного порту.',
          difficulty: 'Senior'
        },
        {
          q: 'Що спричиняє розбіжність між IOSd (`show cts role-based permissions`) і таблицею FED ASIC на Catalyst 9300?',
          a: 'B1-B2: Апаратне вичерпання TCAM, непідтримуваний синтаксис ACE або рідкісний дефект програмування ПЗ в ASIC. Детальніше рівня Senior: Порівняння `show cts role-based permissions` і `show platform software fed switch active cts role-based permissions` миттєво викриває розсинхронізацію; перевірте логи `%FED_ACL-3-TCAM_FULL` та `fwd-asic resource tcam utilization` перед ескалацією в TAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконайте 6-кроковий RCA симульованого інциденту із застарілим SGT і пропущеним CoA',
        objectives: [
          'Розрізняти збої Рівня 1 (ISE), Рівня 2 (IOSd) і Рівня 3 (FED ASIC)',
          'Зібрати переконливі докази для TAC перед усуненням несправності'
        ],
        steps: [
          'Дано 3 підказки: (a) CatC показує зелений статус, (b) на Edge-2 `show cts role-based permissions from 10 to 20` показує старе правило `v3`, тоді як ISE має `v4`, (c) `HW-Denied` росте при відтворенні. Визначте зламаний рівень і точний порт для перевірки.',
          'Простежте роумінговий ноутбук, що залишив застарілий SGT `4` на `10.20.22.45` після того, як підрядник орендував ту саму IP через 5 хвилин; перелічіть точні команди для доказу колізії.',
          'Напишіть 4-рядковий неруйнівний скрипт перевірки, що підтверджує виправлення після `cts refresh policy`.'
        ]
      }
    },
    {
      title: 'Troubleshooting płaszczyzny polityk: nieaktualne SGT, awarie synchronizacji ISE i liczniki ról',
      designBrief:
        'Stosuj systematyczny, oparty na dowodach 6-etapowy proces diagnostyczny do izolacji awarii płaszczyzny polityk SD-Access — nieaktualnych powiązań IP-to-SGT, utraconych aktualizacji CoA, brakujących tagów VXLAN-GPO, niezgodności liczników SGACL i cichego rozjazdu synchronizacji ISE/Catalyst Center.',
      overview:
        'Gdy użytkownik zgłasza: **„moja aplikacja działała wczoraj, a dziś przestała po zmianie biurka lub aktualizacji polityki”**, losowe resetowanie konfiguracji marnuje godziny. Inżynierowie poziomu Principal analizują płaszczyznę polityk SD-Access **ściśle w kolejności przepływu pakietu**: (1) **Tożsamość / AuthZ** na wejściowym Edge (`access-session` + SISF), (2) **Powiązanie IP→SGT** (`sgt-map` + rejestracja LISP EID), (3) **Transport inline** (`VXLAN-GPO` / `CMD` / `SXP`), (4) **Synchronizacja ISE i pobieranie polityki** (`environment-data` + `permissions`), (5) **Programowanie wyjściowego ASIC** (`FED` + `TCAM` + `SVI enforcement`) oraz (6) **Dowód w licznikach** (`HW-Denied` vs `SW-Denied` vs `HW-Monitor`).',
      keyConcepts: [
        {
          term: 'Objawy nieaktualnego powiązania IP-to-SGT',
          detail: 'Pojawia się po szybkim ponownym przydziale DHCP, nieczystym roamingu Wi-Fi/przewodowym, niestabilności łącza lub utraconym wycofaniu SXP. Poprzedni SGT pozostaje przypisany do adresu IP, powodując tajemnicze okresowe odrzucenia albo wyciek uprawnień aż do wygaśnięcia `device-tracking` lub timeoutu mobilności LISP.'
        },
        {
          term: 'Pułapka 3-warstwowej desynchronizacji (ISE UI vs Switch IOSd vs FED ASIC)',
          detail: 'Polityka może być zielona w Catalyst Center/ISE (Warstwa 1), podczas gdy IOSd na przełączniku ma stary generation ID (Warstwa 2 — utracone CoA) ALBO IOSd posiada nową regułę, lecz układ ASIC (Warstwa 3 — FED) nie zdołał jej zaprogramować z powodu `TCAM_FULL`. Zawsze sprawdzaj wszystkie trzy warstwy!'
        },
        {
          term: 'Metoda przyrostu (delty) liczników podczas triażu',
          detail: 'Uruchom `show cts role-based counters`, odczekaj 10 sekund powtarzając nieudany ping/TCP SYN, i sprawdź ponownie — dopiero **przyrost** wartości `HW-Denied` lub `SW-Denied` dla dokładnej pary `{sSGT, dSGT}` udowadnia, że to TrustSec odrzucił pakiet (a nie routing, zapora czy LISP!).'
        }
      ],
      architectureDetails: [
        'Najszybsza eliminacja fałszywych tropów: jeśli `HW-Denied` dla `{sSGT, dSGT}` **NIE** rośnie podczas odtwarzania problemu, **natychmiast przestań winić TrustSec**! Sprawdź zamiast tego rozwiązywanie LISP `RLOC`, tabelę routingu / trasę domyślną na Border albo logi Fusion Firewall.',
        'Sygnatura nieaktualnego SGT po roamingu: gdy laptop odłącza się od Edge-1 i w ciągu sekund podłącza do Edge-2, Edge-2 musi zarejestrować nowy `MAC/IP + SGT` na **węźle Control-Plane** (podbicie sekwencji mobilności LISP). Jeśli Edge-1 nadal trzyma aktywną `access-session` (np. długi timer reauth/inactivity za hubem/dokiem), sprawdź konflikty rejestracji przez `show lisp instance-id X ipv4 server`.',
        'Warunek wstępny i ostrzeżenie o ryzyku: unikaj globalnego uruchamiania `clear cts environment-data` lub `clear access-session` w trakcie trwających incydentów — użyj **celowanego** `cts refresh policy` (bezpieczne pobranie pull) albo per-portowego `clear access-session interface Gi1/0/x`, ograniczając promień rażenia.',
        'Deterministyczne wycofanie: zapisz pełne zrzuty diagnostyczne przed zmianą (`show tech-support cts`, `show cts role-based counters`, `show access-session`) przed wykonaniem jakiegokolwiek `clear` lub `refresh`, aby Cisco TAC/RCA zachowało dowód nieaktualnego stanu.'
      ],
      cliTitles: [
        '6-etapowy skrypt triażu płaszczyzny polityk — Fabric Edge (IOS XE 17.12) (Simulated)',
        'Bezpieczne bezprzerwowe odświeżenie i czyszczenie nieaktualnego SGT (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Porównanie `show cts role-based counters from 4 to 20` przed i po odtworzeniu ruchu rozstrzyga, czy wzrósł `HW-Denied` (`+5` odrzuceń przy powtórkach SYN). Porównanie IOSd z `platform software fed` potwierdza czystą synchronizację polityki w sprzęcie ASIC.',
      comparisonTable: {
        title: 'Szybka tabela sygnatur awarii polityki SD-Access',
        headers: ['Obserwowany objaw', 'Najbardziej prawdopodobna przyczyna', 'Rozstrzygające polecenie', 'Punktowa naprawa'],
        rows: [
          ['`HW-Denied` rośnie przy teście', 'Celowa lub błędna komórka SGACL', '`show cts role-based permissions from X to Y`', 'Popraw ACE w ISE → push CoA'],
          ['`SW-Denied` > 0 i wysokie CPU', 'Przepełnienie TCAM lub `log` w ACE', '`show platform hardware fed ... tcam utilization`', 'Usuń `log`; uprość/skonsoliduj SGACL'],
          ['`sgt-map` pokazuje stary SGT innego użytkownika', 'Nieaktualny wpis DHCP/SISF/SXP po roamingu', '`show device-tracking database` + `show lisp ... server`', 'Wyczyść sesję pojedynczego portu / sprawdź delete SXP'],
          ['ISE ma nową regułę; przełącznik starą', 'Zablokowane CoA (`UDP 1700`) lub błędny secret', '`show cts refresh stats` + `show aaa servers`', 'Odblokuj `UDP 1700`; uruchom `cts refresh policy`'],
          ['Ruch przechodzi mimo komórki `Deny`', 'Brak enforcement na SVI lub aktywny Monitor', '`show run int VlanX` + `permissions default`', 'Włącz `cts role-based enforcement`; wyłącz Monitor']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik przeniósł się z budynku A do budynku B i dostaje `Access Denied` do serwerów wewnętrznych, podczas gdy w budynku A wszystko działa',
          causes: [
            'Przełącznik Edge w budynku B nie zdołał odświeżyć SGACL / environment-data z ISE PSN (problem `UDP 1812/1700`).',
            'Węzeł Control-Plane nadal utrzymuje nieaktualne mapowanie RLOC/SGT z budynku A (opóźniona aktualizacja mobilności LISP).'
          ],
          resolution: [
            'Porównaj `show cts environment-data` oraz `show cts role-based permissions from X to Y` na Edge-A i Edge-B.',
            'Sprawdź, czy `show lisp instance-id <ID> ipv4 server <IP>/32` wskazuje loopback Edge-B ze zaktualizowanym SGT.'
          ]
        },
        {
          symptom: 'Właściciel aplikacji zgłasza blokadę TrustSec, ale `show cts role-based counters` wykazuje zerową deltę na `HW-Denied` i `SW-Denied`',
          causes: [
            'Pakiet NIE jest odrzucany przez SGACL — bardziej prawdopodobne jest chybienie LISP RLOC, brak trasy domyślnej na Border, blokada Fusion Firewall lub lokalna zapora serwera.'
          ],
          resolution: [
            'Potwierdź brak przyrostu liczników przy żywej próbie TCP SYN, a następnie natychmiast przejdź do `ping vrf`, `show lisp ... map-cache` oraz logów odrzuceń Fusion NGFW.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki jest jeden najszybszy sposób udowodnienia lub wykluczenia, że to właśnie SGACL TrustSec odrzuca wadliwy przepływ?',
          a: 'B1-B2: Sprawdź `show cts role-based counters from <sSGT> to <dSGT>` przed i po odtworzeniu ruchu. Szczegół Senior: Wyłącznie dodatnia delta liczników `HW-Denied` lub `SW-Denied` dla dokładnej pary w trakcie testu dowodzi odrzucenia TrustSec. Jeśli liczniki stoją w miejscu, natychmiast przejdź do LISP map-cache, routingu lub zapory stanowej zamiast bezcelowo edytować SGACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego interfejs Catalyst Center może pokazywać zielony status "Synced", podczas gdy przełącznik Fabric Edge nadal egzekwuje wczorajszy SGACL?',
          a: 'B1-B2: Catalyst Center weryfikuje synchronizację z ISE, a NIE dostarczenie RADIUS CoA do każdego pojedynczego przełącznika dostępowego. Szczegół Senior: Gdy CoA `UDP 1700` jest blokowane w stronę loopback jednego przełącznika lub rozjechał się jego RADIUS secret, ISE zatwierdził nowy generation ID (zielony w CatC), a ten jeden przełącznik utknął na starych regułach do czasu `cts refresh policy` lub cyklicznego odświeżenia.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nie należy bezrefleksyjnie uruchamiać `clear cts environment-data` podczas aktywnej awarii P1?',
          a: 'B1-B2: Globalnie kasuje to lokalną tabelę nazw SGT i kontekst polityk, poszerzając awarię w razie niedostępności ISE. Szczegół Senior: Jeśli przyczyną jest brak osiągalności RADIUS/ISE, wyczyszczenie environment-data usuwa działające wpisy z pamięci podręcznej dla wszystkich portów przełącznika. Najpierw zapisz wyjścia diagnostyczne i użyj bezpiecznego `cts refresh policy` lub resetu pojedynczego portu.',
          difficulty: 'Senior'
        },
        {
          q: 'Co powoduje rozbieżność między IOSd (`show cts role-based permissions`) a tabelą FED ASIC na Catalyst 9300?',
          a: 'B1-B2: Sprzętowe wyczerpanie TCAM, nieobsługiwana składnia ACE lub rzadki błąd programowania oprogramowania do ASIC. Szczegół Senior: Porównanie `show cts role-based permissions` oraz `show platform software fed switch active cts role-based permissions` od razu ujawnia desynchronizację; sprawdź logi `%FED_ACL-3-TCAM_FULL` i `fwd-asic resource tcam utilization` przed eskalacją do TAC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadź 6-etapowe RCA dla symulowanego incydentu nieaktualnego SGT i utraconego CoA',
        objectives: [
          'Rozróżniać awarie Warstwy 1 (ISE), Warstwy 2 (IOSd) i Warstwy 3 (FED ASIC)',
          'Zebrać spójne dowody dla TAC przed wdrożeniem naprawy'
        ],
        steps: [
          'Dane 3 wskazówki: (a) CatC pokazuje zielony status, (b) na Edge-2 `show cts role-based permissions from 10 to 20` pokazuje starą regułę `v3`, podczas gdy ISE ma `v4`, (c) `HW-Denied` rośnie przy teście. Wskaż uszkodzoną warstwę i dokładny port do sprawdzenia.',
          'Prześledź roaming laptopa pozostawiający nieaktualny SGT `4` na `10.20.22.45` po tym, jak podwykonawca wydzierżawił ten sam IP 5 minut później; wymień polecenia udowadniające kolizję.',
          'Napisz 4-liniowy bezprzerwowy skrypt weryfikujący skuteczność naprawy po `cts refresh policy`.'
        ]
      }
    }
  );

  // =========================================================================
  // SUBCATEGORY 2: sda-border-fusion-shared (Topics 11–20)
  // =========================================================================

  // 11. sda5c4-border-internal-external-anywhere
  regTopic(
    'cisco',
    'sda5c4-border-internal-external-anywhere',
    {
      title: 'Вузли Internal, External та Anywhere Border: точна семантика імпорту/експорту маршрутів',
      designBrief:
        'Оберіть точну роль SD-Access Border — Internal, External або Anywhere (Internal+External) — опанувавши роботу LISP Proxy-ETR/ITR, імпорт маршрутів BGP-to-LISP і залучення невідомих призначень `0.0.0.0/0` на межах кампусу, дата-центру та Інтернету.',
      overview:
        'Не всі вузли SD-Access Border поводяться однаково у площині керування LISP! Вибір **Internal**, **External** або **Anywhere** визначає **дві критичні поведінки маршрутизації**: (1) **чи оголошує Border маршрут за замовчуванням `0.0.0.0/0` (PxTR)** для залучення *невідомого* трафіку з фабрики, та (2) **чи імпортуються конкретні зовнішні префікси BGP у базу LISP Map-Server**. Помилковий вибір тихо перетворює вихід в Інтернет на blackhole або змушує кампусний трафік проходити через хибний канал дата-центру!',
      keyConcepts: [
        {
          term: 'Internal Border (ЛИШЕ відомі префікси — без default)',
          detail: 'Використовується для **відомих внутрішніх призначень компанії** (підмережі Data Center, приватні філії WAN, MPLS VPN). Він **імпортує конкретні префікси BGP** (`redistribute`/`network`, вивчені через eBGP VRF-Lite) **у LISP**, і **НЕ** реєструється як Proxy-ETR за замовчуванням `0.0.0.0/0` (`use-petr` / сток для невідомих призначень). Якщо префіксу немає у таблиці BGP, трафік НЕ вийде через Internal Border!'
        },
        {
          term: 'External Border (Default `0.0.0.0/0` — невідомі призначення)',
          detail: 'Використовується для **Інтернету / недовіреного / catch-all зовнішнього виходу**. Реєструється як **LISP Proxy-ETR (PxTR)** для **невідомих призначень (`0.0.0.0/0`)** без заливання 900 000 інтернет-префіксів у LISP Map-Server! Комутатори Fabric Edge пересилають будь-яке призначення, відсутнє в LISP Map-Server, на External Border.'
        },
        {
          term: 'Anywhere Border (решта світу — обʼєднана роль)',
          detail: 'Сучасна типова рекомендація Cisco (у ранньому DNA Center називалася *External Border*): обслуговує **і** відомі внутрішні маршрути (імпортовані у LISP або досяжні через default `0.0.0.0/0`), **і** невідомі зовнішні/інтернет-призначення. Ідеально для єдиної пари ядра кампусу, де один Fusion Router/Firewall обслуговує DC + WAN + Інтернет.'
        }
      ],
      architectureDetails: [
        'Класичний розділений дизайн Border (Split-Border): розмістіть **Internal Borders** до приватного DC/MPLS (наприклад, `10.100.0.0/16` імпортується в LISP) ТА **External Borders** до локальних фаєрволів виходу в Інтернет (default `0.0.0.0/0`). Fabric Edge виконує **LISP longest-prefix match**: DC-трафік іде на Internal Border, інтернет-трафік пропускає Map-Server і йде на External Border!',
        'Пастка сумаризації Internal Border: якщо випадково ввімкнути **auto-summarization** або інжектувати `0.0.0.0/0` в **Internal Border**, це порушить намір роздільної маршрутизації й перетягне інтернет-трафік на шлях DC/WAN.',
        'Напрямок експорту (Fabric → External): і Internal, і External Border **експортують сумаризовані префікси фабричних IP-пулів** із LISP (`lisp` → `route-target`/BGP `network` або `aggregate-address`) до зовнішніх пірів Fusion eBGP — НЕ окремі хости `/32`! Це тримає зовнішні таблиці BGP чистими й усуває шторм оновлень під час роумінгу ноутбуків між Fabric Edge.',
        'Передумова та попередження про ризик: зміна ролі активного Border у Catalyst Center (наприклад, Internal → Anywhere) переписує станзи LISP `map-cache`/`proxy-etr`/BGP export і короткочасно скидає активні сесії Border; завжди перевіряйте таблиці маршрутизації перед зміною ролі.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Перевірка LISP PxTR проти імпорту BGP-to-LISP (Simulated)',
        'Fabric Edge — Перевірка LISP Default Map-Cache, що вказує на External/Anywhere Border (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. На Anywhere/External Border `show lisp instance-id 4099 ipv4` підтверджує `Proxy ETR: enabled`. На Fabric Edge `map-cache 0.0.0.0/0` балансує невідомі призначення між Border-1 (`10.255.0.2`) і Border-2 (`10.255.0.3`), тоді як конкретні DC-префікси (`10.100.0.0/16`) розвʼязуються через реєстрації Internal Border.',
      comparisonTable: {
        title: 'Типи SD-Access Border: семантика площини керування',
        headers: ['Тип Border', 'Імпортує префікси BGP у LISP?', 'Реєструє `0.0.0.0/0` (Default/PxTR)?', 'Експортує фабричні пули в BGP?', 'Основний сценарій'],
        rows: [
          ['**Internal Border**', '**ТАК** (конкретні внутрішні префікси)', 'Ні (лише відомі маршрути)', '**ТАК** (агреговані пули)', 'Виділений приватний вихід DC / MPLS WAN'],
          ['**External Border**', 'Ні (без повної таблиці в LISP!)', '**ТАК** (залучає невідомі / Інтернет)', '**ТАК** (агреговані пули)', 'Виділений вихід в Інтернет / DMZ'],
          ['**Anywhere Border**', 'Опційно / через default (`0.0.0.0/0`)', '**ТАК** (залучає весь зовнішній)', '**ТАК** (агреговані пули)', 'Більшість сучасних кампусів (єдина пара Fusion)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі кампусу досягають серверів Data Center (`10.100.0.0/16`), але інтернет-трафік (`198.51.100.10`) миттєво відкидається з destination unreachable',
          causes: [
            'У фабриці існують лише вузли **Internal Border** (немає жодного External/Anywhere Border, що оголошує `0.0.0.0/0` PxTR).',
            'External Border втратив вищий eBGP `0.0.0.0/0` і відкликав свою роль default.'
          ],
          resolution: [
            'Перегляньте `show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0` на Fabric Edge — підтвердіть дійсні досяжні RLOC Border.',
            'Переконайтеся, що принаймні одна резервна пара Border налаштована як **External** або **Anywhere** (із дійсним вищим маршрутом за замовчуванням).'
          ]
        },
        {
          symptom: 'Префікси Data Center (`10.100.0.0/16`) помилково виходять через локальний інтернет-фаєрвол (External Border) замість Internal Border',
          causes: [
            'Імпорт маршрутів BGP на Internal Border впав або не містив `10.100.0.0/16`, тому комутатори Edge перейшли на `0.0.0.0/0` на External Border.'
          ],
          resolution: [
            'Перевірте `show ip bgp vpnv4 vrf CORP_VN` і `show lisp instance-id 4099 ipv4 database` на Internal Border.',
            'Відновіть відсутнє оголошення BGP-префікса з Fusion/DC-ядра, щоб конкретний префікс переміг `0.0.0.0/0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому External Border НІКОЛИ не повинен імпортувати повну інтернет-таблицю BGP у SD-Access LISP Map-Server?',
          a: 'B1-B2: Памʼять кампусних комутаторів і таблиці керування LISP миттєво переповняться, намагаючись утримати ~950 000 інтернет-маршрутів. Детальніше рівня Senior: Натомість External Border оголошує `0.0.0.0/0` як Proxy-ETR (PxTR). Комутатори Fabric Edge кешують лише локальні/активні внутрішні призначення й просто направляють невідомі зовнішні призначення до RLOC External Border.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між Internal Border та Anywhere Border у Catalyst Center?',
          a: 'B1-B2: Internal Border обробляє лише відомі внутрішні префікси, імпортовані в LISP; Anywhere Border обробляє і відомі внутрішні, і невідомі зовнішні/default призначення. Детальніше рівня Senior: Розділені дизайни використовують Internal Border для приватних DC/WAN-префіксів та External Border для інтернет-виходу `0.0.0.0/0`. Більшість підприємств спрощують архітектуру до резервних **Anywhere Border**, підключених до Fusion Router/Firewall, які приймають повне рішення маршрутизації.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи оголошує Fabric Border окремі маршрути `/32` роумінгових ноутбуків назовні пірам Fusion eBGP?',
          a: 'B1-B2: Ні — він експортує сумаризовані підмережі кампусних IP-пулів (наприклад, `/22` або `/24`), щоб зберігати стабільність зовнішнього BGP. Детальніше рівня Senior: Експорт хостів `/32` спричиняв би постійний шторм оновлень BGP щоразу, коли клієнт Wi-Fi переходить між AP чи засинає. Сумаризовані префікси IP-пулів вказують на вузли Border, які вже локально через LISP знаходять точний поточний Edge RLOC.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли Fabric Edge має І Internal Border (імпорт `10.100.0.0/16`), І External Border (`0.0.0.0/0`), як він обирає вихід для `10.100.40.15`?',
          a: 'B1-B2: Правило найдовшого префікса обирає `/16` на Internal Border замість `/0` на External Border. Детальніше рівня Senior: Edge запитує Control-Plane Map-Server; реєстрація `/16` розвʼязується на RLOC Internal Border, тоді як інтернет-IP потрапляє у negative/default кеш (`0.0.0.0/0`) і тунелюється до RLOC External Border.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Симулятор рішень маршрутизації Split Border проти Anywhere Border',
        objectives: [
          'Простежити пошук LISP для 3 класів призначень через Internal та External Border',
          'Спрогнозувати failover при втраті BGP на одному з Border'
        ],
        steps: [
          'Дано `CORP_VN` (VNID 4099) з Internal Border-A (імпортовано `10.100.0.0/16`) та External Border-B (`0.0.0.0/0` PxTR). Простежте трафік до `10.20.22.99` (кампус), `10.100.40.15` (DC) і `203.0.113.50` (Інтернет).',
          'Змоделюйте втрату `10.100.0.0/16` від BGP-піра Border-A — точно поясніть, куди далі піде трафік до `10.100.40.15` і чому.',
          'Визначте, чи варто для філіального кампусу на 1 500 користувачів з однією парою фаєрволів використовувати Split Borders або Anywhere Borders.'
        ]
      }
    },
    {
      title: 'Węzły Internal, External i Anywhere Border: dokładna semantyka importu/eksportu tras',
      designBrief:
        'Dobierz dokładną rolę SD-Access Border — Internal, External lub Anywhere (Internal+External) — opanowując działanie LISP Proxy-ETR/ITR, import tras BGP-to-LISP oraz przyciąganie nieznanych celów `0.0.0.0/0` na granicach kampusu, centrum danych i Internetu.',
      overview:
        'Nie wszystkie węzły SD-Access Border zachowują się jednakowo w płaszczyźnie sterowania LISP! Wybór roli **Internal**, **External** lub **Anywhere** decyduje o **dwóch kluczowych zachowaniach routingu**: (1) **czy Border rozgłasza trasę domyślną `0.0.0.0/0` (PxTR)**, aby przyciągać *nieznany* ruch z fabryki oraz (2) **czy konkretne zewnętrzne prefiksy BGP są importowane do bazy LISP Map-Server**. Błędny wybór po cichu tworzy blackhole dla Internetu albo zawraca ruch kampusowy przez niewłaściwe łącze centrum danych!',
      keyConcepts: [
        {
          term: 'Internal Border (WYŁĄCZNIE znane prefiksy — brak default)',
          detail: 'Stosowany dla **znanych wewnętrznych celów firmy** (podsieci Data Center, prywatne oddziały WAN, MPLS VPN). **Importuje konkretne prefiksy BGP** (`redistribute`/`network` poznane przez eBGP VRF-Lite) **do LISP** i **NIE** rejestruje się jako domyślny Proxy-ETR `0.0.0.0/0` (`use-petr` / ujście dla nieznanych celów). Jeśli prefiksu brakuje w tabeli BGP, ruch NIE wyjdzie przez Internal Border!'
        },
        {
          term: 'External Border (Default `0.0.0.0/0` — nieznane cele)',
          detail: 'Stosowany dla **Internetu / niezaufanego / catch-all wyjścia zewnętrznego**. Rejestruje się jako **LISP Proxy-ETR (PxTR)** dla **nieznanych celów (`0.0.0.0/0`)** bez wrzucania 900 000 prefiksów internetowych do LISP Map-Server! Przełączniki Fabric Edge kierują każdy cel nieobecny w LISP Map-Server do External Border.'
        },
        {
          term: 'Anywhere Border (reszta świata — rola połączona)',
          detail: 'Obecna domyślna rekomendacja Cisco (we wczesnym DNA Center nazywana *External Border*): obsługuje **zarówno** znane trasy wewnętrzne (importowane do LISP lub osiągalne przez default `0.0.0.0/0`), **jak i** nieznane cele zewnętrzne/internetowe. Idealna dla pojedynczej pary rdzeniowej kampusu, gdzie jeden Fusion Router/Firewall obsługuje DC + WAN + Internet.'
        }
      ],
      architectureDetails: [
        'Klasyczny projekt dzielony (Split-Border): połącz **Internal Borders** z prywatnym DC/MPLS (np. `10.100.0.0/16` importowane do LISP) ORAZ **External Borders** z lokalnymi zaporami wyjściowymi do Internetu (`0.0.0.0/0` default). Fabric Edge wykonuje **dopasowanie najdłuższego prefiksu LISP**: ruch DC trafia do Internal Border, a ruch internetowy omija Map-Server i wychodzi przez External Border!',
        'Pułapka sumaryzacji Internal Border: przypadkowe włączenie **auto-summarization** lub wstrzyknięcie `0.0.0.0/0` do **Internal Border** łamie intencję rozdzielonego routingu i kieruje ruch internetowy na łącze DC/WAN.',
        'Kierunek eksportu (Fabric → External): zarówno Internal, jak i External Border **eksportują zagregowane prefiksy pul IP fabryki** z LISP (`lisp` → `route-target`/BGP `network` lub `aggregate-address`) do zewnętrznych peerów Fusion eBGP — NIE pojedyncze hosty `/32`! Dzięki temu zewnętrzne tabele BGP są czyste i wolne od churnu podczas roamingu laptopów między Edge’ami.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana roli działającego Bordera w Catalyst Center (np. Internal → Anywhere) rekonfiguruje wpisy LISP `map-cache`/`proxy-etr`/eksport BGP i chwilowo przerywa aktywne sesje Border; zawsze sprawdź tabele routingu przed zmianą roli.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Weryfikacja LISP PxTR vs import tras BGP-to-LISP (Simulated)',
        'Fabric Edge — Inspekcja LISP Default Map-Cache wskazującego na External/Anywhere Border (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Na Anywhere/External Border polecenie `show lisp instance-id 4099 ipv4` potwierdza `Proxy ETR: enabled`. Na Fabric Edge wpis `map-cache 0.0.0.0/0` rozkłada nieznane cele między Border-1 (`10.255.0.2`) a Border-2 (`10.255.0.3`), natomiast konkretne prefiksy DC (`10.100.0.0/16`) rozwiązują się przez rejestracje Internal Border.',
      comparisonTable: {
        title: 'Typy SD-Access Border: semantyka płaszczyzny sterowania',
        headers: ['Typ Border', 'Importuje prefiksy BGP do LISP?', 'Rejestruje `0.0.0.0/0` (Default/PxTR)?', 'Eksportuje pule fabryki do BGP?', 'Główne zastosowanie'],
        rows: [
          ['**Internal Border**', '**TAK** (konkretne prefiksy wewnętrzne)', 'Nie (tylko znane trasy)', '**TAK** (agregaty pul)', 'Dedykowane prywatne wyjście DC / MPLS WAN'],
          ['**External Border**', 'Nie (brak pełnej tablicy w LISP!)', '**TAK** (przyciąga nieznane / Internet)', '**TAK** (agregaty pul)', 'Dedykowane wyjście do Internetu / DMZ'],
          ['**Anywhere Border**', 'Opcjonalnie / przez default (`0.0.0.0/0`)', '**TAK** (przyciąga cały ruch zewnętrzny)', '**TAK** (agregaty pul)', 'Większość nowoczesnych kampusów (jedna para Fusion)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy kampusu osiągają serwery Data Center (`10.100.0.0/16`), lecz ruch internetowy (`198.51.100.10`) natychmiast kończy się błędem destination unreachable',
          causes: [
            'W fabryce istnieją wyłącznie węzły **Internal Border** (brak External/Anywhere Border ogłaszającego `0.0.0.0/0` PxTR).',
            'External Border utracił nadrzędne eBGP `0.0.0.0/0` i wycofał swoją rolę default.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id 4099 ipv4 map-cache 0.0.0.0/0` na Fabric Edge — potwierdź poprawne osiągalne RLOC Border.',
            'Upewnij się, że co najmniej jedna redundantna para Borderów ma rolę **External** lub **Anywhere** (z ważną trasą domyślną powyżej).'
          ]
        },
        {
          symptom: 'Prefiksy Data Center (`10.100.0.0/16`) błędnie wychodzą przez lokalną zaporę internetową (External Border) zamiast przez Internal Border',
          causes: [
            'Import tras BGP na Internal Border zanikł lub nie zawierał `10.100.0.0/16`, więc przełączniki Edge spadły na `0.0.0.0/0` na External Border.'
          ],
          resolution: [
            'Sprawdź `show ip bgp vpnv4 vrf CORP_VN` oraz `show lisp instance-id 4099 ipv4 database` na Internal Border.',
            'Przywróć brakujące ogłoszenie prefiksu BGP z rdzenia Fusion/DC, aby konkretny prefiks wygrał z `0.0.0.0/0`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego External Border NIGDY nie może importować pełnej internetowej tabeli BGP do SD-Access LISP Map-Server?',
          a: 'B1-B2: Pamięć przełączników kampusowych i tabele sterowania LISP natychmiast by się przepełniły przy próbie przechowywania ~950 000 tras z Internetu. Szczegół Senior: Zamiast tego External Border ogłasza `0.0.0.0/0` jako Proxy-ETR (PxTR). Przełączniki Fabric Edge buforują wyłącznie lokalne/aktywne cele wewnętrzne i kierują nieznane cele zewnętrzne na RLOC External Border.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między Internal Border a Anywhere Border w Catalyst Center?',
          a: 'B1-B2: Internal Border obsługuje wyłącznie znane prefiksy wewnętrzne zaimportowane do LISP; Anywhere Border obsługuje zarówno znane wewnętrzne, jak i nieznane zewnętrzne/domyślne cele. Szczegół Senior: Architektura dzielona używa Internal Border dla prywatnych prefiksów DC/WAN i External Border dla wyjścia `0.0.0.0/0` do Internetu. Większość firm upraszcza sieć do redundantnych **Anywhere Border** podłączonych do Fusion Router/Firewall podejmujących pełną decyzję routingu.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy Fabric Border ogłasza pojedyncze trasy `/32` roamingujących laptopów na zewnątrz do peerów Fusion eBGP?',
          a: 'B1-B2: Nie — eksportuje zagregowane podsieci kampusowych pul IP (np. `/22` lub `/24`), zachowując stabilność zewnętrznego BGP. Szczegół Senior: Eksport hostów `/32` wywoływałby ciągłe aktualizacje BGP przy każdym roamingu klienta Wi-Fi. Zagregowane prefiksy pul IP wskazują na Bordery, które lokalnie przez LISP docierają do aktualnego Edge RLOC.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy Fabric Edge widzi ZARÓWNO Internal Border importujący `10.100.0.0/16`, jak i External Border obsługujący `0.0.0.0/0`, jak wybiera wyjście dla `10.100.40.15`?',
          a: 'B1-B2: Najdłuższy prefiks wybiera `/16` na Internal Border zamiast `/0` na External Border. Szczegół Senior: Edge odpytuje Control-Plane Map-Server; rejestracja `/16` wskazuje RLOC Internal Border, natomiast adres internetowy trafia do wpisu negative/default (`0.0.0.0/0`) i tuneluje się do RLOC External Border.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulator decyzji routingu Split Border vs Anywhere Border',
        objectives: [
          'Prześledzić wyszukiwanie LISP dla 3 klas celów na Internal i External Border',
          'Przewidzieć failover po utracie BGP na jednym z Borderów'
        ],
        steps: [
          'Dane `CORP_VN` (VNID 4099) z Internal Border-A (zaimportowane `10.100.0.0/16`) i External Border-B (`0.0.0.0/0` PxTR). Prześledź ruch do `10.20.22.99` (kampus), `10.100.40.15` (DC) oraz `203.0.113.50` (Internet).',
          'Zasymuluj utratę `10.100.0.0/16` od peera BGP na Border-A — dokładnie wyjaśnij, gdzie skieruje się ruch do `10.100.40.15` i dlaczego.',
          'Rozstrzygnij, czy oddział na 1 500 użytkowników z jedną parą zapór powinien wdrożyć Split Borders czy Anywhere Borders.'
        ]
      }
    }
  );

  // 12. sda5c4-border-handoff-auto-vs-manual
  regTopic(
    'cisco',
    'sda5c4-border-handoff-auto-vs-manual',
    {
      title: 'Автоматизація Border Hand-Off (L3 VRF-Lite/eBGP) проти ручної конфігурації Border',
      designBrief:
        'Чітко визначте, коли використовувати автоматизований Layer 3 Border Hand-Off у Catalyst Center (автоматичне виділення VLAN, транзитних IP `/30` або `/31`, підінтерфейсів VRF-Lite та eBGP-пірів), а коли ручну конфігурацію Border для нестандартних route-maps, налаштування BFD або інтеграції зі старим ядром.',
      overview:
        '**Автоматизація Layer 3 Border Hand-Off** у Catalyst Center кардинально знижує ризик людських друкарських помилок: оберіть транзитний IP-пул (наприклад, `10.255.10.0/24`), введіть ASN маршрутизатора Fusion (наприклад, `65100`), виберіть ваші VN — і Catalyst Center **автоматично створить підінтерфейси dot1Q, лінки point-to-point `/30`, привʼязки VRF, сусідів eBGP і редистрибуцію LISP-to-BGP** на комутаторі Border. Проте **автоматизація зупиняється на межі комутатора Border** (якщо пір не керується/не виявлений) — а нестандартні вимоги, як-от **вхідні route-maps, AS-prepend, BFD, фіксовані VLAN ID або multi-hop eBGP**, потребують точного розуміння меж перевизначення або ручної конфігурації!',
      keyConcepts: [
        {
          term: 'Що Catalyst Center автоматизує на Border',
          detail: 'Для кожного обраного VN + інтерфейсу hand-off Catalyst Center резервує унікальний **dot1Q VLAN ID** (починаючи з налаштованого діапазону, наприклад, `3000+`), виділяє **підмережу `/30` IPv4** (та `/126` за ввімкненого IPv6) із пулу Border Hand-Off, створює `interface Vlan/Gig.X` у відповідному VRF, вмикає eBGP до IP Fusion (`neighbor ... remote-as`) і редистрибутує фабричні пули LISP.'
        },
        {
          term: 'Відповідальність боку піра (Fusion Router / Firewall)',
          detail: 'У brownfield/сторонніх середовищах Fusion (наприклад, Palo Alto, Fortinet, NX-OS, некерований Catalyst) **ви МУСИТЕ вручну віддзеркалити** точні VLAN ID, IP `/30`, VRF/virtual-routers та eBGP ASN на стороні Fusion — один неправильний тег VLAN залишає BGP у стані `Active/Idle`!'
        },
        {
          term: 'Автоматизований Hand-Off проти ручних перевизначень шаблонами',
          detail: 'Навіть з Automated Hand-Off **не можна** редагувати CLI-станзи, якими володіє Catalyst Center, напряму (наступний Deploy перезапише їх!). Використовуйте **CLI Day-N Templates** (акуратно обмежені) для додаткових налаштувань на кшталт **BFD**, `maximum-paths` або **route-maps** — або обирайте **Manual Border Hand-Off** лише для дуже нестандартних ядер brownfield, що не допускають автопризначених VLAN/IP.'
        }
      ],
      architectureDetails: [
        'Математика вичерпання IP-пулу: кожен VN на кожному лінку Border витрачає **1× `/30` (4 IP)** (деякі новіші релізи підтримують `/31`). Для `2 Border × 2 uplinks × 8 VN = 32 підмережі × 4 = 128 IP`! Завжди закладайте пул Border Hand-Off розміром **`/23` або `/24`** (ніколи тісний `/27`!).',
        'Попередження про колізію VLAN ID: Automated L3 Hand-Off призначає VLAN ID динамічно, починаючи з діапазону Catalyst Center; перевірте наявні транки Fusion **до** натискання Deploy, щоб уникнути конфлікту зі старими користувацькими або службовими VLAN (наприклад, VLAN `3000` уже зайнятий під DMZ!).',
        'Передумова та попередження про ризик: видалення й повторне створення Border Hand-Off у Catalyst Center одночасно розриває **усі сесії eBGP VRF-Lite** на цьому інтерфейсі й може **перепризначити інші VLAN ID / IP `/30`**, повністю зламавши сторону Fusion до оновлення!',
        'Детермінований відкат: експортуйте точну CSV-матрицю Border-to-Fusion (`VN | VLAN ID | Border IP | Fusion IP | Local ASN | Remote ASN`) і резервну копію running-config **перед** зміною hand-off, щоб можна було миттєво відновити ручні піри Fusion.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Приклад станзи автоматизованого L3 VRF-Lite Hand-Off (Simulated)',
        'Відповідна конфігурація на боці Fusion (приклад ручного піра) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Збіг VLAN `3001`, підмережі `10.255.10.0/30` та ASN (`65001 ↔ 65100`) виводить eBGP `CORP_VN` у стан `Established`, оголошуючи сумаризований кампусний пул `10.20.22.0/24` назовні й отримуючи `0.0.0.0/0` всередину.',
      comparisonTable: {
        title: 'Автоматизований L3 Border Hand-Off проти ручної конфігурації Border',
        headers: ['Критерій', 'Автоматизований Hand-Off Catalyst Center', 'Ручна конфігурація Border'],
        rows: [
          ['**Швидкість і захист від друкарських помилок**', 'Швидко, повторювано для десятків VN', 'Повільно, ризик помилок на двох Border'],
          ['**Виділення VLAN та `/30`**', 'Автоматично з пулу (ведіть CSV!)', 'Повністю кастомні старі VLAN / `/31`'],
          ['**Ризик дрейфу / перезапису**', 'Ручні CLI-правки перезаписуються при Re-Deploy', 'Автоматизація не перезаписує (ручна власність)'],
          ['**Кастомні Route-Maps / BFD / тюнінг**', 'Потребує додаткових шаблонів Day-N', 'Повна гнучкість прямого CLI'],
          ['**Рекомендований вибір**', '**ТАК** (стандарт для greenfield/brownfield)', 'Лише рідкісні нестандартні винятки brownfield']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Автоматизований Border Hand-Off розгорнувся без помилок у Catalyst Center, але Fusion eBGP завис у стані `Active`',
          causes: [
            'Невідповідність dot1Q VLAN ID або IP `/30` між автопризначенням Catalyst Center і ручною конфігурацією піра Fusion.',
            'Неправильний remote ASN на одній зі сторін (наприклад, `65001` проти `65000`).'
          ],
          resolution: [
            'Перевірте точні VLAN/IP/ASN у таблиці Catalyst Center **Host Onboarding > Hand-Off**.',
            'Виконайте `ping vrf CORP_VN 10.255.10.2` із Border; якщо пінг не йде, спочатку перевірте L1/інкапсуляцію dot1Q до будь-яких правок BGP.'
          ]
        },
        {
          symptom: 'Користувацький вхідний `route-map` або команда `bfd` зникли з Border після планового онбордингу VN',
          causes: [
            'Інженер прописав команди CLI вручну всередині підінтерфейсу/станзи BGP під керуванням Catalyst Center замість використання додаткового шаблону Day-N.'
          ],
          resolution: [
            'Перенесіть додаткові параметри (BFD, таймери, route-maps) у **Catalyst Center Configuration Templates**, прикріплені до профілю Border, щоб майбутні деплої їх зберігали.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які саме обʼєкти Catalyst Center автоматично створює під час Automated L3 Border Hand-Off?',
          a: 'B1-B2: Він створює dot1Q підінтерфейси (або SVI) на кожен VN, IP point-to-point `/30`, привʼязки VRF, сесії сусідів eBGP і експорт фабричних маршрутів на комутаторі Border. Детальніше рівня Senior: Він виділяє VLAN ID і підмережі `/30` зі спеціального пулу hand-off, звʼязує кожен VN із відповідним VRF і налаштовує імпорт-експорт BGP/LISP. Важливо: якщо маршрутизатор/фаєрвол Fusion не автоматизується Catalyst Center, інженери мусять вручну віддзеркалити ці точні VLAN, IP і ASN на пірі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому НІКОЛИ не слід вручну редагувати команди BGP безпосередньо в CLI автоматизованого комутатора Border?',
          a: 'B1-B2: Наступний запуск provision/deploy у Catalyst Center може перезаписати ручні правки або конфліктувати з ними. Детальніше рівня Senior: Catalyst Center володіє інтентом автоматизованих станз hand-off. Кастомізації на кшталт BFD, route-maps чи AS-override слід застосовувати через версіоновані шаблони Catalyst Center Day-N (або ретельно тестувати поза автоматизованими блоками).',
          difficulty: 'Senior'
        },
        {
          q: 'Який розмір пулу IP для Border Hand-Off слід закласти перед розгортанням мульти-VN кампусу?',
          a: 'B1-B2: Щонайменше `/24` (або `/23` для великих кампусів), щоб покрити всі VN на двох Border і кількох аплинках. Детальніше рівня Senior: Кожен VN на кожному лінку Border споживає `/30` (4 IP): 2 Border × 2 лінки Fusion × 10 VN = 40 `/30` = уже 160 IP! Вичерпання пулу посеред проєкту змушує робити ризиковане розширення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому повторне створення Automated Border Hand-Off у Catalyst Center небезпечне в робочі години?',
          a: 'B1-B2: Воно одночасно розриває всі BGP-сесії VN і може призначити нові VLAN ID або IP `/30`. Детальніше рівня Senior: Видалення і повторне додавання hand-off робить статичні мапінги VLAN/IP на пірі Fusion недійсними (якщо їх не підготували заздалегідь), спричиняючи повний простой виходу кампусу до узгодження обох сторін.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Сплануйте та перевірте матрицю Automated L3 Hand-Off на 6 VN і два Border',
        objectives: [
          'Точно розрахувати розмір IPv4-пулу hand-off',
          'Створити безпомилкову матрицю пірингу Border↔Fusion'
        ],
        steps: [
          'Розподіліть підмережі `/30` із `10.255.10.0/24` і VLAN `3001–3012` для 6 VN через Border-1 і Border-2 до пари Fusion Firewall.',
          'Додайте BFD (`250ms × 3`) у станзу Fusion і перевірте, чому `/30` залишає запас ще на 52 майбутні лінки VN.',
          'Напишіть 3-командну перевірку L2/L3 доступності dot1Q перед перевіркою стану BGP.'
        ]
      }
    },
    {
      title: 'Automatyzacja Border Hand-Off (L3 VRF-Lite/eBGP) vs ręczna konfiguracja Border',
      designBrief:
        'Zdecyduj świadomie, kiedy stosować zautomatyzowany Layer 3 Border Hand-Off w Catalyst Center (automatyczne przydzielanie VLAN, adresów tranzytowych `/30` lub `/31`, podinterfejsów VRF-Lite i peerów eBGP), a kiedy konfigurację ręczną dla niestandardowych route-map, strojenia BFD lub integracji ze starszym rdzeniem.',
      overview:
        '**Automatyzacja Layer 3 Border Hand-Off** w Catalyst Center drastycznie ogranicza ryzyko literówek: wskaż pulę tranzytową IP (np. `10.255.10.0/24`), podaj ASN routera Fusion (np. `65100`), zaznacz swoje VN, a Catalyst Center **automatycznie utworzy podinterfejsy dot1Q, łącza point-to-point `/30`, powiązania VRF, sąsiadów eBGP oraz redystrybucję LISP-to-BGP** na przełączniku Border. Jednak **automatyzacja kończy się na brzegu przełącznika Border** (chyba że peer jest zarządzany/wykryty) — a niestandardowe wymagania takie jak **wejściowe route-mapy, AS-prepend, BFD, stałe VLAN ID czy multi-hop eBGP** wymagają świadomego rozszerzania lub ręcznej konfiguracji!',
      keyConcepts: [
        {
          term: 'Co Catalyst Center automatyzuje na Border',
          detail: 'Dla każdego wybranego VN + interfejsu hand-off Catalyst Center rezerwuje unikalny **dot1Q VLAN ID** (począwszy od zadanego zakresu, np. `3000+`), wycina **podsieć `/30` IPv4** (oraz `/126`, gdy aktywne jest IPv6) z puli Border Hand-Off, tworzy `interface Vlan/Gig.X` w odpowiednim VRF, uruchamia eBGP do IP Fusion (`neighbor ... remote-as`) i redystrybuuje pule fabryki LISP.'
        },
        {
          term: 'Odpowiedzialność po stronie peera (Fusion Router / Firewall)',
          detail: 'W środowiskach brownfield/obcych Fusion (np. Palo Alto, Fortinet, NX-OS, niezarządzany Catalyst) **MUSISZ ręcznie odwzorować** dokładne VLAN ID, IP `/30`, VRF/virtual-routers oraz ASN eBGP po stronie Fusion — jeden błędny tag VLAN zatrzymuje BGP w stanie `Active/Idle`!'
        },
        {
          term: 'Zautomatyzowany Hand-Off vs nadpisania ręczne szablonami',
          detail: 'Nawet przy Automated Hand-Off **nie wolno** edytować bezpośrednio fragmentów CLI zarządzanych przez Catalyst Center (kolejny Deploy je nadpisze!). Stosuj **CLI Day-N Templates** (ostrożnie ograniczone) dla dodatkowych parametrów takich jak **BFD**, `maximum-paths` lub **route-mapy** — albo wybieraj **Manual Border Hand-Off** wyłącznie dla wysoce niestandardowych rdzeni brownfield nieakceptujących auto-przydzielonych VLAN/IP.'
        }
      ],
      architectureDetails: [
        'Matematyka wyczerpania puli IP: każdy VN na każdym łączu Border zużywa **1× `/30` (4 IP)** (część nowszych wersji obsługuje `/31`). Dla `2 Bordery × 2 uplinki × 8 VN = 32 podsieci × 4 = 128 IP`! Zawsze wymiaruj pulę Border Hand-Off jako **`/23` lub `/24`** (nigdy ciasne `/27`!).',
        'Ostrzeżenie o kolizji VLAN ID: Automated L3 Hand-Off dynamicznie przydziela VLAN ID od początku zakresu Catalyst Center; sprawdź istniejące trunki Fusion **przed** kliknięciem Deploy, aby uniknąć kolizji ze starszymi VLAN użytkowników lub zarządzania (np. VLAN `3000` używany już dla DMZ!).',
        'Warunek wstępny i ostrzeżenie o ryzyku: usunięcie i ponowne utworzenie Border Hand-Off w Catalyst Center zrywa jednocześnie **wszystkie sesje eBGP VRF-Lite** na tym interfejsie i może **przydzielić inne VLAN ID / adresy `/30`**, całkowicie psując stronę Fusion do czasu jej aktualizacji!',
        'Deterministyczne wycofanie: wyeksportuj dokładną macierz CSV Border-to-Fusion (`VN | VLAN ID | Border IP | Fusion IP | Local ASN | Remote ASN`) i kopię running-config **przed** edycją hand-offów, aby w razie potrzeby natychmiast przywrócić ręczne peery Fusion.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Przykładowa konfiguracja zautomatyzowanego L3 VRF-Lite Hand-Off (Simulated)',
        'Dopasowana konfiguracja po stronie Fusion (przykład ręcznego peera) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Zgodne VLAN `3001`, podsieć `10.255.10.0/30` oraz ASN (`65001 ↔ 65100`) podnoszą eBGP `CORP_VN` do stanu `Established`, ogłaszając zagregowaną pulę kampusową `10.20.22.0/24` na zewnątrz i ucząc się `0.0.0.0/0` do środka.',
      comparisonTable: {
        title: 'Zautomatyzowany L3 Border Hand-Off vs ręczna konfiguracja Border',
        headers: ['Kryterium', 'Zautomatyzowany Hand-Off Catalyst Center', 'Ręczna konfiguracja Border'],
        rows: [
          ['**Szybkość i odporność na literówki**', 'Szybka, powtarzalna dla dziesiątek VN', 'Wolna, podatna na błędy na dwóch Borderach'],
          ['**Przydział VLAN i `/30`**', 'Automatyczny z puli (zapisuj CSV!)', 'Dowolne stare VLAN / `/31`'],
          ['**Ryzyko dryfu / nadpisania**', 'Ręczne zmiany CLI nadpisywane przy Re-Deploy', 'Brak nadpisania przez automatyzację (własność ręczna)'],
          ['**Niestandardowe Route-Mapy / BFD / strojenie**', 'Wymaga dodatkowych szablonów Day-N', 'Pełna elastyczność bezpośredniego CLI'],
          ['**Zalecany wybór domyślny**', '**TAK** (standard greenfield/brownfield)', 'Tylko rzadkie wyjątki legacy/custom brownfield']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zautomatyzowany Border Hand-Off wdrożył się bez błędów w Catalyst Center, lecz eBGP na Fusion utknął w stanie `Active`',
          causes: [
            'Niezgodny dot1Q VLAN ID lub adres `/30` między auto-przydziałem Catalyst Center a ręczną konfiguracją peera Fusion.',
            'Błędny zdalny ASN po jednej ze stron (np. `65001` vs `65000`).'
          ],
          resolution: [
            'Zweryfikuj dokładne VLAN/IP/ASN przypisane w tabeli Catalyst Center **Host Onboarding > Hand-Off**.',
            'Uruchom `ping vrf CORP_VN 10.255.10.2` z Bordera; jeśli ping nie przechodzi, najpierw sprawdź L1/enkapsulację dot1Q zanim dotkniesz BGP.'
          ]
        },
        {
          symptom: 'Niestandardowa wejściowa `route-map` lub komenda `bfd` zniknęły z Bordera po rutynowym dodaniu nowego VN',
          causes: [
            'Inżynier wpisał ręczne komendy CLI wewnątrz podinterfejsu/sekcji BGP zarządzanych przez Catalyst Center zamiast użyć dodatkowego szablonu Day-N.'
          ],
          resolution: [
            'Przenieś dodatkowe opcje (BFD, timery, route-mapy) do **Catalyst Center Configuration Templates** przypiętych do profilu urządzenia Border, aby przyszłe wdrożenia je zachowywały.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dokładnie obiekty Catalyst Center tworzy automatycznie podczas Automated L3 Border Hand-Off?',
          a: 'B1-B2: Tworzy podinterfejsy dot1Q (lub SVI) per VN, adresy point-to-point `/30`, powiązania VRF, sesje sąsiadów eBGP oraz eksport tras fabryki na przełączniku Border. Szczegół Senior: Wycina VLAN ID i podsieci `/30` z dedykowanej puli hand-off, wiąże każdy VN z pasującym VRF i konfiguruje import-eksport BGP/LISP. Kluczowe: jeśli router/zapora Fusion nie jest automatyzowany przez Catalyst Center, inżynierowie muszą ręcznie odwzorować te dokładne VLAN, IP i ASN na peerze.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego NIGDY nie wolno ręcznie edytować poleceń BGP bezpośrednio na CLI zautomatyzowanego przełącznika Border?',
          a: 'B1-B2: Kolejne uruchomienie provision/deploy w Catalyst Center może nadpisać ręczne zmiany lub wejść z nimi w konflikt. Szczegół Senior: Catalyst Center jest właścicielem intencji zautomatyzowanych sekcji hand-off. Modyfikacje jak BFD, route-mapy czy AS-override należy wdrażać poprzez wersjonowane szablony Catalyst Center Day-N (lub ostrożnie poza automatycznymi blokami).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak należy zwymiarować pulę IP Border Hand-Off przed wdrożeniem kampusu z wieloma VN?',
          a: 'B1-B2: Przynajmniej `/24` (lub `/23` dla dużych kampusów), aby pokryć każdy VN na dwóch Borderach i wielu uplinkach. Szczegół Senior: Każdy VN na każdym łączu Border zajmuje `/30` (4 IP): 2 Bordery × 2 łącza Fusion × 10 VN = 40 `/30` = już 160 IP! Wyczerpanie puli w środku projektu wymusza bolesną rozbudowę.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ponowne tworzenie Automated Border Hand-Off w Catalyst Center jest niebezpieczne w godzinach pracy?',
          a: 'B1-B2: Zrywa wszystkie sesje BGP dla VN jednocześnie i może przydzielić nowe VLAN ID lub adresy `/30`. Szczegół Senior: Usunięcie i ponowne dodanie hand-offu unieważnia statyczne mapowania VLAN/IP na peerze Fusion (jeśli nie zostały wcześniej przygotowane), wywołując pełną awarię wyjścia kampusu aż obie strony znów będą zgodne.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zaplanuj i zweryfikuj mapowanie Automated L3 Hand-Off dla 6 VN i dwóch Borderów',
        objectives: [
          'Prawidłowo zwymiarować pulę IPv4 hand-off',
          'Przygotować wolną od literówek macierz peerowania Border↔Fusion'
        ],
        steps: [
          'Rozdziel podsieci `/30` z `10.255.10.0/24` oraz VLAN `3001–3012` dla 6 VN przez Border-1 i Border-2 łączących się z parą Fusion Firewall.',
          'Dodaj BFD (`250ms × 3`) po stronie Fusion i zweryfikuj, dlaczego rozmiar `/30` zostawia miejsce na 52 przyszłe łącza VN.',
          'Napisz 3-poleceniową kontrolę przedstartową potwierdzającą osiągalność L2/L3 dot1Q przed sprawdzeniem stanu BGP.'
        ]
      }
    }
  );

  // 13. sda5c4-border-fusion-router-vs-firewall
  regTopic(
    'cisco',
    'sda5c4-border-fusion-router-vs-firewall',
    {
      title: 'Архітектура Fusion Router проти Fusion Firewall: симетрична маршрутизація, stateful-стан і HA',
      designBrief:
        'Оберіть між stateless Fusion Router (високопродуктивне ядро VRF-Lite/MPLS на лінійній швидкості) та stateful Fusion Firewall (NGFW, що інспектує між-VN трафік і безпеку спільних сервісів), спроєктувавши HA Active/Standby проти Active/Active із гарантованою симетрією потоків.',
      overview:
        'Кожен пакет, який виходить із Virtual Network SD-Access, потрапляє на **рівень Fusion** — зовнішній шар маршрутизації/безпеки, що зʼєднує VN між собою, зі спільними сервісами (`DNS/DHCP/AD/ISE`), із Data Center та Інтернетом. Тут постає фундаментальний архітектурний вибір: **Fusion Router** (stateless Catalyst 9500/ASR, що забезпечує BGP VRF-Lite і route leaking на лінійній швидкості — швидко, дешево, толерантно до асиметрії ECMP) проти **Fusion Firewall** (stateful Firepower/PAN-OS/FortiGate NGFW, що інспектує кожен між-VN потік і спільний сервіс — високий рівень безпеки, але жорстка вимога **симетрії потоків**!).',
      keyConcepts: [
        {
          term: 'Fusion Router (швидкість stateless і простота)',
          detail: 'Зазвичай це пара комутаторів **Catalyst 9500 / ASR**, що термінують VRF-Lite eBGP від Border. Виконує між-VRF leaking на лінійній швидкості (через імпорт/експорт BGP RT) для спільних сервісів і передає трафік до ядра/DC/фаєрволів. **Стійкий до асиметричних відкидань ECMP** — оптимально для високошвидкісних (`100G–400G`) ядер кампусів, де між-VN трафік усе одно спрямовується далі на виділений фаєрвол.'
        },
        {
          term: 'Fusion Firewall (stateful між-VN інспекція)',
          detail: 'Термінує **кожен VN у власній зоні безпеки / VRF фаєрвола** напряму від Border. Кожен між-VN пакет (`CORP → OT`, `GUEST → Shared_Services`) проходить L7 App-ID, IPS та перевірку таблиці сесій. Вимагає **гарантованої симетрії прямого та зворотного потоків** (пара Active/Passive HA або жорсткі пріоритети BGP/хешування ECMP).'
        },
        {
          term: 'Active/Passive HA проти двох незалежних Active фаєрволів',
          detail: '**Active/Passive (рекомендовано за замовчуванням)** підтримує одну єдину синхронізовану таблицю станів у реальному часі — тож і Border-1, і Border-2 маршрутизують до Active VIP/вузла без розщеплення стану! Два незалежні активні фаєрволи без синхронізації сесій/кластеризації страждають від **катастрофічних скидань TCP RST**, щойно зворотний трафік потрапляє на інший фаєрвол.'
        }
      ],
      architectureDetails: [
        'Перевірка вузького місця пропускної здатності: розміщення Fusion Firewall на 20 Gbps безпосередньо під двома Border на 100G із важким трафіком бекапів campus-to-DC миттєво перетворює фаєрвол на пляшкове горлечко! Відокремте швидкі **east-west DC потоки** через Fusion Router або підбирайте шасі NGFW за пропускною здатністю *з увімкненими Threat/IPS/TLS* (ніколи не за «сирою» цифрою datasheet!).',
        'Компроміс hairpin для спільних сервісів: при Fusion Firewall **кожен** кампусний DNS-запит, квиток AD Kerberos, DHCP relay і RADIUS-пакет ISE проходить через stateful-сесії фаєрвола — щедро розраховуйте **connections-per-second (CPS)** та одночасні сесії або обережно виключайте довірені інфраструктурні потоки.',
        'Передумова та попередження про ризик: підключення двох SD-Access Border до **двох незалежних (некластеризованих) Fusion Firewall** з однаковими BGP MED/AS-Path миттєво спричиняє асиметричні зворотні відкидання для stateful TCP-сесій!',
        'Детермінований відкат: при міграції з Fusion Router на Fusion Firewall зберігайте паралельні лінки BGP із гіршими `local-pref` / `AS-path prepend` на новому шляху фаєрвола; переведіть спочатку один низькоризиковий VN (`GUEST_VN` або `OT_VN`) і переконайтеся у відсутності скидань TCP перед перенесенням `CORP_VN`.'
      ],
      cliTitles: [
        'Fabric Border — Детермінований основний/резервний шлях до Active/Passive Fusion Firewall (Simulated)',
        'Fusion Router (C9500) — Stateless VRF-Lite зʼєднання до нижчого NGFW (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. У режимі Active/Passive HA обидва Border пересилають трафік до єдиного власника стану HA (`10.255.10.2`), гарантуючи симетричну зворотну інспекцію. У гібридному режимі Fusion Router кожен VRF чисто передається на 100G у виділені зони безпеки NGFW.',
      comparisonTable: {
        title: 'Порівняння архітектур Fusion Router, Fusion Firewall та Hybrid',
        headers: ['Критерій', 'Fusion Router (C9500/ASR)', 'Fusion Firewall (Active/Passive NGFW)', 'Hybrid (Router + NGFW)'],
        rows: [
          ['**Пропускна здатність**', 'Лінійна швидкість (`100G–400G+`)', 'Нижча (IPS/TLS обмежують Gbps і CPS)', 'Висока всередині зони; інспекція між VN'],
          ['**Безпека між VN**', 'Stateless ACL / лише VRF', '**Повний stateful L7 / App-ID / IPS**', 'Повний L7 там, де маршрут іде через NGFW'],
          ['**Толерантність до асиметрії ECMP**', '**Висока (stateless)**', 'Низька (обриває TCP посеред потоку!)', 'Залежить від дизайну пірингу NGFW'],
          ['**Hairpin спільних сервісів**', 'Швидкий BGP RT leaking', 'Навантаження на таблицю сесій (розмір CPS)', 'Швидкий / вибірково на сервіс'],
          ['**Найкращий сценарій**', 'Великі кампуси з окремим DC FW', 'Малі/середні кампуси, суворий комплаєнс', 'Великі 10k+ Zero-Trust кампуси']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Між-VN TCP-зʼєднання (`CORP → OT`) зависають одразу після SYN-ACK під час проходження через пару Fusion Firewall',
          causes: [
            'Некластеризовані Active/Active фаєрволи без синхронізованої таблиці станів; прямий SYN потрапив на FW-1, а зворотний SYN-ACK прийшов через FW-2 (`no matching session -> drop`).'
          ],
          resolution: [
            'Перейдіть на **Active/Passive HA** (або підтримувану вендором активну кластеризацію з синхронізацією стану) АБО детерміновано спрямовуйте всі префікси через BGP `local-pref` / `MED`, щоб прямий і зворотний трафік ішли через один вузол фаєрвола.'
          ]
        },
        {
          symptom: 'Затримка DNS/AD у кампусі періодично підскакує під час ранкового піку входів о 8:30 за Fusion Firewall',
          causes: [
            'Вичерпано ліміт **connections-per-second (CPS)** або буфер логування фаєрвола через десятки тисяч одночасних сесій DHCP/DNS/Kerberos/ISE.'
          ],
          resolution: [
            'Перевірте швидкість створення сесій і CPU фаєрвола (`show session info` / `show asp drop`).',
            'Зменште зайвий DPI/TLS-аудит на довіреному внутрішньому трафіку DNS/NTP або масштабуйте пропускну здатність/пару HA фаєрвола.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка найбільша операційна перевага Fusion Router над Fusion Firewall?',
          a: 'B1-B2: Пропускна здатність на лінійній швидкості та стійкість до асиметричного ECMP без розриву TCP-сесій. Детальніше рівня Senior: Stateless маршрутизатори Catalyst 9500/ASR пересилають 100G–400G через VRF-Lite без вузьких місць таблиці сесій чи вичерпання CPS. Однак вони не виконують stateful L7 App-ID або IPS між VN — тому регульовані зони все одно потребують фаєрвола.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому архітектори зазвичай обирають Active/Passive HA замість двох незалежних Active Fusion Firewall за двома SD-Access Border?',
          a: 'B1-B2: Active/Passive HA ділить одну активну таблицю станів, усуваючи асиметричні скидання TCP при розподілі трафіку між двома Border. Детальніше рівня Senior: Два незалежні активні фаєрволи не синхронізують власника сесії в реальному часі; BGP ECMP легко відправить вихідний SYN на FW-1, а зворотний SYN-ACK на FW-2, спричиняючи миттєві відкидання таблиці станів без складної кластеризації чи примусового керування трафіком.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому під час підбору Fusion Firewall для SD-Access показник "Firewall Throughput" із datasheet небезпечно оманливий?',
          a: 'B1-B2: Заголовні цифри datasheet вимірюють stateless/великопакетний трафік без IPS, App-ID, логування чи TLS-інспекції. Детальніше рівня Senior: Трафік campus-to-Shared-Services складається переважно з дрібних пакетів DNS, Kerberos, RADIUS і HTTPS — тобто **connections-per-second (CPS)** і **пропускна здатність Threat Prevention** визначають реальну ємність (часто у 3×–5× нижчу за заголовну цифру).',
          difficulty: 'Principal'
        },
        {
          q: 'Як великий кампус може отримати одночасно і 100G лінійну маршрутизацію, і stateful між-VN захист фаєрволом?',
          a: 'B1-B2: Застосуйте гібридний дизайн: Catalyst 9500 Fusion Routers термінують Border VRF-Lite та направляють між-VN/зовнішній трафік у пару HA Fusion NGFW. Детальніше рівня Senior: Це знімає високошвидкісний піринг BGP, BFD і термінацію SGT/CMD із фаєрвола, гарантуючи, що кожна межа між VN (`CORP ↔ PCI ↔ OT ↔ GUEST`) проходить єдину stateful L7-інспекцію.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оберіть і розрахуйте рівень Fusion для кампусу на 12 000 користувачів',
        objectives: [
          'Оцінити Fusion Router проти Firewall проти Hybrid за пропускною здатністю, CPS і комплаєнсом',
          'Запобігти асиметрії Active/Active'
        ],
        steps: [
          'Дано: 12 000 користувачів, 5 VN (зокрема PCI та OT), 40 Gbps пікових DC-бекапів та обовʼязкова L7-інспекція між VN. Оберіть Router, Firewall або Hybrid і обґрунтуйте вибір.',
          'Намалюйте діаграму HA BGP-пірингу, що запобігає асиметричним зворотним відкиданням через Border-1, Border-2 і пару NGFW.',
          'Перелічіть 3 метрики для перевірки на фаєрволі під час ранкового шторму входів (`8:00–9:00 AM`).'
        ]
      }
    },
    {
      title: 'Architektura Fusion Router vs Fusion Firewall: routing symetryczny, stanowość i HA',
      designBrief:
        'Wybierz między bezstanowym Fusion Routerem (wysoka przepustowość VRF-Lite/MPLS z prędkością łącza) a stanowym Fusion Firewallem (NGFW wymuszającym inspekcję między-VN i ochronę usług wspólnych), projektując HA Active/Standby vs Active/Active z gwarancją symetrii przepływów.',
      overview:
        'Każdy pakiet opuszczający Virtual Network w SD-Access trafia do **warstwy Fusion** — zewnętrznego poziomu routingu/bezpieczeństwa łączącego VN między sobą, z usługami wspólnymi (`DNS/DHCP/AD/ISE`), centrum danych i Internetem. Stoisz przed fundamentalnym wyborem architektonicznym: **Fusion Router** (bezstanowy Catalyst 9500/ASR oferujący BGP VRF-Lite i route leaking z prędkością łącza — szybki, tani, odporny na asymetrię ECMP) kontra **Fusion Firewall** (stanowy NGFW Firepower/PAN-OS/FortiGate badający każdy przepływ między-VN i do usług wspólnych — silne bezpieczeństwo, lecz rygorystyczne wymaganie **symetrii przepływów**!).',
      keyConcepts: [
        {
          term: 'Fusion Router (prędkość bezstanowa i prostota)',
          detail: 'Zwykle para przełączników **Catalyst 9500 / ASR** kończących sesje VRF-Lite eBGP z Borderów. Wykonuje wyciekanie między-VRF z prędkością łącza (import/eksport BGP RT) dla usług wspólnych i przekazuje ruch dalej do rdzenia/DC/zapór. **Odporny na asymetryczne odrzucenia ECMP** — idealny dla rdzeni kampusowych `100G–400G`, gdzie ruch między-VN i tak trafia do dedykowanej zapory.'
        },
        {
          term: 'Fusion Firewall (stanowa inspekcja między-VN)',
          detail: 'Kończy **każdy VN w oddzielnej strefie bezpieczeństwa / VRF zapory** bezpośrednio z Borderów. Każdy pakiet między-VN (`CORP → OT`, `GUEST → Shared_Services`) podlega L7 App-ID, IPS oraz kontroli tabeli sesji. Wymaga **gwarantowanej symetrii ruchu wychodzącego i powrotnego** (para Active/Passive HA lub ścisłe sterowanie BGP/hashowanie ECMP).'
        },
        {
          term: 'Active/Passive HA vs dwie niezależne zapory Active',
          detail: '**Active/Passive (zalecany domyślnie)** utrzymuje jedną wspólną tabelę stanów replikowaną w czasie rzeczywistym — więc zarówno Border-1, jak i Border-2 routują do Active VIP/węzła bez rozbicia stanu! Dwie niezależne aktywne zapory bez synchronizacji sesji/klastrowania cierpią na **katastrofalne odrzucenia TCP RST**, gdy ruch powrotny trafi na drugą zaporę.'
        }
      ],
      architectureDetails: [
        'Test wąskiego gardła przepustowości: postawienie zapory Fusion Firewall 20 Gbps bezpośrednio pod dwoma Borderami 100G obsługującymi ciężkie backupy campus-to-DC natychmiast zamienia zaporę w wąskie gardło! Oddziel szybkie **przepływy east-west DC** przez Fusion Router albo wymiaruj obudowę NGFW według przepustowości *z włączonym Threat/IPS/TLS* (nigdy na podstawie surowej liczby z karty katalogowej!).',
        'Kompromis hairpinu dla usług wspólnych: z zaporą Fusion Firewall **każde** zapytanie DNS kampusu, bilet AD Kerberos, przekaźnik DHCP i pakiet RADIUS ISE przechodzi przez stanowe sesje zapory — szczodrze wymiaruj **connections-per-second (CPS)** i liczbę jednoczesnych sesji albo ostrożnie wykluczaj zaufany ruch infrastrukturalny.',
        'Warunek wstępny i ostrzeżenie o ryzyku: podłączenie dwóch Borderów SD-Access do **dwóch niezależnych (niezklastrowanych) zapór Fusion Firewall** z równymi metrykami BGP MED/AS-Path natychmiast powoduje asymetryczne odrzucenia ruchu powrotnego dla stanowych sesji TCP!',
        'Deterministyczne wycofanie: podczas migracji z Fusion Routera na Fusion Firewall utrzymuj równoległe łącza BGP z gorszym `local-pref` / `AS-path prepend` na nowej ścieżce zapory; przełącz najpierw VN niskiego ryzyka (`GUEST_VN` lub `OT_VN`) i zweryfikuj brak odrzuceń TCP przed przeniesieniem `CORP_VN`.'
      ],
      cliTitles: [
        'Fabric Border — Deterministyczna ścieżka główna/zapasowa do Active/Passive Fusion Firewall (Simulated)',
        'Fusion Router (C9500) — Bezstanowe połączenie VRF-Lite do zapory NGFW poniżej (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. W trybie Active/Passive HA oba Bordery kierują ruch do jednego właściciela stanu HA (`10.255.10.2`), gwarantując symetryczną inspekcję powrotną. W hybrydowym trybie Fusion Router każdy VRF przekazuje ruch z prędkością 100G do dedykowanych stref bezpieczeństwa NGFW.',
      comparisonTable: {
        title: 'Porównanie architektur Fusion Router vs Fusion Firewall vs Hybrid',
        headers: ['Kryterium', 'Fusion Router (C9500/ASR)', 'Fusion Firewall (Active/Passive NGFW)', 'Hybrid (Router + NGFW)'],
        rows: [
          ['**Przepustowość**', 'Prędkość łącza (`100G–400G+`)', 'Niższa (IPS/TLS limituje Gbps i CPS)', 'Wysoka w obrębie strefy; inspekcja między VN'],
          ['**Bezpieczeństwo między-VN**', 'Bezstanowe ACL / tylko VRF', '**Pełne stanowe L7 / App-ID / IPS**', 'Pełne L7 tam, gdzie ruch przechodzi przez NGFW'],
          ['**Tolerancja asymetrii ECMP**', '**Wysoka (bezstanowa)**', 'Niska (zrywa TCP w trakcie sesji!)', 'Zależy od projektu peerowania NGFW'],
          ['**Hairpin usług wspólnych**', 'Szybki BGP RT leaking', 'Presja na tabelę sesji (wymiaruj CPS)', 'Szybki / selektywnie per usługa'],
          ['**Najlepsze dopasowanie**', 'Ogromne kampusy z osobnym DC FW', 'Małe/średnie kampusy, ścisły compliance', 'Duże kampusy Zero Trust 10k+ użytkowników']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połączenia TCP między VN (`CORP → OT`) zawieszają się zaraz po SYN-ACK przy przejściu przez podwójny Fusion Firewall',
          causes: [
            'Niezklastrowane zapory Active/Active bez synchronizacji tabeli stanów; wychodzący SYN trafił na FW-1, a powrotny SYN-ACK wrócił przez FW-2 (`no matching session -> drop`).'
          ],
          resolution: [
            'Przejdź na **Active/Passive HA** (lub wspierane przez dostawcę klastrowanie aktywne z synchronizacją stanu) ALBO steruj wszystkimi prefiksami deterministycznie przez BGP `local-pref` / `MED`, aby oba kierunki korzystały z tej samej zapory.'
          ]
        },
        {
          symptom: 'Opóźnienia DNS/AD w kampusie rosną okresowo podczas porannego szczytu logowań o 8:30 za zaporą Fusion Firewall',
          causes: [
            'Wyczerpanie limitu **connections-per-second (CPS)** lub bufora logowania zapory przez dziesiątki tysięcy jednoczesnych sesji DHCP/DNS/Kerberos/ISE.'
          ],
          resolution: [
            'Sprawdź tempo nawiązywania sesji oraz obciążenie CPU zapory (`show session info` / `show asp drop`).',
            'Ogranicz zbędne logowanie DPI/TLS dla zaufanego wewnętrznego DNS/NTP albo zwiększ wydajność/parę HA zapory.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest największa zaleta operacyjna Fusion Routera nad Fusion Firewallem?',
          a: 'B1-B2: Przepustowość z prędkością łącza i tolerancja na asymetryczny routing ECMP bez zrywania sesji TCP. Szczegół Senior: Bezstanowe routery Catalyst 9500/ASR przekazują 100G–400G przez VRF-Lite bez wąskich gardeł tabeli sesji czy wyczerpania CPS. Nie zapewniają jednak stanowego L7 App-ID ani IPS między VN — dlatego strefy regulowane nadal wymagają zapory.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekci zazwyczaj wolą Active/Passive HA zamiast dwóch niezależnych zapór Active Fusion Firewall za podwójnym Borderem SD-Access?',
          a: 'B1-B2: Active/Passive HA współdzieli jedną aktywną tabelę stanów, eliminując asymetryczne odrzucenia TCP przy rozkładzie ruchu przez dwa Bordery. Szczegół Senior: Dwie niezależne aktywne zapory nie synchronizują właściciela sesji w czasie rzeczywistym; BGP ECMP łatwo wysyła wychodzący SYN do FW-1 i powrotny SYN-ACK do FW-2, powodując natychmiastowe odrzucenia bez złożonego klastrowania lub wymuszania ścieżki.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wartość „Firewall Throughput” z karty katalogowej jest niebezpiecznie myląca przy wymiarowaniu Fusion Firewall dla SD-Access?',
          a: 'B1-B2: Nagłówkowe wyniki z kart katalogowych mierzą ruch bezstanowy/duże pakiety bez IPS, App-ID, logowania ani inspekcji TLS. Szczegół Senior: Ruch campus-to-Shared-Services składa się w dużej mierze z małych pakietów DNS, Kerberos, RADIUS i HTTPS — dlatego to **connections-per-second (CPS)** oraz **przepustowość Threat Prevention** decydują o realnej wydajności (często 3×–5× niższej niż wartość nagłówkowa).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak duży kampus może uzyskać jednocześnie routing 100G z prędkością łącza oraz stanową ochronę zapory między VN?',
          a: 'B1-B2: Wdróż projekt hybrydowy: routery Catalyst 9500 Fusion kończą Border VRF-Lite i kierują ruch między-VN/zewnętrzny do pary HA Fusion NGFW. Szczegół Senior: Odciąża to zaporę od szybkiego peerowania BGP, BFD i terminacji SGT/CMD, zapewniając jednocześnie jednolitą stanową inspekcję L7 na każdej granicy VN (`CORP ↔ PCI ↔ OT ↔ GUEST`).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobierz i zwymiaruj warstwę Fusion dla kampusu na 12 000 użytkowników',
        objectives: [
          'Ocenić Fusion Router vs Firewall vs Hybrid pod kątem przepustowości, CPS i zgodności',
          'Zapobiec asymetrii Active/Active'
        ],
        steps: [
          'Dane: 12 000 użytkowników, 5 VN (w tym PCI i OT), 40 Gbps szczytowych backupów DC i obowiązkowa inspekcja L7 między VN. Wybierz Router, Firewall lub Hybrid i obroń decyzję.',
          'Narysuj schemat peerowania HA BGP eliminujący asymetryczne odrzucenia powrotne przez Border-1, Border-2 i parę NGFW.',
          'Wymień 3 metryki do sprawdzenia na zaporze podczas porannej fali logowań (`8:00–9:00 AM`).'
        ]
      }
    }
  );

  // 14. sda5c4-border-shared-services-vrf-leaking
  regTopic(
    'cisco',
    'sda5c4-border-shared-services-vrf-leaking',
    {
      title: 'Підключення спільних сервісів до VRF і пастки route leaking (DNS, DHCP, AD, ISE, NTP)',
      designBrief:
        'Підключіть кожну Virtual Network SD-Access до централізованих спільних сервісів (`DNS`, `DHCP`, `Active Directory`, `ISE`, `NTP`, `SCCM`, `WLC`) без небажаного просочування користувацьких маршрутів між VN і без збоїв асиметрії/DHCP relay.',
      overview:
        'Навіть найбільш ізольована Virtual Network (`GUEST_VN`, `OT_BMS_VN`, `CORP_VN`) потребує **базових спільних сервісів** — DHCP, DNS, NTP, Active Directory, Cisco ISE та моніторингу! У SD-Access **спільні сервіси розміщуються ПОЗА фабричними VN** (зазвичай у виділеному VRF `SHARED_SERVICES` або Global Routing Table за Fusion Router/Firewall). **Фатальна пастка** MP-BGP route-target leaking (`import`/`export`) — це витік `0.0.0.0/0` або занадто широких супермереж `/16` між користувацькими VN, що випадково **знищує макросегментацію** і дозволяє `GUEST_VN` напряму пінгувати `PCI_VN`!',
      keyConcepts: [
        {
          term: 'Правило точного leaking префіксів `/32` або вузьких підмереж',
          detail: 'При використанні імпорту/експорту BGP Route-Target (RT) на **Fusion Router** просочуйте **ЛИШЕ конкретні підмережі/хости спільних сервісів** (наприклад, `10.10.50.10/32` DNS, `10.10.50.11/32` DHCP, `10.10.50.20/32` ISE) — **НІКОЛИ** широкі користувацькі сумаризації або `0.0.0.0/0`! Суворо обмежуйте `import map` / `export map` через prefix-list.'
        },
        {
          term: 'Вимога зворотного маршруту (двосторонній leak!)',
          detail: 'Спільні сервіси (`10.10.50.0/24`) потребують **зворотних маршрутів до УСІХ кампусних IP-пулів** усередині кожного VN (`CORP`, `GUEST`, `OT`)! Якщо забути зворотний leak, пакети досягнуть DNS/DHCP, але відповіді тихо загинуть усередині VRF `SHARED_SERVICES`.'
        },
        {
          term: 'DHCP Relay (`Option 82` + `giaddr`) через межі VRF',
          detail: 'SD-Access Anycast Gateway діє як **VRF-aware DHCP Relay**, пересилаючи запити з `giaddr`, рівним шлюзу кампусної підмережі (`10.20.22.1`), плюс Option 82 circuit-id/VRF до центрального DHCP-сервера. DHCP-сервер МУСИТЬ мати дійсний зворотний маршрут до `10.20.22.1` і відповідний scope — інакше клієнти застрягають на APIPA `169.254.x.x`!'
        }
      ],
      architectureDetails: [
        'Гарантія ізоляції безпеки: якщо і `CORP_VN`, і `GUEST_VN` мають leak до `SHARED_SERVICES`, переконайтеся, що **транзит через `SHARED_SERVICES` або Fusion Router НЕМОЖЛИВИЙ** (`CORP → SHARED → GUEST`). При BGP VRF leaking експортуйте лише префікс самого спільного сервісу — ніколи не переекспортуйте імпортовані маршрути з одного користувацького VN в інший!',
        'Виняток для гостьової мережі: для `GUEST_VN` віддавайте перевагу **локальному/DMZ DHCP + публічному DNS** (або жорстко фільтрованому внутрішньому DNS-форвардеру) замість відкриття `GUEST_VN` напряму до корпоративної підмережі Active Directory/ISE!',
        'Передумова та попередження про ризик: зміна `route-target import` або `export map` BGP на живому Fusion Router миттєво перераховує VPNv4 RIB у всіх VN; незахищений `permit any` у export map обʼєднує VRF миттєво!',
        'Детермінований відкат: збережіть знімки `show run vrf` і `show ip bgp vpnv4 all` до зміни карт import/export; негайно видаліть помилкові команди `route-target import` і підтвердіть, що `show ip route vrf GUEST_VN` містить **нуль** префіксів `CORP_VN` або `PCI_VN`.'
      ],
      cliTitles: [
        'Fusion Router (IOS XE 17.12) — Сувора політика `/32` VRF Leak для спільних сервісів (Simulated)',
        'Перевірка нульового між-VN витоку та чистого зворотного шляху DHCP Relay (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show ip route vrf CORP_VN` вивчає ЛИШЕ три хости спільних сервісів `/32` (`10.10.50.10/11/123`), `show ip route vrf SHARED_SVC` містить дійсні зворотні маршрути до кампусних пулів (`10.20.22.0/24`), а `GUEST_VN` містить **нуль** між-VN користувацьких чи DC-префіксів.',
      comparisonTable: {
        title: 'Матриця розміщення та контролю доступу спільних сервісів',
        headers: ['Сервіс', 'Потрібен для VN', 'Рекомендоване розміщення', 'Типова пастка SD-Access'],
        rows: [
          ['**DHCP** (`UDP 67/68`)', 'Усі користувацькі VN (`CORP`, `OT`, `GUEST`)', 'Центральний Infoblox/MS у `SHARED_SVC` (DMZ для Guest)', 'Відсутній зворотний маршрут до `giaddr` (`10.20.22.1`)'],
          ['**DNS** (`UDP/TCP 53`)', 'Усі користувацькі VN', 'Розділено: внутрішній AD DNS для Corp; DMZ/Public для Guest', 'Випадковий витік зони AD у `GUEST_VN`'],
          ['**Active Directory**', '`CORP_VN` (рідко OT)', '`SHARED_SVC` за Firewall/SGACL', 'Надто широкий leak `/16`, що відкриває DC для Guest'],
          ['**Cisco ISE (PSN)**', 'Infra фабрики (`GRT`) + Guest CWA', '`GRT` / Mgmt VRF + лише порт редіректу Guest `8443`', 'Забуте розділення `UDP 1812/1700` проти `TCP 8443`'],
          ['**NTP** (`UDP 123`)', 'Infra + усі кінцеві точки', 'Внутрішні stratum-сервери (`10.10.50.123`)', 'Дрейф годинника ламає Kerberos, сертифікати 802.1X і pxGrid']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти в щойно підключеному `OT_BMS_VN` отримують `169.254.x.x` (APIPA), тоді як DHCP у `CORP_VN` працює справно',
          causes: [
            'Відсутній зворотний маршрут усередині `SHARED_SVC` VRF до нового IP-пулу `OT_BMS_VN` (`giaddr`) АБО відсутній `ip helper-address` на Anycast SVI вузла Edge.',
            'DHCP-сервер не має scope або фаєрвол блокує `UDP 67/68` із нової зони `OT_BMS_VN`.'
          ],
          resolution: [
            'Перевірте наявність `show ip route vrf SHARED_SVC <OT_POOL>` на Fusion Router.',
            'Підтвердіть `ip helper-address` у `show run interface VlanX` на Edge і переконайтеся, що DHCP Offer доходить до Anycast Gateway.'
          ]
        },
        {
          symptom: 'Аудит безпеки виявляє, що `GUEST_VN` має доступ до внутрішніх робочих станцій `CORP_VN` після редагування VRF leak',
          causes: [
            'Відсутнє обмеження prefix-list в `export map` / `import map` спричинило витік широких префіксів `10.0.0.0/8` між route-target `SHARED_SVC`/`CORP_VN` та `GUEST_VN`.'
          ],
          resolution: [
            'Негайно перевірте `show ip route vrf GUEST_VN`, приберіть надмірно широкі команди RT import та обмежте експорт виключно точними `/32` інфраструктурними хостами з завершальним `deny 0.0.0.0/0 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому незахищений `route-target export/import` між `CORP_VN`, `GUEST_VN` і `SHARED_SVC` небезпечний?',
          a: 'B1-B2: Без суворої фільтрації префіксів `export map`/`import map` небажані користувацькі або DC-маршрути напряму просочуються між ізольованими VN. Детальніше рівня Senior: BGP RT leaking копіює *кожен* маршрут із відповідним тегом RT. Інженер, що намагається відкрити DNS (`10.10.50.10/32`) без жорсткого prefix-list, може випадково просочити всю таблицю `10.0.0.0/8` у `GUEST_VN`, тихо знищивши макросегментацію.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому витік `10.10.50.10/32` у `CORP_VN` усе одно не працює, якщо забути зворотну конфігурацію?',
          a: 'B1-B2: Маршрутизація двонаправлена — DNS-серверу потрібен маршрут назад до кампусної клієнтської підмережі в `CORP_VN`. Детальніше рівня Senior: Без імпорту сумаризованого кампусного IP-пулу `CORP_VN` у `SHARED_SVC` (або маршруту за замовчуванням/сумаризації назад через Fusion Firewall) запити досягають DNS, але відповіді відкидаються через відсутність маршруту.',
          difficulty: 'Senior'
        },
        {
          q: 'Як Anycast Gateway на SD-Access Edge підтримує централізований DHCP через VRF?',
          a: 'B1-B2: Він працює як VRF-aware DHCP relay, надсилаючи IP шлюзу клієнта (`giaddr`) і метадані Option 82 до центрального сервера. Детальніше рівня Senior: Оскільки кожен Edge має однакову адресу Anycast (`10.20.22.1`), Cisco SD-Access додає підопції Option 82 **Link Selection / Server ID / VRF name**, щоб центральний DHCP-сервер надійно відповідав саме на `Loopback0`/RLOC того Fabric Edge, який ініціював Discover.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи повинен `GUEST_VN` звертатися напряму до корпоративних серверів Active Directory DNS через VRF leaking?',
          a: 'B1-B2: Ні — завжди ізолюйте гостьовий DNS до публічних резолверів або захищеного DNS-форвардера в DMZ. Детальніше рівня Senior: Прямий доступ до AD DNS дає недовіреним гостям досяжність ядра ідентичності та дозволяє розвідку внутрішньої зони DNS. Тримайте гостьовий DHCP/DNS окремо від корпоративного `SHARED_SVC`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудуйте політику Route-Target для спільних сервісів із нульовим витоком',
        objectives: [
          'Обмежити просочені маршрути строго хостами `/32` DNS/DHCP/NTP',
          'Перевірити двосторонні зворотні маршрути без між-VN транзиту'
        ],
        steps: [
          'Напишіть точні станзи IOS XE `ip prefix-list`, `route-map` і `vrf definition` для спільного використання `10.10.50.10/32` і `10.10.50.11/32` із `CORP_VN` та `OT_BMS_VN`, зберігаючи повну ізоляцію `CORP_VN ↔ OT_BMS_VN`.',
          'Математично доведіть, чому `GUEST_VN` не досягне `10.20.22.45`, навіть якщо хтось пропише статичний маршрут на хості.',
          'Перевірте вимоги до зворотного шляху DHCP Option 82 від центрального сервера (`10.10.50.11`) назад до конкретного комутатора Fabric Edge.'
        ]
      }
    },
    {
      title: 'Łączność VRF usług wspólnych i pułapki wyciekania tras (DNS, DHCP, AD, ISE, NTP)',
      designBrief:
        'Podłącz każdą Virtual Network w SD-Access do scentralizowanych usług wspólnych (`DNS`, `DHCP`, `Active Directory`, `ISE`, `NTP`, `SCCM`, `WLC`) bez niezamierzonego wyciekania tras użytkowników między VN oraz bez awarii asymetrii/przekaźnika DHCP.',
      overview:
        'Nawet najbardziej odizolowana Virtual Network (`GUEST_VN`, `OT_BMS_VN`, `CORP_VN`) nadal potrzebuje **kluczowych usług wspólnych** — DHCP, DNS, NTP, Active Directory, Cisco ISE i monitoringu! W SD-Access **usługi wspólne znajdują się POZA fabrycznymi VN** (najczęściej w dedykowanym VRF `SHARED_SERVICES` lub Global Routing Table za Fusion Router/Firewall). **Śmiertelna pułapka** wyciekania tras MP-BGP route-target (`import`/`export`) to wyciek `0.0.0.0/0` lub zbyt szerokich supersieci `/16` między VN użytkowników — co przypadkowo **niszczy makrosegmentację**, tak że `GUEST_VN` zaczyna pingować `PCI_VN`!',
      keyConcepts: [
        {
          term: 'Zasada wyciekania wyłącznie dokładnych prefiksów `/32` lub wąskich podsieci',
          detail: 'Przy imporcie/eksporcie BGP Route-Target (RT) na **Fusion Routerze** przepuszczaj **WYŁĄCZNIE konkretne podsieci/hosty usług wspólnych** (np. `10.10.50.10/32` DNS, `10.10.50.11/32` DHCP, `10.10.50.20/32` ISE) — **NIGDY** szerokich agregatów użytkowników ani `0.0.0.0/0`! Bezwzględnie wymuszaj `import map` / `export map` z listami prefiksów.'
        },
        {
          term: 'Wymóg trasy powrotnej (wyciek dwukierunkowy!)',
          detail: 'Usługi wspólne (`10.10.50.0/24`) potrzebują **tras powrotnych do WSZYSTKICH kampusowych pul IP** w każdym VN (`CORP`, `GUEST`, `OT`)! Pominięcie wycieku powrotnego sprawia, że zapytania docierają do DNS/DHCP, ale odpowiedzi po cichu giną w VRF `SHARED_SERVICES`.'
        },
        {
          term: 'Przekaźnik DHCP (`Option 82` + `giaddr`) przez granice VRF',
          detail: 'SD-Access Anycast Gateway działa jako **VRF-aware DHCP Relay**, przekazując żądania z adresem `giaddr` ustawionym na bramę podsieci kampusowej (`10.20.22.1`) oraz informację Option 82 circuit-id/VRF do centralnego serwera DHCP. Serwer DHCP MUSI mieć trasę powrotną do `10.20.22.1` i pasującą pulę scope — inaczej klienci utykają na adresie APIPA `169.254.x.x`!'
        }
      ],
      architectureDetails: [
        'Gwarancja izolacji bezpieczeństwa: jeśli zarówno `CORP_VN`, jak i `GUEST_VN` mają wyciek do `SHARED_SERVICES`, zweryfikuj, że **NIE zachodzi tranzyt przez `SHARED_SERVICES` lub Fusion Router** (`CORP → SHARED → GUEST`). W BGP VRF leaking eksportuj wyłącznie prefiks samej usługi wspólnej — nigdy nie re-eksportuj tras zaimportowanych z jednego VN użytkowników do drugiego!',
        'Wyjątek sieci gościnnej: dla `GUEST_VN` wybieraj **lokalny/DMZ DHCP + publiczny DNS** (lub ściśle odgrodzony zaporą forwarder DNS) zamiast podłączać `GUEST_VN` bezpośrednio do korporacyjnej podsieci Active Directory/ISE!',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana `route-target import` lub `export map` BGP na działającym Fusion Routerze natychmiast przelicza wpisy VPNv4 RIB we wszystkich VN; nieosłonięte `permit any` w mapie eksportu błyskawicznie łączy VRF-y!',
        'Deterministyczne wycofanie: wykonaj kopię `show run vrf` i `show ip bgp vpnv4 all` przed zmianą map import/export; niezwłocznie usuń błędne wpisy `route-target import` i zweryfikuj, że `show ip route vrf GUEST_VN` zawiera **zero** prefiksów `CORP_VN` lub `PCI_VN`.'
      ],
      cliTitles: [
        'Fusion Router (IOS XE 17.12) — Ścisła polityka wycieku `/32` VRF dla usług wspólnych (Simulated)',
        'Weryfikacja zerowego wycieku między VN i poprawnej ścieżki powrotnej DHCP Relay (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `show ip route vrf CORP_VN` uczy się WYŁĄCZNIE trzech hostów `/32` usług wspólnych (`10.10.50.10/11/123`), `show ip route vrf SHARED_SVC` ma ważne trasy powrotne do pul kampusowych (`10.20.22.0/24`), a `GUEST_VN` zawiera **zero** prefiksów użytkowników z innych VN ani DC.',
      comparisonTable: {
        title: 'Macierz rozmieszczenia i kontroli dostępu usług wspólnych',
        headers: ['Usługa', 'Potrzebna przez VN', 'Zalecane umieszczenie', 'Typowa pułapka SD-Access'],
        rows: [
          ['**DHCP** (`UDP 67/68`)', 'Wszystkie VN użytkowników (`CORP`, `OT`, `GUEST`)', 'Centralny Infoblox/MS w `SHARED_SVC` (DMZ dla Guest)', 'Brak trasy powrotnej do `giaddr` (`10.20.22.1`)'],
          ['**DNS** (`UDP/TCP 53`)', 'Wszystkie VN użytkowników', 'Podział: wewnętrzny AD DNS dla Corp; DMZ/Public dla Guest', 'Przypadkowy wyciek strefy AD do `GUEST_VN`'],
          ['**Active Directory**', '`CORP_VN` (rzadko OT)', '`SHARED_SVC` za Firewall/SGACL', 'Zbyt szeroki leak `/16` odsłaniający DC dla Guest'],
          ['**Cisco ISE (PSN)**', 'Infra fabryki (`GRT`) + Guest CWA', '`GRT` / Mgmt VRF + tylko port przekierowania Guest `8443`', 'Pomylenie podziału `UDP 1812/1700` vs `TCP 8443`'],
          ['**NTP** (`UDP 123`)', 'Infra + wszystkie endpointy', 'Wewnętrzne serwery stratum (`10.10.50.123`)', 'Rozjazd zegara psuje Kerberos, certyfikaty 802.1X i pxGrid']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci w nowo dodanym `OT_BMS_VN` zatrzymują się na `169.254.x.x` (APIPA), podczas gdy DHCP w `CORP_VN` działa poprawnie',
          causes: [
            'Brakuje trasy powrotnej w `SHARED_SVC` VRF do nowej puli IP `OT_BMS_VN` (`giaddr`) ALBO brakuje `ip helper-address` na Anycast SVI przełącznika Edge.',
            'Serwer DHCP nie ma zakresu scope lub zapora odrzuca `UDP 67/68` z nowej strefy `OT_BMS_VN`.'
          ],
          resolution: [
            'Zweryfikuj istnienie `show ip route vrf SHARED_SVC <OT_POOL>` na Fusion Routerze.',
            'Potwierdź obecność `ip helper-address` w `show run interface VlanX` na Edge i sprawdź, czy DHCP Offer dociera do Anycast Gateway.'
          ]
        },
        {
          symptom: 'Audyt bezpieczeństwa wykazuje, że `GUEST_VN` może osiągnąć wewnętrzne stacje robocze `CORP_VN` po zmianie VRF leak',
          causes: [
            'Brak ograniczenia prefix-list w `export map` / `import map` spowodował wyciek szerokich prefiksów `10.0.0.0/8` między route-target `SHARED_SVC`/`CORP_VN` a `GUEST_VN`.'
          ],
          resolution: [
            'Natychmiast sprawdź `show ip route vrf GUEST_VN`, usuń zbyt szerokie wpisy RT import i ogranicz eksport wyłącznie do dokładnych `/32` hostów infrastruktury z końcowym `deny 0.0.0.0/0 le 32`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nieosłonięty `route-target export/import` między `CORP_VN`, `GUEST_VN` a `SHARED_SVC` jest groźny?',
          a: 'B1-B2: Bez ścisłego filtrowania prefiksów `export map`/`import map` niepożądane trasy użytkowników lub Data Center wyciekają między odizolowanymi VN. Szczegół Senior: BGP RT leaking kopiuje *każdą* trasę oznaczoną pasującym RT. Inżynier chcący udostępnić DNS (`10.10.50.10/32`) bez restrykcyjnej listy prefiksów może przypadkowo wypuścić całą tablicę `10.0.0.0/8` do `GUEST_VN`, po cichu niszcząc makrosegmentację.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wyciek `10.10.50.10/32` do `CORP_VN` nadal nie zadziała, jeśli pominiesz konfigurację odwrotną?',
          a: 'B1-B2: Routing jest dwukierunkowy — serwer DNS potrzebuje trasy powrotnej do podsieci klientów w `CORP_VN`. Szczegół Senior: Bez zaimportowania agregatu puli kampusowej `CORP_VN` do `SHARED_SVC` (lub skierowania trasy domyślnej/agregatu z powrotem przez Fusion Firewall) zapytania docierają do DNS, lecz odpowiedzi giną z powodu braku trasy.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób Anycast Gateway na SD-Access Edge obsługuje scentralizowane DHCP między VRF?',
          a: 'B1-B2: Działa jako przekaźnik DHCP świadomy VRF, wysyłając adres bramy klienta (`giaddr`) oraz metadane Option 82 do centralnego serwera. Szczegół Senior: Ponieważ każdy Edge współdzieli ten sam adres Anycast (`10.20.22.1`), Cisco SD-Access wstawia podopcje Option 82 **Link Selection / Server ID / VRF name**, aby centralny serwer DHCP niezawodnie odpowiadał do konkretnego `Loopback0`/RLOC przełącznika Fabric Edge, który nadał Discover.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy `GUEST_VN` powinien odpytywać bezpośrednio wewnętrzne serwery korporacyjnego Active Directory DNS poprzez VRF leaking?',
          a: 'B1-B2: Nie — zawsze izoluj DNS gościnny do publicznych serwerów lub utwardzonego forwardera DNS w DMZ. Szczegół Senior: Ujawnienie AD DNS daje niezaufanym gościom zasięg do kluczowej podsieci tożsamości i umożliwia rozpoznanie wewnętrznej strefy DNS. Trzymaj gościnne DHCP/DNS poza korporacyjnym `SHARED_SVC`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zbuduj politykę Route-Target usług wspólnych o zerowym wycieku',
        objectives: [
          'Ograniczyć wyciekające trasy wyłącznie do hostów `/32` DNS/DHCP/NTP',
          'Zweryfikować dwukierunkowe trasy powrotne bez tranzytu między VN'
        ],
        steps: [
          'Napisz dokładne sekcje IOS XE `ip prefix-list`, `route-map` i `vrf definition` udostępniające `10.10.50.10/32` i `10.10.50.11/32` dla `CORP_VN` oraz `OT_BMS_VN`, utrzymując pełną izolację `CORP_VN ↔ OT_BMS_VN`.',
          'Udowodnij matematycznie, dlaczego `GUEST_VN` nie osiągnie `10.20.22.45` nawet wtedy, gdy ktoś błędnie doda statyczną trasę na hoście.',
          'Sprawdź wymagania ścieżki powrotnej DHCP Option 82 z centralnego serwera (`10.10.50.11`) do konkretnego przełącznika Fabric Edge.'
        ]
      }
    }
  );

  // 15. sda5c4-border-dual-ecmp-asymmetry-drops
  regTopic(
    'cisco',
    'sda5c4-border-dual-ecmp-asymmetry-drops',
    {
      title: 'Dual-Border ECMP, асиметричні зворотні шляхи та відкидання stateful-фаєрволами',
      designBrief:
        'Усуньте періодичні скидання TCP та напіввідкриті таймаути в резервованих топологіях SD-Access із двома Border, діагностуючи хешування ECMP LISP RLOC, розбіжність вибору найкращого шляху BGP та пастки симетрії stateful-фаєрволів.',
      overview:
        'Резервування з двома Border обовʼязкове у корпоративному SD-Access — але коли **stateful-фаєрвол** опиняється будь-де на шляху Border/Fusion/WAN без єдиної синхронізації стану, **вихідний і вхідний потоки розщеплюються між Border-1 і Border-2!** На вихідному напрямку Fabric Edge хешує Потік A на **Border-1 (через LISP PxTR priority 1 / weight 50)**; на зворотному напрямку зовнішнє ядро хешує відповідь Потоку A на **Border-2 (через BGP ECMP)**! Якщо Border-1 і Border-2 живлять **різні stateful-пристрої**, зворотний SYN-ACK потрапляє на «холодний» фаєрвол без запису сесії і тихо відкидається.',
      keyConcepts: [
        {
          term: 'Чому вихідний і вхідний шляхи розходяться автоматично',
          detail: 'Вихідний трафік (Edge → Border) використовує **LISP-хешування між рівними priority/weight RLOC** (`Border-1: p1/w50`, `Border-2: p1/w50`). Вхідний (Core/Fusion → Border) використовує **BGP ECMP або IGP-хеш**. Алгоритми та набори полів відрізняються — тому ~50% потоків **гарантовано асиметричні**, якщо обидва Border не сходяться на єдиному власнику стану!'
        },
        {
          term: 'Безпечні проти небезпечних топологій Dual-Border',
          detail: '**БЕЗПЕЧНО**: Dual Borders → **Stateless Fusion Routers** (немає стану сесій!) АБО Dual Borders → **Active/Passive HA Firewall** (єдина спільна таблиця станів!). **НЕБЕЗПЕЧНО**: Border-1 → автономний FW-1 ТА Border-2 → автономний FW-2 з однаковими метриками BGP/LISP без синхронізації станів!'
        },
        {
          term: 'Керування Active/Standby Border (аварійний/legacy фікс)',
          detail: 'Якщо тимчасово неможливо уникнути некластеризованих незалежних фаєрволів, примусово задайте **детерміновану симетрію Active/Standby** за допомогою: (1) **пріоритету LISP Border** (`Border-1 priority 1`, `Border-2 priority 2` — вихідний трафік) ТА (2) **BGP `local-pref` / `AS-path prepend` / `MED`** (вхідний трафік). Обидва напрямки МУСЯТЬ віддавати перевагу Border-1!'
        }
      ],
      architectureDetails: [
        'Прихована діагностична ознака: ICMP ping часто **працює періодично** (або повністю без NAT/стану), SSH зʼєднується й зависає після обміну банерами, а HTTPS зазнає невдачі у ~50% випадків залежно від ефемерного порту джерела! Симптом **«працює після оновлення сторінки / нового порту»** прямо вказує на асиметрію ECMP.',
        'Між-Border лінк / iBGP mesh: коли Border зʼєднані з Fusion Routers перехресними лінками (`Border-1 ↔ Fusion-1/2`, `Border-2 ↔ Fusion-1/2`), забезпечте **безпетльове** тегування AS-Path/community та коректний `maximum-paths`, щоб запобігти петлям маршрутизації при відмові одного аплинка.',
        'Передумова та попередження про ризик: зміна пріоритету LISP Border (`1` проти `2`) або BGP `AS-path prepend` удвічі зменшує сумарну активну пропускну здатність і переносить 100% виходу кампусу на Border-1; переконайтеся, що завантаження інтерфейсів/CPU/фаєрвола Border-1 залишається `< 60%` до перемикання.',
        'Детермінований відкат: тримайте архів попередніх BGP route-maps і пріоритетів LISP locator-set; поверніть рівні priority/weight (`1 / 50`) одразу після оновлення фаєрволів до повноцінного Active/Passive HA або кластеризації.'
      ],
      cliTitles: [
        'Fabric Border — Детерміноване вхідне керування BGP (AS-Path Prepend на резервному Border-2) (Simulated)',
        'Діагностика 50% асиметричних відкидань потоків через Border (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. До виправлення Fusion ділить зворотний трафік (`10.255.10.1` і `10.255.10.5`), поки Firewall-2 фіксує відкидання `tcp-not-syn` (~50% відмов). Після переведення Border-2 на `priority 2` (вихідний) та `AS-path prepend ×3` (вхідний) 100% потоків ідуть симетрично через Border-1 без жодного відкидання через відсутній стан.',
      comparisonTable: {
        title: 'Оцінка ризику симетрії Dual-Border',
        headers: ['Нижча топологія', 'ECMP Active/Active безпечно?', 'Ризик без керування', 'Рекомендоване рішення'],
        rows: [
          ['**Stateless Fusion Routers (C9500/ASR)**', '**ТАК**', 'Відсутній (stateless)', 'Повний ECMP (`p1/w50` + BGP ECMP)'],
          ['**Пара Active/Passive HA Firewall**', '**ТАК** (обидва → Active)', 'Відсутній (єдиний власник стану)', 'Спрямуйте обидва Border на Active VIP/вузол HA'],
          ['**Два некластеризовані автономні фаєрволи**', '**НІ**', '**~50% відкидань TCP (`tcp-not-syn`)**', 'Узгодьте LISP priority + BGP prepend (Active/Standby)'],
          ['**Кластеризовані Active/Active NGFW (Synced)**', 'Умовно (дизайн вендора)', 'Незначна затримка при синхронізації стану', 'Дотримуйтеся точної документації session-owner вендора']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі скаржаться, що HTTPS-додатки не працюють приблизно у половині спроб і одразу завантажуються після Refresh',
          causes: [
            'Оновлення сторінки відкриває новий ефемерний порт джерела клієнта, перехешовуючи вихідний трафік на той самий фаєрвол, що збігається зі зворотним хешем ECMP.'
          ],
          resolution: [
            'Зробіть одночасне захоплення трафіку на FW-1 і FW-2 для проблемного IP: SYN зʼявляється на FW-1, а SYN-ACK — на FW-2 (підтверджена асиметрія!).',
            'Перевірте зростання лічильника `tcp-not-syn` / out-of-state drop на фаєрволі, потім увімкніть Active/Passive HA або узгоджене керування Active/Standby через LISP+BGP.'
          ]
        },
        {
          symptom: 'Під час тесту failover Border-1 вихідний трафік чисто переходить на Border-2, але зворотний залишається у blackhole до мертвого Border-1',
          causes: [
            'Hold-таймер BGP (`180s`) занадто повільний без BFD, АБО статичний зворотний маршрут на Fusion вказував виключно на Border-1 без відстеження IP SLA.'
          ],
          resolution: [
            'Увімкніть **BFD** (`250ms × 3`) на кожній сесії Border↔Fusion eBGP і замініть статичні маршрути на динамічний обмін eBGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому дизайн Active/Active Dual-Border втрачає ~50% HTTPS-зʼєднань при прямому підключенні до двох незалежних фаєрволів?',
          a: 'B1-B2: Вихідне хешування LISP і вхідне хешування BGP ECMP відправляють прямі й зворотні пакети на різні фаєрволи без спільної таблиці станів. Детальніше рівня Senior: На TCP SYN FW-1 створює запис сесії. На зворотний SYN-ACK зовнішній маршрутизатор хешує на FW-2, який бачить пакет посеред зʼєднання без відповідного стану і відкидає його (`tcp-not-syn`). Зміна ефемерного порту при оновленні браузера випадково вирівнює обидва хеші, створюючи заплутані періодичні збої.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому встановлення лише LISP `priority 1 / 2` НЕДОСТАТНЬО для усунення асиметричної маршрутизації через два Border?',
          a: 'B1-B2: Пріоритет LISP керує лише *вихідним* трафіком із фабрики; потрібно також керувати *вхідним* трафіком через атрибути BGP. Детальніше рівня Senior: Якщо вхідний BGP (`AS-path prepend`, `MED` або `local-pref` на Fusion) не віддає перевагу Border-1 над Border-2, зворотний трафік продовжить іти на Border-2, поки вихідний іде через Border-1 — створюючи **100% асиметрії** замість 50%!',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо обидва Border підключені до пари stateless Catalyst 9500 Fusion Router (без фаєрвола в розриві), чи безпечний Active/Active Dual-Border ECMP?',
          a: 'B1-B2: Так — stateless маршрутизатори не ведуть таблиць TCP-сесій на потік, тому асиметричні шляхи коректно пересилають пакети. Детальніше рівня Senior: Обидва Border можуть одночасно працювати з рівними LISP priority/weight (`1/50`) і BGP ECMP для повної пропускної здатності та субсекундного failover через BFD.',
          difficulty: 'Senior'
        },
        {
          q: 'Як переконливо довести асиметрію ECMP менш ніж за 2 хвилини?',
          a: 'B1-B2: Перевірте лічильники відкидань фаєрвола `tcp-not-syn` / `first-packet` під час паралельного захоплення трафіку на Border-1 і Border-2. Детальніше рівня Senior: Наявність клієнтського `SYN` виключно на Border-1/FW-1 і серверного `SYN-ACK` виключно на Border-2/FW-2 для одного й того самого 5-tuple є незаперечним доказом розщепленої асиметрії.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Усуньте 50% відкидань TCP у топології Dual-Border із некластеризованими фаєрволами',
        objectives: [
          'Узгодити вихідний пріоритет LISP та вхідний вибір шляху BGP',
          'Підтвердити нуль відкидань `tcp-not-syn` у штатній роботі та при відмові Border-1'
        ],
        steps: [
          'Дано Border-1 (`10.255.0.2`) і Border-2 (`10.255.0.3`), кожен підключений до автономних FW-1 і FW-2. Напишіть точні конфігурації LISP priority + BGP `AS-path prepend`, щоб зробити Border-1 активним для обох напрямків.',
          'Спрогнозуйте, що станеться, якщо забути вхідний BGP prepend (100% асиметрії!).',
          'Порівняйте час збіжності failover зі стандартним hold-таймером BGP (`180s`) проти BFD (`250ms × 3 = 750ms`).'
        ]
      }
    },
    {
      title: 'Dual-Border ECMP, asymetryczne ścieżki powrotne i odrzucenia przez zapory stanowe',
      designBrief:
        'Wyeliminuj okresowe resetowania TCP i wiszące sesje w redundantnych topologiach SD-Access z dwoma Borderami, diagnozując hashowanie ECMP LISP RLOC, rozbieżność wyboru najlepszej ścieżki BGP oraz pułapki symetrii zapór stanowych.',
      overview:
        'Redundancja dwóch Borderów jest obowiązkowa w korporacyjnym SD-Access — lecz gdy **stanowa zapora** stoi gdziekolwiek na ścieżce Border/Fusion/WAN bez jednolitej synchronizacji stanu, **przepływy wychodzące i przychodzące rozdzielają się między Border-1 a Border-2!** W kierunku wyjściowym Fabric Edge hashuje Przepływ A do **Border-1 (przez LISP PxTR priority 1 / weight 50)**; w drodze powrotnej zewnętrzny rdzeń hashuje odpowiedź Przepływu A do **Border-2 (przez BGP ECMP)**! Jeśli Border-1 i Border-2 zasilają **różne urządzenia stanowe**, powrotny SYN-ACK trafia na „zimną” zaporę bez wpisu sesji i zostaje po cichu odrzucony.',
      keyConcepts: [
        {
          term: 'Dlaczego ruch wychodzący i przychodzący rozchodzi się automatycznie',
          detail: 'Ruch wychodzący (Edge → Border) używa **hashowania LISP po równych priority/weight RLOC** (`Border-1: p1/w50`, `Border-2: p1/w50`). Ruch powrotny (Core/Fusion → Border) używa **hashowania BGP ECMP lub IGP**. Oba algorytmy i zestawy pól różnią się — więc ~50% przepływów jest **gwarantowanie asymetrycznych**, dopóki oba Bordery nie trafiają do wspólnego właściciela stanu!'
        },
        {
          term: 'Bezpieczne vs niebezpieczne topologie Dual-Border',
          detail: '**BEZPIECZNE**: Dual Borders → **Stateless Fusion Routers** (brak stanu sesji!) LUB Dual Borders → **Active/Passive HA Firewall** (jedna wspólna tabela stanów!). **NIEBEZPIECZNE**: Border-1 → samodzielny FW-1 ORAZ Border-2 → samodzielny FW-2 z równymi metrykami BGP/LISP i brakiem synchronizacji stanów!'
        },
        {
          term: 'Sterowanie Active/Standby Border (awaryjne/legacy rozwiązanie)',
          detail: 'Jeśli tymczasowo nie można uniknąć niezklastrowanych niezależnych zapór, wymuś **deterministyczną symetrię Active/Standby** za pomocą: (1) **priorytetu LISP Border** (`Border-1 priority 1`, `Border-2 priority 2` — wyjście) ORAZ (2) **BGP `local-pref` / `AS-path prepend` / `MED`** (wejście). Oba kierunki MUSZĄ preferować Border-1!'
        }
      ],
      architectureDetails: [
        'Cicha sygnatura diagnostyczna: ping ICMP często **działa przerywanie** (lub całkowicie bez stanu/NAT), SSH łączy się i zastyga po wymianie banera, a HTTPS kończy się błędem w ~50% przypadków zależnie od efemerycznego portu źródłowego! Objaw **„działa po odświeżeniu z nowym portem”** jednoznacznie wskazuje na asymetrię ECMP.',
        'Łącze między-Border / siatka iBGP: gdy Bordery łączą się z Fusion Routerami na krzyż (`Border-1 ↔ Fusion-1/2`, `Border-2 ↔ Fusion-1/2`), zapewnij **bezpętlowe** tagowanie AS-Path/community i właściwe `maximum-paths`, aby zapobiec pętlom routingu przy awarii pojedynczego uplinku.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana priorytetu LISP Border (`1` vs `2`) lub BGP `AS-path prepend` zmniejsza o połowę aktywną przepustowość wyjściową i kieruje 100% ruchu kampusu przez Border-1; upewnij się, że obciążenie interfejsów/CPU/zapory Border-1 pozostaje `< 60%` przed przełączeniem.',
        'Deterministyczne wycofanie: zachowaj archiwum poprzednich route-map BGP i priorytetów LISP locator-set; przywróć równe priority/weight (`1 / 50`) natychmiast po uaktualnieniu zapór do pełnego Active/Passive HA lub klastrowania.'
      ],
      cliTitles: [
        'Fabric Border — Deterministyczne sterowanie wejściowym BGP (AS-Path Prepend na zapasowym Border-2) (Simulated)',
        'Diagnostyka 50% asymetrycznych odrzuceń przepływów przez Bordery (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Przed naprawą Fusion rozdziela ruch powrotny (`10.255.10.1` i `10.255.10.5`), podczas gdy Firewall-2 zlicza odrzucenia `tcp-not-syn` (~50% błędów). Po ustawieniu Border-2 na `priority 2` (wyjście) i `AS-path prepend ×3` (wejście) 100% przepływów przechodzi symetrycznie przez Border-1 bez odrzuceń stanu.',
      comparisonTable: {
        title: 'Ocena ryzyka symetrii Dual-Border',
        headers: ['Topologia poniżej', 'ECMP Active/Active bezpieczne?', 'Ryzyko bez sterowania', 'Zalecane rozwiązanie'],
        rows: [
          ['**Bezstanowe Fusion Routery (C9500/ASR)**', '**TAK**', 'Brak (bezstanowe)', 'Pełne ECMP (`p1/w50` + BGP ECMP)'],
          ['**Para Active/Passive HA Firewall**', '**TAK** (oba → Active)', 'Brak (jeden właściciel stanu)', 'Skieruj oba Bordery do Active VIP/węzła HA'],
          ['**Dwie niezklastrowane samodzielne zapory**', '**NIE**', '**~50% odrzuceń TCP (`tcp-not-syn`)**', 'Uzgodnij LISP priority + BGP prepend (Active/Standby)'],
          ['**Klastrowane Active/Active NGFW (Synced)**', 'Warunkowo (projekt dostawcy)', 'Niewielkie opóźnienie synchronizacji stanu', 'Stosuj dokładną dokumentację session-owner dostawcy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy zgłaszają, że aplikacje HTTPS zawodzą mniej więcej w połowie prób i natychmiast ruszają po odświeżeniu (Refresh)',
          causes: [
            'Odświeżenie otwiera nowy efemeryczny port źródłowy klienta, zmieniając wynik hasha wyjściowego na tę samą zaporę, którą wybrał powrotny hash ECMP.'
          ],
          resolution: [
            'Uruchom jednoczesne przechwytywanie pakietów na FW-1 i FW-2 dla problematycznego IP: SYN pojawia się na FW-1, a SYN-ACK na FW-2 (potwierdzona asymetria!).',
            'Zweryfikuj przyrost licznika `tcp-not-syn` / out-of-state drop na zaporze, a następnie wdróż Active/Passive HA lub spójne sterowanie Active/Standby LISP+BGP.'
          ]
        },
        {
          symptom: 'Test przełączenia awaryjnego Border-1 przenosi ruch wychodzący na Border-2, ale ruch powrotny wpada w blackhole do martwego Border-1',
          causes: [
            'Timer hold BGP (`180s`) jest zbyt wolny bez BFD ALBO statyczna trasa powrotna na Fusion wskazywała wyłącznie Border-1 bez śledzenia IP SLA.'
          ],
          resolution: [
            'Włącz **BFD** (`250ms × 3`) na każdej sesji Border↔Fusion eBGP i zastąp trasy statyczne dynamiczną wymianą eBGP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego układ Active/Active Dual-Border gubi ~50% połączeń HTTPS przy bezpośrednim połączeniu z dwiema niezależnymi zaporami?',
          a: 'B1-B2: Wychodzące hashowanie LISP i przychodzące hashowanie BGP ECMP wysyłają pakiety wychodzące i powrotne na różne zapory bez wspólnej tabeli stanów. Szczegół Senior: Na TCP SYN zapora FW-1 tworzy wpis sesji. Dla powrotnego SYN-ACK zewnętrzny router hashuje na FW-2, który widzi pakiet w środku sesji bez pasującego stanu i go odrzuca (`tcp-not-syn`). Zmiana efemerycznego portu po odświeżeniu przeglądarki losowo zrównuje oba hashe, dając mylące przerywane objawy.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego samo ustawienie LISP `priority 1 / 2` NIE wystarczy do usunięcia asymetrycznego routingu przez podwójny Border?',
          a: 'B1-B2: Priorytet LISP kontroluje tylko ruch *wychodzący* z fabryki; musisz także sterować ruchem *przychodzącym* przez atrybuty BGP. Szczegół Senior: Jeśli wejściowe BGP (`AS-path prepend`, `MED` lub `local-pref` na Fusion) nie preferuje Border-1 nad Border-2, ruch powrotny nadal trafia do Border-2 przy wyjściu przez Border-1 — tworząc **100% asymetrii** zamiast 50%!',
          difficulty: 'Principal'
        },
        {
          q: 'Czy Active/Active Dual-Border ECMP jest bezpieczny, gdy oba Bordery łączą się z parą bezstanowych routerów Catalyst 9500 Fusion (bez zapory w ścieżce)?',
          a: 'B1-B2: Tak — bezstanowe routery nie utrzymują tabel sesji TCP per przepływ, więc asymetryczne ścieżki są obsługiwane bezproblemowo. Szczegół Senior: Oba Bordery mogą jednocześnie działać z równymi LISP priority/weight (`1/50`) i BGP ECMP, dając pełną przepustowość i subsekundowy failover BFD.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezsprzecznie udowodnić asymetrię ECMP w mniej niż 2 minuty?',
          a: 'B1-B2: Sprawdź liczniki odrzuceń zapory `tcp-not-syn` / `first-packet` podczas równoległego przechwytywania pakietów na Border-1 i Border-2. Szczegół Senior: Zaobserwowanie `SYN` klienta wyłącznie na Border-1/FW-1 oraz `SYN-ACK` serwera wyłącznie na Border-2/FW-2 dla tej samej 5-krotki jest niepodważalnym dowodem asymetrii rozdzielonych ścieżek.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wyeliminuj 50% odrzuceń TCP w topologii Dual-Border z niezklastrowanymi zaporami',
        objectives: [
          'Wyrównać wychodzący priorytet LISP z wejściowym wyborem ścieżki BGP',
          'Potwierdzić zero odrzuceń `tcp-not-syn` podczas pracy normalnej i awarii Border-1'
        ],
        steps: [
          'Mając Border-1 (`10.255.0.2`) i Border-2 (`10.255.0.3`) podłączone do niezależnych FW-1 i FW-2, napisz dokładną konfigurację LISP priority + BGP `AS-path prepend`, aby Border-1 był aktywny dla obu kierunków.',
          'Przewidź skutek zapomnienia wejściowego BGP prepend (100% asymetrii!).',
          'Porównaj czas zbieżności failover przy domyślnym timerze hold BGP (`180s`) kontra BFD (`250ms × 3 = 750ms`).'
        ]
      }
    }
  );

  // 16. sda5c4-border-routing-policy-summarization
  regTopic(
    'cisco',
    'sda5c4-border-routing-policy-summarization',
    {
      title: 'Зовнішня політика маршрутизації, сумаризація та фільтрація route-map на Fabric Borders',
      designBrief:
        'Захистіть фабрику SD-Access і зовнішнє ядро WAN/DC від витоків маршрутів, роздуття таблиць маршрутизації та випадкового перехоплення трафіку за допомогою суворих prefix-list, BGP communities, агрегатної сумаризації та запобіжників `maximum-prefix` на пірах Border eBGP.',
      overview:
        'Один помилково налаштований маршрутизатор Fusion або пір філії, який редистрибутує **10 000 випадкових OSPF `/32` або небажаний `0.0.0.0/0`** у SD-Access Border, здатен переповнити памʼять LISP Map-Server і перехопити трафік усього майданчика! Інженери рівня Principal ставляться до кожного пірингу Border eBGP як до **недовіреної корпоративної межі демаркації**: суворо фільтруйте вхідні префікси, встановлюйте пороги **`maximum-prefix`**, позначайте кампусні агрегати **BGP communities** для детермінованої обробки у WAN/DC та експортуйте назовні **лише сумаризовані агрегати IP-пулів** (ніколи хостові `/32`!).',
      keyConcepts: [
        {
          term: 'Вихідна сумаризація (лише агрегати IP-пулів)',
          detail: 'Кампусні фабричні IP-пули слід виділяти неперервними блоками на майданчик (наприклад, `10.20.0.0/16`, що охоплює пули VLAN `10.20.20.0/24`–`10.20.39.0/24`). Експортуйте чисті сумаризації (`aggregate-address ... summary-only`) у Fusion/WAN — мінімізуючи глобальний шторм оновлень BGP під час розширення кампусу та придушуючи витік хостів LISP `/32`!'
        },
        {
          term: 'Вхідний `prefix-list` + запобіжник `maximum-prefix`',
          detail: 'Ніколи сліпо не довіряйте зовнішньому сусіду! На **Internal Borders** дозволяйте лише очікувані приватні RFC 1918 DC/філіальні префікси (відхиляйте `0.0.0.0/0`, bogons і **власні кампусні пули**, щоб запобігти петлям рефлексії!). Налаштуйте `maximum-prefix <N> 80 warning-only` (або розрив із таймером перезапуску) для захисту памʼяті LISP/RIB.'
        },
        {
          term: 'BGP Communities (`no-export`, теги регіонів/майданчиків)',
          detail: 'Позначайте вихідні кампусні агрегати структурованими communities (наприклад, `65001:100` = EU Campus, `65001:4099` = `CORP_VN`), щоб хаби Fusion, MPLS і SD-WAN застосовували єдину політику шляхів без крихких списків IP-префіксів усюди.'
        }
      ],
      architectureDetails: [
        'Захист від рефлексії власних префіксів: завжди **блокуйте власну локальну сумаризацію кампусу** (`10.20.0.0/16`) у **вхідних** route-map на Border — якщо помилковий пір Fusion або хаб MPLS віддзеркалить її назад із кращою метрикою/AD, Border може тихо зациклити пакети назад у Fusion!',
        'Паритет Dual-Stack IPv4/IPv6: не посилюйте IPv4 eBGP, залишаючи IPv6 `address-family ipv6 vrf` повністю відкритим без prefix-list або лімітів `maximum-prefix`.',
        'Передумова та попередження про ризик: увімкнення `maximum-prefix` **без `warning-only`** негайно розриває активну BGP-сесію, якщо сусід перевищить ліміт (наприклад, під час планового введення підмереж DC); зафіксуйте базові значення (`show ip bgp ... summary`) і задайте ліміт із запасом **2×–3×**.',
        'Детермінований відкат: застосовуйте зміни `route-map` безпечно й виконуйте `clear ip bgp vrf CORP_VN 10.255.10.2 soft in` (мʼяка реконфігурація) замість жорсткого скидання BGP; відкріпіть проблемний route-map командою `no neighbor ... route-map`, якщо помилково відфільтровано легітимні префікси.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Посилена вхідна/вихідна політика BGP і Communities (Simulated)',
        'Перевірка відфільтрованих префіксів і тегів Community без розриву BGP (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `advertised-routes` містить виключно єдину сумаризацію `10.20.0.0/16` із тегом `65001:100 65001:4099` (нуль хостового шуму `/32`). Вхідна фільтрація відкидає самовідбиті префікси `10.20.x.x`, безпечно обмежуючи кількість прийнятих маршрутів через `maximum-prefix 500 80 warning-only`.',
      comparisonTable: {
        title: 'Механізми посилення eBGP на Border та інциденти, яким вони запобігають',
        headers: ['Механізм контролю', 'Напрямок', 'Ризик / інцидент, що усувається', 'Рекомендоване налаштування'],
        rows: [
          ['`aggregate-address summary-only`', 'Вихідний', 'Роздуття таблиці BGP пулами `/24` або хостами `/32`', 'Одна неперервна `/16`–`/19` на VN майданчика'],
          ['Заборона власного префікса в `prefix-list`', 'Вхідний', 'Fusion/WAN відбиває кампусні маршрути в петлю', 'Заборона власної супермережі `le 32`'],
          ['`maximum-prefix <N> 80`', 'Вхідний', 'Помилковий пір вичерпує RAM LISP/RIB', '2×–3× від бази; спершу `warning-only`'],
          ['BGP Communities', 'Вихідний', 'Крихкі віддалені IP ACL у MPLS/DC', '`ASN:Region` + `ASN:VNID`'],
          ['Мʼяке оновлення BGP (`soft`)', 'Операції', 'Непотрібний простій при зміні політик', 'Використовуйте Route Refresh (`soft in/out`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сумаризація майданчика `10.20.0.0/16` зникає з маршрутизатора Fusion одразу після додавання `aggregate-address summary-only`',
          causes: [
            'BGP вимагає, щоб **щонайменше одна складова підмережа** (наприклад, `10.20.22.0/24`) уже була присутня в таблиці BGP до оголошення агрегата!'
          ],
          resolution: [
            'Перевірте, що `show ip bgp vpnv4 vrf CORP_VN` містить принаймні один конкретний префікс `10.20.x.x` у `CORP_VN`; додайте дійсний оператор `network` або перевірте експорт LISP-to-BGP.'
          ]
        },
        {
          symptom: 'Щойно розгорнута віддалена підмережа DC (`10.101.5.0/24`) недоступна з кампусу, хоча Fusion її оголошує',
          causes: [
            'Вхідний `PL-ALLOW-IN-INTERNAL` prefix-list на Border не включав `10.101.0.0/16` і відкинув префікс на кінцевому неявному/явному deny.'
          ],
          resolution: [
            'Перевірте `show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.10.2 received-routes` (якщо ввімкнено soft-reconfig) або `advertised-routes` на Fusion, оновіть `PL-ALLOW-IN-INTERNAL` і виконайте `soft in`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому вхідний `prefix-list` на Border має явно забороняти власний сумаризований префікс локального кампусу?',
          a: 'B1-B2: Щоб зупинити помилковий маршрутизатор Fusion або WAN-хаб від віддзеркалення кампусних маршрутів назад у Border і створення петлі пересилання. Детальніше рівня Senior: Хоча захист від петель BGP (`AS_PATH`) блокує петлі того самого AS, редистрибуція або налаштування `allowas-in`/`as-override` у ядрах WAN/Fusion можуть стерти історію AS — явна заборона локальних кампусних префіксів на вході повністю закриває цю прогалину.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `aggregate-address 10.20.0.0 255.255.0.0 summary-only` непомітно перестає щось оголошувати, якщо у BGP немає жодного дочірнього маршруту?',
          a: 'B1-B2: BGP оголошує агрегований маршрут лише тоді, коли в локальній таблиці BGP є щонайменше один конкретніший складовий префікс. Детальніше рівня Senior: Якщо експорт LISP-to-BGP не ввів жодного пулу `/24` (наприклад, порожній VN або відсутній `network`), Border чисто пригнічує сумаризацію — запобігаючи оголошенням blackhole для ще не побудованих підмереж.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час впровадження BGP `maximum-prefix` на живому SD-Access Border слід спочатку вмикати `warning-only`?',
          a: 'B1-B2: Без `warning-only` досягнення ліміту миттєво розриває весь піринг eBGP і обриває весь вихідний трафік кампусу. Детальніше рівня Senior: Зафіксуйте нормальну кількість префіксів у всіх VN, задайте `maximum-prefix` на рівні ~2×–3× від пікового прогнозу, сповіщайте NOC на порозі `80%`, і переводьте на жорсткий розрив (із `restart`) лише для недовірених зовнішніх/партнерських пірів.',
          difficulty: 'Principal'
        },
        {
          q: 'Як структуровані BGP communities спрощують мультисайтові політики маршрутизації SD-Access у ядрі/WAN?',
          a: 'B1-B2: Communities позначають маршрути метаданими (регіон майданчика, VN, роль active/backup), щоб нижчі маршрутизатори застосовували єдину політику без редагування сотень prefix-list. Детальніше рівня Senior: Теги `65001:4099` (`CORP_VN`) та `65001:100` (основний регіон) дозволяють хабам Fusion/MPLS/SD-WAN автоматично й однорідно встановлювати `local-pref`, правила leaking і фільтрацію для всіх майданчиків.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Посильте сесію Internal Border eBGP проти витоків маршрутів і рефлексії',
        objectives: [
          'Написати двосторонні prefix-lists, summary-only агрегацію, communities і запобіжники `maximum-prefix`',
          'Перевірити роботу без простою через мʼяку реконфігурацію'
        ],
        steps: [
          'Напишіть вхідний і вихідний route-map для майданчика `10.20.0.0/16`, який вивчає лише DC `10.100.0.0/16` і Shared Services `10.10.50.0/24`.',
          'Перевірте, що ваш вхідний фільтр блокує `0.0.0.0/0`, `10.20.22.0/24` (саморефлексію) і bogon `192.0.2.0/24`.',
          'Задокументуйте точні команди `show ip bgp`, що підтверджують наявність community `65001:4099` на `10.20.0.0/16` і відсутність витоку хостів `/32`.'
        ]
      }
    },
    {
      title: 'Zewnętrzna polityka routingu, sumaryzacja i filtrowanie route-map na Fabric Borders',
      designBrief:
        'Chroń fabrykę SD-Access oraz zewnętrzny rdzeń WAN/DC przed wyciekami tras, rozrostem tablic routingu i przypadkowym przejęciem ruchu dzięki restrykcyjnym prefix-listom, społecznościom BGP communities, sumaryzacji agregatów i limitom `maximum-prefix` na peerach Border eBGP.',
      overview:
        'Pojedynczy błędnie skonfigurowany router Fusion lub peer oddziałowy redystrybuujący **10 000 przypadkowych tras OSPF `/32` albo niechcianą trasę `0.0.0.0/0`** do SD-Access Border potrafi przepełnić pamięć LISP Map-Server i przejąć ruch całej lokalizacji! Inżynierowie poziomu Principal traktują każde peerowanie Border eBGP jak **niezaufany punkt demarkacyjny**: ściśle filtrują prefiksy wejściowe, narzucają progi **`maximum-prefix`**, oznaczają agregaty kampusowe **BGP communities** dla spójnej obsługi w WAN/DC oraz eksportują na zewnątrz **wyłącznie zagregowane bloki pul IP** (nigdy tras hostowych `/32`!).',
      keyConcepts: [
        {
          term: 'Wyjściowa sumaryzacja (wyłącznie agregaty pul IP)',
          detail: 'Kampusowe pule IP fabryki należy przydzielać w ciągłych blokach na lokalizację (np. `10.20.0.0/16` obejmujący pule VLAN `10.20.20.0/24`–`10.20.39.0/24`). Eksportuj czyste agregaty (`aggregate-address ... summary-only`) do Fusion/WAN — minimalizując globalny churn BGP przy rozbudowie kampusu i blokując wyciek hostów LISP `/32`!'
        },
        {
          term: 'Wejściowa `prefix-list` + zabezpieczenie `maximum-prefix`',
          detail: 'Nigdy nie ufaj ślepo zewnętrznemu sąsiadowi! Na **Internal Borders** przepuszczaj wyłącznie oczekiwane prywatne prefiksy RFC 1918 z DC/oddziałów (odrzucaj `0.0.0.0/0`, bogony oraz **własne pule kampusowe**, aby zapobiec pętlom odbicia!). Ustaw `maximum-prefix <N> 80 warning-only` (lub rozłączenie z timerem restartu), chroniąc pamięć LISP/RIB.'
        },
        {
          term: 'BGP Communities (`no-export`, tagi regionu/lokalizacji)',
          detail: 'Oznaczaj wychodzące agregaty kampusowe ustrukturyzowanymi communities (np. `65001:100` = EU Campus, `65001:4099` = `CORP_VN`), aby huby Fusion, MPLS i SD-WAN stosowały jednolitą politykę ścieżek bez kruchych list prefiksów w każdym miejscu.'
        }
      ],
      architectureDetails: [
        'Ochrona przed odbiciem własnych prefiksów: zawsze **odrzucaj własny lokalny agregat kampusu** (`10.20.0.0/16`) na **wejściowych** route-mapach Bordera — jeśli błędny peer Fusion lub hub MPLS odbije go z powrotem z lepszą metryką/AD, Border może po cichu zapętlić pakiety z powrotem do Fusion!',
        'Równość Dual-Stack IPv4/IPv6: nie utwardzaj IPv4 eBGP zostawiając otwartą rodzinę IPv6 `address-family ipv6 vrf` bez list prefiksów i limitów `maximum-prefix`.',
        'Warunek wstępny i ostrzeżenie o ryzyku: ustawienie `maximum-prefix` **bez `warning-only`** natychmiast zrywa działającą sesję BGP, gdy sąsiad przekroczy próg (np. podczas prawidłowego wdrożenia podsieci DC); zmierz bieżące wartości (`show ip bgp ... summary`) i ustaw limit z zapasem **2×–3×**.',
        'Deterministyczne wycofanie: wprowadzaj zmiany `route-map` bezpiecznie i wykonuj `clear ip bgp vrf CORP_VN 10.255.10.2 soft in` (miękka rekonfiguracja) zamiast twardego resetu BGP; odepnij wadliwą route-mapę poleceniem `no neighbor ... route-map`, jeśli prawidłowe prefiksy zostały omyłkowo odfiltrowane.'
      ],
      cliTitles: [
        'Fabric Border (IOS XE 17.12) — Utwardzona wejściowa/wyjściowa polityka BGP i Communities (Simulated)',
        'Weryfikacja odfiltrowanych prefiksów i tagów Community bez zrywania BGP (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Polecenie `advertised-routes` wykazuje wyłącznie pojedynczy agregat `10.20.0.0/16` oznaczony jako `65001:100 65001:4099` (zero szumu `/32`). Filtrowanie wejściowe odrzuca odbite prefiksy `10.20.x.x`, bezpiecznie limitując liczbę przyjmowanych tras przez `maximum-prefix 500 80 warning-only`.',
      comparisonTable: {
        title: 'Mechanizmy utwardzania Border eBGP i zapobiegane incydenty',
        headers: ['Kontrola', 'Kierunek', 'Zapobiegane ryzyko / incydent', 'Zalecane ustawienie'],
        rows: [
          ['`aggregate-address summary-only`', 'Wyjściowy', 'Rozrost tablicy BGP przez pule `/24` lub hosty `/32`', 'Jedno ciągłe `/16`–`/19` na VN lokalizacji'],
          ['Odrzucenie własnego prefiksu w `prefix-list`', 'Wejściowy', 'Fusion/WAN odbijający trasy kampusu w pętlę', 'Blokuj własną supersieć `le 32`'],
          ['`maximum-prefix <N> 80`', 'Wejściowy', 'Błędny peer wyczerpujący RAM LISP/RIB', '2×–3× wartości bazowej; najpierw `warning-only`'],
          ['BGP Communities', 'Wyjściowy', 'Kruche zdalne IP ACL w MPLS/DC', '`ASN:Region` + `ASN:VNID`'],
          ['Miękkie odświeżenie BGP (`soft`)', 'Operacje', 'Zbędny przestój przy zmianie polityk', 'Używaj Route Refresh (`soft in/out`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Agregat kampusu `10.20.0.0/16` znika z routera Fusion natychmiast po dodaniu `aggregate-address summary-only`',
          causes: [
            'BGP wymaga obecności **co najmniej jednej składowej podsieci** (np. `10.20.22.0/24`) w tabeli BGP przed wygenerowaniem agregatu!'
          ],
          resolution: [
            'Sprawdź, czy `show ip bgp vpnv4 vrf CORP_VN` zawiera choć jeden szczegółowy prefiks `10.20.x.x` w `CORP_VN`; dodaj poprawną komendę `network` lub zweryfikuj eksport LISP-to-BGP.'
          ]
        },
        {
          symptom: 'Nowo wdrożona zdalna podsieć DC (`10.101.5.0/24`) jest nieosiągalna z kampusu, choć Fusion ją ogłasza',
          causes: [
            'Wejściowa lista `PL-ALLOW-IN-INTERNAL` na Borderze nie obejmowała `10.101.0.0/16` i odrzuciła trasę na końcowym niejawnym/jawnym deny.'
          ],
          resolution: [
            'Sprawdź `show ip bgp vpnv4 vrf CORP_VN neighbors 10.255.10.2 received-routes` (jeśli włączono soft-reconfig) albo `advertised-routes` na Fusion, zaktualizuj `PL-ALLOW-IN-INTERNAL` i uruchom `soft in`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wejściowa `prefix-list` na Borderze musi jawnie blokować własny zagregowany prefiks lokalnego kampusu?',
          a: 'B1-B2: Aby uniemożliwić błędnie skonfigurowanemu routerowi Fusion lub hubowi WAN odbicie tras kampusu z powrotem do Bordera i stworzenie pętli przekazywania. Szczegół Senior: Chociaż mechanizm zapobiegania pętlom BGP (`AS_PATH`) blokuje pętle tego samego AS, redystrybucja albo ustawienia `allowas-in`/`as-override` w rdzeniach WAN/Fusion potrafią wyczyścić historię AS — jawne odrzucanie lokalnych prefiksów kampusu na wejściu całkowicie zamyka tę lukę.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `aggregate-address 10.20.0.0 255.255.0.0 summary-only` po cichu nie rozgłasza trasy, gdy w BGP brakuje trasy podrzędnej?',
          a: 'B1-B2: BGP ogłasza trasę zagregowaną wyłącznie wtedy, gdy w lokalnej tabeli BGP istnieje co najmniej jeden bardziej szczegółowy prefiks składowy. Szczegół Senior: Jeśli eksport LISP-to-BGP nie wstrzyknął żadnej puli `/24` (np. pusty VN lub brak `network`), Border poprawnie tłumi agregat — zapobiegając rozgłaszaniu tras blackhole dla nieistniejących podsieci.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przy wdrażaniu BGP `maximum-prefix` na działającym SD-Access Border należy początkowo użyć opcji `warning-only`?',
          a: 'B1-B2: Bez `warning-only` osiągnięcie limitu natychmiast zrywa całą sesję eBGP i odcina ruch wyjściowy kampusu. Szczegół Senior: Zmierz normalną liczbę prefiksów we wszystkich VN, ustaw `maximum-prefix` na ~2×–3× szczytowego wzrostu, alarmuj NOC przy progu `80%`, a twarde rozłączenie (z `restart`) włączaj tylko na niezaufanych peerach zewnętrznych/partnerskich.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak ustrukturyzowane BGP communities upraszczają wielooddziałowe polityki routingu SD-Access w rdzeniu/WAN?',
          a: 'B1-B2: Communities oznaczają trasy metadanymi (region lokalizacji, VN, rola active/backup), dzięki czemu dalsze routery stosują spójną politykę bez edycji setek list prefiksów. Szczegół Senior: Tagi `65001:4099` (`CORP_VN`) i `65001:100` (główny region) pozwalają hubom Fusion/MPLS/SD-WAN automatycznie i jednolicie ustawiać `local-pref`, reguły leakingu i filtrowania dla każdej lokalizacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardź sesję Internal Border eBGP przeciw wyciekom tras i odbiciom',
        objectives: [
          'Napisać dwukierunkowe listy prefiksów, agregację summary-only, communities i limity `maximum-prefix`',
          'Zweryfikować brak przestoju przy użyciu miękkiej rekonfiguracji'
        ],
        steps: [
          'Przygotuj wejściową i wyjściową route-mapę dla lokalizacji `10.20.0.0/16`, uczącej się wyłącznie DC `10.100.0.0/16` i Shared Services `10.10.50.0/24`.',
          'Sprawdź, że filtr wejściowy blokuje `0.0.0.0/0`, `10.20.22.0/24` (samo-odbicie) oraz bogon `192.0.2.0/24`.',
          'Zapisz dokładne polecenia `show ip bgp` potwierdzające obecność community `65001:4099` na `10.20.0.0/16` oraz brak wycieku tras hostowych `/32`.'
        ]
      }
    }
  );

  // 17. sda5c4-border-multisite-ip-vs-sda-transit
  regTopic(
    'cisco',
    'sda5c4-border-multisite-ip-vs-sda-transit',
    {
      title: 'Транзит SD-Access Multi-Site: IP Transit проти SD-Access Transit із вузлами Transit CP',
      designBrief:
        'Зʼєднайте кілька географічно розподілених фабричних майданчиків SD-Access, зробивши точний вибір між **IP Transit** (універсальний BGP/VRF-Lite через будь-який WAN, для SGT потрібен SXP) та **SD-Access Transit** (наскрізний VXLAN-GPO + inline SGT + Transit Control Plane Node через dark fiber / високошвидкісний metro Ethernet).',
      overview:
        'Коли компанія експлуатує **кілька майданчиків SD-Access Fabric** (наприклад, HQ, Campus-B, Branch-C), вони зʼєднуються через **Transit**, оркестрований Catalyst Center. Вибір між **IP Transit** і **SD-Access Transit** визначається трьома жорсткими реаліями: (1) **базовий транспорт WAN / MTU** (чи пропустить він jumbo UDP 4789 VXLAN-GPO?), (2) **наскрізне збереження VN і SGT** та (3) **ізоляція доменів відмов** (несправність Transit Control Plane Node впливає на всі майданчики, підключені до SD-Access Transit!).',
      keyConcepts: [
        {
          term: 'IP Transit (універсальний L3 VRF-Lite / WAN)',
          detail: 'Майданчики термінують VXLAN-GPO на локальному **Fabric Border** і передають звичайні IP-пакети для кожного VN через **eBGP VRF-Lite** поверх MPLS, SD-WAN, DMVPN або dark fiber. **Плюси**: працює на **будь-якому WAN**, стандартний MTU `1500B`, повний контроль маршрутизації/фаєрволів між сайтами, сильна ізоляція радіуса ураження. **Мінуси**: **зрізає inline SGT!** Для збереження SGT потрібні **SXP v4/v5**, **pxGrid** або CMD-сумісне залізо через WAN.'
        },
        {
          term: 'SD-Access Transit (наскрізний overlay фабрики)',
          detail: 'Розширює **VXLAN-GPO + LISP** напряму від Border Site-A → Border Site-B поверх високошвидкісного IP underlay (потрібен MTU `≥ 1550B+`, зазвичай **dark fiber / DWDM / metro L3**). Виділений **Transit Control Plane Node (TCPN)** агрегує сумаризовані префікси IP-пулів сайтів (НЕ хостові `/32`!) між майданчиками. **Зберігає VN + SGT inline нативно** без жодного SXP!'
        },
        {
          term: 'Роль масштабування Transit Control Plane Node (TCPN)',
          detail: 'Критично важливо: TCPN **НЕ зберігає кожен `/32` ноутбук із кожного майданчика** — він зберігає **сумаризації IP-пулів рівня майданчика**, що вказують на RLOC Border кожного сайту! Edge Site-A розвʼязує `Site-B Pool -> Site-B Border` через TCPN, тунелює VXLAN-GPO через транзит, а Site-B Border уже шукає точний локальний Edge RLOC усередині Site-B.'
        }
      ],
      architectureDetails: [
        'Обмеження затримки та фаєрвола: **ніколи** не розтягуйте **SD-Access Transit** через високолатентні трансокеанські канали MPLS/Інтернет або майданчики, що вимагають **обовʼязкових stateful-фаєрволів** між кожною парою будівель! SD-Access Transit передбачає довірений, низьколатентний IP underlay із підтримкою jumbo MTU без проміжного NAT/фрагментації.',
        'Правило резервування TCPN: завжди розгортайте **щонайменше два виділені Transit Control Plane Nodes (TCPN)** у географічно/електрично рознесених центральних вузлах (НЕ перевантажуйте ними малий комутатор філії!). Втрата всіх TCPN унеможливлює *нові* міжсайтові пошуки префіксів.',
        'Чи може майданчик входити в обидва? ТАК — кампус може використовувати **SD-Access Transit** для зʼєднання двох сусідніх корпусів через dark fiber (нативне збереження SGT!) і водночас **IP Transit** для глобальних філій MPLS/SD-WAN та дата-центрів.',
        'Передумова та попередження про ризик: увімкнення SD-Access Transit через канал WAN, обмежений `1500B` IP MTU, тихо **фрагментує або відкидає** кадри VXLAN-GPO `1550B` (великі пакети TLS/SMB зависають, поки малі пінги проходять!). Завжди перевіряйте наскрізний **jumbo ping із DF-bit (`>= 1550B` / `1600B`)** *до* конфігурування!'
      ],
      cliTitles: [
        'Перевірка шляху Jumbo MTU перед розгортанням SD-Access Transit (Simulated)',
        'Перевірка міжсайтового розвʼязання LISP у SD-Access Transit (Border Site-A) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Underlay `ping size 1600 df-bit` проходить на 100% (`2 ms` RTT), підтверджуючи jumbo MTU на транзиті. `show lisp site` на TCPN відстежує строго сумаризації сайтів (`10.20.0.0/16`, `10.30.0.0/16`), а Border Site-A кешує `10.30.0.0/16` на Border Site-B, передаючи VN та SGT inline.',
      comparisonTable: {
        title: 'Архітектурне порівняння IP Transit проти SD-Access Transit',
        headers: ['Критерій', 'IP Transit', 'SD-Access Transit (із TCPN)'],
        rows: [
          ['**Поширення SGT**', 'Втрачається в каналі (потрібен SXP/pxGrid/CMD)', '**Нативний inline VXLAN-GPO** (нуль SXP!)'],
          ['**Поширення VN**', 'Окремі hand-off BGP VRF-Lite на VN', '**Нативний VNID усередині VXLAN-GPO**'],
          ['**Вимога WAN MTU**', 'Працює стандартний `1500B`', '**Обовʼязковий Jumbo (`≥ 1550–1600B+`)**'],
          ['**Сумісність з underlay**', 'Будь-який MPLS, SD-WAN, ISP, FW, NAT', 'Лише dark fiber / metro L3 / довірене IP-ядро'],
          ['**Радіус ураження / звʼязаність**', 'Повністю ізольовано на майданчик', 'Спільна площина керування TCPN і LISP'],
          ['**Міжсайтові фаєрволи**', 'Просто (нативний L3 hand-off)', 'Складно (потрібен hairpin / IP Transit)'],
          ['**Ідеальний сценарій**', 'Глобальний WAN, MPLS, філії, DC', 'Metro мультикампус / кільце dark fiber']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після ввімкнення SD-Access Transit між HQ і Campus-B малі пінги проходять, а передача файлів HTTPS/SMB зависає',
          causes: [
            'Проміжний транзитний канал або оптичний комутатор відкидає кадри VXLAN-GPO `1550B+` через обмеження MTU `1500B` (класичний MTU blackhole).'
          ],
          resolution: [
            'Виконайте `ping <remote-border-rloc> size 1600 df-bit` по транзитному шляху і збільште MTU до `>= 9100B` на кожному хопі транзиту — або перейдіть на **IP Transit**, якщо оператор обмежує MTU на рівні `1500B`.'
          ]
        },
        {
          symptom: 'Новий майданчик Fabric Site-C не бачить пули Site-A або Site-B через SD-Access Transit попри справний IGP underlay',
          causes: [
            'На TCPN (`Transit Control Plane Node`) відсутній ключ автентифікації / реєстрація EID для Border Site-C АБО Edge Site-C вказує на неправильний RLOC TCPN.'
          ],
          resolution: [
            'Виконайте `show lisp site` на обох TCPN, щоб перевірити, що сумаризований префікс Site-C має статус `yes` (зареєстровано).',
            'Перевірте доступність `UDP 4342` (керування LISP) між loopback Border Site-C та loopback TCPN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи зберігає Transit Control Plane Node (TCPN) кожен окремий маршрут `/32` кінцевих точок з усіх фабричних майданчиків?',
          a: 'B1-B2: Ні — він зберігає сумаризовані префікси IP-пулів, зіставлені з RLOC Border кожного майданчика, тримаючи глобальний масштаб компактним. Детальніше рівня Senior: Локальні Control-Plane Nodes сайтів зберігають хостові EID `/32` всередині свого майданчика. TCPN зіставляє лише `10.30.0.0/16 -> Site-B Borders`, забезпечуючи ієрархічне розвʼязання LISP для десятків кампусів без переповнення памʼяті площини керування.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка фізична причина №1 збоїв SD-Access Transit на каналах Carrier Ethernet або сторонніх WAN-лініях?',
          a: 'B1-B2: Недостатній MTU для передачі додаткових 50–70 байтів інкапсуляції VXLAN-GPO без фрагментації чи відкидання. Детальніше рівня Senior: Стандартні клієнтські кадри `1500B` стають `1550B` (зовнішній IPv4) або `1570B` (зовнішній IPv6) — плюс ще більше, якщо ввімкнено MACsec. Завжди перевіряйте проходження `size 1600 df-bit` по кожному хопу до впровадження SD-Access Transit або обирайте IP Transit.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли слід свідомо обирати **IP Transit** замість **SD-Access Transit**?',
          a: 'B1-B2: Щоразу при зʼєднанні через MPLS/Інтернет/SD-WAN, вимозі stateful-фаєрволів між сайтами або необхідності ізолювати домени відмов майданчиків. Детальніше рівня Senior: IP Transit використовує стандартні VRF-Lite/eBGP hand-off на MTU `1500B` і повністю розвʼязує площини керування сайтів — а SGT переносяться через non-CTS WAN за допомогою SXP v4/v5 або pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи може один майданчик HQ SD-Access одночасно брати участь І в SD-Access Transit, І в IP Transit?',
          a: 'B1-B2: Так — поширений гібридний дизайн використовує SD-Access Transit між близькими будівлями metro та IP Transit до глобальних філій/DC. Детальніше рівня Senior: HQ Border приєднується до TCPN для нативної inline-передачі SGT/VN між сусідніми будівлями, одночасно підтримуючи стандартний VRF-Lite eBGP IP Transit до хабів MPLS/SD-WAN та ядер Data Center.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оберіть архітектуру транзиту для регіонального підприємства з 4 майданчиків',
        objectives: [
          'Зіставити IP Transit проти SD-Access Transit з вимогами MTU, затримки та безпеки',
          'Перевірити ієрархічне розвʼязання префіксів через TCPN'
        ],
        steps: [
          'Матриця сайтів: HQ ↔ Building-2 (2 km dark fiber, 9100B MTU), HQ ↔ Branch-Berlin (MPLS 1500B MTU, потрібен фаєрвол), HQ ↔ Cloud-DC (Direct Connect). Призначте оптимальний тип Transit і транспорт SGT для кожного лінка.',
          'Простежте двоетапний пошук LISP для користувача HQ, який пінгує `10.30.22.15` у Building-2 через SD-Access Transit.',
          'Спроєктуйте резервування TCPN (кількість вузлів, розміщення, протокол underlay), щоб виключити єдину точку відмови транзиту.'
        ]
      }
    },
    {
      title: 'Tranzyt SD-Access Multi-Site: IP Transit vs SD-Access Transit z węzłami Transit CP',
      designBrief:
        'Połącz wiele geograficznie rozproszonych lokalizacji fabryk SD-Access, trafnie wybierając między **IP Transit** (uniwersalny BGP/VRF-Lite po dowolnym WAN, SGT wymaga SXP) a **SD-Access Transit** (end-to-end VXLAN-GPO + inline SGT + Transit Control Plane Node przez dark fiber / szybki metro Ethernet).',
      overview:
        'Gdy firma zarządza **wieloma lokalizacjami SD-Access Fabric** (np. HQ, Campus-B, Branch-C), komunikują się one przez **Transit** orkiestrowany w Catalyst Center. Wybór między **IP Transit** a **SD-Access Transit** zależy od trzech twardych realiów: (1) **podkładowego transportu WAN / MTU** (czy przepuści jumbo UDP 4789 VXLAN-GPO?), (2) **zachowania VN i SGT od końca do końca** oraz (3) **izolacji domen awarii** (usterka Transit Control Plane Node wpływa na wszystkie lokalizacje podłączone do SD-Access Transit!).',
      keyConcepts: [
        {
          term: 'IP Transit (uniwersalny L3 VRF-Lite / WAN)',
          detail: 'Lokalizacje kończą VXLAN-GPO na lokalnym **Fabric Border** i przekazują zwykłe pakiety IP per VN przez **eBGP VRF-Lite** po MPLS, SD-WAN, DMVPN lub dark fiber. **Zalety**: działa po **dowolnym WAN**, standardowe MTU `1500B`, pełna kontrola routingu/zapór między lokalizacjami, silna izolacja promienia rażenia. **Wady**: **usuwa inline SGT!** Zachowanie SGT wymaga **SXP v4/v5**, **pxGrid** albo sprzętu obsługującego CMD w całym WAN.'
        },
        {
          term: 'SD-Access Transit (nakładka fabryki end-to-end)',
          detail: 'Rozciąga **VXLAN-GPO + LISP** bezpośrednio od Border Site-A → Border Site-B po szybkim underlay IP (wymaga MTU `≥ 1550B+`, zazwyczaj **dark fiber / DWDM / metro L3**). Dedykowany **Transit Control Plane Node (TCPN)** agreguje zagregowane prefiksy pul IP lokalizacji (NIE trasy hostowe `/32`!). **Zachowuje VN + SGT inline natywnie** bez żadnego SXP!'
        },
        {
          term: 'Rola skalowania Transit Control Plane Node (TCPN)',
          detail: 'Kluczowe: TCPN **NIE przechowuje każdego laptopa `/32` ze wszystkich lokalizacji** — przechowuje **agregaty pul IP poziomu lokalizacji** wskazujące na RLOC Borderów każdego kampusu! Edge Site-A rozwiązuje `Site-B Pool -> Site-B Border` przez TCPN, tuneluje VXLAN-GPO przez tranzyt, a Border Site-B odnajduje dokładny lokalny Edge RLOC w Site-B.'
        }
      ],
      architectureDetails: [
        'Ograniczenia opóźnienia i zapory: **nigdy** nie rozciągaj **SD-Access Transit** przez transoceaniczne łącza MPLS/Internet o wysokim opóźnieniu ani między lokalizacjami wymagającymi **obowiązkowej stanowej zapory** między każdą parą budynków! SD-Access Transit zakłada zaufany underlay IP o niskim opóźnieniu i jumbo MTU bez pośredniego NAT/fragmentacji.',
        'Zasada redundancji TCPN: zawsze wdrażaj **co najmniej dwa dedykowane węzły Transit Control Plane Node (TCPN)** w rozproszonych geograficznie/elektrycznie rdzeniach (NIE obciążaj nimi małego przełącznika oddziałowego!). Utrata wszystkich TCPN blokuje *nowe* wyszukiwania prefiksów międzylokalizacyjnych.',
        'Czy lokalizacja może dołączyć do obu? TAK — kampus może używać **SD-Access Transit** między sąsiednimi budynkami po dark fiber (natywne SGT!) oraz jednocześnie **IP Transit** do globalnych oddziałów MPLS/SD-WAN i centrów danych.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie SD-Access Transit na łączu WAN ograniczonym do `1500B` IP MTU po cichu **fragmentuje lub odrzuca** ramki VXLAN-GPO `1550B` (duże ramki TLS/SMB zawieszają się, gdy małe pingi działają!). Zawsze weryfikuj **jumbo ping z flagą DF-bit (`>= 1550B` / `1600B`)** *przed* konfiguracją!'
      ],
      cliTitles: [
        'Weryfikacja ścieżki Jumbo MTU przed wdrożeniem SD-Access Transit (Simulated)',
        'Weryfikacja międzylokalizacyjnego rozwiązywania LISP w SD-Access Transit (Border Site-A) (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. Ping underlay `size 1600 df-bit` przechodzi w 100% (`2 ms` RTT), potwierdzając jumbo MTU w tranzycie. `show lisp site` na TCPN śledzi wyłącznie agregaty lokalizacji (`10.20.0.0/16`, `10.30.0.0/16`), a Border Site-A buforuje `10.30.0.0/16` wskazując Bordery Site-B z inline VN i SGT.',
      comparisonTable: {
        title: 'Porównanie architektoniczne IP Transit vs SD-Access Transit',
        headers: ['Kryterium', 'IP Transit', 'SD-Access Transit (z TCPN)'],
        rows: [
          ['**Propagacja SGT**', 'Tracona na łączu (wymaga SXP/pxGrid/CMD)', '**Natywny inline VXLAN-GPO** (zero SXP!)'],
          ['**Propagacja VN**', 'Hand-offy BGP VRF-Lite per VN', '**Natywny VNID wewnątrz VXLAN-GPO**'],
          ['**Wymagane MTU WAN**', 'Wystarcza standardowe `1500B`', '**Jumbo (`≥ 1550–1600B+`) obowiązkowe**'],
          ['**Kompatybilność z underlay**', 'Dowolny MPLS, SD-WAN, ISP, FW, NAT', 'Tylko dark fiber / metro L3 / zaufany rdzeń IP'],
          ['**Promień rażenia / sprzężenie**', 'Całkowicie odizolowany per lokalizacja', 'Wspólna płaszczyzna sterowania TCPN i LISP'],
          ['**Zapory między lokalizacjami**', 'Łatwe (natywny L3 hand-off)', 'Złożone (wymaga hairpinu / IP Transit)'],
          ['**Idealne wdrożenie**', 'Globalny WAN, MPLS, oddziały, DC', 'Pierścień metro / wielobudynkowy dark fiber']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po uruchomieniu SD-Access Transit między HQ a Campus-B małe pingi działają, a transfery HTTPS/SMB zawieszają się',
          causes: [
            'Pośrednie łącze tranzytowe lub przełącznik optyczny odrzuca ramki VXLAN-GPO `1550B+` przez limit MTU `1500B` (klasyczny MTU blackhole).'
          ],
          resolution: [
            'Uruchom `ping <remote-border-rloc> size 1600 df-bit` wzdłuż trasy tranzytowej i zwiększ MTU do `>= 9100B` na każdym przeskoku — lub przejdź na **IP Transit**, jeśli operator ogranicza MTU do `1500B`.'
          ]
        },
        {
          symptom: 'Nowa lokalizacja Fabric Site-C nie osiąga pul Site-A ani Site-B przez SD-Access Transit mimo zdrowego IGP underlay',
          causes: [
            'TCPN (`Transit Control Plane Node`) nie posiada klucza uwierzytelniania/rejestracji EID dla Bordera Site-C ALBO Edge Site-C wskazuje błędny RLOC TCPN.'
          ],
          resolution: [
            'Sprawdź `show lisp site` na obu TCPN, czy agregat prefiksu Site-C widnieje jako `yes` (zarejestrowany).',
            'Zweryfikuj osiągalność `UDP 4342` (sterowanie LISP) między adresami loopback Bordera Site-C a loopbackami TCPN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy Transit Control Plane Node (TCPN) przechowuje każdą pojedynczą trasę `/32` punktów końcowych ze wszystkich fabryk?',
          a: 'B1-B2: Nie — przechowuje zagregowane prefiksy pul IP przypisane do RLOC Borderów każdej lokalizacji, utrzymując kompaktową skalę globalną. Szczegół Senior: Lokalne Control-Plane Nodes lokalizacji przechowują hosty EID `/32` wewnątrz kampusu. TCPN mapuje wyłącznie `10.30.0.0/16 -> Site-B Borders`, umożliwiając hierarchiczne rozwiązywanie LISP między dziesiątkami kampusów bez przepełniania pamięci sterowania.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest fizyczna przyczyna nr 1 awarii SD-Access Transit na łączach Carrier Ethernet lub obcych sieciach WAN?',
          a: 'B1-B2: Zbyt małe MTU, które nie mieści dodatkowych 50–70 bajtów enkapsulacji VXLAN-GPO bez fragmentacji lub odrzucenia. Szczegół Senior: Standardowe ramki `1500B` rosną do `1550B` (zewnętrzny IPv4) lub `1570B` (zewnętrzny IPv6) — plus narzut MACsec, jeśli jest włączony. Zawsze potwierdź przejście `size 1600 df-bit` na każdym przeskoku przed uruchomieniem SD-Access Transit albo wybierz IP Transit.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy należy świadomie wybrać **IP Transit** zamiast **SD-Access Transit**?',
          a: 'B1-B2: Zawsze przy łączeniu przez MPLS/Internet/SD-WAN, wymuszaniu stanowych zapór między lokalizacjami lub izolacji domen awarii. Szczegół Senior: IP Transit opiera się na standardowych hand-offach VRF-Lite/eBGP z MTU `1500B` i całkowicie rozsprzęga płaszczyzny sterowania lokalizacji — tagi SGT przenosisz wtedy przez non-CTS WAN przez SXP v4/v5 lub pxGrid.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy jedna lokalizacja HQ SD-Access może uczestniczyć JEDNOCZEŚNIE w SD-Access Transit i IP Transit?',
          a: 'B1-B2: Tak — częsty projekt hybrydowy wykorzystuje SD-Access Transit między bliskimi budynkami metro oraz IP Transit do globalnych oddziałów/DC. Szczegół Senior: HQ Border dołącza do TCPN dla natywnej propagacji inline SGT/VN między sąsiednimi budynkami, prowadząc jednocześnie standardowy VRF-Lite eBGP IP Transit do hubów MPLS/SD-WAN i rdzeni Data Center.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wybierz architekturę tranzytu dla regionalnej firmy z 4 lokalizacjami',
        objectives: [
          'Dopasować IP Transit vs SD-Access Transit do wymagań MTU, opóźnienia i bezpieczeństwa',
          'Zweryfikować hierarchiczne rozwiązywanie prefiksów przez TCPN'
        ],
        steps: [
          'Macierz lokalizacji: HQ ↔ Building-2 (2 km dark fiber, 9100B MTU), HQ ↔ Branch-Berlin (MPLS 1500B MTU, wymagana zapora), HQ ↔ Cloud-DC (Direct Connect). Przypisz optymalny typ Transit i transport SGT dla każdego łącza.',
          'Prześledź dwuetapowe wyszukiwanie LISP dla użytkownika HQ pingującego `10.30.22.15` w Building-2 przez SD-Access Transit.',
          'Zaprojektuj redundancję TCPN (liczba węzłów, rozmieszczenie, protokół underlay) eliminującą pojedynczy punkt awarii tranzytu.'
        ]
      }
    }
  );

  // 18. sda5c4-border-dc-integration-aci-evpn
  regTopic(
    'cisco',
    'sda5c4-border-dc-integration-aci-evpn',
    {
      title: 'Інтеграція фабрик Data Center (ACI / NX-OS EVPN) із SD-Access Borders',
      designBrief:
        'Акуратно зʼєднайте кампусні фабрики Cisco SD-Access із фабриками Data Center (**Cisco ACI** або **NX-OS VXLAN EVPN**) через hand-off L3Out / Border Leaf — зберігаючи сегментацію VRF, суворо сумаризуючи маршрути та узгоджуючи політику SGT↔EPG без крихких L2-розтягнень!',
      overview:
        'Кампусний SD-Access (`LISP + VXLAN-GPO`) та фабрики Data Center (**Cisco ACI** або **NX-OS BGP EVPN**) є **окремими overlay-доменами** — **ніколи** не обʼєднуйте їхні площини керування та не розтягуйте сирі L2 VLAN між ними! Перевірений патерн інтеграції — чиста **маршрутизована демаркація Layer 3**: **SD-Access Border Node ↔ (опційний Fusion Firewall) ↔ ACI Border Leaf (L3Out) / EVPN Border Leaf**, з обміном **сумаризованих префіксів VRF-Lite eBGP** на кожен VN/VRF і трансляцією **кампусних SGT ↔ DC EPG/VRF** через **ISE** (`pxGrid`/SXP) або stateful-інспекцію NGFW.',
      keyConcepts: [
        {
          term: 'Ніколи не зливайте overlay-домени (правило L3-демаркації)',
          detail: 'Кампус оптимізований під **мобільність користувачів у роумінгу, 802.1X/ISE і динамічні `/32` кінцеві точки** (LISP + VXLAN-GPO). DC оптимізований під **серверні кластери, балансувальники й масштаб east-west bare-metal/K8s** (ACI/EVPN). Їхнє зʼєднання через **маршрутизований L3 VRF-Lite eBGP** локалізує BUM-шторми, STP і помилки площини керування строго всередині кожного домену.'
        },
        {
          term: 'Зіставлення ACI L3Out / EVPN Border Leaf',
          detail: 'Кожен SD-Access VN (`CORP_VN`, `PCI_VN`, `OT_VN`) відображається на відповідний **ACI VRF** (через виділений підінтерфейс **L3Out**) або **NX-OS EVPN L3 VRF** на Border Leaves — опційно розділений **міжмережевим екраном Data Center**, який застосовує інспекцію контрактів між користувацькими VN кампусу та рівнями додатків DC.'
        },
        {
          term: 'Трансляція політик: SGT ↔ ACI EPG (`pcTag`)',
          detail: 'За допомогою **інтеграції ISE–ACI** (або SXP/pxGrid на фаєрволі DC) кампусні SGT (`Employees`, `Contractors`) відображаються безпосередньо в **ACI External EPG / контракти `pcTag`**, дозволяючи командам DC надавати `Employees -> ERP_App_EPG: HTTPS` без жорсткого прописування кампусних IP-пулів, що змінюються між філіями!'
        }
      ],
      architectureDetails: [
        'Контракт сумаризації маршрутів: кампусні Borders передають **агреговані сумаризації майданчиків** (`10.20.0.0/16`) у DC L3Out. DC Border Leaves передають назад **агреговані супермережі додатків DC** (`10.100.0.0/16`, а НЕ тисячі `/32` K8s pod або хостових маршрутів vMotion!) до кампусних Internal/Anywhere Borders.',
        'Застереження для ACI Common-VRF / Shared Services: якщо ACI розміщує спільні сервіси (`DNS/AD/NTP`) усередині **Shared Tenant (`common`)**, переконайтеся, що область дії контрактів L3Out **vzAny / contract scope** відповідає точним кампусним підмережам І зворотні маршрути запобігають ненавмисному між-VRF транзиту (`CORP → ACI common → GUEST`).',
        'Передумова та попередження про ризик: увімкнення **прямого VXLAN/L2 DCI** між кампусними комутаторами та ліфами DC поширює широкомовні шторми, ARP-флуд і конфлікти мобільності LISP/EVPN на обидві будівлі! Завжди наполягайте на L3 маршрутизованій демаркації.',
        'Детермінований відкат: спочатку розгорніть новий піринг eBGP DC L3Out / EVPN Border Leaf у тестовому VRF (`LAB_VN`) із суворими фільтрами `maximum-prefix` та `route-map`; перевірте контракти ACI і лічильники хітів перед перемиканням трафіку `CORP_VN` зі старих лінків ядра.'
      ],
      cliTitles: [
        'SD-Access Border ↔ NX-OS VXLAN EVPN Border Leaf Hand-Off (Simulated)',
        'Перевірка міжфабричного сумаризованого eBGP та доступності ACI/EVPN (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. SD-Access Border (`AS 65001`) чисто пірингується через L3 VRF-Lite eBGP із NX-OS EVPN Border Leaf (`AS 65200`), обмінюючись `42` сумаризованими префіксами DC (нуль шуму `/32` подів/хостів!) усередині `CORP_VN` із повним розділенням доменів відмов.',
      comparisonTable: {
        title: 'Порівняння інтеграції Campus SD-Access ↔ Data Center',
        headers: ['Тип фабрики DC', 'Протокол демаркації', 'Трансляція політик', 'Антипатерн, якого слід уникати'],
        rows: [
          ['**Cisco ACI**', 'eBGP VRF-Lite до **ACI L3Out**', 'Інтеграція ISE–ACI (SGT ↔ EPG/ExtEPG) або NGFW', 'Розтягнення L2 EPG bridge domains у кампус'],
          ['**NX-OS VXLAN EVPN**', 'eBGP VRF-Lite до **Border Leaf**', 'DC NGFW через pxGrid/SXP (або inline за підтримки SKU)', 'Прямий витік EVPN Type-2 `/32` у кампусний LISP'],
          ['**Застарілий 3-рівневий DC**', 'eBGP VRF-Lite через Fusion/FW', 'Статична карта SGT підмереж + pxGrid NGFW', 'Плоский VLAN-транк у ядро кампусу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кампусний `CORP_VN` вивчає префікси DC через ACI L3Out, але трафік до ACI `App_EPG` тихо відкидається всередині ACI',
          causes: [
            'Відсутній **контракт ACI** між External EPG кампусного L3Out та `App_EPG`, АБО не налаштовано класифікацію `External Subnets for External EPG` (`0.0.0.0/0` / `10.20.0.0/16`)!'
          ],
          resolution: [
            'Перевірте точний збіг `prefix` у класифікації ACI L3Out ExtEPG і перегляньте лічильники відкидань контрактів APIC (`show zoning-rule` / ACI Endpoint Tracker).',
            'Підтвердіть, що **жодна дубльована/перекрита підмережа** не збігається з двома конкуруючими ExtEPG в одному VRF.'
          ]
        },
        {
          symptom: 'CPU SD-Access Border різко зростає після зʼєднання з NX-OS EVPN Border Leaf',
          causes: [
            'EVPN Border Leaf випадково експортував тисячі хостових маршрутів `/32` **Type-2 MAC-IP** замість сумаризованих агрегатів **Type-5 IP Prefix**!'
          ],
          resolution: [
            'Негайно обмежте вихідний `prefix-list` на NX-OS EVPN строго сумаризованими DC-префіксами `/16`–`/24` (`le 24`) і встановіть `maximum-prefix` на SD-Access Border.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НІКОЛИ не слід розтягувати L2 VLAN або напряму зливати overlay VXLAN між SD-Access та ACI/EVPN?',
          a: 'B1-B2: Збереження маршрутизованої L3-демаркації ізолює збої, запобігає широкомовним штормам і дозволяє кожній фабриці розвиватися незалежно. Детальніше рівня Senior: SD-Access застосовує LISP+VXLAN-GPO, оптимізований під роумінг користувачів і 802.1X, тоді як ACI/EVPN застосовує MP-BGP EVPN або COOP, оптимізований під обчислення в DC. Їхнє зʼєднання через маршрутизований eBGP VRF-Lite (плюс опційний NGFW) не допускає перетину багів площини керування або BUM-флуду між доменами.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому NX-OS EVPN Border Leaf повинен відфільтровувати хостові маршрути Type-2 `/32` перед експортом у SD-Access Border?',
          a: 'B1-B2: Експорт тисяч `/32` серверів/VM переповнює кампусні таблиці LISP і спричиняє постійний шум під час vMotion. Детальніше рівня Senior: Оголошуйте на межі Campus-to-DC лише сумаризовані маршрути IP Prefix (Type-5 / агрегати `/16`–`/24`) — пошук точного розташування хоста DC-фабрика виконує самостійно всередині.',
          difficulty: 'Senior'
        },
        {
          q: 'Які дві найпоширеніші причини тихого відкидання трафіку всередині Cisco ACI, навіть коли SD-Access Border бачить коректні маршрути eBGP?',
          a: 'B1-B2: Відсутній контракт ACI, що дозволяє потік, або відсутня класифікація підмережі на External EPG інтерфейсу L3Out. Детальніше рівня Senior: ACI працює за принципом whitelist між EPG (якщо `vzAny` не дозволяє). Навіть за справних маршрутів eBGP некласифікований кампусний префікс джерела (промах `pcTag`) або відсутній контракт provider/consumer тихо відкидає пакети в ASIC ліфа.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ролі користувачів кампусу (`Employees`, `Contractors`) можуть залишатися значущими всередині Cisco ACI без переписування контрактів для кожної нової підмережі філії?',
          a: 'B1-B2: Інтегруйте ISE з ACI (через pxGrid/SXP), щоб SGT динамічно відображалися на EPG/контракти ACI. Детальніше рівня Senior: ISE передає контекст ідентичності `{IP -> SGT}` в ACI або проміжний NGFW, зберігаючи єдині визначення ролей кампусу для всіх філій, поки команди DC нативно керують контрактами рівнів додатків.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спроєктуйте чисту L3Out-демаркацію між SD-Access і Cisco ACI / EVPN',
        objectives: [
          'Зіставити 3 кампусні VN із DC VRF та суворо сумаризувати маршрути',
          'Транслювати 3 кампусні SGT у контракти DC без L2-розтягнення'
        ],
        steps: [
          'Намалюйте hand-off `CORP_VN`, `PCI_VN` і `OT_VN` від подвійних SD-Access Borders → HA NGFW → ACI Border Leaves (`L3Out`) або NX-OS EVPN Border Leaves.',
          'Укажіть точні сумаризації префіксів (`10.20.0.0/16` на північ, `10.100.0.0/16` на південь) і перевірте блокування маршрутів Type-2 `/32`.',
          'Зіставте SGT `Employees`, `Contractors` і `IT_Admins` із контрактами `Web_EPG` та `DB_EPG` через ISE/NGFW.'
        ]
      }
    },
    {
      title: 'Integracja fabryk Data Center (ACI / NX-OS EVPN) z węzłami SD-Access Border',
      designBrief:
        'Połącz kampusowe fabryki Cisco SD-Access z fabrykami Data Center (**Cisco ACI** lub **NX-OS VXLAN EVPN**) przez hand-offy L3Out / Border Leaf — zachowując segmentację VRF, rygorystycznie sumaryzując trasy i dopasowując polityki SGT↔EPG bez kruchych rozciągnięć L2!',
      overview:
        'Kampusowy SD-Access (`LISP + VXLAN-GPO`) oraz fabryki Data Center (**Cisco ACI** lub **NX-OS BGP EVPN**) to **odrębne domeny overlay** — **nigdy** nie łącz ich płaszczyzn sterowania ani nie rozciągaj surowych VLAN-ów L2 między nimi! Sprawdzonym wzorcem integracji jest czysta **demarkacja routowana Layer 3**: **SD-Access Border Node ↔ (opcjonalny Fusion Firewall) ↔ ACI Border Leaf (L3Out) / EVPN Border Leaf**, z wymianą **zagregowanych prefiksów VRF-Lite eBGP** per VN/VRF i tłumaczeniem **kampusowych SGT ↔ DC EPG/VRF** przez **ISE** (`pxGrid`/SXP) albo stanową inspekcję NGFW.',
      keyConcepts: [
        {
          term: 'Nigdy nie łącz overlayów (zasada demarkacji L3)',
          detail: 'Kampus jest zoptymalizowany pod **mobilność użytkowników w roamingu, 802.1X/ISE i dynamiczne endpointy `/32`** (LISP + VXLAN-GPO). DC optymalizuje **klastry serwerów, load balancery i skalę east-west bare-metal/K8s** (ACI/EVPN). Połączenie ich przez **routowany L3 VRF-Lite eBGP** zamyka burze BUM, STP i błędy płaszczyzny sterowania ściśle wewnątrz każdej domeny.'
        },
        {
          term: 'Mapowanie ACI L3Out / EVPN Border Leaf',
          detail: 'Każdy SD-Access VN (`CORP_VN`, `PCI_VN`, `OT_VN`) mapuje się na odpowiadający **ACI VRF** (przez dedykowany podinterfejs **L3Out**) albo **NX-OS EVPN L3 VRF** na Border Leaves — opcjonalnie rozdzielony **zaporą Data Center** wymuszającą inspekcję kontraktów między VN użytkowników kampusu a warstwami aplikacji DC.'
        },
        {
          term: 'Tłumaczenie polityki: SGT ↔ ACI EPG (`pcTag`)',
          detail: 'Dzięki **integracji ISE–ACI** (lub SXP/pxGrid na zaporze DC) kampusowe SGT (`Employees`, `Contractors`) mapują się bezpośrednio na **ACI External EPG / kontrakty `pcTag`**, pozwalając zespołom DC przyznawać `Employees -> ERP_App_EPG: HTTPS` bez wpisywania na sztywno zmiennych pul IP oddziałów!'
        }
      ],
      architectureDetails: [
        'Kontrakt sumaryzacji tras: kampusowe Bordery wysyłają **zagregowane podsumowania lokalizacji** (`10.20.0.0/16`) do DC L3Out. DC Border Leaves odsyłają **zagregowane supersieci aplikacji DC** (`10.100.0.0/16`, a NIE tysiące tras `/32` podów K8s ani tras vMotion!) z powrotem do kampusowych Internal/Anywhere Borders.',
        'Przestroga dla ACI Common-VRF / Shared Services: jeśli ACI hostuje usługi wspólne (`DNS/AD/NTP`) w **Shared Tenant (`common`)**, upewnij się, że zakres kontraktów L3Out **vzAny / contract scope** odpowiada dokładnym podsieciom kampusu ORAZ trasy powrotne blokują niezamierzony tranzyt między-VRF (`CORP → ACI common → GUEST`).',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie **bezpośredniego VXLAN/L2 DCI** między przełącznikami kampusu a leafami DC rozprzestrzenia burze broadcastowe, zalewanie ARP i konflikty mobilności LISP/EVPN na oba budynki! Zawsze wymagaj demarkacji routowanej L3.',
        'Deterministyczne wycofanie: najpierw przetestuj nowe peerowanie eBGP DC L3Out / EVPN Border Leaf w testowym VRF (`LAB_VN`) ze ścisłymi filtrami `maximum-prefix` i `route-map`; sprawdź kontrakty ACI i liczniki trafień przed przeniesieniem ruchu `CORP_VN` ze starych łączy rdzenia.'
      ],
      cliTitles: [
        'SD-Access Border ↔ NX-OS VXLAN EVPN Border Leaf Hand-Off (Simulated)',
        'Weryfikacja międzyfabrycznego zagregowanego eBGP i osiągalności ACI/EVPN (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. SD-Access Border (`AS 65001`) peeruje czysto przez L3 VRF-Lite eBGP z NX-OS EVPN Border Leaf (`AS 65200`), wymieniając `42` zagregowane prefiksy DC (zero szumu `/32` podów/hostów!) wewnątrz `CORP_VN` z pełną separacją domen awarii.',
      comparisonTable: {
        title: 'Porównanie integracji Campus SD-Access ↔ Data Center',
        headers: ['Typ fabryki DC', 'Protokół demarkacji', 'Tłumaczenie polityki', 'Antywzorzec, którego należy unikać'],
        rows: [
          ['**Cisco ACI**', 'eBGP VRF-Lite do **ACI L3Out**', 'Integracja ISE–ACI (SGT ↔ EPG/ExtEPG) lub NGFW', 'Rozciąganie domen L2 EPG bridge domain do kampusu'],
          ['**NX-OS VXLAN EVPN**', 'eBGP VRF-Lite do **Border Leaf**', 'DC NGFW przez pxGrid/SXP (lub inline dla wspieranych SKU)', 'Bezpośredni wyciek EVPN Type-2 `/32` do kampusowego LISP'],
          ['**Starsze DC 3-warstwowe**', 'eBGP VRF-Lite przez Fusion/FW', 'Statyczna mapa podsieci SGT + pxGrid NGFW', 'Płaski trunk VLAN do rdzenia kampusu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kampusowy `CORP_VN` uczy się prefiksów DC przez ACI L3Out, lecz ruch do ACI `App_EPG` jest po cichu odrzucany wewnątrz ACI',
          causes: [
            'Brak **kontraktu ACI** między External EPG kampusowego L3Out a `App_EPG` ALBO brak klasyfikacji `External Subnets for External EPG` (`0.0.0.0/0` / `10.20.0.0/16`)!'
          ],
          resolution: [
            'Zweryfikuj dokładne dopasowanie `prefix` w klasyfikacji ACI L3Out ExtEPG i sprawdź liczniki odrzuceń kontraktów APIC (`show zoning-rule` / ACI Endpoint Tracker).',
            'Potwierdź, że **żadna powielona/nakładająca się podsieć** nie pasuje do dwóch konkurujących ExtEPG w tym samym VRF.'
          ]
        },
        {
          symptom: 'CPU przełącznika SD-Access Border gwałtownie rośnie po połączeniu z NX-OS EVPN Border Leaf',
          causes: [
            'EVPN Border Leaf przypadkowo wyeksportował tysiące tras hostowych `/32` **Type-2 MAC-IP** zamiast zagregowanych tras **Type-5 IP Prefix**!'
          ],
          resolution: [
            'Natychmiast ogranicz wyjściową `prefix-list` na NX-OS EVPN ściśle do zagregowanych prefiksów DC `/16`–`/24` (`le 24`) i ustaw `maximum-prefix` na SD-Access Border.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie należy rozciągać VLAN-u L2 ani łączyć bezpośrednio overlayów VXLAN między SD-Access a ACI/EVPN?',
          a: 'B1-B2: Utrzymanie demarkacji routowanej L3 izoluje awarie, zapobiega burzom broadcastowym i pozwala każdej fabryce rozwijać się niezależnie. Szczegół Senior: SD-Access używa LISP+VXLAN-GPO zoptymalizowanego pod roaming użytkowników i 802.1X, podczas gdy ACI/EVPN stosuje MP-BGP EVPN lub COOP zoptymalizowane pod zasoby obliczeniowe DC. Zakończenie obu w routowanym hand-offie eBGP VRF-Lite (plus opcjonalnie NGFW) blokuje przenikanie błędów płaszczyzny sterowania i ruchu BUM między domenami.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego NX-OS EVPN Border Leaf musi odfiltrowywać trasy hostowe Type-2 `/32` przed eksportem do SD-Access Border?',
          a: 'B1-B2: Eksport tysięcy tras `/32` serwerów/VM zalewa kampusowe tabele LISP i wywołuje stały churn podczas vMotion. Szczegół Senior: Na granicy Campus-to-DC rozgłaszaj wyłącznie zagregowane trasy IP Prefix (Type-5 / agregaty `/16`–`/24`) — fabryka DC sama rozwiązuje dokładną lokalizację hostów wewnątrz.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie dwie najczęstsze przyczyny powodują ciche odrzucanie ruchu wewnątrz Cisco ACI, nawet gdy SD-Access Border widzi poprawne trasy eBGP?',
          a: 'B1-B2: Brak kontraktu ACI zezwalającego na przepływ albo brak klasyfikacji podsieci na External EPG w L3Out. Szczegół Senior: ACI działa w modelu białej listy między EPG (chyba że `vzAny` zezwala). Nawet przy zdrowych trasach eBGP niesklasyfikowany źródłowy prefiks kampusu (brak `pcTag`) lub brak kontraktu provider/consumer po cichu odrzuca pakiety w ASIC leafa.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak role użytkowników kampusu (`Employees`, `Contractors`) mogą pozostać użyteczne wewnątrz Cisco ACI bez przepisywania kontraktów dla każdej nowej podsieci oddziału?',
          a: 'B1-B2: Zintegruj ISE z ACI (przez pxGrid/SXP), aby SGT dynamicznie mapowały się na EPG/kontrakty ACI. Szczegół Senior: ISE przekazuje kontekst tożsamości `{IP -> SGT}` do ACI lub pośredniczącego NGFW, zachowując spójne definicje ról kampusowych między oddziałami, podczas gdy zespoły DC zarządzają kontraktami warstw aplikacji natywnie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zaprojektuj czystą demarkację L3Out między SD-Access a Cisco ACI / EVPN',
        objectives: [
          'Zmapować 3 kampusowe VN na VRF-y DC i ściśle zagregować trasy',
          'Przetłumaczyć 3 kampusowe SGT na kontrakty DC bez rozciągania L2'
        ],
        steps: [
          'Narysuj hand-offy `CORP_VN`, `PCI_VN` oraz `OT_VN` z podwójnych SD-Access Borders → HA NGFW → ACI Border Leaves (`L3Out`) lub NX-OS EVPN Border Leaves.',
          'Określ dokładne agregaty prefiksów (`10.20.0.0/16` na północ, `10.100.0.0/16` na południe) i potwierdź blokowanie tras Type-2 `/32`.',
          'Przypisz SGT `Employees`, `Contractors` i `IT_Admins` do kontraktów `Web_EPG` i `DB_EPG` przez ISE/NGFW.'
        ]
      }
    }
  );

  // 19. sda5c4-border-wan-sdwan-segmentation
  regTopic(
    'cisco',
    'sda5c4-border-wan-sdwan-segmentation',
    {
      title: 'Інтеграція SD-Access + WAN / SD-WAN Border: наскрізне збереження сегментації',
      designBrief:
        'Зʼєднайте кампуси та філії SD-Access через **Cisco Catalyst SD-WAN** (або сторонній SD-WAN) із **наскрізним збереженням сегментації VN/VPN**, **поширенням inline SGT** (або SXP/pxGrid) та **Application-Aware Routing (AAR)** — уникаючи подвійного NAT, петель редистрибуції маршрутів та фрагментації MTU.',
      overview:
        'Сучасні підприємства поєднують **SD-Access** (кампусну/філіальну LAN-фабрику) із **Catalyst SD-WAN** (транспортний WAN overlay поверх MPLS/DIA/5G). Чиста інтеграція означає, що **кожен SD-Access VN відображається 1:1 на відповідний SD-WAN Service VPN** (наприклад, `CORP_VN ↔ VPN 10`, `GUEST_VN ↔ VPN 20`, `OT_VN ↔ VPN 30`) — зберігаючи **макросегментацію недоторканою по всіх філіях світу**! На маршрутизаторах Cisco **Catalyst 8000 / ISR** SD-WAN Edge з IOS XE **SGT можуть подорожувати inline всередині заголовків IPsec/SD-WAN** (або через **SXP v4/v5** при проходженні сторонніх пристроїв SD-WAN).',
      keyConcepts: [
        {
          term: 'Відображення 1:1 VN ↔ SD-WAN Service VPN',
          detail: 'SD-Access Border передає кожен VN через **L3 VRF-Lite eBGP** на відповідний **Service VPN (`vrf`)** сусіднього маршрутизатора SD-WAN Edge. SD-WAN оголошує ці сумаризовані пули в **OMP (Overlay Management Protocol)** усередині відповідного VPN ID — тож трафік `GUEST_VN` залишається ізольованим у `VPN 20` аж до регіонального DMZ або хмарного SSE (`Zscaler`/`Umbrella`).'
        },
        {
          term: 'Наскрізне збереження SGT через SD-WAN',
          detail: 'З **інтеграцією Cisco Catalyst SD-WAN + TrustSec** (Cisco-to-Cisco **Inline SGT в SD-WAN IPsec**) Border передає **CMD** (або SXP) на Catalyst 8000 Edge, який **вбудовує 16-бітний SGT нативно всередину зашифрованого заголовка IPsec/SD-WAN** через DIA/MPLS — і декодує його на віддаленому HQ Border! Для не-Cisco SD-WAN використовуйте **SXP v4/v5** або **pxGrid** на фаєрволах хаба.'
        },
        {
          term: 'Запобігання петлям взаємної редистрибуції (eBGP ↔ OMP)',
          detail: 'На **майданчиках HQ із двома маршрутизаторами** (2 Border × 2 SD-WAN Edge) **взаємна редистрибуція OMP ↔ BGP** створює класичні петлі маршрутизації, якщо **тегування OMP / BGP `SoO` (Site-of-Origin) / фільтрація AS-Path** не позначають префікси, згенеровані локальним майданчиком, щоб вони не поверталися назад через WAN!'
        }
      ],
      architectureDetails: [
        'Математика MTU подвійної інкапсуляції IPsec + VXLAN: всередині SD-Access кампусні пакети мають `50B` VXLAN-GPO; після декапсуляції на hand-off до SD-WAN останній додає **оверхед IPsec/NAT-T/ESP (`~60–90B` + додатково при inline SGT/TLS!)** поверх `1500B` ISP DIA! Налаштуйте **TCP MSS clamping (`ip tcp adjust-mss 1360`–`1380`)** на сервісному/тунельному інтерфейсі SD-WAN для запобігання тихому зависанню SaaS/TLS.',
        'Застереження щодо прямого виходу в Інтернет (DIA): якщо `GUEST_VN (VPN 20)` виходить напряму в Інтернет на локальному SD-WAN Edge із **NAT**, переконайтеся, що SaaS-трафік `CORP_VN (VPN 10)` зберігає потрібну ідентичність/заголовки SSE (наприклад, GRE/IPsec тунель до Cloud SSE), а не витікає напряму в сирий DIA.',
        'Передумова та попередження про ризик: зміна **редистрибуції BGP-to-OMP** на активному HQ з двома SD-WAN Edge без `Site-of-Origin` / `OMP route tag` може миттєво відбити кампусні сумаризації назад в OMP і викликати коливання маршрутів на кожній віддаленій філії!',
        'Детермінований відкат: тримайте архів знімків **централізованої політики керування** SD-WAN та `route-map` на Border до онбордингу нового мапінгу VN/VPN; відкріпіть новий `VPN` service route-map у разі петель або blackhole.'
      ],
      cliTitles: [
        'SD-Access Border ↔ Catalyst 8000 SD-WAN Edge — VRF-to-VPN + Inline CMD + SoO (Simulated)',
        'Перевірка мапінгу маршрутів OMP ↔ BGP і лічильників Inline SGT на SD-WAN Edge (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `CORP_VN` відображається 1:1 на SD-WAN `VPN 10`, `soo 65300:10` блокує рефлексію маршрутів на HQ із двома Edge, `adjust-mss 1360` запобігає фрагментації ISP DIA, а `show cts interface` підтверджує вхід inline-тегів SGT у зашифрований тунель SD-WAN.',
      comparisonTable: {
        title: 'Патерни інтеграції SD-Access + SD-WAN',
        headers: ['Патерн', 'Збереження VN', 'Збереження SGT', 'Найкращий сценарій'],
        rows: [
          ['**SDA Border ↔ Cisco Catalyst SD-WAN**', '1:1 (`VN ↔ Service VPN`)', '**Нативний inline SGT в IPsec** (або SXP)', 'Стандартний корпоративний WAN на базі Cisco'],
          ['**SDA Border ↔ сторонній SD-WAN (наприклад, Fortinet/SilverPeak)**', '1:1 (`VRF-Lite ↔ VRF`)', 'Немає inline CMD → **SXP/pxGrid** до FW хаба', 'Мультивендорні мережі SD-WAN'],
          ['**SD-Access Embedded Branch** (малий сайт)', 'Інтеграція в одному корпусі', 'Нативний локальний + IPsec SGT', 'Невеликі філії 20–100 користувачів (звіряйте SKU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі віддалених філій бачать сервери HQ через MPLS SD-WAN, але маршрути осцилюють кожні 30 секунд на HQ із двома Edge',
          causes: [
            'Відсутній **OMP tag / BGP `Site-of-Origin (SoO)`** під час взаємної редистрибуції між eBGP (Border) і OMP (SD-WAN Edge).'
          ],
          resolution: [
            'Застосуйте унікальний `soo <ASN>:<SITE_ID>` і відповідні політики OMP `route-tag` однаково на **обох** HQ SD-WAN Edge, щоб вивчені локальні префікси ніколи не редистрибутувалися назад у вихідний майданчик.'
          ]
        },
        {
          symptom: 'Сесії Office 365 / HTTPS у філії зависають після перенесення трафіку на SD-WAN DIA, хоча пінги проходять',
          causes: [
            'Оверхед SD-WAN IPsec/NAT-T (~60–90B) перевищив ISP MTU `1500B`, а пакети ICMP Path MTU Discovery були відкинуті.'
          ],
          resolution: [
            'Застосуйте `ip tcp adjust-mss 1360` (перевірте точний оверхед при стекуванні IPv6 або GRE до SSE!) на сервісному/тунельному інтерфейсі SD-WAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Virtual Networks зберігаються наскрізно при зʼєднанні кампусів SD-Access через Catalyst SD-WAN?',
          a: 'B1-B2: Кожен SD-Access VN відображається 1:1 через L3 VRF-Lite eBGP на відповідний SD-WAN Service VPN (наприклад, `CORP_VN ↔ VPN 10`). Детальніше рівня Senior: SD-WAN переносить мітки VPN нативно всередині IPsec/OMP overlay, запобігаючи змішуванню маршрутів між VN на транспортах MPLS/DIA/5G та дозволяючи окремі політики виходу для кожного VPN (наприклад, DIA breakout для `GUEST` проти hub/SSE для `CORP`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на майданчиках HQ із двома маршрутизаторами часто виникають петлі маршрутизації між SD-Access Border і SD-WAN Edge?',
          a: 'B1-B2: Взаємна редистрибуція між eBGP і OMP відбиває префікси назад у той самий майданчик, якщо не позначити їх `SoO` або тегами OMP. Детальніше рівня Senior: Edge-1 вивчає HQ `10.20.0.0/16` через eBGP → оголошує в OMP → Edge-2 вивчає його з OMP → редистрибутує назад в eBGP до Border! Застосування **BGP `Site-of-Origin (SoO)`** і **OMP route-tags** детерміновано розриває петлю рефлексії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи можуть SGT проходити через зашифрований IPsec-тунель Cisco Catalyst SD-WAN без розгортання SXP на кожній філії?',
          a: 'B1-B2: Так — Cisco Catalyst SD-WAN підтримує передачу inline SGT усередині заголовків IPsec між сумісними маршрутизаторами Cisco SD-WAN Edge. Детальніше рівня Senior: При інтеграції зі сторонніми вендорами SD-WAN, які зрізають Cisco CMD (`0x8909`), повертайтеся до позасмугових потоків SXP v4/v5 або pxGrid на фаєрволах хаба/ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `ip tcp adjust-mss 1360` часто є обовʼязковим на hand-off SD-Access-to-SD-WAN?',
          a: 'B1-B2: Інтернет-канали ISP обмежують MTU на `1500B`, а інкапсуляція IPsec/NAT-T/inline-SGT зʼїдає ~60–90+ байтів. Детальніше рівня Senior: Без обмеження MSS (і коли фаєрволи відкидають ICMP Fragmentation Needed) великі кадри TLS ServerHello/SMB тихо потрапляють у blackhole, поки малі ICMP-пінги проходять чисто.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План наскрізної інтеграції SD-Access + Catalyst SD-WAN',
        objectives: [
          'Зіставити 4 VN із SD-WAN Service VPN із захистом від петель',
          'Розрахувати ISP IPsec MTU та TCP MSS clamping'
        ],
        steps: [
          'Створіть таблицю відповідностей: `CORP_VN (VPN 10)`, `GUEST_VN (VPN 20)`, `OT_VN (VPN 30)`, `PCI_VN (VPN 40)`, вказавши політику виходу DIA проти Hub проти SSE для кожного VPN.',
          'Додайте `soo 65300:10` і `adjust-mss 1360` до hand-off BGP↔OMP на HQ із двома Edge та поясніть, чому префікси HQ-Border не можуть повернутися через Edge-2.',
          'Порівняйте inline IPsec SGT проти SXP v5, коли одна європейська придбана філія використовує не-Cisco SD-WAN.'
        ]
      }
    },
    {
      title: 'Integracja SD-Access + WAN / SD-WAN Border: zachowanie segmentacji end-to-end',
      designBrief:
        'Połącz kampusy i oddziały SD-Access przez **Cisco Catalyst SD-WAN** (lub SD-WAN innego dostawcy) z **zachowaniem segmentacji VN/VPN od końca do końca**, **propagacją inline SGT** (lub SXP/pxGrid) oraz **Application-Aware Routing (AAR)** — unikając podwójnego NAT, pętli redystrybucji i fragmentacji MTU.',
      overview:
        'Nowoczesne przedsiębiorstwa łączą **SD-Access** (fabrykę LAN kampusu/oddziału) z **Catalyst SD-WAN** (nakładką WAN nad MPLS/DIA/5G). Spójna integracja oznacza, że **każdy SD-Access VN mapuje się 1:1 na pasujący SD-WAN Service VPN** (np. `CORP_VN ↔ VPN 10`, `GUEST_VN ↔ VPN 20`, `OT_VN ↔ VPN 30`), utrzymując **nienaruszoną makrosegmentację w każdym oddziale na świecie**! Na routerach Cisco **Catalyst 8000 / ISR** SD-WAN Edge z IOS XE **tagi SGT mogą podróżować inline w nagłówkach IPsec/SD-WAN** (albo przez **SXP v4/v5** przy przejściu przez urządzenia SD-WAN firm trzecich).',
      keyConcepts: [
        {
          term: 'Mapowanie 1:1 VN ↔ SD-WAN Service VPN',
          detail: 'SD-Access Border przekazuje każdy VN przez **L3 VRF-Lite eBGP** do odpowiadającego **Service VPN (`vrf`)** sąsiedniego routera SD-WAN Edge. SD-WAN ogłasza te zagregowane pule w **OMP (Overlay Management Protocol)** wewnątrz właściwego VPN ID — dzięki czemu ruch `GUEST_VN` pozostaje odizolowany w `VPN 20` aż do regionalnego DMZ lub chmurowego SSE (`Zscaler`/`Umbrella`).'
        },
        {
          term: 'Zachowanie SGT od końca do końca przez SD-WAN',
          detail: 'Dzięki **integracji Cisco Catalyst SD-WAN + TrustSec** (Cisco-to-Cisco **Inline SGT w SD-WAN IPsec**) Border przekazuje **CMD** (lub SXP) do Catalyst 8000 Edge, który **osadza 16-bitowy SGT natywnie w zaszyfrowanym nagłówku IPsec/SD-WAN** przez DIA/MPLS — i odkodowuje go na zdalnym HQ Border! Dla SD-WAN firm trzecich użyj **SXP v4/v5** lub **pxGrid** na zaporach huba.'
        },
        {
          term: 'Zapobieganie pętlom wzajemnej redystrybucji (eBGP ↔ OMP)',
          detail: 'W **lokalizacjach HQ z dwoma routerami** (2 Bordery × 2 SD-WAN Edge) **wzajemna redystrybucja OMP ↔ BGP** tworzy klasyczne pętle routingu, jeśli **tagowanie OMP / BGP `SoO` (Site-of-Origin) / filtrowanie AS-Path** nie oznacza prefiksów wygenerowanych przez lokalną stronę, aby nie wracały przez WAN!'
        }
      ],
      architectureDetails: [
        'Matematyka MTU podwójnej enkapsulacji IPsec + VXLAN: wewnątrz SD-Access pakiety mają `50B` VXLAN-GPO; po dekapsulacji na hand-offie do SD-WAN dokładany jest **narzut IPsec/NAT-T/ESP (`~60–90B` + extra dla inline SGT/TLS!)** na `1500B` ISP DIA! Skonfiguruj **TCP MSS clamping (`ip tcp adjust-mss 1360`–`1380`)** na interfejsie serwisowym/tunelowym SD-WAN, aby zapobiec cichym zawieszeniom SaaS/TLS.',
        'Uwaga dotycząca bezpośredniego wyjścia do Internetu (DIA): jeśli `GUEST_VN (VPN 20)` wychodzi lokalnie do Internetu przez **NAT** na SD-WAN Edge, upewnij się, że ruch SaaS w `CORP_VN (VPN 10)` zachowuje wymaganą tożsamość/nagłówki SSE (np. tunel GRE/IPsec do Cloud SSE), zamiast wyciekać surowym DIA.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana **redystrybucji BGP-to-OMP** w działającym HQ z dwoma SD-WAN Edge bez `Site-of-Origin` / `OMP route tag` może natychmiast odbić agregaty kampusu z powrotem do OMP i wywołać oscylacje tras w każdym zdalnym oddziale!',
        'Deterministyczne wycofanie: przechowuj migawki **centralnej polityki sterowania** SD-WAN i `route-map` na Borderze przed wdrożeniem nowego mapowania VN/VPN; odepnij nową route-mapę serwisu `VPN` w razie pętli lub blackhole.'
      ],
      cliTitles: [
        'SD-Access Border ↔ Catalyst 8000 SD-WAN Edge — VRF-to-VPN + Inline CMD + SoO (Simulated)',
        'Weryfikacja mapowania tras OMP ↔ BGP i liczników Inline SGT na SD-WAN Edge (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. `CORP_VN` mapuje się 1:1 na SD-WAN `VPN 10`, `soo 65300:10` blokuje odbicie tras w HQ z dwoma Edge, `adjust-mss 1360` zapobiega fragmentacji ISP DIA, a `show cts interface` potwierdza wejście tagów inline SGT do zaszyfrowanego tunelu SD-WAN.',
      comparisonTable: {
        title: 'Wzorce integracji SD-Access + SD-WAN',
        headers: ['Wzorzec', 'Zachowanie VN', 'Zachowanie SGT', 'Najlepszy scenariusz'],
        rows: [
          ['**SDA Border ↔ Cisco Catalyst SD-WAN**', '1:1 (`VN ↔ Service VPN`)', '**Natywny inline SGT w IPsec** (lub SXP)', 'Standardowa korporacyjna sieć WAN Cisco'],
          ['**SDA Border ↔ SD-WAN innego dostawcy (np. Fortinet/SilverPeak)**', '1:1 (`VRF-Lite ↔ VRF`)', 'Brak inline CMD → **SXP/pxGrid** do FW huba', 'Wielodostawcowe środowiska SD-WAN'],
          ['**SD-Access Embedded Branch** (mały oddział)', 'Integracja w jednym urządzeniu', 'Natywny lokalny + IPsec SGT', 'Małe oddziały 20–100 użytkowników (sprawdź SKU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zdalne oddziały osiągają serwery HQ przez MPLS SD-WAN, lecz trasy oscylują co 30 sekund w HQ z dwoma Edge',
          causes: [
            'Brak **OMP tag / BGP `Site-of-Origin (SoO)`** podczas wzajemnej redystrybucji między eBGP (Border) a OMP (SD-WAN Edge).'
          ],
          resolution: [
            'Zastosuj unikalny `soo <ASN>:<SITE_ID>` oraz dopasowane polityki OMP `route-tag` identycznie na **obu** HQ SD-WAN Edge, aby poznane lokalne prefiksy nigdy nie wracały do macierzystej lokalizacji.'
          ]
        },
        {
          symptom: 'Sesje Office 365 / HTTPS w oddziale zacinają się po przejściu na SD-WAN DIA, podczas gdy pingi działają',
          causes: [
            'Narzut SD-WAN IPsec/NAT-T (~60–90B) przekroczył MTU ISP `1500B`, a komunikaty ICMP Path MTU Discovery zostały odrzucone.'
          ],
          resolution: [
            'Ustaw `ip tcp adjust-mss 1360` (sprawdź dokładny narzut przy stosowaniu IPv6 lub GRE do SSE!) na interfejsie serwisowym/tunelowym SD-WAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak zachowywane są Virtual Networks od końca do końca podczas łączenia kampusów SD-Access przez Catalyst SD-WAN?',
          a: 'B1-B2: Każdy SD-Access VN mapuje się 1:1 przez L3 VRF-Lite eBGP na odpowiedni SD-WAN Service VPN (np. `CORP_VN ↔ VPN 10`). Szczegół Senior: SD-WAN przenosi etykiety VPN natywnie w nakładce IPsec/OMP, zapobiegając mieszaniu tras między VN na transportach MPLS/DIA/5G oraz umożliwiając odrębne polityki wyjścia per VPN (np. lokalny breakout DIA dla `GUEST` vs hub/SSE dla `CORP`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego lokalizacje HQ z dwoma routerami często doświadczają pętli routingu między SD-Access Borderami a SD-WAN Edge?',
          a: 'B1-B2: Wzajemna redystrybucja między eBGP a OMP odbija prefiksy z powrotem do tej samej lokalizacji, jeśli nie są oznaczone `SoO` lub tagami OMP. Szczegół Senior: Edge-1 uczy się HQ `10.20.0.0/16` przez eBGP → rozgłasza do OMP → Edge-2 uczy się z OMP → redystrybuuje z powrotem do eBGP w kierunku Bordera! Wymuszenie **BGP `Site-of-Origin (SoO)`** i **OMP route-tags** deterministycznie przerywa pętlę odbicia.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy tagi SGT mogą przechodzić przez zaszyfrowany tunel IPsec Cisco Catalyst SD-WAN bez wdrażania SXP w każdym oddziale?',
          a: 'B1-B2: Tak — Cisco Catalyst SD-WAN wspiera propagację inline SGT wewnątrz nagłówków IPsec między zgodnymi routerami Cisco SD-WAN Edge. Szczegół Senior: Przy integracji z rozwiązaniami SD-WAN innych firm, które usuwają Cisco CMD (`0x8909`), wróć do pozapasmowych kanałów SXP v4/v5 lub pxGrid na zaporach huba/ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `ip tcp adjust-mss 1360` jest często wymagane na hand-offie SD-Access-to-SD-WAN?',
          a: 'B1-B2: Łącza internetowe ISP ograniczają MTU do `1500B`, a enkapsulacja IPsec/NAT-T/inline-SGT pochłania ~60–90+ bajtów. Szczegół Senior: Bez przycinania MSS (i gdy zapory blokują ICMP Fragmentation Needed) duże ramki TLS ServerHello/SMB po cichu wpadają w blackhole, podczas gdy małe pingi ICMP przechodzą bez problemu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Schemat spójnej integracji SD-Access + Catalyst SD-WAN',
        objectives: [
          'Zmapować 4 VN na SD-WAN Service VPN z ochroną przed pętlami',
          'Wyznaczyć budżet ISP IPsec MTU i TCP MSS clamping'
        ],
        steps: [
          'Zbuduj tabelę mapowań: `CORP_VN (VPN 10)`, `GUEST_VN (VPN 20)`, `OT_VN (VPN 30)`, `PCI_VN (VPN 40)`, wskazując politykę wyjścia DIA vs Hub vs SSE dla każdego VPN.',
          'Dodaj `soo 65300:10` i `adjust-mss 1360` na hand-offie BGP↔OMP w HQ z dwoma Edge i wyjaśnij, dlaczego prefiksy HQ-Border nie wrócą przez Edge-2.',
          'Porównaj inline IPsec SGT vs SXP v5, gdy jeden europejski przejęty oddział używa SD-WAN innego dostawcy.'
        ]
      }
    }
  );

  // 20. sda5c4-border-tshoot-default-bgp-leak-loops
  regTopic(
    'cisco',
    'sda5c4-border-tshoot-default-bgp-leak-loops',
    {
      title: 'Пошук несправностей Border і Fusion: відсутній маршрут за замовчуванням, BGP Idle і петлі VRF leak',
      designBrief:
        'Швидко усувайте інциденти P1 на вузлах SD-Access Border і Fusion за допомогою пошарового плейбука тріажу, що охоплює **відсутній default/PxTR `0.0.0.0/0`**, **зависання eBGP у стані `Idle`/`Active`**, **прогалини експорту LISP-to-BGP** та **петлі VRF route-leak (`TTL expired`)**.',
      overview:
        'Коли **весь кампус SD-Access втрачає зовнішній доступ**, здогадки спалюють критичні хвилини SLA. Інженери рівня Principal виконують **5-рівневу ізоляцію знизу вгору** від **Edge → Border → Fusion → External Core**: (1) **Edge LISP Map-Cache** (чи вказує `0.0.0.0/0` на живі RLOC Border?), (2) **L1/dot1Q L3 Hand-Off** (чи може Border пропінгувати Fusion у точному VRF?), (3) **Стан сесії eBGP** (`Idle` проти `Active` проти `Established` — кількість префіксів > 0!), (4) **Таблиця маршрутів і експорт Border** (чи приходить `0.0.0.0/0` всередину І чи оголошуються кампусні пули назовні?), і (5) **Перевірка петлі через Traceroute** (пара хопів, що повторюються = петля VRF leak / саморефлексії!).',
      keyConcepts: [
        {
          term: 'Діагностичне значення BGP `Idle` проти `Active`',
          detail: '**`Idle`**: BGP навіть не може ініціювати TCP 179 (немає маршруту до сусіда, admin shutdown, розрив через перевищення `maximum-prefix` або неправильний інтерфейс/VRF). **`Active`**: BGP активно надсилає TCP 179 SYN і НЕ може завершити сесію (невідповідність dot1Q VLAN, хибний IP сусіда, фаєрвол/ACL блокує `TCP 179`, неправильний remote-AS або відсутній `ebgp-multihop`!).'
        },
        {
          term: 'Відсутній маршрут за замовчуванням (два окремі місця!)',
          detail: 'Перевірте **ОБИДВА**: (a) **бік Edge**: `show lisp instance-id X ipv4 map-cache 0.0.0.0/0` (чи зареєстровано Border як PxTR?), ТА (b) **бік Border**: `show ip route vrf X 0.0.0.0` (чи справді Fusion надіслав `0.0.0.0/0` через BGP?). Один зламаний лінк обриває весь VN, навіть коли внутрішньокампусний трафік продовжує працювати!'
        },
        {
          term: 'Сигнатура петлі VRF leak (`TTL expired in transit`)',
          detail: '`traceroute vrf CORP_VN`, який ідентично чергується між Border (`10.255.10.1`) і Fusion (`10.255.10.2`) до 30-го хопа, доводить **класичну петлю маршрутизації**: Border експортував сумаризацію або default, Fusion віддзеркалив/просочив його в хибний VRF/next-hop, і пакети відскакують, доки TTL не обнулиться!'
        }
      ],
      architectureDetails: [
        'Швидке розділення на внутрішньокампусну та зовнішню проблему: перш ніж торкатися Border, зробіть короткий пінг між **двома користувачами кампусу на різних комутаторах Edge** усередині `CORP_VN`. Якщо **внутрішньокампусний працює**, а **зовнішній не працює** — негайно ізолюйте проблему на Border/Fusion (пропустіть ISE, LISP Edge і комутатори доступу!).',
        'Перевірка одностороннього асиметричного blackhole: якщо Border бачить `0.0.0.0/0` на вході (`OK!`), **також** перевірте, що Fusion Router бачить **агрегат кампусного IP-пулу (`10.20.0.0/16`)**! Відсутнє вихідне оголошення дозволяє пакетам дійти до Інтернету/DC, поки зворотні пакети тихо гинуть у ядрі.',
        'Передумова та попередження про ризик: ніколи не виконуйте глобальний `clear ip bgp *` на мульти-VN Border під час збою одного VN! Обмежуйте діагностику й мʼякі скидання строго **ураженим VRF і IP сусіда** (`clear ip bgp vpnv4 vrf <VN> <IP> soft`).',
        'Детермінований відкат: зафіксуйте вивід `show ip bgp vpnv4 vrf <VN> summary`, `show ip route vrf <VN> 0.0.0.0`, `show lisp instance-id <ID> ipv4` і `traceroute vrf <VN>` до внесення будь-якої живої зміни маршрутизації, щоб відкат точно стосувався зміненої станзи.'
      ],
      cliTitles: [
        '5-рівневий скрипт тріажу P1 Border і Fusion (IOS XE 17.12) (Simulated)',
        'Розшифровка типових помилок BGP і точкове мʼяке відновлення (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. 5-рівневий тріаж одразу виявляє точний зламаний рівень — наприклад, `BGP Notification: bad peer AS` (`Active`), `0 prefixes` через вхідний `prefix-list`, відсутній `0.0.0.0/0` або чергування хопів `10.255.10.1 <-> 10.255.10.2`, що доводить петлю VRF leak.',
      comparisonTable: {
        title: 'Матриця сигнатур збоїв P1 на Border і Fusion',
        headers: ['Симптом / Стан', 'Першопричина', 'Найшвидший доказ', 'Негайне виправлення'],
        rows: [
          ['BGP **`Idle`**', 'Немає L3-маршруту, shutdown або розрив `maximum-prefix`', '`show ip bgp ... neighbors` (`Last reset`)', 'Перевірте `ping vrf` / скиньте поріг `max-prefix`'],
          ['BGP **`Active`**', 'Невідповідність dot1Q VLAN, хибний ASN, блок `TCP 179`', 'Невдалий `ping vrf` або лог `bad peer AS`', 'Узгодьте VLAN ID, `/30`, ASN і фаєрвол `TCP 179`'],
          ['BGP **`Established` (0 PfxRcd)**', 'Fusion не надіслав default / `prefix-list` відкинув', '`default-information originate` / `RM-BORDER-IN`', 'Виправте вхідний `prefix-list` + `soft in`'],
          ['Edge втрачає зовнішній; Border має `0/0`', 'Роль Border = Internal (немає PxTR) або збій CP', '`show lisp ... map-cache 0.0.0.0/0`', 'Налаштуйте External/Anywhere Border + перевірте TCP/UDP 4342'],
          ['`traceroute` стрибає `A ↔ B` 30 хопів', 'Петля саморефлексії / VRF leak', '`traceroute vrf <VN> numeric`', 'Забороніть локальний префікс на вході / виправте RT export']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Весь кампус `CORP_VN` втрачає Інтернет/DC після вікна робіт на Fusion, але внутрішньокампусні дзвінки VoIP працюють',
          causes: [
            'Fusion eBGP припинив оголошувати `0.0.0.0/0` (видалено `default-information originate` або не спрацював умовний track), АБО змінився тег VLAN між Border і Fusion.'
          ],
          resolution: [
            'Виконайте перевірки рівнів 2–4 на Border: підтвердіть `ping vrf CORP_VN 10.255.10.2`, стан BGP `Established`, потім `show ip route vrf CORP_VN 0.0.0.0` (поверніть `default-information originate` на Fusion, якщо відсутній).'
          ]
        },
        {
          symptom: 'Користувачі фіксують 100% втрату пакетів до віддаленої підмережі DC (`10.100.40.15`), а CPU Border стабільно росте під час `traceroute`',
          causes: [
            'Border і Fusion ганяють пакети один до одного в петлі VRF-leak / статичних маршрутів до вичерпання TTL.'
          ],
          resolution: [
            'Виконайте `traceroute vrf CORP_VN 10.100.40.15 numeric`, щоб зафіксувати пару хопів, порівняйте `show ip route vrf CORP_VN 10.100.40.15` на **обох** пристроях і негайно видаліть помилковий просочений/відбитий маршрут.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час аварії P1, коли весь кампус не має Інтернету, чому спершу варто перевірити внутрішньокампусний пінг?',
          a: 'B1-B2: Це миттєво скорочує дерево відмов удвічі — якщо звʼязок усередині кампусу працює, проблема строго на межі Border/Fusion/WAN. Детальніше рівня Senior: Робочий внутрішньокампусний трафік доводить, що ISE, порти доступу, Anycast Gateways, underlay IS-IS, VXLAN-GPO і локальний LISP Control-Plane справні — економлячи критичні хвилини та одразу фокусуючи діагностику на Border PxTR, dot1Q hand-off і eBGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка практична різниця при траблшутингу між зависанням BGP у стані `Idle` проти `Active` на SD-Access Border?',
          a: 'B1-B2: `Idle` означає, що BGP навіть не намагається підключитися; `Active` означає, що BGP надсилає TCP 179 SYN і не може завершити сесію. Детальніше рівня Senior: `Idle` зазвичай свідчить про відсутність маршруту до піра, admin shutdown або розрив через `maximum-prefix`. `Active` сигналізує про невідповідність L2/L3 (помилка VLAN `dot1Q`, IP), заблокований `TCP 179`, хибний remote ASN або відсутній `ebgp-multihop`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `show ip bgp vpnv4 vrf CORP_VN summary` може показувати `Established` із `150` отриманими префіксами і ВСЕ ОДНО блокувати весь трафік?',
          a: 'B1-B2: Або відсутній `0.0.0.0/0`, АБО Border не оголосив кампусну сумаризацію назовні (односторонній зворотний blackhole!). Детальніше рівня Senior: Завжди перевіряйте *обидва* напрямки: `show ip route vrf CORP_VN 0.0.0.0` (вхідний) І `advertised-routes` / таблицю маршрутів Fusion (вихідний зворотний маршрут до `10.20.0.0/16`).',
          difficulty: 'Principal'
        },
        {
          q: 'Як виявити петлю VRF leak між Border і Fusion-маршрутизатором менш ніж за 15 секунд?',
          a: 'B1-B2: Виконайте `traceroute vrf <VN> <dest> numeric` і шукайте дві IP-адреси, що повторюються туди-назад до вичерпання TTL. Детальніше рівня Senior: Чергування хопів (`10.255.10.1 → 10.255.10.2 → 10.255.10.1`) доводить двосторонню рефлексію маршрутів або помилковий RT leaking між VRF — негайно зіставте найдовші збіги маршрутів на обох пристроях і заблокуйте самовідбиті префікси на вході.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконайте 5-рівневий плейбук P1 для 3 симульованих збоїв Border',
        objectives: [
          'Розрізняти BGP `Idle`, `Active`, `Established (0 pfx)` і петлі VRF-leak',
          'Безпечно обмежувати команди відновлення одним VRF'
        ],
        steps: [
          'Випадок A: `ping vrf CORP_VN 10.255.10.2` не проходить, BGP `Active`. Перелічіть точні елементи L1/dot1Q/IP для виправлення.',
          'Випадок B: BGP `Established`, `PfxRcd = 1` (`10.100.0.0/16`), DC працює, Інтернету немає. Визначте точну відсутню команду/конфігурацію.',
          'Випадок C: `traceroute vrf CORP_VN 10.100.40.15` стрибає `10.255.10.1 ↔ 10.255.10.2` 30 разів. Напишіть виправлення вхідного `prefix-list` і точкову команду мʼякого оновлення.'
        ]
      }
    },
    {
      title: 'Troubleshooting Border i Fusion: brak trasy domyślnej, BGP Idle i pętle VRF leak',
      designBrief:
        'Szybko usuwaj awarie P1 na węzłach SD-Access Border i Fusion za pomocą warstwowego playbooka triażu obejmującego **brak trasy domyślnej/PxTR `0.0.0.0/0`**, **eBGP zatrzymane w `Idle`/`Active`**, **luki eksportu LISP-to-BGP** oraz **pętle VRF route-leak (`TTL expired`)**.',
      overview:
        'Gdy **cały kampus SD-Access traci łączność zewnętrzną**, zgadywanie marnuje cenne minuty SLA. Inżynierowie poziomu Principal wykonują **5-warstwową izolację od dołu do góry** na ścieżce **Edge → Border → Fusion → External Core**: (1) **Edge LISP Map-Cache** (czy `0.0.0.0/0` wskazuje żywe RLOC Border?), (2) **L1/dot1Q L3 Hand-Off** (czy Border pinguje Fusion wewnątrz właściwego VRF?), (3) **Stan sesji eBGP** (`Idle` vs `Active` vs `Established` — liczba prefiksów > 0!), (4) **Tabela routingu i eksport Bordera** (czy przychodzi `0.0.0.0/0` ORAZ czy ogłaszane są pule kampusu na zewnątrz?) oraz (5) **Test pętli Traceroute** (odbijająca się para przeskoków = pętla VRF leak / samo-odbicia!).',
      keyConcepts: [
        {
          term: 'Diagnostyczne znaczenie BGP `Idle` vs `Active`',
          detail: '**`Idle`**: BGP nie potrafi nawet zainicjować TCP 179 (brak trasy do sąsiada, admin shutdown, rozłączenie po przekroczeniu `maximum-prefix` albo błędny interfejs/VRF). **`Active`**: BGP aktywnie wysyła TCP 179 SYN i NIE może dokończyć sesji (niezgodny dot1Q VLAN, błędne IP sąsiada, zapora/ACL blokuje `TCP 179`, błędny remote-AS lub brak `ebgp-multihop`!).'
        },
        {
          term: 'Brak trasy domyślnej (dwa osobne miejsca!)',
          detail: 'Sprawdź **OBA**: (a) **strona Edge**: `show lisp instance-id X ipv4 map-cache 0.0.0.0/0` (czy Border jest zarejestrowany jako PxTR?) ORAZ (b) **strona Border**: `show ip route vrf X 0.0.0.0` (czy Fusion rzeczywiście wysłał `0.0.0.0/0` przez BGP?). Jedno zerwane łącze odcina cały VN mimo działającego ruchu wewnątrzkampusowego!'
        },
        {
          term: 'Sygnatura pętli VRF leak (`TTL expired in transit`)',
          detail: '`traceroute vrf CORP_VN` skaczący naprzemiennie między Borderem (`10.255.10.1`) a Fusion (`10.255.10.2`) do 30. przeskoku dowodzi **klasycznej pętli routingu**: Border wyeksportował agregat lub trasę domyślną, Fusion odbił/wyciekł ją do złego VRF/next-hop i pakiety krążą aż do wyzerowania TTL!'
        }
      ],
      architectureDetails: [
        'Szybki podział na ruch wewnątrzkampusowy vs zewnętrzny: zanim dotkniesz Bordera, wykonaj ping między **dwoma użytkownikami kampusu na różnych przełącznikach Edge** w `CORP_VN`. Jeśli **wewnątrz kampusu działa**, a **na zewnątrz nie** — natychmiast skup się na Border/Fusion (pomiń ISE, LISP Edge i przełączniki dostępowe!).',
        'Test jednostronnego asymetrycznego blackhole: jeśli Border ma wejściowe `0.0.0.0/0` (`OK!`), **sprawdź również**, czy Fusion Router posiada **agregat puli kampusowej (`10.20.0.0/16`)**! Brak wyjściowego ogłoszenia sprawia, że pakiety wychodzą do Internetu/DC, a odpowiedzi po cichu giną w rdzeniu.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie uruchamiaj globalnego `clear ip bgp *` na wielo-VN Borderze podczas awarii jednego VN! Zawężaj diagnostykę i miękkie resety wyłącznie do **dotkniętego VRF i IP sąsiada** (`clear ip bgp vpnv4 vrf <VN> <IP> soft`).',
        'Deterministyczne wycofanie: zapisz wyniki `show ip bgp vpnv4 vrf <VN> summary`, `show ip route vrf <VN> 0.0.0.0`, `show lisp instance-id <ID> ipv4` oraz `traceroute vrf <VN>` przed wprowadzeniem jakiejkolwiek zmiany w działającym routingu, aby wycofanie dotyczyło dokładnie zmienionej sekcji.'
      ],
      cliTitles: [
        '5-warstwowy skrypt triażu P1 Border i Fusion (IOS XE 17.12) (Simulated)',
        'Dekodowanie typowych błędów BGP i punktowe miękkie przywrócenie (Simulated)'
      ],
      expected:
        'Simulated evidence: Device tested: 0. 5-warstwowy triaż od razu wskazuje uszkodzoną warstwę — np. `BGP Notification: bad peer AS` (`Active`), `0 prefixes` przez wejściową `prefix-list`, brak `0.0.0.0/0` lub naprzemienne przeskoki `10.255.10.1 <-> 10.255.10.2` potwierdzające pętlę VRF leak.',
      comparisonTable: {
        title: 'Macierz sygnatur awarii P1 na Border i Fusion',
        headers: ['Objaw / Stan', 'Przyczyna źródłowa', 'Najszybszy dowód', 'Natychmiastowa naprawa'],
        rows: [
          ['BGP **`Idle`**', 'Brak trasy L3, shutdown lub rozłączenie `maximum-prefix`', '`show ip bgp ... neighbors` (`Last reset`)', 'Sprawdź `ping vrf` / zresetuj próg `max-prefix`'],
          ['BGP **`Active`**', 'Niezgodny dot1Q VLAN, błędny ASN, blokada `TCP 179`', 'Nieudany `ping vrf` lub log `bad peer AS`', 'Uzgodnij VLAN ID, `/30`, ASN i zaporę `TCP 179`'],
          ['BGP **`Established` (0 PfxRcd)**', 'Fusion nie wysyła default / `prefix-list` odrzuciła', '`default-information originate` / `RM-BORDER-IN`', 'Popraw wejściową `prefix-list` + `soft in`'],
          ['Edge gubi ruch zewnętrzny; Border ma `0/0`', 'Rola Border = Internal (brak PxTR) lub awaria CP', '`show lisp ... map-cache 0.0.0.0/0`', 'Ustaw External/Anywhere Border + sprawdź TCP/UDP 4342'],
          ['`traceroute` odbija `A ↔ B` 30 przeskoków', 'Pętla samo-odbicia / VRF leak', '`traceroute vrf <VN> numeric`', 'Blokuj lokalny prefiks na wejściu / popraw RT export']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cały kampus `CORP_VN` traci Internet/DC po oknie serwisowym Fusion, podczas gdy połączenia VoIP wewnątrz kampusu działają',
          causes: [
            'Fusion eBGP przestał ogłaszać `0.0.0.0/0` (usunięte `default-information originate` lub nieudany warunek track) ALBO rozjechał się tag VLAN między Borderem a Fusion.'
          ],
          resolution: [
            'Wykonaj kontrole warstw 2–4 na Borderze: potwierdź `ping vrf CORP_VN 10.255.10.2`, BGP `Established`, a następnie `show ip route vrf CORP_VN 0.0.0.0` (przywróć `default-information originate` na Fusion, jeśli brakuje).'
          ]
        },
        {
          symptom: 'Użytkownicy odnotowują 100% utraty pakietów do zdalnej podsieci DC (`10.100.40.15`), a CPU Bordera rośnie podczas `traceroute`',
          causes: [
            'Border i Fusion odbijają pakiety między sobą w pętli VRF-leak / tras statycznych aż do wygaśnięcia TTL.'
          ],
          resolution: [
            'Uruchom `traceroute vrf CORP_VN 10.100.40.15 numeric`, aby uchwycić odbijającą się parę, porównaj `show ip route vrf CORP_VN 10.100.40.15` na **obu** urządzeniach i natychmiast usuń błędną trasę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podczas awarii P1, gdy cały kampus traci dostęp do Internetu, należy najpierw sprawdzić ping wewnątrzkampusowy?',
          a: 'B1-B2: Natychmiast dzieli drzewo usterek na pół — jeśli komunikacja wewnątrz kampusu działa, problem leży wyłącznie na granicy Border/Fusion/WAN. Szczegół Senior: Działający ruch wewnątrzkampusowy dowodzi, że ISE, porty dostępowe, Anycast Gateways, underlay IS-IS, VXLAN-GPO i lokalny LISP Control-Plane są sprawne — oszczędzając kluczowe minuty przez natychmiastowe skupienie na Border PxTR, dot1Q hand-off i eBGP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica diagnostyczna między BGP utkniętym w stanie `Idle` a `Active` na SD-Access Border?',
          a: 'B1-B2: `Idle` oznacza, że BGP nawet nie próbuje nawiązać połączenia; `Active` oznacza, że wysyła TCP 179 SYN i nie potrafi zakończyć sesji. Szczegół Senior: `Idle` zwykle wskazuje brak trasy do peera, admin shutdown lub rozłączenie `maximum-prefix`. `Active` sygnalizuje niezgodność L2/L3 (literówka VLAN `dot1Q`, IP), blokadę `TCP 179`, błędny zdalny ASN lub brak `ebgp-multihop`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `show ip bgp vpnv4 vrf CORP_VN summary` może pokazywać `Established` z `150` odebranymi prefiksami i NADAL tworzyć blackhole dla całego ruchu?',
          a: 'B1-B2: Brakuje trasy `0.0.0.0/0` ALBO Border nie rozgłosił agregatu kampusu z powrotem na zewnątrz (jednostronny blackhole powrotny!). Szczegół Senior: Zawsze sprawdzaj *oba* kierunki: `show ip route vrf CORP_VN 0.0.0.0` (wejściowy) ORAZ `advertised-routes` / tabelę routingu Fusion (trasa powrotna do `10.20.0.0/16`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak rozpoznać pętlę VRF leak między Borderem a routerem Fusion w mniej niż 15 sekund?',
          a: 'B1-B2: Uruchom `traceroute vrf <VN> <dest> numeric` i wypatruj dwóch adresów IP powtarzających się naprzemiennie aż do wygaśnięcia TTL. Szczegół Senior: Naprzemienne przeskoki (`10.255.10.1 → 10.255.10.2 → 10.255.10.1`) dowodzą dwukierunkowego odbicia tras lub błędnego wycieku RT między VRF — porównaj najdłuższe dopasowania na obu urządzeniach i zablokuj odbite prefiksy na wejściu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonaj 5-warstwowy playbook P1 dla 3 symulowanych awarii Bordera',
        objectives: [
          'Odróżniać BGP `Idle`, `Active`, `Established (0 pfx)` i pętle VRF-leak',
          'Bezpiecznie ograniczać polecenia naprawcze do jednego VRF'
        ],
        steps: [
          'Przypadek A: `ping vrf CORP_VN 10.255.10.2` nie działa, BGP `Active`. Wymień dokładne elementy L1/dot1Q/IP do naprawy.',
          'Przypadek B: BGP `Established`, `PfxRcd = 1` (`10.100.0.0/16`), DC działa, brak Internetu. Wskaż brakujące polecenie/konfigurację.',
          'Przypadek C: `traceroute vrf CORP_VN 10.100.40.15` skacze `10.255.10.1 ↔ 10.255.10.2` 30 razy. Napisz poprawkę wejściowej `prefix-list` oraz polecenie miękkiego odświeżenia dla tego jednego VRF.'
        ]
      }
    }
  );
})();
