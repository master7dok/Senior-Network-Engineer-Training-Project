// Localized Batch 5C.1 IOS-XE IBNS 2.0, TrustSec SGT/SXP/SGACL & 802.1AE MACsec — Part 1
// (2 subcategories, Topics 1–10) in Ukrainian (uk) and Polish (pl).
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
    'iosxe-ibns2-rollout-enforcement',
    {
      name: 'IBNS 2.0 C3PL, поетапні режими, Voice/Silent Hosts і діагностика комутатора',
      summary:
        'Промислова інженерія IOS-XE 17.15 IBNS 2.0: міграція із застарілого IBNS 1.0 на C3PL, внутрішні механізми host-mode, етапи Monitor/Low-Impact/Closed, Critical Auth і Guest VLAN, допуск Voice за CDP/LLDP-MED, масштабування таймерів, резервування LinkSec, стійкість тихих IoT-пристроїв, умовне налагодження, маршрутизація джерела RADIUS/CoA у VRF/Mgmt-vrf та живучість філій через RadSec/Meraki.'
    },
    {
      name: 'IBNS 2.0 C3PL, tryby etapowe, Voice/Silent Hosts i diagnostyka przełącznika',
      summary:
        'Produkcyjna inżynieria IOS-XE 17.15 IBNS 2.0: migracja ze starszego IBNS 1.0 do C3PL, mechanika trybów host-mode, bramki wdrożenia Monitor/Low-Impact/Closed, Critical Auth i Guest VLAN, przyjmowanie Voice przez CDP/LLDP-MED, skalowanie timerów, fallback LinkSec, odporność cichych urządzeń IoT, warunkowe debugowanie, routing źródłowy RADIUS/CoA w VRF/Mgmt-vrf oraz niezawodność oddziałów przez RadSec/Meraki.'
    }
  );

  regSub(
    'cisco',
    'trustsec-sgt-macsec-l2',
    {
      name: 'Cisco TrustSec SGT/SXP/SGACL та 802.1AE MACsec',
      summary:
        'Наскрізна сегментація TrustSec та шифрування Layer 2: пріоритет призначення SGT, апаратні вимоги та розрахунок MTU для inline CMD (0x8909), масштабування і запобігання петлям у SXPv4/v5, матриця SGACL та оптимізація TCAM на C9K, взаємодія NGFW/pxGrid/SD-Access border, аудити готовності, міжкомутаторний MKA, хостовий EAP-MKA та апаратні обмеження MACsec/SGACL на Catalyst 9200/9300/9500/9600.'
    },
    {
      name: 'Cisco TrustSec SGT/SXP/SGACL oraz 802.1AE MACsec',
      summary:
        'Kompleksowa segmentacja TrustSec i szyfrowanie Layer 2: precedencja przydziału SGT, wymagania sprzętowe i matematyka MTU dla inline CMD (0x8909), skalowanie i zapobieganie pętlom w SXPv4/v5, matryca SGACL i strojenie TCAM na C9K, integracja NGFW/pxGrid/granicy SD-Access, audyty gotowości, międzyprzełącznikowy MKA, hostowy EAP-MKA oraz limity sprzętowe MACsec/SGACL na Catalyst 9200/9300/9500/9600.'
    }
  );

  // =========================================================================
  // SUBCATEGORY 5: IBNS 2.0 C3PL, PHASED MODES, VOICE/SILENT HOSTS & TRIAGE
  // =========================================================================

  // -------------------------------------------------------------------------
  // 1. ibns2-c3pl-architecture-vs-legacy
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-c3pl-architecture-vs-legacy',
    {
      title: 'Архітектура IBNS 2.0 C3PL проти застарілого IBNS 1.0: міграція та шаблони',
      designBrief:
        'Проєктуйте безперебійну міграцію у наявних мережах із послідовного IBNS 1.0 (`authentication order dot1x mab`) на подієво-орієнтований IBNS 2.0 C3PL (`policy-map type control subscriber`) та багаторазові шаблони інтерфейсів на Catalyst 9000 IOS-XE 17.15 без блокування портів під час односторонньої конвертації.',
      overview:
        'Застарілий Identity-Based Networking Services (IBNS 1.0) виконує автентифікацію послідовно через команди рівня інтерфейсу `authentication order` та `authentication priority`, змушуючи кожен принтер без суппліканта чи IP-камеру чекати 60–90 секунд на таймаут EAPOL 802.1X перед запуском MAB, а також дублюючи 15–25 рядків CLI на сотні портів. IBNS 2.0 замінює цю жорстку машину станів на подієву модель Cisco Common Classification Policy Language (C3PL) у стилі QoS (`class-map type control subscriber` + `policy-map type control subscriber` + `service-template` + `template <name>`), здатну запускати `dot1x` і `mab` одночасно (`do-all`), детерміновано реагувати на події `authentication-failure`, `aaa-available` та `agent-found` і централізовано привʼязуватися через `source-template`. Розуміння механіки міграції — зокрема того, чому `authentication convert-to new-style` є односторонньою зміною для всього комутатора — критично важливе для корпоративного впровадження без простоїв.',
      keyConcepts: [
        {
          term: 'Послідовний IBNS 1.0 проти подієвого IBNS 2.0 (`do-until-failure` проти `do-all`)',
          detail:
            'IBNS 1.0 запускає методи по черзі (`dot1x`, потім `mab`), затримуючи тихі пристрої та не-802.1X кінцеві точки на `tx-period * max-reauth-req`. В IBNS 2.0 блок `event session-started match-all` підтримує `do-all` (`10 authenticate using dot1x` + `20 authenticate using mab`), завдяки чому MAB завершується менш ніж за 1 секунду, доки 802.1X продовжує слухати EAPOL.'
        },
        {
          term: 'Будівельні блоки C3PL (`class-map`, `policy-map`, `service-template`, `template`)',
          detail:
            '`class-map type control subscriber` зіставляє умови відмови й методів (`match method dot1x`, `match result-type method mab authoritative`, `match aaa-authz-fail`); `policy-map type control subscriber` задає впорядковані дії для кожної події; `service-template` обʼєднує локальні Critical/Guest VLAN або ACL; а `template <name>` чисто застосовує налаштування портів через `source-template`.'
        },
        {
          term: 'Пріоритети та витіснення методів (`10 class ...` проти `priority` / `replace`)',
          detail:
            'Коли `do-all` одночасно стартує `dot1x` і `mab`, MAB часто спрацьовує раніше, ніж супплікант Windows/macOS завершить EAP-TLS/TEAP. Призначення `priority 10` для `dot1x` і `priority 20` для `mab` у команді `authenticate using <method> priority <n>` дозволяє 802.1X безшовно замінити нижчопріоритетну авторизацію MAB у межах сесії.'
        },
        {
          term: 'Глобальний режим `new-style` і команда `authentication convert-to new-style`',
          detail:
            'IOS-XE 17.x НЕ МОЖЕ одночасно запускати IBNS 1.0 та IBNS 2.0 на різних портах одного комутатора. Виконання `authentication display new-style` (або `authentication convert-to new-style`) перетворює всі старі команди портів на рівні всього комутатора в автогенеровані карти C3PL — це незворотна трансформація поточної конфігурації без відновлення з резервної копії (`configure replace`).'
        },
        {
          term: 'Консолідація портів через `template` та `source-template`',
          detail:
            'Замість копіювання 20 рядків на 48 портів доступу привʼязка `source-template CORP_ACCESS_TPL` скорочує конфігурацію порту до 2–3 рядків, прискорює парсинг NVRAM під час завантаження стеку та дозволяє інженерам змінювати таймери або параметри Critical Auth по всьому стеку редагуванням одного блоку `template`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: IBNS 2.0 відділяє *що сталося* (`event session-started`, `event agent-found`, `event authentication-failure`, `event aaa-available`, `event inactivity-timeout`) від *яка умова збіглася* (`class-map type control subscriber`) та *яка дія виконується* (`authenticate`, `authorize`, `activate service-template`, `clear-session`, `pause reauthentication`). На співбесіді очікують пояснення, чому `do-all` із `dot1x priority 10` і `mab priority 20` усуває затримки принтерів без блокування суворішого 802.1X після спрацювання `agent-found`.',
        'Передумови: проаудуйте наявні комутатори доступу Catalyst 9200/9300 на застарілий синтаксис IBNS 1.0 (`show running-config | include authentication order|dot1x`), перевірте паритет версії IOS-XE 17.12/17.15 у режимі Install між членами стеку, збережіть резервну копію `flash:pre-ibns2.cfg` і підготуйте вручну написані C3PL `policy-map` та `template`, а не покладайтеся лише на автогенеровані імена політик.',
        'Обмеження платформи: Catalyst 9200/9300/9500 мають ідентичну семантику парсера C3PL в IOS-XE 17.15, однак масштаб активних `access-session` на комутатор різниться (C9200 зазвичай ~1,000–2,000 активних сесій проти C9300 ~4,000–32,000 залежно від SDM/DRAM). Надмірна кількість фрагментованих варіацій `template` (>50 унікальних шаблонів на комутатор) ускладнює аудит і збільшує накладні витрати під час завантаження.',
        'Попередження про операційний ризик: запуск `authentication convert-to new-style` на живому продуктивному комутаторі автоматично переписує кожен активний інтерфейс доступу й може спричинити небажані переходи `authentication-failure`, якщо старі дії `event fail` були неузгодженими. Ніколи не змішуйте команди IBNS 1.0 та 2.0 — IOS-XE відхиляє привʼязку `service-policy type control subscriber`, доки не активовано `authentication display new-style`.',
        'Детермінований відкат: перед активацією `new-style` або привʼязкою `service-policy type control subscriber` виконайте `copy running-config flash:pre-ibns2.cfg`. Якщо конвертація порушить роботу пристроїв, негайно виконайте `configure replace flash:pre-ibns2.cfg force` (не намагайтеся вручну видаляти автогенеровані блоки `class-map` командою `no`) та перевірте відновлені сесії через `show authentication sessions`.'
      ],
      cliTitles: [
        'Створена вручну політика IBNS 2.0 C3PL policy-map та уніфікований шаблон інтерфейсу',
        'Перевірка привʼязки шаблону IBNS 2.0 C3PL та стану сесій'
      ],
      expected:
        'Simulated evidence: `show authentication display` підтверджує активний режим `new-style`, `show template interface binding all` привʼязує `Gi1/0/5` до `TPL_IBNS2_CORP_PORT`, а `show access-session interface GigabitEthernet1/0/5 details` доводить, що `dot1x` (`Authc Success`) витіснив `mab` (`Stopped`) завдяки пріоритету 10 проти 20.',
      comparisonTable: {
        title: 'Архітектурне порівняння IBNS 1.0 (Legacy) та IBNS 2.0 (C3PL)',
        headers: ['Можливість', 'IBNS 1.0 (Legacy)', 'IBNS 2.0 (C3PL)', 'Операційний вплив'],
        rows: [
          ['Виконання методів', 'Послідовне (`order dot1x mab`)', 'Паралельне (`do-all`) або впорядковане (`do-until-failure`)', 'Усуває затримку 30–60 с очікування EAPOL для принтерів і камер'],
          ['Деталізація подій', 'Обмежена (`event fail`, `event server dead`)', 'Повні події C3PL (`agent-found`, `aaa-available`, `inactivity-timeout`)', 'Детерміновані переходи при відновленні ISE або пізньому старті суппліканта'],
          ['Конфігурація портів', '15–25 рядків CLI на кожному інтерфейсі', 'Централізовані `template` + `source-template`', 'Єдина точка редагування політик для 48-портових стеків'],
          ['Співіснування', 'Не може поєднуватися з IBNS 2.0 на одному комутаторі', 'Вимагає `authentication display new-style`', 'Одностороння конвертація комутатора; потребує знімка конфігурації для відкату']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IOS-XE відхиляє `service-policy type control subscriber` помилкою `% Invalid input` або не дозволяє поєднувати порти IBNS 1.0 та 2.0',
          causes: [
            'Комутатор досі працює в режимі відображення `legacy`, де підписні політики C3PL не можуть привʼязуватися до інтерфейсів.',
            'Старі скопійовані рядки `authentication order` на інтерфейсі конфліктують із `source-template`.'
          ],
          resolution: [
            'Перевірте поточний режим через `show authentication display`; перед перемиканням збережіть `copy running-config flash:pre-ibns2.cfg`.',
            'Застосуйте `authentication display new-style` (або `authentication convert-to new-style` у вікні змін) і замініть старі команди портів на `source-template`.'
          ]
        },
        {
          symptom: 'Корпоративний ноутбук швидше проходить MAB, ніж EAP-TLS, і застрягає з обмеженими правами dACL для MAB',
          causes: [
            'У політиці C3PL пропущено `event agent-found` (`terminate mab` + `authenticate using dot1x priority 10`) або призначено однакові пріоритети для `dot1x` і `mab`.',
            'Політика MAB використовувала `do-until-failure`, не дозволяючи витіснення пріоритетнішим методом `dot1x`.'
          ],
          resolution: [
            'Перевірте `show policy-map type control subscriber`, переконавшись у `dot1x priority 10` проти `mab priority 20` і наявності `terminate mab` в `event agent-found`.',
            'Підтвердьте в `show access-session interface <if> details`, що `dot1x` переходить у `Authc Success` після старту EAPOL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst 9300 НЕ МОЖЕ одночасно запускати IBNS 1.0 на GigabitEthernet1/0/1 та IBNS 2.0 C3PL на GigabitEthernet1/0/2 під час поетапної міграції?',
          a: 'IOS-XE підтримує єдиний загальносистемний режим парсера менеджера сесій (`legacy` або `new-style`). Ввімкнення `authentication display new-style` чи виконання `authentication convert-to new-style` перемикає глобальний рушій станів автентифікації та схему CLI для всього комутатора або стеку, тому пілотні міграції ізолюють по комутаторах доступу, а не по окремих портах.',
          difficulty: 'Senior'
        },
        {
          q: 'При виконанні `do-all` у C3PL (`10 authenticate using dot1x priority 10` та `20 authenticate using mab priority 20`) що відбувається, якщо MAB успішний за 400 мс, а супплікант Windows надсилає EAPOL-Start через 4 секунди?',
          a: 'MAB спочатку авторизує сесію з пріоритетом 20, забезпечуючи базовий або передзавантажувальний доступ. Через чотири секунди комутатор отримує `EAPOL-Start` (`event agent-found`), або `dot1x` завершує EAP-TLS із пріоритетом 10 — і оскільки пріоритет 10 вищий за 20 (`10 < 20`), IBNS 2.0 безшовно завершує/замінює сесію MAB повним профілем авторизації 802.1X без розриву лінку.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Principal-архітектори надають перевагу розгортанню чистої написаної вручну C3PL `policy-map` + `template` замість простого запуску `authentication convert-to new-style` у наявній мережі?',
          a: '`authentication convert-to new-style` механічно перекладає старий синтаксис у громіздкі автогенеровані імена `class-map`/`policy-map` (`DOT1X_MAB_POLICY_AUTO_1`), зберігаючи колишню послідовну логіку очікування, якщо її не переробити вручну. Стандартизована C3PL `policy-map` і `source-template` дають детерміновану обробку подій, паралельне виконання `do-all` та однаковий аудит у всіх шафах.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає поведінкова різниця між оцінкою дій `match-first` і `match-all` усередині блоку `event` у `policy-map type control subscriber`?',
          a: '`match-all` перевіряє кожен блок `class` усередині події, умова якого збіглася (дозволяючи спрацювати кільком незалежним діям), тоді як `match-first` зупиняється одразу після виконання першого збігу — що робить `match-first` обовʼязковим під `event authentication-failure`, аби спрацювання `AAA_DOWN` Critical Auth не провалювалося далі до дій `DOT1X_FAILED` MAB або Guest VLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перетворення послідовного IBNS 1.0 на паралельний шаблон IBNS 2.0 C3PL',
        objectives: [
          'Зберегти передзмінну резервну копію (`flash:pre-ibns2.cfg`) та перевірити `authentication display new-style`.',
          'Розгорнути C3PL `policy-map` із `dot1x priority 10` + `mab priority 20` і витісненням `event agent-found` через `source-template`.'
        ],
        steps: [
          'Збережіть `copy running-config flash:pre-ibns2.cfg` на лабораторному Catalyst 9300 та перевірте `show authentication display`.',
          'Налаштуйте обʼєкти `class-map type control subscriber` (`DOT1X_FAILED` і `AAA_DOWN_ALL`) та привʼяжіть `IBNS2_CORP_POLICY` усередині `template TPL_IBNS2_CORP_PORT`.',
          'Підключіть тиху тестову точку MAB і переконайтеся, що авторизація відбувається за <2 секунди без 30-секундного таймауту EAPOL.',
          'Запустіть супплікант EAPOL на тому самому порту й перевірте через `show access-session`, що `mab` перейшов у `Stopped`, а `dot1x` — у `Authc Success`.'
        ]
      }
    },
    {
      title: 'Architektura IBNS 2.0 C3PL vs starszy IBNS 1.0: migracja i szablony',
      designBrief:
        'Projektuj płynne migracje w istniejących sieciach z sekwencyjnego IBNS 1.0 (`authentication order dot1x mab`) na sterowany zdarzeniami IBNS 2.0 C3PL (`policy-map type control subscriber`) oraz wielokrotnego użytku szablony interfejsów na Catalyst 9000 IOS-XE 17.15 bez blokowania portów podczas jednokierunkowej konwersji.',
      overview:
        'Starsza architektura Identity-Based Networking Services (IBNS 1.0) wykonuje uwierzytelnianie sekwencyjnie poprzez polecenia na interfejsie `authentication order` oraz `authentication priority` — zmuszając każdą bezsuplikantową drukarkę czy kamerę IP do oczekiwania 60–90 sekund na przekroczenie czasu EAPOL 802.1X przed próbą MAB oraz rozpraszając 15–25 powtarzalnych linii CLI na setkach portów. IBNS 2.0 zastępuje ten sztywny automat stanów sterowanym zdarzeniami językiem Cisco Common Classification Policy Language (C3PL) wzorowanym na QoS (`class-map type control subscriber` + `policy-map type control subscriber` + `service-template` + `template <name>`), zdolnym uruchamiać `dot1x` i `mab` równolegle (`do-all`), deterministycznie reagować na zdarzenia `authentication-failure`, `aaa-available` oraz `agent-found` i wiązać konfigurację centralnie przez `source-template`. Opanowanie mechaniki migracji — w tym faktu, że `authentication convert-to new-style` jest konwersją jednokierunkową w skali całego przełącznika — jest niezbędne dla bezawaryjnych wdrożeń.',
      keyConcepts: [
        {
          term: 'Sekwencyjny IBNS 1.0 vs sterowany zdarzeniami IBNS 2.0 (`do-until-failure` vs `do-all`)',
          detail:
            'IBNS 1.0 uruchamia metody po kolei (`dot1x`, potem `mab`), blokując ciche urządzenia i punkty bez 802.1X na czas `tx-period * max-reauth-req`. W IBNS 2.0 blok `event session-started match-all` obsługuje `do-all` (`10 authenticate using dot1x` + `20 authenticate using mab`), dzięki czemu MAB kończy się poniżej 1 sekundy, podczas gdy 802.1X nadal nasłuchuje ramek EAPOL.'
        },
        {
          term: 'Elementy składowe C3PL (`class-map`, `policy-map`, `service-template`, `template`)',
          detail:
            '`class-map type control subscriber` dopasowuje warunki błędów i metod (`match method dot1x`, `match result-type method mab authoritative`, `match aaa-authz-fail`); `policy-map type control subscriber` definiuje uporządkowane akcje dla zdarzeń; `service-template` grupuje lokalne VLAN-y Critical/Guest lub ACL; a `template <name>` czysto przypisuje ustawienia portów poprzez `source-template`.'
        },
        {
          term: 'Priorytety i wywłaszczanie metod (`10 class ...` vs `priority` / `replace`)',
          detail:
            'Gdy `do-all` startuje jednocześnie `dot1x` i `mab`, MAB często kończy się jako pierwszy, zanim suplikant Windows/macOS ukończy EAP-TLS/TEAP. Przypisanie `priority 10` dla `dot1x` oraz `priority 20` dla `mab` w `authenticate using <method> priority <n>` pozwala 802.1X czysto zastąpić niższą priorytetowo autoryzację MAB w trakcie trwającej sesji.'
        },
        {
          term: 'Tryb `new-style` całego przełącznika i `authentication convert-to new-style`',
          detail:
            'IOS-XE 17.x NIE MOŻE uruchamiać IBNS 1.0 oraz IBNS 2.0 jednocześnie na różnych portach tego samego przełącznika. Wykonanie `authentication display new-style` (lub `authentication convert-to new-style`) konwertuje wszystkie stare polecenia portów w skali całego przełącznika na automatycznie generowane mapy C3PL — jest to nieodwracalna zmiana konfiguracji bieżącej bez kopii zapasowej (`configure replace`).'
        },
        {
          term: 'Konsolidacja portów poprzez `template` i `source-template`',
          detail:
            'Zamiast kopiować 20 wierszy na 48 portów dostępowych, przypisanie `source-template CORP_ACCESS_TPL` redukuje konfigurację portu do 2–3 linii, przyspiesza parsowanie NVRAM przy starcie stosu i pozwala wdrażać zmiany timerów czy Critical Auth w całym stosie przez edycję jednego bloku `template`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: IBNS 2.0 oddziela *co się wydarzyło* (`event session-started`, `event agent-found`, `event authentication-failure`, `event aaa-available`, `event inactivity-timeout`) od *jaki warunek pasował* (`class-map type control subscriber`) i *jaka akcja ma nastąpić* (`authenticate`, `authorize`, `activate service-template`, `clear-session`, `pause reauthentication`). Na rozmowie warto podkreślić, dlaczego `do-all` z `dot1x priority 10` i `mab priority 20` eliminuje opóźnienia drukarek bez blokowania silniejszej autoryzacji 802.1X po wyzwoleniu `agent-found`.',
        'Warunki wstępne: wykonaj audyt istniejących szaf Catalyst 9200/9300 pod kątem starszej składni IBNS 1.0 (`show running-config | include authentication order|dot1x`), potwierdź spójność wersji IOS-XE 17.12/17.15 w trybie Install między członkami stosu, zapisz kopię `flash:pre-ibns2.cfg` i przygotuj ręcznie zaprojektowane `policy-map` C3PL oraz `template` zamiast polegać na automatycznie generowanych nazwach.',
        'Ograniczenia platformy: Catalyst 9200/9300/9500 współdzielą identyczną semantykę parsera C3PL w IOS-XE 17.15, lecz skala sesji `access-session` na przełącznik różni się sprzętowo (C9200 typowo ~1,000–2,000 aktywnych sesji wobec C9300 ~4,000–32,000 zależnie od SDM/DRAM). Zbyt wiele rozdrobnionych wariantów `template` (>50 unikalnych szablonów na przełącznik) utrudnia audyt i wydłuża inicjalizację rozruchu.',
        'Ostrzeżenie o ryzyku operacyjnym: uruchomienie `authentication convert-to new-style` na działającym produkcyjnie przełączniku automatycznie przepisuje każdy aktywny interfejs dostępowy i może wywołać niezamierzone przejścia `authentication-failure`, jeśli stare reguły `event fail` były niespójne. Nigdy nie mieszaj poleceń IBNS 1.0 i 2.0 — IOS-XE odrzuca przypisanie `service-policy type control subscriber` do czasu aktywacji `authentication display new-style`.',
        'Deterministyczny rollback: przed aktywacją `new-style` lub przypięciem `service-policy type control subscriber` zapisz `copy running-config flash:pre-ibns2.cfg`. Jeśli konwersja przerwie łączność urządzeń, wykonaj natychmiast `configure replace flash:pre-ibns2.cfg force` (nie próbuj ręcznie usuwać wygenerowanych bloków `class-map` przez `no`) i zweryfikuj odzyskane sesje przez `show authentication sessions`.'
      ],
      cliTitles: [
        'Ręcznie utworzona polityka IBNS 2.0 C3PL policy-map oraz szablon interfejsu wielokrotnego użytku',
        'Weryfikacja powiązania szablonu IBNS 2.0 C3PL i stanu sesji'
      ],
      expected:
        'Simulated evidence: `show authentication display` potwierdza aktywny tryb `new-style`, `show template interface binding all` mapuje `Gi1/0/5` do `TPL_IBNS2_CORP_PORT`, a `show access-session interface GigabitEthernet1/0/5 details` dowodzi, że `dot1x` (`Authc Success`) zastąpił `mab` (`Stopped`) dzięki priorytetowi 10 nad 20.',
      comparisonTable: {
        title: 'Porównanie architektury IBNS 1.0 (Legacy) i IBNS 2.0 (C3PL)',
        headers: ['Cecha', 'IBNS 1.0 (Legacy)', 'IBNS 2.0 (C3PL)', 'Wpływ operacyjny'],
        rows: [
          ['Wykonanie metod', 'Sekwencyjne (`order dot1x mab`)', 'Równoległe (`do-all`) lub uporządkowane (`do-until-failure`)', 'Eliminuje opóźnienie 30–60 s oczekiwania na EAPOL dla drukarek i kamer'],
          ['Ziarnistość zdarzeń', 'Ograniczona (`event fail`, `event server dead`)', 'Pełne zdarzenia C3PL (`agent-found`, `aaa-available`, `inactivity-timeout`)', 'Deterministyczne przejścia po powrocie ISE lub opóźnionym starcie suplikanta'],
          ['Konfiguracja portów', '15–25 linii CLI na każdym interfejsie', 'Scentralizowane `template` + `source-template`', 'Pojedynczy punkt edycji polityk dla całych stosów 48-portowych'],
          ['Współistnienie', 'Brak możliwości łączenia z IBNS 2.0 na jednym switchu', 'Wymaga `authentication display new-style`', 'Jednokierunkowa konwersja switcha; wymaga migawki konfiguracji do wycofania']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IOS-XE odrzuca `service-policy type control subscriber` błędem `% Invalid input` lub odmawia mieszania portów IBNS 1.0 i 2.0',
          causes: [
            'Przełącznik nadal działa w trybie wyświetlania `legacy`, w którym polityki C3PL nie mogą być przypięte do interfejsów.',
            'Starsza skopiowana konfiguracja portu pozostawiła polecenia `authentication order` kolidujące z `source-template`.'
          ],
          resolution: [
            'Sprawdź bieżący tryb przez `show authentication display`; przed zmianą zapisz `copy running-config flash:pre-ibns2.cfg`.',
            'Wdróż `authentication display new-style` (lub `authentication convert-to new-style` w oknie serwisowym) i zastąp stare polecenia portowe przez `source-template`.'
          ]
        },
        {
          symptom: 'Laptop korporacyjny przechodzi MAB szybciej niż EAP-TLS i pozostaje z ograniczonymi uprawnieniami dACL dla MAB',
          causes: [
            'W polityce C3PL pominięto `event agent-found` (`terminate mab` + `authenticate using dot1x priority 10`) lub przypisano identyczne priorytety dla `dot1x` i `mab`.',
            'Polityka MAB użyła `do-until-failure`, uniemożliwiając wywłaszczenie przez wyżej priorytetowy `dot1x`.'
          ],
          resolution: [
            'Sprawdź `show policy-map type control subscriber`, potwierdzając `dot1x priority 10` wobec `mab priority 20` oraz obecność `terminate mab` w `event agent-found`.',
            'Zweryfikuj w `show access-session interface <if> details`, że `dot1x` przechodzi w `Authc Success` po nadejściu EAPOL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst 9300 NIE MOŻE uruchamiać jednocześnie IBNS 1.0 na GigabitEthernet1/0/1 i IBNS 2.0 C3PL na GigabitEthernet1/0/2 podczas migracji etapowej?',
          a: 'IOS-XE utrzymuje jeden globalny tryb parsera menedżera sesji dla całego przełącznika (`legacy` vs `new-style`). Włączenie `authentication display new-style` lub uruchomienie `authentication convert-to new-style` przełącza globalny silnik stanów uwierzytelniania i schemat CLI na całym urządzeniu/stosie — dlatego pilotaże należy izolować na poziomie całych przełączników dostępowych, a nie pojedynczych portów.',
          difficulty: 'Senior'
        },
        {
          q: 'Przy uruchomieniu `do-all` w C3PL (`10 authenticate using dot1x priority 10` i `20 authenticate using mab priority 20`) co się dzieje, gdy MAB zakończy się sukcesem w 400 ms, a suplikant Windows wyśle EAPOL-Start dopiero po 4 sekundach?',
          a: 'MAB autoryzuje sesję wstępnie z priorytetem 20, dając dostęp przedrozruchowy lub bazowy. Cztery sekundy później przełącznik odbiera `EAPOL-Start` (`event agent-found`) albo `dot1x` kończy EAP-TLS z priorytetem 10 — a ponieważ priorytet 10 przewyższa 20 (`10 < 20`), IBNS 2.0 płynnie zamyka/zastępuje sesję MAB pełnym profilem autoryzacji 802.1X bez rozłączania łącza fizycznego.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego architekci Principal wolą wdrożyć czystą, ręcznie napisaną politykę C3PL `policy-map` + `template` zamiast polegać wyłącznie na `authentication convert-to new-style` w istniejących szafach?',
          a: '`authentication convert-to new-style` mechanicznie tłumaczy starszą składnię na rozbudowane nazwy wygenerowane automatycznie (`DOT1X_MAB_POLICY_AUTO_1`), zachowując często dawne oczekiwanie sekwencyjne bez ręcznej refaktoryzacji. Ręczne przygotowanie standardowej `policy-map` C3PL i `source-template` daje deterministyczną obsługę zdarzeń, równoległe `do-all` oraz spójny audyt we wszystkich lokalizacjach.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica zachowania między oceną akcji `match-first` i `match-all` wewnątrz bloku `event` w `policy-map type control subscriber`?',
          a: '`match-all` ocenia każdy blok `class` w danym zdarzeniu, którego warunek został spełniony (umożliwiając wykonanie wielu niezależnych akcji), natomiast `match-first` przerywa ewaluację natychmiast po pierwszym dopasowaniu `class` — co czyni `match-first` obowiązkowym w `event authentication-failure`, aby dopasowanie `AAA_DOWN` Critical Auth nie przeszło dalej do akcji `DOT1X_FAILED` MAB lub Guest VLAN.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konwersja sekwencyjnego IBNS 1.0 na równoległy szablon IBNS 2.0 C3PL',
        objectives: [
          'Wykonać kopię zapasową przed zmianą (`flash:pre-ibns2.cfg`) i zweryfikować `authentication display new-style`.',
          'Wdrożyć C3PL `policy-map` z `dot1x priority 10` + `mab priority 20` oraz wywłaszczeniem `event agent-found` przez `source-template`.'
        ],
        steps: [
          'Zapisz `copy running-config flash:pre-ibns2.cfg` na laboratoryjnym Catalyst 9300 i sprawdź `show authentication display`.',
          'Skonfiguruj obiekty `class-map type control subscriber` (`DOT1X_FAILED` i `AAA_DOWN_ALL`) oraz przypnij `IBNS2_CORP_POLICY` wewnątrz `template TPL_IBNS2_CORP_PORT`.',
          'Podłącz ciche urządzenie testowe MAB i potwierdź autoryzację poniżej 2 sekund bez 30-sekundowego timeoutu EAPOL.',
          'Wyzwól suplikanta EAPOL na tym samym porcie i potwierdź w `show access-session`, że `mab` przeszedł w `Stopped`, a `dot1x` w `Authc Success`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. ibns2-host-modes-single-multi-auth
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-host-modes-single-multi-auth',
    {
      title: 'Режими хостів IBNS 2.0: Single-Host, Multi-Auth, Multi-Domain та Multi-Host',
      designBrief:
        'Обирайте та посилюйте параметри IOS-XE `access-session host-mode` і дії `authentication violation` для одномісних портів, ланцюжків VoIP+ПК, док-станцій та віртуалізованих робочих станцій — запобігаючи обходу безпеки в Multi-Host та інцидентам err-disable через док-станції.',
      overview:
        'Помилковий вибір `access-session host-mode` на порту доступу Catalyst або ламає легітимне обладнання (док-станції USB-C зі зміною MAC-адреси протягом дня, IP-телефони з підключеним ПК чи тонкі гіпервізори), або мовчки відкриває прогалину в безпеці, коли неавторизований комутатор вільно пропускає трафік за одним автентифікованим принтером. IOS-XE підтримує чотири окремі режими хостів — `single-host`, `multi-host`, `multi-domain` і `multi-auth` — кожен із яких по-різному веде слоти сесій Data та Voice у Session Manager і програмує апаратні привʼязки MAC-до-VLAN/dACL в ASIC UADP. Поєднання правильного режиму з `authentication violation replace` або `restrict` усуває зайві інциденти вимкнення портів без втрати індивідуальної відповідальності кожного MAC.',
      keyConcepts: [
        {
          term: 'Режим `single-host` (суворо 1 MAC лише в домені Data)',
          detail:
            'Допускає строго одну автентифіковану MAC-адресу в домені DATA і нуль сесій у домені VOICE. Ідеальний для настінних камер, зчитувачів перепусток чи контролерів переговорних без каскадування. Будь-який другий MAC негайно запускає налаштовану дію `authentication violation`.'
        },
        {
          term: 'Режим `multi-host` (антипатерн безпеки для загального доступу)',
          detail:
            'Автентифікує ЛИШЕ першу MAC-адресу, щоб відкрити весь порт комутатора; кожна наступна MAC-адреса з некерованого міні-комутатора або хаба пропускається без жодного запиту 802.1X/MAB! Прийнятний лише для старих тестових стендів за автентифікованим мостом — ніколи для корпоративних офісів.'
        },
        {
          term: 'Режим `multi-domain` (1 Voice MAC + 1 Data MAC)',
          detail:
            'Дозволяє рівно ОДИН MAC у домені VOICE (`switchport voice vlan` + `device-traffic-class=voice` від ISE) та ОДИН MAC у домені DATA (`switchport access vlan`), кожен із власними `dACL` і `SGT`. Другий ПК через некерований хаб викликає порушення без переривання роботи телефону.'
        },
        {
          term: 'Режим `multi-auth` (1 Voice MAC + N автентифікованих Data MAC)',
          detail:
            'Вимагає, щоб кожен окремий Data MAC (і опційний Voice MAC) незалежно автентифікувався в ISE зі власним записом сесії, `dACL` і `SGT` (за умови спільного Data VLAN на порт!). Необхідний для KVM/гіпервізорів, док-станцій USB-C з двома NIC або багатопристроєвих інженерних стендів.'
        },
        {
          term: 'Дії `authentication violation` (`shutdown` проти `restrict`, `protect`, `replace`)',
          detail:
            '`shutdown` переводить у err-disable весь фізичний порт (вимикаючи й невинний IP-телефон!); `restrict` відкидає неавторизовані кадри й логує/надсилає trap без зупинки дозволеної сесії; `protect` відкидає мовчки без syslog/SNMP; `replace` видаляє стару Data-сесію й пускає новий MAC — вирішуючи проблему зміни док-станцій USB-C та hot-desk!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: усередині IOS-XE Session Manager параметр `host-mode` визначає ліміт паралельних сесій на домен (`DATA` проти `VOICE`) і те, як апаратні записи MAC port-security у UADP звʼязуються з динамічними `EPM` ACL. У `multi-domain` комутатор виділяє два логічні слоти доменів (`DATA` макс. 1, `VOICE` макс. 1); у `multi-auth` домен `DATA` динамічно розширюється до ліміту MAC на порт (наприклад, 8–100+ MAC) зі збереженням індивідуального `dACL` для кожного MAC, якщо всі Data MAC потрапляють в ОДИН І ТОЙ САМИЙ Data VLAN.',
        'Передумови: інвентаризуйте топології робочих місць у кожній шафі перед призначенням режимів: перевірте використання док-станцій USB-C із вимкненим MAC pass-through, каскадування ПК за IP-телефонами та переконайтеся, що всі Data-пристрої на одному порту `multi-auth` авторизуються в однаковий VLAN.',
        'Обмеження платформи: в ASIC UADP на Catalyst 9200/9300 кожен MAC у режимі `multi-auth` на одному порту створює власний апаратний фільтр MAC + ACE у TCAM для `dACL`; висока кількість MAC у `multi-auth` на 48 портах може вичерпати Security ACL TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`). Крім того, `multi-auth` не може помістити два одночасні Data MAC на *одному* порту у *два різні* Data VLAN — конфліктне динамічне призначення VLAN відхиляє другий MAC.',
        'Попередження про операційний ризик: застосування `authentication violation shutdown` на офісних портах `multi-domain` означає, що підключення неавторизованого ноутбука чи дешевого хаба за настільним телефоном вимикає весь фізичний порт, обриваючи активні екстрені виклики VoIP! Гірше того, налаштування `multi-host` як «швидкого фіксу» для доків непомітно відключає NAC для всього за таким портом.',
        'Детермінований відкат: якщо `multi-domain` + `violation shutdown` провокує масові звернення на hot-desk поверхах, змініть `template` порту на `access-session host-mode multi-domain` з `authentication violation replace` (або `multi-auth` + `violation restrict` для стендів із кількома NIC) та очистіть вимкнені порти через `errdisable recovery cause security-violation`.'
      ],
      cliTitles: [
        'Hot-Desk порт Multi-Domain (`violation replace`) проти інженерного порту Multi-Auth',
        'Перевірка слотів Multi-Domain / Multi-Auth та лічильників порушень'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/12 details` показує дві незалежні сесії, що співіснують під `Oper host mode: multi-domain` — одну в `Domain: VOICE` (`device-traffic-class=voice`) та одну в `Domain: DATA` з окремим `ACS ACL` (`xACSACLx-IP-CORP_USER_ACCESS-65f1a204`).',
      comparisonTable: {
        title: 'Порівняння режимів хостів IBNS 2.0 та політик порушень',
        headers: ['Режим хоста', 'Макс. Data MAC', 'Макс. Voice MAC', 'Основний сценарій і прихований ризик'],
        rows: [
          ['`single-host`', '1', '0', 'Фіксовані IoT/камери; відмова при підключенні телефону або 2-го NIC'],
          ['`multi-host`', 'Без ліміту (1-й відкриває всім)', '0 (якщо без voice VLAN)', 'Високий ризик безпеки: неавтентифіковані хости працюють вільно за 1-м MAC'],
          ['`multi-domain`', '1', '1', 'Стандартний стіл IP-телефон + ПК; поєднуйте з `violation replace` для доків USB-C'],
          ['`multi-auth`', 'N (кожен має автентифікуватись)', '1', 'Док-станції/гіпервізори/стенди; усі Data MAC на порту МУСЯТЬ мати один Data VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач відключає Ноутбук A від док-станції USB-C і підключає Ноутбук B; Ноутбук B не отримує доступу, а комутатор логує `%AUTHMGR-5-SECURITY_VIOLATION`',
          causes: [
            'На порту задано `multi-domain` зі стандартним `authentication violation shutdown` або `restrict`, поки сесія Ноутбука A ще не застаріла.',
            'Док-станція USB-C короткочасно передає власний Ethernet MAC до активації MAC pass-through в BIOS/ОС, вичерпуючи єдиний слот Data MAC.'
          ],
          resolution: [
            'Перевірте `show access-session interface <if> details`, чи старий Data MAC або MAC док-станції досі займає слот Data.',
            'Налаштуйте `authentication violation replace` на hot-desk портах `multi-domain` (або `multi-auth`, якщо док і ноутбук одночасно шлють різні MAC).'
          ]
        },
        {
          symptom: 'Друга авторизована VM або пристрій на порту `multi-auth` відхиляється з `%EPM-3-POLICY_CONFLICT` чи помилкою невідповідності VLAN',
          causes: [
            'ISE повернув інший `Tunnel-Private-Group-ID` (наприклад, VLAN 30) для другого Data MAC, тоді як перший Data MAC уже закріпив домен Data порту за VLAN 20.',
            'IOS-XE не може призначити два різні нетеговані Data VLAN одночасно на одному порту доступу.'
          ],
          resolution: [
            'Перевірте профілі авторизації ISE, повернені для обох MAC, у `show access-session interface <if> details`.',
            'Тримайте всі Data MAC на порту `multi-auth` в одному Data VLAN і диференціюйте доступ виключно через індивідуальні `dACL` чи `SGT`, або рознесіть пристрої по різних портах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco вважає `access-session host-mode multi-host` корпоративною вразливістю безпеки на загальних користувацьких портах доступу?',
          a: 'У режимі `multi-host` щойно найперша MAC-адреса успішно проходить автентифікацію, комутатор відкриває весь порт і пересилає кадри від кожної наступної MAC-адреси, підключеної через некерований хаб або комутатор, без перевірки RADIUS, профілювання чи індивідуальних dACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Док-станція з двома NIC + ноутбук одночасно показують дві MAC-адреси (`dock-MAC` під час PXE/передзавантаження та `pass-through-MAC` після старту Windows). Чому `multi-domain` + `violation replace` усе одно програє режиму `multi-auth`?',
          a: 'Якщо док-станція продовжує надсилати LLDP/keepalive із `dock-MAC` навіть після підняття `pass-through-MAC`, `violation replace` спричиняє безперервний пінг-понг сесій між двома MAC на кожному кадрі! Натомість `multi-auth` незалежно автентифікує обидва MAC без розриву жодної сесії за умови призначення однакового Data VLAN із боку ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому два Data MAC на одному порту `multi-auth` НЕ МОЖУТЬ отримати два різні динамічні Data VLAN від Cisco ISE?',
          a: 'Нетегований порт доступу IEEE 802.1X привʼязує свою таблицю комутації вхідного/вихідного нетегованого трафіку до єдиного Data VLAN (`switchport access vlan`). Хоча IOS-XE застосовує індивідуальні апаратні фільтри `dACL` та `SGT` окремо для кожної сесії `multi-auth`, призначення VLAN діє на межі всього домену порту — тому конфліктні динамічні VLAN не проходять застосування політики.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте `authentication violation restrict`, `protect` та `shutdown`, коли неавторизований другий MAC зʼявляється на офісному порту `multi-domain` із VoIP.',
          a: '`shutdown` переводить у err-disable увесь фізичний інтерфейс, миттєво обриваючи активний телефонний дзвінок; `protect` тихо відкидає неавторизований MAC без syslog або SNMP trap (осліплюючи SOC/NetOps); `restrict` відкидає лише кадри неавторизованого MAC, залишаючи дозволені телефон/ПК у роботі та генеруючи сповіщення syslog/SNMP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка розділення доменів Multi-Domain і порівняння Violation Replace та Multi-Auth',
        objectives: [
          'Перевірити незалежне застосування політик для сесій VOICE та DATA в режимі `multi-domain`.',
          'Порівняти поведінку `violation restrict` і `violation replace` при швидкій зміні MAC ноутбука.'
        ],
        steps: [
          'Застосуйте `TPL_DESK_MULTIDOMAIN` (`multi-domain` + `violation replace`) на `Gi1/0/12` та автентифікуйте імітований MAC телефону (Voice) і Ноутбук 1 (Data).',
          'Замініть Ноутбук 1 на Ноутбук 2 без відключення телефону; перевірте в `show access-session interface Gi1/0/12 details`, що телефон залишився `Authorized`, а Ноутбук 2 чисто замінив Ноутбук 1.',
          'Переведіть порт у `multi-auth` із `violation restrict` і зафіксуйте одночасну авторизацію двох Data MAC з різними політиками `dACL`.'
        ]
      }
    },
    {
      title: 'Tryby hostów IBNS 2.0: Single-Host, Multi-Auth, Multi-Domain i Multi-Host',
      designBrief:
        'Dobieraj i zabezpieczaj ustawienia IOS-XE `access-session host-mode` oraz akcje `authentication violation` na portach pojedynczych, stanowiskach VoIP+PC, stacjach dokujących i stacjach zwirtualizowanych — eliminując obejścia typu Multi-Host oraz awarie err-disable spowodowane dokami.',
      overview:
        'Wybór niewłaściwego `access-session host-mode` na porcie dostępowym Catalyst albo blokuje legalny sprzęt korporacyjny (stacje dokujące USB-C zmieniające adres MAC w ciągu dnia, telefony IP z podpiętym laptopem czy lekkie hypervisory), albo po cichu tworzy lukę bezpieczeństwa, w której nieautoryzowany switch przechodzi bez uwierzytelniania za jedną autoryzowaną drukarką. IOS-XE egzekwuje cztery odmienne tryby hosta — `single-host`, `multi-host`, `multi-domain` i `multi-auth` — z których każdy inaczej zarządza slotami sesji Data oraz Voice w Session Manager i programuje sprzętowe powiązania MAC-do-VLAN/dACL w układach UADP ASIC. Połączenie właściwego trybu z `authentication violation replace` lub `restrict` ogranicza zbędne zgłoszenia zablokowanych portów przy zachowaniu rozliczalności per MAC.',
      keyConcepts: [
        {
          term: 'Tryb `single-host` (ściśle 1 MAC wyłącznie w domenie Data)',
          detail:
            'Zezwala na dokładnie jeden uwierzytelniony adres MAC w domenie DATA i zero sesji w domenie VOICE. Idealny dla naściennych kamer, czytników kart dostępu lub kontrolerów AV bez dalszego łańcuchowania. Każdy drugi MAC natychmiast wyzwala skonfigurowaną akcję `authentication violation`.'
        },
        {
          term: 'Tryb `multi-host` (antywzorzec bezpieczeństwa dla dostępu ogólnego)',
          detail:
            'Uwierzytelnia WYŁĄCZNIE pierwszy adres MAC w celu otwarcia całego portu przełącznika; każdy kolejny adres MAC podpięty przez niezarządzalny mini-switch lub hub przesyła ruch bez żadnego wyzwania 802.1X/MAB! Akceptowalny wyłącznie w prostych laboratoriach za uwierzytelnionym mostem — nigdy w biurach.'
        },
        {
          term: 'Tryb `multi-domain` (1 Voice MAC + 1 Data MAC)',
          detail:
            'Dopuszcza ściśle JEDEN MAC w domenie VOICE (`switchport voice vlan` + `device-traffic-class=voice` z ISE) oraz JEDEN MAC w domenie DATA (`switchport access vlan`), każdy z własnym `dACL` i `SGT`. Drugi komputer wpięty przez niezarządzalny switch wywołuje naruszenie bez przerywania działania telefonu.'
        },
        {
          term: 'Tryb `multi-auth` (1 Voice MAC + N uwierzytelnionych Data MAC)',
          detail:
            'Wymaga, aby każdy pojedynczy Data MAC (oraz opcjonalny Voice MAC) przeszedł niezależne uwierzytelnienie w ISE z osobnym rekordem sesji, `dACL` i `SGT` (pod warunkiem wspólnego Data VLAN na porcie!). Niezbędny dla stacji KVM/hypervisorów, doków USB-C z dwoma NIC lub stanowisk wielourządzeniowych.'
        },
        {
          term: 'Akcje `authentication violation` (`shutdown` vs `restrict` vs `protect` vs `replace`)',
          detail:
            '`shutdown` wprowadza cały port fizyczny w err-disable (odcinając też niewinny telefon IP!); `restrict` odrzuca ramki nieautoryzowanego MAC i loguje/wysyła trap bez zrywania autoryzowanej sesji; `protect` odrzuca po cichu bez syslog/SNMP; `replace` usuwa starą sesję Data i wpuszcza nowy MAC — rozwiązując wymiany doków USB-C i hot-desking!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w IOS-XE Session Manager parametr `host-mode` definiuje maksymalną liczbę równoczesnych sesji na domenę (`DATA` vs `VOICE`) oraz sposób wiązania sprzętowych wpisów port-security MAC w UADP z dynamicznymi listami `EPM` ACL. W `multi-domain` przełącznik tworzy dwa logiczne sloty domen (`DATA` maks. 1, `VOICE` maks. 1); w `multi-auth` domena `DATA` skaluje się dynamicznie do limitu MAC portu (np. 8–100+ MAC) z indywidualnym egzekwowaniem `dACL` per MAC, pod warunkiem że wszystkie Data MAC trafiają do TEGO SAMEGO Data VLAN.',
        'Warunki wstępne: zinwentaryzuj topologie stanowisk przed przypisaniem trybów: sprawdź, czy biurka używają doków USB-C z wyłączonym MAC pass-through, czy telefony VoIP łączą komputery szeregowo oraz czy wszystkie punkty Data na porcie `multi-auth` są autoryzowane do jednego VLAN.',
        'Ograniczenia platformy: w układach Catalyst 9200/9300 UADP każdy MAC w `multi-auth` współdzielący jeden port instaluje własny filtr sprzętowy MAC oraz reguły ACE dla `dACL` w TCAM; duża liczba MAC na `multi-auth` w 48 portach może wyczerpać pamięć Security ACL TCAM (`show platform hardware fed switch active fwd-asic resource tcam utilization`). Ponadto `multi-auth` nie może umieścić dwóch równoczesnych Data MAC na *tym samym* porcie w *dwóch różnych* Data VLAN — konflikt dynamicznego VLAN odrzuca drugi MAC.',
        'Ostrzeżenie o ryzyku operacyjnym: użycie `authentication violation shutdown` na biurkowych portach `multi-domain` oznacza, że podpięcie obcego laptopa lub taniego switcha za telefonem natychmiast wyłącza cały port fizyczny i przerywa połączenia alarmowe VoIP! Jeszcze gorzej — ustawienie `multi-host` jako „szybkiej poprawki” dla stacji dokujących po cichu wyłącza NAC dla wszystkiego za portem.',
        'Deterministyczny rollback: jeśli `multi-domain` + `violation shutdown` generuje falę zgłoszeń na piętrach hot-desk, przełącz `template` portu na `access-session host-mode multi-domain` z `authentication violation replace` (albo `multi-auth` + `violation restrict` dla stanowisk wielokartowych) i odblokuj istniejące porty err-disable poprzez `errdisable recovery cause security-violation`.'
      ],
      cliTitles: [
        'Stanowisko Hot-Desk Multi-Domain (`violation replace`) vs port inżynierski Multi-Auth',
        'Weryfikacja slotów Multi-Domain / Multi-Auth oraz liczników naruszeń'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/12 details` wykazuje dwie niezależne sesje współistniejące w `Oper host mode: multi-domain` — jedną w `Domain: VOICE` (`device-traffic-class=voice`) i jedną w `Domain: DATA` z osobną `ACS ACL` (`xACSACLx-IP-CORP_USER_ACCESS-65f1a204`).',
      comparisonTable: {
        title: 'Porównanie trybów hostów IBNS 2.0 i polityk naruszeń',
        headers: ['Tryb hosta', 'Maks. Data MAC', 'Maks. Voice MAC', 'Główne zastosowanie i ukryte ryzyko'],
        rows: [
          ['`single-host`', '1', '0', 'Stałe urządzenia IoT/kamery; zawodzi przy podpięciu telefonu lub 2. NIC'],
          ['`multi-host`', 'Bez limitu (1. otwiera cały port)', '0 (bez voice VLAN)', 'Wysokie ryzyko: nieautoryzowane punkty działają swobodnie za 1. MAC'],
          ['`multi-domain`', '1', '1', 'Standardowy telefon IP + PC; łącz z `violation replace` dla doków USB-C'],
          ['`multi-auth`', 'N (każdy wymaga uwierzytelnienia)', '1', 'Stacje dokujące/hypervisory/laboratoria; wszystkie Data MAC MUSZĄ dzielić jeden Data VLAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik odpina Laptop A od doku USB-C i wpina Laptop B; Laptop B nie otrzymuje dostępu, a przełącznik loguje `%AUTHMGR-5-SECURITY_VIOLATION`',
          causes: [
            'Port ma `multi-domain` oraz domyślne `authentication violation shutdown` lub `restrict`, gdy sesja Laptopa A jeszcze nie wygasła.',
            'Dok USB-C rozgłasza krótko własny MAC Ethernet przed aktywacją MAC pass-through przez BIOS/OS, zajmując 1-MAC slot Data.'
          ],
          resolution: [
            'Sprawdź `show access-session interface <if> details`, czy stary MAC Data lub MAC doku wciąż zajmuje slot Data.',
            'Skonfiguruj `authentication violation replace` na biurkach `multi-domain` hot-desk (albo `multi-auth`, jeśli dok i laptop równolegle wysyłają osobne MAC).'
          ]
        },
        {
          symptom: 'Druga autoryzowana maszyna VM lub urządzenie na porcie `multi-auth` jest odrzucane z `%EPM-3-POLICY_CONFLICT` lub niezgodnością VLAN',
          causes: [
            'ISE zwrócił inny `Tunnel-Private-Group-ID` (np. VLAN 30) dla drugiego Data MAC, podczas gdy pierwszy Data MAC zablokował domenę Data portu na VLAN 20.',
            'IOS-XE nie potrafi przypisać dwóch różnych nietagowanych VLAN Data równocześnie na pojedynczym porcie dostępowym.'
          ],
          resolution: [
            'Zweryfikuj profile autoryzacji ISE zwrócone dla obu adresów MAC w `show access-session interface <if> details`.',
            'Utrzymuj wszystkie Data MAC na porcie `multi-auth` w tym samym Data VLAN, różnicując uprawnienia wyłącznie przez per-MAC `dACL` lub `SGT`, albo rozdziel urządzenia na osobne porty.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco uznaje `access-session host-mode multi-host` za korporacyjną lukę bezpieczeństwa na zwykłych portach dostępowych?',
          a: 'W trybie `multi-host` po pomyślnym uwierzytelnieniu pierwszego adresu MAC przełącznik otwiera cały port i przepuszcza ramki każdego kolejnego adresu MAC wpiętego przez niezarządzalny hub lub switch bez uwierzytelniania RADIUS, profilowania czy per-hostowych reguł dACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Dok z dwoma kartami NIC i laptop ujawniają jednocześnie dwa adresy MAC (`dock-MAC` w pre-boot/PXE oraz `pass-through-MAC` po starcie Windows). Dlaczego `multi-domain` + `violation replace` wciąż wypada gorzej niż `multi-auth`?',
          a: 'Jeśli dok nadal wysyła ramki LLDP/keepalive z `dock-MAC` nawet po pojawieniu się `pass-through-MAC`, `violation replace` powoduje ciągłe przepychanie i resetowanie sesji między oboma MAC przy każdej ramce! `multi-auth` uwierzytelnia oba adresy MAC niezależnie bez zrywania żadnej sesji, o ile ISE przypisze oba do tego samego Data VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dwa Data MAC na tym samym porcie `multi-auth` NIE MOGĄ otrzymać dwóch różnych dynamicznych Data VLAN z Cisco ISE?',
          a: 'Nietagowany port dostępowy IEEE 802.1X wiąże swoją natywną tablicę przekazywania wejścia/wyjścia z pojedynczym Data VLAN (`switchport access vlan`). Choć IOS-XE aplikuje sprzętowe filtry `dACL` i `SGT` niezależnie dla każdej sesji `multi-auth`, przypisanie VLAN działa na granicy portu/domeny — dlatego sprzeczne dynamiczne VLAN kończą się błędem egzekwowania polityki.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj `authentication violation restrict`, `protect` oraz `shutdown`, gdy nieautoryzowany drugi MAC pojawi się na biurkowym porcie VoIP w trybie `multi-domain`.',
          a: '`shutdown` wyłącza cały interfejs fizyczny w err-disable, przerywając natychmiast trwające połączenie telefonu stacjonarnego; `protect` po cichu odrzuca nieautoryzowany MAC bez wpisu syslog czy pułapki SNMP (oślepiając SOC/NetOps); `restrict` blokuje wyłącznie ramki nieautoryzowanego MAC, pozostawiając działający telefon i PC oraz generując alarmy syslog/SNMP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja separacji domen Multi-Domain i porównanie Violation Replace z Multi-Auth',
        objectives: [
          'Zweryfikować niezależne egzekwowanie sesji VOICE i DATA w trybie `multi-domain`.',
          'Porównać zachowanie `violation restrict` oraz `violation replace` przy szybkiej podmianie MAC laptopa.'
        ],
        steps: [
          'Zastosuj `TPL_DESK_MULTIDOMAIN` (`multi-domain` + `violation replace`) na `Gi1/0/12` i uwierzytelnij symulowany MAC telefonu (Voice) oraz Laptop 1 (Data).',
          'Podmień Laptop 1 na Laptop 2 bez odłączania telefonu; sprawdź `show access-session interface Gi1/0/12 details`, aby potwierdzić, że telefon pozostał `Authorized`, a Laptop 2 płynnie zastąpił Laptop 1.',
          'Przełącz port na `multi-auth` z `violation restrict` i zaobserwuj dwa równoczesne Data MAC autoryzowane niezależnie z odrębnymi politykami `dACL`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. ibns2-deployment-monitor-lowimpact-closed
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-deployment-monitor-lowimpact-closed',
    {
      title: 'Поетапне впровадження NAC: Monitor Mode, Low-Impact Pre-Auth ACL і перехід у Closed Mode',
      designBrief:
        'Виконайте безперебійний корпоративний перехід на NAC на наявних комутаторах Catalyst за допомогою телеметрії Monitor Mode, перед-автентифікаційних ACL Low-Impact Mode (DHCP/DNS/PXE/GPO без горизонтального переміщення) та кількісних критеріїв переходу в Closed Mode.',
      overview:
        'Миттєве ввімкнення `access-session closed` на кампусі з 5,000 портів у перший же день практично гарантує масштабну аварію: непрофільовані зчитувачі перепусток, помилкові суппліканти Windows GPO та завантаження BIOS PXE мовчки відпадають ще до того, як команда дізнається про їх існування. Триетапна методологія Cisco IBNS 2.0 — **Monitor Mode** -> **Low-Impact Mode** -> **Closed Mode** — дозволяє спершу зібрати 100% живої видимості кінцевих точок, потім запровадити гігієну перед-автентифікаційного ACL (`ip access-group ACL_PREAUTH in` + `access-session closed`), щоб критичні протоколи старту (DHCP, DNS, ARP/NDP, TFTP/PXE, AD GPO) працювали до автентифікації при блокуванні бічного SMB/RDP, і зрештою перейти в суворий Closed Mode після досягнення порогів готовності.',
      keyConcepts: [
        {
          term: 'Monitor Mode (фаза телеметрії без примусового блокування)',
          detail:
            'Не містить `access-session closed` (залишаючи відкритий доступ), одночасно запускаючи `dot1x` + `mab` через C3PL. Навіть при збої автентифікації порт пропускає трафік (`Open Access`), а ISE Live Logs та `show access-session` фіксують кожен MAC, можливості суппліканта та збіги політик без жодного впливу на користувачів.'
        },
        {
          term: 'Low-Impact Mode (`access-session closed` + `ip access-group ACL_PREAUTH in`)',
          detail:
            'Переводить порт у `access-session closed`, АЛЕ привʼязує статичний вхідний ACL інтерфейсу (`ACL_PREAUTH`), що дозволяє лише DHCP (`UDP 67/68`), DNS (`UDP/TCP 53`), PXE/TFTP та AD/GPO/SCCM до автентифікації. Щойно ISE авторизує пристрій, повернутий `dACL` динамічно перекриває `ACL_PREAUTH`, відкриваючи повний рольовий доступ!'
        },
        {
          term: 'Механіка заміни Pre-Auth ACL через ISE dACL (критична пастка!)',
          detail:
            'У Low-Impact Mode ISE ОБОВʼЯЗКОВО має повертати `dACL` (навіть `PERMIT_ALL` під час перехідного етапу) у відповіді `Access-Accept`; інакше, якщо ISE поверне лише `PermitAccess` БЕЗ `dACL`, статичний `ip access-group ACL_PREAUTH in` залишиться активним на порту і назавжди заблокує автентифікований ПК у межах самого лише DHCP/DNS!'
        },
        {
          term: 'Closed Mode (повне блокування до автентифікації за Zero-Trust)',
          detail:
            'Налаштовує `access-session closed` БЕЗ жодного дозвільного `ip access-group` на інтерфейсі. До отримання `Access-Accept` від ISE апаратна частина комутатора відкидає всі IP/ARP/DHCP/широкомовні кадри, крім `EAPOL`, `CDP`, `LLDP` і `STP`, повністю усуваючи підміну трафіку до автентифікації та DHCP starvation.'
        },
        {
          term: 'Кількісні критерії переходу (Monitor -> Low-Impact -> Closed)',
          detail:
            'Ніколи не переводьте шафу лише за календарними датами. Порогові критерії: `>= 99.5%` активних портів чітко класифіковано в ISE Live Logs, `0` невідомих критичних серверів/принтерів/СКУД, перевірене розгортання `ip helper-address` і GPO 802.1X на доменних ПК та відпрацьований відкат Critical Auth.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: розуміння того, як UADP поєднує статичні ACL інтерфейсу з динамічними `dACL` підсистеми EPM, є ключем до Low-Impact Mode. Коли `access-session closed` увімкнено разом із `ip access-group ACL_PREAUTH in`, `EPM` застосовує `ACL_PREAUTH` до неавторизованих сесій, а при `Access-Accept` із `ACS:CiscoSecure-Defined-ACL` IOS-XE компілює апаратний ACL сесії, що перекриває пре-авт ACL для цього авторизованого MAC/IP. Без явного `dACL` від ISE статичний `ACL_PREAUTH` продовжує різати трафік користувача після успішної автентифікації.',
        'Передумови: перед входом у Low-Impact Mode зберіть щонайменше 14–30 днів телеметрії Monitor Mode через змінні та вихідні цикли, явно перевірте сервери PXE-образів, сервери провізіонування TFTP/HTTPS для VoIP і розгортання GPO машинної автентифікації Windows (`EAP-TLS`/`TEAP`).',
        'Обмеження платформи: Low-Impact Mode створює додатковий статичний ACL інтерфейсу плюс по-сесійні привʼязки `dACL` у Security ACL TCAM на UADP. На щільно заселених Catalyst 9200 (ліміт ~`1.5K–3K` Security ACL ACE) або Catalyst 9300 (~`5K–18K` залежно від `sdm prefer`) утримання `ACL_PREAUTH` стислим (`<= 10` ACE) запобігає вичерпанню TCAM до моменту, коли Closed Mode прибере `ACL_PREAUTH`.',
        'Попередження про операційний ризик: увімкнення `access-session closed` на порту *до* перевірки, чи залежить PXE-розгортання образів або тонкий клієнт без 802.1X від пре-авт DHCP, назавжди ламає автоматичну переінсталяцію ОС у Closed Mode (адже DHCP блокується до завершення MAB — і якщо BIOS PXE шле DHCP до стабілізації лінку або повільного MAB, PXE випадає за таймаутом). Тримайте стенди заливки образів у Low-Impact Mode або на виділеному MAB.',
        'Детермінований відкат: тримайте в конфігурації три заздалегідь підготовлені шаблони (`TPL_MONITOR`, `TPL_LOW_IMPACT`, `TPL_CLOSED`); якщо Closed або Low-Impact Mode порушить роботу несподіваного обладнання в шафі, перемкніть проблемний діапазон портів на `source-template TPL_MONITOR` (або тимчасово задайте `no access-session closed` в активному шаблоні), миттєво відновивши звʼязок зі збереженням журналів ISE.'
      ],
      cliTitles: [
        'Поетапні шаблони Monitor, Low-Impact (`ACL_PREAUTH`) і Closed Mode',
        'Аудит відкритого/закритого стану портів, перекриття EPM dACL та впливу на TCAM'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/10 details` підтверджує завантаження `xACSACLx-IP-PERMIT_CORP_DEFAULT-66a109c1` з ISE, а `show ip access-lists interface GigabitEthernet1/0/10` доводить, що користувацький EPM dACL перекрив `ACL_PREAUTH_LOW_IMPACT` для автентифікованого хоста `10.10.10.42`.',
      comparisonTable: {
        title: 'Режими впровадження IBNS 2.0: безпека проти радіуса операційного ризику',
        headers: ['Фаза / Режим', 'Стан порту IOS-XE', 'Дозволений трафік до авт.', 'Головна пастка'],
        rows: [
          ['Фаза 1: Monitor Mode', 'Без `access-session closed`', '100% відкритий навіть при Auth Fail', 'Нульове блокування; зловмисник обходить NAC, якщо залишити назавжди'],
          ['Фаза 2: Low-Impact Mode', '`access-session closed` + `ip access-group`', 'Лише DHCP, DNS, PXE, AD за `ACL_PREAUTH`', 'ISE ПОВИНЕН повернути `dACL` при Permit, інакше ПК застрягне в `ACL_PREAUTH`'],
          ['Фаза 3: Closed Mode', 'Лише `access-session closed`', 'Лише EAPOL, CDP, LLDP, STP', 'Непрофільований IoT або повільні MAB PXE-завантаження падають до автентифікації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після переходу в Low-Impact Mode ноутбуки успішно автентифікуються (`Status: Authorized` в ISE Live Logs), але користувачі все одно не бачать веб-застосунків та інтернету',
          causes: [
            'Профіль авторизації ISE повернув `PermitAccess` без завантажуваного ACL (`dACL`), через що статичний `ACL_PREAUTH_LOW_IMPACT` комутатора продовжує блокувати весь трафік крім DHCP/DNS.',
            'Або ISE повернув `dACL` із синтаксисом, відхиленим IOS-XE (`%EPM-3-DACL_ERR`).'
          ],
          resolution: [
            'Перевірте `show access-session interface <if> details`, чи зʼявився запис `ACS ACL` у розділі `Server Policies`.',
            'Переконайтеся, що кожен профіль авторизації ISE, який використовується в Low-Impact Mode, явно передає `dACL` (наприклад, `PERMIT_CORP_USERS` або `PERMIT_ANY_MONITOR`), щоб EPM перекрив `ACL_PREAUTH`.'
          ]
        },
        {
          symptom: 'Порти в Monitor Mode не фіксують MAC-адреси тихих принтерів у ISE Live Logs',
          causes: [
            'Політика порту запускає `authentication event` без паралельного `mab` у `event session-started`, або принтер не надіслав жодного пакета після підняття лінку.',
            'Відсутній облік RADIUS accounting або `device-tracking` на комутаторі, що приховує видимість MAC.'
          ],
          resolution: [
            'Перевірте в `show policy-map type control subscriber`, чи запускаються `10 authenticate using dot1x priority 10` + `20 authenticate using mab priority 20` паралельно.',
            'Увімкніть `device-tracking` та переконайтеся, що `mab` стартує при пробі ARP/DHCP/лінку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому успішно автентифіковані пристрої (`Status: Authorized`) раптово втрачають увесь трафік застосунків, окрім DHCP і DNS, коли архітектор вмикає Low-Impact Mode?',
          a: 'У Low-Impact Mode на порту висить статичний `ip access-group ACL_PREAUTH in`, що обмежує трафік лише до DHCP/DNS. Якщо профіль авторизації ISE повертає тільки `Access-Accept` (`PermitAccess`) без явного `dACL` (`CiscoSecure-Defined-ACL`), підсистема EPM в IOS-XE залишає активним обмежувальний статичний ACL інтерфейсу — замикаючи авторизованих користувачів усередині пре-авт правил.',
          difficulty: 'Senior'
        },
        {
          q: 'Як обґрунтувати залишення портів стенду заливки образів (imaging bench) у Low-Impact Mode навіть після переходу решти підприємства на суворий Closed Mode?',
          a: 'Автоматичне мережеве завантаження PXE відбувається у прошивці мережевої карти (`UNDI`) без суппліканта 802.1X і часто зриває `DHCP Discover` менш ніж за 4 секунди, якщо ініціалізація лінку та обмін MAB RADIUS накладаються. Вузький Low-Impact `ACL_PREAUTH`, який дозволяє лише DHCP + IP серверів TFTP/PXE, дає PXE стабільно стартувати при повному блокуванні бічного трафіку.',
          difficulty: 'Principal'
        },
        {
          q: 'Які конкретні критерії телеметрії мають бути виконані перед переведенням кампусної будівлі з Monitor Mode у Low-Impact або Closed Mode?',
          a: 'Вимагайте `>= 99.5%` активних MAC-адрес із чистою класифікацією в ISE (нуль невідомої критичної інфраструктури на кшталт СКУД, HVAC чи принтерів), підтверджене автовидавання сертифікатів 802.1X через GPO на всіх доменних робочих станціях, перевірену статистику спрацювань `ACL_PREAUTH` та протестоване перемикання на Critical Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `ACL_PREAUTH_LOW_IMPACT` необхідно тримати гранично компактним (`<= 10` ACE) на стеках Catalyst 9200 і 9300 перед розгортанням Low-Impact Mode?',
          a: 'Кожен порт доступу встановлює `ACL_PREAUTH` у UADP Security ACL TCAM поруч із по-сесійними записами динамічних `dACL`. Роздуті списки серверів або широкі діапазони портів `object-group` усередині `ACL_PREAUTH` на 48–384 портах швидко вичерпують спільні слайси Security ACL TCAM, призводячи до відмови нових автентифікацій із помилками EPM `TCAM full`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання переходу Monitor -> Low-Impact -> Closed Mode із перекриттям Pre-Auth ACL',
        objectives: [
          'Продемонструвати утримання неавтентифікованої або позбавленої `dACL` сесії всередині `ACL_PREAUTH` у Low-Impact Mode.',
          'Підтвердити коректне перекриття `ACL_PREAUTH` динамічним `dACL` від ISE та перейти до Closed Mode.'
        ],
        steps: [
          'Застосуйте `TPL_PHASE1_MONITOR` на `Gi1/0/10` і переконайтеся, що неавторизований хост зберігає звʼязок, а `show access-session` фіксує стан автентифікації.',
          'Перемкніться на `TPL_PHASE2_LOW_IMPACT` із `ACL_PREAUTH_LOW_IMPACT` і підтвердьте, що неавтентифікований ping на `10.99.99.99` блокується, а DHCP (`UDP 67/68`) працює.',
          'Перевірте, що після повернення від ISE `ACS ACL: xACSACLx-IP-PERMIT_CORP_DEFAULT` повний трафік проходить згідно з `show ip access-lists interface Gi1/0/10`.',
          'Переведіть порт на `TPL_PHASE3_CLOSED` (`no ip access-group ACL_PREAUTH_LOW_IMPACT in`) і переконайтеся, що до автентифікації не проходить жоден пакет крім EAPOL.'
        ]
      }
    },
    {
      title: 'Etapowe wdrażanie NAC: Monitor Mode, Low-Impact Pre-Auth ACL i przejście do Closed Mode',
      designBrief:
        'Przeprowadź bezprzestojowe korporacyjne wdrożenie NAC na istniejących przełącznikach Catalyst z wykorzystaniem telemetrii Monitor Mode, przedautoryzacyjnych ACL Low-Impact Mode (DHCP/DNS/PXE/GPO bez ruchu bocznego) oraz ilościowych bramek przejścia na Closed Mode.',
      overview:
        'Przełączenie kampusu z 5,000 portów bezpośrednio w `access-session closed` pierwszego dnia niemal gwarantuje poważną awarię: nieoprofilowane czytniki kart, błędnie wdrożone suplikanty Windows GPO oraz rozruch BIOS PXE przestają działać po cichu, zanim ktokolwiek zorientuje się w ich istnieniu. Trzyetapowa metodyka Cisco IBNS 2.0 — **Monitor Mode** -> **Low-Impact Mode** -> **Closed Mode** — pozwala najpierw zebrać 100% widoczności punktów końcowych na żywo, następnie wprowadzić higienę ACL przed uwierzytelnieniem (`ip access-group ACL_PREAUTH in` + `access-session closed`), aby kluczowe protokoły startowe (DHCP, DNS, ARP/NDP, TFTP/PXE, AD GPO) działały przed autoryzacją przy blokowaniu bocznego SMB/RDP, i finalnie przejść na ścisły Closed Mode po osiągnięciu progów gotowości.',
      keyConcepts: [
        {
          term: 'Monitor Mode (faza telemetrii bez egzekwowania blokad)',
          detail:
            'Pomija `access-session closed` (pozostawiając otwarty ruch), uruchamiając równolegle `dot1x` + `mab` przez C3PL. Nawet gdy uwierzytelnienie zawiedzie, port przepuszcza ruch (`Open Access`), a ISE Live Logs i `show access-session` rejestrują każdy MAC, możliwości suplikanta i trafienia polityk bez zakłócania pracy.'
        },
        {
          term: 'Low-Impact Mode (`access-session closed` + `ip access-group ACL_PREAUTH in`)',
          detail:
            'Przełącza port w `access-session closed`, LECZ przypina statyczną wejściową ACL interfejsu (`ACL_PREAUTH`) dopuszczającą wyłącznie DHCP (`UDP 67/68`), DNS (`UDP/TCP 53`), PXE/TFTP i AD/GPO/SCCM przed autoryzacją. Po autoryzacji przez ISE zwrócony `dACL` dynamicznie nadpisuje `ACL_PREAUTH`, otwierając docelowy dostęp!'
        },
        {
          term: 'Mechanika nadpisania Pre-Auth ACL przez ISE dACL (krytyczna pułapka!)',
          detail:
            'W Low-Impact Mode serwer ISE MUSI zwrócić `dACL` (nawet `PERMIT_ALL` w trakcie etapu przejściowego) w komunikacie `Access-Accept`; w przeciwnym razie, gdy ISE zwróci samo `PermitAccess` BEZ `dACL`, statyczna `ip access-group ACL_PREAUTH in` pozostaje aktywna na porcie i na stałe więzi uwierzytelniony komputer wyłącznie w DHCP/DNS!'
        },
        {
          term: 'Closed Mode (pełne odrzucanie ruchu przed uwierzytelnieniem Zero-Trust)',
          detail:
            'Konfiguruje `access-session closed` BEZ jakiejkolwiek przepuszczającej `ip access-group` na interfejsie. Zanim ISE zwróci `Access-Accept`, sprzęt przełącznika odrzuca wszystkie ramki IP/ARP/DHCP/broadcast z wyjątkiem `EAPOL`, `CDP`, `LLDP` i `STP` — całkowicie eliminując podsłuch czy ataki DHCP starvation przed autoryzacją.'
        },
        {
          term: 'Ilościowe bramki przejścia (Monitor -> Low-Impact -> Closed)',
          detail:
            'Nigdy nie promuj szafy wyłącznie na podstawie daty w kalendarzu. Kryteria bramki: `>= 99.5%` aktywnych portów poprawnie sklasyfikowanych w ISE Live Logs, `0` nieznanych krytycznych serwerów/drukarek/paneli SKD, zweryfikowane `ip helper-address` oraz wdrożenie GPO 802.1X na komputerach domenowych oraz przetestowany rollback Critical Auth.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zrozumienie, jak układ UADP łączy statyczne listy ACL interfejsu z dynamicznymi `dACL` modułu EPM, stanowi fundament Low-Impact Mode. Gdy `access-session closed` działa wraz z `ip access-group ACL_PREAUTH in`, `EPM` instaluje `ACL_PREAUTH` dla sesji nieautoryzowanej, a przy `Access-Accept` zawierającym `ACS:CiscoSecure-Defined-ACL` IOS-XE kompiluje sprzętową ACL per sesja, która nadpisuje statyczną ACL dla uwierzytelnionego MAC/IP. Bez jawnego `dACL` z ISE statyczna `ACL_PREAUTH` nadal blokuje ruch po sukcesie uwierzytelniania.',
        'Warunki wstępne: przed wejściem w Low-Impact Mode zbierz co najmniej 14–30 dni telemetrii Monitor Mode przez pełne cykle zmianowe i weekendowe, zweryfikuj jawnie serwery obrazów PXE, serwery TFTP/HTTPS dla telefonów VoIP oraz wdrożenie GPO uwierzytelniania maszynowego Windows (`EAP-TLS`/`TEAP`).',
        'Ograniczenia platformy: Low-Impact Mode dokłada statyczną ACL interfejsu oraz per-sesyjne powiązania `dACL` w pamięci UADP Security ACL TCAM. Na gęsto obsadzonych przełącznikach Catalyst 9200 (limit ~`1.5K–3K` reguł Security ACL ACE) lub Catalyst 9300 (~`5K–18K` zależnie od `sdm prefer`) utrzymanie zwięzłej `ACL_PREAUTH` (`<= 10` ACE) chroni przed wyczerpaniem TCAM przed przejściem na Closed Mode usuwającym `ACL_PREAUTH`.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `access-session closed` na porcie *zanim* potwierdzisz, czy instalacja obrazów PXE lub cienkie klienty bez 802.1X wymagają przedautoryzacyjnego DHCP, trwale blokuje bezobsługowe przeinstalowanie OS w Closed Mode (ponieważ DHCP staje do zakończenia MAB — a jeśli BIOS PXE wyśle DHCP przed ustabilizowaniem łącza lub szybkim MAB, PXE wygaśnie). Stanowiska imagingu pozostawiaj w Low-Impact Mode lub na dedykowanym MAB.',
        'Deterministyczny rollback: utrzymuj w konfiguracji trzy gotowe szablony (`TPL_MONITOR`, `TPL_LOW_IMPACT`, `TPL_CLOSED`); jeśli tryb Closed lub Low-Impact zablokuje nieoczekiwane urządzenia w szafie, zmień zakres portów na `source-template TPL_MONITOR` (albo tymczasowo wykonaj `no access-session closed` w aktywnym szablonie), natychmiast przywracając ruch z zachowaniem logowania w ISE.'
      ],
      cliTitles: [
        'Etapowe szablony Monitor, Low-Impact (`ACL_PREAUTH`) i Closed Mode',
        'Audyt otwartego vs zamkniętego stanu portu, nadpisania EPM dACL oraz wpływu na TCAM'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/10 details` weryfikuje pobranie `xACSACLx-IP-PERMIT_CORP_DEFAULT-66a109c1` z ISE, a `show ip access-lists interface GigabitEthernet1/0/10` potwierdza, że per-użytkownikowa EPM dACL nadpisała `ACL_PREAUTH_LOW_IMPACT` dla uwierzytelnionego hosta `10.10.10.42`.',
      comparisonTable: {
        title: 'Tryby wdrożenia IBNS 2.0: bezpieczeństwo vs zasięg potencjalnej awarii',
        headers: ['Faza / Tryb', 'Stan portu IOS-XE', 'Ruch dopuszczony przed aut.', 'Główna pułapka'],
        rows: [
          ['Faza 1: Monitor Mode', 'Brak `access-session closed`', '100% otwarty nawet przy Auth Fail', 'Zerowe egzekwowanie; atakujący omijają NAC przy pozostawieniu na stałe'],
          ['Faza 2: Low-Impact Mode', '`access-session closed` + `ip access-group`', 'Wyłącznie DHCP, DNS, PXE, AD wg `ACL_PREAUTH`', 'ISE MUSI zwrócić `dACL` przy Permit, inaczej PC utknie w `ACL_PREAUTH`'],
          ['Faza 3: Closed Mode', 'Tylko `access-session closed`', 'Wyłącznie EAPOL, CDP, LLDP, STP', 'Nieoprofilowane IoT lub wolne MAB PXE zawodzą do czasu autoryzacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po przejściu w Low-Impact Mode laptopy uwierzytelniają się poprawnie (`Status: Authorized` w ISE Live Logs), lecz użytkownicy nadal nie otwierają aplikacji ani internetu',
          causes: [
            'Profil autoryzacji ISE zwrócił `PermitAccess` bez pobieranej listy (`dACL`), pozostawiając statyczną `ACL_PREAUTH_LOW_IMPACT` na porcie i blokując ruch poza DHCP/DNS.',
            'Alternatywnie ISE zwrócił nazwę `dACL` ze składnią odrzuconą przez IOS-XE (`%EPM-3-DACL_ERR`).'
          ],
          resolution: [
            'Sprawdź `show access-session interface <if> details`, potwierdzając pojawienie się wpisu `ACS ACL` w sekcji `Server Policies`.',
            'Upewnij się, że każdy profil autoryzacji ISE w Low-Impact Mode jawnie zwraca `dACL` (np. `PERMIT_CORP_USERS` lub `PERMIT_ANY_MONITOR`), aby EPM nadpisał `ACL_PREAUTH`.'
          ]
        },
        {
          symptom: 'Porty w Monitor Mode nie rejestrują adresów MAC cichych drukarek w ISE Live Logs',
          causes: [
            'Polityka portu wywołuje `authentication event` bez równoczesnego `mab` w `event session-started`, albo drukarka nie wysłała żadnego pakietu po podniesieniu linku.',
            'Brak `RADIUS accounting` lub `device-tracking` na przełączniku ukrył widoczność MAC.'
          ],
          resolution: [
            'Zweryfikuj w `show policy-map type control subscriber`, czy `10 authenticate using dot1x priority 10` i `20 authenticate using mab priority 20` działają równolegle.',
            'Włącz `device-tracking` i potwierdź wyzwolenie `mab` po sondzie ARP/DHCP/linku.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego punkty końcowe uwierzytelnione poprawnie (`Status: Authorized`) nagle tracą cały ruch aplikacji oprócz DHCP i DNS po włączeniu Low-Impact Mode?',
          a: 'W trybie Low-Impact port posiada statyczną listę `ip access-group ACL_PREAUTH in` ograniczającą ruch do DHCP/DNS. Jeśli profil autoryzacji ISE zwraca wyłącznie `Access-Accept` (`PermitAccess`) bez jawnego `dACL` (`CiscoSecure-Defined-ACL`), moduł EPM w IOS-XE utrzymuje restrykcyjną statyczną ACL interfejsu — więżąc uwierzytelnionych użytkowników w regułach przedautoryzacyjnych.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak uzasadnić pozostawienie portów stanowisk instalacji obrazów (imaging bench) w Low-Impact Mode nawet po przejściu reszty firmy na ścisły Closed Mode?',
          a: 'Bezobsługowy rozruch sieciowy PXE zachodzi w firmware karty NIC (`UNDI`) bez suplikanta 802.1X i często przerywa pakiety `DHCP Discover` w czasie poniżej 4 sekund, jeśli negocjacja łącza i wymiana MAB RADIUS nakładają się na siebie. Ściśle zawężona `ACL_PREAUTH` w Low-Impact dopuszczająca DHCP + adresy TFTP/PXE pozwala na niezawodny start PXE przy blokadzie ruchu bocznego.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie konkretne bramki telemetryczne muszą zostać spełnione przed promocją budynku kampusowego z Monitor Mode do Low-Impact lub Closed Mode?',
          a: 'Wymagaj `>= 99.5%` aktywnych adresów MAC czysto sklasyfikowanych w ISE (zero nieznanej krytycznej infrastruktury jak kontrola dostępu, HVAC czy drukarki), potwierdzonego wdrożenia GPO dla certyfikatów 802.1X na wszystkich stacjach domenowych, zweryfikowanych trafień reguł `ACL_PREAUTH` oraz przetestowanego przełączenia na Critical Auth.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego lista `ACL_PREAUTH_LOW_IMPACT` musi być maksymalnie zwięzła (`<= 10` ACE) na stosach Catalyst 9200 i 9300 przed wdrożeniem Low-Impact Mode?',
          a: 'Każdy port dostępowy instaluje `ACL_PREAUTH` w UADP Security ACL TCAM obok per-sesyjnych wpisów dynamicznych `dACL`. Stosowanie szerokich grup `object-group` lub rozbudowanych list serwerów w `ACL_PREAUTH` na 48–384 portach szybko wyczerpuje współdzieloną pamięć Security ACL TCAM, powodując błędy `TCAM full` EPM dla nowych sesji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przejście Monitor -> Low-Impact -> Closed Mode z nadpisaniem Pre-Auth ACL',
        objectives: [
          'Zademonstrować zatrzymanie ruchu sesji nieautoryzowanej lub pozbawionej `dACL` wewnątrz `ACL_PREAUTH` w Low-Impact Mode.',
          'Potwierdzić płynne nadpisanie `ACL_PREAUTH` przez `dACL` z ISE, a następnie promować port do Closed Mode.'
        ],
        steps: [
          'Przypisz `TPL_PHASE1_MONITOR` do `Gi1/0/10` i potwierdź, że nieautoryzowany punkt zachowuje łączność, podczas gdy `show access-session` rejestruje stan uwierzytelniania.',
          'Przełącz na `TPL_PHASE2_LOW_IMPACT` z `ACL_PREAUTH_LOW_IMPACT` i potwierdź, że nieautoryzowany ping na `10.99.99.99` zawodzi, gdy DHCP (`UDP 67/68`) działa.',
          'Zweryfikuj, że po zwróceniu przez ISE `ACS ACL: xACSACLx-IP-PERMIT_CORP_DEFAULT` pełny ruch przechodzi w `show ip access-lists interface Gi1/0/10`.',
          'Promuj do `TPL_PHASE3_CLOSED` (`no ip access-group ACL_PREAUTH_LOW_IMPACT in`) i potwierdź blokadę wszelkiego ruchu poza EAPOL przed uwierzytelnieniem.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. ibns2-critical-auth-vlan-unauth-guest
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-critical-auth-vlan-unauth-guest',
    {
      title: 'Critical Auth (відмова AAA), Auth-Fail VLAN, Guest VLAN і відновлення без шторму',
      designBrief:
        'Побудуйте живучість філій і контрольований карантин під час збоїв ISE або WAN за допомогою пар `service-template` Critical Auth у IBNS 2.0 (Data + Voice), локального ACL-обмеження, меж Auth-Fail та Guest VLAN і безштормової повторної ініціалізації `event aaa-available`.',
      overview:
        'Кампус у Closed Mode без надійного Critical Auth та резервування відмов — це одне падіння WAN-каналу до повної зупинки роботи офісу. В IBNS 2.0 подія `event authentication-failure` чітко розрізняє **недоступність AAA-сервера** (`aaa-timeout` / `aaa-server-dead` -> активація `service-template` Critical Data і Critical Voice), **авторитативну відмову** (`authoritative` -> Auth-Fail / Restricted VLAN) та **відсутність суппліканта** (`agent-not-found` -> Guest VLAN, якщо дозволено). Не менш критично, що відбувається після повернення ISE: одночасне виконання `clear-session` на 400 портах Critical-Auth створює потужний DDoS-шторм RADIUS по щойно відновлених PSN, якщо відновлення не обмежено затримкою `reinitialize` / `critical authentication recovery`.',
      keyConcepts: [
        {
          term: 'Critical Auth через `service-template` (розділення Data та Voice)',
          detail:
            'Застаріла команда `authentication event server dead action authorize vlan X` не давала легко застосувати локальні фільтри безпеки чи чисто розділити домени Voice і Data. В IBNS 2.0 описують `service-template CRITICAL_DATA` (`vlan 10` + опційний локальний `access-group`) і `service-template CRITICAL_VOICE` (`vlan 120` + `voice`), які викликаються через `activate service-template` у класах `AAA_DOWN`.'
        },
        {
          term: 'Critical Auth `aaa-timeout` + `pause reauthentication`',
          detail:
            'Щойно під час збою ISE активується `CRITICAL_DATA`, додавання `30 pause reauthentication` у блоці дій `AAA_DOWN` не дає комутатору постійно бомбардувати мертві PSN чи викидати працюючих користувачів із резервного VLAN на кожному інтервалі реавтентифікації до спрацювання `event aaa-available`.'
        },
        {
          term: 'Auth-Fail VLAN (`authoritative` Reject) проти Guest VLAN (`agent-not-found`)',
          detail:
            'Auth-Fail (`Restricted`) VLAN ловить пристрої, які *надали* невірні облікові дані чи прострочені сертифікати (`DOT1X_FAILED` + `MAB_FAILED`). Guest VLAN приймає старі пристрої без суппліканта 802.1X (`DOT1X_NO_RESP`, коли MAB відсутній або вимкнений). Сучасні Zero-Trust кампуси дедалі частіше уникають автоматичних Guest VLAN на користь карантину ISE CWA/MAB.'
        },
        {
          term: 'Локальний `access-group` усередині `service-template` Critical Auth',
          detail:
            'Без ACL усередині `CRITICAL_DATA` будь-який сторонній пристрій, підключений під час падіння WAN, отримує необмежений доступ до корпоративного Data VLAN 10! Прикріплення локального розширеного ACL (`access-group ACL_CRITICAL_RESTRICTED`) до `service-template CRITICAL_DATA` зберігає DHCP/DNS/ERP/Інтернет, блокуючи серверні, OT і керуючі підмережі.'
        },
        {
          term: 'Відновлення `event aaa-available` (`clear-session` проти ступінчастого `reinitialize`)',
          detail:
            'Коли доступність `aaa server` відновлюється (виявляється після завершення `deadtime` + зонда `automated-tester`), `event aaa-available` скидає або повторно ініціалізує сесії `IN_CRITICAL_AUTH` (`match activated-service-template CRITICAL_DATA`). Завжди поєднуйте відновлення з `authentication critical recovery delay <ms>` (`1000–2000` мс), щоб 200+ точок не вдарили по ISE в одну мілісекунду.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: зверніть увагу на тонкість у `policy-map type control subscriber`: у штатній роботі `dot1x` і `mab` працюють через `do-all` або `do-until-failure`. Коли всі PSN у групі `aaa group server radius` переходять у стан `DEAD` (`radius-server deadtime` + `dead-criteria`), IOS-XE виставляє `aaa-timeout` для активних запитів, спрацьовуючи на `AAA_DOWN_ALL`. На портах `multi-domain` Voice+Data потрібно коректно обробити `CRITICAL_VOICE` і `CRITICAL_DATA` (через атрибут `voice` у відповідному `service-template` або розділення доменів), щоб IP-телефони потрапили у VLAN 120, а не в Data VLAN 10.',
        'Передумови: налаштуйте `radius-server dead-criteria time 5 tries 3`, `radius-server deadtime 15` та `automated-tester probe-on` із синтетичним тестовим акаунтом, щоб IOS-XE виявляв мертві PSN за ~15 секунд і проактивно фіксував відновлення (не чекаючи реального збою першого користувача!). Переконайтеся, що VLAN для `CRITICAL_DATA` і `CRITICAL_VOICE` створені локально в `vlan.dat`.',
        'Обмеження платформи: Catalyst 9200/9300/9500 вимагають, щоб `ip access-list extended`, на який посилається `service-template`, уже існував у конфігурації комутатора — при одруківці в імені ACL команда `activate service-template` тихо завалиться й відключить порт! Також `critical recovery delay` обмежена діапазоном (`100`–`10000` мс) і серіалізує скидання сесій по портах стеку.',
        'Попередження про операційний ризик: ніколи не залишайте на комутаторах Closed Mode неналаштованими `radius-server dead-criteria` або без `automated-tester` — без автоматичного зонда `event aaa-available` може ніколи не спрацювати коректно після збою, або кожен порт чекатиме по 30+ секунд на ретрансляції RADIUS перед визнанням PSN мертвим.',
        'Детермінований відкат: якщо помилковий ACL у `CRITICAL_DATA` блокує легітимний трафік філії під час реальної аварії ISE, видаліть рядок `access-group` усередині `service-template CRITICAL_DATA` (`no access-group ACL_CRITICAL_RESTRICTED`) або тимчасово виконайте `no access-session closed` у шаблоні порту до відновлення звʼязку з WAN/ISE.'
      ],
      cliTitles: [
        'Шаблони service-template Critical Auth IBNS 2.0 (Data ACL + Voice) і регулювання відновлення',
        'Перевірка активації Critical Auth, зондів dead-time і стану відновлення'
      ],
      expected:
        'Simulated evidence: `show aaa servers` підтверджує перехід PSN `10.255.10.11` у `State: current DEAD`, а `show access-session interface GigabitEthernet1/0/6 details` засвідчує, що `Service Template: CRITICAL_DATA` помістив точку у `Vlan: 10` із локальним `ACL_CRITICAL_DATA` замість блокування порту.',
      comparisonTable: {
        title: 'Механізми резервування IBNS 2.0: Critical Auth, Auth-Fail та Guest VLAN',
        headers: ['Механізм резервування', 'Умова спрацювання', 'Типовий цільовий доступ', 'Рекомендація Zero-Trust'],
        rows: [
          ['Critical Auth (`CRITICAL_DATA` / `VOICE`)', '`aaa-timeout` (усі PSN у стані `DEAD`)', 'Локальний VLAN живучості + обмежений `access-group`', 'Обовʼязковий для філій Closed Mode; завжди з `pause reauthentication` і затримкою відновлення'],
          ['Auth-Fail VLAN', 'Авторитативна відмова RADIUS (`dot1x` і `mab` відхилені)', 'Ізольований VLAN карантину/відновлення', 'Застосовуйте лише за потреби порталу лікування; інакше тримайте порт закритим'],
          ['Guest VLAN', 'Немає відповіді EAPOL (`agent-not-found`) і MAB вимкнений', 'VLAN доступу лише в інтернет DMZ', 'Застарілий у схемах MAB+CWA; надавайте перевагу MAB -> портал ISE CWA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі вузли ISE PSN недоступні, проте порти Closed Mode залишаються у `Unauthorized` замість активації `CRITICAL_DATA`',
          causes: [
            'В IOS-XE не задано `radius-server dead-criteria` або у групі RADIUS відсутній `automated-tester`, через що комутатор надто довго трактує запити як `authentication-failure` замість `aaa-timeout`.',
            'У блоці `event authentication-failure` попередній клас `match-first` (наприклад, `DOT1X_FAILED`) спрацював раніше за `AAA_DOWN`.'
          ],
          resolution: [
            'Виконайте `show aaa servers` і переконайтеся, що сервери переходять у `DEAD` за ~15 секунд (`dead-criteria time 5 tries 3`).',
            'Поставте `10 class AAA_DOWN` ПЕРШИМ усередині `event authentication-failure match-first`, попереду `DOT1X_FAILED` або `BOTH_AUTH_FAILED`.'
          ]
        },
        {
          symptom: 'Після відновлення WAN/ISE точки залишаються у `CRITICAL_DATA` назавжди — або всі 300 точок розривають звʼязок одночасно, перевантажуючи CPU комутатора',
          causes: [
            'Були відсутні `event aaa-available` (`clear-session` для `IN_CRITICAL_AUTH`) або `automated-tester probe-on`, тому комутатор не перевіряв повернення PSN.',
            'Пропущено `authentication critical recovery delay`, через що сотні портів очистили сесії в одну мить.'
          ],
          resolution: [
            'Переконайтеся, що `automated-tester probe-on` налаштований на кожному `radius server`, аби IOS-XE ініціював `aaa-available` одразу після завершення `deadtime`.',
            'Задайте `authentication critical recovery delay 1500` для поетапного `clear-session` по портах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `service-template CRITICAL_DATA` має привʼязувати локальний `access-group` ACL комутатора замість того, щоб під час збою ISE просто пропускати пристрої без фільтрації у корпоративний VLAN 10?',
          a: 'Без локального `access-group` ACL усередині `CRITICAL_DATA` зловмисник, який відключить принтер або ввімкнеться у вільну розетку під час збою WAN/ISE у філії, автоматично отримає повний невідфільтрований доступ до корпоративного Data VLAN. Локальний `ACL_CRITICAL_DATA` зберігає базовий DHCP/DNS/інтернет/філійну роботу, блокуючи підмережі керування, серверів та OT.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому рядок `30 pause reauthentication` критично важливий усередині блоку дій `AAA_DOWN` політики `policy-map` IBNS 2.0?',
          a: 'Без `pause reauthentication` стандартний таймер реавтентифікації комутатора продовжує спрацьовувати при недоступному ISE, марно опитуючи мертві сервери й скидаючи або циклічно перериваючи активні сесії Critical Auth. Пауза заморожує стабільну сесію Critical Auth доти, доки подія `event aaa-available` явно не очистить і не реавтентифікує її.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться в блоці `event authentication-failure match-first`, якщо `class DOT1X_FAILED` випадково пронумерований як `10`, а `class AAA_DOWN` — як `20`?',
          a: 'Залежно від умов `match`, якщо `DOT1X_FAILED` спрацює першим при таймауті/відмові до перевірки `AAA_DOWN`, `match-first` одразу зупиниться на пріоритеті 10 і відправить пристрій у MAB або карантин Auth-Fail замість Critical Auth. Клас `AAA_DOWN` ЗАВЖДИ має бути першим (з найменшим номером) під `event authentication-failure`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як команда `authentication critical recovery delay 1500` захищає вузли Cisco ISE PSN, коли відновлюється WAN-канал філії?',
          a: 'Коли `event aaa-available` запускає `clear-session` на 48–384 портах філійного стеку одночасно, усі пристрої миттєво надсилають пакети EAP-TLS/TEAP на щойно доступний PSN разом. `authentication critical recovery delay 1500` вставляє інтервал 1.5 секунди між очищенням портів, згладжуючи піки RADIUS CPS у філії та на ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Імітація відмови ISE -> перехід у Critical Auth -> ступінчасте відновлення AAA',
        objectives: [
          'Переконатися, що `radius-server dead-criteria` переводить заблокований PSN у `DEAD` та запускає `CRITICAL_DATA` + `CRITICAL_VOICE`.',
          'Підтвердити, що `event aaa-available` чисто скидає сесії Critical Auth після відновлення звʼязку з PSN.'
        ],
        steps: [
          'Налаштуйте `IBNS2_SURVIVAL_POLICY`, `CRITICAL_DATA` (із `ACL_CRITICAL_DATA`), `CRITICAL_VOICE` та `authentication critical recovery delay 1500`.',
          'Автентифікуйте тестову станцію через ISE у штатному режимі, а потім заблокуйте UDP `1812/1813` до PSN, імітуючи обрив WAN/ISE.',
          'Спровокуйте перепідключення порту або нову сесію на `Gi1/0/6`, перевірте статус `DEAD` у `show aaa servers` та активацію `CRITICAL_DATA` у `show access-session`.',
          'Відкрийте UDP `1812/1813`, зафіксуйте перехід PSN у `ALIVE` через `automated-tester` і переконайтеся, що `event aaa-available` відновив штатну авторизацію `ACS ACL` від ISE.'
        ]
      }
    },
    {
      title: 'Critical Auth (awaria AAA), Auth-Fail VLAN, Guest VLAN i odzyskiwanie bez burzy',
      designBrief:
        'Projektuj przetrwanie oddziałów oraz kontrolowaną kwarantannę podczas awarii ISE/WAN za pomocą par `service-template` Critical Auth w IBNS 2.0 (Data + Voice), lokalnego filtrowania ACL, granic Auth-Fail i Guest VLAN oraz bezburzowej reinicjalizacji `event aaa-available`.',
      overview:
        'Kampus w Closed Mode pozbawiony dopracowanego Critical Auth i mechanizmów awaryjnych dzieli od paraliżu pracy tylko jedno zerwanie łącza WAN. W IBNS 2.0 zdarzenie `event authentication-failure` wyraźnie rozróżnia **niedostępność serwera AAA** (`aaa-timeout` / `aaa-server-dead` -> aktywacja `service-template` Critical Data i Critical Voice), **autorytatywne odrzucenie** (`authoritative` -> Auth-Fail / Restricted VLAN) oraz **brak suplikanta** (`agent-not-found` -> Guest VLAN, jeśli dozwolony). Równie istotne jest to, co następuje po powrocie ISE: równoczesne wykonanie `clear-session` na 400 portach Critical-Auth wywołuje potężną burzę DDoS RADIUS na podnoszące się węzły PSN, jeśli proces ten nie jest ograniczony przez pacing `reinitialize` / `critical authentication recovery`.',
      keyConcepts: [
        {
          term: 'Critical Auth przez `service-template` (separacja Data i Voice)',
          detail:
            'Starsze polecenie `authentication event server dead action authorize vlan X` nie pozwalało łatwo wymuszać lokalnych filtrów ani czysto rozdzielać domen Voice i Data. IBNS 2.0 definiuje `service-template CRITICAL_DATA` (`vlan 10` + opcjonalna lokalna `access-group`) oraz `service-template CRITICAL_VOICE` (`vlan 120` + `voice`), wywoływane przez `activate service-template` w klasach `AAA_DOWN`.'
        },
        {
          term: 'Critical Auth `aaa-timeout` + `pause reauthentication`',
          detail:
            'Po aktywacji `CRITICAL_DATA` podczas awarii ISE dodanie `30 pause reauthentication` w bloku akcji `AAA_DOWN` powstrzymuje przełącznik przed ciągłym odpytywaniem martwych PSN lub zrywaniem działających sesji Critical-Auth przy każdym cyklu ponownego uwierzytelniania aż do wystąpienia `event aaa-available`.'
        },
        {
          term: 'Auth-Fail VLAN (`authoritative` Reject) vs Guest VLAN (`agent-not-found`)',
          detail:
            'Auth-Fail (`Restricted`) VLAN przechwytuje punkty, które *przedstawiły* błędne poświadczenia lub wygasłe certyfikaty (`DOT1X_FAILED` + `MAB_FAILED`). Guest VLAN obejmuje starsze urządzenia bez suplikanta 802.1X (`DOT1X_NO_RESP`, gdy MAB jest nieobecny). Nowoczesne kampusy Zero-Trust coraz częściej rezygnują z automatycznego Guest VLAN na rzecz kwarantanny ISE CWA/MAB.'
        },
        {
          term: 'Lokalna `access-group` wewnątrz `service-template` Critical Auth',
          detail:
            'Bez listy ACL w `CRITICAL_DATA` każde obce urządzenie podpięte podczas awarii WAN zyskuje nieograniczony dostęp do korporacyjnego Data VLAN 10! Przypięcie lokalnej rozszerzonej ACL (`access-group ACL_CRITICAL_RESTRICTED`) wewnątrz `service-template CRITICAL_DATA` utrzymuje podstawowy DHCP/DNS/ERP/Internet przy blokadzie podsieci serwerowych, OT i zarządzania.'
        },
        {
          term: 'Odzyskiwanie `event aaa-available` (`clear-session` vs stopniowane `reinitialize`)',
          detail:
            'Gdy łączność z `aaa server` powraca (wykryta po wygaśnięciu `deadtime` + sondzie `automated-tester`), `event aaa-available` czyści lub reinicjalizuje sesje `IN_CRITICAL_AUTH` (`match activated-service-template CRITICAL_DATA`). Zawsze łącz odzyskiwanie z `authentication critical recovery delay <ms>` (`1000–2000` ms), aby 200+ portów nie uderzyło w ISE w tej samej milisekundzie.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zwróć uwagę na niuans w `policy-map type control subscriber`: w normalnej pracy `dot1x` i `mab` działają w `do-all` lub `do-until-failure`. Gdy wszystkie PSN w grupie `aaa group server radius` przejdą w stan `DEAD` (`radius-server deadtime` + `dead-criteria`), IOS-XE przypisuje `aaa-timeout` oczekującym sesjom, trafiając do `AAA_DOWN_ALL`. Na portach `multi-domain` Voice+Data należy dopasować osobne `CRITICAL_VOICE` i `CRITICAL_DATA` (poprzez atrybut `voice` w odpowiednim `service-template`), aby telefony IP trafiły do VLAN 120 zamiast Data VLAN 10.',
        'Warunki wstępne: skonfiguruj `radius-server dead-criteria time 5 tries 3`, `radius-server deadtime 15` oraz `automated-tester probe-on` z syntetycznym użytkownikiem testowym, aby IOS-XE wykrył martwe PSN w ~15 sekund i proaktywnie wykrył ich powrót (bez czekania na błąd prawdziwego użytkownika!). Upewnij się, że VLAN-y `CRITICAL_DATA` i `CRITICAL_VOICE` istnieją lokalnie w `vlan.dat`.',
        'Ograniczenia platformy: Catalyst 9200/9300/9500 wymagają, aby lista `ip access-list extended` wskazywana przez `service-template` istniała już w konfiguracji przełącznika — literówka w nazwie ACL powoduje cichy błąd `activate service-template` i zablokowanie portu! Dodatkowo `critical recovery delay` przyjmuje wartości z zakresu `100`–`10000` ms i szeregowo rozkłada czyszczenie sesji na stosie.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie zostawiaj przełączników w Closed Mode bez ustawionych `radius-server dead-criteria` lub bez `automated-tester` — bez sondy `event aaa-available` może nigdy nie zadziałać po awarii albo każdy port będzie czekał po 30+ sekund retransmisji RADIUS przed uznaniem PSN za niedostępny.',
        'Deterministyczny rollback: jeśli błędna lista ACL w `CRITICAL_DATA` blokuje legalny ruch oddziału podczas realnej awarii ISE, usuń linię `access-group` z `service-template CRITICAL_DATA` (`no access-group ACL_CRITICAL_RESTRICTED`) lub tymczasowo wykonaj `no access-session closed` w szablonie portu na czas przywracania WAN/ISE.'
      ],
      cliTitles: [
        'Szablony service-template Critical Auth IBNS 2.0 (Data ACL + Voice) i pacing powrotu',
        'Weryfikacja aktywacji Critical Auth, sond dead-time oraz stanu odzyskiwania'
      ],
      expected:
        'Simulated evidence: `show aaa servers` potwierdza przejście PSN `10.255.10.11` w `State: current DEAD`, a `show access-session interface GigabitEthernet1/0/6 details` weryfikuje, że `Service Template: CRITICAL_DATA` umieścił urządzenie w `Vlan: 10` z lokalnym filtrem `ACL_CRITICAL_DATA` zamiast zablokować port.',
      comparisonTable: {
        title: 'Mechanizmy zapasowe IBNS 2.0: Critical Auth, Auth-Fail i Guest VLAN',
        headers: ['Mechanizm zapasowy', 'Warunek wyzwolenia', 'Typowy dostęp docelowy', 'Wytyczne Zero-Trust'],
        rows: [
          ['Critical Auth (`CRITICAL_DATA` / `VOICE`)', '`aaa-timeout` (wszystkie PSN `DEAD`)', 'Lokalny VLAN przetrwania + zawężona `access-group`', 'Obowiązkowy w oddziałach Closed Mode; zawsze z `pause reauthentication` i opóźnieniem powrotu'],
          ['Auth-Fail VLAN', 'Autorytatywny Reject RADIUS (`dot1x` i `mab` zawiodły)', 'Odizolowany VLAN kwarantanny/naprawy', 'Stosuj tylko gdy potrzebny portal naprawczy; inaczej utrzymuj zamknięty'],
          ['Guest VLAN', 'Brak odpowiedzi EAPOL (`agent-not-found`) przy wyłączonym MAB', 'VLAN DMZ z dostępem do internetu', 'Wypierany w nowoczesnych wdrożeniach MAB+CWA; preferuj MAB -> portal ISE CWA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie węzły ISE PSN są nieosiągalne, a mimo to porty Closed Mode zostają w `Unauthorized` zamiast aktywować `CRITICAL_DATA`',
          causes: [
            'Pominięto `radius-server dead-criteria` lub grupa RADIUS nie ma `automated-tester`, przez co IOS-XE zbyt długo oznacza próby jako `authentication-failure` zamiast `aaa-timeout`.',
            'Wcześniejsza klasa `match-first` (jak `DOT1X_FAILED`) dopasowała się przed `AAA_DOWN` w `event authentication-failure`.'
          ],
          resolution: [
            'Uruchom `show aaa servers`, sprawdzając przejście serwerów do stanu `DEAD` w ~15 sekund (`dead-criteria time 5 tries 3`).',
            'Ustaw `10 class AAA_DOWN` jako PIERWSZĄ pozycję w `event authentication-failure match-first`, przed `DOT1X_FAILED` lub `BOTH_AUTH_FAILED`.'
          ]
        },
        {
          symptom: 'Po powrocie WAN/ISE urządzenia tkwią w `CRITICAL_DATA` w nieskończoność — albo wszystkie 300 sesji rozłącza się naraz, wysycając CPU przełącznika',
          causes: [
            'Brakowało `event aaa-available` (`clear-session` dla `IN_CRITICAL_AUTH`) lub `automated-tester probe-on`, więc przełącznik nigdy nie sprawdzał powrotu PSN.',
            'Pominięto `authentication critical recovery delay`, powodując jednoczesne zresetowanie setek portów.'
          ],
          resolution: [
            'Potwierdź `automated-tester probe-on` przy każdym `radius server`, aby IOS-XE wyzwalał `aaa-available` natychmiast po upływie `deadtime`.',
            'Skonfiguruj `authentication critical recovery delay 1500`, rozkładając `clear-session` stopniowo między portami.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `service-template CRITICAL_DATA` powinien podpinać lokalną listę `access-group` ACL na przełączniku zamiast po prostu wpuszczać urządzenia bez filtrów do korporacyjnego VLAN 10 w trakcie awarii ISE?',
          a: 'Bez lokalnej `access-group` ACL wewnątrz `CRITICAL_DATA` atakujący odpinający drukarkę lub wpinający się w wolne gniazdo w trakcie awarii WAN/ISE automatycznie przejmuje pełny, niefiltrowany dostęp do firmowego Data VLAN. Lokalna `ACL_CRITICAL_DATA` zachowuje podstawowy DHCP/DNS/internet/pracę oddziału przy blokowaniu podsieci zarządzania, serwerów i OT.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego instrukcja `30 pause reauthentication` jest kluczowa w bloku akcji `AAA_DOWN` polityki `policy-map` IBNS 2.0?',
          a: 'Bez `pause reauthentication` domyślny timer ponownego uwierzytelniania przełącznika nadal odpytuje niedostępny ISE, bezcelowo testując martwe serwery i zrywając lub cyklicznie resetując działające sesje Critical Auth. Wstrzymanie zamraża stabilną sesję Critical Auth aż do momentu, gdy `event aaa-available` jawnie ją wyczyści i odnowi.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie w bloku `event authentication-failure match-first`, jeśli `class DOT1X_FAILED` otrzyma numer `10`, a `class AAA_DOWN` przypadkiem numer `20`?',
          a: 'Zależnie od dokładnych warunków `match`, jeśli `DOT1X_FAILED` dopasuje się wcześniej przy przekroczeniu czasu przed oceną `AAA_DOWN`, `match-first` zatrzymuje się na priorytecie 10 i kieruje urządzenie do MAB/kwarantanny Auth-Fail zamiast Critical Auth. Klasa `AAA_DOWN` MUSI mieć zawsze najniższy numer (najwyższy priorytet) pod `event authentication-failure`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób `authentication critical recovery delay 1500` chroni węzły Cisco ISE PSN po powrocie łącza WAN w oddziale?',
          a: 'Gdy `event aaa-available` wyzwala `clear-session` na 48–384 portach stosu oddziałowego jednocześnie, wszystkie urządzenia natychmiast wysyłają ramki EAP-TLS/TEAP do odzyskanego PSN naraz. `authentication critical recovery delay 1500` wprowadza odstęp 1.5 sekundy między czyszczeniem kolejnych portów, wygładzając skoki RADIUS CPS w oddziale i na ISE.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Symulacja zaniku ISE -> Critical Auth Fallback -> stopniowe odzyskiwanie AAA',
        objectives: [
          'Zweryfikować, że `radius-server dead-criteria` przenosi zablokowany PSN w stan `DEAD` i aktywuje `CRITICAL_DATA` + `CRITICAL_VOICE`.',
          'Potwierdzić, że `event aaa-available` czysto usuwa sesje Critical Auth po powrocie łączności z PSN.'
        ],
        steps: [
          'Skonfiguruj `IBNS2_SURVIVAL_POLICY`, `CRITICAL_DATA` (z `ACL_CRITICAL_DATA`), `CRITICAL_VOICE` oraz `authentication critical recovery delay 1500`.',
          'Uwierzytelnij testową stację roboczą przez ISE w normalnym trybie, a następnie zablokuj ruch UDP `1812/1813` do PSN, symulując awarię WAN/ISE.',
          'Wywołaj restart portu lub nową sesję na `Gi1/0/6`, sprawdź w `show aaa servers` stan `DEAD` i potwierdź w `show access-session` aktywację `CRITICAL_DATA`.',
          'Odblokuj UDP `1812/1813`, zaobserwuj zmianę PSN na `ALIVE` dzięki `automated-tester` i potwierdź, że `event aaa-available` przywrócił normalną autoryzację `ACS ACL` z ISE.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. ibns2-voice-vlan-cdp-lldp-med-phones
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-voice-vlan-cdp-lldp-med-phones',
    {
      title: 'Допуск Voice VLAN: CDP проти LLDP-MED, подвійна доменна автентифікація та ізоляція ПК за телефоном',
      designBrief:
        'Проєктуйте детермінований дводоменний допуск для IP-телефонів Cisco та інших виробників (Yealink/Poly/Avaya/Teams) за допомогою виявлення мережевої політики CDP + LLDP-MED, атрибута ISE `device-traffic-class=voice`, захисту QoS/PoE та оборони від спуфінгу Voice VLAN через CDP/LLDP.',
      overview:
        'Послідовне підключення робочої станції через настільний IP-телефон розміщує дві абсолютно різні зони безпеки на одному фізичному гігабітному порту комутатора: нетегований ПК у Data VLAN `10` та тегований за 802.1Q IP-телефон у Voice VLAN `120`. Правильна побудова цього конвеєра допуску вимагає узгодження трьох незалежних протоколів одночасно: **L2-виявлення** (телефони Cisco читають TLV Voice VLAN у `CDP`, тоді як телефони Poly/Yealink/Teams вимагають TLV мережевої політики `LLDP-MED`), **привʼязки домену IBNS 2.0** (ISE ПОВИНЕН повернути `Cisco-AVPair = "device-traffic-class=voice"`, щоб комутатор помістив телефон у домен `VOICE`, а не заблокував підключений ПК як другий Data MAC!) та **посилення безпеки** (запобігання спробам стороннього ноутбука підробити пакети CDP/LLDP для переходу в Voice VLAN `120` без авторизації).',
      keyConcepts: [
        {
          term: 'Виявлення мережевої політики через CDP проти LLDP-MED',
          detail:
            'Команда `switchport voice vlan 120` на Catalyst 9000 за замовчуванням анонсує Voice VLAN через CDP (`cdp run`). Сторонні SIP/Teams телефони ігнорують CDP і потребують глобального `lldp run` плюс TLV `LLDP-MED` Network Policy (вмикаються автоматично при поєднанні `lldp run` + `switchport voice vlan`, або уточнюються через `network-policy profile`).'
        },
        {
          term: 'Обовʼязковий атрибут RADIUS `device-traffic-class=voice`',
          detail:
            'У режимі `multi-domain` комутатори Catalyst НЕ визначають належність до домену Voice лише за номером VLAN! ISE ПОВИНЕН повернути `Cisco-AVPair = "device-traffic-class=voice"` (прапорець «Voice Domain Permission» в ISE Authorization Profile). Без нього IOS-XE поміщає телефон у домен `DATA` та блокує підключений за ним ноутбук!'
        },
        {
          term: 'Порядок автентифікації на портах Телефон+ПК (EAP-TLS проти MAB)',
          detail:
            'Телефони Cisco 88xx/98xx із сертифікатами MIC/LSC проходять 802.1X (`EAP-TLS`), тоді як старі чи сторонні телефони використовують `MAB`. Паралельний запуск `do-all` (`dot1x` + `mab`) виключає 60-секундне очікування при старті, коли не-802.1X телефони пропускають EAPOL.'
        },
        {
          term: 'Пре-авт виняток CDP/LLDP проти підміни Voice VLAN зловмисником',
          detail:
            'Навіть у Closed Mode (`access-session closed`) IOS-XE пропускає службові кадри каналу `CDP` і `LLDP` до автентифікації, аби телефони дізналися Voice VLAN `120` і почали тегувати кадри (`802.1Q`). Проте комутатор відкидає увесь трафік даних/SIP/RTP у VLAN `120`, доки ISE явно не поверне `device-traffic-class=voice` — зводячи нанівець спроби перестрибнути у Voice VLAN через фальшивий CDP/LLDP!'
        },
        {
          term: 'Динамічне перевизначення Voice VLAN (`Tunnel-Private-Group-ID` проти `switchport voice vlan`)',
          detail:
            'Зазвичай `device-traffic-class=voice` авторизує телефон у локально заданий на порту `switchport voice vlan 120`. Якщо ISE додатково передасть `Tunnel-Private-Group-ID` + `Tunnel-Medium-Type=6` + `Tunnel-Type=13`, IOS-XE на свіжих релізах динамічно перевизначає Voice VLAN, але статичний `switchport voice vlan 120` на шафу лишається простішим та надійнішим для LLDP-MED.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: на порту доступу `multi-domain` комутатор формує внутрішній транк 802.1P/Q у бік IP-телефону (`switchport voice vlan 120` сигналізує VLAN 120 тегованим, поки Data лишається нетегованим). Доки ISE не авторизує MAC телефону з `Cisco-AVPair = "device-traffic-class=voice"`, IOS-XE блокує весь тегований IP-трафік у VLAN 120 — а якщо ISE авторизує телефон *без* `device-traffic-class=voice`, IOS-XE закріпить цей MAC за слотом домену `DATA`, через що підключений за телефоном ноутбук одразу спричинить порушення `multi-domain` під час завантаження.',
        'Передумови: увімкніть обидва протоколи `cdp run` і `lldp run` глобально (переконайтеся, що прошивка сторонніх телефонів підтримує TLV LLDP-MED Voice Policy), задайте `switchport voice vlan <id>` у шаблонах користувачів та перевірте, щоб УСІ профілі авторизації ISE для IP-телефонів містили `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`).',
        'Обмеження платформи: ASIC UADP на Catalyst 9200/9300 апаратно обробляє `dACL` та довіру `DSCP` для Voice + Data (`auto qos voip cisco-phone` або `trust device cisco-phone`). Памʼятайте, що `trust device cisco-phone` спирається лише на CDP — стороннім телефонам LLDP-MED потрібні явні вхідні QoS-політики `service-policy` DSCP/CoS або механізми довіри LLDP-MED, інакше EF (`DSCP 46`) не збережеться.',
        'Попередження про операційний ризик: надто вузький `dACL` або забутий дозвіл `permit udp any any eq bootps` / TFTP/HTTPS до Call Manager у голосовому `dACL` ізолює нові IP-телефони ще до завантаження сертифікатів CTL/ITL чи SIP-конфігурації. Також ніколи не використовуйте `authentication violation shutdown` на телефонних портах, щоб підключений за телефоном ноутбук не обірвав екстрені дзвінки `911/112`.',
        'Детермінований відкат: якщо партія сторонніх телефонів не проходить допуск після переходу в Closed Mode, спочатку перевірте `lldp run` та `show lldp neighbors detail`; якщо в профілі авторизації ISE забракло `device-traffic-class=voice`, увімкніть «Voice Domain Permission» в ISE й запустіть сесійний `CoA Reauth` (ніколи не робіть Port Bounce у робочі години!) або тимчасово переведіть уражені шафи на `TPL_PHASE1_MONITOR`.'
      ],
      cliTitles: [
        'Мультивендорний шаблон Voice + Data IBNS 2.0 (CDP + LLDP-MED + безпечний QoS)',
        'Кореляція виявлення CDP/LLDP-MED із привʼязкою сесії в домені Voice'
      ],
      expected:
        'Simulated evidence: `show lldp neighbors GigabitEthernet1/0/5 detail` підтверджує, що сторонній `Poly-VVX450` отримав `Voice, VLAN: 120, Tagged, DSCP: 46` через LLDP-MED, а `show access-session interface GigabitEthernet1/0/5 details` доводить, що ISE помістив MAC `6416.7f22.9001` у `Domain: VOICE` через `device-traffic-class=voice`.',
      comparisonTable: {
        title: 'Допуск IP-телефонів: телефон Cisco проти стороннього SIP/Teams телефону',
        headers: ['Вимога', 'Телефон Cisco 88xx / 98xx', 'Сторонній телефон (Poly/Yealink/Teams)', 'Симптом збою при пропуску'],
        rows: [
          ['Виявлення Voice VLAN', 'CDP (`cdp run`) + LLDP-MED', 'LLDP-MED (`lldp run` + `network-policy`)', 'Телефон завантажується в нетегований Data VLAN `10` замість Voice VLAN `120`'],
          ['Атрибут Voice в ISE', '`device-traffic-class=voice`', '`device-traffic-class=voice`', 'Телефон забирає слот `DATA`; підключений ноутбук дає `SECURITY_VIOLATION`'],
          ['Метод автентифікації', '802.1X (MIC/LSC EAP-TLS) або MAB', 'Зазвичай MAB (або EAP-TLS при налаштуванні)', '60-секундна затримка старту, якщо послідовний IBNS 1.0 чекає EAPOL'],
          ['Маркування QoS', '`trust device cisco-phone` працює через CDP', 'Потрібна явна `network-policy` + політика MQC QoS', 'Голосові RTP-пакети скидаються до `DSCP 0` best effort']
        ]
      },
      troubleshooting: [
        {
          symptom: 'IP-телефон реєструється у VLAN 120, проте ноутбук, увімкнений у ПК-порт телефону, блокується з `%AUTHMGR-5-SECURITY_VIOLATION`',
          causes: [
            'ISE успішно зіставив телефон через MAB/802.1X, але в Authorization Profile був відсутній атрибут `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`).',
            'Через відсутність `device-traffic-class=voice` IOS-XE помістив телефон у `Domain: DATA`, вичерпавши ліміт 1 Data MAC у `multi-domain`.'
          ],
          resolution: [
            'Перевірте `show access-session interface <if> details`, чи відображається телефон у `Domain: DATA` замість `Domain: VOICE`.',
            'Увімкніть `Voice Domain Permission` у профілі авторизації ISE для IP-телефонів та запустіть CoA Reauth на активних телефонних сесіях.'
          ]
        },
        {
          symptom: 'Сторонні IP-телефони отримують живлення PoE, але залишаються в нетегованому Data VLAN 10 замість тегованого Voice VLAN 120',
          causes: [
            '`lldp run` вимкнений глобально на комутаторі, або пропущено `network-policy` у версії IOS-XE, що вимагає явної привʼязки політики MED.',
            'У шаблонах провізіонування самого телефону вимкнено опцію LLDP-MED.'
          ],
          resolution: [
            'Перевірте `show lldp` глобально та виконайте `show lldp neighbors <if> detail` для підтвердження передачі можливостей MED і Network Policy.',
            'Увімкніть `lldp run` та привʼяжіть `network-policy <id>` (`voice vlan 120`) у шаблоні порту доступу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst 9300 у режимі `multi-domain` відхиляє легітимний ПК, підключений за вже авторизованим IP-телефоном, навіть коли телефон працює у VLAN 120?',
          a: 'IOS-XE `multi-domain` відносить сесію до домену `VOICE` ЛИШЕ тоді, коли ISE явно повертає `Cisco-AVPair = "device-traffic-class=voice"` у RADIUS `Access-Accept`. Якщо профіль авторизації ISE не містить цього атрибута, IOS-XE за замовчуванням поміщає телефон у слот домену `DATA`, не залишаючи жодного вільного слота `DATA` для ПК за телефоном.',
          difficulty: 'Senior'
        },
        {
          q: 'Як у Closed Mode (`access-session closed`) IP-телефон може дізнатися Voice VLAN 120 через CDP або LLDP-MED ще до проходження автентифікації в ISE?',
          a: 'IOS-XE спеціально виключає службові L2-кадри рівня каналу (`EAPOL`, `CDP`, `LLDP`, `STP`) із блокування площини даних Closed Mode. Комутатор надсилає TLV Voice VLAN у CDP та LLDP-MED одразу після підняття лінку, аби телефон дізнався VLAN 120 і почав тегувати свій трафік MAB/802.1X у VLAN 120, тоді як увесь неавтентифікований IP/RTP-трафік залишається заблокованим до авторизації `device-traffic-class=voice` з боку ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи може зловмисник підключити Linux-ноутбук до порту `multi-domain` у Closed Mode, надіслати підроблені пакети CDP/LLDP від імені IP-телефону Cisco та перехопити доступ до Voice VLAN 120?',
          a: 'Ні. Надсилання фальшивих кадрів CDP/LLDP здатне вплинути лише на `show cdp neighbors` або довіру QoS CDP, але НЕ авторизує MAC у домені `VOICE`. Поки зловмисник не пройде саму автентифікацію ISE (сертифікат EAP-TLS або профільований MAB із поверненням `device-traffic-class=voice`), комутатор відкидатиме всі кадри площини даних у VLAN 120.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому підприємство при міграції з телефонів Cisco на настільні апарати Yealink/Poly/Teams має перевіряти `auto qos voip cisco-phone` разом із `lldp run`?',
          a: '`auto qos voip cisco-phone` використовує `trust device cisco-phone`, яка покладається виключно на виявлення сусіда через **CDP** для збереження довіри до `DSCP 46` (`EF`)! Сторонні телефони анонсуються через **LLDP-MED**, а не CDP, тому комутатор скидатиме маркування вхідних RTP-пакетів до `DSCP 0`, якщо не впроваджено явну `network-policy` або `auto qos voip trust` / вхідну політику MQC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування дводоменного допуску Voice + Data із LLDP-MED та `device-traffic-class=voice`',
        objectives: [
          'Налаштувати `lldp run`, `network-policy` та `TPL_VOIP_DESK_PORT` (`multi-domain`).',
          'Продемонструвати відмову при відсутності `device-traffic-class=voice` у профілі авторизації ISE, а потім усунути її.'
        ],
        steps: [
          'Застосуйте `TPL_VOIP_DESK_PORT` на `Gi1/0/5` і підтвердьте в `show lldp neighbors Gi1/0/5 detail` анонс Voice VLAN 120.',
          'Тимчасово приберіть `device-traffic-class=voice` із телефонного профілю авторизації ISE; зафіксуйте потрапляння телефону в `Domain: DATA` і блокування підключеного ноутбука.',
          'Увімкніть Voice Domain Permission (`device-traffic-class=voice`) в ISE, виконайте CoA-Reauth або перепідключення сесії телефону та підтвердьте чисте співіснування `Domain: VOICE` + `Domain: DATA`.'
        ]
      }
    },
    {
      title: 'Przyjmowanie Voice VLAN: CDP vs LLDP-MED, podwójne uwierzytelnianie domen i izolacja PC za telefonem',
      designBrief:
        'Projektuj deterministyczne przyjmowanie dwudomenowe dla telefonów IP Cisco oraz innych producentów (Yealink/Poly/Avaya/Teams) z wykorzystaniem wykrywania polityki sieciowej CDP + LLDP-MED, atrybutu ISE `device-traffic-class=voice`, ochrony QoS/PoE oraz obrony przed spoofingiem Voice VLAN przez CDP/LLDP.',
      overview:
        'Łańcuchowe podpięcie stacji roboczej za biurkowym telefonem IP umieszcza dwie całkowicie odrębne strefy bezpieczeństwa na jednym fizycznym porcie gigabitowym: nietagowany komputer w Data VLAN `10` oraz tagowany 802.1Q telefon IP w Voice VLAN `120`. Prawidłowe działanie tego procesu wymaga zgrania trzech niezależnych protokołów równocześnie: **wykrywania L2** (telefony Cisco odczytują TLV Voice VLAN z `CDP`, podczas gdy telefony Poly/Yealink/Teams wymagają TLV polityki sieciowej `LLDP-MED`), **wiązania domeny IBNS 2.0** (ISE MUSI zwrócić `Cisco-AVPair = "device-traffic-class=voice"`, aby przełącznik umieścił telefon w domenie `VOICE`, zamiast odrzucić podpięty PC jako drugi Data MAC!) oraz **utwardzenia bezpieczeństwa** (uniemożliwienia obcemu laptopowi podszycia się przez fałszywe pakiety CDP/LLDP i wejścia do Voice VLAN `120` bez autoryzacji).',
      keyConcepts: [
        {
          term: 'Wykrywanie polityki sieciowej przez CDP vs LLDP-MED',
          detail:
            'Włączenie `switchport voice vlan 120` na Catalyst 9000 domyślnie rozgłasza Voice VLAN przez CDP (`cdp run`). Telefony SIP/Teams innych producentów ignorują CDP i wymagają globalnego `lldp run` oraz TLV `LLDP-MED` Network Policy (włączanych automatycznie przy `lldp run` + `switchport voice vlan` lub doprecyzowanych przez `network-policy profile`).'
        },
        {
          term: 'Obowiązkowy atrybut RADIUS `device-traffic-class=voice`',
          detail:
            'W trybie `multi-domain` przełączniki Catalyst NIE wnioskują przynależności do domeny Voice z samego ID VLAN! ISE MUSI zwrócić `Cisco-AVPair = "device-traffic-class=voice"` (opcja „Voice Domain Permission” w ISE Authorization Profile). Bez niego IOS-XE umieszcza telefon w domenie `DATA` i blokuje podłączonego laptopa!'
        },
        {
          term: 'Kolejność uwierzytelniania na portach Telefon+PC (EAP-TLS vs MAB)',
          detail:
            'Telefony Cisco 88xx/98xx posiadające certyfikaty MIC/LSC uwierzytelniają się przez 802.1X (`EAP-TLS`), podczas gdy starsze lub obce telefony wykorzystują `MAB`. Równoległe uruchamianie `do-all` (`dot1x` + `mab`) eliminuje 60-sekundowe opóźnienia startu, gdy aparaty bez 802.1X pomijają EAPOL.'
        },
        {
          term: 'Wyjątek przedautoryzacyjny CDP/LLDP vs spoofing Voice VLAN',
          detail:
            'Nawet w Closed Mode (`access-session closed`) IOS-XE przepuszcza ramki kontrolne `CDP` oraz `LLDP` przed uwierzytelnieniem, aby telefony odkryły Voice VLAN `120` i zaczęły tagować ruch (`802.1Q`). Przełącznik odrzuca jednak wszelki ruch danych/SIP/RTP w VLAN `120` aż do jawnego otrzymania `device-traffic-class=voice` z ISE — udaremniając proste przeskoki VLAN przez sfałszowane CDP/LLDP!'
        },
        {
          term: 'Dynamiczne nadpisanie Voice VLAN (`Tunnel-Private-Group-ID` vs `switchport voice vlan`)',
          detail:
            'Standardowo `device-traffic-class=voice` autoryzuje telefon w skonfigurowanym na porcie `switchport voice vlan 120`. Jeśli ISE dodatkowo prześle `Tunnel-Private-Group-ID` + `Tunnel-Medium-Type=6` + `Tunnel-Type=13`, nowsze wersje IOS-XE dynamicznie nadpisują Voice VLAN, lecz statyczny `switchport voice vlan 120` per szafa pozostaje prostszy i stabilniejszy z LLDP-MED.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: na porcie dostępowym `multi-domain` przełącznik tworzy wewnętrzny trunk 802.1P/Q w stronę telefonu IP (`switchport voice vlan 120` oznacza VLAN 120 jako tagowany, podczas gdy Data pozostaje nietagowany). Dopóki ISE nie zautoryzuje MAC telefonu z `Cisco-AVPair = "device-traffic-class=voice"`, IOS-XE blokuje cały tagowany ruch IP w VLAN 120 — a jeśli ISE zautoryzuje telefon *bez* `device-traffic-class=voice`, IOS-XE przypisuje ten MAC do slotu domeny `DATA`, powodując naruszenie `multi-domain` natychmiast po starcie podpiętego laptopa.',
        'Warunki wstępne: włącz globalnie zarówno `cdp run`, jak i `lldp run` (upewnij się, że firmware telefonów obcych obsługuje TLV LLDP-MED Voice Policy), ustaw `switchport voice vlan <id>` w szablonach użytkowników oraz zweryfikuj, że WSZYSTKIE profile autoryzacji ISE dla telefonów IP zawierają `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`).',
        'Ograniczenia platformy: układ Catalyst 9200/9300 UADP obsługuje sprzętowo `dACL` dla Voice + Data oraz zaufanie `DSCP` (`auto qos voip cisco-phone` lub `trust device cisco-phone`). Pamiętaj, że `trust device cisco-phone` opiera się wyłącznie na CDP — telefony firm trzecich korzystające z LLDP-MED wymagają jawnych wejściowych polityk QoS `service-policy` DSCP/CoS lub odpowiedników zaufania LLDP-MED, aby zachować oznaczenie EF (`DSCP 46`).',
        'Ostrzeżenie o ryzyku operacyjnym: zastosowanie zbyt restrykcyjnej `dACL` lub pominięcie `permit udp any any eq bootps` / reguł TFTP/HTTPS dla Call Managera w głosowej `dACL` odcina nowo uruchamiane telefony przed pobraniem certyfikatów CTL/ITL lub konfiguracji SIP. Nigdy też nie ustawiaj `authentication violation shutdown` na portach z telefonami, aby obcy laptop podpięty za telefonem nie odciął połączeń alarmowych `911/112`.',
        'Deterministyczny rollback: jeśli partia telefonów innych producentów nie uzyskuje dostępu po włączeniu Closed Mode, sprawdź najpierw `lldp run` i `show lldp neighbors detail`; jeśli w profilu autoryzacji ISE zabrakło `device-traffic-class=voice`, zaznacz „Voice Domain Permission” w ISE i wywołaj sesyjne `CoA Reauth` (nigdy Port Bounce w godzinach pracy!) lub tymczasowo przypisz `TPL_PHASE1_MONITOR` do problematycznych szaf.'
      ],
      cliTitles: [
        'Wieloproducentowy szablon Voice + Data IBNS 2.0 (CDP + LLDP-MED + bezpieczny QoS)',
        'Korelacja wykrywania CDP/LLDP-MED z powiązaniem sesji domeny Voice'
      ],
      expected:
        'Simulated evidence: `show lldp neighbors GigabitEthernet1/0/5 detail` potwierdza, że telefon obcy `Poly-VVX450` otrzymał `Voice, VLAN: 120, Tagged, DSCP: 46` przez LLDP-MED, a `show access-session interface GigabitEthernet1/0/5 details` dowodzi umieszczenia MAC `6416.7f22.9001` przez ISE w `Domain: VOICE` dzięki `device-traffic-class=voice`.',
      comparisonTable: {
        title: 'Przyjmowanie telefonów IP: telefon Cisco vs telefon obcy SIP/Teams',
        headers: ['Wymaganie', 'Telefon Cisco 88xx / 98xx', 'Telefon obcy (Poly/Yealink/Teams)', 'Objaw błędu w razie pominięcia'],
        rows: [
          ['Wykrywanie Voice VLAN', 'CDP (`cdp run`) + LLDP-MED', 'LLDP-MED (`lldp run` + `network-policy`)', 'Telefon startuje w nietagowanym Data VLAN `10` zamiast Voice VLAN `120`'],
          ['Atrybut Voice w ISE', '`device-traffic-class=voice`', '`device-traffic-class=voice`', 'Telefon zajmuje slot `DATA`; podłączony laptop wywołuje `SECURITY_VIOLATION`'],
          ['Metoda uwierzytelniania', '802.1X (MIC/LSC EAP-TLS) lub MAB', 'Zwykle MAB (lub EAP-TLS po konfiguracji)', '60-sekundowe opóźnienie startu, gdy sekwencyjny IBNS 1.0 czeka na EAPOL'],
          ['Znakowanie QoS', '`trust device cisco-phone` działa przez CDP', 'Wymagana jawna `network-policy` + polityka MQC QoS', 'Pakiety głosowe RTP degradowane do `DSCP 0` best effort']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Telefon IP rejestruje się w VLAN 120, jednak laptop podpięty do gniazda PC w telefonie jest blokowany przez `%AUTHMGR-5-SECURITY_VIOLATION`',
          causes: [
            'ISE poprawnie dopasował telefon przez MAB/802.1X, lecz Authorization Profile nie posiadał atrybutu `Voice Domain Permission` (`Cisco-AVPair = "device-traffic-class=voice"`).',
            'Przez brak `device-traffic-class=voice` IOS-XE umieścił telefon w `Domain: DATA`, wyczerpując limit 1 Data MAC w `multi-domain`.'
          ],
          resolution: [
            'Sprawdź `show access-session interface <if> details` i potwierdź, czy telefon widnieje w `Domain: DATA` zamiast `Domain: VOICE`.',
            'Włącz `Voice Domain Permission` w profilu autoryzacji ISE dla telefonów IP i wyślij CoA Reauth do aktywnych sesji telefonów.'
          ]
        },
        {
          symptom: 'Telefony IP innych producentów otrzymują zasilanie PoE, lecz pozostają w nietagowanym Data VLAN 10 zamiast tagowanego Voice VLAN 120',
          causes: [
            'Polecenie `lldp run` jest wyłączone globalnie na przełączniku albo pominięto `network-policy` na wersji IOS-XE wymagającej jawnego powiązania polityki MED.',
            'Opcja LLDP-MED została wyłączona w szablonie konfiguracji samego telefonu.'
          ],
          resolution: [
            'Sprawdź globalnie `show lldp` oraz uruchom `show lldp neighbors <if> detail`, potwierdzając rozgłaszanie możliwości MED i Network Policy.',
            'Włącz `lldp run` i przypnij `network-policy <id>` (`voice vlan 120`) w szablonie portu dostępowego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst 9300 w trybie `multi-domain` odrzuca legalny PC wpięty za już zautoryzowanym telefonem IP, nawet gdy telefon pracuje w VLAN 120?',
          a: 'IOS-XE `multi-domain` przypisuje sesję do domeny `VOICE` WYŁĄCZNIE wtedy, gdy ISE jawnie zwróci `Cisco-AVPair = "device-traffic-class=voice"` w RADIUS `Access-Accept`. Jeśli profil autoryzacji ISE pomija ten atrybut, IOS-XE domyślnie umieszcza telefon w slocie domeny `DATA` — pozostawiając zero wolnych slotów `DATA` dla komputera za telefonem.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób w Closed Mode (`access-session closed`) telefon IP może odkryć Voice VLAN 120 przez CDP lub LLDP-MED, zanim przejdzie uwierzytelnienie w ISE?',
          a: 'IOS-XE celowo wyłącza ramki sterujące warstwy 2 lokalnego łącza (`EAPOL`, `CDP`, `LLDP`, `STP`) spod blokady płaszczyzny danych Closed Mode. Przełącznik wysyła TLV Voice VLAN w CDP i LLDP-MED natychmiast po podniesieniu łącza, aby telefon poznał VLAN 120 i otagował swoje pakiety MAB/802.1X w VLAN 120, podczas gdy ruch danych IP/RTP pozostaje zablokowany do autoryzacji `device-traffic-class=voice` z ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy atakujący może podpiąć laptopa z Linuksem do portu `multi-domain` w Closed Mode, wysłać sfałszowane ramki CDP/LLDP udając telefon Cisco i przejąć dostęp do Voice VLAN 120?',
          a: 'Nie. Wysyłanie fałszywych ramek CDP/LLDP wpływa wyłącznie na `show cdp neighbors` lub zaufanie QoS CDP, jeśli zostało skonfigurowane — NIE autoryzuje adresu MAC w domenie `VOICE`. Dopóki atakujący nie przejdzie uwierzytelniania w ISE (certyfikat EAP-TLS lub profilowany MAB dający `device-traffic-class=voice`), przełącznik odrzuca wszystkie ramki płaszczyzny danych w VLAN 120.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego firma migrująca z aparatów Cisco na telefony biurkowe Yealink/Poly/Teams powinna przeprowadzić audyt `auto qos voip cisco-phone` wraz z `lldp run`?',
          a: '`auto qos voip cisco-phone` używa `trust device cisco-phone`, które polega wyłącznie na wykrywaniu sąsiada przez **CDP** w celu zachowania zaufania dla `DSCP 46` (`EF`)! Telefony firm trzecich komunikują się przez **LLDP-MED**, a nie CDP, więc przełącznik wyzeruje przychodzące znaczniki RTP do `DSCP 0`, jeśli nie wdrożono jawnej `network-policy` lub `auto qos voip trust` / polityki wejściowej MQC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja dwudomenowego przyjmowania Voice + Data z LLDP-MED i `device-traffic-class=voice`',
        objectives: [
          'Skonfigurować `lldp run`, `network-policy` oraz `TPL_VOIP_DESK_PORT` (`multi-domain`).',
          'Wykazać awarię wynikającą z braku `device-traffic-class=voice` w profilu autoryzacji ISE, a następnie ją usunąć.'
        ],
        steps: [
          'Zastosuj `TPL_VOIP_DESK_PORT` na `Gi1/0/5` i potwierdź w `show lldp neighbors Gi1/0/5 detail` rozgłaszanie Voice VLAN 120.',
          'Tymczasowo usuń `device-traffic-class=voice` z profilu autoryzacji telefonu w ISE; zaobserwuj wejście telefonu w `Domain: DATA` oraz blokadę podpiętego laptopa.',
          'Włącz Voice Domain Permission (`device-traffic-class=voice`) w ISE, wykonaj CoA-Reauth lub restart sesji telefonu i zweryfikuj czyste współistnienie `Domain: VOICE` + `Domain: DATA`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. ibns2-reauth-inactivity-session-timers
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-reauth-inactivity-session-timers',
    {
      title: 'Реавтентифікація, таймери неактивності, RADIUS Session-Timeout і дрейф CoA-таймерів',
      designBrief:
        'Налаштовуйте IBNS 2.0 `Session-Timeout` (`Attr 27`), `Termination-Action` (`Attr 29`), `inactivity-timer probe`, EAPOL `tx-period`/`max-reauth-req` і запобіжники `mac-move`, щоб 50,000+ точок підтримували швидкий fallback без синхронізованих штормів реавтентифікації на PSN.',
      overview:
        'Стандартні таймери автентифікації IOS-XE та RADIUS задовільно працюють у лабораторії на 10 портів, але руйнуються на 50,000 корпоративних пристроях. Залишення `dot1x timeout tx-period` на рівні 30 секунд затримує принтери без 802.1X на 60+ секунд; розсинхронізація RADIUS Attribute `27 (Session-Timeout)` і `29 (Termination-Action = RADIUS-Request)` випадково обриває живі сесії після завершення часу замість непомітного оновлення; відсутність `inactivity-timer probe` або передчасно викидає тихі медичні/OT пристрої, або залишає «примарні» сесії після відключення хаба; а синхронізовані короткі таймери реавтентифікації по шафах породжують детерміновані піки RADIUS TPS на вузли Cisco ISE PSN.',
      keyConcepts: [
        {
          term: 'Тюнінг EAPOL `tx-period`, `supp-timeout` і `max-reauth-req`',
          detail:
            'Стандартні значення (`tx-period 30`, `max-reauth-req 2`) чекають `30 + 30 + 30 = 90 с` перед фіксацією відсутності суппліканта! Налаштування `dot1x timeout tx-period 7` і `dot1x max-reauth-req 1` (плюс `supp-timeout 10`) обмежує загальне очікування тиші EAPOL до `14–15 с`, залишаючи достатній запас для повільних мережевих карт.'
        },
        {
          term: 'RADIUS `Session-Timeout` (`Attr 27`) проти `Termination-Action` (`Attr 29`)',
          detail:
            '`Session-Timeout` задає термін дії авторизованої сесії (наприклад, `28800–86400 с` для корпоративних ПК, `1800–3600 с` для Guest CWA). `Termination-Action = RADIUS-Request (1)` вказує комутатору безшовно реавтентифікувати сесію (`reauthentication server`) після завершення; `Default (0)` миттєво розриває її!'
        },
        {
          term: '`inactivity-timer <sec> probe` проти «примарних» сесій',
          detail:
            'Коли пристрій підключений за IP-телефоном чи некерованим хабом, фізичний лінк не падає при відключенні ПК! Команда `inactivity-timer 3600 probe` надсилає ARP/NS-зонд перед завершенням неактивної сесії — зберігаючи живі тихі IoT-пристрої та чисто видаляючи реально відʼєднані ПК.'
        },
        {
          term: 'Розрахунок навантаження PSN та уникнення синхронних штормів реавтентифікації',
          detail:
            'За 40,000 точок із таймером `1 година` (`3600 с`) ISE мусить поглинати понад `11.1` додаткових повних рукостискань EAP-TLS/с *безперервно*, а масове ввімкнення живлення створює різкі сплески. Сучасні архітектури ISE 3.4 + CoA використовують реавтентифікацію `8–24 год` (`28800–86400 с`) у парі з CoA для миттєвого відкликання доступу.'
        },
        {
          term: '`access-session mac-move deny` проти швидкої зміни порту',
          detail:
            'За замовчуванням (`mac-move`) IOS-XE очищає стару сесію на `Gi1/0/2`, коли MAC переходить на `Gi1/0/9` (необхідно для користувачів, що пересідають між столами). Режим `access-session mac-move deny` фіксує MAC на першому порту — корисний лише для стаціонарних портів при підозрі на підміну MAC.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: у IBNS 2.0 C3PL реавтентифікацією керує або локальний `service-template` (`reauthentication server` / `inactivity-timer`), або динамічні RADIUS `Session-Timeout` (`Attr 27`) + `Termination-Action` (`Attr 29`), коли `event session-started` запускає `authenticate` із серверно-керованою реавтентифікацією (`authentication timer reauthenticate server`). Зауважте, що `Termination-Action = RADIUS-Request` забезпечує безшовну реавтентифікацію (пересилання даних не переривається під час оновлення EAP-TLS), тоді як `Termination-Action = Default` спершу скидає трафік.',
        'Передумови: обчисліть пікову інтенсивність RADIUS автентифікацій за секунду (`total_endpoints / session_timeout + morning_logon_burst`), перевірте ліміти TPS для апаратних/віртуальних PSN (`Cisco ISE Performance & Scalability Guide`) і переконайтеся, що `device-tracking` / ARP-зондування активне перед увімкненням `inactivity-timer <sec> probe`.',
        'Обмеження платформи: `inactivity-timer` із параметром `probe` на Catalyst 9200/9300 спирається на перевірки доступності ARP/IPv4 або IPv6 ND (`ip device tracking` / `device-tracking`). Кінцеві точки, які відкидають ARP-зонди (суворі хостові фаєрволи чи режим сну без WoL) або не мають IP (чисті L2-протоколи на кшталт PROFINET), УСЕ ОДНО випадуть за `inactivity-timer`, якщо `probe` не відповість — ніколи не вмикайте `inactivity-timer` на тихих L2-only промислових портах!',
        'Попередження про операційний ризик: повернення `Session-Timeout = 300` без `Termination-Action = RADIUS-Request` у профілі авторизації ISE обриває живі VoIP-дзвінки та сесії VPN/ERP кожні 5 хвилин! І навпаки, задання `tx-period 1` + `max-reauth-req 1` передчасно скидає повільні BIOS/PXE або EAP-TLS суппліканти через перевантажений WAN під час обміну RSA/TLS.',
        'Детермінований відкат: якщо агресивний `Session-Timeout` або `inactivity-timer` провокує небажані розʼєднання, підніміть `Session-Timeout` у профілі авторизації ISE до `43200` (`12 год`) із `Termination-Action = RADIUS-Request`, приберіть `inactivity-timer` із відповідної C3PL `policy-map` / `template` та поверніть `dot1x timeout tx-period 10`.'
      ],
      cliTitles: [
        'Промисловий профіль таймерів IBNS 2.0: реавтентифікація, зонд неактивності та EAPOL',
        'Перевірка залишку Session-Timeout, Termination-Action і стану зонда простою'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/8 details` підтверджує призначений сервером `Session timeout: 28800s` із `Timeout action: Reauthenticate` (`Termination-Action = RADIUS-Request`) разом із `Idle timeout: 3600s (probe enabled)` і тюнінгом `TxPeriod = 7` / `ReAuthMax = 1`.',
      comparisonTable: {
        title: 'Архітектура таймерів IBNS 2.0: механізми, сфера дії та вплив на масштаб',
        headers: ['Таймер / Атрибут', 'Джерело істини', 'Дія при завершенні', 'Ризик масштабу / простою'],
        rows: [
          ['`Session-Timeout` (`Attr 27`)', 'ISE AuthZ Profile (або локальний резерв)', 'Керується через `Termination-Action` (`Attr 29`)', 'Занадто малий (`<1800s`) множить навантаження EAP-TLS на PSN; без `Attr 29=1` рве трафік'],
          ['`inactivity-timer <sec> probe`', 'Порт / шаблон IOS-XE', 'ARP/ND-зонд; якщо немає відповіді — `clear-session`', 'Прибирає примарні сесії за телефонами/хабами; шкодить тихим L2-пристроям, які ігнорують ARP'],
          ['`tx-period` та `max-reauth-req`', 'Порт / шаблон IOS-XE', 'Повторює `EAP-Request/Identity` перед відмовою', 'Стандартні (`30s`, `2`) дають `60–90s` затримки; `7s`/`1` обмежують очікування до `15s`'],
          ['`quiet-period`', 'Порт / шаблон IOS-XE', 'Пауза після провалу автентифікації до повтору', 'Стандартні `60s` гальмують повтор після заміни сертифіката/кабелю; `10–30s` покращують UX']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі фіксують короткочасні обриви мережі рівно кожні 4 години (`14400s`) замість непомітної фонової реавтентифікації',
          causes: [
            'Профіль авторизації ISE передає `Session-Timeout = 14400` (`Attr 27`) БЕЗ налаштування `Termination-Action = RADIUS-Request` (`Attr 29 = 1`), залишаючи IOS-XE у `Timeout action: Disconnect` (`Default = 0`).',
            'Або в шаблоні інтерфейсу відсутня команда `authentication timer reauthenticate`.'
          ],
          resolution: [
            'Перевірте `show access-session interface <if> details`, чи показує `Timeout action:` значення `Disconnect` замість `Reauthenticate`.',
            'У ISE Policy -> Results -> Authorization Profile увімкніть `Reauthenticate` (`Termination-Action = RADIUS-Request`) поруч із `Session-Timeout` і надішліть CoA/reauth.'
          ]
        },
        {
          symptom: 'Медичний монітор телеметрії, підключений за IP-телефоном, відключається через 1 годину, хоча фізичний лінк Ethernet не падав',
          causes: [
            'На порту задано `authentication timer inactivity 3600` БЕЗ `probe` (або пристрій блокує ICMP/ARP-зонди в режимі сну чи лише прийому RX-only).',
            'На комутаторі не працював `device-tracking`, через що зондування `inactivity-timer` не змогло визначити цільовий IP.'
          ],
          resolution: [
            'Перевірте `show device-tracking database`, чи містить вона IP точки, та перевірте поведінку `probe`.',
            'Додайте `probe` (`inactivity 3600 probe`), якщо ARP працює, або повністю виключіть пасивні RX-only пристрої з дії `inactivity-timer`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка точна відмінність зʼявляється у виводі `show access-session details`, коли ISE надсилає `RADIUS Attribute 27 (Session-Timeout = 28800)` БЕЗ `Attribute 29 (Termination-Action = RADIUS-Request)`?',
          a: 'IOS-XE показує `Timeout action: Disconnect` замість `Timeout action: Reauthenticate`. Коли лічильник 28,800 секунд доходить до нуля, комутатор примусово розриває активну сесію (`clear-session`), зупиняє пропускання трафіку й змушує точку проходити повний холодний цикл EAP/DHCP замість тихого фонового оновлення авторизації.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `authentication timer inactivity 3600 probe` перевершує звичайний `authentication timer inactivity 3600` на портах робочих місць із IP-телефонами?',
          a: 'На порту телефон+ПК відʼєднання ПК від гнізда телефону залишає фізичний лінк комутатора в стані `UP`, тож без таймера неактивності Data-сесія ПК висітиме нескінченно. Простий `inactivity 3600` відключив би тиху робочу станцію, яка годину нічого не передавала, тоді як `probe` спершу шле перевірку ARP/ND — залишаючи живі мовчазні хости й очищаючи лише реально відключені ПК.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому підприємство з 60,000 дротових точок і двома ISE PSN має задавати `Session-Timeout` на `12–24 години` (`43200–86400s`) замість `1 години` (`3600s`)?',
          a: 'Годинний таймер додає близько `16.7` повних EAP-TLS автентифікацій на секунду постійно (`60,000 / 3600`), навантажуючи TLS/AD/CRL на PSN і створюючи ризик синхронних штормів після збоїв живлення. Реавтентифікація `12–24 год` тримає фоновий TPS мінімальним, тоді як реальний миттєвий відклик скомпрометованих пристроїв за секунди забезпечує **CoA** (через pxGrid/EDR/MDM/профілювання).',
          difficulty: 'Principal'
        },
        {
          q: 'Як зменшення `dot1x timeout tx-period 30` + `max-reauth-req 2` до `tx-period 7` + `max-reauth-req 1` впливає одночасно на ноутбуки з 802.1X і на принтери без 802.1X?',
          a: 'За `tx-period 7` та `max-reauth-req 1` комутатор надсилає початковий `EAP-Request/Identity` у момент `t=0` і один повтор у `t=7s`, фіксуючи `agent-not-found` вже на `t=14s` замість 90 секунд — це радикально прискорює перехід у Guest/Auth-Fail і рятує повільні суппліканти від застрягання, зберігаючи достатнє вікно для штатних NIC Windows/macOS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тюнінг таймерів EAPOL, серверного Session-Timeout і зондів неактивності',
        objectives: [
          'Перевірити `Timeout action: Reauthenticate` проти `Disconnect` за допомогою `Session-Timeout` і `Termination-Action`.',
          'Виміряти час визначення `agent-not-found` в EAPOL за значень `tx-period 7` / `max-reauth-req 1`.'
        ],
        steps: [
          'Налаштуйте `TPL_TUNED_TIMERS_PORT` на `Gi1/0/8` і перевірте `show dot1x interface Gi1/0/8 details`.',
          'Передайте з ISE `Session-Timeout = 120` + `Termination-Action = RADIUS-Request` і підтвердьте безперервність трафіку через 2-хвилинну межу оновлення.',
          'Спостерігайте за роботою `inactivity 3600 probe`, переконавшись, що ARP-зонд оновлює таймер простою для живого хоста та скидає сесію після відключення хоста за проміжним хабом.'
        ]
      }
    },
    {
      title: 'Ponowne uwierzytelnianie, timery bezczynności, RADIUS Session-Timeout i dryf CoA',
      designBrief:
        'Dostrajaj w IBNS 2.0 `Session-Timeout` (`Attr 27`), `Termination-Action` (`Attr 29`), `inactivity-timer probe`, EAPOL `tx-period`/`max-reauth-req` oraz zabezpieczenia `mac-move`, aby ponad 50,000 punktów utrzymywało szybki fallback bez zsynchronizowanych burz reautoryzacji na PSN.',
      overview:
        'Domyślne timery uwierzytelniania IOS-XE i RADIUS działają poprawnie w 10-portowym laboratorium, lecz zawodzą w skali 50,000 korporacyjnych punktów końcowych. Pozostawienie `dot1x timeout tx-period` na 30 sekund blokuje drukarki bez 802.1X na 60+ sekund; rozbieżność między RADIUS Attribute `27 (Session-Timeout)` a `29 (Termination-Action = RADIUS-Request)` przypadkowo zrywa aktywne sesje po wygaśnięciu zamiast cichego odnowienia; brak `inactivity-timer probe` albo przedwcześnie wyrzuca ciche urządzenia medyczne/OT, albo zostawia sesje-widma po odpięciu huba; a zsynchronizowane krótkie timery w szafach generują cykliczne skoki RADIUS TPS na węzłach Cisco ISE PSN.',
      keyConcepts: [
        {
          term: 'Strojenie EAPOL `tx-period`, `supp-timeout` i `max-reauth-req`',
          detail:
            'Ustawienia domyślne (`tx-period 30`, `max-reauth-req 2`) czekają `30 + 30 + 30 = 90 s` przed ogłoszeniem braku suplikanta! Obniżenie do `dot1x timeout tx-period 7` i `dot1x max-reauth-req 1` (plus `supp-timeout 10`) skraca detekcję ciszy EAPOL poniżej `14–15 s`, zachowując zapas czasu dla wolniejszych kart sieciowych.'
        },
        {
          term: 'RADIUS `Session-Timeout` (`Attr 27`) vs `Termination-Action` (`Attr 29`)',
          detail:
            '`Session-Timeout` określa czas życia zautoryzowanej sesji (np. `28800–86400 s` dla firmowych PC, `1800–3600 s` dla Guest CWA). `Termination-Action = RADIUS-Request (1)` nakazuje przełącznikowi bezprzerwowo odnowić sesję (`reauthentication server`) po wygaśnięciu; wartość `Default (0)` bezwarunkowo zrywa sesję!'
        },
        {
          term: '`inactivity-timer <sec> probe` vs sesje-widma',
          detail:
            'Gdy punkt końcowy siedzi za telefonem VoIP lub prostym hubem, stan łącza fizycznego nie spada po odpięciu PC! Konfiguracja `inactivity-timer 3600 probe` wysyła sondę ARP/NS przed usunięciem nieaktywnej sesji — podtrzymując ciche urządzenia IoT przy jednoczesnym czyszczeniu fizycznie odłączonych komputerów.'
        },
        {
          term: 'Matematyka skali PSN i unikanie zsynchronizowanych burz reautoryzacji',
          detail:
            'Przy 40,000 urządzeń i `1-godzinnym` (`3600 s`) timerze ISE musi stale obsługiwać ponad `11.1` dodatkowych pełnych sesji EAP-TLS/s, a jednoczesny powrót zasilania tworzy gwałtowne piki. Nowoczesne projekty ISE 3.4 + CoA stosują odnowienia co `8–24 h` (`28800–86400 s`), polegając na CoA dla natychmiastowego odcięcia.'
        },
        {
          term: '`access-session mac-move deny` vs szybka zmiana portu',
          detail:
            'Domyślnie (`mac-move`) IOS-XE usuwa starą sesję na `Gi1/0/2`, gdy MAC pojawia się na `Gi1/0/9` (niezbędne przy przesiadaniu się pracowników między biurkami). Ustawienie `access-session mac-move deny` zamraża MAC na pierwszym porcie — przydatne tylko na statycznych gniazdach przy podejrzeniu spoofingu MAC.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w IBNS 2.0 C3PL ponowne uwierzytelnianie jest sterowane lokalnie przez `service-template` (`reauthentication server` / `inactivity-timer`) albo dynamicznie przez atrybuty RADIUS `Session-Timeout` (`Attr 27`) + `Termination-Action` (`Attr 29`), gdy `event session-started` uruchamia `authenticate` z serwerowym reauth (`authentication timer reauthenticate server`). Zauważ, że `Termination-Action = RADIUS-Request` realizuje reautoryzację bezprzerwową (ruch danych płynie nieprzerwanie podczas odnawiania EAP-TLS), podczas gdy `Termination-Action = Default` najpierw zrywa ruch.',
        'Warunki wstępne: oblicz szczytową liczbę uwierzytelnień RADIUS na sekundę (`total_endpoints / session_timeout + morning_logon_burst`), zweryfikuj limity TPS urządzeń PSN (`Cisco ISE Performance & Scalability Guide`) oraz upewnij się, że `device-tracking` / sondowanie ARP działa przed włączeniem `inactivity-timer <sec> probe`.',
        'Ograniczenia platformy: `inactivity-timer` z opcją `probe` na Catalyst 9200/9300 bazuje na sondach osiągalności ARP/IPv4 lub IPv6 ND (`ip device tracking` / `device-tracking`). Urządzenia odrzucające sondy ARP (restrykcyjne zapory hosta lub tryb uśpienia bez WoL) albo pozbawione IP (czyste protokoły L2 jak PROFINET) NADAL wygasną po `inactivity-timer`, gdy `probe` zawiedzie — nigdy nie włączaj `inactivity-timer` na cichych portach przemysłowych L2-only!',
        'Ostrzeżenie o ryzyku operacyjnym: zwrócenie `Session-Timeout = 300` bez `Termination-Action = RADIUS-Request` w profilu autoryzacji ISE rozłącza trwające rozmowy VoIP i sesje VPN/ERP co dokładnie 5 minut! Z drugiej strony ustawienie `tx-period 1` + `max-reauth-req 1` przedwcześnie zrywa wolny BIOS/PXE lub suplikanty EAP-TLS przez obciążony WAN w trakcie wymiany RSA/TLS.',
        'Deterministyczny rollback: jeśli agresywny `Session-Timeout` lub `inactivity-timer` wywołuje nieoczekiwane rozłączenia, podnieś `Session-Timeout` w profilu ISE do `43200` (`12 h`) z `Termination-Action = RADIUS-Request`, usuń `inactivity-timer` z właściwej `policy-map` C3PL / `template` oraz przywróć `dot1x timeout tx-period 10`.'
      ],
      cliTitles: [
        'Produkcyjnie dostrojony profil timerów IBNS 2.0: reauth, sonda bezczynności i EAPOL',
        'Podgląd pozostałego Session-Timeout, Termination-Action i stanu sondy bezczynności'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/8 details` potwierdza narzucony przez serwer `Session timeout: 28800s` z `Timeout action: Reauthenticate` (`Termination-Action = RADIUS-Request`), połączony z `Idle timeout: 3600s (probe enabled)` oraz dostrojonym `TxPeriod = 7` / `ReAuthMax = 1`.',
      comparisonTable: {
        title: 'Architektura timerów IBNS 2.0: mechanizmy, zakres i wpływ na skalę',
        headers: ['Timer / Atrybut', 'Źródło prawdy', 'Akcja po wygaśnięciu', 'Ryzyko skali / awarii'],
        rows: [
          ['`Session-Timeout` (`Attr 27`)', 'ISE AuthZ Profile (lub lokalny fallback)', 'Sterowane przez `Termination-Action` (`Attr 29`)', 'Zbyt krótki (`<1800s`) mnoży ruch EAP-TLS na PSN; brak `Attr 29=1` zrywa ruch'],
          ['`inactivity-timer <sec> probe`', 'Port / szablon IOS-XE', 'Sonda ARP/ND; brak odpowiedzi -> `clear-session`', 'Usuwa sesje-widma za telefonami/hubami; szkodzi cichym urządzeniom L2 ignorującym ARP'],
          ['`tx-period` i `max-reauth-req`', 'Port / szablon IOS-XE', 'Ponawia `EAP-Request/Identity` przed błędem', 'Domyślne (`30s`, `2`) powodują `60–90s` zwłoki; `7s`/`1` zamykają czekanie poniżej `15s`'],
          ['`quiet-period`', 'Port / szablon IOS-XE', 'Wstrzymanie po nieudanej próbie przed kolejną', 'Domyślne `60s` opóźnia powrót po poprawie certyfikatu/kabla; `10–30s` poprawia UX']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy doświadczają krótkich przerw w sieci dokładnie co 4 godziny (`14400s`) zamiast płynnego ponownego uwierzytelniania w tle',
          causes: [
            'Profil autoryzacji ISE ustawia `Session-Timeout = 14400` (`Attr 27`) BEZ `Termination-Action = RADIUS-Request` (`Attr 29 = 1`), zostawiając IOS-XE w `Timeout action: Disconnect` (`Default = 0`).',
            'Alternatywnie w szablonie interfejsu brakuje polecenia `authentication timer reauthenticate`.'
          ],
          resolution: [
            'Sprawdź `show access-session interface <if> details` i zweryfikuj, czy `Timeout action:` pokazuje `Disconnect` zamiast `Reauthenticate`.',
            'W ISE Policy -> Results -> Authorization Profile włącz `Reauthenticate` (`Termination-Action = RADIUS-Request`) obok `Session-Timeout` i wywołaj CoA/reauth.'
          ]
        },
        {
          symptom: 'Monitor telemetrii medycznej podpięty za telefonem IP traci łączność po 1 godzinie, choć łącze Ethernet nigdy nie spadło',
          causes: [
            'Port ma `authentication timer inactivity 3600` BEZ `probe` (albo urządzenie blokuje sondy ICMP/ARP w uśpieniu lub trybie wyłącznie odbiorczym RX-only).',
            'Na przełączniku brakowało `device-tracking`, przez co sonda `inactivity-timer` nie mogła ustalić docelowego adresu IP.'
          ],
          resolution: [
            'Sprawdź `show device-tracking database`, potwierdzając obecność IP punktu końcowego oraz działanie `probe`.',
            'Dodaj `probe` (`inactivity 3600 probe`), jeśli ARP odpowiada, lub całkowicie wyłącz `inactivity-timer` dla pasywnych urządzeń RX-only.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka dokładnie różnica pojawia się w `show access-session details`, gdy ISE wyśle `RADIUS Attribute 27 (Session-Timeout = 28800)` BEZ `Attribute 29 (Termination-Action = RADIUS-Request)`?',
          a: 'IOS-XE wyświetla `Timeout action: Disconnect` zamiast `Timeout action: Reauthenticate`. Gdy licznik 28,800 sekund dojdzie do zera, przełącznik przymusowo zrywa aktywną sesję (`clear-session`), odcina ruch danych i zmusza punkt końcowy do przejścia pełnej zimnej procedury EAP/DHCP zamiast cichego odnowienia autoryzacji w tle.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `authentication timer inactivity 3600 probe` jest znacznie lepsze niż zwykłe `authentication timer inactivity 3600` na portach biurkowych z telefonami IP?',
          a: 'Na porcie telefon+PC odpięcie komputera z gniazda PC w telefonie utrzymuje fizyczne łącze portu w stanie `UP` — więc bez timera bezczynności sesja Data komputera trwałaby bez końca. Zwykłe `inactivity 3600` odłączyłoby cichą stację roboczą nie wysyłającą pakietów przez godzinę, podczas gdy `probe` najpierw wysyła sprawdzenie ARP/ND, utrzymując żywe ciche hosty przy czyszczeniu realnie odpiętych komputerów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przedsiębiorstwo z 60,000 przewodowych punktów końcowych i dwoma ISE PSN powinno ustawiać `Session-Timeout` na `12–24 godziny` (`43200–86400s`) zamiast `1 godziny` (`3600s`)?',
          a: 'Timer 1-godzinny dokłada stale ~`16.7` pełnych sesji EAP-TLS/s (`60,000 / 3600`), zużywając zasoby TLS/AD/CRL na PSN i ryzykując zsynchronizowane burze reautoryzacji po skokach zasilania. Okno `12–24h` utrzymuje bazowy TPS na pomijalnym poziomie, polegając na **CoA** w czasie rzeczywistym (przez pxGrid/EDR/MDM/profilowanie) do odcięcia skompromitowanych urządzeń w kilka sekund.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zmniejszenie `dot1x timeout tx-period 30` + `max-reauth-req 2` do `tx-period 7` + `max-reauth-req 1` wpływa zarówno na laptopy 802.1X, jak i na drukarki bez 802.1X?',
          a: 'Przy `tx-period 7` i `max-reauth-req 1` przełącznik wysyła początkowy `EAP-Request/Identity` w `t=0` oraz jedną próbę w `t=7s`, zgłaszając `agent-not-found` w `t=14s` zamiast czekać 90 sekund — dramatycznie przyspieszając przejścia Guest/Auth-Fail i zapobiegając przestojom wolnych suplikantów, przy zachowaniu wystarczającego okna dla standardowych kart NIC Windows/macOS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie timerów EAPOL, serwerowego Session-Timeout i sond bezczynności',
        objectives: [
          'Zweryfikować `Timeout action: Reauthenticate` vs `Disconnect` za pomocą `Session-Timeout` i `Termination-Action`.',
          'Zmierzyć czas wykrycia `agent-not-found` EAPOL przy `tx-period 7` / `max-reauth-req 1`.'
        ],
        steps: [
          'Skonfiguruj `TPL_TUNED_TIMERS_PORT` na `Gi1/0/8` i sprawdź `show dot1x interface Gi1/0/8 details`.',
          'Wyślij z ISE `Session-Timeout = 120` + `Termination-Action = RADIUS-Request` i zweryfikuj nieprzerwaną ciągłość ruchu po przekroczeniu granicy 2 minut.',
          'Przetestuj działanie `inactivity 3600 probe`, potwierdzając, że sonda ARP odświeża timer dla aktywnego hosta oraz czyści sesję po odłączeniu hosta za pośredniczącym hubem.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. ibns2-linksec-macsec-eap-fallback
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-linksec-macsec-eap-fallback',
    {
      title: 'Узгодження LinkSec / MACsec в IBNS 2.0, fallback EAP і таймаути супплікантів',
      designBrief:
        'Координуйте автентифікацію `access-session` IBNS 2.0 із політикою `linksec policy` (`must-secure` проти `should-secure`), діагностуючи fallback від MKA до нешифрованого доступу, таймаути супплікантів Windows/NAM і конфлікти `multi-domain` телефон + ПК із MACsec.',
      overview:
        'Ввімкнення хостового шифрування 802.1AE усередині кампусу IBNS 2.0 безпосередньо звʼязує автентифікацію Layer 2 `802.1X` із **LinkSec / MKA (MACsec Key Agreement)**: лише після успіху `EAP-TLS` або `TEAP` сервер ISE авторизує `linksec-policy` і передає ключовий матеріал (`MSK`) для узгодження MKA. Проте в наявних кампусах співіснують змішані клієнти — частина працює з AnyConnect Network Access Manager (NAM) або нативними MKA-супплікантами Windows, інші зі звичайним 802.1X без MKA, а безголові пристрої переходять на MAB. Вибір між `linksec policy must-secure` і `should-secure`, а також обробка таймаутів MKA в C3PL визначають, чи немодернізований ноутбук плавно відкотиться на відкритий `should-secure`, чи буде заблокований наглухо.',
      keyConcepts: [
        {
          term: 'Політика IBNS 2.0 `linksec policy` (`must-secure`, `should-secure`, `must-not-secure`)',
          detail:
            '`must-secure` відкидає УВЕСЬ не-MACsec трафік і блокує клієнтів, які не підняли MKA після успішного 802.1X! `should-secure` намагається встановити MKA протягом ~10–15 секунд після EAP-TLS і переходить на відкрите пересилання, якщо клієнт не має суппліканта MKA. `must-not-secure` явно блокує MKA (обовʼязково для старих і не-MACsec пристроїв).'
        },
        {
          term: 'Перевизначення `LinkSec Policy` від ISE (`Cisco-AVPair`)',
          detail:
            'Навіть якщо на порту комутатора задано `linksec policy should-secure`, Cisco ISE може динамічно повертати `Cisco-AVPair = "linksec-policy=must-secure"` (або `must-not-secure`) у Authorization Profile — вимагаючи `must-secure` суворо для ноутбуків Finance/Exec на EAP-TLS, але дозволяючи `must-not-secure` для VoIP-телефонів і принтерів у тій же шафі!'
        },
        {
          term: 'Таймаути MKA та пастки сумісності супплікантів',
          detail:
            'Вбудований у Windows Wired AutoConfig (`dot3svc`) НЕ запускає MKA автоматично на всіх драйверах NIC без стороннього MKA (наприклад, Cisco Secure Client NAM) або сучасних драйверів MKA. У режимі `must-secure` порт логує `Authc Success` для EAP-TLS, проте лишається в `Unauthorized` (`MKA timeout`) — спантеличуючи інженерів, які дивляться лише в ISE Live Logs!'
        },
        {
          term: 'Конфлікт VoIP-телефон + ПК із MACsec (`multi-domain` топологія)',
          detail:
            'IP-телефон стоїть послідовно як 2-портовий L2-міст між Catalyst 9300 і ПК. Оскільки звичайні IP-телефони НЕ проксують і не термінують MKA покроково (а кадри MACsec змінюють EtherType на `0x88E5`!), хостовий MACsec за IP-телефоном не працює, якщо телефон не підтримує MACsec pass-through або ПК не увімкнено напряму в комутатор.'
        },
        {
          term: 'Взаємодія fallback для PXE / Linux / MAB із `linksec`',
          detail:
            'Пристрої, що автентифікуються через MAB, НЕ мають головного ключа сесії EAP `MSK`, тому EAP-MKA на сесіях MAB неможливий. Забезпечте, щоб `policy-map type control subscriber` або ISE AuthZ переводили MAB-порти в `must-not-secure` (або порт мав `should-secure`), і ніколи не ставте `must-secure` глобально!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: у IBNS 2.0 автентифікація `dot1x` та `MKA` виконуються у два тісно звʼязані етапи: Етап 1 завершує `EAP-TLS`/`TEAP`, формуючи `64-байтовий` Master Session Key (`MSK`) на суппліканті та ISE (`MS-MPPE-Recv-Key` / `EAP-Key-Name` передається комутатору в RADIUS `Access-Accept`). Етап 2 запускає агент MKA комутатора з похідним `CAK`/`CKN` відповідно до `access-session` `linksec policy`. При `should-secure`, якщо MKA не отримує жодного `MKPDU` від клієнта за вікно очікування, IOS-XE авторизує порт без шифрування; при `must-secure` невдача встановлення сесії MKA `Secured` примусово зриває авторизацію.',
        'Передумови: перевірте апаратну підтримку портів (`C9200` проти `C9300` проти `C9300X` — багато моделей `C9200L` і старих 1G-портів НЕ підтримують хостовий MACsec на всіх портах, а ліцензія Network Advantage обовʼязкова!), підтвердьте підтримку MKA на драйвері NIC / суппліканті (Cisco Secure Client NAM) і переконайтеся у ВІДСУТНОСТІ проміжних VoIP-телефонів або хабів між портом та хостом MACsec.',
        'Обмеження платформи: Catalyst 9300 (`UADP 2.0`) підтримує `128-бітний` GCM-AES хостовий MACsec (тоді як `C9300X` `UADP 2.0sec` підтримує `256-бітний` GCM-AES-XPN на портах доступу); Catalyst 9200L має обмежений або відсутній хостовий MACsec залежно від SKU і релізу IOS-XE. Увімкнення `must-secure` на непідтримуваній моделі або групі портів викликає помилки апаратного виділення у `FED`.',
        'Попередження про операційний ризик: увімкнення `linksec policy must-secure` у глобальному шаблоні доступу `template` ДО підтвердження 100% готовності MKA на кінцевих пристроях та ізоляції IP-телефонів і принтерів миттєво блокує кожен пристрій на поверсі — попри зелені записи `Authentication Passed` в ISE Live Logs!',
        'Детермінований відкат: переведіть проблемні порти з `must-secure` на `should-secure` (або `must-not-secure` у профілі авторизації ISE / `service-template`), виконайте `clear access-session interface <if>` або `CoA Reauth` та перевірте перехід у `show access-session` зі стану `Authz Failed` / `MKA wait` в `Authorized`.'
      ],
      cliTitles: [
        'Поетапний IBNS 2.0 LinkSec (`should-secure` на порту + динамічне примушування з ISE)',
        'Кореляція таймауту LinkSec / MKA проти успіху EAP-TLS на комутаторі'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/15 details` доводить успіх `dot1x Authc Success` і плавний перехід `Linksec Policy: should-secure (Oper: Unsecured - MKA Peer Not Found)` до нешифрованого доступу замість блокування клієнта без суппліканта MKA.',
      comparisonTable: {
        title: 'Режими IBNS 2.0 `linksec policy` і поведінка fallback',
        headers: ['Політика LinkSec', 'MKA присутній на хості', 'Без суппліканта MKA / таймаут', 'Поведінка MAB-пристроїв'],
        rows: [
          ['`must-secure`', 'Шифрований порт 802.1AE `Authorized`', 'Порт залишається `Unauthorized` (повне блокування!)', 'Заблоковано, якщо ISE не перекриє через `must-not-secure`'],
          ['`should-secure`', 'Шифрований порт 802.1AE `Authorized`', 'Відкочується через ~10–15 с до відкритого `Authorized`', 'Чиста авторизація без шифрування після MAB'],
          ['`must-not-secure`', 'MKA пропускається; відкритий `Authorized`', 'Миттєвий відкритий `Authorized` (нульова затримка MKA)', 'Миттєва відкрита авторизація']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISE RADIUS Live Logs показують зелений `Access-Accept` (EAP-TLS пройдено), але робоча станція не має жодного IP/DHCP-звʼязку на порту `must-secure`',
          causes: [
            'На станції відсутній активний MKA-супплікант (наприклад, працює вбудований Windows `dot3svc` без підтримки MKA замість Cisco Secure Client NAM), тому Етап 2 MKA випадає за таймаутом у `must-secure`.',
            'Між комутатором і ПК стоїть проміжний IP-телефон, що відкидає кадри MACsec `0x88E5` або `01:80:C2:00:00:03` EAPOL/MKA.'
          ],
          resolution: [
            'Виконайте `show access-session interface <if> details` і `show mka sessions`, щоб зафіксувати `Authc Success` у парі з MKA `Wait` / `Failed`.',
            'Змініть політику на `should-secure` (або `must-not-secure` для столів за телефоном) чи розгорніть Cisco Secure Client NAM на безпосередньо підключених станціях.'
          ]
        },
        {
          symptom: 'MKA працює на прямих портах, але додає 12-секундну затримку кожному принтеру на MAB у режимі `should-secure`',
          causes: [
            'Порт або політика ISE зайво запускали оцінювання LinkSec перед очищенням можливості MKA.',
            'Послідовне очікування `tx-period` передувало переходу на MAB.'
          ],
          resolution: [
            'Явно повертайте `Cisco-AVPair = "linksec-policy=must-not-secure"` у профілях авторизації ISE для політик MAB/Printer/IoT.',
            'Переконайтеся, що `IBNS2_CORP_POLICY` запускає `dot1x` + `mab` одночасно (`do-all`) із `tx-period 7`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в ISE RADIUS Live Logs може світитися `Access-Accept` для ноутбука з EAP-TLS, тоді як користувач усе одно не отримує жодного мережевого доступу на порту з `linksec policy must-secure`?',
          a: 'ISE перевіряє лише Етап 1 (`802.1X EAP-TLS`) і повертає `Access-Accept` із похідним `EAP-Key-Name` / `MS-MPPE-Recv-Key` (`MSK`). Етап 2 (узгодження ключів `MKA` на L2) відбувається напряму між комутатором Catalyst і супплікантом ноутбука після цього — тож за відсутності підтримки MKA на ноутбуці `must-secure` блокує трафік на порту комутатора попри успіх в ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'Як повернення атрибута `Cisco-AVPair = "linksec-policy=must-not-secure"` із Cisco ISE усуває таймаути MKA на наявних змішаних портах?',
          a: 'Атрибут RADIUS від ISE динамічно перевизначає локальну політику `linksec policy` порту для конкретної сесії. Повернення `must-not-secure` для принтерів, камер та місць із телефонами повністю пропускає узгодження MKA, дозволяючи залишати `must-secure` або `should-secure` для ноутбуків із NAM на тому ж комутаторі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому хостовий EAP-MKA майже завжди ламається, коли між Catalyst 9300 і корпоративним ноутбуком послідовно підключений IP-телефон?',
          a: 'Стандартний настільний IP-телефон діє як внутрішній 2-портовий комутатор, який зазвичай дропає link-local кадри `01:80:C2:00:00:03` EAPOL/MKA на шляху до ПК — а навіть якщо пропустить, MACsec шифрує L2-навантаження з EtherType `0x88E5` й очікує суміжності точка-точка на L2, якщо тільки телефон явно не підтримує MACsec pass-through.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому при впровадженні хостового MACsec архітектор спершу має розгорнути на портах `linksec policy should-secure`, перш ніж вмикати `must-secure` через профілі авторизації ISE?',
          a: '`should-secure` дозволяє готовим станціям (`Secure Client NAM`) негайно піднімати шифровані сесії 802.1AE, поки немодернізовані клієнти плавно відкочуються у відкритий режим після таймауту MKA. Коли `show macsec summary` підтвердить 100% охоплення у відділі, ISE може вибірково надсилати `must-secure` за групою AD без ризику покласти весь поверх.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спостереження fallback MKA у `should-secure` проти блокування `must-secure` в IOS-XE',
        objectives: [
          'Розрізнити успіх Етапу 1 `dot1x` та fallback Етапу 2 `MKA` за допомогою `show access-session` і `show macsec`.',
          'Продемонструвати перевизначення політики `linksec-policy` із боку ISE.'
        ],
        steps: [
          'Налаштуйте `TPL_ACCESS_LINKSEC_PHASED` (`linksec policy should-secure`) на `Gi1/0/15`.',
          'Підключіть звичайного клієнта EAP-TLS без MKA; переконайтеся, що `show access-session` досягає `Authc Success` і за ~15 секунд переходить у `Oper: Unsecured`.',
          'Тимчасово задайте `linksec policy must-secure` на `Gi1/0/15` та спостерігайте блокування трафіку попри зелені ISE Live Logs, а потім поверніть `should-secure`.'
        ]
      }
    },
    {
      title: 'Negocjacja LinkSec / MACsec w IBNS 2.0, fallback EAP oraz limity czasu suplikantów',
      designBrief:
        'Koordynuj uwierzytelnianie `access-session` IBNS 2.0 z polityką `linksec policy` (`must-secure` vs `should-secure`), diagnozując powrót MKA do ruchu nieszyfrowanego, przekroczenia czasu suplikantów Windows/NAM oraz interakcje telefon + PC MACsec w `multi-domain`.',
      overview:
        'Włączenie szyfrowania 802.1AE od strony hosta w kampusie IBNS 2.0 wiąże uwierzytelnianie Layer 2 `802.1X` bezpośrednio z **LinkSec / MKA (MACsec Key Agreement)**: dopiero po powodzeniu `EAP-TLS` lub `TEAP` serwer ISE autoryzuje `linksec-policy` i przekazuje materiał kluczowy (`MSK`) do negocjacji MKA. Jednak istniejące kampusy łączą mieszane punkty końcowe — część posiada AnyConnect Network Access Manager (NAM) lub natywne suplikanty MKA w Windows, inne używają zwykłego 802.1X bez MKA, a urządzenia bezsuplikantowe spadają do MAB. Wybór między `linksec policy must-secure` a `should-secure` oraz obsługa timeoutu MKA w C3PL przesądzają o tym, czy niezaktualizowany laptop płynnie przejdzie w nieszyfrowany `should-secure`, czy zostanie trwale odcięty.',
      keyConcepts: [
        {
          term: 'Polityka IBNS 2.0 `linksec policy` (`must-secure` vs `should-secure` vs `must-not-secure`)',
          detail:
            '`must-secure` odrzuca CAŁY ruch bez MACsec i blokuje punkty, które nie zestawią MKA po sukcesie 802.1X! `should-secure` próbuje MKA przez ~10–15 sekund po EAP-TLS i przechodzi na przesyłanie otwarte, jeśli klient nie ma suplikanta MKA. `must-not-secure` jawnie blokuje MKA (wymagane dla urządzeń starszych i bez MACsec).'
        },
        {
          term: 'Nadpisanie `LinkSec Policy` przez ISE (`Cisco-AVPair`)',
          detail:
            'Nawet gdy port przełącznika ma `linksec policy should-secure`, Cisco ISE może dynamicznie zwrócić `Cisco-AVPair = "linksec-policy=must-secure"` (lub `must-not-secure`) w Authorization Profile — wymuszając `must-secure` wyłącznie dla laptopów Finance/Exec na EAP-TLS przy pozostawieniu `must-not-secure` dla telefonów VoIP i drukarek w tej samej szafie!'
        },
        {
          term: 'Timeout MKA i pułapki interoperacyjności suplikantów',
          detail:
            'Wbudowany w Windows Wired AutoConfig (`dot3svc`) NIE inicjuje domyślnie MKA na wszystkich sterownikach NIC bez zewnętrznego MKA (np. Cisco Secure Client NAM) lub nowoczesnych sterowników MKA. W trybie `must-secure` port loguje `Authc Success` dla EAP-TLS, lecz pozostaje `Unauthorized` (`MKA timeout`) — myląc inżynierów patrzących tylko w ISE Live Logs!'
        },
        {
          term: 'Konflikt Telefon VoIP + PC MACsec (topologia `multi-domain`)',
          detail:
            'Telefon IP pracuje szeregowo jako 2-portowy mostek L2 między Catalyst 9300 a PC. Ponieważ standardowe telefony IP NIE pośredniczą ani nie zakańczają MKA skok po skoku (a ramki MACsec zmieniają EtherType na `0x88E5`!), MACsec do hosta za telefonem IP zawodzi, chyba że telefon wspiera MACsec pass-through albo PC łączą się bezpośrednio z portem switcha.'
        },
        {
          term: 'Interakcja fallbacku PXE / Linux / MAB z `linksec`',
          detail:
            'Urządzenia uwierzytelniane przez MAB NIE posiadają głównego klucza sesji EAP `MSK`, więc EAP-MKA nie może działać w sesjach MAB. Upewnij się, że `policy-map type control subscriber` lub ISE AuthZ kieruje sesje MAB na `must-not-secure` (albo port ma `should-secure`) — nigdy nie ustawiaj `must-secure` globalnie!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w IBNS 2.0 uwierzytelnianie `dot1x` i `MKA` działają w dwóch ściśle powiązanych etapach: Etap 1 kończy `EAP-TLS`/`TEAP`, tworząc `64-bajtowy` Master Session Key (`MSK`) po stronie suplikanta i ISE (`MS-MPPE-Recv-Key` / `EAP-Key-Name` trafia do przełącznika w RADIUS `Access-Accept`). Etap 2 uruchamia agenta MKA przełącznika z wyprowadzonym `CAK`/`CKN` zgodnie z `access-session` `linksec policy`. W `should-secure`, jeśli MKA nie odbierze żadnych `MKPDU` od klienta w oknie oczekiwania, IOS-XE autoryzuje port jawnie; w `must-secure` brak sesji `Secured` MKA wymusza błąd autoryzacji.',
        'Warunki wstępne: zweryfikuj obsługę sprzętową portów (`C9200` vs `C9300` vs `C9300X` — wiele modeli `C9200L` i starszych portów 1G NIE obsługuje hostowego MACsec na wszystkich portach, a licencja Network Advantage jest obowiązkowa!), sprawdź obsługę MKA na karcie NIC i w suplikancie (Cisco Secure Client NAM) oraz wyklucz szeregowe telefony VoIP lub huby między switchem a hostem MACsec.',
        'Ograniczenia platformy: Catalyst 9300 (`UADP 2.0`) wspiera `128-bitowy` GCM-AES MACsec od strony hosta (podczas gdy `C9300X` `UADP 2.0sec` wspiera `256-bitowy` GCM-AES-XPN na portach dostępowych); Catalyst 9200L ma ograniczoną lub wyłączoną obsługę host-facing MACsec zależnie od SKU i wydania IOS-XE. Włączenie `must-secure` na niewspieranym modelu lub grupie portów powoduje błędy alokacji sprzętowej w `FED`.',
        'Ostrzeżenie o ryzyku operacyjnym: ustawienie `linksec policy must-secure` w globalnym szablonie dostępu `template` PRZED potwierdzeniem 100% gotowości MKA punktów końcowych oraz odizolowaniem telefonów IP i drukarek natychmiast odcina każdy punkt na piętrze — mimo zielonych wpisów `Authentication Passed` w ISE Live Logs!',
        'Deterministyczny rollback: przełącz dotknięte porty z `must-secure` na `should-secure` (lub `must-not-secure` w profilu autoryzacji ISE / `service-template`), wykonaj `clear access-session interface <if>` albo `CoA Reauth` i sprawdź w `show access-session` przejście z `Authz Failed` / `MKA wait` do `Authorized`.'
      ],
      cliTitles: [
        'Etapowy LinkSec IBNS 2.0 (`should-secure` na porcie + dynamiczne wymuszanie z ISE)',
        'Korelacja timeoutu LinkSec / MKA z sukcesem EAP-TLS na przełączniku'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/15 details` dowodzi czystego `dot1x Authc Success`, podczas gdy `Linksec Policy: should-secure (Oper: Unsecured - MKA Peer Not Found)` łagodnie cofnął się do ruchu nieszyfrowanego zamiast odcinać punkt bez suplikanta MKA.',
      comparisonTable: {
        title: 'Tryby `linksec policy` IBNS 2.0 oraz zachowanie fallback',
        headers: ['Polityka LinkSec', 'Obecny MKA na hoście', 'Brak suplikanta MKA / timeout', 'Zachowanie urządzeń MAB'],
        rows: [
          ['`must-secure`', 'Szyfrowany port 802.1AE `Authorized`', 'Port zostaje `Unauthorized` (pełna blokada!)', 'Blokowane, chyba że ISE nadpisze przez `must-not-secure`'],
          ['`should-secure`', 'Szyfrowany port 802.1AE `Authorized`', 'Po ~10–15 s cofa do jawnego `Authorized`', 'Autoryzowane jawnie bez przeszkód po MAB'],
          ['`must-not-secure`', 'MKA pomijane; jawny `Authorized`', 'Natychmiastowy jawny `Authorized` (zero zwłoki MKA)', 'Autoryzowane jawnie natychmiast']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISE RADIUS Live Logs pokazują zielony `Access-Accept` (EAP-TLS zaliczony), a mimo to stacja robocza nie ma żadnej łączności IP/DHCP na porcie `must-secure`',
          causes: [
            'Stacja nie posiada aktywnego suplikanta obsługującego MKA (np. używa natywnego Windows `dot3svc` bez MKA zamiast Cisco Secure Client NAM), więc Etap 2 MKA wygasa w `must-secure`.',
            'Pomiędzy przełącznikiem a PC stoi telefon IP, odrzucający ramki MACsec `0x88E5` lub `01:80:C2:00:00:03` EAPOL/MKA.'
          ],
          resolution: [
            'Uruchom `show access-session interface <if> details` i `show mka sessions`, aby potwierdzić `Authc Success` zestawione z MKA `Wait` / `Failed`.',
            'Zmień politykę na `should-secure` (lub `must-not-secure` dla biurek z telefonem) albo wdróż Cisco Secure Client NAM na bezpośrednio wpiętych stacjach.'
          ]
        },
        {
          symptom: 'MKA działa na portach bezpośrednich, ale dodaje 12-sekundowe opóźnienie każdemu rozruchowi drukarki MAB na porcie `should-secure`',
          causes: [
            'Port lub polityka ISE zbędnie uruchamiały ocenę LinkSec przed wykluczeniem możliwości MKA.',
            'Sekwencyjne oczekiwanie `tx-period` poprzedzało przejście na MAB.'
          ],
          resolution: [
            'Zwracaj jawnie `Cisco-AVPair = "linksec-policy=must-not-secure"` w profilach autoryzacji ISE dla polityk MAB/Printer/IoT.',
            'Upewnij się, że `IBNS2_CORP_POLICY` wykonuje `dot1x` + `mab` równolegle (`do-all`) z `tx-period 7`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w ISE RADIUS Live Logs może widnieć `Access-Accept` dla laptopa z EAP-TLS, podczas gdy użytkownik nadal ma zerowy dostęp do sieci na porcie z `linksec policy must-secure`?',
          a: 'ISE waliduje wyłącznie Etap 1 (`802.1X EAP-TLS`) i zwraca `Access-Accept` wraz z wyprowadzonym `EAP-Key-Name` / `MS-MPPE-Recv-Key` (`MSK`). Etap 2 (uzgodnienie kluczy `MKA` w warstwie 2) zachodzi później bezpośrednio między przełącznikiem Catalyst a suplikantem laptopa — jeśli więc laptop nie obsługuje MKA, `must-secure` blokuje ruch na porcie mimo sukcesu w ISE.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób zwrócenie `Cisco-AVPair = "linksec-policy=must-not-secure"` z Cisco ISE eliminuje timeouty MKA na istniejących portach mieszanych?',
          a: 'Atrybut RADIUS z ISE dynamicznie nadpisuje skonfigurowaną na porcie politykę `linksec policy` dla tej konkretnej sesji. Zwrócenie `must-not-secure` dla drukarek, kamer i gniazd z telefonami całkowicie pomija negocjację MKA, pozwalając jednocześnie wymuszać `must-secure` lub `should-secure` na bezpośrednio podpiętych laptopach z MKA.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego hostowy EAP-MKA niemal zawsze zawodzi, gdy pomiędzy Catalyst 9300 a firmowym laptopem szeregowo wpięty jest telefon IP?',
          a: 'Standardowe biurkowe telefony IP działają jak wewnętrzny 2-portowy przełącznik, który zwykle wycina lokalne ramki `01:80:C2:00:00:03` EAPOL/MKA kierowane do PC — a nawet gdyby je przepuścił, MACsec szyfruje ładunek L2 z EtherType `0x88E5` i oczekuje przyległości punkt-punkt L2, o ile telefon nie posiada jawnego wsparcia MACsec pass-through.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przy wdrażaniu hostowego MACsec architekt powinien najpierw wdrożyć na portach `linksec policy should-secure`, zanim wymusi `must-secure` przez profile autoryzacji ISE?',
          a: '`should-secure` pozwala punktom z MKA (`Secure Client NAM`) natychmiast zestawiać szyfrowane sesje 802.1AE, podczas gdy nieuaktualnione urządzenia płynnie przechodzą na ruch otwarty po wygaśnięciu oczekiwania MKA. Gdy `show macsec summary` potwierdzi 100% adopcji w dziale, ISE może selektywnie wysyłać `must-secure` per grupa AD bez ryzyka paraliżu całego piętra.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obserwacja fallbacku MKA w `should-secure` vs blokady `must-secure` na IOS-XE',
        objectives: [
          'Zweryfikować sukces Etapu 1 `dot1x` wobec fallbacku Etapu 2 `MKA` przy użyciu `show access-session` i `show macsec`.',
          'Zademonstrować działanie nadpisania `linksec-policy` przez ISE.'
        ],
        steps: [
          'Skonfiguruj `TPL_ACCESS_LINKSEC_PHASED` (`linksec policy should-secure`) na `Gi1/0/15`.',
          'Podłącz zwykłego klienta EAP-TLS bez MKA; sprawdź w `show access-session` osiągnięcie `Authc Success` oraz przejście w `Oper: Unsecured` po ~15 sekundach.',
          'Tymczasowo włącz `linksec policy must-secure` na `Gi1/0/15` i zaobserwuj blokadę ruchu mimo zielonych logów ISE Live Logs, po czym przywróć `should-secure`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. ibns2-voip-printers-cameras-silent-hosts
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-voip-printers-cameras-silent-hosts',
    {
      title: 'Тихі хости, безголові принтери, IP-камери та стійкість підключення застарілого IoT',
      designBrief:
        'Розвʼязуйте блокування тихих хостів на боці комутаторів Catalyst 9000 IOS-XE — обслуговуючи принтери зі статичним IP, ПК із Wake-on-LAN і пасивні сенсори, що не шлють початкових кадрів, через `device-tracking` (`data-glean`), механіку тригерів `mab` і посилені межі портів IoT MAB.',
      overview:
        'Звичайний MAB (`MAC Authentication Bypass`) спрацьовує ЛИШЕ тоді, коли комутатор реально *отримує Ethernet-кадр* від підключеної кінцевої точки — отже будь-який «тихий хост» (резервний принтер очікування, контролер BMS зі статичним IP в очікуванні опитування SNMP/Modbus, спляча станція Wake-on-LAN при піднятті лінку або промисловий зчитувач, що лише слухає) ніколи не запускає MAB і лишається назавжди невидимим у Closed Mode! Підключення тихих хостів на Catalyst 9200/9300 потребує розуміння IOS-XE `device-tracking` (`data-glean` / тригери ARP), правил `ip helper-address` і Wake-on-LAN до автентифікації, компромісів `authentication open` для пасивних приймачів та жорсткого стримування підміни MAC на портах IoT.',
      keyConcepts: [
        {
          term: 'Чому класичний MAB пропускає тихих хостів при піднятті лінку',
          detail:
            'На відміну від 802.1X, де комутатор сам ініціює `EAP-Request/Identity` при піднятті лінку, MAB повністю пасивний: він чекає бодай один вхідний кадр (`ARP`, `DHCP`, `LLDP`, `GARP`), аби дізнатися MAC-адресу джерела перед відправкою `Access-Request` до ISE. Тихий принтер зі статичним IP, що мовчить при завантаженні, залишається мертвим нескінченно!'
        },
        {
          term: '`device-tracking` (`data-glean`, ARP/DHCP Snooping) і виявлення тихих хостів',
          detail:
            'Політика `device-tracking policy` на Catalyst 9000 (`tracking enable`, `data-glean log-only` або `recovery dhcp/arp`) заповнює таблицю відповідності IP-до-MAC, необхідну для `dACL` (заміна старого `ip device tracking`). Для абсолютно тихих хостів на неавторизованому Closed-порту памʼятайте: `data-glean` бачить лише вхідні пакети — вихідні опитування сервера все одно блокуються, доки хост сам не відповість або не надішле GARP!'
        },
        {
          term: 'Пастки Wake-on-LAN (WoL) та односпрямованого пре-авт трафіку',
          detail:
            'Магічні пакети (`UDP 7/9` directed broadcast або L2 `0x0842`), надіслані з серверів SCCM/керування до сплячих ПК, губляться у Closed Mode, оскільки спляча мережева карта не шле жодного кадру EAPOL/MAB (`Unauthorized` порт блокує і вихід із комутатора, якщо не застосовані `authentication open` чи спеціальні профілі!).'
        },
        {
          term: 'Захист портів MAB безголових принтерів і камер (`single-host` + `dACL` + `DAI`)',
          detail:
            'Оскільки MAB спирається виключно на легко підроблюваний MAC-адрес, НІКОЛИ не давайте принтеру чи IP-камері широкий доступ до підмережі! Застосовуйте `host-mode single-host`, `violation restrict`, хірургічно вузький `dACL` лише до IP/портів сервера друку або NVR (`TCP 9100`, `RTSP 554`) і `ip dhcp snooping` + `DAI`.'
        },
        {
          term: '`mab request format attribute 32 vlan` та синхронізація профілювання CoA',
          detail:
            'Забезпечте передачу точних атрибутів VLAN/NAS через `mab` і `radius-server vsa send authentication`, щоб ISE коректно корелював дані CDP/LLDP/DHCP/SNMP порту; якщо безголовий пристрій спершу отримав обмежений VLAN/dACL профілювання до завершення DHCP, ISE надішле `CoA Reauth` після визначення профілю.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: у Closed Mode (`access-session closed`) IOS-XE блокує ЯК вхідні, ТАК І вихідні кадри даних на порту `Unauthorized` (крім `EAPOL`, `CDP`, `LLDP`, `STP`). Відповідно сервер, який намагається опитати повністю тихий пристрій зі статичним IP у Closed Mode, не отримає ARP-відповіді — навіть якщо адміністратор пропише статичний ARP — бо вихідні ARP/unicast-кадри в бік тихого хоста відкидаються на порту комутатора раніше, ніж хост зможе випромінити хоч один кадр для запуску MAB! Вирішення потребує або налаштування на хості періодичного GARP/DHCP/NTP/syslog, або `Low-Impact Mode` / `authentication open` зі статичним ACL в ізольованому IoT VLAN.',
        'Передумови: перед переведенням шаф із IoT/принтерами/BMS у Closed Mode зберіть 7 днів трафіку в Monitor Mode для виявлення абсолютно мовчазних статичних IP (`0` кадрів після підняття лінку), увімкніть `device-tracking` глобально/на VLAN (`device-tracking policy DT_CORP_ACCESS`) і перевірте `ip helper-address` та довіру DHCP snooping на аплінках.',
        'Обмеження платформи: база `device-tracking` (`SISF`) на Catalyst 9200/9300 за замовчуванням має відносно малі ліміти записів MAC/IP на порт (`~4–16`); на портах віртуалізованих контролерів чи багатомодульних IP-камер із співпроцесорами відеоаналітики обережно налаштуйте `limit address-count`, щоб легітимні вторинні IP не відкидалися `SISF` до інсталяції `dACL`.',
        'Попередження про операційний ризик: постійне зняття `access-session closed` (`Monitor Mode`) на настінних камерах чи принтерах у публічних холах задля опитування тихих пристроїв залишає ці розетки повністю відкритими для підключення стороннього ноутбука (`MAC` spoofing + сніфінг). Завжди віддавайте перевагу налаштуванню періодичного вихідного keepalive (`NTP`/`SNMP trap`/`DHCP`) на камері чи принтері, щоб MAB стартував у Closed Mode.',
        'Детермінований відкат: якщо тихий медичний чи індустріальний контролер перестає відповідати після переходу в Closed Mode, призначте порту `TPL_IOT_LOW_IMPACT` (із вузьким `ACL_IOT_PREAUTH`, що дозволяє лише керуючу підмережу контролера) або тимчасово переведіть окремий порт на `TPL_PHASE1_MONITOR`, плануючи перехід пристрою на DHCP/NTP.'
      ],
      cliTitles: [
        'Посилений шаблон IoT / принтера / камери та політика Device-Tracking',
        'Перевірка привʼязок Device-Tracking, стану MAB та застосування IoT dACL'
      ],
      expected:
        'Simulated evidence: `show device-tracking database interface GigabitEthernet1/0/26` підтверджує стан `REACHABLE` для `10.40.10.22` (`001b.c508.3310`), даючи змогу `show access-session` привʼязати `xACSACLx-IP-DACL_AXIS_CAMERAS-66c114b0` у режимі `host-mode single-host` та `mab Authc Success`.',
      comparisonTable: {
        title: 'Стратегії підключення тихих хостів і IoT в IBNS 2.0',
        headers: ['Клас пристрою', 'Профіль трафіку при піднятті лінку', 'Рекомендований шаблон IBNS 2.0', 'Захист від спуфінгу / злому'],
        rows: [
          ['IP-камери / принтери (DHCP)', 'Шлють `DHCP Discover` + ARP одразу при старті', 'Closed Mode + `single-host` + паралельний `dot1x`/`mab`', 'Точковий `dACL` (лише NVR/сервер друку) + `DAI`/DHCP Snooping + ISE Profiling'],
          ['Тихий хост зі статичним IP (нуль Tx)', 'Генерує НУЛЬ кадрів до зовнішнього опитування', 'Увімкніть NTP/GARP/Syslog на хості АБО ізольований порт Low-Impact ACL', 'Ніколи не тримайте у широкому Corp VLAN; ізолюйте в окремому IoT VLAN + ACL'],
          ['Спляча станція Wake-on-LAN', 'NIC спить у S3/S5; ігнорує EAPOL і мовчить', 'Заплановане пробудження BIOS або виділений ACL для WoL', 'Тримайте `multi-domain` + `closed` на робочих столах; перевірте режим NIC WoL'],
          ['Медприлади / СКУД із підтримкою 802.1X', 'Підтримують EAP-TLS із сертифікатом пристрою', 'Closed Mode + `dot1x` (`EAP-TLS`) + `single-host`', 'Найсильніший захист: повністю усуває підміну MAC в MAB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Складський етикетковий принтер зі статичним IP підключений (`link up/up`), але `show access-session` показує нуль сесій і завдання друку падають по таймауту',
          causes: [
            'Принтер стартує зі статичним IP і не шле жодного пакета GARP, DHCP чи LLDP, доки до нього не звернуться, тож MAB не бачить MAC джерела у Closed Mode.',
            'Порт перебуває в `access-session closed`, відкидаючи вхідні ARP-запити від сервера друку ще до досягнення принтера.'
          ],
          resolution: [
            'Перевірте через `show access-session interface <if>` (порожня сесія) і `show mac address-table interface <if>` (відсутній MAC!).',
            'Увімкніть DHCP-резервацію або періодичне вихідне опитування NTP/SNMP *з* принтера, щоб він випромінив кадр при старті, або перенесіть окрему розетку на ізольований Low-Impact IoT шаблон.'
          ]
        },
        {
          symptom: 'IP-камера проходить MAB (`Status: Authorized`), але трафік `dACL` працює нестабільно, бо комутатор показує `IPv4 Address: Unknown`',
          causes: [
            '`device-tracking` (`SISF`) вимкнений або досяг `limit address-count`, через що IOS-XE не може привʼязати IP-адресу камери до правил динамічного `dACL`.',
            'Камера працює зі статичним IP, не оновлюючи таблиць ARP/DHCP snooping.'
          ],
          resolution: [
            'Виконайте `show device-tracking database interface <if>`, перевіривши вивчення `IPv4 Address` і стан `REACHABLE`.',
            'Привʼяжіть `device-tracking policy DT_ACCESS_IOT` до VLAN і переконайтеся, що `data-glean` / `arp` заповнюють запис.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому повністю тихий пристрій зі статичним IP, підключений до порту Catalyst 9300 у режимі `access-session closed`, не проходить автентифікацію навіть тоді, коли сервер активно пінгує або опитує його?',
          a: 'У Closed Mode комутатор блокує ЯК вхідний, ТАК І вихідний трафік даних/ARP на порту `Unauthorized` (за винятком `EAPOL`, `CDP`, `LLDP`, `STP`). Оскільки ARP-запит від сервера відкидається на виході порту ще до потрапляння на тихий пристрій, пристрій ніколи не надсилає пакет-відповідь — тож MAB так і не бачить MAC-адреси джерела для запуску RADIUS.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `show access-session` іноді показує `Status: Authorized` для MAB-пристрою, тоді як трафік `dACL` все одно блокується, доки `device-tracking` не вивчить його IP?',
          a: 'ISE `dACL` компілює індивідуальні апаратні ACE-правила, привʼязані до IPv4/IPv6-адреси джерела пристрою (`permit tcp host 10.40.10.22 ...`). Якщо `device-tracking` (`SISF`) вимкнений або ще не зафіксував ARP/DHCP-пакет для заповнення `IPv4 Address`, IOS-XE не може встановити дозвільні ACE `dACL` для конкретного хоста в UADP TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Як захистити MAB-порт IP-камери так, щоб зловмисник не зміг просто відключити камеру, підмінити її MAC на своєму ноутбуці та отримати доступ до корпоративних серверів?',
          a: 'Поєднайте чотири рівні захисту: (1) `host-mode single-host` + `violation restrict`, (2) вузький `dACL`, що дозволяє *тільки* `RTSP/HTTPS` на IP відеореєстратора NVR (блокуючи доступ до корпоративу/AD/DNS), (3) `ISE Profiling` + `Anomaly Detection` із миттєвим CoA-карантином при зміні відбитків OUI/DHCP/HTTP/TTL на Windows/macOS та (4) сповіщення `CDP/LLDP` + фізичної безпеки при падінні лінку.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому переведення принтерів зі статичними IP на DHCP-резервації (`MAB + DHCP Option` відбитки) значно надійніше в IBNS 2.0, ніж локально задані статичні IP?',
          a: 'DHCP негайно генерує кадри `DHCP Discover` при піднятті лінку (розбудивши MAB менш ніж за 500 мс), напряму передає атрибути DHCP Option `12/55/60` до Cisco ISE Profiling через `ip helper-address`, детерміновано оновлює таблиці IOS-XE `device-tracking` і `DHCP Snooping` та повністю виключає проблему тихих хостів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення й усунення блокування тихого хоста та перевірка SISF `device-tracking`',
        objectives: [
          'Побачити, чому хост зі статичним IP та нульовою передачею кадрів не проходить MAB у Closed Mode.',
          'Перевірити заповнення привʼязки `device-tracking` і застосування вузького `dACL` у `single-host`.'
        ],
        steps: [
          'Застосуйте `TPL_IOT_CAMERA_PRINTER` (`access-session closed` + `single-host`) на `Gi1/0/26` і підключіть хост зі статичним IP, що не надсилає стартових ARP/DHCP.',
          'Переконайтеся, що `show access-session interface Gi1/0/26` показує нуль сесій навіть при пінгуванні хоста з інтерфейсу SVI.',
          'Надішліть єдиний пакет GARP/DHCP від хоста, перевірте успіх MAB за <2 с і підтвердьте статус `REACHABLE` у `show device-tracking database interface Gi1/0/26`.'
        ]
      }
    },
    {
      title: 'Ciche hosty, drukarki bez suplikanta, kamery IP i niezawodne wdrażanie starszego IoT',
      designBrief:
        'Rozwiązuj blokady cichych hostów po stronie przełączników Catalyst 9000 IOS-XE — obsługując drukarki ze statycznym IP, komputery Wake-on-LAN i pasywne czujniki nie wysyłające początkowych ramek poprzez `device-tracking` (`data-glean`), mechanikę wyzwalaczy `mab` i utwardzone granice portów IoT MAB.',
      overview:
        'Standardowy MAB (`MAC Authentication Bypass`) uruchamia się WYŁĄCZNIE wtedy, gdy przełącznik faktycznie *odbierze ramkę Ethernet* od podpiętego punktu końcowego — co oznacza, że każdy „cichy host” (zapasowa drukarka w trybie czuwania, sterownik BMS ze statycznym IP czekający na odpytywanie SNMP/Modbus, uśpiony komputer Wake-on-LAN przy podniesieniu łącza czy przemysłowy czytnik tylko nasłuchujący) nigdy nie inicjuje MAB i pozostaje na stałe niewidoczny w Closed Mode! Obsługa cichych hostów na Catalyst 9200/9300 wymaga zrozumienia IOS-XE `device-tracking` (`data-glean` / wyzwalacze ARP), reguł przedautoryzacyjnych `ip helper-address` / Wake-on-LAN, kompromisów `authentication open` dla odbiorników pasywnych oraz twardego ograniczania spoofingu MAC na portach IoT.',
      keyConcepts: [
        {
          term: 'Dlaczego klasyczny MAB pomija ciche hosty przy podniesieniu łącza',
          detail:
            'W przeciwieństwie do 802.1X, gdzie przełącznik inicjuje `EAP-Request/Identity` po podniesieniu linku, MAB jest całkowicie pasywny: czeka na choćby jedną przychodzącą ramkę (`ARP`, `DHCP`, `LLDP`, `GARP`), aby poznać źródłowy MAC przed wysłaniem `Access-Request` do ISE. Cicha drukarka ze statycznym IP milcząca po rozruchu pozostaje martwa bez końca!'
        },
        {
          term: '`device-tracking` (`data-glean`, ARP/DHCP Snooping) i wykrywanie cichych hostów',
          detail:
            'Polityka `device-tracking policy` na Catalyst 9000 (`tracking enable`, `data-glean log-only` lub `recovery dhcp/arp`) buduje tablicę wiązań IP-do-MAC niezbędną dla `dACL` (następca `ip device tracking`). W przypadku czysto cichych hostów na nieautoryzowanym porcie Closed pamiętaj, że `data-glean` widzi tylko ruch przychodzący — wychodzące odpytywanie z serwera nadal spada, dopóki host nie odpowie lub nie wyśle GARP!'
        },
        {
          term: 'Pułapki Wake-on-LAN (WoL) i ruchu jednokierunkowego przed autoryzacją',
          detail:
            'Magiczne pakiety (`UDP 7/9` directed broadcast lub L2 `0x0842`) wysyłane z serwerów SCCM/zarządzania do uśpionych PC zawodzą w Closed Mode, ponieważ uśpiona karta NIC nie wysyła żadnych ramek EAPOL/MAB (port `Unauthorized` blokuje też ruch wychodzący ze switcha bez `authentication open` lub dedykowanych profili!).'
        },
        {
          term: 'Utwardzanie portów MAB bezsuplikantowych drukarek i kamer (`single-host` + `dACL` + `DAI`)',
          detail:
            'Ponieważ MAB opiera się wyłącznie na łatwym do podrobienia adresie MAC, NIGDY nie autoryzuj drukarki ani kamery IP z szerokim dostępem do podsieci! Wymuszaj `host-mode single-host`, `violation restrict`, chirurgiczną `dACL` dopuszczającą wyłącznie IP/porty serwera druku lub NVR (`TCP 9100`, `RTSP 554`) oraz `ip dhcp snooping` + `DAI`.'
        },
        {
          term: '`mab request format attribute 32 vlan` i synchronizacja profilowania CoA',
          detail:
            'Upewnij się, że `mab` wysyła poprawne atrybuty VLAN/NAS wraz z `radius-server vsa send authentication`, aby ISE precyzyjnie korelował kontekst CDP/LLDP/DHCP/SNMP portu; jeśli bezsuplikantowe urządzenie trafi najpierw do zawężonego VLAN/dACL profilowania przed zakończeniem DHCP, ISE wyśle `CoA Reauth` po rozpoznaniu profilu.'
          }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w Closed Mode (`access-session closed`) IOS-XE blokuje ZARÓWNO ruch wejściowy, JAK I wyjściowy danych na porcie `Unauthorized` (z wyjątkiem `EAPOL`, `CDP`, `LLDP`, `STP`). W rezultacie serwer próbujący odpytać całkowicie ciche urządzenie ze statycznym IP na porcie Closed Mode nie dostanie odpowiedzi ARP — nawet jeśli inżynier doda statyczny wpis ARP — ponieważ wychodzące ramki ARP/unicast w kierunku cichego hosta są odrzucane na porcie switcha, zanim host wyemituje pojedynczą ramkę wyzwalającą MAB! Obsługa absolutnie milczących hostów wymaga albo włączenia okresowego GARP/DHCP/NTP/syslog na hoście, albo izolowanego trybu `Low-Impact Mode` / `authentication open` ze statyczną ACL w wydzielonym IoT VLAN.',
        'Warunki wstępne: przed przełączeniem szaf IoT/drukarek/BMS w Closed Mode zbierz 7 dni ruchu w Monitor Mode w celu wyłapania bezruchowych urządzeń statycznych (`0` ramek po podniesieniu łącza), włącz `device-tracking` globalnie lub per VLAN (`device-tracking policy DT_CORP_ACCESS`) oraz potwierdź `ip helper-address` i zaufane porty DHCP snooping na uplinkach.',
        'Ograniczenia platformy: baza `device-tracking` (`SISF`) na Catalyst 9200/9300 domyślnie ma niskie limity wpisów MAC/IP na port (`~4–16`); na portach podłączających zwirtualizowane urządzenia lub kamery IP z koprocesorami analityki wideo ostrożnie dobierz `limit address-count`, aby legalne wtórne adresy IP nie zostały odrzucone przez `SISF` przed instalacją `dACL`.',
        'Ostrzeżenie o ryzyku operacyjnym: stałe wyłączenie `access-session closed` (`Monitor Mode`) na naściennych kamerach czy drukarkach w ogólnodostępnych holach tylko po to, by odpytywać ciche hosty, pozostawia te gniazda całkowicie otwarte na podmianę przez obcy laptop (spoofing `MAC` + podsłuch). Preferuj włączenie cyklicznych komunikatów wychodzących (`NTP`/`SNMP trap`/`DHCP`) w kamerze lub drukarce, aby MAB startował natychmiast w Closed Mode.',
        'Deterministyczny rollback: jeśli cichy sterownik medyczny lub przemysłowy przestaje odpowiadać po przejściu na Closed Mode, przypisz mu `TPL_IOT_LOW_IMPACT` (z ciasną `ACL_IOT_PREAUTH` dopuszczającą wyłącznie podsieć systemu zarządzania sterownikiem) albo tymczasowo przełącz ten pojedynczy port na `TPL_PHASE1_MONITOR`, planując zmianę konfiguracji urządzenia na DHCP/NTP.'
      ],
      cliTitles: [
        'Utwardzony szablon IoT / drukarki / kamery oraz polityka Device-Tracking',
        'Weryfikacja powiązań Device-Tracking, stanu MAB i egzekwowania IoT dACL'
      ],
      expected:
        'Simulated evidence: `show device-tracking database interface GigabitEthernet1/0/26` potwierdza status `REACHABLE` dla `10.40.10.22` (`001b.c508.3310`), umożliwiając `show access-session` przypięcie `xACSACLx-IP-DACL_AXIS_CAMERAS-66c114b0` w trybie `host-mode single-host` i `mab Authc Success`.',
      comparisonTable: {
        title: 'Strategie wdrażania cichych hostów i IoT w IBNS 2.0',
        headers: ['Klasa urządzenia', 'Profil ruchu przy podniesieniu łącza', 'Zalecany wzorzec IBNS 2.0', 'Ochrona przed spoofingiem / nadużyciem'],
        rows: [
          ['Kamery IP / drukarki (DHCP)', 'Wysyłają `DHCP Discover` + ARP natychmiast po starcie', 'Closed Mode + `single-host` + równoległe `dot1x`/`mab`', 'Precyzyjna `dACL` (tylko NVR/serwer druku) + `DAI`/DHCP Snooping + ISE Profiling'],
          ['Cichy host ze statycznym IP (zero Tx)', 'Wysyła ZERO ramek do czasu odpytania z zewnątrz', 'Włącz NTP/GARP/Syslog na hoście ALBO izolowany port Low-Impact ACL', 'Nigdy w szerokim Corp VLAN; izoluj w dedykowanym IoT VLAN + ACL'],
          ['Uśpiona stacja Wake-on-LAN', 'NIC śpi w S3/S5; ignoruje EAPOL i milczy', 'Zdalne wybudzanie poza pasmem/harmonogramem BIOS albo dedykowana ACL', 'Utrzymuj `multi-domain` + `closed` na biurkach; zweryfikuj niski pobór NIC WoL'],
          ['Sprzęt medyczny / SKD z 802.1X', 'Obsługuje EAP-TLS z certyfikatem urządzenia', 'Closed Mode + `dot1x` (`EAP-TLS`) + `single-host`', 'Najsilniejsze zabezpieczenie: całkowicie eliminuje spoofing MAC w MAB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Magazynowa drukarka etykiet ze statycznym IP jest podłączona (`link up/up`), lecz `show access-session` pokazuje zero sesji i wydruki wygasają po czasie',
          causes: [
            'Drukarka uruchamia się ze statycznym IP i nie wysyła żadnych ramek GARP, DHCP ani LLDP przed pierwszym zapytaniem, więc MAB nie widzi źródłowego MAC w Closed Mode.',
            'Port ma `access-session closed`, odrzucając przychodzące pakiety ARP z serwera druku zanim dotrą do drukarki.'
          ],
          resolution: [
            'Sprawdź w `show access-session interface <if>` (pusta sesja) oraz `show mac address-table interface <if>` (brak MAC!).',
            'Włącz rezerwację DHCP lub okresowe wychodzące zapytania NTP/SNMP *z* drukarki, aby wysłała ramkę przy starcie, albo przenieś to konkretne gniazdo na izolowany szablon Low-Impact IoT.'
          ]
        },
        {
          symptom: 'Kamera IP przechodzi MAB (`Status: Authorized`), ale ruch `dACL` zawodzi sporadycznie, bo przełącznik pokazuje `IPv4 Address: Unknown`',
          causes: [
            '`device-tracking` (`SISF`) jest wyłączony lub osiągnął `limit address-count`, uniemożliwiając IOS-XE powiązanie adresu IP kamery z dynamicznymi regułami `dACL`.',
            'Kamera nadaje ze statycznym IP bez wyzwalania aktualizacji ARP/DHCP snooping.'
          ],
          resolution: [
            'Uruchom `show device-tracking database interface <if>`, weryfikując nauczenie `IPv4 Address` oraz stan `REACHABLE`.',
            'Podepnij `device-tracking policy DT_ACCESS_IOT` do VLAN i potwierdź, że `data-glean` / `arp` wypełniają tabelę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego całkowicie ciche urządzenie ze statycznym IP podpięte do portu Catalyst 9300 w trybie `access-session closed` nie uwierzytelni się nawet wtedy, gdy serwer aktywnie je pinguje lub odpytuje?',
          a: 'W Closed Mode przełącznik blokuje ZARÓWNO ruch przychodzący, jak i wychodzący danych/ARP na porcie `Unauthorized` (z wyjątkiem `EAPOL`, `CDP`, `LLDP`, `STP`). Ponieważ żądanie ARP serwera zostaje odrzucone na wyjściu przełącznika przed dotarciem do cichego urządzenia, urządzenie nigdy nie wysyła ramki odpowiedzi — przez co MAB nigdy nie obserwuje źródłowego MAC do zainicjowania RADIUS.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `show access-session` czasem pokazuje `Status: Authorized` dla urządzenia MAB, podczas gdy ruch `dACL` nadal jest blokowany, dopóki `device-tracking` nie pozna jego adresu IP?',
          a: 'Lista `dACL` z ISE kompiluje per-użytkownikowe wpisy sprzętowe ACL zakotwiczone na źródłowym adresie IPv4/IPv6 punktu końcowego (`permit tcp host 10.40.10.22 ...`). Jeśli `device-tracking` (`SISF`) jest wyłączony lub nie przechwycił pakietu ARP/DHCP do wypełnienia `IPv4 Address`, IOS-XE nie może zainstalować reguł zezwalających `dACL` dla tego hosta w UADP TCAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zabezpieczyć port kamery IP uwierzytelnianej przez MAB, aby atakujący nie mógł po prostu odpiąć kamery, podrobić jej MAC na laptopie i wejść do serwerów firmowych?',
          a: 'Połącz cztery warstwy kontroli: (1) `host-mode single-host` + `violation restrict`, (2) zawężoną `dACL` zezwalającą *wyłącznie* na `RTSP/HTTPS` do adresu NVR (blokując ruch korporacyjny/AD/DNS), (3) `ISE Profiling` + `Anomaly Detection` wyzwalające kwarantannę CoA przy zmianie sygnatury OUI/DHCP/HTTP/TTL na Windows/macOS oraz (4) alerty `CDP/LLDP` i ochrony fizycznej przy zaniku łącza.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego konwersja drukarek ze statycznych IP na rezerwacje DHCP (`MAB + DHCP Option` fingerprinting) jest znacznie odporniejsza w IBNS 2.0 niż utrzymywanie lokalnych statycznych IP?',
          a: 'DHCP natychmiast generuje ramki `DHCP Discover` przy podniesieniu łącza (wybudzając MAB w <500 ms), dostarcza atrybuty DHCP Option `12/55/60` wprost do Cisco ISE Profiling poprzez `ip helper-address`, deterministycznie aktualizuje tabele IOS-XE `device-tracking` oraz `DHCP Snooping` i eliminuje blokady cichych hostów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie i usunięcie blokady cichego hosta oraz weryfikacja SISF `device-tracking`',
        objectives: [
          'Zaobserwować, dlaczego host ze statycznym IP i zerową transmisją TX nie uruchamia MAB w Closed Mode.',
          'Zweryfikować uzupełnianie wiązań `device-tracking` i egzekwowanie precyzyjnej `dACL` pod `single-host`.'
        ],
        steps: [
          'Przypisz `TPL_IOT_CAMERA_PRINTER` (`access-session closed` + `single-host`) do `Gi1/0/26` i podłącz host ze statycznym IP z wyłączonym startowym ARP/DHCP.',
          'Potwierdź, że `show access-session interface Gi1/0/26` wykazuje zero sesji nawet podczas pingowania hosta z interfejsu SVI.',
          'Wyzwól pojedynczy pakiet GARP/DHCP z punktu końcowego, potwierdź sukces MAB w <2 s i zweryfikuj status `REACHABLE` w `show device-tracking database interface Gi1/0/26`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. ibns2-switch-triage-debug-rad-eap
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-switch-triage-debug-rad-eap',
    {
      title: 'Діагностика NAC на живому комутаторі: show access-session, debug dot1x/mab/radius і умовні дебаги',
      designBrief:
        'Виконуйте безпечну для CPU форензичну діагностику NAC на завантажених комутаторах Catalyst 9000 за допомогою умовних фільтрів (`debug platform condition interface` / MAC), `show access-session event-log` і розшифрування помилок EPM/dACL.',
      overview:
        'Під час аварії корпоративного NAC запуск невідфільтрованого `debug radius` або `debug dot1x all` на навантаженому 8-модульному стеку Catalyst 9300 чи ядрі Catalyst 9500 викидає тисячі рядків за секунду на консоль і VTY — перевантажуючи CPU та обриваючи SSH-сесії керування. Досвідчені Principal-інженери безпечно ізолюють проблемні пристрої за допомогою **умовного налагодження IOS-XE** (`debug platform condition interface <if> both` або `debug condition mac <mac>` у парі з `debug access-session`, `debug dot1x`, `debug mab`, `debug epm` і `debug radius authentication`), після чого зіставляють стан завантаження/інсталяції `EPM` (Policy Manager) на комутаторі з ISE RADIUS Live Logs, точно визначаючи, де стався збій: у L2 EAPOL, транспорті RADIUS, політиці ISE чи розборі TCAM/dACL на комутаторі.',
      keyConcepts: [
        {
          term: 'Безпечні для продакшену умовні дебаги (`debug platform condition` / `debug condition mac`)',
          detail:
            'Завжди обмежуйте докладні дебаги ДО їх увімкнення: `debug platform condition interface Gi1/0/20 both` (плюс `debug platform condition start`) або `debug condition mac <aaaa.bbbb.cccc>` фільтрує вивід виключно до одного проблемного порту чи MAC — залишаючи 380+ інших портів повністю незачепленими.'
        },
        {
          term: '4-етапний ланцюг ізоляції відмов NAC на комутаторі',
          detail:
            'Розділяйте хронологічно: (1) **Тригер L2/методу** (чи отримано пакет `dot1x`/`mab`?), (2) **Транспорт RADIUS** (чи надіслано `Access-Request` і отримано `Access-Challenge`/`Accept`?), (3) **Результат політики ISE** (чи повернуто `dACL` / `SGT` / `VLAN`?) і (4) **Застосування EPM на комутаторі** (чи запрограмували `%EPM` і `FED` ACL/VLAN у UADP?).'
        },
        {
          term: 'Розшифрування збоїв EPM (Enterprise Policy Manager): `Authc Success` проти `Authz Failed`',
          detail:
            'Якщо ISE логує `Authentication Passed`, проте `show access-session` показує `Status: Unauthorized` / `Authz Failed`, комутатор відхилив повернуті атрибути ISE! Головні причини: відсутність динамічного VLAN у `vlan.dat`, невалідний синтаксис `dACL` (помилкове ключове слово або відсутній ACE) чи вичерпання TCAM.'
        },
        {
          term: '`show access-session event-log` і `show radius statistics`',
          detail:
            '`show access-session event-log mac <mac>` забезпечує завжди ввімкнений в памʼяті «чорний ящик» останніх переходів станів взагалі без активації debug; `show radius statistics` одразу показує `Retransmits`, `Malformed Responses` та `Bad Authenticators` (невідповідність спільного секрету!).'
        },
        {
          term: 'Обовʼязкова гігієна налагодження (`undebug all` + `no debug platform condition`)',
          detail:
            'Ніколи не спрямовуйте дебаги прямо на повільну послідовну консоль (`no logging console` під час SSH-захоплення; використовуйте `logging buffered` + `terminal monitor`). Перед виходом завжди виконуйте `debug platform condition stop`, `clear platform condition all` та `undebug all`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: в IOS-XE 17.x стан автентифікації охоплює чотири взаємодіючі підсистеми: `SMD` / `Session Manager` (`show access-session`), машини станів методів (`dot1x` / `mab`), клієнт `AAA/RADIUS` і `EPM` (Enterprise Policy Manager), який транслює атрибути ISE `ACS ACL`, `VLAN` і `SGT` у апаратні записи `FED`/UADP. Відмова на комутаторі після `Access-Accept` майже завжди проявляється в `EPM` (`debug epm all`) або `FED` (`show platform software fed switch active acl ...`), а не в самому `dot1x`.',
        'Передумови: перед запуском будь-якого `debug` на продуктивному Catalyst 9300/9500 перевірте базове завантаження CPU (`show processes cpu platform sorted`), спершу зніміть безпечні `show access-session interface <if> details`, `show access-session event-log` і `show radius statistics` та переконайтеся, що налаштовано `logging buffered 1000000`.',
        'Обмеження платформи: невідфільтрований `debug all` або `debug radius` на стеку з 384 портів під час ранкового сплеску входів може наситити CPU активного комутатора (`iosd`/`smd`), зриваючи hello-пакети STP/OSPF або keepalive RADIUS. Завжди привʼязуйте умовні дебаги до ОДНОГО інтерфейсу або ОДНІЄЇ MAC-адреси та обмежуйте вікно збору <60 секундами.',
        'Попередження про операційний ризик: ніколи не залишайте `terminal monitor` і докладний `debug` активними у забутій SSH-сесії й не виводьте `debug` напряму на послідовний консольний порт `9600 bps` (`logging console debugging` спричиняє критичне блокування CPU, поки `iosd` чекає на послідовний UART).',
        'Детермінований відкат: негайно виконайте `undebug all`, `debug platform condition stop` і `clear platform condition all`, а потім переконайтеся, що `show debug` повертає абсолютно порожній вивід без залишкових фонових хуків.'
      ],
      cliTitles: [
        'Безпечний для CPU робочий процес умовного debug і тріаж через постійний Event-Log',
        'Симульована траса форензики комутатора, що виявляє збій через помилковий dACL з ISE'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/20 details` повʼязує `%DOT1X-5-SUCCESS` зі статусом `Status: Unauthorized` та `ACS ACL: ... (Download Failed)`, а повідомлення `%EPM-3-POLICY_ERR` точно вказує на некоректний токен dACL (`invalid token src-any`), повернутий сервером ISE.',
      comparisonTable: {
        title: 'Сигнатури збоїв NAC на комутаторі та матриця першопричин',
        headers: ['Симптом на комутаторі', 'Відповідник у ISE Live Log', 'Збійна підсистема', 'Першочергова дія'],
        rows: [
          ['`dot1x Authc Success` + `Status: Unauthorized`', 'Зелений `Authentication Passed`', 'Комутатор `EPM` / `dACL` / відсутній VLAN', 'Перевірте логи `%EPM`, `show vlan brief`, синтаксис dACL та вільний TCAM'],
          ['Зростає `Bad Authenticators` у `show radius statistics`', 'Скидання RADIUS `Invalid Shared Secret`', 'Розбіжність спільного секрету RADIUS', 'Узгодьте `key` у `radius server` із записом NAD в ISE'],
          ['Надіслано `Access-Challenge`, нуль відповідей клієнта', 'Таймаут / незавершена сесія EAP', 'Супплікант / довіра сертифіката / MTU / TLS', 'Перевірте ланцюжок сертифікатів клієнта, `Framed-MTU` або EKU серверного сертифіката ISE'],
          ['Нуль переходів методів у `event-log`', 'Нуль записів у ISE Live Logs', 'L2 фізика / заблокований `EAPOL` / тихий хост', 'Перевірте `dot1x pae authenticator`, стан порту up/up і передачу пакетів від хоста']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISE Live Logs показують 100% зелений `Authentication Passed` із `Permit_Corp_Profile`, але користувачі не мають звʼязку (`Status: Unauthorized`) на Catalyst 9300',
          causes: [
            'Профіль авторизації ISE повернув VLAN ID (`Tunnel-Private-Group-ID`), якого не існує в локальному `vlan.dat` на цьому стеку комутаторів.',
            'ISE `dACL` містив некоректний синтаксис ACL IOS-XE (наприклад, `src any` замість `permit ip any ...`) або перевищив TCAM комутатора.'
          ],
          resolution: [
            'Виконайте `show access-session interface <if> details` і перевірте `Server Policies` + `show logging | include EPM|AUTHMGR`.',
            'Створіть кожен динамічний VLAN у `vlan.dat` на всіх комутаторах і перевіряйте синтаксис `dACL` кнопкою «Check Syntax» в ISE перед публікацією.'
          ]
        },
        {
          symptom: 'Лічильники RADIUS-запитів у `show radius statistics` ростуть разом із `Bad Authenticators` та `Invalid Packets`',
          causes: [
            'Невідповідність спільного секрету RADIUS між `radius server` в IOS-XE та записом Network Device в ISE (або IP комутатора потрапив під сусідній ширший запис NAD із підмережею в ISE!).',
            'Пошкодження пакетів або балансувальник навантаження підмінив вихідний IP без узгодженого секрету.'
          ],
          resolution: [
            'Перевірте `show aaa servers` та перегляньте ISE Live Logs / `ise-psc.log` щодо помилок валідації shared secret.',
            'Узгодьте точний `key` на комутаторі й у визначенні NAD в ISE, звертаючи особливу увагу на перетин масок IP у списку NAD.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в ISE RADIUS Live Logs може показуватися зелений `Authentication Passed`, тоді як `show access-session` на Catalyst 9300 одночасно відображає `Status: Unauthorized`?',
          a: 'Журнали ISE відображають лише те, що ISE обчислив і повернув (`Access-Accept`). Отримавши `Access-Accept`, підсистема Enterprise Policy Manager (`EPM`) на Catalyst 9300 ще має завантажити будь-який `dACL` (окремим `ACCESS-REQUEST` для `ACS:CiscoSecure-Defined-ACL`), перевірити наявність динамічного VLAN у локальному `vlan.dat` і запрограмувати UADP TCAM — будь-яка синтаксична помилка, відсутній VLAN або переповнення TCAM дає `Authorization Failed` уже на комутаторі.',
          difficulty: 'Principal'
        },
        {
          q: 'Про що миттєво свідчить зростання лічильника `Bad Authenticators` у `show radius statistics` під час аварії NAC?',
          a: 'Комутатор ТОЧНО досягає ISE по UDP/1812 і отримує відповіді RADIUS, І водночас провалилася криптографічна перевірка хешу `Response Authenticator` — це однозначно доводить **невідповідність спільного секрету RADIUS** (або потрапляння запиту під хибний перекритий NAD із підмережею в ISE), а не блокування фаєрволом чи проблему PKI.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому потрібно ЗАВЖДИ налаштовувати `debug platform condition interface <if> both` (або `debug condition mac`) перед увімкненням `debug dot1x`/`debug radius` на продуктивному стеку Catalyst 9300?',
          a: 'Невідфільтрований `debug` на 384-портовому стеку генерує тисячі повідомлень за секунду з усіх портів у `iosd`, створюючи ризик голодування CPU control-plane, втрати SSH-доступу та розриву hello-пакетів STP/OSPF. Фільтрація через `debug platform condition` обмежує генерацію debug-виводу виключно одним тестовим портом або MAC-адресою.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли при застряглому рукостисканні `EAP-TLS` комутатор отримує `Access-Challenge` від ISE, але ніколи не переходить до `Access-Accept`, як розмежувати Комутатор, Супплікант і мережевий MTU?',
          a: 'Зіставте `show radius statistics` + умовний `debug radius authentication` із журналом подій Windows / логами суппліканта. Якщо ISE надіслав великий `Access-Challenge` із ланцюжком серверного сертифіката, а комутатор/клієнт не обмінялися наступним фрагментом, проміжне обмеження MTU/GRE без `Framed-MTU 1300` (або недовіра клієнта до кореневого CA сертифіката EAP на ISE) зупинило TLS-рукостискання.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання точкового умовного налагодження та ізоляція відмови авторизації EPM',
        objectives: [
          'Безпечно зняти трасування `dot1x`/`epm`/`radius` на одному порту за допомогою `debug platform condition`.',
          'Відтворити й діагностувати помилку `Authz Failed` через відсутній VLAN або хибний dACL, а потім чисто вимкнути всі дебаги.'
        ],
        steps: [
          'Увімкніть `debug platform condition interface Gi1/0/20 both`, а також `debug access-session event` / `debug epm events` / `debug radius authentication`.',
          'Тимчасово спрямуйте профіль авторизації ISE на неіснуючий VLAN (наприклад, VLAN 888) та запустіть автентифікацію тестового хоста на `Gi1/0/20`.',
          'Перегляньте `show access-session interface Gi1/0/20 details` і буферизований syslog (`%AUTHMGR-5-FAIL`), підтверджуючи `dot1x Authc Success` при `Status: Unauthorized`.',
          'Створіть VLAN 888 (або поверніть валідний VLAN), виконайте `undebug all` + `debug platform condition stop` + `clear platform condition all` і переконайтеся, що `show debug` порожній.'
        ]
      }
    },
    {
      title: 'Diagnostyka NAC na działającym przełączniku: show access-session, debug dot1x/mab/radius i debugi warunkowe',
      designBrief:
        'Prowadź bezpieczną dla CPU diagnostykę kryminalistyczną NAC na obciążonych przełącznikach Catalyst 9000 z użyciem filtrów warunkowych (`debug platform condition interface` / MAC), `show access-session event-log` oraz dekodowania błędów EPM/dACL.',
      overview:
        'Podczas korporacyjnej awarii NAC uruchomienie niefiltrowanego `debug radius` lub `debug dot1x all` na obciążonym 8-członowym stosie Catalyst 9300 albo rdzeniu Catalyst 9500 zasypuje konsolę i sesje VTY tysiącami linii na sekundę — przeciążając CPU i zrywając sesje zarządzania SSH. Inżynierowie Principal bezpiecznie izolują wadliwe punkty końcowe przy użyciu **warunkowego debugowania IOS-XE** (`debug platform condition interface <if> both` lub `debug condition mac <mac>` w parze z `debug access-session`, `debug dot1x`, `debug mab`, `debug epm` i `debug radius authentication`), a następnie korelują stan pobierania/instalacji `EPM` (Policy Manager) na switchu z ISE RADIUS Live Logs, aby precyzyjnie wskazać miejsce awarii: L2 EAPOL, transport RADIUS, polityka ISE czy parsowanie TCAM/dACL na przełączniku.',
      keyConcepts: [
        {
          term: 'Bezpieczne produkcyjnie debugi warunkowe (`debug platform condition` / `debug condition mac`)',
          detail:
            'Zawsze zawężaj szczegółowe debugi PRZED ich włączeniem: `debug platform condition interface Gi1/0/20 both` (plus `debug platform condition start`) albo `debug condition mac <aaaa.bbbb.cccc>` filtruje wyjście wyłącznie do jednego problematycznego portu lub MAC — pozostawiając 380+ zdrowych portów bez najmniejszego wpływu.'
        },
        {
          term: '4-etapowy łańcuch izolacji usterek NAC po stronie przełącznika',
          detail:
            'Izoluj chronologicznie: (1) **Wyzwalacz L2/metody** (czy odebrano pakiet `dot1x`/`mab`?), (2) **Transport RADIUS** (czy wysłano `Access-Request` i odebrano `Access-Challenge`/`Accept`?), (3) **Wynik polityki ISE** (czy zwrócono `dACL` / `SGT` / `VLAN`?) oraz (4) **Egzekwowanie EPM na switchu** (czy `%EPM` i `FED` zaprogramowały ACL/VLAN w UADP?).'
        },
        {
          term: 'Dekodowanie błędów EPM (Enterprise Policy Manager): `Authc Success` vs `Authz Failed`',
          detail:
            'Jeśli ISE loguje `Authentication Passed`, lecz `show access-session` pokazuje `Status: Unauthorized` / `Authz Failed`, przełącznik odrzucił zwrócone atrybuty ISE! Główne przyczyny: brakujący dynamiczny VLAN w `vlan.dat`, błędna składnia `dACL` (brak lub złe słowo kluczowe ACE) albo wyczerpanie TCAM.'
        },
        {
          term: '`show access-session event-log` oraz `show radius statistics`',
          detail:
            '`show access-session event-log mac <mac>` zapewnia stale włączoną w pamięci czarną skrzynkę ostatnich zmian stanów bez włączania żadnych debugów; `show radius statistics` ujawnia `Retransmits`, `Malformed Responses` oraz `Bad Authenticators` (niezgodny klucz współdzielony!).'
        },
        {
          term: 'Obowiązkowa higiena debugowania (`undebug all` + `no debug platform condition`)',
          detail:
            'Nigdy nie kieruj debugów bezpośrednio na wolny port konsoli szeregowej (`no logging console` podczas pracy przez SSH; użyj `logging buffered` + `terminal monitor`). Zawsze kończ sesję sekwencją `debug platform condition stop`, `clear platform condition all` oraz `undebug all`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: w IOS-XE 17.x stan uwierzytelniania rozciąga się na cztery współpracujące podsystemy: `SMD` / `Session Manager` (`show access-session`), automaty metod (`dot1x` / `mab`), klienta `AAA/RADIUS` oraz `EPM` (Enterprise Policy Manager), który tłumaczy atrybuty ISE `ACS ACL`, `VLAN` i `SGT` na wpisy sprzętowe `FED`/UADP. Błąd przełącznika po `Access-Accept` prawie zawsze pojawia się w `EPM` (`debug epm all`) albo `FED` (`show platform software fed switch active acl ...`), a nie w samym `dot1x`.',
        'Warunki wstępne: przed włączeniem jakiegokolwiek `debug` na produkcyjnym Catalyst 9300/9500 sprawdź bazowe obciążenie CPU (`show processes cpu platform sorted`), najpierw zbierz bezinwazyjne `show access-session interface <if> details`, `show access-session event-log` i `show radius statistics` oraz upewnij się, że ustawiono `logging buffered 1000000`.',
        'Ograniczenia platformy: niefiltrowany `debug all` lub `debug radius` na stosie 384-portowym podczas porannej fali logowań potrafi wysycić CPU aktywnego przełącznika (`iosd`/`smd`), zrywając pakiety hello STP/OSPF lub keepalive RADIUS. Zawsze przypisuj debugi warunkowe do JEDNEGO interfejsu lub JEDNEGO MAC i zamykaj okno zbierania w <60 sekund.',
        'Ostrzeżenie o ryzyku operacyjnym: nigdy nie zostawiaj `terminal monitor` i włączonych debugów na porzuconej sesji SSH ani nie kieruj `debug` na szeregowy port konsoli `9600 bps` (`logging console debugging` powoduje poważne blokowanie CPU przez oczekiwanie `iosd` na szeregowy UART).',
        'Deterministyczny rollback: wykonaj natychmiast `undebug all`, `debug platform condition stop` i `clear platform condition all`, a następnie potwierdź, że `show debug` zwraca całkowicie pusty wynik bez wiszących haków diagnostycznych w tle.'
      ],
      cliTitles: [
        'Bezpieczny dla CPU przepływ warunkowego debugowania i analiza stale aktywnego Event-Log',
        'Symulowany ślad diagnostyczny przełącznika izolujący błąd z powodu wadliwej dACL z ISE'
      ],
      expected:
        'Simulated evidence: `show access-session interface GigabitEthernet1/0/20 details` koreluje `%DOT1X-5-SUCCESS` ze stanem `Status: Unauthorized` i `ACS ACL: ... (Download Failed)`, podczas gdy `%EPM-3-POLICY_ERR` precyzyjnie wskazuje błędny token dACL (`invalid token src-any`) zwrócony przez ISE.',
      comparisonTable: {
        title: 'Sygnatury awarii NAC po stronie przełącznika i macierz przyczyn źródłowych',
        headers: ['Objaw na przełączniku', 'Odpowiednik w ISE Live Log', 'Zawodzący podsystem', 'Natychmiastowe działanie'],
        rows: [
          ['`dot1x Authc Success` + `Status: Unauthorized`', 'Zielone `Authentication Passed`', 'Switch `EPM` / `dACL` / brakujący VLAN', 'Sprawdź logi `%EPM`, `show vlan brief`, składnię dACL i wolne miejsce w TCAM'],
          ['Rosnący licznik `Bad Authenticators` w `show radius statistics`', 'Odrzucenie RADIUS `Invalid Shared Secret`', 'Niezgodność wspólnego sekretu RADIUS', 'Wyrównaj `key` pod `radius server` z wpisem urządzenia NAD w ISE'],
          ['Wysłano `Access-Challenge`, brak odpowiedzi klienta', 'Timeout / niepełna sesja EAP', 'Suplikant / zaufanie certyfikatu / MTU / TLS', 'Sprawdź łańcuch certyfikatu klienta, `Framed-MTU` lub EKU certyfikatu serwera ISE'],
          ['Zero przejść metod w `event-log`', 'Zero wpisów w ISE Live Logs', 'Warstwa fizyczna L2 / zablokowany `EAPOL` / cichy host', 'Zweryfikuj `dot1x pae authenticator`, stan up/up portu i transmisję pakietów z hosta']
        ]
      },
      troubleshooting: [
        {
          symptom: 'ISE Live Logs pokazują 100% zielonych `Authentication Passed` z `Permit_Corp_Profile`, lecz użytkownicy nie mają łączności (`Status: Unauthorized`) na Catalyst 9300',
          causes: [
            'Profil autoryzacji ISE zwrócił VLAN ID (`Tunnel-Private-Group-ID`), który nie istnieje w lokalnym `vlan.dat` na tym stosie przełączników.',
            'Lista `dACL` w ISE zawierała błędną składnię ACL IOS-XE (np. `src any` zamiast `permit ip any ...`) lub przekroczyła pojemność TCAM switcha.'
          ],
          resolution: [
            'Wykonaj `show access-session interface <if> details` i zbadaj `Server Policies` oraz `show logging | include EPM|AUTHMGR`.',
            'Upewnij się, że każdy dynamiczny VLAN istnieje w `vlan.dat` na wszystkich przełącznikach oraz sprawdzaj składnię `dACL` przyciskiem „Check Syntax” w ISE przed wdrożeniem.'
          ]
        },
        {
          symptom: 'Liczniki zapytań RADIUS w `show radius statistics` rosną wraz z `Bad Authenticators` oraz `Invalid Packets`',
          causes: [
            'Niezgodny wspólny sekret RADIUS między `radius server` w IOS-XE a wpisem Network Device w ISE (albo IP switcha trafił w sąsiedni szerszy wpis podsieci NAD w ISE!).',
            'Uszkodzenie pakietów lub balancer ruchu przepisujący źródłowe IP bez pasującego sekretu.'
          ],
          resolution: [
            'Sprawdź `show aaa servers` oraz zajrzyj do ISE Live Logs / `ise-psc.log` pod kątem błędów walidacji klucza współdzielonego.',
            'Wyrównaj dokładny `key` na przełączniku i w definicji NAD w ISE, zwracając szczególną uwagę na nakładające się maski podsieci NAD.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w ISE RADIUS Live Logs może widnieć zielone `Authentication Passed`, podczas gdy `show access-session` na Catalyst 9300 równocześnie pokazuje `Status: Unauthorized`?',
          a: 'Logi ISE odzwierciedlają tylko to, co ISE ocenił i odesłał (`Access-Accept`). Po otrzymaniu `Access-Accept` podsystem Enterprise Policy Manager (`EPM`) na Catalyst 9300 musi jeszcze pobrać ewentualną `dACL` (osobnym `ACCESS-REQUEST` dla `ACS:CiscoSecure-Defined-ACL`), zweryfikować obecność dynamicznego VLAN w lokalnym `vlan.dat` i zaprogramować UADP TCAM — każdy błąd składni, brakujący VLAN lub przepełnienie TCAM powoduje `Authorization Failed` po stronie przełącznika.',
          difficulty: 'Principal'
        },
        {
          q: 'Czego natychmiast dowodzi rosnący licznik `Bad Authenticators` w `show radius statistics` podczas awarii NAC?',
          a: 'Przełącznik NA PEWNO dociera do ISE po UDP/1812 i otrzymuje odpowiedzi RADIUS, A jednocześnie zawiodła kryptograficzna weryfikacja skrótu `Response Authenticator` — co jednoznacznie dowodzi **niezgodności wspólnego sekretu RADIUS** (albo dopasowania przez switch niewłaściwego, nakładającego się wpisu NAD podsieci w ISE), a nie blokady na zaporze czy błędu PKI.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego należy ZAWSZE skonfigurować `debug platform condition interface <if> both` (lub `debug condition mac`) przed uruchomieniem `debug dot1x`/`debug radius` na produkcyjnym stosie Catalyst 9300?',
          a: 'Niefiltrowany `debug` na stosie 384-portowym generuje tysiące komunikatów na sekundę ze wszystkich portów do `iosd`, ryzykując głód CPU płaszczyzny sterowania, utratę dostępu SSH oraz zanik pakietów hello STP/OSPF. Zawężenie przez `debug platform condition` ogranicza generowanie logów debugowania wyłącznie do jednego testowanego interfejsu lub adresu MAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy podczas zaciętego uzgadniania `EAP-TLS` przełącznik otrzymuje `Access-Challenge` z ISE, ale nigdy nie przechodzi do `Access-Accept`, jak rozdzielić winę Przełącznika, Suplikanta i MTU sieci?',
          a: 'Zestaw `show radius statistics` + warunkowy `debug radius authentication` z Podglądem Zdarzeń Windows / logami suplikanta. Jeśli ISE wysłał duży `Access-Challenge` z łańcuchem certyfikatu serwera, a switch/klient nie wymieniły kolejnego fragmentu, pośrednie ograniczenie MTU/GRE bez `Framed-MTU 1300` (lub brak zaufania klienta do głównego CA certyfikatu EAP serwera ISE) zatrzymało uzgadnianie TLS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przeprowadzenie zawężonego debugowania warunkowego i izolacja błędu autoryzacji EPM',
        objectives: [
          'Bezpiecznie zebrać ślady `dot1x`/`epm`/`radius` na pojedynczym porcie przy pomocy `debug platform condition`.',
          'Odtworzyć i zdiagnozować błąd `Authz Failed` z powodu brakującego VLAN lub wadliwej dACL, a następnie czysto posprzątać wszystkie debugi.'
        ],
        steps: [
          'Włącz `debug platform condition interface Gi1/0/20 both` oraz `debug access-session event` / `debug epm events` / `debug radius authentication`.',
          'Tymczasowo skieruj profil autoryzacji ISE na nieistniejący VLAN (np. VLAN 888) i uwierzytelnij testowego hosta na `Gi1/0/20`.',
          'Przeanalizuj `show access-session interface Gi1/0/20 details` i buforowany syslog (`%AUTHMGR-5-FAIL`), potwierdzając `dot1x Authc Success` przy `Status: Unauthorized`.',
          'Utwórz VLAN 888 (lub przywróć poprawny VLAN), wykonaj `undebug all` + `debug platform condition stop` + `clear platform condition all` i potwierdź pusty wynik `show debug`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. ibns2-vrf-mgmt-source-interface-radius
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'ibns2-vrf-mgmt-source-interface-radius',
    {
      title: 'VRF-aware RADIUS, Mgmt-vrf проти глобальної маршрутизації, Source-Interface і доступність CoA',
      designBrief:
        'Усувайте асиметричну маршрутизацію VRF і невідповідності `source-interface` RADIUS/CoA на комутаторах Catalyst 9000 — чисто привʼязуючи `aaa group server radius`, `ip radius source-interface`, `Mgmt-vrf` (`Gi0/0`) або внутрішньосмуговий `Loopback0` і слухачі `dynamic-author` UDP/3799.',
      overview:
        'Одна з найчастіших продуктивних аварій під час введення в експлуатацію Catalyst 9200/9300/9500 стається тоді, коли інженер залишає `ip radius source-interface` неналаштованим або змішує `Mgmt-vrf` (`GigabitEthernet0/0` out-of-band) із `Loopback0`/SVI у глобальній таблиці маршрутизації. За замовчуванням IOS-XE записує у `NAS-IP-Address` (`Attr 4`) IP того вихідного інтерфейсу, який веде до PSN — тож перемикання маршруту ECMP/OSPF змінює вихідний IP комутатора посеред дня, змушуючи ISE відкидати запити як від невідомого NAD! Ще гірше: відправлення RADIUS через внутрішній `Loopback0`, коли ISE шле CoA (`UDP/3799`) на `Mgmt-vrf` (`Gi0/0`), мовчки провалюється, якщо `aaa group server radius`, `ip vrf forwarding` та `aaa server radius dynamic-author` не узгоджені в межах єдиного VRF.',
      keyConcepts: [
        {
          term: 'Детермінований `ip radius source-interface` і стабільність `NAS-IP-Address`',
          detail:
            'Завжди фіксуйте `ip radius source-interface <Loopback0 | Gi0/0>` усередині `aaa group server radius <GRP>` (або глобально у single-VRF). Без цього перемикання ECMP між двома аплінками ядра змінює вихідний IP інтерфейсу та `NAS-IP-Address`, ламаючи пошук NAD в ISE і перевірку shared secret!'
        },
        {
          term: 'VRF-aware AAA (`ip vrf forwarding Mgmt-vrf` усередині `aaa group server radius`)',
          detail:
            'IOS-XE привʼязує пакети RADIUS до конкретного VRF усередині `aaa group server radius ISE_GROUP` командами `ip vrf forwarding Mgmt-vrf` + `ip radius source-interface GigabitEthernet0/0` (або `vrf forwarding <VRF_NAME>` у новішому синтаксисі), перевизначаючи пошук у глобальній таблиці маршрутизації.'
        },
        {
          term: 'Симетрія VRF для CoA (`UDP/3799`) та `aaa server radius dynamic-author`',
          detail:
            'CoA *ініціюється самим ISE* (`ISE PSN -> Комутатор UDP/3799`) на `NAS-IP-Address` (`source-interface`) комутатора. Якщо RADIUS виходив із `Loopback0` (`global`), а в `dynamic-author` не збігається VRF або вказано `Gi0/0` (`Mgmt-vrf`), CoA тихо гине (`CoA Timeout` в ISE)!'
        },
        {
          term: 'Компроміси Out-of-Band `Mgmt-vrf` (`Gi0/0`) проти In-Band `Loopback0`',
          detail:
            '`Mgmt-vrf` (`Gi0/0`) на Catalyst 9300/9500 — це 1G RJ45 OOB-порт самого CPU, НЕ розрахований на високе транзитне навантаження — і якщо в шафі обірветься окремий кабель OOB при живих аплінках даних, автентифікація впаде! Більшість корпоративних кампусів ганяють автентифікацію через відмовостійкий внутрішній **in-band `Loopback0`** (`global` або `MGMT` VRF) замість OOB `Gi0/0`.'
        },
        {
          term: 'Перемикання Active у стеку та підводний камінь OOB `Gi0/0`',
          detail:
            'У стеку StackWise ЛИШЕ інтерфейс `Gi0/0` (`Mgmt-vrf`) поточного Active-комутатора активний у мережі в кожен момент часу (інакше вимагається окремий OOB-кабель на кожен член стеку); тоді як in-band `Loopback0`, маршрутизований через резервовані 25G StackWise-аплінки, безшовно переживає відмову будь-якого члена стеку чи аплінка.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: відстежуйте обидва напрямки пакетів! Вихідний (`Комутатор -> ISE`): `aaa group server radius` обирає VRF + `ip radius source-interface`, заповнюючи IP джерела ТА RADIUS `NAS-IP-Address` (`Attribute 4`). Вхідний (`ISE -> Комутатор CoA UDP/3799`): ISE бере `NAS-IP-Address` із вихідного `Access-Request` / `Accounting-Start` і надсилає `CoA-Request` точно на цей IP — де IOS-XE `aaa server radius dynamic-author` приймає пакет ЛИШЕ тоді, коли запис `client <PSN-IP> [vrf <VRF>] server-key ...` збігається ЯК із фактичним вихідним IP PSN, ТАК І з VRF прибуття пакета.',
        'Передумови: явно визначте для кожного майданчика, чи йде RADIUS/TACACS+ через маршрутизований in-band `Loopback0` (рекомендовано для відмовостійкості StackWise), чи через `Mgmt-vrf` (`Gi0/0` на резервованій OOB-інфраструктурі), перевірте статичну/IGP-маршрутизацію саме в цьому VRF (`show ip route vrf <VRF>`) і зареєструйте точний зафіксований вихідний IP як Network Device IP в ISE.',
        'Обмеження платформи: інтерфейс `GigabitEthernet0/0` (`Mgmt-vrf`) на Catalyst 9200/9300 підключений прямо до керуючого CPU (`1G` макс., без апаратної буферизації QoS як на портах даних) і втрачає звʼязок при перемиканні стеку, якщо на новому Active-комутаторі не підключено `Gi0/0`. Крім того, `aaa server radius dynamic-author` вимагає перелічити кожен окремий IP вузла PSN (із ключовим словом `vrf` для клієнта), навіть якщо `radius server` вказує на VIP.',
        'Попередження про операційний ризик: зміна `ip radius source-interface` або перенесення RADIUS із `global` у `Mgmt-vrf` на живому комутаторі в Closed Mode *до* оновлення списку Network Device в ISE та маршрутизації миттєво зриває 100% нових автентифікацій і вмикає Critical Auth по всій шафі.',
        'Детермінований відкат: спершу безпечно перевірте VRF-привʼязану доступність RADIUS неінвазивною командою CLI `test aaa group ISE_GROUP <test-user> <pass> new-code`! Зберігайте попередню конфігурацію `aaa group` / `source-interface` у `flash:pre-vrf-aaa.cfg` та відкочуйтеся через `configure replace`, якщо `test aaa` зазнає невдачі.'
      ],
      cliTitles: [
        'VRF-aware група RADIUS, привʼязка Source-Interface і конфігурація VRF-клієнтів CoA',
        'Перевірка маршрутизації VRF, Source-Interface та доступності CoA (`test aaa`)'
      ],
      expected:
        'Simulated evidence: `show aaa servers` підтверджує стан `UP` для `ISE-PSN-01 (10.255.10.11)`, надісланий із `Loopback0 (10.255.1.25)` усередині `VRF: CORP_MGMT`, що повністю збігається з `ip route vrf CORP_MGMT` і записами `vrf CORP_MGMT` під `aaa server radius dynamic-author`.',
      comparisonTable: {
        title: 'Розміщення транспорту RADIUS і CoA: In-Band Loopback0 проти `Mgmt-vrf` (`Gi0/0`)',
        headers: ['Варіант дизайну', 'Відмовостійкість і failover', 'Вимоги до CoA та VRF', 'Операційне застереження'],
        rows: [
          ['In-Band `Loopback0` (Global або Mgmt VRF)', 'Переживає відмову 1 аплінка та перемикання Active у StackWise через ECMP/MEC', 'Фіксуйте `ip radius source-interface Loopback0` + однаковий VRF у `dynamic-author`', 'Вимагає піднятого маршрутизованого аплінка; найкраща практика для кампусів Catalyst 9000'],
          ['Out-of-Band `Mgmt-vrf` (`Gi0/0`)', 'Залежить від окремого OOB-комутатора; падає, якщо підключено лише `Gi0/0` комутатора 1', 'Вимагає `ip vrf forwarding Mgmt-vrf` в `aaa group` + `dynamic-author vrf Mgmt-vrf`', 'Єдиний 1G CPU-інтерфейс; часто створює асиметрію CoA, якщо OOB не має маршруту до PSN'],
          ['Незафіксований вихідний інтерфейс (Default)', 'Ламається при ECMP/перемаршрутизації щоразу при зміні фізичного вихідного IP', 'ISE відкидає невідомий `NAS-IP-Address` (`Attr 4`)', 'Категорично уникайте в продакшені']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Первинна автентифікація 802.1X/MAB минає успішно, але кожен CoA від ISE (`Port Bounce` / `Reauth` після гостьового CWA чи Posture) випадає за таймаутом (`CoA Failed` в ISE)',
          causes: [
            'У `aaa server radius dynamic-author` пропущено `vrf <VRF_NAME>` у рядку `client <PSN-IP>`, через що комутатор ігнорує пакети UDP/3799, які надходять у керуючий VRF.',
            'Запит RADIUS `Access-Request` вийшов із `Loopback0` (`10.255.1.25`), тоді як `dynamic-author` слухав лише `global`, або фаєрвол блокує `UDP/3799` від PSN до `Loopback0`.'
          ],
          resolution: [
            'Перегляньте `show run | section dynamic-author` і переконайтеся, що кожен IP вузла PSN явно містить `vrf <VRF_NAME>` відповідно до `aaa group server radius`.',
            'Перевірте правила фаєрвола/ACL на двосторонній дозвіл `UDP/3799` між кожним вузлом PSN і IP інтерфейсу `ip radius source-interface` комутатора.'
          ]
        },
        {
          symptom: 'ISE Live Logs припиняють отримувати запити від стеку Catalyst 9300 одразу після перемикання аплінка ядра або перемикання Active-члена StackWise',
          causes: [
            '`ip radius source-interface` ніколи не було налаштовано, тож перемикання аплінка змінило вихідний IP на транзитну мережу `/31`, невідому для ISE.',
            'RADIUS був привʼязаний до `Mgmt-vrf` (`Gi0/0`), а на Switch 2 (новому Active) кабель OOB `Gi0/0` був відключений.'
          ],
          resolution: [
            'Зафіксуйте `ip radius source-interface Loopback0` усередині `aaa group server radius` і зареєструйте `Loopback0` єдиним NAD IP в ISE.',
            'Перенесіть RADIUS/CoA з OOB `Gi0/0` `Mgmt-vrf` на резервований in-band `Loopback0` (або підключіть `Gi0/0` на кожному члені стеку, якщо OOB є вимогою).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому відсутність `ip radius source-interface Loopback0` спричиняє випадкові збої 802.1X на комутаторах Catalyst 9300 із двома аплінками, навіть коли обидва аплінки бачать ISE?',
          a: 'Без явного `source-interface` IOS-XE підставляє IP-адресу того фізичного L3-аплінка чи SVI, через який пакет маршрутизується до ISE (`NAS-IP-Address`). Коли OSPF/ECMP перемикає трафік з Uplink A на Uplink B, вихідний IP змінюється — і Cisco ISE відкидає пакети як невідомий Network Access Device або фіксує розбіжність shared secret.',
          difficulty: 'Senior'
        },
        {
          q: 'Як саме `aaa server radius dynamic-author` мовчки відмовляє, коли RADIUS працює усередині недефолтного VRF (`CORP_MGMT` або `Mgmt-vrf`)?',
          a: 'Додавання `ip vrf forwarding <VRF>` усередині `aaa group server radius` переводить у цей VRF ЛИШЕ вихідні запити автентифікації й обліку RADIUS (`UDP 1812/1813`). Вхідний слухач CoA (`UDP 3799`) під `aaa server radius dynamic-author` за замовчуванням слухає у глобальній таблиці маршрутизації `global`, доки кожен рядок `client <psn-ip> vrf <VRF>` явно не вкаже VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому більшість кампусних архітекторів запускають RADIUS/TACACS+ через внутрішньосмуговий `Loopback0` (у виділеному VRF керування) замість окремого OOB-порту `Gi0/0` `Mgmt-vrf` на стеках Catalyst 9300?',
          a: 'У стеку StackWise у `Mgmt-vrf` працює лише інтерфейс `Gi0/0` поточного Active-комутатора — тож перехід Active-на-Standby обриває OOB-звʼязок, якщо кожен член стеку не підключений окремо до OOB-комутатора. Внутрішньосмуговий `Loopback0` використовує резервовані 25G-аплінки даних із безшовним L3 ECMP і живучістю StackWise.',
          difficulty: 'Principal'
        },
        {
          q: 'Як безпечно перевірити VRF-aware доступність RADIUS та узгодженість спільного секрету на живому комутаторі перед переведенням продуктивних портів на нову `aaa group`?',
          a: 'Виконайте `test aaa group <GROUP_NAME> <test-username> <password> new-code` прямо з привілейованого EXEC. IOS-XE надішле синтетичний `Access-Request` точно з того VRF та `ip radius source-interface`, які привʼязані до цієї `aaa group`, дозволяючи перевірити видимість у ISE Live Logs і правильність ключа без жодного впливу на користувачів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Привʼязка VRF-aware RADIUS Source-Interface і валідація симетрії VRF CoA',
        objectives: [
          'Привʼязати `aaa group server radius` до `Loopback0` усередині `VRF CORP_MGMT` та перевірити через `test aaa`.',
          'Відтворити та виправити невідповідність VRF у `dynamic-author`, що блокує CoA.'
        ],
        steps: [
          'Налаштуйте `Loopback0` у `vrf CORP_MGMT`, додайте `ip vrf forwarding CORP_MGMT` + `ip radius source-interface Loopback0` до `ISE_RADIUS_GRP` і зареєструйте `Loopback0` в ISE.',
          'Запустіть `test aaa group ISE_RADIUS_GRP` та перевірте в `show aaa servers` статус `UP` і `Source interface: Loopback0`.',
          'Ініціюйте CoA Reauth з ISE без `vrf CORP_MGMT` у `dynamic-author`, зафіксуйте таймаут CoA, а потім додайте `vrf CORP_MGMT` до `client` і підтвердьте миттєвий CoA-ACK.'
        ]
      }
    },
    {
      title: 'RADIUS świadomy VRF, Mgmt-vrf vs routing globalny, Source-Interface i osiągalność CoA',
      designBrief:
        'Wyeliminuj asymetryczny routing VRF oraz rozbieżności `source-interface` RADIUS/CoA na przełącznikach Catalyst 9000 — wiążąc precyzyjnie `aaa group server radius`, `ip radius source-interface`, `Mgmt-vrf` (`Gi0/0`) lub pasmowy `Loopback0` oraz odbiorniki `dynamic-author` UDP/3799.',
      overview:
        'Jedna z najczęstszych awarii produkcyjnych przy uruchamianiu Catalyst 9200/9300/9500 zdarza się wtedy, gdy inżynier nie ustawi `ip radius source-interface` albo pomiesza `Mgmt-vrf` (`GigabitEthernet0/0` out-of-band) z interfejsem `Loopback0`/SVI w globalnej tablicy routingu. Domyślnie IOS-XE wpisuje do `NAS-IP-Address` (`Attr 4`) adres IP tego interfejsu wyjściowego, którym ruch wychodzi do PSN — więc zmiana ścieżki ECMP/OSPF w środku dnia zmienia źródłowe IP przełącznika, a ISE odrzuca żądania jako nieznany NAD! Co gorsza, wysyłanie RADIUS przez pasmowy `Loopback0`, gdy ISE kieruje CoA (`UDP/3799`) na `Mgmt-vrf` (`Gi0/0`), kończy się cichą awarią, o ile `aaa group server radius`, `ip vrf forwarding` oraz `aaa server radius dynamic-author` nie zostaną ściśle wyrównane pod kątem VRF.',
      keyConcepts: [
        {
          term: 'Deterministyczny `ip radius source-interface` i stabilność `NAS-IP-Address`',
          detail:
            'Zawsze przypinaj `ip radius source-interface <Loopback0 | Gi0/0>` wewnątrz `aaa group server radius <GRP>` (lub globalnie przy jednym VRF). Bez tego przełączenie ECMP na dwóch uplinkach rdzeniowych zmienia źródłowe IP interfejsu i `NAS-IP-Address`, zrywając dopasowanie NAD w ISE oraz walidację sekretu współdzielonego!'
        },
        {
          term: 'AAA świadome VRF (`ip vrf forwarding Mgmt-vrf` wewnątrz `aaa group server radius`)',
          detail:
            'IOS-XE przypisuje pakiety RADIUS do wskazanego VRF wewnątrz `aaa group server radius ISE_GROUP` poleceniem `ip vrf forwarding Mgmt-vrf` + `ip radius source-interface GigabitEthernet0/0` (lub `vrf forwarding <VRF_NAME>` w nowszej składni), nadpisując przeszukiwanie globalnej tablicy routingu.'
        },
        {
          term: 'Symetria VRF dla CoA (`UDP/3799`) i `aaa server radius dynamic-author`',
          detail:
            'CoA jest *inicjowane przez ISE* (`ISE PSN -> Przełącznik UDP/3799`) na adres `NAS-IP-Address` (`source-interface`) przełącznika. Jeśli RADIUS wychodzi z `Loopback0` (`global`), a `dynamic-author` nie ma pasującego VRF lub wskazuje na `Gi0/0` (`Mgmt-vrf`), CoA cicho zawodzi (`CoA Timeout` w ISE)!'
        },
        {
          term: 'Kompromisy Out-of-Band `Mgmt-vrf` (`Gi0/0`) vs In-Band `Loopback0`',
          detail:
            '`Mgmt-vrf` (`Gi0/0`) na Catalyst 9300/9500 to port CPU 1G RJ45 OOB NIEprzeznaczony do dużego ruchu tranzytowego — a jeśli w szafie wypadnie osobny kabel OOB przy działających uplinkach danych, uwierzytelnianie pada! Większość kampusów korporacyjnych prowadzi uwierzytelnianie po odpornym **in-band `Loopback0`** (`global` lub VRF `MGMT`) zamiast OOB `Gi0/0`.'
        },
        {
          term: 'Przełączenie Active w stosie i pułapka OOB `Gi0/0`',
          detail:
            'W stosie StackWise WYŁĄCZNIE interfejs `Gi0/0` (`Mgmt-vrf`) aktualnie aktywnego przełącznika Active uczestniczy w sieci (chyba że każdy członek ma osobny kabel OOB); tymczasem pasmowy `Loopback0` trasowany przez redundantne uplinki 25G StackWise płynnie przetrwa awarię dowolnego członka lub łącza.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź oba kierunki pakietów! Wychodzący (`Switch -> ISE`): `aaa group server radius` wybiera VRF + `ip radius source-interface`, wypełniając źródłowe IP ORAZ `NAS-IP-Address` (`Attribute 4`) w RADIUS. Przychodzący (`ISE -> Switch CoA UDP/3799`): ISE pobiera `NAS-IP-Address` z oryginalnego `Access-Request` / `Accounting-Start` i wysyła `CoA-Request` na ten dokładnie adres — gdzie IOS-XE `aaa server radius dynamic-author` akceptuje pakiet WYŁĄCZNIE wtedy, gdy wpis `client <PSN-IP> [vrf <VRF>] server-key ...` zgadza się ZARÓWNO z rzeczywistym źródłowym IP PSN, JAK I z VRF nadejścia pakietu.',
        'Warunki wstępne: zdecyduj jawnie dla każdej lokalizacji, czy RADIUS/TACACS+ idzie trasowanym pasmem `Loopback0` (zalecane dla odporności StackWise), czy przez `Mgmt-vrf` (`Gi0/0` podpięty do redundantnej sieci OOB), potwierdź routing statyczny/IGP w tym dokładnie VRF (`show ip route vrf <VRF>`) i zarejestruj dokładnie przypięty źródłowy adres IP jako Network Device IP w ISE.',
        'Ograniczenia platformy: interfejs `GigabitEthernet0/0` (`Mgmt-vrf`) w Catalyst 9200/9300 wisi bezpośrednio na CPU zarządzania (`1G` maks., bez sprzętowego buforowania QoS jak na portach danych) i traci ruch przy przełączeniu stosu, jeśli `Gi0/0` nowego Active nie jest wpięty. Dodatkowo `aaa server radius dynamic-author` wymaga wyliczenia każdego indywidualnego IP węzła PSN (ze słowem kluczowym `vrf` per klient), nawet gdy `radius server` wskazuje na VIP.',
        'Ostrzeżenie o ryzyku operacyjnym: zmiana `ip radius source-interface` lub przeniesienie RADIUS z `global` do `Mgmt-vrf` na działającym switchu w Closed Mode *zanim* zaktualizujesz listę Network Device w ISE i routing natychmiast zrywa 100% nowych uwierzytelnień oraz uruchamia Critical Auth w całej szafie.',
        'Deterministyczny rollback: najpierw bezinwazyjnie zweryfikuj łączność RADIUS przypiętą do VRF z poziomu CLI poleceniem `test aaa group ISE_GROUP <test-user> <pass> new-code`! Zapisz poprzednią konfigurację `aaa group` / `source-interface` w `flash:pre-vrf-aaa.cfg` i wycofaj przez `configure replace`, jeśli `test aaa` zawiedzie.'
      ],
      cliTitles: [
        'Grupa RADIUS świadoma VRF, przypięcie Source-Interface i konfiguracja klientów CoA VRF',
        'Weryfikacja routingu VRF, Source-Interface i osiągalności CoA (`test aaa`)'
      ],
      expected:
        'Simulated evidence: `show aaa servers` weryfikuje stan `UP` dla `ISE-PSN-01 (10.255.10.11)` ze źródłem `Loopback0 (10.255.1.25)` wewnątrz `VRF: CORP_MGMT`, zgodnie z tablicą `ip route vrf CORP_MGMT` oraz wpisami `vrf CORP_MGMT` w sekcji `aaa server radius dynamic-author`.',
      comparisonTable: {
        title: 'Umiejscowienie transportu RADIUS i CoA: In-Band Loopback0 vs `Mgmt-vrf` (`Gi0/0`)',
        headers: ['Wybór projektowy', 'Niezawodność i failover', 'Wymagania CoA i VRF', 'Zastrzeżenie operacyjne'],
        rows: [
          ['In-Band `Loopback0` (Global lub Mgmt VRF)', 'Przetrwa awarię pojedynczego uplinku i przełączenie Active StackWise przez ECMP/MEC', 'Przypnij `ip radius source-interface Loopback0` + zgodny VRF w `dynamic-author`', 'Wymaga aktywnego uplinku L3; najlepsza praktyka dla kampusów Catalyst 9000'],
          ['Out-of-Band `Mgmt-vrf` (`Gi0/0`)', 'Zależy od osobnego switcha OOB; zawodzi, gdy wpięto tylko `Gi0/0` switcha 1', 'Wymaga `ip vrf forwarding Mgmt-vrf` w `aaa group` + `dynamic-author vrf Mgmt-vrf`', 'Pojedynczy interfejs CPU 1G; łatwo powoduje asymetrię CoA przy braku trasy OOB do PSN'],
          ['Nieprzypięty interfejs wyjściowy (Default)', 'Zrywa się przy ECMP/zmianie trasy wraz ze zmianą fizycznego IP wyjściowego', 'ISE odrzuca nieznany `NAS-IP-Address` (`Attr 4`)', 'Bezwzględnie unikaj w produkcji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wstępne 802.1X/MAB przechodzi bezbłędnie, lecz każde CoA z ISE (`Port Bounce` / `Reauth` po logowaniu gościa CWA lub Posture) przekracza czas (`CoA Failed` w ISE)',
          causes: [
            'W `aaa server radius dynamic-author` brakuje `vrf <VRF_NAME>` przy `client <PSN-IP>`, przez co przełącznik ignoruje pakiety UDP/3799 wpadające do VRF zarządzania.',
            'Żądanie RADIUS `Access-Request` wyszło z `Loopback0` (`10.255.1.25`), natomiast `dynamic-author` słuchał tylko w `global` lub zapora wycina `UDP/3799` z PSN na `Loopback0`.'
          ],
          resolution: [
            'Sprawdź `show run | section dynamic-author` i potwierdź, że każdy IP węzła PSN zawiera jawnie `vrf <VRF_NAME>` zgodny z `aaa group server radius`.',
            'Zweryfikuj reguły zapory/ACL pod kątem dwukierunkowego przepuszczania `UDP/3799` między każdym PSN a adresem IP z `ip radius source-interface`.'
          ]
        },
        {
          symptom: 'ISE Live Logs przestają odbierać żądania ze stosu Catalyst 9300 natychmiast po przełączeniu uplinku rdzeniowego lub przełączeniu roli Active w StackWise',
          causes: [
            'Nigdy nie skonfigurowano `ip radius source-interface`, więc awaria uplinku przesunęła źródłowe IP na tranzytowy `/31` nieznany serwerowi ISE.',
            'RADIUS był przypisany do `Mgmt-vrf` (`Gi0/0`), a przełącznik 2 (nowy Active) miał odpięty kabel OOB `Gi0/0`.'
          ],
          resolution: [
            'Przypnij `ip radius source-interface Loopback0` wewnątrz `aaa group server radius` i zarejestruj `Loopback0` jako jedyne IP NAD w ISE.',
            'Zmigruj RADIUS/CoA z `Gi0/0` `Mgmt-vrf` na redundantny pasmowy `Loopback0` (albo podepnij `Gi0/0` na każdym członku stosu, jeśli wymagany jest OOB).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pominięcie `ip radius source-interface Loopback0` powoduje losowe awarie 802.1X na przełącznikach Catalyst 9300 z dwoma uplinkami, mimo że oba uplinki sięgają ISE?',
          a: 'Bez jawnego `source-interface` IOS-XE używa adresu IP tego fizycznego uplinku L3 lub SVI, którym pakiet opuszcza switch w stronę ISE (`NAS-IP-Address`). Gdy OSPF/ECMP przerzuci ruch z Uplink A na Uplink B, źródłowe IP ulega zmianie — w wyniku czego Cisco ISE odrzuca pakiety jako nieznany Network Access Device lub zgłasza błąd wspólnego sekretu.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób `aaa server radius dynamic-author` zawodzi po cichu, gdy RADIUS działa w niedomyślnym VRF (`CORP_MGMT` lub `Mgmt-vrf`)?',
          a: 'Dodanie `ip vrf forwarding <VRF>` wewnątrz `aaa group server radius` przenosi do tego VRF WYŁĄCZNIE wychodzący ruch uwierzytelniania i rozliczania RADIUS (`UDP 1812/1813`). Przychodzący odbiornik CoA (`UDP 3799`) pod `aaa server radius dynamic-author` słucha domyślnie w globalnej tablicy routingu `global`, dopóki każda linia `client <psn-ip> vrf <VRF>` jawnie nie zadeklaruje VRF.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego większość architektów kampusowych uruchamia RADIUS/TACACS+ po pasmowym `Loopback0` (w dedykowanym VRF zarządzania) zamiast po dedykowanym porcie OOB `Gi0/0` `Mgmt-vrf` na stosach Catalyst 9300?',
          a: 'W stosie StackWise tylko interfejs `Gi0/0` aktualnie aktywnego członka Active działa w `Mgmt-vrf` — więc przełączenie Active-na-Standby zrywa OOB, jeśli każdy członek stosu nie ma osobnego kabla do przełącznika OOB. Pasmowy `Loopback0` wykorzystuje redundantne uplinki danych 25G z płynnym L3 ECMP i odpornością StackWise.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak bezpiecznie przetestować osiągalność RADIUS świadomego VRF oraz zgodność wspólnego sekretu na żywym przełączniku przed przełączeniem portów produkcyjnych na nową `aaa group`?',
          a: 'Wykonaj `test aaa group <GROUP_NAME> <test-username> <password> new-code` bezpośrednio z trybu uprzywilejowanego EXEC. IOS-XE wyśle syntetyczny `Access-Request` dokładnie z VRF oraz `ip radius source-interface` przypisanych do tej `aaa group`, pozwalając potwierdzić widoczność w ISE Live Logs i zgodność klucza bez żadnego wpływu na użytkowników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przypięcie Source-Interface RADIUS świadomego VRF oraz walidacja symetrii VRF CoA',
        objectives: [
          'Powiązać `aaa group server radius` z `Loopback0` wewnątrz `VRF CORP_MGMT` i zweryfikować przez `test aaa`.',
          'Odtworzyć i naprawić niezgodność VRF w `dynamic-author` blokującą CoA.'
        ],
        steps: [
          'Skonfiguruj `Loopback0` w `vrf CORP_MGMT`, dodaj `ip vrf forwarding CORP_MGMT` + `ip radius source-interface Loopback0` do `ISE_RADIUS_GRP` oraz zarejestruj `Loopback0` w ISE.',
          'Uruchom `test aaa group ISE_RADIUS_GRP` i potwierdź w `show aaa servers` stan `UP` oraz `Source interface: Loopback0`.',
          'Wyzwól CoA Reauth z ISE bez `vrf CORP_MGMT` w `dynamic-author`, zaobserwuj timeout CoA, następnie dopisz `vrf CORP_MGMT` do `client` i potwierdź natychmiastowe CoA-ACK.'
        ]
      }
    }
  );
})();
