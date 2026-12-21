// Batch 5D.1 Cisco Catalyst SD-WAN — Subcategory: sdwan-identities-onboarding Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, JSON keys, protocol names, RFCs, IP addresses & acronyms in English.
// Never includes cliConfigs inside i18n overlays.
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
    'sdwan-identities-onboarding',
    {
      name: 'Ідентифікація SD-WAN, PKI, підключення та тріаж площини керування',
      summary:
        'Проєктування System IP/Site ID/Org Name, автоматизований CA проти Enterprise CA PKI, синхронізація SUDI/TPM і білих списків, PnP/ZTP і початковий запуск в ізольованих мережах, керівні тунелі DTLS проти TLS, HA Validator, Controller Groups, NAT/STUN, ротація сертифікатів, матриці міжмережевого екрана та діагностика завислих станів.'
    },
    {
      name: 'Tożsamość SD-WAN, PKI, przyłączanie i triaż płaszczyzny sterowania',
      summary:
        'Projektowanie System IP/Site ID/Org Name, automatyczny CA vs Enterprise CA PKI, synchronizacja SUDI/TPM i białych list, PnP/ZTP oraz rozruch w sieciach izolowanych, tunele sterujące DTLS vs TLS, HA Validator, Controller Groups, NAT/STUN, rotacja certyfikatów, macierze zapory i diagnostyka stanów zatrzymanych.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-onb-system-ip-site-id
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-system-ip-site-id',
    {
      title: 'Правила вибору System IP, Site ID та Organization Name для глобальних компаній',
      designBrief:
        'Установіть постійні глобальні правила найменування й нумерації без конфліктів для System IP, Site ID та Organization Name — трьох незмінних складників ідентифікації кожної мережі Cisco Catalyst SD-WAN.',
      overview:
        'Перед генерацією першого сертифіката або Day-0 конфігурації кожна мережа Catalyst SD-WAN фіксує три базові ідентифікатори: **System IP**, **Site ID** та **Organization Name**. Помилка в їхньому виборі призводить до болісної та руйнівної перебудови — адже `system-ip` виступає постійним overlay Router-ID, `site-id` керує придушенням тунелів площини даних, а `organization-name` криптографічно вшивається в сертифікати X.509.',
      keyConcepts: [
        {
          term: 'System IP (Router-ID, НЕ маршрутизована адреса!)',
          detail:
            '32-бітовий ідентифікатор у форматі IPv4 (блок RFC 1918 `10.100.x.x` або `172.31.x.x`), унікальний для **кожного вузла в усій мережі** (Manager, Controller, Validator, WAN Edge). Він **не** повинен бути доступним чи пінгованим у жодній таблиці маршрутизації — він працює як OSPF/BGP Router-ID, прив’язуючи **TLOC** (`System-IP + Color + Encap`).'
        },
        {
          term: 'Site ID (придушення тунелів і ключ політик)',
          detail:
            '32-бітове ціле число (від `1` до `4,294,967,295`), що об’єднує маршрутизатори одного майданчика. **Критичне правило**: два маршрутизатори з **однаковим `site-id`** *ніколи* не побудують тунелі даних IPsec один до одного через WAN (передбачається наявність локальної зв’язності LAN у межах майданчика). Значення Site ID також формують усі **Site-List** у централізованих політиках!'
        },
        {
          term: 'Organization Name (незмінний криптографічний рядок)',
          detail:
            '**Чутливий до регістру** рядок, що відповідає полю **OU / O** сертифіката кожного пристрою (`"CORP-PROD-ORG"`). Якщо відрізняється хоча б одна літера, пробіл або регістр, взаємна перевірка сертифікатів DTLS миттєво завершується збоєм на Validator, Manager і Controller.'
        }
      ],
      architectureDetails: [
        {
          title: 'Структурована глобальна схема розподілу',
          detail:
            'Закладайте числовий **зміст** у Site ID для швидкої експлуатації та групування політик через regex/діапазони — наприклад: `100–199` = Control Plane та DC Hubs (`100`=EU DC1, `101`=EU DC2), `1000–1999` = заводи EMEA, `2000–2999` = офіси EMEA, `3000–3999` = AMER, `4000–4999` = APAC. Дзеркально відобразіть цю саму схему регіону/типу в октетах System IP.'
        },
        {
          title: 'Пастка кількох маршрутизаторів на майданчику (однаковий vs різний Site ID)',
          detail:
            'Призначайте **однаковий `site-id`** двом HA-маршрутизаторам, які поділяють фізичну LAN або комутатор ядра в одній будівлі. Призначайте **різні `site-id`**, якщо два маршрутизатори розташовані в окремих будівлях без прямого L2/L3-резервного каналу — інакше вони відмовляться будувати тунелі IPsec і ізолюють обидві будівлі!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна **`organization-name`** у робочій мережі вимагає **перевипуску кожного сертифіката** на Manager, Controller, Validator та всіх граничних вузлах WAN — фактично це масштабний простій із повною заміною. Зміна `system-ip` на робочому маршрутизаторі розриває всі сесії керування/BFD/OMP і стирає прив’язки ідентичності в шаблонах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Ведіть **авторитетну таблицю IPAM/SSOT** (NetBox/Git YAML), яка через CI/CD перевіряє відсутність дублікатів `system-ip` або випадкових колізій `site-id` *до* генерації CSV-файлів початкового запуску Manager чи змінних Terraform.'
        }
      ],
      cliTitles: [
        'Перевірка тріади ідентифікації на робочому cEdge (Simulated evidence)',
        'Перевірка придушення внутрішньо-ЦОД overlay-тунелів за однаковим Site-ID (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` демонструє точний збіг `organization-name`, унікальний `system-ip` з RFC 1918 та цільовий `site-id`; `show sdwan bfd sessions` підтверджує нуль зайвих тунелів між суміщеними HA-маршрутизаторами з однаковим `site-id`.',
      troubleshooting: [
        {
          symptom: 'Два філіальні маршрутизатори в кампусі не можуть взаємодіяти через SD-WAN після заміни одного шасі',
          causes: [
            'Замінний маршрутизатор випадково отримав **той самий `site-id`**, що й окрема віддалена будівля без резервного LAN-з’єднання.',
            'У CSV-файлі шаблону призначено дубльований **`system-ip`**, що спричиняє флапінг OMP і керівних з’єднань.'
          ],
          resolution: [
            'Перевірте `show sdwan control local-properties` та Manager Device Inventory на наявність дубліката `system-ip` або небажаного збігу `site-id`.',
            'Виправте конфліктну змінну в Manager, повторно застосуйте шаблон і перевірте встановлення сесій BFD.'
          ]
        },
        {
          symptom: 'Керівні з’єднання завершуються помилкою `certificate organization mismatch` під час Day-0 підключення',
          causes: [
            'Описка або невідповідність регістру в `organization-name` (наприклад, `Corp-Prod-Org` замість `CORP-PROD-ORG`).'
          ],
          resolution: [
            'Перевірте точний рядок у полі Subject OU/O через `show certificate installed` на Validator/Manager.',
            'Оновіть Day-0 конфігурацію граничного маршрутизатора до посимвольного збігу (із урахуванням регістру).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Таблиця розподілу Enterprise System IP та Site ID',
        objectives: [
          'Спроєктувати глобальний стандарт нумерації без колізій для понад 2 000 майданчиків',
          'Чітко закодувати регіон і роль у діапазони Site ID'
        ],
        steps: [
          'Зарезервуйте один виділений блок RFC 1918 `/16` виключно для System IP (ніколи не анонсувати в користувацькі таблиці маршрутизації).',
          'Виділіть діапазони Site ID для Controller, DC Hub, заводів, офісів, хмарних VPC (`AWS/Azure`) та Lab/Staging.',
          'Задокументуйте суворе правило, що розмежовує HA-маршрутизатори одного майданчика (спільний `site-id`) і незалежні будівлі (унікальний `site-id`).'
        ]
      },
      interviewQA: [
        {
          q: 'Чи повинен `system-ip` у Catalyst SD-WAN пінгуватися або анонсуватися в BGP/OSPF?',
          a: 'B1-B2: Ні, це лише унікальний ідентифікатор маршрутизатора, а не маршрутизована мережева адреса. Деталі Senior: `system-ip` — це 32-бітовий ідентифікатор у форматі IPv4, який використовується внутрішньо для прив’язки TLOC (`System-IP + Color + Encap`) та сесій OMP. Виділення окремого немаршрутизованого блоку RFC 1918 (наприклад, `10.100.0.0/16`) запобігає перетину з робочими користувацькими підмережами.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо двом окремим офісам випадково призначити однаковий `site-id`?',
          a: 'B1-B2: Вони відмовляться будувати тунелі SD-WAN один до одного й втратять пряму зв’язність. Деталі Senior: SD-WAN придушує тунелі даних IPsec/BFD між граничними вузлами з однаковим `site-id`, вважаючи, що вони вже об’єднані локальною LAN будівлі. Це ідеально для пари HA-маршрутизаторів в одній серверній, але повністю ламає маршрутизацію між ізольованими будівлями.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `organization-name` вважається незмінним рішенням першого дня (Day-0)?',
          a: 'B1-B2: Тому що ця назва вшивається безпосередньо в сертифікати безпеки всієї мережі. Деталі Senior: Кожен вузол керування та граничний маршрутизатор WAN перевіряє точний, чутливий до регістру `organization-name` за полем Subject (`O`/`OU`) сертифіката X.509 під час взаємної автентифікації DTLS/TLS. Зміна на робочій мережі змушує перевипустити й розгорнути нові сертифікати на кожен пристрій.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо архітекторам кодувати регіон і тип майданчика безпосередньо в діапазони `site-id`?',
          a: 'B1-B2: Це робить централізовані політики та діагностику значно зрозумілішими й зручнішими для автоматизації. Деталі Senior: Використання структурованих блоків (наприклад, `100–199` Hub, `1000–1999` заводи EMEA, `2000–2999` офіси EMEA) дозволяє задавати чисті Site-List за діапазонами, миттєво виявляти помилки маршрутизації у виводі `show sdwan omp` та забезпечувати регіональну прив’язку до концентраторів без ручного пошуку в таблицях.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Zasady doboru System IP, Site ID i Organization Name w firmach globalnych',
      designBrief:
        'Ustal trwałe globalne reguły nazewnictwa i numeracji bez kolizji dla System IP, Site ID i Organization Name — trzech niezmiennych elementów tożsamości każdej sieci Cisco Catalyst SD-WAN.',
      overview:
        'Przed wygenerowaniem pierwszego certyfikatu lub konfiguracji Day-0 każda sieć Catalyst SD-WAN blokuje trzy podstawowe identyfikatory: **System IP**, **Site ID** oraz **Organization Name**. Błąd w ich doborze skutkuje bolesną i destrukcyjną przebudową — ponieważ `system-ip` działa jako trwały Router-ID warstwy overlay, `site-id` steruje tłumieniem tuneli płaszczyzny danych, a `organization-name` jest kryptograficznie osadzone w certyfikatach X.509.',
      keyConcepts: [
        {
          term: 'System IP (Router-ID, NIE adres trasowalny!)',
          detail:
            '32-bitowy identyfikator w formacie IPv4 (blok RFC 1918 `10.100.x.x` lub `172.31.x.x`), unikalny dla **każdego węzła w całym fabricu** (Manager, Controller, Validator, WAN Edge). **Nie** musi być osiągalny ani pingowalny w żadnej tablicy routingu — działa jak Router-ID w OSPF/BGP, kotwicząc **TLOC** (`System-IP + Color + Encap`).'
        },
        {
          term: 'Site ID (tłumienie tuneli i klucz polityk)',
          detail:
            '32-bitowa liczba całkowita (`1` do `4,294,967,295`) grupująca współlokowane routery. **Kluczowa zasada**: dwa routery o **dokładnie tym samym `site-id`** *nigdy* nie zestawią ze sobą tuneli danych IPsec przez WAN (zakłada się istnienie lokalnej łączności LAN w obrębie lokalizacji). Site ID napędzają również każdą **Site-List** w politykach scentralizowanych!'
        },
        {
          term: 'Organization Name (niezmienny ciąg kryptograficzny)',
          detail:
            'Ciąg **wrażliwy na wielkość liter**, zgodny z polem **OU / O** certyfikatu każdego urządzenia (`"CORP-PROD-ORG"`). Jeśli różni się choćby jedna litera, spacja lub wielkość znaku, wzajemna weryfikacja certyfikatów DTLS natychmiast kończy się błędem na Validator, Manager i Controller.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ustrukturyzowany globalny schemat alokacji',
          detail:
            'Zaprojektuj liczbowe **znaczenie** w Site ID dla szybkiej pracy operacyjnej i grupowania polityk przez regex/zakresy — np.: `100–199` = Control Planes i DC Hubs (`100`=EU DC1, `101`=EU DC2), `1000–1999` = zakłady EMEA, `2000–2999` = biura EMEA, `3000–3999` = AMER, `4000–4999` = APAC. Odzwierciedl ten sam schemat regionu/typu w oktetach System IP.'
        },
        {
          title: 'Pułapka wielu routerów w oddziale (ten sam vs różny Site ID)',
          detail:
            'Przypisz **ten sam `site-id`** parze routerów HA współdzielących fizyczną sieć LAN lub przełącznik rdzeniowy w jednym budynku. Przypisz **różne `site-id`**, jeśli dwa routery stoją w osobnych budynkach bez bezpośredniego połączenia L2/L3 — w przeciwnym razie odmówią zestawienia tuneli IPsec i odizolują oba budynki!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana **`organization-name`** w działającej sieci produkcyjnej wymaga **ponownego wydania każdego certyfikatu** na Manager, Controller, Validator oraz wszystkich routerach brzegowych WAN — w praktyce oznacza to pełną przerwę w działaniu. Zmiana `system-ip` na aktywnym routerze zrywa wszystkie sesje sterowania/BFD/OMP i czyści mapowania tożsamości w szablonach.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Utrzymuj **autorytatywną tabelę IPAM/SSOT** (NetBox/Git YAML) weryfikującą w CI/CD brak duplikatów `system-ip` i przypadkowych kolizji `site-id` *przed* wygenerowaniem plików CSV rozruchu Manager lub zmiennych Terraform.'
        }
      ],
      cliTitles: [
        'Weryfikacja triady tożsamości na produkcyjnym cEdge (Simulated evidence)',
        'Weryfikacja tłumienia tuneli overlay wewnątrz DC przy tym samym Site-ID (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` wykazuje dokładną zgodność `organization-name`, unikalny `system-ip` z RFC 1918 i docelowy `site-id`; `show sdwan bfd sessions` potwierdza zero zbędnych tuneli między współlokowanymi routerami HA o tym samym `site-id`.',
      troubleshooting: [
        {
          symptom: 'Dwa routery oddziałowe na kampusie nie komunikują się przez SD-WAN po wymianie jednego chassis',
          causes: [
            'Router zastępczy przypadkowo otrzymał **ten sam `site-id`** co osobny zdalny budynek bez lokalnego połączenia LAN.',
            'Zduplikowany **`system-ip`** przypisany w pliku CSV szablonu powodujący niestabilność (flapping) sesji OMP i sterujących.'
          ],
          resolution: [
            'Sprawdź `show sdwan control local-properties` oraz Manager Device Inventory pod kątem duplikatu `system-ip` lub niezamierzonej zgodności `site-id`.',
            'Popraw kolidującą zmienną w Manager, ponownie wypchnij szablon i zweryfikuj zestawienie sesji BFD.'
          ]
        },
        {
          symptom: 'Połączenia sterujące kończą się błędem `certificate organization mismatch` podczas przyłączania Day-0',
          causes: [
            'Literówka lub niezgodność wielkości liter w `organization-name` (np. `Corp-Prod-Org` zamiast `CORP-PROD-ORG`).'
          ],
          resolution: [
            'Sprawdź dokładny ciąg w polu Subject OU/O poleceniem `show certificate installed` na Validator/Manager.',
            'Zaktualizuj konfigurację Day-0 routera brzegowego, aby zgadzała się znak po znaku (z uwzględnieniem wielkości liter).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tabela alokacji Enterprise System IP i Site ID',
        objectives: [
          'Zaprojektować globalny standard numeracji bez kolizji dla ponad 2000 lokalizacji',
          'Czytelnie zakodować region i rolę w zakresach Site ID'
        ],
        steps: [
          'Zarezerwuj jeden dedykowany blok RFC 1918 `/16` wyłącznie na System IP (nigdy nie rozgłaszaj go w tablicach routingu użytkowników).',
          'Przydziel zakresy Site ID dla Controller, DC Hub, zakładów, biur, chmurowych VPC (`AWS/Azure`) oraz Lab/Staging.',
          'Udokumentuj ścisłą regułę rozdzielającą routery HA jednej lokalizacji (wspólny `site-id`) od niezależnych budynków (unikalny `site-id`).'
        ]
      },
      interviewQA: [
        {
          q: 'Czy `system-ip` w Catalyst SD-WAN musi odpowiadać na ping lub być rozgłaszany w BGP/OSPF?',
          a: 'B1-B2: Nie, to tylko unikalny identyfikator routera, a nie trasowalny adres sieciowy. Szczegóły Senior: `system-ip` to 32-bitowy identyfikator w formacie IPv4 używany wewnętrznie do kotwiczenia TLOC (`System-IP + Color + Encap`) i sesji OMP. Zarezerwowanie dedykowanego nietrasowalnego bloku RFC 1918 (np. `10.100.0.0/16`) zapobiega kolizjom z podsieciami użytkowników.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli dwóm osobnym biurom przypadkowo przypisze się ten sam `site-id`?',
          a: 'B1-B2: Odmówią one zestawienia tuneli SD-WAN między sobą i stracą bezpośrednią łączność. Szczegóły Senior: SD-WAN tłumi tunele danych IPsec/BFD między routerami brzegowymi o wspólnym `site-id`, zakładając, że łączy je lokalna sieć LAN budynku. Jest to idealne dla pary HA w jednej szafie, ale całkowicie psuje routing między odseparowanymi budynkami.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `organization-name` traktuje się jako niezmienną decyzję Day-0?',
          a: 'B1-B2: Ponieważ jest ona zaszyta bezpośrednio w certyfikatach bezpieczeństwa używanych w całej sieci. Szczegóły Senior: Każdy węzeł sterowania i router WAN weryfikuje dokładny, wrażliwy na wielkość liter `organization-name` względem pola Subject (`O`/`OU`) certyfikatu X.509 podczas wzajemnego uwierzytelniania DTLS/TLS. Zmiana w działającym fabricu wymusza ponowne wygenerowanie i wdrożenie certyfikatów na każdym urządzeniu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci powinni kodować region i typ lokalizacji bezpośrednio w zakresach `site-id`?',
          a: 'B1-B2: Dzięki temu scentralizowane polityki i diagnostyka są znacznie czytelniejsze i łatwiejsze w automatyzacji. Szczegóły Senior: Użycie uporządkowanych bloków (np. `100–199` Hub, `1000–1999` zakłady EMEA, `2000–2999` biura EMEA) pozwala definiować czyste Site-List według zakresów, błyskawicznie wykrywać błędy routingu w wynikach `show sdwan omp` i wymuszać regionalne powiązanie z koncentratorami bez ręcznego sprawdzania arkuszy.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-onb-pki-root-ent-ca
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-pki-root-ent-ca',
    {
      title: 'PKI площини керування — автоматизований CA Cisco, корпоративні кореневі й проміжні CA та ланцюжки довіри',
      designBrief:
        'Порівняйте автоматизований CA Cisco (Digicert/Symantec/Cisco PKI) із ланцюжками підписання корпоративних кореневих і проміжних CA для площин керування Catalyst SD-WAN, охопивши процедури CSR, закріплення набору довірених сертифікатів і відповідність вимогам ізольованих мереж.',
      overview:
        'Кожне керівне з’єднання в Cisco Catalyst SD-WAN — між Validator, Manager, Controller і WAN Edge — спирається на **взаємну автентифікацію сертифікатами X.509 (mTLS/DTLS)**. Архітектори обирають між **Cisco Automated CA** (найшвидший запуск, хмарне керування), **ручним Enterprise Root CA** або **Enterprise Intermediate CA (Manager-as-Sub-CA)** — що безпосередньо визначає комплаєнс безпеки, автоматизацію поновлення й масштаб зони впливу збоїв.',
      keyConcepts: [
        {
          term: 'Cisco Automated CA (типова хмарна модель)',
          detail:
            'У розгортаннях Cisco-Hosted Cloud Manager автоматично генерує CSR й отримує підписані сертифікати від **інтегрованого публічного/автоматизованого CA Cisco**. Не потрібні жодні ручні процедури підписання через OpenSSL/ADCS, а поновлення відбуваються автоматично.'
        },
        {
          term: 'Enterprise Root CA (офлайн / ізольовані мережі)',
          detail:
            'Високозахищені банки, державні установи та мережі OT підписують кожен CSR контролерів вручну через внутрішній **Microsoft ADCS / Vault / OpenSSL Root CA**. Кожен маршрутизатор і контролер повинен містити **повний ланцюжок Root + Intermediate CA** (`root-ca-chain.pem`) у власному сховищі довіри.'
        },
        {
          term: 'Enterprise Sub-CA (автоматичне підписання через Manager)',
          detail:
            'Manager працює як **проміжний/підлеглий CA (Intermediate/Subordinate CA)**, підписаний корпоративним Root CA. Кореневий ключ залишається офлайн у HSM, а Manager автоматично підписує сертифікати граничних маршрутизаторів і контролерів без ручних заявок при кожній заміні філіального пристрою.'
        }
      ],
      architectureDetails: [
        {
          title: 'Суворі поля сертифіката та Key Usage',
          detail:
            'Шаблони Enterprise CA **повинні** точно зберігати поля CSR: **Organization (`O`) / Organizational Unit (`OU`)**, що ідентично збігаються з `organization-name`, **Subject Alternative Name (SAN)** за потреби, а також **Extended Key Usage (EKU)**, який дозволяє як `Server Authentication`, так і `Client Authentication` (mTLS/DTLS).'
        },
        {
          title: 'Порядок у ланцюжку та довіра до проміжного CA',
          detail:
            'Під час використання Intermediate CA акуратно об’єднайте PEM-ланцюжок довіри (`Intermediate` → `Root`) без порожніх рядків і зайвих символів Windows CRLF. Відсутність проміжного сертифіката в довіреному ланцюжку будь-якого граничного вузла спричиняє помилки `CRTP/unknown CA` під час рукостискання.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не допускайте, щоб **розбіжність годинника NTP** виводила час нового маршрутизатора за межі терміну дії сертифіката (наприклад, апаратний годинник застряг на `2000-01-01`). Навіть ідеально підписаний сертифікат миттєво провалить перевірку з помилкою `certificate not yet valid` або `expired`, доки не виконається синхронізація NTP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час міграції Enterprise CA або ротації Root CA спершу встановіть **одночасно старий і новий сертифікати Root CA** в пакет `root-ca-chain` на всіх контролерах і граничних вузлах. Лише після того, як кожен пристрій довірятиме обом ланцюжкам, починайте перепідписувати кінцеві сертифікати й пізніше видаліть старий Root.'
        }
      ],
      cliTitles: [
        'Перевірка встановленого сертифіката площини керування та ланцюжка довіри (Simulated evidence)',
        'Перевірка ланцюжка Root CA та статусу чинності на контролері (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `certificate-validity` показує `Valid`, `root-ca-chain-status` має стан `Installed`, Issuer/Subject відповідають цільовому ланцюжку CA, а `show clock` синхронізовано суворо в межах вікна чинності `Not Before` / `Not After`.',
      troubleshooting: [
        {
          symptom: 'Щойно підписаний сертифікат Enterprise CA не встановлює DTLS-з’єднання на Controller',
          causes: [
            'У шаблоні сертифіката пропущено EKU `Client Authentication` (видано сертифікат лише для вебсервера).',
            'Ланцюжок Root CA завантажено на Manager без розсилання оновленого набору довірених сертифікатів на Validator/Controller/Edge.'
          ],
          resolution: [
            'Перевірте розширення підписаного сертифіката (`openssl x509 -text -noout`), переконавшись у наявності обох EKU (`TLS Web Server Authentication` і `TLS Web Client Authentication`) та точного `O`/`OU`.',
            'Завантажте повний PEM-пакет Root + Intermediate і запустіть **Sync Root Cert Chain** із Manager на всі контролери й граничні вузли.'
          ]
        },
        {
          symptom: 'Новий філіальний маршрутизатор із заводськими налаштуваннями відхиляє чинні сертифікати контролера одразу після розпакування',
          causes: [
            'Апаратний годинник маршрутизатора скинувся на 2000/2018 рік до досягнення сервера NTP, через що дійсні сертифікати позначаються як `not yet valid`.'
          ],
          resolution: [
            'Забезпечте передавання доступних серверів NTP через DHCP/bootstrap у VPN 0 до перевірки сертифікатів або вручну перевірте `show clock` у режимі відновлення.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: План ротації ланцюжка довіри з двома Root CA',
        objectives: [
          'Побудувати схему генерації CSR, підписання та встановлення ланцюжка довіри',
          'Виконати безперебійну послідовність ротації Root CA'
        ],
        steps: [
          'Перелічіть точні поля X.509, які перевіряють вузли площини керування SD-WAN (`O`/`OU`, `Not Before`/`After`, `EKU`, ланцюжок підписів).',
          'Задокументуйте 4-фазну ротацію з подвійною довірою: (1) додати новий Root CA, (2) розіслати пакет на всі вузли, (3) перепідписати кінцеві сертифікати, (4) вивести з експлуатації старий Root CA.',
          'Порівняйте операційне навантаження Cisco Automated CA, Enterprise Manual CA та Manager-as-Sub-CA.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому сертифікати Catalyst SD-WAN вимагають ОБИДВА Extended Key Usage (EKU) — Server Auth і Client Auth?',
          a: 'B1-B2: Тому що кожен пристрій підтверджує свою ідентичність іншій стороні, а не лише в один бік, як на звичайному вебсайті. Деталі Senior: Керівні тунелі використовують **взаємний DTLS/TLS (mTLS)**. Controller виступає як сервер, приймаючи підключення від граничних маршрутизаторів, і як клієнт під час обміну з Manager/Validator; відсутність будь-якого з EKU зриває взаємне рукостискання у суворих Enterprise CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Як замінити Enterprise Root CA, строк дії якого спливає, без зупинки глобальної мережі SD-WAN?',
          a: 'B1-B2: Зробіть так, щоб кожен пристрій довіряв одночасно старому й новому Root CA до початку випуску нових сертифікатів пристроїв. Деталі Senior: Додайте новий Root CA до наявного PEM-пакета ланцюжка довіри, розішліть його спершу на всі Manager, Validator, Controller і WAN Edge, перевірте `root-ca-chain-status Installed` на всьому парку, хвилями перепідпишіть кінцеві сертифікати й видаліть старий Root CA лише тоді, коли жоден пристрій його не використовує.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка операційна перевага роботи Manager у ролі Enterprise Intermediate Sub-CA?',
          a: 'B1-B2: Це дозволяє тримати головний Root CA безпечно в офлайні, поки Manager автоматично підписує сертифікати маршрутизаторів. Деталі Senior: Служба безпеки зберігає контроль над ключем офлайн-Root CA в HSM, підписує один обмежений у часі сертифікат Subordinate CA для Manager і усуває вузькі місця з ручними заявками CSR в ADCS під час кожної заміни чи поновлення філіального маршрутизатора.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому абсолютно новий cEdge може провалити перевірку сертифіката, навіть якщо підписаний сертифікат і Root CA на 100% правильні?',
          a: 'B1-B2: Тому що внутрішній годинник маршрутизатора може показувати неправильний час. Деталі Senior: Сертифікати X.509 мають суворі мітки `Not Before` / `Not After`. Якщо маршрутизатор завантажується з несинхронізованим годинником (наприклад, до того як NTP стане доступним у VPN 0), дійсні сертифікати виглядають простроченими або ще не чинними, що миттєво перериває рукостискання DTLS/TLS.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'PKI płaszczyzny sterowania — automatyczny CA Cisco, firmowe główne i pośrednie CA oraz łańcuchy zaufania',
      designBrief:
        'Porównaj automatyczny CA Cisco (Digicert/Symantec/Cisco PKI) z łańcuchami podpisywania firmowych głównych i pośrednich CA dla płaszczyzn sterowania Catalyst SD-WAN, uwzględniając procedury CSR, przypinanie zestawu zaufanych certyfikatów i zgodność z wymogami sieci izolowanych.',
      overview:
        'Każde połączenie sterujące w Cisco Catalyst SD-WAN — Validator, Manager, Controller i WAN Edge — opiera się na **wzajemnym uwierzytelnianiu certyfikatami X.509 (mTLS/DTLS)**. Architekci wybierają między **Cisco Automated CA** (najszybsze uruchomienie, zarządzanie chmurowe), **ręcznym Enterprise Root CA** lub **Enterprise Intermediate CA (Manager-as-Sub-CA)** — co bezpośrednio kształtuje zgodność bezpieczeństwa, automatyzację odnowień i zasięg potencjalnej awarii.',
      keyConcepts: [
        {
          term: 'Cisco Automated CA (domyślny model chmurowy)',
          detail:
            'W wdrożeniach Cisco-Hosted Cloud Manager automatycznie generuje żądania CSR i pobiera podpisane certyfikaty ze **zintegrowanego publicznego/automatycznego CA Cisco**. Nie są wymagane żadne ręczne procesy podpisywania w OpenSSL/ADCS, a odnowienia działają automatycznie.'
        },
        {
          term: 'Enterprise Root CA (offline / sieci izolowane)',
          detail:
            'Banki, instytucje rządowe i sieci OT o wysokich wymaganiach bezpieczeństwa podpisują każdy CSR kontrolera ręcznie w wewnętrznym **Microsoft ADCS / Vault / OpenSSL Root CA**. Każdy router i kontroler musi przechowywać **pełny łańcuch Root + Intermediate CA** (`root-ca-chain.pem`) w swoim magazynie zaufania.'
        },
        {
          term: 'Enterprise Sub-CA (podpisywanie zautomatyzowane przez Manager)',
          detail:
            'Manager działa jako **pośredni/podrzędny CA (Intermediate/Subordinate CA)** podpisany przez firmowy Root CA. Klucz główny pozostaje offline w HSM, natomiast Manager automatycznie podpisuje certyfikaty urządzeń brzegowych i kontrolerów bez ręcznych zgłoszeń przy każdej wymianie oddziału.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ścisłe pola certyfikatu i Key Usage',
          detail:
            'Szablony Enterprise CA **muszą** dokładnie zachować pola CSR: **Organization (`O`) / Organizational Unit (`OU`)** identyczne z `organization-name`, **Subject Alternative Name (SAN)** w razie potrzeby oraz **Extended Key Usage (EKU)** dopuszczające jednocześnie `Server Authentication` i `Client Authentication` (mTLS/DTLS).'
        },
        {
          title: 'Kolejność łańcucha i zaufanie do pośredniego CA',
          detail:
            'Przy korzystaniu z Intermediate CA połącz czysto łańcuch zaufania PEM (`Intermediate` → `Root`) bez pustych linii ani końcowych błędów Windows CRLF. Brak certyfikatu pośredniego w magazynie zaufania dowolnego węzła brzegowego wywołuje błędy `CRTP/unknown CA` podczas uzgadniania.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie dopuść, aby **odchylenie zegara NTP** przekroczyło granice ważności certyfikatu na fabrycznie nowym routerze (np. zegar sprzętowy zatrzymany na `2000-01-01`). Nawet idealnie podpisany certyfikat natychmiast zawiedzie walidację z błędem `certificate not yet valid` lub `expired` do czasu synchronizacji NTP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Podczas migracji Enterprise CA lub rotacji Root CA zainstaluj **najpierw oba certyfikaty — stary i nowy Root CA** równocześnie w pakiecie `root-ca-chain` na wszystkich kontrolerach i routerach brzegowych. Dopiero gdy każde urządzenie zaufa obu łańcuchom, rozpocznij ponowne podpisywanie certyfikatów końcowych i na końcu usuń wycofywany Root.'
        }
      ],
      cliTitles: [
        'Inspekcja zainstalowanego certyfikatu płaszczyzny sterowania i łańcucha zaufania (Simulated evidence)',
        'Weryfikacja łańcucha Root CA i statusu ważności na kontrolerze (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `certificate-validity` zgłasza `Valid`, `root-ca-chain-status` wykazuje `Installed`, Issuer/Subject odpowiadają docelowemu łańcuchowi CA, a `show clock` jest zsynchronizowany ściśle w oknie ważności `Not Before` / `Not After`.',
      troubleshooting: [
        {
          symptom: 'Nowo podpisany certyfikat Enterprise CA nie zestawia połączeń DTLS na Controller',
          causes: [
            'Szablon certyfikatu pominął EKU `Client Authentication` (wydano certyfikat wyłącznie serwerowy WWW).',
            'Łańcuch Root CA wgrano do Manager bez wypchnięcia zaktualizowanego pakietu zaufania do Validator/Controller/Edge.'
          ],
          resolution: [
            'Sprawdź rozszerzenia podpisanego certyfikatu (`openssl x509 -text -noout`), weryfikując obecność obu EKU (`TLS Web Server Authentication` oraz `TLS Web Client Authentication`) i zgodność `O`/`OU`.',
            'Wgraj kompletny pakiet PEM Root + Intermediate i uruchom **Sync Root Cert Chain** z Manager do wszystkich kontrolerów i urządzeń brzegowych.'
          ]
        },
        {
          symptom: 'Fabrycznie nowy router oddziałowy odrzuca ważne certyfikaty kontrolera tuż po rozpakowaniu',
          causes: [
            'Zegar sprzętowy routera był ustawiony domyślnie na rok 2000/2018 przed osiągnięciem serwera NTP, przez co ważne certyfikaty wyglądają na `not yet valid`.'
          ],
          resolution: [
            'Zapewnij w DHCP/bootstrap osiągalne serwery NTP w VPN 0 przed weryfikacją certyfikatów lub sprawdź ręcznie `show clock` w trybie odzyskiwania.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan rotacji łańcucha zaufania z dwoma Root CA',
        objectives: [
          'Rozpisać kroki generowania CSR, podpisywania i instalacji łańcucha zaufania',
          'Przeprowadzić bezprzerwową sekwencję wymiany Root CA'
        ],
        steps: [
          'Wypisz dokładne pola X.509 weryfikowane przez węzły sterujące SD-WAN (`O`/`OU`, `Not Before`/`After`, `EKU`, łańcuch podpisów).',
          'Udokumentuj 4-etapową rotację podwójnego zaufania: (1) dodanie nowego Root CA, (2) wypchnięcie pakietu do wszystkich węzłów, (3) ponowne podpisanie certyfikatów końcowych, (4) wycofanie starego Root CA.',
          'Porównaj narzut operacyjny modeli Cisco Automated CA, Enterprise Manual CA oraz Manager-as-Sub-CA.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego certyfikaty Catalyst SD-WAN wymagają OBU rozszerzeń EKU: Server Auth i Client Auth?',
          a: 'B1-B2: Ponieważ każde urządzenie potwierdza swoją tożsamość drugiej stronie, a nie tylko jednostronnie jak na zwykłej stronie WWW. Szczegóły Senior: Tunele sterujące wykorzystują **wzajemny DTLS/TLS (mTLS)**. Controller działa jako serwer przyjmujący połączenia od routerów brzegowych oraz jako klient w komunikacji z Manager/Validator; brak któregokolwiek EKU przerywa wzajemne uzgadnianie w restrykcyjnych Enterprise CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak wymienić wygasający Enterprise Root CA bez zatrzymywania globalnej sieci SD-WAN?',
          a: 'B1-B2: Spraw, aby każde urządzenie ufało jednocześnie staremu i nowemu Root CA, zanim zaczniesz wydawać nowe certyfikaty urządzeń. Szczegóły Senior: Dołącz nowy Root CA do istniejącego pakietu PEM łańcucha zaufania, wypchnij go najpierw na wszystkie Manager, Validator, Controller i WAN Edge, zweryfikuj `root-ca-chain-status Installed` w całej flocie, podpisz ponownie certyfikaty końcowe falami i usuń stary Root CA dopiero, gdy żadne urządzenie go nie prezentuje.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest korzyść operacyjna z uruchomienia Manager jako Enterprise Intermediate Sub-CA?',
          a: 'B1-B2: Pozwala trzymać główny Root CA bezpiecznie offline, podczas gdy Manager automatycznie podpisuje certyfikaty routerów. Szczegóły Senior: Zespół InfoSec zachowuje pełną pieczę nad kluczem offline Root CA w HSM, podpisuje jeden ograniczony czasowo certyfikat Subordinate CA dla Manager i unika zatorów ręcznych zgłoszeń CSR w ADCS przy każdej wymianie lub odnowieniu routera oddziałowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego fabrycznie nowy cEdge może nie przejść walidacji certyfikatu nawet wtedy, gdy podpisany certyfikat i Root CA są w 100% poprawne?',
          a: 'B1-B2: Ponieważ wewnętrzny zegar routera może wskazywać błędną datę. Szczegóły Senior: Certyfikaty X.509 mają ścisłe znaczniki czasu `Not Before` / `Not After`. Jeśli router uruchomi się z niezsynchronizowanym zegarem (np. zanim NTP dotrze przez VPN 0), prawidłowe certyfikaty wyglądają na wygasłe lub jeszcze nieważne, co natychmiast przerywa uzgadnianie DTLS/TLS.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-onb-device-certs-whitelist
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-device-certs-whitelist',
    {
      title: 'Ідентифікація пристроїв — SUDI/TPM, серійний номер шасі, токен і синхронізація списку дозволених номерів',
      designBrief:
        'Опануйте прив’язку ідентичності апаратних і віртуальних граничних вузлів WAN — мікросхеми Cisco SUDI/TPM, синхронізацію Smart Account через CSV/PnP, токени OTP та поширення списку дозволених серійних номерів до Validator і Controller.',
      overview:
        'Навіть якщо зловмисник викраде ваш **Organization Name** і знатиме **FQDN Validator**, він **не зможе приєднатися до вашої мережі SD-WAN**, якщо його апаратна або віртуальна ідентичність відсутня у вашому **списку дозволених серійних номерів** (`valid-vedges` / `valid-vsmarts`). Фізичні маршрутизатори Cisco закріплюють ідентичність у неклонованому **апаратному чипі SUDI/TPM**, тоді як віртуальні маршрутизатори C8000V покладаються на **виданий Manager UUID + одноразовий токен OTP**.',
      keyConcepts: [
        {
          term: 'Чип SUDI / TPM (фізичний cEdge)',
          detail:
            'Кожен фізичний Catalyst 8200/8300/8500 постачається із заводським сертифікатом **Cisco Secure Unique Device Identifier (SUDI)**, запечатаним усередині захищеного від втручання чипа **TPM 2.0**. Ця апаратна ідентичність безпосередньо доводить Validator і Manager, що шасі є справжнім обладнанням Cisco.'
        },
        {
          term: 'Номер шасі + серійний номер/токен (віртуальний C8000V)',
          detail:
            'Віртуальні маршрутизатори не мають кремнієвого TPM. Manager генерує **Chassis UUID** та одноразовий **Token (OTP)** із віртуального пулу Smart Account. Щойно C8000V автентифікується за цим токеном, Manager підписує його постійний сертифікат і переводить статус токена в `installed` (одноразовий захист від повтору).'
        },
        {
          term: 'Шлях синхронізації білого списку (Manager → Validator і Controller)',
          detail:
            'Дозволені серійні номери пристроїв надходять із **Cisco Smart Account / Plug-and-Play Connect** (синхронізація через API) або з підписаного **серійного файлу `.viptela`**, завантаженого вручну в ізольованих мережах. Manager **зобов’язаний розіслати** (`Send to Controllers`) оновлений список на кожен Validator і Controller.'
        }
      ],
      architectureDetails: [
        {
          title: 'Стани чинності пристрою (Valid / Staging / Invalid)',
          detail:
            'Кожен граничний вузол у Manager має один із трьох станів: **`Valid`** (повністю авторизований приєднуватися до OMP і пересилати користувацькі дані), **`Staging`** (може підключатися до Manager для попереднього налаштування/оновлення на складі, але **не може** будувати робочі тунелі даних) та **`Invalid`** (заблокований/виведений з експлуатації — Validator відхиляє миттєво).'
        },
        {
          title: 'Гігієна заміни RMA',
          detail:
            'Під час виведення з експлуатації або RMA-заміни викраденого/несправного філіального маршрутизатора негайно позначте його старий серійний номер шасі як **`Invalid`** і виконайте **Send to Controllers** — це відкликає можливість автентифікації, навіть якщо хтось увімкне старий пристрій в іншому місці.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не залишайте виведені з експлуатації маршрутизатори в стані **`Valid`** у списку серійних номерів Manager і ніколи не використовуйте повторно вже витрачений віртуальний **токен OTP** на двох ВМ. Якщо маршрутизатор залишився в `Staging` на момент перемикання, він нормально підключиться до Manager, але пропускатиме **нуль робочого трафіку філії**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте офлайн-резервну копію експорту **списку дозволених пристроїв Smart Account** (`.csv`/`.viptela`) у вашій CMDB перед масовими RMA-замінами. Якщо серійний номер випадково позначили як `Invalid` під час очищення, поверніть йому статус `Valid` і негайно виконайте `Send to Controllers` для відновлення реєстрації площини керування.'
        }
      ],
      cliTitles: [
        'Перевірка апаратного SUDI/UUID та чинності сертифіката на cEdge (Simulated evidence)',
        'Аудит синхронізації білого списку дозволених вузлів на Validator (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan certificate serial` показує відповідні Chassis UUID та апаратний серійний номер, а `show orchestrator valid-vedges` на кожному Validator підтверджує стан пристрою `valid` (не `staging` і не відсутній).',
      troubleshooting: [
        {
          symptom: 'Замінний маршрутизатор RMA досягає Validator через інтернет, але отримує відмову з помилкою `boardid/serial invalid`',
          causes: [
            'Новий серійний номер RMA додано до Cisco Smart Account, але ніколи не синхронізовано в Manager, АБО Manager не виконав `Send to Controllers`.'
          ],
          resolution: [
            'Виконайте синхронізацію Smart Account (або завантажте підписаний серійний файл) у Manager > Configuration > Devices > WAN Edge List.',
            'Натисніть **Send to Controllers** і перевірте наявність запису в `show orchestrator valid-vedges` на всіх Validator.'
          ]
        },
        {
          symptom: 'Підготовлений на складі маршрутизатор світиться зеленим у Manager, але не будує жодного тунелю IPsec до концентраторів ЦОД',
          causes: [
            'Чинність пристрою залишилася в стані **`Staging`** замість перемикання в **`Valid`**.'
          ],
          resolution: [
            'Змініть Validity пристрою з `Staging` на `Valid` у Manager, натисніть **Send to Controllers** і переконайтеся, що тунелі BFD перейшли в UP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ранбук білого списку Zero-Trust та виведення з експлуатації при RMA',
        objectives: [
          'Розрізняти фізичну автентифікацію SUDI та віртуальне підключення через UUID+OTP',
          'Задокументувати точні кроки відкликання для викраденого філіального маршрутизатора'
        ],
        steps: [
          'Порівняйте передумови підключення для фізичного Catalyst 8200 та віртуального Catalyst 8000V в AWS.',
          'Простежте точний робочий процес, коли філіальний маршрутизатор прибуває на склад підготовки (`Staging` → застосування шаблону → `Valid` на момент запуску).',
          'Складіть 4-кроковий ранбук безпеки для відкликання викраденого філіального маршрутизатора (`Invalid` → `Send to Controllers` → відкликання сертифіката → ротація локальних облікових даних і ключів).'
        ]
      },
      interviewQA: [
        {
          q: 'Що заважає зловмиснику, який знає ваш FQDN Validator та Organization Name, підключити сторонній маршрутизатор до вашої SD-WAN?',
          a: 'B1-B2: Серійний номер стороннього маршрутизатора відсутній у вашому білому списку дозволених пристроїв, тому Validator одразу відхилить його. Деталі Senior: Кожен фізичний маршрутизатор Cisco пред’являє неклонований заводський **сертифікат SUDI/TPM**, а Validator звіряє його Chassis UUID/серійний номер зі списком `valid-vedges`, синхронізованим із Manager. Без явної авторизації DTLS-підключення обривається ще до звернення до Controller.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо в WAN Edge List у Manager існує стан чинності `Staging`?',
          a: 'B1-B2: Він дає змогу безпечно попередньо налаштувати та оновити нові маршрутизатори перед відправленням у робочу філію. Деталі Senior: У стані `Staging` маршрутизатор може автентифікуватися на Manager для завантаження шаблонів та образів IOS-XE, але Controller забороняють йому анонсувати робочі маршрути чи будувати бойові тунелі даних IPsec, доки експлуатація не перемкне його в `Valid`.',
          difficulty: 'Senior'
        },
        {
          q: 'Який критичний крок інженери часто забувають виконати після завантаження нового файлу серійних номерів у Manager?',
          a: 'B1-B2: Розіслати оновлений список на Validator і Controller. Деталі Senior: Завантаження або синхронізація WAN Edge List оновлює лише локальну базу Manager. Доки не виконано **`Send to Controllers`**, Validator і Controller продовжують застосовувати застарілий білий список і відхиляють щойно замовлений маршрутизатор.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно вивести з експлуатації списаний або викрадений фізичний філіальний маршрутизатор із мережі SD-WAN?',
          a: 'B1-B2: Позначити його серійний номер як `Invalid` у Manager і розіслати оновлення на всі Controller та Validator. Деталі Senior: Встановлення `Invalid` + `Send to Controllers` негайно розриває активні керівні тунелі та блокує повторну автентифікацію. Далі від’єднайте його шаблон, заархівуйте резервну копію конфігурації та змініть усі спільні локальні секрети.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Tożsamość urządzeń — SUDI/TPM, numer seryjny chassis, token i synchronizacja listy dozwolonych numerów',
      designBrief:
        'Opanuj wiązanie tożsamości sprzętowych i wirtualnych węzłów brzegowych WAN — układy Cisco SUDI/TPM, synchronizację Smart Account przez CSV/PnP, tokeny OTP i rozsyłanie listy dozwolonych numerów seryjnych do Validator i Controller.',
      overview:
        'Nawet jeśli atakujący pozna Twój **Organization Name** oraz **FQDN Validator**, **nie dołączy do Twojego fabricu SD-WAN**, dopóki jego tożsamość sprzętowa lub wirtualna nie znajdzie się na **liście dozwolonych numerów seryjnych** (`valid-vedges` / `valid-vsmarts`). Fizyczne routery Cisco kotwiczą tożsamość w niemożliwym do sklonowania **sprzętowym układzie SUDI/TPM**, natomiast wirtualne routery C8000V polegają na **wygenerowanym przez Manager UUID + jednorazowych tokenach OTP**.',
      keyConcepts: [
        {
          term: 'Układ SUDI / TPM (fizyczny cEdge)',
          detail:
            'Każdy fizyczny Catalyst 8200/8300/8500 jest fabrycznie wyposażony w certyfikat **Cisco Secure Unique Device Identifier (SUDI)** zapieczętowany wewnątrz odpornego na manipulacje układu **TPM 2.0**. Ta sprzętowa tożsamość bezpośrednio potwierdza wobec Validator i Manager, że chassis jest oryginalnym sprzętem Cisco.'
        },
        {
          term: 'Numer chassis + numer seryjny/token (wirtualny C8000V)',
          detail:
            'Routery wirtualne nie mają układu krzemowego TPM. Manager generuje **Chassis UUID** oraz jednorazowy **Token (OTP)** z wirtualnej puli Smart Account. Gdy C8000V uwierzytelni się tym tokenem, Manager podpisuje jego stały certyfikat i zmienia status tokenu na `installed` (jednorazowa ochrona przed ponownym użyciem).'
        },
        {
          term: 'Ścieżka synchronizacji białej listy (Manager → Validator i Controller)',
          detail:
            'Dozwolone numery seryjne urządzeń pochodzą z **Cisco Smart Account / Plug-and-Play Connect** (synchronizowane przez API) lub z podpisanego **pliku numerów `.viptela`** wgrywanego ręcznie w sieciach izolowanych. Manager **musi wypchnąć** (`Send to Controllers`) zaktualizowaną listę do każdego Validator i Controller.'
        }
      ],
      architectureDetails: [
        {
          title: 'Stany ważności urządzenia (Valid / Staging / Invalid)',
          detail:
            'Każdy węzeł brzegowy w Manager ma jeden z trzech stanów: **`Valid`** (w pełni autoryzowany do dołączenia do OMP i przekazywania danych użytkowników), **`Staging`** (może łączyć się z Manager w magazynie w celu wstępnej konfiguracji/aktualizacji, ale **nie może** tworzyć produkcyjnych tuneli danych) oraz **`Invalid`** (zablokowany/wycofany — Validator odrzuca natychmiast).'
        },
        {
          title: 'Higiena wymiany RMA',
          detail:
            'Podczas wycofywania lub wymiany RMA skradzionego albo uszkodzonego routera oddziałowego natychmiast oznacz jego stary numer seryjny chassis jako **`Invalid`** i wykonaj **Send to Controllers** — unieważniając jego zdolność uwierzytelniania, nawet jeśli ktoś uruchomi stare urządzenie w innym miejscu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie pozostawiaj wycofanych routerów oznaczonych jako **`Valid`** na liście numerów seryjnych w Manager i nigdy nie używaj ponownie zużytego wirtualnego **tokenu OTP** na dwóch maszynach VM. Jeśli router w chwili przełączenia pozostanie w stanie `Staging`, połączy się z Manager poprawnie, ale nie przekaże **żadnego produkcyjnego ruchu oddziału**.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przechowuj eksport offline **listy autoryzowanych urządzeń Smart Account** (`.csv`/`.viptela`) w swoim CMDB przed masowymi wymianami RMA. Jeśli numer seryjny zostanie przypadkowo oznaczony jako `Invalid` podczas porządkowania, przywróć mu stan `Valid` i natychmiast wykonaj `Send to Controllers`, aby odtworzyć rejestrację sterowania.'
        }
      ],
      cliTitles: [
        'Weryfikacja sprzętowego SUDI/UUID oraz ważności certyfikatu na cEdge (Simulated evidence)',
        'Audyt synchronizacji białej listy urządzeń brzegowych na Validator (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan certificate serial` wyświetla zgodny Chassis UUID i sprzętowy numer seryjny, a `show orchestrator valid-vedges` na każdym Validator potwierdza stan urządzenia `valid` (nie `staging` i nie brakujący).',
      troubleshooting: [
        {
          symptom: 'Zastępczy router RMA dociera do Validator przez Internet, ale jest odrzucany z błędem `boardid/serial invalid`',
          causes: [
            'Nowy numer seryjny RMA został dodany do Cisco Smart Account, lecz nigdy nie zsynchronizowano go z Manager LUB Manager nie wykonał `Send to Controllers`.'
          ],
          resolution: [
            'Zsynchronizuj Smart Account (lub wgraj podpisany plik numerów seryjnych) w Manager > Configuration > Devices > WAN Edge List.',
            'Kliknij **Send to Controllers** i potwierdź obecność w `show orchestrator valid-vedges` na wszystkich Validator.'
          ]
        },
        {
          symptom: 'Przygotowany w magazynie router świeci na zielono w Manager, lecz nie zestawia żadnych tuneli IPsec do koncentratorów DC',
          causes: [
            'Ważność urządzenia pozostała w stanie **`Staging`** zamiast przełączenia na **`Valid`**.'
          ],
          resolution: [
            'Zmień stan Validity urządzenia z `Staging` na `Valid` w Manager, kliknij **Send to Controllers** i zweryfikuj przejście tuneli BFD w stan UP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Runbook białej listy Zero-Trust i wycofywania przy RMA',
        objectives: [
          'Rozróżnić fizyczne uwierzytelnianie SUDI od wirtualnego przyłączania UUID+OTP',
          'Udokumentować dokładne kroki unieważniania dla skradzionego routera oddziałowego'
        ],
        steps: [
          'Porównaj wymagania wstępne przyłączania fizycznego Catalyst 8200 oraz wirtualnego Catalyst 8000V w AWS.',
          'Prześledź dokładny przepływ pracy, gdy router oddziałowy trafia do magazynu przygotowawczego (`Staging` → wypchnięcie szablonu → `Valid` przy uruchomieniu).',
          'Napisz 4-krokowy runbook bezpieczeństwa do unieważnienia skradzionego routera oddziałowego (`Invalid` → `Send to Controllers` → odwołanie certyfikatu → rotacja lokalnych haseł/kluczy).'
        ]
      },
      interviewQA: [
        {
          q: 'Co powstrzymuje atakującego znającego Twój FQDN Validator i Organization Name przed przyłączeniem obcego routera do SD-WAN?',
          a: 'B1-B2: Numer seryjny obcego routera nie znajduje się na Twojej białej liście, więc Validator natychmiast go odrzuci. Szczegóły Senior: Każdy fizyczny router Cisco przedstawia niemożliwy do sklonowania fabryczny **certyfikat SUDI/TPM**, a Validator sprawdza jego Chassis UUID/numer seryjny względem listy `valid-vedges` zsynchronizowanej z Manager. Bez jawnej autoryzacji proces DTLS zostaje przerwany przed dotarciem do Controller.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego na liście WAN Edge w Manager istnieje stan ważności `Staging`?',
          a: 'B1-B2: Pozwala bezpiecznie wstępnie skonfigurować i zaktualizować nowe routery przed wysłaniem ich do aktywnego oddziału. Szczegóły Senior: W stanie `Staging` router może uwierzytelnić się w Manager, aby pobrać szablony i obrazy IOS-XE, lecz Controller blokują mu rozgłaszanie tras produkcyjnych i tworzenie produkcyjnych tuneli danych IPsec do czasu przełączenia przez zespół operacyjny na `Valid`.',
          difficulty: 'Senior'
        },
        {
          q: 'O jakim krytycznym kroku inżynierowie często zapominają po wgraniu nowego pliku numerów seryjnych do Manager?',
          a: 'B1-B2: O wypchnięciu zaktualizowanej listy do Validator i Controller. Szczegóły Senior: Wgranie lub synchronizacja listy WAN Edge aktualizuje wyłącznie lokalną bazę Manager. Dopóki nie wykona się **`Send to Controllers`**, Validator i Controller nadal egzekwują nieaktualną białą listę i odrzucają nowo zamówiony router.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie wycofać z fabricu SD-WAN wycofany z użytku lub skradziony fizyczny router oddziałowy?',
          a: 'B1-B2: Oznacz jego numer seryjny jako `Invalid` w Manager i wypchnij aktualizację do wszystkich Controller i Validator. Szczegóły Senior: Ustawienie `Invalid` + `Send to Controllers` natychmiast zrywa aktywne tunele sterujące i blokuje ponowne uwierzytelnianie. Następnie odłącz jego szablon, zarchiwizuj kopię konfiguracji i zmień wszystkie współdzielone sekrety lokalne.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-onb-pnp-ztp-flow
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-pnp-ztp-flow',
    {
      title: 'Автоматичне підключення — повний цикл початкового налаштування Cisco Plug and Play (PnP) і ZTP',
      designBrief:
        'Простежте весь процес автоматичного підключення маршрутизаторів Catalyst 8200/8300 із заводськими налаштуваннями через Cisco Plug and Play (PnP) і попередній механізм ZTP. Визначте всі точки можливих відмов DNS, HTTPS, DHCP і передавання керування до Validator.',
      overview:
        'Попереднє ручне налаштування тисяч філіальних маршрутизаторів перед відправленням є дорогим і схильним до помилок. **Cisco Plug and Play (PnP)** (`devicehelper.cisco.com`) — сучасний наступник попереднього Viptela **ZTP** (`ztp.cisco.com`) — дозволяє розпакованому cEdge із заводськими налаштуваннями **увімкнутися, отримати DHCP+DNS, звернутися до Cisco Cloud, дізнатися FQDN Validator/Org Name вашої компанії, пройти автентифікацію через SUDI та автоматично завантажити весь робочий шаблон** без жодного консольного кабелю.',
      keyConcepts: [
        {
          term: 'PnP (cEdge) проти попереднього ZTP (vEdge)',
          detail:
            'Попередні пристрої vEdge звертаються до `ztp.cisco.com` (UDP/HTTPS). Сучасні платформи **IOS-XE cEdge** використовують **Cisco Plug and Play Connect** (`devicehelper.cisco.com` через HTTPS TCP 443) — автоматично прив’язаний до **Controller Profile** вашого Smart Account, що містить FQDN Validator, Org Name і Root CA.'
        },
        {
          term: 'Передумова: DHCP + DNS + вихідний HTTPS',
          detail:
            'Із заводу транспортні інтерфейси WAN (зазвичай `Gi0/0/0`) працюють як **клієнти DHCP** у VPN 0. Локальний ISP або маршрутизатор майданчика **зобов’язаний** видати IP, шлюз за замовчуванням, доступний **DNS** і дозволити вихідний **HTTPS (TCP 443)** до `devicehelper.cisco.com` (або `ztp.cisco.com`), а також **DTLS (UDP 12346)** до Validator.'
        },
        {
          term: 'Прив’язка Controller Profile',
          detail:
            'У Cisco Smart Account (**Plug and Play Connect**) серійний номер кожного пристрою прив’язується до **Controller Profile**, який містить: (1) IP/FQDN Validator, (2) Organization Name, (3) опційний ланцюжок Root CA (для Enterprise CA). Саме так «чистий» маршрутизатор дізнається, *чиїй* мережі SD-WAN він належить.'
        }
      ],
      architectureDetails: [
        {
          title: 'Наскрізний 7-кроковий процес автоматичного підключення',
          detail:
            '1) Завантаження заводського cEdge у Controller Mode → 2) Отримання DHCP-адреси + DNS на порту WAN → 3) Розв’язання `devicehelper.cisco.com` → 4) Взаємна TLS-автентифікація із сертифікатом SUDI → 5) PnP повертає FQDN Validator + Org Name + Root CA → 6) Граничний вузол підключається до Validator (UDP 12346) і отримує IP Manager/Controller → 7) Граничний вузол підключається до Manager, отримує підписаний сертифікат і Device Template/Config Group → робочий стан UP!'
        },
        {
          title: 'Застереження щодо філій зі статичним IP або PPPoE',
          detail:
            'PnP/ZTP **не вміє** вгадувати статичні IP провайдера, теги VLAN або облікові дані PPPoE! Філії, що потребують статичних IP, підінтерфейсів dot1Q або конфігурацій проксі, повинні або використовувати **зовнішній CPE провайдера з DHCP**, **стільниковий порт підключення 4G/5G**, або переходити на **ручний/USB початковий запуск**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не підключайте новий маршрутизатор PnP за **корпоративним проксі з розшифруванням SSL**, який підміняє сертифікат власним CA. Перехоплення TLS порушує закріплення сертифіката `devicehelper.cisco.com` і непомітно зупиняє підключення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди вкладайте у транспортну коробку для віддалених майданчиків із непередбачуваною поведінкою DHCP/DNS провайдера **попередньо підготовлений резервний USB-носій із `ciscosdwan.cfg`** — це дасть місцевому техніку змогу просто вставити одну флешку без консольного кабелю й ноутбука.'
        }
      ],
      cliTitles: [
        'Моніторинг активного стану підключення Cisco PnP на cEdge (Simulated evidence)',
        'Перевірка передавання керування до Validator і Manager після PnP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show pnp tech-support` підтверджує успішний обмін HTTPS із `devicehelper.cisco.com`, отримання корпоративного Controller Profile (FQDN Validator + Org Name) і подальшу DTLS-реєстрацію в Manager із застосуванням фінальної Configuration Group.',
      troubleshooting: [
        {
          symptom: 'Новий cEdge зависає в циклі виявлення PnP і не з’являється онлайн у Manager',
          causes: [
            'Порт WAN не отримав оренду DHCP або DNS не зміг розв’язати `devicehelper.cisco.com`.',
            'Зовнішній міжмережевий екран інспектує/розшифровує трафік TLS 443 або блокує вихідний UDP 12346.'
          ],
          resolution: [
            'Перевірте `show dhcp lease` і протестуйте `ping devicehelper.cisco.com` (або DNS-запит).',
            'Вимкніть розшифрування TLS для вузлів PnP `*.cisco.com` і перевірте прив’язку серійного номера до Controller Profile у Smart Account.'
          ]
        },
        {
          symptom: 'PnP успішно завершується й передає FQDN Validator, але граничний вузол застрягає перед підключенням до Manager',
          causes: [
            'Серійний номер пристрою не синхронізовано зі Smart Account у Manager/Validator (відсутній `Send to Controllers`).',
            'У Controller Profile в Smart Account вказано хибний `organization-name`.'
          ],
          resolution: [
            'Переконайтеся, що Org Name у Controller Profile посимвольно збігається з Manager.',
            'Запустіть Smart Account Sync + **Send to Controllers** у Manager.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування наскрізного потоку пакетів PnP та чек-лист відмов',
        objectives: [
          'Накреслити всі 7 кроків автоматичного підключення з точними портами та протоколами',
          'Створити пам’ятку діагностики розпакування для польового інженера'
        ],
        steps: [
          'Побудуйте діаграму потоку пакетів від заводського cEdge → DHCP/DNS → `devicehelper.cisco.com:443` → Validator `:12346` → Manager/Controller.',
          'Позначте точний симптом збою на кожному кроці (немає DHCP, збій DNS, перехоплення SSL, хибний Controller Profile, несинхронізований серійний номер).',
          'Перелічіть 3 сценарії філій, де PnP/ZTP не може виконатися автоматично, і вкажіть альтернативний спосіб початкового запуску.'
        ]
      },
      interviewQA: [
        {
          q: 'Як абсолютно «чистий» заводський Catalyst 8200 після ввімкнення дізнається, до чиєї хмари SD-WAN йому підключатися?',
          a: 'B1-B2: Він звертається до сервера Cisco PnP, який за серійним номером маршрутизатора видає йому адресу вашого Validator. Деталі Senior: Отримавши DHCP+DNS під час завантаження, cEdge проходить автентифікацію своїм заводським **сертифікатом SUDI** на `devicehelper.cisco.com` через HTTPS. Cisco Plug and Play Connect зіставляє цей серійний номер із **Controller Profile** вашого Smart Account і повертає FQDN Validator, Organization Name та опційний Root CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Які 3 найпоширеніші причини збою Cisco PnP під час реальних розгортань у філіях?',
          a: 'B1-B2: Відсутність DHCP/DNS, статичні IP провайдера або перехоплення HTTPS-трафіку міжмережевими екранами. Деталі Senior: PnP покладається на автоматичну видачу IP+DNS через DHCP на типовому порту WAN, прямий неперехоплений HTTPS 443 до хмари Cisco PnP (без SSL-інспекції) та коректний Controller Profile у Smart Account, синхронізований із Manager/Validator.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому попередній механізм ZTP не може штатно обслуговувати філії зі статичними IP провайдера або каналами PPPoE?',
          a: 'B1-B2: Тому що порожній маршрутизатор не може автоматично вгадати ваш індивідуальний статичний IP чи пароль PPPoE. Деталі Senior: Без автоматичної адресації DHCP на нетегованому порту маршрутизатор не може досягти DNS чи `devicehelper.cisco.com`. Такі філії потребують або стільникового підключення LTE/5G, або CPE провайдера з DHCP, або заздалегідь підготовленого файлу початкового запуску Day-0/USB.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між `ztp.cisco.com` та `devicehelper.cisco.com`?',
          a: 'B1-B2: `ztp.cisco.com` — це старіший портал Viptela vEdge, тоді як `devicehelper.cisco.com` — це Cisco PnP для сучасних маршрутизаторів IOS-XE cEdge. Деталі Senior: Попередні пристрої Viptela використовують сервери перенаправлення ZTP; сучасні платформи Catalyst 8000/ISR/ASR cEdge нативно працюють із Cisco **Plug and Play (PnP) Connect** на базі Smart Account Virtual Accounts.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Automatyczne przyłączanie — pełny cykl konfiguracji początkowej Cisco Plug and Play (PnP) i ZTP',
      designBrief:
        'Prześledź pełny proces automatycznego przyłączania routerów Catalyst 8200/8300 z ustawieniami fabrycznymi przez Cisco Plug and Play (PnP) i starszy mechanizm ZTP. Wskaż wszystkie punkty możliwych awarii DNS, HTTPS, DHCP i przekazania sterowania do Validator.',
      overview:
        'Wysyłka tysięcy ręcznie skonfigurowanych routerów do oddziałów jest kosztowna i podatna na błędy. **Cisco Plug and Play (PnP)** (`devicehelper.cisco.com`) — nowoczesny następca starszego Viptela **ZTP** (`ztp.cisco.com`) — pozwala rozpakowanemu cEdge z ustawieniami fabrycznymi **uruchomić się, pobrać DHCP+DNS, połączyć z Cisco Cloud, poznać firmowy FQDN Validator/Org Name, uwierzytelnić się przez SUDI i automatycznie pobrać pełny szablon produkcyjny** bez użycia kabla konsolowego.',
      keyConcepts: [
        {
          term: 'PnP (cEdge) vs starszy ZTP (vEdge)',
          detail:
            'Starsze urządzenia vEdge łączą się z `ztp.cisco.com` (UDP/HTTPS). Nowoczesne platformy **IOS-XE cEdge** używają **Cisco Plug and Play Connect** (`devicehelper.cisco.com` przez HTTPS TCP 443) — mapowanego automatycznie do **Controller Profile** w Smart Account, który przechowuje FQDN Validator, Org Name i Root CA.'
        },
        {
          term: 'Wymaganie wstępne: DHCP + DNS + wychodzący HTTPS',
          detail:
            'Po wyjęciu z pudełka interfejsy transportowe WAN (zwykle `Gi0/0/0`) działają jako **klienci DHCP** w VPN 0. Lokalny ISP lub router lokalizacji **musi** dostarczyć adres IP, bramę domyślną, osiągalny **DNS** oraz zezwolić na wychodzący **HTTPS (TCP 443)** do `devicehelper.cisco.com` (lub `ztp.cisco.com`) i **DTLS (UDP 12346)** do Validator.'
        },
        {
          term: 'Mapowanie Controller Profile',
          detail:
            'W Cisco Smart Account (**Plug and Play Connect**) każdy numer seryjny urządzenia jest przypisany do **Controller Profile** zawierającego: (1) IP/FQDN Validator, (2) Organization Name, (3) opcjonalny łańcuch Root CA (w przypadku Enterprise CA). W ten sposób czysty router wie, *do czyjej* sieci SD-WAN należy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompletny 7-krokowy proces automatycznego przyłączania',
          detail:
            '1) Start fabrycznego cEdge w trybie Controller Mode → 2) Dzierżawa DHCP + DNS na porcie WAN → 3) Rozwiązanie `devicehelper.cisco.com` → 4) Wzajemne uwierzytelnianie TLS certyfikatem SUDI → 5) PnP zwraca FQDN Validator + Org Name + Root CA → 6) Router brzegowy łączy się z Validator (UDP 12346) i pobiera IP Manager/Controller → 7) Router łączy się z Manager, otrzymuje podpisany certyfikat oraz Device Template/Config Group → produkcyjny stan UP!'
        },
        {
          title: 'Zastrzeżenie dla oddziałów ze statycznym IP lub PPPoE',
          detail:
            'PnP/ZTP **nie potrafi** odgadnąć statycznych adresów IP operatora, tagów VLAN ani poświadczeń PPPoE! Oddziały wymagające statycznego IP, podinterfejsów dot1Q lub konfiguracji proxy muszą użyć **nadrzędnego CPE operatora z DHCP**, **portu komórkowego 4G/5G do przyłączania** albo **ręcznego/USB rozruchu**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie podłączaj nowego routera PnP za **firmowym proxy z deszyfracją SSL**, które podmienia certyfikat na własny CA. Przechwytywanie TLS łamie przypinanie certyfikatu `devicehelper.cisco.com` i po cichu zatrzymuje przyłączanie.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zawsze umieszczaj w paczce wysyłkowej **wstępnie przygotowany awaryjny pendrive USB z `ciscosdwan.cfg`** dla zdalnych lokalizacji o niepewnym zachowaniu DHCP/DNS operatora — pozwalając lokalnemu technikowi podłączyć jeden dysk USB bez kabla konsolowego czy laptopa.'
        }
      ],
      cliTitles: [
        'Monitorowanie aktywnego stanu przyłączania Cisco PnP na cEdge (Simulated evidence)',
        'Weryfikacja przekazania do Validator i Manager po zakończeniu PnP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show pnp tech-support` potwierdza pomyślną wymianę HTTPS z `devicehelper.cisco.com`, otrzymanie firmowego Controller Profile (FQDN Validator + Org Name) i późniejszą rejestrację DTLS w Manager z wypchniętą finalną Configuration Group.',
      troubleshooting: [
        {
          symptom: 'Fabrycznie nowy cEdge zapętla się w wykrywaniu PnP i nigdy nie pojawia się online w Manager',
          causes: [
            'Port WAN nie otrzymał dzierżawy DHCP lub DNS nie rozwiązał nazwy `devicehelper.cisco.com`.',
            'Zapora nadrzędna inspekcjonuje/deszyfruje ruch TLS 443 albo blokuje wychodzący ruch UDP 12346.'
          ],
          resolution: [
            'Sprawdź `show dhcp lease` i przetestuj `ping devicehelper.cisco.com` (lub zapytanie DNS).',
            'Wyłącz deszyfrację TLS dla punktów końcowych PnP `*.cisco.com` i potwierdź mapowanie numeru seryjnego do Controller Profile w Smart Account.'
          ]
        },
        {
          symptom: 'PnP kończy się sukcesem i przekazuje FQDN Validator, lecz router zatrzymuje się przed połączeniem z Manager',
          causes: [
            'Numer seryjny urządzenia nie został zsynchronizowany ze Smart Account do Manager/Validator (brak `Send to Controllers`).',
            'W Controller Profile w Smart Account wpisano błędny `organization-name`.'
          ],
          resolution: [
            'Zweryfikuj, czy Org Name w Controller Profile zgadza się znak po znaku z Manager.',
            'Wywołaj Smart Account Sync + **Send to Controllers** w Manager.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie przepływu pakietów PnP end-to-end i lista kontrolna awarii',
        objectives: [
          'Rozrysować wszystkie 7 przeskoków automatycznego przyłączania z dokładnymi portami i protokołami',
          'Przygotować kartę diagnostyczną pierwszego uruchomienia dla technika terenowego'
        ],
        steps: [
          'Rozrysuj przepływ pakietów od fabrycznego cEdge → DHCP/DNS → `devicehelper.cisco.com:443` → Validator `:12346` → Manager/Controller.',
          'Zaznacz dokładny objaw awarii na każdym przeskoku (brak DHCP, błąd DNS, przechwytywanie SSL, błędny Controller Profile, niezsynchronizowany numer seryjny).',
          'Wypisz 3 scenariusze oddziałowe, w których PnP/ZTP nie może zadziałać automatycznie, i wskaż alternatywę rozruchową.'
        ]
      },
      interviewQA: [
        {
          q: 'Skąd fabrycznie czysty Catalyst 8200 po podłączeniu wie, do której firmowej chmury SD-WAN ma dołączyć?',
          a: 'B1-B2: Zgłasza się do serwera Cisco PnP, który odszukuje numer seryjny routera i przekazuje mu adres Twojego Validator. Szczegóły Senior: Korzystając z DHCP+DNS przy starcie, cEdge uwierzytelnia się fabrycznym **certyfikatem SUDI** wobec `devicehelper.cisco.com` przez HTTPS. Cisco Plug and Play Connect dopasowuje numer seryjny do **Controller Profile** w Twoim Smart Account i zwraca FQDN Validator, Organization Name oraz opcjonalny Root CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie są 3 najczęstsze przyczyny niepowodzenia Cisco PnP podczas rzeczywistych wdrożeń w oddziałach?',
          a: 'B1-B2: Brak DHCP/DNS, statyczne adresy IP od ISP lub zapory przechwytujące ruch HTTPS. Szczegóły Senior: PnP wymaga automatycznego adresu IP+DNS z DHCP na domyślnym porcie WAN, bezpośredniego nieprzechwytywanego HTTPS 443 do chmury Cisco PnP (bez inspekcji SSL) oraz poprawnego Controller Profile w Smart Account zsynchronizowanego z Manager/Validator.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego starszy mechanizm ZTP nie obsługuje natywnie oddziałów ze statycznym IP od ISP lub łączami PPPoE?',
          a: 'B1-B2: Ponieważ czysty router nie może automatycznie znać Twojego niestandardowego statycznego IP ani hasła PPPoE. Szczegóły Senior: Bez automatycznej adresacji DHCP na nietagowanym porcie router nie osiągnie DNS ani `devicehelper.cisco.com`. Takie oddziały wymagają przyłączania przez LTE/5G, urządzenia CPE operatora z DHCP lub wstępnie przygotowanego pliku rozruchowego Day-0/USB.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `ztp.cisco.com` a `devicehelper.cisco.com`?',
          a: 'B1-B2: `ztp.cisco.com` to starszy portal dla Viptela vEdge, podczas gdy `devicehelper.cisco.com` to Cisco PnP dla nowoczesnych routerów IOS-XE cEdge. Szczegóły Senior: Starsze urządzenia Viptela używają serwerów przekierowujących ZTP; nowoczesne platformy Catalyst 8000/ISR/ASR cEdge natywnie korzystają z Cisco **Plug and Play (PnP) Connect** opartego na Smart Account Virtual Accounts.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-onb-manual-bootstrap
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-manual-bootstrap',
    {
      title: 'Ручний запуск cEdge в ізольованій мережі — CLI першого дня, cloud-init і USB',
      designBrief:
        'Виконайте відтворюване ручне підключення маршрутизаторів cEdge в ізольованих мережах, зі статичними IP і в хмарі за допомогою `ciscosdwan.cfg`, носіїв USB для початкового запуску, `cloud-init` і мінімального налаштування CLI.',
      overview:
        'Не кожна філія має DHCP та вихід в Інтернет до `devicehelper.cisco.com`. **Ізольовані промислові заводи OT, оборонні об’єкти, офіси лише з MPLS, провайдери зі статичними IP та інстанси AWS/Azure C8000V** покладаються на **детерміновані файли початкового запуску Day-0** — передаючи `system-ip`, `site-id`, `organization-name`, `vbond`, статичну IP-адресу WAN, корпоративний Root CA та (для віртуальних граничних вузлів) токен OTP через **USB-носій, `cloud-init` або консольний CLI**.',
      keyConcepts: [
        {
          term: 'Точне ім’я файлу початкового запуску (`ciscosdwan.cfg`)',
          detail:
            'Фізичні маршрутизатори IOS-XE cEdge під час завантаження автоматично шукають у **`bootflash:`** та **`usb0:`** файл із назвою **`ciscosdwan.cfg`** (або `ciscosdwan_cloud_init.cfg` для C8000V). Якщо файл знайдено, маршрутизатор зчитує його безпосередньо в конфігурацію Controller Mode і пропускає хмарний PnP.'
        },
        {
          term: 'Мінімально необхідні секції Day-0',
          detail:
            'Коректний bootstrap-файл містить **лише** те, що потрібно для досягнення Validator і Manager: `system` (`system-ip`, `site-id`, `organization-name`, `vbond`), транспортний інтерфейс `vpn 0` (IP/DHCP, `tunnel-interface`, `color`, маршрут за замовчуванням, DNS/NTP) та сертифікат Enterprise Root CA, якщо використовується не-Cisco PKI.'
        },
        {
          term: 'Гігієна облікових даних і секретів',
          detail:
            'Ніколи не зберігайте відкритим текстом багаторазові паролі адміністратора або приватні ключі у спільних Git-репозиторіях із шаблонами bootstrap. Генеруйте індивідуальні файли запуску для кожного майданчика динамічно з Manager (**Download Bootstrap Configuration**) або підставляйте секрети через Vault/CI під час збирання.'
        }
      ],
      architectureDetails: [
        {
          title: 'Польова процедура Zero-Touch через USB',
          detail:
            'Відформатуйте стандартний USB-накопичувач у FAT32, скопіюйте в корінь згенерований Manager файл **`ciscosdwan.cfg`** для цього майданчика, вставте його в передню панель cEdge і ввімкніть живлення. IOS-XE автоматично імпортує файл, збереже його в `bootflash:` і підніме керівні тунелі без підключення консольного кабелю.'
        },
        {
          title: 'Ручний запуск із консолі та активація сертифіката',
          detail:
            'Використовуючи консольний CLI на ізольованому майданчику, введіть мінімальні секції через `config-transaction`, встановіть корпоративний Root CA (`request platform software sdwan root-cert-chain install`) та активуйте віртуальні UUID/OTP у разі роботи з C8000V (`request platform software sdwan vedge_cloud activate chassis-number <UUID> token <OTP>`).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не включайте конфліктні сервісні VRF або конфігурації BGP усередину мінімального файлу початкового запуску Day-0. Тримайте bootstrap мінімальним, щоб Manager на 100% керував фінальною конфігурацією через Device Template або Configuration Group — це запобігає збоям злиття NETCONF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо файл запуску містить описку (наприклад, хибну статичну IP-адресу/шлюз або Org Name), перезапишіть `ciscosdwan.cfg` або виконайте `request platform software sdwan software reset` (або чисте скидання `controller-mode enable`), щоб повторно запустити чистий розбір Day-0 із USB.'
        }
      ],
      cliTitles: [
        'Приклад мінімального Day-0 `ciscosdwan.cfg` зі статичною IP-адресою (Simulated evidence)',
        'Перевірка ручного запуску та встановлення Root CA на ізольованому cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): маршрутизатор чисто зчитує `ciscosdwan.cfg` під час завантаження, піднімає `GigabitEthernet0/0/0` зі статичною документаційною IP-адресою RFC 5737, перевіряє встановлений ланцюжок Root CA та встановлює керівні DTLS-тунелі до Validator і Manager.',
      troubleshooting: [
        {
          symptom: 'Маршрутизатор завантажується з USB-носія, але повністю ігнорує файл початкового запуску й переходить у PnP',
          causes: [
            'Невідповідність імені файлу (наприклад, приховане розширення Windows `ciscosdwan.cfg.txt` або неправильна назва).',
            'USB-носій відформатовано в NTFS/exFAT замість FAT32.'
          ],
          resolution: [
            'Перевірте точне ім’я файлу **`ciscosdwan.cfg`** (без розширення `.txt`) на USB-носії з файловою системою **FAT32**.',
            'Переконайтеся у видимості файлу з CLI IOS-XE командою `dir usb0:` перед перезавантаженням.'
          ]
        },
        {
          symptom: 'Віртуальний C8000V завантажує `cloud-init`, але залишається неавторизованим у Manager',
          causes: [
            'Строк дії токена OTP сплив, токен уже використано іншою ВМ або скопійовано із зайвим пробілом/перенесенням рядка.'
          ],
          resolution: [
            'Згенеруйте новий токен у Manager (для дійсного невикористаного UUID) і перевірте `show sdwan control local-properties | include uuid|otp`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Створення мінімального USB-файлу запуску зі статичною IP-адресою',
        objectives: [
          'Скласти чистий мінімальний `ciscosdwan.cfg` без зайвого розростання сервісної частини',
          'Перевірити точні вимоги до FAT32 та імені файлу для польових інженерів'
        ],
        steps: [
          'Напишіть Day-0 bootstrap для `site-id 1050` із документаційним IP RFC 5737 `198.51.100.10/30` та шлюзом `198.51.100.9`.',
          'Додайте крок встановлення Enterprise Root CA для ізольованого заводського майданчика.',
          'Задокументуйте різницю між `ciscosdwan.cfg` (фізичний cEdge) та `ciscosdwan_cloud_init.cfg` (віртуальний C8000V).'
        ]
      },
      interviewQA: [
        {
          q: 'Коли замість Cisco PnP необхідний ручний або USB-запуск?',
          a: 'B1-B2: Щоразу, коли на майданчику немає DHCP, використовуються статичні IP/PPPoE або мережа ізольована без доступу до Інтернету. Деталі Senior: Статичні канали ISP, теговані dot1Q аплінки, офіси лише з MPLS без локального виходу в Інтернет та суверенні/OT ізольовані мережі не можуть автоматично досягти `devicehelper.cisco.com` і потребують явних файлів запуску Day-0 (`ciscosdwan.cfg`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому файл початкового запуску Day-0 має залишатися мінімальним замість того, щоб містити повну конфігурацію філії?',
          a: 'B1-B2: Щоб Manager залишався єдиним джерелом істини й чисто накатив повну конфігурацію після підключення. Деталі Senior: Запихання сервісних VRF, BGP і ACL у bootstrap-файл створює дублювання стану, підвищує ризик описок і спричиняє конфлікти злиття NETCONF, коли Manager прикріплює офіційний Device Template або Configuration Group.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка проста помилка призводить до того, що підготовлені у Windows USB-носії запуску непомітно не спрацьовують на фізичних cEdge?',
          a: 'B1-B2: Форматування в NTFS або випадково залишене розширення `.txt` у кінці імені файлу. Деталі Senior: IOS-XE очікує **`ciscosdwan.cfg`** (або `ciscosdwan_cloud_init.cfg` для cloud-init) у корені розділу **FAT32** на USB; приховані розширення на кшталт `ciscosdwan.cfg.txt` змушують маршрутизатор пропустити локальний запуск і застрягнути в PnP.',
          difficulty: 'Senior'
        },
        {
          q: 'Який додатковий файл потрібно передати разом із Day-0 bootstrap в ізольованій мережі з Enterprise Root CA?',
          a: 'B1-B2: Ланцюжок сертифікатів Enterprise Root (і будь-яких проміжних) CA. Деталі Senior: Без публічної доставки через ZTP/PnP cEdge під час старту довіряє лише вбудованим CA Cisco; ви повинні встановити повний PEM-ланцюжок довіри (`root-ca-chain install`), перш ніж він зможе перевірити сертифікати ваших локальних Validator і Manager.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Ręczny rozruch cEdge w izolowanej sieci — początkowe CLI, cloud-init i USB',
      designBrief:
        'Przeprowadź powtarzalne ręczne przyłączanie routerów cEdge w sieciach izolowanych, ze statycznym IP i w chmurze za pomocą `ciscosdwan.cfg`, nośników USB do pierwszego uruchomienia, `cloud-init` i minimalnej konfiguracji CLI.',
      overview:
        'Nie każdy oddział dysponuje DHCP i dostępem do Internetu do `devicehelper.cisco.com`. **Izolowane zakłady OT, obiekty obronne, biura wyłącznie z MPLS, łącza ISP ze statycznym IP oraz instancje AWS/Azure C8000V** polegają na **deterministycznych plikach rozruchowych Day-0** — dostarczających `system-ip`, `site-id`, `organization-name`, `vbond`, statyczne IP WAN, firmowy Root CA oraz (dla routerów wirtualnych) token OTP za pośrednictwem **dysku USB, `cloud-init` lub konsolowego CLI**.',
      keyConcepts: [
        {
          term: 'Dokładna nazwa pliku rozruchowego (`ciscosdwan.cfg`)',
          detail:
            'Fizyczne routery IOS-XE cEdge podczas startu automatycznie przeszukują **`bootflash:`** i **`usb0:`** w poszukiwaniu pliku o nazwie **`ciscosdwan.cfg`** (lub `ciscosdwan_cloud_init.cfg` dla C8000V). Po znalezieniu router wczytuje go bezpośrednio do konfiguracji Controller Mode i pomija chmurowy PnP.'
        },
        {
          term: 'Minimalne wymagane sekcje Day-0',
          detail:
            'Poprawny plik rozruchowy zawiera **wyłącznie** to, co jest niezbędne do osiągnięcia Validator i Manager: `system` (`system-ip`, `site-id`, `organization-name`, `vbond`), interfejs transportowy `vpn 0` (IP/DHCP, `tunnel-interface`, `color`, trasa domyślna, DNS/NTP) oraz certyfikat Enterprise Root CA w przypadku PKI spoza Cisco.'
        },
        {
          term: 'Higiena poświadczeń i sekretów',
          detail:
            'Nigdy nie zapisuj jawnym tekstem wielokrotnych haseł administratora ani kluczy prywatnych we współdzielonych repozytoriach Git przechowujących szablony rozruchowe. Generuj pliki rozruchowe dla poszczególnych lokalizacji dynamicznie z Manager (**Download Bootstrap Configuration**) lub wstrzykuj sekrety przez Vault/CI podczas budowania.'
        }
      ],
      architectureDetails: [
        {
          title: 'Terenowa procedura Zero-Touch przez USB',
          detail:
            'Sformatuj standardowy pendrive USB jako FAT32, skopiuj wygenerowany przez Manager plik **`ciscosdwan.cfg`** danej lokalizacji do katalogu głównego, podłącz go z przodu obudowy cEdge i włącz zasilanie. IOS-XE automatycznie zaimportuje plik, zapisze go w `bootflash:` i zestawi tunele sterujące bez podłączania kabla konsolowego.'
        },
        {
          title: 'Ręczny rozruch z konsoli i aktywacja certyfikatu',
          detail:
            'Korzystając z konsoli CLI w lokalizacji izolowanej, wprowadź minimalne sekcje w `config-transaction`, zainstaluj firmowy Root CA (`request platform software sdwan root-cert-chain install`) i aktywuj wirtualne UUID/OTP dla C8000V (`request platform software sdwan vedge_cloud activate chassis-number <UUID> token <OTP>`).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie umieszczaj kolidujących usługowych VRF ani konfiguracji BGP wewnątrz minimalnego pliku rozruchowego Day-0. Utrzymuj plik rozruchowy minimalistyczny, aby Manager w 100% zarządzał docelową konfiguracją przez Device Template lub Configuration Group — unikając błędów scalania NETCONF.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Jeśli plik rozruchowy zawiera literówkę (np. błędne statyczne IP/bramę lub Org Name), nadpisz `ciscosdwan.cfg` albo wykonaj `request platform software sdwan software reset` (lub czysty reset `controller-mode enable`), aby ponownie uruchomić czyste parsowanie Day-0 z USB.'
        }
      ],
      cliTitles: [
        'Przykład minimalnego pliku Day-0 `ciscosdwan.cfg` ze statycznym IP (Simulated evidence)',
        'Weryfikacja ręcznego rozruchu i instalacji Root CA na izolowanym cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): router czysto przetwarza `ciscosdwan.cfg` przy starcie, podnosi `GigabitEthernet0/0/0` ze statycznym dokumentacyjnym IP z RFC 5737, weryfikuje zainstalowany łańcuch Root CA i zestawia tunele sterujące DTLS do Validator i Manager.',
      troubleshooting: [
        {
          symptom: 'Router uruchamia się z dysku USB, lecz całkowicie ignoruje plik rozruchowy i przechodzi do PnP',
          causes: [
            'Niezgodność nazwy pliku (np. ukryte rozszerzenie Windows `ciscosdwan.cfg.txt` lub błędna nazwa).',
            'Dysk USB sformatowany jako NTFS/exFAT zamiast FAT32.'
          ],
          resolution: [
            'Potwierdź dokładną nazwę pliku **`ciscosdwan.cfg`** (bez rozszerzenia `.txt`) na dysku USB w formacie **FAT32**.',
            'Sprawdź widoczność pliku z poziomu CLI IOS-XE poleceniem `dir usb0:` przed restartem.'
          ]
        },
        {
          symptom: 'Wirtualny C8000V wczytuje `cloud-init`, lecz pozostaje nieautoryzowany w Manager',
          causes: [
            'Token OTP wygasł, został już zużyty przez inną maszynę VM lub skopiowano go z końcową spacją/znakiem nowej linii.'
          ],
          resolution: [
            'Wygeneruj świeży token w Manager (dla ważnego, nieużywanego UUID) i zweryfikuj `show sdwan control local-properties | include uuid|otp`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wygenerowanie minimalnego pliku rozruchowego USB ze statycznym IP',
        objectives: [
          'Przygotować czysty, minimalny plik `ciscosdwan.cfg` bez zbędnego rozrostu warstwy usługowej',
          'Zweryfikować dokładne wymagania FAT32 i nazwy pliku dla techników terenowych'
        ],
        steps: [
          'Napisz plik rozruchowy Day-0 dla `site-id 1050` z dokumentacyjnym adresem RFC 5737 `198.51.100.10/30` i bramą `198.51.100.9`.',
          'Uwzględnij krok instalacji Enterprise Root CA dla izolowanego zakładu produkcyjnego.',
          'Udokumentuj różnicę między `ciscosdwan.cfg` (fizyczny cEdge) a `ciscosdwan_cloud_init.cfg` (wirtualny C8000V).'
        ]
      },
      interviewQA: [
        {
          q: 'Kiedy wymagany jest ręczny rozruch lub rozruch z USB zamiast Cisco PnP?',
          a: 'B1-B2: Zawsze wtedy, gdy lokalizacja nie ma DHCP, używa statycznego IP/PPPoE lub jest siecią izolowaną bez dostępu do Internetu. Szczegóły Senior: Łącza ISP ze statycznym IP, tagowane dot1Q uplinki, biura wyłącznie z MPLS bez wyjścia do Internetu oraz suwerenne/OT sieci izolowane nie mogą automatycznie osiągnąć `devicehelper.cisco.com` i wymagają jawnych plików rozruchowych Day-0 (`ciscosdwan.cfg`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego plik rozruchowy Day-0 powinien pozostać minimalistyczny zamiast zawierać pełną konfigurację oddziału?',
          a: 'B1-B2: Aby Manager pozostał jedynym źródłem prawdy i czysto wypchnął pełną konfigurację po przyłączeniu. Szczegóły Senior: Upchnięcie usługowych VRF, BGP i ACL w pliku rozruchowym tworzy zduplikowany stan, zwiększa ryzyko literówek i powoduje konflikty scalania NETCONF, gdy Manager dołącza oficjalny Device Template lub Configuration Group.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki prosty błąd powoduje, że przygotowane w systemie Windows nośniki USB po cichu nie działają na fizycznych cEdge?',
          a: 'B1-B2: Formatowanie jako NTFS lub przypadkowe pozostawienie `.txt` na końcu nazwy pliku. Szczegóły Senior: IOS-XE oczekuje pliku **`ciscosdwan.cfg`** (lub `ciscosdwan_cloud_init.cfg` dla cloud-init) w katalogu głównym partycji **FAT32** na USB; ukryte rozszerzenia takie jak `ciscosdwan.cfg.txt` powodują pominięcie lokalnego rozruchu i zatrzymanie w PnP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki dodatkowy plik trzeba dostarczyć wraz z konfiguracją rozruchową Day-0 w sieci izolowanej z Enterprise Root CA?',
          a: 'B1-B2: Łańcuch certyfikatów Enterprise Root (oraz wszystkich pośrednich) CA. Szczegóły Senior: Bez publicznego dostarczania przez ZTP/PnP cEdge przy starcie ufa wyłącznie wbudowanym CA Cisco; należy zainstalować kompletny łańcuch zaufania PEM (`root-ca-chain install`), zanim zweryfikuje on certyfikaty lokalnych serwerów Validator i Manager.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-onb-dtls-tls-control
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-dtls-tls-control',
    {
      title: 'Керівні з’єднання — DTLS (UDP 12346) і TLS (TCP 23456), зміна портів і набори шифрів',
      designBrief:
        'Опануйте особливості транспорту площини керування DTLS (UDP 12346–12426) і TLS (TCP 23456–23536), крок зміни портів (зсув +20), урахування MTU й посилення захисту сучасних наборів шифрів.',
      overview:
        'Catalyst SD-WAN будує шифровані тунелі площини керування між граничними вузлами WAN і Validator/Manager/Controller за допомогою **DTLS (UDP, за замовчуванням)** або **TLS (TCP, опційно)**. Розуміння **базового порту `12346`**, **зміни портів (port hopping, зсув `+20` до `12426`)** і моментів, коли слід перейти на **TLS (`23456`–`23536`)**, заощаджує години під час налагодження суворих корпоративних міжмережевих екранів і обмежень швидкості UDP у провайдерів.',
      keyConcepts: [
        {
          term: 'DTLS (за замовчуванням: UDP 12346) проти TLS (TCP 23456)',
          detail:
            '**DTLS** працює поверх UDP із низькими накладними витратами та нативною сумісністю зі STUN для виявлення NAT — тому це типовий протокол керування Cisco. **TLS** працює поверх TCP (типовий базовий порт `23456`) і чудово показує себе за **суворими корпоративними міжмережевими екранами, орієнтованими на TCP, проксі або супутниковими каналами з втратами**, які ріжуть/обмежують UDP.'
        },
        {
          term: 'Зміна портів — Port Hopping (крок +20, максимум 5 портів)',
          detail:
            'Коли кілька керівних з’єднань виходять з-за **однієї публічної IP-адреси PAT/NAT** або порт недоступний, SD-WAN перебирає порти з **кроком `+20`**: `12346` → `12366` → `12386` → `12406` → `12426` (DTLS) або `23456` → `23476` → `23496` → `23516` → `23536` (TLS). Блокування `12366+` порушує відмовостійкість між кількома Controller!'
        },
        {
          term: 'Узгодження наборів шифрів',
          detail:
            'Керівні тунелі узгоджують стійкі шифри AEAD/TLS 1.2/1.3 (наприклад, `AES256-GCM-SHA384`). Посилені аудити безпеки (FIPS/комплаєнс) можуть обмежити застарілі шифри CBC одночасно на **обох** сторонах — і на Controller, і на граничних маршрутизаторах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Validator завжди спершу використовує DTLS',
          detail:
            'Зверніть увагу на тонкий нюанс: навіть коли ви налаштовуєте **TLS** для керівних з’єднань із Manager і Controller, **початкова оркестрація до Validator зазвичай усе одно працює через DTLS (UDP 12346)** (якщо не застосовано специфічну підтримку/конфігурацію TLS для Validator). Завжди дозволяйте UDP 12346 до Validator навіть у проєктах із пріоритетом TLS!'
        },
        {
          title: 'Зсуви портів багатоядерних Controller',
          detail:
            'Високонавантажені Controller і Manager розподіляють з’єднання DTLS/TLS між кількома потоками CPU (екземпляри `vdaemon`), прив’язаними до зміщених портів (`12346`, `12446`, `12546`, `12646`, `12746`… на багатоядерних контролерах Cisco Cloud). Дозвіл у правилах міжмережевого екрана лише одного порту `12346` спричиняє **випадкові часткові відмови**!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вважайте, що на корпоративному міжмережевому екрані достатньо відкрити *лише* `UDP 12346`. **Дозволяйте повний діапазон портів керування**, задокументований у матриці міжмережевого екрана Cisco (зазвичай `UDP 12346–12426` / зсуви ядер контролерів і `TCP 23456–23536`, якщо ввімкнено TLS).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед глобальним перемиканням транспорту площини керування з **DTLS на TLS** протестуйте зміну на **одному пілотному майданчику** за Controller, налаштованим приймати *одночасно* і DTLS, і TLS (`dual-stack`). Якщо TLS не спрацює, повернення протоколу керування на тунельному інтерфейсі граничного вузла чисто поверне його на DTLS.'
        }
      ],
      cliTitles: [
        'Перевірка активного протоколу DTLS/TLS, локальних/віддалених портів і шифрів (Simulated evidence)',
        'Перемикання пріоритету керування тунельного інтерфейсу на TLS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections` підтверджує активні сесії `dtls` (`12346`/`12366`) або `tls` (`23456`/`23476`) з підтвердженим набором шифрів `AES256-GCM` та активним зсувом port-hopping.',
      troubleshooting: [
        {
          symptom: 'Філіальний маршрутизатор чисто підключається до Controller-1, але не може встановити друге з’єднання до Controller-2',
          causes: [
            'Міжмережевий екран дозволив лише `UDP 12346` і заблокував порти перемикання (`12366`, `12386`, `12406`, `12426`).',
            'На граничному маршрутизаторі вручну вимкнено port-hopping, поки він перебуває за спільним NAT.'
          ],
          resolution: [
            'Відкрийте на міжмережевих екранах повні діапазони портів Cisco SD-WAN DTLS (`UDP 12346–12426`) та/або TLS (`TCP 23456–23536`).',
            'Перевірте статус `port-hop` у `show sdwan control local-properties`.'
          ]
        },
        {
          symptom: 'Керівні тунелі DTLS постійно перериваються (flap) на супутниковому або обмеженому каналі ISP',
          causes: [
            'Провайдер агресивно обмежує/відкидає трафік UDP або фрагментує великі пакети сертифікатів DTLS під час рукостискання.'
          ],
          resolution: [
            'Увімкніть **TLS (TCP 23456)** на Controller та `tunnel-interface` граничного вузла для надійного повторного передавання та сегментації TCP під час рукостискання.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Port-Hopping DTLS та аудит дозволів міжмережевого екрана',
        objectives: [
          'Обчислити 5 типових портів зі зсувом для DTLS і TLS',
          'Перевірити поведінку, коли базовий порт 12346 заблоковано'
        ],
        steps: [
          'Випишіть усі 5 типових портів DTLS (`12346` + кроки по `20`) та всі 5 портів TLS (`23456` + кроки по `20`).',
          'Поясніть, чому багатоядерні Controller потребують додаткових зсувів портів понад `12426`.',
          'Задокументуйте, коли слід віддавати перевагу TLS над DTLS, і перевірте, що саме все одно вимагає Validator.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Catalyst SD-WAN за замовчуванням використовує DTLS (UDP 12346) замість TLS (TCP 23456)?',
          a: 'B1-B2: UDP має менші накладні витрати й безперебійно працює з проходженням NAT і виявленням через STUN. Деталі Senior: DTLS уникає деградації TCP-over-TCP, підтримує вбудоване пробивання NAT / зондування STUN через Validator і мінімізує затримку рукостискання — тоді як TLS залишається доступним для міжмережевих екранів із підтримкою лише TCP або супутникових каналів із втратами.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо адміністратор міжмережевого екрана дозволить ЛИШЕ `UDP 12346` і заблокує все інше?',
          a: 'B1-B2: Керівні з’єднання можуть випадково падати або підключатися лише до одного контролера. Деталі Senior: SD-WAN використовує **port hopping** (крок `+20`: `12346, 12366, 12386, 12406, 12426`), щоб обходити заблоковані порти й балансувати сесії до кількох контролерів за PAT, а багатоядерні хмарні контролери додатково слухають вищі зсуви портів. Блокування портів перемикання порушує резервування та хмарне масштабування.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли переведення керівних з’єднань із DTLS на TLS є виправданим?',
          a: 'B1-B2: Коли ISP або корпоративний міжмережевий екран обмежує, відкидає чи пошкоджує пакети UDP. Деталі Senior: Канали з втратами (VSAT / застарілі стільникові мережі) або обмежувальні проксі й міжмережеві екрани, що надійно пропускають TCP, але відкидають фрагментовані пакети UDP під час рукостискання сертифікатів DTLS, виграють від TLS (`TCP 23456–23536`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому потрібно перевіряти порти DTLS/UDP, навіть якщо ви ввімкнули TLS для з’єднань із Manager і Controller?',
          a: 'B1-B2: Підключення до Validator і тунелі даних IPsec усе одно значною мірою залежать від UDP. Деталі Senior: Навіть за наявності керівних тунелів TLS до Controller/Manager **площина даних IPsec ESP (`UDP 12346–12426` / `4500`)** і початкове **виявлення Validator через STUN/DTLS** вимагають доступності UDP через WAN.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Połączenia sterujące — DTLS (UDP 12346) i TLS (TCP 23456), zmiana portów i zestawy szyfrów',
      designBrief:
        'Opanuj właściwości transportu płaszczyzny sterowania DTLS (UDP 12346–12426) i TLS (TCP 23456–23536), krok zmiany portów (przesunięcie +20), uwarunkowania MTU i wzmacnianie ochrony współczesnych zestawów szyfrów.',
      overview:
        'Catalyst SD-WAN zestawia szyfrowane tunele płaszczyzny sterowania między routerami WAN Edge a Validator/Manager/Controller z użyciem **DTLS (UDP, domyślnie)** lub **TLS (TCP, opcjonalnie)**. Zrozumienie **portu bazowego `12346`**, **przeskakiwania portów (port hopping, przesunięcie `+20` aż do `12426`)** oraz sytuacji wymagających przejścia na **TLS (`23456`–`23536`)** oszczędza godziny podczas diagnozowania restrykcyjnych zapór firmowych i limitowania UDP przez operatorów.',
      keyConcepts: [
        {
          term: 'DTLS (domyślnie: UDP 12346) vs TLS (TCP 23456)',
          detail:
            '**DTLS** działa po UDP z niskim narzutem i natywną zgodnością ze STUN do wykrywania NAT — dlatego jest domyślnym protokołem sterowania Cisco. **TLS** działa po TCP (domyślny port bazowy `23456`) i świetnie sprawdza się za **restrykcyjnymi zaporami przyjaznymi dla TCP, proxy lub stratnymi łączami satelitarnymi**, które dławią lub odrzucają UDP.'
        },
        {
          term: 'Port Hopping (przesunięcie +20, maks. 5 portów)',
          detail:
            'Gdy wiele połączeń sterujących wychodzi zza **jednego publicznego IP PAT/NAT** lub port zawodzi, SD-WAN przeskakuje porty co **`+20`**: `12346` → `12366` → `12386` → `12406` → `12426` (DTLS) lub `23456` → `23476` → `23496` → `23516` → `23536` (TLS). Blokowanie `12366+` psuje redundancję między wieloma Controller!'
        },
        {
          term: 'Zgodność zestawów szyfrów',
          detail:
            'Tunele sterujące negocjują silne szyfry AEAD/TLS 1.2/1.3 (np. `AES256-GCM-SHA384`). Zaostrzone audyty bezpieczeństwa (FIPS/compliance) mogą wyłączyć starsze szyfry CBC równocześnie po **obu** stronach — na Controller i routerach brzegowych.'
        }
      ],
      architectureDetails: [
        {
          title: 'Validator zawsze najpierw używa DTLS',
          detail:
            'Zwróć uwagę na subtelny szczegół: nawet po skonfigurowaniu **TLS** dla połączeń sterujących do Manager i Controller **wstępna orkiestracja z Validator nadal powszechnie działa po DTLS (UDP 12346)** (o ile nie obowiązuje dedykowana obsługa/konfiguracja TLS dla Validator). Zawsze zezwalaj na UDP 12346 do Validator nawet w projektach preferujących TLS!'
        },
        {
          title: 'Przesunięcia portów wielordzeniowych Controller',
          detail:
            'Wysokoskalowe Controller i Manager rozkładają połączenia DTLS/TLS na wiele wątków CPU (instancje `vdaemon`) przypisanych do przesuniętych portów (`12346`, `12446`, `12546`, `12646`, `12746`… na wielordzeniowych kontrolerach Cisco Cloud). Dopuszczenie w regułach zapory wyłącznie jednego portu `12346` powoduje **losowe częściowe awarie**!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie zakładaj, że na zaporze firmowej wystarczy zezwolić *tylko* na `UDP 12346`. **Zezwalaj na pełny zakres portów sterowania** udokumentowany w macierzy zapory Cisco (zwykle `UDP 12346–12426` / przesunięcia rdzeni kontrolerów oraz `TCP 23456–23536`, jeśli włączono TLS).'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed globalną zmianą transportu płaszczyzny sterowania z **DTLS na TLS** przetestuj zmianę w **jednej lokalizacji pilotażowej** za Controller skonfigurowanym do nasłuchu *zarówno* na DTLS, jak i TLS jednocześnie (`dual-stack`). Jeśli TLS zawiedzie, przywrócenie protokołu sterowania na interfejsie tunelowym routera czysto cofnie ruch do DTLS.'
        }
      ],
      cliTitles: [
        'Inspekcja aktywnego protokołu DTLS/TLS, portów lokalnych/zdalnych i szyfrów (Simulated evidence)',
        'Przełączenie preferencji sterowania interfejsu tunelowego na TLS (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections` potwierdza aktywne sesje `dtls` (`12346`/`12366`) lub `tls` (`23456`/`23476`) ze zweryfikowanym zestawem szyfrów `AES256-GCM` i aktywnym przesunięciem port-hopping.',
      troubleshooting: [
        {
          symptom: 'Router oddziałowy łączy się poprawnie z Controller-1, lecz nie zestawia drugiego połączenia z Controller-2',
          causes: [
            'Zapora zezwoliła wyłącznie na `UDP 12346` i zablokowała porty przeskoku (`12366`, `12386`, `12406`, `12426`).',
            'Na routerze brzegowym ręcznie wyłączono port-hopping podczas pracy za współdzielonym NAT.'
          ],
          resolution: [
            'Otwórz na zaporach pełne zakresy portów Cisco SD-WAN DTLS (`UDP 12346–12426`) i/lub TLS (`TCP 23456–23536`).',
            'Zweryfikuj status `port-hop` w `show sdwan control local-properties`.'
          ]
        },
        {
          symptom: 'Tunele sterujące DTLS stale zrywają połączenie (flap) na łączu satelitarnym lub restrykcyjnym łączu ISP',
          causes: [
            'ISP agresywnie limituje/odrzuca ruch UDP lub fragmentuje duże pakiety certyfikatów DTLS podczas uzgadniania.'
          ],
          resolution: [
            'Włącz **TLS (TCP 23456)** na Controller i `tunnel-interface` routera brzegowego, aby uzyskać niezawodną retransmisję i segmentację TCP podczas uzgadniania.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Port-Hopping DTLS i audyt reguł zapory',
        objectives: [
          'Obliczyć 5 domyślnych przesuniętych portów DTLS i TLS',
          'Przetestować zachowanie przy zablokowanym porcie bazowym 12346'
        ],
        steps: [
          'Wypisz wszystkie 5 domyślnych portów DTLS (`12346` + kroki co `20`) oraz wszystkie 5 portów TLS (`23456` + kroki co `20`).',
          'Wyjaśnij, dlaczego wielordzeniowe Controller wymagają dodatkowych przesunięć portów powyżej `12426`.',
          'Udokumentuj, kiedy preferować TLS nad DTLS i sprawdź, czego nadal wymaga Validator.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Catalyst SD-WAN używa domyślnie DTLS (UDP 12346) zamiast TLS (TCP 23456)?',
          a: 'B1-B2: UDP ma mniejszy narzut i płynnie współpracuje z przechodzeniem przez NAT oraz wykrywaniem STUN. Szczegóły Senior: DTLS unika degradacji TCP-over-TCP, wspiera wbudowane przebijanie NAT / sondowanie STUN przez Validator i utrzymuje minimalne opóźnienie uzgadniania — natomiast TLS pozostaje dostępny dla zapór akceptujących tylko TCP lub stratnych łączy satelitarnych.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli administrator zapory zezwoli TYLKO na `UDP 12346` i zablokuje całą resztę?',
          a: 'B1-B2: Połączenia sterujące mogą losowo zawodzić lub zestawiać się tylko z jednym kontrolerem. Szczegóły Senior: SD-WAN stosuje **port hopping** (przesunięcie `+20`: `12346, 12366, 12386, 12406, 12426`), aby omijać zablokowane porty i równoważyć sesje do wielu kontrolerów za PAT, a wielordzeniowe kontrolery chmurowe używają wyższych przesunięć portów. Blokowanie portów przeskoku niszczy redundancję i skalowanie chmurowe.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy przełączenie połączeń sterujących z DTLS na TLS jest uzasadnione?',
          a: 'B1-B2: Gdy ISP lub zapora firmowa dławi, odrzuca albo uszkadza pakiety UDP. Szczegóły Senior: Stratne łącza (VSAT / starsze łącza komórkowe) lub restrykcyjne proxy i zapory niezawodnie obsługujące TCP, lecz odrzucające pofragmentowane pakiety UDP uzgadniania certyfikatów DTLS, zyskują na TLS (`TCP 23456–23536`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nadal trzeba audytować porty DTLS/UDP, nawet jeśli włączono TLS dla połączeń z Manager i Controller?',
          a: 'B1-B2: Przyłączanie do Validator i tunele danych IPsec wciąż mocno polegają na UDP. Szczegóły Senior: Nawet przy tunelach sterujących TLS do Controller/Manager **płaszczyzna danych IPsec ESP (`UDP 12346–12426` / `4500`)** oraz początkowe **wykrywanie Validator przez STUN/DTLS** wymagają osiągalności UDP przez WAN.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-onb-vbond-redundancy
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-vbond-redundancy',
    {
      title: 'Висока доступність Validator — циклічний DNS, дві публічні IP-адреси й особливості Anycast',
      designBrief:
        'Спроєктуйте високодоступну конфігурацію Validator (vBond) із циклічним розподілом через кілька A-записів DNS, публічними IP у двох зонах доступності й налаштуванням TTL. Поясніть, чому непродумане використання Anycast або балансувальників із VIP порушує оркестрацію STUN.',
      overview:
        'Єдиний Validator є єдиною точкою відмови оркестрації під час підключення нових філій та повторної реєстрації граничних вузлів після відновлення. Рекомендований Cisco шаблон HA — це **щонайменше два незалежні Validator на окремих публічних IP-адресах** (у різних зонах доступності AZ або ЦОД), опублікованих під **одним спільним DNS FQDN (кілька A-записів)** — а НЕ за традиційним зворотним проксі або балансувальником L4.',
      keyConcepts: [
        {
          term: 'Розв’язання DNS через кілька A-записів',
          detail:
            'FQDN на кшталт `vbond.enterprise.example` розв’язується в кілька публічних IP-адрес Validator (наприклад, `203.0.113.10` та `198.51.100.10`). Граничні вузли WAN кешують повернутий список і автоматично **пробують наступний IP зі списку**, якщо перший Validator не відповідає за тайм-аутом — забезпечуючи активне резервування без збереження стану та без вузького місця балансувальника.'
        },
        {
          term: 'Чому стандартні балансувальники NAT/VIP ламають Validator',
          detail:
            'Розміщення двох Validator за **єдиним VIP-балансувальником** порушує **очікування щодо вихідного IP у STUN/DTLS** і створює асиметричні зворотні шляхи UDP. Якщо граничний вузол надсилає DTLS на VIP `A`, а Validator відповідає з IP `B`, міжмережеві екрани філії зі збереженням стану миттєво відкидають пакет.'
        },
        {
          term: 'DNS TTL і гнучкість обслуговування',
          detail:
            'Тримайте **TTL для FQDN Validator низьким (60–300 секунд)**. Під час міграції або аварії Validator у ЦОД чи хмарі завчасне зниження TTL дозволяє швидко оновити DNS, щоб маршрутизатори під час відновлення перестали звертатися до виведеного з експлуатації IP Validator.'
        }
      ],
      architectureDetails: [
        {
          title: 'Подвійна транспортна доступність: приватний MPLS + публічний DIA',
          detail:
            'Якщо ваші філії мають **і MPLS, і DIA**, переконайтеся, що DNS розв’язує Validator в IP-адреси, доступні на *обох* транспортах — або розгорніть **гібридну доступність** (публічний IP Validator обережно анонсується чи доступний через локальний вихід DIA, плюс приватний маршрут, якщо існують майданчики лише з MPLS). Пам’ятайте: майданчики лише з MPLS не можуть досягти `203.0.113.x` без виділеного інтернет-шлюзу або приватного інтерфейсу Validator.'
        },
        {
          title: 'Компроміси Anycast для глобальних підприємств',
          detail:
            'Непродуманий **BGP Anycast**, який анонсує ту саму IP-адресу Validator з ЦОД у ЄС і США, ризикує спричинити перемикання маршруту посеред рукостискання під час збіжності BGP, розриваючи сесії DTLS зі збереженням стану. Cisco **рекомендує унікальні unicast-адреси + кілька A-записів DNS** (або GeoDNS, що спрямовує регіони на регіональні unicast Validator).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не розгортайте два Validator, які поділяють **один і той самий гіпервізор, один канал ISP або одну HA-пару міжмережевих екранів**. Справжня висока доступність вимагає **незалежних доменів відмови** (окрема AZ/ЦОД + окрема публічна AS/ISP).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Щоб безпечно перевірити HA Validator, тимчасово заблокуйте UDP 12346 до Validator-1 на **одній пілотній філії** й переконайтеся, що вона плавно перемикається на Validator-2 із DNS без переривання активного трафіку Controller/OMP або BFD. Одразу після цього відновіть правило для Validator-1.'
        }
      ],
      cliTitles: [
        'Перевірка розв’язання кількох IP у DNS для Validator на cEdge (Simulated evidence)',
        'Аудит підключення обох Validator до Manager і Controller (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hosts vbond.enterprise.example` повертає дві різні документаційні IP-адреси RFC 5737, що представляють Validator у різних AZ/ЦОД, а Manager одночасно підтримує активні з’єднання `up` із кожним Validator.',
      troubleshooting: [
        {
          symptom: 'Коли Validator-1 виходить із ладу під час тесту DR, віддалені філії не перемикаються на Validator-2',
          causes: [
            'У Day-0 конфігурації філії жорстко прописано сирий IP Validator-1 замість спільного FQDN.',
            'DNS-сервер повернув лише один A-запис або закешував застарілий IP із 24-годинним TTL.'
          ],
          resolution: [
            'Стандартизуйте кожен шаблон граничного вузла на **FQDN Validator** (ніколи не використовуйте сирі IP).',
            'Додайте публічний IP Validator-2 до того самого набору A-записів DNS і знизьте TTL до 60–300 секунд.'
          ]
        },
        {
          symptom: 'Manager відхиляє Validator-2 або філії повідомляють про невідповідність `valid-vedges` під час перемикання',
          causes: [
            'Validator-2 відсутній у списку пристроїв Manager або не виконалася синхронізація списку дозволених серійних номерів після додавання Validator-2.'
          ],
          resolution: [
            'Переконайтеся, що обидва Validator мають статус `up` у `show control connections` на Manager, і запустіть **Send to Controllers** для синхронізації білих списків.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування DNS HA для двох Validator та перемикання',
        objectives: [
          'Спроєктувати розгортання Validator у двох AZ без спільних доменів відмови',
          'Переконатися, чому DNS із кількома A-записами перевершує L4 VIP-балансування'
        ],
        steps: [
          'Призначте дві окремі документаційні IP-адреси RFC 5737 (`203.0.113.10`, `198.51.100.10`) для `vbond.enterprise.example` із TTL `300s`.',
          'Перевірте, що Manager і кожен Controller підключаються до **обох** Validator одночасно.',
          'Простежте точну послідовність перемикання, коли філія під час відновлення звертається до Validator-1 (недоступний) і переходить на Validator-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco рекомендує циклічний DNS із кількома A-записами замість розміщення Validator за VIP балансувальника навантаження?',
          a: 'B1-B2: Балансувальники навантаження ускладнюють відповіді UDP/STUN і додають зайву точку відмови. Деталі Senior: Validator виконують оркестрацію STUN/DTLS без збереження стану. Граничні вузли нативно кешують кілька A-записів DNS і чисто перебирають їх за тайм-аутом; розміщення Validator за VIP створює ризик асиметричних вихідних IP у UDP, збою виявлення NAT та відкидання пакетів міжмережевими екранами філії зі збереженням стану.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому для Validator у Catalyst SD-WAN зазвичай уникають непродуманого BGP Anycast?',
          a: 'B1-B2: Якщо маршрутизація зміниться посеред з’єднання, шифроване рукостискання зламається. Деталі Senior: Сесії DTLS зберігають стан відносно конкретного вузла Validator, що обробляє рукостискання. Неконтрольований флапінг маршрутів Anycast перекидає пакети на інший Validator посеред рукостискання. Використання унікальних unicast IP із кількома A-записами DNS (або GeoDNS) робить сесії детермінованими.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо жорстко прописати сирий IP Validator-1 у 500 конфігураціях філій і знадобиться перенести ЦОД?',
          a: 'B1-B2: Доведеться вручну оновлювати IP на всіх 500 маршрутизаторах. Деталі Senior: Використання **DNS FQDN** повністю абстрагує зміни IP: ви піднімаєте нові Validator, додаєте їх до A-записів DNS із низьким TTL, даєте граничним вузлам плавно мігрувати та виводите старі IP з експлуатації без жодної правки конфігурації філій.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи підключаються Manager і Controller лише до одного Validator, чи до ВСІХ Validator?',
          a: 'B1-B2: До ВСІХ Validator одночасно. Деталі Senior: Тоді як граничному вузлу WAN достатньо однієї активної реєстрації на Validator, Manager і Controller підтримують постійні з’єднання з *кожним* Validator, щоб білі списки серійних номерів, ланцюжки Root CA та списки IP контролерів залишалися ідентично синхронізованими по всій площині оркестрації.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Wysoka dostępność Validator — rotacja DNS, dwa publiczne adresy IP i uwarunkowania Anycast',
      designBrief:
        'Zaprojektuj wysoką dostępność Validator (vBond) z rotacją wielu rekordów A w DNS, publicznymi IP w dwóch strefach dostępności i strojeniem TTL. Wyjaśnij, dlaczego nieprzemyślane użycie Anycast lub mechanizmów równoważenia ruchu z VIP zakłóca orkiestrację STUN.',
      overview:
        'Pojedynczy Validator stanowi pojedynczy punkt awarii orkiestracji podczas przyłączania nowych oddziałów i ponownej rejestracji wracających routerów brzegowych. Rekomendowany przez Cisco wzorzec HA to **co najmniej dwa niezależne Validator na osobnych publicznych adresach IP** (w różnych strefach dostępności AZ/DC) opublikowanych pod **jedną wspólną nazwą DNS FQDN (wiele rekordów A)** — a NIE za tradycyjnym reverse proxy czy równoważeniem ruchu L4.',
      keyConcepts: [
        {
          term: 'Rozwiązywanie DNS z wieloma rekordami A',
          detail:
            'Nazwa FQDN taka jak `vbond.enterprise.example` rozwiązuje się do wielu publicznych IP Validator (np. `203.0.113.10` i `198.51.100.10`). Routery brzegowe WAN buforują zwróconą listę i automatycznie **próbują kolejnego IP z listy**, jeśli pierwszy Validator przekroczy limit czasu — zapewniając bezstanowe aktywne HA bez wąskiego gardła load balancera.'
        },
        {
          term: 'Dlaczego standardowe load balancery NAT/VIP psują Validator',
          detail:
            'Umieszczenie dwóch Validator za **pojedynczym VIP load balancera** narusza **oczekiwania STUN/DTLS wobec źródłowego adresu IP** i tworzy asymetryczne ścieżki powrotne UDP. Jeśli router brzegowy wyśle DTLS na VIP `A`, a Validator odpowie z IP `B`, stanowe zapory oddziału natychmiast odrzucą pakiet.'
        },
        {
          term: 'DNS TTL i zwinność prac serwisowych',
          detail:
            'Utrzymuj **niski TTL (60–300 sekund)** dla FQDN Validator. Podczas migracji lub awarii Validator w DC/chmurze wcześniejsze obniżenie TTL pozwala błyskawicznie zaktualizować DNS, aby wracające oddziały przestały trafiać pod wycofany adres IP Validator.'
        }
      ],
      architectureDetails: [
        {
          title: 'Podwójna osiągalność transportowa: prywatny MPLS + publiczny DIA',
          detail:
            'Jeśli Twoje oddziały mają **zarówno MPLS, jak i DIA**, upewnij się, że DNS rozwiązuje Validator na adresy osiągalne w *obu* transportach — albo wdróż **osiągalność hybrydową** (publiczny IP Validator rozgłaszany ostrożnie lub osiągalny przez wyjście DIA, plus trasa prywatna, jeśli istnieją lokalizacje wyłącznie MPLS). Pamiętaj: lokalizacje wyłącznie MPLS nie osiągną `203.0.113.x` bez dedykowanej bramy internetowej lub prywatnego interfejsu Validator.'
        },
        {
          title: 'Kompromisy Anycast w firmach globalnych',
          detail:
            'Nieprzemyślany **BGP Anycast** rozgłaszający dokładnie ten sam IP Validator z DC w UE i USA grozi zmianą trasy w trakcie uzgadniania podczas konwergencji BGP, zrywając stanowe sesje DTLS. Cisco **zaleca unikalne adresy unicast + wiele rekordów A w DNS** (lub GeoDNS kierujący regiony do regionalnych unicastowych Validator).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj dwóch Validator współdzielących **ten sam host hypervisora, to samo łącze ISP ani tę samą parę HA zapór**. Prawdziwe HA wymaga **niezależnych domen awarii** (osobne AZ/DC + osobny publiczny AS/ISP).'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Aby bezpiecznie przetestować HA Validator, tymczasowo zablokuj UDP 12346 do Validator-1 w **jednym pilotażowym oddziale** i potwierdź płynne przełączenie na Validator-2 z DNS bez przerywania aktywnego ruchu Controller/OMP ani BFD. Natychmiast po teście przywróć regułę dla Validator-1.'
        }
      ],
      cliTitles: [
        'Weryfikacja rozwiązywania wielu IP w DNS dla Validator na cEdge (Simulated evidence)',
        'Audyt połączenia obu Validator z Manager i Controller (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hosts vbond.enterprise.example` zwraca dwa różne dokumentacyjne adresy IP RFC 5737 reprezentujące Validator w osobnych AZ/DC, a Manager utrzymuje aktywne połączenia `up` z każdym Validator jednocześnie.',
      troubleshooting: [
        {
          symptom: 'Gdy Validator-1 staje się niedostępny podczas testu DR, zdalne oddziały nie przełączają się na Validator-2',
          causes: [
            'W konfiguracji Day-0 oddziału zaszyto na sztywno surowy IP Validator-1 zamiast wspólnego FQDN.',
            'Serwer DNS zwrócił tylko jeden rekord A lub buforował nieaktualny IP z 24-godzinnym TTL.'
          ],
          resolution: [
            'Ujednolić każdy szablon routera brzegowego na **FQDN Validator** (nigdy surowe adresy IP).',
            'Dodaj publiczny IP Validator-2 do tego samego zestawu rekordów A w DNS i obniż TTL do 60–300 sekund.'
          ]
        },
        {
          symptom: 'Manager odrzuca Validator-2 lub oddziały zgłaszają niezgodność `valid-vedges` podczas przełączania',
          causes: [
            'Validator-2 brakuje na liście urządzeń Manager lub nie wykonano synchronizacji listy dozwolonych numerów seryjnych po dodaniu Validator-2.'
          ],
          resolution: [
            'Potwierdź, że oba Validator mają stan `up` w `show control connections` na Manager i wywołaj **Send to Controllers** w celu synchronizacji białych list.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt DNS HA dla dwóch Validator i przełączania awaryjnego',
        objectives: [
          'Zaprojektować wdrożenie Validator w dwóch AZ bez współdzielonych domen awarii',
          'Zweryfikować, dlaczego DNS z wieloma rekordami A przewyższa równoważenie ruchu L4 VIP'
        ],
        steps: [
          'Przypisz dwa odrębne dokumentacyjne adresy IP RFC 5737 (`203.0.113.10`, `198.51.100.10`) do `vbond.enterprise.example` z TTL `300s`.',
          'Zweryfikuj, że Manager i każdy Controller łączą się z **oboma** Validator równocześnie.',
          'Prześledź dokładną sekwencję przełączenia, gdy odzyskujący łączność oddział trafia na Validator-1 (niedostępny) i przechodzi na Validator-2.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco zaleca rotację DNS z wieloma rekordami A zamiast umieszczania Validator za VIP load balancera?',
          a: 'B1-B2: Load balancery komplikują odpowiedzi UDP/STUN i wprowadzają dodatkowy punkt awarii. Szczegóły Senior: Validator prowadzą bezstanową orkiestrację STUN/DTLS. Routery brzegowe natywnie buforują wiele rekordów A z DNS i czysto rotują po przekroczeniu czasu; umieszczenie Validator za VIP grozi asymetrycznymi źródłowymi IP UDP, błędnym wykrywaniem NAT i odrzucaniem pakietów przez stanowe zapory oddziałów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zwykle unika się nieprzemyślanego BGP Anycast dla Validator w Catalyst SD-WAN?',
          a: 'B1-B2: Jeśli routing zmieni się w trakcie połączenia, szyfrowane uzgadnianie zostanie zerwane. Szczegóły Senior: Sesje DTLS są stanowe wobec konkretnego węzła Validator obsługującego uzgadnianie. Niekontrolowany flapping tras Anycast przerzuca pakiety do innego Validator w połowie uzgadniania. Użycie unikalnych adresów unicast z wieloma rekordami A w DNS (lub GeoDNS) zachowuje deterministyczność sesji.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, jeśli wpiszesz na sztywno surowy IP Validator-1 w 500 konfiguracjach oddziałów i musisz przenieść Data Center?',
          a: 'B1-B2: Musisz ręcznie zmodyfikować wszystkie 500 routerów, aby zaktualizować IP. Szczegóły Senior: Użycie **DNS FQDN** całkowicie abstrahuje zmiany adresów IP: uruchamiasz nowe Validator, dodajesz je do rekordów A w DNS z niskim TTL, pozwalasz routerom łagodnie migrować i wycofujesz stare IP bez żadnych zmian konfiguracji w oddziałach.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy Manager i Controller łączą się tylko z jednym Validator, czy ze WSZYSTKIMI Validator?',
          a: 'B1-B2: Ze WSZYSTKIMI Validator jednocześnie. Szczegóły Senior: Podczas gdy router WAN Edge potrzebuje tylko jednej aktywnej rejestracji w Validator, Manager i Controller utrzymują stałe połączenia z *każdym* Validator, aby białe listy numerów seryjnych, łańcuchy Root CA oraz listy IP kontrolerów pozostawały identycznie zsynchronizowane w całej płaszczyźnie orkiestracji.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-onb-controller-affinity
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-controller-affinity',
    {
      title: 'Групи контролерів, Max-Control-Connections і регіональна прив’язка vSmart',
      designBrief:
        'Масштабуйте глобальні площини керування SD-WAN за допомогою Controller Groups, `max-control-connections` і регіональної прив’язки Controller (vSmart), щоб обмежити затримку, звузити зону впливу відмов і забезпечити передбачуване резервування.',
      overview:
        'У невеликій мережі на 50 майданчиків кожна філія просто підключається до обох Controller. У **глобальному розгортанні на 2 000 майданчиків у регіонах EMEA, Americas та APAC** підключення кожної філії до кожного Controller марнує тунелі, додає трансокеанську затримку та розширює домени відмови. **Controller Groups**, **`max-control-connections`** і **`controller-group-list`** дають архітекторам змогу детерміновано закріпити філії за регіональними парами Controller з автоматичним міжрегіональним резервуванням.',
      keyConcepts: [
        {
          term: '`max-control-connections` (типово: 2 на транспорт)',
          detail:
            'Задає **максимальну кількість активних з’єднань із Controller (vSmart)**, дозволену на один транспортний інтерфейс WAN (`tunnel-interface`). Значення `max-control-connections 2` одночасно на `mpls` і `biz-internet` дає до 4 з’єднань на граничний вузол (якщо не обмежено глобально) — запобігаючи відкриттю зайвих сесій до 8 глобальних Controller.'
        },
        {
          term: 'Controller Groups (`group-id`)',
          detail:
            'Кожен Controller позначається цілочисельним **`controller-group-id`** (наприклад, `1`=пара EMEA, `2`=пара AMER, `3`=пара APAC). Граничні вузли WAN отримують упорядкований **`controller-group-list 1 2`**, який вказує спершу віддавати перевагу локальній регіональній парі (`1`), а перемикатися на резервний регіон (`2`) лише за потреби.'
        },
        {
          term: '`control-connections 0` (резервні канали лише для даних)',
          detail:
            'На тарифікованих або дорогих резервних каналах **4G/5G/супутникового зв’язку** встановлення `max-control-connections 0` придушує безперервні keepalive-пакети DTLS/OMP через цей лімітований транспорт, залишаючи його готовим для трафіку IPsec площини даних або резервної маршрутизації!'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило міжрегіонального резервування',
          detail:
            'Завжди розгортайте **щонайменше 2 Controller на кожну Controller Group** в окремих AZ усередині регіону. За `controller-group-list 1 2` і `max-control-connections 2` філія EMEA підключається до EMEA-vSmart-1 та EMEA-vSmart-2 — й автоматично переходить на пару AMER (`2`), якщо вийдуть із ладу *обидва* Controller у EMEA.'
        },
        {
          title: 'Обмеження радіуса ураження площини керування',
          detail:
            'Рівномірний розподіл 2 000 філій між 3–4 Controller Groups означає, що перезапуск площини керування одного регіону або сплеск CPU зачепить **лише 25–33% майданчиків**, а не змусить перераховувати OMP для всього глобального підприємства одночасно.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не призначайте `max-control-connections 0` на **УСІХ** транспортах граничного вузла WAN! Це повністю ізолює маршрутизатор від Manager і Controller, заблокувавши віддалене керування, доки ви не підключитеся локально через консоль для відновлення.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час перебалансування Controller Groups у робочому глобальному парку оновлюйте `controller-group-list` **невеликими хвилями майданчиків (по 10% за хвилю)** та відстежуйте розподіл навантаження в `show omp peers` і на старих, і на нових Controller, щоб уникнути одночасних штормів повторного підключення.'
        }
      ],
      cliTitles: [
        'Налаштування прив’язки до Controller Group на cEdge (Simulated evidence)',
        'Перевірка активного членства в Controller Group та кількості сусідів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections` показує дві активні сесії `vsmart`, що належать до Controller Group `1` через основний транспорт, нульові витрати площини керування на тарифікованому кольорі `lte` (`max-control-connections 0`) та підтверджений порядок резервування `2`.',
      troubleshooting: [
        {
          symptom: 'Філія EMEA підключається до Controller у США із затримкою 160ms RTT, попри те що Controller у EMEA справні',
          causes: [
            'На філії відсутня прив’язка `controller-group-list`, через що Validator видає Controller по колу (round-robin).',
            'На Controller у EMEA помилково налаштовано `controller-group-id`, що збігається з групою США.'
          ],
          resolution: [
            'Перевірте, чи відповідає `controller-group-id` кожного Controller його регіону (`1`=EMEA, `2`=AMER).',
            'Застосуйте `controller-group-list 1 2` для філій EMEA через Manager Configuration Group.'
          ]
        },
        {
          symptom: 'Тарифікована резервна SIM-карта 4G/LTE несподівано вичерпує ліміт трафіку без жодних аварій у користувачів',
          causes: [
            'Фонові keepalive DTLS/BFD площини керування безперервно йдуть через колір `lte`, оскільки пропущено `max-control-connections 0`.'
          ],
          resolution: [
            'Установіть `max-control-connections 0` на тарифікованому стільниковому транспорті (залишаючи керівні тунелі на основному дротовому транспорті) та перевірте таймери BFD/NAT-T keepalive.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Глобальний 3-регіональний план Controller Groups',
        objectives: [
          'Спроєктувати Controller Groups для EMEA, AMER та APAC із міжрегіональним резервуванням',
          'Запобігти несподіваним витратам за трафік площини керування на тарифікованому LTE'
        ],
        steps: [
          'Призначте `group-id 1` (EMEA x2), `group-id 2` (AMER x2) і `group-id 3` (APAC x2).',
          'Пропишіть точну послідовність пріоритетів `controller-group-list` для кожного регіону.',
          'Налаштуйте `max-control-connections` на каналах `mpls`, `biz-internet` і тарифікованому резервному `lte`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому глобальні мережі SD-WAN використовують Controller Groups замість підключення кожної філії до кожного Controller?',
          a: 'B1-B2: Щоб філії спілкувалися з найближчими регіональними Controller і один масштабний збій не зачепив усю компанію. Деталі Senior: Групування Controller за регіонами (`group-id` + `controller-group-list`) зменшує затримку DTLS/OMP, детерміновано балансує навантаження пам’яті/CPU між парами, запобігає зайвим трансокеанським сесіям і звужує зону впливу під час оновлень або аварій.',
          difficulty: 'Principal'
        },
        {
          q: 'Що забезпечує параметр `max-control-connections 0` на резервному стільниковому інтерфейсі LTE?',
          a: 'B1-B2: Він зупиняє постійний фоновий керівний трафік, щоб той не з’їдав лімітований тариф стільникових даних. Деталі Senior: За `max-control-connections 0` граничний вузол не підтримує постійні DTLS-з’єднання керування до Manager/Controller через LTE — залишаючи керування на основних дротових каналах — але зберігає інтерфейс придатним для резервних тунелів даних за потреби.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо випадково задати `max-control-connections 0` на кожному транспорті філіального маршрутизатора?',
          a: 'B1-B2: Маршрутизатор повністю відріже себе від Manager і Controller. Деталі Senior: Нуль активних керівних з’єднань означає відсутність оновлень OMP, неможливість застосування шаблонів і відсутність віддаленого керування через GUI — знадобиться локальне відновлення через консоль.',
          difficulty: 'Senior'
        },
        {
          q: 'Скільки щонайменше Controller повинно входити до однієї Controller Group?',
          a: 'B1-B2: Щонайменше два, розміщені в різних зонах відмови. Деталі Senior: Пара з двох Controller у групі в окремих AZ/ЦОД забезпечує миттєву внутрішньорегіональну відмовостійкість до того, як трафік керування перемкнеться через межі затримок WAN на вторинну регіональну групу.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Grupy kontrolerów, Max-Control-Connections i powiązania regionalne vSmart',
      designBrief:
        'Skaluj globalne płaszczyzny sterowania SD-WAN za pomocą Controller Groups, `max-control-connections` i regionalnego powiązania Controller (vSmart), aby ograniczyć opóźnienie, zmniejszyć zasięg awarii i zapewnić przewidywalną redundancję.',
      overview:
        'W małej sieci 50 lokalizacji każdy oddział po prostu łączy się z oboma Controller. W **globalnym wdrożeniu 2000 lokalizacji w EMEA, Americas i APAC** łączenie każdego oddziału z każdym Controller marnuje tunele, dodaje opóźnienie transoceaniczne i poszerza domeny awarii. **Controller Groups**, **`max-control-connections`** i **`controller-group-list`** pozwalają architektom deterministycznie przypisać oddziały do regionalnych par Controller z automatycznym przełączaniem międzyregionalnym.',
      keyConcepts: [
        {
          term: '`max-control-connections` (domyślnie: 2 na transport)',
          detail:
            'Ustawia **maksymalną liczbę aktywnych połączeń do Controller (vSmart)** dozwoloną na interfejs transportowy WAN (`tunnel-interface`). Ustawienie `max-control-connections 2` na `mpls` i `biz-internet` daje do 4 połączeń na router brzegowy (o ile nie ograniczono globalnie) — zapobiegając otwieraniu zbędnych sesji do 8 globalnych Controller.'
        },
        {
          term: 'Controller Groups (`group-id`)',
          detail:
            'Każdy Controller jest oznaczony liczbą całkowitą **`controller-group-id`** (np. `1`=para EMEA, `2`=para AMER, `3`=para APAC). Routery WAN Edge otrzymują uporządkowaną listę **`controller-group-list 1 2`**, nakazującą najpierw preferować lokalną parę regionalną (`1`), a dopiero w razie potrzeby przełączać się na region zapasowy (`2`).'
        },
        {
          term: '`control-connections 0` (łącza zapasowe wyłącznie dla danych)',
          detail:
            'Na taryfowanych lub drogich łączach zapasowych **4G/5G/satelitarnych** ustawienie `max-control-connections 0` tłumi ciągłe pakiety keepalive DTLS/OMP przez ten limitowany transport, utrzymując go w gotowości dla ruchu IPsec płaszczyzny danych lub routingu zapasowego!'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada redundancji międzyregionalnej',
          detail:
            'Zawsze wdrażaj **co najmniej 2 Controller na grupę Controller Group** w osobnych strefach AZ w obrębie regionu. Przy `controller-group-list 1 2` oraz `max-control-connections 2` oddział EMEA łączy się z EMEA-vSmart-1 i EMEA-vSmart-2 — i automatycznie przełącza na parę AMER (`2`), jeśli znikną *oba* Controller w EMEA.'
        },
        {
          title: 'Ograniczanie zasięgu awarii płaszczyzny sterowania',
          detail:
            'Równomierne podzielenie 2000 oddziałów między 3–4 grupy Controller Groups sprawia, że restart płaszczyzny sterowania jednego regionu lub skok CPU dotyka **tylko 25–33% lokalizacji**, zamiast przeliczać OMP dla całego globalnego przedsiębiorstwa naraz.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie przypisuj `max-control-connections 0` na **WSZYSTKICH** transportach routera brzegowego WAN! Odizoluje to router całkowicie od Manager i Controller, odcinając zdalne zarządzanie aż do lokalnego podłączenia konsolą w celu naprawy.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Podczas równoważenia grup Controller Groups na działającej flocie globalnej aktualizuj `controller-group-list` w **małych partiach lokalizacji (10% na falę)** i monitoruj rozkład obciążenia w `show omp peers` zarówno na starych, jak i nowych Controller, aby uniknąć jednoczesnych burz ponownych połączeń.'
        }
      ],
      cliTitles: [
        'Konfiguracja powiązania z Controller Group na cEdge (Simulated evidence)',
        'Weryfikacja aktywnego członkostwa w Controller Group i liczby sąsiadów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections` pokazuje dwie aktywne sesje `vsmart` należące do Controller Group `1` po głównym transporcie, zero narzutu sterującego na taryfowanym kolorze `lte` (`max-control-connections 0`) i potwierdzoną kolejność przełączenia `2`.',
      troubleshooting: [
        {
          symptom: 'Oddział EMEA łączy się z Controller w USA z 160ms RTT mimo zdrowych Controller w EMEA',
          causes: [
            'Brak powiązania `controller-group-list` w oddziale, przez co Validator przydziela Controller metodą round-robin.',
            'Błędnie skonfigurowany `controller-group-id` na Controller w EMEA pasujący do grupy USA.'
          ],
          resolution: [
            'Potwierdź, że `controller-group-id` każdego Controller odpowiada jego regionowi (`1`=EMEA, `2`=AMER).',
            'Wypchnij `controller-group-list 1 2` do oddziałów EMEA przez Manager Configuration Group.'
          ]
        },
        {
          symptom: 'Taryfowana zapasowa karta SIM 4G/LTE niespodziewanie wyczerpuje limit danych mimo braku awarii u użytkowników',
          causes: [
            'Pakiety keepalive DTLS/BFD płaszczyzny sterowania działają stale na kolorze `lte`, ponieważ pominięto `max-control-connections 0`.'
          ],
          resolution: [
            'Ustaw `max-control-connections 0` na taryfowanym transporcie komórkowym (utrzymując tunele sterujące na głównym łączu kablowym) i zweryfikuj timery BFD/NAT-T keepalive.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Globalny plan Controller Groups dla 3 regionów',
        objectives: [
          'Zaprojektować Controller Groups dla EMEA, AMER i APAC z przełączaniem międzyregionalnym',
          'Zapobiec niekontrolowanym kosztom ruchu sterującego na taryfowanym LTE'
        ],
        steps: [
          'Przypisz `group-id 1` (EMEA x2), `group-id 2` (AMER x2) i `group-id 3` (APAC x2).',
          'Zapisz dokładną sekwencję priorytetów `controller-group-list` dla każdego regionu.',
          'Skonfiguruj `max-control-connections` na łączach `mpls`, `biz-internet` i taryfowanym zapasowym `lte`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego globalne wdrożenia SD-WAN stosują Controller Groups zamiast pozwalać każdemu oddziałowi łączyć się z każdym Controller?',
          a: 'B1-B2: Aby oddziały rozmawiały z pobliskimi regionalnymi Controller i żeby jedna duża awaria nie objęła całej firmy. Szczegóły Senior: Grupowanie Controller według regionów (`group-id` + `controller-group-list`) redukuje opóźnienie DTLS/OMP, deterministycznie równoważy pamięć i CPU między parami, zapobiega zbędnym sesjom transoceanicznym i ogranicza zasięg awarii podczas aktualizacji lub usterek.',
          difficulty: 'Principal'
        },
        {
          q: 'Co daje `max-control-connections 0` na zapasowym interfejsie komórkowym LTE?',
          a: 'B1-B2: Zatrzymuje stały ruch sterujący w tle przed zużywaniem taryfowanego pakietu danych komórkowych. Szczegóły Senior: Przy `max-control-connections 0` router brzegowy nie utrzymuje ciągłych połączeń sterujących DTLS do Manager/Controller przez LTE — kotwicząc sterowanie na głównych łączach przewodowych — przy zachowaniu interfejsu dla zapasowych tuneli danych w razie potrzeby.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli przypadkowo ustawisz `max-control-connections 0` na każdym transporcie routera oddziałowego?',
          a: 'B1-B2: Router całkowicie odcina się od Manager i Controller. Szczegóły Senior: Zero aktywnych połączeń sterujących oznacza brak aktualizacji OMP, brak wypychania szablonów i brak zdalnego zarządzania przez GUI — wymuszając lokalne odzyskiwanie przez konsolę.',
          difficulty: 'Senior'
        },
        {
          q: 'Ile minimalnie Controller powinno należeć do jednej Controller Group?',
          a: 'B1-B2: Co najmniej dwa, umieszczone w różnych strefach awarii. Szczegóły Senior: Sparowanie dwóch Controller w grupie w osobnych strefach AZ/DC zapewnia natychmiastową dostępność wewnątrzregionalną przed przełączeniem przez granice opóźnień WAN do zapasowej grupy regionalnej.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-onb-nat-types-stun
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-nat-types-stun',
    {
      title: 'Типи NAT (Full/Restricted/Port-Restricted/Symmetric) та їх визначення через STUN у SD-WAN',
      designBrief:
        'Визначте вплив Full-Cone, Restricted-Cone, Port-Restricted і Symmetric NAT на пробивання NAT для IPsec площини даних SD-WAN і виявлення через STUN. Спроєктуйте надійну схему з концентратором, коли Symmetric NAT блокує прямі тунелі між філіями.',
      overview:
        'Майже кожна широкосмугова філія працює за **NAT** — маршрутизатором провайдера, корпоративним міжмережевим екраном або **Carrier-Grade NAT (CGNAT)** на 5G/LTE. Тоді як **керівні з’єднання** проходять майже через будь-який NAT назовні до Validator/Controller, **прямі IPsec-тунелі площини даних між філіями** суттєво залежать від **типу NAT**, визначеного через **STUN**. Миттєве розпізнавання **Symmetric NAT** рятує від днів безрезультатного налагодження UDP.',
      keyConcepts: [
        {
          term: 'Full-Cone та Restricted-Cone NAT (дружні до SD-WAN)',
          detail:
            '**Full-Cone (1:1)** послідовно відображає внутрішній `IP:port` на один зовнішній `IP:port` і приймає вхідні пакети від будь-якого джерела. **Restricted-Cone / Port-Restricted** повторно використовують той самий зіставлений зовнішній `IP:port` для різних призначень — дозволяючи **пробивання UDP (hole-punching)** для успішної побудови прямих IPsec-тунелів між філіями!'
        },
        {
          term: 'Symmetric NAT (убивця прямої повної сітки!)',
          detail:
            '**Symmetric NAT** виділяє **новий випадковий зовнішній порт UDP для кожної унікальної пари призначення IP:port**! Оскільки Validator бачив лише порт, виділений у напрямку *Validator*, порт, анонсований у TLOC OMP, є **хибним** для віддалених філій — через що **прямі тунелі Symmetric-to-Symmetric не піднімаються ніколи**.'
        },
        {
          term: 'Публічний бік TLOC проти приватного боку TLOC',
          detail:
            'Кожен TLOC містить як **`public-ip:public-port`** (виявлений через STUN за допомогою Validator), так і **`private-ip:private-port`** (локальний інтерфейс). За NAT сусіди звертаються через Інтернет саме до пари `public`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Які комбінації NAT будують прямі тунелі IPsec?',
          detail:
            'Full/Restricted + Full/Restricted = **UP**! Full-Cone + Symmetric = **UP** (Full-Cone приймає новий випадковий порт). **Port-Restricted + Symmetric** або **Symmetric + Symmetric** = **DOWN!** (Жодна сторона не збігається з анонсованим зовнішнім портом!). Рішення: розміщуйте **концентратори ЦОД (Hub) на публічних IP або 1:1 Full-Cone Static NAT** і спрямовуйте такі філії через концентратор.'
        },
        {
          title: 'Визначення NAT у `show sdwan bfd` / `local-properties`',
          detail:
            'SD-WAN класифікує виявлений NAT на кожному інтерфейсі WAN безпосередньо як `N` (Full-Cone / без NAT), `R` (Restricted), `PR` (Port-Restricted) або **`S` (Symmetric)** — даючи інженерам змогу помітити CGNAT/Symmetric NAT однією командою CLI.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Не обіцяйте пряму повнозв’язну сітку (full-mesh) IPsec між філіями поверх **LTE/5G CGNAT або суворих корпоративних міжмережевих екранів із Symmetric PAT**. Якщо принаймні один кінець (ваш DC Hub) не має **публічного IP / 1:1 Full-Cone NAT**, тунелі між двома філіями за Symmetric NAT **не зможуть** утворитися напряму.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зіткнувшись із філіальним ISP на Symmetric NAT, який відмовляється вмикати режим моста або статичний IP, негайно **переспрямуйте трафік цієї філії через політику Hub-and-Spoke** за її Site-List, паралельно відкривши заявку у провайдера на заміну CGNAT статичним IP / режимом bridge.'
        }
      ],
      cliTitles: [
        'Перевірка визначеного типу NAT і публічних/приватних відображень STUN (Simulated evidence)',
        'Перевірка збою BFD до Symmetric-сусіда проти успіху тунелю до Hub (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` явно показує приватний проти виявленого через STUN публічного IP/порту та позначає поведінку зовнішнього NAT (`N`/`R`/`PR`/`S`); тунелі до концентратора ЦОД залишаються `up` навіть за Symmetric NAT.',
      comparisonTable: {
        title: 'Матриця прямих IPsec-тунелів між філіями за типом NAT',
        headers: ['Філія A \\ Філія B', 'Без NAT / Full-Cone', 'Restricted / Port-Restricted', 'Symmetric NAT (CGNAT)'],
        rows: [
          ['Без NAT / Full-Cone', 'UP (прямий)', 'UP (прямий)', 'UP (прямий)'],
          ['Restricted / Port-Restricted', 'UP (прямий)', 'UP (прямий через hole-punch)', 'DOWN (потрібен Hub)'],
          ['Symmetric NAT (CGNAT)', 'UP (прямий)', 'DOWN (потрібен Hub)', 'DOWN (потрібен Hub)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Філія A і філія B обидві мають тунелі UP до DC Hub, але прямий BFD між філією A та філією B постійно DOWN',
          causes: [
            'Одна або обидві філії перебувають за **Symmetric NAT / CGNAT провайдера**, через що вивчені Validator порти UDP не збігаються з реальними портами для сусіда.'
          ],
          resolution: [
            'Перевірте тип NAT на обох граничних вузлах через `show sdwan control local-properties`.',
            'Або переведіть модем ISP у режим моста / статичного IP (Full-Cone), або маршрутизуйте трафік Філія A ↔ B через DC Hub за допомогою централізованої політики керування (`hub-and-spoke`).'
          ]
        },
        {
          symptom: 'Міжмережевий екран ISP періодично скидає keepalive BFD кожні 60–120 секунд за PAT',
          causes: [
            'Агресивний тайм-аут UDP-сесії на міжмережевому екрані видаляє стан трансляції NAT між keepalive.'
          ],
          resolution: [
            'Увімкніть/підлаштуйте **`nat-refresh-interval`** (наприклад, `5s`) на тунельному інтерфейсі або збільште тайм-аут UDP-сесій на міжмережевому екрані ISP понад 180 секунд.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика типу NAT та виявлення STUN',
        objectives: [
          'Розрізняти таблиці трансляції Port-Restricted та Symmetric NAT',
          'Спроєктувати детермінований обхідний шлях для філій на 5G CGNAT'
        ],
        steps: [
          'Накресліть таблицю трансляції NAT для `192.168.1.10:12346`, що надсилає пакети до Validator (`203.0.113.10:12346`) та Branch-B (`198.51.100.20:12346`) в умовах Port-Restricted і Symmetric NAT.',
          'Поясніть, чому `DC Hub` на публічному IP (`No NAT`) усе одно чисто підключається до *кожної* філії за Symmetric NAT.',
          'Задокументуйте 2 способи вирішення, коли філія за 5G/LTE CGNAT не може утворити прямі тунелі з іншим офісом.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Symmetric NAT ламає прямі тунелі SD-WAN між філіями, навіть коли обидві філії чудово досягають DC Hub?',
          a: 'B1-B2: Symmetric NAT виділяє новий випадковий зовнішній порт для кожного адресата, тому порт, який бачить Validator, є неправильним для інших філій. Деталі Senior: Коли філія A звертається до Validator, Symmetric NAT призначає порт `P1` і OMP анонсує `P1`. Коли філія A намагається достукатися до філії B, NAT призначає `P2` — тому вхідні пакети філії B на `P1` відкидаються. DC Hub працює лише тому, що має публічний IP / 1:1 Full-Cone NAT без рандомізації портів.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка комбінація NAT завжди вимагає маршрутизації через концентратор (hair-pinning) замість прямого IPsec між філіями?',
          a: 'B1-B2: Symmetric-to-Symmetric та Symmetric-to-Port-Restricted. Деталі Senior: В обох парах жодна сторона не надає передбачуваного доступного порту UDP, що збігався б із даними STUN від Validator в OMP — тому потрібен транзит через DC Hub із Full-Cone або публічним IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке найчистіше рішення, коли ISP примусово використовує CGNAT (Symmetric NAT) на широкосмуговому каналі віддаленого офісу?',
          a: 'B1-B2: Або замовити статичний публічний IP / режим моста, або спрямувати цю філію через ваш DC Hub. Деталі Senior: Якщо оператор не може прибрати CGNAT (типово для резервного 4G/5G), додайте філію в централізований Hub-and-Spoke site-list, щоб увесь трафік безпечно йшов через завжди активний тунель до концентратора.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому за споживчими або провайдерськими PAT-екранами важливий параметр `nat-refresh-interval`?',
          a: 'B1-B2: Він надсилає крихітні періодичні пакети, щоб міжмережевий екран не скинув за тайм-аутом і не «забув» запис трансляції тунелю. Деталі Senior: Прості маршрутизатори ISP часто очищають неактивні записи UDP NAT за 30–60 секунд. Періодичні зонди оновлення, частіші за тайм-аут UDP на екрані, зберігають стабільну доступність тунелю.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Typy NAT (Full/Restricted/Port-Restricted/Symmetric) i wykrywanie przez STUN w SD-WAN',
      designBrief:
        'Ustal wpływ Full-Cone, Restricted-Cone, Port-Restricted i Symmetric NAT na przebijanie NAT dla IPsec płaszczyzny danych SD-WAN i wykrywanie przez STUN. Zaprojektuj niezawodny układ z koncentratorem, gdy Symmetric NAT blokuje bezpośrednie tunele między oddziałami.',
      overview:
        'Prawie każdy oddział szerokopasmowy znajduje się za **NAT** — routerem ISP, zaporą firmową lub **Carrier-Grade NAT (CGNAT)** w sieciach 5G/LTE. Podczas gdy **połączenia sterujące** przechodzą niemal przez każdy NAT na zewnątrz do Validator/Controller, **bezpośrednie tunele IPsec płaszczyzny danych między oddziałami** mocno zależą od **typu NAT** wykrytego przez **STUN**. Natychmiastowe rozpoznanie **Symmetric NAT** oszczędza dni bezowocnego debugowania UDP.',
      keyConcepts: [
        {
          term: 'Full-Cone i Restricted-Cone NAT (przyjazne dla SD-WAN)',
          detail:
            '**Full-Cone (1:1)** konsekwentnie mapuje wewnętrzny `IP:port` na jeden zewnętrzny `IP:port` i akceptuje pakiety przychodzące z dowolnego źródła. **Restricted-Cone / Port-Restricted** ponownie używają tego samego zmapowanego zewnętrznego `IP:port` dla różnych celów — umożliwiając **przebijanie UDP (hole-punching)**, dzięki czemu bezpośrednie tunele IPsec między oddziałami działają!'
        },
        {
          term: 'Symmetric NAT (zabójca bezpośredniego full-mesh!)',
          detail:
            '**Symmetric NAT** przydziela **inny losowy zewnętrzny port UDP dla każdej unikalnej docelowej pary IP:port**! Ponieważ Validator widział jedynie port przydzielony w kierunku *Validator*, port rozgłoszony w TLOC OMP jest **błędny** dla zdalnych oddziałów — przez co **bezpośrednie tunele Symmetric-to-Symmetric zawodzą trwale**.'
        },
        {
          term: 'Publiczna strona TLOC vs prywatna strona TLOC',
          detail:
            'Każdy TLOC zawiera zarówno **`public-ip:public-port`** (wykryty przez STUN przez Validator), jak i **`private-ip:private-port`** (lokalny interfejs). Za NAT sąsiedzi kierują ruch w Internecie na parę `public`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Które kombinacje NAT budują bezpośrednie tunele IPsec?',
          detail:
            'Full/Restricted + Full/Restricted = **UP**! Full-Cone + Symmetric = **UP** (Full-Cone akceptuje nowy losowy port). **Port-Restricted + Symmetric** lub **Symmetric + Symmetric** = **DOWN!** (Żadna strona nie pasuje do rozgłoszonego portu zewnętrznego!). Rozwiązanie: umieść **koncentratory DC (Hub) na publicznych IP lub 1:1 Full-Cone Static NAT** i kieruj te oddziały przez koncentrator.'
        },
        {
          title: 'Wykrywanie NAT w `show sdwan bfd` / `local-properties`',
          detail:
            'SD-WAN klasyfikuje wykryty NAT na każdym interfejsie WAN bezpośrednio jako `N` (Full-Cone/brak NAT), `R` (Restricted), `PR` (Port-Restricted) lub **`S` (Symmetric)** — pozwalając inżynierom rozpoznać CGNAT/Symmetric NAT jednym poleceniem CLI.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nie obiecuj bezpośredniej pełnej siatki (full-mesh) IPsec między oddziałami nad **LTE/5G CGNAT ani restrykcyjnymi zaporami firmowymi z Symmetric PAT**. Jeśli co najmniej jeden koniec (Twój DC Hub) nie stoi na **publicznym IP / 1:1 Full-Cone NAT**, tunele między dwoma oddziałami za Symmetric NAT **nie mogą** powstać bezpośrednio.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Napotykając łącze ISP z Symmetric NAT, gdzie operator odmawia trybu bridge/statycznego IP, natychmiast **przekieruj ruch tego oddziału przez politykę Hub-and-Spoke** z użyciem jego Site-List, jednocześnie otwierając zgłoszenie u operatora o zastąpienie CGNAT statycznym IP lub trybem bridge.'
        }
      ],
      cliTitles: [
        'Inspekcja wykrytego typu NAT oraz publicznych/prywatnych mapowań STUN (Simulated evidence)',
        'Weryfikacja awarii BFD do sąsiada Symmetric vs powodzenia tunelu do Hub (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` wprost ujawnia prywatny vs wykryty przez STUN publiczny IP/port i oznacza zachowanie nadrzędnego NAT (`N`/`R`/`PR`/`S`); tunele do koncentratora DC pozostają `up` nawet za Symmetric NAT.',
      comparisonTable: {
        title: 'Macierz bezpośrednich tuneli IPsec między oddziałami według typu NAT',
        headers: ['Oddział A \\ Oddział B', 'Brak NAT / Full-Cone', 'Restricted / Port-Restricted', 'Symmetric NAT (CGNAT)'],
        rows: [
          ['Brak NAT / Full-Cone', 'UP (bezpośredni)', 'UP (bezpośredni)', 'UP (bezpośredni)'],
          ['Restricted / Port-Restricted', 'UP (bezpośredni)', 'UP (bezpośredni przez hole-punch)', 'DOWN (wymagany Hub)'],
          ['Symmetric NAT (CGNAT)', 'UP (bezpośredni)', 'DOWN (wymagany Hub)', 'DOWN (wymagany Hub)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oddział A i Oddział B oba mają tunele UP do DC Hub, lecz bezpośredni BFD Oddział-A-do-Oddział-B jest trwale DOWN',
          causes: [
            'Jeden lub oba oddziały znajdują się za **Symmetric NAT / CGNAT operatora**, przez co poznane przez Validator porty UDP nie zgadzają się z rzeczywistymi portami sąsiadów.'
          ],
          resolution: [
            'Sprawdź typ NAT na obu routerach brzegowych przez `show sdwan control local-properties`.',
            'Przełącz modem ISP w tryb bridge/statycznego IP (Full-Cone) albo kieruj ruch Oddział A ↔ B przez DC Hub scentralizowaną polityką sterowania (`hub-and-spoke`).'
          ]
        },
        {
          symptom: 'Zapora ISP gubi okresowo pakiety keepalive BFD co 60–120 sekund za PAT',
          causes: [
            'Agresywny limit czasu sesji UDP na zaporze wygaszający stan translacji NAT między pakietami keepalive.'
          ],
          resolution: [
            'Włącz/dostrój **`nat-refresh-interval`** (np. `5s`) na interfejsie tunelowym lub wydłuż limit czasu sesji UDP na zaporze ISP powyżej 180 sekund.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnostyka typu NAT i wykrywania STUN',
        objectives: [
          'Rozróżnić tablice translacji Port-Restricted i Symmetric NAT',
          'Zaprojektować deterministyczne obejście dla oddziałów na 5G CGNAT'
        ],
        steps: [
          'Narysuj tablicę translacji NAT dla `192.168.1.10:12346` wysyłającego pakiety do Validator (`203.0.113.10:12346`) oraz Branch-B (`198.51.100.20:12346`) przy Port-Restricted i Symmetric NAT.',
          'Wyjaśnij, dlaczego `DC Hub` na publicznym IP (`No NAT`) nadal łączy się czysto z *każdym* oddziałem za Symmetric NAT.',
          'Udokumentuj 2 rozwiązania, gdy oddział za 5G/LTE CGNAT nie może utworzyć bezpośrednich tuneli do innego biura.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Symmetric NAT psuje bezpośrednie tunele SD-WAN między oddziałami, mimo że oba oddziały bez problemu osiągają DC Hub?',
          a: 'B1-B2: Symmetric NAT wybiera nowy losowy port zewnętrzny dla każdego celu, więc port widziany przez Validator jest błędny dla innych oddziałów. Szczegóły Senior: Gdy Oddział A łączy się z Validator, Symmetric NAT przydziela port `P1` i OMP rozgłasza `P1`. Gdy Oddział A próbuje sięgnąć do Oddziału B, NAT przydziela `P2` — więc przychodzące pakiety Oddziału B kierowane na `P1` są odrzucane. DC Hub działa tylko dlatego, że stoi na publicznym IP / 1:1 Full-Cone NAT bez losowania portów.',
          difficulty: 'Principal'
        },
        {
          q: 'Która kombinacja NAT zawsze wymaga ruchu przez koncentrator (hair-pinning) zamiast bezpośredniego IPsec między oddziałami?',
          a: 'B1-B2: Symmetric-do-Symmetric oraz Symmetric-do-Port-Restricted. Szczegóły Senior: W obu parach żadna ze stron nie udostępnia przewidywalnego osiągalnego portu UDP zgodnego z tym, czego OMP nauczył się z wykrywania STUN przez Validator — wymuszając przekaźnik na DC Hub z Full-Cone lub publicznym IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie jest najczystsze rozwiązanie, gdy ISP wymusza CGNAT (Symmetric NAT) na łączu szerokopasmowym zdalnego biura?',
          a: 'B1-B2: Zamówić statyczne publiczne IP / tryb bridge albo skierować ten oddział przez DC Hub. Szczegóły Senior: Jeśli operator nie może usunąć CGNAT (typowe dla zapasowego 4G/5G), umieść oddział na scentralizowanej liście Hub-and-Spoke, aby cały ruch płynął bezpiecznie przez zawsze aktywny tunel do koncentratora.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `nat-refresh-interval` ma znaczenie za zaporami PAT dostawców lub konsumenckimi?',
          a: 'B1-B2: Wysyła drobne okresowe pakiety, aby zapora nie przekroczyła czasu bezczynności i nie zapomniała mapowania tunelu. Szczegóły Senior: Proste routery ISP często czyszczą bezczynne wpisy UDP NAT po 30–60 sekundach. Utrzymywanie okresowych sond odświeżania krótszych niż limit czasu UDP zapory zachowuje ciągłą osiągalność tunelu.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-onb-cert-expiry-renewal
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-cert-expiry-renewal',
    {
      title: 'Життєвий цикл сертифікатів — збої після завершення строку дії, ротація та аудит автоматичного поновлення',
      designBrief:
        'Запобігайте масштабним відмовам усієї SD-WAN через завершення строку дії сертифікатів. Спроєктуйте автоматичні перевірки строків, поетапне поновлення, сповіщення про відхилення часу NTP й аварійне відновлення після прострочення.',
      overview:
        'В історії Cisco Catalyst SD-WAN **прострочені сертифікати площини керування** є однією з найтяжчих причин масштабних аварій з вини самої експлуатації. Коли спливає строк дії **сертифіката Validator, Controller, Manager або Root CA**, взаємна автентифікація DTLS/TLS миттєво руйнується — зупиняючи адміністрування, оновлення керування і згодом побудову нових тунелів у всьому глобальному парку.',
      keyConcepts: [
        {
          term: 'Автоматизоване поновлення Cisco CA проти ручного Enterprise CA',
          detail:
            'У **Cisco-Hosted Cloud** з автоматизованим CA Cisco плавно виконує поновлення сертифікатів контролерів і граничних вузлів (зазвичай за 30–60 днів до завершення строку). У розгортаннях **On-Premises / Enterprise CA** поновлення є **на 100% відповідальністю замовника** — що вимагає проактивних календарних сповіщень за **90, 60 і 30 днів** до `Not After`.'
        },
        {
          term: 'Безперебійне поетапне поновлення Controller',
          detail:
            'Ніколи не допускайте одночасного прострочення чи заміни сертифікатів **обох** Controller або Validator в одну хвилину. Поновіть **Controller-2**, перевірте `certificate-validity Valid` і справність сусідів OMP, зачекайте коротку паузу, і лише тоді поновлюйте **Controller-1**.'
        },
        {
          term: 'Симптоми простроченого сертифіката проти реальної аварії underlay',
          detail:
            'Коли сертифікат прострочується, ping/ICMP underlay через VPN 0 працює на 100%, але `show sdwan control connections` переходить у **`challenge` / `connect` / `ERR_CERT_EXPIRED`** одночасно на всіх зачеплених вузлах.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обов’язкові пороги моніторингу строків дії',
          detail:
            'Щодня опитуйте Manager API (`/dataservice/certificate/stats/summary` та кінцеві точки сертифікатів пристроїв) або SNMP/CLI через автоматизований пайплайн. Налаштуйте тригери **Info** за **90 днів**, **Warning (заявка на зміну)** за **60 днів** та **Critical Page** за **30 днів** до завершення — ніколи не покладайтеся на пам’ять або статичні таблиці.'
        },
        {
          title: 'Примітка щодо аварійного відновлення простроченого Controller',
          detail:
            'Якщо сертифікат Controller або Manager прострочився в продакшені, **наявний трафік площини даних тимчасово виживає завдяки OMP Graceful Restart (12h)**. Не перезавантажуйте сліпо справні граничні вузли WAN! Згенеруйте новий CSR на простроченому контролері, негайно підпишіть його (перевіривши NTP), встановіть новий сертифікат і запустіть `Send to Controllers` — це чисто відновить керування.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не переводьте **системний годинник назад** на робочому Controller як «короткий шлях» при простроченні сертифіката! Порушення монотонного часу псує стан кластера Neo4j/Kafka, журнали, Kerberos/TACACS і породжує непередбачувані збої автентифікації.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Проводьте кожне ручне поновлення Enterprise CA **спершу на одному неосновному Controller**, залишаючи основний Controller недоторканим із достатнім запасом строку дії. Лише переконавшись, що 100% пілотних граничних вузлів чисто перепідключилися з оновленим сертифікатом, переходьте до решти пари.'
        }
      ],
      cliTitles: [
        'Загальнопарковий аудит строків дії сертифікатів на Manager (Simulated evidence)',
        'Перевірка чинності сертифіката та синхронізації годинника на cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show certificate summary` підтверджує відсутність прострочених або близьких до завершення (<30 днів) сертифікатів, `certificate-validity` показує `Valid` на кожному вузлі, а `show ntp status` підтверджує синхронізований годинник зі стратумом.',
      troubleshooting: [
        {
          symptom: 'Усі філії одночасно втрачають керівне з’єднання з Controller-1 із помилками `certificate expired`',
          causes: [
            'Сертифікат ручного Enterprise CA досяг дати `Not After` без поновлення.',
            'Розходження NTP на Controller-1 перекинуло годинник за межу дії сертифіката.'
          ],
          resolution: [
            'Негайно перевірте `show clock` і `show ntp status`. **Не** перезавантажуйте граничні вузли (нехай Graceful Restart утримує пересилання трафіку).',
            'Згенеруйте новий CSR на Controller-1, підпишіть через Enterprise CA (перевірте EKU + Org Name), встановіть сертифікат і підтвердьте відновлення керування перед поновленням Controller-2.'
          ]
        },
        {
          symptom: 'Скрипт автоматичного поновлення звітує `valid`, але один віддалений майданчик втрачає керівні з’єднання',
          causes: [
            'Набір Root CA було ротовано на Controller, але його не встигли розіслати на цей офлайновий або недоступний філіальний вузол.'
          ],
          resolution: [
            'Встановіть оновлений ланцюжок Root CA на зачепленому граничному вузлі через OOB/консоль (`root-cert-chain install`) і виконайте повторну синхронізацію через Manager.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Календар ризиків прострочення сертифікатів і ранбук відновлення',
        objectives: [
          'Спроєктувати таблицю порогів моніторингу 90/60/30 днів для Root CA, Controller, Manager, Validator і Edge',
          'Скласти безпечну послідовність поетапного поновлення'
        ],
        steps: [
          'Перелічіть усі 4 типи сертифікатів у мережі SD-WAN з Enterprise CA та їх типові строки дії (наприклад, 1–2 роки для кінцевих, 5–10 років для Root).',
          'Задокументуйте точний розклад перевірок read-only через REST API (щоденний cron, пороги сповіщень, ескалація в Slack/PagerDuty).',
          'Напишіть 5-кроковий ранбук аварійного відновлення на випадок, якщо Controller-1 прострочився в неділю вранці, а в Controller-2 залишилося 10 днів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чого категорично НЕ можна робити під час реального інциденту з простроченим сертифікатом на ваших Controller?',
          a: 'B1-B2: Не перезавантажуйте філіальні маршрутизатори і не переводьте назад системні годинники серверів. Деталі Senior: Перезавантаження WAN Edge стирає кешовані маршрути й ключі OMP, збережені через Graceful Restart, перетворюючи відновлюваний збій керування на повний збій передавання даних. Переведення годинників назад руйнує кластерні бази даних та автентифікацію. Натомість залиште граничні вузли пересилати трафік і негайно встановіть свіжопідписані сертифікати на прострочених Controller.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому розгортання з Enterprise CA значно частіше потерпають від прострочення сертифікатів, ніж Cisco-Hosted Cloud?',
          a: 'B1-B2: Тому що команда замовника змушена вручну відстежувати та поновлювати сертифікати замість автоматизації від Cisco. Деталі Senior: Ручне офлайн-підписання в ADCS/HSM потребує людської генерації CSR, погодження заявок, перевірки ланцюжків і поетапного розсилання — тому автоматизований моніторинг REST API за 90/60/30 днів стає обов’язковим.',
          difficulty: 'Senior'
        },
        {
          q: 'У якому порядку слід поновлювати сертифікати в резервованій парі Controller?',
          a: 'B1-B2: По одному, переконавшись, що перший повністю повернувся у здоровий стан, перш ніж чіпати другий. Деталі Senior: Поновіть Controller-2, перевірте `certificate-validity Valid`, переконайтеся, що сусіди DTLS/OMP повернулися в `up`, звірте збіг трафіку й політик, і лише після цього поновлюйте Controller-1 — зберігаючи безперервну доступність площини керування.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ICMP ping усе ще проходить через VPN 0 під час повної аварії SD-WAN через прострочення сертифіката?',
          a: 'B1-B2: Тому що Інтернет та IP-маршрутизація під мережею повністю справні — не вдається лише шифрований «вхід». Деталі Senior: Завершення строку дії сертифіката ламає **рукостискання взаємної автентифікації DTLS/TLS** (стани `challenge`/`connect`), не зачіпаючи маршрутизацію L3 underlay, що створює класичну ознаку діагностики: пінги проходять, а всі керівні тунелі падають одночасно.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Cykl życia certyfikatów — awarie po wygaśnięciu, rotacja i audyt automatycznego odnawiania',
      designBrief:
        'Zapobiegaj poważnym awariom całej SD-WAN wskutek wygaśnięcia certyfikatów. Zaprojektuj automatyczne kontrole terminów, etapowe odnawianie, alerty o odchyleniach czasu NTP i awaryjne procedury odzyskiwania po wygaśnięciu.',
      overview:
        'W historii Cisco Catalyst SD-WAN **wygasłe certyfikaty płaszczyzny sterowania** należą do najpoważniejszych przyczyn awarii wywołanych przez zespół operacyjny. Gdy wygaśnie certyfikat **Validator, Controller, Manager lub Root CA**, wzajemne uwierzytelnianie DTLS/TLS załamuje się natychmiast — zatrzymując zarządzanie, aktualizacje sterowania i docelowo tworzenie nowych tuneli w całej globalnej flocie.',
      keyConcepts: [
        {
          term: 'Automatyczne odnawianie Cisco CA vs ręczny Enterprise CA',
          detail:
            'W modelu **Cisco-Hosted Cloud** z automatycznym CA Cisco płynnie odnawia certyfikaty kontrolerów i urządzeń brzegowych (zwykle 30–60 dni przed wygaśnięciem). W wdrożeniach **On-Premises / Enterprise CA** odnowienia leżą w **100% po stronie klienta** — wymagając proaktywnych alertów kalendarzowych na **90, 60 i 30 dni** przed `Not After`.'
        },
        {
          term: 'Bezprzerwowe etapowe odnawianie Controller',
          detail:
            'Nigdy nie dopuść do wygaśnięcia ani wymiany certyfikatów **obu** Controller lub Validator w tej samej minucie. Odnów **Controller-2**, zweryfikuj `certificate-validity Valid` oraz zdrowie sąsiadów OMP, odczekaj chwilę, a dopiero potem odnów **Controller-1**.'
        },
        {
          term: 'Objawy wygasłego certyfikatu vs realna awaria underlay',
          detail:
            'Gdy certyfikat wygaśnie, ping/ICMP w underlay VPN 0 działa w 100%, lecz `show sdwan control connections` przechodzi w **`challenge` / `connect` / `ERR_CERT_EXPIRED`** jednocześnie na wszystkich dotkniętych węzłach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Obowiązkowe progi monitorowania wygasania',
          detail:
            'Codziennie odpytuj Manager API (`/dataservice/certificate/stats/summary` i punkty końcowe certyfikatów urządzeń) lub SNMP/CLI zautomatyzowanym potokiem. Wyzwól **Info** na **90 dni**, **Warning (zgłoszenie zmiany)** na **60 dni** i **Critical Page** na **30 dni** przed końcem ważności — nigdy nie polegaj na pamięci ani statycznych arkuszach.'
        },
        {
          title: 'Uwaga o awaryjnym odzyskiwaniu wygasłego Controller',
          detail:
            'Jeśli certyfikat Controller lub Manager wygaśnie na produkcji, **istniejący ruch płaszczyzny danych tymczasowo przetrwa dzięki OMP Graceful Restart (12h)**. Nie restartuj na ślepo zdrowych routerów WAN Edge! Wygeneruj nowy CSR na wygasłym kontrolerze, natychmiast go podpisz (sprawdzając NTP), zainstaluj nowy certyfikat i wywołaj `Send to Controllers` — czysto przywracając sterowanie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie cofaj **zegara systemowego** na produkcyjnym Controller jako „drogi na skróty” przy wygasłym certyfikacie! Złamanie monotonicznego czasu uszkadza stan klastra Neo4j/Kafka, logi, Kerberos/TACACS i wywołuje nieprzewidywalne błędy uwierzytelniania.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przeprowadzaj każde ręczne odnowienie Enterprise CA **najpierw na jednym niepodstawowym Controller**, utrzymując podstawowy Controller nietknięty z ważnym zapasem czasu. Dopiero po potwierdzeniu, że 100% pilotażowych routerów brzegowych czysto ponownie się połączyło z odnowionym certyfikatem, przejdź do pozostałej pary.'
        }
      ],
      cliTitles: [
        'Audyt wygasania certyfikatów w całej flocie na Manager (Simulated evidence)',
        'Weryfikacja ważności certyfikatu i synchronizacji zegara na cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show certificate summary` potwierdza zero wygasłych ani wygasających (<30 dni) certyfikatów, `certificate-validity` zgłasza `Valid` na każdym węźle, a `show ntp status` potwierdza zsynchronizowany zegar ze stratum.',
      troubleshooting: [
        {
          symptom: 'Wszystkie oddziały jednocześnie tracą połączenie sterujące z Controller-1 z błędami `certificate expired`',
          causes: [
            'Ręczny certyfikat Enterprise CA osiągnął datę `Not After` bez odnowienia.',
            'Dryf NTP na Controller-1 przesunął zegar poza okno ważności certyfikatu.'
          ],
          resolution: [
            'Natychmiast zweryfikuj `show clock` i `show ntp status`. **Nie** restartuj routerów brzegowych (pozwól Graceful Restart utrzymać przekazywanie ruchu).',
            'Wygeneruj nowy CSR na Controller-1, podpisz w Enterprise CA (zweryfikuj EKU + Org Name), zainstaluj certyfikat i potwierdź powrót sterowania przed odnowieniem Controller-2.'
          ]
        },
        {
          symptom: 'Skrypt automatycznego odnawiania zgłasza `valid`, lecz jedna zdalna lokalizacja zrywa połączenia sterujące',
          causes: [
            'Pakiet Root CA zrotowano na Controller, lecz pominięto wypchnięcie go do tego odłączonego lub nieosiągalnego oddziału.'
          ],
          resolution: [
            'Zainstaluj zaktualizowany łańcuch Root CA na dotkniętym routerze brzegowym przez OOB/konsolę (`root-cert-chain install`) i wykonaj ponowną synchronizację przez Manager.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalendarz ryzyka wygasania certyfikatów i runbook odzyskiwania',
        objectives: [
          'Zaprojektować tabelę progów monitoringu 90/60/30 dni dla Root CA, Controller, Manager, Validator i Edge',
          'Napisać bezpieczną sekwencję etapowego odnawiania'
        ],
        steps: [
          'Wypisz wszystkie 4 typy certyfikatów w fabricu SD-WAN z Enterprise CA oraz ich typowe okresy ważności (np. 1–2 lata dla końcowych, 5–10 lat dla Root).',
          'Udokumentuj dokładny harmonogram kontroli read-only przez REST API (codzienny cron, progi alertów, eskalacja Slack/PagerDuty).',
          'Napisz 5-krokowy runbook awaryjnego odzyskiwania na wypadek wygaśnięcia Controller-1 w niedzielę rano, gdy Controller-2 ma jeszcze 10 dni ważności.'
        ]
      },
      interviewQA: [
        {
          q: 'Czego bezwzględnie NIE wolno robić podczas aktywnego incydentu z wygasłym certyfikatem na Controller?',
          a: 'B1-B2: Nie restartuj routerów oddziałowych ani nie cofaj zegarów serwerów. Szczegóły Senior: Restart routerów WAN Edge czyści zapamiętane trasy i klucze OMP zachowane przez Graceful Restart, zamieniając odzyskiwalną awarię sterowania w twardą awarię danych. Cofanie zegarów psuje bazy danych klastra i uwierzytelnianie. Zamiast tego pozwól routerom brzegowym dalej przekazywać ruch i natychmiast zainstaluj świeżo podpisane certyfikaty na wygasłych Controller.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wdrożenia z Enterprise CA cierpią z powodu wygasania certyfikatów znacznie częściej niż Cisco-Hosted Cloud?',
          a: 'B1-B2: Ponieważ zespół klienta musi ręcznie pilnować i odnawiać certyfikaty zamiast polegać na automatyzacji Cisco. Szczegóły Senior: Ręczne podpisywanie offline w ADCS/HSM wymaga ręcznego generowania CSR, akceptacji zgłoszeń, walidacji łańcucha i etapowego wypychania — co czyni zautomatyzowany monitoring REST API na 90/60/30 dni obowiązkowym.',
          difficulty: 'Senior'
        },
        {
          q: 'W jakiej kolejności należy odnawiać certyfikaty w redundantnej parze Controller?',
          a: 'B1-B2: Po jednym naraz, upewniając się, że pierwszy wrócił całkowicie do zdrowia przed dotknięciem drugiego. Szczegóły Senior: Odnów Controller-2, zweryfikuj `certificate-validity Valid`, potwierdź powrót sąsiadów DTLS/OMP do stanu `up`, sprawdź spójność ruchu i polityk, i dopiero wtedy odnów Controller-1 — utrzymując ciągłą dostępność sterowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ICMP ping nadal działa w VPN 0 podczas całkowitej awarii SD-WAN spowodowanej wygaśnięciem certyfikatu?',
          a: 'B1-B2: Ponieważ Internet i routing IP pod spodem są w pełni sprawne — zawiodło jedynie szyfrowane uwierzytelnienie. Szczegóły Senior: Wygaśnięcie certyfikatu łamie **uzgadnianie wzajemnego uwierzytelniania DTLS/TLS** (stany `challenge`/`connect`) bez naruszania routingu L3 underlay, tworząc klasyczną sygnaturę diagnostyczną: pingi działają, a wszystkie tunele sterujące padają równocześnie.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-onb-control-firewall-ports
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-control-firewall-ports',
    {
      title: 'Матриця дозволів корпоративного міжмережевого екрана для площин керування, даних і оркестрації SD-WAN',
      designBrief:
        'Складіть точний і повний список дозволів корпоративного міжмережевого екрана для портів оркестрації, керування, адміністрування, IPsec площини даних SD-WAN, PnP/ZTP, DNS, NTP і хмарної телеметрії, щоб уникнути затримок розгортання через часткову зв’язність.',
      overview:
        'Більше розгортань Catalyst SD-WAN гальмують через **заявки на міжмережевий екран**, ніж через проєктування маршрутизації. Відкриття *лише* `UDP 12346` залишає багатоядерні контролери, port-hopping, PnP, DNS, NTP та тунелі даних IPsec напівпрацездатними. Ця тема зводить разом **точні напрямки, протоколи, діапазони портів і винятки інспекції** (без розшифрування SSL / без UDP ALG), необхідні командам корпоративної безпеки.',
      keyConcepts: [
        {
          term: 'Діапазони керування та оркестрації DTLS/TLS',
          detail:
            'Граничні вузли ініціюють вихідний **DTLS `UDP 12346–12426`** (типово) або **TLS `TCP 23456–23536`** до Validator, Manager і Controller. Багатоядерні хмарні Controller/Manager також слухають вищі зміщені діапазони (`12446`, `12546`… згідно з офіційною матрицею Cisco) — дозволяйте повні діапазони призначення, а не один порт.'
        },
        {
          term: 'Порти IPsec та NAT-T площини даних',
          detail:
            'Тунелі IPsec між граничними вузлами та до концентраторів використовують **`UDP 12346–12426`** (а також **`UDP 4500` / IP Protocol `50` ESP**, де застосовно для стандартного IKEv2/SIG/Umbrella або IPsec без NAT). Переконайтеся, що симетричні зворотні потоки UDP дозволені зі збереженням стану.'
        },
        {
          term: 'Допоміжна інфраструктура та винятки інспекції',
          detail:
            'Дозвольте **DNS (`UDP/TCP 53`)**, **NTP (`UDP 123`)** і **PnP/ZTP (`TCP 443` до `devicehelper.cisco.com` / `ztp.cisco.com`)**. Критично важливо: **ВИМКНІТЬ розшифрування SSL/TLS, Deep Packet Inspection і SIP/UDP ALG** для потоків керування та IPsec SD-WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вхідний трафік DMZ Controller проти вихідного трафіку філій',
          detail:
            'У **філіях** майже всі правила SD-WAN є **вихідними** дозволами зі збереженням стану (`Branch → Validator/Controller/Manager/Hub`). На **міжмережевих екранах DMZ локальних Controller** правила повинні дозволяти **вхідний** трафік `UDP 12346–12426` / `TCP 23456–23536` на **публічні IP 1:1 Static NAT** вузлів Validator, Manager і Controller.'
        },
        {
          title: 'ICMP Fragmentation Needed (PMTUD)',
          detail:
            'Завжди дозволяйте **ICMP Type 3 Code 4 (Fragmentation Needed)** між кінцевими точками тунелів VPN 0. Сліпе блокування на периметрових міжмережевих екранах створює тихі **чорні діри MTU**, що ламають великі передавання HTTPS/TLS, поки малі пінги проходять.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не пропускайте **`TCP 443` до Cisco PnP** через корпоративний проксі з автентифікацією або міжмережевий екран із розшифруванням TLS! Закріплення сертифіката миттєво провалюється, зупиняючи автоматичне підключення філій із незрозумілими помилками SSL.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевіряйте правила міжмережевого екрана *до* перемикання Day-0 за допомогою **синтетичних перевірок портів і прапорця DF-bit із тестового ноутбука чи стендового cEdge** за цільовим філіальним екраном. Підтримуйте виділені, промарковані об’єкти політик SD-WAN, щоб аварійні зміни можна було відкотити атомарно, не чіпаючи корпоративні користувацькі правила.'
        }
      ],
      cliTitles: [
        'Перевірка зв’язності й портів перед перемиканням зі стендового cEdge (Simulated evidence)',
        'Аудит активних локальних/віддалених тунельних портів граничного вузла (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): попередні зонди підтверджують доступність DNS/NTP, `TCP 443` чисто відкривається до `devicehelper.cisco.com`, ping із `df-bit` перевіряє чистий path MTU, а активні сесії керування/BFD відповідають затвердженим діапазонам портів міжмережевого екрана.',
      comparisonTable: {
        title: 'Базова матриця дозволів міжмережевого екрана Catalyst SD-WAN (зведення)',
        headers: ['Потік трафіку', 'Протокол / Порт', 'Напрямок (філія)', 'Інспекція SSL / ALG'],
        rows: [
          ['Validator / оркестрація', 'UDP `12346` (діапазон `12346–12426`)', 'Вихідний (вхідний на DMZ)', 'ОБХІД / ВИМК'],
          ['Control / Manager (DTLS)', 'UDP `12346–12426` (+зсуви ядер)', 'Вихідний (вхідний на DMZ)', 'ОБХІД / ВИМК'],
          ['Control / Manager (TLS опц.)', 'TCP `23456–23536` (+зсуви ядер)', 'Вихідний (вхідний на DMZ)', 'ОБХІД / ВИМК'],
          ['Площина даних IPsec / BFD', 'UDP `12346–12426`, `4500`, ESP `50`', 'Двонапрямний (Branch ↔ Hub)', 'ОБХІД / ВИМК'],
          ['Cisco PnP / ZTP', 'TCP `443` (`devicehelper`/`ztp.cisco.com`)', 'Вихідний', 'ОБХІД розшифрування SSL'],
          ['DNS / NTP / PMTUD', 'UDP `53`, `123`, ICMP `3/4`', 'Вихідний / двонапрямний', 'Стандартний']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Заявку на міжмережевий екран у InfoSec закрито як «Виконано», але нова філія підключається лише до Validator і не бачить Controller',
          causes: [
            'Міжмережевий екран дозволив `UDP 12346` лише до IP Validator і пропустив IP Controller/Manager або вищі порти зсуву ядер.'
          ],
          resolution: [
            'Витягніть точні пари IP/портів призначення зі списку дозволів Manager Cloud Portal (або інвентаризації локальних Controller) і підтвердьте повні діапазони портів (`12346–12426` + зсуви).'
          ]
        },
        {
          symptom: 'Площина керування працює нестабільно за корпоративним NGFW із увімкненими DPI/App-ID',
          causes: [
            'Міжмережевий екран хибно класифікує пакети DTLS/IPsec або застосовує агресивні таймери скидання UDP-сесій / інспекцію ALG.'
          ],
          resolution: [
            'Створіть явне правило **application-override / bypass**, що звільняє потоки керування та IPsec SD-WAN від інспекції SSL, сканування IPS та UDP ALG.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Оформлення повної матриці запиту на зміну міжмережевого екрана',
        objectives: [
          'Перевести вимоги площин SD-WAN у точні правила джерело/призначення/порт/дія',
          'Включити обов’язкові винятки з інспекції'
        ],
        steps: [
          'Напишіть точні правила для **філіального міжмережевого екрана DIA** (лише вихідні), що охоплюють Validator, 2 Controller, Manager, PnP, DNS, NTP і PMTUD.',
          'Напишіть точні правила для **міжмережевого екрана DMZ локальних Controller** (вхідний 1:1 static NAT).',
          'Додайте 3-рядкове обґрунтування для InfoSec, чому розшифрування SSL має бути вимкнене для `devicehelper.cisco.com` і DTLS/TLS.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому команди безпеки зривають підключення SD-WAN, коли вмикають розшифрування SSL для вихідного TCP 443?',
          a: 'B1-B2: Тому що маршрутизатор очікує справжній сертифікат Cisco і відхиляє підмінений сертифікат інспекції міжмережевого екрана. Деталі Senior: Cisco PnP (`devicehelper.cisco.com`) та площини керування застосовують сувору **перевірку / закріплення сертифікатів mTLS**. Розшифрування SSL підміняє ланцюжок сертифікатів і миттєво ламає підключення — завжди вимикайте інспекцію для кінцевих точок SD-WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ICMP Type 3 Code 4 («Fragmentation Needed») повинен бути дозволений на периметрових міжмережевих екранах SD-WAN?',
          a: 'B1-B2: Він дає маршрутизаторам дізнатися реальний максимальний розмір пакета в Інтернеті, щоб великі файли не зависали без помилок. Деталі Senior: Блокування ICMP 3/4 ламає **Path MTU Discovery (PMTUD)** поверх інкапсульованих тунелів IPsec/GRE — створюючи класичні чорні діри, де пінги та SSH працюють, а завантаження HTTPS/SMB зависають.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між правилами філіального міжмережевого екрана та правилами DMZ-екрана локальних Controller?',
          a: 'B1-B2: Філії переважно відкривають вихідний трафік, тоді як DMZ Controller повинні приймати вхідний трафік на IP 1:1 static NAT. Деталі Senior: Кожен граничний вузол WAN ініціює з’єднання DTLS/TLS назовні до Validator/Manager/Controller; локальні DMZ-екрани мають чисто пропускати вхідні діапазони керування без спотворення через PAT або ALG.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому відкриття лише одного порту `UDP 12346` є класичною помилкою заявок на міжмережевий екран у Catalyst SD-WAN?',
          a: 'B1-B2: Тому що SD-WAN використовує додаткові сусідні порти для відмовостійкості між кількома контролерами та високонавантажених хмарних контролерів. Деталі Senior: Port hopping використовує кроки `+20` (`12346–12426`), а багатоядерні хмарні контролери прив’язують вищі зміщені порти; правила для одного порту спричиняють нестабільну часткову зв’язність, коли одна сесія працює, а інші відпадають за тайм-аутом.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Macierz zezwoleń zapory firmowej dla płaszczyzn sterowania, danych i orkiestracji SD-WAN',
      designBrief:
        'Przygotuj precyzyjną i kompletną listę zezwoleń zapory firmowej dla portów orkiestracji, sterowania, zarządzania, IPsec płaszczyzny danych SD-WAN, PnP/ZTP, DNS, NTP i telemetrii chmurowej, aby uniknąć opóźnień wdrożenia przez częściową łączność.',
      overview:
        'Więcej wdrożeń Catalyst SD-WAN zatrzymuje się na **zgłoszeniach zmian na zaporach** niż na projekcie routingu. Otwarcie *tylko* `UDP 12346` pozostawia wielordzeniowe kontrolery, port-hopping, PnP, DNS, NTP i tunele danych IPsec w połowie niesprawne. Ten temat zbiera **dokładne kierunki, protokoły, zakresy portów oraz wyłączenia inspekcji** (brak deszyfracji SSL / brak UDP ALG) wymagane przez zespoły bezpieczeństwa korporacyjnego.',
      keyConcepts: [
        {
          term: 'Zakresy sterowania i orkiestracji DTLS/TLS',
          detail:
            'Routery brzegowe inicjują wychodzący **DTLS `UDP 12346–12426`** (domyślnie) lub **TLS `TCP 23456–23536`** do Validator, Manager i Controller. Wielordzeniowe chmurowe Controller/Manager nasłuchują też na wyższych zakresach przesunięć (`12446`, `12546`… zgodnie z oficjalną macierzą Cisco) — zezwalaj na pełne zakresy docelowe, a nie pojedynczy port.'
        },
        {
          term: 'Porty IPsec i NAT-T płaszczyzny danych',
          detail:
            'Tunele IPsec między oddziałami i do koncentratorów używają **`UDP 12346–12426`** (oraz **`UDP 4500` / IP Protocol `50` ESP** tam, gdzie ma zastosowanie standardowy IKEv2/SIG/Umbrella lub IPsec bez NAT). Potwierdź stanowe przepuszczanie symetrycznych przepływów powrotnych UDP.'
        },
        {
          term: 'Infrastruktura wspierająca i wyłączenia inspekcji',
          detail:
            'Zezwól na **DNS (`UDP/TCP 53`)**, **NTP (`UDP 123`)** oraz **PnP/ZTP (`TCP 443` do `devicehelper.cisco.com` / `ztp.cisco.com`)**. Co kluczowe, **WYŁĄCZ deszyfrację SSL/TLS, Deep Packet Inspection oraz SIP/UDP ALG** dla przepływów sterujących i IPsec SD-WAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ruch przychodzący DMZ Controller vs wychodzący oddziałów',
          detail:
            'W **oddziałach** niemal wszystkie reguły SD-WAN to **wychodzące** zezwolenia stanowe (`Branch → Validator/Controller/Manager/Hub`). Na **zaporach DMZ lokalnych Controller** reguły muszą dopuszczać **przychodzący** ruch `UDP 12346–12426` / `TCP 23456–23536` do **publicznych IP 1:1 Static NAT** serwerów Validator, Manager i Controller.'
        },
        {
          title: 'ICMP Fragmentation Needed (PMTUD)',
          detail:
            'Zawsze zezwalaj na **ICMP Type 3 Code 4 (Fragmentation Needed)** między punktami końcowymi tuneli VPN 0. Ślepe blokowanie go na zaporach brzegowych tworzy ciche **czarne dziury MTU**, które zrywają duże transfery HTTPS/TLS, podczas gdy małe pingi przechodzą.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie kieruj **`TCP 443` do Cisco PnP** przez uwierzytelniające firmowe proxy lub zaporę deszyfrującą TLS! Przypinanie certyfikatów natychmiast zawodzi, zatrzymując automatyczne przyłączanie oddziałów niejasnymi błędami SSL.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zweryfikuj reguły zapory *przed* przełączeniem Day-0 za pomocą **syntetycznych testów portów i flagi DF-bit z laptopa testowego lub przygotowanego cEdge** za docelową zaporą oddziałową. Utrzymuj dedykowane, otagowane obiekty polityk SD-WAN, aby awaryjne zmiany można było wycofać atomowo bez naruszania reguł użytkowników firmowych.'
        }
      ],
      cliTitles: [
        'Test łączności i portów przed przełączeniem z przygotowanego cEdge (Simulated evidence)',
        'Audyt aktywnych lokalnych/zdalnych portów tunelowych używanych przez router brzegowy (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): sondy przed przełączeniem potwierdzają osiągalność DNS/NTP, `TCP 443` otwiera się czysto do `devicehelper.cisco.com`, ping z `df-bit` weryfikuje czyste path MTU, a aktywne sesje sterujące/BFD odpowiadają zatwierdzonym zakresom portów zapory.',
      comparisonTable: {
        title: 'Podstawowa macierz zezwoleń zapory Catalyst SD-WAN (podsumowanie)',
        headers: ['Przepływ ruchu', 'Protokół / Port', 'Kierunek (oddział)', 'Inspekcja SSL / ALG'],
        rows: [
          ['Validator / orkiestracja', 'UDP `12346` (zakres `12346–12426`)', 'Wychodzący (przychodzący w DMZ)', 'OMINIĘCIE / WYŁ.'],
          ['Control / Manager (DTLS)', 'UDP `12346–12426` (+przesunięcia rdzeni)', 'Wychodzący (przychodzący w DMZ)', 'OMINIĘCIE / WYŁ.'],
          ['Control / Manager (TLS opc.)', 'TCP `23456–23536` (+przesunięcia rdzeni)', 'Wychodzący (przychodzący w DMZ)', 'OMINIĘCIE / WYŁ.'],
          ['Płaszczyzna danych IPsec / BFD', 'UDP `12346–12426`, `4500`, ESP `50`', 'Dwukierunkowy (Branch ↔ Hub)', 'OMINIĘCIE / WYŁ.'],
          ['Cisco PnP / ZTP', 'TCP `443` (`devicehelper`/`ztp.cisco.com`)', 'Wychodzący', 'OMINIĘCIE deszyfracji SSL'],
          ['DNS / NTP / PMTUD', 'UDP `53`, `123`, ICMP `3/4`', 'Wychodzący / dwukierunkowy', 'Standardowy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zgłoszenie zaporowe w InfoSec zamknięte jako „Zrealizowane”, lecz nowy oddział łączy się tylko z Validator i odrzuca Controller',
          causes: [
            'Zapora zezwoliła wyłącznie na `UDP 12346` do IP Validator i pominęła adresy IP Controller/Manager lub wyższe porty przesunięć rdzeni.'
          ],
          resolution: [
            'Pobierz dokładne docelowe pary IP/port z listy zezwoleń Manager Cloud Portal (lub inwentaryzacji lokalnych Controller) i potwierdź pełne zakresy portów (`12346–12426` + przesunięcia).'
          ]
        },
        {
          symptom: 'Płaszczyzna sterowania działa niestabilnie za firmowym NGFW z włączonym DPI/App-ID',
          causes: [
            'Zapora błędnie klasyfikuje pakiety DTLS/IPsec lub stosuje agresywne timery resetowania sesji UDP / inspekcję ALG.'
          ],
          resolution: [
            'Utwórz jawną regułę **application-override / bypass** wyłączającą przepływy sterujące i IPsec SD-WAN spod inspekcji SSL, skanowania IPS oraz UDP ALG.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przygotowanie kompletnej macierzy wniosku o zmianę na zaporze',
        objectives: [
          'Przełożyć wymagania płaszczyzn SD-WAN na dokładne reguły źródło/cel/port/akcja',
          'Uwzględnić obowiązkowe wyłączenia z inspekcji'
        ],
        steps: [
          'Zapisz dokładne reguły dla **zapory DIA w oddziale** (tylko wychodzące) obejmujące Validator, 2 Controller, Manager, PnP, DNS, NTP i PMTUD.',
          'Zapisz dokładne reguły dla **zapory DMZ lokalnych Controller** (przychodzący 1:1 static NAT).',
          'Dołącz 3-liniowe uzasadnienie dla InfoSec wyjaśniające, dlaczego deszyfracja SSL musi być ominięta dla `devicehelper.cisco.com` oraz DTLS/TLS.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego zespoły bezpieczeństwa psują przyłączanie SD-WAN, gdy włączają deszyfrację SSL dla wychodzącego TCP 443?',
          a: 'B1-B2: Ponieważ router oczekuje prawdziwego certyfikatu Cisco i odrzuca podstawiony certyfikat inspekcyjny zapory. Szczegóły Senior: Cisco PnP (`devicehelper.cisco.com`) oraz płaszczyzny sterowania wymuszają ścisłą **walidację / przypinanie certyfikatów mTLS**. Deszyfracja SSL podmienia łańcuch certyfikatów i natychmiast przerywa przyłączanie — zawsze omijaj inspekcję dla punktów końcowych SD-WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ICMP Type 3 Code 4 („Fragmentation Needed”) musi być przepuszczane na brzegowych zaporach SD-WAN?',
          a: 'B1-B2: Pozwala routerom poznać rzeczywisty maksymalny rozmiar pakietu w Internecie, aby duże pliki nie zawieszały się po cichu. Szczegóły Senior: Blokowanie ICMP 3/4 łamie **Path MTU Discovery (PMTUD)** nad enkapsulowanymi tunelami IPsec/GRE — tworząc klasyczne czarne dziury, gdzie pingi i SSH działają, a pobieranie HTTPS/SMB zamiera.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między regułami zapory oddziałowej a regułami zapory DMZ lokalnych Controller?',
          a: 'B1-B2: Oddziały otwierają głównie ruch wychodzący, natomiast DMZ Controller muszą przyjmować ruch przychodzący na adresach 1:1 static NAT. Szczegóły Senior: Każdy router WAN Edge inicjuje połączenia DTLS/TLS na zewnątrz do Validator/Manager/Controller; lokalne zapory DMZ muszą czysto przepuszczać przychodzące zakresy sterujące bez manipulacji PAT czy ALG.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego otwarcie wyłącznie pojedynczego portu `UDP 12346` to klasyczny błąd wniosku zaporowego w Catalyst SD-WAN?',
          a: 'B1-B2: Ponieważ SD-WAN używa dodatkowych sąsiednich portów do przełączania między wieloma kontrolerami i dla wysokoskalowych kontrolerów chmurowych. Szczegóły Senior: Port hopping korzysta z kroków `+20` (`12346–12426`), a wielordzeniowe kontrolery chmurowe wiążą wyższe przesunięte porty; reguły jednoportalowe wywołują niestabilną częściową łączność, gdzie jedna sesja działa, a inne wygasają.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-onb-tshoot-control-down
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-onb-tshoot-control-down',
    {
      title: 'Послідовна діагностика керівних з’єднань, що зависли в станах `connect`, `challenge` або `init`',
      designBrief:
        'Швидко визначте першопричину зависання керівних з’єднань Catalyst SD-WAN у станах `init`, `connect`, `challenge` або `down`, перевіряючи гіпотези й точно зчитуючи коди `local-error` і `remote-error` з `show sdwan control connections-history`.',
      overview:
        'Кожна співбесіда рівня Senior/Principal із SD-WAN зрештою перевіряє ваше **чуття діагностики площини керування**. Коли філія відмовляється переходити в зелений стан, **`show sdwan control connections-history`** є найінформативнішою командою CLI на маршрутизаторі — вона точно вказує проходження станів (`init` → `connect` → `challenge` → `up`) і виводить явні коди **`LOCAL ERROR`** та **`REMOTE ERROR`**, які *безпомилково* повідомляють, чи причина в underlay, міжмережевому екрані, Org Name, сертифікаті, годиннику або білому списку серійних номерів.',
      keyConcepts: [
        {
          term: 'Стан `init` (перешкода в underlay / локальній конфігурації)',
          detail:
            'Граничний вузол навіть не почав успішно надсилати пакети рукостискання DTLS/TLS — зазвичай через **відсутність маршруту/ARP/DNS**, вимкнений `tunnel-interface`, блокування керування через `allow-service` або відсутню конфігурацію `vbond`.'
        },
        {
          term: 'Стан `connect` (транспорт / міжмережевий екран / досяжність)',
          detail:
            'Граничний вузол надіслав пакети DTLS `ClientHello` / TCP `SYN`, **але не отримав відповіді** — класичний індикатор **збою ISP, відкидання `UDP 12346` / `TCP 23456` на зовнішньому міжмережевому екрані, відсутнього 1:1 NAT або асиметричного зворотного шляху**.'
        },
        {
          term: 'Стан `challenge` (автентифікація / сертифікат / Org / білий список!)',
          detail:
            'Зв’язність рівнів L3/L4 **успішна**, і вузли активно обмінюються сертифікатами! Збої на цьому етапі означають **невідповідність `organization-name`, прострочений/недовірений сертифікат, неправильний годинник NTP або відсутній/недійсний серійний номер на Validator**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Розшифрування кодів `LOCAL ERROR` проти `REMOTE ERROR`',
          detail:
            'У `show sdwan control connections-history`: **`CRTR_STUN` / `TMO`** = тайм-аут або блокування міжмережевим екраном; **`CRTP` / `CRTV` / `CERT`** = несправність ланцюжка сертифікатів, строку дії чи годинника; **`BOARDID` / `SRL`** = серійний номер відсутній або `Invalid` на Validator; **`ORGNM`** = невідповідність чутливого до регістру `organization-name`; **`DTLSCNF`** = невідповідність шифру або протоколу.'
        },
        {
          title: 'Структурована 5-крокова драбина ізоляції',
          detail:
            '1) Перевірте **L3/DNS/ARP у VPN 0** → 2) Перевірте **`tunnel-interface` + `allow-service` на інтерфейсі** → 3) Прочитайте **стан і коди помилок у `connections-history`** → 4) Перевірте **годинник/NTP + чинність сертифіката + Org Name** → 5) Перевірте **білий список `valid-vedges` на Validator і діапазони портів міжмережевого екрана**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не виконуйте **`clear sdwan control connections`** на робочому концентраторі та не стирайте сліпо сертифікати пристроїв під час інциденту до того, як зберете `show sdwan control connections-history`. Очищення стану видаляє цінні часові мітки історії, необхідні для аналізу першопричини.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спершу збережіть у лог-файл цільовий **знімок доказів** (`local-properties`, `connections-history`, `certificate installed`, `ntp status`), виправте **лише одну доведену першопричину** (наприклад, правило міжмережевого екрана, описку в Org Name або `Send to Controllers`) і переконайтеся, що стан чисто перейшов у `up` без подальшого зростання лічильників помилок.'
        }
      ],
      cliTitles: [
        'Найінформативніша послідовність діагностики площини керування на cEdge (Simulated evidence)',
        'Перевірка допоміжних локальних властивостей, NTP і лічильників налагодження (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections-history` точно вказує проблемний стан (`connect` проти `challenge`) та явний код помилки (`TMO`, `CRTP`, `ORGNM`, `BOARD`), усуваючи здогадки та дозволяючи інженерам одразу перейти до рівня, що відмовив.',
      comparisonTable: {
        title: 'Швидка шпаргалка за станами зависання керівного з’єднання',
        headers: ['Завислий стан', 'Досягнутий рівень', 'Найчастіші першопричини', 'Перша дія'],
        rows: [
          ['`init`', 'Локальний інтерфейс / конфігурація', 'Немає IP/ARP/DNS, відсутній `vbond`, `shutdown`', 'Перевірити інтерфейс VPN 0, DNS і маршрут'],
          ['`connect`', 'Пакети надіслано, немає відповіді', 'Міжмережевий екран ріже UDP 12346 / TCP 23456, NAT', 'Перевірити досяжність, відкрити діапазони портів'],
          ['`challenge`', 'Активне рукостискання / автентифікація', 'Хибний сертифікат/Root CA, розбіжність NTP, Org Name, серійний номер', 'Прочитати `LOCAL/REMOTE-ERR` + `show clock`'],
          ['`up` (флапінг)', 'З’єднано, потім скинуто', 'MTU/фрагментація, дублікат `system-ip`, тайм-аут NAT', 'Перевірити `connections-history` і ping із `df-bit`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівне з’єднання багаторазово перемикається між `challenge` та `down` із кодом `REMOTE-ERR: BOARDID` / `SRL`',
          causes: [
            'Шасі/серійний номер пристрою відсутній, позначений як `Invalid` або застряг у `Staging` на Validator.',
            'Manager синхронізував Smart Account, але ніколи не виконав `Send to Controllers`.'
          ],
          resolution: [
            'Перевірте точний серійний номер у `show orchestrator valid-vedges` на кожному Validator.',
            'Переконайтеся, що Validity має значення `Valid` у Manager, і запустіть **Send to Controllers**.'
          ]
        },
        {
          symptom: 'Керівне з’єднання постійно перебуває в стані `connect` із `LOCAL-ERR: TMO` після заміни філіального міжмережевого екрана',
          causes: [
            'Новий міжмережевий екран відкинув вихідний `UDP 12346–12426` або застосував інспекцію SSL/DTLS / ALG.',
            'Symmetric NAT або відсутнє правило NAT-T порушили зворотний шлях.'
          ],
          resolution: [
            'Перевірте журнали міжмережевого екрана на заблоковані пакети `UDP 12346` з WAN IP філії.',
            'Дозвольте повний діапазон портів SD-WAN і вимкніть інспекцію ALG/DPI для потоків керування.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Введення несправностей площини керування та матриця першопричин',
        objectives: [
          'Передбачити точний стан зависання (`init`/`connect`/`challenge`) для 5 класичних несправностей',
          'Провести діагностику виключно за виводом `connections-history`'
        ],
        steps: [
          'Для 5 несправностей — (A) хибний DNS `vbond`, (B) заблокований UDP 12346, (C) описка в `organization-name`, (D) несинхронізований годинник NTP 2005 року, (E) дублікат `system-ip` — передбачте точний стан і код помилки для кожної.',
          'Запишіть точні 4 read-only команди `show sdwan`, які ви вставите першими при тривозі о 03:00 ночі.',
          'Поясніть, чому перевірка `connections-history` краща за сліпий запуск `clear sdwan control connections`.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо керівне з’єднання cEdge зависло в стані `connect`, що це негайно каже вам про рівень несправності?',
          a: 'B1-B2: Маршрутизатор намагається достукатися до контролера, але нічого не відповідає — майже завжди це блокування мережею або міжмережевим екраном. Деталі Senior: У `connect` локальна конфігурація інтерфейсу та DNS уже спрацювали, а сертифікати, Org Name і серійні номери ще навіть не перевірялися! Зосередьтеся на 100% на маршрутизації L3, NAT, втратах у ISP або правилах міжмережевого екрана, що блокують `UDP 12346–12426` / `TCP 23456–23536`.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо керівне з’єднання доходить до `challenge` і потім падає, чому можна негайно припинити налагодження міжмережевих екранів?',
          a: 'B1-B2: Тому що пакети вже пройшли в обидва боки, і два пристрої сперечаються щодо ідентичності чи безпеки. Деталі Senior: Досягнення `challenge` доводить двонапрямну зв’язність L3/L4. Негайно прочитайте `LOCAL-ERROR` / `REMOTE-ERROR` у `connections-history` на предмет прострочення сертифіката, недовіреного Root CA, розбіжності годинника NTP, чутливої до регістру помилки в `organization-name` або неавторизованого серійного номера.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка команда №1 для діагностики завислих керівних з’єднань на cEdge?',
          a: 'B1-B2: `show sdwan control connections-history`. Деталі Senior: Тоді як `show sdwan control connections` показує лише поточний живий стан, **`connections-history`** фіксує точний останній стан збою (`connect`/`challenge`), тип сусіда, протокол та явні коди `LOCAL-ERROR` / `REMOTE-ERROR` — скорочуючи час тріажу з годин до секунд.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка класична першопричина змушує керівне з’єднання доходити до `up`, а потім падати кожні кілька секунд?',
          a: 'B1-B2: Дублікат `system-ip` на двох маршрутизаторах, проблеми з MTU або нестабільні сесії ISP/NAT. Деталі Senior: Дубльований `system-ip` змушує два граничні вузли постійно перехоплювати одну й ту саму сесію OMP/керування один в одного на Controller. Інші провідні причини — фрагментація DTLS / чорні діри MTU та агресивні тайм-аути UDP на міжмережевому екрані.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Systematyczna diagnostyka połączeń sterujących zatrzymanych w stanach `connect`, `challenge` lub `init`',
      designBrief:
        'Szybko ustal pierwotną przyczynę zatrzymania połączeń sterujących Catalyst SD-WAN w stanach `init`, `connect`, `challenge` lub `down`, weryfikując hipotezy i poprawnie odczytując kody `local-error` i `remote-error` z `show sdwan control connections-history`.',
      overview:
        'Każda rozmowa rekrutacyjna Senior/Principal z SD-WAN prędzej czy później sprawdza Twój **instynkt diagnostyki płaszczyzny sterowania**. Gdy oddział nie chce zaświecić na zielono, **`show sdwan control connections-history`** jest pojedynczym najbardziej sygnałowym poleceniem CLI na routerze — wskazuje dokładny postęp stanów (`init` → `connect` → `challenge` → `up`) oraz jawne kody **`LOCAL ERROR`** i **`REMOTE ERROR`**, mówiące *precyzyjnie*, czy usterka leży w underlay, zaporze, Org Name, certyfikacie, zegarze czy białej liście numerów seryjnych.',
      keyConcepts: [
        {
          term: 'Stan `init` (bariera underlay / lokalnej konfiguracji)',
          detail:
            'Router brzegowy nawet nie zaczął skutecznie wysyłać pakietów uzgadniania DTLS/TLS — zazwyczaj z powodu **braku trasy/ARP/DNS**, wyłączonego `tunnel-interface`, blokady sterowania w `allow-service` lub brakującej konfiguracji `vbond`.'
        },
        {
          term: 'Stan `connect` (transport / zapora / osiągalność)',
          detail:
            'Router brzegowy wysłał pakiety DTLS `ClientHello` / TCP `SYN`, **lecz nie otrzymał odpowiedzi** — klasyczny wskaźnik **awarii ISP, odrzucania `UDP 12346` / `TCP 23456` przez zaporę nadrzędną, braku 1:1 NAT lub asymetrycznej ścieżki powrotnej**.'
        },
        {
          term: 'Stan `challenge` (uwierzytelnianie / certyfikat / Org / biała lista!)',
          detail:
            'Łączność warstw L3/L4 **powiodła się** i węzły aktywnie wymieniają certyfikaty! Awarie na tym etapie oznaczają **niezgodny `organization-name`, wygasły/niezaufany certyfikat, błędny zegar NTP lub brakujący/nieważny numer seryjny na Validator**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dekodowanie kodów `LOCAL ERROR` vs `REMOTE ERROR`',
          detail:
            'W `show sdwan control connections-history`: **`CRTR_STUN` / `TMO`** = przekroczenie czasu lub blokada zapory; **`CRTP` / `CRTV` / `CERT`** = usterka łańcucha certyfikatów, wygaśnięcia lub zegara; **`BOARDID` / `SRL`** = numer seryjny brakujący lub `Invalid` na Validator; **`ORGNM`** = niezgodność wrażliwego na wielkość liter `organization-name`; **`DTLSCNF`** = niezgodność szyfrów lub protokołu.'
        },
        {
          title: 'Ustrukturyzowana 5-krokowa drabina izolacji',
          detail:
            '1) Sprawdź **L3/DNS/ARP w VPN 0** → 2) Sprawdź **`tunnel-interface` + `allow-service` na interfejsie** → 3) Odczytaj **stan i kody błędów w `connections-history`** → 4) Zweryfikuj **zegar/NTP + ważność certyfikatu + Org Name** → 5) Zweryfikuj **białą listę `valid-vedges` na Validator i zakresy portów zapory**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wykonuj **`clear sdwan control connections`** na produkcyjnym koncentratorze ani nie czyść na ślepo certyfikatów urządzeń podczas incydentu przed zebraniem `show sdwan control connections-history`. Czyszczenie stanu kasuje cenne znaczniki czasu historii potrzebne do analizy przyczyn źródłowych.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Najpierw zapisz ukierunkowaną **migawkę dowodów** (`local-properties`, `connections-history`, `certificate installed`, `ntp status`) do pliku logu, napraw **tylko jedną udowodnioną przyczynę źródłową** (np. regułę zapory, literówkę w Org Name lub `Send to Controllers`) i potwierdź płynne przejście stanu do `up` bez dalszego narastania błędów.'
        }
      ],
      cliTitles: [
        'Najbardziej sygnałowa sekwencja triażu płaszczyzny sterowania na cEdge (Simulated evidence)',
        'Weryfikacja pomocniczych właściwości lokalnych, NTP i liczników diagnostycznych (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control connections-history` precyzyjnie wskazuje stan zatrzymania (`connect` vs `challenge`) i jawny kod błędu (`TMO`, `CRTP`, `ORGNM`, `BOARD`), eliminując zgadywanie i pozwalając inżynierom przejść wprost do wadliwej warstwy.',
      comparisonTable: {
        title: 'Szybka tabela odniesienia dla stanów zatrzymania połączeń sterujących',
        headers: ['Zatrzymany stan', 'Osiągnięta warstwa', 'Najczęstsze przyczyny źródłowe', 'Pierwsze działanie'],
        rows: [
          ['`init`', 'Lokalny interfejs / konfiguracja', 'Brak IP/ARP/DNS, brak `vbond`, `shutdown`', 'Sprawdź interfejs VPN 0, DNS i trasę'],
          ['`connect`', 'Pakiety wysłane, brak odpowiedzi', 'Zapora gubi UDP 12346 / TCP 23456, NAT', 'Przetestuj osiągalność, otwórz zakresy portów'],
          ['`challenge`', 'Uzgadnianie / uwierzytelnianie aktywne', 'Zły certyfikat/Root CA, dryf NTP, Org Name, numer seryjny', 'Odczytaj `LOCAL/REMOTE-ERR` + `show clock`'],
          ['`up` (flapping)', 'Połączony, potem zrywany', 'MTU/fragmentacja, duplikat `system-ip`, timeout NAT', 'Sprawdź `connections-history` i ping z `df-bit`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Połączenie sterujące wielokrotnie skacze między `challenge` i `down` z kodem `REMOTE-ERR: BOARDID` / `SRL`',
          causes: [
            'Chassis/numer seryjny urządzenia brakuje, jest oznaczony jako `Invalid` lub utknął w `Staging` na Validator.',
            'Manager zsynchronizował Smart Account, ale nigdy nie wypchnął `Send to Controllers`.'
          ],
          resolution: [
            'Zweryfikuj dokładny numer seryjny w `show orchestrator valid-vedges` na każdym Validator.',
            'Upewnij się, że Validity w Manager ma wartość `Valid` i uruchom **Send to Controllers**.'
          ]
        },
        {
          symptom: 'Połączenie sterujące stoi trwale w `connect` z `LOCAL-ERR: TMO` po wymianie zapory oddziałowej',
          causes: [
            'Nowa zapora odrzuciła wychodzący `UDP 12346–12426` lub zastosowała inspekcję SSL/DTLS / ALG.',
            'Symmetric NAT lub brakująca reguła NAT-T zerwały ścieżkę powrotną.'
          ],
          resolution: [
            'Sprawdź logi zapory pod kątem odrzuconych pakietów `UDP 12346` z adresu WAN IP oddziału.',
            'Zezwól na pełny zakres portów SD-WAN i wyłącz inspekcję ALG/DPI dla przepływów sterujących.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wstrzykiwanie usterek płaszczyzny sterowania i macierz przyczyn źródłowych',
        objectives: [
          'Przewidzieć dokładny stan zatrzymania (`init`/`connect`/`challenge`) dla 5 klasycznych usterek',
          'Postawić diagnozę wyłącznie na podstawie wyniku `connections-history`'
        ],
        steps: [
          'Dla 5 usterek — (A) błędny DNS `vbond`, (B) zablokowany UDP 12346, (C) literówka w `organization-name`, (D) niezsynchronizowany zegar NTP rok 2005, (E) duplikat `system-ip` — przewidź dokładny stan i kod błędu każdej z nich.',
          'Zapisz dokładne 4 polecenia read-only `show sdwan`, które wkleisz jako pierwsze po alarmie o 03:00 w nocy.',
          'Wyjaśnij, dlaczego sprawdzenie `connections-history` wygrywa ze ślepym uruchomieniem `clear sdwan control connections`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jeśli połączenie sterujące cEdge utknęło w `connect`, co to natychmiast mówi Ci o warstwie usterki?',
          a: 'B1-B2: Router próbuje dosięgnąć kontrolera, ale nic nie odpowiada — niemal zawsze jest to blokada sieciowa lub zaporowa. Szczegóły Senior: W `connect` lokalna konfiguracja interfejsu i DNS już zadziałały, więc certyfikaty, Org Name i numery seryjne nie były jeszcze w ogóle sprawdzane! Skup się w 100% na routingu L3, NAT, stratach u ISP lub regułach zapory blokujących `UDP 12346–12426` / `TCP 23456–23536`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli połączenie sterujące dociera do `challenge`, a potem spada, dlaczego możesz natychmiast przestać debugować zapory?',
          a: 'B1-B2: Ponieważ pakiety przeszły już w obie strony i oba urządzenia spierają się o tożsamość lub bezpieczeństwo. Szczegóły Senior: Osiągnięcie `challenge` dowodzi dwukierunkowej osiągalności L3/L4. Natychmiast odczytaj `LOCAL-ERROR` / `REMOTE-ERROR` w `connections-history` pod kątem wygaśnięcia certyfikatu, niezaufanego Root CA, odchylenia zegara NTP, błędu wielkości liter w `organization-name` lub nieautoryzowanego numeru seryjnego.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie jest polecenie nr 1 na cEdge do diagnozowania zatrzymanych połączeń sterujących?',
          a: 'B1-B2: `show sdwan control connections-history`. Szczegóły Senior: Podczas gdy `show sdwan control connections` pokazuje tylko bieżący stan na żywo, **`connections-history`** rejestruje dokładny ostatni stan awarii (`connect`/`challenge`), typ sąsiada, protokół oraz jawne kody `LOCAL-ERROR` / `REMOTE-ERROR` — skracając czas triażu z godzin do sekund.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka klasyczna przyczyna źródłowa sprawia, że połączenie sterujące osiąga `up`, po czym spada co kilka sekund?',
          a: 'B1-B2: Duplikat `system-ip` na dwóch routerach, problemy z MTU albo niestabilne sesje ISP/NAT. Szczegóły Senior: Zduplikowany `system-ip` powoduje, że dwa routery brzegowe stale wyrywają sobie tę samą sesję OMP/sterowania na Controller. Inne czołowe przyczyny to fragmentacja DTLS / czarne dziury MTU oraz agresywne limity czasu UDP na zaporze.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
