// Localized Batch 5C.1 Cisco ISE 3.3 / 3.4 PKI Store Roles, Policy Sets, Authorization Enforcement,
// Profiling Probes, Active Scanning, MAB Hardening & MAC Randomization (2 subcategories, 18 topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, ISE UI/component names, protocol attributes, and acronyms remain strictly in English.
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
  // SUBCATEGORIES UNDER identity-ise (2) — DO NOT call regCat for identity-ise
  // =========================================================================
  regSub(
    'cisco',
    'ise-pki-policy-engine',
    {
      name: 'Ролі сховищ PKI в ISE, Policy Sets і примусова авторизація',
      summary:
        'Ролі System Certificates та Trusted Certificates в ISE 3.3/3.4, розбір SAN/EKU і двійкова звірка в CAP, розгортання сертифікатів через AD CS/SCEP/EST/BYOD, інженерія відмов CRL/OCSP, порядок оцінювання Policy Sets і перекриття правил, матриця Allowed Protocols, Authorization Profiles (VLAN, dACL, URL Redirect), масштабування TCAM між dACL і Named ACL/Filter-ID, політики аварійних винятків, ротація сертифікатів без простоїв та відстеження CoA у Session Directory.'
    },
    {
      name: 'Role magazynów PKI w ISE, Policy Sets i egzekwowanie autoryzacji',
      summary:
        'Role System Certificates vs Trusted Certificates w ISE 3.3/3.4, parsowanie SAN/EKU i porównanie binarne w CAP, wdrażanie certyfikatów przez AD CS/SCEP/EST/BYOD, inżynieria awarii CRL/OCSP, kolejność ewaluacji Policy Sets i przysłanianie reguł, macierz Allowed Protocols, Authorization Profiles (VLAN, dACL, URL Redirect), skalowanie TCAM między dACL a Named ACL/Filter-ID, polityki wyjątków awaryjnych, bezprzerwowa rotacja certyfikatów oraz śledzenie CoA w Session Directory.'
    }
  );

  regSub(
    'cisco',
    'ise-profiling-mab-inventory',
    {
      name: 'Зонди профілювання, активне сканування NMAP, зміцнення MAB і рандомізація MAC',
      summary:
        'Інженерія інвентаризації та класифікації пристроїв у Cisco ISE 3.3/3.4: пасивні зонди DHCP/HTTP/SNMP/DNS, захисні обмеження для активного сканування NMAP та SSH/WMI, налаштування Certainty Factor і виявлення аномальної поведінки, статичні та динамічні Endpoint Identity Groups і політики очищення Purge, захист MAB від підміни MAC-адрес, робота з рандомізованими MAC (Apple/Android/Windows), PassiveID (AD Agent/WMI/Syslog) та Catalyst Device Sensor (CDP/LLDP/DHCP).'
    },
    {
      name: 'Sondy profilowania, aktywne skanowanie NMAP, utwardzanie MAB i randomizacja MAC',
      summary:
        'Inżynieria klasyfikacji i inwentaryzacji urządzeń w Cisco ISE 3.3/3.4: pasywne sondy DHCP/HTTP/SNMP/DNS, zabezpieczenia dla aktywnego skanowania NMAP i SSH/WMI, strojenie Certainty Factor oraz wykrywanie zachowań anomalnych, statyczne i dynamiczne Endpoint Identity Groups oraz polityki Endpoint Purge, utwardzanie MAB przed spoofingiem MAC, obsługa losowych adresów MAC (Apple/Android/Windows), PassiveID (AD Agent/WMI/Syslog) i Catalyst Device Sensor (CDP/LLDP/DHCP).'
    }
  );

  // =========================================================================
  // SUBCATEGORY 3: ISE PKI STORE ROLES, POLICY SETS & AUTHORIZATION ENFORCEMENT
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. ise-cert-system-trust-store-roles
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-cert-system-trust-store-roles',
    {
      title: 'Ролі сховищ System Certificates та Trusted Certificates в ISE, розбір EKU/SAN і привʼязка CAP',
      designBrief:
        'Відокремте локальні привʼязки ідентичності ISE (`System Certificates`: `Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`, `SAML`) від зовнішніх кореневих/проміжних центрів сертифікації (`Trusted Certificates`) та опануйте налаштування `Certificate Authentication Profile (CAP)` щодо `SAN`/`UPN`/`EKU` і двійкової звірки в AD.',
      overview:
        'Значна частка збоїв 802.1X PKI у Cisco ISE виникає через плутанину між тим, що ISE *предʼявляє* (`System Certificates`), і тим, кому ISE *довіряє* (`Trusted Certificates`), або через хибні прапорці призначення на імпортованих ланцюжках CA. У розділі `Administration > System > Certificates` кожна персона ISE привʼязує листові X.509 сертифікати до конкретних демонів (`Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`, `ISE Messaging Service`), тоді як `Trusted Certificates` керує перевіркою клієнтів, контролерів домену AD (`LDAPS`), Syslog-серверів та вузлів RadSec. Далі `Certificate Authentication Profile (CAP)` визначає, як ISE витягує ідентичність із `SAN` або `Subject CN`, перевіряє OID `Extended Key Usage (EKU)` та за потреби виконує `Binary Certificate Comparison` проти атрибута `userCertificate` в Active Directory.',
      keyConcepts: [
        {
          term: 'Розділення ролей `System Certificates` (локальна ідентичність вузла)',
          detail:
            'Кожен вузол ISE підтримує окремі привʼязки служб: `Admin` (HTTPS UI, ERS/OpenAPI, міжузлова реплікація), `EAP Authentication` (серверний TLS-сертифікат для PEAP/EAP-TLS/TEAP), `RADIUS DTLS` (RadSec TCP 2083 / DTLS UDP 2083), `Portal` (Guest/BYOD/Sponsor HTTPS), `pxGrid` (брокер pxGrid 2.0 WebSocket/REST) та `SAML`. Привʼязка одного сертифіката до всіх ролей підвищує радіус ураження, бо заміна `Admin` перезапускає `ise-psc`.'
        },
        {
          term: 'Сховище `Trusted Certificates` та прапорці призначення довіри',
          detail:
            'Самого імпорту Root або Issuing Sub-CA до `Trusted Certificates` недостатньо — ISE вимагає явних прапорців: `Trust for authentication within ISE` (обовʼязковий для `EAP-TLS` / `TEAP` / клієнтських сертифікатів `Admin`), `Trust for client authentication and Syslog` (обовʼязковий для сертифікатів RadSec комутаторів Catalyst/WLC і захищеного Syslog) та `Trust for authentication of Cisco Services`.'
        },
        {
          term: 'Вилучення ідентичності в `Certificate Authentication Profile (CAP)` (`SAN` проти `CN`)',
          detail:
            '`CAP` зчитує обліковий запис для пошуку в AD/LDAP/Internal Users із полів X.509 — найкраща практика обирає `Subject Alternative Name (SAN)` (`Other Name - UPN` для користувачів або `DNS Name` для компʼютерів), а не `Subject Common Name (CN)`, оскільки сучасні сертифікати MDM/Intune й Entra ID часто залишають у `CN` GUID, зберігаючи унікальні ідентифікатори в `SAN`.'
        },
        {
          term: '`Binary Certificate Comparison` проти пошуку лише за імʼям (`Certificate-Only`)',
          detail:
            'Опція `Identity Store` + `Binary Certificate Comparison` змушує ISE завантажити масив байтів `userCertificate` з Active Directory і звірити його побітово з поданим сертифікатом `EAP-TLS` — це миттєво блокує перевипущені або видалені сертифікати навіть без оновлення CRL, але створює додатковий трафік LDAP і ламає хмарні/MDM-пристрої, сертифікати яких не записуються до AD.'
        },
        {
          term: 'Перевірка OID `Extended Key Usage (EKU)` (`Client Auth` проти `Server Auth`)',
          detail:
            'Розширення `EKU` за RFC 5280 закріплюють криптографічне призначення: сертифікати `EAP Authentication` та `Portal` у ISE ПОВИННІ містити `Server Authentication (1.3.6.1.5.5.7.3.1)`, клієнти `EAP-TLS` — `Client Authentication (1.3.6.1.5.5.7.3.2)`, а вузли RadSec потребують обопільного EKU та збігу `SAN` IP/FQDN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: старший архітектор чітко розмежовує дві площини сертифікатів ISE: `System Certificates` (приватний ключ + листовий сертифікат для кожного демона на PSN/PAN/MnT) та `Trusted Certificates` (публічні ланцюжки Root/Sub-CA, репліковані по всьому кластеру). Поясніть, чому `Trust for authentication within ISE` відповідає за клієнтів `EAP-TLS`, а `Trust for client authentication and Syslog` — за NAD RadSec.',
        'Передумови: однаково синхронізуйте NTP на `PAN`, `MnT`, `PSN`, контролерах домену AD та Issuing Sub-CA перед імпортом сертифікатів (розбіжність часу `notBefore` непомітно зриває TLS), завантажте повний ланцюжок CA (`Root + Issuing Sub-CA`) до `Trusted Certificates` до привʼязки листових сертифікатів і перевірте доступність `LDAP`/`LDAPS` для `CAP`.',
        'Обмеження платформи: один профіль `CAP` у Cisco ISE витягує лише ОДНЕ основне поле ідентифікації, доки кілька `CAP` не обʼєднані в `Identity Source Sequence` (наприклад, `CAP_Machine_DNS` + `CAP_User_UPN` для `TEAP`). При цьому `Binary Certificate Comparison` вимагає наявності точного листового сертифіката в атрибуті AD `userCertificate` (автореєстрація AD; не працює для Intune SCEP без синхронізації).',
        'Попередження про операційний ризик: зняття прапорця `Trust for authentication within ISE` на Issuing Sub-CA (або увімкнення лише `Trust for client authentication and Syslog`) миттєво зриває 100% входів `EAP-TLS` і `TEAP` із помилкою `12508 EAP-TLS handshake failed: Unknown CA`! І навпаки, увімкнення `Binary Certificate Comparison` на спільному `CAP` для пристроїв MDM/Intune блокує всі macOS/iOS/Entra-клієнти, яких немає в полі `userCertificate` AD.',
        'Детермінований відкат: експортуйте наявні PEM-ланцюжки `Trusted Certificates` і резервні копії `System Certificates` (разом із приватними ключами) до зміни прапорців або `CAP`. Якщо новий `CAP` порушив перевірку в AD, поверніть `Identity Source` у правилі Authentication Policy на попередній `CAP`/`ISS` і перевірте відновлення в `Operations > RADIUS > Live Logs` за 30 секунд.'
      ],
      cliTitles: [
        'Trustpoint RadSec на Catalyst 9300 та перевірка SAN/EKU (симульована модель)',
        'Діагностика сховища сертифікатів ISE та CAP + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show crypto pki certificates` підтверджує наявність `Extended Key Usage: TLS Web Client Authentication` і `SAN: DNS Name`, а запис `12508` в ISE Live Logs виявляє знятий прапорець `Trust for authentication within ISE` на `CORP-ISSUING-SUBCA-01` у `Trusted Certificates`.',
      comparisonTable: {
        title: 'Матриця сховищ сертифікатів та прапорців довіри в Cisco ISE 3.4',
        headers: ['Сховище / прапорець ISE', 'Хто предʼявляє / використовує', 'Необхідні EKU / SAN', 'Наслідки помилкової конфігурації'],
        rows: [
          ['`System: Admin`', 'Web UI PAN/MnT/PSN, ERS API, міжузлова реплікація', '`Server Auth` + `Client Auth`, SAN=FQDN+IP', 'Перезапуск `ise-psc` при заміні; збій синхронізації кластера'],
          ['`System: EAP Authentication`', 'Вузли PSN під час PEAP / EAP-TLS / TEAP', '`Server Auth`, SAN=PSN FQDN', 'Клієнти відкидають серверний сертифікат ISE; масовий збій 802.1X'],
          ['`System: RADIUS DTLS`', 'Вузли PSN для RadSec (2083) Catalyst/WLC', '`Server Auth` + `Client Auth`, SAN=PSN FQDN', 'Збій TLS/DTLS-рукостискання RadSec між NAD і PSN'],
          ['`Trusted: Auth within ISE`', 'Ланцюжки Root/Sub-CA для клієнтів EAP-TLS/TEAP', 'CA BasicConstraints `CA:TRUE`', 'Усі входи 802.1X EAP-TLS падають (`Unknown CA`)'],
          ['`Trusted: Client Auth & Syslog`', 'CA клієнтських сертифікатів NAD RadSec і TLS Syslog', 'Ланцюжок CA, що підписує сертифікати NAD/Syslog', 'Комутатори RadSec не проходять mutual TLS (`bad_certificate`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ноутбуки зазнають збою автентифікації `EAP-TLS` в ISE Live Logs із кодом `12508 EAP-TLS handshake failed`, хоча `CORP-ISSUING-CA` присутній у `Trusted Certificates`',
          causes: [
            'На імпортованому Issuing Sub-CA або Root CA не увімкнено прапорець `Trust for authentication within ISE` (було позначено лише `Trust for client authentication and Syslog`).',
            'Або Issuing Sub-CA імпортовано без батьківського Offline Root CA у `Trusted Certificates`.'
          ],
          resolution: [
            'Перейдіть до `Administration > System > Certificates > Trusted Certificates`, відредагуйте Root CA та Issuing Sub-CA і увімкніть `Trust for authentication within ISE`.',
            'Перевірте цілісність повного ланцюжка (`Root -> Sub-CA -> Leaf`) та збіг часу NTP на PSN.'
          ]
        },
        {
          symptom:
            'Пристрої macOS/Windows під керуванням Intune успішно проходять TLS-рукостискання, але зазнають невдачі при пошуку авторизації в AD через `CAP`',
          causes: [
            'У `CAP` увімкнено `Binary Certificate Comparison`, але сертифікати Intune SCEP не записуються до атрибута `userCertificate` в AD.',
            'Або `Use Identity From` було встановлено на `Common Name`, тоді як Intune записав GUID у CN і помістив реальне імʼя хоста/UPN у `SAN`.'
          ],
          resolution: [
            'Зніміть прапорець `Binary Certificate Comparison` у `CAP` для пристроїв MDM/SCEP і перемкніть `Use Identity From` на `Subject Alternative Name (SAN)` (`UPN` або `DNS Name`).',
            'Для пристроїв лише в Entra ID (без AD) перемкніть перевірку на `Certificate-Only` або правила Intune MDM API / `Issuer` + `Template`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому імпорт Issuing Sub-CA до `Trusted Certificates` у Cisco ISE із позначеним лише прапорцем `Trust for client authentication and Syslog` усе одно зриває 100% входів `EAP-TLS`?',
          a: 'ISE суворо розмежовує прапорці довіри в `Trusted Certificates`. Прапорець `Trust for client authentication and Syslog` авторизує клієнтські сертифікати комутаторів RadSec і зовнішніх Syslog-серверів, тоді як перевірка клієнтських ланцюжків `EAP-TLS` і `TEAP` вимагає обовʼязкової позначки `Trust for authentication within ISE` на кожному Root і Issuing CA у ланцюжку.',
          difficulty: 'Senior'
        },
        {
          q: 'Як увімкнення `Binary Certificate Comparison` усередині `Certificate Authentication Profile` в ISE змінює запити до AD порівняно з вилученням `SAN`/`CN`?',
          a: 'Без Binary Comparison ISE зчитує рядок `SAN`/`CN` з валідованого X.509 сертифіката та опитує Active Directory лише щоб підтвердити існування обʼєкта й отримати його групи. Із увімкненим Binary Comparison ISE витягує бінарний атрибут `userCertificate` з AD і вимагає побітового збігу — це блокує відкликані чи видалені сертифікати до оновлення CRL, але зриває роботу клієнтів MDM/хмарного SCEP без запису в AD.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Cisco ISE вимагає окремого призначення ролей у `System Certificates` (`Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`), а не одного wildcard-сертифіката для всіх демонів?',
          a: 'Окремі привʼязки забезпечують криптографічну ізоляцію (вимоги до `EKU` та `SAN` різняться між EAP-серверами, RadSec-вузлами, HTTPS-порталами й pxGrid mutual TLS) і зменшують зону ураження: ротація `EAP Authentication` чи `Portal` залишає `Admin` активним, тоді як зміна привʼязки `Admin` перезапускає демон `ise-psc` на цьому вузлі.',
          difficulty: 'Senior'
        },
        {
          q: 'Кінцевий пристрій подає валідний корпоративний сертифікат X.509 від довіреного Sub-CA, але в ISE Live Logs зʼявляється помилка EKU — який OID не пройшов перевірку і чому це важливо для RadSec проти EAP-TLS?',
          a: 'ISE суворо перевіряє OID `Extended Key Usage (EKU)`: клієнти `EAP-TLS` повинні містити `Client Authentication (1.3.6.1.5.5.7.3.2)` — сертифікат лише з `Server Authentication (1.3.6.1.5.5.7.3.1)` або `Code Signing` відхиляється. Натомість сам сертифікат `EAP Authentication` ISE вимагає `Server Authentication`, а RadSec-комутатори (`RADIUS DTLS`) — `Client` (і часто `Server`) EKU.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розмежувати ролі System та Trusted Certificates у ISE і виправити CAP SAN/Binary',
        objectives: [
          'Розподілити ролі `Admin`, `EAP Authentication`, `RADIUS DTLS` і `Portal` на вузлі ISE.',
          'Діагностувати збій `CAP`, спричинений `Binary Certificate Comparison` і невідповідністю `CN` та `SAN`.'
        ],
        steps: [
          'Перевірте прапорці `Trusted Certificates` для дворівневого ланцюжка CA (`Root + Issuing Sub-CA`) і переконайтеся, що `Trust for authentication within ISE` увімкнено для `EAP-TLS`.',
          'Налаштуйте `Certificate Authentication Profile` із вилученням `SAN: DNS Name` без `Binary Certificate Comparison` для клієнтів Intune та порівняйте з профілем, де увімкнено `Binary Certificate Comparison`.',
          'Зіставте кроки `Operations > RADIUS > Live Logs` (`12508`, `12520`, `22056`), щоб підтвердити точні сигнатури відмов.'
        ]
      }
    },
    {
      title: 'Role magazynów System Certificates i Trusted Certificates w ISE, parsowanie EKU/SAN oraz powiązanie CAP',
      designBrief:
        'Rozdziel lokalne powiązania tożsamości ISE (`System Certificates`: `Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`, `SAML`) od zewnętrznych urzędów certyfikacji (`Trusted Certificates`) oraz opanuj ekstrakcję `SAN`/`UPN`/`EKU` i porównanie binarne w AD wewnątrz `Certificate Authentication Profile (CAP)`.',
      overview:
        'Nieproporcjonalnie duża część awarii 802.1X PKI w Cisco ISE wynika z pomylenia tego, co ISE *prezentuje* (`System Certificates`), z tym, komu ISE *ufa* (`Trusted Certificates`), albo z błędnych flag przeznaczenia na zaimportowanych łańcuchach CA. W sekcji `Administration > System > Certificates` każda rola ISE wiąże certyfikaty liści X.509 z konkretnymi demonami (`Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`, `ISE Messaging Service`), podczas gdy `Trusted Certificates` kontroluje walidację punktów końcowych, kontrolerów AD (`LDAPS`), serwerów Syslog oraz peerów RadSec. Następnie `Certificate Authentication Profile (CAP)` decyduje o parsowaniu `SAN` vs `Subject CN`, wymuszaniu OID `Extended Key Usage (EKU)` i opcjonalnym `Binary Certificate Comparison` względem atrybutu `userCertificate` w Active Directory.',
      keyConcepts: [
        {
          term: 'Separacja ról `System Certificates` (lokalna tożsamość węzła)',
          detail:
            'Każdy węzeł ISE utrzymuje osobne powiązania usług: `Admin` (HTTPS UI, ERS/OpenAPI, replikacja między węzłami), `EAP Authentication` (certyfikat serwera TLS podczas PEAP/EAP-TLS/TEAP), `RADIUS DTLS` (RadSec TCP 2083 / DTLS UDP 2083), `Portal` (Guest/BYOD/Sponsor HTTPS), `pxGrid` (broker pxGrid 2.0 WebSocket/REST) oraz `SAML`. Przypisanie jednego certyfikatu do wszystkich ról zwiększa promień awarii, ponieważ wymiana `Admin` restartuje proces `ise-psc`.'
        },
        {
          term: 'Magazyn `Trusted Certificates` i granularne flagi zaufania',
          detail:
            'Samo zaimportowanie Root lub Issuing Sub-CA do `Trusted Certificates` nie wystarcza — ISE wymusza jawne flagi celu: `Trust for authentication within ISE` (wymagane dla `EAP-TLS` / `TEAP` / certyfikatów klienckich `Admin`), `Trust for client authentication and Syslog` (wymagane dla przełączników RadSec Catalyst/WLC oraz bezpiecznego Syslog) oraz `Trust for authentication of Cisco Services`.'
        },
        {
          term: 'Ekstrakcja tożsamości w `Certificate Authentication Profile (CAP)` (`SAN` vs `CN`)',
          detail:
            '`CAP` pobiera identyfikator do wyszukiwania w AD/LDAP/Internal Users z pól X.509 — najlepsza praktyka wybiera `Subject Alternative Name (SAN)` (`Other Name - UPN` dla użytkowników lub `DNS Name` dla komputerów) zamiast `Subject Common Name (CN)`, gdyż nowoczesne profile MDM/Intune i Entra ID często wpisują w `CN` losowy GUID, przechowując właściwy identyfikator wyłącznie w `SAN`.'
        },
        {
          term: '`Binary Certificate Comparison` vs wyszukiwanie tylko po nazwie (`Certificate-Only`)',
          detail:
            'Włączenie `Identity Store` + `Binary Certificate Comparison` zmusza ISE do pobrania tablicy bajtów `userCertificate` z Active Directory i porównania jej bit po bicie z certyfikatem `EAP-TLS` — blokuje to usunięte lub ponownie wydane certyfikaty nawet przed aktualizacją CRL, ale zwiększa ruch LDAP i uniemożliwia logowanie urządzeń MDM/chmurowych bez wpisu `userCertificate` w AD.'
        },
        {
          term: 'Wymuszanie OID `Extended Key Usage (EKU)` (`Client Auth` vs `Server Auth`)',
          detail:
            'Rozszerzenia `EKU` według RFC 5280 wiążą cel kryptograficzny: certyfikaty `EAP Authentication` i `Portal` w ISE MUSZĄ posiadać `Server Authentication (1.3.6.1.5.5.7.3.1)`, klienci `EAP-TLS` — `Client Authentication (1.3.6.1.5.5.7.3.2)`, a peery RadSec wymagają obustronnego EKU oraz zgodności `SAN` IP/FQDN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: jasno rozdziel dwie płaszczyzny certyfikatów ISE: `System Certificates` (klucz prywatny + certyfikat liścia dla konkretnego demona na PSN/PAN/MnT) oraz `Trusted Certificates` (publiczne kotwice Root/Sub-CA replikowane przez `PAN` w całym klastrze). Wskaż wprost, że `Trust for authentication within ISE` obsługuje klientów `EAP-TLS`, a `Trust for client authentication and Syslog` przełączniki RadSec.',
        'Warunki wstępne: zsynchronizuj identycznie NTP na `PAN`, `MnT`, `PSN`, kontrolerach domeny AD oraz Issuing Sub-CA przed importem certyfikatów (rozjazd czasu `notBefore` po cichu zrywa TLS), wgraj pełny łańcuch CA (`Root + Issuing Sub-CA`) do `Trusted Certificates` przed związaniem certyfikatów końcowych i potwierdź łączność `LDAP`/`LDAPS` dla `CAP`.',
        'Ograniczenia platformy: jeden profil `CAP` w Cisco ISE obsługuje tylko JEDNO główne pole ekstrakcji, chyba że wiele profili `CAP` zostanie spiętych w `Identity Source Sequence` (np. `CAP_Machine_DNS` i `CAP_User_UPN` w `TEAP`). Dodatkowo `Binary Certificate Comparison` wymaga obecności dokładnego certyfikatu w atrybucie AD `userCertificate` (tylko auto-enrollment AD; nie zadziała dla Intune SCEP bez synchronizacji).',
        'Ostrzeżenie o ryzyku operacyjnym: odznaczenie `Trust for authentication within ISE` na Issuing Sub-CA (lub zaznaczenie wyłącznie `Trust for client authentication and Syslog`) powoduje natychmiastową awarię 100% logowań `EAP-TLS` i `TEAP` z komunikatem `12508 EAP-TLS handshake failed: Unknown CA`! Odwrotnie, włączenie `Binary Certificate Comparison` na współdzielonym `CAP` blokuje wszystkie urządzenia macOS/iOS/Entra-only bez atrybutu `userCertificate` w AD.',
        'Deterministyczny rollback: przed modyfikacją flag zaufania lub `CAP` wyeksportuj pakiety PEM `Trusted Certificates` oraz kopie `System Certificates` z kluczami prywatnymi. Jeśli nowy `CAP` zerwie dopasowanie w AD, przywróć poprzedni `CAP`/`ISS` w regule Authentication Policy i zweryfikuj logi w `Operations > RADIUS > Live Logs` w ciągu 30 sekund.'
      ],
      cliTitles: [
        'Trustpoint RadSec na Catalyst 9300 i kontrola SAN/EKU (model symulowany)',
        'Diagnostyka magazynów certyfikatów ISE i walidacja CAP + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show crypto pki certificates` potwierdza `Extended Key Usage: TLS Web Client Authentication` oraz `SAN: DNS Name`, a krok `12508` w ISE Live Logs ujawnia odznaczoną flagę `Trust for authentication within ISE` na `CORP-ISSUING-SUBCA-01` w `Trusted Certificates`.',
      comparisonTable: {
        title: 'Macierz ról magazynów certyfikatów i flag zaufania w Cisco ISE 3.4',
        headers: ['Magazyn / flaga ISE', 'Kto prezentuje / wykorzystuje', 'Wymagane EKU / SAN', 'Skutek błędnej konfiguracji'],
        rows: [
          ['`System: Admin`', 'Web UI PAN/MnT/PSN, ERS API, replikacja między węzłami', '`Server Auth` + `Client Auth`, SAN=FQDN+IP', 'Restart `ise-psc` przy zmianie; awaria synchronizacji klastra'],
          ['`System: EAP Authentication`', 'Węzły PSN obsługujące PEAP / EAP-TLS / TEAP', '`Server Auth`, SAN=PSN FQDN', 'Klienci odrzucają certyfikat serwera ISE; masowy pad 802.1X'],
          ['`System: RADIUS DTLS`', 'Węzły PSN obsługujące RadSec (2083) Catalyst/WLC', '`Server Auth` + `Client Auth`, SAN=PSN FQDN', 'Błąd uzgadniania TLS/DTLS RadSec między NAD a PSN'],
          ['`Trusted: Auth within ISE`', 'Łańcuchy Root/Sub-CA dla końcówek EAP-TLS/TEAP', 'CA BasicConstraints `CA:TRUE`', 'Wszystkie logowania 802.1X EAP-TLS odrzucone (`Unknown CA`)'],
          ['`Trusted: Client Auth & Syslog`', 'CA dla certyfikatów klienckich NAD RadSec i TLS Syslog', 'Łańcuch CA podpisujący certyfikaty NAD/Syslog', 'Przełączniki RadSec nie przechodzą mutual TLS (`bad_certificate`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Logowania `EAP-TLS` na laptopach kończą się w ISE Live Logs błędem `12508 EAP-TLS handshake failed`, mimo że `CORP-ISSUING-CA` znajduje się w `Trusted Certificates`',
          causes: [
            'Zaimportowane Issuing Sub-CA lub Root CA ma odznaczoną flagę `Trust for authentication within ISE` (zaznaczono jedynie `Trust for client authentication and Syslog`).',
            'Lub Issuing Sub-CA wgrano bez nadrzędnego Offline Root CA w `Trusted Certificates`.'
          ],
          resolution: [
            'Przejdź do `Administration > System > Certificates > Trusted Certificates`, edytuj oba certyfikaty CA i zaznacz `Trust for authentication within ISE`.',
            'Zweryfikuj kompletność łańcucha (`Root -> Sub-CA -> Leaf`) oraz synchronizację zegara NTP na węzłach PSN.'
          ]
        },
        {
          symptom:
            'Urządzenia macOS/Windows zarządzane przez Intune przechodzą TLS handshake, ale nie znajdują tożsamości w AD przy użyciu `CAP`',
          causes: [
            'W `CAP` zaznaczono `Binary Certificate Comparison`, a certyfikaty Intune SCEP nie są zapisywane w atrybucie `userCertificate` w AD.',
            'Lub `Use Identity From` ustawiono na `Common Name`, podczas gdy Intune wpisał GUID w CN i umieścił UPN/hosta w `SAN`.'
          ],
          resolution: [
            'Odznacz `Binary Certificate Comparison` w `CAP` dla urządzeń MDM/SCEP oraz zmień `Use Identity From` na `Subject Alternative Name (SAN)` (`UPN` lub `DNS Name`).',
            'Dla klientów wyłącznie chmurowych (Entra-only) przełącz `Identity Store` na `Certificate-Only` albo reguły Intune MDM API / `Issuer` + `Template`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zaimportowanie Issuing Sub-CA do `Trusted Certificates` w Cisco ISE z zaznaczoną wyłącznie opcją `Trust for client authentication and Syslog` nadal blokuje 100% logowań `EAP-TLS`?',
          a: 'ISE rygorystycznie rozdziela flagi przeznaczenia w `Trusted Certificates`. Opcja `Trust for client authentication and Syslog` uwierzytelnia przełączniki RadSec i bezpieczne serwery Syslog, natomiast walidacja łańcuchów klienckich `EAP-TLS` i `TEAP` wymaga zaznaczenia pola `Trust for authentication within ISE` na każdym Root i Issuing CA w łańcuchu.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób włączenie `Binary Certificate Comparison` w profilu `Certificate Authentication Profile` zmienia zapytania do AD względem samej ekstrakcji `SAN`/`CN`?',
          a: 'Bez Binary Comparison ISE wyciąga z zaufanego certyfikatu X.509 ciąg `SAN`/`CN` i sprawdza w AD jedynie istnienie konta oraz przynależność do grup. Z włączonym Binary Comparison ISE pobiera z AD binarny atrybut `userCertificate` i wymaga identyczności co do bitu — blokując unieważnione lub nadpisane certyfikaty bez czekania na CRL, lecz łamiąc urządzenia MDM/SCEP bez wpisu w AD.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Cisco ISE wymaga osobnych przypisań ról w `System Certificates` (`Admin`, `EAP Authentication`, `RADIUS DTLS`, `Portal`, `pxGrid`) zamiast jednego wspólnego certyfikatu wildcard dla wszystkich demonów?',
          a: 'Osobne powiązania wymuszają izolację kryptograficzną (`EKU` i `SAN` różnią się między serwerem EAP, peerami RadSec, portalami HTTPS i pxGrid mutual TLS) oraz ograniczają skutki zmian: rotacja certyfikatu `EAP Authentication` lub `Portal` utrzymuje działanie `Admin`, natomiast każda zmiana przypisania `Admin` restartuje aplikację `ise-psc` na tym węźle.',
          difficulty: 'Senior'
        },
        {
          q: 'Punkt końcowy prezentuje ważny korporacyjny certyfikat X.509 podpisany przez zaufane Sub-CA, ale ISE Live Logs zgłaszają błąd EKU — jaki OID zawiódł i dlaczego ma to znaczenie dla RadSec vs EAP-TLS?',
          a: 'ISE sprawdza dokładnie OID `Extended Key Usage (EKU)`: punkty końcowe `EAP-TLS` muszą posiadać `Client Authentication (1.3.6.1.5.5.7.3.2)` — certyfikat mający wyłącznie `Server Authentication (1.3.6.1.5.5.7.3.1)` lub `Code Signing` zostaje odrzucony. Odwrotnie, certyfikat `EAP Authentication` samego ISE wymaga `Server Authentication`, a przełączniki RadSec (`RADIUS DTLS`) potrzebują EKU `Client` (i często `Server`).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozdzielenie ról System i Trusted Certificates w ISE oraz naprawa CAP SAN/Binary',
        objectives: [
          'Zmapować role `Admin`, `EAP Authentication`, `RADIUS DTLS` i `Portal` na węźle ISE.',
          'Zdiagnozować błąd `CAP` wynikający z `Binary Certificate Comparison` oraz rozbieżności `CN` i `SAN`.'
        ],
        steps: [
          'Zweryfikuj flagi `Trusted Certificates` dla dwupoziomowego łańcucha CA (`Root + Issuing Sub-CA`) i upewnij się, że `Trust for authentication within ISE` jest włączone dla `EAP-TLS`.',
          'Skonfiguruj `Certificate Authentication Profile` pobierający `SAN: DNS Name` bez `Binary Certificate Comparison` dla klientów Intune i przetestuj go wobec profilu z włączoną opcją `Binary Certificate Comparison`.',
          'Porównaj kroki w `Operations > RADIUS > Live Logs` (`12508`, `12520`, `22056`), potwierdzając dokładne sygnatury błędów.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. ise-cert-profile-adcs-scep-est-byod
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-cert-profile-adcs-scep-est-byod',
    {
      title: 'Видача сертифікатів в ISE: SCEP-проксі AD CS/NDES, Internal CA BYOD та EST (RFC 7030)',
      designBrief:
        'Побудуйте автоматизовану видачу сертифікатів у Cisco ISE 3.4 — порівняйте SCEP RA через ISE Internal CA для BYOD, зовнішній проксі AD CS + NDES з видачею одноразових паролів, сучасний протокол EST (RFC 7030) для комутаторів та IoT, а також інтеграцію MDM SCEP API.',
      overview:
        'Масштабування `EAP-TLS` у великому підприємстві зупиняється, якщо розгортати сертифікати вручну. Cisco ISE 3.4 підтримує чотири основні моделі автоматичного випуску: (1) вбудований **ISE Internal CA** у ролі SCEP Registration Authority (`RA`) під час онбордингу BYOD (Single-SSID або Dual-SSID); (2) зовнішній **Microsoft AD CS + NDES** через `SCEP RA Profile`, де ISE забирає одноразовий SCEP challenge password від імені автентифікованого користувача, не відкриваючи облікові дані NDES; (3) **EST (Enrollment over Secure Transport — RFC 7030)** поверх HTTPS TLS для Catalyst NAD і шлюзів IoT/OT; та (4) **MDM PKCS/SCEP** (Intune/Jamf) у поєднанні з API відповідності MDM у ISE для керованих корпоративних пристроїв.',
      keyConcepts: [
        {
          term: 'ISE Internal CA та BYOD-онбординг Single-SSID проти Dual-SSID',
          detail:
            'У сценарії BYOD клієнт підключається до мережі (через PEAP або портал), отримує `url-redirect` на BYOD Portal, проходить автентифікацію AD/MFA та завантажує агент **Network Supplicant Provisioning (NSP)** (або профіль iOS/macOS mobileconfig), який витягує сертифікат через SCEP, після чого ISE надсилає `CoA-Reauth` для переходу на `EAP-TLS`.'
        },
        {
          term: 'Зовнішній проксі AD CS + NDES `SCEP RA Profile` у ISE',
          detail:
            'Коли політика безпеки забороняє окремий ISE Internal CA для BYOD, у `Administration > System > Certificates > SCEP RA Profiles` налаштовують вказівку на Windows `NDES` (`mscep_admin` / `mscep.dll`). ISE автентифікується на `mscep_admin` сервісним обліковим записом, бере одноразовий SCEP challenge password і вставляє його до пакета NSP, ховаючи сам NDES за ISE.'
        },
        {
          term: 'Enrollment over Secure Transport (`EST`, RFC 7030) у ISE 3.3 / 3.4',
          detail:
            'EST замінює незашифрований HTTP SCEP (`RFC 8894`) захищеними TLS 1.2/1.3 кінцевими точками `/cacerts`, `/simpleenroll` та `/simplereenroll` (порт `8443` або виділений сервіс EST). Комутатори Catalyst 9000 та промислові шлюзи використовують `EST` для безконтактного оновлення клієнтських сертифікатів RadSec/802.1X через наявний сертифікат (`mTLS`).'
        },
        {
          term: 'Розвантаження на MDM SCEP/PKCS (`Intune` / `Jamf`) проти порталу ISE',
          detail:
            'Для керованих ноутбуків і смартфонів випуск сертифікатів напряму через Intune Cloud PKI / NDES Connector або Jamf Pro усуває складнощі BYOD-порталу ISE. ISE лише перевіряє виданий MDM сертифікат через `Trusted Certificates` + `CAP` (`SAN`) та опційно зчитує статус `MDM:DeviceCompliant = true` через REST/MDM API.'
        },
        {
          term: 'Гонка переавтентифікації Single-SSID BYOD та блокування профілю supplicant',
          detail:
            'Під час Single-SSID BYOD (`PEAP` -> `NSP` -> `EAP-TLS`), якщо правило Authorization Policy не перевіряє `NetworkAccess:EapAuthentication == EAP-TLS` вище правила BYOD-редиректу або Windows/macOS кешує старі облікові дані PEAP, пристрій нескінченно повертається на BYOD Portal після `CoA`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розрізняйте *керовані корпоративні пристрої* (автоматичний випуск Intune/AD CS, де ISE виступає лише перевіряючою стороною EAP-TLS), *некеровані BYOD* (ISE працює SCEP RA-проксі через NSP) і *мережеве обладнання / IoT* (`EST` RFC 7030 поверх TLS). Поясніть, чому `mscep_admin` залишається ізольованим за вузлами PSN.',
        'Передумови: для AD CS NDES перевірте доступність `mscep.dll` + `mscep_admin` з кожного PSN, синхронізуйте час (`< 5 хв`), узгодьте `Minimum Key Size` шаблону `NDES` (`>= 2048 RSA` або `ECDSA P-256`) із `Certificate Provisioning Profile` в ISE та дозвольте DNS, DHCP і порти ISE-порталу у `url-redirect-acl`.',
        'Обмеження платформи: стандартна конфігурація Windows `NDES` кешує лише 5 одночасних SCEP challenge password (`ChallengePasswordMaxCount = 5`) із терміном дії 60 хвилин — під час масового підключення студентів чи офісу NDES зупиняється, доки ліміти реєстру не збільшено (`MSCEP`) або не використано ISE Internal CA / Cloud PKI. Вбудований ISE Internal CA обмежується продуктивністю CPU вузлів PAN/PSN.',
        'Попередження про операційний ризик: ніколи не відкривайте URL `mscep_admin` сервера NDES напряму в гостьових або користувацьких VLAN — будь-хто, хто дістанеться до `mscep_admin` з перехопленим чи кешованим доступом, зможе випускати довільні сертифікати AD CS! Також заміна Sub-CA ISE Internal CA без підготовки повторної реєстрації миттєво обірве доступ усім чинним BYOD-клієнтам NSP.',
        'Детермінований відкат: зберігайте резервний режим Dual-SSID BYOD або сумісність `PEAP`/`Allowed Protocols` під час переходу на NSP/NDES. Щоб зупинити збійний профіль `Certificate Provisioning Profile`, перемкніть Authorization Profile з `BYOD_Redirect` назад на базовий доступ і очистіть завислі кеші `NDES`.'
      ],
      cliTitles: [
        'Реєстрація EST (RFC 7030) на Catalyst 9300 та проксі NDES SCEP RA в ISE (модель)',
        'Перевірка видачі сертифікатів EST / BYOD + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show crypto pki trustpoints` підтверджує активну реєстрацію `EST RFC 7030` (`Enrolled`), а ISE Live Logs фіксують чотирикроковий перехід Single-SSID BYOD (`PEAP -> BYOD_Portal_Redirect -> NDES SCEP -> CoA-Reauth -> EAP-TLS`).',
      comparisonTable: {
        title: 'Порівняння корпоративних архітектур видачі сертифікатів для ISE',
        headers: ['Модель видачі', 'Транспорт і протокол', 'Найкращі цільові пристрої', 'Ключові нюанси масштабу / безпеки'],
        rows: [
          ['`ISE Internal CA (SCEP)`', 'HTTP SCEP через ISE NSP / Portal', 'Малі й середні парки BYOD без AD CS', 'ISE PSN виконує роль CA; спрощене керування PKI проти AD CS'],
          ['`External AD CS + NDES RA`', 'ISE запитує `mscep_admin`, клієнт виконує SCEP', 'Корпоративний BYOD під корпоративним PKI', 'Ліміт 5 паролів NDES за замовчуванням гальмує масовий онбординг'],
          ['`EST (RFC 7030)`', 'HTTPS TLS 1.2/1.3 (`/simpleenroll`)', 'Комутатори Catalyst 9K RadSec, шлюзи Linux/IoT', 'Потребує початкової довіри або `mTLS` для автооновлення'],
          ['`MDM PKCS/SCEP (Intune/Jamf)`', 'MDM Cloud PKI / Intune NDES Connector', 'Корпоративні ноутбуки, iOS, macOS, Android', 'Без порталу ISE; потрібна інтеграція MDM API відповідності']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Користувачі BYOD зазнають збою на етапі випуску сертифіката в агента NSP із помилкою `NDES failed to issue challenge password`',
          causes: [
            'Більше 5 користувачів звернулися до Windows NDES одночасно протягом 60 хвилин, вичерпавши стандартний ліміт `ChallengePasswordMaxCount`.',
            'Або сервісний обліковий запис `svc-ise-ndes` втратив права читання IIS `mscep_admin`, чи шаблон сертифіката `NDES` не має дозволу Enroll.'
          ],
          resolution: [
            'Перевірте `ise-psc.log` у ISE та логи IIS / Event Viewer на NDES щодо кодів `403`/`500` на `/certsrv/mscep_admin/`.',
            'Збільште `ChallengePasswordMaxCount` у реєстрі NDES (наприклад, до `500`) і переконайтеся, що `url-redirect-acl` пропускає DNS та порти порталу ISE (`8443`/`8905`).'
          ]
        },
        {
          symptom:
            'Клієнти Single-SSID BYOD успішно завантажують сертифікат через NSP, але після перепідключення знову потрапляють у `BYOD_Portal_Redirect`',
          causes: [
            'Профіль Wi-Fi/дротового supplicant не перемкнувся на `EAP-TLS` (залишився `PEAP-MSCHAPv2`), АБО правило AuthZ для `EAP-TLS` розташоване нижче правила редиректу BYOD.'
          ],
          resolution: [
            'Перевірте в ISE Live Logs, що після `CoA` сесія використовує `EAP-TLS` (а не `PEAP`), і розмістіть правило AuthZ `EAP-TLS` вище правила `BYOD_Portal_Redirect`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому проксі-архітектура AD CS `NDES` у BYOD-сценарії ISE дозволяє уникнути прямого відкриття Issuing CA для недовірених гостьових/BYOD підмереж?',
          a: 'ISE виконує роль автентифікованого Registration Authority (RA) проксі: пристрій спочатку проходить логін на BYOD-порталі ISE, після чого сам PSN через ізольовану мережу керування забирає одноразовий challenge password у `mscep_admin` NDES — ніколи не відкриваючи `mscep_admin` або DCOM/RPC порти Issuing CA в недовірені клієнтські VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте робочий процес `EST (RFC 7030)` у Cisco ISE із застарілим `SCEP` для видачі 802.1X-сертифікатів комутаторам Catalyst 9000 та шлюзам IoT.',
          a: 'Застарілий SCEP (`RFC 8894`) працює поверх відкритого HTTP з одноразовими паролями та обгорткою PKCS#7, ускладнюючи автоматичне перевипущення. `EST (RFC 7030)` працює нативно поверх HTTPS TLS 1.2/1.3, підтримує безконтактне оновлення (`/simplereenroll`) з автентифікацією наявним сертифікатом mTLS і підтримує сучасні набори шифрів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому корпоративні архітектори дедалі частіше відмовляються від SCEP на базі ISE Internal CA на користь Intune/Jamf MDM PKCS/SCEP + ISE MDM API?',
          a: 'ISE Internal CA привʼязаний до життєвого циклу самого ISE та не має повноцінного корпоративного управління HSM/CRL/шаблонами, а портали BYOD NSP часто конфліктують із рандомізацією MAC та подавленням captive-порталів у сучасних мобільних ОС. MDM PKCS/SCEP тихо доставляє сертифікати `EAP-TLS` ще до першого входу в корпоративну мережу.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка точна послідовність кроків у потоці Single-SSID BYOD переводить ноутбук із початкової сесії PEAP/Portal у `EAP-TLS` без збоїв повторного асоціювання?',
          a: '1) Ноутбук підключається через `PEAP` і потрапляє на правило AuthZ з умовою `EapAuthentication != EAP-TLS`, отримуючи `url-redirect` на BYOD Portal; 2) Користувач входить і запускає `NSP`, який створює профіль `EAP-TLS` і випускає сертифікат через ISE/NDES SCEP; 3) ISE надсилає `CoA-Reauth` (`UDP 1700`), і клієнт автоматично переавтентифікується через `EAP-TLS`, потрапляючи на вище за рангом правило `EAP-TLS`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Змоделювати реєстрацію EST та перехід Single-SSID BYOD SCEP у ISE',
        objectives: [
          'Налаштувати trustpoint `EST` (`RFC 7030`) на IOS-XE та перевірити його статус.',
          'Простежити пріоритет правил Single-SSID BYOD `PEAP -> Redirect -> SCEP -> CoA -> EAP-TLS`.'
        ],
        steps: [
          'Створіть `TP_ISE_EST` на Catalyst 9300 із посиланням на `https://est.corp.example:8443/.well-known/est` і перевірте `show crypto pki trustpoints`.',
          'Упорядкуйте два правила авторизації в ISE: Правило 1 (`EapAuthentication == EAP-TLS` -> `Permit_Corp`) вище Правила 2 (`AD_Employees` -> `BYOD_Redirect`).',
          'Пройдіть офлайн-трасу Live Logs до та після `CoA-Reauth`, переконавшись, що Правило 1 перехоплює сесію після видачі сертифіката.'
        ]
      }
    },
    {
      title: 'Wdrażanie certyfikatów w ISE: proxy SCEP AD CS/NDES, Internal CA BYOD oraz EST (RFC 7030)',
      designBrief:
        'Zaprojektuj zautomatyzowane wydawanie certyfikatów końcówek w Cisco ISE 3.4 — porównując procesy SCEP RA na ISE Internal CA dla BYOD, pośrednictwo haseł jednorazowych z zewnętrznego AD CS + NDES, nowoczesny protokół EST (RFC 7030) dla przełączników i IoT oraz integrację MDM SCEP API.',
      overview:
        'Wdrażanie `EAP-TLS` na skalę korporacyjną upada przy ręcznej dystrybucji certyfikatów. Cisco ISE 3.4 oferuje cztery główne wzorce automatyzacji: (1) wbudowane **ISE Internal CA** działające jako SCEP Registration Authority (`RA`) podczas onboardingu BYOD (Single-SSID lub Dual-SSID); (2) zewnętrzne **Microsoft AD CS + NDES** w `SCEP RA Profile`, gdzie ISE pobiera jednorazowe hasła SCEP w imieniu uwierzytelnionego użytkownika bez ujawniania poświadczeń NDES; (3) **EST (Enrollment over Secure Transport — RFC 7030)** po HTTPS TLS dla przełączników Catalyst NAD i bramek IoT/OT; oraz (4) **MDM PKCS/SCEP** (Intune/Jamf) z odpytywaniem zgodności przez MDM API w ISE dla urządzeń zarządzanych.',
      keyConcepts: [
        {
          term: 'ISE Internal CA oraz onboarding BYOD Single-SSID vs Dual-SSID',
          detail:
            'W BYOD końcówka łączy się z siecią (często przez PEAP lub profil gościnny), otrzymuje `url-redirect` do BYOD Portal, loguje się przez AD/MFA i uruchamia agenta **Network Supplicant Provisioning (NSP)** (lub profil iOS/macOS mobileconfig), aby pobrać certyfikat przez SCEP — następnie ISE wysyła `CoA-Reauth` i przełącza sesję na `EAP-TLS`.'
        },
        {
          term: 'Pośrednictwo zewnętrznego AD CS + NDES w `SCEP RA Profile`',
          detail:
            'Gdy polityka bezpieczeństwa zabrania prowadzenia osobnego ISE Internal CA dla BYOD, w `Administration > System > Certificates > SCEP RA Profiles` wskazuje się serwer Windows `NDES` (`mscep_admin` / `mscep.dll`). ISE uwierzytelnia się w `mscep_admin` kontem serwisowym, pobiera jednorazowy challenge password SCEP i wstrzykuje go do konfiguracji NSP, ukrywając sam NDES za ISE.'
        },
        {
          term: 'Enrollment over Secure Transport (`EST`, RFC 7030) w ISE 3.3 / 3.4',
          detail:
            'EST zastępuje nieszyfrowany HTTP SCEP (`RFC 8894`) chronionymi przez TLS 1.2/1.3 punktami `/cacerts`, `/simpleenroll` i `/simplereenroll` (port `8443` lub dedykowana usługa EST). Przełączniki Catalyst 9000 oraz bramki przemysłowe używają `EST` do bezdotykowego odnawiania certyfikatów RadSec/802.1X przy użyciu obecnego certyfikatu urządzenia (`mTLS`).'
        },
        {
          term: 'Odciążenie do MDM SCEP/PKCS (`Intune` / `Jamf`) vs portal ISE',
          detail:
            'Dla zarządzanych laptopów i smartfonów dystrybucja certyfikatów bezpośrednio przez Intune Cloud PKI / NDES Connector lub Jamf Pro całkowicie eliminuje tarcie portalu BYOD w ISE. ISE weryfikuje wdrożony przez MDM certyfikat przez `Trusted Certificates` + `CAP` (`SAN`) i opcjonalnie sprawdza `MDM:DeviceCompliant = true` po REST/MDM API.'
        },
        {
          term: 'Wyścigi ponownego uwierzytelnienia Single-SSID BYOD i blokada profilu supplicanta',
          detail:
            'Podczas Single-SSID BYOD (`PEAP` -> `NSP` -> `EAP-TLS`), jeśli reguła Authorization Policy nie sprawdza `NetworkAccess:EapAuthentication == EAP-TLS` powyżej reguły przekierowania BYOD albo system Windows/macOS zapamiętał stare poświadczenia PEAP, urządzenie zapętla się z powrotem na BYOD Portal po `CoA`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: oddziel *zarządzane końcówki firmowe* (auto-enrollment Intune/AD CS, gdzie ISE jest wyłącznie stroną ufającą w EAP-TLS) od *niezarządzanego BYOD* (ISE działa jako proxy SCEP RA przez NSP) oraz *infrastruktury sieciowej / IoT* (`EST` RFC 7030 po TLS). Podkreśl, dlaczego `mscep_admin` pozostaje za węzłami PSN poza zasięgiem użytkowników.',
        'Warunki wstępne: dla integracji AD CS NDES sprawdź osiągalność `mscep.dll` + `mscep_admin` z każdego PSN, zsynchronizuj zegary (`< 5 min`), dopasuj `Minimum Key Size` szablonu `NDES` (`>= 2048 RSA` lub `ECDSA P-256`) do `Certificate Provisioning Profile` w ISE i dopuść DNS, DHCP oraz porty portalu ISE w `url-redirect-acl`.',
        'Ograniczenia platformy: domyślna konfiguracja Windows `NDES` przechowuje w pamięci tylko 5 jednoczesnych haseł SCEP (`ChallengePasswordMaxCount = 5`) wygasających po 60 minutach — przy masowym onboardingu studentów lub biura NDES zacina się do czasu zwiększenia limitów rejestru (`MSCEP`) albo użycia ISE Internal CA / Cloud PKI. Wydajność ISE Internal CA zależy od rdzeni CPU węzłów PAN/PSN.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie wystawiaj adresu `mscep_admin` serwera NDES bezpośrednio w sieciach gościnnych ani klienckich VLAN — każdy, kto uzyska dostęp do `mscep_admin` z buforowanymi uprawnieniami, może wystawiać dowolne certyfikaty AD CS! Podobnie wymiana Sub-CA w ISE Internal CA bez planu ponownej rejestracji natychmiast unieważni certyfikaty wszystkich istniejących urządzeń BYOD NSP.',
        'Deterministyczny rollback: utrzymuj zapasowy tryb Dual-SSID BYOD lub tymczasową kompatybilność `PEAP`/`Allowed Protocols` podczas wdrażania NSP/NDES. Aby wycofać błędny `Certificate Provisioning Profile`, przełącz Authorization Profile z `BYOD_Redirect` z powrotem na standardowy dostęp i wyczyść zablokowane bufory wyzwań `NDES`.'
      ],
      cliTitles: [
        'Rejestracja EST (RFC 7030) na Catalyst 9300 i proxy NDES SCEP RA w ISE (model)',
        'Weryfikacja wydawania certyfikatów EST / BYOD + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show crypto pki trustpoints` potwierdza rejestrację `EST RFC 7030` (`Enrolled`), a ISE Live Logs odtwarzają czteroetapowe przejście Single-SSID BYOD (`PEAP -> BYOD_Portal_Redirect -> NDES SCEP -> CoA-Reauth -> EAP-TLS`).',
      comparisonTable: {
        title: 'Porównanie korporacyjnych modeli wydawania certyfikatów w ISE',
        headers: ['Wzorzec wydawania', 'Transport i protokół', 'Najlepsze urządzenia docelowe', 'Kluczowe ograniczenia skali / bezpieczeństwa'],
        rows: [
          ['`ISE Internal CA (SCEP)`', 'HTTP SCEP przez ISE NSP / Portal', 'Małe i średnie wdrożenia BYOD bez AD CS', 'ISE PSN pełni rolę CA; skromniejsze zarządzanie PKI vs AD CS'],
          ['`External AD CS + NDES RA`', 'ISE odpytuje `mscep_admin`, klient robi SCEP', 'Korporacyjny BYOD spięty z firmowym PKI', 'Domyślny limit 5 haseł NDES blokuje masowy onboarding'],
          ['`EST (RFC 7030)`', 'HTTPS TLS 1.2/1.3 (`/simpleenroll`)', 'Przełączniki Catalyst 9K RadSec, bramki Linux/IoT', 'Wymaga zaufania startowego lub `mTLS` przy odnawianiu'],
          ['`MDM PKCS/SCEP (Intune/Jamf)`', 'MDM Cloud PKI / Intune NDES Connector', 'Laptopy firmowe, iOS, macOS, Android', 'Zero portali ISE; wymaga integracji API zgodności MDM']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Użytkownicy BYOD doświadczają błędu na etapie pobierania certyfikatu przez agenta NSP z komunikatem `NDES failed to issue challenge password`',
          causes: [
            'Ponad 5 użytkowników wywołało Windows NDES jednocześnie w ciągu 60 minut, wyczerpując domyślny limit `ChallengePasswordMaxCount`.',
            'Lub konto serwisowe `svc-ise-ndes` utraciło uprawnienia do `mscep_admin` w IIS albo szablon `NDES` nie zezwala na Enroll.'
          ],
          resolution: [
            'Sprawdź logi `ise-psc.log` w ISE oraz dziennik IIS / Event Viewer na NDES pod kątem błędów `403`/`500` pod `/certsrv/mscep_admin/`.',
            'Zwiększ wartość `ChallengePasswordMaxCount` w rejestrze NDES (np. do `500`) i upewnij się, że `url-redirect-acl` przepuszcza DNS oraz porty portalu ISE (`8443`/`8905`).'
          ]
        },
        {
          symptom:
            'Klienci Single-SSID BYOD kończą pobieranie certyfikatu NSP, lecz po ponownym połączeniu wracają do `BYOD_Portal_Redirect` zamiast uzyskać pełny dostęp',
          causes: [
            'Profil Wi-Fi/przewodowy supplicanta nie przełączył się na `EAP-TLS` (nadal używa `PEAP-MSCHAPv2`) LUB reguła AuthZ dla `EAP-TLS` znajduje się poniżej reguły przekierowania BYOD.'
          ],
          resolution: [
            'Sprawdź w ISE Live Logs, czy sesja po `CoA` raportuje `EAP-TLS` (zamiast `PEAP`), i umieść regułę AuthZ `EAP-TLS` nad regułą `BYOD_Portal_Redirect`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architektura proxy AD CS `NDES` wewnątrz ISE BYOD pozwala uniknąć bezpośredniego wystawiania Issuing CA niezaufanym sieciom gościnnym/BYOD?',
          a: 'ISE pełni rolę uwierzytelnionego pośrednika Registration Authority (RA): końcówka najpierw loguje się na portalu BYOD w ISE, po czym to węzeł PSN przez odizolowaną sieć zarządzania pobiera jednorazowy challenge password z `mscep_admin` NDES — nigdy nie wystawiając `mscep_admin` ani portów DCOM/RPC Issuing CA wprost do niezaufanych VLAN-ów BYOD.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj proces rejestracji `EST (RFC 7030)` w Cisco ISE ze starszym `SCEP` przy wdrażaniu certyfikatów 802.1X na przełącznikach Catalyst 9000 oraz bramkach IoT.',
          a: 'Starszy SCEP (`RFC 8894`) działa po otwartym HTTP z hasłami jednorazowymi i kopertą PKCS#7, co utrudnia automatyzację odnowień. `EST (RFC 7030)` działa natywnie po HTTPS TLS 1.2/1.3, obsługuje bezdotykowe odnawianie (`/simplereenroll`) uwierzytelnione obecnym certyfikatem mTLS urządzenia oraz wymusza nowoczesne zestawy szyfrów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci korporacyjni coraz częściej odchodzą od terminowania SCEP BYOD na ISE Internal CA na rzecz Intune/Jamf MDM PKCS/SCEP + ISE MDM API?',
          a: 'ISE Internal CA jest związane z cyklem życia samego klastra ISE i nie dorównuje pełnemu nadzorowi korporacyjnego PKI (HSM/CRL/szablony), a portale BYOD NSP często zawodzą przez losowe adresy MAC i tłumienie captive portali w nowoczesnych OS. MDM PKCS/SCEP cicho wdraża certyfikaty `EAP-TLS` zanim laptop dotknie sieci kampusowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka dokładna sekwencja w procesie Single-SSID BYOD przenosi laptopa z początkowej sesji PEAP/Portal do `EAP-TLS` bez błędów ponownego łączenia?',
          a: '1) Laptop łączy się przez `PEAP` i trafia w regułę AuthZ sprawdzającą `EapAuthentication != EAP-TLS`, otrzymując `url-redirect` do BYOD Portal; 2) Użytkownik loguje się i pobiera `NSP`, który konfiguruje profil `EAP-TLS` i uzyskuje certyfikat przez ISE/NDES SCEP; 3) ISE wysyła `CoA-Reauth` (`UDP 1700`), a supplicant automatycznie przechodzi na `EAP-TLS`, trafiając w wyższą regułę `EAP-TLS`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modelowanie rejestracji EST oraz przejścia Single-SSID BYOD SCEP w ISE',
        objectives: [
          'Skonfigurować trustpoint `EST` (`RFC 7030`) w IOS-XE i zweryfikować jego status.',
          'Prześledzić kolejność reguł Single-SSID BYOD `PEAP -> Redirect -> SCEP -> CoA -> EAP-TLS`.'
        ],
        steps: [
          'Utwórz `TP_ISE_EST` na Catalyst 9300 wskazujący na `https://est.corp.example:8443/.well-known/est` i sprawdź `show crypto pki trustpoints`.',
          'Ustaw dwie reguły autoryzacji w ISE: Reguła 1 (`EapAuthentication == EAP-TLS` -> `Permit_Corp`) nad Regułą 2 (`AD_Employees` -> `BYOD_Redirect`).',
          'Przejdź ślad Live Logs przed i po `CoA-Reauth`, potwierdzając przechwycenie sesji przez Regułę 1 po uzyskaniu certyfikatu.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. ise-crl-ocsp-revocation-failure-modes
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-crl-ocsp-revocation-failure-modes',
    {
      title: 'Кешування CRL у ISE, перевірка OCSP Responder, пастка Nonce у AD CS та інженерія відмовостійкості',
      designBrief:
        'Запобігайте масовим блокуванням 802.1X EAP-TLS через збої перевірки відкликання PKI — опануйте кешування завантажень CRL у ISE, відхилення `Nonce` у Microsoft AD CS OCSP, перевірку EKU `id-kp-OCSPSigning`, маршрутизацію з інтерфейсу PSN та компроміс `Never fail if OCSP/CRL unreachable`.',
      overview:
        'Перевірка відкликання сертифікатів — найтихіша причина масштабних збоїв продуктивного `EAP-TLS`: кампус може стабільно працювати пів року, доки в Offline Root CRL не спливе `NextUpdate`, AD CS OCSP Responder не почне відхиляти розширення `Nonce` від ISE або міжмережевий екран не заблокує HTTP-запити з `GigabitEthernet0` вузла PSN. У Cisco ISE 3.4 політика відкликання охоплює три рівні: `Trusted Certificates` (розклад `Download CRL` і `CRL Distribution URL`), `OCSP Services` (перемикач `Nonce` і довіра до респондера) та кожен `Certificate Authentication Profile (CAP)` (`Use OCSP`, `Use CRL`, `Never fail if OCSP/CRL is unreachable`). Розуміння кешування PSN і порядку відкату рятує від ранкового паралічу мережі.',
      keyConcepts: [
        {
          term: 'Кешування CRL у ISE проти `Bypass CRL Cache` та закінчення `NextUpdate`',
          detail:
            'Кожен PSN завантажує CRL із `CDP` центру сертифікації (або перевизначеного URL у `Trusted Certificates`) за розкладом (`Automatic Download` кожні `N` годин чи `Bypass CRL cache` на `NextUpdate`). Критично: якщо термін `NextUpdate` кореневого або підпорядкованого CRL минув (наприклад, Offline Root CRL не перепідписали вчасно), ISE визнає CRL застарілим і відкидає ВСІ сертифікати цього CA при суворій перевірці!'
        },
        {
          term: 'Пастка розширення `Nonce` у Microsoft AD CS OCSP',
          detail:
            'За замовчуванням OCSP-клієнт Cisco ISE додає до запитів криптографічний `Nonce` (`RFC 6960`) проти атак відтворення, тоді як Microsoft AD CS Online Responder за замовчуванням вимикає відповіді з Nonce (щоб кешувати підписані OCSP-відповіді для масштабу). Якщо не зняти `Include Nonce` у профілі `OCSP Client Profile` ISE (або не увімкнути Nonce в AD CS), КОЖНА перевірка `EAP-TLS` падає з помилкою `OCSP Nonce mismatch`!'
        },
        {
          term: 'Сертифікат підпису OCSP (`id-kp-OCSPSigning`) і ланцюжок довіри `AIA`',
          detail:
            'Вузли ISE PSN повинні перевіряти цифровий підпис самої відповіді OCSP: делегований сертифікат респондера має містити EKU `OCSP Signing (1.3.6.1.5.5.7.3.9)`, бути виданим CA із `Trusted Certificates` і відповідати налаштуванням `OCSP Services` — інакше ISE реєструє `12516 OCSP responder signature verification failed`.'
        },
        {
          term: 'Порядок перевірки в `CAP` ISE та політика Fail-Open проти Fail-Closed',
          detail:
            'У `Certificate Authentication Profile` налаштовують `Use OCSP` (перевіряється першим за AIA або явною службою OCSP), резервний `Use CRL` та ключовий параметр живучості: `Reject if OCSP/CRL unreachable` (fail-closed, максимальна суворість) проти `Never fail if OCSP/CRL is unreachable` (fail-open живучість кампусу під час коротких робіт на PKI).'
        },
        {
          term: 'Вихідний інтерфейс PSN (`GigabitEthernet0`) і обхід проксі',
          detail:
            'На відміну від адміністраторської сесії з браузера, запити `OCSP` (`HTTP/80`) і `CDP CRL` (`HTTP/80` або `LDAP/389`) виходять безпосередньо з інтерфейсу `GigabitEthernet0` КОЖНОГО вузла **PSN**. Використання `https://` у полях CDP/AIA створює циклічні TLS-залежності і зазвичай ламається на PSN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте точний скінченний автомат перевірки на кожному рукостисканні: коли в `CAP` першим іде `OCSP`, PSN читає URL OCSP із `AIA` (або профілю `OCSP Service`), надсилає запит `HTTP/80` (із `Nonce` або без), перевіряє EKU підписувача `1.3.6.1.5.5.7.3.9` через `Trusted Certificates`, кешує відповідь до `nextUpdate` і переходить на `CRL` лише за наявності резерву.',
        'Передумови: переконайтеся, що всі розширення `CDP` та `AIA` у корпоративних сертифікатах AD CS використовують чистий `http://` (ніколи `https://`), перевірте доступність DNS та HTTP/80 із `GigabitEthernet0` кожного PSN до VIP-адрес CRL/OCSP, узгодьте політику `Nonce` між AD CS та ISE і поставте моніторинг дати `NextUpdate` для Offline Root CRL.',
        'Обмеження платформи: Microsoft AD CS OCSP Responder погано масштабується з увімкненим `Nonce`, адже Nonce вимикає кешування відповідей (`100%` навантаження підпису на кожен запит); вимкнення `Include Nonce` в ISE дає змогу AD CS обслуговувати 10 000+ кешованих запитів/с. Велетенські багатомільйонні CRL також навантажують памʼять і парсер PSN — на великих масштабах обирайте Delta CRL або OCSP.',
        'Попередження про операційний ризик: увімкнення суворого `Reject if OCSP/CRL unreachable` БЕЗ резервованих балансиром HTTP-точок CRL/OCSP створює єдину точку відмови Tier-0: 5-хвилинний перезапуск IIS на AD CS одночасно блокує всіх дротових і бездротових працівників! Також інтервал `CRL Automatic Download` більший за час життя CRL гарантує періодичні відмови через прострочений CRL.',
        'Детермінований відкат: якщо аварія PKI викликала масові `12516 OCSP / CRL check failed` у `Operations > RADIUS > Live Logs`, негайно відкрийте активний `Certificate Authentication Profile`, тимчасово зніміть жорсткий OCSP або увімкніть `Never fail if OCSP/CRL unreachable` (за регламентом аварійної зміни) та перевірте відновлення логінів за 60 секунд.'
      ],
      cliTitles: [
        'Шлях перевірки CRL/OCSP на Catalyst 9300 і ISE PSN та профіль AD CS OCSP (модель)',
        'Діагностика доступності CRL/OCSP із PSN і аналіз Live Logs + симульований вивід'
      ],
      expected:
        'Simulated evidence: `ise-psc.log` і подія `12516` у Live Logs доводять відхилення AD CS OCSP через `Nonce mismatch` на кроці 3 `EAP-TLS`, яке миттєво зникає після зняття `Include Nonce` у `OCSP_ADCS_CORP` та активації резерву CRL.',
      comparisonTable: {
        title: 'Режими перевірки відкликання в ISE CAP та сигнатури збоїв',
        headers: ['Режим перевірки в CAP', 'Затримка та мережева залежність', 'Баланс безпеки й доступності', 'Типовий збій у продакшені'],
        rows: [
          ['`OCSP Only` (суворий)', 'HTTP/80 у реальному часі без кешу', 'Миттєве відкликання; падає при збої респондера', 'Невідповідність `Nonce` у AD CS або брак `id-kp-OCSPSigning` EKU'],
          ['`CRL Only` (`Auto Download`)', 'Локальний RAM-кеш PSN (0 затримки)', 'Витримує короткі збої HTTP; затримка = цикл CRL', 'Сплив `NextUpdate` на Offline Root -> відмова всього ланцюжка CA'],
          ['`OCSP + CRL Fallback`', 'Спочатку OCSP, кешований CRL при таймауті', 'Оптимальна швидкість і стійкість', 'Міжмережевий екран блокує HTTP/80 з `Gi0` вузла PSN'],
          ['`Ignore / Never Fail`', 'Перевіряє якщо доступно, пропускає при збої', 'Нульовий радіус відмов через PKI', 'Відкликаний сертифікат проходить під час тривалого блекауту OCSP/CRL']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Усі логіни `EAP-TLS` миттєво падають одразу після увімкнення `Use OCSP` у ISE з кодом `12516 OCSP check failed`, хоча доменні ПК Windows проходять OCSP без проблем',
          causes: [
            'ISE за замовчуванням додає розширення OCSP `Nonce`, тоді як Microsoft AD CS Online Responder відхиляє або опускає Nonce у кешованому режимі.',
            'Або сертифікат підписувача AD CS OCSP не має EKU `OCSP Signing (1.3.6.1.5.5.7.3.9)` у довіреному ланцюжку Issuing CA.'
          ],
          resolution: [
            'Зніміть прапорець `Include Nonce` у `Administration > System > Certificates > OCSP Services` для респондерів AD CS (або дозвольте Nonce на кластері AD CS, якщо масштаб дає змогу).',
            'Перевірте, що ланцюжок сертифіката підпису OCSP сходиться до `Trusted Certificates` у ISE.'
          ]
        },
        {
          symptom:
            'Входи `EAP-TLS` раптово відмовляють опівночі по всіх філіях із помилкою `12516 CRL expired`, хоча жоден сертифікат не відкликали',
          causes: [
            'CRL Offline Root CA або Issuing Sub-CA досяг мітки `NextUpdate` без публікації свіжого CRL на HTTP `CDP`, або вузол ISE PSN не зміг дотягнутися до `http://crl.corp.example/` через `Gi0` для оновлення кешу.'
          ],
          resolution: [
            'Перевірте `NextUpdate` опублікованого CRL (`openssl crl -in root.crl -inform DER -noout -nextupdate`), негайно опублікуйте свіжий CRL і викличте ручне `Download CRL` у `Trusted Certificates` ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому увімкнення перевірки `OCSP` в ISE проти Microsoft AD CS OCSP Responder може заблокувати кожну автентифікацію `EAP-TLS`, доки не зняти один прапорець (`Nonce`) у профілі OCSP ISE?',
          a: 'Cisco ISE за замовчуванням додає розширення `OCSP Nonce` (`RFC 6960`) до запитів для захисту від повтору, тоді як Microsoft AD CS Online Responder за замовчуванням вимикає підтримку Nonce, щоб кешувати підписані OCSP-відповіді в памʼяті. Отримавши кешовану відповідь без Nonce, ISE відхиляє сертифікат (`12516`), доки не зняти `Include Nonce` у профілі OCSP ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розклад автоматичного завантаження `CRL Distribution URL` у Cisco ISE взаємодіє з опцією `Never fail if OCSP/CRL unreachable` під час збою внутрішнього вебсервера PKI?',
          a: 'Вузли ISE PSN кешують завантажені CRL у памʼяті/на диску, доки не спливе `NextUpdate`. Якщо HTTP-сервер CRL тимчасово падає, PSN продовжують перевіряти клієнтів за кешованим CRL до моменту `NextUpdate`; після його завершення суворий режим (`Reject`) блокує логіни, тоді як `Never fail if OCSP/CRL unreachable` зберігає доступність мережі до відновлення CDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому тест `curl` до внутрішньої HTTP-точки CRL з адмінського jump-хоста проходить успішно, а завантаження CRL усередині `ise-psc.log` на PSN падає?',
          a: 'Перевірки відкликання ініціюються безпосередньо з інтерфейсу `GigabitEthernet0` (або прописаного проксі) кожного окремого PSN, а не з графічної консолі PAN чи jump-хоста. Міжмережеві екрани часто пропускають адмінську підмережу чи PAN IP на HTTP/80 до VIP CDP/OCSP, мовчки дропаючи трафік від віддалених PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Під час розбору помилки `12516` у ISE Live Logs як розрізнити прострочений CRL (минув `NextUpdate`) від недовіреного сертифіката підпису OCSP (`id-kp-OCSPSigning`)?',
          a: 'Звірте `ise-psc.log` зі статусом `Trusted Certificates > CRL` та утилітою OpenSSL `ocsp`: прострочений CRL фіксує `CRL has expired / NextUpdate in past` (виправлення — перевиданий CRL з CA), тоді як збій підписувача OCSP пише `OCSP signer cert untrusted / missing id-kp-OCSPSigning EKU` (виправлення — видача коректного шаблону OCSP Response Signing і довіра до його CA в ISE).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворити відмову AD CS OCSP Nonce та перевірити резервний CRL у ISE',
        objectives: [
          'Спостерігати збій `12516`, коли `Include Nonce` суперечить поведінці респондера.',
          'Перевірити запас `NextUpdate` у CRL та живучість `Never fail if OCSP/CRL unreachable`.'
        ],
        steps: [
          'Налаштуйте в ISE `OCSP Service` на респондер AD CS/OpenSSL без Nonce, залишивши `Include Nonce` увімкненим; зафіксуйте крок `12516` у Live Logs.',
          'Зніміть `Include Nonce`, налаштуйте `CRL Verification` (інтервал завантаження `4 години` при терміні дії CRL `7 днів`) на Issuing Sub-CA і повторіть тест `EAP-TLS`.',
          'Заблокуйте HTTP/80 до OCSP-респондера за валідного кешованого CRL, щоб підтвердити плавний відкат на CRL без переривання логінів.'
        ]
      }
    },
    {
      title: 'Buforowanie CRL w ISE, walidacja OCSP Responder, pułapka Nonce w AD CS i inżynieria odporności',
      designBrief:
        'Zapobiegaj ogólnofirmowym blokadom 802.1X EAP-TLS wywołanym problemami z weryfikacją odwołania PKI — opanuj buforowanie pobrań CRL w ISE, odrzucenia `Nonce` przez Microsoft AD CS OCSP, sprawdzanie EKU `id-kp-OCSPSigning`, routing z interfejsu PSN oraz kompromis `Never fail if OCSP/CRL unreachable`.',
      overview:
        'Weryfikacja odwołania certyfikatów to najcichszy zabójca produkcyjnych wdrożeń `EAP-TLS`: kampus może działać bezbłędnie przez pół roku, aż wygaśnie `NextUpdate` dla Offline Root CRL, serwer Microsoft AD CS OCSP odrzuci rozszerzenie `Nonce` od ISE lub firewall zablokuje ruch HTTP z interfejsu `GigabitEthernet0` węzła PSN. W Cisco ISE 3.4 polityka odwołań obejmuje trzy miejsca: `Trusted Certificates` (harmonogram `Download CRL` i `CRL Distribution URL`), `OCSP Services` (flaga `Nonce` i zaufanie do respondera) oraz każdy `Certificate Authentication Profile (CAP)` (`Use OCSP`, `Use CRL`, `Never fail if OCSP/CRL is unreachable`). Zrozumienie buforowania na PSN i sekwencji zapasowej chroni przed poniedziałkowym paraliżem dostępu.',
      keyConcepts: [
        {
          term: 'Buforowanie CRL w ISE vs `Bypass CRL Cache` i wygaśnięcie `NextUpdate`',
          detail:
            'Każdy węzeł PSN pobiera listy CRL z `CDP` urzędu CA (lub nadpisanego adresu w `Trusted Certificates`) według harmonogramu (`Automatic Download` co `N` godzin lub `Bypass CRL cache` przy `NextUpdate`). Uwaga krytyczna: jeśli znacznik `NextUpdate` dla Root lub Sub-CA CRL minie (np. Offline Root CRL nie został ręcznie odświeżony), ISE uzna CRL za przestarzały i przy ścisłej kontroli odrzuci WSZYSTKIE certyfikaty pod tym CA!'
        },
        {
          term: 'Pułapka rozszerzenia `Nonce` w Microsoft AD CS OCSP',
          detail:
            'Domyślnie klient OCSP w Cisco ISE wysyła kryptograficzny `Nonce` (`RFC 6960`) przeciwko atakom powtórzeniowym, podczas gdy Microsoft AD CS Online Responder domyślnie wyłącza odpowiedzi z Nonce (aby buforować podpisane odpowiedzi OCSP w pamięci dla wysokiej wydajności). Dopóki nie odznaczysz `Include Nonce` w `OCSP Client Profile` w ISE (lub nie włączysz Nonce w AD CS), KAŻDA walidacja `EAP-TLS` zawiedzie błędem `OCSP Nonce mismatch`!'
        },
        {
          term: 'Certyfikat podpisujący OCSP (`id-kp-OCSPSigning`) i łańcuch zaufania `AIA`',
          detail:
            'Węzły ISE PSN muszą zweryfikować podpis cyfrowy samej odpowiedzi OCSP: delegowany certyfikat respondera musi zawierać EKU `OCSP Signing (1.3.6.1.5.5.7.3.9)`, pochodzić z CA obecnego w `Trusted Certificates` i odpowiadać konfiguracji `OCSP Services` — w przeciwnym razie ISE zaloguje `12516 OCSP responder signature verification failed`.'
        },
        {
          term: 'Kolejność kontroli w `CAP` ISE i tryb Fail-Open vs Fail-Closed',
          detail:
            'W `Certificate Authentication Profile` ustawia się `Use OCSP` (sprawdzane jako pierwsze przez AIA lub jawną usługę OCSP), zapasowe `Use CRL` oraz decydującą flagę przetrwania: `Reject if OCSP/CRL unreachable` (fail-closed, maksymalne bezpieczeństwo) vs `Never fail if OCSP/CRL is unreachable` (fail-open dla zachowania ciągłości kampusu podczas prac PKI).'
        },
        {
          term: 'Interfejs źródłowy PSN (`GigabitEthernet0`) i omijanie proxy',
          detail:
            'W przeciwieństwie do sesji administratora z przeglądarki, zapytania `OCSP` (`HTTP/80`) i `CDP CRL` (`HTTP/80` lub `LDAP/389`) wychodzą bezpośrednio z interfejsu `GigabitEthernet0` KAŻDEGO węzła **PSN**. Użycie `https://` w adresach CDP/AIA tworzy zapętlenia walidacji TLS i regularnie zawodzi na PSN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź dokładny automat stanów podczas pojedynczego handshake: gdy `CAP` sprawdza najpierw `OCSP`, PSN odczytuje URL OCSP z `AIA` (lub profilu `OCSP Service`), wysyła żądanie `HTTP/80` (z lub bez `Nonce`), weryfikuje EKU `1.3.6.1.5.5.7.3.9` podpisującego przez `Trusted Certificates`, buforuje wynik do `nextUpdate` i przełącza się na `CRL` wyłącznie gdy skonfigurowano fallback.',
        'Warunki wstępne: upewnij się, że wszystkie rozszerzenia `CDP` i `AIA` w certyfikatach AD CS używają czystego `http://` (nigdy `https://`), zweryfikuj z `GigabitEthernet0` każdego PSN osiągalność DNS oraz HTTP/80 do VIP-ów CRL/OCSP, zrównaj politykę `Nonce` między AD CS a ISE i monitoruj daty `NextUpdate` dla Offline Root CRL.',
        'Ograniczenia platformy: Microsoft AD CS OCSP Responder traci wydajność przy włączonym `Nonce`, ponieważ Nonce wyłącza cache odpowiedzi (`100%` CPU na podpisywanie na żądanie); wyłączenie `Include Nonce` w ISE pozwala AD CS serwować 10 000+ buforowanych odpowiedzi/s. Gigantyczne wielomilionowe listy CRL również obciążają pamięć i parser PSN — przy ogromnej skali stosuj Delta CRL lub OCSP.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie restrykcyjnego `Reject if OCSP/CRL unreachable` BEZ redundantnych serwerów HTTP CRL/OCSP za load balancerem tworzy pojedynczy punkt awarii Tier-0: 5-minutowy restart IIS na AD CS blokuje wszystkich pracowników przewodowych i Wi-Fi naraz! Również ustawienie `CRL Automatic Download` rzadsze niż czas życia CRL gwarantuje okresowe odrzucenia z powodu wygasłego CRL.',
        'Deterministyczny rollback: jeśli awaria PKI wywoła falę błędów `12516 OCSP / CRL check failed` w `Operations > RADIUS > Live Logs`, natychmiast otwórz aktywny `Certificate Authentication Profile`, tymczasowo wyłącz ścisłe odrzucanie lub zaznacz `Never fail if OCSP/CRL unreachable` (zgodnie z procedurą incydentu) i potwierdź powrót logowań w 60 sekund.'
      ],
      cliTitles: [
        'Ścieżka weryfikacji CRL/OCSP na Catalyst 9300 i ISE PSN oraz profil AD CS OCSP (model)',
        'Diagnostyka osiągalności CRL/OCSP z PSN i analiza Live Logs + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `ise-psc.log` oraz zdarzenie `12516` w Live Logs dowodzą odrzucenia AD CS OCSP przez `Nonce mismatch` w kroku 3 `EAP-TLS`, które ustępuje natychmiast po odznaczeniu `Include Nonce` w `OCSP_ADCS_CORP` i aktywowaniu zapasu CRL.',
      comparisonTable: {
        title: 'Tryby weryfikacji odwołania w ISE CAP i sygnatury awarii',
        headers: ['Tryb w CAP', 'Opóźnienie i zależność sieciowa', 'Bezpieczeństwo vs dostępność', 'Klasyczna awaria produkcyjna'],
        rows: [
          ['`OCSP Only` (ścisły)', 'HTTP/80 na żywo dla sesji spoza cache', 'Natychmiastowe odwołanie; pada przy awarii respondera', 'Niezgodność `Nonce` w AD CS lub brak EKU `id-kp-OCSPSigning`'],
          ['`CRL Only` (`Auto Download`)', 'Lokalny cache RAM na PSN (zero opóźnienia)', 'Odporny na krótkie zaniki HTTP; opóźnienie = cykl CRL', 'Wygaśnięcie `NextUpdate` na Offline Root -> odrzucenie całego CA'],
          ['`OCSP + CRL Fallback`', 'Najpierw OCSP, przy timeoutcie buforowany CRL', 'Zbalansowana szybkość i niezawodność', 'Firewall blokuje ruch HTTP/80 z adresu `Gi0` węzła PSN'],
          ['`Ignore / Never Fail`', 'Sprawdza jeśli dostępne, przepuszcza przy awarii', 'Zero przestojów przez awarię PKI', 'Odwołany certyfikat przechodzi podczas długiej awarii OCSP/CRL']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Wszystkie logowania `EAP-TLS` padają natychmiast po włączeniu `Use OCSP` w ISE z błędem `12516 OCSP check failed`, mimo że komputery domenowe Windows przechodzą OCSP bez problemu',
          causes: [
            'ISE domyślnie dodaje rozszerzenie OCSP `Nonce`, podczas gdy Microsoft AD CS Online Responder odrzuca lub pomija Nonce w trybie buforowanym.',
            'Lub certyfikat podpisujący AD CS OCSP nie posiada EKU `OCSP Signing (1.3.6.1.5.5.7.3.9)` w zaufanym łańcuchu Issuing CA.'
          ],
          resolution: [
            'Odznacz `Include Nonce` w `Administration > System > Certificates > OCSP Services` dla responderów AD CS (lub włącz obsługę Nonce na AD CS, jeśli skala na to pozwala).',
            'Zweryfikuj, czy łańcuch certyfikatu podpisującego OCSP prowadzi do `Trusted Certificates` w ISE.'
          ]
        },
        {
          symptom:
            'Logowania `EAP-TLS` nagle przestają działać o północy we wszystkich oddziałach z błędem `12516 CRL expired`, mimo że żaden certyfikat nie został odwołany',
          causes: [
            'CRL dla Offline Root CA lub Issuing Sub-CA osiągnął czas `NextUpdate` bez opublikowania świeżej listy pod URL `CDP`, albo węzeł PSN nie mógł połączyć się z `http://crl.corp.example/` przez `Gi0` w celu odświeżenia bufora.'
          ],
          resolution: [
            'Sprawdź `NextUpdate` opublikowanego CRL (`openssl crl -in root.crl -inform DER -noout -nextupdate`), natychmiast opublikuj nowy CRL z CA i uruchom ręczne `Download CRL` w `Trusted Certificates` ISE.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego włączenie sprawdzania `OCSP` w ISE wobec Microsoft AD CS OCSP Responder potrafi zablokować każdą walidację `EAP-TLS`, dopóki nie odznaczy się jednego pola (`Nonce`) w profilu OCSP ISE?',
          a: 'Cisco ISE domyślnie dołącza do zapytań rozszerzenie `OCSP Nonce` (`RFC 6960`) przeciw atakom powtórzeniowym, podczas gdy Microsoft AD CS Online Responder domyślnie wyłącza Nonce, aby móc buforować podpisane odpowiedzi w pamięci RAM. Otrzymując odpowiedź z cache bez pasującego Nonce, ISE odrzuca certyfikat (`12516`) do chwili odznaczenia `Include Nonce` w profilu OCSP ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak harmonogram automatycznego pobierania `CRL Distribution URL` w Cisco ISE współdziała z opcją `Never fail if OCSP/CRL unreachable` podczas awarii wewnętrznego serwera WWW PKI?',
          a: 'Węzły ISE PSN buforują pobrane listy CRL w pamięci/na dysku aż do upływu `NextUpdate`. Jeśli serwer HTTP CRL chwilowo padnie, PSN nadal weryfikują logowania na podstawie lokalnego cache do czasu `NextUpdate`; po jego wygaśnięciu tryb ścisły (`Reject`) blokuje dostęp, a `Never fail if OCSP/CRL unreachable` utrzymuje pracę sieci do powrotu CDP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego test `curl` z hosta administracyjnego do wewnętrznego URL CRL HTTP kończy się sukcesem, podczas gdy pobieranie CRL w `ise-psc.log` na PSN zawodzi?',
          a: 'Zapytania o odwołanie wychodzą bezpośrednio z interfejsu `GigabitEthernet0` (lub ustawionego proxy) każdego pojedynczego PSN, a nie z GUI węzła PAN ani jump-hosta admina. Zapory często zezwalają podsieci administracyjnej lub IP węzła PAN na ruch HTTP/80 do VIP CDP/OCSP, po cichu blokując ruch ze zdalnych PSN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak podczas diagnozy błędu `12516` w ISE Live Logs odróżnić wygasły CRL (minął `NextUpdate`) od niezaufanego certyfikatu podpisującego OCSP (`id-kp-OCSPSigning`)?',
          a: 'Skoreluj `ise-psc.log` ze statusem w `Trusted Certificates > CRL` i testem OpenSSL `ocsp`: wygasły CRL raportuje `CRL has expired / NextUpdate in past` (naprawa: publikacja świeżego CRL z CA), natomiast błąd certyfikatu podpisującego OCSP loguje `OCSP signer cert untrusted / missing id-kp-OCSPSigning EKU` (naprawa: wdrożenie poprawnego szablonu OCSP Response Signing i zaufanie do jego CA w ISE).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie odrzucenia AD CS OCSP Nonce i weryfikacja zapasu CRL w ISE',
        objectives: [
          'Zaobserwować błąd `12516`, gdy `Include Nonce` koliduje z zachowaniem respondera.',
          'Sprawdzić margines `NextUpdate` CRL oraz przetrwanie z `Never fail if OCSP/CRL unreachable`.'
        ],
        steps: [
          'Skonfiguruj w ISE `OCSP Service` do respondera AD CS/OpenSSL bez Nonce, zostawiając zaznaczone `Include Nonce`; zaobserwuj krok `12516` w Live Logs.',
          'Odznacz `Include Nonce`, dodaj `CRL Verification` (interwał pobierania `4h` przy ważności CRL `7 dni`) na Issuing Sub-CA i ponów test `EAP-TLS`.',
          'Zablokuj ruch HTTP/80 do respondera OCSP przy ważnym buforowanym CRL, aby potwierdzić płynne przejście na CRL bez przerywania logowań.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. ise-policy-sets-eval-order-shadowing
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-policy-sets-eval-order-shadowing',
    {
      title: 'Порядок оцінювання Policy Sets у ISE, гілки відмов AuthC, потік ISS та перекриття правил',
      designBrief:
        'Усувайте перекриття правил і випадкові блокування входу, опанувавши порядок зверху вниз у Cisco ISE 3.x Policy Sets, гілки відмов Authentication Policy (`Reject`, `Continue`, `Drop`), умови зупинки `Identity Source Sequence (ISS)` та пріоритет Authorization (`Global -> Local -> Standard (First vs Multiple Match)`).',
      overview:
        'Cisco ISE 3.3/3.4 пропускає кожен запит мережевого доступу через суворий багатоетапний конвеєр: **Policy Sets** (перший збіг зверху вниз) -> **Allowed Protocols** -> **Authentication Policy** (перший збіг зверху вниз із пошуком в `Identity Source Sequence`) -> **Authorization Policy** (`Global Exceptions` -> `Local Exceptions` -> `Standard Rules` -> `Default`). Майже кожен інцидент на кшталт «валідний користувач отримав чужий dACL» або «802.1X упав у відмову MAB» зводиться до **перекриття правил (shadowing)**, надто широких умов входу в Policy Set, помилкового `Reject` замість `Continue` на MAB або увімкнення `Multiple Matched` без контролю конфліктів профілів.',
      keyConcepts: [
        {
          term: 'Умови входу в `Policy Sets` зверху вниз і перекриття (Shadowing)',
          detail:
            'ISE перевіряє Policy Sets із рангу 1 униз і заходить ЛИШЕ до **першого** Policy Set, умова якого справджується (`Allowed Protocols` привʼязано саме до Policy Set!). Якщо ранг 1 (`Wired_MAB_Only`) збігається за `Device:Device Type = Campus_Switch` без перевірки `RADIUS:Service-Type = Call Check` (MAB), він повністю перекриває ранг 2 (`Wired_802.1X`) і відкидає кожен ноутбук!'
        },
        {
          term: 'Дії при збої Authentication Policy: `Reject`, `Continue` та `Drop`',
          detail:
            'Кожне правило AuthC задає окрему реакцію на `Authentication Failed`, `User Not Found` і `Process Failed`: `Reject` миттєво повертає `RADIUS Access-Reject`; `Drop` мовчки ігнорує пакет (увага: у IBNS 2.0 `Drop` викликає таймаут NAD!); `Continue` передає сесію далі в **Authorization Policy** попри невідомого користувача — критично ЛИШЕ для MAB `Unknown`, щоб пристрої потрапили на профілювання чи карантин!'
        },
        {
          term: 'Логіка переходу в `Identity Source Sequence (ISS)`',
          detail:
            '`ISS` обʼєднує сховища в ланцюжок (наприклад, `CAP_Machine -> AD_Corp -> Internal_Endpoints`). Прапорець **`Do not access other stores in the sequence if a selected identity store cannot be accessed`** зупиняє пошук під час збою AD, тоді як **`Treat as if the user was not found and proceed`** продовжує обхід резервних сховищ, що може замаскувати реальну помилку AD/CAP.'
        },
        {
          term: 'Порядок оцінювання Authorization: `Global` -> `Local` -> `Standard` -> `Default`',
          detail:
            'Усередині Policy Set ISE спочатку перевіряє `Global Exceptions` (спільні для всіх Policy Sets), далі `Local Exceptions` (лише для поточного Policy Set), потім `Standard Authorization Rules` і наприкінці правило `Default` (зазвичай `DenyAccess`).'
        },
        {
          term: 'Пастка режиму Authorization `First Matched` проти `Multiple Matched`',
          detail:
            'За замовчуванням (`First Matched`) перемагає найвище правило, що спрацювало — тому вузькі правила (`AD-Group = NetAdmins + Posture = Compliant`) мусять стояти ВИЩЕ широких (`AD-Domain-Users`). У `Multiple Matched` ISE намагається злити профілі з УСІХ збігів, але при конфлікті двох VLAN чи dACL виникає непередбачуване перевизначення.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: подайте Policy Sets як триступеневу лійку: 1) ОДИН Policy Set обирається зверху вниз (закріплюючи один набір `Allowed Protocols`); 2) ОДНЕ правило AuthC визначає ідентичність або `Continue`; 3) Authorization проходить `Global Exceptions -> Local Exceptions -> Standard Rules -> Default` для генерації `Access-Accept`.',
        'Передумови: стандартизуйте групи `NAD` (`Location`, `Device Type`) до створення Policy Sets, явно розмежовуйте `Wired_Dot1X` (`RADIUS:NAS-Port-Type = Ethernet` + `Service-Type != Call Check`) і `Wired_MAB` (`Service-Type = Call Check`) та дотримуйтеся правила порядку «найвужче і найпривілейованіше — угорі, загальне — внизу».',
        'Обмеження платформи: ISE витримує сотні правил, проте громіздкі Policy Sets із понад `100` складними regex чи AD-умовами сповільнюють авторизацію та `MnT`. Утримуйте кількість `Policy Sets` компактною (`<= 10–15` на підприємство) і ніколи не вставляйте умови груп AD у вхідну умову самого Policy Set — вона перевіряється ДО запуску AuthC, коли атрибутів користувача ще не існує!',
        'Попередження про операційний ризик: поєднання `If User Not Found -> Continue` на *корпоративному 802.1X* правилі з надто широким `Default` або нижнім правилом `Permit` в Authorization випадково відкриє доступ неавтентифікованим пристроям! Ніколи не використовуйте `AD Group` у верхньорівневій умові входу в Policy Set.',
        'Детермінований відкат: експортуйте Policy Sets (`Policy > Policy Sets > Export`) до зміни порядку правил. У ISE 3.3/3.4 використовуйте перемикачі стану `Disabled` для нових правил, щоб миттєво прибрати перекриття одним кліком без видалення логіки.'
      ],
      cliTitles: [
        'Порядок Policy Sets ISE 3.4, розділення 802.1X/MAB та гілки AuthC (симульована модель)',
        'Трасування оцінювання політик у ISE Live Logs + симульований вивід'
      ],
      expected:
        'Simulated evidence: крок `15049` у ISE Live Logs підтверджує, що `Wired_MAB` спершу перекривав `Wired_802.1X` через відсутність фільтра `Service-Type = Call Check`; додавання `Service-Type != Call Check` маршрутизує `EAP-TLS` напряму в `Corp_Domain_Computers`.',
      comparisonTable: {
        title: 'Конвеєр оцінювання ISE Policy Set і поведінка гілок відмов',
        headers: ['Етап конвеєра', 'Правило оцінювання', 'Допустима область атрибутів', 'Типова помилка перекриття / конфігу'],
        rows: [
          ['`Policy Set Entry`', 'Перший збіг зверху вниз', 'Лише RADIUS, NAD, Device Type, Protocol', 'Посилання на AD Group до AuthC -> умова завжди хибна!'],
          ['`Authentication Policy`', 'Перший збіг зверху вниз', 'Тип EAP, протокол, дротові/бездротові умови', '`Reject` замість `Continue` на MAB ламає профілювання'],
          ['`Identity Source Sequence`', 'Послідовний обхід (`CAP`/`AD`/`Internal`)', 'Сховища після перевірки протоколу', 'Пропуск інших сховищ при збої AD проти маскування помилок'],
          ['`Authorization Policy`', '`Global Exc -> Local Exc -> Standard -> Default`', 'Групи AD/користувачів, Posture, Profiler, NAD', 'Широке правило `Domain Users` вище вузького `Admins` / `Posture`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Корпоративні ноутбуки 802.1X раптово падають у Live Logs з помилкою `EAP type not allowed` одразу після додавання нового Policy Set `Wired_MAB`',
          causes: [
            'Новий Policy Set `Wired_MAB` стоїть за рангом вище `Wired_802.1X` і використовує надто загальну умову (`Device:Location == Campus` або `NAS-Port-Type == Ethernet`) без уточнення `RADIUS:Service-Type == Call Check` (чи `NetworkAccess:AuthenticationMethod == Lookup`).'
          ],
          resolution: [
            'Перевірте крок `15049` у Live Logs, щоб побачити, який саме Policy Set перехопив запит.',
            'Додайте `RADIUS:Service-Type EQUALS Call Check` до `Wired_MAB` і перемістіть `Wired_802.1X` (`Service-Type != Call Check` або комбіновану умову `Wired_802.1X`) на ранг 1.'
          ]
        },
        {
          symptom:
            'Нові IP-камери на `MAB` отримують миттєвий `Access-Reject` замість потрапляння на правило `PROFILING_QUARANTINE` в Authorization',
          causes: [
            'У правилі автентифікації MAB параметр `If User not found` виставлено на `Reject` замість `Continue`, що перериває конвеєр до оцінювання Authorization Policy (`Default -> PROFILING_QUARANTINE`).'
          ],
          resolution: [
            'У налаштуваннях Authentication Policy для MAB встановіть `If Auth fail = Continue` та `If User not found = Continue` (`Process fail = Drop`), і переконайтеся, що Live Logs доходять до `15036 Evaluating Authorization Policy`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Cisco ISE оцінює `Policy Sets` зверху вниз і як розміщення широкого Policy Set `Wired_MAB` вище `Wired_802.1X` ламає вхід корпоративних ноутбуків?',
          a: 'ISE переглядає Policy Sets від рангу 1 донизу та фіксується на ПЕРШОМУ Policy Set, чия вхідна умова збіглася — навіть якщо його `Allowed Protocols` забороняє метод EAP клієнта. Якщо `Wired_MAB` стоїть вище `Wired_802.1X` і перевіряє лише `NAS-Port-Type = Ethernet`, кадри 802.1X потрапляють до `Wired_MAB`, зустрічають `MAB-Only` Allowed Protocols і одразу падають із `EAP not allowed`.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає критична операційна відмінність між `If Auth fail -> Reject` і `Continue` у правилі Authentication Policy в ISE?',
          a: '`Reject` негайно зупиняє обробку та повертає комутатору `RADIUS Access-Reject` — ідеально для корпоративного 802.1X, де невідомі користувачі мусять бути відхилені. `Continue` ігнорує невдачу пошуку та пропускає сесію до `Authorization Policy` — це обовʼязково для MAB, щоб невідомі IoT MAC-адреси дійшли до профілю профілювання/карантину.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть порядок оцінювання в секції Authorization усередині Policy Set через `Global Exceptions`, `Local Exceptions`, `Standard Rules` та `Default`, включно з `First Matched` і `Multiple Matched`.',
          a: 'ISE спочатку перевіряє `Global Exceptions` (глобально для всіх Policy Sets), далі `Local Exceptions` поточного Policy Set, потім `Standard Authorization Rules` і зрештою `Default`. У режимі `First Matched` (рекомендовано за замовчуванням) перше правило-переможець видає свій профіль і завершує пошук; `Multiple Matched` поєднує профілі з усіх збігів, спричиняючи конфлікти за різних VLAN чи dACL.',
          difficulty: 'Principal'
        },
        {
          q: 'Як налаштування `Treat as if the user was not found and proceed` в `Identity Source Sequence (ISS)` може непомітно замаскувати збій AD або помилку привʼязки сертифіката?',
          a: 'Коли `ISS` перебирає `CAP_Machine -> AD_Corp -> Internal_Users` із цією опцією, недоступний контролер домену AD чи збій пошуку `CAP` не зупиняє ланцюжок: ISE мовчки переходить до `Internal_Users`, логує узагальнений `User not found` замість реальної помилки звʼязку з AD або навіть може збігтися зі старим локальним обліковим записом.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Усунути перекриття Policy Sets і перевірити AuthC `Continue` проти `Reject`',
        objectives: [
          'Детерміновано розділити Policy Sets `Wired_802.1X` і `Wired_MAB`.',
          'Дослідити кроки `15049` і `15036` у Live Logs для `Reject` та `Continue`.'
        ],
        steps: [
          'Створіть `Wired_802.1X` (ранг 1, умова `Wired_802.1X`) та `Wired_MAB` (ранг 2, `Service-Type == Call Check`).',
          'У правилі автентифікації `MAB` задайте `If User Not Found = Reject`, протестуйте невідомий MAC і переконайтеся, що Live Logs не доходять до Authorization.',
          'Змініть `If User Not Found = Continue` на `MAB`, повторіть тест і підтвердіть потрапляння в `Authorization Default -> PROFILING_QUARANTINE_VLAN_99`.'
        ]
      }
    },
    {
      title: 'Kolejność ewaluacji Policy Sets w ISE, gałęzie błędów AuthC, przepływ ISS oraz przysłanianie reguł',
      designBrief:
        'Wyeliminuj przysłanianie reguł (shadowing) i przypadkowe blokady logowania dzięki opanowaniu ewaluacji top-down w Cisco ISE 3.x Policy Sets, gałęzi `Reject` vs `Continue` vs `Drop` w Authentication Policy, warunków zatrzymania `Identity Source Sequence (ISS)` i priorytetów `Global -> Local -> Standard (First vs Multiple Match)`.',
      overview:
        'Cisco ISE 3.3/3.4 przetwarza każde żądanie dostępu sieciowego przez ścisły wieloetapowy potok: **Policy Sets** (pierwsze dopasowanie z góry na dół) -> **Allowed Protocols** -> **Authentication Policy** (pierwsze dopasowanie z przeszukaniem `Identity Source Sequence`) -> **Authorization Policy** (`Global Exceptions` -> `Local Exceptions` -> `Standard Rules` -> `Default`). Niemal każdy mylący incydent typu „uprawniony użytkownik dostał zły dACL” lub „802.1X wpadł w odrzucenie MAB” wynika z **przysłaniania reguł (shadowing)**, zbyt szerokich warunków wejścia do Policy Set, błędnego `Reject` zamiast `Continue` lub włączenia `Multiple Matched` bez kontroli kolizji profili.',
      keyConcepts: [
        {
          term: 'Warunki wejścia `Policy Sets` z góry na dół i przysłanianie (Shadowing)',
          detail:
            'ISE skanuje Policy Sets od rangi 1 w dół i wchodzi WYŁĄCZNIE do **pierwszego** Policy Set, którego warunek wejściowy jest prawdziwy (`Allowed Protocols` jest przypisane per Policy Set!). Jeśli ranga 1 (`Wired_MAB_Only`) dopasowuje `Device:Device Type = Campus_Switch` bez sprawdzenia `RADIUS:Service-Type = Call Check` (MAB), całkowicie przysłania rangę 2 (`Wired_802.1X`) i odrzuca każdego laptopa EAP!'
        },
        {
          term: 'Akcje błędów w Authentication Policy: `Reject`, `Continue` oraz `Drop`',
          detail:
            'Każda reguła AuthC definiuje osobne reakcje na `Authentication Failed`, `User Not Found` i `Process Failed`: `Reject` natychmiast wysyła `RADIUS Access-Reject`; `Drop` cicho odrzuca pakiet (uwaga: w IBNS 2.0 `Drop` wywołuje timeout NAD!); `Continue` przekazuje sesję do **Authorization Policy** mimo nieudanego AuthN — kluczowe WYŁĄCZNIE dla `Unknown` MAB, aby urządzenia dotarły do profilowania lub kwarantanny!'
        },
        {
          term: 'Semantyka kontynuacji w `Identity Source Sequence (ISS)`',
          detail:
            '`ISS` łączy magazyny tożsamości w łańcuch (np. `CAP_Machine -> AD_Corp -> Internal_Endpoints`). Opcja **`Do not access other stores in the sequence if a selected identity store cannot be accessed`** blokuje obejście podczas awarii AD, podczas gdy **`Treat as if the user was not found and proceed`** kontynuuje szukanie w zapasowych magazynach, co potrafi zamaskować realny błąd AD lub CAP.'
        },
        {
          term: 'Kolejność ewaluacji Authorization: `Global` -> `Local` -> `Standard` -> `Default`',
          detail:
            'Wewnątrz Policy Set ISE najpierw ocenia `Global Exceptions` (wspólne dla wszystkich Policy Sets), potem `Local Exceptions` (tylko dla bieżącego Policy Set), następnie `Standard Authorization Rules`, a na końcu regułę `Default` (zazwyczaj `DenyAccess`).'
        },
        {
          term: 'Pułapka trybu Authorization `First Matched` vs `Multiple Matched`',
          detail:
            'Domyślnie (`First Matched`) wygrywa pierwsza dopasowana reguła — dlatego wąskie warunki (`AD-Group = NetAdmins + Posture = Compliant`) muszą stać NAD szerokimi (`AD-Domain-Users`). W trybie `Multiple Matched` ISE próbuje łączyć profile ze WSZYSTKICH dopasowań, co przy sprzecznych VLAN-ach lub dACL prowadzi do nieprzewidywalnych nadpisań.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw Policy Sets jako trzystopniowy lejek: 1) JEDEN Policy Set jest wybierany z góry na dół (wiążąc jedną listę `Allowed Protocols`); 2) JEDNA reguła AuthC zwraca tożsamość lub `Continue`; 3) Authorization przechodzi `Global Exceptions -> Local Exceptions -> Standard Rules -> Default`, aby zwrócić atrybuty `Access-Accept`.',
        'Warunki wstępne: ustandaryzuj grupy `NAD` (`Location`, `Device Type`) przed tworzeniem Policy Sets, jawnie rozdziel `Wired_Dot1X` (`RADIUS:NAS-Port-Type = Ethernet` + `Service-Type != Call Check`) od `Wired_MAB` (`Service-Type = Call Check`) i stosuj konwencję «najwęższe i najwyższe uprawnienia na górze, ogólne na dole».',
        'Ograniczenia platformy: ISE obsługuje setki reguł, lecz rozbudowane Policy Sets z ponad `100` złożonymi wyrażeniami regex i warunkami AD na PSN zwiększają opóźnienia AuthZ oraz narzut `MnT`. Utrzymuj zwięzłą liczbę `Policy Sets` (`<= 10–15` w przedsiębiorstwie) i nigdy nie umieszczaj grup AD w warunku wejścia Policy Set — jest on oceniany PRZED AuthC, gdy atrybuty użytkownika jeszcze nie istnieją!',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `If User Not Found -> Continue` na regule *korporacyjnego 802.1X* przy zbyt szerokiej regule `Default` lub dolnej regule `Permit` w Authorization nieumyślnie przyzna dostęp nieautoryzowanym końcówkom! Nigdy nie używaj warunku `AD Group` na poziomie wejścia do Policy Set.',
        'Deterministyczny rollback: wyeksportuj Policy Sets (`Policy > Policy Sets > Export`) przed zmianą kolejności reguł lub wyjątków. W ISE 3.3/3.4 używaj przełączników statusu `Disabled` na nowo dodanych regułach, aby jednym kliknięciem wycofać przypadkowe przysłanianie bez kasowania definicji.'
      ],
      cliTitles: [
        'Kolejność Policy Sets ISE 3.4, podział 802.1X vs MAB oraz gałęzie AuthC (model)',
        'Śledzenie ewaluacji polityk w ISE Live Logs + symulowany wynik'
      ],
      expected:
        'Simulated evidence: krok `15049` w ISE Live Logs potwierdza, że `Wired_MAB` początkowo przysłaniał `Wired_802.1X` z powodu braku warunku `Service-Type = Call Check`; dodanie `Service-Type != Call Check` kieruje `EAP-TLS` wprost do `Corp_Domain_Computers`.',
      comparisonTable: {
        title: 'Potok ewaluacji ISE Policy Set oraz zachowanie gałęzi błędów',
        headers: ['Etap potoku', 'Zasada ewaluacji', 'Dozwolony zakres atrybutów', 'Częsty błąd przysłaniania / konfiguracji'],
        rows: [
          ['`Policy Set Entry`', 'Pierwsze dopasowanie top-down', 'Wyłącznie RADIUS, NAD, Device Type, Protocol', 'Odwołanie do AD Group przed AuthC -> warunek zawsze fałszywy!'],
          ['`Authentication Policy`', 'Pierwsze dopasowanie top-down', 'Typ EAP, protokół, warunki wired/wireless', '`Reject` zamiast `Continue` na MAB przerywa profilowanie'],
          ['`Identity Source Sequence`', 'Sekwencyjne magazyny (`CAP`/`AD`/`Internal`)', 'Źródła tożsamości po kontroli protokołu', 'Pominięcie kolejnych baz przy awarii AD vs maskowanie błędów'],
          ['`Authorization Policy`', '`Global Exc -> Local Exc -> Standard -> Default`', 'Grupy AD/użytkownika, Posture, Profiler, NAD', 'Szeroka reguła `Domain Users` nad wąską `Admins` / `Posture`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Firmowe laptopy 802.1X nagle zgłaszają błąd `EAP type not allowed` w ISE Live Logs tuż po utworzeniu nowego Policy Set `Wired_MAB`',
          causes: [
            'Nowy Policy Set `Wired_MAB` ma wyższą rangę niż `Wired_802.1X` i zbyt szeroki warunek (`Device:Location == Campus` lub `NAS-Port-Type == Ethernet`) bez doprecyzowania `RADIUS:Service-Type == Call Check` (albo `NetworkAccess:AuthenticationMethod == Lookup`).'
          ],
          resolution: [
            'Sprawdź krok `15049` w Live Logs, aby ustalić, który Policy Set przechwycił żądanie.',
            'Dodaj `RADIUS:Service-Type EQUALS Call Check` do `Wired_MAB` i przenieś `Wired_802.1X` (`Service-Type != Call Check` lub warunek złożony `Wired_802.1X`) na rangę 1.'
          ]
        },
        {
          symptom:
            'Nowe kamery IP używające `MAB` dostają natychmiastowy `Access-Reject` zamiast trafić do reguły `PROFILING_QUARANTINE` w Authorization',
          causes: [
            'W regule uwierzytelniania MAB opcja `If User not found` została ustawiona na `Reject` zamiast `Continue`, przerywając przetwarzanie przed ewaluacją Authorization Policy (`Default -> PROFILING_QUARANTINE`).'
          ],
          resolution: [
            'W opcjach Authentication Policy dla MAB ustaw `If Auth fail = Continue` oraz `If User not found = Continue` (`Process fail = Drop`), a następnie zweryfikuj w Live Logs przejście przez krok `15036 Evaluating Authorization Policy`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Cisco ISE ocenia `Policy Sets` z góry na dół i w jaki sposób umieszczenie szerokiego Policy Set `Wired_MAB` nad `Wired_802.1X` blokuje firmowe laptopy?',
          a: 'ISE przegląda Policy Sets od rangi 1 w dół i blokuje wybór na PIERWSZYM Policy Set, którego warunek wejścia jest spełniony — nawet jeśli jego `Allowed Protocols` odrzuca metodę EAP klienta. Gdy `Wired_MAB` leży nad `Wired_802.1X` z samym warunkiem `NAS-Port-Type = Ethernet`, ramki 802.1X wchodzą do `Wired_MAB`, trafiają na `MAB-Only` Allowed Protocols i natychmiast dostają `EAP not allowed`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest kluczowa różnica operacyjna między ustawieniem `If Auth fail -> Reject` a `Continue` w regule Authentication Policy w ISE?',
          a: '`Reject` natychmiast kończy ocenę i wysyła do przełącznika `RADIUS Access-Reject` — właściwe dla korporacyjnego 802.1X, gdzie nieznani użytkownicy mają być odrzuceni. `Continue` wycisza niepowodzenie wyszukiwania i przepuszcza sesję do `Authorization Policy` — niezbędne w MAB, aby nieznane adresy MAC IoT trafiły do profilu kwarantanny/profilowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij kolejność ewaluacji w sekcji Authorization wewnątrz Policy Set przez `Global Exceptions`, `Local Exceptions`, `Standard Rules` i `Default`, w tym `First Matched` vs `Multiple Matched`.',
          a: 'ISE najpierw sprawdza `Global Exceptions` we wszystkich Policy Sets, potem `Local Exceptions` lokalne dla wybranego Policy Set, następnie `Standard Authorization Rules`, a na końcu `Default`. Tryb `First Matched` (zalecany domyślnie) zwraca pierwszy pasujący profil i kończy ocenę; `Multiple Matched` scala profile ze wszystkich dopasowań, powodując kolizje przy sprzecznych VLAN-ach lub dACL.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób opcja `Treat as if the user was not found and proceed` w `Identity Source Sequence (ISS)` potrafi po cichu zamaskować awarię AD lub błąd mapowania certyfikatu?',
          a: 'Gdy `ISS` sprawdza kolejno `CAP_Machine -> AD_Corp -> Internal_Users` z włączoną tą flagą, nieosiągalny kontroler AD lub błąd wyszukiwania `CAP` nie przerywa procesu: ISE po cichu przechodzi do `Internal_Users`, loguje ogólne `User not found` zamiast błędu połączenia z AD/CAP lub nawet dopasowuje przestarzałe konto lokalne.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Naprawa przysłoniętych Policy Sets oraz test `Continue` vs `Reject` w AuthC',
        objectives: [
          'Deterministycznie rozdzielić Policy Sets `Wired_802.1X` i `Wired_MAB`.',
          'Prześledzić kroki `15049` i `15036` w Live Logs dla `Reject` vs `Continue`.'
        ],
        steps: [
          'Utwórz `Wired_802.1X` (ranga 1, warunek `Wired_802.1X`) oraz `Wired_MAB` (ranga 2, `Service-Type == Call Check`).',
          'Ustaw `If User Not Found = Reject` w regule `MAB`, przetestuj nieznany MAC i potwierdź, że Live Logs nie docierają do Authorization.',
          'Zmień `If User Not Found = Continue` w `MAB`, powtórz test nieznanego MAC i potwierdź dopasowanie `Authorization Default -> PROFILING_QUARANTINE_VLAN_99`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. ise-allowed-protocols-authc-matrix
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-allowed-protocols-authc-matrix',
    {
      title: 'Матриця Allowed Protocols у ISE: захист EAP-TLS 1.3, TEAP Chaining, пониження PEAP та ізоляція MAB',
      designBrief:
        'Замініть надто дозвільний профіль `Default Network Access` у Cisco ISE на вузькі `Allowed Protocols Services` для кожного Policy Set — керуючи узгодженням `EAP-Response/Nak`, гігієною шифрів `TLS 1.3` (`RFC 9190`) проти `TLS 1.2`, ланцюжками `TEAP` і повним вилученням `PAP`/`EAP-MD5`/`MSCHAPv1`.',
      overview:
        'Cisco ISE постачається із широким вбудованим профілем `Default Network Access`, що залишає слабкі застарілі методи — `PAP/ASCII`, `CHAP`, `MS-CHAPv1`, `EAP-MD5` і `Allow Weak Ciphers` — надто доступними в різних наборах політик. У корпоративній архітектурі кожен `Policy Set` мусить посилатися на власний вузький `Allowed Protocols Service` відповідно до межі довіри: суворий `EAP-TLS` + `TEAP` (із надійними шифрами TLS 1.2/1.3) для корпоративного 802.1X, суто `Process Host Lookup` для ізольованих наборів MAB і `Allow PAP/ASCII` виключно для Captive Portal або застарілих VPN-периметрів.',
      keyConcepts: [
        {
          term: 'Ризик пониження методу (Downgrade) у `Default Network Access`',
          detail:
            'Коли `Default Network Access` дозволяє `PEAP-MSCHAPv2`, `EAP-MD5` та `PAP` усередині корпоративного Policy Set, хибно налаштовані клієнти чи зловмисні проксі можуть узгодити слабший метод або розкрити хеші NTLM замість жорсткої відмови без сертифіката `EAP-TLS` / `TEAP`.'
        },
        {
          term: 'Узгодження протоколу `EAP-Request` / `EAP-Response/Nak` (`RFC 3748`)',
          detail:
            'Одразу після клієнтського `EAP-Response/Identity` сервер ISE пропонує свій `Preferred EAP Protocol` (`EAP-TLS` або `TEAP`). Якщо supplicant налаштований лише на `PEAP`, він повертає `EAP-Response/Nak` із запитом бажаного методу; ISE звіряє його з Allowed Protocols поточного Policy Set і за відсутності дозволу миттєво надсилає `RADIUS Access-Reject`.'
        },
        {
          term: '`Allow EAP-TLS` + `TLS 1.3` (`RFC 9190`) і `Check Certificate Exists in AD`',
          detail:
            'ISE 3.4 підтримує `EAP-TLS 1.3` (`RFC 9190`) і `TEAP` поверх TLS 1.3 — виключаючи слабкий обмін RSA, CBC-шифри та скорочуючи затримку рукостискання до 1-RTT. Параметр `Allow Weak Ciphers` (`RC4`, `3DES`, TLS 1.0/1.1) має залишатися суворо вимкненим, окрім ізольованих карантинних винятків для застарілого медичного/OT-обладнання.'
        },
        {
          term: '`Allow TEAP` (`RFC 9930` / історичний `RFC 7170`) Chaining і контроль внутрішніх методів',
          detail:
            'У Allowed Protocols профіль `TEAP` окремо керує дозволами на внутрішні методи `Allow EAP-TLS` і `Allow EAP-MSCHAPv2`, опцією `EAP Chaining` та `Allow Anonymous Provisioning` (тримайте ВИМКНЕНОЮ; RFC 9930 [лютий 2026] замінив RFC 7170 і видалив механізми PAC, а ISE 3.4 зараз слідує RFC 7170 + RFC 9427 TLS 1.3).'
        },
        {
          term: 'Ізоляція `Process Host Lookup` для MAB проти `PAP` у Guest/VPN',
          detail:
            '`Process Host Lookup` — це саме той прапорець, який дозволяє ISE відповідати на RADIUS-запити `MAB` (`Service-Type = Call Check`). Розділяйте `AP_CORP_DOT1X` (лише `EAP-TLS` + `TEAP`, `Process Host Lookup` ВИМКНЕНО), `AP_CORP_MAB` (лише `Process Host Lookup`) і `AP_GUEST_CWA` (`Process Host Lookup` + `PAP` для вебпорталу).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: покажіть, як `Allowed Protocols` працює **криптографічним фільтром допуску** між вибором Policy Set і оцінюванням правил AuthC. Підкресліть, як `Preferred EAP Protocol` економить раунди EAP (усуває `Nak`), а вимкнення `Process Host Lookup` у 802.1X Policy Set гарантує, що жоден MAB-пакет не прослизне до корпоративного набору.',
        'Передумови: перевірте готовність supplicant на Windows 11, macOS, iOS, Android і Linux (`wpa_supplicant`) до `TLS 1.2`/`TLS 1.3` та `TEAP` (цільовий `RFC 9930` / база `RFC 7170` + `RFC 9427`) перед вимкненням `PEAP` чи старих версій TLS; переконайтеся, що серверні сертифікати `EAP-TLS`/`TEAP` мають SHA-256+ і RSA-2048+ / ECDSA P-256+.',
        'Обмеження платформи: старі вбудовані Wi-Fi-принтери, складські сканери або термінали на Windows CE не підтримують `TLS 1.2`/`1.3` і `TEAP` — для них доведеться залишити окремий ізольований Policy Set із `TLS 1.2` (або замінити пристрої). Крім того, `EAP-TLS 1.3` потребує клієнтів, сумісних із деривацією ключів за RFC 9190 (`Windows 11 22H2+`, `macOS 13+`, `wpa_supplicant 2.10+`).',
        'Попередження про операційний ризик: глобальне зняття `Allow PEAP` у чинному `Default Network Access` до підтвердження, що 100% робочих станцій мігрували на `EAP-TLS`/`TEAP`, викличе миттєве падіння всього кампусного Wi-Fi та дротового доступу! Так само увімкнення `Allow Anonymous Provisioning` у `TEAP` або `EAP-FAST` відкриває анонімне отримання PAC/сертифікатів без контролю.',
        'Детермінований відкат: клонуйте `Default Network Access` у нові окремі обʼєкти (`AP_CORP_DOT1X`, `AP_CORP_MAB`) замість редагування вбудованого профілю Cisco. Якщо вимкнення `PEAP` або увімкнення `TLS 1.3` зламало сегмент клієнтів, поверніть випадаючий список у Policy Set назад на перехідний `AP_TRANSITION_PEAP_TLS` за 15 секунд.'
      ],
      cliTitles: [
        'Матриця жорстких Allowed Protocols ISE 3.4 по Policy Sets (симульована модель)',
        'Аудит узгодження EAP-Response/Nak і сесії TLS 1.3 + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show access-session` підтверджує `EAP-TLS` із шифром `TLS 1.3 AEAD-AES256-GCM-SHA384`, а записи Live Logs (`Step 11507` / `12800`) фіксують чисте відхилення клієнтського `EAP-Response/Nak` із запитом `PEAP` профілем `AP_CORP_DOT1X_STRICT`.',
      comparisonTable: {
        title: 'Матриця безпеки та ізоляції методів Allowed Protocols',
        headers: ['Метод / опція', 'Криптографічна стійкість', 'Де дозволяти', 'Операційний ризик надмірного дозволу'],
        rows: [
          ['`EAP-TLS` (TLS 1.2/1.3)', 'Взаємна X.509-автентифікація (сильна)', 'Корпоративні Wired і Wireless Policy Sets', 'Вимагає справної PKI/MDM та синхронного NTP'],
          ['`TEAP` (`EAP-TLS` inner)', 'TLS-тунель + EAP Chaining (ПК + користувач)', 'Windows 11 / сучасний корпоративний 802.1X', 'Застарілі сканери/принтери не підтримують TEAP'],
          ['`PEAP-MSCHAPv2`', 'TLS за серверним сертифікатом + NTLM-хеш', 'Лише тимчасовий Policy Set міграції', 'Credential Guard блокує кешований SSO; вразливий без закріплення сертифіката'],
          ['`Process Host Lookup` (MAB)', 'Відкрита MAC-адреса (нуль криптографії)', 'Виключно окремі набори `Wired_MAB` / `CWA`', 'Дозволяє підміну MAC, якщо увімкнути в корпоративному 802.1X'],
          ['`EAP-MD5` / `PAP` / `Weak Ciphers`', 'Застарілі / відкриті / слабкі шифри', '`PAP` ЛИШЕ у CWA Portal; `MD5` НІКОЛИ', 'Тривіальний офлайн-перебір та загроза downgrade']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Мережеві принтери на `Wired_MAB` падають у ISE Live Logs із помилкою `11500 MAB protocol not allowed`',
          causes: [
            'Спрацьований Policy Set використовує суворий профіль Allowed Protocols для 802.1X, де прапорець `Process Host Lookup` вимкнено.'
          ],
          resolution: [
            'Перевірте у Live Logs, який Policy Set прийняв кадр MAB (`Service-Type = Call Check`), і привʼяжіть `AP_CORP_MAB_ONLY` (де увімкнено `Process Host Lookup`) до `Wired_MAB`.'
          ]
        },
        {
          symptom:
            'Прилади Linux Ubuntu/IoT перестають проходити `EAP-TLS` одразу після увімкнення `Allow TLS 1.3` у ISE 3.4',
          causes: [
            'Старі збірки `wpa_supplicant` не підтримують експорт ключів EAP-TLS для TLS 1.3 (`RFC 9190`) або шлють хибні розширення TLS 1.3.'
          ],
          resolution: [
            'Перевірте версію `wpa_supplicant < 2.10`, оновіть клієнта або винесіть старі прилади в окремий Policy Set із `TLS 1.2` (вимкнувши `TLS 1.3`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому промислові впровадження Cisco ISE мають клонувати `Default Network Access` у вузькі `Allowed Protocols Services` для кожного Policy Set замість одного спільного профілю?',
          a: 'Використання `Default Network Access` залишає відкритими `PAP`, `CHAP`, `MS-CHAPv1/v2`, `EAP-MD5` і `MAB` усередині корпоративних Policy Sets, створюючи ризики downgrade-атак і розмиваючи межі контролю. Виділені профілі обмежують `Wired_802.1X` виключно `EAP-TLS`/`TEAP`, `Wired_MAB` — лише `Process Host Lookup`, а `Guest_CWA` — `MAB + PAP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть механіку узгодження EAP (`EAP-Response/Nak`), коли клієнт Windows пропонує `PEAP`, а Allowed Protocols у ISE дозволяє тільки `EAP-TLS` і `TEAP`.',
          a: 'Після отримання `EAP-Response/Identity` сервер ISE надсилає `EAP-Request` із налаштованим `Preferred EAP Protocol` (`EAP-TLS`). Якщо клієнт Windows налаштований на `PEAP`, він відповідає `EAP-Response/Nak` із запитом `PEAP`; ISE перевіряє `PEAP` у Allowed Protocols поточного Policy Set, бачить заборону та миттєво надсилає `RADIUS Access-Reject` (`Step 12800`).',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з пристроями `MAB`, якщо інженер вимикає `Process Host Lookup` у профілі Allowed Protocols, привʼязаному до єдиного обʼєднаного Policy Set `Wired_Access`?',
          a: 'Оскільки `Process Host Lookup` — це єдиний обробник ISE для RADIUS-запитів `Service-Type = Call Check` (MAB), його вимкнення у спільному Policy Set миттєво блокує 100% принтерів, IP-телефонів і камер у цьому наборі з помилкою `MAB protocol not allowed`, навіть якщо їхні MAC є в `Internal Endpoints`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `Allow EAP-MD5` та `Allow PAP/ASCII` мусять завжди бути вимкненими у корпоративних дротових 802.1X Allowed Protocols профілях?',
          a: '`EAP-MD5` не забезпечує взаємної автентифікації сервера, передає challenge/response, вразливі до офлайн-перебору, і не генерує ключів шифрування для Wi-Fi/MACsec; `PAP` приховує `User-Password` (`Attr 2`) у класичному UDP RADIUS лише через MD5 XOR зі спільним секретом, обходячи сертифікати й захист Credential Guard SSO.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Увімкнути суворий EAP-TLS 1.3 та ізолювати MAB Allowed Protocols між Policy Sets',
        objectives: [
          'Замінити `Default Network Access` суворими `AP_CORP_DOT1X_STRICT` та `AP_CORP_MAB_ONLY`.',
          'Спостерігати відхилення `EAP-Response/Nak` при спробі клієнта використати `PEAP`.'
        ],
        steps: [
          'Створіть `AP_CORP_DOT1X_STRICT` із дозволом лише `EAP-TLS` (`Preferred`, `TLS 1.3` увімк.) та `TEAP` (`EAP-TLS` inner + `EAP Chaining`).',
          'Протестуйте клієнта, налаштованого на `PEAP-MSCHAPv2`, і перевірте у Live Logs (`11507` / `12800`) миттєву відмову `Nak`.',
          'Перемкніть клієнта на `EAP-TLS` і підтвердіть у `show access-session details` роботу `EAP-TLS` із `TLS 1.3`.'
        ]
      }
    },
    {
      title: 'Macierz Allowed Protocols w ISE: utwardzanie EAP-TLS 1.3, TEAP Chaining, degradacja PEAP i izolacja MAB',
      designBrief:
        'Zastąp zbyt permisywny profil `Default Network Access` w Cisco ISE wąskimi profilami `Allowed Protocols Services` per Policy Set — kontrolując negocjację `EAP-Response/Nak`, higienę szyfrów `TLS 1.3` (`RFC 9190`) vs `TLS 1.2`, łańcuchowanie `TEAP` oraz całkowitą eliminację `PAP`/`EAP-MD5`/`MSCHAPv1`.',
      overview:
        'Cisco ISE jest dostarczane z bardzo otwartym profilem `Default Network Access`, który pozostawia słabe przestarzałe metody — takie jak `PAP/ASCII`, `CHAP`, `MS-CHAPv1`, `EAP-MD5` i `Allow Weak Ciphers` — zbyt łatwo dostępne w politykach. W produkcyjnych wdrożeniach korporacyjnych każdy `Policy Set` powinien korzystać z własnego, wąskiego profilu `Allowed Protocols Service` dopasowanego do granicy zaufania: ścisłego `EAP-TLS` + `TEAP` (z mocnymi szyframi TLS 1.2/1.3) dla korporacyjnego 802.1X, wyłącznie `Process Host Lookup` dla dedykowanych zestawów MAB oraz `Allow PAP/ASCII` odizolowanego wyłącznie do portali Captive Portal i starszego VPN.',
      keyConcepts: [
        {
          term: 'Ryzyko degradacji protokołu (Downgrade) w `Default Network Access`',
          detail:
            'Gdy `Default Network Access` zezwala na `PEAP-MSCHAPv2`, `EAP-MD5` i `PAP` w korporacyjnym Policy Set, błędnie skonfigurowani klienci lub nieuczciwe punkty dostępu mogą wymusić słabszą metodę lub ujawnić skróty NTLM zamiast bezpiecznie odrzucić połączenie bez certyfikatu `EAP-TLS` / `TEAP`.'
        },
        {
          term: 'Negocjacja metody `EAP-Request` / `EAP-Response/Nak` (`RFC 3748`)',
          detail:
            'Zaraz po odebraniu `EAP-Response/Identity` serwer ISE proponuje swój `Preferred EAP Protocol` (`EAP-TLS` lub `TEAP`). Jeśli supplicant obsługuje jedynie `PEAP`, odsyła `EAP-Response/Nak` ze wskazaniem żądanej metody; ISE weryfikuje ją w Allowed Protocols wybranego Policy Set i w razie braku zgody natychmiast zwraca `RADIUS Access-Reject`.'
        },
        {
          term: '`Allow EAP-TLS` + `TLS 1.3` (`RFC 9190`) oraz `Check Certificate Exists in AD`',
          detail:
            'ISE 3.4 wspiera `EAP-TLS 1.3` (`RFC 9190`) oraz `TEAP` po TLS 1.3 — eliminując słabą wymianę kluczy RSA i szyfry CBC oraz skracając handshake do 1-RTT. Opcja `Allow Weak Ciphers` (`RC4`, `3DES`, TLS 1.0/1.1) musi pozostać bezwzględnie wyłączona poza izolowanymi wyjątkami dla starego sprzętu medycznego/OT.'
        },
        {
          term: '`Allow TEAP` (`RFC 9930` / historyczny `RFC 7170`) Chaining i kontrola metod wewnętrznych',
          detail:
            'Wewnątrz Allowed Protocols sekcja `TEAP` kontroluje niezależnie `Allow EAP-TLS` i `Allow EAP-MSCHAPv2`, opcję `EAP Chaining` oraz `Allow Anonymous Provisioning` (WYŁĄCZONE; RFC 9930 [luty 2026] zastąpił RFC 7170 i usunął mechanizmy PAC, a ISE 3.4 opiera się na RFC 7170 + RFC 9427 TLS 1.3).'
        },
        {
          term: 'Izolacja `Process Host Lookup` dla MAB vs `PAP` w Guest/VPN',
          detail:
            '`Process Host Lookup` to dokładnie ta opcja, która pozwala ISE odpowiadać na pakiety RADIUS `MAB` (`Service-Type = Call Check`). Rozdziel `AP_CORP_DOT1X` (tylko `EAP-TLS` + `TEAP`, `Process Host Lookup` WYŁ.), `AP_CORP_MAB` (tylko `Process Host Lookup`) i `AP_GUEST_CWA` (`Process Host Lookup` + `PAP` dla portalu WWW).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: pokaż, jak `Allowed Protocols` pełni rolę **kryptograficznego filtra dostępu** między wyborem Policy Set a ewaluacją reguł AuthC. Wyjaśnij, że `Preferred EAP Protocol` skraca liczbę rund EAP (eliminuje `Nak`), a wyłączenie `Process Host Lookup` w Policy Set 802.1X gwarantuje, że ruch MAB nigdy nie przejmie korporacyjnego zestawu reguł.',
        'Warunki wstępne: zweryfikuj gotowość supplicantów na Windows 11, macOS, iOS, Android i Linux (`wpa_supplicant`) pod kątem `TLS 1.2`/`TLS 1.3` i `TEAP` (docelowy `RFC 9930` / baza `RFC 7170` + `RFC 9427`) przed wyłączeniem `PEAP` czy starszych wersji TLS; upewnij się, że certyfikaty serwerowe `EAP-TLS`/`TEAP` używają SHA-256+ oraz RSA-2048+ / ECDSA P-256+.',
        'Ograniczenia platformy: starsze drukarki Wi-Fi, skanery magazynowe czy terminale Windows CE nie wspierają `TLS 1.2`/`1.3` ani `TEAP` — wymagają odizolowanego Policy Set z `TLS 1.2` lub wymiany sprzętu. Ponadto `EAP-TLS 1.3` wymaga klientów zgodnych z wyprowadzaniem kluczy wg RFC 9190 (`Windows 11 22H2+`, `macOS 13+`, `wpa_supplicant 2.10+`).',
        'Ostrzeżenie o ryzyku operacyjnym: wyłączenie `Allow PEAP` w globalnie używanym `Default Network Access` bez potwierdzenia, że 100% urządzeń końcowych przeszło na `EAP-TLS`/`TEAP`, wywoła natychmiastowy paraliż całego Wi-Fi i sieci kablowej w kampusie! Także włączenie `Allow Anonymous Provisioning` w `TEAP` lub `EAP-FAST` otwiera nieautoryzowaną ścieżkę wydawania PAC/certyfikatów.',
        'Deterministyczny rollback: klonuj `Default Network Access` do nowych dedykowanych profili (`AP_CORP_DOT1X`, `AP_CORP_MAB`) zamiast modyfikować wbudowany profil Cisco. Jeśli usunięcie `PEAP` lub włączenie `TLS 1.3` zablokuje część urządzeń, przełącz listę w Policy Set z powrotem na przejściowy profil `AP_TRANSITION_PEAP_TLS` w 15 sekund.'
      ],
      cliTitles: [
        'Utwardzona macierz Allowed Protocols ISE 3.4 per Policy Set (model symulowany)',
        'Audyt negocjacji EAP-Response/Nak oraz sesji TLS 1.3 + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show access-session` potwierdza `EAP-TLS` z szyfrem `TLS 1.3 AEAD-AES256-GCM-SHA384`, natomiast logi Live Logs (`Step 11507` / `12800`) rejestrują czyste odrzucenie żądania `EAP-Response/Nak` dla `PEAP` przez profil `AP_CORP_DOT1X_STRICT`.',
      comparisonTable: {
        title: 'Macierz bezpieczeństwa i izolacji metod w Allowed Protocols',
        headers: ['Metoda / opcja', 'Siła kryptograficzna', 'Gdzie dopuszczać', 'Ryzyko przy zbyt szerokim włączeniu'],
        rows: [
          ['`EAP-TLS` (TLS 1.2/1.3)', 'Obustronne uwierzytelnienie X.509 (Silne)', 'Korporacyjne Policy Sets Wired i Wireless', 'Wymaga sprawnego PKI/MDM i zsynchronizowanego NTP'],
          ['`TEAP` (`EAP-TLS` inner)', 'Tunel TLS + EAP Chaining (PC + User)', 'Windows 11 / nowoczesny korporacyjny 802.1X', 'Starsze skanery i drukarki odrzucają negocjację TEAP'],
          ['`PEAP-MSCHAPv2`', 'TLS po stronie serwera + wewnętrzny skrót NTLM', 'Wyłącznie przejściowy Policy Set migracji', 'Credential Guard blokuje buforowany SSO; ryzyko bez pinowania certyfikatu serwera'],
          ['`Process Host Lookup` (MAB)', 'Jawny adres MAC (Zero kryptografii)', 'Tylko dedykowane zestawy `Wired_MAB` / `CWA`', 'Umożliwia spoofing MAC przy dopuszczeniu w zestawie 802.1X'],
          ['`EAP-MD5` / `PAP` / `Weak Ciphers`', 'Przestarzałe / jawne / słabe TLS', '`PAP` TYLKO w CWA Portal; `MD5` NIGDY', 'Trywialne łamanie offline oraz podatność na downgrade']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Starsze drukarki kodów kreskowych w `Wired_MAB` zawodzą w ISE Live Logs błędem `11500 MAB protocol not allowed`',
          causes: [
            'Dopasowany Policy Set korzysta z rygorystycznego profilu Allowed Protocols dla 802.1X, w którym opcja `Process Host Lookup` jest odznaczona.'
          ],
          resolution: [
            'Sprawdź w Live Logs, który Policy Set przechwycił żądanie MAB (`Service-Type = Call Check`), i podepnij `AP_CORP_MAB_ONLY` (z włączonym `Process Host Lookup`) do Policy Set `Wired_MAB`.'
          ]
        },
        {
          symptom:
            'Urządzenia Linux Ubuntu/IoT przestają przechodzić `EAP-TLS` tuż po włączeniu `Allow TLS 1.3` w ISE 3.4',
          causes: [
            'Starsze wersje `wpa_supplicant` nie obsługują poprawnie wyprowadzania kluczy EAP-TLS w TLS 1.3 (`RFC 9190`) lub wysyłają błędne rozszerzenia TLS 1.3.'
          ],
          resolution: [
            'Sprawdź, czy klient używa `wpa_supplicant < 2.10`, zaktualizuj supplicanta lub wydziel starsze urządzenia do osobnego Policy Set wymuszającego `TLS 1.2` (bez `TLS 1.3`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjne wdrożenia Cisco ISE powinny klonować `Default Network Access` do wąskich profili `Allowed Protocols Services` dla każdego Policy Set zamiast współdzielić jeden globalny profil?',
          a: 'Współdzielenie `Default Network Access` zostawia włączone `PAP`, `CHAP`, `MS-CHAPv1/v2`, `EAP-MD5` i `MAB` w korporacyjnych Policy Sets, zwiększając powierzchnię ataku downgrade i zacierając granice audytu. Dedykowane profile zamykają `Wired_802.1X` wyłącznie do `EAP-TLS`/`TEAP`, `Wired_MAB` do `Process Host Lookup`, a `Guest_CWA` do `MAB + PAP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij przebieg negocjacji EAP (`EAP-Response/Nak`), gdy supplicant Windows oferuje `PEAP`, podczas gdy Allowed Protocols w ISE dopuszcza tylko `EAP-TLS` i `TEAP`.',
          a: 'Po odebraniu `EAP-Response/Identity` ISE wysyła `EAP-Request` z ustawionym `Preferred EAP Protocol` (`EAP-TLS`). Jeśli supplicant Windows nadal używa `PEAP`, odpowiada ramką `EAP-Response/Nak` wskazującą `PEAP`; ISE weryfikuje `PEAP` względem Allowed Protocols danego Policy Set, stwierdza brak zgody i natychmiast wysyła `RADIUS Access-Reject` (`Step 12800`).',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z urządzeniami `MAB`, jeśli inżynier wyłączy `Process Host Lookup` w profilu Allowed Protocols przypisanym do zunifikowanego Policy Set `Wired_Access`?',
          a: 'Ponieważ `Process Host Lookup` to wewnętrzny przełącznik ISE obsługujący ramki RADIUS `Service-Type = Call Check` (MAB), odznaczenie go w zunifikowanym Policy Set natychmiast odrzuca 100% drukarek, telefonów IP i kamer z komunikatem `MAB protocol not allowed`, nawet jeśli ich adresy MAC znajdują się w `Internal Endpoints`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego opcje `Allow EAP-MD5` oraz `Allow PAP/ASCII` muszą pozostać wyłączone w korporacyjnych przewodowych profilach 802.1X Allowed Protocols?',
          a: '`EAP-MD5` nie uwierzytelnia wzajemnie serwera, przesyła skróty challenge/response podatne na ataki słownikowe offline i nie generuje materiału kluczowego dla szyfrowania Wi-Fi/MACsec; `PAP` ukrywa `User-Password` (`Attr 2`) w klasycznym UDP RADIUS jedynie przez MD5 XOR ze wspólnym sekretem, omijając zaufanie PKI i ochronę Credential Guard SSO.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wymuszenie ścisłego EAP-TLS 1.3 i izolacja Allowed Protocols MAB między Policy Sets',
        objectives: [
          'Zastąpić `Default Network Access` wąskimi profilami `AP_CORP_DOT1X_STRICT` oraz `AP_CORP_MAB_ONLY`.',
          'Zaobserwować odrzucenie `EAP-Response/Nak`, gdy klient próbuje użyć `PEAP`.'
        ],
        steps: [
          'Utwórz `AP_CORP_DOT1X_STRICT` zezwalający wyłącznie na `EAP-TLS` (`Preferred`, `TLS 1.3` włączone) oraz `TEAP` (`EAP-TLS` inner + `EAP Chaining`).',
          'Przetestuj klienta skonfigurowanego pod `PEAP-MSCHAPv2` i sprawdź w Live Logs (`11507` / `12800`) natychmiastowe odrzucenie `Nak`.',
          'Przełącz supplicanta na `EAP-TLS` i potwierdź w `show access-session details` połączenie `EAP-TLS` z `TLS 1.3`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. ise-authz-profiles-vlans-dacl-url
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-authz-profiles-vlans-dacl-url',
    {
      title: 'Профілі авторизації ISE: динамічні VLAN (RFC 3580), AV-пари dACL, URL Redirect ACL і таймери сесій',
      designBrief:
        'Опануйте точні атрибути `RADIUS Access-Accept`, які видають профілі авторизації Cisco ISE — динамічне призначення VLAN за RFC 3580, двоетапне завантаження dACL (`ACS:CiscoSecure-Defined-ACL`), інвертований синтаксис `url-redirect-acl` (`deny` = обхід редиректу!) та таймери переавтентифікації `Session-Timeout`.',
      overview:
        'Правило авторизації в ISE лише звʼязує ідентичність із наміром, тоді як **Authorization Profile** перетворює цей намір на конкретні Attribute-Value Pairs (`AV-Pairs`) у відповіді `RADIUS Access-Accept` для комутаторів Catalyst 9300/9500 IOS-XE та контролерів C9800. Нерозуміння формату `Tunnel-Private-Group-ID` (`Name` проти `VLAN ID`), двоетапного завантаження `dACL` (`ACS:CiscoSecure-Defined-ACL`), інвертованої логіки `url-redirect-acl` (`deny` пропускає трафік, а `permit` перехоплює до порталу!) чи взаємодії `Session-Timeout` із `Termination-Action` спричиняє тихі чорні діри та зациклення captive-порталів.',
      keyConcepts: [
        {
          term: 'Динамічний VLAN за RFC 3580 (`Attributes 64, 65, 81`)',
          detail:
            'ISE повертає `Tunnel-Type = VLAN (13)`, `Tunnel-Medium-Type = 802 (6)` і `Tunnel-Private-Group-ID = <VLAN_ID_або_Name>`. На Catalyst 9000 IOS-XE, якщо передається **імʼя** VLAN (`CORP_DATA`), воно ПОВИННЕ точно збігатися з урахуванням регістру в локальній базі VLAN комутатора (і не дублюватися на різних ID!), інакше IOS-XE відкидає авторизацію (`VLAN Authz Fail`) — числові ID надійніші, якщо ID VLAN однакові по кампусу.'
        },
        {
          term: 'Двоетапне завантаження `dACL` (`ACS:CiscoSecure-Defined-ACL`)',
          detail:
            'ISE НЕ кладе рядки ACE одразу в перший `Access-Accept`. Крок 1 передає вказівник хешу `Cisco-AVPair = "ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-CORP_WEB-65b012a1"`. Крок 2 змушує комутатор Catalyst надіслати другий RADIUS `Access-Request` з атрибутом `acs:download-acl=...`, отримуючи ACE-правила (`ip:inacl#1=permit ...`) у другому `Access-Accept` — для цього обовʼязковий `aaa authorization network default group ISE_RADIUS`!'
        },
        {
          term: 'Інвертована семантика `url-redirect-acl` (`CWA` / `BYOD` / `Posture`)',
          detail:
            'У локальному ACL, вказаному в `url-redirect-acl=ACL_CWA_REDIRECT`, правила не блокують пакети! Дія `deny` означає **НЕ ПЕРЕНАПРАВЛЯТИ** (обовʼязково для DHCP `UDP 67/68`, DNS `UDP 53` і серверів порталу ISE `TCP 8443/8905`!), тоді як `permit tcp any any eq www/443` означає **ПЕРЕХОПИТИ Й ПЕРЕНАПРАВИТИ** HTTP/HTTPS на портал ISE (на Catalyst потрібні `ip http server` та `ip http secure-server`).'
        },
        {
          term: 'Голосовий домен (`device-traffic-class=voice`) та `interface-template`',
          detail:
            'Для Cisco IP-телефонів ISE видає `Cisco-AVPair = "device-traffic-class=voice"` замість звичайних атрибутів VLAN — це дозволяє одному порту `multi-domain` посадити телефон у `switchport voice vlan`, а підключений за ним ПК — в окремий data VLAN. Альтернативно `interface-template-name` активує локальний `source template` на Catalyst.'
        },
        {
          term: '`Session-Timeout` (`Attr 27`) і `Termination-Action` (`Attr 29`)',
          detail:
            'Коли в Authorization Profile ISE увімкнено `Reauthenticate Connected Clients` (`RADIUS-Request`), ISE надсилає `Session-Timeout = <секунди>` + `Termination-Action = RADIUS-Request (1)`. Важливо: Catalyst IOS-XE виконує `Session-Timeout` лише тоді, коли на порту/у шаблоні активовано `authentication timer reauthenticate server` (або IBNS 2.0 `authentication periodic`).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: деталізуйте межу RADIUS-пакетів між ISE та IOS-XE для всіх чотирьох механізмів (`Dynamic VLAN`, `dACL`, `URL Redirect`, `Session-Timeout`). Виокремте дві обовʼязкові команди IOS-XE: `aaa authorization network default group ...` (без неї падає крок 2 завантаження dACL і VLAN) та `ip http server` + `ip http secure-server` (без них не працює перехоплення HTTP/HTTPS на Catalyst).',
        'Передумови: створіть заздалегідь усі потрібні VLAN та локальні `url-redirect-acl` на кожному комутаторі Catalyst 9300/9500 перед посиланням на них у ISE Authorization Profiles; привʼяжіть `device-tracking policy` (`SISF`) до портів доступу для IP-залежних `dACL` і `URL Redirect`, інакше комутатор не знатиме IP клієнта.',
        'Обмеження платформи: перехоплення HTTP/HTTPS на Catalyst 9300 працює лише для портів `80/443` і вимагає `ip http server` / `ip http secure-server` (захищених `ip http access-class`). Великі `dACL` розбиваються на кілька RADIUS-пакетів під час кроку 2 — переконайтеся, що таймери RADIUS та MTU витримують завантаження без втрат.',
        'Попередження про операційний ризик: додавання `permit ip any any` у `url-redirect-acl` перенаправляє навіть DNS-запити та звернення до самого ISE порталу назад у локальний перехоплювач комутатора — повністю відрізаючи клієнтів від DNS і порталів! Так само одна помилка в регістрі літери імені VLAN (`Corp_Data` замість `CORP_DATA`) у `Tunnel-Private-Group-ID` на парі комутаторів дає `Authz Fail` на всіх їхніх портах.',
        'Детермінований відкат: тримайте прості резервні Authorization Profiles (`AP_CORP_VLAN_ONLY` проти `AP_CORP_DACL`), не видаляйте локальний `ACL_CWA_REDIRECT` на комутаторі, доки є активні сесії, і за потреби поверніть попередній AV-Pair у профілі ISE + виконайте `clear access-session interface <if>` на тестових портах.'
      ],
      cliTitles: [
        'CWA Redirect ACL, Voice Domain та вимоги dACL на Catalyst 9300 (модель)',
        'Перевірка завантаження dACL, Redirect ACL та динамічного VLAN в IOS-XE + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show access-session details` показує `Vlan: 110`, завантажений `ACS ACL: xACSACLx-IP-PERMIT_CORP-65b012a1` і `Session timeout: 28800s (server)`, а `show ip access-lists dynamic` підтверджує спрацьовування лічильників правил dACL.',
      comparisonTable: {
        title: 'Механізми примусу Authorization Profile ISE на IOS-XE',
        headers: ['Атрибут примусу', 'Атрибут RADIUS / AV-Pair', 'Передумова на IOS-XE', 'Типова пастка конфігурації'],
        rows: [
          ['Динамічний VLAN', '`Tunnel-Type=13`, `Medium=6`, `Private-Group-ID`', 'VLAN ID/Name має існувати в базі VLAN комутатора', 'Розбіжність регістру імені VLAN -> `Authz Fail`'],
          ['Downloadable ACL (`dACL`)', '`ACS:CiscoSecure-Defined-ACL` -> `#ACSACL#...`', '`aaa authorization network` + `device-tracking`', 'Брак `aaa authorization network` зриває крок 2 завантаження'],
          ['URL Redirect (`CWA`/`BYOD`)', '`url-redirect-acl` + `url-redirect`', '`ip http server` / `secure-server` + локальний ACL', '`permit ip any any` зациклює DNS і ISE-портал!'],
          ['Голосовий домен IP-телефону', '`device-traffic-class=voice`', '`switchport voice vlan <id>` + `multi-domain`', 'Використання VLAN-атрибута ламає спільний порт ПК+телефон'],
          ['Серверна переавтентифікація', '`Session-Timeout` + `Termination-Action=1`', 'IBNS 2.0 `authentication periodic` / `timer server`', 'Комутатор ігнорує `Session-Timeout` без таймера `server`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Автентифікований пристрій отримує `Authz Failed` на Catalyst 9300 з помилкою `%AUTHMGR-5-FAIL: Authorization failed`, хоча ISE Live Logs показують `Access-Accept`',
          causes: [
            'ISE повернув імʼя VLAN (`CORP_DATA`) або ID (`110`), яких немає на цьому комутаторі, АБО крок 2 завантаження `dACL` зірвався через відсутність `aaa authorization network default group ...`.'
          ],
          resolution: [
            'Виконайте `show access-session interface <if> details` і `debug aaa authorization` / `debug radius` у лабораторії, щоб розрізнити відсутній VLAN та помилку завантаження dACL.',
            'Уніфікуйте VLAN ID/імена по шаблонах комутаторів і перевірте наявність `aaa authorization network default group ISE_PROD_GRP`.'
          ]
        },
        {
          symptom:
            'Гостьовий/BYOD-клієнт бачить `URL Redirect` у `show access-session`, але браузер безкінечно висить на `DNS_PROBE_FINISHED_NXDOMAIN` чи `ERR_CONNECTION_TIMED_OUT`',
          causes: [
            'У `ACL_CWA_REDIRECT` забули `deny udp any any eq domain` або `deny ip any host <PSN_IP>`, через що DNS-запити і трафік до порталу ISE перехоплюються самим комутатором.',
            'Або на Catalyst глобально вимкнено `ip http server` / `ip http secure-server`.'
          ],
          resolution: [
            'Переконайтеся, що `deny` ACE для DHCP (`67/68`), DNS (`53`) та всіх IP ISE PSN порталу стоять ВИЩЕ `permit tcp any any eq www/443` у `ACL_CWA_REDIRECT`.',
            'Увімкніть `ip http server` та `ip http secure-server` (із захисним `ip http access-class`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Cisco ISE доставляє `dACL` (`ACS:CiscoSecure-Defined-ACL`) за два окремі раунди RADIUS порівняно з однопакетним `Filter-ID` або динамічним VLAN за RFC 3580?',
          a: 'Динамічний VLAN (`Tunnel-Private-Group-ID`) та `Filter-ID` приходять повністю у першому `RADIUS Access-Accept`. Натомість `dACL` у першому `Access-Accept` повертає лише хеш-вказівник (`#ACSACL#-IP-NAME-hash`); якщо цього ACL немає в кеші, комутатор надсилає другий `Access-Request` (`acs:download-acl=...`), отримуючи рядки ACE у другому `Access-Accept` — що вимагає `aaa authorization network`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в `url-redirect-acl` на IOS-XE для ISE CWA/BYOD застосовують правила `deny` до DNS/DHCP/ISE-PSN і `permit tcp any any eq 80/443` до вебтрафіку користувача?',
          a: 'У redirect-ACL комутатора Catalyst дія `deny` означає «НЕ перенаправляти в HTTP-перехоплювач комутатора — пропускати напряму», щоб DHCP, DNS і HTTPS до ISE PSN доходили без спотворень. Правило `permit` вибирає трафік, який треба перехопити й переадресувати на портал `url-redirect`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що саме тихо ламається на Catalyst 9300 IOS-XE, коли Authorization Profile у ISE повертає **імʼя** VLAN (`Tunnel-Private-Group-ID = CORP_DATA`) замість числового **ID** (`110`)?',
          a: 'IOS-XE шукає імʼя VLAN із чутливістю до регістру в локальній базі VLAN комутатора: будь-яка розбіжність у регістрі (`Corp_Data` проти `CORP_DATA`), пробіл чи відсутній VLAN спричиняють миттєвий збій `Authorization Failed`. Числові VLAN ID усувають помилки друку, а імена варто вживати лише там, де одна роль має різні ID по корпусах.',
          difficulty: 'Senior'
        },
        {
          q: 'Як параметри `Session-Timeout` (`Attribute 27`) і `Termination-Action = RADIUS-Request` (`Attribute 29`) в Authorization Profile ISE керують періодичною переавтентифікацією на комутаторі?',
          a: '`Termination-Action = RADIUS-Request (1)` вказує комутатору НЕ розривати порт після завершення `Session-Timeout`, а ініціювати фоновий `Access-Request` — за умови, що на порту або в шаблоні увімкнено `authentication periodic` та `authentication timer reauthenticate server`. Без `Termination-Action=1` (за замовчуванням `0`) завершення `Session-Timeout` обриває сесію.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірити двоетапний dACL і інвертований CWA Redirect ACL на Catalyst 9300',
        objectives: [
          'Підтвердити роль `aaa authorization network` для завантаження `#ACSACL#`.',
          'Перевірити винятки `deny` у `ACL_CWA_REDIRECT` для DNS та вузлів ISE PSN.'
        ],
        steps: [
          'Налаштуйте `ACL_CWA_REDIRECT` спершу без `deny` для DNS і зафіксуйте неможливість відкрити портал; далі додайте `deny udp any any eq domain` і підтвердьте запуск порталу.',
          'Застосуйте корпоративний Authorization Profile із `VLAN 110` + dACL `PERMIT_CORP`, перевірте `show access-session details` та `show ip access-lists dynamic`.',
          'Додайте `Session-Timeout = 300` + `Termination-Action = RADIUS-Request` і переконайтеся, що переавтентифікація проходить без розриву лінку.'
        ]
      }
    },
    {
      title: 'Profile autoryzacji ISE: dynamiczne VLAN-y RFC 3580, pary AV dACL, URL Redirect ACL oraz timery sesji',
      designBrief:
        'Opanuj dokładne atrybuty `RADIUS Access-Accept` zwracane przez Cisco ISE Authorization Profiles — dynamiczne przypisanie VLAN wg RFC 3580, dwuetapowe pobieranie dACL (`ACS:CiscoSecure-Defined-ACL`), odwróconą logikę `url-redirect-acl` (`deny` = pominięcie przekierowania!) oraz timery ponownego uwierzytelniania `Session-Timeout`.',
      overview:
        'Reguła autoryzacji w ISE jedynie łączy tożsamość z intencją, natomiast **Authorization Profile** tłumaczy tę intencję na surowe pary atrybut–wartość (`AV-Pairs`) w pakiecie `RADIUS Access-Accept` rozumiane przez przełączniki Catalyst 9300/9500 IOS-XE i kontrolery C9800. Niezrozumienie formatu `Tunnel-Private-Group-ID` (`Name` vs `VLAN ID`), dwukrokowego pobierania `dACL` (`ACS:CiscoSecure-Defined-ACL`), odwróconej semantyki `url-redirect-acl` (`deny` przepuszcza bez przekierowania, a `permit` przechwytuje ruch!) lub relacji `Session-Timeout` z `Termination-Action` prowadzi do cichych czarnych dziur i pętli portali uwierzytelniania.',
      keyConcepts: [
        {
          term: 'Dynamiczne przypisanie VLAN wg RFC 3580 (`Attributes 64, 65, 81`)',
          detail:
            'ISE wysyła `Tunnel-Type = VLAN (13)`, `Tunnel-Medium-Type = 802 (6)` oraz `Tunnel-Private-Group-ID = <VLAN_ID_lub_Name>`. W Catalyst 9000 IOS-XE użycie **nazwy** VLAN (`CORP_DATA`) wymaga dokładnego dopasowania wielkości liter w lokalnej bazie VLAN przełącznika (bez duplikatów między ID), inaczej IOS-XE odrzuca autoryzację (`VLAN Authz Fail`) — numeryczne ID są bezpieczniejsze przy jednolitych numerach VLAN.'
        },
        {
          term: 'Dwuetapowe pobieranie `dACL` (`ACS:CiscoSecure-Defined-ACL`)',
          detail:
            'ISE NIE umieszcza reguł ACE w pierwszym pakiecie `Access-Accept`. Krok 1 przekazuje wskaźnik skrótu `Cisco-AVPair = "ACS:CiscoSecure-Defined-ACL=#ACSACL#-IP-CORP_WEB-65b012a1"`. Krok 2 wywołuje po stronie Catalyst drugi `Access-Request` z atrybutem `acs:download-acl=...`, odbierając linie ACE (`ip:inacl#1=permit ...`) w drugim `Access-Accept` — co wymaga `aaa authorization network default group ISE_RADIUS`!'
        },
        {
          term: 'Odwrócona semantyka `url-redirect-acl` (`CWA` / `BYOD` / `Posture`)',
          detail:
            'W lokalnej liście ACL wskazanej przez `url-redirect-acl=ACL_CWA_REDIRECT` wpisy nie blokują ruchu! `deny` oznacza **NIE PRZEKIEROWUJ** (obowiązkowe dla DHCP `UDP 67/68`, DNS `UDP 53` i portalu ISE PSN `TCP 8443/8905`!), podczas gdy `permit tcp any any eq www/443` oznacza **PRZECHWYĆ I PRZEKIERUJ** HTTP/HTTPS do adresu `url-redirect` ISE (wymaga `ip http server` / `ip http secure-server` na Catalyst!).'
        },
        {
          term: 'Domena głosowa (`device-traffic-class=voice`) i `interface-template`',
          detail:
            'Dla telefonów IP Cisco ISE zwraca `Cisco-AVPair = "device-traffic-class=voice"` zamiast zwykłych atrybutów VLAN — dzięki czemu pojedynczy port `multi-domain` umieszcza telefon w `switchport voice vlan`, a podłączony za nim komputer w osobnym VLAN-ie danych. Alternatywnie `interface-template-name` aktywuje lokalny `source template` na Catalyst.'
        },
        {
          term: '`Session-Timeout` (`Attr 27`) oraz `Termination-Action` (`Attr 29`)',
          detail:
            'Gdy w Authorization Profile ISE włączona jest opcja `Reauthenticate Connected Clients` (`RADIUS-Request`), ISE wysyła `Session-Timeout = <sekundy>` + `Termination-Action = RADIUS-Request (1)`. Catalyst IOS-XE respektuje `Session-Timeout` wyłącznie wtedy, gdy na porcie lub w szablonie włączono `authentication timer reauthenticate server` (oraz IBNS 2.0 `authentication periodic`).'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź dokładną granicę pakietów RADIUS między ISE a IOS-XE dla wszystkich czterech mechanizmów (`Dynamic VLAN`, `dACL`, `URL Redirect`, `Session-Timeout`). Wyróżnij dwa kluczowe wymagania IOS-XE: `aaa authorization network default group ...` (bez niego zawodzi krok 2 pobierania dACL i VLAN) oraz `ip http server` + `ip http secure-server` (wymagane na Catalyst dla przekierowań CWA/BYOD).',
        'Warunki wstępne: utwórz wcześniej wszystkie docelowe VLAN-y oraz lokalne ACL `url-redirect-acl` na każdym przełączniku Catalyst 9300/9500 zanim odwołasz się do nich w ISE Authorization Profiles; podepnij `device-tracking policy` (`SISF`) na portach dostępowych dla `dACL` i `URL Redirect`, inaczej przełącznik nie pozna adresu IP klienta.',
        'Ograniczenia platformy: przechwytywanie portalu na Catalyst 9300 działa wyłącznie dla ruchu HTTP/HTTPS (`80/443`) i wymaga `ip http server` / `ip http secure-server` (utwardzonych przez `ip http access-class`). Rozbudowane `dACL` dzielą się na wiele pakietów RADIUS w kroku 2 — upewnij się, że timery RADIUS oraz MTU pozwalają na bezbłędne pobranie bez utraty fragmentów.',
        'Ostrzeżenie o ryzyku operacyjnym: wpisanie `permit ip any any` do `url-redirect-acl` przekierowuje pakiety ICMP, DNS i zapytania do samego portalu ISE z powrotem do lokalnego mechanizmu HTTP przełącznika — całkowicie odcinając klientów od DNS i portalu ISE! Podobnie pojedyncza literówka w wielkości liter nazwy VLAN (`Corp_Data` vs `CORP_DATA`) w `Tunnel-Private-Group-ID` na kilku przełącznikach wywoła na nich masowe `Authz Fail`.',
        'Deterministyczny rollback: utrzymuj proste zapasowe Authorization Profiles (`AP_CORP_VLAN_ONLY` vs `AP_CORP_DACL`), nie usuwaj lokalnego `ACL_CWA_REDIRECT` podczas aktywnych sesji i w razie problemów przywróć poprzednią parę AV-Pair w profilu ISE + wywołaj `clear access-session interface <if>` na portach testowych.'
      ],
      cliTitles: [
        'CWA Redirect ACL, Voice Domain i wymagania dACL na Catalyst 9300 (model)',
        'Weryfikacja pobrania dACL, Redirect ACL i dynamicznego VLAN w IOS-XE + symulowany wynik'
      ],
      expected:
        'Simulated evidence: `show access-session details` pokazuje `Vlan: 110`, pobrany `ACS ACL: xACSACLx-IP-PERMIT_CORP-65b012a1` oraz `Session timeout: 28800s (server)`, podczas gdy `show ip access-lists dynamic` potwierdza liczniki dopasowań ACE w dACL.',
      comparisonTable: {
        title: 'Prymitywy egzekwowania Authorization Profile ISE w IOS-XE',
        headers: ['Mechanizm egzekwowania', 'Atrybut RADIUS / AV-Pair', 'Wymaganie wstępne IOS-XE', 'Typowa pułapka konfiguracyjna'],
        rows: [
          ['Dynamiczny VLAN', '`Tunnel-Type=13`, `Medium=6`, `Private-Group-ID`', 'VLAN ID/Name musi istnieć w bazie VLAN przełącznika', 'Niezgodność wielkości liter nazwy VLAN -> `Authz Fail`'],
          ['Downloadable ACL (`dACL`)', '`ACS:CiscoSecure-Defined-ACL` -> `#ACSACL#...`', '`aaa authorization network` + `device-tracking`', 'Brak `aaa authorization network` blokuje krok 2 pobierania dACL'],
          ['URL Redirect (`CWA`/`BYOD`)', '`url-redirect-acl` + `url-redirect`', '`ip http server` / `secure-server` + lokalny ACL', 'Wpis `permit ip any any` zapętla DNS i portal ISE!'],
          ['Domena głosowa IP Phone', '`device-traffic-class=voice`', '`switchport voice vlan <id>` + `multi-domain`', 'Zwracanie VLAN ID psuje współdzielenie portu przez PC i telefon'],
          ['Reautentykacja sterowana serwerem', '`Session-Timeout` + `Termination-Action=1`', 'IBNS 2.0 `authentication periodic` / `timer server`', 'Przełącznik ignoruje `Session-Timeout` bez timera `server`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Uwierzytelniona końcówka wpada w `Authz Failed` na Catalyst 9300 z komunikatem `%AUTHMGR-5-FAIL: Authorization failed`, mimo że ISE Live Logs pokazują `Access-Accept`',
          causes: [
            'ISE zwrócił nazwę VLAN (`CORP_DATA`) lub ID (`110`), których brak na danym przełączniku, ALBO krok 2 pobrania `dACL` zawiódł z powodu braku `aaa authorization network default group ...`.'
          ],
          resolution: [
            'Uruchom `show access-session interface <if> details` oraz `debug aaa authorization` / `debug radius` w laboratorium, by odróżnić brakujący VLAN od błędu pobierania dACL.',
            'Ujednolić numery/nazwy VLAN na szablonach przełączników i potwierdź obecność `aaa authorization network default group ISE_PROD_GRP` globalnie.'
          ]
        },
        {
          symptom:
            'Klient Guest/BYOD otrzymuje `URL Redirect` w `show access-session`, ale przeglądarka zawiesza się na `DNS_PROBE_FINISHED_NXDOMAIN` lub `ERR_CONNECTION_TIMED_OUT`',
          causes: [
            'Lista `ACL_CWA_REDIRECT` pominęła `deny udp any any eq domain` lub `deny ip any host <PSN_IP>`, przez co zapytania DNS i ruch HTTPS do portalu ISE wpadają w lokalny przechwyt przełącznika.',
            'Lub na Catalyst wyłączono globalnie `ip http server` / `ip http secure-server`.'
          ],
          resolution: [
            'Sprawdź, czy wpisy `deny` ACE dla DHCP (`67/68`), DNS (`53`) oraz wszystkich IP portalu ISE PSN stoją NAD `permit tcp any any eq www/443` w `ACL_CWA_REDIRECT`.',
            'Włącz `ip http server` oraz `ip http secure-server` (z ograniczającym `ip http access-class`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Cisco ISE dostarcza `dACL` (`ACS:CiscoSecure-Defined-ACL`) w dwóch osobnych rundach RADIUS w porównaniu do jednopakietowego `Filter-ID` lub dynamicznego VLAN wg RFC 3580?',
          a: 'Dynamiczny VLAN (`Tunnel-Private-Group-ID`) i `Filter-ID` docierają w całości w pierwszym `RADIUS Access-Accept`. Natomiast `dACL` zwraca w pierwszym `Access-Accept` wyłącznie wskaźnik skrótu (`#ACSACL#-IP-NAME-hash`); jeśli przełącznik nie ma go w cache, wysyła drugi `Access-Request` (`acs:download-acl=...`), otrzymując linie ACE w drugim `Access-Accept` — co wymaga `aaa authorization network`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w `url-redirect-acl` na IOS-XE dla ISE CWA/BYOD stosuje się wpisy `deny` dla DNS/DHCP/ISE-PSN oraz `permit tcp any any eq 80/443` dla ruchu WWW użytkownika?',
          a: 'W liście przekierowania Catalyst słowo `deny` oznacza „NIE przekierowuj do lokalnego serwera HTTP przełącznika — przepuszczaj normalnie”, dzięki czemu DHCP, DNS i połączenia HTTPS do portalu ISE PSN docierają bez przeszkód. Wpis `permit` wskazuje pakiety przechwytywane i kierowane na adres `url-redirect`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co zawodzi po cichu na Catalyst 9300 IOS-XE, gdy Authorization Profile w ISE zwraca **nazwę** VLAN (`Tunnel-Private-Group-ID = CORP_DATA`) zamiast numerycznego **ID** (`110`)?',
          a: 'IOS-XE dopasowuje nazwy VLAN z rozróżnieniem wielkości liter w lokalnej bazie VLAN przełącznika: każda różnica wielkości liter (`Corp_Data` vs `CORP_DATA`), spacja lub brakujący VLAN wywołuje natychmiastowy błąd `Authorization Failed`. Numeryczne VLAN ID eliminują literówki, a nazwy mają sens tylko wtedy, gdy ta sama rola ma różne ID w poszczególnych budynkach.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `Session-Timeout` (`Attribute 27`) oraz `Termination-Action = RADIUS-Request` (`Attribute 29`) wewnątrz Authorization Profile ISE sterują okresowym ponownym uwierzytelnianiem na przełączniku?',
          a: 'Ustawienie `Termination-Action = RADIUS-Request (1)` nakazuje przełącznikowi Catalyst NIE rozłączać portu po wygaśnięciu `Session-Timeout`, lecz zainicjować w tle odświeżenie (`Access-Request`) — pod warunkiem włączenia `authentication periodic` oraz `authentication timer reauthenticate server` na porcie. Bez `Termination-Action=1` (domyślnie `0`) wygaśnięcie `Session-Timeout` zrywa sesję.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja dwuetapowego dACL oraz odwróconego CWA Redirect ACL na Catalyst 9300',
        objectives: [
          'Potwierdzić działanie `aaa authorization network` dla pobierania `#ACSACL#`.',
          'Zweryfikować wyjątki `deny` w `ACL_CWA_REDIRECT` dla DNS oraz węzłów ISE PSN.'
        ],
        steps: [
          'Skonfiguruj `ACL_CWA_REDIRECT` najpierw bez wpisu `deny` dla DNS i zaobserwuj zablokowanie portalu w przeglądarce; następnie dodaj `deny udp any any eq domain` i potwierdź otwarcie portalu.',
          'Podepnij firmowy Authorization Profile zwracający `VLAN 110` + dACL `PERMIT_CORP`, a potem sprawdź `show access-session details` oraz `show ip access-lists dynamic`.',
          'Dodaj `Session-Timeout = 300` + `Termination-Action = RADIUS-Request` i zweryfikuj, że ponowne uwierzytelnienie nie zrywa fizycznego portu.'
        ]
      }
    }
  );
})();

