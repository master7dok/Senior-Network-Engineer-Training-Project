// Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 4 Localization (Subcats 9–10, 13 Topics)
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
    'catc-enterprise-integrations',
    {
      name: 'Інтеграції корпоративної екосистеми: ISE, Aruba Central, NetBox, ServiceNow, SIEM і GitOps',
      summary:
        'Розподіл площин власності (SSOT Intent проти Observed), звірка без авто-видалень, вебхуки для Splunk та MS Teams із дедуплікацією, нормалізація Cisco + Aruba Central, GitOps CI/CD ворота та стійкість сертифікатів/бекапів/NTP.'
    },
    {
      name: 'Integracje ekosystemu enterprise: ISE, Aruba Central, NetBox, ServiceNow, SIEM i GitOps',
      summary:
        'Rozdział własności (SSOT Intent vs Observed), uzgadnianie bez auto-kasowania, webhooki Splunk/MS Teams z deduplikacją, normalizacja Cisco + Aruba Central, bramki GitOps CI/CD oraz odporność certyfikatów, kopii i NTP.'
    }
  );

  regSub(
    'cisco',
    'catc-interview-portfolio',
    {
      name: 'Захист на співбесідах (B1–B2 + Principal), шаблони STAR, публічне портфоліо та резюме',
      summary:
        'Структуровані відповіді для співбесід по Reachable проти Managed, Stack-звірці, тихому обрізанню API, SWIM-відкату, сліпим зонам Assurance і SSOT, 6 шаблонів STAR із чесними плейсхолдерами та анонімізоване GitHub-портфоліо.'
    },
    {
      name: 'Obrona na rozmowach (B1–B2 + Principal), scenariusze STAR, publiczne portfolio i CV',
      summary:
        'Strukturyzowane odpowiedzi o Reachable vs Managed, uzgadnianiu stosów, ucinaniu API, granicach rollbacku SWIM, lukach Assurance i SSOT, 6 arkuszy STAR z uczciwymi placeholderami oraz zanonimizowane portfolio GitHub.'
    }
  );

  // =========================================================================
  // 1. catc-integ-multivendor-control-ecosystem
  // =========================================================================
  regTopic(
    'cisco',
    'catc-integ-multivendor-control-ecosystem',
    {
      title: 'Інтегрована екосистема: Catalyst Center, Cisco ISE, Aruba Central, NetBox, ServiceNow і Splunk',
      designBrief:
        'Інтегруйте Catalyst Center в операційну тканину разом із Cisco ISE, Aruba Central, NetBox DCIM/IPAM, ServiceNow ITSM, Splunk SIEM та Microsoft Teams без циклічних конфліктів перезапису.',
      overview:
        'Великі міжнародні компанії рідко використовують одного вендора: заводи працюють на Catalyst 9200/9300/9500 під Catalyst Center, бездротові чи віддалені майданчики — на HPE Aruba під Aruba Central, NAC — на Cisco ISE, стійки й IP — у NetBox, тікети — у ServiceNow, логи — у Splunk, а P1-сповіщення летять у Microsoft Teams! Без чітких **меж власності** зʼєднання цих систем створює циклічні петлі перезапису.',
      keyConcepts: [
        {
          term: 'Розділення архітектурних площин (Control, Identity, SSOT, ITSM, Observability)',
          detail: '**NetBox/IPAM** володіє наміром (`Intended State` — стійки, кабелі, сайти, підмережі). **Catalyst Center та Aruba Central** керують станом заліза (`Operational Control`). **Cisco ISE** володіє ідентичністю та TrustSec/RADIUS. **ServiceNow** веде зміни CAB і CMDB. **Splunk / Teams** споживають відфільтровані події.'
        },
        {
          term: 'Односпрямовані потоки подій проти циклічної синхронізації',
          detail: 'Уникайте двосторонніх петель авто-запису (`NetBox -> CatC -> NetBox -> ServiceNow`). Намір тече зверху вниз (`NetBox/Git -> Provision`), а телеметрія — знизу вгору (`Controllers -> Reconciliation Report / SIEM`).'
        },
        {
          term: 'Integration API Bundles і адаптер ServiceNow CMDB',
          detail: 'Пакети Platform включають конектори ServiceNow CMDB та інцидентів при критичних Assurance Issues — вимагають ліцензійного пакета Platform і фільтрації частоти.'
        }
      ],
      architectureDetails: [
        'Потік даних у нашій 50-сайтовій синтетичній архітектурі: NetBox зберігає стійки, ID сайтів і агреговані підмережі (`Intent`); Catalyst Center та Aruba Central вночі віддають спостережуваний стан у **конвеєр нормалізації й звірки** (`labs/catc-aruba-central-normalizer/` + `labs/catc-netbox-reconciliation/`), виводячи дифи на перевірку інженером.',
        'Передумова та ризик: двосторонній авто-запис між ServiceNow і NetBox без карантину видаляє реальні активи на час обслуговування щоразу, коли філіальний світч тимчасово стає `Unreachable`.',
        'Детермінований відкат: вимикайте окремі пакети вебхуків/ITSM у `Platform > Manage > Bundles`, не зачіпаючи read-only діагностику під час розбору шторму подій.'
      ],
      cliTitles: [
        'Карта потоків даних і власності для 50 мультивендорних майданчиків (синтетична архітектура)',
        'Запобіжник маршрутизації подій Webhook (проміжний шар Python)'
      ],
      expected:
        'Simulated evidence: подієво-орієнтована архітектура розділяє авторитативний намір (NetBox) від операційної телеметрії (CatC, Aruba Central, ISE, Splunk, ServiceNow) без циклічних петель.',
      comparisonTable: {
        title: 'Антипатерни інтеграції платформ проти безпечної архітектури',
        headers: ['Зона інтеграції', 'Небезпечний антипатерн', 'Безпечний продакшн-дизайн'],
        rows: [
          ['`CatC <-> NetBox`', 'Автоматично видаляти рядки в NetBox при зникненні пінгу світча', 'Недеструктивний звіт дифу (`Quarantine Diff`) до списання'],
          ['`CatC <-> ServiceNow`', 'Штовхати всі інфо-логи рівнів 1–5 -> 5 000 тікетів/день!', 'Дедуплікувати й фільтрувати суворо `P1/P2` інфраструктурні Issues'],
          ['`CatC <-> ISE`', 'Вручну правити NAD в ISE й переадресовувати світчі в CatC окремо', 'Синхронізувати створення NAD через ERS + підписати `pxGrid`'],
          ['`CatC + Aruba Central`', 'Тримати несумісні ручні CSV-таблиці', 'Канонічна нормалізована схема (`hostname`, `vendor`, `serial`, `site`, `os`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після увімкнення ServiceNow Event Connector черга IT-підтримки отримала 4 200 P2-тікетів за одну ніч',
          causes: ['Підписка відправляла ВСІ події Assurance (включно з дрібними попередженнями роумінгу 4 000 вузлів) без фільтра критичності та придушення флапів.'],
          resolution: ['Обмежте Event Subscriptions лише стійкими інфраструктурними `P1/P2` інцидентами (падіння пристрою/аплинку, прострочення сертифіката) та додайте дедуплікацію в middleware.']
        },
        {
          symptom: 'Із NetBox CMDB зникли 18 комутаторів після нічного обриву оптики на Заводі #4',
          causes: ['Синхронізатор сприйняв статус `Unreachable` чи неповну видачу Catalyst Center як списання і викликав `DELETE /api/dcim/devices/`!'],
          resolution: ['Повністю заберіть право на автоматичний DELETE у скриптів синхронізації; переводьте зниклі пристрої у статус **`Quarantine / Audit Review`** для перевірки людиною.']
        }
      ],
      interviewQA: [
        {
          q: 'Як спроєктувати чисту інтеграцію між Catalyst Center, Cisco ISE, Aruba Central, NetBox, ServiceNow та Splunk без взаємних конфліктів перезапису?',
          a: 'B1-B2: Закріпити за кожною системою свою чітку роль, щоб дані йшли в одному напрямку без циклічного затирання. Детальніше рівня Senior: зафіксуйте власність за доменами — NetBox/IPAM тримає намір (стійки, сайти, CIDR), Catalyst Center і Aruba Central керують обладнанням, ISE веде політики доступу, ServiceNow тримає CAB-тікети й бізнес-активи, Splunk/Teams отримують фільтровані події. Звіряйте контролери з NetBox через недеструктивні звіти розбіжностей.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо фільтрувати й дедуплікувати події Assurance перед створенням інцидентів у ServiceNow?',
          a: 'Бездротові й дротові мережі на 4 000 пристроїв генерують тисячі дрібних клієнтських подій на добу; невідфільтровані вебхуки затоплять ITSM і сховаються за шумом реальні P1-збої заводів.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається операційно, якщо і NetBox, і Catalyst Center отримають права автоматичного запису одне в одного?',
          a: 'Будь-яка опечатка чи тимчасовий збій збору на одному боці починає безкінечно перекидатися туди й назад, розмиваючи розуміння істинного стану мережі.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ліцензування / пакети Platform впливають на конектори ServiceNow ITSM і вебхуки в Catalyst Center?',
          a: 'Підписки Event Subscriptions, вебхуки та готові інтеграції ServiceNow належать до можливостей/пакетів **Platform** (поряд із рівнем Advantage); перед запуском потрібно активувати бандл і перевірити ліміти.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Фільтрація подій та недеструктивний розподіл власності між платформами',
        objectives: ['Оффлайн webhook JSON і специфікація дифу CMDB (`labs/catc-event-webhook-processor/`)'],
        steps: [
          'Проженіть `route_catc_event()` на падінні P1-аплинку проти інформаційного шуму AP.',
          'Розпишіть чіткі поля `Data Owner` між NetBox, Catalyst Center, Aruba Central, ISE та ServiceNow.',
          'Перевірте політику карантину без видалень для тимчасово недосяжних філій.'
        ]
      }
    },
    {
      title: 'Zintegrowany ekosystem: Catalyst Center, Cisco ISE, Aruba Central, NetBox, ServiceNow i Splunk',
      designBrief:
        'Połącz Catalyst Center ze środowiskiem Cisco ISE, Aruba Central, NetBox DCIM/IPAM, ServiceNow ITSM, Splunk SIEM oraz Microsoft Teams bez pętli wzajemnego nadpisywania danych.',
      overview:
        'Międzynarodowe przedsiębiorstwa rzadko polegają na jednym dostawcy: zakłady pracują na Catalyst 9200/9300/9500 pod Catalyst Center, oddziały Wi-Fi na HPE Aruba pod Aruba Central, NAC na Cisco ISE, szafy i adresacja IP w NetBox, bilety w ServiceNow, logi w Splunk, a alarmy P1 w Microsoft Teams! Bez jasnych **granic własności** spięcie tych narzędzi tworzy pętle sprzecznych nadpisań.',
      keyConcepts: [
        {
          term: 'Separacja płaszczyzn architektury (Control, Identity, SSOT, ITSM, Observability)',
          detail: '**NetBox/IPAM** jest właścicielem intencji (`Intended State`: szafy, okablowanie, lokalizacje, podsieci). **Catalyst Center i Aruba Central** odpowiadają za stan operacyjny sprzętu. **Cisco ISE** zarządza tożsamością i TrustSec/RADIUS. **ServiceNow** prowadzi zmiany CAB i CMDB. **Splunk / Teams** odbierają filtrowane zdarzenia.'
        },
        {
          term: 'Jednokierunkowe przepływy zdarzeń vs pętle dwukierunkowe',
          detail: 'Unikaj pętli automatycznego zapisu (`NetBox -> CatC -> NetBox -> ServiceNow`). Intencja płynie z góry w dół (`NetBox/Git -> Provision`), a obserwowany stan z dołu do góry (`Controllers -> Raport uzgodnienia / SIEM`).'
        },
        {
          term: 'Pakiety Integration API i adapter ServiceNow CMDB',
          detail: 'Wbudowane integracje ServiceNow ITSM/CMDB działają poprzez pakiety Platform i wymagają aktywacji paczki oraz kontroli częstotliwości zdarzeń.'
        }
      ],
      architectureDetails: [
        'Przepływ danych w naszej syntetycznej architekturze 50 lokalizacji: NetBox przechowuje szafy, ID zakładów i zbiorcze podsieci (`Intent`); Catalyst Center i Aruba Central raportują stan nocny do **potoku normalizacji i uzgadniania** (`labs/catc-aruba-central-normalizer/` + `labs/catc-netbox-reconciliation/`), tworząc raporty różnic dla inżynierów.',
        'Warunek wstępny i ryzyko: dwukierunkowa autosynchronizacja ServiceNow/NetBox bez kwarantanny kasuje realne obiekty podczas okna serwisowego, gdy przełącznik oddziałowy przejściowo przejdzie w `Unreachable`.',
        'Deterministyczne wycofanie: wyłączaj pojedyncze pakiety webhooków/ITSM w `Platform > Manage > Bundles`, zachowując diagnostykę read-only podczas analizy burzy alarmów.'
      ],
      cliTitles: [
        'Mapa przepływu danych i własności dla 50 lokalizacji wielodostawcowych (architektura syntetyczna)',
        'Ochrona routingu zdarzeń Webhook (wzorzec warstwy pośredniej Python)'
      ],
      expected:
        'Simulated evidence: architektura sterowana zdarzeniami rozdziela autorytatywną intencję (NetBox) od telemetrii operacyjnej (CatC, Aruba Central, ISE, Splunk, ServiceNow) bez pętli sprzężenia zwrotnego.',
      comparisonTable: {
        title: 'Antywzorce integracji platform vs bezpieczna architektura',
        headers: ['Obszar integracji', 'Błędny antywzorzec', 'Bezpieczny wzorzec produkcyjny'],
        rows: [
          ['`CatC <-> NetBox`', 'Kasuj rekord w NetBox, gdy switch przestanie odpowiadać na ping', 'Niedestrukcyjny raport różnic (`Quarantine Diff`) przed wycofaniem'],
          ['`CatC <-> ServiceNow`', 'Wysyłaj wszystkie logi info 1–5 -> 5 000 biletów dziennie!', 'Deduplikuj i filtruj ściśle do incydentów `P1/P2` Assurance'],
          ['`CatC <-> ISE`', 'Zarządzaj ręcznie NAD w ISE i zmieniaj IP w CatC osobno', 'Synchronizuj tworzenie NAD przez ERS i subskrybuj `pxGrid`'],
          ['`CatC + Aruba Central`', 'Utrzymuj osobne niespójne arkusze CSV', 'Kanoniczny schemat znormalizowany (`hostname`, `vendor`, `serial`, `site`, `os`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Włączenie konektora ServiceNow Event zalało kolejkę IT liczbą 4 200 biletów P2 w jedną noc',
          causes: ['Subskrypcja kierowała WSZYSTKIE zdarzenia Assurance (w tym przejściowe ostrzeżenia klientów w skali 4 000 urządzeń) bez filtracji priorytetu ani tłumienia klapowania.'],
          resolution: ['Zawęź subskrypcje webhooków wyłącznie do trwałych incydentów infrastrukturalnych (`P1/P2`, awarie portów/urządzeń, certyfikaty) oraz włącz deduplikację w warstwie pośredniej.']
        },
        {
          symptom: 'NetBox CMDB skasował 18 przełączników po nocnym przecięciu światłowodu w Zakładzie #4',
          causes: ['Skrypt synchronizujący potraktował stan `Unreachable` lub brak w częściowym eksporcie jako wycofanie i wysłał `DELETE /api/dcim/devices/`!'],
          resolution: ['Odbierz uprawnienia auto-DELETE skryptom synchronizacji; przenoś brakujące urządzenia w stan **`Quarantine / Audit Review`** do weryfikacji inżynierskiej.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak zaprojektujesz czystą integrację Catalyst Center, Cisco ISE, Aruba Central, NetBox, ServiceNow i Splunk bez wzajemnego nadpisywania danych?',
          a: 'B1-B2: Przydziel każdemu systemowi jedną jasną rolę, aby dane płynęły w jednym kierunku zamiast wzajemnie się nadpisywać. Szczegóły Senior: wyznacz własność według domeny — NetBox/IPAM trzyma intencję (szafy, lokalizacje, CIDR), Catalyst Center i Aruba Central kontrolują sprzęt, ISE egzekwuje polityki NAC, ServiceNow zarządza zmianami CAB i cyklem aktywów, a Splunk/Teams odbierają przefiltrowane zdarzenia przez raporty uzgodnienia zamiast ślepych zapisów zwrotnych.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego integracja Catalyst Center -> ServiceNow musi filtrować i deduplikować zdarzenia Assurance przed otwarciem biletu?',
          a: 'Środowisko 4 000 urządzeń generuje tysiące drobnych alertów klienckich i roamingowych na dobę; nieprzefiltrowane webhooki zalewają kolejki ITSM i maskują prawdziwe awarie P1 w fabrykach.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie operacyjnie, gdy zarówno NetBox, jak i Catalyst Center otrzymają automatyczne uprawnienia zapisu do siebie nawzajem?',
          a: 'Drobna literówka lub chwilowy błąd kolekcji w jednym systemie zacznie krążyć między obiema bazami, odbierając zespołowi pewność co do stanu faktycznego.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak licencjonowanie i pakiety Platform wpływają na konektory ServiceNow ITSM oraz webhooki w Catalyst Center?',
          a: 'Natywne Event Subscriptions, webhooki i gotowe przepływy ServiceNow należą do możliwości **Platform** i wymagają aktywowanego pakietu oraz kompatybilnego licencjonowania Advantage.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Filtrowanie zdarzeń oraz niedestrukcyjny podział własności między platformami',
        objectives: ['JSON webhooka offline i specyfikacja diffu CMDB (`labs/catc-event-webhook-processor/`)'],
        steps: [
          'Przetestuj `route_catc_event()` na spadku uplinka P1 vs szumie informacyjnym AP.',
          'Przypisz jasnych właścicieli (`Data Owner`) między NetBox, Catalyst Center, Aruba Central, ISE i ServiceNow.',
          'Zweryfikuj politykę kwarantanny bez automatycznego usuwania przy nieosiągalnych oddziałach.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. catc-ssot-data-owner-conflict-resolution
  // =========================================================================
  regTopic(
    'cisco',
    'catc-ssot-data-owner-conflict-resolution',
    {
      title: 'Single Source of Truth (SSOT) проти операційного стану: розвʼязання конфліктів без видалення валідних записів',
      designBrief:
        'Чітко розрізняйте Intended State, Operational State, Data Owner та SSOT, коли NetBox, Catalyst Center, Cisco ISE та ServiceNow розходяться щодо одного й того самого фізичного пристрою.',
      overview:
        'Побудувати «Single Source of Truth (SSOT)» легко на слайді й важко в живих операціях! Коли NetBox показує на `PL-S01-SW11` один серійник `FOC2401101X`, Catalyst Center звітує два серійники стеку (`FOC2401101X, FOC2401202X`) у `Managed`, а ServiceNow досі тримає старе імʼя 2022 року — рятує **федеративна власність за атрибутами (`Data Owner`)**, розділення **Наміру та Спостереження** і правило **Карантину перед мутацією**.',
      keyConcepts: [
        {
          term: 'Intended State (Намір) проти Observed Operational State (Факт)',
          detail: '**Intended State** (NetBox/Git): «Світч має працювати на 17.12.4 у Будівлі B1 із IP `10.240.0.12`». **Observed State** (Catalyst Center API): «Живий SNMP/SSH бачить `FOC2401101X` на 17.9.4a». Не змішуйте намір і факт в одному полі — порівнюйте їх!'
        },
        {
          term: 'Матриця поатрибутної власності (Federated SSOT)',
          detail: 'Жодна база не володіє всім! **Фінанси/ServiceNow** тримають гарантію, інвентарний номер і центр витрат. **NetBox** володіє стійками, патчами портів, VLAN і планом CIDR. **Catalyst Center** володіє живою версією ОС, виявленими серійниками, лічильниками та Assurance.'
        },
        {
          term: 'Класифікація конфліктів без авто-видалення',
          detail: 'Діліть розбіжності на чіткі класи: `(A) Observed_Only` (неврахований brownfield-світч -> тікет на внесення в NetBox), `(B) Intent_Only` (замовлене/незмонтоване залізо -> не видаляти!), `(C) Attribute_Mismatch` (конфлікт серійника/сайту), `(D) Stale_Partial` (ігнорувати до відновлення Resync).'
        }
      ],
      architectureDetails: [
        'Чому видалення `Intent_Only` руйнує проєкти: відділ закупівель вносить замовлені C9300 у NetBox (`Planned`/`Staged`) за тижні до розпаковки — наївний скрипт не бачить їх в опитуванні та помилково стирає спланований проєкт!',
        'Крайовий випадок розширення стеку: якщо технік вночі додав другий модуль у стек без правки NetBox Virtual Chassis, Catalyst Center бачить `2` серійники — класифікатор позначає `NEW_STACK_MEMBER_DETECTED` замість стирання шасі!',
        'Передумова та ризик: ніколи не штовхайте автоматичні виправлення в NetBox, ISE чи Catalyst Center, якщо звірка `/count` не зійшлася або пристрій має статус `Partial Collection Failure`.',
        'Детермінований відкат: спочатку виводьте розбіжності у версіоновані JSON/Markdown звіти аудиту, а затверджені зміни застосовуйте транзакційно з ID тікета `change_ticket` та бекапом обʼєктів NetBox.'
      ],
      cliTitles: [
        'Чотиристоронній класифікатор конфліктів Intent проти Observed (Python 3.11+)',
        'Контракт федеративної власності даних (Governance JSON-схеми)'
      ],
      expected:
        'Simulated evidence: чотиристороння звірка точно класифікує `in_sync`, `stale_inventory`, `missing_in_cmdb` та `rma_serial_conflict` без автоматичних викликів `DELETE` у NetBox.',
      comparisonTable: {
        title: 'Розбіжність між системами: точна політика вирішення',
        headers: ['Ситуація конфлікту', 'Що каже NetBox', 'Що каже Catalyst Center', 'Безпечна політика'],
        rows: [
          ['**Замовлене залізо до монтажу**', 'Світч у статусі `Planned` існує', 'Відсутній у `/network-device`', 'Лишити в NetBox (`INTENT_ONLY`); нуль видалень'],
          ['**Технік додав члена стеку #2**', '1 серійник (`SN1`)', '2 серійники (`SN1, SN2`) `Managed`', 'Довіряти факту заліза -> запропонувати додати Bay 2 у Virtual Chassis'],
          ['**Незадокументована шафа brownfield**', 'Відсутній', '`Reachable` + `Managed` світч', 'Прапорець `SHADOW_IT_UNRECORDED` -> ревʼю та внесення в CMDB'],
          ['**Збій часткового збору**', '`17.12.4`', '`Partial Collection Failure` (`17.6`)', '`HOLD (UNTRUSTED)` -> спершу полагодити SSH/SNMP, перш ніж вірити ОС']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NetBox і Catalyst Center розходяться щодо будівлі для 14 перенесених шафових світчів',
          causes: ['Команда інфраструктури оновила теги будівлі в NetBox, але призначення Site у Catalyst Center лишилося старим (`SITE_PLACEMENT_DRIFT`).'],
          resolution: ['Запустіть `classify_asset_conflict()`, перевірте фізичні аплинки LLDP і виконайте кероване перепризначення Site в Catalyst Center (з урахуванням пулів і Wi-Fi).']
        },
        {
          symptom: 'Автоматизація позначила 40 нових світчів у коробках на складі як «Списані» та звільнила їхні IP в NetBox',
          causes: ['Звірник сприйняв пристрої зі статусом `planned/staged` як зниклі з продакшену.'],
          resolution: ['Явно враховуйте життєвий статус (`planned`, `staged`, `active`, `decommissioning`) до класифікації зниклих активів.']
        }
      ],
      interviewQA: [
        {
          q: 'Як спроєктувати Single Source of Truth (SSOT), коли NetBox, Catalyst Center, Cisco ISE та ServiceNow показують суперечливі дані по одних світчах?',
          a: 'B1-B2: Розділити власність за атрибутами та порівнювати Намір із Фактом без авто-видалення розбіжностей. Детальніше рівня Senior: SSOT має бути федеративним за полями (`NetBox` володіє стійками, портами, CIDR і наміром; `Catalyst Center` спостерігає живі серійники, ОС і лінки; `ServiceNow` веде фінанси й CAB; `ISE` тримає NAD-довіру). Звіряйте `/count` та `collectionStatus == Managed` і спрямовуйте конфлікти в чергу ревʼю замість сліпих видалень.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому небезпечно бездумно заливати «живий спостережуваний стан» поверх «Запланованого SSOT»?',
          a: 'Якщо хтось в цеху вимкне світч або встромить саморобний міні-світч, перезапис Intended SSOT тихо узаконить збій чи стороннє залізо замість підняття тривоги дрейфу!',
          difficulty: 'Principal'
        },
        {
          q: 'Інженер замінив RMA-світч о 03:00 ночі, не оновивши NetBox та ServiceNow. Як якісний звірник це знайде й виправить?',
          a: 'Він співставить існуючий hostname/Mgmt IP із новим `Managed` серійником (`SERIAL_RMA_MISMATCH`), підтвердить недоступність старого серійника, збереже стійкові координати та відкриє див/тікет на запис заміни RMA.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо будь-який рушій звірки NetBox <-> Catalyst Center мусить враховувати статус `planned`/`staged`/`active`?',
          a: 'Закуплені світчі законно живуть у NetBox до розпаковки та проходження PnP; ігнорування життєвого циклу хибно нищить підготовку нових філій.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Недеструктивний класифікатор конфліктів між JSON NetBox і Catalyst Center',
        objectives: ['Оффлайн-пакет Python `labs/catc-netbox-reconciler/`'],
        steps: [
          'Проженіть `classify_asset_conflict()` на `Planned` світчах NetBox, збоях `Partial Collection` та дифах стеків із кількома серійниками.',
          'Перевірте відсутність автоматичних видалень при неповних чи застарілих даних контролера.',
          'Дослідіть тестові перевірки у `labs/catc-netbox-reconciler/`.'
        ]
      }
    },
    {
      title: 'Single Source of Truth (SSOT) vs stan operacyjny: rozwiązywanie konfliktów bez kasowania poprawnych rekordów',
      designBrief:
        'Rozróżniaj precyzyjnie Intended State, Operational State, Data Owner i SSOT, gdy NetBox, Catalyst Center, Cisco ISE i ServiceNow nie zgadzają się co do tego samego fizycznego urządzenia.',
      overview:
        'Hasło „zbudujmy SSOT” świetnie wygląda na slajdzie, a w praktyce bywa brutalne! Gdy NetBox twierdzi, że `PL-S01-SW11` ma jeden serial `FOC2401101X`, Catalyst Center widzi dwa seriale stosu (`FOC2401101X, FOC2401202X`) jako `Managed`, a ServiceNow pamięta starą nazwę z 2022 roku — potrzebujesz **federacyjnej własności per atrybut (`Data Owner`)**, rozdziału **Intencji od Stanu Obserwowanego** i **kwarantanny przed zapisem**.',
      keyConcepts: [
        {
          term: 'Intended State (Intencja) vs Observed Operational State (Fakt)',
          detail: '**Intended State** (NetBox/Git): „Przełącznik ma działać na 17.12.4 w Budynku B1 z IP `10.240.0.12`”. **Observed State** (API Catalyst Center): „Żywe SNMP/SSH widzi `FOC2401101X` z 17.9.4a”. Nie spłaszczaj obu w jedno pole — porównuj je!'
        },
        {
          term: 'Macierz własności atrybutów (Federated SSOT)',
          detail: 'Jedna baza nie jest właścicielem wszystkiego! **Finanse/ServiceNow** posiadają gwarancję, etykiety i centra kosztów. **NetBox** posiada szafy, kable, VLAN-y i podsieci. **Catalyst Center** posiada żywą wersję OS, wykryte seriale, porty i Assurance.'
        },
        {
          term: 'Bezpieczna klasyfikacja niezgodności bez auto-usuwania',
          detail: 'Dziel różnice na jawne koszyki: `(A) Observed_Only` (nieudokumentowany switch brownfield -> bilet dodania do NetBox), `(B) Intent_Only` (sprzęt zamówiony/w pudełkach -> NIE kasować!), `(C) Attribute_Mismatch` (konflikt serialu/IP/lokalizacji), `(D) Stale_Partial` (wstrzymać do pełnego Resync).'
        }
      ],
      architectureDetails: [
        'Dlaczego kasowanie `Intent_Only` psuje projekty: zakupy wpisują C9300 do NetBoxa (`Planned`/`Staged`) tygodnie przed montażem — naiwny skrypt nie widzi ich w API i omyłkowo kasuje plany oddziału!',
        'Przypadek dołożenia modułu stosu: po nocnym dołożeniu 2. członka do stosu bez wpisu w NetBox Virtual Chassis, Catalyst Center wykrywa `2` seriale — klasyfikator oznacza `NEW_STACK_MEMBER_DETECTED` bez nadpisywania obudowy bazowej!',
        'Warunek wstępny i ryzyko: nigdy nie wypychaj automatycznych korekt do NetBox, ISE ani Catalyst Center, jeśli weryfikacja `/count` zawiodła lub urządzenie ma `Partial Collection Failure`.',
        'Deterministyczne wycofanie: najpierw generuj wersjonowane raporty różnic JSON/Markdown, a zaakceptowane poprawki wykonuj transakcyjnie z ID zmiany `change_ticket` i migawką NetBox.'
      ],
      cliTitles: [
        'Czterokierunkowy klasyfikator konfliktów Intent vs Observed (Python 3.11+)',
        'Kontrakt federacyjnej własności danych (Zarządzanie schematem JSON)'
      ],
      expected:
        'Simulated evidence: czterostronne uzgadnianie klasyfikuje `in_sync`, `stale_inventory`, `missing_in_cmdb` i `rma_serial_conflict` bez automatycznych żądań `DELETE` wobec NetBoxa.',
      comparisonTable: {
        title: 'Gdy systemy sobie przeczą: polityka rozstrzygania',
        headers: ['Przypadek konfliktu', 'NetBox mówi', 'Catalyst Center mówi', 'Bezpieczna polityka'],
        rows: [
          ['**Zamówiony / niezainstalowany sprzęt**', 'Switch `Planned` istnieje', 'Brak w `/network-device`', 'Zachowaj w NetBox (`INTENT_ONLY`); zero kasowania'],
          ['**Technik dodał 2. członka stosu**', '1 serial (`SN1`)', '2 seriale (`SN1, SN2`) `Managed`', 'Ufaj odkryciu sprzętu -> zaproponuj dodanie Bay 2 w Virtual Chassis'],
          ['**Nieudokumentowana szafa brownfield**', 'Brak wpisu', '`Reachable` + `Managed`', 'Oznacz `SHADOW_IT_UNRECORDED` -> weryfikacja i dodanie do CMDB'],
          ['**Błąd częściowej kolekcji**', '`17.12.4`', '`Partial Collection Failure` (`17.6`)', '`HOLD (UNTRUSTED)` -> napraw najpierw SSH/SNMP zanim zaufasz OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'NetBox CMDB i Catalyst Center różnią się lokalizacją budynku dla 14 przeniesionych przełączników',
          causes: ['Zespół infrastruktury poprawił budynek w NetBox, ale przypisanie Site w Catalyst Center zostało na starym obszarze (`SITE_PLACEMENT_DRIFT`).'],
          resolution: ['Uruchom audyt `classify_asset_conflict()`, potwierdź fizyczne sąsiedztwo LLDP i wykonaj kontrolowane przypisanie Site (pamiętając o pulach i Wi-Fi).']
        },
        {
          symptom: 'Automatyzacja oznaczyła 40 nowych przełączników czekających w kartonach jako „Brakujące” i zwolniła ich IP w NetBox',
          causes: ['Uzgodnienie potraktowało status `planned/staged` nieobecny w żywym API jako sprzęt zlikwidowany!'],
          resolution: ['Sprawdzaj jawnie cykl życia (`planned`, `staged`, `active`, `decommissioning`) przed kwalifikacją sprzętu jako zaginionego.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak zaprojektujesz Single Source of Truth (SSOT), gdy NetBox, Catalyst Center, Cisco ISE i ServiceNow mają sprzeczne dane o tych samych przełącznikach?',
          a: 'B1-B2: Przydziel własność per atrybut i porównuj Intencję ze Stanem Faktycznym bez automatycznego kasowania niezgodności. Szczegóły Senior: prawdziwe SSOT jest federacyjne (`NetBox` ma szafy, porty, CIDR i intencję; `Catalyst Center` obserwuje żywe seriale, OS i linki; `ServiceNow` finanse i CAB; `ISE` zaufanie NAD). Weryfikuj `/count` oraz `collectionStatus == Managed` i kieruj niezgodności do kolejki przeglądów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nadpisywanie „Planowanego SSOT” tym, co „Aktualnie żyje w sieci”, jest niebezpieczne?',
          a: 'Gdy ktoś wyłączy switch na hali lub podepnie nieautoryzowany mini-switch, nadpisanie Intended SSOT po cichu zalegalizuje awarię lub dzikie urządzenie zamiast podnieść alarm dryfu!',
          difficulty: 'Principal'
        },
        {
          q: 'Technik wymienił w nocy uszkodzony switch RMA o 03:00 bez aktualizacji NetBox i ServiceNow. Jak dobry system uzgadniania to wykryje?',
          a: 'Dopasuje istniejący hostname/Mgmt IP z nowym numerem seryjnym w stanie `Managed` (`SERIAL_RMA_MISMATCH`), sprawdzi brak starego serialu, zachowa lokalizację w szafie i wygeneruje bilet/diff aktualizacji RMA.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego cykl życia (`planned`, `staged`, `active`) musi istnieć w każdym silniku uzgodnień NetBox <-> Catalyst Center?',
          a: 'Sprzęt w dostawie i stagingu istnieje legalnie w NetBox *przed* włączeniem prądu i PnP; pominięcie stanu życia niszczy przygotowania nowych lokalizacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie niedestrukcyjnego klasyfikatora konfliktów między JSON NetBox i Catalyst Center',
        objectives: ['Pakiet offline Python `labs/catc-netbox-reconciler/`'],
        steps: [
          'Przepuść przez `classify_asset_conflict()` przełączniki `Planned` z NetBoxa, błędy `Partial Collection` i różnice stosów wieloserialowych.',
          'Potwierdź zero automatycznych usunięć przy niepełnych lub nieaktualnych danych kontrolera.',
          'Sprawdź asercje testowe w `labs/catc-netbox-reconciler/`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. catc-integ-webhooks-events-siem-chatops
  // =========================================================================
  regTopic(
    'cisco',
    'catc-integ-webhooks-events-siem-chatops',
    {
      title: 'Подієві вебхуки, сповіщення Platform, кореляція SIEM та ChatOps у Microsoft Teams',
      designBrief:
        'Налаштуйте Event Subscriptions та HTTPS-вебхуки Catalyst Center для Splunk SIEM, ServiceNow та Microsoft Teams із перевіркою TLS/HMAC і захистом від інформаційного перевантаження.',
      overview:
        'Опитувати `/dna/intent/api/v1/issues` кожні 30 секунд на 4 000 пристроїв даремно витрачає бюджет API — краще використати **Event-Driven Integrations**. **Event Catalog & Webhook Destinations** у Catalyst Center миттєво штовхають JSON поверх HTTPS при серйозних інцидентах Assurance, подіях SWIM або Compliance, живлячи Splunk SIEM і картки Microsoft Teams / Slack.',
      keyConcepts: [
        {
          term: 'Категорії Event Catalog та маршрутизація за критичністю',
          detail: 'Підписуйтесь вибірково на домени (`NETWORK_ISSUE`, `SWIM`, `DEVICE_COMPLIANCE`, `SYSTEM_HEALTH`) і високий поріг серйозності, а не зливайте весь шум `INFO` у робочі чати чи ITSM!'
        },
        {
          term: 'Безпечний транспорт вебхуків (`HTTPS + Auth Headers + санітизація`)',
          detail: 'Захищайте приймачі вебхуків сертифікатом TLS + заголовками секретів Bearer/HMAC і ставте проміжну дедуплікацію перед Microsoft Teams / Slack.'
        },
        {
          term: 'Подвійний слід аудиту в SIEM (`Splunk`)',
          detail: 'Спрямовуйте в Splunk як аудит-логи самої платформи Catalyst Center, так і системні логи комутаторів — тоді аудит точно покаже, *хто і яким API-токеном* ініціював зміну на світчі.'
        }
      ],
      architectureDetails: [
        'Ліміт вебхуків Microsoft Teams: Teams жорстко дроселює сплески (`~4–5 req/sec`); лавина з 200 алертів падіння AP під час ребуту PoE-світча зловить HTTP `429`! Агрегуйте сповіщення на рівні сайту (`"PL-S01-MFG: 1 Switch + 14 APs Unreachable"`).',
        'Придушення «батько-дитина» (Parent-Child suppression): приглушуйте алерти десятків AP, якщо впав їхній живлячий PoE-комутатор доступу.',
        'Передумова та ризик: НІКОЛИ не передавайте в загальні канали Slack/Teams API-токени Catalyst Center, рядки SNMP чи фрагменти паролів усередині тексту карток.',
        'Детермінований відкат: галасливу підписку Event Subscription миттєво вимикайте через `Platform > Developer Toolkit > Event Notifications` без жодного впливу на світчі чи збір телеметрії.'
      ],
      cliTitles: [
        'Приклад JSON-пейлоаду вебхука Catalyst Center і безпечний генератор зведення ChatOps',
        'Дводжерельна стратегія кореляції аудиту в Splunk SIEM'
      ],
      expected:
        'Simulated evidence: приймач вебхуків дедуплікує батьківсько-дочірні тривоги для MS Teams, маскує секрети, шле структуровані події в Splunk і поєднується з рідким резервним опитуванням `/issues`.',
      comparisonTable: {
        title: 'Порівняння регулярного опитування та подієвих вебхуків',
        headers: ['Патерн', 'Затримка', 'Навантаження та відмовостійкість'],
        rows: [
          ['**Планове опитування (`/issues` кожні 5 хв)**', 'Затримка до 5 хв', 'Рівномірне тло API; легко переживає рестарт приймача'],
          ['**HTTPS-вебхуки (`Event Notifications`)**', 'Секунди (`Майже миттєво`)', 'Нуль порожніх запитів; **вимагає резервної звірки кожні 15–30 хв на випадок недоступності приймача!**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Канал Microsoft Teams у NOC пропустив 3-годинну аварію вночі, хоча Assurance зафіксував `P1` Issue',
          causes: ['Teams повернув `429` під неагрегованим сплеском 85 тривог AP АБО вихідному HTTPS вебхука бракувало виключення корпоративного проксі / довіри SubCA у Trustpool.'],
          resolution: ['Імпортуйте ланцюг CA приймача у Trustpool Catalyst Center, додайте агрегацію в middleware І налаштуйте легкий резервний полер `/issues?priority=P1` кожні 15 хв!']
        },
        {
          symptom: 'Слід SIEM не може встановити, який саме інженер запустив перезавантаження світча через Catalyst Center API',
          causes: ['Десять інженерів ділили один спільний сервісний акаунт `api-admin` без індивідуальних токенів чи привʼязки тікетів ITSM.'],
          resolution: ['Налаштуйте індивідуальний SAML-вхід для людей і окремі токени для CI/CD-конвеєрів із метаданими тікета `CHG` ServiceNow.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому надійний моніторинг поєднує подієві вебхуки з рідким резервним опитуванням REST, а не покладається на самі лише вебхуки?',
          a: 'B1-B2: Вебхуки дають миттєвий алерт, а періодичний запит добирає те, що могло загубитися при падінні приймача. Детальніше рівня Senior: вебхуки знімають зайве навантаження на Kong, проте push-доставка може впасти під час рестарту сервера приймача чи 429 від MS Teams. Легкий 15–30-хвилинний прохід по `/issues` гарантує, що жоден P1 не загубиться.',
          difficulty: 'Principal'
        },
        {
          q: 'Як зупинити спам із 40 окремих повідомлень у Microsoft Teams за 2 секунди, коли зникло живлення на одному PoE-світчі?',
          a: 'Пропускайте вебхуки через легку middleware-кореляцію, яка придушує дочірні події AP під недосяжним батьківським світчем і надсилає ОДНУ зведену картку інциденту на сайт.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому доставка вебхуків Catalyst Center на внутрішні чи хмарні ендпоінти найчастіше ламається відразу після налаштування?',
          a: 'Зазвичай забувають завантажити Root/SubCA сертифікат цільового сервера у Trustpool Catalyst Center або трафік ріжеться на корпоративному проксі.',
          difficulty: 'Senior'
        },
        {
          q: 'Як служба безпеки в Splunk повʼязує зміну на світчі IOS-XE із викликом API в Catalyst Center?',
          a: 'Корелює журнали аудиту платформи Catalyst Center (`user`, `source IP`, `API endpoint`, `taskId`) з TACACS+ обліком на IOS-XE та повідомленнями `%SYS-5-CONFIG_I` за єдиним NTP-часом.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Обробка, дедуплікація та маршрутизація подій вебхуків Catalyst Center',
        objectives: ['Оффлайн-пакет `labs/catc-event-webhook-processor/`'],
        steps: [
          'Запустіть `labs/catc-event-webhook-processor/test_event_webhook_processor.py`, перевіривши дедуплікацію та маршрутизацію критичності.',
          'Дослідіть правило придушення «батько-дитина», що гасить шум у ChatOps при знеструмленні світча.',
          'Переконайтеся, що пейлоад вебхука редагує секрети й токени.'
        ]
      }
    },
    {
      title: 'Webhooki zdarzeniowe, powiadomienia Platform, korelacja SIEM i ChatOps w Microsoft Teams',
      designBrief:
        'Skonfiguruj Event Subscriptions i webhooki HTTPS Catalyst Center dla Splunk SIEM, ServiceNow oraz Microsoft Teams z walidacją TLS/HMAC i tłumieniem powodzi alertów.',
      overview:
        'Odpytywanie `/dna/intent/api/v1/issues` co 30 sekund dla 4 000 urządzeń marnuje limity API — dużo lepiej działają **integracje sterowane zdarzeniami**. **Event Catalog & Webhook Destinations** natychmiast wysyłają JSON po HTTPS przy poważnych problemach Assurance, SWIM lub Compliance, zasilając Splunk SIEM oraz karty Microsoft Teams / Slack.',
      keyConcepts: [
        {
          term: 'Kategorie Event Catalog i routing po priorytecie',
          detail: 'Subskrybuj wybiórczo domeny (`NETWORK_ISSUE`, `SWIM`, `DEVICE_COMPLIANCE`, `SYSTEM_HEALTH`) i wyższe progi ważności zamiast zasypywać ChatOps lub ITSM szumem `INFO`!'
        },
        {
          term: 'Bezpieczny transport webhooków (`HTTPS + Auth Headers + sanityzacja`)',
          detail: 'Podpisuj odbiorniki webhooków TLS + tajnymi nagłówkami Bearer/HMAC w ustawieniach docelowych oraz dodaj warstwę deduplikacji przed Microsoft Teams / Slack.'
        },
        {
          term: 'Podwójny ślad audytowy w SIEM (`Splunk`)',
          detail: 'Wysyłaj do Splunka zarówno logi audytu platformy Catalyst Center, jak i sysloga przełączników — audytor jednoznacznie powiąże *kto i jakim tokenem API* wyzwolił zmianę na sprzęcie.'
        }
      ],
      architectureDetails: [
        'Limity webhooków Microsoft Teams: Teams mocno limituje fale wiadomości (`~4–5 req/sec`); wysłanie 200 osobnych alertów AP po restarcie switcha PoE kończy się HTTP `429`! Agreguj alerty na poziomie lokalizacji (`"PL-S01-MFG: 1 Switch + 14 APs Unreachable"`).',
        'Tłumienie rodzic-dziecko (Parent-Child suppression): wyciszaj alarmy dziesiątek AP pod nieosiągalnym przełącznikiem PoE w szafie.',
        'Warunek wstępny i ryzyko: NIGDY nie umieszczaj tokenów API Catalyst Center, kluczy SNMP ani poświadczeń wewnątrz kart ChatOps wysyłanych do otwartych kanałów Teams/Slack.',
        'Deterministyczne wycofanie: hałaśliwą subskrypcję wyłączysz natychmiast w `Platform > Developer Toolkit > Event Notifications` bez przerywania telemetrii przełączników.'
      ],
      cliTitles: [
        'Przykładowy JSON webhooka Catalyst Center i bezpieczny generator kart ChatOps',
        'Dwuźródłowa strategia korelacji śladów audytu w Splunk SIEM'
      ],
      expected:
        'Simulated evidence: odbiornik webhooków deduplikuje zdarzenia nadrzędne/podrzędne dla MS Teams, maskuje sekrety, kieruje zdarzenia do Splunka i paruje się z rzadkim pollingiem `/issues`.',
      comparisonTable: {
        title: 'Porównanie cyklicznego odpytywania vs webhooków zdarzeniowych',
        headers: ['Wzorzec', 'Opóźnienie', 'Obciążenie i niezawodność'],
        rows: [
          ['**Cykliczny polling (`/issues` co 5 min)**', 'Do 5 min zwłoki', 'Stałe tło API; bezpiecznie przetrwa restart odbiornika'],
          ['**Webhooki HTTPS (`Event Notifications`)**', 'Sekundy (`Blisko real-time`)', 'Zero pustych zapytań; **wymaga zapasowego odpytania co 15–30 min na wypadek restartu odbiornika!**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kanał Microsoft Teams NOC przegapił 3-godzinną awarię w nocy mimo alarmu `P1` w Assurance',
          causes: ['Teams zwrócił HTTP `429` pod falą 85 osobnych alertów AP LUB brakowało zaufania dla SubCA webhooka w Trustpool Catalyst Center / wyjątku proxy.'],
          resolution: ['Zaimportuj łańcuch CA odbiornika do Trustpool Catalyst Center, agreguj dzieci w middleware ORAZ dodaj lekki zapasowy poller `/issues?priority=P1` co 15 min!']
        },
        {
          symptom: 'Ślad SIEM nie wykazuje, który inżynier uruchomił niespodziewany restart przez Catalyst Center API',
          causes: ['Dziesięciu inżynierów dzieliło wspólne konto techniczne `api-admin` bez indywidualnych tokenów i powiązanych ID zmian ITSM.'],
          resolution: ['Wymuś indywidualne logowanie SAML dla ludzi oraz oddzielne tokeny dla potoków CI/CD z przekazaniem numeru zmiany ServiceNow `CHG`.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjny monitoring łączy webhooki zdarzeniowe z rzadkim zapasowym pollingiem REST zamiast polegać w 100% na samych webhookach?',
          a: 'B1-B2: Webhooki dają natychmiastowy alert, a okresowe odpytanie wyłapuje to, co mogło przepaść przy restarcie odbiornika. Szczegóły Senior: webhooki odciążają Konga, ale dostarczanie push potrafi zawieść podczas restartu serwera lub limitu 429 w Teams; lekki przegląd `/issues` co 15–30 minut zapewnia, że żaden incydent P1 nie zaginie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak powstrzymać zalanie kanału Microsoft Teams przez 40 alertów w 2 sekundy przy mignięciu zasilania jednego switcha PoE?',
          a: 'Przepuść webhooki przez lekkie middleware korelacji tłumiące zdarzenia potomnych AP pod nieosiągalnym przełącznikiem nadrzędnym i publikuj JEDNĄ zbiorczą kartę incydentu dla lokalizacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego dostarczanie webhooków Catalyst Center do wewnętrznych lub chmurowych usług najczęściej zawodzi tuż po wdrożeniu?',
          a: 'Zazwyczaj brakuje certyfikatu Root/SubCA odbiornika w Trustpool Catalyst Center lub ruch wychodzący blokuje firmowe proxy.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zespół bezpieczeństwa w Splunku łączy zmianę wykonaną na przełączniku IOS-XE z wywołaniem API Catalyst Center?',
          a: 'Koreluje logi audytu Catalyst Center (`user`, `source IP`, `API endpoint`, `taskId`) z logami TACACS+ oraz `%SYS-5-CONFIG_I` na IOS-XE przy zsynchronizowanym czasie NTP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przetwarzanie, deduplikacja i routing zdarzeń webhooków Catalyst Center',
        objectives: ['Pakiet offline `labs/catc-event-webhook-processor/`'],
        steps: [
          'Uruchom `labs/catc-event-webhook-processor/test_event_webhook_processor.py`, weryfikując deduplikację i routing priorytetów.',
          'Sprawdź regułę tłumienia rodzic-dziecko ograniczającą szum ChatOps podczas awarii switcha.',
          'Potwierdź, że ładunki webhooka maskują sekrety i tokeny.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. catc-integ-aruba-central-multivendor-normalization
  // =========================================================================
  regTopic(
    'cisco',
    'catc-integ-aruba-central-multivendor-normalization',
    {
      title: 'Єдина мультивендорна експлуатація: нормалізація інвентарю Catalyst Center та HPE Aruba Central',
      designBrief:
        'Приведіть різні схеми API, моделі пагінації (1-based `offset/limit` проти курсорів OAuth2), шкали здоровʼя та стекові моделі Cisco Catalyst Center і HPE Aruba Central до єдиного канонічного інвентарю.',
      overview:
        'Багатонаціональні підприємства часто поєднують **комутацію Catalyst у Catalyst Center** із **Aruba CX / Instant AP у HPE Aruba Central**. Побудова єдиних дашбордів потужності чи звірки з NetBox вимагає **нормалізації схем**: зведення 1-based JSON `/network-device` та балів `1–10` Catalyst Center поруч із API Aruba Central у **єдину вендор-незалежну модель даних**!',
      keyConcepts: [
        {
          term: 'Канонічна мультивендорна схема пристрою',
          detail: 'Трансформуйте відповіді контролерів в уніфіковані поля: `canonical_id`, `vendor` (`cisco`|`aruba`), `hostname`, `mgmt_ip`, `device_type` (`switch`|`ap`|`wlc`|`gateway`), `model`, `serials[]` (список для І Cisco StackWise, І пар Aruba VSF/VSX!), `os_version`, `site_code`, `status`, `health_pct` (`0–100`).'
        },
        {
          term: 'Правила нормалізації StackWise / SVL проти Aruba VSF / VSX',
          detail: 'Catalyst Center групує стек/SVL в 1 логічний запис із серійниками через кому; Aruba Central для VSX часто віддає два окремих записи шасі з одним VSX cluster ID — нормалізатор мусить узгоджено рахувати обидва типи шасі!'
        },
        {
          term: 'Різниця автентифікації та пагінації між контролерами',
          detail: 'Catalyst Center використовує 1-годинний `X-Auth-Token` і 1-based `offset`/`limit<=500`. Aruba Central працює через OAuth2 (access/refresh токени) з лімітами запитів на добу та власними курсорами — тримайте окремі адаптери для кожного вендора!'
        }
      ],
      architectureDetails: [
        'Шкала оцінок здоровʼя: Catalyst Center дає ціле `1–10` (`10=здоровий`), тоді як інші контролери віддають статуси `Up/Down` чи відсотки — мапте `score * 10 = health_pct`, явно вказуючи `metric_source`, щоб не приховувати різну методику обчислення.',
        'Уніфікація назв сайтів (`CC-SSS-TYP`): запровадьте ідентичний код сайту (`PL-S01-MFG`) і в Catalyst Center Buildings, і в Aruba Central Sites/Groups для безпомилкових джоїнів без крихких регулярок.',
        'Передумова та ризик: не зливайте сліпо Cisco ISE TrustSec SGT і ролі Aruba ClearPass в одну таблицю без перевірки меж підтримки SXP на межі між вендорами.',
        'Детермінований відкат: зберігайте сирі вендорні знімки (`raw_catc/`, `raw_aruba/`) окремо від нормалізованого каталогу, щоб перерахувати мапінг оффлайн без повторного опитування мережі.'
      ],
      cliTitles: [
        'Функція вендор-незалежного нормалізатора пристроїв (Cisco CatC + Aruba Central — Python)',
        'Приклад зведеного мультивендорного звіту по парку (Simulated)'
      ],
      expected:
        'Simulated evidence: канонічний Python-нормалізатор зводить JSON із Catalyst Center `/network-device` та Aruba Central `/monitoring/v2/switches` у єдину схему із явним урахуванням стекових особливостей.',
      comparisonTable: {
        title: 'Порівняння Catalyst Center та HPE Aruba Central для нормалізації',
        headers: ['Вимір', 'Cisco Catalyst Center', 'HPE Aruba Central'],
        rows: [
          ['**Модель розміщення**', 'Локальний аплаєнс DN3/DN4 або клієнтський VA (ESXi/AWS/Azure/KVM)', 'Хмарний SaaS (мультирегіональні кластери; AirWave on-prem окремо)'],
          ['**Автентифікація API**', 'HTTP Basic -> `X-Auth-Token` (1h JWT)', 'OAuth2 Access + Refresh Token / облікові дані API Gateway'],
          ['**Запис стекового світча**', '1 логічний запис із серійниками членів через кому', 'Стек VSF або пара незалежних записів VSX-пірів'],
          ['**Модель оцінки здоровʼя**', 'Композитний бал Assurance 1–10', 'Статус пристрою/сайту (`Up/Down`) + аналітика AIOps']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зведений дашборд керівництва показує вдвічі більше «комутаторів» для пар Aruba проти пар Cisco SVL на однаковій кількості шаф',
          causes: ['Нормалізатор порахував обидва записи шасі Aruba VSX як 2 логічні пристрої, а пару Catalyst 9500 SVL — як 1 без узгодженого розділення на логіку і фізичні шасі!'],
          resolution: ['Зберігайте ОДНОЧАСНО `logical_control_planes` І масив `physical_chassis[]` у канонічній схемі, щоб статистика по Cisco SVL та Aruba VSX була чесною й порівнюваною.']
        },
        {
          symptom: 'Міжвендорне обʼєднання загубило 300 Aruba AP без привʼязки до будівель Catalyst-комутаторів',
          causes: ['У Catalyst Center будівля звалася `PL-S01-MFG`, а в Aruba Central адміністратор назвав сайт `Poland Plant Krakow 01`.'],
          resolution: ['Уніфікуйте канонічні ключі сайтів `CC-SSS-TYP` в обох платформах (або тримайте явну таблицю відповідності ID у Git/NetBox).']
        }
      ],
      interviewQA: [
        {
          q: 'Як би ви технічно порівняли Cisco Catalyst Center і HPE Aruba Central та обʼєднали їхні інвентарі в Python?',
          a: 'B1-B2: Catalyst Center розгортається у замовника (аплаєнс/VA) для Cisco, а Aruba Central — це хмарний SaaS; обʼєднайте їх, перевівши відповіді обох API в одну канонічну схему. Детальніше рівня Senior: порівняйте хостинг (on-prem DN3/DN4/VA проти SaaS), auth (`1h JWT` проти `OAuth2`) і модель стеків (`1 логічний SVL/stack CSV` проти `записів VSF/VSX-пірів`). Пишіть тонкі адаптери під кожен API з єдиним виходом `{hostname, mgmt_ip, serials[], os_version, site_code, status}`, відстежуючи окремо логічні та фізичні шасі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому просте додавання Cisco `/network-device/count` + кількості рядків комутаторів Aruba Central псує управлінські звіти?',
          a: 'Cisco рахує 8-модульний стек або пару SVL як `1`, тоді як Aruba Central VSX повертає 2 окремих записи для двох фізичних комутаторів — без нормалізації шасі цифри непорівнянні.',
          difficulty: 'Principal'
        },
        {
          q: 'Як зберегти легке трасування джерела при нормалізації двох контролерів в одну таблицю?',
          a: 'Завжди зберігайте оригінальні `raw_vendor_id`, `vendor` і `last_collected_utc` у кожному нормалізованому записі та архівуйте сирі JSON до перетворення.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому стандартизація назв сайтів має відбутися в ОБОХ системах до автоматизації міжвендорних звітів?',
          a: 'Спільний ключ `CC-SSS-TYP` дозволяє безпомилково обʼєднувати порти, бюджети PoE, густоту AP і пропускну здатність WAN за первинним ключем без ненадійного нечіткого пошуку.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запуск канонічного нормалізатора на фікстурах Cisco CatC і Aruba Central',
        objectives: ['Оффлайн-пакет Python `labs/catc-aruba-central-normalizer/`'],
        steps: [
          'Виконайте `labs/catc-aruba-central-normalizer/test_aruba_central_normalizer.py`.',
          'Перевірте, як серійники стеку Catalyst через кому та записи Aruba VSF/VSX зводяться в ідентичні списки `serials[]`.',
          'Огляньте специфікацію Capstone Project #2 щодо мультивендорної звірки.'
        ]
      }
    },
    {
      title: 'Zunifikowane operacje wielodostawcowe: normalizacja inwentarza Catalyst Center i HPE Aruba Central',
      designBrief:
        'Znormalizuj rozbieżne schematy API, modele paginacji (1-based `offset/limit` vs kursory OAuth2), skale zdrowia i abstrakcje stosów między Cisco Catalyst Center a HPE Aruba Central do jednego spójnego inwentarza.',
      overview:
        'Międzynarodowe firmy często zarządzają **przełącznikami Catalyst w Catalyst Center** oraz **Aruba CX / Instant AP w HPE Aruba Central**. Budowa spójnych raportów pojemności czy uzgodnienia z NetBoxem wymaga **normalizacji schematów**: zmapowania 1-based `/network-device` i ocen `1–10` z Catalyst Center obok endpointów REST Aruba Central na **jeden neutralny schemat kanoniczny**!',
      keyConcepts: [
        {
          term: 'Kanoniczny schemat urządzenia wielu dostawców',
          detail: 'Przekształcaj odpowiedzi do jednolitych pól: `canonical_id`, `vendor` (`cisco`|`aruba`), `hostname`, `mgmt_ip`, `device_type` (`switch`|`ap`|`wlc`|`gateway`), `model`, `serials[]` (lista obejmująca ZARÓWNO stosy Cisco StackWise, jak i pary Aruba VSF/VSX!), `os_version`, `site_code`, `status`, `health_pct` (`0–100`).'
        },
        {
          term: 'Zasady normalizacji StackWise / SVL vs Aruba VSF / VSX',
          detail: 'Catalyst Center łączy stos/SVL w 1 logiczny rekord z numerami po przecinku; Aruba Central dla VSX zwraca często dwa osobne rekordy obudów z tym samym VSX cluster ID — normalizator musi ujednolicać zliczanie obudów fizycznych!'
        },
        {
          term: 'Różnice uwierzytelniania i paginacji między kontrolerami',
          detail: 'Catalyst Center używa 1-godzinnego `X-Auth-Token` i 1-based `offset`/`limit<=500`. Aruba Central używa przepływów OAuth2 z dziennymi limitami zapytań i własnymi kursorami — izoluj kolektory w osobnych klasach adapterów!'
        }
      ],
      architectureDetails: [
        'Skalowanie metryk zdrowia: Catalyst Center używa skali całkowitej `1–10` (`10=zdrowy`), podczas gdy inne kontrolery zwracają `Up/Down` lub procenty — przeliczaj `score * 10 = health_pct`, jawnie zachowując pole `metric_source`, by nie zacierać semantyki.',
        'Spójne kody lokalizacji (`CC-SSS-TYP`): wdróż identyczny kod (`PL-S01-MFG`) w Catalyst Center Buildings oraz Aruba Central Sites/Groups dla pewnych złączeń bez zgadywania.',
        'Warunek wstępny i ryzyko: nie łącz ślepo tagów Cisco ISE SGT i ról Aruba ClearPass w jednej tabeli bez weryfikacji granic wymiany SXP na styku producentów.',
        'Deterministyczne wycofanie: przechowuj surowe zrzuty (`raw_catc/`, `raw_aruba/`) oddzielnie od znormalizowanego katalogu, aby móc przeliczać mapowania offline bez ponownego odpytywania sieci.'
      ],
      cliTitles: [
        'Funkcja neutralnego normalizatora urządzeń (Cisco CatC + Aruba Central — Python)',
        'Przykładowy skonsolidowany raport floty wielodostawcowej (Simulated)'
      ],
      expected:
        'Simulated evidence: kanoniczny normalizator w Pythonie pobiera JSON z Catalyst Center `/network-device` oraz Aruba Central `/monitoring/v2/switches` do jednego schematu z jawną obsługą stosów.',
      comparisonTable: {
        title: 'Porównanie operacyjne Catalyst Center vs HPE Aruba Central',
        headers: ['Wymiar', 'Cisco Catalyst Center', 'HPE Aruba Central'],
        rows: [
          ['**Model wdrożenia**', 'Lokalny appliance DN3/DN4 lub Virtual Appliance (ESXi/AWS/Azure/KVM)', 'Chmura SaaS (klastry wieloregionowe; on-prem AirWave osobno)'],
          ['**Uwierzytelnianie API**', 'HTTP Basic -> `X-Auth-Token` (1h JWT)', 'OAuth2 Access + Refresh Token / poświadczenia API Gateway'],
          ['**Rekord stosu przełączników**', '1 rekord logiczny z serialami członków po przecinku', 'Stos VSF lub dwa niezależne rekordy par VSX'],
          ['**Model oceny zdrowia**', 'Złożony wynik Assurance 1–10', 'Status urządzenia/lokalizacji (`Up/Down`) + wgląd AIOps']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zbiorczy dashboard dla zarządu pokazuje 2x więcej „przełączników” po stronie Aruba VSX niż par Cisco SVL przy takiej samej liczbie szaf',
          causes: ['Normalizator policzył oba rekordy podwozi Aruba VSX jako 2 logiczne przełączniki, a parę Catalyst 9500 SVL jako 1 bez rozdzielenia płaszczyzny sterowania od fizycznych obudów!'],
          resolution: ['Zapisuj ZARÓWNO `logical_control_planes`, JAK I listę `physical_chassis[]` w schemacie kanonicznym, utrzymując spójną księgowość dla Cisco SVL i Aruba VSX.']
        },
        {
          symptom: 'Łączenie danych zgubiło 300 punktów dostępowych Aruba względem budynków z przełącznikami Catalyst',
          causes: ['W Catalyst Center lokalizacja nazywała się `PL-S01-MFG`, a w Aruba Central użyto opisowego `Poland Plant Krakow 01`.'],
          resolution: ['Ujednolić kanoniczne klucze `CC-SSS-TYP` w obu kontrolerach (lub utrzymuj jawną tabelę mapowania ID w Git/NetBox).']
        }
      ],
      interviewQA: [
        {
          q: 'Jak technicznie porównasz Cisco Catalyst Center i HPE Aruba Central oraz jak zunifikujesz ich inwentarze w Pythonie?',
          a: 'B1-B2: Catalyst Center działa u klienta (appliance/VA) dla Cisco, podczas gdy Aruba Central jest usługą SaaS; połącz je mapując oba API na wspólny schemat kanoniczny. Szczegóły Senior: zestaw hosting (on-prem DN3/DN4/VA vs SaaS), uwierzytelnianie (`1h JWT` vs `OAuth2`) oraz model stosów (`1 logiczny SVL/stack CSV` vs `rekordy VSF/VSX`). Zbuduj osobne adaptery mapujące na `{hostname, mgmt_ip, serials[], os_version, site_code, status}`, rozdzielając liczbę logiczną i fizyczną.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego proste dodanie `/network-device/count` z Cisco do liczby wierszy Aruba Central fałszuje statystyki zarządcze?',
          a: 'Cisco zlicza 8-częściowy stos lub parę SVL jako `1`, podczas gdy Aruba Central VSX zwraca 2 osobne rekordy dla fizycznych urządzeń — bez normalizacji obudów liczby są nieporównywalne.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zachowujesz pełną identyfikowalność źródła podczas łączenia dwóch kontrolerów?',
          a: 'Zapisuj w każdym znormalizowanym wierszu oryginalny `raw_vendor_id`, `vendor` oraz `last_collected_utc`, a surowe odpowiedzi archiwizuj przed transformacją.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ujednolicenie nazw lokalizacji w OBU platformach powinno poprzedzać automatyzację raportów między producentami?',
          a: 'Identyczne klucze `CC-SSS-TYP` pozwalają na jednoznaczne złączenia między portami, budżetem PoE, zagęszczeniem AP i łączami WAN bez zawodnego dopasowywania tekstowego.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie normalizatora kanonicznego na fiksturach Cisco CatC i Aruba Central',
        objectives: ['Pakiet Python offline `labs/catc-aruba-central-normalizer/`'],
        steps: [
          'Uruchom `labs/catc-aruba-central-normalizer/test_aruba_central_normalizer.py`.',
          'Sprawdź, jak seriale po przecinku ze stosu Catalyst oraz rekordy Aruba VSF/VSX trafiają do jednorodnych list `serials[]`.',
          'Przejrzyj specyfikację Capstone Project #2 dotyczącą uzgodnień wielodostawcowych.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. catc-integ-gitops-cicd-approval-audit
  // =========================================================================
  regTopic(
    'cisco',
    'catc-integ-gitops-cicd-approval-audit',
    {
      title: 'Конвеєри CI/CD NetDevOps: ворота валідації GitOps, dry-run Preview і найменші привілеї',
      designBrief:
        'Побудуйте контрольовані Git-пайплайни для шаблонів Jinja2, пулів IP і перевірок Compliance у Catalyst Center із автоматичним оффлайн-лінтингом, ручними воротами CAB і нулем сліпих авто-деплоїв.',
      overview:
        'Збереження шаблонів Jinja2, змінних майданчиків і Golden-версій у **Git** перетворює неконтрольовані кліки в GUI на прозору інженерію з peer-review! Водночас наївний CD («git push -> миттєвий пуш на 2 000 світчів!») украй небезпечний. Зрілий GitOps ділить процес на: **PR Offline CI** (перевірка схем YAML/JSON, перекриттів IP, юніт-тести, лінтинг Jinja2) -> **Pre-Prod Preview / Diff** -> **Схвалення CAB у ServiceNow** -> **Хвильове виконання + пост-перевірка**.',
      keyConcepts: [
        {
          term: 'Заборона авто-пушу прямо при злитті Pull Request',
          detail: 'Злиття PR у `main` НЕ сміє одразу заливати CLI на 50 заводів: воно генерує перевірений артефакт `template/preview` і зупиняється перед ручним тригером вікна CAB.'
        },
        {
          term: 'Сегментація токенів пайплайну за принципом найменших привілеїв',
          detail: 'Етап лінтингу CI працює оффлайн (`0 токенів`) або в read-only (`Observer`). Лише схвалений крок Production Deploy отримує тимчасовий обліковий запис із привʼязкою до відкритого тікета `CHG...`!'
        },
        {
          term: 'Зворотний цикл контролю дрейфу конфігурацій',
          detail: 'Коли інженер вніс аварійну правку напряму в CLI, нічний аудит дрейфу в Catalyst Center сповіщає мейнтейнерів Git або перенести валідне правило в код, або прибрати несанкціоновану зміну.'
        }
      ],
      architectureDetails: [
        'Швидкість оффлайн-перевірок: 90% типових помилок (синтаксис Jinja2, перетин підмереж, `VLAN > 4094`, забута змінна) ловляться за 3 секунди в GitHub Actions / GitLab CI взагалі без дотику до контролера!',
        'Передумова та ризик: НІКОЛИ не комітьте в Git паролі Catalyst Center, приватні ключі чи сирі виробничі конфіги (`git log` зберігає їх назавжди!) — тягніть токени виключно з OIDC/Vault.',
        'Детермінований відкат: кожен деплой привʼязано до конкретного SHA коміту (`git revert` -> перерендер попереднього шаблону -> Preview -> зворотна хвиля).'
      ],
      cliTitles: [
        'Чотириетапна специфікація корпоративного NetDevOps-пайплайну (концепт .gitlab-ci / GitHub Actions)',
        'Оффлайн-лінтер безпеки шаблонів та меж змінних (Python)'
      ],
      expected:
        'Simulated evidence: чотириетапний конвеєр GitOps забезпечує лінтинг схем, оффлайн `unittest`, ревʼю Preview-дифу та ручні ворота CAB до дотику до живого контролера.',
      comparisonTable: {
        title: 'Ручні кліки в GUI проти контрольованого GitOps у Catalyst Center',
        headers: ['Критерій', 'Ручні правки в GUI', 'GitOps + ручні ворота схвалення'],
        rows: [
          ['**Peer Review та Diff**', 'Відсутній (видно лише після факту)', 'Построковий PR-ревʼю у Git + артефакт CLI Preview'],
          ['**Запобіжники**', 'Залежать лише від уважності оператора', 'Автоматична оффлайн-перевірка CIDR/VLAN/небезпечних команд'],
          ['**Аудит і відкат**', 'Ручний пошук по логах', 'Незмінний Git-коміт + ID тікета `CHG` + `configure replace`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Злиття PR в GitOps автоматом запустило деплой шаблонів на 30 заводів у вівторок вдень під час пікової зміни',
          causes: ['У CD-конвеєрі бракувало ручних воріт `environment: production` / підтвердження вікна CAB (`when: manual`) після `git merge main`.'],
          resolution: ['Розділіть CI Preview і CD Deploy обовʼязковим ручним схваленням плюс перевіркою календаря заморозок `evaluate_window_collision()`.']
        },
        {
          symptom: 'Локальні тести проходять чисто, а раннер GitHub/GitLab падає з помилкою довіри SSL CA при Preview',
          causes: ['У контейнері CI бракувало корпоративного Root/SubCA bundle у `CATC_CA_BUNDLE`, через що хтось запропонував поставити `verify=False`.'],
          resolution: ['Підмонтуйте публічний корпоративний CA `.pem` у CI (`REQUESTS_CA_BUNDLE`) і ніколи не послаблюйте перевірку TLS!']
        }
      ],
      interviewQA: [
        {
          q: 'Як безпечно провалідувати шаблон Catalyst Center чи скрипт у CI/CD пайплайні перед викаткою в продакшн?',
          a: 'B1-B2: Спершу прогнати оффлайн-тести синтаксису й логіки, потім зняти CLI Preview на перевірку людиною перед вікном обслуговування. Детальніше рівня Senior: Етап 1 виконує оффлайн `unittest` (перекриття IP, ліміти VLAN, рендер на синтетичному JSON, негативні кейси). Етап 2 викликає read-only `/template/preview`. Етап 3 блокується ручним затвердженням CAB + перевіркою календарів заморозок, і Етап 4 іде пілотом + по-хвильовим контролем паритету.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `git merge` НІКОЛИ не повинен автоматом запускати `POST /template/deploy` або `POST /image/activation` у продакшені?',
          a: 'Злиття в Git відбуваються вдень посеред робочого часу, коли неконтрольовані правки й ребути обходять вікна заморозки та загрожують простоєм цехів.',
          difficulty: 'Senior'
        },
        {
          q: 'Що має входити до оффлайн-етапу `unittest` у CI для Python-скриптів, що працюють із Catalyst Center?',
          a: 'Моки пагінації (`>500` пристроїв, звірка `/count`), обробка 401/429, поля `null`, розгортання стеків, заборона стрибків станів SWIM та перевірка відсутності секретів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як відстежити в аудиті, який саме інженер, версія скрипту та тікет ініціювали пуш шаблону через Catalyst Center?',
          a: 'Передавайте метадані коміту Git і ID запуску CI разом із номером `CHG` у логах, використовуючи окремі RBAC-токени конвеєра замість спільних паролів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація обмежень змінних сайту та Dry-Run воріт пайплайну',
        objectives: ['Оффлайн-лінтер `validate_site_vars()` на Python'],
        steps: [
          'Протестуйте `validate_site_vars()` на невалідному `VLAN 4096` і порожніх полях NTP.',
          'Розпишіть усі 4 етапи CI/CD пайплайну, підтвердивши нуль викликів до живого контролера на Етапі 1.',
          'Перевірте чисту роботу з CA bundle без `verify=False`.'
        ]
      }
    },
    {
      title: 'Potoki automatyzacji CI/CD: bramki walidacji GitOps, podglądy dry-run i audyt najmniejszych uprawnień',
      designBrief:
        'Buduj kontrolowane potoki NetDevOps oparte na Git dla szablonów Jinja2, pul IP i reguł Compliance w Catalyst Center z automatycznymi testami offline, bramkami CAB i zakazem ślepych wdrożeń.',
      overview:
        'Trzymanie szablonów Jinja2, zmiennych lokalizacji i wersji Golden w **Git** zamienia ręczne klikanie GUI w powtarzalną inżynierię z peer-review! Naiwny CI/CD („git push -> natychmiastowy zapis na 2 000 przełączników!”) jest jednak skrajnie ryzykowny. Dojrzały GitOps rozdziela: **PR Offline CI** (walidacja YAML/JSON, kolizji IP, `unittest`, linting Jinja2) -> **Pre-Prod Preview / Diff** -> **Akceptację CAB w ServiceNow** -> **Wdrożenie falowe + kontrolę parytetu**.',
      keyConcepts: [
        {
          term: 'Zakaz automatycznego wypychania po zmergowaniu PR',
          detail: 'Scalenie PR do `main` NIE może od razu wysyłać CLI na 50 zakładów: generuje zweryfikowany artefakt `template/preview` i czeka na jawne okno CAB / ręczny wyzwalacz wdrożenia.'
        },
        {
          term: 'Segmentacja tokenów potoku według najmniejszych uprawnień',
          detail: 'Etap lintingu i testów CI działa offline (`0 tokenów`) lub wyłącznie w odczycie (`Observer`). Dopiero zatwierdzony krok Production Deploy pobiera tymczasowe uprawnienia powiązane z aktywnym biletem `CHG...`!'
        },
        {
          term: 'Pętla sprzężenia zwrotnego dryfu konfiguracji',
          detail: 'Gdy inżynier wprowadzi pilną poprawkę ręcznie w CLI, nocny audyt Compliance sygnalizuje opiekunom Git konieczność przeniesienia reguły do szablonu lub wycofania nieautoryzowanego dryfu.'
        }
      ],
      architectureDetails: [
        'Szybkość kontroli offline: 90% literówek (błędy Jinja2, nakładanie podsieci, `VLAN > 4094`, brak zmiennej) zostaje złapanych w 3 sekundy w GitHub Actions / GitLab CI bez dotykania żadnego kontrolera!',
        'Warunek wstępny i ryzyko: NIGDY nie umieszczaj w Git otwartych haseł Catalyst Center, certyfikatów ani surowych produkcyjnych backupów (`git log` pamięta je na zawsze!) — pobieraj sekrety z szyfrowanych zmiennych / OIDC Vault.',
        'Deterministyczne wycofanie: każdy tag wdrożenia odpowiada 1:1 poprzedniemu SHA w Git (`git revert` -> wyrenderowanie poprzedniej wersji szablonu -> Preview -> fala odwracająca).'
      ],
      cliTitles: [
        'Czteroetapowa specyfikacja korporacyjnego potoku NetDevOps (koncepcja .gitlab-ci / GitHub Actions)',
        'Statyczny linter offline sprawdzający bezpieczeństwo szablonu i zakresy zmiennych (Python)'
      ],
      expected:
        'Simulated evidence: czteroetapowy potok GitOps wymusza linting schematów, testy offline (`unittest`), przegląd diffu Preview oraz bramkę zmiany CAB przed dotknięciem produkcji.',
      comparisonTable: {
        title: 'Ręczne klikanie GUI vs kontrolowany proces GitOps w Catalyst Center',
        headers: ['Wymiar', 'Ręczne zmiany w GUI', 'GitOps + bramka ludzkiej akceptacji'],
        rows: [
          ['**Peer Review i Diff**', 'Brak (widoczny dopiero po fakcie)', 'Przegląd linii PR w Git + artefakt wyrenderowanego CLI Preview'],
          ['**Zabezpieczenia**', 'Zależne wyłącznie od uwagi operatora', 'Automatyczne testy offline CIDR/VLAN/zakazanych komend przed kontaktem'],
          ['**Audyt i wycofanie**', 'Ręczne przeszukiwanie logów', 'Niezmienny commit Git + ID zmiany ServiceNow + archiwum `configure replace`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Merge PR w GitOps automatycznie uruchomił wdrożenie Jinja2 w 30 fabrykach we wtorek po południu w trakcie zmiany produkcyjnej',
          causes: ['W potoku CD brakowało jawnego ręcznego etapu akceptacji `environment: production` / okna CAB (`when: manual`) po `git merge main`.'],
          resolution: ['Rozdziel generowanie Preview od kroku Deploy twardą ręczną bramką ORAZ sprawdzaniem kalendarza zamrożeń `evaluate_window_collision()`.']
        },
        {
          symptom: 'Testy CI przechodzą lokalnie, lecz runner GitHub/GitLab zawodzi na zaufaniu SSL CA przy Preview wobec kontrolera',
          causes: ['Kontenerowi CI brakowało firmowego Root/SubCA w `CATC_CA_BUNDLE`, przez co sugerowano obejście przez `verify=False`.'],
          resolution: ['Zamontuj publiczny pakiet korporacyjnego CA `.pem` w runnerze (`REQUESTS_CA_BUNDLE`) i nigdy nie osłabiaj walidacji TLS!']
        }
      ],
      interviewQA: [
        {
          q: 'Jak bezpiecznie zweryfikujesz zmianę szablonu Catalyst Center lub automatyzacji w potoku CI/CD przed produkcją?',
          a: 'B1-B2: Najpierw uruchom testy składni i logiki offline, potem wygeneruj Preview CLI do przeglądu przed oknem serwisowym. Szczegóły Senior: Etap 1 odpala `unittest` offline (kolizje IP, zakresy VLAN, render na fiksturach JSON, błędy negatywne). Etap 2 odpytuje read-only `/template/preview`. Etap 3 blokuje na ręcznej zgodzie CAB + kalendarzu zamrożeń, a Etap 4 wykonuje pilotaż + weryfikację parytetu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `git merge` NIGDY nie powinien automatycznie wyzwalać `POST /template/deploy` ani `POST /image/activation` na produkcji?',
          a: 'Merge w Git dzieje się w godzinach dziennych; niekontrolowane wdrożenia i restarty omijają okna zamrożeń zmian i grożą przestojem działających hal.',
          difficulty: 'Senior'
        },
        {
          q: 'Co powinno wchodzić w skład testów `unittest` offline w CI dla skryptów Python komunikujących się z Catalyst Center?',
          a: 'Mockowana paginacja (`>500` urządzeń, weryfikacja `/count`), obsługa 401/429, pola `null`, rozwijanie numerów seryjnych stosu, strażniki przejść FSM SWIM i kontrola braku sekretów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak w audycie ustalić, który inżynier, wersja skryptu i bilet uruchomiły wdrożenie szablonu przez API?',
          a: 'Przekazuj metadane commitu Git oraz ID uruchomienia potoku CI wraz z numerem `CHG` w logach wdrożenia, używając wydzielonych kont RBAC zamiast współdzielonych haseł.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja ograniczeń zmiennych lokalizacji i bramki Dry-Run w potoku zmian',
        objectives: ['Statyczny linter offline `validate_site_vars()` w Pythonie'],
        steps: [
          'Przetestuj `validate_site_vars()` na nieprawidłowym `VLAN 4096` oraz pustych serwerach NTP.',
          'Rozpisz wszystkie 4 etapy CI/CD potwierdzając zero zapytań do kontrolera w Etapie 1.',
          'Zweryfikuj czystą obsługę pakietu CA bez `verify=False`.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. catc-integ-resilience-backup-certs-dns-ntp
  // =========================================================================
  regTopic(
    'cisco',
    'catc-integ-resilience-backup-certs-dns-ntp',
    {
      title: 'Операційна стійкість інтегрованих систем: каскади прострочених сертифікатів, збоїв бекапів, DNS і NTP',
      designBrief:
        'Запобігайте одночасному корпоративному колапсу інтеграцій через сплив терміну сертифікатів Catalyst Center/pxGrid, непомічені збої NFS-бекапів, відмову DNS або розсинхронізацію NTP.',
      overview:
        'Інтегрована екосистема має спільні крихкі точки відмови: **один прострочений сертифікат системи чи pxGrid**, **один тихо впалий NFS-бекап**, **недоступний DNS** чи **5-секундний дрейф NTP** миттєво паралізують одночасно Assurance, ідентифікацію ISE pxGrid, онбординг PnP, скрипти Python та вебхуки ServiceNow! Проактивні авто-перевірки перетворюють ці міни сповільненої дії на рутинні алерти.',
      keyConcepts: [
        {
          term: 'Каскадна відмова при простроченні сертифікатів',
          detail: 'Коли протухає серверний сертифікат Catalyst Center чи pxGrid: Python падає з `SSLError`, SUDI TLS у PnP рветься (`TCP/443`), вебхуки не доходять і pxGrid відвалюється одночасно! Контролюйте термін дії на рубежах `90d / 30d / 14d` через OpenSSL.'
        },
        {
          term: 'Перевірка цілісності бекапу проти статусу «Завдання стартувало»',
          detail: 'Не покладайтесь лише на «у GUI не вискочив червоний банер»: перевіряйте фізичні файли архівів на віддаленому SFTP/NFS-сервері за датою, розміром і збереженням пароля розшифрування поза аплаєнсом!'
        },
        {
          term: 'Ланцюговий вплив DNS та NTP на всю інфраструктуру',
          detail: 'Збій внутрішнього DNS зупиняє резолюцію pxGrid, проксі CCO і `pnpserver`. Зсув NTP (`>5s` чи стрибок часу) ламає валідацію 3600s JWT-токенів, Kerberos AD і кореляцію подій в Assurance.'
        }
      ],
      architectureDetails: [
        'Ізоляція домену відмов бекапу: розміщуйте цільовий NFS/SFTP сервер в іншому фізичному масиві зберігання (`НЕ на тому самому ESXi SAN, де крутиться Catalyst Center VA!`), щоб аварія одного сховища не знищила і систему, і єдині бекапи.',
        'Передумова та ризик: НІКОЛИ не оновлюйте HTTPS-сертифікат Catalyst Center посеред кампанії SWIM чи без узгодженого короткого вікна — заміна сертифіката перезапускає веб/API сервіси (~5–10 хв перерви GUI) та вимагає оновлення довіри в ISE й споживачах вебхуків.',
        'Детермінований відкат: тримайте попередній валідний архів та ланцюжок CA поза аплаєнсом; одразу після імпорту нового сертифіката перевіряйте `openssl s_client` на Enterprise VIP, статус `Active` ISE pxGrid та тестовий вебхук ServiceNow.'
      ],
      cliTitles: [
        'Автоматизована перевірка сертифікатів та NTP across платформ (Linux Monitoring)',
        'Передзмінні ворота перевірки стану бекапів і сертифікатів'
      ],
      expected:
        'Simulated evidence: синтетичний зонд заздалегідь виявляє сертифікати з терміном `<30d`, розсинхрон страти NTP і застарілі дампи NFS до початку вікна обслуговування.',
      comparisonTable: {
        title: 'Спільні залежності та каскадні симптоми при їхній відмові',
        headers: ['Зламана залежність', 'Негайні системні симптоми', 'Проактивний запобіжник'],
        rows: [
          ['**Прострочений сертифікат CatC / pxGrid**', '`SSLError` у Python, стоп PnP, обрив `pxGrid`, стоп вебхуків', 'Регулярний `audit_certs.py` / `openssl` алерт за `< 45d`'],
          ['**Впав NFS/SFTP бекап**', 'Жодного сигналу до поломки диска -> втрачено місяці сайтів!', 'Щоденний контроль дати й ненульового розміру на зовнішньому сховищі + тести відновлення'],
          ['**Збій DNS / битий PTR**', 'Не працює `pnpserver`, збій вузлів ISE і проксі', 'Резервовані локальні DNS + синтетичний моніторинг `dig`'],
          ['**Розсинхрон NTP (`>5s`)**', 'Дірки в Client 360, збої AD-логіну й JWT', 'Надлишковий пул Stratum-2 NTP + моніторинг зсуву `< 100 ms`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У понеділок вранці Python падає з `CERTIFICATE_VERIFY_FAILED`, ServiceNow не має алертів, а ISE pxGrid пише `Disconnected`',
          causes: ['На вихідних сплив термін дії HTTPS-сертифіката Catalyst Center або підлеглого Enterprise Issuing CA!'],
          resolution: ['Випустіть новий сертифікат із коректними SAN (FQDN + Enterprise/Mgmt VIP) та EKU `serverAuth`/`clientAuth`, імпортуйте в Catalyst Center і Trustpool, звірте повернення `Active` у pxGrid та запустіть smoke-тест Python.']
        },
        {
          symptom: 'Збій дисків вимагає відновлення кластера, але на NFS-сервері виявляються лише піврічної давності архіви',
          causes: ['Півроку тому змінилися права експорту NFS або правило фаєрвола, а листи про помилку бекапу йшли в неконтрольовану скриньку.'],
          resolution: ['Спрямуйте події Backup Failure прямо в систему P2-тікетів/Teams І регулярно проводьте тестове відновлення на ізольованій лабораторній ВМ!']
        }
      ],
      interviewQA: [
        {
          q: 'Чому один прострочений сертифікат у Catalyst Center чи Cisco ISE здатен миттєво покласти чотири різні інтеграції разом?',
          a: 'B1-B2: TLS-сертифікати одночасно захищають REST API, онбординг PnP, канал ISE pxGrid і вихідні вебхуки. Детальніше рівня Senior: коли термін дії вичерпується, усі суворі TLS-клієнти (`Python`, `SUDI PnP`, `ServiceNow`, `ISE pxGrid mTLS`) синхронно обривають рукостискання на TCP/443 і TCP/8910 — зупиняючи збирачі, Day-0, ідентичність і сповіщення до оновлення ланцюгів довіри.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому цільове сховище бекапів NFS/SFTP для Catalyst Center ніколи не повинно сидіти на тому самому СГД, що й одиночний Virtual Appliance?',
          a: 'Аварія масиву SAN, контролера дисків чи шифрувальник одночасно знищує і живий аплаєнс, і всі його резервні копії Automation/Assurance.',
          difficulty: 'Senior'
        },
        {
          q: 'Що ламається операційно, якщо час NTP розійшовся на 10 хвилин між Catalyst Center, Cisco ISE та світчами?',
          a: 'Assurance неправильно співставляє в часі сесії RADIUS/syslog/DHCP у Client 360, ламається Kerberos/AD логін, а перевірка часових меж JWT та X.509 дає хибні відмови.',
          difficulty: 'Senior'
        },
        {
          q: 'Як довести, що політика бекапів справді робоча, а не просто показує зелену галочку «Success» у веб-інтерфейсі?',
          a: 'Незалежно перевіряти щоденні часові мітки й ненульовий розмір файлів на віддаленому NFS/SFTP, підтверджувати наявність ключа розшифрування в Vault і періодично проганяти реальний restore на ізольований стенд.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит терміну сертифікатів, свіжості бекапів та дрейфу NTP',
        objectives: ['Оффлайн-аудит сертифікатів (`labs/cert-expiry-audit/`) та синтетична фікстура'],
        steps: [
          'Запустіть `labs/cert-expiry-audit/audit_certs.py`, перевіряючи SAN і попередження `<45d`.',
          'Звірте дотримання SLA свіжості бекапів на зовнішньому носії (<24h Automation, <7d Assurance NFS).',
          'Перевірте тести DNS A/PTR і пари серверів Stratum NTP.'
        ]
      }
    },
    {
      title: 'Odporność operacyjna systemów zintegrowanych: kaskady wygasłych certyfikatów, kopii, DNS i NTP',
      designBrief:
        'Zapobiegaj jednoczesnej awarii całego ekosystemu wywołanej wygaśnięciem certyfikatu Catalyst Center/pxGrid, cichą usterką kopii NFS, brakiem DNS lub rozsynchronizowaniem zegarów NTP.',
      overview:
        'Zintegrowane narzędzia współdzielą ciche pojedyncze punkty awarii: **jeden wygasły certyfikat systemu lub pxGrid**, **jedna cicho zepsuta kopia NFS**, **niedostępny DNS** czy **5-sekundowy rozjazd NTP** jednocześnie paraliżują Assurance, kontekst ISE pxGrid, PnP, skrypty Pythona oraz webhooki ServiceNow! Proaktywne kontrole przekształcają te ukryte bomby w rutynowe alerty.',
      keyConcepts: [
        {
          term: 'Kaskadowa awaria wygaśnięcia certyfikatu',
          detail: 'Gdy wygasa certyfikat HTTPS Catalyst Center lub pxGrid: Python rzuca `SSLError`, sesje SUDI PnP zrywają (`TCP/443`), webhooki stają i pxGrid rozłącza się jednocześnie! Monitoruj ważność na progach `90d / 30d / 14d` przez OpenSSL.'
        },
        {
          term: 'Weryfikacja integralności kopii vs komunikat „Zadanie uruchomione”',
          detail: 'Nie ufaj wyłącznie brakowi błędu w GUI — monitoruj na zewnętrznym serwerze SFTP/NFS faktyczne pliki z aktualną datą, rosnącym rozmiarem i dostępnym hasłem deszyfrowania poza klastrem!'
        },
        {
          term: 'Efekt domina DNS i NTP między systemami',
          detail: 'Utrata wewnętrznego DNS zatrzymuje rozwiązywanie węzłów pxGrid, proxy CCO oraz `pnpserver`. Dryf NTP (`>5s` lub skok czasu) psuje walidację tokenów 3600s JWT, logowanie AD Kerberos i korelację osi czasu Assurance.'
        }
      ],
      architectureDetails: [
        'Separacja domeny awarii kopii: utrzymuj docelowy zasób NFS/SFTP w innej fizycznej macierzy/szafie (`NIGDY na tym samym SAN ESXi, na którym stoi Catalyst Center VA!`), aby awaria pamięci nie zniszczyła naraz systemu i jego jedynych backupów.',
        'Warunek wstępny i ryzyko: NIGDY nie wymieniaj certyfikatu HTTPS Catalyst Center w trakcie kampanii SWIM lub bez zaplanowanego okna — zmiana restartuje usługi web/API (~5–10 min przerwy GUI) i wymaga aktualizacji zaufania po stronie ISE oraz odbiorników webhooków.',
        'Deterministyczne wycofanie: przechowuj poprzednią ważną kopię i łańcuch CA poza klastrem; zaraz po wgraniu nowego certyfikatu sprawdź `openssl s_client` na Enterprise VIP, stan `Active` ISE pxGrid i testowy webhook ServiceNow.'
      ],
      cliTitles: [
        'Automatyczna kontrola ważności certyfikatów i NTP między platformami (Linux Monitoring)',
        'Przedzmianowa bramka weryfikacji kopii zapasowych i certyfikatów'
      ],
      expected:
        'Simulated evidence: syntetyczna sonda wykrywa wygasające certyfikaty (`<30d`), rozjazd NTP oraz zastoje backupów NFS na długo przed zaplanowanym oknem serwisowym.',
      comparisonTable: {
        title: 'Wspólne zależności i kaskadowe skutki ich awarii',
        headers: ['Uszkodzona zależność', 'Natychmiastowe objawy w ekosystemie', 'Proaktywny strażnik'],
        rows: [
          ['**Wygasły certyfikat CatC / pxGrid**', '`SSLError` w Pythonie, stop PnP, zerwany `pxGrid`, brak webhooków', 'Automat `audit_certs.py` / `openssl` alarmujący poniżej `< 45d`'],
          ['**Zepsuty backup NFS/SFTP**', 'Brak alarmu aż do padu dysku -> utrata miesięcy pracy!', 'Codzienna kontrola czasu/niezerowego rozmiaru na serwerze docelowym + próbne odtworzenia'],
          ['**Awaria DNS / zły PTR**', 'Nie działa `pnpserver`, błędy ISE oraz proxy', 'Redundantne lokalne serwery DNS + syntetyczne zapytanie `dig`'],
          ['**Rozjazd zegara NTP (`>5s`)**', 'Luki w Client 360, błędy logowania AD, odrzucenia JWT', 'Redundantna pula Stratum-2 NTP + monitoring odchyłki `< 100 ms`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Poniedziałek rano: kolektory Python rzucają `CERTIFICATE_VERIFY_FAILED`, ServiceNow nie dostaje alertów, a ISE pxGrid raportuje `Disconnected` jednocześnie',
          causes: ['W weekend wygasł certyfikat HTTPS Catalyst Center lub podrzędnego Enterprise Issuing CA!'],
          resolution: ['Wystaw nowy certyfikat z kompletem SAN (FQDN + Enterprise/Mgmt VIP) i EKU `serverAuth`/`clientAuth`, wgraj do Catalyst Center i Trustpool, sprawdź powrót `Active` w pxGrid i przetestuj skrypt Python.']
        },
        {
          symptom: 'Awaria dysku klastra wymaga odtworzenia, lecz na serwerze NFS leżą wyłącznie archiwa sprzed 6 miesięcy',
          causes: ['Pół roku temu zmieniono uprawnienia NFS lub regułę zapory, a maile o błędach kopii trafiały na niemonitorowaną skrzynkę.'],
          resolution: ['Kieruj zdarzenia Backup Failure bezpośrednio na bilety P2/Teams ORAZ wykonuj cykliczne próbne odtworzenia na izolowaną maszynę labową!']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego jeden wygasły certyfikat na Catalyst Center lub Cisco ISE potrafi unieruchomić cztery z pozoru niezwiązane integracje naraz?',
          a: 'B1-B2: Certyfikaty TLS zabezpieczają jednocześnie REST API, onboarding PnP, komunikację ISE pxGrid i wychodzące webhooki. Szczegóły Senior: po wygaśnięciu ścisłe klienty TLS (`Python`, `SUDI PnP`, `ServiceNow`, `ISE pxGrid mTLS`) zgodnie zrywają uzgadnianie na TCP/443 i TCP/8910 — zatrzymując kolektory, Day-0, kontekst tożsamości oraz alerty do czasu wymiany certyfikatu i odnowienia zaufania.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego serwer kopii NFS/SFTP dla Catalyst Center nie powinien nigdy leżeć na tej samej macierzy co pojedynczy Virtual Appliance?',
          a: 'Awaria macierzy SAN, kontrolera lub atak szyfrujący jednocześnie niszczy działający system i wszystkie jego kopie zapasowe Automation oraz Assurance.',
          difficulty: 'Senior'
        },
        {
          q: 'Co psuje się operacyjnie, gdy zegary NTP rozjadą się o 10 minut między Catalyst Center, Cisco ISE i przełącznikami?',
          a: 'Assurance błędnie koreluje na osi czasu zdarzenia RADIUS/syslog/DHCP w Client 360, przestaje działać logowanie Kerberos/AD, a walidacja czasu życia JWT i certyfikatów X.509 daje nieprzewidywalne błędy.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak udowodnić, że polityka kopii zapasowych jest realnie odtwarzalna, a nie tylko świeci na zielono w GUI?',
          a: 'Monitorując daty oraz niezerowe rozmiary plików bezpośrednio na zdalnym zasobie NFS/SFTP, sprawdzając dostępność hasła w Vault oraz przeprowadzając cykliczne próbne przywrócenie w izolowanym labie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt ważności certyfikatów, wieku kopii zapasowych i dryfu NTP',
        objectives: ['Kontrola certyfikatów offline (`labs/cert-expiry-audit/`) i syntetyczna fikstura'],
        steps: [
          'Uruchom `labs/cert-expiry-audit/audit_certs.py` sprawdzając SAN oraz ostrzeżenia `<45d`.',
          'Zweryfikuj spełnienie SLA kopii poza klastrem (<24h Automation, <7d Assurance NFS).',
          'Potwierdź testy rekordów DNS A/PTR oraz pary serwerów Stratum NTP.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. catc-interview-reachability-stack-reconciliation
  // =========================================================================
  regTopic(
    'cisco',
    'catc-interview-reachability-stack-reconciliation',
    {
      title: 'Захист на співбесідах: Reachability проти Collection та звірка 2 000 логічних світчів з фізичними шасі',
      designBrief:
        'Формулюйте чіткі усні відповіді рівня B1–B2 І глибокі технічні розбори Principal щодо `Reachable` проти `Managed`, розширення стеків StackWise/SVL і типових пасток інтервʼюера.',
      overview:
        'Технічні інтервʼюери на позиції Senior Network Infrastructure & Automation Engineer перевіряють, чи **справді ви оперували** Catalyst Center у масштабі 1 000+ пристроїв. Цей модуль дає структуру: *що саме тестує питання*, стислу **відповідь англійською рівня B1–B2**, **глибину Principal**, **типові провальні помилки** та **уточнювальні запитання**.',
      keyConcepts: [
        {
          term: 'Питання 1: Різниця між Device Reachability та Inventory Collection',
          detail: '*Що перевіряють:* чи сліпо ви вірите зеленим пінгам у JSON. *Стисло B1-B2:* «Reachability доводить лише відповідь ICMP або базового SNMP, тоді як Collection означає успішне завантаження конфігурації, інтерфейсів і версії ПЗ». *Типова помилка:* казати «Reachable означає, що все гаразд».'
        },
        {
          term: 'Питання 2: Звірка 2 000 логічних світчів із фізичними шасі та стеками',
          detail: '*Що перевіряють:* зрілість роботи з API StackWise/SVL. *Стисло B1-B2:* «У Catalyst Center стек рахується одним логічним пристроєм, тому я розбиваю серійники через кому на окремі фізичні шасі для бази активів». *Типова помилка:* порівнювати сирий рядок `SN1, SN2` напряму з NetBox.'
        },
        {
          term: 'Питання 3: Обробка зниклих або дубльованих вузлів після RMA-заміни',
          detail: '*Що перевіряють:* недеструктивну гігієну CMDB. *Стисло B1-B2:* «Спершу перевіряю `collectionStatus`, співставляю за management IP чи hostname і безпечно перевіряю дублікати перед виведенням мертвих RMA-записів».'
        }
      ],
      architectureDetails: [
        'Техніка усної подачі B1–B2: завжди починайте з 2-реченнєвої головної відповіді («Один логічний пристрій в API може містити кілька серійників стеку через кому...»), а далі спокійно запитайте: «Показати структуру JSON і обробку збоїв?» — це демонструє впевненість Senior-рівня без сумбуру.',
        'Архітектурне ускладнення: інтервʼюери часто розширюють питання: *«А якщо половина сайтів у вас в Aruba Central?»* -> спокійно переходьте до канонічної схеми та поатрибутного SSOT.',
        'Передумова та ризик: НІКОЛИ не вигадуйте перебільшені цифри («Я оновив 50 000 світчів за 10 хвилин») — спирайтеся лише на перевірену реальну практику або чесно позначену лабораторну модель.',
        'Рубрика самоперевірки та безпечного відновлення: (1) Розділили Reachability і Collection? (2) Згадали розбиття `serialNumber` + `/physical-component`? (3) Відклали `Partial Collection Failure` у карантин без псування NetBox як надійної опори відкату?'
      ],
      cliTitles: [
        'Структурована картка оцінки співбесіди і шаблони B1-B2 проти Principal',
        'Захист на додатковому запитанні: вузькі місця VTY і NETCONF за «зеленим пінгом і червоним збором»'
      ],
      expected:
        'Simulated evidence: структурована рубрика B1-B2 + Principal охоплює ICMP/SNMP `Reachable` проти `Managed`, парсинг серійників StackWise через кому та карантин `Partial Collection Failure` у CMDB.',
      comparisonTable: {
        title: 'Оцінювальна матриця інтервʼю: відповідь Junior проти Senior/Principal',
        headers: ['Тема', 'Слабка відповідь із ризиком провалу', 'Сильна відповідь Senior / Principal'],
        rows: [
          ['**Reachable vs Collected**', '«Якщо пінг зелений, інвентар ок.»', 'Розділяє `reachabilityStatus` (ICMP/SNMP) та `collectionStatus=Managed` (повний збір CLI/MIB/NETCONF)'],
          ['**2 000 логічних проти шасі**', '«Порахувати рядки в `/network-device`.»', 'Розбиває `serialNumber`/`platformId` через кому, враховує змішані стеки й мапить UUID->Member'],
          ['**Межі Discovery**', '«Увімкнути CDP на 10 хопів по всій компанії.»', 'Використовує явні списки Loopback0 / CSV, не чіпаючи чужі WAN-піри й IDS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтервʼюер тисне уточненням: *«Ваш скрипт бачить `Partial Collection Failure` на 12 світчах — ви оновлюєте NetBox?»*',
          causes: ['Кандидат намагається на ходу вигадати складну авто-починку замість чіткої захисної політики карантину.'],
          resolution: ['Відповідайте спокійно: *«Ні — я ізолюю неповні записи у звіт винятків, лишаючи останній перевірений стан у NetBox недоторканим, спершу лагоджу VTY/TACACS/NETCONF, роблю Resync і лише тоді оновлюю».*']
        }
      ],
      interviewQA: [
        {
          q: 'Тренінг співбесіди: Коли світч показує `Reachable` у Catalyst Center, чому версія ПЗ у звіті все одно може бути застарілою?',
          a: 'B1-B2: Бо `Reachable` перевіряє лише доступність IP/SNMP, а не повний збір — при збої SSH або NETCONF (`Partial Collection Failure`) у кеші замерзає стара версія ОС. Рівень Senior: доки `collectionStatus` не повернеться в `Managed` після усунення проблем VTY/TACACS/ACL та Resync, версія й порти застарілі.',
          difficulty: 'Senior'
        },
        {
          q: 'Тренінг співбесіди: Поясніть за 20 секунд (рівень B1–B2), як ви обробляєте StackWise і SVL в автоматизації інвентаризації.',
          a: 'Кільце StackWise або пара C9500 SVL мають спільний management IP та hostname, тому API повертає серійні номери через кому; я позиційно розділяю й нормалізую серійник і модель кожного члена стеку, щоб точно обліковувати кожне фізичне шасі в CMDB.',
          difficulty: 'Senior'
        },
        {
          q: 'Додаткова пастка: Що станеться, якщо запускати Discovery по IP фізичного аплинку замість Loopback0?',
          a: 'Кожного разу при флапі одного аплинку Catalyst Center позначатиме весь світч як `Unreachable`, попри живу доступність через резервні аплинки по OSPF ECMP на Loopback0.',
          difficulty: 'Senior'
        },
        {
          q: 'Архітектурна варіація: Чому 3-модульний стек C9300 у фінансовому обліку рахується як 3 одиниці, а в Catalyst Center — як 1?',
          a: 'Фінанси й контракти SmartNet обліковують фізичні серійні номери заліза (3 шасі), тоді як Catalyst Center керує логічною площиною керування IOS-XE (1 IP, 1 спільний конфіг стеку).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проговоріть уголос 60-секундні відповіді B1-B2 + Principal за карткою оцінки',
        objectives: ['Вивід `labs/catc-logical-physical-reconciler/` для конкретних фактів'],
        steps: [
          'Промовте 15-секундні стислі резюме для Reachability та звірки стеків без затинань.',
          'Додайте 3 конкретні причини `Partial Collection Failure`.',
          'Перевірте чіткість, точність і відсутність червоних прапорців за матрицею.'
        ]
      }
    },
    {
      title: 'Obrona na rozmowach: Reachability vs Collection oraz uzgadnianie 2 000 przełączników z podwoziami fizycznymi',
      designBrief:
        'Formułuj zwięzłe odpowiedzi na poziomie B1–B2 ORAZ pogłębione analizy Principal na temat `Reachable` vs `Managed`, rozwijania stosów StackWise/SVL i typowych pułapek rekruterów.',
      overview:
        'Rekruterzy na stanowiska Senior Network Infrastructure & Automation Engineer konsekwentnie sprawdzają, czy **faktycznie pracowałeś** z Catalyst Center w skali ponad 1 000 urządzeń. Ten moduł podaje: *co sprawdza pytanie*, zwięzłą **wypowiedź na poziomie B1–B2**, **głębię Principal**, **błędy dyskwalifikujące** oraz **pytania pogłębiające**.',
      keyConcepts: [
        {
          term: 'Pytanie 1: Różnica między Device Reachability a Inventory Collection',
          detail: '*Co badają:* czy ślepo ufasz zielonemu pingowi w JSON. *Krótko B1-B2:* „Reachability potwierdza jedynie odpowiedź ICMP lub podstawowy SNMP, natomiast Collection dowodzi pobrania pełnej konfiguracji, portów i wersji OS”. *Częsty błąd:* mówić „Reachable znaczy, że w Catalyst Center wszystko jest aktualne”.'
        },
        {
          term: 'Pytanie 2: Uzgodnienie 2 000 logicznych przełączników z fizycznymi obudowami',
          detail: '*Co badają:* dojrzałość modelowania danych API dla StackWise/SVL. *Krótko B1-B2:* „W Catalyst Center stos liczy się jako jedno urządzenie logiczne, więc rozbijam ciągi numerów seryjnych po przecinku, by dopasować każde fizyczne podwozie w CMDB”. *Błąd:* porównywanie surowego `SN1, SN2` z NetBoxem.'
        },
        {
          term: 'Pytanie 3: Obsługa braków i duplikatów po wymianach RMA',
          detail: '*Co badają:* niedestrukcyjną higienę CMDB. *Krótko B1-B2:* „Sprawdzam najpierw `collectionStatus`, dopasowuję po IP zarządzania lub hostname, a potem bezpiecznie weryfikuję duplikaty przed wycofaniem martwych rekordów RMA”.'
        }
      ],
      architectureDetails: [
        'Technika wypowiedzi B1–B2: zawsze zacznij od 2-zdaniowego podsumowania („Jedno urządzenie logiczne w API może zawierać kilka numerów seryjnych stosu po przecinku...”), po czym zapytaj: „Czy przejść głębiej w strukturę JSON i obsługę błędów?” — buduje to spokój Seniora.',
        'Wariant architektoniczny: rekruterzy często dopytują *„A jeśli 50% zakładów siedzi w Aruba Central?”* -> płynnie przejdź do kanonicznego schematu i federacyjnego SSOT.',
        'Warunek wstępny i ryzyko: NIGDY nie wymyślaj zawyżonych liczb („Zaktualizowałem 50 000 switchy w 10 minut”) — opieraj się uczciwie na faktach lub jasno oznaczonym środowisku labowym.',
        'Rubryka samokontroli i bezpiecznego wycofania: (1) Oddzielono Reachability od Collection? (2) Wspomniano rozbicie `serialNumber` + `/physical-component`? (3) Poddano `Partial Collection Failure` kwarantannie zamiast niszczyć zaufany stan w NetBox?'
      ],
      cliTitles: [
        'Karta oceny rozmowy kwalifikacyjnej oraz wzorce B1-B2 vs Principal',
        'Obrona na pytaniu dodatkowym: wąskie gardła VTY i NETCONF za „zielonym pingiem i czerwoną kolekcją”'
      ],
      expected:
        'Simulated evidence: ustrukturyzowana rubryka B1-B2 + Principal obejmuje `Reachable` vs `Managed`, dzielenie numerów seryjnych StackWise po przecinku oraz kwarantannę `Partial Collection Failure` w CMDB.',
      comparisonTable: {
        title: 'Kryteria rozmowy: słaba odpowiedź vs poziom Senior / Principal',
        headers: ['Obszar', 'Słaba odpowiedź z czerwoną flagą', 'Mocna odpowiedź Senior / Principal'],
        rows: [
          ['**Reachable vs Collected**', '„Jeśli ping świeci na zielono, dane są ok.”', 'Rozróżnia `reachabilityStatus` (ICMP/SNMP) od `collectionStatus=Managed` (pełny zbiór CLI/MIB/NETCONF)'],
          ['**2 000 logicznych vs podwozia**', '„Policzę wiersze w `/network-device`.”', 'Dzieli `serialNumber`/`platformId` po przecinku, obsługuje mieszane stosy i mapuje UUID->Member'],
          ['**Zakres Discovery**', '„Włączę CDP na 10 skoków w całej firmie.”', 'Używa jawnych zakresów Loopback0 / CSV, chroniąc przed skanowaniem WAN/ISP i IDS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rekruter dociska: *„Skrypt widzi `collectionStatus: Partial Collection Failure` na 12 przełącznikach — aktualizujesz NetBox?”*',
          causes: ['Próba wymyślania na szybko złożonej automatycznej naprawy zamiast podania twardej zasady kwarantanny.'],
          resolution: ['Odpowiedz spokojnie: *„Nie — kieruję niepełne rekordy do raportu wyjątków, zachowując ostatni zweryfikowany stan NetBoxa nietknięty, naprawiam VTY/TACACS/NETCONF na tych 12 urządzeniach, robię Resync i dopiero aktualizuję”.*']
        }
      ],
      interviewQA: [
        {
          q: 'Ćwiczenie na rozmowę: Gdy przełącznik ma w Catalyst Center status `Reachable`, dlaczego raportowana wersja oprogramowania nadal może być błędna?',
          a: 'B1-B2: Ponieważ `Reachable` bada tylko dostępność IP/SNMP, a nie pełną kolekcję — przy błędzie SSH lub NETCONF (`Partial Collection Failure`) w pamięci zostaje stara wersja. Szczegóły Senior: dopóki `collectionStatus` nie wróci do `Managed` po usunięciu blokad VTY/TACACS/ACL i wykonaniu Resync, wersja i porty pozostają nieaktualne.',
          difficulty: 'Senior'
        },
        {
          q: 'Ćwiczenie na rozmowę: Wyjaśnij zwięźle w 20 sekund (B1-B2), jak obsługujesz StackWise i StackWise Virtual w automatyzacji inwentarza.',
          a: 'Pierścień StackWise lub para C9500 SVL współdzieli jedno logiczne IP zarządzania i hostname, więc API zwraca numery seryjne po przecinku; rozdzielam i normalizuję każdy numer pozycyjnie wraz z modelem, aby dokładnie śledzić każdą fizyczną obudowę w CMDB.',
          difficulty: 'Senior'
        },
        {
          q: 'Pułapka uzupełniająca: Co się stanie przy uruchamianiu Discovery po adresie fizycznego uplinka zamiast Loopback0?',
          a: 'Przy każdym flapie pojedynczego łącza Catalyst Center oznaczy cały przełącznik jako `Unreachable`, mimo że przez zapasowy uplink i OSPF ECMP urządzenie nadal żyje na Loopback0.',
          difficulty: 'Senior'
        },
        {
          q: 'Wariant architektoniczny: Dlaczego 3-częściowy stos C9300 widnieje jako 3 pozycje w dziale finansowym, a jako 1 w Catalyst Center?',
          a: 'Dział finansowy księguje fizyczne obudowy z numerami seryjnymi pod SmartNet i amortyzację (3 sztuki), natomiast Catalyst Center zarządza logiczną płaszczyzną sterowania IOS-XE (1 IP, 1 spójna konfiguracja stosu).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przećwicz na głos 60-sekundowe odpowiedzi B1-B2 + Principal według karty ocen',
        objectives: ['Wyniki `labs/catc-logical-physical-reconciler/` jako konkretne argumenty'],
        steps: [
          'Wygłoś 15-sekundowe podsumowania B1-B2 dla Reachability i uzgadniania stosów bez zacinania.',
          'Dodaj 3 konkretne przyczyny operacyjne stanu `Partial Collection Failure`.',
          'Oceń klarowność, precyzję i brak błędnych założeń względem rubryki.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. catc-interview-api-truncation-swim-failures
  // =========================================================================
  regTopic(
    'cisco',
    'catc-interview-api-truncation-swim-failures',
    {
      title: 'Захист на співбесідах: тихе обрізання API та виживання при збоях активації SWIM',
      designBrief:
        'Впевнено захищайте гарантії повноти REST API (`/count`, 1-based пагінація, async опитування з `isError`) та реалістичне помʼякшення збоїв глобальних кампаній SWIM.',
      overview:
        'Питання *«Як довести, що експорт API не загубив частину світчів?»* або *«Що робити, коли Distribution минув, а Activation впала напівдорозі?»* тестують **захисне продакшн-мислення**. Не обмежуйтесь щасливим шляхом (`requests.get -> json()`): показуйте межі `limit<=500`, `offset=1`, паритет із `/count`, перевірку `HTTP 200 + isError:true` та реальність фізичного OOB-відновлення.',
      keyConcepts: [
        {
          term: 'Питання 1: Виявлення неповних експортів REST API',
          detail: '*Стисло B1-B2:* «Спершу перевіряю `/network-device/count`, вичитую по 500 записів починаючи з `offset=1`, дедуплікую за ID пристрою й піднімаю помилку, якщо підсумок менший за `/count`». *Уточнення:* обробка `401` (3600s) і `429 Retry-After`.'
        },
        {
          term: 'Питання 2: Дизайн глобальної кампанії прошивки 2 000 світчів',
          detail: '*Стисло B1-B2:* «Копіюю та звіряю образи вдень наперед, тестую на малому пілоті, оновлюю малими регіональними хвилями з розведенням парних світчів і зупиняюся при збоях post-checks». *Principal:* `2.5x` flash на всіх членах, розрахунок WAN, ROMMON, OOB-резерв.'
        },
        {
          term: 'Питання 3: Distribution пройшов, а Activation провалилася',
          detail: '*Стисло B1-B2:* «Це означає, що файл дійшов безпечно, тож збій ізольовано на проблемному світчі — дивлюсь по OOB-консолі, чи він сам відкотився, впав у ROMMON, чи зламав маршрут аплинка, і зупиняю решту хвиль».'
        }
      ],
      architectureDetails: [
        'Не обіцяйте «чарівного контролерного відкату»: інтервʼюери спеціально запитують *«А хіба Catalyst Center не відкочує все автоматично?»* Заслужіть довіру чесною відповіддю: *«Ні — щойно обірвалося керування чи світч сів у ROMMON/V-Mismatch, контролер не дістанеться; рятують до-комітний `auto-abort-timer`, збережені пакети для `install rollback` (не запускаючи відразу `install remove inactive`!) та OOB-консоль із USB»*.',
        'Передумова та ризик: не озвучуйте одну магічну константу rate limit без уточнення про зміну по версіях та адаптивний `Retry-After`.',
        'Детермінована перевірка: протиставляйте малі пісочниці (`<500` пристроїв) корпоративним негативним тестам (`4 000` пристроїв, 504 на 4-й сторінці).'
      ],
      cliTitles: [
        'Шпаргалка швидкого захисту API & SWIM на співбесіді',
        'Чітка усна відповідь B1-B2 про пастку опитування async-задач'
      ],
      expected:
        'Simulated evidence: структурований захист API та SWIM охоплює звірку `/count`, опитування async `isError: true`, завчасний WAN-стейджинг і межі `auto-abort-timer` проти ROMMON.',
      comparisonTable: {
        title: 'Помилки кандидатів на співбесідах щодо API та SWIM',
        headers: ['Тема', 'Помилка, що завалює інтервʼю', 'Переможна думка Principal'],
        rows: [
          ['**Пагінація**', 'Використання `offset=0` або віра, що `/network-device` віддає всі 4 000 пристроїв', '1-based `offset=1`, `limit<=500`, ворота звірки з `/count`'],
          ['**Auth та повтори**', 'Вимкнення SSL (`verify=False`) або вічний повтор `400/403`', 'Перевірка Enterprise CA, рефреш на 50 хв, джитер лише на `429/5xx`'],
          ['**Відкат SWIM**', '«Catalyst Center сам відкочує кожен збій.»', 'Пояснює до-комітний `auto-abort-timer`, межі `install rollback` і OOB ROMMON']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтервʼюер запитує: *«Ваш Python-чек показав `flash: 4 GB free`, то чому Світч #2 у стеку все одно не піднявся?»*',
          causes: ['Забуття того, що підлеглі члени StackWise тримають окремі `flash-2:`, `flash-3:` (`dir all-filesystems`).'],
          resolution: ['Відповідайте чітко й швидко: *«`flash:` дивиться лише на Member 1; перед дистрибуцією треба підтвердити `>= 2.5x` вільного flash на КОЖНОМУ члені (`flash-1..flash-N`)».*']
        }
      ],
      interviewQA: [
        {
          q: 'Тренінг співбесіди: Чому скрипт, що бездоганно спрацював на 20-пристроєвому DevNet Sandbox, завалиться на 2 000 світчах продакшену?',
          a: '20-пристроєва пісочниця вкладається в 1 сторінку (приховує обрізання `limit=500` і `offset=1`), завершується за 2 секунди (приховує протухання 3600s JWT та 429) і не містить `null`-полів чи `Partial Collection Failure`.',
          difficulty: 'Principal'
        },
        {
          q: 'Тренінг співбесіди: Поясніть стисло, навіщо чекати 7–14 днів перед виконанням `install remove inactive` після апгрейдів SWIM.',
          a: '`install remove inactive` стирає неактивні пакети `.pkg` попередньої ОС із flash, позбавляючи вас швидкого локального `install rollback`, якщо прихована помилка спливе через кілька днів.',
          difficulty: 'Senior'
        },
        {
          q: 'Тренінг співбесіди: Чому `POST /image/distribution` безпечно виконувати вдень навіть на критичних заводах?',
          a: 'Distribution лише передає образ і перевіряє хеші на вільний flash під обмеженням QoS WAN — не чіпаючи завантажувальні вказівники й не перезавантажуючи жоден світч до окремого вікна Activation.',
          difficulty: 'Senior'
        },
        {
          q: 'Уточнення: Якщо при аудиті 4 000 пристроїв прийшло `429 Too Many Requests`, як 10 потоків не вдарять контролер знову одночасно?',
          a: 'Обмежте воркери (`<= 4`), дотримайтесь серверного заголовка `Retry-After` і додайте випадковий джитер до експоненційної затримки (`2^n + random`) для розсіювання потоків.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання усного захисту за доказами симуляторів SWIM FSM і пагінації',
        objectives: ['Вкладки 1 і 3 у `#/academy/catalyst-center`'],
        steps: [
          'Продемонструйте `partial-response` у Playground і викладіть 20-секундне пояснення B1-B2.',
          'Покажіть відмову переходу `Distribution Failed -> Activation Scheduled` у правилах `catc-tools` SWIM.',
          'Повторіть 4 кроки OOB-відновлення при перевищенні таймауту `Reconnection Pending`.'
        ]
      }
    },
    {
      title: 'Obrona na rozmowach: wykrywanie ucinania API oraz radzenie sobie z błędami aktywacji SWIM',
      designBrief:
        'Pewnie broń gwarancji kompletności REST API (`/count`, paginacja 1-based, polling `isError`) i realistycznej mitygacji awarii globalnych kampanii SWIM na seniorskich rozmowach.',
      overview:
        'Pytania *„Skąd wiesz, że eksport API nie pominął przełączników?”* albo *„Co robisz, gdy Distribution poszło, a Activation zawiodło w połowie fali?”* testują **defensywne myślenie produkcyjne**. Wyjdź poza prosty przykład (`requests.get -> json()`): mów o limitach `limit<=500`, `offset=1`, parytecie `/count`, `HTTP 200 + isError:true` oraz realiach odzyskiwania OOB.',
      keyConcepts: [
        {
          term: 'Pytanie 1: Wykrywanie niepełnych eksportów REST API',
          detail: '*Krótko B1-B2:* „Najpierw sprawdzam `/network-device/count`, pobieram paczkami po 500 startując od `offset=1`, deduplikuję po ID urządzenia i rzucam błąd, jeśli suma nie zgadza się z `/count`”. *Uzupełnienie:* wygasanie `401` (3600s) i `429 Retry-After`.'
        },
        {
          term: 'Pytanie 2: Projektowanie globalnej kampanii aktualizacji 2 000 przełączników',
          detail: '*Krótko B1-B2:* „Kopiuję i sprawdzam obrazy wcześniej w dzień, testuję małego pilota, aktualizuję falami z rozdzieleniem redundantnych par i zatrzymuję przy błędzie post-checku”. *Principal:* `2.5x` flash na każdym członku, matematyka WAN, ROMMON, rezerwa OOB.'
        },
        {
          term: 'Pytanie 3: Distribution udane, ale Activation zawiodło',
          detail: '*Krótko B1-B2:* „Plik dotarł bezpiecznie na flash, więc problem dotyczy tylko tego przełącznika — sprawdzam przez konsolę OOB, czy wrócił auto-rollbackiem, wpadł w ROMMON czy zerwał trasę uplinka, i wstrzymuję dalsze fale”.'
        }
      ],
      architectureDetails: [
        'Nie obiecuj „magicznego automatycznego wycofania”: rekruterzy uwielbiają pytać *„Czy Catalyst Center po prostu nie wycofa wszystkiego sam?”* Zdobądź zaufanie szczerą odpowiedzią: *„Nie — po utracie osiągalności lub wpadnięciu w ROMMON/V-Mismatch kontroler nie sięgnie sprzętu; niezawodne odzyskanie opiera się na przed-komitowym `auto-abort-timer`, zachowanych pakietach do `install rollback` (nie rób od razu `install remove inactive`!) i konsoli OOB z USB”*.',
        'Warunek wstępny i ryzyko: nie podawaj jednej stałej wartości rate-limitu bez zaznaczenia zmienności wersji oraz adaptacyjnego `Retry-After`.',
        'Deterministyczna weryfikacja: zestaw małe sandboxy (`<500` urządzeń) z testami skali korporacyjnej (`4 000` urządzeń, 504 na 4. stronie).'
      ],
      cliTitles: [
        'Karta szybkiej obrony API i SWIM na rozmowę techniczną',
        'Zwięzła wypowiedź B1-B2 dla pułapki odpytywania zadań asynchronicznych'
      ],
      expected:
        'Simulated evidence: ustrukturyzowana obrona API i SWIM obejmuje uzgadnianie `/count`, polling `isError: true`, wcześniejszy staging WAN i granice `auto-abort-timer` vs ROMMON.',
      comparisonTable: {
        title: 'Typowe błędy kandydatów w tematach API i SWIM',
        headers: ['Temat', 'Błąd oblewający kandydata', 'Zwycięski wgląd Principal'],
        rows: [
          ['**Paginacja**', 'Użycie `offset=0` lub wiara, że `/network-device` zwraca wszystkie 4 000 urządzeń', '1-based `offset=1`, `limit<=500`, bramka uzgodnienia z `/count`'],
          ['**Auth i ponowienia**', 'Wyłączenie SSL (`verify=False`) lub wieczne ponawianie `400/403`', 'Walidacja Enterprise CA, odświeżanie w 50 min, jitter tylko na `429/5xx`'],
          ['**Rollback SWIM**', '„Catalyst Center automatycznie wycofuje każdą awarię.”', 'Wyjaśnia przed-komitowy `auto-abort-timer`, granice `install rollback` i OOB ROMMON']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rekruter pyta: *„Skrypt SWIM widział `flash: 4 GB free`, dlaczego więc Switch #2 w stosie nie wstał?”*',
          causes: ['Zapomnienie, że podrzędni członkowie StackWise mają oddzielne pamięci `flash-2:`, `flash-3:` (`dir all-filesystems`).'],
          resolution: ['Odpowiedz krótko i precyzyjnie: *„`flash:` sprawdza tylko Member 1; przed dystrybucją trzeba potwierdzić `>= 2.5x` wolnego miejsca na KAŻDYM członku (`flash-1..flash-N`)”.*']
        }
      ],
      interviewQA: [
        {
          q: 'Ćwiczenie: Dlaczego skrypt działający bezbłędnie w 20-urządzeniowym DevNet Sandbox wyłoży się w 2 000-przełącznikowej produkcji?',
          a: '20-urządzeniowy sandbox mieści się na 1 stronie (ukrywa limit 500 i `offset=1`), kończy w 2 sekundy (ukrywa 3600s limit JWT i 429) oraz nie ma wartości `null` ani stanów `Partial Collection Failure`.',
          difficulty: 'Principal'
        },
        {
          q: 'Ćwiczenie: Wyjaśnij zwięźle, dlaczego po aktualizacji SWIM czekasz 7–14 dni z wykonaniem `install remove inactive`.',
          a: '`install remove inactive` usuwa z flasha stare nieaktywne paczki `.pkg`, odcinając możliwość szybkiego lokalnego `install rollback`, jeśli po kilku dniach ujawni się ukryty błąd.',
          difficulty: 'Senior'
        },
        {
          q: 'Ćwiczenie: Co sprawia, że `POST /image/distribution` jest bezpieczne w godzinach pracy nawet na krytycznych fabrykach?',
          a: 'Distribution jedynie przesyła obraz i weryfikuje sumy kontrolne na wolny flash z ograniczeniem QoS WAN — nie zmienia wskaźników rozruchu ani nie restartuje sprzętu aż do osobnego okna Activation.',
          difficulty: 'Senior'
        },
        {
          q: 'Pułapka uzupełniająca: Gdy podczas audytu 4 000 urządzeń wróci HTTP `429`, jak 10 równoległych wątków unika kolejnego jednoczesnego uderzenia?',
          a: 'Ogranicz wątki (`<= 4`), respektuj nagłówek `Retry-After` i dodaj losowy jitter do wykładniczego backoffu (`2^n + random`), rozpraszając próby w czasie.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przećwicz ustną obronę na bazie dowodów z symulatorów SWIM FSM i paginacji',
        objectives: ['Zakładki 1 i 3 w `#/academy/catalyst-center`'],
        steps: [
          'Zademonstruj `partial-response` w Playground i wygłoś 20-sekundowe wyjaśnienie B1-B2.',
          'Pokaż blokadę `Distribution Failed -> Activation Scheduled` w regułach `catc-tools` SWIM.',
          'Przećwicz 4-punktową procedurę OOB przy przekroczeniu czasu `Reconnection Pending`.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. catc-interview-assurance-ssot-roi-defense
  // =========================================================================
  regTopic(
    'cisco',
    'catc-interview-assurance-ssot-roi-defense',
    {
      title: 'Захист на співбесідах: «зелений» Assurance проти простою, архітектура SSOT, тестування автоматизації та ROI',
      designBrief:
        'Відповідайте перед архітектурною радою та керівництвом на питання про хибно-зелені метрики Assurance, мультивендорний SSOT, оффлайн-валідацію до продакшену та чесну оцінку ROI без маркетингового хайпу.',
      overview:
        'Principal Engineers і архітекторів наймають не лише заради циклів Python — вони захищають експлуатацію, розвʼязують мультивендорні компроміси й переконливо пояснюють цінність автоматизації нетехнічним директорам! Чесний виклад **ROI автоматизації мереж** (зменшення людських помилок копіпасту, швидкий аудит, передбачувані вікна без казок про «повне зникнення всіх збоїв») вирізняє зрілого ліда.',
      keyConcepts: [
        {
          term: 'Питання 1: Чому Assurance показує зелений статус при падінні застосунку',
          detail: '*B1-B2:* «Assurance бачить лише керовані світчі та Wi-Fi — він не бачить зовнішніх фаєрволів, DNS чи бекенд-серверів без активних зондів». *Principal:* зупинка Path Trace на NGFW, асиметрія, чорні діри ISP і субсекундні мікросплески буферів ASIC.'
        },
        {
          term: 'Питання 2: Побудова SSOT та тестування скриптів до продакшену',
          detail: '*B1-B2:* «Тримаю Намір у NetBox, факт у контролерах, порівнюю дифи замість авто-видалення й спершу тестую скрипти оффлайн на моках відмов». *Principal:* контрактні схеми, `--dry-run`, перед/після-перевірки pyATS.'
        },
        {
          term: 'Питання 3: Пояснення цінності автоматизації менеджменту (без перебільшень)',
          detail: '*B1-B2:* «Автоматизація прибирає повільні ручні помилки на 50 майданчиках — економить інженерний час на аудитах, безпечно скорочує вікна простою й дає прозорі докази для перевірок». Для власних цифр тримайте чесні плейсхолдери `[HOURS_SAVED_BASELINE]`.'
        }
      ],
      architectureDetails: [
        'Позиціювання Catalyst Center проти Aruba Central на співбесіді: уникайте вендорного фанатизму («Cisco завжди краще»); порівнюйте обʼєктивно (`on-prem контроль DN3/DN4/VA, SD-Access і робота в air-gap` проти `простоти SaaS і AIOps`), привʼязуючи до вимог безпеки, OT-заводів та економіки ліцензій.',
        'Матриця чесних KPI для менеджменту: `(1) години звірки активів/EoSW на 50 сайтах`, `(2) частка SWIM pre-checks за кілька днів до ночі робіт`, `(3) зменшення відкатів через помилки CLI`, `(4) час підготовки звітів SOC2/ISO`.',
        'Передумова та ризик: ніколи не подавайте синтетичні навчальні орієнтири як завершені реальні показники роботодавця — чітко відокремлюйте факти від лабораторних замірів.',
        'Ворота якості: завжди описуйте автоматизацію поруч із запобіжниками (`Preview`, `Canary`, `Stop Conditions`, `Rollback`).'
      ],
      cliTitles: [
        'Фреймворк пояснення цінності й ризиків автоматизації керівництву (B1-B2 і директорський рівень)',
        'Шпаргалка обʼєктивного порівняння: Catalyst Center проти HPE Aruba Central'
      ],
      expected:
        'Simulated evidence: перевірка подання поєднує B1-B2 відповіді про межі Assurance та NetBox SSOT із чесними бізнес-метриками без перебільшень (`[PLACEHOLDER]` показники).',
      comparisonTable: {
        title: 'Калібрування подачі: розмова з архітектурною панеллю проти VP/IT-директора',
        headers: ['Тема', 'Для Principal Architect Panel', 'Для IT-директора / VP'],
        rows: [
          ['**Навіщо автоматизувати pre-checks?**', 'Контролює `>=2.5x` flash на всіх членах, `Managed`, SHA-512, паритет OSPF', 'Запобігає зриву нічного оновлення заводу о 02:00 і скорочує тривалість простою'],
          ['**Навіщо звірка SSOT?**', 'Розділяє NetBox Intent від CSV-серійників CatC без сліпого DELETE', 'Захищає бюджет контрактів SmartNet і виключає втрату обліку дорогого обладнання'],
          ['**Навіщо витрачати час на оффлайн-моки?**', 'Детерміновано тестує `401/429/504/null` у CI до продакшену', 'Гарантує, що нові скрипти випадково не покладуть завод на першому запуску']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівництво закидає: *«Чому б не дати Python-скриптам самим авто-виправляти всі світчі вночі?»*',
          causes: ['Менеджмент уявляє автоматизацію як чарівну кнопку без розуміння часткового виконання та радіуса відмови.'],
          resolution: ['Пояснюйте спокійно: *«Автоматизація виявлення, pre-checks і збору доказів дає 80% швидкості з нульовим ризиком; зміни живих заводів завжди вимагають хвиль, CAB та готового відкату».*']
        }
      ],
      interviewQA: [
        {
          q: 'Як би ви пояснили бізнес-цінність автоматизації Catalyst Center на Python нетехнічному віцепрезиденту виробництва?',
          a: 'B1-B2: Фокус на уникненні простою заводу, економії годин на ручних звітах і швидшій готовності аудитів. Детальніше рівня Senior: сформулюйте через зниження ризиків і передбачуваність вікон — автоперевірки знімають ризик нічного падіння світчів, ранній стейджинг SWIM стискає вікно зупинки лінії, а звірка CMDB береже бюджет сервісної підтримки при збереженні контролю CAB.',
          difficulty: 'Principal'
        },
        {
          q: 'Які дві чесні архітектурні причини змушують корпорацію обрати локальний Catalyst Center замість хмарного SaaS на кшталт Aruba Central?',
          a: '(1) Суворі вимоги оборонних/фармацевтичних/виробничих регламентів щодо зберігання даних на території підприємства та air-gap, і (2) глибока оркестрація Catalyst 9000 / C9800 / ISE та LISP-фабрик SD-Access.',
          difficulty: 'Senior'
        },
        {
          q: 'Як перевірити новий скрипт звірки з NetBox перед його першим запуском на запис у продакшені?',
          a: 'Прогнати оффлайн `unittest` на моках із дублікатами/`null`/частковим збором, виконати `--dry-run` на живому read-only `Observer` API для спільного ревʼю дифу з інженерами і спершу випробувати на одному малому пілотному майданчику.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому обіцянка «Наша автоматизація гарантує 100% мережу без жодного збою» миттєво підриває довіру до Senior-кандидата?',
          a: 'Апаратні дефекти, оптичні обриви та перезавантаження при апгрейдах завжди мають ризик; зрілі інженери мислять ізоляцією доменів відмов, жорсткими стоп-порогами й прогнозованим часом відновлення.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: 90-секундна презентація ROI автоматизації та архітектурних компромісів',
        objectives: ['Оффлайн-орієнтири (`50 майданчиків`, `4 000 пристроїв` синтетичної бази)'],
        steps: [
          'Напишіть 4-реченнєве пояснення для керівника без жаргону про безпеку read-only і докази аудиту.',
          'Обʼєктивно порівняйте on-prem Catalyst Center та хмарний SaaS Aruba Central за 3 критеріями.',
          'Перевірте правила скорингу Compliance на відсутність завищених магічних обіцянок.'
        ]
      }
    },
    {
      title: 'Obrona na rozmowach: „zielony” Assurance vs awaria, architektura SSOT, walidacja automatyzacji i ROI',
      designBrief:
        'Odpowiadaj przed radą architektury i dyrekcją na pytania o fałszywie zielone metryki Assurance, wielosystemowy SSOT, walidację offline przed produkcją i uczciwe ROI bez marketingowej przesady.',
      overview:
        'Inżynierów Principal i architektów nie zatrudnia się tylko do pisania pętli — chronią operacje, godzą kompromisy wielodostawcowe i rzeczowo uzasadniają inwestycje przed zarządem! Uczciwe ujęcie **ROI automatyzacji sieci** (eliminacja błędów ręcznych, szybsza zgodność audytowa, przewidywalne okna zmian zamiast pustych obietnic „zera awarii”) odróżnia dojrzałego lidera.',
      keyConcepts: [
        {
          term: 'Pytanie 1: Dlaczego Assurance świeci na zielono przy awarii aplikacji',
          detail: '*B1-B2:* „Assurance obserwuje tylko zarządzane przełączniki i Wi-Fi — bez aktywnych sond nie widzi zewnętrznych zapór, DNS ani serwerów aplikacji”. *Principal:* urwanie Path Trace na NGFW, asymetria, czarne dziury ISP i subsekundowe mikro-dropy ASIC.'
        },
        {
          term: 'Pytanie 2: Projektowanie SSOT i walidacja skryptów przed produkcją',
          detail: '*B1-B2:* „Intencja siedzi w NetBoxie, stan faktyczny w kontrolerach, porównuję różnice zamiast kasować w ciemno i testuję skrypty najpierw offline na zmockowanych awariach”. *Principal:* kontrakty schematów, `--dry-run`, asercje pyATS.'
        },
        {
          term: 'Pytanie 3: Wyjaśnianie wartości automatyzacji biznesowi (zero przesady)',
          detail: '*B1-B2:* „Automatyzacja usuwa wolne błędy ręczne w 50 zakładach — oszczędza godziny audytów, skraca okna aktualizacji i dostarcza dowody zgodności”. Dla własnych liczb stosuj uczciwe placeholdery `[HOURS_SAVED_BASELINE]`.'
        }
      ],
      architectureDetails: [
        'Zestawienie Catalyst Center vs Aruba Central na rozmowie: unikaj fanatyzmu („Cisco zawsze najlepsze”); porównuj merytorycznie (`pełna kontrola on-prem DN3/DN4/VA, SD-Access i praca air-gap` vs `prostota chmurowego SaaS i AIOps`) pod kątem compliance, hal OT i kosztów licencji.',
        'Rzetelne KPI dla zarządu: `(1) godziny uzgodnień sprzętu/EoSW dla 50 zakładów`, `(2) procent pre-checków SWIM zrealizowanych dni przed oknem`, `(3) spadek wycofań po błędach CLI`, `(4) czas zbierania dowodów do audytu SOC2/ISO`.',
        'Warunek wstępny i ryzyko: nigdy nie prezentuj syntetycznych celów warsztatowych jako własnych historycznych dokonań produkcyjnych — wyraźnie oddzielaj fakty od symulacji.',
        'Bramka jakości: zawsze omawiaj automatyzację wraz z bezpiecznikami (`Preview`, `Canary`, `Stop Conditions`, `Rollback`).'
      ],
      cliTitles: [
        'Ramy komunikacji wartości i ryzyka automatyzacji dla zarządu (B1-B2 i dyrektorzy)',
        'Ściągawka obiektywnego porównania: Catalyst Center vs HPE Aruba Central'
      ],
      expected:
        'Simulated evidence: weryfikacja łączy odpowiedzi B1-B2 o granicach Assurance i NetBox SSOT z uczciwymi wskaźnikami biznesowymi bez haseł bez pokrycia (`[PLACEHOLDER]`).',
      comparisonTable: {
        title: 'Kalibracja wypowiedzi: panel architektów vs dyrektor IT / VP',
        headers: ['Temat', 'Do panelu Principal Architect', 'Do dyrektora IT / VP'],
        rows: [
          ['**Po co automatyzować pre-checki?**', 'Wymusza `>=2.5x` flash na każdym członku, `Managed`, SHA-512, parytet OSPF', 'Zapobiega zawaleniu nocnej aktualizacji fabryki o 02:00 i skraca przestój'],
          ['**Po co uzgadnianie SSOT?**', 'Oddziela NetBox Intent od seryjnych CSV z CatC bez ślepego DELETE', 'Chroni budżet wsparcia SmartNet i zapobiega gubieniu drogiego sprzętu'],
          ['**Po co inwestować w mocki offline?**', 'Deterministycznie sprawdza `401/429/504/null` w CI przed produkcją', 'Gwarantuje, że nowe skrypty nie położą zakładu przy pierwszym uruchomieniu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zarząd naciska: *„Dlaczego nie pozwolić skryptom Python samodzielnie naprawiać każdego switcha w nocy?”*',
          causes: ['Kierownictwo postrzega automatyzację jako bezobsługową magię bez świadomości częściowych błędów i promienia rażenia.'],
          resolution: ['Wyjaśnij rzeczowo: *„Automatyzacja odkrywania, kontroli pre-check i zbierania dowodów daje 80% szybkości przy zerowym ryzyku; zmiany w działających fabrykach zawsze wymagają fal, CAB i sprawdzonego wycofania”.*']
        }
      ],
      interviewQA: [
        {
          q: 'Jak wyjaśnisz wartość biznesową automatyzacji Pythona wokół Catalyst Center nietechnicznemu wiceprezesowi produkcji?',
          a: 'B1-B2: Skup się na unikaniu przestojów fabryki, oszczędności godzin ręcznych audytów i szybszych raportach zgodności. Szczegóły Senior: pokaż redukcję ryzyka operacyjnego i przewidywalność okien — zautomatyzowane pre-checki eliminują nocne niespodzianki, wcześniejszy staging SWIM skraca postój linii, a spójne CMDB chroni budżet serwisowy bez omijania bramek CAB.',
          difficulty: 'Principal'
        },
        {
          q: 'Podaj dwa rzeczowe powody architektoniczne wyboru lokalnego Catalyst Center zamiast chmurowego SaaS takiego jak Aruba Central.',
          a: '(1) Rygorystyczne polityki rezydencji danych lub pracy w izolacji air-gap w przemyśle/obronności zabraniające wysyłania telemetrii do chmury oraz (2) natywna głęboka orkiestracja Catalyst 9000 / C9800 / ISE i tkaniny SD-Access LISP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zwalidujesz nowy skrypt uzgadniający NetBox przed jego pierwszym uruchomieniem z prawem zapisu na produkcji?',
          a: 'Uruchamiając testy `unittest` offline na mockach z duplikatami/`null`/częściową kolekcją, puszczając `--dry-run` na żywym API `Observer` do przeglądu diffu z opiekunami sieci i testując najpierw na jednym małym zakładzie pilotażowym.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego obietnica „Nasza automatyzacja zapewnia sieć trwale wolną od jakichkolwiek awarii” natychmiast podważa wiarygodność kandydata Senior?',
          a: 'Usterki sprzętu, przerwane światłowody i restarty aktualizacji zawsze niosą określone ryzyko; dojrzali inżynierowie operują izolacją domen awarii, progami zatrzymania i przewidywalnym odtwarzaniem SLA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: 90-sekundowe wystąpienie o ROI automatyzacji i kompromisach architektury',
        objectives: ['Metryki walidacji offline (`50 zakładów`, `4 000 urządzeń` bazy syntetycznej)'],
        steps: [
          'Przygotuj 4-zdaniowe wyjaśnienie dla dyrektora bez żargonu o bezpieczeństwie odczytu i dowodach audytowych.',
          'Obiektywnie zestaw lokalny Catalyst Center vs SaaS Aruba Central w 3 wymiarach.',
          'Zweryfikuj reguły punktacji Compliance pod kątem braku przesadzonych obietnic.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. catc-star-worksheets-inventory-topo-swim
  // =========================================================================
  regTopic(
    'cisco',
    'catc-star-worksheets-inventory-topo-swim',
    {
      title: 'Шаблони STAR для співбесід (Частина 1): автоматизація інвентарю, візуалізація топології та глобальні апгрейди',
      designBrief:
        'Структуруйте три готові до адаптації історії STAR (Inventory Automation, Topology Visualization, Global SWIM Upgrades) із прозорими плейсхолдерами Situation/Task/Action/Result без жодних вигаданих цифр.',
      overview:
        'Навіть сильні інженери провалюють співбесіди, коли поведінкові відповіді розтягуються на 10 хвилин без фокусу! Формат **STAR (`Situation`, `Task`, `Action`, `Result`)** стискає відповідь у чіткі ~2.5 хвилини: **контекст, ваша особиста технічна дія («Я зробив...», не абстрактне «ми»), інженерні компроміси та чесний результат**. Нижче наведено картки з редагованими `[PLACEHOLDER]`-мітками виключно під ваші реальні факти або перевірені лаби.',
      keyConcepts: [
        {
          term: 'Правило STAR #1: 15% на Situation/Task, 65% на технічну Action, 20% на Result',
          detail: 'Не витрачайте 90 секунд на опис структури компанії! Окресліть масштаб у 2 реченнях (`~[N_SITES] сайтів`, `~[N_DEVICES] пристроїв`), зануртесь у технічні обмеження, які ви розвʼязали, і підсумуйте реальним ефектом.'
        },
        {
          term: 'Політика чесності плейсхолдерів (нуль вигаданих досягнень)',
          detail: 'НІКОЛИ не озвучуйте чужу шаблонну цифру як факт своєї біографії! Підставляйте в `[DURATION_BEFORE]`, `[COUNT]`, `[PERCENT]` лише заміряні показники або чесно кажіть: *«У моїй оффлайн-лабораторії моделювання...»*.'
        },
        {
          term: 'Вбудовані гачки для наступних питань',
          detail: 'Залишайте у своїй Action конкретні інженерні деталі («...включно з 1-based пагінацією та розбиттям серійників стеків...»), щоб інтервʼюер питав саме туди, де ви найсильніші!'
        }
      ],
      architectureDetails: [
        'Історія 1 — Автоматизація інвентарю (`Logical vs Physical + Pagination + Partial Collection`): перехід від ручних таблиць до пагінованого збору API Python зі звіркою стеків і захистом CMDB від хибних видалень.',
        'Історія 2 — Візуалізація топології (`Живий CDP/LLDP + пошук аномалій`): заміна застарілих Visio-схем живими графами, що ловлять одноплечі Port-Channels і дублікати імен перед роботами.',
        'Історія 3 — Глобальне оновлення прошивок (`Ранній Distribution + Flash 2.5x + Ізоляція хвиль`): запобігання простоям заводів через ранній QoS-стейджинг, перевірку всіх членів стеку та Stop Conditions.',
        'Передумова та контроль: перед співбесідою переконайтеся, що кожен `[PLACEHOLDER]` у вашій обраній історії замінено правдивим фактом, який ви готові розкрити на 3 рівні вглиб.'
      ],
      cliTitles: [
        'Картки STAR #1 і #2: Автоматизація інвентаризації та жива топологія (шаблони для редагування)',
        'Картка STAR #3: Глобальна мультивендорна / IOS-XE кампанія оновлень (шаблон)'
      ],
      expected:
        'Framework verification: редаговані картки STAR #1–#3 структурують реальні або лабораторні кейси з автоматизації інвентарю, топології та кампаній прошивок із чесними плейсхолдерами метрик.',
      comparisonTable: {
        title: 'Самоперевірка історій STAR #1–#3',
        headers: ['Критерій', 'Прохідний стандарт', 'Червоний прапорець'],
        rows: [
          ['**Особисте авторство**', 'Чітко звучить «Я спроєктував / написав / перевірив...»', 'Розмите «ми робили апгрейди» без вашої ролі'],
          ['**Глибина обмежень**', 'Називає реальні збої (`offset=1`, `flash-3`, застарілий CDP)', 'Ідеалізована підручникова історія без перешкод'],
          ['**Чесність метрик**', 'Реальні виміряні факти або чесно означена лаб-модель', 'Підозрілі круглі цифри на кшталт «прибрали 100% усіх збоїв»']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтервʼюер перевіряє: *«А що реально пішло не так під час вашої кампанії прошивок і що ви змінили потім?»*',
          causes: ['Занадто гладкі заготовлені історії змушують перевіряти справжній бойовий досвід.'],
          resolution: ['Розкажіть один реальний або модельний урок (напр. малий flash на резервному члені стеку або +10 хв на ROMMON) і покажіть постійний запобіжник, який ви додали у pre-check!']
        }
      ],
      interviewQA: [
        {
          q: 'Які 3 конкретні технічні деталі в STAR-історії про інвентаризацію одразу переконують інтервʼюера, що ви писали її самі?',
          a: 'Згадка (1) звірки сторінок із `/count` проти тихого обрізання `limit=500`, (2) розбиття серійних номерів StackWise/SVL через кому на фізичні шасі та (3) карантину `Partial Collection Failure` без авто-видалень у CMDB.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо у блоці «Action» історії STAR окремо підкреслювати, що саме ви СВІДОМО НЕ стали автоматизувати?',
          a: 'Фраза «Я навмисно заблокував авто-видалення в CMDB і сліпі пуші в продакшн без Preview та схвалення CAB» миттєво демонструє зрілість Principal-інженера.',
          difficulty: 'Senior'
        },
        {
          q: 'Як впевнено вкласти 2.5-хвилинну відповідь STAR англійською на рівні B1–B2, не збиваючись з думки?',
          a: 'Використовуйте короткі активні фрази та 4 чіткі маркери: «The problem was...», «My goal was...», «Specifically, I built three things: first..., second..., third...» та «As a result...» із короткими паузами.',
          difficulty: 'Senior'
        },
        {
          q: 'Як чесно відповісти про результат, якщо точна статистика не вимірювалась у системі тікетів попереднього роботодавця?',
          a: 'Називайте чесні діапазони чи спостережувані зміни (напр. «скоротив ручні перед-перевірки з половини дня на сайт до кількох хвилин скриптом») замість вигаданих десятих відсотка на кшталт «+93.7%».',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Заповніть картки STAR #1–#3 реальними або лаб-метриками з таймером (< 2 хв 45 с)',
        objectives: ['Ваш власний журнал проєктів + виконані набори `labs/catc-*`'],
        steps: [
          'Підставте ВИКЛЮЧНО правдиві числа (або чітко зазначте «In an offline Python lab...») у картках #1–#3.',
          'Запишіть і засічіть усну розповідь до 2 хв 45 с, тримаючи Action > 60% часу.',
          'Потренуйтеся відповідати на 2 уточнювальні запитання по кожній історії.'
        ]
      }
    },
    {
      title: 'Arkusze STAR na rozmowy (Część 1): automatyzacja inwentarza, wizualizacja topologii i globalne aktualizacje',
      designBrief:
        'Przygotuj trzy edytowalne historie STAR (Inventory Automation, Topology Visualization, Global SWIM Upgrades) z jawnymi placeholderami Situation/Task/Action/Result bez zmyślania liczb.',
      overview:
        'Nawet świetni inżynierowie odpadają, gdy odpowiedź behawioralna ciągnie się 10 minut bez struktury! **Framework STAR (`Situation`, `Task`, `Action`, `Result`)** porządkuje wypowiedź w ~2.5 minuty łącząc **kontekst biznesowy, osobisty wkład („Zbudowałem...”, nie mgliste „zrobiliśmy”), kompromisy inżynierskie i uczciwy wynik**. Poniżej czekają szablony z polami `[PLACEHOLDER]` wyłącznie na Twoje prawdziwe fakty lub zweryfikowane laby.',
      keyConcepts: [
        {
          term: 'Zasada STAR #1: 15% na Situation/Task, 65% na techniczną Action, 20% na Result',
          detail: 'Nie marnuj 90 sekund na schemat organizacyjny firmy! Nakreśl skalę w 2 zdaniach (`~[N_SITES] lokalizacji`, `~[N_DEVICES] urządzeń`), poświęć główny czas na konkretne ograniczenia techniczne i zamknij mierzalnym efektem.'
        },
        {
          term: 'Polityka uczciwości placeholderów (zero zmyślonych osiągnięć)',
          detail: 'NIGDY nie recytuj cudzej przykładowej liczby jako swojej historii pracy! Wpisuj w `[DURATION_BEFORE]`, `[COUNT]`, `[PERCENT]` wyłącznie realne dane lub mów wprost: *„W moim laboratorium symulacyjnym offline...”*.'
        },
        {
          term: 'Wbudowane haczyki pod pytania uzupełniające',
          detail: 'Przemycaj w Action konkretne detale („...włącznie z paginacją 1-based i dzieleniem numerów seryjnych stosu...”), aby rekruter dopytywał o Twoje najmocniejsze strony!'
        }
      ],
      architectureDetails: [
        'Historia 1 — Automatyzacja inwentarza (`Logical vs Physical + Paginacja + Partial Collection`): przejście od arkuszy Excela do deterministycznego kolektora API Python uzgadniającego stosy bez ślepego kasowania w CMDB.',
        'Historia 2 — Wizualizacja topologii (`Żywy CDP/LLDP + wykrywanie anomalii`): zastąpienie przestarzałych rysunków Visio żywymi grafami wychwytującymi uszkodzone Port-Channele i duplikaty nazw przed pracami.',
        'Historia 3 — Globalne aktualizacje firmware (`Rozdzielony staging + Flash 2.5x + Izolacja fal`): ochrona fabryk przed przestojem przez wczesny transfer QoS, sprawdzanie wszystkich członków stosu i Stop Conditions.',
        'Warunek wstępny i kontrola: przed każdą rozmową upewnij się, że każdy `[PLACEHOLDER]` w wybranej historii zawiera prawdziwy fakt, którego potrafisz bronić na 3 poziomy w głąb.'
      ],
      cliTitles: [
        'Arkusze STAR #1 i #2: Automatyzacja inwentaryzacji i żywa topologia (szablony do edycji)',
        'Arkusz STAR #3: Globalna wielodostawcowa / IOS-XE kampania aktualizacji (szablon)'
      ],
      expected:
        'Framework verification: edytowalne arkusze STAR #1–#3 porządkują dowody automatyzacji inwentarza, mapowania topologii i kampanii firmware z uczciwymi placeholderami metryk.',
      comparisonTable: {
        title: 'Kryteria samooceny historii STAR #1–#3',
        headers: ['Kryterium', 'Standard zaliczający', 'Natychmiastowa czerwona flaga'],
        rows: [
          ['**Osobiste autorstwo**', 'Wyraźnie mówi „Zaprojektowałem / napisałem / zweryfikowałem...”', 'Ogólnikowe „robiliśmy aktualizacje” bez własnego wkładu'],
          ['**Głębia ograniczeń**', 'Nazywa realne przeszkody (`offset=1`, `flash-3`, nieaktualny CDP)', 'Podręcznikowa historia bez żadnego problemu po drodze'],
          ['**Uczciwość metryk**', 'Prawdziwe zmierzone dane lub jawnie oznaczony model labowy', 'Podejrzanie okrągłe hasła („wyeliminowaliśmy 100% przestojów”)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Rekruter docieka: *„Co realnie poszło nie tak podczas kampanii firmware i co zmieniłeś później?”*',
          causes: ['Zbyt gładko brzmiące historie skłaniają rozmówcę do sprawdzenia prawdziwego doświadczenia awaryjnego.'],
          resolution: ['Podaj jedną prawdziwą lub modelową lekcję (np. mało pamięci flash na zapasowym członku stosu lub +10 min na ROMMON) i wskaż trwałą regułę pre-check, którą wdrożyłeś na stałe!']
        }
      ],
      interviewQA: [
        {
          q: 'Jakie 3 konkretne detale techniczne w historii STAR o automatyzacji inwentarza od razu przekonują rekrutera, że sam ją zbudowałeś?',
          a: 'Wspomnienie (1) uzgadniania stron z `/count` przeciw cichemu obcięciu `limit=500`, (2) dzielenia po przecinku seriali StackWise/SVL na fizyczne obudowy oraz (3) kwarantanny `Partial Collection Failure` zamiast kasowania w CMDB.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w części „Action” historii STAR warto podkreślić, czego CELOWO NIE zautomatyzowałeś?',
          a: 'Stwierdzenie „Celowo zablokowałem automatyczne usuwanie rekordów oraz bezobsługowe wypychanie zmian na produkcję za bramkami Preview i CAB” błyskawicznie dowodzi dojrzałości Principal.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zmieścić 2.5-minutową wypowiedź STAR po angielsku na poziomie B1–B2 bez gubienia wątku?',
          a: 'Stosuj krótkie aktywne zdania i 4 wyraźne drogowskazy: „The problem was...”, „My goal was...”, „Specifically, I built three things: first..., second..., third...” oraz „As a result...” z krótką pauzą między sekcjami.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak uczciwie podejść do wyniku, jeśli dokładna statystyka nie była mierzona w systemie biletowym poprzedniej firmy?',
          a: 'Podawaj uczciwe zakresy lub obserwowalne usprawnienia (np. „skróciłem ręczne pre-checki z pół dnia na zakład do minut w powtarzalnym skrypcie”) zamiast zmyślonych ułamków procenta w stylu „+93.7%”.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uzupełnij arkusze STAR #1–#3 własnymi/labowymi faktami ze stoperem (< 2 min 45 s)',
        objectives: ['Twój dziennik doświadczeń + ukończone pakiety `labs/catc-*`'],
        steps: [
          'Wpisz WYŁĄCZNIE prawdziwe liczby (lub oznacz wprost „In an offline Python lab...”) w arkuszach #1–#3.',
          'Nagraj i zmierz czas wypowiedzi poniżej 2 min 45 s, utrzymując Action > 60% całości.',
          'Przećwicz odpowiedzi na 2 pytania pogłębiające do każdej historii.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. catc-star-worksheets-multivendor-modernization-incident
  // =========================================================================
  regTopic(
    'cisco',
    'catc-star-worksheets-multivendor-modernization-incident',
    {
      title: 'Шаблони STAR для співбесід (Частина 2): мультивендорність, модернізація кампусів і складні P1-інциденти',
      designBrief:
        'Заповніть картки STAR #4–#6 щодо уніфікованої мультивендорної експлуатації (Catalyst Center + Aruba), модернізації обладнання та розвʼязання складних крос-доменних P1-інцидентів.',
      overview:
        'Ролі Senior і Principal вимагають лідерства понад налаштування одного вендора: обʼєднання **Cisco + HPE Aruba + NGFW**, поетапної **модернізації EoL-заліза** на діючих заводах без зриву змін та холоднокровного ведення **P1-містків** за логікою `Control Plane vs Data Plane vs Identity vs Telemetry`!',
      keyConcepts: [
        {
          term: 'Картка STAR #4: Єдина мультивендорна експлуатація',
          detail: 'Показує, як ви зняли розрізненість між `Cisco Catalyst + Aruba Wireless/Switching + Firewalls` через єдине іменування `CC-SSS-TYP`, канонічні JSON-схеми та спільну видимість моніторингу й ISE.'
        },
        {
          term: 'Картка STAR #5: Програма модернізації кампусу / цеху',
          detail: 'Розкриває заміну застарілих моделей (`C3750/3850/6800 -> C9300/9500`) на живих майданчиках: аудит портів/PoE, завчасний стейджинг PnP/шаблонів, двоплечі хвилі та жорсткий час відкату.'
        },
        {
          term: 'Картка STAR #6: Складний крос-рівневий P1-інцидент',
          detail: 'Ілюструє гіпотезну діагностику, коли Assurance зелений, а заводський сервіс стоїть (локалізація на кшталт ISE+VLAN+DHCP, асиметрії фаєрвола чи split-brain SVL без хаотичних перекладань провини!).'
        }
      ],
      architectureDetails: [
        'Сила системного підсумку в P1: завершуйте історію #6 пунктом **Системне запобігання** — який автоматичний pre-check чи перевірку в шаблоні ви додали після інциденту для решти 49 заводів!',
        'Обʼєктивність щодо вендорів: аргументуйте змішані рішення через бюджет, регіональну підтримку та ROI, а не особисту симпатію до бренду.',
        'Передумова та ризик: тримайте реальних замовників, імена сайтів, зовнішні/внутрішні IP та SLA повністю анонімізованими; користуйтеся тегами `Plant Alpha`, `10.240.x.x`.',
        'Самоперевірка: кожна історія має тримати ОДНУ головну проблему, пояснювати вибір «чому A, а не B» і закінчуватися постійним запобіжником.'
      ],
      cliTitles: [
        'Картки STAR #4–#6 (редаговані шаблони для мультивендорності, модернізації та P1-інцидентів)',
        'Шпаргалка крос-рівневого тріажу P1-містка та системного запобіжника'
      ],
      expected:
        'Framework verification: редаговані картки STAR #4–#6 структурують мультивендорну нормалізацію, модернізацію кампусів та ескалацію P1-інцидентів.',
      comparisonTable: {
        title: 'Ознаки зрілості інженера у STAR #4–#6',
        headers: ['Компетенція', 'Підхід мідла', 'Підхід Principal / Lead'],
        rows: [
          ['**Мультивендорність**', 'Вимагає негайно викинути іншого вендора', 'Нормалізує API, уніфікує іменування сайтів, безпечно узгоджує політики'],
          ['**Модернізація**', 'Думає лише про перенесення конфігурації', 'Рахує оптику/PoE/вольтаж, заморозки, тестує відкат і OOB'],
          ['**P1-інциденти**', 'Перезавантажує пристрої навмання', 'Системно ізолює Auth / DHCP / L2-L3 / Firewall + вшиває постійний тест']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час розбору Історії #6 інтервʼюер запитує: *«А що якби створення VLAN 140 не підняло DHCP миттєво — де був ваш поріг відкату?»*',
          causes: ['Пропуск конкретних часових контрольних точок (time-boxed checkpoints) під час P1-містка.'],
          resolution: ['Відповідайте рішуче: *«Кожен крок виправлення мав 5-хвилинний таймер перевірки; якби DHCP Offers не пішли по `show ip dhcp snooping statistics`, ми негайно повернули б порт із динамічного VLAN назад у базовий access VLAN за ранбуком».*']
        }
      ],
      interviewQA: [
        {
          q: 'Що робить STAR-історію про «Складний інцидент» видатною на рівні Principal, навіть якщо сам фікс зайняв 3 рядки CLI?',
          a: 'Інтервʼюери оцінюють дисципліноване відсіювання гіпотез (доведення успіху ISE -> перевірка DHCP/L2 VLAN -> відмова від сліпих ребутів) ТА постійний системний запобіжник, впроваджений після P1.',
          difficulty: 'Principal'
        },
        {
          q: 'Як проявити технічне лідерство на крос-командному дзвінку P1, де команди Firewall, Server та Network звинувачують одна одну?',
          a: 'Спирайтесь виключно на часові факти (`Client 360` + `show flow` + `show auth`), формулюйте гіпотези нейтрально («звірмо таблицю сесій на eth1/1») та фіксуйте чітких відповідальних із 5-хвилинним циклом.',
          difficulty: 'Senior'
        },
        {
          q: 'Які фізичні нюанси в історії модернізації (`C3850/4500 -> C9300/9500`) свідчать про справжній виробничий досвід?',
          a: 'Перевірка номіналу напруги живлення для UPOE+ БЖ, типів волокон і рівнів DOM (`OM1/OM3` проти `SMF OS2`), а також примх авто-узгодження 100M/1G зі старими ПЛК у цеху до ночі заміни.',
          difficulty: 'Principal'
        },
        {
          q: 'Як коротко й грамотно подати у STAR #4 досвід поєднання Cisco Catalyst Center та HPE Aruba Central?',
          a: 'Зробіть акцент на канонічній нормалізації (`serials[]`, спільний `site_code`), збереженні чистих меж автоматизації кожного контролера й зведенні потоків у спільну видимість NetBox і Splunk.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Заповнення STAR #4–#6 та привʼязка постійних запобіжних контролів',
        objectives: ['Оффлайн-кейси `labs/catc-*` та розбори `TSHOOT_SIM_SCENARIOS`'],
        steps: [
          'Заповніть картки #4–#6, замінивши `[PLACEHOLDERS]` реальним або чітко зазначеним лабораторним досвідом.',
          'Додайте конкретний профілактичний тест чи автоматичну перевірку в кінець Історії #6.',
          'Потренуйтеся плавно переходити до малювання схеми, коли вас просять деталізувати архітектуру.'
        ]
      }
    },
    {
      title: 'Arkusze STAR na rozmowy (Część 2): środowisko wielodostawcowe, modernizacje i złożone incydenty P1',
      designBrief:
        'Wypełnij arkusze STAR #4–#6 dotyczące zunifikowanych operacji wielodostawcowych (Catalyst Center + Aruba), modernizacji kampusowych oraz rozwiązywania wielowarstwowych incydentów P1.',
      overview:
        'Role Senior i Principal wymagają przywództwa ponad jednego producenta: spinania **Cisco + HPE Aruba + NGFW**, wieloetapowej **modernizacji sprzętu EoL** w działających fabrykach bez zrywania zmian oraz opanowanego prowadzenia **mostków incydentowych P1** według osi `Control Plane vs Data Plane vs Identity vs Telemetry`!',
      keyConcepts: [
        {
          term: 'Arkusz STAR #4: Zunifikowane operacje wielodostawcowe',
          detail: 'Pokazuje, jak zniosłeś silosy między `Cisco Catalyst + Aruba Wireless/Switching + Firewalls` poprzez wspólne nazewnictwo `CC-SSS-TYP`, kanoniczny JSON oraz spójną widoczność monitoringu i ISE.'
        },
        {
          term: 'Arkusz STAR #5: Program modernizacji kampusu / zakładu',
          detail: 'Obejmuje migrację starego sprzętu (`C3750/3850/6800 -> C9300/9500`) na żywych halach: mapowanie portów i PoE, wcześniejszy staging PnP/szablonów, fale dual-uplink i twarde progi wycofania.'
        },
        {
          term: 'Arkusz STAR #6: Złożony wielowarstwowy incydent P1',
          detail: 'Pokazuje zdyscyplinowaną eliminację hipotez, gdy Assurance świeci na zielono, lecz fabryka stoi (np. brak dynamicznego VLAN-u między ISE a DHCP, asymetria zapory czy split-brain SVL bez zrzucania winy!).'
        }
      ],
      architectureDetails: [
        'Siła bezosobowego podsumowania P1 (Post-Mortem): kończ historię #6 punktem **Zapobieganie systemowe** — jaką automatyczną kontrolę pre-check lub regułę szablonu wdrożyłeś na pozostałych 49 zakładach po awarii!',
        'Obiektywizm wobec dostawców: uzasadniaj mieszane wybory kosztem, zasięgiem regionalnym i ROI zamiast osobistych sympatii do marki.',
        'Warunek wstępny i ryzyko: utrzymuj nazwy klientów, lokalizacji, prawdziwe IP i SLA w pełni zanonimizowane; używaj ogólnych oznaczeń (`Plant Alpha`, `10.240.x.x`).',
        'Samokontrola: każda narracja STAR ma skupiać się na JEDNYM głównym problemie, tłumaczyć wybór „dlaczego A zamiast B” i zamykać się trwałą higieną zapobiegawczą.'
      ],
      cliTitles: [
        'Arkusze STAR #4–#6 (edytowalne szablony dla wielodostawowości, modernizacji i incydentów P1)',
        'Karta triażu wielowarstwowego mostka P1 i trwałego zabezpieczenia po incydencie'
      ],
      expected:
        'Framework verification: edytowalne arkusze STAR #4–#6 porządkują normalizację wielodostawową, modernizację kampusów oraz eskalacje krytycznych incydentów P1.',
      comparisonTable: {
        title: 'Rozróżnianie dojrzałości inżynierskiej w STAR #4–#6',
        headers: ['Kompetencja', 'Wzorzec mid-level', 'Wzorzec Principal / Lead'],
        rows: [
          ['**Środowisko wielodostawcowe**', 'Chce natychmiast wyrzucić drugiego dostawcę', 'Normalizuje API, ujednolica klucze lokalizacji, bezpiecznie koordynuje polityki'],
          ['**Modernizacja**', 'Myśli wyłącznie o skopiowaniu nowej konfiguracji', 'Audytuje optykę/PoE/zasilanie, okna zamrożeń, testy rollbacku i OOB'],
          ['**Incydenty P1**', 'Restartuje sprzęt na ślepo licząc na poprawę', 'Systematycznie izoluje Auth / DHCP / L2-L3 / Firewall + wdraża trwały test']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas drążenia Historii #6 rekruter pyta: *„A gdyby dodanie VLAN 140 nie naprawiło DHCP od razu — jaki był Twój próg rollbacku?”*',
          causes: ['Pominięcie jawnych punktów czasowych (time-boxed checkpoints) podczas zarządzania incydentem P1.'],
          resolution: ['Odpowiedz stanowczo: *„Każdy krok naprawczy miał 5-minutowy limit weryfikacji; gdyby DHCP Offers nie ruszyły w `show ip dhcp snooping statistics`, cofnąłbym dynamiczne nadpisanie VLAN do bazowego VLAN-u dostępowego według runbooka”.*']
        }
      ],
      interviewQA: [
        {
          q: 'Co sprawia, że historia STAR o „Złożonym incydencie” wyróżnia się na poziomie Principal, nawet jeśli finalna poprawka miała 3 linie CLI?',
          a: 'Rekruterzy cenią zdyscyplinowaną eliminację hipotez (potwierdzenie ISE -> izolacja DHCP/VLAN -> rezygnacja ze strzelania restartami) ORAZ trwały mechanizm zapobiegawczy wdrożony po incydencie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak pokazać przywództwo na wielozespołowym mostku P1, gdy działy Firewall, Server i Network obwiniają się wzajemnie?',
          a: 'Trzymaj się twardych faktów z sygnaturą czasu (`Client 360` + `show flow` + `show auth`), stawiaj neutralne hipotezy („sprawdźmy tablicę sesji na eth1/1”) i przypisuj krótkie 5-minutowe kroki właścicielom.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie detale warstwy fizycznej w historii modernizacji (`C3850/4500 -> C9300/9500`) świadczą o realnych bojach produkcyjnych?',
          a: 'Weryfikacja napięć zasilaczy UPOE+, typów włókien i poziomów optyki DOM (`OM1/OM3` vs `SMF OS2`) oraz negocjacji 100M/1G ze starszymi sterownikami PLC przed nocą przełączenia.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zwięźle streścić w STAR #4 zarządzanie hybrydowym środowiskiem Cisco Catalyst Center + HPE Aruba Central?',
          a: 'Podkreśl normalizację do wspólnego schematu (`serials[]`, spójne `site_code`), utrzymanie czystych granic automatyzacji obu kontrolerów oraz spójną widoczność w NetBox i Splunk.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uzupełnienie STAR #4–#6 i powiązanie z trwałymi kontrolami zapobiegawczymi',
        objectives: ['Przewodniki offline `labs/catc-*` oraz scenariusze `TSHOOT_SIM_SCENARIOS`'],
        steps: [
          'Uzupełnij arkusze #4–#6, zastępując `[PLACEHOLDERS]` wyłącznie prawdziwym lub jasno oznaczonym doświadczeniem labowym.',
          'Dopisz konkretny test zapobiegawczy lub regułę automatyzacji na koniec Historii #6.',
          'Przećwicz płynne przejście do rysowania architektury na tablicy przy pytaniach pogłębiających.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. catc-portfolio-github-anonymization-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'catc-portfolio-github-anonymization-architecture',
    {
      title: 'Інженерія публічного портфоліо: архітектура GitHub-репозиторію, чеклист анонімізації та шаблон README',
      designBrief:
        'Створюйте переконливі й етично бездоганні публічні GitHub-портфоліо з автоматизації мереж, вичищаючи імена хостів, IP, серійники, секрети й топології роботодавця через детерміновані синтетичні генератори.',
      overview:
        'Охайний тестований репозиторій на GitHub із **оффлайн-інструментами для Catalyst Center (`Pagination Validator`, `Logical-Physical Reconciler`, `SWIM Readiness Engine`, `Topology Graph Builder`)** багаторазово підвищує довіру на співбесідах! Проте публікація реальних корпоративних IP, назв заводів, серійників чи конфігів — це **порушення NDA та інцидент безпеки**. Використовуйте сувору синтетичну генерацію й програмну документацію.',
      keyConcepts: [
        {
          term: 'Чеклист нульового витоку (8 обовʼязкових точок очистки)',
          detail: 'Перед КОЖНИМ `git commit` вичищайте: **(1) Імена хостів** (`PL-S01-MFG-SW01`), **(2) Реальні IP** (лише RFC 5737 `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` або синтетичні `10.240.x.x`), **(3) Назви клієнтів/роботодавця**, **(4) Адреси заводів**, **(5) Реальні серійники**, **(6) Справжні топології/VLAN**, **(7) Секрети/токени/хеші**, **(8) Продакшн-конфіги/BGP ASN** (RFC 6996 `64512–65534`).'
        },
        {
          term: 'Структура програмного GitHub README (зрозуміла за 30 секунд)',
          detail: 'Кожен проєкт має чітко показувати: **(1) Постановку проблеми та бізнес-контекст**, **(2) Схему архітектури ASCII/Mermaid**, **(3) Ключові інженерні компроміси**, **(4) Було проти Стало**, **(5) Запуск оффлайн + `unittest`**, **(6) Явні обмеження та продакшн-застереження**.'
        },
        {
          term: 'Безпечні демонстраційні синтетичні проєкти',
          detail: 'Пакуйте stdlib-пакети як наші `labs/catc-*` із фіксованим PRNG-генератором фікстур (`50 сайтів`, `4 000 пристроїв`, інʼєкція збоїв), щоб будь-який ревʼюер клонував і за 2 секунди пройшов `python3 -m unittest`!'
        }
      ],
      architectureDetails: [
        'Небезпека історії Git: видалення витіклого пароля у коміті #2 залишає його відкритим НАЗАВЖДИ в коміті #1 (`git log -p`)! Заводьте репо чистим із першого коміту та ганяйте скан секретів (`gitleaks`/`grep`) до `git push`.',
        'Явний розділ **Production Limitations**: додавання пункту на кшталт «Перевірено оффлайн на моках; розраховано на схему 2.3.7.x /v1; потребує pre-prod пілота перед записом» миттєво викликає повагу Principal-інженерів.',
        'Передумова та ризик: ніколи не заливайте робочі каталоги з ноутбука (`~/.ssh`, `internal_hosts.csv`, `.tar` бекапи) у публічні репо; пишіть портфоліо в окремому чистому робочому просторі.',
        'Детермінована верифікація та аварійний відкат: додавайте `sample_input.json` і негативні тести на `null`/`429`/обрізані сторінки; якщо до пушу випадково потрапили чутливі дані у чернетковий коміт, виконайте локальний `git reset` та переперевірте історію до публікації або миттєво відкличте ключі, якщо вже опубліковано.'
      ],
      cliTitles: [
        'Зразковий шаблон GitHub README рівня Principal (безпечний для копіювання)',
        'Передпублікаційний чеклист гігієни GitHub та сканування секретів'
      ],
      expected:
        'Framework verification: шаблон публічного портфоліо вимагає синтетичні генератори RFC 5737, передкомітне сканування секретів/імен хостів та явний розділ обмежень.',
      comparisonTable: {
        title: 'Аматорський проти Senior/Principal публічного GitHub-портфоліо',
        headers: ['Критерій портфоліо', 'Слабкий непрофесійний репо', 'Репозиторій рівня Senior / Principal'],
        rows: [
          ['**Безпека / Конфіденційність**', 'Зашитий лаб-пароль чи реальний домен компанії у `git log`', '100% синтетика RFC 5737 / `os.environ` + явний дисклеймер'],
          ['**Тести й крайові кейси**', 'Лише щасливий шлях; падає на першому `null`', 'Автоматизовані негативні `unittest` (`401`, `429`, `null`, обрізаний `/count`)'],
          ['**Документація**', 'Порожній README («запустіть main.py»)', 'Діаграма архітектури, компроміси, Було/Стало, Limitations'],
          ['**Чесність метрик**', 'Вигадані захмарні відсотки бізнес-ROI', 'Чесні лабораторні метрики та розмежування `[PLACEHOLDER]`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'На технічній співбесіді при показі екрана інтервʼюер помічає реальний домен компанії або справжнє імʼя роутера в `sample_input.json`',
          causes: ['Поспішна ручна чистка виправила Python-код, але залишила сирий дамп контролера в теці `/examples` чи ранньому коміті.'],
          resolution: ['Генеруйте всі приклади JSON виключно чистим детермінованим Python-генератором (`generate_synthetic_fleet()`) замість ручного Find & Replace на продакшн-дампах!']
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо у README публічного GitHub-портфоліо спеціально додавати розділ «Limitations & Trade-offs»?',
          a: 'Сеньйорні ревʼюери одразу не вірять скриптам, що обіцяють досконалість; чесне окреслення меж («тестовано оффлайн на моках», «схема 2.3.7+», «dry-run за замовчуванням до CAB») свідчить про зрілу відповідальність.',
          difficulty: 'Senior'
        },
        {
          q: 'Як показати автоматизацію масштабу великого підприємства публічно, коли NDA суворо забороняє ділитися робочими файлами?',
          a: 'Створіть чисті тестовані утиліти на stdlib Python, що розвʼязують саме *інженерні патерни* (звірка пагінації, нормалізація стеків, SWIM pre-checks, фільтр подій) поверх **синтетичних генераторів** фікстур на 50 сайтів і 4 000 пристроїв без жодних корпоративних даних.',
          difficulty: 'Principal'
        },
        {
          q: 'Які 8 категорій чутливих даних ЗАВЖДИ мають бути вичищені чи синтезовані перед публікацією в публічному репозиторії?',
          a: 'Імена хостів, внутрішні плани IP, назви роботодавців/клієнтів, реальні адреси заводів, справжні серійні номери, приватні топології, секрети/токени/SNMP-рядки та реальні конфіги обладнання.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому генерація фікстур детермінованим скриптом Python набагато безпечніша за очищення реального експорту через Find & Replace?',
          a: 'Find & Replace регулярно пропускає вкладені поля JSON (`systemName`, SNMP contact, сертифікати чи IPv6), тоді як синтетичний генератор створює абсолютно стерильні дані з нуля.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Упаковка синтетичного портфоліо-репо з README, тестами та перевіркою нульового витоку',
        objectives: ['Будь-який із 15 оффлайн-пакетів у `labs/catc-*`'],
        steps: [
          'Перегляньте README та синтетичний `sample_input.json` у `labs/catc-logical-physical-reconciler/`.',
          'Переконайтеся у повній відсутності реальних IP, паролів та робочих ідентифікаторів.',
          'Запустіть `python3 -m unittest` для миттєвого оффлайн-підтвердження працездатності.'
        ]
      }
    },
    {
      title: 'Inżynieria publicznego portfolio: architektura repozytorium GitHub, checklista anonimizacji i szablon README',
      designBrief:
        'Twórz profesjonalne i etycznie bezpieczne publiczne portfolio automatyzacji na GitHubie, oczyszczając wszystkie nazwy hostów, adresy IP, numery seryjne, sekrety i topologie pracodawcy przez syntetyczne generatory.',
      overview:
        'Czyste, przetestowane repozytorium GitHub z **narzędziami offline dla Catalyst Center (`Pagination Validator`, `Logical-Physical Reconciler`, `SWIM Readiness Engine`, `Topology Graph Builder`)** zwielokrotnia wiarygodność na rozmowach! Natomiast publikacja prawdziwych firmowych IP, zakładów, seriali czy konfiguracji to **naruszenie NDA i incydent bezpieczeństwa**. Stosuj ścisłą syntetyzację i dokumentację klasy inżynierskiej.',
      keyConcepts: [
        {
          term: 'Checklista zero-wycieków (8 obowiązkowych obszarów czyszczenia)',
          detail: 'Przed KAŻDYM `git commit` usuń i zastąp: **(1) Nazwy hostów** (`PL-S01-MFG-SW01`), **(2) Prawdziwe IP** (tylko RFC 5737 `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` lub syntetyczne `10.240.x.x`), **(3) Nazwy firm/klientów**, **(4) Adresy zakładów**, **(5) Prawdziwe numery seryjne**, **(6) Prywatne diagramy/VLAN-y**, **(7) Hasła/tokeny/hashe**, **(8) Produkcyjne konfiguracje/ASN BGP** (RFC 6996 `64512–65534`).'
        },
        {
          term: 'Szablon README klasy softwarowej (zrozumiały w 30 sekund)',
          detail: 'Każde repozytorium musi jasno przedstawiać: **(1) Problem i kontekst biznesowy**, **(2) Diagram architektury ASCII/Mermaid**, **(3) Kluczowe decyzje i kompromisy**, **(4) Porównanie Przed vs Po**, **(5) Jak uruchomić offline + `unittest`**, **(6) Jawne ograniczenia i uwagi produkcyjne**.'
        },
        {
          term: 'Bezpieczne demonstracyjne projekty syntetyczne',
          detail: 'Pakuj samowystarczalne projekty w stdlib Pythona (jak nasze `labs/catc-*`) zasilane deterministycznym PRNG (`50 lokalizacji`, `4 000 urządzeń`, wstrzykiwane błędy), aby każdy rekruter uruchomił `python3 -m unittest` w 2 sekundy!'
        }
      ],
      architectureDetails: [
        'Zagrożenie w historii Git: usunięcie hasła czy firmowej konfiguracji w 2. commicie zostawia je na ZAWSZE czytelne w 1. commicie (`git log -p`)! Utrzymuj czystość od pierwszego commitu i uruchamiaj skany sekretów (`gitleaks`/`grep`) przed wypchnięciem.',
        'Jawna sekcja **Production Limitations**: wpisanie „Testowano offline na mockach; zakłada schemat 2.3.7.x /v1; wymaga pilotażu pre-prod przed zapisem” imponuje recenzentom znacznie bardziej niż udawanie bezbłędnej magii.',
        'Warunek wstępny i ryzyko: nigdy nie wrzucaj katalogów ze służbowego laptopa (`~/.ssh`, `internal_hosts.csv`, archiwa `.tar`) do publicznego repo; buduj portfolio w czystej, odizolowanej przestrzeni.',
        'Deterministyczna weryfikacja i wycofanie awaryjne: dołącz czysty `sample_input.json` oraz testy negatywne (`null`, `429`, ucięte strony); gdyby przed pushem poufne dane trafiły do roboczego commitu, wykonaj lokalny `git reset` przed publikacją lub natychmiast zrotuj klucze po wypchnięciu.'
      ],
      cliTitles: [
        'Profesjonalny szablon README publicznego portfolio (do bezpiecznej adaptacji)',
        'Checklista higieny przed publikacją na GitHubie i skanowanie sekretów'
      ],
      expected:
        'Framework verification: szablon publicznego portfolio wymusza syntetyczne generatory RFC 5737, skanowanie haseł i nazw hostów przed pushem oraz jawną sekcję ograniczeń.',
      comparisonTable: {
        title: 'Amatorskie vs seniorskie repozytorium portfolio na GitHubie',
        headers: ['Cecha portfolio', 'Słabe / nieprofesjonalne repo', 'Repozytorium Senior / Principal'],
        rows: [
          ['**Bezpieczeństwo / Prywatność**', 'Zahardkodowane hasło labowe lub domena firmy w `git log`', '100% syntetyka RFC 5737 / `os.environ` + jawne zastrzeżenie'],
          ['**Testy i przypadki skrajne**', 'Tylko prosta ścieżka; wywraca się na `null`', 'Automatyczne negatywne `unittest` (`401`, `429`, `null`, ucięty `/count`)'],
          ['**Dokumentacja**', 'Pusty README („uruchom python main.py”)', 'Diagram architektury, kompromisy, Przed/Po, Limitations'],
          ['**Uczciwość metryk**', 'Przesadzone zmyślone korzyści ROI', 'Rzetelne metryki labowe i jawne rozdzielenie `[PLACEHOLDER]`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas prezentacji ekranu na rozmowie rekruter zauważa prawdziwą nazwę routera lub domenę firmy w `sample_input.json`',
          causes: ['Pośpieszna anonimizacja poprawiła kod Pythona, zostawiając surowy zrzut z kontrolera w `/examples` lub w starszym commicie.'],
          resolution: ['Generuj wszystkie pliki przykładowe JSON wyłącznie przez czyste deterministyczne skrypty syntetyczne (`generate_synthetic_fleet()`) zamiast ręcznego Szukaj i Zamień na eksportach produkcyjnych!']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w README publicznego portfolio na GitHubie warto umieścić sekcję „Limitations & Trade-offs”?',
          a: 'Doświadczeni recenzenci od razu nie ufają skryptom obiecującym perfekcję; wskazanie znanych granic („testy na mockach offline”, „wymaga schematu 2.3.7+”, „domyślny dry-run przed CAB”) dowodzi realizmu i odpowiedzialności.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zaprezentować publicznie inżynierię automatyzacji na dużą skalę, gdy NDA zabrania wynoszenia czegokolwiek z pracy?',
          a: 'Zbuduj czyste, pokryte testami pakiety stdlib Pythona rozwiązujące same *wzorce* (kontrola paginacji, normalizacja stosów, pre-checki SWIM, deduplikacja zdarzeń) na **syntetycznych generatorach** dla 50 lokalizacji i 4 000 urządzeń bez żadnych danych firmowych.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie 8 kategorii danych wrażliwych ZAWSZE trzeba usunąć lub zsyntetyzować przed publikacją kodu sieciowego?',
          a: 'Nazwy hostów, rzeczywiste plany IP, nazwy pracodawców/klientów, fizyczne adresy zakładów, prawdziwe numery seryjne, prywatne diagramy topologii, poświadczenia/tokeny/SNMP oraz produkcyjne konfiguracje.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego generowanie fikstur deterministycznym seedem Pythona jest bezpieczniejsze niż czyszczenie eksportów przez Szukaj i Zamień?',
          a: 'Szukaj i Zamień często pomija zagnieżdżone pola JSON (`systemName`, ciągi kontaktowe SNMP, CN certyfikatów czy IPv6), podczas gdy generator syntetyczny tworzy sterylne dane od zera.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przygotowanie syntetycznego repozytorium portfolio z README, testami i skanem zero-wycieków',
        objectives: ['Dowolny z 15 pakietów offline w `labs/catc-*`'],
        steps: [
          'Przejrzyj README i syntetyczny `sample_input.json` w `labs/catc-logical-physical-reconciler/`.',
          'Potwierdź brak prawdziwych IP, poświadczeń i identyfikatorów pracodawcy we wszystkich plikach.',
          'Uruchom `python3 -m unittest`, weryfikując natychmiastowe powtarzalne wykonanie offline.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. catc-portfolio-cv-bullets-presentation-defense
  // =========================================================================
  regTopic(
    'cisco',
    'catc-portfolio-cv-bullets-presentation-defense',
    {
      title: 'Презентація портфоліо та чесні формулювання досягнень у CV (із плейсхолдерами метрик)',
      designBrief:
        'Побудуйте стислу 10-хвилинну технічну презентацію (`Problem -> Architecture -> Demo -> Trade-Offs -> Next Steps`) та переконливі пункти CV на основі реального досвіду й підтверджених артефактів.',
      overview:
        'Ваше CV відкриває двері, а впевнена **10-хвилинна презентація архітектури** закриває офер рівня Senior/Principal! Сильне CV відкидає пасивні описи посад (*«Відповідав за підтримку світчів»*) на користь формули **Дія + Платформа + Масштаб + Інженерний контроль + Чесний результат** — із прозорими плейсхолдерами та суворим розмежуванням продакшену й навчальних репозиторіїв.',
      keyConcepts: [
        {
          term: 'Формула верифікованого пункту CV (`Action + System + Scale + Control + Verified Outcome`)',
          detail: 'Чітко розмежовуйте **Реальний продакшн-досвід** (Catalyst 9000, SVL, Catalyst Center, ISE, Aruba, автоматизація на Python) та **Публічні open-source лаби** (*«Розробив open-source пакет Python stdlib із Х оффлайн-тестів для пагінації 4 000 пристроїв та SWIM pre-checks»*).'
        },
        {
          term: 'Структура 5-слайдової технічної розповіді (10 хвилин)',
          detail: 'Слайд 1: Операційний біль і ризик (`~2 хв`). Слайд 2: Архітектура та власність SSOT (`~2 хв`). Слайд 3: Інженерні компроміси й крайові випадки (`~3 хв`: пагінація, серійники стеку, відкат). Слайд 4: Оффлайн-тести й ворота CI (`~2 хв`). Слайд 5: Обмеження й наступні кроки (`~1 хв`).'
        },
        {
          term: 'Впевнена відповідь на «Розкажіть про помилку або обмеження»',
          detail: 'На рівні Principal надзвичайно цінується інтелектуальна чесність: спокійне визнання («У першій версії ми не перевіряли `flash-3:` на підлеглих членах стеку, поки тестування це не виявило») будує максимальну довіру.'
        }
      ],
      architectureDetails: [
        'Адаптуйте глибину на ходу: якщо поруч зі Staff-інженерами сидить керівник напрямку, почніть Слайд 1 простою бізнес-мовою і запропонуйте технічні деталі на Слайді 3 без перевантаження JSON-ключами.',
        'Передумова та контроль: перед відправкою резюме перевірте КОЖЕН рядок у CV — ви мусите вільно розкрити CLI-команди, API-ендпоінти й сценарії збоїв за кожним заявленим словом!',
        'Самоперевірка: потренуйте 10-хвилинну доповідь за будь-яким із 5 архітектурних капстоунів (`PROJECT 1–5` у `#/academy/projects`), контролюючи таймінг і стійкість до каверзних питань.'
      ],
      cliTitles: [
        'Шаблони верифікованих досягнень для CV (обовʼязково замініть [PLACEHOLDERS] чесною правдою!)',
        'План 10-хвилинної презентації архітектурного портфоліо на співбесіді'
      ],
      expected:
        'Framework verification: формула CV (`Action + Platform + Scale + Control + Verified Outcome`) чітко розмежовує реальні виробничі досягнення та синтетичні демонстрації на GitHub.',
      comparisonTable: {
        title: 'Аудит формулювань CV: пасивний перелік обовʼязків проти сильного результату',
        headers: ['Слабке формулювання обовʼязків', 'Чесна заміна орієнтована на результат (шаблон із плейсхолдерами)'],
        rows: [
          ['«Керував комутаторами Cisco та DNA Center.»', '«Забезпечував експлуатацію та оновлення ~[N] комутаторів Catalyst 9200/9300/9500 і ядер SVL із використанням Catalyst Center та Python API.»'],
          ['«Писав скрипти Python для мережі.»', '«Розробив REST API автоматизацію на Python для звірки багатомодульних стеків і перед-перевірок, покриту оффлайн негативними тестами.»'],
          ['«Оновлював мережеве обладнання вночі.»', '«Планував і проводив поетапні мультисайтові оновлення IOS-XE з раннім стейджингом, контролем `2.5x` flash та перевіреним OOB-відкатом.»']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сильний інженер-практик отримує відмову ще на етапі скринінгу CV на позиції «Senior Automation & Security»',
          causes: ['У резюме перелічено сухі абревіатури без поєднання масштабу (`~50 сайтів`), автоматизації REST Python, контексту безпеки/ISE та безпечного керування змінами.'],
          resolution: ['Перебудуйте саммарі та буліти за формулою `Action + Platform + Scale + Control/Safety + Чесний результат` із посиланням на чисті протестовані синтетичні репозиторії GitHub!']
        }
      ],
      interviewQA: [
        {
          q: 'Як чесно презентувати власний пет-проєкт з автоматизації на співбесіді, не видаючи його за продакшн-код роботодавця?',
          a: 'Скажіть прямо: «Щоб суворо зберегти конфіденційність інфраструктури роботодавця, я створив цей відкритий Python-демонстратор на детермінованих синтетичних фікстурах на 50 сайтів / 4 000 пристроїв, які відтворюють реальні виклики пагінації, стеків і SWIM». Керівники високо цінують повагу до NDA в поєднанні з робочим кодом.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому формулювання «Responsible for...» шкодять резюме Senior Network Engineer?',
          a: '«Responsible for...» копіює посадову інструкцію, але не показує, що саме *ви* спроєктували, автоматизували, захистили чи виправили під реальним тиском експлуатації.',
          difficulty: 'Senior'
        },
        {
          q: 'Який саме слайд 10-хвилинної архітектурної презентації має найбільшу вагу в очах Staff/Principal інтервʼюерів?',
          a: 'Слайд **Інженерних рішень, крайових випадків і відкату** (`Слайд 3`): пояснення, *чому* ви розділили Distribution і Activation, поставили в карантин `Partial Collection Failure` чи заблокували небезпечні авто-видалення, доводить досвід краще за гарні квадратики.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка сильна технічна відповідь спрацює на питання панелі: «Що б ви покращили далі у своєму пакеті автоматизації Catalyst Center?»',
          a: 'Назвіть конкретні реалістичні наступні кроки: інтеграцію диференційних воріт OSPF/BGP pyATS до і після SWIM у CI/CD, кореляцію «батько-дитина» у ChatOps або єдину нормалізацію OAuth2 телеметрії Aruba Central поруч із Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Чернетка 10-хвилинної доповіді та аудит чесних пунктів CV',
        objectives: ['Ваш перелік перевіреного досвіду + будь-який завершений Capstone (`ARCH #20–#24`)'],
        steps: [
          'Складіть 4 лаконічні буліти CV із правдивим заповненням `[PLACEHOLDERS]` (відділивши продакшн від публічних синтетичних демонстрацій).',
          'Проведіть таймовану 10-хвилинну презентацію будь-якого з 5 архітектурних капстоунів.',
          'Переконайтеся у повній відсутності конфіденційних назв, IP або секретів у публічних чернетках.'
        ]
      }
    },
    {
      title: 'Prezentacja portfolio oraz weryfikowalne osiągnięcia w CV (z uczciwymi placeholderami metryk)',
      designBrief:
        'Przygotuj zwięzłą 10-minutową prezentację techniczną (`Problem -> Architecture -> Demo -> Trade-Offs -> Next Steps`) i rzetelne punkty CV oparte na faktach oraz zweryfikowanych artefaktach.',
      overview:
        'CV otwiera drzwi, a konkretna **10-minutowa prezentacja architektury** domyka oferty Senior/Principal! Mocne CV rezygnuje z biernych opisów obowiązków (*„Odpowiedzialny za utrzymanie switchy”*) na rzecz formuły **Akcja + Platforma + Skala + Kontrola inżynierska + Uczciwy wynik** — z czytelnymi placeholderami oraz wyraźnym rozdzieleniem pracy produkcyjnej od projektów na GitHubie.',
      keyConcepts: [
        {
          term: 'Formuła weryfikowalnego punktu CV (`Action + System + Scale + Control + Verified Outcome`)',
          detail: 'Wyraźnie oddzielaj **Doświadczenie produkcyjne** (Catalyst 9000, SVL, Catalyst Center, ISE, Aruba, automatyzacja Python) od **Publicznych labów open-source** (*„Stworzyłem otwarty pakiet Python stdlib z X testami offline modelujący paginację 4 000 urządzeń i kontrole pre-check SWIM”*).'
        },
        {
          term: 'Struktura 5-slajdowej prezentacji technicznej (10 minut)',
          detail: 'Slajd 1: Ból operacyjny i ryzyko (`~2 min`). Slajd 2: Architektura i własność SSOT (`~2 min`). Slajd 3: Kluczowe kompromisy i przypadki brzegowe (`~3 min`: paginacja, seriale stosu, rollback). Slajd 4: Testy offline i bramki CI (`~2 min`). Slajd 5: Ograniczenia i dalsze kroki (`~1 min`).'
        },
        {
          term: 'Pewne podejście do „Opowiedz o błędzie lub ograniczeniu”',
          detail: 'Na poziomie Principal ogromne zaufanie buduje szczerość intelektualna: spokojne przyznanie („Pierwsza wersja nie sprawdzała `flash-3:` na podrzędnych członkach stosu, dopóki testy tego nie wykazały”) pokazuje realizm.'
        }
      ],
      architectureDetails: [
        'Dopasowuj poziom szczegółu na bieżąco: gdy obok inżynierów Staff siedzi dyrektor IT, przedstaw Slajd 1 językiem ryzyka biznesowego, a szczegóły JSON omów na Slajdzie 3.',
        'Warunek wstępny i kontrola: zweryfikuj KAŻDY punkt swojego CV przed wysłaniem — musisz swobodnie obronić komendy CLI, endpointy API i obsługę błędów stojącą za każdym wpisanym słowem!',
        'Samokontrola: przećwicz ze stoperem 10-minutowe przejście przez dowolny z 5 projektów Capstone (`ARCH #20–#24` w `#/academy/projects`), pilnując czasu i pytań uzupełniających.'
      ],
      cliTitles: [
        'Szablony weryfikowalnych punktów CV (zastąp [PLACEHOLDERS] wyłącznie prawdziwymi faktami!)',
        'Plan 10-minutowej prezentacji portfolio na rozmowie technicznej'
      ],
      expected:
        'Framework verification: formuła punktów CV (`Action + Platform + Scale + Control + Verified Outcome`) rozdziela faktyczne osiągnięcia zawodowe od syntetycznych repozytoriów na GitHubie.',
      comparisonTable: {
        title: 'Audyt sformułowań CV: lista obowiązków vs konkretny wpływ inżynierski',
        headers: ['Słabe ujęcie obowiązków', 'Uczciwy zamiennik nastawiony na rezultat (wzorzec placeholderów)'],
        rows: [
          ['„Zarządzałem switchami Cisco i DNA Center.”', '„Prowadziłem operacje i aktualizacje ~[N] przełączników Catalyst 9200/9300/9500 i rdzeni SVL z użyciem Catalyst Center oraz Python API.”'],
          ['„Pisałem skrypty Pythona dla sieci.”', '„Zbudowałem automatyzację REST API w Pythonie uzgadniającą wieloczłonowe stosy i pre-checki, przetestowaną offline negatywnymi testami jednostkowymi.”'],
          ['„Aktualizowałem urządzenia w nocy.”', '„Planowałem i realizowałem falowe aktualizacje IOS-XE z wczesnym stagingiem, kontrolą `2.5x` flash i sprawdzonym odzyskiwaniem OOB.”']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Silny inżynier praktyk odpada już na etapie selekcji CV dla ofert „Senior Automation & Security”',
          causes: ['CV wymieniało jedynie skróty technologii bez połączenia skali (`~50 lokalizacji`), automatyzacji REST Python, bezpieczeństwa/ISE oraz kontroli ryzyka zmian.'],
          resolution: ['Przebuduj podsumowanie i punkty według wzoru `Action + Platform + Scale + Control/Safety + Uczciwy wynik`, dodając linki do czystych przetestowanych repozytoriów GitHub!']
        }
      ],
      interviewQA: [
        {
          q: 'Jak uczciwie zaprezentować własny projekt automatyzacji na rozmowie, nie udając że pochodzi z produkcji pracodawcy?',
          a: 'Powiedz wprost: „Aby ściśle chronić poufność środowiska obecnego pracodawcy, przygotowałem ten otwarty projekt w Pythonie z deterministycznymi fiksturami dla 50 lokalizacji / 4 000 urządzeń, modelującymi dokładnie te same problemy paginacji, stosów i pre-checków SWIM”. Menedżerowie ogromnie szanują ochronę NDA popartą działającym kodem.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego sformułowania „Responsible for...” szkodzą w CV Senior Network Engineera?',
          a: '„Responsible for...” brzmi jak opis stanowiska z ogłoszenia, nie dowodząc co konkretnie *Ty* zbudowałeś, zautomatyzowałeś, zabezpieczyłeś lub naprawiłeś pod presją produkcji.',
          difficulty: 'Senior'
        },
        {
          q: 'Który pojedynczy slajd w 10-minutowej prezentacji ma największą wagę dla rekruterów Staff/Principal?',
          a: 'Slajd **Decyzje inżynierskie, przypadki brzegowe i wycofanie** (`Slajd 3`): wyjaśnienie, *dlaczego* oddzielono Distribution od Activation, objęto `Partial Collection Failure` kwarantanną lub zablokowano ślepe kasowanie, świadczy o dojrzałości lepiej niż ładne schematy.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka odpowiedź techniczna świetnie brzmi na pytanie panelu: „Co ulepszyłbyś w kolejnym kroku w swojej automatyzacji Catalyst Center?”',
          a: 'Wskaż konkretne, realistyczne kroki: automatyczne bramki różnicowe OSPF/BGP w pyATS przed i po SWIM w CI/CD, korelację nadrzędny-podrzędny w ChatOps czy wspólną normalizację telemetrii OAuth2 Aruba Central obok Catalyst Center.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przygotowanie 10-minutowej prezentacji i audyt uczciwych punktów CV',
        objectives: ['Twoja zweryfikowana lista doświadczeń + dowolny ukończony Capstone (`ARCH #20–#24`)'],
        steps: [
          'Zredaguj 4 zwięzłe punkty CV wypełniając `[PLACEHOLDERS]` prawdą (odróżniając produkcję od syntetycznych pokazów publicznych).',
          'Przeprowadź prezentację na czas (10 minut) wybranego z 5 projektów Capstone.',
          'Sprawdź brak jakichkolwiek poufnych nazw, IP czy sekretów w wersjach publicznych.'
        ]
      }
    }
  );
})();
