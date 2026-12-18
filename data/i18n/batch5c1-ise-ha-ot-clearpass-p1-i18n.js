// Localized Batch 5C.1 Cisco ISE 3.4 Guest CWA, BYOD, Posture, MDM & HA Survivability (Part 1: 2 subcategories, Topics 1-9)
// in Ukrainian (uk) and Polish (pl).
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
    'ise-guest-byod-posture',
    {
      name: 'Гостьовий CWA, онбординг BYOD, Posture та перевірка відповідності MDM',
      summary:
        'Життєвий цикл Central Web Authentication (Hotspot, Self-Registered та Sponsored Guest), інженерія TLS SAN/HSTS/CNA для порталу, BYOD Native Supplicant Provisioning (NSP) та пом\'якшення рандомізації MAC, Cisco Secure Client ISE Posture проти Agentless-оцінки, шлюзи відповідності Intune/Jamf MDM і тріаж петель CWA/Posture CoA.'
    },
    {
      name: 'Gościnny CWA, onboarding BYOD, Posture i zgodność MDM',
      summary:
        'Cykl życia Central Web Authentication (Hotspot, Self-Registered i Sponsored Guest), inżynieria TLS SAN/HSTS/CNA dla portalu, BYOD Native Supplicant Provisioning (NSP) oraz mitygacja randomizacji MAC, Cisco Secure Client ISE Posture vs ocena Agentless, bramki zgodności Intune/Jamf MDM i diagnostyka pętli CWA/Posture CoA.'
    }
  );

  regSub(
    'cisco',
    'ise-ha-ot-clearpass-migration',
    {
      name: 'Матриця відмов ISE HA, OT NAC на 50 майданчиках та міграція з ClearPass',
      summary:
        'Матриця відмов PAN/MnT/PSN в ISE 3.4, L4 VIP проти нативного балансування RADIUS/RadSec, виживання філій при обриві WAN (Critical Auth) та відновлення без thundering-herd штормів, проєкт масштабування на 50 майданчиків / 2 000 комутаторів, захист промислових OT/ICS/PLC мереж, Port-Security проти IBNS 2.0, безперебійні хвилі переходу, порівняння рушіїв політик ISE та ClearPass, мультивендорне співіснування та управління SLO після переходу.'
    },
    {
      name: 'Macierz awarii ISE HA, OT NAC dla 50 lokalizacji i migracja z ClearPass',
      summary:
        'Macierz awarii PAN/MnT/PSN w ISE 3.4, L4 VIP vs natywne równoważenie RADIUS/RadSec, przetrwanie oddziałów przy utracie WAN (Critical Auth) i odzyskiwanie bez burzy thundering-herd, plan skalowania dla 50 lokalizacji / 2 000 przełączników, utwardzanie OT/ICS/PLC w produkcji, Port-Security vs IBNS 2.0, bezpieczne fale przełączenia, porównanie silników polityk ISE vs ClearPass, współistnienie wieloproducenckie i zarządzanie SLO po migracji.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 7: GUEST CWA, BYOD ONBOARDING, POSTURE & MDM COMPLIANCE
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. ise-guest-cwa-hotspot-sponsored-flow
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-guest-cwa-hotspot-sponsored-flow',
    {
      title: 'Central Web Authentication (CWA) від початку до кінця: потоки Hotspot AUP проти Self-Registered і Sponsored Guest',
      designBrief:
        'Побудуйте наскрізну архітектуру Central Web Authentication (CWA) на дротових портах Catalyst 9300 та контролерах Catalyst 9800 WLC, поєднавши авторизацію перенаправлення MAB (`url-redirect-acl` + `url-redirect`), передавтентифікаційні dACL, робочі процеси схвалення спонсором, кешування в `GuestEndpoints` та підвищення прав через `RFC 5176` CoA.',
      overview:
        'Central Web Authentication (CWA) відокремлює хостинг captive-порталу від крайових комутаторів і бездротових контролерів, перенаправляючи неавтентифікованих гостей на центральний вузол Cisco ISE Policy Service Node (PSN). На відміну від Local Web Authentication (LWA), де облікові дані обробляє сам комутатор чи WLC, CWA починається з початкового MAB `Access-Request` від Catalyst 9300 або Catalyst 9800 WLC, отримує RADIUS `Access-Accept` із параметрами `url-redirect-acl` та динамічно сформованим `url-redirect`, що містить `Audit-Session-ID` комутатора, перехоплює незашифрований HTTP-трафік для автентифікації на порталі (Hotspot AUP, Self-Registered або Sponsored) і завершується через RADIUS CoA (`RFC 5176`) переходом у обмежений профіль гостьового інтернету. Чітке розмежування між виключенням із перенаправлення (`url-redirect-acl`), фільтрацією пакетів (`dACL`/VLAN ACL) і пріоритетом правил після порталу запобігає відкритим обходам доступу та нескінченним циклам перенаправлення.',
      keyConcepts: [
        {
          term: 'Двофазний життєвий цикл авторизації CWA (`MAB Redirect` -> `CoA Promotion`)',
          detail:
            'Фаза 1 спрацьовує на `Wireless_MAB` або `Wired_MAB`, коли MAC-адреса клієнта відсутня в `GuestEndpoints` (або не має активного потоку порталу), і повертає `Cisco-AVPair = url-redirect-acl=ACL_CWA_REDIRECT` разом із `url-redirect=https://guest.corp.example:8443/portal/gateway?sessionId=<SessionID>&portal=<ID>`. Фаза 2 запускається після проходження порталу: ISE записує MAC гостя у `GuestEndpoints`, надсилає `CoA-Reauth` (UDP/1700), і комутатор повторно оцінює MAB за вищим за пріоритетом правилом `GuestEndpoints`, яке видає `DACL_GUEST_INTERNET` без атрибутів перенаправлення.'
        },
        {
          term: 'Портали Hotspot (AUP) проти Self-Registered та Sponsored Guest',
          detail:
            'Портали Hotspot вимагають лише прийняття Acceptable Use Policy (AUP) (або спільного коду доступу) без персональної ідентифікації — оптимально для приймалень та залів очікування. Портали Self-Registered збирають дані гостя (ім\'я, email, телефон) з опціональним SMS/SMTP OTP або автоматичним схваленням. Портали Sponsored забезпечують корпоративну підзвітність: співробітники з прив\'язаних AD `SponsorGroups` створюють або підтверджують обмежені в часі облікові записи (`GuestType`, напр., 8 год Daily або 7 днів Contractor) з автоматичним очищенням через політики purge в ISE.'
        },
        {
          term: 'Синтаксис `url-redirect-acl` в IOS-XE проти передавтентифікаційного контролю доступу (`dACL`)',
          detail:
            'На Catalyst 9300 і Catalyst 9800 під IOS-XE список `url-redirect-acl` керує виключно перехопленням HTTP/HTTPS — НЕ відкиданням пакетів безпеки: `deny` виключає трафік із перенаправлення (дозволяючи прямі запити DNS UDP/53, DHCP UDP/67-68 і PSN `:8443`), тоді як `permit` запускає перенаправлення на портал. Оскільки `deny` не блокує горизонтальний RFC 1918 трафік, бойові проєкти завжди додають окремий пре-автентифікаційний `dACL` (або edge ACL гостьового VLAN), який пропускає лише DHCP, DNS і PSN `:8443`, блокуючи внутрішні корпоративні підмережі.'
        },
        {
          term: 'Вбудований `ip http server` / `ip http secure-server` на дротових та бездротових NAD',
          detail:
            'Навіть коли сам HTML/TLS гостьовий портал розміщено на ISE, комутатор Catalyst 9300 або контролер Catalyst 9800 WLC повинен запускати локальний механізм веб-перехоплення (`ip http server` і `ip http secure-server` на дротовому C9300; `parameter-map type webauth global` на C9800), щоб сформувати початкову відповідь `HTTP 302` із цільовим `url-redirect`.'
        },
        {
          term: 'Кешування MAC кінцевих точок (`AUP` / `Device Registration`) та політики очищення Purge',
          detail:
            'Увімкнення `Guest Device Registration` у Guest Portal або кешування `Endpoint Identity Group` для Hotspot дозволяє повторним гостям не проходити портал знову протягом `X` годин (максимальна тривалість `GuestType`). Заплановані правила очищення ISE (`Administration > Identity Management > Settings > Endpoint Purge`) щодня видаляють прострочені записи `GuestEndpoints`, щоб застарілі MAC не зберігали постійний доступ.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: У потоці CWA параметр `Audit-Session-ID` всередині `url-redirect` жорстко зв\'язує HTTP-форму порталу на TCP/8443 з вихідною L2-сесією на комутаторі чи WLC. Щойно гість натискає Accept або вводить дані спонсора, PSN, який обслуговує TCP/8443, знаходить власника сесії в MnT/кеші сесій і надсилає `CoA-Reauth` назад на NAD. Розміщення правила авторизації `GuestEndpoints` (або `Guest Flow = Authenticated`) ВИЩЕ початкового правила CWA Redirect гарантує, що повторний MAB перейде на чистий інтернет-доступ без повернення в цикл порталу.',
        'Передумови: Ізолюйте гостьовий трафік у виділеному Guest VRF або окремому Guest VLAN без прямої маршрутизації до корпоративних серверів RFC 1918; розгорніть DHCP, DNS і NTP у гостьовій підмережі; перевірте увімкнення `ip http server` / `ip http secure-server` (або глобального `parameter-map` `webauth` на C9800); переконайтеся, що `aaa server radius dynamic-author` довіряє IP кожного ISE PSN по UDP/1700; і звірте точний збіг регістру імен `url-redirect-acl` із профілями авторизації ISE.',
        'Платформні обмеження: Комутатори Catalyst 9300 підтримують дротове перенаправлення web-auth у сесіях IBNS 2.0 `MAB`, але інтенсивне перехоплення HTTPS-запитів навантажує CPU контрольної площини (`HTTP/HTTPS intercept` punts) сильніше за суто HTTP-тригери перенаправлення. Контролери Catalyst 9800 WLC підтримують таблиці станів webauth на клієнта та масштабують CWA на тисячі одночасних гостей, якщо точки доступу FlexConnect у режимі `local-switching` коректно маршрутизують трафік порталу й DNS до центрального PSN або локальної гостьової DMZ.',
        'Попередження про операційні ризики: Ніколи не завершуйте Guest CWA у спільному корпоративному SVI без примусового Guest VRF або суворого пре- та пост-автентифікаційного dACL/фаєрволу — правило `deny ip any host <PSN>` у `url-redirect-acl` лише пропускає перенаправлення, тож відсутність супутнього захисного ACL дозволить неавтентифікованим відвідувачам напряму звертатися до внутрішніх вузлів через не-HTTP порти (SSH, SMB, RDP)!',
        'Детермінований відкат: Якщо впровадження CWA-порталу або CoA блокує відвідувачів у лобі, тимчасово вимкніть проблемне правило CWA Authorization Profile або переведіть політику гостьового WLAN/порту на ізольований ACL доступу лише до інтернету зі збереженням заборон RFC 1918, а потім очистіть завислі сесії через `clear access-session interface <if>` або `wireless client mac-address <mac> deauthenticate`.'
      ],
      cliTitles: [
        'Catalyst 9300: дротовий CWA Redirect ACL, пре-автентифікаційний захист та політика IBNS 2.0',
        'Catalyst 9800 WLC: CWA WLAN, команди перевірки та симульований вивід'
      ],
      expected:
        'Simulated evidence: Початковий вивід `show access-session` демонструє `mab Authc Success` разом із `URL-Redirect ACL: ACL_CWA_REDIRECT`, `URL-Redirect: https://guest.corp.example:8443/...sessionId=0AC8320B...` та обмежувальним пре-автентифікаційним `ACS ACL`; після проходження порталу ISE надсилає `CoA-Reauth`, і оновлена сесія замінює перенаправлення на `DACL_GUEST_INTERNET`.',
      comparisonTable: {
        title: 'Типи гостьових порталів Cisco ISE 3.4 та операційні компроміси',
        headers: ['Режим порталу', 'Підтвердження особи', 'Операційне навантаження', 'Аудит і строк дії'],
        rows: [
          ['Hotspot (AUP / код доступу)', 'Відсутнє (прийняття AUP або спільний код)', 'Мінімальне; без участі служби підтримки', 'Облік лише за MAC; коротке вікно purge (4–24 год)'],
          ['Self-Registered Guest', 'Email/SMS OTP або форма з авто-схваленням', 'Низьке–помірне; залежить від SMTP/SMS-шлюзу', 'Зберігає введені гостем дані; налаштовувана макс. кількість днів'],
          ['Sponsored Guest', 'Підтвердження корпоративним спонсором (AD/Entra)', 'Помірне; потребує RBAC для Sponsor Group', 'Найсильніший аудиторський слід (`Sponsor` + `Guest`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Гість завершує портал ISE Hotspot/Sponsored і бачить "Network access granted", але наступні HTTP-запити знову перенаправляються на портал',
          causes: [
            'В ISE Authorization Policy початкове правило `CWA_Redirect` розміщено вище за пост-портальне правило дозволу `GuestEndpoints` / `Guest Flow`.',
            'Пакет CoA UDP/1700 від ISE PSN був відкинутий або відхилений із `NAK` (`Session Not Found` чи відсутня довіра `dynamic-author`), залишивши на комутаторі старий стан `url-redirect`.'
          ],
          resolution: [
            'Перевірте порядок правил ISE Policy Set: `GuestEndpoints` (з умовою `PortalUser` / `GuestFlow`) має оцінюватися ДО резервного правила `MAB_CWA_Redirect`.',
            'Виконайте `show aaa dynamic-author statistics` на комутаторі Catalyst чи WLC, щоб перевірити кількість отриманих CoA проти `NAK`, і підтвердіть наявність усіх IP вузлів PSN у `aaa server radius dynamic-author`.'
          ]
        },
        {
          symptom:
            'Дротовий або бездротовий гість отримує IP-адресу через DHCP, але браузер нескінченно крутить індикатор завантаження замість відкриття `https://guest.corp.example:8443`',
          causes: [
            'У `ACL_CWA_REDIRECT` пропущено `deny ip any host <PSN-IP>` або `deny udp any any eq domain`, через що комутатор/WLC зациклює перенаправлення самого порталу чи DNS-пакетів.',
            'На комутаторі Catalyst 9300 було вимкнено `ip http server` / `ip http secure-server`, що унеможливило локальну ін\'єкцію редиректу `HTTP 302`.'
          ],
          resolution: [
            'Переконайтеся, що `ACL_CWA_REDIRECT` починається з явних рядків `deny` для DNS (UDP/53), DHCP і кожного IP ISE PSN перед правилами `permit tcp any any eq www` / `443`.',
            'Перевірте `ip http server` та `ip http secure-server` на дротових комутаторах Catalyst і протестуйте `nslookup guest.corp.example` з гостьового VLAN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ISE вбудовує Audit Session ID комутатора у рядок запиту CWA url-redirect і що ламається, якщо проксі або NAT змінює цей параметр?',
          a: 'Токен `sessionId` прив\'язує позасмугове відправлення HTTPS-форми на TCP/8443 до точного IP NAD, порту/WLAN та активної L2-сесії в ISE. Якщо проміжний зворотний проксі обрізає чи переписує параметри запиту або в RADIUS Accounting відсутній `Audit-Session-ID`, PSN не зможе співставити вхід гостя із сесією комутатора і не надішле `CoA-Reauth`.',
        },
        {
          q: 'Чим портали Hotspot AUP, Self-Registered Guest та Sponsored Guest відрізняються за життєвим циклом ідентичності GuestEndpoints, розкладами очищення та аудитом?',
          a: 'Hotspot записує до `GuestEndpoints` лише MAC кінцевої точки для короткого кешування AUP без персональної відповідальності. Портали Self-Registered створюють запис `GuestUser`, прив\'язаний до вказаних гостем email/SMS-полів з опціональною перевіркою OTP. Портали Sponsored забезпечують корпоративну підзвітність: авторизований співробітник AD/Entra з відповідної `SponsorGroup` створює або підтверджує `GuestUser` і задає строк дії `GuestType` до того, як ISE очистить і користувача, і кешований MAC.',
        },
        {
          q: 'Чому на Catalyst 9300 при виконанні дротового CWA обов\'язково вмикати ip http server (та ip http secure-server), попри те, що сам гостьовий портал працює на ISE PSN?',
          a: 'Комутатор Catalyst 9300 має перехопити вихідне TCP/80 (або TCP/443) з\'єднання клієнта програмно і згенерувати відповідь `HTTP 302 Found`, що вказує на `https://guest.corp.example:8443/...`. Без запущеного вбудованого HTTP/HTTPS-сервера IOS-XE комутатор не може відповісти на перехоплений TCP-сокет і доставити URL перенаправлення.',
        },
        {
          q: 'Чому архітектор повинен поєднувати url-redirect-acl із окремим пре-автентифікаційним dACL замість того, щоб покладатися лише на redirect ACL для ізоляції неавтентифікованих гостей?',
          a: 'В IOS-XE список `url-redirect-acl` визначає лише те, які потоки перехоплюються, а які пропускаються без редиректу: запис `deny` означає "пересилати нормально без перенаправлення", а НЕ "відкидати". Без супутнього пре-автентифікаційного `dACL` (або гостьової політики фаєрволу), що блокує корпоративні діапазони RFC 1918, неавтентифіковані гості могли б напряму надсилати SSH, SMB або ICMP на внутрішні сервери.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова дротового/бездротового CWA зі схваленням спонсора та пре-автентифікаційною ізоляцією',
        objectives: [
          'Налаштувати `ACL_CWA_REDIRECT` та пре-автентифікаційний `dACL` для суворої ізоляції до входу на порталі.',
          'Підтвердити перехід `MAB -> url-redirect -> CoA-Reauth -> GuestEndpoints` у `show access-session` та ISE Live Logs.'
        ],
        steps: [
          'Створіть `ACL_CWA_REDIRECT` із правилами `deny` для DHCP, DNS та IP PSN, а потім `permit tcp any any eq www` та `eq 443` на лабораторному Catalyst 9300.',
          'Прив\'яжіть `PM_GUEST_CWA`, перевірте `ip http server` та довіру `dynamic-author`, під\'єднайте тестового клієнта і переконайтеся, що `show access-session details` показує `url-redirect` і пре-автентифікаційний `dACL`.',
          'Спробуйте пінг внутрішньої адреси RFC 1918 (має блокуватися пре-автентифікаційним `dACL`), відкрийте звичайну HTTP-сторінку для виклику порталу, виконайте Sponsored-вхід і перевірте, що `CoA-Reauth` знімає `url-redirect` і активує `DACL_GUEST_INTERNET`.'
        ]
      }
    },
    {
      title: 'Central Web Authentication (CWA) od początku do końca: przepływy Hotspot AUP vs Self-Registered vs Sponsored Guest',
      designBrief:
        'Zaprojektuj kompletny mechanizm Central Web Authentication (CWA) na portach przewodowych Catalyst 9300 oraz kontrolerach Catalyst 9800 WLC, łącząc autoryzację przekierowania MAB (`url-redirect-acl` + `url-redirect`), listy dACL przed uwierzytelnieniem, ścieżki akceptacji sponsora, buforowanie `GuestEndpoints` oraz awans sesji przez `RFC 5176` CoA.',
      overview:
        'Central Web Authentication (CWA) oddziela hosting portalu captive od przełączników dostępowych i kontrolerów bezprzewodowych, przekierowując nieuwierzytelnionych gości do centralnego węzła Cisco ISE Policy Service Node (PSN). W przeciwieństwie do Local Web Authentication (LWA), gdzie poświadczenia obsługuje sam przełącznik lub WLC, CWA rozpoczyna się od początkowego żądania MAB `Access-Request` z Catalyst 9300 lub Catalyst 9800 WLC, otrzymuje RADIUS `Access-Accept` z parametrami `url-redirect-acl` i dynamicznie wygenerowanym `url-redirect` zawierającym `Audit-Session-ID` przełącznika, przechwytuje otwarty ruch przeglądarki do uwierzytelnienia w portalu (Hotspot AUP, Self-Registered lub Sponsored) i kończy się wysłaniem RADIUS CoA (`RFC 5176`) nadającego ograniczony profil dostępu do Internetu. Precyzyjne rozdzielenie wyłączeń z przekierowania (`url-redirect-acl`), filtrowania pakietów (`dACL`/VLAN ACL) oraz kolejności reguł po zalogowaniu eliminuje luki bezpieczeństwa i nieskończone pętle przekierowań.',
      keyConcepts: [
        {
          term: 'Dwufazowy cykl życia autoryzacji CWA (`MAB Redirect` -> `CoA Promotion`)',
          detail:
            'Faza 1 dopasowuje `Wireless_MAB` lub `Wired_MAB`, gdy adres MAC urządzenia nie figuruje w `GuestEndpoints` (lub nie ma aktywnego przepływu portalu), zwracając `Cisco-AVPair = url-redirect-acl=ACL_CWA_REDIRECT` oraz `url-redirect=https://guest.corp.example:8443/portal/gateway?sessionId=<SessionID>&portal=<ID>`. Faza 2 następuje po akceptacji w portalu: ISE zapisuje MAC gościa w `GuestEndpoints`, wysyła `CoA-Reauth` (UDP/1700), a przełącznik ponownie ewaluuje MAB wobec wyżej umieszczonej reguły `GuestEndpoints`, zwracając `DACL_GUEST_INTERNET` bez atrybutów przekierowania.'
        },
        {
          term: 'Portale Hotspot (AUP) vs Self-Registered vs Sponsored Guest',
          detail:
            'Portale Hotspot wymagają wyłącznie akceptacji Acceptable Use Policy (AUP) (lub wspólnego kodu dostępu) bez przypisywania tożsamości — idealne do stref recepcji. Portale Self-Registered zbierają dane gościa (imię, e-mail, telefon) z opcjonalnym kodem OTP przez SMS/SMTP lub automatycznym zatwierdzaniem. Portale Sponsored egzekwują odpowiedzialność korporacyjną: pracownicy ze zmapowanych grup AD `SponsorGroups` tworzą lub akceptują konta ograniczone czasowo (`GuestType`, np. 8h Daily lub 7d Contractor) wraz z automatycznymi regułami czyszczenia ISE.'
        },
        {
          term: 'Składnia `url-redirect-acl` w IOS-XE vs kontrola dostępu przed uwierzytelnieniem (`dACL`)',
          detail:
            'Na przełącznikach Catalyst 9300 i kontrolerach Catalyst 9800 z IOS-XE lista `url-redirect-acl` steruje wyłącznie przechwytywaniem HTTP/HTTPS — NIE odrzucaniem pakietów bezpieczeństwa: `deny` wyklucza ruch z przekierowania (przepuszczając bezpośrednio DNS UDP/53, DHCP UDP/67-68 oraz PSN `:8443`), natomiast `permit` uruchamia przekierowanie na portal. Ponieważ `deny` nie blokuje ruchu bocznego RFC 1918, projekty produkcyjne zawsze dołączają osobny `dACL` przed uwierzytelnieniem (lub brzegowy ACL VLAN-u gościnnego), zezwalający wyłącznie na DHCP, DNS i PSN `:8443` przy jednoczesnym blokowaniu podsieci firmowych.'
        },
        {
          term: 'Wbudowany `ip http server` / `ip http secure-server` na przewodowych i bezprzewodowych urządzeniach NAD',
          detail:
            'Mimo że faktyczną stronę HTML/TLS portalu gościnnego utrzymuje ISE, przełącznik Catalyst 9300 lub kontroler Catalyst 9800 WLC musi uruchamiać lokalny silnik przechwytywania HTTP (`ip http server` i `ip http secure-server` na przewodowym C9300; `parameter-map type webauth global` na C9800), aby wygenerować pierwotną odpowiedź `HTTP 302` wskazującą adres `url-redirect`.'
        },
        {
          term: 'Buforowanie MAC urządzeń końcowych (`AUP` / `Device Registration`) i polityki czyszczenia (Purge)',
          detail:
            'Konfiguracja `Guest Device Registration` w Guest Portal lub buforowania `Endpoint Identity Group` dla Hotspot pozwala powracającym gościom pominąć ponowne logowanie przez `X` godzin (maksymalny czas dostępu `GuestType`). Harmonogramowe reguły ISE Purge (`Administration > Identity Management > Settings > Endpoint Purge`) codziennie usuwają wygasłe wpisy `GuestEndpoints`, aby stare adresy MAC nie zachowywały trwałego obejścia portalu.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: W przepływie CWA identyfikator `Audit-Session-ID` wewnątrz `url-redirect` jednoznacznie wiąże zgłoszenie HTTP portalu na porcie TCP/8443 z oryginalną sesją warstwy 2 na przełączniku lub WLC. Po kliknięciu Accept przez gościa albo wpisaniu poświadczeń sponsora węzeł PSN obsługujący TCP/8443 odszukuje właściciela sesji w MnT/pamięci sesji i wysyła `CoA-Reauth` do NAD. Umieszczenie reguły autoryzacji `GuestEndpoints` (lub `Guest Flow = Authenticated`) POWYŻEJ reguły początkowego przekierowania CWA gwarantuje, że ponowna ewaluacja MAB trafi do profilu samego Internetu zamiast zapętlać portal.',
        'Wymagania wstępne: Odseparuj ruch gościnny w dedykowanym Guest VRF lub odizolowanym Guest VLAN bez bezpośredniego routingu do serwerów korporacyjnych RFC 1918; zapewnij DHCP, DNS i NTP w podsieci gościnnej; zweryfikuj włączenie `ip http server` / `ip http secure-server` (lub globalnego `parameter-map` `webauth` na C9800); upewnij się, że `aaa server radius dynamic-author` ufa każdemu adresowi IP węzłów ISE PSN na UDP/1700 oraz że nazwy `url-redirect-acl` pokrywają się co do znaku z profilami autoryzacji ISE.',
        'Ograniczenia platformy: Przełączniki Catalyst 9300 obsługują przewodowe przekierowanie web-auth w sesjach IBNS 2.0 `MAB`, jednak intensywne przechwytywanie HTTPS obciąża CPU płaszczyzny sterowania (`HTTP/HTTPS intercept` punts) bardziej niż przekierowania samego HTTP. Kontrolery Catalyst 9800 WLC utrzymują tablice stanów webauth per klient i skalują CWA do tysięcy jednoczesnych gości pod warunkiem, że punkty dostępowe FlexConnect w trybie `local-switching` czysto kierują ruch portalu i DNS do centralnego PSN lub lokalnego DMZ gościnnego.',
        'Ostrzeżenie o ryzyku operacyjnym: Nigdy nie kończ sieci Guest CWA we wspólnym korporacyjnym SVI bez wymuszonego Guest VRF lub restrykcyjnej listy pre-auth/post-auth dACL/zapory — wpis `deny ip any host <PSN>` w `url-redirect-acl` pomija jedynie przekierowanie, więc brak towarzyszącego ACL bezpieczeństwa pozwoli nieuwierzytelnionym gościom łączyć się bezpośrednio z serwerami wewnętrznymi na portach innych niż HTTP (SSH, SMB, RDP)!',
        'Deterministyczne wycofanie (Rollback): Jeśli wdrożenie portalu CWA lub CoA zablokuje gości w recepcji, tymczasowo wyłącz wadliwą regułę CWA Authorization Profile albo przełącz politykę WLAN/portu gościnnego na odizolowany ACL samego Internetu z zachowaniem blokady RFC 1918, a następnie zresetuj zablokowane sesje poleceniem `clear access-session interface <if>` lub `wireless client mac-address <mac> deauthenticate`.'
      ],
      cliTitles: [
        'Catalyst 9300: przewodowy CWA Redirect ACL, ochrona przed uwierzytelnieniem i polityka IBNS 2.0',
        'Catalyst 9800 WLC: WLAN CWA, polecenia weryfikacji oraz symulowany wynik'
      ],
      expected:
        'Simulated evidence: Początkowy wynik `show access-session` pokazuje `mab Authc Success` wraz z `URL-Redirect ACL: ACL_CWA_REDIRECT`, `URL-Redirect: https://guest.corp.example:8443/...sessionId=0AC8320B...` oraz restrykcyjnym `ACS ACL` przed uwierzytelnieniem; po ukończeniu portalu ISE wysyła `CoA-Reauth`, a odświeżona sesja zastępuje przekierowanie listą `DACL_GUEST_INTERNET`.',
      comparisonTable: {
        title: 'Typy portali gościnnych Cisco ISE 3.4 i kompromisy operacyjne',
        headers: ['Tryb portalu', 'Weryfikacja tożsamości', 'Narzut operacyjny', 'Audyt i wygasanie'],
        rows: [
          ['Hotspot (AUP / kod dostępu)', 'Brak (akceptacja AUP lub wspólny kod)', 'Najniższy; brak udziału helpdesku', 'Przypisanie tylko do MAC; krótkie okno purge (4–24h)'],
          ['Self-Registered Guest', 'OTP e-mail/SMS lub formularz z auto-akceptacją', 'Niski–umiarkowany; wymaga bramki SMTP/SMS', 'Loguje dane podane przez gościa; konfigurowalny limit dni'],
          ['Sponsored Guest', 'Zatwierdzenie przez sponsora firmowego (AD/Entra)', 'Umiarkowany; wymaga RBAC dla Sponsor Group', 'Najmocniejszy ślad audytowy (`Sponsor` + `Guest`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Gość kończy portal ISE Hotspot/Sponsored z komunikatem "Network access granted", lecz kolejne żądania HTTP ponownie przekierowują go do portalu',
          causes: [
            'W ISE Authorization Policy początkowa reguła `CWA_Redirect` została umieszczona ponad regułą dostępu po portalu `GuestEndpoints` / `Guest Flow`.',
            'Pakiet CoA UDP/1700 z węzła ISE PSN został odrzucony na trasie lub odrzucony kodem `NAK` (`Session Not Found` albo brak wpisu zaufania `dynamic-author`), pozostawiając przełącznik ze starym stanem `url-redirect`.'
          ],
          resolution: [
            'Zweryfikuj kolejność reguł ISE Policy Set: `GuestEndpoints` (z warunkiem `PortalUser` / `GuestFlow`) musi być oceniana PRZED regułą rezerwową `MAB_CWA_Redirect`.',
            'Wykonaj `show aaa dynamic-author statistics` na przełączniku Catalyst/WLC, aby porównać odebrane pakiety CoA z licznikami `NAK`, i potwierdź obecność wszystkich adresów IP PSN w sekcji `aaa server radius dynamic-author`.'
          ]
        },
        {
          symptom:
            'Gość przewodowy lub bezprzewodowy uzyskuje adres IP przez DHCP, ale przeglądarka kręci się w nieskończoność zamiast otworzyć `https://guest.corp.example:8443`',
          causes: [
            'Lista `ACL_CWA_REDIRECT` pominęła wpis `deny ip any host <PSN-IP>` lub `deny udp any any eq domain`, co powoduje zapętlenie przekierowania samego portalu lub pakietów DNS.',
            'Na przełączniku Catalyst 9300 wyłączono `ip http server` / `ip http secure-server`, uniemożliwiając lokalne wstrzyknięcie przekierowania `HTTP 302`.'
          ],
          resolution: [
            'Upewnij się, że `ACL_CWA_REDIRECT` zaczyna się od jawnych linii `deny` dla DNS (UDP/53), DHCP oraz każdego adresu IP ISE PSN przed regułami `permit tcp any any eq www` / `443`.',
            'Zweryfikuj `ip http server` i `ip http secure-server` na przewodowych przełącznikach Catalyst oraz przetestuj `nslookup guest.corp.example` z VLAN-u gościnnego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ISE umieszcza Audit Session ID przełącznika w ciągu zapytania CWA url-redirect i co ulega uszkodzeniu, jeśli proxy lub NAT zmieni ten parametr?',
          a: 'Token `sessionId` wiąże pozapasmowe wysłanie formularza HTTPS na porcie TCP/8443 z dokładnym adresem IP urządzenia NAD, portem/WLAN oraz aktywną sesją L2 w bazie ISE. Jeśli pośredniczące reverse proxy usunie lub przepisze parametry zapytania albo w RADIUS Accounting zabraknie atrybutu `Audit-Session-ID`, PSN nie powiąże logowania gościa z sesją przełącznika i nie wyśle `CoA-Reauth`.',
        },
        {
          q: 'Czym różnią się portale Hotspot AUP, Self-Registered Guest i Sponsored Guest w zakresie cyklu życia tożsamości GuestEndpoints, harmonogramów czyszczenia oraz rozliczalności audytowej?',
          a: 'Hotspot zapisuje w `GuestEndpoints` wyłącznie MAC urządzenia do krótkiego buforowania AUP bez rozliczalności osobowej. Portale Self-Registered tworzą wpis `GuestUser` powiązany z podanymi przez gościa polami e-mail/SMS i opcjonalnym OTP. Portale Sponsored wymuszają rozliczalność korporacyjną: uwierzytelniony pracownik AD/Entra ze zmapowanej grupy `SponsorGroup` tworzy lub akceptuje konto `GuestUser` i przypisuje ważność `GuestType`, zanim ISE usunie zarówno użytkownika, jak i buforowany MAC.',
        },
        {
          q: 'Dlaczego na przełączniku Catalyst 9300 realizującym przewodowe CWA konieczne jest włączenie ip http server (oraz ip http secure-server), mimo że właściwy portal gościnny hostuje ISE PSN?',
          a: 'Przełącznik Catalyst 9300 musi programowo przechwycić wychodzące połączenie TCP/80 (lub TCP/443) urządzenia końcowego i wygenerować odpowiedź `HTTP 302 Found` wskazującą `https://guest.corp.example:8443/...`. Bez uruchomionego wbudowanego serwera HTTP/HTTPS w IOS-XE przełącznik nie może odpowiedzieć na przechwycone gniazdo TCP i dostarczyć adresu przekierowania.',
        },
        {
          q: 'Dlaczego architekt musi łączyć url-redirect-acl z osobną listą dACL przed uwierzytelnieniem zamiast polegać na samym redirect ACL w celu odizolowania nieuwierzytelnionych gości?',
          a: 'W IOS-XE lista `url-redirect-acl` decyduje wyłącznie o tym, które przepływy są przechwytywane, a które przepuszczane bezpośrednio — wpis `deny` oznacza „przekaż normalnie bez przekierowania", a NIE „odrzuć". Bez towarzyszącej listy `dACL` przed uwierzytelnieniem (lub polityki zapory gościnnej) blokującej firmowe zakresy RFC 1918 nieuwierzytelnieni goście mogliby wysyłać ruch SSH, SMB czy ICMP bezpośrednio do serwerów wewnętrznych.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: budowa przewodowego/bezprzewodowego CWA z akceptacją sponsora i izolacją przed uwierzytelnieniem',
        objectives: [
          'Skonfigurować `ACL_CWA_REDIRECT` oraz listę `dACL` przed uwierzytelnieniem wymuszającą ścisłą izolację przed logowaniem w portalu.',
          'Zweryfikować przejście `MAB -> url-redirect -> CoA-Reauth -> GuestEndpoints` w `show access-session` oraz ISE Live Logs.'
        ],
        steps: [
          'Utwórz `ACL_CWA_REDIRECT` z regułami `deny` dla DHCP, DNS i adresów PSN, a następnie `permit tcp any any eq www` oraz `eq 443` na laboratoryjnym Catalyst 9300.',
          'Podepnij `PM_GUEST_CWA`, sprawdź `ip http server` oraz zaufanie `dynamic-author`, podłącz stację testową i potwierdź w `show access-session details` obecność `url-redirect` i pre-auth `dACL`.',
          'Wykonaj ping do wewnętrznego adresu RFC 1918 (powinien zostać zablokowany przez pre-auth `dACL`), otwórz zwykłą stronę HTTP wywołującą portal, dokończ logowanie Sponsored i sprawdź, czy `CoA-Reauth` usuwa `url-redirect` i aktywuje `DACL_GUEST_INTERNET`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. ise-cwa-portal-tls-cert-dns-hsts
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-cwa-portal-tls-cert-dns-hsts',
    {
      title: 'TLS PKI порталу CWA, публічні сертифікати SAN, Split-Horizon DNS, порти 8443/443 та інженерія HSTS / CNA',
      designBrief:
        'Усуньте непрохідні TLS-помилки HSTS і зависання Captive Network Assistant (CNA) на некерованих пристроях гостей шляхом впровадження сертифікатів Public-CA із SAN, Split-Horizon DNS для `guest.corp.example`, виділеного IP/порту 443 для порталу та RFC 8910 DHCP Option 114.',
      overview:
        'Сучасні смартфони та ноутбуки відвідувачів застосовують жорстку перевірку TLS, Certificate Transparency та списки попереднього завантаження HTTP Strict Transport Security (HSTS) (`*.corp.example`, `.app`, `.dev`). Якщо CWA-портал ISE показує самопідписаний сертифікат, сертифікат внутрішнього Enterprise Sub-CA або IP-літерал (`https://10.200.50.21:8443`), браузери некерованих гостей блокують з\'єднання фатальною помилкою HSTS без можливості натиснути "Продовжити" ще до появи кнопки AUP. Старші архітектори вирішують це детерміновано через публічно довірений сертифікат CA, прив\'язаний конкретно до ролі `Portal` в ISE з FQDN або wildcard `SAN`, Split-Horizon DNS, що розв\'язує `guest.corp.example` у локальний/регіональний Guest-інтерфейс PSN, чітке розділення інтерфейсів TCP/443 проти TCP/8443 та виявлення порталу за RFC 8910 Captive Portal API.',
      keyConcepts: [
        {
          term: 'Сертифікат Public CA (роль `Portal`) проти внутрішнього Enterprise PKI (`Admin` / `EAP`)',
          detail:
            'Корпоративні пристрої довіряють внутрішньому Enterprise Root CA через GPO/MDM, тому сертифікати `EAP Authentication` та `Admin` використовують внутрішній PKI. Некеровані телефони гостей НЕ довіряють вашому внутрішньому CA: сертифікат ISE у ролі `Portal` ОБОВ\'ЯЗКОВО має бути підписаний глобально довіреним Public CA (DigiCert/Sectigo/GlobalSign) із `DNS: guest.corp.example` (або регіональним `ise-psn01.corp.example` + wildcard `*.guest.corp.example`) у Subject Alternative Name (`SAN`).'
        },
        {
          term: 'Механіка жорсткого блокування HSTS (`Strict-Transport-Security`)',
          detail:
            'Коли домен (або батьківський кореневий домен із `includeSubDomains`) задає HSTS, браузери забороняють ручне ігнорування TLS-помилок (`NET::ERR_CERT_AUTHORITY_INVALID`, розбіжність `SAN` або прострочений leaf-сертифікат). Так само перенаправлення на IP-адресу провалює перевірку імені хоста RFC 5280 і викликає негайне відхилення в iOS/Android Captive Network Assistant (CNA).'
        },
        {
          term: 'Split-Horizon DNS та регіональна прив\'язка порталу PSN',
          detail:
            'Гостьові області DHCP видають внутрішні/DMZ DNS-резолвери із зоною Split-Horizon, де `guest.corp.example` веде на найближчий Guest VIP/IP вузла ISE PSN (`10.200.50.21`), а не на публічний інтернет-IP. У мульти-PSN інсталяціях без HTTPS зворотного проксі ISE перенаправляє на налаштований `Portal FQDN` (`Certificate Subject/SAN`), тож DNS кожного майданчика має розв\'язувати `guest.corp.example` на PSN, який утримує живий `Audit-Session-ID` або ділить стан через PSN node group/балансувальник.'
        },
        {
          term: 'Прив\'язка порталу до TCP `8443` проти `443` та розділення через два NIC',
          detail:
            'Типово ISE прив\'язує гостьові портали до TCP/8443, щоб не конфліктувати з Admin GUI/API на TCP/443 інтерфейсу `GigabitEthernet 0`. Щоб обслуговувати гостьові портали на дружньому до корпоративних проксі порту TCP/443 (`https://guest.corp.example/portal/...` без блокування `:8443`), налаштуйте вторинний інтерфейс PSN (`GigabitEthernet 1` або віртуальну NIC IP) виключно під Portal-трафік на порту 443 і прив\'яжіть Guest Portal саме до нього.'
        },
        {
          term: 'Captive Network Assistant (CNA) та RFC 8910 DHCP Option 114',
          detail:
            'Apple (`captive.apple.com`), Android (`connectivitycheck.gstatic.com`) та Windows (`www.msftconnecttest.com`) одразу після DHCP надсилають легкі HTTP-проби для виявлення captive-порталу й відкриття вікна CNA. Підтримка RFC 8910 (`DHCP Option 114`, що повертає `https://guest.corp.example:8443/...` або API JSON) запускає нативний системний портал навіть тоді, коли фонові HTTPS-проби не перехоплюються чисто.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Потік гостьового CWA завершується чисто лише тоді, коли DNS-ім\'я в `url-redirect`, `SAN` всередині сертифіката `Portal` на ISE та IP-адреса PSN, що приймає TLS-рукостискання TCP/443 або TCP/8443, повністю збігаються. Критично важливо: якщо вузли ISE PSN стоять за балансованим HTTPS VIP (`guest.corp.example`), persistence ОБОВ\'ЯЗКОВО має тримати клієнта на тому самому PSN, де зберігається сесія порталу, АБО PSN повинні входити до спільного `PSN Node Group` (координація `CoA`/стану сесій) чи термінувати HTTPS без розриву маршрутизації `sessionId`.',
        'Передумови: Переконайтеся, що `guest.corp.example` має дійсний TLS-сертифікат Public CA (`Server Authentication` EKU `1.3.6.1.5.5.7.3.1`, строк дії <= 398 днів, повний ланцюжок проміжних сертифікатів завантажено в `Trusted Certificates` ISE), перевірте, що DNS у Guest DHCP розв\'язує `guest.corp.example` у Guest-інтерфейс PSN, переконайтеся, що `ACL_CWA_REDIRECT` виключає з перехоплення TCP/UDP 53 і Guest IP вузла PSN, а правила фаєрволу пропускають CRL/OCSP перевірки, якщо гостьові пристрої валідують відкликання.',
        'Платформні обмеження: Apple iOS/macOS жорстко обмежує максимальний термін дії сертифікатів до `825` днів (а Public CA до `398` днів з переходом до `200->47`), вимагає `SHA-256+` і перевіряє виключно `SAN` (ігноруючи застарілий `CN`). Крім того, локальні trustpoint-сертифікати `webauth` на C9800 WLC при HTTPS-перехопленні (`webauth-http-enable`) не можуть підміняти довільні зовнішні HTTPS-сайти (`https://google.com`) без попередження про невідповідність сертифіката — тому прості HTTP-проби ОС CNA (`captive.apple.com`) залишаються головним надійним тригером.',
        'Попередження про операційні ризики: НІКОЛИ не прив\'язуйте одну й ту саму IP/NIC (`GigabitEthernet 0`) одночасно до Admin GUI TCP/443 і Public Guest Portal TCP/443 — це відкриває адміністративні кінцеві точки ISE на гостьових VLAN або зриває адмін-доступ під час ротації сертифіката порталу. Також не ставте `Strict-Transport-Security: max-age=31536000; includeSubDomains` на кореневий домен `corp.example`, якщо портал із внутрішнім CA використовує `*.corp.example`!',
        'Детермінований відкат: Зберігайте попередній дійсний Public CA сертифікат Portal у резервній копії в ISE (`System Certificates`) і не вимикайте прив\'язку порталу на порту `8443`, доки перехід на порт `443` (`GigabitEthernet 1`) та Split-Horizon DNS не буде перевірено з недоменного смартфона; відкат A-запису DNS та порту/інтерфейсу порталу в ISE відновлює роботу `8443` за 60 секунд.'
      ],
      cliTitles: [
        'IOS-XE: область Guest DHCP з RFC 8910 Option 114 та готовність Split-DNS порталу',
        'Перевірка TLS-ланцюжка порталу, SAN і перенаправлення CNA + симульований вивід'
      ],
      expected:
        'Simulated evidence: `openssl s_client` підтверджує `Verify return code: 0 (ok)` з видавцем Public CA, валідним 365-денним вікном та відповідним SAN `DNS:guest.corp.example`; `dig` показує, що Split-Horizon DNS повертає виділений Guest-інтерфейс PSN `10.200.52.21` на порту `443`.',
      comparisonTable: {
        title: 'Варіанти проєктування сертифікатів та прив\'язки порталу ISE Guest',
        headers: ['Варіант проєктування', 'Поведінка некерованого телефону', 'Сумісність з HSTS / CNA', 'Операційна вимога'],
        rows: [
          ['Самопідписаний / внутрішній Sub-CA', 'Блокується (`Untrusted Authority`)', 'Жорстко падає під доменами HSTS', 'Придатний лише для керованих корпоративних пристроїв'],
          ['Перенаправлення на IP-літерал (`10.200.50.21`)', 'Невідповідність SAN IP у мобільних ОС', 'Ламає CNA і сучасні перевірки TLS', 'Застарілий антипатерн; уникати у продакшені'],
          ['Public CA SAN + `Gi0` порт `8443`', 'Довіряється без проблем iOS/Android', 'Працює, якщо вихідний `:8443` не фільтрується', 'Потребує Split-DNS `guest.corp.example` -> PSN'],
          ['Public CA SAN + виділений `Gi1` порт `443`', 'Довіряється чисто; без тертя по портах', 'Оптимально для CNA і обходу проксі', 'Окремий Guest NIC/IP для ізоляції Admin GUI']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Гостьові iPhone відкривають CNA і миттєво показують "Cannot Verify Server Identity" без кнопки обходу "Trust"',
          causes: [
            'Роль сертифіката `Portal` в ISE прив\'язана до внутрішнього Enterprise Sub-CA або самопідписаного сертифіката замість Public CA, або в ланцюжку ISE відсутній проміжний сертифікат CA.',
            'Батьківський домен `corp.example` транслює HSTS `includeSubDomains`, блокуючи недовірені сертифікати `*.corp.example`.'
          ],
          resolution: [
            'Встановіть проміжний і кореневий сертифікати Public CA в `Trusted Certificates` ISE та прив\'яжіть листовий сертифікат Public CA (`SAN = guest.corp.example`) конкретно до ролі `Portal` (використавши окремий нейтральний домен, якщо `corp.example` входить до HSTS preload).'
          ]
        },
        {
          symptom:
            'Сертифікат порталу перевіряється чисто через `openssl`, проте гості отримують `404` або `Session Expired` при перенаправленні на `guest.corp.example` між двома PSN',
          causes: [
            'Round-robin DNS повернув `PSN-2` (`10.200.52.22`) для `guest.corp.example`, тоді як початковий MAB `Access-Request` і `sessionId` редиректу створив `PSN-1` (`10.200.52.21`) без спільного PSN Node Group або sticky LB.'
          ],
          resolution: [
            'Налаштуйте `PSN Node Group` в ISE (або прив\'яжіть комутатор до регіонального PSN відповідно до локального Split-DNS запису / sticky persistence на HTTPS VIP), щоб запити до порталу потрапляли на PSN, який володіє активною RADIUS-сесією.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому використання сертифіката внутрішнього Enterprise Sub-CA на порталі ISE Guest CWA викликає невиправне HSTS-блокування у браузерах смартфонів відвідувачів навіть при спробі натиснути "Proceed anyway"?',
          a: 'Некеровані телефони відвідувачів не мають вашого Enterprise Root CA у сховищі довіри ОС. Коли `corp.example` (або домен зі списку HSTS preload) передає `Strict-Transport-Security` із `includeSubDomains`, браузери перетворюють помилки недовіреного центру сертифікації на фатальну зупинку TLS без кнопки ручного обходу.',
        },
        {
          q: 'Як безпечно обслуговувати портал ISE Guest або Sponsor на TCP/443 без колізій з Admin GUI ISE та без експозиції керівних API ISE у гостьових VLAN?',
          a: 'Розділення виділених інтерфейсів: залиште ISE Management/Admin GUI (`TCP/443`) на `GigabitEthernet 0` у керівному VRF/підмережі, налаштуйте вторинний NIC на PSN (`GigabitEthernet 1`) у гостьовій/портальній DMZ-підмережі, прив\'яжіть Guest Portals до `Gi1` на TCP/443 і повністю заблокуйте доступ до `Gi0` з гостьових VLAN.',
        },
        {
          q: 'Чому сучасні міні-браузери iOS/Android Captive Network Assistant (CNA) зависають або падають, коли CWA redirect ACL перехоплює DNS або перенаправляє HTTPS-трафік без урахування обмежень TLS?',
          a: 'Операційні системи покладаються на звичайні HTTP-проби (`captive.apple.com`, `connectivitycheck.gstatic.com`) для запуску CNA. Перехоплення DNS ламає розв\'язання `guest.corp.example`, а перехоплення довільних HTTPS-доменів (`google.com`) падає на TLS, оскільки комутатор чи WLC не володіє дійсним сертифікатом для сторонніх доменів.',
        },
        {
          q: 'Яку роль відіграє Split-Horizon DNS у CWA, коли guest.corp.example має обслуговуватися локально або для відвідувачів у будівлі вести точно на IP регіонального порталу ISE PSN?',
          a: 'Split-Horizon DNS гарантує, що DNS-резолвери гостьового VLAN відповідають на `guest.corp.example` локальною або регіональною Guest-адресою ISE PSN (`10.200.52.21`), яка відповідає `SAN` сертифіката Public CA, тоді як публічний DNS поза будівлею не розкриває приватні RFC 1918 адреси PSN і не спрямовує зовнішній трафік помилково.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка Public-SAN сертифіката порталу, Split-DNS та прив\'язки до порту 443',
        objectives: [
          'Дослідити `SAN`, ланцюжок проміжних сертифікатів та поведінку заголовків HSTS сертифіката `Portal` в ISE через `openssl`.',
          'Протестувати відповідність Split-Horizon DNS та виявлення URI за RFC 8910 Option 114 з ізольованого гостьового VLAN.'
        ],
        steps: [
          'Перевірте через `dig guest.corp.example` з гостьового VLAN, що повертається виділений Guest PSN VIP/NIC, а не недосяжний публічний IP.',
          'Виконайте `openssl s_client -connect guest.corp.example:443 -servername guest.corp.example` і переконайтеся в `Verify return code: 0 (ok)` та наявності `DNS:guest.corp.example` у SAN.',
          'Перевірте через `curl -I http://captive.apple.com` на пре-автентифікаційному гостьовому порту отримання миттєвого редиректу `HTTP 302` на `https://guest.corp.example/...` без попереджень TLS.'
        ]
      }
    },
    {
      title: 'TLS PKI portalu CWA, publiczne certyfikaty SAN, Split-Horizon DNS, porty 8443/443 oraz inżynieria HSTS / CNA',
      designBrief:
        'Wyeliminuj nieodwracalne błędy TLS HSTS i zawieszenia Captive Network Assistant (CNA) na niezarządzanych urządzeniach gości poprzez wdrożenie certyfikatów Public-CA z SAN, Split-Horizon DNS dla `guest.corp.example`, dedykowanych wiązań IP/portu 443 dla portalu oraz opcji DHCP 114 zgodnie z RFC 8910.',
      overview:
        'Nowoczesne smartfony i laptopy gości wymuszają rygorystyczną walidację TLS, Certificate Transparency oraz listy preload HTTP Strict Transport Security (HSTS) (`*.corp.example`, `.app`, `.dev`). Jeśli portal CWA w ISE prezentuje certyfikat self-signed, wewnętrzny Enterprise Sub-CA albo dosłowny adres IP (`https://10.200.50.21:8443`), przeglądarki niezarządzanych urządzeń gości odrzucają połączenie krytycznym błędem HSTS bez przycisku obejścia — jeszcze zanim gość zobaczy regulamin AUP. Starsi architekci rozwiązują to deterministycznie za pomocą publicznie zaufanego certyfikatu CA przypisanego wyłącznie do roli `Portal` w ISE z odpowiednim wpisem `SAN` FQDN lub wildcard, Split-Horizon DNS wskazującym `guest.corp.example` na lokalny/regionalny interfejs Guest węzła PSN, czystą separacją portów TCP/443 i TCP/8443 oraz rozgłaszaniem RFC 8910 Captive Portal API.',
      keyConcepts: [
        {
          term: 'Certyfikat Public CA (rola `Portal`) vs wewnętrzne Enterprise PKI (`Admin` / `EAP`)',
          detail:
            'Urządzenia korporacyjne ufają wewnętrznemu Enterprise Root CA przez GPO/MDM, dlatego certyfikaty `EAP Authentication` i `Admin` korzystają z wewnętrznego PKI. Niezarządzane telefony gości NIE ufają wewnętrznemu CA: certyfikat ISE w roli `Portal` MUSI być podpisany przez globalnie zaufane Public CA (DigiCert/Sectigo/GlobalSign) z `DNS: guest.corp.example` (lub regionalnym `ise-psn01.corp.example` + wildcard `*.guest.corp.example`) w polu Subject Alternative Name (`SAN`).'
        },
        {
          term: 'Mechanika twardej blokady HSTS (`Strict-Transport-Security`)',
          detail:
            'Gdy domena (lub domena nadrzędna z `includeSubDomains`) wymusza HSTS, przeglądarki blokują możliwość kliknięcia ostrzeżenia przy błędach TLS (`NET::ERR_CERT_AUTHORITY_INVALID`, niezgodność `SAN` lub wygasły certyfikat końcowy). Analogicznie przekierowanie na surowy adres IP łamie dopasowanie nazwy hosta RFC 5280 i powoduje natychmiastowe odrzucenie w iOS/Android Captive Network Assistant (CNA).'
        },
        {
          term: 'Split-Horizon DNS i regionalna spójność portalu PSN',
          detail:
            'Pule DHCP dla gości rozdają wewnętrzne/DMZ serwery DNS ze strefą Split-Horizon, gdzie `guest.corp.example` rozwiązuje się do najbliższego Guest VIP/IP węzła ISE PSN (`10.200.50.21`), a nie do publicznego adresu internetowego. W wdrożeniach wielowęzłowych bez zwrotnego proxy HTTPS ISE przekierowuje na skonfigurowane `Portal FQDN` (`Certificate Subject/SAN`) — zatem DNS w każdej lokalizacji musi wskazywać węzeł PSN posiadający bieżące `Audit-Session-ID` lub współdzielący stan sesji przez PSN node group/LB.'
        },
        {
          term: 'Wiązanie portalu na TCP `8443` vs `443` oraz separacja dwóch interfejsów NIC',
          detail:
            'Domyślnie ISE wiąże portale gościnne na porcie TCP/8443, aby uniknąć kolizji z Admin GUI/API na TCP/443 interfejsu `GigabitEthernet 0`. Aby serwować portale gościnne na przyjaznym dla zapor korporacyjnych porcie TCP/443 (`https://guest.corp.example/portal/...` bez blokad ruchu na `:8443`), skonfiguruj dodatkowy interfejs PSN (`GigabitEthernet 1` lub wirtualny adres NIC) przeznaczony wyłącznie dla ruchu Portal na porcie 443 i przypnij do niego Guest Portal.'
        },
        {
          term: 'Captive Network Assistant (CNA) i opcja DHCP 114 wg RFC 8910',
          detail:
            'Systemy Apple (`captive.apple.com`), Android (`connectivitycheck.gstatic.com`) oraz Windows (`www.msftconnecttest.com`) natychmiast po otrzymaniu DHCP wysyłają lekkie sondy HTTP wykrywające portal captive i otwierające okno CNA. Obsługa RFC 8910 (`DHCP Option 114` zwracająca `https://guest.corp.example:8443/...` lub JSON API) wymusza natywne uruchomienie portalu nawet wtedy, gdy sondy HTTPS działające w tle nie dają się czysto przechwycić.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Przepływ gościnny CWA działa bezbłędnie wyłącznie wtedy, gdy nazwa DNS w `url-redirect`, wpis `SAN` w certyfikacie `Portal` w ISE oraz adres IP węzła PSN obsługującego uzgadnianie TLS TCP/443 lub TCP/8443 są w pełni spójne. Kluczowa uwaga: jeśli węzły ISE PSN stoją za równoważonym VIP HTTPS (`guest.corp.example`), persistence MUSI utrzymywać klienta na tym PSN, który przechowuje sesję portalu, ALBO węzły PSN muszą należeć do wspólnej grupy `PSN Node Group` (koordynacja `CoA`/stanu sesji) lub terminować HTTPS bez gubienia routingu `sessionId`.',
        'Wymagania wstępne: Upewnij się, że `guest.corp.example` ma ważny certyfikat TLS z Public CA (`Server Authentication` EKU `1.3.6.1.5.5.7.3.1`, ważność <= 398 dni, pełny łańcuch pośredni zainstalowany w `Trusted Certificates` ISE), zweryfikuj rozwiązywanie `guest.corp.example` przez DNS gości na interfejs Guest PSN, sprawdź czy `ACL_CWA_REDIRECT` wyłącza TCP/UDP 53 oraz Guest IP węzła PSN z przechwytywania oraz czy zapory zezwalają na kontrolę CRL/OCSP, jeśli urządzenia gości weryfikują unieważnienie.',
        'Ograniczenia platformy: Systemy Apple iOS/macOS wymuszają maksymalny okres ważności certyfikatów `825` dni (a Public CA `398` dni z trendem `200->47` dni), wymagają `SHA-256+` i sprawdzają wyłącznie `SAN` (ignorując starsze pole `CN`). Ponadto lokalne trustpointy `webauth` na WLC C9800 używane do przekierowania HTTPS (`webauth-http-enable`) nie mogą podszywać się pod dowolne zewnętrzne witryny HTTPS (`https://google.com`) bez ostrzeżenia o niezgodności certyfikatu — dlatego otwarte sondy HTTP systemu CNA (`captive.apple.com`) pozostają głównym pewnym wyzwalaczem.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie wiąż jednego adresu IP/NIC (`GigabitEthernet 0`) jednocześnie z Admin GUI TCP/443 i Public Guest Portal TCP/443 — wystawia to administracyjne punkty końcowe ISE w sieciach gościnnych lub blokuje dostęp administracyjny podczas rotacji certyfikatu portalu. Unikaj też nagłówka `Strict-Transport-Security: max-age=31536000; includeSubDomains` na domenie głównej `corp.example`, jeśli jakikolwiek portal z wewnętrznym CA używa subdomeny `*.corp.example`!',
        'Deterministyczne wycofanie (Rollback): Przechowuj poprzedni ważny certyfikat Public CA Portal w kopii zapasowej w ISE (`System Certificates`) i zachowaj powiązanie portu `8443` do czasu przetestowania portu `443` (`GigabitEthernet 1`) i Split-Horizon DNS z niezarządzanego smartfona; cofnięcie rekordu DNS `A` oraz ustawienia interfejsu/portu w ISE przywraca `8443` w 60 sekund.'
      ],
      cliTitles: [
        'IOS-XE: pula Guest DHCP z opcją 114 RFC 8910 oraz gotowość Split-DNS portalu',
        'Weryfikacja łańcucha TLS portalu, SAN i przekierowania CNA + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Polecenie `openssl s_client` potwierdza `Verify return code: 0 (ok)` z wystawcą Public CA, ważnym 365-dniowym okresem oraz dopasowaniem SAN `DNS:guest.corp.example`; `dig` potwierdza, że Split-Horizon DNS zwraca dedykowany interfejs Guest PSN `10.200.52.21` na porcie `443`.',
      comparisonTable: {
        title: 'Opcje projektowania certyfikatów i wiązań portalu ISE Guest',
        headers: ['Wybór projektowy', 'Zachowanie niezarządzanego telefonu', 'Zgodność z HSTS / CNA', 'Wymaganie operacyjne'],
        rows: [
          ['Certyfikat Self-Signed / wewnętrzny Sub-CA', 'Zablokowany (`Untrusted Authority`)', 'Krytyczny błąd w domenach HSTS', 'Użyteczny wyłącznie dla zarządzanych stacji firmowych'],
          ['Przekierowanie na adres IP (`10.200.50.21`)', 'Niezgodność SAN IP w OS mobilnych', 'Psuje CNA i współczesne testy TLS', 'Przestarzały antywzorzec; unikać w produkcji'],
          ['Public CA SAN + `Gi0` port `8443`', 'Czysto akceptowany przez iOS/Android', 'Działa, o ile wyjście `:8443` nie jest blokowane', 'Wymaga Split-DNS `guest.corp.example` -> PSN'],
          ['Public CA SAN + dedykowany `Gi1` port `443`', 'Pełne zaufanie; brak blokad portów', 'Optymalny dla CNA i obejścia proxy', 'Dedykowany Guest NIC/IP izolujący Admin GUI']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Telefony iPhone gości otwierają okno CNA i natychmiast wyświetlają "Cannot Verify Server Identity" bez przycisku zaufania "Trust"',
          causes: [
            'Rola certyfikatu `Portal` w ISE jest przypięta do wewnętrznego Enterprise Sub-CA lub certyfikatu self-signed zamiast Public CA albo w magazynie ISE brakuje certyfikatu pośredniego CA.',
            'Domena nadrzędna `corp.example` rozgłasza HSTS `includeSubDomains`, blokując niezaufane certyfikaty `*.corp.example`.'
          ],
          resolution: [
            'Zainstaluj certyfikat pośredni i główny Public CA w `Trusted Certificates` ISE oraz przypisz certyfikat końcowy Public CA (`SAN = guest.corp.example`) konkretnie do roli `Portal` (lub użyj osobnej neutralnej domeny, jeśli `corp.example` figuruje na liście HSTS preload).'
          ]
        },
        {
          symptom:
            'Certyfikat portalu weryfikuje się poprawnie przez `openssl`, lecz goście otrzymują błąd `404` lub `Session Expired` podczas przekierowania do `guest.corp.example` między dwoma węzłami PSN',
          causes: [
            'DNS round-robin zwrócił adres `PSN-2` (`10.200.52.22`) dla `guest.corp.example`, podczas gdy początkowe żądanie MAB `Access-Request` i `sessionId` przekierowania obsłużył `PSN-1` (`10.200.52.21`) bez wspólnego PSN Node Group lub sticky LB.'
          ],
          resolution: [
            'Skonfiguruj `PSN Node Group` w ISE (lub skieruj przełącznik do regionalnego PSN zgodnego z lokalnym wpisem Split-DNS / sticky persistence HTTPS VIP), aby żądania portalu trafiały do PSN będącego właścicielem aktywnej sesji RADIUS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego użycie certyfikatu wewnętrznego Enterprise Sub-CA na portalu ISE Guest CWA wywołuje nieodwracalne blokady HSTS w przeglądarkach smartfonów gości nawet przy próbie kliknięcia "Proceed anyway"?',
          a: 'Niezarządzane telefony gości nie posiadają firmowego Enterprise Root CA w systemowym magazynie zaufania. Gdy domena `corp.example` (lub domena z listy HSTS preload) ogłasza `Strict-Transport-Security` z `includeSubDomains`, przeglądarki zamieniają błąd niezaufanego wystawcy w twardą blokadę TLS bez przycisku obejścia przez użytkownika.',
        },
        {
          q: 'Jak bezpiecznie udostępnić portal ISE Guest lub Sponsor na porcie TCP/443 bez kolizji z Admin GUI ISE i bez wystawiania interfejsów administracyjnych w VLAN-ach gościnnych?',
          a: 'Dedykowana separacja interfejsów: pozostaw ISE Management/Admin GUI (`TCP/443`) na `GigabitEthernet 0` w VRF/podsieci zarządzania, skonfiguruj drugi interfejs NIC na PSN (`GigabitEthernet 1`) w podsieci DMZ dla portali, przypisz Guest Portals do `Gi1` na TCP/443 i całkowicie zablokuj ruch z sieci gościnnych do `Gi0`.',
        },
        {
          q: 'Dlaczego nowoczesne przeglądarki Captive Network Assistant (CNA) w iOS/Android zawodzą lub zawieszają się, gdy redirect ACL dla CWA przechwytuje DNS lub przekierowuje HTTPS bez uwzględnienia ograniczeń TLS?',
          a: 'Systemy operacyjne polegają na nieszyfrowanych sondach HTTP (`captive.apple.com`, `connectivitycheck.gstatic.com`) w celu wyzwolenia CNA. Przechwytywanie DNS uniemożliwia rozwiązanie nazwy `guest.corp.example`, natomiast przechwytywanie dowolnych domen HTTPS (`google.com`) kończy się błędem TLS, ponieważ przełącznik ani WLC nie dysponują ważnym certyfikatem dla obcych domen.',
        },
        {
          q: 'Jaką rolę pełni Split-Horizon DNS w CWA, gdy guest.corp.example rozwiązuje się wewnętrznie dla laptopów firmowych, a dla zewnętrznych gości musi trafić na regionalny adres IP portalu ISE PSN?',
          a: 'Split-Horizon DNS gwarantuje, że serwery DNS przypisane w VLAN-ach gościnnych zwracają dla `guest.corp.example` lokalny lub regionalny adres IP interfejsu Guest ISE PSN (`10.200.52.21`) pasujący do pola `SAN` certyfikatu Public CA, podczas gdy publiczny DNS na zewnątrz nie ujawnia prywatnych adresów RFC 1918 ani nie kieruje błędnie ruchu spoza firmy.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: walidacja certyfikatu portalu z Public-SAN, Split-DNS oraz wiązania na porcie 443',
        objectives: [
          'Sprawdzić `SAN`, łańcuch pośredni i zachowanie nagłówków HSTS certyfikatu `Portal` w ISE za pomocą `openssl`.',
          'Przetestować spójność Split-Horizon DNS oraz odkrywanie URI przez opcję 114 RFC 8910 z odizolowanego VLAN-u gościnnego.'
        ],
        steps: [
          'Zweryfikuj poleceniem `dig guest.corp.example` z VLAN-u gościnnego, czy zwracany jest dedykowany Guest PSN VIP/NIC zamiast nieosiągalnego publicznego IP.',
          'Uruchom `openssl s_client -connect guest.corp.example:443 -servername guest.corp.example` i potwierdź `Verify return code: 0 (ok)` oraz wpis `DNS:guest.corp.example` w SAN.',
          'Potwierdź przez `curl -I http://captive.apple.com` na porcie przed uwierzytelnieniem uzyskanie natychmiastowego przekierowania `HTTP 302` na `https://guest.corp.example/...` bez ostrzeżeń TLS.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. ise-byod-native-supplicant-dual-ssid
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-byod-native-supplicant-dual-ssid',
    {
      title: 'Онбординг BYOD в ISE: Dual-SSID проти Single-SSID, Native Supplicant Provisioning (NSP), SCEP/EST та рандомізація MAC',
      designBrief:
        'Спроєктуйте самообслуговуваний онбординг особистих пристроїв BYOD в ISE 3.4 через перехід Dual-SSID проти Single-SSID, Native Supplicant Provisioning (NSP), видачу сертифікатів SCEP/EST у `RegisteredDevices` та захист від рандомізації MAC-адрес.',
      overview:
        'Корпоративний BYOD усуває небезпечні спільні ключі Wi-Fi PSK, видаючи особистим пристроям iOS, Android, macOS і Windows індивідуальні сертифікати X.509 `EAP-TLS` через портал самообслуговування. Cisco ISE 3.4 оркеструє Native Supplicant Provisioning (NSP) через перенаправлення у браузері, випускаючи сертифікати або через власний Internal CA ISE (`EST`/`SCEP`), або проксуючи запити `SCEP` (`RFC 8894`) / `EST` (`RFC 7030`) до Microsoft AD CS — далі поміщаючи пристрій у `RegisteredDevices` і контролюючи ліміти кількості пристроїв через `My Devices Portal`. Однак невдала архітектура SSID (обриви Single-SSID) та сучасна **рандомізація MAC (Private Wi-Fi Address)** в ОС непомітно ламають облік у `RegisteredDevices`, якщо архітектори не прив\'язують ідентичність до атрибутів X.509 `SAN` і не розгортають керовані Wi-Fi профілі з вимкненою ротацією MAC.',
      keyConcepts: [
        {
          term: 'Dual-SSID (`BYOD-Setup` -> `CORP-802.1X`) проти Single-SSID онбордингу',
          detail:
            'Dual-SSID використовує відкритий/гостьовий onboarding-SSID (`Corp-Onboarding` з CWA) суто для автентифікації користувача через AD/Entra, встановлення профілю NSP Wi-Fi + EAP-TLS і переходу пристрою на `Corp-Secure` (`WPA3/WPA2-Enterprise EAP-TLS`). Single-SSID спершу підключає `PEAP-MSCHAPv2` на `Corp-Secure`, відкриває CWA NSP у браузері, надсилає `CoA` та переналаштовує ТОЙ САМИЙ SSID на `EAP-TLS` — що часто провокує гонитву кешу облікових даних супліканта на Windows/macOS.'
        },
        {
          term: 'Native Supplicant Provisioning (NSP) та майстри ОС',
          detail:
            'ISE визначає ОС пристрою за HTTP User-Agent і запускає платформоспецифічне налаштування: Apple iOS/macOS завантажує підписаний XML-профіль `.mobileconfig` (SSID Wi-Fi + сертифікат `EAP-TLS` + довірений Root CA RADIUS); Windows і Android запускають Cisco Network Setup Assistant (`SPW`) по HTTPS/TCP `:8905`/`:8443` для локальної генерації пари ключів RSA/ECDSA у TPM/Keychain та подання CSR.'
        },
        {
          term: 'ISE Internal CA проти SCEP (`RFC 8894`) / EST (`RFC 7030`) проксі до AD CS',
          detail:
            'Internal CA в ISE 3.4 видає BYOD-сертифікати напряму (`EST` поверх TLS для сучасних клієнтів, `SCEP` для legacy/iOS) без зовнішньої залежності від NDES і з автоматичною перевіркою OCSP всередині ISE. Альтернативно, налаштування ISE як SCEP/EST-проксі до корпоративного Sub-CA (AD CS) централізує аудит PKI та списки CRL в одній ієрархії CA, ізолюючи NDES за ISE.'
        },
        {
          term: 'Рандомізація MAC (Private Wi-Fi Address) та прив\'язка ідентичності до X.509 `SAN`',
          detail:
            'iOS 14+, Android 11+ і Windows 11 типово вмикають випадкові MAC-адреси окремо для кожного SSID. Якщо користувач проходить онбординг на `Corp-Onboarding` з випадковим MAC `A`, а підключається до `Corp-Secure` з випадковим MAC `B`, перевірки MAC у `RegisteredDevices` провалюються, а `My Devices` заповнюється фантомними записами! Пом\'якшення: (1) `.mobileconfig` задає `DisableAssociationMACRandomization = true` для `Corp-Secure`, і (2) ISE Authorization перевіряє `SAN` сертифіката (`ISE-GUID` / `UserPrincipalName`) + CA Issuer замість сліпої опори на пошук MAC у `Endpoint Identity Group = RegisteredDevices`.'
        },
        {
          term: 'Квоти `My Devices Portal` та миттєве відкликання сертифіката',
          detail:
            'Співробітники керують особистими ноутбуками та смартфонами на порталі `My Devices Portal` в ISE (напр., максимум 3 активні BYOD-пристрої на користувача AD). Позначення загубленого телефону як "Lost/Stolen" у `My Devices` викликає негайне відкликання OCSP на Internal CA ISE (`CRL`/OCSP) та скидання активних сесій на всіх PSN через `ANC` / `CoA-Terminate`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Dual-SSID BYOD залишається золотим стандартом стабільності в підприємствах, адже мережа онбордингу (`Corp-Onboarding`) ніколи не змінює параметри безпеки L2/EAP посеред сесії: користувач один раз входить через браузер (`AD`/`SAML`), отримує сертифікат EAP-TLS та профіль `.mobileconfig` / NSP і чисто підключається до `Corp-Secure` з взаємним TLS. Завжди перевіряйте, що сертифікат RADIUS-сервера, який транслюється на `Corp-Secure`, явно вкладено в пакет NSP `.mobileconfig`, щоб пристрій BYOD не запитував "Trust Unknown RADIUS Certificate?" при першому підключенні.',
        'Передумови: Встановіть чинний сертифікат Public CA для BYOD Portal (або переконайтеся, що корпоративний MDM попередньо довіряє внутрішньому CA), відкрийте порти `EST`/`SCEP` (`TCP/8443` і `TCP/8905` для Windows/Android SPW) у `ACL_BYOD_REDIRECT` і правилах фаєрволу, налаштуйте порядок правил `RegisteredDevices` + `LostDevices` у `Policy Sets` та перевірте синхронізацію ланцюжків Root/Sub-CA Internal CA ISE між усіма PSN.',
        'Платформні обмеження: Android 11+ забороняє тихе встановлення CA та клієнтських сертифікатів із некерованих браузерних потоків (`KEY_CHAIN` вимагає явного підтвердження PIN користувача і ручного натискання "Trust/Save" у налаштуваннях Wi-Fi Android), тоді як ChromeOS і Linux потребують ручних інструкцій NSP/CA. Агенти NSP для Windows/macOS вимагають узгодженості TLS 1.2/1.3 і безперешкодного доступу до OCSP/CDP, якщо кінцеві сертифікати видає AD CS.',
        'Попередження про операційні ризики: НІКОЛИ не зводьте особисті сертифікати `BYOD` до того самого рівня `Authorization Policy`, що й керовані MDM корпоративні ноутбуки, без явного розрізнення за `Certificate Template` / `SAN` / `AD Machine Auth` (`TEAP EAP-Chaining`)! Інакше співробітник зможе експортувати чи перевикористати некерований BYOD-сертифікат для обходу обмежень корпоративного VLAN або SGT.',
        'Детермінований відкат: Якщо оновлення NSP або збій SCEP-проксі ламає онбординг BYOD, вимкніть правило перенаправлення `BYOD` Portal у Policy Sets ISE, залишаючи чинні BYOD-сертифікати `EAP-TLS` працездатними, і тимчасово спрямуйте нових користувачів на портал Guest Sponsor до відновлення випуску CSR через `EST`/`SCEP`.'
      ],
      cliTitles: [
        'Catalyst 9800: архітектура Dual-SSID BYOD (`Corp-Onboarding` CWA + `Corp-Secure` EAP-TLS)',
        'Діагностика сесій BYOD і NSP/SCEP на WLC + симульований вивід'
      ],
      expected:
        'Simulated evidence: Початково клієнт на `WLAN_BYOD_SETUP` виконує `MAB` із `ACL_BYOD_REDIRECT`; після розгортання `.mobileconfig` через NSP і випуску сертифіката SCEP/EST пристрій підключається до `WLAN_CORP_8021X` по `EAP-TLS` із `SAN URI: ise-guid:4f88c210` і отримує `SGT 15 (BYOD_USERS)` + `DACL_BYOD_LIMITED`.',
      comparisonTable: {
        title: 'Порівняння архітектур онбордингу BYOD: Dual-SSID проти Single-SSID',
        headers: ['Критерій проєктування', 'Dual-SSID (`Onboarding` + `Corp-Secure`)', 'Single-SSID (`Corp-Secure` PEAP -> EAP-TLS)'],
        rows: [
          ['Початковий метод автентифікації', 'Open + MAB -> портал CWA', '802.1X PEAP-MSCHAPv2 (або PSK) -> CWA'],
          ['Тертя супліканта ОС', 'Низьке; чистий перехід з Onboarding на Secure', 'Високе; Windows/macOS кешують PEAP і зависають'],
          ['Вплив Windows Credential Guard', 'Стійкий (онбординг через HTTPS AD/SAML, фінал EAP-TLS)', 'Кешований SSO провалюється, якщо до EAP-TLS іде PEAP-MSCHAPv2!'],
          ['Чутливість до рандомізації MAC', 'Помірна (потрібен `.mobileconfig` + перевірка SAN GUID)', 'Висока, якщо MAC змінюється посеред CoA на тому ж SSID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Пристрої Windows/Android без проблем відкривають BYOD-портал, завантажують Network Setup Assistant і падають на етапі "Certificate Enrollment Failed"',
          causes: [
            'Пре-автентифікаційний dACL або фаєрвол заблокував TCP/8905 (виявлення/налаштування Cisco NSP) або кінцеву точку SCEP/EST на PSN (`8443`).',
            'SCEP-проксі ISE не зміг звернутися до Microsoft AD CS NDES (невідповідність пароля виклику `HTTP/HTTPS` або збій шаблону NDES).'
          ],
          resolution: [
            'Дозвольте TCP/8443 і TCP/8905 до IP вузлів PSN як у пре-автентифікаційному dACL, так і на крайових фаєрволах.',
            'Перевірте стан SCEP/EST безпосередньо в ISE (`Administration > System > Certificates > SCEP RA Profiles`) та перегляньте `ise-psc.log` щодо помилок challenge NDES.'
          ]
        },
        {
          symptom:
            'iPhone успішно завершує онбординг BYOD на `Corp-Onboarding`, підключається до `Corp-Secure` через EAP-TLS, але потрапляє в `Unknown` / повторний онбординг замість `BYOD_Users`',
          causes: [
            'iOS застосувала іншу випадкову адресу Private Wi-Fi Address на `Corp-Secure`, ніж на `Corp-Onboarding`, через що правило `Endpoint Identity Group = RegisteredDevices` (прив\'язане до MAC) не спрацювало.'
          ],
          resolution: [
            'Увімкніть `DisableAssociationMACRandomization` у профілі Apple NSP Wi-Fi в ISE ТА будуйте правило авторизації BYOD в ISE на базі `Certificate Authentication Profile` + `SAN` / `BYOD Sub-CA Issuer` + `Logical Profile`, а не лише за MAC-адресою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Single-SSID онбординг BYOD часто збиває з пантелику супліканти Windows/macOS і спричиняє тривалі обриви Wi-Fi порівняно з Dual-SSID?',
          a: 'Single-SSID вимагає, щоб суплікант ОС спершу підключився через PEAP-MSCHAPv2 (кешовані SSO-дані NTLM якого блокуються при Windows Credential Guard), отримав браузерний редирект CWA, завантажив NSP-профіль для перезапису *того самого SSID* на `EAP-TLS` і пережив RADIUS CoA на льоту. Супліканти Windows/macOS часто тримають застарілий стан PEAP або зависають під час перезапису профілю SSID, тоді як Dual-SSID ізолює онбординг від `Corp-Secure` EAP-TLS.',
        },
        {
          q: 'Як рандомізація MAC-адрес в iOS/Android ламає облік RegisteredDevices і квоти My Devices в ISE, та як профілі NSP нейтралізують цю проблему?',
          a: 'Рандомізація MAC в ОС генерує окремий MAC для кожного SSID (`Corp-Onboarding` проти `Corp-Secure`). Група `RegisteredDevices` в ISE відстежує MAC-адреси — через що MAC із `Corp-Secure` не знаходить збігу і спалює зайві слоти `My Devices`. Файл NSP `.mobileconfig` вимикає рандомізацію конкретно для `Corp-Secure`, а прив\'язка авторизації до X.509 `SAN` (`ise-guid`) і Issuing CA клієнтського сертифіката повністю прибирає залежність від MAC.',
        },
        {
          q: 'Порівняйте використання ISE Internal CA та роботи ISE як SCEP/EST-проксі до Microsoft AD CS для життєвого циклу й відкликання клієнтських сертифікатів BYOD.',
          a: 'ISE Internal CA видає сертифікати BYOD напряму через `EST`/`SCEP` із вбудованим OCSP (відкликання в один клік через `My Devices`) і без потреби підтримувати сервери Windows NDES — ідеально для ізоляції некерованих особистих сертифікатів від корпоративного AD PKI. Проксування SCEP/EST на AD CS консолідує керування PKI та CRL під єдиним Enterprise CA, але додає залежність від доступності NDES/AD CS та міжмережевих правил.',
        },
        {
          q: 'Чому політика авторизації BYOD EAP-TLS має перевіряти Identity Group MyDevices/RegisteredDevices або конкретний OID у SAN додатково до довіри Issuing CA?',
          a: 'Якщо політика авторизації ISE перевіряє лише `EAP-TLS` + `CA Root Trust`, будь-який корпоративний ноутбук чи серверний сертифікат, виданий під тією ж ієрархією CA, міг би імітувати рівень політики BYOD — або відкликаний/видалений користувач із не простроченим сертифікатом пройшов би при м\'якому збої OCSP. Перевірка конкретного `Certificate Template`/BYOD Sub-CA плюс статусу `RegisteredDevices` / `AD User` зберігає суворий поділ ролей.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: налаштування Dual-SSID BYOD онбордингу з EAP-TLS та тестування відкликання',
        objectives: [
          'Налаштувати Dual-SSID BYOD (`Corp-Onboarding` CWA -> `Corp-Secure` EAP-TLS) із випуском сертифікатів через NSP.',
          'Перевірити автентифікацію за `SAN` GUID та миттєве відкликання через `My Devices` із OCSP + CoA.'
        ],
        steps: [
          'Налаштуйте `WLAN_BYOD_SETUP` (`MAB` + CWA) та `WLAN_CORP_8021X` (`EAP-TLS`) на лабораторному контролері або точці доступу.',
          'Підключіть тестовий клієнт до `Corp-Onboarding`, пройдіть вхід через AD на BYOD Portal, встановіть профіль/сертифікат NSP та перейдіть на `Corp-Secure`.',
          'Переконайтеся, що ISE Live Logs показують `EAP-TLS` зі збігом BYOD Sub-CA/`SAN` (`SGT 15`), потім позначте пристрій як Lost у `My Devices Portal` і перевірте негайне розірвання через `CoA-Terminate` та відмову OCSP.'
        ]
      }
    },
    {
      title: 'Onboarding BYOD w ISE: Dual-SSID vs Single-SSID, Native Supplicant Provisioning (NSP), SCEP/EST i randomizacja MAC',
      designBrief:
        'Zaprojektuj samoobsługowy onboarding urządzeń osobistych BYOD w ISE 3.4 przy użyciu przejścia Dual-SSID vs Single-SSID, Native Supplicant Provisioning (NSP), wydawania certyfikatów SCEP/EST do `RegisteredDevices` oraz ochrony przed randomizacją adresów MAC.',
      overview:
        'Korporacyjny program BYOD eliminuje niebezpieczne współdzielone hasła Wi-Fi PSK, dostarczając osobistym urządzeniom iOS, Android, macOS i Windows indywidualne certyfikaty X.509 `EAP-TLS` przez portal samoobsługowy. Cisco ISE 3.4 orkiestruje Native Supplicant Provisioning (NSP) poprzez przekierowanie w przeglądarce, wystawiając certyfikaty z własnego Internal CA w ISE (`EST`/`SCEP`) albo pośrednicząc jako proxy `SCEP` (`RFC 8894`) / `EST` (`RFC 7030`) do Microsoft AD CS — następnie umieszcza urządzenie w `RegisteredDevices` i egzekwuje limity liczby urządzeń w `My Devices Portal`. Jednak błędna architektura SSID (rozłączenia Single-SSID) oraz domyślna w nowych systemach **randomizacja MAC (Private Wi-Fi Address)** po cichu psują identyfikację w `RegisteredDevices`, jeśli architekci nie powiążą tożsamości z atrybutami X.509 `SAN` i nie wdrożą profili Wi-Fi wyłączających rotację MAC.',
      keyConcepts: [
        {
          term: 'Dual-SSID (`BYOD-Setup` -> `CORP-802.1X`) vs onboarding Single-SSID',
          detail:
            'Dual-SSID wykorzystuje otwartą/gościnną sieć onboardingową (`Corp-Onboarding` z CWA) wyłącznie do uwierzytelnienia użytkownika przez AD/Entra, instalacji profilu NSP Wi-Fi + EAP-TLS oraz przełączenia stacji na `Corp-Secure` (`WPA3/WPA2-Enterprise EAP-TLS`). Single-SSID zestawia najpierw `PEAP-MSCHAPv2` na `Corp-Secure`, uruchamia CWA NSP w przeglądarce, wysyła `CoA` i nadpisuje TEN SAM SSID profilem `EAP-TLS` — co często powoduje wyścigi w pamięci podręcznej suplikanta Windows/macOS.'
        },
        {
          term: 'Native Supplicant Provisioning (NSP) i kreatory systemowe',
          detail:
            'ISE rozpoznaje system operacyjny po nagłówku HTTP User-Agent i uruchamia odpowiednią ścieżkę konfiguracji: Apple iOS/macOS pobiera podpisany profil XML `.mobileconfig` (SSID Wi-Fi + certyfikat `EAP-TLS` + zaufany Root CA RADIUS); Windows i Android uruchamiają Cisco Network Setup Assistant (`SPW`) po HTTPS/TCP `:8905`/`:8443`, aby wygenerować parę kluczy RSA/ECDSA lokalnie w TPM/Keychain i wysłać żądanie CSR.'
        },
        {
          term: 'ISE Internal CA vs proxy SCEP (`RFC 8894`) / EST (`RFC 7030`) do AD CS',
          detail:
            'Wbudowane Internal CA w ISE 3.4 wystawia certyfikaty BYOD bezpośrednio (`EST` po TLS dla nowoczesnych klientów, `SCEP` dla starszych/iOS) bez zewnętrznej zależności od NDES i z automatyczną weryfikacją OCSP w samym ISE. Alternatywnie skonfigurowanie ISE jako proxy SCEP/EST do firmowego Sub-CA (AD CS) centralizuje audyt PKI oraz listy CRL w jednej hierarchii CA, utrzymując serwer NDES bezpiecznie za ISE.'
        },
        {
          term: 'Randomizacja MAC (Private Wi-Fi Address) i powiązanie tożsamości z X.509 `SAN`',
          detail:
            'Systemy iOS 14+, Android 11+ oraz Windows 11 domyślnie włączają losowe adresy MAC przypisane per SSID. Jeśli użytkownik przechodzi onboarding na `Corp-Onboarding` z losowym MAC `A`, a łączy się z `Corp-Secure` z losowym MAC `B`, sprawdzanie `RegisteredDevices` po adresie MAC zawodzi, a w `My Devices` pojawiają się wpisy-widma! Rozwiązanie: (1) `.mobileconfig` ustawia `DisableAssociationMACRandomization = true` dla `Corp-Secure` oraz (2) autoryzacja ISE sprawdza pole `SAN` certyfikatu (`ISE-GUID` / `UserPrincipalName`) + CA Issuer zamiast polegać wyłącznie na wyszukiwaniu MAC w `Endpoint Identity Group = RegisteredDevices`.'
        },
        {
          term: 'Limity w `My Devices Portal` i natychmiastowe unieważnianie certyfikatów',
          detail:
            'Pracownicy zarządzają prywatnymi laptopami i telefonami w portalu `My Devices Portal` w ISE (np. maks. 3 aktywne urządzenia BYOD na użytkownika AD). Oznaczenie zgubionego telefonu jako "Lost/Stolen" w `My Devices` wyzwala natychmiastowe unieważnienie OCSP na ISE Internal CA (`CRL`/OCSP) oraz rozłączenie aktywnych sesji na wszystkich węzłach PSN poprzez `ANC` / `CoA-Terminate`.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Dual-SSID BYOD pozostaje złotym standardem stabilności korporacyjnej, ponieważ sieć onboardingowa (`Corp-Onboarding`) nigdy nie zmienia zabezpieczeń warstwy 2 ani EAP w trakcie trwania sesji: użytkownik uwierzytelnia się jednokrotnie w przeglądarce (`AD`/`SAML`), pobiera certyfikat EAP-TLS oraz profil `.mobileconfig` / NSP i płynnie przechodzi do `Corp-Secure` z wzajemnym TLS. Zawsze weryfikuj, czy certyfikat serwera RADIUS prezentowany na `Corp-Secure` został jawnie dołączony do paczki NSP `.mobileconfig`, aby uniknąć komunikatu "Trust Unknown RADIUS Certificate?" przy pierwszym połączeniu.',
        'Wymagania wstępne: Zainstaluj ważny certyfikat Public CA dla portalu BYOD (lub upewnij się, że firmowy MDM wcześniej dystrybuował zaufanie dla wewnętrznego CA), przepuść porty `EST`/`SCEP` (`TCP/8443` i `TCP/8905` dla Windows/Android SPW) w `ACL_BYOD_REDIRECT` oraz na zaporach, skonfiguruj kolejność reguł `RegisteredDevices` + `LostDevices` w `Policy Sets` oraz potwierdź replikację łańcuchów Root/Sub-CA Internal CA ISE między wszystkimi PSN.',
        'Ograniczenia platformy: Android 11+ blokuje cichą instalację certyfikatów CA i klienta bezpośrednio z niezarządzanych przepływów przeglądarkowych (`KEY_CHAIN` wymaga potwierdzenia PIN użytkownika oraz ręcznego zapisania zaufania w ustawieniach Wi-Fi Androida), podczas gdy ChromeOS i Linux wymagają ręcznej dokumentacji konfiguracji NSP/CA. Agenty NSP dla Windows/macOS wymagają spójności TLS 1.2/1.3 oraz drożności do OCSP/CDP, jeśli certyfikaty końcowe wystawia AD CS.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie łącz prywatnych certyfikatów `BYOD` w ramach tej samej warstwy `Authorization Policy`, co zarządzane przez MDM laptopy firmowe, bez rozróżnienia po `Certificate Template` / `SAN` / `AD Machine Auth` (`TEAP EAP-Chaining`)! W przeciwnym razie pracownik mógłby wyeksportować lub ponownie użyć niezarządzanego certyfikatu BYOD do ominięcia izolacji VLAN czy SGT.',
        'Deterministyczne wycofanie (Rollback): Jeśli aktualizacja NSP albo awaria proxy SCEP blokuje onboarding BYOD, wyłącz regułę przekierowania portalu `BYOD` w ISE Policy Sets przy zachowaniu działania istniejących certyfikatów `EAP-TLS` BYOD i tymczasowo skieruj nowych użytkowników na portal Guest Sponsor do czasu przywrócenia wystawiania CSR przez `EST`/`SCEP`.'
      ],
      cliTitles: [
        'Catalyst 9800: architektura Dual-SSID BYOD (`Corp-Onboarding` CWA + `Corp-Secure` EAP-TLS)',
        'Weryfikacja sesji BYOD i diagnostyka NSP/SCEP na WLC + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Początkowy klient w sieci `WLAN_BYOD_SETUP` realizuje `MAB` z `ACL_BYOD_REDIRECT`; po wdrożeniu `.mobileconfig` przez NSP oraz wystawieniu certyfikatu SCEP/EST urządzenie przechodzi do `WLAN_CORP_8021X` przez `EAP-TLS` z `SAN URI: ise-guid:4f88c210` i otrzymuje `SGT 15 (BYOD_USERS)` + `DACL_BYOD_LIMITED`.',
      comparisonTable: {
        title: 'Porównanie architektury onboardingu BYOD: Dual-SSID vs Single-SSID',
        headers: ['Kryterium projektowe', 'Dual-SSID (`Onboarding` + `Corp-Secure`)', 'Single-SSID (`Corp-Secure` PEAP -> EAP-TLS)'],
        rows: [
          ['Początkowa metoda uwierzytelniania', 'Open + MAB -> Portal CWA', '802.1X PEAP-MSCHAPv2 (lub PSK) -> CWA'],
          ['Problemy suplikanta OS', 'Niskie; czyste przejście z Onboarding na Secure', 'Wysokie; Windows/macOS buforują dane PEAP i zawieszają się'],
          ['Wpływ Windows Credential Guard', 'Odporny (onboarding przez HTTPS AD/SAML, docelowo EAP-TLS)', 'Buforowany SSO zawodzi, gdy przed EAP-TLS użyto PEAP-MSCHAPv2!'],
          ['Wrażliwość na randomizację MAC', 'Umiarkowana (wymaga `.mobileconfig` + kontroli SAN GUID)', 'Wysoka przy zmianie MAC w trakcie CoA na tym samym SSID']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Urządzenia Windows/Android bez problemu otwierają portal BYOD, pobierają Network Setup Assistant, po czym kończą błędem "Certificate Enrollment Failed"',
          causes: [
            'Lista dACL przed uwierzytelnieniem lub zapora zablokowała port TCP/8905 (wykrywanie i provisioning Cisco NSP) albo punkt końcowy SCEP/EST na PSN (`8443`).',
            'Proxy SCEP w ISE nie połączyło się z Microsoft AD CS NDES (niezgodne hasło challenge `HTTP/HTTPS` lub błąd szablonu NDES).'
          ],
          resolution: [
            'Zezwól na ruch TCP/8443 oraz TCP/8905 w kierunku adresów IP węzłów PSN zarówno w pre-auth dACL, jak i na zaporach brzegowych.',
            'Sprawdź kondycję SCEP/EST bezpośrednio w ISE (`Administration > System > Certificates > SCEP RA Profiles`) i przeanalizuj `ise-psc.log` pod kątem błędów challenge NDES.'
          ]
        },
        {
          symptom:
            'iPhone kończy onboarding BYOD poprawnie na `Corp-Onboarding`, łączy się z `Corp-Secure` przez EAP-TLS, lecz wpada w regułę `Unknown` / ponowny onboarding zamiast `BYOD_Users`',
          causes: [
            'System iOS wygenerował inny losowy adres Private Wi-Fi Address dla `Corp-Secure` niż dla `Corp-Onboarding`, przez co reguła `Endpoint Identity Group = RegisteredDevices` (oparta na MAC) nie dopasowała stacji.'
          ],
          resolution: [
            'Włącz `DisableAssociationMACRandomization` w profilu Apple NSP Wi-Fi w ISE ORAZ oprzyj regułę autoryzacji BYOD w ISE na `Certificate Authentication Profile` + `SAN` / `BYOD Sub-CA Issuer` + `Logical Profile`, zamiast samego adresu MAC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego onboarding BYOD w modelu Single-SSID często dezorientuje suplikanty Windows/macOS i powoduje długie rozłączenia Wi-Fi w porównaniu z Dual-SSID?',
          a: 'Model Single-SSID wymaga, aby suplikant najpierw połączył się przez PEAP-MSCHAPv2 (którego buforowane dane SSO NTLM są blokowane przy Windows Credential Guard), otrzymał przekierowanie CWA w przeglądarce, pobrał profil NSP nadpisujący *ten sam SSID* na `EAP-TLS` i przetrwał w locie RADIUS CoA. Suplikanty Windows/macOS często utrzymują nieaktualny stan PEAP albo zawieszają się podczas nadpisywania profilu SSID, podczas gdy Dual-SSID izoluje onboarding od docelowego `Corp-Secure` EAP-TLS.',
        },
        {
          q: 'W jaki sposób randomizacja adresów MAC w iOS/Android psuje śledzenie RegisteredDevices oraz limity My Devices w ISE i jak profile NSP temu przeciwdziałają?',
          a: 'Randomizacja MAC w systemie generuje odrębny adres MAC dla każdego SSID (`Corp-Onboarding` vs `Corp-Secure`). Grupa `RegisteredDevices` w ISE indeksuje stacje po MAC — przez co adres z `Corp-Secure` nie pasuje i zużywa zdublowane sloty `My Devices`. Paczka NSP `.mobileconfig` wyłącza randomizację specjalnie dla `Corp-Secure`, a oparcie autoryzacji na polu X.509 `SAN` (`ise-guid`) i Issuing CA certyfikatu klienta eliminuje zależność od MAC.',
        },
        {
          q: 'Porównaj użycie ISE Internal CA z konfiguracją ISE jako proxy SCEP/EST do Microsoft AD CS pod kątem cyklu życia i unieważniania certyfikatów klienckich BYOD.',
          a: 'ISE Internal CA wystawia certyfikaty BYOD bezpośrednio przez `EST`/`SCEP` z wbudowaną obsługą OCSP (natychmiastowe unieważnienie jednym kliknięciem z `My Devices`) i zerowym utrzymaniem serwerów Windows NDES — idealne do odizolowania prywatnych certyfikatów od firmowego AD PKI. Pośrednictwo SCEP/EST do AD CS konsoliduje nadzór PKI i listy CRL pod jednym Enterprise CA, ale wprowadza zależność od dostępności NDES/AD CS i reguł zapory.',
        },
        {
          q: 'Dlaczego polityka autoryzacji BYOD EAP-TLS musi weryfikować grupę tożsamości MyDevices/RegisteredDevices lub określony OID w polu SAN oprócz samego zaufania do Issuing CA?',
          a: 'Jeśli polityka autoryzacji ISE sprawdza wyłącznie `EAP-TLS` + `CA Root Trust`, każdy laptop firmowy czy certyfikat serwera wystawiony w tej samej hierarchii CA mógłby podszyć się pod warstwę polityk BYOD — a unieważniony lub usunięty użytkownik z niewygasłym certyfikatem mógłby przejść przy miękkiej awarii OCSP. Kontrola konkretnego `Certificate Template`/BYOD Sub-CA wraz ze statusem `RegisteredDevices` / `AD User` utrzymuje ścisłą separację ról.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: wdrożenie onboardingu Dual-SSID BYOD EAP-TLS i test unieważniania',
        objectives: [
          'Skonfigurować Dual-SSID BYOD (`Corp-Onboarding` CWA -> `Corp-Secure` EAP-TLS) z wydawaniem certyfikatów przez NSP.',
          'Zweryfikować uwierzytelnianie przez `SAN` GUID oraz natychmiastowe unieważnienie w `My Devices` przez OCSP + CoA.'
        ],
        steps: [
          'Skonfiguruj `WLAN_BYOD_SETUP` (`MAB` + CWA) i `WLAN_CORP_8021X` (`EAP-TLS`) na laboratoryjnym kontrolerze lub AP.',
          'Podłącz stację testową do `Corp-Onboarding`, zaloguj się poświadczeniami AD w portalu BYOD, zainstaluj profil/certyfikat NSP i przełącz się na `Corp-Secure`.',
          'Potwierdź w ISE Live Logs dopasowanie `EAP-TLS` do profilu BYOD Sub-CA/`SAN` (`SGT 15`), następnie oznacz urządzenie jako Lost w `My Devices Portal` i zweryfikuj natychmiastowe rozłączenie `CoA-Terminate` oraz odrzucenie OCSP.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. ise-posture-anyconnect-agent-vs-agentless
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-posture-anyconnect-agent-vs-agentless',
    {
      title: 'Архітектура ISE Posture: модуль Cisco Secure Client (AnyConnect) ISE Posture проти тимчасового агента та Agentless Posture',
      designBrief:
        'Побудуйте відмовостійку перевірку відповідності робочих станцій (Posture) в ISE 3.4, порівнявши модуль Cisco Secure Client (AnyConnect) ISE Posture, тимчасовий веб-агент і Agentless Posture (`SSH`/`WinRM`), включаючи PRA redirect ACL, проби виявлення, сервери виправлення та кешування Posture Lease.',
      overview:
        '802.1X доводить, хто пройшов автентифікацію, тоді як ISE Posture перевіряє, чи здоровий сам пристрій (запущений EDR, увімкнений BitLocker/FileVault, актуальні патчі ОС, обмежені USB-носії), перш ніж надати повний доступ до виробничої мережі. Cisco ISE 3.4 підтримує три механізми оцінки стану: постійний модуль **Cisco Secure Client (AnyConnect) ISE Posture Module** (найкращий для повної видимості в реальному часі, зручного інтерфейсу виправлення та швидкого CoA), **Temporal/Web Agent** (одноразовий агент для некерованих підрядників) і **Agentless Posture** (перевірка через SSH/WinRM/WMI з боку PSN без жодного ПЗ на пристрої). Вибір хибної моделі — або неправильне налаштування Posture Redirect ACL (`PRA`), яке ламає виявлення чи блокує сервери оновлень WSUS/EDR — залишає справні корпоративні ноутбуки назавжди заблокованими у стані `PostureStatus = Unknown`.',
      keyConcepts: [
        {
          term: 'Проба виявлення Secure Client (`Default Gateway` / `enroll.cisco.com` / `:8905`)',
          detail:
            'Після успішного 802.1X `EAP-TLS`/`TEAP` зі статусом `PostureStatus = Unknown` комутатор застосовує Posture Redirect ACL (`PRA`). Secure Client фіксує зміну мережі та надсилає HTTP-проби виявлення до IP шлюзу за замовчуванням і `enroll.cisco.com` (TCP/80); комутатор перехоплює цю HTTP-пробу та повертає `302` редирект із IP вузла PSN (`:8443` / `:8905`) та `sessionId`, що дозволяє Secure Client завантажити політики `Client Provisioning` поверх TLS.'
        },
        {
          term: 'Posture Redirect ACL (`PRA`) + винятки для серверів виправлення (Remediation)',
          detail:
            '`PRA` має містити `deny` (обхід перенаправлення) для DHCP, DNS, контролерів домену Active Directory, ISE PSN `:8443`/`:8905` І серверів виправлення (WSUS, SCCM, хмарних оновлень CrowdStrike/Defender), водночас пропускаючи через `permit tcp any any eq www` (або цільові хости виявлення) трафік на перехоплення. Поєднання `PRA` з `DACL_POSTURE_PENDING` гарантує, що пристрої зі статусом `NonCompliant` зможуть завантажити патчі чи бази AV для самовиправлення протягом налаштованого `Grace Period`.'
        },
        {
          term: 'Cisco Secure Client ISE Posture проти тимчасового веб-агента (Temporal Web Agent)',
          detail:
            'Постійний модуль Secure Client ISE Posture одразу після підняття лінка непомітно перевіряє ключі реєстру, сервіси, сигнатури AV/EDR OPSWAT і шифрування диска, показує нативні сповіщення під час виправлення `NonCompliant` та об\'єднує VPN + дротові + бездротові мережі. Тимчасовий агент завантажується через браузерний редирект CWA для підрядників чи партнерів, виконує разове сканування без постійного встановлення та завершується — створюючи більше незручностей користувачу.'
        },
        {
          term: 'ISE 3.4 Agentless Posture (`SSH` / `WinRM` / `Remote Registry`)',
          detail:
            'Agentless Posture запускає оцінку безпосередньо з ISE PSN на Linux/macOS (`SSH`) або Windows (`WinRM`/`WMI`) за допомогою корпоративних адміністративних облікових даних та скрипта `Cisco ISE Agentless` — клієнтське ПЗ не потрібне! Водночас це вимагає вхідної мережевої досяжності від PSN до клієнтів (`TCP/22`, `TCP/5985/5986`), створює помітне навантаження CPU/сокетів на PSN при масштабуванні, не надає інтерактивних підказок користувачу та погано працює за NAT або в роумінгових підмережах.'
        },
        {
          term: 'Posture Lease (кешування відповідності) та перехід через CoA',
          detail:
            'Щойно Secure Client проходить усі умови Posture Conditions, ISE фіксує `PostureStatus = Compliant`, надсилає `CoA-Reauth` і встановлює `Posture Lease` (напр., 1–7 днів). Протягом вікна lease роумінг між точками доступу чи перепідключення до іншого порту на столі пропускає зайві цикли `Unknown -> Redirect -> Scan`, доки відстежувана подія (напр., зупинка EDR) не викличе негайну переоцінку.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: У потоці Secure Client ISE Posture **виявлення по HTTP порту 80 (`enroll.cisco.com` / Default Gateway)** є критичним тригером, навіть коли весь обмін Posture XML і завантаження ПЗ відбуваються по TLS (`TCP/8443` / `:8905`). Якщо інженер прибирає `permit tcp any any eq www` з `ACL_POSTURE_REDIRECT` (вважаючи, що "тепер усе по HTTPS") або локальний фаєрвол блокує вихідні відкриті HTTP-проби, Secure Client нескінченно показуватиме `"No Policy Server Detected"`!',
        'Передумови: Розгорніть модуль Cisco Secure Client ISE Posture + `ISEPostureCFG.xml` (із резервним FQDN `DiscoveryHost`, якщо HTTP-перехоплення обмежене) через Intune/SCCM; оновіть модулі відповідності Cisco OPSWAT в ISE (`Work Centers > Posture`); відкрийте `TCP/8443` і `TCP/8905` до PSN плюс доступ до DNS/AD/WSUS/EDR серверів у `DACL_POSTURE_UNKNOWN`; і переконайтеся у справній роботі `Device-Tracking` (`SISF`) + RADIUS Accounting з `Audit-Session-ID`.',
        'Платформні обмеження: Agentless Posture обмежений на кожному PSN кількістю одночасних потоків SSH/WinRM і вимагає прямих маршрутизованих IP кінцевих точок (непридатний для віддалених/VPN пристроїв за NAT без зворотної досяжності). На Catalyst 9300/9800 HTTP-перехоплення `PRA` не може коректно інспектувати TLS SNI всередині суто HTTPS-застосунків — використовуйте `DiscoveryHost` (`ise-psn.corp.example`) у `ISEPostureCFG.xml` для жорстко закритих мереж без перехоплення порту 80.',
        'Попередження про операційні ризики: НІКОЛИ не вмикайте `Posture Assessment = Enforce` із жорстким правилом `NonCompliant -> Quarantine` у перший же день без увімкнення **Grace Period Remediation** (напр., 30–60 хвилин) та перевірки на живих оновленнях AV/EDR! Несподіваний випуск нової версії CrowdStrike або Defender змінює метадані сигнатур OPSWAT і може миттєво ізолювати 10 000 справних корпоративних ноутбуків за одну ніч.',
        'Детермінований відкат: Щоб зупинити зламану перевірку сигнатур Posture по всьому парку за менш ніж 2 хвилини, переключіть дію проблемної умови `Posture Policy` з `Mandatory` на `Optional` (лише аудит) у `Work Centers > Posture > Posture Policy`, або тимчасово спрямуйте правило авторизації `PostureStatus = Unknown` на повний корпоративний `SGT` / `dACL` зі збереженням перевірки особи `802.1X EAP-TLS`.'
      ],
      cliTitles: [
        'Catalyst 9300: Posture Redirect ACL (`PRA`) та попередній dACL виправлення',
        'Перевірка станів сесії Posture (`Unknown -> Compliant`) + симульований вивід'
      ],
      expected:
        'Simulated evidence: Початкова автентифікація `TEAP`/`EAP-TLS` призначає `DACL_POSTURE_REMEDIATE` + `ACL_POSTURE_REDIRECT` (`URL-Redirect` на `:8443`); після того як Secure Client підтверджує відповідність EDR/BitLocker, ISE надсилає `CoA-Reauth` і переводить сесію в `SGT 10 (CORP_COMPLIANT)` із `PERMIT_CORP_ACCESS`.',
      comparisonTable: {
        title: 'Режими ISE 3.4 Posture: Secure Client проти Temporal Agent та Agentless',
        headers: ['Можливість', 'Cisco Secure Client ISE Posture', 'Temporal / Web Agent', 'Agentless Posture (ISE 3.4)'],
        rows: [
          ['ПЗ на кінцевій точці', 'Встановлений постійний модуль', 'Одноразове завантаження через браузер', 'Відсутнє (нульовий агент на клієнті)'],
          ['Механізм виявлення / запуску', 'HTTP-виявлення / `DiscoveryHost` (:8443/:8905)', 'HTTP-редирект CWA + запуск із браузера', 'PSN ініціює SSH/WinRM після автентифікації'],
          ['UX виправлення та Grace Period', 'Інтерактивні сповіщення, скрипти автовиправлення', 'Базовий статус у вікні браузера', 'Немає локального UI виправлення; пасивний аудит'],
          ['Підтримка NAT / VPN / роумінгу', 'Повна (нативно для Wired/Wi-Fi/VPN)', 'Wired/Wi-Fi через браузер CWA', 'Вимагає прямої L3-досяжності від PSN до клієнта'],
          ['Найкраще застосування', 'Корпоративні ноутбуки (Windows/macOS)', 'Підрядники / гостьові термінали', 'Headless Linux-сервери / обмежені АРМ']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Корпоративний ноутбук проходить 802.1X EAP-TLS, отримує `ACL_POSTURE_REDIRECT`, але Cisco Secure Client повідомляє `"No Policy Server Detected"`',
          causes: [
            'Вхідна або вихідна HTTP-проба виявлення TCP/80 (`www` до `enroll.cisco.com` або шлюзу за замовчуванням) заблокована брандмауером Windows Defender або пропущена в `ACL_POSTURE_REDIRECT`.',
            'Порт TCP/8905 (або `:8443`) до ISE PSN заблокований проміжним фаєрволом або не дозволений у `DACL_POSTURE_REMEDIATE`.'
          ],
          resolution: [
            'Переконайтеся, що `ACL_POSTURE_REDIRECT` дозволяє (`permit`) `tcp any any eq www` для перехоплення, водночас виключаючи (`deny`) DNS та IP вузлів PSN.',
            'Задайте `DiscoveryHost` (`psn01.corp.example`) у `ISEPostureCFG.xml` як детермінований резервний механізм та дозвольте TCP/8443 + TCP/8905 до всіх PSN у `DACL_POSTURE_REMEDIATE`.'
          ]
        },
        {
          symptom:
            'Secure Client успішно сканує кінцеву точку як `Compliant`, але ноутбук лишається в стані `NonCompliant` або `Unknown` на комутаторі',
          causes: [
            'Змінилася IP-адреса пристрою або `SISF device-tracking` не прив\'язав IP клієнта у RADIUS Accounting, через що ISE не зміг зіставити `Calling-Station-Id` / IP для надсилання CoA.',
            'Пакет CoA UDP/1700 був втрачений між PSN і комутатором.'
          ],
          resolution: [
            'Перевірте `show access-session interface ... details` на наявність коректної `IPv4 Address`, вивченої через `device-tracking`, і підтвердіть зростання лічильників `CoA Request`/`ACK` у `show aaa dynamic-author statistics`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть, як модуль Cisco Secure Client ISE Posture виявляє активний ISE PSN без жорстко прописаних IP серверів і чому виявлення ламається на асиметричних VPN або проксі-шляхах.',
          a: 'Secure Client відстежує підняття інтерфейсу або зміну IP і надсилає відкриті HTTP GET-проби до IP шлюзу за замовчуванням та `enroll.cisco.com`. `PRA` комутатора перехоплює цей TCP/80 пакет і повертає HTTP `302` з активним FQDN PSN та `sessionId`. Якщо корпоративний HTTP-проксі перехоплює `enroll.cisco.com` або трафік маршрутизується асиметрично в обхід комутатора автентифікації, ін\'єкція `302` ніколи не доходить до Secure Client без налаштованого `DiscoveryHost`.',
        },
        {
          q: 'Коли підприємству варто розгорнути ISE 3.4 Agentless Posture замість Secure Client ISE Posture та які операційні обмеження роблять Agentless непридатним для динамічного виправлення?',
          a: 'Agentless Posture підходить для інженерних робочих станцій Linux або замкнених спеціалізованих пристроїв, де встановлення Secure Client заборонено. Проте оскільки PSN ініціюють вихідні перевірки SSH/WinRM під сервісними обліковими записами, цей режим вимагає прямої маршрутизованої досяжності (не працює за NAT), не показує користувачу вікон виправлення та навантажує потоки опитування PSN на великих масштабах.',
        },
        {
          q: 'Чому Posture Redirect ACL (PRA) на комутаторі Catalyst зриває процес виправлення, якщо перехоплює трафік до серверів оновлень WSUS, SCCM чи EDR нарівні зі звичайним HTTP?',
          a: 'WSUS, SCCM та агенти EDR використовують HTTP/HTTPS для завантаження відсутніх патчів або сигнатур. Якщо `ACL_POSTURE_REDIRECT` перенаправляє весь HTTP/HTTPS трафік без винятків `deny` для підмереж серверів виправлення, агент оновлень на пристрої у стані `NonCompliant` сам потрапляє під редирект на captive-портал ISE і ніколи не зможе перейти у `Compliant`.',
        },
        {
          q: 'Як Posture Lease (кешування відповідності) запобігає зайвим переналаштуванням CoA при переключенні між портами кампусу й роумінгу Wi-Fi, та який ризик безпеки несе надто довгий термін lease?',
          a: 'Posture Lease зберігає часову мітку стану `Compliant` в ISE на `X` годин/днів, завдяки чому при роумінгу між точками доступу чи пересіданні за інший стіл сесія миттєво отримує `PostureStatus = Compliant` без повторення циклу `Redirect -> Scan -> CoA`. Встановлення надто довгого lease (напр., 30 днів) створює сліпу зону безпеки, якщо працівник вимкне антивірус або пропустить критичні патчі ОС між перевірками.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відпрацювання виявлення Secure Client Posture, Grace-виправлення та підвищення через CoA',
        objectives: [
          'Переконатися, що `ACL_POSTURE_REDIRECT` обходить DNS/PSN/сервери виправлення та перехоплює HTTP-виявлення.',
          'Спостерігати переходи станів `Unknown -> NonCompliant (Grace) -> Compliant` у `show access-session` та ISE Live Logs.'
        ],
        steps: [
          'Застосуйте `ACL_POSTURE_REDIRECT` та `PM_CAMPUS_IBNS2` на порту Catalyst 9300 разом із `DT_ACCESS_POLICY`.',
          'Підключіть тестовий вузол Windows із Secure Client ISE Posture та навмисно зупиненим контрольованим сервісом; перевірте, що `NonCompliant` запускає Grace Period замість миттєвого роз\'єднання.',
          'Запустіть контрольований сервіс, ініціюйте повторне сканування у Secure Client і підтвердьте, що `CoA-Reauth` переводить порт на `SGT 10 (CORP_COMPLIANT)`.'
        ]
      }
    },
    {
      title: 'Architektura ISE Posture: moduł Cisco Secure Client (AnyConnect) ISE Posture vs agent tymczasowy vs Agentless Posture',
      designBrief:
        'Zaprojektuj niezawodną weryfikację zgodności punktów końcowych (Posture) w ISE 3.4, zestawiając moduł Cisco Secure Client (AnyConnect) ISE Posture, tymczasowego agenta WWW oraz Agentless Posture (`SSH`/`WinRM`), w tym listy PRA redirect ACL, sondy wykrywania, serwery naprawcze oraz buforowanie Posture Lease.',
      overview:
        '802.1X potwierdza, kto został uwierzytelniony, natomiast ISE Posture weryfikuje stan samego punktu końcowego (działający EDR, włączony BitLocker/FileVault, aktualne poprawki systemu, zablokowane nośniki USB) przed przyznaniem pełnego dostępu do sieci produkcyjnej. Cisco ISE 3.4 obsługuje trzy silniki oceny zgodności: stały moduł **Cisco Secure Client (AnyConnect) ISE Posture Module** (najlepszy pod względem pełnej widoczności w czasie rzeczywistym, UX naprawy i szybkiego CoA), **Temporal/Web Agent** (jednorazowy klient z przeglądarki dla niezarządzanych podwykonawców) oraz **Agentless Posture** (skany SSH/WinRM/WMI inicjowane przez PSN bez oprogramowania klienckiego). Wybór niewłaściwego modelu — albo błąd w Posture Redirect ACL (`PRA`), który psuje wykrywanie lub blokuje serwery poprawek WSUS/EDR — uwięzi sprawne laptopy firmowe na stałe w stanie `PostureStatus = Unknown`.',
      keyConcepts: [
        {
          term: 'Sonda wykrywania Secure Client (`Default Gateway` / `enroll.cisco.com` / `:8905`)',
          detail:
            'Po udanym uwierzytelnieniu 802.1X `EAP-TLS`/`TEAP` ze statusem `PostureStatus = Unknown` przełącznik egzekwuje Posture Redirect ACL (`PRA`). Secure Client wykrywa zmianę sieci i wysyła sondy HTTP do adresu IP bramy domyślnej oraz `enroll.cisco.com` (TCP/80); przełącznik przechwytuje tę sondę HTTP i zwraca przekierowanie `302` z adresem IP węzła PSN (`:8443` / `:8905`) oraz `sessionId`, co pozwala agentowi pobrać polityki `Client Provisioning` po TLS.'
        },
        {
          term: 'Posture Redirect ACL (`PRA`) + wyłączenia dla serwerów naprawczych (Remediation)',
          detail:
            'Lista `PRA` musi zawierać wpisy `deny` (pominięcie przekierowania) dla DHCP, DNS, kontrolerów domeny Active Directory, ISE PSN `:8443`/`:8905` ORAZ celów naprawczych (WSUS, SCCM, aktualizacje chmurowe CrowdStrike/Defender), przepuszczając jednocześnie przez `permit tcp any any eq www` (lub docelowe hosty odkrywania) ruch do przechwycenia. Połączenie `PRA` z `DACL_POSTURE_PENDING` umożliwia urządzeniom `NonCompliant` pobranie poprawek lub definicji AV w ramach skonfigurowanego `Grace Period`.'
        },
        {
          term: 'Cisco Secure Client ISE Posture vs tymczasowy agent WWW (Temporal Web Agent)',
          detail:
            'Stały moduł Secure Client ISE Posture natychmiast po podniesieniu łącza dyskretnie sprawdza klucze rejestru, usługi, sygnatury OPSWAT AV/EDR oraz szyfrowanie dysku, wyświetla systemowe powiadomienia podczas naprawy `NonCompliant` i spójnie obsługuje VPN + sieć przewodową/Wi-Fi. Tymczasowy agent pobiera się przez przekierowanie CWA dla podwykonawców/partnerów, wykonuje jednorazowy skan bez stałej instalacji i zamyka się — generując większe tarcie po stronie użytkownika.'
        },
        {
          term: 'ISE 3.4 Agentless Posture (`SSH` / `WinRM` / `Remote Registry`)',
          detail:
            'Agentless Posture uruchamia ocenę bezpośrednio z węzła ISE PSN w kierunku stacji Linux/macOS (`SSH`) lub Windows (`WinRM`/`WMI`) za pomocą korporacyjnych kont administracyjnych oraz skryptu `Cisco ISE Agentless` — bez oprogramowania na urządzeniu końcowym! Wymaga jednak przychodzącej osiągalności sieciowej z PSN do stacji (`TCP/22`, `TCP/5985/5986`), znacząco obciąża wątki CPU/gniazda PSN w dużej skali, nie daje interaktywnych komunikatów naprawy i zawodzi za NAT-em lub w podsieciach roamingowych.'
        },
        {
          term: 'Posture Lease (buforowanie zgodności) i przełączenie przez CoA',
          detail:
            'Gdy Secure Client spełni wszystkie warunki Posture Conditions, ISE ustawia `PostureStatus = Compliant`, wysyła `CoA-Reauth` i zapisuje `Posture Lease` (np. 1–7 dni). W oknie dzierżawy przechodzenie między AP lub przepięcie do innego portu biurkowego omija zbędne cykle `Unknown -> Redirect -> Scan`, chyba że monitorowane zdarzenie (np. zatrzymanie EDR) wymusi natychmiastową ponowną ocenę.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: W przepływie Secure Client ISE Posture **wykrywanie po porcie HTTP 80 (`enroll.cisco.com` / brama domyślna)** stanowi krytyczny wyzwalacz nawet wtedy, gdy cały ruch XML i pobierania aktualizacji biegnie po TLS (`TCP/8443` / `:8905`). Jeśli inżynier usunie `permit tcp any any eq www` z `ACL_POSTURE_REDIRECT` (zakładając, że „wszystko działa teraz po HTTPS") albo zapora hosta zablokuje wychodzące otwarte sondy HTTP, Secure Client wyświetli bez końca komunikat `"No Policy Server Detected"`!',
        'Wymagania wstępne: Wdróż moduł Cisco Secure Client ISE Posture + plik `ISEPostureCFG.xml` (zawierający awaryjne FQDN `DiscoveryHost`, gdy przechwytywanie HTTP jest ograniczone) przez Intune/SCCM; zainstaluj pakiety zgodności Cisco OPSWAT w ISE (`Work Centers > Posture`); przepuść porty `TCP/8443` i `TCP/8905` do PSN oraz dostęp do DNS/AD/WSUS/EDR w `DACL_POSTURE_UNKNOWN`; i zweryfikuj sprawne działanie `Device-Tracking` (`SISF`) oraz RADIUS Accounting z `Audit-Session-ID`.',
        'Ograniczenia platformy: Agentless Posture jest ograniczony na każdym PSN pulą jednoczesnych wątków SSH/WinRM i wymaga bezpośredniego routowalnego IP punktu końcowego (nie nadaje się do zdalnych stacji/VPN za NAT bez osiągalności zwrotnej). Na Catalyst 9300/9800 przechwytywanie HTTP przez `PRA` nie może czysto inspekcjonować TLS SNI w aplikacjach wyłącznie HTTPS — stosuj `DiscoveryHost` (`ise-psn.corp.example`) w `ISEPostureCFG.xml` w sieciach blokujących przechwytywanie portu 80.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie ustawiaj `Posture Assessment = Enforce` z twardą regułą `NonCompliant -> Quarantine` pierwszego dnia bez włączonego **Grace Period Remediation** (np. 30–60 minut) i przetestowania na żywych aktualizacjach AV/EDR! Niezapowiedziana aktualizacja CrowdStrike czy Defender zmienia metadane sygnatur OPSWAT i może natychmiast odciąć 10 000 zdrowych laptopów firmowych w jedną noc.',
        'Deterministyczne wycofanie (Rollback): Aby wstrzymać wadliwe sprawdzanie sygnatury Posture w całej flocie w poniżej 2 minuty, przestaw akcję wadliwego warunku `Posture Policy` z `Mandatory` na `Optional` (tylko audyt) w `Work Centers > Posture > Posture Policy` albo tymczasowo skieruj regułę autoryzacji `PostureStatus = Unknown` na pełny korporacyjny `SGT` / `dACL`, zachowując egzekwowanie tożsamości `802.1X EAP-TLS`.'
      ],
      cliTitles: [
        'Catalyst 9300: Posture Redirect ACL (`PRA`) oraz dACL fazy naprawczej przed dostępem',
        'Weryfikacja stanów sesji Posture (`Unknown -> Compliant`) + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Początkowe uwierzytelnienie `TEAP`/`EAP-TLS` nakłada `DACL_POSTURE_REMEDIATE` + `ACL_POSTURE_REDIRECT` (`URL-Redirect` na `:8443`); gdy Secure Client potwierdzi zgodność EDR/BitLocker, ISE wysyła `CoA-Reauth`, awansując sesję do `SGT 10 (CORP_COMPLIANT)` z listą `PERMIT_CORP_ACCESS`.',
      comparisonTable: {
        title: 'Tryby ISE 3.4 Posture: Secure Client vs agent tymczasowy vs Agentless',
        headers: ['Cecha', 'Cisco Secure Client ISE Posture', 'Temporal / Web Agent', 'Agentless Posture (ISE 3.4)'],
        rows: [
          ['Wymagane oprogramowanie na stacji', 'Zainstalowany stały moduł', 'Jednorazowe pobranie z przeglądarki', 'Brak (zero agenta klienckiego)'],
          ['Mechanizm odkrywania / wyzwalania', 'Wykrywanie HTTP / `DiscoveryHost` (:8443/:8905)', 'Przekierowanie CWA HTTP + uruchomienie z WWW', 'PSN inicjuje SSH/WinRM po uwierzytelnieniu'],
          ['UX naprawy i Grace Period', 'Interaktywne powiadomienia, skrypty autonaprawy', 'Podstawowy ekran statusu w przeglądarce', 'Brak lokalnego UI naprawy; audyt pasywny'],
          ['Obsługa NAT / VPN / roamingu', 'Pełna (natywna w Wired/Wi-Fi/VPN)', 'Wired/Wi-Fi przez przeglądarkę CWA', 'Wymaga bezpośredniej osiągalności L3 PSN->stacja'],
          ['Najlepsze dopasowanie produkcyjne', 'Laptopy korporacyjne (Windows/macOS)', 'Podwykonawcy / kioski dostawców', 'Bezobsługowe serwery Linux / stacje zamknięte']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Laptop korporacyjny przechodzi 802.1X EAP-TLS, otrzymuje `ACL_POSTURE_REDIRECT`, lecz Cisco Secure Client zgłasza `"No Policy Server Detected"`',
          causes: [
            'Przychodząca lub wychodząca sonda wykrywania HTTP TCP/80 (`www` do `enroll.cisco.com` albo bramy domyślnej) została zablokowana przez zaporę Windows Defender lub pominięta w `ACL_POSTURE_REDIRECT`.',
            'Port TCP/8905 (lub `:8443`) do ISE PSN został zablokowany przez zaporę pośrednią albo pominięty w `DACL_POSTURE_REMEDIATE`.'
          ],
          resolution: [
            'Potwierdź, że `ACL_POSTURE_REDIRECT` zezwala (`permit`) na `tcp any any eq www` w celu przechwycenia, jednocześnie wyłączając (`deny`) DNS oraz adresy IP węzłów PSN.',
            'Skonfiguruj `DiscoveryHost` (`psn01.corp.example`) w `ISEPostureCFG.xml` jako deterministyczny fallback oraz zezwól na TCP/8443 + TCP/8905 do wszystkich PSN w `DACL_POSTURE_REMEDIATE`.'
          ]
        },
        {
          symptom:
            'Secure Client skanuje punkt końcowy jako `Compliant`, lecz laptop pozostaje uwięziony w stanie `NonCompliant` lub `Unknown` na przełączniku',
          causes: [
            'Zmienił się adres IP stacji lub `SISF device-tracking` nie zapisał adresu IP klienta w RADIUS Accounting, uniemożliwiając ISE dopasowanie `Calling-Station-Id` / IP do wysłania CoA.',
            'Pakiet CoA UDP/1700 został odrzucony pomiędzy PSN a przełącznikiem.'
          ],
          resolution: [
            'Sprawdź w `show access-session interface ... details` obecność poprawnego `IPv4 Address` poznanego przez `device-tracking` oraz potwierdź przyrost liczników `CoA Request`/`ACK` w `show aaa dynamic-author statistics`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź, w jaki sposób moduł Cisco Secure Client ISE Posture odkrywa aktywny węzeł ISE PSN bez wpisanych na stałe adresów IP serwerów i dlaczego wykrywanie zawodzi na ścieżkach asymetrycznych VPN lub proxy.',
          a: 'Secure Client nasłuchuje podniesienia interfejsu lub zmiany IP i wysyła otwarte żądania HTTP GET do adresu IP bramy domyślnej oraz `enroll.cisco.com`. Lista `PRA` przełącznika przechwytuje ten pakiet TCP/80 i zwraca odpowiedź HTTP `302` z aktywnym FQDN PSN i `sessionId`. Jeśli korporacyjne proxy HTTP przechwytuje `enroll.cisco.com` lub ruch idzie asymetrycznie z pominięciem przełącznika uwierzytelniającego, wstrzyknięcie `302` nigdy nie dociera do Secure Client bez skonfigurowanego `DiscoveryHost`.',
        },
        {
          q: 'Kiedy przedsiębiorstwo powinno wdrożyć ISE 3.4 Agentless Posture zamiast Secure Client ISE Posture i jakie ograniczenia operacyjne wykluczają Agentless przy dynamicznej naprawie?',
          a: 'Agentless Posture sprawdza się na inżynierskich stacjach Linux lub zamkniętych urządzeniach specjalizowanych, gdzie instalacja Secure Client jest zabroniona. Ponieważ jednak węzły PSN inicjują wychodzące sesje SSH/WinRM z użyciem poświadczeń serwisowych, tryb ten wymaga bezpośredniej osiągalności routowalnej (nie działa za NAT), nie wyświetla użytkownikowi komunikatów naprawczych i zużywa znaczne zasoby wątków PSN przy dużej skali.',
        },
        {
          q: 'Dlaczego Posture Redirect ACL (PRA) na przełączniku Catalyst uniemożliwia naprawę stacji, jeśli przechwytuje ruch do serwerów aktualizacji WSUS, SCCM lub EDR razem ze zwykłym ruchem HTTP?',
          a: 'WSUS, SCCM oraz agenty EDR wykorzystują HTTP/HTTPS do pobierania brakujących poprawek lub sygnatur. Jeśli `ACL_POSTURE_REDIRECT` przekierowuje cały ruch HTTP/HTTPS bez wyjątków `deny` dla podsieci serwerów naprawczych, agent aktualizacji stacji w stanie `NonCompliant` sam zostaje przekierowany na portal captive ISE i nigdy nie osiągnie stanu `Compliant`.',
        },
        {
          q: 'W jaki sposób Posture Lease (buforowanie zgodności) zapobiega zbędnemu ruchowi CoA między portami przełączników kampusowych a roamingiem Wi-Fi i jakie ryzyko stwarza zbyt długi czas dzierżawy?',
          a: 'Posture Lease zapisuje znacznik czasu stanu `Compliant` w ISE na `X` godzin/dni, dzięki czemu roaming między AP lub zmiana biurka od razu trafia w `PostureStatus = Compliant` bez powtarzania pętli `Redirect -> Scan -> CoA`. Zbyt długi okres dzierżawy (np. 30 dni) tworzy martwą strefę bezpieczeństwa, jeśli pracownik wyłączy antywirusa lub pominie krytyczne poprawki OS między skanami.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: przetestowanie wykrywania Secure Client Posture, naprawy w Grace Period oraz awansu przez CoA',
        objectives: [
          'Zweryfikować, że `ACL_POSTURE_REDIRECT` omija DNS/PSN/serwery naprawcze, przechwytując sondy wykrywania HTTP.',
          'Zaobserwować zmiany stanów `Unknown -> NonCompliant (Grace) -> Compliant` w `show access-session` oraz ISE Live Logs.'
        ],
        steps: [
          'Zastosuj `ACL_POSTURE_REDIRECT` oraz `PM_CAMPUS_IBNS2` na porcie Catalyst 9300 wraz z `DT_ACCESS_POLICY`.',
          'Podłącz testowy host Windows z modułem Secure Client ISE Posture i celowo zatrzymaną usługą monitorowaną; potwierdź, że `NonCompliant` uruchamia Grace Period zamiast natychmiastowego rozłączenia.',
          'Uruchom monitorowaną usługę, wymuś ponowne skanowanie w Secure Client i zweryfikuj, że `CoA-Reauth` przenosi port do `SGT 10 (CORP_COMPLIANT)`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. ise-mdm-intune-jamf-compliance-gates
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-mdm-intune-jamf-compliance-gates',
    {
      title: 'Інтеграція зовнішніх MDM (Microsoft Intune та Jamf Pro): зіставлення Device GUID, шлюзи Graph API та затримка відповідності',
      designBrief:
        'Обмежуйте корпоративний доступ 802.1X на основі живих атрибутів відповідності Microsoft Intune і Jamf Pro (`Compliant`, `Encryption`, `OSVersion`), усуваючи збої MAC на док-станціях USB-C через кореляцію Device-GUID у X.509 `SAN` сертифіката SCEP і стійке кешування Graph API.',
      overview:
        'Багато підприємств замінюють важкі агенти NAC Posture на ноутбуках та мобільному парку прямою інтеграцією Cisco ISE 3.4 із платформою Unified Endpoint Management (UEM/MDM) — Microsoft Intune через Microsoft Graph API або Jamf Pro через REST/Classic API. Під час автентифікації 802.1X `EAP-TLS` ISE перевіряє `MDM:DeviceComplianceStatus == Compliant` та `MDM:DiskEncryptionStatus == true`, перш ніж видати корпоративні SGT або dACL. Однак у продакшені запити до Intune за бездротовою чи дротовою MAC-адресою постійно ламаються, коли користувачі підключаються до спільних док-станцій USB-C або вмикають Private Wi-Fi MAC randomization. Чисте вирішення вимагає кодування незмінного **Intune Device ID / Jamf UDID (`GUID`)** у полі Subject Alternative Name (`SAN`) клієнтського сертифіката SCEP, налаштування інтервалів опитування MDM проти тротлінгу Graph API та ізоляції пристроїв `NonCompliant` із посиланнями виправлення на Intune Company Portal / Jamf Self Service.',
      keyConcepts: [
        {
          term: 'Кореляція Device-GUID у `SAN` сертифіката SCEP (`Intune` / `Jamf`)',
          detail:
            'Профілі SCEP в Intune (`RFC 8894`) вбудовують `URI=IntuneDeviceId://{{DeviceId}}` або `CN={{AAD_Device_ID}}` (а Jamf вставляє `$UDID` у `SAN`) у виданий сертифікат `EAP-TLS`. Налаштування `Certificate Authentication Profile` + `External MDM Server` (`Use Device GUID` / `Identity from Certificate`) в ISE дозволяє запитувати Intune/Jamf за незмінним GUID — працюючи однаково чисто через Wi-Fi, вбудований NIC і спільні хот-деск док-станції USB-C!'
        },
        {
          term: 'Реєстрація застосунку Entra ID для Microsoft Intune та інтеграція Graph API',
          detail:
            'ISE 3.4 підключається до Microsoft Entra ID / Intune через OAuth 2.0 Client Credentials (`Tenant ID`, `Application/Client ID`, `Client Secret` або сертифікат) із правами `DeviceManagementManagedDevices.Read.All` і `DeviceManagementConfiguration.Read.All`. ISE кешує інвентар пристроїв за розкладом (`MDM Polling Interval`, напр., 15–60 хв) та виконує запити API на вимогу, коли автентифікується невідомий GUID.'
        },
        {
          term: 'Затримка відповідності MDM проти Posture в реальному часі',
          detail:
            'На відміну від Secure Client ISE Posture (який перевіряє локальний реєстр/сервіси за 5 секунд після підняття лінка), інтервали синхронізації Intune і Jamf становлять від 15 хвилин до 8 годин. Співробітник, який щойно увімкнув FileVault чи оновив macOS, може виправити пристрій локально, але лишатися `NonCompliant` в ISE, доки MDM-агент не відзвітує у хмару І ISE не оновить кеш MDM API або не отримає інтерактивний тригер через портал MDM Remediation.'
        },
        {
          term: 'Jamf Pro Classic проти Modern API та профіль macOS `EAP-TLS`',
          detail:
            'Jamf Pro інтегрується з ISE через сервісну роль API (`Read Mobile Devices`, `Read Computers`, `Read Smart Groups`). На macOS/iOS Jamf розгортає як профіль сертифіката SCEP/AD CS, так і профіль Wi-Fi/Ethernet `802.1X System Mode` + `LoginWindow`, завдяки чому пристрої проходять автентифікацію вже на екрані входу до ОС ще до логіну користувача.'
        },
        {
          term: 'MDM Remediation dACL та потік порталу (`Unregistered` проти `NonCompliant`)',
          detail:
            'ISE розрізняє `MDM:DeviceRegisterStatus = Unregistered` (спрямовує до Intune Company Portal / реєстрації Jamf через CWA) та `MDM:DeviceComplianceStatus = NonCompliant` (призначає `DACL_MDM_REMEDIATE`, що дозволяє FQDN синхронізації Entra/Intune/APNs/Jamf Cloud і портал виправлення, щоб ноутбук оновив свій статус і запустив повторну перевірку!).'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Головні архітектори оцінюють три чіткі гілки під час 802.1X `EAP-TLS`: (1) Дійсний сертифікат + `MDM:Compliant == true` -> повний корпоративний `SGT`/`dACL`; (2) Дійсний сертифікат + `MDM:NonCompliant` -> `dACL` виправлення + портал із інструкцією відкрити Company Portal -> "Check Status"; (3) Дійсний сертифікат + `MDM API Unreachable` -> детермінована політика відмовостійкості! Ніколи не направляйте `MDM API timeout` одразу в жорсткий карантин без перевірки, чи це збій хмари Entra/Intune або проблеми інтернет-проксі на PSN.',
        'Передумови: Налаштуйте вихідний HTTPS (`TCP/443`) через проксі/фаєрвол від **ISE PAN і PSN** до `login.microsoftonline.com`, `graph.microsoft.com` та `*.manage.microsoft.com` (або URL Jamf Cloud); переконайтеся, що SCEP-профіль Intune записує `URI:IntuneDeviceId://{{DeviceId}}` (або `AzureADDeviceId`) у X.509 `SAN`; забезпечте точний `NTP` на всіх вузлах ISE (токени OAuth JWT відхиляють розбіжність >5 хв); і явно налаштуйте поведінку `External MDM` fail-open проти fail-closed.',
        'Платформні обмеження: Microsoft Graph API застосовує обмеження частоти запитів на тенант і застосунок (`HTTP 429 Too Many Requests`); надто агресивний інтервал опитування MDM в ISE (напр., кожні 1–5 хвилин) на парку у 80 000 пристроїв спричиняє лімітування Graph API та періодичні збої пошуку MDM на PSN. Крім того, спільні хаби USB-C без MAC pass-through підміняють `Calling-Station-Id` у RADIUS — що робить витяг `SAN` GUID із X.509 обов\'язковим.',
        'Попередження про операційні ризики: НІКОЛИ не видаляйте і не змінюйте `Application Secret` (Client Secret) в Entra ID, який використовує ISE External MDM, без попереднього оновлення в `Administration > Network Resources > External MDM` в ISE ДО завершення терміну дії — прострочений секрет Entra призводить до того, що 100% запитів MDM повертають `Unregistered`/`Error`, потенційно блокуючи весь справний парк ноутбуків за відсутності запобіжника при збої API!',
        'Детермінований відкат: Якщо сплеск тротлінгу Graph API, прострочений секрет Entra або помилкова політика відповідності Intune зачіпають майданчики, тимчасово вимкніть умову `MDM:DeviceComplianceStatus` у корпоративному правилі авторизації `EAP-TLS` (залишивши перевірку `Valid Enterprise EAP-TLS Certificate + AD Machine/User` з алертингом до SOC), а потім поверніть шлюз MDM після відновлення статусу `Connected` для Graph API.'
      ],
      cliTitles: [
        'Catalyst 9300: пре-автентифікаційний dACL виправлення MDM та інтеграція IBNS 2.0',
        'Перевірка сесії комутатора та кореляції SAN GUID сертифіката + симульований вивід'
      ],
      expected:
        'Simulated evidence: Попри підключення через спільний USB-C NIC (`00e0.4c68.1109`), ISE витягує `IntuneDeviceId://9e4a120b-...` із поля `SAN` сертифіката `EAP-TLS`, опитує Microsoft Graph API за `GUID`, підтверджує `MDM:DeviceComplianceStatus = Compliant` і призначає `SGT 10 (CORP_COMPLIANT)`.',
      comparisonTable: {
        title: 'Шлюз відповідності MDM проти Cisco Secure Client ISE Posture',
        headers: ['Критерій', 'Зовнішній шлюз MDM (Intune / Jamf)', 'Cisco Secure Client ISE Posture'],
        rows: [
          ['Додатковий агент на клієнті', 'Не потрібен понад наявний Intune/Jamf MDM', 'Потребує Secure Client + модуль ISE Posture'],
          ['Актуальність відповідності', 'Асинхронна (затримка чекіну MDM 15 хв – години)', 'У реальному часі (секунди після лінка / зміни стану)'],
          ['Стійкість до MAC док-станцій', 'Висока при запиті за SCEP `SAN` Device GUID', 'Вбудована (агент корелює локальний sessionId)'],
          ['Залежність від хмари / API', 'Вимагає вихідного HTTPS до Graph API / Jamf', '100% локальна оцінка на власних PSN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ноутбуки Windows/macOS у Intune чисто проходять `EAP-TLS` по Wi-Fi, але падають у `MDM_Unregistered` щоразу при підключенні до хот-деск док-станцій USB-C',
          causes: [
            'Шаблон Intune SCEP не містив `{{DeviceId}}` / `{{AAD_Device_ID}}` у `SAN`, змушуючи ISE шукати пристрій в Intune за MAC-адресою `Calling-Station-Id` — яка належить донглу USB-C замість зареєстрованого Wi-Fi MAC ноутбука.'
          ],
          resolution: [
            'Оновіть профіль Intune SCEP, додавши `URI = IntuneDeviceId://{{DeviceId}}` у `SAN`, налаштуйте в ISE `Certificate Authentication Profile` витяг `SAN` URI/GUID та увімкніть `Use Device GUID` у параметрах `External MDM` ISE.'
          ]
        },
        {
          symptom:
            'Журнали ISE Live Logs одночасно видають `MDM Server Connection Error` або `401/429` для всіх пристроїв Intune',
          causes: [
            'Вичерпався термін дії Entra ID Application Client Secret, розійшовся час NTP >5 хвилин (зриваючи перевірку OAuth-токена) або занадто часте опитування перевищило ліміти Microsoft Graph API `429`.'
          ],
          resolution: [
            'Перевірте синхронізацію NTP на PAN/PSN (`show ntp`), оновіть Entra Client Secret або перейдіть на сертифікатну автентифікацію Entra, а також збільште інтервал повного опитування MDM до 60 хвилин із опорою на кеш і запити на вимогу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому керовані Intune ноутбуки, підключені до спільних USB-C Ethernet док-станцій, стабільно провалюють перевірки MDM в ISE, коли ISE запитує Intune за MAC-адресою Calling-Station-Id?',
          a: 'Intune зазвичай передає лише вбудовані Wi-Fi та штатну Ethernet MAC-адреси самого ноутбука. Спільні хот-деск USB-C хаби підставляють власний апаратний MAC док-станції в `Calling-Station-Id`, якщо не активний BIOS MAC pass-through, через що пошук Graph API за MAC в ISE повертає `Unregistered`.',
        },
        {
          q: 'Як атрибути SCEP сертифіката SAN (такі як Intune Device ID чи Jamf UDID) у парі з ISE Certificate Authentication Profiles усувають збої пошуку MDM за MAC-адресою?',
          a: 'Профілі Intune SCEP та Jamf вбудовують незмінний `IntuneDeviceId` або `UDID` у поле `Subject Alternative Name` (`SAN`) клієнтського сертифіката `EAP-TLS`. ISE витягує цей GUID через `Certificate Authentication Profile` і запитує MDM API безпосередньо за Device GUID — повністю відв\'язуючи перевірку відповідності від фізичних мережевих карт і рандомізації MAC.',
        },
        {
          q: 'Чому співробітник може виправити BitLocker або встановити оновлення ОС у Microsoft Intune, але ще 15–60 хвилин після цього лишатися в карантині NonCompliant в ISE?',
          a: 'Intune оцінює відповідність асинхронно за циклом чекіну MDM, а не миттєво в момент підключення кабелю, і ISE кешує результати MDM API відповідно до налаштованого TTL опитування. Доки користувач не натисне "Check Compliance" у Company Portal (і/або ISE не запустить запит на вимогу через CoA порталу виправлення), застарілий кеш утримуватиме карантин.',
        },
        {
          q: 'Які критичні напрямки має дозволяти ISE MDM Remediation dACL перед перенаправленням NonCompliant вузла Windows або macOS на портал самовиправлення?',
          a: 'Виправляючий `dACL` повинен пропускати DHCP, DNS, ISE PSN `:8443`, внутрішні вузли PKI CRL/AIA, а також вихідний HTTPS-проксі або хмарні адреси Microsoft Entra/Intune (`login.microsoftonline.com`, `*.manage.microsoft.com`, APNs для macOS/iOS чи Jamf Cloud), щоб пристрій реально зміг передати виправлений стан назад у MDM.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: кореляція SAN GUID сертифіката EAP-TLS із відповідністю External MDM',
        objectives: [
          'Перевірити витяг `SAN` GUID у профілі `Certificate Authentication Profile` в ISE при симуляції зміни MAC на спільній док-станції.',
          'Підтвердити доступність виправляючого `dACL` при `MDM:NonCompliant` і повторну оцінку через CoA.'
        ],
        steps: [
          'Налаштуйте тестовий SCEP-профіль Intune/Jamf із вбудованим `URI=IntuneDeviceId://<UUID>` (або тестовим сертифікатом у лабораторії) і прив\'яжіть `CAP_INTUNE_GUID` в ISE.',
          'Автентифікуйте пристрій через два різні фізичні MAC (Wi-Fi проти USB-C NIC) і перевірте, що ISE Live Logs визначають ідентичний `DeviceGUID`.',
          'Переключіть статус відповідності на `NonCompliant` у тестовому MDM/стенді, виконайте повторну автентифікацію та переконайтеся, що `DACL_MDM_REMEDIATE` блокує корпоративні цілі RFC 1918, дозволяючи оновлення через портал.'
        ]
      }
    },
    {
      title: 'Integracja zewnętrznych MDM (Microsoft Intune i Jamf Pro): mapowanie Device GUID, bramki Graph API oraz opóźnienie zgodności',
      designBrief:
        'Uzależnij korporacyjny dostęp 802.1X od bieżących atrybutów zgodności Microsoft Intune i Jamf Pro (`Compliant`, `Encryption`, `OSVersion`), eliminując niezgodności adresów MAC na stacjach dokujących USB-C poprzez korelację Device-GUID w polu X.509 `SAN` certyfikatów SCEP oraz odporne buforowanie Graph API.',
      overview:
        'Wiele przedsiębiorstw zastępuje ciężkie agenty NAC Posture na laptopach i urządzeniach mobilnych bezpośrednią integracją Cisco ISE 3.4 z platformą Unified Endpoint Management (UEM/MDM) — Microsoft Intune przez Microsoft Graph API lub Jamf Pro przez REST/Classic API. Podczas uwierzytelniania 802.1X `EAP-TLS` ISE sprawdza `MDM:DeviceComplianceStatus == Compliant` oraz `MDM:DiskEncryptionStatus == true` przed nadaniem firmowych SGT lub dACL. W środowiskach produkcyjnych zapytania do Intune po bezprzewodowym albo przewodowym adresie MAC często jednak zawodzą, gdy pracownicy podłączają się do współdzielonych stacji dokujących USB-C lub włączają Private Wi-Fi MAC randomization. Niezawodne rozwiązanie wymaga zakodowania niezmiennego identyfikatora **Intune Device ID / Jamf UDID (`GUID`)** w polu Subject Alternative Name (`SAN`) certyfikatu SCEP, dostrojenia interwałów odpytywania MDM pod limity Graph API oraz izolowania stacji `NonCompliant` z przekierowaniem do Intune Company Portal / Jamf Self Service.',
      keyConcepts: [
        {
          term: 'Korelacja Device-GUID w `SAN` certyfikatu SCEP (`Intune` / `Jamf`)',
          detail:
            'Profile SCEP w Intune (`RFC 8894`) osadzają `URI=IntuneDeviceId://{{DeviceId}}` lub `CN={{AAD_Device_ID}}` (a Jamf umieszcza `$UDID` w `SAN`) wewnątrz wystawianego certyfikatu `EAP-TLS`. Konfiguracja `Certificate Authentication Profile` + `External MDM Server` (`Use Device GUID` / `Identity from Certificate`) w ISE pozwala odpytywać Intune/Jamf po niezmiennym GUID — działając bezbłędnie przez Wi-Fi, wbudowaną kartę NIC i współdzielone stacje dokujące USB-C!'
        },
        {
          term: 'Rejestracja aplikacji Entra ID dla Microsoft Intune i integracja Graph API',
          detail:
            'ISE 3.4 łączy się z Microsoft Entra ID / Intune przez OAuth 2.0 Client Credentials (`Tenant ID`, `Application/Client ID`, `Client Secret` lub certyfikat) z uprawnieniami `DeviceManagementManagedDevices.Read.All` i `DeviceManagementConfiguration.Read.All`. ISE buforuje inwentarz urządzeń zgodnie z cyklem (`MDM Polling Interval`, np. 15–60 min) i wykonuje zapytania API na żądanie dla nieznanych identyfikatorów GUID.'
        },
        {
          term: 'Opóźnienie zgodności MDM vs Posture w czasie rzeczywistym',
          detail:
            'W przeciwieństwie do Secure Client ISE Posture (który bada lokalny rejestr i usługi w 5 sekund po podniesieniu łącza), interwały meldowania Intune i Jamf wynoszą od 15 minut do 8 godzin. Pracownik, który właśnie włączył FileVault lub zaktualizował macOS, naprawił już stację lokalnie, lecz pozostanie `NonCompliant` w ISE, dopóki agent MDM nie zaraportuje stanu do chmury ORAZ ISE nie odświeży bufora MDM API bądź nie otrzyma interaktywnego żądania z portalu MDM Remediation.'
        },
        {
          term: 'Jamf Pro Classic vs Modern API oraz profil macOS `EAP-TLS`',
          detail:
            'Jamf Pro integruje się z ISE za pomocą konta API (`Read Mobile Devices`, `Read Computers`, `Read Smart Groups`). Na macOS/iOS Jamf wdraża zarówno profil certyfikatu SCEP/AD CS, jak i profil Wi-Fi/Ethernet `802.1X System Mode` + `LoginWindow`, dzięki czemu stacje uwierzytelniają się już na ekranie logowania OS przed zalogowaniem użytkownika.'
        },
        {
          term: 'MDM Remediation dACL oraz przepływ portalu (`Unregistered` vs `NonCompliant`)',
          detail:
            'ISE rozróżnia `MDM:DeviceRegisterStatus = Unregistered` (kieruje do Intune Company Portal / rejestracji Jamf przez CWA) od `MDM:DeviceComplianceStatus = NonCompliant` (przypisuje `DACL_MDM_REMEDIATE` zezwalający na FQDN meldowania Entra/Intune/APNs/Jamf Cloud oraz portal naprawy, aby laptop zsynchronizował swój stan i wymusił ponowną weryfikację!).'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Starsi architekci projektują trzy rozłączne ścieżki podczas 802.1X `EAP-TLS`: (1) Ważny certyfikat + `MDM:Compliant == true` -> pełny firmowy `SGT`/`dACL`; (2) Ważny certyfikat + `MDM:NonCompliant` -> `dACL` naprawczy + portal kierujący do Company Portal -> "Check Status"; (3) Ważny certyfikat + `MDM API Unreachable` -> deterministyczna polityka awaryjna! Nigdy nie kieruj błędu `MDM API timeout` wprost do twardej kwarantanny bez sprawdzenia, czy nie występuje awaria chmury Entra/Intune lub internetowego proxy na węzłach PSN.',
        'Wymagania wstępne: Otwórz wychodzący ruch HTTPS (`TCP/443`) przez proxy/zaporę z **ISE PAN i PSN** do `login.microsoftonline.com`, `graph.microsoft.com` oraz `*.manage.microsoft.com` (lub URL Jamf Cloud); upewnij się, że profil SCEP w Intune zapisuje `URI:IntuneDeviceId://{{DeviceId}}` (lub `AzureADDeviceId`) w X.509 `SAN`; utrzymuj dokładny `NTP` na wszystkich węzłach ISE (tokeny OAuth JWT odrzucają rozjazd >5 min) oraz jawnie określ reguły fail-open vs fail-closed dla `External MDM`.',
        'Ograniczenia platformy: Microsoft Graph API nakłada limity wywołań per dzierżawa i aplikacja (`HTTP 429 Too Many Requests`); zbyt agresywne odpytywanie MDM w ISE (np. co 1–5 minut) przy flocie 80 000 urządzeń wywołuje dławienie Graph API i przerywane błędy odpytań MDM na PSN. Ponadto współdzielone huby USB-C bez funkcji MAC pass-through nadpisują `Calling-Station-Id` w RADIUS — co czyni ekstrakcję `SAN` GUID z X.509 absolutnie niezbędną.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie usuwaj ani nie rotuj sekretu klienta Entra ID (`Application Secret`) używanego przez ISE External MDM bez jego wcześniejszej rotacji w `Administration > Network Resources > External MDM` w ISE PRZED wygaśnięciem — wygasły sekret Entra sprawia, że 100% zapytań MDM zwraca `Unregistered`/`Error`, co grozi odcięciem całej zgodnej floty laptopów w razie braku zabezpieczenia przed awarią API!',
        'Deterministyczne wycofanie (Rollback): Jeśli skok dławienia Graph API, wygasły sekret Entra lub błędna polityka zgodności Intune uderzają w lokalizacje, tymczasowo omiń warunek `MDM:DeviceComplianceStatus` w firmowej regule autoryzacji `EAP-TLS` (polegając na `Valid Enterprise EAP-TLS Certificate + AD Machine/User` przy równoległym alercie do SOC), a następnie przywróć bramkę MDM, gdy status Graph API wróci do `Connected`.'
      ],
      cliTitles: [
        'Catalyst 9300: dACL naprawczy MDM przed dostępem oraz integracja IBNS 2.0',
        'Weryfikacja sesji przełącznika i korelacji SAN GUID certyfikatu + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Mimo podłączenia przez współdzieloną stację USB-C NIC (`00e0.4c68.1109`) ISE wyodrębnia `IntuneDeviceId://9e4a120b-...` z pola `SAN` certyfikatu `EAP-TLS`, odpytuje Microsoft Graph API po `GUID`, potwierdza `MDM:DeviceComplianceStatus = Compliant` i nadaje `SGT 10 (CORP_COMPLIANT)`.',
      comparisonTable: {
        title: 'Bramka zgodności MDM vs Cisco Secure Client ISE Posture',
        headers: ['Wymiar', 'Zewnętrzna bramka MDM (Intune / Jamf)', 'Cisco Secure Client ISE Posture'],
        rows: [
          ['Wymagany agent na stacji', 'Brak poza istniejącym Intune/Jamf MDM', 'Wymaga Secure Client + moduł ISE Posture'],
          ['Świeżość oceny zgodności', 'Z opóźnieniem (15 min – godziny cyklu MDM)', 'Czas rzeczywisty (sekundy po link-up / zmianie stanu)'],
          ['Odporność na MAC stacji dokujących', 'Wysoka przy zapytaniu po SCEP `SAN` Device GUID', 'Wrodzona (agent koreluje lokalny sessionId)'],
          ['Zależność od chmury / API', 'Wymaga wychodzącego HTTPS do Graph API / Jamf', '100% lokalna ewaluacja na własnych węzłach PSN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Laptopy Windows/macOS zapisane w Intune przechodzą `EAP-TLS` bez problemu na Wi-Fi, lecz trafiają do `MDM_Unregistered` po wpięciu do biurkowych stacji dokujących USB-C',
          causes: [
            'Szablon Intune SCEP pominął `{{DeviceId}}` / `{{AAD_Device_ID}}` w `SAN`, zmuszając ISE do odpytania Intune po adresie MAC `Calling-Station-Id` — który należy do adaptera USB-C zamiast zarejestrowanego MAC Wi-Fi laptopa.'
          ],
          resolution: [
            'Zaktualizuj profil Intune SCEP, dodając `URI = IntuneDeviceId://{{DeviceId}}` w `SAN`, skonfiguruj w ISE `Certificate Authentication Profile` pobieranie `SAN` URI/GUID oraz włącz `Use Device GUID` w ustawieniach `External MDM` ISE.'
          ]
        },
        {
          symptom:
            'ISE Live Logs zgłaszają jednocześnie `MDM Server Connection Error` lub `401/429` dla wszystkich stacji z Intune',
          causes: [
            'Wygasł Application Client Secret w Entra ID, zegar NTP rozjechał się o >5 minut (psując walidację tokena OAuth) lub zbyt częste odpytywanie wywołało limity `429` w Microsoft Graph API.'
          ],
          resolution: [
            'Zweryfikuj synchronizację NTP na PAN i PSN (`show ntp`), zrotuj Entra Client Secret lub przejdź na uwierzytelnianie certyfikatem w Entra oraz wydłuż pełne odpytywanie MDM do 60 minut przy użyciu zapytań na żądanie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zarządzane przez Intune laptopy wpinane do współdzielonych stacji dokujących Ethernet USB-C masowo oblewają kontrole MDM w ISE, gdy ISE odpytuje Intune po adresie MAC z Calling-Station-Id?',
          a: 'Intune rejestruje zazwyczaj wyłącznie wbudowane adresy MAC karty Wi-Fi oraz pokładowego portu Ethernet samego laptopa. Współdzielone huby biurkowe USB-C przekazują własny sprzętowy MAC stacji w `Calling-Station-Id`, jeśli nie działa BIOS MAC pass-through, przez co wyszukiwanie po MAC w Graph API zwraca status `Unregistered`.',
        },
        {
          q: 'W jaki sposób atrybuty SAN certyfikatu SCEP (takie jak Intune Device ID lub Jamf UDID) w połączeniu z ISE Certificate Authentication Profiles eliminują błędy wyszukiwania MDM opartego na MAC?',
          a: 'Profile Intune SCEP oraz Jamf osadzają niezmienny `IntuneDeviceId` lub `UDID` w polu `Subject Alternative Name` (`SAN`) certyfikatu klienta `EAP-TLS`. ISE odczytuje ten GUID za pomocą `Certificate Authentication Profile` i odpytuje MDM API bezpośrednio po Device GUID — odłączając ocenę zgodności od fizycznych kart sieciowych i randomizacji adresów MAC.',
        },
        {
          q: 'Dlaczego pracownik może naprawić szyfrowanie BitLocker lub aktualizacje systemu w Microsoft Intune, a mimo to pozostawać w kwarantannie NonCompliant w ISE przez kolejne 15–60 minut?',
          a: 'Intune wylicza zgodność asynchronicznie w cyklu meldowania agenta MDM, a nie natychmiast przy podłączeniu kabla, natomiast ISE buforuje odpowiedzi MDM API przez skonfigurowany TTL odpytywania. Dopóki użytkownik nie kliknie "Check Compliance" w Company Portal (lub ISE nie wymusi zapytania na żądanie przez CoA portalu naprawczego), nieaktualny wpis w buforze podtrzymuje kwarantannę.',
        },
        {
          q: 'Jakie kluczowe cele musi przepuszczać lista ISE MDM Remediation dACL przed przekierowaniem stacji Windows lub macOS ze statusem NonCompliant do portalu samonaprawy?',
          a: 'Lista naprawcza `dACL` musi przepuszczać DHCP, DNS, port `:8443` węzłów ISE PSN, wewnętrzne punkty CRL/AIA PKI oraz wychodzący proxy HTTPS lub adresy chmurowe Microsoft Entra/Intune (`login.microsoftonline.com`, `*.manage.microsoft.com`, APNs dla macOS/iOS bądź Jamf Cloud), aby stacja mogła zaraportować naprawiony stan z powrotem do MDM.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: korelacja SAN GUID certyfikatu EAP-TLS ze zgodnością External MDM',
        objectives: [
          'Zweryfikować wyodrębnianie `SAN` GUID w `Certificate Authentication Profile` ISE przy symulowanej zmianie MAC na współdzielonej stacji dokującej.',
          'Przetestować osiągalność `dACL` naprawczego przy `MDM:NonCompliant` i ponowną ocenę przez CoA.'
        ],
        steps: [
          'Skonfiguruj testowy profil SCEP Intune/Jamf osadzający `URI=IntuneDeviceId://<UUID>` (lub certyfikat laboratoryjny) i powiąż `CAP_INTUNE_GUID` w ISE.',
          'Uwierzytelnij stację za pomocą dwóch różnych fizycznych adresów MAC (Wi-Fi vs USB-C NIC) i potwierdź w ISE Live Logs dopasowanie identycznego `DeviceGUID`.',
          'Przełącz status zgodności na `NonCompliant` w testowym MDM, wyzwól ponowne uwierzytelnienie i sprawdź, czy `DACL_MDM_REMEDIATE` blokuje firmowe podsieci RFC 1918, pozwalając na odświeżenie statusu w portalu.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. ise-cwa-posture-coa-hairpin-triage
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-cwa-posture-coa-hairpin-triage',
    {
      title: 'Тріаж збоїв CWA, Posture та CoA Hairpin: інверсія ACL, асиметрія фаєрволу, належність сесій WLC та пастки Port-Bounce',
      designBrief:
        'Проводьте детерміновану діагностику L2–L7 для циклів CWA, BYOD та Posture на Catalyst 9300, C9800 WLC і фаєрволах, ізолюючи інверсію redirect-ACL, асиметрію UDP/1700 CoA, розбіжності `Audit-Session-ID` і розділення володіння сесією у FlexConnect.',
      overview:
        'Коли Captive Portal, BYOD або Posture CoA відмовляють у багатомайданчикових бойових мережах, інженери нерідко марнують години на перезавантаження комутаторів чи випадкове редагування правил ISE Policy замість локалізації зламаної площини: L2/L3 перехоплення (`url-redirect-acl`), рендерингу DNS/TLS порталу, належності сесії на PSN чи асинхронної доставки `CoA` (`UDP/1700`). Складні корпоративні траси створюють підступні пастки hairpin: міграція зі старих контролерів AireOS WLC інвертує логіку `permit`/`deny` у `url-redirect-acl` під IOS-XE, встановлення L4-балансувальника або stateful-фаєрволу між PSN і комутаторами спричиняє відкидання `CoA` через незбіг вихідної IP-адреси, а використання Catalyst 9800 **FlexConnect Local Switching** без узгодження central-auth/local-split спрямовує проби виявлення Posture у локальні шлюзи філій, що не бачать стану перехоплення C9800.',
      keyConcepts: [
        {
          term: 'Семантика Redirect ACL в IOS-XE проти застарілого AireOS (`deny` проти `permit`)',
          detail:
            'Старі контролери AireOS WLC трактували `deny` як "перенаправляти", а `permit` як "пропускати без перенаправлення". Сучасний IOS-XE (`Catalyst 9300` і `Catalyst 9800`) розвернув цю логіку відповідно до стандартних IOS ACL: `deny` = **обхід перенаправлення** (DNS, DHCP, IP вузлів PSN), `permit` = **перехоплення та перенаправлення**. Сліпе перенесення redirect ACL із AireOS на C9800 перенаправляє ЛИШЕ трафік DNS/ISE, пропускаючи весь веб-браузинг напряму в інтернет!'
        },
        {
          term: 'Асиметрія CoA (`UDP/1700`) на фаєрволі та пастка VIP Hairpin',
          detail:
            'RADIUS `Access-Request` проходить шлях `Switch Loopback0 -> F5 VIP -> PSN-1`, створюючи stateful-сесію NAT/фаєрволу, прив\'язану до IP VIP. Пізніше, після завершення Guest/Posture, `PSN-1` ініціює `CoA` (`UDP/1700`) зі своєї **фізичної IP-адреси інтерфейсу** прямо на `Switch Loopback0`. Stateful NGFW відкидають несподіваний вхідний UDP-пакет, або комутатор відповідає `CoA NAK (Invalid Source/Key)`, якщо `aaa server radius dynamic-author` не довіряє кожній фізичній IP PSN і фаєрволи явно не дозволяють `PSNs -> Switch Loopbacks UDP/1700`.'
        },
        {
          term: 'Пастка FlexConnect Local Switching для CWA та Posture Hairpin',
          detail:
            'На точці доступу C9800 FlexConnect у режимі Local Switching (`central-auth` + `local-switching`) RADIUS/CoA проходять через C9800 WLC, тоді як дані користувача комутуються локально на філіальному комутаторі в локальний VLAN. Сама AP FlexConnect виконує перехоплення `url-redirect-acl` локально; якщо `ACL_CWA_REDIRECT` було надіслано за іменем з ISE, але не завантажено чисто у FlexConnect Policy Profile, або локальні фаєрволи філії блокують `:8443`/`:8905` до віддаленого PSN у ЦОД, перенаправлення чи виявлення Secure Client мовчки зависає.'
        },
        {
          term: 'Декодування причин `CoA NAK` (`Session Not Found` проти `Invalid Authenticator`)',
          detail:
            'Перегляд `show aaa dynamic-author statistics` ізолює причину відмови CoA за 10 секунд: `Auth Failed / Invalid Key` доводить розбіжність спільного секрету або відсутність IP PSN у `dynamic-author`; `Session Not Found` свідчить, що клієнт переключився в роумінгу на інший WLC/комутатор або розійшовся `Audit-Session-ID` (формат `Calling-Station-Id`); нульове значення `CoA Requests Received` доводить, що проміжний фаєрвол або асиметрична маршрутизація відкинули `UDP/1700` до прибуття на комутатор.'
        },
        {
          term: 'Ризики `CoA-Port-Bounce` на ланцюгах із IP-телефонами та Multi-Domain портах',
          detail:
            'Виклик `CoA-Port-Bounce` на порту, де одночасно сидять IP-телефон і ПК, обриває фізичний носій на ~2 секунди — перериваючи активні голосові дзвінки і змушуючи телефон перезавантажувати PoE/LLDP-узгодження. Використовуйте `CoA-Reauth` з оновленням `dACL`/`SGT` в одному VLAN на користувацьких портах і залишайте `Port-Bounce` суто для виділених одноклієнтських переходів VLAN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Розбирайте будь-який збій CWA/Posture hairpin суворо в чотири послідовні контрольні точки: (1) **Стан перенаправлення комутатора/WLC**: перевірте, що `show access-session` показує точну назву `url-redirect-acl` та URL `url-redirect` із чинним `Audit-Session-ID`; (2) **Пре-автентифікаційна досяжність**: протестуйте DNS, DHCP і `TCP/8443`+`8905` із підмережі клієнта в обхід `url-redirect-acl`; (3) **Кореляція сесії порталу**: переконайтеся в ISE Live Logs, що Portal Authentication Success прив\'язаний до того самого `Audit-Session-ID`; (4) **Зворотний шлях CoA**: перевірте, що `show aaa dynamic-author statistics` збільшує `CoA ACK`, а не `0` пакетів або `NAK`.',
        'Передумови: Стандартизуйте `ip radius source-interface Loopback0` (або виділений керівний VRF SVI) на всіх комутаторах Catalyst, перелічіть КОЖНУ фізичну IP вузла PSN у `aaa server radius dynamic-author`, відкрийте двосторонній `UDP/1700` на фаєрволах філій/ЦОД між підмережами PSN і Loopback-адресами NAD та переконайтеся у посимвольному збігу імен `ACL_CWA_REDIRECT` / `ACL_POSTURE_REDIRECT` із профілями ISE.',
        'Платформні обмеження: Точки доступу Catalyst 9800 FlexConnect підтримують локальний `url-redirect-acl` у межах локальних лімітів ACL на AP (тримайте ACL компактними без широкого вкладення `object-group`); програмне HTTP-перехоплення на Catalyst 9300 відкидає або тротлить надмірні одночасні перенаправлення TCP/443 під `CoPP` (`system-cpp-police-forus`) під час масових штормів у лобі, якщо початковий запуск CNA не перехоплюється через прості HTTP-проби.',
        'Попередження про операційні ризики: НІКОЛИ не вирішуйте `CoA NAK (Unknown Client)` за L4-балансувальником сліпим увімкненням `SNAT` на CoA-трафіку без збереження ідентичності NAD, і НІКОЛИ не перемикайте глобально `Profiling CoA` на `Port Bounce` для маскування проблеми з орендою DHCP — це розриває живі VoIP-дзвінки та multi-domain док-станції по всій будівлі.',
        'Детермінований відкат: Якщо щойно розгорнутий `url-redirect-acl` або політика `FlexConnect` ламає онбординг гостей/Posture у філії, відкотіть профіль авторизації в ISE Policy Set зі зламаного `CWA`/`Posture` профілю на перевірений профіль `Permit` / `Guest-Internet-Static` і виконайте `clear access-session` на проблемних тестових портах під час трасування `UDP/1700` та збігів `ACL`.'
      ],
      cliTitles: [
        'Catalyst 9300 / C9800: довіра CoA до всіх PSN та діагностичні команди Hairpin',
        'Статистика CoA та докази першопричини Hairpin + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show aaa dynamic-author statistics` миттєво відділяє скидання на фаєрволі (`CoA Requests Received: 0`) від недовіреного IP/ключа PSN (`CoA NAKs Sent: 14`), а додавання кожного фізичного IP PSN до `aaa server radius dynamic-author` відновлює `CoA ACKs Sent` і завершує перехід на порталі.',
      comparisonTable: {
        title: 'Симптоми збоїв CWA / Posture Hairpin та точне виправлення',
        headers: ['Спостережуваний симптом', 'Зламана площина / компонент', 'Точна сигнатура CLI / журналу', 'Детерміноване виправлення'],
        rows: [
          ['Браузер крутиться; портал не вантажиться', 'Інвертований `url-redirect-acl` на IOS-XE', 'Стиль AireOS `permit ip any host PSN` редиректить PSN!', 'Замініть рядки PSN/DNS/DHCP на `deny` перед `permit tcp www`'],
          ['Портал показує Success, але зациклюється', 'CoA UDP/1700 заблоковано або відхилено NAK', '`CoA Requests Received: 0` або `CoA NAKs > 0`', 'Відкрийте UDP/1700 PSN->NAD і додайте всі PSN у `dynamic-author`'],
          ['Портал працює по IP, падає по FQDN', 'DNS / Split-Horizon / TLS SAN', '`ERR_NAME_NOT_RESOLVED` або TLS-стоп HSTS', 'Виправте Split-DNS + прив\'яжіть Public CA `SAN` до ролі `Portal`'],
          ['Клієнт FlexConnect зависає на Posture', 'Local switching проти AP ACL / шлях шлюзу', 'Проба клієнта не доходить до WLC/PSN `:8905`', 'Доставте `PRA` у профіль FlexConnect + відкрийте `:8443/:8905` з філії']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після міграції філіального WLAN зі старого контролера AireOS 5520 на Catalyst 9800 Guest CWA пускає неавтентифікованих користувачів в інтернет, блокуючи сам портал ISE',
          causes: [
            'Інженер буквально скопіював redirect ACL із AireOS (`permit ip any host PSN` / `deny tcp any any eq www`), що в IOS-XE перенаправляє трафік ДО самого PSN і пропускає весь звичайний веб-трафік!'
          ],
          resolution: [
            'Інвертуйте `url-redirect-acl` у синтаксис IOS-XE: `deny` для DNS, DHCP і кожного IP PSN; `permit` для TCP/80 (`www`) і `443`; та перевірте, що супутній пре-автентифікаційний `dACL` блокує корпоративні RFC 1918 та не-портальні адреси інтернету.'
          ]
        },
        {
          symptom:
            'CoA від ISE працює чисто в головному кампусі, але падає (`0` отриманих пакетів CoA) на всіх 49 віддалених філіальних комутаторах через WAN',
          causes: [
            'Філіальні комутатори звертаються до ISE PSN через F5 VIP по SD-WAN/MPLS, тоді як PSN надсилають CoA (`UDP/1700`) напряму з інтерфейсних IP вузлів PSN — викликаючи відкидання несподіваного зворотного UDP на stateful-фаєрволі периметра ЦОД.'
          ],
          resolution: [
            'Додайте явні правила фаєрволу для `реальні IP ISE PSN -> Loopback усіх NAD UDP/1700` (та зворотних відповідей), АБО приберіть зайвий ADC VIP на користь нативного `aaa group server radius` IOS-XE із прямими IP вузлів PSN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пристрій бачить "Success" у браузері після гостьового або Posture-порталу ISE, але на наступній сторінці миттєво знову отримує портал, тоді як show aaa dynamic-author statistics на Catalyst показує CoANAK?',
          a: '`CoA NAK` доводить, що пакет `UDP/1700` фізично дійшов до комутатора чи WLC, але NAD відхилив його — зазвичай через невідповідність спільного секрету CoA, відсутність вихідного IP PSN у `aaa server radius dynamic-author` (типово за LB VIP) або через роумінг/тайм-аут клієнта, коли `Audit-Session-ID` повертає `Session Not Found`.',
        },
        {
          q: 'Як у телеметрії CLI Catalyst 9300 / C9800 відрізнити асиметричне блокування CoA UDP/1700 на фаєрволі від незбігу спільного секрету чи застарілого Audit-Session-ID?',
          a: 'Перевірте `show aaa dynamic-author statistics`: якщо `CoA Requests Received` залишається `0`, тоді як ISE Live Logs фіксують `CoA Timeout`, фаєрвол або маршрутизація відкинули `UDP/1700` на шляху. Якщо ж `CoA Requests Received` зростає разом із `CoA NAKs Sent`, пакет прибув — перевірте `debug aaa coa` або статистику RADIUS, щоб відділити невірний shared-secret/authenticator від невідомого ID сесії.',
        },
        {
          q: 'Чому Cisco Secure Client ISE Posture може мовчки зависати за точкою доступу C9800 FlexConnect Local Switching, навіть коли перенаправлення Central Web Auth працює справно?',
          a: 'У режимі FlexConnect Local Switching точка доступу перехоплює HTTP локально, а площина даних користувача оминає центральний WLC. Якщо `Posture Redirect ACL` (`PRA`) не потрапив до профілю FlexConnect Policy Profile або локальні правила NAT/фаєрволу філії блокують проби налаштування `:8905` / `:8443` від Secure Client до центрального PSN, CWA вебавторизація проходить, а виявлення Posture зупиняється.',
        },
        {
          q: 'Яка точна зміна поведінки відбувається, коли інженер додає permit ip any any у кінець url-redirect-acl на Catalyst 9800/9300 замість обмеження перехоплення лише HTTP/HTTPS?',
          a: 'Оскільки `permit` в `url-redirect-acl` під IOS-XE запускає перехоплення, рядок `permit ip any any` заганяє не-HTTP протоколи — включно з ICMP, NTP, DNS-відповідями або зворотними пакетами порталу за відсутності `deny PSN` — у програмний рушій перехоплення web-auth, перевантажуючи CPU і ламаючи фонові перевірки зв\'язку ОС.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: діагностика та виправлення інверсії Redirect ACL і асиметричних втрат CoA',
        objectives: [
          'Спостерігати `CoA Requests Received: 0` проти `CoA NAKs Sent` у `show aaa dynamic-author statistics`.',
          'Виправити інвертований redirect ACL у стилі AireOS на IOS-XE.'
        ],
        steps: [
          'Застосуйте навмисно інвертований `ACL_CWA_REDIRECT` (`permit` на IP PSN, `deny` на `www`) і переконайтеся, що браузерний трафік обходить портал.',
          'Поверніть коректний `deny` на DNS/DHCP/PSN + `permit` на `www`, потім приберіть вторинний IP PSN із `aaa server radius dynamic-author` та зафіксуйте `CoA NAK` після завершення порталу.',
          'Додайте IP PSN до `dynamic-author`, повторіть тест і підтвердьте чистий приріст лічильника `CoA ACKs Sent`.'
        ]
      }
    },
    {
      title: 'Diagnostyka awarii pętli CWA, Posture i CoA: inwersja ACL, asymetria zapory, własność sesji WLC i pułapki Port-Bounce',
      designBrief:
        'Przeprowadzaj deterministyczną diagnostykę L2–L7 dla pętli CWA, BYOD oraz Posture na Catalyst 9300, C9800 WLC i zaporach poprzez izolowanie inwersji redirect-ACL, asymetrii UDP/1700 CoA, rozbieżności `Audit-Session-ID` i podziału własności sesji w FlexConnect.',
      overview:
        'Gdy Captive Portal, BYOD albo Posture CoA zawodzą w wielooddziałowych sieciach produkcyjnych, inżynierowie często marnują godziny na restarty przełączników czy losowe poprawki reguł ISE Policy zamiast odizolować uszkodzoną płaszczyznę: przechwytywanie L2/L3 (`url-redirect-acl`), renderowanie DNS/TLS portalu, własność sesji na PSN czy asynchroniczne dostarczanie `CoA` (`UDP/1700`). Złożone ścieżki korporacyjne skrywają podstępne pułapki pętli powrotnych (hairpin): migracja ze starszych kontrolerów AireOS WLC odwraca logikę `permit`/`deny` w `url-redirect-acl` na IOS-XE, umieszczenie load balancera L4 lub zapory stanowej między PSN i przełącznikami powoduje odrzucanie `CoA` z powodu innego źródłowego IP, a tryb Catalyst 9800 **FlexConnect Local Switching** bez spójnego rozdziału central-auth/local-split kieruje sondy odkrywania Posture do lokalnych bram oddziałowych bez stanu przechwytywania C9800.',
      keyConcepts: [
        {
          term: 'Semantyka Redirect ACL w IOS-XE vs starszy AireOS (`deny` vs `permit`)',
          detail:
            'Starsze kontrolery AireOS WLC traktowały `deny` jako „przekieruj", a `permit` jako „przepuść bez przekierowania". Nowoczesny IOS-XE (`Catalyst 9300` i `Catalyst 9800`) odwraca tę logikę zgodnie ze standardowymi ACL IOS: `deny` = **pomiń przekierowanie** (DNS, DHCP, IP węzłów PSN), `permit` = **przechwyć i przekieruj**. Ślepa migracja redirect ACL z AireOS na C9800 przekierowuje WYŁĄCZNIE ruch DNS/ISE, przepuszczając cały ruch WWW wprost do Internetu!'
        },
        {
          term: 'Asymetria CoA (`UDP/1700`) na zaporze oraz pułapka VIP Hairpin',
          detail:
            'Pakiet RADIUS `Access-Request` wędruje ścieżką `Switch Loopback0 -> F5 VIP -> PSN-1`, tworząc stanową sesję NAT/zapory przypiętą do IP VIP. Później, po przejściu Guest/Posture, `PSN-1` wysyła `CoA` (`UDP/1700`) ze swojego **fizycznego adresu IP interfejsu** wprost na `Switch Loopback0`. Zapory stanowe NGFW odrzucają niezainicjowany ruch zwrotny lub przełącznik odsyła `CoA NAK (Invalid Source/Key)`, jeśli `aaa server radius dynamic-author` nie ufa każdemu fizycznemu IP PSN i zapory nie dopuszczają jawnie `PSNs -> Switch Loopbacks UDP/1700`.'
        },
        {
          term: 'Pułapka FlexConnect Local Switching dla CWA i Posture Hairpin',
          detail:
            'Na punkcie dostępowym C9800 FlexConnect w trybie Local Switching (`central-auth` + `local-switching`) ruch RADIUS/CoA idzie przez WLC C9800, podczas gdy dane użytkownika przełączane są lokalnie na przełączniku w oddziale do lokalnego VLAN-u. Sam AP FlexConnect realizuje przechwytywanie `url-redirect-acl` lokalnie; jeśli `ACL_CWA_REDIRECT` został wypchnięty po nazwie z ISE, ale nie dotarł czysto do FlexConnect Policy Profile albo lokalne zapory oddziału blokują `:8443`/`:8905` do odległego PSN w DC, przekierowanie bądź wykrywanie Secure Client zawisa bez komunikatu.'
        },
        {
          term: 'Dekodowanie przyczyn `CoA NAK` (`Session Not Found` vs `Invalid Authenticator`)',
          detail:
            'Analiza `show aaa dynamic-author statistics` izoluje przyczynę błędu CoA w 10 sekund: `Auth Failed / Invalid Key` dowodzi niezgodności klucza współdzielonego lub braku adresu IP PSN w `dynamic-author`; `Session Not Found` wskazuje na roaming klienta do innego WLC/przełącznika albo niezgodność `Audit-Session-ID` (formatowanie `Calling-Station-Id`); zero w `CoA Requests Received` oznacza, że zapora pośrednia albo asymetryczny routing odrzuciły `UDP/1700` przed dotarciem do przełącznika.'
        },
        {
          term: 'Zagrożenia `CoA-Port-Bounce` przy telefonach szeregowych i portach Multi-Domain',
          detail:
            'Wyzwolenie `CoA-Port-Bounce` na porcie obsługującym jednocześnie telefon IP i PC zrywa nośną fizyczną na ok. 2 sekundy — przerywając aktywne rozmowy głosowe i wymuszając restart PoE/LLDP telefonu. Stosuj `CoA-Reauth` z aktualizacją `dACL`/`SGT` w ramach jednego VLAN-u na portach użytkowników, a `Port-Bounce` rezerwuj wyłącznie dla dedykowanych przejść VLAN jednego urządzenia.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Każdą awarię pętli CWA/Posture diagnozuj ściśle w czterech kolejnych krokach: (1) **Stan przekierowania na przełączniku/WLC**: sprawdź, czy `show access-session` pokazuje dokładną nazwę `url-redirect-acl` oraz URL `url-redirect` z poprawnym `Audit-Session-ID`; (2) **Osiągalność przed uwierzytelnieniem**: przetestuj DNS, DHCP i `TCP/8443`+`8905` z podsieci klienta z pominięciem `url-redirect-acl`; (3) **Korelacja sesji portalu**: upewnij się w ISE Live Logs, że Portal Authentication Success wiąże się z tym samym `Audit-Session-ID`; (4) **Ścieżka powrotna CoA**: potwierdź, że `show aaa dynamic-author statistics` inkrementuje `CoA ACK`, zamiast stać na `0` lub zwracać `NAK`.',
        'Wymagania wstępne: Ustandaryzuj `ip radius source-interface Loopback0` (lub dedykowany SVI zarządzania VRF) na wszystkich przełącznikach Catalyst, dodaj KAŻDY fizyczny adres IP PSN w `aaa server radius dynamic-author`, zezwól na dwukierunkowy ruch `UDP/1700` na zaporach oddział/DC między podsieciami PSN i Loopbackami NAD oraz zweryfikuj identyczność znak w znak nazw `ACL_CWA_REDIRECT` / `ACL_POSTURE_REDIRECT` z profilami ISE.',
        'Ograniczenia platformy: Punkty dostępowe Catalyst 9800 FlexConnect obsługują lokalny `url-redirect-acl` w ramach limitów ACL na AP (utrzymuj listy zwięzłe bez rozbudowanego zagnieżdżania `object-group`); programowe przechwytywanie HTTP na Catalyst 9300 odrzuca lub dławi nadmiarowe jednoczesne przekierowania TCP/443 pod `CoPP` (`system-cpp-police-forus`) w czasie masowego napływu gości w recepcji, chyba że inicjalne wywołanie CNA obsługują lekkie sondy otwartego HTTP.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie naprawiaj błędu `CoA NAK (Unknown Client)` za load balancerem L4 przez bezmyślne włączenie `SNAT` dla ruchu CoA bez zachowania tożsamości NAD i NIGDY nie przestawiaj globalnie `Profiling CoA` na `Port Bounce`, by zamaskować problem z dzierżawą DHCP — zrywa to aktywne rozmowy VoIP i stacje multi-domain w całym budynku.',
        'Deterministyczne wycofanie (Rollback): Jeśli nowo wdrożony `url-redirect-acl` lub polityka `FlexConnect` blokuje onboarding gości/Posture w oddziale, cofnij profil autoryzacji w ISE Policy Set z wadliwego profilu `CWA`/`Posture` na sprawdzony profil `Permit` / `Guest-Internet-Static` i wykonaj `clear access-session` na dotkniętych portach testowych, obserwując ruch `UDP/1700` i trafienia w `ACL`.'
      ],
      cliTitles: [
        'Catalyst 9300 / C9800: zaufanie CoA dla wszystkich PSN i polecenia diagnostyki Hairpin',
        'Statystyki CoA oraz dowody przyczyny źródłowej Hairpin + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Polecenie `show aaa dynamic-author statistics` natychmiast odróżnia blokadę na zaporze (`CoA Requests Received: 0`) od niezaufanego adresu IP/klucza PSN (`CoA NAKs Sent: 14`), a dodanie wszystkich fizycznych adresów IP PSN do `aaa server radius dynamic-author` przywraca `CoA ACKs Sent` i domyka przejście portalu.',
      comparisonTable: {
        title: 'Sygnatury awarii pętli CWA / Posture i deterministyczna naprawa',
        headers: ['Obserwowany objaw', 'Uszkodzona warstwa / element', 'Dokładna sygnatura CLI / logu', 'Deterministyczna naprawa'],
        rows: [
          ['Przeglądarka kręci; portal nie ładuje się', 'Odwrócony `url-redirect-acl` w IOS-XE', 'Wpis z AireOS `permit ip any host PSN` przekierowuje PSN!', 'Zmień linie PSN/DNS/DHCP na `deny` przed `permit tcp www`'],
          ['Portal mówi Success, ale zapętla się', 'CoA UDP/1700 zablokowany lub NAK', '`CoA Requests Received: 0` lub `CoA NAKs > 0`', 'Otwórz na zaporze UDP/1700 PSN->NAD i dodaj PSN do `dynamic-author`'],
          ['Portal działa po IP, zawodzi po FQDN', 'DNS / Split-Horizon / TLS SAN', '`ERR_NAME_NOT_RESOLVED` lub blokada TLS HSTS', 'Napraw Split-DNS + podepnij certyfikat Public CA `SAN` do `Portal`'],
          ['Klient FlexConnect zawisa na Posture', 'Local switching vs AP ACL / ścieżka bramy', 'Sonda klienta nie dociera do WLC/PSN `:8905`', 'Wypchnij `PRA` do profilu FlexConnect + otwórz `:8443/:8905` z oddziału']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po migracji oddziałowej sieci WLAN ze starego kontrolera AireOS 5520 na Catalyst 9800 Guest CWA wpuszcza nieuwierzytelnionych użytkowników do Internetu, blokując sam portal ISE',
          causes: [
            'Inżynier skopiował redirect ACL z AireOS dosłownie (`permit ip any host PSN` / `deny tcp any any eq www`), co w IOS-XE przekierowuje ruch DO samego PSN, przepuszczając cały ogólny ruch WWW!'
          ],
          resolution: [
            'Odwróć `url-redirect-acl` na składnię IOS-XE: `deny` dla DNS, DHCP i każdego IP PSN; `permit` dla TCP/80 (`www`) i `443`; oraz zweryfikuj, czy towarzyszący pre-auth `dACL` blokuje korporacyjne zakresy RFC 1918 i docelowe adresy w Internecie poza portalem.'
          ]
        },
        {
          symptom:
            'CoA z ISE działa poprawnie w głównym kampusie, lecz zawodzi (`0` odebranych pakietów CoA) na wszystkich 49 zdalnych przełącznikach oddziałowych za WAN',
          causes: [
            'Przełączniki oddziałowe łączą się z węzłami ISE PSN przez F5 VIP po SD-WAN/MPLS, podczas gdy PSN inicjują CoA (`UDP/1700`) bezpośrednio z fizycznych adresów IP interfejsów — wywołując odrzucenie niespodziewanego ruchu zwrotnego UDP przez zaporę stanową na brzegu DC.'
          ],
          resolution: [
            'Dodaj jawne reguły zapory zezwalające na `rzeczywiste IP ISE PSN -> Loopbacki wszystkich NAD UDP/1700` (oraz ruch zwrotny) ALBO usuń zbędny ADC VIP na rzecz natywnego `aaa group server radius` IOS-XE wskazującego bezpośrednio adresy IP PSN.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego punkt końcowy widzi w przeglądarce "Success" na portalu Guest lub Posture ISE, a przy kolejnym żądaniu strony natychmiast ponownie trafia na portal, podczas gdy show aaa dynamic-author statistics na Catalyst wykazuje CoANAK?',
          a: '`CoA NAK` potwierdza, że pakiet `UDP/1700` fizycznie dotarł do przełącznika lub WLC, lecz NAD go odrzucił — typowo przez niezgodność wspólnego klucza CoA, brak źródłowego IP PSN w `aaa server radius dynamic-author` (częste za LB VIP) lub roaming/wygaśnięcie klienta powodujące `Session Not Found` dla `Audit-Session-ID`.',
        },
        {
          q: 'Jak w telemetrii CLI Catalyst 9300 / C9800 odróżnić asymetryczne wycięcie CoA UDP/1700 przez zaporę od niezgodności klucza współdzielonego lub nieaktualnego Audit-Session-ID?',
          a: 'Sprawdź `show aaa dynamic-author statistics`: jeśli `CoA Requests Received` utrzymuje wartość `0`, podczas gdy ISE Live Logs zgłaszają `CoA Timeout`, zapora lub routing zgubiły `UDP/1700` po drodze. Jeśli `CoA Requests Received` rośnie wraz z `CoA NAKs Sent`, pakiet dotarł — użyj `debug aaa coa` lub statystyk RADIUS, aby odróżnić zły klucz/authenticator od nieznanego ID sesji.',
        },
        {
          q: 'Dlaczego Cisco Secure Client ISE Posture może po cichu zawieszać się za punktem dostępowym C9800 FlexConnect Local Switching, mimo że przekierowania Central Web Auth działają bez zarzutu?',
          a: 'W trybie FlexConnect Local Switching AP przechwytuje HTTP lokalnie, a płaszczyzna danych klienta omija centralny WLC. Jeśli `Posture Redirect ACL` (`PRA`) nie został zmapowany w FlexConnect Policy Profile albo lokalny NAT/zapora oddziału wycinają sondy provisioningu `:8905` / `:8443` Secure Client do centralnego PSN, logowanie CWA działa, lecz odkrywanie Posture utyka.',
        },
        {
          q: 'Jaka dokładnie zmiana zachowania następuje, gdy inżynier dopisze permit ip any any na końcu url-redirect-acl przełącznika Catalyst 9800/9300 zamiast ograniczenia przechwytywania do HTTP/HTTPS?',
          a: 'Ponieważ `permit` w `url-redirect-acl` w IOS-XE uruchamia przekierowanie, wpis `permit ip any any` kieruje protokoły inne niż HTTP — w tym ICMP, NTP, odpowiedzi DNS czy powracający ruch portalu przy braku `deny PSN` — do programowego silnika przechwytywania web-auth, wysycając CPU i psując sondy łączności systemu operacyjnego.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: diagnoza i naprawa inwersji Redirect ACL oraz asymetrycznych strat CoA',
        objectives: [
          'Zaobserwować różnicę między `CoA Requests Received: 0` a `CoA NAKs Sent` w `show aaa dynamic-author statistics`.',
          'Poprawić odwrócony redirect ACL w stylu AireOS na składnię IOS-XE.'
        ],
        steps: [
          'Zastosuj celowo odwrócony `ACL_CWA_REDIRECT` (`permit` dla IP PSN, `deny` dla `www`) i sprawdź, że ruch przeglądarki omija portal.',
          'Przywróć poprawne `deny` dla DNS/DHCP/PSN + `permit` dla `www`, następnie usuń zapasowy IP PSN z `aaa server radius dynamic-author` i zaobserwuj `CoA NAK` po zakończeniu portalu.',
          'Dodaj IP PSN do `dynamic-author`, powtórz test i zweryfikuj czysty przyrost licznika `CoA ACKs Sent`.'
        ]
      }
    }
  );

  // =========================================================================
  // SUBCATEGORY 8: ISE HA FAILURE MATRIX, 50-SITE OT NAC & CLEARPASS MIGRATION
  // =========================================================================

  // -------------------------------------------------------------------------
  // 7. ise-ha-pan-failover-manual-vs-auto
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-ha-pan-failover-manual-vs-auto',
    {
      title: 'Інженерія відмовостійкості ISE PAN: ручне підвищення проти Auto-Failover Witness, кворум Split-Brain та матриця радіусу ураження',
      designBrief:
        'Спроєктуйте високу доступність Cisco ISE 3.4 PAN, порівнявши Manual Promotion та Automatic PAN Failover із вузлом Health-Check Witness на третьому майданчику, визначивши точний радіус ураження PSN/Guest/ERS/pxGrid під час відмови PAN і виконавши безконфліктне повернення PAN.',
      overview:
        'У Cisco ISE 3.3/3.4 вузол Policy Administration Node (PAN) володіє авторитетною базою даних конфігурації Oracle із правами читання/запису та реплікує зміни політик на Secondary PAN і всі Policy Service Nodes (PSN). Оскільки вузли PSN працюють на локально синхронізованих копіях конфігурації лише для читання, падіння Primary PAN НЕ зупиняє автентифікацію 802.1X, MAB або TACACS+ — проте миттєво зупиняє редагування в Admin GUI, схвалення Guest Sponsor, оновлення груп BYOD/Endpoint і виклики автоматизації ERS/OpenAPI до підвищення Secondary PAN. Вибір між **Manual PAN Promotion** та **Automatic PAN Failover** із **Health-Check Witness Node** потребує суворої дисципліни доменів відмов, щоб короткий розрив WAN ніколи не спричинив розщеплення бази даних із двома Primary (split-brain).',
      keyConcepts: [
        {
          term: 'Ручне підвищення PAN проти автоматичного PAN Failover (кворум Witness)',
          detail:
            'Manual Promotion тримає Secondary PAN у режимі очікування лише для читання, доки адміністратор явно не підвищить його — нульовий ризик split-brain, ідеально, коли Primary PAN працює в активному ЦОД і 15-хвилинна заморозка змін конфігурації прийнятна. Automatic PAN Failover поєднує Primary PAN, Secondary PAN і виділений **Health-Check Witness Node** (зазвичай MnT або PSN у 3-му домені відмов): Secondary PAN підвищується лише тоді, коли І Secondary PAN, І Witness підтверджують недосяжність Primary PAN.'
        },
        {
          term: 'Розташування Witness та поведінка при подвійному розриві (Double-Partition)',
          detail:
            'Якщо вузол Health-Check Witness розміщений у тій самій стійці/підмережі DC1, що й Primary PAN, збій живлення або WAN у DC1 одночасно засліплює І Primary PAN, І Witness — не даючи Secondary PAN у DC2 набрати кворум для автопідвищення! Навпаки, якщо Witness у 3-му хмарному/регіональному майданчику втрачає зв\'язок з ОБОМА PAN, жодна сторона не має кворуму і Secondary PAN безпечно відмовляється від підвищення (запобігаючи dual-Primary split-brain).'
        },
        {
          term: 'Радіус ураження при відмові PAN: що виживає, а що зупиняється',
          detail:
            'Поки ОБИДВА Primary і Secondary PAN недоступні (або Primary впав до підвищення): **Виживає безстроково** -> RADIUS 802.1X/MAB/TEAP/EAP-TLS, TACACS+ Device Admin, чинні TrustSec SGACL/dACL, кешований Profiling і CoA від справних PSN. **Негайно відмовляє** -> правки політик в Admin GUI, самореєстрація/підтвердження спонсорів Guest Portal, запис у `Endpoint Identity Group`, випуск сертифікатів BYOD на CA, розміщеному на PAN, та запити `POST`/`PUT`/`DELETE` ERS/OpenAPI.'
        },
        {
          term: 'Приєднання до Active Directory, ліцензування та системні сертифікати для ролей PAN',
          detail:
            'Кожен PSN самостійно підтримує власний машинний обліковий запис у AD і сертифікат `EAP Authentication` — тому AD-автентифікація не залежить від доступності PAN. Водночас синхронізація токенів **ISE Smart Licensing** та керування **Internal CA Root/Sub-CA** вимагають активного Primary PAN; Secondary PAN до підвищення повинен мати ідентичні сертифікати довіри `Admin` / `pxGrid` та перевірену досяжність DNS/NTP до AD і Smart Licensing.'
        },
        {
          term: 'Безконфліктне повернення (PAN Failback) та відновлення реплікації',
          detail:
            'Коли ізольований або збійний колишній Primary PAN відновлюється після того, як Secondary PAN був підвищений і вже обслуговував нові записи Guest/Endpoint/Policy, вузол, що повертається, ПОВИНЕН приєднатися як Secondary PAN (ніколи не повертаючи роль Primary із застарілими змінами БД!), щоб авторитетний Primary провів чисту повну/інкрементальну синхронізацію БД (`Sync Status: In Sync`) перед будь-яким плановим перемиканням назад.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Головні архітектори розділяють **Доступність площини даних автентифікації** (за яку відповідають розподілені PSN) та **Доступність запису площини керування** (якою володіє Primary PAN). Оскільки PSN уже мають повні локальні репліки БД, панічне примусове підвищення Secondary PAN під час 90-секундного збою WAN завдає значно більшої шкоди — створює два записувані PAN (`Split-Brain`), що накопичують конфліктні ID `Endpoint` і `GuestUser`, вимагаючи руйнівного скидання БД і перереєстрації зниженого вузла.',
        'Передумови: Переконайтеся в `Replication Status: In Sync` на кожному вузлі в `Administration > System > Deployment` перед роботами; перевірте, що RTT між Primary PAN, Secondary PAN та Witness вкладається в норми затримок ISE (типово `< 300 ms` через WAN, в ідеалі `< 50 ms` для синхронізації БД PAN); переконайтеся у чистому проходженні TCP-портів `1521` (Oracle DB), `12001` (JGroups/Messaging) і `443` між PAN і Witness; та зніміть свіжу зашифровану резервну копію Configuration + Operational перед тестом відмови.',
        'Платформні обмеження: Cisco ISE підтримує максимум ДВА PAN (1 Primary + 1 Secondary) на кластер — архітектури active-active multi-master для запису PAN не існує. Таймери виявлення авто-переключення (`Health Check` polling + лічильник збоїв) тривають приблизно 3–5 хвилин навмисно, щоб не перемикатися на коротких втратах пакетів; портали Guest та API ERS, що звертаються до FQDN одного PAN замість DNS CNAME/GSLB VIP, після підвищення все одно потребують оновлення DNS або VIP, якщо не автоматизовані перевіркою працездатності VIP (`/ers/config/...` або Admin GUI 443).',
        'Попередження про операційні ризики: НІКОЛИ не запускайте `Manual Promotion`, поки початковий Primary PAN насправді все ще працює в мережі (просто недосяжний із вашого адмін-ноутбука) — ви миттєво створите кластер Dual-Primary split-brain, у якому PSN розділять підпорядкування! Завжди перевіряйте досяжність Primary PAN щонайменше з двох PSN або через консоль OOB перед натисканням Promote.',
        'Детермінований відкат: Якщо Secondary PAN помилково автопідвищився через асиметричний збій Witness, залиште Primary PAN ЛИШЕ на одному вузлі (спершу зупиніть застосунок ISE на застарілому вузлі командою `application stop ise`), перевірте консистентність політик на активному Primary, перереєструйте або відновіть колишній Primary як Secondary (`Register` + очікування `In Sync`) і виконайте планове переключення назад у DC1.'
      ],
      cliTitles: [
        'ISE PAN: стан CLI, діагностика реплікації та аварійне безпечне пониження',
        'Симульований вивід перевірки Auto-Failover ISE PAN та стану Witness'
      ],
      expected:
        'Simulated evidence: Коли `DC1-PPAN-01` падає, вузол Witness на третьому майданчику `ISE-MNT-REG3` утворює кворум `2/3` із `ISE-DC2-SPAN-01` для чистого підвищення Secondary PAN, тоді як усі регіональні PSN продовжують обслуговувати автентифікації 802.1X/MAB/TACACS+ без жодної втрати запитів RADIUS.',
      comparisonTable: {
        title: 'Режими HA для Cisco ISE 3.4 PAN та матриця Split-Brain',
        headers: ['Сценарій / режим', 'Вплив на автентифікацію (PSN)', 'Вплив на Admin/Guest/ERS', 'Ризик Split-Brain і відновлення'],
        rows: [
          ['Manual PAN Failover (DC1 PPAN впав)', 'Нуль втрат (PSN працюють з локального кешу)', 'Пауза до ручного підвищення (5–15 хв)', 'Майже нульовий; адмін спершу перевіряє падіння DC1'],
          ['Auto-Failover + Witness на 3-му майданчику', 'Нуль втрат', 'Відновлюється автоматично за ~3–5 хв', 'Низький; вимагає кворуму Witness + SPAN'],
          ['Auto-Failover (Witness у DC1 разом із PPAN!)', 'Нуль втрат', 'Не може автопереключитися при падінні живлення DC1!', 'Помилка проєктування; Witness падає разом із PPAN'],
          ['Розділення WAN без Witness (примусовий Promote)', 'PSN тримаються доступного PAN', 'Обидва PAN приймають записи!', 'Критичний split-brain; потребує пересинхронізації/перереєстрації БД']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після відновлення WAN-з\'єднання між DC1 і DC2 сторінка `Administration > System > Deployment` показує `Sync Failed`, а гостьові облікові записи, створені в DC2, відсутні в DC1',
          causes: [
            'Під час розділення мережі DC1 і DC2 одночасно працювали як Primary PAN (або колишній PPAN не був понижений до відновлення WAN), що спричинило конфлікти послідовностей Oracle.'
          ],
          resolution: [
            'Визначте, який PAN містить авторитетні останні політики й кінцеві точки, вилучіть із реєстрації розбіжний Secondary PAN, зробіть чисту резервну копію config/operational та заново зареєструйте резервний PAN як Secondary до повного відновлення `In Sync`.'
          ]
        },
        {
          symptom:
            'Automatic PAN Failover увімкнено, Primary PAN у DC1 повністю вимкнений, але Secondary PAN у DC2 залишається Standby навіть через 15 хвилин',
          causes: [
            'Призначений вузол Health-Check Witness був розміщений у тому ж DC1 (або блокувався з DC2 по TCP/443/ICMP/порту Health-Check), через що Secondary PAN не зміг підтвердити кворум.'
          ],
          resolution: [
            'Перенесіть роль Health-Check Witness на вузол MnT/PSN у 3-му майданчику або окремій зоні доступності хмари з незалежною маршрутизацією до ОБОХ PAN у DC1 і DC2 та перевірте статус опитування witness у `deployment.log`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли і Primary PAN, і Secondary PAN стають повністю недосяжними для підприємства на 50 майданчиках, які функції доступу до мережі продовжують штатно працювати на PSN, а які процеси відмовляють миттєво?',
          a: 'Вузли PSN безперервно продовжують виконувати 802.1X `EAP-TLS`/`TEAP`, MAB, TACACS+ Device Admin, чинні політики dACL/TrustSec SGT і локальний RADIUS accounting зі своїх локально реплікованих копій бази Oracle DB. Процеси, що потребують транзакцій читання/запису на PAN — редагування в Admin GUI, схвалення Guest Sponsor, створення нових записів BYOD/Guest і операції запису ERS/OpenAPI — падають одразу до повернення PAN.',
        },
        {
          q: 'Що відбувається в кластері ISE PAN Auto-Failover, якщо виділений вузол Health-Check Witness втрачає зв\'язок з ОБОМА PAN одночасно або розміщений в тому ж домені відмов ЦОД, що й Primary PAN?',
          a: 'Якщо Witness втрачає зв\'язок з ОБОМА PAN (напр., обрив WAN на майданчику Witness), Secondary PAN не отримує підтвердження падіння Primary і безпечно не підвищується, уникаючи split-brain. Якщо ж Witness сидить у тому ж ЦОД, що й Primary PAN, і в DC1 зникає живлення або WAN, ОБИДВА — і Primary, і Witness — зникають одночасно, блокуючи автопідвищення Secondary PAN саме під час тієї катастрофи, для якої воно створювалося.',
        },
        {
          q: 'Чому підвищення Secondary PAN під час розриву WAN може викликати тихі конфлікти записів Guest Portal або ERS API після відновлення каналу WAN, і як безпечно узгодити реплікацію?',
          a: 'Якщо Primary PAN лишався живим по той бік розриву, обидва вузли незалежно генерували записи Endpoint/Guest і зміни політик (`Dual-Primary`). Після відновлення WAN реплікація відхиляє конфліктні послідовності. Безпечне відновлення вимагає обрати один авторитетний PAN, зупинити й дереєструвати розбіжний вузол та заново зареєструвати його як Secondary для отримання повної авторитетної синхронізації.',
        },
        {
          q: 'У чому операційна різниця між відмовою Primary PAN та відмовою Primary MnT при оцінці необхідності аварійного ручного підвищення PAN?',
          a: 'Відмова Primary PAN заморожує зміни політик, Guest і API-записи, залишаючи моніторинг працездатним при живому MnT; підвищення Secondary PAN повертає можливість запису. Відмова Primary MnT лише перемикає Live Logs і звіти на Secondary MnT (які працюють в режимі active/active) — тому підвищення PAN під час інциденту виключно з MnT є абсолютно непотрібним і шкідливим.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка безперервності автентифікації PSN та контрольоване підвищення/відкат PAN',
        objectives: [
          'Переконатися, що автентифікації 802.1X/MAB тривають із нульовими втратами при ізоляції Primary PAN.',
          'Відпрацювати попередні перевірки та контроль синхронізації (`Sync Status: In Sync`) після підвищення Secondary PAN.'
        ],
        steps: [
          'Зафіксуйте базові результати `show application status ise` та статус синхронізації `Deployment` на PPAN, SPAN і регіональному PSN.',
          'Симулюйте ізоляцію PPAN (`application stop ise` на лабораторному PPAN) і автентифікуйте нові пристрої 802.1X та MAB через PSN; підтвердьте 100% `Access-Accept` при блокуванні запису в GUI.',
          'Підвищіть SPAN (або дочекайтеся автопідвищення через Witness), підтвердьте відновлення Guest/API-записів, потім запустіть старий вузол як Secondary і перевірте `Sync Status: In Sync`.'
        ]
      }
    },
    {
      title: 'Inżynieria przełączania ISE PAN: ręczna promocja vs Auto-Failover Witness, kworum Split-Brain i macierz zasięgu awarii',
      designBrief:
        'Zaprojektuj wysoką dostępność Cisco ISE 3.4 PAN, porównując Manual Promotion z Automatic PAN Failover z węzłem Health-Check Witness w trzeciej lokalizacji, wyznaczając dokładny promień rażenia PSN/Guest/ERS/pxGrid przy awarii PAN oraz wykonując bezkonfliktowy powrót PAN.',
      overview:
        'W Cisco ISE 3.3/3.4 węzeł Policy Administration Node (PAN) utrzymuje autorytatywną bazę konfiguracyjną Oracle do odczytu i zapisu oraz replikuje zmiany polityk na Secondary PAN i wszystkie Policy Service Nodes (PSN). Ponieważ węzły PSN działają w oparciu o lokalnie zsynchronizowane kopie konfiguracyjne tylko do odczytu, awaria Primary PAN NIE przerywa uwierzytelniania 802.1X, MAB ani TACACS+ — lecz natychmiast zatrzymuje edycję w Admin GUI, akceptacje Guest Sponsor, zapisy grup BYOD/Endpoint i wywołania automatyzacji ERS/OpenAPI do czasu promocji Secondary PAN. Wybór między **Manual PAN Promotion** a **Automatic PAN Failover** z **Health-Check Witness Node** wymaga ścisłej izolacji domen awarii, aby chwilowy podział sieci WAN nigdy nie doprowadził do rozszczepienia bazy z dwoma Primary (split-brain).',
      keyConcepts: [
        {
          term: 'Ręczna promocja PAN vs automatyczny PAN Failover (kworum Witness)',
          detail:
            'Manual Promotion utrzymuje Secondary PAN w trybie gotowości tylko do odczytu aż do jawnej decyzji administratora — zero ryzyka split-brain, idealne rozwiązanie, gdy Primary PAN działa w głównym DC i 15-minutowe zamrożenie zmian konfiguracyjnych jest akceptowalne. Automatic PAN Failover łączy Primary PAN, Secondary PAN i dedykowany **Health-Check Witness Node** (zwykle MnT lub PSN w 3. domenie awarii): Secondary PAN awansuje tylko wtedy, gdy ZARÓWNO Secondary PAN, JAK I Witness potwierdzą nieosiągalność Primary PAN.'
        },
        {
          term: 'Umiejscowienie węzła Witness i zachowanie przy podwójnym podziale (Double-Partition)',
          detail:
            'Jeśli Health-Check Witness stoi w tej samej szafie/podsieci DC1 co Primary PAN, zanik zasilania lub łącza WAN w DC1 oślepia JEDNOCZEŚNIE Primary PAN i Witness — uniemożliwiając Secondary PAN w DC2 osiągnięcie kworum do autopromocji! Z kolei gdy Witness w 3. regionie/chmurze straci łączność z OBOMA PAN, żadna ze stron nie ma kworum i Secondary PAN bezpiecznie wstrzymuje awans (zapobiegając dual-Primary split-brain).'
        },
        {
          term: 'Zasięg rażenia awarii PAN: co działa nadal, a co staje',
          detail:
            'Gdy OBA Primary i Secondary PAN są niedostępne (lub Primary padł przed promocją): **Działa bezterminowo** -> RADIUS 802.1X/MAB/TEAP/EAP-TLS, TACACS+ Device Admin, bieżące TrustSec SGACL/dACL, buforowany Profiling oraz CoA ze zdrowych PSN. **Zawodzi natychmiast** -> zmiany polityk w Admin GUI, samorejestracja/zatwierdzanie w Guest Portal, zapisy `Endpoint Identity Group`, wydawanie certyfikatów BYOD na CA hostowanym na PAN oraz wywołania `POST`/`PUT`/`DELETE` ERS/OpenAPI.'
        },
        {
          term: 'Dołączenie do Active Directory, licencjonowanie i certyfikaty systemowe w rolach PAN',
          detail:
            'Każdy PSN utrzymuje własne konto komputera w AD oraz certyfikat `EAP Authentication` niezależnie — więc uwierzytelnianie AD nie zależy od dostępności PAN. Natomiast synchronizacja tokenów **ISE Smart Licensing** i zarządzanie **Internal CA Root/Sub-CA** wymagają aktywnego Primary PAN; przed promocją Secondary PAN musi mieć identyczne certyfikaty zaufania `Admin` / `pxGrid` oraz zweryfikowaną łączność DNS/NTP do AD i Smart Licensing.'
        },
        {
          term: 'Bezkonfliktowy powrót (PAN Failback) i przywracanie replikacji',
          detail:
            'Gdy odizolowany lub wcześniej uszkodzony Primary PAN wraca do pracy po tym, jak Secondary PAN został promowany i zapisał nowe dane Guest/Endpoint/Policy, powracający węzeł MUSI dołączyć jako Secondary PAN (nigdy nie przejmując roli Primary ze starymi zmianami DB!), aby autorytatywny Primary wypchnął czystą pełną/przyrostową replikację DB (`Sync Status: In Sync`) przed planowanym powrotem roli.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Główni architekci rozdzielają **Dostępność płaszczyzny danych uwierzytelniania** (za którą odpowiadają rozproszone PSN) od **Dostępności zapisu płaszczyzny zarządzania** (należącej do Primary PAN). Ponieważ węzły PSN dysponują już pełnymi lokalnymi replikami DB, paniczne wymuszanie promocji Secondary PAN podczas 90-sekundowej przerwy WAN powoduje znacznie poważniejsze szkody — tworzy dwa zapisywalne PAN (`Split-Brain`), gromadzące sprzeczne ID `Endpoint` i `GuestUser`, co wymusza destrukcyjne czyszczenie i ponowną rejestrację zdegradowanego węzła.',
        'Wymagania wstępne: Zweryfikuj `Replication Status: In Sync` na każdym węźle w `Administration > System > Deployment` przed pracami; upewnij się, że RTT między Primary PAN, Secondary PAN i Witness mieści się w limitach opóźnień ISE (typowo `< 300 ms` przez WAN, optymalnie `< 50 ms` dla synchronizacji DB PAN); potwierdź otwarcie portów TCP `1521` (Oracle DB), `12001` (JGroups/Messaging) oraz `443` między PAN a Witness; i wykonaj świeżą szyfrowaną kopię zapasową Configuration + Operational przed testem failover.',
        'Ograniczenia platformy: Cisco ISE obsługuje maksymalnie DWA węzły PAN (1 Primary + 1 Secondary) w klastrze — nie istnieje tryb zapisu active-active multi-master PAN. Timery detekcji autoprzełączenia (`Health Check` polling + licznik błędów) trwają celowo ok. 3–5 minut, aby zapobiec przełączeniom na krótkich wahaniach sieci; portale Guest i API ERS odwołujące się do FQDN jednego PAN zamiast DNS CNAME/GSLB VIP nadal wymagają aktualizacji DNS lub VIP po promocji, o ile nie są zautomatyzowane sondą VIP (`/ers/config/...` lub Admin GUI 443).',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie uruchamiaj `Manual Promotion`, gdy pierwotny Primary PAN nadal faktycznie działa w sieci (jest jedynie nieosiągalny z Twojego laptopa administracyjnego) — wywołasz natychmiastowy klaster Dual-Primary split-brain z rozbiciem lojalności PSN! Zawsze weryfikuj osiągalność Primary PAN co najmniej z dwóch PSN lub przez konsolę OOB przed kliknięciem Promote.',
        'Deterministyczne wycofanie (Rollback): Jeśli Secondary PAN błędnie autopromował się przez asymetryczną usterkę Witness, utrzymaj rolę Primary PAN WYŁĄCZNIE na jednym węźle (najpierw zatrzymaj aplikację ISE na nieaktualnym węźle poleceniem `application stop ise`), zweryfikuj spójność polityk na aktywnym Primary, ponownie zarejestruj lub przywróć poprzedni Primary jako Secondary (`Register` + czekanie na `In Sync`) i wykonaj zaplanowaną promocję powrotną do DC1.'
      ],
      cliTitles: [
        'ISE PAN: status CLI, diagnostyka replikacji oraz awaryjna bezpieczna degradacja',
        'Symulowany wynik weryfikacji Auto-Failover ISE PAN oraz stanu Witness'
      ],
      expected:
        'Simulated evidence: Gdy `DC1-PPAN-01` ulega awarii, węzeł Witness w 3. lokalizacji `ISE-MNT-REG3` tworzy kworum `2/3` z `ISE-DC2-SPAN-01`, czysto promując Secondary PAN, podczas gdy wszystkie regionalne węzły PSN kontynuują obsługę uwierzytelnień 802.1X/MAB/TACACS+ z zerową utratą zapytań RADIUS.',
      comparisonTable: {
        title: 'Tryby HA Cisco ISE 3.4 PAN oraz macierz Split-Brain',
        headers: ['Scenariusz / tryb', 'Wpływ na uwierzytelnianie (PSN)', 'Wpływ na Admin/Guest/ERS', 'Ryzyko Split-Brain i odzyskiwanie'],
        rows: [
          ['Manual PAN Failover (DC1 PPAN padł)', 'Zero strat (PSN pracują z lokalnego cache)', 'Pauza do ręcznej promocji (5–15 min)', 'Bliskie zera; admin najpierw potwierdza awarię DC1'],
          ['Auto-Failover + Witness w 3. lokalizacji', 'Zero strat', 'Automatyczne wznowienie w ~3–5 min', 'Niskie; wymaga kworum Witness + SPAN'],
          ['Auto-Failover (Witness w DC1 z PPAN!)', 'Zero strat', 'Brak autoprzełączenia przy awarii zasilania DC1!', 'Błąd projektu; Witness pada razem z PPAN'],
          ['Podział WAN bez Witness (wymuszony Promote)', 'PSN podążają za dostępnym PAN', 'Oba PAN przyjmują zapisy!', 'Poważny split-brain; wymaga resynchronizacji/rerejestracji DB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po przywróceniu łącza WAN między DC1 a DC2 strona `Administration > System > Deployment` zgłasza `Sync Failed`, a konta gości utworzone w DC2 nie istnieją w DC1',
          causes: [
            'Podczas podziału sieci DC1 i DC2 pracowały jednocześnie jako Primary PAN (lub powracający PPAN nie został zdegradowany przed powrotem WAN), powodując konflikty sekwencji Oracle.'
          ],
          resolution: [
            'Wskaż węzeł PAN z autorytatywnymi najnowszymi politykami i punktami końcowymi, wyrejestruj rozbieżny Secondary PAN, zabezpiecz kopię config/operational i ponownie zarejestruj węzeł zapasowy jako Secondary do pełnego stanu `In Sync`.'
          ]
        },
        {
          symptom:
            'Automatic PAN Failover jest włączony, Primary PAN w DC1 został całkowicie wyłączony, lecz Secondary PAN w DC2 pozostał w Standby nawet po 15 minutach',
          causes: [
            'Wskazany węzeł Health-Check Witness znajdował się w tym samym DC1 (albo ruch TCP/443/ICMP/Health-Check z DC2 był blokowany), co uniemożliwiło Secondary PAN potwierdzenie kworum.'
          ],
          resolution: [
            'Przenieś rolę Health-Check Witness na węzeł MnT/PSN w 3. lokalizacji lub niezależnej strefie chmury z odrębnym routingiem do OBU PAN w DC1 i DC2 oraz zweryfikuj status sondowania witness w `deployment.log`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy zarówno Primary PAN, jak i Secondary PAN stają się całkowicie nieosiągalne w firmie posiadającej 50 oddziałów, które funkcje dostępu sieciowego działają dalej normalnie na PSN, a które natychmiast zawodzą?',
          a: 'Węzły PSN nadal nieprzerwanie obsługują 802.1X `EAP-TLS`/`TEAP`, MAB, TACACS+ Device Admin, bieżące egzekwowanie dACL/TrustSec SGT oraz lokalny accounting RADIUS ze swoich zreplikowanych kopii Oracle DB. Procesy wymagające transakcji odczytu/zapisu na PAN — edycje Admin GUI, zatwierdzenia Guest Sponsor, tworzenie nowych obiektów BYOD/Guest oraz zapisy ERS/OpenAPI — zawodzą natychmiast aż do powrotu PAN.',
        },
        {
          q: 'Co dzieje się w klastrze ISE PAN Auto-Failover, jeśli dedykowany węzeł Health-Check Witness straci łączność z OBOMA PAN jednocześnie albo stoi w tej samej domenie awarii DC co Primary PAN?',
          a: 'Jeśli Witness straci kontakt z OBOMA PAN (np. awaria WAN w lokalizacji Witness), Secondary PAN nigdy nie dostanie potwierdzenia awarii Primary, więc bezpiecznie wstrzyma promocję, unikając split-brain. Jeśli natomiast Witness stoi w tym samym DC co Primary PAN i DC1 straci zasilanie/WAN, OBIE maszyny znikają naraz — blokując autopromocję Secondary PAN dokładnie w chwili katastrofy, przed którą miał chronić.',
        },
        {
          q: 'Dlaczego promocja Secondary PAN w trakcie podziału WAN może wywołać ciche konflikty zapisów Guest Portal lub ERS API po powrocie WAN i jak bezpiecznie uzgodnić replikację?',
          a: 'Jeśli Primary PAN pozostawał aktywny po drugiej stronie podziału, oba węzły równolegle wystawiały niezależne zapisy Endpoint/Guest oraz modyfikacje polityk (`Dual-Primary`). Po powrocie WAN replikacja odrzuca sprzeczne sekwencje. Bezpieczne odzyskiwanie wymaga wyboru jednego autorytatywnego PAN, zatrzymania i wyrejestrowania rozbieżnego węzła oraz ponownej jego rejestracji jako Secondary w celu pobrania pełnej autorytatywnej synchronizacji.',
        },
        {
          q: 'Jaka jest operacyjna różnica między awarią Primary PAN a awarią Primary MnT przy decyzji o awaryjnej ręcznej promocji PAN?',
          a: 'Awaria Primary PAN zamraża zmiany polityk, Guest i zapisy API przy nienaruszonym monitoringu, jeśli MnT żyje; promocja Secondary PAN przywraca zapisy. Awaria Primary MnT przenosi jedynie Live Logs i raportowanie na Secondary MnT (działające w trybie active/active) — zatem promocja PAN podczas incydentu wyłącznie po stronie MnT jest zupełnie zbędna i szkodliwa.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: walidacja ciągłości uwierzytelniania PSN oraz kontrolowana promocja/powrót PAN',
        objectives: [
          'Zweryfikować, że uwierzytelnienia 802.1X/MAB działają z zerową stratą przy odizolowaniu Primary PAN.',
          'Przećwiczyć wstępne kontrole oraz weryfikację synchronizacji (`Sync Status: In Sync`) po promocji Secondary PAN.'
        ],
        steps: [
          'Zapisz bazowe wyjście `show application status ise` i status synchronizacji `Deployment` na PPAN, SPAN oraz regionalnym PSN.',
          'Zasymuluj izolację PPAN (`application stop ise` na laboratoryjnym PPAN) i uwierzytelnij nowe urządzenia 802.1X oraz MAB przez PSN; potwierdź 100% `Access-Accept` przy blokadzie zapisu w GUI.',
          'Promuj SPAN (lub zaobserwuj autopromocję przez Witness), potwierdź powrót zapisów Guest/API, następnie uruchom stary węzeł jako Secondary i sprawdź `Sync Status: In Sync`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. ise-ha-psn-vip-vs-native-radius
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-ha-psn-vip-vs-native-radius',
    {
      title: 'Кластеризація PSN та маршрутизація трафіку: L4 Load-Balancer VIP проти нативних Server-Groups Catalyst і RadSec (TCP/2083)',
      designBrief:
        'Усуньте втрати через фрагментацію EAP-TLS, помилки зіставлення NAD при SNAT і асиметрію CoA шляхом інженерії збереження сесій L4 RADIUS VIP (`Calling-Station-Id` + без SNAT) проти нативних IOS-XE `least-outstanding` server-groups і RadSec (`TCP/2083`, `RFC 6614`).',
      overview:
        'Масштабування понад два вузли ISE Policy Service Nodes (PSN) ставить перед ключовим вибором транспорту: розмістити PSN за VIP балансувальника L4/L7 (F5 BIG-IP / Citrix ADC), покластися на нативні `aaa group server radius` (`load-balance method least-outstanding`) в Catalyst IOS-XE або перевести філії на **RadSec (RADIUS over TLS, TCP/2083, `RFC 6614`)**. Пропуск UDP RADIUS через наївний L4 VIP породжує три класичні бойові аварії: (1) **Source NAT (`SNAT`)** приховує реальні IP `Loopback0` комутаторів за Self-IP балансувальника, ламаючи зіставлення NAD і спільних ключів в ISE; (2) **відсутність persistence за `Calling-Station-Id` (Attr 31)** розкидає багатораундові Access-Challenge фрагменти `EAP-TLS`/`TEAP` по різних PSN, обриваючи TLS-рукостискання (`5440 Endpoint abandoned EAP session`); та (3) **CoA (`UDP/1700`)** надсилається з фізичних IP PSN на комутатори, що чекають на VIP.',
      keyConcepts: [
        {
          term: 'Нативна група серверів Catalyst `least-outstanding` проти зовнішнього L4 VIP',
          detail:
            'На дротових комутаторах Catalyst 9000 `aaa group server radius` із `load-balance method least-outstanding batch-size 25` балансує сесії напряму між 2–6 PSN, жорстко прикріплюючи всі EAP-раунди однієї сесії до одного PSN — без зайвої точки відмови ADC, проблем SNAT і розбіжностей IP для CoA. Балансувальники L4 ADC залишаються доцільними переважно для великих парків контролерів WLC або VPN-концентраторів, яким потрібна консолідація під єдиним VIP.'
        },
        {
          term: 'Поломка SNAT на ADC VIP і вимоги persistence (`Calling-Station-Id` + `Framed-MTU`)',
          detail:
            'Коли ADC балансує UDP/1812, увімкнення SNAT (`AutoMap`) підміняє вихідну IP `Loopback0` комутатора Catalyst на Self-IP F5 — через що ISE оцінює кожен комутатор підприємства під одним узагальненим записом ADC Network Device! Бойові RADIUS VIP ПОВИННІ працювати в режимі **No-SNAT (Direct L3 Routing / nPath DSR)**, щоб ISE бачив реальні IP NAD, І забезпечувати **persistence за RADIUS Attribute 31 (`Calling-Station-Id`) + Source-IP (`>= 120s`)**, аби багатопакетні виклики EAP-TLS не потрапили на інший PSN.'
        },
        {
          term: '`Framed-MTU` та фрагментація UDP через WAN / IPsec-тунелі',
          detail:
            'Ланцюжки серверних сертифікатів EAP-TLS і TEAP у багатоетапних Access-Challenge часто перевищують `1500` байтів. Якщо ISE залишає `Framed-MTU` надто великим (`1500`+) поверх IPsec/GRE WAN із path MTU `1400 B`, фрагментовані пакети UDP/1812 втрачають фрагменти або обходять UDP-хешування persistence на ADC у хвостових фрагментах! Налаштування `radius-server attribute 12` / `Framed-MTU 1300` (або `1200` через VPN) у ISE `Allowed Protocols` примушує формувати менші нефрагментовані EAP-пакети.'
        },
        {
          term: 'Архітектура RadSec (`RADIUS over TLS`, TCP/2083, `RFC 6614`)',
          detail:
            'RadSec інкапсулює RADIUS AuthN, Accounting і Dynamic Authorization (`CoA`) всередині єдиного постійного тунелю **mutual-TLS (`mTLS`) TCP/2083** між комутатором Catalyst (`crypto pki trustpoint`) і вузлом ISE PSN! Це замінює слабкі відкриті атрибути UDP/1812 зі спільними секретами MD5 на шифрування TLS 1.2/1.3, прибирає втрати через фрагментацію UDP і передає `CoA` нативно всередині встановленого TLS-з\'єднання — вирішуючи проблему асиметрії фаєрволу UDP/1700.'
        },
        {
          term: 'Застереження щодо TCP Head-of-Line і виявлення відмови keepalive у RadSec',
          detail:
            'Оскільки RadSec працює поверх TCP замість безстанового UDP, тиха часткова деградація темного волокна може затримувати ретрансмісії TCP довше, ніж UDP `timeout 3 retransmit 2`, якщо не налаштовані keepalive (`radsec keepalive` / `deadtime`). Крім того, розміщення RadSec за TCP-проксі VIP вимагає TLS pass-through або двосторонньої термінації сертифікатів — прямі нативні server-group IOS-XE на 2+ вузли PSN RadSec є простішими та детермінованішими.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Головні архітектори підбирають транспорт під тип NAD: для **2 000 дротових комутаторів Catalyst** нативний IOS-XE `aaa group server radius`, спрямований напряму на 2 регіональні Primary PSN + 2 резервні DR PSN (`load-balance method least-outstanding batch-size 25`, `automate-tester probe-on`, `deadtime 5`) — або **RadSec TCP/2083** поверх недовірених WAN — повністю усуває вузькі місця ADC. Якщо для WLC/VPN обов\'язковий ADC VIP, перед підписанням перевірте три ворота: (1) маршрутизація без SNAT (`ISE бачить реальний IP WLC`), (2) persistence/iRule за `Calling-Station-Id`, і (3) кожна фізична IP PSN прописана в `aaa server radius dynamic-author`.',
        'Передумови: Для RadSec (`RFC 6614`) випустіть сертифікати кожному комутатору Catalyst і кожному ISE PSN (роль `RadSec`) під спільним довіреним Enterprise Sub-CA, забезпечте точність `NTP` (`TLS-рукостискання падає при зсуві годинника`), увімкніть `TLS` RadSec у `Administration > System > Settings > Protocols > RADIUS` та на кожному NAD (`Enable RadSec`), і тримайте `Framed-MTU <= 1300` у профілях UDP RADIUS EAP-TLS через WAN.',
        'Платформні обмеження: Catalyst 9300/9500 з IOS-XE 17.15 підтримують RadSec (`port 2083`) нативно через `crypto pki trustpoint`, проте кожен комутатор утримує постійні TLS-сокети до кожного налаштованого PSN (звіряйте бюджети TLS-сесій платформи). В ISE 3.4 один великий PSN (`SNS-3755`) обслуговує десятки тисяч активних пристроїв, при цьому утримання `TPS` на рівні до 50% постійного навантаження зберігає запас N+1 на випадок падіння сусіднього PSN.',
        'Попередження про операційні ризики: НІКОЛИ не вмикайте `SNAT` на RADIUS VIP в ADC без явної перевірки `Radius-Client-IP` / політики без SNAT — і НІКОЛИ не запускайте масову міграцію на `radsec` по віддалених філіях без попередньої перевірки доступності `CRL`/`OCSP` із самого комутатора (`якщо комутатор не може перевірити статус відкликання RadSec-сертифіката PSN за суворої перевірки PKI, TLS-тунель рветься і відрізає всю філію!`).',
        'Детермінований відкат: Тримайте класичні UDP `1812/1813` RADIUS-сервери заздалегідь описаними поруч із RadSec (або зберігайте резервний прямий server-group на PSN), щоб відкат збійного RadSec trustpoint або ADC VIP вимагав лише переключення складу `aaa group server radius` на прямі UDP PSN і виконання `clear aaa servers`.'
      ],
      cliTitles: [
        'Catalyst 9300: нативний UDP Server-Group (`least-outstanding`) проти RadSec (TCP/2083 RFC 6614)',
        'Перевірка RADIUS LB, TLS-сокета RadSec та таймерів Dead-Timer + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show aaa servers` підтверджує встановлений `Protocol: TLS (RadSec)` із `TLSv1.3` (`0` тайм-аутів на `48 210` автентифікацій) та `CoA over TLS` (`ack 412, nak 0`), підстрахований вторинним UDP/1812 сервером з активним `automate-tester` і `deadtime 5`.',
      comparisonTable: {
        title: 'Вибір транспорту RADIUS: ADC VIP проти нативної Server-Group і RadSec',
        headers: ['Критерій архітектури', 'ADC L4 VIP (F5/NetScaler)', 'Нативна Server-Group Catalyst', 'RadSec (TCP/2083, RFC 6614)'],
        rows: [
          ['Прив\'язка раундів EAP', 'Потребує persistence `Calling-Station-Id`', 'Вбудована (`least-outstanding` + `batch-size`)', 'Природна через постійний сокет TCP/TLS'],
          ['Симетрія CoA (UDP/1700)', 'Ламається при SNAT або без довіри IP PSN', 'PSN звертаються напряму до `Loopback0` NAD', 'CoA проходить чисто всередині mTLS TCP/2083'],
          ['Фрагментація в WAN (`MTU`)', 'Високий ризик без `Framed-MTU 1300`', 'Потрібен `Framed-MTU 1300` на шляхах WAN', 'Несприйнятливий (TCP сегментує автоматично)'],
          ['Захист транспорту й секрети', 'Слабкий MD5 секрет; відкриті атрибути EAP', 'Слабкий MD5 секрет; відкриті атрибути EAP', 'Повне шифрування TLS 1.2/1.3 + mTLS X.509']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після переведення комутаторів Catalyst за новий F5 RADIUS VIP усі комутатори отримують відмову `Unknown Network Access Device` в ISE, попри те, що їхні IP Loopback0 зареєстровані',
          causes: [
            'На віртуальному сервері F5 було увімкнено `Source Address Translation: AutoMap` (`SNAT`), який перезаписував вихідний IP комутатора на Self-IP F5, через що ISE не міг знайти запис NAD комутатора і спільний ключ.'
          ],
          resolution: [
            'Вимкніть `SNAT` на RADIUS Virtual Server (`Direct L3 Return` / DSR або симетрична маршрутизація назад через F5), щоб ISE бачив справжню `Loopback0` IP комутатора, АБО переведіть дротові NAD Catalyst на нативну `aaa group server radius`.'
          ]
        },
        {
          symptom:
            'Тунель RadSec (`TCP/2083`) не встановлюється між Catalyst 9300 та ISE PSN із повідомленням `%PKI-3-CERT_VALIDATION_FAIL`',
          causes: [
            'Розійшовся годинник на комутаторі (несинхронізований `NTP`) або на комутаторі відсутній ланцюжок видачі `TP_ISE_CA_ROOT` / досяжність CRL для RadSec-сертифіката PSN.'
          ],
          resolution: [
            'Перевірте `show clock` / `show ntp status` на комутаторі, імпортуйте повний ланцюжок Root + Sub-CA до `TP_ISE_CA_ROOT` та налаштуйте `revocation-check none` (або забезпечте доступність CDP/OCSP) на локальному trustpoint комутатора, якщо ізольовані філії не мають доступу до CRL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що миттєво ламається в Policy Sets і пошуку Shared Secret Cisco ISE, якщо інженер вмикає Source NAT (SNAT) на F5/ADC RADIUS VIP перед вузлами ISE PSN?',
          a: 'ISE ідентифікує Network Access Devices (`NADs`), спільні секрети та `Network Device Groups` (`Location`/`Device Type`) за Layer-3 вихідною IP-адресою UDP-пакета. Увімкнення SNAT підміняє унікальну `Loopback0` кожного комутатора на Self-IP балансувальника — ламаючи політики NDG за локаціями та відкидаючи комутатори, чиї спільні секрети не збігаються з одним узагальненим записом ADC NAD.',
        },
        {
          q: 'Порівняйте UDP/1812 RADIUS із критеріями dead-criteria проти RadSec (TCP/2083, RFC 6614) для автентифікації 50 віддалених WAN-майданчиків через недовірений транспорт або Інтернет.',
          a: 'Класичний UDP/1812 залишає атрибути RADIUS нешифрованими, прикриває корисне навантаження лише секретом MD5, фрагментує великі ланцюжки EAP-TLS на IPsec-каналах і надсилає CoA асиметрично на UDP/1700. RadSec загортає AuthN, Accounting і CoA у шифрований mutual-TLS TCP/2083 тунель — вирішуючи проблему ротації ключів, проходження фаєрволів та фрагментації MTU, хоча вимагає дисципліни життєвого циклу PKI на комутаторах.',
        },
        {
          q: 'Чому надто високий Framed-MTU (напр., 1500) під час автентифікації EAP-TLS/TEAP через VPN або IPsec WAN спричиняє стабільні тайм-аути за L4 RADIUS VIP?',
          a: 'Ланцюжки сертифікатів EAP-TLS формують пакети Access-Challenge більші за `1380–1420 B` MTU тунелів IPsec/GRE WAN. Фрагментовані UDP-пакети часто гублять хвостові фрагменти в тунелях без PMTUD або інакше хешуються на L4-балансувальнику без заголовків портів L4 у другому фрагменті — зриваючи рукостискання, доки `Framed-MTU` не знизити до `1200–1300` байтів.',
        },
        {
          q: 'Як в IOS-XE aaa group server radius параметр load-balance method least-outstanding batch-size 25 зберігає прив\'язку багатораундових EAP-сесій без зовнішнього балансувальника навантаження?',
          a: 'IOS-XE закріплює всі пакети однієї 802.1X/EAP-сесії за тим PSN, який був обраний на старті сесії, а `batch-size 25` спрямовує блоки з 25 нових транзакцій на PSN із найменшою кількістю активних незавершених запитів — рівномірно розподіляючи навантаження між PSN і гарантуючи, що багатораундові виклики EAP-TLS не стрибатимуть між серверами посеред рукостискання.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння нативного `least-outstanding` Dead-Criteria проти перемикання RadSec `TCP/2083`',
        objectives: [
          'Налаштувати `least-outstanding batch-size 25` + `automate-tester` на Catalyst 9300 і виміряти час перемикання PSN.',
          'Підтвердити встановлення mutual-TLS сесії `RadSec` та доставку CoA поверх `TCP/2083`.'
        ],
        steps: [
          'Налаштуйте `ISE_NATIVE_GRP` із двома PSN, `deadtime 5` та `automate-tester probe-on`; виконайте `show aaa servers` для підтвердження стану `UP`.',
          'Заблокуйте UDP/1812 до PSN-1 і переконайтеся, що `automate-tester` позначає PSN-1 як `DEAD` та чисто спрямовує нові автентифікації на PSN-2.',
          'Завантажте тестовий PKI trustpoint для `RadSec` (`port 2083`), перевірте `show aaa servers` на встановлення `TLSv1.3` та ініціюйте CoA з ISE, щоб підтвердити зростання `CoA over TLS` ACK.'
        ]
      }
    },
    {
      title: 'Klastrowanie PSN i kierowanie ruchem: L4 Load-Balancer VIP vs natywne Server-Groups Catalyst i RadSec (TCP/2083)',
      designBrief:
        'Wyeliminuj dropy wynikające z fragmentacji EAP-TLS, błędów dopasowania NAD przez SNAT oraz asymetrii CoA, projektując trwałość sesji L4 RADIUS VIP (`Calling-Station-Id` + brak SNAT) w porównaniu z natywnymi grupami serwerów IOS-XE `least-outstanding` i RadSec (`TCP/2083`, `RFC 6614`).',
      overview:
        'Skalowanie powyżej dwóch węzłów ISE Policy Service Nodes (PSN) wymusza kluczową decyzję transportową: umieszczenie PSN za VIP load balancera L4/L7 (F5 BIG-IP / Citrix ADC), wykorzystanie natywnych `aaa group server radius` (`load-balance method least-outstanding`) w Catalyst IOS-XE lub migrację oddziałów do **RadSec (RADIUS over TLS, TCP/2083, `RFC 6614`)**. Przepuszczanie UDP RADIUS przez naiwny L4 VIP wywołuje trzy klasyczne awarie produkcyjne: (1) **Source NAT (`SNAT`)** ukrywa rzeczywiste adresy `Loopback0` przełączników za Self-IP ADC, psując dopasowanie NAD i kluczy współdzielonych w ISE; (2) **brak trwałości po `Calling-Station-Id` (Attr 31)** rozrzuca wielorundowe pakiety Access-Challenge `EAP-TLS`/`TEAP` między różne węzły PSN, przerywając uzgadnianie TLS (`5440 Endpoint abandoned EAP session`); oraz (3) **CoA (`UDP/1700`)** wychodzi z fizycznych IP węzłów PSN w stronę przełączników oczekujących adresu VIP.',
      keyConcepts: [
        {
          term: 'Natywna grupa serwerów Catalyst `least-outstanding` vs zewnętrzny L4 VIP',
          detail:
            'Na przewodowych przełącznikach Catalyst 9000 `aaa group server radius` z opcją `load-balance method least-outstanding batch-size 25` równoważy sesje bezpośrednio pomiędzy 2–6 PSN, przypinając wszystkie rundy EAP jednej sesji do tego samego PSN — bez zewnętrznego punktu awarii ADC, problemów ze SNAT i rozbieżności IP dla CoA. Zewnętrzne ADC L4 mają sens głównie w dużych flotach WLC lub koncentratorach VPN wymagających jednego wspólnego VIP.'
        },
        {
          term: 'Awaria SNAT na ADC VIP oraz wymagania trwałości (`Calling-Station-Id` + `Framed-MTU`)',
          detail:
            'Gdy ADC równoważy UDP/1812, włączenie SNAT (`AutoMap`) zastępuje źródłowy adres `Loopback0` przełącznika Catalyst adresem Self-IP F5 — przez co ISE ewaluuje każdy przełącznik w firmie pod jednym ogólnym wpisem ADC Network Device! Produkcyjne VIP-y RADIUS MUSZĄ używać trybu **No-SNAT (Direct L3 Routing / nPath DSR)**, aby ISE widział prawdziwe IP NAD, ORAZ wymuszać **trwałość po RADIUS Attribute 31 (`Calling-Station-Id`) + Source-IP (`>= 120s`)**, aby kolejne pakiety wyzwania EAP-TLS nie trafiły na inny PSN.'
        },
        {
          term: '`Framed-MTU` i fragmentacja UDP przez łącza WAN / tunele IPsec',
          detail:
            'Łańcuchy certyfikatów serwerowych EAP-TLS i TEAP w wieloetapowych wyzwaniach Access-Challenge często przekraczają `1500` bajtów. Jeśli ISE pozostawia zbyt duży `Framed-MTU` (`1500`+) nad tunelem IPsec/GRE WAN o MTU ścieżki `1400 B`, pofragmentowane ramki UDP/1812 gubią fragmenty lub omijają haszowanie trwałości UDP na ADC dla kolejnych fragmentów! Ustawienie `radius-server attribute 12` / `Framed-MTU 1300` (lub `1200` przez VPN) w `Allowed Protocols` ISE wymusza mniejsze niefragmentowane pakiety EAP.'
        },
        {
          term: 'Architektura RadSec (`RADIUS over TLS`, TCP/2083, `RFC 6614`)',
          detail:
            'RadSec kapsułkuje RADIUS AuthN, Accounting oraz Dynamic Authorization (`CoA`) wewnątrz pojedynczego trwałego tunelu **mutual-TLS (`mTLS`) TCP/2083** między przełącznikiem Catalyst (`crypto pki trustpoint`) a węzłem ISE PSN! Zastępuje to słabe jawne atrybuty UDP/1812 chronione MD5 szyfrowaniem TLS 1.2/1.3, eliminuje dropy przez fragmentację UDP oraz przenosi `CoA` natywnie wewnątrz zestawionego połączenia TLS — rozwiązując asymetrię zapory dla UDP/1700.'
        },
        {
          term: 'Zastrzeżenia TCP Head-of-Line oraz detekcji awarii keepalive w RadSec',
          detail:
            'Ponieważ RadSec wykorzystuje TCP zamiast bezstanowego UDP, cicha degradacja ciemnego włókna może wydłużać retransmisje TCP ponad UDP `timeout 3 retransmit 2`, o ile nie dostrojono mechanizmów keepalive (`radsec keepalive` / `deadtime`). Ponadto umieszczanie RadSec za proxy TCP VIP wymaga TLS pass-through lub obustronnej terminacji certyfikatów — bezpośrednie natywne grupy serwerów IOS-XE wskazujące 2+ węzły PSN RadSec są prostsze i bardziej deterministyczne.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Główni architekci dobierają transport do typu NAD: dla **2 000 przewodowych przełączników Catalyst** natywne IOS-XE `aaa group server radius` kierujące bezpośrednio do 2 regionalnych Primary PSN + 2 zapasowych DR PSN (`load-balance method least-outstanding batch-size 25`, `automate-tester probe-on`, `deadtime 5`) — albo **RadSec TCP/2083** przez niezaufane łącza WAN — całkowicie omija wąskie gardła ADC. Jeśli dla WLC/VPN wymagany jest ADC VIP, przed akceptacją udowodnij trzy punkty: (1) routing bez SNAT (`ISE widzi rzeczywiste IP WLC`), (2) trwałość/iRule po `Calling-Station-Id`, oraz (3) każdy fizyczny IP PSN wpisany w `aaa server radius dynamic-author`.',
        'Wymagania wstępne: Dla RadSec (`RFC 6614`) wydaj certyfikaty każdemu przełącznikowi Catalyst oraz każdemu ISE PSN (użycie `RadSec`) pod wspólnym zaufanym Enterprise Sub-CA, zapewnij dokładny `NTP` (`uzgadnianie TLS pada przy rozjeździe zegarów`), włącz `TLS` RadSec w `Administration > System > Settings > Protocols > RADIUS` i na każdym NAD (`Enable RadSec`), oraz utrzymuj `Framed-MTU <= 1300` w profilach UDP RADIUS EAP-TLS nad WAN.',
        'Ograniczenia platformy: Catalyst 9300/9500 z IOS-XE 17.15 natywnie obsługują RadSec (`port 2083`) przez `crypto pki trustpoint`, lecz każdy przełącznik utrzymuje stałe gniazda TLS do każdego skonfigurowanego PSN (weryfikuj budżety sesji TLS platformy). W ISE 3.4 pojedynczy duży PSN (`SNS-3755`) obsługuje dziesiątki tysięcy aktywnych stacji, przy czym utrzymywanie obciążenia `TPS` poniżej 50% zapewnia rezerwę N+1 na wypadek awarii sąsiedniego PSN.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie włączaj `SNAT` na VIP-ie RADIUS w ADC bez jawnej weryfikacji `Radius-Client-IP` / polityki bez SNAT — i NIGDY nie wdrażaj migracji `radsec` w odległych oddziałach przed przetestowaniem osiągalności `CRL`/`OCSP` z poziomu samego przełącznika (`jeśli przełącznik nie zweryfikuje unieważnienia certyfikatu RadSec PSN przy ścisłej kontroli PKI, tunel TLS rozłącza się i odcina oddział!`).',
        'Deterministyczne wycofanie (Rollback): Utrzymuj klasyczne definicje serwerów UDP `1812/1813` RADIUS w gotowości obok RadSec (lub zachowaj zapasową bezpośrednią grupę serwerów PSN), aby cofnięcie wadliwego trustpointa RadSec albo ADC VIP wymagało wyłącznie przywrócenia składu `aaa group server radius` do bezpośrednich UDP PSN i wykonania `clear aaa servers`.'
      ],
      cliTitles: [
        'Catalyst 9300: natywna grupa serwerów UDP (`least-outstanding`) vs RadSec (TCP/2083 RFC 6614)',
        'Weryfikacja RADIUS LB, gniazda TLS RadSec i liczników Dead-Timer + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Polecenie `show aaa servers` potwierdza zestawiony `Protocol: TLS (RadSec)` w `TLSv1.3` (`0` timeoutów na `48 210` uwierzytelnień) oraz `CoA over TLS` (`ack 412, nak 0`), wsparty zapasowym serwerem UDP/1812 z aktywnym `automate-tester` i `deadtime 5`.',
      comparisonTable: {
        title: 'Wybór transportu RADIUS: ADC VIP vs natywna Server-Group vs RadSec',
        headers: ['Kryterium architektury', 'ADC L4 VIP (F5/NetScaler)', 'Natywna Server-Group Catalyst', 'RadSec (TCP/2083, RFC 6614)'],
        rows: [
          ['Trwałość rund EAP', 'Wymaga trwałości `Calling-Station-Id`', 'Wbudowana (`least-outstanding` + `batch-size`)', 'Wrodzona przez trwałe gniazdo TCP/TLS'],
          ['Symetria CoA (UDP/1700)', 'Psuje się przy SNAT lub braku zaufania IP PSN', 'PSN komunikują się wprost z `Loopback0` NAD', 'CoA biegnie czysto wewnątrz mTLS TCP/2083'],
          ['Fragmentacja w WAN (`MTU`)', 'Wysokie ryzyko bez `Framed-MTU 1300`', 'Wymaga `Framed-MTU 1300` na ścieżkach WAN', 'Odporny (TCP segmentuje automatycznie)'],
          ['Bezpieczeństwo transportu i klucze', 'Słaby sekret MD5; jawne atrybuty EAP', 'Słaby sekret MD5; jawne atrybuty EAP', 'Pełne szyfrowanie TLS 1.2/1.3 + mTLS X.509']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po migracji przełączników Catalyst za nowy F5 RADIUS VIP wszystkie przełączniki dostają błąd `Unknown Network Access Device` w ISE mimo zarejestrowanych adresów Loopback0',
          causes: [
            'Virtual Server F5 miał włączony `Source Address Translation: AutoMap` (`SNAT`), który nadpisywał źródłowe IP przełącznika adresem Self-IP F5, uniemożliwiając ISE dopasowanie wpisu NAD przełącznika i współdzielonego klucza.'
          ],
          resolution: [
            'Wyłącz `SNAT` na RADIUS Virtual Server (`Direct L3 Return` / DSR lub routing zwrotny przez F5), aby ISE widział autentyczny adres `Loopback0` przełącznika, ALBO przełącz przewodowe NAD Catalyst na natywną grupę `aaa group server radius`.'
          ]
        },
        {
          symptom:
            'Tunel RadSec (`TCP/2083`) nie nawiązuje się między Catalyst 9300 a ISE PSN, zgłaszając `%PKI-3-CERT_VALIDATION_FAIL`',
          causes: [
            'Rozjechał się zegar przełącznika (niezsynchronizowany `NTP`) lub na przełączniku brakuje łańcucha wystawcy `TP_ISE_CA_ROOT` / osiągalności CRL dla certyfikatu RadSec węzła PSN.'
          ],
          resolution: [
            'Sprawdź `show clock` / `show ntp status` na przełączniku, zaimportuj pełny łańcuch Root + Sub-CA do `TP_ISE_CA_ROOT` oraz skonfiguruj `revocation-check none` (lub zapewnij dostęp do CDP/OCSP) na lokalnym trustpoincie przełącznika, jeśli izolowane oddziały nie sięgają CRL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Co psuje się natychmiast w Policy Sets i dopasowaniu Shared Secret Cisco ISE, jeśli inżynier włączy Source NAT (SNAT) na VIP-ie F5/ADC RADIUS przed węzłami ISE PSN?',
          a: 'ISE rozpoznaje Network Access Devices (`NADs`), klucze współdzielone oraz `Network Device Groups` (`Location`/`Device Type`) po źródłowym adresie IP warstwy 3 pakietu UDP. Włączenie SNAT zastępuje unikalny `Loopback0` każdego przełącznika adresem Self-IP ADC — psując reguły NDG per lokalizacja i odrzucając przełączniki, których klucze nie pasują do ogólnego wpisu ADC NAD.',
        },
        {
          q: 'Porównaj UDP/1812 RADIUS z kryteriami dead-criteria z protokołem RadSec (TCP/2083, RFC 6614) przy uwierzytelnianiu 50 zdalnych lokalizacji WAN po niezaufanej sieci lub Internecie.',
          a: 'Klasyczny UDP/1812 przesyła atrybuty RADIUS bez szyfrowania warstwy transportowej, chroni wybrane pola jedynie tajnym kluczem MD5, fragmentuje duże łańcuchy EAP-TLS w tunelach IPsec i wysyła CoA asymetrycznie na UDP/1700. RadSec zamyka AuthN, Accounting i CoA w szyfrowanym tunelu mutual-TLS TCP/2083 — rozwiązując rotację kluczy, przejście przez zapory i fragmentację MTU w zamian za dyscyplinę cyklu życia PKI na przełącznikach.',
        },
        {
          q: 'Dlaczego ustawienie zbyt wysokiego Framed-MTU (np. 1500) podczas uwierzytelniania EAP-TLS/TEAP przez VPN lub IPsec WAN wywołuje uporczywe timeouty za L4 RADIUS VIP?',
          a: 'Łańcuchy certyfikatów EAP-TLS generują pakiety Access-Challenge większe niż `1380–1420 B` MTU tunelu IPsec/GRE WAN. Pofragmentowane pakiety UDP często gubią końcowe fragmenty na łączach bez PMTUD lub inaczej haszują się na load balancerze L4 pozbawionym nagłówków portów L4 w drugim fragmencie — zatrzymując uzgadnianie aż do obniżenia `Framed-MTU` do `1200–1300` bajtów.',
        },
        {
          q: 'Jak w IOS-XE aaa group server radius opcja load-balance method least-outstanding batch-size 25 utrzymuje spójność wielorundowych sesji EAP bez zewnętrznego load balancera?',
          a: 'IOS-XE przypisuje wszystkie pakiety pojedynczej sesji 802.1X/EAP do węzła PSN wybranego na starcie sesji, a `batch-size 25` kieruje paczki po 25 nowych transakcji na PSN z najmniejszą liczbą oczekujących zapytań — równomiernie rozkładając ruch między PSN i gwarantując, że wielorundowe wyzwania EAP-TLS nigdy nie przeskoczą na inny serwer w środku uzgadniania.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: porównanie natywnego `least-outstanding` Dead-Criteria vs przełączanie RadSec `TCP/2083`',
        objectives: [
          'Skonfigurować `least-outstanding batch-size 25` + `automate-tester` na Catalyst 9300 i zmierzyć czas przełączenia PSN.',
          'Zweryfikować zestawienie sesji mutual-TLS `RadSec` oraz dostarczanie CoA po `TCP/2083`.'
        ],
        steps: [
          'Skonfiguruj `ISE_NATIVE_GRP` z dwoma PSN, `deadtime 5` i `automate-tester probe-on`; wykonaj `show aaa servers`, potwierdzając stan `UP`.',
          'Zablokuj UDP/1812 do PSN-1 i sprawdź, czy `automate-tester` oznacza PSN-1 jako `DEAD` oraz płynnie kieruje nowe uwierzytelnienia do PSN-2.',
          'Zarejestruj testowy trustpoint PKI dla `RadSec` (`port 2083`), sprawdź w `show aaa servers` nawiązanie `TLSv1.3` oraz wyzwól CoA z ISE, potwierdzając wzrost licznika `CoA over TLS` ACK.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. ise-ha-mnt-loss-replication-queue
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ise-ha-mnt-loss-replication-queue',
    {
      title: 'Відмова ISE MnT, черги Active/Active Syslog-реплікації, шторми Accounting та виживання при вичерпанні диска',
      designBrief:
        'Запобігайте зависанням Oracle DB на MnT та переповненню `/opt` у кластерах ISE на 100 000 кінцевих точок, розібравши потік Active/Active MnT syslog, шторми проміжних оновлень RADIUS Accounting, наслідки для каталогу сесій pxGrid/ANC і безпечні сценарії вивільнення диска.',
      overview:
        'Вузли Cisco ISE Monitoring & Troubleshooting (MnT) приймають високоінтенсивні потоки RADIUS/TACACS+ syslog від кожного PSN, підтримують живий каталог Active Sessions та живлять Live Logs, звіти відповідності й пошуки для CoA/ANC через MnT. На відміну від PAN (Active/Standby), Primary і Secondary MnT працюють у режимі **Active/Active** — кожен PSN надсилає телеметрію syslog (`UDP/20514` або TLS `TCP/20514`) одночасно на обидва MnT. Хоча втрата одного або навіть ОБОХ вузлів MnT ніколи не зупиняє автентифікацію клієнтів на PSN, відмова MnT засліплює Live Logs, зриває ініційовані через MnT пошуки CoA/pxGrid і найчастіше спричиняється **штормами проміжного RADIUS Accounting** або неконтрольованим вичерпанням табличного простору в локальному `/opt`.',
      keyConcepts: [
        {
          term: 'Приймання Active/Active MnT Syslog та локальна буферизація на PSN',
          detail:
            'PSN паралельно транслюють внутрішні записи syslog ОДНОЧАСНО на Primary і Secondary MnT. Якщо Primary MnT падає, Secondary MnT уже зберігає живу телеметрію сесій і автоматично обслуговує Live Logs/Звіти з Admin GUI. Якщо зникають ОБИДВА MnT, PSN ставлять телеметрію в чергу або відкидають її після заповнення локальних буферів — автентифікація (`802.1X`/`MAB`) працює штатно, але Live Logs гаснуть.'
        },
        {
          term: 'Шторми проміжних оновлень RADIUS Accounting (`RFC 2866`) та тюнінг `newinfo`',
          detail:
            'Увімкнення агресивного `aaa accounting update periodic 5` (кожні 5 хвилин) на 100 000 кінцевих точок генерує ~333 пакети accounting/сек безперервно, навіть коли жоден користувач не змінював стан — насичуючи потоки accounting на PSN і перевантажуючи IOPS Oracle DB на MnT! Бойові конфігурації Catalyst ОБОВ\'ЯЗКОВО задають `aaa accounting update newinfo periodic 1440` (надсилати оновлення лише при зміні Device-Sensor/IP плюс 24-годинний keepalive) разом із `aaa accounting suppress null-username`.'
        },
        {
          term: 'Вплив каталогу сесій MnT на CoA, Guest та pxGrid ANC',
          detail:
            'Хоча кожен PSN відстежує власний локальний стан RADIUS/CoA для негайних переходів CWA/Posture, міжвузлові дії — такі як карантин Threat-Centric NAC (`pxGrid ANC` за IP/MAC), примусове відключення Guest Admin по кластеру або кнопка "Force CoA" з Live Logs в Admin GUI — запитують **MnT Active Session Directory**, щоб дізнатися, який саме PSN володіє клієнтом! Втрата обох MnT засліплює виявлення міжвузлового CoA.'
        },
        {
          term: 'Вичерпання файлової системи `/opt` в ISE та механіка Auto-Purge',
          detail:
            'ISE зберігає базу Oracle MnT, локальні резервні копії та журнали на розділі `/opt`. Коли `show disks` досягає `>= 80–90%` (часто через вимкнений MnT Data Purge, забутий режим `DEBUG` у великих логах `ise-psc.log` або накопичення бекапів на `/localdisk`), табличні простори Oracle завмирають або Java-процеси MnT падають (`Database Server` down) — зупиняючи звіти і загрожуючи стабільності вузла без грамотного очищення.'
        },
        {
          term: 'Вивантаження до зовнішнього SIEM (`Remote Syslog`) проти локального зберігання на MnT',
          detail:
            'Замість утримання детальних логів автентифікації за 180+ днів у базі Oracle MnT (що роздуває диск до терабайтів і розтягує оновлення), тримайте локальне утримання MnT компактним (`14–30 днів`) і пересилайте структурований syslog по TLS/UDP у зовнішній SIEM (Splunk/Sentinel/QRadar) для довгострокового аудиту відповідності.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: Головні інженери розглядають сайзинг MnT як **задачу про IOPS та глибину зберігання диска**, а не просто специфікацію CPU. Один-єдиний комутатор із `aaa accounting update periodic 1` або залишене логування рівня `DEBUG` в ISE здатен задушити операції запису Oracle на MnT усього кластера. Виділення окремих апаратів MnT (`SNS-3655`/`3755`) на швидких сховищах SSD/NVMe — суворо в парі Active/Active Primary + Secondary MnT із пересиланням до зовнішнього SIEM — захищає PAN і PSN від супутньої шкоди лог-штормів.',
        'Передумови: Застосуйте `aaa accounting update newinfo periodic 1440` і `aaa accounting suppress null-username` на всіх 2 000 комутаторах; встановіть політику `Data Purging` MnT на `14–30 днів` і перевірте щоденний розклад очищення; налаштуйте зовнішній SFTP/NFS-репозиторій для резервних копій (ніколи не залишайте багатогігабайтні архіви в `/localdisk` безстроково!); і налаштуйте цілі зовнішнього SIEM syslog плюс алерти заповнення диска через SNMP/API (`попередження на 70%, критичний на 80%`).',
        'Платформні обмеження: Cisco ISE допускає максимум ДВА вузли MnT (Primary + Secondary) на кластер. Надмірний `RADIUS Accounting` CPS або роздута база MnT безпосередньо збільшують вікна оновлення/резервного копіювання ISE з 45 хвилин до 6+ годин — а заповнення `/opt` на 100% зупиняє Oracle DB, інколи вимагаючи очищення або скидання БД MnT через `application configure ise`.',
        'Попередження про операційні ризики: НІКОЛИ не вмикайте рівень логування `DEBUG` у категоріях ISE `Log Categories` (`RADIUS`, `Profiler`, `Runtime-AAA`) на бойових PSN, забуваючи повернути на `WARN`/`INFO` — debug-логи заповнюють `/opt` за лічені години і провокують помилкове перевантаження MnT! Так само ніколи не видаляйте вручну файли `.dbf` бази Oracle через root shell; завжди використовуйте штатний CLI Cisco ISE (`application configure ise` / видалення архівів `delete`) або затверджені TAC процедури очищення.',
        'Детермінований відкат: Якщо заповнення диска MnT перевищує `85%` під час шторму accounting, негайно збільште інтервали `periodic` accounting на комутаторах (`1440`) через Ansible/Catalyst Center, поверніть усі активні рівні `DEBUG` в ISE до `WARN`, видаліть застарілі локальні бекапи/дампи з `localdisk:/`, скоротіть термін зберігання MnT (`7–14 днів`) для запуску негайного очищення й перевірте стабілізацію `show disks` + `show application status ise` перед перезапуском процесів `ise` на вузлі MnT.'
      ],
      cliTitles: [
        'Catalyst 9300: запобігання шторму Accounting та тротлінг оновлень Device-Sensor',
        'Стан диска ISE MnT, перевірка процесів та діагностика очищення + симульований вивід'
      ],
      expected:
        'Simulated evidence: `show disks` виявляє заповнення `/opt` на `88%` під час шторму accounting/debug, поки PSN продовжують автентифікацію клієнтів; видалення застарілих локальних бекапів, вимкнення `DEBUG`-логування і встановлення `aaa accounting update newinfo periodic 1440` знижують `/opt` до `41%` зі стабільною роботою `MnT Log Collector/Processor`.',
      comparisonTable: {
        title: 'Сценарії збою MnT та операційні дії з відновлення',
        headers: ['Умова відмови', 'Вплив на автентифікацію PSN', 'Вплив на Live Logs / ANC / CoA', 'Першочергове усунення'],
        rows: [
          ['Primary MnT впав; Secondary UP', 'Відсутній (0 втрат)', 'GUI прозоро відображає телеметрію Secondary MnT', 'Відновити/замінити Primary MnT; пересинхронізувати'],
          ['Обидва Primary і Secondary MnT впали', 'Відсутній (0 втрат)', 'Live Logs не працюють; міжвузловий GUI/ANC CoA падає', 'Відновити хоча б один MnT; перевірити буфери PSN'],
          ['Шторм Accounting (`periodic 1–5`)', 'Високе навантаження черги acct PSN', 'Стрибок IOPS бази MnT і затримка Live Logs', 'Впровадити `aaa accounting update newinfo periodic 1440`'],
          ['Розділ `/opt` заповнено >= 90%', 'Авт. ок, якщо PSN не суміщений', 'Oracle DB зависає; MnT Collector зупиняє запис', 'Очистити бекапи `localdisk:`, вимкнути `DEBUG`, purge MnT']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Live Logs відстають на 20–45 хвилин від реальних 802.1X-автентифікацій, хоча комутатори Catalyst показують миттєвий `Authc Success`',
          causes: [
            'На комутаторах Catalyst залишився параметр `aaa accounting update periodic 1` (або `5`), що завалює MnT Collectors зайвими проміжними оновленнями від десятків тисяч клієнтів.',
            'Високе очікування диска (`iowait`) на віртуальній машині MnT через спільне повільне сховище SAN або завелику неочищену базу MnT.'
          ],
          resolution: [
            'Перевірте всі NAD на наявність `aaa accounting update newinfo periodic 1440`, переконайтеся, що ВМ MnT відповідає вимогам Cisco щодо SSD/NVMe IOPS (`>= 500+ IOPS` стабільно), і забезпечте 14–30-денний auto-purge MnT.'
          ]
        },
        {
          symptom:
            'Карантин pxGrid Adaptive Network Control (ANC) від фаєрволу/SIEM не відключає скомпрометований вузол, попри статус Connected у pxGrid',
          causes: [
            'Обидва вузли MnT деградували або пошук у MnT Active Session не зміг зіставити IP кінцевої точки з власником PSN, заблокувавши надсилання CoA.'
          ],
          resolution: [
            'Перевірте `show application status ise` на обох вузлах MnT щодо здоров\'я `MnT Log Processor` і переконайтеся, що `SISF device-tracking` + `RADIUS Accounting Start` реально передали IP клієнта в MnT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли обидва вузли Primary і Secondary ISE MnT одночасно виходять із ладу, які можливості ISE відмовляють миттєво та чому автентифікації 802.1X/MAB на Catalyst продовжують проходити успішно?',
          a: 'Live Logs, звіти відповідності MnT, пошуки Active Session і міжвузлові тригери CoA/pxGrid ANC відмовляють одразу, бо телеметрія та глобальний індекс сесій розміщені на MnT. Водночас PSN автентифікують 802.1X/MAB безпосередньо за своїми локальними репліками БД політик/ідентичностей і локальними з\'єднаннями AD без запиту до MnT — тож доступ на портах комутаторів зберігається.',
        },
        {
          q: 'Як занадто агресивний таймер RADIUS Accounting Interim-Update на комутаторах/WLC (наприклад, 60 секунд на 80 000 кінцевих точок) може паралізувати продуктивність ISE MnT і забити розділи /opt?',
          a: 'Кожні 60 секунд 80 000 кінцевих точок генерують понад `1 330` пакетів RADIUS Accounting-Interim на секунду, навіть перебуваючи в простої. PSN перетворюють кожне оновлення на syslog-повідомлення для запису в таблиці Oracle на MnT — вичерпуючи IOPS диска, затримуючи Live Logs на десятки хвилин і швидко заповнюючи `/opt`, якщо не застосовувати `newinfo periodic 1440`.',
        },
        {
          q: 'Чому дії ISE CoA, ініційовані через pxGrid ANC або MnT Live Logs, можуть падати під час збою Primary MnT, навіть якщо сам вузол PSN, що обслуговує комутатор, повністю справний?',
          a: 'Коли зовнішній клієнт SIEM/pxGrid або адміністратор запускає карантин ANC за IP чи MAC, ISE звертається до каталогу MnT Session Directory, щоб з\'ясувати, ЯКИЙ PSN володіє `Audit-Session-ID` цього пристрою. Якщо MnT лежить або відстає через чергу accounting, ISE не може визначити відповідальний PSN для надсилання `CoA` (`UDP/1700`).',
        },
        {
          q: 'Яка безпечна операційна послідовність звільнення вузла ISE MnT, де файлова система бази даних /opt досягла 95%, без пошкодження Oracle DB і зупинки автентифікації на PSN?',
          a: 'Спершу вимкніть усі залишені категорії журналювання `DEBUG` в ISE, видаліть застарілі локальні бекапи й пакети підтримки з `localdisk:` і придушіть шторми `aaa accounting` на комутаторах; далі скористайтеся штатним `Data Purging` в Admin GUI ISE або CLI `application configure ise` (`Purge/Reset M&T DB`) — ніколи не видаляючи сирі файли Oracle `.dbf` із root shell.',
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відпрацювання придушення шторму Accounting та перевірка виживання без MnT',
        objectives: [
          'Переконатися, що `aaa accounting update newinfo periodic 1440` надсилає оновлення Accounting лише при змінах TLV/IP.',
          'Зафіксувати нульову відмову 802.1X при призупиненні приймання логів на MnT.'
        ],
        steps: [
          'Налаштуйте `aaa accounting update newinfo periodic 1440` та `suppress null-username` на лабораторному Catalyst 9300.',
          'Автентифікуйте клієнта і перевірте `show accounting` + ISE MnT Live Logs для підтвердження миттєвого `Start` та прив\'язки `IP` через `device-tracking`.',
          'Тимчасово зупиніть сервіс MnT у лабораторії (`application stop ise` на лабораторному MnT або заблокуйте `20514`), автентифікуйте другого клієнта на PSN і підтвердьте миттєвий `Access-Accept` без затримок.'
        ]
      }
    },
    {
      title: 'Awaria ISE MnT, kolejki replikacji Active/Active Syslog, burze Accounting i przetrwanie wyczerpania dysku',
      designBrief:
        'Zapobiegaj zatorom Oracle DB na MnT i wyczerpaniu partycji `/opt` w klastrach ISE na 100 000 punktów końcowych poprzez analizę strumienia Active/Active MnT syslog, burz RADIUS Accounting interim, wpływu na katalog sesji pxGrid/ANC oraz bezpieczne procedury odzyskiwania miejsca na dysku.',
      overview:
        'Węzły Cisco ISE Monitoring & Troubleshooting (MnT) odbierają wysokowydajne strumienie syslog RADIUS/TACACS+ z każdego PSN, utrzymują bieżący katalog Active Sessions oraz zasilają Live Logs, raporty zgodności i wyszukiwania dla CoA/ANC z poziomu MnT. W odróżnieniu od PAN (Active/Standby), Primary i Secondary MnT pracują w trybie **Active/Active** — każdy PSN wysyła telemetrię syslog (`UDP/20514` lub TLS `TCP/20514`) jednocześnie do obu MnT. Choć utrata jednego, a nawet OBU węzłów MnT nigdy nie blokuje uwierzytelniania stacji przez PSN, awaria MnT oślepia Live Logs, przerywa wyszukiwania CoA/pxGrid kierowane przez MnT i najczęściej wynika z **burz RADIUS Accounting interim** albo niekontrolowanego zapełnienia przestrzeni tabel w lokalnym `/opt`.',
      keyConcepts: [
        {
          term: 'Odbiór Active/Active MnT Syslog oraz lokalne buforowanie na PSN',
          detail:
            'Węzły PSN wysyłają wewnętrzne rekordy syslog RÓWNOLEGLE zarówno do Primary, jak i Secondary MnT. Gdy Primary MnT pada, Secondary MnT posiada już bieżącą telemetrię sesji i automatycznie obsługuje Live Logs/Raporty z Admin GUI. Jeśli znikną OBA MnT, PSN kolejkują lub zrzucają wychodzącą telemetrię po przepełnieniu lokalnych buforów — uwierzytelnianie (`802.1X`/`MAB`) działa dalej bez zmian, lecz Live Logs stają się ślepe.'
        },
        {
          term: 'Burze aktualizacji okresowych RADIUS Accounting (`RFC 2866`) i dostrajanie `newinfo`',
          detail:
            'Włączenie agresywnego `aaa accounting update periodic 5` (co 5 minut) dla 100 000 stacji generuje nieustannie ~333 pakiety accounting/s nawet przy zerowych zmianach stanu stacji — wysycając wątki accounting na PSN i zatykając IOPS Oracle DB na MnT! Produkcyjne konfiguracje Catalyst MUSZĄ używać `aaa accounting update newinfo periodic 1440` (wysyłka aktualizacji wyłącznie przy zmianie Device-Sensor/IP plus 24-godzinny keepalive) wraz z `aaa accounting suppress null-username`.'
        },
        {
          term: 'Wpływ katalogu sesji MnT na CoA, Guest i pxGrid ANC',
          detail:
            'Choć węzły PSN śledzą własny lokalny stan RADIUS/CoA dla natychmiastowych przejść CWA/Posture, operacje międzywęzłowe — takie jak kwarantanna Threat-Centric NAC (`pxGrid ANC` po IP/MAC), rozłączanie przez Guest Admin między węzłami klastra lub "Force CoA" wywołane z Live Logs w Admin GUI — odpytują **MnT Active Session Directory**, aby ustalić, który PSN obsługuje dane urządzenie! Utrata obu MnT blokuje wykrywanie międzywęzłowego CoA.'
        },
        {
          term: 'Wyczerpanie systemu plików `/opt` w ISE oraz mechanika Auto-Purge',
          detail:
            'ISE przechowuje bazę Oracle MnT, lokalne kopie zapasowe oraz logi w `/opt`. Gdy `show disks` osiąga `>= 80–90%` (często z powodu wyłączonego MnT Data Purge, pozostawionego poziomu `DEBUG` rozdymającego `ise-psc.log` lub zalegających kopii na `/localdisk`), przestrzenie tabel Oracle zamarzają lub procesy Java MnT wywracają się (`Database Server` down) — blokując raportowanie i grożąc niestabilnością węzła bez kontrolowanego czyszczenia.'
        },
        {
          term: 'Przekierowanie do zewnętrznego SIEM (`Remote Syslog`) vs lokalna retencja MnT',
          detail:
            'Zamiast trzymać szczegółowe logi uwierzytelniania z ponad 180 dni w bazie Oracle MnT (co rozbudowuje dysk do terabajtów i wydłuża okna aktualizacji), utrzymuj krótką lokalną retencję MnT (`14–30 dni`) i przekazuj strukturalny syslog przez TLS/UDP do zewnętrznego SIEM (Splunk/Sentinel/QRadar) pod długoterminowy audyt zgodności.'
        }
      ],
      architectureDetails: [
        'Architektura i wyjaśnienie na rozmowie rekrutacyjnej: Główni inżynierowie traktują wymiarowanie MnT jako **problem IOPS i retencji dyskowej**, a nie samą moc CPU. Pojedynczy przełącznik z `aaa accounting update periodic 1` albo zostawiony poziom logowania `DEBUG` w ISE potrafią zagłodzić zapisy Oracle na MnT całego klastra. Odseparowanie dedykowanych urządzeń MnT (`SNS-3655`/`3755`) na szybkich macierzach SSD/NVMe — w ścisłej parze Active/Active Primary + Secondary MnT z wysyłką do zewnętrznego SIEM — chroni PAN i PSN przed wtórnymi skutkami burz logów.',
        'Wymagania wstępne: Wdróż `aaa accounting update newinfo periodic 1440` oraz `aaa accounting suppress null-username` na wszystkich 2 000 przełącznikach; ustaw retencję `Data Purging` MnT na `14–30 dni` i zweryfikuj harmonogram codziennego czyszczenia; skonfiguruj zewnętrzne repozytorium SFTP/NFS dla kopii zapasowych (nigdy nie zostawiaj wielogigabajtowych backupów w `/localdisk` na stałe!); i ustaw cele zewnętrznego SIEM syslog wraz z alertami zapełnienia dysku przez SNMP/API (`ostrzeżenie przy 70%, stan krytyczny przy 80%`).',
        'Ograniczenia platformy: Cisco ISE dopuszcza maksymalnie DWA węzły MnT (Primary + Secondary) w jednym klastrze. Nadmierny `RADIUS Accounting` CPS lub rozrośnięta baza MnT bezpośrednio wydłużają okna aktualizacji/kopii zapasowych ISE z 45 minut do ponad 6 godzin — a zapełnienie `/opt` w 100% zatrzymuje bazę Oracle DB, wymagając czasem resetu lub czyszczenia bazy MnT przez `application configure ise`.',
        'Ostrzeżenie o ryzyku operacyjnym: NIGDY nie zostawiaj włączonego poziomu `DEBUG` na kategoriach ISE `Log Categories` (`RADIUS`, `Profiler`, `Runtime-AAA`) na produkcyjnych PSN zamiast powrotu do `WARN`/`INFO` — logi debugowe wypełniają `/opt` w ciągu godzin i wywołują fałszywe przeciążenie MnT! Podobnie nigdy nie usuwaj ręcznie plików `.dbf` bazy Oracle z powłoki root; zawsze używaj oficjalnego CLI Cisco ISE (`application configure ise` / usuwanie archiwów `delete`) lub procedur czyszczenia zatwierdzonych przez TAC.',
        'Deterministyczne wycofanie (Rollback): Jeśli zajętość dysku MnT przekroczy `85%` podczas burzy accounting, natychmiast wydłuż interwały `periodic` accounting na przełącznikach (`1440`) przez Ansible/Catalyst Center, przywróć wszystkie aktywne poziomy `DEBUG` w ISE do `WARN`, usuń stare lokalne backupy/zrzuty z `localdisk:/`, skróć retencję MnT (`7–14 dni`) wymuszając natychmiastowe czyszczenie i potwierdź stabilizację `show disks` + `show application status ise` przed restartem procesów `ise` na węźle MnT.'
      ],
      cliTitles: [
        'Catalyst 9300: zapobieganie burzy Accounting i ograniczanie aktualizacji Device-Sensor',
        'Kondycja dysku ISE MnT, stan procesów i diagnostyka czyszczenia + symulowany wynik'
      ],
      expected:
        'Simulated evidence: Polecenie `show disks` wykrywa `/opt` zajęte w `88%` podczas burzy accounting/debug, gdy PSN nadal uwierzytelniają stacje; usunięcie przestarzałych kopii lokalnych, wyłączenie logowania `DEBUG` oraz ustawienie `aaa accounting update newinfo periodic 1440` obniża zajętość `/opt` do `41%` przy czystej pracy `MnT Log Collector/Processor`.',
      comparisonTable: {
        title: 'Scenariusze awarii MnT i operacyjne działania naprawcze',
        headers: ['Warunek awarii', 'Wpływ na uwierzytelnianie PSN', 'Wpływ na Live Logs / ANC / CoA', 'Podstawowe działanie naprawcze'],
        rows: [
          ['Primary MnT padł; Secondary UP', 'Brak (0 strat)', 'GUI płynnie pokazuje telemetrię Secondary MnT', 'Napraw/wymień Primary MnT; zresynchronizuj'],
          ['Oba Primary i Secondary MnT padły', 'Brak (0 strat)', 'Live Logs ciemne; międzywęzłowe GUI/ANC CoA zawodzi', 'Przywróć co najmniej jeden MnT; sprawdź bufory PSN'],
          ['Burza Accounting (`periodic 1–5`)', 'Wysokie obciążenie kolejki acct PSN', 'Skok IOPS DB MnT i opóźnienia Live Logs', 'Wymuś `aaa accounting update newinfo periodic 1440`'],
          ['Partycja `/opt` zapełniona >= 90%', 'Auth ok poza współdzielonym PSN', 'Oracle DB staje; MnT Collector przerywa zapis', 'Usuń backupy `localdisk:`, wyłącz `DEBUG`, purge MnT']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'ISE Live Logs są opóźnione o 20–45 minut względem bieżących uwierzytelnień 802.1X, mimo że przełączniki Catalyst pokazują natychmiastowe `Authc Success`',
          causes: [
            'Na przełącznikach Catalyst pozostawiono `aaa accounting update periodic 1` (lub `5`), zalewając MnT Collectors zbędnymi aktualizacjami okresowymi z dziesiątek tysięcy stacji.',
            'Wysokie opóźnienia dyskowe (`iowait`) maszyny wirtualnej MnT przez współdzieloną wolną macierz SAN lub nadmiernie rozrośniętą, nieczyszczoną bazę MnT.'
          ],
          resolution: [
            'Zweryfikuj wszystkie NAD pod kątem `aaa accounting update newinfo periodic 1440`, potwierdź spełnienie wymogów Cisco SSD/NVMe IOPS dla VM MnT (`>= 500+ IOPS` ciągle) i wymuś automatyczne czyszczenie MnT co 14–30 dni.'
          ]
        },
        {
          symptom:
            'Kwarantanna pxGrid Adaptive Network Control (ANC) wyzwalana przez zaporę/SIEM nie rozłącza skompromitowanego hosta mimo statusu Connected w pxGrid',
          causes: [
            'Oba węzły MnT są zdegradowane albo wyszukiwanie w MnT Active Session nie powiązało adresu IP punktu końcowego z właściwym węzłem PSN, blokując wysłanie CoA.'
          ],
          resolution: [
            'Sprawdź `show application status ise` na obu węzłach MnT pod kątem kondycji `MnT Log Processor` oraz potwierdź, że `SISF device-tracking` + `RADIUS Accounting Start` faktycznie dostarczyły IP klienta do MnT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy oba węzły Primary i Secondary ISE MnT przestają działać jednocześnie, które funkcje ISE zawodzą natychmiast i dlaczego uwierzytelnianie 802.1X/MAB na Catalyst dalej przechodzi pomyślnie?',
          a: 'Live Logs, raporty zgodności MnT, wyszukiwanie Active Session oraz międzywęzłowe wywołania CoA/pxGrid ANC zawodzą natychmiast, ponieważ telemetria i globalny indeks sesji rezydują na MnT. Natomiast węzły PSN uwierzytelniają 802.1X/MAB bezpośrednio na podstawie swoich lokalnych replik bazy polityk/tożsamości i lokalnych połączeń z AD bez odpytywania MnT — więc dostęp na portach przełączników pozostaje nienaruszony.',
        },
        {
          q: 'W jaki sposób zbyt agresywny licznik RADIUS Accounting Interim-Update na przełączniku/WLC (np. 60 sekund przy 80 000 punktów końcowych) może sparaliżować wydajność ISE MnT i zapełnić partycje /opt?',
          a: 'Co 60 sekund 80 000 punktów końcowych generuje ponad `1 330` pakietów RADIUS Accounting-Interim na sekundę nawet w pełnej bezczynności. Węzły PSN zamieniają każdą aktualizację na rekord syslog zapisywany w tabelach Oracle MnT — wyczerpując IOPS dysku, opóźniając Live Logs o dziesiątki minut i szybko zapełniając `/opt`, jeśli nie wdrożono `newinfo periodic 1440`.',
        },
        {
          q: 'Dlaczego akcje ISE CoA wywoływane przez pxGrid ANC lub MnT Live Logs mogą zawieść w trakcie awarii Primary MnT nawet wtedy, gdy węzeł PSN obsługujący przełącznik jest w pełni sprawny?',
          a: 'Gdy zewnętrzny SIEM/klient pxGrid lub administrator zleca kwarantannę ANC po IP lub MAC, ISE odpytuje katalog MnT Session Directory, aby ustalić, KTÓRY PSN jest właścicielem `Audit-Session-ID` tej stacji. Jeśli MnT nie działa lub ma duże opóźnienie przez zator accounting, ISE nie odnajduje właściwego PSN do wysłania `CoA` (`UDP/1700`).',
        },
        {
          q: 'Jaka jest bezpieczna sekwencja operacyjna odzyskiwania miejsca na węźle ISE MnT, którego system plików bazy danych /opt osiągnął 95%, bez uszkodzenia Oracle DB i przerywania uwierzytelniania PSN?',
          a: 'Najpierw wyłącz wszystkie pozostawione kategorie logowania `DEBUG` w ISE, wyczyść stare lokalne kopie i paczki diagnostyczne z `localdisk:` oraz stłum burze `aaa accounting` na przełącznikach; następnie użyj wbudowanego `Data Purging` w Admin GUI ISE lub polecenia CLI `application configure ise` (`Purge/Reset M&T DB`) — nigdy nie usuwając surowych plików `.dbf` Oracle z powłoki root.',
        }
      ],
      labExercise: {
        title: 'Ćwiczenie: przetestowanie tłumienia burzy Accounting i weryfikacja odporności przy utracie MnT',
        objectives: [
          'Zweryfikować, że `aaa accounting update newinfo periodic 1440` wysyła aktualizacje Accounting tylko przy zmianach TLV/IP.',
          'Zaobserwować zerową przerwę w 802.1X przy wstrzymaniu odbioru logów na MnT.'
        ],
        steps: [
          'Skonfiguruj `aaa accounting update newinfo periodic 1440` oraz `suppress null-username` na laboratoryjnym Catalyst 9300.',
          'Uwierzytelnij stację i sprawdź `show accounting` + ISE MnT Live Logs, potwierdzając natychmiastowy `Start` i powiązanie `IP` przez `device-tracking`.',
          'Zatrzymaj tymczasowo usługę MnT w laboratorium (`application stop ise` na labowym MnT lub zablokuj `20514`), uwierzytelnij drugie urządzenie na PSN i potwierdź natychmiastowe `Access-Accept` bez opóźnień.'
        ]
      }
    }
  );
})();
