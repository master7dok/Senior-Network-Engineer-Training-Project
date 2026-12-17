// Localized Batch 2 Palo Alto Networks Enterprise Engineering Progression (15 Topics + 5 Subcategories + 15 Advanced Exercises)
// in Ukrainian (uk) and Polish (pl).
// CRITICAL: CLI commands, PAN-OS GUI menu labels, protocol names, and industry acronyms remain in English.
// NEVER include cliConfigs inside LEARNING_I18N topic objects!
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

  ensureVendor('uk', 'palo-alto');
  ensureVendor('pl', 'palo-alto');

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // SUBCATEGORIES (5)
  // =========================================================================
  regSub(
    'palo-alto',
    'pan-packet-flow-identity',
    {
      name: 'Внутрішня архітектура SP3, захист зон, App-ID та інженерія ідентичності',
      summary: 'Глибокий життєвий цикл сесій у dataplane, рівні захисту Zone/DoS/Packet Buffer, розв’язання залежностей App-ID і правил Application Override та відмовостійкий дизайн User-ID / Cloud Identity Engine.'
    },
    {
      name: 'Architektura SP3, ochrona stref, App-ID i inżynieria tożsamości',
      summary: 'Głęboki cykl życia sesji w dataplane, warstwy ochrony Zone/DoS/Packet Buffer, rozwiązywanie zależności App-ID i reguł Application Override oraz niezawodna architektura User-ID / Cloud Identity Engine.'
    }
  );

  regSub(
    'palo-alto',
    'pan-decryption-pki-gp',
    {
      name: 'TLS-дешифрування, відкликання PKI та інженерія GlobalProtect SAML',
      summary: 'Механіка SSL Forward Proxy проти Inbound Inspection, ієрархія Sub-CA, пастки таймаутів CRL/OCSP та архітектура Entra SAML / Split-Tunnel / HIP.'
    },
    {
      name: 'Deszyfrowanie TLS, unieważnianie PKI i inżynieria GlobalProtect SAML',
      summary: 'Mechanika SSL Forward Proxy vs Inbound Inspection, hierarchia Sub-CA, pułapki limitów czasu CRL/OCSP oraz architektura Entra SAML / Split-Tunnel / HIP.'
    }
  );

  regSub(
    'palo-alto',
    'pan-routing-nat-deep',
    {
      name: 'Між-VR витоки маршрутів, симетрія PBF та перепідписка DIPP',
      summary: 'Кілька Virtual Routers, між-VR статичні витоки `next-vr`, симетричне повернення PBF проти ECMP, а також розподіл портів DIP/DIPP і телеметрія вичерпання.'
    },
    {
      name: 'Wycieki tras między VR, symetria PBF i nadsubskrypcja DIPP',
      summary: 'Wiele Virtual Routers, statyczne wycieki między VR `next-vr`, symetryczny powrót PBF vs ECMP oraz alokacja portów DIP/DIPP i telemetria wyczerpania.'
    }
  );

  regSub(
    'palo-alto',
    'pan-ha-panorama-recovery',
    {
      name: 'Active/Active HA, стеки Panorama та керування RBAC конфігураціями',
      summary: 'Active/Active Session Owner проти Session Setup через HA3, відновлення після Split-Brain, пріоритет Template Stack, ієрархія Device Group, часткові коміти та RBAC.'
    },
    {
      name: 'Active/Active HA, stosy Panorama i zarządzanie konfiguracją RBAC',
      summary: 'Active/Active Session Owner vs Session Setup przez HA3, odzyskiwanie po Split-Brain, priorytet Template Stack, hierarchia Device Group, częściowe commity oraz RBAC.'
    }
  );

  regSub(
    'palo-alto',
    'pan-ops-lifecycle-runbooks',
    {
      name: 'Телеметрія Dataplane, відновлення RMA/MRT та життєвий цикл філії',
      summary: 'Кільцеві буфери журналів до Panorama/Syslog, тріаж DP CPU й буферів, відновлення RMA та Maintenance Mode, послідовність оновлення HA і розгортання нової філії.'
    },
    {
      name: 'Telemetria Dataplane, odzyskiwanie RMA/MRT i cykl życia oddziału',
      summary: 'Pierścieniowe bufory logów do Panorama/Syslog, triaż DP CPU i buforów, odzyskiwanie RMA i Maintenance Mode, sekwencjonowanie aktualizacji HA oraz wdrożenie oddziałowe.'
    }
  );

  // =========================================================================
  // TOPIC 1: pan-sp3-session-lifecycle
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-sp3-session-lifecycle',
    {
      title: 'Внутрішня механіка SP3: розбір на вході, Slowpath проти Fastpath, App-ID/CTD і апаратний Offload',
      designBrief: 'Простежте обробку пакета SP3 у PAN-OS від розбору L2 на вході та встановлення сесії Slowpath до інспекції Content-ID на Fastpath і критеріїв апаратного FPGA offload.',
      overview: 'На відміну від Cisco ASA/FTD (передача між процесами Snort) чи багатопроксі-шлюзів, що послідовно копіюють пакети між окремими демонами user-space, архітектура Single-Pass Parallel Processing (SP3) від Palo Alto Networks зчитує корисне навантаження пакета один раз у спільну пам’ять dataplane, поки паралельні рушії одночасно оцінюють App-ID, User-ID і Content-ID (CTD). Досконале розуміння переходів між вхідним розбором, встановленням сесії на Slowpath, перекласифікацією App-ID на Fastpath та апаратним FPGA/ASIC offload є критичним під час діагностики мікросекундних затримок, несподіваних розривів посеред потоку або перевантаження DP CPU.',
      keyConcepts: [
        {
          term: 'Вхідний розбір і базові перевірки L2–L4',
          detail: 'До пошуку в таблиці сесій драйвер NIC dataplane та вхідний парсер перевіряють Ethernet FCS/теги VLAN, довжину/контрольні суми IP-заголовка, TCP-прапорці (`tcp-reject-non-syn`), профілі Zone Protection і пороги DoS/Packet Buffer. Некоректні кадри відкидаються негайно з глобальними лічильниками (`flow_rcv_dot1q_tag_err`, `flow_tcp_non_syn_drop`) без звернення до таблиці сесій.'
        },
        {
          term: 'Встановлення сесії на Slowpath (`INIT` -> `ACTIVE`)',
          detail: 'Перший пакет (SYN або перша UDP-датаграма) не знаходить запису в хеш-таблиці сесій і потрапляє на Slowpath: пошук маршруту/PBF -> оцінка NAT-політики -> повторний пошук маршруту після DNAT -> оцінка Security Policy (за Pre-NAT IP і Post-NAT Zone) -> виділення сесії (`INIT`, потім `ACTIVE` для обох потоків c2s та s2c).'
        },
        {
          term: 'Fastpath і потоковий Content-ID (CTD)',
          detail: 'Наступні пакети напряму збігаються із 6-кортежем у таблиці сесій (`Fastpath`), оминаючи перевірку таблиць правил. Коли правило Allow підключає Security Profiles або SSL Decryption, сегменти TCP проходять через TCP-проксі/буфер перескладання у рушій Content-ID (CTD) Uniform Signature Engine для сканування IPS, AV, Anti-Spyware, URL та WildFire.'
        },
        {
          term: 'Середпотокова класифікація App-ID та Application Shift',
          detail: 'Під час TCP-рукостискання сесія стартує як `undecided` / `incomplete`. Із надходженням байтів L7 декодери визначають базові протоколи (`web-browsing`, `ssl`) і переходять до точних суб-програм (`ms-teams`, `github-base`). Кожен зсув запускає повторну оцінку Security Policy; якщо новий App-ID або порт порушує `application-default`, PAN-OS негайно розриває потік.'
        },
        {
          term: 'Апаратний / FPGA Offload сесій (`flow_offload`)',
          detail: 'На апаратних платформах середнього й високого класу PA-Series (PA-3400/5400/7000), щойно App-ID стабілізується (фінальна програма визначена) і подальша інспекція L7 Content-ID, SSL-дешифрування чи QoS shaping не потрібна, PAN-OS позначає сесію `offload: yes`, переносячи пересилання пакетів безпосередньо на матрицю Tiger/ASIC/FPGA.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: периметральний фаєрвол (HA-пара PA-3420/PA-5420) обробляє 18 Гбіт/с змішаного корпоративного SaaS (`ssl` із дешифруванням), недешифрованої реплікації баз даних (`oracle`/`postgresql` між TRUST і DC-CORE) та голосового RTP-медіа. Інженери мають гарантувати субмілісекундну пересилку для масової реплікації через апаратний offload, зберігаючи L7 Content-ID на інтернет-потоках.',
        'Інтерфейси перевірки в GUI та CLI: переглядайте глобальні параметри сесій і TCP у `Device > Setup > Session > Session Settings` та `Device > Setup > Content-ID`. Перевіряйте прапорці offload активних сесій, точний стан переходу App-ID та придатність до апаратного offload через `show session info` і `show session id <ID>` (шукайте `offload: yes` vs `no`, кортежі `c2s/s2c` NAT і `ctd_state`).',
        'Ключове значення параметрів і типова помилка: увімкнення `Disable Hardware Offload` глобально (або прив’язка важких профілів File Blocking / Vulnerability / Decryption до правил високошвидкісного резервного копіювання БД) блокує `flow_offload`, примусово спрямовуючи потоки 10+ Гбіт/с на окремі ядра DP CPU. Так само глобальне вимкнення `tcp-reject-non-syn = no` для маскування вищестоящої асиметрії маршрутів тихо ламає декодери App-ID та стан NAT.',
        'Передумови та попередження про операційний ризик: завжди зберігайте іменований XML-знімок (`save config to pre-session-tune.xml`) перед зміною таймерів `Device > Setup > Session`, `tcp-reject-non-syn` чи перемиканням апаратного offload. Перемикання offload або параметрів TCP-проксі вдень може виштовхнути активні високошвидкісні сесії з FPGA назад на DP CPU, спричинивши миттєвий стрибок DP CPU.',
        'Детермінована процедура відкату (Rollback): (1) якщо вимкнення offload або зміна параметрів сесій/TCP викликає стрибок DP CPU (`show running resource-monitor second last 30` > 80%), негайно відкотіть зміну `set deviceconfig setting session ...` або профілю (`load config from pre-session-tune.xml` і `commit`); (2) очистіть лише щойно уражені нерозвантажені тестові сесії, якщо застарілі прапорці лишилися (`clear session id <ID>`); (3) підтвердьте відновлення зростання лічильників offload у `show session info`.'
      ],
      cliTitles: [
        'Інспекція параметрів сесій SP3, умов Offload і керування TCP-перескладанням',
        'Глибока перевірка життєвого циклу сесії, апаратного Offload та лічильників SP3'
      ],
      expected: 'Simulated evidence (offline lab model): `show session info` показує активні сесії (наприклад, `14,820 / 1,048,576`), `Hardware offload: Enabled` та активну кількість offload-потоків (`6,410`). `show session id 104829` виводить узгоджені 6-кортежі `c2s` та `s2c`, `Application: ssl`, `rule: ALLOW-CORP-SAAS`, `session synced to HA peer: True` і `offload: yes` (або `offload: no`, коли на потоці лишається активним Content-ID / SSL-дешифрування).',
      comparisonTable: {
        title: 'Етапи конвеєра PAN-OS SP3: зіставлення з Cisco ASA/FTD',
        headers: ['Етап SP3', 'Основний механізм', 'Еквівалент Cisco ASA / FTD', 'Ключовий лічильник відмов PAN-OS'],
        rows: [
          ['Вхід і перевірка Zone/DoS', 'Перевірка L2–L4, Zone Protection, PBP', 'Інтерфейсний ACL + Threat Detection', 'flow_tcp_non_syn_drop, flow_dos_drop'],
          ['Встановлення Slowpath', 'Route/PBF -> NAT -> Post-NAT Route -> Security Policy', 'ASP Slowpath + вердикт Snort', 'flow_policy_deny, flow_nat_no_nat_ip'],
          ['Fastpath + App-ID', 'Хеш-пошук сесії + потоковий зсув декодера L7', 'Fastpath + Snort AppID', 'flow_appid_shift_deny, flow_fwd_l3_noarp'],
          ['Content-ID (CTD) і Decrypt', 'Однопрохідний TCP-проксі + Uniform Signature Engine', 'Окремий рушій Snort IPS/AMP', 'ctd_err_bypass, proxy_cert_validation_fail'],
          ['Апаратний Offload', 'Обхід через FPGA/ASIC після фінального App-ID (без L7 CTD)', 'ASA/FTD Flow Offload (FXOS/NPU)', 'flow_fpga_offload_err (повернення на DP CPU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час нічної реплікації БД на 10 Гбіт/с зростає затримка й одне ядро DP CPU сягає 95%+, попри підтримку апаратного offload на PA-5410.',
          causes: [
            'Security Policy для реплікації БД містить Security Profile Group (`Vulnerability` / `File Blocking`) або правило SSL Decryption, що примусово тримає кожен пакет на DP CPU замість FPGA offload.',
            'Апаратний offload сесій було глобально вимкнено (`set deviceconfig setting session offload no`) під час попереднього захоплення пакетів.'
          ],
          resolution: [
            'Перевірте `show session id <ID>` для великого потоку й подивіться `offload: no` та причину/прапорці; перевірте `show session info`, щоб упевнитися, що глобальний offload увімкнено.',
            'Перенесіть внутрішню шифровану реплікацію БД між перевіреними DC VLAN на окреме вузьке правило без надлишкового L7 File Blocking/AV (або оцініть необхідність лише IPS-профілю), щоб після фіксації App-ID увімкнувся FPGA offload.'
          ]
        },
        {
          symptom: 'Сесія чисто ініціалізується під час 3-етапного рукостискання TCP, а потім миттєво обривається після 2–3 пакетів із `session-end-reason: policy-deny`.',
          causes: [
            'Slowpath оптимістично пропустив TCP SYN за правилом App-ID (`ms-teams`), після чого App-ID посеред потоку перекласифікував потік у недозволену програму або нестандартний порт за `application-default`.',
            'Спрацював `rematch` при динамічному оновленні політики або HIP під час активної сесії.'
          ],
          resolution: [
            'Перевірте `Monitor > Logs > Traffic` на точний `Application` наприкінці сесії та `Action` = `reset-both`/`deny`.',
            'Переконайтеся, чи потребує зміщений суб-додаток (`ssl`, `stun` або `web-browsing`) чи нестандартний порт явного дозволу в політиці.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть, як встановлення сесії PAN-OS (Slowpath) переходить від `INIT` -> `ACTIVE` на Fastpath і коли потік придатний для Hardware/FPGA Offload, а коли повертається на Dataplane CPU.',
          a: 'Перший пакет (наприклад, TCP SYN) не знаходить запису в хеш-таблиці сесій і входить у Slowpath, де PAN-OS виконує пошук маршруту PBF/VR, оцінку NAT, другий пошук маршруту (якщо був DNAT) та оцінку Security Policy, встановлюючи двонапрямні записи c2s/s2c (`INIT` -> `ACTIVE`). Наступні пакети йдуть через Fastpath напряму за таблицею сесій. На апаратних платформах із FPGA offload, щойно App-ID досягає фінального сталого стану і не потрібна безперервна L7-інспекція (профілі Content-ID, SSL Decryption, Captive Portal, QoS чи захоплення пакетів), PAN-OS програмує потік у hardware offload. У разі середпотокового зсуву сигнатури, фільтра packet-diag або тригера дешифрування сесія повертається на DP CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається всередині з буферами пам’яті, Content-ID (CTD) та апаратним offload під час ідентифікації App-ID в межах одного TCP-потоку, коли `web-browsing` посеред сесії переходить у `box-net-base` або `ms-teams`?',
          a: 'PAN-OS спочатку буферизує/інспектує початкові фрагменти L7-навантаження в пам’яті dataplane, утримуючи сесію на DP CPU (запобігаючи передчасному offload). Коли декодер розпізнає `box-net-base` або `ms-teams`, App-ID оновлює метадані сесії та запускає вбудовану повторну оцінку Security Policy. Якщо збіжне правило дозволяє новий App-ID, CTD оновлює активні профілі загроз/файлів для нової програми та продовжує сканування; якщо жодне правило не дозволяє нову програму або порт порушує `application-default`, PAN-OS негайно розриває сесію та записує `policy-deny`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як довести за допомогою CLI-телеметрії, чи спричинена затримка пакетів надмірним створенням сесій на slowpath (CPS), вимкненим offload сесій або проксі-перескладанням Content-ID на DP CPU?',
          a: 'Поєднайте чотири неінвазивні CLI-перевірки: (1) `show session info` порівнює поточний CPS із лімітами платформи та показує кількість активних offload-потоків відносно всіх сесій; (2) `show running resource-monitor second last 30` виявляє перевантаження окремих ядер DP CPU або вичерпання `packet buffer` / `packet descriptor`; (3) `show counter global filter delta yes category flow` та `category ctd` розмежовують сплески алокацій slowpath і дропи проксі/перескладання CTD; (4) `show session id <ID>` на підозрілому потоці прямо підтверджує, чи є `offload: no` і які прапорці CTD/proxy утримують потік на DP CPU.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: трасування Slowpath, зсуву App-ID на Fastpath і придатності до Offload',
        objectives: [
          'Спостерігати встановлення сесії `INIT` -> `ACTIVE`, кортежі c2s/s2c та поведінку зсуву App-ID у `show session id`.',
          'Співвіднести `show counter global filter delta yes category flow` та `category ctd` під час контрольованих сплесків трафіку.'
        ],
        steps: [
          'Перевірте базовий стан `show session info` і `show running resource-monitor second last 30` на лабораторному VM-Series або апаратному фаєрволі PA.',
          'Встановіть HTTPS-потік, що збігається з `ALLOW-CORP-WEB` (`application: ssl`, `service: application-default`), і перевірте `show session all filter destination <server>` та `show session id <ID>`.',
          'Порівняйте статус `offload` із прикріпленим Security Profile Group проти чистого L4/App-ID правила на апаратному пристрої (зауважте: VM-Series не має FPGA offload і завжди показує `offload: no`).',
          'Виконайте `show counter global filter delta yes` двічі з інтервалом 10 секунд під час тестового потоку й зафіксуйте дельти `flow_*` і `ctd_*`.'
        ]
      }
    },
    {
      title: 'Mechanika wewnętrzna SP3: parsowanie wejściowe, Slowpath vs Fastpath, App-ID/CTD i Offload sprzętowy',
      designBrief: 'Prześledź przetwarzanie pakietów SP3 w PAN-OS od parsowania L2 na wejściu i zestawienia sesji na Slowpath przez inspekcję Content-ID na Fastpath aż po kryteria sprzętowego offloadu FPGA.',
      overview: 'W przeciwieństwie do Cisco ASA/FTD (przekazywanie do procesu Snort) lub urządzeń wieloproxy kopiujących pakiety kolejno między osobnymi demonami user-space, architektura Single-Pass Parallel Processing (SP3) Palo Alto Networks wczytuje zawartość pakietu jeden raz do współdzielonej pamięci dataplane, podczas gdy równoległe silniki oceniają jednocześnie App-ID, User-ID i Content-ID (CTD). Opanowanie dokładnych przejść między parsowaniem wejściowym, zestawieniem sesji Slowpath, reklasyfikacją App-ID na Fastpath oraz offloadem sprzętowym FPGA/ASIC jest niezbędne przy diagnozowaniu opóźnień mikrosekundowych, nieoczekiwanych zerwań połączeń w trakcie transmisji lub nasycenia DP CPU.',
      keyConcepts: [
        {
          term: 'Parsowanie wejściowe i bramki poprawności L2–L4',
          detail: 'Przed przeszukaniem tablicy sesji sterownik NIC w dataplane i parser wejściowy weryfikują sumę FCS Ethernet/tagi VLAN, długość/sumę kontrolną nagłówka IP, flagi TCP (`tcp-reject-non-syn`), profile Zone Protection oraz progi DoS/Packet Buffer. Nieprawidłowe ramki są natychmiast odrzucane z globalnymi licznikami (`flow_rcv_dot1q_tag_err`, `flow_tcp_non_syn_drop`) bez dotykania tablicy sesji.'
        },
        {
          term: 'Zestawienie sesji na ścieżce Slowpath (`INIT` -> `ACTIVE`)',
          detail: 'Pierwszy pakiet (SYN lub pierwszy datagram UDP) nie trafia w tablicy skrótów sesji i wchodzi na Slowpath: przeszukanie trasy/PBF -> ewaluacja polityki NAT -> powtórne przeszukanie trasy po DNAT -> ewaluacja Security Policy (według Pre-NAT IP i Post-NAT Zone) -> alokacja sesji (`INIT`, następnie `ACTIVE` dla wpisów przepływu c2s i s2c).'
        },
        {
          term: 'Fastpath i strumieniowy silnik Content-ID (CTD)',
          detail: 'Kolejne pakiety dopasowują się bezpośrednio do 6-krotki w tablicy sesji (`Fastpath`), omijając przeszukiwanie reguł. Gdy reguła Allow dołącza Security Profiles lub SSL Decryption, segmenty TCP przechodzą przez bufor proxy/składania TCP do silnika Content-ID (CTD) Uniform Signature Engine na potrzeby skanowania IPS, AV, Anti-Spyware, URL i WildFire.'
        },
        {
          term: 'Klasyfikacja App-ID w trakcie strumienia i Application Shift',
          detail: 'Podczas uzgadniania TCP sesja startuje jako `undecided` / `incomplete`. Po nadejściu bajtów L7 dekodery klasyfikują protokoły bazowe (`web-browsing`, `ssl`) i przełączają się na szczegółowe aplikacje (`ms-teams`, `github-base`). Każde przejście wywołuje ponowną ewaluację Security Policy; jeśli nowa aplikacja App-ID lub port narusza `application-default`, PAN-OS natychmiast zrywa przepływ.'
        },
        {
          term: 'Sprzętowy / FPGA Offload sesji (`flow_offload`)',
          detail: 'Na platformach sprzętowych średniej i wysokiej klasy PA-Series (PA-3400/5400/7000), gdy App-ID ustabilizuje się (ostateczna aplikacja zidentyfikowana) i nie jest wymagana ciągła inspekcja L7 Content-ID, deszyfrowanie SSL ani kolejkowanie QoS, PAN-OS oznacza sesję jako `offload: yes`, przenosząc przekazywanie pakietów bezpośrednio do matrycy Tiger/ASIC/FPGA.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: zapora brzegowa (para HA PA-3420/PA-5420) przetwarza 18 Gb/s mieszanego ruchu korporacyjnego SaaS (deszyfrowany `ssl`), nieszyfrowanej replikacji baz danych (`oracle`/`postgresql` między TRUST i DC-CORE) oraz mediów głosowych RTP. Inżynierowie muszą zagwarantować submilisekundowe przekazywanie dla masowej replikacji poprzez offload sprzętowy przy zachowaniu pełnego Content-ID dla ruchu internetowego.',
        'Ścieżki inspekcji w GUI i CLI: przeglądaj globalne parametry sesji i ustawienia TCP w `Device > Setup > Session > Session Settings` oraz `Device > Setup > Content-ID`. Inspektuj flagi offload aktywnych sesji, dokładny stan przejścia App-ID i kwalifikowalność do offloadu poprzez `show session info` i `show session id <ID>` (szukaj `offload: yes` vs `no`, krotek `c2s/s2c` NAT oraz `ctd_state`).',
        'Znaczenie kluczowych parametrów i typowy błąd: globalne włączenie `Disable Hardware Offload` (lub podpięcie ciężkich profili File Blocking / Vulnerability / Decryption do reguł wysokoprzepustowych kopii zapasowych baz danych) blokuje `flow_offload`, zmuszając przepływy 10+ Gb/s do obciążania pojedynczych rdzeni DP CPU. Podobnie wyłączenie `tcp-reject-non-syn = no` globalnie w celu ukrycia asymetrii routingu po cichu psuje dekodery App-ID i stan NAT.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zawsze zapisz nazwany zrzut XML (`save config to pre-session-tune.xml`) przed zmianą timerów `Device > Setup > Session`, `tcp-reject-non-syn` lub przełączeniem offloadu sprzętowego. Zmiana ustawień offloadu lub TCP proxy w ciągu dnia może wypchnąć aktywne wysokoprzepustowe sesje z FPGA z powrotem na DP CPU, powodując natychmiastowy skok zużycia DP CPU.',
        'Deterministyczna procedura rollbacku: (1) jeśli wyłączenie offloadu lub modyfikacja parametrów sesji/TCP wywoła skok DP CPU (`show running resource-monitor second last 30` > 80%), natychmiast wycofaj zmianę `set deviceconfig setting session ...` lub profilu (`load config from pre-session-tune.xml` i `commit`); (2) wyczyść wyłącznie nowo dotknięte nieodciążone sesje testowe, jeśli zalegają przestarzałe flagi (`clear session id <ID>`); (3) potwierdź wznowienie wzrostu liczników offloadu w `show session info`.'
      ],
      cliTitles: [
        'Inspekcja ustawień sesji SP3, kwalifikacji Offload i kontroli składania TCP',
        'Głęboka weryfikacja cyklu życia sesji, Offloadu sprzętowego oraz liczników SP3'
      ],
      expected: 'Simulated evidence (offline lab model): `show session info` wyświetla aktywne sesje (np. `14,820 / 1,048,576`), `Hardware offload: Enabled` oraz liczbę aktywnych odciążonych przepływów (`6,410`). `show session id 104829` wypisuje dopasowane 6-krotki `c2s` i `s2c`, `Application: ssl`, `rule: ALLOW-CORP-SAAS`, `session synced to HA peer: True` oraz `offload: yes` (lub `offload: no`, gdy dla strumienia nadal działa Content-ID / deszyfrowanie SSL).',
      comparisonTable: {
        title: 'Etapy potoku PAN-OS SP3: mapowanie pojęć z Cisco ASA/FTD',
        headers: ['Etap SP3', 'Główny mechanizm', 'Odpowiednik Cisco ASA / FTD', 'Kluczowy licznik odrzuceń PAN-OS'],
        rows: [
          ['Wejście i kontrola Zone/DoS', 'Kontrola L2–L4, Zone Protection, PBP', 'ACL interfejsu + Threat Detection', 'flow_tcp_non_syn_drop, flow_dos_drop'],
          ['Zestawienie Slowpath', 'Route/PBF -> NAT -> Post-NAT Route -> Security Policy', 'ASP Slowpath + werdykt Snort', 'flow_policy_deny, flow_nat_no_nat_ip'],
          ['Fastpath + App-ID', 'Przeszukanie hasza sesji + zmiana dekodera L7 w locie', 'Fastpath + Snort AppID', 'flow_appid_shift_deny, flow_fwd_l3_noarp'],
          ['Content-ID (CTD) i Decrypt', 'Jednoprzebiegowe proxy TCP + Uniform Signature Engine', 'Oddzielny silnik Snort IPS/AMP', 'ctd_err_bypass, proxy_cert_validation_fail'],
          ['Offload sprzętowy', 'Obejście na FPGA/ASIC po ustalonym App-ID (bez L7 CTD)', 'ASA/FTD Flow Offload (FXOS/NPU)', 'flow_fpga_offload_err (powrót na DP CPU)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Opóźnienia rosną i pojedynczy rdzeń DP CPU osiąga 95%+ podczas nocnej replikacji baz danych 10 Gb/s pomimo obsługi offloadu sprzętowego na PA-5410.',
          causes: [
            'Reguła Security Policy dla replikacji BD dołącza Security Profile Group (`Vulnerability` / `File Blocking`) lub regułę SSL Decryption, zmuszając każdy pakiet do pracy na DP CPU zamiast FPGA offload.',
            'Offload sprzętowy sesji został globalnie wyłączony (`set deviceconfig setting session offload no`) podczas wcześniejszego przechwytywania pakietów.'
          ],
          resolution: [
            'Sprawdź `show session id <ID>` na dużym przepływie, aby zweryfikować `offload: no` i flagi przyczyny; sprawdź `show session info`, by upewnić się, że globalny offload jest włączony.',
            'Przenieś wewnętrzną szyfrowaną replikację BD między zweryfikowanymi VLAN-ami DC do dedykowanej reguły najmniejszych uprawnień bez zbędnego L7 File Blocking/AV (lub oceń sam profil IPS), aby FPGA offload aktywował się po zablokowaniu App-ID.'
          ]
        },
        {
          symptom: 'Sesja inicjuje się poprawnie podczas 3-etapowego uzgadniania TCP, a następnie zostaje zerwana po 2–3 pakietach z powodem `session-end-reason: policy-deny`.',
          causes: [
            'Slowpath optymistycznie zezwolił na TCP SYN w ramach reguły App-ID (`ms-teams`), po czym App-ID w trakcie strumienia przeklasyfikował przepływ na niedozwoloną aplikację lub niestandardowy port przy `application-default`.',
            'Wyzwalacz `rematch` uruchomił się po dynamicznej aktualizacji polityki lub HIP w trakcie trwania sesji.'
          ],
          resolution: [
            'Sprawdź w `Monitor > Logs > Traffic` dokładną wartość `Application` na końcu sesji oraz `Action` = `reset-both`/`deny`.',
            'Zweryfikuj, czy zmieniona subaplikacja (`ssl`, `stun` lub `web-browsing`) albo niestandardowy port wymaga jawnego dopuszczenia w polityce.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij, jak zestawienie sesji PAN-OS (Slowpath) przechodzi od `INIT` -> `ACTIVE` na Fastpath oraz kiedy przepływ kwalifikuje się do Hardware/FPGA Offload, a kiedy wraca na Dataplane CPU.',
          a: 'Pakiet 1 (np. TCP SYN) nie trafia w tablicy skrótów sesji i wchodzi na Slowpath, gdzie PAN-OS wykonuje przeszukanie trasy PBF/VR, ewaluację NAT, drugie przeszukanie trasy (jeśli wystąpił DNAT) oraz ewaluację Security Policy, instalując dwukierunkowe wpisy przepływu c2s/s2c (`INIT` -> `ACTIVE`). Kolejne pakiety idą przez Fastpath bezpośrednio po tablicy sesji. Na platformach sprzętowych z offloadem FPGA, gdy App-ID osiąga ostateczny stabilny stan i nie wymaga ciągłej inspekcji L7 (profile Content-ID, SSL Decryption, Captive Portal, QoS lub przechwytywanie pakietów), PAN-OS programuje przepływ do offloadu sprzętowego. Jeśli nastąpi zmiana sygnatury w trakcie strumienia, filtr packet-diag lub wyzwalacz deszyfrowania, sesja wraca na DP CPU.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się wewnętrznie z buforami pamięci, silnikiem Content-ID (CTD) i offloadem sprzętowym podczas identyfikacji App-ID w obrębie jednego strumienia TCP, gdy `web-browsing` przechodzi w trakcie sesji w `box-net-base` lub `ms-teams`?',
          a: 'PAN-OS początkowo buforuje/inspektuje pierwsze porcje ładunku L7 w pamięci dataplane, utrzymując sesję na DP CPU (zapobiegając przedwczesnemu offloadowi). Gdy dekoder rozpozna `box-net-base` lub `ms-teams`, App-ID aktualizuje metadane sesji i uruchamia w locie ponowną ewaluację Security Policy. Jeśli dopasowana reguła zezwala na nowy App-ID, CTD aktualizuje aktywne profile zagrożeń/plików dla nowej aplikacji i kontynuuje skanowanie; jeśli żadna reguła nie zezwala na nową aplikację lub jej port narusza `application-default`, PAN-OS natychmiast zrywa sesję i loguje `policy-deny`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak udowodnić za pomocą telemetrii CLI, czy opóźnienia pakietów wynikają z nadmiernego tworzenia sesji na slowpath (CPS), wyłączonego offloadu sesji czy składania proxy Content-ID na DP CPU?',
          a: 'Połącz cztery nieinwazyjne polecenia CLI: (1) `show session info` porównuje bieżący CPS z limitami platformy i pokazuje liczbę aktywnych odciążonych przepływów względem wszystkich sesji; (2) `show running resource-monitor second last 30` identyfikuje szczyty obciążenia pojedynczych rdzeni DP CPU lub wyczerpanie `packet buffer` / `packet descriptor`; (3) `show counter global filter delta yes category flow` oraz `category ctd` oddzielają skoki alokacji slowpath od odrzuceń proxy/składania CTD; oraz (4) `show session id <ID>` na podejrzanym przepływie wprost potwierdza, czy `offload` ma wartość `no` i jakie flagi CTD/proxy zatrzymują go na DP CPU.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: śledzenie Slowpath, przejścia App-ID na Fastpath i kwalifikacji do Offloadu',
        objectives: [
          'Zaobserwować instalację sesji `INIT` -> `ACTIVE`, krotki c2s/s2c oraz zmianę App-ID w `show session id`.',
          'Skorelować `show counter global filter delta yes category flow` oraz `category ctd` podczas kontrolowanych skoków ruchu.'
        ],
        steps: [
          'Zweryfikuj bazowe wartości `show session info` i `show running resource-monitor second last 30` na laboratoryjnej zaporze VM-Series lub sprzętowej PA.',
          'Zestaw przepływ HTTPS dopasowany do `ALLOW-CORP-WEB` (`application: ssl`, `service: application-default`) i sprawdź `show session all filter destination <server>` oraz `show session id <ID>`.',
          'Porównaj status `offload` z podpiętym Security Profile Group vs czystą regułą zezwalającą L4/App-ID na sprzęcie (uwaga: VM-Series nie posiada FPGA offload i zawsze pokazuje `offload: no`).',
          'Uruchom `show counter global filter delta yes` dwukrotnie w odstępie 10 sekund podczas testowego impulsu ruchu i zanotuj delty `flow_*` oraz `ctd_*`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 2: pan-route-lookup-pbf-vr
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-route-lookup-pbf-vr',
    {
      title: 'Між-VR витоки маршрутів (`next-vr`), Policy-Based Forwarding та Enforce Symmetric Return',
      designBrief: 'Проєктуйте мульти-тенантні Virtual Routers із детермінованими витоками `next-vr`, безпекою перевизначення PBF, Enforce Symmetric Return проти ECMP і PAN-OS 11+ ARE Logical Routers.',
      overview: 'Інженери Cisco та Aruba, звиклі до VRF (`ip vrf`) і PBR (`route-map`), часто стикаються з несподіваними втратами пакетів у PAN-OS під час сегментації маршрутних доменів між кількома Virtual Routers (VR) або перенаправлення трафіку через Policy-Based Forwarding (PBF). У PAN-OS правила PBF виконуються ДО пошуку у FIB Virtual Router, статичні витоки між VR через `next-vr` є суворо односпрямованими, якщо не дзеркаляться на ОБОХ VR, а PBF `Enforce Symmetric Return` реалізує прив’язку MAC-адрес інакше, ніж `ECMP Symmetric Return` у Virtual Router. PAN-OS 11.1/11.2 також запроваджує Advanced Routing Engine (ARE) Logical Routers на базі FRR для корпоративного паритету BGP/OSPF.',
      keyConcepts: [
        {
          term: 'Кілька Virtual Routers та між-VR витоки `next-vr`',
          detail: 'Кожен VR підтримує ізольовану RIB/FIB (аналог Cisco VRF-Lite). Маршрутизація між `VR-CORP` та `VR-DMZ` вимагає статичних маршрутів із `nexthop next-vr <VR-NAME>` (або динамічного витоку BGP/OSPF у ARE Logical Routers). Важливо: витоки `next-vr` діють суворо в один бік — ви ПОВИННІ прописати відповідні зворотні маршрути в цільовому VR назад до вихідного VR.'
        },
        {
          term: 'Пріоритет оцінки Policy-Based Forwarding (PBF)',
          detail: 'Під час встановлення сесії Slowpath PAN-OS оцінює правила PBF зверху вниз ДО пошуку у таблиці FIB Virtual Router. На відміну від FIB-маршрутизації (лише за адресою призначення), PBF зіставляє Source Zone/Interface, Source/Dest IP, User-ID, Service або App-ID і примусово задає вихідний інтерфейс та next-hop IP — навіть із переходом в інший VR.'
        },
        {
          term: 'PBF `Enforce Symmetric Return` проти VR `ECMP Symmetric Return`',
          detail: 'PBF `Enforce Symmetric Return` гарантує повернення зворотних пакетів від отримувача саме на той вхідний MAC/next-hop, що був зафіксований на першому пакеті (критично для мульти-ISP вхідного DNAT або подвійних WAN-роутерів без NAT). VR `ECMP Symmetric Return` діє лише тоді, коли в межах одного VR існує кілька маршрутів рівної вартості (ECMP).'
        },
        {
          term: 'Моніторинг шляху PBF і пастка чорної діри',
          detail: 'Правило PBF без `Monitor` продовжує пересилати трафік у чорну діру, навіть якщо віддалений шлюз ISP за проміжним L2-комутатором вийшов з ладу. Прив’язка Monitor Profile (`ping`-ціль із дією `Wait-Recover` або `Fail-Over`) деактивує правило PBF у разі втрати проб, плавно повертаючи трафік до таблиці маршрутизації VR.'
        },
        {
          term: 'Advanced Routing Engine (ARE) Logical Routers (PAN-OS 11.x)',
          detail: 'Необов’язковий глобальний режим (`Device > Setup > Management > General Settings > Advanced Routing`), що замінює застарілі демони VR на Logical Routers на базі FRR із підтримкою BGP Route-Maps, prefix-lists, динамічного перерозподілу між LR та масштабованого BFD без хаосу статичних `next-vr`.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: підприємство використовує `VR-CORP` (корпоративна LAN `10.10.0.0/16` + MPLS `ethernet1/1`) і `VR-INET` (спільний двопровайдерний периметр `ethernet1/2` ISP-A `203.0.113.1` + `ethernet1/3` ISP-B `198.51.100.1`). Гостьовий Wi-Fi (`10.99.0.0/16` у `VR-CORP`) має спрямовуватися виключно через ISP-B правилом PBF із моніторингом `Monitor`, тоді як спільні сервіси DMZ у `VR-INET` (`172.16.20.0/24`) мають взаємодіяти з `VR-CORP` через двосторонні витоки `next-vr` і Security Policies.',
        'Шляхи навігації в GUI: налаштовуйте VR і між-VR статичні маршрути `next-vr` у `Network > Virtual Routers > <VR> > Static Routes`. Налаштовуйте правила PBF у `Policies > Policy Based Forwarding` (вкладки `Source`, `Destination/Application/Service`, `Forwarding` із полями `Egress Interface`, `Next Hop`, `Enforce Symmetric Return` та `Monitor`).',
        'Пастка параметра — App-ID у PBF та правила виключення (Negate): оскільки PBF виконується на 1-му пакеті (TCP SYN) ДО визначення L7 App-ID, зіставлення прикладного App-ID типу `youtube` у правилі PBF покладається на оптимістичне вгадування за портом на SYN або відкладає перенаправлення до оновлення сесії — спричиняючи зміну вихідного інтерфейсу посеред потоку, що ламає stateful NAT! Для PBF обирайте Source IP/Zone/User-ID або Destination IP замість дрібних L7 суб-програм.',
        'Передумови та попередження про операційний ризик: (1) збережіть `pre-vr-pbf.xml` перед редагуванням витоків VR або увімкненням Advanced Routing Engine (перехід на ARE вимагає перезавантаження пристрою та перебудовує XML-схему VR у Logical Routers!). (2) Ніколи не створюйте циклічні маршрути за замовчуванням `next-vr` (`VR-A -> next-vr VR-B` і `VR-B -> next-vr VR-A` для `0.0.0.0/0`); циклічні пошуки `next-vr` викликають вичерпання TTL / петлеві дропи в dataplane (`flow_fwd_l3_ttl_zero` / `flow_route_loop`). (3) Переконайтеся, що Security Policies явно дозволяють міжзонну пару між VR — самий витік `next-vr` ніколи не обходить політики зон.',
        'Детермінована процедура відкату (Rollback): (1) якщо PBF порушує трафік, вимкніть ЛИШЕ щойно додане правило PBF (`set rulebase pbf rules <RULE> disabled yes`) і виконайте `commit` — трафік миттєво повернеться до маршрутизації VR FIB; (2) якщо між-VR витік `next-vr` спричинив петлю чи асиметричну чорну діру, видаліть конфліктний статичний маршрут або виконайте `load config from pre-vr-pbf.xml` + `commit`; (3) підтвердьте відновлення командами `test routing fib-lookup` і `test pbf-policy-match`.'
      ],
      cliTitles: [
        'Двосторонній між-VR витік `next-vr` + PBF із Path Monitor і Symmetric Return',
        'Перевірка маршрутизації, між-VR витоку, збігу PBF і симетрії'
      ],
      expected: 'Simulated evidence (offline lab model): `test pbf-policy-match` знаходить `PBF-GUEST-ISP-B` із виходом `ethernet1/3` та next-hop `198.51.100.1` при `Symmetric Return: enabled`. `show pbf rule all` підтверджує `Monitor Status: Up` для `198.51.100.1`. `test routing fib-lookup virtual-router VR-CORP ip 172.16.20.50` розв’язується через `next-vr VR-INET`, а дзеркальний пошук у `VR-INET` для `10.10.5.20` повертає `next-vr VR-CORP` без петель.',
      comparisonTable: {
        title: 'Механізми перевизначення пересилання та між-VR маршрутизації в PAN-OS',
        headers: ['Механізм', 'Етап потоку пакета', 'Забезпечення двосторонньої симетрії', 'Головна пастка'],
        rows: [
          ['Virtual Router FIB', 'Після промаху PBF (крок 2 Slowpath)', 'Пошук за призначенням у межах одного VR; ECMP Symmetric Return опційний', 'Потребує ручних витоків `next-vr` для зв’язку між VR'],
          ['Між-VR витік `next-vr`', 'Усередині пошуку VR FIB', 'Має бути налаштований в ОБОХ VR (джерельному й цільовому)', 'Циклічні витоки `0.0.0.0/0` викликають петлі маршрутів і дроп за TTL zero'],
          ['PBF (`Policy Based Forwarding`)', 'ДО пошуку у VR FIB', '`Enforce Symmetric Return` фіксує відповідь до вхідного MAC', 'Використання App-ID у PBF ламає потік при нестандартному порту; відсутність `Negate` захоплює внутрішній трафік'],
          ['ARE Logical Routers (11.x)', 'Замінює застарілий демон VR (FRR)', 'Підтримує динамічний витік VR/BGP і route-maps', 'Глобальне ввімкнення ARE вимагає перезавантаження і конвертації схем']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Гостьова підмережа `10.99.0.0/16` виходить в інтернет через ISP-B (`PBF-GUEST-ISP-B`), але гості раптово втрачають доступ до внутрішнього DNS (`10.10.1.53`) у `VR-CORP`.',
          causes: [
            'Правило PBF збігалося з `destination: any` ДО пошуку у VR FIB, перехопивши внутрішні DNS-запити до `10.10.1.53` на вихід `ethernet1/3` (ISP-B) замість `VR-CORP`!',
            'Вище `PBF-GUEST-ISP-B` не було правила виключення `No-PBF` або запереченого RFC 1918 призначення.'
          ],
          resolution: [
            'Створіть верхньопріоритетне правило PBF (`action: no-pbf`) для `destination: RFC1918` (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), щоб внутрішні призначення оминали PBF і штатно користувалися пошуком `VR-CORP` FIB.',
            'Повторно перевірте командою `test pbf-policy-match from GUEST source 10.99.10.25 destination 10.10.1.53 protocol 17 destination-port 53`.'
          ]
        },
        {
          symptom: 'Корпоративні хости у `VR-CORP` надсилають SYN на сервер DMZ `172.16.20.50` (`VR-INET`), сервер DMZ отримує SYN і надсилає SYN-ACK, проте рукостискання TCP не завершується.',
          causes: [
            '`VR-CORP` має маршрут `172.16.20.0/24 -> next-vr VR-INET`, але `VR-INET` не має зворотного статичного маршруту `10.10.0.0/16 -> next-vr VR-CORP`, через що SYN-ACK виходить за маршрутом за замовчуванням `0.0.0.0/0` у бік ISP!',
            'Security Policy пропустила правило `from CORP to DMZ` або NAT неочікувано транслював витік підмережі.'
          ],
          resolution: [
            'Виконайте `test routing fib-lookup virtual-router VR-INET ip 10.10.5.20`, щоб переконатися, що зворотний шлях вказує на `next-vr VR-CORP`, а не на ISP `ethernet1/2`.',
            'Додайте відсутній симетричний зворотний маршрут `next-vr` у `VR-INET` і перевірте збіг `No-NAT` та Security Policy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому між-VR витік маршруту `next-vr` може пропускати трафік в одному напрямку й відкидати зворотні пакети, та що потрібно налаштувати в ОБОХ Virtual Routers і Security Policies для чистої симетрії?',
          a: 'У PAN-OS статичний маршрут `next-vr` лише вказує вихідному VR, як дістатися префікса в цільовому VR; він не створює жодного автоматичного зворотного знання. Якщо `VR-INET` володіє маршрутом `0.0.0.0/0` до ISP і не має зворотного маршруту для `10.10.0.0/16 -> next-vr VR-CORP`, пакети відповіді маршрутизуються в інтернет замість повернення до `VR-CORP`. Потрібно налаштувати симетричні маршрути `next-vr` в ОБОХ VR (уникаючи циклічних маршрутів за замовчуванням), дозволити в Security Policies точну пару Source Zone -> Destination Zone і виключити відповідні префікси з загального вихідного NAT.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте PBF `Enforce Symmetric Return` із Virtual Router `ECMP Symmetric Return`: на якому етапі потоку виконується кожен і що стається, коли правило PBF містить умову `App-ID` на 1-му пакеті (SYN)?',
          a: 'PBF виконується ДО пошуку в таблиці FIB Virtual Router на Slowpath; `Enforce Symmetric Return` кешує вхідну MAC-адресу/інтерфейс для вхідних потоків і перенаправляє зворотну відповідь точно на той самий next-hop (корисно для мульти-ISP вхідних VIP без SNAT). VR `ECMP Symmetric Return` працює під час пошуку у FIB між маршрутами рівної вартості в межах одного VR. Додавання L7 App-ID у правило PBF ризиковане, адже 1-й пакет (SYN) не має L7-навантаження — PAN-OS або не спрацьовує до середини потоку, або перемикає шлях виходу посеред TCP-сесії, ламаючи stateful NAT і віддалених пірів.',
          difficulty: 'Principal'
        },
        {
          q: 'У середовищі PAN-OS 11.x під час міграції із застарілих Virtual Routers на Advanced Routing Engine (ARE Logical Routers), які операційні відмінності стосуються перерозподілу маршрутів, BGP route-maps та моніторингу шляху статичних маршрутів?',
          a: 'Увімкнення Advanced Routing Engine переводить PAN-OS із застарілих пропрієтарних демонів VR на Logical Routers на базі FRR (`Network > Routing > Logical Routers`). Це забезпечує повноцінні галузеві BGP Route-Maps, prefix-lists, graceful restart і нативний динамічний перерозподіл між LR без громіздких статичних костилів `next-vr`. Проте глобальне ввімкнення ARE вимагає перезавантаження фаєрволу й перетворює XML-схему шаблонів VR — тобто стеки шаблонів Panorama потрібно явно конвертувати або ізолювати для кожного покоління обладнання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова між-VR витоків `next-vr` та захисних правил No-PBF',
        objectives: [
          'Налаштувати двосторонні статичні маршрути `next-vr` між двома Virtual Routers (`VR-CORP` і `VR-INET`) без утворення петель.',
          'Розгорнути правило PBF із пріоритетним винятком `No-PBF` для RFC 1918 та відмовостійкістю Path Monitoring.'
        ],
        steps: [
          'Створіть `VR-CORP` і `VR-INET` на ізольованому лабораторному фаєрволі, збережіть `baseline-vr.xml` і прив’яжіть тестові зони/loopback.',
          'Додайте односпрямований `next-vr` лише у `VR-CORP`, виконайте `test routing fib-lookup` у `VR-INET`, зафіксуйте зламаний зворотний шлях (`0.0.0.0/0`), а потім додайте дзеркальний маршрут `next-vr` у `VR-INET`.',
          'Додайте `NO-PBF-RFC1918` (`action: no-pbf`) вище `PBF-GUEST-ISP-B` і перевірте обидва напрямки — внутрішній DNS (`10.10.1.53`) та інтернет (`8.8.8.8`) через `test pbf-policy-match`.',
          'Завантажте `baseline-vr.xml` і виконайте commit для чистого відкату.'
        ]
      }
    },
    {
      title: 'Wycieki tras między VR (`next-vr`), Policy-Based Forwarding oraz Enforce Symmetric Return',
      designBrief: 'Projektuj wielodomenowe Virtual Routers z deterministycznymi wyciekami `next-vr`, bezpiecznym nadpisywaniem PBF, Enforce Symmetric Return vs ECMP oraz PAN-OS 11+ ARE Logical Routers.',
      overview: 'Inżynierowie Cisco i Aruba przyzwyczajeni do VRF (`ip vrf`) i PBR (`route-map`) często napotykają nieoczekiwane odrzucenia pakietów w PAN-OS podczas segmentacji domen routingu między wieloma Virtual Routers (VR) lub sterowania ruchem przez Policy-Based Forwarding (PBF). W PAN-OS reguły PBF są oceniane PRZED przeszukaniem tablicy FIB Virtual Routera, statyczne wycieki między VR przez `next-vr` są ściśle jednokierunkowe, jeśli nie zostaną odzwierciedlone na OBU VR, a funkcja PBF `Enforce Symmetric Return` realizuje przypięcie MAC L2 inaczej niż `ECMP Symmetric Return` w Virtual Routerze. PAN-OS 11.1/11.2 wprowadza też oparte na FRR Logical Routers w Advanced Routing Engine (ARE) dla pełnej parytetowości BGP/OSPF.',
      keyConcepts: [
        {
          term: 'Wiele Virtual Routers oraz wycieki między VR `next-vr`',
          detail: 'Każdy VR utrzymuje odizolowaną tablicę RIB/FIB (odpowiednik Cisco VRF-Lite). Routing między `VR-CORP` a `VR-DMZ` wymaga tras statycznych używających `nexthop next-vr <VR-NAME>` (lub wycieków dynamicznych BGP/OSPF w ARE Logical Routers). Uwaga: wycieki `next-vr` są wyłącznie jednokierunkowe — MUSISZ skonfigurować lustrzane trasy powrotne w docelowym VR z powrotem do VR źródłowego.'
        },
        {
          term: 'Pierwszeństwo ewaluacji Policy-Based Forwarding (PBF)',
          detail: 'Podczas zestawiania sesji na ścieżce Slowpath PAN-OS ocenia reguły PBF od góry do dołu PRZED przeszukaniem FIB Virtual Routera. W przeciwieństwie do routingu FIB (wyłącznie po docelowym IP), PBF dopasowuje Source Zone/Interface, Source/Dest IP, User-ID, Service lub App-ID i wymusza interfejs wyjściowy oraz IP następnego przeskoku — nawet z przeskokiem do innego VR.'
        },
        {
          term: 'PBF `Enforce Symmetric Return` vs VR `ECMP Symmetric Return`',
          detail: 'PBF `Enforce Symmetric Return` gwarantuje powrót pakietów od odbiorcy dokładnie na wejściowy adres MAC/next-hop zarejestrowany dla pakietu 1 (kluczowe przy wielo-ISP przychodzącym DNAT lub podwójnych routerach WAN bez NAT). VR `ECMP Symmetric Return` ma zastosowanie wyłącznie wtedy, gdy w obrębie jednego VR istnieje wiele ścieżek FIB o równym koszcie.'
        },
        {
          term: 'Monitorowanie ścieżki PBF i pułapka czarnej dziury',
          detail: 'Reguła PBF bez funkcji `Monitor` nadal wysyła ruch w czarną dziurę, nawet jeśli zdalna brama ISP za pośredniczącym przełącznikiem L2 ulegnie awarii. Podpięcie Monitor Profile (cel `ping` + `Wait-Recover` lub `Fail-Over`) dezaktywuje regułę PBF przy utracie sond, bezpiecznie przywracając ruch do tablicy routingu VR.'
        },
        {
          term: 'Advanced Routing Engine (ARE) Logical Routers (PAN-OS 11.x)',
          detail: 'Opcjonalny tryb globalny (`Device > Setup > Management > General Settings > Advanced Routing`) zastępujący starsze demony VR opartymi na FRR Logical Routers ze wsparciem dla BGP Route-Maps, prefix-list, dynamicznego wycieku między LR i skalowalnego BFD bez rozrostu statycznych wpisów `next-vr`.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: przedsiębiorstwo utrzymuje `VR-CORP` (sieć korporacyjna LAN `10.10.0.0/16` + MPLS `ethernet1/1`) oraz `VR-INET` (współdzielony brzeg dwu-ISP `ethernet1/2` ISP-A `203.0.113.1` + `ethernet1/3` ISP-B `198.51.100.1`). Gościnne Wi-Fi (`10.99.0.0/16` w `VR-CORP`) musi być kierowane wyłącznie przez ISP-B za pomocą PBF z monitorowaniem `Monitor`, natomiast usługi współdzielone DMZ w `VR-INET` (`172.16.20.0/24`) muszą komunikować się z `VR-CORP` poprzez dwukierunkowe wycieki `next-vr` i Security Policies.',
        'Ścieżki nawigacji w GUI: konfiguruj VR oraz między-VR trasy statyczne `next-vr` w `Network > Virtual Routers > <VR> > Static Routes`. Reguły PBF konfiguruj w `Policies > Policy Based Forwarding` (zakładki `Source`, `Destination/Application/Service`, `Forwarding` z polami `Egress Interface`, `Next Hop`, `Enforce Symmetric Return` i `Monitor`).',
        'Pułapka parametru — App-ID w PBF i reguły wykluczeń (Negate): ponieważ PBF działa na pakiecie 1 (TCP SYN) PRZED rozpoznaniem L7 App-ID, dopasowanie aplikacji takich jak `youtube` w regule PBF opiera się na optymistycznym dopasowaniu portowym na SYN albo opóźnia przekierowanie do aktualizacji sesji — powodując zmianę interfejsu wyjściowego w środku połączenia, co psuje stanowy NAT! W PBF preferuj Source IP/Zone/User-ID lub Destination IP zamiast granulowanych subaplikacji L7.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zapisz `pre-vr-pbf.xml` przed edycją wycieków VR lub włączeniem Advanced Routing Engine (przełączenie na ARE wymaga restartu zapory i przebudowuje schemat XML VR na Logical Routers!). (2) Nigdy nie twórz cyklicznych tras domyślnych `next-vr` (`VR-A -> next-vr VR-B` oraz `VR-B -> next-vr VR-A` dla `0.0.0.0/0`); zapętlone przeszukiwania `next-vr` powodują dropy TTL/pętli w dataplane (`flow_fwd_l3_ttl_zero` / `flow_route_loop`). (3) Upewnij się, że Security Policies jawnie zezwalają na parę stref między VR — sam wyciek `next-vr` nigdy nie omija polityk strefowych.',
        'Deterministyczna procedura rollbacku: (1) jeśli PBF zakłóca ruch, wyłącz WYŁĄCZNIE nowo dodaną regułę PBF (`set rulebase pbf rules <RULE> disabled yes`) i wykonaj `commit` — ruch natychmiast powróci do routingu VR FIB; (2) jeśli wyciek `next-vr` spowodował pętlę lub asymetryczną czarną dziurę, usuń kolidującą trasę statyczną lub wykonaj `load config from pre-vr-pbf.xml` + `commit`; (3) potwierdź przywrócenie poleceniami `test routing fib-lookup` oraz `test pbf-policy-match`.'
      ],
      cliTitles: [
        'Dwukierunkowy wyciek między VR `next-vr` + PBF z Path Monitor i Symmetric Return',
        'Weryfikacja routingu, wycieku między VR, dopasowania PBF i symetrii'
      ],
      expected: 'Simulated evidence (offline lab model): `test pbf-policy-match` dopasowuje `PBF-GUEST-ISP-B`, zwracając interfejs wyjściowy `ethernet1/3` i next-hop `198.51.100.1` przy `Symmetric Return: enabled`. `show pbf rule all` potwierdza `Monitor Status: Up` dla `198.51.100.1`. `test routing fib-lookup virtual-router VR-CORP ip 172.16.20.50` rozwiązuje się przez `next-vr VR-INET`, a lustrzane zapytanie `VR-INET` dla `10.10.5.20` wskazuje z powrotem `next-vr VR-CORP` bez pętli.',
      comparisonTable: {
        title: 'Mechanizmy nadpisywania przekazywania i routingu między VR w PAN-OS',
        headers: ['Mechanizm', 'Etap przepływu pakietu', 'Obsługa symetrii dwukierunkowej', 'Główna pułapka'],
        rows: [
          ['Virtual Router FIB', 'Po nietrafieniu PBF (krok 2 Slowpath)', 'Przeszukanie docelowe w jednym VR; ECMP Symmetric Return opcjonalny', 'Wymaga ręcznych wycieków `next-vr` do komunikacji między VR'],
          ['Wyciek między VR `next-vr`', 'Wewnątrz przeszukania VR FIB', 'Musi istnieć w OBU VR (źródłowym i docelowym)', 'Zapętlone wycieki `0.0.0.0/0` powodują pętlę tras i odrzucenia TTL zero'],
          ['PBF (`Policy Based Forwarding`)', 'PRZED przeszukaniem VR FIB', '`Enforce Symmetric Return` przypina odpowiedź do wejściowego MAC', 'Użycie App-ID w PBF psuje sesję przy niestandardowym porcie; brak `Negate` przechwytuje ruch wewnętrzny'],
          ['ARE Logical Routers (11.x)', 'Zastępuje starszego demona VR (FRR)', 'Obsługuje dynamiczne wycieki VR/BGP i route-mapy', 'Globalne włączenie ARE wymaga restartu zapory i konwersji schematu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podsieć gościnna `10.99.0.0/16` wychodzi do Internetu przez ISP-B (`PBF-GUEST-ISP-B`), ale goście nagle tracą dostęp do wewnętrznego DNS (`10.10.1.53`) w `VR-CORP`.',
          causes: [
            'Reguła PBF dopasowała `destination: any` PRZED przeszukaniem VR FIB, przechwytując zapytania do wewnętrznego DNS `10.10.1.53` i kierując je na `ethernet1/3` (ISP-B) zamiast do `VR-CORP`!',
            'Nad `PBF-GUEST-ISP-B` zabrakło reguły wyłączającej `No-PBF` lub zanegowanej sieci RFC 1918.'
          ],
          resolution: [
            'Utwórz najwyższą priorytetowo regułę PBF (`action: no-pbf`) dla `destination: RFC1918` (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), aby cele wewnętrzne omijały PBF i korzystały ze standardowego przeszukania `VR-CORP` FIB.',
            'Zweryfikuj ponownie za pomocą `test pbf-policy-match from GUEST source 10.99.10.25 destination 10.10.1.53 protocol 17 destination-port 53`.'
          ]
        },
        {
          symptom: 'Hosty korporacyjne w `VR-CORP` wysyłają SYN do serwera DMZ `172.16.20.50` (`VR-INET`), serwer DMZ odbiera SYN i odsyła SYN-ACK, lecz uzgadnianie TCP nigdy się nie kończy.',
          causes: [
            '`VR-CORP` ma trasę `172.16.20.0/24 -> next-vr VR-INET`, ale `VR-INET` nie ma powrotnej trasy statycznej `10.10.0.0/16 -> next-vr VR-CORP`, kierując SYN-ACK trasą domyślną `0.0.0.0/0` do ISP!',
            'W Security Policy brakowało reguły `from CORP to DMZ` lub NAT nieoczekiwanie przetłumaczył wyciek podsieci.'
          ],
          resolution: [
            'Uruchom `test routing fib-lookup virtual-router VR-INET ip 10.10.5.20`, aby potwierdzić, że ścieżka powrotna wskazuje `next-vr VR-CORP`, a nie ISP `ethernet1/2`.',
            'Dodaj brakującą symetryczną trasę powrotną `next-vr` w `VR-INET` i zweryfikuj dopasowanie `No-NAT` oraz Security Policy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wyciek trasy między VR `next-vr` może przepuszczać ruch w jedną stronę i odrzucać pakiety powrotne, oraz co trzeba skonfigurować na OBU Virtual Routers i w Security Policies dla czystej symetrii?',
          a: 'W PAN-OS statyczna trasa `next-vr` informuje jedynie źródłowy VR, jak dotrzeć do prefiksu w docelowym VR; nie tworzy żadnej automatycznej wiedzy powrotnej. Jeśli `VR-INET` posiada `0.0.0.0/0` do ISP i nie ma trasy powrotnej dla `10.10.0.0/16 -> next-vr VR-CORP`, pakiety odpowiedzi wychodzą do Internetu zamiast wracać do `VR-CORP`. Musisz skonfigurować symetryczne trasy `next-vr` na OBU VR (unikając zapętlonych tras domyślnych), dopilnować zezwolenia w Security Policies dla pary Source Zone -> Destination Zone oraz wykluczyć wyciekłe prefiksy z ogólnego wychodzącego NAT.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj PBF `Enforce Symmetric Return` z Virtual Router `ECMP Symmetric Return`: na którym etapie przepływu pakietów działa każdy z nich i co się dzieje, gdy reguła PBF zawiera dopasowanie `App-ID` na 1. pakiecie (SYN)?',
          a: 'PBF działa PRZED przeszukaniem FIB Virtual Routera na ścieżce Slowpath; `Enforce Symmetric Return` buforuje wejściowy adres MAC/interfejs dla przepływów przychodzących i kieruje odpowiedzi dokładnie na ten sam następny przeskok (niezbędne przy przychodzących VIP multi-ISP bez SNAT). VR `ECMP Symmetric Return` działa podczas przeszukania FIB dla tras o równym koszcie w jednym VR. Umieszczanie L7 App-ID w regule PBF jest ryzykowne, ponieważ pakiet 1 (SYN) nie zawiera ładunku L7 — PAN-OS albo nie dopasuje reguły aż do połowy sesji, albo przełączy ścieżkę wyjścia w trakcie trwającej sesji TCP, psując stanowy NAT i sesje po stronie zdalnej.',
          difficulty: 'Principal'
        },
        {
          q: 'W środowisku PAN-OS 11.x podczas migracji ze starszych Virtual Routers do Advanced Routing Engine (ARE Logical Routers), jakie różnice operacyjne dotyczą redystrybucji tras, BGP route-map oraz monitorowania ścieżki tras statycznych?',
          a: 'Włączenie Advanced Routing Engine przełącza PAN-OS ze starszych własnościowych demonów VR na oparte na FRR Logical Routers (`Network > Routing > Logical Routers`). Zapewnia to pełne standardowe BGP Route-Maps, prefix-listy, graceful restart oraz natywne dynamiczne wycieki tras między LR bez uciążliwych statycznych obejść `next-vr`. Jednak przełączenie globalnej opcji ARE wymaga restartu zapory i konwertuje schematy XML szablonów VR — co oznacza konieczność jawnej konwersji lub odizolowania stosów szablonów Panorama per flota sprzętowa.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa między-VR wycieków `next-vr` i reguł ochronnych No-PBF',
        objectives: [
          'Skonfigurować dwukierunkowe trasy statyczne `next-vr` między dwoma Virtual Routers (`VR-CORP` i `VR-INET`) bez pętli trasowania.',
          'Wdrożyć regułę PBF z nadrzędnym wykluczeniem `No-PBF` dla RFC 1918 i przełączaniem Path Monitoring.'
        ],
        steps: [
          'Utwórz `VR-CORP` i `VR-INET` na odizolowanej zaporze laboratoryjnej, zapisz `baseline-vr.xml` i przypnij testowe strefy/interfejsy loopback.',
          'Dodaj jednokierunkowy `next-vr` wyłącznie w `VR-CORP`, uruchom `test routing fib-lookup` w `VR-INET`, aby zaobserwować błędną ścieżkę powrotną (`0.0.0.0/0`), po czym dodaj lustrzaną trasę `next-vr` w `VR-INET`.',
          'Dodaj `NO-PBF-RFC1918` (`action: no-pbf`) ponad `PBF-GUEST-ISP-B` i przetestuj zarówno wewnętrzny DNS (`10.10.1.53`), jak i Internet (`8.8.8.8`) poprzez `test pbf-policy-match`.',
          'Wczytaj `baseline-vr.xml` i zatwierdź commit w celu czystego rollbacku.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 3: pan-zone-dos-zoneprotection
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-zone-dos-zoneprotection',
    {
      title: 'Архітектура Security Zone, Zone Protection проти DoS-профілів (SYN-Cookies/RED) і Packet Buffer Protection',
      designBrief: 'Ешелонуйте захист периметра PAN-OS за допомогою Zone Protection Profiles, правил DoS Protection Classified проти Aggregate (SYN Cookies vs RED) та Packet Buffer Protection без розриву легітимного трафіку.',
      overview: 'Корпоративні периметральні фаєрволи регулярно відкидають легітимний трафік під час сканувань чи SYN-флудів через плутанину між трьома різними рівнями захисту PAN-OS: **Zone Protection Profiles** (прив’язаних до вхідної Security Zone як сукупний щит), **DoS Protection Profiles & Policies** (гранулярні правила `Classified` на окремий IP чи `Aggregate`) та **Packet Buffer Protection (PBP)** (самозахист пам’яті dataplane). Знання того, коли застосовувати `SYN Cookies` проти `RED` (Random Early Drop), а також уникнення надто агресивних прапорців `Packet Based Attack Protection` запобігає рукотворним збоям.',
      keyConcepts: [
        {
          term: 'Zone Protection Profiles (ZPP — сукупна межа зони)',
          detail: 'Прив’язується безпосередньо до Security Zone (`Network > Zones`). Забезпечує вхідний Flood Protection (SYN, ICMP, UDP, Other-IP), Reconnaissance Protection (сканування портів/хостів) і Packet Based Attack Protection (IP spoofing, strict IP options, TCP SYN with data, strip TCP options). Діє сукупно на ВЕСЬ трафік, що входить у зону.'
        },
        {
          term: 'DoS Protection Profiles (`Aggregate` проти `Classified`)',
          detail: 'Оцінюються через `Policies > DoS Protection` із детальними селекторами Source/Dest IP, Zone та Service. `Aggregate` ділить один лічильник CPS/флуду на все правило (ризик: один зловмисник вичерпує квоту для всіх); `Classified` відстежує CPS і макс. одночасних сесій ОКРЕМО для кожного вихідного або цільового IP (критично для захисту окремих DMZ VIP і спільного виходу користувачів).'
        },
        {
          term: 'SYN Cookies проти Random Early Drop (RED)',
          detail: 'Обидва механізми пом’якшують TCP SYN-флуди після спрацювання порога `Activate`. `RED` випадково відкидає надлишкові SYN між порогами `Activate` і `Maximum` (простий, зберігає TCP-опції, без стану). `SYN Cookies` проксує TCP-рукостискання від імені сервера за допомогою криптографічного ISN-кукі — дозволяючи легітимним клієнтам підключатися навіть при 100% флуду (компроміс: тимчасово вимикає TCP Window Scaling/SACK під час активації).'
        },
        {
          term: 'Packet Buffer Protection (PBP)',
          detail: 'Глобальний/зонний захист dataplane, що спрацьовує, коли заповнення буфера пакетів DP перетинає пороги `Alert` (напр., 50%), `Activate` (напр., 80%) та `Block` (напр., 90%). Автоматично обмежує або блокує найбільш ненажерливі сесії/IP, що утримують буфери, не даючи одній атакованій зоні знекровити критичний голосовий/ERP-трафік.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: інтернет-периметр PA-3420 публікує 12 публічних HTTPS VIP у DMZ (`UNTRUST -> DMZ`) поруч із вихідним корпоративним трафіком (`TRUST -> UNTRUST`). Інженери безпеки повинні заблокувати SYN-флуд проти одного DMZ VIP без шкоди для решти 11 VIP або порушення внутрішніх WAN-оптимізаторів і TLS Fast Open.',
        'Шляхи навігації в GUI: налаштовуйте Zone Protection Profiles у `Network > Network Profiles > Zone Protection` та прив’язуйте в `Network > Zones > <Zone>`. Налаштовуйте DoS Protection Profiles у `Objects > Security Profiles > DoS Protection` і прив’язуйте в `Policies > DoS Protection`. Налаштовуйте глобальний Packet Buffer Protection у `Device > Setup > Session > Packet Buffer Protection`.',
        'Пастка параметра — агресивні прапорці відкидання TCP: увімкнення `Strip TCP Options` (`Timestamps`, `MSS`, `Window Scaling`, `SACK`) або `Drop TCP SYN with Data` у Zone Protection Profile непомітно ламає передачу файлів у WAN з високим BDP, RFC 7413 TCP Fast Open і перевірки справності SD-WAN/балансувальників навантаження. Тримайте жорсткі відкидання опцій IP/TCP вимкненими або спершу перевіряйте в режимі `Alert`.',
        'Передумови та попередження про операційний ризик: ніколи не копіюйте довільні жорсткі пороги CPS (`SYN Activate: 1000 CPS`) у продакшн-зони `UNTRUST` чи `TRUST` без 14-денного заміру базового пікового CPS (`show zone-protection zone <ZONE>` і `show session info`). Занижені пороги ZPP/DoS під час ранкових сплесків входів VPN/VDI викликають хибні відключення `flow_dos_pf_syngate_drop`.',
        'Детермінована процедура відкату (Rollback): (1) якщо Zone Protection або DoS-політика хибно блокує легітимний трафік під час інциденту, спершу вимкніть ЛИШЕ проблемну підфункцію (`set network profiles zone-protection-profile <ZPP> tcp-syn-with-data no` або вимкніть конкретне правило `Policies > DoS Protection`), а не глобальний захист від спуфінгу; (2) виконайте `commit` і переконайтеся, що дропи `show counter global filter delta yes category dos` повернулися до нуля; (3) повний відкат: `load config from pre-zpp.xml` + `commit`.'
      ],
      cliTitles: [
        'Zone Protection Profile (SYN Cookies + безпечне сканування) і Classified DoS-політика',
        'Телеметрія Zone Protection, спрацювань DoS-політики та Packet Buffer Protection'
      ],
      expected: 'Simulated evidence (offline lab model): `show zone-protection zone UNTRUST` показує базовий CPS нижче `activate-rate 10000` без спрацювань SYN-Cookie у штатному режимі. Під час симульованого флуду на один DMZ VIP команда `show dos-protection statistics` підтверджує активацію `RED` у `DOS-DMZ-VIP-CLASSIFIED` ЛИШЕ для атакованого цільового IP, тоді як решта 11 VIP у DMZ працюють без жодних дропів (`0 drops`).',
      comparisonTable: {
        title: 'Рівні периметрального захисту від флудів і вичерпання ресурсів у PAN-OS',
        headers: ['Рівень захисту', 'Точка прив’язки', 'Гранулярність', 'Оптимальне застосування'],
        rows: [
          ['Zone Protection Profile', 'Вхідна Security Zone', 'Сукупно на зону', 'Відкидання IP spoofing, виявлення сканувань, верхня стеля SYN Cookies на зону'],
          ['DoS Policy (Aggregate)', 'Policies > DoS Protection', 'Весь трафік за правилом', 'Загальний ліміт для окремого гостьового/недовіреного сегмента'],
          ['DoS Policy (Classified)', 'Policies > DoS Protection', 'За Source IP / Dest IP / парою', 'Ізоляція окремих DMZ VIP або блокування одного агресивного клієнтського IP'],
          ['Packet Buffer Protection', 'Глобальний / зонний DP Buffer', '% заповнення буфера пакетів DP', 'Захист інших зон від голодування DP-буферів під час мікросплесків/DDoS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі 12 публічних сервісів у DMZ зазнають таймаутів підключення під час SYN-флуду, спрямованого лише на ОДИН некритичний VIP.',
          causes: [
            'Політика DoS Protection використовувала профіль `Aggregate` замість `Classified` (`destination-ip-only`), через що один атакований VIP вичерпав спільний поріг CPS/SYN для всіх 12 VIP.',
            'Packet Buffer Protection було вимкнено глобально, що дозволило флуду зайняти 100% буферів пакетів dataplane.'
          ],
          resolution: [
            'Переведіть профіль DMZ DoS у `type classified` із критерієм `classified-criteria address destination-ip-only`, щоб кожен VIP мав незалежні лічильники.',
            'Переконайтеся, що Packet Buffer Protection увімкнено (`show running packet-buffer-protection`) для раннього придушення зловмисних потоків.'
          ]
        },
        {
          symptom: 'Швидкість високопродуктивних SFTP / WAN-резервувань через фаєрвол падає на 90% одразу після розгортання нового Zone Protection Profile.',
          causes: [
            'У Zone Protection було ввімкнено `Strip TCP Options` (`tcp-timestamp` / `window-scale`) або `tcp-syn-with-data`, що повернуло TCP до немасштабованих вікон 64 КБ чи відкинуло кадри TCP Fast Open.',
            'SYN Cookies спрацювали передчасно через низький поріг `activate-rate`, вимкнувши TCP Window Scaling на час активації.'
          ],
          resolution: [
            'Перевірте `show zone-protection zone <ZONE>` і `show counter global filter delta yes category flow` на лічильники `flow_zpp_*` або `flow_tcp_option_strip`.',
            'Вимкніть `strip-tcp-options` і підніміть `syn-cookies activate-rate` вище за зафіксований легітимний піковий CPS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точну черговість оцінки та різницю гранулярності між Zone Protection Profile, DoS Protection Profile (`Aggregate` проти `Classified`) і Packet Buffer Protection (PBP) під час SYN-флуду.',
          a: 'Zone Protection спрацьовує першим на вході Security Zone як сукупний бар’єр для всього трафіку зони (відкидаючи спотворені/підроблені кадри та активуючи зонний захист від флуду). DoS Protection Policies оцінюються далі з точним зіставленням 5-кортежу: профілі `Aggregate` тримають один спільний поріг на все правило, тоді як `Classified` відстежують CPS і максимум сесій окремо для кожного вихідного чи цільового IP. Packet Buffer Protection у реальному часі контролює заповнення буферної пам’яті DP і пригальмовує/блокує найбільш витратні сесії за наближення буферів до насичення.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли варто обирати `SYN Cookies` замість `RED (Random Early Drop)` у Zone Protection Profile, і чому увімкнення жорстких відкидань аномалій TCP може зламати легітимні WAN-оптимізатори чи TLS Fast Open?',
          a: '`SYN Cookies` краще підходять для зовнішніх TCP-серверів, де зловмисники підробляють вихідні IP — PAN-OS перевіряє 3-етапне рукостискання клієнта через криптографічні кукі послідовності перед виділенням стану сервера/сесії (хоча під час активації вимикається TCP Window Scaling). `RED` випадково відкидає надлишкові SYN вище `activate-rate` без проксіювання рукостискання, зберігаючи опції TCP. Агресивні відкидання Zone Protection на кшталт `strip-tcp-options` або `tcp-syn-with-data` вирізають Window Scaling/SACK або відкидають навантаження RFC 7413 TCP Fast Open SYN у сучасних браузерах і WAN-оптимізаторах.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбудеться з легітимними новими сесіями від здорових філій, якщо на недовіреному периметрі розгорнути профіль DoS Protection `Aggregate` замість `Classified`?',
          a: 'Оскільки профіль `Aggregate` підсумовує інтенсивність з’єднань і флуд-пакети в єдиний спільний лічильник для всього правила, одна скомпрометована філія чи один атакований VIP миттєво перевищує `activate-rate` / `maximal-rate`. Після спрацювання фаєрвол застосовує RED/дропи чи обмеження сесій до ВСЬОГО трафіку правила — спричиняючи побічну відмову обслуговування для цілком здорових філій та неуражених VIP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: калібрування Zone Protection і захисту Classified DoS-політикою',
        objectives: [
          'Налаштувати Zone Protection Profile із вивіреними порогами SYN Cookie та безпечними прапорцями аномалій.',
          'Довести по-IP ізоляцію за допомогою політики DoS Protection `Classified` (`destination-ip-only`).'
        ],
        steps: [
          'Зафіксуйте базовий CPS на лабораторній зоні `UNTRUST` (`show zone-protection zone UNTRUST` і `show session info`) та збережіть `baseline-zpp.xml`.',
          'Налаштуйте `ZPP-UNTRUST` без вирізання опцій TCP і прив’яжіть його до зони `UNTRUST`.',
          'Налаштуйте `DOS-DMZ-VIP-CLASSIFIED` (`type classified`, `destination-ip-only`) і перевірте через `show dos-protection rule all`.',
          'Підтвердьте чистий відкат, завантаживши `baseline-zpp.xml` і виконавши commit.'
        ]
      }
    },
    {
      title: 'Architektura Security Zone, Zone Protection vs profile DoS (SYN-Cookies/RED) i Packet Buffer Protection',
      designBrief: 'Warstwuj odporność brzegową PAN-OS za pomocą Zone Protection Profiles, reguł DoS Protection Classified vs Aggregate (SYN Cookies vs RED) oraz Packet Buffer Protection bez zrywania prawidłowego ruchu.',
      overview: 'Korporacyjne zapory brzegowe często odrzucają prawidłowy ruch podczas skanowań lub powodzi SYN, ponieważ inżynierowie mylą trzy odrębne warstwy obrony w PAN-OS: **Zone Protection Profiles** (przypięte do wejściowej Security Zone jako zagregowana tarcza), **DoS Protection Profiles & Policies** (ziarniste reguły `Classified` per IP lub `Aggregate`) oraz **Packet Buffer Protection (PBP)** (samoochrona pamięci dataplane). Wiedza o tym, kiedy wybrać `SYN Cookies` vs `RED` (Random Early Drop) oraz unikanie nadmiernie agresywnych flag `Packet Based Attack Protection`, zapobiega wywołanym własnoręcznie awariom.',
      keyConcepts: [
        {
          term: 'Zone Protection Profiles (ZPP — zagregowana granica strefy)',
          detail: 'Przypisany bezpośrednio do Security Zone (`Network > Zones`). Egzekwuje wejściowe Flood Protection (SYN, ICMP, UDP, Other-IP), Reconnaissance Protection (skany portów/hostów) oraz Packet Based Attack Protection (IP spoofing, strict IP options, TCP SYN with data, strip TCP options). Działa zbiorczo dla CAŁEGO ruchu wchodzącego do tej strefy.'
        },
        {
          term: 'DoS Protection Profiles (`Aggregate` vs `Classified`)',
          detail: 'Oceniane w `Policies > DoS Protection` ze szczegółowymi selektorami Source/Dest IP, Zone i Service. `Aggregate` współdzieli jeden licznik CPS/powodzi dla całej reguły (ryzyko: jeden atakujący blokuje wszystkich); `Classified` śledzi CPS oraz maks. liczbę równoczesnych sesji OSOBNO dla każdego źródłowego lub docelowego IP (kluczowe do ochrony osobnych VIP w DMZ i wspólnego wyjścia użytkowników).'
        },
        {
          term: 'SYN Cookies vs Random Early Drop (RED)',
          detail: 'Oba mechanizmy łagodzą powodzie TCP SYN po przekroczeniu progu `Activate`. `RED` losowo odrzuca nadmiarowe pakiety SYN między progami `Activate` i `Maximum` (prosty, zachowuje opcje TCP, bezstanowy). `SYN Cookies` pośredniczy w uzgadnianiu TCP w imieniu serwera za pomocą kryptograficznego ciasteczka ISN — utrzymując połączenia legalnych klientów nawet przy 100% powodzi (kompromis: wyłącza TCP Window Scaling/SACK podczas aktywacji).'
        },
        {
          term: 'Packet Buffer Protection (PBP)',
          detail: 'Globalna/strefowa obrona dataplane wyzwalana, gdy zajętość buforów pakietów DP przekroczy progi `Alert` (np. 50%), `Activate` (np. 80%) i `Block` (np. 90%). Automatycznie dławi lub blokuje najbardziej obciążające sesje/IP zajmujące bufory, chroniąc krytyczny ruch głosowy/ERP przed zagłodzeniem przez jedną zalewaną strefę.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: brzegowy PA-3420 wystawia 12 publicznych adresów VIP HTTPS w DMZ (`UNTRUST -> DMZ`) obok ruchu wychodzącego korporacji (`TRUST -> UNTRUST`). Zespół bezpieczeństwa musi zablokować powódź SYN wymierzoną w jeden VIP DMZ bez wpływu na pozostałe 11 VIP i bez zrywania wewnętrznych akceleratorów WAN lub TLS Fast Open.',
        'Ścieżki nawigacji w GUI: konfiguruj Zone Protection Profiles w `Network > Network Profiles > Zone Protection` i przypinaj w `Network > Zones > <Zone>`. Konfiguruj DoS Protection Profiles w `Objects > Security Profiles > DoS Protection` i przypinaj w `Policies > DoS Protection`. Dostrajaj globalny Packet Buffer Protection w `Device > Setup > Session > Packet Buffer Protection`.',
        'Pułapka parametru — agresywne flagi odrzucania TCP: włączenie `Strip TCP Options` (`Timestamps`, `MSS`, `Window Scaling`, `SACK`) lub `Drop TCP SYN with Data` w Zone Protection Profile po cichu psuje transfery plików WAN o dużym BDP, RFC 7413 TCP Fast Open oraz sondy kondycji SD-WAN/load-balancerów. Pozostaw twarde odrzucenia opcji IP/TCP wyłączone lub testuj najpierw w trybie `Alert`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie kopiuj arbitralnych niskich progów CPS (`SYN Activate: 1000 CPS`) na produkcyjne strefy `UNTRUST` lub `TRUST` bez 14-dniowego pomiaru szczytowego CPS bazowego (`show zone-protection zone <ZONE>` oraz `show session info`). Ustawienie progów ZPP/DoS poniżej porannych skoków logowań VPN/VDI powoduje fałszywe wyłączenia `flow_dos_pf_syngate_drop`.',
        'Deterministyczna procedura rollbacku: (1) jeśli Zone Protection lub polityka DoS fałszywie odrzuca prawidłowy ruch podczas incydentu, najpierw wyłącz WYŁĄCZNIE problematyczną podfunkcję (`set network profiles zone-protection-profile <ZPP> tcp-syn-with-data no` lub wyłącz samą regułę `Policies > DoS Protection`) zamiast wyłączać globalnie ochronę przed spoofingiem; (2) wykonaj `commit` i potwierdź powrót odrzuceń `show counter global filter delta yes category dos` do zera; (3) pełny powrót: `load config from pre-zpp.xml` + `commit`.'
      ],
      cliTitles: [
        'Zone Protection Profile (SYN Cookies + bezpieczne skanowanie) i polityka Classified DoS',
        'Telemetria Zone Protection, dopasowań polityki DoS oraz Packet Buffer Protection'
      ],
      expected: 'Simulated evidence (offline lab model): `show zone-protection zone UNTRUST` wykazuje bazowy CPS poniżej `activate-rate 10000` przy zerowych aktywacjach SYN-Cookie w normalnej pracy. Podczas symulowanej powodzi w jeden DMZ VIP `show dos-protection statistics` potwierdza uruchomienie `RED` w `DOS-DMZ-VIP-CLASSIFIED` WYŁĄCZNIE dla atakowanego docelowego IP, podczas gdy pozostałe 11 VIP w DMZ działa bez strat (`0 drops`).',
      comparisonTable: {
        title: 'Warstwy ochrony przed powodziami i wyczerpaniem zasobów na brzegu PAN-OS',
        headers: ['Warstwa obrony', 'Punkt podpięcia', 'Ziarnistość', 'Idealne zastosowanie'],
        rows: [
          ['Zone Protection Profile', 'Wejściowa Security Zone', 'Zbiorczo dla strefy', 'Odrzucanie IP spoofing, wykrywanie skanów, szeroki sufit SYN Cookies na strefę'],
          ['DoS Policy (Aggregate)', 'Policies > DoS Protection', 'Cały ruch pasujący do reguły', 'Globalny limit dla wydzielonego segmentu gościnnego/niezaufanego'],
          ['DoS Policy (Classified)', 'Policies > DoS Protection', 'Per Source IP / Dest IP / Para', 'Ochrona pojedynczych VIP w DMZ lub izolacja jednego agresywnego IP klienta'],
          ['Packet Buffer Protection', 'Globalny / strefowy bufor DP', '% zajętości bufora pakietów DP', 'Zapobieganie zagłodzeniu buforów DP innych stref podczas mikroszczytów/DDoS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie 12 publicznych usług w DMZ doświadcza przekroczenia czasu połączeń podczas powodzi SYN wymierzonej wyłącznie w JEDEN niekrytyczny VIP.',
          causes: [
            'Polityka DoS Protection używała profilu `Aggregate` zamiast `Classified` (`destination-ip-only`), przez co jeden zalewany VIP wyczerpał wspólny próg CPS/SYN dla wszystkich 12 VIP.',
            'Packet Buffer Protection było globalnie wyłączone, pozwalając powodzi zająć 100% buforów pakietów dataplane.'
          ],
          resolution: [
            'Przełącz profil DMZ DoS na `type classified` z kryterium `classified-criteria address destination-ip-only`, aby każdy VIP zachował niezależne liczniki.',
            'Upewnij się, że Packet Buffer Protection jest włączone (`show running packet-buffer-protection`), aby wcześnie dławić/blokować obciążające przepływy.'
          ]
        },
        {
          symptom: 'Przepustowość szybkich transferów SFTP / kopii WAN przez zaporę spada o 90% tuż po wdrożeniu nowego Zone Protection Profile.',
          causes: [
            'W Zone Protection włączono `Strip TCP Options` (`tcp-timestamp` / `window-scale`) lub `tcp-syn-with-data`, cofając TCP do nieskalowanych okien 64 KB lub odrzucając ramki TCP Fast Open.',
            'SYN Cookies aktywowały się przedwcześnie z powodu niskiego progu `activate-rate`, wyłączając TCP Window Scaling na czas trwania aktywacji.'
          ],
          resolution: [
            'Sprawdź `show zone-protection zone <ZONE>` oraz `show counter global filter delta yes category flow` pod kątem liczników `flow_zpp_*` lub `flow_tcp_option_strip`.',
            'Wyłącz `strip-tcp-options` i podnieś `syn-cookies activate-rate` powyżej obserwowanego szczytowego prawidłowego CPS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną kolejność ewaluacji i różnicę ziarnistości egzekwowania między Zone Protection Profile, DoS Protection Profile (`Aggregate` vs `Classified`) oraz Packet Buffer Protection (PBP) podczas powodzi SYN.',
          a: 'Zone Protection działa jako pierwszy na wejściu Security Zone jako zbiorcza bramka dla całego ruchu strefy (odrzucając zniekształcone/sfałszowane ramki i uruchamiając ochronę strefową). DoS Protection Policies są oceniane następnie przy precyzyjnym dopasowaniu 5-krotki: profile `Aggregate` wymuszają jeden wspólny próg dla całej reguły, podczas gdy `Classified` śledzą CPS i maks. sesji per pojedynczy adres źródłowy lub docelowy. Packet Buffer Protection na bieżąco monitoruje zajętość pamięci buforów pakietów DP i dławi/blokuje sesje zajmujące najwięcej buforów, gdy bufory zbliżają się do nasycenia.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy wybrać `SYN Cookies` zamiast `RED (Random Early Drop)` w Zone Protection Profile i dlaczego włączenie rygorystycznego odrzucania anomalii TCP może zepsuć prawidłowe akceleratory WAN lub TLS Fast Open?',
          a: '`SYN Cookies` są preferowane dla publicznie wystawionych serwerów TCP, gdzie atakujący fałszują źródłowe IP — PAN-OS weryfikuje 3-etapowe uzgadnianie klienta kryptograficznym ciasteczkiem ISN przed przydzieleniem zasobów sesji (choć wyłącza TCP Window Scaling na czas aktywacji). `RED` losowo odrzuca nadmiarowe SYN powyżej `activate-rate` bez pośredniczenia w handshake, zachowując opcje TCP. Agresywne flagi Zone Protection jak `strip-tcp-options` lub `tcp-syn-with-data` usuwają Window Scaling/SACK lub odrzucają ładunek SYN w RFC 7413 TCP Fast Open używany przez nowoczesne przeglądarki i optymalizatory WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie z prawidłowymi nowymi sesjami ze zdrowych oddziałów, jeśli na niezaufanym brzegu wdrożysz profil DoS Protection `Aggregate` zamiast `Classified`?',
          a: 'Ponieważ profil `Aggregate` sumuje szybkość połączeń i pakiety powodzi w jednym współdzielonym liczniku dla całej pasującej reguły, jeden zainfekowany oddział lub pojedynczy zalewany VIP błyskawicznie przekracza próg `activate-rate` / `maximal-rate`. Po wyzwoleniu zapora stosuje RED/odrzucenia lub limity sesji wobec CAŁEGO ruchu pasującego do reguły — powodując uboczną awarię dla całkowicie zdrowych oddziałów i niezaatakowanych VIP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: kalibracja Zone Protection i ochrony polityką Classified DoS',
        objectives: [
          'Skonfigurować Zone Protection Profile ze skalibrowanymi progami SYN Cookie oraz bezpiecznymi flagami anomalii.',
          'Udowodnić izolację per IP za pomocą polityki DoS Protection `Classified` (`destination-ip-only`).'
        ],
        steps: [
          'Zmierz bazowy CPS na laboratoryjnej strefie `UNTRUST` (`show zone-protection zone UNTRUST` i `show session info`) oraz zapisz `baseline-zpp.xml`.',
          'Skonfiguruj `ZPP-UNTRUST` bez usuwania opcji TCP i podepnij profil do strefy `UNTRUST`.',
          'Skonfiguruj `DOS-DMZ-VIP-CLASSIFIED` (`type classified`, `destination-ip-only`) i zweryfikuj poprzez `show dos-protection rule all`.',
          'Potwierdź czysty rollback poprzez wczytanie `baseline-zpp.xml` i wykonanie commit.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 4: pan-appid-dependencies-override
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-appid-dependencies-override',
    {
      title: 'Рушій залежностей App-ID (`ssl`/`web-browsing`), цикл Application Shift і безпечний проти небезпечного Application Override',
      designBrief: 'Коректно розв’язуйте явні та неявні залежності App-ID, діагностуйте розриви при середпотоковому зсуві Application Shift і жорстко обмежуйте Application Override без знищення L7 Content-ID.',
      overview: 'Перехід корпоративного фаєрволу зі старих портових ACL (ASA/FortiGate) на PAN-OS App-ID найчастіше ламається через дві механіки: відсутність **явних залежностей App-ID** (`Depends On`, як-от `ssl` чи `web-browsing`, що мають бути в правилі поруч із цільовою програмою) та зловживання правилами **Application Override**. Розуміння `Depends On` проти `Implicitly Uses`, автомата станів L7 **Application Shift** і того, яку саме інспекцію безпеки вимикає Application Override, рятує від збоїв та сліпих зон.',
      keyConcepts: [
        {
          term: 'Явні (`Depends On`) проти неявних (`Implicitly Uses`) залежностей App-ID',
          detail: 'Кожне визначення App-ID в `Objects > Applications` містить два списки залежностей. `Depends On` (явні) перелічує базові протоколи, потрібні ДО розпізнавання суб-програми (напр., `github-base` залежить від `ssl` і `web-browsing`) — ви МУСИТЕ додати їх у Security Policy, інакше commit видасть попередження й відкине початкові пакети! `Implicitly Uses` (неявні) — це вкладені протоколи, що дозволяються автоматично після спрацювання батьківського App-ID.'
        },
        {
          term: 'Життєвий цикл Application Shift (`unknown`/`incomplete` -> Base -> Child)',
          detail: 'PAN-OS починає з TCP-рукостискання (`incomplete`), визначає базове обрамлення (`ssl`/`web-browsing`) і зсувається до точних App-ID (`ms-teams`, `salesforce-base`). Кожен зсув запускає повторну оцінку Security Policy. Якщо дозвільне правило пропускає `ssl` (`Depends On`), початковий TLS ClientHello відкидається політикою ще до ідентифікації `salesforce-base`!'
        },
        {
          term: 'Custom Applications проти правил Application Override',
          detail: '**Custom Application** (`Objects > Applications`) надає легку сигнатуру L7 за шаблоном/портом, завдяки чому PAN-OS усе одно виконує Content-ID (IPS/AV/WildFire) та SSL-дешифрування. **Application Override** (`Policies > Application Override`) зіставляє лише L3/L4 (Zone/IP/Port/Protocol) і нав’язує єдину мітку App-ID — **повністю вимикаючи App-ID та ВСЮ інспекцію загроз Content-ID**!'
        },
        {
          term: 'Безпечні проти небезпечних шаблонів Application Override',
          detail: 'Небезпечно: широкий Application Override для `TCP/443` чи `0.0.0.0/0` заради фіксу збійного SaaS-сервісу (перетворює NGFW на простий L4-фільтр і сліпить IPS/AV/URL/Decryption). Безпечно: суворо обмежений для перевірених внутрішніх бінарних протоколів (напр., пропрієтарний SCADA/мейнфрейм IPC між точними `/32` IP-адресами серверів на точних нестандартних TCP-портах), де евристики App-ID хибно викликають таймаути `unknown-tcp` або затримку.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: після міграції зі старого FortiGate (враховуючи, що Palo Alto Expedition досяг EOL у січні 2025 року) інженерна команда переводить портові правила `TRUST -> UNTRUST` і `TRUST -> DC-ERP` у суворі правила App-ID через Policy Optimizer (`Policies > Security` -> Rule Usage / App Viewer). Тим часом пропрієтарний фінансовий протокол мейнфрейму на `TCP/9450` між `10.10.50.10` та `172.16.80.20` періодично рветься через нестандартні keepalive-байти, що збивають декодери L7.',
        'Шляхи навігації в GUI: переглядайте залежності App-ID у `Objects > Applications > <App Name>` (`Depends On` / `Implicitly Uses`). Перевіряйте пропущені залежності під час підготовки через `Commit > Validate` або вкладку `App Dependency` у редакторі Security Policy. Налаштовуйте вузькі правила Application Override у `Policies > Application Override` та поєднуйте їх з об’єктом Custom App (`Objects > Applications`), щоб Security Policies усе одно тримали `application-default` для цього порту.',
        'Пастка параметра — ігнорування попереджень залежностей під час `Commit`: коли ви додаєте `ms-office365` чи `zoom` у правило Allow та ігноруєте жовте попередження коміту `"Application zoom depends on web-browsing, ssl"`, політика працює лише тоді, коли інше вище правило випадково дозволяє `ssl`, і загадково падає для підмереж без того верхнього правила.',
        'Передумови та попередження про операційний ризик: (1) завжди експортуйте `pre-appid-hardening.xml` і проаналізуйте 14–30 днів `Apps Seen` у Policy Optimizer до заміни `any` на списки App-ID; (2) ніколи не створюйте Application Override для широких портів (`TCP/80`, `TCP/443`, `TCP/445`) чи `destination: any` — кожна сесія під Application Override отримує **нуль** захисту Vulnerability Protection, Antivirus, Anti-Spyware або SSL Decryption!',
        'Детермінована процедура відкату (Rollback): (1) якщо переведення правила на суворий App-ID блокує продакшн-трафік (`session-end-reason: policy-deny` або `incomplete`), поверніть `application` лише цього одного Security-правила до до-міграційного портового об’єкта (або додайте пропущені `Depends On` App-ID із Traffic Logs) і виконайте `commit`; (2) якщо правило Application Override мало занадто широкий скоуп, негайно вимкніть лише це правило `Policies > Application Override`, зробіть `commit` та очистьте уражені активні сесії (`clear session all filter application <CUSTOM-APP>`), щоб відновити L7 App-ID/Content-ID.'
      ],
      cliTitles: [
        'Розв’язання явних залежностей App-ID і вузькообмеженого Application Override',
        'Перевірка залежностей App-ID, Application Override та Policy Optimizer у CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show application name github-base` виводить `depends on: ssl, web-browsing`. `test security-policy-match` знаходить `ALLOW-SAAS-DEV` із `github-base`. `show running application-override-policy` показує `AO-MAINFRAME-9450`, суворо обмежений двома хостами `/32` на `tcp/9450`, а `show session all filter application APP-MAINFRAME-9450` підтверджує stateful пересилку на L4 без дропів `unknown-tcp`.',
      comparisonTable: {
        title: 'Варіанти обробки нестандартних програм у PAN-OS',
        headers: ['Підхід', 'Рушій L7 App-ID', 'Content-ID (IPS/AV/WF)', 'SSL Decryption', 'Рекомендована сфера'],
        rows: [
          ['Нативний App-ID + залежності', 'Активний (повний декодер)', 'Активний', 'Активний', '99% стандартних інтернет- і корпоративних застосунків'],
          ['Сигнатура Custom Application', 'Активний (власний патерн)', 'Активний', 'Активний', 'Пропрієтарні внутрішні HTTP/TCP-протоколи, що потребують інспекції загроз'],
          ['Вузький Application Override', 'Оминається (лише мітка L4)', 'ВИМКНЕНО (нуль IPS/AV)', 'ВИМКНЕНО', 'Суворі `/32`-до-`/32` бінарні/SCADA-потоки, чутливі до буферизації L7-проксі'],
          ['Широкий портовий Override', 'Оминається глобально', 'ВИМКНЕНО на всьому порту', 'ВИМКНЕНО', 'НІКОЛИ не рекомендується; створює неінспектований тунель L4']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Правило `ALLOW-GITHUB` (`application: github-base`) пропускає користувачів у підмережі A, але блокує весь трафік `github-base` у підмережі B.',
          causes: [
            '`github-base` має явні залежності від `ssl` і `web-browsing`, які були пропущені в `ALLOW-GITHUB`.',
            'Підмережа A випадково потрапляла під інше правило, що дозволяло `ssl`/`web-browsing` під час TLS-рукостискання до зсуву в `github-base`, тоді як підмережа B такого правила не мала.'
          ],
          resolution: [
            'Перевірте `Objects > Applications > github-base` (`Depends On`) або натисніть `App Dependency` у правилі Security Policy.',
            'Додайте `ssl` і `web-browsing` поруч із `github-base` у правилі `ALLOW-GITHUB` і виконайте commit.'
          ]
        },
        {
          symptom: 'Vulnerability Protection не спрацьовує на атакованому серверному порту, хоча до Security Policy прикріплено `SPG-CORP-STRICT`.',
          causes: [
            'Вищестояще правило `Policies > Application Override` першим збіглося з цим кортежем IP/порту, оминувши L7 App-ID і повністю вимкнувши інспекцію Content-ID.',
            'Шифрований TLS-трафік на цьому порту не мав SSL Inbound Inspection або Forward Proxy дешифрування.'
          ],
          resolution: [
            'Перевірте `show running application-override-policy` і `show session id <ID>` (шукайте прапорці `app-override`).',
            'Видаліть надто широке правило Application Override (замініть на сигнатуру Custom Application за потреби іменування L7) та очистьте сесію, щоб відновити Content-ID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте явні залежності (`Depends On`) та неявні залежності (`Implicitly Uses`) у базі App-ID і поясніть, чому дозвіл `gmail-base` без `ssl` та `web-browsing` призводить до періодичних зависань підключень.',
          a: '`Depends On` перелічує базові протоколи, які PAN-OS розпізнає ПЕРШИМИ на початкових байтах (як-от `ssl` і `web-browsing` для `gmail-base`); ці базові протоколи МУСЯТЬ бути явно дозволені в Security Policy, інакше сесія буде скинута під час рукостискання чи стартових пакетів до того, як `gmail-base` взагалі буде декодований. `Implicitly Uses` містить вкладені допоміжні протоколи, що дозволяються автоматично щойно спрацює батьківський App-ID і не потребують окремого запису в правилі.',
          difficulty: 'Principal'
        },
        {
          q: 'Як під час Application Shift (напр., `ssl` -> `ms-office365` -> `sharepoint-online`) PAN-OS повторно оцінює Security Policy, і чому поведінка `Rematch Sessions` відрізняється між новими дозвільними й обмежувальними правилами?',
          a: 'Щоразу, коли App-ID зсувається до точнішого застосунку, PAN-OS зверху вниз повторно оцінює Security Policy для цього потоку. Якщо новий додаток збігається з правилом дозволу, потік триває безперервно; якщо більше не відповідає початковому правилу (або потрапляє на заборону), PAN-OS негайно обриває сесію. Коли ввімкнено `Rematch Sessions` (`Device > Setup > Session`), коміт нового **обмежувального/заборонного** правила миттєво очищує чи перераховує наявні відповідні потоки, тоді як розширення дозвільного правила діє на нові підключення чи динамічні оновлення.',
          difficulty: 'Principal'
        },
        {
          q: 'За яких вузьких операційних умов виправдане правило Application Override, які саме функції інспекції безпеки безповоротно втрачаються для таких сесій і як обмежити радіус ураження?',
          a: 'Application Override виправданий лише для перевірених пропрієтарних бінарних/мейнфреймових/OT-протоколів, де декодування L7 App-ID вносить неприйнятну затримку проксі чи рве нестандартне обрамлення (`unknown-tcp`), а сигнатура Custom App не може чисто його розібрати. Кожна сесія під Application Override **назавжди втрачає App-ID, Content-ID (Antivirus, Vulnerability/IPS, Anti-Spyware, File Blocking, WildFire) і SSL Decryption** — фактично повертаючись до stateful L4-інспекції. Радіус ураження обмежують суворою прив’язкою Source/Dest до точних `/32` хостів, точних пар зон і нестандартних номерів портів TCP/UDP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: розв’язання залежностей App-ID і аудит радіуса ураження Application Override',
        objectives: [
          'Продемонструвати перевірку залежностей під час коміту за пропуску `ssl`/`web-browsing` у правилі SaaS App-ID.',
          'Налаштувати вузько обмежений Custom App + Application Override і перевірити попередження про обхід Content-ID.'
        ],
        steps: [
          'Створіть тестове правило з дозволом `github-base` БЕЗ `ssl`/`web-browsing` і виконайте `commit validate`, щоб побачити попередження про залежності.',
          'Перевірте `show application name github-base` у CLI для явних і неявних залежностей, після чого додайте `ssl` і `web-browsing`.',
          'Підготуйте `AO-MAINFRAME-9450`, обмежений хостами `/32` на `tcp/9450`, перевірте `show running application-override-policy` і задокументуйте, чому `tcp/443` ніколи не можна вносити в override.',
          'Акуратно відкотіть лабораторні правки та переконайтеся у порожньому `show config diff`.'
        ]
      }
    },
    {
      title: 'Silnik zależności App-ID (`ssl`/`web-browsing`), cykl Application Shift oraz bezpieczny vs niebezpieczny Application Override',
      designBrief: 'Rozwiązuj jawne i niejawne zależności App-ID, diagnozuj zerwania w trakcie Application Shift oraz ściśle ograniczaj reguły Application Override bez wyłączania L7 Content-ID.',
      overview: 'Migracja zapory korporacyjnej ze starszych list ACL opartych na portach (ASA/FortiGate) do PAN-OS App-ID kończy się awarią najczęściej przez dwa mechanizmy: pominięcie **jawnych zależności App-ID** (`Depends On`, takich jak `ssl` lub `web-browsing`, które muszą znaleźć się w regule obok docelowej aplikacji) oraz nadużywanie reguł **Application Override**. Zrozumienie `Depends On` vs `Implicitly Uses`, maszyny stanów L7 **Application Shift** oraz zakresu inspekcji bezpieczeństwa traconej przy Application Override zapobiega przestojom i martwym strefom.',
      keyConcepts: [
        {
          term: 'Jawne (`Depends On`) vs niejawne (`Implicitly Uses`) zależności App-ID',
          detail: 'Każda definicja App-ID w `Objects > Applications` wskazuje dwie listy zależności. `Depends On` (jawne) wymienia protokoły bazowe wymagane PRZED rozpoznaniem subaplikacji (np. `github-base` zależy od `ssl` i `web-browsing`) — MUSISZ dodać je do Security Policy, inaczej commit zgłosi ostrzeżenia i odrzuci początkowe pakiety! `Implicitly Uses` (niejawne) to zagnieżdżone protokoły pomocnicze zezwalane automatycznie po dopasowaniu aplikacji nadrzędnej.'
        },
        {
          term: 'Cykl życia Application Shift (`unknown`/`incomplete` -> Base -> Child)',
          detail: 'PAN-OS startuje od uzgadniania TCP (`incomplete`), rozpoznaje bazowe ramkowanie (`ssl`/`web-browsing`) i przechodzi do szczegółowych App-ID (`ms-teams`, `salesforce-base`). Każde przejście wyzwala ponowną ewaluację Security Policy. Jeśli reguła Allow pominie `ssl` (`Depends On`), początkowy TLS ClientHello zostaje zablokowany zanim `salesforce-base` zostanie w ogóle zidentyfikowane!'
        },
        {
          term: 'Custom Applications vs reguły Application Override',
          detail: '**Custom Application** (`Objects > Applications`) dostarcza lekką sygnaturę L7 opartą na wzorcu/porcie, dzięki czemu PAN-OS nadal uruchamia Content-ID (IPS/AV/WildFire) i deszyfrowanie SSL. **Application Override** (`Policies > Application Override`) dopasowuje wyłącznie L3/L4 (Zone/IP/Port/Protocol) i narzuca jedną etykietę App-ID — **całkowicie omijając App-ID oraz CAŁĄ inspekcję zagrożeń Content-ID**!'
        },
        {
          term: 'Bezpieczne vs niebezpieczne wzorce Application Override',
          detail: 'Niebezpieczne: szeroki Application Override dla `TCP/443` lub `0.0.0.0/0`, aby naprawić niedziałającą aplikację SaaS (zamienia NGFW w głupi filtr L4 i oślepia IPS/AV/URL/Decryption). Bezpieczne: rygorystycznie ograniczone do zweryfikowanych wewnętrznych protokołów binarnych (np. własnościowy SCADA/mainframe IPC między konkretnymi hostami `/32` na dokładnych niestandardowych portach TCP), gdzie heurystyki App-ID wywołują fałszywe timeouty `unknown-tcp` lub opóźnienia.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: po migracji ze starszego FortiGate (pamiętając, że Palo Alto Expedition osiągnęło EOL w styczniu 2025 r.) zespół inżynierów konwertuje reguły portowe `TRUST -> UNTRUST` oraz `TRUST -> DC-ERP` na ścisłe reguły App-ID poprzez Policy Optimizer (`Policies > Security` -> Rule Usage / App Viewer). Jednocześnie własnościowy protokół finansowy mainframe na `TCP/9450` między `10.10.50.10` a `172.16.80.20` okresowo zrywa sesje przez niestandardowe bajty keepalive zaburzające dekodery L7.',
        'Ścieżki nawigacji w GUI: sprawdzaj zależności App-ID w `Objects > Applications > <App Name>` (`Depends On` / `Implicitly Uses`). Weryfikuj brakujące zależności na etapie przygotowań przez `Commit > Validate` lub zakładkę `App Dependency` w edytorze Security Policy. Konfiguruj wąskie reguły Application Override w `Policies > Application Override` i paruj je z obiektem Custom App (`Objects > Applications`), aby Security Policies nadal egzekwowały `application-default` na tym porcie.',
        'Pułapka parametru — ignorowanie ostrzeżeń zależności przy `Commit`: gdy dodajesz `ms-office365` lub `zoom` do reguły Allow i ignorujesz żółte ostrzeżenie commita `"Application zoom depends on web-browsing, ssl"`, reguła działa tylko wtedy, gdy inna reguła wyżej przypadkowo dopuszcza `ssl`, a tajemniczo zawodzi dla podsieci pozbawionych tej górnej reguły.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zawsze wyeksportuj `pre-appid-hardening.xml` i przeanalizuj 14–30 dni danych `Apps Seen` w Policy Optimizer przed zastąpieniem `any` listami App-ID; (2) nigdy nie twórz Application Override dla szerokich portów (`TCP/80`, `TCP/443`, `TCP/445`) ani `destination: any` — każda sesja objęta Application Override otrzymuje **zero** ochrony Vulnerability Protection, Antivirus, Anti-Spyware i SSL Decryption!',
        'Deterministyczna procedura rollbacku: (1) jeśli przełączenie reguły na ścisłe App-ID odrzuca ruch produkcyjny (`session-end-reason: policy-deny` lub `incomplete`), przywróć pole `application` wyłącznie tej jednej reguły Security z powrotem do przedmigracyjnego obiektu portu/usługi (lub dodaj brakujące `Depends On` z Traffic Logs) i wykonaj `commit`; (2) jeśli reguła Application Override została nadmiernie rozszerzona, natychmiast wyłącz tylko tę jedną regułę `Policies > Application Override`, wykonaj `commit` i wyczyść aktywne sesje (`clear session all filter application <CUSTOM-APP>`), aby wznowić L7 App-ID/Content-ID.'
      ],
      cliTitles: [
        'Rozwiązywanie jawnych zależności App-ID oraz wąsko zakresowanego Application Override',
        'Weryfikacja zależności App-ID, Application Override i Policy Optimizer w CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show application name github-base` wyświetla `depends on: ssl, web-browsing`. `test security-policy-match` trafia w `ALLOW-SAAS-DEV` dla `github-base`. `show running application-override-policy` pokazuje `AO-MAINFRAME-9450` ograniczone wyłącznie do dwóch hostów `/32` na `tcp/9450`, a `show session all filter application APP-MAINFRAME-9450` potwierdza stanowe przekazywanie L4 bez odrzuceń `unknown-tcp`.',
      comparisonTable: {
        title: 'Opcje obsługi aplikacji niestandardowych w PAN-OS',
        headers: ['Podejście', 'Silnik L7 App-ID', 'Content-ID (IPS/AV/WF)', 'SSL Decryption', 'Zalecany zakres'],
        rows: [
          ['Natywne App-ID + zależności', 'Aktywny (pełny dekoder)', 'Aktywny', 'Aktywne', '99% standardowych aplikacji internetowych i korporacyjnych'],
          ['Sygnatura Custom Application', 'Aktywny (własny wzorzec)', 'Aktywny', 'Aktywne', 'Własnościowe wewnętrzne protokoły HTTP/TCP wymagające inspekcji zagrożeń'],
          ['Wąski Application Override', 'Pominięty (tylko etykieta L4)', 'WYŁĄCZONY (zero IPS/AV)', 'WYŁĄCZONE', 'Ścisłe przepływy `/32`-do-`/32` binarne/SCADA wrażliwe na buforowanie proxy L7'],
          ['Szeroki portowy Override', 'Pominięty globalnie', 'WYŁĄCZONY na całym porcie', 'WYŁĄCZONE', 'NIGDY niezalecany; tworzy nieinspektowany tunel L4']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Reguła `ALLOW-GITHUB` (`application: github-base`) przepuszcza ruch dla części użytkowników w podsieci A, ale blokuje cały ruch `github-base` w podsieci B.',
          causes: [
            '`github-base` ma jawne zależności od `ssl` i `web-browsing`, które pominięto w `ALLOW-GITHUB`.',
            'Podsieć A przypadkowo dopasowywała wyższą regułę dopuszczającą `ssl`/`web-browsing` podczas uzgadniania TLS przed przejściem na `github-base`, podczas gdy podsieć B nie miała takiej reguły.'
          ],
          resolution: [
            'Sprawdź `Objects > Applications > github-base` (`Depends On`) lub kliknij `App Dependency` w regule Security Policy.',
            'Dodaj `ssl` oraz `web-browsing` obok `github-base` w regule `ALLOW-GITHUB` i wykonaj commit.'
          ]
        },
        {
          symptom: 'Vulnerability Protection nie reaguje na exploitowany port serwera mimo podpiętej grupy `SPG-CORP-STRICT` w Security Policy.',
          causes: [
            'Wyżej położona reguła `Policies > Application Override` dopasowała tę krotkę IP/port jako pierwsza, omijając L7 App-ID i wyłączając wszelką inspekcję Content-ID.',
            'Szyfrowany ruch TLS na tym porcie nie miał włączonego SSL Inbound Inspection ani deszyfrowania Forward Proxy.'
          ],
          resolution: [
            'Sprawdź `show running application-override-policy` oraz `show session id <ID>` (szukaj flag `app-override`).',
            'Usuń zbyt szeroką regułę Application Override (zastąp sygnaturą Custom Application, jeśli potrzebujesz nazwy L7) i wyczyść sesję, aby wznowić Content-ID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj jawne zależności (`Depends On`) z niejawnymi zależnościami (`Implicitly Uses`) w bazie App-ID oraz wyjaśnij, dlaczego zezwolenie na `gmail-base` bez `ssl` i `web-browsing` powoduje przerywane zawieszanie połączeń.',
          a: '`Depends On` wymienia protokoły bazowe rozpoznawane przez PAN-OS JAKO PIERWSZE na początkowych bajtach ładunku (takie jak `ssl` i `web-browsing` dla `gmail-base`); te aplikacje bazowe MUSZĄ być jawnie dozwolone w Security Policy, bo inaczej sesja zostaje odrzucona w trakcie uzgadniania zanim `gmail-base` w ogóle zostanie zdekodowany. `Implicitly Uses` wylicza zagnieżdżone protokoły pomocnicze zezwalane automatycznie po wyzwoleniu nadrzędnego App-ID bez osobnych wpisów w regule.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak podczas Application Shift (np. `ssl` -> `ms-office365` -> `sharepoint-online`) PAN-OS ponownie ocenia Security Policy i dlaczego zachowanie `Rematch Sessions` różni się między nowymi regułami zezwalającymi a restrykcyjnymi regułami blokującymi?',
          a: 'Za każdym razem, gdy App-ID przechodzi do bardziej szczegółowej aplikacji, PAN-OS od góry do dołu ponownie ocenia Security Policy dla tego przepływu. Jeśli nowa aplikacja pasuje do reguły zezwalającej, przepływ trwa płynnie; jeśli przestaje pasować do początkowej reguły Allow (lub trafia w Deny), PAN-OS natychmiast zrywa sesję. Przy włączonym `Rematch Sessions` (`Device > Setup > Session`) zatwierdzenie nowo dodanej reguły **restrykcyjnej/blokującej** natychmiast czyści lub przelicza istniejące pasujące sesje, podczas gdy nowo rozszerzona reguła zezwalająca działa dla nowych połączeń lub dynamicznych odświeżeń.',
          difficulty: 'Principal'
        },
        {
          q: 'W jakich wąskich warunkach operacyjnych reguła Application Override jest uzasadniona, jakie funkcje inspekcji bezpieczeństwa zostają trwale utracone dla objętych nią sesji i jak ograniczyć promień rażenia?',
          a: 'Application Override jest uzasadniony wyłącznie dla zweryfikowanych własnościowych protokołów binarnych/mainframe/OT, w których dekodowanie L7 App-ID wprowadza nieakceptowalne opóźnienia proxy lub gubi niestandardowe ramki (`unknown-tcp`), a sygnatura Custom App nie potrafi ich czysto sparsować. Każda sesja trafiająca w Application Override **trwale traci App-ID, Content-ID (Antivirus, Vulnerability/IPS, Anti-Spyware, File Blocking, WildFire) oraz SSL Decryption** — cofając zaporę do stanowej inspekcji L4. Promień rażenia ograniczaj przez ścisłe zawężenie Source/Dest do dokładnych hostów `/32`, konkretnych par stref i niestandardowych numerów portów TCP/UDP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: rozwiązywanie zależności App-ID oraz audyt promienia rażenia Application Override',
        objectives: [
          'Zademonstrować walidację zależności podczas commita przy pominięciu `ssl`/`web-browsing` w regule SaaS App-ID.',
          'Skonfigurować wąsko zakresowany Custom App + Application Override i zweryfikować ostrzeżenie o pominięciu Content-ID.'
        ],
        steps: [
          'Utwórz testową regułę dopuszczającą `github-base` BEZ `ssl`/`web-browsing` i uruchom `commit validate`, aby zaobserwować ostrzeżenia zależności.',
          'Sprawdź `show application name github-base` w CLI pod kątem jawnych i niejawnych zależności, po czym dodaj `ssl` oraz `web-browsing`.',
          'Przygotuj `AO-MAINFRAME-9450` zawężone do hostów `/32` na `tcp/9450`, sprawdź `show running application-override-policy` i udokumentuj, dlaczego `tcp/443` nie wolno umieszczać w override.',
          'Wycofaj testowe zmiany i potwierdź puste `show config diff`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 5: pan-userid-cloud-identity
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-userid-cloud-identity',
    {
      title: 'Архітектура User-ID (WinRM/Syslog/XML-API), Cloud Identity Engine (CIE), Dynamic User Groups і дрейф застарілих IP',
      designBrief: 'Проєктуйте багатоджерельні конвеєри User-ID (WinRM, NAC Syslog, GlobalProtect, Cloud Identity Engine), автоматизуйте карантин через Dynamic User Groups і XML/REST без комітів та усувайте дрейф DHCP IP-to-User.',
      overview: 'Політики безпеки на основі користувачів непомітно дають збій у великих корпоративних мережах, коли прив’язки IP-to-User відстають від швидкого роумінгу Wi-Fi/DHCP або коли багатодоменні Active Directory й Entra ID спираються на крихке опитування WMI/DCOM. Сучасні архітектури PAN-OS 11.1/11.2 поєднують **WinRM через HTTPS**, **розбір Syslog від NAC/ISE/ClearPass**, **GlobalProtect** і **Cloud Identity Engine (CIE)** із **User-ID Redistribution** та **Dynamic User Groups (DUGs)** — забезпечуючи миттєве автоматичне реагування без коміту й нейтралізуючи застарілий дрейф ідентичності IP.',
      keyConcepts: [
        {
          term: 'Канали збирання прив’язок User-ID',
          detail: 'PAN-OS отримує прив’язки IP-to-User із: (1) автентифікації GlobalProtect / Captive Portal (найвища точність); (2) агентного/безагентного User-ID, що опитує журнали безпеки Domain Controllers через WinRM over HTTPS (замість застарілого DCOM/WMI); (3) Syslog-слухачів у реальному часі (Cisco ISE, Aruba ClearPass, DHCP); та (4) XML/REST API від платформ SOAR/IAM.'
        },
        {
          term: 'Cloud Identity Engine (CIE)',
          detail: 'Хмарний сервіс, що уніфікує синхронізацію каталогів (Entra ID, Okta, Ping, локальний AD через Cloud Identity Agent) і Cloud Authentication Service (CAS) між NGFW, Panorama та Prisma Access. Усуває хаос окремих LDAP-прив’язок на кожному фаєрволі й підтримує хмарні атрибути груп (`user@domain.com` проти `DOMAIN\\user`).'
        },
        {
          term: 'Dynamic User Groups (DUGs) і безкомітне тегування',
          detail: 'DUGs зіставляють користувачів за тегами (`quarantined`, `privileged-temp`), а не статичними групами AD. Коли Cortex XSOAR, SIEM чи автотегування PAN-OS Log Forwarding реєструє тег через XML API (`/api/?type=user-id`), склад DUG оновлюється у dataplane за лічені секунди **без виконання коміту конфігурації**.'
        },
        {
          term: 'Дрейф застарілих IP-to-User і пастки багатокористувацьких хостів',
          detail: 'Якщо Користувач A відключився від Wi-Fi, а DHCP миттєво видав цю IP Користувачу B до надходження нової події входу, PAN-OS усе ще приписує трафік Користувача B Користувачу A до спливу `User Identification Timeout`! Натомість сервери Citrix/RDS накладають кількох одночасних користувачів на одну IP, доки **Terminal Services Agent** не виділить унікальні діапазони портів на кожного користувача.'
        },
        {
          term: 'User-ID Redistribution (масштабування Hub-and-Spoke)',
          detail: 'Замість прямого опитування центральних Domain Controllers кожним філіальним фаєрволом виділений Data Center User-ID Collector (або Panorama Data Collector / NGFW hub) розсилає агреговані таблиці IP-to-User на підлеглі фаєрволи шифрованим каналом TCP/5007.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: гібридне підприємство на 5 000 користувачів має локальний AD + Microsoft Entra ID (хмарні користувачі), Aruba ClearPass NAC у кампусному Wi-Fi та 20 філіальних фаєрволів PAN-OS. Команді безпеки потрібна детермінована атрибуція користувачів на всіх філіях без прямого доступу кожної філії до контролерів домену та миттєвий безкомітний карантин скомпрометованих облікових записів.',
        'Шляхи навігації в GUI: налаштовуйте WinRM Server Monitoring, Syslog Parse Profiles і User-ID Redistribution у `Device > User Identification > User Mapping`. Налаштовуйте Cloud Identity Engine у `Device > User Identification > Cloud Identity Engine` (або `Panorama > Cloud Identity Engine`). Визначайте Dynamic User Groups у `Objects > Dynamic User Groups` і посилайтеся на них у `Policies > Security`.',
        'Пастка параметра — `WMI Probing` та `Include/Exclude Networks`: увімкнення `Enable Probing` (`WMI/NetBIOS client probing`) змушує фаєрвол активно сканувати клієнтські TCP/135/445 — провокуючи тривоги EDR і не працюючи на macOS/Linux/мобільних підмережах. Завжди вимикайте зондування клієнтів і явно задавайте `User-ID Include/Exclude Networks` (виключаючи серверні VLAN, jump-хости й NAT-пули, щоб сервісні обліковки не перезаписували реальних користувачів).',
        'Передумови та попередження про операційний ризик: (1) перед перемиканням Group Mapping із локального LDAP на Cloud Identity Engine (CIE) перевірте ідентичність формату імені (`userPrincipalName` проти `sAMAccountName`); розбіжність форматів призводить до повного промаху політик на базі користувачів! (2) Ніколи не ставте `User Identification Timeout` на `Never` або 1440+ хв у динамічних Wi-Fi/DHCP мережах (рекомендовано 45–60 хв), оскільки великі таймаути підсилюють дрейф застарілих IP.',
        'Детермінована процедура відкату (Rollback): (1) якщо зіставлення груп CIE або новий фільтр Syslog зламав атрибуцію користувачів, поверніть уражене правило чи профіль Group Mapping до перевіреного профілю LDAP/WinRM (`load config from pre-userid-cie.xml` + `commit`); (2) щоб негайно зняти помилковий карантинний тег Dynamic User Group без коміту, очистьте тег через CLI/API (`debug user-id clear dynamic-user-group ...` або XML API `<unregister-user>`).'
      ],
      cliTitles: [
        'Політика карантину Dynamic User Group і захисні межі Include/Exclude Networks',
        'Перевірка прив’язок User-ID, розв’язання груп, CIE та DUG у CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show user ip-user-mapping ip 10.10.35.88` показує `User: corp\\m.kowalski`, `Type: SYSLOG` (або `GP`) і `Timeout: 2680s`. `show user cloud-identity-engine status` повідомляє `Connected` до регіонального тенанта CIE. Після реєстрації тестового карантинного тегу через XML API `show user dynamic-user-group all` миттєво додає `corp\\m.kowalski` у `DUG-SOC-QUARANTINE` без виконання коміту.',
      comparisonTable: {
        title: 'Методи збору прив’язок User-ID та ідентичності в PAN-OS',
        headers: ['Джерело', 'Транспорт / Автентифікація', 'Багатокористувацькі RDS', 'Сумісність з Cloud / Entra ID', 'Головне обмеження'],
        rows: [
          ['WinRM опитування DC', 'HTTPS (5986) / Kerberos', 'Ні (потрібен TS Agent)', 'Лише локальний AD', 'Вимагає читання Security Log на кожному DC; сліпий до недоменного Wi-Fi'],
          ['NAC Syslog (ISE/ClearPass)', 'TLS/UDP Syslog', 'Ні', 'Працює через 802.1X RADIUS', 'Потребує точних regex Parse Profiles; пропускає пристрої без NAC'],
          ['GlobalProtect Agent', 'TLS VPN / Portal', 'Ні (одна ОС-сесія)', 'Так (SAML/Entra ID)', 'Охоплює лише VPN / always-on клієнтів'],
          ['Cloud Identity Engine (CIE)', 'Cloud TLS + Agent', 'Через прив’язані джерела', 'Нативно (Entra ID, Okta, Ping)', 'Вимагає точного збігу формату імені з джерелом IP-mapping'],
          ['Terminal Services Agent', 'Карта портів TCP/5009', 'Так (виділяє блоки портів)', 'Сесії AD/домену', 'Потрібно ретельно планувати блоки портів на навантажених Citrix-фермах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Security Policies на основі користувачів раптово відхиляють чи неправильно класифікують користувачів після переходу Group Mapping з LDAP на Cloud Identity Engine (CIE).',
          causes: [
            'Прив’язки IP-to-User містять `corp\\jdoe` (NetBIOS\\sAMAccountName), тоді як CIE Group Mapping повертає `jdoe@corp.com` (UPN), через що dataplane не може зіставити рядки користувача та групи.',
            'Протермінований клієнтський сертифікат CIE або збій синхронізації регіонального CIE.'
          ],
          resolution: [
            'Виконайте поруч `show user ip-user-mapping ip <client-ip>` і `show user group name <cie-group>`, щоб порівняти точний формат імені користувача.',
            'Вирівняйте трансформацію атрибутів CIE / основний атрибут (`sAMAccountName` проти `UPN`) або ввімкніть нормалізацію доменного імені.'
          ]
        },
        {
          symptom: 'Traffic Logs приписують трафік гостя чи принтера керівникові, який покинув офіс дві години тому.',
          causes: [
            'Застарілий дрейф IP-to-User: DHCP перевидав `10.10.35.88` новому пристрою без події виходу, а `User Identification Timeout` був завищений (напр., 1440 хв).',
            'WMI-зондування або фоновий вхід зі спільного сервера перезаписав прив’язку.'
          ],
          resolution: [
            'Знизьте `User Identification Timeout` до 45–60 хвилин для динамічних підмереж DHCP/Wi-Fi та приймайте syslog-події відключення RADIUS Accounting Stop / ClearPass / ISE.',
            'Виключіть інфраструктуру DHCP, jump-хости й серверні VLAN у `User-ID Include/Exclude Networks`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте опитування DC Security Log через WinRM/WMI, слухачі Syslog User-ID, XML API та Cloud Identity Engine (CIE) за затримкою, масштабованістю, підтримкою Entra ID і режимами відмов.',
          a: 'WinRM через HTTPS чисто опитує локальні Windows DC Security Logs без застарілих проблем DCOM, але погано масштабується на десятки філій і не бачить чисто хмарних Entra ID пристроїв. NAC Syslog (ISE/ClearPass) забезпечує субсекундне оновлення 802.1X включно з подіями виходу, доки regex Parse Profiles залишаються точними. XML API дозволяє швидке програмне завантаження з SOAR/IAM. Cloud Identity Engine (CIE) централізує синхронізацію груп Entra ID, Okta і локального AD для NGFW та Prisma Access без зайвих LDAP-з’єднань, але вимагає узгодженого формату імен (`UPN` проти `DOMAIN\\user`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чим Dynamic User Groups (DUGs) відрізняються від статичних мапінгів груп LDAP/CIE і як автоматизувати тимчасовий карантин без запуску коміту на Panorama/NGFW?',
          a: 'Статичні групи LDAP/CIE залежать від розкладу опитування каталогів і потребують редагування/коміту політик під час переміщення користувачів між рівнями доступу. Dynamic User Groups динамічно фільтрують учасників за булевими виразами на **тегах** користувачів (напр., `quarantine-critical`). Зовнішні платформи SOAR/SIEM або вбудоване автотегування PAN-OS Log Forwarding реєструють чи знімають теги через XML/REST API, оновлюючи застосування політики безпеки в dataplane за секунди без повільного коміту конфігурації.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому виникає дрейф застарілих IP-to-User у динамічних пулах DHCP Wi-Fi або VDI та як `User Identification Timeout`, відмова від `WMI Probing` і топологія `User-ID Redistribution` hub/spoke це усувають?',
          a: 'Дрейф застарілого IP трапляється, коли DHCP видає адресу новому хосту раніше, ніж попередня прив’язка сплине або надійде подія виходу. Його стримують коротким `User Identification Timeout` (45–60 хв), прийманням подій виходу NAC/DHCP syslog і вимкненням `WMI Probing` (який тригерить EDR і не працює на не-Windows клієнтах). Розгортання централізованого вузла User-ID Redistribution усуває конфліктне опитування DC із десятків філій і тримає єдиний узгоджений кеш мапінгів у всьому домені.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: налаштування Dynamic User Groups, меж Include/Exclude і безкомітного тегування',
        objectives: [
          'Задати `User-ID Include/Exclude Networks` і перевірити вимкнений стан `WMI Probing`.',
          'Налаштувати правило `DUG-SOC-QUARANTINE` і перевірити динамічний стан через операційний CLI.'
        ],
        steps: [
          'Збережіть `baseline-userid.xml` на лабораторному фаєрволі.',
          'Налаштуйте `include-exclude-network`, дозволивши клієнтські підмережі й виключивши DMZ/серверні підмережі, та встановіть `user-identification-timeout 45`.',
          'Створіть `DUG-SOC-QUARANTINE` за тегом `quarantine-critical` і прив’яжіть до верхнього правила блокування.',
          'Перевірте `show user dynamic-user-group all`, `show user ip-user-mapping all` і `show user cloud-identity-engine status`, потім чисто поверніться до `baseline-userid.xml`.'
        ]
      }
    },
    {
      title: 'Architektura User-ID (WinRM/Syslog/XML-API), Cloud Identity Engine (CIE), Dynamic User Groups i dryf nieaktualnych IP',
      designBrief: 'Projektuj wieloźródłowe potoki User-ID (WinRM, NAC Syslog, GlobalProtect, Cloud Identity Engine), automatyzuj kwarantannę przez Dynamic User Groups i XML/REST bez commita oraz eliminuj dryf DHCP IP-to-User.',
      overview: 'Polityki bezpieczeństwa oparte na użytkownikach zawodzą po cichu w dużych przedsiębiorstwach, gdy mapowania IP-to-User nie nadążają za szybkim roamingiem Wi-Fi/DHCP albo gdy wielodomenowe Active Directory i Entra ID polegają na kruchym odpytywaniu WMI/DCOM. Nowoczesne architektury PAN-OS 11.1/11.2 łączą **WinRM po HTTPS**, **parsowanie Syslog z NAC/ISE/ClearPass**, **GlobalProtect** oraz **Cloud Identity Engine (CIE)** z **User-ID Redistribution** i **Dynamic User Groups (DUGs)** — umożliwiając natychmiastową automatyczną reakcję bez commita i neutralizując dryf przestarzałych adresów IP.',
      keyConcepts: [
        {
          term: 'Kanały zbierania mapowań User-ID',
          detail: 'PAN-OS pobiera powiązania IP-to-User z: (1) uwierzytelniania GlobalProtect / Captive Portal (najwyższa wierność); (2) odpytywania dzienników bezpieczeństwa kontrolerów domeny przez WinRM po HTTPS (zamiast przestarzałego DCOM/WMI); (3) nasłuchów Syslog w czasie rzeczywistym (Cisco ISE, Aruba ClearPass, DHCP); oraz (4) wywołań XML/REST API z platform SOAR/IAM.'
        },
        {
          term: 'Cloud Identity Engine (CIE)',
          detail: 'Usługa chmurowa ujednolicająca synchronizację katalogów (Entra ID, Okta, Ping, lokalne AD przez Cloud Identity Agent) oraz Cloud Authentication Service (CAS) między NGFW, Panorama i Prisma Access. Eliminuje mnożenie połączeń LDAP na każdej zaporze i obsługuje atrybuty chmurowe (`user@domain.com` vs `DOMAIN\\user`).'
        },
        {
          term: 'Dynamic User Groups (DUGs) i tagowanie bez commita',
          detail: 'DUGs dopasowują użytkowników na podstawie tagów (`quarantined`, `privileged-temp`) zamiast statycznych grup AD. Gdy Cortex XSOAR, SIEM lub auto-tagowanie Log Forwarding rejestruje tag przez XML API (`/api/?type=user-id`), członkostwo w DUG aktualizuje się w dataplane w ciągu sekund **bez wykonywania commita konfiguracji**.'
        },
        {
          term: 'Dryf nieaktualnych IP-to-User i pułapki hostów wielosesyjnych',
          detail: 'Gdy Użytkownik A rozłączy się z Wi-Fi, a DHCP natychmiast wydzierżawi ten sam IP Użytkownikowi B przed dotarciem nowego zdarzenia logowania, PAN-OS przypisuje ruch B do A aż wygaśnie `User Identification Timeout`! Natomiast serwery Citrix/RDS nakładają wielu równoczesnych użytkowników na jeden adres IP, dopóki **Terminal Services Agent** nie przydzieli unikatowych zakresów portów na użytkownika.'
        },
        {
          term: 'User-ID Redistribution (skala Hub-and-Spoke)',
          detail: 'Zamiast odpytywania centralnych kontrolerów domeny bezpośrednio przez każdą zaporę oddziałową, dedykowany Data Center User-ID Collector (lub Panorama Data Collector / NGFW hub) rozsyła zagregowane mapowania IP-to-User do podrzędnych zapór szyfrowanym kanałem TCP/5007.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: hybrydowe przedsiębiorstwo dla 5 000 użytkowników utrzymuje lokalne AD + Microsoft Entra ID (użytkownicy chmurowi), Aruba ClearPass NAC na kampusowym Wi-Fi oraz 20 zapór oddziałowych PAN-OS. Zespół bezpieczeństwa potrzebuje deterministycznej atrybucji użytkowników w oddziałach bez bezpośrednich zapytań z oddziałów do DC oraz natychmiastowej bezcommitowej kwarantanny zagrożonych kont.',
        'Ścieżki nawigacji w GUI: konfiguruj WinRM Server Monitoring, Syslog Parse Profiles i User-ID Redistribution w `Device > User Identification > User Mapping`. Konfiguruj Cloud Identity Engine w `Device > User Identification > Cloud Identity Engine` (lub `Panorama > Cloud Identity Engine`). Definiuj Dynamic User Groups w `Objects > Dynamic User Groups` i podpinaj je w `Policies > Security`.',
        'Pułapka parametru — `WMI Probing` oraz `Include/Exclude Networks`: włączenie `Enable Probing` (`WMI/NetBIOS client probing`) sprawia, że zapora aktywnie sonduje porty TCP/135/445 klientów — wyzwalając alerty EDR i nie działając na macOS/Linux/urządzeniach mobilnych. Zawsze wyłączaj sondowanie klientów i jawnie wypełniaj `User-ID Include/Exclude Networks` (wykluczając VLAN-y serwerowe, jump-hosty i pule NAT, aby konta usługowe nie nadpisywały tożsamości ludzkich).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) przed przełączeniem Group Mapping z lokalnego LDAP na Cloud Identity Engine (CIE) zweryfikuj identyczną normalizację nazw (`userPrincipalName` vs `sAMAccountName`); niezgodny format powoduje całkowite omijanie reguł opartych na użytkownikach! (2) Nigdy nie ustawiaj `User Identification Timeout` na `Never` ani 1440+ min w dynamicznych sieciach Wi-Fi/DHCP (zalecane 45–60 min), ponieważ długie limity czasu potęgują dryf nieaktualnych IP.',
        'Deterministyczna procedura rollbacku: (1) jeśli mapowanie grup CIE lub nowy filtr Syslog zepsuje atrybucję użytkowników, przełącz dotkniętą regułę lub profil Group Mapping z powrotem na zweryfikowany profil LDAP/WinRM (`load config from pre-userid-cie.xml` + `commit`); (2) aby natychmiast cofnąć przypadkowy tag kwarantanny Dynamic User Group bez commita, wyczyść tag przez CLI/API (`debug user-id clear dynamic-user-group ...` lub XML API `<unregister-user>`).'
      ],
      cliTitles: [
        'Polityka kwarantanny Dynamic User Group i granice Include/Exclude Networks',
        'Weryfikacja mapowań User-ID, rozwiązywania grup, CIE i DUG w CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show user ip-user-mapping ip 10.10.35.88` zwraca `User: corp\\m.kowalski`, `Type: SYSLOG` (lub `GP`) i `Timeout: 2680s`. `show user cloud-identity-engine status` zgłasza `Connected` do regionalnego tenanta CIE. Po rejestracji testowego tagu kwarantanny przez XML API `show user dynamic-user-group all` natychmiast umieszcza `corp\\m.kowalski` w `DUG-SOC-QUARANTINE` bez wykonywania commita.',
      comparisonTable: {
        title: 'Metody zbierania mapowań User-ID i tożsamości w PAN-OS',
        headers: ['Źródło', 'Transport / Uwierzytelnianie', 'Wsparcie Multi-User RDS', 'Zgodność Cloud / Entra ID', 'Główne ograniczenie'],
        rows: [
          ['WinRM odpytywanie DC', 'HTTPS (5986) / Kerberos', 'Nie (użyj TS Agent)', 'Tylko lokalne AD', 'Wymaga odczytu Security Log na każdym DC; ślepy na niedomenowe Wi-Fi'],
          ['NAC Syslog (ISE/ClearPass)', 'TLS/UDP Syslog', 'Nie', 'Działa przez 802.1X RADIUS', 'Wymaga precyzyjnych regex Parse Profiles; pomija urządzenia poza NAC'],
          ['GlobalProtect Agent', 'TLS VPN / Portal', 'Nie (jedna sesja OS)', 'Tak (SAML/Entra ID)', 'Obejmuje wyłącznie stacje z VPN / always-on'],
          ['Cloud Identity Engine (CIE)', 'Cloud TLS + Agent', 'Przez źródła mapowania', 'Natywne (Entra ID, Okta, Ping)', 'Wymaga identycznego formatu nazwy jak źródło mapowania IP'],
          ['Terminal Services Agent', 'Mapa portów TCP/5009', 'Tak (przydziela bloki portów)', 'Sesje AD/domenowe', 'Wymaga starannej rezerwacji bloków portów na obciążonych farmach Citrix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Polityki Security oparte na użytkownikach nagle blokują lub błędnie klasyfikują użytkowników po migracji Group Mapping z LDAP do Cloud Identity Engine (CIE).',
          causes: [
            'Mapowania IP-to-User zwracają `corp\\jdoe` (NetBIOS\\sAMAccountName), podczas gdy CIE Group Mapping rozwiązuje `jdoe@corp.com` (UPN), uniemożliwiając korelację ciągów użytkownik-grupa w dataplane.',
            'Wygasł certyfikat klienta CIE lub zawiodła synchronizacja regionalnego CIE.'
          ],
          resolution: [
            'Uruchom obok siebie `show user ip-user-mapping ip <client-ip>` i `show user group name <cie-group>`, aby porównać dokładny format nazwy użytkownika.',
            'Wyrównaj transformację atrybutów CIE / atrybut główny (`sAMAccountName` vs `UPN`) lub włącz normalizację nazw domenowych.'
          ]
        },
        {
          symptom: 'Traffic Logs przypisują ruch gościa lub drukarki do dyrektora, który opuścił budynek dwie godziny temu.',
          causes: [
            'Dryf nieaktualnego mapowania IP-to-User: DHCP ponownie przydzielił `10.10.35.88` nowemu urządzeniu bez zdarzenia wylogowania, a `User Identification Timeout` ustawiono zbyt wysoko (np. 1440 min).',
            'Sondowanie WMI lub logowanie w tle z serwera współdzielonego nadpisało mapowanie.'
          ],
          resolution: [
            'Obniż `User Identification Timeout` do 45–60 minut dla dynamicznych podsieci DHCP/Wi-Fi i pobieraj zdarzenia rozłączenia RADIUS Accounting Stop / ClearPass / ISE przez syslog.',
            'Wyklucz infrastrukturę DHCP, jump-hosty i VLAN-y serwerowe w `User-ID Include/Exclude Networks`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj odpytywanie dzienników bezpieczeństwa DC przez WinRM/WMI, nasłuchy Syslog User-ID, XML API oraz Cloud Identity Engine (CIE) pod kątem opóźnień, skalowalności, obsługi Entra ID i trybów awarii.',
          a: 'WinRM po HTTPS czysto odpytuje lokalne dzienniki Windows DC bez problemów starszego DCOM, lecz słabo skaluje się na dziesiątki oddziałów i nie widzi urządzeń wyłącznie chmurowych Entra ID. NAC Syslog (ISE/ClearPass) dostarcza subsekundowe aktualizacje 802.1X wraz ze zdarzeniami wylogowania, dopóki wyrażenia Parse Profiles są aktualne. XML API umożliwia szybkie wypychanie tożsamości z SOAR/IAM. Cloud Identity Engine (CIE) centralizuje synchronizację grup Entra ID, Okta i lokalnego AD między NGFW i Prisma Access bez mnożenia połączeń LDAP, wymagając jednak spójnego formatu nazw (`UPN` vs `DOMAIN\\user`).',
          difficulty: 'Senior'
        },
        {
          q: 'Czym Dynamic User Groups (DUGs) różnią się od statycznych mapowań grup LDAP/CIE oraz jak zautomatyzować tymczasową kwarantannę bez wyzwalania commita konfiguracji na Panorama/NGFW?',
          a: 'Statyczne grupy LDAP/CIE polegają na harmonogramach odpytywania katalogów i wymagają edycji/commita polityk przy przenoszeniu użytkowników między poziomami dostępu. Dynamic User Groups filtrują członkostwo dynamicznie za pomocą wyrażeń logicznych opartych na **tagach** użytkowników (np. `quarantine-critical`). Zewnętrzne narzędzia SOAR/SIEM lub wbudowane auto-tagowanie Log Forwarding rejestrują/wyrejestrowują tagi przez XML/REST API, aktualizując egzekwowanie w dataplane w ciągu sekund bez powolnego commita konfiguracji.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego powstaje dryf nieaktualnych IP-to-User w dynamicznych pulach Wi-Fi DHCP lub VDI i jak `User Identification Timeout`, rezygnacja z `WMI Probing` oraz topologia hub/spoke `User-ID Redistribution` mu zapobiegają?',
          a: 'Dryf nieaktualnych IP zachodzi, gdy DHCP dzierżawi adres nowemu hostowi zanim poprzednie mapowanie wygaśnie lub wyemituje zdarzenie wylogowania. Zapobiegają mu krótki `User Identification Timeout` (45–60 min), pobieranie wylogowań NAC/DHCP syslog oraz wyłączenie `WMI Probing` (wyzwalającego alerty EDR i nieskutecznego na hostach innych niż Windows). Wdrożenie centralnego węzła User-ID Redistribution eliminuje sprzeczne odpytywanie DC z oddziałów i wymusza jedną spójną pamięć mapowań w całej organizacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: konfiguracja Dynamic User Groups, granic Include/Exclude i bezcommitowego tagowania',
        objectives: [
          'Wymusić `User-ID Include/Exclude Networks` oraz potwierdzić wyłączenie `WMI Probing`.',
          'Skonfigurować regułę `DUG-SOC-QUARANTINE` i zweryfikować dynamiczny stan przez operacyjne CLI.'
        ],
        steps: [
          'Zapisz `baseline-userid.xml` na laboratoryjnej zaporze.',
          'Skonfiguruj `include-exclude-network` dopuszczając podsieci klienckie i wykluczając DMZ/serwery oraz ustaw `user-identification-timeout 45`.',
          'Utwórz `DUG-SOC-QUARANTINE` dopasowującą tag `quarantine-critical` i podepnij do najwyższej reguły blokującej.',
          'Zweryfikuj `show user dynamic-user-group all`, `show user ip-user-mapping all` oraz `show user cloud-identity-engine status`, po czym wróć czysto do `baseline-userid.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 6: pan-ssl-decryption-pki
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-ssl-decryption-pki',
    {
      title: 'SSL Forward Proxy проти Inbound Inspection: ECDSA/RSA, HTTP/2 Coalescing і матриця виключень',
      designBrief: 'Проєктуйте архітектури дешифрування TLS 1.3 та HTTP/2, зіставляючи Forward Proxy (перепідпис ECDSA/RSA) із обмеженнями обміну ключами SSL Inbound Inspection і точковими матрицями No-Decrypt.',
      overview: 'Дешифрування HTTPS необхідне для видимості App-ID, Threat Prevention, DLP і WildFire — але необережне впровадження ламає сучасні TLS 1.3/HTTP/2 застосунки, спричиняє збої mTLS або тихо знижує рівень безпеки. Окрім базової концепції Forward Trust/Untrust, старші інженери PAN-OS мають володіти продуктивністю перепідпису сертифікатів ECDSA проти RSA, розуміти, чому SSL Inbound Inspection не може пасивно інспектувати Perfect Forward Secrecy (ECDHE/TLS 1.3) без проксі-термінації чи винесення на ADC, знати ефект HTTP/2 connection coalescing між віртуальними хостами й вести дисципліновану матрицю виключень No-Decrypt.',
      keyConcepts: [
        {
          term: 'Обмін ключами SSL Forward Proxy і продуктивність ECDSA',
          detail: 'У режимі SSL Forward Proxy NGFW виступає активним TLS MitM, термінуючи два незалежні рукостискання TLS (клієнт <-> фаєрвол через Forward Trust Sub-CA; фаєрвол <-> сервер). Використання **ECDSA (P-256)** для Forward Trust Sub-CA замість RSA-2048/4096 різко знижує затримку та навантаження DP CPU на підпис сертифікатів при високому TLS CPS.'
        },
        {
          term: 'SSL Inbound Inspection та обмеження ECDHE / TLS 1.3',
          detail: 'SSL Inbound Inspection імпортує приватний ключ сервера DMZ на фаєрвол. Історично пасивна інспекція на базі ключа працювала лише зі статичним обміном RSA (`TLS_RSA_*`); у разі ефемерного Діффі — Геллмана (**ECDHE / TLS 1.3**) приватний ключ не шифрує сесійні ключі! PAN-OS обробляє ECDHE/TLS 1.3 Inbound Inspection через проксі-термінацію на підтримуваних апаратних/DP платформах АБО вимагає inline ADC/reverse-proxy (F5/NGINX) перед фаєрволом.'
        },
        {
          term: 'Пастка HTTP/2 (`ALPN h2`) Connection Coalescing',
          detail: 'Коли сертифікат сервера містить wildcard/SAN (`*.microsoft.com`), клієнти HTTP/2 повторно використовують один дешифрований сокет TLS 1.3 TCP для кількох доменів (`outlook.office.com` + `telemetry.microsoft.com`). Якщо правило `No-Decrypt` збігається лише з одним SNI, PAN-OS вимикає HTTP/2 ALPN або потребує зіставлення за URL-категорією, щоб запобігти обходу політики всередині об’єднаного потоку.'
        },
        {
          term: 'Пастка даунгрейду TLS 1.3 (`Strip ALPN` / `No-Decrypt` Fallback)',
          detail: 'Ніколи не обрізайте TLS 1.3 до TLS 1.2 глобально й не вмикайте `block-unsupported-cipher` наосліп без попереднього логування — сучасні SaaS-платформи все частіше вимагають TLS 1.3 + X25519/P-256 і скидають занижені рукостискання.'
        },
        {
          term: 'Корпоративна матриця виключень дешифрування',
          detail: 'Вибудовуйте політики Decryption суворо зверху вниз: (1) юридична/приватна `No-Decrypt` (`financial-services`, `health-and-medicine`, `government`); (2) вбудований EDL виключень Palo Alto + перевірені pinned-застосунки (`*.windowsupdate.com`, банківські/EDR/mTLS-домени); (3) пілотний/корпоративний `Decrypt` (`SSL Forward Proxy`); (4) вхідний DMZ `SSL Inbound Inspection` (або явний `No-Decrypt` при термінації на ADC).'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: підприємство впроваджує вихідний SSL Forward Proxy через `TRUST -> UNTRUST` для 4 000 корпоративних користувачів із TLS 1.3 та HTTP/2, одночасно захищаючи внутрішній вебпортал у DMZ (`203.0.113.50 -> 172.16.20.50`), де стандарти безпеки вимагають шифрування TLS 1.3 / ECDHE.',
        'Шляхи навігації в GUI: налаштовуйте Decryption Profiles (`SSL Forward Proxy`, `SSL Inbound Inspection`, `SSL Protocol Settings` min/max TLS 1.2–1.3, відстеження збоїв `No-Decrypt`) у `Objects > Decryption > Decryption Profile`. Створюйте впорядковані Decryption Policies у `Policies > Decryption`. Перевіряйте вбудовані виключення Palo Alto у `Device > Certificate Management > SSL Decryption Exclusion`.',
        'Пастка параметра — `Block Sessions with Unsupported Ciphers / Client Auth`: у `Decryption Profile > SSL Forward Proxy` увімкнення `Block sessions with client authentication` (mTLS) вбиває портали партнерів/SaaS, що запитують клієнтські смарт-картки чи API mTLS-сертифікати, якщо їхні FQDN не винесено вище у `No-Decrypt`! Перевірте `Monitor > Logs > Decryption` (`client-auth-req` / `cert-validation-failure`) перед жорстким блокуванням.',
        'Передумови та попередження про операційний ризик: (1) збережіть `pre-decrypt-matrix.xml` і переконайтеся, що корпоративний `FWD-TRUST-SUBCA` (бажано ECDSA P-256 або RSA-2048, підписаний внутрішнім PKI) доставлено на Windows, macOS, Linux та інструменти розробників (`NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, Firefox `enterprise_roots`) ДО ввімкнення Forward Proxy на пілотній групі; (2) ніколи не вмикайте Forward Proxy одразу на `source: any` для серверних чи IoT-підмереж — некеровані IoT-пристрої не мають довіри до внутрішнього CA.',
        'Детермінована процедура відкату (Rollback): (1) якщо під час розгортання ламається критичний SaaS-сервіс або mTLS, додайте ЛИШЕ його підтверджений SNI/Custom URL Category до верхнього правила `NO-DECRYPT-VERIFIED-PINNED`, а не вимикайте дешифрування глобально; (2) якщо виникає перевантаження DP CPU або масові збої рукостискань (`show running resource-monitor` DP CPU > 85%), вимкніть ЛИШЕ щойно розширене правило `DECRYPT-CORP-OUTBOUND` (`set rulebase decryption rules DECRYPT-CORP-OUTBOUND disabled yes`), виконайте `commit` та проаналізуйте `Monitor > Logs > Decryption`.'
      ],
      cliTitles: [
        'Упорядкована політика Decryption, профіль TLS 1.3 і матриця виключень',
        'Телеметрія пам’яті TLS Decryption, exclude-cache, шифрів та помилок у CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show system setting ssl-decrypt setting` повідомляє `Forward Proxy Ready: yes` із чинними сертифікатами `FWD-TRUST-SUBCA` та `FWD-UNTRUST-CA`. `show log decryption direction equal backward` реєструє TLS 1.3 Forward Proxy сесії (`decrypted: yes`) для пілотних хостів, тоді як `*.windowsupdate.com/` потрапляє в `NO-DECRYPT-PINNED` (`decrypted: no`). Збійні mTLS-ресурси чітко фіксуються в `exclude-cache` або логах дешифрування з `client-auth-req`.',
      comparisonTable: {
        title: 'Корпоративна матриця режимів SSL/TLS дешифрування та виключень',
        headers: ['Клас трафіку', 'Режим дешифрування', 'Модель ключів / довіри', 'Рекомендована дія політики'],
        rows: [
          ['Звичайний корпоративний Web/SaaS', 'SSL Forward Proxy', 'Корпоративний ECDSA Sub-CA (`Forward Trust`)', 'Decrypt (`TLS 1.2–1.3`, блокування невалідних зовнішніх сертифікатів)'],
          ['Банківська сфера / Медицина / Держсектор', 'Без дешифрування (приватність)', 'Без підміни сертифіката', 'Пріоритетний `No-Decrypt` за URL Category'],
          ['Pinned-додатки / mTLS', 'Без дешифрування (обмеження протоколу)', 'Перевірений Custom URL-список SNI/FQDN', 'Точковий `No-Decrypt` + підтвердження в Decryption Log'],
          ['Публічні сервери DMZ (VIP)', 'SSL Inbound Inspection (або ADC)', 'Leaf-сертифікат сервера + приватний ключ на NGFW', 'Decrypt на підтримуваних шифрах NGFW або термінація на ADC + L7-інспекція']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі macOS/Windows без проблем відкривають сайти в браузері, але розробницькі CLI-інструменти `git`, `python pip` або Node.js падають із `CERTIFICATE_VERIFY_FAILED`.',
          causes: [
            'Середовища розробки несуть власне вбудоване сховище CA Mozilla (`certifi`, OpenSSL, вбудовані CA Node) й ігнорують системне сховище Windows/macOS із `FWD-TRUST-SUBCA`.',
            'Репозиторії пакетів (`pypi.org`, `github.com`) проходять крізь правило `DECRYPT-CORP-PILOT`.'
          ],
          resolution: [
            'Розповсюдьте PEM-пакет корпоративного Root CA на робочі станції розробників через MDM/GPO-змінні середовища (`SSL_CERT_FILE`, `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`, `git config http.sslCAInfo`).',
            'Залишайте `github.com` / `pypi.org` у дешифруванні замість додавання до `No-Decrypt`, щоб WildFire/AV перевіряли завантажені пакети.'
          ]
        },
        {
          symptom: 'Щойно опублікований сервер у DMZ з примусовим TLS 1.3 ECDHE не дешифрується в режимі `SSL Inbound Inspection` або скидає клієнтські рукостискання.',
          causes: [
            'Сам імпорт ключа в Inbound Inspection не може пасивно розшифрувати ефемерні рукостискання ECDHE/TLS 1.3, якщо фаєрвол не виступає активним проксі з підтримуваними шифрами або платформою.',
            'Імпортований ланцюжок сертифікатів сервера пропустив проміжний CA або не збігся з активною ключовою парою сервера.'
          ],
          resolution: [
            'Перевірте повний ланцюжок (`Leaf + Intermediate`) у `Device > Certificate Management > Certificates` та вивчіть `show log decryption`.',
            'Використайте підтримувані параметри Inbound Inspection у PAN-OS 11.x або термінуйте TLS 1.3 ECDHE на DMZ ADC/балансувальнику (`F5`/`NGINX`), подаючи розшифрований/перешифрований потік крізь зони фаєрволу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте узгодження шифрів TLS 1.2 RSA проти ECDHE/ECDSA у SSL Forward Proxy та SSL Inbound Inspection — чому SSL Inbound Inspection дає збій, коли внутрішній вебсервер примусово використовує TLS 1.3 або ECDHE без проксі-підтримки?',
          a: 'У **SSL Forward Proxy** NGFW активно термінує дві окремі TLS-сесії, тому повністю підтримує TLS 1.3 та ECDHE як із клієнтом, так і з сервером — а перепідпис тимчасових сертифікатів через **ECDSA** Sub-CA значно знижує навантаження DP CPU порівняно з RSA. У **SSL Inbound Inspection**, якщо NGFW намагається виконувати пасивну інспекцію лише за імпортованим приватним ключем сервера, Perfect Forward Secrecy (ECDHE й увесь TLS 1.3) генерує ефемерні сесійні ключі Діффі — Геллмана, які статичний RSA-ключ не розшифрує, якщо тільки фаєрвол не проксує TLS активно або TLS не термінується на ADC/reverse-proxy перед фаєрволом.',
          difficulty: 'Principal'
        },
        {
          q: 'Як мультиплексування HTTP/2 (`ALPN h2`) взаємодіє з PAN-OS SSL Forward Proxy та URL Filtering, коли кілька віртуальних імен хостів ділять одне об’єднане з’єднання TLS?',
          a: 'HTTP/2 дозволяє браузерам об’єднувати запити до кількох субдоменів, покритих одним SAN/wildcard-сертифікатом, в єдиний довгоживучий сокет TCP/TLS. Коли SSL Forward Proxy дешифрує цей сокет, PAN-OS інспектує заголовки HTTP/2 `:authority` усередині потоку, щоб URL Filtering та App-ID оцінювали кожен віртуальний запит окремо; однак неможливо вибірково перевести вторинний домен у `No-Decrypt` посеред уже дешифрованого сокета без розриву coalescing (розділення правил Decryption або вимкнення коалесценції через окремі профілі/FQDN усуває конфлікт).',
          difficulty: 'Principal'
        },
        {
          q: 'Побудуйте обґрунтовану корпоративну матрицю виключень дешифрування, що балансує вимоги приватності/комплаєнсу (`financial-services`, `health-and-medicine`), certificate pinning і видимість загроз Zero Trust.',
          a: 'Розмістіть юридичні/комплаєнсні категорії `No-Decrypt` (`financial-services`, `health-and-medicine`, `government`) на самому верху `Policies > Decryption`, далі — вбудований Palo Alto SSL Decryption Exclusion EDL і строго ревізовану Custom URL Category виключно для перевірених pinned/mTLS доменів (підтверджених через `Monitor > Logs > Decryption` / `exclude-cache`, без цілих підмереж). Усе нижче йде у SSL Forward Proxy з примусовим TLS 1.2–1.3, блокуванням протермінованих/недовірених зовнішніх сертифікатів та активним URL/Threat/WildFire — зберігаючи приватність і закриваючи >85% сліпих зон шифрованих загроз.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: побудова впорядкованої матриці TLS 1.3 Decryption і аналіз телеметрії виключень',
        objectives: [
          'Налаштувати Decryption Profile TLS 1.2–1.3 і впорядкований стек політик `No-Decrypt` -> `Decrypt`.',
          'Використати `show system setting ssl-decrypt exclude-cache` і `show log decryption` для ізоляції проблемних SNI без глобального вимкнення дешифрування.'
        ],
        steps: [
          'Збережіть `baseline-decrypt.xml` на ізольованому лабораторному фаєрволі з `FWD-TRUST-SUBCA` (ECDSA або RSA) та самопідписаним `FWD-UNTRUST-CA`.',
          'Налаштуйте `DEC-CORP-TLS13` і впорядковані політики Decryption (`NO-DECRYPT-REGULATED` -> `NO-DECRYPT-PINNED` -> `DECRYPT-CORP-PILOT`).',
          'Виконайте `show system setting ssl-decrypt setting`, `debug dataplane show ssl-decrypt memory` і `show counter global filter delta yes category proxy`.',
          'Чисто поверніться до `baseline-decrypt.xml` та перевірте порожній `show config diff`.'
        ]
      }
    },
    {
      title: 'SSL Forward Proxy vs Inbound Inspection: ECDSA/RSA, HTTP/2 Coalescing i macierz wykluczeń',
      designBrief: 'Projektuj architektury deszyfrowania TLS 1.3 oraz HTTP/2 porównując Forward Proxy (podpisywanie ECDSA/RSA) z ograniczeniami wymiany kluczy SSL Inbound Inspection oraz precyzyjnymi macierzami No-Decrypt.',
      overview: 'Deszyfrowanie HTTPS jest niezbędne dla widoczności App-ID, Threat Prevention, DLP i WildFire — ale nieostrożne wdrożenia psują nowoczesne aplikacje TLS 1.3/HTTP/2, wywołują awarie mTLS albo po cichu obniżają poziom bezpieczeństwa. Poza podstawami Forward Trust/Untrust starsi inżynierowie PAN-OS muszą opanować wydajność podpisywania certyfikatów ECDSA vs RSA, zrozumieć, dlaczego SSL Inbound Inspection nie potrafi pasywnie inspektować Perfect Forward Secrecy (ECDHE/TLS 1.3) bez terminacji proxy lub odciążenia na ADC, znać wpływ HTTP/2 connection coalescing między domenami i utrzymywać rygorystyczną macierz wykluczeń No-Decrypt.',
      keyConcepts: [
        {
          term: 'Wymiana kluczy SSL Forward Proxy i wydajność ECDSA',
          detail: 'W trybie SSL Forward Proxy NGFW działa jako aktywny TLS MitM, zakańczając dwa niezależne uzgadniania TLS (klient <-> zapora przy użyciu Forward Trust Sub-CA; zapora <-> serwer źródłowy). Użycie **ECDSA (P-256)** dla Forward Trust Sub-CA zamiast RSA-2048/4096 radykalnie obniża opóźnienia i obciążenie DP CPU przy podpisywaniu certyfikatów podczas wysokiego TLS CPS.'
        },
        {
          term: 'SSL Inbound Inspection i ograniczenia ECDHE / TLS 1.3',
          detail: 'SSL Inbound Inspection importuje klucz prywatny serwera DMZ na zaporę. Historycznie pasywna inspekcja oparta na kluczu działała tylko ze statyczną wymianą kluczy RSA (`TLS_RSA_*`); przy efemerycznym Diffie-Hellmanie (**ECDHE / TLS 1.3**) klucz prywatny nie szyfruje kluczy sesyjnych! PAN-OS obsługuje ECDHE/TLS 1.3 Inbound Inspection przez terminację proxy na wspieranych platformach sprzętowych/DP ALBO wymaga inline ADC/reverse-proxy (F5/NGINX) przed zaporą.'
        },
        {
          term: 'Pułapka HTTP/2 (`ALPN h2`) Connection Coalescing',
          detail: 'Gdy certyfikat serwera zawiera wildcard/SAN (`*.microsoft.com`), klienci HTTP/2 ponownie wykorzystują jedno odszyfrowane gniazdo TLS 1.3 TCP dla wielu domen (`outlook.office.com` + `telemetry.microsoft.com`). Jeśli reguła `No-Decrypt` pasuje tylko do jednego SNI, PAN-OS wyłącza HTTP/2 ALPN lub wymaga dopasowania po kategorii URL, aby zapobiec ominięciu polityki w połączonym strumieniu.'
        },
        {
          term: 'Pułapka obniżenia TLS 1.3 (`Strip ALPN` / `No-Decrypt` Fallback)',
          detail: 'Nigdy nie przycinaj TLS 1.3 do TLS 1.2 globalnie i nie włączaj `block-unsupported-cipher` na ślepo bez wcześniejszego logowania — nowoczesne platformy SaaS coraz częściej wymagają TLS 1.3 + X25519/P-256 i zrywają obniżone uzgadniania.'
        },
        {
          term: 'Korporacyjna macierz wykluczeń deszyfrowania',
          detail: 'Układaj reguły Decryption ściśle od góry do dołu: (1) zgodność prawna/prywatność `No-Decrypt` (`financial-services`, `health-and-medicine`, `government`); (2) predefiniowana lista wykluczeń EDL Palo Alto + zweryfikowane aplikacje z pinningiem (`*.windowsupdate.com`, bankowość/EDR/mTLS); (3) pilotażowe/korporacyjne `Decrypt` (`SSL Forward Proxy`); (4) przychodzące DMZ `SSL Inbound Inspection` (lub jawne `No-Decrypt` przy odciążeniu na ADC).'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: przedsiębiorstwo wymusza wychodzący SSL Forward Proxy przez `TRUST -> UNTRUST` dla 4 000 użytkowników z TLS 1.3 i HTTP/2, chroniąc jednocześnie wewnętrzny portal WWW w DMZ (`203.0.113.50 -> 172.16.20.50`), gdzie normy bezpieczeństwa wymuszają szyfry TLS 1.3 / ECDHE.',
        'Ścieżki nawigacji w GUI: konfiguruj Decryption Profiles (`SSL Forward Proxy`, `SSL Inbound Inspection`, `SSL Protocol Settings` min/max TLS 1.2–1.3, śledzenie błędów `No-Decrypt`) w `Objects > Decryption > Decryption Profile`. Twórz uporządkowane Decryption Policies w `Policies > Decryption`. Przeglądaj wbudowane wykluczenia Palo Alto w `Device > Certificate Management > SSL Decryption Exclusion`.',
        'Pułapka parametru — `Block Sessions with Unsupported Ciphers / Client Auth`: w `Decryption Profile > SSL Forward Proxy` włączenie `Block sessions with client authentication` (mTLS) zabija portale partnerów/SaaS żądające kart inteligentnych klienta lub certyfikatów API mTLS, jeśli ich FQDN nie znajdują się wyżej w regule `No-Decrypt`! Przejrzyj `Monitor > Logs > Decryption` (`client-auth-req` / `cert-validation-failure`) przed twardym blokowaniem.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zapisz `pre-decrypt-matrix.xml` i potwierdź wdrożenie firmowego `FWD-TRUST-SUBCA` (najlepiej ECDSA P-256 lub RSA-2048 podpisanego przez wewnętrzne PKI) na Windows, macOS, Linux oraz w magazynach narzędzi deweloperskich (`NODE_EXTRA_CA_CERTS`, `SSL_CERT_FILE`, Firefox `enterprise_roots`) PRZED włączeniem Forward Proxy dla użytkowników pilotażowych; (2) nigdy nie włączaj Forward Proxy od razu na `source: any` obejmującym serwery/IoT — niezarządzane urządzenia IoT nie ufają wewnętrznemu CA.',
        'Deterministyczna procedura rollbacku: (1) jeśli podczas wdrożenia przestaje działać krytyczny SaaS lub mTLS, dodaj WYŁĄCZNIE jego zweryfikowany SNI/Custom URL Category do górnej reguły `NO-DECRYPT-VERIFIED-PINNED` zamiast wyłączać deszyfrowanie globalnie; (2) jeśli nastąpi globalny skok DP CPU lub masowe błędy uzgadniania (`show running resource-monitor` DP CPU > 85%), wyłącz TYLKO nowo rozszerzoną regułę `DECRYPT-CORP-OUTBOUND` (`set rulebase decryption rules DECRYPT-CORP-OUTBOUND disabled yes`), zatwierdź `commit` i przeanalizuj `Monitor > Logs > Decryption`.'
      ],
      cliTitles: [
        'Uporządkowana polityka Decryption, profil TLS 1.3 i macierz wykluczeń',
        'Telemetria pamięci TLS Decryption, exclude-cache, szyfrów oraz błędów w CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show system setting ssl-decrypt setting` zgłasza `Forward Proxy Ready: yes` z ważnymi certyfikatami `FWD-TRUST-SUBCA` i `FWD-UNTRUST-CA`. `show log decryption direction equal backward` rejestruje sesje TLS 1.3 Forward Proxy (`decrypted: yes`) dla hostów pilotażowych, podczas gdy `*.windowsupdate.com/` trafia w `NO-DECRYPT-PINNED` (`decrypted: no`). Nieudane końcówki mTLS pojawiają się wyraźnie w `exclude-cache` lub logach deszyfrowania z `client-auth-req`.',
      comparisonTable: {
        title: 'Korporacyjna macierz trybów deszyfrowania SSL/TLS i wykluczeń',
        headers: ['Klasa ruchu', 'Tryb deszyfrowania', 'Model kluczy / zaufania', 'Zalecana akcja polityki'],
        rows: [
          ['Zwykły ruch korporacyjny Web/SaaS', 'SSL Forward Proxy', 'Firmowe ECDSA Sub-CA (`Forward Trust`)', 'Decrypt (`TLS 1.2–1.3`, blokowanie nieważnych/niezaufanych certyfikatów)'],
          ['Bankowość / Medycyna / Rząd', 'Brak (zgodność i prywatność)', 'Bez podstawiania certyfikatów', 'Najwyższy priorytet `No-Decrypt` po URL Category'],
          ['Aplikacje z pinningiem / mTLS', 'Brak (ograniczenie protokołu)', 'Zweryfikowana lista Custom URL SNI/FQDN', 'Chirurgiczne `No-Decrypt` + weryfikacja w Decryption Log'],
          ['Publiczne serwery DMZ (VIP)', 'SSL Inbound Inspection (lub ADC)', 'Certyfikat Leaf serwera + klucz prywatny na NGFW', 'Decrypt na wspieranych szyfrach NGFW lub terminacja na ADC + inspekcja L7']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy macOS/Windows bez problemu otwierają strony w przeglądarce, lecz narzędzia deweloperskie CLI (`git`, `python pip`, Node.js) zgłaszają `CERTIFICATE_VERIFY_FAILED`.',
          causes: [
            'Środowiska uruchomieniowe CLI posiadają własne wbudowane magazyny CA Mozilli (`certifi`, OpenSSL, wbudowane CA Node) i ignorują magazyn systemowy Windows/macOS z `FWD-TRUST-SUBCA`.',
            'Rejestry pakietów (`pypi.org`, `github.com`) są deszyfrowane przez `DECRYPT-CORP-PILOT`.'
          ],
          resolution: [
            'Wdróż plik PEM firmowego Root CA na stacje deweloperów przez zmienne środowiskowe MDM/GPO (`SSL_CERT_FILE`, `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`, `git config http.sslCAInfo`).',
            'Pozostaw `github.com` / `pypi.org` w deszyfrowaniu zamiast wyłączać w `No-Decrypt`, aby WildFire/AV nadal skanowały pobierane pakiety.'
          ]
        },
        {
          symptom: 'Nowo opublikowany serwer w DMZ wymuszający TLS 1.3 ECDHE nie daje się odszyfrować w `SSL Inbound Inspection` lub zrywa uzgadnianie z klientami.',
          causes: [
            'Sam import klucza w Inbound Inspection nie potrafi pasywnie odszyfrować efemerycznych uzgodnień ECDHE/TLS 1.3, chyba że zapora działa jako aktywne proxy na wspieranej platformie/szyfrach.',
            'Zaimportowany łańcuch certyfikatu serwera na zaporze pominął pośrednie CA lub nie odpowiada aktywnej parze kluczy serwera.'
          ],
          resolution: [
            'Zweryfikuj pełny łańcuch (`Leaf + Intermediate`) w `Device > Certificate Management > Certificates` oraz sprawdź `show log decryption`.',
            'Zastosuj wspierane ustawienia Inbound Inspection w PAN-OS 11.x lub terminuj TLS 1.3 ECDHE na ADC/load-balancerze w DMZ (`F5`/`NGINX`) podającym odszyfrowany/ponownie zaszyfrowany ruch przez zaporę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj negocjację szyfrów TLS 1.2 RSA vs ECDHE/ECDSA w SSL Forward Proxy i SSL Inbound Inspection — dlaczego SSL Inbound Inspection zawodzi, gdy serwer wewnętrzny wymusza TLS 1.3 lub ECDHE bez wsparcia proxy?',
          a: 'W **SSL Forward Proxy** NGFW aktywnie zakańcza dwie odrębne sesje TLS, więc w pełni obsługuje TLS 1.3 i ECDHE z klientem oraz serwerem docelowym — a podpisywanie certyfikatów przy użyciu **ECDSA** Sub-CA drastycznie redukuje narzut DP CPU względem RSA. W **SSL Inbound Inspection**, jeśli NGFW próbuje pasywnej inspekcji wyłącznie za pomocą zaimportowanego klucza prywatnego serwera, Perfect Forward Secrecy (ECDHE oraz cały TLS 1.3) generuje efemeryczne klucze sesyjne Diffiego-Hellmana, których statyczny klucz RSA nie odszyfruje, chyba że zapora aktywnie pośredniczy w TLS lub TLS kończy się na ADC/reverse-proxy przed zaporą.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak multipleksowanie HTTP/2 (`ALPN h2`) oddziałuje z PAN-OS SSL Forward Proxy i URL Filtering, gdy wiele wirtualnych nazw hostów dzieli jedno połączone gniazdo TLS?',
          a: 'HTTP/2 pozwala przeglądarkom współdzielić jedno długowieczne gniazdo TCP/TLS dla wielu subdomen objętych tym samym certyfikatem SAN/wildcard. Gdy SSL Forward Proxy odszyfruje to gniazdo, PAN-OS inspektuje nagłówki HTTP/2 `:authority` w strumieniu, aby URL Filtering i App-ID oceniały każde żądanie osobno; nie można jednak wybiórczo przełączyć drugiej domeny w `No-Decrypt` w trakcie już odszyfrowanego gniazda bez rozbicia coalescingu (osobne reguły Decryption lub wyłączenie współdzielenia połączeń przez rozdzielone profile/FQDN rozwiązuje problem).',
          difficulty: 'Principal'
        },
        {
          q: 'Zbuduj spójną korporacyjną macierz wykluczeń deszyfrowania równoważącą wymogi prywatności/zgodności (`financial-services`, `health-and-medicine`), certificate pinning i widoczność zagrożeń Zero Trust.',
          a: 'Umieść kategorie prawne/zgodności `No-Decrypt` (`financial-services`, `health-and-medicine`, `government`) na samej górze `Policies > Decryption`, a zaraz pod nimi wbudowaną listę wykluczeń Palo Alto SSL Decryption Exclusion EDL oraz ściśle audytowaną Custom URL Category zawierającą wyłącznie zweryfikowane domeny pinned/mTLS (potwierdzone w `Monitor > Logs > Decryption` / `exclude-cache`, nigdy całe podsieci). Wszystko poniżej trafia do SSL Forward Proxy z wymuszonym TLS 1.2–1.3, blokadą wygasłych/niezaufanych certyfikatów i aktywnym URL/Threat/WildFire — zachowując prywatność i zamykając >85% martwych pól szyfrowanych zagrożeń.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: budowa uporządkowanej macierzy TLS 1.3 Decryption i analiza telemetrii wykluczeń',
        objectives: [
          'Skonfigurować Decryption Profile TLS 1.2–1.3 oraz uporządkowany stos reguł `No-Decrypt` -> `Decrypt`.',
          'Wykorzystać `show system setting ssl-decrypt exclude-cache` i `show log decryption` do izolowania problematycznych SNI bez globalnego wyłączania deszyfrowania.'
        ],
        steps: [
          'Zapisz `baseline-decrypt.xml` na odizolowanej zaporze laboratoryjnej z `FWD-TRUST-SUBCA` (ECDSA lub RSA) i samopodpisanym `FWD-UNTRUST-CA`.',
          'Skonfiguruj `DEC-CORP-TLS13` i uporządkowane reguły Decryption (`NO-DECRYPT-REGULATED` -> `NO-DECRYPT-PINNED` -> `DECRYPT-CORP-PILOT`).',
          'Uruchom `show system setting ssl-decrypt setting`, `debug dataplane show ssl-decrypt memory` i `show counter global filter delta yes category proxy`.',
          'Wróć czysto do `baseline-decrypt.xml` i sprawdź puste `show config diff`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 7: pan-cert-management-ocsp-crl
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-cert-management-ocsp-crl',
    {
      title: 'Життєвий цикл сертифікатів: ієрархія Sub-CA, розповсюдження з Panorama, таймаути CRL/OCSP і пастки обходу',
      designBrief: 'Проєктуйте безпечні корпоративні ієрархії Sub-CA на NGFW, автоматизуйте розповсюдження сертифікатів із Panorama та запобігайте жорстким збоям через таймаути CRL/OCSP і маршрути MGT Service Routes.',
      overview: 'Сертифікатні збої в інфраструктурі Palo Alto рідко трапляються лише через закінчення строку дії серверного сертифіката — вони виникають, коли точки розповсюдження CRL чи OCSP-респондери стають недоступними через інтерфейс Management, коли на нестабільному респондері ввімкнено `Block session if status unknown`, або коли інженери змінюють сертифікат GlobalProtect/Panorama без підготовки подвійного профілю. Опанування меж довіри PKI Sub-CA, розгортання сертифікатів із Panorama та механіки таймаутів CRL/OCSP запобігає катастрофічним відмовам VPN та TLS.',
      keyConcepts: [
        {
          term: 'Внутрішня ієрархія Sub-CA (Root -> Issuing CA -> Firewall Sub-CA)',
          detail: 'Ніколи не імпортуйте приватний ключ корпоративного Offline Root CA на периметральні фаєрволи. Випустіть проміжний Subordinate CA (`FWD-TRUST-SUBCA`, `Basic Constraints: CA=TRUE`, pathlen=0) із внутрішнього Enterprise PKI (ADCS/Vault/EJBCA) для SSL Forward Proxy, а для GlobalProtect Portal/Gateway, Web UI та IPsec IKEv2 випускайте окремі Leaf-сертифікати.'
        },
        {
          term: 'Розповсюдження сертифікатів із Panorama на NGFW',
          detail: 'Panorama розсилає ланцюжки довіри CA через Template Stacks (`Device > Certificate Management > Certificates`) або видає індивідуальні сертифікати пристроїв через SCEP/EST/Panorama Certificate Management (`Panorama > Managed Devices > Device Certificates`), контролюючи паритет Master Key при передаванні приватних ключів.'
        },
        {
          term: 'Certificate Profile: механіка перевірки CRL проти OCSP',
          detail: '`Certificate Profile` (`Device > Certificate Management > Certificate Profile`) визначає довірені CA і спосіб перевірки відкликання через **OCSP** (HTTP/TCP/80 запит статусу в реальному часі для кожного сертифіката) або **CRL** (періодичне завантаження підписаних списків відкликання). PAN-OS локально кешує відповіді OCSP/CRL для зменшення затримок.'
        },
        {
          term: 'Таймаут CRL/OCSP і пастки Fail-Open проти Fail-Closed',
          detail: 'За замовчуванням `Block session if certificate status cannot be determined` (жорсткий/fail-closed) вимкнено (або вмикається вибірково для особливо захищених VPN). Якщо прапорець встановлено (`block-unknown-cert yes`), БУДЬ-ЯКА втрата зв’язку з OCSP-респондером чи HTTP-адресою CRL миттєво блокує ВСІХ користувачів GlobalProtect або ламає вихідне TLS-дешифрування!'
        },
        {
          term: 'Пастка Service Route для OCSP / CRL / SCEP',
          detail: 'Запити OCSP/CRL виходять із Management Plane (через інтерфейс `MGT` за замовчуванням). Якщо внутрішні PKI-сервери CRL/OCSP доступні лише через внутрішній dataplane-інтерфейс `TRUST` або тунель IPsec, відсутність **Service Route** (`Device > Setup > Services > Service Route Configuration > CRL Status / OCSP`) спричиняє мовчазні таймаути перевірки відкликання!'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: двомайданчикове підприємство використовує машинну сертифікатну автентифікацію GlobalProtect + SSL Forward Proxy на 12 NGFW під керуванням Panorama. Внутрішній ADCS розміщує OCSP (`http://ocsp.corp.internal/ocsp`) та CRL (`http://pki.corp.internal/crl/issuing.crl`) у зоні `CORP-PKI`, доступній ЛИШЕ через `ethernet1/1` (`TRUST`), тоді як `MGT` перебуває в ізольованому out-of-band VLAN без маршруту до `CORP-PKI`.',
        'Шляхи навігації в GUI: керуйте CA, CSR, OCSP Responders і Certificate Profiles у `Device > Certificate Management` (або `Panorama > Templates > Device > Certificate Management`). Налаштовуйте Service Routes для `CRL Status` та `OCSP` у `Device > Setup > Services > Service Route Configuration > Customize`.',
        'Пастка параметра — `Block Session on Timeout` + `OCSP Timeout (за замовчуванням 5s)`: увімкнення `Block sessions if certificate status is unknown` без дубльованих OCSP-респондерів І явних Service Routes перетворює звичайне перезавантаження PKI-сервера чи маршрутну помилку MGT на загальнокорпоративний збій GlobalProtect та HTTPS. Водночас повне вимкнення OCSP/CRL дозволяє викраденим чи відкликаним сертифікатам ноутбуків продовжувати вхід до природного закінчення строку.',
        'Передумови та попередження про операційний ризик: (1) завжди перевіряйте годинник/NTP (`show ntp`) і HTTP-доступність URL OCSP/CRL саме з цільового вихідного інтерфейсу (`ping source <IP> ...` / `show certificate`) ДО ввімкнення `block-unknown-cert` чи переведення GlobalProtect на новий Certificate Profile; (2) ніколи не перезаписуйте активний leaf-сертифікат GlobalProtect Portal/Gateway/IPsec «наживо» неперевіреним — створіть нову назву сертифіката та перемкніть посилання чисто.',
        'Детермінована процедура відкату (Rollback): (1) якщо сувора перевірка OCSP/CRL блокує валідні з’єднання GlobalProtect або SSL Proxy, негайно зніміть `Block session if status cannot be determined` (`set shared certificate-profile <PROFILE> block-unknown-cert no`) і виконайте `commit`, залишивши CRL/OCSP логування для діагностики респондера; (2) якщо заміна leaf-сертифіката зламала GP/TLS, поверніть `SSL/TLS Service Profile` на збережений попередній валідний сертифікат і зробіть `commit`.'
      ],
      cliTitles: [
        'OCSP Responder, безпечний Certificate Profile і Service Route для CRL/OCSP',
        'Перевірка ланцюжка сертифікатів, кешу OCSP/CRL, Service Route і системних логів'
      ],
      expected: 'Simulated evidence (offline lab model): `show certificate` виводить `CORP-ROOT-CA` (`CA: yes`), `CORP-ISSUING-CA` (`CA: yes`) та `FWD-TRUST-SUBCA` (`valid`, ключ ECDSA/RSA цілий) без протермінованих дат. `show system setting service-route` підтверджує вихід `crl-status` та `ocsp` через `ethernet1/1` (`10.10.1.2`). `show log system subtype equal cert direction equal backward` показує чисті відповіді OCSP (`GOOD`) без таймаутів.',
      comparisonTable: {
        title: 'Порівняння механізмів відкликання сертифікатів і довіри в PAN-OS',
        headers: ['Механізм', 'Затримка та мережева поведінка', 'Автономна стійкість', 'Головний операційний ризик'],
        rows: [
          ['OCSP (`use-ocsp yes`)', 'HTTP-перевірка в реальному часі для некешованих серійників', 'Лише короткий TTL кешу', 'Збій, якщо URL OCSP недоступний при `block-unknown-cert = yes`'],
          ['CRL (`use-crl yes`)', 'Пакетне завантаження списку (дійсний години/дні)', 'Переживає короткі збої PKI до закінчення `Next Update`', 'Великі корпоративні CRL (10+ МБ) сповільнюють початкове завантаження через MGT'],
          ['OCSP + CRL Fallback', 'Основний OCSP; перехід на CRL при недоступності OCSP', 'Висока (подвійне джерело відкликання)', 'Обидва падають, якщо `Service Route` веде крізь ізольований MGT VLAN'],
          ['Самопідписаний / без відкликання', 'Нуль зовнішніх запитів', '100% локально', 'Скомпрометований ноутбук чи сертифікат не можна відкликати до закінчення терміну']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі GlobalProtect із машинними сертифікатами отримують відмову входу одразу після ввімкнення `use-ocsp yes` + `block-unknown-cert yes`, а `authd.log` пише `OCSP response timeout`.',
          causes: [
            'Фаєрвол за замовчуванням надсилає HTTP-запити OCSP через порт `MGT`, який не має маршруту до внутрішнього ADCS OCSP-респондера в зоні `TRUST`.',
            'DNS на MGT не зміг розв’язати `ocsp.corp.internal` або розбіжність NTP-часу на фаєрволі порушила вікно `thisUpdate/nextUpdate` OCSP.'
          ],
          resolution: [
            'Налаштуйте власні `Service Routes` для `ocsp` та `crl-status`, прив’язавши їх до dataplane-інтерфейсу (`ethernet1/1`), що досягає внутрішнього PKI, та перевірте `ping source 10.10.1.2 host ocsp.corp.internal`.',
            'Тимчасово встановіть `block-unknown-cert no`, поки подвійні OCSP-респондери та Service Routes не пройдуть тестування, й перевірте синхронізацію `show ntp`.'
          ]
        },
        {
          symptom: 'Браузери клієнтів видають `NET::ERR_CERT_AUTHORITY_INVALID` після того, як Panorama розіслала новий `FWD-TRUST-SUBCA` на філіальні фаєрволи.',
          causes: [
            'Шаблон Panorama експортував/розіслав лише leaf/sub-CA без батьківського проміжного/кореневого ланцюжка, або кінцеві пристрої довіряють лише старому Issuing CA.',
            'Розбіжність Master Key між Panorama і цільовим фаєрволом пошкодила розісланий приватний ключ (`cannot decrypt private key`).'
          ],
          resolution: [
            'Перевірте `show certificate` на філіальному фаєрволі на повноту ланцюжка (`Issuer` -> `Root`) і перегляньте `show log system` щодо помилок розшифрування Master Key.',
            'Спершу розгорніть повний ланцюжок Issuing CA на пристрої через MDM/GPO та узгодьте Master Key перед розсилкою шифрованих сертифікатів із Panorama.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому корпоративний NGFW має розгортати Intermediate Subordinate CA, виданий внутрішнім PKI, а не самопідписаний CA на фаєрволі й не приватний ключ Root CA на периметральних NGFW?',
          a: 'Самопідписання Forward Trust CA на кожному фаєрволі змушує IT розгортати та супроводжувати десятки окремих CA-сертифікатів на пристроях і ламає безшовне перемикання між майданчиками. Імпорт приватного ключа Enterprise Root CA на периметральні NGFW руйнує межу безпеки PKI — компрометація одного фаєрволу дозволить зловмиснику випускати довірені сертифікати для всього домену. Випуск окремого Subordinate CA (`CA=TRUE, pathlen=0`) зберігає Root CA офлайн, спирається на наявну довіру клієнтів до Root і дозволяє швидко відкликати один скомпрометований Sub-CA без перебудови всього PKI.',
          difficulty: 'Senior'
        },
        {
          q: 'Як PAN-OS обробляє таймаути перевірки відкликання OCSP проти CRL і чому недоступний внутрішній OCSP-респондер за ізольованим інтерфейсом MGT здатен зупинити GlobalProtect або SSL Forward Proxy під час збою?',
          a: 'За замовчуванням PAN-OS спрямовує запити OCSP/CRL через інтерфейс **Management (`MGT`)** (`Service Route`). Якщо внутрішні PKI-сервери розташовані в зоні `TRUST` dataplane і недоступні з out-of-band `MGT`, кожна перевірка OCSP/CRL вичерпує таймаут (типово 5 с). Якщо у Certificate Profile увімкнено `Block session if status unknown` (`block-unknown-cert`), PAN-OS переходить у fail-closed — миттєво блокуючи всіх клієнтів GlobalProtect чи TLS Forward Proxy. Переведення Service Routes `ocsp` і `crl-status` на dataplane-інтерфейс (плюс CRL-резервування й дубльований OCSP) усуває цю пастку.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте робочі процеси розгортання сертифікатів у Panorama і поясніть, що відбувається з активними сесіями GlobalProtect чи IPsec під час ротації leaf-сертифіката Gateway без підготовки подвійного профілю.',
          a: 'Panorama може розповсюджувати спільні списки довіри CA через Template Stacks (`Certificate Management`) або видавати індивідуальні сертифікати фаєрволам через SCEP/EST/Panorama Device Certificates (вимагаючи паритету Master Key у разі передавання приватних ключів). Перезапис чи видалення активного сертифіката Gateway `SSL/TLS Service Profile` «наживо» спричиняє миттєві помилки TLS-рукостискання для перепідключень і ламає довіру SAML/порталу, якщо IdP або клієнти кешують старий сертифікат. Підготовка нового сертифіката під свіжим `SSL/TLS Service Profile` (або утримання подвійної довіри CA в `Certificate Profile` на час ротації клієнтських сертифікатів) гарантує безшовне перемикання й миттєвий відкат.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: налаштування ланцюжка Sub-CA, профілю OCSP/CRL та перевірка Service Route',
        objectives: [
          'Перевірити переспрямування Service Route для OCSP/CRL з ізольованого інтерфейсу MGT.',
          'Оцінити безпечні прапорці fail-open проти суворого відкликання у `Certificate Profile`.'
        ],
        steps: [
          'Збережіть `baseline-pki.xml` на лабораторному фаєрволі PAN-OS.',
          'Перевірте `show certificate` та `show ntp` для фіксації базового ланцюжка й точності годинника.',
          'Налаштуйте `OCSP-CORP-PKI`, `CERTPROF-GP-MACHINE` (`use-ocsp yes`, `use-crl yes`, `block-unknown-cert no`) і власні `Service Route` для `ocsp` та `crl-status`.',
          'Виконайте `show system setting service-route` та `show log system subtype equal cert`, потім чисто поверніться до `baseline-pki.xml`.'
        ]
      }
    },
    {
      title: 'Cykl życia certyfikatów: hierarchia Sub-CA, dystrybucja z Panorama, limity czasu CRL/OCSP i pułapki obejścia',
      designBrief: 'Projektuj bezpieczne korporacyjne hierarchie Sub-CA na NGFW, automatyzuj dystrybucję certyfikatów z Panorama i zapobiegaj twardym awariom przez timeouty CRL/OCSP oraz trasy MGT Service Routes.',
      overview: 'Awarie certyfikatowe w środowiskach Palo Alto rzadko wynikają wyłącznie z wygaśnięcia certyfikatu serwera — zdarzają się, ponieważ punkty dystrybucji CRL lub respondery OCSP stają się nieosiągalne przez interfejs Management, ponieważ na niestabilnym responderze włączono `Block session if status unknown` albo ponieważ inżynierowie rotują certyfikat GlobalProtect/Panorama bez przygotowania podwójnego profilu. Opanowanie granic zaufania PKI Sub-CA, dystrybucji certyfikatów z Panorama i mechaniki timeoutów CRL/OCSP zapobiega katastrofalnym przerwom VPN i TLS.',
      keyConcepts: [
        {
          term: 'Wewnętrzna hierarchia Sub-CA (Root -> Issuing CA -> Firewall Sub-CA)',
          detail: 'Nigdy nie importuj klucza prywatnego firmowego Offline Root CA na brzegowe zapory. Wystaw pośrednie Subordinate CA (`FWD-TRUST-SUBCA`, `Basic Constraints: CA=TRUE`, pathlen=0) z wewnętrznego Enterprise PKI (ADCS/Vault/EJBCA) dla SSL Forward Proxy, natomiast dla GlobalProtect Portal/Gateway, Web UI i IPsec IKEv2 wystawiaj oddzielne certyfikaty Leaf.'
        },
        {
          term: 'Dystrybucja certyfikatów z Panorama do NGFW',
          detail: 'Panorama wypycha łańcuchy zaufania CA przez Template Stacks (`Device > Certificate Management > Certificates`) lub dostarcza certyfikaty konkretnych urządzeń przez SCEP/EST/Panorama Certificate Management (`Panorama > Managed Devices > Device Certificates`), pilnując zgodności Master Key przy dystrybucji kluczy prywatnych.'
        },
        {
          term: 'Certificate Profile: mechanika weryfikacji CRL vs OCSP',
          detail: '`Certificate Profile` (`Device > Certificate Management > Certificate Profile`) wskazuje zaufane CA oraz sprawdzanie unieważnień przez **OCSP** (zapytanie HTTP/TCP/80 o status w czasie rzeczywistym per certyfikat) lub **CRL** (okresowe pobieranie podpisanych list unieważnień). PAN-OS buforuje lokalnie odpowiedzi OCSP/CRL dla zmniejszenia opóźnień.'
        },
        {
          term: 'Timeout CRL/OCSP oraz pułapki Fail-Open vs Fail-Closed',
          detail: 'Domyślnie opcja `Block session if certificate status cannot be determined` (tryb ścisły/fail-closed) jest odznaczona (lub włączana wybiórczo dla VPN wysokiego zaufania). Jeśli jest zaznaczona (`block-unknown-cert yes`), KAŻDA utrata osiągalności respondera OCSP lub URL HTTP listy CRL natychmiast blokuje WSZYSTKICH użytkowników GlobalProtect lub psuje wychodzące deszyfrowanie TLS!'
        },
        {
          term: 'Pułapka Service Route dla OCSP / CRL / SCEP',
          detail: 'Zapytania OCSP/CRL wychodzą domyślnie z płaszczyzny zarządzania (`interfejs MGT`). Jeśli wewnętrzne serwery PKI CRL/OCSP są osiągalne wyłącznie przez interfejs dataplane `TRUST` lub tunel IPsec, brak konfiguracji **Service Route** (`Device > Setup > Services > Service Route Configuration > CRL Status / OCSP`) wywołuje ciche timeouty weryfikacji unieważnienia!'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: dwuośrodkowe przedsiębiorstwo utrzymuje uwierzytelnianie certyfikatami maszynowymi GlobalProtect + SSL Forward Proxy na 12 zaporach NGFW zarządzanych przez Panorama. Wewnętrzne ADCS wystawia OCSP (`http://ocsp.corp.internal/ocsp`) oraz CRL (`http://pki.corp.internal/crl/issuing.crl`) w strefie `CORP-PKI` osiągalnej WYŁĄCZNIE przez `ethernet1/1` (`TRUST`), podczas gdy `MGT` leży w izolowanym VLAN-ie OOB bez trasy do `CORP-PKI`.',
        'Ścieżki nawigacji w GUI: zarządzaj CA, CSR, OCSP Responders i Certificate Profiles w `Device > Certificate Management` (lub `Panorama > Templates > Device > Certificate Management`). Konfiguruj Service Routes dla `CRL Status` i `OCSP` w `Device > Setup > Services > Service Route Configuration > Customize`.',
        'Pułapka parametru — `Block Session on Timeout` + `OCSP Timeout (domyślnie 5s)`: włączenie `Block sessions if certificate status is unknown` bez redundantnych responderów OCSP ORAZ jawnych Service Routes zamienia zwykły restart serwera PKI lub brak trasy z MGT w ogólnofirmową awarię GlobalProtect i HTTPS. Z drugiej strony całkowite wyłączenie OCSP/CRL pozwala skradzionym lub unieważnionym certyfikatom laptopów nadal logować się aż do naturalnego wygaśnięcia.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zawsze sprawdź zegar/NTP (`show ntp`) oraz osiągalność HTTP do adresu URL OCSP/CRL z docelowego interfejsu źródłowego (`ping source <IP> ...` / `show certificate`) PRZED włączeniem `block-unknown-cert` lub przełączeniem GlobalProtect na nowy Certificate Profile; (2) nigdy nie nadpisuj aktywnego certyfikatu leaf GlobalProtect Portal/Gateway/IPsec w miejscu nieprzetestowanym certyfikatem — przygotuj nową nazwę certyfikatu i przełącz referencję czysto.',
        'Deterministyczna procedura rollbacku: (1) jeśli rygorystyczne sprawdzanie OCSP/CRL blokuje prawidłowe połączenia GlobalProtect lub SSL Proxy, natychmiast odznacz `Block session if status cannot be determined` (`set shared certificate-profile <PROFILE> block-unknown-cert no`) i wykonaj `commit`, zachowując logowanie CRL/OCSP do diagnozy respondera; (2) jeśli zrotowany certyfikat leaf zepsuł GP/TLS, przełącz `SSL/TLS Service Profile` z powrotem na zachowany poprzedni ważny certyfikat i wykonaj `commit`.'
      ],
      cliTitles: [
        'OCSP Responder, bezpieczny Certificate Profile i Service Route dla CRL/OCSP',
        'Weryfikacja łańcucha certyfikatów, bufora OCSP/CRL, Service Route i logów systemowych'
      ],
      expected: 'Simulated evidence (offline lab model): `show certificate` wymienia `CORP-ROOT-CA` (`CA: yes`), `CORP-ISSUING-CA` (`CA: yes`) oraz `FWD-TRUST-SUBCA` (`valid`, klucz ECDSA/RSA nienaruszony) bez wygasłych dat. `show system setting service-route` potwierdza kierowanie `crl-status` i `ocsp` przez `ethernet1/1` (`10.10.1.2`). `show log system subtype equal cert direction equal backward` pokazuje poprawne odpowiedzi OCSP (`GOOD`) bez timeoutów.',
      comparisonTable: {
        title: 'Porównanie mechanizmów unieważniania certyfikatów i zaufania w PAN-OS',
        headers: ['Mechanizm', 'Opóźnienie i zachowanie sieciowe', 'Odporność offline', 'Główne ryzyko operacyjne'],
        rows: [
          ['OCSP (`use-ocsp yes`)', 'Zapytanie HTTP w czasie rzeczywistym dla niebuforowanych numerów', 'Tylko krótki TTL bufora', 'Awaria przy nieosiągalnym URL OCSP i `block-unknown-cert = yes`'],
          ['CRL (`use-crl yes`)', 'Masowe pobranie listy (ważna godziny/dni)', 'Przetrwa krótką awarię PKI do wygaśnięcia `Next Update`', 'Duże listy CRL (10+ MB) spowalniają pierwsze pobranie przez MGT'],
          ['OCSP + CRL Fallback', 'OCSP jako główny; zapasowy CRL przy awarii OCSP', 'Wysoka (podwójne źródło unieważnień)', 'Oba zawodzą, jeśli `Service Route` wychodzi izolowanym VLAN-em MGT'],
          ['Samopodpisany / bez unieważniania', 'Zero zapytań zewnętrznych', '100% lokalnie', 'Skompromitowanego laptopa lub certyfikatu nie da się unieważnić przed czasem']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy GlobalProtect z certyfikatami maszynowymi nie mogą się zalogować natychmiast po włączeniu `use-ocsp yes` + `block-unknown-cert yes`, a `authd.log` rejestruje `OCSP response timeout`.',
          causes: [
            'Zapora wysyła zapytania HTTP OCSP domyślnie przez port `MGT`, który nie ma trasy do wewnętrznego respondera ADCS OCSP w strefie `TRUST`.',
            'DNS na porcie MGT nie rozwiązał nazwy `ocsp.corp.internal` lub dryf zegara NTP na zaporze naruszył okno ważności `thisUpdate/nextUpdate` OCSP.'
          ],
          resolution: [
            'Skonfiguruj niestandardowe `Service Routes` dla `ocsp` i `crl-status` wskazujące interfejs dataplane (`ethernet1/1`) osiągający wewnętrzne PKI oraz przetestuj `ping source 10.10.1.2 host ocsp.corp.internal`.',
            'Tymczasowo ustaw `block-unknown-cert no` aż redundantne respondery OCSP i Service Routes przejdą testy, oraz zweryfikuj synchronizację `show ntp`.'
          ]
        },
        {
          symptom: 'Przeglądarki klientów wyświetlają `NET::ERR_CERT_AUTHORITY_INVALID` po tym, jak Panorama wypchnęła nowy `FWD-TRUST-SUBCA` na zapory oddziałowe.',
          causes: [
            'Szablon Panorama wyeksportował/wypchnął tylko certyfikat leaf/sub-CA bez nadrzędnego łańcucha pośredniego/głównego, albo stacje robocze ufają wyłącznie staremu Issuing CA.',
            'Niezgodność Master Key między Panorama a docelową zaporą uszkodziła wypchnięty klucz prywatny (`cannot decrypt private key`).'
          ],
          resolution: [
            'Sprawdź `show certificate` na zaporze oddziałowej pod kątem pełności łańcucha (`Issuer` -> `Root`) i przejrzyj `show log system` pod kątem błędów deszyfrowania Master Key.',
            'Wdróż pełny łańcuch Issuing CA na stacje końcowe przez MDM/GPO w pierwszej kolejności i upewnij się co do zgodności Master Key przed wypychaniem kluczy z Panorama.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego korporacyjny NGFW powinien wdrażać Intermediate Subordinate CA wystawiony przez wewnętrzne PKI zamiast samopodpisywania na zaporze lub importowania klucza prywatnego Root CA na zapory brzegowe?',
          a: 'Samopodpisywanie Forward Trust CA na każdej zaporze zmusza dział IT do rozsyłania i utrzymywania dziesiątek osobnych certyfikatów CA na stacjach końcowych oraz psuje płynne przełączanie między ośrodkami. Zaimportowanie klucza prywatnego Enterprise Root CA na brzegowe NGFW łamie granice bezpieczeństwa PKI — przejęcie jednej zapory pozwoliłoby atakującemu wystawiać zaufane certyfikaty dla całej domeny. Wystawienie dedykowanego Subordinate CA (`CA=TRUE, pathlen=0`) utrzymuje Root CA w trybie offline, wykorzystuje istniejące zaufanie stacji do Root CA i pozwala szybko unieważnić jeden skompromitowany Sub-CA bez odbudowy całego PKI.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak PAN-OS obsługuje limity czasu weryfikacji unieważnienia OCSP vs CRL i dlaczego nieosiągalny wewnętrzny responder OCSP za odizolowanym interfejsem MGT może zablokować GlobalProtect lub SSL Forward Proxy podczas awarii?',
          a: 'Domyślnie PAN-OS kieruje zapytania OCSP/CRL z interfejsu **Management (`MGT`)** (`Service Route`). Jeśli wewnętrzne serwery PKI stoją w strefie dataplane `TRUST` nieosiągalnej z sieci OOB `MGT`, każde sprawdzenie OCSP/CRL kończy się przekroczeniem czasu (domyślnie 5s). Gdy w Certificate Profile włączono `Block session if status unknown` (`block-unknown-cert`), PAN-OS działa w trybie fail-closed — natychmiast blokując każdego klienta GlobalProtect lub połączenie TLS Forward Proxy. Przekierowanie Service Routes `ocsp` i `crl-status` na interfejs dataplane (wraz z zapasowym CRL i redundantnym OCSP) eliminuje tę pułapkę.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj procesy wdrażania certyfikatów w Panorama i wyjaśnij, co dzieje się z aktywnymi sesjami GlobalProtect lub IPsec podczas rotacji certyfikatu leaf bramy Gateway bez przygotowania podwójnego profilu.',
          a: 'Panorama może wypychać współdzielone listy zaufania CA przez Template Stacks (`Certificate Management`) lub wystawiać certyfikaty dla poszczególnych zapór przez SCEP/EST/Panorama Device Certificates (wymagając zgodności Master Key przy przesyłaniu kluczy prywatnych). Nadpisanie lub usunięcie aktywnego certyfikatu Gateway w `SSL/TLS Service Profile` w miejscu powoduje natychmiastowe niezgodności uzgadniania TLS dla ponownie łączących się klientów oraz psuje zaufanie SAML/portalu, gdy IdP lub stacje buforują stary certyfikat. Przygotowanie nowego certyfikatu pod nowym `SSL/TLS Service Profile` (lub utrzymanie zaufania do obu CA w `Certificate Profile` na czas rotacji certyfikatów klienckich) umożliwia bezprzerwowe przełączenie i natychmiastowy rollback.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: konfiguracja łańcucha Sub-CA, profilu OCSP/CRL oraz weryfikacja Service Route',
        objectives: [
          'Zweryfikować przekierowanie Service Route dla OCSP/CRL z odizolowanego interfejsu MGT.',
          'Zwalidować bezpieczne flagi fail-open vs ścisłe unieważnianie w `Certificate Profile`.'
        ],
        steps: [
          'Zapisz `baseline-pki.xml` na laboratoryjnej zaporze PAN-OS.',
          'Sprawdź `show certificate` oraz `show ntp`, aby potwierdzić bazowy łańcuch i dokładność zegara.',
          'Skonfiguruj `OCSP-CORP-PKI`, `CERTPROF-GP-MACHINE` (`use-ocsp yes`, `use-crl yes`, `block-unknown-cert no`) i niestandardowe wpisy `Service Route` dla `ocsp` oraz `crl-status`.',
          'Uruchom `show system setting service-route` i `show log system subtype equal cert`, po czym wróć czysto do `baseline-pki.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 8: pan-globalprotect-saml-split
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-globalprotect-saml-split',
    {
      title: 'GlobalProtect Portal проти Gateway Auth, Entra SAML/SSO, Split-Tunnel + DNS Suffix Split і архітектура HIP',
      designBrief: 'Проєктуйте масштабований віддалений доступ GlobalProtect із Entra ID SAML 2.0 SSO та безшовністю cookie Portal-to-Gateway, детермінованим Include/Exclude Split-Tunneling, розділенням DNS-суфіксів і контролем стану HIP.',
      overview: 'GlobalProtect (GP) масштабується на десятки тисяч гібридних працівників лише за умови точного узгодження видачі конфігурації Portal, тунелів Gateway, SAML 2.0 автентифікаційних кукі Entra ID, Split-Tunneling, Split-DNS і перевірок постанови HIP. Типові помилки старших інженерів охоплюють подвійні запити SAML MFA між Portal і Gateway, обхід доменного split-tunneling для відео через браузерний DNS-over-HTTPS (DoH), витік резолву `corp.local` на Windows 11/macOS та некоректний `Internal Host Detection`, через який віддалені хости не бачать внутрішніх ресурсів.',
      keyConcepts: [
        {
          term: 'Архітектура GlobalProtect Portal проти Gateway',
          detail: '**Portal** (`Network > GlobalProtect > Portals`) автентифікує користувача/пристрій, перевіряє оновлення клієнта та доставляє XML Agent Configuration (список шлюзів, режим On-Demand/Always-On, IP/FQDN Internal Host Detection і довірені сертифікати). **Gateway** (`Network > GlobalProtect > Gateways`) термінує тунель даних IPsec (UDP/4501) або резервний SSL (TCP/443), видає віртуальні IP (`tunnel.x`), спускає Split-Tunnel/Split-DNS і приймає звіти HIP.'
        },
        {
          term: 'Entra ID SAML 2.0 SSO + Auth Override Cookie',
          detail: 'SAML 2.0 перенаправляє вбудований або системний браузер GP-клієнта в Entra ID для MFA/Conditional Access. Щоб користувачі не проходили SAML двічі (Portal + Gateway), увімкніть `Generate Cookie for Authentication Override` на Portal і `Accept Cookie for Authentication Override` на Gateways з **тим самим Cookie Encryption Certificate** та ідентичним форматом `User Attribute` (`UPN`).'
        },
        {
          term: 'Split-Tunneling: Include/Exclude Routes проти Apps і Domains',
          detail: '`Include Access Routes` спрямовують корпоративні префікси в тунель; `Exclude Access Routes` виводять IP напряму через домашній ISP. `Exclude Domains` (`*.zoom.us`) та `Exclude Applications` (шлях процесу Windows/macOS) динамічно виносять важке медіа SaaS/UCaaS — УВАГА: доменне виключення покладається на перехоплення стандартних відповідей ОС DNS UDP/53 і **мовчки ламається за увімкненого в браузері DNS-over-HTTPS (DoH)**!'
        },
        {
          term: 'DNS Suffix Split-DNS та вкладка Network Services',
          detail: 'У `Gateway > Agent > Network Services` задайте внутрішні DNS-сервери та `DNS Suffixes` (`corp.local`, `internal.example.com`). У поєднанні з режимами `Split-Tunnel Domain/DNS` корпоративні домени запитують внутрішній DNS крізь тунель, тоді як публічні домени розв’язуються локальним ISP DNS — усуваючи NXDOMAIN-збої та зайвий hairpin публічних DNS-запитів через HQ.'
        },
        {
          term: 'Internal Host Detection і контроль постанови HIP',
          detail: 'Коли ноутбук підключається до кампусної LAN, GP Agent робить зворотний DNS PTR-запит для заданого IPv4 `Internal Host Detection` (`10.10.1.5 -> internal-check.corp.local`). Збіг із FQDN безшовно перемикає клієнта на **Internal Gateway** (для User-ID і збору HIP без подвійного тунелювання трафіку!). HIP Objects (`Objects > GlobalProtect > HIP Objects`) динамічно перевіряють EDR/BitLocker/патчі ОС у Security Policies.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: підприємство з 8 000 гібридних працівників використовує два регіональні PA-3430 Gateways (`gw-eu.corp.com`, `gw-us.corp.com`) + центральний Portal (`vpn.corp.com`) з автентифікацією Microsoft Entra ID SAML 2.0. Потрібен split-tunneling із виключенням медіа Zoom/Teams (`*.zoom.us` + префікси Microsoft 365 Optimize) і Split-DNS для `*.corp.internal`, тоді як Security Policies блокують ERP (`172.16.30.0/24`), доки GlobalProtect HIP не підтвердить `BitLocker = Encrypted` і `CrowdStrike = Running`.',
        'Шляхи навігації в GUI: налаштовуйте профіль Entra SAML у `Device > Server Profiles > SAML Identity Provider` і прив’язуйте в `Device > Authentication Profile`. Налаштовуйте Portal Auth Override Cookie, Internal Host Detection і збір HIP у `Network > GlobalProtect > Portals > Agent`. Налаштовуйте пули IP тунелю, Split-Tunnel Include/Exclude, Split-DNS суфікси й прийняття Auth Override у `Network > GlobalProtect > Gateways > Agent > Client Settings`.',
        'Пастка параметра — `DoH` і блокування `UDP/4501 ESP`: (1) якщо Chrome/Edge використовує DNS-over-HTTPS (DoH), GP-драйвер не бачить відкритих DNS-відповідей для встановлення маршрутів `Exclude Domain` — вимкніть браузерний DoH на керованих ПК через GPO/MDM або застосовуйте явні `Exclude Access Routes` (CIDR) + `Exclude Applications`! (2) Переконайтеся, що `UNTRUST` Security Policy та ACL провайдера пропускають `UDP/4501` (IPsec ESP) разом із `TCP/443`; блокування UDP/4501 тихо переводить усіх користувачів у повільний TCP-over-TCP SSL-фолбек (`tcp-meltdown`).',
        'Передумови та попередження про операційний ризик: (1) перевірте синхронізацію NTP (`show ntp`) та термін дії сертифіката підпису SAML IdP ДО розгортання SAML-профілів на Portal/Gateway; (2) ніколи не активуйте заборонну Security Policy із новим HIP Profile, не ввімкнувши спершу збір HIP на Portal І не провівши 7-денний аудит `HIP Match` (`Monitor > Logs > HIP Match`) — назви процесів EDR на macOS і Windows часто відрізняються та можуть масово заблокувати цілу ОС!',
        'Детермінована процедура відкату (Rollback): (1) якщо оновлення Entra SAML або Split-Tunnel/HIP зірвало віддалений вхід, тримайте готовий локальний чи RADIUS-резервний Authentication Profile і поверніть `Authentication Profile` на Portal/Gateway (або завантажте `pre-gp-saml.xml`) та виконайте `commit`; (2) якщо новий HIP Profile блокує справні комп’ютери, поверніть правило ERP на `HIP Profile: any` (або вимкніть блокувальне правило HIP), виконайте `commit` і проаналізуйте `show user hip-report-info`.'
      ],
      cliTitles: [
        'GlobalProtect Gateway Split-Tunnel, Split-DNS, Auth Cookie та політика HIP',
        'Діагностика активних користувачів GlobalProtect, режиму тунелю (IPsec/SSL), HIP і SAML'
      ],
      expected: 'Simulated evidence (offline lab model): `show global-protect-gateway current-user` виводить підключених віддалених користувачів із `Tunnel: IPSec` (UDP/4501 активний, без деградації до SSL), віртуальним IP у `172.30.10.0/23` та активною `Auth: SAML` / cookie-сесією. `show user hip-report-info` показує відповідні атрибути `Disk Encryption` та `Anti-Malware/EDR`, що задовольняють `HIP-COMPLIANT-ENDPOINT` і дозволяють `ALLOW-GP-ERP`.',
      comparisonTable: {
        title: 'Варіанти керування Split-Tunneling та DNS у GlobalProtect',
        headers: ['Параметр керування', 'Трафік збігу', 'Механізм на хості', 'Критичний режим збою'],
        rows: [
          ['Include Access Routes', 'Корпоративні CIDR (`10.0.0.0/8`)', 'Інжектує маршрути ОС в адаптер `tunnel`', 'Пропущена підмережа спрямовує внутрішній трафік на домашній ISP'],
          ['Exclude Access Routes', 'Публічні UCaaS CIDR (M365/Zoom IP)', 'Інжектує точніші `/x` маршрути до локального шлюзу', 'Вимагає супроводу списку IP через API/EDL'],
          ['Exclude Domains (`*.zoom.us`)', 'Динамічні FQDN', 'Драйвер GP перехоплює відповіді ОС DNS UDP/53', 'Тихо ламається при активному DoH (DNS-over-HTTPS) у браузері'],
          ['Exclude Applications', 'Локальний шлях процесу (`zoom.exe`)', 'Фільтр сокетів ядра ОС (WFP / Network Extension)', 'Оновлення програми зі зміною шляху файлу ламає точний збіг'],
          ['DNS Suffix Split-DNS', 'Запити `corp.internal`', 'ОС NRPT (Win) / Resolver (macOS) розділяє DNS', 'Внутрішній резолв падає, якщо ISP блокує або перевизначає суфікс']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GlobalProtect підключається через SAML і маршрутизує корпоративні підмережі (`10.0.0.0/8`), але трафік Zoom усе одно завертається через VPN, попри наявність `*.zoom.us` в `Exclude Domains`.',
          causes: [
            'У браузері Chrome/Edge увімкнено DNS-over-HTTPS (DoH), через що запити йдуть повз відкритий UDP/53 DNS і драйвер GlobalProtect не бачить A-записів `*.zoom.us`.',
            'Клієнт/Gateway працює у full-tunnel (`0.0.0.0/0`) без увімкненого драйвера доменного split-tunneling у конфігурації Portal App.'
          ],
          resolution: [
            'Вимкніть DoH на керованих пристроях через MDM/GPO (`DnsOverHttpsMode = off`) АБО перейдіть для UCaaS-виключень на опубліковані IP CIDR Zoom/M365 (`Exclude Access Routes`) + `Exclude Applications`.',
            'Перевірте фактичну таблицю маршрутів на хості (`route print` / `netstat -rn`) і журнали клієнта (`PanGPS.log`).'
          ]
        },
        {
          symptom: 'Ноутбуки в корпоративній кампусній LAN підключаються як віддалені або зависають при спробі дістатися ресурсів `10.10.x.x`.',
          causes: [
            'Зворотний PTR-запис для IPv4 `Internal Host Detection` (`in-addr.arpa`) або розв’язується ззовні (помилка!), або повертає `NXDOMAIN` на внутрішньому корпоративному DNS-сервері.',
            'Внутрішній DNS не має коректного запису `PTR`, що точно збігається з FQDN у Portal `Internal Host Detection`.'
          ],
          resolution: [
            'Переконайтеся на кампусному ПК, що `nslookup <Internal-Host-Detection-IP>` повертає точне налаштоване ім’я хоста (і повертає `NXDOMAIN`/таймаут з домашнього інтернету).',
            'Перевірте налаштування `Network > GlobalProtect > Portals > Agent > Internal` та доступність Internal Gateway.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Простежте повну послідовність автентифікації GlobalProtect Portal -> Entra ID SAML 2.0 -> Gateway включно з криптографією Authentication Override Cookie та наслідками розбіжності формату `User Attribute` між Portal і Gateway.',
          a: 'Спершу GP-клієнт звертається до Portal (`TCP/443`), отримує SAML AuthnRequest і автентифікує користувача в Entra ID (проходячи MFA/Conditional Access). Entra ID надсилає підписаний SAML Assertion на ACS URL порталу. Portal перевіряє підпис IdP, видає шифрований **Authentication Override Cookie**, підписаний/шифрований спільним `Cookie Encryption Certificate`, і повертає список Gateways. Далі клієнт подає це кукі на Gateway (`TCP/443`), який розшифровує його тим самим сертифікатом і пропускає без повторного запиту SAML. Якщо `User Attribute` на Portal (напр., `UPN`) відрізняється від формату `Authentication Profile` / User-ID на Gateway (напр., `sAMAccountName`), перевірка кукі або подальші політики User-ID зазнають тихого збою.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте Include Routes, Exclude Routes, Exclude Applications та Exclude Domains у GlobalProtect Split-Tunneling — чому доменні виключення (`*.zoom.us`) не спрацьовують, коли в браузері активний DNS-over-HTTPS (DoH)?',
          a: 'Include та Exclude Access Routes інжектують статичні L3 CIDR-маршрути у таблицю маршрутизації ОС під час підняття тунелю. Exclude Applications перехоплює створення сокетів за локальним шляхом виконуваного файлу через фільтри ядра ОС (WFP/NetworkExtension). Exclude Domains перехоплює відповіді DNS на хості для динамічного встановлення `/32`-маршрутів виключення для розв’язаних FQDN. Коли Chrome, Edge або Firefox використовує DNS-over-HTTPS (DoH), DNS-запити ховаються всередині шифрованого TCP/443 HTTPS до зовнішнього DoH-резолвера — засліплюючи GP-агент, тож динамічні `/32` маршрути не створюються.',
          difficulty: 'Senior'
        },
        {
          q: 'Як спроєктувати DNS Suffix Split-DNS та Internal Host Detection, щоб корпоративні ноутбуки безшовно переходили з External у Internal Gateway на кампусі без втрати внутрішніх імен `corp.local`?',
          a: 'У `Gateway > Agent > Network Services` призначте внутрішні DNS-сервери разом із `DNS Suffixes` (`corp.internal`), налаштувавши Windows NRPT / розділювач резолвера macOS так, щоб внутрішні FQDN ішли тунелем, а публічні — через локальний ISP DNS. Для кампусних переходів налаштуйте в Portal `Internal Host Detection` внутрішній IP, чий **зворотний DNS PTR-запис** розв’язується ЛИШЕ у внутрішньому кампусному DNS у точне налаштоване ім’я. У кампусі GP-агент виявляє збіг PTR, вимикає зовнішній VPN-тунель і реєструється напряму на Internal Gateway (збираючи User-ID/HIP без завертання LAN-трафіку в тунель).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка GlobalProtect Split-DNS, Cookie Override і політики HIP',
        objectives: [
          'Налаштувати GlobalProtect Gateway із Split-Include, Split-Exclude доменами, DNS Suffixes і Authentication Override Cookie.',
          'Симулювати застосування HIP Profile у Security Policy та перевірити телеметрію GP через CLI.'
        ],
        steps: [
          'Збережіть `baseline-gp.xml` на лабораторному фаєрволі PAN-OS.',
          'Налаштуйте `tunnel.20` (`GP-REMOTE`), пул IP `GP-GW-EU` (`172.30.10.0/23`), Split-Tunnel `access-routes` (`10.0.0.0/8`), `exclude-domains` (`*.zoom.us`) і `dns-suffix` (`corp.internal`).',
          'Налаштуйте `accept-cookie-auth-override` із посиланням на той самий спільний сертифікат кукі, що й на Portal, і прикріпіть `HIP-COMPLIANT-ENDPOINT` до `ALLOW-GP-ERP`.',
          'Перевірте конфігурацію командою `commit validate`, перегляньте операційні команди (`show global-protect-gateway current-user`, `show user hip-report-info`) і поверніться чисто до `baseline-gp.xml`.'
        ]
      }
    },
    {
      title: 'GlobalProtect Portal vs Gateway Auth, Entra SAML/SSO, Split-Tunnel + DNS Suffix Split oraz architektura HIP',
      designBrief: 'Projektuj skalowalny dostęp zdalny GlobalProtect z Entra ID SAML 2.0 SSO i ciągłością ciasteczek Portal-to-Gateway, deterministycznym Include/Exclude Split-Tunneling, podziałem sufiksów DNS oraz bramkowaniem HIP.',
      overview: 'GlobalProtect (GP) skaluje się na dziesiątki tysięcy pracowników hybrydowych wyłącznie przy precyzyjnym zgraniu dostarczania konfiguracji z Portal, terminacji tunelu Gateway, ciasteczek uwierzytelniających Entra ID SAML 2.0, Split-Tunnelingu, Split-DNS oraz weryfikacji postury HIP. Typowe błędy starszych inżynierów obejmują podwójne monity SAML MFA między Portal a Gateway, omijanie domenowego split-tunnelingu dla wideo przez DNS-over-HTTPS (DoH) w przeglądarce, wycieki zapytań `corp.local` na Windows 11/macOS oraz błędne `Internal Host Detection` blokujące zasoby wewnętrzne.',
      keyConcepts: [
        {
          term: 'Architektura GlobalProtect Portal vs Gateway',
          detail: '**Portal** (`Network > GlobalProtect > Portals`) uwierzytelnia użytkownika/urządzenie, kontroluje aktualizacje klienta i dostarcza XML Agent Configuration (listę bram Gateway, tryb On-Demand vs Always-On, IP/FQDN Internal Host Detection oraz zaufanie certyfikatów). **Gateway** (`Network > GlobalProtect > Gateways`) zakańcza tunel danych IPsec (UDP/4501) lub zapasowy SSL (TCP/443), przydziela wirtualne IP (`tunnel.x`), wypycha Split-Tunnel/Split-DNS i odbiera raporty HIP.'
        },
        {
          term: 'Entra ID SAML 2.0 SSO + Auth Override Cookie',
          detail: 'SAML 2.0 przekierowuje wbudowaną lub systemową przeglądarkę klienta GP do Entra ID w celu MFA/Conditional Access. Aby użytkownicy nie przechodzili SAML dwukrotnie (Portal + Gateway), włącz `Generate Cookie for Authentication Override` na Portal oraz `Accept Cookie for Authentication Override` na Gateways z użyciem **dokładnie tego samego Cookie Encryption Certificate** i spójnego formatu `User Attribute` (`UPN`).'
        },
        {
          term: 'Split-Tunneling: Include/Exclude Routes vs Apps i Domains',
          detail: '`Include Access Routes` kierują korporacyjne prefiksy do tunelu; `Exclude Access Routes` puszczają IP bezpośrednio przez lokalnego ISP. `Exclude Domains` (`*.zoom.us`) i `Exclude Applications` (ścieżka procesu Windows/macOS) dynamicznie wykluczają ciężki ruch SaaS/UCaaS — UWAGA: wykluczanie domenowe polega na przechwytywaniu standardowych odpowiedzi OS DNS UDP/53 i **zawodzi po cichu przy aktywnym DNS-over-HTTPS (DoH) w przeglądarce**!'
        },
        {
          term: 'DNS Suffix Split-DNS i zakładka Network Services',
          detail: 'W `Gateway > Agent > Network Services` skonfiguruj wewnętrzne serwery DNS oraz `DNS Suffixes` (`corp.local`, `internal.example.com`). W połączeniu z trybami `Split-Tunnel Domain/DNS` domeny korporacyjne pytają wewnętrzny DNS przez tunel, a publiczne rozwiązują się przez lokalny ISP DNS — eliminując błędy NXDOMAIN i zbędne zawijanie publicznych zapytań przez HQ.'
        },
        {
          term: 'Internal Host Detection i egzekwowanie postury HIP',
          detail: 'Gdy laptop wejdzie do sieci LAN w kampusie, GP Agent wykonuje odwrotne zapytanie DNS PTR o skonfigurowany adres IPv4 `Internal Host Detection` (`10.10.1.5 -> internal-check.corp.local`). Dopasowanie tego FQDN płynnie przełącza klienta na **Internal Gateway** (dla User-ID i raportowania HIP bez podwójnego tunelowania ruchu!). HIP Objects (`Objects > GlobalProtect > HIP Objects`) dynamicznie oceniają EDR/BitLocker/łatki OS w Security Policies.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: przedsiębiorstwo z 8 000 pracowników hybrydowych utrzymuje dwie regionalne bramy PA-3430 Gateways (`gw-eu.corp.com`, `gw-us.corp.com`) + centralny Portal (`vpn.corp.com`) z logowaniem Microsoft Entra ID SAML 2.0. Wymagany jest split-tunneling wykluczający media Zoom/Teams (`*.zoom.us` + prefiksy Microsoft 365 Optimize) oraz Split-DNS dla `*.corp.internal`, podczas gdy Security Policies blokują ERP (`172.16.30.0/24`), dopóki HIP nie potwierdzi `BitLocker = Encrypted` i `CrowdStrike = Running`.',
        'Ścieżki nawigacji w GUI: konfiguruj Entra SAML Server Profile w `Device > Server Profiles > SAML Identity Provider` i podepnij w `Device > Authentication Profile`. Konfiguruj Portal Auth Override Cookie, Internal Host Detection i zbieranie HIP w `Network > GlobalProtect > Portals > Agent`. Konfiguruj pule IP tunelu, Split-Tunnel Include/Exclude, sufiksy Split-DNS i akceptację Auth Override w `Network > GlobalProtect > Gateways > Agent > Client Settings`.',
        'Pułapka parametru — `DoH` i blokowanie `UDP/4501 ESP`: (1) jeśli Chrome/Edge używa DNS-over-HTTPS (DoH), sterownik GP nie widzi otwartych odpowiedzi DNS potrzebnych do tras `Exclude Domain` — wyłącz DoH na stacjach zarządzanych przez GPO/MDM albo używaj jawnych `Exclude Access Routes` (CIDR) + `Exclude Applications`! (2) Upewnij się, że Security Policy `UNTRUST` i listy ACL ISP przepuszczają `UDP/4501` (IPsec ESP) obok `TCP/443`; zablokowanie UDP/4501 po cichu degraduje wszystkich użytkowników do powolnego tunelu zapasowego TCP-over-TCP SSL (`tcp-meltdown`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zweryfikuj synchronizację NTP (`show ntp`) i ważność certyfikatu podpisującego SAML IdP PRZED wdrożeniem profili SAML na Portal/Gateway; (2) nigdy nie aktywuj reguły `Deny` powiązanej z nowym HIP Profile bez uprzedniego włączenia zbierania HIP na Portal ORAZ 7-dniowej obserwacji logów `HIP Match` (`Monitor > Logs > HIP Match`) — nazwy procesów EDR między macOS i Windows często się różnią i mogą odciąć całą flotę systemu!',
        'Deterministyczna procedura rollbacku: (1) jeśli wdrożenie Entra SAML lub Split-Tunnel/HIP zablokuje logowanie zdalne, trzymaj gotowy awaryjny lokalny lub RADIUS Authentication Profile i przełącz z powrotem `Authentication Profile` na Portal/Gateway (lub wczytaj `pre-gp-saml.xml`) i wykonaj `commit`; (2) jeśli nowy HIP Profile blokuje zdrowe stacje robocze, przełącz regułę ERP z powrotem na `HIP Profile: any` (lub wyłącz regułę blokującą HIP), wykonaj `commit` i przeanalizuj `show user hip-report-info`.'
      ],
      cliTitles: [
        'GlobalProtect Gateway Split-Tunnel, Split-DNS, Auth Cookie i polityka HIP',
        'Diagnostyka aktywnych użytkowników GlobalProtect, trybu tunelu (IPsec/SSL), HIP i SAML'
      ],
      expected: 'Simulated evidence (offline lab model): `show global-protect-gateway current-user` wymienia połączonych pracowników zdalnych z `Tunnel: IPSec` (aktywny UDP/4501 bez degradacji do SSL), wirtualnym IP z puli `172.30.10.0/23` oraz aktywną sesją `Auth: SAML` / cookie. `show user hip-report-info` wykazuje zgodne atrybuty `Disk Encryption` i `Anti-Malware/EDR` spełniające `HIP-COMPLIANT-ENDPOINT`, przepuszczając `ALLOW-GP-ERP`.',
      comparisonTable: {
        title: 'Opcje sterowania Split-Tunneling i DNS w GlobalProtect',
        headers: ['Opcja sterowania', 'Dopasowany ruch', 'Mechanizm na końcówce', 'Krytyczny tryb awarii'],
        rows: [
          ['Include Access Routes', 'Korporacyjne CIDR (`10.0.0.0/8`)', 'Wstrzykuje trasy OS do karty `tunnel`', 'Pominięta podsieć wysyła ruch wewnętrzny do domowego ISP'],
          ['Exclude Access Routes', 'Publiczne CIDR UCaaS (M365/Zoom IP)', 'Wstrzykuje bardziej szczegółowe trasy `/x` do lokalnej bramy', 'Wymaga utrzymania list IP przez API/EDL'],
          ['Exclude Domains (`*.zoom.us`)', 'Dynamiczne FQDN', 'Sterownik GP inspektuje odpowiedzi OS DNS UDP/53', 'Zawodzi po cichu przy włączonym DoH (DNS-over-HTTPS) w przeglądarce'],
          ['Exclude Applications', 'Lokalna ścieżka pliku (`zoom.exe`)', 'Filtr gniazd jądra OS (WFP / Network Extension)', 'Aktualizacja aplikacji zmieniająca ścieżkę binarki psuje dopasowanie'],
          ['DNS Suffix Split-DNS', 'Zapytania `corp.internal`', 'OS NRPT (Win) / Resolver (macOS) kieruje DNS', 'Rozwiązywanie wewnętrznych hostów zawodzi, gdy ISP blokuje lub nadpisuje sufiks']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GlobalProtect łączy się przez SAML i kieruje podsieci korporacyjne (`10.0.0.0/8`), lecz ruch Zoom nadal zawija się przez VPN pomimo wpisu `*.zoom.us` w `Exclude Domains`.',
          causes: [
            'Przeglądarka Chrome/Edge ma włączony DNS-over-HTTPS (DoH), omijając jawny DNS UDP/53, przez co sterownik GlobalProtect nie widzi rekordów A dla `*.zoom.us`.',
            'Klient/Gateway używa pełnego tunelu (`0.0.0.0/0`) bez włączonego sterownika split-tunnelingu domenowego w konfiguracji Portal App.'
          ],
          resolution: [
            'Wyłącz DoH na urządzeniach zarządzanych przez MDM/GPO (`DnsOverHttpsMode = off`) LUB przełącz wykluczenia UCaaS na opublikowane bloki IP Zoom/M365 (`Exclude Access Routes`) + `Exclude Applications`.',
            'Zweryfikuj efektywne trasy lokalnie na hoście (`route print` / `netstat -rn`) oraz logi klienta (`PanGPS.log`).'
          ]
        },
        {
          symptom: 'Laptopy po wejściu do sieci biurowej LAN pozostają na External Gateway albo zawieszają dostęp do zasobów `10.10.x.x`.',
          causes: [
            'Odwrotny rekord PTR dla IPv4 `Internal Host Detection` (`in-addr.arpa`) albo rozwiązuje się z zewnątrz (błąd!), albo zwraca `NXDOMAIN` na wewnętrznym serwerze DNS.',
            'Wewnętrzny DNS nie posiada poprawnego rekordu `PTR` zgodnego dokładnie z nazwą FQDN skonfigurowaną w Portal `Internal Host Detection`.'
          ],
          resolution: [
            'Sprawdź na stacji w kampusie, że `nslookup <Internal-Host-Detection-IP>` zwraca dokładnie skonfigurowany hostname (a z domowego Internetu zwraca `NXDOMAIN`/timeout).',
            'Zweryfikuj konfigurację `Network > GlobalProtect > Portals > Agent > Internal` oraz osiągalność Internal Gateway.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź pełną sekwencję uwierzytelniania GlobalProtect Portal -> Entra ID SAML 2.0 -> Gateway wraz z kryptografią Authentication Override Cookie i skutkami różnicy formatu `User Attribute` między Portal a Gateway.',
          a: 'Najpierw klient GP łączy się z Portal (`TCP/443`), otrzymuje SAML AuthnRequest i loguje użytkownika w Entra ID (przechodząc MFA/Conditional Access). Entra ID odsyła podpisany SAML Assertion na URL ACS portalu. Portal weryfikuje podpis IdP, wystawia zaszyfrowany **Authentication Override Cookie** chroniony wspólnym `Cookie Encryption Certificate` i zwraca listę Gatewayów. Klient przedstawia to ciasteczko bramie Gateway (`TCP/443`), która odszyfrowuje je identycznym certyfikatem i uwierzytelnia bez drugiego monitu SAML. Jeśli `User Attribute` na Portal (np. `UPN`) różni się od formatu `Authentication Profile` / User-ID na Gateway (np. `sAMAccountName`), weryfikacja ciasteczka lub dalsze reguły User-ID zawodzą po cichu.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj Include Routes, Exclude Routes, Exclude Applications i Exclude Domains w GlobalProtect Split-Tunneling — dlaczego domenowe wykluczenia (`*.zoom.us`) zawodzą przy aktywnym DNS-over-HTTPS (DoH) w przeglądarce?',
          a: 'Include oraz Exclude Access Routes wstrzykują statyczne trasy L3 CIDR do tablicy routingu systemu OS po zestawieniu tunelu. Exclude Applications przechwytuje tworzenie gniazd po lokalnej ścieżce pliku wykonywalnego przez filtry jądra OS (WFP/NetworkExtension). Exclude Domains inspektuje odpowiedzi DNS na hoście, aby dynamicznie instalować trasy `/32` wykluczeń dla rozwiązanych FQDN. Gdy Chrome, Edge lub Firefox włączy DNS-over-HTTPS (DoH), zapytania DNS są szyfrowane w TCP/443 HTTPS prosto do zewnętrznego resolvera DoH — oślepiając agenta GP i blokując instalację dynamicznych tras `/32`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zaprojektować DNS Suffix Split-DNS oraz Internal Host Detection, aby laptopy firmowe płynnie przełączały się z trybu External na Internal Gateway w kampusie bez utraty nazw `corp.local`?',
          a: 'W `Gateway > Agent > Network Services` przypisz wewnętrzne serwery DNS i `DNS Suffixes` (`corp.internal`), konfigurując Windows NRPT / dzielony resolver macOS tak, by zapytania wewnętrzne szły tunelem, a publiczne przez lokalnego ISP DNS. Dla przełączeń w biurze skonfiguruj w Portal `Internal Host Detection` wewnętrzny adres IP, którego **odwrotny rekord PTR** rozwiązuje się WYŁĄCZNIE w biurowym DNS na dokładny skonfigurowany hostname. W kampusie agent GP wykrywa zgodność PTR, zamyka zewnętrzny tunel VPN i rejestruje się bezpośrednio w Internal Gateway (zbierając User-ID/HIP bez zawijania ruchu LAN).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja GlobalProtect Split-DNS, Cookie Override i bramkowania polityką HIP',
        objectives: [
          'Skonfigurować GlobalProtect Gateway z Split-Include, domenami Split-Exclude, DNS Suffixes i Authentication Override Cookie.',
          'Zasymulować egzekwowanie HIP Profile w Security Policy oraz sprawdzić telemetrię GP z CLI.'
        ],
        steps: [
          'Zapisz `baseline-gp.xml` na laboratoryjnej zaporze PAN-OS.',
          'Skonfiguruj `tunnel.20` (`GP-REMOTE`), pulę IP `GP-GW-EU` (`172.30.10.0/23`), Split-Tunnel `access-routes` (`10.0.0.0/8`), `exclude-domains` (`*.zoom.us`) oraz `dns-suffix` (`corp.internal`).',
          'Skonfiguruj `accept-cookie-auth-override` odwołujący się do dokładnie tego samego współdzielonego certyfikatu ciasteczek co Portal oraz podepnij `HIP-COMPLIANT-ENDPOINT` do `ALLOW-GP-ERP`.',
          'Zweryfikuj konfigurację przez `commit validate`, sprawdź wyjścia operacyjne (`show global-protect-gateway current-user`, `show user hip-report-info`) i wykonaj czysty rollback do `baseline-gp.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 9: pan-nat-dip-dipp-oversubscription
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-nat-dip-dipp-oversubscription',
    {
      title: 'Поглиблений Source NAT: співвідношення DIP проти DIPP, перепідписка (1x–8x), Persistent DIPP і телеметрія вичерпання',
      designBrief: 'Розраховуйте точну ємність ефемерних портів DIPP у вихідних пулах, безпечно налаштовуйте перепідписку 1x–8x, розгортайте Persistent DIPP без порушення симетрії та доводьте вичерпання NAT за телеметрією dataplane.',
      overview: 'Високонавантажені інтернет-шлюзи, VDI-ферми та проксі-виходи регулярно зазнають загадкових періодичних обривів TCP-з’єднань, коли тисячі внутрішніх хостів ділять одну публічну IP за Dynamic IP and Port (DIPP) NAT. Старші інженери повинні точно розуміти ліміти виділення портів за 5-кортежем, як **перепідписка DIPP** (`1x`, `2x`, `4x`, `8x`) повторно використовує порти джерела до різних серверів призначення, коли **Persistent DIPP** (`Host-IP` проти `Host-IP-Port`) рятує чи ламає банківські/VoIP-застосунки, та як довести вичерпання Source NAT за допомогою `show running ippool` і глобальних лічильників.',
      keyConcepts: [
        {
          term: 'Dynamic IP (DIP) проти Dynamic IP and Port (DIPP)',
          detail: '**DIP** виділяє одну публічну IP на один внутрішній хост (динамічна оренда 1:1 із пулу без PAT); щойно всі IP пулу зайнято, нові хости відмовляють, якщо не налаштовано `DIPP Fallback`! **DIPP** транслює одночасно IP та вихідний порт (`~64,512` придатних ефемерних портів `1024–65535` на одну публічну IP, за мінусом зарезервованих/розподілених платформою блоків).'
        },
        {
          term: 'Математика перепідписки DIPP (`1x`, `2x`, `4x`, `8x`)',
          detail: 'Оскільки унікальність TCP/UDP вимагає унікального 5-кортежу `(SrcIP, SrcPort, DstIP, DstPort, Proto)`, трансльований `(NAT-IP:Port)` може використовуватися повторно одночасно, якщо `(DstIP:DstPort)` відрізняється! Налаштування DIPP oversubscription (`Device > Setup > Session > Session Settings > DIPP Oversubscription`) на `2x`, `4x` або `8x` дозволяє PAN-OS повторно використовувати кожен трансльований порт джерела до 2, 4 чи 8 разів до **різних цільових IP/портів** — збільшуючи ємність із ~64 тис. до ~512 тис. потоків на одну публічну IP (за різноманітних призначень).'
        },
        {
          term: 'Пастка вузького місця єдиного SaaS VIP',
          detail: 'Перепідписка (`8x`) НЕ МОЖЕ обійти закон 5-кортежу, коли тисячі користувачів б’ють в **один і той самий цільовий IP та порт** (напр., зовнішній SaaS VIP `198.51.100.80:443` чи корпоративний вебпроксі)! Два потоки до однакового `(DstIP:443)` не можуть ділити `(NAT-IP:Port)` — це жорстко обмежує паралельність на рівні ~64 тис. потоків на одну публічну NAT IP незалежно від перепідписки. Масштабування понад 64 тис. до одного VIP вимагає додавання кількох IP (пул `/29` або `/28`) у правило DIPP NAT.'
        },
        {
          term: 'Persistent DIPP (`Host-IP` проти `Host-IP-Port`)',
          detail: 'Вмикається у `Objects > Address` / NAT `Source Address Translation > Dynamic IP and Port > Address Type: Translated Address` -> `Persistent`. Гарантує, що всі сесії внутрішнього хоста `10.10.5.20` відображаються на **ту саму вихідну публічну IP** (`Host-IP`) або узгоджений порт (`Host-IP-Port`) у межах багатоадресного NAT-пулу — критично для банківських/SSO-порталів, які перевіряють незмінність клієнтської IP між паралельними HTTPS-сокетами.'
        },
        {
          term: 'Symmetric NAT проти Endpoint-Independent Mapping (збереження портів)',
          detail: 'PAN-OS DIPP за замовчуванням застосовує динамічний розподіл портів симетричного типу; піри WebRTC/STUN/VoIP, чутливі до зміни портів джерела, потребують **Static 1:1** або **DIP (`Dynamic IP` 1:1)** замість рандомізованого PAT.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: кампус VDI на 6 000 робочих місць за активною/пасивною парою PA-5410 виходить в інтернет (`TRUST -> UNTRUST`) крізь один блок ISP `/29` (`203.0.113.16/29`: шлюз `.17`, інтерфейс фаєрволу `.18`, пул NAT `.19–.22`). Пікове навантаження сягає 110 000 одночасних HTTPS-сесій — переважно розподілених по CDN/SaaS, плюс 45 000 з’єднань, сконцентрованих на єдиному зовнішньому SASE/проксі VIP (`198.51.100.90:443`).',
        'Шляхи навігації в GUI: налаштовуйте розміри пулів NAT і `Dynamic IP and Port` (`Translated Address` діапазон `/29`) проти `Dynamic IP` із `Fallback` у `Policies > NAT > <Rule> > Translated Packet`. Регулюйте глобальний коефіцієнт `DIPP Oversubscription` (`1x`, `2x`, `4x`, `8x`) у `Device > Setup > Session > Session Settings > NAT Oversubscription`.',
        'Пастка параметра — використання `Interface Address` замість окремого пулу NAT + хибна перепідписка: використання `interface-address ethernet1/2` прив’язує ВЕСЬ вихідний VDI NAT до однієї-єдиної IP (`.18`, макс. ~64 тис. з’єднань до одного цільового IP!), навіть якщо чотири вільні публічні IP (`.19–.22`) простоюють у блоці `/29`. Ба більше, встановлення `8x` на платформах із малою пам’яттю збільшує накладні витрати пошуку NAT без допомоги проти перевантаження єдиного VIP!',
        'Передумови та попередження про операційний ризик: (1) збережіть `pre-nat-dipp.xml` і перевірте поточне споживання пулів NAT (`show running ippool` і `show counter global filter category nat`) ДО зміни `DIPP Oversubscription` чи редагування активних пулів; (2) зміна глобального `DIPP Oversubscription` (`1x` -> `4x`) впливає на НОВІ алокації NAT і по-різному нарізає блоки портів на багатопроцесорних шасі (`PA-5400/7000` виділяє блоки NAT на кожен слот/ядро DP!). Ніколи не перетинайте IP пулу NAT з IP фізичного інтерфейсу без навмисного інтерфейсного PAT.',
        'Детермінована процедура відкату (Rollback): (1) якщо додавання пулу `/29` змушує партнерські списки дозволу чи stateful SaaS-портали відхиляти змінні вихідні IP, тимчасово зафіксуйте це призначення верхнім правилом одиничної SNAT (або увімкніть `Persistent`) і виконайте `commit`; (2) якщо зміна `DIPP Oversubscription` дестабілізує пам’ять DP/алокацію NAT, поверніть `set deviceconfig setting session nat-oversubscription-rate` (або `load config from pre-nat-dipp.xml`) і виконайте `commit`.'
      ],
      cliTitles: [
        'Багатоадресний пул DIPP NAT, резерв Dynamic IP та налаштування Persistent / Oversubscription',
        'Телеметрія заповнення пулів NAT, перепідписки й вичерпання в CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show session info` підтверджує `NAT Oversubscription: 4x`. `show running ippool` показує, що `SNAT-CORP-OUTBOUND` рівномірно виділяє ефемерні порти в `203.0.113.19-203.0.113.22` із високим запасом вільних портів (`>80% available`) та нульовим зростанням лічильників `nat_tr_failed` / `flow_nat_dipp_alloc_fail` у `show counter global filter delta yes category nat`.',
      comparisonTable: {
        title: 'Типи пулів Source NAT у PAN-OS та межі вичерпання',
        headers: ['Тип Source NAT', 'Ємність на одну публічну IP', 'Постійність IP між сокетами', 'Симптом збою при вичерпані'],
        rows: [
          ['DIP (`Dynamic IP`, 1:1)', '1 внутрішній хост IP на 1 публічну IP', 'Так (1:1 IP на хост)', 'Повна відмова для зайвих хостів без `Fallback DIPP`'],
          ['DIPP (`1x`, одна IP)', '~64 тис. одночасних потоків усього', 'Завжди одна IP', '`flow_nat_dipp_alloc_fail` після ~64 тис. потоків'],
          ['DIPP (`4x`/`8x`, пул IP)', '~256–512 тис. на IP (різні Dst); ~64 тис. на IP (один Dst:Port)', 'НІ (без Persistent DIPP / закріпленого правила)', 'Вичерпання портів до одного SaaS VIP або зрив перевірки IP-афінності у банків'],
          ['Static 1:1 SNAT', '1 виділений хост', '100% детерміновано', 'Н/З (виділена відповідність 1:1)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі за однією публічною DIPP IP скаржаться на випадкові веб-таймаути під час ранкового шторму входів, тоді як `show session info` показує лише 12% завантаження сесій шасі.',
          causes: [
            'Вичерпання портів Source NAT на єдиній вихідній IP (`203.0.113.18`): понад 60 000 сесій на один SASE/проксі/SaaS IP:443 вичерпали всі ефемерні порти цієї однієї IP попри низьке загальне завантаження шасі.',
            'Перепідписку DIPP залишено на `1x`, або кілька DP нарізали статичні блоки портів і в одного ядра/слота DP закінчилися порти NAT.'
          ],
          resolution: [
            'Виконайте `show running ippool` і `show counter global filter delta yes category nat`, щоб підтвердити приріст `nat_tr_failed` / `dip_alloc_failed`.',
            'Розширте пул трансляції NAT (`203.0.113.19-203.0.113.22`) на кілька публічних IP (і підніміть перепідписку до `2x`/`4x` для розподіленого трафіку).'
          ]
        },
        {
          symptom: 'Зовнішній банківський чи SAML-портал скидає користувачів посеред входу з помилкою `IP mismatch / Invalid session token` одразу після розширення вихідного NAT-пулу з 1 IP до `/29`.',
          causes: [
            'Без Persistent DIPP (`Host-IP` афінності) або окремого одноадресного правила SNAT початковий сокет входу вийшов із `203.0.113.19`, а наступний API/браузерний сокет транслювався в `203.0.113.21`.',
            'Політика безпеки віддаленого застосунку відхиляє сесійні кукі зі змінною клієнтською IP.'
          ],
          resolution: [
            'Увімкніть `Persistent` (`Host-IP`) у правилі DIPP NAT або створіть окреме одноадресне правило SNAT (`SNAT-PARTNER-PERSIST`) вище загального пулу для чутливих партнерів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Розрахуйте доступну ємність ефемерних портів джерела для однієї вихідної IP проти пулу `/29` при `1x`, `2x`, `4x` і `8x` DIPP-перепідписки та поясніть, чому унікальність 5-кортежу обмежує повторне використання портів, коли тисячі клієнтів звертаються до одного SaaS VIP.',
          a: 'Одна публічна IP надає близько `64,512` ефемерних портів (`~64 тис.` придатних). При `1x` це дає ~64 тис. одночасних потоків усього. При `2x`/`4x`/`8x` PAN-OS може повторно використовувати порт джерела до *різних* цілей `(DstIP:DstPort)` — масштабуючи розподілений трафік до ~128 тис., ~256 тис. або ~512 тис. потоків на IP (а на 4 придатних IP пулу `/29` — понад 1 млн розподілених потоків). Однак правило унікальності 5-кортежу TCP/UDP забороняє двом одночасним потокам ділити однаковий `(NAT-IP, NAT-Port, DstIP, DstPort, Proto)`. Тож коли тисячі клієнтів підключаються до ОДНОГО SaaS VIP (`198.51.100.90:443`), перепідписка дає **нуль** додаткових портів — жорстко впираючись у ~64 тис. на одну NAT IP, якщо не додати більше публічних IP у пул.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте Dynamic IP (`DIP`) із опційним DIPP fallback проти Dynamic IP and Port (`DIPP`) та Persistent DIPP — які застосунки ламаються під не-persistent багатоадресним DIPP?',
          a: 'Dynamic IP (`DIP`) призначає цілу публічну IP 1:1 із пулу без трансляції портів (зберігаючи порти джерела для VoIP/SIP/FTP/IPsec), а `Fallback DIPP` рятує від збою при вичерпанні IP 1:1 шляхом переходу на PAT на вказаній IP. Стандартний багатоадресний `DIPP` розкидає сусідні TCP-сокети одного внутрішнього хоста по різних IP пулу — ламаючи суворі банківські портали, SAML/SSO та CDN-перевірки афінності сесій, які очікують одну й ту саму IP клієнта між паралельними з’єднаннями. `Persistent DIPP` (`Host-IP`) стабільно хешує кожного внутрішнього клієнта на ту саму вихідну публічну IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Як за допомогою CLI PAN-OS (`show running ippool`, `show counter global`, `show session info`) відрізнити справжнє вичерпання портів Source NAT від обмеження швидкості у провайдера або заборон Security Policy?',
          a: 'Виконайте `show running ippool`, щоб перевірити поточну кількість зайнятих та вільних записів DIP/DIPP для кожного правила NAT — вичерпані правила покажуть `0 free` або відмови виділення. Поєднайте це з `show counter global filter delta yes category nat` і `severity drop`: справжнє вичерпання NAT нарощує `flow_nat_dipp_alloc_fail` / `nat_tr_failed` / `flow_nat_no_nat_ip` прямо на Slowpath. Натомість заборони Security Policy нарощують `flow_policy_deny` (із записом `policy-deny` у Traffic Log), а обмеження швидкості провайдером демонструє чисте встановлення сесій (`ACTIVE`) із TCP-ретрансляціями й нульовими лічильниками збоїв алокації NAT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: моделювання багатоадресних пулів DIPP, перепідписки та телеметрії вичерпання NAT',
        objectives: [
          'Налаштувати виділений пул `/29` DIPP окремо від IP інтерфейсу, постійне партнерське SNAT-виключення та правило DIP із DIPP-фолбеком.',
          'Проаналізувати `show running ippool` і `show counter global filter delta yes category nat`.'
        ],
        steps: [
          'Збережіть `baseline-natpool.xml` на ізольованому лабораторному фаєрволі.',
          'Налаштуйте `nat-oversubscription-rate 4x`, правило `SNAT-PARTNER-PERSIST` вище `SNAT-CORP-OUTBOUND`, та `SNAT-VOIP-DIP` із fallback.',
          'Виконайте `commit validate` і перевірте телеметрію пулу через `show running ippool` і `show session info`.',
          'Чисто поверніться до `baseline-natpool.xml` і перевірте порожній `show config diff`.'
        ]
      }
    },
    {
      title: 'Głęboki Source NAT: proporcje DIP vs DIPP, nadsubskrypcja (1x–8x), Persistent DIPP i telemetria wyczerpania',
      designBrief: 'Wyliczaj dokładną pojemność efemerycznych portów DIPP w pulach wyjściowych, bezpiecznie stroić nadsubskrypcję 1x–8x, wdrażaj Persistent DIPP bez psucia symetrii i udowadniaj wyczerpanie NAT w dataplane.',
      overview: 'Wysoko obciążone bramy internetowe, farmy VDI oraz wyjścia proxy regularnie cierpią na tajemnicze przerywane błędy połączeń TCP, gdy tysiące hostów wewnętrznych dzieli jeden publiczny IP w ramach Dynamic IP and Port (DIPP) NAT. Starsi inżynierowie muszą rozumieć dokładne limity przydziału portów dla 5-krotki, sposób ponownego użycia portów przez **nadsubskrypcję DIPP** (`1x`, `2x`, `4x`, `8x`) dla różnych serwerów docelowych, kiedy **Persistent DIPP** (`Host-IP` vs `Host-IP-Port`) ratuje lub psuje bankowość/VoIP oraz jak udowodnić wyczerpanie Source NAT przez `show running ippool` i liczniki globalne.',
      keyConcepts: [
        {
          term: 'Dynamic IP (DIP) vs Dynamic IP and Port (DIPP)',
          detail: '**DIP** przydziela jeden publiczny IP na jednego klienta wewnętrznego (dynamiczna dzierżawa 1:1 z puli bez PAT); po wyczerpaniu wszystkich IP z puli nowe hosty zawodzą, chyba że skonfigurowano `DIPP Fallback`! **DIPP** tłumaczy zarówno IP, jak i port źródłowy (`~64,512` użytecznych portów efemerycznych `1024–65535` na jeden publiczny IP, minus bloki zarezerwowane przez platformę).'
        },
        {
          term: 'Matematyka nadsubskrypcji DIPP (`1x`, `2x`, `4x`, `8x`)',
          detail: 'Ponieważ unikatowość TCP/UDP wymaga unikatowej 5-krotki `(SrcIP, SrcPort, DstIP, DstPort, Proto)`, przetłumaczony `(NAT-IP:Port)` może być używany wielokrotnie jednocześnie, o ile `(DstIP:DstPort)` się różni! Ustawienie DIPP oversubscription (`Device > Setup > Session > Session Settings > DIPP Oversubscription`) na `2x`, `4x` lub `8x` pozwala PAN-OS ponownie użyć każdego portu źródłowego 2, 4 lub 8 razy do **różnych celów IP/port** — mnożąc pojemność z ~64 tys. do ~512 tys. równoczesnych przepływów na jeden publiczny IP (przy zróżnicowanych celach).'
        },
        {
          term: 'Pułapka wąskiego gardła pojedynczego SaaS VIP',
          detail: 'Nadsubskrypcja (`8x`) NIE OBEJDZIE prawa 5-krotki, gdy tysiące użytkowników uderza w **dokładnie ten sam docelowy IP i port** (np. zewnętrzny SaaS VIP `198.51.100.80:443` lub firmowe proxy WWW)! Dwa przepływy do tego samego `(DstIP:443)` nie mogą współdzielić `(NAT-IP:Port)` — ograniczając równoległość do ~64 tys. na jeden publiczny NAT IP niezależnie od nadsubskrypcji. Skalowanie ponad 64 tys. do jednego VIP wymaga dodania wielu IP (pula `/29` lub `/28`) do reguły DIPP NAT.'
        },
        {
          term: 'Persistent DIPP (`Host-IP` vs `Host-IP-Port`)',
          detail: 'Włączany w `Objects > Address` / NAT `Source Address Translation > Dynamic IP and Port > Address Type: Translated Address` -> `Persistent`. Zapewnia odwzorowanie wszystkich sesji hosta `10.10.5.20` na **ten sam wyjściowy publiczny IP** (`Host-IP`) lub spójny port (`Host-IP-Port`) w wieloadresowej puli NAT — niezbędne dla bankowości i SSO weryfikujących spójne źródłowe IP klienta między równoległymi gniazdami HTTPS.'
        },
        {
          term: 'Symmetric NAT vs Endpoint-Independent Mapping (zachowanie portów)',
          detail: 'PAN-OS DIPP domyślnie stosuje dynamiczną alokację portów w stylu symetrycznym; węzły WebRTC/STUN/VoIP wrażliwe na zmianę portów źródłowych wymagają **Static 1:1** lub **DIP (`Dynamic IP` 1:1)** zamiast losowanego PAT.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: kampus VDI na 6 000 stacji za parą PA-5410 A/P kieruje ruch SaaS (`TRUST -> UNTRUST`) przez jeden blok publiczny ISP `/29` (`203.0.113.16/29`: brama `.17`, interfejs zapory `.18`, pula NAT `.19–.22`). Szczytowe obciążenie sięga 110 000 równoczesnych sesji HTTPS — w większości rozproszonych po CDN/SaaS, plus 45 000 połączeń skupionych na jednym zewnętrznym VIP SASE/proxy (`198.51.100.90:443`).',
        'Ścieżki nawigacji w GUI: konfiguruj rozmiary pul NAT i `Dynamic IP and Port` (`Translated Address` zakres `/29`) vs `Dynamic IP` z `Fallback` w `Policies > NAT > <Rule> > Translated Packet`. Dostrajaj globalny współczynnik `DIPP Oversubscription` (`1x`, `2x`, `4x`, `8x`) w `Device > Setup > Session > Session Settings > NAT Oversubscription`.',
        'Pułapka parametru — użycie `Interface Address` zamiast dedykowanej puli NAT + błędna nadsubskrypcja: użycie `interface-address ethernet1/2` przypina CAŁY wychodzący VDI NAT do jednego jedynego IP (`.18`, maks. ~64 tys. połączeń do jednego docelowego IP!), mimo że cztery wolne publiczne IP (`.19–.22`) leżą nieużywane w bloku `/29`. Co gorsza, ustawienie `8x` na platformach o małej pamięci zwiększa narzut przeszukiwania NAT bez jakiejkolwiek pomocy dla przeciążenia jednego VIP!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zapisz `pre-nat-dipp.xml` i sprawdź bieżące zużycie pul NAT (`show running ippool` oraz `show counter global filter category nat`) PRZED zmianą `DIPP Oversubscription` lub edycją aktywnych pul; (2) zmiana globalnego `DIPP Oversubscription` (`1x` -> `4x`) dotyczy NOWYCH alokacji NAT i inaczej dzieli bloki portów na sprzęcie wieloprocesorowym (`PA-5400/7000` przydziela bloki NAT na każdy slot/rdzeń DP!). Nigdy nie nakładaj IP puli NAT z adresem fizycznego interfejsu, chyba że celowo stosujesz interfejsowy PAT.',
        'Deterministyczna procedura rollbacku: (1) jeśli dodanie puli `/29` powoduje odrzucenia po stronie partnerów lub portali SaaS wrażliwych na zmianę źródłowego IP, tymczasowo przypnij cel partnera wyższą regułą pojedynczego IP SNAT (lub włącz `Persistent`) i wykonaj `commit`; (2) jeśli zmiana `DIPP Oversubscription` destabilizuje pamięć DP/alokacje NAT, przywróć `set deviceconfig setting session nat-oversubscription-rate` (lub `load config from pre-nat-dipp.xml`) i wykonaj `commit`.'
      ],
      cliTitles: [
        'Wieloadresowa pula DIPP NAT, zapasowy Dynamic IP i strojenie Persistent / Oversubscription',
        'Telemetria wykorzystania pul NAT, nadsubskrypcji i wyczerpania w CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `show session info` potwierdza `NAT Oversubscription: 4x`. `show running ippool` pokazuje `SNAT-CORP-OUTBOUND` równomiernie przydzielającą porty efemeryczne z zakresu `203.0.113.19-203.0.113.22` przy zdrowym zapasie wolnych portów (`>80% available`) oraz zerowym przyroście liczników `nat_tr_failed` / `flow_nat_dipp_alloc_fail` w `show counter global filter delta yes category nat`.',
      comparisonTable: {
        title: 'Typy pul Source NAT w PAN-OS i granice wyczerpania',
        headers: ['Typ Source NAT', 'Pojemność na jeden publiczny IP', 'Stałość IP między gniazdami', 'Objaw awarii po wyczerpaniu'],
        rows: [
          ['DIP (`Dynamic IP`, 1:1)', '1 host wewnętrzny IP na 1 publiczny IP', 'Tak (1:1 IP na hosta)', 'Całkowity błąd dla kolejnych hostów bez `Fallback DIPP`'],
          ['DIPP (`1x`, jeden IP)', '~64 tys. równoczesnych przepływów łącznie', 'Zawsze jeden IP', '`flow_nat_dipp_alloc_fail` po przekroczeniu ~64 tys. przepływów'],
          ['DIPP (`4x`/`8x`, pula IP)', '~256–512 tys. na IP (różne Dst); ~64 tys. na IP (ten sam Dst:Port)', 'NIE (bez Persistent DIPP / przypiętej reguły)', 'Wyczerpanie portów do jednego SaaS VIP albo zerwanie powinowactwa IP w bankach'],
          ['Static 1:1 SNAT', '1 dedykowany host', '100% deterministyczna', 'Nd. (dedykowane mapowanie 1:1)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy za pojedynczym publicznym IP DIPP zgłaszają losowe timeouty WWW podczas porannej fali logowań, podczas gdy `show session info` wskazuje jedynie 12% zajętości sesji obudowy.',
          causes: [
            'Wyczerpanie portów Source NAT na pojedynczym wyjściowym IP (`203.0.113.18`): >60 000 sesji do jednego IP:443 SASE/proxy/SaaS wyczerpało wszystkie porty efemeryczne tego jednego IP pomimo niskiego obciążenia ogólnego obudowy.',
            'Nadsubskrypcję DIPP pozostawiono na `1x` albo wiele DP podzieliło statyczne bloki portów i jednemu rdzeniowi/slotowi DP zabrakło portów NAT.'
          ],
          resolution: [
            'Uruchom `show running ippool` i `show counter global filter delta yes category nat`, aby potwierdzić przyrost `nat_tr_failed` / `dip_alloc_failed`.',
            'Rozszerz pulę translacji NAT (`203.0.113.19-203.0.113.22`) na wiele publicznych IP (oraz podnieś nadsubskrypcję do `2x`/`4x` dla ogólnego ruchu rozproszonego).'
          ]
        },
        {
          symptom: 'Zewnętrzny portal bankowy lub SAML zrywa sesje użytkowników w trakcie logowania z błędem `IP mismatch / Invalid session token` tuż po rozszerzeniu wychodzącej puli NAT z 1 IP do `/29`.',
          causes: [
            'Bez Persistent DIPP (powinowactwa `Host-IP`) lub wydzielonej jedno-IP reguły SNAT pierwsze gniazdo logowania wyszło z `203.0.113.19`, a kolejne gniazdo API/przeglądarki zostało przetłumaczone na `203.0.113.21`.',
            'Polityka bezpieczeństwa zdalnej aplikacji odrzuca ciasteczka sesyjne przy zmieniającym się IP klienta.'
          ],
          resolution: [
            'Włącz `Persistent` (`Host-IP`) w regule DIPP NAT lub utwórz dedykowaną regułę pojedynczego IP SNAT (`SNAT-PARTNER-PERSIST`) ponad regułą puli dla wrażliwych celów partnerskich.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wylicz dostępną pojemność efemerycznych portów źródłowych na jednym wyjściowym IP vs puli `/29` przy nadsubskrypcji DIPP `1x`, `2x`, `4x` oraz `8x` i wyjaśnij, dlaczego unikatowość 5-krotki ogranicza ponowne użycie portów, gdy tysiące klientów łączą się z jednym SaaS VIP.',
          a: 'Pojedynczy publiczny IP oferuje około `64,512` portów efemerycznych (`~64 tys.` użytecznych). Przy `1x` daje to ~64 tys. równoczesnych przepływów łącznie. Przy nadsubskrypcji `2x`/`4x`/`8x` PAN-OS może ponownie wykorzystać port źródłowy wobec *różnych* celów `(DstIP:DstPort)` — skalując rozproszony ruch do ~128 tys., ~256 tys. lub ~512 tys. przepływów na IP (a przy 4 użytecznych IP z puli `/29` ponad 1 mln przepływów rozproszonych). Jednak reguła unikatowości 5-krotki TCP/UDP zabrania dwóm równoczesnym przepływom współdzielenia tego samego `(NAT-IP, NAT-Port, DstIP, DstPort, Proto)`. Dlatego gdy tysiące klientów łączy się z JEDNYM SaaS VIP (`198.51.100.90:443`), nadsubskrypcja nie daje **żadnych** dodatkowych portów — twardo blokując na ~64 tys. na jeden NAT IP, dopóki nie dodasz kolejnych publicznych IP do puli.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj Dynamic IP (`DIP`) z opcjonalnym zapasem DIPP vs Dynamic IP and Port (`DIPP`) vs Persistent DIPP — które aplikacje psują się pod nie-persistent wieloadresowym DIPP?',
          a: 'Dynamic IP (`DIP`) przydziela cały publiczny IP 1:1 z puli bez translacji portów (zachowując porty źródłowe dla VoIP/SIP/FTP/IPsec), a `Fallback DIPP` zapobiega awarii po wyczerpaniu IP 1:1 poprzez przejście na PAT na wskazanym adresie. Standardowy wieloadresowy `DIPP` rozrzuca kolejne gniazda TCP tego samego hosta po różnych IP puli — psując rygorystyczne portale bankowe, SAML/SSO i kontrole powiązania sesji CDN oczekujące spójnego źródłowego IP klienta między równoległymi połączeniami. `Persistent DIPP` (`Host-IP`) spójnie haszuje każdego klienta na ten sam wychodzący publiczny IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak za pomocą CLI PAN-OS (`show running ippool`, `show counter global`, `show session info`) odróżnić prawdziwe wyczerpanie portów Source NAT od dławienia przepustowości przez ISP lub odrzuceń Security Policy?',
          a: 'Uruchom `show running ippool`, aby sprawdzić bieżące przydzielone vs wolne wpisy DIP/DIPP na regule NAT — wyczerpane reguły wykażą `0 free` lub błędy alokacji. Połącz to z `show counter global filter delta yes category nat` i `severity drop`: prawdziwe wyczerpanie NAT zwiększa `flow_nat_dipp_alloc_fail` / `nat_tr_failed` / `flow_nat_no_nat_ip` bezpośrednio na ścieżce Slowpath. Natomiast odrzucenia Security Policy zwiększają `flow_policy_deny` (z wpisem `policy-deny` w Traffic Log), a ograniczanie przez ISP wykazuje czyste zestawienie sesji (`ACTIVE`) z retransmisjami TCP i zerowymi licznikami błędów alokacji NAT.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: modelowanie wieloadresowych pul DIPP, nadsubskrypcji i telemetrii wyczerpania NAT',
        objectives: [
          'Skonfigurować dedykowaną pulę `/29` DIPP niezależną od IP interfejsu, wyjątek stałego partnera SNAT oraz regułę DIP z zapasem DIPP.',
          'Zbadać `show running ippool` i `show counter global filter delta yes category nat`.'
        ],
        steps: [
          'Zapisz `baseline-natpool.xml` na odizolowanej zaporze laboratoryjnej.',
          'Skonfiguruj `nat-oversubscription-rate 4x`, `SNAT-PARTNER-PERSIST` powyżej `SNAT-CORP-OUTBOUND` oraz `SNAT-VOIP-DIP` z fallbackiem.',
          'Uruchom `commit validate` i zweryfikuj telemetrię puli poleceniami `show running ippool` i `show session info`.',
          'Wykonaj czysty rollback do `baseline-natpool.xml` i sprawdź puste `show config diff`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 10: pan-ha-active-active-splitbrain
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-ha-active-active-splitbrain',
    {
      title: 'Архітектура Active/Active HA: Session Owner проти Setup, Virtual MAC/Floating IP, шлях HA3 і відновлення Split-Brain',
      designBrief: 'Проєктуйте Active/Active HA із розділеними пулами NAT за Device-ID 0/1, режимами Virtual Address проти Floating IP + ECMP, пересиланням пакетів MAC-in-MAC HA3 та безпечними ранбуками відновлення Split-Brain.',
      overview: 'Active/Passive HA чисто покриває понад 95% впроваджень Palo Alto Networks, однак периметри ЦОД із активним L3 ECMP між двома ядерними маршрутизаторами або несиметричними межами провайдерів іноді розгортають **Active/Active HA**. Хибне розуміння **Session Owner** проти **Session Setup** в Active/Active, забутий поділ пулів DIPP NAT за `Device-ID` (`0` проти `1`) або відсутність ізоляції HA1 + HA1-Backup + HA2 Keepalive призводять до важких асиметричних дропів, конфліктів дубльованих IP і хаотичних петель Split-Brain.',
      keyConcepts: [
        {
          term: 'Вибір Session Owner проти Session Setup',
          detail: 'У Active/Active HA **Session Setup** визначає, який фаєрвол виконує Slowpath (пошук NAT/Security Policy) на 1-му пакеті (`First Packet` або `IP Modulo` / `IP Hash`), тоді як **Session Owner** (`Primary Device` або `First Packet`) визначає, який фаєрвол володіє L7 App-ID/Content-ID і станом TCP сесії (`Device-ID 0` Active-Primary або `Device-ID 1` Active-Secondary).'
        },
        {
          term: 'Virtual Address (ARP Load-Sharing) проти Floating IP + L3 ECMP',
          detail: '**Virtual Address (ARP Load-Sharing)** ділить одну адресу шлюзу між обома фаєрволами, видаючи Virtual MAC-и `Device-ID 0` / `Device-ID 1` (`00:1b:17:00:xx:yy`) за алгоритмом `IP Modulo` / `IP Hash`. **Floating IP** надає кожному вузлу окремі фізичні IP для BGP/OSPF L3 ECMP, тоді як плаваючі VIP (`00:1b:17:...`) автоматично переїжджають у разі відмови вузла.'
        },
        {
          term: 'Архітектура пакетного шляху HA1 / HA2 / HA3',
          detail: 'HA1 (TCP/28769/28260) веде керування, синхронізацію конфігурації та вибори (`Active-Primary` проти `Active-Secondary`); HA2 (EtherType `0x7261` або IP/UDP) синхронізує сесії, ARP і IPsec SA; **HA3** (EtherType `0x7262`, інкапсуляція MAC-in-MAC) пересилає асиметричні пакети, що прийшли на не-власника, безпосередньо до Session Owner на Layer 2 для інспекції L7/стану.'
        },
        {
          term: 'Розділені пули NAT за `Device-ID` (`0` проти `1`)',
          detail: 'КРИТИЧНЕ ПРАВИЛО A/A: обидва піри НІКОЛИ не повинні ділити однакові IP пулу DIPP Source NAT! Призначте `NAT-POOL-DEV0` (`203.0.113.20`) із прив’язкою `HA Device Binding: 0` та `NAT-POOL-DEV1` (`203.0.113.21`) із `HA Device Binding: 1` (або Floating IP на Device 0/1), щоб обидва блоки ніколи не видавали однакові кортежі `(SrcIP:SrcPort)` одночасно.'
        },
        {
          term: 'Виявлення та дисципліна відновлення Split-Brain',
          detail: 'Split-Brain виникає, коли HA1 та HA1-Backup рвуться одночасно при живих портах dataplane — обидва вузли одночасно проголошують себе активними й захоплюють Virtual MACs/Floating IPs. `HA2 Keepalive` (`action: split-datapath` або `log-only`) та незалежний out-of-band HA1-Backup (MGT) унеможливлюють колізію двох активних.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: два периметральні PA-5420 ЦОД (`FW-AA-0` Device-ID `0` та `FW-AA-1` Device-ID `1`) працюють під парою eBGP-комутаторів ядра із L3 ECMP (`max-path 2`), де асиметричні вхідні інтернет-відповіді часто потрапляють на `FW-AA-1` для сесій, відкритих через `FW-AA-0`. HA1 (`10.255.1.1/30` <-> `.2`) прокладено прямим патчкордом, HA1-Backup іде через ізольований OOB-комутатор MGT (`10.250.1.10` <-> `.11`), HA2 — на `ethernet1/7`, а HA3 — на виділеному 25G `ethernet1/8` (`Layer 2`).',
        'Шляхи навігації в GUI: налаштовуйте `Active-Active`, `Device ID` (`0`/`1`), `Session Owner`, `Session Setup`, `Virtual Address` і прив’язки `Floating IP` у `Device > High Availability > General` та `Device > High Availability > Active/Active Config`. Прив’язуйте `Device-ID 0/1` до окремих пулів DIPP NAT у `Policies > NAT > Translated Packet` -> `Device Binding`.',
        'Пастка параметра — планування ємності та L2-петля через HA3: (1) Active/Active НЕ подвоює відмовостійку пропускну здатність — кожен вузол має тримати завантаження нижче **40–45% DP CPU** в нормі, щоб один вцілілий вузол витягнув 100% навантаження при відмові; (2) HA3 (`0x7262`) МАЄ бути прямим L2-лінком точка-точка (або виділеним немаршрутизованим VLAN без блокування STP/Mac-flap) — ніколи не простягайте HA3 крізь L3 чи спільні комутатори доступу без перевірки EtherType `0x7262`.',
        'Передумови та попередження про операційний ризик: (1) збережіть `pre-ha-aa.xml` на обох вузлах і перевірте ідентичність версій PAN-OS, Threat/App-ID і ліцензій перед увімкненням HA; (2) ніколи не вмикайте `Preemptive: yes` у продакшн Active/Active чи Active/Passive парах — несправний оптичний трансивер нескінченно перекидатиме володіння та трафік HA3.',
        'Детермінований ранбук відновлення після Split-Brain: якщо обидва фаєрволи повідомляють `Active-Primary` / `active` (`show high-availability state` показує подвійне володіння): (1) підключіться через out-of-band MGT або серійну консоль — НІКОЛИ не відновлюйте крізь in-band dataplane SSH; (2) негайно призупиніть вторинний вузол (`request high-availability state suspend`), щоб зупинити флапінг CAM-таблиць вищестоящих комутаторів; (3) відновіть фізичні канали HA1 + HA1-Backup і перевірте здоров’я `show high-availability control-link statistics` ДО виконання `request high-availability state functional` на призупиненому вузлі; (4) підтвердьте синхронізацію конфігурації/сесій (`show high-availability state-synchronization`) перед поверненням штатного трафіку.'
      ],
      cliTitles: [
        'Налаштування Active/Active HA: Session Owner/Setup, HA1/HA2/HA3 і розділені NAT за Device-ID',
        'Діагностика стану Active/Active HA, Session Owner/Setup, пересилання HA3 та Split-Brain'
      ],
      expected: 'Simulated evidence (offline lab model): `show high-availability state` показує `local-info: active-primary (device-id 0)` і `peer-info: active-secondary (device-id 1)`, `Configuration Sync: synchronized` і `HA3 Link: Up`. `show session id 50122` виводить `ha-session-owner: 0`, навіть коли зворотні пакети зайшли через `device-id 1` та пройшли по `HA3` (`ha_ha3_fwd` стабільно зростає у `show counter global filter delta yes category ha`).',
      comparisonTable: {
        title: 'Параметри проєктування Active/Active HA та компроміси',
        headers: ['Вибір A/A', 'Як іде трафік', 'Переваги', 'Критичне операційне застереження'],
        rows: [
          ['`Primary-Device` Session Owner', 'Device 0 володіє сесіями; Device 1 пересилає через HA3 за потреби', 'Передбачуваний єдиний власник для L7/CTD', 'Додає навантаження на канал HA3, якщо Device 1 приймає більшість трафіку'],
          ['`First-Packet` Session Owner', 'Пристрій, що прийняв 1-й пакет, стає Session Owner', 'Мінімізує пересилання HA3 при симетричних потоках', 'Вимагає розділених пулів NAT (`Device-ID 0` проти `1`) для уникнення колізії PAT'],
          ['Virtual Address (ARP Load-Share)', 'Спільний VIP; ARP відповідає Virtual MAC Device 0/1', 'Працює з L2-комутаторами без BGP/ECMP', 'Потребує симетрії хешу ARP на L2 або пересилання HA3'],
          ['Floating IP + L3 ECMP', 'Фізичні BGP IP + плаваючі VIP мігрують при відмові', 'Чистий L3 ECMP із маршрутизаторами ядра ЦОД', 'Кожен пір потребує унікального BGP router-ID, IP пірингу та прив’язки NAT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Active/Active HA асиметричні TCP-потоки, що повертаються через `FW-AA-1`, тихо відкидаються або дають стрибок затримки, а `show counter global` фіксує `ha_ha3_send_err` чи `flow_tcp_non_syn_drop`.',
          causes: [
            'Фізичний лінк HA3 (`ethernet1/8`) лежить, має невідповідність MTU (MAC-in-MAC додає ~18+ байтів накладних витрат!) або проходить через L2-комутатор, що відкидає EtherType `0x7262`.',
            'Синхронізація сесій HA2 зламалася (`state-synchronization: off`), через що `FW-AA-1` не знав власника сесії на `FW-AA-0`.'
          ],
          resolution: [
            'Забезпечте пряме оптичне/DAC з’єднання або jumbo MTU (>=1530 байтів на транзитному транку комутатора) для HA3 та перевірте `show high-availability data-link statistics`.',
            'Переконайтеся, що `show high-availability state-synchronization` показує `Enabled` і `Synchronized`.'
          ]
        },
        {
          symptom: 'Зовнішні сервери випадково скидають вихідні TCP-з’єднання в Active/Active HA (`duplicate TCP sequence / port collision`).',
          causes: [
            'Обидва `FW-AA-0` і `FW-AA-1` використовували спільне правило DIPP NAT без прив’язки `active-active-device-binding 0` проти `1` — обидва фаєрволи одночасно транслювали різних користувачів на ту саму публічну IP та ефемерний порт!'
          ],
          resolution: [
            'Створіть окремі правила NAT із явною прив’язкою `Device-ID 0` (`203.0.113.20`) та `Device-ID 1` (`203.0.113.21`) або призначте окремі Floating IPs на кожен Device-ID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У Active/Active HA простежте, що відбувається, коли Session Owner (`Device-ID 0`) відрізняється від Session Setup (`Device-ID 1`) — який вузол виконує NAT, App-ID і Content-ID, і як HA3 (EtherType `0x7262`) обробляє асиметричні зворотні пакети?',
          a: 'Коли `Session Setup` відбувається на `Device-ID 1`, саме `Device-ID 1` виконує початковий Slowpath-пошук маршруту/NAT/Security Policy на 1-му пакеті, створює сесію із призначеним власником `Device-ID 0` (`Session Owner`) та синхронізує її по HA2. Увесь подальший L7 App-ID, SSL-дешифрування, інспекція Content-ID та stateful відстеження TCP виконуються виключно на **Session Owner** (`Device-ID 0`). Щоразу, коли асиметричні пакети цього потоку надходять на `Device-ID 1`, він знаходить запис у синхронізованій таблиці, бачить `Owner = 0`, інкапсулює кадр у MAC-in-MAC (`HA3`, EtherType `0x7262`) та пересилає лінком HA3 на `Device-ID 0` для інспекції й відправлення.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте Virtual Address (ARP Load-Sharing) із Floating IP + L3 ECMP в Active/Active HA, включно з тим, чому пули NAT IP обов’язково мають бути розділені між `Device-ID 0` і `Device-ID 1`.',
          a: 'Virtual Address ділить спільний логічний IP шлюзу між двома пристроями, відповідаючи на ARP віртуальним MAC `Device 0` або `Device 1` за `IP Modulo` чи `IP Hash` (ідеально для L2-сегментів без BGP/ECMP). Floating IP + L3 ECMP дає кожному фаєрволу незалежні фізичні/loopback IP для BGP-пірингу, динамічно переносячи плаваючі VIP при відмові (ідеально для маршрутизованого ядра ЦОД). В ОБОХ схемах, якщо `Device 0` і `Device 1` ділитимуть один нерозділений пул DIPP NAT без `Device-ID`, два незалежні dataplane зможуть видати однаковий `(NAT-IP:Port)` різним сесіям до одного сервера — викликаючи миттєві TCP-колізії. Прив’язка окремих NAT IP (`Device-ID 0` проти `1`) гарантує неперетинні простори портів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому під час інциденту Split-Brain (`обидва піри активні`) критично важливо відновити та перевірити HA1, HA1-Backup і HA2 Keepalive ДО зняття призупинення із вторинного вузла?',
          a: 'Якщо інженер одразу зніме призупинення або перезавантажить вузол, поки обидва канали HA1 і HA1-Backup усе ще фізично розірвані, пристрій завантажиться ізольованим, не побачить heartbeat по HA1, миттєво оголосить себе `Active` і спричинить повторний одночасний конфлікт Virtual MAC/Floating IP та флапінг CAM-таблиць комутаторів. Спершу потрібно призупинити один вузол через OOB MGT/консоль, полагодити та перевірити `show high-availability control-link statistics` на ОБОХ HA1 і HA1-Backup, і ЛИШЕ ПОТІМ перевести призупинений вузол у `functional`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: прив’язка NAT за Device-ID в Active/Active та тренування відновлення Split-Brain',
        objectives: [
          'Налаштувати параметри A/A HA (`Device-ID 0`, `HA3`, `split-datapath` keepalive і розділені за Device-ID пули NAT).',
          'Відпрацювати OOB-призупинення при Split-Brain, валідацію HA1 та безпечне повернення в роботу.'
        ],
        steps: [
          'Збережіть `baseline-ha.xml` на обох лабораторних вузлах VM-Series або апаратних шасі.',
          'Налаштуйте `mode active-active`, `ha1`, `ha1-backup`, `ha2`, `ha3` і `SNAT-OUT-DEV0` / `SNAT-OUT-DEV1` із явною прив’язкою `active-active-device-binding`.',
          'Перевірте `show high-availability all`, `show high-availability state-synchronization` і `show counter global filter delta yes category ha`.',
          'Симулюйте контрольоване призупинення (`request high-availability state suspend`) на вторинному вузлі, перевірте одноосібне володіння, статистику HA1, поверніть `functional` та відкотіться чисто до `baseline-ha.xml`.'
        ]
      }
    },
    {
      title: 'Architektura Active/Active HA: Session Owner vs Setup, Virtual MAC/Floating IP, ścieżka HA3 i odzyskiwanie ze Split-Brain',
      designBrief: 'Projektuj Active/Active HA z rozdzielonymi pulami NAT dla Device-ID 0/1, trybami Virtual Address vs Floating IP + ECMP, przekazywaniem MAC-in-MAC HA3 oraz bezpiecznymi runbookami odzyskiwania ze Split-Brain.',
      overview: 'Active/Passive HA obsługuje czysto ponad 95% wdrożeń Palo Alto Networks, lecz krawędzie centrów danych z aktywnym L3 ECMP między dwoma routerami rdzeniowymi lub niesymetrycznymi łączami ISP wdrażają niekiedy **Active/Active HA**. Błędne zrozumienie **Session Owner** vs **Session Setup** w Active/Active, zapomnienie o rozdzieleniu pul DIPP NAT na `Device-ID` (`0` vs `1`) lub brak izolacji HA1 + HA1-Backup + HA2 Keepalive prowadzi do poważnych odrzuceń asymetrycznych, konfliktów zduplikowanych IP i chaotycznych pętli Split-Brain.',
      keyConcepts: [
        {
          term: 'Elekcja Session Owner vs Session Setup',
          detail: 'W Active/Active HA **Session Setup** wskazuje, która zapora wykonuje Slowpath (przeszukanie NAT/Security Policy) na 1. pakiecie (`First Packet` lub `IP Modulo` / `IP Hash`), podczas gdy **Session Owner** (`Primary Device` lub `First Packet`) decyduje, która zapora jest właścicielem L7 App-ID/Content-ID i stanowego przetwarzania TCP (`Device-ID 0` Active-Primary lub `Device-ID 1` Active-Secondary).'
        },
        {
          term: 'Virtual Address (ARP Load-Sharing) vs Floating IP + L3 ECMP',
          detail: '**Virtual Address (ARP Load-Sharing)** współdzieli jeden adres IP bramy między dwiema zaporami, odpowiadając Virtual MAC-ami `Device-ID 0` / `Device-ID 1` (`00:1b:17:00:xx:yy`) zgodnie z `IP Modulo` / `IP Hash`. **Floating IP** daje każdemu węzłowi własne fizyczne IP do BGP/OSPF L3 ECMP, podczas gdy pływające VIP (`00:1b:17:...`) migrują automatycznie po awarii jednostki.'
        },
        {
          term: 'Architektura ścieżki pakietów HA1 / HA2 / HA3',
          detail: 'HA1 (TCP/28769/28260) obsługuje sterowanie, synchronizację konfiguracji i elekcję (`Active-Primary` vs `Active-Secondary`); HA2 (EtherType `0x7261` lub IP/UDP) synchronizuje sesje, ARP i IPsec SA; **HA3** (EtherType `0x7262`, enkapsulacja MAC-in-MAC) przesyła asymetryczne pakiety docierające do nie-właściciela bezpośrednio do Session Owner w warstwie L2 na inspekcję L7/stanu.'
        },
        {
          term: 'Rozdzielone pule NAT według `Device-ID` (`0` vs `1`)',
          detail: 'KRYTYCZNA ZASADA A/A: obaj partnerzy NIE MOGĄ nigdy współdzielić identycznych adresów IP puli DIPP Source NAT! Przypisz `NAT-POOL-DEV0` (`203.0.113.20`) z `HA Device Binding: 0` oraz `NAT-POOL-DEV1` (`203.0.113.21`) z `HA Device Binding: 1` (lub Floating IP per Device 0/1), aby obie jednostki nigdy nie przydzieliły identycznej pary `(SrcIP:SrcPort)` jednocześnie.'
        },
        {
          term: 'Wykrywanie i dyscyplina odzyskiwania ze Split-Brain',
          detail: 'Split-Brain występuje, gdy HA1 oraz HA1-Backup padną jednocześnie przy działających portach dataplane — obie jednostki jednocześnie ogłaszają przejęcie Virtual MACów/Floating IP. `HA2 Keepalive` (`action: split-datapath` lub `log-only`) oraz niezależne połączenie OOB HA1-Backup (MGT) zapobiegają podwójnej aktywności.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: para brzegowych PA-5420 w centrum danych (`FW-AA-0` Device-ID `0` i `FW-AA-1` Device-ID `1`) pracuje pod parą przełączników rdzeniowych eBGP z L3 ECMP (`max-path 2`), gdzie asymetryczne powroty z Internetu często wchodzą na `FW-AA-1` dla sesji zestawionych przez `FW-AA-0`. HA1 (`10.255.1.1/30` <-> `.2`) biegnie kablem bezpośrednim, HA1-Backup przez izolowany przełącznik OOB MGT (`10.250.1.10` <-> `.11`), HA2 na `ethernet1/7`, a HA3 na dedykowanym łączu 25G `ethernet1/8` (`Layer 2`).',
        'Ścieżki nawigacji w GUI: konfiguruj `Active-Active`, `Device ID` (`0`/`1`), `Session Owner`, `Session Setup`, `Virtual Address` oraz powiązania `Floating IP` w `Device > High Availability > General` oraz `Device > High Availability > Active/Active Config`. Przypisuj `Device-ID 0/1` do osobnych pul DIPP NAT w `Policies > NAT > Translated Packet` -> `Device Binding`.',
        'Pułapka parametru — wymiarowanie pojemności i pętla L2 na HA3: (1) Active/Active NIE podwaja bezpiecznej przepustowości zapory — każda jednostka musi pracować poniżej **40–45% DP CPU** normalnie, aby ocalała jednostka udźwignęła 100% obciążenia po awarii; (2) HA3 (`0x7262`) MUSI być bezpośrednim łączem L2 punkt-punkt (lub dedykowanym nieroutowanym VLAN-em bez blokowania STP/Mac-flap) — nigdy nie puszczaj HA3 przez routowane przeskoki L3 lub współdzielone switche dostępowe bez weryfikacji przekazywania EtherType `0x7262`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zapisz `pre-ha-aa.xml` na obu węzłach i potwierdź identyczną wersję PAN-OS, zawartość Threat/App-ID i licencje przed włączeniem HA; (2) nigdy nie włączaj `Preemptive: yes` w produkcyjnych parach Active/Active ani Active/Passive — niestabilny moduł optyczny wywoła niekończące się odbieranie własności i oscylację HA3.',
        'Deterministyczny runbook odzyskiwania ze Split-Brain: jeśli obie zapory raportują `Active-Primary` / `active` (`show high-availability state` wykazuje podwójne przejęcie): (1) połącz się przez OOB MGT lub konsolę szeregową — NIGDY nie prowadź odzyskiwania przez in-band dataplane SSH; (2) natychmiast zawieś węzeł zapasowy (`request high-availability state suspend`), aby zatrzymać oscylację tablic CAM na switchach nadrzędnych; (3) napraw fizyczne łącza HA1 + HA1-Backup i potwierdź zdrowie `show high-availability control-link statistics` PRZED wydaniem `request high-availability state functional` na zawieszonym węźle; (4) potwierdź synchronizację konfiguracji/sesji (`show high-availability state-synchronization`) przed przywróceniem pełnego ruchu.'
      ],
      cliTitles: [
        'Konfiguracja Active/Active HA: Session Owner/Setup, HA1/HA2/HA3 i rozdzielony NAT Device-ID',
        'Diagnostyka stanu Active/Active HA, Session Owner/Setup, przekazywania HA3 i Split-Brain'
      ],
      expected: 'Simulated evidence (offline lab model): `show high-availability state` wyświetla `local-info: active-primary (device-id 0)` i `peer-info: active-secondary (device-id 1)`, `Configuration Sync: synchronized` oraz `HA3 Link: Up`. `show session id 50122` zwraca `ha-session-owner: 0` nawet wtedy, gdy pakiety powrotne weszły na `device-id 1` i przeszły przez `HA3` (`ha_ha3_fwd` narasta w `show counter global filter delta yes category ha`).',
      comparisonTable: {
        title: 'Parametry projektowe Active/Active HA i kompromisy',
        headers: ['Wybór A/A', 'Przebieg ruchu', 'Zalety', 'Krytyczne zastrzeżenie operacyjne'],
        rows: [
          ['`Primary-Device` Session Owner', 'Device 0 jest właścicielem sesji; Device 1 wysyła przez HA3 w razie potrzeby', 'Przewidywalny jeden właściciel dla L7/CTD', 'Dodaje obciążenie na łączu HA3, gdy Device 1 odbiera większość pakietów'],
          ['`First-Packet` Session Owner', 'Jednostka odbierająca pakiet 1 zostaje Session Ownerem', 'Minimalizuje przeskoki HA3 przy przepływach symetrycznych', 'Wymaga rozdzielonych pul NAT (`Device-ID 0` vs `1`), by uniknąć kolizji PAT'],
          ['Virtual Address (ARP Load-Share)', 'Wspólny VIP; ARP zwraca Virtual MAC Device 0/1', 'Działa z przełącznikami L2 bez BGP/ECMP', 'Wymaga symetrii hasha ARP w L2 lub przekazywania HA3'],
          ['Floating IP + L3 ECMP', 'Fizyczne IP BGP + pływające VIP migrują przy awarii', 'Czysty L3 ECMP z routerami rdzenia DC', 'Każdy węzeł wymaga osobnego BGP router-ID, IP sąsiedztwa oraz powiązania NAT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W Active/Active HA asymetryczne przepływy TCP wracające przez `FW-AA-1` giną po cichu lub generują skoki opóźnień, a `show counter global` wskazuje `ha_ha3_send_err` lub `flow_tcp_non_syn_drop`.',
          causes: [
            'Fizyczne łącze HA3 (`ethernet1/8`) leży, ma niezgodne MTU (MAC-in-MAC dokłada ~18+ bajtów narzutu!) albo przechodzi przez switch L2 odrzucający EtherType `0x7262`.',
            'Synchronizacja sesji HA2 zawiodła (`state-synchronization: off`), przez co `FW-AA-1` nie znał właściciela sesji na `FW-AA-0`.'
          ],
          resolution: [
            'Zapewnij bezpośrednie połączenie światłowodowe/DAC lub jumbo MTU (>=1530 bajtów na pośrednim trunku switcha) dla HA3 i sprawdź `show high-availability data-link statistics`.',
            'Zweryfikuj, czy `show high-availability state-synchronization` zgłasza `Enabled` i `Synchronized`.'
          ]
        },
        {
          symptom: 'Zewnętrzne serwery losowo resetują wychodzące połączenia TCP użytkowników w Active/Active HA (`duplicate TCP sequence / port collision`).',
          causes: [
            'Oba węzły `FW-AA-0` i `FW-AA-1` współdzieliły tę samą regułę DIPP NAT bez `active-active-device-binding 0` vs `1` — obie zapory jednocześnie tłumaczyły różnych użytkowników na dokładnie ten sam publiczny IP i efemeryczny port!'
          ],
          resolution: [
            'Utwórz oddzielne reguły NAT powiązane z `Device-ID 0` (`203.0.113.20`) oraz `Device-ID 1` (`203.0.113.21`) lub przypisz osobne Floating IPs do każdego Device-ID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W Active/Active HA prześledź, co dzieje się, gdy Session Owner (`Device-ID 0`) różni się od Session Setup (`Device-ID 1`) — która jednostka realizuje NAT, App-ID i Content-ID, oraz jak HA3 (EtherType `0x7262`) obsługuje asymetryczne pakiety powrotne?',
          a: 'Gdy `Session Setup` zachodzi na `Device-ID 1`, to `Device-ID 1` wykonuje wstępny Slowpath routingu/NAT/Security Policy na pakiecie 1, zakłada sesję ze wskazanym właścicielem `Device-ID 0` (`Session Owner`) i synchronizuje wpis przez HA2. Całe późniejsze L7 App-ID, deszyfrowanie SSL, inspekcja Content-ID i stanowe śledzenie TCP odbywają się wyłącznie na **Session Ownerze** (`Device-ID 0`). Ilekroć asymetryczne pakiety tego przepływu trafią na `Device-ID 1`, sprawdza on zsynchronizowaną tablicę, widzi `Owner = 0`, zamyka ramkę w MAC-in-MAC (`HA3`, EtherType `0x7262`) i przesyła ją łączem HA3 do `Device-ID 0` na inspekcję i wyjście.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj Virtual Address (ARP Load-Sharing) z Floating IP + L3 ECMP w Active/Active HA, w tym konieczność rozdzielenia pul NAT IP między `Device-ID 0` i `Device-ID 1`.',
          a: 'Virtual Address współdzieli jedną logiczną bramę IP między jednostkami, odpowiadając na ARP adresami Virtual MAC `Device 0` lub `Device 1` zgodnie z `IP Modulo` lub `IP Hash` (idealne dla sieci L2 bez BGP/ECMP). Floating IP + L3 ECMP daje każdej zaporze osobne fizyczne/loopbackowe IP do sąsiedztwa BGP, dynamicznie migrując pływające VIP po awarii (idealne dla routowanych rdzeni DC). W OBU modelach, jeśli `Device 0` i `Device 1` współdzielą jedną nierozdzieloną pulę DIPP NAT bez `Device-ID`, dwie niezależne płaszczyzny danych mogą przydzielić ten sam `(NAT-IP:Port)` różnym sesjom do tego samego serwera — powodując natychmiastowe kolizje TCP. Przypisanie osobnych IP NAT (`Device-ID 0` vs `1`) gwarantuje rozłączne pule portów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego podczas incydentu Split-Brain (`obie zapory aktywne`) naprawienie i weryfikacja HA1, HA1-Backup i HA2 Keepalive PRZED odwieszeniem węzła zapasowego są kluczowe dla uniknięcia drugiej oscylacji tablic CAM?',
          a: 'Jeśli inżynier natychmiast odwiesi lub zrestartuje jednostkę, podczas gdy łącza HA1 oraz HA1-Backup nadal są fizycznie przerwane, powracająca zapora uruchomi się w izolacji, nie wykryje sygnałów heartbeat na HA1, natychmiast awansuje na `Active` — wywołując drugi jednoczesny konflikt Virtual MAC/Floating IP i oscylację tablic CAM na przełącznikach. Należy zawiesić jedną jednostkę przez OOB MGT/konsolę, naprawić i zweryfikować `show high-availability control-link statistics` na OBU łączach HA1 i HA1-Backup, a DOPIERO POTEM przywrócić zawieszony węzeł do stanu `functional`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: powiązanie NAT per Device-ID w Active/Active i ćwiczenie odzyskiwania ze Split-Brain',
        objectives: [
          'Skonfigurować parametry A/A HA (`Device-ID 0`, `HA3`, `split-datapath` keepalive i rozdzielone po Device-ID pule NAT).',
          'Przećwiczyć zawieszenie OOB przy Split-Brain, walidację HA1 i bezpieczne przywrócenie pracy.'
        ],
        steps: [
          'Zapisz `baseline-ha.xml` na obu laboratoryjnych jednostkach VM-Series/sprzętowych.',
          'Skonfiguruj `mode active-active`, `ha1`, `ha1-backup`, `ha2`, `ha3` oraz `SNAT-OUT-DEV0` / `SNAT-OUT-DEV1` z jawnym `active-active-device-binding`.',
          'Zweryfikuj `show high-availability all`, `show high-availability state-synchronization` oraz `show counter global filter delta yes category ha`.',
          'Zasymuluj kontrolowane zawieszenie (`request high-availability state suspend`) na jednostce zapasowej, potwierdź przejęcie przez pojedynczy węzeł i statystyki HA1, przywróć `functional` oraz wykonaj czysty rollback do `baseline-ha.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 11: pan-panorama-templates-stacks
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-panorama-templates-stacks',
    {
      title: 'Масштабування Panorama: пріоритет Template Stack, затінення Pre/Post Device Group і конфлікти Push',
      designBrief: 'Структуруйте корпоративне керування Panorama із безконфліктними шарами Template Stack, успадкуванням Pre/Post-Rules у Device Groups, дисципліною перевизначення об’єктів і детермінованим відновленням збоїв Push.',
      overview: 'Panorama керує сотнями й тисячами NGFW, розділяючи конфігурацію на **Templates / Template Stacks** (вкладки `Network` + `Device`) і **Device Groups** (вкладки `Policies` + `Objects`). Коли флот зростає між регіонами, збої стаються, коли інженери плутають пріоритет перевизначення зверху вниз у Template Stack, випадково натискають `Force Template Values`, дозволяють батьківським `Pre-Rules` затінювати дочірні винятки або допускають колізії імен об’єктів (`Disable Override` проти `Allow Override`) між рівнями Device Group.',
      keyConcepts: [
        {
          term: 'Пріоритет зверху вниз у Template Stack і змінні (`$var`)',
          detail: 'Template Stack нашаровує кілька шаблонів у впорядкованому списку (напр., 1. `TPL-SITE-SPECIFIC`, 2. `TPL-REGION-EU`, 3. `TPL-CORP-BASE`). Коли два шаблони задають однаковий скалярний параметр (напр., основний NTP чи профіль паролів MGT), перемагає **найвищий** шаблон у списку стека! Неперетинні елементи списків (окремі інтерфейси чи зони) об’єднуються. Змінні шаблону (`$eth1_2_ip`, `$bgp_asn`) параметризують унікальні значення на кожному фаєрволі всередині спільних шаблонів.'
        },
        {
          term: 'Локальне перевизначення на фаєрволі (зелено-оранжева шестерня) проти `Force Template Values`',
          detail: 'Локально змінені налаштування на NGFW перевизначають значення Panorama Template (позначаються подвійною оранжево-зеленою шестернею). Натискання **Force Template Values** під час `Commit and Push` видаляє ВСІ локальні перевизначення Network/Device на цьому пристрої — стираючи будь-який екстрений локальний статичний маршрут, IP інтерфейсу чи Service Route!'
        },
        {
          term: 'Ієрархія Device Group (`Shared -> Parent -> Child`)',
          detail: 'Політики Security, NAT, Decryption і DoS оцінюються суворо в такому порядку: `Shared Pre-Rules` -> `Parent DG Pre-Rules` -> `Child DG Pre-Rules` -> `Local Firewall Rules` -> `Child DG Post-Rules` -> `Parent DG Post-Rules` -> `Shared Post-Rules` -> `Default Rules` (`intrazone`/`interzone`).'
        },
        {
          term: 'Затінення Pre-Rule проти Post-Rule і колізії об’єктів',
          detail: 'Широке `Pre-Rule` у `Shared` або `Parent DG` (напр., загальне `Allow` або `Deny category`) **затінює** кожне дочірнє `Child DG` `Pre-Rule` і `Local` правило нижче! Так само, якщо Address Object `SVR-APP` у `Shared` не має `Disable Override`, дочірня `Child DG`, перевизначивши `SVR-APP`, змінить сенс центральних правил, якщо `Disable Override` не закріплено суворо.'
        },
        {
          term: 'Commit to Panorama проти Push to Devices (`Commit and Push`)',
          detail: '`Commit to Panorama` перевіряє й фіксує зміни ЛИШЕ в локальній базі Panorama. `Push to Devices` (або комбінований `Commit and Push`) зливає XML Device Group + Template Stack із локальною конфігурацією кожного цільового фаєрволу й запускає перевірку dataplane на кожному пристрої.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: глобальне підприємство керує 40 фаєрволами PA-Series з Active/Passive пари Panorama (`M-600`). Ієрархія охоплює `Shared` -> `DG-EMEA` / `DG-AMER` -> `DG-PLANT-MUNICH` / `DG-HQ-WARSAW`, разом зі стеком шаблонів `STACK-PLANT-MUNICH` (`1. TPL-MODEL-PA1410`, `2. TPL-EMEA-NET`, `3. TPL-GLOBAL-BASE`).',
        'Шляхи навігації в GUI: будуйте шаблони та стеки в `Panorama > Templates` (користуйтеся вкладкою перегляду стека `View Effective Configuration` перед push!). Будуйте ієрархію Device Group у `Panorama > Device Groups` і задавайте Pre/Post-правила в `Policies > Security > Pre Rules / Post Rules` із потрібним DG у верхньому лівому списку. Запускайте розсилку через `Commit > Commit and Push > Edit Selections` (`Device Groups`, `Templates`, `Include Device and Network Templates`).',
        'Пастка параметра — `Share Unused Address and Service Objects` та `Push Scope`: розсилка величезної бази об’єктів `Shared` на компактні філіальні PA-440 може переповнити ліміт об’єктів, якщо не вимкнути `Share Unused Address and Service Objects with Devices` (`Panorama > Setup > Management > Panorama Settings`), щоб фаєрволи отримували лише об’єкти, задіяні в правилах їхньої Device Group.',
        'Передумови та попередження про операційний ризик: (1) завжди переконайтеся в `Panorama > Managed Devices > Summary`, що пристрої мають `Connected: Yes`, узгоджену версію контенту Apps & Threats і чистий `Config Sync: In Sync` ДО розсилки змін; (2) НІКОЛИ не встановлюйте `Force Template Values` під час масового push без аудиту всіх локальних перевизначень — один клік може одночасно обірвати локальні MGT-маршрути чи Service Routes у 40 локаціях! Завжди спочатку виконуйте push на пілотні/канаркові фаєрволи (`Edit Selections -> Pilot DG/Device`), а не на весь флот.',
        'Детермінована процедура відкату (Rollback): (1) на Panorama, якщо невдалий `Commit and Push` порушив роботу регіону, відкрийте `Panorama > Config Audit` або `Manage Configuration` -> відкотіть Panorama до попереднього Commit ID (`Revert to Version`), виконайте `Commit to Panorama` і пушніть ЛИШЕ на уражену Device Group / Template Stack; (2) якщо Panorama сама втратила зв’язок із ізольованим фаєрволом після невдалого push, увійдіть на фаєрвол напряму по OOB MGT, запустіть `load config from <last-good>` або виправте локальне перевизначення та відновіть контроль Panorama.'
      ],
      cliTitles: [
        'Нашарування Template Stack у Panorama, змінні та Pre/Post-правила Device Group',
        'Перевірка зведеної політики Panorama, джерел стека і завдань Push на фаєрволі'
      ],
      expected: 'Simulated evidence (offline lab model): `show panorama-status` на керованому філіальному фаєрволі показує `Connected: yes` і `HA state: synchronized`. `show config pushed-template` демонструє `$wan_ip` розв’язаним у `198.51.100.14/30`, де `TPL-MODEL-PA1410` перекриває `TPL-GLOBAL-BASE` у конфліктних скалярних полях. `show config merged` виводить `BLOCK-EDL-SANCTIONED` (`Shared Pre-Rule`) вище `ALLOW-PLANT-SCADA` (`Child Pre-Rule`) і `LOG-INTERZONE-FALLBACK` (`Shared Post-Rule`).',
      comparisonTable: {
        title: 'Контейнери конфігурації Panorama та правила пріоритету',
        headers: ['Конструкція Panorama', 'Керована сфера', 'Хто перемагає при конфлікті', 'Типова продакшн-пастка'],
        rows: [
          ['Template Stack', 'Network + Device (VR, Zones, NTP, Syslog)', 'Local FW Override > Верхній шаблон > Нижній шаблон', '`Force Template Values` мовчки стирає аварійні локальні перевизначення'],
          ['Template Variables (`$var`)', 'Відмінності IP/ASN/інтерфейсів на пристроях', 'Значення пристрою > Stack default > Template default', 'Пропущена прив’язка змінної на 1 пристрої зриває масовий push'],
          ['Device Group Pre-Rules', 'Верхньопріоритетні політики security/NAT/decrypt', 'Shared -> Parent DG -> Child DG -> Local', 'Широке Parent Pre-Rule затінює винятки Child DG нижче'],
          ['Device Group Post-Rules', 'Базові резервні / глобальні правила логування', 'Оцінюються ПІСЛЯ Local FW Rules (Child -> Parent -> Shared)', 'Розміщення критичних заборон у Post-Rules дозволяє локальним Allow їх оминути']
        ]
      },
      troubleshooting: [
        {
          symptom: '`Commit and Push` у Panorama успішно проходить на 37 фаєрволах, але падає на 3 філіальних пристроях із помилкою `Validation Error: interface ethernet1/2 in zone UNTRUST does not exist in template`.',
          causes: [
            'Ці 3 філіальні пристрої — інша модель (PA-820/PA-440) чи мають локальні перевизначення інтерфейсів (`ethernet1/4` замість `ethernet1/2`), або на рівні Device не заповнено змінну шаблону (`$wan_iface`).',
            'На цільових фаєрволах інша версія PAN-OS або Apps & Threats без App-ID, на який посилається `Shared` Pre-Rule.'
          ],
          resolution: [
            'Виконайте `show jobs id <JOB_ID>` на Panorama, щоб побачити точний серійний номер пристрою та рядок помилки схеми.',
            'Заповніть пропущені змінні у `Panorama > Templates > Template Stack > Variables` (або винесіть специфічні порти моделі в шаблон `TPL-MODEL-*` на Позицію 1 стека) й виконайте push ЛИШЕ на 3 проблемні пристрої.'
          ]
        },
        {
          symptom: 'Адміністратор додає правило-виняток Allow у `DG-PLANT-MUNICH` Pre-Rules, коміт і push проходять чисто, але Traffic Logs усе одно показують блокування правилом із `Shared`.',
          causes: [
            'Ширше правило Deny/Drop міститься в `Shared Pre-Rules` або `DG-EMEA Pre-Rules`, які завжди оцінюються РАНІШЕ за `DG-PLANT-MUNICH Pre-Rules`!',
            'Або правило було розміщене в `Post-Rules` замість `Pre-Rules` і опинилося нижче за локальну/батьківську заборону.'
          ],
          resolution: [
            'Перегляньте `show config merged` на цільовому фаєрволі або в Panorama `Policy > Security > Preview Rules` (обравши `DG-PLANT-MUNICH`) точний зведений порядок зверху вниз.',
            'Звузьте сферу дії батьківського Pre-Rule або перенесіть глобальний блок, що допускає винятки, із відповідним вирівнюванням порядку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Усередині Panorama Template Stack, якщо `Template-Regional` (позиція 2) і `Template-Base` (позиція 3) обидва визначають NTP-сервер та статичний маршрут у Virtual Router, яке значення переможе — і як локальне перевизначення на фаєрволі взаємодіє з push стека?',
          a: 'У Template Stack **вищий пріоритет має менший номер позиції (верх списку)**: `Template-Regional` (позиція 2) перекриває `Template-Base` (позиція 3) для скалярних конфліктів на кшталт основного NTP-сервера, тоді як окремі статичні маршрути в тому самому Virtual Router об’єднуються, якщо не збігаються їхні імена (при збігу імен перемагає позиція 2). Проте будь-яке налаштування, перевизначене локально на фаєрволі (`зелено-оранжева шестерня`), завжди перемагає весь Template Stack під час звичайних push — ОКРІМ випадку, коли адмін позначить `Force Template Values`, що безповоротно стирає всі локальні перевизначення на пристрої.',
          difficulty: 'Principal'
        },
        {
          q: 'Простежте повний стек оцінки Device Group крізь `Shared`, `Parent DG` та `Child DG` (`Pre-Rules` проти `Local Rules` проти `Post-Rules`) і поясніть, чому налаштування перевизначення об’єктів (`Disable Override`) запобігає дрейфу політик.',
          a: 'Фаєрволи оцінюють зведені політики суворо зверху вниз: `Shared Pre-Rules` -> `Parent DG Pre-Rules` -> `Child DG Pre-Rules` -> `Local Firewall Rules` -> `Child DG Post-Rules` -> `Parent DG Post-Rules` -> `Shared Post-Rules` -> `Default Rules`. Оскільки `Shared Pre-Rules` розташовані на самому верху, широке правило `Shared` затінює будь-який дочірній виняток нижче. Якщо об’єкт у `Shared` не має `Disable Override`, адміністратор дочірньої DG може локально перевизначити затверджений об’єкт (`CORP-SIEM` чи `TRUSTED-PARTNER`), непомітно змінюючи обсяг глобального Pre-Rule.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розв’язати конфлікт `Commit and Push` у Panorama, коли 90% регіонального флоту фаєрволів успішно оновилися, а три майданчики впали на валідації, не залишивши стан політик назавжди роз’єднаним?',
          a: 'Спершу перегляньте `show jobs id <JOB_ID>` на Panorama для ізоляції точної помилки схеми, змінної чи версії контенту на 3 проблемних фаєрволах (ніколи наосліп не тисніть `Force Template Values` на всьому флоті!). По-друге, перевірте паритет динамічного контенту Apps & Threats на цих 3 пристроях (`Panorama > Device Deployment > Dynamic Updates`), заповніть відсутні `$variables` чи прив’язки апаратних інтерфейсів у шаблоні моделі та запустіть точковий `Push Scope` ЛИШЕ на ці 3 пристрої (`Edit Selections -> Devices`), доки `Panorama > Managed Devices` не підтвердить 100% `In Sync` across fleet.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: перевірка пріоритету Template Stack у Panorama і зведеного порядку правил',
        objectives: [
          'Підтвердити скалярний пріоритет верхнього шаблону в 3-шаровому Template Stack і простежити порядок `show config merged` між `Pre-Rules`, `Local` та `Post-Rules`.',
          'Відпрацювати точковий Push Scope на один пристрій без `Force Template Values`.'
        ],
        steps: [
          'Проаналізуйте лабораторний Panorama Template Stack (`View Effective Configuration` або структуру XML), де `TPL-MODEL` стоїть вище `TPL-REGION`, а той — вище `TPL-BASE` із перетинними NTP IP.',
          'Задайте змінну `$wan_ip` для симульованого серійного номера пристрою та перевірте успішну валідацію.',
          'Виконайте `show config pushed-shared-policy`, `show config pushed-template` і `show config merged` на лабораторному NGFW для простеження порядку правил.',
          'Задокументуйте точний шлях відкату через `Panorama > Config Audit` + точковий відкат Device Group.'
        ]
      }
    },
    {
      title: 'Skalowanie Panorama: priorytet Template Stack, przesłanianie Pre/Post w Device Group i konflikty Push',
      designBrief: 'Projektuj korporacyjne środowiska Panorama z bezkonfliktowym układaniem warstw Template Stack, dziedziczeniem Pre/Post-Rules w Device Group, dyscypliną nadpisywania obiektów i deterministycznym naprawianiem błędów Push.',
      overview: 'Panorama zarządza setkami lub tysiącami NGFW, dzieląc konfigurację na **Templates / Template Stacks** (zakładki `Network` + `Device`) oraz **Device Groups** (zakładki `Policies` + `Objects`). Gdy flota rośnie między regionami, awarie wybuchają, gdy inżynierowie mylą odgórny priorytet nadpisywania w Template Stack, przypadkowo klikają `Force Template Values`, pozwalają nadrzędnym `Pre-Rules` przesłaniać wyjątki podrzędne albo dopuszczają kolizje nazw obiektów (`Disable Override` vs `Allow Override`) między poziomami Device Group.',
      keyConcepts: [
        {
          term: 'Odgórny priorytet Template Stack oraz zmienne (`$var`)',
          detail: 'Template Stack nakłada wiele szablonów na uporządkowanej liście (np. 1. `TPL-SITE-SPECIFIC`, 2. `TPL-REGION-EU`, 3. `TPL-CORP-BASE`). Gdy dwa szablony definiują ten sam parametr skalarny (np. główny NTP lub profil haseł MGT), wygrywa **najwyższy** szablon na liście stosu! Rozłączne elementy list (osobne interfejsy lub strefy) łączą się. Zmienne szablonu (`$eth1_2_ip`, `$bgp_asn`) parametryzują unikatowe wartości per zapora w ramach wspólnych szablonów.'
        },
        {
          term: 'Lokalne nadpisanie na zaporze (ikona zielono-pomarańczowej zębatki) vs `Force Template Values`',
          detail: 'Lokalnie zmodyfikowane ustawienia na NGFW nadpisują wartości z Panorama Template (oznaczone dzieloną zielono-pomarańczową zębatką). Zaznaczenie **Force Template Values** przy `Commit and Push` usuwa WSZYSTKIE lokalne nadpisania Network/Device na tej jednostce — kasując każdą awaryjną lokalną trasę statyczną, IP interfejsu czy Service Route!'
        },
        {
          term: 'Hierarchia Device Group (`Shared -> Parent -> Child`)',
          detail: 'Polityki Security, NAT, Decryption i DoS są oceniane ściśle w kolejności: `Shared Pre-Rules` -> `Parent DG Pre-Rules` -> `Child DG Pre-Rules` -> `Local Firewall Rules` -> `Child DG Post-Rules` -> `Parent DG Post-Rules` -> `Shared Post-Rules` -> `Default Rules` (`intrazone`/`interzone`).'
        },
        {
          term: 'Przesłanianie Pre-Rule vs Post-Rule i kolizje obiektów',
          detail: 'Szeroka reguła `Pre-Rule` w `Shared` lub `Parent DG` (np. szerokie `Allow` albo `Deny category`) **przesłania** każdą regułę `Child DG` `Pre-Rule` oraz `Local` poniżej! Analogicznie, jeśli obiekt `SVR-APP` w `Shared` nie ma zaznaczonego `Disable Override`, podrzędna `Child DG` nadpisując `SVR-APP` zmieni działanie globalnych reguł.'
        },
        {
          term: 'Commit to Panorama vs Push to Devices (`Commit and Push`)',
          detail: '`Commit to Panorama` waliduje i zapisuje zmiany WYŁĄCZNIE w lokalnej bazie Panorama. `Push to Devices` (lub łączone `Commit and Push`) scala XML Device Group + Template Stack z lokalną konfiguracją każdej docelowej zapory i uruchamia walidację dataplane na każdym urządzeniu.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: globalne przedsiębiorstwo zarządza 40 zaporami PA-Series z pary Active/Passive Panorama (`M-600`). Hierarchia obejmuje `Shared` -> `DG-EMEA` / `DG-AMER` -> `DG-PLANT-MUNICH` / `DG-HQ-WARSAW` w parze ze stosem szablonów `STACK-PLANT-MUNICH` (`1. TPL-MODEL-PA1410`, `2. TPL-EMEA-NET`, `3. TPL-GLOBAL-BASE`).',
        'Ścieżki nawigacji w GUI: buduj szablony i stosy w `Panorama > Templates` (używaj zakładki podglądu stosu `View Effective Configuration` przed wypchnięciem!). Buduj hierarchię Device Group w `Panorama > Device Groups` oraz reguły Pre/Post w `Policies > Security > Pre Rules / Post Rules` po wybraniu właściwej DG w lewym górnym menu. Uruchamiaj wypychanie przez `Commit > Commit and Push > Edit Selections` (`Device Groups`, `Templates`, `Include Device and Network Templates`).',
        'Pułapka parametru — `Share Unused Address and Service Objects` i `Push Scope`: wypychanie ogromnej bazy obiektów `Shared` na mniejsze oddziałowe PA-440 może przekroczyć limit obiektów, jeśli nie wyłączysz `Share Unused Address and Service Objects with Devices` (`Panorama > Setup > Management > Panorama Settings`), dzięki czemu zapory otrzymują tylko obiekty używane w regułach ich Device Group.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zawsze sprawdź w `Panorama > Managed Devices > Summary`, czy urządzenia mają `Connected: Yes`, zgodną zawartość Apps & Threats oraz czyste `Config Sync: In Sync` PRZED wypychaniem zmian; (2) NIGDY nie zaznaczaj `Force Template Values` przy masowym wypychaniu bez audytu lokalnych nadpisań — jedno kliknięcie może jednocześnie odciąć lokalne trasy MGT lub Service Routes w 40 lokalizacjach! Zawsze najpierw wypychaj zmiany na jednostki pilotażowe/kanarkowe (`Edit Selections -> Pilot DG/Device`), a nie na całą flotę naraz.',
        'Deterministyczna procedura rollbacku: (1) w Panorama, jeśli nieudany `Commit and Push` zakłócił pracę regionu, otwórz `Panorama > Config Audit` lub `Manage Configuration` -> cofnij Panorama do poprzedniego Commit ID (`Revert to Version`), wykonaj `Commit to Panorama` i wypchnij WYŁĄCZNIE do dotkniętej Device Group/Template Stack; (2) jeśli Panorama sama utraciła łączność z odizolowaną zaporą po złym pushu, zaloguj się na zaporę bezpośrednio po OOB MGT, wykonaj `load config from <last-good>` lub wycofaj lokalne nadpisanie i przywróć kontrolę Panorama.'
      ],
      cliTitles: [
        'Warstwowanie Template Stack w Panorama, zmienne i reguły Pre/Post Device Group',
        'Weryfikacja scalonej polityki Panorama, źródeł stosu i zadań Push po stronie zapory'
      ],
      expected: 'Simulated evidence (offline lab model): `show panorama-status` na zarządzanej zaporze oddziałowej zgłasza `Connected: yes` i `HA state: synchronized`. `show config pushed-template` wykazuje `$wan_ip` rozwiązane do `198.51.100.14/30`, gdzie `TPL-MODEL-PA1410` wygrywa nad `TPL-GLOBAL-BASE` w nakładających się polach skalarnych. `show config merged` wyświetla `BLOCK-EDL-SANCTIONED` (`Shared Pre-Rule`) nad `ALLOW-PLANT-SCADA` (`Child Pre-Rule`) oraz `LOG-INTERZONE-FALLBACK` (`Shared Post-Rule`).',
      comparisonTable: {
        title: 'Kontenery konfiguracji Panorama i zasady pierwszeństwa',
        headers: ['Konstrukt Panorama', 'Zarządzany zakres', 'Zwycięzca przy nadpisaniu / konflikcie', 'Typowa pułapka produkcyjna'],
        rows: [
          ['Template Stack', 'Network + Device (VR, Zones, NTP, Syslog)', 'Local FW Override > Górny szablon > Dolny szablon', '`Force Template Values` po cichu kasuje awaryjne lokalne nadpisania'],
          ['Template Variables (`$var`)', 'Różnice IP/ASN/interfejsów per urządzenie', 'Wartość urządzenia > Stack default > Template default', 'Brak przypisania zmiennej na 1 jednostce przerywa cały masowy push'],
          ['Device Group Pre-Rules', 'Polityki security/NAT/decrypt najwyższego priorytetu', 'Shared -> Parent DG -> Child DG -> Local', 'Szeroka reguła Parent Pre-Rule przesłania wyjątki Child DG poniżej'],
          ['Device Group Post-Rules', 'Zapasowe reguły bazowe / globalne logowanie', 'Oceniane PO Local FW Rules (Child -> Parent -> Shared)', 'Umieszczanie krytycznych blokad w Post-Rules pozwala lokalnym Allow je ominąć']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Panorama `Commit and Push` udaje się na 37 zaporach, ale kończy błędem na 3 zaporach oddziałowych z komunikatem `Validation Error: interface ethernet1/2 in zone UNTRUST does not exist in template`.',
          causes: [
            'Te 3 zapory oddziałowe to starsze modele PA-820/PA-440 lub mają lokalne nadpisania interfejsów (`ethernet1/4` vs `ethernet1/2`), albo brakuje definicji zmiennej szablonu (`$wan_iface`) na poziomie urządzenia.',
            'Docelowe zapory mają inną wersję PAN-OS lub Apps & Threats pozbawioną App-ID używanego w `Shared` Pre-Rules.'
          ],
          resolution: [
            'Uruchom `show jobs id <JOB_ID>` na Panorama, aby odczytać dokładny numer seryjny wadliwego urządzenia i linię błędu schematu.',
            'Uzupełnij brakujące zmienne w `Panorama > Templates > Template Stack > Variables` (lub wyizoluj porty specyficzne dla modelu w dedykowanym szablonie `TPL-MODEL-*` na Pozycji 1 stosu) i wypchnij WYŁĄCZNIE na te 3 zapory.'
          ]
        },
        {
          symptom: 'Administrator dodaje wyjątek Allow w `DG-PLANT-MUNICH` Pre-Rules, commit i push kończą się powodzeniem, a mimo to Traffic Logs pokazują blokadę przez regułę z `Shared`.',
          causes: [
            'Szersza reguła Deny/Drop istnieje w `Shared Pre-Rules` lub `DG-EMEA Pre-Rules`, które ZAWSZE są oceniane PRZED `DG-PLANT-MUNICH Pre-Rules`!',
            'Alternatywnie reguła została umieszczona w `Post-Rules` zamiast `Pre-Rules`, lądując poniżej szerszej blokady lokalnej/nadrzędnej.'
          ],
          resolution: [
            'Sprawdź `show config merged` na docelowej zaporze lub w Panorama `Policy > Security > Preview Rules` (wybierając `DG-PLANT-MUNICH`), aby zobaczyć dokładną spłaszczoną kolejność z góry na dół.',
            'Zawęź zakres nadrzędnej reguły Pre-Rule lub uporządkuj reguły globalne dopuszczające wyjątki oddziałowe.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wewnątrz Panorama Template Stack, jeśli `Template-Regional` (pozycja 2) i `Template-Base` (pozycja 3) definiują serwer NTP oraz trasę statyczną w Virtual Routerze, która wartość wygrywa — i jak lokalne nadpisanie na zaporze współpracuje z wypychaniem stosu?',
          a: 'W Template Stack **wyższy priorytet oznacza mniejszy numer pozycji (góra listy)**: `Template-Regional` (pozycja 2) nadpisuje `Template-Base` (pozycja 3) w konfliktach skalarnych takich jak główny serwer NTP, podczas gdy różne trasy statyczne w tym samym Virtual Routerze łączą się, chyba że ich nazwy kolidują (wówczas wygrywa pozycja 2). Jednak każde ustawienie nadpisane lokalnie na zaporze (`zielono-pomarańczowa zębatka`) zawsze wygrywa z całym Template Stackiem podczas normalnego wypychania — CHYBA ŻE administrator zaznaczy `Force Template Values`, co trwale kasuje wszystkie lokalne nadpisania na tej jednostce.',
          difficulty: 'Principal'
        },
        {
          q: 'Prześledź pełny stos ewaluacji Device Group przez `Shared`, `Parent DG` i `Child DG` (`Pre-Rules` vs `Local Rules` vs `Post-Rules`) oraz wyjaśnij, dlaczego ustawienie nadpisywania obiektów (`Disable Override`) zapobiega dryfowi polityk.',
          a: 'Zapory oceniają scalone polityki ściśle od góry do dołu: `Shared Pre-Rules` -> `Parent DG Pre-Rules` -> `Child DG Pre-Rules` -> `Local Firewall Rules` -> `Child DG Post-Rules` -> `Parent DG Post-Rules` -> `Shared Post-Rules` -> `Default Rules`. Ponieważ `Shared Pre-Rules` leżą na samej górze, szeroka reguła `Shared` przesłania każdy podrzędny wyjątek niżej. Jeśli obiekt w `Shared` nie ma włączonego `Disable Override`, administrator podrzędnej DG może lokalnie przedefiniować zatwierdzony obiekt (`CORP-SIEM` czy `TRUSTED-PARTNER`), po cichu zmieniając zasięg globalnej reguły Pre-Rule.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak rozwiązać konflikt `Commit and Push` w Panorama, gdy 90% regionalnej floty kończy z sukcesem, a trzy oddziały odpadają w walidacji, nie pozostawiając trwale rozjechanego stanu polityk?',
          a: 'Najpierw sprawdź `show jobs id <JOB_ID>` na Panorama, aby wyizolować dokładną niezgodność schematu, zmiennej lub wersji zawartości na 3 nieudanych zaporach (nigdy nie klikaj na ślepo `Force Template Values` na całej flocie!). Następnie zweryfikuj spójność dynamicznych aktualizacji Apps & Threats na tych 3 urządzeniach (`Panorama > Device Deployment > Dynamic Updates`), uzupełnij brakujące `$variables` lub mapowania portów sprzętowych w szablonie modelu i wykonaj precyzyjny `Push Scope` WYŁĄCZNIE do tych 3 urządzeń (`Edit Selections -> Devices`), aż `Panorama > Managed Devices` potwierdzi 100% `In Sync`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: walidacja priorytetu Template Stack w Panorama oraz scalonej kolejności reguł',
        objectives: [
          'Zweryfikować pierwszeństwo skalarne górnego szablonu w 3-warstwowym Template Stack oraz prześledzić kolejność `show config merged` między `Pre-Rules`, `Local` i `Post-Rules`.',
          'Przećwiczyć celowane wypychanie `Push Scope` dla jednego urządzenia bez `Force Template Values`.'
        ],
        steps: [
          'Przeanalizuj laboratoryjny Panorama Template Stack (`View Effective Configuration` lub strukturę XML), układając `TPL-MODEL` nad `TPL-REGION` nad `TPL-BASE` z pokrywającymi się adresami NTP.',
          'Zdefiniuj zmienną `$wan_ip` dla symulowanego numeru seryjnego urządzenia i potwierdź poprawną walidację.',
          'Uruchom `show config pushed-shared-policy`, `show config pushed-template` oraz `show config merged` na laboratoryjnym NGFW, aby prześledzić kolejność reguł.',
          'Udokumentuj dokładną ścieżkę rollbacku przez `Panorama > Config Audit` + celowane cofnięcie Device Group.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 12: pan-config-mgmt-commits-rbac
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-config-mgmt-commits-rbac',
    {
      title: 'Життєвий цикл конфігурації та RBAC: Candidate/Running XML, іменовані знімки, часткові коміти й Access Domains',
      designBrief: 'Керуйте багатоадміністраторськими змінами фаєрволу через порівняння Candidate/Running XML, іменовані знімки, вибірковий `commit-partial`, Config/Commit Locks та RBAC Access Domains із найменшими привілеями.',
      overview: 'На корпоративних фаєрволах, із якими одночасно працюють NetOps, SecOps, SOC та пайплайни автоматизації, звичайний `commit` активує УСІ незафіксовані правки в Candidate Configuration — випадково вмикаючи незавершені правила іншого інженера! Старше врядування PAN-OS спирається на **порівняння Candidate проти Running XML**, **іменовані знімки (Named Snapshots)**, **часткові коміти (`commit partial`)**, **блокування Config/Commit Locks** і **RBAC Admin Role Profiles + Access Domains + Dynamic Roles**, зіставлені з RADIUS/TACACS+/SAML.',
      keyConcepts: [
        {
          term: 'Candidate проти Running XML, Named Snapshots і `load config partial`',
          detail: 'Зміни в GUI/CLI редагують тимчасову `Candidate Config` у RAM, доки `commit` не провалідує та не запише `running-config.xml` у флеш/dataplane. `save config to <file>.xml` створює постійні іменовані знімки без зміни активного стану; `load config partial` витягує/об’єднує точні піддерева XML XPath (напр., лише `/config/devices/entry/vsys/entry/rulebase/nat`), не перезаписуючи весь фаєрвол.'
        },
        {
          term: 'Часткові коміти (`commit-all` / `commit partial`)',
          detail: 'Коли кілька інженерів чи CI/CD-скриптів готують зміни паралельно, звичайний `commit` активує правки кожного! Виконання `commit partial admin <username>` (або виключення `device-and-network` / `shared-object`) фіксує ЛИШЕ ваші чи визначені зміни — запобігаючи передчасній активації незавершеного чернеткового правила колеги.'
        },
        {
          term: 'Config Locks проти Commit Locks',
          detail: 'Перед ризикованим технічним вікном встановіть **Config Lock** (`request config-lock add` — забороняє іншим адмінам редагувати Candidate Config) та/або **Commit Lock** (`request commit-lock add` — дозволяє колегам готувати чернетки, блокуючи будь-які коміти до завершення вашого вікна).'
        },
        {
          term: 'RBAC: Admin Role Profiles + Access Domains + Dynamic Roles',
          detail: '**Admin Role Profiles** (`Device > Admin Roles`) видають гранулярні права read/write/read-only у Web UI, XML/REST API та CLI (`Operational` проти `Configure`). **Access Domains** (`Panorama > Access Domains`) обмежують, *які саме* Device Groups і Templates бачить чи редагує адміністратор. **Dynamic Roles** відображають зовнішні VSA груп RADIUS/TACACS+/SAML (`PaloAlto-Admin-Role`, `PaloAlto-Admin-Access-Domain`) напряму без локальних акаунтів.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: підприємство має 30 NGFW під Panorama, де аналітики Tier-1 SOC потребують доступу лише для читання Traffic/Threat Logs + тегування карантину `Dynamic User Group` через API (нуль прав редагування/коміту політик), інженери мережі — read/write лише на шаблонах `Network`/`VR`, а старші інженери SecOps володіють комітами Security Policy в межах регіональних Access Domains.',
        'Шляхи навігації в GUI: перевіряйте незафіксовані зміни кандидатської конфігурації та відкочуйте правки окремих адміністраторів через `Commit > Preview Changes` або `Device > Setup > Operations > Revert / Load named configuration snapshot`. Налаштовуйте RBAC-ролі в `Device > Admin Roles` (`Panorama > Admin Roles`) і межі мульти-тенантності в `Panorama > Access Domains`. Керуйте активними блокуваннями через іконку замка у верхньому правому куті Web UI (`Locks`).',
        'Пастка параметра — XPath у `load config partial` і `commit force`: виклик `load config partial` із неточним `from-xpath`/`to-xpath` чи `mode replace` здатен перезаписати всю `rulebase` замість одного правила — завжди перевіряйте `show config diff` до коміту! Так само уникайте `commit force` без вказівки TAC, адже він обходить критичні перевірки валідації.',
        'Передумови та попередження про операційний ризик: (1) завжди перевіряйте `show admins`, `show config locks` і `show config diff` ДО будь-якого `commit` на спільному продакшн-фаєрволі — ніколи не комітьте наосліп поверх чужих очікуваних правок; (2) ніколи не прив’язуйте зовнішні групи SAML/TACACS+ до `Superuser` на всі Access Domains без MFA та зарезервованих у сейфі аварійних локальних superuser-акаунтів на випадок збою IdP.',
        'Детермінована процедура відкату (Rollback): (1) до коміту, якщо `show config diff` виявляє неочікувані зміни іншої команди або хибне злиття XPath, виконайте `revert config` (або відкотіть лише окремі шляхи) без впливу на Running Config; (2) після коміту виконайте `load config from <pre-change-snapshot>.xml` (або `Panorama > Config Audit` -> `Revert to Version`) -> `show config diff` -> `commit`, відновивши точний попередній стан Running за 60 секунд.'
      ],
      cliTitles: [
        'Багатоадміністраторські блокування, іменовані знімки, частковий коміт і XPath Diff',
        'Профіль ролі RBAC із найменшими привілеями (Tier-1 SOC / NetOps) і перевірка відкату'
      ],
      expected: 'Simulated evidence (offline lab model): `show config locks` показує активні `Config Lock` і `Commit Lock`, належні `netops-lead`. `commit partial admin netops-lead` успішно завершується, залишаючи незафіксовану чернетку іншого адміністратора неактивованою в Candidate Config (`show config diff` містить лише залишок чужої чернетки). `ROLE-SOC-L1` надає `Monitor > Logs` і REST User-ID тегування, вимикаючи запис у `Policies` і `Network`.',
      comparisonTable: {
        title: 'Інструменти керування конфігурацією та комітами PAN-OS',
        headers: ['Інструмент / Команда', 'Сфера впливу', 'Вплив на інших адмінів', 'Найкраще операційне застосування'],
        rows: [
          ['`save config to <name>.xml`', 'Записує Running/Candidate у локальний XML', 'Нульовий вплив', 'Обов’язковий знімок відкату перед будь-яким редагуванням'],
          ['`commit validate`', 'Лише перевірка схеми й політик (без активації)', 'Нульовий вплив', 'Перевірка синтаксису, залежностей App-ID та цілісності об’єктів'],
          ['`commit partial admin <user>`', 'Комітить ЛИШЕ кандидатські правки вказаного адміна', 'Безпечно зберігає незавершені чернетки колег', 'Навантажена спільна Panorama / NGFW із паралельними вікнами змін'],
          ['`Config Lock` / `Commit Lock`', 'Блокує редагування або коміти іншими', 'Усуває гонки змін до зняття замка', 'Високоризикові вікна змін (NAT/маршрутизація/HA)'],
          ['`Admin Role` + `Access Domain`', 'Вкладки функцій + межі DG/Template', 'Забезпечує поділ обов’язків за найменшими привілеями', 'Розмежування NetOps, SecOps, SOC та API-ідентичностей автоматизації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер намагається закомітити незначну зміну опису та отримує `Commit failed: another admin has a pending invalid rule` (або випадково пушить недописані правила з тесту автоматизації).',
          causes: [
            'Звичайний `commit` намагався провалідувати та закомітити УСЮ спільну Candidate Configuration замість правок лише поточного адміністратора.',
            'Не було встановлено Config Lock, і колега залишив незавершені об’єкти в Candidate Config.'
          ],
          resolution: [
            'Виконайте `show config diff` і `show admins`, щоб визначити адміністратора конфліктних правок.',
            'Використайте `commit partial admin <your-username>` (`Commit > Commit Type > Partial Commit` -> `Changes Made By: <admin>`), щоб зафіксувати лише ваші перевірені зміни, лишивши чернетку колеги без активації.'
          ]
        },
        {
          symptom: 'Зовнішні адміністратори SAML/TACACS+ успішно проходять автентифікацію в Panorama, проте отримують нуль видимих Device Groups або падають до прав лише на читання.',
          causes: [
            'IdP/TACACS+ повернув атрибут ролі/VSA (`PaloAlto-Admin-Role`), що не збігається з точним регістрочутливим ім’ям `Admin Role Profile` або `Access Domain` у Panorama.',
            'У профілі адміністратора бракує налаштування `Dynamic Roles` або порушено порядок `Authentication Sequence`.'
          ],
          resolution: [
            'Перегляньте `less mp-log authd.log` під час входу, щоб побачити точні рядки VSA/SAML ролі й Access Domain, розібрані Panorama.',
            'Вирівняйте точні назви `Admin Role Profile` та `Access Domain` між IdP/TACACS+ і Panorama (`Panorama > Access Domains` / `Admin Roles`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точні відмінності між Candidate Config, Running Config, Named Snapshots (`save config to`), `show config diff` та частковим злиттям `load config partial` за XPath.',
          a: 'Candidate Config зберігає незафіксовані редагування в RAM; Running Config (`running-config.xml`) — це активний перевірений стан політик і мережі, скомпільований у dataplane. Named Snapshots (`save config to <file>.xml`) експортують незмінні XML-точки відновлення на локальний носій для миттєвого відкату (`load config from`), а `show config diff` построково порівнює Candidate і Running XML перед комітом. `load config partial` вставляє або замінює конкретне XML-піддерево XPath (напр., одну Device Group чи таблицю NAT) зі збереженого знімка без перезапису незв’язаних налаштувань інтерфейсів або HA — вимагаючи точної перевірки через `show config diff`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як часткові коміти (`commit partial admin <user>` / `device-and-network-excluded`) і Config/Commit Locks запобігають умовам гонки кількох адміністраторів на завантажених спільних фаєрволах?',
          a: 'За замовчуванням `commit` об’єднує очікувані правки ВСІХ адміністраторів у Candidate Config. Взяття **Config Lock** забороняє іншим змінювати Candidate Config під час вашого вікна, тоді як **Commit Lock** дозволяє колегам готувати чернетки без передчасного коміту. Коли в Candidate Config уже є паралельні правки, **Partial Commit** (`commit partial admin <user>` або виключення `shared-object` / `device-and-network`) компілює та активує ЛИШЕ ваші вузькі зміни — виключаючи випадкову активацію незавершених правил іншого оператора чи скрипта.',
          difficulty: 'Principal'
        },
        {
          q: 'Спроєктуйте RBAC із найменшими привілеями на Panorama, поєднавши Admin Role Profiles, Access Domains та Dynamic Roles для команд аналітиків Tier-1 SOC, Network і Firewall Engineering.',
          a: 'Створіть три чіткі **Admin Role Profiles**: `ROLE-SOC-L1` (читання Monitor/Logs + лише XML/REST User-ID тегування; Policies/Network вимкнені), `ROLE-NETOPS` (вкладки Network/VR/Interface/HA read-write; Security Policies read-only) і `ROLE-SECOPS-REGION` (Policies/Objects/Commit у межах сфери). Поєднайте їх з **Access Domains** (`DOMAIN-EMEA`, `DOMAIN-AMER`), обмежуючи кожну команду її регіональними Device Groups і Template Stacks. Прив’яжіть зовнішні атрибути груп SAML/TACACS+ через **Dynamic Roles** (`PaloAlto-Admin-Role` + `PaloAlto-Admin-Access-Domain` VSA) для централізованого онбордингу/офбордингу, зберігаючи захищений аварійний локальний Superuser-акаунт у сейфі на випадок відмови IdP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: відпрацювання Partial Commit кількох адмінів, блокувань і відкату за знімком',
        objectives: [
          'Продемонструвати перевірку Candidate проти Running XML diff, `Config Lock` / `Commit Lock` та `commit partial admin`.',
          'Створити обмежений RBAC `Admin Role Profile` і перевірити детермінований відкат за знімком.'
        ],
        steps: [
          'Збережіть `pre-rbac-lab.xml` і переконайтеся, що `show config diff` порожній.',
          'Візьміть `request config-lock add` і `request commit-lock add`, підготуйте `ROLE-SOC-L1` та тестове правило й виконайте `commit validate`.',
          'Перевірте `show config locks` і `show config audit`, чисто зніміть блокування, після чого виконайте `load config from pre-rbac-lab.xml` + `show config diff` + `commit`, довівши нульовий залишковий дрейф.'
        ]
      }
    },
    {
      title: 'Cykl życia konfiguracji i RBAC: Candidate/Running XML, nazwane migawki, częściowe commity i Access Domains',
      designBrief: 'Zarządzaj zmianami wielu administratorów na zaporze poprzez porównanie Candidate/Running XML, nazwane migawki, selektywny `commit-partial`, Config/Commit Locks oraz RBAC Access Domains najmniejszych uprawnień.',
      overview: 'Na zaporach korporacyjnych obsługiwanych jednocześnie przez NetOps, SecOps, SOC i potoki automatyzacji zwykły `commit` wypycha WSZYSTKIE niezatwierdzone zmiany w Candidate Configuration — przypadkowo aktywując wpół ukończone reguły innego inżyniera! Dojrzałe zarządzanie PAN-OS opiera się na **różnicach Candidate vs Running XML**, **nazwanych migawkach (Named Snapshots)**, **częściowych commitach (`commit partial`)**, **blokadach Config/Commit Locks** oraz **RBAC Admin Role Profiles + Access Domains + Dynamic Roles** mapowanych z RADIUS/TACACS+/SAML.',
      keyConcepts: [
        {
          term: 'Candidate vs Running XML, Named Snapshots i `load config partial`',
          detail: 'Zmiany w GUI/CLI modyfikują ulotną `Candidate Config` w pamięci RAM, dopóki `commit` nie zwaliduje i nie zapisze `running-config.xml` we flashu/dataplane. `save config to <file>.xml` tworzy trwałe nazwane migawki bez zmiany aktywnego stanu; `load config partial` wyodrębnia/scala konkretne poddrzewa XML XPath (np. wyłącznie `/config/devices/entry/vsys/entry/rulebase/nat`) zamiast nadpisywać całą zaporę.'
        },
        {
          term: 'Częściowe commity (`commit-all` / `commit partial`)',
          detail: 'Gdy wielu inżynierów lub skryptów CI/CD przygotowuje zmiany równolegle, zwykły `commit` aktywuje edycje wszystkich! Wykonanie `commit partial admin <username>` (lub wykluczenie `device-and-network` / `shared-object`) zatwierdza WYŁĄCZNIE twoje lub wskazane zmiany — chroniąc przed przedwczesną aktywacją niedokończonej reguły współpracownika.'
        },
        {
          term: 'Config Locks vs Commit Locks',
          detail: 'Przed ryzykownym oknem serwisowym załóż **Config Lock** (`request config-lock add` — blokuje innym adminom edycję Candidate Config) oraz/lub **Commit Lock** (`request commit-lock add` — pozwala kolegom szkicować zmiany, blokując każdy commit do zakończenia twojego okna).'
        },
        {
          term: 'RBAC: Admin Role Profiles + Access Domains + Dynamic Roles',
          detail: '**Admin Role Profiles** (`Device > Admin Roles`) przyznają ziarniste uprawnienia read/write/read-only w Web UI, XML/REST API oraz CLI (`Operational` vs `Configure`). **Access Domains** (`Panorama > Access Domains`) ograniczają, *które* Device Groups i Templates admin może oglądać/edytować. **Dynamic Roles** mapują zewnętrzne atrybuty VSA grup RADIUS/TACACS+/SAML (`PaloAlto-Admin-Role`, `PaloAlto-Admin-Access-Domain`) bezpośrednio bez kont lokalnych.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: przedsiębiorstwo utrzymuje 30 NGFW pod Panorama, gdzie analitycy Tier-1 SOC potrzebują uprawnień tylko do odczytu logów Traffic/Threat + API tagowania kwarantanny `Dynamic User Group` (zero uprawnień do edycji/commita polityk), inżynierowie sieci — read/write tylko na szablonach `Network`/`VR`, a starsi liderzy SecOps odpowiadają za commity Security Policy w przypisanych regionalnych Access Domains.',
        'Ścieżki nawigacji w GUI: sprawdzaj niezatwierdzone zmiany konfiguracji kandydującej i cofaj edycje konkretnych administratorów przez `Commit > Preview Changes` lub `Device > Setup > Operations > Revert / Load named configuration snapshot`. Konfiguruj role RBAC w `Device > Admin Roles` (`Panorama > Admin Roles`) oraz granice najemców w `Panorama > Access Domains`. Zarządzaj aktywnymi blokadami przez ikonę kłódki w prawym górnym rogu Web UI (`Locks`).',
        'Pułapka parametru — XPath w `load config partial` oraz `commit force`: użycie `load config partial` z niedokładnym `from-xpath`/`to-xpath` lub `mode replace` może nadpisać całą `rulebase` zamiast jednej reguły — zawsze sprawdzaj `show config diff` przed commitem! Podobnie unikaj `commit force` poza wyraźnym zaleceniem TAC, ponieważ omija krytyczne kontrole walidacji.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zawsze sprawdź `show admins`, `show config locks` oraz `show config diff` PRZED wykonaniem jakiegokolwiek `commit` na współdzielonej zaporze produkcyjnej — nigdy nie commituj w ciemno nad oczekującymi zmianami innych adminów; (2) nigdy nie mapuj zewnętrznych grup SAML/TACACS+ na `Superuser` dla wszystkich Access Domains bez MFA i zabezpieczonych w sejfie awaryjnych kont lokalnych na wypadek awarii IdP.',
        'Deterministyczna procedura rollbacku: (1) przed commitem, jeśli `show config diff` wykazuje nieoczekiwane edycje innego zespołu lub złe scalenie XPath, wykonaj `revert config` (lub cofnij tylko wybrane ścieżki) bez dotykania Running Config; (2) po commicie wykonaj `load config from <pre-change-snapshot>.xml` (lub `Panorama > Config Audit` -> `Revert to Version`) -> `show config diff` -> `commit`, przywracając dokładny wcześniejszy stan Running w 60 sekund.'
      ],
      cliTitles: [
        'Blokady wielu administratorów, nazwane migawki, częściowy commit i XPath Diff',
        'Profil roli RBAC najmniejszych uprawnień (Tier-1 SOC / NetOps) i weryfikacja rollbacku'
      ],
      expected: 'Simulated evidence (offline lab model): `show config locks` wyświetla aktywne `Config Lock` i `Commit Lock` należące do `netops-lead`. `commit partial admin netops-lead` kończy się sukcesem, pozostawiając niezatwierdzone szkice innego admina nieaktywne w Candidate Config (`show config diff` pokazuje jedynie pozostały szkic). `ROLE-SOC-L1` udostępnia `Monitor > Logs` oraz REST User-ID tagowanie przy zablokowanym zapisie do `Policies` i `Network`.',
      comparisonTable: {
        title: 'Narzędzia zarządzania konfiguracją i zatwierdzaniem zmian w PAN-OS',
        headers: ['Narzędzie / Polecenie', 'Zakres oddziaływania', 'Wpływ na innych adminów', 'Najlepsze zastosowanie operacyjne'],
        rows: [
          ['`save config to <name>.xml`', 'Zapisuje Running/Candidate do lokalnego pliku XML', 'Zero wpływu', 'Obowiązkowa migawka rollbacku przed każdą edycją'],
          ['`commit validate`', 'Wyłącznie walidacja schematu i polityk (bez aktywacji)', 'Zero wpływu', 'Wstępna kontrola składni, zależności App-ID i spójności obiektów'],
          ['`commit partial admin <user>`', 'Zatwierdza WYŁĄCZNIE edycje wskazanego admina', 'Bezpiecznie zachowuje niedokończone szkice kolegów', 'Obciążona współdzielona Panorama / NGFW z równoległymi oknami zmian'],
          ['`Config Lock` / `Commit Lock`', 'Blokuje edycję kandydującej lub commity innych', 'Zapobiega wyścigom zmian do zwolnienia blokady', 'Okna zmian wysokiego ryzyka (NAT/routing/HA)'],
          ['`Admin Role` + `Access Domain`', 'Zakładki funkcji + zakres DG/Template', 'Egzekwuje rozdział obowiązków najmniejszych uprawnień', 'Oddzielenie NetOps, SecOps, SOC oraz tożsamości API automatyzacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier próbuje zatwierdzić drobną poprawkę opisu i otrzymuje `Commit failed: another admin has a pending invalid rule` (lub przypadkowo wypycha wpół napisane reguły z testu automatyzacji).',
          causes: [
            'Standardowy `commit` próbował zwalidować i zatwierdzić CAŁĄ współdzieloną Candidate Configuration zamiast edycji bieżącego administratora.',
            'Nie założono Config Lock, a kolega zostawił niekompletne obiekty w Candidate Config.'
          ],
          resolution: [
            'Uruchom `show config diff` i `show admins`, aby zidentyfikować administratora kolidujących zmian.',
            'Użyj `commit partial admin <your-username>` (`Commit > Commit Type > Partial Commit` -> `Changes Made By: <admin>`), aby zatwierdzić wyłącznie twoje zweryfikowane edycje, pozostawiając szkic kolegi nieaktywny.'
          ]
        },
        {
          symptom: 'Zewnętrzni administratorzy SAML/TACACS+ uwierzytelniają się poprawnie w Panorama, ale nie widzą żadnych Device Groups albo spadają do uprawnień tylko do odczytu.',
          causes: [
            'IdP/TACACS+ zwrócił atrybut roli/VSA (`PaloAlto-Admin-Role`), który nie pasuje dokładnie (wielkość liter) do nazwy `Admin Role Profile` lub `Access Domain` w Panorama.',
            'Profil administratora nie ma włączonego `Dynamic Roles` lub błędnie ułożono `Authentication Sequence`.'
          ],
          resolution: [
            'Przejrzyj `less mp-log authd.log` podczas logowania, aby odczytać dokładne ciągi roli VSA/SAML oraz Access Domain sparsowane przez Panorama.',
            'Wyrównaj dokładne nazwy `Admin Role Profile` i `Access Domain` między IdP/TACACS+ a Panorama (`Panorama > Access Domains` / `Admin Roles`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładne różnice między Candidate Config, Running Config, Named Snapshots (`save config to`), `show config diff` i scalaniem `load config partial` przez XPath.',
          a: 'Candidate Config przechowuje niezatwierdzone edycje w pamięci RAM; Running Config (`running-config.xml`) to aktywny zwalidowany stan polityk i sieci skompilowany do dataplane. Named Snapshots (`save config to <file>.xml`) eksportują niezmienne punkty kontrolne XML do lokalnej pamięci flash w celu natychmiastowego przywrócenia (`load config from`), podczas gdy `show config diff` porównuje liniowo XML Candidate vs Running przed commitem. `load config partial` wstrzykuje lub zastępuje konkretne poddrzewo XML XPath (np. jedną Device Group lub tabelę NAT) z zapisanej migawki bez nadpisywania niepowiązanej konfiguracji interfejsów lub HA — wymagając dokładnej walidacji `show config diff`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób częściowe commity (`commit partial admin <user>` / `device-and-network-excluded`) oraz Config/Commit Locks zapobiegają wyścigom wielu administratorów na ruchliwych współdzielonych zaporach?',
          a: 'Domyślnie `commit` łączy oczekujące edycje WSZYSTKICH administratorów w Candidate Config. Założenie **Config Lock** blokuje innym modyfikację Candidate Config w trakcie twojej zmiany, podczas gdy **Commit Lock** pozwala współpracownikom bezpiecznie przygotowywać szkice bez przedwczesnego commita. Gdy w Candidate Config istnieją już równoległe edycje, **Partial Commit** (`commit partial admin <user>` lub wykluczenie `shared-object` / `device-and-network`) kompiluje i wypycha WYŁĄCZNIE twoje zakresowane zmiany — eliminując przypadkową aktywację niedokończonych reguł innego operatora lub skryptu.',
          difficulty: 'Principal'
        },
        {
          q: 'Zaprojektuj RBAC najmniejszych uprawnień w Panorama z użyciem Admin Role Profiles, Access Domains i Dynamic Roles dla zespołów analityków Tier-1 SOC, Network oraz Firewall Engineering.',
          a: 'Zdefiniuj trzy odrębne **Admin Role Profiles**: `ROLE-SOC-L1` (odczyt Monitor/Logs + wyłącznie XML/REST API tagowania User-ID; wyłączone Policies/Network), `ROLE-NETOPS` (zakładki Network/VR/Interface/HA read-write; Security Policies read-only) oraz `ROLE-SECOPS-REGION` (Policies/Objects/Commit w ramach zakresu). Powiąż je z **Access Domains** (`DOMAIN-EMEA`, `DOMAIN-AMER`), ograniczając każdy zespół wyłącznie do jego regionalnych Device Groups i Template Stacks. Zmapuj zewnętrzne atrybuty grup SAML/TACACS+ przez **Dynamic Roles** (`PaloAlto-Admin-Role` + `PaloAlto-Admin-Access-Domain` VSA) dla centralnego zarządzania dostępem, trzymając zabezpieczone awaryjne lokalne konto Superuser w sejfie na wypadek awarii IdP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: ćwiczenie Partial Commit wielu adminów, blokad i rollbacku z migawki',
        objectives: [
          'Zademonstrować sprawdzanie różnic Candidate vs Running XML, `Config Lock` / `Commit Lock` oraz `commit partial admin`.',
          'Zbudować zakresowany RBAC `Admin Role Profile` i zweryfikować deterministyczny rollback z migawki.'
        ],
        steps: [
          'Zapisz `pre-rbac-lab.xml` i potwierdź, że `show config diff` jest puste.',
          'Załóż `request config-lock add` oraz `request commit-lock add`, przygotuj `ROLE-SOC-L1` i regułę testową, po czym uruchom `commit validate`.',
          'Sprawdź `show config locks` i `show config audit`, zwolnij czysto blokady, następnie wykonaj `load config from pre-rbac-lab.xml` + `show config diff` + `commit`, udowadniając brak dryfu końcowego.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 13: pan-logging-dataplane-cpu
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-logging-dataplane-cpu',
    {
      title: 'Конвеєр телеметрії: DP Log Ring Buffer -> `logd`/`logrcvr` -> Panorama/Syslog, DP CPU і тріаж буферів',
      designBrief: 'Діагностуйте втрати журналів між Dataplane і Management Plane (черги `logd`/`logrcvr`), усувайте шторми `Log at Session Start` і розмежовуйте насичення ядер DP CPU та Packet Buffers.',
      overview: 'Під час потужних DDoS-атак або гучних перевірок інженери часто помічають прогалини у Traffic/Threat логах попри проходження пакетів — або, навпаки, бачать 100% завантаження CPU Management Plane процесом `logrcvr` та затримки комітів, коли навантаження Dataplane виглядає помірним. Розуміння потоку журналів із **Dataplane Log Ring Buffer** крізь внутрішню шину DP-to-MP у **`logrcvr` / `logd`** на Management Plane та далі на локальний диск, **Panorama Log Collectors** і зовнішній **Syslog** дає змогу знаходити втрати без вимкнення телеметрії чи дестабілізації продакшну.',
      keyConcepts: [
        {
          term: 'Dataplane Log Ring Buffer -> шина DP-to-MP -> `logrcvr` -> `logd`',
          detail: 'Процесори Dataplane формують компактні бінарні записи журналів у фіксованих кільцевих буферах **DP Log Ring Buffers** і передають їх внутрішньою шиною PCIe/bus до демона **`logrcvr`** на Management Plane (який збагачує й пересилає на Panorama/Syslog та пише через **`logd`** на локальні SSD/RAID-розділи журналів).'
        },
        {
          term: 'Зворотний тиск і порядок відкидання в чергах при насиченні',
          detail: 'Якщо Panorama Log Collectors або SIEM Syslog-приймачі гальмують (`TCP Syslog backpressure` чи переповнення черги Panorama), черги пам’яті `logrcvr` переповнюються, змушуючи DP Log Ring Buffer перезаписувати найстаріші записи (`dp_log_ring_full` / лічильники дропів `logrcvr`) — жертвуючи телеметрією, щоб не зупиняти пересилання пакетів у dataplane!'
        },
        {
          term: 'Антипатерн `Log at Session Start` проти `Log at Session End`',
          detail: 'Увімкнення `Log at Session Start` на правилах із високим CPS подвоює швидкість генерації логів (формуючи ОБИДВА записи: старт і кінець) та переповнює кільцеві буфери DP-to-MP під час сканувань чи мікросплесків. Залишайте `Log at Session Start` ЛИШЕ для довгоживучих тунельних чи адмін-аудит правил, а всюди стандартно тримайте `Log at Session End`.'
        },
        {
          term: 'Тріаж Dataplane CPU проти Packet Buffers проти Management Plane',
          detail: 'Розрізняйте **DP CPU** (`flow_lookup`, `ctd`, `ssl-decrypt` по ядрах), **DP Packet Buffers/Descriptors** (пам’ять навантаження проти покажчиків метаданих) і **MP CPU/Disk I/O** (`logrcvr`, `mgmtsrvr`, `show system resources`). Команда `show running resource-monitor minute` згладжує 2-секундні мікросплески — завжди перевіряйте `second last 60`!'
        },
        {
          term: 'Log Forwarding Profiles і стійкість виділених Log Collectors',
          detail: 'Прив’язуйте стандартизовані `Log Forwarding Profiles` (`Objects > Log Forwarding`), що надсилають Traffic/Threat/URL/Decryption логи по шифрованому TLS/TCP (`Panorama` + дубльовані цілі `Syslog`) із увімкненим `Log Suppression` на гучні події Threat/DoS, щоб повторювані спрацювання консолідувалися й не топили SIEM.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: периметральна HA-пара PA-5420 витримує 25 000 CPS під час ранкових піків автентифікації, передаючи логи Traffic/Threat/URL/Decryption на двовузлову групу Panorama M-600 Log Collector (`10.250.10.20–21`) через `MGT` (або виділений Service Route `Log Collector`) і на QRadar/Splunk SIEM через TLS Syslog (`TCP/6514`).',
        'Шляхи навігації в GUI: налаштовуйте Log Forwarding Profiles у `Objects > Log Forwarding`, Syslog Server Profiles у `Device > Server Profiles > Syslog` та квоти зберігання логів / Panorama Log Collector у `Device > Setup > Management > Logging and Reporting Settings`. Спостерігайте за DP/MP ресурсами в реальному часі на `Dashboard > System Resources` або у CLI.',
        'Пастка параметра — блокування `TCP Syslog` і логування стандартних правил: (1) застарілий TCP Syslog без резервних цілей або достатнього розміру черги `logrcvr` зупиняє зовнішні черги під час обслуговування SIEM (`debug log-receiver statistics` показує дропи зовнішньої черги); (2) увімкнення `Log at Session Start` на `interzone-default` чи на правилі DNS на 50k CPS миттєво заливає `logrcvr` під час першого-ліпшого сканування UDP/53 — на default deny правилах використовуйте ЛИШЕ `Log at Session End`!',
        'Передумови та попередження про операційний ризик: (1) збережіть `pre-log-tune.xml` перед зміною квот `Logging and Reporting Settings` чи редагуванням `Log Forwarding Profiles`; (2) ніколи не запускайте невідфільтрований `debug dataplane packet-diag` і не вмикайте `Packet Capture` (`single-packet` / `extended-capture`) на широких правилах Threat/Security під час активного насичення DP CPU або `logrcvr` — копіювання PCAP у черги DP-to-MP посилює вичерпання кільцевого буфера!',
        'Детермінована процедура відкату (Rollback): (1) якщо ввімкнення `Log at Session Start` чи детального `URL/DNS`-логування підняло CPU `logrcvr` (`show system resources`) або викликало дропи DP ring, негайно перемкніть змінені правила назад на `Log at Session End`, вимкніть усі активні захоплення `packet-diag` (`debug dataplane packet-diag clear all`) і виконайте `commit`; (2) якщо збій зовнішнього SIEM тисне на буферизацію Panorama, тимчасово відчепіть ЛИШЕ завислу ціль Syslog від Log Forwarding Profile (`load config from pre-log-tune.xml` + `commit`), зберігши доставку на Panorama.'
      ],
      cliTitles: [
        'Стандартизований Log Forwarding Profile, Syslog TLS і безпечна гігієна логування правил',
        'Тріаж Log Ring Buffer, черги `logrcvr`, DP CPU та Packet Buffer у CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `debug log-receiver statistics` показує стабільний `Log incoming rate`, рівний `Log written rate` + `Panorama/Syslog forward rate` із `0` відкинутих записів у чергах `Traffic`/`Threat`. `show logging-status` звітує `Panorama Log Connection: Connected` зі свіжими часовими мітками. `show running resource-monitor second last 60` підтверджує збалансовані ядра DP CPU (`<45%`), `packet buffer <30%` і `packet descriptor <25%`.',
      comparisonTable: {
        title: 'Сигнатури відмов телеметрії та вичерпання ресурсів Dataplane у PAN-OS',
        headers: ['Вичерпана ланка', 'Основний симптом у CLI', 'Вплив на трафік / безпеку', 'Негайна безпечна ремедіація'],
        rows: [
          ['DP Log Ring / `logrcvr`', 'Дропи в `debug log-receiver statistics`; дельти `log_*`', 'Трафік іде нормально; прогалини у Traffic/Threat логах', 'Прибрати `Log at Session Start`; вимкнути debug pcaps; полагодити повільний Syslog/Panorama'],
          ['MP CPU (`logrcvr` / `mgmtsrvr`)', '`show system resources` MP >90%; гальмує UI/коміти', 'Dataplane продовжує пересилання; UI/Panorama/коміти стоять', 'Увімкнути log suppression; призупинити важкі звіти/API-експорти'],
          ['DP CPU (одне ядро)', '`resource-monitor second` 1 ядро на 99%, інші 20%', 'Мікрозатримки / дропи на одному великому потоці', 'Перевірити статус offload у `show session id`; зняти зайвий CTD/decrypt із внутрішньої БД'],
          ['Packet Buffers / Descriptors', '`packet buffer` або `descriptor` >85%; `pkt_alloc_err`', 'Втрати пакетів на перевантаженому виході чи зоні флуду', 'Перевірити Packet Buffer Protection + Classified DoS / Zone Protection']
        ]
      },
      troubleshooting: [
        {
          symptom: 'У Panorama Traffic Logs виникають 10-хвилинні прогалини в пікові години, проте користувацькі сесії проходять нормально і DP CPU на `show system resources` становить 25%.',
          causes: [
            'На високонавантажених правилах DNS/Web або `interzone-default` випадково ввімкнули `Log at Session Start`, затопивши DP Log Ring Buffer і внутрішню чергу `logrcvr`.',
            'Зависло з’єднання з Panorama Log Collector (TCP/3978) або зовнішній сервер Syslog, переповнивши буфери відправлення `logrcvr`.'
          ],
          resolution: [
            'Виконайте `debug log-receiver statistics` і `show logging-status`, щоб перевірити лічильники `Discarded` / `Queue full` і зв’язок із Panorama.',
            'Вимкніть `Log at Session Start` на високо-CPS правилах (залиште лише `Log at Session End`) і перевірте досяжність через виділений Service Route `Log Collector`.'
          ]
        },
        {
          symptom: 'Web UI Management Plane падає за таймаутом, а коміти шикуються в чергу через `logrcvr`, що споживає 95% CPU на `show system resources`.',
          causes: [
            'На гучній IPS-сигнатурі чи скануванні портів безперервно спрацьовує невідфільтроване захоплення пакетів Threat (`extended-capture` або `single-packet`).',
            'Розділ логів (`show system disk-space`) заповнився на 100%, або потік непригнічених логів залив `logd`/`logrcvr`.'
          ],
          resolution: [
            'Перевірте `show running resource-monitor`, `show system disk-space` та `debug dataplane packet-diag show setting`.',
            'Вимкніть усі активні захоплення `packet-diag` (`debug dataplane packet-diag clear all`), приберіть безперервний Threat PCAP і переконайтеся у стабілізації CPU `logrcvr`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Простежте запис журналу трафіку чи загрози від Dataplane Log Ring Buffer крізь внутрішню шину DP-to-MP до `logrcvr`/`logd` на Management Plane й далі на Panorama/Syslog — де логи втрачаються найперше під час DDoS або збою Log Collector?',
          a: 'Ядра Dataplane пишуть бінарні записи журналів у фіксовані DP Log Ring Buffers і передають їх внутрішньою шиною в `logrcvr` на Management Plane. `logrcvr` розбирає й одночасно роздає записи до локального сховища (`logd` -> SSD) та зовнішніх черг відправлення (Panorama Log Collector TCP/3978 і Syslog). Під час збою Log Collector буфери `logrcvr` в RAM заповнюються до ліміту зовнішньої черги (лічильники дропів `logrcvr`), зберігаючи локальний запис у межах дискової квоти; під час екстремального DDoS-флуду першим перезаписується сам DP Log Ring Buffer — навмисно жертвуючи надлишковою телеметрією, щоб пересилання пакетів ніколи не зупинялося.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ввімкнення `Log at Session Start` на високо-CPS правилах або `All-Sessions` захоплення пакетів перевантажує чергу DP-to-MP і піднімає CPU `logrcvr` на Management Plane, навіть коли пересилання dataplane здорове?',
          a: '`Log at Session Start` змушує dataplane створювати ДВА записи журналу для кожного потоку (початок + кінець) замість одного — подвоюючи передачі шиною, парсинг `logrcvr`, дискові IOPS та записи на Panorama/Syslog при сплесках 20k+ CPS (та фіксуючи на старті неповний `undecided` App-ID!). Прикріплення `packet-capture` у Threat/Data до гучних правил додає копіювання сирих кадрів через шину DP-to-MP, забиваючи `logrcvr` і гальмуючи коміти Management Plane, поки DP forwarding триває.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть неруйнівний порядок тріажу, що пов’язує `show running resource-monitor second last 60`, `debug log-receiver statistics` і `show counter global filter delta yes`, коли Packet Buffers перевищують 85%, а `logrcvr` відстає.',
          a: 'Виконуйте виключно read-only телеметрію без ввімкнення невідфільтрованого `packet-diag`: (1) `show running resource-monitor second last 60` розмежовує піки окремих ядер DP CPU проти `packet buffer` / `packet descriptor`; (2) `show running packet-buffer-protection` показує точну вхідну зону/вихідний IP, що провокує насичення буфера; (3) `show counter global filter delta yes severity drop` + `category log` відокремлює активні дропи пакетів (`pkt_alloc_err`, `flow_dos_*`) від переповнень DP log ring; (4) `debug log-receiver statistics` + `show system resources` доводить, чи `logrcvr` стоїть через Panorama/Syslog або галасливі правила `Log at Session Start`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: аудит шини телеметрії (`logrcvr`), придушення логів і 1-секундний тріаж ресурсів',
        objectives: [
          'Акуратно проаналізувати `debug log-receiver statistics`, `show logging-status` і `show system disk-space`.',
          'Закріпити гігієну `Log at Session End` та резервовані цілі TLS Syslog у `Log Forwarding Profile`.'
        ],
        steps: [
          'Збережіть `baseline-log.xml` на лабораторному фаєрволі PAN-OS.',
          'Зафіксуйте базові показники `debug log-receiver statistics`, `show running resource-monitor second last 30` та `show counter global filter delta yes category log`.',
          'Налаштуйте `LFP-CORP-STANDARD` із резервованими Syslog-серверами та застосуйте `log-start no log-end yes` для `interzone-default` і тестових правил.',
          'Перевірте `commit validate`, перегляньте `show logging-status` та чисто відкотіться до `baseline-log.xml`.'
        ]
      }
    },
    {
      title: 'Potok telemetrii: DP Log Ring Buffer -> `logd`/`logrcvr` -> Panorama/Syslog, DP CPU i triaż buforów',
      designBrief: 'Diagnozuj utratę logów na szynie Dataplane-to-Management (kolejki `logd`/`logrcvr`), eliminuj burze `Log at Session Start` oraz rozdzielaj nasycenie rdzeni DP CPU od Packet Buffers.',
      overview: 'Podczas silnych ataków DDoS lub głośnych audytów inżynierowie często zauważają luki w logach Traffic/Threat mimo poprawnego przekazywania pakietów — albo odwrotnie, widzą 100% zużycia CPU Management Plane przez `logrcvr` i opóźnienia commitów przy umiarkowanym ruchu Dataplane. Zrozumienie strumienia logów z **Dataplane Log Ring Buffer** przez wewnętrzną szynę DP-to-MP do demonów **`logrcvr` / `logd`** na Management Plane, a następnie na dysk lokalny, **Panorama Log Collectors** i zewnętrzny **Syslog** pozwala precyzyjnie namierzać straty bez wyłączania telemetrii czy destabilizacji produkcji.',
      keyConcepts: [
        {
          term: 'Dataplane Log Ring Buffer -> szyna DP-to-MP -> `logrcvr` -> `logd`',
          detail: 'Rdzenie Dataplane generują kompaktowe binarne rekordy logów w stałych rozmiarowo **DP Log Ring Buffers** i przesyłają je wewnętrzną szyną PCIe/bus do demona **`logrcvr`** w Management Plane (który wzbogaca i przekazuje je do Panorama/Syslog oraz zapisuje przez **`logd`** na lokalne partycje SSD/RAID).'
        },
        {
          term: 'Przeciążenie zwrotne i kolejność odrzucania w kolejkach przy nasyceniu',
          detail: 'Jeśli Panorama Log Collectors lub odbiorniki SIEM Syslog zwalniają (`TCP Syslog backpressure` lub przepełnienie kolejki Panorama), kolejki pamięci `logrcvr` zapełniają się, zmuszając DP Log Ring Buffer do nadpisywania najstarszych wpisów (`dp_log_ring_full` / liczniki odrzuceń `logrcvr`) — poświęcając telemetrię, byle nie wstrzymywać przekazywania pakietów w dataplane!'
        },
        {
          term: 'Antywzorzec `Log at Session Start` vs `Log at Session End`',
          detail: 'Włączenie `Log at Session Start` na regułach o wysokim CPS podwaja tempo generowania logów (emitując ZARÓWNO rekord startu, jak i końca) i wysyca pierścienie DP-to-MP podczas skanów lub mikroszczytów. Rezerwuj `Log at Session Start` WYŁĄCZNIE dla długowiecznych reguł tunelowych/audytu admina, a wszędzie standardowo używaj `Log at Session End`.'
        },
        {
          term: 'Triaż Dataplane CPU vs Packet Buffers vs Management Plane',
          detail: 'Rozdzielaj **DP CPU** (`flow_lookup`, `ctd`, `ssl-decrypt` per rdzeń), **DP Packet Buffers/Descriptors** (pamięć ładunku vs wskaźniki metadanych) oraz **MP CPU/Disk I/O** (`logrcvr`, `mgmtsrvr`, `show system resources`). `show running resource-monitor minute` wygładza 2-sekundowe mikroszczyty — zawsze sprawdzaj `second last 60`!'
        },
        {
          term: 'Log Forwarding Profiles i odporność dedykowanych Log Collectors',
          detail: 'Podpinaj standaryzowane `Log Forwarding Profiles` (`Objects > Log Forwarding`) wysyłające logi Traffic/Threat/URL/Decryption po szyfrowanym TLS/TCP (`Panorama` + redundantne cele `Syslog`) z włączonym `Log Suppression` dla hałaśliwych zdarzeń Threat/DoS, aby powtarzające się trafienia nie zalały SIEM.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: brzegowa para HA PA-5420 obsługuje 25 000 CPS podczas porannych szczytów logowań, przesyłając logi Traffic/Threat/URL/Decryption do dwuwęzłowej grupy Panorama M-600 Log Collector (`10.250.10.20–21`) przez `MGT` (lub dedykowany Service Route `Log Collector`) oraz do QRadar/Splunk SIEM przez TLS Syslog (`TCP/6514`).',
        'Ścieżki nawigacji w GUI: konfiguruj Log Forwarding Profiles w `Objects > Log Forwarding`, Syslog Server Profiles w `Device > Server Profiles > Syslog`, a limity zapisu logów / Panorama Log Collector w `Device > Setup > Management > Logging and Reporting Settings`. Monitoruj zasoby DP/MP na żywo w `Dashboard > System Resources` lub z CLI.',
        'Pułapka parametru — blokowanie `TCP Syslog` i logowanie reguł domyślnych: (1) klasyczny TCP Syslog bez celów zapasowych lub odpowiedniej kolejki `logrcvr` wstrzymuje kolejki zewnętrzne podczas przerw serwisowych SIEM (`debug log-receiver statistics` wykazuje odrzucenia kolejki zewnętrznej); (2) zaznaczenie `Log at Session Start` na `interzone-default` lub regule DNS o natężeniu 50k CPS błyskawicznie zalewa `logrcvr` przy dowolnym skanie UDP/53 — na regułach domyślnych używaj WYŁĄCZNIE `Log at Session End`!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) zapisz `pre-log-tune.xml` przed zmianą limitów `Logging and Reporting Settings` lub edycją `Log Forwarding Profiles`; (2) nigdy nie uruchamiaj niefiltrowanego `debug dataplane packet-diag` ani nie włączaj `Packet Capture` (`single-packet` / `extended-capture`) na szerokich regułach Threat/Security podczas aktywnego nasycenia DP CPU lub `logrcvr` — zrzucanie ramek PCAP na szynę DP-to-MP potęguje wyczerpanie bufora pierścieniowego!',
        'Deterministyczna procedura rollbacku: (1) jeśli włączenie `Log at Session Start` lub szczegółowego logowania `URL/DNS` wywindowało CPU `logrcvr` (`show system resources`) lub wywołało odrzucenia pierścienia DP, natychmiast przełącz zmodyfikowane reguły z powrotem na `Log at Session End`, wyłącz aktywne przechwytywania `packet-diag` (`debug dataplane packet-diag clear all`) i wykonaj `commit`; (2) jeśli zator zewnętrznego SIEM obciąża buforowanie Panorama, odepnij tymczasowo WYŁĄCZNIE zablokowany cel Syslog z Log Forwarding Profile (`load config from pre-log-tune.xml` + `commit`), zachowując logowanie do Panorama.'
      ],
      cliTitles: [
        'Standaryzowany Log Forwarding Profile, Syslog TLS i bezpieczna higiena logowania reguł',
        'Triaż Log Ring Buffer, kolejki `logrcvr`, DP CPU oraz Packet Buffer w CLI'
      ],
      expected: 'Simulated evidence (offline lab model): `debug log-receiver statistics` wykazuje stabilny `Log incoming rate` równy `Log written rate` + `Panorama/Syslog forward rate` z `0` odrzuceń w kolejkach `Traffic`/`Threat`. `show logging-status` raportuje `Panorama Log Connection: Connected` z bieżącymi znacznikami czasu. `show running resource-monitor second last 60` potwierdza zrównoważone rdzenie DP CPU (`<45%`), `packet buffer <30%` oraz `packet descriptor <25%`.',
      comparisonTable: {
        title: 'Sygnatury awarii telemetrii i wyczerpania zasobów Dataplane w PAN-OS',
        headers: ['Wyczerpany etap', 'Główny objaw w CLI', 'Wpływ na ruch / bezpieczeństwo', 'Natychmiastowe bezpieczne działanie'],
        rows: [
          ['DP Log Ring / `logrcvr`', 'Odrzucenia w `debug log-receiver statistics`; delty `log_*`', 'Ruch przechodzi normalnie; luki w logach Traffic/Threat', 'Usunąć `Log at Session Start`; wyłączyć debug pcaps; naprawić wolny Syslog/Panorama'],
          ['MP CPU (`logrcvr` / `mgmtsrvr`)', '`show system resources` MP >90%; powolne UI/commity', 'Dataplane przekazuje ruch; UI/Panorama/commity stoją', 'Włączyć log suppression; wstrzymać ciężkie raporty/eksporty API'],
          ['DP CPU (pojedynczy rdzeń)', '`resource-monitor second` 1 rdzeń 99%, inne 20%', 'Mikroopóźnienia / dropy na jednym dużym przepływie', 'Sprawdzić flagę offload w `show session id`; zdjąć zbędny CTD/decrypt z wewnętrznej BD'],
          ['Packet Buffers / Descriptors', '`packet buffer` lub `descriptor` >85%; `pkt_alloc_err`', 'Straty pakietów na przeciążonym wyjściu lub w strefie powodzi', 'Zweryfikować Packet Buffer Protection + Classified DoS / Zone Protection']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Logi Traffic w Panorama wykazują 10-minutowe luki w godzinach szczytu, jednak sesje użytkowników przechodzą poprawnie, a DP CPU w `show system resources` wynosi 25%.',
          causes: [
            'Na ruchliwych regułach DNS/Web lub `interzone-default` przypadkowo włączono `Log at Session Start`, zalewając DP Log Ring Buffer i wewnętrzną kolejkę `logrcvr`.',
            'Połączenie z Panorama Log Collector (TCP/3978) lub zewnętrzny serwer Syslog utknął, zatykając bufory wysyłkowe `logrcvr`.'
          ],
          resolution: [
            'Uruchom `debug log-receiver statistics` oraz `show logging-status`, aby sprawdzić liczniki `Discarded` / `Queue full` i stan połączenia z Panorama.',
            'Wyłącz `Log at Session Start` na regułach o wysokim CPS (zostaw wyłącznie `Log at Session End`) i potwierdź osiągalność przez dedykowany Service Route `Log Collector`.'
          ]
        },
        {
          symptom: 'Web UI Management Plane przekracza limit czasu, a commity stoją w kolejce za `logrcvr` zużywającym 95% CPU na `show system resources`.',
          causes: [
            'Niefitrowane przechwytywanie pakietów Threat (`extended-capture` lub `single-packet`) wyzwala się nieprzerwanie na hałaśliwej sygnaturze IPS lub skanie portów.',
            'Partycja logów (`show system disk-space`) osiągnęła 100% lub potok niestłumionych logów zalał `logd`/`logrcvr`.'
          ],
          resolution: [
            'Sprawdź `show running resource-monitor`, `show system disk-space` i `debug dataplane packet-diag show setting`.',
            'Wyłącz wszystkie aktywne przechwytywania `packet-diag` (`debug dataplane packet-diag clear all`), wyłącz ciągły PCAP Threat i potwierdź spadek CPU `logrcvr`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź rekord logu ruchu lub zagrożenia z Dataplane Log Ring Buffer przez wewnętrzną szynę DP-to-MP do `logrcvr`/`logd` w Management Plane i dalej do Panorama/Syslog — gdzie logi giną najpierw podczas DDoS lub awarii Log Collectora?',
          a: 'Rdzenie Dataplane zapisują binarne rekordy logów w stałych pierścieniach DP Log Ring Buffers i przekazują je wewnętrzną szyną do `logrcvr` w Management Plane. `logrcvr` parsuje i rozsyła rekordy równocześnie do zapisu lokalnego (`logd` -> SSD) i kolejek wysyłkowych (Panorama Log Collector TCP/3978 oraz Syslog). Podczas awarii Log Collectora bufory `logrcvr` w RAM zapełniają się do limitu kolejki zewnętrznej (liczniki odrzuceń `logrcvr`), zachowując zapis lokalny do limitu dyskowego; podczas ekstremalnej powodzi DDoS jako pierwszy nadpisuje się sam DP Log Ring Buffer — celowo porzucając nadmiar telemetrii, aby przekazywanie pakietów nigdy nie stanęło.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego włączenie `Log at Session Start` na regułach o wysokim CPS lub przechwytywania `All-Sessions` wysyca kolejkę DP-to-MP i wywołuje skok CPU `logrcvr` w Management Plane, nawet gdy przekazywanie dataplane działa zdrowo?',
          a: '`Log at Session Start` zmusza dataplane do generowania DWÓCH wpisów logów dla każdego przepływu (start + koniec) zamiast jednego — podwajając ruch na szynie, parsowanie w `logrcvr`, IOPS dysku oraz wysyłkę do Panorama/Syslog przy skokach 20k+ CPS (i rejestrując na starcie niepewny `undecided` App-ID!). Podpięcie `packet-capture` Threat/Data do hałaśliwych reguł dokłada kopiowanie surowych ramek szyną DP-to-MP, dławiąc `logrcvr` i opóźniając commity Management Plane przy sprawnym przekazywaniu DP.',
          difficulty: 'Senior'
        },
        {
          q: 'Przedstaw nieinwazyjny tok triażu korelujący `show running resource-monitor second last 60`, `debug log-receiver statistics` i `show counter global filter delta yes`, gdy Packet Buffers przekraczają 85%, a `logrcvr` nie nadąża.',
          a: 'Wykonuj wyłącznie telemetrię read-only bez włączania niefiltrowanego `packet-diag`: (1) `show running resource-monitor second last 60` oddziela szczyty poszczególnych rdzeni DP CPU od `packet buffer` / `packet descriptor`; (2) `show running packet-buffer-protection` ujawnia dokładną strefę wejściową/źródłowy IP wysycający bufory; (3) `show counter global filter delta yes severity drop` + `category log` oddziela aktywne odrzucenia pakietów (`pkt_alloc_err`, `flow_dos_*`) od przepełnień pierścienia logów DP; a (4) `debug log-receiver statistics` + `show system resources` dowodzi, czy `logrcvr` blokuje się na wysyłce Panorama/Syslog, czy na hałaśliwych regułach `Log at Session Start`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: audyt szyny telemetrii (`logrcvr`), tłumienia logów i 1-sekundowego triażu zasobów',
        objectives: [
          'Czysto zinterpretować `debug log-receiver statistics`, `show logging-status` oraz `show system disk-space`.',
          'Wymusić higienę `Log at Session End` i redundantne cele TLS Syslog w `Log Forwarding Profile`.'
        ],
        steps: [
          'Zapisz `baseline-log.xml` na laboratoryjnej zaporze PAN-OS.',
          'Zbadaj bazowe `debug log-receiver statistics`, `show running resource-monitor second last 30` i `show counter global filter delta yes category log`.',
          'Skonfiguruj `LFP-CORP-STANDARD` z redundantnymi serwerami Syslog oraz wymuś `log-start no log-end yes` na `interzone-default` i regułach testowych.',
          'Sprawdź `commit validate`, zweryfikuj `show logging-status` i wykonaj czysty rollback do `baseline-log.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 14: pan-operational-recovery-rma
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-operational-recovery-rma',
    {
      title: 'Ранбук операційного відновлення: заміна RMA, збої Auto-Commit, Maintenance Mode (MRT) та оновлення HA',
      designBrief: 'Виконуйте впевнені процедури відновлення PAN-OS: узгодження серійника/ліцензій/Master-Key при RMA, порятунок при збої Auto-Commit через Maintenance Recovery Mode (MRT) та оновлення ПЗ HA спершу на Passive.',
      overview: 'Коли у фізичного фаєрволу відмовляє SSD/flash, при завантаженні після пошкодженого оновлення падає `autocommit` або потрібно виконати живий апгрейд пари HA з PAN-OS 11.1 на 11.2 у жорстке вікно змін, спокійне точне виконання перетворює потенційні багатогодинні інциденти Sev-1 на 10-хвилинне відновлення. Старші інженери PAN-OS мають досконало володіти **послідовністю заміни RMA** (реєстрація CSP, `request license fetch`, паритет Master Key, вирівнювання ПЗ й динамічного контенту, імпорт `Device State` або прив’язка Panorama), порятунком через консоль **Maintenance Recovery Tool (MRT)** і **поетапним оновленням HA спершу на Passive**.',
      keyConcepts: [
        {
          term: 'Чеклист паритету заміни обладнання RMA',
          detail: 'Перед підключенням кабелів RMA-блоку до живої HA-пари чи Panorama: (1) зареєструйте RMA серійник і перенесіть ліцензії в Palo Alto Customer Support Portal (CSP); (2) підключіть тимчасовий MGT IP -> виконайте `request license fetch`; (3) встановіть базовий/патчевий образ PAN-OS І контент Apps & Threats / Antivirus / WildFire **точнісінько як на вцілілому пірі**; (4) вирівняйте Master Key (`request system master-key-set`) ДО імпорту `Device State` або Panorama Template/DG.'
        },
        {
          term: 'Збої Auto-Commit (`autocommit failed`)',
          detail: 'Під час кожного завантаження PAN-OS запускає автоматичний стартовий коміт (`autocommit`), що завантажує `running-config.xml` у демони management/dataplane. Пошкоджений XML, відсутні посилання динамічного контенту після даунгрейду PAN-OS або збій флеш-пам’яті зривають `autocommit` — залишаючи пристрій недоступним по dataplane і блокуючи звичайний push політик до усунення.'
        },
        {
          term: 'Завантаження в Maintenance Mode (`MRT` — Maintenance Recovery Tool)',
          detail: 'Переривання завантаження через серійну консоль (`9600 8N1` — введіть `maint` на запрошенні boot) або команда `debug system maintenance-mode` переводять фаєрвол у **Maintenance Recovery Tool (MRT)**. З MRT можна змонтувати розділи диска, експортувати `running-config.xml` / файли tech-support через SCP/TFTP, відкотитися до чистого розділу образу PAN-OS (`Sysroot0`/`Sysroot1`) або виконати `Factory Reset` перед повторним імпортом чистої конфігурації.'
        },
        {
          term: 'Безперервна послідовність оновлення HA-пари (11.1 -> 11.2)',
          detail: 'Суворий порядок: (1) оновіть **Panorama** ПЕРШОЮ (`Panorama >= Firewall PAN-OS`); (2) перевірте здоров’я HA та експортуйте `Device State` і `running-config.xml` з Active; (3) оновіть динамічний контент Apps & Threats + Antivirus на ОБОХ пристроях (звірте мінімальну версію контенту в Release Notes!); (4) оновіть **Passive** пристрій ПЕРШИМ -> завантажте та встановіть базовий образ (`11.2.0`) + цільовий реліз (`11.2.x`) -> перезавантажте Passive -> дочекайтеся `HA State: passive` + `Config Sync: synchronized`; (5) виконайте ручний фейловер (`request high-availability state suspend` на Active); (6) перевірте трафік на новому Active -> оновіть колишній Active.'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: активна/пасивна HA-пара PA-3420 (`FW-01` Active, `FW-02` Passive) під керуванням Panorama потребує двох критичних процедур: (A) екстреної заміни RMA несправного шасі `FW-02` без переривання продакшн-трафіку `FW-01`, та (B) планового оновлення PAN-OS 11.1 -> 11.2 із чіткою точкою скасування.',
        'Шляхи навігації в GUI: керуйте динамічними оновленнями й завантаженням ПЗ у `Device > Dynamic Updates` та `Device > Software` (або `Panorama > Device Deployment > Software / Dynamic Updates`). Експортуйте `Device State` у `Device > Setup > Operations > Export device state`. Перемикайте HA вручну в `Device > High Availability > Operational Commands > Suspend local device`.',
        'Пастка параметра — вимога базового образу та розбіжність контенту в HA: (1) оновлення з `11.1.4` до `11.2.4` вимагає завантаження ОБОХ образів: `11.2.0` **base image** І `11.2.4` **maintenance image** (встановлювати/перезавантажувати достатньо лише `11.2.4`, щойно `11.2.0` завантажено!); (2) під час мінорного/мажорного апгрейду HA синхронізація сесій (`HA2`) тимчасово зупиняється або не сумісна між різними версіями — саме тому обов’язкова перевірка чистого старту Passive І негайна валідація додатків одразу після призупинення Active.',
        'Передумови та попередження про операційний ризик: (1) ніколи не підключайте порти HA1/HA2/Dataplane RMA-пристрою в живу пару HA ДО вирівнювання версії PAN-OS, динамічного контенту та конфігурації `Passive`/`group-id` — підключення нового чи невідповідного RMA-пристрою миттєво викликає статус `Non-functional` або перезаписує конфігурацію, якщо пріоритет виявиться нижчим! (2) Завжди перевіряйте доступність серійної консолі (`9600 8N1`) ДО перезавантаження PAN-OS або входу в MRT.',
        'Детермінована процедура відкату (Rollback): (1) якщо оновлений Passive не пройшов `autocommit` чи перевірки на Кроці 4, залиште Active недоторканим (100% трафіку працює здорово!), перезавантажте Passive у **MRT (`maint`)** через консоль, оберіть попередній розділ `Sysroot` PAN-OS (`11.1.x`) або відновіть знімок `Device State` та пересинхронізуйтеся; (2) якщо після фейловеру на оновлений `FW-02` на Кроці 5 виявляються регресії App-ID/TLS/BGP, НЕГАЙНО виконайте `request high-availability state suspend` на `FW-02` для миттєвого повернення на незайманий `FW-01` (`11.1.x`), після чого спокійно даунгрейдніть `FW-02` офлайн.'
      ],
      cliTitles: [
        'Попередня підготовка RMA: отримання ліцензій, паритет Master Key і вирівнювання ПЗ/контенту',
        'Перевірка оновлення HA, аудит Auto-Commit і керований фейловер / відкат'
      ],
      expected: 'Simulated evidence (offline lab model): на RMA-пристрої `request license fetch` активує ідентичні підписки Threat/GP/Support, `show system info` підтверджує збіг `sw-version: 11.2.4` та `app-version`, а `show jobs type AutoCom` повертає `FIN / OK`. Під час апгрейду HA `FW-02` переходить `initializing -> passive` із `HA1/HA2 Up`, а призупинення `FW-01` чисто переносить активне пересилання на `FW-02` із субсекундним GARP.',
      comparisonTable: {
        title: 'Матриця втручання для відновлення та життєвого циклу PAN-OS',
        headers: ['Сценарій', 'Основний інструмент / режим', 'Що зберігається', 'Критичний підводний камінь'],
        rows: [
          ['Заміна HA-піра по RMA', 'CSP License Fetch + `Device State` / Panorama', 'Локальні сертифікати, ключі, прив’язка Panorama (через Device State)', 'Не вмикайте кабелі HA/dataplane до повного збігу ОС, контенту й Master Key'],
          ['Збій `autocommit` при старті', 'Серійна консоль + `MRT` (`maint`) або `load config from`', 'Збережені знімки й експортований XML у флеші', 'Даунгрейд PAN-OS без відкату новішої схеми XML зриває autocommit'],
          ['Блокування доступу / збій Flash', 'Maintenance Recovery Tool (`MRT`)', 'Можна витягти через SCP/TFTP перед Factory Reset', 'Вимагає фізичної/OOB серійної консолі (`9600 8N1`) для вводу `maint` на старті'],
          ['Оновлення ОС пари HA', 'Panorama першою -> Passive -> Перевірка -> Failover -> Active', 'Усі конфіги й активні сесії (крім паузи на різницю версій)', 'Обов’язково завантажити базовий образ `x.y.0` перед інсталяцією `x.y.z`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Замінений по RMA фаєрвол приєднується до Panorama/HA, коміти проходять, але всі тунелі IPsec VPN і RADIUS-сервери не проходять автентифікацію.',
          causes: [
            'RMA-пристрій завантажився із заводським **Master Key**, відмінним від оригіналу чи Panorama, пошкодивши імпортовані шифровані секрети (`PSK`, `RADIUS secret`, приватний ключ `SAML`).',
            'Ліцензії RMA не були завантажені з CSP (`request license fetch`), через що функції IPsec/GP або Threat вимкнулися.'
          ],
          resolution: [
            'Перевірте `request license info` на наявність усіх відповідних підписок.',
            'Вирівняйте Master Key (`request system master-key-set`) під вцілілий пір/Panorama (або повторно імпортуйте `Device State` із правильним Master Key / перепушіть секрети з Panorama).'
          ]
        },
        {
          symptom: 'Після перезавантаження зі спробою даунгрейду чи перерваного апгрейду консоль фаєрволу друкує `Auto-commit failed`, а порти dataplane лежать.',
          causes: [
            'Поточний `running-config.xml` містить атрибути новішої XML-схеми / App-ID, які відхиляються старішою завантаженою версією PAN-OS.',
            'Пошкоджена файлова система чи перервана інсталяція образу.'
          ],
          resolution: [
            'Зайдіть через MGT/Console і перевірте `show jobs type AutoCom` та `less mp-log mgmtsrvr.log`, щоб знайти точний рядок збійного XML.',
            'Або завантажтеся в **MRT (`maint`)**, щоб повернути попередній розділ `Sysroot` (`PANOS`), або завантажте до-апгрейдний знімок саме для цієї версії ОС (`load config from pre-upgrade.xml` + `commit`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть крок за кроком заміну обладнання RMA для зламаного HA-піра від передачі ліцензій у CSP та вирівнювання Master Key до імпорту `Device State` / шаблону Panorama і перевірки HA-синхронізації.',
          a: 'Тримайте новий блок ізольованим; ніколи не вмикайте кабелі HA/dataplane першими. (1) Зареєструйте серійний номер заміни та перенесіть ліцензії в Palo Alto CSP; (2) завантажте RMA на тестовому порту MGT і виконайте `request license fetch`; (3) встановіть актуальні динамічні оновлення (Apps & Threats/AV) і точну версію PAN-OS як на вцілілому пірі; (4) задайте ідентичний **Master Key** (`request system master-key-set`), щоб шифровані ключі/PSK не зіпсувалися під час імпорту; (5) імпортуйте `Device State` (або прив’яжіть до Panorama Template Stack/DG із правильними локальними HA/MGT IP та пріоритетом); (6) переконайтеся в чистому `autocommit` та валідній локальній HA-конфігурації ДО підключення кабелів HA1/HA1-Backup/HA2/dataplane і перевірте `show high-availability state-synchronization`.',
          difficulty: 'Principal'
        },
        {
          q: 'Що спричиняє Auto-Commit Failure під час завантаження PAN-OS і як застосувати Maintenance Recovery Mode (MRT) через серійну консоль для відновлення без втрати конфігурації?',
          a: 'Збій Auto-Commit виникає, коли `running-config.xml` не проходить валідацію схеми на старті — зазвичай через даунгрейд PAN-OS без відкату новіших функцій схеми, відсутні визначення App-ID у старішому динамічному пакеті або пошкодження флеш-пам’яті. По серійній консолі (`9600 8N1`) перервіть завантаження вводом `maint` (або командою `debug system maintenance-mode`, якщо CLI ще відповідає), щоб увійти в **MRT**. Усередині MRT змонтуйте розділ конфігурації/логів, вивантажте `running-config.xml` і tech-support через SCP/TFTP, перемкніть завантажувальний розділ назад на чистий `Sysroot` (`Set Operational Mode` / `Boot image`) або зробіть factory-reset і одразу імпортуйте врятований до-змінний XML-знімок.',
          difficulty: 'Principal'
        },
        {
          q: 'Вибудуйте безперервну послідовність оновлення пари HA з PAN-OS 11.1 на 11.2, включно з вимогами пакетів контенту, контрольними точками Passive-first і точними критеріями скасування для швидкого відкату.',
          a: 'Першою оновіть **Panorama**, щоб Panorama >= версії фаєрволу. Другим кроком експортуйте `Device State` + `running-config.xml` з Active, встановіть мінімально необхідний пакет Apps & Threats на ОБОХ пристроях і завантажте базовий образ `11.2.0` + цільовий патч `11.2.x`. Третім кроком оновіть ПЕРШИМ **Passive (`FW-02`)**, дочекайтеся повного перезавантаження, `AutoCom` `FIN/OK` і статусу `HA State: passive` + `HA1/HA2 Up`. Четвертим кроком призупиніть Active (`FW-01`), щоб перевірити живий трафік на `FW-02` (`11.2.x`). Критерій скасування: якщо піри BGP, IPsec SA, TLS-дешифрування чи критичні проби ERP падають протягом T+10 хвилин, негайно виконайте `request high-availability state suspend` на `FW-02`, миттєво повернувши трафік на недоторканий `FW-01` (`11.1.x`) ще до оновлення `FW-01`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна робота: підготовка RMA, перевірка Auto-Commit і хронологія оновлення Passive-first',
        objectives: [
          'Перевірити експорт `Device State`, паритет Master Key і команди підготовки базового образу `x.y.0`.',
          'Відпрацювати `show jobs type AutoCom` і контрольні точки призупинення/відкату Passive-first HA.'
        ],
        steps: [
          'На лабораторному фаєрволі / парі HA експортуйте `Device State` і збережіть `pre-upgrade-baseline.xml`.',
          'Виконайте `show system info`, `request license info`, `request content upgrade check` та `show jobs type AutoCom` для підтвердження готовності до оновлення.',
          'Задокументуйте покрокову консольну процедуру входу в `MRT` (`maint`) та відновлення чистого знімка.',
          'Відпрацюйте кероване перемикання (`request high-availability state suspend`) і перевірку миттєвого повернення.'
        ]
      }
    },
    {
      title: 'Runbook odzyskiwania operacyjnego: wymiana RMA, awarie Auto-Commit, Maintenance Mode (MRT) i aktualizacje HA',
      designBrief: 'Realizuj bezpanikowe procedury odzyskiwania PAN-OS: zgodność numeru seryjnego/licencji/Master-Key przy RMA, ratunek po awarii Auto-Commit w Maintenance Recovery Mode (MRT) oraz aktualizacje HA najpierw na Passive.',
      overview: 'Gdy w zaporze fizycznej padnie SSD/flash, podczas rozruchu po uszkodzonej aktualizacji zawiedzie `autocommit` albo trzeba przeprowadzić aktualizację pary HA na żywo z PAN-OS 11.1 do 11.2 w ścisłym oknie zmian, opanowane wykonanie skraca wielogodzinne awarie Sev-1 do 10-minutowego odzyskiwania. Starsi inżynierowie PAN-OS muszą opanować **sekwencję wymiany RMA** (rejestracja CSP, `request license fetch`, zgodność Master Key, zrównanie OS/dynamicznych aktualizacji, import `Device State` lub powiązanie Panorama), ratunek przez konsolę **Maintenance Recovery Tool (MRT)** oraz **aktualizację HA najpierw na Passive**.',
      keyConcepts: [
        {
          term: 'Lista kontrolna zgodności wymiany sprzętowej RMA',
          detail: 'Zanim wepniesz jednostkę RMA do działającej pary HA lub Panorama: (1) zarejestruj numer seryjny RMA i przenieś licencje w Palo Alto Customer Support Portal (CSP); (2) podepnij tymczasowy IP MGT -> wykonaj `request license fetch`; (3) zainstaluj wersję bazową/poprawkową PAN-OS ORAZ zawartość Apps & Threats / Antivirus / WildFire **identyczną z ocalałym partnerem**; (4) wyrównaj Master Key (`request system master-key-set`) PRZED importem `Device State` lub Panorama Template/DG.'
        },
        {
          term: 'Awarie Auto-Commit (`autocommit failed`)',
          detail: 'Każde uruchomienie PAN-OS wykonuje automatyczny commit startowy (`autocommit`) ładujący `running-config.xml` do demonów zarządzania i dataplane. Uszkodzony XML, brakujące definicje dynamic content po obniżeniu wersji PAN-OS lub awaria pamięci flash powodują błąd `autocommit` — odcinając dataplane i blokując zwykłe wypychanie polityk aż do naprawy.'
        },
        {
          term: 'Uruchomienie w Maintenance Mode (`MRT` — Maintenance Recovery Tool)',
          detail: 'Przerwanie rozruchu z konsoli szeregowej (`9600 8N1` — wpisz `maint` przy komunikacie startowym) lub wydanie `debug system maintenance-mode` uruchamia zaporę w **Maintenance Recovery Tool (MRT)**. W MRT zamontujesz partycje dysku, wyeksportujesz `running-config.xml` / pliki tech-support przez SCP/TFTP, cofniesz partycję startową PAN-OS (`Sysroot0`/`Sysroot1`) albo wykonasz `Factory Reset` przed ponownym wgraniem czystej konfiguracji.'
        },
        {
          term: 'Bezprzerwowe sekwencjonowanie aktualizacji pary HA (11.1 -> 11.2)',
          detail: 'Ścisła kolejność: (1) zaktualizuj **Panorama** JAKO PIERWSZĄ (`Panorama >= Firewall PAN-OS`); (2) zweryfikuj stan HA + wyeksportuj `Device State` i `running-config.xml` z Active; (3) zaktualizuj dynamiczną bazę Apps & Threats + Antivirus na OBU jednostkach (sprawdź minimalną wymaganą wersję w Release Notes!); (4) zaktualizuj **Passive** JAKO PIERWSZĄ -> pobierz i wgraj obraz bazowy (`11.2.0`) + docelowe wydanie (`11.2.x`) -> zrestartuj Passive -> poczekaj na `HA State: passive` + `Config Sync: synchronized`; (5) przełącz ręcznie (`request high-availability state suspend` na Active); (6) zweryfikuj ruch na nowym Active -> zaktualizuj poprzednią Active.'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: para HA PA-3420 Active/Passive (`FW-01` Active, `FW-02` Passive) zarządzana przez Panorama wymaga dwóch krytycznych procedur: (A) awaryjnej wymiany RMA uszkodzonej obudowy `FW-02` bez przerywania ruchu produkcyjnego na `FW-01` oraz (B) planowej aktualizacji PAN-OS 11.1 -> 11.2 z jawną bramką przerwania.',
        'Ścieżki nawigacji w GUI: zarządzaj aktualizacjami dynamicznymi i pobieraniem obrazów w `Device > Dynamic Updates` i `Device > Software` (lub `Panorama > Device Deployment > Software / Dynamic Updates`). Eksportuj `Device State` w `Device > Setup > Operations > Export device state`. Wywołuj przełączenia HA w `Device > High Availability > Operational Commands > Suspend local device`.',
        'Pułapka parametru — wymóg obrazu bazowego i rozjazd zawartości w HA: (1) aktualizacja z `11.1.4` do `11.2.4` wymaga pobrania OBU obrazów: `11.2.0` **base image** ORAZ `11.2.4` **maintenance image** (wystarczy zainstalować/zrestartować tylko `11.2.4` po pobraniu `11.2.0`!); (2) podczas aktualizacji HA między wydaniami synchronizacja sesji (`HA2`) chwilowo pauzuje lub bywa niezgodna przy różnicy wersji — dlatego potwierdzenie czystego startu Passive ORAZ natychmiastowa walidacja sond aplikacji zaraz po zawieszeniu Active są obowiązkowe.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) nigdy nie podłączaj kabli HA1/HA2/Dataplane jednostki RMA bezpośrednio do żywej pary HA przed weryfikacją wersji PAN-OS, zawartości dynamicznej i konfiguracji `Passive`/`group-id` — wpięcie fabrycznej lub niezgodnej wersji jednostki RMA powoduje natychmiastowe błędy `Non-functional` lub nadpisanie konfiguracji przy niższym priorytecie! (2) Zawsze zweryfikuj dostęp do konsoli szeregowej (`9600 8N1`) przed restartem PAN-OS lub wejściem w MRT.',
        'Deterministyczna procedura rollbacku: (1) jeśli nowo zaktualizowany Passive nie przejdzie `autocommit` lub kontroli zdrowia w Kroku 4, zostaw Active nietknięty (100% ruchu działa zdrowo!), zrestartuj Passive do **MRT (`maint`)** przez konsolę, wskaż poprzednią partycję `Sysroot` PAN-OS (`11.1.x`) lub przywróć migawkę `Device State` i ponownie zsynchronizuj; (2) jeśli przełączenie na zaktualizowany `FW-02` w Kroku 5 ujawni regresję App-ID/TLS/BGP, NATYCHMIAST wydaj `request high-availability state suspend` na `FW-02`, aby w sekundy wrócić na nietknięty `FW-01` (`11.1.x`), a potem spokojnie obniż wersję `FW-02` offline.'
      ],
      cliTitles: [
        'Przygotowanie RMA na stole: pobranie licencji, zgodność Master Key i wyrównanie OS/zawartości',
        'Weryfikacja aktualizacji HA, audyt Auto-Commit oraz kontrolowane przełączenie / rollback'
      ],
      expected: 'Simulated evidence (offline lab model): na jednostce RMA `request license fetch` aktywuje identyczne subskrypcje Threat/GP/Support, `show system info` potwierdza zgodne `sw-version: 11.2.4` i `app-version`, a `show jobs type AutoCom` zwraca `FIN / OK`. Podczas aktualizacji HA `FW-02` przechodzi `initializing -> passive` z `HA1/HA2 Up`, a zawieszenie `FW-01` czysto przenosi aktywne przekazywanie na `FW-02` w ramach subsekundowej zbieżności GARP.',
      comparisonTable: {
        title: 'Macierz interwencji odzyskiwania i cyklu życia PAN-OS',
        headers: ['Scenariusz', 'Główne narzędzie / tryb', 'Zachowane dane', 'Krytyczna pułapka'],
        rows: [
          ['Wymiana partnera HA w RMA', 'CSP License Fetch + `Device State` / Panorama', 'Lokalne certyfikaty, klucze, powiązanie Panorama (przez Device State)', 'Nie wpinaj kabli HA/dataplane zanim OS, zawartość i Master Key nie będą zgodne'],
          ['Błąd `autocommit` przy rozruchu', 'Konsola szeregowa + `MRT` (`maint`) lub `load config from`', 'Zapisane migawki i wyeksportowany XML we flashu', 'Obniżenie wersji PAN-OS bez wycofania nowszej składni XML powoduje błąd autocommit'],
          ['Zablokowanie / uszkodzony Flash', 'Maintenance Recovery Tool (`MRT`)', 'Możliwe do pobrania przez SCP/TFTP przed Factory Reset', 'Wymaga fizycznej/OOB konsoli szeregowej (`9600 8N1`) do wpisania `maint` przy starcie'],
          ['Aktualizacja OS pary HA', 'Panorama najpierw -> Passive -> Test -> Failover -> Active', 'Cała konfiguracja i aktywne sesje (poza chwilą różnicy wersji)', 'Trzeba pobrać obraz bazowy `x.y.0` przed instalacją wydania `x.y.z`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zastępcza zapora RMA dołącza do Panorama/HA, commity przechodzą, ale wszystkie tunele IPsec VPN i serwery RADIUS odrzucają uwierzytelnianie.',
          causes: [
            'Jednostka RMA uruchomiła się z fabrycznym **Master Key** różnym od oryginału lub Panorama, uszkadzając zaimportowane szyfrowane sekrety (`PSK`, `RADIUS secret`, klucz prywatny `SAML`).',
            'Licencje RMA nie zostały pobrane z CSP (`request license fetch`), wyłączając funkcje IPsec/GP lub Threat.'
          ],
          resolution: [
            'Sprawdź `request license info`, aby potwierdzić wszystkie pasujące subskrypcje.',
            'Wyrównaj Master Key (`request system master-key-set`) do ocalałego partnera/Panorama (lub ponownie zaimportuj `Device State` wyeksportowany z pasującym Master Key / wypchnij sekrety z Panorama).'
          ]
        },
        {
          symptom: 'Po restarcie z próbą obniżenia wersji lub po przerwanej aktualizacji konsola zapory drukuje `Auto-commit failed`, a porty dataplane nie wstają.',
          causes: [
            'Bieżący `running-config.xml` używa nowszego schematu XML lub atrybutów App-ID odrzucanych przez starszą uruchomioną wersję PAN-OS.',
            'Uszkodzony system plików lub przerwana instalacja obrazu.'
          ],
          resolution: [
            'Zaloguj się przez MGT/Console i sprawdź `show jobs type AutoCom` oraz `less mp-log mgmtsrvr.log`, aby znaleźć dokładną wadliwą linię XML.',
            'Uruchom **MRT (`maint`)**, aby przełączyć z powrotem na pasującą partycję `Sysroot` (`PANOS`), albo wczytaj migawkę sprzed aktualizacji zapisaną dokładnie dla tej wersji OS (`load config from pre-upgrade.xml` + `commit`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przeprowadź przez wymianę sprzętową RMA dla uszkodzonego partnera HA od transferu licencji w CSP i wyrównania Master Key aż po import `Device State` / szablonu Panorama i weryfikację synchronizacji HA.',
          a: 'Trzymaj nową jednostkę odizolowaną; nigdy nie podłączaj kabli HA/dataplane w pierwszej kolejności. (1) Zarejestruj numer seryjny wymiany i przenieś licencje w Palo Alto CSP; (2) uruchom RMA na testowym porcie MGT i wykonaj `request license fetch`; (3) zainstaluj aktualne paczki dynamiczne (Apps & Threats/AV) oraz dokładnie tę samą wersję PAN-OS co na ocalałym partnerze; (4) ustaw identyczny **Master Key** (`request system master-key-set`), aby zaszyfrowane klucze/PSK przetrwały import; (5) zaimportuj `Device State` (lub przypisz do Panorama Template Stack/DG z właściwymi lokalnymi IP HA/MGT i priorytetem); (6) zweryfikuj czysty `autocommit` i lokalną konfigurację HA PRZED wpięciem kabli HA1/HA1-Backup/HA2/dataplane i sprawdzeniem `show high-availability state-synchronization`.',
          difficulty: 'Principal'
        },
        {
          q: 'Co powoduje Auto-Commit Failure podczas startu PAN-OS i jak użyć Maintenance Recovery Mode (MRT) przez konsolę szeregową do odzyskania systemu bez utraty konfiguracji?',
          a: 'Awaria Auto-Commit występuje, gdy `running-config.xml` nie przechodzi walidacji schematu przy rozruchu — zwykle wskutek obniżenia wersji PAN-OS bez wycofania nowszych funkcji schematu, brakujących definicji App-ID ze starszej paczki dynamicznej lub uszkodzenia pamięci flash. Przez konsolę szeregową (`9600 8N1`) przerwij rozruch wpisując `maint` (lub użyj `debug system maintenance-mode`, jeśli CLI odpowiada), aby wejść w **MRT**. Wewnątrz MRT zamontuj partycję konfiguracji/logów, wyeksportuj `running-config.xml` i paczki tech-support na zewnątrz przez SCP/TFTP, przełącz partycję rozruchową z powrotem na sprawny obraz `Sysroot` (`Set Operational Mode` / `Boot image`) albo wykonaj factory-reset i natychmiast wgraj uratowaną migawkę XML sprzed zmian.',
          difficulty: 'Principal'
        },
        {
          q: 'Ułóż bezprzerwową sekwencję aktualizacji pary HA z PAN-OS 11.1 do 11.2, uwzględniając wymagania paczek zawartości, punkty kontrolne aktualizacji najpierw na Passive oraz dokładne kryteria przerwania i powrotu.',
          a: 'Najpierw zaktualizuj **Panorama**, tak aby Panorama >= wersji zapór. Następnie wyeksportuj `Device State` + `running-config.xml` z Active, zainstaluj minimalnie wymaganą wersję Apps & Threats na OBU jednostkach oraz pobierz obraz bazowy `11.2.0` wraz z docelową aktualizacją `11.2.x`. Po trzecie zaktualizuj **Passive (`FW-02`) JAKO PIERWSZĄ**, zaczekaj na pełny restart, `AutoCom` `FIN/OK` oraz `HA State: passive` + `HA1/HA2 Up`. Po czwarte zawieś Active (`FW-01`), aby przetestować żywy ruch na `FW-02` (`11.2.x`). Bramka przerwania: jeśli sąsiedztwa BGP, IPsec SA, deszyfrowanie SSL lub krytyczne sondy ERP zawiodą w ciągu T+10 minut, natychmiast uruchom `request high-availability state suspend` na `FW-02`, wracając na nietknięty `FW-01` (`11.1.x`) przed aktualizacją `FW-01`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: przygotowanie RMA, kontrola Auto-Commit i oś czasu aktualizacji Passive-first',
        objectives: [
          'Zweryfikować eksport `Device State`, zgodność Master Key oraz polecenia przygotowania obrazu bazowego `x.y.0`.',
          'Przećwiczyć `show jobs type AutoCom` i bramki zawieszenia/powrotu aktualizacji Passive-first HA.'
        ],
        steps: [
          'Na laboratoryjnej zaporze / parze HA wyeksportuj `Device State` i zapisz `pre-upgrade-baseline.xml`.',
          'Uruchom `show system info`, `request license info`, `request content upgrade check` oraz `show jobs type AutoCom`, aby potwierdzić gotowość do aktualizacji.',
          'Udokumentuj dokładną konsolową sekwencję wejścia w `MRT` (`maint`) oraz odzyskiwania czystej migawki.',
          'Przećwicz kontrolowane przełączenie (`request high-availability state suspend`) i natychmiastową walidację powrotu.'
        ]
      }
    }
  );

  // =========================================================================
  // TOPIC 15: pan-branch-ngfw-lifecycle-project
  // =========================================================================
  regTopic(
    'palo-alto',
    'pan-branch-ngfw-lifecycle-project',
    {
      title: 'Наскрізний життєвий цикл NGFW філії/заводу: Green-Field розгортання, перемикання та App-ID Hardening',
      designBrief: 'Реалізуйте повний цикл впровадження PA-1410/PA-440 HA у філії чи на заводі — від змінних ZTP/Panorama і перемикання dual-ISP BGP+BFD до App-ID харденінгу Policy Optimizer і 15-хвилинного відкату.',
      overview: 'Цей фінальний проєкт об’єднує всі 14 попередніх модулів у повторюваний **ранбук життєвого циклу NGFW філії та виробничого заводу** — проводячи реальний майданчик від початкової підготовки green-field (або пост-Expedition EOL міграції зі старого FortiGate/Cisco ASA з урахуванням, що Palo Alto Expedition досяг End of Life у січні 2025 року) крізь змінні Panorama Template Stack, подвійний ISP eBGP/IPsec + Zone Protection, User-ID/TLS Decryption, поетапне L2/L3 перемикання з **15-хвилинним детермінованим планом відкату** та 30-денне закріплення App-ID через Policy Optimizer.',
      keyConcepts: [
        {
          term: 'Етап 1 — Green-Field підготовка та змінні ZTP / Panorama Template',
          detail: 'Прив’яжіть обладнання майданчика (HA-пару `PA-1410` A/P) до регіонального Panorama Template Stack (`TPL-MODEL-PA1410` -> `TPL-PLANT-OT` -> `TPL-CORP-BASE`), параметризованого через `$mgt_ip`, `$wan_isp1_ip`, `$wan_isp2_ip`, `$lan_gw` і `$bgp_asn`. Перевірте ліцензування CSP, Master Key, паритет Apps & Threats та OOB Service Routes ДО відправлення або комутації.'
        },
        {
          term: 'Етап 2 — Зональна сегментація (Corp + Guest + промислові канали OT/SCADA Purdue)',
          detail: 'Ізолюйте `CORP-LAN`, `GUEST-WIFI`, `OT-PLC` (промислові рівні 1–2), `SCADA-DMZ` (рівень 3), `VPN-S2S` і `UNTRUST` в окремі Security Zones із каліброваними профілями Zone Protection (`ZPP-UNTRUST`, `ZPP-OT-STRICT`, що захищає чутливі ПЛК від широкомовних/скануючих штормів) та явним заборонним логуванням `interzone-default`.'
        },
        {
          term: 'Етап 3 — Конверсія після Expedition EOL і поетапне перемикання',
          detail: 'Оскільки Palo Alto Expedition досяг EOL у січні 2025 року, застарілі правила філіального ASA/FortiGate нормалізуються пайплайнами Python/REST XML (видалення мертвих правил і впорядкування `No-NAT` -> `DNAT` -> `DIPP`), перемикаються спочатку у вигляді чистих портових правил із приєднаними Security Profile Groups і ніколи не переводяться на жорсткий App-ID у ніч перемикання.'
        },
        {
          term: 'Етап 4 — Приймальні тести T+15 хв і детермінований відкат',
          detail: 'Тримайте нову HA-пару PAN-OS поруч зі старим маршрутизатором/фаєрволом із вимкненими порт-каналами комутатора. На перемиканні вмикаються порти PAN-OS і очищуються таблиці ARP/MAC ядра. Якщо тести P1 (синхронізація HA, dual-ISP BGP/BFD, IPsec-тунелі до HQ, DNS/User-ID, сигнали ERP/SCADA PLC) не проходять до T+15 хв — миттєво перемикайте порти комутатора назад на старе обладнання.'
        },
        {
          term: 'Етап 5 — Пост-перемикальне закріплення App-ID і дешифрування (Дні 1–30)',
          detail: 'Тиждень 1–2: аналізуйте `Monitor > Logs > Traffic` і Policy Optimizer `Apps Seen` (захоплюючи місячні/пакетні підпрограми OT та ERP). Тиждень 3: переводьте перевірені правила на App-ID + `application-default` (розв’язуючи явні залежності `ssl`/`web-browsing`) і впроваджуйте SSL Forward Proxy (ЛИШЕ для `CORP-LAN` — залишайте `OT-PLC` без дешифрування без сертифікації виробником!).'
        }
      ],
      architectureDetails: [
        'Бізнес-вимога та логічна топологія: виробничий завод на 400 користувачів поєднує корпоративні ноутбуки ERP (`CORP-LAN 10.40.10.0/24`), підрядний/гостьовий Wi-Fi (`GUEST 10.40.99.0/24`, спрямований на ISP-B через PBF із винятком `No-PBF` для RFC 1918) та ізольовану промислову клітину (`OT-PLC 10.40.200.0/24`, що обмінюється OPC-UA/Modbus виключно з `SCADA-DMZ 172.20.40.0/24`). Два провайдери (`ISP-A` оптика + `ISP-B` LTE/broadband) тримають Route-Based IKEv2 IPsec (`tunnel.11`, `tunnel.12`) до ЦОД HQ з eBGP + BFD і ECMP Symmetric Return.',
        'Зведена навігація GUI по життєвому циклу: `Panorama > Templates` (змінні стека й Zones/VRs/HA/Service Routes) -> `Panorama > Device Groups` (Pre-Rules для глобального EDL-блоку + Child DG правила заводу OT/Corp + Post-Rules) -> `Policies > Policy Based Forwarding` (вихід Guest через ISP-B) -> `Policies > NAT` (No-NAT VPN -> вузький DIPP) -> `Policies > Security` (`Apps Seen` Policy Optimizer для переходу на App-ID).',
        'Пастка параметра — дешифрування OT/ICS та агресивний Zone Protection: НІКОЛИ не застосовуйте SSL Forward Proxy дешифрування, глибоке TCP Proxy/перескладання чи агресивні `SYN Cookies` до промислових зон `OT-PLC` без явного схвалення вендора ПЛК/SCADA — контролери з жорсткими мілісекундними таймерами (`PROFINET`/`EtherNet-IP`/`Modbus TCP`) можуть зупинити лінію через буферизацію TLS MitM або вирізання опцій TCP.',
        'Передумови та попередження про операційний ризик: (1) до вікна T-0 підтвердьте: Panorama `Connected: yes`, `Config Sync: In Sync`, справні HA1/HA1-Backup/HA2 (`show high-availability all`), однакова версія Apps & Threats, локально збережено `pre-cutover-golden.xml` + експортовано `Device State`, а старі порт-канали комутатора промарковані й переведені в `shutdown` (НЕ висмикнуті фізично); (2) ніколи не поєднуйте фізичне перемикання + жорсткий перехід на App-ID + активацію SSL дешифрування в межах одного 2-годинного вікна.',
        'Детермінований 15-хвилинний ранбук відкату: на T+15 хв, якщо БУДЬ-ЯКА точка Go/No-Go не пройдена (`зламана синхронізація HA`, `лежить BGP/IPsec до HQ`, `втрачений heartbeat PLC-to-SCADA` або невирішений збій `ERP/User-ID`): (1) заморозьте всі зміни конфігурації фаєрволу; (2) на заводських комутаторах ядра `SW-CORE-01/02` виконайте `shutdown` на порт-каналах до `PA-1410-A/B`; (3) виконайте `no shutdown` на порт-каналах до старого фаєрволу/роутера; (4) очистьте ARP і MAC-таблиці ядра (`clear ip arp`, `clear mac address-table`) і підтвердьте відновлення BGP/IPsec/PLC за 3–5 хвилин; (5) проведіть розбір офлайн за збереженими логами PAN-OS Traffic/System.'
      ],
      cliTitles: [
        'До-перемикальний базовий конфіг заводу/філії: зони, PBF No-PBF, VPN No-NAT і захищена OT-політика',
        'Приймальні перевірки перемикання (T+0..T+15) та пост-перемикальний аудит App-ID'
      ],
      expected: 'Simulated evidence (offline lab model): до-перемикальний `commit validate` завершується без помилок; `show panorama-status` підтверджує `Connected` та `In Sync`; `show high-availability state` показує синхронізовану пару `active` / `passive`. Під час приймання на T+10 `show routing protocol bgp peer` показує піри HQ VPN у стані `Established` з BFD `Up`, `test pbf-policy-match` вибирає `NO-PBF-INTERNAL` для внутрішнього DNS, `test nat-policy-match` підтверджує `No-NAT` для VPN, а `ALLOW-OT-SCADA` пропускає `modbus`/`opc-ua` без буферизації дешифрування.',
      comparisonTable: {
        title: 'Етапи виконання життєвого циклу NGFW філії/заводу',
        headers: ['Фаза життєвого циклу', 'Головна мета', 'Обов’язкова контрольна точка', 'Дія при збої / відкаті'],
        rows: [
          ['Фаза 1: Підготовка', 'ZTP / Panorama Template Stack + Variables + Content Parity', '`commit validate`, `show panorama-status`, `show ha all`', 'Виправити змінні/контент офлайн; не відвантажувати неперевірений пристрій'],
          ['Фаза 2–3: Перемикання (T+0..15)', 'Перемикання портів + BGP/IPsec + портові правила', 'HA sync, BGP/BFD Up, IPsec SA Up, проби PLC і ERP ок', 'Межа T+15 Go/No-Go: вимкнути порти PAN, увімкнути старі порти, очистити ARP'],
          ['Фаза 4: Тижні 1–2', 'Базова телеметрія Traffic, Decryption, HIP і Threat', 'Перевірити `Apps Seen` у Policy Optimizer + `Decryption` логи', 'Залишити портові правила активними, фіксуючи приховані підпрограми'],
          ['Фаза 5: Тижні 3–4', 'Закріплення App-ID у Policy Optimizer і Corp SSL Proxy', 'Нуль несподіваних зсувів `policy-deny` у пакетних задачах', 'Відкотити лише окреме конвертоване правило на явний порт при прихованому батчі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'На T+8 під час перемикання філії тунелі IPsec до HQ (`tunnel.11`/`tunnel.12`) підіймаються (`show vpn ipsec-sa`), проте робочі станції ERP заводу не досягають серверів HQ, хоча інтернет працює.',
          causes: [
            'Загальне вихідне правило DIPP NAT захопило `CORP-LAN -> VPN-S2S`, тому що `NO-NAT-HQ-VPN` був відсутній або стояв НИЖЧЕ за `SNAT-PLANT-OUT` (або в анонсах BGP бракувало зворотного маршруту для `10.40.10.0/24`).',
            'У Security Policy не було дозвільного правила `CORP-LAN -> VPN-S2S`.'
          ],
          resolution: [
            'Виконайте `test nat-policy-match from CORP-LAN to VPN-S2S source 10.40.10.25 destination 10.10.50.10 protocol 6 destination-port 443` і `show routing protocol bgp rib-out`.',
            'Якщо виправлення не вдається чисто перевірити до T+15, негайно запустіть детермінований відкат портів комутатора, повернувши зв’язок заводу, і виправте порядок NAT офлайн.'
          ]
        },
        {
          symptom: 'Через три тижні після перемикання переведення `ALLOW-CORP-PORT-TEMP` на App-ID через Policy Optimizer ламає нічне вивантаження складських сканерів.',
          causes: [
            'Сканер використовує пропрієтарний протокол на TCP/8443 (`unknown-tcp`) або залежить від `ssl`/`web-browsing`, пропущених під час конвертації.',
            '7-денний фільтр Policy Optimizer пропустив місячні чи рідкісні пакетні протоколи.'
          ],
          resolution: [
            'Перегляньте `show log traffic direction equal backward query "(action eq deny)"` для IP сканера, щоб побачити точний App-ID (`unknown-tcp`) чи порт.',
            'Створіть вузьку сигнатуру Custom Application / точкове правило винятку для IP сканера (`TCP/8443`) або поверніть лише це правило до явного сервісу, зберігши харденінг App-ID на інших правилах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Спроєктуйте стандартизований шаблон Green-Field розгортання NGFW філії/заводу з використанням Panorama Template Variables, out-of-band Service Routes, відмовостійкості HA/ISP та сегментації зон OT/Corporate.',
          a: 'Побудуйте 3-шаровий Panorama Template Stack (`TPL-MODEL-HW` -> `TPL-PLANT-ZONE-VR` -> `TPL-CORP-BASE`) із `$variables` для MGT IP, ISP IP, шлюзів LAN і BGP ASN, щоб не клонувати шаблони вручну. Ізолюйте зони `CORP-LAN`, `GUEST`, `OT-PLC`, `SCADA-DMZ`, `VPN-S2S` і `UNTRUST` профілями Zone Protection, тримайте `OT-PLC` явно в `No-Decrypt`, спрямовуйте `GUEST` через вторинного ISP правилом PBF із `No-PBF` для RFC 1918 та підніміть два Route-Based IKEv2 `tunnel.x` до HQ з eBGP + BFD і VR `ECMP Symmetric Return` — правильно вказавши Service Routes для Panorama/WildFire/Syslog.',
          difficulty: 'Principal'
        },
        {
          q: 'Конвертуючи стару базу правил філіального ASA чи FortiGate у життєвий цикл PAN-OS після Expedition EOL (січ. 2025), як організувати перехід від портових правил перемикання до харденінгу App-ID у Policy Optimizer без зриву місячних ERP/OT-пакетів?',
          a: 'Оскільки Palo Alto Expedition досяг EOL у січні 2025 року, розберіть і дедуплікуйте старі правила ASA/FortiGate через Python/REST XML пайплайни (або утиліти міграції Strata Cloud Manager), відсійте правила з нулем влучань за 90 днів, вирівняйте порядок NAT (`No-NAT` -> `DNAT` -> `DIPP`) та перемкніться спочатку з чистими портово-сервісними правилами під Security Profile Groups. Витримайте повний 30-денний бізнес-/місячний цикл зі збором `Apps Seen` у Policy Optimizer, перш ніж поетапно переводити перевірені правила на суворий App-ID + `application-default` (явно додаючи залежності `Depends On`, як-от `ssl`/`web-browsing`).',
          difficulty: 'Principal'
        },
        {
          q: 'Визначте точні приймальні критерії Go/No-Go перемикання та тригери 15-хвилинного відкату, що розмежовують оптику L1/L2, збіжність BGP/IPsec, дропи NAT/App-ID та збої User-ID під час живого перемикання філії.',
          a: 'Залишайте старе обладнання ввімкненим за адміністративно вимкненими (`shutdown`) порт-каналами комутатора. На T+0 перемкніть порти й очистьте ARP/MAC ядра. Обов’язкові ворота до T+10: (1) `show high-availability state` Active/Passive синхронізовані; (2) `show routing protocol bgp peer` + `show routing bfd summary` Established; (3) `show vpn ipsec-sa` UP із підтвердженим `No-NAT` до HQ; (4) перевірено синтетичний сигнал PLC-to-SCADA, вхід ERP, DNS і User-ID. Якщо БУДЬ-ЯКА перевірка Tier-1 падає й не може бути однозначно продіагностована (`test nat-policy-match` / `show counter global`) та вирішена до T+15 — негайно виконайте `shutdown` на портах PAN-OS, `no shutdown` на старих портах, очистьте ARP/MAC ядра й поверніть роботу заводу за 3–5 хвилин.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Підсумкова лабораторна робота: повний до-перемикальний чеклист заводу, матриця PBF/No-NAT і 15-хвилинне тренування відкату',
        objectives: [
          'Зібрати інтегровану конфігурацію заводу PAN-OS, що поєднує ізоляцію зон OT/Corp, PBF `No-PBF`, VPN `No-NAT` та виняток `No-Decrypt` для OT.',
          'Провалідувати всі контрольні точки T+10 командами `test` і `show` CLI та відпрацювати детермінований відкат за знімком/портами.'
        ],
        steps: [
          'Збережіть `pre-capstone-golden.xml` на ізольованому лабораторному фаєрволі.',
          'Підготуйте зони (`CORP-LAN`, `GUEST`, `OT-PLC`, `SCADA-DMZ`), `NO-PBF-INTERNAL` + `PBF-GUEST-ISPB`, `NO-NAT-HQ-VPN` вище `SNAT-PLANT-OUT` і `ALLOW-OT-SCADA` + `NO-DECRYPT-OT-PLC`.',
          'Виконайте `commit validate`, перевірте `test pbf-policy-match`, `test nat-policy-match` та `test security-policy-match` у всіх 3 площинах (Corp->HQ VPN, Guest->Internet/DNS, OT->SCADA).',
          'Задокументуйте точний скрипт відкату `shutdown`/`no shutdown` на порт-каналах комутатора ядра та чисто відновіть `pre-capstone-golden.xml`.'
        ]
      }
    },
    {
      title: 'Kompleksowy cykl życia NGFW oddziału/zakładu: wdrożenie Green-Field, przełączenie i utwardzanie App-ID',
      designBrief: 'Zrealizuj kompletne wdrożenie pary HA PA-1410/PA-440 w oddziale lub zakładzie — od zmiennych ZTP/Panorama i przełączenia dual-ISP BGP+BFD po utwardzanie App-ID w Policy Optimizer i 15-minutowy rollback.',
      overview: 'To zwieńczenie integruje wszystkie 14 poprzednich modułów w powtarzalny **runbook cyklu życia NGFW oddziału i zakładu produkcyjnego** — prowadząc rzeczywistą lokalizację od przygotowania green-field (lub migracji po EOL Expedition ze starszego FortiGate/Cisco ASA, pamiętając, że Palo Alto Expedition osiągnęło End of Life w styczniu 2025 r.) przez zmienne Panorama Template Stack, dual-ISP eBGP/IPsec + Zone Protection, User-ID/TLS Decryption, etapowe przełączenie L2/L3 z **15-minutową deterministyczną bramką rollbacku** oraz 30-dniowe utwardzanie App-ID w Policy Optimizer.',
      keyConcepts: [
        {
          term: 'Faza 1 — Przygotowanie Green-Field i zmienne ZTP / Panorama Template',
          detail: 'Przypisz sprzęt lokalizacji (para HA `PA-1410` A/P) do regionalnego Panorama Template Stack (`TPL-MODEL-PA1410` -> `TPL-PLANT-OT` -> `TPL-CORP-BASE`) sparametryzowanego przez `$mgt_ip`, `$wan_isp1_ip`, `$wan_isp2_ip`, `$lan_gw` i `$bgp_asn`. Zweryfikuj licencje CSP, Master Key, zgodność Apps & Threats oraz OOB Service Routes PRZED wysyłką i okablowaniem.'
        },
        {
          term: 'Faza 2 — Segmentacja strefowa (Corp + Guest + przemysłowe kanały OT/SCADA Purdue)',
          detail: 'Odizoluj `CORP-LAN`, `GUEST-WIFI`, `OT-PLC` (poziomy przemysłowe 1–2), `SCADA-DMZ` (poziom 3), `VPN-S2S` oraz `UNTRUST` w odrębnych Security Zones z skalibrowanymi profilami Zone Protection (`ZPP-UNTRUST`, `ZPP-OT-STRICT` chroniący wrażliwe sterowniki PLC przed burzami broadcast/skanami) oraz jawnym logującym odrzuceniem `interzone-default`.'
        },
        {
          term: 'Faza 3 — Konwersja po Expedition EOL i przełączenie etapowe',
          detail: 'Ponieważ Palo Alto Expedition osiągnęło EOL w styczniu 2025 r., starsze reguły oddziałowe ASA/FortiGate są normalizowane przez potoki Python/REST XML (oczyszczone z martwych reguł i uporządkowane `No-NAT` -> `DNAT` -> `DIPP`), przełączane najpierw jako czyste reguły portowe z podpiętymi Security Profile Groups i nigdy nie są konwertowane na ścisłe App-ID w noc przełączenia.'
        },
        {
          term: 'Faza 4 — Akceptacja T+15 min i deterministyczny rollback przełączenia',
          detail: 'Utrzymuj nową parę HA PAN-OS równolegle ze starym routerem/zaporą przy wyłączonych port-channelach po stronie przełączników. Podczas przełączenia podnosisz porty PAN-OS i czyścisz tablice ARP/MAC rdzenia. Jeśli sondy P1 (synchronizacja HA, dual-ISP BGP/BFD, tunele IPsec do HQ, DNS/User-ID, sygnały ERP/SCADA PLC) nie przejdą do T+15 min — natychmiast przełącz porty przełącznika z powrotem na stary sprzęt.'
        },
        {
          term: 'Faza 5 — Utwardzanie App-ID i deszyfrowania po przełączeniu (Dni 1–30)',
          detail: 'Tydzień 1–2: obserwuj `Monitor > Logs > Traffic` oraz `Apps Seen` w Policy Optimizer (wychwytując miesięczne/wsadowe subaplikacje OT i ERP). Tydzień 3: konwertuj zweryfikowane reguły na App-ID + `application-default` (rozwiązując jawne zależności `ssl`/`web-browsing`) oraz wdróż SSL Forward Proxy (WYŁĄCZNIE dla `CORP-LAN` — pozostaw `OT-PLC` bez deszyfrowania bez certyfikacji producenta!).'
        }
      ],
      architectureDetails: [
        'Wymaganie biznesowe i topologia logiczna: zakład produkcyjny na 400 użytkowników utrzymuje korporacyjne laptopy ERP (`CORP-LAN 10.40.10.0/24`), Wi-Fi gości/podwykonawców (`GUEST 10.40.99.0/24` kierowane na ISP-B przez PBF z wykluczeniem `No-PBF` dla RFC 1918) oraz izolowaną komórkę przemysłową (`OT-PLC 10.40.200.0/24` komunikującą się po OPC-UA/Modbus wyłącznie z `SCADA-DMZ 172.20.40.0/24`). Dwa łącza ISP (`ISP-A` światłowód + `ISP-B` LTE/broadband) zakańczają Route-Based IKEv2 IPsec (`tunnel.11`, `tunnel.12`) do HQ Data Center z eBGP + BFD i ECMP Symmetric Return.',
        'Podsumowanie ścieżek GUI w cyklu życia: `Panorama > Templates` (zmienne stosu i Zones/VRs/HA/Service Routes) -> `Panorama > Device Groups` (Pre-Rules dla globalnego bloku EDL + reguły Child DG zakładu OT/Corp + Post-Rules) -> `Policies > Policy Based Forwarding` (kierowanie Guest na ISP-B) -> `Policies > NAT` (No-NAT VPN -> zakresowany DIPP) -> `Policies > Security` (`Apps Seen` Policy Optimizer konwersja App-ID).',
        'Pułapka parametru — deszyfrowanie OT/ICS i agresywne Zone Protection: NIGDY nie nakładaj deszyfrowania SSL Forward Proxy, ciężkiego proxy TCP/składania ani agresywnych `SYN Cookies` na strefy przemysłowe `OT-PLC` bez wyraźnej zgody dostawcy PLC/SCADA — sterowniki z krótkimi milisekundowymi watchdogami (`PROFINET`/`EtherNet-IP`/`Modbus TCP`) potrafią zatrzymać produkcję przez buforowanie TLS MitM lub przycinanie opcji TCP.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: (1) przed oknem T-0 potwierdź: Panorama `Connected: yes`, `Config Sync: In Sync`, zdrowe HA1/HA1-Backup/HA2 (`show high-availability all`), identyczną wersję Apps & Threats, lokalnie zapisane `pre-cutover-golden.xml` + wyeksportowane `Device State` oraz opisane i administracyjnie wyłączone (`shutdown`) stare port-channele na przełącznikach (NIE wypięte fizycznie); (2) nigdy nie łącz przełączenia sprzętowego + blokady App-ID z portów na L7 + aktywacji SSL decryption w tym samym 2-godzinnym oknie.',
        'Deterministyczny 15-minutowy runbook rollbacku: w T+15 min, jeśli KTÓRAKOLWIEK bramka Go/No-Go zawiedzie (`rozjechana synchronizacja HA`, `leżący BGP/IPsec do HQ`, `utracony heartbeat PLC-to-SCADA` lub nierozwiązana awaria `ERP/User-ID`): (1) zamroź wszelkie zmiany konfiguracji zapory; (2) na przełącznikach rdzeniowych zakładu `SW-CORE-01/02` wykonaj `shutdown` na port-channelach do `PA-1410-A/B`; (3) wykonaj `no shutdown` na port-channelach starej zapory/routera; (4) wyczyść tablice ARP i MAC rdzenia (`clear ip arp`, `clear mac address-table`) oraz potwierdź odzyskanie BGP/IPsec/PLC w ciągu 3–5 minut; (5) przeprowadź analizę poincydentową offline na zachowanych logach PAN-OS Traffic/System.'
      ],
      cliTitles: [
        'Konfiguracja bazowa oddziału/zakładu przed przełączeniem: strefy, PBF No-PBF, VPN No-NAT i utwardzona polityka OT',
        'Bramki akceptacji przełączenia (T+0..T+15) i audyt App-ID po przełączeniu'
      ],
      expected: 'Simulated evidence (offline lab model): przed przełączeniem `commit validate` kończy się bez błędów; `show panorama-status` potwierdza `Connected` oraz `In Sync`; `show high-availability state` wykazuje zsynchronizowaną parę `active` / `passive`. Podczas akceptacji T+10 `show routing protocol bgp peer` pokazuje sąsiedztwa HQ VPN w stanie `Established` z BFD `Up`, `test pbf-policy-match` trafia w `NO-PBF-INTERNAL` dla wewnętrznego DNS, `test nat-policy-match` potwierdza `No-NAT` przez VPN, a `ALLOW-OT-SCADA` przekazuje `modbus`/`opc-ua` bez buforowania deszyfrowania.',
      comparisonTable: {
        title: 'Bramki realizacji cyklu życia NGFW oddziału/zakładu',
        headers: ['Faza cyklu życia', 'Główny cel', 'Obowiązkowa bramka weryfikacji', 'Akcja po awarii / rollback'],
        rows: [
          ['Faza 1: Przygotowanie', 'ZTP / Panorama Template Stack + Variables + Content Parity', '`commit validate`, `show panorama-status`, `show ha all`', 'Poprawić zmienne/zawartość offline; nie wysyłać niezwalidowanego sprzętu'],
          ['Faza 2–3: Przełączenie (T+0..15)', 'Przełączenie portów + BGP/IPsec + reguły portowe', 'HA sync, BGP/BFD Up, IPsec SA Up, sondy PLC i ERP OK', 'Bramka T+15 Go/No-Go: wyłączyć porty PAN, podnieść stare porty, wyczyścić ARP'],
          ['Faza 4: Tygodnie 1–2', 'Bazowe logi Traffic, Decryption, HIP i Threat', 'Zweryfikować `Apps Seen` w Policy Optimizer + logi `Decryption`', 'Zostawić reguły portowe aktywne podczas wychwytywania ukrytych subaplikacji'],
          ['Faza 5: Tygodnie 3–4', 'Blokada App-ID w Policy Optimizer i Corp SSL Proxy', 'Zero nieoczekiwanych przesunięć `policy-deny` w zadaniach wsadowych', 'Cofnąć wyłącznie pojedynczą skonwertowaną regułę do jawnego portu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'W T+8 podczas przełączenia oddziału tunele IPsec do HQ (`tunnel.11`/`tunnel.12`) wstają (`show vpn ipsec-sa`), ale stacje robocze ERP w zakładzie nie sięgają serwerów HQ, mimo że Internet działa.',
          causes: [
            'Ogólna wychodząca reguła DIPP NAT dopasowała ruch `CORP-LAN -> VPN-S2S`, ponieważ brakowało `NO-NAT-HQ-VPN` lub stało ono PONIŻEJ `SNAT-PLANT-OUT` (albo w ogłoszeniach BGP zabrakło trasy powrotnej dla `10.40.10.0/24`).',
            'W Security Policy zabrakło reguły zezwalającej `CORP-LAN -> VPN-S2S`.'
          ],
          resolution: [
            'Uruchom `test nat-policy-match from CORP-LAN to VPN-S2S source 10.40.10.25 destination 10.10.50.10 protocol 6 destination-port 443` oraz `show routing protocol bgp rib-out`.',
            'Jeśli poprawki nie da się czysto potwierdzić przed T+15, natychmiast uruchom deterministyczny rollback portów przełącznika, przywracając łączność zakładu, i popraw kolejność NAT offline.'
          ]
        },
        {
          symptom: 'Trzy tygodnie po przełączeniu konwersja `ALLOW-CORP-PORT-TEMP` do App-ID przez Policy Optimizer przerywa nocny zrzut danych ze skanerów magazynowych.',
          causes: [
            'Ruch skanera korzysta z własnościowego protokołu na TCP/8443 (`unknown-tcp`) albo wymaga `ssl`/`web-browsing` pominiętych podczas konwersji.',
            '7-dniowe okno obserwacji Policy Optimizer przeoczyło comiesięczne lub rzadkie zadania wsadowe.'
          ],
          resolution: [
            'Przejrzyj `show log traffic direction equal backward query "(action eq deny)"` dla IP skanera, aby zidentyfikować dokładny App-ID (`unknown-tcp`) lub port.',
            'Utwórz wąską sygnaturę Custom Application / celowany wyjątek dla IP skanera (`TCP/8443`) lub przywróć wyłącznie tę jedną regułę na jawną usługę, zachowując utwardzanie App-ID na pozostałych regułach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Zaprojektuj standaryzowany plan Green-Field wdrożenia NGFW oddziału/zakładu obejmujący zmienne Panorama Template, out-of-band Service Routes, odporność HA/ISP oraz segmentację stref OT/Corporate.',
          a: 'Wdróż 3-warstwowy Panorama Template Stack (`TPL-MODEL-HW` -> `TPL-PLANT-ZONE-VR` -> `TPL-CORP-BASE`) ze zmiennymi `$variables` dla IP MGT, adresów ISP, bram LAN i ASN BGP, unikając ręcznego klonowania szablonów per lokalizacja. Odizoluj strefy `CORP-LAN`, `GUEST`, `OT-PLC`, `SCADA-DMZ`, `VPN-S2S` i `UNTRUST` z profilami Zone Protection, utrzymaj `OT-PLC` jawnie w `No-Decrypt`, kieruj `GUEST` drugim ISP przez PBF z `No-PBF` dla RFC 1918 oraz zestaw podwójne tunele Route-Based IKEv2 `tunnel.x` do HQ z eBGP + BFD i VR `ECMP Symmetric Return` — kierując poprawnie Service Routes dla Panorama/WildFire/Syslog.',
          difficulty: 'Principal'
        },
        {
          q: 'Konwertując starszą bazę reguł oddziałowego ASA lub FortiGate do cyklu życia PAN-OS po Expedition EOL (sty 2025), jak zaplanować przejście od portowych reguł przełączenia do utwardzania App-ID w Policy Optimizer bez psucia miesięcznych zadań wsadowych ERP/OT?',
          a: 'Ponieważ Palo Alto Expedition osiągnęło EOL w styczniu 2025 r., sparsuj i zdeduplikuj starsze reguły ASA/FortiGate przez potoki Python/REST XML (lub narzędzia migracji Strata Cloud Manager), usuń reguły bez trafień z 90 dni, znormalizuj kolejność NAT (`No-NAT` -> `DNAT` -> `DIPP`) i wykonaj przełączenie na czystych regułach portowo-usługowych podpiętych pod Security Profile Groups. Odczekaj pełny 30-dniowy cykl rozliczeniowo-miesięczny zbierając `Apps Seen` w Policy Optimizer przed etapową konwersją zweryfikowanych reguł na ścisłe App-ID + `application-default` (z jawnym dodaniem zależności `Depends On` jak `ssl`/`web-browsing`).',
          difficulty: 'Principal'
        },
        {
          q: 'Określ dokładne kryteria akceptacji Go/No-Go przełączenia oraz progi 15-minutowego rollbacku oddzielające usterki optyki L1/L2, zbieżność BGP/IPsec, odrzucenia NAT/App-ID i błędy User-ID podczas przełączenia oddziału na żywo.',
          a: 'Utrzymuj stary sprzęt włączony za administracyjnie wyłączonymi (`shutdown`) port-channelami przełączników. W T+0 przełącz porty i wyczyść ARP/MAC rdzenia. Obowiązkowe bramki do T+10: (1) `show high-availability state` Active/Passive zsynchronizowane; (2) `show routing protocol bgp peer` + `show routing bfd summary` Established; (3) `show vpn ipsec-sa` UP z potwierdzonym `No-NAT` do HQ; (4) zweryfikowany syntetyczny sygnał PLC-to-SCADA, logowanie ERP, DNS i User-ID. Jeśli KTÓRAKOLWIEK bramka Tier-1 zawiedzie i nie zostanie jednoznacznie zdiagnozowana (`test nat-policy-match` / `show counter global`) i naprawiona przed T+15, natychmiast wykonaj `shutdown` na portach PAN-OS, `no shutdown` na starych portach, wyczyść ARP/MAC rdzenia i przywróć produkcję zakładu w 3–5 minut.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium końcowe: pełna lista przedprzełączeniowa zakładu, macierz PBF/No-NAT i ćwiczenie 15-minutowego rollbacku',
        objectives: [
          'Złożyć zintegrowaną konfigurację zakładu PAN-OS łączącą izolację stref OT/Corp, PBF `No-PBF`, VPN `No-NAT` oraz wyjątek `No-Decrypt` dla OT.',
          'Zwalidować wszystkie bramki T+10 poleceniami `test` i `show` CLI oraz przećwiczyć deterministyczny rollback migawką/portami.'
        ],
        steps: [
          'Zapisz `pre-capstone-golden.xml` na odizolowanej zaporze laboratoryjnej.',
          'Przygotuj strefy (`CORP-LAN`, `GUEST`, `OT-PLC`, `SCADA-DMZ`), `NO-PBF-INTERNAL` + `PBF-GUEST-ISPB`, `NO-NAT-HQ-VPN` nad `SNAT-PLANT-OUT` oraz `ALLOW-OT-SCADA` + `NO-DECRYPT-OT-PLC`.',
          'Uruchom `commit validate`, zweryfikuj `test pbf-policy-match`, `test nat-policy-match` oraz `test security-policy-match` na wszystkich 3 płaszczyznach (Corp->HQ VPN, Guest->Internet/DNS, OT->SCADA).',
          'Udokumentuj dokładny skrypt rollbacku `shutdown`/`no shutdown` na port-channelach przełącznika rdzeniowego i czysto przywróć `pre-capstone-golden.xml`.'
        ]
      }
    }
  );

  // =========================================================================
  // PAN-OS 30-Day Path Extension · Advanced Missions 31-45 (uk / pl)
  // =========================================================================
  root.uk.panAdvancedExercises = [
    {
      id: 'pan-adv-31',
      targetTopicId: 'pan-sp3-session-lifecycle',
      title: 'Місія 31: Трасування переходу SP3 Slowpath-to-Offload під високим навантаженням БД',
      businessScenario: 'Периметральна пара PA-3420 стикається зі стрибками одного ядра DP CPU під час нічної реплікації БД на 8 Гбіт/с крізь `TRUST -> DC-CORE`, тоді як інтернет-інспекція HTTPS гальмує.',
      topology: 'Client/DB Primary (10.10.20.15) -> [eth1/1 TRUST] PA-3420 [eth1/3 DC-CORE] -> DB Standby (172.16.40.80)',
      guiAndCliSteps: [
        'Перегляньте глобальні налаштування offload і сесій у GUI (`Device > Setup > Session > Session Settings`) та переконайтеся, що `offload yes` увімкнено.',
        'Визначте, чи прикріплює Security Policy для реплікації БД важкий профіль File Blocking / Vulnerability / Decryption, який знімає потоки з FPGA на DP CPU.',
        'Підготуйте окреме правило для перевіреної внутрішньої реплікації БД (`oracle`/`postgresql`, `application-default`), що дозволяє FPGA offload після фіксації App-ID, зберігаючи повний `SPG-CORP-STRICT` на інтернет-правилах.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show session id <ID>` для реплікації БД переходить із `offload: no` (під час L7 Content-ID) у `offload: yes`, знижуючи завантаження одного ядра DP CPU з ~95% до <25% зі збереженням інспекції інтернету.',
      rollbackGate: 'Якщо після зняття глибокого L7 File Blocking зникає потрібна видимість чи перевірка реплікації БД, поверніть ЛИШЕ `profile-setting` правила реплікації БД до початкового профілю (`load config from pre-session-tune.xml` + `commit`).'
    },
    {
      id: 'pan-adv-32',
      targetTopicId: 'pan-route-lookup-pbf-vr',
      title: 'Місія 32: Виправлення зворотної маршрутизації між VR `next-vr` і перехоплення Guest PBF',
      businessScenario: 'Гостьовий Wi-Fi (`10.99.0.0/16`), спрямований через ISP-B правилом PBF, втрачає внутрішній DNS (`10.10.1.53`), а сесії `VR-CORP -> VR-INET` до DMZ зависають на TCP SYN-ACK.',
      topology: 'GUEST (VR-CORP) -> PBF eth1/3 ISP-B (198.51.100.1) | VR-CORP <-> next-vr <-> VR-INET (DMZ 172.16.20.50)',
      guiAndCliSteps: [
        'У `Network > Virtual Routers > VR-INET > Static Routes` додайте відсутній симетричний зворотний маршрут `10.10.0.0/16 -> next-vr VR-CORP`.',
        'У `Policies > Policy Based Forwarding` вставте верхньопріоритетне правило `NO-PBF-INTERNAL` (`action: No PBF`) для RFC 1918 перед `PBF-GUEST-ISP-B`.',
        'Прив’яжіть `Monitor Profile` (`198.51.100.1`, `fail-over`) та `Enforce Symmetric Return` до `PBF-GUEST-ISP-B`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `test pbf-policy-match` для `10.10.1.53` збігається з `NO-PBF-INTERNAL` (маршрутизується локально у `VR-CORP`), тоді як `8.8.8.8` потрапляє на `PBF-GUEST-ISPB` із `Monitor: Up`. `test routing fib-lookup` у `VR-INET` розв’язує `10.10.5.20` назад через `next-vr VR-CORP`.',
      rollbackGate: 'Якщо PBF порушує гостьовий вихід в інтернет, встановіть `disabled yes` на `PBF-GUEST-ISP-B` і виконайте `commit`, миттєво повернувши трафік на стандартну маршрутизацію VR FIB.'
    },
    {
      id: 'pan-adv-33',
      targetTopicId: 'pan-zone-dos-zoneprotection',
      title: 'Місія 33: Ізоляція SYN-флуду на один VIP без ураження сусідніх DMZ VIP',
      businessScenario: 'SYN-флуд на 35 000 CPS проти одного маркетингового VIP (`203.0.113.55`) перевищує поріг Aggregate DoS і блокує підключення до 11 критичних ERP/API VIP.',
      topology: 'UNTRUST Internet -> [eth1/2 UNTRUST + ZPP] NGFW [eth1/3 DMZ] -> 12 Public VIPs',
      guiAndCliSteps: [
        'Перевірте `Network > Network Profiles > Zone Protection` (`ZPP-UNTRUST`) і переконайтеся, що `strip-tcp-options` / `tcp-syn-with-data` вимкнено для здоров’я WAN/TLS Fast Open.',
        'Замініть профіль Aggregate DoS у `Objects > Security Profiles > DoS Protection` на профіль `Classified` (`DOS-DMZ-VIP-CLASSIFIED`) за критерієм `Destination IP Only`.',
        'Перевірте, що `Device > Setup > Session > Packet Buffer Protection` увімкнено глобально з вивіреними порогами `Alert/Activate/Block`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): під час симульованого SYN-флуду на `203.0.113.55` команда `show dos-protection statistics` активує `RED` виключно для `203.0.113.55`, тоді як решта 11 DMZ VIP фіксують нуль дропів `dos_drop`.',
      rollbackGate: 'Якщо на будь-якому DMZ VIP падає легітимний трафік, підніміть пороги `activate-rate` або вимкніть ЛИШЕ нове правило `Policies > DoS Protection`, не знімаючи захист Zone Protection від спуфінгу.'
    },
    {
      id: 'pan-adv-34',
      targetTopicId: 'pan-appid-dependencies-override',
      title: 'Місія 34: Розв’язання явних залежностей App-ID і заміна небезпечного широкого Application Override',
      businessScenario: 'Мігроване правило Security, що дозволяє `github-base` (`application-default`), зависає для ізольованих підмереж, а старий `TCP/443` Application Override засліплює IPS/Threat Prevention.',
      topology: 'TRUST Dev VLAN (10.10.20.0/24) -> NGFW -> UNTRUST GitHub + DC-ERP TCP/9450 Mainframe',
      guiAndCliSteps: [
        'Перегляньте `Objects > Applications > github-base` (`Depends On`) і додайте явні залежності `ssl` та `web-browsing` у правило `ALLOW-SAAS-DEV`.',
        'Видаліть небезпечний широкий запис `TCP/443` у `Policies > Application Override`, щоб на HTTPS відновилися L7 App-ID та Content-ID.',
        'Створіть Custom Application (`APP-MAINFRAME-9450`) і жорстко обмежте `Policies > Application Override` парою `/32` клієнт <-> `/32` мейнфрейм на `tcp/9450`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `commit validate` проходить без попереджень залежностей App-ID; `show running application-override-policy` містить лише `/32 -> /32 tcp/9450`, а `show session id` підтверджує повернення інспекції Content-ID для HTTPS.',
      rollbackGate: 'Якщо видалення старого `TCP/443` Application Override виявляє проблемний кастомний бінарний ресурс, вибірково перенесіть ЛИШЕ цей точний `/32` кортеж у сигнатуру Custom Application або вузький override, не повертаючи `0.0.0.0/0:443`.'
    },
    {
      id: 'pan-adv-35',
      targetTopicId: 'pan-userid-cloud-identity',
      title: 'Місія 35: Усунення дрейфу застарілих DHCP User-ID і запуск безкомітного карантину DUG',
      businessScenario: 'Висока ротація DHCP у кампусному Wi-Fi спричиняє хибну атрибуцію IP-to-User у Traffic Logs, а SOC потребує <10 с карантину обліковок без повільних комітів NGFW.',
      topology: 'Wi-Fi DHCP (10.10.35.0/24) + ClearPass Syslog + CIE Entra ID -> NGFW -> DUG-SOC-QUARANTINE',
      guiAndCliSteps: [
        'У `Device > User Identification > User Mapping` встановіть `User Identification Timeout` на `45` хвилин, вимкніть `WMI Client Probing` і виключіть серверні/DMZ/NAT-пули в `Include/Exclude Networks`.',
        'Узгодьте формат імен Cloud Identity Engine (CIE) (`UPN` проти `DOMAIN\\user`) із Syslog Parse Profile від ClearPass NAC.',
        'Створіть `Objects > Dynamic User Groups > DUG-SOC-QUARANTINE` за тегом `quarantine-critical` та розмістіть верхньопріоритетне правило блокування.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show user ip-user-mapping` показує чисті записи `SYSLOG`/`GP` із TTL <=45 хв без засмічення серверних VLAN, а реєстрація тегу `quarantine-critical` миттєво заповнює `DUG-SOC-QUARANTINE` без коміту.',
      rollbackGate: 'Якщо вирівнювання формату CIE порушило груповий збіг, поверніть уражені правила на перевірений локальний LDAP Group Mapping (`load config from pre-userid-cie.xml`) і зніміть помилкові теги DUG через REST/XML API.'
    },
    {
      id: 'pan-adv-36',
      targetTopicId: 'pan-ssl-decryption-pki',
      title: 'Місія 36: Розгортання TLS 1.3 / HTTP/2 SSL Forward Proxy та точкової матриці виключень',
      businessScenario: 'Команда безпеки вимагає інспекції TLS 1.3 Forward Proxy для корпоративних ноутбуків без порушення фінансової/медичної приватності, mTLS-порталів чи CLI розробників `git`/`pip`.',
      topology: 'CORP Pilot -> [FWD-TRUST-SUBCA ECDSA / FWD-UNTRUST-CA] NGFW -> UNTRUST TLS 1.3 / HTTP/2',
      guiAndCliSteps: [
        'Налаштуйте `Objects > Decryption > Decryption Profile` (`DEC-CORP-TLS13`) з TLS 1.2–1.3 AES-GCM та блокуванням протермінованих/недовірених зовнішніх сертифікатів.',
        'Побудуйте `Policies > Decryption` зверху вниз: `NO-DECRYPT-REGULATED` (`financial-services`, `health-and-medicine`) -> `NO-DECRYPT-PINNED` (Custom URL Category) -> `DECRYPT-CORP-PILOT`.',
        'Перевірте доставку довіри CA через MDM у середовища розробників (`SSL_CERT_FILE`, `NODE_EXTRA_CA_CERTS`), не виключаючи сліпо `github.com`/`pypi.org`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show log decryption` фіксує `decrypted: yes` для потоків TLS 1.3 пілотної групи, `NO-DECRYPT-REGULATED` чисто обходить банкінг/медицину, а збійні mTLS-вузли ізолюються точно за SNI.',
      rollbackGate: 'Якщо під час пілоту виникають масові скидання TLS або DP CPU >85%, вимкніть ЛИШЕ `DECRYPT-CORP-PILOT` (`disabled yes`), виконайте commit і розберіть конкретні коди `err_index` у Decryption Logs.'
    },
    {
      id: 'pan-adv-37',
      targetTopicId: 'pan-cert-management-ocsp-crl',
      title: 'Місія 37: Виправлення блокування OCSP/CRL через MGT Service Route і безпечна ротація сертифіката Gateway',
      businessScenario: 'Увімкнення `use-ocsp yes` + `block-unknown-cert yes` на GlobalProtect блокує віддалених користувачів, бо OCSP-запити виходять з ізольованого `MGT` замість `TRUST`.',
      topology: 'OOB MGT (10.250.1.10, no PKI route) | eth1/1 TRUST (10.10.1.2) -> Internal ADCS OCSP/CRL (10.10.5.50)',
      guiAndCliSteps: [
        'Налаштуйте `Device > Setup > Services > Service Route Configuration > Customize`, спрямувавши `OCSP` і `CRL Status` крізь `ethernet1/1` (`10.10.1.2`).',
        'Налаштуйте `Device > Certificate Management > Certificate Profile` із подвійним фолбеком `OCSP + CRL` і `use-ocsp yes`, тримаючи `block-unknown-cert no` до перевірки подвійного OCSP HA.',
        'Підготуйте новий leaf-сертифікат Gateway під паралельним `SSL/TLS Service Profile` замість перезапису активного сертифіката наживо.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show system setting service-route` маршрутизує `ocsp` і `crl-status` через `10.10.1.2`; `show log system` підтверджує перевірки OCSP `GOOD` без 5-секундних таймаутів.',
      rollbackGate: 'Якщо жорсткий OCSP блокує валідних клієнтів під час робіт на PKI, негайно встановіть `block-unknown-cert no` (зберігаючи логування CRL/OCSP) і поверніть `SSL/TLS Service Profile` на архівний сертифікат.'
    },
    {
      id: 'pan-adv-38',
      targetTopicId: 'pan-globalprotect-saml-split',
      title: 'Місія 38: Усунення подвійних запитів GlobalProtect SAML, витоків split при DoH і кампусних петель PTR',
      businessScenario: 'Віддалені працівники отримують подвійні запити Entra ID MFA на Portal і Gateway, Zoom оминає split-domains через Chrome DoH, а користувачі в офісі застрягають на External Gateway.',
      topology: 'GP Client -> Entra ID SAML 2.0 -> Portal (vpn.corp.com) -> Gateway (gw-eu.corp.com, tunnel.20) + Internal DNS PTR',
      guiAndCliSteps: [
        'Увімкніть `Authentication Override` (`Generate` на Portal, `Accept` на Gateway) з тим самим `Cookie Encryption Certificate` та ідентичним атрибутом `UPN`.',
        'Налаштуйте `Gateway > Agent > Client Settings`: Split-Include `10.0.0.0/8`, Split-Exclude CIDR/Apps для Zoom (разом із вимкненням DoH через MDM для domain split) та `DNS Suffix: corp.internal`.',
        'Перевірте, що зворотний PTR для `Internal Host Detection` IPv4 розв’язується ЛИШЕ у внутрішньому кампусному DNS у точний hostname Internal Gateway.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): користувачі проходять Entra SAML один раз на Portal, безшовно передають кукі на Gateway (`Tunnel: IPSec`), розв’язують `corp.internal` локально і автоматично переходять на Internal Gateway у кампусі.',
      rollbackGate: 'Тримайте готовий аварійний локальний/RADIUS Auth Profile; якщо Entra SAML або HIP блокує вхід, поверніть `Authentication Profile` Portal/Gateway або скиньте HIP-профіль правила ERP на `any`.'
    },
    {
      id: 'pan-adv-39',
      targetTopicId: 'pan-nat-dip-dipp-oversubscription',
      title: 'Місія 39: Ліквідація вичерпання портів VDI DIPP і збоїв афінності IP у партнерів',
      businessScenario: '6 000 VDI-десктопів за єдиною вихідною IP інтерфейсу впираються у ліміт ~64 тис. підключень до зовнішнього проксі VIP (`198.51.100.90:443`), тоді як перехід на пул `/29` ламає банківський SAML-портал.',
      topology: 'VDI (10.50.0.0/16) -> NGFW [eth1/2 .18 | Pool .19-.22] -> Single Proxy VIP (.90:443) + Banking Partner',
      guiAndCliSteps: [
        'Замініть одноадресний `interface-address` SNAT на виділений пул `/29` (`203.0.113.19–.22`), розширивши ємність до одного VIP із ~64 тис. до ~258 тис. потоків.',
        'Налаштуйте `Device > Setup > Session > Session Settings > NAT Oversubscription` на `4x` для розподілених SaaS-потоків.',
        'Вставте вище вузьке правило (`SNAT-PARTNER-PERSIST`) або `Persistent DIPP`, прив’язавши чутливі до IP банківські/SAML ресурси до незмінної вихідної IP.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show running ippool` показує рівномірний розподіл портів по `.19–.22` із >75% вільного запасу, нульовими дельтами `flow_nat_dipp_alloc_fail` та стабільним вихідним IP для банківського партнера.',
      rollbackGate: 'Якщо `4x` перепідписка або ротація пулу порушує списки дозволу партнерів, зафіксуйте відповідні партнерські IP вище загального пулу або поверніть `nat-oversubscription-rate` із `pre-nat-dipp.xml`.'
    },
    {
      id: 'pan-adv-40',
      targetTopicId: 'pan-ha-active-active-splitbrain',
      title: 'Місія 40: Проєктування Active/Active Device-ID NAT і відпрацювання OOB-відновлення Split-Brain',
      businessScenario: 'Два периметральні фаєрволи ECMP у Active/Active HA отримують випадкові скидання вихідних TCP через спільний NAT-пул і ризикують флапінгом CAM-таблиць при обриві HA1.',
      topology: 'FW-AA-0 (Dev-0) <-- HA1/HA2/HA3 (0x7262) --> FW-AA-1 (Dev-1) + OOB MGT HA1-Backup',
      guiAndCliSteps: [
        'У `Device > High Availability` налаштуйте `Active-Active`, `Device-ID 0`/`1`, `Session Owner: primary-device`, `Session Setup: first-packet`, `HA1-Backup` на OOB MGT, `HA2 Keepalive: split-datapath` і L2 `HA3`.',
        'Прив’яжіть `active-active-device-binding 0` (`203.0.113.20`) та `1` (`203.0.113.21`) до окремих правил NAT, щоб обидва dataplane ніколи не стикалися на портах джерела.',
        'Відпрацюйте OOB-відновлення після Split-Brain: призупиніть вторинний вузол через MGT, відновіть канали HA1 + HA1-Backup, перевірте статистику control-link, потім поверніть `functional`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show high-availability all` показує `active-primary` / `active-secondary` зі справним `HA3`, розділені за Device-ID NAT-пули без скидів портів та безперебійний фейловер HA1 через HA1-Backup без Split-Brain.',
      rollbackGate: 'Якщо асиметричний трафік HA3 або L2-петля загрожує продакшну, негайно призупиніть `Device-ID 1` через MGT (`request high-availability state suspend`), ізолювавши весь трафік на `Device-ID 0`.'
    },
    {
      id: 'pan-adv-41',
      targetTopicId: 'pan-panorama-templates-stacks',
      title: 'Місія 41: Усунення колізії Template Stack у Panorama та часткового збою Push на флоті',
      businessScenario: 'Panorama `Commit and Push` падає на 3 філіальних PA-440 через пропущені `$variables` і локальні перевизначення інтерфейсів, тоді як `Shared Pre-Rule` затінює заводський виняток SCADA.',
      topology: 'Panorama M-600 -> Shared -> DG-EMEA -> DG-PLANT-MUNICH | Stack: TPL-MODEL > TPL-REGION > TPL-BASE',
      guiAndCliSteps: [
        'Перевірте `Panorama > Templates > Stack > View Effective Configuration`, переконавшись, що `TPL-MODEL-PA440` стоїть на Позиції 1 вище `TPL-REGION` і `TPL-BASE`, та заповніть пропущені змінні `$wan_iface`.',
        'Залиште прапорець `Force Template Values` ЗНЯТИМ, щоб зберегти критичні локальні перевизначення MGT/Service Route.',
        'Винесіть заводські винятки вище конфліктних блоків або обмежте `Shared Pre-Rules` із `Disable Override` на спільних об’єктах, після чого пушніть ЛИШЕ на 3 проблемні пристрої.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): точковий push завершується на 100% (`In Sync`) по всіх 40 локаціях без стирання локальних перевизначень, а `show config merged` ставить дозвіл заводської SCADA вище резервних блокувань.',
      rollbackGate: 'Якщо регіональний push погіршив доступність майданчиків, відкотіть ЛИШЕ уражену Device Group / Template Stack до попереднього Commit ID через `Panorama > Config Audit` і повторіть push суворо на цю групу.'
    },
    {
      id: 'pan-adv-42',
      targetTopicId: 'pan-config-mgmt-commits-rbac',
      title: 'Місія 42: Проведення багатоадміністраторського Partial Commit, блокувань і SOC RBAC Access Domains',
      businessScenario: 'Дві команди паралельно тримають некомічені зміни у Candidate Config Panorama, поки Tier-1 SOC потребує read-only логів і API тегування DUG без прав коміту Security Policy.',
      topology: 'Panorama -> Config/Commit Locks -> Partial Commit (netops-lead) + Access Domain RBAC (SOC-L1)',
      guiAndCliSteps: [
        'Перевірте `show admins`, `show config locks` і `show config diff` перед правками Candidate Config та збережіть `pre-chg-baseline.xml`.',
        'Візьміть `Config Lock` і `Commit Lock`, підготуйте екстрене правило та виконайте `commit partial admin <user>`, лишивши чернетки колег неактивованими.',
        'Створіть `ROLE-SOC-L1` (`Device > Admin Roles`) із доступом лише до Logs + User-ID REST API, обмеживши `Policies`/`Network` та прив’язавши регіональні `Access Domains`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `commit partial admin netops-lead` фіксує ЛИШЕ цільові правки, не зачіпаючи сусідніх чернеток; `ROLE-SOC-L1` забезпечує найменші привілеї API/логів.',
      rollbackGate: 'До коміту: `revert config`. Після коміту: `load config from pre-chg-baseline.xml`, перевірте `show config diff` і виконайте `commit`.'
    },
    {
      id: 'pan-adv-43',
      targetTopicId: 'pan-logging-dataplane-cpu',
      title: 'Місія 43: Безпечний тріаж переповнення DP Log Ring і насичення CPU `logrcvr`',
      businessScenario: 'Трафік проходить крізь навантажений PA-5420, але Panorama фіксує 10-хвилинні дірки в логах, `logrcvr` завантажує MP CPU на 95%, а `packet buffer` підстрибує до 85%.',
      topology: 'DP Log Ring Buffer -> Internal Bus -> MP logrcvr/logd -> Panorama Log Collector + Redundant TLS Syslog',
      guiAndCliSteps: [
        'Проведіть аудит Security правил (`Policies > Security` та `interzone-default`) і приберіть випадкові прапорці `Log at Session Start` та безперервні Threat PCAP захоплення.',
        'Налаштуйте резервовані TLS Syslog-сервери в `Objects > Log Forwarding` (`LFP-CORP-STANDARD`) та ввімкніть придушення Threat/DoS логів.',
        'Співставте 1-секундний `resource-monitor` ядер/буферів DP із `debug log-receiver statistics` та `show counter global filter delta yes` без увімкнення невідфільтрованого `packet-diag`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): зняття `Log at Session Start` знижує CPU `logrcvr` із 95% до <25%, дропи в `debug log-receiver statistics` падають до нуля, а доставка до Panorama/Syslog вирівнюється.',
      rollbackGate: 'Якщо затримка зовнішнього SIEM Syslog усе ще забиває `logrcvr`, відчепіть ЛИШЕ проблемний Syslog-профіль від `LFP-CORP-STANDARD`, зберігши доставку на Panorama Log Collector.'
    },
    {
      id: 'pan-adv-44',
      targetTopicId: 'pan-operational-recovery-rma',
      title: 'Місія 44: Відпрацювання заміни RMA, порятунку Auto-Commit у MRT та апгрейду 11.2 Passive-First',
      businessScenario: 'Замініть збійний вузол HA за RMA та виконайте планове оновлення пари HA PAN-OS 11.1 -> 11.2 із жорстким критерієм зупинки на Passive.',
      topology: 'Panorama (11.2) -> PA-3420 Active (FW-01, 11.1) <-- HA1/HA2 --> PA-3420 RMA/Passive (FW-02)',
      guiAndCliSteps: [
        'Підготуйте RMA-блок на стенді офлайн: `request license fetch`, ідентичний контент і версія PAN-OS, вирівнювання Master Key (`request system master-key-set`) та імпорт `Device State` / Panorama.',
        'Переконайтеся у `show jobs type AutoCom` `FIN/OK` (або відпрацюйте консольний сценарій `MRT` `maint`) ДО підключення лінків HA1/HA2/dataplane.',
        'Оновіть спершу Panorama -> Dynamic Content на обох вузлах -> базовий `11.2.0` + цільовий `11.2.x` на Passive `FW-02` -> перевірте синхронізацію HA -> `suspend` `FW-01` -> перевірте сервіси -> оновіть `FW-01`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): RMA-пристрій чисто приєднується до HA зі збереженими IPsec PSK/сертифікатами; Passive `FW-02` підіймається на `11.2.x`, синхронізує конфіг, безшовно приймає Active при призупиненні `FW-01` і проходить усі проби.',
      rollbackGate: 'Якщо оновлений `FW-02` провалює БУДЬ-ЯКУ критичну перевірку протягом T+10 хвилин після фейловеру, негайно виконайте `request high-availability state suspend` на `FW-02` для повернення на недоторканий `FW-01` (`11.1`).'
    },
    {
      id: 'pan-adv-45',
      targetTopicId: 'pan-branch-ngfw-lifecycle-project',
      title: 'Місія 45: Повний цикл перемикання заводу/філії та App-ID харденінг після Expedition EOL',
      businessScenario: 'Перемкніть завод на 400 користувачів зі старого FortiGate/ASA (після Expedition EOL у січні 2025) на керовану Panorama HA-пару PA-1410 A/P із dual-ISP IPsec/BGP+BFD та ізольованими зонами OT/SCADA.',
      topology: 'CORP + GUEST (PBF ISP-B) + OT-PLC (No-Decrypt) -> PA-1410 HA -> Dual-ISP IKEv2 BGP+BFD -> HQ DC',
      guiAndCliSteps: [
        'Заздалегідь підготуйте змінні Panorama Stack (`$mgt`, `$wan`, `$asn`), зони, `NO-PBF-INTERNAL`, `NO-NAT-HQ-VPN` вище `SNAT-PLANT-OUT`, `NO-DECRYPT-OT-PLC` і стартові портові правила (збережіть `pre-cutover-golden.xml`).',
        'На T+0 перемкніть порт-канали комутаторів ядра зі старого фаєрволу (`shutdown`) на PA-1410 HA (`no shutdown`) та очистьте кеші ARP/MAC.',
        'Перевірте контрольні точки T+10 Go/No-Go (HA, BGP+BFD, IPsec, PLC-to-SCADA, ERP/User-ID); протягом Днів 1–30 після перемикання закріпіть App-ID + `application-default` через Policy Optimizer `Apps Seen`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): усі перевірки T+10 зелені (HA active/passive synced, BGP/BFD Established, HQ IPsec UP, `No-NAT` для VPN, OT SCADA `modbus`/`opc-ua` проходять без дешифрування), після чого виконується безболісне закріплення в Policy Optimizer.',
      rollbackGate: 'Сувора межа скасування T+15: у разі БУДЬ-ЯКОГО невирішеного збою P1 виконайте `shutdown` на порт-каналах комутатора ядра до PAN-OS, `no shutdown` на старих портах фаєрволу, очистьте ARP/MAC ядра і відновіть роботу за 5 хвилин.'
    }
  ];

  root.pl.panAdvancedExercises = [
    {
      id: 'pan-adv-31',
      targetTopicId: 'pan-sp3-session-lifecycle',
      title: 'Misja 31: Śledzenie przejścia SP3 Slowpath-to-Offload pod dużym obciążeniem BD',
      businessScenario: 'Brzegowa para PA-3420 notuje skoki zużycia pojedynczego rdzenia DP CPU podczas nocnej replikacji BD 8 Gb/s przez `TRUST -> DC-CORE`, podczas gdy inspekcja internetowego HTTPS zwalnia.',
      topology: 'Client/DB Primary (10.10.20.15) -> [eth1/1 TRUST] PA-3420 [eth1/3 DC-CORE] -> DB Standby (172.16.40.80)',
      guiAndCliSteps: [
        'Sprawdź globalne ustawienia offloadu i sesji w GUI (`Device > Setup > Session > Session Settings`) oraz upewnij się, że `offload yes` jest włączone.',
        'Ustal, czy reguła Security Policy dla replikacji BD podpina ciężki profil File Blocking / Vulnerability / Decryption zrzucający przepływy z FPGA na DP CPU.',
        'Przygotuj osobną regułę dla zweryfikowanej wewnętrznej replikacji BD (`oracle`/`postgresql`, `application-default`) umożliwiającą FPGA offload po zablokowaniu App-ID, zachowując pełny `SPG-CORP-STRICT` na regułach internetowych.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show session id <ID>` dla replikacji BD przechodzi z `offload: no` (podczas L7 Content-ID) do `offload: yes`, zbijając zużycie pojedynczego rdzenia DP CPU z ~95% poniżej 25% przy zachowaniu pełnej inspekcji Internetu.',
      rollbackGate: 'Jeśli zdjęcie głębokiego L7 File Blocking ograniczy wymaganą widoczność lub kontrolę replikacji BD, przywróć WYŁĄCZNIE `profile-setting` reguły replikacji BD do wcześniejszego profilu (`load config from pre-session-tune.xml` + `commit`).'
    },
    {
      id: 'pan-adv-32',
      targetTopicId: 'pan-route-lookup-pbf-vr',
      title: 'Misja 32: Naprawa routingu powrotnego między VR `next-vr` i przechwytywania Guest PBF',
      businessScenario: 'Gościnne Wi-Fi (`10.99.0.0/16`) kierowane na ISP-B przez PBF traci wewnętrzny DNS (`10.10.1.53`), a sesje `VR-CORP -> VR-INET` do DMZ wygasają na TCP SYN-ACK.',
      topology: 'GUEST (VR-CORP) -> PBF eth1/3 ISP-B (198.51.100.1) | VR-CORP <-> next-vr <-> VR-INET (DMZ 172.16.20.50)',
      guiAndCliSteps: [
        'W `Network > Virtual Routers > VR-INET > Static Routes` dodaj brakującą symetryczną trasę powrotną `10.10.0.0/16 -> next-vr VR-CORP`.',
        'W `Policies > Policy Based Forwarding` wstaw najwyższą priorytetowo regułę `NO-PBF-INTERNAL` (`action: No PBF`) dla RFC 1918 przed `PBF-GUEST-ISP-B`.',
        'Podepnij `Monitor Profile` (`198.51.100.1`, `fail-over`) oraz `Enforce Symmetric Return` do `PBF-GUEST-ISP-B`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `test pbf-policy-match` dla `10.10.1.53` trafia w `NO-PBF-INTERNAL` (rozwiązywane lokalnie w `VR-CORP`), podczas gdy `8.8.8.8` dopasowuje `PBF-GUEST-ISPB` z `Monitor: Up`. `test routing fib-lookup` w `VR-INET` rozwiązuje `10.10.5.20` z powrotem na `next-vr VR-CORP`.',
      rollbackGate: 'Jeśli PBF zakłóca wyjście gości do Internetu, ustaw `disabled yes` na `PBF-GUEST-ISP-B` i wykonaj `commit`, natychmiast przywracając standardowy routing VR FIB.'
    },
    {
      id: 'pan-adv-33',
      targetTopicId: 'pan-zone-dos-zoneprotection',
      title: 'Misja 33: Izolacja powodzi SYN na pojedynczym VIP bez głodzenia sąsiednich VIP w DMZ',
      businessScenario: 'Powódź SYN o sile 35 000 CPS wymierzona w jeden marketingowy VIP (`203.0.113.55`) wyzwala próg Aggregate DoS i zrywa połączenia do 11 krytycznych VIP ERP/API.',
      topology: 'UNTRUST Internet -> [eth1/2 UNTRUST + ZPP] NGFW [eth1/3 DMZ] -> 12 Public VIPs',
      guiAndCliSteps: [
        'Sprawdź `Network > Network Profiles > Zone Protection` (`ZPP-UNTRUST`) i upewnij się, że `strip-tcp-options` / `tcp-syn-with-data` są odznaczone dla zachowania zdrowia WAN/TLS Fast Open.',
        'Zastąp profil Aggregate DoS w `Objects > Security Profiles > DoS Protection` profilem `Classified` (`DOS-DMZ-VIP-CLASSIFIED`) opartym na `Destination IP Only`.',
        'Potwierdź, że `Device > Setup > Session > Packet Buffer Protection` jest globalnie włączone ze skalibrowanymi progami `Alert/Activate/Block`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): podczas symulowanej powodzi SYN na `203.0.113.55` polecenie `show dos-protection statistics` uruchamia `RED` wyłącznie dla `203.0.113.55`, podczas gdy pozostałe 11 VIP w DMZ notuje zero odrzuceń `dos_drop`.',
      rollbackGate: 'Jeśli prawidłowy ruch spada na dowolnym DMZ VIP, podnieś progi `activate-rate` albo wyłącz WYŁĄCZNIE nowo dodaną regułę `Policies > DoS Protection`, zamiast wyłączać ochronę Zone Protection przed spoofingiem.'
    },
    {
      id: 'pan-adv-34',
      targetTopicId: 'pan-appid-dependencies-override',
      title: 'Misja 34: Rozwiązanie jawnych zależności App-ID i zastąpienie groźnego szerokiego Application Override',
      businessScenario: 'Zmigrowana reguła Security dopuszczająca `github-base` (`application-default`) wiesza się dla odizolowanych podsieci, a stary `TCP/443` Application Override oślepia IPS/Threat Prevention.',
      topology: 'TRUST Dev VLAN (10.10.20.0/24) -> NGFW -> UNTRUST GitHub + DC-ERP TCP/9450 Mainframe',
      guiAndCliSteps: [
        'Sprawdź `Objects > Applications > github-base` (`Depends On`) i dodaj jawne zależności `ssl` oraz `web-browsing` do `ALLOW-SAAS-DEV`.',
        'Usuń niebezpieczny szeroki wpis `TCP/443` w `Policies > Application Override`, przywracając L7 App-ID i Content-ID dla HTTPS.',
        'Utwórz Custom Application (`APP-MAINFRAME-9450`) i zawęź `Policies > Application Override` wyłącznie do pary `/32` klient <-> `/32` mainframe na `tcp/9450`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `commit validate` kończy się bez ostrzeżeń zależności App-ID; `show running application-override-policy` zawiera jedynie `/32 -> /32 tcp/9450`, a `show session id` potwierdza wznowienie inspekcji Content-ID dla HTTPS.',
      rollbackGate: 'Jeśli usunięcie starego `TCP/443` Application Override ujawni wadliwy niestandardowy węzeł binarny, wybiórczo przenieś TYLKO tę konkretną krotkę `/32` do sygnatury Custom Application lub wąskiego override, utrzymując wyłączone `0.0.0.0/0:443`.'
    },
    {
      id: 'pan-adv-35',
      targetTopicId: 'pan-userid-cloud-identity',
      title: 'Misja 35: Eliminacja dryfu przestarzałego DHCP User-ID i wdrożenie bezcommitowej kwarantanny DUG',
      businessScenario: 'Szybka rotacja DHCP na kampusowym Wi-Fi powoduje błędną atrybucję IP-to-User w Traffic Logs, a SOC wymaga kwarantanny kont w <10 s bez powolnych commitów NGFW.',
      topology: 'Wi-Fi DHCP (10.10.35.0/24) + ClearPass Syslog + CIE Entra ID -> NGFW -> DUG-SOC-QUARANTINE',
      guiAndCliSteps: [
        'W `Device > User Identification > User Mapping` ustaw `User Identification Timeout` na `45` minut, wyłącz `WMI Client Probing` oraz wyklucz pule serwerów/DMZ/NAT w `Include/Exclude Networks`.',
        'Wyrównaj format normalizacji grup Cloud Identity Engine (CIE) (`UPN` vs `DOMAIN\\user`) z profilem ClearPass NAC Syslog Parse Profile.',
        'Utwórz `Objects > Dynamic User Groups > DUG-SOC-QUARANTINE` dla tagu `quarantine-critical` i umieść na samej górze regułę blokującą.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show user ip-user-mapping` pokazuje czyste wpisy `SYSLOG`/`GP` wygasające w <=45 min bez zaśmiecania VLAN-ów serwerowych, a rejestracja tagu `quarantine-critical` zapełnia `DUG-SOC-QUARANTINE` w sekundy bez commita.',
      rollbackGate: 'Jeśli wyrównanie formatu CIE zepsuje dopasowanie grup, przełącz dotknięte reguły z powrotem na zweryfikowane lokalne mapowanie LDAP (`load config from pre-userid-cie.xml`) i wyrejestruj przypadkowe tagi DUG przez REST/XML API.'
    },
    {
      id: 'pan-adv-36',
      targetTopicId: 'pan-ssl-decryption-pki',
      title: 'Misja 36: Wdrożenie TLS 1.3 / HTTP/2 SSL Forward Proxy oraz chirurgicznej macierzy wykluczeń',
      businessScenario: 'Dział bezpieczeństwa wymaga inspekcji TLS 1.3 Forward Proxy na laptopach firmowych bez naruszania prywatności finansowej/medycznej, portali mTLS i narzędzi CLI `git`/`pip`.',
      topology: 'CORP Pilot -> [FWD-TRUST-SUBCA ECDSA / FWD-UNTRUST-CA] NGFW -> UNTRUST TLS 1.3 / HTTP/2',
      guiAndCliSteps: [
        'Skonfiguruj `Objects > Decryption > Decryption Profile` (`DEC-CORP-TLS13`) włączając TLS 1.2–1.3 AES-GCM oraz blokowanie wygasłych/niezaufanych certyfikatów źródłowych.',
        'Ułóż `Policies > Decryption` od góry: `NO-DECRYPT-REGULATED` (`financial-services`, `health-and-medicine`) -> `NO-DECRYPT-PINNED` (Custom URL Category) -> `DECRYPT-CORP-PILOT`.',
        'Potwierdź wstrzyknięcie zaufania CA przez MDM do magazynów CLI deweloperów (`SSL_CERT_FILE`, `NODE_EXTRA_CA_CERTS`) zamiast wyłączać na ślepo `github.com`/`pypi.org`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show log decryption` zapisuje strumienie TLS 1.3 `decrypted: yes` dla pilotowych użytkowników, `NO-DECRYPT-REGULATED` czysto omija bankowość/medycynę, a nieudane końcówki mTLS izolują się precyzyjnie po SNI.',
      rollbackGate: 'Jeśli podczas pilotażu wystąpią masowe resety TLS lub DP CPU >85%, wyłącz WYŁĄCZNIE `DECRYPT-CORP-PILOT` (`disabled yes`), wykonaj commit i zdiagnozuj konkretne kody `err_index` w Decryption Logs.'
    },
    {
      id: 'pan-adv-37',
      targetTopicId: 'pan-cert-management-ocsp-crl',
      title: 'Misja 37: Naprawa blokady OCSP/CRL przez MGT Service Route i bezpieczna rotacja certyfikatu Gateway',
      businessScenario: 'Włączenie `use-ocsp yes` + `block-unknown-cert yes` w GlobalProtect odcina użytkowników zdalnych, gdyż zapytania OCSP wychodzą przez odizolowany `MGT` zamiast `TRUST`.',
      topology: 'OOB MGT (10.250.1.10, no PKI route) | eth1/1 TRUST (10.10.1.2) -> Internal ADCS OCSP/CRL (10.10.5.50)',
      guiAndCliSteps: [
        'Skonfiguruj `Device > Setup > Services > Service Route Configuration > Customize`, kierując `OCSP` oraz `CRL Status` przez `ethernet1/1` (`10.10.1.2`).',
        'Skonfiguruj `Device > Certificate Management > Certificate Profile` z podwójnym zapasem `OCSP + CRL` i `use-ocsp yes`, zostawiając `block-unknown-cert no` do czasu testów HA podwójnego OCSP.',
        'Przygotuj nowy certyfikat leaf Gateway pod równoległym `SSL/TLS Service Profile` zamiast nadpisywać aktywny certyfikat produkcyjny w miejscu.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show system setting service-route` trasuje `ocsp` i `crl-status` przez `10.10.1.2`; `show log system` potwierdza weryfikację OCSP `GOOD` bez 5-sekundowych timeoutów.',
      rollbackGate: 'Jeśli rygorystyczny OCSP blokuje ważnych klientów podczas prac nad PKI, natychmiast ustaw `block-unknown-cert no` (zachowując logowanie CRL/OCSP) i przywróć `SSL/TLS Service Profile` do zarchiwizowanego certyfikatu.'
    },
    {
      id: 'pan-adv-38',
      targetTopicId: 'pan-globalprotect-saml-split',
      title: 'Misja 38: Eliminacja podwójnych monitów GlobalProtect SAML, wycieków split przez DoH i pętli PTR w kampusie',
      businessScenario: 'Pracownicy zdalni dostają podwójne monity Entra ID MFA na Portal i Gateway, Zoom omija split-domains przez DoH w Chrome, a użytkownicy w biurze zostają na External Gateway.',
      topology: 'GP Client -> Entra ID SAML 2.0 -> Portal (vpn.corp.com) -> Gateway (gw-eu.corp.com, tunnel.20) + Internal DNS PTR',
      guiAndCliSteps: [
        'Włącz `Authentication Override` (`Generate` na Portal, `Accept` na Gateway) używając tego samego `Cookie Encryption Certificate` i zgodnego formatu atrybutu `UPN`.',
        'Skonfiguruj `Gateway > Agent > Client Settings`: Split-Include `10.0.0.0/8`, Split-Exclude CIDR/Apps dla Zoom (oraz wyłączenie DoH przez MDM dla splitu domenowego) oraz `DNS Suffix: corp.internal`.',
        'Zweryfikuj, że odwrotny rekord PTR dla IPv4 `Internal Host Detection` rozwiązuje się WYŁĄCZNIE w biurowym DNS na dokładny hostname Internal Gateway.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): użytkownicy przechodzą Entra SAML jeden raz na Portal, płynnie przekazują cookie do Gateway (`Tunnel: IPSec`), rozwiązują `corp.internal` wewnętrznie i automatycznie przełączają się na Internal Gateway w kampusie.',
      rollbackGate: 'Trzymaj gotowy awaryjny lokalny/RADIUS Auth Profile; jeśli Entra SAML lub HIP zablokuje logowanie, przywróć `Authentication Profile` na Portal/Gateway albo ustaw profil HIP reguły ERP z powrotem na `any`.'
    },
    {
      id: 'pan-adv-39',
      targetTopicId: 'pan-nat-dip-dipp-oversubscription',
      title: 'Misja 39: Rozwiązanie wyczerpania portów VDI DIPP i błędów powinowactwa IP u partnerów',
      businessScenario: '6 000 pulpitów VDI dzielących pojedyncze wyjściowe IP interfejsu dobija do ~64 tys. połączeń do zewnętrznego VIP proxy (`198.51.100.90:443`), a rozszerzenie do puli `/29` psuje bankowy portal SAML.',
      topology: 'VDI (10.50.0.0/16) -> NGFW [eth1/2 .18 | Pool .19-.22] -> Single Proxy VIP (.90:443) + Banking Partner',
      guiAndCliSteps: [
        'Zastąp pojedynczy `interface-address` SNAT dedykowaną pulą `/29` (`203.0.113.19–.22`), skalując pojemność do pojedynczego VIP z ~64 tys. do ~258 tys. przepływów.',
        'Dostrój `Device > Setup > Session > Session Settings > NAT Oversubscription` na `4x` dla ogólnego rozproszonego ruchu SaaS.',
        'Wstaw wyższą regułę (`SNAT-PARTNER-PERSIST`) lub `Persistent DIPP` przypinającą cele bankowe/SAML wrażliwe na zmianę IP do stałego pojedynczego wyjściowego IP.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show running ippool` wykazuje równomierny przydział portów na `.19–.22` z >75% wolnej pojemności, zerowymi deltami `flow_nat_dipp_alloc_fail` oraz spójnym źródłowym IP dla partnera bankowego.',
      rollbackGate: 'Jeśli nadsubskrypcja `4x` lub rotacja puli psuje listy zezwoleń partnerów, przypnij docelowe IP partnera nad regułą puli lub przywróć `nat-oversubscription-rate` z `pre-nat-dipp.xml`.'
    },
    {
      id: 'pan-adv-40',
      targetTopicId: 'pan-ha-active-active-splitbrain',
      title: 'Misja 40: Projektowanie Active/Active Device-ID NAT i ćwiczenie odzyskiwania OOB ze Split-Brain',
      businessScenario: 'Podwójne zapory brzegowe ECMP w Active/Active HA doświadczają losowych resetów wychodzących TCP przez współdzielone pule NAT i ryzykują oscylację CAM podczas awarii HA1.',
      topology: 'FW-AA-0 (Dev-0) <-- HA1/HA2/HA3 (0x7262) --> FW-AA-1 (Dev-1) + OOB MGT HA1-Backup',
      guiAndCliSteps: [
        'W `Device > High Availability` skonfiguruj `Active-Active`, `Device-ID 0`/`1`, `Session Owner: primary-device`, `Session Setup: first-packet`, `HA1-Backup` na OOB MGT, `HA2 Keepalive: split-datapath` i L2 `HA3`.',
        'Powiąż `active-active-device-binding 0` (`203.0.113.20`) oraz `1` (`203.0.113.21`) z oddzielnymi regułami NAT, aby obie płaszczyzny danych nigdy nie kolidowały na portach źródłowych.',
        'Przećwicz odzyskiwanie OOB ze Split-Brain: zawieś zapasowy węzeł przez MGT, napraw łącza HA1 + HA1-Backup, zweryfikuj statystyki control-link, następnie przywróć `functional`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `show high-availability all` pokazuje `active-primary` / `active-secondary` z działającym `HA3`, rozłączne pule NAT Device-ID eliminujące resety portów oraz bezprzerwowe przełączenie HA1 przez HA1-Backup bez Split-Brain.',
      rollbackGate: 'Jeśli asymetryczny ruch HA3 lub pętla L2 zagraża stabilności produkcji, zawieś `Device-ID 1` przez MGT (`request high-availability state suspend`), aby odizolować ruch czysto na `Device-ID 0`.'
    },
    {
      id: 'pan-adv-41',
      targetTopicId: 'pan-panorama-templates-stacks',
      title: 'Misja 41: Rozwiązanie kolizji Template Stack w Panorama i częściowego błędu Push na flocie',
      businessScenario: 'Panorama `Commit and Push` zawodzi na 3 oddziałowych PA-440 z powodu brakujących `$variables` oraz lokalnych nadpisań interfejsów, podczas gdy `Shared Pre-Rule` przesłania zakładowy wyjątek SCADA.',
      topology: 'Panorama M-600 -> Shared -> DG-EMEA -> DG-PLANT-MUNICH | Stack: TPL-MODEL > TPL-REGION > TPL-BASE',
      guiAndCliSteps: [
        'Sprawdź `Panorama > Templates > Stack > View Effective Configuration`, upewniając się, że `TPL-MODEL-PA440` stoi na Pozycji 1 nad `TPL-REGION` i `TPL-BASE`, oraz uzupełnij brakujące zmienne `$wan_iface`.',
        'Dopilnuj, aby `Force Template Values` pozostało ODZNACZONE, zachowując kluczowe lokalne nadpisania MGT/Service Route.',
        'Przenieś wyjątki zakładu ponad kolidujące blokady albo zawęź `Shared Pre-Rules` z `Disable Override` na obiektach współdzielonych, po czym wypchnij WYŁĄCZNIE na 3 nieudane urządzenia.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): celowany push kończy się w 100% (`In Sync`) we wszystkich 40 lokalizacjach bez kasowania lokalnych nadpisań, a `show config merged` ustawia zezwolenie SCADA przed blokadami zapasowymi.',
      rollbackGate: 'Jeśli wypchnięcie regionalne pogorszyło osiągalność lokalizacji, cofnij WYŁĄCZNIE dotknięty Commit ID dla Device Group / Template Stack w `Panorama > Config Audit` i wypchnij wyłącznie na tę grupę.'
    },
    {
      id: 'pan-adv-42',
      targetTopicId: 'pan-config-mgmt-commits-rbac',
      title: 'Misja 42: Realizacja wieloadministratorskiego Partial Commit, blokad i SOC RBAC Access Domains',
      businessScenario: 'Dwa zespoły trzymają równolegle niezatwierdzone edycje w Candidate Config Panorama, podczas gdy Tier-1 SOC wymaga logów tylko do odczytu + API tagowania DUG bez praw commita Security Policy.',
      topology: 'Panorama -> Config/Commit Locks -> Partial Commit (netops-lead) + Access Domain RBAC (SOC-L1)',
      guiAndCliSteps: [
        'Sprawdź `show admins`, `show config locks` oraz `show config diff` przed dotknięciem Candidate Config i zapisz `pre-chg-baseline.xml`.',
        'Załóż `Config Lock` i `Commit Lock`, przygotuj regułę awaryjną i uruchom `commit partial admin <user>`, zachowując szkice kolegów nieaktywowane.',
        'Utwórz `ROLE-SOC-L1` (`Device > Admin Roles`) dającą dostęp wyłącznie do Logs + User-ID REST API przy zablokowanych `Policies`/`Network`, zawężoną do regionalnych `Access Domains`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): `commit partial admin netops-lead` zatwierdza WYŁĄCZNIE zakresowane zmiany przy zachowaniu oczekujących szkiców sąsiednich; `ROLE-SOC-L1` wymusza najmniejsze uprawnienia API/logów.',
      rollbackGate: 'Przed commitem: `revert config`. Po commicie: `load config from pre-chg-baseline.xml`, zweryfikuj `show config diff` i wykonaj `commit`.'
    },
    {
      id: 'pan-adv-43',
      targetTopicId: 'pan-logging-dataplane-cpu',
      title: 'Misja 43: Bezpieczny triaż przepełnienia DP Log Ring i nasycenia CPU `logrcvr`',
      businessScenario: 'Ruch przechodzi przez obciążony PA-5420, lecz Panorama wykazuje 10-minutowe luki w logach, `logrcvr` obciąża MP CPU w 95%, a `packet buffer` skacze do 85%.',
      topology: 'DP Log Ring Buffer -> Internal Bus -> MP logrcvr/logd -> Panorama Log Collector + Redundant TLS Syslog',
      guiAndCliSteps: [
        'Przeprowadź audyt reguł Security (`Policies > Security` i `interzone-default`) oraz usuń przypadkowe flagi `Log at Session Start` i ciągłe przechwytywania PCAP Threat.',
        'Skonfiguruj redundantne cele TLS Syslog w `Objects > Log Forwarding` (`LFP-CORP-STANDARD`) i włącz tłumienie logów Threat/DoS.',
        'Skoreluj 1-sekundowy `resource-monitor` rdzeni/buforów DP z `debug log-receiver statistics` i `show counter global filter delta yes` bez włączania niefiltrowanego `packet-diag`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): usunięcie `Log at Session Start` obniża CPU `logrcvr` z 95% poniżej 25%, odrzucenia w `debug log-receiver statistics` spadają do zera, a strumień do Panorama/Syslog wyrównuje się.',
      rollbackGate: 'Jeśli zator zewnętrznego SIEM Syslog nadal zatyka `logrcvr`, odepnij WYŁĄCZNIE wadliwy profil Syslog z `LFP-CORP-STANDARD`, zachowując wysyłkę do Panorama Log Collector.'
    },
    {
      id: 'pan-adv-44',
      targetTopicId: 'pan-operational-recovery-rma',
      title: 'Misja 44: Ćwiczenie odzyskiwania RMA, ratunku Auto-Commit w MRT oraz aktualizacji 11.2 Passive-First',
      businessScenario: 'Wymień uszkodzoną jednostkę HA w ramach RMA i zrealizuj planową aktualizację pary HA PAN-OS 11.1 -> 11.2 z rygorystycznymi kryteriami przerwania na Passive.',
      topology: 'Panorama (11.2) -> PA-3420 Active (FW-01, 11.1) <-- HA1/HA2 --> PA-3420 RMA/Passive (FW-02)',
      guiAndCliSteps: [
        'Przygotuj jednostkę RMA na stole offline: `request license fetch`, zgodne paczki dynamiczne i dokładny PAN-OS, wyrównanie Master Key (`request system master-key-set`) oraz import `Device State` / Panorama.',
        'Potwierdź `show jobs type AutoCom` `FIN/OK` (lub przećwicz scenariusz konsoli `MRT` `maint`) PRZED wpięciem łączy HA1/HA2/dataplane.',
        'Zaktualizuj najpierw Panorama -> Dynamic Content na obu jednostkach -> bazowy `11.2.0` + docelowy `11.2.x` na Passive `FW-02` -> potwierdź synchronizację HA -> `suspend` `FW-01` -> zweryfikuj sondy -> zaktualizuj `FW-01`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): jednostka RMA dołącza czysto do HA z nienaruszonymi kluczami IPsec PSK/certyfikatami; Passive `FW-02` startuje na `11.2.x`, synchronizuje konfigurację, płynnie przejmuje Active po zawieszeniu `FW-01` i przechodzi wszystkie testy.',
      rollbackGate: 'Jeśli zaktualizowany `FW-02` zawiedzie na KTÓREJKOLWIEK krytycznej sondzie w ciągu T+10 minut po przełączeniu, natychmiast wydaj `request high-availability state suspend` na `FW-02`, aby wrócić na nietknięty `FW-01` (`11.1`).'
    },
    {
      id: 'pan-adv-45',
      targetTopicId: 'pan-branch-ngfw-lifecycle-project',
      title: 'Misja 45: Pełne przełączenie zakładu/oddziału oraz utwardzanie App-ID po Expedition EOL',
      businessScenario: 'Przełącz zakład na 400 użytkowników ze starszego FortiGate/ASA (po Expedition EOL ze stycznia 2025) na zarządzaną przez Panorama parę HA PA-1410 A/P z dual-ISP IPsec/BGP+BFD i izolowanymi strefami OT/SCADA.',
      topology: 'CORP + GUEST (PBF ISP-B) + OT-PLC (No-Decrypt) -> PA-1410 HA -> Dual-ISP IKEv2 BGP+BFD -> HQ DC',
      guiAndCliSteps: [
        'Przygotuj zawczasu zmienne Panorama Stack (`$mgt`, `$wan`, `$asn`), strefy, `NO-PBF-INTERNAL`, `NO-NAT-HQ-VPN` nad `SNAT-PLANT-OUT`, `NO-DECRYPT-OT-PLC` oraz początkowe reguły portowe (zapisane `pre-cutover-golden.xml`).',
        'W T+0 przełącz port-channele przełączników rdzeniowych ze starej zapory (`shutdown`) na PA-1410 HA (`no shutdown`) i wyczyść pamięci ARP/MAC.',
        'Zweryfikuj bramki T+10 Go/No-Go (HA, BGP+BFD, IPsec, PLC-to-SCADA, ERP/User-ID); po przełączeniu w Dniach 1–30 użyj Policy Optimizer `Apps Seen` do blokady App-ID + `application-default`.'
      ],
      expectedSimulated: 'Simulated evidence (offline lab model): wszystkie bramki T+10 świecą na zielono (HA active/passive synced, BGP/BFD Established, HQ IPsec UP, `No-NAT` przez VPN, OT SCADA `modbus`/`opc-ua` przechodzą bez deszyfrowania), po czym następuje bezprzerwowe utwardzanie w Policy Optimizer.',
      rollbackGate: 'Ścisła bramka przerwania T+15: przy JAKIEJKOLWIEK nierozwiązanej awarii P1 wykonaj `shutdown` na port-channelach rdzenia do PAN-OS, `no shutdown` na portach starej zapory, wyczyść ARP/MAC rdzenia i potwierdź powrót w 5 minut.'
    }
  ];
})();
