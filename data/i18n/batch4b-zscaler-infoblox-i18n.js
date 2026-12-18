// Localized Batch 4B additions under services (8 Zscaler SSE + 8 Infoblox DDI topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, WAPI/PAC/dig/IOS-XE stanzas, protocol names, and acronyms remain strictly in English.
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

  ensureVendor('uk', 'services');
  ensureVendor('pl', 'services');

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'services').subcategories[id] = ukSub;
    ensureVendor('pl', 'services').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'services').topics[id] = ukTopic;
    ensureVendor('pl', 'services').topics[id] = plTopic;
  };

  regSub(
    'zscaler-enterprise-sse',
    {
      name: 'ZCC Tunnel 2.0, SSL/NSS, ZPA Service Edges, ZDX та порівняння SSE',
      summary: 'Перехід на Z-Tunnel 2.0 DTLS/TLS, винятки SSL/Pinning та NSS, ZPA PSE/SIPA, телеметрія ZDX, філіальні GRE/IPsec, SAML+SCIM/Posture і порівняння SSE-вендорів.'
    },
    {
      name: 'ZCC Tunnel 2.0, SSL/NSS, ZPA Service Edges, ZDX i porównanie SSE',
      summary: 'Przejście na Z-Tunnel 2.0 DTLS/TLS, wyjątki SSL/Pinning i NSS, ZPA PSE/SIPA, telemetria ZDX, tunele GRE/IPsec w oddziałach, SAML+SCIM/Posture oraz przegląd wendorów SSE.'
    }
  );

  regSub(
    'infoblox-enterprise-ddi',
    {
      name: 'NIOS Grid HA, Anycast BGP, DHCP Failover, DNSSEC/RPZ та автоматизація WAPI',
      summary: 'Внутрішня архітектура Grid Master/GMC, BGP Anycast RHI, DHCP Failover MCLT/Option 82, DNSSEC ZSK/KSK та RPZ, пагінація WAPI, Universal DDI і співіснування з AD DNS.'
    },
    {
      name: 'NIOS Grid HA, Anycast BGP, DHCP Failover, DNSSEC/RPZ i automatyzacja WAPI',
      summary: 'Wewnętrzna architektura Grid Master/GMC, BGP Anycast RHI, DHCP Failover MCLT/Option 82, DNSSEC ZSK/KSK i RPZ, stronicowanie WAPI, Universal DDI oraz koegzystencja z AD DNS.'
    }
  );

  // 1. svc-zscaler-zcc-tunnel-modes
  regTopic(
    'svc-zscaler-zcc-tunnel-modes',
    {
      title: 'Zscaler Client Connector (ZCC): Tunnel 1.0 vs Tunnel 2.0 (DTLS/TLS), пакетний драйвер і пріоритет Bypass',
      designBrief: 'Порівнюйте Tunnel 1.0 HTTP CONNECT і Tunnel 2.0 L3/L4 захоплення поверх DTLS/TLS, налаштовуйте Trusted Network Detection і правильно впорядковуйте обходи для VPN та підмережі 100.64.0.0/16.',
      overview: 'Перехід на **Z-Tunnel 2.0 (`DTLS UDP/443` із резервом `TLS TCP/443`)** охоплює весь не-HTTP трафік через пакетний драйвер ОС, усуваючи сліпі зони `git`/`curl`/Java в Tunnel 1.0, але потребує коректного обходу корпоративних VPN і виключення `100.64.0.0/16` з ZIA PAC.',
      keyConcepts: [
        { term: 'Tunnel 1.0 (System Proxy CONNECT) проти Tunnel 2.0 (DTLS/TLS)', detail: 'Tunnel 1.0 перехоплює лише proxy-сумісний HTTP/HTTPS; Tunnel 2.0 захоплює всі IP/TCP/UDP порти через **DTLS (`UDP/443`)** або **TLS (`TCP/443`)**.' },
        { term: 'Trusted Network Detection (On-Trusted проти Off-Trusted)', detail: 'ZCC перемикає профіль при появі кампусних DNS/DHCP-суфіксів або внутрішніх проб.' },
        { term: 'Пріоритет Bypass та `100.64.0.0/16`', detail: 'Додавайте публічний IP стороннього VPN-концентратора до Bypass, але тримайте синтетичний ZPA-діапазон `100.64.0.0/16` у `DIRECT` (без загортання в ZIA).' },
        { term: 'Втрати через DTLS MTU і блокування `UDP/443`', detail: 'Блокування/обмеження `UDP/443` змушує ZCC впасти на `TLS TCP/443` із ризиком TCP-over-TCP деградації.' }
      ],
      architectureDetails: [
        'Чому CLI-утиліти (`pip`, `kubectl`, Docker) ігнорують PAC у Tunnel 1.0, проте прозоро захищаються в Tunnel 2.0.',
        'Взаємодія App Profile PAC із таблицею виключень пакетного фільтра Tunnel 2.0.',
        'Передумови та попередження про ризик: перед міграцією дозвольте вихідний **`UDP/443` і `TCP/443`** до вузлів Zscaler та виключіть домашні/принтерні RFC 1918 діапазони.',
        'Детермінований відкат: виконуйте пілотування через окремі групи AD/Entra в ZCC Portal для миттєвого повернення профілю назад у Tunnel 1.0.'
      ],
      cliTitles: [
        'Діагностика транспорту Z-Tunnel 2.0 (DTLS/TLS), MTU і синтетичних IP на клієнті',
        'Шаблон PAC із правильним обходом RFC 1918 і ZPA `100.64.0.0/16`'
      ],
      expected: 'Simulated evidence (Приклад телеметрії): `ZSATunnel.log` підтверджує `DTLS connection established (UDP/443)`, MTU адаптера становить `1380–1400`, а `internal-erp.corp.example` повертає `100.64.x.y` прямо в ZPA.',
      comparisonTable: {
        title: 'Порівняння режимів пересилання ZCC',
        headers: ['Режим', 'Протокол транспорту', 'Захоплення не-HTTP / CLI', 'Головний нюанс / ризик'],
        rows: [
          ['Tunnel 1.0 (`Z-Tunnel 1.0`)', 'TLS/HTTP `CONNECT` (TCP `443`/`80`/`9400`)', 'Ні (лише додатки з підтримкою проксі)', 'CLI-утиліти (`git`, `curl`, Java) обходять ZIA'],
          ['Tunnel 2.0 (DTLS Primary)', 'DTLS поверх **`UDP/443`**', '**Так (усі порти IP/TCP/UDP)**', 'Блокований `UDP/443` змушує падати на TLS'],
          ['Tunnel 2.0 (TLS Fallback)', 'TLS поверх `TCP/443`', '**Так (усі порти IP/TCP/UDP)**', 'TCP-over-TCP перевантаження при втратах пакетів'],
          ['Лише примусовий PAC', 'Системний PAC -> Cloud VIP', 'Ні', 'Легкий обхід або ігнорування без драйвера']
        ]
      },
      troubleshooting: [
        { symptom: 'Ноутбуки гальмують у Teams/SSH після переходу на Tunnel 2.0', causes: ['Готельний/філіальний фаєрвол ріже `UDP/443`, переводячи ZCC у повільний `TLS TCP/443` (TCP-over-TCP).'], resolution: ['Перевірте `ZSATunnel.log` і відкрийте `UDP/443` до діапазонів Zscaler ZEN.'] },
        { symptom: 'ZPA відпадає при увімкненні стороннього IPsec VPN поверх ZCC', causes: ['Сторонній VPN перехопив `100.64.0.0/10` або ZCC завертає сам трафік VPN у Tunnel 2.0.'], resolution: ['Додайте IP VPN-концентратора в `VPN Trusted Gateway Bypass` і перевірте відсутність конфлікту `100.64`.'] }
      ],
      interviewQA: [
        { q: 'Чому Zscaler рекомендує **DTLS (`UDP/443`)** як основний транспорт для Z-Tunnel 2.0 замість TLS (`TCP/443`)?', a: 'Загортання TCP-сесій у зовнішній TLS/TCP-тунель спричиняє подвійне керування вікном та лавину ретрансмітів при втратах; DTLS поверх UDP лишає контроль перевантаження лише внутрішньому TCP.', difficulty: 'Principal' },
        { q: 'Як ZCC використовує `100.64.0.0/16` і чому цей діапазон НЕ можна загортати в ZIA `PROXY`?', a: 'ZPA видає синтетичні IP `100.64.x.y` для перенаправлення внутрішніх застосунків у драйвер ZPA; у PAC цей блок має йти `DIRECT`, інакше трафік потрапить у публічний ZIA, де не маршрутизується.', difficulty: 'Principal' },
        { q: 'Яку прогалину Tunnel 1.0 автоматично усуває перехід на Tunnel 2.0 для команд розробки?', a: 'Перехоплення сирих сокетів для `git`, `pip`, Docker і `kubectl`, які зазвичай ігнорують системний PAC.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка переходу DTLS/TLS у ZCC і розмежування `100.64.x.x`',
        objectives: ['Перевірити MTU і стан DTLS у `ZSATunnel.log`.', 'Переконатися у `DIRECT` виключенні для `100.64.0.0/16`.'],
        steps: ['Зніміть `Get-NetAdapter` і MTU адаптера ZCC.', 'Заблокуйте тестово `UDP/443` для фіксації TLS fallback, після чого поверніть `UDP/443` і перевірте `100.64.x.y` у `Resolve-DnsName`.']
      }
    },
    {
      title: 'Zscaler Client Connector (ZCC): Tunnel 1.0 vs Tunnel 2.0 (DTLS/TLS), sterownik pakietów i kolejność Bypass',
      designBrief: 'Porównuj Tunnel 1.0 HTTP CONNECT z przechwytującym L3/L4 Tunnel 2.0 (DTLS/TLS), zarządzaj przejściami Trusted Network Detection oraz ustawiaj poprawne obejścia dla VPN i podsieci 100.64.0.0/16.',
      overview: 'Przejście na **Z-Tunnel 2.0 (`DTLS UDP/443` z fallbackiem `TLS TCP/443`)** obejmuje sterownikiem wszystkie porty nie-HTTP, usuwając martwe strefy `git`/`curl`/Java z Tunnel 1.0, wymaga jednak poprawnego wykluczenia bram VPN i pozostawienia `100.64.0.0/16` jako `DIRECT` w pliku PAC.',
      keyConcepts: [
        { term: 'Tunnel 1.0 (System Proxy CONNECT) vs Tunnel 2.0 (DTLS/TLS)', detail: 'Tunnel 1.0 obsługuje jedynie ruch świadomy proxy HTTP/HTTPS; Tunnel 2.0 przechwytuje wszystkie porty IP/TCP/UDP przez **DTLS (`UDP/443`)** lub **TLS (`TCP/443`)**.' },
        { term: 'Trusted Network Detection (On-Trusted vs Off-Trusted)', detail: 'ZCC wykrywa sieć kampusową po serwerach DNS, sufiksie DHCP lub wewnętrznej sondzie.' },
        { term: 'Kolejność Bypass i `100.64.0.0/16`', detail: 'Wyklucz publiczny IP obcego koncentratora VPN w Bypass, lecz zostaw syntetyczny zakres ZPA `100.64.0.0/16` jako `DIRECT` (nigdy w `PROXY` ZIA).' },
        { term: 'Narzut DTLS MTU oraz blokady `UDP/443`', detail: 'Blokada/ograniczenie `UDP/443` zrzuca ZCC na `TLS TCP/443`, powodując zatory TCP-over-TCP.' }
      ],
      architectureDetails: [
        'Dlaczego narzędzia CLI (`pip`, `kubectl`, Docker) ignorują PAC w Tunnel 1.0, ale działają automatycznie w Tunnel 2.0.',
        'Współdziałanie pliku App Profile PAC z tablicą wykluczeń sterownika Tunnel 2.0.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed migracją otwórz na firewallach wyjściowe **`UDP/443` i `TCP/443`** do zakresów Zscaler oraz wyklucz domowe podsieci RFC 1918.',
        'Deterministyczny rollback: pilotuj zmianę per grupa AD/Entra w ZCC Portal, by móc cofnąć profil pojedynczej grupy do Tunnel 1.0 w jednym kroku.'
      ],
      cliTitles: [
        'Diagnostyka transportu Z-Tunnel 2.0 (DTLS/TLS), MTU i syntetycznych IP na hoście',
        'Wzorzec PAC z poprawnym obejściem RFC 1918 i ZPA `100.64.0.0/16`'
      ],
      expected: 'Simulated evidence (Przykładowa telemetria): `ZSATunnel.log` potwierdza `DTLS connection established (UDP/443)`, MTU tunelu wynosi `1380–1400`, a `internal-erp.corp.example` zwraca `100.64.x.y` do ZPA.',
      comparisonTable: {
        title: 'Porównanie trybów przekazywania ZCC',
        headers: ['Tryb', 'Protokół transportowy', 'Przechwytywanie nie-HTTP / CLI', 'Główne ograniczenie / ryzyko'],
        rows: [
          ['Tunnel 1.0 (`Z-Tunnel 1.0`)', 'TLS/HTTP `CONNECT` (TCP `443`/`80`/`9400`)', 'Nie (tylko aplikacje z obsługą proxy)', 'Narzędzia CLI (`git`, `curl`, Java) omijają ZIA'],
          ['Tunnel 2.0 (DTLS Primary)', 'DTLS po **`UDP/443`**', '**Tak (wszystkie porty IP/TCP/UDP)**', 'Zablokowane `UDP/443` wymusza powrót do TLS'],
          ['Tunnel 2.0 (TLS Fallback)', 'TLS po `TCP/443`', '**Tak (wszystkie porty IP/TCP/UDP)**', 'TCP-over-TCP podnosi opóźnienia przy stratach pakietów'],
          ['Tylko wymuszony PAC', 'Systemowy PAC -> Cloud VIP', 'Nie', 'Łatwiejsze obejście bez sterownika pakietów']
        ]
      },
      troubleshooting: [
        { symptom: 'Laptopy zwalniają w Teams/SSH po migracji do Tunnel 2.0', causes: ['Firewall lokalny zablokował `UDP/443`, wymuszając powolny fallback `TLS TCP/443` (TCP-over-TCP).'], resolution: ['Sprawdź `ZSATunnel.log` i odblokuj `UDP/443` do adresacji Zscaler ZEN.'] },
        { symptom: 'ZPA przestaje działać po podniesieniu starszego klienta VPN równolegle z ZCC', causes: ['Klient VPN nadpisał trasę `100.64.0.0/10` lub ZCC tuneluje ruch koncentratora VPN.'], resolution: ['Dodaj publiczny IP bramy VPN do `VPN Trusted Gateway Bypass` i unikaj kolizji trasy `100.64`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Zscaler zaleca **DTLS (`UDP/443`)** zamiast TLS (`TCP/443`) dla Z-Tunnel 2.0?', a: 'Tunelowanie sesji TCP w zewnętrznym połączeniu TCP wywołuje podwójną kontrolę przeciążenia (TCP-over-TCP) przy stratach; DTLS nad UDP zostawia retransmisję wyłącznie wewnętrznemu TCP.', difficulty: 'Principal' },
        { q: 'Jak ZCC traktuje zakres `100.64.0.0/16` i dlaczego NIE wolno go kierować w ZIA `PROXY`?', a: 'ZPA przydziela syntetyczne adresy `100.64.x.y` do przechwytywania aplikacji prywatnych; w PAC musi trafić w `DIRECT`, inaczej ruch pójdzie na publiczny proxy ZIA.', difficulty: 'Principal' },
        { q: 'Jaką lukę Tunnel 1.0 zamyka wdrożenie Tunnel 2.0 dla zespołów deweloperskich?', a: 'Przechwytywanie narzędzi CLI (`git`, `pip`, Docker, `kubectl`), które z reguły ignorują pliki PAC.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja fallbacku DTLS/TLS i separacji `100.64.x.x`',
        objectives: ['Sprawdzić MTU i status DTLS w `ZSATunnel.log`.', 'Zweryfikować wyjątek `DIRECT` dla `100.64.0.0/16`.'],
        steps: ['Sprawdź `Get-NetAdapter` i MTU interfejsu ZCC.', 'Zablokuj testowo `UDP/443` by zaobserwować fallback TLS, po czym odblokuj i zweryfikuj `100.64.x.y` w `Resolve-DnsName`.']
      }
    }
  );

  // 2. svc-zscaler-zia-ssl-bypass-nss
  regTopic(
    'svc-zscaler-zia-ssl-bypass-nss',
    {
      title: 'ZIA SSL Inspection (Intermediate CA, TLS 1.3), винятки Certificate Pinning та SIEM-потоки NSS',
      designBrief: 'Керуйте ZIA SSL Inspection через корпоративний Intermediate CA і точкові винятки для pinned-програм, розгортайте резервовані NSS VM у SIEM і використовуйте Subclouds для локалізації даних.',
      overview: 'Розшифрування TLS у ZIA вимагає **Custom Intermediate CA** (плюс пуш у Linux `/etc/ssl/certs` та Python `certifi`!), продуманих правил `Do Not Inspect` для certificate-pinned сервісів та резервованих пар **Nanolog Streaming Service (NSS)** для експорту телеметрії в SIEM.',
      keyConcepts: [
        { term: 'Custom Intermediate CA проти Zscaler Default Root CA', detail: 'Корпоративний Intermediate CA використовує наявну довіру GPO/MDM; не забудьте доставити сертифікат у Linux, Python та Java `cacerts`.' },
        { term: 'Порядок SSL-політики: Pinning та чутливі категорії', detail: 'Ставте `Do Not Inspect` для банків, медицини та pinned-програм (Оновлення OS, EDR, медіа Teams) вище загального `Decrypt`.' },
        { term: 'Архітектура VM Nanolog Streaming Service (NSS)', detail: 'NSS підіймає вихідний TLS-потік до Nanolog і передає CEF/LEEF/JSON логи у Splunk/Sentinel із локальним буферуванням у хмарі.' },
        { term: 'Zscaler Subclouds для резидентності даних', detail: 'Обмежує видачу DNS/PAC Service Edge виключно затвердженими європейськими ЦОД (наприклад, Варшава/Франкфурт).' }
      ],
      architectureDetails: [
        '`Do Not Inspect` не вимикає перевірку DNS, Cloud Firewall IP та SNI URL-категорій!',
        'Розгортайте пару Active/Active NSS і розділяйте Web Logs та Firewall/DNS Logs по різних фідах.',
        'Передумови та попередження про ризик: вмикайте SSL Inspection поетапно по пілот-групах із готовим списком виключень Certificate Pinning.',
        'Детермінований відкат: тримайте верхнє правило винятків у `SSL Inspection`, додаючи проблемний FQDN за `30–60s` без зупинки ZCC.'
      ],
      cliTitles: [
        'Перевірка сертифіката ZIA у `openssl s_client` та стану NSS VM',
        'Аудит Subcloud PAC/ZEN VIP призначень'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `openssl s_client` показує корпоративний Intermediate CA для звичайних сайтів і оригінальний DigiCert для pinned-винятків, а `nss` тримає `0` відставання черги.',
      comparisonTable: {
        title: 'Вибір CA для ZIA SSL Inspection та потокового SIEM-експорту',
        headers: ['Варіант', 'Перевага', 'Ключовий нюанс'],
        rows: [
          ['Enterprise Intermediate CA', 'Успадковує корпоративний AD/MDM Root', 'Треба додати бандл у Linux/Python/Java'],
          ['Zscaler Default Root CA', 'Швидкий старт POC', 'Вимагає пушу стороннього кореня на всі хости'],
          ['Пара Active/Active NSS', 'Безперервне передавання логів у SIEM', 'Діліть Web і Firewall потоки при високому EPS']
        ]
      },
      troubleshooting: [
        { symptom: 'Контейнери Linux та `pip`/`git` падають із `CERTIFICATE_VERIFY_FAILED` під Z-Tunnel 2.0', causes: ['Python `certifi` і Linux не мають корпоративного Intermediate CA ZIA.'], resolution: ['Оновіть системний trust-store (`REQUESTS_CA_BUNDLE` / `update-ca-certificates`) або виключіть довірені пакети у `Do Not Inspect`.'] },
        { symptom: 'SIEM запізнюється з логами ZIA на 4 години у пікові ранкові години', causes: ['Одна NSS VM перевантажена спільними Web + Firewall логами.'], resolution: ['Розгорніть другу NSS VM та розділіть фіди.'] }
      ],
      interviewQA: [
        { q: 'Чому `pip`, `npm` і Linux ламаються за SSL Inspection, коли браузери працюють чисто?', a: 'Вони використовують власні CA-сховища (`certifi`, `cacerts`, `/etc/ssl`) замість системного сховища Windows/macOS із GPO.', difficulty: 'Senior' },
        { q: 'Чи стає домен повністю сліпим для безпеки при внесенні у `SSL Do Not Inspect`?', a: 'Ні — DNS-фільтрація, Cloud Firewall IP/Port і категоризація URL за SNI лишаються активними.', difficulty: 'Principal' },
        { q: 'Навіщо європейським компаніям **Zscaler Subclouds** замість загального Geo-DNS?', a: 'Щоб гарантовано утримувати інспекцію й вихідний трафік у схвалених суверенних ЦОД навіть під час збоїв чи BGP-перемикань.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння перехопленого та обійденого TLS через `openssl`',
        objectives: ['Перевірити емітента сертифіката при Decrypt та Bypass.', 'Налаштувати довіру для CLI-утиліт.'],
        steps: ['Виконайте `openssl s_client` для тестового й виключеного доменів.', 'Протестуйте `curl` зі змінною `SSL_CERT_FILE`.']
      }
    },
    {
      title: 'ZIA SSL Inspection (Intermediate CA, TLS 1.3), wyjątki Certificate Pinning i strumienie SIEM NSS',
      designBrief: 'Zarządzaj ZIA SSL Inspection z korporacyjnym Intermediate CA oraz regułami wykluczeń pinningu, wdrażaj redundantne maszyny NSS do SIEM i wykorzystuj Subclouds do lokalności danych.',
      overview: 'Deszyfrowanie TLS w ZIA wymaga **Custom Intermediate CA** (wraz z wgraniem do Linux `/etc/ssl/certs` i Python `certifi`!), reguł `Do Not Inspect` dla aplikacji z pinningiem oraz par **Nanolog Streaming Service (NSS)** do zasilania SIEM.',
      keyConcepts: [
        { term: 'Custom Intermediate CA vs Zscaler Default Root CA', detail: 'Firmowy Intermediate CA korzysta z zaufania GPO/MDM; pamiętaj też o dystrybucji certyfikatu do Linuksa, Pythona i Javy `cacerts`.' },
        { term: 'Kolejność polityki SSL: Pinning i kategorie wrażliwe', detail: 'Umieszczaj `Do Not Inspect` dla bankowości, medycyny i aplikacji z pinningiem (aktualizacje OS, EDR, media Teams) nad globalnym `Decrypt`.' },
        { term: 'Architektura VM Nanolog Streaming Service (NSS)', detail: 'NSS zestawia wychodzący strumień TLS do Nanolog i wysyła CEF/LEEF/JSON do Splunka/Sentinela z buforowaniem w chmurze.' },
        { term: 'Zscaler Subclouds dla rezydencji danych', detail: 'Zawęża rozgłaszanie węzłów Service Edge wyłącznie do zatwierdzonych centrów danych w danym regionie (np. Warszawa/Frankfurt).' }
      ],
      architectureDetails: [
        '`Do Not Inspect` nie wyłącza filtrowania DNS, Cloud Firewall IP ani kategoryzacji URL po SNI!',
        'Wdrażaj pary Active/Active NSS i rozdzielaj strumienie Web Logs od Firewall/DNS Logs.',
        'Warunki wstępne i ostrzeżenie o ryzyku: uruchamiaj SSL Inspection falami dla grup pilotażowych z gotową listą wyjątków Certificate Pinning.',
        'Deterministyczny rollback: utrzymuj nadrzędną regułę wyjątków w `SSL Inspection`, dodając problematyczny FQDN w `30–60s` bez zatrzymywania ZCC.'
      ],
      cliTitles: [
        'Sprawdzenie certyfikatu ZIA przez `openssl s_client` i diagnostyka maszyny NSS',
        'Audyt przydziału VIP-ów Subcloud PAC/ZEN'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `openssl s_client` zwraca firmowy Intermediate CA dla zwykłych witryn oraz oryginalny DigiCert dla wyjątków pinningu, a `nss` utrzymuje `0` opóźnienia kolejki.',
      comparisonTable: {
        title: 'Wybór CA dla ZIA SSL Inspection i strumieniowania do SIEM',
        headers: ['Wybór projektowy', 'Zaleta operacyjna', 'Kluczowe zastrzeżenie'],
        rows: [
          ['Enterprise Intermediate CA', 'Dziedziczy firmowy AD/MDM Root', 'Wymaga wgrania paczki CA do Linux/Python/Java'],
          ['Zscaler Default Root CA', 'Szybki start POC', 'Wymaga dystrybucji obcego certyfikatu vendorowego'],
          ['Para Active/Active NSS', 'Ciągłe dostarczanie logów do SIEM', 'Rozdzielaj strumienie Web i Firewall przy wysokim EPS']
        ]
      },
      troubleshooting: [
        { symptom: 'Kontenery Linux i `pip`/`git` zwracają `CERTIFICATE_VERIFY_FAILED` pod Z-Tunnel 2.0', causes: ['Python `certifi` oraz Linux nie zawierają firmowego Intermediate CA ZIA.'], resolution: ['Zaktualizuj lokalny trust-store (`REQUESTS_CA_BUNDLE` / `update-ca-certificates`) lub wyklucz zaufane repozytoria w `Do Not Inspect`.'] },
        { symptom: 'SIEM wykazuje 4-godzinne opóźnienie logów ZIA rano', causes: ['Pojedyncza maszyna NSS wysyciła kolejkę łączonych logów Web + Firewall.'], resolution: ['Wdróż drugą maszynę NSS i rozdziel kanały logowania.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego `pip`, `npm` i Linux zawodzą przy SSL Inspection, gdy przeglądarki działają poprawnie?', a: 'Posiadają własne magazyny zaufania (`certifi`, `cacerts`, `/etc/ssl`) zamiast magazynu systemowego zasilanego przez GPO.', difficulty: 'Senior' },
        { q: 'Czy domena dodana do `SSL Do Not Inspect` znika całkowicie spod kontroli ZIA?', a: 'Nie — nadal działa filtrowanie DNS, Cloud Firewall IP/Port oraz kategoryzacja po SNI/certyfikacie.', difficulty: 'Principal' },
        { q: 'Dlaczego firmy z UE wdrażają **Zscaler Subclouds** zamiast ogólnego Geo-DNS?', a: 'Aby zagwarantować przetwarzanie i wyjście wyłącznie przez zatwierdzone centra danych regionu nawet podczas awarii lub zmian BGP.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie certyfikatu inspekcjonowanego vs pominiętego w `openssl`',
        objectives: ['Sprawdzić wystawcę przy Decrypt oraz Bypass.', 'Skonfigurować zaufanie dla narzędzi CLI.'],
        steps: ['Uruchom `openssl s_client` dla domeny testowej i wykluczonej.', 'Zweryfikuj `curl` ze zmienną `SSL_CERT_FILE`.']
      }
    }
  );

  // 3. svc-zscaler-zpa-private-access-deep
  regTopic(
    'svc-zscaler-zpa-private-access-deep',
    {
      title: 'Архітектура ZPA Zero Trust: App Segments, Private Service Edge (PSE), Browser Access і SIPA',
      designBrief: 'Проєктуйте гранульовані App Segments без wildcard-колізій, розгортайте локальні ZPA Private Service Edge у кампусах та впроваджуйте SIPA для фіксованого корпоративного egress IP.',
      overview: '**ZPA** замінює вхідний VPN вихідними TLS-тунелями від внутрішніх **App Connectors** (без жодних відкритих вхідних портів у ЦОД!). Локальний **ZPA Private Service Edge (PSE)** утримує кампусний трафік усередині мережі, **Browser Access** відкриває HTML5 без агента, а **SIPA** фіксує корпоративний вихідний IP для партнерів.',
      keyConcepts: [
        { term: 'Вихідні mTLS-тунелі App Connector і подвійне шифрування', detail: 'App Connectors лише діалять назовні (`TCP 443`, жодного SSL-перехоплення!); клієнтський трафік іде в E2E TLS мікротунелі.' },
        { term: 'Колізії Wildcard App Segments (`*.corp.example`)', detail: 'Широкі сегменти конфліктують із точковими політиками і крадуть AD/DNS-суфікси — використовуйте точні FQDN і порти (`443`, `22`, `3389`).' },
        { term: 'ZPA Private Service Edge (`PSE`) у кампусах і заводах', detail: 'Тримає авторизацію та форвардинг локально на `10.x`, усуваючи hairpinning через інтернет.' },
        { term: 'Browser Access проти Source IP Anchoring (`SIPA`)', detail: 'Browser Access — для без-агентного доступу підрядників; SIPA — для маршрутизації SaaS через власні App Connectors із фіксованим IP.' }
      ],
      architectureDetails: [
        'Чому App Connectors засихають при SSL-інспекції на периметрі: mTLS-сертифікат ламається миттєво.',
        'Узгодженість внутрішнього Split-DNS між групами конекторів.',
        'Передумови та попередження про ризик: завжди ставте `>= 2` App Connectors на групу й відкривайте `TCP 443` назовні БЕЗ SSL Decryption.',
        'Детермінований відкат: пілотуйте сегменти окремою тестовою групою AD/Entra, вимикаючи проблемний App Segment за хвилину без втрати решти VPN.'
      ],
      cliTitles: [
        'Діагностика демона `zpa-connector`, вихідних портів 443 і внутрішнього DNS',
        'Перевірка перехоплення ZPA `100.64.x.x` на кінцевому вузлі'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `systemctl status zpa-connector` активний, `ss -tanp` показує вихідні `TCP 443` без listening-портів, а `nslookup` клієнта дає `100.64.1.24` із маршрутом до `10.20.30.15:443`.',
      comparisonTable: {
        title: 'Топології спрямування трафіку ZPA',
        headers: ['Компонент', 'Шлях трафіку', 'Потрібен агент', 'Оптимальний сценарій'],
        rows: [
          ['Public Service Edge', 'Клієнт -> Інтернет POP -> Connector -> App', 'Так (ZCC)', 'Віддалені WFH-працівники'],
          ['Private Service Edge (`PSE`)', 'Клієнт -> Локальний `10.x` Edge -> Connector', 'Так (ZCC)', 'Кампус і виробництво з великим локальним трафіком'],
          ['Browser Access (`BA`)', 'Браузер -> Хмарний портал ZPA -> Connector', 'Ні', 'Підрядники для внутрішніх веб-додатків'],
          ['Source IP Anchoring (`SIPA`)', 'Клієнт -> ZIA -> ZPA Connector -> SaaS', 'Так (Tunnel 2.0)', 'Білі списки фіксованих корпоративних IP у SaaS']
        ]
      },
      troubleshooting: [
        { symptom: 'App Connector світиться `Green` у порталі, але клієнтські сесії ZPA зазнають таймауту', causes: ['Конектор має вихід до хмари ZPA, проте внутрішній DNS чи фаєрвол ЦОД блокує його доступ до сервера `10.20.30.15:443`.'], resolution: ['Зніміть `dig` і `nc -zv` безпосередньо з обох App Connectors.'] },
        { symptom: 'App Connector періодично переходить у `Disconnected` після увімкнення DPI на периметрі', causes: ['Фаєрвол спробував виконати SSL Decryption вихідного `TCP 443` конектора, розірвавши mTLS!'], resolution: ['Додайте підмережу App Connectors у жорстке виключення `No SSL Decryption`.'] }
      ],
      interviewQA: [
        { q: 'Чому на периметровому фаєрволі ЗАБОРОНЕНО вмикати SSL Decryption для вихідного `TCP/443` від **ZPA App Connector**?', a: 'Конектор використовує взаємний TLS (**mTLS**) із зашитим клієнтським сертифікатом; будь-який проксі-дешифратор ламає mTLS і миттєво кладе тунелі ZPA.', difficulty: 'Principal' },
        { q: 'Яку проблему вирішує **ZPA Private Service Edge (`PSE`)** у кампусі на 3000 користувачів?', a: 'Усуває вихід внутрішнього трафіку в інтернет до публічного POP і назад у той самий кампус, зберігаючи Zero-Trust політики локально.', difficulty: 'Principal' },
        { q: 'Як **SIPA (`Source IP Anchoring`)** дозволяє працювати з партнерами, які вимагають білий список IP, без класичного VPN?', a: 'ZIA спрямовує обрані SaaS-домени через ZPA App Connector у вашому ЦОД або VPC, надаючи єдиний статичний IP виходу зі збереженням інспекції ZIA.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Розмежування здоровʼя Broker mTLS та внутрішньої доступності App Connector',
        objectives: ['Довести, чому `Connected` у порталі не гарантує досяжності внутрішнього застосунку.', 'Перевірити вимогу відсутності SSL Decryption.'],
        steps: ['Переконайтеся у `systemctl status zpa-connector` та вихідних `443` сесіях.', 'Тимчасово заблокуйте `10.20.30.15:443` від конектора та зафіксуйте таймаут на клієнті `100.64.x.x`.', 'Відновіть доступ і перевірте логи `journalctl -u zpa-connector`.']
      }
    },
    {
      title: 'Architektura ZPA Zero Trust: App Segments, Private Service Edge (PSE), Browser Access i SIPA',
      designBrief: 'Projektuj precyzyjne App Segments bez kolizji wildcardów, wdrażaj lokalne ZPA Private Service Edge w kampusach i konfiguruj SIPA dla stałego korporacyjnego IP wyjściowego.',
      overview: '**ZPA** zastępuje przychodzące koncentratory VPN wychodzącymi tunelami TLS z wewnętrznych **App Connectors** (zero otwartych portów przychodzących w DC!). Lokalny **ZPA Private Service Edge (PSE)** zatrzymuje ruch kampusowy lokalnie, **Browser Access** działa bez agenta, a **SIPA** kotwiczy stałe IP wyjściowe dla partnerów.',
      keyConcepts: [
        { term: 'Wychodzące tunele mTLS App Connector i podwójne szyfrowanie', detail: 'App Connectors inicjują połączenia wyłącznie na zewnątrz (`TCP 443`, bez deszyfrowania SSL!); ruch użytkownika leci w mikrotunelu TLS E2E.' },
        { term: 'Kolizje Wildcard App Segments (`*.corp.example`)', detail: 'Szerokie segmenty przechwytują sufiksy AD/DNS i kolidują z mikropolitykami — stosuj konkretne FQDN i porty (`443`, `22`, `3389`).' },
        { term: 'ZPA Private Service Edge (`PSE`) dla kampusów i fabryk', detail: 'Utrzymuje autoryzację i przekazywanie na lokalnym `10.x` bez pętli przez publiczny Internet.' },
        { term: 'Browser Access vs Source IP Anchoring (`SIPA`)', detail: 'Browser Access — dostęp HTML5 dla podwykonawców bez ZCC; SIPA — kierowanie SaaS przez własne App Connectors ze stałym IP.' }
      ],
      architectureDetails: [
        'Dlaczego inspekcja SSL na obwodzie natychmiast zrywa App Connectory (błąd mTLS).',
        'Spójność wewnętrznego Split-DNS między grupami konektorów.',
        'Warunki wstępne i ostrzeżenie o ryzyku: zawsze wdrażaj `>= 2` App Connectors na grupę i zezwól na `TCP 443` BEZ SSL Decryption.',
        'Deterministyczny rollback: testuj nowe App Segments na grupie pilotażowej AD/Entra, wyłączając pojedynczy segment w minutę bez wpływu na stary VPN.'
      ],
      cliTitles: [
        'Diagnostyka demona `zpa-connector`, połączeń wychodzących 443 i wewnętrznego DNS',
        'Weryfikacja przechwytywania ZPA `100.64.x.x` na hoście końcowym'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `systemctl status zpa-connector` jest aktywny, `ss -tanp` pokazuje wychodzące `TCP 443` bez otwartych portów nasłuchu, a `nslookup` zwraca `100.64.1.24` tunelowane do `10.20.30.15:443`.',
      comparisonTable: {
        title: 'Topologie kierowania ruchu ZPA',
        headers: ['Komponent', 'Ścieżka ruchu', 'Wymagany agent', 'Optymalne użycie'],
        rows: [
          ['Public Service Edge', 'Klient -> Internet POP -> Connector -> App', 'Tak (ZCC)', 'Zdalni pracownicy WFH na całym świecie'],
          ['Private Service Edge (`PSE`)', 'Klient -> Lokalny `10.x` Edge -> Connector', 'Tak (ZCC)', 'Kampus i zakłady z ciężkim ruchem lokalnym'],
          ['Browser Access (`BA`)', 'Przeglądarka -> Portal ZPA -> Connector', 'Nie', 'Podwykonawcy dla wewnętrznych paneli HTML5'],
          ['Source IP Anchoring (`SIPA`)', 'Klient -> ZIA -> ZPA Connector -> SaaS', 'Tak (Tunnel 2.0)', 'Białe listy stałych firmowych IP w SaaS']
        ]
      },
      troubleshooting: [
        { symptom: 'App Connector świeci na zielono (`Connected`), ale sesje ZPA wygasają', causes: ['Konektor łączy się z chmurą ZPA, lecz wewnętrzny DNS lub firewall DC blokuje dostęp do `10.20.30.15:443`.'], resolution: ['Zweryfikuj `dig` oraz `nc -zv` bezpośrednio z obu App Connectors.'] },
        { symptom: 'App Connector zrywa sesje (`Disconnected`) po włączeniu DPI na zaporze brzegowej', causes: ['Zapora próbowała wykonać SSL Decryption na wychodzącym `TCP 443` konektora, niszcząc uwierzytelnianie mTLS!'], resolution: ['Wyklucz podsieć App Connectors ze wszelkiej inspekcji SSL (`No SSL Decryption`).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego zapora brzegowa NIE może włączać SSL Decryption na ruchu wychodzącym `TCP/443` z **ZPA App Connector**?', a: 'App Connector uwierzytelnia się przez wzajemny TLS (**mTLS**) z przypiętym certyfikatem; każdy proxy SSL zrywa weryfikację mTLS i odcina konektor.', difficulty: 'Principal' },
        { q: 'Jaki problem rozwiązuje **ZPA Private Service Edge (`PSE`)** w kampusie z 3000 pracowników?', a: 'Eliminuje wychodzenie ruchu lokalnego do zewnętrznego POP w Internecie i powrót do tego samego kampusu, utrzymując reguły Zero Trust lokalnie.', difficulty: 'Principal' },
        { q: 'W jaki sposób **SIPA** spełnia wymóg białych list IP u partnerów SaaS bez klasycznego VPN?', a: 'ZIA kieruje wskazane domeny SaaS do wyznaczonego App Connectora ZPA w DC lub chmurze, wystawiając stały publiczny IP firmy przy pełnej inspekcji ZIA.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Oddzielenie stanu Broker mTLS od wewnętrznej sieci App Connectora',
        objectives: ['Wykazać, czemu zielony status w portalu nie gwarantuje dostępu do aplikacji.', 'Potwierdzić wymóg braku SSL Decryption.'],
        steps: ['Sprawdź `systemctl status zpa-connector` i wychodzące sesje `443`.', 'Zablokuj testowo `10.20.30.15:443` z poziomu konektora i zaobserwuj timeout na `100.64.x.x`.', 'Przywróć ruch i przejrzyj `journalctl -u zpa-connector`.']
      }
    }
  );

  // 4. svc-zscaler-zdx-digital-experience
  regTopic(
    'svc-zscaler-zdx-digital-experience',
    {
      title: 'Zscaler Digital Experience (ZDX): трасування CloudPath по хопах, телеметрія хоста та ізоляція ISP проти проксі',
      designBrief: 'Миттєво розмежовуйте поганий домашній Wi-Fi, деградацію ISP, затримку проксі ZIA/ZPA та гальмування самого SaaS-бекенду за допомогою ZDX Score, CloudPath і Web Probes.',
      overview: '**ZDX** збирає синтетичні проби прямо з агента ZCC на ноутбуці користувача, поєднуючи стан пристрою (Wi-Fi RSSI, CPU/RAM), покроковий **CloudPath** до SaaS і метрики `DNS/TCP/TLS/TTFB`. Це миттєво закриває безпідставні скарги на "повільний Zscaler".',
      keyConcepts: [
        { term: 'Три рівні діагностики: Device -> CloudPath -> Web Probe', detail: 'Одночасно фіксує слабкий Wi-Fi (`<-78 dBm`), втрати в домашньому ISP, вибір далекого POP ZIA та повільну базу даних SaaS (`TTFB`).' },
        { term: 'Прямий шлях (`Direct`) проти тунельного (`Z-Tunnel`)', detail: 'Порівняння обох шляхів одразу відділяє провайдерський лаг від лагу інспекції/тунелю.' },
        { term: 'ZDX Score та Deep Tracing для VIP', detail: 'Тимчасовий 1-хвилинний детальний моніторинг без втручання на екран користувача.' },
        { term: 'Групові алерти SASE', detail: 'Пейджинг лише при просіданні >30% філії замість одиничних домашніх роутерів.' }
      ],
      architectureDetails: [
        'Як таймінги `Wait (TTFB)` у Web Probe знімають провину з мережі.',
        'Передумови та попередження про ризик: уникайте щохвилинних важких проб на тисячах хостів проти публічних API без `/healthz` (`HTTP 429`).',
        'Надання MDM-дозволів Wi-Fi/Location на macOS/Windows для повноцінної телеметрії BSSID/RSSI.',
        'Детермінований відкат: вимикайте надмірні проби або Deep Tracing просто в порталі ZDX без зміни data-plane політик.'
      ],
      cliTitles: [
        'Локальний замір етапів DNS/TCP/TLS/TTFB у `curl` і телеметрія Wi-Fi',
        'Аналіз журналів ZDX/ZSATunnel у пакеті логів ZCC'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `curl -w` виділяє кожну фазу (`dns=12ms`, `tcp=18ms`, `tls=41ms`, `ttfb=145ms`), а CloudPath показує `0%` втрат до регіонального POP.',
      comparisonTable: {
        title: 'Сигнатури вузьких місць ZDX і відповідальна сторона',
        headers: ['Сигнал у ZDX', 'Першопричина', 'Дія з усунення'],
        rows: [
          ['Втрати на Hop 1–2 + слабкий Wi-Fi RSSI', 'Домашній Wi-Fi / перешкоди', 'Рекомендуйте кабель або 5/6 GHz'],
          ['Високий RTT за ZIA POP або `TTFB`', 'Гальмування SaaS-сервера чи пірингу', 'Ескалація власнику SaaS'],
          ['Далекий ZIA POP (Варшава -> Нью-Йорк)', 'Помилковий Geo-DNS або центральний вихід DNS', 'Виправте локальний DNS або Subcloud'],
          ['Високий `TLS` + `TLS fallback` у ZCC', 'Заблоковано `UDP/443` DTLS', 'Відкрийте `UDP/443` на фаєрволі']
        ]
      },
      troubleshooting: [
        { symptom: 'Усі працівники варшавського офісу мають `ZDX Score 32`, тоді як віддалені у Варшаві — `88`', causes: ['Офісні DNS-запити йшли через центральний шлюз у США, змушуючи Geo-DNS відправляти варшавський офіс на американський ZIA POP!'], resolution: ['Порівняйте CloudPath офісу й WFH та переведіть DNS-вихід офісу на локальний регіональний резолвер або Subcloud.'] },
        { symptom: 'VIP скаржиться на звук Teams щодня о 14:00', causes: ['ZDX показує падіння Wi-Fi RSSI до `-82 dBm` і 98% CPU від антивірусного скану за нульових втрат у ZIA/ZPA.'], resolution: ['Надайте графіки Device Health + CloudPath без змін у мережевих політиках.'] }
      ],
      interviewQA: [
        { q: 'Як ZDX розрізняє гальмування **Zscaler POP**, **домашнього Wi-Fi** та **сервера M365**?', a: 'Через кореляцію телеметрії хоста (Wi-Fi RSSI/CPU), по-хопового трасування **CloudPath** (домашній роутер -> ISP -> POP -> SaaS) та таймінгів Web Probe (`TLS` проти `Server Response Time / TTFB`).', difficulty: 'Senior' },
        { q: 'Чому не можна запускати важкі проби ZDX щохвилини на десятки тисяч ноутбуків проти авторизованих URL?', a: 'Це викликає WAF rate-limiting (`HTTP 429`) у SaaS та може спотворити сесійну статистику.', difficulty: 'Senior' },
        { q: 'Чому офіс у Європі може показувати жахливі затримки в ZDX через корпоративний DNS?', a: 'Хмарні проксі та CDN визначають близький POP за IP рекурсивного DNS-резолвера; централізація DNS у США спрямовує європейський офіс через Атлантику.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Відокремлення затримки `TTFB` від мережевих хопів',
        objectives: ['Виміряти DNS/TCP/TLS/TTFB через `curl -w`.', 'Простежити наслідки далекого Geo-DNS POP.'],
        steps: ['Запустіть `curl -w` та `mtr`/`tracert` до тестового SaaS, задокументуйте пороги групових сповіщень (>30% офісу).']
      }
    },
    {
      title: 'Zscaler Digital Experience (ZDX): śledzenie CloudPath per hop, telemetria hosta i izolacja ISP vs proxy',
      designBrief: 'Błyskawicznie rozróżniaj słabe domowe Wi-Fi, straty ISP, narzut proxy ZIA/ZPA i powolny backend SaaS dzięki ZDX Score, CloudPath oraz Web Probes.',
      overview: '**ZDX** zbiera lekkie sondy syntetyczne bezpośrednio z agenta ZCC, łącząc parametry urządzenia (Wi-Fi RSSI, CPU/RAM), szczegółowy **CloudPath** do SaaS oraz czasy `DNS/TCP/TLS/TTFB`. Szybko ucina bezzasadne reklamacje na „wolnego Zscalera”.',
      keyConcepts: [
        { term: 'Trzy warstwy izolacji: Device -> CloudPath -> Web Probe', detail: 'Wskazuje słabe Wi-Fi (`<-78 dBm`), straty na domowym łączu ISP, nieoptymalny POP ZIA albo wolny serwer SaaS (`TTFB`).' },
        { term: 'Ścieżka bezpośrednia (`Direct`) vs tunel (`Z-Tunnel`)', detail: 'Jednoczesne porównanie natychmiast oddziela problem dostawcy Internetu od opóźnienia tunelu lub inspekcji.' },
        { term: 'ZDX Score i Deep Tracing dla VIP', detail: 'Jednominutowe szczegółowe sondowanie i metryki procesów bez przejmowania pulpitu użytkownika.' },
        { term: 'Alerty grupowe SASE', detail: 'Alarmowanie dopiero przy spadku >30% biura zamiast powiadomień o jednym domowym routerze.' }
      ],
      architectureDetails: [
        'Jak podział na `Wait (TTFB)` i czas sieciowy zdejmuje podejrzenia z sieci korporacyjnej.',
        'Warunki wstępne i ostrzeżenie o ryzyku: unikaj minutowych ciężkich sond z tysięcy hostów bez `/healthz` (`HTTP 429`).',
        'Uprawnienia MDM dla odczytu Wi-Fi BSSID/RSSI w macOS i Windows.',
        'Deterministyczny rollback: wyłącz zbyt agresywną sondę w portalu ZDX bez ruszania płaszczyzny danych.'
      ],
      cliTitles: [
        'Lokalny pomiar etapów DNS/TCP/TLS/TTFB w `curl` oraz statusu Wi-Fi',
        'Analiza wpisów ZDX/ZSATunnel w paczce logów ZCC'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `curl -w` rozdziela fazy (`dns=12ms`, `tcp=18ms`, `tls=41ms`, `ttfb=145ms`), a CloudPath wykazuje `0%` strat do regionalnego POP.',
      comparisonTable: {
        title: 'Sygnatury wąskich gardeł ZDX i właściciel problemu',
        headers: ['Sygnał ZDX', 'Prawdopodobna przyczyna', 'Działanie'],
        rows: [
          ['Straty na Hop 1–2 + słabe Wi-Fi RSSI', 'Domowe Wi-Fi / zakłócenia', 'Zalecić kabel lub 5/6 GHz'],
          ['Wysoki RTT za POP lub wysoki `TTFB`', 'Przeciążenie serwera SaaS / peeringu', 'Eskalacja do dostawcy SaaS'],
          ['Odległy POP (Warszawa -> Nowy Jork)', 'Błędny Geo-DNS / centralne wyjście DNS', 'Naprawić lokalny resolver lub Subcloud'],
          ['Wysoki `TLS` + fallback TLS w ZCC', 'Zablokowane `UDP/443` DTLS', 'Otworzyć `UDP/443` na zaporze']
        ]
      },
      troubleshooting: [
        { symptom: 'Wszyscy w warszawskim biurze mają `ZDX Score 32`, a pracujący zdalnie z Warszawy `88`', causes: ['Biuro wysyłało zapytania DNS przez centralę w USA, więc Geo-DNS kierował całe biuro do POP-a w USA!'], resolution: ['Porównaj CloudPath biura i WFH oraz przełącz wyjście DNS biura na lokalny region lub Subcloud.'] },
        { symptom: 'Dyrektor skarży się na zrywanie Teams codziennie o 14:00', causes: ['ZDX wskazuje spadek RSSI Wi-Fi do `-82 dBm` i 98% CPU od skanowania AV przy zerowych stratach na ZIA/ZPA.'], resolution: ['Przedstaw zrzuty Device Health + CloudPath bez zmian w politykach ZIA.'] }
      ],
      interviewQA: [
        { q: 'Jak ZDX odróżnia wolny **Zscaler POP** od **domowego Wi-Fi** czy **opóźnienia bazy M365**?', a: 'Koreluje telemetrię urządzenia (Wi-Fi/CPU), trasę **CloudPath** (router domowy -> ISP -> POP -> SaaS) oraz etapy Web Probe (`TLS` vs `Server Response Time / TTFB`).', difficulty: 'Senior' },
        { q: 'Dlaczego nie wolno kierować minutowych sond ZDX na ciężkie zalogowane URL-e z tysięcy stacji?', a: 'Wywołuje to limity WAF (`HTTP 429`) w SaaS i potrafi zaburzyć statystyki logowań.', difficulty: 'Senior' },
        { q: 'Dlaczego europejskie biuro za centralnym DNS może osiągać słabe wyniki ZDX?', a: 'Systemy Geo-DNS dobierają POP na podstawie źródłowego IP serwera DNS; centralny resolver w USA kieruje ruch biura za ocean.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Oddzielenie opóźnienia `TTFB` od skoków sieciowych',
        objectives: ['Zmierzyć DNS/TCP/TLS/TTFB w `curl -w`.', 'Zidentyfikować skutki odległego Geo-DNS POP.'],
        steps: ['Wykonaj `curl -w` i `mtr`/`tracert` do usługi SaaS oraz ustal progi alertów grupowych (>30% biura).']
      }
    }
  );

  // 5. svc-zscaler-branch-connector-nat-mtu
  regTopic(
    'svc-zscaler-branch-connector-nat-mtu',
    {
      title: 'Підключення філій до Zscaler: GRE vs IKEv2 IPsec, два активні тунелі, `1400/1360` MSS Clamping і Branch Connector',
      designBrief: 'Будуйте двотунельне резервування GRE/IKEv2 до різних ZIA POP, розраховуйте MTU/MSS Clamping проти чорних дір завантаження та розгортайте Zscaler Branch/Cloud Connector.',
      overview: 'Офіси та заводи підключають не-агентний/OT-трафік до ZIA через **GRE** (`~1 Gbps`/тунель, потребує статичного публічного IP!) або **IKEv2 IPsec** (підтримує динамічний IP через FQDN). Без антирекурсивного `/32` маршруту до ZIA VIP і затиску **`ip tcp adjust-mss 1360`** тунелі падають кожні 15 секунд або зависають на великих TLS-пакетах.',
      keyConcepts: [
        { term: 'GRE проти IKEv2 IPsec', detail: '**GRE** має високу швидкість без шифрування, але привʼязаний до статичного зовнішнього IP; **IKEv2 IPsec** шифрує весь L3-трафік і працює на динамічних IP.' },
        { term: 'Точний розрахунок MTU і MSS Clamping (`1400` / `1360`)', detail: 'Ставте `ip mtu 1400` і `ip tcp adjust-mss 1360` на тунелях, бо інтернет часто ріже ICMP Type 3 Code 4 (PMTUD).' },
        { term: 'Два незалежні ZIA Service Edges', detail: 'Термінуйте тунель 1 і тунель 2 у РІЗНИХ географічних ЦОД Zscaler із 5-tuple ECMP або Active/Standby SLA.' },
        { term: 'Zscaler Branch & Cloud Connector', detail: 'Автоматичні віртуальні/апаратні шлюзи з BGP і збереженням внутрішнього джерела (`XFF`/NAT).' }
      ],
      architectureDetails: [
        'Динамічні адреси філій ламають GRE — переходьте на IKEv2 FQDN PSK.',
        'Уникайте per-packet ECMP між двома різними ZIA POP (`TCP` state drop!).',
        'Передумови та попередження про ризик: обовʼязково ставте вищі за пріоритетом **`/32` маршрути до самих GRE/IPsec VIP ZIA** в бік ISP, інакше виникне рекурсивний обвал тунелю!',
        'Детермінований відкат: пілотуйте PBR на окремому тестовому VLAN, а при збоях знімайте `ip policy route-map` без зміни основної таблиці маршрутизації.'
      ],
      cliTitles: [
        'Cisco IOS-XE філіальні GRE-тунелі на два POP із захистом від рекурсії та MSS 1360',
        'Перевірка keepalive GRE, IP SLA та проходження `df-bit 1372`'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): обидва `Tunnel101`/`Tunnel102` у стані `up` з `MTU 1400`, маршрутизація не зациклюється, а `ping ... size 1372 df-bit` проходить без фрагментації.',
      comparisonTable: {
        title: 'Порівняння варіантів підключення філій до ZIA',
        headers: ['Метод', 'Смуга / Особливість', 'Статичний публічний IP', 'Оптимальне застосування'],
        rows: [
          ['GRE Tunnel', 'Висока (~`1 Gbps`/тунель), без шифру', '**Обовʼязково**', 'Штаб-квартири, заводи і стабільні SD-WAN хаби'],
          ['IKEv2 IPsec VPN', 'Середня (`~500M–1 Gbps`), L3-шифр', 'Ні (FQDN PSK)', 'Динамічний LTE/DSL або шифрований plaintext'],
          ['Zscaler Branch Connector', 'Автомасштабована HA пара + BGP', 'Реєстрація пристрою', 'Автоматизовані філії й локальна OT-сегментація']
        ]
      },
      troubleshooting: [
        { symptom: 'GRE-тунель циклічно падає `up -> down` кожні 15 секунд після запуску маршруту `0.0.0.0/0`', causes: ['Рекурсивна маршрутизація: трафік до ZIA endpoint VIP пішов у сам GRE-тунель замість ISP!'], resolution: ['Додайте `/32` статичні маршрути до ZIA VIP безпосередньо через шлюз ISP та виключіть їх із PBR.'] },
        { symptom: 'Малі сайти відкриваються, а великі завантаження/TLS зависають', causes: ['Бракує `ip tcp adjust-mss 1360` на тунелі/вході при заблокованому PMTUD.'], resolution: ['Встановіть `ip mtu 1400` та `ip tcp adjust-mss 1360`.'] }
      ],
      interviewQA: [
        { q: 'Чому спрямування `0.0.0.0/0` у GRE-тунель Zscaler призводить до падіння тунелю кожні 15 секунд?', a: 'Через рекурсію маршруту: без явного `/32` хост-маршруту до ZIA endpoint через фізичний ISP роутер пакує інкапсульований GRE-трафік назад у GRE-тунель.', difficulty: 'Principal' },
        { q: 'Коли філія мусить використовувати **IKEv2 IPsec** замість **GRE** до ZIA?', a: 'На динамічних ISP IP (LTE/DHCP) або за вимоги шифрувати не-TLS трафік на першій милі до POP.', difficulty: 'Senior' },
        { q: 'Навіщо фіксувати `ip tcp adjust-mss 1360` на ZIA GRE/IPsec тунелях, якщо `ping` працює?', a: '64-байтні пінги проходять без PMTUD, а 1500B TCP `DF=1` пакети перевищують MTU тунелю й губляться, коли інтернет ріже ICMP Fragmentation Needed.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Усунення рекурсії GRE і перевірка MSS 1360',
        objectives: ['Усунути `%TUN-5-RECURDOWN` через `/32` маршрут.', 'Підтвердити `df-bit` без фрагментації.'],
        steps: ['Налаштуйте GRE із `/32` до ISP шлюзу, виміряйте максимальний `df-bit` розмір і перевірте переписування SYN MSS 1360.']
      }
    },
    {
      title: 'Ruch oddziałowy do Zscaler: GRE vs IKEv2 IPsec, dwa aktywne tunele, `1400/1360` MSS Clamping i Branch Connector',
      designBrief: 'Projektuj redundantne pary tuneli GRE/IKEv2 do różnych POP-ów ZIA, wyliczaj MTU/MSS Clamping przeciw czarnym dziurom transmisji oraz wdrażaj Zscaler Branch/Cloud Connector.',
      overview: 'Oddziały i zakłady kierują ruch bezagentowy/OT do ZIA przez **GRE** (`~1 Gbps`/tunel, wymaga stałego IP!) lub **IKEv2 IPsec** (obsługuje dynamiczne IP przez FQDN). Bez antyrekurencyjnej trasy `/32` do ZIA VIP oraz **`ip tcp adjust-mss 1360`** tunele padają co 15 sekund albo zamrażają większe pakiety TLS.',
      keyConcepts: [
        { term: 'GRE vs IKEv2 IPsec', detail: '**GRE** oferuje wysoką przepustowość bez szyfrowania, lecz wymaga stałego IP publicznego; **IKEv2 IPsec** szyfruje cały L3 i działa na dynamicznym IP.' },
        { term: 'Dokładny budżet MTU i MSS Clamping (`1400` / `1360`)', detail: 'Ustaw `ip mtu 1400` oraz `ip tcp adjust-mss 1360`, bo routery w Internecie często filtrują ICMP Type 3 Code 4 (PMTUD).' },
        { term: 'Dwa niezależne centra ZIA Service Edge', detail: 'Zestawiaj tunel 1 i tunel 2 do RÓŻNYCH miast/POP-ów Zscaler z per-flow ECMP lub Active/Standby SLA.' },
        { term: 'Zscaler Branch & Cloud Connector', detail: 'Automatyczne urządzenia/VM-ki z BGP oraz przekazywaniem oryginalnego adresu źródłowego.' }
      ],
      architectureDetails: [
        'Dynamiczne adresy oddziałów psują GRE — przejdź na IKEv2 FQDN PSK.',
        'Unikaj per-packet ECMP między dwoma różnymi POP-ami ZIA (dropy stanowe TCP!).',
        'Warunki wstępne i ostrzeżenie o ryzyku: ZAWSZE dodaj trasy `/32` dla samych adresów końcowych GRE/IPsec ZIA wskazujące bezpośrednio bramę ISP, inaczej nastąpi rekurencja tunelu!',
        'Deterministyczny rollback: włączaj PBR na wydzielonym testowym VLAN-ie, a w razie awarii odepnij `ip policy route-map` bez zmiany głównego routingu.'
      ],
      cliTitles: [
        'Konfiguracja oddziałowych tuneli GRE do dwóch POP-ów ZIA z ochroną antyrekurencyjną i MSS 1360',
        'Audyt keepalive GRE, IP SLA i testu `df-bit 1372`'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): oba tunele `Tunnel101`/`Tunnel102` są `up` z `MTU 1400`, brak pętli rekurencyjnej, a `ping ... size 1372 df-bit` przechodzi bez fragmentacji.',
      comparisonTable: {
        title: 'Porównanie metod podłączenia oddziałów do ZIA',
        headers: ['Metoda', 'Przepustowość / Cecha', 'Stały publiczny IP', 'Najlepszy scenariusz'],
        rows: [
          ['Tunel GRE', 'Wysoka (~`1 Gbps`/tunel), brak szyfrowania', '**Wymagany**', 'Centrala, fabryki oraz huby SD-WAN ze stałym IP'],
          ['IKEv2 IPsec VPN', 'Średnia (`~500M–1 Gbps`), szyfrowanie L3', 'Nie (FQDN PSK)', 'Oddziały LTE/DSL z dynamicznym IP lub wymóg szyfrowania plaintextu'],
          ['Zscaler Branch Connector', 'Skalowalna para HA + BGP', 'Rejestracja appliance', 'Zautomatyzowane oddziały i lokalna segmentacja OT']
        ]
      },
      troubleshooting: [
        { symptom: 'Tunel GRE nieustannie faluje `up -> down` co 15 sekund po skierowaniu ruchu `0.0.0.0/0` do ZIA', causes: ['Rekurencyjny routing: pakiety zewnętrzne do ZIA endpoint VIP wpadły w sam tunel GRE zamiast w bramę ISP!'], resolution: ['Dodaj jawne trasy `/32` do ZIA VIP wprost przez ISP i wyklucz je z PBR.'] },
        { symptom: 'Małe strony ładują się szybko, a duże transfery/TLS zawisają', causes: ['Brak `ip tcp adjust-mss 1360` przy zablokowanym ICMP PMTUD na ścieżce.'], resolution: ['Skonfiguruj `ip mtu 1400` i `ip tcp adjust-mss 1360`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego skierowanie trasy `0.0.0.0/0` w tunel GRE Zscaler wywołuje cykl zrywania co 15 sekund?', a: 'Rekurencja tunelu: bez osobnej trasy `/32` do ZIA VIP przez fizyczny interfejs ISP router kieruje kapsułkowane pakiety GRE z powrotem do wnętrza tunelu GRE.', difficulty: 'Principal' },
        { q: 'Kiedy oddział musi wybrać **IKEv2 IPsec** zamiast **GRE** do ZIA?', a: 'Gdy posiada dynamiczny adres IP od operatora (LTE/DSL) lub polityka nakazuje szyfrowanie nieszyfrowanego ruchu na pierwszej mili.', difficulty: 'Senior' },
        { q: 'Po co ustawiać `ip tcp adjust-mss 1360` na tunelach ZIA GRE/IPsec, skoro `ping` działa?', a: '64-bajtowe pingi ignorują PMTUD, podczas gdy segmenty 1500B z flagą `DF=1` przekraczają MTU tunelu i giną bez odpowiedzi ICMP Fragmentation Needed.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Naprawa rekurencji GRE i weryfikacja MSS 1360',
        objectives: ['Usunąć `%TUN-5-RECURDOWN` trasą `/32`.', 'Potwierdzić `df-bit` bez fragmentacji.'],
        steps: ['Skonfiguruj GRE z `/32` do bramy ISP, zmierz maksymalny ładunek `df-bit` i zweryfikuj MSS 1360 w TCP SYN.']
      }
    }
  );

  // 6. svc-zscaler-idp-scim-saml-posture
  regTopic(
    'svc-zscaler-idp-scim-saml-posture',
    {
      title: 'Ідентичність і Device Posture у Zscaler: SAML + SCIM синхронізація Entra ID/Okta та контроль MDM/EDR',
      designBrief: 'Замініть застарілі SAML-групи безперервним SCIM 2.0 провізіонуванням, обходьте ліміт 150 груп Entra ID та вимагайте апаратні MDM Client Certs і активний EDR у ZCC Device Posture.',
      overview: 'SAML-автентифікація перевіряє користувача лише під час логіну й обриває групи при перевищенні **150 груп в Entra ID (`Overage`)**. Поєднання **SAML 2.0 + SCIM 2.0** забезпечує миттєве відкликання звільнених працівників, а **ZCC Device Posture** (MDM-сертифікат + EDR + BitLocker) гарантує, що некеровані ноутбуки не пройдуть у ZPA.',
      keyConcepts: [
        { term: 'SAML (Автентифікація) + SCIM 2.0 (Авторизація)', detail: 'SCIM оновлює групи та блокує звільнених користувачів без очікування перелогіну.' },
        { term: 'Ліміт 150 груп у Entra ID SAML (`Group Overage`)', detail: 'При `> 150` групах Entra прибирає список груп із SAML! Фільтруйте claim до `Zscaler-*` та покладайтеся на SCIM.' },
        { term: 'ZCC Device Posture (`Cert`, `EDR`, `Disk Encryption`)', detail: 'Неекспортований **Machine Cert з Intune/Jamf** найнадійніше підтверджує корпоративний пристрій (на відміну від реєстру).' },
        { term: 'Окремі додатки ZIA і ZPA у Entra ID/Okta', detail: 'Дозволяє виставляти жорсткіший FIDO2 MFA / короткий timeout для ZPA без постійного перелогіну ZIA.' }
      ],
      architectureDetails: [
        'Чому сертифікат пристрою MDM захищає краще за перевірку реєстру чи файлу.',
        'Передумови та попередження про ризик: перед увімкненням `Enforce SCIM` переконайтеся у синхронізації обліків і налаштуйте сповіщення про закінчення терміну дії SCIM Bearer Token.',
        'Узгодження інтервалів повторної автентифікації ZPA для комфортної роботи адмінів.',
        'Детермінований відкат: при збої перевірки версії EDR після оновлення CrowdStrike/Defender тимчасово зніміть проблемну перевірку версії в Posture Profile (< 60с).'
      ],
      cliTitles: [
        'Перевірка сертифіката машини Intune та сервісу EDR на кінцевому вузлі',
        'Чекліст конфігурації SCIM і контролю терміну дії токенів'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): Хост містить валідний неекспортований сертифікат `Corp-Issuing-CA` і запущений `CSFalconService`, логи ZCC підтверджують `PostureProfile = True`.',
      comparisonTable: {
        title: 'Порівняння методів перевірки груп та пристроїв у Zscaler',
        headers: ['Механізм', 'Швидкість оновлення', 'Обробка звільнення', 'Операційний нюанс'],
        rows: [
          ['Лише SAML Claims', 'Повільна (до наступного логіну)', 'Ні (до завершення токена)', 'Ламається при `> 150` групах Entra'],
          ['**SAML + SCIM 2.0**', 'Швидка (~40 хв Entra / push Okta)', '**Так (миттєво блокує доступ)**', 'Потрібен контроль ротації SCIM Bearer Token'],
          ['ZCC **Client Cert Posture**', 'Кожні ~15 хв', 'Через CRL / видалення сертифіката', 'Потребує Intune/Jamf MDM SCEP/PKI'],
          ['ZCC Перевірка процесу/AV', 'Кожні ~15 хв', 'Блокує при зупинці EDR', 'Жорсткі номери версій можуть зламатися після апдейту EDR']
        ]
      },
      troubleshooting: [
        { symptom: 'DevOps-інженер із 180 AD-групами отримує відмову `No Matching Group Policy` у ZPA', causes: ['Entra ID перевищив ліміт 150 груп і приховав групи із SAML-відповіді, а SCIM не був підключений.'], resolution: ['Налаштуйте фільтр груп у SAML на `Zscaler-*` та увімкніть синхронізацію через SCIM 2.0.'] },
        { symptom: 'Масове блокування macOS у ZPA після нічного автооновлення EDR', causes: ['Правило Device Posture перевіряло застарілу конкретну версію/процес EDR.'], resolution: ['Перевірте причину у `Enrolled Devices -> Posture Details` і замініть точну версію на `>= minimum` або MDM Client Cert.'] }
      ],
      interviewQA: [
        { q: 'Чому не можна покладатися лише на SAML-атрибути груп для ZIA/ZPA в корпоративній мережі?', a: 'Групи оновлюються лише при новому логіні, звільнені лишаються з доступом до таймауту, а понад 150 груп в Entra ID спричиняють SAML Overage (порожній список). Вирішує **SCIM 2.0**.', difficulty: 'Principal' },
        { q: 'Чому неекспортований MDM-сертифікат є найстійкішою перевіркою ZCC Device Posture?', a: 'Запис у реєстрі або файл легко підробити на особистому ПК, тоді як неекспортований TPM/MDM-сертифікат криптографічно доводить приналежність корпоративного пристрою.', difficulty: 'Senior' },
        { q: 'Навіщо розводити ZIA та ZPA у два різні Enterprise App в Entra ID / Okta?', a: 'Для незалежних політик Conditional Access: довший інтервал веб-проксі ZIA проти жорсткого щоденного FIDO2 MFA для ZPA.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит SCIM-фільтрів та локальних перевірок Posture',
        objectives: ['Перевірити сертифікат машини й статус EDR через PowerShell.', 'Налаштувати безпечний префікс-фільтр груп SAML/SCIM.'],
        steps: ['Виконайте `Get-ChildItem Cert:\LocalMachine\My` та `Get-Service`, звірте фільтри груп `ZPA-*` у Entra/Okta.']
      }
    },
    {
      title: 'Tożsamość i Device Posture w Zscaler: SAML + SCIM w Entra ID/Okta oraz kontrole MDM/EDR',
      designBrief: 'Zastąp przestarzałe grupy SAML ciągłą synchronizacją SCIM 2.0, omijaj limit 150 grup Entra ID i wymuszaj sprzętowe certyfikaty MDM oraz aktywny EDR w profilach ZCC Device Posture.',
      overview: 'Sama autoryzacja SAML aktualizuje grupy tylko przy logowaniu i ucina listy powyżej **150 grup w Entra ID (`Overage`)**. Połączenie **SAML 2.0 + SCIM 2.0** błyskawicznie odcina zwalnianych pracowników, a **ZCC Device Posture** (certyfikat MDM + EDR + szyfrowanie dysku) chroni ZPA przed prywatnymi komputerami.',
      keyConcepts: [
        { term: 'SAML (Uwierzytelnianie) + SCIM 2.0 (Synchronizacja uprawnień)', detail: 'SCIM aktualizuje członkostwo w grupach i wyłącza konta bez czekania na wygaśnięcie sesji SAML.' },
        { term: 'Pułapka limitu 150 grup w Entra ID SAML (`Group Overage`)', detail: 'Powyżej `150` grup Entra usuwa nazwy grup z SAML! Zawężaj claimy do `Zscaler-*` i polegaj na SCIM.' },
        { term: 'ZCC Device Posture (`Cert`, `EDR`, `Disk Encryption`)', detail: 'Nieeksportowalny **Machine Cert z Intune/Jamf** najpewniej potwierdza urządzenie służbowe (w przeciwieństwie do rejestru).' },
        { term: 'Osobne aplikacje ZIA i ZPA w Entra ID/Okta', detail: 'Umożliwia surowsze FIDO2 MFA / krótszy timeout dla ZPA niż dla zwykłego ruchu webowego ZIA.' }
      ],
      architectureDetails: [
        'Dlaczego certyfikat urządzenia MDM chroni lepiej niż sprawdzanie wpisu w rejestrze czy pliku.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed włączeniem `Enforce SCIM` zweryfikuj pełną zgodność grup oraz ustaw alert wygasania SCIM Bearer Token.',
        'Dobór czasu ważności tokenów ZPA pod komfort pracy administratorów.',
        'Deterministyczny rollback: gdy aktualizacja EDR zepsuje warunek wersji, usuń tymczasowo walidację wersji z Posture Profile (< 60s).'
      ],
      cliTitles: [
        'Sprawdzenie certyfikatu maszyny Intune i usługi EDR na urządzeniu końcowym',
        'Lista kontrolna konfiguracji SCIM oraz rotacji tokenów'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): Host ma ważny nieeksportowalny certyfikat `Corp-Issuing-CA` oraz uruchomione `CSFalconService`, a logi ZCC potwierdzają `PostureProfile = True`.',
      comparisonTable: {
        title: 'Porównanie metod kontroli grup i urządzeń w Zscaler',
        headers: ['Mechanizm', 'Szybkość aktualizacji', 'Obsługa odejść (offboarding)', 'Zastrzeżenie operacyjne'],
        rows: [
          ['Wyłącznie SAML Claims', 'Wolna (do kolejnego logowania)', 'Nie (ważny do wygaśnięcia sesji)', 'Psuje się powyżej `150` grup w Entra'],
          ['**SAML + SCIM 2.0**', 'Szybka (~40 min Entra / push Okta)', '**Tak (natychmiast odcina dostęp)**', 'Wymaga kontroli ważności SCIM Bearer Token'],
          ['ZCC **Client Cert Posture**', 'Co ~15 min', 'Przez CRL / usunięcie certyfikatu', 'Wymaga Intune/Jamf MDM SCEP/PKI'],
          ['ZCC Kontrola procesu/AV', 'Co ~15 min', 'Blokuje po wyłączeniu EDR', 'Sztywna wersja może przestać pasować po aktualizacji EDR']
        ]
      },
      troubleshooting: [
        { symptom: 'Inżynier DevOps ze 180 grupami AD otrzymuje `No Matching Group Policy` w ZPA', causes: ['Entra ID przekroczyło limit 150 grup, usuwając je z SAML przy braku SCIM.'], resolution: ['Przefiltruj claimy SAML do `Zscaler-*` oraz włącz SCIM 2.0.'] },
        { symptom: 'Setki komputerów macOS tracą ZPA po nocnej aktualizacji CrowdStrike/EDR', causes: ['Reguła Device Posture wymuszała sztywny numer wersji lub nazwy procesu starszego agenta.'], resolution: ['Sprawdź powód w `Enrolled Devices -> Posture Details` i złagodź warunek do `>= minimum` lub certyfikatu MDM.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego same atrybuty grup SAML nie wystarczają dla ZIA/ZPA w dużych organizacjach?', a: 'Uprawnienia odświeżają się dopiero przy kolejnym logowaniu, zwolnieni pracownicy zachowują dostęp do wygaśnięcia tokena, a powyżej 150 grup Entra ID wysyła pustą listę (`Overage`). **SCIM 2.0** rozwiązuje oba problemy.', difficulty: 'Principal' },
        { q: 'Dlaczego nieeksportowalny certyfikat MDM to najsilniejsza kontrola ZCC Device Posture?', a: 'Klucz rejestru czy plik da się podrobić na prywatnym laptopie, natomiast sprzętowy certyfikat MDM/TPM kryptograficznie dowodzi własności firmowej.', difficulty: 'Senior' },
        { q: 'Po co rejestrować ZIA i ZPA jako osobne aplikacje w Entra ID / Okta?', a: 'Aby stosować inne reguły Conditional Access — np. luźniejszy czas sesji dla proxy ZIA oraz rygorystyczne FIDO2 MFA dla krytycznego ZPA.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt filtrów SCIM i lokalnych testów Posture',
        objectives: ['Sprawdzić certyfikat maszyny oraz usługę EDR w PowerShell.', 'Ustawić bezpieczny filtr prefiksowy grup SAML/SCIM.'],
        steps: ['Wywołaj `Get-ChildItem Cert:\LocalMachine\My` i `Get-Service`, a następnie zweryfikuj filtr `ZPA-*` w Entra/Okta.']
      }
    }
  );

  // 7. svc-zscaler-tshoot-pac-dns-routing
  regTopic(
    'svc-zscaler-tshoot-pac-dns-routing',
    {
      title: 'Наскрізний траблшутинг Zscaler: порядок обходу PAC/Tunnel, синтетичний DNS ZPA, старі IP-програми та DoH',
      designBrief: 'Системно розвʼязуйте клієнтські інциденти ZIA/ZPA: відділяйте перехоплення DNS у ZPA (100.64.x.x) від DNS-over-HTTPS (DoH) браузерів, налаштовуйте IP-сегменти для застарілих додатків та виправляйте петлі Split-DNS.',
      overview: 'Більшість тікетів Zscaler виникають на ноутбуці: **Browser DNS-over-HTTPS (`DoH`)** обходить локальний DNS-перехоплювач ZCC й ламає ZPA (`NXDOMAIN` у Chrome при робочому `nslookup`!), а старі програми зі жорстко вшитими IP потребують **IP CIDR App Segments** замість FQDN.',
      keyConcepts: [
        { term: 'Як ZPA перехоплює DNS (`100.64.x.x`) проти Split-DNS', detail: 'ZCC перехоплює запит до внутрішнього FQDN на рівні ОС і повертає `100.64.x.x`, тоді як реальний DNS-резолв виконує **ZPA App Connector** всередині ЦОД!' },
        { term: 'Застарілі програми зі жорстким IP (`10.50.20.10`)', detail: 'Такі програми не шлють DNS-запит — додавайте їх явним `/32` IP App Segment у режимі Z-Tunnel 2.0.' },
        { term: 'Загроза браузерного DoH (`DNS-over-HTTPS`) для ZPA!', detail: 'Шифрований DoH браузера Chrome/Edge прямо на `1.1.1.1`/`8.8.8.8` сліпить ZPA-перехоплювач! Вимикайте DoH через GPO/MDM та блокуйте домени канарок (`use-application-dns.net`).' },
        { term: 'Гонки метрик та IPv6 `AAAA` Happy Eyeballs', detail: 'Публічний запис `AAAA` для подвійного стека виводить браузер напряму через IPv6 в обхід IPv4 ZPA.' }
      ],
      architectureDetails: [
        'Чому ZPA вимагає вимкнення DoH на корпоративних браузерах.',
        'Різниця між виключеннями доменів у App Profile PAC і Forwarding Profile Bypass.',
        'Передумови та попередження про ризик: ніколи не створюйте широких IP-сегментів `10.0.0.0/8` у ZPA — це перехопить локальні шлюзи й принтери офісу без Trusted Network Bypass!',
        'Детермінований відкат: тестуйте зміни App Segments на вузькій Pilot-групі та тримайте під рукою послідовність `nslookup` + `route print 100.64*`.'
      ],
      cliTitles: [
        '5-крокова послідовність діагностики клієнта ZIA/ZPA на Windows/macOS',
        'Перевірка вихідного POP і присутності ZIA через `ip.zscaler.com`'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `nslookup` дає `100.64.0.18` (синтетичний IP ZPA), `Get-NetRoute` привʼязує `100.64.0.0/16` до ZCC, записів IPv6 `AAAA` витоку немає, а `ip.zscaler.com` підтверджує проходження через ZIA.',
      comparisonTable: {
        title: 'Сигнатури клієнтських збоїв Zscaler і точний рівень',
        headers: ['Спостережуваний симптом', 'Збійний рівень', 'Діагностичний доказ', 'Рішення'],
        rows: [
          ['`NXDOMAIN` лише в Chrome (але `nslookup` бачить `100.64.x.x`)', 'Браузерний **DoH** обійшов ZCC DNS', '`chrome://net-internals` показує DoH', 'Вимкнути DoH через MDM/GPO (`DnsOverHttpsMode=off`)'],
          ['Стара програма з IP `10.50.20.10` не працює', 'FQDN-сегмент не бачить прямий IP', 'Немає DNS-запиту', 'Додати IP-сегмент `10.50.20.10/32` під Tunnel 2.0'],
          ['Працює вдома, падає у готелі', 'Captive portal / блок `UDP/443`', '`ZSATunnel.log` показує помилку DTLS', 'Завершити captive portal; перевірити TLS 443 fallback'],
          ['Внутрішній сайт дає зовнішню IPv6-помилку', 'Публічний `AAAA` в обхід IPv4 ZPA', '`Resolve-DnsName -Type AAAA` дає публічний IPv6', 'Увімкнути IPv6 ZPA або прибрати зовнішній `AAAA`']
        ]
      },
      troubleshooting: [
        { symptom: 'PowerShell `Invoke-WebRequest` працює через ZPA, а Chrome повертає `DNS_PROBE_FINISHED_NXDOMAIN`', causes: ['Chrome використовує **DoH (`Secure DNS`)** на `8.8.8.8`/`1.1.1.1`, обходячи перехоплювач UDP/53 ZCC.'], resolution: ['Вимкніть DoH політикою Chrome/Edge та налаштуйте блокування DoH у ZIA Cloud Firewall.'] },
        { symptom: 'У кампусі зник доступ до локальних контролерів `10.80.x.x` після додавання ZPA-сегмента `10.0.0.0/8`', causes: ['Широкий IP-сегмент перехоплював увесь `10.0.0.0/8` прямо в кампусі.'], resolution: ['Замініть `10.0.0.0/8` на точні `/32` або FQDN сегменти та налаштуйте Trusted Network Bypass.'] }
      ],
      interviewQA: [
        { q: 'Чому **Browser DoH (`DNS-over-HTTPS`)** ламає **ZPA** при працюючому `nslookup` на тому ж компʼютері?', a: 'ZPA перехоплює звичайні ОС DNS-запити (`UDP/53`) для видачі `100.64.x.x`; DoH ховає запити браузера в зашифрованому HTTPS-потоці до зовнішніх серверів, отримуючи `NXDOMAIN` для внутрішніх імен.', difficulty: 'Principal' },
        { q: 'Як ZPA підтримує стару програму з жорстко прописаним IP `10.50.20.10:1521` без DNS?', a: 'Через Z-Tunnel 2.0 та явний **IP-based App Segment (`10.50.20.10/32`)**, який перехоплює TCP SYN на рівні драйвера пакетів ОС.', difficulty: 'Senior' },
        { q: 'Де насправді відбувається DNS-резолв `erp.corp.example -> 10.20.30.15` у сесії ZPA?', a: 'Всередині **ZPA App Connector** у корпоративному ЦОД! Ноутбук клієнта знає лише тимчасовий синтетичний `100.64.x.x`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення збою DoH і перевірка маршруту `100.64.x.x`',
        objectives: ['Спостерігати розбіжність Chrome (`NXDOMAIN`) і `nslookup` (`100.64.x.x`).', 'Перевірити метрики `Get-NetRoute`.'],
        steps: ['Увімкніть DoH на тестовому браузері, зафіксуйте `NXDOMAIN` на ZPA-імені при живому `nslookup`.', 'Вимкніть DoH і підтвердьте миттєве встановлення сесії ZPA.']
      }
    },
    {
      title: 'Kompleksowa diagnostyka Zscaler: kolejność Bypass PAC/Tunnel, syntetyczny DNS ZPA, aplikacje IP i DoH',
      designBrief: 'Rozwiązuj usterki po stronie klienta ZIA/ZPA: oddzielaj przechwytywanie DNS w ZPA (100.64.x.x) od DNS-over-HTTPS (DoH) przeglądarek, obsługuj stare aplikacje po IP i usuwaj pętle Split-DNS.',
      overview: 'Większość zgłoszeń Zscaler powstaje na hoście: **Browser DNS-over-HTTPS (`DoH`)** omija lokalny DNS proxy ZCC i psuje ZPA (`NXDOMAIN` w Chrome przy działającym `nslookup`!), a stare aplikacje z wpisanym na sztywno IP wymagają **IP CIDR App Segments** zamiast FQDN.',
      keyConcepts: [
        { term: 'Jak ZPA przechwytuje DNS (`100.64.x.x`) vs Split-DNS', detail: 'ZCC przechwytuje zapytania o wewnętrzne FQDN w systemie i zwraca `100.64.x.x`, natomiast prawdziwy DNS rozwiązuje **ZPA App Connector** w DC!' },
        { term: 'Stare aplikacje z wpisanym IP (`10.50.20.10`)', detail: 'Takie aplikacje pomijają DNS — dodaj jawny segment `/32` w trybie Z-Tunnel 2.0.' },
        { term: 'Pułapka przeglądarkowego DoH (`DNS-over-HTTPS`) dla ZPA!', detail: 'Szyfrowany DoH w Chrome/Edge do `1.1.1.1`/`8.8.8.8` omija ZCC! Wyłącz DoH przez GPO/MDM i blokuj domeny sygnalizacyjne (`use-application-dns.net`).' },
        { term: 'Wyścig metryk i IPv6 `AAAA` Happy Eyeballs', detail: 'Publiczny rekord `AAAA` dla usługi dual-stack kieruje przeglądarkę przez IPv6 z pominięciem ZPA IPv4.' }
      ],
      architectureDetails: [
        'Dlaczego ZPA wymaga wyłączenia DoH w przeglądarkach firmowych.',
        'Różnica między wykluczeniem domen w App Profile PAC a Forwarding Profile Bypass.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie twórz szerokich segmentów `10.0.0.0/8` w ZPA — przechwyci to lokalne bramy i drukarki bez Trusted Network Bypass!',
        'Deterministyczny rollback: testuj zmiany App Segments na grupie pilotażowej i weryfikuj przez `nslookup` + `route print 100.64*`.'
      ],
      cliTitles: [
        '5-krokowa procedura diagnostyczna klienta ZIA/ZPA w Windows/macOS',
        'Weryfikacja punktu wyjścia ZIA przez `ip.zscaler.com`'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `nslookup` zwraca `100.64.0.18` (syntetyczny IP ZPA), `Get-NetRoute` wiąże `100.64.0.0/16` z ZCC, brak wycieku IPv6 `AAAA`, a `ip.zscaler.com` potwierdza ruch przez ZIA.',
      comparisonTable: {
        title: 'Sygnatury awarii klienckich Zscaler i dokładna warstwa',
        headers: ['Obserwacja', 'Zawodząca warstwa', 'Dowód diagnostyczny', 'Naprawa'],
        rows: [
          ['`NXDOMAIN` tylko w Chrome (przy działającym `nslookup`)', '**DoH** przeglądarki ominął DNS ZCC', '`chrome://net-internals` pokazuje DoH', 'Wyłącz DoH przez MDM/GPO (`DnsOverHttpsMode=off`)'],
          ['Aplikacja z IP `10.50.20.10` nie łączy się', 'Segment FQDN nie widzi czystego IP', 'Brak zapytania DNS', 'Dodaj IP-segment `10.50.20.10/32` pod Tunnel 2.0'],
          ['Działa w domu, nie działa w hotelu', 'Captive portal / blokada `UDP/443`', '`ZSATunnel.log` zgłasza błąd DTLS', 'Przejdź captive portal; zapewnij TLS 443 fallback'],
          ['Wewnętrzny portal zwraca publiczny błąd IPv6', 'Publiczny `AAAA` omija ZPA IPv4', '`Resolve-DnsName -Type AAAA` daje publiczne IP', 'Włącz ZPA IPv6 lub usuń zbędny rekord `AAAA`']
        ]
      },
      troubleshooting: [
        { symptom: 'PowerShell `Invoke-WebRequest` działa przez ZPA, ale Chrome zwraca `DNS_PROBE_FINISHED_NXDOMAIN`', causes: ['Chrome ma aktywny **DoH (`Secure DNS`)** do `8.8.8.8`/`1.1.1.1`, omijając lokalny interceptor UDP/53 ZCC.'], resolution: ['Wyłącz DoH przez GPO Chrome/Edge i zablokuj publiczny DoH w ZIA Cloud Firewall.'] },
        { symptom: 'W kampusie zniknął dostęp do lokalnych sterowników `10.80.x.x` po dodaniu segmentu `10.0.0.0/8`', causes: ['Szeroki zakres IP przechwytywał cały ruch `10.0.0.0/8` nawet w biurze.'], resolution: ['Zastąp `10.0.0.0/8` ścisłymi `/32` lub FQDN oraz skonfiguruj Trusted Network Bypass.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego **Browser DoH (`DNS-over-HTTPS`)** psuje **ZPA**, gdy `nslookup` działa bez zarzutu?', a: 'ZPA przechwytuje systemowy ruch DNS (`UDP/53`), zwracając `100.64.x.x`; DoH ukrywa zapytania przeglądarki w szyfrowanym HTTPS, więc otrzymuje ona `NXDOMAIN` z publicznego DNS.', difficulty: 'Principal' },
        { q: 'Jak ZPA obsługuje starszą aplikację łączącą się bezpośrednio po IP `10.50.20.10:1521`?', a: 'Poprzez Z-Tunnel 2.0 i jawny **IP-based App Segment (`10.50.20.10/32`)**, przechwytujący TCP SYN bezpośrednio w sterowniku pakietów.', difficulty: 'Senior' },
        { q: 'Gdzie faktycznie zachodzi rozwiązywanie DNS `erp.corp.example -> 10.20.30.15` w połączeniu ZPA?', a: 'Na **ZPA App Connectorze** wewnątrz firmowego centrum danych! Laptop otrzymuje wyłącznie tymczasowy syntetyczny adres `100.64.x.x`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie błędu DoH i sprawdzenie trasy `100.64.x.x`',
        objectives: ['Zaobserwować rozbieżność Chrome (`NXDOMAIN`) vs `nslookup` (`100.64.x.x`).', 'Sprawdzić metryki `Get-NetRoute`.'],
        steps: ['Włącz DoH w testowej przeglądarce, zobacz `NXDOMAIN` przy żywym `nslookup`.', 'Wyłącz DoH i potwierdź natychmiastowe zestawienie sesji ZPA.']
      }
    }
  );

  // 8. svc-sse-zscaler-vs-netskope-prisma-cf
  regTopic(
    'svc-sse-zscaler-vs-netskope-prisma-cf',
    {
      title: 'Міжвендорне порівняння SSE / SASE: Zscaler vs Netskope vs Palo Alto Prisma Access vs Cloudflare One',
      designBrief: 'Обʼєктивно оцінюйте Zscaler (ZIA/ZPA), Netskope (NewEdge), Palo Alto Prisma Access та Cloudflare One за архітектурою POP, глибиною CASB/DLP, узгодженістю з PAN-OS SP3 і Magic WAN.',
      overview: 'Кожен лідер ринку SSE має унікальну архітектурну перевагу: **Zscaler** — зрілі хмарні проксі ZIA/ZPA та ZDX; **Netskope** — приватна мережа **NewEdge** і найглибше декодування **CASB/DLP**; **Prisma Access** — повноцінний **PAN-OS SP3** із єдиною політикою Panorama/SCM; **Cloudflare One** — глобальний **Anycast** (WAF+CDN+ZTNA+Magic WAN).',
      keyConcepts: [
        { term: 'Zscaler: спеціалізований хмарний проксі й ZTNA', detail: 'Сильні сторони — масштаб ZIA/ZPA/ZDX; нюанс — окрема модель політик від локальних NGFW.' },
        { term: 'Netskope: `NewEdge` і глибокий Inline/API CASB + DLP', detail: 'Розрізняє корпоративний і приватний тенант Google/Microsoft за JSON API-запитами.' },
        { term: 'Palo Alto Prisma Access: єдиний PAN-OS SP3', detail: 'Та сама семантика App-ID/User-ID/Panorama, що й на фізичних ПА-екранах у ЦОД.' },
        { term: 'Cloudflare One: глобальний Anycast + Magic WAN + WARP', detail: 'Кожен сервер у 300+ містах одночасно виконує SWG, WAF, `cloudflared` і Anycast Magic WAN із Terraform-first API.' }
      ],
      architectureDetails: [
        'Вплив наявного периметра NGFW на ROI міграції в SASE.',
        'Впровадження Tenant Restriction (`Restrict-Access-To-Tenants`, `X-GoogApps-Allowed-Domains`) для блокування витоку в особисті SaaS.',
        'Передумови та попередження про ризик: НІКОЛИ не запускайте два клієнти SASE з kernel WFP/TUN драйверами одночасно (`ZCC + Netskope` або `WARP + GlobalProtect`) на одному хості!',
        'Детермінований відкат: тримайте старий VPN в режимі очікування і мігруйте пілотні кільця по черзі з повним видаленням попереднього агента.'
      ],
      cliTitles: [
        'POC-проби затримок Anycast/POP та перевірка відсутності конфліктних TUN-драйверів',
        'Чекліст перевірки заголовків Tenant Restriction'
      ],
      expected: 'Simulated evidence (Приклад POC): `Get-NetAdapter` містить суворо ОДИН SASE TUN-інтерфейс, локальний POP RTT `< 25ms`, а особисті SaaS-акаунти блокуються при активних корпоративних.',
      comparisonTable: {
        title: 'Порівняння архітектур Enterprise SSE / SASE (2026–2027)',
        headers: ['Критерій', 'Zscaler (ZIA/ZPA)', 'Netskope One', 'Palo Alto Prisma Access', 'Cloudflare One'],
        rows: [
          ['Хмарна архітектура', 'Мультитенантні проксі POP', 'Приватні POP **NewEdge**', 'Виділені **PAN-OS SP3** ноди', 'Глобальний **Anycast** (усі сервіси скрізь)'],
          ['Площина керування', 'Хмарні портали ZIA/ZPA/ZDX', 'Netskope UI + API', '**Panorama** або **Strata Cloud Manager**', 'Zero Trust + **Terraform** native'],
          ['Головна перевага', 'Масштаб, ZTNA ZPA, ZDX', 'Глибокий **CASB** і **DLP**', 'Єдність **App-ID** із локальним NGFW', 'Anycast, **Magic WAN**, CDN+WAF+ZTNA'],
          ['Підключення філій', 'GRE / IKEv2 / Branch Connector', 'IPsec / GRE / SD-WAN', 'IPsec / Prisma SD-WAN', '**Magic WAN** Anycast GRE/IPsec'],
          ['ZTNA-конектор', '`ZPA App Connector` (`443` out)', '`Netskope Publisher` (`443` out)', 'Service Connection + Connector', '`cloudflared` / `WARP Connector`']
        ]
      },
      troubleshooting: [
        { symptom: 'Ноутбуки падають у BSOD або повністю втрачають мережу під час міграції SASE-агентів', causes: ['Два драйвери перехоплення пакетів WFP/TUN (`ZCC + Netskope` тощо) запущено одночасно.'], resolution: ['Деінсталюйте Агент А -> перезавантажте ПК -> встановіть Агент Б.'] },
        { symptom: 'Особистий Gmail / OneDrive пропускає файли попри увімкнений CASB', causes: ['Відсутня SSL-інспекція на логіні або не додано заголовки Tenant Restriction.'], resolution: ['Увімкніть SSL-інспекцію SaaS-логіну та правила Tenant Restriction.'] }
      ],
      interviewQA: [
        { q: 'Коли архітектору краще обрати **Prisma Access**, **Netskope** чи **Cloudflare One**?', a: 'Prisma Access — при глибокій стандартизації на PAN-OS/Panorama; Netskope — коли пріоритет #1 це детальний Inline CASB і DLP; Cloudflare One — для Anycast-швидкості, обʼєднання CDN/WAF+ZTNA, Magic WAN і Terraform.', difficulty: 'Architect' },
        { q: 'Як Zscaler/Netskope технічно блокують завантаження в особистий OneDrive, лишаючи корпоративний OneDrive відкритим?', a: 'Через інʼєкцію HTTP-заголовків `Restrict-Access-To-Tenants` / `X-GoogApps-Allowed-Domains` усередині розшифрованого TLS-потоку та аналіз JSON API.', difficulty: 'Senior' },
        { q: 'Чому не можна паралельно тримати два SASE-клієнти на одному ноутбуці під час POC?', a: 'Конкуренція на рівні ядерних WFP/TUN-драйверів і локальних DNS-хуків спричиняє петлі пакетів і збій мережевого стека.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка чистоти драйверів і вимір затримок Anycast POP',
        objectives: ['Перевірити єдиний SASE-драйвер перед міграцією.', 'Виміряти таймінги Anycast POP через `curl`.'],
        steps: ['Виконайте `Get-NetAdapter` для аудиту TUN-адаптерів та `curl -w` до тестових POP.']
      }
    },
    {
      title: 'Międzywendorowe porównanie SSE / SASE: Zscaler vs Netskope vs Palo Alto Prisma Access vs Cloudflare One',
      designBrief: 'Oceniaj obiektywnie Zscaler (ZIA/ZPA), Netskope (NewEdge), Palo Alto Prisma Access oraz Cloudflare One pod kątem własności POP, głębi CASB/DLP, spójności z PAN-OS SP3 i Magic WAN.',
      overview: 'Każdy lider rynku SSE ma odmienną bazę architektoniczną: **Zscaler** — dojrzałe proxy ZIA/ZPA i ZDX; **Netskope** — własna sieć **NewEdge** i głębokie dekodowanie **CASB/DLP**; **Prisma Access** — pełny **PAN-OS SP3** zarządzany przez Panorama/SCM; **Cloudflare One** — globalny **Anycast** (WAF+CDN+ZTNA+Magic WAN).',
      keyConcepts: [
        { term: 'Zscaler: wyspecjalizowane proxy chmurowe i ZTNA', detail: 'Mocne strony: skala ZIA/ZPA/ZDX; różnica: osobny model polityk niż w lokalnych NGFW.' },
        { term: 'Netskope: `NewEdge` oraz głęboki Inline/API CASB + DLP', detail: 'Rozróżnia firmowy od prywatnego tenanta Google/Microsoft bezpośrednio na poziomie JSON API.' },
        { term: 'Palo Alto Prisma Access: jednolity PAN-OS SP3', detail: 'Identyczny App-ID/User-ID/Panorama jak w sprzętowych firewallach PA w centrum danych.' },
        { term: 'Cloudflare One: globalny Anycast + Magic WAN + WARP', detail: 'Każdy serwer w 300+ miastach realizuje jednocześnie SWG, WAF, `cloudflared` i Anycast Magic WAN z natywnym Terraformem.' }
      ],
      architectureDetails: [
        'Wpływ obecnej floty NGFW na opłacalność migracji do SASE.',
        'Wdrożenie Tenant Restriction (`Restrict-Access-To-Tenants`, `X-GoogApps-Allowed-Domains`) przeciwko prywatnym kontom SaaS.',
        'Warunki wstępne i ostrzeżenie o ryzyku: NIGDY nie uruchamiaj dwóch klientów SASE ze sterownikami WFP/TUN naraz (`ZCC + Netskope` lub `WARP + GlobalProtect`) na tym samym komputerze!',
        'Deterministyczny rollback: utrzymuj stary VPN w rezerwie i migruj fale pilotażowe z pełną deinstalacją poprzedniego agenta.'
      ],
      cliTitles: [
        'Sondy POC opóźnień Anycast/POP oraz kontrola kolizji sterowników TUN',
        'Lista kontrolna nagłówków Tenant Restriction'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `Get-NetAdapter` wykazuje dokładnie JEDEN sterownik SASE TUN, opóźnienie POP `< 25ms`, a prywatne logowanie SaaS zostaje zablokowane przy działającym koncie firmowym.',
      comparisonTable: {
        title: 'Porównanie architektur Enterprise SSE / SASE (2026–2027)',
        headers: ['Wymiar', 'Zscaler (ZIA/ZPA)', 'Netskope One', 'Palo Alto Prisma Access', 'Cloudflare One'],
        rows: [
          ['Architektura chmury', 'Wielodostępne POP proxy', 'Prywatne POP **NewEdge**', 'Dedykowane węzły **PAN-OS SP3**', 'Globalny **Anycast** (wszystkie usługi wszędzie)'],
          ['Płaszczyzna zarządzania', 'Portale chmurowe ZIA/ZPA/ZDX', 'Netskope UI + API', '**Panorama** lub **Strata Cloud Manager**', 'Zero Trust + natywny **Terraform**'],
          ['Główny wyróżnik', 'Skala, ZTNA ZPA, ZDX', 'Głęboki **CASB** i **DLP**', 'Spójny **App-ID** z NGFW w DC', 'Anycast, **Magic WAN**, CDN+WAF+ZTNA'],
          ['Podłączenie oddziałów', 'GRE / IKEv2 / Branch Connector', 'IPsec / GRE / SD-WAN', 'IPsec / Prisma SD-WAN', '**Magic WAN** Anycast GRE/IPsec'],
          ['Konektor ZTNA', '`ZPA App Connector` (`443` out)', '`Netskope Publisher` (`443` out)', 'Service Connection + Connector', '`cloudflared` / `WARP Connector`']
        ]
      },
      troubleshooting: [
        { symptom: 'Laptopy dostają BSOD lub tracą całą sieć podczas migracji agenta SASE', causes: ['Dwa sterowniki przechwytujące WFP/TUN (`ZCC + Netskope` itp.) działały równocześnie.'], resolution: ['Odinstaluj Agent A -> zrestartuj hosta -> zainstaluj Agent B.'] },
        { symptom: 'Prywatny Gmail / OneDrive nadal przepuszcza pliki mimo aktywnego CASB', causes: ['Wyłączono inspekcję SSL na logowaniu lub pominięto nagłówki Tenant Restriction.'], resolution: ['Włącz inspekcję SSL dla logowań SaaS oraz reguły Tenant Restriction.'] }
      ],
      interviewQA: [
        { q: 'Kiedy architekt powinien wybrać **Prisma Access**, **Netskope**, a kiedy **Cloudflare One**?', a: 'Prisma Access — przy silnej standaryzacji na PAN-OS/Panorama; Netskope — gdy priorytetem #1 jest granularny Inline CASB i DLP; Cloudflare One — dla niskiego opóźnienia Anycast, fuzji CDN/WAF+ZTNA, Magic WAN i Terraforma.', difficulty: 'Architect' },
        { q: 'Jak Zscaler/Netskope blokują wgrywanie plików na prywatny OneDrive przy zachowaniu firmowego?', a: 'Wstrzykują nagłówki HTTP `Restrict-Access-To-Tenants` / `X-GoogApps-Allowed-Domains` do odszyfrowanego TLS oraz dekodują ID tenantów w API JSON.', difficulty: 'Senior' },
        { q: 'Dlaczego nie wolno utrzymywać dwóch agentów SASE jednocześnie podczas pilotażu POC?', a: 'Konflikty w sterownikach jądra WFP/TUN i lokalnych hookach DNS powodują pętle pakietów i awarię stosu sieciowego.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Kontrola czystości sterowników i pomiar opóźnień Anycast POP',
        objectives: ['Zweryfikować pojedynczy sterownik SASE przed migracją.', 'Zmierzyć czasy Anycast POP przez `curl`.'],
        steps: ['Wywołaj `Get-NetAdapter` dla audytu kart TUN oraz `curl -w` do testowych POP-ów.']
      }
    }
  );

  // 9. svc-infoblox-grid-architecture-ha
  regTopic(
    'svc-infoblox-grid-architecture-ha',
    {
      title: 'Архітектура Infoblox NIOS Grid: Grid Master / GMC, HA (`VRID`), реплікація БД і DR-промоут',
      designBrief: 'Будуйте відмовостійкий Infoblox Grid із HA-парами Grid Master (VRRP/VRID), віддаленим Grid Master Candidate (GMC), контролем черги реплікації та безпечним DR-перемиканням.',
      overview: 'У **Infoblox NIOS** єдине джерело запису — **Grid Master (GM)** (або HA-пара з плаваючим VIP через VRRP `VRID`), що реплікує базу на всі Member-вузли через шифровані тунелі (`UDP 1194`/`TCP 2114`). При втраті GM локальні члени продовжують віддавати DNS/DHCP, доки не знадобляться запис чи DR-промоут **GMC (`set promote_master`)**.',
      keyConcepts: [
        { term: 'Grid Master (GM) проти Grid Master Candidate (GMC)', detail: 'GM тримає єдиний RW-конфіг (`WAPI`/GUI); GMC у резервному ЦОД зберігає актуальну копію для ручного `set promote_master` при катастрофі.' },
        { term: 'HA-пара (`Active`/`Passive`, `VIP`, `LAN1`/`HA`, `VRID`)', detail: 'Використовує VRRP (`VRID`); дві різні HA-пари в одному VLAN НЕ можуть ділити один `VRID`!' },
        { term: 'Автономне виживання членів при падінні GM', detail: 'Члени продовжують відповідати на DNS і DHCP автономно, проте нові правки WAPI/IPAM зупиняються.' },
        { term: 'Черги реплікації БД (`show db_replication`) та MTU', detail: 'Фрагментація чи втрати в Grid-тунелі породжують `Replication Queue Warning`.' }
      ],
      architectureDetails: [
        'Колізія однакових `VRID` на одному VLAN між різними парами NIOS HA.',
        'Передумови та попередження про ризик: НІКОЛИ не запускайте `set promote_master` на GMC, поки старий GM ще досяжний у мережі — інакше виникне Split-Brain із двома Grid Masters!',
        'Регулярні шифровані бекапи `database.bak` на зовнішнє сховище.',
        'Детермінований відкат: використовуйте стадії Test/Upgrade (`upload -> distribute -> test -> upgrade`) і завжди знімайте `.bak` до змін.'
      ],
      cliTitles: [
        'Перевірка стану NIOS Grid, HA `VRID`, реплікації та часу NTP',
        'Аварійний промоут GMC і ручний HA Failover (довідка)'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `show status` показує `Active`/`Passive` із плаваючим VIP, `show db_replication` — `Synchronized` (`0` черги), а NTP синхронізовано скрізь.',
      comparisonTable: {
        title: 'Механізми HA та DR в Infoblox NIOS Grid',
        headers: ['Механізм', 'Область захисту', 'Автоматика чи вручну', 'Головний нюанс'],
        rows: [
          ['HA Virtual Node (`VRID`)', 'Апаратна відмова вузла', '**Автоматично** (VRRP)', 'Унікальний `VRID` на кожну пару у VLAN'],
          ['Grid Master Candidate (`GMC`)', 'Втрата основного ЦОД', '**Вручну** (`set promote_master`)', 'Первинний GM мусить бути ізольований/вимкнений'],
          ['Автономність членів', 'Розрив WAN до GM', '**Автоматично** (DNS/DHCP працює)', 'Режим читання; WAPI-запис на паузі']
        ]
      },
      troubleshooting: [
        { symptom: 'Філіальний DNS-член застряг у `Replication Queue Warning`', causes: ['VPN обрізав MTU Grid-тунелю (`UDP 1194`/`TCP 2114`) або розійшовся NTP.'], resolution: ['Перевірте `show db_replication`, `show ntp` і прохідність MTU до GM VIP.'] },
        { symptom: 'Дві пари Infoblox HA в одному DC VLAN хаотично міняються `Active/Passive`', causes: ['Обидві HA-пари мали однаковий VRRP **`VRID`** в одному L2-сегменті!'], resolution: ['Призначте унікальні `VRID` кожній HA-парі.'] }
      ],
      interviewQA: [
        { q: 'Що станеться з корпоративним DNS і DHCP, якщо **Infoblox Grid Master** повністю зникне на 4 години?', a: 'Члени Grid продовжать обслуговувати DNS-запити і видачу DHCP із локальної копії БД; на паузу встануть лише централізовані правки через GUI/WAPI до повернення GM або промоуту GMC.', difficulty: 'Senior' },
        { q: 'Чому промоут **Grid Master Candidate (`GMC`)** завжди виконується вручну, а не автоматично через WAN?', a: 'Тимчасовий обрив WAN створив би два конкуруючі Grid Masters (`Split-Brain`) із розбіжними IPAM-базами; ручний контроль гарантує ізоляцію мертвого GM.', difficulty: 'Principal' },
        { q: 'Чому збіг `VRID` у двох пар Infoblox HA на одному VLAN спричиняє флапи?', a: 'Infoblox HA веде вибори через VRRP поверх `LAN1` — однаковий `VRID` призводить до перехоплення VRRP-пакетів між парами.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит реплікації Grid та унікальності VRID',
        objectives: ['Перевірити `show status` і `show db_replication`.', 'Скласти чекліст DR-промоуту GMC.'],
        steps: ['Зніміть стан реплікації та NTP на GM, GMC і Member; переконайтеся в різних `VRID` на одному VLAN.']
      }
    },
    {
      title: 'Architektura Infoblox NIOS Grid: Grid Master / GMC, HA (`VRID`), replikacja DB i awaryjny awans DR',
      designBrief: 'Projektuj odporny Infoblox Grid z parami HA Grid Master (VRRP/VRID), zdalnym Grid Master Candidate (GMC), kontrolą kolejki replikacji i bezpieczną procedurą awansu DR.',
      overview: 'W **Infoblox NIOS** jedynym miejscem zapisu jest **Grid Master (GM)** (lub para HA z pływającym VIP VRRP `VRID`), replikujący bazę do członków szyfrowanym tunelem (`UDP 1194`/`TCP 2114`). Po utracie GM lokalni członkowie nadal serwują DNS/DHCP autonomicznie do czasu powrotu GM lub ręcznego awansu **GMC (`set promote_master`)**.',
      keyConcepts: [
        { term: 'Grid Master (GM) vs Grid Master Candidate (GMC)', detail: 'GM utrzymuje jedyną bazę RW (`WAPI`/GUI); GMC w zapasowym DC przechowuje aktualną kopię pod ręczne `set promote_master` przy katastrofie.' },
        { term: 'Para HA (`Active`/`Passive`, `VIP`, `LAN1`/`HA`, `VRID`)', detail: 'Oparta o VRRP (`VRID`); dwie osobne pary HA w jednym VLAN-ie NIE mogą współdzielić tego samego `VRID`!' },
        { term: 'Autonomiczna przeżywalność członków przy awarii GM', detail: 'Członkowie odpowiadają na DNS i DHCP lokalnie, wstrzymując jedynie zapisy WAPI/IPAM.' },
        { term: 'Kolejki replikacji DB (`show db_replication`) i MTU', detail: 'Fragmentacja lub straty w tunelu Grid powodują alarm `Replication Queue Warning`.' }
      ],
      architectureDetails: [
        'Kolizja identycznych `VRID` w jednym VLAN-ie między osobnymi parami NIOS HA.',
        'Warunki wstępne i ostrzeżenie o ryzyku: NIGDY nie uruchamiaj `set promote_master` na GMC, gdy stary GM jest wciąż osiągalny w sieci — powstanie Split-Brain dwóch Grid Masterów!',
        'Codzienne szyfrowane kopie `database.bak` poza urządzeniem.',
        'Deterministyczny rollback: stosuj etapy Test/Upgrade (`upload -> distribute -> test -> upgrade`) i wykonuj `.bak` przed każdą zmianą.'
      ],
      cliTitles: [
        'Kontrola stanu NIOS Grid, HA `VRID`, replikacji oraz czasu NTP',
        'Awaryjny awans GMC i ręczny failover HA (referencja)'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `show status` raportuje `Active`/`Passive` z wspólnym VIP-em, `show db_replication` wykazuje `Synchronized` (`0` kolejki), a NTP jest zsynchronizowane.',
      comparisonTable: {
        title: 'Mechanizmy HA i DR w Infoblox NIOS Grid',
        headers: ['Mechanizm', 'Zakres ochrony', 'Automatyzacja', 'Główna uwaga operacyjna'],
        rows: [
          ['HA Virtual Node (`VRID`)', 'Awaria sprzętowa węzła', '**Automatyczny** (VRRP)', 'Unikalny `VRID` per para w tym samym VLAN-ie'],
          ['Grid Master Candidate (`GMC`)', 'Utrata głównego DC / WAN', '**Ręczny** (`set promote_master`)', 'Pierwotny GM musi być wyłączony/odizolowany'],
          ['Przeżywalność członków', 'Przerwa WAN do GM', '**Automatyczny** (DNS/DHCP działa)', 'Tylko odczyt; zapisy WAPI zamrożone']
        ]
      },
      troubleshooting: [
        { symptom: 'Oddziałowy członek DNS zgłasza `Replication Queue Warning`', causes: ['VPN przyciął MTU tunelu Grid (`UDP 1194`/`TCP 2114`) lub rozjechał się czas NTP.'], resolution: ['Sprawdź `show db_replication`, `show ntp` i ścieżkę MTU do GM VIP.'] },
        { symptom: 'Dwie pary Infoblox HA w tym samym VLAN-ie DC przełączają się losowo', causes: ['Obie pary HA używały tego samego VRRP **`VRID`** w jednej domenie rozgłoszeniowej!'], resolution: ['Przypisz odrębne `VRID` każdej parze HA.'] }
      ],
      interviewQA: [
        { q: 'Co dzieje się z firmowym DNS i DHCP, jeśli **Infoblox Grid Master** zniknie na 4 godziny?', a: 'Członkowie Grid nadal rozwiązują zapytania DNS i przydzielają dzierżawy DHCP z lokalnej kopii bazy; zatrzymane są wyłącznie zmiany konfiguracyjne GUI/WAPI do powrotu GM lub awansu GMC.', difficulty: 'Senior' },
        { q: 'Dlaczego awans **Grid Master Candidate (`GMC`)** jest ściśle **ręczny**, a nie automatyczny przez WAN?', a: 'Chwilowa przerwa WAN wywołałaby automatycznie dwóch sprzecznych Grid Masterów (`Split-Brain`); potwierdzenie człowieka gwarantuje izolację pierwotnego GM.', difficulty: 'Principal' },
        { q: 'Czemu kolizja `VRID` między dwiema parami Infoblox HA w jednym VLAN-ie psuje przełączanie?', a: 'Infoblox HA wybiera Active/Passive przez pakiety VRRP na `LAN1` — identyczny `VRID` powoduje wzajemne zakłócanie elekcji.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt replikacji Grid oraz unikalności VRID',
        objectives: ['Sprawdzić `show status` i `show db_replication`.', 'Spisać procedurę awansu DR dla GMC.'],
        steps: ['Zweryfikuj status replikacji i NTP na GM, GMC i Member oraz potwierdź unikalne `VRID` w każdym VLAN-ie.']
      }
    }
  );

  // 10. svc-infoblox-dns-anycast-bgp-views
  regTopic(
    'svc-infoblox-dns-anycast-bgp-views',
    {
      title: 'Infoblox BGP/OSPF Anycast DNS: Loopback VIP, Route Health Injection (RHI), Stealth Master і Split-Horizon Views',
      designBrief: 'Будуйте субсекундний Anycast DNS на BGP/OSPF із відкликанням RHI, розділяйте Internal/External DNS Views без збоїв за NAT та ізолюйте приховані Stealth Masters.',
      overview: '**BGP/OSPF Anycast DNS** в Infoblox привʼязує один `/32` Loopback VIP (`10.255.53.53/32`) до багатьох вузлів із автоматичним відкликанням маршруту (**RHI**), щойно `named` перестає відповідати. А **Stealth Master** і **Split-Horizon Views** захищають цілісність зон.',
      keyConcepts: [
        { term: 'Loopback `/32` Anycast VIP + Route Health Injection (`RHI`)', detail: 'При падінні `named` на вузлі А NIOS миттєво прибирає `/32` із BGP/OSPF — виключаючи клієнтські таймаути!' },
        { term: 'Прихований **Stealth Master** і TSIG Anycast-члени', detail: 'Тримайте Grid Master схованим за аутентифікованим `AXFR/IXFR` (`TSIG`).' },
        { term: 'Split-Horizon DNS Views і пастки NAT', detail: 'Порівнюйте види зверху вниз; при NAT перед DNS розводьте Internal і External по різних VIP (`Match Destinations`).' },
        { term: 'Ризик per-packet ECMP для `TCP/53`', detail: 'Використовуйте виключно **per-flow 5-tuple ECMP**, інакше великі DNSSEC/TCP-відповіді рвуться між двома вузлами!' }
      ],
      architectureDetails: [
        'Чому Anycast VIP заборонений для DHCP (`ip helper-address` мусить іти на унікастні DHCP Failover пари!).',
        'Передумови та попередження про ризик: на приймальних роутерах ставте суворий вхідний **`prefix-list`** виключно під `/32` Anycast VIP + `maximum-prefix`.',
        'Порядок оцінки DNS Views зверху вниз.',
        'Детермінований відкат: зніміть прапорець `Advertise Anycast IP` на одному проблемному члені (< 15с відкликання BGP) без зупинки решти POP.'
      ],
      cliTitles: [
        'Захисний `prefix-list` на BGP-роутері та перевірка анонсів Infoblox Anycast',
        'Перевірка Anycast BGP/OSPF і трасування вузла через `hostname.bind`'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `show bgp summary` показує `Established`, `hostname.bind` повертає найближчий локальний хост, а зупинка `named` миттєво прибирає `/32` із BGP.',
      comparisonTable: {
        title: 'Порівняння корпоративних топологій DNS VIP',
        headers: ['Шаблон', 'Час перемикання', 'Безпека стану', 'Головна вимога дизайну'],
        rows: [
          ['Unicast Primary + Secondary', 'Повільно (1–5с клієнтський таймаут)', 'Просто на хост', 'Тайм-аут при падінні Primary'],
          ['**BGP/OSPF Anycast (`/32` + RHI)**', '**Субсекундне** зняття маршруту', 'Ідеально для `UDP/53` і `TCP/53` (per-flow ECMP)', 'Суворий `/32` `prefix-list` на ToR + заборонено для DHCP'],
          ['Stealth Master + Secondary', 'Ізолює Master DB від штормів', 'Цілісність зон', 'Авторизований **TSIG** `AXFR`/`IXFR`'],
          ['Split-Horizon Views', 'Політичне розмежування', 'Внутрішні vs зовнішні IP', 'Враховувати транзитний NAT']
        ]
      },
      troubleshooting: [
        { symptom: 'Клієнти на Anycast `10.255.53.53` ловлять `Connection Reset` суворо на великих відповідях `TCP/53`', causes: ['Маршрутизатор увімкнув **per-packet ECMP**, розкидавши TCP-пакети однієї сесії між двома різними Infoblox-вузлами.'], resolution: ['Увімкніть **per-flow L3/L4 5-tuple ECMP** на ядрі.'] },
        { symptom: 'Зовнішні клієнти бачать приватні IP `10.20.1.5` замість публічних', causes: ['Фаєрвол виконав SNAT у підмережу, що потрапила у правило `Internal` DNS View.'], resolution: ['Розділяйте Internal і External DNS Views за окремими VIP (`Match Destinations`) або TSIG.'] }
      ],
      interviewQA: [
        { q: 'Навіщо Anycast DNS у Infoblox потребує **Route Health Injection (RHI)** замість статичного Loopback?', a: 'Статичний Loopback тримає маршрут живим навіть при мертвому `named`, перетворюючи вузол на чорну діру; RHI миттєво знімає `/32` із BGP при падінні демона DNS.', difficulty: 'Principal' },
        { q: 'Чому НІКОЛИ не можна вказувати глобальний Anycast IP у `ip helper-address` для DHCP?', a: 'DHCP має жорсткий стан пулів і оренди між конкретною парою Failover-серверів; розподіл через Anycast ламає синхронізацію оренди й дублює IP.', difficulty: 'Principal' },
        { q: 'Якою `dig`-командою миттєво зʼясувати, *який саме* фізичний Anycast-сервер відповів на запит?', a: '**`dig @10.255.53.53 chaos txt hostname.bind`** (або `id.server`), що повертає точне імʼя вузла.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка відкликання Anycast RHI та per-flow ECMP',
        objectives: ['Спостерігати зникнення `10.255.53.53/32` при зупинці DNS.', 'Перевірити `+tcp` на ECMP.'],
        steps: ['Визначте активний вузол через `hostname.bind`, зупиніть DNS на ньому, перевірте перемикання маршруту та зробіть повторний `dig +tcp`.']
      }
    },
    {
      title: 'Infoblox BGP/OSPF Anycast DNS: Loopback VIP, Route Health Injection (RHI), Stealth Master i Split-Horizon Views',
      designBrief: 'Wdrażaj subsekundowy Anycast DNS przez BGP/OSPF z wycofaniem RHI, rozdzielaj widoki Internal/External DNS bez błędów za NAT-em oraz izoluj ukryte Stealth Mastery.',
      overview: '**BGP/OSPF Anycast DNS** w Infoblox przypisuje ten sam `/32` Loopback VIP (`10.255.53.53/32`) wielu węzłom i automatycznie wycofuje trasę (**RHI**), gdy `named` przestanie odpowiadać. **Stealth Master** i **Split-Horizon Views** chronią spójność stref.',
      keyConcepts: [
        { term: 'Loopback `/32` Anycast VIP + Route Health Injection (`RHI`)', detail: 'Po awarii `named` na węźle A NIOS natychmiast usuwa `/32` z BGP/OSPF — eliminując timeouty u klientów!' },
        { term: 'Ukryty **Stealth Master** i członkowie TSIG Anycast', detail: 'Utrzymuj Grid Mastera schowanego za uwierzytelnionym `AXFR/IXFR` (`TSIG`).' },
        { term: 'Split-Horizon DNS Views i pułapki NAT', detail: 'Oceniaj widoki od góry do dołu; przy NAT-cie przed DNS rozdzielaj Internal i External osobnymi VIP-ami (`Match Destinations`).' },
        { term: 'Ryzyko per-packet ECMP dla `TCP/53`', detail: 'Wymuszaj wyłącznie **per-flow 5-tuple ECMP**, inaczej duże odpowiedzi DNSSEC/TCP rozpadają się między dwa węzły!' }
      ],
      architectureDetails: [
        'Dlaczego Anycast VIP nie nadaje się do DHCP (`ip helper-address` musi wskazywać dedykowane pary Unicast Failover!).',
        'Warunki wstępne i ostrzeżenie o ryzyku: na routerach brzegowych stosuj ścisłą **`prefix-list`** wyłącznie dla `/32` Anycast VIP + `maximum-prefix`.',
        'Kolejność dopasowania DNS Views od góry do dołu.',
        'Deterministyczny rollback: odznacz `Advertise Anycast IP` na pojedynczym problematycznym członku (< 15s wycofania z BGP) bez przerywania pozostałych POP-ów.'
      ],
      cliTitles: [
        'Ochronna `prefix-list` na routerze BGP i weryfikacja ogłoszeń Infoblox Anycast',
        'Kontrola stanu Anycast BGP/OSPF oraz identyfikacja węzła przez `hostname.bind`'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `show bgp summary` jest `Established`, `hostname.bind` zwraca najbliższy lokalny węzeł, a zatrzymanie `named` natychmiast wycofuje `/32` z BGP.',
      comparisonTable: {
        title: 'Porównanie korporacyjnych topologii DNS VIP',
        headers: ['Wzorzec', 'Czas przełączenia', 'Bezpieczeństwo stanu', 'Główny wymóg projektowy'],
        rows: [
          ['Unicast Primary + Secondary', 'Wolno (1–5s timeout po stronie hosta)', 'Prosty per host', 'Kary timeoutu przy awarii Primary'],
          ['**BGP/OSPF Anycast (`/32` + RHI)**', '**Subsekundowe** wycofanie trasy', 'Idealny dla `UDP/53` i `TCP/53` (per-flow ECMP)', 'Ścisła `/32` `prefix-list` na ToR + zakaz dla DHCP'],
          ['Stealth Master + Secondary', 'Izoluje Master DB przed burzami', 'Spójność stref', 'Uwierzytelniony **TSIG** `AXFR`/`IXFR`'],
          ['Split-Horizon Views', 'Separacja polityk', 'Odpowiedzi wewnętrzne vs zewnętrzne', 'Uwaga na źródłowy NAT przed DNS']
        ]
      },
      troubleshooting: [
        { symptom: 'Klienci na Anycast `10.255.53.53` dostają `Connection Reset` wyłącznie przy dużym `TCP/53`', causes: ['Router używał **per-packet ECMP**, rozsyłając pakiety jednej sesji TCP na dwa węzły Infoblox.'], resolution: ['Wymuś **per-flow L3/L4 5-tuple ECMP** w sieci szkieletowej.'] },
        { symptom: 'Użytkownicy zewnętrzni dostają prywatne IP `10.20.1.5` zamiast publicznych', causes: ['Zapora wykonała SNAT na zakres objęty wewnętrznym DNS View (`Internal`).'], resolution: ['Rozdziel Internal i External DNS Views przez osobne VIP-y (`Match Destinations`) lub klucze TSIG.'] }
      ],
      interviewQA: [
        { q: 'Po co Anycast DNS w Infoblox używa **Route Health Injection (RHI)** zamiast zwykłego statycznego Loopbacka?', a: 'Statyczny Loopback utrzymuje trasę nawet po awarii demona `named`, tworząc czarną dziurę; RHI natychmiast wycofuje `/32` z BGP przy braku odpowiedzi DNS.', difficulty: 'Principal' },
        { q: 'Dlaczego NIGDY nie wolno wskazywać globalnego IP Anycast w `ip helper-address` dla DHCP?', a: 'DHCP utrzymuje ścisły stan dzierżaw w konkretnej parze Failover; ruch przez losowy Anycast psuje pulę dzierżaw i dubluje adresy IP.', difficulty: 'Principal' },
        { q: 'Jakim poleceniem `dig` natychmiast sprawdzić, *który* fizyczny serwer Anycast odpowiedział na zapytanie?', a: '**`dig @10.255.53.53 chaos txt hostname.bind`** (lub `id.server`), zwracającym nazwę konkretnego urządzenia.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Test wycofania Anycast RHI i bezpieczeństwa per-flow ECMP',
        objectives: ['Zaobserwować wycofanie `10.255.53.53/32` po zatrzymaniu DNS.', 'Przetestować `+tcp` na ECMP.'],
        steps: ['Zidentyfikuj aktywny serwer przez `hostname.bind`, zatrzymaj DNS na nim, sprawdź przełączenie trasy i ponów `dig +tcp`.']
      }
    }
  );

  // 11. svc-infoblox-dhcp-failover-option82-ipam
  regTopic(
    'svc-infoblox-dhcp-failover-option82-ipam',
    {
      title: 'Корпоративний DHCP Failover (`MCLT`, Split `%`, `Partner-Down`), Option 82 та очищення конфліктів IPAM',
      designBrief: 'Проєктуйте асоціації DHCP Failover (MCLT, баланс 50/50, ризик Auto Partner-Down), узгоджуйте Option 82 на комутаторах і не допускайте вичерпання пулу через статус Abandoned.',
      overview: 'Стабільність DHCP у кампусах залежить від двох `ip helper-address` на SVI, правильного **`MCLT` (3600s)**, довіри **Option 82 (`ip dhcp relay information trusted`)** при `ip dhcp snooping` та контролю помилкових **`Abandoned`** IP після ICMP Conflict Check.',
      keyConcepts: [
        { term: 'Стани DHCP Failover, `MCLT` і Split `%`', detail: 'У `Communications-Interrupted` вцілілий сервер подовжує оренду лише на тривалість `MCLT` до переходу в `Partner-Down`.' },
        { term: 'Небезпека короткого `Auto Partner-Down` через WAN', detail: 'Якщо WAN просто відпав, а партнер живий локально, авто-захоплення пулу створить дублікати IP після відновлення WAN!' },
        { term: 'Option 82 та пастка `giaddr = 0.0.0.0` на Cisco', detail: '`ip dhcp snooping` додає Option 82 при `giaddr 0.0.0.0`, тож SVI-релеї викидають пакети без `ip dhcp relay information trusted`!' },
        { term: 'Виявлення конфліктів (`Ping Before Offer`) та статус `Abandoned`', detail: 'Фейкові відповіді ICMP переводять вільні адреси в `Abandoned`, вичерпуючи Wi-Fi пули при 65% зайнятості.' }
      ],
      architectureDetails: [
        'Обовʼязкова паралельна конфігурація `ip helper-address` для ОБОХ партнерів Failover на кожному кампусному SVI.',
        'Виключення інфраструктурних IP (.1–.20) та перевірка IPAM до розширення пулів.',
        'Передумови та попередження про ризик: не перестворюйте Failover Association у робочі години — це порушує синхронізацію оренди на весь цикл `MCLT`.',
        'Детермінований відкат: при збоях фільтрації Option 82 просто відвʼяжіть Filter від DHCP Range і зробіть гранулярний перезапуск сервісу DHCP.'
      ],
      cliTitles: [
        'Кампусний SVI з двома `ip helper-address` і довірою Option 82 + перевірка NIOS',
        'Контроль заповнення пулів та станів Failover через Infoblox WAPI'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `show dhcp_failover` показує `normal` (`split: 50`), клієнти отримують IP через `Vlan120` з активним Option 82, а лічильник `abandoned` становить `0`.',
      comparisonTable: {
        title: 'Автомат станів DHCP Failover в Infoblox',
        headers: ['Стан', 'Видача оренд', 'Тригер переходу', 'Дія оператора'],
        rows: [
          ['`Normal`', 'Обидва сервери (50/50 або 100/0)', 'Живий heartbeat TCP `647`/`520`', 'Штатна робота'],
          ['`Communications-Interrupted`', 'Лише своя половина + термін `MCLT`', 'Розрив звʼязку між партнерами', 'Перевірити канал; не поспішати з Partner-Down'],
          ['`Partner-Down`', 'Вцілілий забирає 100% пулу після `MCLT`', 'Ручний `Partner-Down` або таймер Auto', 'Впевнитися, що партнер реально мертвий до ресінку!'],
          ['`Recover` / `Recover-Wait`', 'Узгодження БД оренд перед `Normal`', 'Відновлення звʼязку', 'Дочекатися завершення конвергенції']
        ]
      },
      troubleshooting: [
        { symptom: 'Після увімкнення `ip dhcp snooping` клієнти перестали отримувати DHCP на всіх VLAN', causes: ['Комутатор доступу вставив Option 82 із `giaddr 0.0.0.0`, а релей SVI не мав `ip dhcp relay information trusted`!'], resolution: ['Увімкніть `ip dhcp relay information trusted` на розподільчому SVI (або вимкніть вставку Option 82 на доступі).'] },
        { symptom: 'Wi-Fi пул звітує `no free leases` при 65% активних пристроїв', causes: ['Сотні IP позначилися як `Abandoned` через дублікати чи проксі-ARP при `Ping Before Offer`.'], resolution: ['Перевірте `/var/log/syslog` на `CONFLICT/abandoned`, приберіть джерело конфлікту та очистіть застарілі `Abandoned` записи.'] }
      ],
      interviewQA: [
        { q: 'Що ламається в мережі Cisco Catalyst у мить увімкнення `ip dhcp snooping` перед SVI з `ip helper-address`?', a: 'Свіч доступу вставляє Option 82 із нульовим `giaddr`, через що маршрутизатор на SVI дропає пакет як невірний, якщо не прописано `ip dhcp relay information trusted`.', difficulty: 'Principal' },
        { q: 'Поясніть роль **MCLT** у DHCP Failover — чому не варто ставити 5 секунд чи 24 години?', a: 'MCLT обмежує строк оренди при втраті партнера (`Communications-Interrupted`). 5с створить шторм поновлень; 24г заблокує повернення пулу при відновленні. `3600s` — збалансований стандарт.', difficulty: 'Principal' },
        { q: 'Чому на кожному SVI треба вказувати ОБОХ партнерів Failover у `ip helper-address`?', a: 'Для балансування 50/50 за MAC-хешем і миттєвої підстраховки без зміни конфігурації мережі.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Дроп Option 82 `giaddr 0` і перевірка `MCLT`',
        objectives: ['Відтворити дроп snooping і виправити через `relay information trusted`.', 'Побачити обмеження `MCLT`.'],
        steps: ['Увімкніть `ip dhcp snooping` без `trusted`, зафіксуйте збій, додайте `ip dhcp relay information trusted` + два хелпери та ізолюйте Peer 2 у `show dhcp_failover`.']
      }
    },
    {
      title: 'Korporacyjny DHCP Failover (`MCLT`, Split `%`, `Partner-Down`), Option 82 i odzyskiwanie konfliktów IPAM',
      designBrief: 'Projektuj relacje DHCP Failover (MCLT, podział 50/50, ryzyko Auto Partner-Down), dopasowuj Option 82 na przełącznikach i eliminuj wyczerpanie pul przez wpisy Abandoned.',
      overview: 'Stabilność DHCP w kampusach zależy od pary `ip helper-address` na SVI, właściwego **`MCLT` (3600s)**, zaufania **Option 82 (`ip dhcp relay information trusted`)** przy `ip dhcp snooping` oraz kontroli błędnych **`Abandoned`** po teście ICMP Conflict Check.',
      keyConcepts: [
        { term: 'Stany DHCP Failover, `MCLT` i Split `%`', detail: 'W stanie `Communications-Interrupted` ocalały serwer ogranicza czas dzierżawy do `MCLT`, aż nastąpi `Partner-Down`.' },
        { term: 'Ryzyko krótkiego `Auto Partner-Down` przez WAN', detail: 'Przy zwykłej awarii WAN żywy partner przejąłby całą pulę — generując duplikaty IP po powrocie łączności!' },
        { term: 'Option 82 i pułapka `giaddr = 0.0.0.0` w Cisco', detail: '`ip dhcp snooping` dokleja Option 82 przy `giaddr 0.0.0.0`, przez co SVI odrzuca pakiety bez `ip dhcp relay information trusted`!' },
        { term: 'Wykrywanie konfliktów (`Ping Before Offer`) i status `Abandoned`', detail: 'Fałszywe odpowiedzi ICMP oznaczają wolne adresy jako `Abandoned`, blokując pule Wi-Fi przy 65% użycia.' }
      ],
      architectureDetails: [
        'Obowiązkowe wskazanie OBU partnerów Failover w `ip helper-address` na każdym kampusowym SVI.',
        'Wykluczenie adresów infrastrukturalnych (.1–.20) przed rozbudową pul.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie usuwaj ani nie przebudowuj Failover Association w godzinach pracy — wymaga to czekania na synchronizację `MCLT`.',
        'Deterministyczny rollback: przy problemie z filtrem Option 82 odepnij Filter od zakresu DHCP i zrestartuj wyłącznie usługę DHCP.'
      ],
      cliTitles: [
        'Kampusowy SVI z dwoma `ip helper-address` i zaufaniem Option 82 + diagnostyka NIOS',
        'Kontrola zajętości pul i stanu Failover przez Infoblox WAPI'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `show dhcp_failover` raportuje `normal` (`split: 50`), hosty dostają adresy z `Vlan120` z Option 82, a licznik `abandoned` wynosi `0`.',
      comparisonTable: {
        title: 'Maszyna stanów DHCP Failover w Infoblox',
        headers: ['Stan', 'Wydawanie dzierżaw', 'Warunek przejścia', 'Akcja administratora'],
        rows: [
          ['`Normal`', 'Oba serwery (50/50 lub 100/0)', 'Aktywny heartbeat TCP `647`/`520`', 'Praca normalna'],
          ['`Communications-Interrupted`', 'Tylko własna połowa + czas `MCLT`', 'Utrata połączenia z partnerem', 'Sprawdź sieć; nie wymuszaj pochopnie Partner-Down'],
          ['`Partner-Down`', 'Ocalały przejmuje 100% puli po `MCLT`', 'Ręczny `Partner-Down` lub timer Auto', 'Upewnij się przed powrotem, że partner naprawdę padł!'],
          ['`Recover` / `Recover-Wait`', 'Uzgodnienie bazy dzierżaw przed `Normal`', 'Powrót partnera', 'Poczekaj na konwergencję bazy']
        ]
      },
      troubleshooting: [
        { symptom: 'Po włączeniu `ip dhcp snooping` klienci przestali otrzymywać IP we wszystkich VLAN-ach', causes: ['Przełącznik dostępowy wstawił Option 82 z `giaddr 0.0.0.0`, a SVI nie miało `ip dhcp relay information trusted`!'], resolution: ['Skonfiguruj `ip dhcp relay information trusted` na SVI dystrybucyjnym (lub wyłącz wstawianie Option 82 na dostępie).'] },
        { symptom: 'Pula Wi-Fi zwraca `no free leases` przy 65% rzeczywistego obłożenia', causes: ['Setki adresów oznaczono jako `Abandoned` przez duplikaty lub proxy-ARP podczas `Ping Before Offer`.'], resolution: ['Przeszukaj `/var/log/syslog` pod kątem `CONFLICT/abandoned`, usuń przyczynę i zwolnij stare wpisy `Abandoned`.'] }
      ],
      interviewQA: [
        { q: 'Co psuje się w sieci Cisco Catalyst zaraz po włączeniu `ip dhcp snooping` przed SVI z `ip helper-address`?', a: 'Przełącznik dostępowy dokleja Option 82 przy zerowym `giaddr`, więc SVI odrzuca pakiet jako niezaufany, jeśli brak `ip dhcp relay information trusted`.', difficulty: 'Principal' },
        { q: 'Wyjaśnij rolę **MCLT** w DHCP Failover — czemu nie ustawiać 5 sekund ani 24 godzin?', a: 'MCLT ogranicza maksymalny czas dzierżawy podczas rozłączenia partnera (`Communications-Interrupted`). 5s wywoła burzę odnowień; 24h opóźni odzyskanie puli. `3600s` daje bezpieczny kompromis.', difficulty: 'Principal' },
        { q: 'Dlaczego każde SVI musi mieć OBA adresy partnerów Failover w `ip helper-address`?', a: 'Dla równoważenia 50/50 po adresie MAC i natychmiastowej odporności na awarię jednego serwera.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie dropa Option 82 `giaddr 0` i kontrola `MCLT`',
        objectives: ['Wywołać i naprawić drop przez `relay information trusted`.', 'Zobaczyć ograniczenie `MCLT`.'],
        steps: ['Włącz `ip dhcp snooping` bez `trusted`, zaobserwuj błąd, dodaj `ip dhcp relay information trusted` + oba helpery i wyizoluj Peer 2 w `show dhcp_failover`.']
      }
    }
  );

  // 12. svc-infoblox-dnssec-rpz-threatdefense
  regTopic(
    'svc-infoblox-dnssec-rpz-threatdefense',
    {
      title: 'Безпека DNS в Infoblox: автоматичний DNSSEC (`KSK`/`ZSK`), Response Policy Zones (`RPZ`) та BloxOne Threat Defense',
      designBrief: 'Керуйте автоматичним підписом DNSSEC і синхронізацією DS із реєстратором без глобальних SERVFAIL, використовуйте RPZ Sinkhole/PASSTHRU проти C2-трафіку та діагностуйте поломки через dig +cd.',
      overview: '**DNSSEC** гарантує автентичність зон (`ZSK` всередині NIOS, `KSK`/`DS` у реєстратора), а **RPZ (`Response Policy Zones`)** блокує шкідливі домени або завертає їх у `CNAME Sinkhole` за мілісекунди. Головний інструмент адміна проти помилок чужого DNSSEC — **`dig +cd`**. ',
      keyConcepts: [
        { term: 'Ключі `ZSK` і `KSK`, запис `DS` та порядок ротації', detail: 'Перед видаленням старого `KSK` обовʼязково опублікуйте новий **`DS`** у реєстратора домену та дочекайтеся 2x TTL, інакше світ отримає `SERVFAIL`!' },
        { term: 'Дії `RPZ` (`NXDOMAIN`, `CNAME Sinkhole`, `PASSTHRU`)', detail: '`Sinkhole` виявляє реальний заражений клієнтський IP, а **`Local_Allowlist_RPZ` (`PASSTHRU`)** на позиції #1 дає змогу миттєво розблокувати хибне спрацювання.' },
        { term: 'Валідація DNSSEC і **`dig +cd`**', detail: 'Якщо `dig` дає `SERVFAIL`, а **`dig +cd`** (Checking Disabled) повертає чисту IP-відповідь — ваш фаєрвол/Infoblox справні, а зламався `DS` на стороні власника домену!' },
        { term: 'Гібридний захист BloxOne Threat Defense', detail: 'Поширює RPZ-правила однаково на офісні NIOS-сервери та віддалені ноутбуки.' }
      ],
      architectureDetails: [
        'Чому алгоритм **ECDSA P-256 (Algorithm 13)** компактніший за RSA-2048 і зменшує фрагментацію EDNS0 `> 1232` байтів.',
        'Пріоритет #1 для локального `PASSTHRU` RPZ над підписками загроз.',
        'Передумови та попередження про ризик: перевіряйте NTP-час (`RRSIG` терміни), доступ до реєстратора і дозвіл на **`TCP/53` + EDNS0 `UDP/53`** на фаєрволах!',
        'Детермінований відкат: хибний блок у RPZ знімається записом `PASSTHRU` за `< 30с`; при глобальному `SERVFAIL` через пошкоджений `DS` тимчасово приберіть `DS` у реєстратора.'
      ],
      cliTitles: [
        'Ізоляція помилок DNSSEC (`dig +cd`, `delv +rtrace`) та перевірка RPZ Sinkhole',
        'Аудит стану ключів DNSSEC і зон RPZ через Infoblox WAPI'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `delv +rtrace` повертає `fully validated`, `dig +cd` миттєво відділяє битий зовнішній `DS`, а тестовий C2-домен повертає `sinkhole.corp.example`.',
      comparisonTable: {
        title: 'Порівняння засобів безпеки DNS у Infoblox',
        headers: ['Механізм', 'Від чого захищає', 'Місце виконання', 'Головний ризик'],
        rows: [
          ['DNSSEC Signing (`ZSK`/`KSK`)', 'Підміна авторитативної зони', 'Авторитативна зона (NIOS + Реєстратор)', 'Старий `DS` у реєстратора викликає `SERVFAIL`'],
          ['DNSSEC Validation', 'Прийом фальшивих відповідей ззовні', 'Рекурсивний резолвер', 'Помилки партнерських `DS` дають `SERVFAIL`'],
          ['RPZ `CNAME Sinkhole`', 'Звʼязок із C2/фішингом', 'Рекурсивний резолвер', 'Хибний блок бізнес-домену без `PASSTHRU`'],
          ['RPZ `PASSTHRU` (#1)', 'Швидке зняття хибного блоку', 'Перший пріоритет RPZ', 'Не додавайте занадто широких wildcard']
        ]
      },
      troubleshooting: [
        { symptom: 'Партнерський сайт `partner.example` дає `SERVFAIL` через корпоративний Infoblox', causes: ['Власник `partner.example` оновив ключі DNSSEC без оновлення `DS` у реєстратора.'], resolution: ['Підтвердьте `dig +cd partner.example`, повідомте партнера й за критичної потреби тимчасово додайте Negative Trust Anchor.'] },
        { symptom: 'Після увімкнення DNSSEC-підпису частина зовнішніх клієнтів ловить таймаут', causes: ['Великі RSA `DNSKEY`/`RRSIG` пакети `> 1232B` різалися фаєрволом без `TCP/53` або EDNS0.'], resolution: ['Дозвольте `TCP/53` + `UDP/53` EDNS0 і використовуйте **ECDSA P-256**.'] }
      ],
      interviewQA: [
        { q: 'Як **`dig +cd`** за 5 секунд доводить, що `SERVFAIL` викликав чужий зламаний DNSSEC, а не ваша мережа?', a: '`+cd` вимикає криптографічну перевірку підпису на резолвері; якщо без `+cd` є `SERVFAIL`, а з `+cd` приходить IP — мережа працює, просто власник домену зламав `DS`/`RRSIG`.', difficulty: 'Principal' },
        { q: 'Чому Infoblox радить **ECDSA P-256 (Algorithm 13)** замість RSA-2048 для DNSSEC?', a: 'Значно менші ключі й підписи утримують UDP-відповіді нижче 1232 байтів, уникаючи IP-фрагментації та проблем із `TCP/53`.', difficulty: 'Principal' },
        { q: 'Чому локальний `PASSTHRU` RPZ має бути під номером #1 вище вендорських фідів загроз?', a: 'Дозволяє миттєво розблокувати хибно заблокований партнерський чи бізнес-сайт без вимкнення всього захисту від шкідливих доменів.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика DNSSEC через `dig +cd` і пріоритет RPZ',
        objectives: ['Відрізнити зламаний DNSSEC через `+cd` та `delv`.', 'Протестувати `PASSTHRU` поверх `NXDOMAIN`.'],
        steps: ['Запитайте `dig dnssec-failed.org` проти `dig +cd dnssec-failed.org`, проженіть `delv +rtrace ietf.org` та перевірте `PASSTHRU` на тестовій RPZ-зоні.']
      }
    },
    {
      title: 'Bezpieczeństwo DNS w Infoblox: automatyczny DNSSEC (`KSK`/`ZSK`), Response Policy Zones (`RPZ`) i BloxOne Threat Defense',
      designBrief: 'Obsługuj automatyczne podpisywanie DNSSEC i aktualizację DS u rejestratora bez globalnych SERVFAIL, wdrażaj RPZ Sinkhole/PASSTHRU przeciwko C2 i diagnozuj błędy przez dig +cd.',
      overview: '**DNSSEC** chroni autentyczność stref (`ZSK` w NIOS, `KSK`/`DS` u rejestratora), a **RPZ (`Response Policy Zones`)** blokuje domeny złośliwe lub kieruje je na `CNAME Sinkhole`. Podstawowym testem przeciw cudzym błędom DNSSEC jest **`dig +cd`**.',
      keyConcepts: [
        { term: 'Klucze `ZSK` i `KSK`, rekord `DS` oraz kolejność rotacji', detail: 'Przed usunięciem starego `KSK` ZAWSZE opublikuj nowy **`DS`** u rejestratora i odczekaj 2x TTL, inaczej świat dostanie `SERVFAIL`!' },
        { term: 'Akcje `RPZ` (`NXDOMAIN`, `CNAME Sinkhole`, `PASSTHRU`)', detail: '`Sinkhole` ujawnia prawdziwe zainfekowane IP hosta, a **`Local_Allowlist_RPZ` (`PASSTHRU`)** na pozycji #1 błyskawicznie odblokowuje fałszywy alarm.' },
        { term: 'Walidacja DNSSEC i **`dig +cd`**', detail: 'Gdy `dig` zwraca `SERVFAIL`, a **`dig +cd`** (Checking Disabled) zwraca poprawny adres IP — Twoja sieć i Infoblox są zdrowe, a winny jest `DS` właściciela domeny!' },
        { term: 'Hybrydowa ochrona BloxOne Threat Defense', detail: 'Synchronizuje reguły RPZ zarówno na lokalne serwery NIOS, jak i zdalne laptopy.' }
      ],
      architectureDetails: [
        'Dlaczego **ECDSA P-256 (Algorithm 13)** jest mniejszy od RSA-2048 i ogranicza fragmentację EDNS0 `> 1232` bajtów.',
        'Priorytet #1 dla lokalnego `PASSTHRU` RPZ ponad zewnętrznymi listami zagrożeń.',
        'Warunki wstępne i ostrzeżenie o ryzyku: pilnuj czasu NTP (ważność `RRSIG`), dostępu do rejestratora oraz przepuszczania **`TCP/53` + EDNS0 `UDP/53`** na firewallach!',
        'Deterministyczny rollback: fałszywy blok w RPZ cofniesz wpisem `PASSTHRU` w `< 30s`; globalny `SERVFAIL` po błędnym `DS` wycofasz usunięciem `DS` u rejestratora.'
      ],
      cliTitles: [
        'Izolacja awarii DNSSEC (`dig +cd`, `delv +rtrace`) i kontrola RPZ Sinkhole',
        'Audyt kluczy DNSSEC oraz stref RPZ przez Infoblox WAPI'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `delv +rtrace` zwraca `fully validated`, `dig +cd` natychmiast oddziela uszkodzony zewnętrzny `DS`, a domena testowa C2 wskazuje na `sinkhole.corp.example`.',
      comparisonTable: {
        title: 'Porównanie zabezpieczeń DNS w Infoblox',
        headers: ['Mechanizm', 'Przed czym chroni', 'Punkt działania', 'Główne ryzyko'],
        rows: [
          ['DNSSEC Signing (`ZSK`/`KSK`)', 'Podmiana strefy autorytatywnej', 'Strefa autorytatywna (NIOS + Rejestrator)', 'Nieaktualny `DS` u rejestratora wywołuje `SERVFAIL`'],
          ['DNSSEC Validation', 'Przyjmowanie sfałszowanych odpowiedzi', 'Resolver rekurencyjny', 'Błędne `DS` partnerów dają `SERVFAIL`'],
          ['RPZ `CNAME Sinkhole`', 'Komunikacja z C2 / phishing', 'Resolver rekurencyjny', 'Fałszywa blokada SaaS bez `PASSTHRU`'],
          ['RPZ `PASSTHRU` (#1)', 'Awaryjne zdjęcie błędnej blokady', 'Najwyższy priorytet RPZ', 'Unikaj zbyt szerokich wildcardów']
        ]
      },
      troubleshooting: [
        { symptom: 'Domena partnera `partner.example` zwraca `SERVFAIL` w firmowym Infoblox', causes: ['Właściciel `partner.example` zrotował klucz DNSSEC bez aktualizacji `DS` u rejestratora.'], resolution: ['Potwierdź przez `dig +cd partner.example`, zgłoś partnerowi lub dodaj tymczasowy Negative Trust Anchor w pilnym wyjątku.'] },
        { symptom: 'Po włączeniu podpisywania DNSSEC część klientów zewnętrznych wygasa', causes: ['Duże pakiety RSA `DNSKEY`/`RRSIG` `> 1232B` są blokowane bez `TCP/53` lub EDNS0.'], resolution: ['Przepuść `TCP/53` + `UDP/53` EDNS0 i stosuj **ECDSA P-256**.'] }
      ],
      interviewQA: [
        { q: 'W jaki sposób **`dig +cd`** w 5 sekund dowodzi, że `SERVFAIL` wynika z błędnego DNSSEC u odbiorcy, a nie z Twojej sieci?', a: '`+cd` wyłącza walidację podpisu na resolverze; jeśli zwykły `dig` daje `SERVFAIL`, a `dig +cd` zwraca adres IP — sieć działa poprawnie, a zepsuty jest `DS`/`RRSIG` docelowej domeny.', difficulty: 'Principal' },
        { q: 'Dlaczego Infoblox zaleca **ECDSA P-256 (Algorithm 13)** zamiast RSA-2048 dla DNSSEC?', a: 'Znacznie mniejsze podpisy utrzymują pakiety UDP poniżej 1232 bajtów, ograniczając fragmentację i zależność od `TCP/53`.', difficulty: 'Principal' },
        { q: 'Dlaczego lokalne `PASSTHRU` RPZ musi stać na pozycji #1 przed listami zagrożeń?', a: 'Pozwala błyskawicznie odblokować błędnie oznaczoną domenę biznesową bez wyłączania całej ochrony malware.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnoza DNSSEC przez `dig +cd` i pierwszeństwo RPZ',
        objectives: ['Rozróżnić uszkodzony DNSSEC przez `+cd` oraz `delv`.', 'Przetestować `PASSTHRU` nad `NXDOMAIN`.'],
        steps: ['Odpytaj `dig dnssec-failed.org` vs `dig +cd dnssec-failed.org`, uruchom `delv +rtrace ietf.org` i sprawdź `PASSTHRU` na strefie labowej.']
      }
    }
  );

  // 13. svc-infoblox-wapi-ansible-terraform
  regTopic(
    'svc-infoblox-wapi-ansible-terraform',
    {
      title: 'Автоматизація Infoblox: WAPI REST (`_paging`, `next_page_id`, `nextavailableip`), Ansible/Terraform DDI та атомарний резерв',
      designBrief: 'Автоматизуйте виділення IP і DNS-записів через Infoblox WAPI з безпечною пагінацією (_paging=1 + _page_id), безгоночним func:nextavailableip, ідентифікаторами _ref та ідемпотентними Terraform/Ansible модулями.',
      overview: 'Запити `GET /wapi/v2.13/record:host` без **`_paging=1`** тихо обрізаються на `1000` обʼєктах, ламаючи нічні звірки IPAM! Використання **`_paging=1&_return_as_object=1`** із токеном `next_page_id`, атомарного **`func:nextavailableip`** та явних `view`/`_return_fields` робить CI/CD надійним і швидким.',
      keyConcepts: [
        { term: 'Пагінація WAPI (`_paging=1`, `_return_as_object=1`, `next_page_id`)', detail: 'Обовʼязкова ітерація через `_page_id=<token>` для вибірки понад 1000 обʼєктів без втрат!' },
        { term: 'Атомарне виділення IP (`func:nextavailableip`)', detail: 'Усуває гонку паралельних пайплайнів: NIOS сам блокує та видає наступну вільну IP в одному `POST`.' },
        { term: 'Незмінні дескриптори `_ref` та `_return_fields`', detail: 'Оновлення/видалення мають бити по `_ref`, а читання — обмежувати `_return_fields`, зменшуючи навантаження на Grid Master.' },
        { term: 'RBAC та Terraform/Ansible інтеграція', detail: 'Виділяйте вузькі API-ролі під потрібні зони/підмережі замість токенів `Superuser`.' }
      ],
      architectureDetails: [
        'Обовʼязковість явного `"view"` та `"network_view"` у кожному запиті.',
        'Передумови та попередження про ризик: не ставте `_max_results=-50000` проти бойового GM (ризик вичерпання памʼяті `httpd`!) і захищайте скрипт від часткового зрізу.',
        'Оптимізація рестартів DNS (`IXFR` без зайвих перезапусків `named`).',
        'Детермінований відкат: зберігайте отримані `_ref` для точкового `DELETE /wapi/v2.13/<_ref>` або `terraform destroy -target`.'
      ],
      cliTitles: [
        'Безпечний експорт із пагінацією WAPI та атомарний `POST func:nextavailableip`',
        'Ідемпотентний ресурс Terraform Infoblox і точковий відкат за `_ref`'
      ],
      expected: 'Simulated evidence (Приклад відповіді API): перша сторінка повертає `"next_page_id"`, а атомарний `POST` видає `201 Created` з унікальним `_ref` у `view: Internal`.',
      comparisonTable: {
        title: 'Антипатерни проти найкращих практик автоматизації Infoblox WAPI',
        headers: ['Антипатерн', 'Прихований збій', 'Виробнича практика'],
        rows: [
          ['Звичайний `GET /record:a`', 'Тихо обрізається на `1,000` записах', 'Завжди `_paging=1&_return_as_object=1&_max_results=1000` + `_page_id`'],
          ['`GET free -> pause -> POST`', 'Колізія дублів у паралельних job', 'Атомарний **`func:nextavailableip:<cidr>`** у `POST`'],
          ['Пропущено `"view"`/`"network_view"`', 'Записи падають не в той Split View', 'Явно передавати `view` і `network_view`'],
          ['Токен `Superuser` у CI/CD', 'Компрометація всього Grid при витоку', 'Вузький API Role під цільові зони/підмережі']
        ]
      },
      troubleshooting: [
        { symptom: 'Нічний скрипт звірки IPAM стер чинні підмережі, побачивши лише 1000 із 3400', causes: ['Запит виконувався без `_paging=1`, тому WAPI обрізав відповідь на 1000 елементах.'], resolution: ['Реалізуйте цикл `while next_page_id` і захисну перевірку порогу видалення.'] },
        { symptom: 'Паралельні Terraform-задачі падають із `IB.Data.Conflict: IP already in use`', causes: ['Скрипт сам вибирав вільні IP через попередній `GET` замість `func:nextavailableip`.'], resolution: ['Використовуйте `func:nextavailableip` або ресурс `infoblox_ip_allocation`.'] }
      ],
      interviewQA: [
        { q: 'Чому непагінований `GET /wapi/v2.13/network` у скрипті звірки може непомітно знищити базу IPAM?', a: 'WAPI обмежує відповідь 1000 обʼєктами; без `_paging=1` і циклу за `next_page_id` скрипт не побачить решту мереж і може помилково вважати їх видаленими.', difficulty: 'Principal' },
        { q: 'Як `func:nextavailableip` виключає колізії адрес при одночасному розгортанні VM?', a: 'Вибір і блокування наступної вільної адреси виконуються атомарно всередині єдиної транзакції на Grid Master під час `POST`.', difficulty: 'Senior' },
        { q: 'Навіщо в запитах читання WAPI задавати `_return_fields`?', a: 'Скорочує обсяг JSON та навантаження CPU/RAM на Grid Master, повертаючи лише потрібні поля.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Цикл пагінації WAPI та атомарний `nextavailableip`',
        objectives: ['Обробити `next_page_id`.', 'Виділити й видалити запис за `_ref`.'],
        steps: ['Витягніть записи через `_paging=1&_max_results=5`, створіть хост через `func:nextavailableip` та видаліть виключно за його `_ref`.']
      }
    },
    {
      title: 'Automatyzacja Infoblox: WAPI REST (`_paging`, `next_page_id`, `nextavailableip`), Ansible/Terraform DDI i atomowe rezerwacje',
      designBrief: 'Automatyzuj przydział IP i rekordów DNS przez Infoblox WAPI z bezpiecznym stronicowaniem (_paging=1 + _page_id), bezwyścigowym func:nextavailableip, uchwytami _ref oraz idempotentnym Terraformem/Ansible.',
      overview: 'Zapytania `GET /wapi/v2.13/record:host` bez **`_paging=1`** po cichu ucinają wynik na `1000` rekordach, niszcząc nocne uzgodnienia IPAM! Stosowanie **`_paging=1&_return_as_object=1`** z tokenem `next_page_id`, atomowego **`func:nextavailableip`** i jawnych pól `view`/`_return_fields` gwarantuje niezawodność CI/CD.',
      keyConcepts: [
        { term: 'Stronicowanie WAPI (`_paging=1`, `_return_as_object=1`, `next_page_id`)', detail: 'Obowiązkowa pętla po `_page_id=<token>` dla odczytu powyżej 1000 obiektów bez obcinania!' },
        { term: 'Atomowy przydział IP (`func:nextavailableip`)', detail: 'Eliminuje wyścigi równoległych pipeline’ów: NIOS blokuje i przydziela kolejny wolny IP w jednej transakcji `POST`.' },
        { term: 'Niezmienne uchwyty `_ref` i `_return_fields`', detail: 'Modyfikacje i kasowania kieruj przez `_ref`, a odczyty zawężaj przez `_return_fields`, odciążając Grid Mastera.' },
        { term: 'RBAC i integracja Terraform/Ansible', detail: 'Nadawaj wąskie role API tylko do docelowych stref/podsieci zamiast kluczy `Superuser`.' }
      ],
      architectureDetails: [
        'Obowiązkowe jawne podawanie `"view"` i `"network_view"` w każdym wywołaniu.',
        'Warunki wstępne i ostrzeżenie o ryzyku: unikaj `_max_results=-50000` na produkcyjnym GM (ryzyko wysycenia RAM `httpd`!) i chroń skrypty przed uciętymi wynikami.',
        'Grupowanie zmian DNS (`IXFR` bez zbędnych restartów `named`).',
        'Deterministyczny rollback: zapisuj zwrócone `_ref`, aby wycofać dokładnie wskazany obiekt przez `DELETE /wapi/v2.13/<_ref>` lub `terraform destroy -target`.'
      ],
      cliTitles: [
        'Bezpieczny eksport ze stronicowaniem WAPI i atomowy `POST func:nextavailableip`',
        'Idempotentny zasób Terraform Infoblox i precyzyjny rollback po `_ref`'
      ],
      expected: 'Simulated evidence (Przykładowa odpowiedź API): pierwsza strona zwraca `"next_page_id"`, a atomowy `POST` daje `201 Created` z unikalnym `_ref` w `view: Internal`.',
      comparisonTable: {
        title: 'Antywzorce vs dobre praktyki automatyzacji Infoblox WAPI',
        headers: ['Antywzorzec', 'Ukryta awaria', 'Praktyka produkcyjna'],
        rows: [
          ['Zwykłe `GET /record:a`', 'Po cichu ucina powyżej `1,000` wpisów', 'Zawsze `_paging=1&_return_as_object=1&_max_results=1000` + `_page_id`'],
          ['`GET free -> sleep -> POST`', 'Kolizje duplikatów w równoległych jobach', 'Atomowy **`func:nextavailableip:<cidr>`** w `POST`'],
          ['Pominięte `"view"`/`"network_view"`', 'Wpisy trafiają do złego Split View', 'Jawnie wymagaj `view` oraz `network_view`'],
          ['Klucz `Superuser` w CI/CD', 'Wyciek daje kontrolę nad całym Gridem', 'Ograniczona rola API tylko dla wybranych stref/podsieci']
        ]
      },
      troubleshooting: [
        { symptom: 'Nocny skrypt uzgadniający usunął poprawne podsieci po zobaczeniu tylko 1000 z 3400', causes: ['Zapytanie pomijało `_paging=1`, przez co WAPI ucięło odpowiedź na 1000 rekordach.'], resolution: ['Wdróż pętlę `while next_page_id` oraz bezpiecznik progu minimalnego przed kasowaniem.'] },
        { symptom: 'Równoległe potoki Terraform zgłaszają `IB.Data.Conflict: IP already in use`', causes: ['Wrapper wybierał wolne IP w osobnym `GET` zamiast `func:nextavailableip`.'], resolution: ['Przejdź na `func:nextavailableip` lub natywny `infoblox_ip_allocation`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego niestronicowane `GET /wapi/v2.13/network` potrafi zniszczyć bazę IPAM w skrypcie?', a: 'WAPI zwraca domyślnie maks. 1000 obiektów; bez `_paging=1` i iteracji po `next_page_id` skrypt nie widzi reszty sieci i może uznać je za skasowane.', difficulty: 'Principal' },
        { q: 'Jak `func:nextavailableip` zapobiega wyścigom przy równoległym tworzeniu VM?', a: 'Grid Master w jednej atomowej transakcji `POST` blokuje i zwraca kolejny wolny adres z podanej podsieci.', difficulty: 'Senior' },
        { q: 'Po co przekazywać `_return_fields` w zapytaniach odczytu WAPI?', a: 'Ogranicza rozmiar odpowiedzi JSON oraz obciążenie CPU/RAM Grid Mastera przy masowych eksportach.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Laboratorium: Pętla stronicowania WAPI i atomowy `nextavailableip`',
        objectives: ['Obsłużyć `next_page_id`.', 'Zarezerwować i usunąć wpis po `_ref`.'],
        steps: ['Pobierz obiekty z `_paging=1&_max_results=5`, utwórz rekord przez `func:nextavailableip` i usuń dokładnie po zwróconym `_ref`.']
      }
    }
  );

  // 14. svc-infoblox-bloxone-universal-ddi
  regTopic(
    'svc-infoblox-bloxone-universal-ddi',
    {
      title: 'Infoblox Universal DDI / BloxOne: Cloud Data Connector, контейнери NIOS-X і виживання філій',
      designBrief: 'Інтегруйте локальні NIOS Grids із хмарною площиною Universal DDI через Cloud Data Connector (CDC), розгортайте легкі контейнери NIOS-X DFP у філіях/хмарах та ізолюйте перехресні IP Spaces.',
      overview: '**Infoblox Universal DDI (BloxOne)** обʼєднує традиційний локальний **NIOS Grid** із хмарним керуванням `csp.infoblox.com` через **`CDC` (`Cloud Data Connector`)**, легкі контейнерні сервери **`NIOS-X`** та автоматичне виявлення підмереж AWS/Azure/GCP, зберігаючи при цьому автономне виживання філії без WAN.',
      keyConcepts: [
        { term: 'Локальний NIOS Grid проти хмарних нод `NIOS-X`', detail: 'NIOS тримає великі ядра ЦОД; `NIOS-X` запускає легкий контейнер DNS/DHCP/DFP у філіях чи VPC.' },
        { term: 'Cloud Data Connector (`CDC`) і Cloud Discovery', detail: '`CDC` синхронізує NIOS Grid із хмарним порталом (`TLS 443`), а Discovery імпортує AWS Route53 та Azure Private DNS.' },
        { term: 'DNS Forwarding Proxy (`DFP`) для форензики', detail: 'Без внутрішнього `NIOS-X DFP` запити клієнтів за NAT гублять свої реальні внутрішні IP у SIEM/Threat Defense!' },
        { term: 'Автономне виживання філії (`Local Survivability`)', detail: 'При втраті інтернету локальний `NIOS-X` продовжує обслуговувати локальний DNS і DHCP.' }
      ],
      architectureDetails: [
        'Збереження внутрішньої атрибуції клієнта через `EDNS0` метадані `NIOS-X DFP`.',
        'Передумови та попередження про ризик: ізолюйте знайдені хмарні dev/sandbox VPC в окремих **`IP Spaces`**, інакше вони викличуть колізії зі штатною корпоративною мережею `10.x`!',
        'Виключайте вихідний трафік `NIOS-X`/`CDC` до `*.infoblox.com:443` зі сторонньої SSL-інспекції (mTLS Join Token!).',
        'Детермінований відкат: запускайте `CDC` і Cloud Discovery спершу в режимі лише читання, лишаючи резервний Option 6 на центральний NIOS Anycast.'
      ],
      cliTitles: [
        'Перевірка контейнера `NIOS-X`, виходу mTLS та локального `DFP` DNS',
        'Запит уніфікованих підмереж IPAM через Universal DDI REST API'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `docker ps` підтверджує здоровий `bloxone-dfp`/`nios-x`, хмарний API повертає локальні й AWS/Azure підмережі в окремих IP Spaces, а філія переживає ізоляцію WAN.',
      comparisonTable: {
        title: 'Порівняння класичного NIOS Grid і Universal DDI (`NIOS-X`)',
        headers: ['Критерій', 'Локальний NIOS Grid', 'Universal DDI (`NIOS-X`)'],
        rows: [
          ['Площина керування', 'Власний **Grid Master** у ЦОД', 'Хмарна SaaS-панель (`csp.infoblox.com`)'],
          ['Форм-фактор', 'Потужні VM / апаратні модулі', 'Легкі контейнери / мікро-VM у філії/хмарі'],
          ['Форензика клієнтських IP', 'Пряма видимість усередині мережі', 'Вимагає **`DFP`** проти маскування NAT'],
          ['Хмарне виявлення IPAM', 'Через зовнішні модулі WAPI', 'Вбудована синхронізація AWS/Azure/GCP']
        ]
      },
      troubleshooting: [
        { symptom: 'Новий контейнер `NIOS-X` завис у `Pending Join` і не отримує політик', causes: ['Периметровий фаєрвол застосував SSL Decryption до `TCP 443` у бік `*.infoblox.com`, зламавши mTLS Join Token!'], resolution: ['Додайте вузол `NIOS-X` у `No SSL Inspection` для `*.infoblox.com` і звірте NTP.'] },
        { symptom: 'Хмарний Threat Defense показує в усіх інцидентах філії лише один публічний IP роутера', causes: ['Клієнти шлють DNS напряму крізь NAT замість внутрішнього **NIOS-X DFP**.'], resolution: ['Переведіть Option 6 філії на локальний `NIOS-X DFP`.'] }
      ],
      interviewQA: [
        { q: 'Навіщо при переході філії на BloxOne / Universal DDI ставити всередині локальний **`NIOS-X` DFP**?', a: 'Без внутрішнього DFP маршрутизатор NATить усіх користувачів за одним публічним IP і SOC втрачає видимість зараженої станції `10.x`; DFP додає EDNS0-атрибути та забезпечує локальне кешування при збої WAN.', difficulty: 'Principal' },
        { q: 'Як **Cloud Data Connector (`CDC`)** поєднує локальний NIOS Grid із хмарним керуванням?', a: 'Передає телеметрію DNS і метадані IPAM із локального Grid у хмару поверх вихідного TLS 443 без заміни центральних NIOS-пристроїв.', difficulty: 'Senior' },
        { q: 'Який конфлікт виникає при імпорті хмарних AWS/Azure VPC в один `IP Space` із корпоративною мережею?', a: 'Пісочниці часто мають перетин `10.0.0.0/16` з філіями — їх треба розділяти в окремі `IP Spaces`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка DFP і розділення хмарних IP Spaces',
        objectives: ['Оглянути маршрутизацію `127.0.0.1` DFP та ізольовані IP Spaces.'],
        steps: ['Перевірте REST `ip_space`, вихідний порт `443` без SSL-інспекції та `dig @127.0.0.1`.']
      }
    },
    {
      title: 'Infoblox Universal DDI / BloxOne: Cloud Data Connector, kontenery NIOS-X i przeżywalność oddziałów',
      designBrief: 'Łącz lokalne NIOS Grids z chmurowym Universal DDI przez Cloud Data Connector (CDC), wdrażaj lekkie kontenery NIOS-X DFP w oddziałach/chmurach oraz izoluj kolizyjne IP Spaces.',
      overview: '**Infoblox Universal DDI (BloxOne)** spina klasyczne lokalne **NIOS Grid** z chmurą `csp.infoblox.com` za pomocą **`CDC` (`Cloud Data Connector`)**, lekkich kontenerów **`NIOS-X`** oraz automatycznego odkrywania AWS/Azure/GCP przy zachowaniu autonomii oddziału bez WAN.',
      keyConcepts: [
        { term: 'Lokalny NIOS Grid vs chmurowe węzły `NIOS-X`', detail: 'NIOS obsługuje ciężki rdzeń DC; `NIOS-X` dostarcza lekkie kontenery DNS/DHCP/DFP w oddziałach i chmurze.' },
        { term: 'Cloud Data Connector (`CDC`) i Cloud Discovery', detail: '`CDC` synchronizuje NIOS Grid z portalem (`TLS 443`), a Discovery pobiera strefy Route53 i Azure Private DNS.' },
        { term: 'DNS Forwarding Proxy (`DFP`) dla śledzenia hostów', detail: 'Bez lokalnego `NIOS-X DFP` ruch DNS za brzegowym NAT-em gubi wewnętrzne adresy IP w logach SIEM/Threat Defense!' },
        { term: 'Lokalna przeżywalność oddziału (`Local Survivability`)', detail: 'Po utracie Internetu lokalny `NIOS-X` nadal wydaje dzierżawy DHCP i rozwiązuje lokalne strefy DNS.' }
      ],
      architectureDetails: [
        'Zachowanie widoczności IP klientów przez metadane `EDNS0` w `NIOS-X DFP`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: izoluj odkrywane piaskownice AWS/Azure w osobnych **`IP Spaces`**, inaczej zderzą się z korporacyjnym `10.x`!',
        'Wykluczaj wychodzący ruch `NIOS-X`/`CDC` do `*.infoblox.com:443` spod inspekcji SSL (mTLS Join Token!).',
        'Deterministyczny rollback: uruchamiaj `CDC` i Discovery najpierw w trybie tylko do odczytu, zachowując zapasowe Option 6 na główny Anycast NIOS.'
      ],
      cliTitles: [
        'Kontrola kontenera `NIOS-X`, wyjścia mTLS i lokalnego `DFP` DNS',
        'Odpytanie zunifikowanych podsieci IPAM przez Universal DDI REST API'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `docker ps` potwierdza zdrowy `bloxone-dfp`/`nios-x`, API chmurowe pokazuje lokalne i chmurowe podsieci w osobnych IP Spaces, a oddział działa podczas odcięcia WAN.',
      comparisonTable: {
        title: 'Porównanie klasycznego NIOS Grid i Universal DDI (`NIOS-X`)',
        headers: ['Wymiar', 'Lokalny NIOS Grid', 'Universal DDI (`NIOS-X`)'],
        rows: [
          ['Płaszczyzna sterowania', 'Własny **Grid Master** w DC', 'Chmurowy SaaS (`csp.infoblox.com`)'],
          ['Zasoby / Forma', 'Wydajne VM / urządzenia', 'Lekkie kontenery / mikro-VM w oddziale/chmurze'],
          ['Widoczność IP klientów', 'Bezpośrednia w sieci wewnętrznej', 'Wymaga **`DFP`** przeciwko ukrywaniu za NAT'],
          ['Odkrywanie IPAM w chmurze', 'Przez wtyczki WAPI', 'Wbudowana synchronizacja AWS/Azure/GCP']
        ]
      },
      troubleshooting: [
        { symptom: 'Nowy kontener `NIOS-X` wisi w stanie `Pending Join`', causes: ['Zapora obwodowa zastosowała SSL Decryption na `TCP 443` do `*.infoblox.com`, psując mTLS Join Token!'], resolution: ['Dodaj host `NIOS-X` do wykluczenia `No SSL Inspection` dla `*.infoblox.com` i sprawdź NTP.'] },
        { symptom: 'Threat Defense raportuje z oddziału wyłącznie jeden publiczny IP routera', causes: ['Stacje wysyłały DNS przez NAT zamiast przez wewnętrzny **NIOS-X DFP**.'], resolution: ['Ustaw w Option 6 oddziału adres lokalnego `NIOS-X DFP`.'] }
      ],
      interviewQA: [
        { q: 'Po co w oddziale wdraża się lokalny **`NIOS-X` DFP** przy migracji do BloxOne / Universal DDI?', a: 'Bez DFP router NAT ukrywa prawdziwe adresy stacji roboczych `10.x` pod jednym IP wyjściowym; DFP wstrzykuje metadane EDNS0 dla SOC i buforuje DNS przy awarii WAN.', difficulty: 'Principal' },
        { q: 'Jak **Cloud Data Connector (`CDC`)** spina lokalny NIOS Grid z chmurą?', a: 'Przesyła telemetrię DNS oraz dane IPAM z Gridu przez wychodzący TLS 443 bez likwidacji lokalnych serwerów NIOS.', difficulty: 'Senior' },
        { q: 'Jaki błąd wynika z wrzucenia środowisk testowych AWS/Azure do głównego `IP Space` firmy?', a: 'Piaskownice powielają adresację `10.0.0.0/16`, powodując kolizje CIDR — należy izolować je w osobnych `IP Spaces`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt DFP i separacji chmurowych IP Spaces',
        objectives: ['Sprawdzić ruch `127.0.0.1` DFP i rozdzielone IP Spaces.'],
        steps: ['Odpytaj REST `ip_space`, zweryfikuj port `443` bez SSL-inspekcji i wykonaj `dig @127.0.0.1`.']
      }
    }
  );

  // 15. svc-infoblox-msad-dns-integration
  regTopic(
    'svc-infoblox-msad-dns-integration',
    {
      title: 'Співіснування DNS: делегування Active Directory (`_msdcs`) проти Infoblox Master із `GSS-TSIG`',
      designBrief: 'Поєднуйте Infoblox NIOS з Active Directory DNS без руйнування Kerberos/Netlogon SRV, порівнюйте Subzone Delegation, Stub Zones та GSS-TSIG і виключайте циклічні петлі форвардерів.',
      overview: 'Розрив корпоративного DNS між **Microsoft Active Directory (`_msdcs`)** та **Infoblox NIOS** — часте джерело збоїв домен-джойну й Kerberos. Найчистіша модель — тримати `corp.example` на NIOS із **делегуванням підзони `_msdcs.corp.example`** на DC (або Stub Zones), уникаючи циклічного пересилання `AD <-> Infoblox`.',
      keyConcepts: [
        { term: 'Патерн 1: NIOS корінь + делегування `_msdcs` / `ad.` на DC', detail: 'Найчистіша схема: користувачі запитують Anycast Infoblox, а AD-локатор (`_msdcs`) делеговано (`NS` + Glue `A`) на контролери домену.' },
        { term: 'Патерн 2: AD тримає корінь + Stub Zone на Infoblox', detail: 'Infoblox підтягує `NS` через **Stub Zone** або **Secondary IXFR**, поки AD форвардить інтернет *на* Infoblox (ніколи навпаки!).' },
        { term: 'Патерн 3: Повний перенос AD-зон на NIOS + **`GSS-TSIG`**', detail: 'Потребує приєднання DNS-членів Infoblox до домену через **Kerberos Keytab** та синхронності NTP `< 5 хв`.' },
        { term: 'Циклічна петля форвардерів (`AD <-> Infoblox`)', detail: 'Взаємне пересилання однієї зони навантажує CPU обох серверів до 100% і видає `SERVFAIL`.' }
      ],
      architectureDetails: [
        'Чому втрата делегування `_msdcs` ламає AD-реплікацію і Kerberos.',
        'Передумови та попередження про ризик: перед міграцією AD-зони на NIOS зробіть `dnscmd /ZoneExport`, налаштуйте ротацію Keytab/NTP і перевірте політику DDNS DHCP Option 81.',
        'Перевага **Stub Zone** над статичним Conditional Forwarder (автоматично бачить нові DC IP).',
        'Детермінований відкат: тримайте експорт Windows DNS готовим для миттєвого повернення `NS`/forwarder на контролерах домену.'
      ],
      cliTitles: [
        'Перевірка AD `_msdcs` SRV-записів і резервний експорт зони Windows AD',
        'Контроль синхронізації NTP і Kerberos `GSS-TSIG` у NIOS'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `_ldap._tcp.dc._msdcs.corp.example` повертає всі DC через `10.255.53.53`, `show ntp` показує `< 50ms` розбіжності з AD PDC, а `update denied` у логах відсутній.',
      comparisonTable: {
        title: 'Схеми інтеграції Infoblox NIOS та Active Directory DNS',
        headers: ['Модель', 'Володіння зоною', 'Складність підтримки', 'Операційний ризик'],
        rows: [
          ['NIOS + делегування `_msdcs` на AD', 'NIOS: `corp.example`; AD: `_msdcs`/`ad.`', 'Низька-середня (найчистіша межа)', 'Потребує коректних `NS` + Glue для `_msdcs`'],
          ['AD Primary + NIOS Stub/Secondary', 'AD: `corp.example`; NIOS кешує Anycast', 'Низька (без правок AD)', 'Заборонено взаємне пересилання (`Loop!`)'],
          ['100% NIOS + `GSS-TSIG`', 'NIOS хостить усі зони AD', 'Висока (Keytab + DDNS + NTP скрізь)', 'Прострочений Keytab або зсув `> 5хв` блокує оновлення SRV!']
        ]
      },
      troubleshooting: [
        { symptom: 'Робочі станції не можуть приєднатися до домену після переводу DHCP Option 6 на Infoblox', causes: ['Infoblox не делегував `_msdcs.corp.example` на DC (`NXDOMAIN` для SRV-локатора).'], resolution: ['Додайте NS-делегування з Glue-адресами DC або Stub Zone для `_msdcs.corp.example`.'] },
        { symptom: 'І AD DNS, і Infoblox на 100% CPU, а неіснуючі імена повертають `SERVFAIL` із затримкою 5с', causes: ['**Циклічна петля форвардерів**: AD форвардить на Infoblox, а Infoblox — ту саму зону назад на AD.'], resolution: ['Встановіть односпрямовану ієрархію (AD зовнішнє `* -> Infoblox`; Infoblox зовнішнє -> Root Hints).'] }
      ],
      interviewQA: [
        { q: 'Чому переведення ноутбуків на Infoblox DNS часто ламає AD Domain Join без налаштування `_msdcs`?', a: 'Windows шукає контролери домену суворо через SRV-записи у підзоні `_msdcs` (`_ldap._tcp.dc._msdcs...`); без делегування чи Stub Zone Infoblox відповідає `NXDOMAIN`.', difficulty: 'Principal' },
        { q: 'Як виникає циклічна петля пересилання DNS між Active Directory і Infoblox?', a: 'Коли AD пересилає невідомі запити на Infoblox, а Infoblox одночасно має форвардер тієї ж корпоративної зони назад на AD без власних авторитативних записів.', difficulty: 'Senior' },
        { q: 'Що ламає динамічні оновлення **`GSS-TSIG`** в Infoblox для хостів Windows?', a: 'Прострочений Kerberos Keytab на DNS-члені або зсув NTP понад `5 хвилин` відносно контролера домену.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка `_msdcs` SRV та виявлення циклів',
        objectives: ['Отримати SRV-записи AD через Anycast.', 'Перевірити відсутність зворотного форвардера.'],
        steps: ['Протестуйте `Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.corp.example` через VIP Infoblox і звірте таблицю форвардерів.']
      }
    },
    {
      title: 'Koegzystencja DNS: delegacja Active Directory (`_msdcs`) vs Infoblox Master z `GSS-TSIG`',
      designBrief: 'Integruj Infoblox NIOS z Active Directory DNS bez psucia rekordów SRV Kerberos/Netlogon, porównuj delegację podstref, Stub Zones oraz GSS-TSIG i eliminuj pętle przekierowań.',
      overview: 'Podział DNS między **Microsoft Active Directory (`_msdcs`)** a **Infoblox NIOS** jest częstym źródłem awarii logowania i Kerberosa. Najczystszy wzorzec to utrzymywanie `corp.example` na NIOS z **delegacją `_msdcs.corp.example`** do kontrolerów domeny (lub Stub Zones), bez zapętlonego przekazywania `AD <-> Infoblox`.',
      keyConcepts: [
        { term: 'Wzorzec 1: NIOS rodzic + delegacja `_msdcs` / `ad.` na DC', detail: 'Najczystsze rozwiązanie: hosty pytają Anycast Infoblox, a lokalizator AD (`_msdcs`) jest delegowany (`NS` + Glue `A`) na kontrolery domeny.' },
        { term: 'Wzorzec 2: AD utrzymuje strefę + Stub Zone na Infoblox', detail: 'Infoblox pobiera aktualne `NS` przez **Stub Zone** lub **Secondary IXFR**, podczas gdy AD wysyła ruch zewnętrzny *do* Infoblox (nigdy odwrotnie!).' },
        { term: 'Wzorzec 3: Pełna migracja stref AD do NIOS + **`GSS-TSIG`**', detail: 'Wymaga dołączenia członków DNS Infoblox do domeny przez **Kerberos Keytab** oraz zgodności NTP `< 5 min`.' },
        { term: 'Cykl przekierowań DNS (`AD <-> Infoblox`)', detail: 'Wzajemne forwardery tej samej strefy wysycają CPU obu serwerów do 100% i zwracają `SERVFAIL`.' }
      ],
      architectureDetails: [
        'Dlaczego brak delegacji `_msdcs` przerywa replikację AD i Kerberosa.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed migracją strefy AD wykonaj `dnscmd /ZoneExport`, skonfiguruj rotację Keytab/NTP oraz politykę DDNS w DHCP Option 81.',
        'Przewaga **Stub Zone** nad statycznym Conditional Forwarderem (automatyczne wykrywanie nowych DC).',
        'Deterministyczny rollback: zachowaj eksport strefy Windows DNS do szybkiego przywrócenia `NS`/forwardera na kontrolerach domeny.'
      ],
      cliTitles: [
        'Weryfikacja rekordów AD `_msdcs` SRV oraz eksport zapasowy strefy Windows AD',
        'Kontrola czasu NTP i Kerberos `GSS-TSIG` w NIOS'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): `_ldap._tcp.dc._msdcs.corp.example` zwraca wszystkie DC z `10.255.53.53`, `show ntp` wykazuje `< 50ms` odchyłki od PDC, a w logach brak `update denied`.',
      comparisonTable: {
        title: 'Wzorce integracji Infoblox NIOS i Active Directory DNS',
        headers: ['Model', 'Własność strefy', 'Złożoność utrzymania', 'Ryzyko operacyjne'],
        rows: [
          ['NIOS + delegacja `_msdcs` do AD', 'NIOS: `corp.example`; AD: `_msdcs`/`ad.`', 'Niska-średnia (najczytelniejszy podział)', 'Wymaga poprawnych rekordów `NS` + Glue dla `_msdcs`'],
          ['AD Primary + NIOS Stub/Secondary', 'AD: `corp.example`; NIOS serwuje Anycast', 'Niska (bez zmian w AD)', 'Zakaz wzajemnego forwardera (`Pętla!`)'],
          ['100% NIOS + `GSS-TSIG`', 'NIOS utrzymuje wszystkie strefy AD', 'Wysoka (Keytab + DDNS + NTP wszędzie)', 'Wygasły Keytab lub skok czasu `> 5 min` blokuje wpisy SRV!']
        ]
      },
      troubleshooting: [
        { symptom: 'Stacje robocze nie mogą dołączyć do domeny po zmianie DHCP Option 6 na Infoblox', causes: ['Infoblox nie posiadał delegacji `_msdcs.corp.example` do kontrolerów domeny (`NXDOMAIN` dla SRV).'], resolution: ['Skonfiguruj delegację NS (z Glue IP DC) lub Stub Zone dla `_msdcs.corp.example`.'] },
        { symptom: 'Oba serwery AD DNS i Infoblox mają 100% CPU, a nieznane nazwy zwracają `SERVFAIL` po 5s', causes: ['**Pętla forwarderów**: AD kierował do Infoblox, a Infoblox kierował tę samą strefę z powrotem do AD.'], resolution: ['Ustanów jednokierunkową hierarchię (AD zewnętrzne `* -> Infoblox`; Infoblox zewnętrzne -> Root Hints).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego wskazanie stacjom Infoblox DNS często psuje AD Domain Join bez konfiguracji `_msdcs`?', a: 'Windows lokalizuje kontrolery domeny wyłącznie przez rekordy SRV w podstrefie `_msdcs` (`_ldap._tcp.dc._msdcs...`); bez delegacji lub Stub Zone Infoblox zwraca `NXDOMAIN`.', difficulty: 'Principal' },
        { q: 'Jak dochodzi do pętli przekierowań DNS między Active Directory a Infoblox?', a: 'Gdy AD przekazuje nieznane zapytania na zewnątrz do Infoblox, a Infoblox jednocześnie przekazuje tę samą strefę z powrotem do AD bez posiadania własnych rekordów.', difficulty: 'Senior' },
        { q: 'Co zatrzymuje dynamiczne aktualizacje **`GSS-TSIG`** w Infoblox dla stacji Windows?', a: 'Wygasły Kerberos Keytab na członku DNS albo rozjazd zegara NTP powyżej `5 minut` względem kontrolera domeny.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Test delegacji `_msdcs` SRV i eliminacja pętli przekierowań',
        objectives: ['Pobrać rekordy SRV AD przez Anycast.', 'Sprawdzić brak pętli zwrotnej na forwarderach.'],
        steps: ['Wywołaj `Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.corp.example` przez VIP Infoblox i zweryfikuj tabele forwarderów.']
      }
    }
  );

  // 16. svc-infoblox-tshoot-dig-grid-sync
  regTopic(
    'svc-infoblox-tshoot-dig-grid-sync',
    {
      title: 'Діагностика Infoblox: `show status`, збої трансферу зон (`AXFR`/`IXFR`) та захоплення пакетів `set traffic_capture`',
      designBrief: 'Усувайте збої реплікації зон (розбіжність SOA Serial, помилки часу TSIG, закритий TCP/53), збирайте pcap у CLI через set traffic_capture і виправляйте помилки завантаження named.',
      overview: 'Коли зовнішній Secondary DNS не отримує оновлень, причина майже завжди в **`TCP/53`** (NOTIFY іде по `UDP/53`, а `AXFR`/`IXFR` — по `TCP/53`!), **нижчому SOA Serial** чи **зсуві годинника TSIG (`BADTIME`)**. А вбудований **`set traffic_capture`** знімає дамп прямо з консолі NIOS без root-доступу.',
      keyConcepts: [
        { term: 'Невідповідність SOA Serial та блокування `TCP/53`', detail: 'Перевіряйте `dig SOA` на всіх серверах; нижчий серійний номер на Master не змусить Secondary оновитися!' },
        { term: 'Вбудований сніфер `set traffic_capture` у NIOS', detail: '`set traffic_capture on port lan1 duration 120 filter \'port 53 or port 67\'` (статус: `show traffic_capture_status`, потребує `>= 500 MB`, ліміт `1 GB`) — вимикайте через `set traffic_capture off`!' },
        { term: 'Небезпека `DNS Query Logging` при 50k+ QPS', detail: 'Постійне текстове логування на диск при 50k+ QPS кладе диски й підвищує латентність `named`; використовуйте тимчасовий `set traffic_capture`.' },
        { term: 'Помилка `CNAME` в корені зони (Zone Apex)', detail: 'Один `CNAME` в апексі (`corp.example`) поруч із `SOA`/`NS` порушує RFC 1034 і зупиняє завантаження зони в `named`!' }
      ],
      architectureDetails: [
        'Чому RFC 1034 забороняє `CNAME` у корені зони.',
        'Передумови та попередження про ризик: контролюйте `>= 500 MB` диска й обмежуйте `duration` у `set traffic_capture`, не вмикайте постійний `Log Queries` на високонавантажених резолверах.',
        'Чутливість `TSIG` до часового зсуву `> 300s` (`BADTIME`).',
        'Детермінований відкат: тримайте CSV/WAPI бекап зони перед імпортом, видаляйте невалідний `CNAME` в апексі та звіряйте зростання `SOA Serial`.'
      ],
      cliTitles: [
        'Обмежений дамп `set traffic_capture` і аналіз статусу Grid (`show status` / `named`) у NIOS',
        'Порівняння `SOA Serial` між Primary і Secondary та тест `TCP/53 AXFR`'
      ],
      expected: 'Simulated evidence (Приклад базової лінії): `SOA` серійні номери збігаються на `10.10.53.10` і `10.20.53.10`, `set traffic_capture` фіксує успішний `TCP/53 IXFR`, а `/var/log/syslog` без помилок `named`.',
      comparisonTable: {
        title: 'Діагностичні інструменти Infoblox',
        headers: ['Команда', 'Де виконується', 'Що перевіряє', 'Застереження'],
        rows: [
          ['`show status` і `show db_replication`', 'NIOS Admin CLI', 'Статус Grid/HA і черга БД GM <-> Member', 'Безпечна (Read-Only)'],
          ['`set traffic_capture on port lan1 ...`', 'NIOS Admin CLI', 'Живий `.cap` (`<= 1 GB`) DNS/DHCP/Anycast', 'Потребує `>= 500 MB`; зупиняйте `set traffic_capture off`'],
          ['`dig @<ip> <zone> SOA`', 'Робоча станція', 'Збіг SOA Serial по серверах', 'Безпечна (Read-Only)'],
          ['`dig @<ip> <zone> AXFR +tcp`', 'Авторизований Secondary', 'Доступність `TCP/53`, ACL або TSIG', 'Поверне відмову, якщо IP хоста не в ACL']
        ]
      },
      troubleshooting: [
        { symptom: 'Secondary DNS не оновлюється попри `NOTIFY` від Infoblox', causes: ['Фаєрвол пропустив `UDP/53` NOTIFY, але закрив **`TCP/53`** для `AXFR`/`IXFR` (або зсув TSIG > 300с).'], resolution: ['Дозвольте `TCP/53`, перевірте `BADTIME` у syslog та `show ntp`.'] },
        { symptom: 'Помилка `DNS service failed to reload` після імпорту зони', causes: ['Файл містив недопустимий `CNAME` у корені зони чи синтаксичну помилку.'], resolution: ['Перевірте `show log syslog | grep named`, виправте запис і перезапустіть DNS-сервіс.'] }
      ],
      interviewQA: [
        { q: 'Чому DNS **NOTIFY** доходить до зовнішнього Secondary, а сам трансфер `IXFR`/`AXFR` зависає?', a: 'NOTIFY працює по `UDP/53`, а трансфери зон `AXFR`/`IXFR` — по `TCP/53`; якщо ACL пропустив лише UDP, трансфер вмирає по таймауту.', difficulty: 'Senior' },
        { q: 'Чому вмикати постійний `DNS Query Logging` на 60k-QPS Infoblox небезпечно?', a: 'Запис 60 тис. рядків за секунду на локальний диск перевантажує IOPS та CPU, гальмуючи відповіді `named`. Беріть тимчасовий `set traffic_capture` або потоковий експорт.', difficulty: 'Principal' },
        { q: 'Що трапиться після відновлення бекапу зони, чий **SOA Serial** менший за поточний на Secondary?', a: 'Secondary побачить менше число й відмовиться забирати старішу на його думку зону, поки ви не піднімете SOA Serial вище поточного.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Захват `TCP/53` IXFR і виправлення застарілого SOA Serial',
        objectives: ['Виконати `set traffic_capture` безпечно в NIOS CLI.', 'Усунути відмову Secondary при меншому SOA Serial.'],
        steps: ['Порівняйте `SOA`, зніміть обмежений `set traffic_capture on port lan1 duration 120` під час оновлення запису (`port 53`), вимкніть `set traffic_capture off` і перевірте синхронний `SOA Serial`.']
      }
    },
    {
      title: 'Diagnostyka operacyjna Infoblox: `show status`, błędy transferu stref (`AXFR`/`IXFR`) i `set traffic_capture`',
      designBrief: 'Rozwiązuj błędy transferu stref (rozbieżny SOA Serial, przesunięcie zegara TSIG, zablokowany TCP/53), wykonuj zrzuty pcap w CLI przez set traffic_capture i usuwaj błędy ładowania named.',
      overview: 'Gdy zewnętrzny Secondary DNS nie pobiera zmian, powodem niemal zawsze jest **`TCP/53`** (`NOTIFY` leci po `UDP/53`, a `AXFR`/`IXFR` po `TCP/53`!), **niższy SOA Serial** lub **błąd zegara TSIG (`BADTIME`)**. Natomiast wbudowane **`set traffic_capture`** zrzuca pakiety wprost z konsoli NIOS bez powłoki root.',
      keyConcepts: [
        { term: 'Niezgodny SOA Serial i blokada `TCP/53`', detail: 'Porównuj `dig SOA` na wszystkich serwerach; mniejszy numer seryjny na Primary nie wymusi aktualizacji na Secondary!' },
        { term: 'Wbudowany sniffer `set traffic_capture` w NIOS', detail: '`set traffic_capture on port lan1 duration 120 filter \'port 53 or port 67\'` (status: `show traffic_capture_status`, wymaga `>= 500 MB`, limit `1 GB`) — zatrzymuj przez `set traffic_capture off`!' },
        { term: 'Pułapka wydajnościowa `DNS Query Logging` przy 50k+ QPS', detail: 'Ciągły zapis dziesiątek tysięcy zapytań na sekundę na dysk dławi IOPS i spowalnia `named`; używaj doraźnego `set traffic_capture`.' },
        { term: 'Błąd `CNAME` w wierzchołku strefy (Zone Apex)', detail: 'Przypadkowy `CNAME` na szczycie strefy (`corp.example`) obok `SOA`/`NS` łamie RFC 1034 i zatrzymuje wczytanie strefy przez `named`!' }
      ],
      architectureDetails: [
        'Dlaczego RFC 1034 zabrania `CNAME` w wierzchołku strefy.',
        'Warunki wstępne i ostrzeżenie o ryzyku: sprawdź `>= 500 MB` miejsca i ogranicz `duration` w `set traffic_capture`; nie włączaj ciągłego `Log Queries` na mocno obciążonych resolverach.',
        'Wrażliwość `TSIG` na rozjazd zegara `> 300s` (`BADTIME`).',
        'Deterministyczny rollback: zachowuj kopię CSV/WAPI strefy przed importem, usuń błędny `CNAME` w apexie i sprawdź przyrost `SOA Serial`.'
      ],
      cliTitles: [
        'Ograniczony zrzut `set traffic_capture` oraz analiza statusu Grid (`show status` / `named`) w NIOS',
        'Porównanie `SOA Serial` między Primary a Secondary i test `TCP/53 AXFR`'
      ],
      expected: 'Simulated evidence (Przykładowy punkt odniesienia): numery `SOA` są identyczne na `10.10.53.10` i `10.20.53.10`, `set traffic_capture` potwierdza udany `TCP/53 IXFR`, a `/var/log/syslog` nie zawiera błędów `named`.',
      comparisonTable: {
        title: 'Narzędzia diagnostyczne Infoblox',
        headers: ['Polecenie', 'Gdzie uruchamiane', 'Co izoluje', 'Zastrzeżenie'],
        rows: [
          ['`show status` i `show db_replication`', 'NIOS Admin CLI', 'Status Grid/HA i opóźnienie GM <-> Member', 'Bezpieczne (Read-Only)'],
          ['`set traffic_capture on port lan1 ...`', 'NIOS Admin CLI', 'Zrzut `.cap` (`<= 1 GB`) na żywo z DNS/DHCP/BGP', 'Wymaga `>= 500 MB`; zatrzymaj (`set traffic_capture off`)'],
          ['`dig @<ip> <zone> SOA`', 'Stacja admina', 'Rozbieżny SOA Serial między serwerami', 'Bezpieczne (Read-Only)'],
          ['`dig @<ip> <zone> AXFR +tcp`', 'Autoryzowany Secondary', 'Blokada `TCP/53`, ACL lub zegar TSIG', 'Odrzuci nieuprawniony IP w ACL']
        ]
      },
      troubleshooting: [
        { symptom: 'Secondary DNS nie aktualizuje się mimo otrzymywania `NOTIFY` z Infoblox', causes: ['Firewall przepuścił `UDP/53` NOTIFY, lecz zablokował **`TCP/53`** dla `AXFR`/`IXFR` (lub zegar TSIG > 300s).'], resolution: ['Otwórz `TCP/53`, sprawdź `BADTIME` w syslogu oraz `show ntp`.'] },
        { symptom: 'Alarm `DNS service failed to reload` po imporcie pliku strefy', causes: ['Plik zawierał niedozwolony rekord `CNAME` w wierzchołku strefy lub błąd składniowy.'], resolution: ['Sprawdź `show log syslog | grep named`, usuń błędny wpis i zrestartuj usługę DNS.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego pakiety DNS **NOTIFY** dochodzą do zewnętrznego Secondary, a sam transfer `IXFR`/`AXFR` zawodzi?', a: 'NOTIFY działa po `UDP/53`, natomiast transfery stref `AXFR`/`IXFR` używają `TCP/53`; gdy ACL zezwala tylko na UDP, transfer wygasa.', difficulty: 'Senior' },
        { q: 'Dlaczego stałe włączenie `DNS Query Logging` na 60k-QPS Infobloxie bywa niebezpieczne?', a: 'Synchroniczny zapis 60 tys. linii na sekundę wysyca IOPS dysku i CPU, zwiększając opóźnienia odpowiedzi `named`. Używaj tymczasowego `set traffic_capture` lub eksportu strumieniowego.', difficulty: 'Principal' },
        { q: 'Co stanie się po odtworzeniu starszej kopii strefy, której **SOA Serial** jest mniejszy niż na serwerach Secondary?', a: 'Secondary uzna, że ma nowszą wersję strefy i odmówi pobrania danych z Primary, dopóki nie podbijesz SOA Serial powyżej aktualnej wartości.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Laboratorium: Zrzut `TCP/53` IXFR i naprawa niższego SOA Serial',
        objectives: ['Bezpiecznie uruchomić `set traffic_capture` w NIOS CLI.', 'Rozwiązać odmowę Secondary przy niższym SOA Serial.'],
        steps: ['Porównaj `SOA`, wykonaj krótki `set traffic_capture on port lan1 duration 120` podczas dodania rekordu (`port 53`), zatrzymaj `set traffic_capture off` i potwierdź zgodny `SOA Serial`.']
      }
    }
  );
})();
