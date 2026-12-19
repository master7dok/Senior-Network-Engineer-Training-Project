// Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 2 Localization (Subcats 4–5, 15 Topics)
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
    'catc-rest-intent-apis',
    {
      name: 'REST API намірів (Intent APIs), пагінація, async-задачі та безпечна автоматизація',
      summary:
        'Автентифікація `X-Auth-Token` (3600s) + суворий TLS, пагінація з 1-based `offset=1` та звіркою `/count`, опитування `/task/{taskId}`, обмеження `429 Retry-After`, перевірка схем і оффлайн-тестування без `verify=False`.'
    },
    {
      name: 'REST API (Intent APIs), paginacja, zadania async i bezpieczna automatyzacja',
      summary:
        'Uwierzytelnianie `X-Auth-Token` (3600s) + ścisły TLS, paginacja z 1-based `offset=1` i uzgadnianiem `/count`, odpytywanie `/task/{taskId}`, limity `429 Retry-After`, walidacja schematów oraz testy offline bez `verify=False`.'
    }
  );

  regSub(
    'cisco',
    'catc-swim-campaigns',
    {
      name: 'SWIM-кампанії оновлення на 2 000 світчах: Golden Image, хвилі, WAN і відкат',
      summary:
        'Golden Images та Install Mode (`packages.conf`), передумова `>= 2.5x` вільного flash на кожному члені стеку, відокремлення Distribution від Activation над WAN 100M, хвилі для 50 локацій, класифікація збоїв і межі `install rollback`.'
    },
    {
      name: 'Kampanie aktualizacji SWIM dla 2 000 przełączników: Golden Image, fale, WAN i wycofanie',
      summary:
        'Golden Images i Install Mode (`packages.conf`), wymóg `>= 2.5x` wolnego flash na każdym członku stosu, rozdzielenie Distribution od Activation na łączach WAN 100M, fale dla 50 lokalizacji, taksonomia awarii i granice `install rollback`.'
    }
  );

  // =========================================================================
  // 1. catc-api-auth-token-tls-rbac
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-auth-token-tls-rbac',
    {
      title: 'Основи REST у Catalyst Center: простори імен Intent проти Integration, TTL `X-Auth-Token` і суворий TLS',
      designBrief:
        'Безпечна автентифікація на REST-шлюзах Catalyst Center 2.3.7.x / 3.x через `/dna/system/api/v1/auth/token`, проактивне оновлення 3600s JWT-токенів, перевірка сертифікатів Enterprise CA та розмежування RBAC.',
      overview:
        'Catalyst Center надає northbound API через Kong API Gateway у двох групах: **Intent APIs** (`/dna/intent/api/v1|v2/*` для інвентарю, сайтів, здоровʼя, SWIM, шаблонів, топології та Command Runner) і **Integration / Event APIs** (ITSM, вебхуки, підписки на події). Кожен скрипт починається з `POST /dna/system/api/v1/auth/token` (HTTP Basic) для отримання JWT на `3600s` (1 год) у заголовку `X-Auth-Token`. Вимкнення перевірки TLS (`verify=False`) або ігнорування протухання токена через 60 хвилин спричиняє хронічні збої в продакшені.',
      keyConcepts: [
        {
          term: 'Intent APIs проти Integration / System APIs',
          detail: '`/dna/system/api/v1/auth/token` видає токени доступу. `/dna/intent/api/...` опитує та оркеструє стан мережі. Platform Integration/Events APIs звʼязують зовнішні системи (ServiceNow CMDB/Incidents, Splunk, вебхуки) і вимагають активованих пакетів Platform.'
        },
        {
          term: 'Життєвий цикл 1-годинного (3600s) `X-Auth-Token`',
          detail: 'Тривалі збирачі на 4 000 пристроїв, оркестратори SWIM чи аудити, що кешують один стартовий токен без відстеження часу (`> 50 хв`) або обробки HTTP `401`, падають посеред циклу.'
        },
        {
          term: 'Сувора перевірка TLS (ніколи не нормалізуйте `verify=False`)',
          detail: 'Замініть фабричний самопідписаний сертифікат аплаєнса на сертифікат Enterprise CA із VIP IP та FQDN у SAN і явно перевіряйте ланцюг довіри (`verify=os.environ["CATC_CA_BUNDLE"]`) у всіх клієнтах `requests`/`httpx`.'
        }
      ],
      architectureDetails: [
        'Патерн клієнта: тримайте єдиний допоміжний клас `CatClient` із `token_acquired_monotonic`, оновлюючи токен автоматично на позначці `>= 3000s` АБО одноразово при HTTP `401` на Intent-викликах (ліміт `max=1` повтор, щоб не заблокувати сервісний акаунт AD).',
        'Контракт HTTP-методів: `GET` читає стан, `POST` запускає async-задачі (`202` + `taskId`) або створює обʼєкти, `PUT` змінює конфігурацію, `DELETE` виводить ресурси — ніколи не логуйте `Authorization: Basic` чи `X-Auth-Token` у консоль чи SIEM.',
        'Передумова та ризик: використання `verify=False` та `urllib3.disable_warnings()` відкриває паролі й токен `Network-Admin` для перехоплення в сегменті управління.',
        'Детермінований відкат: у разі компрометації негайно перевипустіть паролі/токени в Enterprise Vault і Catalyst Center RBAC та поверніть обовʼязкову перевірку CA bundle у CI/CD-лінтері.'
      ],
      cliTitles: [
        'Продакшн-менеджер токенів Python із перевіркою CA та проактивним оновленням на 50-й хв',
        'Перевірка автентифікації та стану через `curl` із явним Enterprise CA'
      ],
      expected:
        'Simulated evidence: захищений Enterprise CA виклик `POST /dna/system/api/v1/auth/token` отримує JWT на `3600s` для `X-Auth-Token`, проактивно оновлює його до `<=50 хв` і дотримується ізоляції ролей Observer проти Admin.',
      comparisonTable: {
        title: 'Коди відповідей HTTP у Catalyst Center та обробка Auth/RBAC',
        headers: ['Код HTTP', 'Значення у Catalyst Center', 'Правильна реакція клієнта'],
        rows: [
          ['`200 OK`', 'Синхронний запит чи читання задачі успішні', 'Розібрати `response` та перевірити `isError` для `/task`'],
          ['`202 Accepted`', 'Асинхронна операція прийнята (`POST`)', 'Зберегти `response.taskId` та опитувати `/dna/intent/api/v1/task/{taskId}`'],
          ['`401 Unauthorized`', 'Вичерпався TTL `X-Auth-Token` (3600s) або хибні облікові дані', 'Оновити токен ОДИН раз; зупинитися на повторному 401 проти блокування AD'],
          ['`403 Forbidden`', 'Роль RBAC не має прав запису (`Observer` викликає `POST`)', 'Не повторювати; звірити матрицю прав RBAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Тривалий аудит прошивок працює перші 58 хвилин, а на світчі #3,400 падає з HTTP `401 Unauthorized`',
          causes: ['JWT у Catalyst Center діє 3600s (1 год); скрипт взяв один токен на старті без проактивного оновлення чи перехоплення 401.'],
          resolution: ['Відстежуйте `time.monotonic() - issued_at > 3000` (поріг 50 хв) і додайте одноразовий обробник `401 -> re-auth -> retry` для Intent-запитів.']
        },
        {
          symptom: 'Автоматизація блокує сервісний обліковий запис Active Directory `api-cmdb-ro` під час планової зміни пароля',
          causes: ['Тісний цикл повторів бомбардував `POST /auth/token` сотнями запитів із застарілим паролем.'],
          resolution: ['Трактуйте HTTP `401` на самому `/auth/token` як фатальну зупинку (нуль автоматичних ретраїв для Basic auth!).']
        }
      ],
      interviewQA: [
        {
          q: 'Скільки діє `X-Auth-Token` у Catalyst Center і як Python-автоматизація має безпечно обробляти завершення його TTL?',
          a: 'B1-B2: Токен діє 1 годину, тому його оновлюють завчасно або при 401. Детальніше рівня Senior: `POST /dna/system/api/v1/auth/token` видає JWT на `3600s`. Тривалі збирачі проактивно оновлюють його через ~50 хвилин (`3000s`) за монотонним годинником і дозволяють максимум ОДИН реактивний повтор при 401 на Intent-викликах — без циклічних ретраїв на `/auth/token`, щоб не заблокувати акаунт AD.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженерні команди забороняють `verify=False` та `disable_warnings()` в інтеграціях Python із Catalyst Center?',
          a: 'Вимкнення перевірки TLS дозволяє тихе перехоплення облікових даних Basic і токенів `Network-Admin` у мережі управління; VIP/FQDN контролера слід підписати Enterprise PKI та перевіряти через CA bundle.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка різниця між Intent APIs та Integration APIs у Catalyst Center?',
          a: 'Intent APIs (`/dna/intent/api/*`) керують інвентарем, сайтами, здоровʼям, SWIM і шаблонами, тоді як Integration APIs і вебхуки інтегруються з ITSM (ServiceNow), тікетингом і приймачами подій.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому при отриманні HTTP `403 Forbidden` на `POST /cli/read-request` не можна повторювати запит з експоненційною затримкою?',
          a: 'HTTP 403 означає жорстку відмову політики RBAC (наприклад, токен `Observer` викликав `POST`-полер), яка ніколи не минеться при повторах; фіксуйте дефект прав і падайте негайно.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка життєвого циклу токена та помилок RBAC у API Playground',
        objectives: ['Відкрити вкладку Intent API Playground у `#/academy/catalyst-center`'],
        steps: [
          'Оберіть `POST /dna/system/api/v1/auth/token` зі сценарієм `200 OK` та дослідіть структуру JWT.',
          'Перемкніться на `401 Unauthorized (Expired Token)` та `403 Forbidden (RBAC)`, порівнюючи коди та дії.',
          'Перевірте згенерований фрагмент Python із секретами в `os.environ` і `verify=CA_BUNDLE`.'
        ]
      }
    },
    {
      title: 'Podstawy REST w Catalyst Center: przestrzenie Intent vs Integration, TTL `X-Auth-Token` i ścisły TLS',
      designBrief:
        'Bezpieczne uwierzytelnianie w bramce REST Catalyst Center 2.3.7.x / 3.x przez `/dna/system/api/v1/auth/token`, proaktywne odświeżanie 3600s JWT, weryfikacja certyfikatów Enterprise CA i separacja ról RBAC.',
      overview:
        'Catalyst Center udostępnia northbound API przez Kong API Gateway w dwóch grupach: **Intent APIs** (`/dna/intent/api/v1|v2/*` dla inwentarza, lokalizacji, zdrowia, SWIM, szablonów, topologii i Command Runner) oraz **Integration / Event APIs** (ITSM, webhooki, subskrypcje zdarzeń). Każdy skrypt startuje od `POST /dna/system/api/v1/auth/token` (HTTP Basic), pobierając token JWT ważny `3600s` (1 h) w nagłówku `X-Auth-Token`. Wyłączanie TLS (`verify=False`) lub brak odświeżania wygasłego tokenu wywołuje częste awarie produkcyjne.',
      keyConcepts: [
        {
          term: 'Intent APIs vs Integration / System APIs',
          detail: '`/dna/system/api/v1/auth/token` wystawia tokeny dostępowe. `/dna/intent/api/...` pobiera i orkiestruje stan sieci. Platform Integration/Events APIs łączą systemy zewnętrzne (ServiceNow CMDB/Incidents, Splunk, webhooki) i wymagają pakietów Platform.'
        },
        {
          term: 'Cykl życia 1-godzinnego (3600s) `X-Auth-Token`',
          detail: 'Długie kolektory dla 4 000 urządzeń lub kampanie SWIM buforujące jeden startowy token bez kontroli czasu (`> 50 min`) czy obsługi HTTP `401` przerywają działanie w połowie.'
        },
        {
          term: 'Ścisła weryfikacja TLS (nigdy nie normalizuj `verify=False`)',
          detail: 'Zastąp fabryczny certyfikat self-signed certyfikatem Enterprise CA obejmującym VIP IP i FQDN w SAN, a następnie waliduj łańcuch jawnie (`verify=os.environ["CATC_CA_BUNDLE"]`) w klientach `requests`/`httpx`.'
        }
      ],
      architectureDetails: [
        'Wzorzec klienta: utrzymuj jedną klasę sesyjną `CatClient` z `token_acquired_monotonic`, odświeżającą token po `>= 3000s` LUB dokładnie raz po HTTP `401` na wywołaniach Intent (`max=1` próba, by nie zablokować konta AD).',
        'Kontrakt metod HTTP: `GET` odczytuje stan, `POST` uruchamia zadania async (`202` + `taskId`) lub tworzy zasoby, `PUT` modyfikuje konfigurację, `DELETE` usuwa zasoby — nigdy nie loguj `Authorization: Basic` ani `X-Auth-Token` w konsoli czy SIEM.',
        'Warunek wstępny i ryzyko: użycie `verify=False` z `urllib3.disable_warnings()` naraża poświadczenia i tokeny `Network-Admin` na przechwycenie w sieci zarządzania.',
        'Deterministyczne wycofanie: przy kompromitacji natychmiast zrotuj hasła i tokeny w Enterprise Vault oraz RBAC Catalyst Center i przywróć walidację CA bundle w linterze CI/CD.'
      ],
      cliTitles: [
        'Produkcyjny menedżer tokenów Python z weryfikacją CA i odświeżaniem co 50 min',
        'Sprawdzenie uwierzytelniania i zdrowia przez `curl` z jawnym zaufaniem CA'
      ],
      expected:
        'Simulated evidence: wywołanie `POST /dna/system/api/v1/auth/token` z walidacją Enterprise CA pobiera 3600s JWT w `X-Auth-Token`, odświeża go proaktywnie do `<=50 min` i zachowuje izolację RBAC Observer vs Admin.',
      comparisonTable: {
        title: 'Kody odpowiedzi HTTP w Catalyst Center i obsługa Auth/RBAC',
        headers: ['Kod HTTP', 'Znaczenie w Catalyst Center', 'Prawidłowa reakcja klienta'],
        rows: [
          ['`200 OK`', 'Zapytanie synchroniczne lub odczyt zadania powiódł się', 'Odczytaj `response` i sprawdź `isError` dla `/task`'],
          ['`202 Accepted`', 'Operacja asynchroniczna przyjęta (`POST`)', 'Pobierz `response.taskId` i odpytuj `/dna/intent/api/v1/task/{taskId}`'],
          ['`401 Unauthorized`', 'Wygasł `X-Auth-Token` (3600s) lub błędne poświadczenia', 'Odśwież token RAZ; przerwij przy kolejnym 401, aby nie zablokować AD'],
          ['`403 Forbidden`', 'Użytkownik RBAC bez uprawnień zapisu (`Observer` wywołuje `POST`)', 'Nie ponawiaj; zweryfikuj przypisanie roli RBAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Długi audyt firmware działa przez 58 minut, po czym kończy się HTTP `401 Unauthorized` na przełączniku #3,400',
          causes: ['Token JWT wygasa po 3600s (1 h); skrypt pobrał jeden token na starcie bez proaktywnego odświeżenia ani obsługi 401.'],
          resolution: ['Mierz `time.monotonic() - issued_at > 3000` (próg 50 min) i dodaj jednokrotną obsługę `401 -> re-auth -> retry` dla zapytań Intent.']
        },
        {
          symptom: 'Automatyzacja blokuje konto serwisowe Active Directory `api-cmdb-ro` w trakcie rotacji haseł',
          causes: ['Ciasna pętla ponowień wysyłała setki `POST /auth/token` ze starym hasłem.'],
          resolution: ['Traktuj HTTP `401` bezpośrednio na `/auth/token` jako błąd krytyczny bez ponowień dla Basic auth.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak długo ważny jest `X-Auth-Token` w Catalyst Center i jak klient w Pythonie powinien obsługiwać jego wygasanie?',
          a: 'B1-B2: Token działa 1 godzinę, więc trzeba go odświeżyć przed końcem ważności lub po 401. Szczegóły Senior: `POST /dna/system/api/v1/auth/token` wydaje JWT ważny `3600s`. Długie kolektory odświeżają go proaktywnie po ~50 minutach (`3000s`) i dopuszczają maksymalnie JEDNO odnowienie przy 401 na wywołaniach Intent — nigdy nie zapętlając `/auth/token`, aby nie zablokować konta AD.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zespoły produkcyjne zabraniają `verify=False` oraz `disable_warnings()` w skryptach Python dla Catalyst Center?',
          a: 'Wyłączenie weryfikacji TLS umożliwia ciche przechwycenie poświadczeń Basic i tokenów `Network-Admin`; podpisz VIP/FQDN kontrolera przez Enterprise PKI i weryfikuj pakietem CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między Intent APIs a Integration APIs w Catalyst Center?',
          a: 'Intent APIs (`/dna/intent/api/*`) obsługują zapytania i orkiestrację inwentarza, lokalizacji, zdrowia, SWIM oraz szablonów, podczas gdy Integration APIs i webhooki łączą systemy ITSM (ServiceNow) i SIEM.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego po otrzymaniu HTTP `403 Forbidden` na `POST /cli/read-request` nie wolno ponawiać żądania z backoffem?',
          a: 'HTTP 403 oznacza twardą odmowę polityki RBAC (np. rola `Observer` próbująca wywołać `POST`), która nie ustąpi przy ponowieniach; zaloguj brak uprawnień i zakończ natychmiast.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Test cyklu życia tokenu i błędów RBAC w API Playground',
        objectives: ['Otwórz zakładkę Intent API Playground w `#/academy/catalyst-center`'],
        steps: [
          'Wybierz `POST /dna/system/api/v1/auth/token` w scenariuszu `200 OK` i obejrzyj strukturę JWT.',
          'Przełącz na `401 Unauthorized (Expired Token)` oraz `403 Forbidden (RBAC)` i porównaj zalecane akcje.',
          'Sprawdź wygenerowany kod Python weryfikujący sekrety `os.environ` i `verify=CA_BUNDLE`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. catc-api-pagination-offset-count-truncation
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-pagination-offset-count-truncation',
    {
      title: 'Майстерність пагінації API: 1-based `offset`, ліміт `limit <= 500`, звірка `/count` і тихе обрізання',
      designBrief:
        'Усуньте тихе обрізання інвентарю на 500 пристроях через 1-based `offset=1`, межу `limit <= 500`, паритет із `/network-device/count` та детерміноване сортування сторінок.',
      overview:
        'Помилка #1 у скриптах автоматизації Catalyst Center для 2 000+ пристроїв — виклик `GET /dna/intent/api/v1/network-device` **без явного циклу пагінації**! Catalyst Center обмежує видачу **500 записами на запит** (`limit <= 500`) і використовує **індексацію `offset` від одиниці (`offset=1`, далі `501`, `1001`...)**. Крім того, паралельне додавання вузлів без стабільного сортування здатне пропустити комутатор, якщо ви не звіряєте підсумок із `/dna/intent/api/v1/network-device/count`.',
      keyConcepts: [
        {
          term: 'Індексація `offset=1` (проти пастки `offset=0`)',
          detail: 'На відміну від списків Python чи API із нульовим зсувом, Intent APIs Catalyst Center стартують з **`offset=1`**. Передача `offset=0` повертає HTTP 400 або зсунуті вікна; наступні сторінки йдуть кроком `offset += limit` (`1 -> 501 -> 1001`).'
        },
        {
          term: 'Стеля `limit=500` і баланс із таймаутами',
          detail: 'Запит `limit=1000` відхиляється або обмежується до `500`. На завантаженому кластері чи повільному WAN великі JSON-блоки по 500 пристроїв можуть досягти 60s таймауту Kong — зменшення до `limit=100..250` підвищує стабільність.'
        },
        {
          term: 'Авторитативна звірка циклу з `/count`',
          detail: 'Викликайте `GET /dna/intent/api/v1/network-device/count` до/після циклу: якщо `len(collected_ids) < authoritative_count`, переривайте пайплайн з кодом `TRUNCATED_INVENTORY`, а не відправляйте неповні дані в NetBox/ServiceNow!'
        }
      ],
      architectureDetails: [
        'Дедуплікація та порядок: складайте пристрої у словник за UUID `d["id"]` (`seen_by_uuid[d["id"]] = d`) і передавайте стабільне сортування (`sortBy=hostname&order=asc`, де підтримується), щоб зміни між сторінками 2 і 3 не дублювали один світч і не пропустили інший.',
        'Умова зупинки: завершуйте цикл при `len(page) == 0` АБО `len(page) < limit`, після чого перевіряйте `len(collected) >= expected_count`.',
        'Передумова та ризик: ніколи не формуйте дифи на видалення в NetBox/ITSM («прибрати все відсутнє в API»), якщо пагінація впала з HTTP 504 на 6-й сторінці — часткові списки призводять до масового хибного списання.',
        'Детермінований відкат: блокуйте запис у CMDB/NetBox жорсткою перевіркою повноти (`len(collected) >= 0.99 * count` І `0` помилок сторінок) перед будь-якими змінами чи архівацією.'
      ],
      cliTitles: [
        'Безпечний збирач Catalyst Center з пагінацією та звіркою `/count` (Python 3.11+)',
        'Тестова послідовність вікон 1-based пагінації (Simulated)'
      ],
      expected:
        'Simulated evidence: 1-based цикл пагінації (`offset=1`, `limit=500`) зупиняється лише після підтвердження збігу кількості унікальних UUID `len(devices) === GET /network-device/count` (`4 000 == 4 000`), виявляючи тихе обрізання.',
      comparisonTable: {
        title: 'Типові баги пагінації Catalyst Center та їх виправлення',
        headers: ['Патерн помилки', 'Вплив у продакшені', 'Детерміноване виправлення'],
        rows: [
          ['Без циклу `offset`/`limit`', 'Скрипт бере <=500 світчів і тихо ігнорує решту 3 500 пристроїв', 'Цикл `offset = 1`, крок `offset += limit` до порожньої/неповної сторінки'],
          ['Використано `offset=0`', 'HTTP 400 Bad Request або перекриття межі між сторінкою 1 і 2', 'Ініціалізувати суворо `offset = 1` за специфікацією DevNet'],
          ['Запит `limit=5000`', 'HTTP 400 або тихе обмеження до `500`, що рве логіку сторінок', 'Обмежувати `limit <= 500` (`100–250` оптимально під навантаженням)'],
          ['Без звірки з `/count`', 'Таймаут на 4-й сторінці сприймається як повний список; CMDB видаляє 2 500 пристроїв', 'Порівняти зібрані UUID з `/network-device/count` перед синхронізацією']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Синхронізація CMDB постійно бачить рівно 500 пристроїв, хоча GUI Catalyst Center показує 4 000 світчів і AP',
          causes: ['Скрипт робив один непагінований `GET /dna/intent/api/v1/network-device`, впираючись у ліміт однієї сторінки без інкременту `offset`.'],
          resolution: ['Реалізуйте 1-based цикл `offset += limit` (`limit <= 500`) із перевіркою проти `/network-device/count`.']
        },
        {
          symptom: 'Зібрано 3 998 унікальних ID при `count=4000` без жодної HTTP-помилки',
          causes: ['Паралельне завдання Discovery додало/перемістило запис під час збору без стабільного сортування (`sortBy`), змістивши рядки на межі сторінки.'],
          resolution: ['Передавайте детерміноване сортування, де підтримується, та дедуплікуйте за `id` із повтором при розбіжності.']
        }
      ],
      interviewQA: [
        {
          q: 'Як виявити, що REST API експорт із Catalyst Center тихо загубив 1 500 світчів із 2 000?',
          a: 'B1-B2: Звірити фактично завантажену кількість пристроїв з окремим ендпоінтом `/count`. Детальніше рівня Senior: завжди опитуйте `GET /dna/intent/api/v1/network-device/count` поряд із пагінованим циклом (`offset=1, limit<=500`), дедуплікуйте за UUID пристрою і падайте з явною помилкою (`exit 2`), якщо зібрано менше записів до запису в CMDB.',
          difficulty: 'Principal'
        },
        {
          q: 'Що трапиться, якщо Python-скрипт скопіює стандартну пагінацію з нуля (`offset=0`, `offset+=500`) для Intent API Catalyst Center?',
          a: 'Catalyst Center використовує 1-based `offset` (`offset=1` -> `501` -> `1001`). Передача `offset=0` викликає помилку валідації HTTP 400 або зміщення сторінок.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженер може свідомо знизити `limit` з `500` до `200` на великих завантажених кластерах, попри підтримку 500?',
          a: 'Обʼємні записи багатомодульних стеків формують великі JSON-відповіді; зменшення `limit` до `100–250` прискорює кожен HTTP-запит і запобігає `504 Gateway Timeout` на навантажених подах Maglev.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому самої перевірки `len(response) < limit` недостатньо, коли точний розмір парку становить `2 000`, а `limit=500`?',
          a: 'Коли `2000 % 500 == 0`, сторінка 4 (`offset=1501..2000`) ще повертає повні 500 записів, вимагаючи 5-го запиту з `[]`; крім того, якщо 4-та сторінка впаде чи обірветься, порівняння з `/network-device/count` миттєво зловить втрачений хвіст.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення і відлагодження `partial-response` та хибної пагінації в API Playground',
        objectives: ['Відкрити Intent API Playground у `#/academy/catalyst-center`'],
        steps: [
          'Викличте `GET /dna/intent/api/v1/network-device` з `offset=0` і зафіксуйте відмову HTTP `400`.',
          'Запустіть сценарій `partial-response` із `limit=500` і подивіться, як `/count=4000` виявляє 3 500 втрачених вузлів.',
          'Перевірте `GET /dna/intent/api/v1/network-device/count` і звірте точний підсумок `4000`.'
        ]
      }
    },
    {
      title: 'Mistrzostwo paginacji API: 1-based `offset`, limit `limit <= 500`, uzgadnianie `/count` i ciche ucinanie',
      designBrief:
        'Wyeliminuj ciche ucinanie inwentarza na 500 urządzeniach poprzez 1-based `offset=1`, twardy limit `limit <= 500`, parytet z `/network-device/count` i deterministyczne sortowanie stron.',
      overview:
        'Błąd #1 w skryptach automatyzacji Catalyst Center dla ponad 2 000 urządzeń to wywołanie `GET /dna/intent/api/v1/network-device` **bez jawnej pętli paginacji**! Catalyst Center ogranicza odpowiedź do **500 rekordów na żądanie** (`limit <= 500`) i używa **indeksowania `offset` od 1 (`offset=1`, następnie `501`, `1001`...)**. Ponadto równoległe dodanie urządzeń bez stabilnego sortowania może pominąć rekordy, jeśli nie porównasz wyniku z `/dna/intent/api/v1/network-device/count`.',
      keyConcepts: [
        {
          term: 'Indeksowanie `offset=1` (pułapka indeksowania od zera)',
          detail: 'W przeciwieństwie do list Pythona lub wielu API startujących od `offset=0`, Intent API w Catalyst Center zaczyna się od **`offset=1`**. Wysłanie `offset=0` zwraca HTTP 400 lub przesunięte ramki; kolejne strony idą krokiem `offset += limit` (`1 -> 501 -> 1001`).'
        },
        {
          term: 'Limit `limit=500` i kompromis z timeoutami',
          detail: 'Żądanie `limit=1000` zwraca błąd lub zostaje przycięte do `500`. Pod dużym obciążeniem klastra pobieranie ciężkich obiektów JSON po 500 sztuk może trafić na 60s timeout Konga — zmniejszenie do `limit=100..250` poprawia niezawodność.'
        },
        {
          term: 'Autorytatywne uzgadnianie pętli z `/count`',
          detail: 'Odpytaj `GET /dna/intent/api/v1/network-device/count` przed i/lub po pętli: jeśli `len(collected_ids) < authoritative_count`, przerwij potok statusem `TRUNCATED_INVENTORY`, zamiast synchronizować wybrakowane dane do NetBox/ServiceNow!'
        }
      ],
      architectureDetails: [
        'Deterministyczna kolejność i deduplikacja: przechowuj pobrane urządzenia w słowniku po UUID `d["id"]` (`seen_by_uuid[d["id"]] = d`) i podawaj stabilne sortowanie (`sortBy=hostname&order=asc`, gdy dostępne), by zmiany między stroną 2 a 3 nie duplikowały ani nie gubiły przełączników.',
        'Warunek stopu pętli: przerwij przy `len(page) == 0` LUB `len(page) < limit`, a potem zweryfikuj `len(collected) >= expected_count`.',
        'Warunek wstępny i ryzyko: nigdy nie wysyłaj żądań usunięcia do NetBox/ITSM („usuń brakujące w najnowszym zrzucie”), jeśli paginacja ucięła strony lub zwróciła 504 na 6. stronie — grozi to masowym fałszywym wycofaniem sprzętu.',
        'Deterministyczne wycofanie: otocz zapisy CMDB/NetBox asercją kompletności (`len(collected) >= 0.99 * count` ORAZ `0` błędów stron) przed kalkulacją zmian.'
      ],
      cliTitles: [
        'Bezpieczny kolektor paginowany Catalyst Center z weryfikacją `/count` (Python 3.11+)',
        'Sekwencja testowa okien paginacji 1-based (Simulated)'
      ],
      expected:
        'Simulated evidence: pętla paginacji 1-based (`offset=1`, `limit=500`) kończy pracę dopiero po potwierdzeniu zgodności zdeduplikowanych UUID `len(devices) === GET /network-device/count` (`4 000 == 4 000`), wykrywając ciche obcięcie.',
      comparisonTable: {
        title: 'Typowe błędy paginacji Catalyst Center i ich naprawa',
        headers: ['Wzorzec błędu', 'Skutek produkcyjny', 'Deterministyczna poprawka'],
        rows: [
          ['Brak pętli `offset`/`limit`', 'Skrypt pobiera <=500 przełączników i po cichu pomija 3 500 kolejnych', 'Pętla `offset = 1`, krok `offset += limit` aż do pustej/krótszej strony'],
          ['Użycie `offset=0`', 'HTTP 400 Bad Request lub nakładanie się rekordów między stroną 1 i 2', 'Inicjalizuj ściśle `offset = 1` zgodnie ze specyfikacją DevNet'],
          ['Żądanie `limit=5000`', 'Błąd HTTP 400 lub ciche obcięcie do `500` przerywające pętlę', 'Ogranicz `limit <= 500` (`100–250` optymalnie pod obciążeniem)'],
          ['Brak uzgodnienia `/count`', 'Timeout na 4. stronie uznany za całość; CMDB kasuje 2 500 urządzeń', 'Sprawdź liczbę UUID wobec `/network-device/count` przed synchronizacją']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Synchronizacja CMDB widzi stale dokładnie 500 urządzeń, choć GUI Catalyst Center pokazuje 4 000 przełączników i AP',
          causes: ['Skrypt wysyłał pojedyncze zapytanie `GET /dna/intent/api/v1/network-device` bez pętli inkrementującej `offset`.'],
          resolution: ['Wdróż pętlę 1-based `offset += limit` (`limit <= 500`) z weryfikacją wobec `/network-device/count`.']
        },
        {
          symptom: 'Pobrano 3 998 unikalnych ID przy `count=4000` mimo braku błędów HTTP',
          causes: ['Aktywne Discovery wstawiło/przesunęło rekord w trakcie pobierania bez stabilnego sortowania (`sortBy`).'],
          resolution: ['Przekazuj deterministyczne parametry sortowania, gdzie wspierane, deduplikuj po `id` i powtórz przy niezgodności.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak wykryjesz, że eksport REST API z Catalyst Center po cichu pominął 1 500 z 2 000 przełączników?',
          a: 'B1-B2: Porównując liczbę faktycznie pobranych urządzeń z osobnym endpointem `/count`. Szczegóły Senior: zawsze odpytuj `GET /dna/intent/api/v1/network-device/count` obok paginowanego pobierania (`offset=1, limit<=500`), deduplikuj po UUID i zgłaszaj twardy błąd (`exit 2`) przed synchronizacją z CMDB, gdy liczby się nie zgadzają.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy skrypt skopiuje standardową paginację od zera (`offset=0`, `offset+=500`) do Intent API Catalyst Center?',
          a: 'Catalyst Center stosuje indeksowanie 1-based (`offset=1` -> `501` -> `1001`). Wysłanie `offset=0` zwraca błąd HTTP 400 lub przesunięte strony.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynier celowo obniża `limit` z `500` do `200` na dużym obciążonym klastrze mimo wsparcia dla 500?',
          a: 'Rozbudowane rekordy dużych stosów generują wielkie odpowiedzi JSON; zmniejszenie `limit` do `100–250` skraca czas pojedynczego żądania i chroni przed `504 Gateway Timeout` w podach Maglev.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego samo `len(response) < limit` nie wystarcza, jeśli dokładna liczba urządzeń to `2 000`, a `limit=500`?',
          a: 'Gdy `2000 % 500 == 0`, 4. strona (`offset=1501..2000`) wciąż zwraca pełne 500 obiektów i wymaga 5. pustego wywołania `[]`, a w razie błędu na 4. stronie dopiero porównanie z `/network-device/count` wychwyci brakujący ogon.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Odtwarzanie i debugowanie `partial-response` oraz błędnej paginacji w API Playground',
        objectives: ['Zakładka Intent API Playground w `#/academy/catalyst-center`'],
        steps: [
          'Wywołaj `GET /dna/intent/api/v1/network-device` z `offset=0` i potwierdź odrzucenie HTTP `400`.',
          'Uruchom scenariusz `partial-response` z `limit=500` i zobacz, jak `/count=4000` ujawnia 3 500 pominiętych urządzeń.',
          'Wywołaj `GET /dna/intent/api/v1/network-device/count` i zweryfikuj wynik `4000`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. catc-api-core-endpoints-inventory-sites-health
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-core-endpoints-inventory-sites-health',
    {
      title: 'Довідник ключових Intent-ендпоінтів: пристрої, фізичний інвентар, сайти, здоровʼя, топологія та архіви конфігів',
      designBrief:
        'Точно зіставте задокументовані Intent API ендпоінти (`2.3.7.x / 3.1.x`) для пристроїв, інтерфейсів, сайтів, здоровʼя клієнтів/пристроїв, інцидентів, топології та конфігураційних архівів без вгадування схем.',
      overview:
        'Точність критична: URI не можна вгадувати (`networkDevices/count` замість перевіреного `network-device/count`, `/v1/site` проти `/v2/site`). Кожен інженер автоматизації у Catalyst Center 2.3.7.x / 3.1.x спирається на словник **Inventory** (`/network-device`, `/interface`, `/physical-component`), **Hierarchy** (`/site`, `/membership`), **Assurance** (`/device-health`, `/client-health`, `/issues`, `/events`), **Topology** (`/topology/physical-topology`) та **Compliance / Archives**. Завжди звіряйте точні параметри у вбудованому каталозі **`Platform > Developer Toolkit > APIs`**.',
      keyConcepts: [
        {
          term: 'Ендпоінти інвентарю, інтерфейсів та фізичних компонентів',
          detail: 'Список пристроїв: `GET /dna/intent/api/v1/network-device` (`count`: `.../network-device/count`, за ID: `.../network-device/{id}`, за IP: `.../network-device/ip-address/{ipAddress}`). Інтерфейси: `GET /dna/intent/api/v1/interface/network-device/{deviceId}`. Апаратні модулі: `.../network-device/{id}/physical-component`.'
        },
        {
          term: 'Ендпоінти ієрархії, членства та топології',
          detail: 'Сайти: `GET|POST /dna/intent/api/v1/site` (і `/v2/site` із ширшими фільтрами у нових версіях). Пристрої в сайті: `GET /dna/intent/api/v1/membership/{siteId}`. Граф фізичної топології: `GET /dna/intent/api/v1/topology/physical-topology`.'
        },
        {
          term: 'Ендпоінти Assurance, Compliance та архівів конфігурацій',
          detail: 'Здоровʼя: `GET /dna/intent/api/v1/device-health`, `.../client-health`, інциденти `GET /dna/intent/api/v1/issues`. Шляхи архівів конфігів і Compliance (`/network-device-config`, `/compliance`) перевіряйте в Swagger саме вашої версії `2.3.x`/`3.x`.'
        }
      ],
      architectureDetails: [
        'Робочий процес перевірки версії: Catalyst Center містить точну інтерактивну специфікацію OpenAPI/Swagger свого білда в **`Platform > Developer Toolkit > APIs`** — перевіряйте там необовʼязкові фільтри (`siteId`, `deviceRole`, `time`) перед оновленням кластера.',
        'Серверна фільтрація: передача `family=Switches and Hubs` або `platformId=C9300-48UXM` у `/network-device` скорочує обсяг JSON на 50–80%, коли вам не потрібні точки доступу Wi-Fi.',
        'Передумова та ризик: читання відкритих конфігураційних архівів через API оголює SNMP-рядки чи локальні секрети — застосовуйте шифрування, маскування та очищення тимчасових файлів.',
        'Детермінований відкат: тримайте перевірені OpenAPI-контракти в Git разом із юніт-тестами на очікувані ключі (`response[].id`, `managementIpAddress`, `collectionStatus`).'
      ],
      cliTitles: [
        'Карта задокументованих базових Intent API Catalyst Center (2.3.7.x / 3.x)',
        'Вибірковий запит топології та здоровʼя пристроїв (імітований приклад фільтрації)'
      ],
      expected:
        'Simulated evidence: вибіркові фільтровані запити до `/network-device`, `/site`, `/device-health`, `/physical-topology` і `/compliance` витягують компактну телеметрію без зайвого навантаження.',
      comparisonTable: {
        title: 'Вибір API-ендпоінта під інженерне завдання',
        headers: ['Інженерне питання', 'Найкращий API-ендпоінт', 'Ключові поля відповіді'],
        rows: [
          ['Скільки всього пристроїв у парку?', '`GET .../network-device/count`', 'Ціле число `response` (авторитативний підсумок)'],
          ['Які світчі провалили збір даних?', '`GET .../network-device`', '`reachabilityStatus`, `collectionStatus`, `lastUpdated`'],
          ['Де в ієрархії розміщено світч UUID X?', '`GET .../site` + `.../membership/{siteId}`', '`siteHierarchy`, `siteId`, `device[]`'],
          ['Які порти впали по швидкості/дуплексу?', '`GET .../interface/network-device/{id}`', '`portName`, `status`, `speed`, `interfaceType`'],
          ['Чому оцінка сайту впала до 5/10?', '`GET .../issues` + `.../device-health`', '`name`, `severity`, `priority`, `issueOccurrences`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Скрипт отримує `404 Not Found` при виклику `.../networkDevices/count` або `/v1/network-device/vlan/{id}`',
          causes: ['Інженер скопіював вигаданий camelCase шлях з випадкового блогу замість офіційної схеми DevNet OpenAPI.'],
          resolution: ['Звірте точний URI у **Catalyst Center > Platform > Developer Toolkit > APIs** (`/dna/intent/api/v1/network-device/count`).']
        },
        {
          symptom: 'Запит `GET /dna/intent/api/v1/client-health` повертає порожні метрики за вчорашній інтервал',
          causes: ['Мітки часу epoch передано в **секундах** замість **мілісекунд** (`int(time.time() * 1000)`).'],
          resolution: ['Конвертуйте `startTime`/`endTime` виключно у 13-значні мілісекунди Unix epoch (`* 1000`).']
        }
      ],
      interviewQA: [
        {
          q: 'Чому часові запити Assurance (`startTime`, `endTime`) повертають порожні дані, якщо передати стандартні секунди з Python `time.time()`?',
          a: 'B1-B2: Catalyst Center приймає час у мілісекундах, а не в секундах. Детальніше рівня Senior: `time.time()` повертає 10-значний timestamp у секундах (для парсера мілісекунд це 1970 рік!), тоді як API Assurance вимагають 13-значних Unix epoch **мілісекунд** (`int(ts * 1000)`).',
          difficulty: 'Senior'
        },
        {
          q: 'Як уникнути жорсткого вшивання застарілих шляхів під час оновлення Catalyst Center з 2.3.7.x на 3.1.x / 3.2.x?',
          a: 'Звіряйте вбудований каталог **Platform > Developer Toolkit > APIs** та нотатки Release Deprecation перед кожним оновленням, тримаючи адаптери й контрактні тести для `/v1` проти `/v2`.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо аудиторському скрипту передавати серверний фільтр `family="Switches and Hubs"` перед пагінацією, якщо потрібні лише світчі?',
          a: 'Серверна фільтрація прибирає понад 2 000 записів точок доступу Wi-Fi ще на боці контролера, вдвічі зменшуючи кількість сторінок, навантаження на Kong і памʼять скрипту.',
          difficulty: 'Senior'
        },
        {
          q: 'З якого API брати актуальні звʼязки сусідства, щоб не парсити `show cdp neighbors` вручну по кожному комутатору?',
          a: 'Викликайте `GET /dna/intent/api/v1/topology/physical-topology` (та L2/L3 топології) для централізованого JSON-графа `nodes` і `links` з кореляцією CDP/LLDP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кореляція `/network-device/count`, `/site` і `/device-health` у Playground',
        objectives: ['Відкрити API Playground у `#/academy/catalyst-center`'],
        steps: [
          'Виконайте `network-device-count`, `site-list` та `device-health` у Playground.',
          'Спробуйте сценарій `404 unsupported-endpoint`, щоб перевірити явну обробку хибних шляхів URI.',
          'Визначте ключі JSON, що повʼязують UUID комутатора з його сайтом і поточною оцінкою здоровʼя.'
        ]
      }
    },
    {
      title: 'Referencja kluczowych endpointów Intent: urządzenia, fizyczny inwentarz, lokalizacje, zdrowie, topologia i archiwa',
      designBrief:
        'Odwzoruj dokładnie udokumentowane endpointy Intent API (`2.3.7.x / 3.1.x`) dla urządzeń, interfejsów, lokalizacji, zdrowia, incydentów, topologii i archiwów konfiguracji bez zgadywania schematów.',
      overview:
        'Precyzja jest kluczowa: adresów URI nie wolno zgadywać (`networkDevices/count` zamiast poprawnego `network-device/count`, `/v1/site` vs `/v2/site`). Każdy inżynier automatyzacji Catalyst Center 2.3.7.x / 3.1.x korzysta z rdzenia obejmującego **Inventory** (`/network-device`, `/interface`, `/physical-component`), **Hierarchy** (`/site`, `/membership`), **Assurance** (`/device-health`, `/client-health`, `/issues`, `/events`), **Topology** (`/topology/physical-topology`) oraz **Compliance / Archives**. Zawsze weryfikuj parametry w wbudowanym katalogu **`Platform > Developer Toolkit > APIs`**.',
      keyConcepts: [
        {
          term: 'Endpointy inwentarza, interfejsów i komponentów fizycznych',
          detail: 'Lista urządzeń: `GET /dna/intent/api/v1/network-device` (`count`: `.../network-device/count`, po ID: `.../network-device/{id}`, po IP: `.../network-device/ip-address/{ipAddress}`). Interfejsy: `GET /dna/intent/api/v1/interface/network-device/{deviceId}`. Moduły sprzętowe: `.../network-device/{id}/physical-component`.'
        },
        {
          term: 'Endpointy hierarchii, członkostwa i topologii',
          detail: 'Lokalizacje: `GET|POST /dna/intent/api/v1/site` (oraz `/v2/site` z szerszymi filtrami). Członkostwo w lokalizacji: `GET /dna/intent/api/v1/membership/{siteId}`. Graf fizyczny: `GET /dna/intent/api/v1/topology/physical-topology`.'
        },
        {
          term: 'Endpointy Assurance, Compliance i archiwów konfiguracji',
          detail: 'Zdrowie: `GET /dna/intent/api/v1/device-health`, `.../client-health`, incydenty `GET /dna/intent/api/v1/issues`. Dokładne ścieżki `/network-device-config` i Compliance sprawdzaj w Swaggerze uruchomionej wersji `2.3.x`/`3.x`.'
        }
      ],
      architectureDetails: [
        'Weryfikacja wersji: Catalyst Center serwuje interaktywną specyfikację OpenAPI/Swagger dokładnie dla swojego buildu w **`Platform > Developer Toolkit > APIs`** — zawsze sprawdzaj tam parametry opcjonalne przed aktualizacją klastra.',
        'Filtrowanie po stronie serwera: parametry `family=Switches and Hubs` lub `platformId=C9300-48UXM` w `/network-device` redukują rozmiar JSON o 50–80%, gdy nie pobierasz punktów dostępowych Wi-Fi.',
        'Warunek wstępny i ryzyko: pobieranie jawnych archiwów konfiguracji przez API ujawnia ciągi SNMP czy hasła lokalne — stosuj szyfrowanie, maskowanie i usuwanie plików tymczasowych.',
        'Deterministyczne wycofanie: utrzymuj zamrożone kontrakty OpenAPI w Git wraz z testami schematów (`response[].id`, `managementIpAddress`, `collectionStatus`).'
      ],
      cliTitles: [
        'Mapa udokumentowanych podstawowych Intent API Catalyst Center (2.3.7.x / 3.x)',
        'Selektywne odpytywanie topologii i zdrowia urządzeń (symulowany przykład)'
      ],
      expected:
        'Simulated evidence: filtrowane zapytania do `/network-device`, `/site`, `/device-health`, `/physical-topology` oraz `/compliance` pobierają lekką telemetrię bez nadmiarowych zrzutów.',
      comparisonTable: {
        title: 'Dobór endpointu API do celu operacyjnego',
        headers: ['Pytanie inżynierskie', 'Najlepszy endpoint API', 'Kluczowe pola odpowiedzi'],
        rows: [
          ['Ile jest łącznie urządzeń we flocie?', '`GET .../network-device/count`', 'Liczba całkowita `response`'],
          ['Które przełączniki zawiodły podczas kolekcji?', '`GET .../network-device`', '`reachabilityStatus`, `collectionStatus`, `lastUpdated`'],
          ['Do jakiej lokalizacji należy przełącznik UUID X?', '`GET .../site` + `.../membership/{siteId}`', '`siteHierarchy`, `siteId`, `device[]`'],
          ['Które porty spadły z prędkością lub dupleksem?', '`GET .../interface/network-device/{id}`', '`portName`, `status`, `speed`, `interfaceType`'],
          ['Dlaczego ocena lokalizacji spadła do 5/10?', '`GET .../issues` + `.../device-health`', '`name`, `severity`, `priority`, `issueOccurrences`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt dostaje `404 Not Found` dla `.../networkDevices/count` lub `/v1/network-device/vlan/{id}`',
          causes: ['Skopiowano błędny adres camelCase z przypadkowego bloga zamiast oficjalnej dokumentacji DevNet OpenAPI.'],
          resolution: ['Zweryfikuj dokładny URI w **Catalyst Center > Platform > Developer Toolkit > APIs** (`/dna/intent/api/v1/network-device/count`).']
        },
        {
          symptom: 'Wywołanie `GET /dna/intent/api/v1/client-health` zwraca puste metryki dla wczorajszego okna',
          causes: ['Znaczniki czasu epoch przekazano w **sekundach** zamiast **milisekund** (`int(time.time() * 1000)`).'],
          resolution: ['Przelicz `startTime`/`endTime` na 13-cyfrowe milisekundy Unix epoch (`* 1000`).']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zapytania czasowe Assurance (`startTime`, `endTime`) zwracają puste dane po przekazaniu sekund z Pythona `time.time()`?',
          a: 'B1-B2: Catalyst Center wymaga czasu w milisekundach, nie w sekundach. Szczegóły Senior: `time.time()` zwraca 10-cyfrowe sekundy (dla parsera milisekundowego to rok 1970!), natomiast API Assurance oczekują 13-cyfrowych **milisekund** Unix epoch (`int(ts * 1000)`).',
          difficulty: 'Senior'
        },
        {
          q: 'Jak unikasz twardego kodowania przestarzałych ścieżek przy aktualizacjach Catalyst Center 2.3.7.x -> 3.1.x -> 3.2.x?',
          a: 'Sprawdzaj wbudowany katalog **Platform > Developer Toolkit > APIs** i informacje o wycofaniu endpointów przed aktualizacją oraz utrzymuj adaptery z testami kontraktów `/v1` vs `/v2`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego skrypt audytowy powinien filtrować `family="Switches and Hubs"` po stronie serwera przed paginacją, jeśli sprawdza tylko przełączniki?',
          a: 'Filtrowanie po stronie kontrolera usuwa ponad 2 000 obiektów punktów dostępowych Wi-Fi z paginacji, skracając o połowę liczbę wywołań i obciążenie Konga.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie przez API sprawdzisz relacje sąsiedztwa zamiast ręcznego parsowania `show cdp neighbors` na każdym przełączniku?',
          a: 'Odpytaj `GET /dna/intent/api/v1/topology/physical-topology` (oraz topologie L2/L3), otrzymując scentralizowany graf `nodes` i `links` skorelowany przez kontroler.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Korelacja `/network-device/count`, `/site` i `/device-health` w Playground',
        objectives: ['Otwórz API Playground w `#/academy/catalyst-center`'],
        steps: [
          'Uruchom `network-device-count`, `site-list` i `device-health` w Playground.',
          'Wywołaj scenariusz `404 unsupported-endpoint`, aby sprawdzić obsługę niepoprawnych ścieżek URI.',
          'Wskaż pola JSON łączące UUID przełącznika z lokalizacją oraz oceną zdrowia.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. catc-api-async-tasks-polling-command-runner
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-async-tasks-polling-command-runner',
    {
      title: 'Асинхронні операції, Task ID, опитування `/task/{taskId}` та конвеєр Command Runner `/file/{fileId}`',
      designBrief:
        'Побудуйте детермінований конечний автомат опитування async-задач для Command Runner, SWIM, PnP і шаблонів: `202 taskId` -> `GET /task/{taskId}` -> аудит `isError` -> завантаження `/file/{fileId}`.',
      overview:
        'Кожна ресурсомістка чи змінювальна дія в Catalyst Center (**Command Runner** `POST .../cli/read-request`, дистрибуція/активація SWIM, деплой шаблонів, призначення сайтів) виконується **асинхронно**. Контролер одразу повертає **HTTP `202 Accepted` + `taskId`** — а не текст CLI чи результат прошивки! Баги в продакшені виникають, коли скрипти зупиняються на `202`, плутають HTTP `200` на `/task/{taskId}` з успіхом попри **`isError === true`** або не обмежують таймаут опитування.',
      keyConcepts: [
        {
          term: 'Триетапний конвеєр Command Runner (`POST` -> `Task Poll` -> `File Download`)',
          detail: 'Крок 1: `POST /dna/intent/api/v1/network-device-poller/cli/read-request` (`commands`, `deviceUuids`) -> `taskId`. Крок 2: опитувати `GET /dna/intent/api/v1/task/{taskId}` до появи `endTime` (`!isError`), розпарсивши вкладений JSON у полі `progress` для отримання `fileId`. Крок 3: `GET /dna/intent/api/v1/file/{fileId}` повертає масив виводу CLI на кожен UUID!'
        },
        {
          term: '`isError: true` всередині відповіді HTTP `200 OK` задачі',
          detail: 'Опитування `/dna/intent/api/v1/task/{taskId}` майже ЗАВЖДИ дає HTTP `200 OK`, навіть якщо SSH-команда чи SWIM впали! Автоматизація зобовʼязана перевіряти `response.isError === true` та `failureReason`/`progress`.'
        },
        {
          term: 'Пісочниця безпеки Command Runner (лише read-only)',
          detail: 'Command Runner блокує конфігураційні (`conf t`) та деструктивні (`reload`/`write erase`) ключові слова на боці сервера — використовуйте його виключно для діагностичних команд `show`.'
        }
      ],
      architectureDetails: [
        'Розбір `task.response.progress`: у Command Runner Catalyst Center кладе `{"fileId":"..."}` як **JSON-рядок усередині `response.progress`**. Завжди обгортайте `json.loads(progress)` у `try/except`, бо під час роботи чи при збої `progress` містить звичайний текст.',
        'Обмежений дедлайн опитування: ніколи не пишіть `while not endTime:` без жорсткого таймауту (`max_wait_sec = 120` для Command Runner, `1800` для дистрибуції SWIM) та мʼякої паузи (`2s -> 4s -> 8s`, макс. `15s`).',
        'Передумова та ризик: відправка `Command Runner` на `2 000` UUID в одному `POST` забиває VTY-сесії світчів і черги контролера; розбивайте запити пакетами по `50–100` пристроїв.',
        'Детермінований відкат: read-only Command Runner не змінює конфіги; у разі збою чи таймауту `isError=true` логуйте `taskId` і пропустіть залежну обробку для проблемних UUID.'
      ],
      cliTitles: [
        'Повний 3-етапний двигун Python Command Runner (імітація оффлайн-патерну)',
        'Анатомія відповіді Task Polling (рядок `progress` проти `isError: true`)'
      ],
      expected:
        'Simulated evidence: `POST` Command Runner повертає `HTTP 202 + taskId`, опитування коректно виявляє `HTTP 200` з `isError: true`, а завантаження `/file/{fileId}` розбирає CLI JSON по кожному UUID.',
      comparisonTable: {
        title: 'Стани асинхронних задач та рішення автоматизації',
        headers: ['Форма відповіді задачі', 'Статус HTTP', 'Дія автоматизації'],
        rows: [
          ['Початковий `POST` прийнято', '`202 Accepted`', 'Зафіксувати `response.taskId` і запустити обмежений цикл опитування'],
          ['`endTime` відсутній і `isError: false`', '`200 OK`', 'Задача триває; чекати з обмеженим backoff і повторити'],
          ['`isError: true`', '`200 OK`', '**НЕГАЙНИЙ ЗБІЙ**: залогувати `failureReason`/`progress`; не вірити HTTP 200'],
          ['Є `endTime` і `isError: false`', '`200 OK`', 'Витягти `fileId` / `data` / `additionalStatusURL` і завантажити результат']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Пайплайн SWIM пише «SUCCESS» для всіх світчів одразу після POST, але жоден образ не потрапив на flash',
          causes: ['Скрипт перевіряв лише `status_code in (200, 202)` без опитування `/dna/intent/api/v1/task/{taskId}` на помилку валідації чи копіювання.'],
          resolution: ['Реалізуйте суворий цикл `/task/{taskId}`, перевіряючи ОДНОЧАСНО наявність `endTime` та `isError === false`.']
        },
        {
          symptom: 'Скрипт Command Runner падає з `JSONDecodeError`, коли задача зривається раніше часу',
          causes: ['Код безумовно викликав `json.loads(task["progress"])`, тоді як при помилці `progress` містив текстовий рядок замість `{"fileId": "..."}`.'],
          resolution: ['Перевіряйте `if task.get("isError")` ПЕРЕД спробою парсити `progress` і захистіть `json.loads` обробником виключень.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому отримання HTTP `202` і потім HTTP `200` від `/task/{taskId}` НЕ доводить успішне виконання операції в Catalyst Center?',
          a: 'B1-B2: `202` означає лише постановку в чергу, а `/task` повертає `200` навіть для впалих задач (`isError: true`). Детальніше рівня Senior: HTTP `202` повертає тимчасовий `taskId`, а `GET /task/{taskId}` завжди видає `200 OK` як обгортку JSON — тому скрипт МУСИТЬ перевірити `isError === false` І наявність `endTime` перед розбором `fileId`.',
          difficulty: 'Principal'
        },
        {
          q: 'Опишіть 3 точні кроки REST API для збору `show etherchannel summary` на 100 комутаторах через Command Runner.',
          a: '1. `POST /dna/intent/api/v1/network-device-poller/cli/read-request` із командами та батчем `deviceUuids` -> отримати `taskId`. 2. Опитувати `GET /dna/intent/api/v1/task/{taskId}` до `endTime` і `isError=false`, витягнути `fileId` з `response.progress`. 3. Завантажити вивід через `GET /dna/intent/api/v1/file/{fileId}`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому завдання Command Runner на 2 000 світчів слід дробити (напр. по 50 UUID на запит) замість одного POST?',
          a: 'Один POST на 2 000 пристроїв запускає масові паралельні черги SSH усередині Catalyst Center, ризикуючи забити VTY або згенерувати гігантський `/file/{fileId}` за межею таймаутів памʼяті.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Catalyst Center блокує `configure terminal` у Command Runner?',
          a: 'Command Runner навмисно ізольовано як read-only діагностичний полер (`show`-команди); зміни конфігурацій мають іти через Templates, Provisioning або Intent APIs з аудитом і Preview.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відпрацювання потоків `async-accepted` і `async-failed` у API Playground',
        objectives: ['Вкладка Playground у `#/academy/catalyst-center`'],
        steps: [
          'Протестуйте `POST /cli/read-request` у сценарії `async-accepted` (HTTP 202 + `taskId`).',
          'Перейдіть на `GET /task/{taskId}` у режимі `async-failed` і зафіксуйте `HTTP 200` + `isError: true` + `failureReason`.',
          'Простежте, де саме зʼявляється `fileId` у рядку `progress` завершеного Command Runner.'
        ]
      }
    },
    {
      title: 'Operacje asynchroniczne, Task ID, odpytywanie `/task/{taskId}` oraz potok Command Runner `/file/{fileId}`',
      designBrief:
        'Zbuduj deterministyczną maszynę stanów odpytywania zadań async dla Command Runner, SWIM, PnP i szablonów: `202 taskId` -> `GET /task/{taskId}` -> audyt `isError` -> pobranie `/file/{fileId}`.',
      overview:
        'Każda ciężka lub modyfikująca operacja w Catalyst Center (**Command Runner** `POST .../cli/read-request`, dystrybucja/aktywacja SWIM, wdrożenie szablonu, przypisanie lokalizacji) działa **asynchronicznie**. Kontroler od razu zwraca **HTTP `202 Accepted` + `taskId`** — nie wynik CLI czy status aktualizacji! Błędy produkcyjne wynikają z zatrzymania po `202`, traktowania HTTP `200` na `/task/{taskId}` jako sukcesu mimo **`isError === true`** albo braku limitu czasu pętli.',
      keyConcepts: [
        {
          term: 'Trzyetapowy potok Command Runner (`POST` -> `Task Poll` -> `File Download`)',
          detail: 'Etap 1: `POST /dna/intent/api/v1/network-device-poller/cli/read-request` (`commands`, `deviceUuids`) -> `taskId`. Etap 2: odpytywanie `GET /dna/intent/api/v1/task/{taskId}` do `endTime` (`!isError`), parsowanie zagnieżdżonego JSON w `progress` dla `fileId`. Etap 3: `GET /dna/intent/api/v1/file/{fileId}` zwraca wyjście CLI dla każdego UUID.'
        },
        {
          term: '`isError: true` wewnątrz odpowiedzi HTTP `200 OK` zadania',
          detail: 'Odpytywanie `/dna/intent/api/v1/task/{taskId}` niemal ZAWSZE zwraca HTTP `200 OK` nawet przy błędzie polecenia SSH czy SWIM! Automatyzacja musi wprost weryfikować `response.isError === true` i `failureReason`/`progress`.'
        },
        {
          term: 'Piaskownica bezpieczeństwa Command Runner (tylko read-only)',
          detail: 'Command Runner blokuje po stronie serwera słowa konfiguracyjne (`conf t`) oraz destrukcyjne (`reload`/`write erase`); służy wyłącznie do bezpiecznych poleceń `show`.'
        }
      ],
      architectureDetails: [
        'Parsowanie `task.response.progress`: Command Runner zapisuje `{"fileId":"..."}` jako **ciąg JSON w `response.progress`**. Zawsze zabezpieczaj `json.loads(progress)` blokiem `try/except` na wypadek komunikatu tekstowego w trakcie pracy lub błędu.',
        'Ograniczony czas odpytywania: nigdy nie pisz `while not endTime:` bez twardego limitu (`max_wait_sec = 120` dla Command Runner, `1800` dla SWIM) i rosnących przerw (`2s -> 4s -> 8s`, maks. `15s`).',
        'Warunek wstępny i ryzyko: wysłanie `Command Runner` na `2 000` UUID naraz wysyca pule VTY przełączników i wątki kontrolera; dziel zadania na paczki po `50–100` urządzeń.',
        'Deterministyczne wycofanie: Command Runner jest read-only i nie zmienia konfiguracji; przy `isError=true` zaloguj `taskId` i wyklucz wadliwe UUID z dalszej analizy.'
      ],
      cliTitles: [
        'Kompletny 3-etapowy silnik Command Runner w Pythonie (symulowany wzorzec offline)',
        'Anatomia odpowiedzi Task Polling (ciąg `progress` vs `isError: true`)'
      ],
      expected:
        'Simulated evidence: `POST` Command Runner zwraca `HTTP 202 + taskId`, pętla pollingu wykrywa `HTTP 200` z `isError: true`, a pobranie `/file/{fileId}` parsuje wyjście CLI dla każdego UUID.',
      comparisonTable: {
        title: 'Stany zadań asynchronicznych i decyzje automatyzacji',
        headers: ['Kształt odpowiedzi zadania', 'Status HTTP', 'Akcja automatyzacji'],
        rows: [
          ['Początkowy `POST` przyjęty', '`202 Accepted`', 'Zapisz `response.taskId` i wejdź w ograniczoną pętlę pollingu'],
          ['Brak `endTime` i `isError: false`', '`200 OK`', 'Zadanie trwa; odczekaj z limitem backoff i ponów odpytanie'],
          ['`isError: true`', '`200 OK`', '**BŁĄD NATYCHMIASTOWY**: zaloguj `failureReason`/`progress`; nie ufaj HTTP 200'],
          ['Obecne `endTime` i `isError: false`', '`200 OK`', 'Wydobądź `fileId` / `data` / `additionalStatusURL` i pobierz wynik']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Potok SWIM loguje „SUCCESS” dla wszystkich przełączników od razu po POST, ale żaden obraz nie trafił na flash',
          causes: ['Skrypt sprawdzał jedynie `status_code in (200, 202)` bez odpytywania `/dna/intent/api/v1/task/{taskId}` po błąd transferu lub walidacji.'],
          resolution: ['Wdróż rygorystyczną pętlę `/task/{taskId}` sprawdzającą ZARÓWNO `endTime`, jak i `isError === false`.']
        },
        {
          symptom: 'Skrypt Command Runner rzuca `JSONDecodeError` przy każdym niepowodzeniu zadania',
          causes: ['Kod bezwarunkowo wywoływał `json.loads(task["progress"])`, gdy przy błędzie `progress` zawierał zwykły tekst.'],
          resolution: ['Sprawdź `if task.get("isError")` PRZED parsowaniem `progress` i osłoń `json.loads` obsługą wyjątków.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego otrzymanie HTTP `202` i potem HTTP `200` z `/task/{taskId}` NIE dowodzi sukcesu operacji w Catalyst Center?',
          a: 'B1-B2: `202` oznacza jedynie zakolejkowanie, a `/task` zwraca `200` również dla nieudanych zadań (`isError: true`). Szczegóły Senior: `202` zwraca tylko placeholder `taskId`, zaś `GET /task/{taskId}` raportuje `200 OK` jako kopertę JSON — skrypt MUSI sprawdzić `isError === false` ORAZ obecność `endTime` przed parsowaniem `fileId`.',
          difficulty: 'Principal'
        },
        {
          q: 'Omów 3 dokładne kroki REST API potrzebne do zebrania `show etherchannel summary` na 100 przełącznikach przez Command Runner.',
          a: '1. `POST /dna/intent/api/v1/network-device-poller/cli/read-request` z listą komend i paczką `deviceUuids` -> `taskId`. 2. Odpytywanie `GET /dna/intent/api/v1/task/{taskId}` aż pojawi się `endTime` przy `isError=false`, odczyt `fileId` z `response.progress`. 3. Pobranie wyniku przez `GET /dna/intent/api/v1/file/{fileId}`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zadania Command Runner na 2 000 przełączników należy porcjować (np. po 50 UUID) zamiast jednego POST?',
          a: 'Pojedynczy POST na 2 000 urządzeń tworzy równoległe kolejki SSH na kontrolerze, ryzykując wyczerpanie sesji VTY lub gigantyczny plik `/file/{fileId}` przekraczający limity pamięci i czasu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Catalyst Center blokuje `configure terminal` wewnątrz Command Runner?',
          a: 'Command Runner jest celowo ograniczony do bezpiecznej diagnostyki read-only (`show`); zmiany konfiguracji muszą przechodzić przez Templates, Provisioning lub dedykowane API z podglądem zmian.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Prześledzenie przepływów `async-accepted` i `async-failed` w API Playground',
        objectives: ['Zakładka Playground w `#/academy/catalyst-center`'],
        steps: [
          'Przetestuj `POST /cli/read-request` w scenariuszu `async-accepted` (HTTP 202 + `taskId`).',
          'Przełącz na `GET /task/{taskId}` w wariancie `async-failed` i zweryfikuj `HTTP 200` + `isError: true` + `failureReason`.',
          'Sprawdź miejsce pojawiania się `fileId` w polu `progress` zakończonego Command Runnera.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. catc-api-rate-limits-backoff-timeouts-retries
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-rate-limits-backoff-timeouts-retries',
    {
      title: 'Обмеження частоти (`429`), jittered exponential backoff, таймаути запитів і ідемпотентні повтори',
      designBrief:
        'Захистіть шлюз Kong у Catalyst Center та пули VTY світчів через дотримання `429 Retry-After`, експоненційну затримку із джитером, жорсткий ліміт спроб і контроль ідемпотентності запису.',
      overview:
        'Агресивні паралельні сплески з Nornir чи Jenkins на Kong API Gateway у Catalyst Center миттєво викликають **HTTP `429 Too Many Requests` (`Retry-After`)** або **HTTP `503/504`** під піковим навантаженням інвентарю й Assurance. Ба більше, наївні цикли повторів *без джитера* синхронізують усі потоки на одночасний штурм («thundering herd»), а сліпе повторення неідемпотентних `POST` (створення сайту чи активація SWIM) дублює задачі!',
      keyConcepts: [
        {
          term: 'Ліміти шлюзу Kong і бюджет паралельності',
          detail: 'Catalyst Center обмежує частоту на рівні Kong (`~100–250 req/min` залежно від родини ендпоінтів і версії — не хардкодьте єдине магічне число; адаптуйтесь за `429` + `Retry-After`!). Тримайте пули воркерів у Python у межах `<= 4–8` паралельних запитів.'
        },
        {
          term: 'Формула експоненційного backoff із джитером',
          detail: 'При `429` чи тимчасових `502/503/504` спершу поважайте заголовок `Retry-After`, інакше чекайте `min(max_delay, base * 2^attempt) + random.uniform(0, jitter)` до ліміту `max_retries=5` — і ніколи не повторюйте `400/403/404`!'
        },
        {
          term: 'Розділення ідемпотентності (безпечний `GET` проти обережного `POST`)',
          detail: 'Повтор `GET /network-device` після 503 є абсолютно безпечним. Повтор `POST /site` або `POST /image/activation` після таймауту може створити дубль задачі, якщо спершу не перевірити поточний стан!'
        }
      ],
      architectureDetails: [
        'Явний кортеж `timeout=(connect_sec, read_sec)`: завжди передавайте таймаути (`timeout=(5, 30)`) у Python `requests`. Виклик без `timeout` вічно підвішує потік, якщо міжмережевий екран тихо відкидає пакети.',
        'Передумова та ризик: запуск `ThreadPoolExecutor(max_workers=50)` проти контролера в робочий час сповільнює логіни в GUI і поди прийому телеметрії Assurance.',
        'Детермінований відкат: обмежуйте повтори (`<= 5`), повторюйте лише `[429, 502, 503, 504]` і логуйте `Retry-After`, щоб підлаштовувати розклад CI/CD.'
      ],
      cliTitles: [
        'Відмовостійка обгортка HTTP із `Retry-After`, джитером і захистом ідемпотентності',
        'Матриця рішень щодо повторюваності HTTP-статусів'
      ],
      expected:
        'Simulated evidence: клієнтська обгортка API поважає `Retry-After` і jittered exponential backoff виключно для ідемпотентних `429/502/503/504`, миттєво падаючи на `400/401/403/404`.',
      comparisonTable: {
        title: 'Наївний цикл проти корпоративної стійкої обгортки',
        headers: ['Вимір', 'Наївний скрипт `while True`', 'Продакшн-обгортка клієнта'],
        rows: [
          ['**Таймаут HTTP**', 'Відсутній (висить вічно на розриві TCP)', 'Кортеж `timeout=(5, 30)` connect/read'],
          ['**Обробка HTTP 429**', 'Миттєвий цикл -> DoS на Kong', 'Враховує `Retry-After` + jitter `2^n`, макс. 5 спроб'],
          ['**Обробка HTTP 400/404**', 'Витрачає 5 марних спроб', 'Падає миттєво на детермінованій помилці запиту'],
          ['**Таймаут POST (504)**', 'Сліпо повторює мутуючий запит', 'Спершу перевіряє останні `/task` чи цільовий стан']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нічний колектор Jenkins для NetBox ловить лавину HTTP `429` і падає за перевищенням очікування',
          causes: ['Скрипт підняв 32 потоки, одночасно опитуючи `/interface/network-device/{id}` на 2 000 світчів і перевищивши квоту Kong.'],
          resolution: ['Зменште паралельність (`<= 4` воркерів), увімкніть `resilient_get()` з `Retry-After` + джитером та інкрементально кешуйте інтерфейси.']
        },
        {
          symptom: 'Обробник повторів створив дублікати сайтів або запустив дві паралельні черги Command Runner після `504 Gateway Timeout`',
          causes: ['Клієнт повторив `POST`, хоча Maglev уже поставив перший `POST` у внутрішню чергу перед таймаутом шлюзу.'],
          resolution: ['Обережно поводьтеся з таймаутами `POST`: спершу перевірте `/dna/intent/api/v1/task?startTime=...` або `GET /site`.']
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається, коли Python-клієнт ігнорує `429 Retry-After` і повторює запити в циклі, і як джитер запобігає ефекту натовпу?',
          a: 'B1-B2: Миттєві повтори перевантажують API-шлюз і подовжують тротлінг. Детальніше рівня Senior: повтори без паузи тримають Kong під `429`, а фіксований backoff (`2s, 4s, 8s`) знову зводить 20 воркерів в одну й ту саму секунду. Випадковий **джитер** розподіляє навантаження в часі, а `Retry-After` дає шлюзу відновити квоту.',
          difficulty: 'Senior'
        },
        {
          q: 'Які коди помилок HTTP НІКОЛИ не варто повторювати без змін у клієнті Catalyst Center API?',
          a: '`400` Bad Request (хибні параметри), `403` Forbidden (брак прав RBAC) і `404` Not Found (невірний шлях/ресурс) є постійними помилками, які впадуть однаково при кожному повторі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому повтор `POST` після `504 Gateway Timeout` принципово ризикованіший за повтор `GET`?',
          a: '`504` означає, що Kong не дочекався відповіді від бекенд-пода Maglev — отже, бекенд міг уже прийняти й запустити мутацію! Сліпий повтор `POST` задвоює зміни; спершу перевірте `/task` або цільовий стан.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому всі виклики Python `requests` повинні мати кортеж `timeout=(5, 30)` замість налаштувань за замовчуванням?',
          a: 'Типово `python-requests` не має таймауту (`timeout=None`), тому напіввідкритий сокет або тихе скидання пакетів фаєрволом назавжди підвісить автоматизацію.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання `429 Rate Limit` і `504 Timeout` в інтерактивному API Playground',
        objectives: ['Відкрити API Playground у `#/academy/catalyst-center`'],
        steps: [
          'Запустіть сценарій `rate-limit` і перегляньте відповідь HTTP `429` + заголовок `Retry-After: 5`.',
          'Перемкніться на `timeout` (`504`) і порівняйте безпечне відновлення `GET` із перевіркою ідемпотентності `POST`.',
          'Перевірте межі джитера `resilient_get()` в оффлайн-скрипті.'
        ]
      }
    },
    {
      title: 'Limity zapytań (`429`), exponential backoff z jitterem, timeouty i idempotentne ponawianie',
      designBrief:
        'Chroń bramkę Kong w Catalyst Center oraz pule VTY przełączników przez honorowanie `429 Retry-After`, wykładniczy backoff z jitterem, twardy limit prób i kontrolę idempotentności zapisów.',
      overview:
        'Gwałtowne serie równoległych zapytań z Nornira czy Jenkinsa do Kong API Gateway wywołują **HTTP `429 Too Many Requests` (`Retry-After`)** lub **HTTP `503/504`** pod obciążeniem. Co gorsza, naiwne pętle ponowień *bez jittera* synchronizują wątki do jednoczesnego uderzenia („thundering herd”), a ślepe ponawianie nieidempotentnych żądań `POST` (tworzenie lokalizacji czy aktywacja SWIM) dubluje zadania!',
      keyConcepts: [
        {
          term: 'Limity bramki Kong i budżet współbieżności',
          detail: 'Catalyst Center limituje ruch na bramce Kong (`~100–250 req/min` zależnie od endpointu i wersji — nie koduj na sztywno jednej liczby; reaguj na `429` + `Retry-After`!). Ograniczaj pule workerów Pythona do `<= 4–8` wątków.'
        },
        {
          term: 'Wzór exponential backoff z jitterem',
          detail: 'Przy `429` lub przejściowych `502/503/504` respektuj najpierw nagłówek `Retry-After`, a w innym razie odczekuj `min(max_delay, base * 2^attempt) + random.uniform(0, jitter)` do limitu `max_retries=5` — nigdy nie ponawiaj `400/403/404`!'
        },
        {
          term: 'Separacja idempotentności (bezpieczny `GET` vs ostrożny `POST`)',
          detail: 'Ponowienie `GET /network-device` po HTTP 503 jest całkowicie bezpieczne. Ponowienie `POST /site` lub `POST /image/activation` po timeoucie grozi duplikatem zadania, jeśli najpierw nie sprawdzisz bieżącego stanu!'
        }
      ],
      architectureDetails: [
        'Jawna krotka `timeout=(connect_sec, read_sec)`: zawsze przekazuj limity (`timeout=(5, 30)`) w Python `requests`. Brak timeoutu zawiesza wątek na stałe przy cichym odrzucaniu pakietów przez zaporę.',
        'Warunek wstępny i ryzyko: uruchomienie `ThreadPoolExecutor(max_workers=50)` w godzinach pracy dławi logowania GUI i pody zbierania Assurance.',
        'Deterministyczne wycofanie: ogranicz liczbę prób (`<= 5`), ponawiaj tylko `[429, 502, 503, 504]` i loguj `Retry-After`, aby dostosować harmonogram CI/CD.'
      ],
      cliTitles: [
        'Odporny wrapper HTTP z `Retry-After`, jitterem i ochroną idempotentności',
        'Macierz decyzji o ponawialności statusów HTTP'
      ],
      expected:
        'Simulated evidence: wrapper API respektuje `Retry-After` oraz backoff z jitterem wyłącznie dla idempotentnych odpowiedzi `429/502/503/504`, natychmiast przerywając przy `400/401/403/404`.',
      comparisonTable: {
        title: 'Naiwna pętla vs odporny wrapper produkcyjny',
        headers: ['Wymiar', 'Naiwny skrypt `while True`', 'Produkcyjny wrapper klienta'],
        rows: [
          ['**Timeout HTTP**', 'Pominięty (wisi wiecznie przy zerwanym TCP)', 'Granice `timeout=(5, 30)` dla connect/read'],
          ['**Obsługa HTTP 429**', 'Natychmiastowa pętla -> przeciążenie Konga', 'Respektuje `Retry-After` + jitter `2^n`, maks. 5 prób'],
          ['**Obsługa HTTP 400/404**', 'Marnuje 5 bezcelowych prób', 'Natychmiastowy błąd przy deterministycznej odmowie'],
          ['**Timeout POST (504)**', 'Wysyła mutację ponownie na ślepo', 'Najpierw sprawdza ostatnie `/task` lub stan docelowy']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nocny kolektor Jenkins dla NetBox dostaje falę HTTP `429` i kończy się błędem po przekroczeniu czasu',
          causes: ['Skrypt uruchomił 32 równoległe wątki odpytujące `/interface/network-device/{id}` na 2 000 przełączników naraz, wysycając limity Konga.'],
          resolution: ['Zmniejsz współbieżność (`<= 4` wątki), włącz `resilient_get()` z `Retry-After` + jitterem i buforuj stabilne migawki interfejsów.']
        },
        {
          symptom: 'Mechanizm ponowień utworzył duplikaty lokalizacji lub dwa zadania Command Runner po `504 Gateway Timeout`',
          causes: ['Klient ponowił `POST`, mimo że Maglev zdążył zakolejkować pierwsze żądanie przed timeoutem bramki.'],
          resolution: ['Traktuj timeouty `POST` ostrożnie: sprawdź `/dna/intent/api/v1/task?startTime=...` lub `GET /site` przed ponownym wysłaniem mutacji.']
        }
      ],
      interviewQA: [
        {
          q: 'Co się dzieje, gdy klient Pythona ignoruje `429 Retry-After` i ponawia w pętli, i jak jitter zapobiega efektowi stada?',
          a: 'B1-B2: Natychmiastowe ponowienia przeciążają bramkę API i wydłużają blokadę. Szczegóły Senior: pętle bez przerwy utrzymują odrzucenia `429`, a deterministyczny backoff (`2s, 4s, 8s`) nadal zderza 20 wątków w tej samej sekundzie. Losowy **jitter** rozprasza próby w czasie, a `Retry-After` pozwala Kongowi odnowić limity.',
          difficulty: 'Senior'
        },
        {
          q: 'Których kodów błędów HTTP NIGDY nie wolno ponawiać bez zmian w kliencie Catalyst Center API?',
          a: '`400` Bad Request (błędne parametry), `403` Forbidden (brak roli RBAC) i `404` Not Found (zły URI/zasób) to trwałe błędy logiczne lub uprawnień, które zawiodą przy każdej próbie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego ponowienie żądania `POST` po `504 Gateway Timeout` jest dużo bardziej ryzykowne niż ponowienie `GET`?',
          a: '`504` oznacza timeout Konga podczas oczekiwania na pod Maglev — backend mógł mimo to przyjąć i uruchomić zmianę! Ponowny `POST` dubluje wykonanie; najpierw sprawdź `/task` lub stan docelowy.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego każde wywołanie `requests` w Pythonie musi przekazywać krotkę `timeout=(5, 30)`?',
          a: 'Domyślnie `python-requests` ma `timeout=None` (nieskończony), więc ciche wycięcie pakietów przez firewall na stałe zamrozi proces automatyzacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Symulacja `429 Rate Limit` i `504 Timeout` w interaktywnym API Playground',
        objectives: ['API Playground w `#/academy/catalyst-center`'],
        steps: [
          'Uruchom scenariusz `rate-limit` i sprawdź status HTTP `429` wraz z nagłówkiem `Retry-After: 5`.',
          'Przełącz na `timeout` (`504`) i porównaj bezpieczne ponowienie `GET` z kontrolą idempotentności `POST`.',
          'Sprawdź granice jittera funkcji `resilient_get()` w skrypcie offline.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. catc-api-versioning-schema-validation-compat
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-versioning-schema-validation-compat',
    {
      title: 'Версіонування API (`v1` проти `v2`), життєвий цикл депрекації, валідація схем і зворотна сумісність',
      designBrief:
        'Захистіть автоматизацію Catalyst Center від оновлень контролера через перевірку JSON-контрактів, безпечну обробку `null`/опційних ключів і відстеження змін між `/v1` та `/v2`.',
      overview:
        'У міру еволюції Catalyst Center з 2.3.7.x -> 3.1.x -> 3.2.x -> 3.3.x Cisco переводить частину ресурсів із `/dna/intent/api/v1/` на `/dna/intent/api/v2/` (зокрема Site / Design / Issue) і часом повертає `null` для незібраних полів обладнання. Скрипти з прямим індексуванням словників (`dev["serialNumber"].split(",")`) падають через єдине поле `None`!',
      keyConcepts: [
        {
          term: 'Захисний розбір схеми (`.get()` і приведення `null`)',
          detail: 'Коли світч `Unreachable` або не завершив збір, Catalyst Center часто віддає `"serialNumber": null` чи опускає необовʼязкові поля. Запис `(dev.get("serialNumber") or "").split(",")` запобігає аваріям `AttributeError`.'
        },
        {
          term: 'Відстеження депрекації ендпоінтів (`v1` проти `v2` та Release Notes)',
          detail: 'Перед оновленням Catalyst Center звіряйте застарілі API у Release Notes і DevNet Changelog; ізолюйте сирі шляхи за тонкими адаптерами.'
        },
        {
          term: 'Тести контрактів / схем у CI',
          detail: 'Перевіряйте очікувані типи (`isinstance(payload.get("response"), list)`, наявність `id`, `hostname`, `managementIpAddress`) на вході, а не посеред запису в CMDB.'
        }
      ],
      architectureDetails: [
        'Конверт версії: кожна JSON-відповідь Catalyst Center містить `"version": "1.0"` поруч із `"response"`. Зчитуйте версію кластера на старті сесії, щоб адаптери коректно працювали на різнорідному парку (EMEA на 2.3.7.x, AMER на 3.2.x).',
        'Передумова та ризик: ігнорування заголовків `Deprecation` або дрейфу схем при міграції з 2.3.7.x на 3.2.x раптово ламає синхронізацію ServiceNow і NetBox наступного ранку.',
        'Детермінований відкат: проганяйте read-only контрактні тести на збережених оффлайн-фікстурах І стендовому кластері до оновлення продуктивного контролера.'
      ],
      cliTitles: [
        'Захисний валідатор JSON-контракту з підтримкою `null` (Python 3.11+)',
        'Оффлайн-перевірка контракту на `null` та відсутні поля'
      ],
      expected:
        'Simulated evidence: null-безпечний валідатор схеми на Python коректно обробляє `null` у `softwareVersion`/`serialNumber` для пристроїв `Uncollected` і завчасно фіксує дрейф `v1` проти `v2`.',
      comparisonTable: {
        title: 'Крихкий код проти захисного продакшн-патерну',
        headers: ['Патерн', 'Поведінка при `null` чи зміні схеми', 'Захисний патерн'],
        rows: [
          ['`dev["softwareVersion"].startswith("17.")`', 'Кидає `AttributeError` при `null`', '`(dev.get("softwareVersion") or "").startswith("17.")`'],
          ['Припущення, що `"response"` завжди `list`', 'Ламається на словнику лічильників/помилок', 'Явна перевірка `isinstance(body.get("response"), list)`'],
          ['Відсутній аудит депрекацій перед апгрейдом', 'Перехід на 3.x ламає виклик `/v1`', 'Звірка Release Notes + контрактні тести у стейджингу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нічний збирач падає з `TypeError: object of type NoneType has no len()` ЛИШЕ тоді, коли один філіальний світч втрачає WAN',
          causes: ['Скрипт напряму звертався до `dev["serialNumber"]`; для вузла `Unreachable` Catalyst Center повернув `"serialNumber": null`.'],
          resolution: ['Використовуйте `parse_device_record()` із безпечним зведенням `null` всюди для залежних від збору полів.']
        },
        {
          symptom: 'Після оновлення Catalyst Center до 3.2.x старий скрипт звітності отримує `404` або змінені поля ієрархії сайтів',
          causes: ['Застарілий v1-шлях або поле було виведено в новому релізі без оновлення адаптера на схему v2.'],
          resolution: ['Перевірте актуальний шлях у Platform > Developer Toolkit > APIs і оновіть шар адаптера з тестом схеми.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому JSON-скрипти інвентаризації Catalyst Center раптово падають на `serialNumber` чи `softwareVersion` через тижні стабільної роботи?',
          a: 'B1-B2: Недосяжні або частково опитані світчі повертають `null` замість рядків. Детальніше рівня Senior: коли пристрій втрачає звʼязок або обривається збір, поля на кшталт `serialNumber` серіалізуються як JSON `null` (`None` у Python). Захисний парсинг (`or ""`) і валідатори контрактів не дають одному проблемному вузлу вбити збір для 4 000 пристроїв.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно підтримувати різницю між `v1` і `v2` ендпоінтами при одночасній роботі кластерів 2.3.7.x та 3.x?',
          a: 'Визначайте версію платформи на старті сесії, ховайте сирі URI за адаптерами та тестуйте контракти проти збережених JSON-фікстур у CI перед викаткою в продакшн.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому небезпечно тихо підміняти порожніми рядками відсутні обовʼязкові ключі (`id`, `hostname`, `managementIpAddress`)?',
          a: 'Маскування відсутності первинних ідентифікаторів приховує зміну API-схеми та плодить «осиротілі» порожні записи в CMDB; чітко розділяйте обовʼязкові первинні ключі (падати відразу) й опційні телеметричні поля.',
          difficulty: 'Senior'
        },
        {
          q: 'Де подивитися точні схеми JSON та застарілі ендпоінти саме для вашого поточного патчу Catalyst Center?',
          a: 'Відкрийте в GUI **Platform > Developer Toolkit > APIs** — він віддає привʼязану до конкретної збірки інтерактивну специфікацію OpenAPI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Валідація захисного парсингу JSON на фікстурах з `null` та дрейфом схем',
        objectives: ['Оффлайн JSON-фікстура з `null`-полями та відсутніми ключами'],
        steps: [
          'Передайте імітований недосяжний світч із `serialNumber: null` у `parse_device_record()`.',
          'Переконайтеся, що відсутній `hostname` підіймає `ValueError`, тоді як `null` у `softwareVersion` безпечно стає `UNKNOWN_UNCOLLECTED`.',
          'Огляньте сценарій `unsupported-endpoint` в API Playground.'
        ]
      }
    },
    {
      title: 'Wersjonowanie API (`v1` vs `v2`), cykl wycofywania, walidacja schematów i kompatybilność wsteczna',
      designBrief:
        'Uodpornij automatyzację Catalyst Center na aktualizacje kontrolera poprzez walidację kontraktów JSON, bezpieczną obsługę wartości `null` i śledzenie zmian `/v1` na `/v2`.',
      overview:
        'W kolejnych wydaniach Catalyst Center 2.3.7.x -> 3.1.x -> 3.2.x -> 3.3.x Cisco przenosi wybrane endpointy z `/dna/intent/api/v1/` do `/dna/intent/api/v2/` (np. Site / Design / Issue) i zwraca `null` dla niepobranych atrybutów sprzętowych. Skrypty z twardym indeksowaniem (`dev["serialNumber"].split(",")`) wywracają się przez pojedyncze pole `None`!',
      keyConcepts: [
        {
          term: 'Defensywne parsowanie schematu (`.get()` i konwersja `null`)',
          detail: 'Gdy przełącznik ma status `Unreachable` lub jest w trakcie kolekcji, API zwraca często `"serialNumber": null` albo pomija opcjonalne klucze. Zapis `(dev.get("serialNumber") or "").split(",")` eliminuje błędy `AttributeError`.'
        },
        {
          term: 'Śledzenie wycofań endpointów (`v1` vs `v2` i Release Notes)',
          detail: 'Przed aktualizacją Catalyst Center porównuj wycofywane API w Release Notes i DevNet Changelog; utrzymuj jawne adaptery endpointów.'
        },
        {
          term: 'Testy kontraktowe w CI',
          detail: 'Waliduj typy na wejściu (`isinstance(payload.get("response"), list)`, obecność `id`, `hostname`, `managementIpAddress`) zanim skrypt ruszy z zapisem do CMDB.'
        }
      ],
      architectureDetails: [
        'Koperta wersji: każda odpowiedź JSON niesie `"version": "1.0"` obok `"response"`. Odczytuj wersję klastra przy starcie sesji, aby adaptery bezpiecznie działały w środowisku mieszanym (EMEA 2.3.7.x, AMER 3.2.x).',
        'Warunek wstępny i ryzyko: ignorowanie nagłówków `Deprecation` lub dryfu schematów przed migracją z 2.3.7.x na 3.2.x psuje poranne synchronizacje ServiceNow i NetBox.',
        'Deterministyczne wycofanie: uruchamiaj testy kontraktowe read-only na zapisanych fiksturach offline ORAZ klastrze testowym przed aktualizacją produkcji.'
      ],
      cliTitles: [
        'Defensywny walidator kontraktu JSON odporny na `null` (Python 3.11+)',
        'Test kontraktu offline sprawdzający pola `null` i braki kluczy'
      ],
      expected:
        'Simulated evidence: odporny na `null` walidator w Pythonie bezpiecznie obsługuje puste `softwareVersion`/`serialNumber` z urządzeń `Uncollected` i wcześnie wykrywa zmiany `v1` vs `v2`.',
      comparisonTable: {
        title: 'Kruchy wzorzec vs defensywny kod produkcyjny',
        headers: ['Wzorzec', 'Zachowanie przy `null` / zmianie', 'Wzorzec defensywny'],
        rows: [
          ['`dev["softwareVersion"].startswith("17.")`', 'Rzuca `AttributeError` przy `null`', '`(dev.get("softwareVersion") or "").startswith("17.")`'],
          ['Założenie, że `"response"` to zawsze `list`', 'Pęka na słowniku licznika lub błędu', 'Jawne sprawdzenie `isinstance(body.get("response"), list)`'],
          ['Brak audytu wycofań przed aktualizacją', 'Przejście na 3.x psuje wywołanie `/v1`', 'Analiza Release Notes + testy kontraktów na stagingu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nocny kolektor przerywa z `TypeError: object of type NoneType has no len()` TYLKO wtedy, gdy jeden oddział traci WAN',
          causes: ['Skrypt indeksował wprost `dev["serialNumber"]`; Catalyst Center zwrócił `"serialNumber": null` dla urządzenia `Unreachable`.'],
          resolution: ['Stosuj `parse_device_record()` z bezpieczną konwersją `null` dla wszystkich opcjonalnych pól kolekcji.']
        },
        {
          symptom: 'Po aktualizacji Catalyst Center do 3.2.x starszy skrypt raportowy dostaje `404` lub zmienione nazwy pól lokalizacji',
          causes: ['Przestarzała ścieżka v1 została usunięta bez przeniesienia adaptera na schemat v2.'],
          resolution: ['Sprawdź nowy adres w Platform > Developer Toolkit > APIs i zaktualizuj warstwę adaptera.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego skrypty JSON inwentarza Catalyst Center wywracają się na `serialNumber` lub `softwareVersion` po tygodniach poprawnej pracy?',
          a: 'B1-B2: Nieosiągalne lub niepełnie zebrane przełączniki mogą zwrócić `null` zamiast tekstu. Szczegóły Senior: gdy przełącznik traci połączenie albo kolekcja się urywa, `serialNumber` bywa serializowany jako JSON `null` (`None` w Pythonie). Bezpieczne parsowanie (`or ""`) i walidatory schematu chronią cały kolektor 4 000 urządzeń przed pojedynczą awarią.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie obsługiwać różnice endpointów `v1` vs `v2`, utrzymując klastry 2.3.7.x i 3.x jednocześnie?',
          a: 'Pobieraj wersję kontrolera na początku sesji, izoluj surowe ścieżki w warstwie adapterów i testuj kontrakty przeciw utrwalonym fiksturom w CI przed wdrożeniem.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ciche zamienianie brakujących kluczy głównych (`id`, `hostname`, `managementIpAddress`) na puste napisy jest groźne?',
          a: 'Ukrywa poważne zmiany schematu i tworzy osierocone puste rekordy w CMDB; oddzielaj obowiązkowe klucze główne (twardy błąd) od opcjonalnych pól telemetrii.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie sprawdzisz dokładny schemat JSON i wycofywane endpointy dla konkretnej łatki Catalyst Center?',
          a: 'W menu GUI **Platform > Developer Toolkit > APIs**, które udostępnia interaktywną dokumentację OpenAPI dopasowaną do wersji danego klastra.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja defensywnego parsowania JSON na fiksturach `null` i zmian schematu',
        objectives: ['Fikstura JSON offline testująca wartości `null` i brakujące klucze'],
        steps: [
          'Przepuść symulowany nieosiągalny przełącznik z `serialNumber: null` przez `parse_device_record()`.',
          'Zweryfikuj, że brak `hostname` podnosi `ValueError`, podczas gdy `null` w `softwareVersion` daje `UNKNOWN_UNCOLLECTED`.',
          'Przejrzyj scenariusz `unsupported-endpoint` w API Playground.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. catc-api-swim-template-pnp-workflows
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-swim-template-pnp-workflows',
    {
      title: 'Програмні REST-процеси для SWIM, Template Programmer та Plug and Play (PnP)',
      designBrief:
        'Побудуйте багатоетапні REST-пайплайни для SWIM (`/image/importation`, `/distribution`, `/activation/device`), розгортання шаблонів (`/template-programmer/template/deploy`) та Claim у PnP із ручним затвердженням.',
      overview:
        'Окрім read-only інвентарю, Intent APIs Catalyst Center автоматизують повні цикли SWIM і провіжинінгу: перевірку Golden-образів (`/dna/intent/api/v1/image/importation`), розсилку образів (`POST /image/distribution`), попередній перегляд CLI (`POST /template-programmer/template/preview`) і Claim серійників PnP (`GET/POST /onboarding/pnp-device`). Оскільки ці запити змінюють живі пристрої, **обовʼязкові dry-run preview, ліміти партій та перевірка async `/task/{taskId}` є непорушними**.',
      keyConcepts: [
        {
          term: 'Розділення API життєвого циклу SWIM (`importation` -> `distribute` -> `activate`)',
          detail: 'Сучасні API Catalyst Center використовують `/dna/intent/api/v1/networkDeviceImages/{id}/distribute` (або `/distribute/bulk`) та `/{id}/activate` (або `/activate/bulk`). Застарілі `POST .../image/distribution` і `POST .../image/activation/device` помічені як deprecated/sunset у новіших релізах — перевіряйте документацію DevNet для вашого релізу.'
        },
        {
          term: 'Правило Preview перед деплоєм шаблону',
          detail: 'Завжди викликайте **preview** у Template Programmer (`POST /dna/intent/api/v1/template-programmer/template/preview`) і перевіряйте згенерований див CLI перед викликом `POST .../template/deploy`!'
        },
        {
          term: 'API онбордингу PnP (`pnp-device`)',
          detail: 'Виведіть незакріплені пристрої (`GET /dna/intent/api/v1/onboarding/pnp-device`), звірте серійний номер (`SUDI`) + PID зі специфікацією BOM, привʼяжіть Site + Day-0 шаблон + образ через `POST .../site-claim` і відстежуйте задачу.'
        }
      ],
      architectureDetails: [
        'Ніколи не зчіплюйте `distribution` і `activation` в одному скрипті без зупинки на 500 світчів: спершу підтвердьте `isError===false` по дистрибуції всіх учасників хвилі, пройдіть Go-Gate тікета змін і активуйте пілотні вузли першими.',
        'Нюанс статусу шаблону: `isError: false` задачі деплою означає лише доставку рядків CLI — все одно виконайте пост-перевірку Compliance і Command Runner (`show run`).',
        'Передумова та ризик: автоматизація `POST /dna/intent/api/v1/onboarding/pnp-device/site-claim` без перевірки PID і серійника проти BOM загрожує заливкою змінних Філії B на залізо Філії A.',
        'Детермінований відкат: зберігайте в Git відрендерений preview шаблону й передзмінні бекапи на кожен `deviceUuid` до запуску `template/deploy`.'
      ],
      cliTitles: [
        'Задокументовані Intent API провіжинінгу та запису (патерн Pre-Check First)',
        'Перевірка безпеки відрендереного Template Preview перед викаткою (Python)'
      ],
      expected:
        'Simulated evidence: оркестрація API вимагає read-only preview + схвалення дифу (`--dry-run` gate) для SWIM і шаблонів перед подачею `POST` задач дистрибуції чи деплою.',
      comparisonTable: {
        title: 'Запобіжні ворота оркестрації для мутуючих Catalyst Center APIs',
        headers: ['Робочий процес', 'Pre-flight перевірка через API', 'Обовʼязковий запобіжник'],
        rows: [
          ['**SWIM Distribution**', 'Flash та `collectionStatus == Managed`', 'Недеструктивний денний запуск; трекінг `taskId` по кожному світчу'],
          ['**SWIM Activation**', 'Підтвердити статус `Distributed` і здоровий Canary', 'Ліміт паралельності хвилі + перевірка Stop Criteria'],
          ['**Template Deploy**', 'Виклик `.../template/preview` зі змінними', 'Лінтер CLI + архів бекапу до деплою'],
          ['**PnP Site Claim**', 'Звірка `serialNumber` + `productId` проти BOM', 'Перевірка Site ID і Day-0 preview перед Claim']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виклик `POST /image/distribution` повертає HTTP `202`, але задача падає з `isError: true` («Недостатньо місця або пристрій недосяжний»)',
          causes: ['Скрипт пропустив перевірку `collectionStatus` і вільного flash на членах стеку перед запуском SWIM Distribution.'],
          resolution: ['Запустіть автоматичну перевірку готовності (`Reachable + Managed + freeFlash >= 2.5x image`) до подачі задач дистрибуції.']
        },
        {
          symptom: 'Автоматичний деплой шаблону згенерував порожні рядки VLAN (`switchport access vlan `) та зламав порти',
          causes: ['У словнику змінних сайту забракло `data_vlan`, а скрипт оминув перевірку зарендереного `/template/preview`.'],
          resolution: ['Впровадьте сувору валідацію схеми змінних Jinja2/Velocity та парсіть вивід `/template/preview` на незаповнені параметри перед `template/deploy`.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому будь-який скрипт розгортання шаблонів у Catalyst Center мусить викликати `.../template/preview` перед `.../template/deploy`?',
          a: 'B1-B2: Preview дозволяє перевірити точні команди CLI до їх застосування на живому комутаторі. Детальніше рівня Senior: баги змінних Jinja2/Velocity (порожні параметри сайту чи хибні умови) генерують биті інтерфейси або зникають VLAN; рендеринг `/template/preview` дає змогу перевірити й провалідувати точний IOS-XE CLI ДО зміни живих пристроїв.',
          difficulty: 'Senior'
        },
        {
          q: 'У REST API процесі SWIM чому дистрибуцію (`POST /image/distribution`) ніколи не слід автоматом зчіплювати з активацією в одному блоці?',
          a: 'На 50 WAN-сайтах дистрибуція може тривати годинами і без втрат виявляти брак flash чи контрольних сум; розділення гарантує 100% SHA-512 готовність ще до короткого нічного вікна.',
          difficulty: 'Principal'
        },
        {
          q: 'Які перевірки мають передувати автоматичному `POST /onboarding/pnp-device/site-claim`?',
          a: 'Перевірте `state == Unclaimed`, звірте SUDI `serialNumber` та `platformId` із затвердженим BOM сайту, підтвердьте точний `siteId` і перегляньте Day-0 шаблон.',
          difficulty: 'Senior'
        },
        {
          q: 'Що трапиться операційно, якщо скрипт вважатиме `202` від `/image/distribution` гарантією запису образу на flash світча?',
          a: 'Він сліпо поставить в чергу активацію на непідготовленому пристрої; `202` означає лише прийом задачі. Завжди опитуйте `/task/{taskId}` до `endTime` і `isError === false`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Сканер безпеки CLI шаблонів та етапи SWIM API',
        objectives: ['Оффлайн-валідатор preview у Python', 'Вкладки SWIM та API у `#/academy/catalyst-center`'],
        steps: [
          'Протестуйте `POST /dna/intent/api/v1/image/distribution` у Playground та дослідіть async `taskId`.',
          'Розширте Python-сканер preview, щоб блокувати ненавмисний `shutdown` на аплинках `Port-channel`.',
          'Простежте інваріанти pre-flight, які блокують активацію при збої дистрибуції.'
        ]
      }
    },
    {
      title: 'Programowe przepływy REST dla SWIM, Template Programmer i Plug and Play (PnP)',
      designBrief:
        'Zestaw wieloetapowe potoki REST API dla SWIM (`/image/importation`, `/distribution`, `/activation/device`), wdrażania szablonów (`/template-programmer/template/deploy`) i PnP Claim z bramkami akceptacji.',
      overview:
        'Poza odczytem inwentarza Intent API automatyzują pełny cykl SWIM i provisioningu: kontrolę Golden Images (`/dna/intent/api/v1/image/importation`), dystrybucję (`POST /image/distribution`), podgląd CLI (`POST /template-programmer/template/preview`) i przypisanie numerów seryjnych PnP (`GET/POST /onboarding/pnp-device`). Ponieważ modyfikują one sieć produkcyjną, **obowiązkowe podglądy dry-run, limity partii i weryfikacja async `/task/{taskId}` są bezwzględne**.',
      keyConcepts: [
        {
          term: 'Separacja API cyklu życia SWIM (`importation` -> `distribute` -> `activate`)',
          detail: 'Nowoczesne API Catalyst Center korzystają z `/dna/intent/api/v1/networkDeviceImages/{id}/distribute` (lub `/distribute/bulk`) oraz `/{id}/activate` (lub `/activate/bulk`). Starsze `POST .../image/distribution` i `POST .../image/activation/device` są wycofywane (deprecated/sunset) w nowszych wydaniach — zweryfikuj dokumentację DevNet dla swojego wydania.'
        },
        {
          term: 'Zasada Preview przed wdrożeniem szablonu',
          detail: 'Zawsze wywołuj **preview** w Template Programmer (`POST /dna/intent/api/v1/template-programmer/template/preview`) i zweryfikuj wynikowy CLI przed `POST .../template/deploy`!'
        },
        {
          term: 'API wdrażania PnP (`pnp-device`)',
          detail: 'Wylistuj nieprzypisane urządzenia (`GET /dna/intent/api/v1/onboarding/pnp-device`), zweryfikuj numer `SUDI` + PID wobec BOM, przypisz Site + szablon Day-0 + obraz przez `POST .../site-claim` i śledź stan zadania.'
        }
      ],
      architectureDetails: [
        'Nigdy nie łącz `distribution` i `activation` bez przerwy na 500 przełącznikach: zweryfikuj `isError===false` dystrybucji na całej fali, potwierdź zgodę CAB i aktywuj najpierw pilotaż.',
        'Status wdrożenia szablonu: `isError: false` oznacza jedynie dostarczenie linii CLI — wykonaj weryfikację Compliance i Command Runner (`show run`) po zmianie.',
        'Warunek wstępny i ryzyko: automatyzacja `POST .../site-claim` bez walidacji PID i numeru seryjnego przeciw BOM grozi wdrożeniem zmiennych Oddziału B na sprzęt Oddziału A.',
        'Deterministyczne wycofanie: zapisuj w Git wyrenderowany preview i kopię bazową per `deviceUuid` przed `template/deploy`.'
      ],
      cliTitles: [
        'Udokumentowane Intent API zapisu i provisioningu (wzorzec Pre-Check First)',
        'Kontrola bezpieczeństwa wyrenderowanego Template Preview w Pythonie'
      ],
      expected:
        'Simulated evidence: orkiestracja API wymusza podgląd read-only + akceptację zmian (`--dry-run` gate) dla SWIM i szablonów przed wysłaniem zadań `POST`.',
      comparisonTable: {
        title: 'Bramki bezpieczeństwa orkiestracji dla mutujących API Catalyst Center',
        headers: ['Przepływ', 'Kontrola Pre-flight przez API', 'Obowiązkowa bramka bezpieczeństwa'],
        rows: [
          ['**SWIM Distribution**', 'Flash oraz `collectionStatus == Managed`', 'Bezpieczna praca w dzień; śledzenie `taskId` na urządzenie'],
          ['**SWIM Activation**', 'Potwierdzony stan `Distributed` i zdrowy Canary', 'Limit współbieżności fali + warunek Stop Criteria'],
          ['**Template Deploy**', 'Wywołanie `.../template/preview` ze zmiennymi', 'Skan wyrenderowanego CLI + archiwum przed zmianą'],
          ['**PnP Site Claim**', 'Zgodność `serialNumber` + `productId` z BOM', 'Weryfikacja Site ID oraz podglądu Day-0 przed Claim']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wywołanie `POST /image/distribution` zwraca HTTP `202`, po czym zadanie kończy się z `isError: true` (brak miejsca lub nieosiągalność)',
          causes: ['Skrypt pominął kontrolę `collectionStatus` oraz wolnego flash na członkach stosu przed dystrybucją SWIM.'],
          resolution: ['Wykonaj automatyczną kontrolę gotowości (`Reachable + Managed + freeFlash >= 2.5x image`) przed wysłaniem zadań dystrybucji.']
        },
        {
          symptom: 'Automatyczne wdrożenie szablonu wysłało puste linie VLAN (`switchport access vlan `), psując porty dostępowe',
          causes: ['Mapa zmiennych nie zawierała `data_vlan`, a proces pominął walidację zmiennych i wyjścia `/template/preview`.'],
          resolution: ['Wymuś walidację schematu zmiennych Jinja2/Velocity ORAZ skanuj wyjście `/template/preview` pod kątem brakujących wartości przed `template/deploy`.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego każdy skrypt wdrażający szablony Catalyst Center musi wywołać `.../template/preview` przed `.../template/deploy`?',
          a: 'B1-B2: Preview pozwala obejrzeć dokładne komendy CLI przed zastosowaniem na żywym sprzęcie. Szczegóły Senior: błędy zmiennych Jinja2/Velocity (puste parametry czy błędne warunki) generują uszkodzone porty lub brak VLAN-ów; render `/template/preview` pozwala zweryfikować gotowy CLI IOS-XE PRZED modyfikacją sieci.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w REST API SWIM dystrybucja (`POST /image/distribution`) nie powinna automatycznie przechodzić w aktywację w jednym kroku?',
          a: 'W 50 lokalizacjach WAN transfer zajmuje godziny i może bezpiecznie wykryć braki flash czy sum SHA-512 bez przerwy w ruchu; rozdzielenie skraca okno serwisowe wyłącznie do zaplanowanych restartów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie kontrole muszą poprzedzać automatyczne wywołanie `POST /onboarding/pnp-device/site-claim`?',
          a: 'Sprawdź `state == Unclaimed`, porównaj SUDI `serialNumber` i `platformId` z zatwierdzonym BOM lokalizacji, potwierdź `siteId` oraz zweryfikuj podgląd szablonu Day-0.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie operacyjnie, jeśli skrypt uzna kod `202` z `/image/distribution` za dowód obecności obrazu na pamięci flash?',
          a: 'Ślepo zaplanuje aktywację na nieprzygotowanym przełączniku; `202` oznacza jedynie przyjęcie do kolejki. Zawsze odpytuj `/task/{taskId}` do `endTime` i `isError === false`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Skaner bezpieczeństwa CLI szablonów i sekwencja etapów SWIM API',
        objectives: ['Walidator preview offline w Pythonie', 'Zakładki SWIM i API w `#/academy/catalyst-center`'],
        steps: [
          'Przetestuj `POST /dna/intent/api/v1/image/distribution` w Playground i sprawdź otrzymany async `taskId`.',
          'Rozszerz skaner preview tak, aby blokował niezamierzony `shutdown` na łączach `Port-channel`.',
          'Prześledź reguły pre-flight blokujące aktywację po nieudanej dystrybucji.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. catc-api-offline-mock-testing-secrets
  // =========================================================================
  regTopic(
    'cisco',
    'catc-api-offline-mock-testing-secrets',
    {
      title: 'Безпечна оффлайн-валідація скриптів: імітація JSON-фікстур, юніт-тести та гігієна секретів',
      designBrief:
        'Перевіряйте надійність автоматизації ще до продакшену через оффлайн HTTP-моки, негативні тести `unittest`/`pytest` (`null`, `429`, `401`, обрізані сторінки) та чисті від секретів CI-пайплайни.',
      overview:
        'Скрипт Python **не тестують** на 4 000 живих комутаторах! Досвідчені інженери відділяють бізнес-логіку від HTTP-транспорту (`requests`/`urllib`), підставляють **оффлайн-моки**, що відтворюють усі реальні збої Catalyst Center (`401`, `429 Retry-After`, `500`, `isError: true`, розбиття на 3 сторінки, `null` серійники, дублікати), і блокують паролі чи `verify=False` у CI/CD.',
      keyConcepts: [
        {
          term: 'Відділення транспорту (чисті функції + клієнтський адаптер)',
          detail: 'Залишайте парсинг, розгортання стеків, математику SWIM та побудову дивів NetBox **детермінованими чистими функціями**, які миттєво тестуються оффлайн без обладнання!'
        },
        {
          term: 'Повна матриця негативних тестів',
          detail: 'Кожна утиліта мусить перевіряти: (1) багатосторінковий збір, (2) тихе обрізання (`collected != count`), (3) оновлення протухлого `401`, (4) `429` + `Retry-After`, (5) `null` серійники/ОС, (6) дублікати IP/серійників, (7) async `isError: true`, (8) битий JSON.'
        },
        {
          term: 'Гігієна без секретів та змінні оточення',
          detail: 'Зчитуйте доступи виключно з `os.environ` чи HashiCorp Vault; перевіряйте коміти лінтерами на кшталт `gitleaks`; прибирайте `Token` із логів налагодження і публічних README.'
        }
      ],
      architectureDetails: [
        'Дисципліна санітизації фікстур: створюючи тестові JSON-дані, ЗАВЖДИ прибирайте реальні FQDN, внутрішні IP (використовуйте RFC 5737 `192.0.2.x`/`198.51.100.x`/`203.0.113.x` чи синтетичні `10.240.x.x`), префікси серійників та персональні дані.',
        'Прапорець `--dry-run` за замовчуванням: кожен мутуючий CLI-інструмент видає лише див змін, якщо не передано `--apply` і перевірку тікета.',
        'Передумова та ризик: ніколи не запускайте неперевірений згенерований код пагінації прямо проти продакшн-API запису; навіть цикл читання здатен перевантажити Kong при збійних повторах.',
        'Детермінований відкат: тримайте логіку чистою, покритою оффлайн `unittest` у CI (`exit 0`), та зберігайте знімки стану до будь-яких записів.'
      ],
      cliTitles: [
        'Оффлайн-стенд `unittest` із імітацією транспорту (без мережі, лише stdlib)',
        'Валідація гігієни секретів та контракту змінних оточення'
      ],
      expected:
        'Simulated evidence: оффлайн-набір тестів `unittest` перевіряє `401`, `429`, `504`, `null` та обрізані фікстури `/count` менш ніж за `1s` без зашитих токенів і живої мережі.',
      comparisonTable: {
        title: 'Ключові оффлайн тест-кейси для скриптів Catalyst Center',
        headers: ['Клас тесту', 'Змодельована умова', 'Очікуваний захисний результат'],
        rows: [
          ['**Багатосторінкова пагінація**', '`count=1200`, `limit=500` (3 сторінки)', 'Бере `offset=1,501,1001`, повертає `1200` унікальних UUID'],
          ['**Тихе обрізання**', '`count=4000` проти 500 повернених', 'Зупиняє видалення в CMDB і підіймає код `INCOMPLETE_EXPORT`'],
          ['**Auth та ліміти**', 'Протухлий токен `401`, `429 Retry-After`', 'Проактивне оновлення / джитер-backoff без DoS'],
          ['**Биті/`null` схеми**', '`null` серійник, відсутній `hostname`, битий JSON', 'Падає на відсутньому PK, безпечно замінює опційні поля']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Скрипт проходить ручну перевірку в DevNet Sandbox на 10 пристроях, але катастрофічно падає на 4 000 пристроях продакшену',
          causes: ['Пісочниця мала <500 пристроїв (1 сторінка, чисті рядки, 0 лімітів 429, <1 хв роботи), лишивши пагінацію, 1-годинний TTL токена і `null` серійники неперевіреними.'],
          resolution: ['Проганяйте кожен скрипт оффлайн на синтетичних багатотисячних моках (`offset=1..3501`) з інʼєкцією відмов до запуску в продакшені.']
        },
        {
          symptom: 'Аудит безпеки відхиляє Pull Request через зашитий лабораторний пароль у заголовку Python-файлу',
          causes: ['Розробник лишив константу `AUTH = ("admin", "LabPass123!")` після ручних тестів.'],
          resolution: ['Перенесіть секрети виключно у `os.environ` / сховище секретів, негайно змініть витіклий пароль і вичистіть історію комітів до публікації.']
        }
      ],
      interviewQA: [
        {
          q: 'Як перевірити Python-автоматизацію для Catalyst Center перед продакшеном, якщо в лабораторії немає 4 000 залізних світчів?',
          a: 'B1-B2: Відділити логіку від HTTP-запитів і тестувати на моках JSON з імітацією збоїв. Детальніше рівня Senior: створіть оффлайн-набір тестів із підміною транспорту для багатосторінкової пагінації (>500 вузлів), оновлення 401, backoff 429 Retry-After, незбігу `/count`, полів `null`, дублікатів IP і async-помилок `isError=true`, залишивши `--dry-run` типовим режимом.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому баги скриптів, перевірених у DevNet Sandbox, проявляються лише в корпоративному масштабі (`>500` пристроїв)?',
          a: 'Малі пісочниці мають менше 500 пристроїв (приховують обрізання пагінації), завершуються за секунди (приховують 3600s JWT TTL), не тригерять 429 Kong і не мають `Partial Collection Failure` чи `null` полів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як безпечно керувати доступами та логами в корпоративних Python-конвеєрах Catalyst Center?',
          a: 'Передавайте облікові дані лише через `os.environ`/Vault, перевіряйте TLS корпоративним CA bundle (без `verify=False`), маскуйте `X-Auth-Token` у логах і редагуйте реальні серійники у публічних матеріалах.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому чисті функції трансформації переважають вбудовані цикли розбору всередині `requests.get()`?',
          a: 'Відокремлення чистої логіки (`reconcile(catc_json, netbox_json)`) дає миттєві детерміновані юніт-тести, легке відтворення крайових збоїв і повторне використання в CLI, CI та IDE без живої мережі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання негативних тестів `unittest` на моках Catalyst Center API',
        objectives: ['Python 3.11+', 'Готові оффлайн-пакети `labs/catc-*`'],
        steps: [
          'Запустіть тести `MockCatCenterTransport`, перевіряючи виявлення незбігу `/count` оффлайн.',
          'Додайте негативний кейс, що імітує `isError: true` всередині відповіді HTTP 200 `/task/{id}`.',
          'Переконайтеся у відсутності зашитих паролів та `verify=False` у всіх модулях.'
        ]
      }
    },
    {
      title: 'Bezpieczna walidacja skryptów offline: mockowane fikstury JSON, testy jednostkowe i higiena sekretów',
      designBrief:
        'Zapewnij niezawodność automatyzacji przed wdrożeniem produkcyjnym przez mocki HTTP offline, negatywne testy `unittest`/`pytest` (`null`, `429`, `401`, ucięte strony) oraz czyste potoki CI.',
      overview:
        'Skryptu Pythona **nie waliduje się** na 4 000 produkcyjnych przełączników! Doświadczeni inżynierowie oddzielają logikę biznesową od warstwy transportu (`requests`/`urllib`), wstrzykują **odpowiedzi mock offline** odtwarzające każdą awarię Catalyst Center (`401`, `429 Retry-After`, `500`, `isError: true`, podział na 3 strony, `null` seriale, duplikaty) oraz blokują hasła czy `verify=False` w CI/CD.',
      keyConcepts: [
        {
          term: 'Separacja transportu (czyste funkcje + adapter klienta)',
          detail: 'Parsowanie, rozwijanie stosów, matematyka SWIM i generatory różnic NetBox powinny być **czystymi funkcjami deterministycznymi**, błyskawicznie testowalnymi offline bez sprzętu!'
        },
        {
          term: 'Pełna macierz testów negatywnych',
          detail: 'Każde narzędzie powinno testować: (1) pobieranie wielostronicowe, (2) ciche ucięcie (`collected != count`), (3) wygasły token `401`, (4) `429` + `Retry-After`, (5) `null` w serialach/OS, (6) duplikaty IP/seriali, (7) async `isError: true`, (8) uszkodzony JSON.'
        },
        {
          term: 'Higiena zero-sekretów i zmienne środowiskowe',
          detail: 'Pobieraj poświadczenia wyłącznie ze zmiennych `os.environ`, KMS lub Vault; skanuj commity linterami (`gitleaks`) i maskuj `Token` w logach oraz publicznych README.'
        }
      ],
      architectureDetails: [
        'Dyscyplina anonimizacji fikstur: budując testowe zrzuty, ZAWSZE usuwaj prawdziwe FQDN, wewnętrzne IP (użyj RFC 5737 `192.0.2.x`/`198.51.100.x`/`203.0.113.x` lub syntetycznych `10.240.x.x`), prefiksy numerów seryjnych i dane osobowe.',
        'Domyślna flaga `--dry-run`: każde narzędzie modyfikujące domyślnie wypisuje sam plan zmian bez zapisu, dopóki nie użyjesz `--apply` wraz z bramką ticketa.',
        'Warunek wstępny i ryzyko: nigdy nie uruchamiaj nieprzetestowanego kodu paginacji ani refaktoru wprost na produkcyjnych API zapisu; nawet pętla odczytu może wysycić Konga przy złym backoffie.',
        'Deterministyczne wycofanie: utrzymuj czyste funkcje pod kontrolą Git i `unittest` w CI (`exit 0`) oraz twórz migawki stanu przed zapisem.'
      ],
      cliTitles: [
        'Zestaw testów `unittest` z mockowanym transportem (zero sieci, sam stdlib)',
        'Walidacja higieny sekretów i kontraktu zmiennych środowiskowych'
      ],
      expected:
        'Simulated evidence: zestaw testów `unittest` offline weryfikuje fikstury `401`, `429`, `504`, `null` oraz obcięte strony `/count` w `<1s` bez haseł w kodzie ani dostępu do sieci.',
      comparisonTable: {
        title: 'Kluczowe przypadki testowe offline dla skryptów Catalyst Center',
        headers: ['Klasa testu', 'Symulowany warunek', 'Oczekiwany wynik defensywny'],
        rows: [
          ['**Paginacja wielostronicowa**', '`count=1200`, `limit=500` (3 strony)', 'Pobiera `offset=1,501,1001`, zwraca `1200` unikalnych UUID'],
          ['**Ciche ucinanie**', '`count=4000` vs 500 zwróconych', 'Blokuje kasowanie w CMDB i zwraca kod `INCOMPLETE_EXPORT`'],
          ['**Auth i limity**', 'Wygasły token `401`, `429 Retry-After`', 'Proaktywne odświeżenie / backoff z jitterem bez DoS'],
          ['**Uszkodzone/`null` schematy**', '`null` serial, brak `hostname`, zły JSON', 'Jawny błąd na wymaganym PK, bezpieczne wartości domyślne dla pól opcjonalnych']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skrypt przechodzi test w DevNet Sandbox na 10 urządzeniach, ale zawodzi na produkcji z 4 000 przełączników',
          causes: ['Piaskownica miała <500 urządzeń (1 strona, czyste napisy, brak 429, <1 min pracy), ukrywając błędy paginacji, wygasania JWT po 1h oraz `null` seriali.'],
          resolution: ['Testuj każdy skrypt offline na syntetycznych fiksturach wielotysięcznych (`offset=1..3501`) z wstrzykiwaniem awarii przed produkcją.']
        },
        {
          symptom: 'Skan bezpieczeństwa odrzuca PR przez wpisane na sztywno hasło labowe w nagłówku skryptu Python',
          causes: ['Pozostawiono `AUTH = ("admin", "LabPass123!")` z szybkich testów ręcznych.'],
          resolution: ['Przenieś sekrety wyłącznie do `os.environ` / Vault, natychmiast zrotuj ujawnione hasło i oczyść historię commitów przed publikacją.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak przetestujesz automatyczny skrypt Python dla Catalyst Center przed produkcją, nie mając laboratorium z 4 000 fizycznych przełączników?',
          a: 'B1-B2: Oddzielić logikę od wywołań HTTP i testować na zmockowanych danych JSON obejmujących błędy. Szczegóły Senior: zbuduj pakiet testów offline z mockowanym transportem pokrywającym paginację (>500 elementów), odświeżanie 401, backoff 429 Retry-After, rozbieżność `/count`, wartości `null`, duplikaty IP i asynchroniczne `isError=true`, przy domyślnym `--dry-run`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego błędy skryptów testowanych w DevNet Sandbox ujawniają się dopiero przy skali produkcyjnej (`>500` urządzeń)?',
          a: 'Małe sandboxy mieszczą się na 1 stronie (ukrywają ucinanie paginacji), kończą w kilka sekund (ukrywają 3600s limit JWT), rzadko wyzwalają 429 i nie zawierają rekordów `Partial Collection Failure` ani pól `null`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezpiecznie zarządzać poświadczeniami i logami w produkcyjnych potokach Python dla Catalyst Center?',
          a: 'Dostarczaj dane wyłącznie przez `os.environ`/Vault, weryfikuj TLS certyfikatami CA (bez `verify=False`), maskuj `X-Auth-Token` w logach debugowych i anonimizuj numery seryjne w repozytoriach publicznych.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego czyste funkcje transformacji są lepsze od parsowania zagnieżdżonego bezpośrednio w pętli `requests.get()`?',
          a: 'Oddzielenie czystej logiki (`reconcile(catc_json, netbox_json)`) pozwala na błyskawiczne deterministyczne testy jednostkowe, łatwe odtwarzanie skrajnych awarii i ponowne użycie bez połączenia z siecią.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie negatywnych testów `unittest` na mockach Catalyst Center API',
        objectives: ['Python 3.11+', 'Gotowe pakiety offline `labs/catc-*`'],
        steps: [
          'Uruchom testy `MockCatCenterTransport` sprawdzające wykrywanie rozbieżności `/count` offline.',
          'Dodaj test negatywny symulujący `isError: true` w odpowiedzi HTTP 200 `/task/{id}`.',
          'Zweryfikuj brak zahardkodowanych haseł oraz `verify=False` we wszystkich modułach.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. catc-swim-golden-image-repository-compatibility
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-golden-image-repository-compatibility',
    {
      title: 'Репозиторій SWIM, тегування Golden Image, матриця PID та IOS-XE Install проти Bundle Mode',
      designBrief:
        'Керуйте імпортом в Image Repository Catalyst Center, перевіркою хешів SHA/MD5, призначенням Golden Image на кожну родину, патчами AP/WLC SMU та переходом в Install Mode на C9200/C9300/C9500/C9600/IE3400.',
      overview:
        'У Cisco Catalyst Center модуль **SWIM** відстежує **Golden Images** для кожної родини та ролі пристроїв (різні затверджені релізи для `C9200L`, `C9300`, `C9500`, `C9606R`, `IE-3400`, а також SMU та APSP для C9800 WLC). Golden Images МУСЯТЬ працювати в IOS-XE **Install Mode** (`packages.conf` на flash), а не в Bundle Mode (`.bin`), оскільки дистрибуція SWIM, таймери авто-відкату та xFSU спираються саме на Install Mode.',
      keyConcepts: [
        {
          term: 'Область тегування Golden Image (Global проти Site + Device Role)',
          detail: 'Призначайте одну перевірену стабільну версію IOS-XE (напр. `17.12.4` MD) на рівні `Global` на родину PID і робіть перевизначення на конкретному `Site` чи `Role` лише тоді, коли регуляторні вимоги OT (`IE-3400` у цеху) потребують окремого замороженого релізу.'
        },
        {
          term: 'Bundle Mode проти Install Mode на Catalyst 9000',
          detail: 'Bundle mode (`boot system flash:cat9k...bin`) тримає стиснений бінарник у RAM, блокує атомарну активацію Install і зриває xFSU/SWIM. Завжди переводьте вузли в Install Mode (`install add file ... activate commit` + `boot system flash:packages.conf`) до масової кампанії.'
        },
        {
          term: 'Матриця сумісності та оновлення ROMMON',
          detail: 'Перевіряйте Release Notes & Compatibility Matrix перед вибором Golden: стрибки через великі гілки (напр. `16.12/17.3` -> `17.12/17.15`) часто запускають автоматичне **оновлення ROMMON/FPGA**, додаючи +5–10 хвилин до перезавантаження!'
        }
      ],
      architectureDetails: [
        'Контроль цілісності Golden Image: завантажуйте ПЗ напряму з Cisco.com (`CCO`) або перевіреного локального архіву, звіряючи SHA-512 із Cisco Software Central перед натисканням **Mark Golden**.',
        'Гігієна SMU і субпакетів: не забувайте про AP Device Packs / APSP та SMU на контролерах C9800 у тому самому репозиторії — розбіжність версій заважає приєднанню Wi-Fi 6E/7 AP.',
        'Передумова та ризик: позначення нового релізу як Golden на `Global` миттєво переводить усі невідповідні комутатори на 50 майданчиках у **Software Non-Compliant** (ще до планування робіт) — ніколи не тегуйте неперевіреного кандидата на Global до завершення Canary!',
        'Детермінований відкат: зберігайте попередній перевірений Golden Image у репозиторії Catalyst Center (і на standby flash, коли місце дозволяє), щоб за потреби перемкнути тег Golden назад для керованого даунгрейду.'
      ],
      cliTitles: [
        'Перевірка Install Mode та цілісності образу перед SWIM (IOS-XE Catalyst 9300/9500)',
        'Переведення застарілого Bundle-комутатора в Install Mode до хвилі SWIM'
      ],
      expected:
        'Simulated evidence: `show version` та `show install summary` підтверджують готовність `Install` mode на Catalyst 9300/9500 і збіг Golden Image SHA-512 перед розсилкою по парку.',
      comparisonTable: {
        title: 'Особливості SWIM Golden Image для 5 родин обладнання',
        headers: ['Родина платформ', 'Цільова роль', 'Критичний нюанс SWIM'],
        rows: [
          ['`C9300-48UXM` (Stack)', 'Кампусний доступ', 'Потрібно `>= 2.5x` вільного flash на КОЖНОМУ члені стеку (`flash-1..flash-4`)'],
          ['`C9200L-48P-4X`', 'Філіальний доступ', 'Малий обсяг flash (`2 GB` на ранніх моделях): обовʼязково `install remove inactive`!'],
          ['`IE-3400-8T2S`', 'Виробнича OT-комірка', 'Узгодження з вікнами зупинки лінії цеху та матрицею сертифікації OT'],
          ['`C9500-48Y4C` / `C9606R`', 'Ядро / Розподіл SVL', 'Перевірити ISSU/xFSU або почерговий ребут і вплив ROMMON спершу на SVL Standby'],
          ['`C9800-40/80` + AP', 'Бездротова мережа', 'Поєднати SWIM WLC із завчасним завантаженням Rolling AP Upgrade']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst 9200L / 9300 провалює активацію SWIM, хоча дистрибуція образу на `flash:` завершилась успішно',
          causes: ['Комутатор працює в **Bundle Mode** (`boot system flash:...bin`) АБО має `Manual Boot = yes`, що зупиняє ребут у ROMMON.'],
          resolution: ['Перед хвилею перевірте `show boot`: виставте `no boot manual`, переведіть на `boot system flash:packages.conf`, зафіксуйте пакети (`install commit`) і перезапустіть pre-check.']
        },
        {
          symptom: 'Оновлення `C9300` з 17.3 на 17.12 викликало +12 хвилин простою понад звичні 6 хвилин ребуту',
          causes: ['Реліз 17.12 ініціював автоматичне **оновлення мікрокоду ROMMON / FPGA**, додавши зайвий цикл апаратного скидання живлення.'],
          resolution: ['Вивчайте таблиці ROMMON у Release Notes до кампанії, закладайте вікна `20–25 хв` на партію при переході через мажорні версії та спершу заміряйте час на Canary-світчі.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst Center SWIM наполегливо вимагає IOS-XE Install Mode замість застарілого Bundle Mode на Catalyst 9000?',
          a: 'B1-B2: Install Mode розпаковує пакети на диск, завдяки чому коректно працюють попередні перевірки, часткова активація та відкати. Детальніше рівня Senior: Bundle mode тримає стиснений `.bin` у RAM, вимикає ISSU/xFSU та унеможливлює точний контроль життєвого циклу пакетів (`install activate / commit / rollback`), на якому базується SWIM.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому не можна позначати щойно завантажений реліз IOS-XE як Golden на рівні `Global` до затвердження пілота Canary?',
          a: 'Глобальне тегування миттєво переводить усі 4 000 пристроїв у статус Non-Compliant і відкриває іншим регіонам чи автоматиці встановлення неперевіреного ПЗ до перевірки ROMMON і регресій.',
          difficulty: 'Senior'
        },
        {
          q: 'Який прихований ризик несе стрибок з IOS-XE `17.3.x` одразу на `17.12.x` для тривалості вікна обслуговування стеків Catalyst 9300?',
          a: 'Обовʼязкове автоматичне оновлення ROMMON/FPGA додає додаткові апаратні ресети під час старту — подвоюючи час перезавантаження стеку приблизно з 6 до 12–15+ хвилин!',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Catalyst 9200 потребують суворішої підготовки памʼяті перед SWIM порівняно з ядром C9500?',
          a: 'Компактний вбудований flash у молодших моделях C9200 лишає значно менше вільних мегабайтів після розпаковки `.pkg`, логів і crashinfo, вимагаючи завчасного `install remove inactive`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Зіставлення каталогу Golden і перед-SWIM перевірка матриці `show boot`',
        objectives: ['Оффлайн-список моделей світчів (`C9200L`, `C9300`, `C9500`, `IE-3400`)'],
        steps: [
          'Перевірте `show boot` і `show install summary`, підтвердивши `packages.conf` Install Mode та `no boot manual`.',
          'Сплануйте призначення Golden Image по родинах із безпечним виключенням для виробничих OT-світчів.',
          'Додайте часовий запас на оновлення ROMMON для мажорних переходів у графік хвиль.'
        ]
      }
    },
    {
      title: 'Repozytorium SWIM, tagowanie Golden Image, macierz PID oraz IOS-XE Install vs Bundle Mode',
      designBrief:
        'Zarządzaj importem obrazów w Catalyst Center Image Repository, weryfikacją SHA/MD5, przypisaniem Golden Image per rodzina, łatkami AP/WLC SMU i wymuszeniem Install Mode na C9200/C9300/C9500/C9600/IE3400.',
      overview:
        'W Cisco Catalyst Center **SWIM** śledzi **Golden Images** dla każdej rodziny i roli urządzeń (osobne wersje dla `C9200L`, `C9300`, `C9500`, `C9606R`, `IE-3400` oraz SMU i APSP dla C9800 WLC). Golden Images MUSZĄ działać w trybie IOS-XE **Install Mode** (`packages.conf` rozpakowane we flash), a nie w Bundle Mode (`.bin`), ponieważ dystrybucja SWIM, timery wycofania i xFSU wymagają Install Mode.',
      keyConcepts: [
        {
          term: 'Zakres tagowania Golden Image (Global vs Site + Device Role)',
          detail: 'Przypisuj jedno zwalidowane wydanie IOS-XE (np. `17.12.4` MD) na poziomie `Global` dla rodziny PID, nadpisując je na konkretnej lokalizacji `Site` lub `Role` wyłącznie przy wymaganiach zamrożenia w strefach OT (`IE-3400`).'
        },
        {
          term: 'Bundle Mode vs Install Mode na Catalyst 9000',
          detail: 'Bundle mode (`boot system flash:cat9k...bin`) trzyma skompresowany plik w RAM, blokuje atomową aktywację Install i uniemożliwia xFSU/SWIM. Przed kampanią zawsze przejdź na Install Mode (`install add file ... activate commit` + `boot system flash:packages.conf`).'
        },
        {
          term: 'Macierz kompatybilności i aktualizacje ROMMON',
          detail: 'Sprawdź Release Notes i Compatibility Matrix przed wyborem Golden Image: przeskoki przez główne linie (np. `16.12/17.3` -> `17.12/17.15`) często wywołują obowiązkową **aktualizację ROMMON/FPGA**, wydłużając restart o +5–10 minut!'
        }
      ],
      architectureDetails: [
        'Kontrola integralności Golden Image: pobieraj obrazy prosto z Cisco.com (`CCO`) lub zaufanego archiwum i weryfikuj sumę SHA-512 z Cisco Software Central przed kliknięciem **Mark Golden**.',
        'Higiena SMU i subpakietów: uwzględnij AP Device Packs / APSP i SMU dla C9800 WLC w tym samym repozytorium — niezgodność paczek blokuje dołączanie punktów dostępowych Wi-Fi 6E/7.',
        'Warunek wstępny i ryzyko: oznaczenie nowego wydania jako Golden na poziomie `Global` natychmiast flaguje wszystkie inne przełączniki w 50 lokalizacjach jako **Software Non-Compliant** — nie oznaczaj kandydata globalnie przed akceptacją Canary!',
        'Deterministyczne wycofanie: przechowuj poprzedni sprawdzony Golden Image w Image Repository (oraz na zapasowym flash, jeśli miejsce pozwala), aby móc szybko przywrócić poprzedni tag przy regresji.'
      ],
      cliTitles: [
        'Weryfikacja Install Mode i integralności obrazu przed SWIM (IOS-XE Catalyst 9300/9500)',
        'Konwersja starszego przełącznika z Bundle na Install Mode przed falą SWIM'
      ],
      expected:
        'Simulated evidence: `show version` i `show install summary` potwierdzają gotowość `Install` mode na Catalyst 9300/9500 oraz zgodność SHA-512 Golden Image przed dystrybucją.',
      comparisonTable: {
        title: 'Uwarunkowania Golden Image SWIM dla 5 rodzin sprzętu',
        headers: ['Rodzina platform', 'Rola docelowa', 'Krytyczna uwaga SWIM'],
        rows: [
          ['`C9300-48UXM` (Stack)', 'Dostęp kampusowy', 'Wymagane `>= 2.5x` wolnego flash na KAŻDYM członku stosu (`flash-1..flash-4`)'],
          ['`C9200L-48P-4X`', 'Dostęp oddziałowy', 'Mniejszy flash (`2 GB` w starszych wersjach): konieczne `install remove inactive`!'],
          ['`IE-3400-8T2S`', 'Komórka produkcyjna OT', 'Wymaga okien przestoju linii i matrycy walidacji OT'],
          ['`C9500-48Y4C` / `C9606R`', 'Dystrybucja / Rdzeń SVL', 'Sprawdź ISSU/xFSU lub naprzemienny restart i wpływ ROMMON najpierw na SVL Standby'],
          ['`C9800-40/80` + AP', 'Sieć bezprzewodowa', 'Powiąż SWIM WLC ze wcześniejszym pobraniem i falami Rolling AP Upgrade']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst 9200L / 9300 kończy aktywację SWIM błędem mimo pomyślnej dystrybucji obrazu na `flash:`',
          causes: ['Przełącznik nadal działa w **Bundle Mode** (`boot system flash:...bin`) LUB ma ustawione `Manual Boot = yes` zatrzymujące go w ROMMON.'],
          resolution: ['Sprawdź `show boot` przed falą: ustaw `no boot manual`, zapewnij `boot system flash:packages.conf`, wykonaj `install commit` i ponów pre-check.']
        },
        {
          symptom: 'Aktualizacja `C9300` z 17.3 do 17.12 powoduje +12 minut przestoju powyżej historycznych 6 minut restartu',
          causes: ['Wydanie 17.12 uruchomiło automatyczną **aktualizację mikrokodu ROMMON / FPGA**, dodając dodatkowy cykl resetu sprzętowego.'],
          resolution: ['Sprawdź tabele ROMMON w Release Notes przed kampanią, wydłuż okna do `20–25 min` przy dużych przeskokach i zmierz czas na Canary.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego SWIM w Catalyst Center wymaga trybu IOS-XE Install Mode zamiast starszego Bundle Mode na Catalyst 9000?',
          a: 'B1-B2: Install Mode rozpakowuje oprogramowanie na flash, dzięki czemu pre-checki, aktywacje i wycofania działają pewnie. Szczegóły Senior: Bundle mode zajmuje więcej RAM skompresowanym `.bin`, wyłącza ISSU/xFSU oraz uniemożliwia granularne zarządzanie pakietami (`install activate / commit / rollback`), na którym polega SWIM.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nie wolno oznaczać nowo pobranego obrazu IOS-XE jako Golden na poziomie `Global` przed zatwierdzeniem pilota Canary?',
          a: 'Globalny tag natychmiast przestawia raporty zgodności wszystkich 4 000 urządzeń w 50 lokalizacjach na Non-Compliant i pozwala automatycznym zadaniom pobierać nieprzetestowany kod przed weryfikacją ROMMON i funkcji.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ciche ryzyko niesie przeskok z IOS-XE `17.3.x` od razu do `17.12.x` dla czasu okna serwisowego stosów Catalyst 9300?',
          a: 'Obowiązkowa aktualizacja ROMMON/FPGA dokłada dodatkowe resety podczas rozruchu — wydłużając restart stosu z ~6 do ~12–15+ minut!',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Catalyst 9200 wymagają ostrzejszej higieny pamięci flash niż rdzeniowe C9500?',
          a: 'Mniejsza wbudowana pamięć flash w podstawowych modelach C9200 zostawia niewiele wolnego miejsca po rozpakowaniu `.pkg` i plikach crashinfo, wymagając wcześniejszego `install remove inactive`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja mapowania Golden i przed-SWIM matrycy `show boot`',
        objectives: ['Lista PID urządzeń offline (`C9200L`, `C9300`, `C9500`, `IE-3400`)'],
        steps: [
          'Zweryfikuj w `show boot` i `show install summary` obecność `packages.conf` Install Mode oraz `no boot manual`.',
          'Zaprojektuj przypisania Golden Image dla rodzin urządzeń z kontrolowanym wyjątkiem dla hal produkcyjnych OT.',
          'Uwzględnij bufor czasowy aktualizacji ROMMON przy dużych przeskokach wersji.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. catc-swim-preflight-flash-stack-rommon
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-preflight-flash-stack-rommon',
    {
      title: 'Pre-flight готовність SWIM: `2.5x` flash на всіх членах стеку, збереження конфігу, синхронізація HA/SVL та Pre/Post-Checks',
      designBrief:
        'Побудуйте надійні перевірки до активації SWIM, що ловлять брак flash на резервних членах стеку (`flash-2:`..`flash-8:`), незбережений `running-config`, деградовані SVL/PSU та відсутні знімки BGP/OSPF/ISE.',
      overview:
        'Більшість катастрофічних збоїв SWIM трапляються **ще до активації** — коли перевірили лише `flash:` активного комутатора або не зберегли конфігурацію! У стеку StackWise чи парі StackWise Virtual розпакування `.pkg` зі збереженням точок відкату вимагає **`>= 2.5x` розміру образу на КОЖНОМУ члені стеку (`flash-1:`..`flash-N:`)**, збереженого `running-config` (`write memory`), справності обох БЖ і статусу `SSO Ready`.',
      keyConcepts: [
        {
          term: 'Інваріант flash для всіх членів (`>= 2.5x` на КОЖНОМУ члені стеку)',
          detail: '5 ГБ вільного місця на активному `flash:` нічого не варті, якщо 3-й член (`flash-3:`) має лише 900 МБ! Розпаковка впаде на Member 3, перевівши його в `V-Mismatch` чи ROMMON, поки половина цеху впаде.'
        },
        {
          term: 'Захист збереженого конфігу (`wr mem`) та незафіксованих інсталяцій',
          detail: 'Якщо хтось правив VLAN/ACL без `write memory`, перезавантаження SWIM зітре ці правки назавжди! Так само незафіксоване попереднє оновлення (`Uncommitted`) зірве нову активацію.'
        },
        {
          term: 'Кастомні Pre-Checks та Post-Checks у Catalyst Center',
          detail: 'Catalyst Center 2.3.7.x / 3.x дозволяє привʼязувати CLI Pre/Post-Checks (`show ip ospf neighbor`, `show etherchannel summary`, `show authentication sessions brief`, `show switch`), автоматично звіряючи лічильники до та після перезавантаження.'
        }
      ],
      architectureDetails: [
        'Параметр стеку `software auto-upgrade`: узгодьте `software auto-upgrade enable`; перевіряйте `dir all-filesystems` по всіх `flash-1:`..`flash-N:` і запускайте `install remove inactive` за 24–48 годин до хвилі.',
        'Межа автоматичних Pre/Post-Checks: перевірки дифу CLI бачать синтаксис і лічильники, проте семантичну перевірку (відновлення опитування SCADA чи ISE CoA) доповнюйте гейтами pyATS / Command Runner.',
        'Передумова та ризик: НІКОЛИ не запускайте SWIM на парі StackWise Virtual (`C9500`/`C9600`) чи парі маршрутизаторів ядра, якщо резервний вузол уже лежить (`REDUNDANCY_STATE != SSO`), впало живлення PSU або не працює OOB-консоль.',
        'Детермінований відкат: при провалі будь-якого pre-check ДО активації не обходьте блокування — зафіксуйте `Pre-check Failed`, безпечно почистіть flash (`install remove inactive`), збережіть конфіг і перенесіть вікно.'
      ],
      cliTitles: [
        'Набір Pre-Flight CLI команд SWIM для стеку / SVL (IOS-XE)',
        'Безпечне очищення flash перед дистрибуцією SWIM (нульовий простій)'
      ],
      expected:
        'Simulated evidence: `dir all-filesystems`, `show install summary` та `show switch` підтверджують `>=2.5x` вільного flash на КОЖНОМУ члені стеку (`flash-1:`..`flash-N:`) і стан `committed`.',
      comparisonTable: {
        title: 'Пʼять дефектів Pre-Flight і наслідки їх ігнорування',
        headers: ['Дефект Pre-Flight', 'Безпечна дія Pre-Check', 'Наслідок при ігноруванні'],
        rows: [
          ['На `flash-3:` лише 1.1x місця', '`Missing Prerequisites` -> `install remove inactive`', 'Member 3 зриває розпаковку `.pkg` -> **`V-Mismatch` / ROMMON**'],
          ['Незбережена дельта `running-config`', '`Config Unsaved` -> спершу `write memory`', 'Аварійні правки портів/ACL зникають після ребуту!'],
          ['Незафіксована інсталяція (`I`/`U`)', 'Підтвердити `install commit` до старту', 'Активація SWIM падає одразу (`Pending operation`)'],
          ['Збій SVL Standby або БЖ (PSU)', 'Притримати хвилю (`Pre-check Failed`)', 'Єдине решту плече/БЖ знеструмлює всю будівлю!'],
          ['Впала нога `show etherchannel summary`', 'Спершу полагодити оптику/SFP', 'Ребут одного ядра ізолює одноплечий поверх']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pre-check у Catalyst Center сигналізує про брак flash, хоча `show flash:` показує 4.2 ГБ вільного місця',
          causes: ['У 3-модульному стеку `C9300` на `flash-2:` або `flash-3:` залишилися старі дампи `.pcap`, crashinfo чи `.bin` з менш ніж `2.5x` вільного місця.'],
          resolution: ['Перевірте `dir flash-2:` / `dir flash-3:`, приберіть сміття, виконайте `install remove inactive` і повторіть pre-check.']
        },
        {
          symptom: 'Після перезавантаження в SWIM користувачі втратили VLAN 120, доданий вручну 3 тижні тому',
          causes: ['Ручну зміну не зберегли в NVRAM (`write memory`), а перевірки пропустили `show archive config differences`.'],
          resolution: ['Зробіть обовʼязковим крок `write memory` і звірку різниці конфігів до будь-якої хвилі SWIM; відновіть VLAN 120 із передзмінного бекапу.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому оновлення SWIM на стеках Catalyst 9300 падає посеред ребуту, коли `show flash:` активного комутатора показував достатньо місця?',
          a: 'B1-B2: Кожен член стеку має власний локальний flash, на якому може закінчитися місце. Детальніше рівня Senior: команда `flash:` показує лише Member 1, тоді як члени 2..N мають незалежні файлові системи (`flash-2:`, `flash-3:`), де також розгортаються субпакети (`>= 2.5x` місця). Лише `dir all-filesystems` виявляє нестачу місця на підлеглих членах до вікна.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка тиха катастрофа стається при активації SWIM на світчі з незбереженими змінами в `running-config`?',
          a: 'Усі зміни з моменту останнього `write memory` існують лише в оперативній памʼяті DRAM і безповоротно стираються під час ребуту, ламаючи порти, ACL чи маршрутизацію.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Post-Checks у SWIM мусять звіряти стан протоколів (`show ip ospf neighbor`, `show etherchannel summary`), а не лише «ICMP Reachable»?',
          a: 'Комутатор може пінгуватися на Management/Loopback, тоді як LACP-транк став у статус suspended (`I`), оптика не піднялась або OSPF MTU розірвав сусідство — залишаючи користувачів без сервісу.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому команда `install remove inactive` безпечна перед вікном обслуговування?',
          a: 'Вона видаляє лише невикористовувані старі `.pkg` та образи, на які не посилається активний набір `packages.conf`, звільняючи гігабайти без впливу на трафік чи ребуту.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Контроль flash членів стеку та HA у вкладці SWIM `#/academy/catalyst-center`',
        objectives: ['Вкладка 3 (SWIM Simulator) у `#/academy/catalyst-center`'],
        steps: [
          'Запустіть `SWIM Campaign FSM` зі збоями `insufficient-flash` та `missing-stack-member`.',
          'Переконайтеся в блокуванні переходів (`Missing Prerequisites` / `Pre-check Failed`), що забороняють активацію.',
          'Перевірте список команд pre-check (`dir all-filesystems`, `show archive config differences`, `show install summary`).'
        ]
      }
    },
    {
      title: 'Gotowość pre-flight SWIM: `2.5x` flash na wszystkich członkach stosu, zapis konfiguracji, HA/SVL i Pre/Post-Checks',
      designBrief:
        'Zbuduj twarde kontrole pre-check wykrywające brak miejsca na zapasowych członkach stosu (`flash-2:`..`flash-8:`), niezapisany `running-config`, zdegradowane SVL/PSU i brakujące migawki BGP/OSPF/ISE.',
      overview:
        'Większość katastrofalnych awarii SWIM zaczyna się **zanim ruszy aktywacja** — bo sprawdzono tylko `flash:` aktywnego przełącznika lub pominięto niezapisaną konfigurację! W stosie StackWise lub parze SVL rozpakowanie `.pkg` z zachowaniem punktów wycofania wymaga **`>= 2.5x` rozmiaru obrazu na KAŻDYM członku (`flash-1:`..`flash-N:`)**, zapisu `running-config` (`write memory`), sprawnych zasilaczy i stanu `SSO Ready`.',
      keyConcepts: [
        {
          term: 'Niezmiennik flash wszystkich członków (`>= 2.5x` na KAŻDYM członku stosu)',
          detail: '5 GB wolnego miejsca na aktywnym `flash:` nie pomaga, gdy Member 3 (`flash-3:`) ma tylko 900 MB! Rozpakowanie zawiedzie na 3. członku, wyrzucając go w `V-Mismatch` lub ROMMON podczas restartu.'
        },
        {
          term: 'Ochrona zapisanej konfiguracji (`wr mem`) i niezatwierdzonych pakietów',
          detail: 'Ręczne zmiany VLAN/ACL bez `write memory` znikną bezpowrotnie po restarcie SWIM! Niezatwierdzona poprzednia instalacja (`Uncommitted`) również zablokuje nową aktywację.'
        },
        {
          term: 'Własne Pre-Checks i Post-Checks w Catalyst Center',
          detail: 'Catalyst Center 2.3.7.x / 3.x pozwala podpinać listy komend CLI (`show ip ospf neighbor`, `show etherchannel summary`, `show authentication sessions brief`, `show switch`) do automatycznego porównania przed i po restarcie.'
        }
      ],
      architectureDetails: [
        'Higiena stosu (`software auto-upgrade`): sprawdź `dir all-filesystems` na wszystkich `flash-1:`..`flash-N:` i wykonaj `install remove inactive` 24–48 godzin przed falą.',
        'Granica automatycznych Pre/Post-Checks: różnice CLI kontrolują składnię i liczniki sąsiedztw, jednak pełne potwierdzenie działania usług (SCADA, CoA ISE) warto wspierać skryptami pyATS / Command Runner.',
        'Warunek wstępny i ryzyko: NIGDY nie uruchamiaj aktywacji SWIM na parze SVL (`C9500`/`C9600`) lub rdzeniu, gdy partner już nie żyje (`REDUNDANCY_STATE != SSO`), brakuje redundancji zasilaczy PSU lub konsola OOB nie odpowiada.',
        'Deterministyczne wycofanie: przy błędzie pre-check PRZED aktywacją nie omijaj blokady — oznacz `Pre-check Failed`, oczyść flash (`install remove inactive`), zapisz konfigurację i przełóż falę.'
      ],
      cliTitles: [
        'Zestaw komend CLI Pre-Flight SWIM dla stosu i SVL (IOS-XE)',
        'Bezpieczne odzyskiwanie pamięci flash przed dystrybucją SWIM (zero przestoju)'
      ],
      expected:
        'Simulated evidence: `dir all-filesystems`, `show install summary` i `show switch` potwierdzają `>=2.5x` wolnego flash na KAŻDYM członku stosu (`flash-1:`..`flash-N:`) oraz stan `committed`.',
      comparisonTable: {
        title: 'Pięć błędów Pre-Flight i konsekwencje ich zignorowania',
        headers: ['Wada Pre-Flight', 'Bezpieczna akcja Pre-Check', 'Skutek przy zignorowaniu'],
        rows: [
          ['Na `flash-3:` jest 1.1x miejsca', '`Missing Prerequisites` -> `install remove inactive`', 'Member 3 przerywa rozpakowanie `.pkg` -> **`V-Mismatch` / ROMMON**'],
          ['Niezapisana delta `running-config`', '`Config Unsaved` -> najpierw `write memory`', 'Zmiany portów/ACL znikają po restarcie!'],
          ['Niezatwierdzony wcześniejszy install (`I`/`U`)', 'Sprawdź `install commit` przed startem', 'Aktywacja SWIM natychmiast zawodzi (`Pending operation`)'],
          ['Awaria SVL Standby lub PSU', 'Wstrzymaj falę (`Pre-check Failed`)', 'Pojedyncze pozostałe ramię/PSU wyłącza cały budynek!'],
          ['Wypadnięty link w `show etherchannel summary`', 'Najpierw napraw SFP/światłowód', 'Restart jednego przełącznika dystrybucji odcina szafę']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pre-check SWIM zgłasza brak flash mimo że `show flash:` pokazuje 4.2 GB wolnego miejsca',
          causes: ['W 3-częściowym stosie `C9300` partycje `flash-2:` lub `flash-3:` zawierają stare zrzuty `.pcap`, crashinfo lub `.bin`, zostawiając `< 2.5x` miejsca.'],
          resolution: ['Sprawdź `dir flash-2:` / `dir flash-3:`, usuń zbędne zrzuty, wykonaj `install remove inactive` i powtórz pre-check.']
        },
        {
          symptom: 'Po restarcie w SWIM użytkownicy tracą VLAN 120 dodany ręcznie 3 tygodnie wcześniej',
          causes: ['Ręczna zmiana nie została zapisana do NVRAM (`write memory`), a kontrole pominęły `show archive config differences`.'],
          resolution: ['Wymuś `write memory` oraz weryfikację różnic przed każdą kampanią SWIM; przywróć VLAN 120 z kopii sprzed zmiany.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego aktualizacje SWIM na stosach Catalyst 9300 potrafią zawieść w połowie restartu, skoro `show flash:` na przełączniku Active pokazywał dużo miejsca?',
          a: 'B1-B2: Zapasy pamięci flash pozostałych członków stosu są osobne i mogą być przepełnione. Szczegóły Senior: `flash:` dotyczy wyłącznie Member 1. Członkowie 2..N mają własne systemy plików (`flash-2:`, `flash-3:`), które potrzebują po `>= 2.5x` miejsca na rozpakowanie subpakietów — dlatego obowiązkowe jest `dir all-filesystems`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka cicha katastrofa następuje po uruchomieniu aktywacji SWIM przy niezapisanych zmianach w `running-config`?',
          a: 'Wszelkie modyfikacje od ostatniego `write memory` żyją wyłącznie w pamięci DRAM i znikają bez śladu podczas restartu, psując porty, ACL lub routing.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Post-Checks SWIM muszą sprawdzać sąsiedztwa i trunki (`show ip ospf neighbor`, `show etherchannel summary`), a nie sam stan „ICMP Reachable”?',
          a: 'Przełącznik może odpowiadać na ping po Management/Loopback, podczas gdy jego uplink LACP przeszedł w stan suspended (`I`), SFP padł lub MTU rozbiło OSPF — odcinając użytkowników.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wykonanie `install remove inactive` przed oknem serwisowym jest bezpieczne?',
          a: 'Kasuje ono wyłącznie nieużywane stare `.pkg` oraz obrazy niepowiązane z działającym zestawem `packages.conf`, odzyskując gigabajty bez wpływu na ruch ani restartu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Egzekwowanie kontroli flash członków stosu i HA w zakładce SWIM `#/academy/catalyst-center`',
        objectives: ['Zakładka 3 (SWIM Simulator) w `#/academy/catalyst-center`'],
        steps: [
          'Uruchom `SWIM Campaign FSM` z awariami `insufficient-flash` oraz `missing-stack-member`.',
          'Zweryfikuj blokadę stanów (`Missing Prerequisites` / `Pre-check Failed`) uniemożliwiającą przejście do aktywacji.',
          'Sprawdź listę komend pre-check (`dir all-filesystems`, `show archive config differences`, `show install summary`).'
        ]
      }
    }
  );

  // =========================================================================
  // 11. catc-swim-distribution-vs-activation-wan-math
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-distribution-vs-activation-wan-math',
    {
      title: 'Відокремлення Distribution від Activation та інженерний розрахунок WAN-каналу й часу передачі',
      designBrief:
        'Розрахуйте точну тривалість передачі образів по обмежених 100M–1G заводських WAN-каналах, обмежте паралельність SCP/HTTPS заради ERP і відділіть денний Distribution від короткого нічного Activation.',
      overview:
        'Одночасне копіювання 1.24 ГБ образів IOS-XE `.bin` з центрального VIP Catalyst Center на 40 світчів через **100 Мбіт/с WAN-канал заводу** забиває 100% труби — кладучи ERP/MES і рвучи SCP по таймауту! Інженери рівня Principal **відокремлюють Distribution (попереднє копіювання) від Activation (перезавантаження)**, рахують час передачі (`size * 8 / effective_WAN_cap`), обмежують паралельність на майданчик і закривають SHA-512 ще ДО ночі робіт.',
      keyConcepts: [
        {
          term: 'Фаза Distribution (безпечне денне попереднє копіювання)',
          detail: 'Копіює образ на flash (`HTTPS`/`SCP` із сервера образів Catalyst Center) і перевіряє контрольні суми/розпаковку БЕЗ зміни вказівників завантаження чи ребутів. Плануйте за кілька днів наперед із безпечним лімітом WAN!'
        },
        {
          term: 'Формула часу передачі по WAN і обмеження паралельності',
          detail: '`Transfer Seconds = (Switches * Image_MB * 8 bits/byte) / (Allowed_WAN_Mbps)`. Приклад: 40 × `1 240 MB` = `49.6 GB` (~`396.8 Gb`). На каналі 100M із виділеною смугою `40 Mbps` передача триває ~`9 920s (~2.75 год)` — без раннього стейджингу вона зʼїсть усе нічне вікно!'
        },
        {
          term: 'Фаза Activation (обмежене нічне вікно ребутів)',
          detail: 'Activation перемикає `packages.conf`, запускає перезавантаження (`~10–15 хв` з урахуванням стеку / ROMMON), відновлює звʼязок із контролером і виконує post-checks.'
        }
      ],
      architectureDetails: [
        'Нюанс затримки WAN (150–250 ms міжконтинентальний RTT): високий RTT сильно ріже пропускну здатність одного TCP/SCP потоку; закладайте паралельність `2–4` вузли на майданчик і старт за 3–5 днів наперед.',
        'Пастка суміщення в одному вікні: якщо запустити Distribution + Activation в одному 2-годинному нічному вікні на 100M каналі, світчі дві години лише качатимуть файл і 0 світчів оновляться.',
        'Передумова та ризик: ніколи не запускайте необмежену паралельну дистрибуцію поверх слабких заводських/складських MPLS WAN без маркування QoS Scavenger/Bulk (`CS1`/`AF11`), щоб SCP не задавив голос і ERP.',
        'Детермінований відкат: Distribution не змінює активного завантаження; якщо передача забила WAN, поставте чергу на паузу або скасуйте без жодного простою світчів.'
      ],
      cliTitles: [
        'Калькулятор часу передачі SWIM по WAN і паралельності на Python (Stdlib)',
        'Захист QoS Bulk Scavenger для стейджингу SWIM над корпоративним WAN'
      ],
      expected:
        'Simulated evidence: планувальник пропускної здатності обмежує денну дистрибуцію SWIM у черзі DSCP `CS1`/`AF11` (розраховуючи точні години для `100 Mbps` проти `1 Gbps`), лишаючи нічне вікно суто під активацію.',
      comparisonTable: {
        title: 'Змішана ніч оновлення проти відокремленого конвеєра SWIM',
        headers: ['Метрика', 'Distribution + Activation у ніч робіт', 'Ранній Distribution + Activation у вікні'],
        rows: [
          ['**Час передачі на 100M заводі**', 'Зʼїдає 165 хв зі 180-хвилинного нічного вікна!', '`0 хв` у нічному вікні (залито за 3 дні до того!)'],
          ['**Вплив битого завантаження**', 'Виявляється о 02:00 ночі зривом робіт', 'Виявляється й повторюється спокійно вдень'],
          ['**Ємність вікна активації**', '0–10 комутаторів за ніч', 'Повна місткість вікна (40+ світчів рівними партіями)']
        ]
      },
      troubleshooting: [
        {
          symptom: '4-годинне вихідне вікно оновило лише 6 із 40 складських світчів до настання change freeze',
          causes: ['Кампанія поєднала Distribution і Activation на каналі 100M із високим 180ms RTT з центрального ЦОД.'],
          resolution: ['Розділіть процес: запустіть Distribution за 72 год із QoS (`max 2–4` одночасно на повільний WAN), перевірте 100% `Distributed` у пʼятницю і робіть лише Activation у суботу вночі.']
        },
        {
          symptom: 'Денна дистрибуція SWIM через 100M канал заводу викликала скарги на таймаути ERP',
          causes: ['Необмежена паралельна передача SWIM зайняла 100% смуги WAN без класу QoS для масового трафіку.'],
          resolution: ['Призупиніть чергу, обмежте кількість одночасних передач на сайт (`<= 2`) і налаштуйте QoS-полісинг DSCP AF11/CS1 на виході в WAN.']
        }
      ],
      interviewQA: [
        {
          q: 'Навіщо корпоративні кампанії SWIM на 50 майданчиках розділяють дистрибуцію образів та їх активацію?',
          a: 'B1-B2: Копіювання гігабайтів по WAN іде заздалегідь у будні без зупинки комутації, лишаючи коротке нічне вікно виключно на ребути. Детальніше рівня Senior: на 100-мегабітному заводському каналі з лімітом 40 Mbps під bulk передача 40 × 1.24 ГБ займає майже 3 години лише на доставку й SHA-512! Розділення ловить помилки flash за кілька днів наперед і скорочує нічний простій.',
          difficulty: 'Principal'
        },
        {
          q: 'Як не допустити, щоб денне копіювання SWIM поклало чутливі до затримок ERP або VoIP на філіальному WAN?',
          a: 'Обмежуйте паралельні потоки на сайт, маркуйте bulk SCP/HTTPS трафік Catalyst Center у низькопріоритетні черги QoS (`CS1`/`AF11`) і тримайте bulk-частку нижче 40% від CIR.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому високий міжконтинентальний RTT (150–250 ms) уповільнює передачу SCP значно сильніше за номінал каналу?',
          a: 'Класичний SSH/SCP має обмежені вікна ковзання на потік порівняно з сучасним автотюнінгом TCP, що різко ріже швидкість одного зʼєднання при великому RTT.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо 3 світчі впали з `Distribution Failed`, чи можна все одно запустити на них активацію в суботньому вікні?',
          a: 'Ні! Сувора цілісність машини станів SWIM забороняє перехід `Distribution Failed -> Activation Scheduled` — ці світчі не мають перевіреного образу на flash і мусять спершу завершити `Distributed`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання передач 100M проти 1G WAN у вкладці SWIM `#/academy/catalyst-center`',
        objectives: ['Вкладка 3 (SWIM Campaign FSM) у `#/academy/catalyst-center`'],
        steps: [
          'Викличте `estimate_site_distribution_minutes()` для 40 × `C9300` (1240 MB) на каналах `100M` проти `1000M`.',
          'Змініть вікно (`120m` проти `240m`) та паралельність (`4` проти `12`) у симуляторі, щоб побачити перехід `Window Fit?`.',
          'Перевірте заборону переходу `Distribution Failed -> Activation Scheduled` у правилах `catc-tools.test.cjs`.'
        ]
      }
    },
    {
      title: 'Rozdzielenie Distribution od Activation oraz inżynieria przepustowości WAN i czasu transferu',
      designBrief:
        'Oblicz dokładny czas transferu obrazów po ograniczonych łączach fabrycznych 100M–1G, ogranicz współbieżność SCP/HTTPS dla ochrony ERP i oddziel dzienną dystrybucję od krótkiego nocnego okna aktywacji.',
      overview:
        'Jednoczesne kopiowanie obrazów IOS-XE `.bin` o rozmiarze 1.24 GB z centralnego VIP Catalyst Center do 40 przełączników przez **łącze WAN 100 Mbps w fabryce** wysyca 100% pasma — dławiąc ERP/MES i zrywając SCP timeoutami! Inżynierowie Principal **rozdzielają Distribution (staging) od Activation (restart)**, wyliczają realny czas transferu (`size * 8 / effective_WAN_cap`), limitują strumienie per lokalizacja i zamykają SHA-512 PRZED nocą serwisową.',
      keyConcepts: [
        {
          term: 'Faza Distribution (bezpieczny dzienny pre-staging)',
          detail: 'Kopiuje obraz na flash (`HTTPS`/`SCP`) i weryfikuje sumy kontrolne bez zmiany wskaźników rozruchu ani restartu. Planuj ją z kilkudniowym wyprzedzeniem i limitem pasma WAN!'
        },
        {
          term: 'Wzór czasu transferu WAN i ograniczanie współbieżności',
          detail: '`Transfer Seconds = (Switches * Image_MB * 8 bits/byte) / (Allowed_WAN_Mbps)`. Przykład: 40 × `1 240 MB` = `49.6 GB` (~`396.8 Gb`). Przy limicie `40 Mbps` na łączu 100M transfer trwa ~`9 920s (~2.75 h)` — pochłonąłby całe okno nocne!'
        },
        {
          term: 'Faza Activation (ograniczone czasowo okno restartów)',
          detail: 'Activation przełącza `packages.conf`, wykonuje restart (`~10–15 min` ze stosem / ROMMON), odnawia łączność z kontrolerem i odpala post-checki.'
        }
      ],
      architectureDetails: [
        'Wpływ opóźnienia WAN (150–250 ms RTT między kontynentami): wysokie RTT mocno ogranicza pojedyncze okno TCP/SCP; planuj współbieżność `2–4` przełączniki na lokalizację i start z 3–5-dniowym wyprzedzeniem.',
        'Pułapka łączenia w jednym oknie: jednoczesne zaplanowanie Distribution i Activation w 2-godzinnym oknie na łączu 100M marnuje 2 godziny na kopiowanie i kończy się 0 zaktualizowanych urządzeń.',
        'Warunek wstępny i ryzyko: nigdy nie puszczaj nieograniczonej dystrybucji po wąskim łączu MPLS bez kolejkowania QoS Scavenger/Bulk (`CS1`/`AF11`), by SCP nie zdusił głosu ani ERP.',
        'Deterministyczne wycofanie: samo Distribution nie rusza bootowania; w razie wysycenia WAN wstrzymaj kolejkę z zerowym wpływem na ruch przełączników.'
      ],
      cliTitles: [
        'Kalkulator czasu transferu SWIM po WAN i współbieżności w Pythonie (Stdlib)',
        'Ochrona QoS Bulk Scavenger dla stagingu SWIM przez WAN'
      ],
      expected:
        'Simulated evidence: planer pasma ogranicza dzienną dystrybucję SWIM w klasie DSCP `CS1`/`AF11` (licząc godziny dla `100 Mbps` vs `1 Gbps`), zostawiając nocne okno wyłącznie na aktywację.',
      comparisonTable: {
        title: 'Łączona noc aktualizacji vs rozdzielony potok SWIM',
        headers: ['Metryka', 'Distribution + Activation w jednym oknie', 'Wczesny Distribution + okno Activation'],
        rows: [
          ['**Czas transferu na łączu 100M**', 'Zajmuje 165 min z 180-minutowego okna nocnego!', '`0 min` w oknie nocnym (wgrane 3 dni wcześniej!)'],
          ['**Skutek uszkodzonego pobrania**', 'Wykryte o 02:00 w nocy porażką zmiany', 'Wykryte i ponowione spokojnie w godzinach pracy'],
          ['**Przepustowość okna aktywacji**', '0–10 przełączników na noc', 'Pełna pojemność okna (40+ przełączników w partiach)']
        ]
      },
      troubleshooting: [
        {
          symptom: '4-godzinne okno weekendowe zdążyło zaktualizować tylko 6 z 40 przełączników magazynu przed zamrożeniem',
          causes: ['Kampania połączyła Distribution z Activation na łączu 100M przy 180 ms RTT z centralnego DC.'],
          resolution: ['Rozdziel kampanię: wgraj Distribution 72h wcześniej z limitem QoS (`max 2–4` na wolny WAN), potwierdź 100% `Distributed` w piątek i wykonaj samo Activation w sobotę w nocy.']
        },
        {
          symptom: 'Dzienna dystrybucja SWIM przez łącze fabryczne 100M wywołała timeouty ERP',
          causes: ['Równoległe transfery bez limitu wysyciły 100% łącza WAN bez kształtowania QoS.'],
          resolution: ['Wstrzymaj kolejkę, ogranicz równoległe transfery na lokalizację (`<= 2`) i wymuś QoS DSCP AF11/CS1 na wyjściu WAN.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego kampanie SWIM w 50 lokalizacjach muszą rozdzielać Distribution obrazów od ich Activation?',
          a: 'B1-B2: Kopiowanie gigabajtów po WAN dzieje się dni wcześniej bez przerw w sieci, zostawiając krótkie okno nocne na same restarty. Szczegóły Senior: na łączu fabrycznym 100 Mbps (40 Mbps dla ruchu bulk) 40 × 1.24 GB potrzebuje blisko 3 godzin na samo pobranie i SHA-512! Rozdzielenie wyłapuje braki flash zawczasu i skraca nocny przestój.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zapobiec dławieniu ERP i VoIP przez dzienny staging SWIM na łączu oddziału?',
          a: 'Limituj równoległe sesje na oddział, oznacz ruch SCP/HTTPS Catalyst Center do kolejki niskiego priorytetu QoS (`CS1`/`AF11`) i utrzymuj transfer bulk poniżej 40% CIR łącza.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wysoki RTT między kontynentami (150–250 ms) mocno spowalnia pojedynczy transfer SCP względem pasma łącza?',
          a: 'Klasyczny SSH/SCP ma małe stałe okno ślizgowe w porównaniu z nowoczesnym strojeniem TCP; wysokie opóźnienie gwałtownie tnie przepustowość pojedynczego strumienia.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy można aktywować 3 przełączniki ze statusem `Distribution Failed` w sobotnim oknie?',
          a: 'Nie! Maszyna stanów SWIM blokuje przejście `Distribution Failed -> Activation Scheduled` — urządzenia nie mają zweryfikowanego obrazu i muszą najpierw przejść do `Distributed`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Modelowanie okien 100M vs 1G WAN w zakładce SWIM `#/academy/catalyst-center`',
        objectives: ['Zakładka 3 (SWIM Campaign FSM) w `#/academy/catalyst-center`'],
        steps: [
          'Uruchom `estimate_site_distribution_minutes()` dla 40 × `C9300` (1240 MB) na łączach `100M` vs `1000M`.',
          'Zmieniaj długość okna (`120m` vs `240m`) oraz współbieżność (`4` vs `12`), obserwując zmianę `Window Fit?`.',
          'Zweryfikuj blokadę przejścia `Distribution Failed -> Activation Scheduled` w testach `catc-tools.test.cjs`.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. catc-swim-2000switch-campaign-wave-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-2000switch-campaign-wave-architecture',
    {
      title: 'Архітектура глобальної кампанії SWIM на 2 000 світчів: 3 регіони, хвилі, пілот, паралельність і Stop Conditions',
      designBrief:
        'Оркеструйте оновлення 2 000 світчів у 50 локаціях (EMEA/AMER/APAC) із урахуванням змін на заводах, пілота Canary, розділення відмов, резерву інженерів на місці та жорстких Stop Conditions.',
      overview:
        'Оновлення **2 000 комутаторів у 50 сайтах у 3 регіонах (EMEA, AMER, APAC)** — це інженерна програма, а не одна кнопка «Вибрати всі -> Оновити»! Заводи працюють 24/6 із рідкісними вікнами, різним WAN та різною підтримкою «віддалених рук». Успіх тримається на схемі **Canary Pilot -> Wave A (резервне плече) -> пауза-прогрів -> Wave B (основне плече / цехи)** із **жорсткими числовими Stop Conditions** та **резервом рук відновлення**.',
      keyConcepts: [
        {
          term: 'Canary-пілот і стратифікація когорт',
          detail: 'Ніколи не оновлюйте 500 світчів одразу! Почніть з **лабораторії + одного лояльного офісу Canary (`3–5` світчів цільових PID)**, потримайте `48–72 год` під наглядом CPU/памʼяті/Assurance/ISE і лише потім масштабуйте регіональні хвилі.'
        },
        {
          term: 'Ізоляція доменів відмов (ніколи не оновлюйте обидва резервні плечі разом)',
          detail: 'У будівлі з парою розподілу (`Dist-A`, `Dist-B`) чи парою WAN-маршрутизаторів: спершу оновіть **Wave A (резервне плече 1)** -> перевірте LACP/OSPF/BGP + 15 хв стабільності -> лише ПОТІМ **Wave B (основне плече 2)**. Виробничі комірки `IE-3400` суворо привʼязані до зупинки ліній!'
        },
        {
          term: 'Жорсткі Stop Conditions і резерв на відновлення',
          detail: 'Не перевантажуйте свою пропускну здатність OOB-відновлення! Обмежуйте нічну паралельність під наявних інженерів NOC і на місцях (`<= 1–2 заводи/ніч`, `5–8` у хвилі) та ЗУПИНЯЙТЕ наступні хвилі, якщо `>1` світч упав у `Recovery Required` чи зникли сусіди.'
        }
      ],
      architectureDetails: [
        'Послідовність за 3 часовими поясами: виконуйте APAC (`UTC+8/+9`), EMEA (`UTC+1`) і AMER (`UTC-5/-6`) у їхні місцеві нічні години по черзі — не навантажуйте центральний NOC трьома континентами одночасно.',
        'Flex Ordering у Catalyst Center (`2.3.7+`): використовуйте гнучке послідовно-паралельне групування, чітко розводячи стеки Access і пари Distribution, щоб розподіл не перезавантажувався під активним оновленням доступу.',
        'Передумова та ризик: запуск 300 світчів на 15 заводах без місцевої підтримки в одній задачі паралізує ескалації NOC, якщо баг IOS-XE зупинить 10 майданчиків у `Recovery Required`.',
        'Детермінований відкат / зупинка хвилі: спрацьовування Stop Condition миттєво ставить на паузу чи скасовує *ще не запущені* хвилі, концентруючи NOC на одному проблемному вузлі.'
      ],
      cliTitles: [
        'Макет хвильової кампанії SWIM на 50 сайтів / 2 000 світчів (синтетичний графік)',
        'Логіка автоматичних воріт після хвилі (концепт агрегатора Python)'
      ],
      expected:
        'Simulated evidence: трирегіональна поетапна кампанія розводить ядра A/B на різні ночі, вимагає soak-тест Ring 0 Canary і автоматично зупиняє наступні хвилі при збої post-check.',
      comparisonTable: {
        title: 'Параметри масштабування кампанії для 4 типів майданчиків',
        headers: ['Тип майданчика (із 50)', 'Обмеження вікна', 'Правило пілоту / паралельності', 'Вимога місцевих рук'],
        rows: [
          ['**Завод (`MFG`)**', 'Лише запланована зупинка виробничої лінії', 'Стейджинг за 72 год; `max 4–6` стеків одночасно', '**Обовʼязково інженер на місці або перевірений OOB**'],
          ['**Склад логістики (`WHS`)**', 'Нічні вікна між змінами (`02:00–05:00`)', 'Повільний `100M` WAN: `max 2` одночасні передачі', 'Перевірений LTE OOB / консольний сервер'],
          ['**Офіс (`OFC`)**', 'Ніч у вихідні дні', 'Стандартно `6–8` світчів одночасно на будівлю', 'Черговий NOC L2 + огляд вранці у понеділок'],
          ['**Ядро ЦОД (`DC`)**', 'Виділене вікно Core CAB', '`1` шасі / член SVL за раз (послідовно)', '**Інженер на місці в ЦОД + Proactive TAC Case**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кампанія SWIM зупиняється на 50% у `Warehouse-A` з `Pre-check Failed` після успішних попередніх хвиль',
          causes: ['Не провели масовий аудит flash/дуплексу за тиждень до робіт; на `Warehouse-A` лишилося `1.2x` flash через старі `.bin`.'],
          resolution: ['Проганяйте **SWIM Upgrade Readiness Engine** (`labs/catc-swim-readiness-engine/`) по всіх 2 000 світчах за 7 днів до старту хвиль і чистьте flash заздалегідь.']
        },
        {
          symptom: 'Обидва комутатори розподілу перезавантажилися в одній партії, відключивши цех на 14 хвилин',
          causes: ['Автоматизація обʼєднала `Dist-SW01` та `Dist-SW02` в одну нерозділену задачу з `concurrency >= 2`.'],
          resolution: ['Жорстко розносьте парні вузли ядра/розподілу між **Wave A (резервний)** і **Wave B (основний)** із перевіркою LACP/OSPF між хвилями!']
        }
      ],
      interviewQA: [
        {
          q: 'Як би ви спланували глобальну кампанію оновлення прошивок для 2 000 світчів на 50 заводах, офісах і ЦОД у 3 регіонах?',
          a: 'B1-B2: Скопіювати образи заздалегідь, протестувати малий пілот, оновлювати малими регіональними хвилями з розведенням парних світчів і зупинкою при збоях. Детальніше рівня Senior: за 72 год провести денний Distribution із QoS; почати з 3–5 світчів Canary + 72 год нагляду; планувати заводи під вікна зупинки ліній із перевіреним OOB; рознести пари Dist/Core між Wave A і B із пост-перевірками pyATS та автоматичними Stop Conditions.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому пропускна здатність «резерву відновлення» (OOB-консолі й люди на місці) мусить обмежувати нічну паралельність SWIM?',
          a: 'Навіть при 99.5% успіху на 2 000 пристроях ~10 світчів статистично потрапляють у збій flash, SFP або ROMMON — якщо підняти 400 ребутів за ніч із двома OOB-інженерами, заводи стоятимуть у темряві.',
          difficulty: 'Principal'
        },
        {
          q: 'Назвіть три конкретні Stop Conditions, які зобовʼязані миттєво зупинити подальші хвилі SWIM.',
          a: '(1) Будь-яка відмова SVL ядра/розподілу або >=1–2 стеки у `Recovery Required`, (2) зникнення пірів BGP/OSPF чи половини ніг LACP на post-check, (3) стрибок CRC-помилок чи відмов 802.1X ISE після ребуту.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка функція Catalyst Center 2.3.7 допомагає уникати одночасного падіння парних вузлів у груповому SWIM?',
          a: 'Гнучке послідовне та паралельне групування пристроїв (sequential/parallel grouping), що дозволяє оновлювати пари розподілу по черзі при паралельних батчах незалежного доступу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Планування безпечної кампанії на 2 000 світчів у симуляторі SWIM',
        objectives: ['Вкладка SWIM Simulator у `#/academy/catalyst-center`'],
        steps: [
          'Сплануйте хвилю `C9300-48UXM` для `PL` проти `ALL` країн, підбираючи вікно та паралельність до `Window Fit? = YES`.',
          'Проаналізуйте розміри `Pilot / Wave-A / Wave-B` та інваріанти Stop Criteria.',
          'Внесіть збій `post-routing-fail` на головному вузлі та перевірте спрацьовування аварійної зупинки.'
        ]
      }
    },
    {
      title: 'Architektura globalnej kampanii SWIM dla 2 000 przełączników: 3 regiony, fale, pilotaż i Stop Conditions',
      designBrief:
        'Orkiestruj aktualizację 2 000 przełączników w 50 lokalizacjach (EMEA/AMER/APAC) z uwzględnieniem zmian produkcyjnych, pilotażu Canary, izolacji domen awarii, rezerwy rąk zdalnych i twardych Stop Conditions.',
      overview:
        'Aktualizacja **2 000 przełączników w 50 lokalizacjach w 3 regionach (EMEA, AMER, APAC)** to program inżynierski, a nie przycisk „Zaznacz wszystko -> Aktualizuj”! Fabryki pracują 24/6 z rzadkimi oknami, różnym WAN i różną dostępnością wsparcia na miejscu. Sukces daje sekwencja **Canary Pilot -> Wave A (zapasowa noga) -> Soak Gate -> Wave B (noga główna / hale)** z **twardymi warunkami Stop** oraz **rezerwą odzyskiwania**.',
      keyConcepts: [
        {
          term: 'Pilotaż Canary i stratyfikacja kohort',
          detail: 'Nigdy nie aktualizuj 500 przełączników naraz! Zacznij od **labu + jednego biura Canary (`3–5` sztuk różnych PID)**, obserwuj przez `48–72 h` CPU/pamięć/Assurance/ISE i dopiero wtedy skaluj fale regionalne.'
        },
        {
          term: 'Izolacja domen awarii (nigdy obu redundantnych ramion jednocześnie)',
          detail: 'W budynku z parą dystrybucyjną (`Dist-A`, `Dist-B`) lub parą routerów WAN: zaktualizuj najpierw **Wave A (ramię 1)** -> sprawdź LACP/OSPF/BGP + 15 min stabilizacji -> dopiero potem **Wave B (ramię 2)**. Komórki OT `IE-3400` tylko podczas postoju linii!'
        },
        {
          term: 'Twarde Stop Conditions i rezerwa zespołu odzyskiwania',
          detail: 'Nie wyprzedzaj własnej przepustowości konsoli OOB! Limituj współbieżność nocną do dostępnych rąk NOC i lokalnych (`<= 1–2 fabryki/noc`, `5–8` na falę) i PRZERYWAJ kolejne fale przy `>1` urządzeniu w `Recovery Required`.'
        }
      ],
      architectureDetails: [
        'Harmonogram dla 3 stref czasowych: uruchamiaj okna APAC (`UTC+8/+9`), EMEA (`UTC+1`) i AMER (`UTC-5/-6`) kolejno według lokalnych nocy — bez przeciążania centralnego NOC w trzech strefach naraz.',
        'Flex Ordering w Catalyst Center (`2.3.7+`): sekwencyjno-równoległe grupowanie pozwala dokładnie rozdzielić restart szaf dostępowych i par dystrybucyjnych.',
        'Warunek wstępny i ryzyko: wrzucenie 300 przełączników w 15 nieobsadzonych fabrykach do jednego zadania paraliżuje eskalacje, jeśli błąd IOS-XE zatrzyma 10 hal w `Recovery Required`.',
        'Deterministyczne wycofanie / wstrzymanie fali: warunek Stop natychmiast wstrzymuje *nierozpoczęte* fale, skupiając cały zespół na diagnozie jednego nieudanego kroku.'
      ],
      cliTitles: [
        'Plan falowej kampanii SWIM dla 50 lokalizacji / 2 000 przełączników (harmonogram syntetyczny)',
        'Automatyczna bramka po fali w agregatorze Python (koncepcja)'
      ],
      expected:
        'Simulated evidence: 3-regionalna kampania rozdziela rdzenie A/B na osobne noce, wymusza wygrzewanie Ring 0 Canary i automatycznie wstrzymuje kolejne fale po awarii post-checku.',
      comparisonTable: {
        title: 'Zmienne planowania kampanii dla 4 typów lokalizacji',
        headers: ['Typ lokalizacji (z 50)', 'Ograniczenie okna', 'Zasada pilotażu i współbieżności', 'Wymóg wsparcia lokalnego'],
        rows: [
          ['**Fabryka (`MFG`)**', 'Ścisłe postoje linii produkcyjnej', 'Staging 72h wcześniej; `max 4–6` stosów naraz', '**Obowiązkowy technik na miejscu lub sprawdzony OOB**'],
          ['**Magazyn (`WHS`)**', 'Przerwy między zmianami (`02:00–05:00`)', 'Wolny `100M` WAN: `max 2` równoległe transfery', 'Przetestowany serwer konsolowy / LTE OOB'],
          ['**Biuro (`OFC`)**', 'Noce weekendowe', 'Standardowo `6–8` przełączników naraz na budynek', 'Standardowy NOC L2 + weryfikacja w poniedziałek rano'],
          ['**Rdzeń Data Center (`DC`)**', 'Dedykowane okno Core CAB', '`1` obudowa / członek SVL naraz (sekwencyjnie)', '**Inżynier DC na miejscu + Proactive TAC Case**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kampania SWIM staje w połowie na `Warehouse-A` ze statusem `Pre-check Failed`, mimo że wcześniejsze fale EMEA przeszły',
          causes: ['Nie uruchomiono audytu flash/dupleksu z wyprzedzeniem; na `Warehouse-A` zostało `1.2x` flash przez stare `.bin`.'],
          resolution: ['Uruchamiaj **SWIM Upgrade Readiness Engine** (`labs/catc-swim-readiness-engine/`) na całej flocie 7 dni przed kampanią i czyść pamięć wcześniej!']
        },
        {
          symptom: 'Oba przełączniki dystrybucyjne zrestartowały się razem, odcinając halę produkcyjną na 14 minut',
          causes: ['Automatyzacja wrzuciła `Dist-SW01` i `Dist-SW02` do jednego nieuporządkowanego zadania z `concurrency >= 2`.'],
          resolution: ['Rozdziel redundantne pary rdzenia/dystrybucji między **Wave A (zapasowy)** i **Wave B (główny)** z obowiązkową kontrolą LACP/OSPF pomiędzy falami!']
        }
      ],
      interviewQA: [
        {
          q: 'Jak zaplanujesz globalną kampanię aktualizacji firmware dla 2 000 przełączników w 50 zakładach, biurach i DC w 3 regionach?',
          a: 'B1-B2: Wgrać obrazy wcześniej, przetestować mały pilotaż, aktualizować w małych falach z rozdzieleniem redundantnych par i zatrzymać przy błędach. Szczegóły Senior: dystrybucja w dzień 72h wcześniej z QoS; start od 3–5 przełączników Canary + 72h obserwacji; okna fabryk zgrane z postojami i sprawdzonym OOB; pary Dist/Core rozdzielone na Wave A/B z bramkami pyATS oraz automatycznym Stop.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego „rezerwy odzyskiwania” (konsole OOB i technicy lokalni) muszą dyktować limit nocnej współbieżności SWIM?',
          a: 'Nawet przy 99.5% skuteczności na 2 000 urządzeń ~10 przełączników statystycznie utknie na flashu, SFP lub w ROMMON — jeśli zrestartujesz 400 urządzeń w jedną noc mając 2 inżynierów OOB, kilka zakładów stanie bez sieci.',
          difficulty: 'Principal'
        },
        {
          q: 'Podaj trzy konkretne warunki Stop Conditions natychmiast zatrzymujące kolejne fale SWIM.',
          a: '(1) Awaria pary SVL rdzenia/dystrybucji albo >=1–2 stosy w `Recovery Required`, (2) utrata sąsiedztw BGP/OSPF lub połowy linków LACP w post-checku, (3) skok błędów CRC lub odrzuceń 802.1X ISE po restarcie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka funkcja Catalyst Center 2.3.7 pomaga zapobiec jednoczesnemu restartowi par redundantnych w SWIM?',
          a: 'Elastyczne grupowanie sekwencyjno-równoległe pozwala aktualizować pary dystrybucyjne kolejno, przy jednoczesnym równoległym aktualizowaniu niezależnych szaf dostępowych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Zaplanuj bezpieczną kampanię 2 000 przełączników w symulatorze SWIM',
        objectives: ['Zakładka SWIM Simulator w `#/academy/catalyst-center`'],
        steps: [
          'Zaplanuj falę `C9300-48UXM` dla `PL` vs `ALL` krajów, dobierając okno i współbieżność do `Window Fit? = YES`.',
          'Przeanalizuj liczebności `Pilot / Wave-A / Wave-B` oraz warunki Stop Criteria.',
          'Wstrzyknij `post-routing-fail` na głównym przełączniku i zweryfikuj wyzwalacz zatrzymania kampanii.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. catc-swim-failure-taxonomy-state-machine
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-failure-taxonomy-state-machine',
    {
      title: 'Класифікація збоїв SWIM і цілісність FSM: Distribution проти Activation, Reconnection та Post-Routing',
      designBrief:
        'Діагностуйте окремі домени відмов SWIM (`Pre-check`, `Distribution`, `Activation`, `Reboot/Reconnection`, `Post-check Routing/Interface`) без хибних повторів чи неможливих переходів станів.',
      overview:
        'Однакове реагування на всі помилки SWIM марнує нічні вікна! Збій **`Distribution Failed`** (обрив WAN чи битий SHA-512 на flash) **не впливає на трафік** і не чіпає завантаження; **`Activation Failed`** (`auto-abort-timer` чи блок перед ребутом) безпечно скасовує рестарт; таймаут **`Reconnection Pending`** означає, що світч ребутнувся, але шлях управління (`OSPF`, `VTY ACL`, `SFP speed`) зламався; а **`Post-check Failed`** ловить тиху втрату сервісів попри живий пінг!',
      keyConcepts: [
        {
          term: 'Доперезавантажувальні збої без простою (`Missing Prerequisites`, `Pre-check Failed`, `Distribution Failed`)',
          detail: 'Площина пересилання на 100% не зачеплена! Причини: `<2.5x` flash, незавершений `install commit`, блокування SCP фаєрволом чи помилка SHA-512.'
        },
        {
          term: 'Збої під час активації та відновлення звʼязку (`Activation In Progress`, `Reconnection Pending`, `Recovery Required`)',
          detail: 'Комутатор реально перезавантажився! Причини таймауту повернення: (а) збій старту / `V-Mismatch` / ROMMON (`switch:`), АБО (б) нова ОС піднялась, але маршрут управління зник через BGP/OSPF, LACP чи пул DHCP Mgmt.'
        },
        {
          term: 'Цілісність скінченного автомата (заборонені стрибки станів)',
          detail: 'І в реальній оркестрації Catalyst Center, і в нашому 15-становому навчальному симуляторі SWIM пристрій зі стану `Distribution Failed` **НЕ МОЖЕ перейти** напряму в `Activation Scheduled` чи `Completed` — спершу слід полагодити копіювання і пройти `Distributed`!'
        }
      ],
      architectureDetails: [
        'Помилкові тривоги на великих стеках з 8 членів C9300 або оновленні ROMMON: великий стек підіймає всі ASIC та кільце StackWise до 12–18 хвилин; передчасно не оголошуйте комутатор «цеглиною» на 7-й хвилині без консолі/пінгу.',
        'Регресія SFP на аплинках після оновлення: нові гілки IOS-XE інколи посилюють перевірку `RS-FEC` або DOM на сторонніх/старіших 25G/10G трансиверах — лишаючи аплинк у `notconnect`/`err-disabled` після ребуту.',
        'Передумова та ризик: НІКОЛИ не натискайте в сліпу повтор **Activate** для вузла в `Reconnection Pending` або `Post-check Failed`, доки не перевірили OOB-консоль чи `show logging` — подвійний ребут погіршує відновлення стеку.',
        'Детермінований відкат: негайно підключайтесь по OOB-консолі при перевищенні SLA `Reconnection Pending`, щоб відрізнити робочу ОС із битим маршрутом (ремонт інтерфейсу без ребуту) від циклу в ROMMON (завантаження старого `packages.conf` / Golden з flash).'
      ],
      cliTitles: [
        'Перші 5 хвилин сортування по OOB-консолі, коли світч не повернувся після SWIM',
        'Навчальна матриця класифікації збоїв у 15-становому SWIM FSM'
      ],
      expected:
        'Simulated evidence: 15-становий автомат SWIM відхиляє невалідні переходи (`Distribution Failed -> Completed`) та розділяє OOB Сценарій A (IOS-XE піднялась, маршрут аплинка зламався) і Сценарій B (запит `switch:` у ROMMON).',
      comparisonTable: {
        title: 'Таксономія збоїв SWIM, вплив на трафік та стратегія відновлення',
        headers: ['Стадія збою', 'Вплив на трафік?', 'Основні ознаки', 'Негайна дія'],
        rows: [
          ['**Distribution Failed**', 'Нуль простою', 'Таймаут SCP/HTTPS, помилка SHA-512, дроп ACL', 'Перевірити VIP досяжність + повторити Distribution удень'],
          ['**Pre-check Failed**', 'Нуль простою', 'Малий `flash-N:`, незбережений конфіг, хворий SVL', '`install remove inactive` / `wr mem` / ремонт члена'],
          ['**Reconnection Timeout (OS Up)**', 'Втрата сайту/аплинка', 'OOB бачить IOS-XE, але Po1/OSPF впали', 'Перевірити `show etherchannel` / SFP FEC / OSPF MTU через OOB'],
          ['**Reconnection Timeout (ROMMON)**', 'Весь світч лежить', 'OOB показує `switch:` або `V-Mismatch`', 'Завантажити попередній образ із `flash:` через OOB-консоль'],
          ['**Post-check Failed**', 'Часткова втрата сервісів', 'Mgmt пінгується, але впали сусіди `bgp`/`ospf`', 'Звірити див post-check; виконати `install rollback` або ремонт маршруту']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Світч успішно завершив ребут SWIM (`Managed` у Catalyst Center), але VoIP телефони та цехові AP на складі мовчать',
          causes: ['Керування повернулось по резервному шляху, проте модуль PoE (`show power inline`), ISE 802.1X або транк `Po2` деградували (`Post-check Failed`).'],
          resolution: ['Завжди додавайте перевірки сервісної площини (`show power inline`, `show authentication sessions count`, `show ip ospf neighbor`) у Post-Checks перед закриттям робіт.']
        },
        {
          symptom: 'Після активації світч висить у `Reconnection Pending`, хоча через OOB працює на старій ОС `17.9.4a`',
          causes: ['Спрацював захисний `install activate auto-abort-timer` (або boot вказав на старий образ), проте контролер пропустив фінальну SNMP-пастку.'],
          resolution: ['Перевірте `show version` і `show install summary` через SSH/OOB, запустіть Inventory `Resync` та зʼясуйте причину відкату на flash.']
        }
      ],
      interviewQA: [
        {
          q: 'Що відбувається операційно, коли Distribution SWIM пройшов на 49 світчах, а Activation впала чи зависла на світчі #12?',
          a: 'B1-B2: Інші 49 комутаторів не постраждали, а стан світча #12 залежить від того, чи спрацював авто-відкат, чи потрібна OOB-консоль. Детальніше рівня Senior: спершу по OOB або пінгу зʼясуйте, чи #12 впав у ROMMON/V-Mismatch, чи повернувся за `auto-abort-timer`, чи підняв нову ОС зі зламаним аплинком/SFP/OSPF (`Reconnection Pending`). Паралельно Stop Conditions заморожують решту хвиль.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому комутатор здатен сам повернутися до робочого трафіку на СТАРІЙ версії IOS-XE після невдалої активації?',
          a: 'Коли оновлення використовує `install add ... activate auto-abort-timer` без миттєвого `commit`, непідтвердження `install commit` у відведений час змушує світч автоматично перезавантажитись у попередній зафіксований набір `packages.conf`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як під час нічного вікна відрізнити інцидент `Distribution Failed` від інциденту `Post-check Failed`?',
          a: '`Distribution Failed` стається до перезавантаження (збій копіювання/хешу) з нульовим простоєм, тоді як `Post-check Failed` фіксується ПІСЛЯ ребуту, коли IP управління повернувся, але CLI-перевірки сусідств (`OSPF`, `EtherChannel`, `BGP`) не зійшлися з базою.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому навчальний скінченний автомат, що забороняє `Distribution Failed -> Completed`, корисний для тестування оркестраторів?',
          a: 'Реальні оркестратори зобовʼязані тримати інваріанти станів, щоб баги в скриптах повторів не могли помилково позначити пристрій `Completed`, коли образ навіть не дійшов до flash.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення всіх 11 сценаріїв відмов усередині SWIM FSM `#/academy/catalyst-center`',
        objectives: ['Вкладка 3 у `#/academy/catalyst-center`'],
        steps: [
          'Протестуйте `interrupted-transfer`, `reconnect-timeout`, `post-routing-fail` і `manual-intervention-required` у симуляторі.',
          'Порівняйте фінальні стани FSM (`Distribution Failed` проти `Recovery Required` та `Post-check Failed`).',
          'Перегляньте OOB-плейбуки для Сценарію A (ОС піднялась) і Сценарію B (ROMMON `switch:`).'
        ]
      }
    },
    {
      title: 'Taksonomia awarii SWIM i spójność FSM: Distribution vs Activation, Reconnection i Post-Routing',
      designBrief:
        'Diagnozuj oddzielne domeny awarii SWIM (`Pre-check`, `Distribution`, `Activation`, `Reboot/Reconnection`, `Post-check Routing/Interface`) bez błędnych ponowień ani niemożliwych przeskoków stanów.',
      overview:
        'Jednakowe reagowanie na każdy błąd SWIM marnuje okna serwisowe! Status **`Distribution Failed`** (zerwanie WAN czy zły SHA-512) **nie przerywa ruchu** i nie dotyka rozruchu; **`Activation Failed`** (`auto-abort-timer` lub blokada przed restartem) wycofuje zmianę czysto; timeout **`Reconnection Pending`** oznacza restart z zerwaną ścieżką zarządzania (`OSPF`, `VTY ACL`, `SFP speed`); a **`Post-check Failed`** wykrywa cichą utratę usług mimo żywego pingu!',
      keyConcepts: [
        {
          term: 'Błędy przed restartem bez przestoju (`Missing Prerequisites`, `Pre-check Failed`, `Distribution Failed`)',
          detail: 'Płaszczyzna przekazywania ruchu jest w 100% nienaruszona! Typowe przyczyny: `<2.5x` flash, brak `install commit`, blokada SCP przez zaporę lub błędny SHA-512.'
        },
        {
          term: 'Awarie podczas aktywacji i powrotu (`Activation In Progress`, `Reconnection Pending`, `Recovery Required`)',
          detail: 'Przełącznik wykonał restart! Timeout powrotu wynika albo z: (a) uszkodzonego startu / `V-Mismatch` / ROMMON (`switch:`), ALBO (b) startu nowego OS przy zerwaniu trasy zarządzania przez BGP/OSPF, LACP lub DHCP Mgmt.'
        },
        {
          term: 'Integralność maszyny stanów (zakazane przeskoki)',
          detail: 'Zarówno w rzeczywistym Catalyst Center, jak i w naszym 15-stanowym symulatorze SWIM urządzenie ze stanu `Distribution Failed` **NIE MOŻE przejść** wprost do `Activation Scheduled` ani `Completed` — najpierw musi naprawić transfer i osiągnąć `Distributed`!'
        }
      ],
      architectureDetails: [
        'Fałszywe alarmy na 8-członowych stosach C9300 lub aktualizacji ROMMON: duży stos uruchamia ASIC i pierścień nawet 12–18 minut; nie ogłaszaj trwałej awarii w 7. minucie bez sprawdzenia konsoli/pingu.',
        'Regresje FEC optyki SFP po aktualizacji: nowsze IOS-XE potrafią wymusić ostrzejszą negocjację `RS-FEC` lub DOM na starszych/nieoryginalnych modułach 25G/10G — zostawiając uplink w stanie `notconnect`/`err-disabled`.',
        'Warunek wstępny i ryzyko: NIGDY nie klikaj ślepo ponowienia **Activate** na urządzeniu w stanie `Reconnection Pending` lub `Post-check Failed` przed sprawdzeniem konsoli OOB i `show logging`.',
        'Deterministyczne wycofanie: po przekroczeniu SLA `Reconnection Pending` wejdź przez konsolę OOB, rozróżniając sprawny OS z urwaną trasą (naprawa bez restartu) od pętli w ROMMON (boot starego `packages.conf` / Golden z flash).'
      ],
      cliTitles: [
        'Triaż pierwszych 5 minut na konsoli OOB przy braku powrotu przełącznika po SWIM',
        'Edukacyjna macierz klasyfikacji awarii w 15-stanowym SWIM FSM'
      ],
      expected:
        'Simulated evidence: 15-stanowy automat SWIM odrzuca nieprawidłowe przeskoki (`Distribution Failed -> Completed`) i rozdziela OOB Scenariusz A (IOS-XE działa, brak uplinka) od Scenariusza B (ROMMON `switch:`).',
      comparisonTable: {
        title: 'Taksonomia awarii SWIM, wpływ i strategia odzyskiwania',
        headers: ['Etap awarii', 'Wpływ na ruch?', 'Główne symptomy', 'Natychmiastowa akcja'],
        rows: [
          ['**Distribution Failed**', 'Zero przestoju', 'Timeout SCP/HTTPS, błąd SHA-512, blokada ACL', 'Sprawdź dostępność VIP + ponów Distribution w dzień'],
          ['**Pre-check Failed**', 'Zero przestoju', 'Mało `flash-N:`, niezapisany konfig, chory SVL', 'Wykonaj `install remove inactive` / `wr mem` / napraw członka'],
          ['**Reconnection Timeout (OS Up)**', 'Utrata lokalizacji/uplinka', 'OOB widzi IOS-XE, leży Po1 lub OSPF', 'Sprawdź `show etherchannel` / SFP FEC / OSPF MTU przez OOB'],
          ['**Reconnection Timeout (ROMMON)**', 'Cały przełącznik niedostępny', 'OOB pokazuje `switch:` lub `V-Mismatch`', 'Uruchom poprzedni obraz z `flash:` przez konsolę OOB'],
          ['**Post-check Failed**', 'Częściowa utrata usług', 'Mgmt pinguje, utracony sąsiad `bgp`/`ospf`', 'Porównaj diff post-check; użyj `install rollback` lub napraw routing']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik zakończył restart SWIM ze statusem `Managed`, lecz telefony VoIP i AP w magazynie nie działają',
          causes: ['Ruch zarządzania wrócił po ścieżce zapasowej, ale moduł PoE (`show power inline`), 802.1X ISE lub trunk `Po2` uległy regresji (`Post-check Failed`).'],
          resolution: ['Zawsze umieszczaj kontrole usług (`show power inline`, `show authentication sessions count`, `show ip ospf neighbor`) w Post-Checks przed akceptacją fali!']
        },
        {
          symptom: 'Po aktywacji przełącznik wisi w `Reconnection Pending`, choć przez OOB widać działającą starą wersję `17.9.4a`',
          causes: ['Zadziałał bezpiecznik `install activate auto-abort-timer` (lub boot wskazywał stary obraz), lecz kontroler przegapił końcową pułapkę SNMP.'],
          resolution: ['Sprawdź `show version` i `show install summary` przez SSH/OOB, wykonaj Inventory `Resync` i przeanalizuj powód wycofania na flash.']
        }
      ],
      interviewQA: [
        {
          q: 'Co dzieje się operacyjnie, gdy Distribution SWIM powiodło się na 49 przełącznikach, a Activation zawiodła lub przekroczyła czas na #12?',
          a: 'B1-B2: Pozostałe 49 urządzeń jest nietkniętych, a status #12 zależy od automatycznego wycofania lub odzyskania przez konsolę OOB. Szczegóły Senior: sprawdź po OOB lub pingu, czy #12 wpadł w ROMMON/V-Mismatch, cofnął się przez `auto-abort-timer`, czy uruchomił nowy OS ze zerwanym uplinkiem/SFP/OSPF (`Reconnection Pending`), podczas gdy Stop Conditions blokują kolejne fale.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przełącznik po nieudanej aktywacji potrafi samodzielnie wrócić do pracy na STARYM IOS-XE?',
          a: 'Gdy wdrożenie używa `install add ... activate auto-abort-timer` bez natychmiastowego `commit`, brak potwierdzenia `install commit` przed upływem timera powoduje automatyczny restart do poprzedniego zatwierdzonego `packages.conf`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak w oknie nocnym odróżnić incydent `Distribution Failed` od `Post-check Failed`?',
          a: '`Distribution Failed` pojawia się przed restartem (błąd transferu/SHA-512) bez przerwy w ruchu, natomiast `Post-check Failed` PO restarcie, gdy zarządzanie wróciło, lecz asercje (`OSPF`, `EtherChannel`, `BGP`) nie zgadzają się z bazą.',
          difficulty: 'Senior'
        },
        {
          q: 'W czym pomaga jawny automat stanów zabraniający `Distribution Failed -> Completed` podczas testów automatyzacji?',
          a: 'Rzeczywiste orkiestratory muszą pilnować niezmienników stanów, aby błędy w skryptach ponowień nigdy nie oznaczyły fałszywie urządzenia jako `Completed`, gdy obraz nie przeszedł walidacji na flash.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Prześledź wszystkie 11 scenariuszy awarii w SWIM FSM `#/academy/catalyst-center`',
        objectives: ['Zakładka 3 w `#/academy/catalyst-center`'],
        steps: [
          'Przetestuj `interrupted-transfer`, `reconnect-timeout`, `post-routing-fail` i `manual-intervention-required` w symulatorze.',
          'Porównaj stany końcowe FSM (`Distribution Failed` vs `Recovery Required` vs `Post-check Failed`).',
          'Przejrzyj procedury OOB dla Scenariusza A (OS uruchomiony) i Scenariusza B (ROMMON `switch:`).'
        ]
      }
    }
  );

  // =========================================================================
  // 14. catc-swim-rollback-boundaries-manual-recovery
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-rollback-boundaries-manual-recovery',
    {
      title: 'Межі відкату SWIM, обмеження `install rollback`, ручне відновлення з ROMMON і аудит Change Evidence',
      designBrief:
        'Уникайте міфу про чарівну кнопку «Undo» в SWIM: опануйте точні правила IOS-XE `install abort`/`install rollback`, робочі процеси перетегування Golden для даунгрейду, відновлення ROMMON з USB/TFTP і доказові звіти змін.',
      overview:
        'Небезпечний міф у корпоративних мережах стверджує, ніби Catalyst Center уміє миттєво в один клік відкотити будь-яку невдалу прошивку! **Реальність:** контролер координує SWIM, проте після виконання `install commit` (або коли світч втратив IP-досяжність / впав у ROMMON / зловив `V-Mismatch`) **контролер фізично не дістанеться до вузла**! Справжній відкат вимагає знання меж `install`, витримки старих пакетів на flash і незмінних пакетів доказів змін.',
      keyConcepts: [
        {
          term: 'Таймер `auto-abort` до фіксації проти `install rollback` після `commit`',
          detail: 'До `install commit` діють `auto-abort-timer` або `install abort`. Після `commit` команда `install rollback to id <base_id>` працює ЛИШЕ за умови, що старі `.pkg` ще лишилися на flash (не видалені командою `install remove inactive`!) — І все одно викликає **повторний ребут із простоєм**!'
        },
        {
          term: 'Обмеження «Даунгрейду через повторне тегування попереднього Golden»',
          detail: 'Повторне призначення старого релізу як Golden в Image Repository дозволяє спустити хвилю даунгрейду ТІЛЬКИ тоді, коли комутатор **досяжний і в стані `Managed`**! Ізольовані або ROMMON-світчі відновлюються суворо через OOB-консоль.'
        },
        {
          term: 'Незмінний пакет доказів змін (Pre + During + Post)',
          detail: 'Кожна кампанія SWIM мусить архівувати: передзмінний хеш Golden Config, базу Pre-Check/Assurance, лог SHA-512, точні мітки часу активації, пост-перевірку (`show version`, `show install summary`, OSPF/BGP/LACP) і винятки для аудитів SOC2/ISO-27001.'
        }
      ],
      architectureDetails: [
        'НІКОЛИ не запускайте `install remove inactive` *відразу* в ту саму ніч після успішної активації: витримайте `7–14 днів` стабільної роботи, перш ніж стирати точки відкату на flash!',
        'Аварійне відновлення `V-Mismatch` у стеку: якщо Member 2 завантажився з іншою версією, перевірте `software auto-upgrade enable` на Active або вручну підсуньте ідентичний пакет через консоль/USB (`flash-2:`) і перезапустіть.',
        'Передумова та ризик: даунгрейд через далекі гілки IOS-XE (напр. `17.15 -> 17.3`) може зірватися через несумісний оновлений ROMMON або нові команди в `startup-config` — завжди звіряйте матрицю даунгрейду в Release Notes!',
        'Детермінований відкат: тримайте попередній зафіксований базовий інстал-поінт (`show install rollback`), резервний `startup-config` і підписану флешку `usbflash0:` із перевіреним Golden `.bin` на віддалених заводах без локального складу.'
      ],
      cliTitles: [
        'Перевірка безпечного відкату IOS-XE і правила паузи перед очищенням після апгрейду',
        'Аварійний процес відновлення з ROMMON (`switch:`) через TFTP / USB (Simulated)'
      ],
      expected:
        'Simulated evidence: збереження неактивних `.pkg` файлів на 7–14 днів дозволяє швидкий `install rollback` на завантажених світчах, тоді як SOP відновлення ROMMON піднімає збої `switch:` з локального flash/USB.',
      comparisonTable: {
        title: 'Стан збою SWIM проти реальної можливості відкату',
        headers: ['Стан відмови', 'Чи відкотить Catalyst Center сам?', 'Фактичний механізм відновлення'],
        rows: [
          ['Недосяжний після ребуту (баг ОС)', '**Ні** (контролер втратив IP-звʼязок)', 'OOB-консоль -> завантаження старого `packages.conf`/USB + відновлення конфігу'],
          ['Досяжний із багом L2/маршрутизації після commit', 'Частково (повернути тег старого Golden і запустити хвилю)', 'CLI `install rollback to id <X>` АБО SWIM даунгрейд (вимагає нового ребуту!)'],
          ['Спрацював `auto-abort-timer` до commit', 'Вбудований таймер IOS-XE відкочує сам', 'Світч автоматично перезавантажується у попередній committed набір'],
          ['`ROMMON` / `V-Mismatch` на члені стеку', '**Ні** (потрібен фізичний/OOB доступ)', 'Локальна консоль OOB `boot flash:` / `usbflash0:` + `software auto-upgrade`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер після виявлення бага маршрутизації 17.12 через 4 години запускає `install rollback to base`, а IOS-XE відповідає `No rollback point found`',
          causes: ['Автоматизація виконала `install remove inactive` одразу наприкінці нічного скрипту, видаливши старі пакети для `install rollback`!'],
          resolution: ['Перезалийте попередній Golden `.bin` на `flash:` по SCP/HTTPS (або USB) і проведіть `install add file ... activate commit` даунгрейд; забороніть `install remove inactive` раніше ніж через `>= 7 днів`.']
        },
        {
          symptom: 'Світч на заводі застряг у `switch:` ROMMON через 40 хв після ребуту, коли до найближчого інженера кілька годин дороги',
          causes: ['Майданчик не мав перевіреного OOB-консольного сервера І підготовленої USB-флешки `usbflash0:` із Golden `.bin` на місці.'],
          resolution: ['Вимагайте тестування OOB-доступу та збереження підписаного аварійного USB-носія з робочим `.bin` та архівом конфігу на кожному заводі ДО початку хвилі SWIM.']
        }
      ],
      interviewQA: [
        {
          q: 'Чи відкочує Catalyst Center автоматично кожне невдале оновлення SWIM на 2 000 світчах? Поясніть реальність.',
          a: 'B1-B2: Ні — контролер не здатен відновити недосяжні світчі чи збій завантаження; там потрібне відновлення через OOB-консоль. Детальніше рівня Senior: щойно втрачено керування або світч опинився в ROMMON/V-Mismatch, Catalyst Center безсилий. Відкат покладається або на до-комітний `auto-abort-timer` IOS-XE, або на збережені для `install rollback` старі пакети (ще один ребут), або на локальний USB/TFTP через OOB.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ваш ранбук SWIM повинен забороняти `install remove inactive` у ту саму ніч після оновлення?',
          a: '`install remove inactive` стирає неактивні `.pkg` попередньої версії — знищуючи швидкий локальний `install rollback to id <X>`, якщо прихована деградація спливе наступного дня! Витримуйте 7–14 днів перед очищенням.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо світч перейшов у `Completed` в SWIM, але через 2 дні на специфічному транку виявився баг LACP, як відкотити його через Catalyst Center?',
          a: 'Знову позначте попередній перевірений реліз як Golden для цільової групи сайтів/пристроїв в Image Repository і проведіть плановий цикл Distribute + Activate даунгрейду (звіривши сумісність ROMMON у Release Notes).',
          difficulty: 'Senior'
        },
        {
          q: 'Які пʼять артефактів входять до автоматизованого звіту Change Evidence після хвилі на 50 світчів?',
          a: 'Передзмінні хеші Golden-конфігів, базові лічильники Pre-Check (сусіди/інтерфейси), перевірка SHA-512 образів, часові мітки переходів (`taskId`) і пост-змінні паритетні дифи.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит умов `install rollback` та формування пакета Change Evidence',
        objectives: ['Імітація IOS-XE `show install rollback`', 'Чеклист аварійного `.bin` на місці'],
        steps: [
          'Простежте, чому `install remove inactive` блокує швидкий `install rollback to id` до завершення витримки.',
          'Зафіксуйте 5-кроковий чеклист відновлення ROMMON через USB/OOB для віддалених заводів.',
          'Згенеруйте симульований пакет SWIM Change Evidence у `catc-tools` чи `labs/catc-change-report-generator/`.'
        ]
      }
    },
    {
      title: 'Granice wycofania SWIM, limity `install rollback`, ręczne odzyskiwanie ROMMON i audyt Change Evidence',
      designBrief:
        'Obal mit magicznego przycisku „Cofnij” w SWIM: opanuj zasady IOS-XE `install abort`/`install rollback`, proces downgrade’u przez ponowne tagowanie Golden, odzyskiwanie ROMMON z USB/TFTP i raporty dowodowe.',
      overview:
        'Groźny mit w sieciach enterprise głosi, że Catalyst Center potrafi jednym kliknięciem cofnąć każdą nieudaną aktualizację! **Rzeczywistość:** kontroler koordynuje SWIM, ale po wykonaniu `install commit` (albo gdy przełącznik utraci łączność / wpadnie w ROMMON / dostanie `V-Mismatch`) **kontroler nie sięgnie urządzenia**! Niezawodne odzyskiwanie wymaga rozumienia reguł `install`, utrzymania starych paczek na flash oraz paczek dowodowych zmiany.',
      keyConcepts: [
        {
          term: 'Pre-commit `auto-abort-timer` vs post-commit `install rollback`',
          detail: 'Przed `install commit` działają `auto-abort-timer` i `install abort`. Po `commit` polecenie `install rollback to id <base_id>` wymaga obecności starych `.pkg` na flash (nieusuniętych przez przedwczesne `install remove inactive`!) ORAZ wymusza kolejny **pełny restart z przerwą w ruchu**!'
        },
        {
          term: 'Ograniczenie „Downgrade przez ponowne oznaczenie poprzedniego Golden”',
          detail: 'Przywrócenie tagu Golden na starsze wydanie pozwala Catalyst Center wypchnąć falę downgrade’u WYŁĄCZNIE wtedy, gdy przełącznik pozostaje **osiągalny i `Managed`**! Martwe lub będące w ROMMON wymagają konsoli OOB.'
        },
        {
          term: 'Niezmienny pakiet dowodowy zmiany (Pre + During + Post)',
          detail: 'Każda kampania SWIM musi archiwizować: hasze kopii bazowej, bazę Pre-Check/Assurance, logi SHA-512, dokładne znaczniki czasowe aktywacji, porównanie Post-Check (`show version`, `show install summary`, OSPF/BGP/LACP) i wyjątki dla audytów SOC2/ISO-27001.'
        }
      ],
      architectureDetails: [
        'NIGDY nie wykonuj `install remove inactive` *natychmiast* tej samej nocy po udanej aktywacji: odczekaj `7–14 dni` stabilnej pracy przed usunięciem punktów wycofania (chyba że pojemność flash pilnie tego wymaga później).',
        'Awaryjne odzyskiwanie `V-Mismatch` w stosie: gdy Member 2 wystartował z inną wersją, sprawdź `software auto-upgrade enable` na Active albo wgraj pasujące pakiety przez konsolę/USB (`flash-2:`) i zsynchronizuj restart.',
        'Warunek wstępny i ryzyko: cofanie wersji przez dalekie gałęzie IOS-XE (np. `17.15 -> 17.3`) może nie powieść się przez zaktualizowany na stałe ROMMON lub nową składnię `startup-config` — najpierw sprawdź Release Notes!',
        'Deterministyczne wycofanie: przechowuj poprzedni punkt bazowy (`show install rollback`), kopię `startup-config` oraz opisaną pamięć `usbflash0:` ze sprawdzonym Golden `.bin` w oddalonych zakładach.'
      ],
      cliTitles: [
        'Weryfikacja bezpiecznego wycofania IOS-XE i higiena okresu stabilizacji po aktualizacji',
        'Awaryjna procedura odzyskiwania ROMMON (`switch:`) przez TFTP / USB (Simulated)'
      ],
      expected:
        'Simulated evidence: zachowanie nieaktywnych plików `.pkg` przez 7–14 dni umożliwia szybki `install rollback` na działających urządzeniach, a SOP ROMMON odtwarza awarie `switch:` z lokalnego flash/USB.',
      comparisonTable: {
        title: 'Stan awarii SWIM vs rzeczywista możliwość wycofania',
        headers: ['Stan awarii', 'Czy Catalyst Center wycofa sam?', 'Faktyczny mechanizm odzyskiwania'],
        rows: [
          ['Nieosiągalny po restarcie (błąd OS)', '**Nie** (kontroler stracił łączność IP)', 'Konsola OOB -> start poprzedniego `packages.conf`/USB + przywrócenie konfiguracji'],
          ['Osiągalny z błędem L2/routingu po commit', 'Częściowo (przywróć stary tag Golden i zaplanuj downgrade)', 'CLI `install rollback to id <X>` LUB downgrade SWIM (wywołuje kolejny restart!)'],
          ['Wygasł `auto-abort-timer` przed commit', 'Wbudowany timer IOS-XE cofa zmianę sam', 'Przełącznik automatycznie wraca po restarcie do zatwierdzonych pakietów'],
          ['`ROMMON` / `V-Mismatch` na członku stosu', '**Nie** (wymaga dostępu fizycznego/OOB)', 'Lokalna konsola OOB `boot flash:` / `usbflash0:` + `software auto-upgrade`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier po odkryciu błędu routingu 17.12 po 4 godzinach wpisuje `install rollback to base`, lecz IOS-XE zgłasza `No rollback point found`',
          causes: ['Skrypt wykonał `install remove inactive` od razu na koniec nocnego okna, kasując paczki potrzebne dla `install rollback`!'],
          resolution: ['Przekopiuj stary Golden `.bin` na `flash:` przez SCP/HTTPS (lub USB), wykonaj pełny downgrade `install add file ... activate commit` i zakazuj `install remove inactive` przed upływem `>= 7 dni`.']
        },
        {
          symptom: 'Przełącznik fabryczny stoi w `switch:` ROMMON 40 min po restarcie, a technik jest kilka godzin drogi od zakładu',
          causes: ['Zakład nie miał sprawdzonego dostępu OOB ANI przygotowanego na miejscu pendrive’a `usbflash0:` z obrazem Golden `.bin`.'],
          resolution: ['Wymagaj przetestowanego OOB i opisanego awaryjnego nośnika USB ze znanym działającym Golden `.bin` i kopią konfiguracji na terenie zakładu przed falami SWIM.']
        }
      ],
      interviewQA: [
        {
          q: 'Czy Catalyst Center automatycznie wycofuje każdą nieudaną aktualizację SWIM w flocie 2 000 urządzeń? Wyjaśnij jak działa naprawdę.',
          a: 'B1-B2: Nie — kontroler nie naprawi nieosiągalnych przełączników ani awarii startu; potrzebna jest konsola OOB. Szczegóły Senior: gdy przełącznik straci łączność zarządzania albo trafi do ROMMON/V-Mismatch, Catalyst Center nie ma do niego dostępu. Wycofanie zależy od przed-komitowego `auto-abort-timer` IOS-XE, zachowanych paczek do `install rollback` (kolejny restart) lub odzyskania po OOB z USB/TFTP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego procedura SWIM musi zabraniać wykonania `install remove inactive` na koniec tej samej nocy serwisowej?',
          a: '`install remove inactive` kasuje poprzednie nieaktywne pliki `.pkg` — niszcząc szybki lokalny powrót przez `install rollback to id <X>`, gdyby regresja ujawniła się po dobie! Odczekaj 7–14 dni.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli przełącznik zakończył SWIM jako `Completed`, ale 2 dni później wyszedł błąd LACP, jak cofniesz go przez Catalyst Center?',
          a: 'Oznacz ponownie poprzednie sprawdzone wydanie jako Golden dla tej lokalizacji/kohorty w Image Repository i zaplanuj falę Distribute + Activate w dół (po sprawdzeniu zgodności ROMMON w Release Notes).',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie pięć artefaktów powinno znaleźć się w zautomatyzowanym raporcie Change Evidence po zakończeniu fali 50 przełączników?',
          a: 'Hasze konfiguracji sprzed zmiany, bazowe liczniki Pre-Check (sąsiedztwa/interfejsy), logi weryfikacji SHA-512 obrazów, znaczniki czasu przejść (`taskId`) i porównania Post-Check.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt warunków `install rollback` i budowa paczki Change Evidence',
        objectives: ['Symulacja `show install rollback` IOS-XE', 'Checklista awaryjnego `.bin` na miejscu'],
        steps: [
          'Prześledź, dlaczego `install remove inactive` uniemożliwia szybki `install rollback to id` do czasu okresu stabilizacji.',
          'Udokumentuj 5-krokową checklistę odzyskiwania ROMMON z USB/OOB dla zdalnych hal fabrycznych.',
          'Wygeneruj symulowaną paczkę SWIM Change Evidence z `catc-tools` lub `labs/catc-change-report-generator/`.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. catc-swim-post-upgrade-routing-l2-reconciliation
  // =========================================================================
  regTopic(
    'cisco',
    'catc-swim-post-upgrade-routing-l2-reconciliation',
    {
      title: 'Несправності L2/L3 після оновлення: регресії маршрутизації, оптика FEC та повторна синхронізація версій',
      designBrief:
        'Діагностуйте тихі збої після SWIM, коли світчі пінгуються, але втрачають пірів BGP/OSPF, впираються в несумісність `RS-FEC` на 25G SFP28 або показують стару ОС у дашбордах через пропущений Resync.',
      overview:
        'Навіть коли Catalyst Center SWIM звітує **Succeeded**, а комутатор повернувся у `Managed`, продакшн може зламатися непомітно: новий IOS-XE змінює параметри `RS-FEC` на сторонніх кабелях 25G SFP28/DAC, регресії MTU/BFD рвуть OSPF/BGP, або сам Catalyst Center не встигає чи зриває фінальну синхронізацію інвентарю, залишаючи в GUI **стару версію ПЗ**!',
      keyConcepts: [
        {
          term: 'Чому пінг управління проходить, а BGP/OSPF/клієнти лежать після ребуту',
          detail: 'У дноплечому розподілі Loopback0 лишається доступним через Link-A, поки Link-B на 25G SFP28 (`fec auto` проти `cl91`) не піднімається на новій ОС — обрізаючи половину ECMP або ронячи VRF-трафік!'
        },
        {
          term: 'Некоректна версія ПЗ на екрані після успішного апгрейду',
          detail: 'Одразу після ребуту `show version` показує `17.12.4`, але Inventory Catalyst Center тримає `17.9.4a`, доки не пройде відкладений Post-SWIM Resync (або якщо VTY/SNMP обірвався під стартовим навантаженням CPU!).'
        },
        {
          term: 'Автоматизовані ворота паритету PyATS / Command Runner',
          detail: 'Порівнюйте точні лічильники до і після: активні порти (`connected`), сусіди OSPF (`FULL`), BGP `Established`, звʼязані порти LACP (`P`) та приріст CRC.'
        }
      ],
      architectureDetails: [
        'Дисципліна стабілізації CPU після старту (`0–5 хв`): одразу після завантаження C9300/C9500 процеси IOSd, масові ре-автентифікації 802.1X і обмін LSA OSPF підіймають CPU; вичекайте `3–5 хвилин` після відновлення звʼязку перед фінальним PyATS-знімком.',
        'Передумова та ризик: ніколи не закривайте вікно на ядрі/розподілі лише по зеленій іконці «Device Reconnected» у Catalyst Center — звіряйте `show ip route summary` і рівні Rx DOM (`show interfaces transceiver detail`).',
        'Детермінований відкат: знімайте повну базу оптичних FEC і BGP/OSPF (`labs/catc-change-report-generator/`); якщо регресія оптики чи протоколу не лікується швидко (`fec cl91/off`), виконайте керований відкат у межах вікна.'
      ],
      cliTitles: [
        'Команди сортування паритету та регресій після активації (IOS-XE)',
        'Автоматизована логіка порівняння паритету маршрутів і інтерфейсів (Python)'
      ],
      expected:
        'Simulated evidence: автоматичний перед/після-див перевіряє стани сусідів `OSPF`/`BGP`, прапорці звʼязки `EtherChannel` (`P`), корінь STP і рівні оптичного DOM одразу після ребуту активації.',
      comparisonTable: {
        title: 'Симптом після оновлення -> Діагностика -> Виправлення',
        headers: ['Аномалія після ребуту', 'Вигляд у контролері', 'Корінна причина та рішення'],
        rows: [
          ['GUI показує стару ОС після `Completed`', 'Червона невідповідність ПЗ', 'Зірвався пост-активаційний Resync -> запустіть Inventory Resync вручну'],
          ['Впав лінк 25G/100G між `C9500` і фаєрволом', 'Здоровʼя `Degraded` / втрата шляху', 'Нова ОС змінила типовий `fec` -> узгодьте `fec auto`/`cl91` з обох боків'],
          ['Зникли окремі підмережі; світч пінгується', 'GUI показує Reachable!', 'Сусід OSPF/BGP застряг в `EXSTART` -> звірте лічильники сусідів до/після']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі 20 світчів оновились уночі (`show version` показує `17.12.4`), але в понеділок Compliance показує 4 із них на старій `17.9.4a`',
          causes: ['Автоматичний пост-SWIM Resync зловив таймаут VTY/SNMP під час масового ребуту 20 світчів одночасно.'],
          resolution: ['Виділіть ці 4 світчі в `Provision > Inventory`, запустіть **Actions > Inventory > Resync Device** і підтвердьте `collectionStatus === "Managed"` та `17.12.4`.']
        },
        {
          symptom: 'C9500 розподілу оновився і пінгується, але впало WAN-сусідство OSPF після ребуту',
          causes: ['Нова версія IOS-XE посилила перевірку MTU / BFD або змінила інтерпретацію `passive-interface`/ключів шифрування.'],
          resolution: ['Запустіть `check_post_upgrade_parity()` проти передзмінної бази, перевірте `show ip ospf interface` і `show logging`, виправте або відкотіть у вікні.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Catalyst Center може показувати світч як `Reachable` після активації SWIM, поки половина заводу втратила маршрутизований звʼязок?',
          a: 'B1-B2: Management IP лишається доступним по резервному шляху, тоді як маршрутизація чи інший аплинк зламався. Детальніше рівня Senior: Loopback0 доступний через друге плече, поки основний OSPF-сусід, BGP-сесія або 25G лінк (`FEC`) не піднялись на новій ОС. Лише автоматичні перед/після-дифи маршрутів та інтерфейсів доводять відсутність регресій.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому після SWIM-оновлення 50 світчів 3 із них усе ще показують СТАРУ версію ПЗ в інвентарі Catalyst Center?',
          a: 'Автоматичний пост-активаційний Inventory Resync зловив таймаут VTY/SNMP під час завантаження CPU або впав у `Partial Collection Failure` (чи ще не дійшов у чергу опитування).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому пост-перевірки паритету мусять зачекати 3–5 хвилин після повернення пінгу?',
          a: 'Агрегація LACP, обмін LSA OSPF, встановлення сесій BGP та масова ре-автентифікація 802.1X EAPoL потребують 2–4 хв до стабілізації; миттєві перевірки дають хибні тривоги.',
          difficulty: 'Senior'
        },
        {
          q: 'На яку оптичну регресію слід звертати увагу при оновленні 25G аплинків Catalyst 9300/9500 на свіжі збірки IOS-XE?',
          a: 'На зміну типових режимів `RS-FEC` проти `BASE-R` (`cl91`/`cl74`/`off`) і жорсткішу перевірку DOM на сторонніх або старіших 25G SFP28/DAC (`err-disabled` або мовчазне непідняття лінку).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Автоматизована звірка паритету маршрутизації та інтерфейсів до/після апгрейду',
        objectives: ['Оффлайн-словники метрик до та після оновлення'],
        steps: [
          'Проженіть `check_post_upgrade_parity()` на еталонній та деградованій (`втрачено 1 OSPF-піра`, `+20 CRC`) фікстурах.',
          'Додайте перевірку `collectionStatus == "Managed"` і збігу `softwareVersion == golden_target` після Resync.',
          'Перевірте спрацьовування критерію аварійного відкату.'
        ]
      }
    },
    {
      title: 'Awarie L2/L3 po aktualizacji: regresje routingu, optyka FEC i ponowna synchronizacja inwentarza',
      designBrief:
        'Diagnozuj ciche błędy po SWIM, gdy przełączniki odpowiadają na ping, lecz tracą sąsiadów BGP/OSPF, trafiają na niezgodność `RS-FEC` na 25G SFP28 lub wyświetlają stary OS przez pominięty Resync.',
      overview:
        'Nawet gdy Catalyst Center SWIM zgłasza **Succeeded**, a przełącznik wraca jako `Managed`, produkcja może ucierpieć niezauważalnie: nowy IOS-XE zaostrza negocjację `RS-FEC` na kablach 25G SFP28/DAC, regresje MTU/BFD zrywają OSPF/BGP lub sam Catalyst Center przegapia końcowy Resync, zostawiając w GUI **starą wersję oprogramowania**!',
      keyConcepts: [
        {
          term: 'Dlaczego ping zarządzania działa, gdy BGP/OSPF lub klienci leżą po restarcie',
          detail: 'W podwójnym uplinku Loopback0 dalej odpowiada po Link-A, podczas gdy Link-B na 25G SFP28 (`fec auto` vs `cl91`) nie podnosi linku w nowym OS — tnąc ECMP o połowę lub wycinając VRF!'
        },
        {
          term: 'Nieaktualna wersja OS w GUI po udanej aktualizacji',
          detail: 'Zaraz po restarcie `show version` pokazuje `17.12.4`, lecz inwentarz Catalyst Center wyświetla `17.9.4a`, dopóki nie zakończy się opóźniony Post-SWIM Resync (lub jeśli VTY/SNMP zawiódł podczas obciążenia bootowania!).'
        },
        {
          term: 'Automatyczna bramka parytetu PyATS / Command Runner',
          detail: 'Porównuj dokładnie liczniki przed i po: porty aktywne (`connected`), sąsiedztwa OSPF (`FULL`), sesje BGP `Established`, powiązane linki LACP (`P`) i przyrosty CRC.'
        }
      ],
      architectureDetails: [
        'Okno stabilizacji CPU po starcie (`0–5 min`): zaraz po rozruchu C9300/C9500 procesy IOSd, masowe re-uwierzytelnienia 802.1X i wymiana LSA OSPF podbijają CPU; odczekaj `3–5 minut` przed finalnym sprawdzeniem PyATS.',
        'Warunek wstępny i ryzyko: nigdy nie uznawaj zielonej ikony „Device Reconnected” za pełny odbiór węzła dystrybucji/WAN — zweryfikuj `show ip route summary` i optykę DOM (`show interfaces transceiver detail`).',
        'Deterministyczne wycofanie: zapisuj pełne bazy optyki FEC i sąsiedztw BGP/OSPF (`labs/catc-change-report-generator/`); jeśli regresja nie ustępuje po szybkiej korekcie (`fec cl91/off`), wykonaj kontrolowany rollback w oknie.'
      ],
      cliTitles: [
        'Komendy weryfikacji parytetu i regresji po aktywacji (IOS-XE)',
        'Automatyczna logika porównania parytetu routingu i interfejsów (Python)'
      ],
      expected:
        'Simulated evidence: automatyczne porównanie przed/po uzgadnia sąsiedztwa `OSPF`/`BGP`, flagi `EtherChannel` (`P`), korzeń STP i poziomy optyczne DOM bezpośrednio po restarcie.',
      comparisonTable: {
        title: 'Symptom po restarcie -> Diagnostyka -> Rozwiązanie',
        headers: ['Anomalia po restarcie', 'Widok w kontrolerze', 'Przyczyna i naprawa'],
        rows: [
          ['GUI pokazuje stary OS po `Completed`', 'Błędny czerwony alert niezgodności SW', 'Pominęło po-aktywacyjny Resync -> uruchom ręcznie Inventory Resync'],
          ['Link 25G/100G między `C9500` a zaporą leży', 'Zdrowie `Degraded` / brak ścieżki', 'Nowy OS zmienił domyślny `fec` -> wyrównaj `fec auto`/`cl91` po obu stronach'],
          ['Brak wybranych podsieci; przełącznik pinguje', 'GUI pokazuje Reachable!', 'Sąsiad OSPF/BGP utknął w `EXSTART` -> uruchom porównanie przed/po']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie 20 przełączników zaktualizowały się w nocy (`show version` pokazuje `17.12.4`), ale w poniedziałek 4 wciąż widnieją jako `17.9.4a`',
          causes: ['Automatyczny po-SWIMowy Resync dostał timeoutu VTY/SNMP w trakcie jednoczesnego restartu grupy 20 urządzeń.'],
          resolution: ['Zaznacz te 4 urządzenia w `Provision > Inventory`, wywołaj **Actions > Inventory > Resync Device** i potwierdź `collectionStatus === "Managed"` oraz `17.12.4`.']
        },
        {
          symptom: 'Dystrybucyjny C9500 zaktualizował się i odpowiada na ping, lecz zerwał sąsiedztwo OSPF WAN po restarcie',
          causes: ['Nowszy IOS-XE zaostrzył sprawdzanie MTU / BFD lub zmienił obsługę `passive-interface`/kluczy krypto.'],
          resolution: ['Uruchom `check_post_upgrade_parity()` względem bazy sprzed zmiany, sprawdź `show ip ospf interface` oraz `show logging` i napraw lub wycofaj w oknie.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Catalyst Center może raportować przełącznik jako `Reachable` po aktywacji SWIM, mimo że pół zakładu straciło łączność routingową?',
          a: 'B1-B2: Adres zarządzania działa po zapasowej ścieżce, podczas gdy routing lub drugi uplink zawiódł. Szczegóły Senior: Loopback0 pozostaje dostępny drugim łączem, gdy główny sąsiad OSPF, sesja BGP lub link 25G SFP28 (`FEC`) nie wstanie na nowym OS. Dopiero automatyczne różnice routingu i portów przed/po dowodzą braku regresji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego po aktualizacji SWIM 50 przełączników 3 z nich wciąż pokazują STARY numer wersji w inwentarzu Catalyst Center?',
          a: 'Automatyczny Resync po aktywacji natrafił na przejściowy timeout VTY/SNMP przy wysokim CPU podczas startu (zostawiając `Partial Collection Failure`) albo nie nadszedł jeszcze harmonogram odpytania.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego kontrola parytetu po aktualizacji musi odczekać 3–5 minut po powrocie pingu?',
          a: 'Agregacja LACP, wymiana LSA OSPF, nawiązanie BGP i masowa re-autoryzacja 802.1X EAPoL potrzebują 2–4 minut na stabilizację; natychmiastowe testy wywołują fałszywe alarmy.',
          difficulty: 'Senior'
        },
        {
          q: 'Na jaką regresję warstwy optycznej trzeba uważać przy aktualizacji uplinków 25G na Catalyst 9300/9500 do nowszych wydań IOS-XE?',
          a: 'Na zmiany domyślnej negocjacji `RS-FEC` vs `BASE-R` (`cl91`/`cl74`/`off`) oraz ostrzejszą walidację DOM na nieoryginalnych lub starszych modułach 25G SFP28/DAC (`err-disabled` albo cichy brak linku).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Automatyczna kontrola parytetu routingu i interfejsów przed/po aktualizacji',
        objectives: ['Fikstury metryk przed i po aktualizacji offline'],
        steps: [
          'Przetestuj `check_post_upgrade_parity()` na fiksturze sprawnej i zdegradowanej (`utracono 1 sąsiada OSPF`, `+20 CRC`).',
          'Dodaj kontrolę `collectionStatus == "Managed"` i zgodności `softwareVersion == golden_target` po Resyncu.',
          'Zweryfikuj progi wyzwalające awaryjny rollback.'
        ]
      }
    }
  );
})();
