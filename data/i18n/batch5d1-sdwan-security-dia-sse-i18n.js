// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory 2 (Security, DIA, ZBFW, UTD & SIG/SSE/SASE) Localization (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, backticked identifiers, protocol names, RFCs, IP addresses & acronyms in English.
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
    'sdwan-security-dia-sse',
    {
      name: 'Безпека SD-WAN, DIA, ZBFW, UTD та архітектура SIG/SSE/SASE',
      summary:
        'Прямий доступ до інтернету (DIA), моделі виходу, Zone-Based Firewall (ZBFW), UTD Snort IPS/URLF/AMP, ризики розшифрування TLS, тунелі SIG/SSE, конвергенція SASE, сегментація OT за моделлю Purdue, попарні ключі IPsec, захист площини керування, CoPP/uRPF/DDoS та діагностика відкидання пакетів.'
    },
    {
      name: 'Bezpieczeństwo SD-WAN, DIA, ZBFW, UTD oraz architektura SIG/SSE/SASE',
      summary:
        'Bezpośredni dostęp do internetu (DIA), modele wyjścia, Zone-Based Firewall (ZBFW), UTD Snort IPS/URLF/AMP, ryzyka deszyfrowania TLS, tunele SIG/SSE, konwergencja SASE, segmentacja OT według modelu Purdue, klucze IPsec dla par, utwardzanie płaszczyzny sterowania, CoPP/uRPF/DDoS i diagnostyka odrzuceń pakietów.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-sec-dia-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-dia-architecture',
    {
      title: 'Прямий доступ до інтернету (DIA) — NAT Overload, роздільне тунелювання й особливості DNS',
      designBrief:
        'Спроєктуйте прямий доступ до інтернету (DIA) на Catalyst SD-WAN cEdge, охопивши NAT Overload (PAT) у VPN 0, порівняння вибіркового роздільного тунелювання через політику даних із маршрутом NAT `0.0.0.0/0` у сервісній VPN та географічно оптимальне розпізнавання імен DNS.',
      overview:
        'Зворотна маршрутизація трафіку Microsoft 365, Zoom і YouTube із 200 глобальних філій до центрального ЦОД марно витрачає дорогу смугу MPLS і додає 80–200 мс затримки. **Прямий доступ до інтернету (DIA)** виводить інтернет-потоки безпосередньо через транспортний інтерфейс **VPN 0** філії за допомогою **NAT Overload (PAT)**, але потребує продуманого роздільного тунелювання, симетрії зворотного маршруту, **локального DNS** та вбудованих засобів безпеки.',
      keyConcepts: [
        {
          term: 'Маршрут NAT (`0.0.0.0/0` -> `nat`) проти DIA через централізовану політику даних',
          detail:
            '**Маршрут NAT у сервісній VPN** (`ip route 0.0.0.0 0.0.0.0 nat`) спрямовує *весь* некорпоративний інтернет-трафік через локальний DIA (повний локальний вихід, поширений для Guest/IoT або SIG). **Централізована політика даних (`nat use-vpn 0`)** забезпечує **вибіркове роздільне тунелювання** — виводить локально лише довірені SaaS/веб-застосунки (M365, Webex), а решту повертає до ЦОД або концентратора.'
        },
        {
          term: 'Чому локальний DNS покращує або ламає затримку SaaS',
          detail:
            'Мережі CDN (Microsoft, Akamai, Cloudflare) повертають **найближчу IP-адресу сервера на основі вихідної IP-адреси DNS-резолвера**! Якщо філія у Варшаві розпізнає `outlook.office365.com` через DNS-сервер у ЦОД Чикаго, DNS видасть американський сервер — повністю знищивши перевагу затримки від локального DIA у Варшаві. Використовуйте **split DNS** або **локальний Umbrella/ISP DNS** для доменів DIA.'
        },
        {
          term: 'Виділення блоків портів NAT і паралельні сеанси',
          detail:
            'Одна публічна IPv4-адреса надає **~64 000 ефемерних портів**, спільних для TCP/UDP. Високе одночасне навантаження SaaS і браузерів (наприклад, 500+ користувачів за однією IP-адресою філії у Teams/M365) може наблизити вичерпання PAT, якщо не налаштовано тайм-аути NAT або невеликий пул публічних IP-адрес.'
        }
      ],
      architectureDetails: [
        {
          title: 'Резервний перехід на центральний ЦОД при відмові DIA',
          detail:
            'Налаштуйте **`fallback`** у централізованій політиці даних DIA (`nat use-vpn 0` із `fallback`) або резервний маршрут за замовчуванням із вищою AD, отриманий через OMP від концентратора ЦОД. Коли канал DIA у філії падає, SaaS-трафік автоматично повертається через MPLS до центрального концентратора замість потрапляння в «чорну діру»!'
        },
        {
          title: 'Захист приватних префіксів RFC 1918 від витоку в NAT',
          detail:
            'Завжди гарантуйте, що корпоративні префікси RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) збігаються з **більш специфічними маршрутами OMP** (або стоять вище за послідовність DIA у політиці даних), щоб внутрішній трафік **ніколи** не потрапляв на публічний NAT у VPN 0 при тимчасовій втраті префікса від концентратора.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не відкривайте корпоративну сервісну VPN напряму в інтернет через DIA **без** Zone-Based Firewall (`ZBFW`), тунелювання SIG/SSE або інспекції UTD. Саме перевантаження `nat` overload **не** є повноцінною корпоративною межею захисту від вихідних C2, завантаження шкідливого ПЗ чи DNS-тунелювання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо вибірковий DIA спричиняє помилки автентифікації SaaS (наприклад, корпоративні портали зі списком дозволених IP очікують вихідну IP ЦОД!), швидко виключіть цільовий префікс/домен у вищій послідовності централізованої політики — повернувши його через IP концентратора ЦОД без втручання у фізичний NAT на VPN 0.'
        }
      ],
      cliTitles: [
        'Інтерфейс NAT DIA у VPN 0 на cEdge та резервний маршрут сервісної VPN (Simulated evidence)',
        'Перевірка трансляцій NAT DIA, відкидань та роздільного тунелювання (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip nat statistics` показує активні динамічні трансляції overload на `GigabitEthernet0/0/0`, `show ip route vrf 10 0.0.0.0` вказує на `global`/NAT, а трафік SaaS виходить локально з автоматичним поверненням до ЦОД у разі падіння DIA.',
      troubleshooting: [
        {
          symptom: 'Локальний DIA для M365 увімкнено, але користувачі все одно потрапляють на віддалені сервери Microsoft у США з RTT 180 мс',
          causes: [
            'Кінцеві пристрої філії надсилають DNS-запити через MPLS на центральний DNS-сервер у ЦОД, який отримує географічно віддалені відповіді CDN.',
            'IP-адресу DNS-резолвера не локалізовано через split DNS або переадресацію на Umbrella/ISP.'
          ],
          resolution: [
            'Налаштуйте **split DNS**, пересилаючи запити публічних доменів SaaS на локальні резолвери ISP/Umbrella, залишаючи внутрішні домени AD (`*.corp.local`) на корпоративному DNS ЦОД.',
            'Перевірте геолокацію отриманої IP-адреси з робочої станції філії командою `nslookup outlook.office365.com`.'
          ]
        },
        {
          symptom: 'Партнерський SaaS-портал блокує користувачів філії з помилкою "403 Forbidden / Unauthorized IP" після увімкнення DIA',
          causes: [
            'Партнерський портал перевіряє список дозволених IP, що містить лише **центральну IP-адресу NAT ЦОД**, і відхиляє локальну публічну IP провайдера філії.',
            'Правило вибіркового DIA охопило ширший трафік HTTPS/веб, ніж планувалося.'
          ],
          resolution: [
            'Додайте правило з вищим пріоритетом у централізованій політиці даних, спрямувавши IP/домен партнера через **концентратор ЦОД** (без `nat use-vpn 0`).',
            'Перевірте всі корпоративні застосунки зі списками дозволених IP перед міграцією філій на повний DIA.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування вибіркового роздільного тунелювання DIA з безпечним резервуванням',
        objectives: [
          'Чітко розділити корпоративні RFC 1918, B2B-застосунки зі списком дозволених IP та локальний DIA для M365',
          'Перевірити локалізацію розпізнавання імен DNS'
        ],
        steps: [
          'Напишіть централізовану політику з 4 послідовностей для обробки: (1) накладання RFC 1918, (2) виходу партнера зі списком дозволених IP через ЦОД, (3) локального DIA для M365/Webex із `fallback`, (4) типового виходу через ЦОД.',
          'Визначте правила split-DNS для розмежування `*.corp.local` (DNS ЦОД) та `*.office.com` (локальний DNS/SSE).',
          'Задокументуйте розрахунок пулу NAT і тайм-аутів для філії на 400 користувачів за однією публічною адресою IPv4.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому локальний DNS має настільки критичне значення під час розгортання Direct Internet Access (DIA)?',
          a: 'B1-B2: Тому що хмарні застосунки спрямовують вас до найближчого ЦОД на основі того, звідки надійшов DNS-запит. Деталі Senior: Глобальні мережі CDN (Microsoft 365, Akamai, Cloudflare) керують клієнтами через GeoDNS. Якщо європейська філія надсилає DNS-запити до корпоративного ЦОД у США, вона отримує американські IP-адреси SaaS — це зводить нанівець виграш від локального DIA і додає трансокеанський RTT.'
        },
        {
          q: 'Порівняйте `ip nat route vrf 10 0.0.0.0 0.0.0.0 global` із централізованою політикою даних `nat use-vpn 0`.',
          a: 'B1-B2: Маршрут NAT виводить локально *весь* інтернет-трафік; політика даних дозволяє вибрати *конкретні застосунки* для локального виходу. Деталі Senior: Маршрути NAT у сервісній VPN ідеальні для Guest/IoT VPN або філій із повним SIG. Централізована політика даних `nat use-vpn 0` дає **вибіркове роздільне тунелювання** (наприклад, M365/Webex напряму, а невідомий веб-трафік — на міжмережеві екрани ЦОД) із динамічним керуванням `fallback`.'
        },
        {
          q: 'Що зламається миттєво, якщо забути перевірити застосунки зі списками дозволених IP перед увімкненням DIA?',
          a: 'B1-B2: Застосунки, які довіряють лише публічній IP-адресі вашого головного офісу, раптово заблокують користувачів філії. Деталі Senior: Застарілі банківські портали, B2B-тенанти SaaS і партнерські API часто обмежують доступ відомими вихідними IP ЦОД. Перехід на DIA переносить вихід на десятки динамічних IP провайдерів, доки ці призначення явно не виключити для повернення через статичні вихідні IP ЦОД або SIG.'
        },
        {
          q: 'Чому самого NAT Overload НЕ достатньо як системи безпеки філії для DIA?',
          a: 'B1-B2: NAT лише приховує внутрішні IP-адреси — він не перевіряє трафік на віруси, шкідливі сайти чи спроби зламу. Деталі Senior: NAT блокує незапитані вхідні з’єднання, але пропускає **будь-який вихідний потік** на порти 80/443/53 без інспекції загроз. Промисловий корпоративний DIA має поєднуватися зі stateful **ZBFW**, **UTD IPS/URLF** або хмарним стеком **SIG/SSE** (Cisco Secure Access / Umbrella / Zscaler).'
        }
      ]
    },
    {
      title: 'Bezpośredni dostęp do internetu (DIA) — NAT Overload, tunelowanie dzielone i uwarunkowania DNS',
      designBrief:
        'Zaprojektuj bezpośredni dostęp do internetu (DIA) na Catalyst SD-WAN cEdge, uwzględniając NAT Overload (PAT) w VPN 0, porównanie selektywnego tunelowania dzielonego przez politykę danych z trasą NAT `0.0.0.0/0` w usługowej VPN i geograficznie optymalne rozwiązywanie nazw DNS.',
      overview:
        'Kierowanie ruchu Microsoft 365, Zoom i YouTube z 200 globalnych oddziałów z powrotem do centralnego centrum danych marnuje drogie pasmo MPLS i dodaje 80–200 ms opóźnienia. **Bezpośredni dostęp do internetu (DIA)** wyprowadza przepływy internetowe prosto przez interfejs transportowy **VPN 0** oddziału z użyciem **NAT Overload (PAT)**, ale wymaga przemyślanego tunelowania dzielonego, symetrii trasy powrotnej, **lokalnego DNS** i wbudowanych mechanizmów bezpieczeństwa.',
      keyConcepts: [
        {
          term: 'Trasa NAT (`0.0.0.0/0` -> `nat`) vs DIA przez scentralizowaną politykę danych',
          detail:
            '**Trasa NAT w usługowej VPN** (`ip route 0.0.0.0 0.0.0.0 nat`) wysyła *cały* niefirmowy ruch internetowy przez lokalny DIA (pełne wyjście lokalne, typowe dla Guest/IoT lub SIG). **Scentralizowana polityka danych (`nat use-vpn 0`)** umożliwia **selektywne tunelowanie dzielone** — kieruje lokalnie tylko zaufane aplikacje SaaS/web (M365, Webex), a resztę cofa do DC lub koncentratora.'
        },
        {
          term: 'Dlaczego lokalny DNS psuje lub poprawia opóźnienia SaaS',
          detail:
            'Sieci CDN (Microsoft, Akamai, Cloudflare) zwracają **najbliższy adres IP serwera na podstawie źródłowego IP resolvera DNS**! Jeśli oddział w Warszawie rozwiązuje `outlook.office365.com` przez serwer DNS w DC w Chicago, DNS zwróci serwer z USA — niszcząc całą korzyść z opóźnień lokalnego DIA w Warszawie. Stosuj **split DNS** lub **lokalny DNS Umbrella/ISP** dla domen DIA.'
        },
        {
          term: 'Przydział bloków portów NAT i współbieżność sesji',
          detail:
            'Pojedynczy publiczny adres IPv4 udostępnia **~64 000 portów efemerycznych** współdzielonych dla TCP/UDP. Duża liczba równoczesnych sesji SaaS i przeglądarek (np. 500+ użytkowników za jednym adresem IP oddziału w Teams/M365) może zbliżyć się do wyczerpania PAT, jeśli nie dostroi się limitów czasu NAT ani małej puli publicznych IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przełączenie zapasowe do centralnego DC w razie awarii DIA',
          detail:
            'Skonfiguruj **`fallback`** w scentralizowanej polityce danych DIA (`nat use-vpn 0` z `fallback`) lub zapasową trasę domyślną o wyższym AD rozgłaszaną przez OMP z koncentratora DC. Gdy łącze DIA w oddziale padnie, ruch SaaS automatycznie zawraca przez MPLS do centralnego koncentratora zamiast wpadać w czarną dziurę!'
        },
        {
          title: 'Ochrona prywatnych prefiksów RFC 1918 przed wyciekiem do NAT',
          detail:
            'Zawsze upewniaj się, że firmowe prefiksy RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) pasują do **bardziej szczegółowych tras OMP** (lub znajdują się wyżej niż sekwencja DIA w polityce danych), aby ruch wewnętrzny **nigdy** nie wyciekł na publiczny NAT w VPN 0 podczas chwilowej utraty prefiksu od koncentratora.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wystawiaj firmowej usługowej VPN bezpośrednio do internetu przez DIA **bez** Zone-Based Firewall (`ZBFW`), tunelowania SIG/SSE ani inspekcji UTD. Samo przeładowanie `nat` overload **nie** stanowi pełnej granicy bezpieczeństwa przed ruchem C2, pobieraniem malware ani tunelowaniem DNS.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli selektywny DIA powoduje błędy uwierzytelniania SaaS (np. portale firmowe z listą dozwolonych IP oczekują adresu wyjściowego DC!), szybko wyklucz docelowy prefiks/domenę w wyższej sekwencji polityki scentralizowanej — wymuszając powrót przez IP koncentratora DC bez dotykania fizycznego NAT w VPN 0.'
        }
      ],
      cliTitles: [
        'Interfejs NAT DIA w VPN 0 na cEdge i zapasowa trasa usługowej VPN (Simulated evidence)',
        'Weryfikacja translacji NAT DIA, odrzuceń i tunelowania dzielonego (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip nat statistics` wykazuje aktywne dynamiczne translacje overload na `GigabitEthernet0/0/0`, `show ip route vrf 10 0.0.0.0` wskazuje na `global`/NAT, a ruch SaaS wychodzi lokalnie z automatycznym powrotem do DC w razie awarii DIA.',
      troubleshooting: [
        {
          symptom: 'Lokalny DIA dla M365 jest włączony, lecz użytkownicy wciąż trafiają na odległe serwery Microsoft w USA z RTT 180 ms',
          causes: [
            'Urządzenia końcowe w oddziale wysyłają zapytania DNS przez MPLS do centralnego serwera DNS w DC, który otrzymuje geograficznie odległe odpowiedzi CDN.',
            'Adres IP resolvera DNS nie został zlokalizowany przez split DNS ani przekierowanie na Umbrella/ISP.'
          ],
          resolution: [
            'Skonfiguruj **split DNS**, kierując publiczne domeny SaaS do lokalnych resolverów ISP/Umbrella, a domeny wewnętrzne AD (`*.corp.local`) pozostawiając na firmowym DNS w DC.',
            'Sprawdź geolokalizację rozwiązanego adresu IP ze stacji roboczej oddziału poleceniem `nslookup outlook.office365.com`.'
          ]
        },
        {
          symptom: 'Partnerski portal SaaS blokuje użytkowników oddziału błędem "403 Forbidden / Unauthorized IP" po włączeniu DIA',
          causes: [
            'Portal partnerski wymusza listę dozwolonych IP zawierającą wyłącznie **centralny adres NAT w DC**, odrzucając lokalny publiczny adres IP operatora oddziału.',
            'Reguła selektywnego DIA objęła szerszy ruch HTTPS/web niż zamierzano.'
          ],
          resolution: [
            'Dodaj sekwencję o wyższym priorytecie w scentralizowanej polityce danych, kierując IP/domenę partnera przez **koncentrator DC** (bez `nat use-vpn 0`).',
            'Przeprowadź audyt wszystkich aplikacji firmowych z listami dozwolonych IP przed migracją oddziałów na pełny DIA.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie selektywnego tunelowania dzielonego DIA z bezpiecznym trybem zapasowym',
        objectives: [
          'Przejrzyście rozdzielić firmowy ruch RFC 1918, aplikacje B2B z listą dozwolonych IP oraz lokalny DIA dla M365',
          'Zweryfikować lokalizację rozwiązywania nazw DNS'
        ],
        steps: [
          'Napisz 4-sekwencyjną politykę scentralizowaną obsługującą: (1) nakładkę RFC 1918, (2) wyjście partnera z białą listą IP przez DC, (3) lokalny DIA dla M365/Webex z `fallback`, (4) domyślne wyjście przez DC.',
          'Określ reguły split-DNS rozdzielające `*.corp.local` (DNS w DC) od `*.office.com` (lokalny DNS/SSE).',
          'Udokumentuj wymiarowanie puli NAT i limitów czasu dla oddziału z 400 użytkownikami za pojedynczym publicznym adresem IPv4.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego lokalny DNS ma tak duże znaczenie podczas wdrażania Direct Internet Access (DIA)?',
          a: 'B1-B2: Ponieważ aplikacje chmurowe kierują użytkownika do najbliższego centrum danych na podstawie miejsca pochodzenia zapytania DNS. Szczegóły Senior: Globalne sieci CDN (Microsoft 365, Akamai, Cloudflare) sterują klientami przez GeoDNS. Jeśli europejski oddział wysyła zapytania DNS do firmowego DC w USA, otrzymuje amerykańskie adresy IP SaaS — co niweczy zysk z lokalnego DIA i dodaje transoceaniczny RTT.'
        },
        {
          q: 'Porównaj `ip nat route vrf 10 0.0.0.0 0.0.0.0 global` ze scentralizowaną polityką danych `nat use-vpn 0`.',
          a: 'B1-B2: Trasa NAT wysyła lokalnie *cały* ruch internetowy; polityka danych pozwala wybrać *konkretne aplikacje* do lokalnego wyjścia. Szczegóły Senior: Trasy NAT w usługowej VPN są idealne dla Guest/IoT VPN lub oddziałów z pełnym SIG. Scentralizowana polityka danych `nat use-vpn 0` zapewnia **selektywne tunelowanie dzielone** (np. M365/Webex bezpośrednio, a nieznany ruch web z powrotem do zapór DC) z dynamicznym sterowaniem `fallback`.'
        },
        {
          q: 'Co przestanie działać natychmiast, jeśli zapomnisz sprawdzić aplikacje z białymi listami IP przed włączeniem DIA?',
          a: 'B1-B2: Aplikacje ufające wyłącznie publicznemu adresowi IP centrali nagle zablokują użytkowników z oddziału. Szczegóły Senior: Starsze portale bankowe, tenanci B2B SaaS i partnerskie API często ograniczają dostęp do znanych adresów wyjściowych DC. Przejście na DIA przenosi wyjście na dziesiątki dynamicznych adresów ISP, dopóki te cele nie zostaną jawnie wyłączone, aby wracały przez statyczne adresy DC lub SIG.'
        },
        {
          q: 'Dlaczego sam NAT Overload NIE jest wystarczającym zabezpieczeniem oddziału dla DIA?',
          a: 'B1-B2: NAT jedynie ukrywa wewnętrzne adresy IP — nie skanuje ruchu pod kątem wirusów, złośliwych stron ani włamań. Szczegóły Senior: NAT blokuje niezainicjowane połączenia przychodzące, lecz przepuszcza **każdy przepływ wychodzący** na portach 80/443/53 bez inspekcji zagrożeń. Produkcyjny firmowy DIA musi współdziałać ze stanowym **ZBFW**, **UTD IPS/URLF** lub stosem chmurowym **SIG/SSE** (Cisco Secure Access / Umbrella / Zscaler).'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-sec-central-vs-dia-exit
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-central-vs-dia-exit',
    {
      title: 'Центральний вихід через ЦОД, локальний DIA й регіональний концентратор — баланс безпеки та затримки',
      designBrief:
        'Порівняйте три основні топології виходу SD-WAN в інтернет — обхід через центральний ЦОД, агрегацію в регіональному концентраторі та локальний DIA/SIG філії — за вартістю, затримкою, відповідністю вимогам до статичних вихідних IP і глибиною інспекції безпеки.',
      overview:
        'Вибір того, *де* трафік філії виходить в інтернет, є одним із найважливіших архітектурних рішень у будь-якій програмі SD-WAN. **Центральний вихід через ЦОД** максимізує узгодженість інспекції ціною витрат на MPLS і петльової затримки; **локальний DIA** мінімізує затримку й витрати на WAN, переносячи захист на межу або у хмарний SIG; **регіональний концентратор** дає компроміс для регіонів із високими вимогами безпеки.',
      keyConcepts: [
        {
          term: 'Центральний вихід через ЦОД (класична петля)',
          detail:
            'Усі філії надсилають `0.0.0.0/0` через SD-WAN до одного або двох центральних стеків міжмережевих екранів ЦОД. Плюси: єдина політика безпеки, статична вихідна IP, виділене обладнання для повного розшифрування TLS. Мінуси: величезна витрата смуги WAN, вузьке місце в одній точці, погана затримка SaaS для віддалених філій.'
        },
        {
          term: 'Вихід через регіональний концентратор (рівнева агрегація)',
          detail:
            'Філії підключаються до найближчого **регіонального концентратора / Colocation POP** (наприклад, Франкфурт, Вірджинія, Сінгапур), де розміщені високопродуктивні NGFW та прямий піринг із хмарними провайдерами. Це зменшує петльовий RTT, зберігаючи централізоване обладнання безпеки та статичні регіональні вихідні IP.'
        },
        {
          term: 'Локальний DIA + хмарний SIG/SSE (сучасний цільовий стан)',
          detail:
            'Довірений трафік SaaS виходить прямо з VPN 0 філії, а загальний або ризиковий інтернет-трафік тунелюється до найближчого **хмарного POP SIG/SSE** (Cisco Secure Access, Umbrella, Zscaler). Це забезпечує мінімальну затримку, еластичне хмарне масштабування інспекції TLS і мінімальне навантаження на CPU маршрутизатора філії.'
        }
      ],
      architectureDetails: [
        {
          title: 'Гібридна багаторівнева стратегія виходу',
          detail:
            'Більшість глобальних підприємств поєднують **усі три підходи**: (1) **локальний DIA** для довірених Microsoft 365 / Webex / Zoom / оновлень ОС CDN, (2) **хмарний SIG/SSE** для загального веб-трафіку та інспекції TLS і (3) **центральний ЦОД / регіональний концентратор** суто для регульованих партнерських API зі статичними корпоративними IP або застарілого локального DLP.'
        },
        {
          title: 'Вплив на вартість і оновлення обладнання',
          detail:
            'Центральний вихід через ЦОД змушує витрачати мільйони на оновлення NGFW у ЦОД та магістральних каналів WAN лише заради перевірки YouTube і Windows Updates. Локальний DIA + SIG переводить витрати в передбачувану модель OpEx еластичних хмарних POP і дозволяє використовувати компактніші й дешевші маршрутизатори C8200/C8300 у філіях.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не вимикайте централізовані інтернет-виходи ЦОД різко до завершення перенесення **списків дозволених статичних IP, залежностей від PAC-файлів проксі та журналювання відповідності (SIEM)** на новий регіональний або SIG-вихід. Втрата видимості SOC під час переключення створює серйозні зауваження аудиту.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Використовуйте **хвилі за `site-list`** у централізованих політиках даних для поетапної міграції 5% -> 20% -> 100% філій на DIA/SIG, залишаючи маршрут OMP `0.0.0.0/0` центрального ЦОД активним одночасно як резерв і як миттєву ціль відкату.'
        }
      ],
      cliTitles: [
        'Порівняння ін’єкції маршруту за замовчуванням OMP для гібридного виходу (Simulated evidence)',
        'Структура політики багаторівневого виходу (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes 0.0.0.0/0 detail` показує багаторівневий резерв за `tloc pref` між регіональним концентратором і центральним ЦОД, тоді як `APP_TRUSTED_SAAS` виходить локально через NAT VPN 0, а трафік до партнерів зі списку дозволених IP чисто повертається через ЦОД.',
      comparisonTable: {
        title: 'Порівняння архітектур виходу SD-WAN в інтернет',
        headers: ['Критерій', 'Центральний вихід через ЦОД', 'Вихід через регіональний концентратор', 'Локальний DIA + хмарний SIG/SSE'],
        rows: [
          ['Затримка SaaS для користувача', 'Висока (петльовий RTT)', 'Низько-середня', 'Найнижча (прямий / найближчий POP)'],
          ['Вартість MPLS / магістралі WAN', 'Дуже висока', 'Середня', 'Найнижча'],
          ['Масштаб інспекції TLS', 'Апаратний міжмережевий екран ЦОД', 'Апаратний NGFW у колокації', 'Еластичні хмарні POP'],
          ['Статична вихідна IP', 'Так (1–2 IP ЦОД)', 'Так (регіональні IP)', 'Опційно (виділена IP SIG)'],
          ['Навантаження на CPU маршрутизатора філії', 'Низьке', 'Низьке', 'Низьке (при винесенні в SIG)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувачі з ЄС, переведені на централізований вихід у США, скаржаться на вкрай низьку якість відео Teams/M365',
          causes: [
            'Петльова передача шифрованого медіатрафіку SaaS через трансатлантичний MPLS додає 120–160 мс RTT і подвоює утилізацію WAN.',
            'Для європейських майданчиків не розгорнуто локальний DIA або регіональний концентратор.'
          ],
          resolution: [
            'Впровадьте **локальний DIA** для довіреного медіатрафіку M365/Teams (за принципами підключення Microsoft) або спрямуйте трафік на європейський регіональний концентратор чи POP SIG.',
            'Підтвердіть зниження затримки трасуванням шляхів із філії.'
          ]
        },
        {
          symptom: 'Команда SOC втрачає повні журнали вихідних URL/проксі після перемикання філії з виходу ЦОД на «чистий» локальний DIA',
          causes: [
            'Трафік оминув центральні проксі ЦОД без підключення філії до журналювання UTD або хмарного SIG/SSE.',
            'Не налаштовано передачу логів у SIEM із маршрутизатора cEdge або тенанта SIG.'
          ],
          resolution: [
            'Спрямуйте загальний інтернет-трафік (крім довіреного SaaS) через **SIG/SSE** (або увімкніть UTD/ZBFW у філії) з автоматичним експортом хмарних логів у SIEM.',
            'Призупиніть подальші хвилі впровадження DIA до підтвердження паритету телеметрії.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Запис архітектурного рішення (ADR) — вибір моделі виходу для 3 регіонів',
        objectives: [
          'Спроєктувати гібридну матрицю виходу для філій EMEA, Americas та APAC',
          'Кількісно оцінити економію WAN від локального виведення 60% трафіку SaaS'
        ],
        steps: [
          'Розрахуйте вивільнену смугу MPLS, коли філія на 50 Мбіт/с переносить 30 Мбіт/с трафіку M365/Webex/CDN на локальний DIA.',
          'Зіставте 4 категорії трафіку (M365, загальний веб, B2B-партнер зі статичною IP, внутрішній ERP) з оптимальною моделлю виходу.',
          'Задокументуйте перевірки паритету журналювання SOC, обов’язкові перед затвердженням Хвилі 1.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому глобальні підприємства уникають чистого центрального виходу через ЦОД для Microsoft 365 та Zoom?',
          a: 'B1-B2: Оскільки повернення хмарних дзвінків через єдиний головний офіс робить їх повільними й марно витрачає дорогу смугу WAN. Деталі Senior: Петльова маршрутизація SaaS у реальному часі додає 80–200 мс зайвого RTT, змушує дорого оновлювати обладнання інспекції TLS у ЦОД і споживає двонаправлену ємність MPLS/інтернету лише для доступу до хмарних серверів, розташованих за лічені метри від локального провайдера.'
        },
        {
          q: 'Коли вихід через регіональний концентратор усе ще кращий за чистий локальний DIA?',
          a: 'B1-B2: Коли суворі правила безпеки або партнерські міжмережеві екрани вимагають виходу трафіку з кількох відомих регіональних вузлів із потужними пристроями захисту. Деталі Senior: Високорегульовані фінансові, державні чи промислові мережі, яким потрібен виділений лінійний DLP, кастомні стеки NGFW або суворе регіональне розміщення даних, часто розміщують регіональні концентратори у колокаційних POP біля великих хмарних точок обміну.'
        },
        {
          q: 'Як зберегти статичну вихідну IP-адресу при переході філій на локальний DIA + хмарний SIG/SSE?',
          a: 'B1-B2: Залиште спеціальний партнерський трафік через головний офіс або придбайте виділену статичну IP у хмарному сервісі безпеки. Деталі Senior: Або виключіть префікси партнерів зі списку дозволених IP через централізовану політику даних для проходження через ЦОД/регіональні концентратори, або термінуйте виділені статичні вихідні IP у тенантах Cisco Secure Access / Zscaler / Umbrella SIG.'
        },
        {
          q: 'Яким є найбезпечніший спосіб розгортання нової моделі виходу в інтернет на 500 філіях?',
          a: 'B1-B2: Спочатку переведіть невелику тестову групу майданчиків, зберігаючи старий шлях через головний офіс як резерв. Деталі Senior: Обмежуйте зміни хвилями за `site-list` (5% -> 20% -> 100%) у централізованій політиці, підтримуйте маршрут OMP `0.0.0.0/0` ЦОД із нижчим пріоритетом для миттєвого відкату та перевіряйте паритет логів SIEM/SOC перед закриттям кожної хвилі.'
        }
      ]
    },
    {
      title: 'Centralne wyjście przez DC, lokalny DIA i koncentrator regionalny — kompromisy bezpieczeństwa i opóźnienia',
      designBrief:
        'Porównaj trzy główne topologie wyjścia SD-WAN do internetu — objazd przez centralny DC, agregację w koncentratorze regionalnym i lokalny DIA/SIG oddziału — według kosztu, opóźnienia, zgodności z wymogami stałych wychodzących IP i głębokości inspekcji zabezpieczeń.',
      overview:
        'Wybór miejsca, w którym ruch oddziału trafia do internetu, jest jedną z najważniejszych decyzji architektonicznych w każdym programie SD-WAN. **Centralne wyjście przez DC** maksymalizuje spójność inspekcji kosztem wydatków na MPLS i opóźnienia pętlowego; **lokalny DIA** minimalizuje opóźnienia i koszty WAN, przenosząc bezpieczeństwo na brzeg lub do chmurowego SIG; **wyjście przez koncentrator regionalny** stanowi kompromis dla regionów o wysokich wymaganiach bezpieczeństwa.',
      keyConcepts: [
        {
          term: 'Centralne wyjście przez DC (klasyczny objazd)',
          detail:
            'Wszystkie oddziały wysyłają `0.0.0.0/0` przez SD-WAN do jednego lub dwóch centralnych stosów zapór sieciowych DC. Zalety: jedna polityka zapory, stały wyjściowy IP, dedykowany sprzęt do pełnego deszyfrowania TLS. Wady: ogromne marnotrawstwo pasma WAN, pojedynczy punkt przeciążenia, słabe opóźnienia SaaS dla odległych oddziałów.'
        },
        {
          term: 'Wyjście przez koncentrator regionalny (agregacja warstwowa)',
          detail:
            'Oddziały łączą się z pobliskim **koncentratorem regionalnym / Colocation POP** (np. Frankfurt, Wirginia, Singapur) wyposażonym w wydajne NGFW i bezpośredni peering z dostawcami chmury. Ogranicza to opóźnienie objazdowe przy zachowaniu scentralizowanego sprzętu bezpieczeństwa i stałych regionalnych adresów wyjściowych IP.'
        },
        {
          term: 'Lokalny DIA + chmurowy SIG/SSE (nowoczesny stan docelowy)',
          detail:
            'Zaufany ruch SaaS wychodzi bezpośrednio z VPN 0 oddziału, natomiast ogólny lub ryzykowny ruch internetowy jest tunelowany prosto do pobliskiego **chmurowego POP SIG/SSE** (Cisco Secure Access, Umbrella, Zscaler). Zapewnia najniższe opóźnienia, elastyczną chmurową skalę inspekcji TLS i minimalne obciążenie CPU routera oddziału.'
        }
      ],
      architectureDetails: [
        {
          title: 'Hybrydowa wielowarstwowa strategia wyjścia',
          detail:
            'Większość globalnych przedsiębiorstw łączy **wszystkie trzy modele**: (1) **lokalny DIA** dla zaufanego Microsoft 365 / Webex / Zoom / aktualizacji OS z CDN, (2) **chmurowy SIG/SSE** dla ogólnego ruchu web i inspekcji TLS oraz (3) **centralny DC / koncentrator regionalny** wyłącznie dla regulowanych API partnerów wymagających stałych firmowych IP lub starszego lokalnego DLP.'
        },
        {
          title: 'Wpływ na koszty i odświeżenie sprzętu',
          detail:
            'Centralne wyjście przez DC wymusza wielomilionowe modernizacje zapór NGFW w DC i głównych łączy WAN wyłącznie w celu inspekcji YouTube i Windows Updates. Lokalny DIA + SIG przenosi koszty na elastyczny model OpEx chmurowych POP i pozwala stosować mniejsze, tańsze modele C8200/C8300 w oddziałach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wyłączaj gwałtownie centralnych wyjść internetowych DC przed przeniesieniem **białych list stałych IP, zależności od plików PAC proxy i logowania zgodności (SIEM)** na nowy punkt wyjścia regionalnego lub SIG. Utrata widoczności SOC podczas przełączenia skutkuje poważnymi uwagami audytowymi.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Stosuj **fale oparte na `site-list`** w scentralizowanych politykach danych, migrując 5% -> 20% -> 100% oddziałów do DIA/SIG, utrzymując jednocześnie trasę OMP `0.0.0.0/0` centralnego DC jako aktywny zapas i cel natychmiastowego wycofania.'
        }
      ],
      cliTitles: [
        'Porównanie wstrzykiwania trasy domyślnej OMP dla wyjścia hybrydowego (Simulated evidence)',
        'Struktura polityki wielowarstwowego wyjścia (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp routes 0.0.0.0/0 detail` pokazuje warstwowe przełączanie `tloc pref` między koncentratorem regionalnym a centralnym DC, podczas gdy `APP_TRUSTED_SAAS` wychodzi lokalnie przez NAT w VPN 0, a ruch do partnerów z listy dozwolonych IP wraca czysto do DC.',
      comparisonTable: {
        title: 'Porównanie architektur wyjścia SD-WAN do internetu',
        headers: ['Kryterium', 'Centralne wyjście przez DC', 'Wyjście przez koncentrator regionalny', 'Lokalny DIA + chmurowy SIG/SSE'],
        rows: [
          ['Opóźnienie SaaS użytkownika', 'Wysokie (RTT objazdu)', 'Niskie-średnie', 'Najniższe (bezpośredni / najbliższy POP)'],
          ['Koszt MPLS / dosyłu WAN', 'Bardzo wysoki', 'Średni', 'Najniższy'],
          ['Skala inspekcji TLS', 'Sprzętowy firewall w DC', 'Sprzętowy NGFW w kolokacji', 'Elastyczne chmurowe POP'],
          ['Stały wyjściowy adres IP', 'Tak (1–2 IP DC)', 'Tak (regionalne IP)', 'Opcjonalnie (dedykowany IP SIG)'],
          ['Obciążenie CPU routera oddziału', 'Niskie', 'Niskie', 'Niskie (przy odciążeniu do SIG)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownicy w UE zmigrowani do centralnego wyjścia w USA skarżą się na fatalną jakość wideo Teams/M365',
          causes: [
            'Kierowanie szyfrowanych mediów SaaS przez transatlantycki MPLS dodaje 120–160 ms RTT i podwaja obciążenie WAN.',
            'Nie wdrożono lokalnego DIA ani koncentratora regionalnego dla lokalizacji w UE.'
          ],
          resolution: [
            'Wdróż **lokalny DIA** dla zaufanych mediów M365/Teams (zgodnie z zasadami łączności Microsoft) lub skieruj ruch do europejskiego koncentratora regionalnego albo POP SIG.',
            'Potwierdź poprawę opóźnień za pomocą śledzenia ścieżki z oddziału.'
          ]
        },
        {
          symptom: 'Zespół SOC traci pełne logi wychodzących URL/proxy po przejściu oddziału z wyjścia DC na czysty lokalny DIA',
          causes: [
            'Ruch ominął centralne proxy DC bez podłączenia oddziału do logowania UTD lub chmurowego SIG/SSE.',
            'Nie skonfigurowano przekazywania logów do SIEM z routera cEdge ani tenanta SIG.'
          ],
          resolution: [
            'Skieruj ogólny ruch internetowy (poza zaufanym SaaS) przez **SIG/SSE** (lub włącz lokalne UTD/ZBFW) z automatycznym eksportem logów chmurowych do SIEM.',
            'Wstrzymaj kolejne fale wdrożenia DIA do czasu potwierdzenia pełnej zgodności telemetrii.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zapis decyzji architektonicznej (ADR) — wybór wyjścia dla 3 regionów',
        objectives: [
          'Zaprojektować hybrydową matrycę wyjścia obejmującą oddziały EMEA, Americas i APAC',
          'Oszacować oszczędności WAN wynikające z lokalnego wyprowadzenia 60% ruchu SaaS'
        ],
        steps: [
          'Oblicz odzyskane pasmo MPLS, gdy oddział 50 Mbps wyprowadza 30 Mbps ruchu M365/Webex/CDN przez lokalny DIA.',
          'Przypisz 4 kategorie ruchu (M365, ogólny web, partner B2B ze stałym IP, wewnętrzny ERP) do optymalnego modelu wyjścia.',
          'Udokumentuj kontrole zgodności logowania SOC wymagane przed zatwierdzeniem Fali 1.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego globalne przedsiębiorstwa unikają czystego centralnego wyjścia przez DC dla Microsoft 365 i Zoom?',
          a: 'B1-B2: Ponieważ kierowanie połączeń chmurowych z powrotem do jednej centrali spowalnia je i marnuje drogie pasmo WAN. Szczegóły Senior: Objazdowe kierowanie ruchu SaaS w czasie rzeczywistym dodaje 80–200 ms zbędnego RTT, wymusza kosztowne rozbudowy sprzętu inspekcji TLS w DC i zużywa pasmo MPLS/internetu w obie strony tylko po to, by dotrzeć do serwerów chmurowych stojących tuż obok lokalnego ISP.'
        },
        {
          q: 'Kiedy wyjście przez koncentrator regionalny jest nadal preferowane względem czystego lokalnego DIA?',
          a: 'B1-B2: Gdy surowe wymogi bezpieczeństwa lub zapory partnerów wymagają wychodzenia ruchu z kilku znanych biur regionalnych wyposażonych w duże urządzenia zabezpieczające. Szczegóły Senior: Silnie regulowane sieci finansowe, rządowe lub przemysłowe wymagające dedykowanego liniowego DLP, niestandardowych stosów NGFW lub ścisłej regionalnej rezydencji danych często umieszczają koncentratory regionalne w POP kolokacyjnych blisko głównych węzłów chmurowych.'
        },
        {
          q: 'Jak zachować stały wyjściowy adres IP po przeniesieniu oddziałów na lokalny DIA + chmurowy SIG/SSE?',
          a: 'B1-B2: Kieruj specjalny ruch partnerski nadal przez centralę albo wykup dedykowany stały adres IP w usłudze bezpieczeństwa chmurowego. Szczegóły Senior: Możesz wykluczyć prefiksy partnerów w scentralizowanej polityce danych, aby wracały przez DC/koncentratory regionalne, lub zakończyć dedykowane stałe adresy wyjściowe w tenantach Cisco Secure Access / Zscaler / Umbrella SIG.'
        },
        {
          q: 'Jaki jest najbezpieczniejszy sposób wdrożenia nowego modelu wyjścia do internetu w 500 oddziałach?',
          a: 'B1-B2: Przenieś najpierw małą grupę testową lokalizacji, utrzymując starą ścieżkę przez centralę jako zapasową. Szczegóły Senior: Zakres zmian dziel falami `site-list` (5% -> 20% -> 100%) w scentralizowanej polityce, utrzymuj trasę OMP `0.0.0.0/0` z DC o niższej preferencji dla natychmiastowego wycofania i weryfikuj spójność logów SIEM/SOC przed zamknięciem każdej fali.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-sec-zbfw-vpn-zones
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-zbfw-vpn-zones',
    {
      title: 'Зональний міжмережевий екран (ZBFW) на cEdge — проєктування інспекції всередині VPN, між VPN та для DIA',
      designBrief:
        'Спроєктуйте на Catalyst SD-WAN cEdge політики IOS-XE Zone-Based Firewall (ZBFW) із відстеженням стану для захисту виходу DIA, ізоляції між VPN і потоків між парами зон без порушення зворотних сеансів чи трафіку площини керування.',
      overview:
        'Щоразу, коли cEdge вмикає **DIA** або маршрутизує трафік між **різними сервісними VPN** (Corp, Guest, IoT, OT), **Zone-Based Firewall (ZBFW)** в IOS-XE забезпечує інспекцію L3/L4 із відстеженням стану безпосередньо в площині пересилання QFP. Розуміння **напрямків `zone-pair`**, **неявної заборони (`implicit deny`)** і **зони `self`** запобігає випадковому блокуванню філій та прихованим збоям площини керування.',
      keyConcepts: [
        {
          term: 'Належність до зони та правило неявної заборони',
          detail:
            'У ZBFW **кожна сервісна VPN зіставляється із зоною безпеки** (наприклад, `VPN 10 -> ZONE_CORP`, `VPN 20 -> ZONE_GUEST`, `VPN 0 -> ZONE_WAN_DIA`). За замовчуванням **дві різні зони взагалі не можуть передавати трафік**, доки не існує явної пари **`zone-pair`** із політикою `inspect` або `pass`. Інтерфейси *всередині однієї зони* взаємодіють вільно, якщо це явно не обмежено.'
        },
        {
          term: 'Stateful `inspect` проти stateless `pass`',
          detail:
            '**`inspect`** створює динамічні записи сеансів із відстеженням стану, тому зворотні пакети (наприклад, TCP `SYN-ACK` з інтернету) автоматично допускаються назад у філію без написання зворотних ACL. **`pass`** діє в один бік без стану — для зворотного трафіку потрібна відповідна зворотна політика.'
        },
        {
          term: 'Особлива поведінка зони `self`',
          detail:
            'Трафік, що завершується **на самому маршрутизаторі** (SSH, SNMP, BFD, OMP, з’єднання керування DTLS/TLS, BGP), входить/виходить із **зони `self`** маршрутизатора — він **звільнений** від звичайних пар зон `source -> destination`, якщо політика явно не націлена на `self`. Ніколи не блокуйте `self` випадково!'
        }
      ],
      architectureDetails: [
        {
          title: 'Модель захисту DIA (`ZONE_CORP -> ZONE_WAN`)',
          detail:
            'Створіть однонаправлену пару зон `ZONE_CORP -> ZONE_WAN` із дією **`inspect`** для затверджених протоколів (TCP/UDP/ICMP/DNS/HTTPS). **НЕ** створюйте пару `ZONE_WAN -> ZONE_CORP` із `inspect`/`pass`, якщо не публікуєте явний сервер DMZ зі статичним NAT — це гарантує чисте відкидання всіх незапитаних вхідних сканувань з інтернету.'
        },
        {
          title: 'Сувора ізоляція між VPN (`CORP` проти `GUEST` проти `OT`)',
          detail:
            'Призначте кожному VRF/VPN власну окрему зону. `ZONE_GUEST` отримує **лише** `ZONE_GUEST -> ZONE_WAN` (інтернет DIA) і **нуль** пар зон до `ZONE_CORP` чи `ZONE_OT`. Це гарантує, що гостьовий Wi-Fi не зможе переміститися горизонтально в корпоративну чи виробничу мережу навіть за наявності витоку маршрутів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Прив’язка політики ZBFW до **активної VPN/інтерфейсу** миттєво відкидає будь-який наявний потік без явної пари зон — а асиметрична маршрутизація між двома маршрутизаторами ZBFW відкидає зворотні пакети TCP `ACK`, бо приймальний маршрутизатор не має таблиці станів сеансу! Перевірте всі потоки (NetFlow/cflowd) перед активацією `ZBFW` у продуктиві.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спочатку розгортайте ZBFW із **широкими правилами `inspect` із журналюванням** у пілотній філії, переглядайте лічильники влучань/відкидань (`show policy-firewall stats zone-pair`) і звужуйте правила поступово. Якщо критичний застосунок перестав працювати, відкріплення локалізованої Security Policy від шаблону пристрою миттєво повертає маршрутизацію без фаєрволу.'
        }
      ],
      cliTitles: [
        'Конфігурація zone-pair ZBFW та stateful inspect на cEdge (Simulated evidence)',
        'Перевірка сеансів ZBFW, відкидань та влучань zone-pair (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show policy-firewall stats zone-pair` збільшує лічильники пакетів `inspect` на `ZP_CORP_TO_WAN`, `show policy-firewall sessions` показує stateful-записи повернення, а незапитані вхідні пакети з інтернету чисто відкидаються без збігу з жодною парою зон.',
      troubleshooting: [
        {
          symptom: 'Вихідний HTTPS із ПК філії в інтернет працює, але зворотний трафік періодично обривається на подвійних маршрутизаторах DIA',
          causes: [
            '**Асиметрична маршрутизація** надсилає TCP `SYN` через Router-A (`ZP_CORP_TO_WAN` створює сеанс на A), тоді як зворотний `SYN-ACK` приходить на Router-B (немає stateful-сеансу -> відкидання).',
            'Відсутня симетрія `nat` / маршруту для кожного вихідного маршрутизатора.'
          ],
          resolution: [
            'Переконайтеся, що **кожен маршрутизатор DIA NAT має власну публічну IP-адресу**, аби зворотний трафік завжди повертався на той самий маршрутизатор, який ініціював потік.',
            'Перевірте `show policy-firewall drop-stats` на наявність лічильників `Invalid TCP state / no session`.'
          ]
        },
        {
          symptom: 'Після увімкнення ZBFW корпоративні користувачі у VPN 10 мають доступ до інтернету, але раптово втрачають доступ до серверів ЦОД у VPN 10',
          causes: [
            'Пари зон інтерфейсу VPN 10 і тунельного/оверлейного VPN 0 були неузгоджені, через що оверлейні потоки оцінювалися як `ZONE_CORP -> ZONE_WAN` без відповідних дозволених протоколів або внутрішньозонних правил.',
            'Надмірно вузький `CM_DIA_PERMIT` виключив протоколи, відмінні від TCP/UDP (наприклад, GRE/IPsec).'
          ],
          resolution: [
            'Перевірте призначення зон за допомогою `show zone security` та підтвердьте розділення **оверлею та DIA** в політиці безпеки SD-WAN Manager.',
            'Проаналізуйте `show policy-firewall drop-stats` та `logging | include FWP2`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування матриці політик ZBFW для 4 зон філії',
        objectives: [
          'Чітко зіставити зони Corp, Guest, OT і WAN DIA',
          'Перевірити відсутність небажаних горизонтальних шляхів через таблицю істинності zone-pair'
        ],
        steps: [
          'Накресліть матрицю 4×4 (`CORP`, `GUEST`, `OT`, `WAN_DIA`), позначивши кожну комірку як `ALLOW (inspect)`, `DENY` або `N/A (intra-zone)`.',
          'Напишіть class-map і блоки `service-policy` IOS-XE ZBFW для `CORP -> WAN_DIA` та `GUEST -> WAN_DIA`.',
          'Перелічіть точні 3 команди `show policy-firewall`, які застосовуються для перевірки після переключення.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому полягає принципова різниця між `inspect` і `pass` у IOS-XE ZBFW?',
          a: 'B1-B2: `inspect` запам’ятовує з’єднання, тому пакети-відповіді повертаються автоматично; `pass` працює лише в один бік. Деталі Senior: `inspect` створює динамічний запис стану сеансу в таблиці фаєрволу QFP (відстежуючи прапорці TCP/seq/тайм-аути) та автоматично пропускає відповідні зворотні потоки. `pass` виконує одностороннє пересилання без стану і вимагає явної дзеркальної зворотної пари зон.'
        },
        {
          q: 'Навіщо існує зона `self` у ZBFW і чому небезпечно змінювати її необережно?',
          a: 'B1-B2: Вона представляє трафік, спрямований безпосередньо до самого маршрутизатора, наприклад керування та сеанси маршрутизації. Деталі Senior: Протоколи площини керування (DTLS/TLS до vSmart/vManage/vBond, BFD, OMP, BGP, SSH, SNMP) завершуються в зоні `self`. Додавання обмежувальних правил скидання на `self` без дозволу портів керування миттєво ізолює маршрутизатор від керування Catalyst SD-WAN.'
        },
        {
          q: 'Чому асиметрична маршрутизація ламає ZBFW, навіть якщо обидва маршрутизатори мають ідентичні політики фаєрволу?',
          a: 'B1-B2: Тому що другий маршрутизатор не бачив початкового вихідного пакета, вважає відповідь атакою і відкидає її. Деталі Senior: Стан сеансу ZBFW є локальним для кожного cEdge, якщо його явно не синхронізовано (що нетипово для автономних граничних маршрутизаторів філій). Якщо TCP `SYN` виходить через Router-A, а `SYN-ACK` повертається через Router-B, Router-B відкине потік як недійсний позастановий TCP-пакет.'
        },
        {
          q: 'Як призначення окремої зони ZBFW кожній сервісній VPN захищає від випадкових витоків маршрутів?',
          a: 'B1-B2: Навіть якщо помилка маршрутизації з’єднає гостьову та корпоративну мережі, міжмережевий екран усе одно заблокує їх за замовчуванням. Деталі Senior: ZBFW застосовує **заборону за замовчуванням між різними зонами**. Ізоляція Guest (`VPN 20`), IoT (`VPN 30`), OT (`VPN 40`) і Corp (`VPN 10`) в окремих зонах забезпечує ешелонований захист — жоден між-VPN пакет не пройде без явної перевіреної пари зон.'
        }
      ]
    },
    {
      title: 'Zapora strefowa (ZBFW) na cEdge — projektowanie inspekcji wewnątrz VPN, między VPN i dla DIA',
      designBrief:
        'Zaprojektuj na Catalyst SD-WAN cEdge stanowe polityki IOS-XE Zone-Based Firewall (ZBFW) chroniące wyjście DIA, izolację między VPN i przepływy między parami stref bez zakłócania sesji powrotnych ani ruchu płaszczyzny sterowania.',
      overview:
        'Ilekroć cEdge włącza **DIA** lub trasuje ruch między **odrębnymi usługowymi VPN** (Corp, Guest, IoT, OT), zapora **Zone-Based Firewall (ZBFW)** w IOS-XE wymusza stanową inspekcję L3/L4 bezpośrednio w płaszczyźnie przekazywania QFP. Zrozumienie **kierunkowości `zone-pair`**, **domyślnego odrzucania (`implicit deny`)** oraz **strefy `self`** zapobiega przypadkowym odcięciom oddziałów i cichym awariom płaszczyzny sterowania.',
      keyConcepts: [
        {
          term: 'Przynależność do strefy i reguła domyślnej blokady',
          detail:
            'W ZBFW **każda usługowa VPN odpowiada strefie bezpieczeństwa** (np. `VPN 10 -> ZONE_CORP`, `VPN 20 -> ZONE_GUEST`, `VPN 0 -> ZONE_WAN_DIA`). Domyślnie **dwie różne strefy w ogóle nie mogą wymieniać ruchu**, dopóki nie istnieje jawna para **`zone-pair`** z polityką `inspect` lub `pass`. Interfejsy *w tej samej strefie* komunikują się swobodnie, chyba że zostanie to jawnie ograniczone.'
        },
        {
          term: 'Stanowe `inspect` vs bezstanowe `pass`',
          detail:
            '**`inspect`** tworzy dynamiczne wpisy sesji stanowych, dzięki czemu pakiety powrotne (np. TCP `SYN-ACK` z internetu) są automatycznie wpuszczane do oddziału bez pisania odwrotnych ACL. **`pass`** jest jednokierunkowe i bezstanowe — wymaga dopasowanej odwrotnej polityki dla ruchu powrotnego.'
        },
        {
          term: 'Specjalne zachowanie strefy `self`',
          detail:
            'Ruch kończący się **na samym routerze** (SSH, SNMP, BFD, OMP, połączenia sterujące DTLS/TLS, BGP) wchodzi/wychodzi ze **strefy `self`** routera — jest **wyłączony** ze zwykłych par stref `source -> destination`, chyba że polityka jawnie wskazuje `self`. Nigdy nie blokuj `self` przez przypadek!'
        }
      ],
      architectureDetails: [
        {
          title: 'Model ochrony DIA (`ZONE_CORP -> ZONE_WAN`)',
          detail:
            'Utwórz jednokierunkową parę stref `ZONE_CORP -> ZONE_WAN` z akcją **`inspect`** dla zatwierdzonych protokołów (TCP/UDP/ICMP/DNS/HTTPS). **NIE** twórz pary `ZONE_WAN -> ZONE_CORP` z `inspect`/`pass`, chyba że publikujesz jawny serwer DMZ ze statycznym NAT — gwarantuje to czyste odrzucanie wszystkich niezainicjowanych skanów z internetu.'
        },
        {
          title: 'Ścisła izolacja między VPN (`CORP` vs `GUEST` vs `OT`)',
          detail:
            'Przypisz każdemu VRF/VPN własną odrębną strefę. `ZONE_GUEST` otrzymuje **wyłącznie** `ZONE_GUEST -> ZONE_WAN` (internet DIA) i **zero** par stref do `ZONE_CORP` lub `ZONE_OT`. Gwarantuje to, że Wi-Fi dla gości nie przejdzie bocznie do sieci firmowej ani produkcyjnej nawet w razie wycieku tras.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Podpięcie polityki ZBFW do **aktywnej VPN/interfejsu** natychmiast odrzuca każdy istniejący przepływ bez jawnej pary stref — a routing asymetryczny między dwoma routerami ZBFW odrzuca powracające pakiety TCP `ACK`, bo router odbierający nie ma tabeli sesji stanowej! Przed włączeniem `ZBFW` na produkcji przeaudytuj wszystkie przepływy (NetFlow/cflowd).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdrażaj ZBFW najpierw z **szerokimi regułami `inspect` z logowaniem** w oddziale pilotażowym, przeglądaj liczniki trafień/odrzuceń (`show policy-firewall stats zone-pair`) i zawężaj reguły stopniowo. Jeśli kluczowa aplikacja przestanie działać, odpięcie lokalnej polityki bezpieczeństwa z szablonu urządzenia natychmiast przywraca routing bez zapory.'
        }
      ],
      cliTitles: [
        'Konfiguracja zone-pair ZBFW i stanowego inspect na cEdge (Simulated evidence)',
        'Weryfikacja sesji ZBFW, odrzuceń i trafień zone-pair (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show policy-firewall stats zone-pair` zwiększa liczniki pakietów `inspect` na `ZP_CORP_TO_WAN`, `show policy-firewall sessions` wyświetla stanowe wpisy powrotne, a niezainicjowane pakiety przychodzące z internetu są czysto odrzucane przy braku dopasowania do par stref.',
      troubleshooting: [
        {
          symptom: 'Wychodzący HTTPS z komputerów w oddziale do internetu działa, ale ruch powrotny przerywa się okresowo przy dwóch routerach DIA',
          causes: [
            '**Routing asymetryczny** wysyła TCP `SYN` przez Router-A (`ZP_CORP_TO_WAN` tworzy sesję na A), a powracający `SYN-ACK` wchodzi przez Router-B (brak sesji stanowej -> odrzucenie).',
            'Brak symetrii `nat` / trasy na każdy router wyjściowy.'
          ],
          resolution: [
            'Upewnij się, że **każdy router DIA NAT ma własny publiczny adres IP**, dzięki czemu ruch powrotny zawsze wraca na ten sam router, który zainicjował przepływ.',
            'Sprawdź `show policy-firewall drop-stats` pod kątem liczników `Invalid TCP state / no session`.'
          ]
        },
        {
          symptom: 'Po włączeniu ZBFW użytkownicy firmowi w VPN 10 mają internet, ale nagle tracą dostęp do serwerów DC w VPN 10',
          causes: [
            'Pary stref interfejsu VPN 10 i tunelowego/nakładkowego VPN 0 zostały źle dopasowane, przez co przepływy nakładkowe były oceniane jako `ZONE_CORP -> ZONE_WAN` bez dozwolonych protokołów lub reguł wewnątrzstrefowych.',
            'Zbyt wąski `CM_DIA_PERMIT` wykluczył protokoły inne niż TCP/UDP (np. GRE/IPsec).'
          ],
          resolution: [
            'Zweryfikuj przypisania stref przez `show zone security` i potwierdź rozdzielenie **nakładki od DIA** w polityce bezpieczeństwa SD-WAN Manager.',
            'Przeanalizuj `show policy-firewall drop-stats` oraz `logging | include FWP2`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie macierzy polityk ZBFW dla 4 stref oddziału',
        objectives: [
          'Przejrzyście odwzorować strefy Corp, Guest, OT i WAN DIA',
          'Zweryfikować brak niezamierzonych ścieżek bocznych za pomocą tabeli prawdy zone-pair'
        ],
        steps: [
          'Narysuj macierz 4×4 (`CORP`, `GUEST`, `OT`, `WAN_DIA`), oznaczając każdą komórkę jako `ALLOW (inspect)`, `DENY` lub `N/A (intra-zone)`.',
          'Napisz klasy `class-map` i bloki `service-policy` IOS-XE ZBFW dla `CORP -> WAN_DIA` oraz `GUEST -> WAN_DIA`.',
          'Wymień dokładnie 3 polecenia `show policy-firewall` używane do weryfikacji po przełączeniu.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest zasadnicza różnica między `inspect` a `pass` w IOS-XE ZBFW?',
          a: 'B1-B2: `inspect` zapamiętuje połączenie, więc pakiety odpowiedzi wracają automatycznie; `pass` działa tylko w jedną stronę. Szczegóły Senior: `inspect` tworzy dynamiczny stanowy wpis sesji w tabeli zapory QFP (śledząc flagi TCP/seq/limity czasu) i automatycznie przepuszcza pasujące przepływy powrotne. `pass` wykonuje bezstanowe przekazywanie jednokierunkowe i wymaga jawnej lustrzanej odwrotnej pary stref.'
        },
        {
          q: 'Dlaczego istnieje strefa `self` w ZBFW i dlaczego nieostrożna jej zmiana jest ryzykowna?',
          a: 'B1-B2: Reprezentuje ruch kierowany bezpośrednio do samego routera, jak zarządzanie i sesje routingu. Szczegóły Senior: Protokoły płaszczyzny sterowania (DTLS/TLS do vSmart/vManage/vBond, BFD, OMP, BGP, SSH, SNMP) kończą się w strefie `self`. Umieszczenie restrykcyjnych reguł odrzucania na `self` bez zezwolenia na porty sterujące natychmiast odcina router od zarządzania Catalyst SD-WAN.'
        },
        {
          q: 'Dlaczego routing asymetryczny psuje ZBFW, nawet jeśli oba routery mają identyczne polityki zapory?',
          a: 'B1-B2: Ponieważ drugi router nigdy nie widział pierwotnego pakietu wychodzącego, więc uznaje odpowiedź za atak i ją odrzuca. Szczegóły Senior: Stan sesji ZBFW jest lokalny dla każdego cEdge, o ile nie jest jawnie synchronizowany (co jest nietypowe dla samodzielnych routerów brzegowych w oddziałach). Jeśli TCP `SYN` wychodzi przez Router-A, a `SYN-ACK` wraca przez Router-B, Router-B odrzuci przepływ jako nieprawidłowy pakiet TCP spoza sesji.'
        },
        {
          q: 'W jaki sposób przypisanie własnej strefy ZBFW każdej usługowej VPN chroni przed przypadkowymi wyciekami tras?',
          a: 'B1-B2: Nawet jeśli błąd routingu połączy sieci Guest i Corporate, zapora nadal zablokuje je domyślnie. Szczegóły Senior: ZBFW wymusza **domyślną blokadę między różnymi strefami**. Izolacja Guest (`VPN 20`), IoT (`VPN 30`), OT (`VPN 40`) i Corp (`VPN 10`) w odrębnych strefach zapewnia ochronę warstwową — żaden pakiet między VPN nie przejdzie bez jawnej, zaudytowanej pary stref.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-sec-utd-ips-urlf
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-utd-ips-urlf',
    {
      title: 'Unified Threat Defense (UTD) — Snort IPS, фільтрація URL, AMP і навантаження на CPU/RAM cEdge',
      designBrief:
        'Розрахуйте ресурси, розгорніть і підтримуйте контейнеризований Unified Threat Defense (UTD) на Catalyst 8000 cEdge, узгодивши інспекцію Snort IPS/IDS, фільтрацію URL та AMP/Threat Grid із бюджетами DRAM, SSD і пропускної здатності.',
      overview:
        'Щоб захистити DIA безпосередньо *всередині* маршрутизатора філії без купівлі окремого пристрою міжмережевого екрана, Catalyst SD-WAN запускає **Unified Threat Defense (UTD)** у **контейнері IOS-XE IOx** на базі **рушія Snort IPS**, **фільтрації URL (URLF)** та **Advanced Malware Protection (AMP)**. Хоча це зручно для компактних філій, UTD має жорсткі **апаратні вимоги до DRAM/SSD** і суттєво знижує максимальну пропускну здатність маршрутизатора порівняно з чистим пересиланням IPsec.',
      keyConcepts: [
        {
          term: 'Архітектура сервісно-зв’язаного контейнера IOx',
          detail:
            'Відібрані пакети DIA залишають площину даних IOS-XE QFP, проходять внутрішнім **сервісним ланцюгом VirtualPortGroup / BDI** до **Linux-контейнера UTD Snort**, проходять інспекцію IPS/URLF/AMP і повертаються в QFP для виходу через WAN NAT. Поведінка під час перезапуску контейнера визначається режимом `fail-open` або `fail-close`.'
        },
        {
          term: 'Мінімальні апаратні вимоги (DRAM / сховище)',
          detail:
            'UTD **не може** безпечно працювати на малих філіях із 4 ГБ ОЗП та повними наборами сигнатур. Типові промислові вимоги — **>= 8 ГБ DRAM** (16 ГБ+ рекомендовано для активного TLS/IPS + AppQoE) і **сховище bootflash/SSD** для баз сигнатур Snort і журналів. Завжди перевіряйте точну матрицю SKU C8200/C8300 для UTD!'
        },
        {
          term: 'Профілі сигнатур Snort (Connectivity / Balanced / Security)',
          detail:
            '**`connectivity`** активує менше високоточних правил для максимальної пропускної здатності; **`balanced`** підходить для більшості корпоративних DIA; **`security`** вмикає глибоку інспекцію ціною вищого CPU/затримки. Завжди запускайте нові філії в режимі **IDS (`detection`)** перед перемиканням у **IPS (`protection`/скидання)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Компроміс між локальним UTD та хмарним SIG/SSE',
          detail:
            'Малі та середні майданчики (<250–500 Мбіт/с DIA) із достатнім обсягом DRAM на C8300 можуть стабільно запускати **локальний UTD** для простоти в одному пристрої. Високошвидкісні філії (>1 Гбіт/с DIA) або складні вимоги **розшифрування TLS + CASB + DLP** слід переводити на **хмарний SIG/SSE**, щоб не перевантажувати CPU маршрутизатора.'
        },
        {
          title: 'Проєктування політики Fail-Open проти Fail-Close',
          detail:
            'Якщо контейнер UTD Snort зазнає збою або оновлює сигнатури, **`fail-open`** зберігає працездатність інтернету у філії без інспекції (пріоритет доступності для роздрібної торгівлі), тоді як **`fail-close`** блокує весь відповідний трафік DIA (пріоритет суворої відповідності для фінансових і регульованих об’єктів).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Одночасне увімкнення **Snort IPS (`protection`) + TLS Proxy + URLF + AMP** на недостатньо потужному маршрутизаторі філії (наприклад, C8200L / 4–8 ГБ DRAM) піднімає завантаження керуючого CPU/пам’яті понад 90%, зупиняє оновлення сигнатур і знижує пропускну здатність DIA на **50–70%**. Завжди тестуйте пілотний маршрутизатор перед масовим розгортанням.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Тримайте оновлення сигнатур поетапно в кільці обслуговування. Якщо хибні спрацювання IPS блокують бізнес-застосунок, тимчасово перемкніть UTD із **`protection` (IPS)** у **`detection` (IDS)** або виключіть конкретний ідентифікатор сигнатури Snort (`SID`) через Security Policy в SD-WAN Manager.'
        }
      ],
      cliTitles: [
        'Перевірка стану контейнера UTD IOx, рушія та пам’яті (Simulated evidence)',
        'Перевірка відкидань загроз UTD, оновлень сигнатур та режиму відмови (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show utd engine standard status` повідомляє `GREEN` з активним пакетом сигнатур Snort, `show app-hosting list` показує контейнер UTD у стані `RUNNING`, а пам’ять площини керування зберігає >30% вільного запасу.',
      troubleshooting: [
        {
          symptom: 'Контейнер UTD застряг у стані `STOPPED` або `DOWN` після застосування шаблону безпеки до маршрутизатора філії',
          causes: [
            'Недостатньо **DRAM** або **місця на bootflash/диску** на моделі маршрутизатора філії для розпакування образу IOx UTD.',
            'Служба IOx вимкнена або не збігаються версії IOS-XE та пакета UTD.'
          ],
          resolution: [
            'Перевірте апаратні вимоги за допомогою `show memory statistics` і `dir bootflash:`.',
            'Переконайтеся, що відповідний образ контейнера UTD завантажено до SD-WAN Manager Software Repository та увімкнено `iox`.'
          ]
        },
        {
          symptom: 'Легітимний вебпортал SaaS припиняє працювати одразу після перемикання UTD IPS із `detection` на `protection`',
          causes: [
            'Хибне спрацювання сигнатури Snort на сучасному вебфреймворку або корисному навантаженні API.',
            'Відсутній локальний виняток або запис у списку дозволених для `SID`.'
          ],
          resolution: [
            'Перевірте події загроз UTD у SD-WAN Manager Security Monitor, щоб зафіксувати точний **SID (Signature ID)**.',
            'Приглушіть/додайте до списку дозволених підтверджений хибний `SID` або тимчасово поверніть політику в `detection` на час перевірки із SOC.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит готовності UTD і план переходу з IDS на IPS',
        objectives: [
          'Перевірити вимоги до DRAM, сховища та IOx маршрутизатора',
          'Скласти безпечний 14-денний регламент налаштування переходу від IDS до IPS'
        ],
        steps: [
          'Порівняйте модель філії з `8 GB DRAM` проти `16 GB DRAM` при одночасній роботі IPsec + UTD IPS + URLF + AppQoE.',
          'Сформулюйте рекомендації `fail-open` проти `fail-close` для роздрібного магазину та банківського відділення.',
          'Опишіть точні CLI-перевірки працездатності контейнера UTD після оновлення IOS-XE.'
        ]
      },
      interviewQA: [
        {
          q: 'Як Unified Threat Defense (UTD) працює всередині маршрутизатора Catalyst 8000, не замінюючи пересилання IOS-XE?',
          a: 'B1-B2: Він працює як вбудований Linux-контейнер усередині маршрутизатора, і на сканування до нього передається лише вибраний інтернет-трафік. Деталі Senior: UTD виконує Snort IPS, URLF і AMP у **контейнері IOx**, сервісно зв’язаному з площиною даних IOS-XE QFP через внутрішні віртуальні інтерфейси. Неінспектовані пакети оверлею й LAN повністю оминають контейнер на лінійній швидкості.'
        },
        {
          q: 'Чому нові розгортання UTD завжди слід починати в режимі IDS (`detection`) перед IPS (`protection`)?',
          a: 'B1-B2: Щоб побачити, що було б заблоковано, без ризику випадково зупинити робочі бізнес-застосунки в перший же день. Деталі Senior: Сигнатури Snort можуть давати хибні спрацювання на нестандартному трафіку ERP/SaaS. Робота в режимі `detection` протягом 1–2 тижнів виявляє шумні SID, щоб інженери могли безпечно налаштувати винятки перед увімкненням блокування пакетів.'
        },
        {
          q: 'У чому різниця між режимами `fail-open` і `fail-close` в UTD?',
          a: 'B1-B2: `fail-open` дозволяє трафіку йти далі при збої рушія безпеки; `fail-close` блокує все, доки захист не відновиться. Деталі Senior: Роздрібні та готельні об’єкти віддають пріоритет доступності (`fail-open`), тоді як високозахищені фінансові чи регульовані майданчики забороняють неперевірений вихід (`fail-close`). Завжди узгоджуйте цей вибір із власниками бізнес-ризиків.'
        },
        {
          q: 'Коли архітектор має вибрати хмарний SIG/SSE замість локального UTD на cEdge?',
          a: 'B1-B2: Коли швидкості інтернету у філії високі або потрібне інтенсивне розшифрування SSL, CASB і DLP без закупівлі потужніших маршрутизаторів. Деталі Senior: Локальний UTD споживає значні ресурси DRAM/CPU і різко знижує максимальну пропускну здатність під час інспекції TLS. Швидкі офіси (>500 Мбіт/с–1 Гбіт/с DIA) та компанії, яким потрібні єдині хмарні DLP/SWG, передбачуваніше масштабуються з Cisco Secure Access/Umbrella/Zscaler SIG.'
        }
      ]
    },
    {
      title: 'Unified Threat Defense (UTD) — Snort IPS, filtrowanie URL, AMP i obciążenie CPU/RAM cEdge',
      designBrief:
        'Dobierz zasoby, wdróż i utrzymuj kontenerowy Unified Threat Defense (UTD) na Catalyst 8000 cEdge, dopasowując inspekcję Snort IPS/IDS, filtrowanie URL i AMP/Threat Grid do budżetów DRAM, SSD i przepustowości.',
      overview:
        'Aby zabezpieczyć DIA bezpośrednio *wewnątrz* routera oddziału bez zakupu osobnej zapory, Catalyst SD-WAN uruchamia **Unified Threat Defense (UTD)** w **kontenerze IOS-XE IOx** napędzanym przez **silnik Snort IPS**, **filtrowanie URL (URLF)** oraz **Advanced Malware Protection (AMP)**. Choć jest to wygodne dla mniejszych oddziałów, UTD ma ścisłe **wymagania sprzętowe DRAM/SSD** i znacząco obniża maksymalną przepustowość routera względem czystego przekazywania IPsec.',
      keyConcepts: [
        {
          term: 'Architektura łańcucha usługowego w kontenerze IOx',
          detail:
            'Dopasowane pakiety DIA opuszczają płaszczyznę danych IOS-XE QFP, przechodzą przez wewnętrzny **łańcuch usługowy VirtualPortGroup / BDI** do **kontenera Linux UTD Snort**, przechodzą inspekcję IPS/URLF/AMP i wracają do QFP w celu wyjścia przez WAN NAT. Tryb `fail-open` lub `fail-close` określa zachowanie podczas restartu kontenera.'
        },
        {
          term: 'Minimalne wymagania sprzętowe (DRAM / pamięć masowa)',
          detail:
            'UTD **nie może** działać bezpiecznie w małych oddziałach z 4 GB RAM i pełnymi zestawami sygnatur. Typowe wymagania produkcyjne to **>= 8 GB DRAM** (zalecane 16 GB+ przy ciężkim TLS/IPS + AppQoE) oraz **pamięć bootflash/SSD** na bazy sygnatur Snort i logi. Zawsze weryfikuj dokładną macierz SKU C8200/C8300 dla UTD!'
        },
        {
          term: 'Profile sygnatur Snort (Connectivity / Balanced / Security)',
          detail:
            '**`connectivity`** włącza mniej reguł o wysokiej pewności dla maksymalnej przepustowości; **`balanced`** pasuje do większości wdrożeń DIA; **`security`** uruchamia głęboką inspekcję kosztem wyższego zużycia CPU/opóźnienia. Nowe oddziały zawsze zaczynaj w trybie **IDS (`detection`)** przed przejściem na **IPS (`protection`/odrzucanie)**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompromis między lokalnym UTD a chmurowym SIG/SSE',
          detail:
            'Małe i średnie lokalizacje (<250–500 Mbps DIA) z odpowiednim zapasem DRAM na C8300 mogą stabilnie uruchamiać **lokalny UTD** dla prostoty jednego urządzenia. Oddziały o wysokiej przepustowości (>1 Gbps DIA) lub wysokich wymaganiach **deszyfrowania TLS + CASB + DLP** powinny przenosić inspekcję do **chmurowego SIG/SSE**, aby nie przeciążać CPU routerów.'
        },
        {
          title: 'Projektowanie polityki Fail-Open vs Fail-Close',
          detail:
            'Gdy kontener UTD Snort ulegnie awarii lub aktualizuje sygnatury, **`fail-open`** utrzymuje działanie internetu w oddziale bez inspekcji (priorytet dostępności w handlu detalicznym), natomiast **`fail-close`** blokuje cały dopasowany ruch DIA (priorytet ścisłej zgodności dla finansów i placówek regulowanych).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Jednoczesne włączenie **Snort IPS (`protection`) + TLS Proxy + URLF + AMP** na zbyt słabym routerze oddziałowym (np. C8200L / 4–8 GB DRAM) podnosi obciążenie kontrolnego CPU/pamięci powyżej 90%, zatrzymuje aktualizacje sygnatur i obcina przepustowość DIA o **50–70%**. Zawsze testuj router pilotażowy przed wdrożeniem w całej flocie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdrażaj aktualizacje sygnatur etapowo w pierścieniu serwisowym. Jeśli fałszywe alarmy IPS blokują aplikację biznesową, przełącz UTD tymczasowo z **`protection` (IPS)** na **`detection` (IDS)** lub wyklucz konkretny identyfikator sygnatury Snort (`SID`) w polityce bezpieczeństwa SD-WAN Manager.'
        }
      ],
      cliTitles: [
        'Sprawdzanie kondycji kontenera UTD IOx, silnika i pamięci (Simulated evidence)',
        'Inspekcja odrzuceń zagrożeń UTD, aktualizacji sygnatur i trybu awarii (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show utd engine standard status` raportuje `GREEN` z aktywnym pakietem sygnatur Snort, `show app-hosting list` pokazuje kontener UTD w stanie `RUNNING`, a pamięć płaszczyzny sterowania zachowuje >30% wolnego zapasu.',
      troubleshooting: [
        {
          symptom: 'Kontener UTD utknął w stanie `STOPPED` lub `DOWN` po wypchnięciu szablonu bezpieczeństwa na router oddziału',
          causes: [
            'Niewystarczająca ilość **DRAM** lub **miejsca na bootflash/dysku** w modelu routera oddziałowego do rozpakowania obrazu IOx UTD.',
            'Wyłączona usługa IOx lub niezgodna wersja IOS-XE względem pakietu UTD.'
          ],
          resolution: [
            'Sprawdź wymagania sprzętowe poleceniami `show memory statistics` oraz `dir bootflash:`.',
            'Upewnij się, że pasujący obraz kontenera UTD jest wgrany do SD-WAN Manager Software Repository i usługa `iox` jest włączona.'
          ]
        },
        {
          symptom: 'Prawidłowy portal SaaS przestaje działać natychmiast po przełączeniu UTD IPS z `detection` na `protection`',
          causes: [
            'Fałszywie pozytywne trafienie sygnatury Snort na nowoczesnym frameworku webowym lub ładunku API.',
            'Brak lokalnego wyjątku lub wpisu na białej liście dla `SID`.'
          ],
          resolution: [
            'Sprawdź zdarzenia zagrożeń UTD w SD-WAN Manager Security Monitor, aby odczytać dokładny **SID (Signature ID)**.',
            'Wycisz/dodaj do białej listy potwierdzony fałszywy `SID` lub tymczasowo cofnij politykę do `detection` na czas weryfikacji z SOC.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt gotowości UTD i plan przejścia z IDS na IPS',
        objectives: [
          'Zweryfikować wymagania routera dotyczące DRAM, pamięci masowej i IOx',
          'Opracować bezpieczny 14-dniowy plan strojenia przejścia z IDS do IPS'
        ],
        steps: [
          'Porównaj SKU oddziału z `8 GB DRAM` względem `16 GB DRAM` przy jednoczesnym działaniu IPsec + UTD IPS + URLF + AppQoE.',
          'Określ rekomendacje `fail-open` vs `fail-close` dla sklepu detalicznego i oddziału banku.',
          'Opisz dokładne polecenia CLI potwierdzające kondycję kontenera UTD po aktualizacji IOS-XE.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak Unified Threat Defense (UTD) działa wewnątrz routera Catalyst 8000 bez zastępowania przekazywania IOS-XE?',
          a: 'B1-B2: Działa jako wbudowany kontener Linux wewnątrz routera i skanuje wyłącznie wybrany ruch internetowy. Szczegóły Senior: UTD uruchamia Snort IPS, URLF i AMP w **kontenerze IOx** spiętym łańcuchem usługowym z płaszczyzną danych IOS-XE QFP przez wewnętrzne interfejsy wirtualne. Nieskanowane pakiety nakładki i LAN omijają kontener całkowicie z prędkością łącza.'
        },
        {
          q: 'Dlaczego nowe wdrożenia UTD powinny zawsze zaczynać w trybie IDS (`detection`) przed IPS (`protection`)?',
          a: 'B1-B2: Aby zobaczyć, co zostałoby zablokowane, bez ryzyka przypadkowego zatrzymania prawdziwych aplikacji biznesowych pierwszego dnia. Szczegóły Senior: Sygnatury Snort mogą generować fałszywe alarmy na niestandardowym ruchu ERP/SaaS. Praca w trybie `detection` przez 1–2 tygodnie ujawnia głośne SID, dzięki czemu inżynierowie mogą bezpiecznie dostroić wyjątki przed włączeniem blokowania pakietów.'
        },
        {
          q: 'Jaka jest różnica między `fail-open` a `fail-close` w UTD?',
          a: 'B1-B2: `fail-open` pozwala ruchowi płynąć dalej, gdy silnik bezpieczeństwa ulegnie awarii; `fail-close` blokuje wszystko do czasu odzyskania ochrony. Szczegóły Senior: Placówki detaliczne i hotelarskie stawiają na dostępność (`fail-open`), podczas gdy instytucje finansowe i ściśle regulowane zakazują nieinspekcjonowanego wyjścia (`fail-close`). Zawsze uzgadniaj ten wybór z właścicielami ryzyka biznesowego.'
        },
        {
          q: 'Kiedy architekt powinien wybrać chmurowy SIG/SSE zamiast lokalnego UTD na cEdge?',
          a: 'B1-B2: Gdy łącza internetowe w oddziale są szybkie lub potrzebne jest ciężkie deszyfrowanie SSL, CASB i DLP bez kupowania większych routerów. Szczegóły Senior: Lokalny UTD zużywa dużo DRAM/CPU i mocno ogranicza maksymalną przepustowość przy inspekcji TLS. Szybkie biura (>500 Mbps–1 Gbps DIA) oraz firmy wymagające zunifikowanego chmurowego DLP/SWG skalują się znacznie bardziej przewidywalnie z Cisco Secure Access/Umbrella/Zscaler SIG.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-sec-tls-ssl-decryption
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-tls-ssl-decryption',
    {
      title: 'Розшифрування TLS/SSL на маршрутизаторах філій — закріплення сертифікатів, продуктивність і ризики невідповідності вимогам',
      designBrief:
        'Оцініть інспекцію через TLS/SSL Proxy на Catalyst SD-WAN cEdge з урахуванням довіри до корпоративного кореневого CA, списків винятків для застосунків із закріпленими сертифікатами, винятків щодо приватності/GDPR, впливу TLS 1.3 і додаткових вимог до CPU/RAM.',
      overview:
        'Понад **85–95% корпоративного інтернет-трафіку шифрується за допомогою HTTPS/TLS 1.3**. Без розшифрування Snort IPS, AMP і фільтрація шляхів URL не бачать корисного навантаження всередині тунелів TLS. Водночас увімкнення **SSL Proxy / TLS Decryption** на маршрутизаторах філій створює суттєві операційні труднощі: **збій застосунків із закріпленими сертифікатами (cert-pinned)**, **розгортання кореневого CA**, **різке падіння пропускної здатності** та **юридичні ризики щодо приватності / GDPR**.',
      keyConcepts: [
        {
          term: 'Ланцюжок довіри повторного підписання Man-in-the-Middle',
          detail:
            'Маршрутизатор термінує TLS-сеанс клієнта, перевіряє відкритий текст через UTD й відкриває другий TLS-сеанс до реального сервера, динамічно **перепідписуючи сертифікат сервера вашим корпоративним Sub-CA**. Кожен кінцевий пристрій (ноутбук, смартфон, IoT) має довіряти цьому кореневому CA, інакше користувачі побачать тривожні червоні попередження браузера!'
        },
        {
          term: 'Порушення закріплення сертифікатів (Certificate Pinning)',
          detail:
            'Нативні клієнти (товсті клієнти Microsoft 365, сервіси Apple iOS, банківські застосунки, модулі оновлення Slack/Zoom) **жорстко прошивають очікувані відбитки сертифікатів** і відхиляють перепідписані сертифікати проксі. Ви *зобов’язані* підтримувати **список винятків Do-Not-Decrypt (`undecryptable` / bypass)** для доменів SaaS і оновлень ОС із закріпленими сертифікатами.'
        },
        {
          term: 'Винятки щодо відповідності та приватності (GDPR / HIPAA)',
          detail:
            'Розшифрування **медичного, банківського, особистого HR- чи юридичного** трафіку порушує норми приватності (особливо **GDPR** у ЄС, угоди з виробничими радами та HIPAA у США). Завжди застосовуйте правила обходу **Never-Decrypt** за категоріями URL для `Finance`, `Health`, `Government` і `Personal`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Локальний SSL Proxy на філії проти інспекції TLS у хмарному SIG',
          detail:
            'Локальне розшифрування TLS на cEdge вимагає **апаратного прискорення криптографії RSA/ECDSA**, великого обсягу DRAM і постійного супроводу списків обходу закріплених сертифікатів на кожному маршрутизаторі. Винесення розшифрування TLS у **хмарний SIG/SSE (Cisco Secure Access / Zscaler)** централізує керування CA, масштабується горизонтально й автоматично оновлює кураторські списки обходу SaaS.'
        },
        {
          title: 'Сценарії відмов і масштаб ураження при простроченому CA',
          detail:
            'Якщо сертифікат **корпоративного Sub-CA на маршрутизаторі філії сплине** або втратить синхронізацію годинника (дрейф NTP!), **100% розшифрованого вебтрафіку HTTPS зламається одночасно** на всьому майданчику. Автоматизуйте моніторинг терміну дії CA за 90/60/30 днів і забезпечте резервований NTP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не впроваджуйте розшифрування TLS без **письмового погодження Legal/HR/DPO** (особливо в юрисдикціях ЄС), підтвердженої довіри до **Enterprise CA**, розгорнутої через MDM/GPO на 100% керованих пристроїв, і явного **виключення некерованих Guest/BYOD** (гостьові пристрої не довіряють вашому корпоративному CA!).'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте єдиний **глобальний перемикач обходу** у шаблоні політики SSL Proxy (`action no-decrypt`). Якщо оновлення ОС або зміна сертифіката SaaS спричинить масові відмови через закріплення сертифікатів, негайно додайте проблемний SNI/домен до списку `no-decrypt` або поверніть політику в режим аналізу лише метаданих/SNI.'
        }
      ],
      cliTitles: [
        'Перевірка статусу SSL Proxy / розшифрування TLS на cEdge (Simulated evidence)',
        'Рекомендовані категорії обходу та фрагмент політики для cert-pinned застосунків (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sslproxy statistics` підтверджує чисте розшифрування загального вебтрафіку, тоді як домени `Health`, `Finance` та закріплені `Microsoft 365` збільшують лічильники `Bypassed` без помилок рукостискання TLS.',
      troubleshooting: [
        {
          symptom: 'Десктопні застосунки Windows/macOS (Teams, OneDrive, Apple App Store) не підключаються після увімкнення розшифрування TLS',
          causes: [
            'Застосунок використовує **закріплення сертифікатів (certificate pinning)** і відхиляє перепідписаний сертифікат корпоративного CA від маршрутизатора філії.',
            'Відсутній SNI/домен у списку винятків `no-decrypt`.'
          ],
          resolution: [
            'Перегляньте `show sslproxy statistics` і журнали SSL Proxy у SD-WAN Manager на наявність подій TLS alert/reject.',
            'Додайте проблемний домен/категорію SNI до **політики обходу `no-decrypt`** (Microsoft і Apple публікують офіційні списки винятків).'
          ]
        },
        {
          symptom: 'Усі браузери у філії показують помилку "NET::ERR_CERT_AUTHORITY_INVALID" або "CERT_DATE_INVALID"',
          causes: [
            'Кореневий сертифікат корпоративного Sub-CA не розгорнуто у сховищах довіри клієнтів (GPO/MDM) або його термін дії минув.',
            'Годинник NTP на маршрутизаторі змістився за межі вікна дійсності сертифіката.'
          ],
          resolution: [
            'Переконайтеся, що клієнтські пристрої довіряють точному Root CA, і перевірте на маршрутизаторі `show crypto pki certificates` + `show ntp status`.',
            'Негайно переведіть SSL Proxy у режим `no-decrypt` / обхід для уражених VLAN, доки не буде виправлено довіру до CA або термін дії.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Складання матриці готовності та обходу для розшифрування TLS',
        objectives: [
          'Відокремити вебтрафік для розшифрування від робочих навантажень із винятками приватності та cert-pinning',
          'Задокументувати контролі моніторингу терміну дії CA та NTP'
        ],
        steps: [
          'Класифікуйте 8 категорій URL/застосунків (`Social`, `Newly Seen`, `Malware`, `Health`, `Finance`, `M365`, `Apple Updates`, `Guest Wi-Fi`) на `DECRYPT` проти `NO-DECRYPT`.',
          'Визначте 3 обов’язкові організаційні погодження, необхідні перед увімкненням розшифрування TLS у філії в ЄС.',
          'Задайте точні пороги сповіщень для закінчення терміну дії Sub-CA та розбіжності NTP.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому увімкнення розшифрування TLS миттєво ламає такі застосунки, як OneDrive, банківські портали або оновлення Apple?',
          a: 'B1-B2: Тому що ці застосунки перевіряють точний оригінальний сертифікат безпеки й відхиляють підмінну копію від маршрутизатора. Деталі Senior: **Закріплення сертифікатів (certificate pinning)** жорстко прошиває очікувані відкриті ключі/відбитки всередині клієнтського бінарного файлу для захисту від MITM-атак. Оскільки інспекція TLS працює як авторизований корпоративний MITM-проксі, закріплені застосунки *мають* бути внесені до списку обходу `no-decrypt`.'
        },
        {
          q: 'Чому підмережі Guest Wi-Fi і BYOD завжди мають бути виключені з розшифрування TLS?',
          a: 'B1-B2: Тому що телефони відвідувачів і особисті ноутбуки не довіряють приватному сертифікату вашої компанії, і кожен сайт показуватиме помилку. Деталі Senior: Перепідписання TLS вимагає встановлення вашого Enterprise Root CA у сховище довіри ОС/браузера. Некеровані пристрої Guest/BYOD не мають цього CA, а також несуть підвищений правовий ризик при перехопленні.'
        },
        {
          q: 'Яка правова норма чи вимога відповідності забороняє розшифровувати *всі* категорії корпоративного HTTPS у Європі?',
          a: 'B1-B2: Закони про приватність, такі як GDPR, забороняють компаніям таємно переглядати особистий банківський або медичний трафік працівників. Деталі Senior: Розшифрування категорій `Finance`, `Health`, `Government` або `Personal` розкриває чутливі PII/PHI, захищені GDPR, угодами з трудовими радами та HIPAA. Завжди забезпечуйте письмове схвалення Legal/DPO і списки обходу `no-decrypt` за категоріями.'
        },
        {
          q: 'Чому більшість великих підприємств обирають хмарний SIG/SSE замість SSL Proxy на маршрутизаторі філії для розшифрування TLS?',
          a: 'B1-B2: Тому що хмарний захист легко масштабується й автоматично оновлює складні списки винятків застосунків без уповільнення маршрутизаторів. Деталі Senior: Локальне розшифрування TLS вичерпує CPU/DRAM маршрутизатора, створює операційні витрати на життєвий цикл CA на сотнях майданчиків і різко ріже пропускну здатність. Хмарні POP SIG/SSE централізують розшифрування, PKI та кураторські списки обходу SaaS.'
        }
      ]
    },
    {
      title: 'Deszyfrowanie TLS/SSL na routerach oddziałów — przypinanie certyfikatów, wydajność i ryzyko niezgodności z wymogami',
      designBrief:
        'Oceń inspekcję przez TLS/SSL Proxy na Catalyst SD-WAN cEdge, uwzględniając zaufanie do firmowego głównego CA, listy wyjątków dla aplikacji z przypiętymi certyfikatami, wyjątki dotyczące prywatności/GDPR, wpływ TLS 1.3 i dodatkowe wymagania CPU/RAM.',
      overview:
        'Ponad **85–95% firmowego ruchu internetowego jest szyfrowane za pomocą HTTPS/TLS 1.3**. Bez deszyfrowania Snort IPS, AMP i filtrowanie ścieżek URL nie widzą ładunku wewnątrz tuneli TLS. Jednak włączenie **SSL Proxy / TLS Decryption** na routerach oddziałów wprowadza ogromne tarcie operacyjne: **awarie aplikacji z przypiętymi certyfikatami**, **wdrożenie głównego CA**, **drastyczne spadki przepustowości** oraz **ryzyko niezgodności z prywatnością / GDPR**.',
      keyConcepts: [
        {
          term: 'Łańcuch zaufania ponownego podpisywania Man-in-the-Middle',
          detail:
            'Router kończy sesję TLS klienta, sprawdza jawny tekst przez UTD i otwiera drugą sesję TLS do prawdziwego serwera — dynamicznie **podpisując ponownie certyfikat serwera za pomocą firmowego Sub-CA**. Każde urządzenie końcowe (laptop, telefon, IoT) musi ufać temu głównemu CA, w przeciwnym razie użytkownicy zobaczą groźne czerwone ostrzeżenia w przeglądarce!'
        },
        {
          term: 'Problemy z przypinaniem certyfikatów (Certificate Pinning)',
          detail:
            'Natywne aplikacje klienckie (grubi klienci Microsoft 365, usługi Apple iOS, aplikacje bankowe, aktualizatory Slack/Zoom) **zaszywają na stałe oczekiwane odciski certyfikatów** i odrzucają ponownie podpisane certyfikaty proxy. Musisz utrzymywać **listę wyjątków Do-Not-Decrypt (`undecryptable` / bypass)** dla domen SaaS i aktualizacji OS z przypiętymi certyfikatami.'
        },
        {
          term: 'Wyjątki dotyczące zgodności i prywatności (GDPR / HIPAA)',
          detail:
            'Deszyfrowanie ruchu **medycznego, bankowego, osobistego HR lub prawnego** narusza przepisy o prywatności (szczególnie **GDPR** w UE, porozumienia rad pracowniczych i HIPAA w USA). Zawsze stosuj reguły pomijania **Never-Decrypt** według kategorii URL dla `Finance`, `Health`, `Government` i `Personal`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Lokalne SSL Proxy w oddziale vs inspekcja TLS w chmurowym SIG',
          detail:
            'Lokalne deszyfrowanie TLS na cEdge wymaga **sprzętowej akceleracji kryptografii RSA/ECDSA**, dużej pamięci DRAM oraz ciągłego utrzymywania list wyjątków przypinania na każdym routerze. Przeniesienie deszyfrowania TLS do **chmurowego SIG/SSE (Cisco Secure Access / Zscaler)** centralizuje zarządzanie CA, skaluje się horyzontalnie i automatycznie aktualizuje listy wyjątków SaaS.'
        },
        {
          title: 'Scenariusze awarii i zasięg rażenia przy wygaśnięciu CA',
          detail:
            'Jeśli **certyfikat firmowego Sub-CA na routerze oddziału wygaśnie** lub straci synchronizację czasu (dryft NTP!), **100% deszyfrowanego ruchu HTTPS przestanie działać jednocześnie** w całej lokalizacji. Zautomatyzuj monitorowanie wygasania CA na 90/60/30 dni i wymuś redundantny NTP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie wdrażaj deszyfrowania TLS bez **pisemnej zgody Legal/HR/DPO** (szczególnie w jurysdykcjach UE), zweryfikowanego **zaufania do Enterprise CA** wypchniętego przez MDM/GPO na 100% zarządzanych punktów końcowych oraz jawnego **wyłączenia niezarządzanych sieci Guest/BYOD** (urządzenia gości nie ufają firmowemu CA!).'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj pojedynczy **globalny przełącznik pomijania** w szablonie polityki SSL Proxy (`action no-decrypt`). Jeśli aktualizacja OS lub zmiana certyfikatu SaaS wywoła masowe błędy przypinania, dodaj problematyczny SNI/domenę do listy `no-decrypt` lub natychmiast cofnij politykę do trybu samych metadanych/SNI.'
        }
      ],
      cliTitles: [
        'Sprawdzanie statusu SSL Proxy / deszyfrowania TLS na cEdge (Simulated evidence)',
        'Zalecane kategorie pomijania i fragment polityki dla aplikacji cert-pinned (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sslproxy statistics` potwierdza poprawne deszyfrowanie ogólnego ruchu web, podczas gdy domeny `Health`, `Finance` i przypięte domeny `Microsoft 365` zwiększają liczniki `Bypassed` bez błędów uzgadniania TLS.',
      troubleshooting: [
        {
          symptom: 'Aplikacje desktopowe Windows/macOS (Teams, OneDrive, Apple App Store) nie łączą się po włączeniu deszyfrowania TLS',
          causes: [
            'Aplikacja wymusza **przypinanie certyfikatów (certificate pinning)** i odrzuca ponownie podpisany certyfikat Enterprise CA z routera oddziału.',
            'Brakujący SNI/domena na liście pomijania `no-decrypt`.'
          ],
          resolution: [
            'Sprawdź `show sslproxy statistics` oraz logi SSL Proxy w SD-WAN Manager pod kątem zdarzeń TLS alert/reject.',
            'Dodaj problematyczną domenę/kategorię SNI do **polityki pomijania `no-decrypt`** (Microsoft i Apple publikują oficjalne listy wyjątków).'
          ]
        },
        {
          symptom: 'Każda przeglądarka w oddziale wyświetla błąd "NET::ERR_CERT_AUTHORITY_INVALID" lub "CERT_DATE_INVALID"',
          causes: [
            'Certyfikat główny Enterprise Sub-CA nie został wdrożony w magazynach zaufania klientów (GPO/MDM) lub wygasł.',
            'Zegar NTP routera odpłynął poza okno ważności certyfikatu.'
          ],
          resolution: [
            'Potwierdź, że urządzenia klienckie ufają dokładnemu Root CA i sprawdź na routerze `show crypto pki certificates` + `show ntp status`.',
            'Natychmiast przestaw SSL Proxy na `no-decrypt` / bypass dla dotkniętych VLAN-ów do czasu naprawy zaufania CA lub daty ważności.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tworzenie macierzy gotowości i wyjątków dla deszyfrowania TLS',
        objectives: [
          'Oddzielić ruch web podlegający deszyfrowaniu od obciążeń chronionych prywatnością i cert-pinningiem',
          'Udokumentować kontrole monitorowania wygasania CA i NTP'
        ],
        steps: [
          'Sklasyfikuj 8 kategorii URL/aplikacji (`Social`, `Newly Seen`, `Malware`, `Health`, `Finance`, `M365`, `Apple Updates`, `Guest Wi-Fi`) jako `DECRYPT` vs `NO-DECRYPT`.',
          'Wskaż 3 obowiązkowe zatwierdzenia organizacyjne wymagane przed włączeniem deszyfrowania TLS w oddziale w UE.',
          'Określ dokładne progi alertów dla wygasania Sub-CA oraz dryftu NTP.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego włączenie deszyfrowania TLS natychmiast psuje aplikacje takie jak OneDrive, bankowość czy aktualizacje Apple?',
          a: 'B1-B2: Ponieważ te aplikacje sprawdzają dokładny oryginalny certyfikat bezpieczeństwa i odrzucają kopię podstawioną przez router. Szczegóły Senior: **Przypinanie certyfikatów (certificate pinning)** zaszywa oczekiwane klucze publiczne/odciski w pliku binarnym klienta, aby udaremnić ataki MITM. Ponieważ inspekcja TLS działa jako autoryzowane firmowe proxy MITM, przypięte aplikacje *muszą* trafić na listę wyjątków `no-decrypt`.'
        },
        {
          q: 'Dlaczego podsieci Guest Wi-Fi i BYOD zawsze muszą być wyłączone z deszyfrowania TLS?',
          a: 'B1-B2: Ponieważ telefony gości i prywatne laptopy nie ufają prywatnemu certyfikatowi firmy, więc każda strona wyświetli błąd. Szczegóły Senior: Ponowne podpisywanie TLS wymaga zainstalowania firmowego Enterprise Root CA w magazynie zaufania OS/przeglądarki. Niezarządzane urządzenia Guest/BYOD nie mają tego CA, a dodatkowo wiążą się z podwyższonym ryzykiem prawnym w razie przechwycenia ruchu.'
        },
        {
          q: 'Jaka zasada prawna lub zgodności zabrania deszyfrowania *wszystkich* kategorii firmowego ruchu HTTPS w Europie?',
          a: 'B1-B2: Przepisy o prywatności takie jak GDPR zabraniają firmom potajemnego odczytywania prywatnego ruchu bankowego lub medycznego pracowników. Szczegóły Senior: Deszyfrowanie kategorii `Finance`, `Health`, `Government` lub `Personal` ujawnia wrażliwe dane PII/PHI chronione przez GDPR, porozumienia z radami pracowniczymi i HIPAA. Zawsze wymagaj pisemnej zgody Legal/DPO oraz list pomijania `no-decrypt` według kategorii.'
        },
        {
          q: 'Dlaczego większość dużych przedsiębiorstw wybiera chmurowy SIG/SSE zamiast SSL Proxy na routerze oddziału do deszyfrowania TLS?',
          a: 'B1-B2: Ponieważ chmurowe zabezpieczenia skalują się bez wysiłku i automatycznie utrzymują trudne listy wyjątków bez spowalniania routerów. Szczegóły Senior: Lokalne deszyfrowanie TLS pochłania CPU/DRAM routera, generuje narzut zarządzania cyklem życia CA w setkach lokalizacji i drastycznie obcina przepustowość. Chmurowe POP SIG/SSE centralizują deszyfrowanie, PKI oraz utrzymywane bazy wyjątków SaaS.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-sec-sig-sse-integration
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-sig-sse-integration',
    {
      title: 'Secure Internet Gateway (SIG) та SSE — тунелі Cisco Secure Access, Umbrella і Zscaler',
      designBrief:
        'Інтегруйте філії Catalyst SD-WAN безпосередньо з хмарними постачальниками Secure Internet Gateway (SIG) / SSE — Cisco Secure Access, Umbrella і Zscaler — за допомогою резервованих тунелів IPsec/GRE, відстеження стану й безпечної маршрутизації при відмові.',
      overview:
        'Замість утримання важких міжмережевих екранів на кожному маршрутизаторі філії, **інтеграція SIG/SSE** автоматично будує **основний + резервний тунелі IPsec/GRE** безпосередньо з VPN 0 кожної філії до найближчого **хмарного POP безпеки** (Cisco Secure Access, Umbrella або Zscaler). Хмара глобально застосовує SWG, захист DNS, CASB, FWaaS і DLP, тоді як маршрутизатор залишається швидким і незавантаженим.',
      keyConcepts: [
        {
          term: 'Автоматизовані тунелі до основного та резервного POP',
          detail:
            'SD-WAN Manager оркеструє **тунелі IPsec/GRE у режимі active/standby (або ECMP)** до двох географічно рознесених хмарних POP (`ipsec` краще за нешифрований `gre` для сучасної безпеки Zero-Trust і проходження NAT-T через NAT філії).'
        },
        {
          term: 'Keepalive-пакети тунелів і відстеження високої доступності',
          detail:
            'Увімкніть **проби трекера DPD / ICMP / HTTP** на кожному тунельному інтерфейсі SIG. Якщо основний хмарний POP стає недоступним, cEdge автоматично перемикає трафік за замовчуванням / SIG на **резервний POP** (або схвалений локальний обхід через DIA).'
        },
        {
          term: 'Обмеження MSS при подвійній інкапсуляції / SIG IPsec',
          detail:
            'SIG IPsec додає накладні витрати **ESP + зовнішній IP (+ NAT-T)** так само, як і оверлейні тунелі SD-WAN! Завжди налаштовуйте **`ip tcp adjust-mss 1360`** (або менше на LTE) і коректний `ip mtu 1400` на тунельних інтерфейсах SIG, щоб запобігти непомітним зависанням HTTPS через фрагментацію.'
        }
      ],
      architectureDetails: [
        {
          title: 'Прямий трафік у SIG проти розділення довіреного SaaS',
          detail:
            'Спрямування *довіреного високонавантаженого відео* (медіа Zoom/Webex, Windows Updates) через хмарний тунель SIG марно витрачає пропускну здатність POP і може додавати незначну затримку. Багато компаній надсилають **загальний веб/HTTP/ризикові застосунки через SIG**, водночас дозволяючи схваленим довіреним потокам UDP виходити безпосередньо через локальний DIA.'
        },
        {
          title: 'Компроміс IPsec проти GRE для Zscaler / Umbrella',
          detail:
            '**GRE** має трохи менші накладні витрати заголовка та простіше масштабує пропускну здатність, *але* не має шифрування й вимагає **статичної публічної IP філії** (не працює за CGNAT/динамічним кабелем!). **IPsec (IKEv2)** надійно працює за динамічними IP/NAT-T і шифрує трафік наскрізно до хмарного POP — тому стандартом за замовчуванням є IPsec.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перевірте **обмеження пропускної здатності тунелю хмарного постачальника** (багато тунелів IPsec в Umbrella/Zscaler обмежують один тунель, наприклад, на рівні **250 Мбіт/с–1 Гбіт/с**!). Великі штаб-квартири та кампуси (>1 Гбіт/с інтернету) мають розподіляти трафік через **кілька паралельних тунелів SIG** або виділені регіональні концентратори, щоб уникнути непомітного дроселювання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте резервний маршрут OMP `0.0.0.0/0` від ЦОД/концентратора (із нижчим пріоритетом) активним під час міграції на SIG. Якщо маршрутизація або автентифікація хмарного POP дасть збій, вимкнення чи відкріплення шаблону функції `service sig` чисто поверне вихід філії до централізованого ЦОД за один крок.'
        }
      ],
      cliTitles: [
        'Перевірка тунелів IPsec SIG, стану трекера й активного POP (Simulated evidence)',
        'Перевірка MTU тунелю SIG, TCP MSS та сервісного маршруту (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan sig summary` показує тунелі IPsec до Primary та Secondary хмарних POP у стані `UP`, `show endpoint-tracker` підтверджує активну доступність, а `ip tcp adjust-mss 1360` запобігає «чорним дірам» PMTU.',
      troubleshooting: [
        {
          symptom: 'Тунель IPsec SIG залишається у стані DOWN (`IKEV2_NO_SA`) після розгортання нової філії з динамічною IP провайдера',
          causes: [
            'Невідповідність **FQDN/ідентифікатора IKEv2** (PSK або ідентифікатор тунелю на cEdge не збігається з тенантом Cisco Secure Access/Zscaler).',
            'Міжмережевий екран провайдера блокує вихідний UDP `500`/`4500`.'
          ],
          resolution: [
            'Перевірте точну відповідність локального/віддаленого ідентифікатора IKEv2 та PSK між SD-WAN Manager і хмарним порталом SSE.',
            'Протестуйте доступність UDP `4500` та перегляньте `show crypto ikev2 sa detail` / `show crypto ikev2 stats`.'
          ]
        },
        {
          symptom: 'Великий кампус раптово обмежується ~250 Мбіт/с на завантаження після міграції з DIA на єдиний тунель IPsec SIG',
          causes: [
            'Хмарний постачальник SSE застосовує **обмеження пропускної здатності на один тунель** (наприклад, 250–500 Мбіт/с на один IPsec SA).',
            'Відсутнє балансування навантаження ECMP через кілька тунелів для високошвидкісних кампусів.'
          ],
          resolution: [
            'Уточніть ліміти пропускної здатності на один тунель у постачальника SIG (Umbrella/Secure Access/Zscaler).',
            'Розгорніть кілька паралельних активних тунелів IPsec SIG або виведіть схвалений важкий медіа/CDN-трафік через прямий DIA.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування інтеграції SIG/SSE з двома POP для двох рівнів філій',
        objectives: [
          'Вибрати IPsec проти GRE для динамічного DIA та статичних каналів штаб-квартири',
          'Розрахувати обмеження пропускної здатності на тунель і параметри MTU/MSS'
        ],
        steps: [
          'Вкажіть регіони Primary/Secondary POP, протокол тунелю (IPsec/GRE) і `ip tcp adjust-mss` для: (a) філії на динамічному кабелі 100 Мбіт/с та (b) штаб-квартири зі статичною IP 1.5 Гбіт/с.',
          'Визначте пороги `endpoint-tracker` і поведінку перемикання під час модельованої відмови Primary POP.',
          'Задокументуйте точні кроки відкату для повернення трафіку на центральний вихід через ЦОД.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому більшість філій SD-WAN обирають IPsec замість GRE під час підключення до постачальників SIG/SSE?',
          a: 'B1-B2: Тому що IPsec шифрує з’єднання й без проблем працює навіть тоді, коли у філії немає фіксованої публічної IP-адреси. Деталі Senior: GRE вимагає статичної публічної вихідної IP без NAT на кожній філії та залишає корисне навантаження нешифрованим у публічному інтернеті. **IKEv2 IPsec із NAT-T** працює за динамічним кабельним/LTE CGNAT і шифрує весь трафік від філії до POP.'
        },
        {
          q: 'Яке приховане обмеження часто стає несподіванкою для архітекторів під час переведення штаб-квартири 1 Гбіт/с на SIG IPsec?',
          a: 'B1-B2: Хмарні сервіси безпеки часто обмежують швидкість *одного* тунелю, що сповільнює великі офіси. Деталі Senior: Багато постачальників SSE обмежують один тунель IPsec на рівні **250 Мбіт/с–1 Гбіт/с** на SA. Великі штаб-квартири потребують кількох паралельних активних тунелів (із балансуванням навантаження) або вибіркового обходу для схваленого високонавантаженого відео/CDN.'
        },
        {
          q: 'Чому `ip tcp adjust-mss 1360` є обов’язковим на тунельних інтерфейсах SIG?',
          a: 'B1-B2: Тому що обгортання вебтрафіку в додатковий тунель безпеки робить пакети завеликими для звичайних інтернет-каналів. Деталі Senior: Заголовки IPsec ESP + зовнішній IP + NAT-T зменшують ефективний MTU до ~1400–1420 байтів (і ще менше на LTE/PPPoE). Без обмеження TCP MSS великі рукостискання HTTPS TLS або завантаження непомітно обриваються, коли блокується ICMP Frag Needed.'
        },
        {
          q: 'Як забезпечити безперервність інтернету філії, якщо основний хмарний POP SIG зазнає збою?',
          a: 'B1-B2: Завжди будуйте два тунелі до двох різних хмарних майданчиків і тримайте напоготові резервний маршрут. Деталі Senior: Налаштуйте **основний + резервний тунелі POP** у режимі active/standby під контролем проб `endpoint-tracker`/DPD, а також затверджену політику резерву (повернення до центрального ЦОД або тимчасовий локальний DIA), якщо обидва хмарні POP відмовлять одночасно.'
        }
      ]
    },
    {
      title: 'Secure Internet Gateway (SIG) i SSE — tunele Cisco Secure Access, Umbrella i Zscaler',
      designBrief:
        'Zintegruj oddziały Catalyst SD-WAN bezpośrednio z chmurowymi dostawcami Secure Internet Gateway (SIG) / SSE — Cisco Secure Access, Umbrella i Zscaler — przez redundantne tunele IPsec/GRE, śledzenie stanu i bezpieczny routing w razie awarii.',
      overview:
        'Zamiast utrzymywać ciężkie zapory na każdym routerze oddziałowym, **integracja SIG/SSE** zestawia automatyczne **tunele IPsec/GRE główny + zapasowy** bezpośrednio z VPN 0 każdego oddziału do najbliższego **chmurowego POP bezpieczeństwa** (Cisco Secure Access, Umbrella lub Zscaler). Chmura egzekwuje SWG, bezpieczeństwo DNS, CASB, FWaaS i DLP globalnie — podczas gdy router pozostaje lekki i szybki.',
      keyConcepts: [
        {
          term: 'Zautomatyzowane tunele do głównego i zapasowego POP',
          detail:
            'SD-WAN Manager orkiestruje **tunele IPsec/GRE active/standby (lub ECMP)** do dwóch geograficznie zróżnicowanych chmurowych POP (`ipsec` preferowane względem nieszyfrowanego `gre` dla nowoczesnego Zero-Trust i przechodzenia NAT-T przez NAT oddziału).'
        },
        {
          term: 'Mechanizmy keepalive tuneli i śledzenie wysokiej dostępności',
          detail:
            'Włącz **sondy śledzenia DPD / ICMP / HTTP** na każdym interfejsie tunelowym SIG. Jeśli główny chmurowy POP stanie się nieosiągalny, cEdge automatycznie przełącza ruch domyślny/SIG na **zapasowy POP** (lub opcjonalne lokalne obejście DIA, jeśli zostało zatwierdzone).'
        },
        {
          term: 'Obcinanie MSS przy podwójnej enkapsulacji / SIG IPsec',
          detail:
            'SIG IPsec dodaje narzut **ESP + zewnętrzny IP (+ NAT-T)** dokładnie tak jak tunele nakładki SD-WAN! Zawsze konfiguruj **`ip tcp adjust-mss 1360`** (lub mniej na LTE) i poprawne `ip mtu 1400` na interfejsach tunelowych SIG, aby zapobiec cichym zatrzymaniom HTTPS przez fragmentację.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ruch wprost do SIG vs wydzielenie zaufanego SaaS',
          detail:
            'Wysyłanie *zaufanego wideo o dużym paśmie* (media Zoom/Webex, Windows Updates) przez chmurowy tunel SIG marnuje przepustowość POP i może dodać lekkie opóźnienie. Wiele przedsiębiorstw kieruje **ogólny ruch web/HTTP/ryzykowne aplikacje przez SIG**, jednocześnie opcjonalnie wypuszczając zatwierdzone zaufane strumienie UDP bezpośrednio przez lokalny DIA.'
        },
        {
          title: 'Kompromis IPsec vs GRE dla Zscaler / Umbrella',
          detail:
            '**GRE** ma nieco mniejszy narzut nagłówka i łatwiej skaluje przepustowość, *ale* nie zapewnia szyfrowania i wymaga **stałego publicznego IP oddziału** (zawodzi za CGNAT/dynamicznym kablem!). **IPsec (IKEv2)** działa niezawodnie za dynamicznymi IP/NAT-T i szyfruje ruch do chmurowego POP — dlatego domyślnym standardem jest IPsec.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Sprawdź **limity przepustowości pojedynczego tunelu u dostawcy chmurowego** (wiele tuneli IPsec Umbrella/Zscaler ogranicza jeden tunel np. do **250 Mbps–1 Gbps**!). Duże centrale/kampusy (>1 Gbps internetu) muszą rozkładać ruch na **wiele równoległych tuneli SIG** lub dedykowane regionalne POP koncentratora, aby uniknąć cichego dławienia.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj zapasową trasę OMP `0.0.0.0/0` z DC/koncentratora (o niższej preferencji) aktywną podczas migracji do SIG. Jeśli routing lub uwierzytelnianie chmurowego POP zawiedzie, wyłączenie lub odpięcie szablonu funkcji `service sig` czysto przywraca wyjście oddziału przez centralny DC w jednym kroku.'
        }
      ],
      cliTitles: [
        'Weryfikacja tuneli IPsec SIG, kondycji trackera i aktywnego POP (Simulated evidence)',
        'Sprawdzanie MTU tunelu SIG, TCP MSS i trasy usługowej (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan sig summary` wyświetla tunele IPsec głównego i zapasowego chmurowego POP jako `UP`, `show endpoint-tracker` potwierdza aktywną osiągalność, a `ip tcp adjust-mss 1360` zapobiega czarnym dziurom PMTU.',
      troubleshooting: [
        {
          symptom: 'Tunel IPsec SIG pozostaje DOWN (`IKEV2_NO_SA`) po uruchomieniu nowego oddziału z dynamicznym IP operatora',
          causes: [
            'Niezgodność **FQDN/identyfikatora IKEv2** (PSK lub ID tunelu na cEdge nie zgadza się z tenantem Cisco Secure Access/Zscaler).',
            'Zapora operatora blokuje wychodzący UDP `500`/`4500`.'
          ],
          resolution: [
            'Zweryfikuj dokładną zgodność lokalnego/zdalnego ID IKEv2 oraz PSK między SD-WAN Managerem a chmurowym portalem SSE.',
            'Przetestuj osiągalność UDP `4500` i sprawdź `show crypto ikev2 sa detail` / `show crypto ikev2 stats`.'
          ]
        },
        {
          symptom: 'Duży kampus nagle zatrzymuje się na ~250 Mbps pobierania po migracji z DIA na pojedynczy tunel IPsec SIG',
          causes: [
            'Dostawca chmurowego SSE wymusza **limit przepustowości na pojedynczy tunel** (np. 250–500 Mbps na jedno SA IPsec).',
            'Brak równoważenia ECMP przez wiele tuneli dla szybkich kampusów.'
          ],
          resolution: [
            'Potwierdź limity na pojedynczy tunel u dostawcy SIG (Umbrella/Secure Access/Zscaler).',
            'Uruchom wiele równoległych aktywnych tuneli IPsec SIG lub skieruj zatwierdzony ciężki ruch mediów/CDN bezpośrednio przez DIA.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie integracji Dual-POP SIG/SSE dla dwóch klas oddziałów',
        objectives: [
          'Wybrać IPsec vs GRE dla dynamicznego DIA oraz stałych łączy centrali',
          'Uwzględnić limity przepustowości na tunel oraz obliczenia MTU/MSS'
        ],
        steps: [
          'Określ regiony Primary/Secondary POP, protokół tunelu (IPsec/GRE) i `ip tcp adjust-mss` dla: (a) oddziału na dynamicznym kablu 100 Mbps oraz (b) centrali ze stałym IP 1.5 Gbps.',
          'Zdefiniuj progi `endpoint-tracker` i zachowanie przełączania podczas symulowanej awarii Primary POP.',
          'Udokumentuj dokładne kroki wycofania przywracające ruch na centralne wyjście przez DC.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego większość oddziałów SD-WAN wybiera IPsec zamiast GRE przy łączeniu z dostawcami SIG/SSE?',
          a: 'B1-B2: Ponieważ IPsec szyfruje połączenie i działa bez problemu nawet wtedy, gdy oddział nie ma stałego publicznego adresu IP. Szczegóły Senior: GRE wymaga stałego, nienatowanego publicznego źródłowego IP w każdym oddziale i przesyła dane bez szyfrowania przez publiczny internet. **IKEv2 IPsec z NAT-T** działa za dynamicznym CGNAT kablowym/LTE i szyfruje cały ruch oddział–POP.'
        },
        {
          q: 'Jakie ukryte ograniczenie często zaskakuje architektów przy przenoszeniu centrali 1 Gbps na SIG IPsec?',
          a: 'B1-B2: Usługi chmurowego bezpieczeństwa często limitują szybkość *pojedynczego* tunelu, spowalniając duże biura. Szczegóły Senior: Wielu dostawców SSE ogranicza pojedynczy tunel IPsec do **250 Mbps–1 Gbps** na SA. Duże centrale potrzebują wielu równoległych aktywnych tuneli (równoważonych obciążeniem) lub selektywnego wyłączenia dla zatwierdzonego wideo/CDN o dużym wolumenie.'
        },
        {
          q: 'Dlaczego `ip tcp adjust-mss 1360` jest obowiązkowe na interfejsach tunelowych SIG?',
          a: 'B1-B2: Ponieważ opakowanie ruchu web w dodatkowy tunel bezpieczeństwa sprawia, że pakiety są za duże dla zwykłych łączy internetowych. Szczegóły Senior: Nagłówki IPsec ESP + zewnętrzny IP + NAT-T zmniejszają efektywne MTU do ~1400–1420 bajtów (jeszcze mniej na LTE/PPPoE). Bez obcinania TCP MSS duże uzgadniania HTTPS TLS lub pobieranie plików po cichu stają, gdy blokowane jest ICMP Frag Needed.'
        },
        {
          q: 'Jak chronić dostępność internetu oddziału w razie awarii głównego chmurowego POP SIG?',
          a: 'B1-B2: Zawsze buduj dwa tunele do dwóch różnych lokalizacji chmurowych i utrzymuj trasę zapasową. Szczegóły Senior: Skonfiguruj aktywno-pasywne tunele **Primary + Secondary POP** monitorowane sondami `endpoint-tracker`/DPD oraz zatwierdzoną politykę zapasową (powrót do centralnego DC lub tymczasowy lokalny DIA), gdyby oba chmurowe POP padły jednocześnie.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-sec-sase-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-sase-architecture',
    {
      title: 'Корпоративна архітектура SASE — поєднання SD-WAN Edge з хмарними сервісами захисту',
      designBrief:
        'Поєднайте мережеві функції Cisco Catalyst SD-WAN із хмарним захистом SSE (SWG, CASB, ZTNA, FWaaS, DLP, DNS Security) у цілісну архітектуру SASE для філій, віддалених працівників і робочих навантажень у кількох хмарах.',
      overview:
        '**Secure Access Service Edge (SASE)** об’єднує **підключення WAN (SD-WAN)** і **хмарні сервіси безпеки (SSE: SWG, CASB, ZTNA, FWaaS, DLP, DNS Security)** в єдину архітектуру, керовану ідентичністю. Замість того, щоб розглядати філії, домашні ноутбуки віддалених працівників і хмарні VPC як розрізнені мережі з неузгодженими правилами фаєрволів, SASE застосовує **єдину площину політик** найближче до кожного користувача.',
      keyConcepts: [
        {
          term: 'SD-WAN + SSE = конвергенція SASE',
          detail:
            'SD-WAN забезпечує оптимальне спрямування по транспортах, AAR, QoS та шифровані фабрики «майданчик–майданчик» і «майданчик–хмара». SSE надає еластичні **SWG (вебпроксі/TLS)**, **DNS Security**, **CASB (тіньове ІТ у SaaS)**, **DLP (запобігання витоку даних)**, **FWaaS** і **ZTNA (брокерний доступ до застосунків замість застарілого VPN)**.'
        },
        {
          term: 'Узгоджена політика для філій і мобільних користувачів',
          detail:
            'Ноутбук у варшавській філії (через SD-WAN -> POP SIG) і той самий ноутбук у кав’ярні (через клієнт Zero-Trust -> найближчий POP) отримують **ідентичну політику безпеки на основі особи, інспекцію TLS і правила DLP** — усуваючи сліпі зони захисту.'
        },
        {
          term: 'ZTNA проти класичного повнотунельного віддаленого VPN',
          detail:
            'Традиційний VPN поміщає віддалених користувачів у широку корпоративну підмережу (високий ризик горизонтального переміщення). **ZTNA** виступає брокером **доступу до окремих застосунків із перевіркою ідентичності та стану пристрою** через хмару SSE — ніколи не відкриваючи внутрішні мережі напряму віддаленим кінцевим точкам.'
        }
      ],
      architectureDetails: [
        {
          title: 'Реалії мультивендорного та моновендорного SASE',
          detail:
            'Великі підприємства часто впроваджують **моновендорний SASE** (Catalyst SD-WAN + Cisco Secure Access) для спрощення підтримки й ліцензування АБО **двовендорний SASE** (Catalyst SD-WAN + Zscaler/Palo Alto/Netskope SSE) для розділення найкращих рішень у своєму класі. Проєктуйте автоматизоване налаштування тунелів через API, спільну ідентичність SAML/IdP та єдину телеметрію SIEM незалежно від кількості постачальників.'
        },
        {
          title: 'Наскрізна спостережуваність (DEM / ThousandEyes)',
          detail:
            'У SASE взаємне перекладання провини між «мережею», «хмарним POP» і «застосунком SaaS» гальмує розв’язання інцидентів без **Digital Experience Monitoring (DEM)** (наприклад, агентів ThousandEyes, вбудованих у cEdge і на пристроях користувачів), які точно виявляють затримку по кроках: LAN -> ISP -> SSE POP -> SaaS.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'SASE **не є** простою заміною одного продукту «галочкою» — він вимагає **готовності ідентичності (Azure AD/Entra ID/Okta SAML/SCIM)**, **інструментів перевірки стану кінцевих пристроїв (posture)**, **планування PKI/CA** і **поетапного виведення з експлуатації застарілих проксі/PAC ЦОД**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Ніколи не вимикайте застарілі фаєрволи ЦОД чи концентратори віддаленого VPN, доки пілотні хвилі SASE не досягнуть 100% сумісності застосунків, контролю стану ZTNA і паритету SOC SIEM. Тримайте централізовані маршрути виходу SD-WAN через ЦОД активними для швидкого відкату.'
        }
      ],
      cliTitles: [
        'Перевірка вбудованого ThousandEyes / DEM та інтеграції SIG (Simulated evidence)',
        'Контрольний список трасування потоку SASE з урахуванням ідентичності (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): як тунелі SIG, так і вбудований агент DEM/ThousandEyes звітують справний стан, надаючи єдину видимість від LAN філії через POP SSE до застосунків SaaS.',
      troubleshooting: [
        {
          symptom: 'Користувач безперешкодно працює в SaaS із дому через клієнт SSE, але отримує "Access Denied" в офісі філії',
          causes: [
            'Тунель **SIG філії** передає вихідну IP без очікуваної **ідентичності SAML/SCIM або зіставлення IP з користувачем**, активуючи суворіше правило за замовчуванням.',
            'Для вихідної IP філії призначено іншу групу політик, ніж для мобільного клієнта.'
          ],
          resolution: [
            'Перевірте передачу ідентичності (сурогатну автентифікацію SAML, ідентичність тунелю IPsec або правила співіснування мобільного клієнта) у консолі SSE.',
            'Підтвердьте, що пули IP філій і мобільні користувачі зіставлені з однаковими групами політик AD/Entra ID.'
          ]
        },
        {
          symptom: 'Періодичне сповільнення SaaS у філіях із SASE за відсутності помилок на каналах WAN',
          causes: [
            'Неоптимальне **керування geo-DNS** спрямувало філію до віддаленого хмарного POP SSE або віддаленого ЦОД SaaS.',
            'Планове обслуговування хмарного POP або перевантаження пірингу вищестоящого провайдера.'
          ],
          resolution: [
            'Використайте візуалізацію шляху **DEM/ThousandEyes**, щоб ізолювати, який перехід (ISP філії, POP SSE чи CDN SaaS) додає RTT/втрати.',
            'Переприв’яжіть тунель SIG до ближчого справного POP SSE.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: План трансформації застарілої мережі MPLS + проксі ЦОД у цільову архітектуру SASE',
        objectives: [
          'Узгодити SD-WAN, IdP, сервіси SSE, ZTNA і DEM у поетапну трансформацію з 3 хвиль'
        ],
        steps: [
          'Проінвентаризуйте наявні компоненти: маршрутизатори MPLS, проксі ЦОД, концентратори VPN, статичні ACL і трафік SaaS.',
          'Зіставте кожен компонент із його еквівалентом у SASE (`SIG/SWG`, `ZTNA`, `CASB/DLP`, `DNS Security`, `Local DIA`).',
          'Визначте критерії завершення Хвилі 1, що охоплюють синхронізацію ідентичності, логування SIEM, базові показники DEM і готовність до відкату.'
        ]
      },
      interviewQA: [
        {
          q: 'Поясніть SASE простими архітектурними словами: як поєднуються SD-WAN та SSE?',
          a: 'B1-B2: SD-WAN забезпечує найрозумнішу й найшвидшу дорогу до хмари; SSE виконує всі перевірки безпеки на вході до хмари. Деталі Senior: **SD-WAN** оптимізує багатотранспортне підключення (AAR, QoS, IPsec, Cloud OnRamp). **SSE** надає хмарні сервіси безпеки (SWG, CASB, ZTNA, FWaaS, DLP, DNS Security). Разом вони застосовують узгоджену політику Zero-Trust до філій, віддалених працівників і хмарних застосунків.'
        },
        {
          q: 'Чому ZTNA вважається безпечнішим за традиційний корпоративний VPN віддаленого доступу?',
          a: 'B1-B2: Класичний VPN пускає вас усередину всієї офісної мережі; ZTNA відкриває лише той конкретний застосунок, яким вам дозволено користуватися. Деталі Senior: Застарілий повнотунельний VPN розширює мережеву досяжність L3 (збільшуючи радіус горизонтального переміщення). **ZTNA** безперервно перевіряє ідентичність користувача + стан пристрою та надає **доступ рівня L7 до окремих застосунків** через хмару SSE без жодного відкритого вхідного порту.'
        },
        {
          q: 'Яка найбільша прогалина у видимості виникає в SASE без Digital Experience Monitoring (DEM)?',
          a: 'B1-B2: Ви не можете легко визначити, чи гальмування спричинене інтернетом в офісі, хмарою безпеки чи самим застосунком. Деталі Senior: Оскільки SASE додає хмарний вузол інспекції SSE між філією та SaaS, класичні лічильники інтерфейсів маршрутизатора виглядають чистими під час проблем із пірингом чи POP. Вбудований **DEM (ThousandEyes)** дає докази затримки та втрат по кожному переходу через усі три домени.'
        },
        {
          q: 'Порівняйте моновендорний SASE та двовендорний SASE (best-of-breed) для глобального підприємства.',
          a: 'B1-B2: Один постачальник простіший в управлінні та закупівлі; два постачальники дозволяють обрати найсильніший інструмент у кожній сфері. Деталі Senior: Моновендорний (Catalyst SD-WAN + Cisco Secure Access) спрощує оркестрацію, ліцензування та відповідальність TAC. Двовендорний (Catalyst SD-WAN + Zscaler/Netskope) додає операційні передачі під час збоїв, але зберігає організаційне розмежування між мережевою командою та командою безпеки.'
        }
      ]
    },
    {
      title: 'Firmowa architektura SASE — połączenie SD-WAN Edge z chmurowymi usługami bezpieczeństwa',
      designBrief:
        'Połącz funkcje sieciowe Cisco Catalyst SD-WAN z chmurowymi zabezpieczeniami SSE (SWG, CASB, ZTNA, FWaaS, DLP, DNS Security) w spójną architekturę SASE dla oddziałów, pracowników zdalnych i obciążeń w wielu chmurach.',
      overview:
        '**Secure Access Service Edge (SASE)** łączy **łączność WAN (SD-WAN)** oraz **usługi bezpieczeństwa dostarczane z chmury (SSE: SWG, CASB, ZTNA, FWaaS, DLP, DNS Security)** w jedną architekturę opartą na tożsamości. Zamiast traktować oddziały, laptopy pracowników zdalnych i chmurowe VPC jako rozłączne sieci o niespójnych regułach zapór, SASE stosuje **jedną zunifikowaną płaszczyznę polityk** najbliżej każdego użytkownika.',
      keyConcepts: [
        {
          term: 'SD-WAN + SSE = konwergencja SASE',
          detail:
            'SD-WAN zapewnia optymalne sterowanie wieloma łączami, AAR, QoS i szyfrowane struktury site-to-site/cloud. SSE dostarcza elastyczne **SWG (web proxy/TLS)**, **DNS Security**, **CASB (kontrola shadow IT w SaaS)**, **DLP (ochrona przed wyciekiem danych)**, **FWaaS** oraz **ZTNA (pośredniczony dostęp do aplikacji zamiast starszego VPN)**.'
        },
        {
          term: 'Spójna polityka dla oddziałów i użytkowników mobilnych',
          detail:
            'Laptop w warszawskim oddziale (przez SD-WAN -> POP SIG) i ten sam laptop w domowej kawiarni (przez klienta Zero-Trust -> najbliższy POP) otrzymują **identyczną politykę bezpieczeństwa opartą na tożsamości, inspekcję TLS i reguły DLP** — eliminując martwe pola ochrony.'
        },
        {
          term: 'ZTNA vs tradycyjny zdalny VPN z pełnym tunelem',
          detail:
            'Tradycyjny VPN wprowadza użytkowników zdalnych do szerokiej podsieci firmowej (duże ryzyko ruchu bocznego). **ZTNA** pośredniczy w **dostępie do konkretnych aplikacji po weryfikacji tożsamości i stanu urządzenia** przez chmurę SSE — nigdy nie wystawiając sieci wewnętrznych bezpośrednio punktom końcowym.'
        }
      ],
      architectureDetails: [
        {
          title: 'Realia SASE jednego dostawcy vs dwóch dostawców',
          detail:
            'Duże przedsiębiorstwa często wdrażają **SASE jednego dostawcy** (Catalyst SD-WAN + Cisco Secure Access) dla uproszczenia wsparcia i licencjonowania LUB **SASE dwóch dostawców** (Catalyst SD-WAN + Zscaler/Palo Alto/Netskope SSE) dla doboru najlepszych narzędzi w każdej klasie. Niezależnie od liczby dostawców projektuj automatyczną aprowizację tuneli przez API, wspólną tożsamość SAML/IdP i zunifikowaną telemetrię SIEM.'
        },
        {
          title: 'Obserwowalność end-to-end (DEM / ThousandEyes)',
          detail:
            'W SASE przerzucanie winy między „siecią”, „chmurowym POP” a „aplikacją SaaS” blokuje rozwiązywanie incydentów bez **Digital Experience Monitoring (DEM)** (np. agentów ThousandEyes wbudowanych w cEdge i na urządzeniach użytkowników), które wskazują opóźnienia krok po kroku: LAN -> ISP -> SSE POP -> SaaS.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'SASE **nie** jest prostą wymianą pojedynczego pudełka — wymaga **gotowości tożsamości (Azure AD/Entra ID/Okta SAML/SCIM)**, **narzędzi oceny stanu urządzeń końcowych (posture)**, **planowania PKI/CA** oraz **etapowego wygaszania starszych proxy i plików PAC w DC**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Nigdy nie wycofuj starszych zapór DC ani koncentratorów zdalnego VPN, dopóki fale pilotażowe SASE nie osiągną 100% zgodności aplikacji, egzekwowania posture ZTNA i parytetu SOC SIEM. Utrzymuj scentralizowane trasy wyjściowe SD-WAN przez DC jako szybki powrót.'
        }
      ],
      cliTitles: [
        'Weryfikacja wbudowanego ThousandEyes / DEM oraz integracji SIG (Simulated evidence)',
        'Lista kontrolna śledzenia przepływu SASE świadomego tożsamości (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zarówno tunele SIG, jak i wbudowany agent DEM/ThousandEyes raportują zdrowy status, zapewniając jednolitą widoczność od LAN oddziału przez POP SSE aż do aplikacji SaaS.',
      troubleshooting: [
        {
          symptom: 'Użytkownik korzysta z SaaS bez problemu w domu przez klienta SSE, ale w biurze oddziału dostaje "Access Denied"',
          causes: [
            'Oddziałowy **tunel SIG** przekazuje adres źródłowy bez oczekiwanej **tożsamości SAML/SCIM lub mapowania IP-użytkownik**, uruchamiając surowszą regułę domyślną.',
            'Inna grupa polityk przypisana do wyjściowego IP oddziału niż do klienta mobilnego.'
          ],
          resolution: [
            'Zweryfikuj wstrzykiwanie tożsamości (surogat SAML, tożsamość tunelu IPsec lub reguły współistnienia klienta mobilnego) w konsoli SSE.',
            'Potwierdź, że pule IP oddziałów i użytkownicy mobilni mapują się na identyczne grupy polityk AD/Entra ID.'
          ]
        },
        {
          symptom: 'Okresowo powolne działanie SaaS zgłaszane w oddziałach z SASE bez błędów na łączach WAN',
          causes: [
            'Nieoptymalne **sterowanie geo-DNS** skierowało oddział do odległego chmurowego POP SSE lub odległego centrum danych SaaS.',
            'Prace serwisowe chmurowego POP lub przeciążenie peeringu u dostawcy nadrzędnego.'
          ],
          resolution: [
            'Użyj wizualizacji ścieżki **DEM/ThousandEyes**, aby wyizolować, który skok (ISP oddziału, POP SSE czy CDN SaaS) dodaje RTT/straty.',
            'Przepnij tunel SIG do bliższego zdrowego POP SSE.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odwzorowanie starszej sieci MPLS + proxy DC na docelową architekturę SASE',
        objectives: [
          'Połączyć SD-WAN, IdP, usługi SSE, ZTNA i DEM w 3-falową transformację etapową'
        ],
        steps: [
          'Zinwentaryzuj istniejące elementy: routery MPLS, proxy DC, koncentratory VPN, statyczne ACL i ruch SaaS.',
          'Przypisz każdy element do jego odpowiednika SASE (`SIG/SWG`, `ZTNA`, `CASB/DLP`, `DNS Security`, `Local DIA`).',
          'Określ kryteria wyjścia dla Fali 1 obejmujące synchronizację tożsamości, logowanie SIEM, linie bazowe DEM i gotowość do wycofania.'
        ]
      },
      interviewQA: [
        {
          q: 'Wyjaśnij SASE w prostych kategoriach architektonicznych: jak łączą się SD-WAN i SSE?',
          a: 'B1-B2: SD-WAN zapewnia najmądrzejszą i najszybszą drogę do chmury; SSE wykonuje wszystkie kontrole bezpieczeństwa u drzwi chmury. Szczegóły Senior: **SD-WAN** optymalizuje łączność wielotransportową (AAR, QoS, IPsec, Cloud OnRamp). **SSE** dostarcza chmurowe usługi bezpieczeństwa (SWG, CASB, ZTNA, FWaaS, DLP, DNS Security). Razem egzekwują spójną politykę Zero-Trust dla oddziałów, pracowników zdalnych i aplikacji chmurowych.'
        },
        {
          q: 'Dlaczego ZTNA uważa się za bezpieczniejsze niż tradycyjny firmowy VPN zdalnego dostępu?',
          a: 'B1-B2: Klasyczny VPN wpuszcza Cię do całej sieci biurowej; ZTNA otwiera wyłącznie tę jedną aplikację, której wolno Ci używać. Szczegóły Senior: Starszy VPN z pełnym tunelem rozszerza osiągalność sieciową L3 (zwiększając pole rażenia ruchu bocznego). **ZTNA** stale weryfikuje tożsamość użytkownika + stan urządzenia i pośredniczy w **dostępie L7 per aplikacja** przez chmurę SSE bez wystawiania żadnych portów przychodzących.'
        },
        {
          q: 'Jaka jest największa luka widoczności w SASE bez Digital Experience Monitoring (DEM)?',
          a: 'B1-B2: Nie da się łatwo ustalić, czy spowolnienie wynika z internetu w biurze, chmury bezpieczeństwa czy samej aplikacji. Szczegóły Senior: Ponieważ SASE dodaje chmurowy przeskok inspekcji SSE między oddziałem a SaaS, klasyczne liczniki interfejsów routera wyglądają czysto podczas problemów z peeringiem lub POP. Wbudowany **DEM (ThousandEyes)** dostarcza dowodów opóźnień i strat na każdym skoku przez wszystkie trzy domeny.'
        },
        {
          q: 'Porównaj SASE jednego dostawcy i SASE dwóch dostawców (best-of-breed) dla globalnego przedsiębiorstwa.',
          a: 'B1-B2: Jeden dostawca jest prostszy w zarządzaniu i zakupie; dwóch dostawców pozwala wybrać najsilniejsze narzędzie w każdym obszarze. Szczegóły Senior: Jednolity dostawca (Catalyst SD-WAN + Cisco Secure Access) upraszcza orkiestrację, licencjonowanie i odpowiedzialność TAC. Układ dwóch dostawców (Catalyst SD-WAN + Zscaler/Netskope) dodaje przekazania operacyjne podczas awarii, ale zachowuje rozdział organizacyjny między zespołami sieci i bezpieczeństwa.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-sec-ot-plant-segmentation
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-ot-plant-segmentation',
    {
      title: 'Безпека промислових і виробничих SD-WAN — зони Purdue, VPN для OT і відмовобезпечні правила DIA',
      designBrief:
        'Спроєктуйте Catalyst SD-WAN для фабрик і промислових підприємств, узгодивши сервісні VPN із зонами моделі Purdue (рівні 0–3.5 DMZ), забезпечивши сувору ізоляцію IT/OT через ZBFW, відсутність прямого DIA для OT і безперервну безпечну роботу виробництва при відмові.',
      overview:
        'Підключення заводів через SD-WAN відкриває мережу для застарілих **ПЛК (PLC), HMI, історичних серверів і контролерів SCADA** — пристроїв, які часто працюють на непатчених прошивках Windows/RTOS і не витримують затримок перезавантаження або програм-вимагачів. Узгодження **сервісних VPN + ZBFW + політик топології** SD-WAN із **моделлю Purdue (ISA-95 / IEC 62443)** гарантує сувору сегментацію IT/OT, **нульовий прямий вихід OT в інтернет** і передбачувану безперервність виробництва.',
      keyConcepts: [
        {
          term: 'Зіставлення моделі Purdue із сервісними VPN SD-WAN',
          detail:
            'Чітко розділіть трафік фабрики між окремими оверлейними VRF: **`VPN 10` (IT/корпоративний офіс)**, **`VPN 20` (гості/підрядники)**, **`VPN 35` (промислова DMZ / джамп-хости / дзеркала оновлень)** та **`VPN 40` (виробничий цех OT — рівні L1/L2/L3 SCADA/PLC)**. Жодного прямого обміну маршрутами між `VPN 10` і `VPN 40`!'
        },
        {
          term: 'Заборона прямого DIA для OT VPN (`VPN 40`)',
          detail:
            'Пристрої OT на виробництві **НІКОЛИ** не повинні отримувати маршрут NAT/DIA `0.0.0.0/0`. Усе віддалене обслуговування постачальниками, оновлення прошивок і телеметрія проходять через джамп-хости **промислової DMZ (`VPN 35`)** з MFA, записом сеансів і суворою інспекцією фаєрволу.'
        },
        {
          term: 'Детермінована топологія та ізоляція між філіями',
          detail:
            'Використовуйте централізовану **політику керування OMP**, щоб заводські вузли `VPN 40` обмінювалися даними **лише** з авторизованими центральними концентраторами / істориками ЦОД OT (топологія hub-and-spoke) — це не дає програмі-вимагачу на Заводі А поширитися напряму на Завод Б.'
        }
      ],
      architectureDetails: [
        {
          title: 'Політика ZBFW IT/OT та гігієна промислових протоколів',
          detail:
            'Між `ZONE_OT` та `ZONE_IDMZ` дозволяйте **лише явні потоки host-to-host на конкретні порти** (наприклад, OPC-UA `4840`, синхронізація історичних даних, SFTP). Ніколи не використовуйте широкі пари зон `permit ip any any` між IT і OT і повністю блокуйте з боку OT протоколи SMB (`445`), RDP (`3389`) та прямий вихід в інтернет.'
        },
        {
          title: 'Захист виробництва OT під час оновлень безпеки',
          detail:
            'На промислових cEdge (C8300/IR1800) плануйте оновлення IOS-XE, розгортання сигнатур Snort і зміни політик **виключно у планові вікна зупинки заводу**. Ніколи не застосовуйте агресивні відкидання `strict` AAR або неперевірені рушії UTD у режимі `fail-close` на лініях із живим пульсом ПЛК.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Запуск активних IT-сканерів вразливостей або агресивних зондів NBAR/DPI проти вразливих застарілих промислових ПЛК через щойно з’єднану VPN може **вивести з ладу промислові контролери та зупинити виробничі лінії**! Погоджуйте всі між-VPN політики з інженерами OT заводу перед переключенням.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Підтримуйте **аварійний автономний режим локального виживання / вимикач ізоляції**: у разі центрального IT-інциденту або атаки програм-вимагачів вимкнення експорту `VPN 40` у WAN чи переведення локальних фаєрволів у режим повної заборони дає змогу **локальним лініям L0–L2 продовжувати автономну роботу** безпечно.'
        }
      ],
      cliTitles: [
        'Політика керування OMP: сувора ізоляція OT у топології hub-and-spoke (Simulated evidence)',
        'Перевірка відсутності маршруту DIA за замовчуванням та суворої таблиці OT VPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf 40 0.0.0.0` підтверджує відсутність інтернет-маршруту за замовчуванням всередині OT VPN, а `CP_OT_HUB_ONLY` блокує прямий обмін маршрутами між Заводом А і Заводом Б для стримування горизонтального поширення програм-вимагачів.',
      troubleshooting: [
        {
          symptom: 'Аудит стримування програм-вимагачів фіксує, що підмережа ПЛК Заводу А може напряму пінгувати підмережу ПЛК Заводу Б',
          causes: [
            'Типова **повнозв’язна топологія** SD-WAN розповсюджує маршрути `VPN 40` безпосередньо між усіма заводами.',
            'Відсутня централізована `control-policy`, яка обмежує `VPN 40` топологією hub-and-spoke.'
          ],
          resolution: [
            'Застосуйте `CP_OT_HUB_ONLY` у вихідному напрямку до `SL_PLANTS`, щоб заводи бачили лише центральні `SL_OT_DC_HUBS`.',
            'Перевірте командою `show ip route vrf 40`, що префікси сусідніх заводів зникли з таблиць FIB периферійних вузлів.'
          ]
        },
        {
          symptom: 'Підрядник з обслуговування заводу просить тимчасовий прямий доступ до інтернету у `VPN 40` для оновлення HMI',
          causes: [
            'Відсутність захищеного сервера підготовки патчів у **промисловій DMZ (`VPN 35`)** або налагодженого процесу доступу через джамп-хост постачальника.',
            'Операційне спрощення в обхід сегментації IEC 62443 / Purdue.'
          ],
          resolution: [
            '**Відмовте в прямому DIA для `VPN 40`.** Спрямуйте доступ підрядника через джамп-хост `VPN 35` IDMZ із MFA та просканований офлайн-репозиторій патчів.',
            'Формально задокументуйте ризик винятку, якщо запит подається під час аварійного простою.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєкт промислової SD-WAN, узгоджений із моделлю Purdue',
        objectives: [
          'Чітко зіставити 4 сервісні VPN (`IT`, `Guest`, `IDMZ`, `OT`)',
          'Скласти правила hub-and-spoke ізоляції OMP та ZBFW'
        ],
        steps: [
          'Накресліть виробничу топологію з 2 заводами, показавши `VPN 10`, `VPN 20`, `VPN 35 (IDMZ)` і `VPN 40 (OT)` із центральними концентраторами ЦОД.',
          'Підтвердьте, що `VPN 40` не має маршруту `0.0.0.0/0` і прямих маршрутів OMP між периферійними заводами.',
          'Задокументуйте процедуру аварійного кібер-вимикача, що ізолює Завод А без зупинки локального виробництва на ПЛК.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому промислові мережі OT (`VPN 40`) НІКОЛИ не повинні отримувати прямий інтернет-маршрут DIA в SD-WAN?',
          a: 'B1-B2: Тому що старе заводське обладнання нелегко оновлювати, і воно ніколи не повинно бути відкритим напряму для інтернет-хакерів чи програм-вимагачів. Деталі Senior: ПЛК та HMI працюють на застарілих ОС/прошивках без сучасного EDR. Уся зовнішня телеметрія, підтримка вендорів і патчі мають проходити через контрольований джамп-хост **промислової DMZ (`VPN 35`)** з MFA, записом сеансів і суворими списками дозволених протоколів — ніколи через прямий NAT у `VPN 0`.'
        },
        {
          q: 'Як політика керування OMP не дає програмі-вимагачу перестрибнути напряму з Заводу А на Завод Б?',
          a: 'B1-B2: Вона забороняє заводам спілкуватися напряму й спрямовує все через захищений центральний ЦОД. Деталі Senior: За замовчуванням SD-WAN будує повнозв’язну маршрутизацію між усіма філіями. Застосування **політики керування OMP hub-and-spoke** для `VPN 40` відхиляє маршрути сусідніх заводів, локалізуючи будь-який спалах в межах одного майданчика та зберігаючи інспекцію історика ЦОД на шляху.'
        },
        {
          q: 'Для чого рівень 3.5 моделі Purdue (промислова DMZ) зіставляють з окремою SD-WAN VPN (`VPN 35`)?',
          a: 'B1-B2: Вона слугує шлюзом безпеки між офісними комп’ютерами та верстатами цеху. Деталі Senior: Відокремлення `VPN 35` як від корпоративної IT (`VPN 10`), так і від OT (`VPN 40`) розриває пряму довіру на рівні L3. Потоки даних завершуються на захищених брокерах IDMZ (дзеркалах істориків, джамп-боксах, патч-серверах), які перевіряються суворими правилами ZBFW.'
        },
        {
          q: 'Чому промислова архітектура SD-WAN має підтримувати «острівну живучість» (islanded survivability)?',
          a: 'B1-B2: Щоб цех міг продовжувати випускати продукцію, навіть якщо центральний корпоративний інтернет чи WAN впадуть. Деталі Senior: Виробничі лінії покладаються на локальні ПЛК і контролери рівнів L0–L2. Вимкнення каналів WAN під час корпоративного IT-кіберінциденту (kill-switch) **ніколи** не повинно зупиняти локальні контури безпеки та керування заводом.'
        }
      ]
    },
    {
      title: 'Bezpieczeństwo przemysłowych i produkcyjnych SD-WAN — strefy Purdue, VPN dla OT i bezpieczne reguły DIA na wypadek awarii',
      designBrief:
        'Zaprojektuj Catalyst SD-WAN dla fabryk i zakładów przemysłowych, dopasowując usługowe VPN do stref modelu Purdue (poziomy 0–3.5 DMZ), wymuszając ścisłą izolację IT/OT przez ZBFW, brak bezpośredniego DIA dla OT i bezpieczną ciągłość produkcji w razie awarii.',
      overview:
        'Podłączanie fabryk przez SD-WAN naraża starsze **sterowniki PLC, panele HMI, serwery historyczne i kontrolery SCADA** — urządzenia często działające na niełatanych systemach Windows/RTOS, które nie tolerują opóźnień restartu ani ransomware. Dopasowanie **usługowych VPN + ZBFW + polityk topologii** SD-WAN do **modelu Purdue (ISA-95 / IEC 62443)** gwarantuje ścisłą segmentację IT/OT, **zero bezpośredniej ekspozycji OT na internet** i przewidywalną ciągłość zakładu.',
      keyConcepts: [
        {
          term: 'Mapowanie modelu Purdue -> SD-WAN VPN',
          detail:
            'Rozdziel ruch fabryki na odrębne VRF nakładki: **`VPN 10` (IT/biuro korporacyjne)**, **`VPN 20` (goście/wykonawcy)**, **`VPN 35` (przemysłowa strefa DMZ / hosty przesiadkowe / serwery łatek)** oraz **`VPN 40` (hala produkcyjna OT — poziomy L1/L2/L3 SCADA/PLC)**. Zero bezpośredniego wycieku tras między `VPN 10` i `VPN 40`!'
        },
        {
          term: 'Zakaz bezpośredniego DIA dla OT VPN (`VPN 40`)',
          detail:
            'Urządzenia OT na hali produkcyjnej **NIGDY** nie mogą otrzymywać trasy NAT/DIA `0.0.0.0/0`. Wszelka zdalna konserwacja dostawców, aktualizacje firmware i telemetria przechodzą przez hosty przesiadkowe w **przemysłowej strefie DMZ (`VPN 35`)** z MFA, nagrywaniem sesji i ścisłą inspekcją zapory.'
        },
        {
          term: 'Deterministyczna topologia i izolacja między oddziałami',
          detail:
            'Stosuj scentralizowaną **politykę sterowania OMP**, aby fabryki w `VPN 40` komunikowały się **wyłącznie** z autoryzowanymi centralnymi koncentratorami / serwerami historycznymi OT DC (topologia hub-and-spoke) — co uniemożliwia ransomware z Fabryki A bezpośrednie rozprzestrzenienie się na Fabrykę B.'
        }
      ],
      architectureDetails: [
        {
          title: 'Polityka ZBFW IT/OT i higiena protokołów przemysłowych',
          detail:
            'Między `ZONE_OT` a `ZONE_IDMZ` zezwalaj **wyłącznie na jawne przepływy host-do-hosta na konkretnych portach** (np. OPC-UA `4840`, synchronizacja historyka, SFTP). Nigdy nie stosuj szerokich par stref `permit ip any any` między IT a OT i całkowicie blokuj z OT protokoły SMB (`445`), RDP (`3389`) oraz bezpośredni ruch wychodzący do internetu.'
        },
        {
          title: 'Ochrona produkcji OT podczas aktualizacji bezpieczeństwa',
          detail:
            'Na przemysłowych cEdge (C8300/IR1800) planuj aktualizacje IOS-XE, wypychanie sygnatur Snort i zmiany polityk **wyłącznie w zaplanowanych oknach postoju zakładu**. Nigdy nie wdrażaj agresywnych odrzuceń `strict` AAR ani niezweryfikowanych silników UTD w trybie `fail-close` na linii z aktywnymi sygnałami heartbeat PLC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Uruchomienie aktywnych skanerów podatności IT lub agresywnych sond NBAR/DPI przeciwko wrażliwym starszym sterownikom PLC przez nowo spięty VPN może **zawiesić kontrolery przemysłowe i zatrzymać linie produkcyjne**! Zweryfikuj wszystkie polityki między-VPN z inżynierami OT zakładu przed przełączeniem.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj **awaryjny wyłącznik / tryb lokalnego przetrwania w izolacji**: w razie centralnego incydentu IT lub ataku ransomware odłączenie eksportu `VPN 40` do WAN lub przełączenie lokalnych zapór na blokadę wszystkiego pozwala **lokalnym liniom produkcyjnym L0–L2 bezpiecznie pracować w trybie wyspowym**.'
        }
      ],
      cliTitles: [
        'Polityka sterowania OMP: ścisła izolacja OT w topologii hub-and-spoke (Simulated evidence)',
        'Weryfikacja braku domyślnej trasy DIA i ścisłej tabeli OT VPN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf 40 0.0.0.0` potwierdza brak domyślnej trasy internetowej wewnątrz OT VPN, a `CP_OT_HUB_ONLY` blokuje bezpośrednią wymianę tras między Fabryką A i Fabryką B w celu ograniczenia bocznego rozprzestrzeniania ransomware.',
      troubleshooting: [
        {
          symptom: 'Audyt izolacji ransomware wykazuje, że podsieć PLC Fabryki A może bezpośrednio pingować podsieć PLC Fabryki B',
          causes: [
            'Domyślna **topologia pełnej siatki** SD-WAN rozprowadza trasy `VPN 40` bezpośrednio między wszystkimi fabrykami.',
            'Brak scentralizowanej `control-policy` ograniczającej `VPN 40` do modelu hub-and-spoke.'
          ],
          resolution: [
            'Zastosuj `CP_OT_HUB_ONLY` w kierunku wychodzącym do `SL_PLANTS`, aby fabryki uczyły się wyłącznie tras centralnych `SL_OT_DC_HUBS`.',
            'Sprawdź przez `show ip route vrf 40`, czy prefiksy sąsiednich fabryk zniknęły z tablic FIB oddziałów.'
          ]
        },
        {
          symptom: 'Zewnętrzny serwisant zakładu prosi o tymczasowy bezpośredni internet w `VPN 40`, aby załatać panel HMI',
          causes: [
            'Brak utwardzonego serwera dystrybucji łatek w **przemysłowej strefie DMZ (`VPN 35`)** lub procedury dostępu przez host przesiadkowy.',
            'Skrót operacyjny omijający segmentację IEC 62443 / Purdue.'
          ],
          resolution: [
            '**Odmów bezpośredniego DIA w `VPN 40`.** Skieruj dostęp dostawcy przez host przesiadkowy `VPN 35` IDMZ z MFA oraz przeskanowane repozytorium łatek offline.',
            'Formalnie udokumentuj ryzyko wyjątku, jeśli taki wniosek pojawi się podczas awaryjnego przestoju.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt przemysłowej sieci SD-WAN zgodnej z modelem Purdue',
        objectives: [
          'Przejrzyście odwzorować 4 usługowe VPN (`IT`, `Guest`, `IDMZ`, `OT`)',
          'Opracować reguły izolacji hub-and-spoke OMP oraz ZBFW'
        ],
        steps: [
          'Narysuj topologię produkcyjną z 2 fabrykami pokazującą `VPN 10`, `VPN 20`, `VPN 35 (IDMZ)` i `VPN 40 (OT)` wraz z centralnymi koncentratorami DC.',
          'Potwierdź, że `VPN 40` nie ma żadnej trasy `0.0.0.0/0` ani bezpośrednich tras OMP między fabrykami.',
          'Udokumentuj procedurę awaryjnego wyłącznika cybernetycznego izolującego Fabrykę A bez zatrzymywania lokalnej produkcji PLC.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przemysłowe sieci OT (`VPN 40`) NIGDY nie mogą otrzymywać bezpośredniej trasy internetowej DIA w SD-WAN?',
          a: 'B1-B2: Ponieważ stare maszyny fabryczne trudno łatać i nie mogą być wystawione bezpośrednio na hakerów z internetu ani ransomware. Szczegóły Senior: Sterowniki PLC/HMI działają na starszych OS/firmware bez nowoczesnego EDR. Cała zewnętrzna telemetria, wsparcie dostawców i łatki muszą przechodzić przez zaudytowany host przesiadkowy **przemysłowej strefy DMZ (`VPN 35`)** z MFA, nagrywaniem sesji i ścisłą białą listą protokołów — nigdy przez bezpośredni NAT w `VPN 0`.'
        },
        {
          q: 'Jak polityka sterowania OMP powstrzymuje ransomware przed przeskoczeniem bezpośrednio z Fabryki A do Fabryki B?',
          a: 'B1-B2: Uniemożliwia fabrykom bezpośrednią rozmowę między sobą i kieruje wszystko przez chronione centralne centrum danych. Szczegóły Senior: SD-WAN domyślnie buduje routing pełnej siatki między oddziałami. Zastosowanie **polityki sterowania OMP hub-and-spoke** dla `VPN 40` odrzuca trasy sąsiednich fabryk, zamykając ewentualny incydent w obrębie jednego zakładu i utrzymując inspekcję serwerów DC na ścieżce.'
        },
        {
          q: 'Jaki jest cel przypisania poziomu 3.5 modelu Purdue (przemysłowej strefy DMZ) do osobnej SD-WAN VPN (`VPN 35`)?',
          a: 'B1-B2: Działa jak śluza bezpieczeństwa między komputerami biurowymi a maszynami na hali produkcyjnej. Szczegóły Senior: Oddzielenie `VPN 35` zarówno od firmowego IT (`VPN 10`), jak i OT (`VPN 40`) zrywa bezpośrednie zaufanie L3. Przepływy danych kończą się na utwardzonych pośrednikach IDMZ (replikach historyków, bastionach, serwerach łatek) kontrolowanych ścisłymi regułami ZBFW.'
        },
        {
          q: 'Dlaczego projekt przemysłowego SD-WAN musi zapewniać „przetrwanie wyspowe” (islanded survivability)?',
          a: 'B1-B2: Aby hala produkcyjna mogła dalej wytwarzać produkty, nawet gdy padnie centralny internet firmowy lub łącze WAN. Szczegóły Senior: Linie produkcyjne polegają na lokalnych sterownikach PLC i kontrolerach poziomów L0–L2. Odłączenie łączy WAN podczas firmowego incydentu IT (kill-switch) **nigdy** nie może zatrzymywać lokalnych pętli sterowania i bezpieczeństwa zakładu.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-sec-pairwise-ipsec-keys
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-pairwise-ipsec-keys',
    {
      title: 'Попарні ключі IPsec і сувора авторизація тунелів для посилення захисту спільних WAN',
      designBrief:
        'Оцініть попарні ключі IPsec, автентифіковане шифрування (`AES-256-GCM`) і політики `restrict` для кольорів тунелів, щоб обмежити наслідки компрометації. Окремо перевірте підтримку на платформі та у вибраному випуску.',
      overview:
        'У попарному режимі (pairwise) кожна пара локального та віддаленого TLOC має спрямовані ключі IPsec. Контролери розповсюджують публічні дані Diffie-Hellman. Кінцеві вузли обчислюють сеансові ключі локально. Розрізняйте встановлення ключів, автентифіковане шифрування та політику, яка дозволяє тунель. Інцидент на кінцевому вузлі все одно вимагає локалізації та перевірки кожного пов’язаного з’єднання.',
      keyConcepts: [
        {
          term: 'Область дії ключів',
          detail:
            'Порівняйте пари TLOC Hub-A до Spoke-1 і Hub-A до Spoke-2. У попарному режимі кожне з’єднання використовує окремі сеансові ключі. Концентратор бере участь в обох. Проінвентаризуйте обидва з’єднання під час інциденту на концентраторі та перевірте узгоджений стан після відновлення.'
        },
        {
          term: 'Посилення захисту за допомогою `AES-256-GCM` та інтервалів зміни ключів',
          detail:
            'Стандартизуйте використання **AEAD `aes-gcm-256`** (поєднана конфіденційність + цілісність в апаратних криптодвигунах) замість застарілого `AES-CBC + SHA1`. Налаштуйте коротші, але безпечні таймери зміни ключів IPsec (типово `86400 s` = 24 год; **4–12 год** у високорегульованих секторах).'
        },
        {
          term: 'Суворе обмеження кольорів (`restrict`)',
          detail:
            'За замовчуванням SD-WAN намагається будувати міжколірні тунелі (наприклад, `mpls -> biz-internet`), якщо вони досяжні. Додавання **`restrict`** у секції `tunnel-interface` примушує будувати тунелі **виключно між однаковими кольорами** (`mpls <-> mpls`, `biz-internet <-> biz-internet`), посилюючи межі WAN від небажаного розкриття.'
        }
      ],
      architectureDetails: [
        {
          title: 'Накладні витрати CPU / площини керування при попарній зміні ключів',
          detail:
            'Попарне формування ключів створює унікальні обміни ключами через площину керування OMP/DTLS для кожної активної пари тунелів. На **гігантських повнозв’язних фабриках (1000+ філій)** це збільшує споживання пам’яті на обмін ключами на vSmart/концентраторах і час початкової збіжності. Топології hub-and-spoke масштабують попарні ключі без жодних труднощів.'
        },
        {
          title: 'Вимкнення несанкціонованих сервісів керування на кольорах WAN',
          detail:
            'На кожному `tunnel-interface` явно вимикайте непотрібні сервіси (`no allow-service sshd`, `no allow-service snmp`, `no allow-service netconf`, залишаючи `allow-service bgp/bfd/omp` лише за потреби). Ніколи не відкривайте CLI-керування маршрутизатором безпосередньо на публічних інтерфейсах DIA `VPN 0`!'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнення `pairwise-keying` створює проблеми під час поетапних міграцій, якщо старіші версії ПЗ vEdge/IOS-XE **не підтримують попарні ключі** — уражені філії непомітно розривають IPsec SA із концентраторами. Переконайтеся у 100% сумісності версій ПЗ усього парку перед глобальним увімкненням попарних ключів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Спочатку розгорніть `pairwise-keying` на виділеній пілотній групі філії та концентратора. Перевірте `show sdwan ipsec pairwise-keys` і відсутність падінь тунелів; вимкніть перемикач у шаблоні безпеки для чистого повернення до стандартних симетричних ключів AES-256-GCM у разі проблем сумісності зі старими платформами.'
        }
      ],
      cliTitles: [
        'Увімкнення попарних ключів IPsec і суворого посилення захисту тунелів (Simulated evidence)',
        'Перевірка попарних IPsec SA та набору шифрів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan ipsec outbound-connections` підтверджує активний `aes-gcm-256` з інтервалом переключення ключів `14400 s`, `show sdwan ipsec pairwise-keys` перелічує унікальні ідентифікатори ключів для кожного сусіда, а `color biz-internet restrict` блокує міжколірні витоки.',
      troubleshooting: [
        {
          symptom: 'Тунелі IPsec філії падають одразу після увімкнення `pairwise-keying` на концентраторі ЦОД',
          causes: [
            'Застаріла версія програмного забезпечення маршрутизатора філії не підтримує узгодження попарних ключів.',
            'Проміжний міжмережевий екран відкидає пакети керування DTLS/OMP із розширеними атрибутами ключів.'
          ],
          resolution: [
            'Перевірте точні версії IOS-XE SD-WAN на всіх філіях (`show version`) за матрицею сумісності попарних ключів Cisco.',
            'Оновіть непідтримувані філії або тимчасово вимкніть `pairwise-keying` на концентраторі до досягнення паритету версій.'
          ]
        },
        {
          symptom: 'Філія втрачає резервний шлях зв’язку після додавання `restrict` до `color mpls` і `color biz-internet`',
          causes: [
            'Віддалений майданчик мав лише `biz-internet`, тоді як у концентратора стався тимчасовий збій на `biz-internet`, і очікувався міжколірний перехід через `mpls`.',
            'У провайдера раніше використовувався непередбачений піринг між MPLS та інтернетом.'
          ],
          resolution: [
            'Переконайтеся, що кожен критичний майданчик має **обидва відповідні кольори** до резервованих концентраторів перед застосуванням `restrict`.',
            'Зніміть `restrict` лише там, де міжколірне мостування транспортів є свідомо затвердженим.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Посилення захисту шаблону спільного транспорту WAN із двома кольорами',
        objectives: [
          'Налаштувати `aes-gcm-256`, `rekey 14400`, `pairwise-keying` і `restrict`',
          'Перевірити доступність сервісів `allow-service` у VPN 0'
        ],
        steps: [
          'Напишіть захищений блок `sdwan security ipsec` + `tunnel-interface` для обох кольорів `mpls` і `biz-internet`.',
          'Перевірте, які саме сервіси залишаються дозволеними (`dhcp`, `dns`, `icmp` за потреби), а які явно заборонені.',
          'Оцініть вплив кількості тунелів при попарних ключах для 200 філій у топології hub-and-spoke проти full-mesh.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку слабкість класичних ключів IPsec у SD-WAN усуває Pairwise Keying?',
          a: 'B1-B2: Класичні ключі використовують спільний секрет між багатьма сусідами; Pairwise Keying надає кожній парі маршрутизаторів власний окремий ключ. Деталі Senior: За застарілих спільних ключів компрометація одного граничного маршрутизатора розкриває спільний ключ, оголошений для трафіку до концентратора. **Pairwise Keying** обчислює унікальні ключі ECDH для кожної пари тунелів (`A <-> B`), обмежуючи потенційну компрометацію одним єдиним тунелем.'
        },
        {
          q: 'Чому `aes-gcm-256` кращий за застарілий `aes-cbc-256 + sha1` на сучасних маршрутизаторах Catalyst 8000?',
          a: 'B1-B2: Він водночас надійніший і швидший, оскільки сучасні чипи виконують шифрування та перевірку цілісності за один крок. Деталі Senior: **AES-GCM** є шифром Authenticated Encryption with Associated Data (AEAD), який усуває окремі накладні витрати HMAC і слабкості старого CBC/SHA1, максимально використовуючи апаратне криптоприскорення на QFP Catalyst 8000.'
        },
        {
          q: 'Що робить ключове слово `restrict` для параметра `color` в SD-WAN?',
          a: 'B1-B2: Воно не дає маршрутизатору намагатися будувати тунелі між різнорідними мережами на кшталт приватного MPLS і публічного інтернету. Деталі Senior: За замовчуванням граничні вузли намагаються будувати повнозв’язні тунелі між будь-якими досяжними парами кольорів. Додавання `color <name> restrict` примушує будувати тунелі суворо між однаковими кольорами (наприклад, `mpls <-> mpls`), запобігаючи небажаному розкриттю маршрутизації через транспортні межі.'
        },
        {
          q: 'Які сервіси керування мають бути вимкнені в `allow-service` на інтерфейсах публічного інтернету (`VPN 0`)?',
          a: 'B1-B2: Вимикайте SSH, SNMP, HTTP і NETCONF з боку публічного інтернету, щоб зловмисники не могли сканувати або підключатися напряму. Деталі Senior: Керуйте cEdge виключно через **внутрішньосмугову VPN керування (VPN 512 / OOB)** або автентифіковані тунелі керування SD-WAN Manager. Встановіть `no allow-service sshd`, `snmp`, `netconf` і `https` на недовірених кольорах `VPN 0`.'
        }
      ]
    },
    {
      title: 'Klucze IPsec dla par i ścisła autoryzacja tuneli dla wzmocnienia ochrony współdzielonych WAN',
      designBrief:
        'Oceń klucze IPsec dla każdej pary, szyfrowanie uwierzytelnione (`AES-256-GCM`) i zasady `restrict` dla kolorów tuneli, aby ograniczyć skutki naruszenia. Sprawdź obsługę na wybranej platformie i w danej wersji.',
      overview:
        'W trybie dla par (pairwise) każda para lokalnego i zdalnego TLOC posiada kierunkowe klucze IPsec. Kontrolery dystrybuują publiczny materiał Diffie-Hellman. Punkty końcowe lokalnie wyliczają klucze sesyjne. Rozróżniaj uzgadnianie kluczy, szyfrowanie uwierzytelnione oraz politykę zezwalającą na tunel. Incydent na punkcie końcowym nadal wymaga izolacji i przeglądu każdej powiązanej relacji.',
      keyConcepts: [
        {
          term: 'Zakres kluczy',
          detail:
            'Porównaj pary TLOC Hub-A do Spoke-1 oraz Hub-A do Spoke-2. W trybie dla par każda relacja używa odrębnych kluczy sesyjnych. Koncentrator uczestniczy w obu. Zinwentaryzuj obie relacje podczas incydentu na koncentratorze i zweryfikuj wynegocjowany stan po odzyskaniu sprawności.'
        },
        {
          term: 'Utwardzanie `AES-256-GCM` i interwału zmiany kluczy',
          detail:
            'Ustandaryzuj **AEAD `aes-gcm-256`** (łączna poufność + integralność w sprzętowych silnikach kryptograficznych) zamiast starszego `AES-CBC + SHA1`. Skonfiguruj krótsze, lecz bezpieczne timery zmiany kluczy IPsec (domyślnie `86400 s` = 24 godz.; **4–12 godz.** w sektorach silnie regulowanych).'
        },
        {
          term: 'Ścisłe ograniczenie kolorów (`restrict`)',
          detail:
            'Domyślnie SD-WAN próbuje zestawiać tunele między różnymi kolorami (np. `mpls -> biz-internet`), jeśli są osiągalne. Dodanie **`restrict`** pod `tunnel-interface` wymusza tunele **wyłącznie między pasującymi kolorami** (`mpls <-> mpls`, `biz-internet <-> biz-internet`) — zabezpieczając granice WAN przed niezamierzoną ekspozycją.'
        }
      ],
      architectureDetails: [
        {
          title: 'Narzut CPU / płaszczyzny sterowania przy zmianie kluczy dla par',
          detail:
            'Kluczowanie dla par generuje unikalne wymiany kluczy w płaszczyźnie sterowania OMP/DTLS dla każdej aktywnej pary tuneli. W **ogromnych sieciach pełnej siatki (1000+ oddziałów)** zwiększa to zużycie pamięci na wymianę kluczy na vSmart/koncentratorach i czas początkowej zbieżności. Topologie hub-and-spoke skalują klucze dla par bez trudu.'
        },
        {
          title: 'Wyłączanie nieautoryzowanych usług sterujących na kolorach WAN',
          detail:
            'Na każdym `tunnel-interface` jawnie wyłącz zbędne usługi (`no allow-service sshd`, `no allow-service snmp`, `no allow-service netconf`, zostawiając `allow-service bgp/bfd/omp` tylko w razie potrzeby). Nigdy nie wystawiaj zarządzania CLI routera bezpośrednio na publicznych interfejsach DIA `VPN 0`!'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włączenie `pairwise-keying` sprawia problemy przy migracjach etapowych, jeśli starsze wersje oprogramowania vEdge/IOS-XE **nie obsługują kluczy dla par** — dotknięte oddziały po cichu zrywają IPsec SA z koncentratorami. Potwierdź 100% zgodności oprogramowania całej floty przed globalnym włączeniem kluczy dla par.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Wdróż `pairwise-keying` najpierw w wydzielonej grupie pilotażowej oddział/koncentrator. Zweryfikuj `show sdwan ipsec pairwise-keys` oraz brak zerwanych tuneli; wyłącz przełącznik w szablonie bezpieczeństwa, aby czysto wrócić do standardowych kluczy symetrycznych AES-256-GCM w razie problemów zgodności na starszych platformach.'
        }
      ],
      cliTitles: [
        'Włączanie kluczy IPsec dla par i ścisłego utwardzania tuneli (Simulated evidence)',
        'Weryfikacja parowych IPsec SA i zestawu szyfrów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan ipsec outbound-connections` potwierdza aktywne `aes-gcm-256` z rekey `14400 s`, `show sdwan ipsec pairwise-keys` wyświetla unikalne identyfikatory kluczy dla każdego sąsiada, a `color biz-internet restrict` blokuje wycieki między kolorami.',
      troubleshooting: [
        {
          symptom: 'Tunele IPsec oddziału padają natychmiast po włączeniu `pairwise-keying` na koncentratorze DC',
          causes: [
            'Starsza wersja oprogramowania routera oddziału nie obsługuje negocjacji kluczy dla par.',
            'Pośrednia zapora odrzuca pakiety sterujące DTLS/OMP przenoszące rozszerzone atrybuty kluczy.'
          ],
          resolution: [
            'Zweryfikuj dokładne wersje IOS-XE SD-WAN we wszystkich oddziałach (`show version`) z macierzą zgodności Cisco dla kluczy parowych.',
            'Zaktualizuj nieobsługiwane oddziały lub tymczasowo wyłącz `pairwise-keying` na koncentratorze do czasu osiągnięcia spójności floty.'
          ]
        },
        {
          symptom: 'Oddział traci zapasową ścieżkę łączności po dodaniu `restrict` do `color mpls` i `color biz-internet`',
          causes: [
            'Zdalna lokalizacja miała tylko `biz-internet`, podczas gdy koncentrator miał chwilową awarię na `biz-internet` i oczekiwano przejścia między kolorami po `mpls`.',
            'Operator miał wcześniej niezamierzony peering MPLS/internet, na którym polegano.'
          ],
          resolution: [
            'Upewnij się, że każda krytyczna lokalizacja posiada **oba pasujące kolory** do redundantnych koncentratorów przed włączeniem `restrict`.',
            'Usuń `restrict` tylko tam, gdzie mostkowanie między różnymi kolorami transportu jest świadomie zatwierdzone.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie szablonu współdzielonego transportu WAN z dwoma kolorami',
        objectives: [
          'Skonfigurować `aes-gcm-256`, `rekey 14400`, `pairwise-keying` i `restrict`',
          'Przeaudytować ekspozycję `allow-service` w VPN 0'
        ],
        steps: [
          'Napisz utwardzony blok `sdwan security ipsec` + `tunnel-interface` dla obu kolorów `mpls` oraz `biz-internet`.',
          'Sprawdź, które dokładnie usługi pozostają dozwolone (`dhcp`, `dns`, opcjonalnie `icmp`), a które są jawnie zablokowane.',
          'Oblicz wpływ na liczbę tuneli przy kluczach dla par dla 200 oddziałów w topologii hub-and-spoke względem pełnej siatki.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaką słabość klasycznych kluczy IPsec SD-WAN eliminuje Pairwise Keying?',
          a: 'B1-B2: Klasyczne klucze dzielą ten sam sekret między wieloma sąsiadami; Pairwise Keying daje każdej parze routerów własny prywatny klucz. Szczegóły Senior: Przy starszych kluczach współdzielonych naruszenie jednego routera brzegowego ujawnia wspólny klucz rozgłaszany dla ruchu do koncentratora. **Pairwise Keying** wyprowadza unikalne klucze ECDH na parę tuneli (`A <-> B`), ograniczając ewentualne naruszenie do jednego tunelu.'
        },
        {
          q: 'Dlaczego `aes-gcm-256` jest preferowane ponad starsze `aes-cbc-256 + sha1` na nowoczesnych routerach Catalyst 8000?',
          a: 'B1-B2: Jest jednocześnie silniejsze i szybsze, bo nowoczesne układy wykonują szyfrowanie i kontrolę integralności w jednym kroku. Szczegóły Senior: **AES-GCM** to szyfr Authenticated Encryption with Associated Data (AEAD), który eliminuje osobny narzut HMAC oraz słabości starszego CBC/SHA1, wykorzystując sprzętową akcelerację kryptograficzną na C8000 QFP.'
        },
        {
          q: 'Co daje słowo kluczowe `restrict` w konfiguracji `color` w SD-WAN?',
          a: 'B1-B2: Zatrzymuje router przed próbami budowania tuneli między niepasującymi sieciami, jak prywatny MPLS i publiczny internet. Szczegóły Senior: Domyślnie routery brzegowe próbują zestawiać tunele w pełnej siatce między każdą osiągalną parą kolorów. Dodanie `color <name> restrict` wymusza tunele wyłącznie między tymi samymi kolorami (np. `mpls <-> mpls`), zapobiegając niezamierzonej ekspozycji routingu przez granice transportów.'
        },
        {
          q: 'Które usługi zarządzania muszą zostać wyłączone pod `allow-service` na interfejsach publicznego internetu (`VPN 0`)?',
          a: 'B1-B2: Wyłącz SSH, SNMP, HTTP i NETCONF od strony publicznego internetu, aby atakujący nie mogli skanować ani logować się bezpośrednio. Szczegóły Senior: Zarządzaj cEdge wyłącznie przez **wewnątrzpasmową VPN zarządzania (VPN 512 / OOB)** lub uwierzytelnione tunele sterowania SD-WAN Manager. Ustaw `no allow-service sshd`, `snmp`, `netconf` i `https` na niezaufanych kolorach `VPN 0`.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-sec-control-hardening
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-control-hardening',
    {
      title: 'Захист площини керування — RBAC, TACACS+/RADIUS, SNMPv3, ключі SSH та доступ за принципом нульової довіри',
      designBrief:
        'Посильте захист площин керування й адміністрування Cisco Catalyst SD-WAN (Manager/vManage, vSmart, vBond, cEdge) за допомогою RBAC із мінімальними привілеями, централізованих TACACS+/RADIUS, SNMPv3 AuthPriv, автентифікації ключами SSH і ротації сертифікатів.',
      overview:
        'Компрометація **Catalyst SD-WAN Manager (vManage)** або **vSmart** дає зловмиснику повну владу над *кожним окремим маршрутизатором філії у світі* — це незрівнянно більший масштаб ураження, ніж втрата одного комутатора! Посилення захисту площини керування й адміністрування впроваджує **доступ із мінімальними привілеями Zero-Trust**, **централізовану підзвітність AAA**, **шифровану телеметрію (SNMPv3 AuthPriv)** і **автоматизоване керування життєвим циклом сертифікатів PKI**.',
      keyConcepts: [
        {
          term: 'RBAC із мінімальними привілеями в SD-WAN Manager',
          detail:
            'Ніколи не давайте всім інженерам права `netadmin`! Розділіть ролі: **Тільки читання / спостерігач NOC** (`basic` + моніторинг), **Оператор політик / експлуатації** (власна група ресурсів, обмежена призначеними `site-list`), та **Аварійний адміністратор безпеки (Break-Glass)** (захищений MFA з аудитом у SIEM).'
        },
        {
          term: 'Централізований TACACS+/RADIUS + локальний аварійний доступ',
          detail:
            'Автентифікуйте всі входи до інтерфейсу Manager, API та CLI cEdge через **Cisco ISE / TACACS+** із **покомандною авторизацією та обліком (accounting)**. Зберігайте один надійний шифрований локальний аварійний обліковий запис виключно на випадок збоїв AAA (облікові дані у сховищі, ніколи не в скриптах).'
        },
        {
          term: 'SNMPv3 AuthPriv і виключно SSHv2 за ключами',
          detail:
            'Повністю відмовтеся від відкритих рядків спільноти **SNMPv1/v2c** та SSH лише за паролем. Вимагайте **SNMPv3 `priv` (SHA-256 + AES-128/256)** і **публічні ключі SSHv2 RSA-4096 / ECDSA**, прив’язані суворо до управлінської `VPN 512` або довірених джамп-хостів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Гігієна сервісних облікових записів API та репозиторії без секретів',
          detail:
            'Конвеєри CI/CD та скрипти Ansible/Python, що звертаються до REST API SD-WAN Manager, повинні використовувати **виділені облікові записи API із мінімальними привілеями** (наприклад, лише читання для аудитів, обмежений запис для шаблонів), короткочасні токени/сеанси, **завжди увімкнену перевірку TLS** і підстановку секретів із Vault/CyberArk.'
        },
        {
          title: 'Сертифікати контролерів і довіра програмного забезпечення',
          detail:
            'Усі тунелі керування DTLS/TLS між cEdge, vBond, vSmart і Manager покладаються на сертифікати X.509, підписані вашим довіреним **Enterprise Root CA / Cisco Automated CA**. Агресивно відстежуйте **термін дії Root CA і сертифікатів контролерів** (сповіщення SIEM за 90/60/30 днів), щоб запобігти загальномережевому збою площини керування.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Під час переведення автентифікації cEdge на `TACACS+` **завжди тримайте відкритим резервний живий сеанс SSH**, доки не переконаєтеся, що свіжий вхід + `enable` + авторизація команд успішно працюють у *новому* терміналі! Помилка в порядку `method-list` AAA миттєво блокує доступ інженерів до віддалених філій.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Оскільки `aaa authentication` налаштовує `group tacacs+ local`, недоступність серверів ISE автоматично перемикає на аварійного локального користувача зі сховища. Якщо помилковий RBAC заблокував доступ до Manager, виконайте відкат через аварійний локальний обліковий запис `admin` у консолі.'
        }
      ],
      cliTitles: [
        'Шаблон посиленого захисту AAA, TACACS+, SNMPv3 та SSHv2 (Simulated evidence)',
        'Перевірка терміну дії сертифікатів керування, AAA та активних сервісів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan certificate installed` показує чинні майбутні дати закінчення терміну дії, `show ip ssh` примушує лише SSHv2, `show control-plane host open-ports` показує нуль слухачів Telnet/HTTP/SNMPv2c, а AAA автентифікує через `TACACS_ISE` із локальним резервом.',
      troubleshooting: [
        {
          symptom: 'Усі входи до CLI філій зависають на 15–30 секунд перед прийняттям локального аварійного пароля',
          causes: [
            'Основний/резервний **сервери TACACS+ недоступні** через управлінську VPN або оверлей, що спричиняє очікування тайм-ауту перед переходом на `local`.',
            'Відсутній вихідний інтерфейс або трафік заблоковано зоною `self` ZBFW / ACL.'
          ],
          resolution: [
            'Перевірте доступність IP ISE командою `ping vrf 512 <ise-ip>` (або корпоративний VRF) і перегляньте `show tacacs`.',
            'Підтвердьте правильну прив’язку source-interface та обережно зменште тайм-аут недоступності (`timeout 5`).'
          ]
        },
        {
          symptom: 'Система моніторингу NMS припиняє опитування маршрутизатора філії після видалення SNMPv2c і переходу на SNMPv3 AuthPriv',
          causes: [
            'У рушії NMS відсутні відповідні алгоритми автентифікації/шифрування **SHA-256 / AES-128** або трафік заблоковано `ACL_NMS_ONLY`.',
            'Не вказана вихідна IP або прив’язка VRF для `snmp-server`.'
          ],
          resolution: [
            'Перевірте точний збіг імені користувача SNMPv3, шифрів auth/priv та вихідної IP NMS у `ACL_NMS_ONLY`.',
            'Перевірте `show snmp group` та `show snmp stats` на наявність помилок розшифрування або автентифікації.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Посилення захисту площини керування SD-WAN і матриця RBAC',
        objectives: [
          'Спроєктувати 3 ролі RBAC із мінімальними привілеями в Manager',
          'Перевірити відкриті порти й контрольний список відповідності SNMPv3/AAA'
        ],
        steps: [
          'Визначте точні дозволи для `NOC_READ_ONLY`, `WAN_OPS_REGIONAL` і `SEC_ADMIN_BREAKGLASS` у SD-WAN Manager.',
          'Складіть 10-пунктовий чекліст захисту, що охоплює SSHv2, SNMPv3 AuthPriv, TACACS+, облікові записи API, NTP, Syslog TLS та сповіщення про термін дії PKI.',
          'Задокументуйте безпечну процедуру переключення з живим сеансом при ввімкненні TACACS+ на віддаленій філії.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому захист SD-WAN Manager (vManage) є ще критичнішим, ніж захист одного окремого маршрутизатора філії?',
          a: 'B1-B2: Тому що той, хто контролює Manager, може миттєво розіслати шкідливі зміни або вимкнути кожну філію всієї компанії. Деталі Senior: SD-WAN Manager володіє глобальними повноваженнями оркестрації щодо шаблонів, централізованих політик і довіри сертифікатів. Компрометація дає змогу влаштувати загальномережеву зупинку або перехоплення трафіку — що вимагає MFA, RBAC із мінімальними привілеями, експорту аудиту в SIEM та ізольованої площини керування.'
        },
        {
          q: 'Навіщо зберігати локальний аварійний обліковий запис (break-glass), навіть якщо TACACS+/ISE розгорнуто глобально?',
          a: 'B1-B2: Щоб інженери все одно могли увійти та полагодити маршрутизатор, якщо центральний сервер входу або мережевий канал вийде з ладу. Деталі Senior: Використання `group tacacs+ local` забезпечує централізований покомандний облік у нормі та зберігає аварійне відновлення під час збоїв ISE — за умови, що аварійний пароль є надійним, унікальним, зберігається у сховищі та аудитується при кожному використанні.'
        },
        {
          q: 'Чому SNMPv1/v2c необхідно повністю замінити на SNMPv3 AuthPriv?',
          a: 'B1-B2: Старі версії SNMP передають паролі та дані мережі відкритим текстом, який легко перехопити. Деталі Senior: Рядки спільноти SNMPv1/v2c передаються нешифрованими (легко перехопити чи підробити). **SNMPv3 AuthPriv** додає криптографічну автентифікацію повідомлень (SHA-256) і шифрування корисного навантаження (AES-128/256), а також суворе обмеження ACL до авторизованих IP NMS.'
        },
        {
          q: 'Що станеться в усій фабриці SD-WAN, якщо термін дії сертифіката Root CA контролерів непомітно мине?',
          a: 'B1-B2: Усі маршрутизатори втратять довіру до контролерів і припинять приймати оновлення маршрутів або політик. Деталі Senior: Кожен тунель керування DTLS/TLS між cEdge, vBond, vSmart і Manager перевіряє термін дії сертифіката X.509. Прострочення спричиняє крах площини керування (хоча площина даних може тимчасово вижити до завершення Graceful Restart). Автоматизуйте моніторинг терміну дії PKI за 90/60/30 днів.'
        }
      ]
    },
    {
      title: 'Ochrona płaszczyzny sterowania — RBAC, TACACS+/RADIUS, SNMPv3, klucze SSH i dostęp według zasady zerowego zaufania',
      designBrief:
        'Wzmocnij ochronę płaszczyzn sterowania i zarządzania Cisco Catalyst SD-WAN (Manager/vManage, vSmart, vBond, cEdge) za pomocą RBAC o minimalnych uprawnieniach, centralnych TACACS+/RADIUS, SNMPv3 AuthPriv, uwierzytelniania kluczami SSH i rotacji certyfikatów.',
      overview:
        'Przejęcie **Catalyst SD-WAN Manager (vManage)** lub **vSmart** daje atakującemu pełną władzę nad *każdym pojedynczym routerem oddziału na świecie* — to znacznie większe pole rażenia niż utrata jednego przełącznika! Utwardzanie płaszczyzny sterowania i zarządzania wymusza **dostęp Zero-Trust o minimalnych uprawnieniach**, **scentralizowaną rozliczalność AAA**, **szyfrowaną telemetrię (SNMPv3 AuthPriv)** i **zautomatyzowane zarządzanie cyklem życia certyfikatów PKI**.',
      keyConcepts: [
        {
          term: 'RBAC o minimalnych uprawnieniach w SD-WAN Manager',
          detail:
            'Nigdy nie dawaj wszystkim inżynierom uprawnień `netadmin`! Rozdziel role: **Tylko odczyt / obserwator NOC** (`basic` + monitoring), **Operator polityk / operacji** (własna grupa zasobów ograniczona do przypisanych `site-list`) oraz **Awaryjny administrator bezpieczeństwa (Break-Glass)** (chroniony MFA i audytowany w SIEM).'
        },
        {
          term: 'Scentralizowany TACACS+/RADIUS + lokalne konto awaryjne',
          detail:
            'Uwierzytelniaj wszystkie logowania do interfejsu Manager, API i CLI cEdge przez **Cisco ISE / TACACS+** z **autoryzacją i rozliczaniem (accounting) na poziomie poleceń**. Zachowaj jedno silne, szyfrowane lokalne konto awaryjne wyłącznie na wypadek awarii AAA (poświadczenia w sejfie, nigdy w skryptach).'
        },
        {
          term: 'SNMPv3 AuthPriv i wyłącznie SSHv2 oparte na kluczach',
          detail:
            'Wyeliminuj jawnotekstowe ciągi społeczności **SNMPv1/v2c** oraz SSH oparte na samym haśle. Wymagaj **SNMPv3 `priv` (SHA-256 + AES-128/256)** oraz **kluczy publicznych SSHv2 RSA-4096 / ECDSA** powiązanych ściśle z zarządzającą `VPN 512` lub zaufanymi hostami przesiadkowymi.'
        }
      ],
      architectureDetails: [
        {
          title: 'Higiena kont serwisowych API i repozytoria bez sekretów',
          detail:
            'Potoki CI/CD oraz skrypty Ansible/Python odpytujące REST API SD-WAN Manager muszą korzystać z **dedykowanych kont API o minimalnych uprawnieniach** (np. tylko odczyt do audytów, ograniczony zapis dla szablonów), krótkotrwałych tokenów/sesji, **zawsze włączonej weryfikacji TLS** i wstrzykiwania sekretów z Vault/CyberArk.'
        },
        {
          title: 'Certyfikaty kontrolerów i zaufanie oprogramowania',
          detail:
            'Wszystkie tunele sterujące DTLS/TLS między cEdge, vBond, vSmart i Manager polegają na certyfikatach X.509 podpisanych przez zaufany **Enterprise Root CA / Cisco Automated CA**. Agresywnie śledź **wygasanie Root CA i certyfikatów kontrolerów** (alerty SIEM na 90/60/30 dni), aby zapobiec awarii płaszczyzny sterowania w całej sieci.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Podczas przełączania uwierzytelniania cEdge na `TACACS+` **zawsze utrzymuj otwartą zapasową żywą sesję SSH**, dopóki nie potwierdzisz, że nowe logowanie + `enable` + autoryzacja poleceń działają poprawnie w *nowym* terminalu! Literówka w kolejności `method-list` AAA natychmiast blokuje inżynierom dostęp do zdalnych oddziałów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Ponieważ `aaa authentication` konfiguruje `group tacacs+ local`, nieosiągalność serwerów ISE automatycznie przełącza na lokalne konto awaryjne z sejfu. Jeśli błędnie skonfigurowany RBAC zablokuje dostęp do Managera, wycofaj zmianę przez lokalne konto `admin` z sejfu w konsoli.'
        }
      ],
      cliTitles: [
        'Utwardzony szablon AAA, TACACS+, SNMPv3 i SSHv2 (Simulated evidence)',
        'Weryfikacja ważności certyfikatów sterowania, AAA i aktywnych usług (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan certificate installed` wykazuje ważne przyszłe daty wygaśnięcia, `show ip ssh` wymusza wyłącznie SSHv2, `show control-plane host open-ports` pokazuje zero nasłuchów Telnet/HTTP/SNMPv2c, a AAA uwierzytelnia w `TACACS_ISE` z lokalnym zapasem.',
      troubleshooting: [
        {
          symptom: 'Wszystkie logowania CLI do oddziału wiszą przez 15–30 sekund przed przyjęciem lokalnego hasła awaryjnego',
          causes: [
            'Główny/zapasowy **serwery TACACS+ są nieosiągalne** przez VPN zarządzania lub nakładkę, co wymusza oczekiwanie na limit czasu przed przejściem na `local`.',
            'Brak interfejsu źródłowego lub blokada przez strefę `self` ZBFW / ACL.'
          ],
          resolution: [
            'Sprawdź osiągalność IP ISE poleceniem `ping vrf 512 <ise-ip>` (lub firmowego VRF) i zweryfikuj `show tacacs`.',
            'Potwierdź poprawne powiązanie interfejsu źródłowego i ostrożnie zmniejsz limit czasu niedostępności (`timeout 5`).'
          ]
        },
        {
          symptom: 'NMS przestaje odpytywać router oddziału po usunięciu SNMPv2c i przejściu na SNMPv3 AuthPriv',
          causes: [
            'Silnik NMS nie ma dopasowanych algorytmów uwierzytelniania/szyfrowania **SHA-256 / AES-128** lub jest blokowany przez `ACL_NMS_ONLY`.',
            'Brak źródłowego IP lub powiązania VRF dla `snmp-server`.'
          ],
          resolution: [
            'Zweryfikuj dokładną zgodność nazwy użytkownika SNMPv3, szyfrów auth/priv i źródłowego IP NMS w `ACL_NMS_ONLY`.',
            'Sprawdź `show snmp group` oraz `show snmp stats` pod kątem błędów deszyfrowania lub uwierzytelniania.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Utwardzanie płaszczyzny sterowania SD-WAN i macierz RBAC',
        objectives: [
          'Zaprojektować 3 role RBAC o minimalnych uprawnieniach w Managerze',
          'Przeaudytować otwarte porty i listę kontrolną zgodności SNMPv3/AAA'
        ],
        steps: [
          'Określ dokładne uprawnienia dla `NOC_READ_ONLY`, `WAN_OPS_REGIONAL` oraz `SEC_ADMIN_BREAKGLASS` w SD-WAN Manager.',
          'Przygotuj 10-punktową listę kontrolną utwardzania obejmującą SSHv2, SNMPv3 AuthPriv, TACACS+, konta API, NTP, Syslog TLS oraz alerty wygasania PKI.',
          'Udokumentuj bezpieczną procedurę przełączenia z otwartą sesją zapasową podczas włączania TACACS+ w zdalnym oddziale.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego zabezpieczenie SD-WAN Manager (vManage) jest jeszcze ważniejsze niż utwardzenie pojedynczego routera oddziału?',
          a: 'B1-B2: Ponieważ ten, kto kontroluje Managera, może natychmiast wypchnąć błędne zmiany lub wyłączyć każdy oddział w całej firmie. Szczegóły Senior: SD-WAN Manager posiada globalną władzę orkiestracji nad szablonami, scentralizowanymi politykami i zaufaniem certyfikatów. Naruszenie umożliwia awarię całej floty lub przejęcie ruchu — co wymaga MFA, RBAC o minimalnych uprawnieniach, przesyłania audytu do SIEM i odizolowanej płaszczyzny zarządzania.'
        },
        {
          q: 'Dlaczego utrzymujemy lokalne konto awaryjne (break-glass), nawet gdy TACACS+/ISE jest wdrożony globalnie?',
          a: 'B1-B2: Aby inżynierowie nadal mogli się zalogować i naprawić router, jeśli centralny serwer logowania lub łącze sieciowe przestaną działać. Szczegóły Senior: Stosowanie `group tacacs+ local` zapewnia scentralizowane rozliczanie na poziomie poleceń w normalnym trybie, zachowując awaryjne odzyskiwanie podczas awarii ISE — pod warunkiem że hasło awaryjne jest silne, unikalne, trzymane w sejfie i audytowane przy każdym użyciu.'
        },
        {
          q: 'Dlaczego SNMPv1/v2c musi zostać całkowicie zastąpione przez SNMPv3 AuthPriv?',
          a: 'B1-B2: Starsze wersje SNMP przesyłają hasła i szczegóły sieci jawnym tekstem łatwym do podsłuchania w sieci. Szczegóły Senior: Ciągi społeczności SNMPv1/v2c wędrują bez szyfrowania (łatwe do przechwycenia/podrobienia). **SNMPv3 AuthPriv** dodaje kryptograficzne uwierzytelnianie komunikatów (SHA-256) oraz szyfrowanie ładunku (AES-128/256), a także ścisłe ograniczenie ACL do autoryzowanych IP NMS.'
        },
        {
          q: 'Co stanie się w całym fabricu SD-WAN, jeśli certyfikat Root CA kontrolerów wygaśnie niezauważony?',
          a: 'B1-B2: Wszystkie routery utracą zaufanie do kontrolerów i przestaną przyjmować aktualizacje tras oraz polityk. Szczegóły Senior: Każdy tunel sterujący DTLS/TLS między cEdge, vBond, vSmart i Manager weryfikuje ważność certyfikatu X.509. Wygaśnięcie powoduje załamanie płaszczyzny sterowania (ruch danych może przetrwać tymczasowo do wygaśnięcia Graceful Restart). Zautomatyzuj monitorowanie ważności PKI na 90/60/30 dni.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-sec-ddos-copp-wan
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-ddos-copp-wan',
    {
      title: 'Захист WAN Edge — CoPP, ACL, uRPF і протидія DDoS для публічних кольорів інтернету',
      designBrief:
        'Захистіть транспортні інтерфейси Catalyst SD-WAN cEdge з виходом в інтернет (`VPN 0`) від масового сканування, підміни адрес, потоків трафіку з підсиленням і виснаження CPU площини керування за допомогою неявних та явних ACL, Control Plane Policing (CoPP) і uRPF.',
      overview:
        'Кожен маршрутизатор SD-WAN з увімкненим DIA стоїть **безпосередньо у ворожому публічному інтернеті**, приймаючи на себе постійні сканування ботнетів, UDP-зонди з підсиленням, хвилі перебору SSH і потенційні DDoS-флуди. Без **суворих вхідних ACL на `VPN 0`**, **Control Plane Policing (CoPP)** та **uRPF (RFC 3704)** один сплеск флуду перевантажує керуючий CPU маршрутизатора — обриваючи **тунелі керування BFD/OMP/DTLS**, навіть коли смуга пропускання каналу ще має запас.',
      keyConcepts: [
        {
          term: 'Control Plane Policing (CoPP)',
          detail:
            'Обмежує швидкість трафіку, що передається (punt) з апаратної площини пересилання QFP на **CPU маршрутного процесора IOS-XE** (узгодження IKE/IPsec, BGP, ICMP, BFD, SSH, невідомі пакети керування). Критично важливо для збереження живих **BFD/OMP/DTLS** під час атак SYN/ICMP/UDP!'
        },
        {
          term: 'Неявні та явні вхідні ACL у `VPN 0`',
          detail:
            'SD-WAN створює неявний ACL, що блокує несанкціоновані сервіси на `tunnel-interface`. Додайте поверх **явний вхідний ACL WAN**, який дозволяє **лише** необхідні потоки: IPsec (`UDP 500/4500`, `ESP 50`), керування DTLS/TLS (використовуваний діапазон `12346/23456`), BGP провайдера (якщо застосовується) та обмежений за швидкістю ICMP — **явно відкидаючи підроблені bogon/RFC 1918 адреси**!'
        },
        {
          term: 'uRPF (суворий проти вільного режиму, RFC 3704)',
          detail:
            '**Суворий (`strict`) uRPF** відкидає вхідні пакети, якщо маршрут до вихідної IP не веде назад через *той самий інтерфейс* (ідеально для філій із єдиним підключенням!). **Вільний (`loose`) uRPF** перевіряє лише наявність *будь-якого* маршруту у FIB (безпечніше для асиметричних концентраторів із двома провайдерами/BGP).'
        }
      ],
      architectureDetails: [
        {
          title: 'Реальність об’ємного DDoS проти локального захисту на пристрої',
          detail:
            'Локальні ACL, CoPP та uRPF зупиняють **виснаження CPU та малооб’ємні флуди**. Якщо зловмисник спрямовує **50 Гбіт/с** на канал філії **500 Мбіт/с**, труба заповнюється *вище за течією всередині мережі провайдера*, ще до того як пакети дійдуть до cEdge! Поєднуйте захист межі з **очищенням DDoS на боці провайдера** або **BGP RTBH (Remotely Triggered Black Hole)** на критичних каналах штаб-квартири.'
        },
        {
          title: 'Фільтрація bogon-адрес проти підміни IP',
          detail:
            'Відкидайте вхідні пакети, що надходять на публічний DIA `VPN 0` із заявленими вихідними IP із діапазонів **RFC 1918 (`10/8`, `172.16/12`, `192.168/16`), loopback (`127/8`), link-local (`169.254/16`), multicast (`224/4`)** або власної публічної підмережі вашої філії.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнення **`ip verify unicast source reachable-via rx` (суворий uRPF)** на **концентраторі з двома провайдерами** або асиметричному хмарному транзитному каналі миттєво відкине легітимний зворотний трафік! Завжди спершу перевіряйте симетрію маршрутизації — використовуйте **`any` (вільний режим)** на асиметричних вузлах.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди перевіряйте нові вхідні ACL для `VPN 0` із лічильниками `log` перед видаленням резервного `permit`, і тримайте **резервний канал OOB/MPLS** справним під час застосування змін. Зніміть `ip verify unicast` або відкріпіть вхідний ACL через SD-WAN Manager, якщо легітимні тунелі керування падають.'
        }
      ],
      cliTitles: [
        'Вхідний ACL проти підміни адрес та uRPF на публічному DIA WAN Edge (Simulated evidence)',
        'Перевірка лічильників відкидань CoPP та захисту CPU (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface` підтверджує активний uRPF (`rx` у суворому режимі на одноканальному DIA), `ACL_VPN0_DIA_IN` відкидає підроблені богони RFC 1918, а `show policy-map control-plane` підтверджує нульові втрати на захищених чергах BFD/OMP.',
      troubleshooting: [
        {
          symptom: 'Легітимний тунель концентратора SD-WAN періодично падає одразу після ввімкнення суворого uRPF на обох інтернет-інтерфейсах концентратора',
          causes: [
            'Асиметрична маршрутизація провайдерів доставляє зовнішній IPsec-пакет віддаленої філії на `ISP-2`, тоді як найкращий маршрут концентратора до IP цієї філії веде через `ISP-1`.',
            'Суворий uRPF (`rx`) відкидає пакет як «підроблений».'
          ],
          resolution: [
            'Перемкніть багатоканальні інтерфейси концентратора із суворого (`rx`) на **вільний uRPF (`any`)**, або виправте симетрію маршрутизації через PBR/BGP по кожному провайдеру.',
            'Перевірте зміну лічильника відкидань через `show ip interface | include drop`.'
          ]
        },
        {
          symptom: 'CPU cEdge підскакує до 95%, а тунелі BFD нестабільні під час сканування/флуду на публічну IP, хоча канал завантажений лише на 20%',
          causes: [
            'Пакети флуду (зонди ICMP/UDP/SSH) **перенаправляються (punt) на керуючий CPU**, оскільки обмеження швидкості CoPP відсутнє або занадто м’яке.',
            'Відсутні обмеження `no allow-service` на публічному `tunnel-interface` DIA.'
          ],
          resolution: [
            'Застосуйте або посильте **CoPP (`control-plane`)** для некритичного punt-трафіку, надаючи пріоритет `DTLS/TLS/BFD/OMP`.',
            'Вимкніть усі зайві протоколи `allow-service` у `VPN 0` та залучіть очищення трафіку на боці провайдера, якщо атака об’ємна.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит захисту межі публічного DIA',
        objectives: [
          'Спроєктувати bogon ACL, суворий/вільний uRPF та рівні захисту CoPP',
          'Розрізнити захист CPU на пристрої та очищення DDoS вище за течією у провайдера'
        ],
        steps: [
          'Виберіть `strict` проти `loose` uRPF для: (a) роздрібної філії з одним інтернет-провайдером DIA та (b) багатоканального концентратора ЦОД із двома провайдерами.',
          'Складіть класи CoPP, що відокремлюють `CRITICAL (BFD/OMP/DTLS)` від `RATE-LIMITED (ICMP/SSH/Unknown)`.',
          'Задокументуйте критерії ескалації до провайдера для активації RTBH/очищення під час об’ємного флуду.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому CoPP рятує маршрутизатор філії від виходу з ладу під час флуду, навіть коли канал WAN не перевантажений?',
          a: 'B1-B2: Тому що CoPP обмежує сміттєві пакети, націлені на «мозок» маршрутизатора, щоб перевірки маршрутизації й тунелів проходили далі. Деталі Senior: Малооб’ємні флуди по сервісах керування, невідомих IKE чи пошкоджених заголовках **перекидаються з QFP на CPU маршрутного процесора**. Без **CoPP** CPU завантажується на 100% і втрачає **BFD/OMP/DTLS**, що обвалює весь оверлей SD-WAN.'
        },
        {
          q: 'Коли потрібно обирати вільний uRPF (`any`) замість суворого uRPF (`rx`)?',
          a: 'B1-B2: Щоразу, коли трафік може надходити через один інтернет-канал, а відповіді виходити через інший. Деталі Senior: **Суворий uRPF (`rx`)** перевіряє, чи веде маршрут до вихідної IP назад через той самий інтерфейс прийому — ідеально для кінцевих філій з одним провайдером. **Вільний uRPF (`any`)** перевіряє лише наявність *будь-якого* чинного маршруту в RIB/FIB, уникаючи помилкових відкидань на асиметричних концентраторах із двома провайдерами.'
        },
        {
          q: 'Чому маршрутизатор філії не може самостійно зупинити об’ємну DDoS-атаку на 50 Гбіт/с?',
          a: 'B1-B2: Тому що кабель провайдера до вашої будівлі переповнюється повністю ще до того, як ваш маршрутизатор побачить пакети. Деталі Senior: Локальні ACL, uRPF і CoPP відкидають трафік лише *після* його прибуття на локальний інтерфейс. Об’ємні атаки, що перевищують локальну пропускну здатність CIR, мають відфільтровуватися **вище за течією** через центри очищення провайдера або BGP Flowspec/RTBH.'
        },
        {
          q: 'Навіщо ми відкидаємо вихідні адреси RFC 1918 у вхідному ACL публічного інтернету DIA?',
          a: 'B1-B2: Тому що приватні домашні/офісні адреси ніколи не повинні надходити з реального публічного інтернету. Деталі Senior: Приватні адреси RFC 1918 (`10/8`, `172.16/12`, `192.168/16`), а також loopback/link-local не маршрутизуються в публічному інтернеті. Їх відкидання на вході миттєво усуває класичний вектор підміни IP (IP spoofing).'
        }
      ]
    },
    {
      title: 'Ochrona WAN Edge — CoPP, ACL, uRPF i ograniczanie DDoS dla publicznych kolorów internetowych',
      designBrief:
        'Zabezpiecz transportowe interfejsy Catalyst SD-WAN cEdge od strony internetu (`VPN 0`) przed masowym skanowaniem, podszywaniem się pod adresy, zalewem wzmocnionego ruchu i wyczerpaniem CPU płaszczyzny sterowania przez niejawne i jawne ACL, Control Plane Policing (CoPP) oraz uRPF.',
      overview:
        'Każdy router SD-WAN z włączonym DIA stoi **bezpośrednio we wrogim publicznym internecie**, przyjmując ciągłe skany botnetów, sondy amplifikacji UDP, fale brute-force SSH i potencjalne zalania DDoS. Bez **ścisłych wejściowych ACL na `VPN 0`**, **Control Plane Policing (CoPP)** oraz **uRPF (RFC 3704)** pojedyncze zalanie wysyca sterujące CPU routera — zrywając **tunele sterujące BFD/OMP/DTLS**, nawet gdy pasmo łącza wciąż ma zapas.',
      keyConcepts: [
        {
          term: 'Control Plane Policing (CoPP)',
          detail:
            'Ogranicza szybkość ruchu przekierowywanego (punt) ze sprzętowej płaszczyzny przekazywania QFP do **CPU procesora trasowania IOS-XE** (negocjacje IKE/IPsec, BGP, ICMP, BFD, SSH, nieznany ruch sterujący). Niezbędne do utrzymania żywych **BFD/OMP/DTLS** podczas zalewów SYN/ICMP/UDP!'
        },
        {
          term: 'Niejawne i jawne wejściowe ACL w `VPN 0`',
          detail:
            'SD-WAN buduje niejawną ACL blokującą nieautoryzowane usługi na `tunnel-interface`. Dołóż **jawną wejściową ACL WAN** przepuszczającą **wyłącznie** wymagane przepływy: IPsec (`UDP 500/4500`, `ESP 50`), sterowanie DTLS/TLS (używany zakres `12346/23456`), BGP operatora (jeśli dotyczy) i limitowany ICMP — **jawnie odrzucając sfałszowane adresy bogon/RFC 1918**!'
        },
        {
          term: 'uRPF (tryb ścisły vs luźny, RFC 3704)',
          detail:
            '**Ścisły (`strict`) uRPF** odrzuca pakiety przychodzące, jeśli źródłowy IP nie wraca przez *dokładnie ten sam interfejs* (świetne w oddziałach z jednym łączem!). **Luźny (`loose`) uRPF** sprawdza jedynie, czy *jakakolwiek* trasa istnieje w FIB (bezpieczniejsze na asymetrycznych koncentratorach z dwoma ISP/BGP).'
        }
      ],
      architectureDetails: [
        {
          title: 'Realia wolumetrycznego DDoS vs lokalna ochrona na urządzeniu',
          detail:
            'Lokalne ACL, CoPP i uRPF zatrzymują **wyczerpanie CPU oraz zalewy o niskim wolumenie**. Jeśli atakujący wyśle **50 Gbps** na łącze oddziału **500 Mbps**, rura zatyka się *wcześniej u operatora ISP*, zanim pakiety w ogóle dotrą do cEdge! Łącz utwardzanie brzegu z **czyszczeniem DDoS u ISP** lub **BGP RTBH (Remotely Triggered Black Hole)** na krytycznych łączach centrali.'
        },
        {
          title: 'Filtrowanie bogonów przeciwko fałszowaniu adresów',
          detail:
            'Odrzucaj przychodzące pakiety na publicznym DIA `VPN 0` podające źródłowe IP z zakresów **RFC 1918 (`10/8`, `172.16/12`, `192.168/16`), loopback (`127/8`), link-local (`169.254/16`), multicast (`224/4`)** lub własnej publicznej podsieci oddziału.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włączenie **`ip verify unicast source reachable-via rx` (ścisły uRPF)** na **koncentratorze z dwoma ISP** lub asymetrycznym łączu tranzytowym do chmury natychmiast odrzuci prawidłowy ruch powrotny! Zawsze najpierw weryfikuj symetrię routingu — używaj **`any` (tryb luźny)** na węzłach asymetrycznych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze testuj nowe wejściowe ACL dla `VPN 0` z licznikami `log` przed usunięciem zapasowego zezwolenia i utrzymuj **zapasowy dostęp OOB/MPLS** podczas wypychania zmian. Usuń `ip verify unicast` lub odepnij wejściową ACL przez SD-WAN Manager, jeśli prawidłowe tunele sterujące zaczną padać.'
        }
      ],
      cliTitles: [
        'Wejściowa ACL antyspoofingowa i uRPF na publicznym DIA WAN Edge (Simulated evidence)',
        'Sprawdzanie liczników odrzuceń CoPP i ochrony CPU (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface` potwierdza aktywny uRPF (`rx` tryb ścisły na jednołączowym DIA), `ACL_VPN0_DIA_IN` odrzuca sfałszowane bogony RFC 1918, a `show policy-map control-plane` potwierdza zero odrzuceń w chronionych kolejkach BFD/OMP.',
      troubleshooting: [
        {
          symptom: 'Prawidłowy tunel koncentratora SD-WAN przerywa okresowo zaraz po włączeniu ścisłego uRPF na obu interfejsach internetowych koncentratora',
          causes: [
            'Asymetryczny routing ISP dostarcza zewnętrzny pakiet IPsec zdalnego oddziału na `ISP-2`, podczas gdy najlepsza trasa koncentratora do IP tego oddziału wskazuje na `ISP-1`.',
            'Ścisły uRPF (`rx`) odrzuca pakiet jako „sfałszowany”.'
          ],
          resolution: [
            'Przełącz wielołączowe interfejsy koncentratora ze ścisłego (`rx`) na **luźny uRPF (`any`)** lub napraw symetrię routingu przez PBR/BGP dla każdego ISP.',
            'Sprawdź przyrost licznika odrzuceń przez `show ip interface | include drop`.'
          ]
        },
        {
          symptom: 'CPU cEdge skacze do 95%, a tunele BFD niestabilnie klapią podczas skanu/zalania publicznego IP mimo 20% zajętości pasma',
          causes: [
            'Pakiety zalewu (sondy ICMP/UDP/SSH) są **przekazywane (punt) do sterującego CPU**, bo brak limitowania CoPP lub jest ono zbyt pobłażliwe.',
            'Brak ograniczeń `no allow-service` na publicznym `tunnel-interface` DIA.'
          ],
          resolution: [
            'Zastosuj lub zaostrz **CoPP (`control-plane`)** dla niekrytycznego ruchu punt, priorytetyzując `DTLS/TLS/BFD/OMP`.',
            'Wyłącz wszystkie zbędne protokoły `allow-service` w `VPN 0` i uruchom czyszczenie po stronie ISP, jeśli atak ma charakter wolumetryczny.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt ochrony brzegu publicznego DIA',
        objectives: [
          'Zaprojektować ACL bogonów, ścisły/luźny uRPF oraz poziomy ochrony CoPP',
          'Odróżnić ochronę CPU na urządzeniu od czyszczenia DDoS wyżej u ISP'
        ],
        steps: [
          'Wybierz `strict` vs `loose` uRPF dla: (a) oddziału detalicznego DIA z jednym ISP oraz (b) wielołączowego koncentratora DC z dwoma ISP.',
          'Przygotuj klasy CoPP oddzielające `CRITICAL (BFD/OMP/DTLS)` od `RATE-LIMITED (ICMP/SSH/Unknown)`.',
          'Udokumentuj kryteria eskalacji do ISP w celu uruchomienia RTBH/czyszczenia podczas zalania wolumetrycznego.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego CoPP ratuje router oddziału przed odcięciem podczas zalania, nawet gdy łącze WAN nie jest pełne?',
          a: 'B1-B2: Ponieważ CoPP ogranicza śmieciowe pakiety kierowane do mózgu routera, dzięki czemu kontrole routingu i tuneli nadal przechodzą. Szczegóły Senior: Zalewy o niskim PPS wymierzone w zarządzanie routerem, nieznane IKE lub uszkodzone nagłówki są **przekierowywane z QFP na CPU procesora trasowania**. Bez **CoPP** CPU dobija do 100% i gubi **BFD/OMP/DTLS**, zrywając całą nakładkę SD-WAN.'
        },
        {
          q: 'Kiedy trzeba wybrać luźny uRPF (`any`) zamiast ścisłego uRPF (`rx`)?',
          a: 'B1-B2: Zawsze wtedy, gdy ruch może przychodzić jednym łączem internetowym, mimo że odpowiedzi wychodzą drugim. Szczegóły Senior: **Ścisły uRPF (`rx`)** sprawdza, czy źródłowy IP wraca dokładnie tym samym interfejsem odbierającym — idealne dla pojedynczych oddziałów krańcowych. **Luźny uRPF (`any`)** sprawdza jedynie, czy w RIB/FIB istnieje *jakakolwiek* poprawna trasa, unikając przypadkowych odrzuceń na asymetrycznych koncentratorach z dwoma ISP.'
        },
        {
          q: 'Dlaczego router oddziału nie potrafi samodzielnie zatrzymać ataku wolumetrycznego DDoS o skali 50 Gbps?',
          a: 'B1-B2: Ponieważ przewód od ISP prowadzący do budynku zatyka się całkowicie, zanim router w ogóle zobaczy pakiety. Szczegóły Senior: Lokalne ACL, uRPF i CoPP odrzucają ruch dopiero *po* dotarciu do lokalnego interfejsu. Ataki wolumetryczne przekraczające lokalny CIR muszą być odcinane **wyżej u operatora** przez centra czyszczenia ISP lub BGP Flowspec/RTBH.'
        },
        {
          q: 'Dlaczego odrzucamy źródłowe adresy RFC 1918 w wejściowej ACL publicznego internetu DIA?',
          a: 'B1-B2: Ponieważ prywatne adresy domowe/biurowe nigdy nie powinny pojawiać się z prawdziwego publicznego internetu. Szczegóły Senior: Prywatne adresy RFC 1918 (`10/8`, `172.16/12`, `192.168/16`) oraz loopback/link-local są nierutowalne w publicznym internecie. Odrzucanie ich na wejściu natychmiast eliminuje klasyczny wektor podszywania się pod IP (IP spoofing).'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-sec-tshoot-zbfw-nat-drop
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-sec-tshoot-zbfw-nat-drop',
    {
      title: 'Діагностика відкидання пакетів ZBFW, вичерпання ресурсів NAT для DIA й нестабільності тунелів SIG',
      designBrief:
        'Виконайте швидку структуровану діагностику трьох найсерйозніших інцидентів безпеки SD-WAN — непомітного відкидання пакетів ZBFW, вичерпання портів NAT для DIA у VPN 0 та нестабільності тунелів IPsec SIG/SSE.',
      overview:
        'Промислові інциденти безпеки SD-WAN рідко самі повідомляють свою точну причину. Користувачі просто скаржаться: *«Інтернет не працює для половини поверху»* або *«Застосунки випадково зависають кожні 2 хвилини»*. Володіння точною кореляцією CLI між **`show policy-firewall drop-stats`**, **`show ip nat statistics`**, **`show sdwan sig summary`** і **IOS-XE `packet-trace`** локалізує відкидання ZBFW, вичерпання PAT і нестабільність SIG за лічені хвилини.',
      keyConcepts: [
        {
          term: 'Сигнатура 1: Непомітне відкидання ZBFW (`drop-stats`)',
          detail:
            'Симптоми: вибіркові застосунки чи порти не працюють, тоді як ping або інші потоки проходять чисто; таблиця маршрутизації та BFD на 100% зелені. Доказ: зростання лічильників у **`show policy-firewall drop-stats`** (`no zone-pair`, `invalid TCP state`, `class-default drop`) і події syslog `FWP2`.'
        },
        {
          term: 'Сигнатура 2: Вичерпання NAT / PAT для DIA',
          detail:
            'Симптоми: нові з’єднання HTTPS/DNS періодично зриваються у години пік, тоді як наявні сеанси залишаються живими! Доказ: **`show ip nat statistics`** показує велику кількість активних трансляцій (`~50k–64k` на одну публічну IPv4) або зростання **`misses` / `allocation failures`**, часто спричинене агресивними витоками UDP/DNS або занадто довгими тайм-аутами простою TCP.'
        },
        {
          term: 'Сигнатура 3: Нестабільність (flap) тунелю IPsec SIG/SSE',
          detail:
            'Симптоми: періодичні 10–30-секундні завмирання інтернету в усій філії з подальшим раптовим відновленням. Доказ: **`show sdwan sig summary`**, **`show endpoint-tracker`** та **`show crypto ikev2 sa`** виявляють тайм-аути DPD, невідповідності зміни ключів, витіснення портів NAT-T провайдером або цикли перемикання POP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порядок діагностичного тріажу (без вгадувань)',
          detail:
            'Виконуйте в суворому порядку: **(1) Стан underlay / VPN 0** (`show sdwan bfd summary`, ping до ISP), **(2) Стан тунелів SIG** (`show sdwan sig summary`, `endpoint-tracker`), **(3) Стан пулу NAT** (`show ip nat statistics` misses/drops), **(4) Відкидання ZBFW** (`show policy-firewall drop-stats`), **(5) Однопотоковий FIA `packet-trace`**, який показує точний рядок причини відкидання!'
        },
        {
          title: 'Остаточне запобігання вичерпанню NAT',
          detail:
            'У великих філіях (>250–500 користувачів) ніколи не покладайтеся на одну публічну IPv4 із типовим **24-годинним тайм-аутом TCP NAT**! Обережно налаштуйте тайм-аути (`tcp 3600`, `udp 120`, `dns 30`) і розширте вихід до невеликого **пулу публічних IP NAT (`/29` або `/28`)**, коли кількість одночасних користувачів зростає.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не виконуйте **`clear ip nat translation *`** або **`clear crypto ikev2 sa`** наосліп на завантаженому маршрутизаторі штаб-квартири у годину пік без затвердженого вікна змін — це миттєво обірве кожен активний сеанс користувачів у всій будівлі! Працюйте точково по окремих підозрілих хостах або чекайте вікна обслуговування.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зафіксуйте базові лічильники відкидань (`show policy-firewall drop-stats`, `show ip nat statistics`) **до** будь-якої зміни конфігурації. Переконайтеся, що лічильники припинили зростати *після* виправлення, очистьте тимчасові умовні фільтри `packet-trace` і чітко задокументуйте першопричину.'
        }
      ],
      cliTitles: [
        'Єдиний блок CLI для тріажу 3 інцидентів безпеки (Simulated evidence)',
        'Доказ причини відкидання FIA для одного потоку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): єдиний набір перевірок CLI миттєво визначає точну проблемну площину — зростання лічильника відкидань `ZBFW`, ненульові `NAT misses` поблизу вичерпання портів або нестабільний трекер `SIG` / IKEv2 SA — із детермінованим підтвердженням через FIA `packet-trace`.',
      troubleshooting: [
        {
          symptom: 'Щодня о 10:00 ранку нові вебз’єднання не встановлюються в 450-користувацькій філії, тоді як активні дзвінки Teams працюють далі',
          causes: [
            '**Вичерпання портів PAT на одній IP**: ~60k+ ефемерних портів зайнято численними вкладками браузерів, опитуваннями SaaS і довгими тайм-аутами простою TCP NAT.',
            '`show ip nat statistics` показує зростання `misses` / помилок виділення.'
          ],
          resolution: [
            'Акуратно налаштуйте таймери простою NAT (`ip nat translation tcp-timeout 3600`, `udp-timeout 120`, `dns-timeout 30`).',
            'Замовте пул публічних IP `/29` або `/28` у провайдера та переведіть overload на багатоадресний пул NAT.'
          ]
        },
        {
          symptom: 'Тунель SIG перемикається між UP та DOWN кожні кілька хвилин із тайм-аутами `endpoint-tracker`',
          causes: [
            'Тимчасова втрата пакетів / джитер у провайдера спрацьовує на агресивних тайм-аутах проб трекера, викликаючи зайві перемикання POP.',
            'Невідповідність часу життя / DPD IKEv2 із хмарним POP SSE або тайм-аут UDP NAT-T на модемі провайдера.'
          ],
          resolution: [
            'Перегляньте `show endpoint-tracker` і `show logging | include IKEV2|TRACKER`, щоб відрізнити втрату проб від збою криптографічного DPD.',
            'Узгодьте таймери DPD/rekey IKEv2 із рекомендаціями вендора SSE та трохи підкоригуйте `multiplier` / `interval` трекера для поглинання дрібного джитера ISP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Швидкий регламент тріажу трьох модельованих збоїв у філіях',
        objectives: [
          'Чітко розрізнити докази ZBFW, вичерпання NAT і нестабільності SIG',
          'Сформулювати безпечні кроки усунення без переривання сервісу'
        ],
        steps: [
          'Кейс 1: `show policy-firewall drop-stats` нарощує `no zone-pair` під час між-VPN завдань друку — вкажіть виправлення.',
          'Кейс 2: `show ip nat statistics` показує `63,400` активних трансляцій і `1,250` промахів о 10:00 — вкажіть виправлення таймерів і пулу.',
          'Кейс 3: `show endpoint-tracker` перемикає Primary SIG POP DOWN/UP кожні 3 хвилини, тоді як `ping` показує 2% втрат — вкажіть виправлення.'
        ]
      },
      interviewQA: [
        {
          q: 'Який єдиний симптом миттєво вказує на вичерпання портів DIA NAT/PAT, а не на обрив каналу провайдера?',
          a: 'B1-B2: Наявні дзвінки та відкриті сторінки продовжують працювати нормально, тоді як *зовсім нові* з’єднання випадково зриваються у години пік. Деталі Senior: Вже виділені трансляції NAT продовжують пересилати трафік до тайм-ауту, тоді як новим потокам відмовляє виділення порту — це відображається як зростання `misses` у `show ip nat statistics`, коли одна публічна IPv4 наближається до ~64k одночасних портів TCP/UDP.'
        },
        {
          q: 'Як зі 100% точністю довести, чи був пакет відкинутий через ZBFW, NAT, ACL або маршрутизацію?',
          a: 'B1-B2: Захопіть одне тестове з’єднання у трасувальнику пакетів маршрутизатора й прочитайте точну причину відкидання. Деталі Senior: Запустіть вузько відфільтрований IOS-XE **`debug platform packet-trace` із `fia-trace`** для конкретного вихідного `/32`. Вивід Feature Invocation Array друкує точну назву функції та причину скидання (`DROP: ZBFW`, `NAT`, `ACL`, `IPSEC`) замість здогадок.'
        },
        {
          q: 'Чому НІКОЛИ не можна виконувати `clear ip nat translation *` наосліп під час інциденту у годину пік?',
          a: 'B1-B2: Тому що це миттєво викидає кожного користувача в офісі з інтернету одночасно. Деталі Senior: Очищення всієї таблиці NAT обриває всі живі потоки TCP, SaaS, голосу й VPN одночасно — створюючи гігантський шторм перепідключень, який може ще більше погіршити вичерпання CPU/PAT. Працюйте точково по застарілих хостах або безпечно змінюйте тайм-аути та розмір пулу.'
        },
        {
          q: 'Як відрізнити криптографічну невідповідність IKEv2 від нестабільності `endpoint-tracker` через джитер провайдера на тунелі SIG?',
          a: 'B1-B2: Криптографічна невідповідність не дає тунелю взагалі втриматися вгорі; джитер змушує його короткочасно перемикатися туди-сюди під час збоїв мережі. Деталі Senior: Зіставте `show crypto ikev2 sa` / `stats` (шукайте помилки автентифікації/пропозицій/DPD) із `show endpoint-tracker` (шукайте тайм-аути проб / стрибки RTT). Криптографічні помилки зазвичай падають постійно з `NO_SA`, тоді як коливання через джитер циклічно переходять `UP -> DOWN -> UP`.'
        }
      ]
    },
    {
      title: 'Diagnostyka odrzucania pakietów przez ZBFW, wyczerpania zasobów NAT dla DIA i niestabilności tuneli SIG',
      designBrief:
        'Przeprowadź szybką uporządkowaną diagnostykę trzech najpoważniejszych incydentów bezpieczeństwa SD-WAN — niezauważalnego odrzucania pakietów przez ZBFW, wyczerpania portów NAT dla DIA w VPN 0 i niestabilności tuneli IPsec SIG/SSE.',
      overview:
        'Produkcyjne awarie bezpieczeństwa SD-WAN rzadko wykrzykują swoją dokładną przyczynę. Użytkownicy zgłaszają po prostu: *„internet nie działa na połowie piętra”* albo *„aplikacje losowo zacinają się co 2 minuty”*. Opanowanie dokładnej korelacji CLI między **`show policy-firewall drop-stats`**, **`show ip nat statistics`**, **`show sdwan sig summary`** oraz **IOS-XE `packet-trace`** izoluje odrzucenia ZBFW, wyczerpanie PAT i klapanie SIG w kilka minut.',
      keyConcepts: [
        {
          term: 'Sygnatura 1: Ciche odrzucanie ZBFW (`drop-stats`)',
          detail:
            'Objawy: wybrane aplikacje/porty zawodzą czysto, podczas gdy ping lub inne przepływy przechodzą; tablica routingu i BFD są w 100% zielone. Dowód: rosnące liczniki w **`show policy-firewall drop-stats`** (`no zone-pair`, `invalid TCP state`, `class-default drop`) oraz komunikaty syslog `FWP2`.'
        },
        {
          term: 'Sygnatura 2: Wyczerpanie NAT / PAT dla DIA',
          detail:
            'Objawy: nowe połączenia HTTPS/DNS zawodzą okresowo w godzinach szczytu, podczas gdy istniejące sesje działają dalej! Dowód: **`show ip nat statistics`** wykazuje wysoką liczbę aktywnych translacji (`~50k–64k` na jeden publiczny IPv4) lub rosnące **`misses` / `allocation failures`**, często wywołane agresywnymi wyciekami UDP/DNS albo długimi limitami bezczynności TCP.'
        },
        {
          term: 'Sygnatura 3: Klapanie tunelu IPsec SIG/SSE',
          detail:
            'Objawy: okresowe 10–30-sekundowe zamrożenia internetu w całym oddziale, po których następuje nagły powrót. Dowód: **`show sdwan sig summary`**, **`show endpoint-tracker`** oraz **`show crypto ikev2 sa`** ujawniają limity czasu DPD, niezgodności rekey, wyrzucanie portów NAT-T przez ISP lub pętle przełączania POP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność triażu diagnostycznego (koniec zgadywania)',
          detail:
            'Wykonuj w ścisłej kolejności: **(1) Kondycja underlay / VPN 0** (`show sdwan bfd summary`, ping do ISP), **(2) Stan tunelu SIG** (`show sdwan sig summary`, `endpoint-tracker`), **(3) Kondycja puli NAT** (`show ip nat statistics` misses/drops), **(4) Odrzucenia ZBFW** (`show policy-firewall drop-stats`), **(5) Jednoprzepływowy FIA `packet-trace`** pokazujący dokładny powód odrzucenia!'
        },
        {
          title: 'Trwałe zapobieganie wyczerpaniu NAT',
          detail:
            'W dużych oddziałach (>250–500 użytkowników) nigdy nie polegaj na jednym publicznym IPv4 z domyślnym **24-godzinnym limitem czasu TCP NAT**! Rozsądnie dostrój limity (`tcp 3600`, `udp 120`, `dns 30`) i rozszerz konfigurację do małej **puli publicznych IP NAT (`/29` lub `/28`)**, gdy rośnie liczba równoczesnych użytkowników.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie uruchamiaj **`clear ip nat translation *`** ani **`clear crypto ikev2 sa`** na ślepo na działającym routerze centrali w godzinach szczytu bez zatwierdzenia zmiany — natychmiast zrywa to każdą aktywną sesję użytkownika w całym budynku! Celuj w konkretne podejrzane hosty lub czekaj na okna serwisowe.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zapisz bazowe liczniki odrzuceń (`show policy-firewall drop-stats`, `show ip nat statistics`) **przed** jakąkolwiek zmianą naprawczą. Potwierdź, że liczniki przestały rosnąć *po* poprawce, usuń tymczasowe warunkowe filtry `packet-trace` i przejrzyście udokumentuj przyczynę źródłową.'
        }
      ],
      cliTitles: [
        'Zunifikowany blok CLI triażu 3 incydentów bezpieczeństwa (Simulated evidence)',
        'Dowód powodu odrzucenia FIA dla pojedynczego przepływu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zunifikowane sprawdzenia CLI natychmiast wskazują dokładnie zawodzącą płaszczyznę — rosnący licznik odrzuceń `ZBFW`, niezerowe `NAT misses` blisko wyczerpania portów albo klapiący tracker `SIG` / IKEv2 SA — potwierdzone deterministycznie przez FIA `packet-trace`.',
      troubleshooting: [
        {
          symptom: 'Codziennie o 10:00 rano nowe połączenia web zawodzą w oddziale z 450 użytkownikami, podczas gdy trwające rozmowy Teams działają',
          causes: [
            '**Wyczerpanie portów PAT na pojedynczym IP**: ~60k+ portów efemerycznych zajętych przez liczne karty przeglądarek, odpytywanie SaaS i długie limity bezczynności TCP NAT.',
            '`show ip nat statistics` ujawnia rosnące `misses` / błędy alokacji.'
          ],
          resolution: [
            'Ostrożnie dostrój timery bezczynności NAT (`ip nat translation tcp-timeout 3600`, `udp-timeout 120`, `dns-timeout 30`).',
            'Zamów pulę publicznych IP `/29` lub `/28` od ISP i przełącz overload na wieloadresową pulę NAT.'
          ]
        },
        {
          symptom: 'Tunel SIG przełącza się między UP i DOWN co kilka minut z przekroczeniami czasu `endpoint-tracker`',
          causes: [
            'Chwilowe straty pakietów / jitter u ISP trafiają w agresywne limity czasu sond trackera, wywołując zbędne przełączenia POP.',
            'Niezgodność czasu życia / DPD IKEv2 z chmurowym POP SSE lub limit czasu UDP NAT-T na modemie brzegowym.'
          ],
          resolution: [
            'Sprawdź `show endpoint-tracker` oraz `show logging | include IKEV2|TRACKER`, aby odróżnić stratę sond od awarii kryptograficznego DPD.',
            'Uzgodnij timery DPD/rekey IKEv2 z zaleceniami dostawcy SSE i lekko dostrój `multiplier` / `interval` trackera, aby wchłonąć drobny jitter ISP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Szybki podręcznik triażu dla trzech symulowanych awarii w oddziałach',
        objectives: [
          'Przejrzyście odróżnić dowody ZBFW, wyczerpania NAT i klapania SIG',
          'Sformułować bezpieczne, niezakłócające pracy kroki naprawcze'
        ],
        steps: [
          'Przypadek 1: `show policy-firewall drop-stats` zwiększa `no zone-pair` przy zadaniach drukowania między VPN — podaj naprawę.',
          'Przypadek 2: `show ip nat statistics` pokazuje `63,400` aktywnych translacji i `1,250` chybień o 10:00 — podaj naprawę timerów i puli.',
          'Przypadek 3: `show endpoint-tracker` przełącza Primary SIG POP DOWN/UP co 3 minuty, podczas gdy `ping` pokazuje 2% strat — podaj naprawę.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki pojedynczy objaw natychmiast wskazuje na wyczerpanie portów DIA NAT/PAT zamiast awarii łącza ISP?',
          a: 'B1-B2: Trwające rozmowy i otwarte strony działają poprawnie, podczas gdy *zupełnie nowe* połączenia losowo zawodzą w godzinach szczytu. Szczegóły Senior: Już przydzielone translacje NAT przekazują ruch do wygaśnięcia, natomiast nowe przepływy nie mogą uzyskać portu — co widać jako rosnące `misses` w `show ip nat statistics`, gdy pojedynczy publiczny IPv4 zbliża się do ~64k równoczesnych portów TCP/UDP.'
        },
        {
          q: 'Jak ze 100% pewnością udowodnić, czy pakiet został odrzucony przez ZBFW, NAT, ACL czy routing?',
          a: 'B1-B2: Przechwyć jedno połączenie testowe w narzędziu śledzenia pakietów routera i odczytaj dokładny powód odrzucenia. Szczegóły Senior: Uruchom wąsko filtrowany IOS-XE **`debug platform packet-trace` z `fia-trace`** dla dokładnego źródłowego `/32`. Wynik Feature Invocation Array drukuje dokładną nazwę funkcji i powód odrzucenia (`DROP: ZBFW`, `NAT`, `ACL`, `IPSEC`) zamiast zgadywania.'
        },
        {
          q: 'Dlaczego NIGDY nie należy wykonywać `clear ip nat translation *` na ślepo podczas incydentu w godzinach szczytu?',
          a: 'B1-B2: Ponieważ natychmiast wyrzuca to każdego pojedynczego użytkownika w biurze z internetu naraz. Szczegóły Senior: Wyczyszczenie całej tablicy NAT zrywa wszystkie żywe przepływy TCP, SaaS, głosowe i VPN jednocześnie — tworząc ogromną burzę ponownych połączeń, która może jeszcze pogorszyć wyczerpanie CPU/PAT. Celuj w konkretne nieaktualne hosty albo bezpiecznie modyfikuj timery i rozmiar puli.'
        },
        {
          q: 'Jak odróżnić kryptograficzną niezgodność IKEv2 od klapania `endpoint-tracker` wywołanego jitterem ISP na tunelu SIG?',
          a: 'B1-B2: Niezgodność kryptograficzna nie pozwala tunelowi w ogóle utrzymać się w górze; klapanie od jittera powoduje krótkie przełączanie tam i z powrotem podczas zakłóceń sieci. Szczegóły Senior: Skoreluj `show crypto ikev2 sa` / `stats` (szukaj błędów uwierzytelniania/propozycji/DPD) z `show endpoint-tracker` (szukaj przekroczeń czasu sond / skoków RTT). Błędy kryptograficzne zwykle zawodzą trwale z `NO_SA`, a wahania jittera cyklicznie przechodzą `UP -> DOWN -> UP`.'
        }
      ]
    }
  );
})();
