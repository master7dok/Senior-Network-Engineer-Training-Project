// Localized Batch 4C additions under services (16 Edge CDN/WAN, Netskope CASB/SSE & BlueCat DDI topics)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, Terraform HCL, curl/dig/nsdiag/openapi syntax, protocol names, and acronyms remain strictly in English.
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

  const regCat = (id, ukCat, plCat) => {
    ensureVendor('uk', 'services').categories[id] = ukCat;
    ensureVendor('pl', 'services').categories[id] = plCat;
  };

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'services').subcategories[id] = ukSub;
    ensureVendor('pl', 'services').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'services').topics[id] = ukTopic;
    ensureVendor('pl', 'services').topics[id] = plTopic;
  };

  regCat(
    'cdn-edge-cloudflare-akamai',
    {
      name: 'Edge Security, CDN та Anycast WAN (Cloudflare й Akamai)',
      summary: 'Anycast BGP-проксі, Cloudflare SSL Strict/mTLS, тунелі cloudflared/WARP і Magic WAN 1360-byte MSS, WAF GitOps, Akamai Property Manager, Origin Shield, SureRoute, GTM та App & API Protector.'
    },
    {
      name: 'Edge Security, CDN i Anycast WAN (Cloudflare oraz Akamai)',
      summary: 'Proxy Anycast BGP, Cloudflare SSL Strict/mTLS, tunele cloudflared/WARP i Magic WAN 1360-byte MSS, WAF GitOps, Akamai Property Manager, Origin Shield, SureRoute, GTM i App & API Protector.'
    }
  );

  regCat(
    'sse-casb-netskope',
    {
      name: 'Хмарна безпека та CASB / SSE (Netskope NewEdge)',
      summary: 'Повний стек Netskope NewEdge, клієнтське та філіальне перенаправлення (NSClient/IPsec/GRE), CASB Instance Detection, корпоративні заголовки орендарів, Unified DLP/EDM і NPA Publishers.'
    },
    {
      name: 'Bezpieczeństwo chmury i CASB / SSE (Netskope NewEdge)',
      summary: 'Pełny stos Netskope NewEdge, sterowanie ruchem NSClient/IPsec/GRE, CASB Instance Detection, nagłówki tenantowe, Unified DLP/EDM oraz NPA Publishers.'
    }
  );

  regCat(
    'ddi-bluecat-enterprise',
    {
      name: 'Корпоративний DDI та BlueCat Integrity (BAM / BDDS)',
      summary: 'Розділення площин управління BAM та даних BDDS, відмовостійкість xHA і DHCP Failover, діагностика Option 82, автоматизація REST v2 OpenAPI та міграції Infoblox / BlueCat / AD DNS.'
    },
    {
      name: 'Korporacyjny DDI i BlueCat Integrity (BAM / BDDS)',
      summary: 'Rozdział płaszczyzny sterowania BAM od płaszczyzny danych BDDS, klastry xHA i DHCP Failover, diagnostyka Option 82, automatyzacja REST v2 OpenAPI oraz migracje Infoblox / BlueCat / AD DNS.'
    }
  );

  regSub(
    'cloudflare-edge-wan',
    {
      name: 'Cloudflare Proxy, SSL/mTLS, cloudflared, Magic WAN і WAF GitOps',
      summary: 'Orange-Cloud vs Grey-Cloud, уникнення 301-петель Flexible SSL і mTLS на origin, вихідні тунелі cloudflared/WARP, Magic WAN MSS 1360B та декларативний WAF у Terraform.'
    },
    {
      name: 'Cloudflare Proxy, SSL/mTLS, cloudflared, Magic WAN i WAF GitOps',
      summary: 'Orange-Cloud vs Grey-Cloud, eliminacja pętli 301 Flexible SSL i mTLS do origin, wychodzące tunele cloudflared/WARP, Magic WAN MSS 1360B oraz deklaratywny WAF w Terraform.'
    }
  );

  regSub(
    'akamai-edge-gtm-waf',
    {
      name: 'Akamai Property Manager, Origin Shield, GTM та App & API Protector',
      summary: 'Ієрархія правил PAPI, нормалізація Cache Key, Tiered Distribution, SureRoute, Liveness-тести GTM і точна настройка WAF та Bot Manager.'
    },
    {
      name: 'Akamai Property Manager, Origin Shield, GTM i App & API Protector',
      summary: 'Drzewo reguł PAPI, normalizacja Cache Key, Tiered Distribution, SureRoute, testy Liveness GTM oraz precyzyjne strojenie WAF i Bot Manager.'
    }
  );

  regSub(
    'netskope-newedge-casb-npa',
    {
      name: 'NewEdge Steering, Inline/API CASB, Unified DLP та NPA Publishers',
      summary: 'Прямий піринг NewEdge, діагностика nsdiag, виявлення корпоративних інстансів SaaS, Exact Data Match (EDM), SSL-винятки та порівняння NPA із ZPA.'
    },
    {
      name: 'NewEdge Steering, Inline/API CASB, Unified DLP i NPA Publishers',
      summary: 'Bezpośredni peering NewEdge, diagnostyka nsdiag, wykrywanie instancji SaaS, Exact Data Match (EDM), wyjątki SSL oraz porównanie NPA z ZPA.'
    }
  );

  regSub(
    'bluecat-bam-bdds-automation',
    {
      name: 'Архітектура BAM/BDDS xHA, DHCP Failover, REST v2 API і міграція DDI',
      summary: 'xHA split-brain профілактика, вибірковий vs повний Deploy, пастки Option 82, ідемпотентна алокація через /api/v2/ та звірка зон _msdcs при міграції.'
    },
    {
      name: 'Architektura BAM/BDDS xHA, DHCP Failover, REST v2 API i migracja DDI',
      summary: 'Zapobieganie split-brain w xHA, selektywne vs pełne Deploy, pułapki Option 82, idempotentna alokacja przez /api/v2/ oraz weryfikacja stref _msdcs podczas migracji.'
    }
  );

  // 1. svc-cf-anycast-dns-proxy-architecture
  regTopic(
    'svc-cf-anycast-dns-proxy-architecture',
    {
      title: 'Cloudflare Anycast BGP, режими проксування Orange-Cloud, CNAME Flattening і периферійна маршрутизація',
      designBrief: 'Чітко розмежовуйте DNS-only (Grey Cloud) і зворотне проксування (Orange Cloud), запобігайте поломкам не-HTTP портів (SSH/SFTP/SMTP) та діагностуйте Anycast-маршрутизацію.',
      overview: 'Будь-яка зона Cloudflare працює на глобальному **Anycast BGP**. Перемикання DNS-запису з **Grey-Cloud (`DNS-only`)** на **Orange-Cloud (`Proxied`)** автоматично термінує TLS, додає WAF і приховує IP бекенда, але миттєво відкидає не-HTTP протоколи (`SSH 22`, `RDP 3389`, `SMTP 25`), якщо не налаштовано Spectrum або `cloudflared`.',
      keyConcepts: [
        { term: 'Orange-Cloud (`Proxied`) проти Grey-Cloud (`DNS-only`)', detail: 'Grey-Cloud повертає реальний IP вашого сервера напряму; Orange-Cloud підставляє Anycast VIP Cloudflare та пропускає лише HTTP/HTTPS (якщо немає Spectrum).' },
        { term: 'Apex CNAME Flattening (`@` корінь зони)', detail: 'RFC 1034 забороняє `CNAME` у корені зони разом із `SOA`/`NS`. Cloudflare розвʼязує цільовий домен на периферії та віддає синтезовані `A`/`AAAA` без поломки `MX`/`TXT`.' },
        { term: 'Збереження IP клієнта (`CF-Connecting-IP`)', detail: 'Сервер за проксі бачить IP вихідного PoP Cloudflare, тому Nginx/ALB має читати заголовок **`CF-Connecting-IP`**, довіряючи виключно офіційним підмережам Cloudflare.' },
        { term: 'Діагностика Anycast-вузла (`/cdn-cgi/trace`)', detail: 'Ендпоінт `/cdn-cgi/trace` показує точний код PoP (`colo=WAW`), TLS-версію та видимий клієнтський IP для перевірки оптимальності BGP-пірингу.' }
      ],
      architectureDetails: [
        'Закриття прямого доступу до Origin: без блокування порту `443` для всього інтернету (крім діапазонів Cloudflare або Authenticated Origin Pulls) зловмисник обійде WAF напряму через історичний IP.',
        'Відокремлення не-HTTP піддоменів: ніколи не вмикайте Orange-Cloud на `vpn.`, `sftp.` чи `mail.`.',
        'Передумови та попередження про ризик: перед увімкненням Orange-Cloud перевірте дозвіл IP Cloudflare на брандмауері, наявність валідних TLS-сертифікатів, підтримку WebSocket/gRPC та ліміти розміру upload.',
        'Детермінований відкат: при низькому `TTL` (`60s`–`120s`) зворотне перемикання запису в Grey-Cloud швидко відновлює прямий шлях до бекенда.'
      ],
      cliTitles: [
        'Перевірка Anycast PoP (`/cdn-cgi/trace`) і заголовків кешу (`curl` / `dig`)',
        'Конфігурація Nginx `real_ip_header CF-Connecting-IP` із довіреними діапазонами Cloudflare'
      ],
      expected: 'Simulated evidence: `dig` повертає Anycast IP Cloudflare, `/cdn-cgi/trace` показує `colo=WAW`, заголовки містять `cf-ray` і `cf-cache-status: HIT`, а логи Nginx записують реальний IP клієнта.',
      comparisonTable: {
        title: 'Матриця вибору режиму проксування Cloudflare',
        headers: ['Режим', 'IP у відповіді DNS', 'Підтримувані протоколи', 'WAF / DDoS / Кеш', 'Типова помилка'],
        rows: [
          ['Grey-Cloud (`DNS-only`)', 'Публічний IP Origin', 'Будь-які IP/TCP/UDP порти', 'Немає (лише DNS)', 'Світить IP бекенда; немає L7-захисту'],
          ['Orange-Cloud (`Proxied`)', 'Anycast VIP Cloudflare', 'HTTP/HTTPS (`80/443`, WS, gRPC)', 'Повний WAF, Кеш, Edge TLS', 'Ламає SSH/SFTP/SMTP/IPsec на тому ж FQDN'],
          ['Spectrum (Enterprise)', 'Anycast VIP Cloudflare', 'Довільний TCP/UDP + PROXY Protocol', 'L4 DDoS + TLS', 'Потребує ліцензії Enterprise']
        ]
      },
      troubleshooting: [
        { symptom: 'CI/CD SSH або SFTP до `git.corp.example` обривається по таймауту одразу після переходу на Cloudflare', causes: ['Запис `git.corp.example` залишився у статусі Orange-Cloud (`Proxied`), через що TCP/22 блокується на проксі.'], resolution: ['Перемкніть `git.corp.example` у Grey-Cloud або перенесіть SSH за **`cloudflared`** Access SSH / Spectrum.'] },
        { symptom: 'Rate-limiter на бекенді масово заблокував тисячі легітимних користувачів одночасно', causes: ['Сервер рахував запити по TCP Source IP замість **`CF-Connecting-IP`**, заблокувавши вихідний IP PoP Cloudflare.'], resolution: ['Увімкніть `real_ip_header CF-Connecting-IP` із довірою виключно до префіксів Cloudflare.'] }
      ],
      interviewQA: [
        { q: 'Чому Cloudflare застосовує **CNAME Flattening** у корені зони (`@`) і яку проблему RFC це вирішує?', a: 'RFC 1034 забороняє `CNAME` поруч із `SOA` і `NS`; Cloudflare розвʼязує цільовий домен на периферії та віддає `A`/`AAAA` напряму, не ламаючи `MX` та `TXT`.', difficulty: 'Senior' },
        { q: 'Як зловмисник може обійти Cloudflare WAF на Orange-Cloud домені та як цього не допустити?', a: 'Підʼєднавшись напряму до реального IP бекенда; це закривають блокуванням публічного `443` крім префіксів Cloudflare, **Authenticated Origin Pulls (mTLS)** або вихідними тунелями `cloudflared`.', difficulty: 'Principal' },
        { q: 'Як довести команді розробки чи мережевикам, де саме затримка: між клієнтом і Cloudflare чи між Cloudflare і Origin?', a: 'Перевірити `colo=` у `/cdn-cgi/trace` (виключити далекий PoP через кривий BGP-піринг) та зіставити `cf-cache-status` і час відповіді бекенда за `cf-ray`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Форензика Anycast-шляху та заголовків за Cloudflare Proxy',
        objectives: ['Розрізнити Grey-Cloud і Orange-Cloud за відповідями `dig` та `/cdn-cgi/trace`.', 'Сформувати безпечне правило Nginx для `CF-Connecting-IP`.'],
        steps: ['Зіставте `CF-Ray` і `CF-Cache-Status` для проксованого й непроксованого піддоменів.', 'Опишіть ізоляцію `vpn.`/`sftp.` від Orange-Cloud.']
      }
    },
    {
      title: 'Cloudflare Anycast BGP, tryby proxy Orange-Cloud, CNAME Flattening i routing brzegowy',
      designBrief: 'Rozróżniaj tryb DNS-only (Grey Cloud) od reverse proxy (Orange Cloud), chroń usługi nie-HTTP (SSH/SFTP/SMTP) przed zerwaniem i diagnozuj kolokację Anycast.',
      overview: 'Każda strefa Cloudflare działa na globalnym **Anycast BGP**. Przełączenie rekordu z **Grey-Cloud (`DNS-only`)** na **Orange-Cloud (`Proxied`)** włącza terminację TLS, WAF i ukrywanie IP origin, lecz natychmiast blokuje dowolne porty nie-HTTP (`SSH 22`, `RDP 3389`, `SMTP 25`), chyba że wdrożono Spectrum lub `cloudflared`.',
      keyConcepts: [
        { term: 'Orange-Cloud (`Proxied`) vs Grey-Cloud (`DNS-only`)', detail: 'Grey-Cloud zwraca surowy IP serwera origin; Orange-Cloud podstawia Anycast VIP Cloudflare i przepuszcza wyłącznie ruch HTTP/HTTPS (bez licencji Spectrum).' },
        { term: 'Apex CNAME Flattening (`@`)', detail: 'RFC 1034 zabrania rekordu `CNAME` w wierzchołku strefy obok `SOA`/`NS`. Cloudflare rozwiązuje cel w locie i syntetyzuje odpowiedzi `A`/`AAAA` bez psucia `MX`/`TXT`.' },
        { term: 'Zachowanie IP klienta (`CF-Connecting-IP`)', detail: 'Serwer origin widzi źródłowe IP węzła PoP Cloudflare, dlatego Nginx/ALB musi odczytywać nagłówek **`CF-Connecting-IP`** przy zaufaniu wyłącznie do prefiksów Cloudflare.' },
        { term: 'Inspekcja kolokacji Anycast (`/cdn-cgi/trace`)', detail: 'Adres `/cdn-cgi/trace` zwraca kod lotniska PoP (`colo=WAW`), wersję TLS i IP klienta — kluczowe do wykrywania suboptymalnego peeringu BGP.' }
      ],
      architectureDetails: [
        'Izolacja serwera Origin: pozostawienie otwartego portu `443` dla całego internetu obok Orange-Cloud pozwala atakującym ominąć WAF przez historyczne IP; stosuj listy Cloudflare lub mTLS **Authenticated Origin Pulls**.',
        'Zakaz Orange-Cloud dla usług nie-HTTP: oddziel subdomeny `vpn.`, `sftp.` i `mail.` jako Grey-Cloud lub ukryj je za `cloudflared`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed przełączeniem na Orange-Cloud otwórz firewall na zakresy Cloudflare, zweryfikuj certyfikat TLS, obsługę WebSocket/gRPC oraz limity uploadu.',
        'Deterministyczny rollback: przy niskim `TTL` (`60s`–`120s`) cofnięcie rekordu do Grey-Cloud szybko przywraca bezpośrednią komunikację z origin.'
      ],
      cliTitles: [
        'Weryfikacja PoP Anycast (`/cdn-cgi/trace`) i nagłówków cache (`curl` / `dig`)',
        'Konfiguracja Nginx `real_ip_header CF-Connecting-IP` z zaufanymi prefiksami Cloudflare'
      ],
      expected: 'Simulated evidence: `dig` zwraca adresy Anycast Cloudflare, `/cdn-cgi/trace` potwierdza `colo=WAW`, nagłówki zawierają `cf-ray` oraz `cf-cache-status: HIT`, a logi Nginx pokazują prawdziwe IP klienta.',
      comparisonTable: {
        title: 'Macierz trybów proxy Cloudflare',
        headers: ['Tryb', 'IP w odpowiedzi DNS', 'Obsługiwane protokoły', 'WAF / DDoS / Cache', 'Typowa awaria'],
        rows: [
          ['Grey-Cloud (`DNS-only`)', 'Publiczny IP Origin', 'Wszystkie porty IP/TCP/UDP', 'Brak (tylko autorytatywny DNS)', 'Ujawnia IP origin; brak ochrony L7'],
          ['Orange-Cloud (`Proxied`)', 'Anycast VIP Cloudflare', 'HTTP/HTTPS (`80/443`, WS, gRPC)', 'Pełny WAF, Cache, Edge TLS', 'Zrywa SSH/SFTP/SMTP/IPsec na tym samym FQDN'],
          ['Spectrum (Enterprise)', 'Anycast VIP Cloudflare', 'Dowolny TCP/UDP + PROXY Protocol', 'L4 DDoS + TLS', 'Wymaga planu Enterprise']
        ]
      },
      troubleshooting: [
        { symptom: 'Pipeline CI/CD SSH lub SFTP do `git.corp.example` przestaje odpowiadać zaraz po włączeniu Cloudflare Proxy', causes: ['Rekord `git.corp.example` ustawiono jako Orange-Cloud (`Proxied`), co wycina port TCP/22 na brzegu.'], resolution: ['Przełącz `git.corp.example` na Grey-Cloud lub wystaw SSH przez **`cloudflared`** Access SSH / Spectrum.'] },
        { symptom: 'Rate-limiter aplikacji zablokował jednocześnie 5000 pracowników mimo niewielkiego ruchu z pojedynczych laptopów', causes: ['Backend zliczał ruch według IP źródłowego TCP zamiast **`CF-Connecting-IP`**, blokując wspólny adres egress węzła PoP Cloudflare.'], resolution: ['Skonfiguruj `real_ip_header CF-Connecting-IP` ograniczone wyłącznie do oficjalnych zakresów IP Cloudflare.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Cloudflare stosuje **CNAME Flattening** na poziomie apex (`@`) i jaki problem RFC rozwiązuje?', a: 'RFC 1034 nie dopuszcza `CNAME` razem z rekordami `SOA` i `NS`; Cloudflare rozwiązuje docelowy CNAME po stronie brzegu i zwraca syntetyczne `A`/`AAAA`, nie psując `MX`/`TXT`.', difficulty: 'Senior' },
        { q: 'Jak atakujący może ominąć Cloudflare WAF za Orange-Cloud i jak skutecznie zamknąć tę lukę?', a: 'Łącząc się bezpośrednio ze starym publicznym IP serwera origin na porcie 443; należy zablokować ruch na origin spoza list IP Cloudflare, wdrożyć **Authenticated Origin Pulls (mTLS)** albo tunele **`cloudflared`**.', difficulty: 'Principal' },
        { q: 'Jak udowodnić, czy opóźnienie leży między użytkownikiem a Cloudflare, czy między Cloudflare a Origin?', a: 'Odczytać `colo=` z `/cdn-cgi/trace` (wykluczając routing do dalekiego kontynentu) oraz porównać `cf-cache-status` i czas odpowiedzi origin po `cf-ray`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Analiza ścieżki Anycast oraz nagłówków za proxy Cloudflare',
        objectives: ['Odróżnić zachowanie Grey-Cloud i Orange-Cloud przez `dig` oraz `/cdn-cgi/trace`.', 'Zabezpieczyć odczyt `CF-Connecting-IP` w Nginx.'],
        steps: ['Porównaj odpowiedzi `CF-Ray` i `CF-Cache-Status` dla hosta proxied i DNS-only.', 'Zaplanuj separację rekordów `vpn.`/`sftp.` poza Orange-Cloud.']
      }
    }
  );

  // 2. svc-cf-ssl-strict-authenticated-origin-pulls
  regTopic(
    'svc-cf-ssl-strict-authenticated-origin-pulls',
    {
      title: 'Режими SSL/TLS Cloudflare (`Flexible` 301-петля проти `Full Strict`) та Authenticated Origin Pulls (mTLS)',
      designBrief: 'Усувайте ERR_TOO_MANY_REDIRECTS через режим Flexible SSL, вимагайте повної перевірки сертифіката з Full (Strict) і налаштовуйте mTLS Authenticated Origin Pulls.',
      overview: 'Режим **`Flexible`** термінує HTTPS на краю Cloudflare, але звертається до бекенда **відкритим HTTP (`порт 80`)**, через що origin із примусовим `301 HTTPS` створює нескінченний цикл переадресацій (`ERR_TOO_MANY_REDIRECTS`). Перехід на **`Full (Strict)`** із сертифікатом **Cloudflare Origin CA** і **mTLS (`ssl_verify_client on`)** закриває MITM та підміну зони.',
      keyConcepts: [
        { term: 'Даунгрейд `Flexible` і петля `301` редиректів', detail: 'Клієнт шле HTTPS у Cloudflare -> Cloudflare шле HTTP/80 на origin -> origin відповідає `301 https://...` -> цикл повторюється до помилки браузера.' },
        { term: '`Full` проти `Full (Strict)`', detail: '`Full` шифрує шлях до origin, проте приймає навіть прострочений або самопідписаний сертифікат; **`Full (Strict)`** суворо перевіряє довірений CA та збіг SAN.' },
        { term: 'Cloudflare Origin CA vs публічний Let’s Encrypt', detail: 'Сертифікат **Cloudflare Origin CA** (термін до 15 років) довіряється лише проксі-вузлами Cloudflare, знімаючи головний біль 90-денної ротації на закритих бекендах.' },
        { term: 'Authenticated Origin Pulls (mTLS Edge -> Origin)', detail: 'Навіть якщо бекенд пускає лише IP Cloudflare, інший клієнт Cloudflare може вказати ваш IP у своїй зоні! `mTLS` клієнтським сертифікатом це унеможливлює.' }
      ],
      architectureDetails: [
        'Правила виключення за іменем хоста: Configuration Rules дають змогу тримати зону в `Full (Strict)`, перекриваючи окремий застарілий субдомен без ризику для всієї компанії.',
        'Мінімальна версія TLS `1.2`/`1.3` для відповідності стандартам безпеки.',
        'Передумови та попередження про ризик: не перемикайте зону на **`Full (Strict)`**, доки порт `443` бекенда не віддає валідний SAN-сертифікат, інакше отримаєте **`HTTP 525`** або **`HTTP 526`**!',
        'Детермінований відкат: при раптовому `526` тимчасово опустіть лише проблемний хост у `Full` (ніколи не в `Flexible`, якщо origin шле 301!), доки замінюєте сертифікат.'
      ],
      cliTitles: [
        'Діагностика петлі `Flexible` 301 та перевірка сертифіката Origin (`curl --resolve` + `openssl`)',
        'Конфігурація Nginx Origin mTLS (`Authenticated Origin Pulls`)'
      ],
      expected: 'Simulated evidence: до виправлення `curl -I` крутить `301 -> https://...`; після встановлення Origin CA, `Full (Strict)` і `ssl_verify_client on` прямий обхід без клієнтського сертифіката відбивається з `400`, а проксований шлях повертає `200`.',
      comparisonTable: {
        title: 'Порівняння режимів шифрування Cloudflare SSL/TLS',
        headers: ['Режим', 'Клієнт -> Edge', 'Edge -> Origin', 'Перевірка сертифіката Origin', 'Типова сигнатура збою'],
        rows: [
          ['`Off`', 'HTTP (дає 301 назад)', 'HTTP (`80`)', 'Ні', 'Паролі відкритим текстом, помилки HSTS'],
          ['`Flexible`', 'HTTPS (`443`)', 'HTTP (`80`) **відкрито!**', 'Ні', '`ERR_TOO_MANY_REDIRECTS`'],
          ['`Full`', 'HTTPS (`443`)', 'HTTPS (`443`)', 'Ні', 'Приймає прострочені сертифікати, ризик MITM'],
          ['`Full (Strict)`', 'HTTPS (`443`)', 'HTTPS (`443`)', '**Так (CA + SAN)**', '**`526`** при кривому SAN/терміні; **`525`** при збої TLS handshake']
        ]
      },
      troubleshooting: [
        { symptom: 'Після перемикання DNS у Orange-Cloud сайт миттєво видає `ERR_TOO_MANY_REDIRECTS`', causes: ['Режим SSL зони стоїть у **`Flexible`**, тоді як Nginx/ALB робить примусовий редирект `80 -> 443`.'], resolution: ['Перевірте валідний сертифікат на `443` і переведіть SSL у **`Full (Strict)`**.'] },
        { symptom: 'Після увімкнення `Full (Strict)` один мікросервіс видає `HTTP 526 Invalid SSL Certificate`', causes: ['Сертифікат на цьому бекенді самопідписаний, прострочений або без потрібного SAN.'], resolution: ['Перевірте реальний сертифікат через `curl --resolve ...:443:<origin_ip>` та встановіть Origin CA чи ACME сертифікат.'] }
      ],
      interviewQA: [
        { q: 'Поясніть попакетно, чому режим **`Flexible` SSL** провокує `ERR_TOO_MANY_REDIRECTS` перед HTTPS-бекендом.', a: 'Браузер іде на Cloudflare по HTTPS, але Cloudflare відкриває `port 80` HTTP до origin; origin бачить нешифрований трафік, відповідає `301 https://...`, і браузер знову вдаряється у нескінченний цикл.', difficulty: 'Senior' },
        { q: 'Чому одного лише allow-list IP Cloudflare на фаєрволі недостатньо без **Authenticated Origin Pulls (mTLS)**?', a: 'Anycast IP Cloudflare спільні для всіх орендарів; чужа зона може вказати ваш IP своїм бекендом, якщо сервер не вимагає саме ваш/Cloudflare клієнтський mTLS-сертифікат.', difficulty: 'Principal' },
        { q: 'У чому різниця між кодами **`HTTP 525`** і **`HTTP 526`** у Cloudflare?', a: '`525` означає провал самого TLS-рукостискання до обміну сертифікатами; `526` виникає лише у `Full (Strict)`, коли TLS відбувся, але сертифікат прострочений, недовірений чи з хибним SAN.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика `Flexible` 301-петлі та перевірка Origin mTLS',
        objectives: ['Виявляти розбіжність SAN через `openssl s_client` до переходу на `Full (Strict)`.', 'Перевіряти блокування прямого доступу `ssl_verify_client`.'],
        steps: ['Зніміть параметри сертифіката напряму через `--resolve`.', 'Зафіксуйте відмову TLS при прямому зверненні після увімкнення `mTLS`.']
      }
    },
    {
      title: 'Tryby SSL/TLS Cloudflare (`Flexible` pętla 301 vs `Full Strict`) oraz Authenticated Origin Pulls (mTLS)',
      designBrief: 'Eliminuj ERR_TOO_MANY_REDIRECTS powodowane przez Flexible SSL, wymuszaj pełną weryfikację certyfikatu w Full (Strict) i wdrażaj mTLS Authenticated Origin Pulls.',
      overview: 'Tryb **`Flexible`** kończy HTTPS na brzegu Cloudflare, lecz do origin łączy się **otwartym HTTP (`port 80`)**, przez co backend wymuszający `301 HTTPS` wpada w nieskończoną pętlę (`ERR_TOO_MANY_REDIRECTS`). Przejście na **`Full (Strict)`** z certyfikatem **Cloudflare Origin CA** i **mTLS (`ssl_verify_client on`)** zamyka atak MITM i spoofing stref.',
      keyConcepts: [
        { term: 'Downgrade `Flexible` i pętla przekierowań `301`', detail: 'Klient wysyła HTTPS -> Cloudflare wysyła HTTP/80 do origin -> origin zwraca `301 https://...` -> przeglądarka zapętla żądania.' },
        { term: '`Full` kontra `Full (Strict)`', detail: '`Full` szyfruje odcinek do origin, lecz akceptuje wygasłe lub self-signed certyfikaty; **`Full (Strict)`** wymusza zaufane CA i zgodny SAN.' },
        { term: 'Cloudflare Origin CA vs publiczny Let’s Encrypt', detail: 'Certyfikat **Cloudflare Origin CA** (ważny do 15 lat) jest ufany wyłącznie przez węzły proxy Cloudflare, eliminując odnowienia co 90 dni na zamkniętych backendach.' },
        { term: 'Authenticated Origin Pulls (mTLS Edge -> Origin)', detail: 'Nawet z listą IP Cloudflare obcy tenant może wskazać Twój IP w swojej strefie; `mTLS` certyfikatem klienckim wymusza autoryzację samego połączenia z brzegu.' }
      ],
      architectureDetails: [
        'Reguły wyjątków per nazwa hosta: Configuration Rules pozwalają utrzymać strefę w `Full (Strict)` z tymczasowym obejściem wyłącznie dla jednego starszego hosta.',
        'Minimalna wersja TLS `1.2`/`1.3` zgodnie z wymogami compliance.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie włączaj **`Full (Strict)`** przed potwierdzeniem poprawnego certyfikatu SAN na porcie `443` origin — w przeciwnym razie użytkownicy dostaną **`HTTP 525`** lub **`HTTP 526`**!',
        'Deterministyczny rollback: przy nagłym błędzie `526` tymczasowo obniż tylko problematyczny host do `Full` (nigdy do `Flexible` przy przekierowaniu 301), aż naprawisz certyfikat backendu.'
      ],
      cliTitles: [
        'Diagnostyka pętli `Flexible` 301 oraz weryfikacja certyfikatu Origin (`curl --resolve` + `openssl`)',
        'Konfiguracja Nginx Origin mTLS (`Authenticated Origin Pulls`)'
      ],
      expected: 'Simulated evidence: przed zmianą `curl -I` zapętla `301 -> https://...`; po instalacji Origin CA, `Full (Strict)` i `ssl_verify_client on` bezpośredni test bez certyfikatu klienckiego zwraca `400`, a ruch przez proxy `200`.',
      comparisonTable: {
        title: 'Porównanie trybów szyfrowania Cloudflare SSL/TLS',
        headers: ['Tryb', 'Klient -> Edge', 'Edge -> Origin', 'Weryfikacja certyfikatu Origin', 'Typowa sygnatura błędu'],
        rows: [
          ['`Off`', 'HTTP (kieruje na HTTP)', 'HTTP (`80`)', 'Nie', 'Hasła jawnym tekstem, blokady HSTS'],
          ['`Flexible`', 'HTTPS (`443`)', 'HTTP (`80`) **jawnym tekstem!**', 'Nie', '`ERR_TOO_MANY_REDIRECTS`'],
          ['`Full`', 'HTTPS (`443`)', 'HTTPS (`443`)', 'Nie', 'Akceptuje wygasłe/self-signed certyfikaty'],
          ['`Full (Strict)`', 'HTTPS (`443`)', 'HTTPS (`443`)', '**Tak (CA + SAN)**', '**`526`** przy złym SAN/wygaśnięciu; **`525`** przy błędzie handshake TLS']
        ]
      },
      troubleshooting: [
        { symptom: 'Zaraz po włączeniu Orange-Cloud strona zwraca `ERR_TOO_MANY_REDIRECTS`', causes: ['Strefa została w trybie **`Flexible`**, podczas gdy backend robi `301 http -> https`.'], resolution: ['Potwierdź certyfikat na `443` i przestaw SSL w Cloudflare na **`Full (Strict)`**.'] },
        { symptom: 'Po włączeniu `Full (Strict)` jeden mikroserwis zwraca `HTTP 526 Invalid SSL Certificate`', causes: ['Backend prezentuje wygasły certyfikat, self-signed lub bez odpowiedniego SAN.'], resolution: ['Sprawdź `curl --resolve ...:443:<origin_ip>` i zainstaluj Cloudflare Origin CA lub certyfikat ACME.'] }
      ],
      interviewQA: [
        { q: 'Wyjaśnij pakiet po pakiecie, dlaczego **`Flexible` SSL** wywołuje `ERR_TOO_MANY_REDIRECTS` przed backendem HTTPS.', a: 'Przeglądarka łączy się z Cloudflare przez HTTPS, ale `Flexible` wysyła zapytanie do origin otwartym portem `80` HTTP; origin zwraca `301 https://...`, zamykając nieskończoną pętlę.', difficulty: 'Senior' },
        { q: 'Dlaczego samo dopuszczenie prefiksów IP Cloudflare na firewallu nie wystarcza bez **Authenticated Origin Pulls (mTLS)**?', a: 'Adresy wyjściowe Cloudflare są współdzielone między wieloma klientami; obcy najemca mógłby wskazać Twój IP u siebie, chyba że origin wymusza poprawny certyfikat mTLS.', difficulty: 'Principal' },
        { q: 'Jaka jest dokładna różnica między **`HTTP 525`** a **`HTTP 526`** w Cloudflare?', a: '`525` oznacza nieudany sam handshake TLS na porcie 443; `526` pojawia się w `Full (Strict)`, gdy handshake TLS przeszedł, ale certyfikat origin nie przeszedł walidacji CA/SAN/terminu.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Reprodukcja pętli `Flexible` 301 i weryfikacja Origin mTLS',
        objectives: ['Wykrywać niezgodności SAN przez `openssl s_client` przed włączeniem `Full (Strict)`.', 'Potwierdzić odrzucenie bezpośrednich zapytań przez `ssl_verify_client`.'],
        steps: ['Pobierz certyfikat bezpośrednio poleceniem `--resolve`.', 'Zweryfikuj odrzucenie połączeń bez certyfikatu klienckiego mTLS.']
      }
    }
  );

  // 3. svc-cf-tunnel-cloudflared-warp-ztna
  regTopic(
    'svc-cf-tunnel-cloudflared-warp-ztna',
    {
      title: 'Cloudflare Zero Trust: вихідні тунелі `cloudflared`, підключення WARP і політики Access',
      designBrief: 'Замініть вхідні NAT-правила DMZ на вихідні тунелі cloudflared, маршрутизуйте приватні RFC 1918 підмережі для WARP-клієнтів і налаштуйте політики IdP/Posture в Access.',
      overview: '**`cloudflared`** відкриває **4 вихідні зʼєднання (`QUIC UDP/7844` / `HTTP2 TCP/7844`)** з приватного периметра в Cloudflare без жодного відкритого вхідного порту. У поєднанні з **Cloudflare Access** і **WARP Client** найбільшою пасткою є список **Split Tunnel Exclude (`10.0.0.0/8` увімкнений за замовчуванням!)** та відсутність **Local Domain Fallback** для внутрішніх DNS-імен.',
      keyConcepts: [
        { term: '4 вихідні тунелі `cloudflared` (`UDP/TCP 7844`)', detail: 'Кожна репліка тримає 4 канали до двох різних PoP Cloudflare; мінімум 2 репліки гарантують HA без простоїв при оновленні.' },
        { term: 'Public Hostname vs Private Network CIDR Routing', detail: 'Публічні хости працюють без клієнта через браузер + Access; приватні CIDR (`10.20.0.0/16`) відкривають нативні SSH/RDP/DB для агентів WARP.' },
        { term: 'Split Tunnel Exclude (`10.0.0.0/8`) і Local Domain Fallback', detail: 'Поки ви не виріжете `10.20.0.0/16` із дефолтного списку `Exclude` у WARP і не додасте `corp.example` у Local Domain Fallback, приватні маршрути мовчки не працюватимуть!' },
        { term: 'Політики Cloudflare Access і сервіс-токени (`CF-Access-Client-Id`)', detail: 'Перевіряють IdP (Entra/Okta), MFA і стан пристрою **на краю Cloudflare** ще до потрапляння пакетів у корпоративний LAN.' }
      ],
      architectureDetails: [
        'Чому більшість перших розгортань WARP Private Network не бачать `10.x`: типовий профіль Exclude виключає всі RFC 1918 мережі для захисту домашніх роутерів.',
        'Клієнтський браузерний SSH/VNC vs повноцінний WARP приватний SSH.',
        'Передумови та попередження про ризик: відкрийте вихідні **`UDP/7844` і `TCP/7844`** до `region1/2.v2.argotunnel.com`, запустіть мінімум 2 екземпляри `cloudflared` і перевірте досяжність внутрішнього DNS.',
        'Детермінований відкат: утримуйте старі VPN-групи чи тимчасовий Grey-Cloud запис на час пілоту для швидкого повернення.'
      ],
      cliTitles: [
        'Декларативна конфігурація HA-тунелю та маршрутизації приватних мереж `cloudflared` (`config.yml`)',
        'Перевірка клієнта WARP (`warp-cli`) і сервісних токенів Access'
      ],
      expected: 'Simulated evidence: `cloudflared tunnel info` показує `2` репліки по `4` активні QUIC-канали, `warp-cli status` — `Connected`, а `dig` резолвить внутрішні імена через Local Domain Fallback.',
      comparisonTable: {
        title: 'Порівняння моделей доступу Cloudflare ZTNA',
        headers: ['Модель', 'Потрібен агент на ПК?', 'Підтримувані протоколи', 'Типовий сценарій'],
        rows: [
          ['`cloudflared` + Access Hostname', 'Ні (через браузер)', 'HTTP/HTTPS, WebSocket, Browser SSH', 'Підрядники та веб-портали без агента'],
          ['`cloudflared` + WARP Private CIDR', 'Так (клієнт WARP)', 'Будь-який TCP/UDP/ICMP у підмережі', 'Штатні ноутбуки з нативним SSH, DB, SMB, ERP'],
          ['Cloudflare Mesh / WARP Connector', 'Headless Linux вузол', 'Двостороння VPC/підмережева маршрутизація', 'Міжмайданчикова звʼязність без апаратного IPsec']
        ]
      },
      troubleshooting: [
        { symptom: 'WARP підключений і фільтрує інтернет, але всі пакети на `10.20.x.x` ідуть по таймауту', causes: ['У профілі Split Tunnels **Exclude досі залишився `10.0.0.0/8`**, перехоплюючи трафік повз тунель.'], resolution: ['Видаліть `10.20.0.0/16` зі списку Exclude (або перейдіть у Include-режим) та налаштуйте **Local Domain Fallback** для `corp.example`.'] },
        { symptom: '`cloudflared` постійно втрачає край із помилкою `quic: timeout`', causes: ['Корпоративний фаєрвол ріже вихідний `UDP/7844` (`QUIC`), а в конфізі зафіксовано `protocol: quic`.'], resolution: ['Відкрийте `UDP/7844` і `TCP/7844` або перейдіть на `protocol: http2`.'] }
      ],
      interviewQA: [
        { q: 'Як `cloudflared` дає змогу публікувати внутрішні сервіси без відкриття жодного вхідного порту в DMZ?', a: 'Демон відкриває 4 вихідні QUIC/HTTP2-сесії зсередини периметра до двох PoP Cloudflare; після авторизації в Access зовнішні запити повертаються всередину тими ж встановленими тунелями.', difficulty: 'Senior' },
        { q: 'Які дві обовʼязкові настройки WARP найчастіше забувають при впровадженні Private Network Routing (`10.20.0.0/16`)?', a: '(1) Вилучення цільового діапазону з дефолтного Split Tunnel **Exclude (`10.0.0.0/8`)** та (2) додавання корпоративного домену в **Local Domain Fallback** на внутрішній DNS.', difficulty: 'Principal' },
        { q: 'Чим Access відрізняється від традиційного порт-форвардингу на фаєрволі перед вразливим внутрішнім додатком?', a: 'Традиційний фаєрвол пропускає TCP/HTTP до парсера бекенда ще до логіну; Access виконує pre-auth IdP+Posture перевірку на краю Cloudflare і додає підписаний JWT-токен (`Cf-Access-Jwt-Assertion`).', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: HA-конфігурація `cloudflared` та аудит Split-Tunnel у WARP',
        objectives: ['Поєднати Public Hostnames та Private CIDR в одному `config.yml`.', 'Перевірити Local Domain Fallback і виключення `10.0.0.0/8`.'],
        steps: ['Складіть конфіг для 2 реплік `cloudflared` із `originServerName`.', 'Простежте шлях DNS і пакетів до `10.20.30.10` за умов конфлікту в Split Tunnel Exclude.']
      }
    },
    {
      title: 'Cloudflare Zero Trust: wychodzące tunele `cloudflared`, wdrożenie WARP i polityki Access',
      designBrief: 'Zastąp przychodzące reguły NAT w DMZ wychodzącymi tunelami cloudflared, kieruj prywatne podsieci RFC 1918 dla klientów WARP i egzekwuj tożsamość + posture w Cloudflare Access.',
      overview: '**`cloudflared`** utrzymuje **4 wychodzące sesje (`QUIC UDP/7844` / `HTTP2 TCP/7844`)** do dwóch PoP Cloudflare bez otwierania portów przychodzących. Najczęstszą pułapką przy ruchu prywatnym w **WARP** jest pozostawienie `10.0.0.0/8` na domyślnej liście **Split Tunnel Exclude** oraz brak wpisu **Local Domain Fallback** dla wewnętrznego DNS.',
      keyConcepts: [
        { term: '4 wychodzące kanały `cloudflared` (`UDP/TCP 7844`)', detail: 'Każda replika nawiązuje 4 sesje do dwóch odrębnych kolokacji brzegowych; 2+ repliki zapewniają HA bez przerw przy aktualizacjach.' },
        { term: 'Public Hostname vs Private Network CIDR Routing', detail: 'Public Hostnames działają bez klienta w przeglądarce; Private Network udostępnia całe podsieci (`10.20.0.0/16`) natywnie dla klientów WARP.' },
        { term: 'Split Tunnel Exclude (`10.0.0.0/8`) i Local Domain Fallback', detail: 'Dopóki nie wytniesz `10.20.0.0/16` z domyślnego Exclude w WARP i nie wskażesz wewnętrznego DNS w Local Domain Fallback, prywatne adresy nie przejdą przez tunel.' },
        { term: 'Polityki Access i tokeny serwisowe (`CF-Access-Client-Id`)', detail: 'Autoryzują tożsamość (Entra/Okta), MFA i stan urządzenia **na brzegu Cloudflare**, zanim choćby jeden pakiet dotrze do sieci wewnętrznej.' }
      ],
      architectureDetails: [
        'Dlaczego domyślne wykluczenia WARP blokują pierwszą konfigurację ZTNA na adresach `10.x`.',
        'Przeglądarkowy dostęp SSH/VNC vs natywny ruch przez WARP.',
        'Warunki wstępne i ostrzeżenie o ryzyku: otwórz wychodzące **`UDP/7844` i `TCP/7844`** do `region1/2.v2.argotunnel.com`, uruchom minimum 2 repliki `cloudflared` i zweryfikuj osiągalność wewnętrznego DNS.',
        'Deterministyczny rollback: utrzymuj równolegle grupy starszego VPN lub rekordy z niskim TTL podczas pilotażu.'
      ],
      cliTitles: [
        'Deklaratywna konfiguracja HA tunelu oraz routingu prywatnego `cloudflared` (`config.yml`)',
        'Weryfikacja klienta WARP (`warp-cli`) i tokenów serwisowych Access'
      ],
      expected: 'Simulated evidence: `cloudflared tunnel info` raportuje `2` repliki po `4` aktywne sesje QUIC, `warp-cli status` pokazuje `Connected`, a wewnętrzne rekordy rozwiązują się przez Local Domain Fallback.',
      comparisonTable: {
        title: 'Porównanie modeli dostępu Cloudflare ZTNA',
        headers: ['Model', 'Wymaga agenta na hoście?', 'Obsługiwane protokoły', 'Typowe zastosowanie'],
        rows: [
          ['`cloudflared` + Access Hostname', 'Nie (przeglądarka)', 'HTTP/HTTPS, WebSocket, Browser SSH', 'Kontrahenci i portale WWW bez agenta'],
          ['`cloudflared` + WARP Private CIDR', 'Tak (klient WARP)', 'Dowolny TCP/UDP/ICMP w podsieci', 'Pracownicy z natywnym SSH, DB, SMB, ERP'],
          ['Cloudflare Mesh / WARP Connector', 'Węzeł Linux headless', 'Dwukierunkowy routing VPC/podsieci', 'Łączność site-to-site bez sprzętowego IPsec']
        ]
      },
      troubleshooting: [
        { symptom: 'WARP jest połączony i filtruje internet, ale ruch do `10.20.x.x` wpada w timeout', causes: ['Domyślna lista Split Tunnel **Exclude nadal zawiera `10.0.0.0/8`**, omijając tunel WARP.'], resolution: ['Wyjmij `10.20.0.0/16` z Exclude (lub przejdź na tryb Include) i dodaj `corp.example` w **Local Domain Fallback**.'] },
        { symptom: '`cloudflared` zgłasza `quic: timeout` za restrykcyjnym firewallem', causes: ['Firewall wycina lub ogranicza wychodzące **`UDP/7844`**, podczas gdy wymuszono `protocol: quic`.'], resolution: ['Przepuść `UDP/7844` i `TCP/7844` na firewallu albo przełącz na `protocol: http2`.'] }
      ],
      interviewQA: [
        { q: 'W jaki sposób `cloudflared` publikuje aplikacje bez otwierania portów przychodzących na firewallu DMZ?', a: 'Demon nawiązuje 4 wychodzące sesje QUIC/HTTP2 do dwóch kolokacji Cloudflare; po przejściu polityki Access ruch wraca bezpiecznie tymi istniejącymi kanałami.', difficulty: 'Senior' },
        { q: 'Jakie dwie kluczowe ustawienia WARP są najczęściej pomijane przy Private Network Routing (`10.20.0.0/16`)?', a: '(1) Usunięcie docelowej podsieci z domyślnej listy Split Tunnel **Exclude (`10.0.0.0/8`)** oraz (2) konfiguracja **Local Domain Fallback** wskazująca wewnętrzny DNS.', difficulty: 'Principal' },
        { q: 'Czym różni się ochrona Cloudflare Access od zwykłego przekierowania portu przed aplikacją legacy?', a: 'Tradycyjny firewall dopuszcza ruch do parsera HTTP aplikacji przed uwierzytelnieniem; Access kończy TLS i wymusza IdP+Posture na brzegu przed przesłaniem pierwszego bajtu w głąb sieci.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Konfiguracja HA `cloudflared` oraz audyt Split-Tunnel w WARP',
        objectives: ['Połączyć Public Hostnames i Private CIDR w jednym `config.yml`.', 'Zweryfikować Local Domain Fallback oraz wyłączenie `10.0.0.0/8` z Exclude.'],
        steps: ['Przygotuj plik konfiguracyjny dla 2 replik `cloudflared` z `originServerName`.', 'Przeanalizuj ścieżkę zapytań DNS przy konflikcie w Split Tunnel Exclude.']
      }
    }
  );

  // 4. svc-cf-magic-wan-gre-ipsec-mss
  regTopic(
    'svc-cf-magic-wan-gre-ipsec-mss',
    {
      title: 'Cloudflare Magic WAN: Anycast GRE/IPsec, двосторонні Health Checks і обмеження TCP MSS до 1360 байт',
      designBrief: 'Будуйте відмовостійкі GRE/IPsec тунелі до Anycast VIP Cloudflare, коректно пропускайте ICMP-проби стану тунелю та уникайте blackhole через TCP MSS 1360/1436 байт.',
      overview: '**Cloudflare Magic WAN** використовує подвійні статичні **GRE або IPsec тунелі** до двох окремих **Anycast VIP Cloudflare** (без OSPF/BGP у тунелях), керуючи перемиканням через **ICMP Tunnel Health Checks**. Неправильний підбір TCP MSS (**`1436` для GRE**, **`1360` для IPsec**) або блокування вхідного ICMP через `tunnel0` миттєво паралізує TLS і руйнує звʼязок.',
      keyConcepts: [
        { term: 'Термінація на Anycast VIP і резервування через два ISP', detail: 'Привʼяжіть ISP-1 до Anycast VIP-A, а ISP-2 до VIP-B із різними пріоритетами, щоб не втратити детермінізм асиметрії.' },
        { term: 'ICMP Tunnel Health Checks (`Request` проти `Reply`)', detail: 'Сервери Cloudflare шлють ICMP Echo всередині тунелю; якщо філіальний фаєрвол блокує цей ICMP, усі PoP виключать тунель із маршрутизації!' },
        { term: 'TCP MSS Clamping (`1436` GRE проти `1360` IPsec ESP)', detail: 'Оверхед ESP/NAT-T вимагає **`ip tcp adjust-mss 1360`** (`1436` для GRE), щоб TLS handshake не зависав на ділянках зі зламаним PMTUD.' },
        { term: 'CNI (`Cloudflare Network Interconnect`) для ЦОД', detail: 'Фізичні стики CNI дають змогу запускати повноцінний BGP у хабах ЦОД поруч із легким IPsec у філіях.' }
      ],
      architectureDetails: [
        'Запобігання рекурсивній маршрутизації: `/32` маршрут до зовнішнього Anycast VIP Cloudflare має жорстко дивитися у фізичний інтерфейс ISP (або в окремий underlay VRF)!',
        'Урахування асиметрії при Anycast ingress/egress.',
        'Передумови та попередження про ризик: перш ніж заганяти `0.0.0.0/0` у Magic WAN, доведіть `>= 99%` успішність Health Checks, виключіть рекурсію `/32` VIP та увімкніть `ip tcp adjust-mss 1360`.',
        'Детермінований відкат: тестуйте спершу окремий пілотний VRF чи вищу AD; повернення до локального ISP — це видалення маршруту в пілотному VRF.'
      ],
      cliTitles: [
        'IPsec IKEv2 тунель IOS-XE у Cloudflare Magic WAN із `ip tcp adjust-mss 1360`',
        'Перевірка Crypto SA, Health Check ICMP та `df-bit` тестування (Read-Only)'
      ],
      expected: 'Simulated evidence: `show crypto ipsec sa` фіксує зростання лічильників `encaps/decaps`, `ping ... size 1350 df-bit` проходить 10/10, а TCP MSS зафіксовано на `1360`.',
      comparisonTable: {
        title: 'Бюджет MTU/MSS у тунелях Cloudflare Magic WAN',
        headers: ['Тип тунелю', 'Рекомендований MTU', 'Обовʼязковий TCP MSS', 'Особливості та навантаження'],
        rows: [
          ['Magic WAN **GRE**', '`1476` байт', '**`1436` байт**', 'Без шифрування (24B); низьке CPU; потрібен статичний IP'],
          ['Magic WAN **IPsec (ESP)**', '`1380`–`1400` байт', '**`1360` байт**', 'Шифрування `AES-GCM`; підтримка NAT-T (`UDP/4500`); жорсткий MSS'],
          ['**CNI** (фізичний інтерконект)', '`1500`+ байт', '`1460` байт', 'Виділений BGP-канал на обʼєктах Equinix/CoreSite']
        ]
      },
      troubleshooting: [
        { symptom: 'IPsec Phase 2 активний (`UP`), але Magic WAN позначає тунель як `DOWN`', causes: ['Фаєрвол на філії заблокував вхідні ICMP Echo-проби всередині `Tunnel100` або вибрано невідповідний режим `Reply`/`Request`.'], resolution: ['Дозвольте `ICMP Echo` між кінцями `/31` тунелю та пробами Cloudflare, узгодьте режим `Request/Reply`.'] },
        { symptom: 'Пінг проходить, а HTTPS-сайти зависають одразу після TCP-рукостискання', causes: ['Класичний **PMTUD Blackhole**: великі пакети з сертифікатом фрагментуються або відкидаються без зменшення MSS.'], resolution: ['Задайте **`ip tcp adjust-mss 1360`** на інтерфейсі IPsec-тунелю та перевірте `ping ... size 1350 df-bit`.'] }
      ],
      interviewQA: [
        { q: 'Чому Cloudflare Magic WAN вимагає **`1360` байт** MSS для IPsec на відміну від **`1436` байт** для GRE?', a: 'GRE додає фіксовані 24 байти, залишаючи `1476` MTU (`1436` MSS), тоді як IPsec ESP із NAT-T, IV, падінгом і ICV зменшує корисний простір на `1500`-байтовому каналі до `~1360` байт MSS.', difficulty: 'Principal' },
        { q: 'Як Magic WAN перемикає тунелі між PoP без динамічного BGP всередині кожного філіального GRE/IPsec?', a: 'Кожен PoP Cloudflare періодично впорскує ICMP Health Checks всередину тунелів і динамічно знімає пріоритет або виводить несправні маршрути за порогом SLO.', difficulty: 'Senior' },
        { q: 'Що спричиняє рекурсивний крах при маршруті `0.0.0.0/0` у GRE/IPsec і як його уникнути?', a: 'Інкапсульовані ESP/GRE-пакети до зовнішнього Anycast VIP намагаються зайти назад у самий тунель; потрібні `/32` статичні маршрути до Anycast VIP напряму через шлюз ISP або окремий underlay VRF.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Безпечний underlay для Magic WAN та перевірка `1360`-байтового MSS',
        objectives: ['Виключити рекурсію маршрутизації через `/32` хост-маршрут.', 'Провести діагностику `df-bit` під оверхедом ESP.'],
        steps: ['Налаштуйте IKEv2 `Tunnel100` із `ip tcp adjust-mss 1360` і окремим `/32` underlay маршрутом.', 'Переконайтеся, чому `1472`-байтовий пінг із `df-bit` падає крізь ESP.']
      }
    },
    {
      title: 'Cloudflare Magic WAN: Anycast GRE/IPsec, dwukierunkowe Health Checks i przycinanie TCP MSS do 1360 bajtów',
      designBrief: 'Buduj odporne tunele GRE/IPsec do adresów Anycast VIP Cloudflare, prawidłowo przepuszczaj sondy ICMP oraz unikaj czarnych dziur PMTUD przez TCP MSS 1360/1436 bajtów.',
      overview: '**Cloudflare Magic WAN** opiera się na nadmiarowych tunelach **GRE/IPsec** do dwóch osobnych **Anycast VIP Cloudflare** bez IGP/BGP w tunelach, wykorzystując **ICMP Tunnel Health Checks** do automatycznego przełączania. Brak przycinania TCP MSS (**`1436` dla GRE**, **`1360` dla IPsec**) lub wycięcie ICMP wewnątrz tunelu powoduje zawieszanie sesji HTTPS/TLS.',
      keyConcepts: [
        { term: 'Terminacja Anycast VIP i redundancja dwóch ISP', detail: 'Przypisz ISP-1 do Anycast VIP-A, a ISP-2 do VIP-B z różnymi priorytetami, zachowując spójność ścieżek zwrotnych.' },
        { term: 'ICMP Tunnel Health Checks (`Request` vs `Reply`)', detail: 'Węzły Cloudflare wstrzykują sondy ICMP wewnątrz tunelu; blokada tego ICMP na firewallu powoduje oznaczenie tunelu jako martwego we wszystkich PoP!' },
        { term: 'TCP MSS Clamping (`1436` GRE vs `1360` IPsec ESP)', detail: 'Narzut ESP/NAT-T wymaga **`ip tcp adjust-mss 1360`** (`1436` dla GRE), aby pakiety handshake TLS nie gubiły się na łączach bez poprawnego PMTUD.' },
        { term: 'CNI (`Cloudflare Network Interconnect`) w Data Center', detail: 'Fizyczne połączenia CNI umożliwiają pełny peering BGP w centrach danych równolegle do lekkich tuneli IPsec w oddziałach.' }
      ],
      architectureDetails: [
        'Zapobieganie pętli rekursywnej: trasa `/32` do zewnętrznego Anycast VIP musi iść bezpośrednio przez łącze fizyczne ISP lub osobny underlay VRF.',
        'Świadomość asymetrii przy terminacji Anycast.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed skierowaniem `0.0.0.0/0` w Magic WAN potwierdź `>= 99%` Health Checks, zabezpiecz trasę `/32` underlay i ustaw `ip tcp adjust-mss 1360`.',
        'Deterministyczny rollback: wdrażaj na testowym VRF lub z wyższym AD; usunięcie trasy w VRF natychmiast przywraca bezpośredni ruch przez lokalnego ISP.'
      ],
      cliTitles: [
        'Tunel IPsec IKEv2 IOS-XE do Cloudflare Magic WAN z `ip tcp adjust-mss 1360`',
        'Weryfikacja Crypto SA, sond Health Check oraz testów `df-bit` (Read-Only)'
      ],
      expected: 'Simulated evidence: `show crypto ipsec sa` pokazuje przyrost liczników `encaps/decaps`, `ping ... size 1350 df-bit` przechodzi 10/10, a MSS wynosi `1360`.',
      comparisonTable: {
        title: 'Budżet MTU/MSS tuneli Cloudflare Magic WAN',
        headers: ['Protokół tunelu', 'Zalecane MTU', 'Wymagany TCP MSS', 'Charakterystyka'],
        rows: [
          ['Magic WAN **GRE**', '`1476` bajtów', '**`1436` bajtów**', 'Brak szyfrowania (24B); niskie obciążenie CPU; wymaga stałego IP'],
          ['Magic WAN **IPsec (ESP)**', '`1380`–`1400` bajtów', '**`1360` bajtów**', 'Szyfrowanie `AES-GCM`; obsługa NAT-T (`UDP/4500`); ścisły MSS'],
          ['**CNI** (styk bezpośredni)', '`1500`+ bajtów', '`1460` bajtów', 'Prywatny BGP w obiektach Equinix/CoreSite']
        ]
      },
      troubleshooting: [
        { symptom: 'Faza 2 IPsec widnieje jako `UP`, ale Magic WAN raportuje tunel jako `DOWN`', causes: ['Firewall oddziałowy blokuje przychodzące pakiety ICMP Echo wewnątrz `Tunnel100` lub tryb `Reply/Request` nie zgadza się ze stanowością.'], resolution: ['Zezwól na `ICMP Echo` między końcami `/31` tunelu i sondami Cloudflare oraz dopasuj kierunek Health Check.'] },
        { symptom: 'Mały ping działa, lecz strony HTTPS i duże żądania API zawieszają się po TLS ClientHello', causes: ['**PMTUD Blackhole**: zaszyfrowany pakiet ESP przekracza MTU ISP, a komunikaty ICMP Fragmentation Needed są filtrowane.'], resolution: ['Włącz **`ip tcp adjust-mss 1360`** na interfejsie tunelu IPsec i sprawdź `ping ... size 1350 df-bit`.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Cloudflare Magic WAN zaleca **`1360` bajtów** MSS dla IPsec zamiast **`1436` bajtów** jak w GRE?', a: 'GRE dodaje stałe 24 bajty (`1476` MTU -> `1436` MSS), podczas gdy ESP z NAT-T, IV, paddingiem i ICV ogranicza bezpieczny ładunek TCP na łączach 1500B do `1360` bajtów MSS.', difficulty: 'Principal' },
        { q: 'Jak PoP Cloudflare wykonują failover w Magic WAN bez dynamicznego BGP w tunelach oddziałowych?', a: 'Poprzez **Tunnel Health Checks**: każdy PoP wysyła okresowo sondy ICMP wewnątrz tunelu i automatycznie obniża priorytet lub wycofuje wadliwe trasy poniżej progu SLO.', difficulty: 'Senior' },
        { q: 'Co powoduje rekursywne zapętlenie tunelu przy trasie `0.0.0.0/0` i jak temu zapobiec?', a: 'Zewnętrzne pakiety ESP/GRE kierowane do Anycast VIP wracają do wnętrza tunelu zamiast wychodzić przez ISP; wymagana jest trasa hostowa `/32` do Anycast VIP przez fizyczną bramę ISP (lub osobny underlay VRF).', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Lab: Bezpieczny underlay Magic WAN i dobór MSS `1360` bajtów',
        objectives: ['Wykluczyć rekursję tras przez statyczną trasę `/32`.', 'Zweryfikować pakiety `df-bit` przez tunel ESP.'],
        steps: ['Zbuduj konfigurację IKEv2 `Tunnel100` z `ip tcp adjust-mss 1360` i trasą `/32` underlay.', 'Sprawdź na testach `df-bit`, dlaczego rozmiar 1472 nie przechodzi przez ESP.']
      }
    }
  );

  // 5. svc-cf-waf-gateway-terraform-gitops
  regTopic(
    'svc-cf-waf-gateway-terraform-gitops',
    {
      title: 'Cloudflare WAF Custom Rules, Zero Trust Gateway DNS/HTTP та Terraform GitOps',
      designBrief: 'Керуйте фазами Rulesets Engine без перезапису існуючих правил WAF, поєднуйте фільтрацію Gateway DNS/L4/HTTP з WARP і підтримуйте декларативний стан у Terraform.',
      overview: 'У сучасному Cloudflare **Rulesets Engine** одна фаза (`http_request_firewall_custom`) зберігає єдиний монолітний список правил на зону! Запуск нового `cloudflare_ruleset` у Terraform без попереднього імпорту **миттєво видаляє всі ручні правила GUI**, тому промислові команди поєднують `cf-terraforming` імпорт із жорстким GitOps PR-ревʼю.',
      keyConcepts: [
        { term: 'Порядок фаз Rulesets Engine (`Custom` -> `Rate Limit` -> `Managed WAF`)', detail: 'Правило `Skip` у WAF Custom Rules дає змогу пропустити параноїдальні перевірки OWASP виключно для вузьких довірених webhook/SCIM шляхів.' },
        { term: 'Три рівні Gateway (`DNS` -> `Network L4` -> `HTTP L7`)', detail: 'DNS відсікає C2/шкідливі домени без розшифрування, Network контролює не-HTTP порти, HTTP застосовує TLS-дешифрацію та DLP.' },
        { term: 'Пастка монолітного ресурсу `cloudflare_ruleset` у Terraform', detail: 'Кожна фаза має лише один ruleset; `terraform apply` без імпорту ручних правил зітре наявний WAF.' },
        { term: 'Розслідування за `CF-Ray` і `RuleID`', detail: 'Кожне блокування віддає унікальний `CF-Ray`, за яким миттєво знаходиться точний вираз спрацювання в Security Events.' }
      ],
      architectureDetails: [
        'Хірургічні винятки `Skip` замість глобального відключення Managed Ruleset.',
        'Пайплайн GitOps: `cf-terraforming` імпорт -> PR review `terraform plan` -> apply.',
        'Передумови та попередження про ризик: завжди тестуйте нові WAF-правила в режимі **`Log` або `Managed Challenge`** протягом 48–72 годин перед жорстким `Block` на бойових API.',
        'Детермінований відкат: кожна правка зафіксована в Git; відкат помилкового правила — один `git revert` + `terraform apply` (`< 30s`).'
      ],
      cliTitles: [
        'Декларативний WAF Custom Ruleset у Terraform HCL (`cloudflare_ruleset`)',
        'Імпорт brownfield-правил через `cf-terraforming` і контроль `terraform plan`'
      ],
      expected: 'Simulated evidence: `terraform plan` показує `0 to destroy` після імпорту через `cf-terraforming`, а `Skip` правило пропускає SCIM-колбек із перевірених IP.',
      comparisonTable: {
        title: 'Рівні інспекції Cloudflare Rulesets та Gateway',
        headers: ['Шар / Фаза', 'Бачить розшифрований TLS?', 'Безпечний пілот', 'Типова помилка'],
        rows: [
          ['Gateway **DNS**', 'Ні (лише FQDN)', 'Log / Audit', 'Браузери з DoH обходять UDP/53 без WARP HTTP фільтра'],
          ['WAF **Custom Rules**', 'Так (HTTP/TLS на краю)', '`Log` або `Managed Challenge`', 'Застосування Terraform без імпорту стирає ручні правила'],
          ['WAF **Managed Ruleset**', 'Так (сигнатури OWASP)', 'Log -> Block по групах', 'Жорсткий блок JSON/GraphQL замість точкового виключення']
        ]
      },
      troubleshooting: [
        { symptom: 'Перший `terraform apply` знищив 14 ручних правил WAF на бойовій зоні', causes: ['Фаза `http_request_firewall_custom` перезаписала весь масив правил новим ресурсом без попереднього імпорту.'], resolution: ['Відновіть попередню ревізію з Audit Log і виконайте `cf-terraforming` + `terraform import` перед повторним apply.'] },
        { symptom: 'Легітимний GraphQL/JSON API почав отримувати `403 Forbidden` після увімкнення OWASP', causes: ['Службові поля JSON активували правила SQLi/XSS у Managed Ruleset.'], resolution: ['Знайдіть `RuleID` через `CF-Ray` і додайте вузький `Skip` за точним шляхом API та умовою.'] }
      ],
      interviewQA: [
        { q: 'Чому додавання нового ресурсу `cloudflare_ruleset` у Terraform здатне спричинити миттєвий інцидент безпеки?', a: 'Кожна фаза Rulesets Engine у зоні утримує єдиний список правил; застосування нового ресурсу перезаписує всі наявні ручні правила, доки їх не імпортовано.', difficulty: 'Principal' },
        { q: 'Яка безпечна послідовність увімкнення Managed WAF на високонавантаженому API?', a: 'Старт у режимі `Log`, збір `CF-Ray` хибних спрацювань за 48–72 год, додавання вузьких `Skip` правил і лише потім переведення на `Block`.', difficulty: 'Senior' },
        { q: 'Чому користувач із політикою Gateway DNS все ще може відкривати заборонений сайт у Chrome?', a: 'Через **DNS-over-HTTPS (DoH)** у браузері або QUIC в обхід UDP/53 — потрібно блокувати DoH-канарки та фільтрувати через WARP Tunnel 2.0 + Gateway HTTP.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Безпечний `Skip` виняток у WAF і перевірка `terraform plan` на видалення',
        objectives: ['Написати вираз `http_request_firewall_custom` для SCIM webhook.', 'Проконтролювати `0 to destroy` у `terraform plan`.'],
        steps: ['Складіть HCL-блок із `skip` для довіреної IP-підмережі та `block` для зовнішнього `/admin`.', 'Опишіть відкат через ревізію правил у Cloudflare Audit Log.']
      }
    },
    {
      title: 'Cloudflare WAF Custom Rules, Zero Trust Gateway DNS/HTTP oraz Terraform GitOps',
      designBrief: 'Zarządzaj fazami Rulesets Engine bez nadpisywania istniejących reguł WAF, łącz filtrowanie Gateway DNS/L4/HTTP z WARP i utrzymuj stan deklaratywnie w Terraform.',
      overview: 'W nowoczesnym **Rulesets Engine** faza `http_request_firewall_custom` przechowuje pojedynczą listę reguł strefy. Uruchomienie `cloudflare_ruleset` w Terraform bez wcześniejszego importu **kasuje wszystkie reguły wyklikane w panelu**, dlatego w produkcji stosuje się `cf-terraforming` oraz bramki `terraform plan` w CI.',
      keyConcepts: [
        { term: 'Kolejność faz Rulesets Engine (`Custom` -> `Rate Limit` -> `Managed WAF`)', detail: 'Akcja `Skip` w Custom Rules pozwala ominąć restrykcyjne reguły OWASP wyłącznie dla wąskich zaufanych endpointów webhook/SCIM.' },
        { term: 'Trzy warstwy Gateway (`DNS` -> `Network L4` -> `HTTP L7`)', detail: 'DNS wycina złośliwe domeny bez deszyfracji, Network kontroluje porty nie-HTTP, HTTP obsługuje inspekcję TLS i DLP.' },
        { term: 'Pułapka zasobu `cloudflare_ruleset` w Terraform', detail: 'Jedna faza przyjmuje jeden zestaw reguł; `apply` bez importu nadpisuje konfigurację panelową.' },
        { term: 'Śledzenie incydentów przez `CF-Ray` i `RuleID`', detail: 'Każda blokada zwraca nagłówek `CF-Ray`, pozwalający błyskawicznie wskazać dopasowaną regułę w Security Events.' }
      ],
      architectureDetails: [
        'Chirurgiczne wyjątki `Skip` zamiast wyłączania całego Managed Ruleset.',
        'Workflow GitOps: import `cf-terraforming` -> PR review `terraform plan` -> apply.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nowe reguły WAF uruchamiaj w trybie **`Log` lub `Managed Challenge`** na 48–72 godziny przed włączeniem twardego `Block` na produkcyjnych API.',
        'Deterministyczny rollback: każda zmiana leży w Git; wycofanie wadliwej reguły to `git revert` + `terraform apply` (`< 30s`).'
      ],
      cliTitles: [
        'Deklaratywny WAF Custom Ruleset w Terraform HCL (`cloudflare_ruleset`)',
        'Import istniejących reguł przez `cf-terraforming` i weryfikacja `terraform plan`'
      ],
      expected: 'Simulated evidence: po imporcie `cf-terraforming` plan wskazuje `0 to destroy`, a reguła `Skip` przepuszcza callback SCIM z dozwolonych adresów bez wyłączania ochrony OWASP.',
      comparisonTable: {
        title: 'Warstwy egzekwowania Cloudflare Rulesets i Gateway',
        headers: ['Warstwa / Faza', 'Widzi ruch po TLS?', 'Bezpieczny pilotaż', 'Typowy błąd'],
        rows: [
          ['Gateway **DNS**', 'Nie (tylko FQDN)', 'Log / Audit', 'Przeglądarki z DoH omijają UDP/53 bez filtra HTTP w WARP'],
          ['WAF **Custom Rules**', 'Tak (HTTP/TLS na brzegu)', '`Log` lub `Managed Challenge`', 'Terraform bez importu usuwa istniejące reguły panelowe'],
          ['WAF **Managed Ruleset**', 'Tak (sygnatury OWASP)', 'Log -> Block per grupa', 'Twarda blokada API JSON/GraphQL bez wyjątków ścieżkowych']
        ]
      },
      troubleshooting: [
        { symptom: 'Pierwszy `terraform apply` usunął 14 ręcznie dodanych reguł WAF na produkcji', causes: ['Zasób `cloudflare_ruleset` zastąpił całą listę w fazie `http_request_firewall_custom` bez uprzedniego importu.'], resolution: ['Przywróć poprzednią rewizję z Audit Log, po czym wykonaj `cf-terraforming` + `terraform import`.'] },
        { symptom: 'Poprawne zapytania JSON/GraphQL dostają `403 Forbidden` po włączeniu OWASP', causes: ['Struktura JSON wyzwoliła reguły SQLi/XSS w Managed Ruleset.'], resolution: ['Namierz `RuleID` po `CF-Ray` i utwórz wąski wyjątek `Skip` wyłącznie dla tej ścieżki API.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego wdrożenie nowego zasobu `cloudflare_ruleset` w Terraform potrafi nagle wyłączyć ochronę istniejącej strefy?', a: 'Faza Rulesets Engine akceptuje jeden kompletny zestaw reguł; bez wcześniejszego zaimportowania reguł panelowych nowy zasób nadpisuje je do zera.', difficulty: 'Principal' },
        { q: 'Jaka jest najbezpieczniejsza sekwencja wdrożenia Managed WAF na działającym produkcyjnym API?', a: 'Tryb `Log` przez 48–72 godziny, analiza fałszywych alarmów po `CF-Ray`/`RuleID`, dodanie precyzyjnych reguł `Skip` i dopiero przejście na `Block`.', difficulty: 'Senior' },
        { q: 'Dlaczego mimo aktywnej polityki Gateway DNS użytkownik nadal wchodzi na zablokowaną witrynę w Chrome?', a: 'Przeglądarka może używać **DNS-over-HTTPS (DoH)** lub QUIC poza portem UDP/53 — należy wymusić ruch przez WARP Tunnel 2.0 + Gateway HTTP oraz wyłączyć kanarka DoH.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Precyzyjny wyjątek `Skip` w WAF oraz kontrola braku zniszczeń w `terraform plan`',
        objectives: ['Napisać regułę `http_request_firewall_custom` dla SCIM webhook.', 'Zweryfikować `0 to destroy` w planie Terraform.'],
        steps: ['Stwórz blok HCL ze `skip` dla zaufanego IdP i `block` dla zewnętrznego `/admin`.', 'Opisz procedurę przywrócenia wersji z Cloudflare Audit Log.']
      }
    }
  );

  // 6. svc-akamai-property-manager-caching-origin-shield
  regTopic(
    'svc-akamai-property-manager-caching-origin-shield',
    {
      title: 'Akamai Property Manager (PAPI), нормалізація Cache Key, Origin Shield та SureRoute',
      designBrief: 'Структуруйте дерево правил Akamai Property Manager, захищайте бекенди Tiered Distribution (Origin Shield) і SureRoute та усувайте Cache Stampede.',
      overview: '**Akamai Property Manager (`PAPI`)** компілює дерево правил у периферійну логіку Edge-вузлів, **Tiered Distribution (`Origin Shield`)** згортає тисячі глобальних промахів кешу до регіональних батьківських вузлів, а **SureRoute** шукає найшвидші маршрути інтернетом для динамічного трафіку. Зайві query-параметри в **Cache Key** або відсутній Origin Shield миттєво перевантажують бекенд.',
      keyConcepts: [
        { term: 'Staging проти Production і заголовок `Pragma: akamai-x-*`', detail: 'Завжди перевіряйте зміни спочатку на **Akamai Staging** із debug-заголовками `akamai-x-cache-on` та `akamai-x-get-cache-key` перед публікацією у Production.' },
        { term: 'Tiered Distribution (`Origin Shield`) проти Stampede', detail: 'Збирає промахи всіх периферійних PoP через виділений батьківський шар біля вашого ЦОД, знижуючи навантаження на Origin у десятки разів.' },
        { term: 'Динамічна оптимізація SureRoute', detail: 'Неперервно тестує транзитні шляхи за легким тестовим файлом на Origin для обходу BGP-заторів на динамічних POST/API.' },
        { term: 'Нормалізація Cache Key і облік `CP Code`', detail: 'Вирізання маркетингових параметрів (`utm_*`) із Cache Key через Cache ID Modification запобігає падінню Cache Hit Ratio до нуля.' }
      ],
      architectureDetails: [
        'Site Shield скорочує список дозволених IP на фаєрволі Origin до компактної мапи батьківських щитів.',
        'Діагностика через `Pragma: akamai-x-cache-on, akamai-x-check-cacheable` миттєво розкриває `TCP_HIT`/`TCP_MISS` і `X-Cache-Key`.',
        'Передумови та попередження про ризик: ніколи не штовхайте неперевірену версію PAPI одразу в Production (відкат займає 5–10 хв) і ніколи не кешуйте відповіді із `Set-Cookie` без його очищення.',
        'Детермінований відкат: кожна версія Property в Akamai незмінна (`v42`, `v43`); просто реактивуйте попередню версію у PAPI.'
      ],
      cliTitles: [
        'Аналіз `Pragma: akamai-x-*` заголовків кешу, Cache Key і перевірка Staging (`curl`)',
        'Перегляд активацій і відкат версії Property через Akamai CLI (`akamai property-manager`)'
      ],
      expected: 'Simulated evidence: `X-Cache: TCP_HIT` та `X-Cache-Remote: TCP_HIT` підтверджують кешування на Edge і Origin Shield без потрапляння `utm_source` у `X-Cache-Key`.',
      comparisonTable: {
        title: 'Механізми розвантаження та доставки Akamai',
        headers: ['Компонент', 'Яку проблему вирішує', 'Що ламається без нього', 'Ознака перевірки'],
        rows: [
          ['**Tiered Distribution (Origin Shield)**', 'Обʼєднує промахи PoP через parent-шар', 'Лавина запитів на Origin при прогріві/сбросі кешу', 'Заголовок `X-Cache-Remote`'],
          ['**SureRoute**', 'Обходить деградований інтернет-транзит', 'Сплеск RTT динамічних API при втратах у провайдерів', 'Доступний `sureroute-test-object` на Origin'],
          ['**Site Shield**', 'Звужує вхідний allow-list фаєрвола Origin', 'Складний і небезпечний доступ з тисяч Edge IP', 'Фаєрвол приймає лише Site Shield CIDR'],
          ['**Cache ID / Query Filter**', 'Прибирає `utm_*`/`fbclid` із ключа кешу', 'Hit Ratio падає майже до `0%`', 'Чистий `X-Cache-Key`']
        ]
      },
      troubleshooting: [
        { symptom: 'CPU Origin зростає до 100% щоразу під час email-розсилки з параметрами `?utm_campaign=`', causes: ['Типовий **Cache Key** вмикає весь query string, роблячи кожний клік промахом кешу.'], resolution: ['Налаштуйте Cache ID Modification із ігноруванням `utm_*`, протестуйте `akamai-x-get-cache-key` на Staging і активуйте Production.'] },
        { symptom: 'Статика показує `X-Check-Cacheable: NO` попри правило кешування в Property Manager', causes: ['Бекенд повертає `Set-Cookie` або `Cache-Control: private`, або нижче правило у дереві перекрило налаштування.'], resolution: ['Перевірте вихідні заголовки та `akamai-x-get-extracted-values`, виріжте `Set-Cookie` на статичних шляхах.'] }
      ],
      interviewQA: [
        { q: 'Навіщо поєднувати **Tiered Distribution (Origin Shield)** і **Site Shield** на периметрі ЦОД?', a: 'Tiered Distribution згортає глобальні cache-miss на батьківських вузлах, а Site Shield стискає пул IP цих вузлів до стабільної мапи для жорсткого allow-list на фаєрволі Origin.', difficulty: 'Principal' },
        { q: 'Як за 10 секунд довести причину cache miss у Akamai: `Set-Cookie`, зайві query-параметри чи порядок правил?', a: 'Додати заголовок `Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key` і прочитати `X-Check-Cacheable` та обчислений `X-Cache-Key`.', difficulty: 'Senior' },
        { q: 'Яку функцію виконує **SureRoute** і через який простий дефект на сервері він мовчки зупиняється?', a: 'Вимірює альтернативні шляхи інтернетом для динамічного трафіку; зупиняється, якщо тестовий файл `sureroute-test-object` на Origin видалений (404) або заблокований.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит `Cache Key` у Akamai та дисципліна Staging-тестування',
        objectives: ['Розшифровувати `X-Cache` і `X-Cache-Remote`.', 'Запобігати фрагментації кешу маркетинговими параметрами.'],
        steps: ['Проаналізуйте заголовки відповіді на `?utm_source=mail`.', 'Опишіть послідовність Staging-перевірки й відкату версії через PAPI CLI.']
      }
    },
    {
      title: 'Akamai Property Manager (PAPI), klucze Cache Key, Origin Shield i SureRoute',
      designBrief: 'Projektuj drzewo reguł Akamai Property Manager, chroń backend przez Tiered Distribution (Origin Shield) oraz SureRoute i eliminuj efekt cache stampede.',
      overview: '**Akamai Property Manager (`PAPI`)** kompiluje reguły do logiki węzłów Edge, **Tiered Distribution (`Origin Shield`)** skupia pudła cache z całego świata w warstwie nadrzędnej przed originem, a **SureRoute** dynamicznie wybiera najszybszą ścieżkę dla ruchu niebuforowalnego. Śmieciowe parametry zapytania w **Cache Key** lub brak Origin Shield błyskawicznie przeciążają backend.',
      keyConcepts: [
        { term: 'Staging vs Production oraz nagłówki `Pragma: akamai-x-*`', detail: 'Zawsze weryfikuj nowe wersje PAPI najpierw na **Akamai Staging** z nagłówkami `akamai-x-cache-on` i `akamai-x-get-cache-key` przed wdrożeniem na Production.' },
        { term: 'Tiered Distribution (`Origin Shield`) przeciwko stampede', detail: 'Gromadzi żądania cache-miss ze wszystkich światowych PoP przez węzły nadrzędne blisko originu, redukując liczbę zapytań do backendu.' },
        { term: 'Optymalizacja dynamiczna SureRoute', detail: 'Ciągle sonduje wiele tras w internecie za pomocą lekkiego obiektu testowego na originie, omijając przeciążone styki BGP dla zapytań dynamicznych.' },
        { term: 'Normalizacja Cache Key i raportowanie `CP Code`', detail: 'Wycięcie parametrów śledzących (`utm_*`) przez Cache ID Modification chroni wskaźnik trafień przed spadkiem do zera.' }
      ],
      architectureDetails: [
        'Site Shield redukuje listę źródłowych IP dopuszczonych na firewallu Origin do małej, przewidywalnej mapy CIDR.',
        'Nagłówki `Pragma: akamai-x-cache-on, akamai-x-check-cacheable` ujawniają natychmiast `TCP_HIT`/`TCP_MISS` i `X-Cache-Key`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie publikuj nieprzetestowanej konfiguracji PAPI prosto na Production (aktywacja i rollback trwają ok. 5–10 min) ani nie cache’uj odpowiedzi z `Set-Cookie`.',
        'Deterministyczny rollback: każda wersja Property jest niezmienna (`v42`, `v43`); wystarczy ponownie aktywować poprzednią wersję w PAPI.'
      ],
      cliTitles: [
        'Inspekcja nagłówków `Pragma: akamai-x-*`, Cache Key i testy na Staging (`curl`)',
        'Lista aktywacji oraz rollback wersji Property w Akamai CLI (`akamai property-manager`)'
      ],
      expected: 'Simulated evidence: `X-Cache: TCP_HIT` i `X-Cache-Remote: TCP_HIT` potwierdzają warstwowe buforowanie bez parametrów `utm_source` w `X-Cache-Key`.',
      comparisonTable: {
        title: 'Mechanizmy odciążania i dostarczania Akamai',
        headers: ['Komponent', 'Rozwiązywany problem', 'Skutek braku wdrożenia', 'Sygnał weryfikacji'],
        rows: [
          ['**Tiered Distribution (Origin Shield)**', 'Konsoliduje pudła cache przez węzły parent', 'Lawina jednoczesnych żądań do origin przy czyszczeniu cache', 'Nagłówek `X-Cache-Remote`'],
          ['**SureRoute**', 'Omija zdegradowane trasy tranzytowe', 'Skoki RTT dla API przy stratach pakietów u operatorów', 'Dostępny `sureroute-test-object` na originie'],
          ['**Site Shield**', 'Ogranicza wejście na firewall Origin do małej mapy', 'Konieczność utrzymywania tysięcy IP brzegowych', 'Firewall dopuszcza wyłącznie pule Site Shield'],
          ['**Cache ID / Query Filter**', 'Usuwa `utm_*`/`fbclid` z klucza cache', 'Hit Ratio spada niemal do `0%`', 'Czysty `X-Cache-Key`']
        ]
      },
      troubleshooting: [
        { symptom: 'CPU serwera Origin rośnie do 100% przy każdej kampanii mailingowej z parametrami `?utm_campaign=`', causes: ['Domyślny **Cache Key** zawiera cały query string, traktując każdy link marketingowy jako osobny obiekt.'], resolution: ['Skonfiguruj Cache ID Modification ignorujący `utm_*`, zweryfikuj `akamai-x-get-cache-key` na Staging i aktywuj na Production.'] },
        { symptom: 'Statyczne zasoby pokazują `X-Check-Cacheable: NO` mimo reguły cache w Property Manager', causes: ['Backend wysyła `Set-Cookie` albo `Cache-Control: private`, lub niższa reguła w drzewie nadpisuje buforowanie.'], resolution: ['Sprawdź nagłówki origin oraz `akamai-x-get-extracted-values` i usuń `Set-Cookie` dla ścieżek statycznych.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego warto łączyć **Tiered Distribution (Origin Shield)** z **Site Shield** przed korporacyjnym Data Center?', a: 'Tiered Distribution ogranicza liczbę połączeń cache-miss kierowanych do originu, a Site Shield zawęża pule źródłowe tych rodziców do niewielkiego zestawu prefiksów dla reguł firewalla.', difficulty: 'Principal' },
        { q: 'Jak w 10 sekund sprawdzić powód pudła cache w Akamai: `Set-Cookie`, parametry zapytania czy kolejność reguł?', a: 'Wysłać `Pragma: akamai-x-cache-on, akamai-x-check-cacheable, akamai-x-get-cache-key` i odczytać `X-Check-Cacheable` oraz finalny `X-Cache-Key`.', difficulty: 'Senior' },
        { q: 'Do czego służy **SureRoute** i przez jaki prosty brak na serwerze przestaje działać?', a: 'Testuje wiele ścieżek internetowych w czasie rzeczywistym dla dynamicznego ruchu; przestaje optymalizować, gdy obiekt `sureroute-test-object` na originie zwraca 404 lub timeout.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Audyt `Cache Key` w Akamai i walidacja na środowisku Staging',
        objectives: ['Interpretować nagłówki `X-Cache` i `X-Cache-Remote`.', 'Chronić współczynnik trafień cache przed parametrami śledzącymi.'],
        steps: ['Przeanalizuj odpowiedź dla `?utm_source=mail`.', 'Przygotuj checklistę testu Staging oraz procedurę rollbacku wersji PAPI.']
      }
    }
  );

  // 7. svc-akamai-gtm-edge-dns-failover
  regTopic(
    'svc-akamai-gtm-edge-dns-failover',
    {
      title: 'Akamai Global Traffic Management (GTM), Liveness-проби, CNAME-ланцюжки та DNS Failover',
      designBrief: 'Проєктуйте багаторегіональний DNS-балансир на Akamai GTM, узгоджуйте Liveness-агенти з брандмауерами та уникайте затримок через великі TTL і централізований DNS.',
      overview: '**Akamai GTM** забезпечує глобальне DNS-балансування між ЦОД і хмарами через делегування `CNAME -> *.akadns.net`. Більшість інцидентів стається через довгий TTL (`3600s`), блокування **IP-діапазонів GTM Liveness Agents** на периметровому IPS (що одночасно «кладе» всі ЦОД) або спотворення географії через єдиний централізований корпоративний резолвер без EDNS Client Subnet.',
      keyConcepts: [
        { term: 'Edge DNS проти GTM (`*.akadns.net` і Zone Apex `ALIAS`)', detail: 'Статичні записи обслуговує Edge DNS; динамічні маршрутні відповіді генеруються в `.akadns.net` із коротким `TTL 30s–60s`.' },
        { term: 'Розподілені Liveness-тести і пастка IPS/Geo-IP', detail: 'Агенти GTM опитують ЦОД із різних точок світу; якщо IPS відкине їхні проби, GTM оголосить аварію всіх майданчиків одразу!' },
        { term: 'Режими `Failover`, `Weighted` і `Geographic / Load Feedback`', detail: '`Failover (100/0)` тримає резерв сухим до збою; `Geographic` скеровує трафік у найближчий здоровий регіон.' },
        { term: 'Спотворення геолокації без EDNS Client Subnet (`ECS`)', detail: 'Коли європейські філії шлють DNS через єдиний проксі у США, GTM бачить американський резолвер і шле користувачів ЄС через Атлантику.' }
      ],
      architectureDetails: [
        'Ланцюжок **Akamai Edge CDN -> Origin GTM (`*.akadns.net`)** робить аварійний перехід миттєвим між краєм і Origin без очікування клієнтських DNS-кешів.',
        'Плавний вивід на обслуговування зменшенням ваги до `0` (`5x TTL`) замість жорсткого падіння сервісу.',
        'Передумови та попередження про ризик: не ставте великий TTL (`3600s`), завжди додавайте резервну ціль останньої інстанції і внесіть діапазони GTM Probe Agents у білий список IPS.',
        'Детермінований відкат: ваги й активність ЦОД у GTM версіонуються та змінюються за ~`30s`.'
      ],
      cliTitles: [
        'Трасування CNAME-ланцюжка GTM, перевірка TTL і тестування ECS (`dig`)',
        'Вимоги до ендпоінта `/healthz/gtm` на бекенд-балансувальнику'
      ],
      expected: 'Simulated evidence: `dig` показує перехід на `.akadns.net` із TTL `30s` і різними IP для EU vs US `+subnet=`, а відключення `/healthz/gtm` перемикає відповідь на DR VIP.',
      comparisonTable: {
        title: 'Топології балансування Akamai GTM',
        headers: ['Режим', 'Розподіл трафіку', 'Сценарій застосування', 'Головний ризик'],
        rows: [
          ['**Failover (`100` / `0`)**', '100% на Основний до збою проби', 'Stateful ERP/БД із активним-пасивним DR', 'Неперевірений холодний DR без регулярних DR-тестів'],
          ['**Geographic Mapping**', 'Регіональна привʼязка клієнтів', 'Глобальні SaaS та API', 'Централізований корпоративний DNS ламає точність геолокації'],
          ['**CDN + Origin GTM**', 'Край кешує, GTM перемикає лише бекенд', 'E-commerce та високонавантажені портали', 'Узгодженість таймаутів Origin Failover у PAPI з GTM']
        ]
      },
      troubleshooting: [
        { symptom: 'GTM перемкнув трафік у DR, хоча локально основний ЦОД працює бездоганно', causes: ['Периметровий IPS заблокував запити **Akamai GTM Liveness Agents** на `/healthz/gtm`.'], resolution: ['Додайте актуальний список IP агентів GTM у виключення rate-limit/IPS на периметровому фаєрволі.'] },
        { symptom: 'Після перемикання GTM 40% користувачів ще півгодини стукають у впалий ЦОД', causes: ['Зовнішній `CNAME` або проміжний провайдерський резолвер закешував високий `TTL` (`1800s–3600s`).'], resolution: ['Знизьте зовнішній і GTM TTL до `30s–300s` та поставте перед API Akamai Edge CDN із Origin GTM.'] }
      ],
      interviewQA: [
        { q: 'Чому схема **Akamai Edge CDN -> GTM Origin** швидше реагує на падіння ЦОД, ніж прямий GTM до клієнтів?', a: 'Браузери й провайдерські резолвери часто ігнорують малі TTL, тоді як Edge-сервери Akamai самі керують пулами підключень до `.akadns.net` і миттєво переключаються на DR без затримок на стороні клієнта.', difficulty: 'Principal' },
        { q: 'Що станеться при ввімкненні жорсткого Geo-IP або HTTP rate-limiting без винятків для агентів GTM?', a: 'Розподілені Liveness-тести заблокуються на фаєрволі, GTM вважатиме всі ЦОД мертвими й перейде на статичну заглушку.', difficulty: 'Senior' },
        { q: 'Як корпоративний тунель або центральний DNS-проксі може зіпсувати Geographic Mapping у GTM?', a: 'Без EDNS0 Client Subnet (`ECS`) GTM визначає локацію за IP самого рекурсивного резолвера — скеровуючи європейських працівників через центральний американський резолвер до США.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Делегування GTM, бюджет TTL і білий список Liveness-агентів',
        objectives: ['Перевірити повний ланцюжок CNAME та реальні TTL через `dig`.', 'Розробити контрольний перелік підготовки до DR-перемикання.'],
        steps: ['Протестуйте `dig +subnet=` і звірте TTL на всіх ланках.', 'Опишіть послідовність: `дозволи на фаєрволі -> зниження ваги 100->0 -> тест DR -> відкат`.']
      }
    },
    {
      title: 'Akamai Global Traffic Management (GTM), testy Liveness, łańcuchy CNAME i DNS Failover',
      designBrief: 'Projektuj wieloregionowe równoważenie ruchu DNS w Akamai GTM, dopuszczaj sondy Liveness na firewallach i unikaj opóźnień przez zawyżone TTL lub scentralizowany DNS.',
      overview: '**Akamai GTM** realizuje globalne GSLB w warstwie DNS przez delegację `CNAME -> *.akadns.net`. Najczęstsze awarie wynikają ze zbyt długiego TTL (`3600s`), wycięcia **adresów IP agentów Liveness GTM** przez IPS (co oznacza fałszywą śmierć wszystkich DC) lub przekłamania geografii przy wspólnym resolverze bez EDNS Client Subnet.',
      keyConcepts: [
        { term: 'Edge DNS vs GTM (`*.akadns.net` i Zone Apex `ALIAS`)', detail: 'Rekordy statyczne obsługuje Edge DNS; dynamiczne odpowiedzi GTM żyją w `.akadns.net` z krótkim `TTL 30s–60s`.' },
        { term: 'Rozproszone testy Liveness i pułapka IPS/Geo-IP', detail: 'Agenci GTM odpytują VIP-y z całego świata; zablokowanie ich na firewallu sprawia, że GTM oznacza wszystkie centra jako niedostępne.' },
        { term: 'Tryby `Failover`, `Weighted` i `Geographic / Load Feedback`', detail: '`Failover (100/0)` trzyma DR bez ruchu aż do awarii; `Geographic` kieruje do najbliższego zdrowego regionu.' },
        { term: 'Przekłamanie geolokalizacji bez EDNS Client Subnet (`ECS`)', detail: 'Gdy oddziały w Europie pytają przez centralny resolver w USA bez ECS, GTM kieruje użytkowników EU przez Atlantyk.' }
      ],
      architectureDetails: [
        'Łańcuch **Akamai Edge CDN -> Origin GTM (`*.akadns.net`)** przenosi przełączanie awaryjne na warstwę Edge->Origin bez czekania na wygaśnięcie cache DNS u klientów.',
        'Planowe opróżnianie DC wagą `0` (`5x TTL`) zamiast nagłego wyłączenia serwerów.',
        'Warunki wstępne i ostrzeżenie o ryzyku: unikaj TTL `3600s`, skonfiguruj rezerwowy cel awaryjny i dodaj pule GTM Probe Agents na białą listę IPS.',
        'Deterministyczny rollback: wagi i aktywność celów GTM są wersjonowane i propagują się w ok. `30s`.'
      ],
      cliTitles: [
        'Śledzenie łańcucha CNAME GTM, kontrola TTL oraz symulacja ECS (`dig`)',
        'Wzorzec zdrowego endpointu `/healthz/gtm` na originie'
      ],
      expected: 'Simulated evidence: `dig` pokazuje skok `.akadns.net` z TTL `30s` i różne IP dla podanego `+subnet=` EU vs US, a wyłączenie `/healthz/gtm` przełącza odpowiedź na DR VIP.',
      comparisonTable: {
        title: 'Topologie sterowania ruchem Akamai GTM',
        headers: ['Tryb', 'Rozkład ruchu', 'Najlepsze użycie', 'Główna pułapka'],
        rows: [
          ['**Failover (`100` / `0`)**', '100% Primary aż do awarii sondy', 'Stateful ERP/DB z pasywnym DR', 'Nieprzetestowany DR zawodzi w trakcie realnego kryzysu'],
          ['**Geographic Mapping**', 'Mapowanie kontynentu/kraju klienta', 'Globalne SaaS i API', 'Scentralizowany firmowy resolver zaburza geolokalizację'],
          ['**CDN + Origin GTM**', 'Edge buforuje, GTM kieruje połączenia do origin', 'E-commerce i portale webowe', 'Niezgodność timeoutów Origin Failover w PAPI i GTM']
        ]
      },
      troubleshooting: [
        { symptom: 'GTM przełączył ruch na DR mimo pełnej sprawności głównego Data Center', causes: ['Firmowy IPS lub reguła rate-limit zablokowała sondy **Akamai GTM Liveness Agents** kierowane na `/healthz/gtm`.'], resolution: ['Wpisz aktualne pule adresowe agentów GTM na białą listę IPS i limitów HTTP.'] },
        { symptom: 'Po failoverze w GTM 40% użytkowników nadal trafia na nieczynny DC przez 30 minut', causes: ['Zewnętrzny `CNAME` lub resolver ISP miał długi `TTL` (`1800s–3600s`).'], resolution: ['Obniż TTL zarówno na `CNAME`, jak i w `.akadns.net` do `30s–300s` oraz postaw z przodu Akamai Edge CDN.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego układ **Akamai Edge CDN -> GTM Origin** zapewnia szybszy failover niż GTM wystawiony bezpośrednio do przeglądarek?', a: 'Przeglądarki i resolvery ISP często ignorują niskie TTL, natomiast Edge CDN przełącza pobieranie od originu na podstawie `.akadns.net` natychmiast, bez udziału cache DNS klienta.', difficulty: 'Principal' },
        { q: 'Co stanie się po włączeniu ścisłego Geo-IP lub rate-limitu na firewallu bez wyjątków dla sond GTM?', a: 'Wszystkie rozproszone sondy GTM zakończą się błędem i platforma przełączy ruch na statyczną odpowiedź ostatniej szansy.', difficulty: 'Senior' },
        { q: 'Jak korporacyjny DNS proxy psuje mapowanie geograficzne w GTM?', a: 'Bez EDNS0 Client Subnet (`ECS`) GTM widzi wyłącznie adres IP centralnego resolvera zamiast podsieci użytkownika, odsyłając np. pracowników z Polski do DC w USA.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Delegacja GTM, budżet TTL i biała lista sond Liveness',
        objectives: ['Zweryfikować pełny łańcuch CNAME oraz efektywny TTL narzędziem `dig`.', 'Opracować checklistę bezpiecznego przełączenia DR.'],
        steps: ['Przetestuj `dig +subnet=` i odczytaj TTL każdego ogniwa.', 'Spisz kolejność: `białe listy IPS -> drenaż wagi 100->0 -> test DR -> rollback`.']
      }
    }
  );

  // 8. svc-akamai-app-api-protector-bot-waf
  regTopic(
    'svc-akamai-app-api-protector-bot-waf',
    {
      title: 'Akamai App & API Protector: настройка ASE/Kona WAF, Rate Controls, API Discovery і Bot Manager',
      designBrief: 'Переводьте політики App & API Protector з режиму Alert у Deny безпечно, точково виключайте параметри за Reference ID та налаштовуйте Rate Controls і Bot Manager.',
      overview: '**Akamai App & API Protector** поєднує адаптивний WAF (**ASE**), валідацію OpenAPI-схем, **Rate Controls** і **Bot Manager** на краю. Глобальне ввімкнення `Deny` без попереднього періоду **`Alert`**, облік лімітів за єдиним NAT-IP корпоративного офісу або відключення цілих Attack Groups замість точкового виключення `Path + Parameter` — класичні помилки експлуатації.',
      keyConcepts: [
        { term: 'Режим `Alert` (Evaluation) перед жорстким `Deny`', detail: 'Тримайте нові політики у `Alert` 7–14 днів, розбираючи хибні спрацювання за `Rule ID` і параметром до переходу на блокування.' },
        { term: 'Вузькі виключення `Path + Parameter` замість вимкнення групи', detail: 'Знаходьте спрацювання через `#18.x Reference ID` та виключайте виключно конкретний параметр на потрібному URI.' },
        { term: 'Ризик спільних NAT IP для Rate Controls', detail: 'Офіс із 300 користувачів за одним публічним NAT-IP легко перевищує поріг на-IP Rate Control, якщо ліміти не привʼязані до токена або не відкалібровані в `Alert`.' },
        { term: 'Bot Manager (`Akamai-BM`) і тиха протидія (`Slow Down`)', detail: 'Замість очевидного `403`, який одразу змушує скрейперів міняти проксі, Bot Manager гальмує або подає альтернативні відповіді.' }
      ],
      architectureDetails: [
        'Позитивна модель безпеки OpenAPI відсікає тіньові API та хибні JSON-типи, але вимагає синхронізації з CI/CD релізами.',
        'Передумови та попередження про ризик: ніколи не вмикайте `Deny` без циклу `Alert` і перевірки спільних NAT IP партнерів чи офісів.',
        'Детермінований відкат: Staging і Production зберігають пронумеровані версії безпеки — повернення групи в `Alert` чи активація `N-1` займає ~5 хвилин.'
      ],
      cliTitles: [
        'Відтворення `403 Reference #18.x` і перевірка політики на Akamai Staging (`curl`)',
        'Експорт і порівняння конфігурацій безпеки через `akamai appsec` CLI'
      ],
      expected: 'Simulated evidence: `403` відповідь містить `#18.x Reference ID`, лог-пошук привʼязує її до точного `Rule ID` й параметра, а точковий виняток повертає легітимному запиту `HTTP 200`.',
      comparisonTable: {
        title: 'Захисні модулі Akamai App & API Protector',
        headers: ['Модуль', 'Що зупиняє', 'Безпечне впровадження', 'Типова помилка'],
        rows: [
          ['**ASE / Kona WAF**', 'SQLi, XSS, LFI, Command Injection', '`Alert` -> винятки `Path+Param` -> `Deny`', 'Вимкнення всієї Attack Group замість одного поля'],
          ['**API Security (OpenAPI)**', 'Тіньові ендпоінти, зловживання параметрами', 'Discovery Alert -> сувора схема', 'Бекенд додав поле без оновлення Swagger-схеми на WAF'],
          ['**Rate Controls**', 'L7-флуд, брутфорс, скрейпінг', 'Збір статистики за NAT-пулами -> `Deny`', 'Спільний корпоративний NAT IP блокує весь офіс'],
          ['**Bot Manager**', 'Headless-боти та крадіжка контенту', 'Моніторинг -> JS-проби -> Slow/`Deny`', 'Блокування партнерських headless-скриптів без allow-list']
        ]
      },
      troubleshooting: [
        { symptom: 'Уся компанія-партнер за єдиним VPN NAT IP отримує `403` щопонеділка о 09:00', causes: ['**Rate Control** підсумував ранковий пік логінів 300 працівників на одну публічну адресу.'], resolution: ['Підтвердіть спрацювання Rate Control за `Reference #`, налаштуйте ключ за токеном/сесією або окремий поріг для партнерів.'] },
        { symptom: 'Редактори не можуть зберегти HTML-шаблони у CMS після переводу WAF у `Deny`', causes: ['Поле `<script>` / HTML у POST-тілі зачепило сигнатури XSS.'], resolution: ['Визначте `Rule ID` і імʼя поля через `#18.x` і додайте виняток лише для цього шляху та параметра.'] }
      ],
      interviewQA: [
        { q: 'Який алгоритм дій при розслідуванні скарги на `403 Reference #18.2a1b3c4d...` в Akamai?', a: 'Знайти `Reference #` у Web Security Analytics -> визначити `Rule ID`, URI і параметр -> перевірити легітимність бізнес-логіки -> створити точковий виняток `Path + Parameter`, не чіпаючи решту сайту.', difficulty: 'Senior' },
        { q: 'Чому `Alternate Action` (затримка / тихе відхилення) у Bot Manager часто ефективніша за миттєвий `403`?', a: 'Миттєвий `403` одразу підказує автоматизованому скрейперу змінити проксі чи обійти перевірку, тоді як `Slow Down` тихо виснажує ресурси атакуючих.', difficulty: 'Principal' },
        { q: 'Чим небезпечне увімкнення суворої OpenAPI-валідації на WAF без інтеграції з CI/CD?', a: 'Будь-який новий параметр у релізі мобільного додатку чи API, який ще не оновили у схемі на WAF, почне миттєво відбиватися з кодом `403`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Форензика `#Reference` ID і точкове виключення параметрів',
        objectives: ['Привʼязати `#Reference` до `Rule ID` і параметра.', 'Порівнювати версії JSON політик перед активацією.'],
        steps: ['Зіставте глобальне виключення XSS із вузьким винятком `POST /cms + ARG:body_html`.', 'Продемонструйте `diff` двох версій `akamai appsec export`.']
      }
    },
    {
      title: 'Akamai App & API Protector: strojenie ASE/Kona WAF, Rate Controls, API Discovery i Bot Manager',
      designBrief: 'Przeprowadzaj bezpieczne przejście z Alert do Deny w App & API Protector, twórz precyzyjne wyjątki po Reference ID oraz stroń Rate Controls i Bot Managera.',
      overview: '**Akamai App & API Protector** łączy silnik **ASE WAF**, walidację OpenAPI, **Rate Controls** i **Bot Manager** na warstwie Edge. Włączenie `Deny` bez okresu **`Alert`**, limitowanie per wspólny NAT IP oddziału lub wyłączanie całych Attack Groups zamiast wąskiego wyjątku `Path + Parameter` prowadzi do poważnych przestojów.',
      keyConcepts: [
        { term: 'Tryb `Alert` (Evaluation) przed `Deny`', detail: 'Nowe polityki uruchamiaj w `Alert` na 7–14 dni, przeglądając `Rule ID` oraz parametry wyzwalające fałszywe blokady.' },
        { term: 'Precyzyjne wyjątki `Path + Parameter` zamiast wyłączania grupy', detail: 'Odnajdź trafienie po `#18.x Reference ID` i wyłącz regułę wyłącznie dla wskazanego pola pod danym URI.' },
        { term: 'Pułapka wspólnego NAT IP w Rate Controls', detail: '300 pracowników za jednym firmowym NAT IP łatwo przekracza próg zliczany po źródłowym IP bez odpowiedniego klucza lub wykluczeń.' },
        { term: 'Bot Manager (`Akamai-BM`) i akcje ukryte (`Slow Down`)', detail: 'Zamiast jawnego `403`, który ostrzega boty do rotacji proxy, Bot Manager spowalnia lub serwuje kontrolowane odpowiedzi.' }
      ],
      architectureDetails: [
        'Pozytywny model OpenAPI wymaga ścisłej synchronizacji schematu w pipeline CI/CD przy każdym wydaniu API.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nie włączaj `Deny` bez pilotażu w `Alert` i identyfikacji wspólnych bram NAT partnerów oraz oddziałów.',
        'Deterministyczny rollback: wersje Staging i Production są niezależnie numerowane — przywrócenie wersji `N-1` lub powrót do `Alert` trwa ok. 5 minut.'
      ],
      cliTitles: [
        'Reprodukcja `403 Reference #18.x` i weryfikacja polityki na Akamai Staging (`curl`)',
        'Eksport i porównywanie wersji konfiguracji przez `akamai appsec` CLI'
      ],
      expected: 'Simulated evidence: odpowiedź `403` podaje `#18.x Reference ID`, logi wskazują konkretne `Rule ID` i parametr, a wąski wyjątek przywraca `HTTP 200` bez utraty ochrony reszty aplikacji.',
      comparisonTable: {
        title: 'Moduły ochronne Akamai App & API Protector',
        headers: ['Moduł', 'Zwalczane zagrożenie', 'Bezpieczne wdrożenie', 'Najczęstsza pułapka'],
        rows: [
          ['**ASE / Kona WAF**', 'SQLi, XSS, LFI, Command Injection', '`Alert` -> wyjątki `Path+Param` -> `Deny`', 'Wyłączenie całej grupy ataków zamiast jednego parametru'],
          ['**API Security (OpenAPI)**', 'Shadow API, manipulacja schematem', 'Discovery Alert -> ścisły schemat JSON', 'Brak aktualizacji specyfikacji OpenAPI przy nowym polu backendu'],
          ['**Rate Controls**', 'Ataki L7, brute-force, scraping', 'Baseline w `Alert` za NAT -> `Deny`', 'Wspólny adres NAT biura blokuje wszystkich pracowników'],
          ['**Bot Manager**', 'Przejęcia kont i skrypty headless', 'Monitor -> wyzwania JS -> Slow/`Deny`', 'Wycięcie legalnych skryptów monitorujących partnera']
        ]
      },
      troubleshooting: [
        { symptom: 'Cała firma partnerska za jednym VPN NAT IP dostaje `403` co poniedziałek o 09:00', causes: ['**Rate Control** zliczył poranny pik logowań 300 osób jako atak z jednego IP.'], resolution: ['Potwierdź `Rate Control` po `Reference #`, oprzyj limit na tokenie/ciasteczku lub dostosuj próg dla zaufanego NAT.'] },
        { symptom: 'Redaktorzy nie mogą zapisać artykułów HTML w CMS po przejściu WAF w tryb `Deny`', causes: ['Znaczniki w polu POST uruchomiły sygnaturę XSS.'], resolution: ['Sprawdź `Rule ID` i pole z `#18.x`, po czym utwórz wyjątek ograniczony tylko do ścieżki CMS i tego pola.'] }
      ],
      interviewQA: [
        { q: 'Jak krok po kroku rozwiązać zgłoszenie `403 Reference #18.2a1b3c4d...` w Akamai?', a: 'Wyszukać `Reference #` w Web Security Analytics, ustalić `Rule ID`, URI i parametr, zweryfikować zasadność danych wejściowych oraz dodać wąski wyjątek `Path + Parameter`.', difficulty: 'Senior' },
        { q: 'Dlaczego `Alternate Action` (np. spowolnienie) w Bot Manager bywa skuteczniejsze niż natychmiastowe `403`?', a: 'Twarde `403` natychmiast informuje automat o wykryciu, wymuszając zmianę proxy; opóźnianie po cichu marnuje zasoby atakującego i utrudnia strojenie bota.', difficulty: 'Principal' },
        { q: 'Jakie ryzyko niesie twarde wymuszanie schematów OpenAPI bez automatyzacji w CI/CD?', a: 'Dodanie nowego pola lub ścieżki w aplikacji przed aktualizacją schematu na WAF spowoduje natychmiastowe błędy `403` u wszystkich zaktualizowanych klientów.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Analiza `#Reference` ID i izolowany wyjątek parametru',
        objectives: ['Powiązać `#Reference` z `Rule ID` i nazwą parametru.', 'Porównywać eksporty JSON polityk przed wdrożeniem.'],
        steps: ['Porównaj wyłączenie całej grupy XSS z wyjątkiem `POST /cms + ARG:body_html`.', 'Zastosuj `akamai appsec export` do przeglądu różnic między wersjami.']
      }
    }
  );

  // 9. svc-netskope-newedge-steering-gre-ipsec
  regTopic(
    'svc-netskope-newedge-steering-gre-ipsec',
    {
      title: 'Архітектура Netskope NewEdge: маршрутизація NSClient проти філіальних IPsec/GRE та прямий піринг',
      designBrief: 'Оцінюйте єдину приватну хмару NewEdge, налаштовуйте NSClient Dynamic Steering і філіальні GRE/IPsec без обривів VPN чи дзвінків Teams та проводьте діагностику через nsdiag.',
      overview: '**Netskope NewEdge** обробляє весь трафік SWG/CASB/DLP/CFW однопрохідно у локальних приватних датацентрах із прямим пірингом до Microsoft 365 і Google. На ноутах `NSClient` передає ідентичність і posture безпосередньо, а філії заводяться через подвійні GRE/IPsec тунелі; без винятків для корпоративного VPN та реального часу медіа-трафіку виникають обриви тунелів і проблеми з TLS-сертифікатами в CLI-інструментах.',
      keyConcepts: [
        { term: 'Власні повнофункціональні PoP NewEdge', detail: 'Кожен датацентр NewEdge несе весь стек інспекції разом із прямим пірингом до SaaS без транзиту через публічну хмару.' },
        { term: 'Netskope Client (`NSClient`) з вбудованою ідентичністю', detail: 'Легкий локальний драйвер перехоплення, що передає контекст користувача й EDR-posture на найближчий вузол NewEdge.' },
        { term: 'Динамічні винятки (`VPN` / `Pinned` / `Optimized VoIP`)', detail: 'Відділяйте виключення **Steering Bypass** (трафік іде повз Netskope) від оптимізації реального медіа та SSL-виключень для pinned-аплікацій.' },
        { term: 'Філіальний IPsec vs GRE до двох PoP NewEdge', detail: 'GRE підходить для високошвидкісних хабів зі статичним IP, а IPsec — для динамічних адрес і вимог шифрування WAN; завжди будуйте пару тунелів до двох різних PoP.' }
      ],
      architectureDetails: [
        'Вимкнення проксування UDP-медіа Teams/Zoom через Optimized SaaS Bypass зберігає якість дзвінків.',
        'CLI-середовища (`pip`, `git`, `Node`) мають власні сховища CA (`REQUESTS_CA_BUNDLE` / `NODE_EXTRA_CA_CERTS`) і ігнорують системне сховище без явного інжекту.',
        'Передумови та попередження про ризик: перед увімкненням `All Traffic` у `NSClient` внесіть у Steering Bypass усі корпоративні VPN-концентратори, домашні/офісні принтерні RFC 1918 діапазони й локальні агенти EDR.',
        'Детермінований відкат: керуйте Steering Profiles через групи IdP — повернення пілотної групи з `All Traffic` у `Web Only` відбувається без деінсталяції агента.'
      ],
      cliTitles: [
        'Діагностика тунелю, PoP і перевірка обходу через `nsdiag`',
        'Шаблон філіального GRE-тунелю до NewEdge із `adjust-mss 1436`'
      ],
      expected: 'Simulated evidence: `nsdiag -s` підтверджує підключення до найближчого європейського PoP NewEdge (`< 15ms`), `nsdiag -t` показує `Bypass` на pinned-сервісах, а обидва філіальні GRE-тунелі тримають keepalive.',
      comparisonTable: {
        title: 'Способи підключення до Netskope NewEdge',
        headers: ['Метод підключення', 'Передає ідентичність?', 'Охоплює не-HTTP L4?', 'Оптимальне застосування'],
        rows: [
          ['`NSClient` (`All Traffic` / CFW)', '**Так (IdP + Posture)**', '**Так (TCP/UDP/DNS)**', 'Керовані ноутбуки Windows/macOS у офісі та віддалено'],
          ['Філіальний **IPsec** (IKEv2)', 'Ні (лише IP/Локація)', 'Так (через CFW)', 'Офіси з динамічним WAN IP чи вимогою шифрованого WAN'],
          ['Філіальний **GRE**', 'Ні (лише IP/Локація)', 'Так (через CFW)', 'Кампусні хаби зі статичним публічним IP і великим потоком']
        ]
      },
      troubleshooting: [
        { symptom: '`pip install` або `git clone` видають `SSL: CERTIFICATE_VERIFY_FAILED` після запуску `NSClient`', causes: ['Python, Node і Git читають власні CA-бандли (`certifi`) замість системного сховища ОС із кореневим сертифікатом Netskope.'], resolution: ['Експортуйте ланцюжок Netskope CA через `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS` і `git http.sslCAInfo` засобами MDM.'] },
        { symptom: 'Корпоративний AnyConnect VPN одразу падає при переводі `NSClient` на `All Traffic`', causes: ['Хмарний фаєрвол `NSClient` перехопив зовнішні `UDP/443`/`4500` пакети самого VPN.'], resolution: ['Додайте IP шлюзів і процес VPN до **Steering Configuration -> Exceptions -> Bypass** та оновіть політику (`nsdiag -u`).'] }
      ],
      interviewQA: [
        { q: 'Чим **Netskope NewEdge** принципово відрізняється від проксі, розгорнутих всередині публічних хмар AWS/GCP?', a: 'NewEdge будується на власному приватному обчислювальному середовищі з прямим пірингом до Microsoft, Google і CDN, виконуючи весь стек SWG/CASB/DLP/ZTNA в одному проході без петлі через публічну хмару.', difficulty: 'Principal' },
        { q: 'Чому після додавання кореневого сертифіката Netskope в ОС браузери працюють, а Python `pip` чи `awscli` падають із `CERTIFICATE_VERIFY_FAILED`?', a: 'Багато розробницьких стеків використовують вбудований файл `certifi`/власні сховища; потрібно додати проміжний+кореневий PEM Netskope у змінні оточення (`REQUESTS_CA_BUNDLE`, `SSL_CERT_FILE`) або керувати винятками процесів.', difficulty: 'Senior' },
        { q: 'Чому філіальний GRE/IPsec до NewEdge обовʼязково будується до двох різних PoP?', a: 'Для захисту від обриву оптики чи регламентних робіт одного майданчика: пара активних/резервних тунелів із DPD/keepalive і clamped MSS перемикається автоматично.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка `nsdiag` і вирішення проблем довіри CA в CLI',
        objectives: ['Визначати PoP і статус правил через `nsdiag`.', 'Усувати `CERTIFICATE_VERIFY_FAILED` у CLI без повного вимкнення інспекції.'],
        steps: ['Проведіть розбір `nsdiag -s` та `nsdiag -f` для pinned API.', 'Складіть MDM-профіль змінних середовища для команд розробників.']
      }
    },
    {
      title: 'Architektura Netskope NewEdge: sterowanie NSClient vs IPsec/GRE oddziałów i bezpośredni peering',
      designBrief: 'Oceniaj chmurę prywatną NewEdge, konfiguruj Dynamic Steering w NSClient oraz oddziałowe tunele GRE/IPsec bez zrywania VPN/Teams i diagnozuj ruch poleceniem nsdiag.',
      overview: '**Netskope NewEdge** przetwarza jednoprzebiegowo cały stos SWG/CASB/DLP/CFW we własnych centrach danych z bezpośrednim peeringiem do Microsoft 365 i Google. `NSClient` przenosi tożsamość i posture z laptopów, a oddziały łączą się przez nadmiarowe tunele GRE/IPsec; brak wyjątków dla obcego VPN i mediów czasu rzeczywistego powoduje rozłączanie sesji oraz błędy TLS w narzędziach CLI.',
      keyConcepts: [
        { term: 'Własne pełnozakresowe węzły PoP NewEdge', detail: 'Każdy węzeł NewEdge uruchamia cały stos inspekcji lokalnie przy bezpośrednich stykach peeringowych z SaaS.' },
        { term: 'Netskope Client (`NSClient`) z kontekstem tożsamości', detail: 'Lekki sterownik przechwytujący dostarczający tożsamość użytkownika i stan EDR do najbliższego PoP NewEdge.' },
        { term: 'Wyjątki Dynamic Steering (`VPN` / `Pinned` / `VoIP`)', detail: 'Rozdzielaj **Steering Bypass** (omija Netskope całkowicie) od optymalizacji ruchu głosowego/wideo oraz wyłączeń samego TLS.' },
        { term: 'Oddziałowy IPsec vs GRE do dwóch PoP NewEdge', detail: 'GRE sprawdza się przy wysokich przepustowościach i stałym IP, IPsec przy dynamicznym WAN i wymogu szyfrowania; zawsze buduj parę tuneli do dwóch PoP.' }
      ],
      architectureDetails: [
        'Omijanie proxy dla strumieni UDP Teams/Zoom przez Optimized SaaS Bypass chroni jakość połączeń.',
        'Środowiska CLI (`pip`, `git`, `Node`) posiadają własne magazyny CA (`REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS`) i wymagają ich uzupełnienia przez MDM.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed przełączeniem `NSClient` w tryb `All Traffic` wpisz do Steering Bypass koncentratory VPN, podsieci drukarek RFC 1918 i telemetrię EDR.',
        'Deterministyczny rollback: zarządzaj profilami Steering per grupa IdP — powrót z `All Traffic` do `Web Only` nie wymaga odinstalowywania klienta.'
      ],
      cliTitles: [
        'Diagnostyka tunelu, węzła PoP i wyjątków za pomocą `nsdiag`',
        'Wzorzec oddziałowego tunelu GRE do NewEdge z `adjust-mss 1436`'
      ],
      expected: 'Simulated evidence: `nsdiag -s` potwierdza połączenie do najbliższego PoP NewEdge (`< 15ms`), `nsdiag -t` wykazuje `Bypass` na aplikacjach pinned, a oba tunele GRE utrzymują keepalive.',
      comparisonTable: {
        title: 'Metody kierowania ruchu do Netskope NewEdge',
        headers: ['Metoda podłączenia', 'Przenosi tożsamość?', 'Obsługuje ruch nie-HTTP L4?', 'Optymalne użycie'],
        rows: [
          ['`NSClient` (`All Traffic` / CFW)', '**Tak (IdP + Posture)**', '**Tak (TCP/UDP/DNS)**', 'Zarządzane laptopy Windows/macOS w biurze i zdalnie'],
          ['Oddziałowy **IPsec** (IKEv2)', 'Nie (tylko IP/Lokalizacja)', 'Tak (przez CFW)', 'Oddziały z dynamicznym WAN IP lub wymogiem szyfrowania WAN'],
          ['Oddziałowy **GRE**', 'Nie (tylko IP/Lokalizacja)', 'Tak (przez CFW)', 'Duże kampusy ze stałym publicznym IP i wysokim ruchem']
        ]
      },
      troubleshooting: [
        { symptom: '`pip install` lub `git clone` zwracają `SSL: CERTIFICATE_VERIFY_FAILED` po instalacji `NSClient`', causes: ['Python, Node i Git korzystają z własnych plików CA (`certifi`) zamiast magazynu systemowego OS.'], resolution: ['Wstrzyknij pakiet CA Netskope do `REQUESTS_CA_BUNDLE`, `NODE_EXTRA_CA_CERTS` i `git http.sslCAInfo` przez MDM.'] },
        { symptom: 'Klient VPN AnyConnect rozłącza się natychmiast po włączeniu trybu `All Traffic` w `NSClient`', causes: ['Cloud Firewall w `NSClient` przejął zewnętrzne pakiety `UDP/443`/`4500` samego tunelu VPN.'], resolution: ['Dodaj publiczny IP koncentratora i proces VPN do **Steering Exceptions -> Bypass** oraz odśwież politykę (`nsdiag -u`).'] }
      ],
      interviewQA: [
        { q: 'Czym architektura **Netskope NewEdge** różni się od proxy hostowanych w chmurach publicznych AWS/GCP?', a: 'NewEdge korzysta z własnej infrastruktury prywatnej połączonej bezpośrednio z Microsoft 365, Google i CDN, przetwarzając cały stos SWG/CASB/DLP/ZTNA w jednym przebiegu bez objazdów przez publiczne VPC.', difficulty: 'Principal' },
        { q: 'Dlaczego mimo zaufania certyfikatu Netskope przez przeglądarki narzędzia Python `pip` lub `awscli` nadal zgłaszają `CERTIFICATE_VERIFY_FAILED`?', a: 'Te środowiska używają własnych magazynów (`certifi`, `Java cacerts`); należy dodać certyfikat CA Netskope do `REQUESTS_CA_BUNDLE`/`SSL_CERT_FILE` lub użyć precyzyjnych wyjątków procesów.', difficulty: 'Senior' },
        { q: 'Dlaczego tunel GRE/IPsec z oddziału do NewEdge zawsze zestawia się do dwóch osobnych PoP?', a: 'Chroni to przed awarią pojedynczej kolokacji lub łącza operatora — para tuneli z keepalive/DPD i przyciętym MSS zapewnia bezszwowe przełączenie.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Diagnostyka `nsdiag` i naprawa zaufania CA dla środowisk CLI',
        objectives: ['Sprawdzać aktywny PoP i status wyjątków przez `nsdiag`.', 'Usuwać `CERTIFICATE_VERIFY_FAILED` bez wyłączania inspekcji przeglądarkowej.'],
        steps: ['Przeanalizuj wyjście `nsdiag -s` oraz `nsdiag -f`.', 'Przygotuj konfigurację zmiennych CA pod MDM dla deweloperów.']
      }
    }
  );

  // 10. svc-netskope-casb-instance-detection-headers
  regTopic(
    'svc-netskope-casb-instance-detection-headers',
    {
      title: 'Netskope CASB Instance Detection, індекс довіри CCI та вставка заголовків корпоративних орендарів',
      designBrief: 'Відокремлюйте корпоративні акаунти SaaS від приватних за допомогою Inline Instance Detection і Tenant Header Insertion, не ламаючи дозволену B2B-співпрацю з партнерами.',
      overview: 'Заборона всього `"Microsoft 365"` або `"Google Drive"` зупиняє бізнес, а відкриття — дозволяє злив коду на приватні `@gmail.com` акаунти. **Inline CASB Instance Detection** (вимагає TLS-дешифрації!) парсить ідентифікатори орендаря прямо з трафіку, доповнюючись вставкою HTTP-заголовків **`Restrict-Access-To-Tenants` / `X-GoogApps-Allowed-Domains`** та API-скануванням існуючих публічних посилань.',
      keyConcepts: [
        { term: 'Inline CASB Instance Detection (`Corporate` проти `Personal`)', detail: 'Аналізує JSON/токени/заголовки розшифрованого HTTPS-трафіку, позначаючи сесію міткою `Instance ID`, щоб блокувати лише `Upload` на приватні акаунти.' },
        { term: 'Вставка заголовків обмеження орендаря (`Header Insertion`)', detail: 'Примушує самі сервери входу `login.microsoftonline.com` і `accounts.google.com` відхиляти логіни в несанкціоновані чужі домени (`AADSTS500021`).' },
        { term: 'Cloud Confidence Index (`CCI` 0–100)', detail: 'Динамічна оцінка надійності тисяч SaaS-сервісів для політик типу `"Заборонити Upload на хмарні сховища з CCI < 60"`.' },
        { term: 'Out-of-Band API Data Protection', detail: 'Перевіряє вже наявні розшарені посилання та небезпечні OAuth-дозволи сторонніх додатків напряму в хмарних API, включно з трафіком BYOD.' }
      ],
      architectureDetails: [
        'Контроль на рівні активності (`Upload/Share` блок + `Coaching`) замість грубого блокування всього домену `github.com`.',
        'Попередній збір GUID дозволених B2B-партнерів через `/.well-known/openid-configuration` рятує спільні проєкти від падіння.',
        'Передумови та попередження про ризик: перш ніж ставити `Block` на сторонні інстанси, запустіть `Alert` на 2 тижні для виявлення легітимних зовнішніх партнерських SharePoint-порталів.',
        'Детермінований відкат: перемикання правила з `Block` назад у `Alert` чи вимкнення профілю Header Insertion миттєво повертає доступ зі збереженням телеметрії Skope IT.'
      ],
      cliTitles: [
        'Перевірка заголовків Tenant Restrictions та витягнення Partner Tenant GUID через `curl`',
        'Синтетичний запит аудитних подій Skope IT через Netskope REST API v2'
      ],
      expected: 'Simulated evidence: спроба входу в особистий акаунт відбивається в Entra ID з кодом `AADSTS500021`, тоді як корпоративний і доданий партнерський GUID проходять із фіксацією `app_instance_name` у Skope IT.',
      comparisonTable: {
        title: 'Порівняння засобів контролю CASB',
        headers: ['Механізм', 'Потребує inline-проксі + TLS Decrypt?', 'Бачить некерований BYOD?', 'Ключова перевага'],
        rows: [
          ['**Inline CASB (`Activity`+`Instance`)**', 'Так', 'Лише через проксі/агент', 'Блокує `Upload`/`Share` у реальному часі'],
          ['**HTTP Header Insertion**', 'Так (на `login.*`)', 'Лише через проксі/агент', 'Жорстка відмова на боці самого IdP SaaS (`AADSTS500021`)'],
          ['**API Data Protection**', '**Ні (через SaaS API)**', '**Так (усі пристрої)**', 'Ретроактивно знаходить відкриті посилання й шкідливі OAuth-додатки']
        ]
      },
      troubleshooting: [
        { symptom: 'Зранку після заборони чужих інстансів M365 відвалилися всі спільні SharePoint-портали ключових замовників', causes: ['Правило заблокувало **всі** не-корпоративні Tenant ID без білого списку партнерів (`Allowed Partner Instance Group`).'], resolution: ['Дістаньте Tenant GUID партнера через OIDC-метадані, додайте в групу винятків вище глобального блоку чужих інстансів.'] },
        { symptom: 'Skope IT показує `Google Drive`, але `Instance = Unknown`, і особистий Drive усе одно пускає файли', causes: ['Ширше правило виключення SSL випадково зняло TLS-дешифрацію з `*.google.com` або `accounts.google.com`.'], resolution: ['Перевірте пріоритет правил у `SSL Decryption Policy` та впевніться у дешифрації доменів входу та API Google.'] }
      ],
      interviewQA: [
        { q: 'Чому **CASB Instance Detection** повністю сліпне без увімкненої **SSL Decryption**?', a: 'Назви орендарів, OAuth `tid` і типи активності (`Upload` vs `Download`) сховані всередині HTTPS-заголовків і JSON-тіл; без дешифрування проксі бачить лише загальний SNI-домен.', difficulty: 'Senior' },
        { q: 'Навіщо розгортати **Out-of-Band API Data Protection** паралельно з **Inline CASB**, навіть якщо `NSClient` стоїть на 100% ноутбуків?', a: 'Inline бачить лише нові потоки через керований агент; API-інтеграція виявляє старі публічні посилання, дії з особистих смартфонів і небезпечні OAuth-дозволи прямо в SaaS.', difficulty: 'Principal' },
        { q: 'Який типовий збій викликає необдумане глобальне увімкнення **Microsoft Tenant Restrictions (`Restrict-Access-To-Tenants`)**?', a: 'Легітимна B2B-співпраця в гостьових SharePoint/Teams орендарях замовників миттєво блокується помилкою `AADSTS500021`, якщо їхні GUID не внесені до списку винятків.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Отримання Partner Tenant GUID та проєктування 3-рівневого CASB',
        objectives: ['Витягати Tenant GUID із публічних OIDC-метаданих.', 'Побудувати багаторівневу матрицю: Corp Allow -> Partner Allow+DLP -> Personal Block.'],
        steps: ['Виконайте `curl` запит `.well-known/openid-configuration` для фіктивного партнерського домену.', 'Спроєктуйте порядок правил Real-Time Protection без розриву B2B-роботи.']
      }
    },
    {
      title: 'Netskope CASB Instance Detection, wskaźnik CCI i wstrzykiwanie nagłówków tenantowych',
      designBrief: 'Rozróżniaj korporacyjne instancje SaaS od kont prywatnych przez Inline Instance Detection i Tenant Header Insertion bez psucia współpracy B2B z partnerami.',
      overview: 'Całkowite zablokowanie `Microsoft 365` czy `Google Drive` paraliżuje biznes, a brak kontroli umożliwia wyciek na prywatny `@gmail.com`. **Inline CASB Instance Detection** (wymaga deszyfracji TLS!) rozpoznaje ID tenanta w locie, a **Header Insertion (`Restrict-Access-To-Tenants`)** i **API CASB** domykają lukę po stronie logowania oraz niezarządzanych urządzeń.',
      keyConcepts: [
        { term: 'Inline CASB Instance Detection (`Corporate` vs `Personal`)', detail: 'Odczytuje identyfikatory tenanta i operacje z odszyfrowanego ruchu HTTPS, blokując np. sam `Upload` na prywatne konta bez wyłączania firmowych.' },
        { term: 'Wstrzykiwanie nagłówków (`Header Insertion`)', detail: 'Nakazuje punktom logowania `login.microsoftonline.com` i `accounts.google.com` odrzucać próby logowania do obcych domen (`AADSTS500021`).' },
        { term: 'Cloud Confidence Index (`CCI` 0–100)', detail: 'Ocena ryzyka tysięcy aplikacji SaaS pozwalająca tworzyć reguły typu „Blokuj Upload do dysków z `CCI < 60`”.' },
        { term: 'Ochrona pozapasmowa API CASB', detail: 'Audytuje istniejące udostępnienia publiczne i złośliwe zgody OAuth bezpośrednio przez API dostawcy SaaS — również z telefonów BYOD.' }
      ],
      architectureDetails: [
        'Reguły per aktywność (`Upload/Share` + Coaching) zamiast blokowania całej domeny `github.com`.',
        'Zbieranie Tenant GUID partnerów B2B przez `/.well-known/openid-configuration` przed wdrożeniem blokady.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed ustawieniem `Block` na obce instancje uruchom regułę w trybie `Alert` na 2 tygodnie, by wyłapać legalne portale B2B.',
        'Deterministyczny rollback: przełączenie reguły `Block -> Alert` lub wyłączenie profilu Header Insertion przywraca dostęp w ciągu minut.'
      ],
      cliTitles: [
        'Weryfikacja nagłówków Tenant Restrictions i odczyt Partner Tenant GUID przez `curl`',
        'Zapytanie zdarzeń Skope IT przez Netskope REST API v2'
      ],
      expected: 'Simulated evidence: próba logowania na prywatne konto kończy się na Entra ID błędem `AADSTS500021`, natomiast tenant firmowy i zaufany GUID partnera przechodzą z odpowiednią etykietą `app_instance_name` w Skope IT.',
      comparisonTable: {
        title: 'Porównanie mechanizmów CASB',
        headers: ['Mechanizm', 'Wymaga inline proxy + SSL Decrypt?', 'Obejmuje ruch BYOD?', 'Główna siła'],
        rows: [
          ['**Inline CASB (`Activity`+`Instance`)**', 'Tak', 'Tylko przy przekierowaniu ruchu', 'Blokuje `Upload`/`Share` w czasie rzeczywistym'],
          ['**HTTP Header Insertion**', 'Tak (na `login.*`)', 'Tylko przy przekierowaniu ruchu', 'Twarde odrzucenie po stronie samego dostawcy SaaS (`AADSTS500021`)'],
          ['**API Data Protection**', '**Nie (API chmurowe)**', '**Tak (wszystkie urządzenia)**', 'Wykrywa stare publiczne linki i ryzykowne aplikacje OAuth']
        ]
      },
      troubleshooting: [
        { symptom: 'Rano po zablokowaniu obcych instancji M365 padła współpraca na portalach SharePoint kluczowych klientów', causes: ['Polityka zablokowała **wszystkie** niekorporacyjne Tenant ID bez wyjątku dla zaufanych partnerów.'], resolution: ['Pobierz Tenant GUID partnera z metadanych OIDC i dodaj go do `Allowed Partner Instance Group` ponad blokadą kont prywatnych.'] },
        { symptom: 'Skope IT pokazuje `Google Drive`, ale `Instance = Unknown`, i prywatny dysk nadal przyjmuje pliki', causes: ['Zbyt szeroki wyjątek `SSL Do-Not-Decrypt` pominął deszyfrację TLS dla `*.google.com` lub `accounts.google.com`.'], resolution: ['Sprawdź kolejność reguł w `SSL Decryption Policy` i włącz inspekcję TLS dla domen logowania oraz API Google.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego **CASB Instance Detection** przestaje działać, jeśli wyłączymy deszyfrację SSL dla danej chmury?', a: 'Nazwy instancji, tokeny OAuth i typ akcji (`Upload` vs `Download`) znajdują się wewnątrz szyfrowanych ścieżek i nagłówków HTTP; bez MITM widać wyłącznie domenę SNI.', difficulty: 'Senior' },
        { q: 'Po co utrzymywać **API Data Protection** obok **Inline CASB**, skoro 100% laptopów ma `NSClient`?', a: 'Inline chroni wyłącznie bieżące sesje przechodzące przez proxy; API wykrywa wcześniej wystawione linki publiczne, ruch BYOD oraz nieautoryzowane aplikacje OAuth bezpośrednio na koncie SaaS.', difficulty: 'Principal' },
        { q: 'Jaki klasyczny błąd powoduje globalne wymuszenie **Tenant Restrictions (`Restrict-Access-To-Tenants`)** bez przygotowania?', a: 'Zrywa dostęp do gościnnych środowisk SharePoint/Teams partnerów biznesowych błędem `AADSTS500021`, dopóki ich Tenant GUID nie zostaną wpisane na białą listę.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Odczyt Partner Tenant GUID i projekt 3-warstwowej polityki CASB',
        objectives: ['Pozyskać Tenant GUID z publicznych metadanych OIDC.', 'Ułożyć hierarchię: Corp Allow -> Partner Allow+DLP -> Personal Block.'],
        steps: ['Odpytaj `.well-known/openid-configuration` poleceniem `curl`.', 'Zbuduj kolejność reguł Real-Time Protection nieblokującą partnerów B2B.']
      }
    }
  );

  // 11. svc-netskope-dlp-ssl-bypass-diagnostics
  regTopic(
    'svc-netskope-dlp-ssl-bypass-diagnostics',
    {
      title: 'Уніфікований DLP Netskope (EDM / Fingerprinting), винятки SSL-дешифрації та управління хибними спрацюваннями',
      designBrief: 'Знижуйте потік хибних DLP-тривог за допомогою Exact Data Match (EDM), підтримуйте безпечні точкові SSL-винятки для сертифікатного пінінгу та правильно розбирайте помилки TLS.',
      overview: 'Регулярні вирази без порогів завалюють SOC тисячами фальшивих тригерів. Netskope **Unified DLP** поєднує локальний **Exact Data Match (`EDM`)** (передаються лише солоні хеші!) і пороги близькості слів, а керована таблиця **SSL Do-Not-Decrypt** прибирає помилки пінінгу виключно на вузьких FQDN замість небезпечного `*` обходу цілих хмар.',
      keyConcepts: [
        { term: 'Regex проти Exact Data Match (`EDM`) і Fingerprinting', detail: '`EDM` будує криптографічно солоні хеші колонок реальної бази HR/CRM локально в периметрі — зводячи хибні спрацювання практично до нуля.' },
        { term: 'Точкові винятки SSL (`Do Not Decrypt`) та моніторинг Pinning', detail: 'Виключайте регульовані категорії (`Health/Banking`) і точкові pinned-домени за логами `unknown_ca`, але ніколи не додавайте `*.microsoft.com` чи `*.amazonaws.com`!' },
        { term: 'Коучинг користувача перед `Block` та клієнтське сховище форензики', detail: 'Запускайте DLP спершу в режимі сповіщення з обґрунтуванням, зберігаючи розшифровані зліпки на S3/Blob клієнта.' },
        { term: 'Inline Network DLP проти Endpoint DLP', detail: 'Endpoint DLP закриває вивантаження на USB/SMB та буфер обміну поза браузером.' }
      ],
      architectureDetails: [
        'Обовʼязкова комбінація **Proximity Keywords + Threshold `>= 5` унікальних збігів** для будь-яких regex-правил.',
        'Чому широкі SSL-виключення вбивають CASB і виявлення C2.',
        'Передумови та попередження про ризик: raw PII ніколи не завантажується в хмару для EDM (лише локальний індексатор!); категорії медицини й фінансів виключаються з дешифрування згідно з GDPR/профспілковими вимогами до старту.',
        'Детермінований відкат: миттєве переведення гучного DLP-правила із `Block` у `Alert` і заміна широких SSL-масок точними хостами.'
      ],
      cliTitles: [
        'Перевірка сертифікат-пінінгу та емітента через `openssl s_client` і `nsdiag`',
        'Схема роботи локального індексатора Netskope EDM на захищеному хості'
      ],
      expected: 'Simulated evidence: `openssl s_client` показує `Netskope Intermediate CA` на розшифрованих SaaS-доменах і оригінального `DigiCert` на pinned-банках, а `nsssl.log` точно ідентифікує `unknown_ca`.',
      comparisonTable: {
        title: 'Порівняння методів виявлення DLP',
        headers: ['Метод', 'Хибні спрацювання', 'Складність запуску', 'Оптимальна сфера'],
        rows: [
          ['**Regex + Proximity + >=5**', 'Середня/низька', 'Низька', 'Базовий PCI/IBAN контроль із контекстними словами'],
          ['**Exact Data Match (`EDM`)**', '**Майже нуль**', 'Середня (локальний індексатор)', 'Реєстри клієнтів, зарплатні таблиці, реальні бази PII'],
          ['**Document Fingerprinting (`IDM`)**', 'Дуже низька', 'Низька–середня', 'Вихідний код, угоди M&A, креслення PDF/CAD'],
          ['**ML / Image OCR**', 'Низька–середня', 'Низька', 'Скріншоти й скани паспортів/таблиць']
        ]
      },
      troubleshooting: [
        { symptom: 'Банківський клієнт чи автоапдейтер падає з `SSL peer rejected` попри кореневий сертифікат Netskope в ОС', causes: ['Додаток застосовує **Certificate/Public-Key Pinning** і скидає зʼєднання (`unknown_ca` у `nsssl.log`).'], resolution: ['Дістаньте точний SNI FQDN із логів і додайте його (разом із процесом за потреби) до **SSL Decryption -> Do Not Decrypt**.'] },
        { symptom: 'SOC отримав 1,500 фальшивих DLP-тривог за ніч із Confluence/GitHub', causes: ['Regex-правило стояло з порогом `>= 1` без proximity-слів, ловлячи ID збірок.'], resolution: ['Змініть поріг на **`>= 5` унікальних збігів**, додайте контекстні слова або переходьте на **EDM**.'] }
      ],
      interviewQA: [
        { q: 'Як **Netskope Exact Data Match (EDM)** звіряє реальні таблиці клієнтів у хмарі без вивантаження самого PII в SaaS?', a: 'Локальний індексатор усередині вашої мережі обчислює криптографічно солоні хеші комбінацій полів і передає в хмару виключно хеш-індекс.', difficulty: 'Principal' },
        { q: 'У чому принципова різниця між **Steering Bypass** і **SSL Do-Not-Decrypt** у Netskope?', a: '**Steering Bypass** пускає трафік повз NewEdge напряму (без CFW і логів URL); **SSL Do-Not-Decrypt** пропускає трафік через NewEdge із контролем Cloud Firewall та SNI-категорій без MITM-втручання в TLS.', difficulty: 'Principal' },
        { q: 'Чому не можна глобально вмикати TLS-дешифрацію в ЄС без виключення `Health/Finance/Government`?', a: 'Розшифровка медичних чи особистих банківських сесій у логах порушує вимоги GDPR та трудових рад; юридично чутливі категорії завжди додаються до Do-Not-Decrypt за замовчуванням.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Форензика пінінгу й налаштування порогів DLP',
        objectives: ['Відрізняти Steering Bypass від Do-Not-Decrypt через `openssl` та `nsdiag`.', 'Переробити шумне regex-правило на proximity + поріг >= 5 чи EDM.'],
        steps: ['Проаналізуйте симульований запис `unknown_ca` і сформуйте вузький FQDN виняток.', 'Запропонуйте схему локального EDM-індексування без винесення відкритих даних.']
      }
    },
    {
      title: 'Netskope Unified DLP (EDM / Fingerprinting), wyjątki deszyfracji SSL i kontrola fałszywych alarmów',
      designBrief: 'Redukuj fałszywe alarmy DLP przez Exact Data Match (EDM), zarządzaj bezpiecznymi wyjątkami SSL dla aplikacji z pinningiem certyfikatów i diagnozuj błędy TLS.',
      overview: 'Proste wyrażenia regularne bez progów zasypują SOC tysiącami fałszywych alertów. **Unified DLP** łączy lokalny **Exact Data Match (`EDM`)** (przesyłane są wyłącznie solone hasze!) z bliskością słów kluczowych, a precyzyjna lista **SSL Do-Not-Decrypt** eliminuje błędy pinningu na wąskich FQDN zamiast ryzykownych masek całych chmur.',
      keyConcepts: [
        { term: 'Regex vs Exact Data Match (`EDM`) i Fingerprinting', detail: '`EDM` buduje solone hasze z kolumn rzeczywistej bazy HR/CRM wewnątrz firmy — redukując fałszywe trafienia niemal do zera.' },
        { term: 'Wąskie wyjątki SSL (`Do Not Decrypt`) i logi Pinning', detail: 'Wyłączaj kategorie prawne (`Health/Banking`) oraz pojedyncze domeny z `unknown_ca`, lecz nigdy nie wykluczaj `*.microsoft.com` ani `*.amazonaws.com`!' },
        { term: 'Coaching przed `Block` oraz prywatny magazyn dowodów', detail: 'Uruchamiaj nowe polityki DLP w trybie ostrzeżenia użytkownika, przechowując zaszyfrowane zrzuty we własnym S3/Blob.' },
        { term: 'Inline Network DLP vs Endpoint DLP', detail: 'Endpoint DLP przechwytuje kopiowanie na USB/SMB oraz schowek poza ruchem webowym.' }
      ],
      architectureDetails: [
        'Obowiązkowe łączenie **Proximity Keywords + Threshold `>= 5` unikalnych trafień** dla reguł opartych na regex.',
        'Dlaczego szerokie wyjątki SSL oślepiają widoczność CASB i C2.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie wysyłaj surowych danych PII do chmury przy EDM (tylko lokalny indekser!); wyłącz kategorie medyczne i finansowe z inspekcji zgodnie z RODO/GDPR przed startem.',
        'Deterministyczny rollback: przełączenie hałaśliwej reguły DLP z `Block` na `Alert` oraz zastąpienie szerokich wykluczeń SSL dokładnymi nazwami hostów.'
      ],
      cliTitles: [
        'Weryfikacja certificate pinning oraz wystawcy certyfikatu przez `openssl s_client` i `nsdiag`',
        'Przepływ pracy lokalnego indeksera Netskope EDM w strefie chronionej'
      ],
      expected: 'Simulated evidence: `openssl s_client` zwraca `Netskope Intermediate CA` przy inspekcji i oryginalne `DigiCert` dla domen wykluczonych, a `nsssl.log` precyzyjnie wskazuje hosty z `unknown_ca`.',
      comparisonTable: {
        title: 'Porównanie technik detekcji DLP',
        headers: ['Metoda', 'Poziom false positive', 'Złożoność wdrożenia', 'Najlepszy przypadek użycia'],
        rows: [
          ['**Regex + Proximity + >=5**', 'Średni/Niski', 'Niska', 'Bazowe wykrywanie PCI/IBAN z kontekstem słów'],
          ['**Exact Data Match (`EDM`)**', '**Bliski zera**', 'Średnia (lokalny indekser)', 'Bazy klientów, listy płac, rzeczywiste rejestry PII'],
          ['**Document Fingerprinting (`IDM`)**', 'Bardzo niski', 'Niska–średnia', 'Kod źródłowy, umowy M&A, dokumenty PDF/CAD'],
          ['**ML / Image OCR**', 'Niski–średni', 'Niska', 'Zrzuty ekranu, skany dowodów i arkuszy']
        ]
      },
      troubleshooting: [
        { symptom: 'Aplikacja bankowa lub aktualizator przestaje działać z `SSL peer rejected` mimo obecności CA Netskope w systemie', causes: ['Aplikacja wymusza **Certificate/Public-Key Pinning** i zrywa handshake (`unknown_ca` w `nsssl.log`).'], resolution: ['Odczytaj dokładny FQDN SNI z logów i dodaj go do **SSL Decryption -> Do Not Decrypt**.'] },
        { symptom: 'SOC otrzymał 1,500 fałszywych alertów w jedną noc z Confluence/GitHub', causes: ['Reguła regex z progiem `>= 1` bez słów kontekstowych wyłapała numery buildów CI.'], resolution: ['Podnieś próg do **`>= 5` unikalnych dopasowań**, dodaj słowa bliskości lub wdróż **EDM**.'] }
      ],
      interviewQA: [
        { q: 'W jaki sposób **Netskope Exact Data Match (EDM)** weryfikuje realne rekordy klientów bez wysyłania jawnych PII do chmury?', a: 'Lokalny indekser działający w firmowej sieci tworzy solone kryptograficznie hasze kombinacji kolumn i wysyła do NewEdge wyłącznie sam indeks haszy.', difficulty: 'Principal' },
        { q: 'Jaka jest różnica operacyjna między **Steering Bypass** a **SSL Do-Not-Decrypt** w Netskope?', a: '**Steering Bypass** omija NewEdge całkowicie (brak Cloud Firewall i logów); **SSL Do-Not-Decrypt** kieruje ruch przez NewEdge z egzekwowaniem CFW i kategorii SNI bez odszyfrowywania zawartości TLS.', difficulty: 'Principal' },
        { q: 'Dlaczego przed globalnym włączeniem deszyfracji SSL w Europie należy wykluczyć kategorie `Health/Finance/Government`?', a: 'Przechwytywanie prywatnych sesji medycznych czy bankowych narusza przepisy RODO i ustalenia rad pracowniczych; wrażliwe kategorie wyłącza się domyślnie w polityce Do-Not-Decrypt.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Diagnostyka pinningu oraz projektowanie odpornych progów DLP',
        objectives: ['Odróżnić Steering Bypass od Do-Not-Decrypt poleceniami `openssl` i `nsdiag`.', 'Przebudować hałaśliwą regułę regex na `proximity + >= 5` lub EDM.'],
        steps: ['Przeanalizuj wpis `unknown_ca` i zbuduj precyzyjny wyjątek per FQDN.', 'Zaprojektuj architekturę lokalnego indeksowania EDM bez ekspozycji jawnych danych.']
      }
    }
  );

  // 12. svc-netskope-npa-publisher-ztna-comparison
  regTopic(
    'svc-netskope-npa-publisher-ztna-comparison',
    {
      title: 'Netskope Private Access (NPA): вихідні Publishers, вибір за найменшою затримкою проти Zscaler ZPA',
      designBrief: 'Розгортайте відмовостійкі пули вихідних Publishers у ЦОД, знаходьте внутрішні розриви DNS/фаєрволів за Publisher і чесно зіставляйте NPA із Zscaler ZPA.',
      overview: '**Netskope Private Access (NPA)** замінює клієнтський VPN вихідними **Publishers** (`TLS TCP/443 -> NewEdge Stitcher`) з динамічним вибором найменшої затримки (**lowest RTT**) у єдиному агенті `NSClient`. Статус `Connected (Green)` у консолі підтверджує лише звʼязок до хмари, тому при таймаутах обовʼязково перевіряйте `dig` та `nc -zv` безпосередньо всередині самого Publisher!',
      keyConcepts: [
        { term: 'Вихідний Publisher -> NewEdge Stitcher (`TCP/443`)', detail: 'Не потребує відкриття жодних вхідних портів у ЦОД; при зверненні клієнта NewEdge зʼєднує два потоки всередині PoP.' },
        { term: 'Динамічний вибір Publisher за реальним RTT', detail: 'NewEdge автоматично спрямовує сесію на Publisher із мінімальною поточною затримкою від вузла користувача.' },
        { term: 'Єдиний тунель `NSClient` проти ZCC (`100.64.x.x`)', detail: 'NPA працює у спільній інфраструктурі з SWG/CASB/DLP в `NSClient`; у ZPA приватний трафік отримує синтетичні `100.64.x.y` адреси.' },
        { term: 'Обмеження ZTNA для server-initiated потоків', detail: 'Зворотні підключення від сервера до ноутбука (класичний push GPO/SCCM, VoIP PBX callback) вимагають окремої архітектури.' }
      ],
      architectureDetails: [
        'Головний збій NPA: Publisher `Green` у хмарі, проте його власний `/etc/resolv.conf` або внутрішній LAN-фаєрвол блокують доступ до бекенд-сервера!',
        'Мінімум 2 Publishers на локацію зі ступінчастим оновленням (`Staggered upgrades`).',
        'Передумови та попередження про ризик: проведіть App Discovery перед вимкненням старого VPN, щоб виявити нетипові порти, внутрішні зони DNS і процеси, залежні від зворотного серверного трафіку.',
        'Детермінований відкат: тримайте групи старого VPN паралельно під час міграції — повернення користувача назад у групу VPN миттєво відновлює роботу недокументованих застосунків.'
      ],
      cliTitles: [
        'Діагностика Publishers (`ss -tnp`, `dig`, `nc -zv`) для перевірки LAN-плеча',
        'Перевірка приватного маршруту на клієнті (`nsdiag -f`)'
      ],
      expected: 'Simulated evidence: `ss -tnp` показує `ESTABLISHED` на `443` до Stitcher, `nc -zv erp.corp.internal 8443` всередині Publisher повертає `succeeded`, а `nsdiag -f` підтверджує маршрут у NPA.',
      comparisonTable: {
        title: 'Порівняння ZTNA-архітектур: Netskope NPA проти Zscaler ZPA',
        headers: ['Критерій', 'Netskope Private Access (NPA)', 'Zscaler Private Access (ZPA)', 'Інженерний висновок'],
        rows: [
          ['**Вузли підключення**', 'NPA **Publisher** -> NewEdge Stitcher', 'ZPA **App Connector** -> Private Service Edge', 'Обидва працюють через вихідний `TCP/443` mTLS'],
          ['**Клієнт і тунель**', 'Єдиний **`NSClient`** + рушій NewEdge', 'Єдиний `ZCC`: ZIA (`DTLS/TLS`) + ZPA (`100.64.x.x`)', 'У ZPA пильнуйте `100.64.0.0/16`; у NPA — суфікси DNS'],
          ['**Вибір конектора**', '**Найменша затримка RTT** у реальному часі', 'Здоровʼя групи та привʼязка до PSE', 'Покращує відгук у глобальних ЦОД'],
          ['**DLP / CASB**', 'Єдиний DLP-рушій із SWG/CASB', 'ZPA AppProtection + ZIA DLP', 'Зручна уніфікація правил для приватних веб-порталів']
        ]
      },
      troubleshooting: [
        { symptom: 'У консолі обидва Publishers зелені (`Connected`), але всі підключення до `gitlab.corp.internal:22` падають із timeout', causes: ['Внутрішній фаєрвол між підмережею Publisher і GitLab ріже порт `22`, або Publisher не резолвить домен `corp.internal`.'], resolution: ['Запустіть `dig` і `nc -zv gitlab.corp.internal 22` **з консолі самого Publisher** та відкрийте порт на LAN-фаєрволі.'] },
        { symptom: 'Веб-ERP працює, а доменні політики GPO/SCCM не прилітають по ZTNA', causes: ['Забуто динамічні порти Kerberos/RPC чи протокол вимагає ініціації з боку сервера до клієнта.'], resolution: ['Перевірте логи `App Discovery` і відокремте серверні push-інструменти (перехід на Intune або вузький адмін-VPN).'] }
      ],
      interviewQA: [
        { q: 'Чому Netskope Publisher може світитися `Connected (Green)`, але жоден працівник не може відкрити внутрішній застосунок?', a: 'Статус `Green` показує лише вихідний канал **Publisher -> NewEdge Stitcher**; якщо в самого Publisher не працює локальний DNS або внутрішній фаєрвол блокує `Publisher -> Backend`, трафік не пройде.', difficulty: 'Senior' },
        { q: 'Навіщо запускати **Application Discovery** ще до деактивації традиційного VPN на користь NPA або ZPA?', a: 'Щоб зібрати реальну картину портів, прихованих внутрішніх FQDN, жорстко прошитих IP і сервер-ініційованих викликів до закручування правил ZTNA.', difficulty: 'Principal' },
        { q: 'Порівняйте обробку приватного DNS у **Netskope NPA** і **Zscaler ZPA**.', a: 'ZPA видає клієнту синтетичні IP `100.64.x.y` для перехоплення в драйвер ZPA; NPA перехоплює налаштовані приватні FQDN всередині єдиного `NSClient` -> NewEdge потоку без конфліктів із CGNAT-блоками.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Двоплечева діагностика Publisher та аудит перед вимкненням VPN',
        objectives: ['Розділяти перевірку `Publisher -> Stitcher` та `Publisher -> Backend`.', 'Планувати безпечний поетапний вивід старого VPN.'],
        steps: ['Змоделюйте перевірку `ss -tnp` + `dig` + `nc -zv` на Publisher.', 'Випишіть протоколи, несумісні з базовим клієнт-ініційованим ZTNA.']
      }
    },
    {
      title: 'Netskope Private Access (NPA): wychodzące Publishery, wybór po najniższym RTT vs Zscaler ZPA',
      designBrief: 'Wdrażaj nadmiarowe pule wychodzących Publisherów w DC, wykrywaj błędy wewnętrznego DNS/firewalla za Publisherem i rzetelnie porównuj NPA z Zscaler ZPA.',
      overview: '**Netskope Private Access (NPA)** zastępuje klasyczny VPN wychodzącymi **Publisherami** (`TLS TCP/443 -> NewEdge Stitcher`) z wyborem najniższego **RTT** wewnątrz jednego agenta `NSClient`. Zielony status `Connected` potwierdza jedynie łączność do chmury — przy timeoutach zawsze testuj `dig` i `nc -zv` bezpośrednio z konsoli samego Publishera!',
      keyConcepts: [
        { term: 'Wychodzący Publisher -> NewEdge Stitcher (`TCP/443`)', detail: 'Brak otwartych portów przychodzących na brzegu DC; NewEdge spina oba strumienie bezpośrednio w najbliższym PoP.' },
        { term: 'Dynamiczny wybór Publishera po najniższym RTT', detail: 'NewEdge kieruje ruch do Publishera o najmniejszym opóźnieniu względem PoP użytkownika.' },
        { term: 'Jeden tunel `NSClient` kontra ZCC (`100.64.x.x`)', detail: 'NPA współdzieli jeden silnik i polityki DLP z SWG/CASB w `NSClient`; ZPA przydziela syntetyczne adresy `100.64.x.y`.' },
        { term: 'Ograniczenia ZTNA dla połączeń inicjowanych przez serwer', detail: 'Tradycyjne wypychanie GPO/SCCM lub callback VoIP od serwera do laptopa nie działa w bazowym modelu client-initiated ZTNA.' }
      ],
      architectureDetails: [
        'Najczęstsza awaria NPA: zielony Publisher w panelu ma zły `/etc/resolv.conf` lub firewall wewnętrzny blokuje ruch od Publishera do serwera aplikacji.',
        'Minimum 2 Publishery w lokalizacji i kroczące aktualizacje (`Staggered`).',
        'Warunki wstępne i ostrzeżenie o ryzyku: wykonaj App Discovery przed wyłączeniem starego VPN, aby wyłapać ukryte porty i przepływy inicjowane przez serwery.',
        'Deterministyczny rollback: pozostaw grupy starego VPN równolegle w trakcie pilotażu, aby błyskawicznie cofnąć problematycznych użytkowników.'
      ],
      cliTitles: [
        'Diagnostyka Publishera (`ss -tnp`, `dig`, `nc -zv`) na odcinku wewnętrznym LAN',
        'Weryfikacja ruchu prywatnego na hoście (`nsdiag -f`)'
      ],
      expected: 'Simulated evidence: `ss -tnp` wykazuje `ESTABLISHED` na porcie `443` do Stitchera, `nc -zv erp.corp.internal 8443` na Publisherze zwraca `succeeded`, a `nsdiag -f` kieruje ruch w tunel NPA.',
      comparisonTable: {
        title: 'Porównanie architektur ZTNA: Netskope NPA vs Zscaler ZPA',
        headers: ['Kryterium', 'Netskope Private Access (NPA)', 'Zscaler Private Access (ZPA)', 'Wniosek inżynierski'],
        rows: [
          ['**Konektory**', 'NPA **Publisher** -> NewEdge Stitcher', 'ZPA **App Connector** -> Private Service Edge', 'Oba działają przez wychodzące `TCP/443` mTLS'],
          ['**Klient i tunel**', 'Zunifikowany **`NSClient`** + silnik NewEdge', 'Zunifikowany `ZCC`: ZIA (`DTLS/TLS`) + ZPA (`100.64.x.x`)', 'W ZPA uważaj na kolizje `100.64.0.0/16`; w NPA na sufiksy DNS'],
          ['**Wybór konektora**', '**Najniższy RTT** mierzony na żywo', 'Zdrowie grupy konektorów i PSE', 'Lepsza responsywność między globalnymi regionami'],
          ['**DLP / CASB**', 'Wspólny silnik DLP z SWG/CASB', 'ZPA AppProtection + ZIA DLP', 'Spójne reguły ochrony danych dla portali wewnętrznych']
        ]
      },
      troubleshooting: [
        { symptom: 'Oba Publishery świecą się na zielono (`Connected`), ale połączenia do `gitlab.corp.internal:22` wygasają', causes: ['Firewall wewnętrzny między podsiecią Publishera a serwerem GitLab blokuje port `22`, albo Publisher nie rozwiązuje wewnętrznego DNS.'], resolution: ['Uruchom `dig` i `nc -zv gitlab.corp.internal 22` **bezpośrednio z powłoki Publishera** i otwórz ruch z jego IP.'] },
        { symptom: 'Portale HTTP działają, ale pchanie GPO/SCCM i część usług domenowych zawodzi po ZTNA', causes: ['Pominięto porty dynamiczne Kerberos/RPC lub usługa wymaga połączenia zwrotnego od serwera do końcówki.'], resolution: ['Przeanalizuj logi `App Discovery` i wydziel narzędzia zarządzające (np. Intune zamiast starego pull/push SMB).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego Netskope Publisher może mieć status `Connected (Green)`, podczas gdy wszyscy użytkownicy dostają timeout?', a: 'Status `Green` weryfikuje jedynie wychodzący tunel **Publisher -> NewEdge Stitcher**; nie sprawdza wewnętrznego DNS na Publisherze ani reguł LAN firewalla między Publisherem a backendem.', difficulty: 'Senior' },
        { q: 'Dlaczego uruchomienie **Application Discovery** jest niezbędne przed wyłączeniem klasycznego VPN na rzecz NPA/ZPA?', a: 'Odkrywa nieudokumentowane porty, zaszyte w kodzie adresy IP i komunikację inicjowaną przez serwery, zanim zablokujemy dostęp polityką least-privilege.', difficulty: 'Principal' },
        { q: 'Porównaj mechanizm prywatnego DNS w **Netskope NPA** i **Zscaler ZPA**.', a: 'ZPA podmienia nazwy na syntetyczne adresy CGNAT `100.64.x.y` przechwytywane przez sterownik ZPA; NPA przechwytuje zdefiniowane domeny w jednolitym strumieniu `NSClient` -> NewEdge bez kolizji z pulą `100.64`.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Lab: Dwuetapowa diagnostyka Publishera i audyt przed migracją VPN',
        objectives: ['Oddzielić test `Publisher -> Stitcher` od `Publisher -> Backend`.', 'Zaplanować fazowe wygaszanie starego koncentratora VPN.'],
        steps: ['Przećwicz sekwencję `ss -tnp` + `dig` + `nc -zv` na Publisherze.', 'Wypisz usługi niekompatybilne z podstawowym ZTNA inicjowanym przez klienta.']
      }
    }
  );

  // 13. svc-bluecat-bam-bdds-xha-architecture
  regTopic(
    'svc-bluecat-bam-bdds-xha-architecture',
    {
      title: 'Архітектура BlueCat Integrity: площина управління BAM, площина даних BDDS та xHA',
      designBrief: 'Розмежовуйте контрольну базу BAM від автономних серверів даних BDDS, запобігайте split-brain у парах xHA та підтримуйте синхронізацію розгортань.',
      overview: 'На відміну від Infoblox Grid, **BlueCat Integrity** жорстко розділяє **площину управління (`BAM` — PostgreSQL, GUI, API)** і **площину даних (`BDDS` — BIND/DHCP)**. Навіть повне відключення BAM **не зупиняє DNS/DHCP** на BDDS, проте будь-які правки в BAM не запрацюють до явного **`Deploy`**, а ручні правки `named.conf` по SSH зітруться при наступній викладці!',
      keyConcepts: [
        { term: 'Ізоляція площин BAM vs BDDS', detail: 'BAM відповідає за IPAM-правду та API (ніколи не обробляє клієнтські пакети 53/67); BDDS працює автономно зі згенерованих конфігів.' },
        { term: 'Пари **xHA** та ризик Split-Brain', detail: 'При втраті heartbeat без Witness/fencing обидва вузли пари xHA можуть підняти спільний VIP і викликати конфлікти MAC/ARP.' },
        { term: 'BlueCat Edge', detail: 'Гібридна периферійна інспекція DNS-загроз і видимість запитів поблизу філій і хмар.' },
        { term: 'Обовʼязковий крок **`Deploy`** (відмінність від Infoblox Grid)', detail: 'Записи в BAM існують у базі, доки не виконано Deploy на відповідні сервери BDDS.' }
      ],
      architectureDetails: [
        'Заборона ручного редагування файлів по SSH на BDDS — усе йде через BAM/REST v2.',
        'Перевірка серійного номера SOA між BDDS-1 і BDDS-2 для підтвердження доставки Deploy.',
        'Передумови та попередження про ризик: перед ручним перемиканням xHA переконайтеся у `Replication: SYNCHRONIZED`, щоб пасивний вузол не відкотив останні IPAM-зміни.',
        'Детермінований відкат: тримайте знімок PostgreSQL BAM перед оновленнями (`9.5 -> 9.6 -> 25.1`) для швидкого відновлення й повторного Full Deploy.'
      ],
      cliTitles: [
        'Перевірка стану кластера xHA і демонів DNS/DHCP на BDDS (`show ha-status`)',
        'Звірка серійного номера SOA між BDDS-1 і BDDS-2 після викладки (`dig`)'
      ],
      expected: 'Simulated evidence: `show ha-status` підтверджує `ACTIVE/PASSIVE` та `Replication: SYNCHRONIZED`, а `BDDS-1`/`BDDS-2` віддають однаковий оновлений `SOA` serial навіть при вимкненому BAM.',
      comparisonTable: {
        title: 'Розподіл площин у BlueCat Integrity',
        headers: ['Компонент', 'Площина', 'Обслуговує клієнтські `53`/`67` пакети?', 'Наслідок відмови'],
        rows: [
          ['**BAM (Address Manager)**', 'Управління й база IPAM', '**Ні**', 'Зупиняються GUI/API правки й нові Deploy; поточні DNS/DHCP працюють на 100%'],
          ['**BDDS (DNS/DHCP Server)**', 'Дані (BIND / DHCP)', '**Так (`UDP/TCP 53`, `UDP 67`)**', 'Втрата DNS/DHCP у зоні без xHA/Anycast/Failover'],
          ['**BlueCat xHA**', 'Active/Passive HA', 'Активний вузол тримає VIP', 'Втрата heartbeat загрожує ARP-колізією split-brain']
        ]
      },
      troubleshooting: [
        { symptom: 'API повернув `201 Created` для нового DNS A-запису, але через 10 хв `dig` досі видає `NXDOMAIN`', causes: ['Скрипт оновив базу BAM, але не викликав **Deploy** до серверів BDDS.'], resolution: ['Перевірте Deployment Status у BAM, запустіть вибірковий DNS Deploy і звірте SOA serial на BDDS.'] },
        { symptom: 'Після мережевого збою ARP для VIP BDDS перескакує між двома MAC-адресами', causes: ['Втрачено xHA heartbeat між Active і Passive BDDS із збереженням клієнтського VLAN (**Split-Brain**).'], resolution: ['Понизьте статус вторинного вузла через CLI, виправте резервування heartbeat-каналу і дочекайтеся `Replication: SYNCHRONIZED`.'] }
      ],
      interviewQA: [
        { q: 'Чи припинять офіси отримувати DNS і DHCP, якщо VM **BlueCat Address Manager (BAM)** перезавантажиться чи впаде на 4 години?', a: 'Ні — оскільки площина управління (`BAM`) ізольована від площини даних (`BDDS`), розгорнуті BDDS-сервери продовжують працювати автономно; недоступним стає лише редагування та викладка нових змін.', difficulty: 'Senior' },
        { q: 'Чому екстрене ручне редагування `named.conf` по SSH на BDDS створює міну сповільненої дії?', a: 'BAM зберігає декларативний еталон конфігурації й при першому ж черговому Deploy перезапише локальний файл, непомітно знищивши ручний фікс.', difficulty: 'Principal' },
        { q: 'Порівняйте підхід BlueCat xHA із BGP Anycast для забезпечення високої доступності DDI.', a: 'xHA тримає пару Active/Passive з одним плаваючим VIP та синхронізацією стану (чутливу до розриву heartbeat), тоді як BGP Anycast балансує активний трафік L3 ECMP на незалежні вузли без спільного L2-шару.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка поширення змін BAM -> BDDS та паритету SOA',
        objectives: ['Підтвердити незалежність Data Plane BDDS.', 'Виявляти невикладені зміни за серійним номером SOA.'],
        steps: ['Звірте `dig @bdds1 SOA` і `dig @bdds2 SOA` до та після Deploy.', 'Складіть чеклист відновлення xHA після split-brain без втрати останніх правок.']
      }
    },
    {
      title: 'Architektura BlueCat Integrity: płaszczyzna sterowania BAM, płaszczyzna danych BDDS i klastry xHA',
      designBrief: 'Oddzielaj bazę sterowania BAM od autonomicznych serwerów danych BDDS, zapobiegaj split-brain w parach xHA i pilnuj spójności procesów Deploy.',
      overview: 'W odróżnieniu od Infoblox Grid, **BlueCat Integrity** rozdziela **Control Plane (`BAM` — PostgreSQL, GUI, API)** od **Data Plane (`BDDS` — BIND/DHCP)**. Awaria BAM **nie przerywa działania DNS/DHCP** na serwerach BDDS, lecz zmiany w BAM nie są aktywne przed jawnym **`Deploy`**, a ręczne edycje `named.conf` przez SSH znikną przy kolejnej publikacji!',
      keyConcepts: [
        { term: 'Izolacja warstw BAM vs BDDS', detail: 'BAM utrzymuje bazę IPAM i API (nie odpowiada klientom na portach 53/67); BDDS działa niezależnie ze wdrożonych plików lokalnych.' },
        { term: 'Klaster **xHA** i ryzyko Split-Brain', detail: 'Utrata połączenia heartbeat bez witness/fencing grozi przejęciem wspólnego VIP przez oba węzły i konfliktem ARP.' },
        { term: 'BlueCat Edge', detail: 'Rozproszona warstwa bezpieczeństwa DNS i widoczności zapytań blisko oddziałów oraz chmury.' },
        { term: 'Wymagany krok **`Deploy`** (różnica wobec Infoblox Grid)', detail: 'Rekord zapisany w BAM nie trafi do DNS/DHCP przed wyzwoleniem wdrożenia na BDDS.' }
      ],
      architectureDetails: [
        'Zakaz ręcznych poprawek SSH na BDDS — każda zmiana musi przejść przez BAM/REST v2.',
        'Porównywanie numeru seryjnego SOA między BDDS-1 i BDDS-2 jako test publikacji.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed planowym failoverem xHA potwierdź stan `Replication: SYNCHRONIZED`, aby pasywny węzeł nie cofnął ostatnich alokacji.',
        'Deterministyczny rollback: wykonuj migawki PostgreSQL BAM przed aktualizacjami (`9.5 -> 9.6 -> 25.1`), by w razie błędu odtworzyć bazę i wykonać Full Deploy.'
      ],
      cliTitles: [
        'Kontrola statusu klastra xHA oraz usług DNS/DHCP na BDDS (`show ha-status`)',
        'Weryfikacja spójności numeru SOA między BDDS-1 i BDDS-2 po publikacji (`dig`)'
      ],
      expected: 'Simulated evidence: `show ha-status` wskazuje `ACTIVE/PASSIVE` i `Replication: SYNCHRONIZED`, a oba BDDS zwracają identyczny zaktualizowany serial `SOA` nawet przy wyłączonym BAM.',
      comparisonTable: {
        title: 'Podział warstw w BlueCat Integrity',
        headers: ['Komponent', 'Płaszczyzna', 'Obsługuje ruch klientów `53`/`67`?', 'Skutek awarii'],
        rows: [
          ['**BAM (Address Manager)**', 'Sterowanie i baza IPAM', '**Nie**', 'Brak edycji GUI/API i nowych Deploy; bieżące DNS/DHCP działają w 100%'],
          ['**BDDS (DNS/DHCP Server)**', 'Dane (BIND / DHCP)', '**Tak (`UDP/TCP 53`, `UDP 67`)**', 'Przerwa lokalnego DNS/DHCP bez xHA/Anycast/Failover'],
          ['**BlueCat xHA**', 'Active/Passive HA', 'Aktywny węzeł trzyma VIP', 'Rozpad heartbeat grozi kolizją VIP split-brain']
        ]
      },
      troubleshooting: [
        { symptom: 'API zwróciło `201 Created` dla nowego rekordu `A`, lecz po 10 minutach `dig` nadal zwraca `NXDOMAIN`', causes: ['Skrypt zapisał rekord w BAM, pomijając etap **Deploy** do serwerów BDDS.'], resolution: ['Sprawdź Deployment Status w BAM, wyzwól selektywny DNS Deploy i potwierdź zgodność seriala SOA na BDDS.'] },
        { symptom: 'Po flappowaniu sieci ARP dla VIP BDDS przeskakuje między dwoma adresami MAC', causes: ['Zerwanie łącza heartbeat xHA przy działającym VLAN-ie klienckim (**Split-Brain**).'], resolution: ['Wyłącz/zdegraduj węzeł zapasowy z CLI, zapewnij redundantną ścieżkę heartbeat i sprawdź `Replication: SYNCHRONIZED`.'] }
      ],
      interviewQA: [
        { q: 'Czy biura stracą DNS i DHCP, jeśli maszyna **BlueCat Address Manager (BAM)** zniknie na 4 godziny awarii?', a: 'Nie — ponieważ Control Plane (`BAM`) jest odseparowany od Data Plane (`BDDS`), pracujące serwery BDDS nadal obsługują zapytania DNS i odnowienia DHCP; wstrzymane są wyłącznie edycje i nowe wdrożenia.', difficulty: 'Senior' },
        { q: 'Dlaczego ręczne dopisanie rekordu do `named.conf` po SSH na BDDS jest niebezpieczną praktyką?', a: 'BAM jest źródłem prawdy; kolejny rutynowy Deploy nadpisze lokalną konfigurację BDDS i bez ostrzeżenia usunie ręczną zmianę.', difficulty: 'Principal' },
        { q: 'Porównaj BlueCat xHA z BGP Anycast pod kątem wysokiej dostępności usług DDI.', a: 'xHA używa pary Active/Passive ze wspólnym VIP i synchronizacją stanu (wrażliwej na split-brain przy rozpadzie heartbeat), natomiast BGP Anycast rozkłada ruch po L3 ECMP na niezależne węzły bez współdzielonego L2.', difficulty: 'Principal' }
      ],
      labExercise: {
        title: 'Lab: Test propagacji zmian BAM -> BDDS oraz kontrola spójności SOA',
        objectives: ['Wykazać autonomiczność Data Plane BDDS.', 'Wykrywać brakujący Deploy po numerze seryjnym SOA.'],
        steps: ['Porównaj `dig @bdds1 SOA` i `dig @bdds2 SOA` przed i po publikacji.', 'Spisz procedurę odtworzenia pary xHA po incydencie split-brain.']
      }
    }
  );

  // 14. svc-bluecat-dhcp-failover-dns-deployment
  regTopic(
    'svc-bluecat-dhcp-failover-dns-deployment',
    {
      title: 'BlueCat DHCP Failover, черги Selective vs Full Deploy та діагностика Option 82 Relay',
      designBrief: 'Налаштовуйте пари DHCP Failover із подвійним ip helper-address і коректним MCLT, уникайте перезапусків сервісів від Full Deploy та усувайте відкидання Option 82 із giaddr 0.0.0.0.',
      overview: 'У схемі **BlueCat DHCP Failover** два BDDS мають різні сервісні IP (потрібні обидва **`ip helper-address`** на кожному SVI!) і ділять пули через `MCLT`. Збої найчастіше провокують передчасний запуск **Full DHCP Deploy** удень, низький запас вільних адрес у підмережі (>70% при обриві звʼязку між пірами) або стандартний **`ip dhcp snooping` на Catalyst**, що вставляє **Option 82 із `giaddr 0.0.0.0`**.',
      keyConcepts: [
        { term: 'Подвійний `ip helper-address` та баланс `50/50` + `MCLT`', detail: 'Обидва BDDS повинні отримувати релейований `DHCPDISCOVER`; параметр `MCLT` (`1800s–3600s`) захищає від видачі дублікатів при коротких розривах WAN.' },
        { term: 'Selective / Dynamic Deploy проти Full Deploy', detail: 'Динамічний/вибірковий Deploy оновлює окремі записи без рестарту демонів, тоді як Full Deploy переписує всю конфігурацію й перевантажує DHCP-сервіс.' },
        { term: 'Колізія Option 82 (`giaddr 0.0.0.0`) на Cisco Catalyst', detail: 'Вбудований `ip dhcp snooping information option` додає Option 82 на доступі при `giaddr=0`, через що і SVI-релей, і BDDS мовчки відкидають клієнтські запити.' },
        { term: 'Ролі розгортання (`Primary` / `Stealth Primary` / `Secondary`)', detail: 'Забезпечують коректний AXFR/IXFR і Notify без збоїв умовного форвардингу на AD DNS.' }
      ],
      architectureDetails: [
        'Чому `MCLT = 30s` небезпечно і вимагає тримати утилізацію підмереж `<= 70%` при `50/50` Failover.',
        'Узгодження політики Option 82 між доступом, SVI (`relay information trusted`) і BDDS.',
        'Передумови та попередження про ризик: ніколи не переводьте пір вручну в **`Partner Down`**, доки не переконаєтеся, що другий BDDS дійсно вимкнений (інакше отримаєте дублікати IP!); плануйте Full DHCP Deploy на нічні вікна.',
        'Детермінований відкат: при помилковому DHCP Option (`150`/`43`) поверніть опцію в BAM і запустіть локальний Selective Deploy суто на уражену пару BDDS.'
      ],
      cliTitles: [
        'Два `ip helper-address` і безпечна настройка Option 82 на Cisco Catalyst IOS-XE',
        'Трасування Option 82/giaddr і логів Failover на BlueCat BDDS (`tcpdump` / `grep`)'
      ],
      expected: 'Simulated evidence: `tcpdump` фіксує симетричні релейовані пакети з `Gateway-IP != 0` на обох серверах `10.10.67.11/.12`, а логи показують `failover peer: state normal - normal` без `Option 82` дропів.',
      comparisonTable: {
        title: 'Механізми HA і розгортання BlueCat DHCP',
        headers: ['Модель', 'Скільки IP у `ip helper-address`', 'Обмін орендами', 'Ключовий ризик'],
        rows: [
          ['**DHCP Failover (`50/50`)**', '**2 IP** (Peer A + Peer B)', 'Активна пара, обмін по TCP `647`', 'Пропущений другий helper-IP або нестача пулу при >50% зайнятості'],
          ['**BDDS xHA (`Active/Passive`)**', '**1 плаваючий VIP**', 'Реплікація xHA на гарячий резерв', 'Втрата heartbeat загрожує split-brain VIP'],
          ['**Selective vs Full Deploy**', 'N/A', 'Локальне vs повне перевантаження конфігу', 'Глобальний Full Deploy удень створює короткі затримки']
        ]
      },
      troubleshooting: [
        { symptom: 'Новий поверх із Catalyst 9300 не отримує DHCP попри ідентичні `ip helper-address` на L3 SVI', causes: ['Стандартний **`ip dhcp snooping information option`** додав Option 82 при `giaddr 0.0.0.0`, і пакети відкинулися на рівні релею чи BDDS.'], resolution: ['Вимкніть Option 82 на доступі (`no ip dhcp snooping information option`), якщо він не потрібен для NAC, або увімкніть `ip dhcp relay information trusted` на SVI та підтримку zero-giaddr на BDDS.'] },
        { symptom: 'Логи пишуть `no free leases` при зайнятості пулу лише на 55%', causes: ['Втрачено звʼязок TCP `647` між DHCP Failover пірами (`COMMUNICATIONS-INTERRUPTED`), і кожний тримає лише свою половину (`50%`) вільного пулу.'], resolution: ['Відновіть звʼязність по TCP `647` між BDDS; примусовий `Partner Down` тисніть лише при підтвердженому фізичному відключенні другого вузла.'] }
      ],
      interviewQA: [
        { q: 'Чому в підмережі можуть закінчитися DHCP-адреси вже при **55% заповнення** під час збою DHCP Failover?', a: 'У балансованій парі 50/50 кожен пір володіє половиною вільного запасу; при втраті звʼязку до закінчення `MCLT` / переходу в `Partner Down` уцілілий вузол не має права видавати частку відсутнього напарника.', difficulty: 'Principal' },
        { q: 'Чому ввімкнення `ip dhcp snooping` на доступі Cisco часто ламає DHCP до BlueCat/Infoblox?', a: 'IOS-XE за замовчуванням додає **Option 82** із нульовим `giaddr 0.0.0.0`, що за RFC 3046 відхиляється як L3-релеєм (без `relay information trusted`), так і строгим DHCP-сервером.', difficulty: 'Senior' },
        { q: 'Коли використовувати **Selective / Dynamic Deploy**, а коли **Full Deploy** у робочий час?', a: 'Selective / Dynamic застосовується для поточних DNS/host правок без рестарту сервісів; Full DHCP Deploy варто виносити у вікна обслуговування.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит Option 82 у `tcpdump` і розрахунок ємності DHCP Failover',
        objectives: ['Відрізняти `giaddr 0.0.0.0` дропи від валідного релею.', 'Розрахувати безпечний поріг заповнення пулу для `50/50` Failover.'],
        steps: ['Проаналізуйте `tcpdump port 67` для `giaddr=0` vs `giaddr=10.120.0.1`.', 'Виведіть максимальне штатне заповнення підмережі з урахуванням `MCLT` та відмови одного BDDS.']
      }
    },
    {
      title: 'BlueCat DHCP Failover, kolejki Selective vs Full Deploy oraz diagnostyka Option 82 Relay',
      designBrief: 'Konfiguruj pary DHCP Failover z dwoma ip helper-address i poprawnym MCLT, unikaj zbędnych restartów z Full Deploy oraz eliminuj odrzucenia Option 82 z giaddr 0.0.0.0.',
      overview: 'W trybie **BlueCat DHCP Failover** dwa serwery BDDS posiadają odrębne adresy IP (wymagane są oba wpisy **`ip helper-address`** na każdym SVI!) i synchronizują dzierżawy przez `MCLT`. Najczęstsze awarie to odpalenie **Full DHCP Deploy** w godzinach szczytu, wyczerpanie puli przy >50% zajętości podczas rozłączenia parów oraz domyślny **`ip dhcp snooping` na Catalyst** wstrzykujący **Option 82 z `giaddr 0.0.0.0`**.',
      keyConcepts: [
        { term: 'Podwójny `ip helper-address`, podział `50/50` i `MCLT`', detail: 'Oba BDDS muszą dostawać ruch z przekaźnika; `MCLT` (`1800s–3600s`) zapobiega duplikatom IP przy chwilowych przerwach WAN.' },
        { term: 'Selective / Dynamic Deploy vs Full Deploy', detail: 'Wdrożenie selektywne/dynamiczne aktualizuje wpisy bez restartu demonów, natomiast Full Deploy przepisuje cały konfig i restartuje usługę DHCP.' },
        { term: 'Pułapka Option 82 (`giaddr 0.0.0.0`) na Cisco Catalyst', detail: 'Domyślna opcja `ip dhcp snooping information option` wstawia Option 82 z zerowym `giaddr`, co powoduje ciche odrzucanie pakietów przez przekaźnik SVI i BDDS.' },
        { term: 'Role wdrożeniowe (`Primary` / `Stealth Primary` / `Secondary`)', detail: 'Gwarantują spójny transfer stref AXFR/IXFR i powiadomienia Notify obok delegacji do AD DNS.' }
      ],
      architectureDetails: [
        'Dlaczego krótkie `MCLT = 30s` jest ryzykowne i wymaga utrzymywania utylizacji puli `<= 70%` w układzie `50/50`.',
        'Spójna polityka Option 82 między przełącznikiem dostępowym, SVI (`relay information trusted`) a BDDS.',
        'Warunki wstępne i ostrzeżenie o ryzyku: nigdy nie wymuszaj stanu **`Partner Down`** bez potwierdzenia wyłączenia drugiego węzła (ryzyko duplikatów IP!), a Full DHCP Deploy planuj w oknach serwisowych.',
        'Deterministyczny rollback: przy błędnej opcji DHCP (`150`/`43`) cofnij zmianę w BAM i uruchom lokalny Selective Deploy tylko na objętą parę BDDS.'
      ],
      cliTitles: [
        'Podwójny `ip helper-address` i bezpieczna obsługa Option 82 na Cisco Catalyst IOS-XE',
        'Śledzenie Option 82/giaddr oraz logów Failover na BlueCat BDDS (`tcpdump` / `grep`)'
      ],
      expected: 'Simulated evidence: `tcpdump` przechwytuje pakiety z `Gateway-IP != 0` na obu serwerach `10.10.67.11/.12`, a logi wykazują `failover peer: state normal - normal` bez odrzuceń `Option 82`.',
      comparisonTable: {
        title: 'Tryby HA i wdrażania BlueCat DHCP',
        headers: ['Model', 'Liczba IP w `ip helper-address`', 'Synchronizacja dzierżaw', 'Główne ryzyko'],
        rows: [
          ['**DHCP Failover (`50/50`)**', '**2 IP** (Peer A + Peer B)', 'Aktywna para, wymiana po TCP `647`', 'Brak drugiego helpera lub wyczerpanie puli przy >50% zajętości'],
          ['**BDDS xHA (`Active/Passive`)**', '**1 pływający VIP**', 'Replikacja xHA na węzeł pasywny', 'Utrata heartbeat grozi konfliktem VIP split-brain'],
          ['**Selective vs Full Deploy**', 'N/A', 'Aktualizacja celowana vs restart pełny', 'Globalny Full Deploy w dzień powoduje chwilowe opóźnienia']
        ]
      },
      troubleshooting: [
        { symptom: 'Nowo podpięte piętro na Catalyst 9300 nie dostaje adresów DHCP mimo poprawnych `ip helper-address` na SVI', causes: ['Domyślny **`ip dhcp snooping information option`** wstawił Option 82 przy `giaddr 0.0.0.0`, co odrzucił przekaźnik lub BDDS.'], resolution: ['Wyłącz Option 82 na dostępie (`no ip dhcp snooping information option`), jeśli nie wymaga go NAC, albo ustaw `ip dhcp relay information trusted` na SVI oraz obsługę zero-giaddr w BDDS.'] },
        { symptom: 'Logi zgłaszają `no free leases` przy zaledwie 55% zajętości podsieci', causes: ['Utrata komunikacji TCP `647` między serwerami Failover (`COMMUNICATIONS-INTERRUPTED`), przez co ocalały peer dysponuje jedynie własną połową (`50%`) wolnych adresów.'], resolution: ['Przywróć łączność TCP `647` między BDDS; `Partner Down` uruchamiaj wyłącznie przy pewnej awarii sprzętu drugiego węzła.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego w podsieci może zabraknąć adresów DHCP przy **55% zajętości** podczas awarii jednego serwera w DHCP Failover?', a: 'W trybie 50/50 każdy peer kontroluje połowę wolnej puli; przy zerwanym połączeniu przed wejściem w `Partner Down` ocalały serwer nie może wydać adresów przydzielonych nieobecnemu partnerowi.', difficulty: 'Principal' },
        { q: 'Dlaczego włączenie `ip dhcp snooping` na przełączniku Cisco często odcina klientów od serwerów BlueCat/Infoblox?', a: 'IOS-XE domyślnie wstrzykuje **Option 82** przy `giaddr 0.0.0.0`, co zgodnie z RFC 3046 jest odrzucane zarówno przez przekaźnik L3 (bez `relay information trusted`), jak i rygorystyczny serwer DHCP.', difficulty: 'Senior' },
        { q: 'Kiedy należy stosować **Selective / Dynamic Deploy**, a kiedy **Full Deploy**?', a: 'Selective / Dynamic służy do codziennych aktualizacji DNS/hostów bez restartu usług; Full DHCP Deploy najlepiej ograniczyć do planowych okien serwisowych.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Inspekcja Option 82 w `tcpdump` i wymiarowanie pojemności DHCP Failover',
        objectives: ['Odróżnić pakiety odrzucone przez `giaddr 0.0.0.0` od prawidłowego przekaźnika.', 'Obliczyć bezpieczny limit wypełnienia podsieci dla układu `50/50`.'],
        steps: ['Porównaj ślad `tcpdump port 67` dla `giaddr=0` i `giaddr=10.120.0.1`.', 'Wyznacz próg alarmowy zajętości podsieci przy wymaganiu odporności na awarię jednego BDDS.']
      }
    }
  );

  // 15. svc-bluecat-rest-v2-api-python-workflow
  regTopic(
    'svc-bluecat-rest-v2-api-python-workflow',
    {
      title: 'BlueCat BAM RESTful v2 API (`POST /api/v2/sessions`, `nextAvailableAddresses`), OpenAPI та ідемпотентна автоматизація',
      designBrief: 'Переводьте застарілі v1 SOAP/RPC-скрипти на BAM REST v2 API (v9.5+/v25.1+), виділяйте IP ідемпотентно через nextAvailableAddresses і не допускайте витоку сесій та пропущених Deploy.',
      overview: 'Починаючи з **Address Manager `v9.5.0` (`v25.1+`)**, BlueCat надає сучасний **RESTful v2 API** з вбудованою схемою **OpenAPI (`/api/openapi.json`)**, Swagger UI (`/api/docs`), токенами `Bearer` (`POST /api/v2/sessions`) та атомарним `nextAvailableAddresses`. Основні збої в нових скриптах — вичерпання ліміту сесій без `DELETE /sessions/current`, дублікати IP при ретраях без `GET`-перевірки та забутий виклик `deployments`!',
      keyConcepts: [
        { term: 'Життєвий цикл сесії (`POST /api/v2/sessions` -> `DELETE /sessions/current`)', detail: 'Отримуйте JSON `apiToken` у заголовок `Bearer` і завжди закривайте сесію в блоці `try...finally`, щоб CI не вичерпав слоти BAM.' },
        { term: 'Серверна фільтрація та вбудована схема OpenAPI (`/api/docs`)', detail: '`?filter=range:eq(...)` замінює викачування десятків тисяч обʼєктів, а `/api/openapi.json` дозволяє генерувати типізованих клієнтів.' },
        { term: 'Ідемпотентна перевірка (`GET` перед `POST nextAvailableAddresses`)', detail: 'Атомарна алокація запобігає колізіям при паралельних запусках Terraform, але при ретраях того самого хоста спершу шукайте наявний запис через `GET`!' },
        { term: 'Двоетапний коміт: запис у БД -> вибірковий `deployments`', detail: 'Створення запису через API без виклику деплою не оновлює BDDS-сервери.' }
      ],
      architectureDetails: [
        'Атомарність `nextAvailableAddresses` усуває race condition між 20 паралельними раннерами Terraform.',
        'Міграція старих v1-інтеграцій із `prop=val|` на чистий JSON `/api/v2/`.',
        'Передумови та попередження про ризик: обмежуйте права сервісного акаунту вузькими IPv4 Blocks і DNS Views, ніколи не вмикайте `verify=False` на TLS і тримайте паролі лише у змінних оточення.',
        'Детермінований відкат: при падінні провізіонування VM на середині пайплайна очищуйте щойно створений ресурс (`DELETE /api/v2/addresses/{id}`) без виклику глобального Full Deploy.'
      ],
      cliTitles: [
        'Повний цикл автентифікації, ідемпотентної перевірки й алокації IP у BlueCat REST v2 (`curl`)',
        'Отримання живої специфікації OpenAPI із сервера BAM (`/api/openapi.json`)'
      ],
      expected: 'Simulated evidence: `POST /api/v2/sessions` видає `apiToken`, `filter=` знаходить `NET_ID`, `nextAvailableAddresses` бронює вільний IP без колізій, а `DELETE /sessions/current` чисто звільняє слот.',
      comparisonTable: {
        title: 'Порівняння API BlueCat v1 і RESTful v2',
        headers: ['Аспект', 'Застарілий v1 API (`/Services/REST/v1/`)', 'Сучасний v2 API (`/api/v2/`)', 'Інженерна перевага'],
        rows: [
          ['**Автентифікація**', 'Токен у query/заголовку `BAMAuthToken`', 'JSON `POST /api/v2/sessions` -> `Bearer`', 'Стандартний патерн і контроль закриття сесій'],
          ['**Формат даних**', 'Рядки з `|` (`prop=val|`)', 'Типізований **JSON + OpenAPI** (`/api/docs`)', 'Зникають баги розбиття й екранування рядків'],
          ['**Пошук і масштаб**', 'Поетапні RPC-цикли `getEntities`', 'Серверний `?filter=` і пагінація', 'У рази менше навантаження на БД BAM']
        ]
      },
      troubleshooting: [
        { symptom: 'Пайплайни падають із `401` / `Max Concurrent API Sessions Reached` під піком деплоїв', causes: ['Скрипти викликали логін без гарантованого `DELETE /api/v2/sessions/current` у `finally`.'], resolution: ['Загорніть сесії в Python context manager (`with ...`) із безумовним `DELETE /sessions/current` при будь-якому виході.'] },
        { symptom: 'Повторний запуск CI-джоби видав другу нову IP-адресу тому самому Kubernetes-вузлу', causes: ['Пайплайн без перевірки викликав `nextAvailableAddresses` замість попереднього `GET ?filter=name:eq(...)`.'], resolution: ['Додайте ідемпотентний пошук за імʼям/MAC перед викликом алокації наступної вільної адреси.'] }
      ],
      interviewQA: [
        { q: 'Чому серверний метод **`nextAvailableAddresses`** у BAM API v2 безпечніший при паралельному розгортанні, ніж локальний вибір вільного IP у Python?', a: 'BAM виконує транзакційне блокування на рівні PostgreSQL, гарантуючи, що два одночасні потоки отримають сусідні унікальні IP без стану гонитви.', difficulty: 'Principal' },
        { q: 'Які дві найчастіші приховані помилки зустрічаються в нових скриптах під BlueCat v2 API?', a: '(1) Витік відкритих API-сесій через відсутність `DELETE /api/v2/sessions/current` та (2) пропуск тригера вибіркового деплою (`deployments`), через що зміни застрягають у BAM.', difficulty: 'Senior' },
        { q: 'Як зробити алокацію IP через REST v2 безпечно ідемпотентною при повторних спробах CI/CD?', a: 'Виконати `GET`-запит із `?filter=` за імʼям хоста чи MAC-адресою перед `POST nextAvailableAddresses` і повертати вже виділену адресу, якщо вона існує.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Ідемпотентний клієнт BlueCat v2 API та аудит OpenAPI',
        objectives: ['Реалізувати надійне закриття сесій (`DELETE /sessions/current`).', 'Перевірити синтаксис `?filter=` і ендпоінти `/api/openapi.json`.'],
        steps: ['Складіть каркас Python context manager для сесії `/api/v2/sessions`.', 'Зафіксуйте 5-кроковий пайплайн: `Auth -> GET Check -> POST Allocate -> Selective Deploy -> Logout`.']
      }
    },
    {
      title: 'BlueCat BAM RESTful v2 API (`POST /api/v2/sessions`, `nextAvailableAddresses`), OpenAPI i automatyzacja',
      designBrief: 'Migruj starsze skrypty v1 SOAP/RPC na BAM REST v2 API (v9.5+/v25.1+), alokuj adresy IP idempotentnie przez nextAvailableAddresses i pilnuj zamykania sesji oraz wywołań Deploy.',
      overview: 'Od wersji **Address Manager `v9.5.0` (`v25.1+`)** BlueCat udostępnia **RESTful v2 API** z wbudowaną dokumentacją **OpenAPI (`/api/openapi.json`)**, Swagger UI (`/api/docs`), uwierzytelnianiem `Bearer` (`POST /api/v2/sessions`) i atomowym `nextAvailableAddresses`. Najczęstsze usterki nowych skryptów to wyciek sesji bez `DELETE /sessions/current`, duplikaty IP przy retry bez wstępnego `GET` oraz brak kroku `deployments`!',
      keyConcepts: [
        { term: 'Cykl życia sesji (`POST /api/v2/sessions` -> `DELETE /sessions/current`)', detail: 'Przekazuj token `apiToken` w nagłówku `Bearer` i zawsze zamykaj sesję w `try...finally`, by nie wyczerpać limitu równoległych sesji BAM.' },
        { term: 'Filtrowanie po stronie serwera i OpenAPI (`/api/docs`)', detail: 'Parametr `?filter=range:eq(...)` eliminuje pobieranie całych tablic obiektów, a `/api/openapi.json` ułatwia generowanie bezpiecznych klientów.' },
        { term: 'Idempotentna rezerwacja (`GET` przed `POST nextAvailableAddresses`)', detail: 'Atomowa alokacja zapobiega wyścigom między wieloma runnerami Terraform, jednak przy powtórzeniu zadania dla tego samego hosta należy najpierw wykonać `GET`.' },
        { term: 'Dwuetapowy zapis: Baza BAM -> selektywny `deployments`', detail: 'Samo utworzenie rekordu w API bez wywołania deploymentu nie wysyła zmian na serwery BDDS.' }
      ],
      architectureDetails: [
        'Atomowość `nextAvailableAddresses` likwiduje race condition przy równoległym tworzeniu maszyn w jednym `/24`.',
        'Migracja integracji v1 opartych na ciągach `prop=val|` na czyste obiekty JSON `/api/v2/`.',
        'Warunki wstępne i ostrzeżenie o ryzyku: ograniczaj RBAC konta serwisowego do wybranych bloków IPv4 i widoków DNS, nie używaj `verify=False` dla TLS i przechowuj hasła wyłącznie w zmiennych środowiskowych.',
        'Deterministyczny rollback: przy błędzie w połowie pipeline’u usuwaj nowo przydzielone zasoby (`DELETE /api/v2/addresses/{id}`) bez uruchamiania globalnego Full Deploy.'
      ],
      cliTitles: [
        'Pełny przepływ sesji, sprawdzenia idempotentnego i alokacji IP w BlueCat REST v2 (`curl`)',
        'Pobranie żywej specyfikacji OpenAPI z serwera BAM (`/api/openapi.json`)'
      ],
      expected: 'Simulated evidence: `POST /api/v2/sessions` zwraca token `Bearer`, `filter=` wyławia `NET_ID`, `nextAvailableAddresses` rezerwuje bezkolizyjne IP, a `DELETE /sessions/current` poprawnie zwalnia sesję.',
      comparisonTable: {
        title: 'Porównanie API BlueCat v1 i RESTful v2',
        headers: ['Cecha', 'Starsze v1 API (`/Services/REST/v1/`)', 'Nowoczesne v2 API (`/api/v2/`)', 'Korzyść inżynierska'],
        rows: [
          ['**Autentykacja**', 'Token w query/nagłówku `BAMAuthToken`', 'JSON `POST /api/v2/sessions` -> `Bearer`', 'Standardowa obsługa tokenów i kontrolowane wylogowanie'],
          ['**Format danych**', 'Ciągi rozdzielane `|` (`prop=val|`)', 'Typowany **JSON + OpenAPI** (`/api/docs`)', 'Brak błędów parsowania i eskejpowania znaków'],
          ['**Filtrowanie i skala**', 'Wielokrokowe zapytania RPC `getEntities`', 'Serwerowe `?filter=` i paginacja', 'Znacznie mniejsze obciążenie bazy BAM i szybsze skrypty']
        ]
      },
      troubleshooting: [
        { symptom: 'W trakcie szczytu wdrożeń CI/CD skrypty rzucają `401` / `Max Concurrent API Sessions Reached`', causes: ['Automatyzacja logowała się przez `POST /sessions` bez zamykania sesji przez `DELETE /api/v2/sessions/current` w bloku `finally`.'], resolution: ['Zastosuj Python context manager (`with ...`) gwarantujący wywołanie `DELETE /sessions/current` przy każdym zakończeniu lub wyjątku.'] },
        { symptom: 'Powtórzone zadanie Terraform/CI przydzieliło drugi adres IP temu samemu węzłowi Kubernetes', causes: ['Wywołano bezwarunkowo `nextAvailableAddresses` zamiast najpierw sprawdzić istniejący wpis przez `GET ?filter=name:eq(...)`.'], resolution: ['Dodaj idempotentne sprawdzenie `GET` przed alokacją nowego adresu i zapisuj stan w Terraform state.'] }
      ],
      interviewQA: [
        { q: 'Dlaczego atomowe **`nextAvailableAddresses`** w BAM API v2 chroni przed wyścigiem lepiej niż wybór wolnego IP w lokalnym skrypcie?', a: 'BAM serializuje przydział w transakcyjnej bazie PostgreSQL, dzięki czemu równoległe wątki dostają kolejne rozłączne adresy bez ryzyka kolizji.', difficulty: 'Principal' },
        { q: 'Jakie dwie ciche usterki pojawiają się najczęściej w nowych skryptach dla BlueCat v2 API?', a: '(1) Wyciek otwartych sesji przez brak `DELETE /api/v2/sessions/current` w `finally` oraz (2) pominięcie kroku `deployments`, przez co rekordy czekają w bazie BAM zamiast trafić na BDDS.', difficulty: 'Senior' },
        { q: 'Jak zapewnić pełną **idempotentność** przydziału IP w REST v2 przy ponawianiu zadań CI/CD?', a: 'Wykonać najpierw wyszukiwanie `GET ?filter=` po nazwie hosta/MAC i zwrócić istniejącą rezerwację zamiast wywoływać kolejny raz `POST nextAvailableAddresses`.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Idempotentny wrapper BlueCat v2 API oraz audyt OpenAPI',
        objectives: ['Zaimplementować pewne zamykanie sesji (`DELETE /sessions/current`).', 'Sprawdzić składnię `?filter=` i ścieżki `/api/openapi.json`.'],
        steps: ['Napisz szkielet context managera w Pythonie dla `/api/v2/sessions`.', 'Opisz 5-etapowy workflow: `Auth -> GET Check -> POST Allocate -> Selective Deploy -> Logout`.']
      }
    }
  );

  // 16. svc-ddi-infoblox-bluecat-ad-migration
  regTopic(
    'svc-ddi-infoblox-bluecat-ad-migration',
    {
      title: 'Порівняння корпоративного DDI та міграція: Infoblox NIOS vs BlueCat Integrity vs AD DNS',
      designBrief: 'Обʼєктивно зіставляйте NIOS Grid, BlueCat BAM/BDDS та Microsoft AD DNS без хибної еквівалентності й виконуйте безперервні міграції із делегуванням _msdcs і переносом активних DHCP-оренд.',
      overview: 'У великих компаніях сусідять **Infoblox NIOS**, **BlueCat Integrity (`BAM/BDDS`)** та **Active Directory DNS**. Безпечна корпоративна межа тримає DC авторитетними виключно для підзон **`_msdcs.<forest>`** (`GSS-TSIG`), а загальний корпоративний DNS і BGP Anycast віддає DDI. Перед будь-якою міграцією критично знизити TTL до `60s–300s`, опустити DHCP lease до `2h` і **імпортувати активні MAC-до-IP оренди**!',
      keyConcepts: [
        { term: 'Модель стану: NIOS Grid DB vs BlueCat BAM->Deploy vs AD Multimaster', detail: 'NIOS синхронізує розподілену базу Grid у реальному часі; BlueCat розділяє PostgreSQL у BAM і публікує на BDDS; AD DNS оптимізований під Windows Kerberos SRV без нативного BGP Anycast.' },
        { term: 'Межа делегування Active Directory **`_msdcs`**', detail: 'Забираючи корпоративну зону в DDI, завжди делегуйте `_msdcs.<forest>` назад до Domain Controllers, щоб не поламати доменний вхід і реплікацію AD.' },
        { term: 'Перенесення активних DHCP-оренд перед зміною `ip helper-address`', detail: 'Запуск нового DHCP без імпорту таблиці чинних оренд миттєво видає зайняті адреси новим ПК (**лавина конфліктів IP/ARP по кампусу!**).' },
        { term: 'Передміграційне зниження `TTL` (`60s–300s`) та `Lease Time` (`2h–4h`)', detail: 'Готує клієнтські кеші й балансири до швидкого переключення або відкату за хвилини.' }
      ],
      architectureDetails: [
        'Чому перенесення всіх зовнішніх/мережевих зон назад у AD DNS — антипатерн на Senior-рівні (відсутність BGP Anycast, RPZ, REST API та розширення радіуса ураження контролерів домену).',
        'Гігієна злиття пересічних RFC 1918 підмереж поглинутих компаній у різних Network Views / Конфігураціях.',
        'Передумови та попередження про ризик: перш ніж перемикати клієнтські DNS VIP, виконайте автоматизований `diff <(dig @old ...) <(dig @new ...)` для `_msdcs` SRV, `PTR` і хмарних Private Link форвардерів (`169.254.169.253` / Azure `168.63.129.16`).',
        'Детермінований відкат: тримайте старий авторитетний DDI у тіньовому режимі 7 днів і перемикайте кампуси хвилями по SVI `ip helper-address` із коротким 2-годинним lease.'
      ],
      cliTitles: [
        'Автоматизована звірка DNS і AD `_msdcs` SRV між старим та новим DDI (`diff` + `dig`)',
        'Поетапне переключення кампусного VLAN `ip helper-address` на Cisco IOS-XE'
      ],
      expected: 'Simulated evidence: `diff <(dig @old ...) <(dig @new ...)` показує 100% ідентичність `SOA`, `_msdcs SRV`, `A`, `PTR` і хмарних форвардерів, а хвильове переключення DHCP проходить із нулем конфліктів IP.',
      comparisonTable: {
        title: 'Чесне порівняння корпоративних DDI-платформ',
        headers: ['Критерій', 'Infoblox NIOS Grid', 'BlueCat Integrity (`BAM`+`BDDS`)', 'Microsoft AD DNS/DHCP'],
        rows: [
          ['**Синхронізація БД**', 'Grid Master + безперервна реплікація Grid DB', 'Центральний **`BAM`** PostgreSQL + явний **`Deploy`** на **`BDDS`**', 'AD multi-master (`NTDS.dit`)'],
          ['**BGP Anycast**', '**Нативний RHI** (FRR/Quagga) вбудовано', '**Нативний BGP/OSPF Anycast** на BDDS', 'Потребує зовнішніх L4 балансирів або костилів'],
          ['**API / Автоматизація**', '**WAPI** (`_paging`, REST, Terraform)', '**RESTful v2 API** (`v9.5+`, OpenAPI, Bearer)', 'PowerShell `DnsServer`/`DhcpServer`'],
          ['**Найкраща ніша**', 'Anycast HA + Threat Insight + зріла автоматизація', 'Сувора ізоляція БД/даних + чистий REST v2 + multi-VRF IPAM', 'Суто внутрішні AD-зони **`_msdcs`** / `GSS-TSIG`']
        ]
      },
      troubleshooting: [
        { symptom: 'ПК на Windows перестають входити в домен або чекають 3 хвилини на логін одразу після переведення DNS VIP на DDI', causes: ['Новий DDI не мав делегування або умовного форвардингу **`_msdcs.<corp>`** на Domain Controllers.'], resolution: ['Завжди підтверджуйте `dig @<new_ddi> _ldap._tcp.dc._msdcs.corp.example SRV` до переключення першого користувацького VLAN.'] },
        { symptom: 'Через 20 хв після зміни `ip helper-address` у кампусі посипалися попередження `Duplicate IP detected`', causes: ['Забули імпортувати активні MAC-до-IP оренди зі старого DHCP перед активацією скоупа на новому DDI.'], resolution: ['Перенесіть активні оренди зі старого сервера безпосередньо у вікні переключення (ICMP conflict detection пропускає хости з увімкненим локальним фаєрволом!).'] }
      ],
      interviewQA: [
        { q: 'Чому перед міграцією DHCP зі старого сервера на Infoblox чи BlueCat потрібно **і знизити lease time до 2 годин, і імпортувати активні оренди**?', a: 'Короткий lease гарантує швидке оновлення клієнтів на новому сервері чи безпечний відкат, а імпорт таблиці активних оренд виключає повторну видачу зайнятих IP (які пінг-перевірка не бачить через фаєрвол ОС).', difficulty: 'Principal' },
        { q: 'Чому делегування підзони **`_msdcs.<corp>`** на Domain Controllers поруч із корпоративним DDI є золотим стандартом?', a: 'AD зберігає безшовну Kerberos `GSS-TSIG` реєстрацію SRV-записів контролерів, тоді як DDI дає Anycast-надійність, RPZ, хмарний форвардинг та IPAM без перевантаження DC.', difficulty: 'Principal' },
        { q: 'Як довести відсутність розбіжностей DNS перед переключенням Option 006 кампусу на новий DDI-кластер?', a: 'Автоматичним порівнянням `dig` (`SOA`, `NS`, `MX`, `A`, `PTR`, `_msdcs SRV`, Azure/AWS Private Link) проти старого й нового DDI VIP до початку вікна переключення.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Лабораторна: Автоматизований `dig`-аудит перед міграцією та безпечний план зрізу DHCP',
        objectives: ['Написати скрипт звірки ключових записів між старим і новим DDI.', 'Упорядкувати етапи зниження TTL, імпорту оренд і хвильового переходу.'],
        steps: ['Зберіть bash/dig-перевірку `_msdcs` SRV, PTR і Private Link резолвінгу.', 'Сформуйте 7-денний план підготовки, переключення й критеріїв відкату.']
      }
    },
    {
      title: 'Porównanie korporacyjnych DDI oraz migracja: Infoblox NIOS vs BlueCat Integrity vs AD DNS',
      designBrief: 'Rzetelnie porównuj NIOS Grid, BlueCat BAM/BDDS i Microsoft AD DNS bez fałszywych odpowiedników oraz realizuj bezprzerwowe migracje z delegacją _msdcs i importem aktywnych dzierżaw DHCP.',
      overview: 'Duże firmy łączą **Infoblox NIOS**, **BlueCat Integrity (`BAM/BDDS`)** i **Active Directory DNS**. Złoty standard zostawia DC autorytatywnymi wyłącznie dla podstref **`_msdcs.<las>`** (`GSS-TSIG`), oddając strefę główną, BGP Anycast i IPAM dedykowanemu DDI. Przed cięciem obniż TTL do `60s–300s`, skróć DHCP lease do `2h` i **zaimportuj aktywne dzierżawy MAC-do-IP**!',
      keyConcepts: [
        { term: 'Model spójności: NIOS Grid DB vs BlueCat BAM->Deploy vs AD Multimaster', detail: 'NIOS synchronizuje bazę Grid w czasie rzeczywistym; BlueCat rozdziela PostgreSQL BAM od wdrożeń BDDS; AD DNS wspiera Kerberos SRV bez natywnego BGP Anycast.' },
        { term: 'Granica delegacji Active Directory **`_msdcs`**', detail: 'Przejmując strefę firmową do DDI, zawsze zostawiaj delegację `_msdcs.<las>` w dół na Domain Controllery, by nie zerwać logowania i replikacji AD.' },
        { term: 'Import aktywnych dzierżaw DHCP przed podmianą `ip helper-address`', detail: 'Uruchomienie nowego serwera bez zaimportowanej tabeli dzierżaw błyskawicznie przydziela zajęte IP nowym komputerom (**burza duplikatów IP/ARP!**).' },
        { term: 'Wcześniejsze obniżenie `TTL` (`60s–300s`) i `Lease Time` (`2h–4h`)', detail: 'Przygotowuje pamięć podręczną klientów do szybkiego przełączenia lub natychmiastowego cofnięcia zmiany.' }
      ],
      architectureDetails: [
        'Dlaczego umieszczanie stref sieciowych i DMZ w AD DNS jest antywzorcem (brak natywnego BGP Anycast, RPZ, REST v2 i większa powierzchnia ataku na DC).',
        'Higiena łączenia nakładających się sieci RFC 1918 po przejęciach w osobnych Network Views / Konfiguracjach.',
        'Warunki wstępne i ostrzeżenie o ryzyku: przed zmianą klienckich DNS VIP wykonaj automatyczny `diff <(dig @stary ...) <(dig @nowy ...)` dla `_msdcs` SRV, `PTR` i przekierowań chmurowych (`169.254.169.253` / Azure `168.63.129.16`).',
        'Deterministyczny rollback: utrzymuj stary DDI w trybie cienia przez 7 dni i migruj kampusy falami przez `ip helper-address` na SVI przy 2-godzinnych dzierżawach.'
      ],
      cliTitles: [
        'Automatyczne porównanie rekordów DNS i AD `_msdcs` SRV między starym a nowym DDI (`diff` + `dig`)',
        'Falowe przełączenie `ip helper-address` na VLAN-ach kampusowych Cisco IOS-XE'
      ],
      expected: 'Simulated evidence: `diff <(dig @old ...) <(dig @new ...)` potwierdza 100% zgodności `SOA`, `_msdcs SRV`, `A`, `PTR` oraz forwarderów chmurowych, a przełączenie falami przechodzi bez kolizji IP.',
      comparisonTable: {
        title: 'Rzetelne porównanie platform DDI',
        headers: ['Kryterium', 'Infoblox NIOS Grid', 'BlueCat Integrity (`BAM`+`BDDS`)', 'Microsoft AD DNS/DHCP'],
        rows: [
          ['**Synchronizacja bazy**', 'Grid Master + ciągła replikacja Grid DB', 'Centralny **`BAM`** PostgreSQL + jawny **`Deploy`** na **`BDDS`**', 'Replikacja AD multi-master (`NTDS.dit`)'],
          ['**BGP Anycast**', '**Natywny RHI** (FRR/Quagga) wbudowany', '**Natywny BGP/OSPF Anycast** na BDDS', 'Wymaga zewnętrznego L4 LB lub obejść'],
          ['**API / Automatyzacja**', '**WAPI** (`_paging`, REST, Terraform)', '**RESTful v2 API** (`v9.5+`, OpenAPI, Bearer)', 'PowerShell `DnsServer`/`DhcpServer`'],
          ['**Najlepsze dopasowanie**', 'Anycast HA + Threat Insight + bogaty ekosystem NetOps', 'Ścisła separacja bazy i danych + czyste REST v2 + multi-VRF IPAM', 'Wyłącznie wewnętrzne strefy AD **`_msdcs`** / `GSS-TSIG`']
        ]
      },
      troubleshooting: [
        { symptom: 'Stacje Windows nie mogą zalogować się do domeny lub czekają 3 minuty zaraz po przełączeniu DNS VIP na DDI', causes: ['Docelowe DDI nie posiadało delegacji ani conditional forwardera **`_msdcs.<firma>`** na Domain Controllery.'], resolution: ['Zweryfikuj `dig @<nowe_ddi> _ldap._tcp.dc._msdcs.corp.example SRV` przed przełączeniem pierwszego produkcyjnego VLAN-u.'] },
        { symptom: '20 minut po podmianie `ip helper-address` w kampusie sypią się alerty `Duplicate IP detected`', causes: ['Pominięto eksport i import aktywnych dzierżaw MAC-do-IP ze starego DHCP przed włączeniem puli na nowym serwerze.'], resolution: ['Zaimportuj aktualną tabelę dzierżaw tuż przy przełączeniu (wykrywanie konfliktów przez ICMP pomija hosty z włączoną zaporą lokalną!).'] }
      ],
      interviewQA: [
        { q: 'Dlaczego przed migracją DHCP na Infoblox lub BlueCat należy **zarówno skrócić czas dzierżawy do 2h, jak i zaimportować aktywne dzierżawy**?', a: 'Krótki lease przyspiesza przejście klientów i ewentualny rollback, natomiast import aktywnych dzierżaw zapobiega wydawaniu zajętych już IP (ponieważ sondowanie ICMP zawodzi na hostach z zaporą).', difficulty: 'Principal' },
        { q: 'Dlaczego pozostawienie strefy **`_msdcs.<firma>`** na Domain Controllerach obok firmowego DDI jest standardem branżowym?', a: 'AD zachowuje natywną dynamiczną rejestrację SRV przez `GSS-TSIG`, podczas gdy DDI zapewnia Anycast, RPZ, forwardery chmurowe oraz IPAM bez obciążania DC.', difficulty: 'Principal' },
        { q: 'Jak udowodnić pełną zgodność DNS przed przestawieniem Option 006 w kampusie na nowy klaster DDI?', a: 'Uruchamiając zautomatyzowany porównywacz `dig` (`SOA`, `NS`, `MX`, `A`, `PTR`, `_msdcs SRV`, Azure/AWS Private Link) między starym i nowym VIP-em DDI jeszcze przed oknem migracji.', difficulty: 'Senior' }
      ],
      labExercise: {
        title: 'Lab: Skrypt porównawczy `dig` przed migracją i bezpieczna procedura cięcia DHCP',
        objectives: ['Zautomatyzować weryfikację krytycznych stref między starym a nowym DDI.', 'Ułożyć harmonogram obniżania TTL, importu dzierżaw i falowego przełączenia.'],
        steps: ['Napisz zestaw testów `dig` obejmujący `_msdcs` SRV, PTR i Private Link.', 'Zdefiniuj 7-dniowy plan migracji z warunkami natychmiastowego rollbacku.']
      }
    }
  );
})();
