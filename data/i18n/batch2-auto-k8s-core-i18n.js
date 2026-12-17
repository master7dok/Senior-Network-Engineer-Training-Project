// Localized Batch 2 additions across automation (12), cloud-native (6), and core-engineering (5)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, config stanzas, YAML/JSON/HCL/Python snippets, protocol names, and industry acronyms remain strictly in English.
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

  for (const vendorId of ['automation', 'cloud-native', 'core-engineering']) {
    ensureVendor('uk', vendorId);
    ensureVendor('pl', vendorId);
  }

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

  // =========================================================================
  // CATEGORIES (3)
  // =========================================================================
  regCat(
    'automation',
    'python-iac-testing-pipelines',
    {
      name: 'Автоматизація Python, IaC і валідація цифровим двійником',
      summary: 'Асинхронний паралелізм Python/Scrapli, детермінований парсинг TextFSM/TTP/Genie, ідемпотентність Nornir/NAPALM, модулі Ansible Resource Modules, керування станом Terraform/OpenTofu, узгодження NetBox GraphQL та ворота перевірки Batfish/pyATS.'
    },
    {
      name: 'Automatyzacja Python, IaC i walidacja cyfrowym bliźniakiem',
      summary: 'Asynchroniczna współbieżność Python/Scrapli, deterministyczne parsowanie TextFSM/TTP/Genie, idempotentność Nornir/NAPALM, moduły Ansible Resource Modules, zarządzanie stanem Terraform/OpenTofu, uzgadnianie NetBox GraphQL oraz bramki walidacyjne Batfish/pyATS.'
    }
  );

  regCat(
    'automation',
    'observability-gitops-lifecycle',
    {
      name: 'GitOps CI/CD, потокова телеметрія, секрети та SWIM',
      summary: 'Промислові конвеєри Network GitOps CI/CD, потокова телеметрія OpenConfig gNMI у Prometheus, безсекретна автентифікація Vault/OIDC RBAC та автоматизована оркестрація оновлень ПЗ SWIM для мультивендорних мереж.'
    },
    {
      name: 'GitOps CI/CD, telemetria strumieniowa, sekrety i SWIM',
      summary: 'Produkcyjne potoki Network GitOps CI/CD, strumieniowa telemetria OpenConfig gNMI do Prometheus, bezhasłowe uwierzytelnianie Vault/OIDC RBAC oraz zautomatyzowana orkiestracja aktualizacji firmware SWIM dla sieci wielodostawcowych.'
    }
  );

  regCat(
    'core-engineering',
    'enterprise-architecture-design',
    {
      name: 'Корпоративна мережева архітектура, DDI, QoS та інженерія змін',
      summary: 'Архітектурні шаблони рівня Principal: порівняння фабрик Campus і Data Center, гібридний мультитранспортний WAN, відмовостійкий корпоративний DDI (DNS/DHCP/IPAM), наскрізні межі довіри QoS для мікросплесків голосу/Teams та інженерія вікон обслуговування без сюрпризів.'
    },
    {
      name: 'Korporacyjna architektura sieci, DDI, QoS i inżynieria zmian',
      summary: 'Wzorce architektoniczne poziomu Principal: porównanie sieci Campus i Data Center, hybrydowy wielotransportowy WAN, niezawodne usługi DDI (DNS/DHCP/IPAM), końcowe granice zaufania QoS dla mikrowybuchów głosu/Teams oraz inżynieria bezawaryjnych okien serwisowych.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (8)
  // =========================================================================
  regSub(
    'automation',
    'python-parsing-orchestration',
    {
      name: 'Асинхронний Python, детермінований парсинг і Nornir/Ansible IaC',
      summary: 'Стійкість високонавантаженого транспорту AsyncScrapli, структурований парсинг TextFSM/TTP/Genie, ідемпотентність Nornir 3 із Jinja2/NAPALM та безпека check-mode у модулях Ansible Resource Modules.'
    },
    {
      name: 'Asynchroniczny Python, deterministyczne parsowanie i Nornir/Ansible IaC',
      summary: 'Odporność wysokowspółbieżnego transportu AsyncScrapli, strukturalne parsowanie TextFSM/TTP/Genie, idempotentność Nornir 3 z Jinja2/NAPALM oraz bezpieczeństwo trybu check w modułach Ansible Resource Modules.'
    }
  );

  regSub(
    'automation',
    'state-sot-digital-twin',
    {
      name: 'Стан Terraform, узгодження NetBox та ворота Batfish/pyATS',
      summary: 'Блокування віддаленого стану й рефакторинг moved/import, узгодження NetBox GraphQL через HMAC-вебхуки, передзмінні матриці досяжності Batfish і післязмінні перевірки pyATS/Suzieq.'
    },
    {
      name: 'Stan Terraform, uzgadnianie NetBox i bramki Batfish/pyATS',
      summary: 'Blokowanie zdalnego stanu i refaktoryzacja moved/import, uzgadnianie NetBox GraphQL przez webhooki HMAC, przedzmianowe macierze osiągalności Batfish oraz pozmianowe testy pyATS/Suzieq.'
    }
  );

  regSub(
    'automation',
    'gitops-telemetry-secrets-swim',
    {
      name: 'Network GitOps, телеметрія gNMI, безсекретний Vault/OIDC та SWIM',
      summary: 'Наскрізні конвеєри GitHub/GitLab CI/CD, телеметрія gNMI ON_CHANGE/SAMPLE, безсекретна автентифікація HashiCorp Vault OIDC JWT та мультивендорна оркестрація прошивок SWIM.'
    },
    {
      name: 'Network GitOps, telemetria gNMI, bezhasłowy Vault/OIDC i SWIM',
      summary: 'Kompleksowe potoki GitHub/GitLab CI/CD, telemetria gNMI ON_CHANGE/SAMPLE, bezhasłowe uwierzytelnianie HashiCorp Vault OIDC JWT oraz wielodostawcowa orkiestracja firmware SWIM.'
    }
  );

  regSub(
    'cloud-native',
    'k8s-policy-gateway-multicluster',
    {
      name: 'Zero-Trust NetworkPolicy, ClusterMesh і Gateway API',
      summary: 'Семантика default-deny NetworkPolicy із нульовою довірою, мультикластерні Global Services і синхронізація ідентичностей Cilium ClusterMesh, а також TLS termination/passthrough, канарейкове керування трафіком та ExternalDNS у Gateway API.'
    },
    {
      name: 'Zero-Trust NetworkPolicy, ClusterMesh i Gateway API',
      summary: 'Semantyka default-deny NetworkPolicy w modelu zero-trust, wieloklastrowe Global Services i synchronizacja tożsamości Cilium ClusterMesh oraz TLS termination/passthrough, podział kanarkowy i ExternalDNS w Gateway API.'
    }
  );

  regSub(
    'cloud-native',
    'k8s-ebpf-sriov-telco',
    {
      name: 'Рантайм-безпека eBPF (Tetragon) та площини даних Multus / SR-IOV',
      summary: 'Трасування рівня ядра та синхронне блокування сокетів/процесів у Cilium Tetragon і детермінована низьколатентна мережа Pod із Multus та SR-IOV / DPDK.'
    },
    {
      name: 'Bezpieczeństwo runtime eBPF (Tetragon) i płaszczyzny danych Multus / SR-IOV',
      summary: 'Śledzenie zdarzeń jądra i synchroniczne egzekwowanie polityk gniazd/procesów w Cilium Tetragon oraz deterministyczne sieciowanie Podów o niskim opóźnieniu z Multus i SR-IOV / DPDK.'
    }
  );

  regSub(
    'cloud-native',
    'sre-chaos-capacity-engineering',
    {
      name: 'Network Chaos GameDays та моделювання хвостових затримок ємності',
      summary: 'Гіпотезо-орієнтовані Chaos GameDays, плавне дренування з’єднань Pod/LB і математика запасу ємності N-1 у теорії черг для запобігання деградації tail-latency.'
    },
    {
      name: 'Network Chaos GameDays i modelowanie pojemności opóźnień ogonowych',
      summary: 'Oparte na hipotezach ćwiczenia Chaos GameDays, płynne drenowanie połączeń Pod/LB oraz matematyka zapasu pojemności N-1 zapobiegająca załamaniu opóźnień ogonowych.'
    }
  );

  regSub(
    'core-engineering',
    'campus-wan-ddi-architecture',
    {
      name: 'Архітектура Campus, гібридного WAN і корпоративного DDI',
      summary: 'L3 Routed Access проти EVPN Campus, диверсифікація гібридного WAN (Dark Fiber/MPLS/SD-WAN/Cloud) та відмовостійкий Anycast DNS + Active-Active DHCP + IPAM із вирівнюванням за півбайтами.'
    },
    {
      name: 'Architektura Campus, hybrydowego WAN i korporacyjnego DDI',
      summary: 'L3 Routed Access vs EVPN Campus, dywersyfikacja hybrydowego WAN (Dark Fiber/MPLS/SD-WAN/Cloud) oraz odporny Anycast DNS + Active-Active DHCP + IPAM z wyrównaniem półbajtowym.'
    }
  );

  regSub(
    'core-engineering',
    'qos-change-window-reliability',
    {
      name: 'Наскрізний QoS та інженерія вікон обслуговування',
      summary: 'Межі доступу з нульовою довірою до DSCP, ієрархічні шейпери WAN для мікросплесків VoIP/Teams та бюджетування часу змін із жорсткими точками зупинки (Stop Gates).'
    },
    {
      name: 'End-to-End QoS i inżynieria okien serwisowych',
      summary: 'Brzegowe granice zaufania DSCP zero-trust, hierarchiczne shapery WAN dla mikrowybuchów VoIP/Teams oraz budżetowanie czasu zmian z twardymi bramkami zatrzymania (Stop Gates).'
    }
  );

  // =========================================================================
  // TOPIC 1: automation / auto-python-async-scrapli-retry
  // =========================================================================
  regTopic(
    'automation',
    'auto-python-async-scrapli-retry',
    {
      title: 'Продуктивний паралелізм Python asyncio + scrapli: семафори, експоненційний backoff і таймаути',
      designBrief: 'Обмежуйте асинхронний паралелізм SSH/NETCONF через asyncio.Semaphore, відокремлюйте транзиентні таймаути для повторів від термінальних помилок автентифікації, задавайте жорсткі дедлайни на хост і гарантуйте закриття сесій через async context managers.',
      overview: 'Наївні синхронні цикли SSH працюють годинами на парку з 1000+ пристроїв, тоді як необмежені сплески `asyncio.gather()` вичерпують локальні файлові дескриптори, забивають пули `line vty` на комутаторах і спричиняють блокування облікових записів у TACACS+/RADIUS. Інженери рівня Principal проєктують колектори `AsyncScrapli` з керуванням допуском через `asyncio.Semaphore`, експоненційним backoff із повним джиттером (Full-Jitter) виключно для транзиентних транспортних збоїв, явними таймаутами сокета/транспорту/операцій та детермінованим закриттям сесій через `async with`.',
      keyConcepts: [
        {
          term: 'Обмежений паралелізм через asyncio.Semaphore',
          detail: 'Одночасний запуск 800 рукостискань `AsyncScrapli` викликає пікове навантаження на CPU, обриви `ssh_exchange_identification` і дроселювання AAA. Обгортання кожної задачі в `async with sem:` (зазвичай `20–50` паралельних сесій на раннер із групуванням за майданчиком) зберігає високу швидкість і захищає дескриптори джамп-хоста (`ulimit -n`) та демони TACACS+.'
        },
        {
          term: 'Класифікація транзиентних і термінальних винятків',
          detail: 'Ніколи не повторюйте наосліп будь-який виняток! Повтор `ScrapliAuthenticationFailed` по 4 рази на 50 пристроях миттєво блокує сервісний акаунт в Active Directory / ISE / ClearPass через захист від підбору пароля. Повторюйте ЛИШЕ транзиентні збої транспорту (`ScrapliTimeout`, `asyncio.TimeoutError`, `ConnectionResetError`) і негайно зупиняйтеся при помилці автентифікації чи авторизації.'
        },
        {
          term: 'Експоненційний backoff із повним джиттером (Full-Jitter)',
          detail: 'Синхронізовані повтори (`sleep(2)`, `sleep(4)`) створюють ефект «громового стада» (thundering herd) проти сервера TACACS+ або WAN-каналу під час відновлення. Повний джиттер (`random.uniform(0, min(cap, base * 2 ** attempt))`) рівномірно розносить повторні спроби по вікну очікування зі строго обмеженою верхньою межею.'
        },
        {
          term: 'Багаторівневі таймаути Scrapli та гігієна event loop',
          detail: 'Розділяйте `timeout_socket` (встановлення TCP SYN, напр. 10 с), `timeout_transport` (рукостискання SSH/asyncssh, напр. 15 с) і `timeout_ops` (очікування запрошення CLI, напр. 30 с), обмежуючи все зовнішнім дедлайном `asyncio.wait_for`. Ніколи не викликайте блокуючі `time.sleep()` або синхронний `requests.get()` усередині корутини `async def` — застосовуйте `asyncio.sleep()` і `httpx.AsyncClient`, щоб не зупиняти event loop.'
        }
      ],
      architectureDetails: [
        'Вибір транспортного рівня (`asyncssh` проти `system`): `AsyncScrapli` найкраще працює з `transport="asyncssh"` (чистий асинхронний ввід/вивід на Python без породження підпроцесів на кожен пристрій). Для застарілих шифрів на старих комутаторах, де `asyncssh` не узгоджує KEX, налаштуйте явні `transport_options={"asyncssh": {...}}` або ізольовані конфігурації джамп-хоста замість послаблення глобальної криптополітики.',
        'Структурована агрегація результатів без тихих пропусків: використання `asyncio.TaskGroup` (Python 3.11+) або `asyncio.gather(..., return_exceptions=True)` повинно фіксувати результат кожного хоста у явному журналі статусів (`OK`, `AUTH_FAILED`, `TIMEOUT`, `PARSE_ERROR`). Випадіння збійних хостів із вихідних таблиць створює приховані сліпі зони в інвентаризації.',
        'Передумови та попередження про операційний ризик: перед підвищенням асинхронного паралелізму понад 25 пристроїв у корпоративному парку перевірте максимальну пропускну здатність автентифікацій TACACS+/RADIUS, ліміти `line vty 0 15` / `ip ssh maxstartups` на комутаторах і переконайтеся, що `ulimit -n` на раннері становить щонайменше `4096`. Повторення помилок автентифікації або витік незакритих з’єднань після скасування вичерпає VTY-сесії та заблокує чергових інженерів під час аварії.',
        'Детермінований відкат та безпечне переривання: трактуйте телеметричні опитування лише для читання як операції без побічних ефектів, але впроваджуйте глобальний `auth_circuit_breaker` (`asyncio.Event`), який миттєво зупиняє запуск нових задач, якщо >= 3 пристрої поспіль повертають збій автентифікації (ознака простроченого секрету Vault/TACACS). Завжди відкривайте драйвер через `async with AsyncNetworkDriver(...) as conn:`, щоб `asyncio.CancelledError` чисто закривав SSH-канал.'
      ],
      cliTitles: [
        'Обмежений колектор AsyncScrapli із Full-Jitter Backoff і запобіжником Auth Circuit Breaker',
        'Офлайн-юніт-тест семафора та запобіжника (pytest / Python 3.11+)'
      ],
      expected: 'Simulated evidence (offline lab model): `verify_semaphore_bound()` виконує 40 паралельних корутин через `asyncio.Semaphore(5)` і звітує `Verified 40 tasks completed with max concurrent sessions=5`; коли на хості #1 імітується `ScrapliAuthenticationFailed`, `auth_trip.set()` чисто перериває решту задач у черзі зі статусом `ABORTED_AUTH_CIRCUIT_OPEN`, не перевантажуючи TACACS+.',
      comparisonTable: {
        title: 'Порівняння моделей паралелізму Python SSH',
        headers: ['Шаблон', 'Механізм паралелізму', 'Типовий час для 500 пристроїв', 'Головний операційний ризик'],
        rows: [
          ['Послідовний цикл Netmiko', 'Однопотоковий блокуючий I/O', '15–30 хвилин', 'Не вкладається в жорсткі вікна змін; одне зависле запрошення блокує всю задачу'],
          ['ThreadPoolExecutor + Netmiko/Scrapli', 'Потоки ОС (`max_workers=30`)', '45–90 секунд', 'Потоки не здатні коректно перервати зависле читання сокета за таймаутом'],
          ['Необмежений `asyncio.gather()`', 'Корутини без Semaphore', 'Падає на масштабі', 'Вичерпує `ulimit -n`, лінії VTY і спричиняє блокування AAA'],
          ['Обмежений `AsyncScrapli` + Semaphore + Jitter', 'Event loop + `Semaphore(25)` + запобіжник', '15–30 секунд', 'Вимагає суворо неблокуючого I/O всередині корутин (`httpx`/`asyncssh`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Асинхронний колектор успішно проходить у лабораторії з 5 комутаторів, але падає з `Authentication failed` на 300 пристроях і блокує сервісний акаунт у ISE/AD',
          causes: [
            'Логіка повторів перехоплювала базовий `Exception` і повторювала `ScrapliAuthenticationFailed` по 3 рази на комутатор після невдалої ротації пароля у Vault.',
            'Відсутність запобіжника `auth_trip` дозволила 300 паралельним воркерам надіслати хибні облікові дані за 2 секунди.'
          ],
          resolution: [
            'Перехоплюйте `ScrapliAuthenticationFailed` явно поза кортежем повторів та активуйте спільний `asyncio.Event` circuit breaker при першому збої.',
            'Переведіть автентифікацію автоматизації на короткочасні SSH-сертифікати або динамічні облікові дані Vault на кожен запуск.'
          ]
        },
        {
          symptom: 'Раннер завершується з таймаутами, після чого ручний SSH-вхід на комутатори ядра падає з `Connection refused` або нестачею вільних ліній VTY',
          causes: [
            '`asyncio.wait_for()` скасував корутини посеред команди, коли драйвери створювалися поза контекстним менеджером `async with`, залишаючи відкриті SSH-сесії до закінчення VTY `exec-timeout`.'
          ],
          resolution: [
            'Завжди створюйте `AsyncIOSXEDriver` / `AsyncEOSDriver` усередині `async with ... as conn:`, щоб `CancelledError` викликав `__aexit__` і закривав канал.',
            'Перевірте `exec-timeout 10 0` на лініях VTY і виділіть окремий діапазон VTY (`line vty 16 31`) або `rotary` для джамп-хостів автоматизації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому асинхронний колектор Python повинен класифікувати винятки перед застосуванням повторів з експоненційним backoff?',
          a: 'Транзиентні мережеві події (`ScrapliTimeout`, скидання сокета) часто відновлюються після паузи з джиттером, тоді як термінальні помилки на кшталт `ScrapliAuthenticationFailed` або `PrivilegeError` стабільно падатимуть на кожному повторі. Повтор помилок автентифікації на сотнях пристроїв створює розподілений шторм підбору пароля, що блокує акаунт у RADIUS/TACACS+/AD і перетворює дрібну розсинхронізацію секрету на масштабну відмову.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому експоненційний backoff із Full-Jitter перевершує фіксовані інтервали `sleep` під час мультимайданчикового опитування?',
          a: 'Фіксований експоненційний backoff (`2с, 4с, 8с`) утримує всі корутини, що впали, у жорсткій синхронній фазі — створюючи повторювані піки «громового стада» проти WAN-каналу чи кластера AAA, який відновлюється. Повний джиттер (`random.uniform(0, cap)`) розсіює повтори по всьому вікну затримки, згладжуючи навантаження на control-plane при збереженні верхньої межі часу.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо викликати синхронний `requests.get()` або `time.sleep()` усередині корутини `async def` Scrapli?',
          a: 'Оскільки `asyncio` виконує корутини кооперативно в одному потоці event loop, будь-який блокуючий системний виклик зупиняє весь event loop — заморожуючи heartbeats, таймаути та SSH-обмін для всіх інших пристроїв у роботі. Асинхронні задачі мають використовувати `await asyncio.sleep()`, `httpx.AsyncClient` або виносити синхронний код через `asyncio.to_thread()`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому одного `asyncio.Semaphore` замало, якщо раннер збирає телеметрію з 12 філій через повільні супутникові/LTE-канали?',
          a: 'Єдиний глобальний `Semaphore(30)` усе одно може поставити 15 сесій на один повільний маршрутизатор філії або перевантажити один регіональний PSN TACACS+. Промислові колектори поєднують глобальний семафор із помайданчиковими квотами паралелізму та жорсткими межами `timeout_ops` + `wait_for`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова обмеженого асинхронного колектора з тріажем повторів і запобіжником автентифікації',
        objectives: [
          'Перевірити, що `asyncio.Semaphore` жорстко обмежує пік одночасних сесій заданим порогом.',
          'Довести, що транзиентні таймаути повторюються з джиттером, а помилки автентифікації миттєво зупиняють нові запити.'
        ],
        steps: [
          'Запустіть офлайн-скрипт `verify_semaphore_bound()` у Python 3.11+ і підтвердьте `peak[0] <= 5` для 40 задач.',
          'Інжектуйте імітований `TimeoutError` на 2 мок-хостах і `ScrapliAuthenticationFailed` на 1 хості; переконайтеся, що повтори виконуються лише для таймаутів, а решта задач у черзі переривається спрацюванням auth-запобіжника.',
          'Протестуйте скасування активної задачі через `asyncio.wait_for(..., timeout=0.01)` із блоком `try ... finally` і підтвердьте детерміноване очищення ресурсів.'
        ]
      }
    },
    {
      title: 'Produkcyjna współbieżność Python asyncio + scrapli: semafory, wykładniczy backoff i limity czasu',
      designBrief: 'Ograniczaj asynchroniczną współbieżność SSH/NETCONF za pomocą asyncio.Semaphore, rozdzielaj przejściowe timeouty do ponowień od terminalnych błędów uwierzytelniania, narzucaj twarde terminy na host i gwarantuj sprzątanie sesji przez async context managers.',
      overview: 'Naiwne synchroniczne pętle SSH zajmują godziny dla floty 1000+ urządzeń, natomiast nieograniczone skoki `asyncio.gather()` wyczerpują deskryptory plików, zapychają pule `line vty` i wywołują blokady kont w TACACS+/RADIUS. Inżynierowie Principal projektują kolektory `AsyncScrapli` ze sterowaniem dopuszczeniem przez `asyncio.Semaphore`, wykładniczym backoffem z pełnym jitterem (Full-Jitter) wyłącznie dla przejściowych błędów transportu, jawnymi limitami socket/transport/ops oraz deterministycznym zamykaniem sesji przez `async with`.',
      keyConcepts: [
        {
          term: 'Ograniczona współbieżność przez asyncio.Semaphore',
          detail: 'Uruchomienie 800 jednoczesnych uścisków dłoni `AsyncScrapli` wywołuje skok CPU, błędy `ssh_exchange_identification` i dławienie AAA. Owijanie każdego zadania w `async with sem:` (zwykle `20–50` współbieżnych sesji na runner, dodatkowo grupowanych per lokalizacja) utrzymuje wysoką przepustowość i chroni deskryptory hosta skoku (`ulimit -n`) oraz demony TACACS+.'
        },
        {
          term: 'Klasyfikacja wyjątków przejściowych i terminalnych',
          detail: 'Nigdy nie ponawiaj ślepo każdego wyjątku! Ponowienie `ScrapliAuthenticationFailed` 4 razy na 50 urządzeniach w kilka sekund blokuje konto serwisowe w Active Directory / ISE / ClearPass. Ponawiaj WYŁĄCZNIE przejściowe błędy transportu (`ScrapliTimeout`, `asyncio.TimeoutError`, `ConnectionResetError`) i przerywaj natychmiast przy błędach uwierzytelniania lub autoryzacji.'
        },
        {
          term: 'Wykładniczy backoff z pełnym jitterem (Full-Jitter)',
          detail: 'Zsynchronizowane ponowienia (`sleep(2)`, `sleep(4)`) tworzą fale uderzeniowe („stado słoni”) w odzyskującym sprawność serwerze TACACS+ lub łączu WAN. Full-Jitter (`random.uniform(0, min(cap, base * 2 ** attempt))`) równomiernie rozkłada próby w oknie oczekiwania przy ściśle ograniczonym czasie maksymalnym.'
        },
        {
          term: 'Warstwowe limity czasu Scrapli i higiena pętli zdarzeń',
          detail: 'Rozdziel `timeout_socket` (zestawienie TCP SYN, np. 10 s), `timeout_transport` (negocjacja SSH/asyncssh, np. 15 s) oraz `timeout_ops` (powrót znaku zachęty CLI, np. 30 s), całość zamykając zewnętrznym limitem `asyncio.wait_for`. Nigdy nie wywołuj blokującego `time.sleep()` ani synchronicznego `requests.get()` wewnątrz korutyny `async def` — stosuj `asyncio.sleep()` i `httpx.AsyncClient`, aby nie zablokować event loop.'
        }
      ],
      architectureDetails: [
        'Dobór warstwy transportu (`asyncssh` vs `system`): `AsyncScrapli` najlepiej współpracuje z `transport="asyncssh"` (czysty asynchroniczny I/O w Pythonie bez uruchamiania podprocesów per urządzenie). Dla starszych szyfrów na starszych przełącznikach, gdzie `asyncssh` nie negocjuje KEX, użyj jawnych opcji `transport_options={"asyncssh": {...}}` lub dedykowanego hosta skoku zamiast osłabiania globalnej polityki kryptograficznej.',
        'Strukturalna agregacja wyników bez cichego gubienia hostów: użycie `asyncio.TaskGroup` (Python 3.11+) lub `asyncio.gather(..., return_exceptions=True)` musi rejestrować wynik każdego hosta w jawnym dzienniku statusów (`OK`, `AUTH_FAILED`, `TIMEOUT`, `PARSE_ERROR`). Pomijanie nieosiągalnych hostów w tabelach wynikowych tworzy ciche martwe punkty inwentarza.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed zwiększeniem współbieżności powyżej 25 urządzeń we flocie korporacyjnej sprawdź maksymalną liczbę równoległych uwierzytelnień TACACS+/RADIUS, limity `line vty 0 15` / `ip ssh maxstartups` na przełącznikach oraz upewnij się, że `ulimit -n` na runnerze wynosi co najmniej `4096`. Ponawianie błędów logowania lub wyciek otwartych sesji po anulowaniu wyczerpie linie VTY i zablokuje dyżurnych inżynierów podczas awarii.',
        'Deterministyczny rollback i bezpieczne przerwanie: traktuj odpytywania telemetryczne tylko do odczytu jako operacje bez skutków ubocznych, ale wdrażaj globalny wyłącznik `auth_circuit_breaker` (`asyncio.Event`), który natychmiast wstrzymuje przydział nowych zadań, gdy >= 3 kolejne urządzenia zawiodą uwierzytelnianie (oznaka wygasłego poświadczenia Vault/TACACS). Zawsze otwieraj sesje przez `async with AsyncNetworkDriver(...) as conn:`, aby `asyncio.CancelledError` czysto zamykał kanał SSH.'
      ],
      cliTitles: [
        'Ograniczony kolektor AsyncScrapli z Full-Jitter Backoff i wyłącznikiem Auth Circuit Breaker',
        'Test jednostkowy offline semafora i wyłącznika awaryjnego (pytest / Python 3.11+)'
      ],
      expected: 'Simulated evidence (offline lab model): `verify_semaphore_bound()` wykonuje 40 współbieżnych korutyn przez `asyncio.Semaphore(5)` i raportuje `Verified 40 tasks completed with max concurrent sessions=5`; gdy na hoście #1 wystąpi symulowane `ScrapliAuthenticationFailed`, `auth_trip.set()` czysto przerywa pozostałe zadania w kolejce ze statusem `ABORTED_AUTH_CIRCUIT_OPEN`, nie zalewając TACACS+.',
      comparisonTable: {
        title: 'Porównanie modeli współbieżności Python SSH',
        headers: ['Wzorzec', 'Mechanizm współbieżności', 'Typowy czas dla 500 urządzeń', 'Główne zagrożenie operacyjne'],
        rows: [
          ['Sekwencyjna pętla Netmiko', 'Jednowątkowy blokujący I/O', '15–30 minut', 'Nie mieści się w ciasnych oknach zmian; zawieszony prompt zatrzymuje całą pracę'],
          ['ThreadPoolExecutor + Netmiko/Scrapli', 'Wątki OS (`max_workers=30`)', '45–90 sekund', 'Wątki nie potrafią czysto przerwać zawieszonego odczytu gniazda po przekroczeniu czasu'],
          ['Nieograniczone `asyncio.gather()`', 'Korutyny bez Semaphore', 'Załamuje się w skali', 'Wyczerpuje `ulimit -n`, linie VTY i wywołuje blokady kont AAA'],
          ['Ograniczone `AsyncScrapli` + Semaphore + Jitter', 'Event loop + `Semaphore(25)` + wyłącznik', '15–30 sekund', 'Wymaga ściśle nieblokującego I/O wewnątrz korutyn (`httpx`/`asyncssh`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Asynchroniczny kolektor przechodzi w 5-przełącznikowym laboratorium, lecz zawodzi z `Authentication failed` na 300 przełącznikach i blokuje konto serwisowe w ISE/AD',
          causes: [
            'Logika ponowień przechwytywała bazowy `Exception` i ponawiała `ScrapliAuthenticationFailed` 3 razy na przełącznik po przestarzałej rotacji hasła w Vault.',
            'Brak wyłącznika `auth_trip` pozwolił 300 równoległym workerom wysłać błędne poświadczenia w ciągu 2 sekund.'
          ],
          resolution: [
            'Przechwytuj `ScrapliAuthenticationFailed` jawnie poza krotką ponowień i wyzwalaj współdzielony `asyncio.Event` circuit breaker przy pierwszym błędzie.',
            'Zmigruj uwierzytelnianie automatyzacji na krótkotrwałe certyfikaty SSH lub dynamiczne poświadczenia Vault na każde uruchomienie.'
          ]
        },
        {
          symptom: 'Runner kończy się timeoutami, a kolejne ręczne logowania SSH do przełączników rdzeniowych zawodzą z `Connection refused` lub brakiem wolnych linii VTY',
          causes: [
            '`asyncio.wait_for()` anulował korutyny w trakcie komendy, gdy sterowniki utworzono poza menedżerem kontekstu `async with`, pozostawiając otwarte sesje SSH aż do wygaśnięcia VTY `exec-timeout`.'
          ],
          resolution: [
            'Zawsze twórz `AsyncIOSXEDriver` / `AsyncEOSDriver` wewnątrz `async with ... as conn:`, aby `CancelledError` wyzwalał zamknięcie kanału w `__aexit__`.',
            'Zweryfikuj `exec-timeout 10 0` na VTY i wydziel dedykowany zakres linii VTY (`line vty 16 31`) lub `rotary` dla hostów skoku automatyzacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego asynchroniczny kolektor w Pythonie musi klasyfikować wyjątki przed zastosowaniem wykładniczego backoffu?',
          a: 'Przejściowe zdarzenia sieciowe (`ScrapliTimeout`, reset gniazda) często ustępują po pauzie z jitterem, natomiast błędy terminalne takie jak `ScrapliAuthenticationFailed` lub `PrivilegeError` zawiodą identycznie przy każdej próbie. Ponawianie błędów uwierzytelniania na setkach urządzeń tworzy rozproszony atak brute-force blokujący konto w RADIUS/TACACS+/AD i zmieniający drobny problem synchronizacji sekretu w poważną awarię.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób wykładniczy backoff z Full-Jitter przewyższa stałe opóźnienia `sleep` w kolektorach wielooddziałowych?',
          a: 'Stały backoff wykładniczy (`2s, 4s, 8s`) utrzymuje wszystkie zawodzące korutyny w ścisłej synchronizacji — generując powtarzające się uderzenia w podnoszący się klaster AAA lub łącze WAN. Full-Jitter (`random.uniform(0, cap)`) losowo rozprasza ponowienia w oknie opóźnienia, wygładzając obciążenie płaszczyzny sterowania przy zachowaniu górnego limitu czasu.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli wywołasz synchroniczne `requests.get()` lub `time.sleep()` wewnątrz korutyny `async def` Scrapli?',
          a: 'Ponieważ `asyncio` uruchamia korutyny kooperacyjnie w jednym wątku pętli zdarzeń, każde blokujące wywołanie systemowe zatrzymuje cały event loop — zamrażając heartbeaty, limity czasu oraz komunikację SSH wszystkich pozostałych urządzeń w locie. Zadania asynchroniczne muszą stosować `await asyncio.sleep()`, `httpx.AsyncClient` lub delegować kod blokujący przez `asyncio.to_thread()`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego sam `asyncio.Semaphore` nie wystarczy, gdy runner zbiera telemetrię z 12 oddziałów po wolnych łączach satelitarnych/LTE?',
          a: 'Pojedynczy globalny `Semaphore(30)` nadal może skierować 15 jednoczesnych sesji na jeden wolny router oddziałowy lub zalać jeden regionalny węzeł PSN TACACS+. Kolektory produkcyjne łączą globalny semafor z limitami współbieżności na urządzenie/oddział oraz ścisłymi granicami `timeout_ops` + `wait_for`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa ograniczonego kolektora asynchronicznego z triażem ponowień i wyłącznikiem auth',
        objectives: [
          'Zweryfikować, że `asyncio.Semaphore` ściśle ogranicza szczytową liczbę równoczesnych sesji do zadanego progu.',
          'Udowodnić, że przejściowe timeouty ponawiają się z jitterem, a błędy uwierzytelniania natychmiast zatrzymują kolejne zadania.'
        ],
        steps: [
          'Uruchom skrypt offline `verify_semaphore_bound()` w Pythonie 3.11+ i potwierdź `peak[0] <= 5` dla 40 zadań.',
          'Wstrzyknij symulowany `TimeoutError` na 2 mock-hostach oraz `ScrapliAuthenticationFailed` na 1 hoście; zweryfikuj, że ponowienia działają wyłącznie dla timeoutów, a reszta kolejki przerywa się po wyzwoleniu wyłącznika auth.',
          'Przetestuj anulowanie działającego zadania przez `asyncio.wait_for(..., timeout=0.01)` z blokiem `try ... finally` i potwierdź deterministyczne sprzątanie.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: automation / auto-textfsm-ttp-genie-parsing
  // =========================================================================
  regTopic(
    'automation',
    'auto-textfsm-ttp-genie-parsing',
    {
      title: 'Детермінований парсинг CLI: шаблони TextFSM, TTP і pyATS Genie Diff проти крихких Regex',
      designBrief: 'Замініть крихкий вбудований парсинг регулярними виразами на скінченно-автоматні шаблони TextFSM, ієрархічні шаблони TTP та канонічні перевірки pyATS Genie Diff із явними виключеннями мінливих лічильників.',
      overview: 'Скрипти зі спонтанним `re.findall()` у Python тихо ламаються щоразу, коли мінорне оновлення ОС вендора переносить довгу назву інтерфейсу на новий рядок, змінює порядок стовпців або виводить `0` замість `Never`. Старші інженери покладаються на детерміновані парсери: TextFSM (`ntc-templates`) для плоских табличних CLI-виводів, TTP (Template Text Parser) для глибоко вкладених ієрархічних виводів (наприклад, BGP/route-map) та Cisco pyATS Genie (`parse()` + `Diff`) для нормалізованих кросплатформних моделей стану й автоматизованих перевірок.',
      keyConcepts: [
        {
          term: 'Скінченний автомат TextFSM та ntc-templates',
          detail: 'TextFSM обробляє текст CLI порядово через явні стани (`Start`, користувацькі підстани) із визначеннями `Value` та переходами `-> Record`. На відміну від одиничних regex-шаблонів, TextFSM чисто обробляє багаторядкові блоки інтерфейсів (`Filldown`, `Required`) і лежить в основі `ntc-templates` для десятків NOS.'
        },
        {
          term: 'Ієрархічне групування TTP (Template Text Parser)',
          detail: 'Коли вивід CLI містить вкладені рівні VRF -> Address Families -> Neighbors -> Attributes, плоскі таблиці TextFSM стають незручними. TTP використовує теги на кшталт Jinja `{{ var | re(...) }}` усередині блоків `<group name="vrf*">`, що віддзеркалюють відступи CLI та видають структурований JSON/YAML безпосередньо.'
        },
        {
          term: 'Канонічні парсери pyATS Genie та рушій Diff',
          detail: 'Genie нормалізує специфічний для платформи вивід `show` у єдині словники Python (`genie.ops` / `device.parse(...)`). Що найважливіше, `genie.utils.diff.Diff(pre, post, exclude=[...])` порівнює структуровані дерева замість сирих рядків тексту, забезпечуючи точні перевірки з ігноруванням мінливих аптаймів або лічильників пакетів.'
        },
        {
          term: 'Пастки тихого часткового збігу та порожнього списку',
          detail: 'Найгірша вада парсингу CLI — шаблон, що мовчки повертає `[]` або пропускає перенесені рядки без жодної помилки! Продуктивні парсери перевіряють ненульову кількість опорних записів (наприклад, кількість розпарсених сусідів == очікувана кількість у базовій лінії) або надають перевагу структурованим моделям NETCONF/gNMI.'
        }
      ],
      architectureDetails: [
        'Вибір правильного рівня парсингу: завжди віддавайте перевагу нативним YANG/JSON API (`RESTCONF`, `eAPI`, `AOS-CX REST`, `gNMI`), коли платформа підтримує їх стабільно. Якщо потрібен парсинг CLI (застарілі NOS або відсутні листки YANG), використовуйте Genie для канонічних моделей Cisco/мульти-ОС, TextFSM для плоских таблиць (`show ip interface brief`, `show mac address-table`) та TTP для ієрархічних блоків стану чи конфігурації.',
        'Робота з перенесенням стовпців і розривами рядків: під час оновлень Cisco IOS-XE, NX-OS та Arista EOS довгі назви інтерфейсів (`HundredGigE1/0/24.100`) або VRF часто переносяться на другий рядок. Шаблони TextFSM ПОВИННІ включати правила продовження рядка або дії `Continue`, а CI-фікстури мають зберігати еталонні сирі знімки CLI для кожного підтримуваного релізу NOS у Git.',
        'Передумови та попередження про операційний ризик: ніколи не прив’язуйте рішення про відкат продуктивного перемикання виключно до щойно відредагованого шаблону TextFSM/TTP, не перевіреного регресійними тестами на еталонних CLI-виводах усіх цільових версій ОС. Один пропущений заголовок чи дія `Record` повертає порожній список `[]`, через що вираз `all(p["state"] == "Established" for p in parsed)` у Python вакуумно повертає `True`!',
        'Детермінований відкат та запобіжник парсера: запровадьте явні перевірки мінімальної повноти записів (`assert len(parsed) > 0` або порівняння з базовим списком `expected_peers`) перед оцінкою робочих предикатів. Фіксуйте версії `ntc-templates` і `genie` у `requirements.lock`, щоб сторонні оновлення шаблонів не зламали парсинг у виробничих конвеєрах.'
      ],
      cliTitles: [
        'Шаблон TextFSM і захищений парсер Python (запобігання хибному успіху на порожньому списку)',
        'Ієрархічний парсер BGP у TTP та шаблон виключень pyATS Genie Diff'
      ],
      expected: 'Simulated evidence (offline lab model): TextFSM витягує 3 записи інтерфейсів і визначає `["GigabitEthernet1/0/1", "Loopback0"]` у стані `up/up`, захищаючись від порожнього `rows`; TTP формує вкладений JSON `[{"vrfs": [{"vrf": "PROD-CORE", "neighbors": [{"neighbor_ip": "10.1.0.2", "remote_as": 65002, "state": "Established", "pfx_rcvd": 142}, ...]}]}]`; Genie `Diff` ізолює реальну втрату стану сусіда, приглушуючи нешкідливе зростання `up_time`.',
      comparisonTable: {
        title: 'Порівняння підходів до парсингу CLI та структурного аналізу',
        headers: ['Підхід', 'Найкраща структура', 'Нормалізація схеми', 'Основний режим збою'],
        rows: [
          ['Сирі Regex (`re`)', 'Витяг окремих скалярів', 'Відсутня (ручний dict)', 'Мовчки ламається при перенесеннях рядків або зсуві пробілів'],
          ['TextFSM (`ntc-templates`)', 'Плоскі таблиці CLI (`show ...`)', 'Заголовки стовпців шаблону', 'Губить перенесені рядки або видає `[]` при зміні шапки'],
          ['TTP (Template Text Parser)', 'Ієрархічні багаторівневі блоки CLI', 'Користувацький вкладений JSON/YAML', 'Вкладені підблоки потребують точного визначення `<group>`'],
          ['pyATS Genie (`parse`/`Diff`)', 'Повні операційні моделі NOS', 'Канонічна крос-ОС схема', 'Хибнопозитивні дифи без виключення мінливих лічильників']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Скрипт перевірки BGP до/після звітує `ALL_PEERS_ESTABLISHED`, хоча 2 із 6 пірів BGP зникли з виводу після оновлення IOS-XE',
          causes: [
            'Шаблон TextFSM не розпізнав новий стовпець/прапорець або довгий опис сусіда перенісся на два рядки, через що `ParseText()` повернув `[]`.',
            'У Python вираз `all(p["state"] == "Established" for p in parsed)` для порожнього списку `[]` повернув `True`!'
          ],
          resolution: [
            'Завжди перевіряйте `len(parsed) > 0` І порівнюйте множину розпарсених IP-адрес сусідів суворо з очікуваним набором із NetBox/базової лінії (`set(parsed_ips) == set(expected_ips)`).',
            'Додайте регресійний фікстурний тест у CI на реальному виводі `show` з оновленої версії NOS перед масовим розгортанням.'
          ]
        },
        {
          symptom: 'pyATS Genie `Diff` зупиняє перевірку кожного вікна змін, хоча маршрутизація й інтерфейси на 100% справні',
          causes: [
            '`Diff(pre, post)` викликано без параметрів `exclude=[...]`, через що звичайні прирости `up_time`, `last_reset`, `in_octets` та `msg_sent` фіксуються як структурні зміни.'
          ],
          resolution: [
            'Передавайте явні регулярні вирази виключення для монотонних/часових полів (`".*up_time.*"`, `".*counters.*"`, `".*last_.*"`) або перевіряйте цільові інваріанти протоколів напряму.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому конструкція `all(p["state"] == "Established" for p in parsed_rows)` може спричинити катастрофічний хибнопозитивний прохід у мережевому CI-конвеєрі?',
          a: 'У Python `all(...)` на порожній колекції вакуумно повертає `True`. Якщо шаблон TextFSM чи TTP не впізнає трохи змінений заголовок NOS або перенесений рядок і поверне `[]`, наївна перевірка `all()` оголосить пристрій здоровим, навіть коли не розпарсено жодного піра чи впали всі сесії BGP. Завжди перевіряйте непорожній результат і точну рівність множини очікуваним пірам із Source of Truth.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли варто обрати TTP замість TextFSM для парсингу CLI?',
          a: 'TextFSM ідеальний для плоских порядово-табличних команд на кшталт `show ip route` чи `show mac address-table`, де один `Record` відповідає одному словнику. TTP незамінний для глибоко вкладених виводів або конфігурацій — як-от VRF -> Address Families -> сусіди BGP і таймери — адже групи TTP безпосередньо повторюють відступи й одразу повертають вкладений JSON.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим `genie.utils.diff.Diff` безпечніший за `difflib.unified_diff` для порівняння операційного стану до та після зміни?',
          a: 'Текстовий `unified_diff` ламається при будь-якій зміні порядку елементів чи пробілів і потребує незручної порядової фільтрації regex. Genie `Diff` семантично порівнює канонічні вкладені словники Python за ключами та підтримує точні виключення за регулярними виразами шляхів (`exclude=[".*up_time.*"]`), щоб монотонні лічильники не маскували втрату сусіда або зміну next-hop.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в CI-конвеєрах автоматизації необхідно жорстко фіксувати версії `ntc-templates` і залежностей парсерів?',
          a: 'Оновлення пакетів спільноти іноді перейменовують ключі словників (наприклад, `ip_address` проти `ipaddr`) або змінюють поведінку `Filldown`. Нефіксовані оновлення тихо ламають подальші перевірки чи фільтри Ansible; фіксація версій і тестування на реальних знімках CLI у CI виявляють дрейф схеми до деплою.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: регресійне тестування TextFSM, TTP і захисту від порожнього результату на перенесених рядках CLI',
        objectives: [
          'Продемонструвати, як незахищене правило TextFSM пропускає перенесені рядки інтерфейсів.',
          'Перевірити вкладене групування TTP та явні перевірки множини очікуваних інтерфейсів.'
        ],
        steps: [
          'Збережіть локально фрагмент TextFSM, додайте запис із перенесеним інтерфейсом (`HundredGigE1/0/1/1` у першому рядку, IP/статус із відступом у другому) та спостерігайте пропуск рядка.',
          'Оновіть автомат TextFSM станом продовження рядка (`Continue` / підстан), щоб коректно парсилися обидва формати.',
          'Додайте перевірку `parsed_interfaces == expected_interfaces`, щоб порожній або неповний парсинг повертав ненульовий код виходу.'
        ]
      }
    },
    {
      title: 'Deterministyczne parsowanie CLI: szablony TextFSM, TTP i pyATS Genie Diff vs kruche Regex',
      designBrief: 'Zastąp kruchy scraping wyrażeniami regularnymi automatami stanowymi TextFSM, hierarchicznymi szablonami TTP oraz kanonicznymi asercjami pyATS Genie Diff z jawnym wykluczeniem zmiennych liczników.',
      overview: 'Doraźne skrypty `re.findall()` w Pythonie po cichu zawodzą za każdym razem, gdy drobna aktualizacja NOS zawinie długą nazwę interfejsu do nowego wiersza, przestawi kolumny albo wypisze `0` zamiast `Never`. Starsi inżynierowie polegają na deterministycznych parserach: TextFSM (`ntc-templates`) dla płaskich tabel CLI, TTP (Template Text Parser) dla głęboko zagnieżdżonych wyjść hierarchicznych (np. sekcji BGP/route-map) oraz Cisco pyATS Genie (`parse()` + `Diff`) dla znormalizowanych modeli wieloplatformowych i zautomatyzowanych asercji.',
      keyConcepts: [
        {
          term: 'Automat stanowy TextFSM i ntc-templates',
          detail: 'TextFSM przetwarza tekst CLI linia po linii między jawnymi stanami (`Start`, własne podstany) za pomocą definicji `Value` i przejść `-> Record`. W przeciwieństwie do pojedynczych wyrażeń regex, czysto obsługuje wieloliniowe bloki interfejsów (`Filldown`, `Required`) i napędza `ntc-templates` dla dziesiątek systemów NOS.'
        },
        {
          term: 'Hierarchiczne grupowanie TTP (Template Text Parser)',
          detail: 'Gdy wyjście CLI zagnieżdża VRF -> Address Families -> Neighbors -> Attributes, płaskie tabele TextFSM stają się niewygodne. TTP wykorzystuje znaczniki w stylu Jinja `{{ var | re(...) }}` wewnątrz bloków `<group name="vrf*">` odwzorowujących wcięcia CLI i od razu zwraca czysty zagnieżdżony JSON/YAML.'
        },
        {
          term: 'Kanoniczne parsery pyATS Genie i silnik Diff',
          detail: 'Genie normalizuje wyjście `show` zależne od platformy do ujednoliconych słowników Pythona (`genie.ops` / `device.parse(...)`). Co kluczowe, `genie.utils.diff.Diff(pre, post, exclude=[...])` porównuje ustrukturyzowane drzewa zamiast surowych linii tekstu, umożliwiając ścisłe asercje z pominięciem zmiennych liczników czasu działania czy pakietów.'
        },
        {
          term: 'Pułapki cichego częściowego dopasowania i pustej listy',
          detail: 'Najgorszym błędem parsowania CLI jest szablon, który po cichu zwraca `[]` albo gubi zawinięte wiersze bez rzucenia wyjątku! Produkcyjne parsery weryfikują niepustą liczbę rekordów kotwiczących (np. liczba sparsowanych sąsiadów == oczekiwana liczba z bazy) lub preferują ustrukturyzowane modele NETCONF/gNMI.'
        }
      ],
      architectureDetails: [
        'Dobór właściwej warstwy parsowania: zawsze preferuj natywne API YANG/JSON (`RESTCONF`, `eAPI`, `AOS-CX REST`, `gNMI`), gdy platforma wspiera je niezawodnie. Jeśli wymagane jest parsowanie CLI (starszy NOS lub brakujące liście YANG), wybieraj Genie dla kanonicznych modeli Cisco/wielosystemowych, TextFSM dla płaskich tabel (`show ip interface brief`, `show mac address-table`) oraz TTP dla hierarchicznych bloków konfiguracji/stanu.',
        'Obsługa zawijania kolumn i łamania wierszy: w aktualizacjach Cisco IOS-XE, NX-OS i Arista EOS długie nazwy interfejsów (`HundredGigE1/0/24.100`) lub VRF często zawijają się do kolejnego wiersza. Szablony TextFSM MUSZĄ zawierać reguły kontynuacji lub akcje `Continue`, a fikstury CI powinny przechowywać wzorcowe surowe zrzuty CLI ze wszystkich wspieranych wydań NOS w Git.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie opieraj decyzji o rollbacku wdrożenia produkcyjnego wyłącznie na świeżo zmodyfikowanym szablonie TextFSM/TTP, który nie przeszedł testów regresyjnych przeciw wzorcowym wyjściom CLI wszystkich docelowych wersji OS. Pojedynczy niedopasowany nagłówek lub brakująca akcja `Record` zwraca pustą listę `[]`, przez co wyrażenie `all(p["state"] == "Established" for p in parsed)` w Pythonie zwraca pusto `True`!',
        'Deterministyczny rollback i zabezpieczenie parsera: wymuszaj jawne asercje minimalnej liczby rekordów (`assert len(parsed) > 0` lub porównanie ze zbiorem `expected_peers`) przed oceną predykatów operacyjnych. Przypinaj wersje `ntc-templates` i `genie` w `requirements.lock`, aby zewnętrzne zmiany szablonów nigdy niespodziewanie nie zepsuły parsowania w potokach.'
      ],
      cliTitles: [
        'Szablon TextFSM i zabezpieczony parser Python (ochrona przed pustą listą)',
        'Hierarchiczny parser BGP TTP oraz wzorzec wykluczeń pyATS Genie Diff'
      ],
      expected: 'Simulated evidence (offline lab model): TextFSM wyodrębnia 3 rekordy interfejsów i identyfikuje `["GigabitEthernet1/0/1", "Loopback0"]` jako `up/up`, zabezpieczając się przed pustym `rows`; TTP zwraca zagnieżdżony JSON `[{"vrfs": [{"vrf": "PROD-CORE", "neighbors": [{"neighbor_ip": "10.1.0.2", "remote_as": 65002, "state": "Established", "pfx_rcvd": 142}, ...]}]}]`; Genie `Diff` izoluje realną utratę sąsiada, tłumiąc nieszkodliwy przyrost `up_time`.',
      comparisonTable: {
        title: 'Porównanie metod parsowania CLI i porównywania struktur',
        headers: ['Podejście', 'Najlepsza struktura', 'Normalizacja schematu', 'Główny tryb awarii'],
        rows: [
          ['Surowe Regex (`re`)', 'Wyciąganie pojedynczych skalarów', 'Brak (własny słownik)', 'Po cichu zawodzi przy zawijaniu wierszy lub zmianie odstępów'],
          ['TextFSM (`ntc-templates`)', 'Płaskie tabele CLI (`show ...`)', 'Nagłówki kolumn z szablonu', 'Gubi zawinięte wiersze lub zwraca `[]` przy zmianie nagłówka'],
          ['TTP (Template Text Parser)', 'Hierarchiczne wielopoziomowe bloki CLI', 'Własny zagnieżdżony JSON/YAML', 'Zagnieżdżone podbloki wymagają precyzyjnego zdefiniowania `<group>`'],
          ['pyATS Genie (`parse`/`Diff`)', 'Pełne modele operacyjne NOS', 'Kanoniczny schemat wielosystemowy', 'Fałszywie dodatnie diffy bez wykluczenia zmiennych liczników']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt weryfikacji BGP przed/po zgłasza `ALL_PEERS_ESTABLISHED`, mimo że 2 z 6 peerów BGP zniknęło z wyjścia po aktualizacji IOS-XE',
          causes: [
            'Szablon TextFSM pominął nową kolumnę/flagę lub długi opis sąsiada zawinął się na dwa wiersze, przez co `ParseText()` zwróciło `[]`.',
            'Python obliczył `all(p["state"] == "Established" for p in parsed)` dla pustej listy `[]`, co zwraca `True`!'
          ],
          resolution: [
            'Zawsze sprawdzaj `len(parsed) > 0` ORAZ porównuj zbiór sparsowanych adresów IP sąsiadów ściśle z oczekiwanym zbiorem z NetBox/bazy (`set(parsed_ips) == set(expected_ips)`).',
            'Dodaj test fiksturowy regresji w CI na rzeczywistym wyjściu `show` z nowej wersji NOS przed wdrożeniem we flocie.'
          ]
        },
        {
          symptom: 'pyATS Genie `Diff` przerywa weryfikację każdego okna zmian, mimo że routing i interfejsy działają w 100% poprawnie',
          causes: [
            '`Diff(pre, post)` wywołano bez reguł `exclude=[...]`, oznaczając naturalne przyrosty `up_time`, `last_reset`, `in_octets` i `msg_sent` jako zmiany strukturalne.'
          ],
          resolution: [
            'Podaj jawne wyrażenia regularne wykluczeń dla pól monotonicznych/czasowych (`".*up_time.*"`, `".*counters.*"`, `".*last_.*"`) lub weryfikuj docelowe niezmienniki protokołów bezpośrednio.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego konstrukcja `all(p["state"] == "Established" for p in parsed_rows)` może wywołać katastrofalnie fałszywy wynik pozytywny w sieciowej bramce CI?',
          a: 'W Pythonie `all(...)` dla pustego iteratora zwraca pusto `True`. Jeśli szablon TextFSM lub TTP nie dopasuje lekko zmienionego nagłówka NOS albo zawiniętej linii i zwróci `[]`, naiwny test `all()` uzna urządzenie za zdrowe, nawet gdy nie sparsowano żadnego peera lub padły wszystkie sesje BGP. Zawsze sprawdzaj niepustość i dokładną równość zbiorów względem oczekiwanych peerów z Source of Truth.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy warto wybrać TTP zamiast TextFSM do parsowania wyjść CLI?',
          a: 'TextFSM świetnie sprawdza się przy płaskich tabelach wierszowych jak `show ip route` czy `show mac address-table`, gdzie jeden `Record` mapuje się na jeden słownik. TTP błyszczy przy głęboko zagnieżdżonych wynikach lub konfiguracjach — jak VRF -> Address Families -> sąsiedzi BGP i timery — ponieważ grupy TTP bezpośrednio odwzorowują wcięcia i od razu tworzą zagnieżdżony JSON.',
          difficulty: 'Senior'
        },
        {
          q: 'Co czyni `genie.utils.diff.Diff` bezpieczniejszym od `difflib.unified_diff` przy porównywaniu stanu operacyjnego przed zmianą i po niej?',
          a: 'Tekstowy `unified_diff` zawodzi przy zmianie kolejności elementów lub białych znaków i wymaga kruchego filtrowania linia po linii. Genie `Diff` porównuje semantycznie kanoniczne zagnieżdżone słowniki Pythona po kluczach oraz wspiera celowane wykluczenia wyrażeń ścieżek (`exclude=[".*up_time.*"]`), dzięki czemu monotoniczne liczniki nie maskują utraty sąsiada ani zmiany next-hopu.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zależności parserów i `ntc-templates` powinny mieć przypięte wersje w potokach CI automatyzacji?',
          a: 'Aktualizacje pakietów społeczności potrafią zmieniać nazwy kluczy w słownikach (np. `ip_address` vs `ipaddr`) albo zachowanie `Filldown` w szablonach. Nieprzypięte aktualizacje po cichu psują dalsze asercje lub filtry Ansible; przypięcie wersji i uruchamianie testów fiksturowych CI przeciw prawdziwym zrzutom urządzeń wykrywa dryf schematu przed wdrożeniem.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: testy regresyjne TextFSM, TTP i strażników pustego wyniku dla zawiniętego CLI',
        objectives: [
          'Pokazać, jak niezabezpieczona reguła TextFSM gubi zawinięte wiersze interfejsów.',
          'Zweryfikować zagnieżdżone grupowanie TTP oraz jawne asercje oczekiwanego zbioru.'
        ],
        steps: [
          'Zapisz lokalnie fragment TextFSM, dodaj zawinięty wpis interfejsu (`HundredGigE1/0/1/1` w linii 1, IP/status z wcięciem w linii 2) i zaobserwuj pominięty wiersz.',
          'Rozbuduj automat TextFSM o stan kontynuacji dwuwierszowej (`Continue` / podstan), aby oba formaty parsowały się czysto.',
          'Dodaj asercję `parsed_interfaces == expected_interfaces`, aby puste lub częściowe parsowanie zwracało niezerowy kod wyjścia.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: automation / auto-nornir-jinja2-idempotency
  // =========================================================================
  regTopic(
    'automation',
    'auto-nornir-jinja2-idempotency',
    {
      title: 'Проєктування робочих процесів Nornir 3: плагіни інвентарю, рендеринг Jinja2 та ідемпотентність napalm_configure Replace',
      designBrief: 'Будуйте конвеєри Nornir 3 із динамічним інвентарем NetBox, суворим Jinja2 StrictUndefined із детермінованим сортуванням циклів та попередніми дифами NAPALM compare_config/replace із відкатом.',
      overview: 'Nornir 3 надає нативне налагодження Python, модульні плагіни інвентарю та багатопотокове виконання за секунди без накладних витрат циклів YAML Ansible. Проте швидке багатопотокове розгортання масштабує й помилки, якщо шаблони Jinja2 не застосовують `StrictUndefined` і детерміноване сортування, групи інвентарю спадкуються хаотично, а `napalm_configure` не виконує перевірку `--dry-run` перед вибором між `replace=False` (злиття) та `replace=True` (повна заміна еталонною конфігурацією).',
      keyConcepts: [
        {
          term: 'Ієрархія інвентарю Nornir 3 та плагіни',
          detail: 'Nornir розв’язує змінні ієрархічно з `hosts` -> `groups` (у порядку списку) -> `defaults`, або динамічно через `NetBoxInventory2` (`nornir_netbox`). Фільтрація через `nr.filter(F(role="leaf") & F(site="dc1") & ~F(status="maintenance"))` точно обмежує виконання конкретними доменами відмови.'
        },
        {
          term: 'Суворий рендеринг Jinja2 (`StrictUndefined` + сортовані цикли)',
          detail: 'Стандартний Jinja2 тихо підставляє порожній рядок замість відсутніх змінних (`{{ bgp_asn }}`) — генеруючи невалідний CLI на кшталт `router bgp `! Завжди створюйте `Environment(undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)` і пропускайте словники/множини через `| dictsort` чи `| sort`, щоб коливання порядку з API не викликали фіктивних дифів.'
        },
        {
          term: 'NAPALM злиття (`replace=False`) проти повної заміни (`replace=True`)',
          detail: '`replace=False` безпечно додає/оновлює рядки (напр. NTP чи ACL), але НІКОЛИ не видаляє застарілі «бродячі» рядки. `replace=True` виконує повну заміну конфігурації (`configure replace` на IOS-XE / `configure session` на EOS / `commit replace` на Junos) — повністю усуваючи дрейф, за умови що 100% блоків керування, AAA, VRF та PKI присутні в еталонному шаблоні!'
        },
        {
          term: 'Шлюз Dry-Run дифу та перевірка агрегованих результатів',
          detail: 'Кожен процес деплою Nornir спершу проходить фазу `dry_run=True` (`napalm_configure` повертає `result.diff`) і блокує роботу, якщо в дифі з’являються несподівані видалення (як-от вилучення `interface Loopback0` чи `router bgp`). Після кожної хвилі обов’язково перевіряйте `result.failed_hosts`.'
        }
      ],
      architectureDetails: [
        'Хвильове виконання через дисципліну Runner: ніколи не запускайте `ThreadedRunner(num_workers=50)` напряму одночасно по обох учасниках пари MLAG/vPC/SVL чи по всіх WAN-межах. Розбивайте інвентар за хвилями доменів відмов (`wave_a`, `wave_b`), виконуйте `wave_a` -> автоматизовані ворота `napalm_get` -> допускайте `wave_b` лише після успішної перевірки.',
        'Чому повна заміна (`replace=True`) вимагає Day-0 інваріантів керування: коли `napalm_configure(replace=True)` запускає IOS-XE `configure replace`, будь-який блок конфігурації, пропущений у рендерованому кандидаті (включно з `ip ssh`, `aaa`, `username`, `crypto pki` чи маршрутами VRF керування), буде негайно видалений — назавжди обриваючи SSH, якщо пристрій не врятує автоматичний таймер відкату (`archive` / `commit confirmed`).',
        'Передумови та попередження про операційний ризик: перед увімкненням `replace=True` у продакшені переконайтеся, що на IOS-XE налаштовано `archive` rollback (`path flash:archive`), протестуйте повний кандидат на лабораторії чи знімку Batfish і вимагайте перевірки дифу людиною або скриптом щоразу, коли `diff` видаляє L3-інтерфейси, пірів BGP чи рядки AAA. Ніколи не запускайте рендеринг у проді без `StrictUndefined`.',
        'Детермінований відкат: зберігайте поточну робочу конфігурацію через `napalm_get(getters=["config"])` локально як артефакт із міткою часу перед зміною пристрою. На EOS/Junos/IOS-XE застосовуйте зміни через транзакційні контрольні точки або таймери повернення `archive` (`configure replace flash:pre.cfg force` чи `rollback 1`), щоб втрачений канал керування відновлювався автоматично за 5–10 хвилин.'
      ],
      cliTitles: [
        'Рендер Nornir 3 із Jinja2 StrictUndefined і перевіркою дифу NAPALM Dry-Run (Python)',
        'Структура Nornir 3 config.yaml та інвентарю за доменами відмов'
      ],
      expected: 'Simulated evidence (offline lab model): Jinja2 детерміновано генерує `ntp server vrf Mgmt-intf 10.250.0.10` і `10.250.0.11` при повторних запусках (`diff == ""` після першої конвергенції); пропуск `mgmt_vrf` одразу кидає `jinja2.exceptions.UndefinedError: \'mgmt_vrf\' is undefined` ще до відкриття SSH-сесії; будь-який несподіваний рядок `-router bgp` у `res.diff` перериває задачу перед `dry_run=False`.',
      comparisonTable: {
        title: 'Стратегії конфігурування NAPALM у Nornir',
        headers: ['Режим', 'Усунення дрейфу', 'Ризик втрати керування', 'Обов’язкова передумова'],
        rows: [
          ['`replace=False` (Злиття)', 'Ні (додає/оновлює лише описані секції)', 'Низький', 'Потрібні окремі задачі очищення застарілих рядків'],
          ['`replace=True` (Повна заміна)', 'Так (100% декларативний running == intent)', 'Високий, якщо шаблон пропустить AAA/mgmt', 'Повні еталонні шаблони + `archive` / checkpoint rollback'],
          ['Локальний `replace` / Config Session', 'Так у межах фічі чи транзакції', 'Середній', 'EOS `configure session` / Junos `commit confirmed`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nornir `napalm_configure(dry_run=True)` показує непусті дифи ACL/BGP під час кожного запуску CI, хоча намір у Git не змінювався',
          causes: [
            'Jinja2 ітерував несортовані відповіді NetBox API або об’єкти Python `set`, змінюючи порядок ACE чи сусідів при кожному рендері.',
            'Або IOS-XE канонізує синтаксис (розгортає `/24` у `255.255.255.0` чи відкидає типові метрики) інакше, ніж текст шаблону.'
          ],
          resolution: [
            'Сортуйте всі детерміновані списки/словники в Jinja2 (`| sort`, `| dictsort(by="key")`) і дотримуйтесь точного канонічного формату CLI, який видає `show running-config`.'
          ]
        },
        {
          symptom: 'Після перемикання задачі з `replace=False` на `replace=True` комутатори миттєво втрачають SSH і TACACS+ після коміту',
          causes: [
            'Еталонний шаблон Jinja2 описував лише інтерфейси L2/L3 і пропустив секції `ip ssh`, `aaa new-model`, `line vty` або `crypto pki`, які `configure replace` стер.'
          ],
          resolution: [
            'Відкотіться через заздалегідь налаштований таймер IOS-XE `archive` або консоль OOB (`configure replace flash:baseline.cfg force`), далі включіть 100% Day-0/mgmt/AAA блоків у шаблон і спершу перевіряйте дифи в `dry_run=True`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `StrictUndefined` є обов’язковим у мережевих шаблонах конфігурації Jinja2?',
          a: 'Типовий `Undefined` у Jinja2 мовчки рендерить відсутні змінні як порожні рядки. Одрук у `{{ bgp_peer_ip }}` згенерує `neighbor  remote-as 65001` або `switchport access vlan `, що зламається під час заливки чи мовчки посадить порт у VLAN 1. `StrictUndefined` зриває рендер локально в CI ще до відкриття жодної мережевої сесії.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між `napalm_configure(replace=False)` та `replace=True`, і коли `replace=True` становить загрозу?',
          a: '`replace=False` виконує інкрементальне злиття — безпечно для точкових змін, але не прибирає осиротілі ACL чи старі статичні маршрути. `replace=True` замінює всю робочу конфігурацію цілком, забезпечуючи 100% відсутність дрейфу; однак пропуск будь-якого базового блоку AAA, SSH, VRF або PKI призведе до того, що `configure replace` миттєво видалить доступ керування.',
          difficulty: 'Principal'
        },
        {
          q: 'Як запобігти одночасній відмові обох комутаторів MLAG/vPC/SVL при роботі Nornir `ThreadedRunner`?',
          a: 'Не запускайте `nr.run()` по всьому інвентарю водночас. Розділіть хости за хвилями доменів відмови (`wave="a"`, `wave="b"`), спершу обробіть Wave A, запустіть автоматизовану перевірку `napalm_get` / pyATS на стабільність LACP/BGP/MLAG і переривайте процес перед Wave B у разі будь-якого збою.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому валідний шаблон Jinja2 усе одно може створювати «шумні» дифи під час кожної перевірки `napalm_configure(dry_run=True)`?',
          a: 'Якщо шаблон використовує неканонічний формат CLI (наприклад, `permit tcp any any eq 443`, тоді як IOS-XE зберігає `eq www` чи інший запис, або несортовані списки з API), текст кандидата ніколи не збігається з `show running-config` побайтово. Сортування циклів і вирівнювання під канонічний вивід NOS забезпечує ідемпотентність.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка Jinja2 StrictUndefined і захисників дифу в Nornir',
        objectives: [
          'Виявляти відсутні змінні хоста на етапі рендерингу через `StrictUndefined`.',
          'Довести детермінованість згенерованого шаблону при випадковому порядку вхідних даних.'
        ],
        steps: [
          'Запустіть фрагмент Jinja2 на Python із довільно перемішаним списком `ntp_servers` і переконайтеся, що `| sort` гарантує ідентичний результат щоразу.',
          'Видаліть `mgmt_vrf` зі словника хоста й переконайтеся, що `StrictUndefined` кидає виняток до транспорту.',
          'Зімітуйте `res.diff` із рядком `-router bgp 65001` і перевірте, що захисник дифу перериває задачу перед застосуванням.'
        ]
      }
    },
    {
      title: 'Projektowanie przepływów Nornir 3: wtyczki inwentarza, renderowanie Jinja2 i idempotentność napalm_configure Replace',
      designBrief: 'Konstruuj potoki Nornir 3 z dynamicznym inwentarzem NetBox, ścisłym Jinja2 StrictUndefined z deterministycznym sortowaniem pętli oraz wstępnym podglądem różnic NAPALM compare_config/replace i rollbackiem.',
      overview: 'Nornir 3 zapewnia natywne debugowanie w Pythonie, modularne wtyczki inwentarza i wielowątkowe wykonywanie w sekundy bez narzutu pętli YAML Ansible. Jednak szybkie wielowątkowe wdrożenia powielają też błędy, jeśli szablony Jinja2 nie wymuszają `StrictUndefined` i deterministycznego sortowania, grupy inwentarza dziedziczą zmienne chaotycznie, a `napalm_configure` nie weryfikuje `--dry-run` przed wyborem między `replace=False` (scalanie) a `replace=True` (pełna podmiana wzorcową konfiguracją).',
      keyConcepts: [
        {
          term: 'Hierarchia inwentarza Nornir 3 i wtyczki',
          detail: 'Nornir rozwiązuje zmienne hierarchicznie z `hosts` -> `groups` (w kolejności listy) -> `defaults` lub dynamicznie przez `NetBoxInventory2` (`nornir_netbox`). Filtrowanie przez `nr.filter(F(role="leaf") & F(site="dc1") & ~F(status="maintenance"))` precyzyjnie zawęża wykonanie do określonych domen awarii.'
        },
        {
          term: 'Ścisłe renderowanie Jinja2 (`StrictUndefined` + sortowane pętle)',
          detail: 'Domyślne Jinja2 po cichu renderuje brakujące zmienne (`{{ bgp_asn }}`) jako puste ciągi — generując błędne CLI typu `router bgp `! Zawsze używaj `Environment(undefined=StrictUndefined, trim_blocks=True, lstrip_blocks=True)` oraz przepuszczaj słowniki/zbiory przez `| dictsort` lub `| sort`, aby zmiany kolejności z API nie wywoływały fałszywych diffów.'
        },
        {
          term: 'Scalanie NAPALM (`replace=False`) vs pełna podmiana (`replace=True`)',
          detail: '`replace=False` bezpiecznie scala sekcje przy zmianach przyrostowych (np. NTP/ACL), ale NIGDY nie usuwa starych osieroconych linii. `replace=True` wykonuje pełną podmianę konfiguracji (`configure replace` na IOS-XE / `configure session` na EOS / `commit replace` na Junos) — eliminując dryf w 100%, o ile 100% bloków zarządzania, AAA, VRF i PKI znajduje się we wzorcowym szablonie!'
        },
        {
          term: 'Bramka różnic Dry-Run i kontrola zagregowanych wyników',
          detail: 'Każdy przepływ wdrożeniowy Nornir najpierw uruchamia fazę `dry_run=True` (`napalm_configure` zwraca `result.diff`), przerywając bezpiecznie pracę, gdy w diffie pojawią się nieoczekiwane usunięcia (np. `interface Loopback0` lub `router bgp`). Po każdej fali należy bezwzględnie sprawdzić `result.failed_hosts`.'
        }
      ],
      architectureDetails: [
        'Wykonywanie falami dzięki dyscyplinie Runnera: nigdy nie puszczaj `ThreadedRunner(num_workers=50)` naraz na obu węzłach pary MLAG/vPC/SVL ani na wszystkich brzegach WAN. Podziel inwentarz na fale domen awarii (`wave_a`, `wave_b`), wykonaj `wave_a` -> automatyczną bramkę zdrowia `napalm_get` -> dopuść `wave_b` dopiero po zielonym teście.',
        'Dlaczego pełna podmiana (`replace=True`) wymaga niezmienników zarządzania Day-0: gdy `napalm_configure(replace=True)` wykonuje IOS-XE `configure replace`, każdy blok pominięty w wyrenderowanym kandydacie (w tym `ip ssh`, `aaa`, `username`, `crypto pki` czy trasy VRF zarządzania) zostanie natychmiast usunięty — trwale odcinając SSH, chyba że automatyczny timer przywracania (`archive` / `commit confirmed`) odzyska urządzenie.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed włączeniem `replace=True` na produkcji potwierdź konfigurację `archive` rollback (`path flash:archive`) na IOS-XE, przetestuj pełny plik kandydata w laboratorium lub na migawce Batfish i wymagaj przeglądu diffa przez człowieka/skrypt zawsze, gdy `diff` usuwa interfejsy L3, peerów BGP lub wpisy AAA. Nigdy nie renderuj na produkcji bez `StrictUndefined`.',
        'Deterministyczny rollback: zapisz przedzmianową konfigurację bieżącą przez `napalm_get(getters=["config"])` lokalnie ze znacznikiem czasu przed dotknięciem urządzenia. Na EOS/Junos/IOS-XE wdrażaj zmiany w transakcyjnych punktach kontrolnych lub timerach powrotu `archive` (`configure replace flash:pre.cfg force` lub `rollback 1`), aby odcięta płaszczyzna zarządzania sama wróciła w 5–10 minut.'
      ],
      cliTitles: [
        'Renderowanie Nornir 3 z Jinja2 StrictUndefined i bramką różnic NAPALM Dry-Run (Python)',
        'Struktura Nornir 3 config.yaml i inwentarza według domen awarii'
      ],
      expected: 'Simulated evidence (offline lab model): Jinja2 renderuje `ntp server vrf Mgmt-intf 10.250.0.10` i `10.250.0.11` identycznie w kolejnych uruchomieniach (`diff == ""` po pierwszej konwergencji); brak `mgmt_vrf` natychmiast rzuca `jinja2.exceptions.UndefinedError: \'mgmt_vrf\' is undefined` przed otwarciem sesji SSH; pojawienie się nieoczekiwanego `-router bgp` w `res.diff` przerywa zadanie przed `dry_run=False`.',
      comparisonTable: {
        title: 'Strategie konfiguracji NAPALM w Nornir',
        headers: ['Tryb', 'Usuwanie dryfu', 'Ryzyko utraty zarządzania', 'Wymagany warunek wstępny'],
        rows: [
          ['`replace=False` (Merge)', 'Nie (dodaje/nadpisuje tylko wskazane sekcje)', 'Niskie', 'Potrzebne osobne zadania czyszczenia przestarzałych linii'],
          ['`replace=True` (Pełna podmiana)', 'Tak (100% deklaratywne running == intent)', 'Wysokie przy pominięciu AAA/mgmt w szablonie', 'Pełne szablony wzorcowe + `archive` / checkpoint rollback'],
          ['Zakresowe `replace` / Config Session', 'Tak w ramach funkcji lub transakcji', 'Średnie', 'EOS `configure session` / Junos `commit confirmed`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nornir `napalm_configure(dry_run=True)` zgłasza niepuste diffy ACL/BGP przy każdym uruchomieniu CI mimo braku zmian w intencji',
          causes: [
            'Jinja2 iterowało po nieposortowanych wynikach API NetBox lub obiektach Python `set`, przestawiając kolejność wpisów ACE lub sąsiadów przy każdym renderze.',
            'Lub IOS-XE kanonizuje składnię (np. rozwijając `/24` do `255.255.255.0` czy usuwając domyślne metryki) inaczej niż tekst szablonu.'
          ],
          resolution: [
            'Sortuj wszystkie deterministyczne listy i słowniki w Jinja2 (`| sort`, `| dictsort(by="key")`) oraz dopasuj dokładną kanoniczną składnię CLI zwracaną przez `show running-config`.'
          ]
        },
        {
          symptom: 'Po przełączeniu zadania floty z `replace=False` na `replace=True` przełączniki natychmiast tracą SSH i TACACS+ po zatwierdzeniu',
          causes: [
            'Wzorcowy szablon Jinja2 skupił się na interfejsach L2/L3 i pominął sekcje `ip ssh`, `aaa new-model`, `line vty` lub `crypto pki`, które `configure replace` wyczyściło.'
          ],
          resolution: [
            'Cofnij zmianę przez skonfigurowany wcześniej timer IOS-XE `archive` lub konsolę OOB (`configure replace flash:baseline.cfg force`), następnie umieść 100% bloków Day-0/mgmt/AAA w szablonie i weryfikuj diffy w `dry_run=True`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `StrictUndefined` jest obowiązkowy w sieciowych szablonach konfiguracyjnych Jinja2?',
          a: 'Domyślny `Undefined` w Jinja2 po cichu podstawia puste ciągi za brakujące zmienne. Literówka w `{{ bgp_peer_ip }}` wyrenderuje `neighbor  remote-as 65001` albo `switchport access vlan `, co może przerwać wdrożenie w połowie lub po cichu przypisać domyślny VLAN 1. `StrictUndefined` przerywa renderowanie lokalnie w CI zanim otworzy się jakiekolwiek połączenie SSH.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między `napalm_configure(replace=False)` a `replace=True` i kiedy `replace=True` staje się groźne?',
          a: '`replace=False` scala linie przyrostowo — bezpieczne przy punktowych zmianach, ale nie usuwa osieroconych ACL czy starych tras statycznych. `replace=True` podmienia całą bieżącą konfigurację wyrenderowanym kandydatem, całkowicie eliminując dryf; jednak pominięcie dowolnego bloku AAA, SSH, VRF czy PKI powoduje natychmiastowe usunięcie dostępu zarządzania przez `configure replace`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zapobiec jednoczesnej awarii obu przełączników w parze MLAG/vPC/SVL przy uruchamianiu Nornir `ThreadedRunner`?',
          a: 'Nie uruchamiaj `nr.run()` na całym inwentarzu naraz. Podziel hosty na fale domen awarii (`wave="a"`, `wave="b"`), wykonaj najpierw Wave A, uruchom automatyczną bramkę `napalm_get` / pyATS potwierdzającą stabilność LACP/BGP/MLAG i przerwij przed startem Wave B w razie dowolnego błędu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego poprawny szablon Jinja2 może nadal generować szumiące diffy przy każdym teście `napalm_configure(dry_run=True)`?',
          a: 'Jeśli szablon używa niekanonicznego zapisu CLI (np. `permit tcp any any eq 443`, gdy IOS-XE przechowuje `eq www` inaczej, lub nieposortowanych zbiorów z API), tekst kandydata nigdy nie pokryje się bajt w bajt z `show running-config`. Sortowanie pętli i wyrównanie do kanonicznego wyjścia NOS zapewnia pełną idempotentność.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wymuszenie Jinja2 StrictUndefined i bezpiecznych strażników diffa w Nornir',
        objectives: [
          'Wychwytywać brakujące zmienne hosta na etapie renderowania przez `StrictUndefined`.',
          'Udowodnić deterministyczny wynik szablonu przy losowej kolejności danych wejściowych.'
        ],
        steps: [
          'Uruchom fragment Jinja2 w Pythonie z losowo ułożoną listą `ntp_servers` i potwierdź, że `| sort` gwarantuje identyczny wynik za każdym razem.',
          'Usuń `mgmt_vrf` ze słownika hosta i zweryfikuj, że `StrictUndefined` zgłasza jawny wyjątek przed warstwą transportu.',
          'Zasymuluj `res.diff` zawierający `-router bgp 65001` i potwierdź, że strażnik diffa przerywa zadanie przed wdrożeniem.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: automation / auto-ansible-collections-checkmode
  // =========================================================================
  regTopic(
    'automation',
    'auto-ansible-collections-checkmode',
    {
      title: 'Корпоративні колекції Ansible cisco.ios / arista.eos / paloaltonetworks.panos: Check-Mode дифи та ідемпотентні Resource Modules',
      designBrief: 'Застосовуйте декларативні Ansible Network Resource Modules (merged/replaced/overridden/gathered) замість сирих текстових правок *_config, враховуйте сліпі зони check-mode і безпечно захищайте коміти PAN-OS.',
      overview: 'Застарілі плейбуки Ansible `ios_config` / `eos_config` спираються на крихке зіставлення текстових блоків, яке залишає осиротілі рядки або повідомляє про хибні зміни. Сучасні сертифіковані колекції Ansible (`cisco.ios`, `arista.eos`, `paloaltonetworks.panos`) надають схемно-орієнтовані Resource Modules із структурованими станами (`merged`, `replaced`, `overridden`, `deleted`, `gathered`, `rendered`, `parsed`) та попереднім переглядом `--check --diff` — у поєднанні з точним розумінням обмежень покриття check-mode і семантики комітів міжмережевих екранів.',
      keyConcepts: [
        {
          term: 'Стани Resource Modules (`merged`, `replaced`, `overridden`, `gathered`)',
          detail: '`merged` додає/оновлює лише оголошені атрибути; `replaced` повністю замінює конфігурацію *перелічених* екземплярів ресурсу (напр. `GigabitEthernet1/0/1`); `overridden` ВИДАЛЯЄ всі неперелічені екземпляри на пристрої (небезпечно для `l3_interfaces`, якщо mgmt не змодельовано!); `gathered` експортує живі структуровані факти YAML безпосередньо в Git.'
        },
        {
          term: 'Межі покриття Check-Mode (`--check --diff`)',
          detail: 'Resource Modules точно обчислюють структуровані дифи в режимі `--check`, порівнюючи зібрані факти `gathered` із `want`. Навпаки, імперативні модулі `cli_command`, `ios_command` чи `panos_commit_firewall` пропускаються (`skipped`) або не можуть змоделювати валідацію коміту кандидата (`Device > Setup > Operations`) у `--check`.'
        },
        {
          term: 'PAN-OS XML/REST API та механіка блокування комітів',
          detail: 'На відміну від IOS-XE, де рядки конфігу діють негайно, `paloaltonetworks.panos` готує XML-кандидат поверх HTTPS (`provider` або `httpapi`). Зміни НЕ впливають на трафік до запуску `panos_commit_firewall` / `panos_commit_push` — а адміністратори в GUI, які тримають блокування (`Panorama > Commit > Lock Management`), заблокують коміт Ansible без узгодження.'
        },
        {
          term: 'Плагіни з’єднань (`network_cli`, `httpapi`, `netconf`)',
          detail: '`ansible.netcommon.network_cli` керує SSH-терміналом (`cisco.ios`, `arista.eos` CLI); `httpapi` використовує HTTPS JSON-RPC (`arista.eos` eAPI, `arubanetworks.aoscx` REST); `netconf` працює за RFC 6241 XML поверх TCP/830 (`junipernetworks.junos`). Ніколи не зберігайте відкритий `ansible_password` в інвентарі — підставляйте через Vault/OIDC.'
        }
      ],
      architectureDetails: [
        'Запобігання аваріям `state: overridden` через аудит `gathered`: перед переведенням будь-якої продуктивної ролі з `merged` на `overridden` (особливо на `ios_vlans`, `ios_l3_interfaces` чи `eos_bgp_address_family`) спершу виконайте `state: gathered` і узгодьте 100% активних інтерфейсів/VLAN — включно з `Loopback0`, SVI аплайнків і портами керування — у змінних Source of Truth.',
        'Робочий цикл Check-Mode і валідації кандидата на PAN-OS: в автоматизації Palo Alto (`paloaltonetworks.panos`) адміністратори GUI керують політиками в `Policies > Security` та `Panorama > Commit > Push to Devices`. Плейбуки мають готувати об’єкти/правила через `panos_security_rule`, захищати `panos_commit_firewall` умовою `when: not ansible_check_mode` і перевіряти готовність через `panos_check_firewall` перед комітом.',
        'Передумови та попередження про операційний ризик: запуск `ios_l3_interfaces` або `eos_l2_interfaces` зі станом `state: overridden`, коли недокументований апланк чи OOB-інтерфейс відсутній у `host_vars`, миттєво видалить його IP/VLAN і розірве керування. Так само запуск `--check` без `--diff` приховує, які саме інтерфейси чи правила будуть видалені.',
        'Детермінований відкат: для IOS-XE/EOS вмикайте `backup: yes` на `*_config` або знімайте передзмінний знімок через `ios_config` / `eos_config` (`save_when: modified` виконуйте лише після проходження постперевірок, лишаючи `startup-config` чистим для відновлення перезавантаженням!). На PAN-OS зберігайте резервну копію (`panos_export`) і відкочуйте через `load config version` або GUI `Device > Setup > Operations > Revert to last saved configuration`.'
      ],
      cliTitles: [
        'Ідемпотентні Resource Modules (cisco.ios та arista.eos) із Check-Mode Diff Gate',
        'Плейбук Palo Alto PAN-OS для ідемпотентних політик безпеки та захищеного коміту'
      ],
      expected: 'Simulated evidence (offline lab model): запуск `ansible-playbook site-net.yml --check --diff` друкує точні структуровані YAML-дифи до/після для `ios_l3_interfaces` (`state: replaced`) без зміни `running-config` пристрою, а `panos_commit_firewall` коректно позначається як `skipping` при `ansible_check_mode == true`, водночас показуючи підготовлені додання правил.',
      comparisonTable: {
        title: 'Стани Ansible Resource Modules і радіус ураження',
        headers: ['Стан', 'Поведінка щодо оголошених елементів', 'Поведінка щодо неоголошених елементів', 'Рівень ризику'],
        rows: [
          ['`merged`', 'Додає/оновлює лише вказані ключі', 'Залишаються без змін', 'Низький (безпечний інкрементальний)'],
          ['`replaced`', 'Замінює всі підатрибути переліченого елемента (напр. 1 інтерфейсу)', 'Неперелічені інтерфейси/VLAN не чіпає', 'Середній (локальна заміна)'],
          ['`overridden`', 'Замінює всі перелічені елементи', 'ВИДАЛЯЄ всі неперелічені інтерфейси/VLAN!', 'Високий (вимагає 100% покриття базовою лінією)'],
          ['`gathered`', 'Експорт живого стану у форматі Ansible YAML лише для читання', 'Змін не вноситься', 'Нульовий (ідеально для аудиту дрейфу та онбордингу)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виконання `ios_l3_interfaces` зі станом `state: overridden` під час дрібного додавання VLAN миттєво обриває доступ керування до комутатора',
          causes: [
            '`state: overridden` наказує Ansible забезпечити перелічений список як ЄДИНІ L3-інтерфейси на пристрої — видаляючи `Loopback0`, керуючий SVI `Vlan99` чи `Mgmt-intf`, оскільки їх забули в плейбуку.'
          ],
          resolution: [
            'Використовуйте `state: replaced` при зміні окремих інтерфейсів, або спершу вивантажте повний baseline через `state: gathered` і захистіть керуючі інтерфейси в `host_vars`.'
          ]
        },
        {
          symptom: 'Ansible `--check` завершився з `failed=0`, але реальний запуск у продакшені впав на `panos_commit_firewall` із помилкою `Commit failed: another administrator holds a lock`',
          causes: [
            '`panos_commit_firewall` був пропущений у `--check`, і `--check` не виявляє активних блокувань Panorama/GUI або семантичних помилок перехресних правил.'
          ],
          resolution: [
            'Запускайте передперевірку `panos_check_firewall`, координуйте блокування Panorama/GUI (`Commit > Lock Management`) і виконуйте завдання `validate` (`show jobs id`) на стенді/Panorama до продакшену.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть критичну операційну різницю між `state: replaced` та `state: overridden` в Ansible Network Resource Modules.',
          a: '`state: replaced` обмежує повну заміну стану суворо тими екземплярами ресурсу, які перелічено в плейбуку (наприклад, оновлюючи всі параметри IPv4/IPv6 на `GigabitEthernet1/0/1` і не чіпаючи решту портів). `state: overridden` робить плейбук єдиною істиною для всього типу ресурсів на всьому пристрої — стираючи IP-адреси чи VLAN на будь-якому непереліченому інтерфейсі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `ansible-playbook --check` може повернути нуль помилок, але все одно приховувати критичну помилку конфігурації?',
          a: 'Модулі на кшталт `command`, `cli_command` чи `panos_commit_firewall` пропускаються в check-mode або не можуть симулювати серверну семантичну перевірку коміту (наприклад, дубльовані Router-ID, спільні блокування об’єктів у Panorama чи залежні задачі, яким потрібні змінні з пропущених кроків). Check-mode перевіряє синтаксис і дифи ресурсів, а не повну прийнятість площиною керування.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `save_when: modified` у `ios_config`/`eos_config` потрібно відкладати до проходження післязмінної перевірки?',
          a: 'Якщо зміна обриває віддалену досяжність керування, а ви автоматично зберегли `running-config` у `startup-config`, плановий перезапуск чи живлення завантажить зламану конфігурацію. Відкладення `copy running startup` до успіху перевірок pyATS/досяжності зберігає `startup-config` як миттєву страховку відкату перезавантаженням.',
          difficulty: 'Principal'
        },
        {
          q: 'Як безпечно перевести існуючий brownfield-парк комутаторів під керування ідемпотентних Ansible Resource Modules?',
          a: 'Запустіть плейбук лише для читання зі станом `state: gathered` по всіх ресурсних модулях (`interfaces`, `l2_interfaces`, `l3_interfaces`, `vlans`, `bgp_global`), щоб вивантажити живий стан у структурований YAML, закомітьте його в Git як `host_vars`, а потім проженіть `--check --diff` для підтвердження нульових небажаних змін перед увімкненням застосування.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: порівняння станів Resource Modules і поведінки Check-Mode офлайн',
        objectives: [
          'Розрізнити вплив `merged`, `replaced` і `overridden` через `ansible-playbook --check --diff`.',
          'Безпечно блокувати завдання коміту, коли `ansible_check_mode` дорівнює true.'
        ],
        steps: [
          'Виконайте `cisco.ios.ios_l3_interfaces` зі станом `state: gathered` проти одноразового віртуального IOS-XE (або огляньте вивід `state: rendered` офлайн).',
          'Протестуйте `state: replaced` проти `state: overridden` із `--check --diff` на списку інтерфейсів без `Loopback0` і зафіксуйте попередження про запропоноване видалення.',
          'Підтвердьте, що `when: not ansible_check_mode` коректно пропускає задачі коміту під час сухого прогону.'
        ]
      }
    },
    {
      title: 'Korporacyjne kolekcje Ansible cisco.ios / arista.eos / paloaltonetworks.panos: diffy Check-Mode i idempotentne Resource Modules',
      designBrief: 'Stosuj deklaratywne Ansible Network Resource Modules (merged/replaced/overridden/gathered) zamiast surowych edycji tekstowych *_config, uwzględniaj luki pokrycia check-mode i bezpiecznie bramkuj commity PAN-OS.',
      overview: 'Starsze playbooki Ansible `ios_config` / `eos_config` polegają na kruchym dopasowywaniu bloków tekstu, które zostawia osierocone linie lub zgłasza fałszywe zmiany. Nowoczesne certyfikowane kolekcje Ansible (`cisco.ios`, `arista.eos`, `paloaltonetworks.panos`) wprowadzają oparte na schematach Resource Modules obsługujące stany strukturalne (`merged`, `replaced`, `overridden`, `deleted`, `gathered`, `rendered`, `parsed`) oraz podgląd `--check --diff` — przy zachowaniu pełnej świadomości luk trybu check i semantyki zatwierdzania zapór.',
      keyConcepts: [
        {
          term: 'Stany Resource Modules (`merged`, `replaced`, `overridden`, `gathered`)',
          detail: '`merged` dodaje/aktualizuje tylko zadeklarowane atrybuty; `replaced` wymienia pełną konfigurację *wskazanych* instancji zasobu (np. `GigabitEthernet1/0/1`); `overridden` USUWA wszelkie niewskazane instancje na urządzeniu (groźne dla `l3_interfaces`, jeśli mgmt nie jest zamodelowane!); `gathered` eksportuje żywe fakty YAML prosto do Git.'
        },
        {
          term: 'Granice pokrycia Check-Mode (`--check --diff`)',
          detail: 'Resource Modules precyzyjnie wyliczają strukturalne diffy w trybie `--check`, porównując fakty `gathered` z `want`. Odwrotnie, moduły imperatywne jak `cli_command`, `ios_command` czy `panos_commit_firewall` pomijają wykonanie (`skipped`) lub nie symulują walidacji commita kandydata (`Device > Setup > Operations`) w `--check`.'
        },
        {
          term: 'PAN-OS XML/REST API i mechanizm blokad commita',
          detail: 'W odróżnieniu od IOS-XE, gdzie linie CLI działają od razu, `paloaltonetworks.panos` przygotowuje kandydujący XML przez HTTPS (`provider` lub `httpapi`). Zmiany NIE wpływają na ruch do czasu uruchomienia `panos_commit_firewall` / `panos_commit_push` — a administratorzy GUI trzymający blokadę (`Panorama > Commit > Lock Management`) zablokują commit Ansible bez koordynacji.'
        },
        {
          term: 'Wtyczki połączeń (`network_cli`, `httpapi`, `netconf`)',
          detail: '`ansible.netcommon.network_cli` steruje terminalem SSH (`cisco.ios`, `arista.eos` CLI); `httpapi` używa HTTPS JSON-RPC (`arista.eos` eAPI, `arubanetworks.aoscx` REST); `netconf` komunikuje się przez RFC 6241 XML na TCP/830 (`junipernetworks.junos`). Nigdy nie przechowuj jawnego `ansible_password` w inwentarzu — wstrzykuj go przez Vault/OIDC.'
        }
      ],
      architectureDetails: [
        'Zapobieganie awariom `state: overridden` dzięki audytowi `gathered`: przed przełączeniem roli produkcyjnej z `merged` na `overridden` (szczególnie w `ios_vlans`, `ios_l3_interfaces` czy `eos_bgp_address_family`) uruchom najpierw `state: gathered` i uzgodnij 100% aktywnych interfejsów/VLAN-ów — włącznie z `Loopback0`, SVI uplinków i portami zarządzania — w zmiennych Source of Truth.',
        'Cykl Check-Mode i walidacji kandydata PAN-OS: w automatyzacji Palo Alto (`paloaltonetworks.panos`) administratorzy GUI zarządzają regułami w `Policies > Security` i `Panorama > Commit > Push to Devices`. Playbooki powinny przygotowywać obiekty/reguły przez `panos_security_rule`, bramkować `panos_commit_firewall` warunkiem `when: not ansible_check_mode` oraz sprawdzać gotowość przez `panos_check_firewall` przed zatwierdzeniem.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: uruchomienie `ios_l3_interfaces` lub `eos_l2_interfaces` ze stanem `state: overridden`, gdy nieudokumentowany uplink lub port OOB nie figuruje w `host_vars`, natychmiast skasuje jego adres IP/VLAN i odetnie zarządzanie. Analogicznie, uruchomienie `--check` bez `--diff` ukrywa, które konkretnie interfejsy lub reguły zostałyby usunięte.',
        'Deterministyczny rollback: w IOS-XE/EOS włącz `backup: yes` dla `*_config` lub wykonuj migawkę przedzmianową (`save_when: modified` uruchamiaj dopiero po przejściu testów pozmianowych, zachowując czysty `startup-config` jako ratunek przy restarcie!). Na PAN-OS zapisuj kopię przedzmianową (`panos_export`) i przywracaj przez `load config version` lub GUI `Device > Setup > Operations > Revert to last saved configuration`.'
      ],
      cliTitles: [
        'Idempotentne Resource Modules (cisco.ios i arista.eos) z bramką Check-Mode Diff',
        'Playbook Palo Alto PAN-OS dla idempotentnych polityk bezpieczeństwa i bramkowanego commita'
      ],
      expected: 'Simulated evidence (offline lab model): uruchomienie `ansible-playbook site-net.yml --check --diff` drukuje dokładne strukturalne diffy YAML przed/po dla `ios_l3_interfaces` (`state: replaced`) bez modyfikacji `running-config` urządzenia, a `panos_commit_firewall` poprawnie przechodzi w `skipping`, gdy `ansible_check_mode == true`, pokazując jednocześnie przygotowane reguły.',
      comparisonTable: {
        title: 'Stany Ansible Resource Modules i promień rażenia',
        headers: ['Stan', 'Zachowanie wobec zadeklarowanych pozycji', 'Zachowanie wobec niezadeklarowanych pozycji', 'Poziom ryzyka'],
        rows: [
          ['`merged`', 'Dodaje/aktualizuje tylko wskazane klucze', 'Pozostają nietknięte', 'Niski (bezpieczny przyrostowo)'],
          ['`replaced`', 'Wymienia wszystkie podatrybuty wskazanej pozycji (np. 1 interfejsu)', 'Niewskazane interfejsy/VLAN-y nietknięte', 'Średni (wymiana w zakresie)'],
          ['`overridden`', 'Wymienia wszystkie wskazane pozycje', 'USUWA wszystkie niewskazane interfejsy/VLAN-y!', 'Wysoki (wymaga 100% pokrycia bazą)'],
          ['`gathered`', 'Eksport żywego stanu do Ansible YAML tylko do odczytu', 'Brak zmian na urządzeniu', 'Zerowy (idealny do audytu dryfu i wdrożeń)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wykonanie `ios_l3_interfaces` ze stanem `state: overridden` podczas drobnego dodania VLAN-u natychmiast przerywa łączność zarządzania z przełącznikiem',
          causes: [
            '`state: overridden` nakazuje Ansible egzekwować zadeklarowaną listę jako JEDYNE interfejsy L3 na urządzeniu — kasując `Loopback0`, SVI zarządzania `Vlan99` lub `Mgmt-intf`, ponieważ pominięto je w playbooku.'
          ],
          resolution: [
            'Stosuj `state: replaced` przy zmianie pojedynczych interfejsów lub wyeksportuj najpierw pełną bazę przez `state: gathered` i zabezpiecz interfejsy zarządzania w `host_vars`.'
          ]
        },
        {
          symptom: 'Ansible `--check` przeszedł z `failed=0`, jednak właściwe uruchomienie produkcyjne zawiodło na `panos_commit_firewall` z błędem `Commit failed: another administrator holds a lock`',
          causes: [
            '`panos_commit_firewall` został pominięty w `--check`, a tryb `--check` nie wykrywa aktywnych blokad Panorama/GUI ani semantycznych błędów między regułami.'
          ],
          resolution: [
            'Uruchom wstępną kontrolę `panos_check_firewall`, skoordynuj blokady Panorama/GUI (`Commit > Lock Management`) i wykonaj zadanie `validate` (`show jobs id`) na środowisku testowym/Panorama przed pushowaniem na produkcję.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij kluczową różnicę operacyjną między `state: replaced` a `state: overridden` w Ansible Network Resource Modules.',
          a: '`state: replaced` ogranicza pełną wymianę stanu wyłącznie do konkretnych instancji zasobów wymienionych w playbooku (np. resetując wszystkie atrybuty IPv4/IPv6 na `GigabitEthernet1/0/1` i nie ruszając pozostałych portów). `state: overridden` narzuca playbook jako jedyną prawdę dla całego typu zasobu na urządzeniu — usuwając adresy IP lub VLAN-y na każdym niewymienionym interfejsie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `ansible-playbook --check` może zwrócić zero błędów, a mimo to ukrywać krytyczny błąd konfiguracji?',
          a: 'Moduły takie jak `command`, `cli_command` czy `panos_commit_firewall` pomijają wykonanie w trybie check lub nie symulują walidacji semantycznej commita po stronie urządzenia (np. zduplikowanych Router-ID, współdzielonych blokad obiektów Panorama czy zależnych zadań wymagających zmiennych z pominiętych kroków). Check-mode sprawdza składnię i diffy zasobów, nie pełną akceptację płaszczyzny sterowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zapis `save_when: modified` w `ios_config`/`eos_config` powinien zostać wstrzymany aż po przejściu testów pozmianowych?',
          a: 'Jeśli zmiana odetnie zdalny dostęp zarządzania, a konfiguracja `running-config` zostanie automatycznie zapisana do `startup-config`, zaplanowany restart lub zanik zasilania podniesie zepsutą konfigurację. Wstrzymanie `copy running startup` aż po przejściu testów pyATS/osiągalności zachowuje `startup-config` jako natychmiastową siatkę bezpieczeństwa rollbacku sprzętowego.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak bezpiecznie włączyć istniejącą flotę przełączników brownfield pod idempotentne zarządzanie Ansible Resource Modules?',
          a: 'Uruchom playbook tylko do odczytu ze stanem `state: gathered` dla wszystkich modułów zasobów (`interfaces`, `l2_interfaces`, `l3_interfaces`, `vlans`, `bgp_global`), aby zrzucić żywy stan do strukturalnego YAML, zatwierdź go w Git jako `host_vars`, a następnie sprawdź przez `--check --diff` brak niezamierzonych różnic przed egzekwowaniem zmian.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: porównanie stanów Resource Modules i zachowania Check-Mode offline',
        objectives: [
          'Rozróżnić skutki `merged`, `replaced` oraz `overridden` za pomocą `ansible-playbook --check --diff`.',
          'Bezpiecznie bramkować akcje commita, gdy `ansible_check_mode` ma wartość true.'
        ],
        steps: [
          'Uruchom `cisco.ios.ios_l3_interfaces` ze stanem `state: gathered` wobec jednorazowego wirtualnego IOS-XE (lub zbadaj wyjście `state: rendered` offline).',
          'Przetestuj `state: replaced` vs `state: overridden` z `--check --diff` na liście interfejsów bez `Loopback0` i zaobserwuj ostrzeżenie o proponowanym usunięciu.',
          'Potwierdź, że `when: not ansible_check_mode` czysto pomija zadania commita podczas próbnych przebiegów.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: automation / auto-terraform-cloud-net-state
  // =========================================================================
  regTopic(
    'automation',
    'auto-terraform-cloud-net-state',
    {
      title: 'Блокування стану Terraform / OpenTofu, віддалені бекенди, рефакторинг moved і виявлення дрейфу для хмарного транзиту',
      designBrief: 'Захищайте стан хмарних Transit Gateway та ExpressRoute/Direct Connect віддаленим блокуванням і prevent_destroy, рефакторте адреси модулів через блоки moved/import без простоїв та автоматизуйте пошук дрейфу через plan.',
      overview: 'У хмарних мережах (AWS Transit Gateway, Direct Connect VIF, Azure Virtual WAN, GCP Cloud Router) стан Terraform/OpenTofu зв’язує декларативний HCL із живими ресурсами SDN. Необережне перейменування модуля або одночасний запуск двох CI-завдань без блокування стану може запланувати `destroy` + `recreate` продуктивних Transit Gateway — спричинивши миттєву мультирегіональну аварію. Старші інженери керують заблокованим і зашифрованим віддаленим станом, застосовують декларативні блоки `moved` / `import` для рефакторингу без простою, захищають ядро транзиту через `prevent_destroy` і запускають планові перевірки дрейфу `plan -detailed-exitcode`.',
      keyConcepts: [
        {
          term: 'Віддалені бекенди, блокування стану та шифрування',
          detail: 'Ніколи не зберігайте `.tfstate` у Git (містить чутливі BGP MD5-ключі, PSK і карти IP). Тримайте стан у версіонованих віддалених бекендах (`s3` із нативним `use_lockfile = true` / DynamoDB або `azurerm` blob lease), щоб паралельні конвеєри серіалізувалися коректно. OpenTofu 1.7+ нативно підтримує клієнтське AES-GCM шифрування файлів стану та планів.'
        },
        {
          term: 'Рефакторинг без простою (`moved {}` та `import {}`)',
          detail: 'Перейменування ресурсу чи перенесення окремих вкладень VPC/TGW усередину багаторазового `module` змінює адресу у стані. Без блока `moved { from = ... to = ... }` Terraform планує ЗНИЩИТИ живе з’єднання та створити нове! `import {}` декларативно підхоплює ручні ресурси зі стану без ризикованих клієнтських мутацій старого `terraform import`.'
        },
        {
          term: 'Запобіжники життєвого циклу (`prevent_destroy` і `create_before_destroy`)',
          detail: 'Додавання `lifecycle { prevent_destroy = true }` до критичних ресурсів `aws_ec2_transit_gateway`, `aws_dx_gateway` чи `azurerm_express_route_circuit` змушує `terraform plan` негайно перерватися з явною помилкою замість пропонування перестворення — блокуючи випадкові аварії через зміну незмінних атрибутів (CIDR чи ASN).'
        },
        {
          term: 'Автоматизоване виявлення дрейфу (`-detailed-exitcode`)',
          detail: 'Плановий CI-крон виконує `terraform plan -input=false -refresh-only -detailed-exitcode` (або повний `plan`). Код виходу `0` = дрейфу немає, `1` = помилка API/автентифікації, `2` = виявлено ручні позапланові правки в консолі (сповіщення й відкриття PR на розгляд; ніколи не запускайте сліпий auto-apply поверх активного аварійного фіксу!).'
        }
      ],
      architectureDetails: [
        'Сегментація стану за радіусом ураження: ніколи не кладіть усю глобальну мережу AWS/Azure в один монолітний файл стану! Діліть стан за шарами й доменами відмови: `01-core-transit-tgw` (змінюється рідко, суворий `prevent_destroy`), `02-inspection-fw` та порегіональні/поокремі `03-spoke-vpcs`, з’єднані через `terraform_remote_state` або data sources.',
        'Цілісність збереженого плану (`-out=tfplan`): схвалений план PR може розійтися з реальністю, якщо хтось змінить маршрути в консолі або зіллє інший PR до `apply`. Прив’язуйте CI `apply` виключно до криптографічно хешованого артефакту плану (`terraform apply -input=false tfplan`), створеного під час рев’ю PR.',
        'Передумови та попередження про операційний ризик: запуск `terraform force-unlock <LOCK_ID>` без попередньої перевірки того, що жоден інший CI-раннер чи інженер активно не виконує `apply`, призведе до split-brain запису стану та осиротіння хмарних транзитних шлюзів. Так само зміна незмінних полів (напр. `amazon_side_asn` або `vpc_id`) без `prevent_destroy` планує мовчазне видалення та перестворення.',
        'Детермінований відкат: увімкніть версіонування об’єктів у бакеті S3/Azure Storage для стану, щоб пошкоджені метадані можна було відновити до точного попереднього знімка (`aws s3api list-object-versions`). Оскільки `terraform apply` не відкочує автоматично частково невдалий хмарний запуск, тримайте файли стану компактними по шарах і зберігайте `terraform show -json tfplan` перед зміною для точного компенсаційного відкату.'
      ],
      cliTitles: [
        'Заблокований віддалений стан, захист prevent_destroy і рефакторинг moved/import',
        'Шлюз інспекції плану CI проти деструктивних дій на транзиті та крон дрейфу'
      ],
      expected: 'Simulated evidence (offline lab model): `terraform plan -detailed-exitcode` повертає код `2`, коли `moved {}` переміщує `aws_ec2_transit_gateway.core` у `module.transit_hub`, показуючи `0 to add, 0 to change, 0 to destroy` (`# has moved to ...`), а JSON-шлюз плану звітує `SAFE_ADD_UPDATE` і блокує будь-які операції `delete`/`replace` на захищених транзитних шлюзах.',
      comparisonTable: {
        title: 'Механізми безпеки стану Terraform / OpenTofu',
        headers: ['Механізм', 'Призначення', 'Запобігає аварії, коли...'],
        rows: [
          ['Блокування віддаленого стану', 'Серіалізує запис стану між раннерами/інженерами', 'Два PR зливаються одночасно й намагаються правити одну таблицю маршрутів TGW'],
          ['Блок `moved {}`', 'Декларативно переприв’язує адресу стану в Git', 'Рефакторинг плоских файлів HCL у перевикористовувані модулі без перестворення живих ресурсів'],
          ['`prevent_destroy = true`', 'Перериває план при спробі видалення/заміни', 'Хтось змінює незмінний атрибут на кшталт `amazon_side_asn` чи `vpc_id`'],
          ['`plan -detailed-exitcode` + `jq`', 'Розрізняє чистоту (0), помилку (1) і дрейф/зміну (2)', 'Плановий крон виявляє позапланові ручні правки UDR/SG у консолі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після перейменування модуля Terraform із `module "tgw_eu"` на `module "transit_eu"` `terraform plan` планує знищення живого Transit Gateway і всіх 40 вкладень VPC',
          causes: [
            'Terraform відстежує ресурси у `.tfstate` за повним шляхом модуля; перейменування змушує Terraform вважати старий шлях осиротілим (`destroy`), а новий — відсутнім (`create`).'
          ],
          resolution: [
            'Додайте блок `moved { from = module.tgw_eu to = module.transit_eu }`, запустіть `terraform plan` і перевірте `0 to destroy` перед застосуванням.',
            'Тримайте `lifecycle { prevent_destroy = true }` на базових транзитних ресурсах, щоб подібна помилка падала миттєво ще під час планування.'
          ]
        },
        {
          symptom: 'Усі хмарні мережеві конвеєри падають із `Error acquiring the state lock` після аварійного завершення CI-раннера посеред плану',
          causes: [
            'Завершений процес залишив застаріле блокування у віддаленому бекенді (`s3` `.tflock` / DynamoDB / Azure Blob lease).'
          ],
          resolution: [
            'Перевірте за логами CI/CD, що жодне завдання реально не виконується для цього ключа стану (`Who` + часова мітка `Created` у повідомленні про блокування).',
            'Лише підтвердивши нуль активних записів, виконайте `terraform force-unlock <LOCK_ID>` і чисто перезапустіть `terraform plan`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому рефакторинг імен каталогів або модулів Terraform може спричинити катастрофічну відмову мережі та як `moved {}` цьому запобігає?',
          a: 'Terraform зберігає ресурси в `.tfstate` за точною HCL-адресою (`module.old.aws_ec2_transit_gateway.main`). Перейменування модуля змушує Terraform трактувати стару адресу як видалену, а нову — як абсолютно нову, плануючи знищення й перестворення живого TGW/VPN. Блок `moved { from = ... to = ... }` оновлює вказівник у стані на місці без жодних API-мутацій хмарної інфраструктури.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому єдиний монолітний файл `.tfstate` є антипатерном для корпоративних хмарних мереж?',
          a: 'Один файл стану зчеплює критичну спільну інфраструктуру (Transit Gateway, Direct Connect, Inspection Firewalls) із динамічними spoke-мережами VPC/Subnets. Блокування чи помилка в одному spoke блокують усі регіони, оновлення стану через API триває хвилини, а будь-який ризик apply зачіпає весь глобальний хребет. Поділ стану за рівнями й регіонами чітко обмежує радіус ураження.',
          difficulty: 'Senior'
        },
        {
          q: 'Що повинен робити плановий крон виявлення дрейфу, коли `terraform plan -detailed-exitcode` повертає код виходу `2`?',
          a: 'Він має надіслати сповіщення мережевій команді та відкрити тікет/PR із точним JSON-дифом — НІКОЛИ не запускайте `terraform apply -auto-approve` автоматично! Код `2` під час інциденту може позначати навмисний екстрений обхід маршруту в консолі, застосований черговими інженерами, який auto-apply миттєво зітре посеред аварії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `terraform apply` завжди повинен використовувати збережений артефакт плану (`tfplan`), створений під час рев’ю, замість повторного планування?',
          a: 'Між схваленням PR і злиттям/виконанням зовнішній дрейф у консолі чи оновлення залежних модулів можуть перетворити невинне оновлення маршруту на деструктивну заміну ресурсу. Виконання саме перевіреного артефакту `tfplan` гарантує детермінований результат.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: безпечний рефакторинг HCL із moved {} та перевірка JSON-шлюзів плану офлайн',
        objectives: [
          'Довести, що `moved {}` переприв’язує адреси стану з `0 to destroy`.',
          'Протестувати CI-шлюз `-detailed-exitcode` + `jq` на безпечному та деструктивному планах.'
        ],
        steps: [
          'У тимчасовому локальному каталозі з `terraform_data` (або `null_resource`) створіть `terraform_data.hub` і виконайте `terraform apply -auto-approve`.',
          'Перейменуйте його на `terraform_data.core_hub` БЕЗ `moved {}`, запустіть `terraform plan` і спостерігайте пропозицію destroy + create.',
          'Додайте `moved { from = terraform_data.hub to = terraform_data.core_hub }`, повторіть `terraform plan -detailed-exitcode` і підтвердьте `0 to destroy`.'
        ]
      }
    },
    {
      title: 'Blokowanie stanu Terraform / OpenTofu, zdalne backendy, refaktoryzacja moved i wykrywanie dryfu dla tranzytu chmurowego',
      designBrief: 'Chroń stan chmurowych Transit Gateway oraz ExpressRoute/Direct Connect zdalnymi blokadami i prevent_destroy, refaktoryzuj adresy modułów blokami moved/import bez przestojów i automatyzuj detekcję dryfu opartą na planie.',
      overview: 'W sieciach chmurowych (AWS Transit Gateway, Direct Connect VIF, Azure Virtual WAN, GCP Cloud Router) stan Terraform/OpenTofu wiąże deklaratywny HCL z żywymi zasobami SDN. Nieostrożna zmiana nazwy modułu lub równoległe uruchomienie dwóch zadań CI bez blokady stanu może zaplanować `destroy` + `recreate` produkcyjnych Transit Gateway — wywołując natychmiastową awarię wieloregionową. Starsi inżynierowie zarządzają zablokowanym i szyfrowanym stanem zdalnym, używają deklaratywnych bloków `moved` / `import` do bezprzerwowej refaktoryzacji, chronią rdzeń tranzytu przez `prevent_destroy` i cyklicznie sprawdzają dryf przez `plan -detailed-exitcode`.',
      keyConcepts: [
        {
          term: 'Zdalne backendy, blokowanie stanu i szyfrowanie',
          detail: 'Nigdy nie trzymaj `.tfstate` w Git (zawiera wrażliwe klucze BGP MD5, PSK i mapy IP). Przechowuj stan w wersjonowanych zdalnych backendach (`s3` z natywnym `use_lockfile = true` / DynamoDB lub `azurerm` blob lease), aby równoległe potoki serializowały zapis. OpenTofu 1.7+ natywnie wspiera klienckie szyfrowanie AES-GCM plików stanu i planów.'
        },
        {
          term: 'Refaktoryzacja bez przestoju (`moved {}` i `import {}`)',
          detail: 'Zmiana nazwy zasobu lub przeniesienie osobnych załączników VPC/TGW do wielokrotnego użycia `module` zmienia adres w stanie. Bez bloku `moved { from = ... to = ... }` Terraform zaplanuje ZNISZCZENIE żywego połączenia i utworzenie nowego! `import {}` deklaratywnie wciąga zasoby utworzone ręcznie do stanu bez ryzykownych mutacji starego CLI `terraform import`.'
        },
        {
          term: 'Zabezpieczenia cyklu życia (`prevent_destroy` i `create_before_destroy`)',
          detail: 'Dodanie `lifecycle { prevent_destroy = true }` do krytycznych zasobów `aws_ec2_transit_gateway`, `aws_dx_gateway` lub `azurerm_express_route_circuit` wymusza przerwanie `terraform plan` jawnym błędem zamiast proponowania podmiany — blokując przypadkowe awarie po zmianie niezmiennych atrybutów (CIDR czy ASN).'
        },
        {
          term: 'Zautomatyzowane wykrywanie dryfu (`-detailed-exitcode`)',
          detail: 'Harmonogramowany cron CI wykonuje `terraform plan -input=false -refresh-only -detailed-exitcode` (lub pełny `plan`). Kod wyjścia `0` = brak dryfu, `1` = błąd API/uwierzytelniania, `2` = wykryto ręczne pozaprogowe zmiany w konsoli (alarm i otwarcie PR do przeglądu; nigdy ślepy auto-apply na trwający ratunek incydentowy!).'
        }
      ],
      architectureDetails: [
        'Segmentacja stanu według promienia rażenia: nigdy nie pakuj całej globalnej sieci AWS/Azure do jednego monolitycznego pliku stanu! Rozdziel stan na warstwy i domeny awarii: `01-core-transit-tgw` (rzadkie zmiany, ścisłe `prevent_destroy`), `02-inspection-fw` oraz per-region/per-spoke `03-spoke-vpcs` łączone przez `terraform_remote_state` lub data sources.',
        'Integralność zapisanego planu (`-out=tfplan`): zaakceptowany plan PR może się zdezaktualizować, jeśli ktoś zmieni trasy w konsoli lub zmerguje inny PR przed `apply`. Powiąż etap CI `apply` wyłącznie z kryptograficznie zahashowanym artefaktem zapisanego planu (`terraform apply -input=false tfplan`) wygenerowanym podczas przeglądu PR.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wykonanie `terraform force-unlock <LOCK_ID>` bez uprzedniego potwierdzenia, że żaden inny runner CI ani inżynier aktywnie nie wykonuje `apply`, doprowadzi do zapisu split-brain stanu i osierocenia bramek tranzytowych. Podobnie edycja niezmiennych pól (jak `amazon_side_asn` czy `vpc_id`) bez `prevent_destroy` po cichu zaplanuje usunięcie i odtworzenie.',
        'Deterministyczny rollback: włącz wersjonowanie obiektów na buckecie S3/Azure Storage ze stanem, aby uszkodzone metadane przywrócić do dokładnej poprzedniej wersji (`aws s3api list-object-versions`). Ponieważ `terraform apply` nie cofa automatycznie częściowo nieudanego wdrożenia w chmurze, utrzymuj małe pliki stanu per warstwa i przechowuj `terraform show -json tfplan` przed aplikacją.'
      ],
      cliTitles: [
        'Zablokowany zdalny stan, strażnik prevent_destroy oraz refaktoryzacja moved/import',
        'Bramka inspekcji planu CI blokująca destrukcyjne akcje na tranzycie i cron dryfu'
      ],
      expected: 'Simulated evidence (offline lab model): `terraform plan -detailed-exitcode` zwraca kod `2`, gdy `moved {}` przenosi `aws_ec2_transit_gateway.core` do `module.transit_hub`, wykazując `0 to add, 0 to change, 0 to destroy` (`# has moved to ...`), a bramka JSON planu raportuje `SAFE_ADD_UPDATE`, blokując wszelkie operacje `delete`/`replace` na chronionych bramkach tranzytowych.',
      comparisonTable: {
        title: 'Mechanizmy bezpieczeństwa stanu Terraform / OpenTofu',
        headers: ['Mechanizm', 'Przeznaczenie', 'Zapobiega awarii, gdy...'],
        rows: [
          ['Blokowanie zdalnego stanu', 'Serializuje zapisy stanu między runnerami/inżynierami', 'Dwa PR mergują się jednocześnie i próbują zmienić tę samą tablicę tras TGW'],
          ['Blok `moved {}`', 'Deklaratywnie przepina adres stanu w Git', 'Refaktoryzujesz płaskie pliki HCL w moduły wielokrotnego użytku bez odtwarzania żywych zasobów'],
          ['`prevent_destroy = true`', 'Przerywa plan przy propozycji usunięcia/podmiany', 'Zmieniono niezmienny atrybut, taki jak `amazon_side_asn` lub `vpc_id`'],
          ['`plan -detailed-exitcode` + `jq`', 'Rozróżnia brak zmian (0), błąd (1) i dryf/zmianę (2)', 'Cron wykrywania dryfu wychwytuje ręczne poprawki UDR/SG w konsoli']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po zmianie nazwy modułu Terraform z `module "tgw_eu"` na `module "transit_eu"` `terraform plan` planuje usunięcie żywego Transit Gateway i wszystkich 40 załączników VPC',
          causes: [
            'Terraform śledzi zasoby w `.tfstate` po pełnej ścieżce modułu; zmiana nazwy sprawia, że stara ścieżka wygląda na usuniętą (`destroy`), a nowa na brakującą (`create`).'
          ],
          resolution: [
            'Dodaj blok `moved { from = module.tgw_eu to = module.transit_eu }`, uruchom `terraform plan` i potwierdź `0 to destroy` przed zastosowaniem.',
            'Utrzymuj `lifecycle { prevent_destroy = true }` na kluczowych zasobach tranzytowych, aby taki błąd zatrzymał się natychmiast podczas planowania.'
          ]
        },
        {
          symptom: 'Wszystkie potoki sieci chmurowych zawodzą błędem `Error acquiring the state lock` po awaryjnym ubiciu runnera CI w trakcie planu',
          causes: [
            'Zabity runner zostawił nieaktualny wpis blokady w zdalnym backendzie (`s3` `.tflock` / DynamoDB / dzierżawa Azure Blob).'
          ],
          resolution: [
            'Sprawdź w logach CI/CD, czy żadne zadanie faktycznie nie działa na tym kluczu stanu (`Who` + znacznik czasu `Created` w komunikacie blokady).',
            'Dopiero po potwierdzeniu braku aktywnych zapisów uruchom `terraform force-unlock <LOCK_ID>` i powtórz czysto `terraform plan`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego refaktoryzacja nazw katalogów lub modułów Terraform potrafi wywołać katastrofalną awarię sieci i jak `moved {}` przed tym chroni?',
          a: 'Terraform przechowuje zasoby w `.tfstate` pod dokładnym adresem HCL (`module.old.aws_ec2_transit_gateway.main`). Zmiana nazwy modułu powoduje, że Terraform uznaje stary adres za usunięty, a nowy za zupełnie świeży — planując zniszczenie i odtworzenie produkcyjnego TGW/VPN. Blok `moved { from = ... to = ... }` aktualizuje wskaźnik stanu w miejscu przy zerowej liczbie mutacji API w chmurze.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego pojedynczy monolityczny plik `.tfstate` jest antywzorcem w korporacyjnej sieci chmurowej?',
          a: 'Jeden plik stanu sprzęga krytyczną infrastrukturę wspólną (Transit Gateway, Direct Connect, Inspection Firewalls) z często zmienianymi sieciami spoke VPC/Subnets. Blokada lub błąd w jednym spoke zatrzymuje wszystkie regiony, odświeżanie stanu trwa minuty, a każde ryzyko apply dotyczy całego globalnego szkieletu. Podział stanu według warstw i regionów ogranicza promień rażenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Co powinien zrobić harmonogramowy cron detekcji dryfu, gdy `terraform plan -detailed-exitcode` zwróci kod wyjścia `2`?',
          a: 'Powinien zaalarmować zespół sieciowy i otworzyć zgłoszenie/PR pokazujące dokładny diff JSON — NIGDY nie uruchamiać automatycznie `terraform apply -auto-approve`! Kod `2` w trakcie incydentu może odzwierciedlać celowe awaryjne obejście trasy w konsoli wykonane przez dyżurnego inżyniera, które auto-apply cofnęłoby w środku awarii.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `terraform apply` musi zawsze używać zapisanego artefaktu planu (`tfplan`) wygenerowanego przy przeglądzie zamiast ponownego planowania?',
          a: 'Między akceptacją PR a mergem/wdrożeniem zewnętrzny dryf w konsoli lub aktualizacje modułów mogą zmienić planowane operacje z niewinnej aktualizacji trasy na destrukcyjną podmianę zasobu. Wykonanie dokładnie zweryfikowanego `tfplan` gwarantuje deterministyczny wynik.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: bezpieczna refaktoryzacja HCL z moved {} i bramki JSON planu offline',
        objectives: [
          'Udowodnić, że `moved {}` przenosi adresy stanu przy `0 to destroy`.',
          'Przetestować bramkę CI `-detailed-exitcode` + `jq` na symulowanym planie bezpiecznym oraz destrukcyjnym.'
        ],
        steps: [
          'W tymczasowym katalogu lokalnym z `terraform_data` (lub `null_resource`) utwórz `terraform_data.hub` i wykonaj `terraform apply -auto-approve`.',
          'Zmień nazwę na `terraform_data.core_hub` BEZ `moved {}`, uruchom `terraform plan` i zaobserwuj proponowane usunięcie i utworzenie.',
          'Dodaj `moved { from = terraform_data.hub to = terraform_data.core_hub }`, powtórz `terraform plan -detailed-exitcode` i potwierdź `0 to destroy`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 6: automation / auto-netbox-graphql-webhooks
  // =========================================================================
  regTopic(
    'automation',
    'auto-netbox-graphql-webhooks',
    {
      title: 'Запити NetBox GraphQL, Config Contexts, Webhooks -> узгодження FastAPI та контроль схем',
      designBrief: 'Усуньте вузькі місця N+1 REST API через одноразові запити NetBox GraphQL, керуйте ієрархією злиття Config Contexts, перевіряйте підписи HMAC-SHA512 вебхуків у FastAPI та застосовуйте контракти Pydantic/валідаторів до генерації конфігурацій.',
      overview: 'Використання NetBox виключно як пасивної таблиці IP знецінює його як активне Джерело Істини (Source of Truth). Старші архітектори автоматизації витягують повні топології пристроїв, інтерфейси, сесії BGP та зведені Config Contexts за єдиний запит GraphQL, підтримують чистоту даних за допомогою NetBox Custom Validators і схем Pydantic та зв’язують Event Rules/Webhooks NetBox із перевіреними HMAC воркерами FastAPI, що згладжують сплески й узгоджують лише зачеплені пристрої.',
      keyConcepts: [
        {
          term: 'GraphQL проти проблеми REST N+1',
          detail: 'Формування конфігурації leaf-комутатора через REST API часто вимагає 10+ ланцюжкових пагінованих викликів (пристрої -> інтерфейси -> IP-адреси -> VLAN -> VRF -> кабелі -> BGP). NetBox GraphQL (`/graphql/`) отримує точний вкладений граф об’єктів для всього майданчика за ОДИН POST-запит лише для читання.'
        },
        {
          term: 'Ієрархія Config Contexts і семантика злиття',
          detail: 'Config Contexts (`Customization > Config Contexts` у UI NetBox) прив’язують структуровані метадані JSON/YAML (NTP, syslog, карти QoS, BGP-спільноти) за Region, Site, Role, Platform або Tag із числовим `weight` (`1000` перевизначає `500`). Словники глибоко зливаються, тоді як списки конкатенуються — остерігайтеся однакових значень `weight`, що породжують недетерміновані перевизначення!'
        },
        {
          term: 'Event Rules, Webhooks і підписи HMAC-SHA512',
          detail: 'Event Rules NetBox (`Operations > Integrations > Event Rules` і `Webhooks`) відправляють JSON-події при `created`/`updated`/`deleted` із фільтрами (напр. `status == "active"`). Отримувачі ПОВИННІ перевіряти заголовок `X-Hook-Signature` HMAC-SHA512 через константне в часі порівняння `hmac.compare_digest()` перед довірою до будь-якого запиту.'
        },
        {
          term: 'Асинхронний воркер FastAPI та злиття сплесків (Debouncing)',
          detail: 'Ніколи не запускайте блокуючі SSH/Nornir зміни всередині HTTP-обробника вебхука! Негайно повертайте `202 Accepted` із FastAPI після перевірки HMAC, валідуйте схему через Pydantic і ставте `(device_id, event_seq)` у дебаунс-чергу, щоб масовий CSV-імпорт у NetBox стискався в один чистий ідемпотентний прогін на пристрій.'
        }
      ],
      architectureDetails: [
        'Гігієна схем через Custom Validators та Pydantic: сміття на вході в NetBox породжує зламані конфігурації маршрутизаторів. Поєднуйте NetBox `CUSTOM_VALIDATORS` (відхилення ролей `core`/`leaf` без Loopback0 або некоректних значень MTU під час збереження) із суворою валідацією Pydantic у споживачі до запуску Jinja2.',
        'Робота з конкурентною та невпорядкованою доставкою вебхуків: два швидкі редагування пристрою (`правка 1: VLAN 10`, `правка 2: VLAN 20`) можуть доставити вебхук #2 трохи раніше #1 під час HTTP-повторів. Ніколи не застосовуйте дельти сліпо із JSON-знімка вебхука — трактуйте вебхук виключно як легкий тригер (`"узгодити leaf-01"`), а далі повторно вичитуйте актуальний авторитетний стан через GraphQL!',
        'Передумови та попередження про операційний ризик: прив’язка вебхука безпосередньо до продакшн-застосування конфігурацій без умов Event Rule (`status == "active"`, `role in [...]`) чи ручного затвердження Change Control означає, що випадкова помилка в GUI NetBox миттєво піде на живі комутатори! Завжди спрямовуйте прод-вебхуки на створення GitOps PR або вимагайте `custom_fields.auto_remediate == true` + валідацію Batfish.',
        'Детермінований відкат: увімкніть NetBox Change Logging (`ObjectChange`) для аудиту точних дифіів атрибутів до/після (`prechange_data` проти `postchange_data`) з прив’язкою до актора. Якщо правка в NetBox спричинила хибну генерацію конфігу, відкотіть знімок об’єкта в NetBox або Git PR наміру і перезапустіть ідемпотентне узгодження.'
      ],
      cliTitles: [
        'Запит NetBox GraphQL за один раундтрип і захист схеми Pydantic (Python)',
        'Приймач вебхуків FastAPI із перевіркою HMAC-SHA512 -> дебаунс-черга (Python)'
      ],
      expected: 'Simulated evidence (offline lab model): єдиний запит GraphQL повертає повний `device_list` + `config_context` + вкладені `interfaces` за 1 HTTP-виклик (замість 10+ сторінок REST); FastAPI перевіряє `X-Hook-Signature` за допомогою `hmac.compare_digest()`, повертає `202 Accepted` для `status=active` і відхиляє підроблені запити кодом HTTP `401`.',
      comparisonTable: {
        title: 'Порівняння шаблонів інтеграції з NetBox',
        headers: ['Шаблон', 'Кількість API-запитів (50 пристроїв)', 'Узгодженість / Актуальність', 'Оптимальне застосування'],
        rows: [
          ['Ланцюжкові виклики REST', '50–300+ пагінованих GET', 'Схильний до дрейфу пагінації під час читання', 'Точкові CRUD-записи окремих об’єктів'],
          ['Запит GraphQL (`/graphql/`)', '1 POST-запит', 'Узгоджене читання вкладених дерев за один запит', 'Генерація конфігурацій і побудова інвентарю'],
          ['Прямий пуш із тіла вебхука', '0 запитів (лише push)', 'Ламається при невпорядкованих HTTP-повторах', 'Антипатерн для продуктивних конфіг-пушів'],
          ['HMAC-вебхук -> повторне читання GraphQL', '1 запит на дебаунсовану задачу', 'Завжди авторитетно та стійко до сплесків', 'Подієві тригери Git PR або автоматичного узгодження']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два комутатори на одному майданчику отримують різні списки Syslog/NTP із Config Context або несподіване перевизначення після додавання нового контексту',
          causes: [
            'Обидва Config Contexts створено з однаковим `weight` (типово `1000`), що робить порядок злиття неоднозначним, або один контекст використав список, очікуючи перезапис замість конкатенації, яку виконує NetBox.'
          ],
          resolution: [
            'Призначайте чіткі монотонні ваги (`100` Global, `500` Region, `1000` Site, `2000` Role/Device) у `Customization > Config Contexts` та перевіряйте підсумковий контекст на вкладці Device > Config Context у UI чи через GraphQL.'
          ]
        },
        {
          symptom: 'Масовий імпорт IP-префіксів із CSV у NetBox викликає 400 вебхуків за 3 секунди, поклавши воркер автоматизації та надіславши часткові конфіги на пристрої',
          causes: [
            'Обробник вебхуків синхронно виконував SSH-запити в межах HTTP-запиту без чергування/дебаунсу І спирався на сирий JSON вебхука замість повторного читання авторитетного стану.'
          ],
          resolution: [
            'Негайно повертайте `202 Accepted` після перевірки HMAC, об’єднуйте дубльовані події `(device_id)` за 10–30-секундним вікном дебаунсу в Redis/Celery і повторно запитуйте стан через GraphQL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому воркер автоматизації на вебхуках повинен трактувати тіло вебхука NetBox лише як сигнал і повторно запитувати NetBox GraphQL перед генерацією конфігу?',
          a: 'HTTP-вебхуки можуть надходити не по черзі під час мережевих повторів або не містити щойно змінених суміжних об’єктів (напр. кабелів чи Config Contexts). Використання вебхука виключно як автентифікованого сигналу («узгодити пристрій X») і повторне читання актуального стану через GraphQL гарантують детермінований рендеринг без станів гонитви.',
          difficulty: 'Principal'
        },
        {
          q: 'Як NetBox GraphQL усуває проблему пагінації та N+1 у REST API, і який нюанс залишається?',
          a: 'GraphQL дозволяє клієнту запросити точні вкладені поля (`devices -> interfaces -> ip_addresses -> vrf` + `config_context`) одним HTTP-запитом, скорочуючи десятки викликів до одного. Однак занадто широкі GraphQL-запити без `filters` на тисячах пристроїв можуть вичерпати RAM воркера NetBox — завжди фільтруйте за `site`, `role` або `status`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому під час перевірки заголовка `X-Hook-Signature` у FastAPI необхідна функція `hmac.compare_digest()`?',
          a: 'Звичайне порівняння рядків (`==`) переривається на першому незбіжному байті, відкриваючи канал витоку за часом (timing side-channel). `hmac.compare_digest()` працює за сталий час по HMAC-SHA512 хешу сирих байтів запиту (`await request.body()`), захищаючи від атак за часом та похибок повторної серіалізації JSON.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому небезпека підключення вебхуків NetBox напряму до негайного продуктивного запуску `netmiko`/`scrapli` без шлюзу Git/Batfish?',
          a: 'Випадкова одруківка оператора у веб-GUI NetBox (передчасне збереження `status: active` чи хибний BGP ASN) миттєво доставляє неперевірені зміни на живі маршрутизатори без код-рев’ю, перегляду дифу чи перевірки цифровим двійником. Продуктивні вебхуки повинні створювати GitOps PR або запускати попередньо перевірені пайплайни.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: локальна перевірка контрактів Pydantic для GraphQL і підписів HMAC вебхука',
        objectives: [
          'Переконатися, що Pydantic v2 блокує відсутні `ntp_servers` чи некоректний CIDR до рендерингу.',
          'Протестувати перевірку HMAC-SHA512 у FastAPI для валідного й підробленого payload вебхука.'
        ],
        steps: [
          'Запустіть `DeviceContract` локально на валідному мок-JSON та з `ntp_servers=["10.0.0.1"]` (лише 1 сервер), переконавшись, що `ValidationError` зупиняє рендеринг.',
          'Обчисліть HMAC-SHA512 підпис над тестовим JSON у Python, надішліть POST до маршруту `/hooks/netbox` через `TestClient` і перевірте `202` проти `401` при зміні 1 байта.'
        ]
      }
    },
    {
      title: 'Zapytania NetBox GraphQL, Config Contexts, Webhooks -> uzgadnianie FastAPI i egzekwowanie schematów',
      designBrief: 'Wyeliminuj wąskie gardła N+1 REST API pojedynczymi zapytaniami NetBox GraphQL, zarządzaj hierarchią scalania Config Contexts, weryfikuj podpisy HMAC-SHA512 webhooków w FastAPI oraz narzucaj kontrakty Pydantic/walidatorów przed renderowaniem konfiguracji.',
      overview: 'Traktowanie NetBox wyłącznie jako pasywnego arkusza IP marnuje jego wartość jako aktywnego Source of Truth (SoT). Starsi architekci automatyzacji pobierają pełne topologie urządzeń, interfejsy, sesje BGP i scalone Config Contexts w jednym zapytaniu GraphQL, dbają o czystość danych przez NetBox Custom Validators i schematy Pydantic oraz spinają Event Rules/Webhooks NetBox z weryfikowanymi przez HMAC workerami FastAPI, które wygładzają piki i uzgadniają wyłącznie zmienione urządzenia.',
      keyConcepts: [
        {
          term: 'GraphQL vs problem REST N+1',
          detail: 'Zbudowanie konfiguracji przełącznika leaf przez REST API często wymaga ponad 10 łańcuchowych stronicowanych wywołań (urządzenia -> interfejsy -> adresy IP -> VLAN-y -> VRF-y -> kable -> BGP). NetBox GraphQL (`/graphql/`) pobiera dokładny zagnieżdżony graf obiektów całej lokalizacji w JEDNYM żądaniu POST tylko do odczytu.'
        },
        {
          term: 'Hierarchia Config Contexts i semantyka scalania',
          detail: 'Config Contexts (`Customization > Config Contexts` w UI NetBox) dołączają strukturalne metadane JSON/YAML (NTP, syslog, mapy QoS, społeczności BGP) po Region, Site, Role, Platform lub Tag z wagą liczbową `weight` (`1000` nadpisuje `500`). Słowniki scalają się głęboko, natomiast listy się konkatenują — uważaj na identyczne wartości `weight` powodujące niedeterministyczne nadpisania!'
        },
        {
          term: 'Event Rules, Webhooks i podpisy HMAC-SHA512',
          detail: 'Event Rules NetBox (`Operations > Integrations > Event Rules` i `Webhooks`) wysyłają ładunki JSON przy zdarzeniach `created`/`updated`/`deleted` pasujących do filtrów (np. `status == "active"`). Odbiorcy MUSZĄ zweryfikować nagłówek `X-Hook-Signature` HMAC-SHA512 stałoczasowym `hmac.compare_digest()` zanim zaufają ładunkowi.'
        },
        {
          term: 'Asynchroniczny worker FastAPI i scalanie serii zdarzeń (Debouncing)',
          detail: 'Nigdy nie uruchamiaj blokujących operacji SSH/Nornir wewnątrz obsługi HTTP webhooka! Zwróć natychmiast `202 Accepted` z FastAPI po weryfikacji HMAC, zwaliduj schemat przez Pydantic i wrzuć `(device_id, event_seq)` do kolejki z debouncingiem, aby masowy import CSV w NetBox połączył się w jedno czyste idempotentne uzgodnienie na urządzenie.'
        }
      ],
      architectureDetails: [
        'Higiena schematów przez Custom Validators i Pydantic: śmieci na wejściu do NetBox generują błędne konfiguracje routerów. Łącz NetBox `CUSTOM_VALIDATORS` (odrzucające role `core`/`leaf` bez Loopback0 albo niepoprawne wartości MTU przy zapisie) ze ścisłą walidacją Pydantic w konsumencie zanim ruszy renderowanie Jinja2.',
        'Obsługa współbieżnego i nieuporządkowanego dostarczania webhooków: dwie szybkie edycje urządzenia (`edycja 1: VLAN 10`, `edycja 2: VLAN 20`) mogą dostarczyć webhook #2 chwilę przed #1 podczas ponowień HTTP. Nigdy nie nakładaj zmian ślepo z zrzutu JSON webhooka — traktuj webhook wyłącznie jako lekki wyzwalacz (`"uzgodnij leaf-01"`), po czym pobierz aktualny autorytatywny stan przez GraphQL!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: podpięcie webhooka bezpośrednio do produkcyjnego wypychania konfiguracji bez warunków Event Rule (`status == "active"`, `role in [...]`) lub ręcznej akceptacji Change Control sprawia, że literówka w GUI NetBox natychmiast trafia na żywe przełączniki! Zawsze kieruj produkcyjne webhooki do otwierania GitOps PR lub wymagaj `custom_fields.auto_remediate == true` + walidacji Batfish.',
        'Deterministyczny rollback: włącz NetBox Change Logging (`ObjectChange`), aby audytować dokładne diffy atrybutów przed/po (`prechange_data` vs `postchange_data`) z przypisaniem aktora. Jeśli edycja w NetBox wywołała błędne wyrenderowanie konfiguracji, przywróć migawkę obiektu w NetBox lub cofnij PR intencji w Git i powtórz idempotentne uzgadnianie.'
      ],
      cliTitles: [
        'Pojedyncze zapytanie NetBox GraphQL i strażnik schematu Pydantic (Python)',
        'Odbiornik webhooków FastAPI z weryfikacją HMAC-SHA512 -> kolejka z debouncingiem (Python)'
      ],
      expected: 'Simulated evidence (offline lab model): pojedyncze zapytanie GraphQL zwraca pełną listę `device_list` + `config_context` + zagnieżdżone `interfaces` w 1 wywołaniu HTTP (zamiast 10+ stron REST); FastAPI weryfikuje `X-Hook-Signature` za pomocą `hmac.compare_digest()`, zwraca `202 Accepted` dla `status=active` i odrzuca zmodyfikowane ciała kodem HTTP `401`.',
      comparisonTable: {
        title: 'Porównanie wzorców konsumpcji NetBox',
        headers: ['Wzorzec', 'Wywołania API (50 urządzeń)', 'Spójność / Świeżość', 'Optymalne użycie'],
        rows: [
          ['Łańcuchowe wywołania REST', '50–300+ stronicowanych GET', 'Podatne na dryf stronicowania w locie', 'Punktowe operacje CRUD pojedynczych obiektów'],
          ['Zapytanie GraphQL (`/graphql/`)', '1 zapytanie POST', 'Spójny odczyt zagnieżdżonych drzew w jednym wywołaniu', 'Generowanie konfiguracji i inwentaryzacja'],
          ['Bezpośredni push z treści webhooka', '0 zapytań (tylko push)', 'Zawodzi przy nieuporządkowanych ponowieniach HTTP', 'Antywzorzec dla wdrożeń produkcyjnych'],
          ['Webhook HMAC -> ponowny odczyt GraphQL', '1 zapytanie na zgrupowane zadanie', 'Zawsze autorytatywne i odporne na piki', 'Wyzwalane zdarzeniami PR Git lub uzgadnianie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa przełączniki w tej samej lokalizacji otrzymują różne listy Syslog/NTP z Config Context lub niespodziewane nadpisanie po dodaniu nowego kontekstu',
          causes: [
            'Oba Config Contexts utworzono z identycznym `weight` (domyślnie `1000`), co daje niejednoznaczną kolejność scalania, albo jeden kontekst użył listy, oczekując nadpisania zamiast konkatenacji stosowanej przez NetBox.'
          ],
          resolution: [
            'Przydzielaj wyraźne monotoniczne wagi (`100` Global, `500` Region, `1000` Site, `2000` Role/Device) w `Customization > Config Contexts` i sprawdzaj wynikowy kontekst w zakładce Device > Config Context w UI lub przez GraphQL.'
          ]
        },
        {
          symptom: 'Masowy import prefiksów CSV w NetBox wywołuje 400 zdarzeń webhook w 3 sekundy, kładąc workera automatyzacji i wysyłając niepełne konfiguracje na urządzenia',
          causes: [
            'Obsługa webhooka wykonywała synchroniczne operacje SSH w ramach żądania HTTP bez kolejkowania/debouncingu ORAZ bazowała na surowym JSON webhooka zamiast ponownego odczytu stanu.'
          ],
          resolution: [
            'Zwracaj natychmiast `202 Accepted` po walidacji HMAC, łącz zduplikowane zdarzenia `(device_id)` w 10–30-sekundowym oknie debouncingu w Redis/Celery i pobieraj autorytatywny stan przez GraphQL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego worker automatyzacji sterowany webhookami powinien traktować payload webhooka NetBox wyłącznie jako wyzwalacz i ponownie odpytać NetBox GraphQL przed renderowaniem?',
          a: 'Dostarczanie webhooków HTTP może przyjść w zaburzonej kolejności podczas ponowień lub pomijać świeżo zmienione obiekty powiązane (jak kable czy Config Contexts). Traktowanie webhooka tylko jako uwierzytelnionego sygnału („uzgodnij urządzenie X”) i ponowne pobranie bieżącego stanu przez GraphQL gwarantuje deterministyczne renderowanie bez wyścigów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak NetBox GraphQL rozwiązuje problem stronicowania i N+1 w REST API oraz jakie zastrzeżenie nadal obowiązuje?',
          a: 'GraphQL pozwala klientowi wskazać dokładne zagnieżdżone pola (`devices -> interfaces -> ip_addresses -> vrf` + `config_context`) w jednym żądaniu HTTP, redukując dziesiątki zapytań do jednego. Jednak zbyt szerokie zapytania GraphQL bez `filters` dla tysięcy urządzeń potrafią wyczerpać RAM workera NetBox — zawsze filtruj po `site`, `role` lub `status`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przy sprawdzaniu nagłówka `X-Hook-Signature` w FastAPI wymagana jest funkcja `hmac.compare_digest()`?',
          a: 'Zwykłe porównanie łańcuchów (`==`) kończy się przy pierwszym niezgodnym bajcie, otwierając kanał boczny czasu (timing side-channel). `hmac.compare_digest()` działa w stałym czasie na skrócie HMAC-SHA512 wyliczonym z surowych bajtów żądania (`await request.body()`), chroniąc przed atakami czasowymi i błędami ponownej serializacji JSON.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko niesie podpięcie webhooków NetBox bezpośrednio do natychmiastowego produkcyjnego uruchomienia `netmiko`/`scrapli` bez bramki Git/Batfish?',
          a: 'Przypadkowa literówka operatora w web GUI NetBox (przedwczesny zapis `status: active` lub błędny BGP ASN) natychmiast wypycha nieprzetestowane zmiany na produkcyjne routery bez code review, podglądu diffa ani weryfikacji cyfrowym bliźniakiem. Produkcyjne webhooki powinny otwierać GitOps PR lub wyzwalać wstępnie weryfikowane potoki.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: lokalna walidacja kontraktów Pydantic dla GraphQL i podpisów HMAC webhooków',
        objectives: [
          'Potwierdzić, że Pydantic v2 wyłapuje brakujące `ntp_servers` lub błędne CIDR przed renderowaniem.',
          'Przetestować weryfikację HMAC-SHA512 w FastAPI wobec poprawnego i zmodyfikowanego ładunku webhooka.'
        ],
        steps: [
          'Uruchom `DeviceContract` lokalnie z poprawnym mock-JSON oraz z `ntp_servers=["10.0.0.1"]` (tylko 1 serwer), potwierdzając zatrzymanie renderowania przez `ValidationError`.',
          'Wylicz podpis HMAC-SHA512 dla przykładowego JSON w Pythonie, wyślij POST na ścieżkę `/hooks/netbox` przez `TestClient` i sprawdź `202` vs `401` przy zmianie 1 bajtu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 7: automation / auto-batfish-prechange-verification
  // =========================================================================
  regTopic(
    'automation',
    'auto-batfish-prechange-verification',
    {
      title: 'Передзмінна верифікація цифровим двійником Batfish: сумісність сесій BGP та перевірки матриць досяжності',
      designBrief: 'Математично моделюйте мульти-вендорні конфігурації BGP, OSPF та ACL до деплою через диференційні знімки pybatfish, перевіряючи нуль зламаних сесій, відсутність затінених правил ACL і збереження критичних матриць досяжності.',
      overview: 'Перевірки синтаксису (`terraform validate` / рендеринг Jinja) не можуть показати, чи новий route-map BGP випадково не створить «чорну діру» для хмарних префіксів, або чи змінений ACL не затінить критичне правило. Batfish будує точну, незалежну від вендора математичну модель RIB, FIB, площин керування BGP/OSPF та пакетних фільтрів виключно зі статичних конфігурацій пристроїв — даючи CI/CD-конвеєрам змогу перевіряти 100% інваріантів досяжності за секунди без підняття важких VM чи стендів.',
      keyConcepts: [
        {
          term: 'Симуляція control-plane і data-plane на основі знімків (Snapshots)',
          detail: 'Batfish завантажує каталог сирих мультивендорних конфігів (`configs/*.cfg`) разом з опційними `batfish/external_bgp_announcements.json` та `layer1_topology.json`, парсячи Cisco IOS/NX-OS, Arista EOS, Juniper Junos та Palo Alto PAN-OS у єдиний незалежний граф пересилання.'
        },
        {
          term: 'Перевірки сумісності та стану сесій BGP',
          detail: '`bf.q.bgpSessionCompatibility()` виявляє розбіжні remote AS, пропущений `update-source` та конфлікти автентифікації ще *до* запуску маршрутизації. `bf.q.bgpSessionStatus()` перевіряє, чи кожна запланована сесія eBGP/iBGP переходить у `ESTABLISHED` у симульованій топології (`NOT_ESTABLISHED` чи помилки `UNIQUE_MATCH` миттєво блокують PR).'
        },
        {
          term: 'Диференційна досяжність (`differentialReachability`)',
          detail: 'Порівняння `snapshot="candidate"` із `reference_snapshot="baseline"` обчислює математичну різницю множин усіх можливих 5-кортежів IP-пакетів (`srcIps`, `dstIps`, `applications`) по всій мережі — викриваючи будь-який потік, який раніше доходив до продакшену, а тепер відкидається чи виходить через несподіваний шлюз.'
        },
        {
          term: 'Аналіз ACL / фільтрів (`searchFilters` і `testFilters`)',
          detail: '`bf.q.filterLineReachability()` математично виявляє повністю затінені або надлишкові правила ACL/міжмережевого екрана, а `testFilters()` + `searchFilters(action="DENY")` доводять, що запропонований ACL пропускає схвалений TLS/моніторинг і блокує несанкціоноване горизонтальне переміщення ще до злиття.'
        }
      ],
      architectureDetails: [
        'Закриття прогалин зовнішнього моделювання (`external_bgp_announcements.json` і `layer1_topology.json`): Batfish не може симулювати пірів, чиї конфігурації відсутні у знімку (наприклад, маршрутизатори провайдера чи AWS Direct Connect). Подавайте `external_bgp_announcements.json`, щоб симульовані прикордонні маршрутизатори отримували реалістичні зовнішні префікси та точно перевіряли подальше поширення.',
        'Розуміння меж моделі Batfish (чого цифровий двійник НЕ ловить): Batfish перевіряє семантику конфігурацій, конвергенцію RIB/FIB та логіку фільтрів — він НЕ моделює переповнення апаратного ASIC TCAM, деградацію оптики DOM/CRC, баги фрагментації MTU конкретних трансиверів чи програмні дефекти NOS. Поєднуйте передперевірку Batfish із Containerlab або канарейковими хвилями + післязмінним pyATS.',
        'Передумови та попередження про операційний ризик: перш ніж робити `differentialReachability()` обов’язковим блокувальником CI, переконайтеся, що 100% периметрових фаєрволів, L3-комутаторів ядра та типових записів `external_bgp_announcements.json` включено в каталог знімка. Відсутній внутрішній VRF або незмодельований хмарний пір спричиняє хибні вердикти `NO_ROUTE` / `EXITS_NETWORK`, підриваючи довіру інженерів і провокуючи обхід шлюзу.',
        'Детермінований відкат і поведінка CI-шлюзу: Batfish працює виключно в режимі читання (`dry-run` симуляція над знімками) і ніколи не змінює живі пристрої. Якщо знімок-кандидат провалює перевірки `bgpSessionStatus` або `differentialReachability` у CI, миттєво блокуйте злиття PR, виведіть точну трасу пакетів, що впали (`Flow` + `Traces`), і вимагайте явного коміту з виправленням перед повторною оцінкою.'
      ],
      cliTitles: [
        'Ворота диференційної досяжності та BGP pybatfish перед зміною (Python / pytest)',
        'Аудит затінення ACL і досяжності фільтрів у Batfish (Python)'
      ],
      expected: 'Simulated evidence (offline lab model): `validate_candidate_snapshot()` проходить `bgpSessionStatus` (`0` рядків не в `ESTABLISHED`), підтверджує досяжність `TCP/5432` зі статусом `SUCCESS` і чисто завершується, коли `differentialReachability` повертає порожній DataFrame; внесення помилкового `deny tcp any any eq 5432` у кандидатський ACL зриває `assert not reach.empty` і `assert diff.empty` із вказівкою точного пристрою та рядка ACL.',
      comparisonTable: {
        title: 'Порівняння методів передзмінної верифікації мережі',
        headers: ['Метод', 'Швидкість (50 вузлів)', 'Охоплення', 'Ключове обмеження'],
        rows: [
          ['Синтаксичний / YAML Lint', '< 2 секунд', 'Лише форматування та типи схеми', 'Сліпий до петель маршрутизації, втрат BGP і затінення ACL'],
          ['Цифровий двійник Batfish', '5–20 секунд', 'Повний математичний простір RIB/FIB/BGP/OSPF/ACL', 'Не моделює апаратний TCAM, оптику чи баги прошивок NOS'],
          ['Containerlab (cEOS/FRR/vJunos)', '2–10 хвилин', 'Реальний control-plane NOS і Linux dataplane', 'Тестує лише ті зонди, що ви явно запустили; висока RAM на 50+ вузлів'],
          ['Canary + живі зонди pyATS', '5–15 хвилин', 'Реальний ASIC + оптика + живий трафік', 'Зачіпає 1 живий домен відмови (вимагає цифрового двійника перед собою!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Batfish `bgpSessionStatus()` звітує `NOT_ESTABLISHED` (`NO_LOCAL_IP` / `HALF_OPEN`) на прикордонному маршрутизаторі, що піриться з AWS Direct Connect, хоча конфіг валідний',
          causes: [
            'Віддалений маршрутизатор належить провайдеру чи хмарі, чия конфігурація відсутня в `configs/`, тому Batfish не має іншого кінця сесії для з’єднання.'
          ],
          resolution: [
            'Визначте вузли `isp_border` / `aws_dx` або передайте `batfish/external_bgp_announcements.json` + `isp_config.json` у знімок, щоб Batfish точно змоделював зовнішні eBGP-анонси.'
          ]
        },
        {
          symptom: '`differentialReachability()` несподівано проходить після видалення маршруту критичної підмережі, пропускаючи збій філії',
          causes: [
            'Знімок-кандидат містив широкий маршрут за замовчуванням `0.0.0.0/0` на Інтернет-фаєрвол, тож трафік до зниклої підмережі філії збігся з `0.0.0.0/0` (`EXITS_NETWORK`) замість `NO_ROUTE`!'
          ],
          resolution: [
            'Перевіряйте явні `PathConstraints(endLocation=...)` і наявність маршрутів `routes()` (`bf.q.routes(network="10.80.0.0/16")`) для кожного критичного агрегату філій чи хмари замість опори лише на вердикт `SUCCESS`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `differentialReachability` у Batfish перевіряє зміну мережі глибше, ніж запуск 20 ICMP-пінгів у Containerlab?',
          a: 'Тести ping перевіряють лише 20 конкретних пар джерело/призначення, які ви здогадалися написати. Batfish застосовує символьний аналіз BDD по всьому графу FIB та ACL, тестуючи одночасно весь математичний простір 5-кортежів заголовків пакетів між базовим і кандидатським знімками — знаходячи регресії на рідкісних портах чи підмережах за лічені секунди.',
          difficulty: 'Principal'
        },
        {
          q: 'Які критичні режими збоїв можуть пройти повз Batfish і все одно спричинити аварію при розгортанні в продакшені?',
          a: 'Batfish аналізує логіку конфігурації, а не фізичне залізо чи рантайм-баги NOS. Він не виявить переповнення ASIC TCAM, деградацію оптичних рівнів DOM/FEC, невідповідність фізичного дуплекса чи MTU, баги асиметричного стану в конкретній прошивці PAN-OS/IOS-XE або забутий `write memory` перед вимкненням живлення.',
          difficulty: 'Principal'
        },
        {
          q: 'Як `filterLineReachability()` покращує керування міжмережевими екранами й ACL у довгостроковій перспективі?',
          a: 'Давні корпоративні ACL накопичують сотні правил, де старіший широкий permit/deny затінює новіше точкове правило нижче. `filterLineReachability()` математично знаходить повністю затінені та частково недосяжні рядки ще до деплою, підтримуючи чистоту бази правил і виключаючи хибне відчуття захищеності.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `searchFilters()` завжди повинен перевіряти ЯК позитивні дозволи, ТАК і негативні безпекові заборони?',
          a: 'Дозвіл усього (`permit ip any any`) пройде перевірки досяжності, але зруйнує безпеку, тоді як занадто жорстке блокування зламає сервіси. Поєднання `reachability(actions="SUCCESS")` для бізнес-потоків із перевірками `searchFilters(action="PERMIT")` на блокування заборонених адмін-портів (`22`, `3389`, `445`) забезпечує водночас доступність і Zero Trust.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перехоплення затінення ACL і регресії BGP через Batfish Differential Reachability',
        objectives: [
          'Побудувати пару знімків baseline і candidate для двох маршрутизаторів та ACL.',
          'Спостерігати детерміноване падіння CI у `filterLineReachability()` і `differentialReachability()`.'
        ],
        steps: [
          'Запустіть локальний контейнер `batfish/batfish` (`docker run -p 9997:9997 -p 9996:9996 batfish/batfish`) і помістіть два прості конфіги IOS/FRR у `baseline/` та `candidate/`.',
          'У `candidate/` вставте пріоритетніший рядок `deny tcp any 10.40.20.0 0.0.0.255 eq 5432` над чинним `permit` і запустіть аудит-скрипт `pybatfish`.',
          'Переконайтеся, що і `filterLineReachability()` (затінений рядок), і `differentialReachability()` падають із точним трейсбеком, після чого приберіть шкідливе правило й підтвердьте зелений прохід.'
        ]
      }
    },
    {
      title: 'Przedzmianowa weryfikacja cyfrowym bliźniakiem Batfish: zgodność sesji BGP i asercje macierzy osiągalności',
      designBrief: 'Modeluj matematycznie wielodostawcowe konfiguracje BGP, OSPF i ACL przed wdrożeniem za pomocą różnicowych migawek pybatfish, weryfikując zero zepsutych sesji, brak przysłoniętych reguł ACL i zachowanie krytycznych macierzy osiągalności.',
      overview: 'Sprawdzanie składni (`terraform validate` / renderowanie Jinja) nie pokaże, czy nowa route-mapa BGP przypadkiem nie utworzy czarnej dziury dla prefiksów chmurowych ani czy edytowana ACL nie przysłoni kluczowej reguły. Batfish buduje dokładny, niezależny od producenta matematyczny model tablic RIB, FIB, płaszczyzn sterowania BGP/OSPF i filtrów pakietów wyłącznie ze statycznych plików konfiguracyjnych — pozwalając potokom CI/CD sprawdzić 100% niezmienników osiągalności w sekundy bez stawiania ciężkich laboratoriów VM.',
      keyConcepts: [
        {
          term: 'Symulacja płaszczyzny sterowania i danych na bazie migawek (Snapshots)',
          detail: 'Batfish wczytuje katalog surowych konfiguracji wielu producentów (`configs/*.cfg`) wraz z opcjonalnymi `batfish/external_bgp_announcements.json` i `layer1_topology.json`, parsując Cisco IOS/NX-OS, Arista EOS, Juniper Junos i Palo Alto PAN-OS do jednolitego grafu przekazywania.'
        },
        {
          term: 'Testy kompatybilności i statusu sesji BGP',
          detail: '`bf.q.bgpSessionCompatibility()` wychwytuje niezgodne remote AS, brakujący `update-source` i sprzeczne uwierzytelnianie zanim ruszy routing. `bf.q.bgpSessionStatus()` sprawdza, czy każda zamierzona sesja eBGP/iBGP osiąga stan `ESTABLISHED` w symulowanej topologii (`NOT_ESTABLISHED` lub błędy `UNIQUE_MATCH` natychmiast blokują PR).'
        },
        {
          term: 'Różnicowa osiągalność (`differentialReachability`)',
          detail: 'Porównanie `snapshot="candidate"` względem `reference_snapshot="baseline"` wylicza matematyczną różnicę zbiorów wszystkich możliwych 5-krotek pakietów IP (`srcIps`, `dstIps`, `applications`) w całej sieci — ujawniając każdy przepływ, który wcześniej docierał na produkcję, a teraz jest odrzucany lub wychodzi niespodziewanym łączem.'
        },
        {
          term: 'Analiza ACL / filtrów (`searchFilters` i `testFilters`)',
          detail: '`bf.q.filterLineReachability()` identyfikuje całkowicie przysłonięte lub nadmiarowe linie ACL/zapory, a `testFilters()` + `searchFilters(action="DENY")` dowodzą przed mergem, że proponowana ACL przepuszcza zatwierdzony TLS/monitoring i blokuje nieautoryzowany ruch boczny.'
        }
      ],
      architectureDetails: [
        'Domykanie luk modelowania zewnętrznego (`external_bgp_announcements.json` i `layer1_topology.json`): Batfish nie zasymuluje peerów, których konfiguracje nie istnieją w migawce (jak routery ISP czy AWS Direct Connect). Dostarcz `external_bgp_announcements.json`, aby symulowane routery brzegowe otrzymywały realistyczne prefiksy nadrzędne i dokładnie weryfikowały dalszą propagację.',
        'Znajomość granic modelu Batfish (czego cyfrowy bliźniak NIE wykrywa): Batfish weryfikuje semantykę konfiguracji, zbieżność RIB/FIB i logikę filtrów — NIE modeluje przepełnienia sprzętowego ASIC TCAM, degradacji optycznej DOM/CRC, błędów fragmentacji MTU konkretnych wkładek czy błędów oprogramowania NOS. Łącz weryfikację Batfish z Containerlab lub falami kanarkowymi + pozmianowym pyATS.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zanim uznasz `differentialReachability()` za automatyczną blokadę CI, upewnij się, że 100% zapór brzegowych, przełączników rdzenia L3 i domyślnych ogłoszeń `external_bgp_announcements.json` znajduje się w katalogu migawki. Brakujący wewnętrzny VRF lub niezmodelowany peer chmurowy daje fałszywe werdykty `NO_ROUTE` / `EXITS_NETWORK`, podkopując zaufanie do bramki.',
        'Deterministyczny rollback i zachowanie bramki CI: Batfish działa wyłącznie w trybie tylko do odczytu (symulacja `dry-run` na migawkach) i nigdy nie modyfikuje żywych urządzeń. Jeśli migawka kandydata nie przejdzie asercji `bgpSessionStatus` lub `differentialReachability` w CI, natychmiast zablokuj merge PR, wypisz dokładny ślad odrzuconych pakietów (`Flow` + `Traces`) i wymagaj poprawkowego commita przed ponowną oceną.'
      ],
      cliTitles: [
        'Przedzmianowa bramka różnicowej osiągalności i BGP w pybatfish (Python / pytest)',
        'Audyt przysłaniania ACL i osiągalności filtrów w Batfish (Python)'
      ],
      expected: 'Simulated evidence (offline lab model): `validate_candidate_snapshot()` przechodzi `bgpSessionStatus` (`0` wierszy innych niż `ESTABLISHED`), potwierdza osiągalność `TCP/5432` jako `SUCCESS` i kończy się czysto przy pustym DataFrame z `differentialReachability`; dodanie błędnego `deny tcp any any eq 5432` w kandydującej ACL wywala `assert not reach.empty` i `assert diff.empty` wskazując dokładnie blokujące urządzenie i linię ACL.',
      comparisonTable: {
        title: 'Porównanie metod przedzmianowej weryfikacji sieci',
        headers: ['Metoda', 'Szybkość (50 węzłów)', 'Pokrycie', 'Główne ograniczenie'],
        rows: [
          ['Lint składni / YAML', '< 2 sekundy', 'Wyłącznie formatowanie i typy schematu', 'Ślepa na pętle routingu, zaniki BGP i przysłanianie ACL'],
          ['Cyfrowy bliźniak Batfish', '5–20 sekund', 'Pełna matematyczna przestrzeń RIB/FIB/BGP/OSPF/ACL', 'Nie modeluje sprzętowego TCAM, optyki ani błędów firmware NOS'],
          ['Containerlab (cEOS/FRR/vJunos)', '2–10 minut', 'Prawdziwy control-plane NOS i Linux dataplane', 'Sprawdza tylko jawnie zaprogramowane sondy; duży koszt RAM przy 50+ węzłach'],
          ['Canary + żywe sondy pyATS', '5–15 minut', 'Prawdziwy ASIC + optyka + ruch produkcyjny', 'Dotyka 1 rzeczywistej domeny awarii (wymaga najpierw cyfrowego bliźniaka!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Batfish `bgpSessionStatus()` zgłasza `NOT_ESTABLISHED` (`NO_LOCAL_IP` / `HALF_OPEN`) na routerze brzegowym zestawionym z AWS Direct Connect, mimo poprawnej konfiguracji',
          causes: [
            'Zdalny router peera należy do operatora lub chmury, której konfiguracji brakuje w `configs/`, więc Batfish nie ma drugiego końca sesji do sparowania.'
          ],
          resolution: [
            'Zdefiniuj węzły `isp_border` / `aws_dx` lub dostarcz `batfish/external_bgp_announcements.json` + `isp_config.json` w migawce, aby Batfish poprawnie zasymulował zewnętrzne ogłoszenia eBGP.'
          ]
        },
        {
          symptom: '`differentialReachability()` niespodziewanie przechodzi po usunięciu trasy krytycznej podsieci, nie wychwytując awarii oddziału',
          causes: [
            'Migawka kandydata zawierała szeroką trasę domyślną `0.0.0.0/0` w stronę zapory internetowej, więc ruch do usuniętej podsieci oddziałowej dopasował się do `0.0.0.0/0` (`EXITS_NETWORK`) zamiast `NO_ROUTE`!'
          ],
          resolution: [
            'Wymuszaj jawne `PathConstraints(endLocation=...)` oraz istnienie tras `routes()` (`bf.q.routes(network="10.80.0.0/16")`) dla każdego krytycznego agregatu oddziału czy chmury zamiast polegać wyłącznie na statusie `SUCCESS`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `differentialReachability` w Batfish weryfikuje zmianę sieci gruntowniej niż uruchomienie 20 testów ping w Containerlab?',
          a: 'Testy ping sondują tylko te 20 konkretnych par źródło/cel, o których pamiętałeś przy pisaniu skryptu. Batfish używa symbolicznej analizy BDD na całym grafie FIB i ACL, badając równocześnie całą matematyczną przestrzeń 5-krotek nagłówków pakietów pomiędzy migawką bazową a kandydującą — znajdując regresje na nietypowych portach lub podsieciach w kilka sekund.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie krytyczne awarie potrafią prześlizgnąć się obok Batfish i mimo wszystko zepsuć wdrożenie produkcyjne?',
          a: 'Batfish analizuje logikę konfiguracji, nie zaś fizyczny sprzęt ani błędy runtime NOS. Nie wykryje wyczerpania ASIC TCAM, degradacji optycznej DOM/FEC, fizycznego niedopasowania duplex/MTU, błędów asymetrii stanu w konkretnym wydaniu PAN-OS/IOS-XE ani zapomnianego `write memory` przed zanikiem zasilania.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak `filterLineReachability()` poprawia zarządzanie zaporami i listami ACL w dłuższym okresie?',
          a: 'Długowieczne korporacyjne listy ACL gromadzą setki reguł, gdzie wcześniejszy szeroki permit/deny przysłania nowszy szczegółowy wpis poniżej. `filterLineReachability()` przed wdrożeniem matematycznie wskazuje całkowicie przysłonięte i częściowo nieosiągalne linie, utrzymując porządek reguł i eliminując złudne poczucie bezpieczeństwa.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `searchFilters()` musi zawsze sprawdzać ZARÓWNO pozytywne zezwolenia, JAK I negatywne blokady bezpieczeństwa?',
          a: 'Zezwolenie na wszystko (`permit ip any any`) przejdzie asercje osiągalności, łamiąc zgodność bezpieczeństwa, a nadmierne blokowanie zatrzyma aplikacje. Połączenie `reachability(actions="SUCCESS")` dla przepływów biznesowych z testami `searchFilters(action="PERMIT")` blokującymi zakazane porty administracyjne (`22`, `3389`, `445`) egzekwuje zarówno dostępność, jak i Zero Trust.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: wychwytywanie przysłoniętej ACL i regresji BGP za pomocą Batfish Differential Reachability',
        objectives: [
          'Zbudować parę migawek baseline i candidate dla dwóch routerów i listy ACL.',
          'Zaobserwować deterministyczne zatrzymanie CI przez `filterLineReachability()` i `differentialReachability()`.'
        ],
        steps: [
          'Uruchom lokalny kontener `batfish/batfish` (`docker run -p 9997:9997 -p 9996:9996 batfish/batfish`) i umieść dwie proste konfiguracje IOS/FRR w `baseline/` i `candidate/`.',
          'W `candidate/` wstaw wyżej priorytetową linię `deny tcp any 10.40.20.0 0.0.0.255 eq 5432` ponad istniejącym `permit` i uruchom skrypt audytu `pybatfish`.',
          'Potwierdź, że zarówno `filterLineReachability()` (przysłonięta linia), jak i `differentialReachability()` zgłaszają błąd z dokładnym śladem, po czym usuń błędną regułę i potwierdź zielony wynik.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 8: automation / auto-pyats-postchange-gates
  // =========================================================================
  regTopic(
    'automation',
    'auto-pyats-postchange-gates',
    {
      title: 'Автоматизована післязмінна валідація здоров’я з Cisco pyATS / Suzieq Golden Diffs і тригерами відкату',
      designBrief: 'Відокремлюйте задачі розгортання від автоматичної післязмінної перевірки через Cisco pyATS aetest / мультивендорні перевірки Suzieq проти еталонних базових знімків, запускаючи детермінований відкат при порушенні інваріантів.',
      overview: 'Інструменти розгортання (`Ansible`, `Nornir`, `Terraform`) доводять лише те, що API чи CLI прийняли синтаксис (`HTTP 200` / `changed=true`) — і ніколи не гарантують збереження площини пересилання. Старші інженери запускають окремі набори післязмінної валідації на базі **Cisco pyATS / Genie (`aetest`)** або **Suzieq** (`sq-poller` + перевірки Parquet), порівнюючи живий стан BGP, OSPF, EVPN VNI, дельти CRC/відкидань на інтерфейсах та кількість маршрутів із передзмінним еталоном — автоматично запускаючи відкат перед переходом до наступної хвилі робіт.',
      keyConcepts: [
        {
          term: 'Відокремлення рушія пушу від шлюзу верифікації',
          detail: 'Ніколи не дозволяйте тому самому скрипту, що накочував конфіг, оголошувати успіх виключно за кодом виходу SSH. Запускайте незалежне завдання перевірки (`pyATS aetest` або `suzieq` assert) через транспорт лише для читання, вимірюючи реальний операційний стан у площині керування, інтерфейсах L2/L3 і синтетичних шляхах застосунків.'
        },
        {
          term: 'Життєвий цикл pyATS AEtest (`CommonSetup`, `Testcase`, `CommonCleanup`)',
          detail: '`pyATS aetest` структурує мережеві тести на кшталт юніт-тестів ПЗ: `CommonSetup` підключається до пристроїв за `testbed.yaml` і завантажує передзмінний еталон; параметризовані методи `@aetest.test` перевіряють інваріанти по протоколах; `CommonCleanup` чисто роз’єднується й генерує машинозчитувані JSON/HTML-звіти аудиту.'
        },
        {
          term: 'Дельта-перевірки лічильників проти абсолютних значень',
          detail: 'Магістральний оптичний інтерфейс віком 5 років може вже мати `14` історичних помилок CRC (`in_crc_errors = 14`). Перевірка `in_crc_errors == 0` падатиме даремно, тоді як `post_crc - pre_crc == 0` миттєво виявляє *нові* фізичні дефекти оптики, внесені саме під час поточного вікна змін!'
        },
        {
          term: 'Мультивендорна спостережуваність і перевірки Suzieq',
          detail: 'Suzieq опитує вузли Cisco, Arista, Juniper, Cumulus і Linux у часові ряди таблиць Apache Parquet, надаючи миттєві мережеві перевірки (`suzieq-cli bgp assert`, `evpnVni assert`, `ospf assert`, `interfaces assert`), що контролюють симетрію пірінгу та узгодженість MTU по гетерогенних фабриках.'
        }
      ],
      architectureDetails: [
        'Проєктування високосигнальних післязмінних інваріантів: перевіряйте чотири рівні: (1) Фізичний/L2 (`in_crc_errors_delta == 0`, кількість `selected` портів LACP збережена, `peer-link` MLAG/vPC у роботі), (2) Площина керування (100% очікуваних пірів BGP/OSPF у `Established`/`FULL` із `received_prefixes >= 0.95 * pre_prefixes`), (3) Площина даних (`ping`/`traceroute` ECMP + синтетичний зонд HTTPS/DNS) і (4) Здоров’я системи (нуль нових crash-файлів, CPU < 75%).',
        'Чому важливі пільгові вікна конвергенції: перевірка BGP `Established` через 500 мілісекунд після скидання сесії чи перезапуску лінійної карти породжує хибні спрацювання, поки триває обмін маршрутами. Вбудовуйте обмежений опитувальний цикл (напр., опитування кожні 5 с до 60 с очікування) усередину `@aetest.test` перед спрацюванням тригера відкату.',
        'Передумови та попередження про операційний ризик: перед увімкненням автоматичного хука відкату при провалі післязмінної перевірки переконайтеся, що сам механізм відкату (`configure replace`, скасування `commit confirmed` або Git revert) не погіршить часткову аварію — наприклад, ніколи не запускайте автоматичні паралельні перезавантаження для відкату обох комутаторів розподілу і дотримуйтесь жорсткого ліміту спроб (`1` авто-відкат, далі зупинка і виклик чергового!).',
        'Детермінований відкат та збереження аудиту: зберігайте передзмінні еталонні JSON-знімки pyATS/Suzieq і післязмінні результати `aetest` (`results.zip`) в артефактах CI або об’єктному сховищі з прив’язкою до номера Change Ticket (`CHG-xxxx`). При будь-якому `FAILED` у Хвилі A негайно зупиняйте Хвилю B, викликайте задачу відкату на пристрої (`napalm rollback` / `configure replace flash:pre.cfg force`) та повторно проганяйте `aetest` для підтвердження відновлення.'
      ],
      cliTitles: [
        'Cisco pyATS AEtest післязмінний еталонний диф і тригер відкату (Python)',
        'Мультивендорні перевірки фабрики Suzieq (CLI та шлюз Python)'
      ],
      expected: 'Simulated evidence (offline lab model): `PostChangeHealthGate` порівнює передзмінний `golden_pre.json` із живою телеметрією; коли імітований пір втрачає префікси з `140` до `10` (`< 95%`) або `in_crc_errors` зростає з `14` до `15`, `self.failed(...)` завершує роботу з ненульовим кодом і запускає відкат Хвилі A ще до старту Хвилі B.',
      comparisonTable: {
        title: 'Порівняння інструментів післязмінної перевірки',
        headers: ['Інструмент', 'Сильна сторона', 'Модель даних', 'Найкраще застосування'],
        rows: [
          ['Cisco pyATS / Genie (`aetest`)', 'Глибокий парсинг NOS + еталонний `Diff` + HTML/JSON-звіти', 'Канонічні схеми Genie у Python', 'Цільові перевірки вікон обслуговування IOS-XE/NX-OS/IOS-XR/EOS/Junos'],
          ['Suzieq (`sq-poller` + CLI)', 'Історія в Parquet + міжпристроєвий граф `assert`', 'Вендор-незалежні таблиці Parquet', 'Мультивендорні інваріанти фабрик spine-leaf та ретроспективна форензика'],
          ['NAPALM `getters` + `pytest`', 'Легка інтеграція на Python усередині Nornir', 'Базові нормалізовані словники (`facts`, `bgp`, `interfaces`)', 'Швидкі прості перевірки у стандартизованих середовищах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Післязмінний шлюз `pyATS` проходить одразу після пушу конфігурації BGP, але клієнтський трафік обривається через 15 секунд',
          causes: [
            'Скрипт перевіряв лише `state == "Established"` одразу після встановлення сесії, не дочекавшись обміну префіксами BGP (`pfx_rcvd >= 95%`) і не перевіривши інсталяцію next-hop у RIB/FIB.'
          ],
          resolution: [
            'Перевіряйте як `state == "Established"`, так І пороги `pfx_rcvd` плюс наскрізні синтетичні зонди площини даних (`ping`/HTTP) після витримки на конвергенцію.'
          ]
        },
        {
          symptom: 'Автоматизований хук відкату потрапляє в нескінченний цикл відкат-повтор після невдалого оновлення прошивки чи конфігу',
          causes: [
            'Робочий процес CI мав `retry: 3` на збійному етапі постперевірки/відкату, циклічно перемикаючи пристрій між кандидатом і базовою лінією.'
          ],
          resolution: [
            'Розділіть деплой і відкат на окремі умовні кроки з жорстким блокуванням `max_rollbacks: 1`, зупиняючи автоматизацію та сповіщаючи чергових інженерів, якщо перевірка після відкату досі падає.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в післязмінних перевірках інтерфейсів краще перевіряти `post_crc - pre_crc == 0`, ніж абсолютний `post_crc == 0`?',
          a: 'Продуктивні інтерфейси ядра нерідко містять старі ненульові лічильники CRC від заміни оптики кілька років тому (і `clear counters` робити не варто). Перевірка `post_crc == 0` створює постійні хибні відмови на старих лінках, тоді як контроль дельти `== 0` точно ловить *щойно внесені* фізичні чи FEC-помилки під час поточного вікна змін.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому автоматизована післязмінна перевірка повинна інспектувати кількість префіксів і зонди FIB/трафіку, а не лише стан BGP `Established`?',
          a: 'Сесія BGP може бути в TCP-з’єднанні та стані `Established`, анонсуючи водночас нуль маршрутів через хибний `prefix-list`, `route-map deny` чи скидання `maximum-prefix`. Контроль як стану сесії піра, так і очікуваних порогів отриманих/оголошених префіксів разом із синтетичною досяжністю доводить реальне проходження трафіку.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим Suzieq архітектурно відрізняється від запуску точкових скриптів `pyATS` у момент проведення зміни?',
          a: 'Точкові запуски `pyATS` знімають моментальні знімки безпосередньо до та після зміни. Suzieq підтримує безперервний `sq-poller`, записуючи версіоновані таблиці Apache Parquet у часі, що дає міжпристроєві графові інваріанти (`bgp assert`, `evpnVni assert` для симетрії ASN/MTU між пірами) та історичну форензику «що змінилося з учорашньої 14:00 UTC?».',
          difficulty: 'Principal'
        },
        {
          q: 'Які запобіжники повинні обгортати автоматичний тригер відкату всередині CI/CD-конвеєра?',
          a: 'Обмежтеся одним автоматичним запуском відкату (`max_attempts=1`) із негайною повторною верифікацією; ніколи не перезавантажуйте й не відкочуйте резервні пари HA одночасно; і чисто зупиняйте всі наступні хвилі розгортання зі збереженням діагностичних журналів для RCA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: створення дельта-чутливого еталонного шлюзу pyATS Golden Diff',
        objectives: [
          'Автоматично виявляти падіння префіксів BGP > 5% і додатні дельти CRC.',
          'Ігнорувати нешкідливі історичні лічильники CRC, коли нових помилок немає.'
        ],
        steps: [
          'Створіть `golden_pre.json` із 2 пірами BGP (по `140` префіксів) і `Gi1/0/1` зі значенням `in_crc_errors: 5`.',
          'Запустіть `PostChangeHealthGate` на відповідному живому JSON (`in_crc_errors: 5`, `pfx_rcvd: 140`) та підтвердьте зелений PASS.',
          'Змініть у живому JSON `pfx_rcvd: 80` (імітація фільтрації route-map), а потім `in_crc_errors: 6`; переконайтеся, що обидва випадки детерміновано падають із чітким тригером відкату.'
        ]
      }
    },
    {
      title: 'Zautomatyzowana pozmianowa walidacja zdrowia za pomocą Cisco pyATS / Suzieq Golden Diffs i wyzwalaczy rollbacku',
      designBrief: 'Oddzielaj zadania wdrażające od zautomatyzowanej weryfikacji pozmianowej przy użyciu Cisco pyATS aetest / wielodostawczych asercji Suzieq wobec wzorcowych baz sprzed zmiany, wyzwalając deterministyczny rollback przy naruszeniu niezmienników.',
      overview: 'Narzędzia wdrożeniowe (`Ansible`, `Nornir`, `Terraform`) udowadniają jedynie, że API lub CLI przyjęło składnię (`HTTP 200` / `changed=true`) — nigdy nie dowodzą, że płaszczyzna przekazywania pozostała sprawna. Starsi inżynierowie uruchamiają dedykowane zestawy walidacji pozmianowej oparte na **Cisco pyATS / Genie (`aetest`)** lub **Suzieq** (`sq-poller` + asercje Parquet), porównując żywy stan BGP, OSPF, EVPN VNI, delty błędów CRC/odrzuceń na interfejsach oraz liczbę tras z przedzmianową bazą wzorcową — automatycznie wyzwalając rollback przed przejściem do kolejnej fali prac.',
      keyConcepts: [
        {
          term: 'Oddzielenie silnika wypychania od bramki weryfikacji',
          detail: 'Nigdy nie pozwalaj temu samemu skryptowi, który wypchnął konfigurację, ogłaszać sukcesu wyłącznie na podstawie kodu wyjścia SSH. Uruchamiaj niezależne zadanie weryfikacyjne (`pyATS aetest` lub `suzieq` assert) po transporcie tylko do odczytu, mierząc faktyczny stan operacyjny w płaszczyźnie sterowania, interfejsach L2/L3 oraz syntetycznych ścieżkach aplikacji.'
        },
        {
          term: 'Cykl życia pyATS AEtest (`CommonSetup`, `Testcase`, `CommonCleanup`)',
          detail: '`pyATS aetest` porządkuje testy sieciowe jak testy jednostkowe oprogramowania: `CommonSetup` łączy się z urządzeniami przez `testbed.yaml` i wczytuje przedzmianowe migawki wzorcowe; sparametryzowane metody `@aetest.test` weryfikują niezmienniki dla każdego protokołu; `CommonCleanup` czysto rozłącza sesje i generuje maszynowe raporty audytowe JSON/HTML.'
        },
        {
          term: 'Asercje przyrostowe (delta) liczników vs wartości bezwzględne',
          detail: 'Pięcioletni światłowodowy interfejs rdzeniowy może już posiadać `14` historycznych błędów CRC (`in_crc_errors = 14`). Test `in_crc_errors == 0` zawiedzie niepotrzebnie, podczas gdy `post_crc - pre_crc == 0` natychmiast wychwytuje *nowe* fizyczne błędy optyki wprowadzone właśnie podczas bieżącego okna zmian!'
        },
        {
          term: 'Obserwowalność wielodostawcowa i asercje Suzieq',
          detail: 'Suzieq odpytuje węzły Cisco, Arista, Juniper, Cumulus i Linux do szeregów czasowych tablic Apache Parquet, udostępniając natychmiastowe asercje w skali całej sieci (`suzieq-cli bgp assert`, `evpnVni assert`, `ospf assert`, `interfaces assert`), które sprawdzają symetrię peerów oraz spójność MTU w heterogenicznych fabrikach.'
        }
      ],
      architectureDetails: [
        'Projektowanie wysokosygnałowych niezmienników pozmianowych: weryfikuj cztery warstwy: (1) Fizyczna/L2 (`in_crc_errors_delta == 0`, liczba portów LACP `selected` zachowana, `peer-link` MLAG/vPC operacyjny), (2) Płaszczyzna sterowania (100% oczekiwanych peerów BGP/OSPF w `Established`/`FULL` z `received_prefixes >= 0.95 * pre_prefixes`), (3) Płaszczyzna danych (`ping`/`traceroute` ECMP + syntetyczna sonda HTTPS/DNS) oraz (4) Zdrowie systemu (zero nowych plików crash, CPU < 75%).',
        'Dlaczego okresy karencji zbieżności mają znaczenie: sprawdzenie BGP `Established` 500 milisekund po zresetowaniu sesji lub restarcie karty liniowej wywołuje fałszywe błędy podczas trwającej wymiany prefiksów. Zaimplementuj ograniczone odpytywanie (np. co 5 s do limitu 60 s) wewnątrz `@aetest.test` przed wyzwoleniem rollbacku.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed włączeniem automatycznego haka rollbacku przy niepowodzeniu testu pozmianowego potwierdź, że sam mechanizm cofania (`configure replace`, anulowanie `commit confirmed` lub Git revert) nie pogłębi częściowej awarii — np. nigdy nie zlecaj automatycznych równoległych restartów obu przełączników dystrybucyjnych i przestrzegaj limitu prób (`1` auto-rollback, potem zamrożenie i eskalacja do dyżurnego!).',
        'Deterministyczny rollback i retencja audytowa: zachowuj przedzmianowe migawki wzorcowe JSON pyATS/Suzieq oraz wyniki pozmianowe `aetest` (`results.zip`) w artefaktach CI lub magazynie obiektowym powiązanym z identyfikatorem zmiany (`CHG-xxxx`). Przy każdym `FAILED` w Fali A natychmiast wstrzymaj Falę B, wywołaj zadanie rollbacku na urządzeniu (`napalm rollback` / `configure replace flash:pre.cfg force`) i powtórz `aetest`, aby potwierdzić odzyskanie sprawności.'
      ],
      cliTitles: [
        'Pozmianowy wzorcowy diff Cisco pyATS AEtest i wyzwalacz rollbacku (Python)',
        'Wielodostawcowe asercje fabriki Suzieq (CLI i bramka w Pythonie)'
      ],
      expected: 'Simulated evidence (offline lab model): `PostChangeHealthGate` ocenia przedzmianowy `golden_pre.json` względem żywej telemetrii; gdy symulowany peer traci prefiksy z `140` do `10` (`< 95%`) lub `in_crc_errors` rośnie z `14` do `15`, `self.failed(...)` kończy zadanie kodem niezerowym i wyzwala rollback Fali A zanim wystartuje Fala B.',
      comparisonTable: {
        title: 'Porównanie narzędzi weryfikacji pozmianowej',
        headers: ['Narzędzie', 'Mocna strona', 'Model danych', 'Najlepsze zastosowanie'],
        rows: [
          ['Cisco pyATS / Genie (`aetest`)', 'Głębokie parsowanie NOS + wzorcowy `Diff` + raporty HTML/JSON', 'Kanoniczne schematy Python w Genie', 'Celowane bramki okien serwisowych na IOS-XE/NX-OS/IOS-XR/EOS/Junos'],
          ['Suzieq (`sq-poller` + CLI)', 'Historia szeregów Parquet + asercje grafowe między urządzeniami', 'Niezależne od dostawcy tabele Parquet', 'Niezmienniki wielodostawczych fabrik spine-leaf i śledcza analiza historyczna'],
          ['NAPALM `getters` + `pytest`', 'Lekka integracja Python wewnątrz potoków Nornir', 'Podstawowe znormalizowane słowniki (`facts`, `bgp`, `interfaces`)', 'Szybkie proste asercje w mniejszych jednorodnych środowiskach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pozmianowa bramka `pyATS` przechodzi zaraz po wypchnięciu konfiguracji BGP, lecz ruch klientów urywa się po 15 sekundach',
          causes: [
            'Skrypt sprawdził jedynie `state == "Established"` natychmiast po zestawieniu sesji, nie czekając na wymianę prefiksów BGP (`pfx_rcvd >= 95%`) ani nie weryfikując instalacji next-hopu w RIB/FIB.'
          ],
          resolution: [
            'Wymuszaj zarówno `state == "Established"`, JAK I progi `pfx_rcvd` oraz końcowe syntetyczne sondy płaszczyzny danych (`ping`/HTTP) po okresie wygrzewania zbieżności.'
          ]
        },
        {
          symptom: 'Zautomatyzowany hak rollbacku wpada w nieskończoną pętlę cofnięcie-ponowienie po nieudanej zmianie firmware lub konfiguracji',
          causes: [
            'Przepływ CI miał ustawione `retry: 3` na zawodzącym etapie weryfikacji/rollbacku, wielokrotnie przełączając urządzenie między kandydatem a bazą.'
          ],
          resolution: [
            'Rozdziel wdrożenie i rollback na osobne kroki warunkowe ze ścisłą blokadą `max_rollbacks: 1`, zatrzymując automatyzację i wzywając dyżurnego inżyniera, jeśli testy po cofnięciu nadal nie przechodzą.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w pozmianowych testach interfejsów lepiej weryfikować `post_crc - pre_crc == 0` niż bezwzględne `post_crc == 0`?',
          a: 'Produkcyjne interfejsy rdzeniowe często noszą niewielkie historyczne liczniki CRC z wymiany wkładki optycznej sprzed lat (a `clear counters` nie powinno być wymagane). Test `post_crc == 0` powoduje ciągłe fałszywe alarmy na starszych łączach, natomiast badanie delty `== 0` precyzyjnie wyłapuje *nowo wprowadzone* błędy fizyczne/FEC w trakcie bieżącego okna zmian.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zautomatyzowana bramka pozmianowa musi sprawdzać liczbę prefiksów i sondy FIB/danych zamiast samego stanu BGP `Established`?',
          a: 'Sesja BGP może być zestawiona po TCP w stanie `Established`, rozgłaszając jednocześnie zero tras z powodu błędnej `prefix-list`, `route-map deny` lub zrzutu `maximum-prefix`. Weryfikacja zarówno stanu sesji, jak i oczekiwanych progów otrzymanych/ogłaszanych prefiksów wraz z syntetyczną osiągalnością dowodzi realnej ciągłości przekazywania.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym Suzieq różni się architektonicznie od uruchamiania doraźnych skryptów `pyATS` w chwili wprowadzania zmiany?',
          a: 'Doraźne uruchomienia `pyATS` rejestrują punktowe migawki tuż przed zmianą i po niej. Suzieq utrzymuje ciągły `sq-poller`, zapisując wersjonowane tabele Apache Parquet w czasie, co umożliwia międzywęzłowe asercje grafowe (`bgp assert`, `evpnVni assert` sprawdzające symetrię ASN/MTU między peerami) oraz analizę historyczną „co zmieniło się od wczoraj od 14:00 UTC?”.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie zabezpieczenia muszą chronić zautomatyzowany wyzwalacz rollbacku wewnątrz potoku CI/CD?',
          a: 'Wymuś pojedyncze wykonanie automatycznego rollbacku (`max_attempts=1`) zakończone natychmiastową ponowną weryfikacją; nigdy nie restartuj ani nie cofaj nadmiarowych węzłów HA jednocześnie; oraz czysto zatrzymuj wszystkie kolejne fale wdrożenia, zachowując logi diagnostyczne dla RCA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa wrażliwej na deltę bramki wzorcowej pyATS Golden Diff',
        objectives: [
          'Automatycznie wykrywać spadki prefiksów BGP > 5% oraz dodatnie przyrosty CRC.',
          'Ignorować niegroźne historyczne liczniki CRC przy braku nowych błędów.'
        ],
        steps: [
          'Utwórz `golden_pre.json` z 2 peerami BGP (po `140` prefiksów) i `Gi1/0/1` z `in_crc_errors: 5`.',
          'Uruchom `PostChangeHealthGate` dla zgodnego żywego JSON (`in_crc_errors: 5`, `pfx_rcvd: 140`) i potwierdź zielony wynik PASS.',
          'Zmień w żywym JSON `pfx_rcvd: 80` (symulowany wyciek filtra route-map), a potem `in_crc_errors: 6`; upewnij się, że oba przypadki deterministycznie zawodzą z czytelnym wyzwalaczem rollbacku.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 9: automation / auto-gitops-gitlab-github-cicd
  // =========================================================================
  regTopic(
    'automation',
    'auto-gitops-gitlab-github-cicd',
    {
      title: 'Конвеєр Network GitOps CI/CD: PR Lint -> Batfish/pytest Sim -> Canary Wave -> Manual Gate -> Prod + Drift Cron',
      designBrief: 'Спроєктуйте 6-етапний конвеєр Network GitOps, що поєднує PR lint/симуляцію Batfish/pytest, витримку одиничної Canary Wave, захищений Manual Approval Gate, блокування паралелізму та недеструктивний плановий Drift Cron.',
      overview: 'Справжній Network GitOps робить Git Pull Request — а не CLI-сесії на пристроях — єдиною площиною керування змінами мережі. Продуктивний конвеєр забезпечує шість детермінованих етапів: (1) статичний lint PR і перевірка схем, (2) рендеринг конфігів + симуляція цифровим двійником (Batfish/Containerlab `pytest`), (3) розгортання Canary Wave на 1 ізольований лаб/некритичний POP із витримкою зондами, (4) ручне погодження в Protected Environment (правило чотирьох очей), (5) хвильове розгортання в прод під жорстким блокуванням `concurrency`/`resource_group` та (6) плановий Drift Cron, що сигналізує без затирання екстрених фіксів.',
      keyConcepts: [
        {
          term: 'Шестиетапна архітектура конвеєра Network GitOps',
          detail: 'Відкриття PR -> Етап 1 Lint (`yamllint`, `ruff`, схеми Pydantic/NetBox) -> Етап 2 Sim (рендер Jinja2 + `pytest` Batfish/Containerlab) -> Злиття в `main` -> Етап 3 Canary Wave (1 некритичний маршрутизатор/leaf + 5-хв soak + ворота pyATS) -> Етап 4 Ручний шлюз Protected Manual Gate -> Етап 5 Хвилі Prod (A, потім B) -> Етап 6 Плановий Drift Cron.'
        },
        {
          term: 'Блокування паралелізму конвеєрів (`concurrency` / `resource_group`)',
          detail: 'Якщо інженер A зіллє PR політики BGP, а інженер B через 30 секунд — PR ACL, паралельні раннери конкуруватимуть за блокування кандидата та перезапишуть дифи! GitHub `concurrency: group: netops-prod-fabric, cancel-in-progress: false` (або GitLab `resource_group: prod-fabric`) вишиковує деплої суворо FIFO — ніколи не скасовуйте активний пуш на пристрій посеред роботи!'
        },
        {
          term: 'Захищені середовища та шлюзи чотирьох очей',
          detail: 'GitHub Environments (`Settings > Environments > production > Required reviewers`) і GitLab Protected Environments (`CI/CD > Protected environments` + `when: manual`) забезпечують розділення обов’язків: автор PR не може сам собі затвердити продакшн, а OIDC-секрети Vault розблоковуються ЛИШЕ після підпису рецензента.'
        },
        {
          term: 'Canary Wave + вікно витримки (Soak) до масового розкатування',
          detail: 'Навіть після успіху в Batfish спочатку застосовуйте зміну на 1 канарейковий вузол/майданчик, проганяйте автоматизований синтетичний трафік і телеметрію протягом soak-таймера (5–10 хвилин перевірки дельт CRC, стабільності BGP та витрати Error Budget) і допускайте хвилі флоту лише після зеленого вердикту.'
        }
      ],
      architectureDetails: [
        'Чому `cancel-in-progress: false` обов’язковий у мережевих конвеєрах: для stateless вебзастосунків перервати старий білд безпечно. На маршрутизаторах і фаєрволах із станом убивство раннера Nornir/Ansible/Terraform посеред коміту лишає відкриті NETCONF-блокування, часткові правки VLAN або нефіксовані зміни кандидата. Чергуйте задачі послідовно з `cancel-in-progress: false`.',
        'Проєктування Drift Cron (виявлення та PR, ніколи сліпий авто-відкат): налаштуйте плановий `schedule: cron` щогодини/щоночі для порівняння наміру Git/NetBox із живим станом (`napalm compare_config` / `terraform plan -detailed-exitcode`). При виявленні дрейфу шліть алерт у Slack/Teams/PagerDuty і відкривайте PR на узгодження — ніколи не перезаписуйте мовчки екстрений ручний фікс чергового о 03:00 під час P1!',
        'Передумови та попередження про операційний ризик: ніколи не давайте CI-раннерам права комітити в `main` в обхід branch protection, ніколи не запускайте PR із форків (`pull_request_target`) на привілейованих раннерах у VRF керування з доступом до Vault/SSH і завжди перевіряйте процедуру відкату (`revert`-коміт + перезапуск) на канарейковій хвилі.',
        'Детермінований відкат: оскільки кожен розгорнутий стан відповідає незмінному SHA-коміту в Git, аварійний відкат зводиться до `git revert <bad_sha>` -> прискореного PR-погодження -> конвеєр чисто відтворює точну попередню еталонну конфігурацію через канарейковий порядок хвиль (або спрацьовує миттєвий `archive` / `commit confirmed` на самому канарейковому вузлі).'
      ],
      cliTitles: [
        'Продуктивний конвеєр Network GitOps (GitHub Actions .github/workflows/netops.yml)',
        'Еквівалент GitLab CI із блокуванням Resource Group і ручним захищеним шлюзом'
      ],
      expected: 'Simulated evidence (offline lab model): відкриття PR запускає лише `lint-and-batfish-sim`; злиття в `main` послідовно ставить запуск у чергу `netops-fabric-refs/heads/main` (`cancel-in-progress: false`), розгортає `canary-wave` + 120 с soak + перевірку `pyats`, зупиняється на `environment: production` в очікуванні незалежного схвалення та що 4 години запускає `drift-detection-cron` у режимі `--mode report-only`.',
      comparisonTable: {
        title: 'Контролі GitOps-конвеєра та операційні ризики, яким вони запобігають',
        headers: ['Контроль', 'Функція GitHub / GitLab', 'Інцидент, якому запобігає'],
        rows: [
          ['Ворота цифрового двійника в PR', '`pull_request` + `pytest`/`pybatfish`', 'Злиття чорних дір BGP і затінених ACL у `main`'],
          ['FIFO-блокування раннера', '`concurrency` (`cancel-in-progress: false`) / `resource_group`', 'Два одночасні мерджі псують робочий конфіг посеред сесії'],
          ['Canary Wave + Soak', 'Окремий етап `canary` + очікування `pyats`/зондів', 'Баг прошивки чи маршрутизації одночасно кладе всі POP'],
          ['Шлюз Protected Environment', 'GitHub `Required reviewers` / GitLab `when: manual`', 'Неперевірені або самосхвалені зміни в робочий час'],
          ['Drift Cron у режимі звіту', '`schedule` cron `--mode report-only`', 'Тихий позаплановий CLI-дрейф АБО випадкове затирання активного P1-фіксу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два схвалені PR зливаються з інтервалом у 10 секунд і залишають Switch-Core-01 з половиною PR #1 і половиною PR #2, ламаючи сумаризацію OSPF',
          causes: [
            'У CI-конвеєрі бракувало серіалізації `concurrency` / `resource_group`, або стояв прапорець `cancel-in-progress: true` (що вбив PR #1 посеред транзакції).'
          ],
          resolution: [
            'Додайте `concurrency: group: ...` із `cancel-in-progress: false` (або GitLab `resource_group`), щоб продакшн-деплої суворо серіалізувалися по одному коміту.'
          ]
        },
        {
          symptom: 'Нічний job узгодження дрейфу GitOps руйнує екстрений VPN-обхід, який черговий інженер налаштував вручну 2 години тому під час обриву оптики оператора',
          causes: [
            'Плановий cron працював у режимі автоматичного застосування (`--apply`) замість `report-only` / сповіщення з відкриттям PR.'
          ],
          resolution: [
            'Налаштуйте drift cron суворо на виявлення, сповіщення та створення пояснювального PR-дифу — вимагаючи рішення людини, чи закріпити хотфікс у Git, чи чисто його відкотити.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на мережевих CI/CD-задачах деплою обов’язково ставити `cancel-in-progress: false`, хоча для вебзбірок зазвичай ставлять `true`?',
          a: 'Скасувати стару stateless-збірку контейнера безпечно, тоді як обрив активного пушу Nornir/Ansible/Terraform посеред сесії лишає незакриті блокування NETCONF-кандидата, напівзаписані блоки сусідів BGP або пошкоджений `.tfstate`. Встановлення `cancel-in-progress: false` безпечно ставить наступні коміти у чергу FIFO.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому плановий крон виявлення дрейфу мережі повинен сигналізувати й відкривати PR, а не автоматично повертати стан з Git?',
          a: 'Позаплановий дрейф часто відображає екстрену break-glass правку, яку черговий інженер вніс під час живої аварії. Сліпе автоповернення без контексту миттєво повторно ламає продакшн посеред інциденту; алерт + відкритий PR дають команді змогу або формалізувати фікс у Git, або безпечно запланувати його зняття.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка роль Canary Wave + періоду soak, якщо симуляція Batfish уже пройшла успішно на етапі PR?',
          a: 'Batfish перевіряє статичну логіку конфігу, але не поведінку реального ASIC, стан трансиверів, таймери живих пірів провайдера чи дефекти прошивок NOS. Розгортання на 1 ізольований канарейковий вузол із витримкою 5–10 хвилин під реальним трафіком і телеметрією pyATS/gNMI виявляє рантайм-аномалії з мінімальним радіусом ураження.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому конвеєри `pull_request` із неперевірених гілок або форків НІКОЛИ не повинні виконуватися на self-hosted раннерах усередині VRF керування?',
          a: 'Self-hosted раннери перебувають у привілейованих мережах керування з доступом до маршрутизаторів, NetBox і Vault. Зловмисний PR, що змінює `tests/`, здатен виконати довільний код усередині VRF керування. Тримайте лінтинг/Batfish PR в ізольованих ефемерних хмарних раннерах, а привілейовані раннери обмежуйте захищеною гілкою `main` після рев’ю.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: сухий прогін багатоетапного GitOps-конвеєра з блокуванням конкурентності й виявленням дрейфу',
        objectives: [
          'Перевірити лінтинг YAML/Python, суворий рендеринг шаблонів і класифікацію дрейфу в режимі `report-only`.',
          'Переконатися, що логіка шлюзів не допускає виконання `prod` без попереднього успіху `canary`.'
        ],
        steps: [
          'Проаналізуйте YAML-визначення GitHub Actions / GitLab CI і зіставте кожен етап із точною межею відмови.',
          'Запустіть локально `yamllint` + `ruff` + `pytest` на зразковому інвентарі й підтвердьте код виходу 0.',
          'Зімітуйте скрипт перевірки дрейфу, що повертає код `2` (ручний диф), і переконайтеся, що він формує алерт/PR без виклику задач запису на пристрої.'
        ]
      }
    },
    {
      title: 'Potok Network GitOps CI/CD: PR Lint -> Batfish/pytest Sim -> Canary Wave -> Manual Gate -> Prod + Drift Cron',
      designBrief: 'Zaprojektuj 6-etapowy potok Network GitOps łączący PR lint/symulację Batfish/pytest, wygrzewanie pojedynczego Canary Wave, chroniony Manual Approval Gate, blokady współbieżności oraz niedestrukcyjny harmonogramowy Drift Cron.',
      overview: 'Prawdziwy Network GitOps czyni z Pull Requestu Git — a nie sesji CLI na urządzeniach — jedyną płaszczyznę zarządzania zmianami sieci. Produkcyjny potok wymusza sześć deterministycznych etapów: (1) statyczny lint PR i kontrolę schematów, (2) renderowanie konfiguracji + symulację cyfrowym bliźniakiem (Batfish/Containerlab `pytest`), (3) wdrożenie Canary Wave na 1 izolowany lab/niekrytyczny POP z wygrzewaniem sondami, (4) ręczne zatwierdzenie w Protected Environment (zasada czterech oczu), (5) falowe wdrożenie produkcyjne pod ścisłą blokadą `concurrency`/`resource_group` oraz (6) cykliczny Drift Cron alarmujący bez nadpisywania poprawek awaryjnych.',
      keyConcepts: [
        {
          term: 'Sześcioetapowa architektura potoku Network GitOps',
          detail: 'Otwarcie PR -> Etap 1 Lint (`yamllint`, `ruff`, schematy Pydantic/NetBox) -> Etap 2 Sim (render Jinja2 + `pytest` Batfish/Containerlab) -> Merge do `main` -> Etap 3 Canary Wave (1 niekrytyczny router/leaf + 5-min soak + bramka pyATS) -> Etap 4 Bramka ręczna Protected Manual Gate -> Etap 5 Fale Prod (A, potem B) -> Etap 6 Harmonogramowy Drift Cron.'
        },
        {
          term: 'Blokady współbieżności potoków (`concurrency` / `resource_group`)',
          detail: 'Gdy inżynier A zmerguje PR polityki BGP, a inżynier B 30 sekund później PR listy ACL, równoległe runnery będą ścigać się o blokady kandydata i nadpiszą sobie diffy! GitHub `concurrency: group: netops-prod-fabric, cancel-in-progress: false` (lub GitLab `resource_group: prod-fabric`) kolejkuje wdrożenia ściśle FIFO — nigdy nie przerywaj trwającego wypychania na urządzenie w połowie!'
        },
        {
          term: 'Chronione środowiska i bramki czterech oczu',
          detail: 'GitHub Environments (`Settings > Environments > production > Required reviewers`) i GitLab Protected Environments (`CI/CD > Protected environments` + `when: manual`) rozdzielają obowiązki: autor PR nie może sam zatwierdzić produkcji, a produkcyjne sekrety Vault OIDC odblokowują się DOPIERO po podpisie recenzenta.'
        },
        {
          term: 'Canary Wave + okno wygrzewania (Soak) przed flotą',
          detail: 'Nawet po zielonym wyniku w Batfish wdrażaj najpierw na 1 węzeł/oddział kanarkowy, uruchamiaj automatyczny ruch syntetyczny i telemetrię przez timer soak (5–10 minut sprawdzania delt CRC, stabilności BGP i zużycia Error Budget) i odblokuj fale floty dopiero po pozytywnym werdykcie.'
        }
      ],
      architectureDetails: [
        'Dlaczego `cancel-in-progress: false` jest obowiązkowe w potokach sieciowych: przy bezstanowych aplikacjach webowych przerwanie starego buildu jest nieszkodliwe. Na stanowych routerach i zaporach ubicie runnera Nornir/Ansible/Terraform w trakcie commita zostawia otwarte blokady NETCONF, częściowe wpisy VLAN lub niezatwierdzone zmiany kandydata. Kolejkuj zadania sekwencyjnie z `cancel-in-progress: false`.',
        'Projektowanie Drift Cron (wykryj i otwórz PR, nigdy ślepo nie cofaj): harmonogramuj cykliczny `schedule: cron` co godzinę/noc, aby porównać intencję Git/NetBox z żywym stanem (`napalm compare_config` / `terraform plan -detailed-exitcode`). Po wykryciu dryfu wyślij alert na Slack/Teams/PagerDuty i otwórz PR naprawczy — nigdy nie nadpisuj po cichu ratunkowej poprawki dyżurnego z 03:00 podczas P1!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie nadawaj runnerom CI prawa commitowania z powrotem do `main` z pominięciem branch protection, nigdy nie dopuszczaj PR-ów z forków (`pull_request_target`) na uprzywilejowane runnery w VRF zarządzania z dostępem do Vault/SSH oraz zawsze ćwicz ścieżkę rollbacku (`revert` commita + ponowny przebieg) na fali kanarkowej.',
        'Deterministyczny rollback: ponieważ każdy wdrożony stan odpowiada niezmiennemu SHA commita w Git, awaryjny rollback polega na `git revert <bad_sha>` -> przyspieszonej akceptacji PR -> potok czysto odtwarza poprzednią konfigurację wzorcową przez kanarkową kolejność fal (lub działa natychmiastowy `archive` / `commit confirmed` bezpośrednio na węźle kanarkowym).'
      ],
      cliTitles: [
        'Produkcyjny potok Network GitOps (GitHub Actions .github/workflows/netops.yml)',
        'Odpowiednik GitLab CI z blokadą Resource Group i ręczną bramką chronioną'
      ],
      expected: 'Simulated evidence (offline lab model): otwarcie PR uruchamia wyłącznie `lint-and-batfish-sim`; merge do `main` kolejkuje zadanie w `netops-fabric-refs/heads/main` (`cancel-in-progress: false`), wdraża `canary-wave` + 120 s soak + weryfikację `pyats`, zatrzymuje się na `environment: production` czekając na niezależną akceptację i co 4 godziny wykonuje `drift-detection-cron` w trybie `--mode report-only`.',
      comparisonTable: {
        title: 'Mechanizmy kontroli potoku GitOps i zapobiegane ryzyka operacyjne',
        headers: ['Kontrola', 'Funkcja GitHub / GitLab', 'Incydent, któremu zapobiega'],
        rows: [
          ['Bramka cyfrowego bliźniaka w PR', '`pull_request` + `pytest`/`pybatfish`', 'Zmergowanie czarnych dziur BGP i przysłoniętych ACL do `main`'],
          ['Blokada FIFO runnera', '`concurrency` (`cancel-in-progress: false`) / `resource_group`', 'Dwa równoczesne merge psujące konfigurację w środku sesji'],
          ['Canary Wave + Soak', 'Dedykowany etap `canary` + czekanie `pyats`/sond', 'Błąd firmware lub routingu kładący wszystkie POP-y jednocześnie'],
          ['Bramka Protected Environment', 'GitHub `Required reviewers` / GitLab `when: manual`', 'Nieprzejrzane lub samozatwierdzone zmiany produkcyjne w godzinach pracy'],
          ['Drift Cron tylko raportowy', '`schedule` cron `--mode report-only`', 'Cichy pozaprogowy dryf CLI LUB przypadkowe skasowanie aktywnej poprawki P1']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwa zatwierdzone PR-y mergują się w odstępie 10 sekund i zostawiają Switch-Core-01 z połową PR #1 i połową PR #2, psując sumaryzację OSPF',
          causes: [
            'W potoku CI zabrakło serializacji `concurrency` / `resource_group` albo ustawiono `cancel-in-progress: true` (co ubiło PR #1 w trakcie transakcji).'
          ],
          resolution: [
            'Dodaj `concurrency: group: ...` z `cancel-in-progress: false` (lub `resource_group` w GitLab), aby wdrożenia produkcyjne wykonywały się ściśle po jednym commicie.'
          ]
        },
        {
          symptom: 'Nocny job uzgadniania dryfu GitOps zrywa awaryjne obejście VPN, które inżynier dyżurny ustawił ręcznie 2 godziny wcześniej podczas cięcia światłowodu operatora',
          causes: [
            'Harmonogramowany cron działał w trybie automatycznego nakładania (`--apply`) zamiast `report-only` / powiadomienia z otwarciem PR.'
          ],
          resolution: [
            'Skonfiguruj crony dryfu wyłącznie do wykrywania, alarmowania i generowania wyjaśniającego diffa w PR — wymagając ludzkiej decyzji o wciągnięciu poprawki do Git lub jej bezpiecznym wycofaniu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego na sieciowych zadaniach wdrożeniowych CI/CD trzeba ustawiać `cancel-in-progress: false`, choć dla buildów webowych często stosuje się `true`?',
          a: 'Anulowanie starego bezstanowego buildu kontenera jest bezpieczne, natomiast przerwanie trwającego wdrożenia Nornir/Ansible/Terraform w trakcie sesji zostawia otwarte blokady NETCONF kandydata, niedokończone bloki sąsiadów BGP lub uszkodzony `.tfstate`. Ustawienie `cancel-in-progress: false` bezpiecznie kolejkuje kolejne commity w trybie FIFO.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego harmonogramowy cron wykrywania dryfu powinien alarmować i otwierać PR zamiast automatycznie nadpisywać sieć intencją z Git?',
          a: 'Pozaprogowy dryf często odzwierciedla awaryjną zmianę break-glass wprowadzoną przez dyżurnego podczas trwającej awarii. Ślepe automatyczne przywracanie bez kontekstu natychmiast ponownie psuje produkcję w środku incydentu; alert + otwarty PR pozwalają zespołowi sformalizować poprawkę w Git lub bezpiecznie zaplanować jej usunięcie.',
          difficulty: 'Principal'
        },
        {
          q: 'Po co utrzymywać Canary Wave + okres soak, skoro symulacja Batfish przeszła już na etapie PR?',
          a: 'Batfish waliduje statyczną logikę konfiguracji, ale nie zachowanie fizycznego układu ASIC, optyki wkładek, timerów żywych peerów operatora ani błędów oprogramowania NOS. Wdrożenie na 1 izolowanym węźle kanarkowym i wygrzewanie przez 5–10 minut pod żywym ruchem i telemetrią pyATS/gNMI wyłapuje defekty runtime przy minimalnym promieniu rażenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zadania `pull_request` z niezaufanych gałęzi lub forków NIGDY nie mogą uruchamiać się na runnerach self-hosted wewnątrz VRF zarządzania?',
          a: 'Runnery self-hosted rezydują w uprzywilejowanych sieciach zarządzania z dostępem do routerów, NetBox i Vault. Złośliwy PR modyfikujący `tests/` mógłby wykonać dowolny kod wewnątrz VRF zarządzania. Trzymaj lint i testy Batfish PR w izolowanych efemerycznych runnerach chmurowych, a uprzywilejowane runnery ograniczaj wyłącznie do chronionej gałęzi `main` po akceptacji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: próbny przebieg wieloetapowego potoku Network GitOps z blokadą współbieżności i wykrywaniem dryfu',
        objectives: [
          'Zweryfikować lintowanie YAML/Python, ścisłe renderowanie szablonów i klasyfikację dryfu w trybie `report-only`.',
          'Potwierdzić, że logika bramek blokuje uruchomienie `prod` bez wcześniejszego sukcesu `canary`.'
        ],
        steps: [
          'Przeanalizuj definicje YAML GitHub Actions / GitLab CI i przypisz każdy etap do jego dokładnej granicy awarii.',
          'Uruchom lokalnie `yamllint` + `ruff` + `pytest` na przykładowym inwentarzu i potwierdź kod wyjścia 0.',
          'Zasymuluj skrypt dryfu zwracający kod wyjścia `2` (ręczny diff) i sprawdź, czy generuje alert/PR bez wywoływania zadań zapisujących na urządzeniach.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 10: automation / auto-gnmi-openconfig-streaming
  // =========================================================================
  regTopic(
    'automation',
    'auto-gnmi-openconfig-streaming',
    {
      title: 'Модельно-керована потокова телеметрія з OpenConfig YANG, gNMI Subscribe (ON_CHANGE/SAMPLE) і Prometheus Exporter',
      designBrief: 'Замініть ресурсоємне опитування SNMP захищеними через mTLS потоками gNMI Subscribe (ON_CHANGE для змін стану, SAMPLE для монотонних лічильників), зіставленими з шляхів OpenConfig YANG у алерти Prometheus/PromQL.',
      overview: 'Застаріле опитування SNMPv3 кожні 5 хвилин пропускає мікросплески скидання пакетів у чергах, перевантажує CPU площини керування обходами дерев OID і видає нетипізовані вендорні MIB. Модельно-керована телеметрія через **gNMI (gRPC Network Management Interface)** поверх HTTP/2 + TLS транслює структурований стан **OpenConfig YANG** безпосередньо з пам’яті комутатора в колектори `gNMIc` і Prometheus — забезпечуючи субсекундну видимість переходів BGP (`ON_CHANGE`) і 10-секундну телеметрію черг/CRC інтерфейсів (`SAMPLE`).',
      keyConcepts: [
        {
          term: 'RPC gNMI (`Capabilities`, `Get`, `Set`, `Subscribe`)',
          detail: 'gNMI працює поверх gRPC/HTTP2 (зазвичай TCP `57400`, `9339` або `6030`), захищеного TLS/mTLS. `Capabilities` дізнається підтримувані моделі YANG та кодування (`JSON_IETF`, `PROTO`); `Get`/`Set` замінюють SNMP GET і правки NETCONF; `Subscribe` відкриває постійну двонапрямну потокову телеметрію.'
        },
        {
          term: 'Режими підписки: `STREAM` (`SAMPLE` проти `ON_CHANGE` проти `TARGET_DEFINED`)',
          detail: '`SAMPLE` надсилає періодичні знімки через фіксовані інтервали (напр. `10s`) — ідеально для монотонних лічильників пакетів/байтів/черг. `ON_CHANGE` шле оновлення МИТТЄВО при зміні дискретного листка (`session-state: ESTABLISHED -> ACTIVE`, `oper-status: UP -> DOWN`) — НУЛЬ затримки опитування! Ніколи не ставте `ON_CHANGE` на лічильники байтів `in-octets`!'
        },
        {
          term: 'Вендор-незалежні шляхи OpenConfig YANG',
          detail: 'OpenConfig уніфікує лічильники Cisco, Arista та Juniper під єдиними шляхами: `/interfaces/interface/state/counters` (`in-errors`, `out-discards`), `/network-instances/network-instance/protocols/protocol/bgp/neighbors/neighbor/state/session-state` і `/components/component/optical-channel/state` (потужність Rx/Tx DOM).'
        },
        {
          term: 'Колектор gNMIc -> Prometheus / семантика лічильників PromQL',
          detail: '`gNMIc` підписується на сотні комутаторів, збагачує мітки (`device`, `interface`, `site`) і віддає `/metrics` або пушить через `remote_write` у Prometheus/VictoriaMetrics. У PromQL завжди обгортайте монотонні лічильники OpenConfig у `rate()` або `increase()`, які коректно обробляють обнулення 64-бітних лічильників.'
        }
      ],
      architectureDetails: [
        'Dial-In (gNMI `Subscribe`) проти Dial-Out (gRPC MDT): стандартний OpenConfig gNMI використовує **Dial-In** (колектор ініціює TCP/gRPC до порту `57400` комутатора у Mgmt VRF і надсилає `SubscribeRequest`). Окремі розгортання Cisco IOS-XE/XR MDT також підтримують Dial-Out (`mdt`), коли маршрутизатори самі відкривають вихідні TLS-сесії до колекторів за NAT/фаєрволом. Уніфікуйте mTLS сертифікати клієнта й сервера в обох режимах.',
        'Інженерія пропускної здатності та кардинальності колектора: підписка на повні дерева `/interfaces/...` з інтервалом `1s` на 1000 48-портових комутаторів породжує мільйони часових рядів Prometheus (`high cardinality`) і вичерпує RAM TSDB. Підписуйтесь вибірково лише на цінні листки (`in-errors`, `out-discards`, `in-octets`, `out-octets`, `session-state`) з `10s–15s` `SAMPLE` та `ON_CHANGE` для дискретних станів.',
        'Передумови та попередження про операційний ризик: перед увімкненням gNMI у продакшені перевірте запас CPU комутатора, жорстко прив’яжіть gNMI-сервер до Management VRF (`Mgmt-intf` / `MGMT`) з ACL лише для IP колекторів і переконайтеся, що NTP і SANs (`IP:<mgmt_ip>`, `DNS:<fqdn>`) збігаються з trustpoint колектора. Призначення `ON_CHANGE` на лічильники чи коливні значення dBm оптики перевантажить демон gRPC комутатора і колектор.',
        'Детермінований відкат: залишайте SNMPv3 моніторинг лише для читання паралельно під час міграції на gNMI, доки дашборди та алерти PromQL не пройдуть звірку паритету. Щоб миттєво відключити проблемну підписку gNMI без впливу на маршрутизацію, зупиніть контейнер/сервіс колектора `gnmic` або виконайте `no gnmi-yang` / `no management api gnmi` на пристрої.'
      ],
      cliTitles: [
        'Конфігурація мультипідписки колектора gNMIc (ON_CHANGE + SAMPLE -> Prometheus)',
        'Увімкнення gNMI-сервера на комутаторі (IOS-XE / Arista EOS) і правила PromQL для tail-drops/BGP'
      ],
      expected: 'Simulated evidence (offline lab model): `gnmic subscribe` встановлює mTLS HTTP/2 потоки до `10.250.0.11:57400`, видає `/interfaces/interface[name=Ethernet1]/state/counters/out-discards` кожні `10s` (`SAMPLE`), доставляє миттєву подію `ON_CHANGE` за `< 150ms` при переході BGP `ESTABLISHED -> IDLE` і публікує типізовані метрики Prometheus на `:9804/metrics`.',
      comparisonTable: {
        title: 'Опитування SNMPv3 проти потокової телеметрії OpenConfig gNMI',
        headers: ['Вимір', 'Застарілий SNMPv3 Polling', 'Телеметрія OpenConfig gNMI'],
        rows: [
          ['Транспорт і безпека', 'Опитування UDP/161; USM auth/priv на кожен пакет', 'gRPC/HTTP2 поверх TLS/mTLS (TCP/57400 або 6030)'],
          ['Моделювання даних', 'Неструктуровані вендорні ASN.1 OID MIB', 'Строго типізовані моделі OpenConfig YANG (`JSON_IETF`/`PROTO`)'],
          ['Затримка виявлення', 'Інтервал опитування (60s–300s) пропускає мікросплески', 'Субсекундний push стану `ON_CHANGE` + лічильники `SAMPLE` кожні 5–10 с'],
          ['Навантаження на Control Plane', 'Високі піки CPU під час повних обходів таблиць MIB', 'Низьке інкрементальне серіалізоване передавання прямо з БД пристрою']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увімкнення підписки `ON_CHANGE` на всі шляхи `/interfaces/interface/state` підіймає CPU gRPC комутатора > 80% і переповнює буфери колектора',
          causes: [
            'Підписка на батьківський контейнер `/interfaces/interface/state` у режимі `ON_CHANGE` змушує комутатор транслювати кожне оновлення лічильників байтів і пакетів по кілька разів на секунду!'
          ],
          resolution: [
            'Розділіть підписки: ставте `ON_CHANGE` виключно на дискретні перелічувані листки (`oper-status`, `session-state`) із `heartbeat-interval: 60s`, а для всіх числових лічильників використовуйте `SAMPLE` (`10s–15s`).'
          ]
        },
        {
          symptom: '`gnmic` пише `rpc error: code = Unavailable desc = connection error: x509: certificate is valid for 127.0.0.1, not 10.250.0.11`',
          causes: [
            'TLS-сертифікат комутатора не містив IP/DNS Subject Alternative Name (SAN) для адреси керування або сервер `gnmi` прив’язався до `default` VRF замість `MGMT`.'
          ],
          resolution: [
            'Випускайте серверні сертифікати комутаторів із явними `IP SAN` + `DNS SAN` під FQDN/IP керування та перевірте у `show netconf-yang status` / `show management api gnmi` прив’язку потрібного VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НІКОЛИ не можна вмикати режим gNMI `ON_CHANGE` на шлях `/interfaces/interface/state/counters/in-octets`?',
          a: 'Лічильники трафіку безперервно зростають із кожним пакетом. Режим `ON_CHANGE` змушує агент телеметрії комутатора серіалізувати й надсилати оновлення так швидко, як дозволяє внутрішній цикл, насичуючи CPU комутатора, смугу керування та БД часових рядів. Застосовуйте `SAMPLE` (напр. 10 с) для монотонних лічильників і лишайте `ON_CHANGE` лише для дискретних станів (`oper-status`, BGP `session-state`).',
          difficulty: 'Principal'
        },
        {
          q: 'Яку задачу вирішує `heartbeat-interval` на підписці gNMI у режимі `ON_CHANGE`?',
          a: 'Коли сесія BGP залишається `ESTABLISHED` днями, `ON_CHANGE` не генерує жодних повідомлень. Без `heartbeat-interval` (напр. 60 с) колектор Prometheus не здатен відрізнити стабільний спокійний стан від тихо завислого потоку телеметрії чи застарілої серії. Heartbeat періодично перевидає останній стан для надійності алертів свіжості.',
          difficulty: 'Principal'
        },
        {
          q: 'Як OpenConfig YANG спрощує мультивендорну спостережуваність порівняно з SNMP MIB?',
          a: 'SNMP вимагає підтримки окремих вендорних парсерів MIB (`CISCO-*`, `ARISTA-*`, `JUNIPER-*`) навіть для базових станів BGP або рівня оптики. OpenConfig задає єдину, незалежну від виробника схему YANG, завдяки якій один шлях підписки `gnmic` і одне правило Grafana/PromQL однаково працюють на Arista EOS, Cisco IOS-XE/XR та Juniper Junos.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в PromQL потрібно завжди обгортати лічильники байтів і помилок OpenConfig gNMI у `rate()` або `increase()`?',
          a: 'Телеметричні лічильники OpenConfig є монотонно зростаючими цілими числами з моменту завантаження пристрою (або переповнення/перезавантаження). Порівняння сирих значень ламається після ребуту чи скидання; `rate()` та `increase()` коректно обчислюють похідну за секунду й автоматично обробляють скидання лічильників.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка розділення підписок gNMI та виявлення мікросплесків у PromQL',
        objectives: [
          'Відокремити підписки `SAMPLE` для лічильників від `ON_CHANGE` для змін стану в `gnmic`.',
          'Перевірити виявлення приросту помилок/відкидань інтерфейсу через `rate()` у PromQL.'
        ],
        steps: [
          'Перевірте блок підписок у `gnmic.yaml`, упевнившись, що `in-octets`/`out-discards` використовують `stream-mode: sample`, а `session-state`/`oper-status` — `on_change` із `heartbeat-interval: 60s`.',
          'За нагоди запустіть `gnmic` проти локального вузла Containerlab Arista cEOS або Nokia SR Linux (`gnmic -a clab-topo-srl --insecure capabilities`) для огляду підтримуваних моделей OpenConfig YANG.',
          'Перевірте алерт-вираз PromQL `rate(...[2m]) > 0` на тестових метриках Prometheus.'
        ]
      }
    },
    {
      title: 'Sterowana modelami telemetria strumieniowa z OpenConfig YANG, gNMI Subscribe (ON_CHANGE/SAMPLE) i Prometheus Exporter',
      designBrief: 'Zastąp obciążające CPU odpytywanie SNMP zabezpieczonymi przez mTLS strumieniami gNMI Subscribe (ON_CHANGE dla przejść stanów, SAMPLE dla liczników monotonicznych), mapowanymi ze ścieżek OpenConfig YANG do alertów Prometheus/PromQL.',
      overview: 'Tradycyjne odpytywanie SNMPv3 co 5 minut przegapia mikrowybuchy odrzuceń kolejek, nasyca CPU płaszczyzny sterowania przechodzeniem drzew OID i dostarcza nietypowane MIB-y producentów. Telemetria sterowana modelami za pomocą **gNMI (gRPC Network Management Interface)** po HTTP/2 + TLS przesyła ustrukturyzowany stan **OpenConfig YANG** prosto z pamięci przełącznika do kolektorów `gNMIc` i Prometheus — zapewniając subsekundową widoczność zmian BGP (`ON_CHANGE`) oraz 10-sekundową telemetrię kolejek/CRC interfejsów (`SAMPLE`).',
      keyConcepts: [
        {
          term: 'Operacje RPC gNMI (`Capabilities`, `Get`, `Set`, `Subscribe`)',
          detail: 'gNMI działa po gRPC/HTTP2 (typowo TCP `57400`, `9339` lub `6030`) zabezpieczonym przez TLS/mTLS. `Capabilities` odkrywa wspierane modele YANG i kodowania (`JSON_IETF`, `PROTO`); `Get`/`Set` zastępują SNMP GET i edycje NETCONF; `Subscribe` otwiera trwałą dwukierunkową transmisję strumieniową.'
        },
        {
          term: 'Tryby subskrypcji: `STREAM` (`SAMPLE` vs `ON_CHANGE` vs `TARGET_DEFINED`)',
          detail: '`SAMPLE` wypycha okresowe migawki w stałych odstępach (np. `10s`) — idealne dla monotonicznych liczników pakietów/bajtów/kolejek. `ON_CHANGE` wysyła zdarzenie NATYCHMIAST przy zmianie dyskretnego liścia (`session-state: ESTABLISHED -> ACTIVE`, `oper-status: UP -> DOWN`) — ZERO opóźnienia odpytywania! Nigdy nie ustawiaj `ON_CHANGE` na licznikach bajtów `in-octets`!'
        },
        {
          term: 'Niezależne od dostawcy ścieżki OpenConfig YANG',
          detail: 'OpenConfig ujednolica liczniki Cisco, Arista i Juniper pod wspólnymi ścieżkami: `/interfaces/interface/state/counters` (`in-errors`, `out-discards`), `/network-instances/network-instance/protocols/protocol/bgp/neighbors/neighbor/state/session-state` oraz `/components/component/optical-channel/state` (poziomy mocy optycznej Rx/Tx DOM).'
        },
        {
          term: 'Kolektor gNMIc -> Prometheus / semantyka liczników PromQL',
          detail: '`gNMIc` subskrybuje setki przełączników, wzbogaca etykiety (`device`, `interface`, `site`) i wystawia `/metrics` lub wysyła przez `remote_write` do Prometheus/VictoriaMetrics. W PromQL zawsze opakowuj monotoniczne liczniki OpenConfig w `rate()` lub `increase()`, które czysto obsługują wyzerowania liczników 64-bitowych.'
        }
      ],
      architectureDetails: [
        'Dial-In (gNMI `Subscribe`) vs Dial-Out (gRPC MDT): standardowy OpenConfig gNMI używa **Dial-In** (kolektor inicjuje sesję TCP/gRPC na port `57400` przełącznika w Mgmt VRF i wysyła `SubscribeRequest`). Część wdrożeń Cisco IOS-XE/XR MDT obsługuje także Dial-Out (`mdt`), gdzie routery nawiązują wychodzące sesje TLS do kolektorów za NAT/zaporą. Standaryzuj certyfikaty mTLS po obu stronach w obu trybach.',
        'Inżynieria przepustowości i kardynalności kolektora: subskrypcja całych drzew `/interfaces/...` co `1s` na 1000 przełącznikach 48-portowych tworzy miliony szeregów czasowych w Prometheus (`high cardinality`) i wyczerpuje pamięć RAM bazy TSDB. Subskrybuj wybiórczo wartościowe liście (`in-errors`, `out-discards`, `in-octets`, `out-octets`, `session-state`) w trybie `10s–15s` `SAMPLE` oraz `ON_CHANGE` dla stanów dyskretnych.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem gNMI na produkcji zweryfikuj zapas CPU przełącznika, przypnij serwer gNMI wyłącznie do VRF zarządzania (`Mgmt-intf` / `MGMT`) z ACL ograniczonymi do adresów kolektorów i upewnij się, że NTP oraz SANs (`IP:<mgmt_ip>`, `DNS:<fqdn>`) zgadzają się z profilem zaufania mTLS. Ustawienie `ON_CHANGE` na zmiennych licznikach lub drgającym odczycie dBm optyki zaleje demona gRPC przełącznika i kolektor.',
        'Deterministyczny rollback: utrzymuj równolegle monitoring SNMPv3 tylko do odczytu podczas wdrażania gNMI, aż pulpity i alerty PromQL przejdą testy parytetu. Aby natychmiast wyłączyć wadliwą subskrypcję gNMI bez ingerencji w routing, zatrzymaj kontener/usługę kolektora `gnmic` lub wykonaj `no gnmi-yang` / `no management api gnmi` na urządzeniu.'
      ],
      cliTitles: [
        'Konfiguracja wielosubskrypcyjna kolektora gNMIc (ON_CHANGE + SAMPLE -> Prometheus)',
        'Konfiguracja serwera gNMI przełącznika (IOS-XE / Arista EOS) i reguły PromQL dla odrzuceń/BGP'
      ],
      expected: 'Simulated evidence (offline lab model): `gnmic subscribe` zestawia strumienie mTLS HTTP/2 do `10.250.0.11:57400`, wysyła `/interfaces/interface[name=Ethernet1]/state/counters/out-discards` co `10s` (`SAMPLE`), dostarcza zdarzenie `ON_CHANGE` w czasie `< 150ms` po przejściu BGP `ESTABLISHED -> IDLE` oraz eksponuje otypowane metryki Prometheus na `:9804/metrics`.',
      comparisonTable: {
        title: 'Odpytywanie SNMPv3 vs telemetria strumieniowa OpenConfig gNMI',
        headers: ['Wymiar', 'Klasyczne odpytywanie SNMPv3', 'Telemetria OpenConfig gNMI'],
        rows: [
          ['Transport i bezpieczeństwo', 'Odpytywanie UDP/161; USM auth/priv per pakiet', 'gRPC/HTTP2 po TLS/mTLS (TCP/57400 lub 6030)'],
          ['Modelowanie danych', 'Nieustrukturyzowane ASN.1 OID MIB producentów', 'Silnie typowane modele OpenConfig YANG (`JSON_IETF`/`PROTO`)'],
          ['Opóźnienie wykrycia', 'Interwał odpytywania (60s–300s) gubi mikrowybuchy', 'Subsekundowy push stanu `ON_CHANGE` + liczniki `SAMPLE` co 5–10 s'],
          ['Obciążenie Control Plane', 'Wysokie skoki CPU przy pełnym skanowaniu tablic MIB', 'Niskie przyrostowe wypychanie wprost z pamięci bazy urządzenia']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Włączenie subskrypcji `ON_CHANGE` dla całych ścieżek `/interfaces/interface/state` podbija CPU gRPC przełącznika powyżej 80% i przepełnia bufory kolektora',
          causes: [
            'Subskrypcja kontenera nadrzędnego `/interfaces/interface/state` w trybie `ON_CHANGE` zmusza przełącznik do wysyłania każdej zmiany liczników bajtów i pakietów wielokrotnie na sekundę!'
          ],
          resolution: [
            'Rozdziel subskrypcje: stosuj `ON_CHANGE` wyłącznie dla dyskretnych wyliczeniowych liści (`oper-status`, `session-state`) z `heartbeat-interval: 60s`, a dla wszystkich liczników liczbowych używaj `SAMPLE` (`10s–15s`).'
          ]
        },
        {
          symptom: '`gnmic` loguje `rpc error: code = Unavailable desc = connection error: x509: certificate is valid for 127.0.0.1, not 10.250.0.11`',
          causes: [
            'Certyfikat TLS przełącznika nie zawierał wpisu IP/DNS Subject Alternative Name (SAN) dla adresu zarządzania albo serwer `gnmi` związał się z domyślnym VRF zamiast `MGMT`.'
          ],
          resolution: [
            'Wystawiaj certyfikaty przełączników z jawnym `IP SAN` + `DNS SAN` dopasowanym do FQDN/IP zarządzania i sprawdź w `show netconf-yang status` / `show management api gnmi` przypisany VRF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie wolno konfigurować trybu gNMI `ON_CHANGE` na ścieżce `/interfaces/interface/state/counters/in-octets`?',
          a: 'Liczniki ruchu rosną nieprzerwanie z każdym pakietem. Tryb `ON_CHANGE` zmusza agenta telemetrii przełącznika do serializowania i wysyłania aktualizacji tak szybko, jak pozwala wewnętrzna pętla, nasycając CPU przełącznika, łącze zarządzania i bazę szeregów czasowych. Dla liczników monotonicznych używaj `SAMPLE` (np. 10 s), a `ON_CHANGE` rezerwuj wyłącznie dla dyskretnych przejść stanów (`oper-status`, BGP `session-state`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie zadanie spełnia `heartbeat-interval` w subskrypcji gNMI `ON_CHANGE`?',
          a: 'Gdy sesja BGP pozostaje w stanie `ESTABLISHED` przez wiele dni, `ON_CHANGE` nie wysyła żadnych komunikatów. Bez `heartbeat-interval` (np. 60 s) kolektor Prometheus nie odróżni zdrowej ciszy od po cichu zawieszonego strumienia telemetrii lub wygasłego szeregu. Heartbeat okresowo ponawia ostatni stan, utrzymując wiarygodność alertów świeżości.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób OpenConfig YANG upraszcza obserwowalność wielodostawczą względem SNMP MIB?',
          a: 'SNMP wymaga utrzymywania osobnych parserów MIB różnych dostawców (`CISCO-*`, `ARISTA-*`, `JUNIPER-*`) nawet dla prostych stanów BGP czy mocy optycznej. OpenConfig definiuje współdzielony, niezależny od producenta schemat YANG, dzięki czemu jedna ścieżka subskrypcji `gnmic` i jedna reguła Grafana/PromQL działają jednolicie na Arista EOS, Cisco IOS-XE/XR i Juniper Junos.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w PromQL należy zawsze opakowywać liczniki bajtów i błędów OpenConfig gNMI funkcją `rate()` lub `increase()`?',
          a: 'Liczniki telemetryczne OpenConfig są liczbami całkowitymi rosnącymi monotonicznie od uruchomienia urządzenia (lub zawinięcia/restartu). Porównywanie surowych wartości zawodzi po restarcie lub wyzerowaniu; `rate()` i `increase()` obliczają przyrost na sekundę oraz automatycznie obsługują resety liczników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: weryfikacja rozdziału subskrypcji gNMI oraz wykrywania mikrowybuchów w PromQL',
        objectives: [
          'Oddzielić subskrypcje `SAMPLE` dla liczników od `ON_CHANGE` dla przejść stanów w `gnmic`.',
          'Przetestować wykrywanie przyrostu błędów/odrzuceń interfejsów za pomocą `rate()` w PromQL.'
        ],
        steps: [
          'Przejrzyj blok subskrypcji w `gnmic.yaml` i potwierdź, że `in-octets`/`out-discards` mają `stream-mode: sample`, natomiast `session-state`/`oper-status` korzystają z `on_change` i `heartbeat-interval: 60s`.',
          'Opcjonalnie uruchom `gnmic` przeciw lokalnemu kontenerowi Containerlab Arista cEOS lub Nokia SR Linux (`gnmic -a clab-topo-srl --insecure capabilities`), aby przejrzeć możliwości OpenConfig YANG.',
          'Zweryfikuj regułę alertu PromQL `rate(...[2m]) > 0` na testowych metrykach Prometheus.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 11: automation / auto-vault-oidc-secrets-rbac
  // =========================================================================
  regTopic(
    'automation',
    'auto-vault-oidc-secrets-rbac',
    {
      title: 'Безсекретні конвеєри автоматизації: динамічні облікові дані HashiCorp Vault, OIDC JWT GitHub/GitLab і сліди аудиту',
      designBrief: 'Приберіть статичні паролі й довгоживучі SSH-ключі з репозиторіїв CI, інтегрувавши OIDC JWT GitHub/GitLab із HashiCorp Vault JWT Auth, випускаючи короткочасні SSH-сертифікати й динамічні секрети з bound_claims RBAC та незмінним аудитом.',
      overview: 'Зберігання статичних паролів TACACS+, ключів IAM або неротованих приватних SSH-ключів у секретах GitHub/GitLab перетворює один витік токена чи вразливість гілки на повну компрометацію мережі. Безсекретна автоматизація замінює статичні секрети на **OIDC Workload Identity Federation**: CI-раннер отримує ефемерний криптографічно підписаний JWT від GitHub/GitLab, обмінює його в **HashiCorp Vault** за суворими `bound_claims` (`repository`, `ref: refs/heads/main`, `environment: production`) та отримує короткочасні динамічні SSH-сертифікати або хмарні STS-токени, прив’язані до SHA коміту в журналах Vault і TACACS+.',
      keyConcepts: [
        {
          term: 'Федерація ідентичності OIDC JWT (`id-token: write`)',
          detail: 'Замість зберігання статичного `VAULT_TOKEN` у CI, GitHub Actions/GitLab CI випускає короткоживучий OIDC JWT (`iss`, `sub`, `repository`, `ref`, `environment`, `sha`) для кожного запуску. Vault перевіряє підпис JWT за публічним JWKS провайдера (`oidc_discovery_url`) без жодних спільних статичних секретів.'
        },
        {
          term: 'Суворий RBAC через `bound_claims` і `bound_subject`',
          detail: 'Ніколи не налаштовуйте роль Vault JWT лише з `bound_claims: { repository_owner: "my-org" }` — це дозволить БУДЬ-ЯКІЙ неперевіреній фіча-гілці чи тестовому репо в організації забирати бойові мережеві секрети! Жорстко прив’язуйте `repository`, `ref: "refs/heads/main"` і `environment: "production"` (або `job_workflow_ref`).'
        },
        {
          term: 'Клієнтський SSH CA у Vault проти статичних приватних ключів',
          detail: 'Замість одного спільного SSH-ключа на 20 раннерах раннер генерує ефемерну пару ключів у пам’яті та підписує публічний ключ у Vault (`ssh-client-signer/sign/netops-role`) із TTL 10 хвилин (`valid_before`), `valid_principals: "netops-ci"` та SHA коміту в розширеннях. Пристрої довіряють лише публічному ключу Vault CA (`TrustedUserCAKeys`).'
        },
        {
          term: 'Наскрізна криптографічна атрибуція в аудиті',
          detail: 'Пристрої аудиту Vault фіксують `actor` із JWT, `repository`, `sha`, `entity_id` та кожен виданий секрет/SSH-сертифікат. Зіставлення `serial` / `key_id` Vault із командами TACACS+ і syslog беззаперечно доводить, *який* PR і *хто* затвердив кожну CLI/RESTCONF-зміну.'
        }
      ],
      architectureDetails: [
        'Робота з мережевими пристроями без нативної підтримки SSH CA: тоді як Linux-сервери, Arista EOS і сучасні ОС нативно приймають сертифікати OpenSSH CA, застарілі пристрої IOS/FW часто підтримують лише пароль чи статичні ключі. Для них тримайте облікові дані у Vault KV v2 з авторотацією через брокера, видавайте вузькоскоповані токени (`ttl=15m`) на сайт/роль і відкликайте токен Vault на кроці `always()`.',
        'Розділення ролей за радіусом ураження: відокремлюйте ролі лише для читання у PR (`netops-pr-plan`: токен Batfish/NetBox read-only) від привілейованих ролей розгортання (`netops-prod-apply`: дозволена ЛИШЕ для `environment: production` + `refs/heads/main` після ручного схвалення).',
        'Передумови та попередження про операційний ризик: перш ніж прибирати статичні паролі break-glass або переводити раннери на Vault OIDC + SSH CA, перевірте жорстку синхронізацію NTP між Vault, раннерами та цільовими комутаторами (розсинхрон понад `30s` ламає перевірку `valid_after`/`valid_before` сертифікатів SSH!), збережіть офлайн/OOB апаратно-захищений обліковий запис break-glass в окремому фізичному сейфі на випадок недоступності самого Vault під час аварії мережі та протестуйте відхилення `bound_claims` із гілки, відмінної від `main`.',
        'Детермінований відкат і екстрене відкликання: при підозрі на компрометацію CI-раннера негайно вимкніть роль Vault JWT (`vault delete auth/jwt/role/netops-prod`) або відкличте всі активні оренди (`vault lease revoke -prefix auth/jwt/`), миттєво перекривши доступ за короткий TTL (`<= 15m`) без ротації статичних паролів на 1000 комутаторах. При збої OIDC під час аварії P1 дійте за документованим регламентом OOB break-glass бастіону.'
      ],
      cliTitles: [
        'Налаштування ролі OIDC JWT Auth та ефемерного підписувача SSH CA у HashiCorp Vault',
        'Безсекретне завдання GitHub Actions з обміном OIDC JWT на ефемерний SSH-сертифікат Vault'
      ],
      expected: 'Simulated evidence (offline lab model): завдання фіча-гілки при `vault write auth/jwt/login role=netops-prod` отримують відмову `error validating claims: claim "ref" does not match`; схвалені запуски з `main` у `environment: production` отримують токен Vault на `15m` + підписаний `ed25519` SSH-сертифікат із `sha-<commit>`, виконують деплой і викликають `vault token revoke -self` у `always()`.',
      comparisonTable: {
        title: 'Порівняння моделей керування обліковими даними в автоматизації',
        headers: ['Модель', 'Час життя секрету', 'Радіус витоку', 'Атрибуція в аудиті'],
        rows: [
          ['Статичний SSH-ключ/пароль у секретах CI', 'Місяці / Роки', 'Повний доступ до ручної ротації по всьому флоту', 'Лише знеособлений сервісний акаунт'],
          ['Vault Static KV + AppRole SecretID', 'Статичний KV + ротований SecretID', 'Вікно вразливості між ротаціями при витоку', 'Фіксує раннер CI, слабкий зв’язок із комітом'],
          ['Vault OIDC JWT + динамічні секрети / SSH CA', '5–15 хвилин на задачу', 'Нуль статичних секретів у CI; автоматичне протухання за хвилини', 'Точний Git actor, репо, гілка, середовище і SHA в логах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Схвалений деплой із гілки `main` падає під час автентифікації у Vault із помилкою `claim "environment" does not match` або `invalid audience`',
          causes: [
            'Завдання GitHub Actions не вказало `environment: production` (через що JWT не містив клейма `environment`) АБО `bound_audiences` не збігся з audience, запитаним у `vault-action`.'
          ],
          resolution: [
            'Переконайтеся, що CI-задача задає `environment: production`, який відповідає `bound_claims.environment` у ролі Vault JWT, і узгодьте `audience` (`jwtAudience`) з `bound_audiences`.'
          ]
        },
        {
          symptom: 'Ефемерний SSH-сертифікат із Vault працює у ДЦ-1, але падає на пристроях ДЦ-2 із `Permission denied (publickey)`',
          causes: [
            'Розбіжність годинника NTP у ДЦ-2 перевищила допуск `valid_after` у Vault (напр., годинник комутатора відставав на 2 хвилини від UTC), або на вузлах ДЦ-2 не було `TrustedUserCAKeys`.'
          ],
          resolution: [
            'Перевірте синхронізацію NTP (`show ntp status` / `chronyc tracking`) на серверах Vault, CI-раннерах і всіх пристроях мережі; підтвердьте встановлення публічного ключа CA у ДЦ-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому вилучення `ref` або `environment` із `bound_claims` Vault OIDC небезпечне, навіть якщо обмежено `repository`?',
          a: 'Якщо `bound_claims` перевіряє лише `repository`, будь-який розробник, створивши неперевірену фіча-гілку чи змінивши YAML робочого процесу на гілці, зможе випустити валідний OIDC JWT і витягти бойові секрети мережі з Vault! Прив’язка `ref: "refs/heads/main"` І `environment: "production"` вимагає захисту гілок і рев’ю колег, перш ніж Vault видасть бойовий токен.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим ефемерні SSH-сертифікати Vault безпечніші за щоквартальну ротацію статичних SSH-ключів?',
          a: 'Статичні SSH-ключі діють доти, доки їх вручну не видалять з усіх `authorized_keys` / конфігів AAA, і не показують, який саме CI-запуск їх використав. Підписані у Vault SSH-сертифікати автоматично протухають за 10–15 хвилин (`valid_before`), не вимагають розсилки ключів користувачів на комутатори (достатньо довіри єдиному публічному ключу Vault CA) і вшивають `key_id`/SHA коміту для розслідувань.',
          difficulty: 'Principal'
        },
        {
          q: 'Який механізм аварійного доступу (break-glass) мусить існувати при переході всієї автоматизації та бастіонів на HashiCorp Vault?',
          a: 'Уникайте циклічної залежності («курка та яйце»): якщо аварія ядра мережі перекрила шлях до самого кластера Vault, інженери все одно мають потрапити на пристрої для відновлення маршрутизації! Тримайте окремий локальний/екстрений break-glass обліковий запис, захищений апаратним MFA в ізольованому офлайн-сховищі без залежності від доступності Vault по WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому CI-завдання все одно повинне викликати `vault token revoke -self` у блоці `if: always()`, навіть коли TTL токена Vault лише 15 хвилин?',
          a: 'Якщо задача завершилася за 45 секунд, короткочасний токен іще 14 хвилин залишатиметься дійсним — створюючи зайве вікно експозиції у разі компрометації пам’яті чи логів self-hosted раннера. Явне відкликання в `always()` звужує час дії токена суворо до фактичної тривалості роботи задачі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: тестування прив’язки OIDC Claims і життєвого циклу короткоживучого SSH-сертифіката',
        objectives: [
          'Перевірити, що `bound_claims` Vault відхиляє JWT-клейми не з гілки `main`.',
          'Підписати й оглянути TTL і `principals` ефемерного SSH-сертифіката через `ssh-keygen -L`.'
        ],
        steps: [
          'У локальному контейнері `vault server -dev` увімкніть рушій секретів `ssh` (`vault secrets enable -path=ssh-client-signer ssh`) і налаштуйте CA.',
          'Створіть роль `netops-ci` з `ttl: 10m`, підпишіть тестовий публічний ключ і перевірте його командою `ssh-keygen -L -f /tmp/ephem_key-cert.pub`, упевнившись у полях `Valid: from ... to ...` і `Principals: netops-ci`.',
          'Проаналізуйте JSON-політику `auth/jwt/role/netops-prod` і задокументуйте, чому вилучення `environment` або `ref` розширює радіус ураження.'
        ]
      }
    },
    {
      title: 'Bezhasłowe potoki automatyzacji: dynamiczne poświadczenia HashiCorp Vault, OIDC JWT GitHub/GitLab i ścieżki audytu',
      designBrief: 'Wyeliminuj statyczne hasła i długowieczne klucze SSH z repozytoriów CI, federując OIDC JWT GitHub/GitLab z uwierzytelnianiem HashiCorp Vault JWT, wydając krótkotrwałe certyfikaty SSH i dynamiczne poświadczenia z bound_claims RBAC i niezmiennym audytem.',
      overview: 'Przechowywanie statycznych haseł TACACS+, kluczy IAM czy nierotowanych prywatnych kluczy SSH w sekretach GitHub/GitLab zamienia pojedynczy wyciek tokena lub podatność na gałęzi w pełne przejęcie sieci. Bezhasłowa automatyzacja zastępuje statyczne sekrety **federacją tożsamości obciążeń OIDC**: runner CI pobiera efemeryczny, kryptograficznie podpisany JWT z GitHub/GitLab, wymienia go w **HashiCorp Vault** pod ścisłymi `bound_claims` (`repository`, `ref: refs/heads/main`, `environment: production`) i otrzymuje krótkotrwałe dynamiczne certyfikaty SSH lub chmurowe tokeny STS powiązane z SHA commita w logach Vault i TACACS+.',
      keyConcepts: [
        {
          term: 'Federacja tożsamości OIDC JWT (`id-token: write`)',
          detail: 'Zamiast trzymać statyczny `VAULT_TOKEN` w CI, GitHub Actions/GitLab CI wystawia krótkotrwały OIDC JWT (`iss`, `sub`, `repository`, `ref`, `environment`, `sha`) dla każdego uruchomienia. Vault weryfikuje podpis JWT względem publicznego punktu JWKS dostawcy (`oidc_discovery_url`) bez żadnych współdzielonych statycznych sekretów.'
        },
        {
          term: 'Ścisły RBAC przez `bound_claims` i `bound_subject`',
          detail: 'Nigdy nie konfiguruj roli Vault JWT tylko z `bound_claims: { repository_owner: "my-org" }` — pozwoliłoby to KAŻDEJ nieprzejrzanej gałęzi lub testowemu repozytorium w organizacji pobierać produkcyjne sekrety sieci! Wiąż ściśle `repository`, `ref: "refs/heads/main"` i `environment: "production"` (lub `job_workflow_ref`).'
        },
        {
          term: 'Klienckie CA SSH w Vault vs statyczne klucze prywatne',
          detail: 'Zamiast dzielić jeden statyczny klucz SSH na 20 runnerach, runner generuje efemeryczną parę kluczy w pamięci i prosi Vault (`ssh-client-signer/sign/netops-role`) o podpis z 10-minutowym TTL (`valid_before`), `valid_principals: "netops-ci"` oraz rozszerzeniem niosącym SHA commita. Urządzenia ufają wyłącznie publicznemu kluczowi Vault CA (`TrustedUserCAKeys`).'
        },
        {
          term: 'Pełna kryptograficzna atrybucja w ścieżkach audytu',
          detail: 'Urządzenia audytowe Vault zapisują `actor` z JWT, `repository`, `sha`, `entity_id` oraz wydany sekret/certyfikat SSH. Skorelowanie numeru `serial` / `key_id` z Vault z rejestrowaniem poleceń TACACS+ i syslog jednoznacznie dowodzi, *który* PR i *kto* zatwierdził każdą zmianę CLI/RESTCONF.'
        }
      ],
      architectureDetails: [
        'Obsługa urządzeń sieciowych bez natywnego wsparcia SSH CA: podczas gdy serwery Linux, Arista EOS i nowoczesne systemy natywnie weryfikują certyfikaty OpenSSH CA, starsze urządzenia IOS/FW często wspierają jedynie hasło lub statyczne klucze. Dla nich utrzymuj poświadczenia w Vault KV v2 z autorotacją przez brokera, wydawaj wąsko zakrojone tokeny (`ttl=15m`) per lokalizacja/rola i unieważniaj token Vault w kroku `always()`.',
        'Separacja ról według promienia rażenia: rozdziel role tylko do odczytu dla PR (`netops-pr-plan`: token tylko do odczytu Batfish/NetBox) od ról uprzywilejowanych do wdrożeń (`netops-prod-apply`: dozwolona WYŁĄCZNIE dla `environment: production` + `refs/heads/main` po ręcznej akceptacji).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed usunięciem statycznych haseł break-glass lub przejściem runnerów na Vault OIDC + SSH CA zweryfikuj ścisłą synchronizację NTP między Vault, runnerami i przełącznikami (dryf zegara > `30s` psuje weryfikację `valid_after`/`valid_before` certyfikatów SSH!), zachowaj odizolowane konto awaryjne break-glass chronione sprzętowym MFA w osobnym fizycznym sejfie na wypadek odcięcia samego Vault podczas awarii sieci i przetestuj odrzucenie `bound_claims` z gałęzi innej niż `main`.',
        'Deterministyczny rollback i awaryjne odwołanie dostępu: przy podejrzeniu kompromitacji runnera CI natychmiast wyłącz rolę Vault JWT (`vault delete auth/jwt/role/netops-prod`) lub unieważnij wszystkie aktywne dzierżawy (`vault lease revoke -prefix auth/jwt/`), ucinając dostęp w krótkim TTL (`<= 15m`) bez rotowania statycznych haseł na 1000 przełącznikach. Przy awarii OIDC podczas incydentu P1 postępuj zgodnie z procedurą bastionu OOB break-glass.'
      ],
      cliTitles: [
        'Konfiguracja roli OIDC JWT Auth i efemerycznego podpisującego SSH CA w HashiCorp Vault',
        'Bezhasłowe zadanie GitHub Actions wymieniające OIDC JWT na efemeryczny certyfikat SSH z Vault'
      ],
      expected: 'Simulated evidence (offline lab model): uruchomienia z gałęzi roboczych próbujące `vault write auth/jwt/login role=netops-prod` kończą się błędem `error validating claims: claim "ref" does not match`; zatwierdzone zadania na `main` w `environment: production` pobierają token Vault na `15m` + podpisany certyfikat `ed25519` SSH z `sha-<commit>`, wdrażają zmianę i wykonują `vault token revoke -self` w kroku `always()`.',
      comparisonTable: {
        title: 'Porównanie modeli zarządzania poświadczeniami w automatyzacji',
        headers: ['Model', 'Czas życia poświadczeń', 'Promień wycieku', 'Atrybucja audytowa'],
        rows: [
          ['Statyczny klucz SSH/hasło w sekretach CI', 'Miesiące / Lata', 'Pełny dostęp aż do ręcznej rotacji w całej flocie', 'Tylko ogólne konto serwisowe'],
          ['Vault Static KV + AppRole SecretID', 'Statyczny KV + rotowany SecretID', 'Okno podatności między rotacjami po wycieku', 'Wskazuje runner CI, słabe powiązanie z commitem'],
          ['Vault OIDC JWT + dynamiczne poświadczenia / SSH CA', '5–15 minut na zadanie', 'Zero statycznych sekretów w CI; wygasa automatycznie po minutach', 'Dokładny Git actor, repo, gałąź, środowisko i SHA w logach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zatwierdzone wdrożenie z gałęzi `main` zawodzi przy uwierzytelnianiu w Vault błędem `claim "environment" does not match` lub `invalid audience`',
          causes: [
            'Zadanie GitHub Actions pominęło `environment: production` (więc JWT nie zawierało roszczenia `environment`) ALBO `bound_audiences` nie pasowało do audience żądanego przez `vault-action`.'
          ],
          resolution: [
            'Upewnij się, że zadanie CI ustawia `environment: production` zgodnie z `bound_claims.environment` w roli Vault JWT oraz uzgodnij `audience` (`jwtAudience`) z `bound_audiences`.'
          ]
        },
        {
          symptom: 'Efemeryczny certyfikat SSH z Vault działa w DC-1, ale zawodzi na urządzeniach DC-2 błędem `Permission denied (publickey)`',
          causes: [
            'Rozjazd zegara NTP w DC-2 przekroczył tolerancję `valid_after` w Vault (np. zegar przełącznika spóźniał się o 2 minuty względem UTC) albo na węzłach DC-2 zabrakło `TrustedUserCAKeys`.'
          ],
          resolution: [
            'Zweryfikuj synchronizację NTP (`show ntp status` / `chronyc tracking`) na serwerach Vault, runnerach CI i wszystkich urządzeniach sieciowych; potwierdź wgranie klucza publicznego CA w DC-2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pominięcie `ref` lub `environment` w `bound_claims` Vault OIDC jest niebezpieczne, nawet jeśli ograniczysz `repository`?',
          a: 'Jeśli `bound_claims` sprawdza tylko `repository`, dowolny programista tworząc nieprzejrzaną gałąź funkcyjną lub modyfikując YAML potoku na gałęzi, może wygenerować ważny OIDC JWT i wyciągnąć produkcyjne sekrety sieci z Vault! Powiązanie `ref: "refs/heads/main"` ORAZ `environment: "production"` wymusza ochronę gałęzi i akceptację recenzenta zanim Vault wyda produkcyjny token.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób efemeryczne certyfikaty SSH z Vault podnoszą bezpieczeństwo sieci względem kwartalnej rotacji statycznych kluczy SSH?',
          a: 'Statyczne klucze SSH pozostają ważne do momentu ręcznego wyczyszczenia z każdego `authorized_keys` / konfiguracji AAA i nie wskazują, które uruchomienie CI ich użyło. Podpisane przez Vault certyfikaty SSH wygasają automatycznie po 10–15 minutach (`valid_before`), nie wymagają rozpychania kluczy na przełączniki (urządzenia ufają jednemu kluczowi publicznemu Vault CA) i osadzają `key_id`/SHA commita dla celów śledczych.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie zabezpieczenie awaryjne (break-glass) musi istnieć przy migracji całej automatyzacji i bastionów SSH na HashiCorp Vault?',
          a: 'Unikaj zależności cyklicznej („jajko i kura”): jeśli awaria rdzenia sieci odetnie łączność z samym klastrem Vault, inżynierowie nadal muszą zalogować się na urządzenia, aby naprawić routing! Utrzymuj dedykowane lokalne/awaryjne konto break-glass chronione sprzętowym MFA, przechowywane offline w bezpiecznym sejfie bez zależności od osiągalności Vault po WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zadanie CI powinno mimo wszystko wywoływać `vault token revoke -self` w kroku `if: always()`, nawet jeśli TTL tokena Vault wynosi tylko 15 minut?',
          a: 'Jeśli zadanie zakończy się w 45 sekund, krótkotrwały token pozostałby ważny jeszcze przez 14 minut — tworząc zbędne okno ekspozycji w razie odczytu pamięci lub logów runnera self-hosted. Jawne unieważnienie w `always()` zawęża czas życia tokena dokładnie do czasu wykonywania zadania.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: test powiązania OIDC Claims i cyklu życia krótkotrwałego certyfikatu SSH',
        objectives: [
          'Zweryfikować, że `bound_claims` Vault odrzuca roszczenia JWT spoza gałęzi `main`.',
          'Podpisać oraz zbadać TTL i `principals` efemerycznego certyfikatu SSH poleceniem `ssh-keygen -L`.'
        ],
        steps: [
          'W lokalnym kontenerze `vault server -dev` włącz silnik sekretów `ssh` (`vault secrets enable -path=ssh-client-signer ssh`) i skonfiguruj CA.',
          'Utwórz rolę `netops-ci` z `ttl: 10m`, podpisz testowy klucz publiczny i zbadaj go przez `ssh-keygen -L -f /tmp/ephem_key-cert.pub`, sprawdzając pola `Valid: from ... to ...` i `Principals: netops-ci`.',
          'Przeanalizuj JSON dla `auth/jwt/role/netops-prod` i udokumentuj, dlaczego usunięcie `environment` lub `ref` poszerza promień rażenia.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 12: automation / auto-firmware-swim-orchestration
  // =========================================================================
  regTopic(
    'automation',
    'auto-firmware-swim-orchestration',
    {
      title: 'Автоматизована мультивендорна оркестрація оновлення прошивок SWIM: передпольотні перевірки місця/пірів, staging і критерії переривання',
      designBrief: 'Автоматизуйте керування образами ПЗ (SWIM) на мультивендорних комутаторах і фаєрволах через SHA-512 валідацію, передпольотні інваріанти flash/HA, неруйнівне передзавантаження та жорсткі похвильові критерії переривання (Abort Criteria).',
      overview: 'Автоматизація оновлення прошивок на сотнях комутаторів і міжмережевих екранів без суворих передпольотних інваріантів і хвильових меж перетворює пошкоджений файл чи одночасне перезавантаження обох вузлів HA на масштабну аварію з фізичним виїздом. Корпоративний конвеєр **SWIM (Software Image Management)** розділяє оновлення на безпечні неруйнівні фази (каталог еталонних образів + SHA-512 -> передпольотні шлюзи здоров’я й вільного місця -> попереднє копіювання поза вікном) перед хвильовою активацією з автоматичними перевірками pyATS/BGP після ребуту та жорсткими критеріями зупинки.',
      keyConcepts: [
        {
          term: 'Каталог Golden Image та криптографічна перевірка SHA-512',
          detail: 'Ведіть затверджений реєстр Golden Image, що зв’язує апаратний PID (`C9300-48UXM`, `DCS-7050SX3`, `PA-3420`) -> цільову версію NOS -> точний SHA-512 вендора. Ніколи не покладайтеся лише на розмір файлу — запускайте на пристрої `verify /sha512 flash:...` (або `sha512sum`) *до* планування активації!'
        },
        {
          term: 'Обов’язкові передпольотні інваріанти (збій до передачі/ребуту)',
          detail: 'Перед оновленням БУДЬ-ЯКОГО пристрою перевірте: (1) вільної пам’яті flash/bootflash >= `2.5x` розміру образу (заздалегідь виконайте `install remove inactive`!), (2) `running-config == startup-config` (`write memory`), (3) партнер HA/SVL/VSX/MLAG у стані `In-Sync` / `SSO Ready` (НІКОЛИ не оновлюйте деградовану HA-пару!), (4) справні подвійні БЖ і (5) знятий еталон сусідів BGP/OSPF/LACP.'
        },
        {
          term: 'Неруйнівний Pre-Staging проти активації у вікні обслуговування',
          detail: 'Копіюйте образи та розпаковуйте пакети в робочі години (`staging`-фаза) із нульовим впливом на трафік, перевіряючи SHA-512 та змінні завантаження (`packages.conf` в Install Mode IOS-XE). Під час вікна обслуговування виконується лише перезавантаження/перемикання — скорочуючи тривалість вікна на 60–80%.'
        },
        {
          term: 'Ізоляція хвиль і жорсткі критерії переривання (Abort Criteria)',
          detail: 'Оновлюйте Canary -> Wave A (Peer 1 / Secondary HA) -> Post-Reload Soak та шлюз pyATS -> Wave B (Peer 2 / Primary HA). Негайно зупиняйте весь флот, якщо: (a) Canary не повернувся в межах SLA, (b) з’явилися нові помилки CRC/оптики, (c) порушено паритет BGP/OSPF/STP/NAC або (d) будь-який пристрій упав у ROMMON.'
        }
      ],
      architectureDetails: [
        'IOS-XE Bundle проти Install Mode та SWIM у Catalyst Center: сучасні комутатори Catalyst 9000 ПОВИННІ працювати в **Install Mode** (`boot system flash:packages.conf`, оновлення через `install add file ... activate commit`) замість застарілого Bundle Mode (`.bin`), який марнує RAM і сповільнює ребут/ISSU. У GUI Catalyst Center (`Design > Image Repository` і `Provision > Inventory > Software Images`) маркуйте Golden Images та плануйте `Distribute` окремо від `Activate`.',
        'Мультивендорні нюанси послідовності HA: на Palo Alto HA (спершу `ha-passive` -> suspend/failover -> оновлення піра), Aruba VSX (`vsx update-software`, що координує Secondary потім Primary) та Arista MLAG (`reload-delay` + режим обслуговування одного шасі з BGP graceful-restart/drain) автоматизація НЕ ПОВИННА планувати обидва вузли в одній паралельній групі Ansible/Nornir!',
        'Передумови та попередження про операційний ризик: спроба `install add file ... activate commit` на стеку Catalyst 9300 StackWise без достатнього вільного місця `flash:` на КОЖНОМУ учаснику стеку (`flash-1:`..`flash-4:`) або з некоректним `boot` відправить учасників у `V-Mismatch` чи ROMMON після перезавантаження! Завжди перевіряйте простір на ВСІХ учасниках і запускайте `install remove inactive` заздалегідь. Ніколи не запускайте автоматизоване оновлення при несправному БЖ/вентиляторі чи недоступній OOB-консолі.',
        'Детермінований відкат: у режимі IOS-XE `install add ... activate` (без негайного `commit`) комутатор автоматично повертається до попереднього набору `packages.conf`, якщо `install commit` не підтверджено в межах таймера переривання (`install abort`). Для вже зафіксованих або нетранзакційних платформ зберігайте попередній Golden Image на `flash:`/`/mnt/flash` разом із резервним `startup-config` для чистого відновлення на наступному ребуті.'
      ],
      cliTitles: [
        'Передпольотний шлюз SWIM на Python / Nornir (перевірка місця, SHA-512, стеку та HA Sync)',
        'Неінтерактивний Install Mode SWIM на Catalyst 9300/9500 і пре-стейджинг Arista EOS'
      ],
      expected: 'Simulated evidence (offline lab model): `evaluate_swim_preflight()` відхиляє будь-який комутатор, у якого `flash-2` має `< 2.5x` вільного простору, `ha_sync_state == "DEGRADED"` або `unsaved_config_diff == True` ЩЕ ДО копіювання чи ребуту; на IOS-XE команда `install add ... activate auto-abort-timer 00:15:00` автоматично відкочує ПЗ до попередніх пакетів, якщо автоматизація не виконає `install commit` протягом 15 хвилин.',
      comparisonTable: {
        title: 'Типові відмови під час SWIM-оновлень і автоматизовані запобіжники',
        headers: ['Ризик відмови', 'Приклад платформи', 'Автоматизований запобіжник SWIM'],
        rows: [
          ['Вичерпання flash при розпакуванні', 'Переповнений flash учасника 2 у Catalyst 9300', 'Перевірка `free >= 2.5x` на ВСІХ членах стеку + `install remove inactive`'],
          ['Пошкоджена передача SCP/HTTPS', 'Усічений файл `.bin`/`.swi`', 'Обов’язкова локальна команда `verify /sha512` за каталогом Golden Catalog перед ребутом'],
          ['Одночасний збій пари HA', 'Обидва вузли vPC/VSX/PA-HA перезавантажено разом', 'Розподіл інвентарю по `wave` + передпольотна перевірка `ha_sync_state`'],
          ['Деградація маршрутизації після апгрейду', 'Нова NOS вносить регресію BGP/MTU', '`auto-abort-timer` + післяребутний шлюз pyATS + жорсткий Canary Abort']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Стек Catalyst 9300 перезавантажується після автоматичного оновлення, і Member 3 не приєднується через `V-Mismatch` або падає в `switch:` ROMMON',
          causes: [
            'Передпольотний скрипт перевірив вільний flash лише на активному комутаторі (`flash:`), проігнорувавши `flash-3:`, де закінчилося місце під час розпакування `.pkg`, АБО `boot system` досі посилався на старий `.bin` замість `packages.conf`.'
          ],
          resolution: [
            'Забезпечте перевірку `dir all-filesystems` на кожному учаснику (`flash-1:`..`flash-N:`) для запасу `>= 2.5x`, гарантуйте `boot system flash:packages.conf` + `no boot manual` і вмикайте `software auto-upgrade` / `install add ... activate`.'
          ]
        },
        {
          symptom: 'Оновлення Switch-A у парі MLAG/VSX спричиняє 100% простій трафіку замість безшовного перемикання',
          causes: [
            'Автоматизація не перевірила до ребуту стан `peer-link` / ISL і резервування портів доступу (частина серверів була одноплечою лише в Switch-A, або на Switch-B уже тривала помилка BGP/STP).'
          ],
          resolution: [
            'Обов’язково перевіряйте `ha_sync_state == IN_SYNC` до старту, контролюйте карту двоплечих/одноплечих підключень і м’яко дренуйте BGP (`bgp maintenance` / AS-prepend / cost-out) перед перезавантаженням.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому передпольотний скрипт SWIM мусить вимагати `free_space >= 2.5x` розміру образу на КОЖНОМУ учаснику стеку, а не лише на головному комутаторі?',
          a: 'В IOS-XE Install Mode завантаження `.bin` (`1x`), розпакування підпакетів `.pkg` (`~1x`) та утримання файлів відкату вимагають понад двократний розмір образу на КОЖНІЙ фізичній флеш-пам’яті стеку (`flash-1:`..`flash-N:`). Перевірка лише активного `flash:` дозволяє 3-му комутатору тихо провалити розпакування й завантажитися у `V-Mismatch` або ROMMON.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розділення IOS-XE `install activate auto-abort-timer` та `install commit` забезпечує детермінований відкат?',
          a: 'Якщо запустити `install add ... activate commit` однією командою, а нова ОС зламає доступ керування чи BGP, зміну буде зафіксовано назавжди. Відмова від миттєвого `commit` із `auto-abort-timer 00:15:00` змушує комутатор автоматично відкотитися до попередніх робочих пакетів, якщо автоматизація не зможе підключитися та виконати `install commit` після верифікації.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому конвеєри SWIM повинні відокремлювати розповсюдження/пре-стейджинг образів від активації у вікні обслуговування?',
          a: 'Копіювання 1–2 ГБ образів NOS через повільні WAN-канали на 200 комутаторів філій і перевірка SHA-512 займають години й не впливають на трафік. Виконання дистрибуції в робочі дні гарантує, що 100% образів уже перевірено на flash ще до відкриття короткого вікна змін, мінімізуючи тривалість простою.',
          difficulty: 'Senior'
        },
        {
          q: 'Які жорсткі критерії переривання (Abort Criteria) мають зупиняти автоматизоване хвильове оновлення флоту?',
          a: 'Зупиняйте негайно, якщо: (1) будь-який вузол Canary чи Wave A не вклався у SLA повернення після ребуту, (2) післяребутний pyATS/Suzieq провалив паритет BGP/OSPF/LACP/CRC, (3) пара HA/MLAG/VSX не синхронізувалася в межах вікна витримки або (4) syslog/телеметрія зафіксували crashinfo чи апаратну тривогу БЖ/оптики.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: створення й тестування передпольотного шлюзу SWIM та таймера відкату',
        objectives: [
          'Перехопити брак пам’яті учасника стеку, незбіг SHA-512 та деградований стан HA до оновлення.',
          'Перевірити двоетапний сценарій `activate auto-abort-timer` -> `pyATS gate` -> `install commit`.'
        ],
        steps: [
          'Запустіть `evaluate_swim_preflight()` у Python на чистому мок-словнику комутатора й переконайтеся у поверненні `(True, [])`.',
          'Зменште `flash_free_mb_by_member["flash-3"]` нижче `2.5x`, а потім змініть `ha_sync_state` на `"DEGRADED"`, перевіривши негайну відмову до стейджингу/ребуту.',
          'Опишіть точну послідовність команд pre-stage проти активації у вікні для IOS-XE/EOS/PAN-OS із зазначенням SLA відкату.'
        ]
      }
    },
    {
      title: 'Zautomatyzowana wielodostawcowa orkiestracja aktualizacji firmware SWIM: testy przedlotowe miejsca/peerów, staging i kryteria przerwania',
      designBrief: 'Zautomatyzuj zarządzanie obrazami oprogramowania (SWIM) na przełącznikach i zaporach wielu producentów poprzez weryfikację SHA-512, niezmienniki przedlotowe flash/HA, bezprzerwowy pre-staging oraz ścisłe falowe kryteria przerwania (Abort Criteria).',
      overview: 'Automatyzacja aktualizacji firmware na setkach przełączników i zapór bez rygorystycznych niezmienników przedlotowych i granic fal zmienia uszkodzony plik lub równoczesny restart obu węzłów HA w wielooddziałową awarię wymagającą wyjazdu na miejsce. Korporacyjny proces **SWIM (Software Image Management)** rozdziela aktualizacje na bezpieczne etapy bez wpływu na ruch (katalog Golden Image + SHA-512 -> bramki zdrowia i miejsca -> kopiowanie poza oknem) przed falową aktywacją z automatycznymi testami pyATS/BGP po restarcie oraz twardymi kryteriami przerwania.',
      keyConcepts: [
        {
          term: 'Katalog Golden Image i kryptograficzna weryfikacja SHA-512',
          detail: 'Utrzymuj zatwierdzony rejestr Golden Image mapujący sprzętowy PID (`C9300-48UXM`, `DCS-7050SX3`, `PA-3420`) -> docelową wersję NOS -> dokładną sumę SHA-512 producenta. Nigdy nie ufaj samemu rozmiarowi pliku — wykonuj na urządzeniu `verify /sha512 flash:...` (lub `sha512sum`) *zanim* zaplanujesz aktywację!'
        },
        {
          term: 'Obowiązkowe niezmienniki przedlotowe (zatrzymanie przed transferem/restartem)',
          detail: 'Przed aktualizacją KAŻDEGO urządzenia sprawdź: (1) wolne miejsce flash/bootflash >= `2.5x` rozmiaru obrazu (usuń wcześniej nieużywane paczki przez `install remove inactive`!), (2) `running-config == startup-config` (`write memory`), (3) partner HA/SVL/VSX/MLAG w stanie `In-Sync` / `SSO Ready` (NIGDY nie aktualizuj zdegradowanej pary HA!), (4) sprawne podwójne zasilacze i (5) zapisany wzorzec sąsiadów BGP/OSPF/LACP.'
        },
        {
          term: 'Bezprzerwowy Pre-Staging vs aktywacja w oknie serwisowym',
          detail: 'Kopiuj obrazy i rozpakowuj pakiety w godzinach roboczych (faza `staging`) z zerowym wpływem na ruch, weryfikując SHA-512 i zmienne startowe (`packages.conf` w trybie Install Mode IOS-XE). W oknie serwisowym odbywa się wyłącznie restart/przełączenie — skracając okno o 60–80%.'
        },
        {
          term: 'Izolacja fal i twarde kryteria przerwania (Abort Criteria)',
          detail: 'Aktualizuj Canary -> Wave A (Peer 1 / Secondary HA) -> Post-Reload Soak i bramka pyATS -> Wave B (Peer 2 / Primary HA). Natychmiast zatrzymaj całą flotę, jeśli: (a) Canary nie wróci w SLA, (b) pojawią się nowe błędy CRC/optyki, (c) zawiedzie parytet BGP/OSPF/STP/NAC lub (d) dowolne urządzenie wpadnie do ROMMON.'
        }
      ],
      architectureDetails: [
        'IOS-XE Bundle vs Install Mode oraz SWIM w Catalyst Center: nowoczesne przełączniki Catalyst 9000 MUSZĄ działać w trybie **Install Mode** (`boot system flash:packages.conf`, aktualizacja przez `install add file ... activate commit`) zamiast starszego Bundle Mode (`.bin`), który marnuje RAM i spowalnia restart/ISSU. W GUI Catalyst Center (`Design > Image Repository` i `Provision > Inventory > Software Images`) oznaczaj obrazy Golden i zlecaj `Distribute` osobno od `Activate`.',
        'Wielodostawcowe niuanse kolejności HA: w Palo Alto HA (najpierw `ha-passive` -> suspend/failover -> aktualizacja peera), Aruba VSX (`vsx update-software` koordynujące Secondary przed Primary) oraz Arista MLAG (`reload-delay` + tryb konserwacji jednej obudowy z BGP graceful-restart/drain) automatyzacja NIE MOŻE planować obu partnerów w jednej równoległej paczce Ansible/Nornir!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: próba `install add file ... activate commit` na stosie Catalyst 9300 StackWise przy niewystarczającym wolnym miejscu `flash:` na KTÓRYMKOLWIEK członku stosu (`flash-1:`..`flash-4:`) lub złym wpisie `boot` zrzuci członków do `V-Mismatch` albo ROMMON po restarcie! Zawsze badaj miejsce na WSZYSTKICH członkach i uruchamiaj `install remove inactive` zawczasu. Nigdy nie startuj automatycznej aktualizacji przy usterce zasilacza/wentylatora ani bez sprawnej konsoli OOB.',
        'Deterministyczny rollback: w IOS-XE `install add ... activate` (bez natychmiastowego `commit`) przełącznik automatycznie wraca do poprzedniego zestawu `packages.conf`, jeśli `install commit` nie zostanie potwierdzone przed upływem timera przerwania (`install abort`). Dla platform już zatwierdzonych lub nietransakcyjnych zachowuj poprzedni Golden Image na `flash:`/`/mnt/flash` wraz z kopią `startup-config` do czystego powrotu przy kolejnym restarcie.'
      ],
      cliTitles: [
        'Przedlotowa bramka SWIM w Python / Nornir (kontrola miejsca, SHA-512, stosu i synchronizacji HA)',
        'Nieinteraktywny Install Mode SWIM na Catalyst 9300/9500 i pre-staging Arista EOS'
      ],
      expected: 'Simulated evidence (offline lab model): `evaluate_swim_preflight()` odrzuca każdy przełącznik, gdzie `flash-2` ma `< 2.5x` wolnego miejsca, `ha_sync_state == "DEGRADED"` lub `unsaved_config_diff == True` ZANIM ruszy kopiowanie czy restart; na IOS-XE polecenie `install add ... activate auto-abort-timer 00:15:00` automatycznie cofa oprogramowanie do poprzednich pakietów, gdy automatyzacja nie wykona `install commit` w ciągu 15 minut.',
      comparisonTable: {
        title: 'Tryby awarii aktualizacji SWIM i zautomatyzowane zabezpieczenia',
        headers: ['Ryzyko awarii', 'Przykład platformy', 'Zautomatyzowane zabezpieczenie SWIM'],
        rows: [
          ['Wyczerpanie flash przy rozpakowaniu', 'Pełny flash członka 2 w Catalyst 9300', 'Kontrola `free >= 2.5x` na WSZYSTKICH członkach stosu + `install remove inactive`'],
          ['Uszkodzony transfer SCP/HTTPS', 'Ucięty obraz `.bin`/`.swi`', 'Obowiązkowe lokalne `verify /sha512` względem Golden Catalog przed restartem'],
          ['Jednoczesna awaria pary HA', 'Oba węzły vPC/VSX/PA-HA zrestartowane naraz', 'Partycjonowanie inwentarza przez `wave` + test przedlotowy `ha_sync_state`'],
          ['Zepsuty routing po aktualizacji', 'Nowy NOS wprowadza regresję BGP/MTU', '`auto-abort-timer` + bramka pyATS po restarcie + twardy Canary Abort']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Stos Catalyst 9300 restartuje się po automatycznej aktualizacji, a Member 3 nie dołącza przez `V-Mismatch` lub wpada w `switch:` ROMMON',
          causes: [
            'Skrypt przedlotowy sprawdził wolne miejsce tylko na aktywnym przełączniku (`flash:`), ignorując `flash-3:`, gdzie zabrakło miejsca podczas rozpakowywania `.pkg`, ALBO `boot system` wciąż wskazywał stary `.bin` zamiast `packages.conf`.'
          ],
          resolution: [
            'Wymuszaj sprawdzanie `dir all-filesystems` na każdym członku stosu (`flash-1:`..`flash-N:`) pod kątem zapasu `>= 2.5x`, ustaw `boot system flash:packages.conf` + `no boot manual` i stosuj `software auto-upgrade` / `install add ... activate`.'
          ]
        },
        {
          symptom: 'Aktualizacja Switch-A w parze MLAG/VSX wywołuje 100% przestój ruchu zamiast bezszwowego przełączenia',
          causes: [
            'Automatyzacja nie sprawdziła przed restartem zdrowia `peer-link` / ISL ani nadmiarowości portów końcowych (część serwerów była wpięta pojedynczo tylko do Switch-A albo Switch-B miał aktywną usterkę BGP/STP).'
          ],
          resolution: [
            'Egzekwuj `ha_sync_state == IN_SYNC` przed startem, weryfikuj mapę połączeń jedno- i dwuramiennych oraz płynnie drenuj BGP (`bgp maintenance` / AS-prepend / cost-out) przed restartem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego skrypt przedlotowy SWIM musi wymagać `free_space >= 2.5x` rozmiaru obrazu na KAŻDYM członku stosu zamiast sprawdzać tylko główny przełącznik?',
          a: 'W trybie IOS-XE Install Mode wgranie `.bin` (`1x`), rozpakowanie podpakietów `.pkg` (`~1x`) oraz zachowanie plików rollbacku wymaga znacznie ponad dwukrotności obrazu na KAŻDEJ fizycznej pamięci flash w stosie (`flash-1:`..`flash-N:`). Sprawdzenie wyłącznie aktywnego `flash:` pozwala 3. przełącznikowi po cichu zawieść rozpakowanie i wystartować w `V-Mismatch` lub ROMMON.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób rozdzielenie IOS-XE `install activate auto-abort-timer` od `install commit` zapewnia deterministyczne bezpieczeństwo rollbacku?',
          a: 'Wydanie `install add ... activate commit` jednym poleceniem powoduje, że gdy nowy NOS złamie dostęp zarządzania lub BGP, zmiana zostaje zapisana na stałe. Pominięcie natychmiastowego `commit` i ustawienie `auto-abort-timer 00:15:00` nakazuje przełącznikowi samoczynnie cofnąć się do poprzednich działających pakietów, jeśli automatyzacja nie dotrze do urządzenia i nie potwierdzi `install commit` po testach.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego potoki SWIM powinny oddzielać dystrybucję/staging obrazów od aktywacji w oknie serwisowym?',
          a: 'Przesłanie obrazów NOS o rozmiarze 1–2 GB wolnymi łączami WAN do 200 przełączników oddziałowych i weryfikacja SHA-512 trwają godziny przy zerowym wpływie na ruch. Wykonywanie dystrybucji w dni robocze gwarantuje, że 100% obrazów jest gotowych i zweryfikowanych na flash zanim otworzy się krótkie okno zmian.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ścisłe kryteria przerwania (Abort Criteria) powinny zatrzymać zautomatyzowaną falową aktualizację floty w trakcie?',
          a: 'Zatrzymaj natychmiast, gdy: (1) dowolny węzeł Canary lub Wave A przekroczy SLA powrotu po restarcie, (2) pozmianowy test pyATS/Suzieq zawiedzie parytet BGP/OSPF/LACP/CRC, (3) para HA/MLAG/VSX nie zsynchronizuje się w oknie wygrzewania lub (4) syslog/telemetria zarejestrują crashinfo albo alarm zasilacza/optyki.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa i test bramki przedlotowej SWIM oraz timera automatycznego rollbacku',
        objectives: [
          'Wychwytywać mało miejsca u członka stosu, niezgodność SHA-512 i zdegradowany stan HA przed aktualizacją.',
          'Zweryfikować dwuetapowy przepływ `activate auto-abort-timer` -> `pyATS gate` -> `install commit`.'
        ],
        steps: [
          'Uruchom `evaluate_swim_preflight()` w Pythonie na poprawnym mock-słowniku przełącznika i potwierdź wynik `(True, [])`.',
          'Zmniejsz `flash_free_mb_by_member["flash-3"]` poniżej `2.5x`, a następnie zmień `ha_sync_state` na `"DEGRADED"`, potwierdzając natychmiastowe zatrzymanie przed stagingiem/restartem.',
          'Udokumentuj dokładną sekwencję poleceń pre-stage vs aktywacji w oknie serwisowym dla IOS-XE/EOS/PAN-OS wraz z SLA rollbacku.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 13: cloud-native / k8s-networkpolicy-default-deny
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-networkpolicy-default-deny',
    {
      title: 'Kubernetes NetworkPolicy: Zero-Trust Default-Deny, семантика namespaceSelector/podSelector і пастки DNS',
      designBrief: 'Ізолюйте простори імен Kubernetes базовими політиками default-deny Ingress/Egress, уникайте критичного бага OR-проти-AND у списках YAML-селекторів, зберігайте маршрути CoreDNS/NodeLocal DNSCache та перевіряйте дотримання політик на рівні CNI.',
      overview: 'За замовчуванням Kubernetes працює як пласка мережа «всі-до-всіх», де будь-який скомпрометований Pod може сканувати бази даних у будь-якому namespace. Забезпечення мікросегментації Zero Trust через нативну `NetworkPolicy` вимагає володіння її адитивною моделлю (лише дозволи), чистого впровадження базових політик default-deny для `Ingress` і `Egress`, уникнення класичної помилки YAML зі списком `OR` замість `AND` для `namespaceSelector`/`podSelector`, а також збереження шляхів CoreDNS (`UDP/TCP 53`) і перевірок життєздатності.',
      keyConcepts: [
        {
          term: 'Адитивна семантика лише-дозволу (без явного Deny)',
          detail: 'Стандартна `NetworkPolicy` у Kubernetes не має правил `action: Deny`. Щойно ХОЧ ОДНА політика обирає Pod (`podSelector`) для `Ingress` або `Egress`, весь інший незбіжний трафік у цьому напрямку неявно відкидається. Політика з порожнім `podSelector: {}` та `policyTypes: ["Ingress", "Egress"]` створює сувору базову ізоляцію Default-Deny для всього namespace.'
        },
        {
          term: 'КРИТИЧНА пастка YAML: комбінований AND проти розділених дефісів OR',
          detail: 'У масивах YAML `from:` / `to:` запис `- namespaceSelector: ...` і `podSelector: ...` під ОДНИМ дефісом (`-`) означає логічне **AND** (лише Pod з цією міткою УСЕРЕДИНІ вказаного namespace). Два окремі дефіси (`- namespaceSelector:` і нижче `- podSelector:`) означають логічне **OR** — випадково пускаючи відповідні Pod з УСІХ namespace кластера!'
        },
        {
          term: 'Підводні камені вихідного DNS (CoreDNS + NodeLocal DNSCache)',
          detail: 'Застосування `default-deny-egress` миттєво ламає виявлення сервісів, доки явно не дозволено `UDP/TCP 53` до Pod у `kube-system` (`k8s-app: kube-dns`). Ще хитріший нюанс: якщо кластер використовує `NodeLocal DNSCache` (`169.254.20.10` link-local IP), правила egress ПОВИННІ явно дозволяти `169.254.20.10/32`, інакше `podSelector` відкине DNS-запити!'
        },
        {
          term: 'Фактичне виконання на рівні CNI та взаємодія з пробами Kubelet',
          detail: 'Kubernetes API приймає об’єкти `NetworkPolicy` навіть на CNI, які їх мовчки ігнорують (`flannel`, базовий `bridge`)! Завжди перевіряйте активну підтримку в CNI (`Cilium`, `Calico`). Локальні HTTP/TCP-проби `kubelet` походять з IP хост-вузла та автоматично пропускаються сумісними CNI, тоді як зовнішні зонди хмарного LB потребують дозволу CIDR.'
        }
      ],
      architectureDetails: [
        'Дворівнева ізоляція (`NetworkPolicy` + `CiliumNetworkPolicy` / Calico): нативна `NetworkPolicy` обмежена одним namespace і працює на L3/L4 (`IPBlock`, `namespaceSelector`, `podSelector`, порти). Коли потрібні кластерні політики, DNS-правила за FQDN (`toFQDNs`) чи інспекція L7 HTTP, доповнюйте базові default-deny політики об’єктами `CiliumNetworkPolicy` або Calico `GlobalNetworkPolicy` (які також підтримують явний `Deny` над правилами дозволу).',
        'Чому виключення `ipBlock` не підходять для ефемерних Pod кластера: ніколи не покладайтеся на `ipBlock: cidr: 10.244.0.0/16` для розмежування внутрішньокластерних Pod — IP-адреси Pod постійно змінюються, а SNAT у CNI (`kube-proxy`) може підміняти адресу джерела на NodePort/ClusterIP. Завжди добирайте внутрішні навантаження мітками `namespaceSelector` + `podSelector`, лишаючи `ipBlock` суворо для зовнішнього egress (`except: ["169.254.169.254/32"]` для блокування Cloud IMDS!).',
        'Передумови та попередження про операційний ризик: ніколи не додавайте `default-deny-egress` `NetworkPolicy` у продакшн-namespace без одночасного включення в той самий атомарний Git-коміт правил дозволу для CoreDNS (`UDP/TCP 53`), `NodeLocal DNSCache`, збору метрик (`Prometheus`) та залежностей застосунку — та перевіряйте трафік заздалегідь у `hubble observe` / аудит-логах `calico`. Накладання `default-deny-ingress` на `kube-system` чи namespace контролера ingress без дозволу health-checks LB миттєво покладе вхідний трафік кластера.',
        'Детермінований відкат: тримайте маніфести `default-deny` в окремому накладанні GitOps або з чіткою міткою (`policy-tier: baseline-deny`). Щоб миттєво відновити зв’язок під час інциденту з політикою, виконайте `kubectl delete networkpolicy default-deny-all -n <namespace>` (або видаліть проблемну політику) та переконайтеся у відновленні DNS/API-проб Pod за лічені секунди.'
      ],
      cliTitles: [
        'Zero-Trust Default-Deny + безпечний AND-комбінований Ingress та Egress для CoreDNS із блокуванням IMDS',
        'Перевірка дотримання NetworkPolicy і негативний тест горизонтального переміщення'
      ],
      expected: 'Simulated evidence (offline lab model): `probe` у `dev-sandbox` завершується з помилкою `nc: timed out` до `payment-api.app-payments:8443`, `nslookup` усередині `payment-api` успішно розв’язує імена через CoreDNS `UDP/53`, а `ipBlock` `except: [169.254.169.254/32]` блокує SSRF-запити Pod до метаданих хмарного інстансу, пропускаючи легітимний зовнішній `TCP/443`.',
      comparisonTable: {
        title: 'Синтаксис селекторів YAML: семантика AND проти OR',
        headers: ['Структура YAML', 'Булева логіка', 'Наслідок для безпеки'],
        rows: [
          ['`- namespaceSelector: {A}` + `podSelector: {B}` (1 дефіс)', 'A **AND** B', 'Суворо: лише Pod `{B}` усередині Namespace `{A}`'],
          ['`- namespaceSelector: {A}`, далі `- podSelector: {B}` (2 дефіси)', 'A **OR** B', 'НЕБЕЗПЕЧНО: пускає ВСІ Pod у `{A}` ПЛЮС `{B}` у БУДЬ-ЯКОМУ namespace!'],
          ['`podSelector: {}` із `policyTypes: [Ingress, Egress]`', 'Обирає всі Pod; порожній список дозволів', 'Базова ізоляція Zero-Trust Default-Deny для всього namespace']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після додавання політики, що мала обмежити `payment-api` виключно до `api-gateway` у `infra-gateway`, Pod із міткою `app: api-gateway` у `dev-test` усе одно пробивається до API',
          causes: [
            'Список `from:` містив два окремі дефіси масиву YAML (`- namespaceSelector:` і нижче `- podSelector:`), що обчислюється як логічне OR замість AND.'
          ],
          resolution: [
            'Приберіть другий дефіс, щоб `namespaceSelector` і `podSelector` належали одному об’єкту `NetworkPolicyPeer`, і додайте автоматичну перевірку OPA/Kyverno в CI, що блокує двоелементні патерни OR у `from:`/`to:`.'
          ]
        },
        {
          symptom: 'Усі Pod у `app-payments` втрачають зовнішні виклики API з помилкою `Temporary failure in name resolution` одразу після впровадження `default-deny-all`',
          causes: [
            '`policyTypes` включав `Egress`, заблокувавши `UDP/53` до CoreDNS (`kube-system`), АБО кластер використовує `NodeLocal DNSCache` (`169.254.20.10/32`), який не підпадає під `podSelector`!'
          ],
          resolution: [
            'Перевірте наявність `NodeLocal DNSCache` (`kubectl -n kube-system get ds node-local-dns`); дозвольте і `kube-system` CoreDNS `UDP/TCP 53`, і `ipBlock: 169.254.20.10/32`, якщо NodeLocal DNS увімкнено.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому помилка з двома дефісами в YAML (`- namespaceSelector`, а потім `- podSelector`) є однією з найпідступніших вразливостей у Kubernetes?',
          a: 'У масиві `from:` або `to:` політики `NetworkPolicy` кожен дефіс (`-`) починає окремий елемент `NetworkPolicyPeer`, які об’єднуються логічним **OR**. Запис `- namespaceSelector` і `- podSelector` окремими пунктами відкриває доступ УСІМ Pod із цільового namespace АБО будь-якому Pod із цією міткою в БУДЬ-ЯКОМУ namespace (включно з недовіреним `sandbox`!). Об’єднання обох ключів під одним `-` дає суворе логічне **AND**.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому дозвіл на Pod CoreDNS у `kube-system` усе одно не відновлює DNS після `default-deny-egress` у кластерах із `NodeLocal DNSCache`?',
          a: 'За наявності `NodeLocal DNSCache` Pod надсилають DNS-запити на локальний для хоста link-local IP (`169.254.20.10` або `169.254.25.10`), що працює у `hostNetwork: true`, а не на IP Pod CoreDNS. Правило з самим `podSelector` не збігається з host-network link-local кінцевими точками, тому необхідно також дозволити `ipBlock: { cidr: 169.254.20.10/32 }` на UDP/TCP 53.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо в `NetworkPolicy` застосовувати `except:` усередині `ipBlock` (`0.0.0.0/0`), щоб блокувати RFC 1918 і метадані хмари (`169.254.169.254`)?',
          a: 'Оскільки стандартна `NetworkPolicy` не має явної дії `Deny`, дозвіл виходу в Інтернет через `0.0.0.0/0` без `except:` також дозволить скомпрометованим Pod сканувати внутрішні підмережі RFC 1918 та красти IAM-токени з `169.254.169.254`. Блок `except:` чисто вирізає ці критичні CIDR із загального інтернет-дозволу.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбудеться при застосуванні валідного YAML `NetworkPolicy` у кластері зі звичайним Flannel без контролера політик?',
          a: 'Kubernetes API-сервер без помилок прийме та збереже об’єкт `NetworkPolicy` (`201 Created`), адже це базовий ресурс API, однак ЖОДЕН пакет не буде заблоковано — створюючи небезпечну ілюзію захищеності! Завжди тестуйте негативну ізоляцію реальними пробами після увімкнення політик на Cilium або Calico.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відтворення бага OR-проти-AND і перевірка DNS-ізоляції Default-Deny',
        objectives: [
          'Наочно побачити, як два дефіси в `from:` допускають неавторизовані Pod із сусіднього namespace.',
          'Перевірити суворе виконання AND в одному пункті та блокування IMDS `169.254.169.254/32`.'
        ],
        steps: [
          'Створіть два простори імен (`infra-gateway` і `rogue-ns`), у кожному запустіть Pod із міткою `app: api-gateway`.',
          'Застосуйте `default-deny-all` + правило `ingress`, навмисно написане з двома дефісами (`- namespaceSelector` + `- podSelector`), і переконайтеся, що ОБИДВА Pod досягають `payment-api`.',
          'Виправте відступи на один пункт `-` (AND), повторіть тест і підтвердьте, що `infra-gateway` проходить, а `rogue-ns` заблоковано.'
        ]
      }
    },
    {
      title: 'Kubernetes NetworkPolicy: Zero-Trust Default-Deny, semantyka namespaceSelector/podSelector i pułapki DNS',
      designBrief: 'Izoluj przestrzenie nazw Kubernetes politykami default-deny Ingress/Egress, unikaj krytycznego błędu YAML OR-vs-AND w selektorach, zachowuj ścieżki CoreDNS/NodeLocal DNSCache i weryfikuj egzekwowanie na poziomie CNI.',
      overview: 'Domyślnie Kubernetes działa jak płaska sieć każdy-z-każdym, gdzie dowolny przejęty Pod może skanować bazy danych we wszystkich namespace’ach. Wdrożenie mikrosegmentacji Zero Trust za pomocą natywnego `NetworkPolicy` wymaga opanowania jej addytywnego modelu (tylko zezwolenia), poprawnego nakładania bazowych polityk default-deny dla `Ingress` i `Egress`, unikania klasycznej pułapki YAML z listą `OR` zamiast `AND` w `namespaceSelector`/`podSelector` oraz zachowania ruchu CoreDNS (`UDP/TCP 53`) i sond żywotności.',
      keyConcepts: [
        {
          term: 'Addytywna semantyka tylko-zezwoleń (brak jawnego Deny)',
          detail: 'Standardowe `NetworkPolicy` w Kubernetes nie posiada reguł `action: Deny`. Gdy JAKAKOLWIEK polityka wybierze Pod (`podSelector`) dla `Ingress` lub `Egress`, cały pozostały niedopasowany ruch w tym kierunku jest niejawnie odrzucany. Utworzenie polityki z pustym `podSelector: {}` i `policyTypes: ["Ingress", "Egress"]` ustanawia ścisłą bazę Default-Deny dla całego namespace.'
        },
        {
          term: 'KRYTYCZNA pułapka YAML: połączone AND vs osobne pozycje OR',
          detail: 'W tablicach YAML `from:` / `to:` umieszczenie `- namespaceSelector: ...` oraz `podSelector: ...` pod JEDNYM myślnikiem (`-`) oznacza logiczne **AND** (tylko Pody z tą etykietą WEWNĄTRZ tego namespace). Dwa osobne myślniki (`- namespaceSelector:` i poniżej `- podSelector:`) oznaczają logiczne **OR** — przypadkowo dopuszczając pasujące Pody z KAŻDEGO namespace w klastrze!'
        },
        {
          term: 'Pułapki ruchu wychodzącego DNS (CoreDNS + NodeLocal DNSCache)',
          detail: 'Nałożenie `default-deny-egress` natychmiast psuje rozwiązywanie nazw, jeśli nie zezwolisz jawnie na `UDP/TCP 53` do Podów w `kube-system` (`k8s-app: kube-dns`). Jeszcze podstępniejszy detal: gdy klaster używa `NodeLocal DNSCache` (`169.254.20.10` link-local IP), reguły egress MUSZĄ zezwalać na `169.254.20.10/32`, inaczej `podSelector` odrzuci zapytania DNS!'
        },
        {
          term: 'Egzekwowanie w CNI i interakcja z sondami Kubelet',
          detail: 'API Kubernetes akceptuje obiekty `NetworkPolicy` nawet na CNI, które po cichu je ignorują (`flannel`, prosty `bridge`)! Zawsze sprawdzaj egzekwowanie przez CNI (`Cilium`, `Calico`). Lokalne sondy HTTP/TCP `kubelet` pochodzą z IP węzła hosta i przechodzą automatycznie na zgodnych CNI, natomiast sondy zewnętrznych chmurowych LB wymagają dopuszczenia CIDR.'
        }
      ],
      architectureDetails: [
        'Dwuwarstwowa izolacja (`NetworkPolicy` + `CiliumNetworkPolicy` / Calico): natywna `NetworkPolicy` ma zasięg namespace i działa na L3/L4 (`IPBlock`, `namespaceSelector`, `podSelector`, porty). Gdy wymagane są reguły ogólnoklastrowe, polityki DNS po FQDN (`toFQDNs`) lub inspekcja L7 HTTP, łącz bazę default-deny z `CiliumNetworkPolicy` lub Calico `GlobalNetworkPolicy` (które wspierają także jawne `Deny` nad regułami zezwoleń).',
        'Dlaczego wyjątki `ipBlock` zawodzą dla efemerycznych Podów klastra: nigdy nie opieraj się na `ipBlock: cidr: 10.244.0.0/16` do separacji Podów wewnątrz klastra — adresy Podów ciągle się rotują, a SNAT CNI (`kube-proxy`) potrafi przepisać źródłowe IP na przeskokach NodePort/ClusterIP. Zawsze dopasowuj obciążenia wewnątrz klastra etykietami `namespaceSelector` + `podSelector`, rezerwując `ipBlock` wyłącznie dla wyjścia zewnętrznego (`except: ["169.254.169.254/32"]` blokujące Cloud IMDS!).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj `default-deny-egress` `NetworkPolicy` w produkcyjnym namespace bez jednoczesnego umieszczenia w tym samym atomowym commicie Git reguł zezwoleń dla CoreDNS (`UDP/TCP 53`), `NodeLocal DNSCache`, zbierania metryk (`Prometheus`) oraz zależności aplikacji — i weryfikuj ruch najpierw przez `hubble observe` / logi audytowe `calico`. Nałożenie `default-deny-ingress` na `kube-system` lub namespace kontrolera ingress bez zezwolenia na health-checki LB natychmiast odetnie ruch przychodzący.',
        'Deterministyczny rollback: utrzymuj manifesty `default-deny` w osobnej nakładce GitOps lub z jawną etykietą (`policy-tier: baseline-deny`). Aby błyskawicznie przywrócić ruch przy awarii polityki, wykonaj `kubectl delete networkpolicy default-deny-all -n <namespace>` (lub usuń wadliwą politykę) i potwierdź powrót sond DNS/API w ciągu sekund.'
      ],
      cliTitles: [
        'Zero-Trust Default-Deny + bezpieczny połączony AND Ingress oraz Egress CoreDNS z blokadą IMDS',
        'Walidacja egzekwowania NetworkPolicy i negatywny test ruchu bocznego'
      ],
      expected: 'Simulated evidence (offline lab model): `probe` w `dev-sandbox` kończy się błędem `nc: timed out` wobec `payment-api.app-payments:8443`, `nslookup` wewnątrz `payment-api` rozwiązuje nazwy przez CoreDNS `UDP/53`, a `ipBlock` `except: [169.254.169.254/32]` blokuje próby SSRF Podów do metadanych chmury, przepuszczając zewnętrzny ruch `TCP/443`.',
      comparisonTable: {
        title: 'Składnia selektorów YAML: semantyka AND vs OR',
        headers: ['Struktura YAML', 'Logika Boole’a', 'Skutek bezpieczeństwa'],
        rows: [
          ['`- namespaceSelector: {A}` + `podSelector: {B}` (1 myślnik)', 'A **AND** B', 'Ściśle: wyłącznie Pody `{B}` wewnątrz Namespace `{A}`'],
          ['`- namespaceSelector: {A}`, potem `- podSelector: {B}` (2 myślniki)', 'A **OR** B', 'GROŹNE: wpuszcza WSZYSTKIE Pody w `{A}` ORAZ `{B}` z KAŻDEGO namespace!'],
          ['`podSelector: {}` z `policyTypes: [Ingress, Egress]`', 'Wybiera wszystkie Pody; pusta lista zezwoleń', 'Bazowa izolacja Zero-Trust Default-Deny dla całego namespace']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wdrożeniu polityki mającej ograniczyć `payment-api` wyłącznie do `api-gateway` w `infra-gateway`, Pod oznaczony `app: api-gateway` w `dev-test` nadal łączy się z API',
          causes: [
            'Lista `from:` zawierała dwa osobne myślniki tablicy YAML (`- namespaceSelector:` i poniżej `- podSelector:`), co jest interpretowane jako logiczne OR zamiast AND.'
          ],
          resolution: [
            'Usuń drugi myślnik, tak aby `namespaceSelector` i `podSelector` stanowiły jeden obiekt `NetworkPolicyPeer`, oraz dodaj regułę OPA/Kyverno w CI wykrywającą dwupozycyjne wzorce OR w `from:`/`to:`.'
          ]
        },
        {
          symptom: 'Wszystkie Pody w `app-payments` zawodzą na zewnętrznych wywołaniach API błędem `Temporary failure in name resolution` tuż po dodaniu `default-deny-all`',
          causes: [
            '`policyTypes` objęło `Egress`, blokując `UDP/53` do CoreDNS (`kube-system`), ALBO klaster używa `NodeLocal DNSCache` (`169.254.20.10/32`), którego `podSelector` nie dopasowuje!'
          ],
          resolution: [
            'Sprawdź obecność `NodeLocal DNSCache` (`kubectl -n kube-system get ds node-local-dns`); dopuść zarówno CoreDNS w `kube-system` na `UDP/TCP 53`, jak i `ipBlock: 169.254.20.10/32`, jeśli NodeLocal DNS jest aktywne.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pomyłka z dwoma myślnikami w YAML (`- namespaceSelector`, a potem `- podSelector`) należy do najgroźniejszych błędów bezpieczeństwa w Kubernetes?',
          a: 'W tablicy `from:` lub `to:` polityki `NetworkPolicy` każdy myślnik (`-`) zaczyna niezależny element `NetworkPolicyPeer`, które łączą się logicznym **OR**. Zapis `- namespaceSelector` i `- podSelector` jako osobnych pozycji dopuszcza KAŻDY Pod z dopasowanego namespace LUB dowolny Pod z tą etykietą w KAŻDYM namespace (nawet niezaufanym `sandbox`!). Złożenie obu kluczy pod jednym `-` wymusza ścisłe logiczne **AND**.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dopuszczenie Podów CoreDNS w `kube-system` nadal nie przywraca DNS po `default-deny-egress` w klastrach z `NodeLocal DNSCache`?',
          a: 'Przy `NodeLocal DNSCache` Pody wysyłają zapytania DNS na lokalny dla węzła adres link-local (`169.254.20.10` lub `169.254.25.10`) działający w `hostNetwork: true`, a nie na IP Podów CoreDNS. Reguła oparta na samym `podSelector` nie obejmuje endpointów host-network link-local, więc musisz dodatkowo zezwolić na `ipBlock: { cidr: 169.254.20.10/32 }` dla UDP/TCP 53.',
          difficulty: 'Principal'
        },
        {
          q: 'Po co w `NetworkPolicy` stosuje się `except:` wewnątrz `ipBlock` (`0.0.0.0/0`), aby wykluczyć RFC 1918 i metadane chmury (`169.254.169.254`)?',
          a: 'Ponieważ `NetworkPolicy` nie posiada jawnego `Deny`, zezwolenie na wyjście do Internetu przez `0.0.0.0/0` bez `except:` pozwoliłoby przejętym Podom skanować wewnętrzne podsieci RFC 1918 oraz wykradać tokeny ról IAM z `169.254.169.254`. Klauzula `except:` czysto wycina te wrażliwe zakresy CIDR z zezwolenia internetowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie po wdrożeniu poprawnego YAML `NetworkPolicy` w klastrze ze zwykłym Flannel bez kontrolera polityk?',
          a: 'Serwer API Kubernetes bez błędu przyjmie i zapisze obiekt `NetworkPolicy` (`201 Created`), bo to standardowy zasób API, jednak ŻADEN ruch nie zostanie zablokowany — dając operatorom fałszywe poczucie bezpieczeństwa! Zawsze testuj izolację negatywnymi sondami po włączeniu egzekwowania w Cilium lub Calico.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: odtworzenie błędu selektora OR-vs-AND i test izolacji DNS Default-Deny',
        objectives: [
          'Zademonstrować, jak dwa myślniki w `from:` wpuszczają nieuprawnione Pody z innych namespace.',
          'Zweryfikować egzekwowanie AND w jednej pozycji oraz wykluczenie IMDS `169.254.169.254/32`.'
        ],
        steps: [
          'Utwórz dwa namespace (`infra-gateway` i `rogue-ns`), w każdym uruchamiając Pod z etykietą `app: api-gateway`.',
          'Wdróż `default-deny-all` + regułę `ingress` celowo zapisaną dwoma myślnikami (`- namespaceSelector` + `- podSelector`) i zaobserwuj, że OBA Pody łączą się z `payment-api`.',
          'Popraw wcięcie do pojedynczej pozycji `-` (AND), powtórz test i potwierdź, że `infra-gateway` przechodzi, a `rogue-ns` zostaje zablokowane.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 14: cloud-native / k8s-cilium-clustermesh-multicluster
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-cilium-clustermesh-multicluster',
    {
      title: 'Cilium ClusterMesh: Global Services, міжкластерна синхронізація ідентичностей і математика неперекривних CIDR кластерів',
      designBrief: 'З’єднуйте мультирегіональні кластери Kubernetes через Cilium ClusterMesh зі суворо неперекривними PodCIDR, унікальними cluster-id, спільною довірою cilium-ca, Global Services із локальною афінністю та міжкластерними політиками ідентичності.',
      overview: 'Масштабування Kubernetes між доменами відмов, регіонами чи хмарами наштовхується на межу, коли команди занадто розтягують єдиний etcd-кластер або зшивають кластери через незграбні подвійні петлі Ingress/SNAT. **Cilium ClusterMesh** поєднує незалежні кластери Kubernetes у єдину площину даних L3 і домен безпеки: `clustermesh-apiserver` синхронізує мітки безпеки `CiliumIdentity` і стани Pod/Node між кластерами для прямого зв’язку Pod-to-Pod, **Global Services** прозоро балансують навантаження між регіонами з локальним пріоритетом, а `CiliumNetworkPolicy` забезпечує Zero Trust за ідентичністю крізь межі кластерів.',
      keyConcepts: [
        {
          term: 'Інваріанти неперекривних PodCIDR і маршрутизовності Node IP',
          detail: 'ClusterMesh вимагає **суворо неперекривних PodCIDR** у всіх з’єднаних кластерах (напр. Cluster 1 = `10.244.0.0/16`, Cluster 2 = `10.245.0.0/16` — НІКОЛИ типовий `10.244.0.0/16` на обох!) І прямої IP-досяжності між Node IP воркерів різних кластерів (через VPC peering, AWS TGW, Azure vWAN або нативний BGP).'
        },
        {
          term: 'Унікальний `cluster.id` (1–255) та кодування простору ідентичностей',
          detail: 'Кожен кластер ПОВИНЕН мати унікальні `cluster.name` і числовий `cluster.id` (від `1` до `255` у стандартному режимі, або до `511` із розширеними бітами). Cilium додає префікс походження кластера у біти `CiliumIdentity` й автоматично проставляє мітку `io.cilium.k8s.policy.cluster`.'
        },
        {
          term: 'Global Services (`service.cilium.io/global` та `affinity`)',
          detail: 'Анотація `service.cilium.io/global: "true"` об’єднує бекенд-ендпоїнти Pod із усіх відповідних кластерів у локальних таблицях eBPF LB! Додавання `service.cilium.io/affinity: "local"` тримає 100% трафіку на здорових Pod локального кластера для мінімальної затримки й нульових витрат на міжрегіональний трафік, миттєво перемикаючи на віддалений кластер лише коли локальних Pod лишається нуль.'
        },
        {
          term: 'Спільний центр сертифікації `cilium-ca` та control plane `clustermesh-apiserver`',
          detail: 'Кожен кластер запускає `clustermesh-apiserver`, доступний через внутрішній LoadBalancer/NodePort VIP. Усі кластери в сітці повинні спільно використовувати єдиний кореневий CA (Секрет `cilium-ca`), щоб сертифікати mTLS проходили перевірку під час `cilium clustermesh connect` без розриву синхронізації KVStore.'
        }
      ],
      architectureDetails: [
        'Інкапсуляція площини даних проти нативного міжкластерного BGP: у `tunnel-protocol: vxlan/geneve` міжкластерні пакети Pod інкапсулюються безпосередньо з Node A (Кластер 1) до Node B (Кластер 2) поверх WAN/VPC. У `routingMode: native` міжкластерні PodCIDR мають анонсуватися крізь фізичну/хмарну транзитну фабрику (BGP / таблиці маршрутів VPC) без NAT, зберігаючи нульові накладні витрати інкапсуляції.',
        'Міжкластерна політика Zero Trust (`io.cilium.k8s.policy.cluster`): оскільки `clustermesh-apiserver` реплікує метадані `CiliumIdentity` у `ipcache` eBPF кожного вузла, `CiliumNetworkPolicy` у Кластері 1 може дозволити вхід виключно для `app: checkout, io.cilium.k8s.policy.cluster: eu-west-2` — без жодної довіри до широких `0.0.0.0/0` чи віддалених CIDR!',
        'Передумови та попередження про операційний ризик: спроба з’єднати два існуючі кластери, чиї блоки `PodCIDR` перетинаються (`10.244.0.0/16` в обох) або мають однаковий `cluster.id`, миттєво спричиняє локальне перехоплення маршрутизації й колізії ідентичностей eBPF! Крім того, відкриття `clustermesh-apiserver` через публічний LoadBalancer без суворого mTLS і VPC Security Groups розкриє карти ендпоїнтів кластера. Завжди перевіряйте спадковість `cilium-ca` та неперекривний IPAM у NetBox перед об’єднанням.',
        'Детермінований відкат: Global Services і control plane ClusterMesh чисто розчіплюються: щоб негайно ізолювати проблемний віддалений кластер без впливу на локальні Pod, видаліть анотацію `service.cilium.io/global: "true"` (або поставте `shared: "false"`) на відповідному Service або виконайте `cilium clustermesh disconnect --destination-context <remote>`, чисто зупинивши синхронізацію віддаленого стану.'
      ],
      cliTitles: [
        'Розгортання Cilium ClusterMesh, Global Service (Local Affinity) та міжкластерна політика',
        'Увімкнення, з’єднання ClusterMesh і верифікація здоров’я ендпоїнтів'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium clustermesh status --wait` показує `Cluster prod-eu-2 connected` із синхронізованими ідентичностями та ендпоїнтами; `cilium-dbg service list` позначає локальні ендпоїнти як `preferred` (`affinity: local`) поруч із віддаленими `10.245.x.x:9090`; масштабування `ledger-srv` до `0` реплік у `prod-eu-1` миттєво переводить трафік eBPF socket-LB на `prod-eu-2` без очікування DNS TTL.',
      comparisonTable: {
        title: 'Порівняння підходів до мультикластерної зв’язності Kubernetes',
        headers: ['Шаблон', 'Швидкість DNS / Failover', 'Міжкластерна політика ідентичності', 'Вимоги до IPAM'],
        rows: [
          ['Зовнішній Ingress + DNS Failover', 'Повільна (обмежена DNS TTL 60–300 с)', 'Втрачається за Ingress SNAT/TLS', 'Допускає перекриття PodCIDR'],
          ['Cilium ClusterMesh Global Services', 'Миттєва (<1 с оновлення карти eBPF)', 'Повна збереженість `CiliumIdentity` між кластерами', 'Суворо неперекривні PodCIDR і маршрутизовані Node IP'],
          ['Sidecar Service Mesh (Istio Multi-Cluster)', 'Швидкий failover Envoy EDS', 'Ідентичність SPIFFE mTLS (вищі витрати CPU/RAM)', 'Потребує Envoy sidecar у кожному Pod + E/W Gateway']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після з’єднання двох кластерів через ClusterMesh Pod у Кластері 1 досягають віддалених Service IP через раз або пакети мовчки губляться в «чорній дірі»',
          causes: [
            'Обидва кластери були розгорнуті з однаковим типовим PodCIDR (`10.244.0.0/16`) — тому вузли маршрутизують віддалені IP Pod на локальні інтерфейси замість тунелю ClusterMesh.',
            'Або Security Groups / NACL між AWS/Azure VPC заблокували VXLAN (`UDP/8472`) чи Geneve (`UDP/6081`) між IP воркерних вузлів.'
          ],
          resolution: [
            'Перевірте `kubectl get ciliumnodes -o jsonpath="{range .items[*]}{.metadata.name}{\'\t\'}{.spec.ipam.podCIDRs}{\'\n\'}{end}"` на обох кластерах, підтвердивши нульове перекриття CIDR.',
            'Дозвольте `UDP/8472` (або `UDP/6081`), `ICMP` і `clustermesh-apiserver` `TCP/2379` між підмережами воркерів крізь peering/TGW.'
          ]
        },
        {
          symptom: 'Global Service спрямовує 50% запитів через дорогі міжрегіональні WAN-канали, хоча локальні Pod у тому самому кластері повністю здорові',
          causes: [
            'Service мав `service.cilium.io/global: "true"` без `service.cilium.io/affinity: "local"`, через що Cilium eBPF балансував трафік порівну між локальними та віддаленими бекендами.'
          ],
          resolution: [
            'Додайте анотацію `service.cilium.io/affinity: "local"` на Service (на обох кластерах за симетричної схеми) та перевірте у `cilium-dbg service list`, що локальні бекенди мають активний пріоритет.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cilium ClusterMesh вимагає суворо неперекривних PodCIDR між з’єднаними кластерами, тоді як топології через Ingress — ні?',
          a: 'ClusterMesh об’єднує кластери на рівні L3 без NAT чи Ingress-проксі: кожен вузол вивчає віддалені `/32` ендпоїнти Pod у своєму eBPF `ipcache` і пересилає пакети прямо на IP віддаленого Pod через VXLAN/Geneve або нативну маршрутизацію. Якщо два кластери ділять `10.244.0.0/16`, вузол не розрізнить локальний і віддалений IP Pod — виникнуть петлі та чорні діри.',
          difficulty: 'Principal'
        },
        {
          q: 'Як `service.cilium.io/affinity: "local"` одночасно покращує і затримку, і хмарні витрати FinOps у мультирегіональному Global Service?',
          a: 'Без `affinity: "local"` Cilium розподіляє з’єднання порівну по всіх локальних і віддалених ендпоїнтах — змушуючи платити за міжрегіональний трафік і додаючи WAN RTT половині всіх запитів. `affinity: "local"` змушує eBPF socket-LB обирати виключно здорові локальні Pod, тримаючи віддалені ендпоїнти напоготові в карті для миттєвого автоперемикання при падінні всіх локальних реплік.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перед запуском `cilium clustermesh connect` кластери повинні мати спільний кореневий Секрет `cilium-ca`?',
          a: '`clustermesh-apiserver` експортує стан etcd кожного кластера поверх взаємного TLS (mTLS). Якщо Кластер A і Кластер B під час інсталяції Helm згенерували незалежні самопідписані `cilium-ca`, рукостискання TLS агента `cilium-agent` відхилятиме сертифікат віддаленого `clustermesh-apiserver`, доки обидва кластери не довірятимуть спільному ланцюжку CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ClusterMesh забезпечує доступ із мінімальними привілеями від конкретного сервісу в Кластері B до бази в Кластері A без списків IP?',
          a: 'ClusterMesh синхронізує таблиці `CiliumIdentity` між кластерами й автоматично додає ім’я кластера походження в мітки ідентичності (`io.cilium.k8s.policy.cluster`). Політика `CiliumNetworkPolicy` у Кластері A зіставляє точний namespace, мітки застосунку та кластер віддаленого Pod прямо в eBPF `ipcache` — нечутливо до ротації IP-адрес Pod.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: планування неперекривних CIDR для ClusterMesh і перевірка афінності Global Service',
        objectives: [
          'Виділити неперетинні кортежі PodCIDR, ServiceCIDR та ClusterID для сітки з 3 кластерів.',
          'Перевірити міжкластерну `CiliumNetworkPolicy` та анотацію `affinity: local`.'
        ],
        steps: [
          'За допомогою Python `ipaddress` (або NetBox) переконайтеся, що `10.244.0.0/16`, `10.245.0.0/16` та `10.246.0.0/16` не мають перекриття, і призначте унікальні `cluster.id` (`1`, `2`, `3`).',
          'Проаналізуйте маніфест Global Service `ledger-grpc` та простежте зміни у `cilium-dbg service list`, коли локальні репліки змінюються `3 -> 0 -> 3`.',
          'Складіть чеклист відкату, що показує, як видалення `service.cilium.io/global` чисто ізолює кластер.'
        ]
      }
    },
    {
      title: 'Cilium ClusterMesh: Global Services, międzyklastrowa synchronizacja tożsamości i matematyka rozłącznych CIDR klastrów',
      designBrief: 'Łącz wieloregionowe klastry Kubernetes poprzez Cilium ClusterMesh przy użyciu ściśle rozłącznych PodCIDR, unikalnych cluster-id, wspólnego zaufania cilium-ca, Global Services z lokalną afiliacją i międzyklastrowych polityk tożsamości.',
      overview: 'Skalowanie Kubernetes między domenami awarii, regionami lub chmurami napotyka ścianę, gdy zespoły rozciągają jeden klaster etcd za daleko albo spinają klastry przez podwójne pętle Ingress/SNAT. **Cilium ClusterMesh** łączy niezależne klastry Kubernetes w jednolitą płaszczyznę danych L3 i domenę bezpieczeństwa: `clustermesh-apiserver` synchronizuje etykiety bezpieczeństwa `CiliumIdentity` i stany Pod/Node między klastrami dla bezpośredniej komunikacji Pod-to-Pod, **Global Services** równoważą ruch między regionami z priorytetem lokalnym, a `CiliumNetworkPolicy` egzekwuje Zero Trust po tożsamości ponad granicami klastrów.',
      keyConcepts: [
        {
          term: 'Niezmienniki rozłącznych PodCIDR i trasowalności Node IP',
          detail: 'ClusterMesh wymaga **ściśle niepokrywających się PodCIDR** we wszystkich połączonych klastrach (np. Klaster 1 = `10.244.0.0/16`, Klaster 2 = `10.245.0.0/16` — NIGDY domyślnego `10.244.0.0/16` na obu!) ORAZ pełnej osiągalności IP między adresami węzłów roboczych obu klastrów (przez VPC peering, AWS TGW, Azure vWAN lub natywny BGP).'
        },
        {
          term: 'Unikalny `cluster.id` (1–255) i kodowanie przestrzeni tożsamości',
          detail: 'Każdy klaster MUSI posiadać unikalne `cluster.name` oraz numeryczne `cluster.id` (`1` do `255` w trybie standardowym lub do `511` z rozszerzonymi bitami). Cilium koduje prefiks klastra źródłowego w bitach `CiliumIdentity` i automatycznie dołącza etykietę `io.cilium.k8s.policy.cluster`.'
        },
        {
          term: 'Global Services (`service.cilium.io/global` i `affinity`)',
          detail: 'Adnotacja `service.cilium.io/global: "true"` scala endpointy Podów ze wszystkich pasujących klastrów w lokalnych mapach eBPF LB! Dodanie `service.cilium.io/affinity: "local"` utrzymuje 100% ruchu na zdrowych Podach lokalnego klastra dla niskiego opóźnienia i zerowych kosztów ruchu międzyregionalnego, przełączając na zdalny klaster automatycznie dopiero przy zerowej liczbie lokalnych Podów.'
        },
        {
          term: 'Wspólne zaufanie `cilium-ca` i płaszczyzna sterowania `clustermesh-apiserver`',
          detail: 'Każdy klaster uruchamia `clustermesh-apiserver` wystawiony przez wewnętrzny LoadBalancer/NodePort VIP. Wszystkie łączone klastry muszą dzielić wspólne główne CA (Sekret `cilium-ca`), aby certyfikaty mTLS walidowały się czysto podczas `cilium clustermesh connect` bez zrywania synchronizacji KVStore.'
        }
      ],
      architectureDetails: [
        'Enkapsulacja płaszczyzny danych vs natywny międzyklastrowy BGP: w `tunnel-protocol: vxlan/geneve` pakiety Podów między klastrami są enkapsulowane bezpośrednio z Node A (Klaster 1) do Node B (Klaster 2) przez WAN/VPC. W `routingMode: native` międzyklastrowe PodCIDR muszą być rozgłaszane przez fizyczną/chmurową sieć tranzytową (BGP/tablice tras VPC) bez NAT, zachowując zerowy narzut tunelowania.',
        'Międzyklastrowa polityka Zero Trust (`io.cilium.k8s.policy.cluster`): ponieważ `clustermesh-apiserver` replikuje metadane `CiliumIdentity` do tablicy eBPF `ipcache` każdego węzła, `CiliumNetworkPolicy` w Klastrze 1 może zezwolić na ruch przychodzący wyłącznie z `app: checkout, io.cilium.k8s.policy.cluster: eu-west-2` — nigdy nie ufając szerokiemu `0.0.0.0/0` ani zdalnym zakresom CIDR!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: próba połączenia dwóch istniejących klastrów, których bloki `PodCIDR` nachodzą na siebie (`10.244.0.0/16` w obu) lub mają zduplikowane `cluster.id`, natychmiast wywoła lokalne przejmowanie tras i kolizje tożsamości eBPF! Ponadto wystawienie `clustermesh-apiserver` przez publiczny LoadBalancer bez ścisłego mTLS i VPC Security Groups ujawni mapy endpointów klastra. Zawsze weryfikuj ciągłość `cilium-ca` i rozłączny IPAM w NetBox przed połączeniem.',
        'Deterministyczny rollback: Global Services i płaszczyzna sterowania ClusterMesh odłączają się czysto: aby natychmiast odizolować błędnie działający zdalny klaster bez ruszania lokalnych Podów, usuń adnotację `service.cilium.io/global: "true"` (lub ustaw `shared: "false"`) na danym Service albo wykonaj `cilium clustermesh disconnect --destination-context <remote>`, czysto wstrzymując synchronizację.'
      ],
      cliTitles: [
        'Wdrożenie Cilium ClusterMesh, Global Service (Local Affinity) i polityka międzyklastrowa',
        'Włączenie, połączenie ClusterMesh oraz weryfikacja zdrowia endpointów'
      ],
      expected: 'Simulated evidence (offline lab model): `cilium clustermesh status --wait` raportuje `Cluster prod-eu-2 connected` ze zsynchronizowanymi tożsamościami i endpointami; `cilium-dbg service list` pokazuje lokalne endpointy oznaczone jako `preferred` (`affinity: local`) obok zdalnych backendów `10.245.x.x:9090`; wyskalowanie `ledger-srv` do `0` replik w `prod-eu-1` bezszwowo przenosi ruch eBPF socket-LB do `prod-eu-2` bez czekania na TTL DNS.',
      comparisonTable: {
        title: 'Porównanie wzorców łączności wieloklastrowej Kubernetes',
        headers: ['Wzorzec', 'Szybkość DNS / Failover', 'Międzyklastrowa polityka tożsamości', 'Ograniczenie IPAM'],
        rows: [
          ['Zewnętrzny Ingress + DNS Failover', 'Wolny (zależny od TTL DNS 60–300 s)', 'Tracona za Ingress SNAT/TLS', 'Dopuszcza nakładające się PodCIDR'],
          ['Cilium ClusterMesh Global Services', 'Błyskawiczny (<1 s aktualizacja mapy eBPF)', 'Pełne `CiliumIdentity` zachowane między klastrami', 'Ściśle rozłączne PodCIDR i trasowalne Node IP'],
          ['Sidecar Service Mesh (Istio Multi-Cluster)', 'Szybki failover Envoy EDS', 'Tożsamość SPIFFE mTLS (wyższy koszt CPU/RAM)', 'Wymaga sidecara Envoy w każdym Podzie + E/W Gateway']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po spięciu dwóch klastrów przez ClusterMesh Pody w Klastrze 1 osiągają zdalne adresy Service losowo lub pakiety wpadają po cichu w czarną dziurę',
          causes: [
            'Oba klastry zostały postawione z identycznym domyślnym PodCIDR (`10.244.0.0/16`) — więc węzły kierują zdalne IP Podów na lokalne interfejsy hosta zamiast do tunelu ClusterMesh.',
            'Lub Security Groups / NACL między AWS/Azure VPC zablokowały ruch VXLAN (`UDP/8472`) albo Geneve (`UDP/6081`) między adresami IP węzłów roboczych.'
          ],
          resolution: [
            'Sprawdź `kubectl get ciliumnodes -o jsonpath="{range .items[*]}{.metadata.name}{\'\t\'}{.spec.ipam.podCIDRs}{\'\n\'}{end}"` w obu klastrach, potwierdzając zero nakładania CIDR.',
            'Zezwól na `UDP/8472` (lub `UDP/6081`), `ICMP` oraz `clustermesh-apiserver` `TCP/2379` między podsieciami węzłów roboczych przez peering/TGW.'
          ]
        },
        {
          symptom: 'Global Service kieruje 50% zapytań przez drogie międzyregionalne łącza WAN, mimo że lokalne Pody w tym samym klastrze są w pełni zdrowe',
          causes: [
            'Service posiadał `service.cilium.io/global: "true"` bez `service.cilium.io/affinity: "local"`, przez co Cilium eBPF równoważył ruch równomiernie między lokalne i zdalne backendy.'
          ],
          resolution: [
            'Dodaj adnotację `service.cilium.io/affinity: "local"` na obiekcie Service (w obu klastrach dla symetrii) i potwierdź w `cilium-dbg service list`, że lokalne backendy mają aktywny priorytet.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cilium ClusterMesh wymaga ściśle rozłącznych PodCIDR między łączonymi klastrami, podczas gdy topologie oparte na Ingress nie?',
          a: 'ClusterMesh łączy klastry na warstwie L3 bez NAT czy proxy Ingress — każdy węzeł poznaje zdalne endpointy `/32` Podów w swoim `ipcache` eBPF i przekazuje ruch wprost do zdalnych IP Podów przez VXLAN/Geneve lub natywny routing. Jeśli dwa klastry współdzielą `10.244.0.0/16`, węzeł nie odróżni lokalnego IP Poda od zdalnego, wywołując natychmiastowe pętle routingu i czarne dziury.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak `service.cilium.io/affinity: "local"` poprawia równocześnie opóźnienie i koszty FinOps w wieloregionowym Global Service?',
          a: 'Bez `affinity: "local"` Cilium rozdziela połączenia po równo między lokalne i zdalne endpointy — generując opłaty za transfer międzyregionalny i dodając WAN RTT do połowy wywołań. `affinity: "local"` zmusza eBPF socket-LB do wybierania wyłącznie zdrowych Podów lokalnego klastra, utrzymując zdalne endpointy w mapie na wypadek błyskawicznego failoveru po zaniku lokalnych Podów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przed uruchomieniem `cilium clustermesh connect` klastry muszą dzielić wspólny Sekret główny `cilium-ca`?',
          a: '`clustermesh-apiserver` udostępnia stan etcd każdego klastra przez wzajemny TLS (mTLS). Jeśli Klaster A i Klaster B wygenerowały podczas instalacji Helm osobne samopodpisane `cilium-ca`, uzgadnianie TLS agenta `cilium-agent` odrzuci certyfikat zdalnego `clustermesh-apiserver`, dopóki oba klastry nie zaufają wspólnemu łańcuchowi CA.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób ClusterMesh wymusza dostęp najmniejszych uprawnień z konkretnego obciążenia w Klastrze B do bazy w Klastrze A bez list IP?',
          a: 'ClusterMesh synchronizuje tabele `CiliumIdentity` między klastrami i automatycznie wpisuje nazwę klastra źródłowego w etykietach tożsamości (`io.cilium.k8s.policy.cluster`). `CiliumNetworkPolicy` w Klastrze A dopasowuje dokładnie namespace, etykiety aplikacji i nazwę klastra zdalnego Poda wprost w eBPF `ipcache` — odpornie na rotację adresów IP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: planowanie rozłącznych CIDR dla ClusterMesh i weryfikacja afiliacji Global Service',
        objectives: [
          'Przydzielić rozłączne krotki PodCIDR, ServiceCIDR oraz ClusterID dla siatki 3 klastrów.',
          'Zweryfikować międzyklastrową politykę `CiliumNetworkPolicy` oraz adnotację `affinity: local`.'
        ],
        steps: [
          'W Pythonie `ipaddress` (lub NetBox) potwierdź brak nakładania się `10.244.0.0/16`, `10.245.0.0/16` i `10.246.0.0/16` oraz przypisz unikalne `cluster.id` (`1`, `2`, `3`).',
          'Prześledź manifest Global Service `ledger-grpc` i określ zmiany w `cilium-dbg service list`, gdy lokalne repliki skalują się `3 -> 0 -> 3`.',
          'Spisz listę kontrolną rollbacku pokazującą, jak usunięcie `service.cilium.io/global` czysto izoluje klaster.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 15: cloud-native / k8s-gateway-api-tls-canary
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-gateway-api-tls-canary',
    {
      title: 'Промисловий Gateway API: TLS Termination/Passthrough, зважений розподіл трафіку, Mirroring і інтеграція ExternalDNS',
      designBrief: 'Розгортайте бойові топології Gateway API: крайову TLS Termination + повторне шифрування BackendTLSPolicy, наскрізний SNI TLSRoute Passthrough, зважений канарейковий поділ із дзеркалюванням RequestMirror та автоматизований життєвий цикл ExternalDNS.',
      overview: 'Kubernetes Gateway API (`v1` / `v1.2+`) замінює крихкі вендор-специфічні анотації `Ingress` стандартизованими, переносимими CRD із розділенням ролей. Продуктивні архітектори платформ мають чітко обирати між крайовим завершенням TLS (`tls.mode: Terminate` + повторне шифрування `BackendTLSPolicy`) і наскрізним SNI Passthrough (`TLSRoute` + `tls.mode: Passthrough`), проводити безпечні канарейкові релізи через зважені `backendRefs` і тіньовий трафік `RequestMirror` та інтегрувати `ExternalDNS` із іменами `Gateway`.',
      keyConcepts: [
        {
          term: 'TLS Termination + `BackendTLSPolicy` проти `TLSRoute` Passthrough',
          detail: 'У режимі `tls.mode: Terminate` Gateway завершує клієнтський TLS через `certificateRefs` (керується `cert-manager`), відкриваючи L7-маршрутизацію (`HTTPRoute`), і може повторно шифрувати до бекенд-Pod через `BackendTLSPolicy` із перевіркою CA бекенда. У `tls.mode: Passthrough` + `TLSRoute` Gateway читає ЛИШЕ SNI із ClientHello та прокидає шифрований TCP без розшифрування прямо до Pod для наскрізного mTLS.'
        },
        {
          term: 'Зважений канарейковий поділ і маршрутизація за заголовками (`HTTPRoute`)',
          detail: '`HTTPRoute` нативно підтримує ваги між кількома `backendRefs` (`weight: 95` стабільний проти `weight: 5` канарейка) та точне зіставлення заголовків (`X-Canary: true`) без пропрієтарних анотацій NGINX/ALB. Ваги не зобов’язані дорівнювати 100 (`weight: 0` чисто дренує бекенд без видалення посилання).'
        },
        {
          term: 'Асинхронне тіньове тестування (`RequestMirror`)',
          detail: 'Додавання `filters: [{ type: RequestMirror, requestMirror: { backendRef: ... } }]` асинхронно дублює живі ідемпотентні GET-запити в тіньовий сервіс для перевірки телеметрії/продуктивності, повертаючи клієнту ЛИШЕ відповідь основного бекенда — та безпечно ігноруючи збої дзеркала.'
        },
        {
          term: 'Автоматизація DNS через `ExternalDNS`',
          detail: 'Запуск `external-dns` із прапорцями `--source=gateway-httproute` (та `--source=gateway-tlsroute`) автоматично відстежує `hostnames` у маршрутах, зіставляє їх із VIP у `Gateway.status.addresses` та оновлює записи Route53 / Azure DNS / Cloudflare із мітками володіння TXT.'
        }
      ],
      architectureDetails: [
        'Чому Passthrough (`TLSRoute`) не може матчити HTTP-шляхи чи додавати заголовки: оскільки Gateway не розшифровує корисне навантаження TLS у режимі `Passthrough`, функції L7 (зіставлення `path`, `RequestHeaderModifier`, `RequestMirror`, WAF) неможливі — маршрутизація базується виключно на зовнішньому TLS SNI (`TLSRoute.spec.hostnames`). Обирайте `Terminate` + `BackendTLSPolicy`, коли потрібні спостережуваність L7, канарейкові заголовки чи WAF.',
        'Міжпросторові межі безпеки (`allowedRoutes` + `ReferenceGrant`): обмежуйте список namespace застосунків, яким дозволено підключатися до спільного слухача `Gateway`, через `allowedRoutes.namespaces.from: Selector`, і пам’ятайте, що посилання на `Service` чи TLS `Secret` в іншому namespace ВСЕ ЩЕ вимагає явного `ReferenceGrant` у цільовому namespace.',
        'Передумови та попередження про операційний ризик: увімкнення `RequestMirror` на маршрутах, що обробляють неідемпотентні мутації `POST`/`PUT` (оплати/замовлення), або на тіньовому сервісі, підключеному до продуктивної БД, спричинить дублювання транзакцій і пошкодження даних! Завжди обмежуйте дзеркалювання безпечними читаннями (`method: GET`) або тримайте тіньовий бекенд в ізольованому read-only середовищі. Також переконайтеся, що `hostname` слухача `Gateway` перетинається з `HTTPRoute.spec.hostnames`, інакше `ExternalDNS` пропустить створення DNS-запису.',
        'Детермінований відкат: щоб миттєво відкотити проблемний канарейковий реліз без перерозгортання контейнерів, пропатчіть у `HTTPRoute` вагу канарейки на `0` (`kubectl patch httproute ...`) або поверніть Git-коміт `HTTPRoute` — повернувши 100% трафіку на стабільний `Service` за мілісекунди.'
      ],
      cliTitles: [
        'Gateway TLS Termination, зважений Canary + RequestMirror та BackendTLSPolicy',
        'Наскрізний SNI TLSRoute Passthrough та параметри контролера ExternalDNS'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get gateway,httproute,tlsroute -A` показує `Accepted: True` і `Programmed: True` із зовнішнім VIP `198.51.100.55`; `ExternalDNS` створює `orders.api.corp.example -> 198.51.100.55` та `vault.corp.example -> 198.51.100.56`; `GET /v1/catalog` спрямовує `95%` на `orders-stable`, `5%` на `orders-canary` й асинхронно дзеркалює копії на `orders-shadow`, повертаючи клієнту виключно основну відповідь.',
      comparisonTable: {
        title: 'Порівняння шаблонів TLS і маршрутизації у Gateway API',
        headers: ['Шаблон', 'Чи розшифровує Gateway TLS?', 'Підтримка L7 Path / Header / Mirror', 'Типові навантаження'],
        rows: [
          ['`Terminate` + `HTTPRoute`', 'Так (на Gateway)', 'Повна (шляхи, ваги канарейки, дзеркала, WAF)', 'Публічні та внутрішні REST/gRPC API'],
          ['`Terminate` + `BackendTLSPolicy`', 'Так + повторне шифрування до Pod', 'Повна L7 + наскрізно зашифрований стрибок', 'Регульовані мікросервіси Zero Trust (PCI/фінтех)'],
          ['`Passthrough` + `TLSRoute`', 'Ні (маршрутизація лише за SNI)', 'Відсутня (непрозорий зашифрований TCP-потік)', 'HashiCorp Vault, Kafka mTLS, додатки з клієнтським mTLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Канарейковий `HTTPRoute` створено без помилок, проте `ExternalDNS` не створює жодного DNS-запису, а маршрут відсутній у DNS',
          causes: [
            '`ExternalDNS` запущено лише зі старими прапорцями `--source=ingress --source=service` без `--source=gateway-httproute`.',
            'Або селектор `allowedRoutes` слухача `Gateway` не пропустив `app-orders` (відсутня мітка `gateway-onboarded: "true"`), залишивши `HTTPRoute` у статусі `Accepted: False`!'
          ],
          resolution: [
            'Перегляньте `kubectl describe httproute orders-canary-mirror -n app-orders` на наявність `NotAllowedByListeners` і додайте потрібну мітку на namespace.',
            'Додайте `--source=gateway-httproute` (та права читання RBAC до `gateway.networking.k8s.io`) у Deployment `external-dns`.'
          ]
        },
        {
          symptom: 'Увімкнення `RequestMirror` спричиняє дубльовані записи оплат/замовлень у тестовій або бойовій базі даних',
          causes: [
            'Фільтр `RequestMirror` збігся з `/` (`PathPrefix: /`), захопивши `POST /v1/checkout`, а тіньовий Service мав спільну БД або зовнішній вебхук із продом.'
          ],
          resolution: [
            'Обмежуйте правила `RequestMirror` явно лише на безпечні ідемпотентні читання `method: GET` і повністю ізолюйте тіньові сервіси від продуктивних баз і черг.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли архітектор повинен обрати `TLSRoute` (`mode: Passthrough`) замість `HTTPRoute` (`mode: Terminate` + `BackendTLSPolicy`)?',
          a: 'Обирайте `TLSRoute` Passthrough, коли бекенд-застосунок жорстко вимагає самостійного завершення початкового TLS-рукостискання клієнта — наприклад, для автентифікації клієнтським mTLS, де сервіс читає сирий сертифікат клієнта, або за вимогами комплаєнсу проти проміжного розшифрування. Компроміс — втрата L7-маршрутизації за URL, вставки заголовків та `RequestMirror`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим `RequestMirror` операційно відрізняється від зваженої канарейки (`weight: 5`) під час ризикованого релізу ПЗ?',
          a: 'Зважена канарейка спрямовує 5% реальних користувачів виключно на нову версію — тобто збої безпосередньо б’ють по 5% клієнтів. `RequestMirror` асинхронно копіює живий трафік на тіньовий бекенд, повертаючи користувачу ЛИШЕ відповідь стабільного основного сервісу, що дозволяє перевірити затримки, падіння та логи під бойовим навантаженням із нульовим ризиком для клієнтів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `allowedRoutes` у `Gateway` захищає мультиорендні кластери краще за класичний Kubernetes `Ingress`?',
          a: 'У класичному `Ingress` будь-який розробник у будь-якому namespace міг створити `Ingress` із доменом `api.corp.example` і перехопити або конфліктувати на спільному балансувальнику. Gateway API покладає контроль інфраструктури на слухач `Gateway` (`allowedRoutes.namespaces.selector` + фільтр `hostname`), чисто відхиляючи неавторизовані підключення.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку задачу вирішує `BackendTLSPolicy` в архітектурі Zero Trust на базі Gateway API?',
          a: 'У ранніх версіях Gateway API завершення TLS на межі залишало сегмент до бекенд-Pod нешифрованим або без перевірки сертифіката без вендорних анотацій. `BackendTLSPolicy` надає стандартизований CRD для визначення CA trust bundle (`ConfigMap`) та очікуваного SAN `hostname`, який проксі Gateway мусить перевіряти при з’єднанні з бекендами по HTTPS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка канарейкових ваг, AllowedRoutes і безпеки Mirror у Gateway API',
        objectives: [
          'Переконатися, що `HTTPRoute` відхиляється без відповідної мітки namespace в `allowedRoutes`.',
          'Налаштувати поділ `95/5` і миттєвий канарейковий відкат через `weight: 0`.'
        ],
        steps: [
          'Розгорніть `Gateway` із `allowedRoutes.namespaces.selector`, що вимагає `gateway-onboarded=true`.',
          'Створіть `HTTPRoute` у неміченому namespace, зафіксуйте `Accepted: False` (`NotAllowedByListeners`), потім додайте мітку на namespace і підтвердьте `Accepted: True`.',
          'Переведіть `orders-canary` з `weight: 5` -> `0` і переконайтеся, що на канарейковий Service не йде жоден запит.'
        ]
      }
    },
    {
      title: 'Produkcyjny Gateway API: TLS Termination/Passthrough, ważony podział ruchu, Mirroring i integracja ExternalDNS',
      designBrief: 'Wdrażaj produkcyjne topologie Gateway API obejmujące brzegowy Terminate + ponowne szyfrowanie BackendTLSPolicy, przelotowy SNI TLSRoute Passthrough, ważone wdrożenia kanarkowe z cieniem RequestMirror i automatyczny cykl życia ExternalDNS.',
      overview: 'Kubernetes Gateway API (`v1` / `v1.2+`) zastępuje kruche adnotacje `Ingress` zależne od dostawcy standaryzowanymi, przenośnymi zasobami CRD z podziałem ról. Architekci platform produkcyjnych muszą precyzyjnie wybierać między terminacją TLS na brzegu (`tls.mode: Terminate` + ponowne szyfrowanie `BackendTLSPolicy`) a przelotowym SNI Passthrough (`TLSRoute` + `tls.mode: Passthrough`), prowadzić bezpieczne wydania kanarkowe za pomocą ważonych `backendRefs` i ruchu lustrzanego `RequestMirror` oraz integrować `ExternalDNS` z nazwami `Gateway`.',
      keyConcepts: [
        {
          term: 'TLS Termination + `BackendTLSPolicy` vs `TLSRoute` Passthrough',
          detail: 'W trybie `tls.mode: Terminate` Gateway kończy kliencki TLS za pomocą `certificateRefs` (zarządzanych przez `cert-manager`), umożliwiając routing L7 (`HTTPRoute`), i potrafi ponownie szyfrować ruch do Podów przez `BackendTLSPolicy` z walidacją CA backendu. W `tls.mode: Passthrough` + `TLSRoute` Gateway odczytuje TYLKO SNI z ClientHello i przekazuje zaszyfrowany TCP bez deszyfracji prosto do Podów wymagających bezpośredniego mTLS.'
        },
        {
          term: 'Ważone podziały kanarkowe i routing po nagłówkach (`HTTPRoute`)',
          detail: '`HTTPRoute` natywnie obsługuje wagi między wieloma `backendRefs` (`weight: 95` stabilny vs `weight: 5` kanarkowy) i dopasowanie nagłówków (`X-Canary: true`) bez własnościowych adnotacji NGINX/ALB. Wagi nie muszą sumować się do 100 (`weight: 0` czysto drenuje backend bez usuwania referencji).'
        },
        {
          term: 'Testowanie w cieniu bez blokowania odpowiedzi (`RequestMirror`)',
          detail: 'Dodanie `filters: [{ type: RequestMirror, requestMirror: { backendRef: ... } }]` asynchronicznie duplikuje żywe żądania HTTP GET/idempotentne do usługi testowej w celu analizy telemetrii/wydajności, zwracając użytkownikom WYŁĄCZNIE odpowiedź głównego backendu — i bezpiecznie ignorując błędy lustra.'
        },
        {
          term: 'Automatyzacja cyklu życia DNS przez `ExternalDNS`',
          detail: 'Uruchomienie `external-dns` z flagami `--source=gateway-httproute` (i `--source=gateway-tlsroute`) automatycznie obserwuje `hostnames` w trasach, łączy je z adresem VIP w `Gateway.status.addresses` oraz uzgadnia rekordy w Route53 / Azure DNS / Cloudflare ze śledzeniem własności TXT.'
        }
      ],
      architectureDetails: [
        'Dlaczego Passthrough (`TLSRoute`) nie dopasuje ścieżek HTTP ani nie wstrzyknie nagłówków: ponieważ Gateway nie deszyfruje ładunku TLS w trybie `Passthrough`, funkcje L7 (dopasowanie `path`, `RequestHeaderModifier`, `RequestMirror`, WAF) są niemożliwe — routing opiera się wyłącznie na zewnętrznym TLS SNI (`TLSRoute.spec.hostnames`). Wybieraj `Terminate` + `BackendTLSPolicy`, gdy potrzebujesz obserwowalności L7, nagłówków kanarkowych lub WAF.',
        'Granice bezpieczeństwa między namespace’ami (`allowedRoutes` + `ReferenceGrant`): ograniczaj listę namespace’ów aplikacji dopuszczonych do podpinania tras do współdzielonego listenera `Gateway` przez `allowedRoutes.namespaces.from: Selector` i pamiętaj, że odwołanie do `Service` lub `Secret` TLS w innym namespace NADAL wymaga jawnego obiektu `ReferenceGrant` w docelowym namespace.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: włączenie `RequestMirror` na trasach obsługujących nieidempotentne mutacje `POST`/`PUT` (płatności/zamówienia) lub z usługą cienia podpiętą do produkcyjnej bazy danych wywoła duplikację operacji i korupcję stanu! Zawsze ograniczaj lustrowanie do bezpiecznych ścieżek odczytu (`method: GET`) lub utrzymuj cieniowy backend w odizolowanym środowisku read-only. Upewnij się też, że `hostname` listenera `Gateway` przecina się z `HTTPRoute.spec.hostnames`, inaczej `ExternalDNS` pominie utworzenie rekordu.',
        'Deterministyczny rollback: aby natychmiast wycofać zawodzące wydanie kanarkowe bez ponownego wdrażania kontenerów, ustaw w `HTTPRoute` wagę kanarka na `0` (`kubectl patch httproute ...`) lub cofnij commit Git `HTTPRoute` — przywracając 100% ruchu na stabilny `Service` w ułamku sekundy.'
      ],
      cliTitles: [
        'Gateway TLS Termination, ważony Canary + RequestMirror oraz BackendTLSPolicy',
        'Przelotowy SNI TLSRoute Passthrough i konfiguracja flag kontrolera ExternalDNS'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl get gateway,httproute,tlsroute -A` pokazuje `Accepted: True` i `Programmed: True` z zewnętrznym VIP `198.51.100.55`; `ExternalDNS` zakłada rekordy `orders.api.corp.example -> 198.51.100.55` oraz `vault.corp.example -> 198.51.100.56`; `GET /v1/catalog` kieruje `95%` na `orders-stable`, `5%` na `orders-canary` i asynchronicznie lustruje kopie do `orders-shadow`, zwracając klientowi wyłącznie odpowiedź podstawową.',
      comparisonTable: {
        title: 'Porównanie wzorców TLS i routingu w Gateway API',
        headers: ['Wzorzec', 'Czy Gateway deszyfruje TLS?', 'Wsparcie L7 Path / Header / Mirror', 'Typowe obciążenia'],
        rows: [
          ['`Terminate` + `HTTPRoute`', 'Tak (na Gateway)', 'Pełne (ścieżki, wagi kanarkowe, lustra, WAF)', 'Publiczne i wewnętrzne API REST/gRPC'],
          ['`Terminate` + `BackendTLSPolicy`', 'Tak + ponowne szyfrowanie do Podów', 'Pełne L7 + koniec-w-koniec szyfrowany przeskok', 'Regulowane mikroserwisy Zero Trust (PCI/finanse)'],
          ['`Passthrough` + `TLSRoute`', 'Nie (routing wyłącznie po SNI)', 'Brak (nieprzezroczysty szyfrowany strumień TCP)', 'HashiCorp Vault, Kafka mTLS, aplikacje z klienckim mTLS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kanarkowy `HTTPRoute` utworzył się czysto, ale `ExternalDNS` nie zgłasza żadnych wpisów i trasa nie istnieje w DNS',
          causes: [
            '`ExternalDNS` uruchomiono jedynie ze starszymi flagami `--source=ingress --source=service` z pominięciem `--source=gateway-httproute`.',
            'Lub selektor namespace `allowedRoutes` na listenerze `Gateway` nie dopuścił `app-orders` (brak etykiety `gateway-onboarded: "true"`), zostawiając `HTTPRoute` w stanie `Accepted: False`!'
          ],
          resolution: [
            'Sprawdź `kubectl describe httproute orders-canary-mirror -n app-orders` pod kątem `NotAllowedByListeners` i dodaj wymaganą etykietę na namespace.',
            'Dodaj `--source=gateway-httproute` (oraz uprawnienia odczytu RBAC do `gateway.networking.k8s.io`) w Deploymentcie `external-dns`.'
          ]
        },
        {
          symptom: 'Włączenie `RequestMirror` powoduje zduplikowane zapisy płatności/zamówień w bazie stagingowej lub produkcyjnej',
          causes: [
            'Filtr `RequestMirror` dopasował `/` (`PathPrefix: /`) włącznie z `POST /v1/checkout`, a cieniowy Service dzielił bazę danych lub zewnętrzny webhook z produkcją.'
          ],
          resolution: [
            'Zawęź reguły `RequestMirror` jawnie do bezpiecznych idempotentnych ścieżek `method: GET` i całkowicie odizoluj cieniowe obciążenia od produkcyjnych baz oraz kolejek.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy architekt musi wybrać `TLSRoute` (`mode: Passthrough`) zamiast `HTTPRoute` (`mode: Terminate` + `BackendTLSPolicy`)?',
          a: 'Wybierz `TLSRoute` Passthrough, gdy aplikacja backendowa bezwzględnie wymaga samodzielnego zakończenia pierwotnego uścisku dłoni TLS klienta — na przykład przy uwierzytelnianiu klienckim mTLS, gdzie serwis weryfikuje surowy certyfikat klienta bezpośrednio, albo gdy zgodność regulacyjna zabrania pośredniego odszyfrowywania na proxy. Kompromisem jest utrata dopasowania ścieżek L7 HTTP, wstrzykiwania nagłówków i `RequestMirror`.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym operacyjnie różni się `RequestMirror` od ważonego wydania kanarkowego (`weight: 5`) przy ryzykownym wdrożeniu oprogramowania?',
          a: 'Ważony kanarek kieruje 5% prawdziwych użytkowników wyłącznie do nowej wersji — błędy bezpośrednio uderzają w 5% klientów. `RequestMirror` asynchronicznie duplikuje żywy ruch do backendu cieniowego, zwracając użytkownikom WYŁĄCZNIE odpowiedź ze stabilnej wersji głównej, co pozwala zweryfikować opóźnienia, błędy i logi pod realnym ruchem przy zerowej ekspozycji klientów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `allowedRoutes` w `Gateway` lepiej chroni klastry wielodostępne niż klasyczny Kubernetes `Ingress`?',
          a: 'W tradycyjnym `Ingress` dowolny deweloper w dowolnym namespace mógł utworzyć `Ingress` dla `api.corp.example` i przypadkowo przejąć lub zakłócić trasy na współdzielonym LoadBalancerze. Gateway API oddaje kontrolę infrastruktury w ręce właściciela `Gateway` (`allowedRoutes.namespaces.selector` + zakres `hostname`), czysto odrzucając nieautoryzowane podpięcia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki problem rozwiązuje `BackendTLSPolicy` w architekturze Zero Trust opartej na Gateway API?',
          a: 'We wczesnych wersjach Gateway API terminacja TLS na brzegu pozostawiała odcinek do Podów backendu nieszyfrowany lub bez weryfikacji certyfikatu bez niestandardowych adnotacji dostawców. `BackendTLSPolicy` dostarcza standardowy CRD określający pakiet zaufanych CA (`ConfigMap`) oraz oczekiwany SAN `hostname`, który proxy Gateway musi zweryfikować podczas łączenia się z backendami po HTTPS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja wag kanarkowych, AllowedRoutes oraz bezpieczeństwa Mirror w Gateway API',
        objectives: [
          'Zweryfikować, że `HTTPRoute` nie podpina się bez pasującej etykiety namespace w `allowedRoutes`.',
          'Skonfigurować podział `95/5` oraz natychmiastowy rollback kanarka przez `weight: 0`.'
        ],
        steps: [
          'Wdróż `Gateway` z `allowedRoutes.namespaces.selector` wymagającym `gateway-onboarded=true`.',
          'Utwórz `HTTPRoute` w nieoznakowanym namespace, zaobserwuj `Accepted: False` (`NotAllowedByListeners`), następnie oznacz namespace i potwierdź `Accepted: True`.',
          'Przestaw `orders-canary` z `weight: 5` -> `0` i sprawdź, czy żaden ruch nie trafia już do usługi kanarkowej.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 16: cloud-native / k8s-ebpf-tetragon-observability
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-ebpf-tetragon-observability',
    {
      title: 'Рантайм-безпека ядра та спостережуваність сокетів із Cilium Tetragon Tracing Policies і низьконакладними алертами',
      designBrief: 'Виявляйте й синхронно блокуйте прориви контейнерів, несанкціоновані оболонки, аномальні вихідні сокети tcp_connect та читання токенів ServiceAccount всередині ядра Linux через Cilium Tetragon TracingPolicies із мінімальним навантаженням CPU.',
      overview: 'Мережеві політики (`NetworkPolicy` / `CiliumNetworkPolicy`) бачать пакети лише після того, як процес відкрив сокет — вони не помічають, що контейнер породив `/bin/sh`, прочитав `/var/run/secrets/kubernetes.io/serviceaccount/token` або скористався ядерною здатністю перед ексфільтрацією даних через дозволений HTTPS-порт. **Cilium Tetragon** прикріплює зонди eBPF безпосередньо до **kprobes**, **tracepoints**, **LSM hooks** та сокетних викликів (`tcp_connect`) ядра Linux, забезпечуючи синхронне примусове блокування на рівні ядра (`Sigkill` / `Override` `-EPERM`) і потік збагаченого Pod-метаданими JSON із накладними витратами `< 1–2%`.',
      keyConcepts: [
        {
          term: 'Фільтрація eBPF у ядрі проти агентів простору користувача',
          detail: 'Традиційні конвеєри Falco/auditd пересилають масові потоки сирих системних викликів у userspace для оцінки правил — навантажуючи CPU і гублячи події під сплесками. Tetragon виконує фільтри `matchNamespaces`, `matchArgs`, `matchBinaries` і `matchCapabilities` **всередині самої eBPF-програми в ядрі**, відправляючи події в кільцеві буфери ЛИШЕ при реальному спрацюванні правила.'
        },
        {
          term: 'Синхронне примусове блокування в ядрі (`Sigkill` та `Override`)',
          detail: 'Асинхронні інструменти в userspace вбивають шкідливі оболонки через *мілісекунди після* того, як `curl` чи `cat /etc/shadow` уже встигли виконатися! Дії `action: Sigkill` або LSM `Override` (`-EPERM`) у Tetragon спрацьовують **синхронно всередині системного виклику ядра** ще до повернення результату процесу — усуваючи стани гонитви.'
        },
        {
          term: 'Кореляція походження процесів і сокетів (`process_kprobe` + `tcp_connect`)',
          detail: 'Tetragon прив’язує кожен вихідний `tcp_connect` або відкриття файлу до метаданих Pod Kubernetes (`namespace`, `pod`, `container`, `image`) І повного дерева батьківських процесів Linux (`parent_exec_id`: напр., `nginx -> /bin/sh -> curl 198.51.100.99:443`), миттєво відрізняючи легітимний застосунок від зворотного шелу RCE.'
        },
        {
          term: 'Стратегія впровадження «спершу аудит» (`TracingPolicy` проти `TracingPolicyNamespaced`)',
          detail: 'Кластерна `TracingPolicy` діє на всіх вузлах; `TracingPolicyNamespaced` безпечно делегує правила в один namespace. Завжди розгортайте нові політики спершу в **режимі спостереження/аудиту** (без `Sigkill` / `Override`), щоб переконатися у відсутності хибних спрацювань на легітимних initContainers або сайдкарах до ввімкнення примусу.'
        }
      ],
      architectureDetails: [
        'Стратегія вибору низьконакладних точок підключення: ніколи не вішайте нефільтрований kprobe на надгарячі системні виклики (`__x64_sys_read`, `vfs_write`, `sys_enter_openat`) без жорстких префіксних перевірок `matchArgs` (напр., `/etc/shadow`, `/var/run/secrets/kubernetes.io/serviceaccount/token`) та обмеження `matchNamespaces`. Надавайте перевагу точковим функціям ядра (`tcp_connect`, `security_file_open`, `security_bprm_check`, `sys_execve`), де частота викликів на порядки нижча.',
        'Міст між Hubble (мережа) і Tetragon (хост/сокетний рантайм): Hubble показує, *який* IP Pod з’єднався з `api.example.com:443`, тоді як Tetragon доводить, *який саме бінарник усередині контейнера* (`java` проти породженого `python3 -c ...` шелу) ініціював `tcp_connect` — закриваючи останню сліпу зону при витоку даних через дозволені порти TLS.',
        'Передумови та попередження про операційний ризик: увімкнення `action: Sigkill` напряму в продакшені без періоду аудиту миттєво вб’є легітимні скрипти перевірки готовності, гарячі перезапуски Envoy або хуки `preStop` Helm, які запускають `/bin/sh` чи `curl`! Переконайтеся в наявності ядра >= 5.8 із BTF (`/sys/kernel/btf/vmlinux`) (і ввімкненого BPF LSM у параметрах ядра `lsm=...,bpf` при застосуванні `Override` на LSM-хуках). Ніколи не розгортайте нефільтровані kprobe `openat`/`read` на високонавантажених вузлах БД.',
        'Детермінований відкат: політики Tetragon є суто декларативними CRD Kubernetes (`TracingPolicy` / `TracingPolicyNamespaced`). Щоб негайно припинити хибні вбивства процесів або високе навантаження на кільцевий буфер, виконайте `kubectl delete tracingpolicy <policy-name>` (або `kubectl delete tracingpolicynamespaced ... -n <ns>`), що миттєво відключає програму eBPF від ядра без перезапуску жодного Pod.'
      ],
      cliTitles: [
        'Tetragon TracingPolicy: виявлення аномальних сокетів і читання SA-токена (безпечний аудит)',
        'Фільтрація подій Tetragon наживо, перевірка втрат ringbuf і алерт PromQL'
      ],
      expected: 'Simulated evidence (offline lab model): запуск `curl https://198.51.100.99` з інтерактивного `kubectl exec` `/bin/sh` усередині `prod-payments` миттєво генерує JSON-подію `process_kprobe tcp_connect` із полями `binary: "/usr/bin/curl"`, `parent: "/bin/sh"`, `pod: "payment-api-..."` і призначенням `198.51.100.99:443`, тоді як звичайний трафік `payment-api` дає нуль подій, а `tetragon_ringbuf_perf_event_errors` лишається `0`.',
      comparisonTable: {
        title: 'Рівні спостережуваності безпеки Kubernetes',
        headers: ['Рівень', 'Основний сигнал', 'Яку сліпу зону закриває', 'Час примусової дії'],
        rows: [
          ['`NetworkPolicy` / `CiliumNetworkPolicy`', 'IP Pod / `CiliumIdentity` / L7 DNS+HTTP', 'Зупиняє неавторизовані між-Pod потоки мережі', 'Межа пакета/мережевого сокета'],
          ['Телеметрія потоків Hubble', 'Журнали L3/L4/L7 та вердикти відкидання', 'Відповідає, *який* Pod і яким правилом заблоковано', 'Пасивне спостереження через кільцевий буфер eBPF'],
          ['Tetragon `TracingPolicy`', 'Системні виклики, `process_exec`, `tcp_connect`, файли', 'Виявляє, *який бінарник/оболонка* відкрив сокет або прочитав секрет', 'Синхронний `Sigkill`/`Override` у ядрі до повернення виклику']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CPU вузла підскакує на 15%, а лічильник `tetragon_ringbuf_perf_event_errors` стрімко росте одразу після додавання нової `TracingPolicy`',
          causes: [
            'Політика `TracingPolicy` перехопила високочастотний системний виклик (`sys_enter_openat` чи `tcp_sendmsg`) без обмежувальних селекторів `matchArgs`/`matchBinaries`/`matchNamespaces` усередині програми eBPF.'
          ],
          resolution: [
            'Негайно видаліть або звузьте шумну політику (`kubectl delete tracingpolicy ...`), перенесіть фільтрувальні селектори суворо в `spec.kprobes[].selectors` і націлюйтеся на низькочастотні хуки (`security_file_open`, `tcp_connect`).'
          ]
        },
        {
          symptom: 'Додавання `action: Sigkill` у політику блокування оболонок переводить бойові Pod застосунків у `CrashLoopBackOff`',
          causes: [
            'Обгортка `ENTRYPOINT` образа контейнера чи `livenessProbe` Kubernetes легітимно викликає `/bin/sh -c ...`, а політика не пройшла період аудиту чи не містила виключення `matchBinaries`.'
          ],
          resolution: [
            'Негайно приберіть `Sigkill` (`kubectl apply` аудит-версії), дослідіть дерева батьківських процесів (`parent_exec_id`) через `tetra getevents` і або перейдіть на статичні distroless-бінарники, або виключіть штатні ініціалізаційні процеси.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Завдяки чому фільтрація всередині ядра у Cilium Tetragon утримує низькі витрати CPU порівняно з класичними userspace-агентами auditd?',
          a: 'Традиційні агенти переганяють величезні потоки сирих системних викликів через межу ядро/userspace для перевірки правил у просторі користувача — забиваючи буфери та CPU при інтенсивному I/O. Tetragon компілює предикати `matchNamespaces`, `matchArgs` і `matchBinaries` прямо в байткод eBPF у ядрі, відкидаючи нерелевантні виклики за наносекунди та передаючи події в userspace лише при реальних спрацюваннях.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому синхронне блокування в ядрі (`Sigkill` / LSM `Override`) принципово надійніше за асинхронне виявлення в просторі користувача?',
          a: 'Асинхронний демон у userspace читає сповіщення вже після того, як системний виклик ядра завершився — даючи зловмиснику мілісекунди на запуск процесу, читання JWT-токена чи надсилання першого пакета до приходу `kill -9`. Tetragon виконує `Sigkill` або `-EPERM` синхронно всередині хука eBPF *ще до того*, як ядро поверне дані чи запустить бінарник.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка безпекова сліпа зона лишається, якщо кластер суворо застосовує `CiliumNetworkPolicy` egress (`toFQDNs`) без рантайм-спостережуваності типу Tetragon?',
          a: 'Якщо застосунок усередині дозволеного Pod зазнав віддаленого виконання коду (RCE), атакуючий може запустити `/bin/sh` і скористатися *легітимно дозволеним* для цього Pod виходом на `TCP/443` або прочитати змонтовані токени ServiceAccount усередині контейнера. NetworkPolicy не відрізнить `payment-api` від інжектованого шелу в тому самому Pod; Tetragon викриває дерево процесів миттєво.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому нові правила `TracingPolicy` у Tetragon завжди мають пройти період витримки в режимі аудиту перед увімкненням `action: Sigkill`?',
          a: 'Чимало контейнерів штатно запускають `/bin/sh`, `curl` або читають `/etc` під час стартових хуків, проб здоров’я чи ротації логів сайдкарами. Негайне ввімкнення `Sigkill` без спостереження в `tetra getevents` по повному циклу деплоїв і проб покладе продуктивні Pod у `CrashLoopBackOff`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: спостереження за ланцюжком процес-сокет у Tetragon без порушення роботи навантажень',
        objectives: [
          'Зіставити події `process_exec` і `tcp_connect` для інтерактивної оболонки всередині Pod.',
          'Контролювати `tetragon_ringbuf_perf_event_errors` для підтвердження нульових втрат телеметрії.'
        ],
        steps: [
          'Встановіть Tetragon у тестовому кластері Kind/k3d (`helm install tetragon cilium/tetragon -n kube-system`) і перевірте готовність DaemonSet.',
          'Застосуйте `detect-rogue-connect-and-sa-token` `TracingPolicyNamespaced` лише в режимі аудиту (без `Sigkill`).',
          'Виконайте `kubectl exec` для запуску `/bin/sh` і `curl` на зовнішній адрес, спостерігайте корельований слід Pod/бінарника/сокета в `tetra getevents -o compact` та підтвердьте `0` помилок кільцевого буфера у `/metrics`.'
        ]
      }
    },
    {
      title: 'Bezpieczeństwo jądra runtime i obserwowalność gniazd z Cilium Tetragon Tracing Policies oraz alertami o niskim narzucie',
      designBrief: 'Wykrywaj i synchronicznie blokuj ucieczki z kontenerów, nieuprawnione powłoki, nieoczekiwane gniazda wychodzące tcp_connect i odczyty tokenów ServiceAccount wewnątrz jądra Linux przez Cilium Tetragon TracingPolicies przy minimalnym narzucie CPU.',
      overview: 'Polityki sieciowe (`NetworkPolicy` / `CiliumNetworkPolicy`) widzą pakiety dopiero po otwarciu gniazda przez proces — nie zauważą uruchomienia `/bin/sh` w kontenerze, odczytu `/var/run/secrets/kubernetes.io/serviceaccount/token` ani nadużycia uprawnienia jądra przed eksfiltracją danych przez dozwolony port HTTPS. **Cilium Tetragon** wpina sondy eBPF bezpośrednio w **kprobes**, **tracepoints**, **LSM hooks** oraz wywołania gniazd (`tcp_connect`) jądra Linux, zapewniając synchroniczne egzekwowanie w jądrze (`Sigkill` / `Override` `-EPERM`) i strumień JSON wzbogacony o kontekst Poda przy narzucie `< 1–2%`.',
      keyConcepts: [
        {
          term: 'Filtrowanie eBPF w jądrze vs agenci przestrzeni użytkownika',
          detail: 'Klasyczne potoki Falco/auditd przesyłają ogromne strumienie surowych wywołań systemowych do userspace na potrzeby dopasowania reguł — zużywając CPU i gubiąc zdarzenia przy skokach. Tetragon wykonuje filtry `matchNamespaces`, `matchArgs`, `matchBinaries` i `matchCapabilities` **wewnątrz samego programu eBPF w jądrze**, emitując zdarzenia do buforów pierścieniowych WYŁĄCZNIE po faktycznym trafieniu reguły.'
        },
        {
          term: 'Synchroniczne egzekwowanie w jądrze (`Sigkill` i `Override`)',
          detail: 'Asynchroniczne narzędzia userspace zabijają złośliwą powłokę *milisekundy po* tym, jak `curl` lub `cat /etc/shadow` zdążyły się wykonać! `action: Sigkill` lub LSM `Override` (`-EPERM`) w Tetragon działają **synchronicznie wewnątrz wywołania systemowego jądra** zanim niebezpieczny odczyt czy połączenie wróci do procesu — eliminując wyścigi.'
        },
        {
          term: 'Korelacja pochodzenia procesów i gniazd (`process_kprobe` + `tcp_connect`)',
          detail: 'Tetragon wiąże każde wychodzące `tcp_connect` lub otwarcie pliku z metadanymi Poda Kubernetes (`namespace`, `pod`, `container`, `image`) ORAZ pełnym drzewem procesów nadrzędnych Linux (`parent_exec_id`: np. `nginx -> /bin/sh -> curl 198.51.100.99:443`), natychmiast odróżniając legalną aplikację od powłoki odwrotnej RCE.'
        },
        {
          term: 'Strategia wdrożenia najpierw-audyt (`TracingPolicy` vs `TracingPolicyNamespaced`)',
          detail: 'Ogólnoklastrowa `TracingPolicy` działa w całym klastrze; `TracingPolicyNamespaced` deleguje reguły czysto do jednego namespace. Zawsze wdrażaj nowe polityki najpierw w **trybie obserwacji/audytu** (pomijając `Sigkill` / `Override`), aby potwierdzić brak fałszywych alarmów na legalnych initContainers czy sidecarach przed włączeniem blokowania.'
        }
      ],
      architectureDetails: [
        'Dobór punktów zaczepienia o niskim narzucie: nigdy nie podpinaj niefiltrowanego kprobe pod najgorętsze syscalle (`__x64_sys_read`, `vfs_write`, `sys_enter_openat`) bez ścisłych prefiksów `matchArgs` (np. `/etc/shadow`, `/var/run/secrets/kubernetes.io/serviceaccount/token`) i zawężenia `matchNamespaces`. Wybieraj celowane funkcje jądra (`tcp_connect`, `security_file_open`, `security_bprm_check`, `sys_execve`), gdzie częstość wywołań jest o rzędy wielkości mniejsza.',
        'Pomost między Hubble (sieć) a Tetragon (runtime hosta/gniazd): Hubble pokazuje, *który* IP Poda połączył się z `api.example.com:443`, podczas gdy Tetragon udowadnia, *który dokładnie binarium wewnątrz kontenera* (`java` vs uruchomiona powłoka `python3 -c ...`) zainicjował `tcp_connect` — zamykając ostatnią lukę przy eksfiltracji dozwolonymi portami TLS.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: wdrożenie `action: Sigkill` wprost na produkcję bez okresu obserwacji natychmiast zabije legalne skrypty gotowości, przeładowania Envoy albo haki `preStop` Helm wywołujące `/bin/sh` czy `curl`! Wymagaj jądra >= 5.8 z BTF (`/sys/kernel/btf/vmlinux`) (oraz włączonego BPF LSM w linii jądra `lsm=...,bpf` dla `Override` na hakach LSM). Nigdy nie uruchamiaj niefiltrowanych kprobe `openat`/`read` na obciążonych węzłach baz danych.',
        'Deterministyczny rollback: polityki Tetragon są czysto deklaratywnymi zasobami CRD Kubernetes (`TracingPolicy` / `TracingPolicyNamespaced`). Aby natychmiast zatrzymać fałszywe ubijanie procesów lub przepełnienie bufora pierścieniowego, wykonaj `kubectl delete tracingpolicy <policy-name>` (lub `kubectl delete tracingpolicynamespaced ... -n <ns>`), co błyskawicznie odpina sondę eBPF z jądra bez restartu jakichkolwiek Podów.'
      ],
      cliTitles: [
        'Tetragon TracingPolicy: wykrywanie podejrzanych gniazd i odczytów tokena SA (bezpieczny audyt)',
        'Filtrowanie zdarzeń Tetragon na żywo, kontrola strat ringbuf i alert PromQL'
      ],
      expected: 'Simulated evidence (offline lab model): wykonanie `curl https://198.51.100.99` z interaktywnego `kubectl exec` `/bin/sh` w `prod-payments` natychmiast generuje zdarzenie JSON `process_kprobe tcp_connect` pokazujące `binary: "/usr/bin/curl"`, `parent: "/bin/sh"`, `pod: "payment-api-..."` oraz cel `198.51.100.99:443`, podczas gdy normalny ruch `payment-api` generuje zero zdarzeń, a `tetragon_ringbuf_perf_event_errors` pozostaje `0`.',
      comparisonTable: {
        title: 'Warstwy obserwowalności bezpieczeństwa Kubernetes',
        headers: ['Warstwa', 'Główny sygnał', 'Rozwiązana luka widoczności', 'Moment egzekwowania'],
        rows: [
          ['`NetworkPolicy` / `CiliumNetworkPolicy`', 'IP Poda / `CiliumIdentity` / L7 DNS+HTTP', 'Zatrzymuje nieautoryzowane przepływy między Podami', 'Granica sieciowa pakietu/gniazda'],
          ['Telemetria przepływów Hubble', 'Logi przepływów L3/L4/L7 + werdykty odrzuceń', 'Odpowiada, *który* Pod i jaka reguła odrzuciła ruch', 'Pasywna obserwacja bufora pierścieniowego eBPF'],
          ['Tetragon `TracingPolicy`', 'Syscalle, `process_exec`, `tcp_connect`, pliki', 'Ujawnia, *który plik binarny/powłoka* otworzyła gniazdo lub odczytała sekret', 'Synchroniczne `Sigkill`/`Override` w jądrze przed powrotem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'CPU węzła rośnie o 15%, a licznik `tetragon_ringbuf_perf_event_errors` gwałtownie wzrasta zaraz po wdrożeniu nowej `TracingPolicy`',
          causes: [
            'Polityka `TracingPolicy` podpięła wysokoczęstotliwościowy syscall (`sys_enter_openat` lub `tcp_sendmsg`) bez zawężających selektorów `matchArgs`/`matchBinaries`/`matchNamespaces` wewnątrz programu eBPF.'
          ],
          resolution: [
            'Usuń lub zawęź głośną politykę natychmiast (`kubectl delete tracingpolicy ...`), przenieś selektory filtrujące ściśle do `spec.kprobes[].selectors` i celuj w rzadsze punkty (`security_file_open`, `tcp_connect`).'
          ]
        },
        {
          symptom: 'Dodanie `action: Sigkill` do polityki blokującej powłoki wprowadza produkcyjne Pody aplikacji w `CrashLoopBackOff`',
          causes: [
            'Skrypt `ENTRYPOINT` obrazu kontenera albo `livenessProbe` Kubernetes legalnie uruchamia `/bin/sh -c ...`, a polityka nie przeszła wygrzewania w trybie audytu ani nie miała wyjątku `matchBinaries`.'
          ],
          resolution: [
            'Natychmiast cofnij `Sigkill` (`kubectl apply` wersji tylko audytowej), sprawdź drzewa procesów (`parent_exec_id`) w `tetra getevents` i przejdź na obrazy distroless albo wyklucz znane procesy startowe.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób filtrowanie w jądrze w Cilium Tetragon utrzymuje niski narzut CPU w porównaniu z tradycyjnymi agentami userspace jak auditd?',
          a: 'Klasyczni agenci przesyłają ogromne strumienie surowych wywołań systemowych przez granicę jądro/userspace w celu oceny reguł w przestrzeni użytkownika — nasycając bufory i CPU przy dużym I/O. Tetragon kompiluje predykaty `matchNamespaces`, `matchArgs` i `matchBinaries` wprost do bajtkodu eBPF wewnątrz jądra, odrzucając niepasujące wywołania w nanosekundach i przekazując zdarzenia do userspace wyłącznie przy trafieniach.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego synchroniczne wymuszanie w jądrze (`Sigkill` / LSM `Override`) jest zasadniczo silniejsze niż asynchroniczne wykrywanie w userspace?',
          a: 'Asynchroniczny demon userspace odczytuje zdarzenie dopiero po zakończeniu wywołania systemowego w jądrze — dając napastnikowi milisekundy na uruchomienie procesu, odczyt tokena JWT lub wysłanie pierwszego pakietu przed nadejściem `kill -9`. Tetragon wykonuje `Sigkill` lub `-EPERM` synchronicznie wewnątrz haka eBPF *zanim* jądro zwróci dane lub uruchomi binarium.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka luka bezpieczeństwa pozostaje, jeśli klaster ściśle egzekwuje ruch wychodzący `CiliumNetworkPolicy` (`toFQDNs`) bez obserwowalności runtime takiej jak Tetragon?',
          a: 'Jeśli aplikacja wewnątrz dozwolonego Poda ulegnie zdalnemu wykonaniu kodu (RCE), atakujący może uruchomić `/bin/sh` i wykorzystać *legalnie dozwolone* wyjście Poda na `TCP/443` albo odczytać zamontowane tokeny ServiceAccount wewnątrz kontenera. NetworkPolicy nie odróżni `payment-api` od wstrzykniętej powłoki w tym samym Podzie; Tetragon wykrywa drzewo procesów natychmiast.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nowe reguły Tetragon `TracingPolicy` muszą zawsze przejść fazę wygrzewania audytowego zanim włączysz `action: Sigkill`?',
          a: 'Wiele kontenerów legalnie wywołuje `/bin/sh`, `curl` lub czyta pliki z `/etc` podczas haków startowych, sond zdrowia czy rotacji logów przez sidecary. Natychmiastowe włączenie `Sigkill` bez obserwacji `tetra getevents` w pełnym cyklu wdrożeń i sond wyśle produkcyjne Pody w `CrashLoopBackOff`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: obserwacja powiązań proces-gniazdo w Tetragon bez zakłócania obciążeń',
        objectives: [
          'Skorelować zdarzenia `process_exec` i `tcp_connect` dla interaktywnej powłoki wewnątrz Poda.',
          'Monitorować `tetragon_ringbuf_perf_event_errors` dla potwierdzenia zerowych strat telemetrii.'
        ],
        steps: [
          'Zainstaluj Tetragon w jednorazowym klastrze Kind/k3d (`helm install tetragon cilium/tetragon -n kube-system`) i sprawdź gotowość DaemonSet.',
          'Wdróż `detect-rogue-connect-and-sa-token` `TracingPolicyNamespaced` wyłącznie w trybie audytu (bez `Sigkill`).',
          'Wykonaj `kubectl exec`, aby uruchomić `/bin/sh` i `curl` pod zewnętrzny adres, obejrzyj skorelowany ślad Poda/binarium/gniazda w `tetra getevents -o compact` i potwierdź `0` błędów bufora pierścieniowego w `/metrics`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 17: cloud-native / k8s-multus-sriov-industrial-telco
  // =========================================================================
  regTopic(
    'cloud-native',
    'k8s-multus-sriov-industrial-telco',
    {
      title: 'Multus Meta-CNI: кілька інтерфейсів у Pod, прив’язка мережевих карт SR-IOV / DPDK та детерміновано низька затримка',
      designBrief: 'Підключайте ізольовані вторинні інтерфейси площини даних до Pod Kubernetes через Multus NetworkAttachmentDefinition, прив’язуйте апаратні SR-IOV VF до vfio-pci/DPDK для лінійної швидкості user-plane, не допускайте перехоплення шлюзу за замовчуванням на net1 і вирівнюйте NUMA + HugePages.',
      overview: 'Стандартний Kubernetes обмежує кожен Pod єдиним мережевим інтерфейсом `eth0` під керуванням одного CNI — цього достатньо для stateless-мікросервісів, але непридатно для телеком-навантажень 5G UPF, фінансових низьколатентних рушіїв і промислових OT-шлюзів, які потребують окремих фізичних VLAN або апаратного обходу ядра **SR-IOV / DPDK**. **Multus** виступає мета-CNI, керуючи додатковими інтерфейсами (`net1`, `net2`) через CRD `NetworkAttachmentDefinition`, а **SR-IOV Network Device Plugin** розбиває фізичні NIC на апаратні віртуальні функції (`vfio-pci` або ядерний `netdev`) разом із прив’язкою до NUMA та HugePages 1Gi.',
      keyConcepts: [
        {
          term: 'Multus Meta-CNI та `NetworkAttachmentDefinition` (NAD)',
          detail: 'Multus делегує `eth0` основному CNI Kubernetes (Cilium/Calico для Pod-to-Pod, CoreDNS, `ClusterIP` та проб здоров’я) і зчитує анотації Pod (`k8s.v1.cni.cncf.io/networks`) для виклику вторинних плагінів CNI (`sriov`, `macvlan`, `ipvlan`, `bridge`), створюючи `net1`, `net2` тощо.'
        },
        {
          term: 'Фізична функція SR-IOV (PF) -> Віртуальні функції (VF)',
          detail: 'SR-IOV виділяє апаратні PCIe-зрізи (VF) безпосередньо в Pod, минаючи Linux-міст хоста, пари `veth` та накладні витрати `iptables`/eBPF! `sriov-network-device-plugin` рекламує доступні VF (`intel.com/sriov_dpdk`) як розширені ресурси `resources.requests/limits` Pod у Kubernetes.'
        },
        {
          term: 'Прив’язка ядерного `netdevice` проти DPDK `vfio-pci`',
          detail: 'Прив’язка VF до ядерного драйвера (`iavf`/`mlx5_core`) створює швидкий стандартний інтерфейс Linux `net1` усередині `netns` Pod для звичайних сокетів. Прив’язка VF до **`vfio-pci`** повністю відв’язує драйвер ядра Linux, дозволяючи драйверу опитування в просторі користувача **DPDK** (`PMD`) напряму керувати кільцями DMA мережевої карти без жодних ядерних переривань!'
        },
        {
          term: 'Детерміновані апаратні інваріанти (IOMMU, NUMA і HugePages)',
          detail: 'DPDK/SR-IOV на лінійній швидкості деградує, якщо: (1) у BIOS/ядрі не ввімкнено IOMMU (`intel_iommu=on iommu=pt`), (2) kubelet не має `topologyManagerPolicy: single-numa-node` і `cpuManagerPolicy: static`, щоб закріплені CPU, `hugepages-1Gi` та PCIe-слот VF знаходилися на ОДНОМУ сокеті NUMA, і (3) IPAM вторинного `net1` перебиває маршрут за замовчуванням (`0.0.0.0/0`).'
        }
      ],
      architectureDetails: [
        'Запобігання перехопленню маршруту за замовчуванням вторинним інтерфейсом: коли Multus додає `net1` через `whereabouts` або `static` IPAM і в NAD вказано `gateway` (`0.0.0.0/0`), трафік до `ClusterIP` Kubernetes чи зовнішніх API може піти через `net1` замість `eth0` і впасти! Завжди пропускайте типовий шлюз у вторинних NAD і прописуйте виключно явні статичні `routes` для потрібної підмережі (напр. `10.190.0.0/16`) на `net1`.',
        'Наслідки обходу SR-IOV для MTU та безпеки: оскільки SR-IOV VF повністю обходять кореневий мережевий простір імен хоста, хостові `NetworkPolicy` / `CiliumNetworkPolicy` / `iptables` НЕ БАЧАТЬ і НЕ фільтрують трафік `net1` VF! Забезпечуйте тегування VLAN (`vlan: 250`, `spoofChk: on`, `trust: off`) прямо на апаратному рівні PF NIC (`ip link set pf0 vf 0 ...`) та зовнішніх периметрових фаєрволах.',
        'Передумови та попередження про операційний ризик: спроба розгорнути SR-IOV/DPDK без VT-d / AMD-Vi у BIOS і параметрів ядра `intel_iommu=on iommu=pt` зупиняє прив’язку `vfio-pci` або залишає Pod у статусі `Pending`; розміщення `cpu`/`hugepages` і PCIe-карти на різних вузлах NUMA Node 0 і Node 1 ріже пропускну здатність через міжсокетну шину UPI/xGMI та додає мікросекунди джиттера. Крім того, вимкнення `spoofChk: on` (коли всередині Pod не робиться бондинг/бриджинг) дозволяє скомпрометованим NFV-подам спуфити довільні VLAN або MAC прямо в магістральні транки ToR-комутаторів.',
        'Детермінований відкат: завжди тримайте основний CNI `eth0` (`Cilium`/`Calico`) суворо незалежним від вторинних плагінів Multus для керуючого трафіку Kubernetes. Щоб миттєво від’єднати або відкотити проблемний `NetworkAttachmentDefinition` чи `SriovNetworkNodePolicy`, видаліть анотацію `k8s.v1.cni.cncf.io/networks` із Deployment і перекотіть Pod, або виведіть вузол із роботи (`kubectl drain`) перед скиданням кількості VF (`sriov_numvfs=0`) чи переприв’язкою драйвера.'
      ],
      cliTitles: [
        'Multus SR-IOV NetworkAttachmentDefinition + специфікація DPDK Pod з NUMA/HugePages',
        'Політика вузла SR-IOV (vfio-pci DPDK) та діагностика апаратних VF'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl describe node worker-telco-01` показує `intel.com/sriov_dpdk: 8`; `upf-dataplane-01` чисто стартує на NUMA Node 0 зі змінною середовища `PCIDEVICE_INTEL_COM_SRIOV_DPDK` у контейнері DPDK, `eth0` зберігає типовий маршрут кластерного DNS/API, а `ip link show ens1f0` підтверджує апаратне `vlan 250, spoof checking on` на VF 0.',
      comparisonTable: {
        title: 'Порівняння інтерфейсів площини даних Pod у Kubernetes',
        headers: ['Площина даних', 'Проходження ядра', 'Чи діє Cilium/Calico NetworkPolicy?', 'Профіль затримки / пропускної здатності'],
        rows: [
          ['Основний CNI (`veth` + eBPF/BGP)', 'Повний `netns` Pod + стек eBPF/ядра хоста', 'Так (повна політика Kubernetes/Cilium)', 'Десятки мікросекунд; 10–40 Gbps'],
          ['Multus + SR-IOV (`netdevice`)', 'Міст хоста обійдено; ядерний TCP/IP у Pod', 'НІ (контроль через PF VLAN/ACL ToR!)', 'Низький джиттер; лінійні 25–100 Gbps'],
          ['Multus + SR-IOV (`vfio-pci` DPDK)', 'Нуль участі ядра (PMD у userspace)', 'НІ (чистий апаратний VF + DPDK-застосунок)', 'Субмікросекундна детермінована пересилка пакетів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pod із вторинним інтерфейсом Multus `net1` пінгує `10.190.250.0/24`, але втрачає зв’язок із CoreDNS, Kubernetes API (`10.96.0.1`) і `kubectl logs`',
          causes: [
            'Блок IPAM у `NetworkAttachmentDefinition` прописав типовий шлюз `gateway` (`0.0.0.0/0` default route) на `net1`, перебивши `eth0` як основний шлюз Pod!'
          ],
          resolution: [
            'Приберіть `0.0.0.0/0` `gateway` з IPAM `net1` і задайте виключно явні маршрути призначення (`routes: [{ dst: "10.190.0.0/16", gw: "10.190.250.1" }]`), щоб `eth0` залишався основним маршрутом кластера.'
          ]
        },
        {
          symptom: 'DPDK Pod зависає у стані `Pending` із подією `0/4 nodes available: Insufficient intel.com/sriov_dpdk` або `Topology Affinity Error`',
          causes: [
            'У BIOS/ядрі воркера бракувало `intel_iommu=on iommu=pt`, АБО `TopologyManager` (`single-numa-node`) заборонив запуск, оскільки вільні `4` Guaranteed CPU / `hugepages-1Gi` містилися на NUMA Node 1, а SR-IOV NIC сиділа на PCIe NUMA Node 0.'
          ],
          resolution: [
            'Перевірте прапорці IOMMU в `/proc/cmdline`, звірте `lscpu` + `/sys/class/net/<pf>/device/numa_node` та забезпечте вільні цілі CPU і `hugepages-1Gi` саме на вузлі NUMA мережевої карти.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому НІКОЛИ не можна покладатися на Kubernetes `NetworkPolicy` для захисту інтерфейсу SR-IOV VF, підключеного через Multus?',
          a: 'Апаратні віртуальні функції SR-IOV повністю обходять `veth`, міст, `iptables` і хуки `tc` eBPF ядра Linux хоста — передаючи пакети напряму між PCIe VF фізичної карти та Pod. Оскільки площина даних CNI хоста ніколи не бачить ці пакети, `NetworkPolicy` / `CiliumNetworkPolicy` не можуть фільтрувати `net1`; безпеку треба будувати через апаратну ізоляцію PF VLAN (`spoofchk: on`), сегментацію VRF на ToR-комутаторах і зовнішні фаєрволи.',
          difficulty: 'Principal'
        },
        {
          q: 'Що ламається всередині багатоінтерфейсного Pod, якщо вторинний Multus `NetworkAttachmentDefinition` додає шлюз за замовчуванням `0.0.0.0/0`, і як це виправити?',
          a: 'Другий маршрут за замовчуванням на `net1` здатен витіснити основний шлюз `eth0`, спрямовуючи трафік до `Service` / CoreDNS / зовнішніх API в ізольований VLAN площини даних без маршрутизації кластера. Виправляється видаленням поля `gateway` зі вторинного IPAM і додаванням лише точкових статичних `routes` для підмережі площини даних.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть архітектурну різницю між `deviceType: netdevice` і `deviceType: vfio-pci` в SR-IOV Pod Kubernetes.',
          a: 'За `netdevice` ядерний драйвер VF залишається прив’язаним і надає звичайний Linux-інтерфейс `net1` усередині Pod для стандартних `socket()` програм без переписування коду. За `vfio-pci` драйвер ядра відключається, щоб DPDK poll-mode driver у просторі користувача напряму працював з апаратними чергами NIC і DMA-буферами `hugepages-1Gi` — усуваючи контекстні перемикання ядра задля максимального PPS.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому SR-IOV/DPDK Pod вимагають `TopologyManager: single-numa-node` і Guaranteed QoS (цілі CPU із `requests == limits`)?',
          a: 'Якщо kubelet закріпить vCPU і HugePages 1Gi на NUMA Node 1, тоді як фізична PCIe-карта під’єднана до NUMA Node 0, кожен пакет перетинатиме міжпроцесорну шину (UPI/xGMI), різко знижуючи PPS і додаючи сплески хвостових затримок. Цілі Guaranteed CPU + `single-numa-node` вирівнюють CPU, пам’ять, HugePages і SR-IOV PCIe VF на одному сокеті.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит маршрутизації Multus і вирівнювання NUMA для SR-IOV',
        objectives: [
          'Перевірити, що вторинний `NetworkAttachmentDefinition` IPAM не перехоплює маршрут за замовчуванням `eth0`.',
          'Провести аудит вимог Guaranteed QoS + NUMA/IOMMU для Pod із `vfio-pci`.'
        ],
        steps: [
          'Огляньте JSON-конфіг CNI `sriov-upf-dataplane` і підтвердьте, що `routes` містить лише `10.190.0.0/16` (без `0.0.0.0/0`).',
          'Перевірте специфікацію Pod `upf-dataplane-01` на цілочисельний `cpu`, збіг `requests == limits` (Guaranteed QoS) і `hugepages-1Gi`.',
          'На Linux VM/вузлі звірте `/proc/cmdline` (`iommu=pt`) і прив’язку `/sys/class/net/*/device/numa_node`.'
        ]
      }
    },
    {
      title: 'Multus Meta-CNI wiele interfejsów w Podzie, wiązanie kart SR-IOV / DPDK i deterministycznie niskie opóźnienia',
      designBrief: 'Podpinaj odizolowane wtórne interfejsy płaszczyzny danych do Podów Kubernetes przez Multus NetworkAttachmentDefinition, wiąż sprzętowe funkcje SR-IOV VF do vfio-pci/DPDK dla liniowej szybkości user-plane, zapobiegaj przejęciu bramy domyślnej na net1 i wyrównuj NUMA + HugePages.',
      overview: 'Standardowy Kubernetes ogranicza każdego Poda do jednego interfejsu `eth0` zarządzanego przez pojedyncze CNI — wystarczającego dla bezstanowych mikroserwisów, lecz bezużytecznego dla telekomunikacyjnego 5G UPF, finansowych silników niskich opóźnień oraz przemysłowych bram OT wymagających oddzielnych fizycznych VLAN-ów lub sprzętowego ominięcia jądra **SR-IOV / DPDK**. **Multus** działa jako meta-CNI orkiestrujący dodatkowe interfejsy (`net1`, `net2`) przez zasoby `NetworkAttachmentDefinition`, podczas gdy **SR-IOV Network Device Plugin** dzieli fizyczne karty NIC na sprzętowe funkcje wirtualne (`vfio-pci` lub jądrowy `netdev`) sparowane z wyrównaniem NUMA i 1Gi HugePages.',
      keyConcepts: [
        {
          term: 'Multus Meta-CNI i `NetworkAttachmentDefinition` (NAD)',
          detail: 'Multus deleguje `eth0` do podstawowego CNI Kubernetes (Cilium/Calico obsługującego Pod-to-Pod, CoreDNS, `ClusterIP` i sondy zdrowia) oraz parsuje adnotacje Poda (`k8s.v1.cni.cncf.io/networks`), wywołując wtórne wtyczki CNI (`sriov`, `macvlan`, `ipvlan`, `bridge`) tworzące `net1`, `net2` itd.'
        },
        {
          term: 'Funkcja fizyczna SR-IOV (PF) -> Funkcje wirtualne (VF)',
          detail: 'SR-IOV wystawia sprzętowe wycinki PCIe (VF) bezpośrednio do Podów, omijając mostkowanie Linux na hoście, pary `veth` i narzut `iptables`/eBPF! `sriov-network-device-plugin` ogłasza przydzielalne VF (`intel.com/sriov_dpdk`) jako rozszerzone zasoby `resources.requests/limits` Poda w Kubernetes.'
        },
        {
          term: 'Wiązanie jądrowe `netdevice` vs DPDK `vfio-pci`',
          detail: 'Związanie VF ze sterownikiem jądra (`iavf`/`mlx5_core`) wystawia szybki standardowy interfejs Linux `net1` wewnątrz `netns` Poda dla zwykłych gniazd. Związanie VF z **`vfio-pci`** całkowicie odpina sterownik jądra Linux, pozwalając sterownikowi odpytującemu w przestrzeni użytkownika **DPDK** (`PMD`) sterować pierścieniami DMA karty NIC wprost przy zerowej liczbie przerwań jądra!'
        },
        {
          term: 'Deterministyczne niezmienniki sprzętowe (IOMMU, NUMA i HugePages)',
          detail: 'DPDK/SR-IOV z pełną prędkością łącza dławi się, jeśli: (1) w BIOS/jądrze nie włączono IOMMU (`intel_iommu=on iommu=pt`), (2) kubelet nie ustawił `topologyManagerPolicy: single-numa-node` oraz `cpuManagerPolicy: static`, aby przypięte CPU, `hugepages-1Gi` i karta PCIe VF leżały na TYM SAMYM gnieździe NUMA, oraz (3) IPAM wtórnego `net1` nadpisuje trasę domyślną (`0.0.0.0/0`).'
        }
      ],
      architectureDetails: [
        'Zapobieganie przejęciu trasy domyślnej przez wtórny interfejs: gdy Multus dodaje `net1` przez `whereabouts` lub `static` IPAM i NAD poda `gateway` (`0.0.0.0/0`), ruch do `ClusterIP` Kubernetes czy zewnętrznych API może wychodzić przez `net1` zamiast `eth0` i przepadać! Zawsze pomijaj bramę domyślną we wtórnych NAD i wstrzykuj WYŁĄCZNIE jawne statyczne `routes` dla podsieci danych (np. `10.190.0.0/16`) na `net1`.',
        'Konsekwencje ominięcia jądra przez SR-IOV dla MTU i bezpieczeństwa: ponieważ funkcje SR-IOV VF omijają główną przestrzeń nazw sieciowych hosta całkowicie, hostowe `NetworkPolicy` / `CiliumNetworkPolicy` / `iptables` NIE WIDZĄ ani nie filtrują ruchu `net1` VF! Wymuszaj znakowanie VLAN (`vlan: 250`, `spoofChk: on`, `trust: off`) bezpośrednio na sprzętowej warstwie przełącznika karty PF (`ip link set pf0 vf 0 ...`) i na zewnętrznych zaporach brzegowych.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: próba wdrożenia SR-IOV/DPDK bez VT-d / AMD-Vi w BIOS i parametrów jądra `intel_iommu=on iommu=pt` zatrzymuje wiązanie `vfio-pci` lub pozostawia Pody w `Pending`; rozdzielenie `cpu`/`hugepages` i gniazda PCIe karty NIC między NUMA Node 0 i Node 1 tnie przepustowość przez szynę międzysocketową UPI/xGMI i wprowadza mikrosekundy jittera. Dodatkowo wyłączenie `spoofChk: on` (gdy wewnątrz Poda nie robi się bondingu/mostkowania) pozwala przejętym Podom telco/NFV podszywać dowolne VLAN-y lub MAC-i prosto w trunki przełącznika ToR.',
        'Deterministyczny rollback: utrzymuj podstawowe CNI `eth0` (`Cilium`/`Calico`) ściśle niezależne od wtyczek wtórnych Multus dla ruchu kontrolnego Kubernetes. Aby natychmiast odłączyć lub cofnąć wadliwy `NetworkAttachmentDefinition` lub `SriovNetworkNodePolicy`, usuń adnotację `k8s.v1.cni.cncf.io/networks` z Deploymentu i przeładuj Pody albo zdrenuj węzeł (`kubectl drain`) przed wyzerowaniem liczby VF (`sriov_numvfs=0`) czy zmianą sterowników.'
      ],
      cliTitles: [
        'Multus SR-IOV NetworkAttachmentDefinition + specyfikacja Poda DPDK z NUMA/HugePages',
        'Polityka węzła SR-IOV (vfio-pci DPDK) i diagnostyka sprzętowych VF'
      ],
      expected: 'Simulated evidence (offline lab model): `kubectl describe node worker-telco-01` wykazuje `intel.com/sriov_dpdk: 8`; `upf-dataplane-01` uruchamia się czysto na NUMA Node 0 ze zmienną środowiskową `PCIDEVICE_INTEL_COM_SRIOV_DPDK` wstrzykniętą do kontenera DPDK, `eth0` zachowuje trasę domyślną DNS/API klastra, a `ip link show ens1f0` potwierdza sprzętowe `vlan 250, spoof checking on` na VF 0.',
      comparisonTable: {
        title: 'Porównanie interfejsów płaszczyzny danych Podów w Kubernetes',
        headers: ['Płaszczyzna danych', 'Przejście przez jądro', 'Czy działa Cilium/Calico NetworkPolicy?', 'Profil opóźnień / przepustowości'],
        rows: [
          ['Podstawowe CNI (`veth` + eBPF/BGP)', 'Pełny `netns` Poda + stos eBPF/jądra hosta', 'Tak (pełna polityka Kubernetes/Cilium)', 'Dziesiątki mikrosekund; 10–40 Gbps'],
          ['Multus + SR-IOV (`netdevice`)', 'Mostek hosta ominięty; jądrowy TCP/IP w Podzie', 'NIE (egzekwuj przez PF VLAN/ACL na ToR!)', 'Niski jitter; liniowe 25–100 Gbps'],
          ['Multus + SR-IOV (`vfio-pci` DPDK)', 'Zero udziału jądra (PMD w userspace)', 'NIE (czysty sprzętowy VF + aplikacja DPDK)', 'Submikrosekundowe deterministyczne przekazywanie pakietów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pod z wtórnym interfejsem Multus `net1` pinguje `10.190.250.0/24`, lecz traci łączność z CoreDNS, Kubernetes API (`10.96.0.1`) i `kubectl logs`',
          causes: [
            'Blok IPAM w `NetworkAttachmentDefinition` skonfigurował bramę (`0.0.0.0/0` default route) na `net1`, nadpisując `eth0` jako główną bramę domyślną Poda!'
          ],
          resolution: [
            'Usuń domyślną bramę `0.0.0.0/0` z IPAM `net1` i wskaż wyłącznie jawne prefiksy docelowe (`routes: [{ dst: "10.190.0.0/16", gw: "10.190.250.1" }]`), aby `eth0` pozostał trasą domyślną klastra.'
          ]
        },
        {
          symptom: 'Pod DPDK wisi w stanie `Pending` ze zdarzeniem `0/4 nodes available: Insufficient intel.com/sriov_dpdk` lub `Topology Affinity Error`',
          causes: [
            'W BIOS/jądrze węzła zabrakło `intel_iommu=on iommu=pt` ALBO `TopologyManager` (`single-numa-node`) odrzucił harmonogramowanie, gdyż wolne `4` Guaranteed CPU / `hugepages-1Gi` były na NUMA Node 1, a karta SR-IOV siedziała na PCIe NUMA Node 0.'
          ],
          resolution: [
            'Zweryfikuj flagi IOMMU w `/proc/cmdline`, sprawdź `lscpu` + `/sys/class/net/<pf>/device/numa_node` i zapewnij wolne całkowite CPU oraz `hugepages-1Gi` dokładnie na węźle NUMA karty sieciowej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego na Kubernetes `NetworkPolicy` NIGDY nie wolno polegać przy zabezpieczaniu interfejsu SR-IOV VF podpiętego przez Multus?',
          a: 'Sprzętowe funkcje wirtualne SR-IOV całkowicie omijają `veth`, mostek, `iptables` oraz haki `tc` eBPF jądra Linux hosta — przekazując pakiety prosto między PCIe VF karty NIC a Podem. Ponieważ płaszczyzna danych CNI hosta nigdy nie widzi tych pakietów, `NetworkPolicy` / `CiliumNetworkPolicy` nie potrafią filtrować `net1`; bezpieczeństwo należy egzekwować przez izolację VLAN na PF (`spoofchk: on`), segmentację VRF na przełącznikach ToR oraz zewnętrzne zapory.',
          difficulty: 'Principal'
        },
        {
          q: 'Co psuje się wewnątrz wielointerfejsowego Poda, gdy wtórny Multus `NetworkAttachmentDefinition` wstrzyknie bramę domyślną `0.0.0.0/0`, i jak temu zapobiec?',
          a: 'Druga trasa domyślna na `net1` może wyprzeć główną bramę `eth0`, kierując ruch do `Service` / CoreDNS / zewnętrznych API przez odizolowany VLAN danych, gdzie nie ma routingu klastra Kubernetes. Zapobiega się temu pomijając domyślne `gateway` we wtórnym IPAM i dodając wyłącznie celowane trasy statyczne `routes` dla podsieci płaszczyzny danych.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij architektoniczną różnicę między `deviceType: netdevice` a `deviceType: vfio-pci` w Podach SR-IOV Kubernetes.',
          a: 'W trybie `netdevice` jądrowy sterownik VF pozostaje przypięty, wystawiając wewnątrz Poda zwykły interfejs Linux `net1` dostępny dla standardowych aplikacji `socket()` bez zmian w kodzie. W trybie `vfio-pci` sterownik jądra zostaje odpięty, dzięki czemu sterownik DPDK PMD w przestrzeni użytkownika uzyskuje bezpośredni dostęp do kolejek NIC i buforów DMA `hugepages-1Gi` — eliminując przełączenia kontekstu jądra dla maksymalnego PPS.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Pody SR-IOV/DPDK wymagają `TopologyManager: single-numa-node` oraz Guaranteed QoS (całkowitych CPU przy `requests == limits`)?',
          a: 'Jeśli kubelet przypnie vCPU Poda i HugePages 1Gi na NUMA Node 1, podczas gdy fizyczna karta PCIe rezyduje na NUMA Node 0, każdy pakiet przechodzi przez magistralę międzysocketową (UPI/xGMI), drastycznie tnąc PPS i wywołując skoki opóźnień ogonowych. Całkowite Guaranteed CPU + `single-numa-node` wymuszają umieszczenie CPU, pamięci, HugePages i PCIe VF na jednym procesorze.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt routingu Multus i wyrównania NUMA dla SR-IOV',
        objectives: [
          'Potwierdzić, że wtórny IPAM `NetworkAttachmentDefinition` nie przejmuje trasy domyślnej `eth0`.',
          'Zweryfikować wymagania listy kontrolnej Guaranteed QoS + NUMA/IOMMU dla Podów `vfio-pci`.'
        ],
        steps: [
          'Przejrzyj konfigurację JSON CNI `sriov-upf-dataplane` i potwierdź, że `routes` zawiera wyłącznie `10.190.0.0/16` (bez `0.0.0.0/0`).',
          'Sprawdź specyfikację Poda `upf-dataplane-01` pod kątem całkowitego `cpu`, zgodności `requests == limits` (Guaranteed QoS) oraz `hugepages-1Gi`.',
          'Na węźle/VM Linux sprawdź flagi `/proc/cmdline` (`iommu=pt`) i mapowania `/sys/class/net/*/device/numa_node`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 18: cloud-native / sre-chaos-gamedays-capacity
  // =========================================================================
  regTopic(
    'cloud-native',
    'sre-chaos-gamedays-capacity',
    {
      title: 'Network Chaos GameDays: контрольована інжекція збоїв, плавне дренування з’єднань і моделювання хвостових затримок ємності',
      designBrief: 'Проводьте обмежені гіпотезо-орієнтовані Network Chaos GameDays з автоматичними тригерами переривання, усувайте 502 під час оновлень через плавне дренування preStop і підтримуйте запас ємності N-1 нижче 70% коліна насичення черг.',
      overview: 'Резервні канали, Pod PDB і BGP multipath не дають жодної реальної впевненості, доки їх не перевірено в контрольованих збоях. **Network Chaos GameDays** навмисно перевіряють гіпотези відмовостійкості через інжекцію дефектів (`tc netem` втрати/затримки, контрольоване відключення BGP/лінка) в межах жорсткого радіусу ураження та тригерів зупинки. Не менш важливо: SRE усувають власноруч створені збої `502` під час релізів через **плавне дренування з’єднань** (`preStop` + `GOAWAY`) і планують канали за теорією черг, щоб збій `N-1` не виштовхував завантаження за **70% коліно хвостових затримок**.',
      keyConcepts: [
        {
          term: 'Протокол гіпотезо-орієнтованого GameDay',
          detail: 'Кожен GameDay визначає: (1) **Гіпотезу сталого стану** («p99 API < 120ms і помилки < 0.05% під час 1% втрат у WAN або відмови 1 leaf»), (2) **Радіус ураження** (1 канарейковий namespace/стійка, у робочий час за присутності власників!), (3) **Жорстку умову зупинки** (вигорання Error Budget > 5% -> миттєвий відкат `trap`) і (4) **Беклог виправлень**.'
        },
        {
          term: 'Плавне дренування з’єднань (`preStop` + лаг розповсюдження EndpointSlice)',
          detail: 'Під час оновлення Pod або виведення бекенда з LB Kubernetes надсилає `SIGTERM` у Pod *паралельно* з оновленням `EndpointSlice` у `kube-proxy`/Envoy/хмарних LB! Без `lifecycle.preStop.exec` (`sleep 10–15`) застосунок закриває сокет миттєво, тоді як балансувальники ще 2–8 секунд шлють нові запити — породжуючи сплески `502 Bad Gateway` і TCP `RST`.'
        },
        {
          term: 'Коліно черг і нелінійне зростання хвостової затримки (математика `M/M/1`)',
          detail: 'У теорії черг (`W ≈ 1 / (1 - rho)`) затримка в черзі росте помірно при малому навантаженні (`20–50%`), а потім асимптотично вибухає після `70–80%` (`rho`): перехід із `50%` (`2x`) на `90%` (`10x`) множить джиттер і хвостові втрати, навіть коли середня утилізація ще «нижча за 100%».'
        },
        {
          term: 'Правило пікового запасу при збої N-1 / N-2',
          detail: 'Якщо два канали 10G працюють на `65%` середнього завантаження (`13 Gbps` сумарно) й один канал падає, вцілілий 10G-лінк отримує `100%` (`130%` навантаження -> катастрофічний tail-drop!). У двоплечій парі `N+1` пікове штатне завантаження на лінк МАЄ триматися `<= 35–40%` (`<= 70–80%` сумарно), щоб відмова `N-1` залишала вцілілий лінк нижче `70–80%` коліна черг.'
        }
      ],
      architectureDetails: [
        'Безпечне обмеження інжекції дефектів (`tc netem` / Chaos Mesh / Envoy Faults): ніколи не вішайте `tc netem` на фізичний NIC хоста (`eth0` спільного воркерного вузла) під час GameDay — це зламає kubelet, etcd і сторонні namespace! Обмежуйте `netem` виключно ізольованим `netns` канарейкового Pod (`nsenter`), тестовим veth або L7-заголовком Envoy/Cilium (`x-chaos-test: true`), ЗАВЖДИ під страховкою автоматичного таймера-запобіжника.',
        'Нюанси дренування HTTP/2 і gRPC: на відміну від HTTP/1.1 (`Connection: close`), постійні HTTP/2 та gRPC мультиплексують тисячі RPC через один довгоживучий TCP-сокет. Навіть коли балансувальник прибирає бекенд із пулу нових з’єднань, наявні мультиплексовані потоки лишаються прив’язаними, доки Pod після `SIGTERM` не надішле кадр HTTP/2 `GOAWAY`, перечекає `preStop` і чисто закриє сокети в межах `terminationGracePeriodSeconds`.',
        'Передумови та попередження про операційний ризик: ніколи не запускайте Chaos GameDay під час активного інциденту, заморозки змін або вже деградованої пари HA/резервування — і ніколи не влаштовуйте «сюрприз-хаос» у продакшені без попередження інженерів та перевіреного моніторингу! Підтвердьте базові метрики, синхронність NTP і `< 5-секундний` deadman-відкат (`trap cleanup EXIT INT TERM` або таймер `duration` Chaos Mesh) до першої інжекції збою.',
        'Детермінований відкат: кожен скрипт інжекції збоїв ПОВИНЕН мати максимальну тривалість (`timeout 120s`) та детермінований обробник `EXIT` (`tc qdisc del dev ... root`), щоб обрив SSH-сесії не залишив синтетичну втрату пакетів на інтерфейсі. При проблемах дренування під час деплою негайно призупиніть реліз (`kubectl rollout pause`) і виконайте `kubectl rollout undo` для відновлення здорових ендпоїнтів.'
      ],
      cliTitles: [
        'Захищений таймером-запобіжником скрипт інжекції збою Network Chaos (tc netem в ізольованому netns)',
        'Плавне дренування без 502 (Kubernetes Deployment) + калькулятор запасу ємності N-1 (Python)'
      ],
      expected: 'Simulated evidence (offline lab model): `nsenter ... tc qdisc replace dev eth0 root netem ...` інжектує `40ms` джиттерної затримки + `1.5%` втрат виключно в цільовому канарейковому `netns` Pod і відновлює чистий форвардинг на виході через `trap cleanup`; функція Python `mm1_amplification()` показує, що `8.0G` на `2x10G` працює при `40%` (`1.7x`) у нормі та `80%` (`5.0x`) за `N-1`, тоді як `13.0G` (`65%` у нормі) вибухає до `130%` (`inf` втрат пакетів) при втраті одного лінка.',
      comparisonTable: {
        title: 'Запас ємності та поведінка при відмові N-1 (резервна пара 2x10G)',
        headers: ['Сумарний піковий трафік', 'Штатне навантаження на лінк', 'Навантаження вцілілого лінка (N-1)', 'Коефіцієнт затримки черг M/M/1', 'Вердикт SRE'],
        rows: [
          ['6.0 Gbps', '30%', '60%', '2.5x', 'Здоровий — достатній запас під мікросплески'],
          ['7.5 Gbps', '37.5%', '75%', '4.0x', 'Поріг попередження — плануйте розширення каналу'],
          ['9.0 Gbps', '45%', '90%', '10.0x', 'Критично — деградація tail latency та обриви VoIP/TCP при failover'],
          ['13.0 Gbps', '65%', '130% (Перевантаження)', 'Нескінченність (tail drop)', 'Зламана HA — пара відмовляє при втраті єдиного лінка!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Хвильові оновлення Kubernetes викликають короткі сплески HTTP `502 Bad Gateway` і `Connection reset by peer` попри здорові проби готовності',
          causes: [
            'Контейнер отримав `SIGTERM` і завершився за 50 мс, тоді як `kube-proxy`, Envoy або хмарним LoadBalancer знадобилося 3–8 секунд на розповсюдження видалення `EndpointSlice` по вузлах.'
          ],
          resolution: [
            'Додайте `lifecycle.preStop.exec` `sleep 10`–`15` (переконавшись, що `terminationGracePeriodSeconds` > `preStop` + найдовший поточний запит) та надсилайте HTTP/2 `GOAWAY` під час плавного завершення.'
          ]
        },
        {
          symptom: 'Двоплечий WAN-канал 2x10G на 5-хвилинних графіках PRTG/Grafana ніколи не перевищував 65%, проте кожен обрив оптики спричиняє масові таймаути застосунків',
          causes: [
            'Завантаження двох каналів 10G по 65% означає 13 Gbps сукупного трафіку — що перевищує фізичну межу в 10 Gbps одного вцілілого каналу при відмові `N-1`!'
          ],
          resolution: [
            'Обмежуйте пороги тривоги за утилізацією резервних пар на рівні `<= 40%` на канал (`N-1 <= 80%`), розширюйте пропускну здатність до досягнення `40%` і перевіряйте запас під навантаженням під час GameDays.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому планові деплої в Kubernetes скидають активні запити користувачів із `502 Bad Gateway`, навіть коли readiness probes зелені, і як `preStop` це лікує?',
          a: 'Завершення Pod запускає `SIGTERM` контейнеру й вилучення з `EndpointSlice` асинхронно паралельно. Оскільки `kube-proxy`/Envoy/хмарні LB витрачають кілька секунд на оновлення ендпоїнтів по всіх вузлах, нові запити ще надходять на IP Pod, коли застосунок уже закрив сокет. Хук `preStop: sleep 12` тримає порт відкритим для доробки вхідних запитів, поки балансувальники завершать дренування до старту `SIGTERM`.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, чому резервна WAN-пара `2 x 10 Gbps`, завантажена на `55%` у штатному режимі, порушує стандарти ємності SRE.',
          a: '`55%` на `2 x 10G` — це `11 Gbps` загального трафіку. При відмові одного лінка (`N-1`) усі `11 Gbps` падають на єдиний вцілілий канал `10 Gbps` (`110%` навантаження), викликаючи масивний bufferbloat і відкидання пакетів! Навіть на `45%` (`9 Gbps`) навантаження вцілілого сягає `90%`, підіймаючи затримку черги `M/M/1` у `10x` разів. Тригер апгрейду слід ставити близько `35–40%` штатної утилізації (`70–80%` `N-1`).',
          difficulty: 'Principal'
        },
        {
          q: 'Які запобіжники відрізняють професійний Network Chaos GameDay від безвідповідального ламання продакшену?',
          a: 'GameDay починається з письмової Steady-State Hypothesis і чітких критеріїв зупинки за SLO, обмежує радіус ураження ізольованим канарейковим фрагментом у штатні години, заздалегідь перевіряє 100% здоров’я резервування/бекапів, використовує жорсткі авто-таймери відновлення (`trap` / обмеження тривалості), що знімають дефект за секунди, та оформлює системні дії за підсумками.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому усереднена утилізація смуги інтерфейсу маскує мікросплески втрат і деградацію хвостових затримок?',
          a: 'Лічильники SNMP/телеметрії, усереднені за 1–5 хвилин, розмазують мілісекундні піки (`100ms` 10G-затору всередині 1-хвилинного інтервалу ледь помітні) та не показують нелінійного вибуху черг після `70–80%` насичення. Завжди відстежуйте вихідні скидання черг (`out-discards`), суб-10-секундну телеметрію і `p99` затримок застосунків разом із математикою `N-1`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: обчислення запасу M/M/1 при failover і перевірка інжекції збоїв із таймером-запобіжником',
        objectives: [
          'Змоделювати посилення затримок при відмові лінка `N-1` у Python.',
          'Перевірити часові бюджети дренування `preStop` відносно `terminationGracePeriodSeconds`.'
        ],
        steps: [
          'Запустіть скрипт `mm1_amplification()` у Python для навантажень від `2.0 Gbps` до `12.0 Gbps` на парі `2x10G` і зафіксуйте перехід порогів `70%`/`80%`/`90%`.',
          'Протестуйте скрипт `tc netem` із `trap` усередині локального тестового контейнера чи мережевого простору імен (`ip netns add chaos-lab`) та переконайтеся, що `SIGINT` (`Ctrl+C`) миттєво видаляє дисципліну `netem`.'
        ]
      }
    },
    {
      title: 'Network Chaos GameDays: kontrolowane wstrzykiwanie awarii, płynne drenowanie połączeń i modelowanie pojemności opóźnień ogonowych',
      designBrief: 'Prowadź ograniczone, oparte na hipotezach Network Chaos GameDays z automatycznymi wyzwalaczami przerwania, eliminuj błędy 502 podczas wdrożeń przez płynne drenowanie preStop i pilnuj marginesu N-1 poniżej 70% kolana nasycenia kolejek.',
      overview: 'Nadmiarowe łącza, Pod PDB i BGP multipath nie dają realnej pewności, dopóki nie zostaną przetestowane w kontrolowanych warunkach awarii. **Network Chaos GameDays** celowo weryfikują założenia odporności przez kontrolowane wstrzykiwanie błędów (`tc netem` straty/opóźnienia, planowane wyłączenia BGP/łączy) w ścisłym promieniu rażenia i z automatycznymi bezpiecznikami. Równie ważne: SRE eliminują błędy `502` podczas wdrożeń poprzez **płynne drenowanie połączeń** (`preStop` + `GOAWAY`) i wymiarują łącza teorią kolejek tak, aby awaria `N-1` nie przekroczyła **70% kolana opóźnień ogonowych**.',
      keyConcepts: [
        {
          term: 'Protokół GameDay oparty na hipotezie',
          detail: 'Każdy GameDay definiuje: (1) **Hipotezę stanu ustalonego** („p99 API < 120ms i błędy < 0.05% przy 1% strat WAN lub awarii 1 leafa”), (2) **Promień rażenia** (1 kanarkowy namespace/szafa, w godzinach pracy przy obecności właścicieli!), (3) **Twardy warunek przerwania** (spalanie Error Budget > 5% -> natychmiastowe cofnięcie przez `trap`) oraz (4) **Backlog usprawnień**.'
        },
        {
          term: 'Płynne drenowanie połączeń (`preStop` + opóźnienie propagacji EndpointSlice)',
          detail: 'Podczas aktualizacji Poda lub wycofywania z LB Kubernetes wysyła `SIGTERM` do Poda *równolegle* z aktualizacją `EndpointSlice` w `kube-proxy`/Envoy/chmurowych LB! Bez `lifecycle.preStop.exec` (`sleep 10–15`) aplikacja natychmiast zamyka gniazdo nasłuchu, podczas gdy balansery jeszcze przez 2–8 sekund kierują tam nowe żądania — wywołując fale `502 Bad Gateway` i TCP `RST`.'
        },
        {
          term: 'Kolano kolejkowania i nieliniowe wzmocnienie opóźnień ogonowych (matematyka `M/M/1`)',
          detail: 'W teorii kolejek (`W ≈ 1 / (1 - rho)`) opóźnienie kolejki rośnie łagodnie przy niskim obciążeniu (`20–50%`), po czym eksploduje asymptotycznie powyżej `70–80%` (`rho`): przejście z `50%` (`2x`) na `90%` (`10x`) drastycznie pomnaża jitter i odrzucenia ogonowe, mimo że średnie pasmo nadal wygląda na „poniżej 100%”.'
        },
        {
          term: 'Reguła szczytowego zapasu na awarię N-1 / N-2',
          detail: 'Jeśli dwa łącza 10G pracują na `65%` średniego obciążenia (`13 Gbps` łącznie) i jedno z nich padnie, ocalałe łącze 10G dostaje `100%` (`130%` zapotrzebowania -> katastrofalny tail-drop!). W parze `N+1` szczytowe obciążenie robocze na łącze MUSI mieścić się `<= 35–40%` (`<= 70–80%` łącznie), aby utrata `N-1` utrzymała ocalałe łącze poniżej `70–80%` kolana kolejek.'
        }
      ],
      architectureDetails: [
        'Bezpieczne ograniczanie wstrzykiwania usterek (`tc netem` / Chaos Mesh / Envoy Faults): nigdy nie nakładaj `tc netem` na fizyczną kartę NIC hosta (`eth0` współdzielonego węzła roboczego) podczas GameDay — zepsujesz kubelet, etcd i sąsiednie namespace’y! Ograniczaj `netem` wyłącznie do odizolowanego `netns` kanarkowego Poda (`nsenter`), dedykowanego veth lub nagłówka L7 Envoy/Cilium (`x-chaos-test: true`), ZAWSZE pod ochroną automatycznego timera sprzątającego.',
        'Niuanse drenowania HTTP/2 i gRPC: w odróżnieniu od HTTP/1.1 (`Connection: close`), trwałe połączenia HTTP/2 i gRPC multipleksują tysiące RPC na jednym długowiecznym gnieździe TCP. Nawet po zdjęciu backendu z puli nowych połączeń istniejące strumienie pozostają przypięte, dopóki Pod po `SIGTERM` nie wyśle ramki HTTP/2 `GOAWAY`, nie odczeka `preStop` i czysto nie zamknie gniazd w granicach `terminationGracePeriodSeconds`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie uruchamiaj Chaos GameDay podczas aktywnego incydentu, zamrożenia zmian ani przy już zdegradowanej parze HA/nadmiarowości — i nigdy nie rób niezapowiedzianego „chaosu z zaskoczenia” na produkcji bez uprzedzenia dyżurnych oraz zweryfikowanego monitoringu! Potwierdź metryki bazowe, zegary NTP i `< 5-sekundowy` mechanizm deadman-rollback (`trap cleanup EXIT INT TERM` lub `duration` w Chaos Mesh) przed pierwszą usterką.',
        'Deterministyczny rollback: każdy skrypt wstrzykujący awarie MUSI posiadać twardy limit czasu (`timeout 120s`) oraz deterministyczną pułapkę `EXIT` (`tc qdisc del dev ... root`), aby zerwanie sesji SSH nie zostawiło sztucznej straty pakietów na interfejsie. Przy kłopotach z drenowaniem w trakcie wdrożenia natychmiast wstrzymaj rollout (`kubectl rollout pause`) i wykonaj `kubectl rollout undo`, przywracając zdrowe endpointy.'
      ],
      cliTitles: [
        'Zabezpieczony wyłącznikiem skrypt wstrzykiwania usterek Network Chaos (tc netem w izolowanym netns)',
        'Płynne drenowanie bez 502 (Kubernetes Deployment) + kalkulator zapasu pojemności N-1 (Python)'
      ],
      expected: 'Simulated evidence (offline lab model): `nsenter ... tc qdisc replace dev eth0 root netem ...` wstrzykuje `40ms` opóźnienia z jitterem + `1.5%` strat wyłącznie wewnątrz docelowego kanarkowego `netns` Poda i przywraca czyste przekazywanie przy wyjściu przez `trap cleanup`; skrypt Python `mm1_amplification()` pokazuje, że `8.0G` na `2x10G` działa przy `40%` (`1.7x`) normalnie i `80%` (`5.0x`) przy `N-1`, podczas gdy `13.0G` (`65%` normalnie) wystrzeliwuje do `130%` (`inf` strat pakietów) po awarii pojedynczego łącza.',
      comparisonTable: {
        title: 'Margines pojemności vs zachowanie przy awarii N-1 (para 2x10G)',
        headers: ['Łączny ruch szczytowy', 'Normalne obciążenie na łącze', 'Obciążenie ocalałego łącza (N-1)', 'Mnożnik opóźnienia kolejki M/M/1', 'Werdykt SRE'],
        rows: [
          ['6.0 Gbps', '30%', '60%', '2.5x', 'Zdrowo — komfortowy zapas na mikrowybuchy'],
          ['7.5 Gbps', '37.5%', '75%', '4.0x', 'Próg ostrzegawczy — zaplanuj rozbudowę łącza'],
          ['9.0 Gbps', '45%', '90%', '10.0x', 'Krytycznie — skok opóźnień ogonowych i zrywanie VoIP/TCP przy failoverze'],
          ['13.0 Gbps', '65%', '130% (Przeciążenie)', 'Nieskończoność (tail drop)', 'Zepsute HA — para pada przy utracie jednego łącza!']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kroczące wdrożenia Kubernetes generują krótkie serie HTTP `502 Bad Gateway` i `Connection reset by peer` mimo zdrowych sond gotowości',
          causes: [
            'Kontener otrzymał `SIGTERM` i zakończył działanie w 50 ms, podczas gdy `kube-proxy`, Envoy lub zewnętrzne LoadBalancery potrzebowały 3–8 sekund na rozpropagowanie usunięcia `EndpointSlice` po węzłach.'
          ],
          resolution: [
            'Dodaj hak `lifecycle.preStop.exec` `sleep 10`–`15` (pilnując, aby `terminationGracePeriodSeconds` > `preStop` + najdłuższe obsługiwane żądanie) oraz wysyłaj ramkę HTTP/2 `GOAWAY` przy zamykaniu.'
          ]
        },
        {
          symptom: 'Dwuramienne łącze WAN 2x10G na wykresach 5-minutowych PRTG/Grafana nigdy nie przekraczało 65%, ale każde przerwanie światłowodu wywołuje poważne timeouty aplikacji',
          causes: [
            'Obciążenie dwóch łączy 10G po 65% daje 13 Gbps łącznego ruchu — co przekracza fizyczny limit 10 Gbps jedynego ocalałego łącza podczas awarii `N-1`!'
          ],
          resolution: [
            'Ustaw alerty pojemnościowe dla par redundantnych na `<= 40%` na łącze (`N-1 <= 80%`), rozbudowuj łącza zanim osiągną `40%` i sprawdzaj zachowanie pod obciążeniem podczas GameDays.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego kroczące aktualizacje Kubernetes zrywają aktywne żądania błędem `502 Bad Gateway` nawet przy zielonych sondach gotowości i jak `preStop` to naprawia?',
          a: 'Terminacja Poda wysyła `SIGTERM` do kontenera i usuwa wpis z `EndpointSlice` równolegle asynchronicznie. Ponieważ `kube-proxy`/Envoy/chmurowe LB potrzebują kilku sekund na aktualizację endpointów na wszystkich węzłach, nowe żądania nadal trafiają na IP Poda po zamknięciu gniazda przez aplikację. `preStop: sleep 12` utrzymuje port otwarty na spóźnione połączenia, aż balansery dokończą drenowanie przed startem `SIGTERM`.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, dlaczego redundantna para łączy WAN `2 x 10 Gbps` pracująca przy `55%` normalnego obciążenia nie spełnia standardów pojemności SRE.',
          a: '`55%` na `2 x 10G` to `11 Gbps` łącznego ruchu. Gdy jedno łącze zawiedzie (`N-1`), całe `11 Gbps` spada na pojedyncze ocalałe łącze `10 Gbps` (`110%` obciążenia), wywołując gwałtowny bufferbloat i zrzuty pakietów! Nawet przy `45%` (`9 Gbps`) ocalałe łącze dochodzi do `90%`, wydłużając opóźnienie kolejki `M/M/1` aż `10x`. Rozbudowę wyzwalaj przy `35–40%` normalnego obciążenia (`70–80%` `N-1`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie zabezpieczenia odróżniają profesjonalny Network Chaos GameDay od nieodpowiedzialnego psucia produkcji?',
          a: 'GameDay zaczyna się od spisanej Steady-State Hypothesis i jasnych kryteriów przerwania SLO, ogranicza promień rażenia do izolowanego wycinka kanarkowego w godzinach pracy zespołu, sprawdza wcześniej 100% sprawność kopii/nadmiarowości, stosuje twarde automaty deadman (`trap` / limity czasu) cofające usterkę w sekundach oraz zamyka się listą usprawnień systemowych.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego uśrednione wykorzystanie pasma interfejsu ukrywa mikrowybuchy strat pakietów i degradację opóźnień ogonowych?',
          a: 'Liczniki SNMP/telemetrii uśrednione za 1–5 minut spłaszczają milisekundowe piki (`100ms` zatoru 10G w 1-minutowym oknie wygląda niegroźnie) i nie oddają nieliniowej eksplozji kolejek powyżej `70–80%` wysycenia. Zawsze monitoruj odrzucenia kolejek wyjściowych (`out-discards`), telemetrię poniżej 10 s i `p99` opóźnień aplikacji obok matematyki `N-1`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: pomiar zapasu M/M/1 przy failoverze i weryfikacja wstrzykiwania usterek z pułapką deadman',
        objectives: [
          'Zamodelować wzmocnienie opóźnień przy awarii łącza `N-1` w Pythonie.',
          'Zweryfikować czasy drenowania `preStop` względem `terminationGracePeriodSeconds`.'
        ],
        steps: [
          'Uruchom skrypt `mm1_amplification()` w Pythonie dla obciążeń od `2.0 Gbps` do `12.0 Gbps` na parze `2x10G` i zapisz progi `70%`/`80%`/`90%`.',
          'Przetestuj skrypt `tc netem` z `trap` wewnątrz jednorazowego lokalnego kontenera lub przestrzeni sieciowej (`ip netns add chaos-lab`) i potwierdź, że `SIGINT` (`Ctrl+C`) natychmiast usuwa dyscyplinę `netem`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 19: core-engineering / core-arch-campus-campus2dc
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-arch-campus-campus2dc',
    {
      title: 'Сучасна архітектура Campus проти Data Center: L3 Routed Access проти EVPN Campus, домени відмови та фізична диверсифікація Dual-Core',
      designBrief: 'Порівнюйте вимоги кампусних користувачів/IoT/PoE із фабриками Data Center Clos, ізолюйте широкомовні домени відмов через L3 Routed Access або оверлеї EVPN Campus і гарантуйте фізичну та площинну незалежність двох ядер.',
      overview: 'Сліпе перенесення фабрики Spine-Leaf із Data Center на кампус — або розтягування кампусних L2 VLAN крізь серверні стійки ДЦ — створює крихкі домени відмов і операційний борг. Тоді як Data Center оптимізує схід-захід серверний трафік, ECMP та детерміновану мікросегментацію, Campus обслуговує тисячі портів PoE/Wi-Fi/802.1X, динамічну сегментацію IoT/OT і північ-південь вихід у WAN/хмару. Головні архітектори свідомо обирають між **L3 Routed Access**, **EVPN-VXLAN Campus** та класичним **Collapsed/Three-Tier MLAG**, забезпечуючи справжню фізичну та керуючу різноманітність подвійного ядра.',
      keyConcepts: [
        {
          term: 'Асиметрія трафіку й функцій Campus проти Data Center',
          detail: 'Фабрики Data Center ставлять у пріоритет 25G/100G/400G двоплече підключення серверів, симетрію буферів, RoCEv2/ECN без втрат та масштабування Clos. Кампуси акцентують на бюджетах PoE+/UPOE, 802.1X/MACsec/профілюванні NAC, термінації тунелів Wi-Fi, мультикасті (mDNS/AirGroup) та стримуванні петель користувачів.'
        },
        {
          term: 'L3 Routed Access (OSPF/BGP до поверхової шафи IDF)',
          detail: 'Замикання Layer 2 суворо всередині кожного стеку комутаторів IDF і побудова маршрутизованих `/30`/`/31` ECMP-апланків (OSPF + BFD) до подвійного ядра повністю прибирає Spanning Tree між поверхами — локалізуючи широкомовні шторми, ARP-флуди й TCN в одній шафі та забезпечуючи субсекундну конвергенцію ECMP.'
        },
        {
          term: 'Кампусна фабрика EVPN-VXLAN (Macro/Micro VRF + Anycast Gateway)',
          detail: 'Коли кампусному IoT/BMS/роумінгу потрібно розтягувати логічний VLAN/підмережу між будівлями БЕЗ ризиків Spanning Tree, EVPN-VXLAN прокладає VTEP до кожної шафи поверх L3-підкладу, дає **Anycast Gateway** на кожному комутаторі доступу, придушує ARP-шторми (`Type-2` proxy-ARP) і чітко розділяє VRF/SGT.'
        },
        {
          term: 'Справжня фізична та контрольна диверсифікація Dual-Core',
          detail: 'Два ядрових комутатори в одній стійці на одному PDU ДБЖ і через один оптичний стояк мають спільні точки відмови! Справжня різноманітність вимагає окремих приміщень MDF/BDF або протипожежних зон, незалежних вводів живлення A/B, рознесених кабельних трас і зваженого вибору між **спільною площиною керування** (ризик багу/split-brain у SVL/VSX) і **незалежними L3-ядрами** (BGP/OSPF + ECMP).'
        }
      ],
      architectureDetails: [
        'Вибір між L3 Routed Access, EVPN Campus і спадковим L2 Access: обирайте **L3 Routed Access** для нових чи оновлюваних корпоративних офісів, де кожен поверх/шафа має власну IP-підмережу (нуль складності оверлеїв, мінімум ліцензій і тривіальний траблшутинг). Обирайте **EVPN Campus** (Cisco SD-Access або відкритий BGP-EVPN на Catalyst/AOS-CX/Junos), коли застарілий OT/IoT або роумінг між будівлями вимагає мобільності адрес і динамічної VRF-сегментації без STP.',
        'Межа з’єднання Campus-до-Data-Center: НІКОЛИ не розтягуйте кампусний домен Spanning Tree або площину EVPN Type-2/VXLAN безпосередньо у Leaf-Spine фабрику Data Center! Завжди ставте явну **межу Layer 3 Border / VRF-Lite / Firewall Peering** між Campus Core і Data Center Border Leafs, щоб широкомовний шторм користувачів чи збій NAC не торкнувся бойових серверів.',
        'Передумови та попередження про операційний ризик: перед переведенням спадкового кампусу з L2-транками на L3 Routed Access перевірте старі принтери, контролери BMS/HVAC і системи сповіщення, які очікують спільної L2-підмережі між будівлями — без планування ретрансляторів чи переадресації їхнє L2-виявлення зламається. Також пам’ятайте, що віртуальні технології об’єднаного шасі (StackWise Virtual / VSX / MLAG) спрощують L2 у ядрі, проте створюють спільний ризик багів ПЗ й оновлень порівняно з повністю незалежними L3-ядрами.',
        'Детермінований відкат: виконуйте перехід на маршрутизований доступ пошафово (IDF за IDF), запускаючи паралельний маршрутизований апланк-VLAN поруч з чинними L2-транками (підтвердивши `show ip ospf neighbor` / `bfd` до прибирання L2 VLAN із trunk allowed-lists). Зберігайте попередні конфіги SVI/транків на flash, щоб повернення списків транків і `shutdown` нового P2P-інтерфейсу повернули L2-форвардинг за 60 секунд.'
      ],
      cliTitles: [
        'Шаблон L3 Routed Access шафи -> Dual-Core ECMP (IOS-XE / AOS-CX)',
        'Аудит межі Campus-до-DC та незалежності доменів відмов Dual-Core'
      ],
      expected: 'Simulated evidence (offline architecture model): комутатор доступу IDF встановлює два лінки `FULL` OSPF + `Up` BFD (`300ms` dead) `/31` ECMP до Core-A і Core-B; `show spanning-tree summary` підтверджує нульове розтікання домену STP між шафами; висмикування оптики Riser-1 переводить 100% трафіку VLAN 110 на Core-B менш ніж за `300ms` без реконвергенції STP.',
      comparisonTable: {
        title: 'Порівняння моделей рівня доступу Campus',
        headers: ['Модель', 'Межа Spanning Tree', 'Мобільність схід-захід / розтягнення VRF', 'Складність та локалізація відмов'],
        rows: [
          ['Спадковий L2 Access + Collapsed MLAG Core', 'Охоплює доступ-ядро (великий радіус ураження)', 'Просте розтягнення VLAN (крихке)', 'Простий старт; високий ризик TCN/петель між поверхами'],
          ['L3 Routed Access (OSPF/BGP ECMP)', 'Суворо замкнений усередині однієї шафи IDF', 'Немає (потрібні локальні підмережі на шафу)', 'Простий, надстійкий, субсекундна конвергенція ECMP'],
          ['EVPN-VXLAN Campus Fabric', 'Нуль міжшафового STP (маршрутизований underlay)', 'Безшовний Anycast GW + макросегментація VRF', 'Вища складність експлуатації, вимоги до ASIC/NAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Єдиний настільний міні-комутатор, підключений на 2-му поверсі, кладе VoIP і Wi-Fi одразу в трьох окремих будівлях',
          causes: [
            'Кампус використовує спадкові L2-транкові апланки, розтягуючи VLAN між будівлями (`VTP`/`trunk all`), через що широкомовний шторм і STP TCN розносяться через ядро.'
          ],
          resolution: [
            'Негайно увімкніть `bpduguard` + `storm-control` на всіх портах доступу; стратегічно мігруйте шафи IDF на L3 Routed Access або EVPN Campus і виріжте розтягнуті L2 VLAN із міжбудівельних лінків.'
          ]
        },
        {
          symptom: 'Подвійне ядро кампусу (`Core-A` і `Core-B`) падає одночасно під час планового обслуговування батарей ДБЖ',
          causes: [
            'Обидва ядра стояли в одній стійці MDF і живилися від того самого вводу ДБЖ/PDU сторони A, АБО обидві магістральні оптики йшли в одному вертикальному стояку.'
          ],
          resolution: [
            'Перенесіть `Core-B` у фізично окрему кімнату BDF/ядра з незалежним живленням/охолодженням сторони B та перевірте траси оптики за кресленнями для справжньої фізичної диверсифікації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому архітектор НІКОЛИ не повинен розтягувати кампусний домен EVPN/VXLAN чи L2 Spanning Tree безпосередньо у фабрику Leaf-Spine Data Center?',
          a: 'Кампусні мережі постійно зазнають флапів портів, повторних автентифікацій NAC, переміщень MAC IoT та випадкових користувацьких петель. Розтягнення L2 або спільної площини EVPN Type-2 MAC у Data Center експортує кампусний шторм ARP і загрози безпеки прямо до бойових серверів. Завжди ставте сувору межу L3-маршрутизації або міжмережевого екрана між Campus Core і DC Border Leafs.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли L3 Routed Access перевершує EVPN-VXLAN Campus, а коли складність EVPN Campus справді виправдана?',
          a: 'L3 Routed Access ідеальний для типових офісних кампусів, де кожна шафа може мати власну підмережу: нуль оверлейного тунелювання, відсутність підлаштування VTEP MTU, мінімальні ліцензії та прозорий траблшутинг OSPF/BGP. EVPN Campus виправданий там, де спадковий OT/IoT або роумінг між корпусами справді потребують мобільності однакових підмереж + динамічних VRF без STP.',
          difficulty: 'Principal'
        },
        {
          q: 'Які типові спільні точки відмови (SPOF) непомітно знищують «резервовану» архітектуру Dual-Core у кампусах?',
          a: 'Чотири класичні пастки спільної долі: (1) обидва ядра ввімкнені в одну лінію ДБЖ/PDU, (2) обидва оптичні апланки прокладені в одному фізичному коробі/стояку, (3) спільна площина керування StackWise Virtual / VSX ловить однаковий баг ПЗ або split-brain на обох шасі одночасно та (4) залежність від єдиного сервера DNS/DHCP/ISE без локального резервування.',
          difficulty: 'Senior'
        },
        {
          q: 'Як L3 Routed Access усуває простої через перерахунок Spanning Tree при обриві основного лінка до ядра?',
          a: 'У L3 Routed Access обидва апланки від комутатора IDF є активними маршрутизованими інтерфейсами `/31` ECMP з OSPF/BGP та BFD (виявлення `~300ms`) — жодних заблокованих портів STP! Коли Лінк 1 падає, BFD миттєво оновлює RIB/FIB, і апаратний ECMP перехешовує весь трафік на Лінк 2 без жодного перерахунку STP чи скидання таблиць MAC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: проєктування топології Campus-to-DC з ізоляцією доменів відмов',
        objectives: [
          'Прибрати міжшафові L2-транки за допомогою `/31` OSPF + BFD ECMP-апланків.',
          'Провести аудит живлення, трас кабелів і межі L3-передачі між Campus і DC.'
        ],
        steps: [
          'Накресліть топологію 2 корпусів кампусу + 1 ДЦ, позначивши точні межі STP (лише всередині кожної IDF), L3-підклад та межу VRF/фаєрвола.',
          'Перевірте у конфігурації `/31` OSPF + BFD, що обидва апланки IDF передають трафік одночасно (`ECMP`), а не чекають у стані STP Blocked.',
          'Складіть чеклист фізичної диверсифікації: живлення A/B PDU, охолодження, стояки та незалежність control-plane ядер.'
        ]
      }
    },
    {
      title: 'Nowoczesna architektura Campus vs Data Center: L3 Routed Access vs EVPN Campus, domeny awarii i dywersyfikacja Dual-Core',
      designBrief: 'Zestawiaj wymagania kampusowych użytkowników/IoT/PoE z fabrikami Data Center Clos, izoluj domeny rozgłoszeniowe awarii przez L3 Routed Access lub nakładki EVPN Campus i wymuszaj fizyczną oraz sterującą niezależność podwójnego rdzenia.',
      overview: 'Ślepe kopiowanie architektury Spine-Leaf z Data Center do kampusu — albo rozciąganie kampusowych VLAN-ów L2 przez szafy serwerowe DC — tworzy kruche domeny awarii i dług operacyjny. Podczas gdy Data Center optymalizuje ruch wschód-zachód serwerów, ECMP i mikrosegmentację, Campus obsługuje tysiące portów PoE/Wi-Fi/802.1X, dynamiczną segmentację IoT/OT i ruch północ-południe do WAN/chmury. Starsi architekci świadomie wybierają między **L3 Routed Access**, **EVPN-VXLAN Campus** a klasycznym **Collapsed/Three-Tier MLAG**, zapewniając realną dywersyfikację fizyczną i sterującą obu rdzeni.',
      keyConcepts: [
        {
          term: 'Asymetria ruchu i funkcji Campus vs Data Center',
          detail: 'Fabriki Data Center stawiają na dwuramienne wpięcie serwerów 25G/100G/400G, symetrię buforów, bezstratne RoCEv2/ECN i skalowanie Clos. Sieci Campus skupiają się na budżetach PoE+/UPOE, 802.1X/MACsec/profilowaniu NAC, terminacji tuneli Wi-Fi, multikaście (mDNS/AirGroup) i powstrzymywaniu pętli użytkowników.'
        },
        {
          term: 'L3 Routed Access (OSPF/BGP aż do szafy dystrybucyjnej IDF)',
          detail: 'Zamknięcie warstwy L2 ściśle wewnątrz każdego stosu przełączników IDF i uruchomienie trasowanych uplinków `/30`/`/31` ECMP (OSPF + BFD) do dwóch rdzeni całkowicie usuwa Spanning Tree między piętrami — zamykając burze rozgłoszeniowe, zalewy ARP i TCN w jednej szafie przy subsekundowej zbieżności ECMP.'
        },
        {
          term: 'Fabrika EVPN-VXLAN Campus (Macro/Micro VRF + Anycast Gateway)',
          detail: 'Gdy kampusowe IoT/BMS/roaming wymaga rozciągnięcia logicznego VLAN-u/podsieci między budynkami BEZ pułapek Spanning Tree, EVPN-VXLAN doprowadza VTEP do każdej szafy po podkładzie L3, wystawia **Anycast Gateway** na każdym przełączniku dostępu, tłumi burze ARP (`Type-2` proxy-ARP) i czysto egzekwuje segmentację VRF/SGT.'
        },
        {
          term: 'Prawdziwa fizyczna i sterująca dywersyfikacja Dual-Core',
          detail: 'Dwa przełączniki rdzeniowe stojące w jednej szafie na jednym listwowaniu UPS PDU i połączone jednym szybem światłowodowym współdzielą pojedyncze punkty awarii! Prawdziwa dywersyfikacja wymaga osobnych pomieszczeń MDF/BDF lub stref pożarowych, niezależnych torów zasilania A/B, rozdzielonych duktów kablowych i świadomego wyboru między **wspólną płaszczyzną sterowania** (ryzyko błędu/split-brain w SVL/VSX) a **niezależnymi rdzeniami L3** (BGP/OSPF + ECMP).'
        }
      ],
      architectureDetails: [
        'Wybór między L3 Routed Access, EVPN Campus a tradycyjnym L2 Access: wybierz **L3 Routed Access** dla nowych lub modernizowanych biur korporacyjnych, gdzie każda szafa/piętro ma własne podsieci IP (zero narzutu nakładek, minimalne licencje i trywialna diagnostyka). Wybierz **EVPN Campus** (Cisco SD-Access lub standardowy BGP-EVPN na Catalyst/AOS-CX/Junos), gdy starszy OT/IoT lub mobilność między budynkami wymaga rozciągnięcia podsieci i dynamicznych VRF bez STP.',
        'Granica połączenia Campus-do-Data-Center: NIGDY nie rozciągaj kampusowej domeny Spanning Tree ani płaszczyzny EVPN Type-2/VXLAN bezpośrednio do fabriki Leaf-Spine Data Center! Zawsze stawiaj jawną **granicę Layer 3 Border / VRF-Lite / Firewall Peering** pomiędzy Campus Core a Data Center Border Leafs, aby burza rozgłoszeniowa użytkowników lub awaria NAC nie dotknęła serwerów produkcyjnych.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed migracją tradycyjnego kampusu z trunkami L2 do L3 Routed Access zinwentaryzuj stare drukarki, sterowniki BMS/HVAC i systemy przywoławcze zakładające wspólną podsieć L2 między budynkami — brak zaplanowania przekaźników lub renumeracji zepsuje wykrywanie L2. Pamiętaj też, że wirtualizacja obudów w rdzeniu (StackWise Virtual / VSX / MLAG) upraszcza L2, ale niesie wspólne ryzyko błędu oprogramowania lub split-brain w porównaniu do w pełni niezależnych rdzeni L3.',
        'Deterministyczny rollback: przeprowadzaj migrację kampusu szafa po szafie (IDF po IDF), zestawiając równoległy trasowany VLAN uplinku obok dotychczasowych trunków L2 (potwierdź `show ip ospf neighbor` / `bfd` zanim zdejmiesz stare VLAN-y L2 z trunk allowed-lists). Zachowaj przedzmianowe konfiguracje SVI/trunków na flash, aby przywrócenie dozwolonych VLAN-ów i `shutdown` nowego podinterfejsu P2P przywróciło L2 w 60 sekund.'
      ],
      cliTitles: [
        'Wzorzec L3 Routed Access szafy IDF -> Dual-Core ECMP (IOS-XE / AOS-CX)',
        'Audyt granicy Campus-do-DC i niezależności domen awarii Dual-Core'
      ],
      expected: 'Simulated evidence (offline architecture model): przełącznik IDF zestawia dwa łącza `FULL` OSPF + `Up` BFD (`300ms` dead) `/31` ECMP do Core-A i Core-B; `show spanning-tree summary` potwierdza brak domeny STP rozciągniętej między szafami; odpięcie włókna Riser-1 przenosi 100% ruchu VLAN 110 na Core-B w `< 300ms` bez rekonwergencji STP.',
      comparisonTable: {
        title: 'Porównanie modeli warstwy dostępu Campus',
        headers: ['Model', 'Zasięg Spanning Tree', 'Mobilność wschód-zachód / rozciąganie VRF', 'Złożoność i izolacja awarii'],
        rows: [
          ['Tradycyjny L2 Access + Collapsed MLAG Core', 'Rozciąga się dostęp–rdzeń (duży promień rażenia)', 'Łatwe rozciąganie VLAN-ów (kruche)', 'Prosty start; wysokie ryzyko TCN/pętli między piętrami'],
          ['L3 Routed Access (OSPF/BGP ECMP)', 'Ściśle zamknięty w pojedynczej szafie IDF', 'Brak (wymaga podsieci per szafa)', 'Prosty, superodporny, subsekundowa zbieżność ECMP'],
          ['Fabrika EVPN-VXLAN Campus', 'Zero międzyszafowego STP (trasowany underlay)', 'Bezszwowy Anycast GW + makrosegmentacja VRF', 'Wyższa złożoność operacyjna, wymagania ASIC/NAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pojedynczy biurkowy mini-switch wpięty na 2. piętrze kładzie VoIP i Wi-Fi w trzech osobnych budynkach naraz',
          causes: [
            'Kampus używa starszych trunków L2 rozciągających VLAN-y między budynkami (`VTP`/`trunk all`), przenosząc burze rozgłoszeniowe i STP TCN prosto przez rdzeń.'
          ],
          resolution: [
            'Natychmiast włącz `bpduguard` + `storm-control` na wszystkich portach dostępowych; docelowo zmigruj szafy IDF do L3 Routed Access lub EVPN Campus i wytnij rozciągnięte VLAN-y L2 z łączy międzybudynkowych.'
          ]
        },
        {
          symptom: 'Para rdzeniowa kampusu (`Core-A` i `Core-B`) zalicza jednoczesną awarię całego budynku podczas planowej konserwacji baterii UPS',
          causes: [
            'Oba rdzenie zamontowano w tej samej szafie MDF zasilanej z tej samej linii UPS/PDU strony A ALBO oba włókna uplinków szły w jednym szybie pionowym.'
          ],
          resolution: [
            'Przenieś `Core-B` do fizycznie oddzielnej serwerowni BDF na niezależne zasilanie/chłodzenie strony B i zweryfikuj trasy światłowodów na rysunkach powykonawczych dla prawdziwej dywersyfikacji fizycznej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego architekt NIGDY nie powinien rozciągać domeny Campus EVPN/VXLAN ani L2 Spanning Tree wprost do fabriki Leaf-Spine Data Center?',
          a: 'Sieci kampusowe doświadczają ciągłych flappów portów, ponownych uwierzytelnień NAC, zmian MAC urządzeń IoT i przypadkowych pętli użytkowników. Rozciągnięcie L2 albo współdzielonej płaszczyzny EVPN Type-2 MAC do Data Center eksportuje zawirowania kampusu, burze ARP i ryzyka bezpieczeństwa prosto na serwery produkcyjne. Zawsze stawiaj ścisłą granicę routingu L3 lub zapory między Campus Core a DC Border Leafs.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy L3 Routed Access przewyższa EVPN-VXLAN Campus, a kiedy złożoność EVPN Campus jest warta zachodu?',
          a: 'L3 Routed Access wygrywa w typowych biurach korporacyjnych, gdzie osobne podsieci na szafę sprawdzają się idealnie: zero tunelowania nakładkowego, brak strojenia VTEP MTU, minimalne licencjonowanie i prosta diagnostyka OSPF/BGP. EVPN Campus staje się wart złożoności, gdy starszy sprzęt OT/IoT albo roaming między budynkami naprawdę wymagają mobilności tych samych podsieci + dynamicznych VRF bez STP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie pułapki pojedynczych punktów awarii (SPOF) najczęściej niweczą „nadmiarowe” projekty Dual-Core w kampusach?',
          a: 'Cztery klasyczne pułapki wspólnego losu: (1) oba rdzenie podłączone do tego samego obwodu UPS/PDU, (2) oba włókna uplinków poprowadzone tym samym fizycznym duktem pionowym, (3) wspólna płaszczyzna sterowania StackWise Virtual / VSX łapiąca ten sam błąd firmware lub split-brain na obu obudowach jednocześnie oraz (4) zależność od pojedynczego serwera DNS/DHCP/ISE bez lokalnego przetrwania.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób L3 Routed Access eliminuje przestoje zbieżności Spanning Tree po awarii głównego łącza do rdzenia?',
          a: 'W L3 Routed Access oba uplinki przełącznika IDF są aktywnymi trasowanymi interfejsami `/31` ECMP z OSPF/BGP oraz BFD (detekcja `~300ms`) — żadnych portów w stanie STP `Blocking`! Gdy Łącze 1 padnie, BFD powiadamia RIB/FIB w ułamku sekundy, a sprzętowy ECMP natychmiast kieruje cały ruch na Łącze 2 bez przeliczania STP czy czyszczenia tablic MAC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: projekt topologii Campus-to-DC z izolacją domen awarii',
        objectives: [
          'Wyeliminować międzyszafowe trunki L2 za pomocą uplinków `/31` OSPF + BFD ECMP.',
          'Przeprowadzić audyt zasilania, tras światłowodowych oraz granicy przekazania L3 między Campus a DC.'
        ],
        steps: [
          'Narysuj topologię 2 budynków kampusu + 1 DC, zaznaczając dokładne granice STP (zamknięte w obrębie każdego IDF), łącza podkładu L3 i punkty styku VRF/zapory.',
          'Zweryfikuj w konfiguracji `/31` OSPF + BFD, że oba uplinki IDF przesyłają ruch równolegle (`ECMP`), zamiast pracować jako STP active/blocked.',
          'Opracuj listę kontrolną dywersyfikacji fizycznej: zasilanie A/B PDU, chłodzenie, trasy pionów oraz niezależność płaszczyzny sterowania rdzeni.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 20: core-engineering / core-arch-enterprise-wan-hybrid
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-arch-enterprise-wan-hybrid',
    {
      title: 'Архітектура гібридного корпоративного WAN: Dark Fiber DWDM проти Carrier MPLS проти Dual-Internet SD-WAN + Cloud Direct Connect',
      designBrief: 'Обирайте й поєднуйте Dark Fiber DWDM, операторський MPLS, Dual-Internet SD-WAN та AWS Direct Connect/Azure ExpressRoute з аудитом фізичної диверсифікації вводів і симетричною маршрутизацією BGP.',
      overview: 'Сучасні корпоративні WAN рідко тримаються на одному транспорті. Регіональні штаб-квартири та дата-центри потребують детермінованих субмілісекундних довжин хвиль **Dark Fiber + DWDM**, чутливі до затримки майданчики можуть зберігати SLA **Carrier MPLS L3VPN**, глобальні філії економічно масштабуються на **Dual-Internet SD-WAN** (IPsec/GENEVE-оверлеї з динамічним керуванням за BFD/втратами), а мультихмарні навантаження підключаються через POP **AWS Direct Connect / Azure ExpressRoute**. Старші архітектори проєктують баланс вартості та SLA, перевіряють фізичне розділення останньої милі й не допускають асиметричних обривів на фаєрволах між WAN і хмарою.',
      keyConcepts: [
        {
          term: 'Матриця економіки транспортів і детермінованих SLA',
          detail: 'Dark Fiber DWDM дає виділені 10G/100G/400G-лямбди та нульові втрати оператора при високих метро-капіталовкладеннях. Carrier MPLS гарантує контрактні SLA QoS/DSCP і низький джиттер за високий $/Mbps OpEx. Dual-Internet DIA + SD-WAN забезпечує в 10 разів більше смуги на долар з Application-Aware Routing (`втрати/джиттер/затримка`), але без нативних гарантій QoS усередині Інтернету.'
        },
        {
          term: 'Пастка спільної фізичної траншеї останньої милі',
          detail: 'Купівля двох «різних» ISP (ISP-A та ISP-B) нічого не варта, якщо обидва провайдери суборендують той самий колодязь/кабельний ввід місцевого телекому до вашої будівлі! Вимагайте карти маршрутів волокна у KML/KMZ (`Building Entrance Diversity` + `Carrier POP Diversity`) і ставте резервний LTE/5G/Starlink там, де подвійний підземний ввід фізично неможливий.'
        },
        {
          term: 'Інтеграція хмарних шлюзів (Direct Connect / ExpressRoute проти Internet IPsec)',
          detail: 'Спрямовуйте чутливий до затримок хмарний трафік із хабів SD-WAN/ДЦ у AWS Direct Connect / Azure ExpressRoute в колокаційних хабах (Equinix/Digital Realty), залишаючи Internet IPsec ЛИШЕ як заздалегідь налаштований резерв із нижчим пріоритетом (`AS-Path prepend` + нижчий `Local-Pref`). Завжди сумаризуйте локальні CIDR, вкладаючись у квоти маршрутів DX (`100–200`) і ExpressRoute!'
        },
        {
          term: 'Симетрія між локальним виходом SD-WAN (DIA) та Cloud Direct Connect',
          detail: 'Якщо філія виводить SaaS напряму через локальний SD-WAN DIA, а приватні хмарні префікси (`10.100.0.0/16`) ідуть через SD-WAN Hub -> Direct Connect -> Cloud, простежте, щоб інспекційні фаєрволи бачили ОБИДВА напрямки кожного потоку — виключаючи вихідний локальний NAT/IPsec у парі з вхідним зворотним трафіком через HQ Direct Connect!'
        }
      ],
      architectureDetails: [
        'Інженерія шляхів BGP у мультитранспортному WAN: при зведенні Dark Fiber (основний), Carrier MPLS (резервний) та SD-WAN Overlay (третинний) у регіональних хабах задавайте чіткі рівні пріоритету (`Local-Pref 300 -> 200 -> 100` на вихід І узгоджений `MED` / `AS-Path Prepend` на вхід) плюс BFD (`300ms x 3`), щоб обидва напрямки залишалися симетричними на одному активному транспорті.',
        'MTU та фрагментація у гібридному транспорті: Dark Fiber і MPLS зазвичай чисто пропускають кадри `9000B` чи `1500B+`, тоді як IPsec/GENEVE-оверлеї SD-WAN поверх Інтернету знижують ефективний MTU шляху до `~1380–1420B`. Скрізь на межах тунелів SD-WAN застосовуйте єдиний `ip tcp adjust-mss 1360` та контролюйте проходження ICMP Type 3 Code 4 (PMTUD) крізь периметрові фаєрволи.',
        'Передумови та попередження про операційний ризик: ніколи не переводьте філію чи HQ із MPLS на подвійний SD-WAN DIA без тестування найгіршої відмови `N-1` під піковим навантаженням VoIP/Teams, перевірки `MSS` clamping і звірки фізичного розділення вводів за картами KMZ операторів. Передача несумаризованих `/24` префіксів кампусу у VIF AWS Direct Connect (`>100` або `>200` маршрутів) миттєво скидає сесію BGP!',
        'Детермінований відкат: тримайте наявні BGP-сесії MPLS CE/PE активними в резерві (`Local-Pref 50` / `AS-Path prepend`) протягом усього 14–30-денного вікна стабілізації SD-WAN. Для миттєвого повернення під час деградації SD-WAN або асиметрії підніміть `Local-Pref` MPLS вище за SD-WAN (`300`) або чисто вимкніть тунельний інтерфейс оверлею SD-WAN без відмови від операторських каналів.'
      ],
      cliTitles: [
        'Політика симетрії BGP + BFD мультитранспортного WAN-хаба (Dark Fiber > MPLS > SD-WAN)',
        'Приймальний контракт диверсифікації операторів і хмарного виходу WAN-майданчика (YAML)'
      ],
      expected: 'Simulated evidence (offline design model): `show bgp ipv4 unicast` симетрично в обох напрямках обирає Dark Fiber (`LP 300`); імітація обриву DWDM спрацьовує BFD за `<= 300ms`, миттєво переводячи трафік на Carrier MPLS (`LP 200`, `AS-Path prepend 2x`); AWS Direct Connect отримує рівно `14` сумаризованих блоків `/16`/`/20` (`<< 100` порога скидання VIF).',
      comparisonTable: {
        title: 'Матриця вибору транспортів корпоративного WAN',
        headers: ['Транспорт', 'Затримка та джиттер', 'Вартість за Mbps', 'Фізичний / операційний нюанс'],
        rows: [
          ['Dark Fiber + DWDM', 'Субмілісекундна детермінована', 'Фіксована оренда волокна + оптика (найдешевша на 10G–400G)', 'Метро/регіональне покриття; потрібні 2 траси й оптичний захист OLP'],
          ['Операторський MPLS L3VPN', 'Прогнозований SLA + класи DSCP CoS', 'Висока ($/Mbps)', 'Довге підключення (60–90 днів); дорого при зростанні хмари й відео'],
          ['Dual-Internet DIA + SD-WAN', 'Змінна (Інтернет best-effort)', 'Дуже низька ($/Mbps)', 'Вимагає 2 різних ISP + BFD AAR + TCP MSS clamping'],
          ['Cloud DX / ExpressRoute', 'Стабільний приватний стрибок до POP', 'Плата за порт + низький $/GB виходу', 'Суворі ліміти маршрутів BGP + диверсифікація POP колокації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Філія з Dual-ISP SD-WAN повністю втрачає зв’язок під час міських дорожніх робіт попри договори з двома різними операторами',
          causes: [
            'Обидва провайдери орендували «останню милю» темного волокна в одного й того самого місцевого телеком-монополіста (ILEC), що заходить у будівлю єдиною каналізацією — класична відмова спільної долі.'
          ],
          resolution: [
            'Перевірте маршрути KMZ/KML в обох операторів, вимагайте окремих фізичних вводів (Північний проти Південного колектора) і додайте стільниковий модем LTE/5G як незалежний третій андерлей.'
          ]
        },
        {
          symptom: 'Сесія BGP AWS Direct Connect миттєво скидається з `Maximum-prefix limit exceeded` після ввімкнення редистрибуції OSPF-у-BGP у кампусі',
          causes: [
            'Редистрибуція вивантажила сотні дрібних `/24`/`/30` підмереж філій через Direct Connect VIF, перевищивши ліміт `100` (Private VIF) / `200` (Transit VIF) префіксів.'
          ],
          resolution: [
            'Налаштуйте суворий вихідний `prefix-list` (`CORP-SUMMARIES-OUT` лише з агрегатами `/16`/`/20`) на прикордонних маршрутизаторах і ніколи не редистрибуйте IGP в eBGP до хмарних VIF без фільтрації.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому купівля каналів у двох абсолютно різних провайдерів усе одно може залишити майданчик вразливим до одного ковша екскаватора?',
          a: 'Регіональні ISP часто перепродають або орендують оптику останньої милі в одного й того самого місцевого оператора (ILEC), прокладену в єдиній вуличній траншеї та спільному вводі в будівлю. Без перевірки карт KMZ/KML на різноманітність вводів (Entrance Diversity) і POP (Carrier POP Diversity) — або бездротового LTE/5G/LEO резерву — обидва канали ділять спільну фізичну долю.',
          difficulty: 'Principal'
        },
        {
          q: 'Як запобігти асиметричній маршрутизації між основним каналом AWS Direct Connect / ExpressRoute і резервним Internet IPsec VPN?',
          a: 'Обидві сторони повинні однаково визначати пріоритет шляху: локально виставляйте вищий `Local-Pref` (`200`) на Direct Connect і нижчий `Local-Pref` (`100`) + `AS-Path prepend` на IPsec; водночас переконайтеся, що хмарна сторона (AWS TGW/VGW або Azure vWAN) також суворо віддає перевагу DX/ER над VPN — і ніколи не витікайте вужчими префіксами лише одним плечем!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому сумаризація локальних префіксів критично важлива перед підняттям BGP через AWS Direct Connect або Azure ExpressRoute?',
          a: 'AWS Direct Connect має жорсткі обмеження на кількість префіксів BGP (`100` на Private/Transit VIF, `200` у новіших квотах Transit VIF) і миттєво розриває всю сесію BGP при перевищенні! Агрегація `/24` підмереж філій у чисті регіональні `/16`–`/20` супермережі робить таблицю компактною, стабільною та стійкою до флапів окремих лінків.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому перехід із MPLS на Dual-Internet SD-WAN нерідко ламає передачу великих файлів або SAML-логін без налаштування TCP MSS clamping?',
          a: 'MPLS зазвичай чисто пропускає пакети `1500B` (або jumbo), тоді як оверлей SD-WAN інкапсулює трафік в IPsec + UDP/GENEVE (`~60–100B` накладних витрат). Якщо в Інтернеті губиться `ICMP Frag Needed`, великі `1500B` DF=1 TLS-пакети мовчки зникають без обмеження `ip tcp adjust-mss 1360` на межі SD-WAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит перемикання мультитранспортного WAN і бюджету префіксів',
        objectives: [
          'Перевірити симетричний вихідний `Local-Pref` + вхідний `AS-Path prepend` між Dark Fiber, MPLS і Cloud Direct Connect.',
          'Підтвердити, що вихідна сумаризація вкладається в квоти хмарного VIF.'
        ],
        steps: [
          'Проаналізуйте політику `router bgp 65100` та простежте шлях пакетів до й після імітованої відмови BFD на Dark Fiber (`10.254.1.2`).',
          'Напишіть перевірку на Python `ipaddress`, що перетворює 60 підмереж `/24` філій у `<= 8` агрегованих блоків `/16`–`/20` для `CORP-SUMMARIES-OUT`.',
          'Заповніть приймальний контракт `site_acceptance_contract` для умовної філії з вимогою подвійного фізичного вводу.'
        ]
      }
    },
    {
      title: 'Architektura hybrydowego korporacyjnego WAN: Dark Fiber DWDM vs Carrier MPLS vs Dual-Internet SD-WAN + Cloud Direct Connect',
      designBrief: 'Dobieraj i łącz Dark Fiber DWDM, operatorski MPLS, Dual-Internet SD-WAN oraz AWS Direct Connect/Azure ExpressRoute z audytem dywersyfikacji fizycznej kanałów i symetrycznym routingiem BGP.',
      overview: 'Nowoczesne korporacyjne sieci WAN rzadko polegają na jednym typie transportu. Centralne oddziały i centra danych wymagają deterministycznych submilisekundowych fal **Dark Fiber + DWDM**, wrażliwe na opóźnienia lokalizacje zachowują gwarancje SLA **Carrier MPLS L3VPN**, globalne oddziały skalują się kosztowo na **Dual-Internet SD-WAN** (nakładki IPsec/GENEVE ze sterowaniem BFD/stratami), a obciążenia chmurowe wpinają się przez węzły POP **AWS Direct Connect / Azure ExpressRoute**. Starsi architekci równoważą koszty z SLA, audytują fizyczną niezależność ostatniej mili i zapobiegają asymetrycznym zrzutom na zaporach między WAN a chmurą.',
      keyConcepts: [
        {
          term: 'Macierz ekonomiki transportów i deterministycznych SLA',
          detail: 'Dark Fiber DWDM daje dedykowane lambdy 10G/100G/400G i zerowe straty operatorskie przy wysokim CapEx metropolitalnym. Carrier MPLS oferuje umowne SLA QoS/DSCP oraz niski jitter przy wysokim OpEx za Mbps. Dual-Internet DIA + SD-WAN zapewnia 10x więcej pasma za dolara dzięki Application-Aware Routing (`straty/jitter/opóźnienie`), lecz bez natywnych gwarancji QoS w głębi Internetu.'
        },
        {
          term: 'Pułapka współdzielonego kanału ostatniej mili',
          detail: 'Zakup dwóch „niezależnych” operatorów (ISP-A i ISP-B) nic nie daje, jeśli obaj poddzierżawiają ten sam lokalny kolektor lub studzienkę lokalnego operatora wchodzącą do budynku! Żądaj map tras światłowodowych KML/KMZ (`Building Entrance Diversity` + `Carrier POP Diversity`) i utrzymuj zapasowe łącze LTE/5G/Starlink tam, gdzie podwójne wejście fizyczne jest niemożliwe.'
        },
        {
          term: 'Integracja wyjść chmurowych (Direct Connect / ExpressRoute vs Internet IPsec)',
          detail: 'Kieruj ruch chmurowy wrażliwy na opóźnienia z hubów SD-WAN/DC do AWS Direct Connect / Azure ExpressRoute w kolokacjach operatorskich (Equinix/Digital Realty), używając tuneli Internet IPsec WYŁĄCZNIE jako zapasowego szlaku o niższym priorytecie (`AS-Path prepend` + niższy `Local-Pref`). Zawsze sumaryzuj lokalne CIDR, aby zmieścić się w limitach tras DX (`100–200`) i ExpressRoute!'
        },
        {
          term: 'Symetria między lokalnym wyjściem SD-WAN (DIA) a Cloud Direct Connect',
          detail: 'Jeśli oddział wypuszcza ruch SaaS bezpośrednio przez lokalne SD-WAN DIA, a prywatne prefiksy chmurowe (`10.100.0.0/16`) wędrują przez SD-WAN Hub -> Direct Connect -> Chmura, upewnij się, że stanowe zapory widzą OBA kierunki każdego inspekcjonowanego przepływu — unikając wychodzącego lokalnego NAT/IPsec przy ruchu zwrotnym przez centralny Direct Connect!'
        }
      ],
      architectureDetails: [
        'Inżynieria ścieżek BGP w wielotransportowym WAN: łącząc Dark Fiber (podstawowy), Carrier MPLS (zapasowy) i nakładkę SD-WAN (trzeciorzędny) w hubach regionalnych, wymuszaj spójne poziomy preferencji (`Local-Pref 300 -> 200 -> 100` na wyjściu ORAZ dopasowany `MED` / `AS-Path Prepend` na wejściu) plus BFD (`300ms x 3`), aby oba kierunki pozostawały symetryczne na tym samym aktywnym transporcie.',
        'MTU i fragmentacja między hybrydowymi transportami: Dark Fiber i MPLS zwykle przenoszą czyste ramki `9000B` lub `1500B+`, natomiast nakładki SD-WAN IPsec/GENEVE po Internecie obniżają efektywne MTU ścieżki do `~1380–1420B`. Na wszystkich brzegach tuneli SD-WAN wymuszaj jednolite `ip tcp adjust-mss 1360` oraz sprawdzaj przepuszczanie ICMP Type 3 Code 4 (PMTUD) przez zapory brzegowe.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przełączaj oddziału ani centrali z MPLS na podwójny SD-WAN DIA bez przetestowania najgorszej awarii `N-1` pod szczytowym ruchem VoIP/Teams, weryfikacji przycinania `MSS` oraz audytu rozdzielonych wejść kablowych na mapach KMZ. Wpuszczenie niesumaryzowanych podsieci `/24` kampusu do VIF AWS Direct Connect (`>100` lub `>200` prefiksów) natychmiast zrywa sesję BGP!',
        'Deterministyczny rollback: utrzymuj dotychczasowe sesje BGP MPLS CE/PE w stanie gotowości (`Local-Pref 50` / `AS-Path prepend`) przez całe 14–30-dniowe okno stabilizacji migracji do SD-WAN. Aby natychmiast wrócić podczas problemów z SD-WAN lub asymetrią, podnieś `Local-Pref` MPLS powyżej SD-WAN (`300`) lub wyłącz interfejs tunelu nakładkowego SD-WAN bez wypowiadania łączy operatorskich.'
      ],
      cliTitles: [
        'Polityka symetrii BGP + BFD wielotransportowego huba WAN (Dark Fiber > MPLS > SD-WAN)',
        'Kontrakt odbiorczy dywersyfikacji operatorów i wejścia do chmury dla oddziału WAN (YAML)'
      ],
      expected: 'Simulated evidence (offline design model): `show bgp ipv4 unicast` wybiera symetrycznie w obu kierunkach Dark Fiber (`LP 300`); symulacja cięcia włókna DWDM wyzwala BFD w `<= 300ms`, przełączając ruch natychmiast na Carrier MPLS (`LP 200`, `AS-Path prepend 2x`); AWS Direct Connect otrzymuje dokładnie `14` zsumaryzowanych bloków `/16`/`/20` (`<< 100` progu resetu sesji VIF).',
      comparisonTable: {
        title: 'Macierz doboru transportu w korporacyjnym WAN',
        headers: ['Transport', 'Opóźnienie i jitter', 'Koszt za Mbps', 'Zastrzeżenie fizyczne / operacyjne'],
        rows: [
          ['Dark Fiber + DWDM', 'Submilisekundowe deterministyczne', 'Stała dzierżawa włókna + optyka (najtaniej przy 10G–400G)', 'Zasięg metro/regionalny; wymaga 2 duktów i ochrony optycznej OLP'],
          ['Operatorski MPLS L3VPN', 'Przewidywalne SLA + klasy DSCP CoS', 'Wysoki ($/Mbps)', 'Długie terminy realizacji (60–90 dni); drogi przy wzroście chmury i wideo'],
          ['Dual-Internet DIA + SD-WAN', 'Zmienne (Internet best-effort)', 'Bardzo niski ($/Mbps)', 'Wymaga 2 rozłącznych ISP + BFD AAR + przycinania TCP MSS'],
          ['Cloud DX / ExpressRoute', 'Spójny prywatny skok do POP', 'Opłata za port + niski koszt $/GB wyjścia', 'Ścisłe limity tras BGP + wymagana dywersyfikacja POP kolokacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oddział Dual-ISP SD-WAN traci 100% łączności podczas robót drogowych w mieście mimo umów z dwoma różnymi operatorami',
          causes: [
            'Obaj ISP dzierżawili ostatnią milę ciemnego włókna od tego samego lokalnego operatora zasiedziałego (ILEC) wchodzącego do budynku przez pojedynczą studzienkę — klasyczna wspólna awaria fizyczna.'
          ],
          resolution: [
            'Zweryfikuj mapy tras KMZ/KML u obu operatorów, wymagaj osobnych wejść do budynku (kolektor północny vs południowy) oraz dodaj modem LTE/5G jako niezależny trzeci underlay.'
          ]
        },
        {
          symptom: 'Sesja BGP AWS Direct Connect natychmiast się resetuje z komunikatem `Maximum-prefix limit exceeded` podczas redystrybucji OSPF-do-BGP w kampusie',
          causes: [
            'Redystrybucja wypchnęła setki drobnych podsieci `/24`/`/30` oddziałów przez Direct Connect VIF, przekraczając limit `100` (Private VIF) / `200` (Transit VIF) prefiksów.'
          ],
          resolution: [
            'Wymuś ścisłą wychodzącą `prefix-list` (`CORP-SUMMARIES-OUT` zawierającą wyłącznie zagregowane bloki `/16`/`/20`) na routerach brzegowych i nigdy nie redystrybuuj surowego IGP do eBGP w stronę chmurowych VIF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zakup łączy od dwóch zupełnie różnych dostawców Internetu nadal potrafi zostawić lokalizację podatną na pojedyncze kopnięcie łychy koparki?',
          a: 'Regionalni ISP często odsprzedają lub dzierżawią światłowód ostatniej mili od tego samego lokalnego monopolisty telekomunikacyjnego (ILEC), biegnący jednym wykopem ulicznym i jedną rurą wejściową do budynku. Bez audytu map KMZ/KML pod kątem Entrance Diversity i Carrier POP Diversity — lub bezprzewodowego zapasu LTE/5G/LEO — oba łącza dzielą fizyczny los.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zapobiegać asymetrycznemu routingowi między podstawowym łączem AWS Direct Connect / ExpressRoute a zapasowym tunelem Internet IPsec VPN?',
          a: 'Obie strony muszą zgodnie ustalać preferencję ścieżki: lokalnie ustawiasz wyższy `Local-Pref` (`200`) na Direct Connect i niższy `Local-Pref` (`100`) + `AS-Path prepend` na zapasie IPsec; jednocześnie upewniasz się, że strona chmurowa (AWS TGW/VGW lub Azure vWAN) ściśle preferuje DX/ER nad VPN — i nigdy nie ogłaszasz bardziej szczegółowych prefiksów tylko jednym z ramion!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego sumaryzacja prefiksów lokalnych jest krytyczna przed zestawieniem BGP przez AWS Direct Connect lub Azure ExpressRoute?',
          a: 'AWS Direct Connect narzuca twarde limity prefiksów BGP (`100` na Private/Transit VIF, `200` w nowszych limitach Transit VIF) i natychmiast zrywa całą sesję BGP po ich przekroczeniu! Agregacja oddziałowych `/24` do czystych regionalnych supernetów `/16`–`/20` utrzymuje małe, stabilne tablice odporne na flappy łączy w oddziałach.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego migracja z MPLS na Dual-Internet SD-WAN często psuje transfer dużych plików lub logowania SAML bez dostrojenia przycinania TCP MSS?',
          a: 'MPLS z reguły przenosi czysto ramki `1500B` (lub jumbo), podczas gdy nakładki SD-WAN pakują ruch w nagłówki IPsec + UDP/GENEVE (`~60–100B` narzutu). Jeśli w Internecie gubione są komunikaty `ICMP Frag Needed`, duże pakiety TLS `1500B` z bitem DF=1 po cichu znikają bez ustawienia `ip tcp adjust-mss 1360` na brzegu SD-WAN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt przełączenia wielotransportowego WAN i budżetu prefiksów',
        objectives: [
          'Zweryfikować symetryczny wychodzący `Local-Pref` + przychodzący `AS-Path prepend` między Dark Fiber, MPLS i Cloud Direct Connect.',
          'Potwierdzić, że sumaryzacja wychodząca bezpiecznie mieści się poniżej limitów chmurowych VIF.'
        ],
        steps: [
          'Prześledź politykę `router bgp 65100` i wyznacz ścieżkę pakietów przed oraz po symulowanej awarii BFD na Dark Fiber (`10.254.1.2`).',
          'Napisz test w Pythonie `ipaddress` potwierdzający, że 60 podsieci `/24` oddziałów sumaryzuje się czysto do `<= 8` bloków `/16`–`/20` dla `CORP-SUMMARIES-OUT`.',
          'Wypełnij kontrakt odbiorczy `site_acceptance_contract` dla przykładowego oddziału wymagającego podwójnego wejścia fizycznego.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 21: core-engineering / core-arch-dns-dhcp-ipam-ddi
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-arch-dns-dhcp-ipam-ddi',
    {
      title: 'Корпоративна архітектура DDI: безпека Split-Brain DNS, Anycast-резолвери, Active-Active DHCP Failover та IPv4/IPv6 IPAM',
      designBrief: 'Усувайте збої Tier-0 DDI за допомогою BGP Anycast DNS-резолверів із живими пробами UDP/TCP 53, керованого Split-Horizon DNS без розбіжності зон, Active-Active DHCP failover із подвійним ip helper-address і вирівняного за півбайтами IPv4/IPv6 IPAM.',
      overview: 'Перш ніж бодай один пакет пройде крізь фаєрвол або завершиться сесія TLS, кінцева точка мусить отримати IP-адресу (DHCP/SLAAC) і розв’язати ім’я (DNS). Оскільки DDI є критичною інфраструктурою Tier-0, відмова єдиного DHCP-сервера чи помилковий Anycast-маршрут DNS паралізують усе підприємство. Старші архітектори будують відмовостійкий **Anycast рекурсивний DNS** (`RFC 4786`) під контролем прикладних BGP-перевірок, безпечно керують **Split-Horizon DNS**, розгортають **Active-Active DHCP failover** (`MCLT` + подвійні SVI `ip helper-address`) і ведуть ієрархічний **IPv4/IPv6 IPAM із вирівнюванням за півбайтами**.',
      keyConcepts: [
        {
          term: 'Anycast DNS-резолвери (`RFC 4786`) і відкликання BGP за здоров’ям сервісу',
          detail: 'Анонсування однакових loopback VIP `/32` (`10.250.53.53`) та `/128` по BGP/OSPF з регіональних вузлів DDI автоматично спрямовує клієнтів до найближчого живого резолвера. КРИТИЧНИЙ НЮАНС: ніколи не анонсуйте `/32` статично! Запускайте локальний демон здоров’я (`ExaBGP`/`FRR` + DNS-зонд), що **миттєво відкликає BGP VIP**, якщо `named`/`unbound` впаде чи перестане відповідати на UDP/TCP 53.'
        },
        {
          term: 'Split-Horizon DNS проти безпекових ризиків Split-Brain',
          detail: 'Split-horizon віддає приватні адреси RFC 1918 (`10.20.5.10`) усередині мережі й публічні VIP зовні для одного домену (`app.corp.example`). Погано керований split-DNS породжує аварії split-brain: внутрішня зона губить записи, наявні зовні (`NXDOMAIN`!), ламає валідацію DNSSEC через різні ключі або витікає внутрішні імена назовні.'
        },
        {
          term: 'Active-Active DHCPv4 Failover (`RFC 8156`/ISC Kea HA) проти DHCPv6/SLAAC',
          detail: 'Пари DHCPv4 Active-Active / Hot-Standby синхронізують стан оренд (`MCLT` — Maximum Client Lead Time, напр. `1800s`), щоб вцілілий вузол безшовно продовжував оренди без конфліктів IP — ЗА УМОВИ, що КОЖЕН кампусний SVI містить `ip helper-address` на **ОБОХ** партнерів! Для IPv6 пам’ятайте: Android принципово не підтримує DHCPv6 — обов’язковий **SLAAC + RDNSS (`RFC 8106`)** на Wi-Fi!'
        },
        {
          term: 'Ієрархічний IPv4/IPv6 IPAM із вирівнюванням за півбайтами (Nibble Boundaries)',
          detail: 'Плануйте блоки IPAM чисто за межами Регіон -> Майданчик -> Зона безпеки (`/16` регіон -> `/20` майданчик -> `/24` VLAN для IPv4; `/44` регіон -> `/48` майданчик -> `/56` зона -> `/64` VLAN за 4-бітними шістнадцятковими півбайтами для IPv6!), щоб ядро BGP і периметрові фаєрволи агрегували тисячі підмереж в одне правило.'
        }
      ],
      architectureDetails: [
        'Чому перевірки здоров’я за ping руйнують Anycast DNS: контроль стану інтерфейсу (`up/up`) чи ICMP ping на сервері Anycast DNS залишає `/32` VIP у BGP навіть тоді, коли демон `named`/`unbound` завис у deadlock, вичерпав файлові дескриптори або втратив зв’язок із кореневими DNS — створюючи чорну діру для 100% запитів цього POP! Завжди прив’язуйте відкликання BGP до реальних тестових запитів `dig @127.0.0.1 ...` по UDP і TCP.',
        'Запобігання вичерпанню пулу DHCP і підміні rogue-серверами: вмикайте **DHCP Snooping** (`ip dhcp snooping`) на комутаторах доступу з довірою ЛИШЕ авторизованим апланкам, обмежуйте частоту DHCP Discover (`limit rate 15`), балансуйте `lease time` (`8–24h` дротові, `1–2h` гостьовий Wi-Fi) та налаштовуйте алерт при заповненні будь-якого пулу IPv4 `> 80%`.',
        'Передумови та попередження про операційний ризик: перед зниженням TTL DNS чи переведенням статичних IP резолверів на Anycast `/32` VIP переконайтеся, що ACL/фаєрволи дозволяють як UDP, ТАК І TCP порт 53 (DNSSEC та великі відповіді переходять на TCP/53!), що DNS-резолвери НЕ використовують спільний Anycast VIP як адресу джерела для *вихідних* рекурсивних запитів (вихідна рекурсія МУСИТЬ йти з унікального пер-вузлового IP, інакше відповіді прилетять в інший Anycast POP!), і спочатку перевіряйте відмову одного вузла DHCP на тестовому VLAN.',
        'Детермінований відкат: завжди передавайте у DHCP Option 6 дві окремі адреси резолверів (`10.250.53.53` Anycast VIP + `10.250.53.54` вторинний Anycast або регіональний unicast-резерв), щоб збій однієї площини Anycast не зривав розв’язання імен. Для змін DNS-зон тримайте внутрішні й зовнішні зони у Git/Terraform/знімках аудиту Infoblox DDI зі зростаючим SOA-серіалом для детермінованого повернення в межах TTL.'
      ],
      cliTitles: [
        'BGP-анонсування Anycast DNS із прив’язкою до здоров’я та ISC Kea DHCPv4 HA Failover',
        'Dual-Stack SVI ретрансляція (два DHCPv4 Helpers + SLAAC/RDNSS + DHCPv6) та IPv6 Nibble-план'
      ],
      expected: 'Simulated evidence (offline DDI model): зупинка `unbound`/`named` на `dns-eu-1` провалює локальний зонд UDP/TCP 53 за 3 секунди й відкликає `10.250.53.53/32` із BGP, миттєво переводячи маршрутизатор на `dns-eu-2`; на кампусному `Vlan120` подвійний `ip helper-address` дублює DHCPDISCOVER одночасно на `10.250.10.10` і `10.250.10.11`, забезпечуючи нульову втрату оренд при падінні одного сервера.',
      comparisonTable: {
        title: 'Механізми відмовостійкості корпоративного DDI',
        headers: ['Рівень сервісу', 'Антипатерн із SPOF', 'Стійкий корпоративний шаблон'],
        rows: [
          ['Рекурсивні DNS-резолвери', '2 статичні IP з повільним клієнтським таймаутом', 'BGP Anycast VIP (`10.250.53.53`) + відкликання за станом UDP/TCP 53 + унікальний egress IP'],
          ['Split-Horizon DNS', 'Неузгоджені ручні правки у внутрішній і зовнішній view', 'Автосинхронізація зон із Git/DDI + виділений внутрішній піддомен (`corp.internal`) за можливості'],
          ['Сервіс DHCPv4', 'Єдиний DHCP-сервер або один `ip helper-address`', 'HA-пара Active-Active/Hot-Standby (`MCLT`) + ОБИДВА IP на кожному ретрансляторі SVI'],
          ['Адресація клієнтів IPv6', 'Лише Stateful DHCPv6 (ламає пристрої Android!)', 'SLAAC + RDNSS (`RFC 8106`) (+ опціонально stateless DHCPv6)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Один із двох серверів Anycast DNS завис після збою демона, проте маршрутизатори продовжують слати туди 50% DNS-запитів із 5-секундними таймаутами',
          causes: [
            '`/32` Anycast loopback VIP був статично редистрибуйований у OSPF/BGP (`network 10.250.53.53/32`) без скрипта здоров’я, що відкликає BGP-маршрут при падінні UDP/TCP 53.'
          ],
          resolution: [
            'Прив’яжіть анонс BGP (через ExaBGP / скрипт FRR / перемикач keepalived) суворо до живих запитів `dig @127.0.0.1`, щоб збійний демон відкликав `/32` за 3–5 секунд.'
          ]
        },
        {
          symptom: 'Користувачі періодично не можуть розв’язати зовнішні домени, коли Anycast-резолвери звертаються до зовнішніх або кореневих DNS-серверів',
          causes: [
            'Рекурсивний резолвер відправляв вихідні запити наверх із адресою джерела Anycast VIP (`10.250.53.53`), тому відповіді поверталися на *інший* Anycast-вузол в іншому регіоні та відкидалися!'
          ],
          resolution: [
            'Задайте `query-source` / `outgoing-interface` у BIND/Unbound суворо на унікальний пер-вузловий unicast IP (`10.250.10.21`), залишивши `10.250.53.53` виключно для вхідних клієнтських сокетів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Anycast DNS-резолвер НІКОЛИ не повинен використовувати свій Anycast VIP як адресу джерела для вихідних рекурсивних запитів?',
          a: 'Клієнти надсилають запити *на* спільний Anycast VIP (`10.250.53.53`) і отримують відповідь від цього вузла. Проте якщо цей сервер надішле вихідний рекурсивний запит до кореневого/зовнішнього авторитетного сервера з джерелом `10.250.53.53`, відповідь повернеться до того Anycast POP, який топологічно ближчий до зовнішнього сервера — часто зовсім іншого DDI-пристрою, який ніколи не надсилав цей запит і відкине пакет! Вихідна рекурсія завжди мусить іти з унікального unicast IP вузла.',
          difficulty: 'Principal'
        },
        {
          q: 'Що зламається, якщо підприємство розгорне у корпоративному Wi-Fi виключно Stateful DHCPv6 без SLAAC + RDNSS?',
          a: 'Пристрої Android принципово не містять клієнта Stateful DHCPv6 (покладаючись на SLAAC + RDNSS `RFC 8106` або 464XLAT). Налаштування виключно DHCPv6 залишає всі смартфони й планшети Android на Wi-Fi без IPv6-адреси та без DNS-сервера. Завжди анонсуйте SLAAC (`A=1`) разом із `ipv6 nd ra dns server` (RDNSS) поряд з опціональним stateless DHCPv6.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо на інтерфейсах SVI прописувати ОБИДВА IP-адреси партнерів DHCP у `ip helper-address`, навіть якщо ISC Kea або Infoblox працюють у режимі Active-Active HA?',
          a: 'Партнери DHCP failover синхронізують оренди по службовому каналу між собою, а не тримають спільний L2 VIP для маршрутизованих кампусних VLAN! Коли комутатор SVI перетворює широкомовний `DHCPDISCOVER` клієнта на юнікаст, якщо в `ip helper-address` вказано лише Peer-1, Peer-2 ніколи не отримає запит під час падіння Peer-1. Наявність обох хелперів гарантує миттєве підхоплення.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому переваги виділеного внутрішнього піддомену (`corp.example.net` / `internal.corp.com`) проти чистого Split-Horizon DNS на одному й тому самому домені?',
          a: 'Чистий Split-Horizon із однаковими зонами у внутрішньому й зовнішньому контурах часто страждає на дрейф записів (користувачі на VPN не бачать публічних маркетингових/SaaS-записів, забутих у внутрішній view) та ускладнює підпис DNSSEC. Ізоляція приватних записів в окремий піддомен усуває розбіжності й тримає межі DNSSEC чистими.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка розділення вихідних IP Anycast DNS та конфігурацій Dual-Stack DHCP/RDNSS',
        objectives: [
          'Підтвердити відокремлення `outgoing-interface` від Anycast VIP на рекурсивних резолверах.',
          'Перевірити вирівнювання IPv6 IPAM за півбайтами та подвійне покриття `ip helper-address`.'
        ],
        steps: [
          'Огляньте конфігурацію FRR Anycast DNS і поясніть, чому `eth0` (`10.250.10.21`) має бути вказаний як `outgoing-interface` в Unbound/BIND.',
          'Перевірте конфіг SVI `Vlan120`, переконавшись у наявності `ipv6 nd ra dns server` (RDNSS) та двох записів `ip helper-address`.',
          'Сплануйте розподіл `/48` для 4 майданчиків із вирівнюванням за півбайтами всередині `2001:db8:1000::/36`, зберігаючи чисті сумарні префікси `/48`.'
        ]
      }
    },
    {
      title: 'Korporacyjna architektura DDI: bezpieczeństwo Split-Brain DNS, resolwery Anycast, Active-Active DHCP Failover i IPv4/IPv6 IPAM',
      designBrief: 'Eliminuj awarie Tier-0 DDI poprzez resolwery BGP Anycast DNS spięte z żywymi sondami UDP/TCP 53, zarządzany Split-Horizon DNS bez dryfu stref, Active-Active DHCP failover z podwójnym ip helper-address oraz wyrównany półbajtowo IPv4/IPv6 IPAM.',
      overview: 'Zanim pojedynczy pakiet przejdzie przez zaporę lub zestawi sesję TLS, urządzenie końcowe musi wydzierżawić adres IP (DHCP/SLAAC) i rozwiązać nazwę (DNS). Ponieważ DDI jest infrastrukturą krytyczną Tier-0, awaria jednego serwera DHCP czy źle rozgłoszona trasa Anycast DNS paraliżuje całe przedsiębiorstwo. Starsi architekci projektują odporny **rekurencyjny Anycast DNS** (`RFC 4786`) sterowany aplikacyjnymi testami BGP, bezpiecznie zarządzają **Split-Horizon DNS**, wdrażają **Active-Active DHCP failover** (`MCLT` + podwójne SVI `ip helper-address`) i utrzymują hierarchiczny **IPv4/IPv6 IPAM wyrównany do granic półbajtowych**.',
      keyConcepts: [
        {
          term: 'Resolwery Anycast DNS (`RFC 4786`) i wycofywanie BGP po teście usługi',
          detail: 'Rozgłaszanie identycznych adresów loopback VIP `/32` (`10.250.53.53`) i `/128` przez BGP/OSPF z regionalnych węzłów DDI kieruje klientów automatycznie do najbliższego zdrowego resolwera. KLUCZOWA PUŁAPKA: nigdy nie rozgłaszaj `/32` statycznie! Uruchamiaj lokalnego demona zdrowia (`ExaBGP`/`FRR` + sonda DNS), który **natychmiast wycofa VIP z BGP**, gdy `named`/`unbound` padnie lub przestanie odpowiadać na UDP/TCP 53.'
        },
        {
          term: 'Split-Horizon DNS vs ryzyka bezpieczeństwa Split-Brain',
          detail: 'Split-horizon serwuje prywatne odpowiedzi RFC 1918 (`10.20.5.10`) wewnątrz i publiczne VIP na zewnątrz dla tej samej domeny (`app.corp.example`). Źle zarządzany split-DNS wywołuje awarie split-brain, gdy widok wewnętrzny gubi rekordy istniejące na zewnątrz (błędy `NXDOMAIN`!), psuje walidację DNSSEC przy niespójnych kluczach albo ujawnia wewnętrzne nazwy na zewnątrz.'
        },
        {
          term: 'Active-Active DHCPv4 Failover (`RFC 8156`/ISC Kea HA) vs DHCPv6/SLAAC',
          detail: 'Pary DHCPv4 Active-Active / Hot-Standby synchronizują stany dzierżaw (`MCLT` — Maximum Client Lead Time, np. `1800s`), aby ocalały węzeł płynnie odnawiał adresy bez kolizji IP — POD WARUNKIEM, że KAŻDY kampusowy SVI ma `ip helper-address` na **OBU** partnerów! Dla IPv6 pamiętaj, że Android odrzuca Stateful DHCPv6 — wymagany jest **SLAAC + RDNSS (`RFC 8106`)** w sieciach Wi-Fi!'
        },
        {
          term: 'Hierarchiczny IPv4/IPv6 IPAM na granicach półbajtowych (Nibble Boundaries)',
          detail: 'Planuj bloki IPAM czysto wzdłuż granic Region -> Oddział -> Strefa bezpieczeństwa (`/16` region -> `/20` oddział -> `/24` VLAN w IPv4; `/44` region -> `/48` oddział -> `/56` strefa -> `/64` VLAN w 4-bitowych półbajtach szesnastkowych dla IPv6!), aby rdzeń BGP i zapory brzegowe agregowały tysiące podsieci pojedynczymi regułami.'
        }
      ],
      architectureDetails: [
        'Dlaczego testy ping zawodzą przy Anycast DNS: sprawdzanie stanu linku (`up/up`) lub ICMP ping na serwerze Anycast DNS utrzymuje rozgłaszany prefiks `/32` VIP w BGP nawet wtedy, gdy `named`/`unbound` zawiesi się w zakleszczeniu, wyczerpie deskryptory plików albo straci łączność z root-serwerami — tworząc czarną dziurę dla 100% zapytań w danym POP! Zawsze uzależniaj wycofanie BGP od faktycznych zapytań `dig @127.0.0.1 ...` po UDP i TCP.',
        'Zapobieganie wyczerpaniu puli DHCP i podszywaniu fałszywych serwerów: włącz **DHCP Snooping** (`ip dhcp snooping`) na przełącznikach dostępowych z zaufaniem WYŁĄCZNIE dla uprawnionych uplinków, limituj częstość DHCP Discover (`limit rate 15`), wyważ `lease time` (`8–24h` biuro przewodowe, `1–2h` gościnne Wi-Fi) oraz alarmuj przy zajętości dowolnej puli IPv4 `> 80%`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed obniżeniem TTL DNS lub przejściem statycznych IP resolwerów na Anycast `/32` VIP upewnij się, że zapory/ACL przepuszczają zarówno UDP, JAK I TCP port 53 (DNSSEC i duże odpowiedzi przechodzą na TCP/53!), że resolwery DNS NIE używają współdzielonego Anycast VIP jako źródła dla *wychodzących* zapytań rekurencyjnych (rekursja wychodząca MUSI wychodzić z unikalnego IP danego węzła, inaczej odpowiedzi wrócą do innego POP Anycast!) oraz przetestuj failover pojedynczego serwera DHCP najpierw na testowym VLAN-ie.',
        'Deterministyczny rollback: zawsze przekazuj w DHCP Option 6 dwa osobne adresy resolwerów (`10.250.53.53` Anycast VIP + `10.250.53.54` drugi Anycast lub regionalny zapas unicast), aby awaria jednej płaszczyzny Anycast nie wstrzymała rozwiązywania nazw. Dla zmian stref DNS utrzymuj wewnętrzne i zewnętrzne strefy w Git/Terraform/migawkach audytowych Infoblox DDI z podbijanym numerem seryjnym SOA dla szybkiego cofnięcia w ramach TTL.'
      ],
      cliTitles: [
        'Sprzężone z testem zdrowia rozgłaszanie BGP Anycast DNS oraz ISC Kea DHCPv4 HA Failover',
        'Przekaźnik SVI Dual-Stack (podwójny DHCPv4 Helper + SLAAC/RDNSS + DHCPv6) i plan IPv6 Nibble'
      ],
      expected: 'Simulated evidence (offline DDI model): ubicie `unbound`/`named` na `dns-eu-1` wywala lokalną sondę UDP/TCP 53 w 3 sekundy, wycofując `10.250.53.53/32` z BGP i kierując zapytania czysto do `dns-eu-2`; na kampusowym `Vlan120` podwójny `ip helper-address` przekazuje DHCPDISCOVER jednocześnie do `10.250.10.10` i `10.250.10.11`, eliminując przestoje dzierżaw przy awarii jednego serwera.',
      comparisonTable: {
        title: 'Mechanizmy odporności korporacyjnego DDI',
        headers: ['Warstwa usługi', 'Antywzorzec z SPOF', 'Odporny wzorzec korporacyjny'],
        rows: [
          ['Rekurencyjne resolwery DNS', '2 statyczne IP z wolnym przełączaniem klientów', 'BGP Anycast VIP (`10.250.53.53`) + wycofanie przy błędzie UDP/TCP 53 + unikalne IP wyjścia'],
          ['Split-Horizon DNS', 'Niesynchronizowane ręczne edycje między widokami', 'Autosynchronizacja stref z Git/DDI + osobna poddomena wewnętrzna (`corp.internal`) gdzie możliwe'],
          ['Usługa DHCPv4', 'Pojedynczy serwer DHCP lub jeden `ip helper-address`', 'Para HA Active-Active/Hot-Standby (`MCLT`) + OBA IP na każdym przekaźniku SVI'],
          ['Adresacja klientów IPv6', 'Wyłącznie Stateful DHCPv6 (psuje urządzenia Android!)', 'SLAAC + RDNSS (`RFC 8106`) (+ opcjonalnie stateless DHCPv6)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jeden z dwóch serwerów Anycast DNS zawiesza się po awarii demona, lecz routery nadal ślą tam 50% zapytań DNS, powodując 5-sekundowe timeouty',
          causes: [
            '`/32` Anycast loopback VIP był statycznie redystrybuowany do OSPF/BGP (`network 10.250.53.53/32`) bez skryptu zdrowia wycofującego trasę BGP przy awarii UDP/TCP 53.'
          ],
          resolution: [
            'Powiąż rozgłaszanie BGP (przez ExaBGP / skrypt FRR / przełącznik trasy keepalived) ściśle z żywymi testami `dig @127.0.0.1`, aby uszkodzony demon wycofał `/32` w 3–5 sekund.'
          ]
        },
        {
          symptom: 'Użytkownicy sporadycznie nie rozwiązują domen zewnętrznych, gdy resolwery Anycast odpytują nadrzędne lub główne serwery DNS',
          causes: [
            'Resolwer rekurencyjny wysyłał zapytania wychodzące w górę z adresem źródłowym współdzielonego Anycast VIP (`10.250.53.53`), więc odpowiedzi wracały do *innego* węzła Anycast w innym regionie i były odrzucane!'
          ],
          resolution: [
            'Przypisz `query-source` / `outgoing-interface` w BIND/Unbound ściśle do unikalnego per-węzłowego adresu unicast (`10.250.10.21`), zostawiając `10.250.53.53` wyłącznie dla gniazd nasłuchujących klientów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego resolwer Anycast DNS NIGDY nie może używać swojego Anycast VIP jako źródłowego IP dla wychodzących zapytań rekurencyjnych?',
          a: 'Klienci ślą zapytania *na* wspólny Anycast VIP (`10.250.53.53`) i odbierają odpowiedź z tego samego węzła. Jeśli jednak serwer wyśle wychodzące zapytanie rekurencyjne do serwera root/autorytatywnego ze źródłem `10.250.53.53`, odpowiedź z Internetu wróci do tego POP Anycast, który leży topologicznie najbliżej serwera zewnętrznego — często zupełnie innego urządzenia DDI, które odrzuci pakiet! Rekursja wychodząca musi zawsze wychodzić z unikalnego unicastowego IP węzła.',
          difficulty: 'Principal'
        },
        {
          q: 'Co przestaje działać, gdy firma wdroży w korporacyjnym Wi-Fi wyłącznie Stateful DHCPv6 bez SLAAC + RDNSS?',
          a: 'Urządzenia z systemem Android celowo nie wspierają klienta Stateful DHCPv6 (opierając się na SLAAC + RDNSS `RFC 8106` lub 464XLAT). Wymuszenie samego DHCPv6 zostawia wszystkie telefony i tablety Android w sieci Wi-Fi bez adresu IPv6 i serwera DNS. Zawsze ogłaszaj SLAAC (`A=1`) wraz z `ipv6 nd ra dns server` (RDNSS) obok opcjonalnego stateless DHCPv6.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego na interfejsach SVI nadal trzeba podawać OBA adresy IP partnerów DHCP w `ip helper-address`, mimo że ISC Kea lub Infoblox działają w trybie Active-Active HA?',
          a: 'Partnerzy DHCP failover synchronizują dzierżawy przez łącze kontrolne między sobą, a nie współdzielą pływającego VIP L2 dla trasowanych VLAN-ów kampusowych! Gdy SVI przełącznika zamienia rozgłoszeniowy `DHCPDISCOVER` klienta na unicast, wskazanie w `ip helper-address` tylko Peer-1 sprawi, że Peer-2 nigdy nie dostanie żądania przy awarii Peer-1. Konfiguracja obu helperów zapewnia automatyczny failover.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie zalety ma wydzielona wewnętrzna subdomena (`corp.example.net` / `internal.corp.com`) nad czystym Split-Horizon DNS w tej samej domenie głównej?',
          a: 'Czysty Split-Horizon współdzielący identyczne nazwy stref w widoku wewnętrznym i zewnętrznym często cierpi na dryf rekordów (użytkownicy na VPN nie osiągają publicznych wpisów SaaS/marketingowych brakujących wewnątrz) oraz komplikuje podpisywanie DNSSEC. Odseparowanie prywatnych rekordów do osobnej subdomeny eliminuje rozjazdy split-brain i utrzymuje czyste granice DNSSEC.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja separacji źródłowych IP Anycast DNS oraz konfiguracji Dual-Stack DHCP/RDNSS',
        objectives: [
          'Zweryfikować oddzielenie `outgoing-interface` od Anycast VIP na resolwerach rekurencyjnych.',
          'Przeprowadzić audyt wyrównania półbajtowego IPv6 IPAM i pokrycia podwójnym `ip helper-address`.'
        ],
        steps: [
          'Przejrzyj konfigurację FRR Anycast DNS i wyjaśnij, dlaczego `eth0` (`10.250.10.21`) musi być ustawiony jako `outgoing-interface` w Unbound/BIND.',
          'Sprawdź konfigurację SVI `Vlan120`, potwierdzając obecność `ipv6 nd ra dns server` (RDNSS) oraz dwóch wpisów `ip helper-address`.',
          'Zaplanuj przydział `/48` dla 4 lokalizacji wyrównany półbajtowo wewnątrz `2001:db8:1000::/36`, zachowując czyste sumaryzacje `/48` na lokalizację.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 22: core-engineering / core-arch-qos-teams-voice-microburst
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-arch-qos-teams-voice-microburst',
    {
      title: 'Наскрізні межі довіри Enterprise QoS: маркування DSCP, черги Catalyst/Aruba/WAN і мікросплески VoIP/Teams',
      designBrief: 'Впроваджуйте межі QoS із нульовою довірою на портах доступу, узгоджуйте класи DSCP за RFC 4594/8325 між Wi-Fi WMM і комутаторами Catalyst/Aruba, обмежуйте Priority Queue від витіснення керування й усувайте обриви мікросплесків на полісерах операторів через ієрархічний шейпінг WAN.',
      overview: 'На недовантажених гігабітних лінках черги QoS майже не вмикаються — але під час **мілісекундних мікросплесків** (резервне копіювання, оновлення ОС, сплески відео Teams) чи вузьких місць серіалізації WAN непродумані черги миттєво руйнують якість голосу й відео. Промислове проєктування QoS встановлює сувору **межу довіри Zero Trust** на комутаторі доступу, уніфікує класи реального часу Голос (`EF / 46`), Інтерактивне Відео (`AF41 / 34`) і Scavenger (`CS1 / 8`) крізь Wi-Fi WMM (`RFC 8325`), комутатори Catalyst/Aruba та маршрутизатори WAN — і загортає субратні канали WAN в **ієрархічний вихідний шейпер**, щоб сліпі полісери провайдера не скидали пріоритетні пакети.',
      keyConcepts: [
        {
          term: 'Межа доступу з нульовою довірою (`DSCP 0` скидання за замовчуванням)',
          detail: 'Ніколи не вмикайте безумовний `trust dscp` на звичайних портах користувацьких ПК! Будь-яка недбала програма чи зловмисна робоча станція, що шле `DSCP 46 (EF)`, перехопить сувору Priority Queue і заглушить протоколи маршрутизації та реальні IP-телефони. Недовірені порти ПОВИННІ скидати весь вхідний трафік у `DSCP 0 (BE)`, доки потік не авторизований через CDP/LLDP-MED телефону або явну політику Teams/App.'
        },
        {
          term: 'Узгодження DSCP за RFC 4594 / RFC 8325 і відображення на Wi-Fi WMM',
          detail: 'Стандартизуйте 4–8 наскрізних класів трафіку: Голос (`EF=46`, WMM `AC_VO`), Інтерактивне Відео/Teams (`AF41=34`, WMM `AC_VI`), Сигналізація (`CS3=24`), Транзакційні додатки (`AF21=18`), Best Effort (`DF=0`, WMM `AC_BE`) і Scavenger/Бекапи (`CS1=8`, WMM `AC_BK`). Пам’ятайте: комутатори скидають або перекручують DSCP на транках, якщо на *апланках* не ввімкнено `trust dscp`!'
        },
        {
          term: 'Обмежена пріоритетна черга (Policed LLQ) проти голодування трафіку',
          detail: 'Strict Priority Queueing (`priority level 1`) обслуговує пакети Voice/EF попереду всіх інших черг для майже нульового джиттера. ЗАВЖДИ обмежуйте PQ явним стельовим лімітом допуску (`priority percent 15` або полісером) — необмежена черга PQ під час петлі відео чи помилкової класифікації повністю виморить привітання BGP/OSPF, SSH та масові TCP ACK!'
        },
        {
          term: 'Полісер оператора проти корпоративного вихідного шейпера (лікування мікросплесків)',
          detail: 'Коли ваш маршрутизатор підключений фізичним портом `1 Gbps` до контрактного каналу MPLS/DIA на `100 Mbps`, передача мікросплесків на швидкості `1 Gbps` вдаряється об жорсткий вхідний полісер оператора `100 Mbps` — викликаючи хаотичні скидання в *усіх* класах! Батьківський **`shape average 95000000`** затримує сплески в розумних буферах LLQ/WFQ вашого власного маршрутизатора до того, як їх зріже сліпий полісер оператора.'
        }
      ],
      architectureDetails: [
        'Класифікація Microsoft Teams і UC-медіа (`Діапазони портів` проти `DSCP`): клієнти Windows/macOS часто обрізають DSCP-мітки або потребують централізованої політики GPO через Intune/AD (`ms-teams.exe` UDP `50000–50019` Аудіо -> `EF/46`, `50020–50039` Відео -> `AF41/34`, `50040–50059` Демонстрація екрана -> `AF21/18`) — І комутатори доступу повинні явно класифікувати саме ці діапазони UDP-портів у `EF`/`AF41` замість довіри будь-якому DSCP від ПК.',
        'Мікросплески на комутаторах із неглибокими буферами (`10G/25G -> 1G`): навіть за 20% середнього завантаження одночасний сплеск кількох серверів 10G/25G у порт 1G/10G за мікросекунди переповнює спільний пул буферів (`out-discards`). Налаштовуйте профілі буферів QoS комутатора (даючи `AF`/`BE` достатній простір для сплесків при короткому буфері для `EF`) та моніторте `out-discards` через gNMI `SAMPLE` кожні 10 с.',
        'Передумови та попередження про операційний ризик: перед ввімкненням перемаркування на вході або вихідного WAN-шейпера на бойовому інтерфейсі перевірте гарантовану смугу для службового/маршрутного трафіку (`CS6`, OSPF/BGP/BFD через `bandwidth remaining`) та звірте профіль QoS за контрактом з оператором (наприклад, провайдер підтримує лише `EF`, `AF41`, `AF21`, `BE` і знижує або скидає нестандартні DSCP!). Невірно занижений батьківський `shape` або затісний ліміт `priority percent` у робочий час миттєво обірве активні голосові дзвінки.',
        'Детермінований відкат: на Catalyst IOS-XE / WAN-маршрутизаторах / Aruba AOS-CX проблемна `service-policy` знімається миттєво однією командою (`no service-policy output WAN-HQOS-OUT` або `no apply qos`) без скидання фізичного інтерфейсу й без розриву сесій маршрутизації, повертаючи штатний FIFO за секунду.'
      ],
      cliTitles: [
        'Межа доступу Zero-Trust QoS + ієрархічний WAN-шейпер (Cisco IOS-XE MQC)',
        'Налаштування довіри доступу Aruba AOS-CX та діагностика скидань черг наживо'
      ],
      expected: 'Simulated evidence (offline QoS model): `show policy-map interface Gi0/0/0 output` підтверджує, що `PM-WAN-SHAPER-95M` рівно формує вихід на `95 Mbps`, `CM-WAN-VOICE` (`EF`) фіксує `0` відкинутих пакетів із очікуванням у черзі < 5 мс навіть коли масовий TCP у `class-default` насичує `95 Mbps` і поглинає tail drops / ECN-мітки; підроблений `DSCP 46` зі звичайного порта ПК примусово скидається у `DSCP 0` на вході.',
      comparisonTable: {
        title: 'Корпоративні класи трафіку QoS (узгоджені з RFC 4594 / RFC 8325)',
        headers: ['Клас трафіку', 'DSCP (десятковий)', 'Wi-Fi WMM AC', 'Обробка в чергах'],
        rows: [
          ['Голос реального часу (VoIP / Teams Audio)', '`EF` (`46`)', '`AC_VO` (UP 6)', 'Обмежений Strict Priority (`LLQ <= 15%`)'],
          ['Інтерактивне відео (Teams / Zoom)', '`AF41` (`34`)', '`AC_VI` (UP 4)', 'Гарантована смуга + WRED (`~25–30%`)'],
          ['Керування мережею (BGP/OSPF/BFD)', '`CS6` (`48`)', '`AC_VO`/`AC_VI`', 'Захищена смуга керування (`5–10%`)'],
          ['Транзакційні додатки (ERP / TLS)', '`AF21` (`18`)', '`AC_BE`', 'Гарантований мінімум + Fair Queue'],
          ['Масовий трафік / Бекапи / Оновлення', '`CS1` (`8`)', '`AC_BK`', 'Scavenger мінімальний (`1–5%`, скидається першим!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Звук у Microsoft Teams затинається і пропадає кожні 2–3 хвилини під час завантаження файлів, хоча графіки середньої утилізації WAN показують лише 35% від 100 Mbps',
          causes: [
            'Корпоративний маршрутизатор підключений на фізичній швидкості `1 Gbps` до контрактного каналу MPLS/DIA `100 Mbps` БЕЗ вихідного `shape average 95000000` — тому субсекундні 1G-мікросплески б’ють у сліпий 100M-полісер провайдера, який скидає пакети Голосу `EF` разом із масовими даними.'
          ],
          resolution: [
            'Налаштуйте батьківський `shape average 95000000` (95% від CIR), що обгортає дочірню політику черг LLQ `PM-WAN-QUEUES` на виході WAN, і перевірте падіння втрат `CM-WAN-VOICE` до `0` у `show policy-map interface`.'
          ]
        },
        {
          symptom: 'Пакети VoIP/Teams доходять до WAN-маршрутизатора з міткою `DSCP 0 (Best Effort)`, попри політику Intune GPO на `DSCP 46` у ноутбуках Windows',
          causes: [
            'Проміжний комутатор доступу чи розподілу мав `qos trust none` (або недовірений режим на порту точки доступу чи апланку) та обнулив усі вхідні мітки DSCP до `0` посередині шляху.'
          ],
          resolution: [
            'Простежте DSCP через Wireshark/SPAN по ланцюгу Access -> Core -> WAN; увімкніть `qos trust dscp` на всіх міжкомутаторних транках і портах AP та явно класифікуйте UDP-порти Teams на вході доступу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `100 Mbps` WAN-канал на фізичному інтерфейсі `1 Gbps` втрачає пакети VoIP навіть за середнього завантаження нижче `40%`, і як Hierarchical QoS це вирішує?',
          a: 'Бо маршрутизатор виштовхує пакети в кабель зі швидкістю `1 Gbps` під час коротких субсекундних мікросплесків. Без вихідного шейпера `1 Gbps`-інтерфейс маршрутизатора взагалі не відчуває перевантаження, тож його черги QoS навіть не вмикаються — тим часом вхідний полісер оператора бачить сплески > 100 Mbps і без розбору ріже пакети (включно з `EF` Голосом!). Батьківський `shape average 95000000` створює штучний підпір усередині вашого маршрутизатора, активуючи LLQ для захисту Голосу ще до виходу з коробки.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому безумовне ввімкнення `trust dscp` на всіх корпоративних портах доступу робочих станцій становить серйозний ризик доступності й безпеки?',
          a: 'Будь-яка користувацька програма, торрент-клієнт чи утиліта зловмисника може виставити `DSCP 46`. Якщо порти доступу довіряють довільним DSCP, шкідливі сплески захоплюють Strict Priority Queue (`LLQ`), вичерпуючи смугу PQ й витісняючи реальні телефонні дзвінки та навіть керуючий трафік BGP/OSPF. Завжди вважайте порти доступу недовіреними (`set dscp 0` за замовчуванням) і явно класифікуйте лише авторизовані телефони/Teams.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому сувора пріоритетна черга (`priority level 1`) ЗАВЖДИ мусить мати стелю швидкості допуску (`percent 15` / полісер)?',
          a: 'Необмежена Strict Priority Queue завжди вичерпується до нуля, перш ніж нижчопріоритетні черги отримають бодай один таймслот передачі. Якщо несподіваний шторм відеотрафіку чи петля заллють пріоритетний клас на 100% лінка, необмежений LLQ повністю зупинить OSPF/BGP/SSH та розірве сеанси керування. Обмежена PQ гарантує нульовий джиттер голосу, захищаючи інші класи.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `RFC 8325` гарантує збереження пріоритизації Microsoft Teams / VoIP при переході з Wi-Fi WMM у дротові комутатори?',
          a: 'Wi-Fi використовує 802.11e WMM User Priorities (`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`), а дротовий Ethernet/IP — DSCP. Історично точки доступу по-різному мапили `CS6/EF` (`UP 6` проти витіснення на `UP 7`). `RFC 8325` стандартизує точні відповідності DSCP-до-WMM (`EF 46 -> UP 6 AC_VO`, `AF41 34 -> UP 4 AC_VI`, `CS1 8 -> UP 1 AC_BK`) на корпоративних AP і апланках комутаторів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка перемаркування Zero-Trust на доступі та математики WAN-шейпера',
        objectives: [
          'Перевірити класифікацію UDP-діапазонів Teams на порту доступу проти скидання `class-default` у `DSCP 0`.',
          'Обчислити запас батьківського `shape average` (`95%` CIR) з урахуванням заголовків Ethernet/VLAN.'
        ],
        steps: [
          'Огляньте `PM-ACCESS-IN` і підтвердьте, що неавторизований UDP-порт `9000` із підробленим `DSCP 46` потрапляє у `class-default` (`set dscp default`).',
          'Поясніть, чому `PM-WAN-SHAPER-95M` задає `95000000` (а не `100000000`) на каналі оператора з CIR `100 Mbps` (урахування преамбули Ethernet/IFG/VLAN).',
          'Запишіть точну однорядкову команду відкату для чистого зняття вихідної політики WAN без переривання інтерфейсу.'
        ]
      }
    },
    {
      title: 'Koniec-w-koniec Enterprise QoS Trust Boundaries: znakowanie DSCP, kolejkowanie Catalyst/Aruba/WAN i mikrowybuchy VoIP/Teams',
      designBrief: 'Egzekwuj na portach dostępowych granice QoS zero-trust, wyrównuj klasy DSCP RFC 4594/8325 między Wi-Fi WMM a przełącznikami Catalyst/Aruba, ograniczaj Priority Queue przed zagłodzeniem routingu i eliminuj zrzuty mikrowybuchów na policerach operatora przez hierarchiczny shaping WAN.',
      overview: 'Na nieobciążonych łączach gigabitowych kolejki QoS nie robią niemal nic — lecz podczas **milisekundowych mikrowybuchów** (kopie zapasowe, aktualizacje OS, skoki wideo Teams) lub wąskich gardeł serializacji WAN źle zaprojektowane kolejki natychmiast niszczą jakość głosu i obrazu. Inżynieria QoS klasy produkcyjnej wymusza ścisłą **granicę zaufania Zero Trust** na przełączniku dostępowym, ujednolica klasy czasu rzeczywistego Głos (`EF / 46`), Interaktywne Wideo (`AF41 / 34`) oraz Scavenger (`CS1 / 8`) przez Wi-Fi WMM (`RFC 8325`), przełączniki Catalyst/Aruba i routery brzegowe WAN — oraz zamyka podprędkościowe łącza WAN w **hierarchicznym shaperze wyjściowym**, aby ślepe policery operatorów nie odrzucały priorytetowych pakietów.',
      keyConcepts: [
        {
          term: 'Brzegowa granica zaufania Zero Trust (domyślny reset do `DSCP 0`)',
          detail: 'Nigdy nie włączaj bezwarunkowego `trust dscp` na zwykłych portach komputerów użytkowników! Dowolna wadliwa aplikacja lub złośliwa stacja robocza nadająca z `DSCP 46 (EF)` przejmie ścisłą Priority Queue i zagłodzi protokoły routingu oraz prawdziwe telefony VoIP. Niezaufane porty MUSZĄ zerować cały ruch przychodzący do `DSCP 0 (BE)`, chyba że przepływ zautoryzowano przez CDP/LLDP-MED telefonu lub jawną politykę Teams/App.'
        },
        {
          term: 'Spójność DSCP według RFC 4594 / RFC 8325 i mapowanie Wi-Fi WMM',
          detail: 'Ustandaryzuj 4–8 klas ruchu koniec-w-koniec: Głos (`EF=46`, WMM `AC_VO`), Interaktywne Wideo/Teams (`AF41=34`, WMM `AC_VI`), Sygnalizacja (`CS3=24`), Aplikacje transakcyjne (`AF21=18`), Best Effort (`DF=0`, WMM `AC_BE`) oraz Scavenger/Kopie (`CS1=8`, WMM `AC_BK`). Pamiętaj: przełączniki kasują lub przeinaczają DSCP na trunkach, jeśli na *uplinkach* brakuje `trust dscp`!'
        },
        {
          term: 'Limitowana kolejka priorytetowa (Policed LLQ) zapobiega zagłodzeniu',
          detail: 'Strict Priority Queueing (`priority level 1`) obsługuje pakiety Voice/EF przed wszystkimi innymi kolejkami dla niemal zerowego jittera. ZAWSZE ograniczaj PQ jawnym limitem wpuszczania (`priority percent 15` lub policerem) — nielimitowana kolejka PQ przy pętli wideo czy błędnej klasyfikacji całkowicie zagłodzi komunikaty BGP/OSPF, SSH i masowe TCP ACK!'
        },
        {
          term: 'Policer operatora vs korporacyjny shaper wyjściowy (lekarstwo na mikrowybuchy)',
          detail: 'Gdy twój router ma fizyczne podpięcie `1 Gbps` Ethernet do zakontraktowanego łącza MPLS/DIA o paśmie `100 Mbps`, nadawanie krótkich salw z prędkością `1 Gbps` uderza w twardy `100 Mbps` policer wejściowy operatora — wywołując chaotyczne zrzuty we *wszystkich* klasach! Nadrzędny **`shape average 95000000`** zatrzymuje mikrowybuchy w inteligentnych buforach LLQ/WFQ własnego routera, zanim trafią pod ślepy nóż policera operatora.'
        }
      ],
      architectureDetails: [
        'Klasyfikacja Microsoft Teams i mediów UC (`Zakres portów` vs `DSCP`): stacje Windows/macOS często gubią znaczniki DSCP lub wymagają polityki GPO przez Intune/AD (`ms-teams.exe` UDP `50000–50019` Audio -> `EF/46`, `50020–50039` Wideo -> `AF41/34`, `50040–50059` Udostępnianie ekranu -> `AF21/18`) — ORAZ przełączniki dostępowe muszą jawnie klasyfikować właśnie te zakresy portów UDP do `EF`/`AF41` zamiast ufać dowolnym DSCP z PC.',
        'Mikrowybuchy na płytkobuforych przełącznikach (`10G/25G -> 1G`): nawet przy 20% średniego użycia łącza jednoczesne krótkie salwy z kilku serwerów 10G/25G w kierunku portu 1G/10G w mikrosekundy przepełniają współdzieloną pulę buforów (`out-discards`). Dostrajaj profile buforów QoS przełącznika (dając `AF`/`BE` zapas na bursty przy krótkim buforze dla `EF`) i śledź `out-discards` przez gNMI `SAMPLE` co 10 s.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem przemarkowywania na wejściu lub shapera wyjściowego WAN na żywym interfejsie zweryfikuj gwarantowane pasmo dla ruchu sterującego/routingu (`CS6`, OSPF/BGP/BFD przez `bandwidth remaining`) i uzgodnij profil QoS z umową operatorską (np. operator honoruje wyłącznie `EF`, `AF41`, `AF21`, `BE` i zrzuca lub degraduje nierozpoznane DSCP!). Zbyt niski nadrzędny `shape` albo za ciasny limit `priority percent` w godzinach szczytu natychmiast zerwie trwające rozmowy głosowe.',
        'Deterministyczny rollback: na Catalyst IOS-XE / routerach WAN / Aruba AOS-CX błędną `service-policy` odpina się czysto jednym poleceniem (`no service-policy output WAN-HQOS-OUT` lub `no apply qos`) bez zrywania fizycznego interfejsu i bez resetowania sąsiedztw routingu, błyskawicznie przywracając domyślne FIFO.'
      ],
      cliTitles: [
        'Brzegowa granica dostępu Zero-Trust QoS + hierarchiczny shaper WAN (Cisco IOS-XE MQC)',
        'Konfiguracja zaufania dostępu Aruba AOS-CX oraz diagnostyka odrzuceń kolejek na żywo'
      ],
      expected: 'Simulated evidence (offline QoS model): `show policy-map interface Gi0/0/0 output` potwierdza, że `PM-WAN-SHAPER-95M` kształtuje ruch wyjściowy czysto do `95 Mbps`, `CM-WAN-VOICE` (`EF`) wykazuje `0` odrzuconych pakietów z oczekiwaniem w kolejce < 5 ms nawet wtedy, gdy masowy ruch TCP w `class-default` nasyca `95 Mbps` i przejmuje tail drops / znaczniki ECN; sfałszowany `DSCP 46` z portu zwykłego PC zostaje zresetowany do `DSCP 0` na wejściu.',
      comparisonTable: {
        title: 'Korporacyjne klasy ruchu QoS (zgodne z RFC 4594 / RFC 8325)',
        headers: ['Klasa ruchu', 'DSCP (dziesiętny)', 'Wi-Fi WMM AC', 'Obsługa w kolejkach'],
        rows: [
          ['Głos czasu rzeczywistego (VoIP / Teams Audio)', '`EF` (`46`)', '`AC_VO` (UP 6)', 'Limitowany Strict Priority (`LLQ <= 15%`)'],
          ['Interaktywne wideo (Teams / Zoom)', '`AF41` (`34`)', '`AC_VI` (UP 4)', 'Gwarantowane pasmo + WRED (`~25–30%`)'],
          ['Sterowanie siecią (BGP/OSPF/BFD)', '`CS6` (`48`)', '`AC_VO`/`AC_VI`', 'Chronione pasmo sterowania (`5–10%`)'],
          ['Aplikacje transakcyjne (ERP / TLS)', '`AF21` (`18`)', '`AC_BE`', 'Gwarantowane minimum + Fair Queue'],
          ['Ruch masowy / Kopie / Aktualizacje', '`CS1` (`8`)', '`AC_BK`', 'Scavenger minimalny (`1–5%`, odrzucany jako pierwszy!)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dźwięk w Microsoft Teams rwie się co 2–3 minuty podczas pobierania plików, mimo że wykresy średniego wykorzystania WAN wskazują tylko 35% ze 100 Mbps',
          causes: [
            'Router korporacyjny łączy się fizycznym portem `1 Gbps` do łącza operatorskiego MPLS/DIA `100 Mbps` BEZ wyjściowego `shape average 95000000` — więc subsekundowe mikrowybuchy 1G wbijają się w ślepy policer operatora 100 Mbps, zrzucający pakiety Głosu `EF` razem z ruchem masowym.'
          ],
          resolution: [
            'Nałóż nadrzędny `shape average 95000000` (95% z CIR) obejmujący podrzędną politykę kolejek LLQ `PM-WAN-QUEUES` na wyjściu WAN i zweryfikuj spadek odrzuceń `CM-WAN-VOICE` do `0` w `show policy-map interface`.'
          ]
        },
        {
          symptom: 'Pakiety VoIP/Teams docierają do routera WAN oznaczone jako `DSCP 0 (Best Effort)`, mimo wdrożonego przez Intune GPO `DSCP 46` na laptopach Windows',
          causes: [
            'Pośredni przełącznik dostępowy lub dystrybucyjny miał `qos trust none` (lub domyślny tryb niezaufany na porcie punktu dostępowego bądź uplinku) i wyzerował wszystkie przychodzące wartości DSCP do `0` w połowie drogi.'
          ],
          resolution: [
            'Prześledź DSCP w Wireshark/SPAN na trasie Access -> Core -> WAN; ustaw `qos trust dscp` na wszystkich trunkach między przełącznikami i portach AP oraz jawnie klasyfikuj porty UDP Teams na wejściu dostępu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego łącze WAN `100 Mbps` dostarczone na fizycznym porcie `1 Gbps` gubi pakiety VoIP nawet przy średnim obciążeniu poniżej `40%`, i jak Hierarchical QoS to naprawia?',
          a: 'Ponieważ router nadaje pakiety w przewód z pełną szybkością `1 Gbps` podczas krótkich subsekundowych mikrowybuchów. Bez shapera wyjściowego interfejs `1 Gbps` routera nigdy nie odczuwa przeciążenia, więc jego kolejki QoS w ogóle nie działają — tymczasem policer wejściowy operatora widzi piki > 100 Mbps i ślepo zrzuca pakiety (włącznie z `EF` Głos!). Nadrzędny `shape average 95000000` wywołuje zwrotne spiętrzenie lokalnie w routerze, dzięki czemu podrzędne LLQ chroni Głos zanim pakiety opuszczą urządzenie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ślepe zaufanie `DSCP 46 (EF)` na każdym korporacyjnym porcie dostępowym komputerów użytkowników stanowi poważne zagrożenie dostępności i bezpieczeństwa?',
          a: 'Dowolna aplikacja użytkownika, klient P2P lub narzędzie napastnika może oznaczyć pakiety jako `DSCP 46`. Gdy porty dostępowe ufają arbitralnym DSCP, złośliwe salwy przejmują Strict Priority Queue (`LLQ`), wyczerpując pasmo PQ i zagładzając prawdziwe połączenia głosowe, a nawet ruch kontrolny BGP/OSPF. Zawsze traktuj porty dostępowe jako niezaufane (`set dscp 0` domyślnie) i klasyfikuj autoryzowane telefony/Teams jawnie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ścisła kolejka priorytetowa (`priority level 1`) MUSI zawsze posiadać pułap szybkości wpuszczania (`percent 15` / policer)?',
          a: 'Nieograniczona Strict Priority Queue zawsze opróżnia się do zera zanim niższe kolejki dostaną choćby jeden slot nadawczy. Jeśli nieoczekiwana burza wideo lub pętla zaleje klasę priorytetową na 100% łącza, nielimitowane LLQ całkowicie zagłodzi OSPF/BGP/SSH i zerwie sesje zarządzania. Limitowane PQ gwarantuje zerowy jitter głosu przy ochronie pozostałych klas.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `RFC 8325` gwarantuje zachowanie priorytetyzacji Microsoft Teams / VoIP przy przejściu z Wi-Fi WMM na przełączniki przewodowe?',
          a: 'Wi-Fi stosuje 802.11e WMM User Priorities (`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`), podczas gdy przewodowy Ethernet/IP używa DSCP. Historycznie punkty dostępowe mapowały `CS6/EF` niespójnie (`UP 6` vs zagłodzenie na `UP 7`). `RFC 8325` standaryzuje dokładne mapowania DSCP-do-WMM (`EF 46 -> UP 6 AC_VO`, `AF41 34 -> UP 4 AC_VI`, `CS1 8 -> UP 1 AC_BK`) w korporacyjnych AP i uplinkach przełączników.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: weryfikacja przemarkowywania Zero-Trust na dostępie i matematyki shapera WAN',
        objectives: [
          'Zweryfikować klasyfikację zakresów portów UDP Teams na porcie dostępowym vs reset `class-default` do `DSCP 0`.',
          'Wyliczyć zapas nadrzędnego `shape average` (`95%` CIR) uwzględniający narzut ramek Ethernet/VLAN.'
        ],
        steps: [
          'Przejrzyj `PM-ACCESS-IN` i potwierdź, że nieautoryzowany port UDP `9000` ze sfałszowanym `DSCP 46` wpada do `class-default` (`set dscp default`).',
          'Wyjaśnij, dlaczego `PM-WAN-SHAPER-95M` ustawia `95000000` (a nie `100000000`) na łączu operatorskim z CIR `100 Mbps` (uwzględnienie preambuły Ethernet/IFG/VLAN).',
          'Zapisz dokładne jednoliniowe polecenie rollbacku czysto zdejmujące politykę wyjściową WAN bez restartu interfejsu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 23: core-engineering / core-arch-change-window-rollback
  // =========================================================================
  regTopic(
    'core-engineering',
    'core-arch-change-window-rollback',
    {
      title: 'Інженерія обслуговування без сюрпризів: передумови, відрепетирувані бюджети часу відновлення, стоп-гейти та вікна витримки',
      designBrief: 'Будуйте високоризикове мережеве обслуговування навколо письмових Передумов, Відрепетируваного Бюджету Часу Відновлення (RRTB), непорушного Стоп-Гейта точки неповернення, атомарних механізмів відкату та післязмінних Вікон Витримки.',
      overview: 'Більшість катастрофічних багатогодинних корпоративних аварій трапляється не через те, що інженер забув CLI-команду — а тому, що двогодинне вікно обслуговування сповзло в живе налагодження, доки не лишилося жодної хвилини на відкат до початку робочого дня! **Інженерія обслуговування без сюрпризів** трактує кожну зміну мережі як польотний план авіації: чіткі **Передумови** (ніколи не перемикайте вже деградовану HA-пару!), перевірений наперед **Відрепетируваний Бюджет Часу Відновлення (RRTB)**, жорсткий **Стоп-Гейт точки неповернення** (таймер Deadman), атомарний відкат (`configure replace` / `commit confirmed`) та обов’язкове **Післязмінне Вікно Витримки (Soak Window)**.',
      keyConcepts: [
        {
          term: 'Обов’язкові передумови (вхідний шлюз Go/No-Go)',
          detail: 'Ніколи не починайте руйнівну зміну, доки не підтверджено на момент `T-0`: (1) резервний вузол/канал на 100% здоровий (жодного збійного БЖ, зниклого сусіда BGP чи деградованого vPC/VSX!), (2) позасмугова консоль OOB перевірена наживо, (3) передзмінний золотий конфіг і базові знімки pyATS/CLI заархівовані поза пристроєм і на flash, і (4) команди відкату підготовлені локально на flash.'
        },
        {
          term: 'Відрепетируваний Бюджет Часу Відновлення (RRTB) і жорсткий Стоп-Гейт',
          detail: 'Виміряйте реальну тривалість відкату на стенді ДО вікна (напр. `15 хвилин` на відновлення конфігу, конвергенцію BGP і повторну перевірку сервісів). У `120-хвилинному` вікні (`00:00–02:00`) віднімання `15 хв` RRTB + `15 хв` післявідкатного soak дає `01:30` як **непорушний Стоп-Гейт** — якщо о `01:30` усе не зелене, негайно переривайтеся без суперечок про «ще 10 хвилин подивлюся»!'
        },
        {
          term: 'Атомарні / таймерні механізми відкату (`commit confirmed`, `configure replace`, `archive`)',
          detail: 'Ручні скрипти скасування `no <рядок>` часто падають через залежності порядку команд або відрізають SSH посеред відкату. Застосовуйте нативні атомарні відкати ОС: Junos `commit confirmed 10`, IOS-XE `configure terminal revert timer 10` + `configure replace flash:pre-chg.cfg force`, або Arista `configure session` + `rollback clean-config`, щоб недоступний пристрій самовідновився автоматично.'
        },
        {
          term: 'Післязмінне Вікно Витримки (Soak Window) та виявлення відкладених збоїв',
          detail: 'Оголошення успіху через 30 секунд після `Established` у BGP пропускає старіння ARP (`4 год`), оновлення оренд DHCP, прогони BGP scanner (`60 с`), таймаути NAT-сесій і ранковий підйом навантаження! Впровадьте обов’язкове **15–30-хвилинне Вікно Витримки** з моніторингом синтетичних зондів, скидань у чергах і логів помилок перед закриттям зміни.'
        }
      ],
      architectureDetails: [
        'Чому «ще 5 хвилин пошукаю причину» зриває бізнес-SLA: під стресом інциденту о `01:40` упередження підтвердження переконує інженерів, ніби до фіксу лишилася одна команда. Якщо вона не спрацює о `01:55`, виконання відкату займе 15 хвилин (`02:10` — простій у робочий час!) або залишить напіввідкочену конфігурацію. Розділення ролей **Виконавця** й **Хронометриста / Change Lead** забезпечує об’єктивне дотримання Стоп-Гейта.',
        'Тестування незалежності порядку команд відкату: перед початком вікна перевірте, чи `configure replace` (IOS-XE) НЕ падає через залежності `shutdown` інтерфейсів, блокування AAA чи криптоключі (`archive` `path flash:arch`, перевірений через `show archive config differences`). На фаєрволах (Panorama/FortiManager) тримайте іменовану передзмінну ревізію/знімок для миттєвого повернення.',
        'Передумови та попередження про операційний ризик: ніколи не входьте у вікно обслуговування на вже деградованій парі HA («оновимо Switch-A, поки у Switch-B лежить апланк»), ніколи не плануйте зміну, відкат якої вимагає ребуту пристрою, без закладення повного часу POST/завантаження (`8–12 хв` на модульних Catalyst/Nexus!) у RRTB, і ніколи не зберігайте `running-config` у `startup-config` до чистого завершення Вікна Витримки.',
        'Детермінований відкат: закладайте `flash:pre-chg-baseline.cfg` на кожен цільовий пристрій на `T-10 хв`, активуйте таймери автоповернення (`configure terminal revert timer 10` / `commit confirmed 10`) перед ризикованими змінами маршрутизації/ACL, а при спрацюванні будь-якого Стоп-Гейта негайно виконуйте `configure replace flash:pre-chg-baseline.cfg force` (або дайте `commit confirmed` стекти) і повторно проганяйте базовий чеклист pyATS/синтетики.'
      ],
      cliTitles: [
        'Шаблон плану змін без сюрпризів і тайм-бюджетного Стоп-Гейта (YAML)',
        'Команди атомарного таймерного відкату (Cisco IOS-XE, Juniper Junos, Arista EOS)'
      ],
      expected: 'Simulated evidence (offline runbook model): `configure terminal revert timer 10` на IOS-XE (або `commit confirmed 10` на Junos) автоматично відновлює точну передзмінну конфігурацію, якщо помилка ACL/BGP відрізає SSH-керування, тоді як `configure replace flash:pre-chg-baseline.cfg force` чисто відкочує часткові правки за `< 15 секунд` — із великим запасом у межах `15-хвилинного` RRTB до Стоп-Гейта `01:30 UTC`.',
      comparisonTable: {
        title: 'Порівняння механізмів відкату на мережевих платформах',
        headers: ['Платформа', 'Таймерна команда авто-повернення', 'Миттєвий ручний відкат', 'Головна пастка, якої слід уникати'],
        rows: [
          ['Cisco IOS-XE', '`configure terminal revert timer <min>`', '`configure replace flash:pre.cfg force`', 'Забутий попередній розділ `archive` перед запуском `revert timer`'],
          ['Juniper Junos', '`commit confirmed <min>`', '`rollback 1` + `commit`', 'Передчасний запуск `commit` до завершення зовнішніх сервісних проб'],
          ['Arista EOS', '`configure session` + `commit timer`', '`rollback clean-config` / `configure replace`', 'Виконання `write memory` до завершення 20-хвилинного вікна витримки'],
          ['Palo Alto PAN-OS', 'Валідація коміту + знімок Checkpoint', '`load config version` + `commit`', 'Плутання локального `revert` кандидата з уже зафіксованим станом Panorama']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Планове 2-годинне вікно обслуговування призводить до 4-годинного денного простою бізнесу після того, як проблема з BGP route-map затягнулася за кінець вікна',
          causes: [
            'План змін не мав Відрепетируваного Бюджету Часу Відновлення (RRTB) і Жорсткого Стоп-Гейта (`01:30 UTC`), що дозволило інженерам дебажити наживо до `02:05` — без жодного часу на виконання й перевірку відкату.'
          ],
          resolution: [
            'Запровадьте непорушний Стоп-Гейт (`Кінець_Вікна - RRTB - Післявідкатний_Soak`) під контролем окремого Хронометриста; о Stop Gate миттєво зупиняйте діагностику, запускайте підготовлений відкат `configure replace` / `commit confirmed` і шукайте причину офлайн після вікна.'
          ]
        },
        {
          symptom: 'О `00:45` зміна фаєрвола/маршрутизатора виглядала на 100% справною, інженери закрили дзвінок і пішли спати, а о `01:15` вдарили тривоги P1',
          causes: [
            'Команда завершила роботи одразу після підняття SSH/BGP без 20-хвилинного Вікна Витримки — пропустивши відкладене закінчення ARP/MAC-кешів, таймаути оновлення DHCP або скидання простоюючих таблиць стану TCP.'
          ],
          resolution: [
            'Встановіть обов’язкове 15–30-хвилинне Вікно Витримки зі спостереженням за живими сигналами gNMI/Prometheus та наскрізними синтетичними тестами транзакцій до збереження `startup-config`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що таке Відрепетируваний Бюджет Часу Відновлення (RRTB) і як обчислити Жорсткий Стоп-Гейт для вікна обслуговування?',
          a: 'RRTB — це емпірично виміряний час, потрібний для повного виконання відкату ТА перевірки відновлення сервісів (включно з тривалістю ребуту, якщо відкат прошивки потребує перезавантаження). Відніміть RRTB плюс післявідкатний soak (напр., `15 хв + 15 хв = 30 хв`) від часу завершення вікна (`02:00 UTC` -> Жорсткий Стоп-Гейт = `01:30 UTC`). Будь-яка неусунена проблема о `01:30` запускає обов’язковий негайний відкат замість експериментів наживо.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `configure replace flash:pre.cfg force` (або `commit confirmed`) незрівнянно безпечніші за написані вручну CLI-скрипти скасування `no ...`?',
          a: 'Ручні `no ...` скрипти регулярно зриваються посеред виконання через залежності порядку рядків, забуті неявні підкоманди або видалені політики інтерфейсів — лишаючи пристрій у напіввідкоченому стані. `configure replace` атомарно обчислює й застосовує точний семантичний диф назад до передзмінного знімка, а `revert timer` / `commit confirmed` спрацьовує автоматично навіть при обриві SSH.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер НІКОЛИ не повинен виконувати `write memory` (`copy running startup`), доки НЕ мине післязмінне Вікно Витримки?',
          a: 'Якщо прихований дефект заблокує SSH/RESTCONF або через 10 хвилин у вікні витримки викличе повільний deadlock пам’яті/control-plane, незмінений `startup-config` дасть змогу черговим на майданчику або керованим PDU перезавантажити пристрій за живленням прямо в чистий передзмінний стан. Передчасне збереження знищує цей апаратний аварійний вихід.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому команда зобов’язана відмовлятися від старту високоризикового перемикання, якщо на `T-0` один вузол HA або один БЖ уже перебуває в деградованому стані?',
          a: 'Вікна обслуговування свідомо витрачають операційний запас безпеки. Початок робіт зі втраченим резервуванням `N-1` означає, що будь-який дрібний збій, перезавантаження чи неочікуваний дефект оптики перетворюється на повну відмову єдиної точки без буфера перемикання. Спочатку полагодьте передумову й перенесіть вікно.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: складання плану змін із бюджетом часу та перевірка таймерного авто-відкату',
        objectives: [
          'Розраховувати точні Жорсткі Стоп-Гейти з тривалості вікна, RRTB перезавантаження/відкату та вимог до soak.',
          'Відпрацювати відновлення через `configure terminal revert timer` / `commit confirmed` без ручного втручання.'
        ],
        steps: [
          'Для `90-хвилинного` вікна (`23:00–00:30`) на оновлення ПЗ + BGP Catalyst 9500, де ребут триває `10 хв`, а перевірка — `10 хв`, обчисліть точний `hard_stop_abort_gate` (`00:10`).',
          'На лабораторному маршрутизаторі (IOS-XE CSR/Cat8000v чи FRR/vJunos) перевірте налаштування `archive`, навмисно накладіть ACL, що блокує SSH, усередині `configure terminal revert timer 2`, зачекайте 2 хвилини та переконайтеся в автоматичному поверненні SSH.'
        ]
      }
    },
    {
      title: 'Inżynieria utrzymania bez niespodzianek: warunki wstępne, przećwiczone budżety czasu odtwarzania, bramki zatrzymania i okna wygrzewania',
      designBrief: 'Projektuj wysokoryzykowne prace serwisowe w oparciu o spisane Warunki Wstępne, Przećwiczony Budżet Czasu Odtwarzania (RRTB), nieprzekraczalną Bramkę Zatrzymania (Stop Gate), atomowe mechanizmy rollbacku i pozmianowe Okna Wygrzewania.',
      overview: 'Większość katastrofalnych wielogodzinnych awarii w firmach nie wynika z braku znajomości komendy CLI — lecz z tego, że dwugodzinne okno serwisowe rozciągnęło się na diagnozowanie na żywo, aż zabrakło czasu na wycofanie przed godzinami pracy biznesu! **Inżynieria utrzymania bez niespodzianek** traktuje każdą zmianę w sieci jak plan lotu: jasne **Warunki Wstępne** (nigdy nie przełączaj już zdegradowanej pary HA!), przetestowany z góry **Przećwiczony Budżet Czasu Odtwarzania (RRTB)**, twardą **Bramkę Zatrzymania punktu bez powrotu** (timer Deadman), atomowe wykonanie rollbacku (`configure replace` / `commit confirmed`) i obowiązkowe **Pozmianowe Okno Wygrzewania (Soak Window)**.',
      keyConcepts: [
        {
          term: 'Obowiązkowe warunki wstępne (bramka wejściowa Go/No-Go)',
          detail: 'Nigdy nie rozpoczynaj inwazyjnej zmiany, dopóki nie potwierdzisz w `T-0`: (1) zapasowy węzeł/łącze jest w 100% zdrowe (brak awarii zasilacza, brakującego sąsiada BGP czy zdegradowanego vPC/VSX!), (2) konsola pozapasmowa OOB działa na żywo, (3) przedzmianowa konfiguracja wzorcowa i zrzuty pyATS/CLI są zarchiwizowane poza urządzeniem oraz na flash, a (4) polecenia rollbacku czekają lokalnie na flash.'
        },
        {
          term: 'Przećwiczony Budżet Czasu Odtwarzania (RRTB) i twarda Bramka Zatrzymania',
          detail: 'Zmierz faktyczny czas rollbacku w laboratorium PRZED oknem (np. `15 minut` na odtworzenie konfiguracji, zbieżność BGP i weryfikację usług). W `120-minutowym` oknie (`00:00–02:00`) odjęcie `15 min` RRTB + `15 min` soak po cofnięciu wyznacza `01:30` jako **niepodważalny Stop Gate** — jeśli o `01:30` testy nie są zielone, natychmiast przerywaj bez dyskusji o „jeszcze 10 minutach”!'
        },
        {
          term: 'Atomowe / czasowe mechanizmy rollbacku (`commit confirmed`, `configure replace`, `archive`)',
          detail: 'Ręczne skrypty cofające `no <linia>` często zawodzą przez kolejność zależności albo odcinają SSH w połowie cofania. Stosuj natywne atomowe rollbacki OS: Junos `commit confirmed 10`, IOS-XE `configure terminal revert timer 10` + `configure replace flash:pre-chg.cfg force`, lub Arista `configure session` + `rollback clean-config`, aby nieosiągalne urządzenie samo się wyleczyło.'
        },
        {
          term: 'Pozmianowe Okno Wygrzewania (Soak Window) i opóźnione awarie',
          detail: 'Ogłoszenie sukcesu 30 sekund po `Established` w BGP przeoczy wygasanie tablic ARP (`4h`), odnowienia dzierżaw DHCP, cykle skanera BGP (`60s`), limity sesji NAT oraz poranny wzrost ruchu! Wymuszaj jawne **15–30-minutowe Okno Wygrzewania** z obserwacją syntetycznych sond, odrzuceń kolejek i logów błędów przed zamknięciem zmiany.'
        }
      ],
      architectureDetails: [
        'Dlaczego „jeszcze 5 minut debugowania” łamie SLA biznesowe: pod presją awarii o `01:40` błąd poznawczy podpowiada inżynierowi, że jest o jedną komendę od naprawy uciążliwego problemu routingu. Jeśli ta komenda zawiedzie o `01:55`, przeprowadzenie rollbacku zajmie 15 minut (`02:10` — awaria w godzinach pracy!) lub zostawi pół-cofniętą konfigurację. Rozdzielenie ról **Wykonawcy** i **Chronometrażysty / Change Leada** gwarantuje obiektywne egzekwowanie Stop Gate.',
        'Testowanie niezależności od kolejności komend podczas rollbacku: przed otwarciem okna sprawdź, czy `configure replace` (IOS-XE) NIE zawiedzie na zależnościach `shutdown` interfejsów, blokadach AAA czy kluczach kryptograficznych (`archive` `path flash:arch`, zweryfikowany przez `show archive config differences`). Na zaporach (Panorama/FortiManager) utrzymuj nazwaną rewizję/migawkę przedzmianową do natychmiastowego przywrócenia.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zaczynaj okna serwisowego na już zdegradowanej parze HA („zaktualizujmy Switch-A, gdy Switch-B ma uszkodzony uplink”), nigdy nie planuj zmiany wymagającej restartu urządzenia przy rollbacku bez wliczenia pełnego czasu POST/rozruchu (`8–12 min` na modułowych Catalyst/Nexus!) do RRTB i nigdy nie zapisuj `running-config` do `startup-config` przed pozytywnym ukończeniem Okna Wygrzewania.',
        'Deterministyczny rollback: wgraj `flash:pre-chg-baseline.cfg` na każde docelowe urządzenie o `T-10 min`, włącz automatyczne timery cofania (`configure terminal revert timer 10` / `commit confirmed 10`) przed ryzykownymi zmianami routingu/ACL, a po wyzwoleniu dowolnego Stop Gate wykonaj natychmiast `configure replace flash:pre-chg-baseline.cfg force` (lub pozwól wygasnąć `commit confirmed`) i powtórz bazową listę testów pyATS/syntetycznych.'
      ],
      cliTitles: [
        'Szablon planu zmiany bez niespodzianek i bramki czasowej Abort Gate (YAML)',
        'Polecenia atomowego rollbacku czasowego (Cisco IOS-XE, Juniper Junos, Arista EOS)'
      ],
      expected: 'Simulated evidence (offline runbook model): `configure terminal revert timer 10` na IOS-XE (lub `commit confirmed 10` na Junos) automatycznie przywraca dokładną przedzmianową konfigurację, gdy błąd ACL/BGP odetnie zarządzanie SSH, natomiast `configure replace flash:pre-chg-baseline.cfg force` deterministycznie cofa częściowe edycje w `< 15 sekund` — bezpiecznie w granicach `15-minutowego` RRTB przed Bramką Zatrzymania `01:30 UTC`.',
      comparisonTable: {
        title: 'Mechanizmy rollbacku na platformach sieciowych',
        headers: ['Platforma', 'Czasowe polecenie auto-powrotu', 'Natychmiastowe ręczne cofnięcie', 'Główna pułapka do uniknięcia'],
        rows: [
          ['Cisco IOS-XE', '`configure terminal revert timer <min>`', '`configure replace flash:pre.cfg force`', 'Brak wcześniejszej konfiguracji `archive` przed użyciem `revert timer`'],
          ['Juniper Junos', '`commit confirmed <min>`', '`rollback 1` + `commit`', 'Przedwczesny `commit` przed zakończeniem zewnętrznych sond usługowych'],
          ['Arista EOS', '`configure session` + `commit timer`', '`rollback clean-config` / `configure replace`', 'Wykonanie `write memory` przed końcem 20-minutowego okna wygrzewania'],
          ['Palo Alto PAN-OS', 'Walidacja commita + migawka Checkpoint', '`load config version` + `commit`', 'Mylenie lokalnego `revert` kandydata z zatwierdzonym stanem Panorama']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Planowane 2-godzinne okno serwisowe kończy się 4-godzinnym przestojem biznesowym w dzień po tym, jak problem z BGP route-map przekroczył zamknięcie okna',
          causes: [
            'Plan zmiany nie zawierał Przećwiczonego Budżetu Czasu Odtwarzania (RRTB) ani Twardej Bramki Zatrzymania (`01:30 UTC`), pozwalając inżynierom diagnozować na żywo do `02:05` — bez czasu na wykonanie i weryfikację rollbacku.'
          ],
          resolution: [
            'Wymuszaj nieprzekraczalną Bramkę Zatrzymania (`Koniec_Okna - RRTB - Soak_Po_Cofnięciu`) pilnowaną przez dedykowanego Chronometrażystę; o Stop Gate natychmiast kończ debugowanie, wykonaj przygotowany rollback `configure replace` / `commit confirmed` i analizuj przyczynę offline po oknie.'
          ]
        },
        {
          symptom: 'O `00:45` zmiana na zaporze/routerze wyglądała na w 100% sprawną, zespół zamknął mostek i poszedł spać, a o `01:15` uderzyły alarmy P1',
          causes: [
            'Zespół zakończył okno od razu po podniesieniu SSH/BGP bez 20-minutowego Okna Wygrzewania — przegapiając opóźnione wygasanie tablic ARP/MAC, odnowienia dzierżaw DHCP lub resety bezczynnych sesji TCP.'
          ],
          resolution: [
            'Wymagaj obowiązkowego 15–30-minutowego Okna Wygrzewania przy obserwacji żywych sygnałów gNMI/Prometheus oraz końcowych testów syntetycznych transakcji przed zapisem `startup-config`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym jest Przećwiczony Budżet Czasu Odtwarzania (RRTB) i jak wyliczyć Twardą Bramkę Zatrzymania (Stop Gate) dla okna serwisowego?',
          a: 'RRTB to empirycznie zmierzony czas potrzebny na pełne wykonanie rollbacku ORAZ weryfikację powrotu usług (włącznie z czasem pełnego restartu, jeśli cofnięcie firmware wymaga rebootu). Odejmij RRTB plus pozmianowy soak (np. `15 min + 15 min = 30 min`) od godziny końca okna (`02:00 UTC` -> Stop Gate = `01:30 UTC`). Każda nierozwiązana usterka o `01:30` uruchamia obowiązkowy natychmiastowy rollback zamiast improwizacji na żywo.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `configure replace flash:pre.cfg force` (lub `commit confirmed`) jest bez porównania bezpieczniejsze od ręcznych skryptów cofających `no ...`?',
          a: 'Ręczne skrypty `no ...` regularnie zacinają się w trakcie wykonywania z powodu kolejności zależności linii, zapomnianych domyślnych podpoleceń lub usuniętych polityk interfejsów — zostawiając urządzenie wpół cofnięte. `configure replace` atomowo wylicza i stosuje dokładny diff semantyczny z powrotem do migawki przedzmianowej, a `revert timer` / `commit confirmed` zadziała automatycznie nawet po utracie SSH.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynier NIGDY nie powinien uruchamiać `write memory` (`copy running startup`), dopóki NIE zakończy się pozmianowe Okno Wygrzewania?',
          a: 'Jeśli ukryty błąd zablokuje SSH/RESTCONF lub po 10 minutach wygrzewania wywoła powolne zakleszczenie pamięci/płaszczyzny sterowania, nietknięty `startup-config` pozwala obsłudze lokalnej albo zdalnemu PDU zrestartować urządzenie twardym wyłączeniem zasilania prosto do czystego stanu sprzed zmiany. Przedwczesny zapis niszczy tę sprzętową drogę ratunku.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zespół powinien odmówić rozpoczęcia wysokoryzykownej zmiany, gdy w chwili `T-0` jeden węzeł pary HA lub jeden zasilacz jest już uszkodzony?',
          a: 'Okna serwisowe celowo zużywają twój operacyjny margines bezpieczeństwa. Start prac przy utraconej nadmiarowości `N-1` oznacza, że dowolna drobna usterka, restart lub nieoczekiwany problem z optyką zamienia się w całkowitą awarię pojedynczego punktu bez bufora przełączenia. Najpierw usuń niesprawny warunek wstępny i przełóż okno.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: opracowanie planu zmiany z budżetem czasu i test czasowego auto-rollbacku',
        objectives: [
          'Wyliczać dokładne Twarde Bramki Zatrzymania na podstawie długości okna, RRTB restartu/rollbacku i wymaganego czasu soak.',
          'Przećwiczyć odzyskiwanie przez `configure terminal revert timer` / `commit confirmed` bez ręcznej ingerencji.'
        ],
        steps: [
          'Dla `90-minutowego` okna (`23:00–00:30`) na aktualizację firmware + BGP Catalyst 9500, gdzie restart trwa `10 min`, a walidacja `10 min`, wylicz dokładną godzinę `hard_stop_abort_gate` (`00:10`).',
          'Na routerze laboratoryjnym (IOS-XE CSR/Cat8000v lub FRR/vJunos) sprawdź konfigurację `archive`, celowo wgraj ACL blokującą SSH wewnątrz `configure terminal revert timer 2`, odczekaj 2 minuty i potwierdź automatyczny powrót SSH.'
        ]
      }
    }
  );
})();
