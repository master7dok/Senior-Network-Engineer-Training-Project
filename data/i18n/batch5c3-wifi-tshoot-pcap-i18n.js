// Batch 5C.3 Cisco Enterprise Wireless & RF Engineering — Module Localization (2 Subcategories, 20 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, Wireshark display filters, Reason/Status codes, JSON keys, API paths, protocol names & acronyms in English.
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
    'wifi-troubleshooting-masterclass',
    {
      name: 'Майстер-клас із діагностики корпоративного Wi-Fi',
      summary:
        'Структурована діагностика інцидентів: приєднання AP, автентифікація, DHCP/DNS, RF/ефірний час, роумінг, DFS, FlexConnect, мобільність, HA та небезпроводові першопричини.'
    },
    {
      name: 'Mistrzostwo diagnostyki korporacyjnego Wi-Fi',
      summary:
        'Ustrukturyzowana diagnoza incydentów: dołączanie AP, uwierzytelnianie, DHCP/DNS, RF/czas antenowy, roaming, DFS, FlexConnect, mobilność, HA oraz przyczyny spoza Wi-Fi.'
    }
  );

  regSub(
    'cisco',
    'wifi-packet-analysis-wireshark',
    {
      name: 'Аналіз пакетів 802.11, EAPOL і CAPWAP (симульовані траси)',
      summary:
        'Захисні фільтри відображення Wireshark, кадри керування, 4-стороннє рукостискання, коди Reason/Status, траси роумінгу та розбір CAPWAP.'
    },
    {
      name: 'Analiza pakietów 802.11, EAPOL i CAPWAP (symulowane ślady)',
      summary:
        'Defensywne filtry wyświetlania Wireshark, ramki zarządzania, 4-etapowy handshake, kody Reason/Status, ślady roamingu oraz dekodowanie CAPWAP.'
    }
  );

  // =========================================================================
  // 1. wifi-ts-ap-discovery-join-bootloop
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-ap-discovery-join-bootloop',
    {
      title: 'Discovery AP, збої CAPWAP Join, прострочення сертифікатів і відновлення після Bootloop',
      designBrief:
        'Ізолювати кожен етап збою в автоматі станів приєднання AP до Catalyst 9800 — DHCP/Option 43/DNS discovery, валідація сертифікатів DTLS, розбіжність годинника, невідповідність регуляторного домену, зрив завантаження образу та bootloop — за допомогою Radioactive Tracing без перезавантаження справних AP.',
      overview:
        'AP Catalyst 91xx/CW91xx проходить суворий автомат станів перед трансляцією SSID: **Boot/PoE Negotiate -> IP/DHCP -> WLC Discovery (Primed/Opt43/DNS/Broadcast) -> DTLS Handshake (UDP 5246) -> Join Request/Response -> Image Data Download -> Config Status/Run**. Трактування кожної офлайн-AP як «потрібен перезапуск PoE» приховує детерміновані збої: прострочені сертифікати MIC/SSC, дрейф NTP за межі терміну дії сертифіката, конфлікт регуляторного домену `-ROW` проти `-E`/`-B` або перервану передачу образу у flash, що спричиняє безкінечні bootloop.',
      keyConcepts: [
        {
          term: 'Порядок пріоритету Discovery',
          detail: 'Cisco CAPWAP AP спочатку пробують збережені (primed) primary/secondary/tertiary IP контролерів WLC, потім раніше вивчені контролери mobility group, DHCP Option 43 (hex під-опція `f1` + довжина + байти IPv4), DNS `CISCO-CAPWAP-CONTROLLER.<domain>` і наостанок локальний L2 broadcast `255.255.255.255`.'
        },
        {
          term: 'Перевірка сертифіката DTLS і зсуву часу',
          detail: 'Встановлення сесії DTLS 1.2 перевіряє дати чинності AP MIC (SUDI/LSC) і WLC SSC/LSC; якщо AP не має коректного часу NTP (наприклад, застряг на 1970 чи 2015 році) або термін дії WLC SSC минув, DTLS обривається ще до обробки Join Request.'
        },
        {
          term: 'Завантаження образу проти циклу конфігурації',
          detail: 'Bootloop одразу після `Join Response` зазвичай вказує на невідповідність версії ПЗ і зависання передачі образу через CAPWAP/TFTP/HTTPS, нестачу бюджету PoE під час повного завантаження та ініціалізації радіомодулів або пошкодження bootflash, що викликає перезавантаження по watchdog.'
        }
      ],
      architectureDetails: [
        'Залежність шляху Discovery: перевіряйте IP-досяжність VLAN точок доступу до `Wireless Management Interface` (WMI) контролера WLC по **UDP 5246 (control)** і **UDP 5247 (data)**; відкидання пакетів маршрутизацією або ACL на UDP 5246 виглядає так само, як відсутній Option 43, доки ви не перевірите `show wireless stats ap join summary`.',
        'Шлюз Tag/Country і регуляторного домену: кожен регуляторний суфікс AP (наприклад, `-E`, `-B`, `-ROW`) має відповідати увімкненому коду країни у глобальній безпроводовій конфігурації Catalyst 9800 і AP RF Tag (`show ap summary` проти `show wireless country configured`); невідповідності коректно відхиляються на етапі Join/Config Check.',
        'Передумова та попередження про ризики: ніколи не вносьте зміни `wireless profile ...` і не виконуйте `clear ap config` для цілих продуктивних груп AP заради перевірки однієї несправної AP, і НЕ вмикайте застарілі обхідні шляхи `no wireless capwap dtls ...` чи прострочені сертифікати глобально в продакшені без точкового винятку безпеки та заявки на зміну.',
        'Детермінований відкат: обмежуйте Radioactive Tracing виключно однією MAC-адресою AP (`debug wireless mac <MAC> internal`) і завжди виконуйте `clear platform condition all` після збору; якщо тестуєте тимчасову зміну `ap join-profile` або Option 43, спершу збережіть попередні байти області DHCP та `show run | sec ap profile`.'
      ],
      cliTitles: [
        'Тріаж приєднання AP на Catalyst 9800 і точковий Radioactive Trace (симульовано)',
        'Консоль приєднання AP і перевірка Hex DHCP Option 43 (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless stats ap join detailed` ізолює точний етап збою (`DTLS handshake failed: certificate expired/not yet valid`, `Country code mismatch` або `Image download aborted`), а точковий файл `ra_trace_*` фіксує повну послідовність від Discovery до Join для `0053.0001.1020` без впливу на вже приєднані AP.',
      comparisonTable: {
        title: 'Діагностична матриця етапів збою AP Join',
        headers: ['Спостережуваний етап / симптом', 'Найімовірніша першопричина', 'Вирішальна перевірка', 'Перше виправлення'],
        rows: [
          ['Discovery не доходить до WLC', 'Помилка hex Option 43, немає DNS, VLAN ACL блокує UDP 5246', 'Захоплення на порті світча / `show wireless stats ap discovery`', 'Виправте байт довжини Option 43 (`f104`/`f108`) або дозвіл ACL'],
          ['Discovery OK, DTLS обірвано', 'Прострочений сертифікат AP/WLC, зсув годинника, невідповідність шифрів DTLS', '`show clock` на AP/WLC + `show crypto pki certificates`', 'Відновіть NTP; оновіть trustpoint або перевірте MIC через TAC'],
          ['Join відхилено одразу', 'Невідповідність країни/регуляторного домену або ліміт ліцензій/AP', '`show wireless stats ap join detailed`', 'Увімкніть відповідний код країни / перевірте ліцензії та site tag'],
          ['Безперервний ребут після Join Resp', 'Зрив завантаження образу (MTU/TFTP/WAN) або просідання PoE', 'Консольний лог AP + `show power inline` на світчі', 'Виправте бюджет PoE+ / UPOE або path MTU / втрати пакетів']
        ]
      },
      troubleshooting: [
        {
          symptom: '40 щойно змонтованих AP у філії надсилають `Discovery Request` у логах світча, але не з’являються у `show ap summary` на Catalyst 9800',
          causes: [
            'DHCP Option 43 закодовано як рядок ASCII замість hex TLV (`f1` + довжина + IPv4).',
            'Проміжний WAN-файрвол пропускає ICMP/ping, але відкидає UDP 5246/5247 або некоректно інспектує CAPWAP.',
            'У конфігурації кодів країн WLC відсутній регуляторний домен філіальних AP (наприклад, AP `-E` проти WLC лише з `US`).'
          ],
          resolution: [
            'Декодуйте Option 43 побайтно (`f1` + `04`/`08` + hex IP).',
            'Перевірте двонапрямлену досяжність UDP 5246/5247 за лічильниками спрацювань файрвола.',
            'Перегляньте `show wireless stats ap join detailed` на WLC і ввімкніть точний регуляторний код країни майданчика, якщо він ліцензований.'
          ]
        },
        {
          symptom: 'Одна AP циклічно завантажує прошивку, досягає 100%, перезавантажується та кожні 8 хвилин повертається в той самий цикл',
          causes: [
            'Порт PoE світча узгоджує лише 802.3af (15.4 W) замість потрібного бюджету 802.3at/bt, спричиняючи просідання живлення при старті радіо.',
            'Пошкоджений розділ flash або несумісна збірка образу контролера, яка відхиляється після ребута.'
          ],
          resolution: [
            'Перевірте `show power inline <intf> detail` та узгодження живлення LLDP/CDP на світчі доступу.',
            'Підтвердьте сумісність образу WLC із PID точки доступу й зніміть повний вивід серійної консолі перед рішенням про RMA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У якому точному порядку AP Cisco зі скинутими налаштуваннями шукає контролер Catalyst 9800 WLC?',
          a: 'B1-B2: Спочатку AP перевіряє збережені IP контролерів, потім DHCP Option 43, DNS і наприкінці широкомовний запит у локальній підмережі. Деталі Senior: Порядок такий — (1) збережені (primed)/NVRAM primary/secondary/tertiary WLC, (2) раніше підключені WLC із mobility group, (3) DHCP Option 43 TLV (`f1` + довжина в байтах + IPv4), (4) DNS-резолюція `CISCO-CAPWAP-CONTROLLER.<domain>`, і (5) L2 broadcast `255.255.255.255` на UDP 5246. Знання порядку рятує від марної діагностики DNS за наявності застарілої primed IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому AP може не пройти рукостискання CAPWAP DTLS одразу після заміни Catalyst 9800 або запуску з холодного складу?',
          a: 'B1-B2: Перевірка сертифікатів провалюється, якщо дата/час неправильні або trustpoint прострочений. Деталі Senior: DTLS перевіряє поля X.509 `notBefore`/`notAfter` у сертифікатах AP MIC/LSC та WLC SSC/LSC. Якщо NTP недоступний і годинник AP/WLC скидається на стару епоху, або SSC прострочено без оновлення, DTLS обривається ще до етапу Join Request. Завжди перевіряйте `show clock` і `show crypto pki certificates`, перш ніж звинувачувати файрвол.',
          difficulty: 'Senior'
        },
        {
          q: 'Як швидко декодувати DHCP Option 43 hex `f108.c000.020a.c000.020b` під час аварійного дзвінка?',
          a: 'B1-B2: `f1` — це тип Cisco, `08` — довжина в байтах для двох IPv4-адрес, а решта байтів — самі IP у hex. Деталі Senior: `0x08` = 8 байтів = 2 IPv4-адреси. `c0.00.02.0a` = `192.0.2.10` і `c0.00.02.0b` = `192.0.2.11`. Найчастіша помилка — задати довжину `04` для двох IP або вставити ASCII-рядок замість бінарного hex.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому потрібно збирати Radioactive Tracing по Ethernet MAC точки доступу, а не вмикати глобальний `debug capwap events` на контролері з 2 000 AP?',
          a: 'B1-B2: Глобальні debug-логи перевантажують CPU і ховають проблемну AP у шумі. Деталі Senior: На Catalyst 9800 IOS-XE команда `debug wireless mac <eth-mac> internal` фільтрує трасування умовно у обмежений файл RA trace на bootflash (`ra_trace_*`), захоплюючи Discovery, DTLS, Join і теги однієї AP із мінімальним навантаженням на control plane. Глобальний debug загрожує стрибком CPU і перезаписом буфера логів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Діагностика симульованого збою AP Join і перевірка кодування Option 43',
        objectives: [
          'Розрізняти збої Discovery, DTLS, Join і Image Download',
          'Точно кодувати hex DHCP Option 43 для кількох WLC',
          'Безпечно запускати точковий Radioactive Tracing'
        ],
        steps: [
          'Обчисліть Option 43 hex TLV для синтетичних IP контролерів `198.51.100.10` і `198.51.100.11`.',
          'Пройдіть 4 етапи збоїв у `show wireless stats ap join detailed` та прив’яжіть кожен до відповідальної команди (DHCP/Network/PKI/Power).',
          'Перевірте команду очищення `clear platform condition all` після кожної сесії RA Trace.'
        ]
      }
    },
    {
      title: 'Discovery AP, błędy CAPWAP Join, wygaśnięcie certyfikatów i odzyskiwanie z Bootloop',
      designBrief:
        'Odizoluj każdy etap awarii w automacie stanów dołączania AP do Catalyst 9800 — DHCP/Option 43/DNS discovery, walidacja certyfikatów DTLS, rozjazd zegara, niezgodność domeny regulacyjnej, przerwanie pobierania obrazu i pętle bootloop — za pomocą Radioactive Tracing bez restartu sprawnych AP.',
      overview:
        'Punkt dostępowy Catalyst 91xx/CW91xx przechodzi ścisły automat stanów przed rozgłaszaniem SSID: **Boot/PoE Negotiate -> IP/DHCP -> WLC Discovery (Primed/Opt43/DNS/Broadcast) -> DTLS Handshake (UDP 5246) -> Join Request/Response -> Image Data Download -> Config Status/Run**. Traktowanie każdego AP offline jako „wymaga restartu PoE” ukrywa deterministyczne awarie, takie jak wygasłe certyfikaty MIC/SSC, dryf NTP poza okno ważności certyfikatu, niezgodność domeny regulacyjnej `-ROW` vs `-E`/`-B` czy przerwany transfer obrazu do pamięci flash wywołujący ciągły bootloop.',
      keyConcepts: [
        {
          term: 'Kolejność priorytetów Discovery',
          detail: 'Cisco CAPWAP AP najpierw próbują zapisane (primed) adresy primary/secondary/tertiary WLC, potem wcześniej poznane kontrolery mobility group, DHCP Option 43 (hex podopcja `f1` + długość + bajty IPv4), DNS `CISCO-CAPWAP-CONTROLLER.<domain>`, a na końcu lokalny broadcast L2 `255.255.255.255`.'
        },
        {
          term: 'Bramka certyfikatu DTLS i rozjazdu zegara',
          detail: 'Negocjacja DTLS 1.2 weryfikuje daty ważności AP MIC (SUDI/LSC) oraz WLC SSC/LSC; jeśli AP nie ma poprawnego czasu NTP (np. utknął na 1970 lub 2015 roku) albo WLC SSC wygasł, DTLS kończy się przed przetworzeniem Join Request.'
        },
        {
          term: 'Pobieranie obrazu vs pętla konfiguracji',
          detail: 'Bootloop pojawiający się zaraz po `Join Response` zwykle oznacza niezgodność wersji oprogramowania i zawieszony transfer obrazu CAPWAP/TFTP/HTTPS, niewystarczający budżet PoE podczas pełnego startu/inicjalizacji radia albo uszkodzony bootflash wyzwalający reload z watchdoga.'
        }
      ],
      architectureDetails: [
        'Zależność ścieżki Discovery: zweryfikuj osiągalność IP z VLAN punktów dostępowych do `Wireless Management Interface` (WMI) na WLC po **UDP 5246 (control)** i **UDP 5247 (data)**; dropy routingu lub ACL na UDP 5246 wyglądają identycznie jak brak Option 43, dopóki nie sprawdzisz `show wireless stats ap join summary`.',
        'Bramka Tag/Country i domeny regulacyjnej: każdy sufiks regulacyjny AP (np. `-E`, `-B`, `-ROW`) musi odpowiadać włączonemu kodowi kraju w globalnej konfiguracji bezprzewodowej Catalyst 9800 i AP RF Tag (`show ap summary` vs `show wireless country configured`); niezgodność kończy się czytelnym odrzuceniem na etapie Join/Config Check.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie wprowadzaj zmian `wireless profile ...` ani `clear ap config` na produkcyjnych grupach AP, aby przetestować jeden uszkodzony AP, i NIE włączaj globalnie obejść `no wireless capwap dtls ...` ani akceptacji wygasłych certyfikatów w produkcji bez ścisłego wyjątku bezpieczeństwa i biletu zmiany.',
        'Deterministyczne wycofanie: zawężaj Radioactive Tracing wyłącznie do jednego MAC AP (`debug wireless mac <MAC> internal`) i zawsze wykonuj `clear platform condition all` po zebraniu śladu; przy tymczasowych testach `ap join-profile` lub Option 43 najpierw zapisz poprzednie bajty zakresu DHCP oraz `show run | sec ap profile`.'
      ],
      cliTitles: [
        'Diagnostyka dołączania AP na Catalyst 9800 i zawężony Radioactive Trace (symulowane)',
        'Konsola AP i weryfikacja Hex DHCP Option 43 (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless stats ap join detailed` izoluje dokładny etap błędu (`DTLS handshake failed: certificate expired/not yet valid`, `Country code mismatch` lub `Image download aborted`), a zawężony plik `ra_trace_*` rejestruje pełną sekwencję od Discovery do Join dla `0053.0001.1020` bez wpływu na działające AP.',
      comparisonTable: {
        title: 'Macierz diagnostyczna etapów awarii AP Join',
        headers: ['Obserwowany etap / objaw', 'Najbardziej prawdopodobna przyczyna', 'Rozstrzygający test', 'Pierwsza naprawa'],
        rows: [
          ['Brak Discovery na WLC', 'Błąd hex Option 43, brak DNS, ACL na VLAN blokuje UDP 5246', 'Przechwycenie na porcie switcha / `show wireless stats ap discovery`', 'Popraw bajt długości Option 43 (`f104`/`f108`) lub wpis ACL'],
          ['Discovery OK, DTLS przerwany', 'Wygasły certyfikat AP/WLC, rozjazd zegara, niezgodne szyfry DTLS', '`show clock` na AP/WLC + `show crypto pki certificates`', 'Przywróć NTP; odnów trustpoint lub sprawdź MIC z TAC'],
          ['Join natychmiast odrzucony', 'Niezgodny kraj/domena regulacyjna lub limit licencji/AP', '`show wireless stats ap join detailed`', 'Włącz właściwy kod kraju / zweryfikuj licencje i site tag'],
          ['Ciągły restart po Join Resp', 'Przerwane pobieranie obrazu (MTU/TFTP/WAN) lub spadek budżetu PoE', 'Log konsoli AP + `show power inline` na switchu', 'Napraw przydział PoE+ / UPOE lub path MTU / straty pakietów']
        ]
      },
      troubleshooting: [
        {
          symptom: '40 nowo zamontowanych AP w oddziale dochodzi do `Discovery Request` w logach switcha, lecz nigdy nie pojawia się w `show ap summary` na Catalyst 9800',
          causes: [
            'DHCP Option 43 zakodowane jako ciąg ASCII zamiast hex TLV (`f1` + długość + IPv4).',
            'Pośredni firewall WAN przepuszcza ICMP/ping, ale blokuje UDP 5246/5247 lub błędnie inspekcjonuje CAPWAP.',
            'Konfiguracja kodów krajów na WLC nie zawiera domeny regulacyjnej AP oddziału (np. AP `-E` vs WLC wyłącznie z `US`).'
          ],
          resolution: [
            'Zdekoduj bajty Option 43 pojedynczo (`f1` + `04`/`08` + hex IP).',
            'Zweryfikuj dwukierunkową osiągalność UDP 5246/5247 na podstawie liczników trafień firewalla.',
            'Sprawdź `show wireless stats ap join detailed` na WLC i włącz wymagany regulacyjny kod kraju lokalizacji, jeśli jest licencjonowany.'
          ]
        },
        {
          symptom: 'Pojedynczy AP wielokrotnie pobiera firmware, dochodzi do 100%, restartuje się i co 8 minut wpada w identyczną pętlę',
          causes: [
            'Port PoE switcha negocjuje jedynie 802.3af (15.4 W) zamiast wymaganego budżetu 802.3at/bt, powodując zanik zasilania przy rozruchu radia.',
            'Uszkodzona partycja flash lub niezgodny obraz kontrolera odrzucany po restarcie.'
          ],
          resolution: [
            'Sprawdź `show power inline <intf> detail` oraz negocjację zasilania LLDP/CDP na switchu dostępowym.',
            'Potwierdź zgodność obrazu WLC z PID punktu dostępowego i zbierz pełny log konsoli szeregowej przed decyzją RMA.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jakiej dokładnej kolejności fabrycznie nowy AP Cisco wyszukuje kontroler Catalyst 9800 WLC?',
          a: 'B1-B2: Najpierw AP sprawdza zapisane adresy IP kontrolera, następnie DHCP Option 43, DNS i na końcu lokalny broadcast w podsieci. Szczegół Senior: Kolejność to (1) zapisane (primed)/NVRAM primary/secondary/tertiary WLC, (2) wcześniej przyłączone WLC z mobility group, (3) DHCP Option 43 TLV (`f1` + długość bajtowa + IPv4), (4) zapytanie DNS `CISCO-CAPWAP-CONTROLLER.<domain>` oraz (5) broadcast L2 `255.255.255.255` na UDP 5246. Znajomość kolejności oszczędza czas przy sprawdzaniu DNS, gdy w NVRAM pozostał stary adres IP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego AP może nie przejść handshake CAPWAP DTLS zaraz po wymianie Catalyst 9800 lub uruchomieniu ze stanu cold rack?',
          a: 'B1-B2: Walidacja certyfikatów kończy się błędem, jeśli data/czas są nieprawidłowe lub trustpoint wygasł. Szczegół Senior: DTLS sprawdza daty X.509 `notBefore`/`notAfter` na certyfikatach AP MIC/LSC oraz WLC SSC/LSC. Brak NTP z domyślnym zegarem w starej epoce lub wygasły SSC przerywają DTLS przed wysłaniem Join Request. Zawsze sprawdzaj `show clock` i `show crypto pki certificates`, zanim zaczniesz podejrzewać firewall.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak szybko zdekodować DHCP Option 43 hex `f108.c000.020a.c000.020b` podczas mostka awaryjnego?',
          a: 'B1-B2: `f1` to typ Cisco, `08` to długość w bajtach dla dwóch adresów IPv4, a pozostałe bajty to oba IP w zapisie hex. Szczegół Senior: `0x08` = 8 bajtów = 2 adresy IPv4. `c0.00.02.0a` = `192.0.2.10` oraz `c0.00.02.0b` = `192.0.2.11`. Najczęstszy błąd to ustawienie długości `04` przy dwóch IP albo wklejenie tekstu ASCII zamiast binarnego hex.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Radioactive Tracing należy zbierać po Ethernet MAC punktu dostępowego zamiast globalnego `debug capwap events` na kontrolerze z 2 000 AP?',
          a: 'B1-B2: Globalne debugi przeciążają CPU i gubią problematyczny AP w szumie. Szczegół Senior: Na Catalyst 9800 IOS-XE polecenie `debug wireless mac <eth-mac> internal` stosuje warunkowe filtrowanie do ograniczonego pliku RA trace na bootflash (`ra_trace_*`), zapisując Discovery, DTLS, Join i ocenę tagów jednego AP przy minimalnym narzucie. Globalny debug grozi skokiem CPU i nadpisaniem bufora logów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Diagnoza symulowanej awarii AP Join i walidacja kodowania Option 43',
        objectives: [
          'Rozróżniaj awarie Discovery, DTLS, Join oraz Image Download',
          'Poprawnie koduj hex DHCP Option 43 dla wielu WLC',
          'Bezpiecznie uruchamiaj zawężony Radioactive Tracing'
        ],
        steps: [
          'Oblicz Option 43 hex TLV dla syntetycznych adresów WLC `198.51.100.10` i `198.51.100.11`.',
          'Przeanalizuj 4 etapy awarii w `show wireless stats ap join detailed` i przypisz każdy do właściwego zespołu (DHCP/Network/PKI/Power).',
          'Zweryfikuj polecenie czyszczące `clear platform condition all` po każdej sesji RA Trace.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. wifi-ts-capwap-mtu-fragmentation
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-capwap-mtu-fragmentation',
    {
      title: 'CAPWAP Path MTU, фрагментація з DF-bit, чорна діра ICMP PTB і асиметрична маршрутизація',
      designBrief:
        'Діагностувати тихі зависання CAPWAP join, зламані рукостискання DTLS і зависання клієнтських HTTPS/TLS сесій, спричинені накладними витратами WAN/VPN/GRE/IPsec, відкиданням ICMP Fragmentation Needed (Type 3 Code 4) або асиметричними зворотними шляхами між AP та Catalyst 9800.',
      overview:
        'Інкапсуляція CAPWAP додає IPv4 (20 B) + UDP (8 B) + заголовок CAPWAP (8–16 B) + опційний DTLS (29–53+ B) навколо корисного навантаження 802.11. У кампусних 1500-байтних Ethernet-лінках це працює через фрагментацію IP або виявлення CAPWAP Path MTU; на оверлеях MPLS/IPsec/SD-WAN (ефективне MTU 1360–1440 B), де файрволи відкидають **ICMP Type 3 Code 4 (Packet Too Big)**, малі кадри (ping, DNS, Discovery Request) проходять, а великі повідомлення DTLS Certificate, блоки образу AP або клієнтські пакети TLS ServerHello тихо зникають.',
      keyConcepts: [
        {
          term: 'Бюджет накладних витрат (CAPWAP проти DTLS проти IPsec)',
          detail: 'Внутрішній 1500-байтний пакет IP плюс зовнішні заголовки Ethernet/IP/UDP/CAPWAP перевищує 1500 B. При передачі через IPsec/GRE/VXLAN із DF=1 без зворотного зв’язку PMTUD великі кадри потрапляють у тиху чорну діру, тоді як 64-байтні пінги ICMP залишаються зеленими.'
        },
        {
          term: 'Чорна діра ICMP PTB і пастки фрагментації',
          detail: 'RFC 1191 PMTUD залежить від маршрутизаторів, які надсилають ICMP Type 3 Code 4 (`Fragmentation Needed`), і файрволів, що пропускають його назад відправнику. Блокування всього ICMP ламає динамічне зменшення MTU, а перевантаження апаратного перескладання фрагментів на WLC/файрволах знижує пропускну здатність під сплесками.'
        },
        {
          term: 'Асиметрична досяжність у stateful-файрволах',
          detail: 'Якщо трафік AP-до-WLC UDP 5246/5247 виходить через Firewall A і повертається через Firewall B (або непередбачувано NAT-иться), таблиці сесій відкидають зворотні пакети після тайм-ауту discovery, що виглядає як періодичне флапування join.'
        }
      ],
      architectureDetails: [
        'Завжди вимірюйте ефективне наскрізне MTU двонапрямлено між шлюзом підмережі AP та WMI IP контролера WLC за допомогою пінгів із DF-bit: **Cisco IOS-XE `ping <dest> size <L3_BYTES> df-bit`** задає загальний розмір L3-пакета IPv4 (включно з 20 B IP + 8 B ICMP), тоді як **Linux `ping -M do -s <PAYLOAD>`** задає лише payload ICMP (`L3 = payload + 28`).',
        'В AP Join Profiles на Catalyst 9800 обережно оцінюйте налаштування `capwap path-mtu-discovery` / `capwap window size` на WAN/супутникових/високолатентних каналах; пам’ятайте, що CAPWAP control PMTUD не виправляє автоматично клієнтський TCP MSS усередині тунелів central switching без `ip tcp adjust-mss` на маршрутизованих транзитних інтерфейсах.',
        'Передумова та попередження про ризики: ніколи сліпо не зменшуйте MTU всієї VLAN ядра кампусу до 1300 B і не вимикайте глобально перевірку DF-bit на шлюзах безпеки, щоб приховати один зламаний WAN-тунель. Обмежуйте MSS clamping і MTU тунелю лише проблемним WAN/overlay інтерфейсом.',
        'Детермінований відкат: перед редагуванням зафіксуйте наявні параметри `ip mtu`, `ip tcp adjust-mss` та MTU в AP Join Profile; перевірте результат серією пінгів DF-bit і клієнтським тестом HTTPS/великого POST перед закриттям вікна змін.'
      ],
      cliTitles: [
        'Двонапрямлений тест DF-bit MTU і перевірка CAPWAP MTU на WLC (симульовано)',
        'Точковий MSS Clamp на WAN-тунелі та дозвіл ICMP PTB (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): пінг IOS-XE з DF-bit падає на `size 1500` (1500 B загального L3-пакета IPv4) і проходить на `size 1420` (еквівалент Linux `ping -M do -s 1392`), виявляючи стелю WAN-шляху 1420 байтів. Дозвіл ICMP PTB і clamping TCP MSS до `1360` на `Tunnel100` усуває зависання сертифікатів DTLS та клієнтських HTTPS-сесій.',
      comparisonTable: {
        title: 'Матриця симптомів CAPWAP Path MTU та асиметрії',
        headers: ['Симптом', 'Патерн розміру пакетів', 'Ймовірний дефект', 'Цільова перевірка'],
        rows: [
          ['AP Discovery OK, DTLS зависає на ServerHello/Cert', 'Малі (<300 B) OK; великі (>1200 B) зникають', 'Чорна діра MTU DF=1 блокує сертифікати DTLS', 'Серія пінгів DF-bit + логи ICMP Type 3 Code 4 на файрволі'],
          ['Ping працює, малі сторінки відкриваються, TLS/POST висить', 'SYN/ACK OK; повний TCP-сегмент зупиняється', 'Клієнтський TCP MSS перевищує MTU тунелю без ICMP PTB', 'PCAP на WLC/роутері з перевіркою `ICMP PTB` / MSS'],
          ['AP приєднується на 30 с і циклічно відвалюється', 'Періодичні сплески control-пакетів губляться', 'Асиметрична маршрутизація через stateful-файрвол або тайм-аут NAT', 'Трасування прямого/зворотного шляху + лічильники дропів сесій файрвола'],
          ['Сплеск CPU через перескладання фрагментів на WLC', 'Висока частка фрагментів IPv4 MF=1', 'Великі пакети central switching без clamping фрагментуються на AP', 'Перевірте лічильники збоїв перескладання `show ip traffic` + `capwap` MTU']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Філіальні AP проходять 64-байтний ping і CAPWAP Discovery, але назавжди зависають у стані `DTLS Connecting` після перемикання на SD-WAN',
          causes: [
            'Оверлей SD-WAN зменшив path MTU з 1500 B до ~1400 B, а повідомлення сертифіката DTLS між AP і WLC перевищили MTU із встановленим DF bit.',
            'ACL безпеки блокує ICMP Type 3 Code 4, тож відправник не дізнається про менше MTU шляху.'
          ],
          resolution: [
            'Виконайте двонапрямлений тест пінгами DF-bit між VLAN філіальних AP і WLC WMI.',
            'Дозвольте ICMP Type 3 Code 4 наскрізно й коректно налаштуйте MTU CAPWAP/тунелю (або перевірте узгодження `capwap path-mtu` на AP).'
          ]
        },
        {
          symptom: 'Клієнти на Central-Switched SSID отримують IP і DNS працює, але входи Office 365/HTTPS крутяться нескінченно, тоді як локальний FlexConnect працює',
          causes: [
            'Трафік Central Switching проходить через тунель CAPWAP по WAN із вужчим MTU, ніж локальний вихід, тихо відкидаючи повнорозмірні TLS-сегменти.'
          ],
          resolution: [
            'Перевірте `ip tcp adjust-mss` на межі WAN/тунелю, який переносить клієнтські VLAN до WLC (не ставте довільно MSS нижче 1280 без доказів), і переконайтеся, що ICMP PTB не блокується.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому AP може пінгувати Catalyst 9800 по ICMP, але зазнавати збою рукостискання DTLS одразу після міграції каналу WAN?',
          a: 'B1-B2: Малі пінги поміщаються в тунель, а більші пакети сертифікатів відкидаються. Деталі Senior: Стандартні пінги мають 64–100 байтів; пакети сертифікатів DTLS та образу AP наближаються до 1400–1500 байтів. Коли канал MPLS/IPsec/SD-WAN зменшує path MTU і блокує ICMP Type 3 Code 4 (Packet Too Big), кадри з DF-bit зникають тихо (чорна діра PMTUD).',
          difficulty: 'Senior'
        },
        {
          q: 'У Cisco IOS-XE проти Linux у чому різниця між `ping 192.0.2.10 size 1472 df-bit` і `ping -M do -s 1472 192.0.2.10`?',
          a: 'B1-B2: В IOS-XE `size` враховує весь IP-пакет, а в Linux `-s` рахує лише payload ICMP. Деталі Senior: У Cisco IOS-XE `size 1472` надсилає **1472-байтний загальний L3-пакет IPv4** (1444 B ICMP payload + 20 B IP + 8 B ICMP). У Linux `-s 1472` надсилає **1500-байтний загальний пакет IPv4** (1472 + 28). Плутанина спричиняє 28-байтну похибку під час діагностики WAN MTU.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи виправляє `ip tcp adjust-mss` фрагментовані UDP-пакети даних CAPWAP?',
          a: 'B1-B2: Ні, MSS впливає лише на TCP-з’єднання під час 3-стороннього рукостискання. Деталі Senior: UDP-трафік (CAPWAP control/data, QUIC/HTTP3, VoIP RTP, DTLS) не має опції TCP SYN MSS. Виправлення чорних дір UDP потребує точного Path MTU Discovery (RFC 1191 / RFC 4821), дозволу ICMP Type 3 Code 4 або контролю MTU інкапсуляції нижче стелі фізичного чи оверлейного каналу.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться, якщо трафік AP-до-WLC іде асиметричним маршрутом через два stateful-файрволи?',
          a: 'B1-B2: Другий файрвол не бачить початкового рукостискання й відкидає зворотні пакети. Деталі Senior: Stateful-файрволи вимагають, щоб обидва напрямки UDP 5246/5247 проходили через одну таблицю сесій (або active-active синхронізацію станів). Асиметрія призводить до дропів Discovery Responses або DTLS ACK як несподіваного UDP, викликаючи хронічне флапування join.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення та усунення симульованої чорної діри CAPWAP PMTUD',
        objectives: [
          'Розрізняти ICMP payload і загальний розмір L3-пакета в різних ОС',
          'Виявляти тихі дропи за допомогою DF-bit тестів',
          'Застосовувати точковий дозвіл ICMP PTB і TCP MSS remediation'
        ],
        steps: [
          'Обчисліть байтові накладні витрати CAPWAP + IPv4 + UDP + IPsec ESP для 1500-байтного клієнтського Ethernet payload.',
          'Складіть план двонапрямного тестування DF-bit від шлюзу підмережі AP до WLC WMI (`192.0.2.10`).',
          'Порівняйте поведінку клієнтського QUIC (UDP 443) проти TCP TLS над чорною дірою MTU 1380 байтів.'
        ]
      }
    },
    {
      title: 'CAPWAP Path MTU, fragmentacja DF-bit, czarna dziura ICMP PTB i routing asymetryczny',
      designBrief:
        'Diagnozuj ciche zawieszanie dołączania CAPWAP, błędy handshake DTLS oraz wiszące połączenia HTTPS/TLS klientów wywołane narzutem WAN/VPN/GRE/IPsec, blokadą ICMP Fragmentation Needed (Type 3 Code 4) lub asymetrycznymi ścieżkami powrotnymi między AP a Catalyst 9800.',
      overview:
        'Enkapsulacja CAPWAP dodaje IPv4 (20 B) + UDP (8 B) + nagłówek CAPWAP (8–16 B) + opcjonalny DTLS (29–53+ B) do ramek 802.11. W kampusowych łączach Ethernet 1500 B działa to przez fragmentację IP lub CAPWAP Path MTU discovery; na nakładkach MPLS/IPsec/SD-WAN (efektywne MTU 1360–1440 B), gdzie firewalle blokują **ICMP Type 3 Code 4 (Packet Too Big)**, małe ramki (ping, DNS, Discovery Request) przechodzą, podczas gdy duże komunikaty DTLS Certificate, bloki obrazu AP albo pakiety TLS ServerHello po cichu znikają.',
      keyConcepts: [
        {
          term: 'Budżet narzutu (CAPWAP vs DTLS vs IPsec)',
          detail: 'Wewnętrzny pakiet IP 1500 B plus zewnętrzne nagłówki Ethernet/IP/UDP/CAPWAP przekracza 1500 B. Jeśli podróżuje przez IPsec/GRE/VXLAN z DF=1 bez informacji zwrotnej PMTUD, duże ramki wpadają w cichą czarną dziurę, podczas gdy 64-bajtowe pingi ICMP pozostają zielone.'
        },
        {
          term: 'Czarna dziura ICMP PTB i pułapki fragmentacji',
          detail: 'RFC 1191 PMTUD wymaga, aby routery wysyłały ICMP Type 3 Code 4 (`Fragmentation Needed`), a firewalle przepuszczały je z powrotem do nadawcy. Blokowanie całego ICMP psuje dynamiczne zmniejszanie MTU, a przeciążenie sprzętowego składania fragmentów na WLC/firewallach obniża przepustowość przy skokach ruchu.'
        },
        {
          term: 'Asymetryczna osiągalność w firewallach stateful',
          detail: 'Gdy ruch AP-do-WLC UDP 5246/5247 przechodzi przez Firewall A i wraca przez Firewall B (lub podlega nieprzewidywalnemu NAT), tablice sesji zrzucają pakiety powrotne po wygaśnięciu discovery, co objawia się okresowym flappingiem join.'
        }
      ],
      architectureDetails: [
        'Zawsze mierz efektywne MTU end-to-end dwukierunkowo między bramą podsieci AP a WMI IP kontrolera WLC pingami z DF-bit: **Cisco IOS-XE `ping <dest> size <L3_BYTES> df-bit`** określa całkowity rozmiar pakietu L3 IPv4 (z 20 B IP + 8 B ICMP), natomiast **Linux `ping -M do -s <PAYLOAD>`** oznacza wyłącznie payload ICMP (`L3 = payload + 28`).',
        'W profilach AP Join Profile na Catalyst 9800 ostrożnie oceniaj dostrajanie `capwap path-mtu-discovery` / `capwap window size` na łączach WAN/satelitarnych/wysokoopóźnieniowych; pamiętaj, że CAPWAP control PMTUD nie naprawia automatycznie klienckiego TCP MSS w tunelach central switching bez `ip tcp adjust-mss` na routowanych interfejsach tranzytowych.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie obniżaj na ślepo MTU całego VLAN rdzenia kampusu do 1300 B ani nie wyłączaj globalnie sprawdzania DF-bit na bramach bezpieczeństwa, by zamaskować jeden wadliwy tunel WAN. Zawężaj MSS clamping i MTU tunelu ściśle do ograniczonego interfejsu WAN/overlay.',
        'Deterministyczne wycofanie: zapisz istniejące parametry `ip mtu`, `ip tcp adjust-mss` oraz MTU w AP Join Profile przed zmianą; sprawdź efekt sweepem DF-bit oraz testem HTTPS/dużego POST klienta przed zamknięciem okna zmian.'
      ],
      cliTitles: [
        'Dwukierunkowy sweep DF-bit MTU i inspekcja CAPWAP MTU na WLC (symulowane)',
        'Celowany MSS Clamp na tunelu WAN i reguła ICMP PTB (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): ping DF-bit w IOS-XE nie przechodzi przy `size 1500` (1500 B całego pakietu L3 IPv4) i przechodzi przy `size 1420` (odpowiednik Linux `ping -M do -s 1392`), wskazując limit ścieżki WAN równy 1420 B. Przepuszczenie ICMP PTB i ustawienie TCP MSS na `1360` na `Tunnel100` usuwa zastoje certyfikatów DTLS i wiszące sesje HTTPS.',
      comparisonTable: {
        title: 'Macierz objawów CAPWAP Path MTU i asymetrii',
        headers: ['Objaw', 'Wzorzec rozmiaru pakietu', 'Prawdopodobna usterka', 'Test celowany'],
        rows: [
          ['AP Discovery OK, DTLS wisi na ServerHello/Cert', 'Małe (<300 B) OK; duże (>1200 B) gubione', 'Czarna dziura MTU DF=1 blokuje certyfikaty DTLS', 'Sweep ping DF-bit + logi ICMP Type 3 Code 4 na firewallu'],
          ['Ping działa, mała strona ładuje się, TLS/POST wisi', 'SYN/ACK OK; pełny segment TCP staje', 'TCP MSS klienta przekracza MTU tunelu bez ICMP PTB', 'Przechwycenie na WLC/routerze z inspekcją `ICMP PTB` / MSS'],
          ['AP dołącza na 30 s i rozłącza się cyklicznie', 'Okresowe serie control tracone', 'Asymetryczny routing przez firewall stateful lub timeout NAT', 'Śledzenie ścieżki w obie strony + liczniki dropów sesji firewalla'],
          ['Skok CPU składania fragmentów na WLC', 'Dużo fragmentów IPv4 MF=1', 'Duże pakiety central switching bez clamping fragmentowane per AP', 'Sprawdź błędy reassembly w `show ip traffic` + `capwap` MTU']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP w oddziale przechodzą 64-bajtowy ping i CAPWAP Discovery, lecz na stałe zatrzymują się w stanie `DTLS Connecting` po przełączeniu na SD-WAN',
          causes: [
            'Nakładka SD-WAN obniżyła path MTU z 1500 B do ~1400 B, a komunikaty certyfikatu DTLS między AP i WLC przekroczyły MTU z bitem DF.',
            'ACL bezpieczeństwa blokuje ICMP Type 3 Code 4, więc nadawca nigdy nie poznaje mniejszego MTU ścieżki.'
          ],
          resolution: [
            'Wykonaj dwukierunkowy sweep pingów DF-bit między VLAN AP oddziału a WLC WMI.',
            'Przepuść ICMP Type 3 Code 4 end-to-end i dostosuj MTU CAPWAP/tunelu (lub sprawdź negocjację `capwap path-mtu` na AP).'
          ]
        },
        {
          symptom: 'Klienci na Central-Switched SSID dostają poprawny IP i DNS działa, lecz logowania Office 365/HTTPS kręcą się bez końca, podczas gdy FlexConnect local breakout działa',
          causes: [
            'Ruch Central Switching biegnie tunelem CAPWAP przez WAN o niższym MTU niż wyjście lokalne, cicho gubiąc pełnowymiarowe segmenty TLS.'
          ],
          resolution: [
            'Zweryfikuj `ip tcp adjust-mss` na brzegu WAN/tunelu przenoszącym VLAN-y klientów do WLC (nie ustawiaj arbitralnie MSS poniżej 1280 bez dowodu) i potwierdź odblokowanie ICMP PTB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego AP może pingować Catalyst 9800 po ICMP, ale nie przechodzi handshake DTLS zaraz po migracji łącza WAN?',
          a: 'B1-B2: Małe pingi mieszczą się w tunelu, a większe pakiety certyfikatów są odrzucane. Szczegół Senior: Standardowe pingi mają 64–100 bajtów; pakiety certyfikatów DTLS i transferu obrazu AP sięgają 1400–1500 bajtów. Gdy łącze MPLS/IPsec/SD-WAN zmniejsza path MTU i blokuje ICMP Type 3 Code 4 (Packet Too Big), ramki z ustawionym DF znikają po cichu (czarna dziura PMTUD).',
          difficulty: 'Senior'
        },
        {
          q: 'W Cisco IOS-XE vs Linux jaka jest różnica między `ping 192.0.2.10 size 1472 df-bit` a `ping -M do -s 1472 192.0.2.10`?',
          a: 'B1-B2: W IOS-XE `size` liczy cały pakiet IP, a w Linux `-s` wyłącznie payload ICMP. Szczegół Senior: W Cisco IOS-XE `size 1472` wysyła **całkowity pakiet L3 IPv4 o rozmiarze 1472 B** (1444 B payload ICMP + 20 B IP + 8 B ICMP). W Linuxie `-s 1472` wysyła **1500 B pakietu całkowitego IPv4** (1472 + 28). Pomylenie tych wartości daje błąd 28 bajtów na mostkach diagnostycznych WAN.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy ustawienie `ip tcp adjust-mss` naprawia fragmentowane pakiety danych UDP CAPWAP?',
          a: 'B1-B2: Nie, MSS wpływa wyłącznie na połączenia TCP podczas 3-way handshake. Szczegół Senior: Ruch UDP (CAPWAP control/data, QUIC/HTTP3, VoIP RTP, DTLS) nie ma opcji TCP SYN MSS. Usuwanie czarnych dziur UDP wymaga poprawnego Path MTU Discovery (RFC 1191 / RFC 4821), przepuszczania ICMP Type 3 Code 4 albo utrzymywania MTU enkapsulacji poniżej limitu fizycznego/nakładki.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy ruch AP-do-WLC idzie trasą asymetryczną przez dwa firewalle stateful?',
          a: 'B1-B2: Drugi firewall nie widzi początkowego handshake i odrzuca pakiety powrotne. Szczegół Senior: Firewalle stateful wymagają, aby oba kierunki UDP 5246/5247 przechodziły przez tę samą tablicę sesji (lub synchronizację active-active). Asymetria powoduje odrzucanie Discovery Responses lub DTLS ACK jako nieoczekiwanego UDP, skutkując chronicznym flappingiem dołączania AP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie i usunięcie symulowanej czarnej dziury CAPWAP PMTUD',
        objectives: [
          'Rozróżniaj payload ICMP od całkowitego rozmiaru pakietu L3 w różnych systemach',
          'Wykrywaj ciche dropy za pomocą sweepu DF-bit',
          'Stosuj celowane reguły ICMP PTB i TCP MSS'
        ],
        steps: [
          'Oblicz narzut bajtowy CAPWAP + IPv4 + UDP + IPsec ESP dla 1500-bajtowego ładunku Ethernet klienta.',
          'Zaprojektuj plan dwukierunkowego sweepu DF-bit od bramy podsieci AP do WLC WMI (`192.0.2.10`).',
          'Porównaj zachowanie klienckiego QUIC (UDP 443) vs TCP TLS na czarnej dziurze MTU 1380 B.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. wifi-ts-ssid-assoc-eap-radius
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-ssid-assoc-eap-radius',
    {
      title: 'Відсутній SSID, відхилення Association, збої сертифікатів/EKU EAP-TLS і тайм-аути RADIUS',
      designBrief:
        'Простежити збої підключення корпоративних клієнтів наскрізно через прив’язку Policy/Site/RF Tag на Catalyst 9800, відхилення 802.11 Association, невідповідності ланцюжка сертифікатів клієнта/сервера та Extended Key Usage (EKU) в EAP-TLS, а також проблеми спільного секрету або тайм-аути RADIUS.',
      overview:
        'Коли користувачі повідомляють «зникла мережа Wi-Fi» або «постійно просить пароль», дефект знаходиться на одному з чотирьох рівнів: (1) **прив’язка Tag-до-AP** (WLAN не додано до Policy Profile / Site Tag / діапазону RF), (2) **802.11 Auth/Assoc** (діапазон/PMF/SAE/вичерпання AID), (3) **узгодження EAP-TLS** (відсутня довіра до CA, прострочений сертифікат, неправильний EKU `1.3.6.1.5.5.7.3.2`/`1.3.6.1.5.5.7.3.1`, невідповідність SAN) або (4) **транспорт RADIUS** (невідповідність NAS IP контролера, невірний shared secret, заблокований UDP 1812, спрацювання dead-timer сервера).',
      keyConcepts: [
        {
          term: 'Тріада тегів Catalyst 9800 (чому SSID відсутній)',
          detail: 'WLAN з’являється на радіомодулі AP ЛИШЕ якщо: (а) WLAN має статус `enabled` і включено в **Policy Profile**, (b) Policy Profile прив’язано до **Policy Tag**, (c) AP володіє цим **Policy Tag**, і (d) радіополітика WLAN включає потрібний діапазон (2.4/5/6 GHz), тоді як радіо AP у стані `UP`.'
        },
        {
          term: 'Пастки сертифікатів і EKU в EAP-TLS',
          detail: 'Взаємний TLS вимагає, щоб клієнти довіряли кореневому/проміжному CA сервера RADIUS (із відповідним CN/SAN), А сервер RADIUS довіряв ланцюжку CA клієнта з **Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)**. Сертифікати сервера повинні містити **Server Authentication EKU (`1.3.6.1.5.5.7.3.1`)**. Недоступність CRL/OCSP також може спричиняти тихі тайм-аути EAP.'
        },
        {
          term: 'RADIUS Dead-Time проти невідповідності Shared-Secret',
          detail: 'Невірний shared secret породжує пошкоджений `Message-Authenticator` / нечитабельні відповіді (WLC логує `RADIUS failure` / `MAB/802.1X fail`), а недоступний UDP 1812 вичерпує спроби й переводить AAA-сервер у стан `DEAD` — тимчасово ламаючи наступні автентифікації навіть після відновлення, якщо dead-time задовгий.'
        }
      ],
      architectureDetails: [
        'Завжди співставляйте три журнали/годинники одночасно: Catalyst 9800 `show wireless client mac-address <MAC> detail` + RA Trace, Cisco ISE Live Logs (код відмови AuthN/AuthZ і крок збою) та журнали подій клієнтського супліканта ОС (наприклад, Windows WLAN-AutoConfig Event 8002 / macOS unified log).',
        'Дивіться на точку обриву **EAP-Request/Identity** проти **EAP-TLS ServerHello**: зупинка до потрапляння `Access-Request` на ISE означає дефект WLAN/AAA Method List/NAS source IP на WLC; зупинка під час рукостискання TLS зазвичай вказує на недовіру до сертифіката, фрагментацію MTU великого ланцюжка сертифікатів або відхилення EKU/OCSP.',
        'Передумова та попередження про ризики: ніколи не послаблюйте безпеку глобально (вилучення `Server Certificate Validation` на суплікантах, вибір `Any` CA або вимкнення PMF на WPA3 SSID) для обходу збою EAP-TLS — це відкриває облікові дані/сесії для перехоплення Evil Twin.',
        'Детермінований відкат: збережіть наявні конфігурації `wlan <name>`, `wireless profile policy <name>` і `aaa group server radius <name>` перед змінами; тестуйте нові визначення EAP/RADIUS на канарейковому SSID (`WLAN-CANARY`), перш ніж торкатися корпоративних SSID.'
      ],
      cliTitles: [
        'Перевірка відсутнього SSID і 802.1X/RADIUS клієнта на Catalyst 9800 (симульовано)',
        'Офлайн-перевірка ланцюжка сертифікатів та EKU EAP-TLS (лабораторний OpenSSL)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ap tag summary` підтверджує, чи має `AP-BLDG1-04` тег `TAG-POL-CORP`; `show aaa servers` підсвічує стан `DEAD` або сплески `Timeout` щодо `198.51.100.50:1812`; OpenSSL виявляє відсутній EKU `TLS Web Client Authentication` на перевипущеному сертифікаті пристрою.',
      comparisonTable: {
        title: 'Ізоляція збоїв SSID / Association / EAP-TLS / RADIUS',
        headers: ['Ознака збою', 'Рівень', 'Точна підказка ISE / WLC', 'Виправлення'],
        rows: [
          ['SSID відсутній на радіо AP', 'C9800 Tag/Policy', 'Відсутнє зіставлення Policy Tag або радіо `Admin Down`', 'Додайте WLAN у Policy Profile + Policy Tag; перевірте діапазон'],
          ['Клієнт одразу отримує `Assoc Denied`', '802.11 Mgmt', 'Status 17 (AID заповнено), невідповідність PMF/SAE або MAC-фільтр', 'Перевірте ліміт AID, WPA2/WPA3 transition і прапорці PMF'],
          ['ISE логує `5411 / Supplicant stopped responding`', 'EAP-TLS', 'Клієнт відхилив серверний сертифікат ISE (CA/SAN/EKU) або фрагментацію MTU', 'Розгорніть Root CA + звірте SAN; підберіть RADIUS framed-MTU ~1300'],
          ['WLC позначає RADIUS-сервер як `DEAD`', 'Транспорт RADIUS', 'Тайм-аут UDP 1812, невірний NAS IP або shared secret', 'Перевірте ACL/маршрутизацію, source-interface і точний shared secret']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після встановлення нового серверного сертифіката RADIUS на ISE усі ноутбуки iOS/Windows миттєво падають на EAP-TLS, а старі MAB-принтери продовжують працювати',
          causes: [
            'У новому сертифікаті ISE бракує проміжного ланцюжка CA або EKU `Server Authentication`.',
            'Профіль супліканта закріплено за старим відбитком сертифіката або FQDN не збігається з новим SAN.'
          ],
          resolution: [
            'Перевірте ланцюжок EAP-сертифіката ISE та SAN відносно налаштувань клієнтського супліканта (MAB повністю оминає TLS, тому принтери й далі підключаються).',
            'Коректно оновіть профіль довіри GPO/MDM замість вимкнення валідації сертифіката.'
          ]
        },
        {
          symptom: 'Користувачі отримують тайм-аут RADIUS на одному з двох вузлів Catalyst 9800 HA після перемикання WLC',
          causes: [
            'Резервний/новий NAS IP відсутній у списку Network Devices на ISE або не синхронізовано RADIUS shared secret.',
            'ACL на транзитному файрволі дозволяє основну IP WLC, але не вторинну management/source IP.'
          ],
          resolution: [
            'Переконайтеся, що `ip radius source-interface` вказує на WMI / спільну HA IP, зареєстровану в ISE, а не на локальну IP шасі.',
            'Підтвердьте в ISE `Live Logs`, що вхідний `Access-Request` надходить саме з цієї source IP контролера.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які точні об’єкти потрібні на Catalyst 9800, перш ніж щойно створений WLAN почне транслювати beacon-кадри з AP?',
          a: 'B1-B2: WLAN має бути увімкнено, додано до Policy Profile, прив’язано до Policy Tag і призначено AP. Деталі Senior: Крім того, Radio Policy у WLAN має відповідати робочому діапазону AP (2.4/5/6 GHz), Site Tag має утримувати AP у здоровому робочому стані, а сам Policy Profile повинен мати `state enabled`. Забутий enable на Policy Profile або невідповідна радіополітика — класичні тихі причини зникнення SSID.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в ISE Live Logs з’являється `5411 / Supplicant stopped responding` одразу після великого повідомлення сертифіката EAP-TLS ServerHello?',
          a: 'B1-B2: Або клієнт не довіряє сертифікату, або пакет завеликий і губиться. Деталі Senior: Два різних сценарії дають однаковий симптом: (1) клієнт відкидає сертифікат сервера (недовірений CA, прострочення, невідповідний SAN/EKU) і тихо обриває TLS, або (2) завеликі фрагменти RADIUS/EAP-TLS потрапляють у чорну діру MTU. Перевірте RADIUS `Framed-MTU` (типово ~1300 B) і перехопіть пакети EAP-TLS alert на клієнті або AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ноутбуки EAP-TLS перестали автентифікуватися одразу після оновлення PKI, тоді як принтери штрихкодів із MAB залишилися в мережі?',
          a: 'B1-B2: MAB не використовує сертифікати. Деталі Senior: MAB надсилає простий RADIUS `Access-Request` із MAC-адресою замість логіна/пароля, повністю оминаючи TLS-тунель. Одночасний збій лише EAP-TLS прямо вказує на ланцюжки довіри PKI, EKU (`1.3.6.1.5.5.7.3.1`/`.2`), прив’язку SAN/FQDN, доступність CRL/OCSP або розмір фрагментів сертифіката RADIUS EAP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на Catalyst 9800 потрібно явно задавати `ip radius source-interface` у `aaa group server radius`?',
          a: 'B1-B2: Щоб запити RADIUS завжди виходили з однієї передбачуваної IP, зареєстрованої в ISE. Деталі Senior: Без явної прив’язки source-interface запити можуть виходити з інтерфейсної IP, обраної таблицею маршрутизації, яка не авторизована як Network Device в ISE чи не дозволена в ACL файрвола, викликаючи тихі дропи після змін маршрутизації або перемикання HA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Дерево відмов 802.1X/EAP-TLS та відсутнього SSID',
        objectives: [
          'Провести аудит тріади тегів Catalyst 9800 для трансляції WLAN',
          'Перевірити цілісність ланцюжка і EKU X.509',
          'Співставити RA Trace WLC з етапами ISE Live Log'
        ],
        steps: [
          'Відстежте відсутній корпоративний SSID на симульованій AP із `default-policy-tag` замість `TAG-POL-CORP`.',
          'Розрізніть невідповідність RADIUS shared secret від дропу ACL UDP 1812 за лічильниками WLC та ISE Live Logs.',
          'Складіть чеклист безпростійної ротації сертифікатів: ланцюжок CA, SAN, EKU і `Framed-MTU`.'
        ]
      }
    },
    {
      title: 'Brak SSID, odrzucenie Association, błędy certyfikatów/EKU EAP-TLS i timeouty RADIUS',
      designBrief:
        'Prześledź błędy onboardingu enterprise end-to-end przez mapowanie Policy/Site/RF Tag na Catalyst 9800, odrzucenia 802.11 Association, niezgodności łańcucha certyfikatów i Extended Key Usage (EKU) w EAP-TLS oraz błędy współdzielonego sekretu lub timeouty RADIUS.',
      overview:
        'Gdy użytkownicy zgłaszają „sieć Wi-Fi zniknęła” albo „ciągle pyta o hasło”, usterka leży w jednej z czterech warstw: (1) **powiązanie Tag-do-AP** (WLAN niepodpięty do Policy Profile / Site Tag / pasma RF), (2) **802.11 Auth/Assoc** (pasmo/PMF/SAE/wyczerpanie AID), (3) **negocjacja EAP-TLS** (brak zaufania CA, wygasły certyfikat, błędne EKU `1.3.6.1.5.5.7.3.2`/`1.3.6.1.5.5.7.3.1`, niezgodność SAN) lub (4) **transport RADIUS** (błędny NAS IP WLC, zły shared secret, zablokowany UDP 1812, uruchomiony dead-timer serwera).',
      keyConcepts: [
        {
          term: 'Triada tagów Catalyst 9800 (dlaczego brakuje SSID)',
          detail: 'WLAN pojawia się na radiu AP WYŁĄCZNIE wtedy, gdy: (a) WLAN ma stan `enabled` i należy do **Policy Profile**, (b) Policy Profile jest podpięty do **Policy Tag**, (c) AP ma ten **Policy Tag**, oraz (d) polityka radiowa WLAN obejmuje dane pasmo (2.4/5/6 GHz), gdy radio AP jest `UP`.'
        },
        {
          term: 'Pułapki certyfikatów i EKU w EAP-TLS',
          detail: 'Wzajemny TLS wymaga, aby klienci ufali Root/Intermediate CA serwera RADIUS (z pasującym CN/SAN), A serwer RADIUS ufał łańcuchowi CA klienta z **Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)**. Certyfikaty serwera muszą posiadać **Server Authentication EKU (`1.3.6.1.5.5.7.3.1`)**. Brak osiągalności CRL/OCSP również powoduje ciche timeouty EAP.'
        },
        {
          term: 'RADIUS Dead-Time vs niezgodność Shared-Secret',
          detail: 'Zły shared secret tworzy uszkodzony `Message-Authenticator` / nieczytelne odpowiedzi (WLC loguje `RADIUS failure` / `MAB/802.1X fail`), natomiast niedostępny UDP 1812 wyczerpuje ponowienia i przełącza serwer AAA w stan `DEAD` — chwilowo blokując kolejne logowania nawet po przywróceniu łączności przy zbyt długim dead-time.'
        }
      ],
      architectureDetails: [
        'Zawsze koreluj trzy źródła/zegary jednocześnie: Catalyst 9800 `show wireless client mac-address <MAC> detail` + RA Trace, Cisco ISE Live Logs (kod odrzucenia AuthN/AuthZ i krok awarii) oraz logi suplikanta OS klienta (np. Windows WLAN-AutoConfig Event 8002 / macOS unified log).',
        'Obserwuj miejsce zatrzymania **EAP-Request/Identity** vs **EAP-TLS ServerHello**: zatrzymanie przed dotarciem `Access-Request` do ISE oznacza błąd WLAN/AAA Method List/NAS source IP na WLC; zatrzymanie podczas handshake TLS zwykle oznacza problem zaufania certyfikatu, fragmentację MTU dużego łańcucha lub odrzucenie EKU/OCSP.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie obniżaj bezpieczeństwa globalnie (usuwanie `Server Certificate Validation` na suplikantach, ustawienie `Any` CA lub wyłączanie PMF na WPA3 SSID) w celu obejścia awarii EAP-TLS — naraża to poświadczenia i sesje na przechwycenie Evil Twin.',
        'Deterministyczne wycofanie: zapisz bieżące definicje `wlan <name>`, `wireless profile policy <name>` i `aaa group server radius <name>` przed zmianami; testuj nowe profile EAP/RADIUS na kanarkowym SSID (`WLAN-CANARY`) przed dotknięciem SSID produkcyjnych.'
      ],
      cliTitles: [
        'Weryfikacja brakującego SSID i klienta 802.1X/RADIUS na Catalyst 9800 (symulowane)',
        'Sprawdzenie łańcucha certyfikatów i EKU EAP-TLS offline (OpenSSL w laboratorium)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ap tag summary` potwierdza, czy `AP-BLDG1-04` posiada `TAG-POL-CORP`; `show aaa servers` wskazuje `DEAD` lub skoki `Timeout` dla `198.51.100.50:1812`; OpenSSL wykrywa brakujące EKU `TLS Web Client Authentication` na odnowionym certyfikacie urządzenia.',
      comparisonTable: {
        title: 'Izolacja błędów SSID / Association / EAP-TLS / RADIUS',
        headers: ['Objaw awarii', 'Warstwa', 'Dokładna wskazówka ISE / WLC', 'Naprawa'],
        rows: [
          ['SSID nieobecny na radiu AP', 'C9800 Tag/Policy', 'Brak mapowania Policy Tag lub radio `Admin Down`', 'Podepnij WLAN w Policy Profile + Policy Tag; sprawdź pasmo'],
          ['Klient natychmiast dostaje `Assoc Denied`', '802.11 Mgmt', 'Status 17 (AID pełny), niezgodność PMF/SAE lub filtr MAC', 'Sprawdź limit AID, tryb WPA2/WPA3 transition i flagi PMF'],
          ['ISE loguje `5411 / Supplicant stopped responding`', 'EAP-TLS', 'Klient odrzucił certyfikat serwera ISE (CA/SAN/EKU) lub fragment MTU', 'Wdróż Root CA + dopasuj SAN; ustaw RADIUS framed-MTU ~1300'],
          ['WLC oznacza serwer RADIUS jako `DEAD`', 'Transport RADIUS', 'Timeout UDP 1812, zły NAS IP lub błędny secret', 'Zweryfikuj ACL/routing, source-interface i dokładny shared secret']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wgraniu nowego certyfikatu serwera RADIUS na ISE wszystkie laptopy iOS/Windows natychmiast odpadają na EAP-TLS, podczas gdy starsze drukarki MAB dalej działają',
          causes: [
            'W nowym certyfikacie ISE brakuje certyfikatu pośredniego CA lub EKU `Server Authentication`.',
            'Profil suplikanta był przypięty do starego odcisku certyfikatu lub FQDN nie pasuje do nowego SAN.'
          ],
          resolution: [
            'Zweryfikuj łańcuch certyfikatu EAP na ISE i SAN względem ustawień suplikanta (MAB całkowicie omija TLS, dlatego drukarki nadal przechodzą).',
            'Zaktualizuj profil zaufania GPO/MDM poprawnie zamiast wyłączać walidację certyfikatu.'
          ]
        },
        {
          symptom: 'Użytkownicy dostają timeout RADIUS na jednym z dwóch węzłów Catalyst 9800 HA po failoverze WLC',
          causes: [
            'Zapasowy/nowy NAS IP brakuje w liście Network Devices na ISE lub shared secret RADIUS nie jest zsynchronizowany.',
            'ACL na firewallu tranzytowym przepuszcza główny IP WLC, ale blokuje zapasowy IP zarządzania/źródłowy.'
          ],
          resolution: [
            'Zweryfikuj, że `ip radius source-interface` wskazuje na WMI / współdzielony IP HA zarejestrowany w ISE, a nie lokalny IP obudowy.',
            'Potwierdź w ISE `Live Logs`, że przychodzący `Access-Request` pochodzi dokładnie z oczekiwanego source IP WLC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie dokładnie obiekty są wymagane na Catalyst 9800, zanim nowo utworzony WLAN zacznie rozgłaszać beacony z AP?',
          a: 'B1-B2: WLAN musi być włączony, umieszczony w Policy Profile, dołączony do Policy Tag i przypisany do AP. Szczegół Senior: Dodatkowo Radio Policy w WLAN musi pasować do aktywnego pasma AP (2.4/5/6 GHz), Site Tag musi utrzymywać AP w zdrowym stanie roboczym, a sam Policy Profile musi mieć `state enabled`. Zapomniane włączenie Policy Profile lub niezgodna polityka radiowa to klasyczne ciche przyczyny braku SSID.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w ISE Live Logs pojawia się `5411 / Supplicant stopped responding` tuż po wysłaniu przez serwer dużego komunikatu certyfikatu EAP-TLS ServerHello?',
          a: 'B1-B2: Albo klient nie ufa certyfikatowi, albo pakiet jest za duży i zostaje zrzucony. Szczegół Senior: Dwie różne przyczyny dają identyczny objaw: (1) klient odrzuca certyfikat serwera (niezaufany CA, wygaśnięcie, brak SAN/EKU) i po cichu przerywa TLS, albo (2) przerośnięte fragmenty RADIUS/EAP-TLS wpadają w czarną dziurę MTU. Sprawdź RADIUS `Framed-MTU` (zwykle ~1300 B) i przechwyć alerty EAP-TLS na kliencie lub AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego laptopy EAP-TLS przestały się uwierzytelniać po odnowieniu PKI, podczas gdy drukarki kodów kreskowych na MAB działały bez zmian?',
          a: 'B1-B2: MAB nie używa certyfikatów. Szczegół Senior: MAB wysyła prosty RADIUS `Access-Request` z adresem MAC jako loginem/hasłem, całkowicie pomijając tunel TLS. Jednoczesna awaria wyłącznie EAP-TLS wskazuje jednoznacznie na łańcuch zaufania PKI, EKU (`1.3.6.1.5.5.7.3.1`/`.2`), przypięcie SAN/FQDN, dostępność CRL/OCSP lub rozmiar fragmentów certyfikatu RADIUS EAP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego na Catalyst 9800 należy jawnie skonfigurować `ip radius source-interface` w `aaa group server radius`?',
          a: 'B1-B2: Aby żądania RADIUS zawsze wychodziły z jednego przewidywalnego IP zarejestrowanego w ISE. Szczegół Senior: Bez jawnego wiązania source-interface żądania mogą wychodzić z adresu interfejsu wybranego przez routing, nieautoryzowanego jako Network Device w ISE lub nieprzepuszczonego w ACL firewalla, co wywołuje ciche dropy po zmianach tras lub przełączeniu HA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Drzewo błędów 802.1X/EAP-TLS oraz brakującego SSID',
        objectives: [
          'Sprawdź triadę tagów Catalyst 9800 odpowiedzialną za rozgłaszanie WLAN',
          'Zweryfikuj poprawność łańcucha i EKU X.509',
          'Skoreluj RA Trace WLC z etapami ISE Live Log'
        ],
        steps: [
          'Prześledź brakujący firmowy SSID na symulowanym AP z przypisanym `default-policy-tag` zamiast `TAG-POL-CORP`.',
          'Odróżnij błędny shared secret RADIUS od dropu ACL na UDP 1812 na podstawie liczników WLC i ISE Live Logs.',
          'Przygotuj listę kontrolną bezprzerwowej rotacji certyfikatów obejmującą łańcuch CA, SAN, EKU oraz `Framed-MTU`.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. wifi-ts-ise-vlan-dhcp-dns-noinet
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-ise-vlan-dhcp-dns-noinet',
    {
      title: 'Відхилення ISE, неправильний VLAN, вичерпання DHCP, збої DNS і «Підключено, без інтернету»',
      designBrief:
        'Швидко розділяти збої після асоціації — невідповідність ISE dACL/перевизначення VLAN, відсутні VLAN-групи/теги транків, вичерпання пулу DHCP після успішного 802.1X, тайм-аути DNS і стани captive-portal/проксі «Connected, No Internet».',
      overview:
        'Клієнт зі статусом «Connected, No Internet» зазвичай **уже пройшов 802.11 Association і автентифікацію 802.1X/PSK**. Тепер він перебуває в життєвому циклі L2/L3: **призначення VLAN (Policy Profile або ISE Tunnel-Private-Group-ID) -> DHCP DORA -> ARP/шлюз -> DNS-запит -> Captive Probe / вихід в інтернет**. Перевіряти поділки сигналу марно, коли справжня проблема — вичерпаний пул `/24` DHCP, одруківка в атрибуті ISE, що повертає неіснуючий VLAN, або відсутній `ip helper-address`.',
      keyConcepts: [
        {
          term: 'Сходи станів клієнта Catalyst 9800',
          detail: 'Відстежуйте `Authenticating -> IP Learn -> Webauth Pending -> Run`. Клієнт, що застряг в `IP Learn`, пройшов автентифікацію, але не завершив DHCP/ARP; клієнт у `Run` із «без інтернету» отримав IP (або відкотився на APIPA `169.254.x.x` на деяких ОС) і спотикається об DNS, маршрутизацію, проксі чи політику файрвола.'
        },
        {
          term: 'Перевизначення VLAN з ISE проти іменованих VLAN-груп',
          detail: 'Коли ISE повертає `Tunnel-Private-Group-ID` (наприклад, `VLAN_CORP_120`), Catalyst 9800 має знайти точний числовий VLAN ID (`120`) або наявну назву VLAN/групи на WLC (і відповідне відображення FlexConnect AP VLAN для Flex!). Якщо поверненої VLAN немає на транку або світчі, автентифікація успішна в ISE, але трафік повністю дропається.'
        },
        {
          term: 'Вичерпання DHCP проти застарілих оренд',
          detail: 'Гостьовий або офісний пул `/24` із 24-годинним lease time вичерпується вже до 10:30 ранку, коли смартфони ротують приватні MAC! Автентифікація/асоціація залишаються 100% зеленими, поки нові клієнти не отримують `DHCP OFFER`, падають на `169.254.x.x` і повідомляють «No Internet».'
        }
      ],
      architectureDetails: [
        'Шлях VLAN Central-Switched проти FlexConnect: у Central Switching VLAN має бути створено на Catalyst 9800 **та** дозволено на його uplink Port-Channel транку. У FlexConnect Local Switching VLAN **повинен існувати на транку світча доступу AP** і бути зіставленим у **Flex Profile** (не обов’язково на WLC).',
        'Завжди перевіряйте завантаження `dACL` / `Session ACL` на Catalyst 9800: некоректна назва ACL або прострочений pre-auth redirect ACL тихо блокують DHCP (`UDP 67/68`) або DNS (`UDP 53`), навіть коли клієнт має дійсну IP-адресу.',
        'Передумова та попередження про ризики: НЕ скидайте наосліп активні корпоративні оренди DHCP і не ставте lease time 60 секунд глобально — агресивні продовження перевантажують broadcast/DHCP CPU у кампусах на 2 000 AP. Правильно розраховуйте маску підмережі (наприклад, `/22` або VLAN Groups) і тривалість гостьових оренд (наприклад, 2–4 год відповідно до оборотності).',
        'Детермінований відкат: експортуйте поточний пул DHCP/helper, прив’язки VLAN у Policy Profile та назви ISE Authorization Profile перед змінами; перевірте одного тестового клієнта від `Authenticating -> IP Learn -> Run` із реальним тестом DNS та HTTPS.'
      ],
      cliTitles: [
        'Тріаж стану клієнта, VLAN і DHCP Snooping на Catalyst 9800 (симульовано)',
        'Швидкі сходи ізоляції на боці клієнта (команди діагностики ОС)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless client summary` показує 38 клієнтів, що застрягли в `IP Learn` на `VLAN 130` із причинами видалення `DHCP Timeout`; перевірка транка підтверджує, що `VLAN 130` відфільтровано з `Port-channel10` (або пул `/24` заповнено на 100%), що зникає одразу після виправлення транка/пулу.',
      comparisonTable: {
        title: 'Швидка матриця «Підключено, без інтернету» після асоціації',
        headers: ['IP / Стан клієнта', 'Проблемний крок', 'Типова першопричина', 'Найшвидше підтвердження'],
        rows: [
          ['`169.254.x.x` (`IP Learn`)', 'DHCP DORA', 'Пул вичерпано, немає `ip helper-address`, невірний VLAN', '% активних оренд на DHCP + `show ip dhcp snooping` на світчі'],
          ['Валідний IP, ping шлюзу падає', 'L2/VLAN/ACL', 'Невірний VLAN override з ISE, відсутній VLAN на транку, блокуючий dACL', '`show wireless client ... detail` + таблиця ARP шлюзу'],
          ['Шлюз і IP пінгуються, домени ні', 'DNS', 'Недоступний DNS-сервер, заблокований UDP 53, помилка split-DNS', '`nslookup` через налаштований і альтернативний резолвер'],
          ['DNS OK, браузер каже No Internet', 'Вихід / Portal', 'Заблокований NCSI/captive probe URL, повний пул NAT, збій проксі-автентифікації', 'Перевірте логи дропів файрвола для проби + клієнтський `curl -I`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Гостьовий Wi-Fi стабільно працює о 08:00, а до 11:00 нові відвідувачі підключаються до SSID та одразу отримують `169.254.x.x` / No Internet',
          causes: [
            'Пул DHCP `/24` вичерпався через 24-годинну оренду в поєднанні з рандомізованими приватними MAC-адресами у мобільних ОС.',
            'Обмеження швидкості DHCP Snooping на uplink-світчі AP відкидає сплеск кадрів DISCOVER.'
          ],
          resolution: [
            'Перевірте використання активних оренд відносно розміру пулу; відповідно скоротіть гостьовий lease time (наприклад, 2–4 год) або розширте до `/22` / VLAN Group.',
            'Підтвердьте, що лічильники дропів у `show ip dhcp snooping statistics` дорівнюють нулю.'
          ]
        },
        {
          symptom: 'ISE показує зелений `Access-Accept` із поверненням VLAN `CORP-DATA`, але Catalyst 9800 одразу скидає клієнта або відправляє у Blackhole VLAN',
          causes: [
            'Одруківка або різний регістр між рядком ISE `Tunnel-Private-Group-ID` і назвою VLAN на Catalyst 9800.',
            'У Policy Profile вимкнено `AAA Override`, тому WLC ігнорує повернені атрибути VLAN/ACL.'
          ],
          resolution: [
            'Увімкніть `AAA Override`, якщо заплановано динамічний VLAN/dACL, і перевірте точний чутливий до регістру збіг назви VLAN на ISE, WLC, Flex Profile та транках світчів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На Catalyst 9800 у чому практична різниця між клієнтом, що застряг в `Authenticating`, та в `IP Learn`?',
          a: 'B1-B2: `Authenticating` означає збій входу/безпеки; `IP Learn` означає, що безпека пройшла, але отримання IP зазнало невдачі. Деталі Senior: Досягнення `IP Learn` доводить успішність 802.11 Association і 802.1X/PSK/EAP. Не витрачайте час на перевірку сертифікатів RADIUS для клієнта в `IP Learn` — перевіряйте призначення VLAN, транки, `ip helper-address`, DHCP snooping і заповнення пулу.',
          difficulty: 'Senior'
        },
        {
          q: 'Як рандомізація MAC-адрес у мобільних ОС спричиняє збої «No Internet» на гостьовому Wi-Fi лише в пікові денні години?',
          a: 'B1-B2: Пристрої генерують нові MAC-адреси, які з’їдають додаткові оренди DHCP, доки пул не заповниться. Деталі Senior: За 24-годинного таймера оренди й малого пулу `/24` ротація MAC та перехожі вичерпують усі 254 адреси до обіду, поки 802.11 асоціація залишається здоровою. Лікується правильним розміром підмережі (`/22` або VLAN Groups) і часом оренди під реальне перебування гостей.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Windows або iOS інколи показують жовтий глобус / «No Internet», хоча корпоративний інтранет відкривається нормально?',
          a: 'B1-B2: Заблоковано їхній автоматичний URL перевірки підключення до інтернету. Деталі Senior: Після DHCP ОС виконують HTTP/HTTPS-проби (наприклад, Windows NCSI, Apple captive probe). Якщо файрвол, правило SSL-інспекції або pre-auth ACL блокують ці проби (чи DNS повертає NXDOMAIN), ОС позначає мережу як «No Internet» і може сама перемкнутися на стільникові дані.',
          difficulty: 'Senior'
        },
        {
          q: 'Де має існувати динамічно призначений через ISE VLAN у режимі FlexConnect Local Switching проти Central Switching?',
          a: 'B1-B2: Для Central Switching VLAN потрібен на uplink WLC; для FlexConnect Local Switching — на порті філіального світча. Деталі Senior: У Central Switching трафік виходить із CAPWAP-тунелю на uplink Port-Channel контролера WLC. У FlexConnect Local Switching трафік виходить прямо на транковий порт доступу AP — тож відсутність VLAN на філіальному світчі або у Flex Profile дропає трафік, навіть якщо він існує на центральному WLC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розділення збоїв `Authenticating`, `IP Learn`, DNS та перевірок доступу',
        objectives: [
          'Прив’язати стани run-state Catalyst 9800 до відповідальних команд',
          'Перевірити шляхи VLAN Central проти FlexConnect',
          'Розрахувати розмір гостьового пулу DHCP з урахуванням ротації MAC'
        ],
        steps: [
          'За умов 180 одночасних відвідувачів, 350 унікальних рандомізованих MAC/день і 24-годинних оренд математично доведіть, чому пул `/24` вичерпується.',
          'Простежте клієнта з валідним IP `10.130.1.45`, у якого проходять `ping 10.130.0.1` і `ping 198.51.100.1`, але сторінки в браузері не вантажаться.',
          'Звірте точний чеклист `Tunnel-Private-Group-ID` та `AAA Override` для динамічних VLAN з ISE.'
        ]
      }
    },
    {
      title: 'Odrzucenie ISE, błędny VLAN, wyczerpanie DHCP, błąd DNS i „Połączono, brak internetu”',
      designBrief:
        'Szybko rozdzielaj awarie po asocjacji — niezgodność dACL/nadpisania VLAN z ISE, brakujące grupy VLAN/tagi trunków, wyczerpanie zakresu DHCP po udanym 802.1X, timeouty DNS oraz stany captive-portal/proxy „Connected, No Internet”.',
      overview:
        'Klient pokazujący „Connected, No Internet” zazwyczaj **ma już za sobą 802.11 Association i uwierzytelnianie 802.1X/PSK**. Teraz znajduje się w cyklu życia L2/L3: **przypisanie VLAN (Policy Profile lub ISE Tunnel-Private-Group-ID) -> DHCP DORA -> ARP/brama -> zapytanie DNS -> Captive Probe / wyjście do internetu**. Sprawdzanie kresek zasięgu jest stratą czasu, gdy rzeczywistą przyczyną jest wyczerpana pula `/24` DHCP, literówka w atrybucie ISE zwracającym nieistniejący VLAN lub brak `ip helper-address`.',
      keyConcepts: [
        {
          term: 'Drabinka stanów klienta Catalyst 9800',
          detail: 'Śledź `Authenticating -> IP Learn -> Webauth Pending -> Run`. Klient zatrzymany na `IP Learn` przeszedł autoryzację, lecz nie ukończył DHCP/ARP; klient w `Run` z „brakiem internetu” otrzymał IP (lub APIPA `169.254.x.x` w części systemów) i zatrzymuje się na DNS, routingu, proxy lub polityce firewalla.'
        },
        {
          term: 'Nadpisanie VLAN z ISE vs nazwane grupy VLAN',
          detail: 'Gdy ISE zwraca `Tunnel-Private-Group-ID` (np. `VLAN_CORP_120`), Catalyst 9800 musi dopasować dokładny numer VLAN ID (`120`) lub istniejącą nazwę VLAN/grupy na WLC (i mapowanie FlexConnect AP VLAN dla trybu Flex!). Jeśli zwrócony VLAN nie istnieje na trunku lub switchu, autoryzacja w ISE jest zielona, ale ruch ginie całkowicie.'
        },
        {
          term: 'Wyczerpanie DHCP vs nieaktualne dzierżawy',
          detail: 'Gościnna lub biurowa pula `/24` z 24-godzinnym lease time wyczerpuje się do 10:30, gdy telefony rotują prywatne adresy MAC! Uwierzytelnianie/asocjacja pozostają w 100% zielone, podczas gdy nowi klienci nie dostają `DHCP OFFER`, spadają na `169.254.x.x` i zgłaszają „No Internet”.'
        }
      ],
      architectureDetails: [
        'Ścieżka VLAN Central-Switched vs FlexConnect: w Central Switching VLAN musi istnieć na Catalyst 9800 **oraz** być dopuszczony na jego trunku Port-Channel. W FlexConnect Local Switching VLAN **musi istnieć na trunku portu dostępowego switcha AP** i być zmapowany we **Flex Profile** (niekoniecznie na WLC).',
        'Zawsze sprawdzaj pobieranie `dACL` / `Session ACL` na Catalyst 9800: niepoprawna nazwa ACL lub przestarzałe pre-auth redirect ACL po cichu blokują DHCP (`UDP 67/68`) lub DNS (`UDP 53`), nawet gdy klient ma poprawny adres IP.',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIE usuwaj w ciemno aktywnych dzierżaw DHCP firmy ani nie ustawiaj globalnie czasu dzierżawy 60 sekund — agresywne odnawianie przeciąża CPU broadcast/DHCP w kampusach na 2 000 AP. Dobieraj odpowiednie maski podsieci (np. `/22` lub VLAN Groups) i czas dzierżawy gości (np. 2–4 godz. zgodnie z rotacją).',
        'Deterministyczne wycofanie: wyeksportuj aktualny zakres DHCP/helper, powiązania VLAN w Policy Profile i nazwy ISE Authorization Profile przed zmianami; przetestuj jednego klienta testowego na ścieżce `Authenticating -> IP Learn -> Run` z prawdziwym testem DNS i HTTPS.'
      ],
      cliTitles: [
        'Diagnoza stanu klienta, VLAN i DHCP Snooping na Catalyst 9800 (symulowane)',
        'Szybka drabinka izolacji po stronie klienta (polecenia diagnostyczne OS)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless client summary` wykazuje 38 klientów zatrzymanych w `IP Learn` na `VLAN 130` z powodem usunięcia `DHCP Timeout`; kontrola trunka potwierdza odcięcie `VLAN 130` z `Port-channel10` (lub zapełnienie `/24` w 100%), co ustępuje natychmiast po poprawieniu trunka/puli.',
      comparisonTable: {
        title: 'Szybka macierz „Połączono, brak internetu” po asocjacji',
        headers: ['IP / Stan klienta', 'Błędny etap', 'Typowa przyczyna źródłowa', 'Najszybsze potwierdzenie'],
        rows: [
          ['`169.254.x.x` (`IP Learn`)', 'DHCP DORA', 'Wyczerpana pula, brak `ip helper-address`, zły VLAN', '% aktywnych dzierżaw DHCP + `show ip dhcp snooping` na switchu'],
          ['Poprawny IP, brak pingu bramy', 'L2/VLAN/ACL', 'Błędny VLAN override z ISE, brak VLAN na trunku, blokujące dACL', '`show wireless client ... detail` + tablica ARP bramy'],
          ['Brama i IP działają, domeny nie', 'DNS', 'Nieosiągalny DNS, zablokowany UDP 53, błąd split-DNS', '`nslookup` na skonfigurowany vs alternatywny serwer DNS'],
          ['DNS OK, przeglądarka mówi No Internet', 'Wyjście / Portal', 'Zablokowana sonda NCSI/captive, pełny NAT, błąd auth proxy', 'Logi dropów firewalla dla sondy + kliencki `curl -I`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Gościnne Wi-Fi działa płynnie o 08:00, lecz o 11:00 nowi goście łączą się do SSID i natychmiast widzą `169.254.x.x` / No Internet',
          causes: [
            'Pula DHCP `/24` została wyczerpana przez 24-godzinny lease time w połączeniu z losowymi prywatnymi adresami MAC na telefonach.',
            'Limit prędkości DHCP Snooping na switchu uplink AP odrzuca serie ramek DISCOVER.'
          ],
          resolution: [
            'Porównaj liczbę aktywnych dzierżaw z rozmiarem puli; skróć odpowiednio czas dzierżawy gościa (np. 2–4 godz.) lub rozszerz sieć do `/22` / VLAN Group.',
            'Upewnij się, że liczniki dropów w `show ip dhcp snooping statistics` wynoszą zero.'
          ]
        },
        {
          symptom: 'ISE raportuje zielony `Access-Accept` ze zwrotem VLAN `CORP-DATA`, ale Catalyst 9800 natychmiast rozłącza klienta lub wrzuca do Blackhole VLAN',
          causes: [
            'Literówka lub różnica wielkości liter między wartością `Tunnel-Private-Group-ID` w ISE a nazwą VLAN na Catalyst 9800.',
            'Wyłączony `AAA Override` w Policy Profile sprawia, że WLC ignoruje zwrócone atrybuty VLAN/ACL.'
          ],
          resolution: [
            'Włącz `AAA Override`, jeśli używasz dynamicznych VLAN/dACL, i sprawdź dokładną zgodność wielkości liter nazwy VLAN na ISE, WLC, Flex Profile oraz trunkach switchy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Na Catalyst 9800 jaka jest praktyczna różnica między klientem zatrzymanym w `Authenticating` a w `IP Learn`?',
          a: 'B1-B2: `Authenticating` oznacza błąd logowania/bezpieczeństwa; `IP Learn` oznacza, że bezpieczeństwo przeszło, ale nie udało się uzyskać IP. Szczegół Senior: Osiągnięcie `IP Learn` dowodzi poprawnego 802.11 Association i 802.1X/PSK/EAP. Nie sprawdzaj wtedy certyfikatów RADIUS — skup się na przypisaniu VLAN, trunkach, `ip helper-address`, DHCP snooping i pojemności puli.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak losowanie adresów MAC w telefonach powoduje awarie „No Internet” na gościnnym Wi-Fi wyłącznie w godzinach szczytu?',
          a: 'B1-B2: Urządzenia używają nowych fałszywych adresów MAC, które zużywają kolejne dzierżawy DHCP aż do zapełnienia puli. Szczegół Senior: Przy 24-godzinnym lease time i małym zakresie `/24` rotacja MAC i przechodnie wyczerpują wszystkie 254 adresy do południa przy w pełni sprawnej asocjacji 802.11. Rozwiązaniem jest większy zakres (`/22` lub VLAN Groups) oraz czas dzierżawy dopasowany do czasu pobytu gości.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego systemy Windows lub iOS czasem pokazują żółtą kulę / „No Internet”, chociaż aplikacje firmowego intranetu działają bez problemu?',
          a: 'B1-B2: Ich automatyczny testowy adres URL do sprawdzenia internetu jest zablokowany. Szczegół Senior: Systemy operacyjne wysyłają sondy HTTP/HTTPS (np. Windows NCSI, Apple captive probe) po DHCP. Jeśli firewall, inspekcja SSL albo pre-auth ACL blokują te sondy (lub DNS zwraca NXDOMAIN), system oznacza sieć jako „No Internet” i może rozłączyć Wi-Fi na rzecz sieci komórkowej.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdzie musi istnieć dynamicznie przypisany przez ISE VLAN w trybie FlexConnect Local Switching względem Central Switching?',
          a: 'B1-B2: W Central Switching VLAN jest wymagany na uplinku WLC; w FlexConnect Local Switching na porcie switcha w oddziale. Szczegół Senior: W Central Switching ruch opuszcza tunel CAPWAP na uplinku Port-Channel kontrolera WLC. W FlexConnect Local Switching ruch wychodzi bezpośrednio na trunk portu dostępowego AP — więc brak VLAN na switchu oddziału lub we Flex Profile zrzuca ruch, nawet jeśli istnieje on na centralnym WLC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozdzielenie awarii `Authenticating`, `IP Learn`, DNS i sond',
        objectives: [
          'Przypisz stany run-state Catalyst 9800 do odpowiedzialnych zespołów',
          'Zweryfikuj ścieżki VLAN dla Central vs FlexConnect',
          'Oblicz rozmiar puli DHCP dla gości przy rotacji MAC'
        ],
        steps: [
          'Dla 180 jednoczesnych gości, 350 unikalnych losowych MAC dziennie i dzierżaw 24h udowodnij matematycznie wyczerpanie puli `/24`.',
          'Prześledź klienta z poprawnym IP `10.130.1.45`, który przechodzi `ping 10.130.0.1` i `ping 198.51.100.1`, lecz nie ładuje stron WWW.',
          'Sprawdź listę kontrolną `Tunnel-Private-Group-ID` i `AAA Override` dla dynamicznych VLAN z ISE.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. wifi-ts-slow-strong-rssi-retries
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-slow-strong-rssi-retries',
    {
      title: 'Сильний RSSI, але низька швидкість: Retries, Channel Utilization, бікони 1 Mbps, дуплекс і QoS',
      designBrief:
        'Спростувати міф «повні поділки Wi-Fi означають швидку мережу», діагностуючи високий рівень повторних передач Layer-2, конкуренцію за спільний канал (QBSS Channel Utilization), низькі обов’язкові швидкості (1/2/5.5/11 Mbps), приховані вузли, деградацію швидкості/дуплексу Ethernet і голодування WMM QoS.',
      overview:
        'Сила сигналу (**RSSI**) вимірює лише прийняту потужність — **ніколи не вільний ефірний час, не завади й не справність проводового вузького місця**. Ноутбук за 2 метри від AP із сильним RSSI може повзти на 3 Mbps, тому що 18 сусідніх AP ділять той самий 80 MHz канал (конкуренція OBSS штовхає QBSS Channel Utilization вище 75%), старі бікони на 1 Mbps з’їдають 30% ефіру, не-Wi-Fi генератор завад підіймає L2 retries вище 40% або Ethernet-аплінк AP впав у 100 Mbps half-duplex через пошкоджену пару.',
      keyConcepts: [
        {
          term: 'RSSI проти SNR проти конкуренції за ефір',
          detail: 'Високий RSSI за високого шумового фону дає слабкий SNR (наприклад, завади від мікрохвильовки або промислового двигуна). Навіть високий SNR не врятує пропускну здатність, коли Channel Utilization перенасичений сусідніми AP на тому ж каналі (OBSS/CCI) або повільними клієнтами, що монополізують ефір.'
        },
        {
          term: 'Податок ефіру на кадри керування (бікони 1 Mbps)',
          detail: 'Кожен SSID розсилає бікон ~10 разів на секунду на **найнижчій обов’язковій (basic) швидкості**. За 6 SSID на 1 Mbps у 2.4 GHz самі бікони здатні з’їсти >35–45% ефірного часу ще до передачі першого кадру користувача! Піднімайте обов’язкові швидкості обережно й лише після аудиту підтримки старими клієнтами.'
        },
        {
          term: 'Не-RF вузькі місця (проводовий дуплекс і WMM)',
          detail: 'Якщо порт світча AP тихо впав у `100Mbps Half-Duplex` (перебитий провідник) або QoS/policer ріже трафік `BE`/Best-Effort, радіоефір виглядає бездоганно, а спідтести симетрично впираються в плато або обвалюються під навантаженням.'
        }
      ],
      architectureDetails: [
        'Користуйтесь **проєктними орієнтирами з явними припущеннями** — ніколи не універсальними догмами: наприклад, утилізація каналу понад ~60–70% або тривалі retries понад ~25–30% зазвичай сигналізують деградацію для інтерактивного голосу/відео на завантажених корпоративних радіо, *за припущення* нерегулярного синтетичного навантаження та репрезентативного вікна вимірювань. Звіряйтесь із фактичним MCS клієнта та MOS застосунку.',
        'Оцінюйте **економіку ширини каналу** в 5 GHz: розширення з 20 MHz до 80 MHz збільшує пікову PHY-швидкість учетверо лише якщо сусідні AP НЕ перетинаються; у щільних офісах 80 MHz різко зменшує кількість каналів без перекриття і множить конкуренцію OBSS, *знижуючи* реальний throughput.',
        'Передумова та попередження про ризики: вимкнення низьких обов’язкових швидкостей (`1/2/5.5/11 Mbps`) або зниження потужності передачі AP у робочі години миттєво відключить старі сканери 802.11b/IoT-датчики або утворить дірки покриття. Завжди перевіряйте можливості найстаріших клієнтів (`show wireless client summary`) перед обрізанням швидкостей.',
        'Детермінований відкат: збережіть наявні mandatory/supported швидкості RF Profile, ширину каналу та конфіг швидкості/дуплексу порту світча перед тюнінгом; поверніть параметри RF-профілю однією командою CLI, якщо з’являться відключення старого IoT.'
      ],
      cliTitles: [
        'Аудит ефірного часу, retries, інтерференції й проводового аплінка на Catalyst 9800 (симульовано)',
        'Приклад оптимізації базових/обов’язкових швидкостей RF Profile (перевірте старі клієнти!)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): клієнт показує `-48 dBm` RSSI / `38 dB` SNR, але застрягає на `6 Mbps` пропускної здатності; `auto-rf` виявляє `81%` Channel Utilization на **80 MHz** каналі (`36`) із сильним перекриттям OBSS. Перехід на повторне використання непересічних 20 MHz і підтвердження full-duplex аплінка AP знижує утилізацію до ~28% і відновлює TCP throughput.',
      comparisonTable: {
        title: 'Розрізнення першопричин «Сильний RSSI, повільний Wi-Fi»',
        headers: ['Сплеск ключової метрики', 'Що показує RSSI', 'Справжня першопричина', 'Усунення'],
        rows: [
          ['Високий Ch Util (>70%), низький шум', 'Сильний (від `-45` до `-60 dBm`)', 'Співканальна конкуренція (OBSS) або забагато AP на 80 MHz', 'Звузьте до 20/40 MHz, скоротіть SSID, підніміть базові швидкості'],
          ['Високі Retries (>30%), високий шумовий фон', 'Сильний', 'Не-Wi-Fi радіозавади (відеоміст, радар, мотор)', 'CleanAir / спектральний аналіз; змініть канал або усуньте джерело'],
          ['Чистий ефір, низький Ch Util, плато 9/90 Mbps', 'Сильний', 'Ethernet-порт AP на `100Mbps Half` або ліміт PoE/shaper', 'Замініть патч-корд, перевірте auto-neg і QoS policer'],
          ['Низький MCS попри високий SNR', 'Сильний', 'Баг драйвера клієнта, прихований вузол або асиметрія Tx power', 'Перевірте іншим пристроєм, оновіть драйвер NIC, вирівняйте потужність AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Керівний поверх скаржиться, що Wi-Fi «непридатний для Zoom», попри повні поділки (`-46 dBm`) у кожній переговорній',
          causes: [
            'Канали 80 MHz на 12 сусідніх стельових AP спричиняють масову співканальну конкуренцію.',
            '7 SSID з обов’язковими швидкостями 1/2/5.5 Mbps витрачають величезну частку ефіру на бікони.'
          ],
          resolution: [
            'Перегляньте `show ap dot11 5ghz summary` і утилізацію каналу в `auto-rf`.',
            'Зменште кількість SSID (орієнтир <= 3–4 на діапазон де це можливо), звузьте 5 GHz до 20 MHz у щільних зонах і перевірте сумісність старих пристроїв перед видаленням низьких базових швидкостей.'
          ]
        },
        {
          symptom: 'Швидкість різко впирається в ~45 Mbps симетрично під однією AP, тоді як сусідні AP дають понад 400 Mbps',
          causes: [
            'Пошкоджена одна вита пара в патч-корді Cat6 перевела порт світча на `100Mbps` (або half-duplex колізії).',
            'На порту AP помилково застосовано вхідний/вихідний QoS policer.'
          ],
          resolution: [
            'Перевірте `show interfaces` (швидкість/дуплекс/CRC) і service-policy порту; виконайте TDR-тест кабелю й замініть патч-корд.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ноутбук прямо під AP із RSSI -45 dBm може мати повільний браузер і переривчастий звук?',
          a: 'B1-B2: Повні поділки означають лише сильний сигнал, а не вільний ефір чи здоровий проводовий аплінк. Деталі Senior: Throughput залежить від SNR, L2 retry rate, QBSS channel utilization (OBSS/CCI), накладних витрат керування (забагато SSID/низькі базові швидкості), просторових потоків/MCS клієнта та швидкості/дуплексу Ethernet-аплінка AP. Завжди перевіряйте утилізацію, retries і помилки порту світча, перш ніж піднімати потужність.',
          difficulty: 'Senior'
        },
        {
          q: 'Як розширення каналів 5 GHz із 20 MHz до 80 MHz може реально зменшити загальну ємність у щільному офісі?',
          a: 'B1-B2: Ширші канали залишають менше унікальних частот, тож сусідні AP б’ються за той самий ефір. Деталі Senior: В обмеженому не-DFS спектрі ширина 80 MHz залишає лише 1–2 канали без перекриття в багатьох регіонах (до ~6 із DFS). Сусідні AP чують одна одну, поступаються через CSMA/CA і породжують колізії прихованих вузлів — піднімаючи OBSS-утилізацію й знижуючи сумарний goodput порівняно з 20 MHz.',
          difficulty: 'Principal'
        },
        {
          q: 'Як 6 SSID із біконами на обов’язковій швидкості 1 Mbps шкодять продуктивності Wi-Fi?',
          a: 'B1-B2: Бікони на дуже низькій швидкості забирають величезний шматок ефіру лише на повідомлення «я тут». Деталі Senior: Кожен BSSID надсилає ~10 біконів/сек (~102.4 ms TBTT). На преамбулах 1 Mbps DSSS/CCK кожен бікон займає сотні мікросекунд, тож 6 SSID забирають значну частку базового ефіру на кожній AP — помножену на кожну сусідню AP на тому самому каналі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому збільшення потужності передачі AP зазвичай найгірший спосіб виправити «повільний Wi-Fi» у щільній будівлі?',
          a: 'B1-B2: Гучніші AP заглушають сусідні й створюють односторонній лінк, до якого клієнт не докричиться. Деталі Senior: Портативні телефони/планшети передають ~12–15 dBm, тоді як AP кричить на 20–23 dBm, створюючи асиметрію (клієнт чує AP добре, AP ледь чує клієнта -> retries!). Вища потужність також розширює радіус співканальної інтерференції й провокує липких клієнтів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок ефірного бюджету та аудит вузького місця сильного RSSI',
        objectives: [
          'Кількісно оцінити накладні витрати ефіру на бікони SSID',
          'Розрізняти конкуренцію OBSS від RF-шуму та дефектів проводового дуплексу',
          'Обґрунтувати вибір ширини каналу 20 MHz проти 40/80 MHz'
        ],
        steps: [
          'Порівняйте симульовані метрики 5 GHz AP (`Ch Util`, `Noise`, `Retries`, `MCS`, `Switchport Duplex`) для 4 тікетів «повільний Wi-Fi» та призначте кожному першопричину.',
          'Оцініть, коли підвищення обов’язкової швидкості з 6 Mbps до 12 Mbps безпечне, а коли ризиковане для старих OT-сканерів.',
          'Задокументуйте точні кроки відкату зміни RF Profile, що впливає на 100 стельових AP.'
        ]
      }
    },
    {
      title: 'Silny RSSI, a niska przepustowość: Retries, Channel Utilization, beacony 1 Mbps, dupleks i QoS',
      designBrief:
        'Obalić mit „pełne kreski Wi-Fi oznaczają szybką sieć”, diagnozując wysokie retransmisje Layer-2, rywalizację współkanałową (QBSS Channel Utilization), niskie obowiązkowe prędkości bazowe (1/2/5.5/11 Mbps), ukryte węzły, spadki prędkości/dupleksu Ethernet oraz głodzenie WMM QoS.',
      overview:
        'Siła sygnału (**RSSI**) mierzy wyłącznie moc odbieraną — **nigdy dostępności czasu antenowego, zakłóceń ani stanu łącza kablowego**. Laptop 2 metry od AP z silnym RSSI może działać z prędkością 3 Mbps, ponieważ 18 sąsiednich AP dzieli ten sam kanał 80 MHz (rywalizacja OBSS podnosi QBSS Channel Utilization powyżej 75%), stare beacony 1 Mbps zajmują 30% czasu antenowego, zakłócacz spoza Wi-Fi winduje L2 retries powyżej 40%, albo uplink Ethernet AP spadł do 100 Mbps half-duplex z powodu uszkodzonej żyły.',
      keyConcepts: [
        {
          term: 'RSSI vs SNR vs rywalizacja o czas antenowy',
          detail: 'Wysoki RSSI przy wysokim poziomie szumu daje słabe SNR (np. zakłócenia z kuchenki mikrofalowej lub silnika przemysłowego). Nawet świetne SNR nie zapewni prędkości, gdy Channel Utilization jest zapchane przez sąsiednie AP na tym samym kanale (OBSS/CCI) lub powolnych klientów monopolizujących pasmo.'
        },
        {
          term: 'Podatek antenowy ramek zarządzania (beacony 1 Mbps)',
          detail: 'Każde SSID rozgłasza beacon ~10x/sekundę z **najniższą obowiązkową (basic) prędkością**. Przy 6 SSID na 1 Mbps w 2.4 GHz same beacony mogą zająć >35–45% czasu antenowego przed wysłaniem jednej ramki danych! Podnoś obowiązkowe prędkości ostrożnie po potwierdzeniu zgodności starszych klientów.'
        },
        {
          term: 'Wąskie gardła spoza RF (dupleks kablowy i WMM)',
          detail: 'Gdy port switcha AP po cichu przejdzie w `100Mbps Half-Duplex` (uszkodzony przewód) lub policer QoS ogranicza ruch `BE`/Best-Effort, powietrze wygląda idealnie, a testy prędkości płasko stają lub spadają pod obciążeniem.'
        }
      ],
      architectureDetails: [
        'Stosuj **cele projektowe z jawnymi założeniami**, nigdy uniwersalnych dogmatów: np. utylizacja kanału powyżej ~60–70% lub trwałe retries powyżej ~25–30% zazwyczaj oznaczają degradację interaktywnego głosu/wideo na obciążonych radiach firmowych, *przy założeniu* reprezentatywnego okna próbkowania i niesyntetycznego ruchu. Zestawiaj to z rzeczywistym MCS klienta i MOS aplikacji.',
        'Oceniaj **ekonomię szerokości kanału** w 5 GHz: przejście z 20 MHz na 80 MHz czterokrotnie zwiększa szczytowe PHY tylko wtedy, gdy sąsiednie AP się NIE nakładają; w gęstych biurach 80 MHz drastycznie zmniejsza liczbę kanałów nienakładających się i mnoży rywalizację OBSS, *obniżając* realną przepustowość.',
        'Warunek wstępny i ostrzeżenie o ryzyku: wyłączenie niskich obowiązkowych prędkości (`1/2/5.5/11 Mbps`) lub obniżenie mocy Tx AP w godzinach pracy natychmiast odłączy stare skanery 802.11b/IoT lub utworzy dziury w zasięgu. Zawsze sprawdź możliwości najstarszych klientów (`show wireless client summary`) przed przycięciem prędkości.',
        'Deterministyczne wycofanie: zapisz obecne prędkości mandatory/supported profilu RF, szerokość kanału i ustawienia prędkości/dupleksu portu switcha przed strojeniem; cofnij parametry RF Profile jednym poleceniem CLI przy pierwszych objawach rozłączeń starszego IoT.'
      ],
      cliTitles: [
        'Audyt czasu antenowego, retries, zakłóceń i uplinku kablowego na Catalyst 9800 (symulowane)',
        'Przykład strojenia bazowych/obowiązkowych prędkości RF Profile (najpierw sprawdź starszych klientów!)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): klient pokazuje `-48 dBm` RSSI / `38 dB` SNR, lecz zatrzymuje się na `6 Mbps` przepustowości; `auto-rf` ujawnia `81%` Channel Utilization na kanale **80 MHz** (`36`) z silnym nakładaniem OBSS. Przejście na nienakładające się 20 MHz i potwierdzenie full-duplex uplinku AP zbija utylizację do ~28% i przywraca przepustowość TCP.',
      comparisonTable: {
        title: 'Rozróżnianie przyczyn źródłowych „Silny RSSI, wolne Wi-Fi”',
        headers: ['Skok głównej metryki', 'Co pokazuje RSSI', 'Rzeczywista przyczyna źródłowa', 'Naprawa'],
        rows: [
          ['Wysoki Ch Util (>70%), niski szum', 'Silny (od `-45` do `-60 dBm`)', 'Rywalizacja współkanałowa (OBSS) lub za dużo AP na 80 MHz', 'Zawęź do 20/40 MHz, ogranicz liczbę SSID, podnieś prędkości bazowe'],
          ['Wysokie Retries (>30%), wysoki poziom szumu', 'Silny', 'Zakłócenia RF spoza Wi-Fi (most wideo, radar, silnik)', 'CleanAir / analiza widma; zmień kanał lub usuń źródło zakłóceń'],
          ['Czyste powietrze, niski Ch Util, płaskie 9/90 Mbps', 'Silny', 'Port Ethernet AP w `100Mbps Half` lub limit PoE/shaper', 'Wymień patchcord, sprawdź auto-neg i policer QoS'],
          ['Niski MCS mimo wysokiego SNR', 'Silny', 'Błąd sterownika klienta, ukryty węzeł lub asymetria mocy Tx', 'Sprawdź innym urządzeniem, zaktualizuj sterownik NIC, wyrównaj moc AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Piętro zarządu narzeka, że Wi-Fi jest „bezużyteczne do Zooma” mimo pełnych kresek (`-46 dBm`) w każdej sali konferencyjnej',
          causes: [
            'Kanały 80 MHz skonfigurowane na 12 sąsiednich sufitowych AP powodują ogromną rywalizację współkanałową.',
            '7 SSID z obowiązkowymi prędkościami 1/2/5.5 Mbps pochłania ogromną część czasu antenowego na beacony.'
          ],
          resolution: [
            'Sprawdź `show ap dot11 5ghz summary` oraz utylizację kanału w `auto-rf`.',
            'Zmniejsz liczbę SSID (cel <= 3–4 na pasmo tam, gdzie to możliwe), zawęź szerokość 5 GHz do 20 MHz w gęstych strefach i zweryfikuj zgodność starszych urządzeń przed usunięciem niskich prędkości bazowych.'
          ]
        },
        {
          symptom: 'Przepustowość nagle zatrzymuje się na ~45 Mbps symetrycznie pod jednym konkretnym AP, gdy sąsiednie przekraczają 400 Mbps',
          causes: [
            'Uszkodzona para w patchcordzie Cat6 wymusiła spadek portu switcha do `100Mbps` (lub kolizje half-duplex).',
            'Na porcie AP przypadkowo nałożono wejściowy/wyjściowy policer QoS.'
          ],
          resolution: [
            'Sprawdź `show interfaces` (prędkość/dupleks/błędy CRC) oraz service-policy na porcie; wykonaj test TDR kabla i wymień patchcord.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego laptop siedzący tuż pod AP z RSSI -45 dBm może wciąż mieć wolne przeglądanie stron i przerywany dźwięk?',
          a: 'B1-B2: Pełne kreski oznaczają tylko silny sygnał, nie wolny czas antenowy ani sprawne łącze kablowe. Szczegół Senior: Przepustowość zależy od SNR, L2 retry rate, QBSS channel utilization (OBSS/CCI), narzutu ramek zarządzania (za dużo SSID/niskie prędkości bazowe), strumieni przestrzennych/MCS klienta i prędkości/dupleksu uplinku AP. Zawsze sprawdzaj utylizację, retries i błędy portu switcha przed podnoszeniem mocy.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób poszerzenie kanałów 5 GHz z 20 MHz do 80 MHz może realnie obniżyć całkowitą pojemność w gęstym biurze?',
          a: 'B1-B2: Szersze kanały zostawiają mniej unikalnych kanałów, więc pobliskie AP walczą o to samo pasmo. Szczegół Senior: W ograniczonym widmie bez DFS szerokość 80 MHz zostawia w wielu regionach tylko 1–2 kanały nienakładające się (do ~6 z DFS). Sąsiednie AP słyszą się nawzajem, czekają przez CSMA/CA i wywołują kolizje ukrytych węzłów — podbijając utylizację OBSS i obniżając łączny goodput wobec 20 MHz.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak 6 SSID nadających beacony z obowiązkową prędkością 1 Mbps psuje wydajność Wi-Fi?',
          a: 'B1-B2: Beacony wysyłane bardzo wolno zajmują ogromną część kanału samym komunikatem „tu jestem”. Szczegół Senior: Każdy BSSID wysyła ~10 beaconów/s (~102.4 ms TBTT). Przy preambułach 1 Mbps DSSS/CCK każdy beacon trwa setki mikrosekund, więc 6 SSID pochłania duży wycinek bazowego czasu antenowego per AP — pomnożony przez każdy sąsiedni AP na tym samym kanale.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zwiększenie mocy nadawania AP to zwykle najgorsza poprawka na „wolne Wi-Fi” w gęstym budynku?',
          a: 'B1-B2: Głośniejsze AP zagłuszają sąsiednie i tworzą łącze jednokierunkowe, któremu klient nie dorówna. Szczegół Senior: Telefony i tablety nadają z mocą ~12–15 dBm, podczas gdy AP krzyczy 20–23 dBm, tworząc asymetrię mocy (klient dobrze słyszy AP, AP z trudem słyszy klienta -> retries!). Wyższa moc powiększa także promień zakłóceń współkanałowych i zatrzymuje lepkich klientów.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kalkulacja budżetu antenowego i audyt wąskiego gardła silnego RSSI',
        objectives: [
          'Oszacuj narzut czasu antenowego na beacony SSID',
          'Rozróżnij rywalizację OBSS od szumu RF i błędów dupleksu kablowego',
          'Uzasadnij wybór planu kanałów 20 MHz vs 40/80 MHz'
        ],
        steps: [
          'Porównaj symulowane metryki 5 GHz AP (`Ch Util`, `Noise`, `Retries`, `MCS`, `Switchport Duplex`) dla 4 zgłoszeń „wolne Wi-Fi” i przypisz każdemu przyczynę źródłową.',
          'Oceń, kiedy podniesienie prędkości obowiązkowej z 6 Mbps do 12 Mbps jest bezpieczne, a kiedy ryzykowne dla starszych skanerów OT.',
          'Udokumentuj dokładne kroki wycofania zmiany RF Profile obejmującej 100 sufitowych AP.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. wifi-ts-sticky-roam-voice-drops
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-sticky-roam-voice-drops',
    {
      title: 'Липкі клієнти, пінг-понг роумінг, падіння MOS VoIP / Teams і тріаж джитера',
      designBrief:
        'Діагностувати дефекти клієнтського роумінгу — липкі асоціації, що тримаються за межею комірки, пінг-понг перемикання між AP із рівним RSSI, повільну повну реавтентифікацію 802.1X зі зникненням звуку у VoIP/Teams та помилки маркування WMM/DSCP, що знижують MOS.',
      overview:
        'У IEEE 802.11 **клієнт — а не AP чи WLC — вирішує, коли й куди перемикатися (roam)**. Липкі клієнти чіпляються за стару AP аж до слабкого сигналу, поки звук не розпадеться; навпаки, однакові за силою AP у відкритих атріумах спричиняють пінг-понг роумінг кожні кілька секунд. Коли швидкий роумінг (`802.11r` FT / кешування PMKID) ламається або маркування WMM DSCP EF (`46`) / CS5 знімається на проводових світчах, кожне перемикання запускає повне рукостискання EAP-TLS тривалістю 300–1200 мс — перетворюючи живі дзвінки Teams/VoIP на роботизовані паузи й обриви сесій.',
      keyConcepts: [
        {
          term: 'Тригери клієнтського роумінгу та липка поведінка',
          detail: 'Кожен вендор ОС задає власні пороги роумінгу (наприклад, macOS запускає сканування близько ~-70 dBm за припущення дельти >= ~8–12 dB до кращої AP; Android/Windows сильно різняться). Без належного перекриття комірок, 802.11k Neighbor Reports і балансу потужності AP клієнти тримаються, поки пакети не почнуть губитися.'
        },
        {
          term: 'Ролі 802.11k / 802.11v / 802.11r',
          detail: '**802.11k** надає Neighbor Reports (скорочуючи час сканування); **802.11v** BSS Transition Management (BTM) передає дорадчі підказки переходу (клієнти можуть їх ігнорувати!); **802.11r** Fast BSS Transition скорочує криптографічне перемикання до рівня менш ніж 50 мс (типовий орієнтир за справного RF/бекхолу).'
        },
        {
          term: 'Наскрізний QoS (WMM + довіра до проводового DSCP)',
          detail: 'Голос потребує узгодженого відображення **DSCP EF (46) <-> WMM AC_VO (UP 6)** наскрізно через Wi-Fi, зовнішній заголовок CAPWAP, транки світчів і черги WAN. Зняття DSCP або заливання `AC_VO` масивним показом екрана Teams душить RTP реального часу.'
        }
      ],
      architectureDetails: [
        'Припущення дизайну роумінгу залежать від класу пристроїв: наприклад, посібники Cisco для голосу/Teams зазвичай орієнтуються на край комірки близько `-65 to -67 dBm` із перекриттям ~15–20% *для двопотокових бізнес-пристроїв у малошумних офісах*, але НЕ як універсальний закон — завжди калібруйте під коефіцієнт підсилення антени цільового термінала та загасання коридорів.',
        'Остерігайтеся **Aggressive Load Balancing** і **Band Select / Client Exclusion** на голосових SSID: примусове відкидання Probe або деавтентифікація з боку WLC під час активного дзвінка спричиняють **гірші** падіння MOS, ніж плавний клієнтський роумінг за підказками 802.11k/v.',
        'Передумова та попередження про ризики: увімкнення **802.11r Mandatory** на єдиному корпоративному SSID миттєво відключить старі IoT/не-11r супліканти! Використовуйте **Adaptive 802.11r** (де це підтримується екосистемою клієнтів) або спершу тестуйте на канарейковому WLAN перед розгортанням на весь парк.',
        'Детермінований відкат: збережіть параметри FT/11k/11v/QoS у `wlan <id>` та профілі політики перед перемиканням; тримайте готовим резервне зіставлення SSID-профілю й перевірте час голосового роумінгу тестовим дзвінком перед закриттям вікна робіт.'
      ],
      cliTitles: [
        'Історія роумінгу, статус FT і аудит QoS на Catalyst 9800 (симульовано)',
        'Базовий профіль роумінгу WLAN, безпечний для голосу (Catalyst 9800, симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless client ... history` показує, як клієнт `0053.0040.88dd` стрибає між `AP-ATRIUM-01` і `AP-ATRIUM-02` кожні 12 секунд із `Full 802.1X` (пауза `420 ms`) замість `FT 11r` (`28 ms`). Вирівнювання асиметрії потужності AP, увімкнення `11k/11v/FT` та збереження DSCP EF усувають роботизований звук у Teams.',
      comparisonTable: {
        title: 'Розрізнення збоїв роумінгу та якості голосу',
        headers: ['Симптом під час walk-тесту', 'Механізм в основі', 'Ознака в логах / трасі', 'Основне виправлення'],
        rows: [
          ['Звук розпадається біля кута, рветься, потім стрибає на нову AP', 'Липкий клієнт', 'RSSI падає дуже низько, поки клієнт тримається старого BSSID', 'Підкоригуйте потужність/перекриття AP, увімкніть 11k/v, перевірте агресивність роумінгу драйвера'],
          ['Дзвінок клацає/обривається, поки стоїш на місці', 'Пінг-понг роумінг', 'Швидке чергування AP-A <-> AP-B за майже рівного RSSI', 'Розведіть канали/потужність; зменште надмірну щільність або підсилення AP'],
          ['Коротка пауза 0.5–1.5 с на кожному переході між AP', 'Повільний роумінг (відкат на Full EAP)', 'Повний EAP-Identity/TLS замість FT/PMKID Reassoc', 'Виправте конфіг 11r/OKC, синхронізацію mobility group або затримку RADIUS'],
          ['Добрий таймінг роумінгу, але постійний джитер/низький MOS', 'QoS / ефір / втрати WAN', 'Високі retries, Ch Util >65% або знятий DSCP на транку', 'Відновіть довіру DSCP, відокремте об’ємне відео/екран від AC_VO']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час ходьби коридором із дзвінком Microsoft Teams на кожній межі AP виникає передбачувана 1-секундна тиша',
          causes: [
            '802.11r вимкнено або налаштовано некоректно; кожен роумінг відкочується до повного EAP-TLS на віддаленому вузлі ISE (>250 ms RTT).',
            'Балансування навантаження WLC тимчасово приглушує Probe Responses під час переходу.'
          ],
          resolution: [
            'Перевірте частку влучень у кеш FT/PMKID у `show wireless client ... detail` та RA Trace.',
            'Вимкніть агресивний Load Balance/Band Select на критичних до голосу WLAN і перевірте затримку до регіонального ISE PSN.'
          ]
        },
        {
          symptom: 'Стаціонарні телефони й ноутбуки безкінечно осцилюють між двома AP по обидва боки скляної стіни',
          causes: [
            'Обидві AP працюють на однаковій високій Tx-потужності на сусідніх каналах, створюючи майже ідентичний RSSI (`-58` проти `-59 dBm`) із мінімальним гістерезисом загасання.'
          ],
          resolution: [
            'Відкоригуйте межі потужності RRM/TPC або розташування спрямованих антен для чіткого домінування первинної комірки без зайвого перекриття крізь скло.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Хто ухвалює рішення про роумінг у корпоративному Wi-Fi: клієнт чи контролер Catalyst 9800?',
          a: 'B1-B2: Остаточне рішення про роумінг ухвалює клієнтський пристрій. Деталі Senior: Навіть за наявності 802.11k Neighbor Reports та підказок 802.11v BSS Transition Management логіка роумінгу міститься всередині драйвера/супліканта ОС клієнта. Інфраструктура може *спрямовувати* (k/v), прискорювати крипто-перехід (r/OKC) або примусово розривати з’єднання (зазвичай деструктивно) — але не може чисто нав’язати безшовні переходи впертим клієнтам.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть окрему роль 802.11k, 802.11v і 802.11r одним лаконічним операційним реченням для кожного стандарту.',
          a: 'B1-B2: 11k допомагає знайти сусідів, 11v пропонує перейти, 11r прискорює вхід. Деталі Senior: 802.11k скорочує час позаканального сканування через AP Neighbor Reports; 802.11v BTM передає рекомендації щодо навантаження/завершення BSS; 802.11r Fast BSS Transition наперед виводить ключі PMK-R0/R1, щоб роумінг завершувався у 4-кадровому обміні Auth/Reassoc (оминаючи повні запити 802.1X EAP).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому увімкнення **Adaptive 802.11r** замість обов’язкового 802.11r може запобігти аварії на змішаному корпоративному SSID?',
          a: 'B1-B2: Старіші пристрої, що не розуміють 802.11r, усе одно зможуть підключитися. Деталі Senior: Обов’язковий 11r змінює набір AKM у біконах, через що не-11r мережеві карти, сканери чи старі принтери відмовляються асоціюватися взагалі. Adaptive 11r зберігає сумісність стандартного WPA2-Enterprise AKM для не-11r пристроїв і дозволяє сумісним клієнтам (наприклад, Apple iOS/macOS, сучасній Windows) узгоджувати FT (враховуйте нюанси підтримки ОС!).',
          difficulty: 'Principal'
        },
        {
          q: 'Як перемаркування DSCP EF (46) у BE (0) на одному кампусному світчі рівня розподілу псує звук Teams, навіть якщо ефір Wi-Fi чистий?',
          a: 'B1-B2: Голосові пакети втрачають пріоритет і затримуються за великими завантаженнями файлів. Деталі Senior: Під час перевантаження WMM відображає `UP 6 (AC_VO)` на найпріоритетнішу чергу EDCA, а зовнішній CAPWAP і проводові світчі поважають DSCP EF. Якщо один світч не має `trust dscp`, голос потрапляє в Best Effort за бекапами/HTTP, додаючи >50–100 ms джитера, який руйнує MOS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Хронологія роумінгу walk-тесту та перевірка довіри QoS',
        objectives: [
          'Класифікувати збої sticky, ping-pong і slow-roam',
          'Перевірити взаємодію 11k/11v/11r',
          'Провести аудит відображення WMM <-> DSCP на проводових хопах'
        ],
        steps: [
          'Порівняйте симульований повний роумінг EAP-TLS (`680 ms`) проти FT-over-the-air (`34 ms`) і порахуйте втрачені 20-мс кадри G.711/Opus.',
          'Простежте, де `DSCP EF` може знятися на шляху клієнт -> AP -> зовнішній IP CAPWAP -> Access Switch -> Core -> WAN.',
          'Визначте критерії приймання для голосового walk-тесту на 10 AP без припущення про універсальні «магічні» числа RSSI.'
        ]
      }
    },
    {
      title: 'Lepcy klienci, roaming ping-pong, spadki MOS VoIP / Teams i diagnoza jittera',
      designBrief:
        'Diagnozuj wady roamingu sterowanego przez klienta — lepkie asocjacje trzymające się poza granicą komórki, flapping ping-pong między AP o równym RSSI, wolną pełną reautoryzację 802.1X powodującą ciszę w VoIP/Teams oraz błędy znakowania WMM/DSCP obniżające MOS.',
      overview:
        'W IEEE 802.11 **klient — nie AP ani WLC — decyduje, kiedy i dokąd przełączyć się (roam)**. Lepcy klienci trzymają się starego AP aż do słabego sygnału i rozpadu dźwięku; z kolei AP o równej mocy w otwartych atriach wywołują ping-pong co kilka sekund. Gdy szybki roaming (`802.11r` FT / cache PMKID) przestaje działać lub znakowanie WMM DSCP EF (`46`) / CS5 zostaje zdjęte na switchach kablowych, każdy roam wyzwala pełny handshake EAP-TLS (300–1200 ms) — zamieniając rozmowy Teams/VoIP w robotyczne przerwy i zerwania.',
      keyConcepts: [
        {
          term: 'Wyzwalacze roamingu klienta i lepkość',
          detail: 'Każdy producent OS ustala własne progi roamingu (np. macOS skanuje przy ~-70 dBm przy założeniu delty >= ~8–12 dB do lepszego AP; Android/Windows mocno się różnią). Bez odpowiedniego nakładania komórek, 802.11k Neighbor Reports i równowagi mocy AP klienci trzymają się aż do utraty pakietów.'
        },
        {
          term: 'Role 802.11k / 802.11v / 802.11r',
          detail: '**802.11k** dostarcza Neighbor Reports (skracając czas skanowania); **802.11v** BSS Transition Management (BTM) daje sugestie przejścia (klienci mogą je zignorować!); **802.11r** Fast BSS Transition skraca przełączenie kryptograficzne poniżej 50 ms (typowy cel przy sprawnym RF/backhaulu).'
        },
        {
          term: 'QoS end-to-end (WMM + zaufanie DSCP po kablu)',
          detail: 'Głos wymaga spójnego mapowania **DSCP EF (46) <-> WMM AC_VO (UP 6)** przez Wi-Fi, zewnętrzny nagłówek CAPWAP, trunki switchy i kolejki WAN. Zdjęcie DSCP albo zalanie `AC_VO` ciężkim udostępnianiem ekranu Teams głodzi RTP czasu rzeczywistego.'
        }
      ],
      architectureDetails: [
        'Założenia projektowe roamingu zależą od klasy urządzenia: np. poradniki Cisco dla głosu/Teams często celują w brzeg komórki około `-65 to -67 dBm` z nakładaniem ~15–20% *dla dwustrumieniowych urządzeń biznesowych w cichych biurach*, ale NIE jako uniwersalne prawo — zawsze kalibruj do zysku anteny docelowej słuchawki i tłumienia korytarzy.',
        'Uważaj na **Aggressive Load Balancing** i **Band Select / Client Exclusion** na głosowych SSID: wymuszane przez WLC wycinanie Probe lub deauth podczas aktywnej rozmowy daje **gorsze** spadki MOS niż płynny roaming klienta z podpowiedziami 802.11k/v.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie **802.11r Mandatory** na jednym firmowym SSID natychmiast odłączy starsze urządzenia IoT/bez 11r! Stosuj **Adaptive 802.11r** (gdzie wspiera to ekosystem klientów) lub testuj najpierw na kanarkowym WLAN przed wdrożeniem globalnym.',
        'Deterministyczne wycofanie: zapisz parametry FT/11k/11v/QoS w `wlan <id>` oraz profilu polityki przed zmianą; miej gotowe mapowanie zapasowego profilu SSID i sprawdź czas roamingu głosu rozmową testową przed zamknięciem okna serwisowego.'
      ],
      cliTitles: [
        'Historia roamingu, stan FT i audyt QoS na Catalyst 9800 (symulowane)',
        'Bazowy profil roamingu WLAN bezpieczny dla głosu (Catalyst 9800, symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless client ... history` ujawnia klienta `0053.0040.88dd` skaczącego między `AP-ATRIUM-01` i `AP-ATRIUM-02` co 12 sekund z `Full 802.1X` (luka `420 ms`) zamiast `FT 11r` (`28 ms`). Wyrównanie asymetrii mocy AP, włączenie `11k/11v/FT` i utrzymanie DSCP EF usuwa robotyczny dźwięk w Teams.',
      comparisonTable: {
        title: 'Rozróżnianie błędów roamingu i jakości głosu',
        headers: ['Objaw podczas walk-testu', 'Mechanizm źródłowy', 'Sygnatura w logach / śladzie', 'Główna poprawka'],
        rows: [
          ['Dźwięk rozpada się przy rogu, zrywa i przeskakuje na nowy AP', 'Lepki klient', 'RSSI spada bardzo nisko przy trzymaniu starego BSSID', 'Dostrój moc/nakładanie AP, włącz 11k/v, sprawdź agresywność roamingu sterownika'],
          ['Rozmowa klika/urywa się w bezruchu', 'Roaming ping-pong', 'Szybkie przełączanie AP-A <-> AP-B przy równym RSSI', 'Rozłóż kanały/moc; zmniejsz nadmierną gęstość lub zysk AP'],
          ['Krótka cisza 0.5–1.5 s przy każdym przejściu AP', 'Wolny roaming (fallback Full EAP)', 'Pełny EAP-Identity/TLS zamiast FT/PMKID Reassoc', 'Napraw konfigurację 11r/OKC, synchronizację mobility group lub opóźnienia RADIUS'],
          ['Dobry czas roam, stały jitter/niski MOS', 'QoS / powietrze / straty WAN', 'Wysokie retries, Ch Util >65% lub zdjęty DSCP na trunku', 'Przywróć zaufanie DSCP, oddziel masowe wideo/ekran od AC_VO']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Spacer korytarzem podczas rozmowy Microsoft Teams daje przewidywalną 1-sekundową ciszę na każdej granicy AP',
          causes: [
            '802.11r wyłączony lub błędnie skonfigurowany; każdy roam wraca do pełnego EAP-TLS do odległego węzła ISE (>250 ms RTT).',
            'Load balancing WLC chwilowo wycina Probe Responses podczas przełączania.'
          ],
          resolution: [
            'Sprawdź trafienia cache FT/PMKID w `show wireless client ... detail` oraz RA Trace.',
            'Wyłącz agresywny Load Balance/Band Select na głosowych WLAN i zweryfikuj opóźnienie do regionalnego ISE PSN.'
          ]
        },
        {
          symptom: 'Stacjonarne telefony biurkowe i laptopy stale oscylują między dwoma AP po obu stronach szklanej ściany',
          causes: [
            'Oba AP nadają z jednakową wysoką mocą na pobliskich kanałach, dając niemal identyczny RSSI (`-58` vs `-59 dBm`) z minimalną histerezą tłumienia.'
          ],
          resolution: [
            'Dostrój limity mocy RRM/TPC lub umiejscowienie anten kierunkowych dla wyraźnej dominacji komórki głównej bez zbędnego nakładania przez szybę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kto podejmuje decyzję o roamingu w firmowym Wi-Fi: klient czy kontroler Catalyst 9800?',
          a: 'B1-B2: Ostateczną decyzję o roamingu podejmuje urządzenie klienckie. Szczegół Senior: Nawet przy 802.11k Neighbor Reports i wskazówkach 802.11v BSS Transition Management logika roamingu siedzi w sterowniku/suplikancie OS klienta. Infrastruktura może *sugerować* (k/v), przyspieszać wymianę kluczy (r/OKC) lub siłowo rozłączać (zwykle destrukcyjne) — ale nie wymusi czystego przełączenia na opornym kliencie.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij osobną rolę 802.11k, 802.11v i 802.11r jednym krótkim zdaniem operacyjnym dla każdego standardu.',
          a: 'B1-B2: 11k pomaga znaleźć sąsiadów, 11v sugeruje zmianę, 11r przyspiesza logowanie. Szczegół Senior: 802.11k skraca skanowanie poza kanałem przez AP Neighbor Reports; 802.11v BTM przekazuje porady o obciążeniu/zakończeniu BSS; 802.11r Fast BSS Transition wyprowadza wcześniej klucze PMK-R0/R1, zamykając roam w 4-ramkowym Auth/Reassoc (bez pełnych rund 802.1X EAP).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego włączenie **Adaptive 802.11r** zamiast obowiązkowego 802.11r może zapobiec awarii na mieszanym firmowym SSID?',
          a: 'B1-B2: Starsze urządzenia nieobsługujące 802.11r nadal mogą się połączyć. Szczegół Senior: Obowiązkowy 11r zmienia zestaw AKM w beaconach, przez co starsze karty, skanery czy drukarki całkowicie nie przechodzą asocjacji. Adaptive 11r utrzymuje zgodność ze standardowym WPA2-Enterprise AKM dla urządzeń bez 11r i pozwala kompatybilnym klientom (np. Apple iOS/macOS, nowoczesny Windows) negocjować FT (sprawdź zastrzeżenia wsparcia OS!).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zmiana oznaczenia DSCP EF (46) na BE (0) na pojedynczym switchu dystrybucyjnym psuje dźwięk Teams mimo czystego powietrza Wi-Fi?',
          a: 'B1-B2: Pakiety głosowe tracą priorytet i czekają za dużym pobieraniem plików. Szczegół Senior: Przy przeciążeniu WMM mapuje `UP 6 (AC_VO)` do najwyższej kolejki EDCA, a zewnętrzny CAPWAP i switche kablowe honorują DSCP EF. Brak `trust dscp` na jednym switchu wrzuca głos do Best Effort za backupami/HTTP, dokładając >50–100 ms jittera niszczącego MOS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Oś czasu roamingu z walk-testu i weryfikacja zaufania QoS',
        objectives: [
          'Klasyfikuj awarie sticky, ping-pong i slow-roam',
          'Zweryfikuj współpracę 11k/11v/11r',
          'Skontroluj mapowanie WMM <-> DSCP na przeskokach kablowych'
        ],
        steps: [
          'Porównaj symulowany pełny roaming EAP-TLS (`680 ms`) vs FT-over-the-air (`34 ms`) i policz utracone 20-ms ramki głosu G.711/Opus.',
          'Wskaż miejsca utraty `DSCP EF` na trasie klient -> AP -> zewnętrzny IP CAPWAP -> Access Switch -> Core -> WAN.',
          'Zdefiniuj kryteria akceptacji głosowego walk-testu dla 10 AP bez zakładania magicznych uniwersalnych wartości RSSI.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. wifi-ts-warehouse-scanner-agv
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-warehouse-scanner-agv',
    {
      title: 'Промисловий Wi-Fi на складі: сканери штрихкодів, розриви роумінгу AGV, застарілий PMKID і тайм-аути сну',
      designBrief:
        'Вирішувати жорсткі інциденти Wi-Fi у логістиці та виробництві: відключення сканерів навантажувачів, тайм-аути аварійної зупинки AGV/AMR під час роумінгу, багатопроменеве відбиття та затінення металевими стелажами, відхилення застарілого PMKID після передачі AP і скидання через агресивний power-save.',
      overview:
        'Склади руйнують кожне офісне припущення про Wi-Fi. Високі сталеві стелажі працюють як рухомі RF-дзеркала та клітки Фарадея, коли піддони приїжджають і виїжджають; сканери штрихкодів використовують однопотокові малопотужні NIC з агресивним режимом сну; а **AGV/AMR активують фізичну аварійну зупинку (E-stop)**, якщо кадри heartbeat затримуються більш ніж на 150–500 мс під час роумінгу між рядами. Типові першопричини групуються навколо **промахів кешу PMKID/OKC**, **тайм-аутів буферизації power-save/DTIM**, **засвічування рядів omni-антенами** та **застарілої прошивки сканерів зі старими таблицями роумінгу 2.4/5 GHz**.',
      keyConcepts: [
        {
          term: 'Сталеві стелажі та динамічне загасання від палет',
          detail: 'Порожній прохід, обстежений у п’ятницю, поводиться абсолютно інакше в понеділок, коли 12-метрові стелажі заповнюються бутильованою водою чи металевими котушками (багатопроменевість + сильна тінь). Спрямовані patch-антени вздовж рядів зазвичай переважають широкопроменеві omni над фермами.'
        },
        {
          term: 'Дропи через Power-Save сканерів і буферизацію DTIM',
          detail: 'Захищені ручні сканери агресивно входять в IEEE 802.11 Power Save (PS-Poll / U-APSD), щоб витримати 12-годинну зміну. Якщо **інтервал DTIM** на AP зависокий, **тайм-аути неактивності/простою** закороткі або WMM U-APSD провокує баги у старій прошивці, буферизовані пакети ERP/WMS TCP губляться й видають «Session Lost».'
        },
        {
          term: 'Застарілий PMKID у AGV і детермінований роумінг',
          detail: 'Рухомі AGV швидко перетинають межі рядів. Якщо роумінг покладається на OKC/PMKID між FlexConnect AP або неузгодженими mobility group без синхронного кешування ключів, цільова AP відповідає **Status Code 53 (`INVALID_PMKID`)**, змушуючи виконувати повний відкат 802.1X, що перевищує безпековий watchdog PLC на AGV.'
        }
      ],
      architectureDetails: [
        'Чітко відокремлюйте OT/складські **SSID для сканерів і AGV** від корпоративних ноутбуків: старі сканери рідко стабільно підтримують WPA3/PMF-Required/6 GHz/802.11r — тримайте OT SSID на детермінованих, перевірених налаштуваннях безпеки й діапазону (часто 5 GHz без DFS, де події радара зупинили б AGV!).',
        'Завжди розглядайте **не-DFS канали 5 GHz** для критичних до безпеки рядів AGV/AMR, коли дозволяє ємність спектра; одна 60-секундна тиша CAC на DFS-каналі спричиняє фізичну зупинку парку, навіть якщо RF-план виглядає ідеально на папері.',
        'Передумова та попередження про ризики: ніколи не перемикайте `DTIM`, `U-APSD`, `Client Exclusion` чи `PMF` на робочому фулфілмент-складі під час активного відбору замовлень — втрачені сканування ERP миттєво паралізують рампи відвантаження. Завжди тестуйте на 2–3 канарейкових сканерах + 1 AGV в ізольованому проході/SSID.',
        'Детермінований відкат: тримайте експортованими попередні налаштування безпеки WLAN, `idle-timeout`/`session-timeout` у Policy Profile і списки каналів RF Profile; миттєво поверніть їх, якщо частка відключень сканерів чи кількість E-stop на AGV зросте.'
      ],
      cliTitles: [
        'Аудит тайм-аутів складських сканерів/AGV і PMKID на Catalyst 9800 (симульовано)',
        'Базовий не-DFS профіль RF і Policy Profile для складських AGV (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless stats client delete reasons` виявляє високу кількість **Status 53 (`INVALID_PMKID`)** і **Reason 4 (`INACTIVITY`)** у `POL-WH-AGV`; переведення AP у рядах AGV із DFS-каналів, узгодження кешування ключів FlexConnect/mobility і збільшення `idle-timeout` сканерів усуває інциденти E-stop протягом 4-годинного тесту зміни палет.',
      comparisonTable: {
        title: 'Патерни збоїв складських сканерів та AGV',
        headers: ['Симптом', 'Уражений парк', 'Найімовірніша причина', 'Рекомендована перевірка'],
        rows: [
          ['AGV ловить E-stop на перехресті рядів', 'AGV / AMR', 'Застарілий PMKID (`Status 53`), перемикання DFS або сліпий кут', 'Walk-test PCAP + логи радарів `show ap auto-rf` + тайм-аут PLC'],
          ['Сканер рве сесію Telnet/WMS після 10 хв простою', 'Ручні сканери', 'Сон power-save + невідповідність `idle-timeout` / `DTIM` на AP', 'Тест DTIM `1` проти `2–3` + перевірка багів прошивки `U-APSD`'],
          ['Працює з порожніми стелажами у вихідні, падає в понеділок', 'Усі пристрої в рядах', 'Загасання й багатопроменевість від води/металу на палетах', 'Повторне обстеження із завантаженими стелажами; спрямовані patch-антени'],
          ['Сканер зависає після 3 невдалих спроб входу', 'Старі сканери', 'Таймер `Client Exclusion` на WLC блокує MAC на 60 с', 'Перевірте `show wireless exclusionlist` + вимкніть/підналаштуйте для OT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сканери навантажувачів бездоганно працюють на рампі, але випадково відключаються 4 рази за зміну глибоко в рядах 14–18',
          causes: [
            'Високі стелажі з рідкими/металевими товарами створюють глибокі мертві зони та різкі переходи роумінгу.',
            'NIC клієнта натрапляє на `Status 53 (INVALID_PMKID)` або відкочується на повільний зашумлений 2.4 GHz.'
          ],
          resolution: [
            'Зніміть PCAP/RA Trace на рівні ряду для одного проблемного MAC сканера.',
            'Перевірте напрямлення спрямованих patch-антен уздовж ряду, зафіксуйте 5 GHz (якщо покриття дозволяє) та перевірте параметри роумінгу в прошивці клієнта.'
          ]
        },
        {
          symptom: 'Парк із 12 AGV одночасно зупиняється на 60 секунд раз на день по обіді',
          causes: [
            'Спільна подія радара DFS зачепила канал AP у рядах, змусивши миттєво звільнити канал (із тишею CAC/NOP 60 с–10 хв за відсутності чистого запасного каналу).'
          ],
          resolution: [
            'Перегляньте `show ap auto-rf dot11 5ghz` на предмет часу виявлення радарів у кореляції з логами PLC AGV.',
            'Виділіть не-DFS канали для критичних до безпеки рядів AGV там, де дозволяє регуляторний домен.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому складський Wi-Fi, який пройшов п’ятничне предиктивне або порожнє обстеження, падає щопонеділка вранці?',
          a: 'B1-B2: Заповнені стелажі блокують і відбивають радіохвилі зовсім інакше, ніж порожні ряди. Деталі Senior: Загасання RF сильно залежить від динамічних запасів (рідини, металеві бочки, щільні коробки паперу). Сталеві стелажі створюють багатопроменеві хвилеводи, коли порожні, і круті тіні, коли заповнені — тож потрібні контрольні обстеження в завантаженому стані й спрямовані антени вздовж рядів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому спрацювання радара DFS може зупинити парк AGV, навіть коли доступний інший канал?',
          a: 'B1-B2: AP має негайно припинити передачу на радарному каналі й зачекати перед переходом чи поверненням. Деталі Senior: Регуляторні правила вимагають Channel Move Time і Channel Closing Transmission Time після виявлення радара; клієнти ненадовго втрачають AP при переході на запасні, а перемикання на інший DFS-канал запускає 60-секундне (до 10 хв для метеорадара) мовчання CAC. Критичні AGV слід тримати на не-DFS каналах за можливості спектра.',
          difficulty: 'Principal'
        },
        {
          q: 'Через що сканери штрихкодів показують `Session Disconnected` одразу після пробудження з 5-хвилинної перерви?',
          a: 'B1-B2: Сканер засинає для економії батареї, а AP скидає його або некоректно обробляє буферизовані пакети. Деталі Senior: Перевірте `idle-timeout` на WLC, інтервал `DTIM` відносно listen interval пристрою та баги сумісності **U-APSD** на старих чипсетах сканерів. Також перевірте, чи таймери простою TCP на файрволі або балансувальнику не обірвали постійну сесію Telnet/SSH WMS нижче рівня Wi-Fi.',
          difficulty: 'Senior'
        },
        {
          q: 'Що розкриває `Status Code 53 (INVALID_PMKID)` у логах роумінгу AGV?',
          a: 'B1-B2: Цільова AP не впізнала кешований ключ безпеки, який AGV спробував використати повторно. Деталі Senior: Коли кешування OKC/PMKID ламається між AP (через несинхронізовані mobility group, втрату кешу ключів у FlexConnect або перемикання між автономними AP), цільова AP відхиляє реасоціацію зі Status 53, змушуючи виконувати повну автентифікацію 802.1X, що може перевищити watchdog heartbeat на AGV.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Бюджет роумінгу AGV і аудит збоїв завантажених стелажів',
        objectives: [
          'Узгодити затримку безпроводового роумінгу з допусками PLC E-stop',
          'Обирати не-DFS проти DFS каналів із явними компромісами',
          'Діагностувати тригери power-save та `Client Exclusion`'
        ],
        steps: [
          'Порівняйте 500-мс watchdog AGV із бюджетами роумінгу FT-11r (~30–50 ms), OKC (~80–150 ms) і повного EAP-TLS (~300–1200 ms).',
          'Складіть ізольований чеклист канарейкового тесту для зміни `DTIM`, `idle-timeout` або `U-APSD` на 100 складських сканерах.',
          'Назвіть 3 проводових/застосункових чинники (TCP keepalive WMS, тайм-аут балансувальника, оренда DHCP), які маскуються під розриви Wi-Fi сканерів.'
        ]
      }
    },
    {
      title: 'Przemysłowe Wi-Fi w magazynie: skanery kodów, luki roamingu AGV, nieaktualny PMKID i timeouty uśpienia',
      designBrief:
        'Rozwiązuj trudne incydenty logistyczne i produkcyjne: rozłączenia skanerów na wózkach widłowych, awaryjne zatrzymania AGV/AMR przy roamingu, wielodrogowość i tłumienie przez stalowe regały, odrzucenia nieaktualnego PMKID po przełączeniu AP oraz zerwania przez agresywny power-save.',
      overview:
        'Magazyny obalają każde biurowe założenie o Wi-Fi. Wysokie stalowe regały działają jak ruchome lustra RF i klatki Faradaya wraz z rotacją palet; skanery kodów używają jednostrumieniowych kart o małej mocy z agresywnym usypianiem; a **AGV/AMR uruchamiają fizyczne zatrzymanie awaryjne (E-stop)**, gdy ramki heartbeat opóźniają się ponad 150–500 ms podczas roamingu między alejkami. Typowe przyczyny źródłowe skupiają się wokół **błędów cache PMKID/OKC**, **timeoutów buforowania power-save/DTIM**, **prześwietlania alejek antenami omni** oraz **starego firmware skanerów z przestarzałymi tabelami roamingu 2.4/5 GHz**.',
      keyConcepts: [
        {
          term: 'Stalowe regały i dynamiczne tłumienie palet',
          detail: 'Pusta alejka zbadana w piątek zachowuje się zupełnie inaczej w poniedziałek, gdy 12-metrowe regały wypełnią się wodą butelkowaną lub metalowymi bębnami (multipath + silny cień). Kierunkowe anteny patch świecące wzdłuż alejek zwykle przewyższają dookólne omni nad kratownicami.'
        },
        {
          term: 'Dropy przez Power-Save skanerów i buforowanie DTIM',
          detail: 'Wzmacniane skanery ręczne agresywnie przechodzą w IEEE 802.11 Power Save (PS-Poll / U-APSD), aby przetrwać 12-godzinną zmianę. Zbyt wysoki **interwał DTIM** na AP, zbyt krótkie **timeouty nieaktywności/bezczynności** albo błędy WMM U-APSD w starym firmware gubią kolejkowane pakiety ERP/WMS TCP i wywołują „Session Lost”.'
        },
        {
          term: 'Nieaktualny PMKID w AGV i deterministyczny roaming',
          detail: 'Ruchome AGV szybko przekraczają granice alejek. Jeśli roaming polega na OKC/PMKID między AP FlexConnect lub niespójnych mobility group bez zsynchronizowanego cache kluczy, docelowy AP zwraca **Status Code 53 (`INVALID_PMKID`)**, wymuszając pełne logowanie 802.1X przekraczające watchdog bezpieczeństwa PLC na AGV.'
        }
      ],
      architectureDetails: [
        'Czysto oddzielaj magazynowe/OT **SSID dla skanerów i AGV** od laptopów biurowych: starsze skanery rzadko stabilnie wspierają WPA3/PMF-Required/6 GHz/802.11r — trzymaj OT SSID na przewidywalnych, przetestowanych ustawieniach bezpieczeństwa i pasma (często 5 GHz bez DFS, gdzie radar unieruchomiłby AGV!).',
        'Zawsze rozważaj **kanały 5 GHz non-DFS** dla krytycznych alejek AGV/AMR, jeśli pozwala pojemność widma; pojedyncza 60-sekundowa cisza CAC na kanale DFS powoduje fizyczny postój floty mimo świetnego projektu RF na papierze.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie przełączaj `DTIM`, `U-APSD`, `Client Exclusion` ani `PMF` na pracującym magazynie podczas aktywnej kompletacji — utracone skany ERP natychmiast zatrzymują rampy. Testuj wyłącznie na 2–3 kanarkowych skanerach + 1 AGV w odizolowanej alejce/SSID.',
        'Deterministyczne wycofanie: trzymaj wyeksportowane poprzednie ustawienia bezpieczeństwa WLAN, `idle-timeout`/`session-timeout` w Policy Profile i listy kanałów RF Profile; cofnij zmianę natychmiast przy wzroście rozłączeń skanerów lub zatrzymań E-stop AGV.'
      ],
      cliTitles: [
        'Audyt timeoutów skanerów magazynowych/AGV i PMKID na Catalyst 9800 (symulowane)',
        'Bazowy profil RF non-DFS i Policy Profile dla magazynowych AGV (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless stats client delete reasons` ujawnia wysokie liczby **Status 53 (`INVALID_PMKID`)** oraz **Reason 4 (`INACTIVITY`)** w `POL-WH-AGV`; przeniesienie AP alejek AGV z kanałów DFS, wyrównanie cache kluczy FlexConnect/mobility i wydłużenie `idle-timeout` skanerów eliminuje zdarzenia E-stop w 4-godzinnym teście zmianowym.',
      comparisonTable: {
        title: 'Wzorce awarii skanerów magazynowych i AGV',
        headers: ['Objaw', 'Dotknięta flota', 'Najczęstsza przyczyna', 'Zalecana weryfikacja'],
        rows: [
          ['AGV wyzwala E-stop na skrzyżowaniu alejek', 'AGV / AMR', 'Stary PMKID (`Status 53`), zmiana DFS lub martwy kąt', 'Walk-test PCAP + logi radarów `show ap auto-rf` + timeout PLC'],
          ['Skaner zrywa sesję Telnet/WMS po 10 min bezczynności', 'Skanery ręczne', 'Sen power-save + niezgodność `idle-timeout` / `DTIM` na AP', 'Test DTIM `1` vs `2–3` + sprawdzenie błędów firmware `U-APSD`'],
          ['Działa na pustych regałach w weekend, pada w poniedziałek', 'Wszystkie urządzenia w alejce', 'Tłumienie i wielodrogowość od wody/metalu na paletach', 'Ponowny survey na pełnych regałach; anteny kierunkowe patch'],
          ['Skaner zamarza po 3 nieudanych autoryzacjach', 'Starsze skanery', 'Timer `Client Exclusion` na WLC blokuje MAC na 60 s', 'Sprawdź `show wireless exclusionlist` + wyłącz/dostrój dla OT']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Skanery na wózkach działają bezbłędnie na rampie załadunkowej, ale losowo rozłączają się 4 razy na zmianę głęboko w alejkach 14–18',
          causes: [
            'Wysokie regały wypełnione cieczami/metalem tworzą głębokie martwe strefy i gwałtowne przejścia roamingu.',
            'Karta klienta trafia na `Status 53 (INVALID_PMKID)` lub spada do powolnego, zatłoczonego 2.4 GHz.'
          ],
          resolution: [
            'Zbierz PCAP/RA Trace w alejce dla jednego dotkniętego MAC skanera.',
            'Zweryfikuj ustawienie anten kierunkowych patch wzdłuż alejki, przypnij 5 GHz (jeśli zasięg pozwala) i sprawdź parametry roamingu w firmware klienta.'
          ]
        },
        {
          symptom: 'Flota 12 AGV staje jednocześnie na 60 sekund raz na każde popołudnie',
          causes: [
            'Wspólne wykrycie radaru DFS uderzyło w kanał AP w alejce, wymuszając natychmiastowe opuszczenie kanału (i ciszę CAC/NOP 60 s–10 min bez czystego kanału zapasowego).'
          ],
          resolution: [
            'Sprawdź `show ap auto-rf dot11 5ghz` pod kątem znaczników czasu radaru skorelowanych z logami PLC AGV.',
            'Przydziel kanały non-DFS w krytycznych alejkach AGV, gdzie pozwala na to domena regulacyjna.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego sieć Wi-Fi w magazynie, która zaliczyła piątkowy survey predykcyjny/pusty, zawodzi w każdy poniedziałek rano?',
          a: 'B1-B2: Pełne regały blokują i odbijają fale radiowe zupełnie inaczej niż puste alejki. Szczegół Senior: Tłumienie RF mocno zależy od zmiennego towaru (ciecze, metalowe beczki, gęste kartony papieru). Stalowe regały działają jak falowody wielodrogowe na pusto i rzucają strome cienie po zapełnieniu — wymagając surveyu w stanie obciążenia i anten kierunkowych wzdłuż alejek.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wykrycie radaru DFS potrafi zatrzymać flotę AGV, nawet gdy dostępny jest inny kanał?',
          a: 'B1-B2: AP musi natychmiast przerwać nadawanie na kanale radarowym i odczekać przed przejściem lub powrotem. Szczegół Senior: Przepisy wymuszają Channel Move Time i Channel Closing Transmission Time po wykryciu radaru; klienci na chwilę tracą AP przy przejściu na sąsiednie, a wejście na inny kanał DFS uruchamia 60-sekundowe (do 10 min dla radaru pogodowego) nasłuchiwanie CAC. Krytyczne AGV powinny korzystać z kanałów non-DFS tam, gdzie pozwala widmo.',
          difficulty: 'Principal'
        },
        {
          q: 'Co sprawia, że skanery kodów kreskowych wyświetlają `Session Disconnected` zaraz po wybudzeniu z 5-minutowej przerwy?',
          a: 'B1-B2: Skaner zasypia dla oszczędzania baterii, a AP go rozłącza albo gubi zbuforowane pakiety. Szczegół Senior: Sprawdź `idle-timeout` na WLC, interwał `DTIM` względem listen interval urządzenia oraz błędy zgodności **U-APSD** na starszych chipsetach skanerów. Sprawdź też, czy timeouty bezczynności TCP na firewallu/load balancerze nie zabiły stałej sesji Telnet/SSH WMS pod Wi-Fi.',
          difficulty: 'Senior'
        },
        {
          q: 'Co ujawnia `Status Code 53 (INVALID_PMKID)` w logu roamingu AGV?',
          a: 'B1-B2: Docelowy AP nie rozpoznał zapisanego klucza bezpieczeństwa, który AGV próbował użyć ponownie. Szczegół Senior: Gdy cache OKC/PMKID zawodzi między AP (niespójne mobility group, utrata cache we FlexConnect lub przejście między autonomicznymi AP), docelowy AP odrzuca reasocjację kodem Status 53, wymuszając pełny handshake 802.1X przekraczający watchdog heartbeat AGV.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet roamingu AGV i audyt awarii zapełnionych regałów',
        objectives: [
          'Dopasuj opóźnienie roamingu Wi-Fi do tolerancji PLC E-stop',
          'Wybieraj kanały non-DFS vs DFS ze świadomymi kompromisami',
          'Diagnozuj wyzwalacze power-save i `Client Exclusion`'
        ],
        steps: [
          'Porównaj 500-ms watchdog AGV z budżetami FT-11r (~30–50 ms), OKC (~80–150 ms) i pełnego EAP-TLS (~300–1200 ms).',
          'Opracuj izolowaną listę kontrolną testu kanarkowego dla zmiany `DTIM`, `idle-timeout` lub `U-APSD` na 100 skanerach magazynowych.',
          'Wymień 3 czynniki kablowe/aplikacyjne (TCP keepalive WMS, timeout load balancera, dzierżawa DHCP) udające rozłączenia Wi-Fi skanerów.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. wifi-ts-dfs-radar-rrm-churn
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-dfs-radar-rrm-churn',
    {
      title: 'Спрацювання радарів DFS, 30-хвилинні блекаути NOP та шторми осциляції RRM DCA / TPC',
      designBrief:
        'Діагностувати раптові масові відключення, спричинені реальними або хибними тригерами радарів DFS (30-хвилинний Non-Occupancy Period) та неконтрольованими штормами перемикання каналів/потужності RRM DCA / TPC по кампусу.',
      overview:
        'Dynamic Frequency Selection (**DFS**) відкриває важливі канали 5 GHz UNII-2 / UNII-2e, але накладає суворі регуляторні зобов’язання: при виявленні радара AP зобов’язана надіслати Channel Switch Announcement (CSA), миттєво звільнити канал і дотримуватися **30-хвилинного періоду невикористання (NOP)**. Водночас надто чутливі таймери **RRM DCA/TPC** або сусідні сторонні AP запускають **шторми зміни каналів/потужності**, коли AP постійно перестрибують канали в робочі години, обриваючи дзвінки й скидаючи клієнтів, що ігнорують CSA.',
      keyConcepts: [
        {
          term: 'Регуляторні таймери DFS CAC проти NOP',
          detail: '**Channel Availability Check (CAC)** пасивно слухає 60 секунд (або 10 хвилин на каналах метеорадарів у доменах ETSI) перед початком передачі на каналі DFS. Після виявлення радара **Non-Occupancy Period (NOP)** забороняє AP повертатися на цей канал протягом **30 хвилин**.'
        },
        {
          term: 'Хибні спрацювання проти справжнього аеропортового/метеорадара',
          detail: 'Реальні допплерівські, авіаційні чи морські радари циклічно накривають цілі крила будівлі, повернуті до джерела; хибні спрацювання на поодинокій AP часто спричиняються неекранованими блоками живлення, протіканням мікрохвильовок, дефектним залізом AP або локальним імпульсним шумом.'
        },
        {
          term: 'RRM DCA Anchor Time і шторми через чутливість',
          detail: 'Якщо інтервал DCA надто агресивний (наприклад, 10 хв) із порогом `Low` (`High` sensitivity) і **без прив’язки Anchor Time** до неробочих годин, один тимчасовий сплеск трафіку або точка доступу відвідувача змушує весь поверх стрибати по каналах посеред дня — обриваючи голосові дзвінки хвилями CSA.'
        }
      ],
      architectureDetails: [
        'Використовуйте **DCA Anchor Time** (наприклад, 02:00–03:00 ночі за місцевим часом) із консервативною чутливістю (`Medium` або `Low` залежно від динаміки шуму) та оцінкою **Avoid Foreign/Non-Persistent Interference**, щоб RRM адаптувався плавно без флапування під час пікових нарад.',
        'Для будівель із постійним впливом **метеорадарів або сусіднього аеропорту** явно виключайте проблемні номери DFS-каналів зі списку каналів RF Profile цієї будівлі, замість того щоб дозволяти AP постійно ловити радар, іти на 30-хвилинний NOP, повертатися й знову ловити радар!',
        'Передумова та попередження про ризики: НІКОЛИ не обходьте регуляторні обмеження DFS і не прошивайте неофіційні коди країн для уникнення радарів — це порушує національне радіочастотне законодавство (FCC/ETSI) і створює загрозу авіації та юридичної відповідальності.',
        'Детермінований відкат: експортуйте знімок каналів `show ap dot11 5ghz summary` і налаштування DCA/TPC в RF Profile перед блокуванням/заморожуванням RRM; тримайте зміни інтервалу/якоря `ap dot11 5ghz rrm channel dca` оборотними через збережений сніпет конфігурації.'
      ],
      cliTitles: [
        'Аудит радарів DFS, NOP і штормів RRM DCA/TPC на Catalyst 9800 (симульовано)',
        'Стабілізація RRM DCA через нічний Anchor Time і вузьку ширину (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ap auto-rf dot11 5ghz` фіксує `14` спрацювань радара на каналах `120/124/128` серед південних зовнішніх AP, спрямованих на сусідню метеостанцію, тоді як логи DCA показують `42` денні зміни каналів на поверхах 2–4. Виключення уражених метеоканалів і якір DCA о `02:00` усувають денні перемикання.',
      comparisonTable: {
        title: 'Діагностична матриця: радар DFS проти шторму RRM',
        headers: ['Патерн', 'Охоплення AP', 'Часова сигнатура', 'Дія'],
        rows: [
          ['Справжній метео-/авіарадар', 'Усі AP, повернені до вікна/напрямку, на одному каналі', 'Періодично (кожні 30–40 хв після завершення NOP)', 'Виключіть уражені DFS-канали з RF Profile майданчика'],
          ['Хибний імпульс радара', 'Лише одна ізольована AP', 'Випадково, зберігається після перенесення AP у лабу', 'Замініть/RMA AP або шукайте локальне не-Wi-Fi джерело імпульсів'],
          ['Шторм осциляції RRM DCA', 'Кілька поверхів змінюють канали без радарів', 'Збігається з інтервалом DCA / піками зустрічей', 'Задайте нічний Anchor Time + послабте чутливість/інтервал'],
          ['Флапування потужності TPC', 'Чергування min/max потужності на сусідніх AP', 'Слідує за швидкими змінами RSSI сусідів', 'Задайте розумні нижню/верхню межі TPC для майданчика']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP південного крила одночасно скидають усіх клієнтів кожні ~35 хвилин протягом усього робочого дня',
          causes: [
            'Зовнішній радар б’є канал 120 -> AP залишає його -> 30-хв NOP минає -> RRM повертає AP назад на канал 120 -> миттєве друге спрацювання!'
          ],
          resolution: [
            'Перевірте лічильники й часові мітки радарних подій у логах `auto-rf`.',
            'Видаліть постійно атаковані радарні канали зі списку каналів RF Profile саме цієї будівлі.'
          ]
        },
        {
          symptom: 'AP випадково перестрибують із каналу 36 на 149 і 44 посеред дня без жодної радарної події в логах',
          causes: [
            'Занадто малий інтервал RRM DCA (наприклад, 10 хв) із високою чутливістю та без Anchor Time; тимчасові завади запускають безперервні перерахунки.'
          ],
          resolution: [
            'Перегляньте історію змін `show wireless stats rrm`, налаштуйте `interval`, `sensitivity` DCA та задайте нічний `anchor-time`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Що таке таймери DFS CAC і NOP, і чому вони викликають повторювані 30-хвилинні збої на уражених AP?',
          a: 'B1-B2: AP повинні послухати канал перед роботою на ньому й уникати його 30 хвилин після виявлення радара. Деталі Senior: CAC (Channel Availability Check) — це 60 с (або до 10 хв для метеорадарних смуг ETSI, як-от 5600–5650 MHz) пасивного прослуховування до Tx. Після радара NOP (Non-Occupancy Period) забороняє повертатися 30 хвилин — якщо RRM поверне AP одразу після закінчення NOP поруч із реальним радаром, збої повторюються циклічно.',
          difficulty: 'Senior'
        },
        {
          q: 'Як відрізнити справжній зовнішній радар від несправної AP, що видає хибні спрацювання DFS?',
          a: 'B1-B2: Реальний радар зачіпає кілька AP з одного боку на одному каналі; несправна AP б’є наодинці. Деталі Senior: Справжні допплерівські/аеропортові промені спричиняють кластерні події `auto-rf` на периметральних/віконних AP через регулярні інтервали, часто підтверджені метриками імпульсів CleanAir. Ізольовані спрацювання однієї AP без кореляції з сусідами вказують на локальну неекрановану електроніку або дефект радіофронтенду AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому досвідчені архітектори Wi-Fi налаштовують `anchor-time` і помірну чутливість RRM DCA в корпоративних офісах?',
          a: 'B1-B2: Щоб AP не перестрибували канали в розпал робочого дня й не обривали дзвінки. Деталі Senior: Прив’язка повних перерахунків DCA до нічних годин (наприклад, 02:00) не дає звичайним денним сплескам чи хотспотам сусідів запускати каскадні хвилі CSA, що збивають старі клієнти чи переривають сесії Teams/VoIP.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли виправдано запускати RRM у режимі «Frozen» (або статичний ручний план каналів) замість динамічного DCA?',
          a: 'B1-B2: У спеціалізованих середовищах на кшталт щільних стадіонів чи критичних складів, де передбачуваність важливіша за автоматизацію. Деталі Senior: Високощільні арени, операційні та детерміновані ряди AGV часто заморожують RRM (або тримають жорстко обмежені статичні плани) після тюнінгу RF, щоб план каналів ніколи не став несподіванкою для критичних пристроїв — за умови постійного моніторингу спектра на нові завади.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аналіз симульованого 30-хв циклу радара та план стабілізації RRM',
        objectives: [
          'Зіставити часові мітки радарів `auto-rf` із циклами завершення NOP',
          'Безпечно налаштувати DCA Anchor Time і чутливість',
          'Відрізнити легальне уникнення частот від незаконних маніпуляцій із кодом країни'
        ],
        steps: [
          'Перевірте симульовані мітки радарів о `09:00`, `09:32`, `10:04` на `AP-SOUTH-01..06` і доведіть, чому NOP=30 хв пояснює ритм.',
          'Підготуйте зміну RF Profile для однієї будівлі, видаливши лише канали `120/124/128` без зайвого звуження ємності інших поверхів.',
          'Задайте нижню/верхню межі TPC і поясніть, чому діапазон `1 dBm–23 dBm` погіршує дихання комірок.'
        ]
      }
    },
    {
      title: 'Detekcje radarów DFS, 30-minutowe blackouty NOP i burze oscylacji RRM DCA / TPC',
      designBrief:
        'Diagnozuj nagłe masowe rozłączenia spowodowane prawdziwymi/fałszywymi alarmami radarowymi DFS (30-minutowy Non-Occupancy Period) oraz rozbiegniętymi burzami oscylacji kanałów/mocy RRM DCA / TPC w kampusie.',
      overview:
        'Dynamic Frequency Selection (**DFS**) udostępnia kluczowe kanały 5 GHz UNII-2 / UNII-2e, lecz nakłada ścisłe obowiązki regulacyjne: po wykryciu radaru AP musi wysłać Channel Switch Announcement (CSA), natychmiast opuścić kanał i przestrzegać **30-minutowego okresu karencji (NOP)**. Równolegle zbyt czułe timery **RRM DCA/TPC** lub pobliskie obce AP wywołują **burze zmian kanałów/mocy**, przez co AP skaczą między kanałami w godzinach pracy, zrywając rozmowy i gubiąc klientów ignorujących CSA.',
      keyConcepts: [
        {
          term: 'Regulacyjne timery DFS CAC vs NOP',
          detail: '**Channel Availability Check (CAC)** nasłuchuje pasywnie przez 60 sekund (lub 10 minut na kanałach radarów pogodowych w domenach ETSI) przed nadawaniem na kanale DFS. Po wykryciu radaru **Non-Occupancy Period (NOP)** zakazuje powrotu na ten kanał przez **30 minut**.'
        },
        {
          term: 'Fałszywe alarmy vs prawdziwy radar lotniczy/pogodowy',
          detail: 'Prawdziwe omiatanie radarem Dopplera/lotniskowym/morskim pojawia się cyklicznie na całych skrzydłach budynku zwróconych do nadajnika; fałszywe trafienia na pojedynczym AP często pochodzą z nieekranowanych zasilaczy, nieszczelnych mikrofalówek, uszkodzonego sprzętu AP lub lokalnego impulsu zakłócającego.'
        },
        {
          term: 'RRM DCA Anchor Time i burze czułości',
          detail: 'Jeśli interwał DCA jest agresywny (np. 10 min) przy progu `Low` (wysoka czułość `High`) i **bez Anchor Time** przypiętego do godzin nocnych, pojedynczy chwilowy skok ruchu lub hotspot gościa zmusza całe piętro do przeskoku kanałów w środku dnia — zrywając rozmowy głosowe falami CSA.'
        }
      ],
      architectureDetails: [
        'Stosuj **DCA Anchor Time** (np. 02:00–03:00 w nocy czasu lokalnego) z konserwatywną czułością (`Medium` lub `Low` zależnie od dynamiki szumu) oraz oceną **Avoid Foreign/Non-Persistent Interference**, aby RRM adaptował się stabilnie bez flappingu w szczycie spotkań.',
        'W budynkach narażonych na **stałe radary pogodowe/lotniskowe** jawnie wykluczaj trafiane kanały DFS z listy kanałów RF Profile tego budynku, zamiast pozwalać AP wpadać na radar, czekać 30 min NOP, wracać i znów trafiać na radar bez końca!',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIGDY nie obchodź ograniczeń regulacyjnych DFS ani nie wgrywaj nieoficjalnych kodów krajów, by uniknąć detekcji radaru — łamie to krajowe prawo widmowe (FCC/ETSI) i grozi karami oraz zakłóceniem lotnictwa.',
        'Deterministyczne wycofanie: wyeksportuj zrzut kanałów `show ap dot11 5ghz summary` i ustawienia DCA/TPC w RF Profile przed zamrożeniem/blokadą RRM; utrzymuj zmiany interwału/kotwicy `ap dot11 5ghz rrm channel dca` odwracalnymi za pomocą zapisanego fragmentu konfiguracji.'
      ],
      cliTitles: [
        'Audyt radarów DFS, NOP i burz RRM DCA/TPC na Catalyst 9800 (symulowane)',
        'Stabilizacja RRM DCA przez nocny Anchor Time i wąski kanał (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ap auto-rf dot11 5ghz` ujawnia `14` trafień radarowych na kanałach `120/124/128` na południowych AP skierowanych na pobliską stację pogodową, a logi DCA pokazują `42` dzienne zmiany kanałów na piętrach 2–4. Wykluczenie tych kanałów pogodowych i kotwica DCA o `02:00` usuwają dzienne skoki.',
      comparisonTable: {
        title: 'Macierz diagnostyczna: radar DFS vs burza RRM',
        headers: ['Wzorzec', 'Zakres AP', 'Sygnatura czasowa', 'Działanie'],
        rows: [
          ['Prawdziwy radar pogodowy/lotniczy', 'Wszystkie AP od strony okna/kierunku na tym samym kanale', 'Okresowa (co 30–40 min po wygaśnięciu NOP)', 'Wyklucz trafiane kanały DFS z RF Profile lokalizacji'],
          ['Fałszywy impuls radaru', 'Tylko pojedynczy izolowany AP', 'Losowa, utrzymuje się po przeniesieniu AP do labu', 'Wymień/RMA AP lub namierz lokalny emiter impulsów spoza Wi-Fi'],
          ['Burza oscylacji RRM DCA', 'Wiele pięter skacze po kanałach bez radarów', 'Zbieżna z interwałem DCA / szczytami spotkań', 'Ustaw nocny Anchor Time + złagodź czułość/interwał'],
          ['Flapping mocy TPC', 'Naprzemienne min/max mocy na sąsiednich AP', 'Śledzi szybkie zmiany RSSI sąsiadów', 'Ustaw rozsądne limity dolny/górny TPC dla lokalizacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'AP południowego skrzydła rozłączają wszystkich klientów jednocześnie co ~35 minut przez cały dzień pracy',
          causes: [
            'Zewnętrzny radar trafia kanał 120 -> AP opuszcza go -> mija 30-min NOP -> RRM zwraca AP prosto na kanał 120 -> natychmiastowe drugie trafienie!'
          ],
          resolution: [
            'Sprawdź liczniki i znaczniki czasu radarów w logach `auto-rf`.',
            'Usuń stale trafiane kanały radarowe z listy kanałów RF Profile wyłącznie dla tego budynku.'
          ]
        },
        {
          symptom: 'AP losowo skaczą z kanału 36 na 149 i 44 po południu bez żadnego zdarzenia radarowego w logach',
          causes: [
            'Interwał RRM DCA ustawiony zbyt nisko (np. 10 min) z wysoką czułością i bez Anchor Time; chwilowe zakłócenia wyzwalają ciągłe przeliczanie.'
          ],
          resolution: [
            'Przejrzyj historię zmian `show wireless stats rrm`, dostrój `interval`, `sensitivity` DCA i skonfiguruj nocny `anchor-time`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym są timery DFS CAC i NOP oraz dlaczego powodują powtarzające się 30-minutowe przerwy na dotkniętych AP?',
          a: 'B1-B2: AP muszą nasłuchiwać przed użyciem kanałów radarowych i unikać ich przez 30 minut po wykryciu radaru. Szczegół Senior: CAC (Channel Availability Check) to 60 s (lub do 10 min dla pasm radarów pogodowych ETSI jak 5600–5650 MHz) cichego nasłuchu przed Tx. Po wykryciu radaru NOP (Non-Occupancy Period) zakazuje powrotu przez 30 minut — gdy RRM wraca na ten kanał zaraz po NOP w pobliżu prawdziwego radaru, przerwy powtarzają się cyklicznie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak odróżnić prawdziwy radar zewnętrzny od wadliwego AP rzucającego fałszywe alarmy DFS?',
          a: 'B1-B2: Prawdziwy radar uderza w wiele AP od tej samej strony na tym samym kanale; wadliwy AP zgłasza alarm sam. Szczegół Senior: Prawdziwe omiatanie radaru Dopplera/lotniska tworzy zgrupowane zdarzenia `auto-rf` na brzegowych/okiennych AP w regularnych odstępach, często potwierdzane przez impulsy CleanAir. Izolowane trafienia jednego AP bez korelacji z sąsiadami wskazują na lokalną nieekranowaną elektronikę lub uszkodzony front-end radiowy AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego doświadczeni architekci Wi-Fi ustawiają `anchor-time` i umiarkowaną czułość RRM DCA w biurach enterprise?',
          a: 'B1-B2: Aby AP nie zmieniały kanałów w szczycie pracy i nie zrywały rozmów. Szczegół Senior: Kotwiczenie pełnego przeliczania DCA w godzinach nocnych (np. 02:00) powstrzymuje chwilowe dzienne zakłócenia lub hotspoty gości przed uruchamianiem kaskad CSA zrywających starszych klientów lub połączenia Teams/VoIP.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy dopuszczalne jest uruchomienie RRM w trybie „Frozen” (lub ręcznego statycznego planu kanałów) zamiast dynamicznego DCA?',
          a: 'B1-B2: W wyspecjalizowanych środowiskach, jak zatłoczone stadiony czy krytyczne magazyny, gdzie przewidywalność wygrywa z automatyzacją. Szczegół Senior: Gęste areny, sale operacyjne i deterministyczne alejki AGV często zamrażają RRM (lub używają ściśle ograniczonych planów statycznych) po dostrojeniu RF, aby kanały nigdy nie zaskakiwały krytycznych urządzeń — przy ciągłym monitorowaniu widma pod kątem nowych trwałych zakłóceń.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza symulowanej 30-min pętli radarowej i plan stabilizacji RRM',
        objectives: [
          'Zmapuj znaczniki czasu radarów `auto-rf` do cykli wygasania NOP',
          'Bezpiecznie dostrój DCA Anchor Time i czułość',
          'Odróżnij legalne unikanie kanałów od nielegalnych manipulacji kodem kraju'
        ],
        steps: [
          'Sprawdź symulowane trafienia o `09:00`, `09:32`, `10:04` na `AP-SOUTH-01..06` i wykaż, dlaczego NOP=30m tłumaczy kadencję.',
          'Przygotuj zmianę RF Profile dla jednego budynku usuwającą tylko kanały `120/124/128` bez zbędnego ograniczania pozostałych pięter.',
          'Zdefiniuj granice min/max TPC i wyjaśnij, dlaczego szerokie `1 dBm–23 dBm` pogarsza oddychanie komórek.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. wifi-ts-flex-wan-anchor-mobility
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-flex-wan-anchor-mobility',
    {
      title: 'Ізоляція WAN у FlexConnect, збої Guest Anchor EoUDP та асиметричні зворотні шляхи',
      designBrief:
        'Діагностувати розподілені філіальні та гостьові архітектури: прогалини відмовостійкості standalone/connected у FlexConnect, відсутність паритету локального RADIUS/ACL, падіння тунелів мобільності Catalyst 9800 Foreign-до-Anchor (`UDP 16666`) та асиметричні зворотні шляхи гостей.',
      overview:
        'Філіальні AP **FlexConnect** переживають обриви WAN лише за умови попереднього налаштування паритету **Local Auth / Local Switching / Backup RADIUS / Flex ACL** — інакше стрибок WAN одночасно викидає кожного користувача філії. Тим часом архітектури **Guest Anchor** у DMZ тунелюють гостьовий трафік між Foreign WLC і DMZ Anchor WLC по **Mobility UDP 16666** (шифрований/нешифрований control + дані CAPWAP/EoIP/EoUDP залежно від версії IOS-XE); одна помилка в назві Mobility Group, заблокований UDP 16666/5247 або асиметричний маршрут DMZ-файрвола ламають гостьовий Wi-Fi без жодних симптомів у RF.',
      keyConcepts: [
        {
          term: 'Реальність FlexConnect Connected проти Standalone',
          detail: 'Коли WAN втрачає керування CAPWAP, FlexConnect AP переходять у **Standalone Mode**: **Local Switching** зберігає поточний трафік даних живим, тоді як **Central Switching** падає миттєво! Нові клієнти 802.1X зазнають збою, якщо у Flex Profile не розгорнуто **Local Auth** (або кешовані ключі / локальний EAP / доступний локальний RADIUS).'
        },
        {
          term: 'Тунель мобільності Catalyst 9800 (Foreign <-> Anchor)',
          detail: 'Foreign та Anchor контролери Catalyst 9800 спілкуються через **Mobility Control/Data на UDP 16666** (із можливістю DTLS-шифрування `wireless mobility ...` у сучасному IOS-XE). Зверніть увагу: старий AireOS використовував IP proto 97 (EoIP) / UDP 16666 залежно від New Mobility проти Classic — ніколи не плутайте правила файрвола proto 97 для AireOS із правилами UDP 16666 для Catalyst 9800!'
        },
        {
          term: 'Симетрична мобільність і дисципліна DMZ NAT',
          detail: 'Обидва контролери повинні мати точно однакову **Mobility Group Name** (чутлива до регістру!), досяжні WMI IP, однакові налаштування DTLS/хешу за шифрування та симетричні шляхи через файрвол, що пропускають двонапрямлений UDP 16666 без підміни source-IP за PAT.'
        }
      ],
      architectureDetails: [
        'Пастка паритету **VLAN-до-ACL** у FlexConnect: у режимі Standalone завантажені dACL із центрального ISE не можуть оновлюватися; тримайте статичні філіальні Flex ACL синхронізованими між центральним і філіальним дизайном, щоб політика безпеки виживала під час ізоляції WAN.',
        'У дизайні Foreign-Anchor DMZ розміщуйте **лише** гостьовий DHCP-сервер/шлюз за замовчуванням на боці Anchor (ніколи локально на Foreign!), щоб пакети клієнта детерміновано йшли в DMZ і виходили через гостьовий NAT — запобігаючи асиметричній зворотній маршрутизації.',
        'Передумова та попередження про ризики: редагування назв Mobility Group або перемикання `wireless mobility dtl-enable` / шифрування на робочих парах Foreign-Anchor негайно розриває активні гостьові тунелі мобільності! Плануйте роботи у гостьове вікно змін із наперед перевіреними правилами файрвола.',
        'Детермінований відкат: збережіть `show run | sec mobility` і `show wireless mobility summary` на обох WLC перед змінами; переконайтеся, що `Control and Data Path Down` переходить у `Up`, і перевірте DHCP + captive portal реальним гостьовим тестовим пристроєм.'
      ],
      cliTitles: [
        'Діагностика тунелю мобільності Foreign-до-Anchor на Catalyst 9800 (симульовано)',
        'Перевірка готовності FlexConnect Standalone та Local Switching (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless mobility summary` фіксує `Control Path: Up, Data Path: Down` до DMZ Anchor `203.0.113.20`, ізолюючи правило файрвола, що блокує інкапсуляцію даних **UDP 16666** (або асиметричний зворотний маршрут через другий DMZ-файрвол). Аудит FlexConnect виявляє `Central Auth` на філіальному WLAN без резервного локального RADIUS.',
      comparisonTable: {
        title: 'Матриця збоїв FlexConnect і Guest Anchor',
        headers: ['Спостережуваний стан', 'Control Plane', 'Data Plane', 'Першопричина'],
        rows: [
          ['Mobility Peer: `Control Down / Data Down`', 'Down', 'Down', 'Файрвол блокує UDP 16666, невірний IP/маршрут або одруківка Mobility Group'],
          ['Mobility Peer: `Control Up / Data Down`', 'Up', 'Down', 'Чорна діра MTU, односторонній дроп даних UDP 16666 або помилка EoUDP NAT'],
          ['Гість отримує IP, портал відкривається, інтернету нуль', 'Up', 'Асиметричний', 'Гостьовий шлюз/DHCP розташовано на Foreign замість DMZ Anchor'],
          ['Філія втрачає ВСІХ клієнтів під час 2-хв флапу WAN', 'CAPWAP втрачено', 'Down', 'WLAN налаштовано на `Central Switching` замість `Flex Local Switching`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після міграції Guest Anchor зі старого AireOS 8540 на Catalyst 9800 видно `Control Path Up`, але жоден гостьовий клієнт не отримує DHCP offer',
          causes: [
            'Файрвол досі пропускає старий IP-протокол AireOS `97` (EoIP), але блокує пакети даних Catalyst 9800 `UDP 16666` або виконує NAT source IP.',
            'Невірна прив’язка Policy Profile залишає гостьовий WLAN локально закріпленим замість спрямування на IP Anchor.'
          ],
          resolution: [
            'Оновіть правила DMZ-файрвола для двонапрямленого **UDP 16666** точно між WMI IP Foreign і Anchor.',
            'Перевірте, що Policy Profile прив’язано до групи/вузла Guest Anchor, і перевірте лічильники пакетів на інтерфейсі гостьового VLAN на Anchor.'
          ]
        },
        {
          symptom: 'Під час симульованого обриву WAN у філії наявні ноутбуки на FlexConnect працюють 2 хвилини й зникають; нові зміни не можуть перепідключитися',
          causes: [
            'Policy Profile використовує `Central Switching` або `Central Auth` без резервного RADIUS/локального EAP-сервера.'
          ],
          resolution: [
            'Перемкніть філіальний Policy Profile на `Local Switching`, перевірте наявність клієнтських VLAN на транку філіального світча й налаштуйте резервну локальну/регіональну живучість RADIUS за дизайном майданчика.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому старе правило файрвола для AireOS із дозволом IP Protocol 97 ламає тунель DMZ Guest Anchor на Catalyst 9800?',
          a: 'B1-B2: Catalyst 9800 використовує порт UDP 16666 замість старого протоколу 97. Деталі Senior: Класичний AireOS використовував IP Protocol 97 (EoIP) для даних і UDP 16666 для керування; Catalyst 9800 IOS-XE використовує **UDP 16666** для обох площин — Mobility Control і Data (EoUDP/CAPWAP mobility, опційно з DTLS). Старі файрволи, що пропускають лише proto 97, залишають канал даних мертвим при зелених пінгах.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається з клієнтом FlexConnect AP під час обриву WAN у режимі `Local Switching / Central Auth` проти `Local Switching / Local Auth`?',
          a: 'B1-B2: Уже підключені користувачі виживають із Local Switching, а новим для входу потрібен Local Auth. Деталі Senior: За `Central Auth` наявні клієнти продовжують передавати кадри в локальний VLAN до закінчення терміну ключа/сесії, але роумінг або нові автентифікації 802.1X не працюють до повернення CAPWAP. За `Local Auth` (і доступного локального/резервного RADIUS) і наявні, і нові клієнти переживають ізоляцію WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'У дизайні Foreign-Anchor Guest чому DHCP Relay і гостьовий шлюз за замовчуванням мають термінуватися на боці Anchor?',
          a: 'B1-B2: Щоб гостьовий трафік завжди виходив через DMZ, а не потрапляв у корпоративну LAN чи губився. Деталі Senior: Гостьовий трафік тунелюється на Level 2 від Foreign до Anchor. Термінація L3/DHCP на Anchor гарантує детерміновану симетричну маршрутизацію прямо через NAT DMZ-файрвола — запобігаючи асиметричним дропам і зберігаючи сувору сегментацію корпоративної мережі й DMZ.',
          difficulty: 'Senior'
        },
        {
          q: 'Що конкретно доводить статус `Control Path Up / Data Path Down` у `show wireless mobility summary`?',
          a: 'B1-B2: Два контролери можуть обмінюватися сигналами керування, але тунель даних між ними не працює. Деталі Senior: Це доводить IP-досяжність вузла, збіг назви Mobility Group і успішність спарювання керування DTLS — миттєво звужуючи пошук до фільтрації інкапсуляції даних (MTU/фрагментація, асиметричний файрвол або заблокований UDP-шлях даних), а не одруківок у конфігурації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит живучості FlexConnect і файрвола Anchor для Catalyst 9800',
        objectives: [
          'Точно перевірити правила файрвола Foreign-Anchor',
          'Протестувати поведінку FlexConnect при ізоляції WAN для кожного режиму WLAN',
          'Виявляти асиметричні зворотні шляхи гостей'
        ],
        steps: [
          'Порівняйте таблицю правил файрвола для AireOS Classic Mobility проти Catalyst 9800 Mobility (виділивши UDP `16666` проти IP proto `97`).',
          'Розробіть матрицю тестування відмовостійкості філії FlexConnect для активного клієнта, клієнта в роумінгу та нового клієнта DHCP під час обриву WAN.',
          'Простежте гостьовий DHCP DISCOVER: Foreign AP -> CAPWAP -> Foreign WLC -> UDP 16666 -> Anchor WLC -> DMZ VLAN.'
        ]
      }
    },
    {
      title: 'Izolacja WAN we FlexConnect, awaria Guest Anchor EoUDP i asymetryczne ścieżki powrotne',
      designBrief:
        'Diagnozuj rozproszone architektury oddziałów i gości: luki przełączania standalone/connected we FlexConnect, brak parytetu lokalnego RADIUS/ACL, awarie tuneli mobilności Catalyst 9800 Foreign-do-Anchor (`UDP 16666`) oraz asymetryczne trasy powrotne gości.',
      overview:
        'Oddziałowe AP **FlexConnect** przetrwają awarie WAN wyłącznie wtedy, gdy wcześniej skonfigurowano parytet **Local Auth / Local Switching / Backup RADIUS / Flex ACL** — inaczej wahnięcie WAN jednocześnie rozłącza cały oddział. Z kolei architektury **Guest Anchor** w DMZ tunelują ruch gości między Foreign WLC a DMZ Anchor WLC po **Mobility UDP 16666** (szyfrowany/nieszyfrowany control + dane CAPWAP/EoIP/EoUDP zależnie od wersji IOS-XE); jedna literówka w nazwie Mobility Group, zablokowany UDP 16666/5247 lub asymetryczna trasa firewalla DMZ psują Wi-Fi dla gości bez żadnych objawów RF.',
      keyConcepts: [
        {
          term: 'Rzeczywistość FlexConnect Connected vs Standalone',
          detail: 'Gdy WAN straci kontrolę CAPWAP, AP FlexConnect przechodzą w **Standalone Mode**: **Local Switching** utrzymuje aktywny ruch danych, podczas gdy **Central Switching** natychmiast pada! Nowi klienci 802.1X zawodzą, jeśli we Flex Profile nie wdrożono **Local Auth** (lub kluczy w cache / lokalnego EAP / osiągalnego lokalnego RADIUS).'
        },
        {
          term: 'Tunel mobilności Catalyst 9800 (Foreign <-> Anchor)',
          detail: 'Kontrolery Foreign i Anchor Catalyst 9800 komunikują się przez **Mobility Control/Data na UDP 16666** (z opcją szyfrowania DTLS `wireless mobility ...` w nowoczesnym IOS-XE). Uwaga: starszy AireOS używał IP proto 97 (EoIP) / UDP 16666 zależnie od New Mobility vs Classic — nigdy nie myl reguł firewalla proto 97 z AireOS z regułami UDP 16666 dla Catalyst 9800!'
        },
        {
          term: 'Symetryczna mobilność i dyscyplina DMZ NAT',
          detail: 'Oba kontrolery muszą mieć dokładnie identyczną nazwę **Mobility Group Name** (rozróżniana wielkość liter!), osiągalne IP WMI, zgodne ustawienia DTLS/hash przy szyfrowaniu oraz symetryczne ścieżki przez firewall przepuszczające dwukierunkowy UDP 16666 bez psucia tożsamości source-IP za PAT.'
        }
      ],
      architectureDetails: [
        'Pułapka parytetu **VLAN-do-ACL** we FlexConnect: w trybie Standalone pobrane dACL z centralnego ISE nie mogą się odświeżać; utrzymuj statyczne oddziałowe Flex ACL zsynchronizowane między projektem centralnym i oddziałowym, aby polityka bezpieczeństwa przetrwała izolację WAN.',
        'W projekcie Foreign-Anchor DMZ umieszczaj **wyłącznie** serwer DHCP i bramę domyślną gości po stronie Anchor (nigdy lokalnie na Foreign!), aby pakiety klienta deterministycznie kierowały się do DMZ i wychodziły przez gościnny NAT — zapobiegając asymetrycznemu routingowi powrotnemu.',
        'Warunek wstępny i ostrzeżenie o ryzyku: zmiana nazw Mobility Group lub przełączanie `wireless mobility dtl-enable` / szyfrowania na produkcyjnych parach Foreign-Anchor natychmiast zrywa aktywne tunele mobilności gości! Planuj w oknie serwisowym gości z wcześniej zweryfikowanymi regułami firewalla.',
        'Deterministyczne wycofanie: zapisz `show run | sec mobility` i `show wireless mobility summary` na obu WLC przed zmianami; potwierdź przejście `Control and Data Path Down` na `Up` i przetestuj DHCP + captive portal z realnego urządzenia testowego gościa.'
      ],
      cliTitles: [
        'Diagnostyka tunelu mobilności Foreign-do-Anchor na Catalyst 9800 (symulowane)',
        'Sprawdzenie gotowości FlexConnect Standalone i Local Switching (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show wireless mobility summary` sygnalizuje `Control Path: Up, Data Path: Down` do DMZ Anchor `203.0.113.20`, wskazując regułę firewalla blokującą enkapsulację danych **UDP 16666** (lub asymetryczny powrót przez drugi firewall DMZ). Audyt FlexConnect ujawnia `Central Auth` włączone na oddziałowym WLAN bez zapasowego lokalnego RADIUS.',
      comparisonTable: {
        title: 'Macierz awarii FlexConnect i Guest Anchor',
        headers: ['Obserwowany stan', 'Control Plane', 'Data Plane', 'Przyczyna źródłowa'],
        rows: [
          ['Mobility Peer: `Control Down / Data Down`', 'Down', 'Down', 'Firewall blokuje UDP 16666, zły IP/routing lub literówka Mobility Group'],
          ['Mobility Peer: `Control Up / Data Down`', 'Up', 'Down', 'Czarna dziura MTU, jednostronny drop danych UDP 16666 lub błąd EoUDP NAT'],
          ['Gość dostaje IP, portal działa, brak internetu', 'Up', 'Asymetryczny', 'Brama/DHCP gości stoi na Foreign zamiast na DMZ Anchor'],
          ['Oddział traci WSZYSTKICH klientów przy 2-min utracie WAN', 'CAPWAP utracony', 'Down', 'WLAN ustawiony na `Central Switching` zamiast `Flex Local Switching`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po migracji Guest Anchor ze starszego AireOS 8540 na Catalyst 9800 widać `Control Path Up`, ale żaden gość nie dostaje DHCP offer',
          causes: [
            'Firewall wciąż przepuszcza stary protokół IP AireOS `97` (EoIP), ale blokuje pakiety danych Catalyst 9800 `UDP 16666` lub wykonuje NAT adresu źródłowego.',
            'Złe powiązanie Policy Profile zostawia gościnny WLAN zakotwiczony lokalnie zamiast kierować do IP Anchor.'
          ],
          resolution: [
            'Zaktualizuj reguły firewalla DMZ dla dwukierunkowego **UDP 16666** dokładnie między WMI IP Foreign i Anchor.',
            'Zweryfikuj, że Policy Profile wiąże grupę/peer Guest Anchor i sprawdź trafienia pakietów na interfejsie gościnnego VLAN na Anchor.'
          ]
        },
        {
          symptom: 'Podczas symulowanego odcięcia WAN w oddziale obecne laptopy na FlexConnect działają 2 minuty i znikają; nowe zmiany nie mogą się połączyć',
          causes: [
            'Policy Profile używa `Central Switching` lub `Central Auth` bez zapasowego RADIUS/lokalnego serwera EAP.'
          ],
          resolution: [
            'Przełącz oddziałowy Policy Profile na `Local Switching`, sprawdź trunk portu switcha dla VLAN klientów i skonfiguruj zapasowy lokalny/regionalny RADIUS zgodnie z projektem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego stara reguła firewalla AireOS przepuszczająca IP Protocol 97 psuje tunel DMZ Guest Anchor na Catalyst 9800?',
          a: 'B1-B2: Catalyst 9800 używa portu UDP 16666 zamiast starego protokołu 97. Szczegół Senior: Klasyczny AireOS używał IP Protocol 97 (EoIP) dla danych i UDP 16666 dla kontroli; Catalyst 9800 IOS-XE używa **UDP 16666** dla obu płaszczyzn — Mobility Control i Data (EoUDP/CAPWAP mobility, opcjonalnie szyfrowane DTLS). Stare firewalle przepuszczające tylko proto 97 zostawiają dane martwe przy zielonych pingach.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się dzieje z klientem FlexConnect AP podczas awarii WAN w trybie `Local Switching / Central Auth` vs `Local Switching / Local Auth`?',
          a: 'B1-B2: Już połączeni użytkownicy przetrwają przy Local Switching, a nowi potrzebują Local Auth do zalogowania. Szczegół Senior: Przy `Central Auth` istniejący klienci przekazują ramki lokalnego VLAN do wygaśnięcia klucza/sesji, ale roaming lub nowe 802.1X zawodzą do powrotu CAPWAP. Przy `Local Auth` (i osiągalnym oddziałowym/zapasowym RADIUS) zarówno obecni, jak i nowi klienci przetrwają izolację WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'W projekcie Foreign-Anchor Guest dlaczego DHCP Relay i brama domyślna gości muszą kończyć się po stronie Anchor?',
          a: 'B1-B2: Aby ruch gości zawsze wychodził przez DMZ zamiast wchodzić do sieci firmowej lub ginąć. Szczegół Senior: Ruch gości jest tunelowany w L2 z Foreign do Anchor. Terminacja L3/DHCP na Anchor gwarantuje deterministyczny symetryczny routing wprost przez NAT firewalla DMZ — eliminując dropy asymetryczne i utrzymując ścisłą segmentację corp/DMZ.',
          difficulty: 'Senior'
        },
        {
          q: 'Co konkretnie udowadnia stan `Control Path Up / Data Path Down` w `show wireless mobility summary`?',
          a: 'B1-B2: Dwa kontrolery wymieniają sygnały kontrolne, ale tunel danych między nimi jest uszkodzony. Szczegół Senior: Dowodzi to osiągalności IP peera, zgodności nazwy Mobility Group oraz poprawnego sparowania kontroli DTLS — natychmiast zawężając usterkę do filtrowania enkapsulacji danych (MTU/fragmentacja, asymetryczny firewall lub zablokowana ścieżka UDP danych) zamiast literówek konfiguracyjnych.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt przetrwania FlexConnect i firewalla Anchor na Catalyst 9800',
        objectives: [
          'Poprawnie zweryfikuj reguły firewalla Foreign-Anchor',
          'Przetestuj zachowanie FlexConnect przy izolacji WAN dla każdego trybu WLAN',
          'Wykrywaj asymetryczne trasy powrotne gości'
        ],
        steps: [
          'Porównaj tabelę reguł firewalla dla AireOS Classic Mobility vs Catalyst 9800 Mobility (podkreślając UDP `16666` vs IP proto `97`).',
          'Zaprojektuj macierz testu failover oddziału FlexConnect: aktywny klient, klient w roamingu i nowy klient DHCP podczas odcięcia WAN.',
          'Prześledź gościnny DHCP DISCOVER: Foreign AP -> CAPWAP -> Foreign WLC -> UDP 16666 -> Anchor WLC -> DMZ VLAN.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. wifi-ts-ha-switchover-6e-compat
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-ha-switchover-6e-compat',
    {
      title: 'Втрати при перемиканні HA SSO та несумісність клієнтів Wi-Fi 6E (6 GHz) із WPA3 / PMF / драйверами',
      designBrief:
        'Діагностувати неочікувані скидання AP/клієнтів під час тестів HA Stateful Switchover (SSO) на Catalyst 9800 та вирішувати збої впровадження Wi-Fi 6E (6 GHz), спричинені обов’язковими WPA3-SAE/PMF, застарілими драйверами клієнтів, правилами сканування PSC і прогалинами виявлення RNR.',
      overview:
        'Пари високої доступності **HA SSO** на Catalyst 9800 зберігають приєднання AP і клієнтів у стані `RUN` при відмові шасі *лише* тоді, коли **Redundancy Port (RP)**, **Redundancy Management Interface (RMI)**, дубльовані аплінки та стан синхронізації active-standby залишаються здоровими — інакше перемикання скидає AP або породжує split-brain! Окремо, **Wi-Fi 6E (6 GHz)** примусово вимагає **WPA3 / Enhanced Open + Protected Management Frames (PMF Required)** за стандартом: старі супліканти WPA2/TKIP, старі драйвери Windows/Intel AX210 або хибно налаштовані **Reduced Neighbor Report (RNR) / Preferred Scanning Channels (PSC)** роблять 6 GHz SSID невидимим чи викликають нескінченні цикли підключення.',
      keyConcepts: [
        {
          term: 'Передумови синхронізації HA SSO (RP, RMI, перевірка шлюзу)',
          detail: 'Справжній безшовний SSO вимагає стану резервування `Standby Hot`, прямого малолатентного лінку RP (<1–2 ms / виділений L2), досяжного монітора шлюзу за замовчуванням на RMI обох вузлів (Active і Standby) та ідентичних версій IOS-XE і рівнів ліцензій. Збій перевірки шлюзу загрожує split-brain із двома активними вузлами.'
        },
        {
          term: 'Обов’язковий базовий рівень безпеки 6 GHz',
          detail: 'IEEE 802.11ax/Wi-Fi 6E **забороняє** відкриті незашифровані, WEP, TKIP і WPA2-PSK/WPA2-Enterprise без WPA3/PMF у 6 GHz. Кожен 6 GHz SSID потребує **WPA3-SAE (або WPA3-Enterprise 192-bit/PMF Required) чи OWE (Enhanced Open)** — змішаний режим переходу WPA2+WPA3 повинен оголошувати коректні можливості RNR/RSN залежно від ОС клієнта!'
        },
        {
          term: 'Обмеження виявлення RNR, PSC і драйверів клієнтів',
          detail: 'Сканування всіх 59+ каналів 6 GHz спалює багато ефіру та батареї; клієнти Wi-Fi 6E покладаються на **Reduced Neighbor Report (RNR)** усередині біконів 2.4/5 GHz і **Preferred Scanning Channels (PSC)** (кожен 4-й 20 MHz канал: 5, 21, 37, 53, ...). Старі драйвери не парсять RNR або взагалі ховають 6 GHz у непідтримуваних регуляторних країнах.'
        }
      ],
      architectureDetails: [
        'Реальність впливу HA switchover: навіть під час здорового перемикання `Standby Hot` SSO **незавершені автентифікації** (посередині 802.1X/DHCP/WebAuth) мусять повторитися, а AP ненадовго ставлять на паузу синхронізацію control plane; **уже активні `RUN`-клієнти та AP виживають** без перезавантаження *за припущення*, що фізична збіжність L2/Port-Channel аплінка відбувається швидше за таймери CAPWAP.',
        'Відокремте **стратегію 6 GHz SSID** на час переходу, якщо старі кінцеві точки зависають на WPA2/WPA3 Transition Mode: перевірте матрицю цільових ОС (Windows 10 проти 11 22H2+, версії драйверів Intel AX210/AX211, версії macOS/iOS), перш ніж переводити корпоративні SSID у WPA3+PMF Required.',
        'Передумова та попередження про ризики: ніколи не тестуйте HA SSO (`redundancy force-switchover`) у робочі години без підтвердження, що `show redundancy` показує **`STANDBY HOT`**, пінги шлюзу RMI зелені, а заявка на зміну погоджена! Примусове перемикання, коли Standby у стані `INIT` чи `Bulk Sync`, спричиняє повне падіння Wi-Fi на майданчику.',
        'Детермінований відкат: після тесту HA переконайтеся, що standby чисто завантажився назад у `STANDBY HOT` перед закриттям. Для скарг на 6 GHz/WPA3 підтримуйте тимчасовий сумісний із WPA2 резервний SSID 2.4/5 GHz (`CORP-LEGACY`) на час оновлення драйверів клієнтів замість зниження безпеки 6 GHz (що стандарт забороняє).'
      ],
      cliTitles: [
        'Передпольотний і післяперемикальний аудит HA SSO на Catalyst 9800 (симульовано)',
        'Аудит діапазону Wi-Fi 6E (6 GHz), WPA3/PMF і PSC/RNR (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): передпольотний `show chassis rmi` показує шлюз Standby RMI як `Unreachable` (неправильний VLAN на вторинному світчі) — виявляючи прихований ризик split-brain *до* перемикання! Окремо `show wlan id 15` виявляє `PMF Optional` / `WPA2-only`, що блокує оголошення 6 GHz, поки радіомодулі 6 GHz стоять `UP` із нулем клієнтів.',
      comparisonTable: {
        title: 'Матриця діагностики HA SSO і Wi-Fi 6E',
        headers: ['Симптом', 'Домен', 'Першопричина', 'Вирішальна перевірка'],
        rows: [
          ['Усі AP відвалюються під час тесту failover', 'HA SSO', 'Standby не в `STANDBY HOT` або невідповідність RP/uplink-портів', '`show redundancy` + `show chassis rmi`'],
          ['Сповіщення dual-active / split-brain після флапу', 'HA SSO', 'Втрачено лінк RP, коли обидва RMI ізольовані від шлюзу', 'Перевірка виділеного волокна RP + L3-досяжності шлюзу'],
          ['Нуль клієнтів приєднується до 6 GHz радіо', 'Wi-Fi 6E', 'WLAN без WPA3+PMF Required або ОС/драйвер не підтримує 6E', '`show wlan id <x>` + клієнтський `netsh wlan show drivers`'],
          ['Клієнти бачать 6 GHz повільно або падають при переході', 'Wi-Fi 6E', 'Відсутнє узгодження RNR/PSC або баг переходу WPA2/WPA3', 'Перевірте трансляцію RNR на сусідньому 5 GHz AP + оновіть драйвер NIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після розгортання Catalyst 9136/CW9166 Wi-Fi 6E ноутбуки Windows 10 із картами Intel AX210 ніколи не підключаються до 6 GHz, тоді як нові iPhone заходять миттєво',
          causes: [
            'Старі збірки Windows 10 або застарілі драйвери Intel (<22.45/22.100+) не мають повної регуляторної підтримки 6 GHz чи коректної обробки WPA3 Transition.',
            'Регуляторний домен країни вимкнено для даного SKU клієнта.'
          ],
          resolution: [
            'Перевірте збірку ОС і версію Wi-Fi драйвера (`netsh wlan show drivers`); протестуйте Windows 11 + оновлений драйвер NIC на тій самій AP, перш ніж змінювати конфіг WLC.'
          ]
        },
        {
          symptom: 'Запланований failover HA SSO на Catalyst 9800 триває >4 хвилин і перезавантажує половину парку AP замість збереження клієнтів RUN',
          causes: [
            'Тайм-аут CAPWAP keepalive/монітора шлюзу стався під час збіжності Port-Channel/STP світча на аплінку standby-шасі.',
            'Незавершена синхронізація прошивки/конфігурації вивела Standby зі стану `STANDBY HOT`.'
          ],
          resolution: [
            'Перевірте `show redundancy switchover history` і таймінги link-up/STP PortFast портів на аплінках WLC; перевіряйте `STANDBY HOT` перед кожним тестом.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Під час здорового перемикання HA SSO на Catalyst 9800 які безпроводові сесії виживають, а які мають перезапуститися?',
          a: 'B1-B2: Уже приєднані AP і повністю підключені користувачі залишаються онлайн; незавершені входи мають спробувати знову. Деталі Senior: AP залишаються приєднаними, а клієнти у стані **`RUN`** виживають безшовно при перемиканні `STANDBY HOT` SSO. Клієнти посередині `802.1X`, `WebAuth` або `DHCP` (`IP Learn` / `Authenticating`) не повністю синхронізовані й повинні перезапустити рукостискання.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому стандарти Wi-Fi 6E (6 GHz) забороняють WPA2-PSK і вимагають WPA3/OWE плюс PMF Required?',
          a: 'B1-B2: Стандарт Wi-Fi 6E зобов’язує використовувати сучасніше шифрування, щоб застарілі небезпечні протоколи не потрапили в чистий діапазон 6 GHz. Деталі Senior: Відмова від WEP/TKIP/WPA2-only робить обов’язковими Protected Management Frames (802.11w), захищаючи кадри deauth/disassoc від примітивного спуфінгу та закріплюючи базову безпеку SAE/192-bit/OWE на всіх BSS 6 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Як клієнти Wi-Fi 6E знаходять AP у 6 GHz, не розряджаючи батарею скануванням усіх 59+ каналів?',
          a: 'B1-B2: Бікони 2.4/5 GHz підказують клієнту, які канали 6 GHz є поруч, а клієнти фокусуються на спеціальних пріоритетних каналах. Деталі Senior: Елементи **Reduced Neighbor Report (RNR)** усередині біконів 2.4/5 GHz оголошують дані BSSID/каналу/класу роботи співрозміщеного 6 GHz (**out-of-band discovery**). Для in-band сканування клієнти зондують **Preferred Scanning Channels (PSC)** кожні 80 MHz (кожен 4-й канал 20 MHz: 5, 21, 37, 53 тощо).',
          difficulty: 'Principal'
        },
        {
          q: 'Яке призначення інтерфейсу RMI (Redundancy Management Interface) у парі Catalyst 9800 HA?',
          a: 'B1-B2: Він дає кожному контролеру власну IP для перевірки стану й не дозволяє обом коробкам одночасно вважати себе Active. Деталі Senior: Якщо прямий Redundancy Port (RP) падає, обидва контролери використовують RMI + пінги досяжності шлюзу за замовчуванням для виявлення dual-active / split-brain, гарантуючи, що вузол без мережевої досяжності коректно поступиться, а також надаючи прямий доступ SSH/SNMP до консолі Standby.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Передпольотний чеклист HA SSO та аудит готовності 6 GHz',
        objectives: [
          'Безпечно перевіряти умови `STANDBY HOT` і RMI',
          'Перевіряти відповідність 6 GHz вимогам WPA3/PMF',
          'Відрізняти блокери ОС/драйверів 6E від багів конфігурації AP'
        ],
        steps: [
          'Складіть 6-пунктовий чеклист go/no-go перед запуском `redundancy force-switchover` на робочій парі HA.',
          'Для змішаного парку (Windows 10 AX210, iOS 17, старі сканери штрихкодів) спроєктуйте безпечний розподіл SSID за діапазонами/безпекою без послаблення 6 GHz.',
          'Назвіть перші 6 Preferred Scanning Channels (PSC) у 6 GHz UNII-5 і поясніть, чому RNR зменшує затримку сканування під час роумінгу.'
        ]
      }
    },
    {
      title: 'Dropy przy przełączeniu HA SSO i niekompatybilność klientów Wi-Fi 6E (6 GHz) z WPA3 / PMF / sterownikami',
      designBrief:
        'Diagnozuj niespodziewane rozłączenia AP/klientów podczas testów Catalyst 9800 HA Stateful Switchover (SSO) i rozwiązuj problemy wdrożeń Wi-Fi 6E (6 GHz) spowodowane obowiązkowymi WPA3-SAE/PMF, starymi sterownikami klientów, regułami skanowania PSC oraz lukami odkrywania RNR.',
      overview:
        'Pary wysokiej dostępności **HA SSO** na Catalyst 9800 zachowują dołączenie AP i klientów w stanie `RUN` podczas awarii obudowy *tylko*, gdy **Redundancy Port (RP)**, **Redundancy Management Interface (RMI)**, zdublowane uplinki i synchronizacja active-standby pozostają zdrowe — w przeciwnym razie przełączenie zrzuca AP lub wywołuje split-brain! Osobno, **Wi-Fi 6E (6 GHz)** wymusza **WPA3 / Enhanced Open + Protected Management Frames (PMF Required)** z mocy standardu: starsze suplikanty WPA2/TKIP, przestarzałe sterowniki Windows/Intel AX210 lub błędne **Reduced Neighbor Report (RNR) / Preferred Scanning Channels (PSC)** ukrywają 6 GHz SSID lub powodują niekończące się pętle łączenia.',
      keyConcepts: [
        {
          term: 'Warunki wstępne synchronizacji HA SSO (RP, RMI, test bramy)',
          detail: 'Prawdziwe bezprzerwowe SSO wymaga stanu `Standby Hot`, bezpośredniego łącza RP o niskim opóźnieniu (<1–2 ms / dedykowany L2), osiągalnego monitora bramy domyślnej na obu RMI (Active i Standby) oraz identycznych wersji IOS-XE i poziomów licencji. Awaria testu bramy grozi split-brain.'
        },
        {
          term: 'Obowiązkowy baseline bezpieczeństwa 6 GHz',
          detail: 'IEEE 802.11ax/Wi-Fi 6E **zabrania** otwartych nieszyfrowanych sieci, WEP, TKIP oraz WPA2-PSK/WPA2-Enterprise bez WPA3/PMF w 6 GHz. Każde 6 GHz SSID wymaga **WPA3-SAE (lub WPA3-Enterprise 192-bit/PMF Required) albo OWE (Enhanced Open)** — tryb przejściowy WPA2+WPA3 musi ogłaszać poprawne możliwości RNR/RSN dla poszczególnych OS!'
        },
        {
          term: 'Ograniczenia odkrywania RNR, PSC i sterowników',
          detail: 'Skanowanie wszystkich 59+ kanałów 6 GHz zużywa mnóstwo czasu antenowego i baterii; klienci Wi-Fi 6E polegają na **Reduced Neighbor Report (RNR)** w beaconach 2.4/5 GHz oraz **Preferred Scanning Channels (PSC)** (co 4. kanał 20 MHz: 5, 21, 37, 53, ...). Stare sterowniki nie parsują RNR lub całkowicie ukrywają 6 GHz w nieobsługiwanych krajach regulacyjnych.'
        }
      ],
      architectureDetails: [
        'Rzeczywisty wpływ przełączenia HA: nawet podczas zdrowego `Standby Hot` SSO **trwające uwierzytelniania** (w środku 802.1X/DHCP/WebAuth) muszą ponowić próbę, a AP na chwilę wstrzymują synchronizację control plane; **już aktywni klienci `RUN` i AP przetrwają** bez restartu *przy założeniu*, że konwergencja fizycznego L2/Port-Channel uplinku jest szybsza niż timery CAPWAP.',
        'Rozdziel **strategię 6 GHz SSID** w okresie przejściowym, jeśli starsze urządzenia zawieszają się na WPA2/WPA3 Transition Mode: sprawdź matrycę docelowych OS (Windows 10 vs 11 22H2+, wersje sterowników Intel AX210/AX211, wersje macOS/iOS) przed przełączeniem firmowych SSID na WPA3+PMF Required.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie testuj HA SSO (`redundancy force-switchover`) w godzinach pracy bez potwierdzenia, że `show redundancy` raportuje **`STANDBY HOT`**, pingi bramy RMI są zielone i masz zatwierdzone okno zmian! Wymuszenie przełączenia, gdy Standby jest w `INIT` lub `Bulk Sync`, wywołuje całkowitą awarię Wi-Fi w lokalizacji.',
        'Deterministyczne wycofanie: po teście HA potwierdź czysty powrót standby do `STANDBY HOT` przed zamknięciem. Na zgłoszenia problemów z 6 GHz/WPA3 utrzymuj tymczasowy zgodny z WPA2 zapasowy SSID 2.4/5 GHz (`CORP-LEGACY`) na czas aktualizacji sterowników zamiast obniżać bezpieczeństwo 6 GHz (czego zakazuje standard).'
      ],
      cliTitles: [
        'Audyt HA SSO przed i po przełączeniu na Catalyst 9800 (symulowane)',
        'Audyt pasma Wi-Fi 6E (6 GHz), WPA3/PMF i PSC/RNR (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): przedtestowy `show chassis rmi` pokazuje bramę Standby RMI jako `Unreachable` (błędny VLAN na zapasowym switchu) — wykrywając ukryte ryzyko split-brain *przed* przełączeniem! Osobno `show wlan id 15` wskazuje `PMF Optional` / `WPA2-only`, co blokuje rozgłaszanie 6 GHz przy radiach 6 GHz w stanie `UP` bez żadnego klienta.',
      comparisonTable: {
        title: 'Macierz diagnostyczna HA SSO i Wi-Fi 6E',
        headers: ['Objaw', 'Obszar', 'Przyczyna źródłowa', 'Rozstrzygający test'],
        rows: [
          ['Wszystkie AP spadają przy teście failover', 'HA SSO', 'Standby nie jest `STANDBY HOT` lub niezgodny RP/port uplinku', '`show redundancy` + `show chassis rmi`'],
          ['Alert dual-active / split-brain po flapie', 'HA SSO', 'Utrata łącza RP przy obu RMI odciętych od bramy', 'Dedykowane włókno RP + test osiągalności L3 bramy'],
          ['Zero klientów dołącza do radia 6 GHz', 'Wi-Fi 6E', 'WLAN bez WPA3+PMF Required lub OS/sterownik bez 6E', '`show wlan id <x>` + kliencki `netsh wlan show drivers`'],
          ['Klienci widzą 6 GHz wolno lub spadają przy przejściu', 'Wi-Fi 6E', 'Brak wyrównania RNR/PSC lub błąd trybu WPA2/WPA3 transition', 'Potwierdź RNR na sąsiednim AP 5 GHz + zaktualizuj sterownik NIC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po wdrożeniu Catalyst 9136/CW9166 Wi-Fi 6E laptopy Windows 10 z kartami Intel AX210 nigdy nie łączą się do 6 GHz, podczas gdy nowe iPhone’y dołączają natychmiast',
          causes: [
            'Starsze kompilacje Windows 10 / nieaktualne sterowniki Intel (<22.45/22.100+) nie mają pełnej obsługi regulacyjnej 6 GHz lub WPA3 Transition.',
            'Domena regulacyjna kraju wyłączona dla SKU klienta.'
          ],
          resolution: [
            'Zweryfikuj build OS i wersję sterownika Wi-Fi (`netsh wlan show drivers`); przetestuj Windows 11 + nowy sterownik NIC na tym samym AP przed zmianami na WLC.'
          ]
        },
        {
          symptom: 'Planowy failover HA SSO na Catalyst 9800 trwa >4 minuty i restartuje połowę floty AP zamiast utrzymać klientów RUN',
          causes: [
            'Timeout CAPWAP keepalive/monitora bramy nastąpił podczas konwergencji Port-Channel/STP switcha na uplinku obudowy standby.',
            'Niedokończona synchronizacja firmware/konfiguracji wyprowadziła Standby ze stanu `STANDBY HOT`.'
          ],
          resolution: [
            'Sprawdź `show redundancy switchover history` oraz czasy podnoszenia portów/STP PortFast na uplinkach WLC; weryfikuj `STANDBY HOT` przed każdym testem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Które sesje bezprzewodowe przetrwają zdrowe przełączenie HA SSO na Catalyst 9800, a które muszą wystartować ponownie?',
          a: 'B1-B2: Dołączone już AP i w pełni połączeni użytkownicy zostają online; nieukończone logowania muszą powtórzyć próbę. Szczegół Senior: AP pozostają dołączone, a klienci w stanie **`RUN`** przetrwają bezprzerwowo przy przełączeniu `STANDBY HOT` SSO. Klienci w trakcie `802.1X`, `WebAuth` lub `DHCP` (`IP Learn` / `Authenticating`) nie są w pełni zsynchronizowani i muszą zacząć handshake od nowa.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego standard Wi-Fi 6E (6 GHz) zabrania WPA2-PSK i wymaga WPA3/OWE oraz PMF Required?',
          a: 'B1-B2: Standard Wi-Fi 6E wymusza nowocześniejsze szyfrowanie, aby starsze słabsze protokoły nie trafiły do czystego pasma 6 GHz. Szczegół Senior: Usunięcie WEP/TKIP/WPA2-only wymusza Protected Management Frames (802.11w), chroniąc ramki deauth/disassoc przed prostym spoofingiem i egzekwując poziom bazowy SAE/192-bit/OWE we wszystkich BSS 6 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak klienci Wi-Fi 6E odkrywają AP w 6 GHz bez rozładowywania baterii skanowaniem 59+ kanałów?',
          a: 'B1-B2: Beacony 2.4/5 GHz informują klienta, które kanały 6 GHz są obok, a klienci skupiają się na specjalnych preferowanych kanałach. Szczegół Senior: Elementy **Reduced Neighbor Report (RNR)** w beaconach 2.4/5 GHz ogłaszają dane współlokowanego 6 GHz BSSID/kanału/klasy pracy (**out-of-band discovery**). Przy skanowaniu w paśmie klienci sprawdzają **Preferred Scanning Channels (PSC)** co 80 MHz (co 4. kanał 20 MHz: 5, 21, 37, 53 itd.).',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest cel interfejsu RMI (Redundancy Management Interface) na parze Catalyst 9800 HA?',
          a: 'B1-B2: Daje każdemu kontrolerowi własny IP kontrolny i powstrzymuje oba pudełka przed jednoczesnym przejściem w Active. Szczegół Senior: Jeśli bezpośredni Redundancy Port (RP) padnie, oba kontrolery używają RMI + pingów bramy domyślnej do detekcji dual-active / split-brain, zapewniając czyste ustąpienie węzła bez zasięgu sieci oraz dając bezpośredni dostęp SSH/SNMP do konsoli Standby.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Lista kontrolna HA SSO i audyt gotowości 6 GHz',
        objectives: [
          'Bezpiecznie weryfikuj warunki `STANDBY HOT` i RMI',
          'Potwierdź zgodność 6 GHz z WPA3/PMF',
          'Odróżniaj blokery OS/sterowników 6E od błędów konfiguracji AP'
        ],
        steps: [
          'Napisz 6-punktową listę go/no-go przed wykonaniem `redundancy force-switchover` na żywej parze HA.',
          'Dla mieszanej floty (Windows 10 AX210, iOS 17, stare skanery kodów) zaprojektuj bezpieczny podział pasm/bezpieczeństwa SSID bez osłabiania 6 GHz.',
          'Wskaż pierwsze 6 Preferred Scanning Channels (PSC) w 6 GHz UNII-5 i wyjaśnij, dlaczego RNR skraca czas skanowania w roamingu.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. wifi-ts-not-wireless-root-cause
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-ts-not-wireless-root-cause',
    {
      title: 'Коли Wi-Fi не винен: петлі комутації, STP TCN, MTU, пул NAT, файрвол, DNS і затримка застосунку',
      designBrief:
        'Сформувати звички рівня Principal щодо швидкого й об’єктивного відсікання радіусу ураження — за допомогою порівняння проводового й безпроводового базових тестів — щоб довести, коли «Wi-Fi ліг» насправді означає шторм STP TCN, петлю широкомовлення, вичерпання пулу NAT/SNAT, дроп файрвола, збій DNS або затримку бекенду застосунку.',
      overview:
        'Кінцеві користувачі називають кожне сповільнення мережі **«поганим Wi-Fi»**, бо в них немає підключеного кабелю Ethernet. Інженери Wi-Fi рівня Principal ніколи не кидаються наосліп у тюнінг RF під час аварійного дзвінка: вони виконують **2-хвилинний спліт Wired-vs-Wireless**, порівнюючи RF KPI (стан AP, Channel Util, retries, run-state клієнта) із **проводовим портом у тій самій клієнтській VLAN**. Якщо проводові користувачі бачать ідентичні затримки, тайм-аути DNS, дропи NAT чи шторм STP, Wi-Fi не винен — передавайте чисті пакетні/часові докази командам Switching, Firewall або App.',
      keyConcepts: [
        {
          term: '2-хвилинний тест Wired-vs-Wireless',
          detail: 'Підключіть один ноутбук напряму до проводового порту доступу в **тій самій підмережі/VLAN** (або протестуйте зі distribution SVI) і запустіть однакові перевірки ping шлюзу, DNS, `curl` та throughput. Ідентичний збій = небезпроводова першопричина; чистий кабель + деградація Wi-Fi = копайте далі в RF/CAPWAP/802.1X.'
        },
        {
          term: 'Класичні проводові самозванці (STP TCN, петлі, NAT, FW)',
          detail: '**Петля комутації L2** або флапуючий порт користувача з **STP TCN** скидає таблиці MAC світчів, заливаючи unicast-кадрами транки AP (що знищує напівдуплексний ефір Wi-Fi!). **Вичерпання портів NAT/PAT** випадково обриває нові вихідні HTTPS-сесії при зелених LAN-пінгах. **Затримка DNS** відчувається як «повільне завантаження сторінок при повних поділках».'
        },
        {
          term: 'Дипломатична подача доказів невинуватості Wi-Fi',
          detail: 'Ніколи не кричіть «це не моя проблема» на аварійному дзвінку. Наведіть **3 об’єктивні факти**: (1) метрики стану AP/WLC та здоров’я RF, (2) ідентичний невдалий тест із проводового порту у VLAN X, і (3) точний шар із часовою міткою, де зупиняються пакети (наприклад, DNS 5 с тайм-аут, TCP SYN без SYN-ACK, HTTP TTFB 8 с).'
        }
      ],
      architectureDetails: [
        'Слідкуйте за **супутньою шкодою STP TCN -> Wi-Fi**: хоча петля фізично знаходиться на настільному світчі, очищення таблиці MAC перетворює unicast на **затоплення невідомим unicast (unknown-unicast flooding)** на всіх транках AP; радіо Wi-Fi задихається від раптового широкомовного/мультикаст затоплення значно раніше за 1G/10G проводові порти — через що Wi-Fi *виглядає* першою жертвою!',
        'Відстежуйте **TTFB застосунку (Time To First Byte) проти мережевого RTT**: `ping` 12 ms + DNS 15 ms + TCP handshake 14 ms + **HTTP TTFB 6,400 ms** математично виправдовує і Wi-Fi, і WAN, чітко передаючи відповідальність команді застосунку/бази даних.',
        'Передумова та попередження про ризики: ніколи не перезавантажуйте WLC і не запускайте масовий релоад AP, щоб «скинути» повільну роботу, доки не виключено проводові/DNS/NAT/файрвольні причини — це накладе реальний простій Wi-Fi поверх чужого інциденту!',
        'Детермінований відкат: діагностичні read-only перевірки по кабелю/HTTP/DNS не несуть жодного ризику змін; переконайтеся, що будь-який тимчасовий span/тестовий порт світча після порівняння повернуто в початковий стан.'
      ],
      cliTitles: [
        'Швидкі проводові/світчові/L3 команди «Чи не винен Wi-Fi?» (симульовано)',
        'Зразок доказової нотатки для аварійного мосту (симульоване порівняння виводів)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): і Wi-Fi (`7.840 s` TTFB, `4 ms` RTT шлюзу, `6%` retries), і проводовий VLAN 120 (`7.810 s` TTFB, `1 ms` RTT) відтворюють ідентичну затримку — об’єктивно доводячи за 2 хвилини, що безпроводовий RF/CAPWAP здоровий, і локалізуючи інцидент на бекенді застосунку.',
      comparisonTable: {
        title: 'Плейбук першопричин-самозванців «Wi-Fi ліг»',
        headers: ['Скарга користувача', 'Прихований не-Wi-Fi винуватець', 'Збіг на проводовому тесті?', 'Відповідальна команда'],
        rows: [
          ['Раптові стрибки й обриви по всій будівлі', 'L2 петля комутації / затоплення unknown-unicast через STP TCN', 'Так (CPU/дропи і на кабелі)', 'Campus Switching'],
          ['Нові вкладки падають опівдні; старий Zoom працює', 'Вичерпання пулу портів NAT/PAT на файрволі/межі', 'Так', 'Firewall / Edge Network'],
          ['Довга пауза перед початком сторінки, потім швидко', 'Тайм-аут DNS / відкат на резервний резолвер', 'Так (`time_namelookup` ~5 с)', 'DNS / Core Services'],
          ['Ping швидкий, сторінка крутиться вічно, поділки повні', 'Блокування БД застосунку / SSL-інспекція / чорна діра MTU', 'Так (високий `ttfb` або зависання)', 'Application / Security']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі 4 поверхи повідомляють «Wi-Fi зависає кожні 30 секунд» під час ранкового старту зміни, хоча жодна AP не відключається від WLC',
          causes: [
            'Один некерований настільний хаб закільцював дві настінні розетки, запускаючи безперервні STP TCN і широкомовні шторми по спільних світчах доступу/розподілу.'
          ],
          resolution: [
            'Перевірте `show spanning-tree ... detail` на предмет зростання лічильників TCN та вихідних MAC портів; увімкніть/перевірте BPDU Guard і Storm Control на портах доступу.'
          ]
        },
        {
          symptom: 'Користувачі на Wi-Fi із повним сигналом скаржаться, що дашборди SaaS щодня по обіді висять із порожнім екраном',
          causes: [
            'Вичерпання пулу NAT або ефемерних портів на файрволі відкидає нові потоки TCP SYN, поки наявні сесії ICMP/RTP працюють.'
          ],
          resolution: [
            'Перевірте лічильники виділення/дропів NAT на прикордонному файрволі й переконайтеся, що проводовий клієнт у тому самому пулі виходу падає ідентично.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому проводова петля комутації Ethernet в одній кутовій кабінці часто змушує скаржитися передусім користувачів Wi-Fi?',
          a: 'B1-B2: Затоплення сміттєвим трафіком забиває повільніший спільний ефір Wi-Fi значно раніше, ніж це відчують 1 Gbps кабельні порти. Деталі Senior: Широкомовні пакети та unknown-unicast flood (від скидання MAC через STP TCN) передаються у Wi-Fi на низьких базових/мультикаст швидкостях без L2 ACK/block-ack ефективності, поглинаючи величезний ефір — тож Wi-Fi виглядає повністю мертвим, поки проводові ПК ще працюють.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли користувач каже «Wi-Fi жахливий», який найперший об’єктивний тест ви запустите до зміни будь-якого параметра WLC чи RF?',
          a: 'B1-B2: Виконайте абсолютно такий самий тест із проводового кабелю в тій самій VLAN і перевірте, чи падає він так само. Деталі Senior: Одночасно перевірте RF-метрики WLC для клієнта/AP (`RSSI`, `Ch Util`, `Retries`, стан `Run`) і запустіть сегментований таймінг затримок (`DNS` / `TCP` / `TLS` / `TTFB`) з обох кінцевих точок — безпроводової та проводової. Якщо кабель збігається з Wi-Fi — негайно припиніть чіпати RF.',
          difficulty: 'Senior'
        },
        {
          q: 'Як математично довести за допомогою прапорців часу `curl`, що повільний вебзастосунок — це збій застосунку/БД, а не втрати пакетів Wi-Fi?',
          a: 'B1-B2: Покажіть, що DNS, з’єднання та шифрування завершуються швидко, а очікування першого байта від сервера займає секунди. Деталі Senior: `time_namelookup` ~15 ms, `time_connect` ~20 ms, `time_appconnect` ~60 ms і `time_starttransfer` (TTFB) ~7.8 s — повторені ідентично на 1 Gbps кабельному порті — доводять, що транспорт і RF справні, а затримка виникає в обробці на бекенді/БД.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому перезавантаження Catalyst 9800 WLC під час незрозумілого інциденту «повільний Wi-Fi» майже завжди антипатерн?',
          a: 'B1-B2: Воно створює справжній простой без пошуку першопричини й стирає корисні логи. Деталі Senior: Релоад WLC скидає сесії, перезаписує тимчасові RA-траси та лічильники, не виправляє збої DNS/NAT/STP/App вище по мережі й підриває довіру керівництва на постмортемі. Завжди зберігайте докази й спершу ізолюйте проблемний рівень.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання 2-хвилинного звіту тріажу Wired-vs-Wireless',
        objectives: [
          'Точно використовувати етапи часу `curl -w`',
          'Співставляти лічильники STP TCN і NAT зі скаргами на Wi-Fi',
          'Написати дипломатичну ескалацію з доказами'
        ],
        steps: [
          'Запустіть `curl -w` проти локального лабораторного HTTP-сервера й підпишіть сегменти DNS, TCP, TLS та TTFB.',
          'Класифікуйте 4 симульовані аварійні мости (`STP TCN`, `NAT Exhaustion`, `DNS Failover`, `App Lock`) за метриками кабелю проти Wi-Fi.',
          'Складіть 5-рядкову нотатку передачі інциденту в Slack/міст, що доводить невинуватість Wi-Fi без звинувачень суміжних команд.'
        ]
      }
    },
    {
      title: 'Gdy Wi-Fi jest niewinne: pętle przełączania, STP TCN, MTU, pula NAT, firewall, DNS i opóźnienia aplikacji',
      designBrief:
        'Zbuduj nawyki Principal Engineer do szybkiej, obiektywnej eliminacji promienia rażenia — porównując bazowe testy kablowe i bezprzewodowe — aby udowodnić, kiedy „Wi-Fi padło” to w rzeczywistości burza STP TCN, pętla rozgłoszeniowa, wyczerpanie puli NAT/SNAT, drop firewalla, awaria DNS lub opóźnienie backendu aplikacji.',
      overview:
        'Użytkownicy końcowi nazywają każde spowolnienie sieci **„złym Wi-Fi”**, bo nie mają podpiętego kabla Ethernet. Inżynierowie Wi-Fi poziomu Principal nigdy nie rzucają się w ciemno na strojenie RF podczas mostka awaryjnego: wykonują **2-minutowy podział Wired-vs-Wireless**, porównując KPI RF (stan AP, Channel Util, retries, stan run klienta) z **portem kablowym w tym samym VLAN klienta**. Jeśli użytkownicy kablowi doświadczają identycznych opóźnień, timeoutów DNS, dropów NAT lub burzy STP, Wi-Fi jest niewinne — przekaż czyste dowody pakietowe/czasowe zespołom Switching, Firewall lub App.',
      keyConcepts: [
        {
          term: '2-minutowy test Wired-vs-Wireless',
          detail: 'Podepnij jeden laptop bezpośrednio do kablowego portu dostępowego w **tej samej podsieci/VLAN** (lub przetestuj z distribution SVI) i wykonaj identyczne testy pingu bramy, DNS, `curl` i przepustowości. Identyczna awaria = przyczyna spoza Wi-Fi; czysty kabel + problemy na Wi-Fi = szukaj dalej w RF/CAPWAP/802.1X.'
        },
        {
          term: 'Klasyczni kablowi oszuści (STP TCN, pętle, NAT, FW)',
          detail: '**Pętla przełączania L2** lub flapujący port użytkownika z **STP TCN** czyści tablice MAC switchy, zalewając ruchem unicast trunki AP (co niszczy półdupleksowy czas antenowy Wi-Fi!). **Wyczerpanie portów NAT/PAT** losowo zabija nowe sesje HTTPS przy zielonych pingach LAN. **Opóźnienie DNS** wygląda jak „wolne ładowanie stron mimo pełnych kresek”.'
        },
        {
          term: 'Dyplomatyczne przedstawianie dowodów niewinności Wi-Fi',
          detail: 'Nigdy nie mów „to nie mój problem” na mostku awaryjnym. Podaj **3 obiektywne fakty**: (1) metryki stanu AP/WLC i zdrowia RF, (2) identyczny nieudany test z portu kablowego w VLAN X oraz (3) dokładną warstwę i znacznik czasu zatrzymania pakietów (np. timeout DNS 5 s, TCP SYN bez SYN-ACK, HTTP TTFB 8 s).'
        }
      ],
      architectureDetails: [
        'Uważaj na **efekt uboczny STP TCN -> Wi-Fi**: nawet gdy pętla leży na biurkowym switchu, czyszczenie tablic MAC zmienia ruch unicast w **zalanie nieznanym unicastem (unknown-unicast flooding)** na każdym trunku AP; radia Wi-Fi dławią się nagłym zalaniem broadcast/multicast znacznie szybciej niż porty kablowe 1G/10G — przez co Wi-Fi *wygląda* na pierwszą ofiarę!',
        'Śledź **TTFB aplikacji (Time To First Byte) vs RTT sieci**: `ping` 12 ms + DNS 15 ms + TCP handshake 14 ms + **HTTP TTFB 6,400 ms** matematycznie oczyszcza zarówno Wi-Fi, jak i WAN, jasno wskazując zespół aplikacji/bazy danych.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie restartuj WLC ani nie wymuszaj masowego reloadu AP w celu „zresetowania” spowolnienia przed wykluczeniem przyczyn kablowych/DNS/NAT/firewall — dołożysz prawdziwą awarię Wi-Fi na istniejący incydent spoza Wi-Fi!',
        'Deterministyczne wycofanie: diagnostyczne testy read-only po kablu/HTTP/DNS niosą zerowe ryzyko zmian; upewnij się, że każdy tymczasowy port testowy/span na switchu został przywrócony po zakończeniu pomiaru.'
      ],
      cliTitles: [
        'Szybkie polecenia kablowe/switchowe/L3 „Czy Wi-Fi jest niewinne?” (symulowane)',
        'Przykładowa notatka dowodowa na mostek incydentowy (symulowane porównanie)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zarówno Wi-Fi (`7.840 s` TTFB, `4 ms` RTT bramy, `6%` retries), jak i kablowy VLAN 120 (`7.810 s` TTFB, `1 ms` RTT) odtwarzają identyczne opóźnienie — obiektywnie dowodząc w 2 minuty, że RF/CAPWAP jest zdrowy i izolując incydent do backendu aplikacji.',
      comparisonTable: {
        title: 'Playbook ukrytych przyczyn udających „Wi-Fi padło”',
        headers: ['Skarga użytkownika', 'Ukryty winowajca spoza Wi-Fi', 'Zgodność testu kablowego?', 'Zespół odpowiedzialny'],
        rows: [
          ['Nagłe skoki i zerwania w całym budynku', 'Pętla L2 / zalanie unknown-unicast przez STP TCN', 'Tak (CPU/dropy również po kablu)', 'Campus Switching'],
          ['Nowe karty padają w południe; stary Zoom działa', 'Wyczerpanie puli portów NAT/PAT na firewallu/brzegu', 'Tak', 'Firewall / Edge Network'],
          ['Długa pauza przed startem strony, potem szybko', 'Timeout DNS / przejście na zapasowy resolver', 'Tak (`time_namelookup` ~5 s)', 'DNS / Core Services'],
          ['Ping szybki, strona kręci się bez końca, kreski pełne', 'Blokada DB aplikacji / inspekcja SSL / czarna dziura MTU', 'Tak (wysoki `ttfb` lub zawieszenie)', 'Application / Security']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie 4 piętra zgłaszają „Wi-Fi zamiera co 30 sekund” na początku porannej zmiany, podczas gdy żaden AP nie rozłącza się od WLC',
          causes: [
            'Pojedynczy niezarządzany hub biurkowy spiął w pętlę dwa gniazda ścienne, generując ciągłe STP TCN i burze rozgłoszeniowe na współdzielonych switchach.'
          ],
          resolution: [
            'Sprawdź `show spanning-tree ... detail` pod kątem rosnących liczników TCN i źródłowych MAC portów; włącz/zweryfikuj BPDU Guard oraz Storm Control na portach dostępowych.'
          ]
        },
        {
          symptom: 'Użytkownicy Wi-Fi z pełnym sygnałem zgłaszają, że panele SaaS wiszą z pustym ekranem każdego popołudnia',
          causes: [
            'Wyczerpanie puli NAT lub portów efemerycznych na firewallu odrzuca nowe przepływy TCP SYN, gdy istniejące sesje ICMP/RTP działają.'
          ],
          resolution: [
            'Sprawdź liczniki alokacji/dropów NAT na firewallu brzegowym i potwierdź identyczną awarię na kliencie kablowym korzystającym z tej samej puli wyjściowej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego kablowa pętla przełączania Ethernet w jednej komórce biurowej sprawia, że użytkownicy Wi-Fi narzekają jako pierwsi?',
          a: 'B1-B2: Zalanie śmieciowym ruchem zapycha wolniejsze współdzielone powietrze Wi-Fi na długo przed portami kablowymi 1 Gbps. Szczegół Senior: Broadcasty i zalanie unknown-unicast (z czyszczenia MAC przez STP TCN) biegną w Wi-Fi z niskimi prędkościami bazowymi/multicast bez efektywności L2 ACK/block-ack, zjadając ogromny czas antenowy — Wi-Fi wygląda na całkowicie martwe, gdy komputery na kablu jeszcze działają.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy użytkownik mówi „Wi-Fi jest okropne”, jaki jest absolutnie pierwszy obiektywny test przed dotknięciem dowolnego ustawienia WLC lub RF?',
          a: 'B1-B2: Wykonaj dokładnie ten sam test na kablu w tym samym VLAN i sprawdź, czy zawodzi identycznie. Szczegół Senior: Równocześnie sprawdź statystyki RF klienta/AP na WLC (`RSSI`, `Ch Util`, `Retries`, stan `Run`) i wykonaj segmentowany pomiar czasu (`DNS` / `TCP` / `TLS` / `TTFB`) z endpointu kablowego i bezprzewodowego. Jeśli kabel odpowiada Wi-Fi, natychmiast przestań modyfikować RF.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak matematycznie udowodnić flagami czasu `curl`, że wolna aplikacja webowa to wina aplikacji/BD, a nie strat pakietów Wi-Fi?',
          a: 'B1-B2: Pokaż, że DNS, nawiązanie połączenia i szyfrowanie kończą się szybko, a oczekiwanie na pierwszy bajt z serwera trwa sekundy. Szczegół Senior: `time_namelookup` ~15 ms, `time_connect` ~20 ms, `time_appconnect` ~60 ms oraz `time_starttransfer` (TTFB) ~7.8 s — powtórzone identycznie na porcie kablowym 1 Gbps — dowodzą zdrowia transportu i RF oraz problemu w backendzie/DB.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego restart kontrolera Catalyst 9800 WLC podczas niewyjaśnionego incydentu „wolne Wi-Fi” jest prawie zawsze antywzorcem?',
          a: 'B1-B2: Wywołuje prawdziwą awarię bez znalezienia przyczyny i kasuje cenne logi. Szczegół Senior: Reload WLC zrywa sesje, nadpisuje tymczasowe ślady RA/liczniki, nie naprawia błędów DNS/NAT/STP/App powyżej i niszczy zaufanie zarządu na post-mortem. Zawsze zabezpiecz dowody i najpierw wyizoluj wadliwą warstwę.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykonanie 2-minutowego raportu diagnozy Wired-vs-Wireless',
        objectives: [
          'Poprawnie stosuj etapy pomiaru czasu `curl -w`',
          'Koreluj liczniki STP TCN i NAT ze zgłoszeniami Wi-Fi',
          'Napisz dyplomatyczne przekazanie eskalacji oparte na dowodach'
        ],
        steps: [
          'Uruchom `curl -w` wobec lokalnego labowego endpointu HTTP i opisz segmenty DNS, TCP, TLS oraz TTFB.',
          'Sklasyfikuj 4 symulowane mostki awaryjne (`STP TCN`, `NAT Exhaustion`, `DNS Failover`, `App Lock`) na podstawie metryk kablowych vs Wi-Fi.',
          'Napisz 5-liniową notatkę na Slacka/mostek dowodzącą niewinności Wi-Fi bez obwiniania innych zespołów.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. wifi-pcap-mgmt-beacon-probe-auth
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-mgmt-beacon-probe-auth',
    {
      title: 'Кадри керування 802.11: розбір Beacon, Probe Req/Resp, Auth, Assoc і Reassoc',
      designBrief:
        'Розібрати базовий автомат станів кадрів керування IEEE 802.11 (`type 0`) у Wireshark — Beacon, Probe Request/Response, автентифікацію Open/SAE/FT, Association і Reassociation — за допомогою сучасних фільтрів відображення Wireshark 3.x/4.x з урахуванням змін синтаксису `wlan_mgt`.',
      overview:
        'Перш ніж хоча б один IP-пакет залишить Wi-Fi клієнта, він обмінюється незашифрованими (або захищеними PMF для окремих кадрів після асоціації) **кадрами керування 802.11 (`wlan.fc.type == 0`)**. Читання точної послідовності — **Beacon (0x08)**, **Probe Request/Response (0x04/0x05)**, **Authentication (0x0b)**, **Association Request/Response (0x00/0x01)** і **Reassociation Request/Response (0x02/0x03)** — миттєво виявляє відсутні SSID, непідтримувані швидкості, невідповідності RSN/AKM, відповіді не в тому діапазоні/каналі та тихе придушення probe.',
      keyConcepts: [
        {
          term: 'Три класи кадрів 802.11 і коди підтипів',
          detail: '`wlan.fc.type == 0` = Management, `1` = Control (ACK/RTS/CTS/BlockAck), `2` = Data. Усередині Management: `0/1` Assoc Req/Resp, `2/3` Reassoc Req/Resp, `4/5` Probe Req/Resp, `8` Beacon, `10 (0x0a)` Disassoc, `11 (0x0b)` Auth, `12 (0x0c)` Deauth, `13 (0x0d)` Action.'
        },
        {
          term: 'Критичні інформаційні елементи (IE) для перевірки',
          detail: 'Усередині Beacons/Probe Responses/Assoc Requests перевіряйте: **SSID (Tag 0)**, **Supported/Extended Rates (Tags 1/50)**, **DS/HT/VHT/HE Capabilities**, **RSN Information (Tag 48 — AKM/Ciphers/прапорці PMF)**, **QBSS Load (Tag 11 — кількість станцій і завантаження каналу)** та **Mobility Domain (Tag 54 — 802.11r)**.'
        },
        {
          term: 'Нюанс версій фільтрів Wireshark (`wlan_mgt` проти `wlan`)',
          detail: 'Сучасний Wireshark (2.4+ до 4.x) об’єднав більшість застарілих полів тегованих параметрів `wlan_mgt.*` під **`wlan.*`** (наприклад, `wlan.ssid`, `wlan.tag.number`, `wlan.fixed.status_code`). Старі фільтри з блогів на кшталт `wlan_mgt.ssid` можуть не пройти перевірку синтаксису або підсвітитися червоним у Wireshark 4.x!'
        }
      ],
      architectureDetails: [
        'Завжди захоплюйте трафік з урахуванням **інших каналів**: однорадійна карта ноутбука в режимі monitor mode слухає лише **один канал одночасно** — якщо клієнт зондує на каналі 36 і переходить на 149, захоплення на 36 тихо пропустить усю нову асоціацію! Використовуйте багатоканальні сніфери або AP Sniffer Mode на Catalyst 9800 на точному активному каналі.',
        'Перевіряйте **відповідність швидкостей Probe Request і Beacon**: якщо бікон AP оголошує `12/24 Mbps Mandatory`, а старий пристрій підтримує лише `1/2/5.5/11 Mbps`, AP відхилить Association через невідповідні базові швидкості, видимі прямо в Tag 1/50.',
        'Передумова та попередження про ризики: захоплення в режимі monitor mode / over-the-air має виконуватися ЛИШЕ на авторизованих корпоративних стендах або каналах інциденту за письмовим погодженням служби безпеки — не захоплюйте сторонні/сусідські мережі й не поширюйте неанонімізовані pcap із чутливими ідентифікаторами.',
        'Детермінований відкат: переводячи AP тимчасово у Cisco Sniffer Mode для збору траси, занотуйте попередній режим AP (`Local` / `FlexConnect`) і негайно поверніть його після завершення — Sniffer Mode **припиняє обслуговувати весь клієнтський Wi-Fi трафік** на цьому радіомодулі!'
      ],
      cliTitles: [
        'Симульована послідовність підключення 802.11 Management (синтетична траса)',
        'Сучасні фільтри відображення Wireshark 4.x для кадрів керування (перевірений синтаксис)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): відсіювання біконів (`!= 0x08`) чисто ізолює 6-кадрову послідовність Probe -> Auth (Open Seq 1/2) -> Assoc Req/Resp і підтверджує `Status=0`, `AID=14`, збіг `AKM=802.1X-SHA256` і прапорці `PMF` у синтетичній трасі.',
      comparisonTable: {
        title: 'Основні підтипи кадрів керування 802.11 (`wlan.fc.type == 0`)',
        headers: ['Підтип (Hex/Dec)', 'Назва кадру', 'Напрямок', 'Головна діагностична підказка'],
        rows: [
          ['`0x00` / `0`', 'Association Request', 'STA -> AP', 'Можливості клієнта, підтримувані швидкості, запитаний AKM/PMF'],
          ['`0x01` / `1`', 'Association Response', 'AP -> STA', '`Status Code` (`0`=OK, `17`=Full) + призначений `AID`'],
          ['`0x02`/`0x03` / `2`/`3`', 'Reassoc Req / Resp', 'STA <-> AP', 'Містить `Current AP` BSSID при роумінгу + FT/PMKID IE'],
          ['`0x04`/`0x05` / `4`/`5`', 'Probe Req / Resp', 'STA <-> AP', 'Підтверджує, що клієнт чує SSID; виявляє придушення probe на AP'],
          ['`0x08` / `8`', 'Beacon', 'AP -> Broadcast', 'SSID, BSSID, Ch, Basic Rates, QBSS Load, RSN, RNR (6 GHz)'],
          ['`0x0b` / `11`', 'Authentication', 'STA <-> AP', 'Algo `0`=Open, `2`=FT (11r), `3`=SAE (WPA3)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Технік записує трасу в Wireshark і бачить нуль кадрів `Assoc Req` від проблемного клієнта, хоча той постійно повторює підключення',
          causes: [
            'Радіо сніфера налаштовано на неправильний канал (наприклад, ch 36, поки клієнт асоціюється на ch 149 або 6 GHz ch 5).',
            'NIC захоплення насправді не в Monitor Mode (заголовки `802.11` переписано як фіктивний `Ethernet II`).'
          ],
          resolution: [
            'Підтвердьте робочий канал AP через `show ap dot11 5ghz summary` на WLC і виставте той самий канал на сніфері.',
            'Переконайтеся, що Wireshark показує рівні `IEEE 802.11` + `Radiotap`, а не `Ethernet II`.'
          ]
        },
        {
          symptom: 'Клієнт багаторазово надсилає `Probe Request` на видимий SSID, отримує `Probe Response`, але ніколи не надсилає `Auth` чи `Assoc`',
          causes: [
            'Драйвер клієнта відхиляє невідповідність оголошених AP RSN/AKM/PMF або відсутність потрібних базових швидкостей у `Probe Response`.'
          ],
          resolution: [
            'Порівняйте `RSN Information (Tag 48)` і `Supported Rates (Tag 1/50)` у `Probe Response` точки доступу з вимогами NIC/ОС клієнта.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому стандартний кадр 802.11 `Authentication` показує `Algorithm: Open System (0)` навіть у корпоративній мережі WPA2-Enterprise/802.1X?',
          a: 'B1-B2: Застарілий Open System Auth — це лише швидке «привіт»; справжня безпека WPA2/802.1X відбувається вже після Association. Деталі Senior: Для WPA2-PSK/Enterprise відкрита автентифікація 802.11 (Seq 1/2) лише задовольняє старий автомат станів перед Assoc/Reassoc; реальна криптографічна автентифікація виконується далі через EAP/802.1X + 4-Way Handshake. Натомість **802.11r FT** використовує `Algo 2`, а **WPA3-SAE** — `Algo 3` (Dragonfly commit/confirm).',
          difficulty: 'Senior'
        },
        {
          q: 'Яка ключова відмінність вирізняє `Association Request` від `Reassociation Request` у Wireshark?',
          a: 'B1-B2: Reassociation Request використовується під час роумінгу й містить MAC-адресу попередньої AP. Деталі Senior: Підтип кадру `0x02` додає 6-байтне поле **`Current AP Address`**, щоб нова AP знала, з якої старої AP/контролера підтягувати чи сповіщати контекст при ESS-роумінгу (і переносить елементи Mobility Domain/FT для 802.11r).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому старі фільтри Wireshark із `wlan_mgt.tag.number` з інтернету ламаються у Wireshark 4.x?',
          a: 'B1-B2: Wireshark перейменував ці поля під `wlan.` у новіших випусках. Деталі Senior: Починаючи з Wireshark 2.4+, поля тегованих параметрів `wlan_mgt` було перенесено під `wlan.*` (наприклад, `wlan.ssid`, `wlan.tag.number`, `wlan.rsn.*`) для спрощення фільтрації кадрів керування. Завжди перевіряйте, що рядок фільтра світиться зеленим у вашій версії Wireshark.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо захоплення з одного радіо показує кадри як `Ethernet II` замість `802.11`, що пішло не так?',
          a: 'B1-B2: Адаптер захоплення працював у звичайному режимі managed замість monitor mode. Деталі Senior: Без Monitor Mode (RFMON) + інкапсуляції Radiotap драйвер Wi-Fi ОС зрізає кадри керування й контролю 802.11 та віддає синтезовані кадри Ethernet II — роблячи аналіз Beacon/Auth/Retry абсолютно неможливим.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Читання симульованої 6-кадрової послідовності підключення 802.11',
        objectives: [
          'Чисто фільтрувати підтипи кадрів керування у Wireshark 4.x',
          'Розпізнавати алгоритми автентифікації Open, FT та SAE',
          'Миттєво виявляти захоплення без monitor mode'
        ],
        steps: [
          'Напишіть фільтр відображення Wireshark 4.x, що виділяє лише `Probe Resp`, `Auth` і `Assoc Resp` для синтетичного MAC `00:53:cc:09:99:11`.',
          'Поясніть, який тег IE всередині 5 GHz бікона каже ноутбуку Wi-Fi 6E перевірити канал 5 у 6 GHz.',
          'Підтвердьте операційне попередження перед перемиканням живої стельової AP у Cisco Sniffer Mode.'
        ]
      }
    },
    {
      title: 'Ramki zarządzania 802.11: dekodowanie Beacon, Probe Req/Resp, Auth, Assoc i Reassoc',
      designBrief:
        'Rozłóż podstawowy automat stanów ramek zarządzania IEEE 802.11 (`type 0`) w Wiresharku — Beacon, Probe Request/Response, uwierzytelnianie Open/SAE/FT, Association oraz Reassociation — przy użyciu nowoczesnych filtrów Wireshark 3.x/4.x ze świadomością zmian składni `wlan_mgt`.',
      overview:
        'Zanim jakikolwiek pakiet IP opuści klienta Wi-Fi, wymienia on nieszyfrowane (lub chronione PMF dla wybranych ramek po asocjacji) **ramki zarządzania 802.11 (`wlan.fc.type == 0`)**. Czytanie dokładnej sekwencji — **Beacon (0x08)**, **Probe Request/Response (0x04/0x05)**, **Authentication (0x0b)**, **Association Request/Response (0x00/0x01)** oraz **Reassociation Request/Response (0x02/0x03)** — natychmiast obnaża brakujące SSID, nieobsługiwane prędkości, niezgodności RSN/AKM, odpowiedzi na złym kanale/paśmie oraz ciche tłumienie probe.',
      keyConcepts: [
        {
          term: 'Trzy klasy ramek 802.11 i kody podtypów',
          detail: '`wlan.fc.type == 0` = Management, `1` = Control (ACK/RTS/CTS/BlockAck), `2` = Data. Wewnątrz Management: `0/1` Assoc Req/Resp, `2/3` Reassoc Req/Resp, `4/5` Probe Req/Resp, `8` Beacon, `10 (0x0a)` Disassoc, `11 (0x0b)` Auth, `12 (0x0c)` Deauth, `13 (0x0d)` Action.'
        },
        {
          term: 'Kluczowe elementy informacyjne (IE) do sprawdzenia',
          detail: 'W Beaconach/Probe Responses/Assoc Requests badaj: **SSID (Tag 0)**, **Supported/Extended Rates (Tags 1/50)**, **DS/HT/VHT/HE Capabilities**, **RSN Information (Tag 48 — AKM/Szyfry/flagi PMF)**, **QBSS Load (Tag 11 — liczba stacji i zajętość kanału)** oraz **Mobility Domain (Tag 54 — 802.11r)**.'
        },
        {
          term: 'Pułapka wersji filtrów Wireshark (`wlan_mgt` vs `wlan`)',
          detail: 'Nowoczesny Wireshark (2.4+ do 4.x) scalił większość starych pól tagowanych parametrów `wlan_mgt.*` do **`wlan.*`** (np. `wlan.ssid`, `wlan.tag.number`, `wlan.fixed.status_code`). Stare filtry z blogów używające `wlan_mgt.ssid` mogą zwrócić błąd składni lub podświetlić się na czerwono w Wireshark 4.x!'
        }
      ],
      architectureDetails: [
        'Zawsze przechwytuj świadomie pod kątem **kanałów**: jednoradiowa karta laptopa w monitor mode słyszy **wyłącznie jeden kanał naraz** — gdy klient sonduje kanał 36 i przechodzi na 149, ślad z kanału 36 po cichu pominie całą nową asocjację! Używaj wielokanałowych snifferów albo AP Sniffer Mode na Catalyst 9800 na właściwym aktywnym kanale.',
        'Sprawdzaj **dopasowanie prędkości Probe Request vs Beacon**: jeśli Beacon AP ogłasza `12/24 Mbps Mandatory`, a starsze urządzenie obsługuje tylko `1/2/5.5/11 Mbps`, AP odpowie lub odrzuci Association z powodu niezgodnych prędkości bazowych widocznych w Tag 1/50.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przechwytywanie w monitor mode / over-the-air wolno wykonywać wyłącznie na autoryzowanych kanałach firmowego labu lub incydentu za pisemną zgodą bezpieczeństwa — nie zbieraj ruchu obcych/sąsiednich sieci i nie udostępniaj niezredagowanych plików pcap z wrażliwymi identyfikatorami.',
        'Deterministyczne wycofanie: przełączając AP tymczasowo w Cisco Sniffer Mode, zapisz jego poprzedni tryb (`Local` / `FlexConnect`) i przywróć go natychmiast po zebraniu śladu — Sniffer Mode **przerywa obsługę całego ruchu klientów Wi-Fi** na tym radiu AP!'
      ],
      cliTitles: [
        'Symulowana sekwencja połączenia 802.11 Management (syntetyczny ślad)',
        'Nowoczesne filtry wyświetlania Wireshark 4.x dla ramek zarządzania (zweryfikowana składnia)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): odfiltrowanie beaconów (`!= 0x08`) czysto izoluje 6-ramkową sekwencję Probe -> Auth (Open Seq 1/2) -> Assoc Req/Resp i potwierdza `Status=0`, `AID=14`, zgodny `AKM=802.1X-SHA256` oraz flagi `PMF` w syntetycznym śladzie.',
      comparisonTable: {
        title: 'Podstawowe podtypy ramek zarządzania 802.11 (`wlan.fc.type == 0`)',
        headers: ['Podtyp (Hex/Dec)', 'Nazwa ramki', 'Kierunek', 'Główna wskazówka diagnostyczna'],
        rows: [
          ['`0x00` / `0`', 'Association Request', 'STA -> AP', 'Możliwości klienta, prędkości, żądany AKM/PMF'],
          ['`0x01` / `1`', 'Association Response', 'AP -> STA', '`Status Code` (`0`=OK, `17`=Pełny) + nadany `AID`'],
          ['`0x02`/`0x03` / `2`/`3`', 'Reassoc Req / Resp', 'STA <-> AP', 'Zawiera `Current AP` BSSID przy roamingu + FT/PMKID IE'],
          ['`0x04`/`0x05` / `4`/`5`', 'Probe Req / Resp', 'STA <-> AP', 'Potwierdza słyszalność SSID; wykrywa tłumienie probe przez AP'],
          ['`0x08` / `8`', 'Beacon', 'AP -> Broadcast', 'SSID, BSSID, Ch, Basic Rates, QBSS Load, RSN, RNR (6 GHz)'],
          ['`0x0b` / `11`', 'Authentication', 'STA <-> AP', 'Algo `0`=Open, `2`=FT (11r), `3`=SAE (WPA3)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Technik zbiera ślad w Wiresharku i nie widzi żadnej ramki `Assoc Req` od problematycznego klienta, choć ten stale ponawia łączenie',
          causes: [
            'Radio sniffera stoi na niewłaściwym kanale (np. ch 36, podczas gdy klient łączy się na ch 149 lub 6 GHz ch 5).',
            'Karta sieciowa nie pracuje w Monitor Mode (nagłówki `802.11` przepisano jako sztuczny `Ethernet II`).'
          ],
          resolution: [
            'Potwierdź kanał roboczy AP przez `show ap dot11 5ghz summary` na WLC i ustaw ten sam kanał na snifferze.',
            'Sprawdź, czy Wireshark wyświetla warstwy `IEEE 802.11` + `Radiotap`, a nie `Ethernet II`.'
          ]
        },
        {
          symptom: 'Klient wielokrotnie wysyła `Probe Request` do widocznego SSID, dostaje `Probe Response`, lecz nigdy nie wysyła `Auth` ani `Assoc`',
          causes: [
            'Sterownik klienta odrzuca niezgodność w ogłaszanych przez AP polach RSN/AKM/PMF lub brak wymaganych prędkości bazowych w `Probe Response`.'
          ],
          resolution: [
            'Porównaj `RSN Information (Tag 48)` oraz `Supported Rates (Tag 1/50)` w `Probe Response` AP z wymaganiami karty/OS klienta.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego standardowa ramka 802.11 `Authentication` pokazuje `Algorithm: Open System (0)` nawet w firmowej sieci WPA2-Enterprise/802.1X?',
          a: 'B1-B2: Starszy Open System Auth to tylko szybkie „cześć”; prawdziwe bezpieczeństwo WPA2/802.1X dzieje się po Association. Szczegół Senior: W WPA2-PSK/Enterprise otwarta autoryzacja 802.11 (Seq 1/2) zaspokaja tylko stary automat stanów przed Assoc/Reassoc; właściwe uwierzytelnianie kryptograficzne zachodzi potem przez EAP/802.1X + 4-Way Handshake. Dla kontrastu **802.11r FT** używa `Algo 2`, a **WPA3-SAE** — `Algo 3` (Dragonfly commit/confirm).',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka kluczowa różnica odróżnia `Association Request` od `Reassociation Request` w Wiresharku?',
          a: 'B1-B2: Reassociation Request służy do roamingu i zawiera adres MAC poprzedniego AP. Szczegół Senior: Podtyp ramki `0x02` dodaje 6-bajtowe pole **`Current AP Address`**, aby nowy AP wiedział, z którego starego AP/kontrolera pobrać lub powiadomić kontekst podczas roamingu ESS (oraz przenosi elementy Mobility Domain/FT dla 802.11r).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego starsze filtry Wireshark z internetu używające `wlan_mgt.tag.number` psują się w Wireshark 4.x?',
          a: 'B1-B2: Wireshark przemianował te pola pod `wlan.` w nowszych wersjach. Szczegół Senior: Od wersji Wireshark 2.4+ pola parametrów tagowanych `wlan_mgt` zostały przeniesione pod `wlan.*` (np. `wlan.ssid`, `wlan.tag.number`, `wlan.rsn.*`), upraszczając filtrowanie ramek zarządzania. Zawsze upewnij się, że pasek filtra jest zielony w zainstalowanej wersji Wiresharka.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli ślad z jednego radia pokazuje ramki jako `Ethernet II` zamiast `802.11`, co poszło nie tak?',
          a: 'B1-B2: Karta przechwytująca działała w zwykłym trybie managed zamiast monitor mode. Szczegół Senior: Bez trybu Monitor Mode (RFMON) + enkapsulacji Radiotap sterownik Wi-Fi systemu wycina ramki zarządzania/sterowania 802.11 i generuje sztuczne ramki Ethernet II — całkowicie uniemożliwiając analizę Beacon/Auth/Retry.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odczyt symulowanej 6-ramkowej sekwencji łączenia 802.11',
        objectives: [
          'Czysto filtruj podtypy ramek zarządzania w Wireshark 4.x',
          'Rozpoznawaj algorytmy uwierzytelniania Open, FT i SAE',
          'Natychmiast rozpoznawaj ślady bez trybu monitor mode'
        ],
        steps: [
          'Napisz filtr wyświetlania Wireshark 4.x izolujący tylko `Probe Resp`, `Auth` i `Assoc Resp` dla syntetycznego MAC `00:53:cc:09:99:11`.',
          'Wyjaśnij, który tag IE w beaconie 5 GHz informuje laptopa Wi-Fi 6E o konieczności sprawdzenia kanału 5 w 6 GHz.',
          'Potwierdź ostrzeżenie operacyjne przed przełączeniem żywego sufitowego AP w tryb Cisco Sniffer Mode.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. wifi-pcap-eapol-4way-handshake
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-eapol-4way-handshake',
    {
      title: '4-стороннє рукостискання EAPOL (M1–M4): ANonce, SNonce, MIC, Replay Counter і пастки дешифрування',
      designBrief:
        'Розібрати покадрово EAPOL-Key 4-Way Handshake стандартів IEEE 802.11i / WPA2 / WPA3 — ANonce, SNonce, Key MIC, Replay Counter, GTK і точні передумови дешифрування у Wireshark — включно з тим, чому відсутній M1 або застарілий M4 зриває розшифрування pcap.',
      overview:
        'Після успішного 802.1X EAP (або встановлення PSK/SAE PMK) **EAPOL-Key 4-Way Handshake** доводить, що обидві сторони (AP і клієнт) володіють **PMK**, *ніколи не передаючи його по повітрю*, виводить свіжий **PTK** (Pairwise Transient Key) і встановлює **GTK** (Group Temporal Key) для широкомовного/мультикаст трафіку. У Wireshark (`eapol`) відсутні або повторювані повідомлення миттєво видають невірний пароль, втрати в RF, пошкодження replay counter чи баги годинника/драйвера.',
      keyConcepts: [
        {
          term: 'Точні ролі M1–M4 та криптографічні поля',
          detail: '**M1 (AP -> STA)**: `ANonce` + Replay Counter `N` (незашифроване, без MIC). **M2 (STA -> AP)**: `SNonce` + `RSN IE` + **`MIC`** + Replay `N`. **M3 (AP -> STA)**: `ANonce` + `RSN IE` + зашифрований **`GTK`** + **`MIC`** + Replay `N+1`. **M4 (STA -> AP)**: `MIC` + Replay `N+1` (без Nonce, підтверджує встановлення PTK/GTK!).'
        },
        {
          term: 'Ознаки невірного PSK проти втрати в RF',
          detail: 'При **невірному PSK** надходить M1, клієнт відповідає M2 (підписаним хибним PTK -> поганий MIC), тому AP **ніколи не надсилає M3**, повторює M1 ~3–4 рази й розриває з’єднання з **Reason 15 (4-Way Handshake Timeout)**. При **втраті в RF** кадри M2/M3/M4 помітно повторюються в Radiotap із `wlan.fc.retry == 1` або зникають у повітрі!'
        },
        {
          term: 'Передумови та пастки дешифрування у Wireshark',
          detail: 'Щоб розшифрувати кадри даних WPA2-PSK у Wireshark, потрібно захопити **усі 4 (мінімум M1–M2/M3) кадри саме цієї сесії** ТА вказати `wpa-pwd` (`<passphrase>:<SSID>`). Дешифрування тихо не працює, якщо пропущено M1 (`ANonce`), не збігається регістр SSID або захоплено **WPA3-SAE / 802.1X Enterprise** без PMK/keylog конкретної сесії!'
        }
      ],
      architectureDetails: [
        'Перевіряйте **монотонне зростання Replay Counter**: M1 і M2 ділять Replay Counter `R`; M3 і M4 ділять `R+1`. Позачергові повторні передачі M1 в зашумленому ефірі змушують клієнтів відкидати незбіжні replay counter і крутитися до тайм-ауту Reason 15.',
        'Звіряйте **RSN IE в M2 проти RSN IE в Assoc Req**: AP перевіряє побітову рівність, щоб заблокувати атаки downgrade. Будь-яка розбіжність спричиняє миттєвий розрив із **Reason 17 (`IE_IN_4WAY_DIFFERS`)**.',
        'Передумова та попередження про ризики: НІКОЛИ не вставляйте робочі корпоративні паролі Wi-Fi PSK або секрети RADIUS у публічні/онлайн аналізатори pcap чи незашифровані тікети! Виконуйте все дешифрування офлайн на авторизованих ізольованих робочих станціях лише для анонімізованих лабораторних трас.',
        'Детермінований відкат: діагностичні зміни налаштувань Wireshark (`Edit -> Preferences -> Protocols -> IEEE 802.11 -> Decryption keys`) є суто локальними; видаліть тимчасові записи PSK із профілю Wireshark одразу після закриття кейсу.'
      ],
      cliTitles: [
        'Симульована траса 4-стороннього рукостискання EAPOL M1–M4 (синтетична лаба)',
        'Фільтри відображення Wireshark 4.x для EAPOL і рукостискань 802.1X'
      ],
      expected:
        'Simulated evidence (Device tested: 0): нормальна траса показує `M1 (R=1, MIC=0)` -> `M2 (R=1, MIC=1)` -> `M3 (R=2, MIC=1, Install=1)` -> `M4 (R=2, MIC=1, Secure=1)`. Несправна траса показує повтори `M1 -> M2` без `M3` із подальшим `Deauth Reason 15`, вказуючи на невідповідність PSK/MIC.',
      comparisonTable: {
        title: 'Швидка довідка 4-Way Handshake EAPOL (WPA2/WPA3)',
        headers: ['Повідомлення', 'Напрямок', 'Ключовий Nonce', 'MIC задано?', 'Примітне поле / пастка'],
        rows: [
          ['**M1**', 'AP -> STA', '`ANonce`', 'Ні', 'Якщо відсутній у pcap, Wireshark не зможе вивести PTK!'],
          ['**M2**', 'STA -> AP', '`SNonce`', 'Так', 'Хибний PSK провалює перевірку MIC на AP тут -> M3 не надсилається'],
          ['**M3**', 'AP -> STA', '`ANonce`', 'Так', 'Доставляє зашифрований `GTK` (+ `IGTK`, якщо PMF увімкнено)'],
          ['**M4**', 'STA -> AP', 'Немає', 'Так', 'Підтверджує встановлення PTK/GTK; `Secure=1`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Користувач вводить пароль, Wi-Fi зациклюється на «Connecting...» і падає; Wireshark показує повторні M1 та M2 без жодного M3',
          causes: [
            'На клієнті введено неправильний PSK (у M2 обчислено поганий MIC).',
            'Баг AP/WLC або апаратного offload, що спотворює розрахунок MIC.'
          ],
          resolution: [
            'Спершу перевірте точний PSK на тестовому пристрої; перевірте зростання `Replay Counter` та збіг `RSN IE` між Assoc Req і M2.'
          ]
        },
        {
          symptom: 'Інженер ввів правильний `passphrase:SSID` у Wireshark, але всі захоплені кадри даних лишаються зашифрованими (`Data` замість `IPv4`/`TCP`)',
          causes: [
            'Траса пропустила `M1` (`ANonce`) або `M2` (`SNonce`), бо захоплення стартувало після підключення клієнта.',
            'Мережа використовує **WPA3-SAE** або **802.1X Enterprise** (генерують динамічний PMK на сесію — сам PSK не розшифрує!).'
          ],
          resolution: [
            'Перемкніть Wi-Fi вимк/увімк на авторизованому тестовому пристрої під час захоплення, щоб зловити свіжі M1–M4; для Enterprise 802.1X або SAE потрібне витягнення PMK сесії чи розшифрований span на боці проводу/контролера.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Wireshark видно M1 -> M2 -> M1 -> M2 -> Deauth (Reason 15), коли хтось вводить неправильний пароль Wi-Fi?',
          a: 'B1-B2: AP не приймає M2 через провал перевірки пароля (MIC), тож повторює M1, доки не здасться. Деталі Senior: Клієнт ніколи не передає PSK — він виводить PTK із хибного PSK і підписує M2 невірним MIC. AP мовчки відкидає M2 (M3 не генерується), повторює M1 до вичерпання спроб і завершує сесію з **Reason Code 15 (4-Way Handshake Timeout)**.',
          difficulty: 'Senior'
        },
        {
          q: 'Яке повідомлення в 4-сторонньому рукостисканні EAPOL доставляє Group Temporal Key (GTK) і чому воно зашифроване?',
          a: 'B1-B2: Повідомлення 3 надсилає груповий ключ, захищений новим парним сесійним ключем. Деталі Senior: **M3 (AP -> STA)** несе зашифрований **GTK** (і **IGTK** для захисту широкомовних/мультикаст кадрів керування при увімкненому 802.11w/PMF) усередині Key Data, зашифрованого частиною **KEK** щойно виведеного **PTK**.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіть із точним правильним WPA2-PSK у Wireshark чому захоплені кадри можуть не розшифровуватися?',
          a: 'B1-B2: Бо ви пропустили початок рукостискання, помилилися в SSID або захопили новіший протокол типу WPA3/802.1X. Деталі Senior: Wireshark потребує `(PSK + точний SSID)` -> `PMK` + захоплені `(ANonce, SNonce, AP MAC, STA MAC)` із M1–M4 *тієї самої* сесії для обчислення PTK. Відсутній M1/M2, інший регістр SSID або **802.1X / WPA3-SAE** унеможливлюють пасивне дешифрування за PSK.',
          difficulty: 'Principal'
        },
        {
          q: 'Що викликає `Reason Code 17` одразу після M2 у 4-Way Handshake?',
          a: 'B1-B2: Параметри безпеки в M2 від клієнта не збіглися з тими, що він надсилав раніше при асоціації. Деталі Senior: IEEE 802.11 Reason Code 17 (`IE_IN_4WAY_DIFFERS`) спрацьовує, коли інформаційний елемент RSN/WPA усередині M2 (або M3) відрізняється від Beacon, Probe Response чи (Re)Association Request — це захист від атак downgrade / втручання посередині.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розбір M1–M4 і діагностика хибного PSK проти втрат у RF',
        objectives: [
          'Розрізняти ролі MIC/Replay/GTK у M1–M4',
          'Пояснювати вимоги пасивного дешифрування у Wireshark',
          'Розпізнавати тригери Reason 15 проти Reason 17'
        ],
        steps: [
          'Простежте значення Replay Counter `1 -> 1 -> 2 -> 2` у M1–M4 і поясніть, що стається при втраті M2 в ефірі з високими retries.',
          'Порівняйте патерн невірного PSK `M1/M2/M1/M2` із патерном RF-втрати `M1/M2/M3/M3(retry)`.',
          'Перевірте правило гігієни приватності: ніколи не завантажуйте реальні корпоративні PSK чи неанонімізовані pcap на сторонні вебсервіси.'
        ]
      }
    },
    {
      title: '4-etapowy handshake EAPOL (M1–M4): ANonce, SNonce, MIC, Replay Counter i pułapki deszyfrowania',
      designBrief:
        'Rozłóż ramka po ramce handshake EAPOL-Key 4-Way ze standardów IEEE 802.11i / WPA2 / WPA3 — ANonce, SNonce, Key MIC, Replay Counter, GTK oraz dokładne wymagania deszyfrowania w Wiresharku — w tym dlaczego brak M1 lub stary M4 psuje dekodowanie pcap.',
      overview:
        'Po udanym 802.1X EAP (lub ustaleniu PSK/SAE PMK) **EAPOL-Key 4-Way Handshake** udowadnia, że zarówno AP, jak i klient znają **PMK**, *nigdy nie przesyłając go przez powietrze*, wyprowadza świeży **PTK** (Pairwise Transient Key) i instaluje **GTK** (Group Temporal Key) dla ruchu broadcast/multicast. W Wiresharku (`eapol`) brakujące lub powtarzające się komunikaty natychmiast wskazują złe hasło, dropy RF, błędny replay counter lub defekt zegara/sterownika.',
      keyConcepts: [
        {
          term: 'Dokładne role M1–M4 i pola kryptograficzne',
          detail: '**M1 (AP -> STA)**: `ANonce` + Replay Counter `N` (nieszyfrowane, bez MIC). **M2 (STA -> AP)**: `SNonce` + `RSN IE` + **`MIC`** + Replay `N`. **M3 (AP -> STA)**: `ANonce` + `RSN IE` + zaszyfrowany **`GTK`** + **`MIC`** + Replay `N+1`. **M4 (STA -> AP)**: `MIC` + Replay `N+1` (bez Nonce, potwierdza instalację PTK/GTK!).'
        },
        {
          term: 'Zły PSK vs sygnatura straty w RF',
          detail: 'Przy **złym PSK** przychodzi M1, klient odpowiada M2 (podpisane błędnym PTK -> zły MIC), więc AP **nigdy nie wysyła M3**, powtarza M1 ~3–4 razy i zrywa połączenie z **Reason 15 (4-Way Handshake Timeout)**. Przy **utracie w RF** ramki M2/M3/M4 wyraźnie powtarzają się w Radiotap z `wlan.fc.retry == 1` lub znikają w powietrzu!'
        },
        {
          term: 'Wymagania i pułapki deszyfrowania w Wiresharku',
          detail: 'Aby odszyfrować ramki danych WPA2-PSK w Wiresharku, MUSISZ złapać **wszystkie 4 (minimum M1–M2/M3) ramki dokładnie tej sesji** ORAZ podać `wpa-pwd` (`<passphrase>:<SSID>`). Deszyfrowanie po cichu zawodzi, jeśli zabrakło M1 (`ANonce`), nie zgadza się wielkość liter SSID lub przechwyciłeś **WPA3-SAE / 802.1X Enterprise** bez PMK/keylog sesji!'
        }
      ],
      architectureDetails: [
        'Sprawdzaj **monotonicznie rosnący Replay Counter**: M1 i M2 dzielą Replay Counter `R`; M3 i M4 dzielą `R+1`. Retransmisje M1 poza kolejnością na zatłoczonym kanale sprawiają, że klienci odrzucają niezgodne liczniki powtórzeń i kręcą się do timeoutu Reason 15.',
        'Porównuj **RSN IE z M2 vs Assoc Req**: AP sprawdza równość bit po bicie, aby zablokować ataki downgrade. Dowolna rozbieżność wyzwala natychmiastowe zerwanie z **Reason 17 (`IE_IN_4WAY_DIFFERS`)**.',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIGDY nie wklejaj produkcyjnych haseł Wi-Fi PSK ani sekretów RADIUS do publicznych/internetowych analizatorów pcap ani nieszyfrowanych zgłoszeń! Wykonuj wszelkie deszyfrowanie offline na autoryzowanych odizolowanych stacjach z zanonimizowanymi śladami labowymi.',
        'Deterministyczne wycofanie: zmiany ustawień Wiresharka (`Edit -> Preferences -> Protocols -> IEEE 802.11 -> Decryption keys`) są wyłącznie lokalne; usuń tymczasowe wpisy PSK z profilu Wiresharka zaraz po zamknięciu sprawy.'
      ],
      cliTitles: [
        'Symulowany ślad 4-etapowego handshake EAPOL M1–M4 (syntetyczny lab)',
        'Filtry wyświetlania Wireshark 4.x dla EAPOL i handshake 802.1X'
      ],
      expected:
        'Simulated evidence (Device tested: 0): poprawny ślad pokazuje `M1 (R=1, MIC=0)` -> `M2 (R=1, MIC=1)` -> `M3 (R=2, MIC=1, Install=1)` -> `M4 (R=2, MIC=1, Secure=1)`. Ślad błędny pokazuje powtarzane `M1 -> M2` bez `M3` zakończone `Deauth Reason 15`, wskazując niezgodność PSK/MIC.',
      comparisonTable: {
        title: 'Skrócona referencja 4-Way Handshake EAPOL (WPA2/WPA3)',
        headers: ['Komunikat', 'Kierunek', 'Kluczowy Nonce', 'MIC ustawiony?', 'Ważne pole / pułapka'],
        rows: [
          ['**M1**', 'AP -> STA', '`ANonce`', 'Nie', 'Jeśli brakuje w pcap, Wireshark nie wyliczy PTK!'],
          ['**M2**', 'STA -> AP', '`SNonce`', 'Tak', 'Błędny PSK psuje walidację MIC na AP -> brak M3'],
          ['**M3**', 'AP -> STA', '`ANonce`', 'Tak', 'Dostarcza zaszyfrowany `GTK` (+ `IGTK` przy włączonym PMF)'],
          ['**M4**', 'STA -> AP', 'Brak', 'Tak', 'Potwierdza instalację PTK/GTK; `Secure=1`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Użytkownik wpisuje hasło, Wi-Fi kręci się na „Connecting...” i odpada; Wireshark pokazuje powtarzane M1 i M2 bez ani jednego M3',
          causes: [
            'Błędnie wpisany PSK na kliencie (zły MIC obliczony w M2).',
            'Błąd AP/WLC lub sprzętowego offloadu psujący obliczenie MIC.'
          ],
          resolution: [
            'Najpierw potwierdź dokładny PSK na urządzeniu testowym; sprawdź przyrosty `Replay Counter` oraz zgodność `RSN IE` między Assoc Req a M2.'
          ]
        },
        {
          symptom: 'Inżynier wpisał poprawny `passphrase:SSID` w Wiresharku, a wszystkie ramki danych nadal są zaszyfrowane (`Data` zamiast `IPv4`/`TCP`)',
          causes: [
            'Ślad pominął `M1` (`ANonce`) lub `M2` (`SNonce`), bo przechwytywanie ruszyło po podłączeniu klienta.',
            'Sieć używa **WPA3-SAE** lub **802.1X Enterprise** (dynamiczny PMK per sesja — sam PSK nie odszyfruje!).'
          ],
          resolution: [
            'Wyłącz i włącz Wi-Fi na autoryzowanym urządzeniu testowym podczas nagrywania, aby złapać świeże M1–M4; dla Enterprise 802.1X lub SAE wymagany jest PMK sesji albo odszyfrowany span po stronie kabla/kontrolera.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w Wiresharku widać M1 -> M2 -> M1 -> M2 -> Deauth (Reason 15), gdy ktoś wpisze złe hasło Wi-Fi?',
          a: 'B1-B2: AP nigdy nie akceptuje M2 z powodu nieudanego sprawdzenia hasła (MIC), więc ponawia M1 aż do rezygnacji. Szczegół Senior: Klient nie wysyła PSK — wylicza PTK z błędnego hasła i podpisuje M2 złym MIC. AP po cichu odrzuca M2 (nie wysyła M3), ponawia M1 do limitu prób i zamyka sesję kodem **Reason Code 15 (4-Way Handshake Timeout)**.',
          difficulty: 'Senior'
        },
        {
          q: 'Który komunikat w 4-Way Handshake EAPOL dostarcza Group Temporal Key (GTK) i dlaczego jest zaszyfrowany?',
          a: 'B1-B2: Komunikat 3 wysyła klucz grupowy chroniony nowym kluczem sesyjnym. Szczegół Senior: **M3 (AP -> STA)** przenosi zaszyfrowany **GTK** (oraz **IGTK** do ochrony broadcast/multicast ramek zarządzania przy 802.11w/PMF) wewnątrz Key Data zaszyfrowanego częścią **KEK** nowo wyprowadzonego **PTK**.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nawet przy wpisaniu dokładnego poprawnego WPA2-PSK w Wiresharku przechwycone ramki mogą nadal nie dać się odszyfrować?',
          a: 'B1-B2: Ponieważ brakuje początku handshake, źle wpisano SSID albo nagrano nowszy protokół WPA3/802.1X. Szczegół Senior: Wireshark potrzebuje `(PSK + dokładny SSID)` -> `PMK` + nagranych `(ANonce, SNonce, AP MAC, STA MAC)` z M1–M4 *tej samej* sesji do wyliczenia PTK. Brak M1/M2, różna wielkość liter SSID albo **802.1X / WPA3-SAE** uniemożliwiają pasywne deszyfrowanie z PSK.',
          difficulty: 'Principal'
        },
        {
          q: 'Co wyzwala `Reason Code 17` tuż po M2 w 4-Way Handshake?',
          a: 'B1-B2: Ustawienia bezpieczeństwa wysłane przez klienta w M2 nie pasowały do wcześniejszych z asocjacji. Szczegół Senior: IEEE 802.11 Reason Code 17 (`IE_IN_4WAY_DIFFERS`) odpala się, gdy element RSN/WPA w M2 (lub M3) różni się od Beacon, Probe Response lub (Re)Association Request — chroniąc przed atakami downgrade / man-in-the-middle.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dekodowanie M1–M4 i diagnoza błędnego PSK vs strat w RF',
        objectives: [
          'Rozróżnij role MIC/Replay/GTK w M1–M4',
          'Wyjaśnij wymagania pasywnego deszyfrowania w Wiresharku',
          'Rozpoznaj wyzwalacze Reason 15 vs Reason 17'
        ],
        steps: [
          'Prześledź wartości Replay Counter `1 -> 1 -> 2 -> 2` przez M1–M4 i wyjaśnij, co się dzieje przy utracie M2 na zatłoczonym kanale.',
          'Porównaj wzorzec błędnego PSK `M1/M2/M1/M2` ze wzorcem utraty RF `M1/M2/M3/M3(retry)`.',
          'Potwierdź zasadę higieny prywatności: nigdy nie wgrywaj prawdziwych firmowych PSK ani niezredagowanych pcap do zewnętrznych narzędzi WWW.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. wifi-pcap-reason-status-codes
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-reason-status-codes',
    {
      title: 'Декодування кодів Reason і Status IEEE 802.11 (1, 2, 3, 4, 7, 8, 15, 17, 34, 47, 53)',
      designBrief:
        'Усунути здогадки при аналізі Deauth, Disassoc, Auth і відмов Association, точно розрізняючи **Reason Codes** (кадри розриву) від **Status Codes** (відмови на запити) для кодів `1, 2, 3, 4, 7, 8, 15, 17, 34, 47 і 53` згідно з IEEE 802.11.',
      overview:
        'Одна з найдорожчих помилок на співбесідах і під час діагностики — **плутати 802.11 Reason Codes зі Status Codes**: код **17** означає дві абсолютно різні речі залежно від того, чи лежить він у **Deauth/Disassoc** (`wlan.fixed.reason_code`), чи в **Association Response** (`wlan.fixed.status_code`)! Так само код **53** у Reassociation Response (`Status 53 = INVALID_PMKID`) виявляє дефект кешу ключів роумінгу — зовсім не те саме, що Reason 53 у mesh 802.11s.',
      keyConcepts: [
        {
          term: 'Reason Code проти Status Code (правило контексту кадру)',
          detail: '**Reason Codes** (`wlan.fixed.reason_code`) пояснюють, *чому завершилося наявне з’єднання*, усередині кадрів **Deauthentication (`0x0c`)** або **Disassociation (`0x0a`)**. **Status Codes** (`wlan.fixed.status_code`) пояснюють, *чи успішний запит*, усередині **Authentication (`0x0b`)** або **(Re)Association Response (`0x01`/`0x03`)**.'
        },
        {
          term: 'Головні коди інцидентів (напрямок має значення!)',
          detail: 'Хто *надіслав* кадр, важить так само, як і код: **Reason 3 або 8** *від клієнта* = нормальний вихід/роумінг/сон клієнта. **Reason 3 або 8**, *якими засипають від підробленого MAC AP* = підозріла deauth-атака! **Reason 34** = надлишок кадрів без ACK (поганий RF/завади).'
        },
        {
          term: 'Пастка подвійного значення: коди 17, 47 і 53',
          detail: 'Завжди СПЕРШУ читайте підтип кадру: **Reason 17** (`IE_IN_4WAY_DIFFERS`) проти **Status 17** (`AP_UNABLE_TO_HANDLE_NEW_STA` / максимум AID!). **Reason 47** (розрив QoS/DLS/зовнішнього сервісу) проти **Status 47** (`TS_NOT_CREATED`). **Status 53** (`INVALID_PMKID` збій роумінгу) проти **Reason 53** (`MESH_PEERING_CANCELLED`).'
        }
      ],
      architectureDetails: [
        'Завжди фіксуйте у тікетах **трійку полів** для кожної події відключення: `(Підтип кадру, Напрямок Src->Dst, Точний код + Dec/Hex)`. Написати «помилка 17» без уточнення Reason проти Status — це відправити колег хибним слідом.',
        'Співставляйте коди причин Wireshark із `show wireless stats client delete reasons` на Catalyst 9800 — зауважте, що Cisco поєднує стандартні коди IEEE 802.11 *і* внутрішні причини видалення WLC (наприклад, idle timeout, admin reset, mobility handoff).',
        'Передумова та попередження про ризики: НЕ трактуйте поодинокі клієнтські кадри `Reason 3` / `Reason 8` як атаки безпеки та не вмикайте агресивний автоконтеймент WIPS проти здорових користувачів у роумінгу! Завжди спершу встановіть базову частоту та перевірте аномалії `Src MAC` + `Radiotap RSSI`.',
        'Детермінований відкат: суто пасивний розбір пакетів/логів не несе жодного ризику для продакшену; архівуйте декодовані зведені таблиці з синтетичними або анонімізованими MAC при документуванні оглядів інцидентів.'
      ],
      cliTitles: [
        'Симульовані приклади кодів Reason / Status (синтетична лабораторна траса)',
        'Фільтри відображення Wireshark 4.x для тріажу кодів Reason і Status'
      ],
      expected:
        'Simulated evidence (Device tested: 0): фільтр `wlan.fixed.status_code != 0` чисто відокремлює `Status 17` (ліміт клієнтів) і `Status 53` (промах PMKID у роумінгу) від `Reason 15` (тайм-аут 4-way) і `Reason 34` (RF-дроп через низький ACK), запобігаючи хибним діагнозам між командами.',
      comparisonTable: {
        title: 'Точна довідка IEEE 802.11: коди 1, 2, 3, 4, 7, 8, 15, 17, 34, 47, 53',
        headers: ['Код', 'Якщо Reason Code (Deauth/Disassoc)', 'Якщо Status Code (Auth/Assoc/Reassoc Resp)', 'Перша дія'],
        rows: [
          ['**1**', 'Unspecified reason', 'Unspecified failure', 'Перевірте суміжні логи WLC/ISE/клієнта'],
          ['**2**', 'Previous authentication no longer valid', 'Контекст Auth/Reassoc застарів/невалідний', 'Перевірте синхронізацію роумінгу, PMF або спуфінг auth'],
          ['**3**', 'Deauth — відправник STA залишає IBSS/ESS', '(Зазвичай контекст Reason)', 'Норма якщо Client->AP; перевірте флуд при спуфінгу'],
          ['**4**', 'Disassociated due to inactivity', '(Зазвичай контекст Reason)', 'Перевірте сон клієнта, DTIM та `idle-timeout`'],
          ['**7**', 'Class 3 (data) frame from non-associated STA', '(Зазвичай контекст Reason)', 'Клієнт пропустив роумінг/deauth або AP ребутнулася'],
          ['**8**', 'Disassoc — відправник STA залишає BSS', '(Зазвичай контекст Reason)', 'Нормальний роумінг/вихід від клієнта'],
          ['**15**', '4-Way Handshake timeout', 'Auth challenge failure (старий WEP)', 'Перевірте PSK/MIC (цикл M1/M2) або втрати в RF'],
          ['**17**', 'IE in 4-Way differs from Assoc/Beacon', 'AP unable to handle additional STAs (заповнено!)', 'Перевірте RSN IE (Reason) проти ліміту/AID (Status)'],
          ['**34**', 'Disassoc — надлишок кадрів без ACK (LOW_ACK)', 'QoS unspecified (рідко)', 'Перевірте SNR, retries, завади, прихований вузол'],
          ['**47**', 'Запит розриву TS/сервісу / зовнішній запит', '`TS_NOT_CREATED` (WMM/QoS TS не створено)', 'Аудит WMM Admission Control / ємності дзвінків'],
          ['**53**', '`MESH_PEERING_CANCELLED` (802.11s mesh)', '`INVALID_PMKID` (невідповідність кешу роумінгу!)', 'Перевірте синхронізацію OKC/11r/PMK (Status 53)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Високощільний лекторій раптово перестає пускати нових відвідувачів у Wi-Fi, тоді як уже підключені залишаються онлайн',
          causes: [
            'Радіомодуль AP досяг налаштованого ліміту клієнтів або вичерпав Association ID, повертаючи **`Status Code 17`**.'
          ],
          resolution: [
            'Перевірте `wlan.fixed.status_code == 17` у трасі та кількість клієнтів на радіо в `show ap dot11 5ghz summary`; додайте ємність AP / підналаштуйте потужність і розмір комірки RRM / увімкніть розвантаження на 6 GHz.'
          ]
        },
        {
          symptom: 'Складські сканери логують сплески **`Reason Code 7`** (`CLASS3_FRAME_FROM_NONASSOC_STA`) із подальшими короткими розривами',
          causes: [
            'AP перезавантажилася, WLC скинув стан клієнта або сканер продовжив слати зашифровані дані після видалення його асоціації за таймером сну/простою.'
          ],
          resolution: [
            'Перевірте аптайм AP (`show ap uptime`) і `idle-timeout` у Policy Profile; співставте з циклами сну й пробудження сканерів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому фраза «я бачив код 17 у pcap» неоднозначна без зазначення типу кадру?',
          a: 'B1-B2: Тому що код 17 означає абсолютно різні речі в кадрі розриву та у відповіді на асоціацію. Деталі Senior: **Reason Code 17** (Deauth/Disassoc) означає **`IE_IN_4WAY_DIFFERS`** (невідповідність або підміна елемента безпеки під час 4-стороннього рукостискання). **Status Code 17** (Association Response) означає **`AP_UNABLE_TO_HANDLE_NEW_STA`** (ліміт клієнтів AP або вичерпання AID).',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між `Reason Code 3` і `Reason Code 8` під час звичайного корпоративного роумінгу?',
          a: 'B1-B2: Обидва зазвичай означають, що клієнт ввічливо йде — Reason 3 знімає й автентифікацію (вихід з ESS), а Reason 8 лише розриває асоціацію з одним BSS. Деталі Senior: Коли надсилається **Client -> AP**, `Reason 3` (`DEAUTH_LEAVING`) завершує Auth+Assoc (вимкнення Wi-Fi або вихід із мережі); `Reason 8` (`DISASSOC_STA_HAS_LEFT`) скидає Association зі старим BSS під час нормального роумінгу. Напрямок критичний: флуд *від* MAC AP вказує на можливий спуфінг або скидання з боку WLC.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка реальна проблема RF запускає **`Reason Code 34` (`DISASSOC_LOW_ACK`)**?',
          a: 'B1-B2: Клієнт перестав відповідати на пакети, зазвичай через слабкий сигнал або сильні завади. Деталі Senior: Коли AP надсилає послідовні unicast-кадри без отримання 802.11 ACK (високий шум, прихований вузол, липкий клієнт поза зоною або асиметрія потужності), драйвер/AP досягає порогу повторних спроб і надсилає `Disassoc Reason 34`, щоб очистити мертве з’єднання.',
          difficulty: 'Senior'
        },
        {
          q: 'Що викликає **`Reason Code 7` (`CLASS3_FRAME_FROM_NONASSOC_STA`)** під час захоплення Wi-Fi трафіку?',
          a: 'B1-B2: Пристрій спробував передати дані до завершення підключення або після того, як AP про нього забула. Деталі Senior: Кадри Class 3 (дані/QoS-дані) вимагають активного запису State 3 (Authenticated + Associated). Reason 7 спрацьовує, коли клієнт прокидається зі сну після видалення запису на AP (`Reason 4`), після тихого ребута AP або під час станів гонки при асиметричному роумінгу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Швидке тренування тріажу кодів Reason проти Status',
        objectives: [
          'Відрізняти `wlan.fixed.reason_code` від `wlan.fixed.status_code`',
          'Точно діагностувати всі 11 ключових кодів (1–53)',
          'Перевіряти напрямок кадру перед оголошенням інцидентів безпеки'
        ],
        steps: [
          'Напишіть окремі фільтри Wireshark, які ловлять `Status 17` проти `Reason 17` без хибних перехресних збігів.',
          'Поясніть, чому `Status 53` у `Reassociation Response` одразу спрямовує увагу на синхронізацію Mobility/OKC/PMK замість потужності RF.',
          'Змоделюйте послідовність `Reason 4` -> `Reason 7`, коли сплячий сканер штрихкодів прокидається після завершення `idle-timeout` на AP.'
        ]
      }
    },
    {
      title: 'Dekodowanie kodów Reason i Status IEEE 802.11 (1, 2, 3, 4, 7, 8, 15, 17, 34, 47, 53)',
      designBrief:
        'Wyeliminuj zgadywanie w analizie Deauth, Disassoc, Auth i odrzuceń Association, precyzyjnie odróżniając **Reason Codes** (ramki zerwania) od **Status Codes** (odmowy żądań) dla kodów `1, 2, 3, 4, 7, 8, 15, 17, 34, 47 i 53` według IEEE 802.11.',
      overview:
        'Jednym z najkosztowniejszych błędów na rozmowach i podczas diagnozy jest **mylenie kodów Reason ze Status w 802.11**: kod **17** oznacza dwie zupełnie różne rzeczy zależnie od tego, czy siedzi w ramce **Deauth/Disassoc** (`wlan.fixed.reason_code`), czy w **Association Response** (`wlan.fixed.status_code`)! Podobnie kod **53** w Reassociation Response (`Status 53 = INVALID_PMKID`) obnaża błąd cache kluczy roamingu — coś zupełnie innego niż Reason 53 w mesh 802.11s.',
      keyConcepts: [
        {
          term: 'Reason Code vs Status Code (zasada kontekstu ramki)',
          detail: '**Reason Codes** (`wlan.fixed.reason_code`) wyjaśniają, *dlaczego istniejące połączenie się zakończyło*, w ramkach **Deauthentication (`0x0c`)** lub **Disassociation (`0x0a`)**. **Status Codes** (`wlan.fixed.status_code`) wyjaśniają, *czy żądanie się powiodło*, w ramkach **Authentication (`0x0b`)** lub **(Re)Association Response (`0x01`/`0x03`)**.'
        },
        {
          term: 'Najważniejsze kody incydentów (kierunek ma znaczenie!)',
          detail: 'To, kto *wysłał* ramkę, jest równie ważne jak sam kod: **Reason 3 lub 8** *od klienta* = normalne wyjście/roaming/uśpienie klienta. **Reason 3 lub 8** *masowo zalewające z podrobionego MAC AP* = podejrzany atak deauth! **Reason 34** = nadmiar niepotwierdzonych ACK ramek (słaby RF/zakłócenia).'
        },
        {
          term: 'Pułapka podwójnego znaczenia: kody 17, 47 i 53',
          detail: 'Zawsze NAJPIERW sprawdzaj podtyp ramki: **Reason 17** (`IE_IN_4WAY_DIFFERS`) vs **Status 17** (`AP_UNABLE_TO_HANDLE_NEW_STA` / pełny AID!). **Reason 47** (zerwanie QoS/DLS/usługi zewnętrznej) vs **Status 47** (`TS_NOT_CREATED`). **Status 53** (`INVALID_PMKID` błąd roamingu) vs **Reason 53** (`MESH_PEERING_CANCELLED`).'
        }
      ],
      architectureDetails: [
        'Zawsze zapisuj w zgłoszeniach **trzy pola** dla każdego rozłączenia: `(Podtyp ramki, Kierunek Src->Dst, Dokładny kod + Dec/Hex)`. Samo „błąd 17” bez podania Reason vs Status wysyła innych inżynierów w ślepą uliczkę.',
        'Koreluj kody przyczyn z Wiresharka z `show wireless stats client delete reasons` na Catalyst 9800 — pamiętaj, że Cisco mapuje standardowe kody IEEE 802.11 *plus* wewnętrzne powody usunięcia WLC (np. idle timeout, admin reset, mobility handoff).',
        'Warunek wstępny i ostrzeżenie o ryzyku: NIE traktuj pojedynczych klienckich ramek `Reason 3` / `Reason 8` jako ataków ani nie włączaj agresywnego WIPS auto-containment wobec normalnie roamingujących użytkowników! Zawsze ustal najpierw bazową częstotliwość oraz sprawdź anomalie `Src MAC` + `Radiotap RSSI`.',
        'Deterministyczne wycofanie: analiza wyłącznie pasywna pakietów/logów niesie zerowe ryzyko produkcyjne; archiwizuj zdekodowane tabele z syntetycznymi lub zanonimizowanymi MAC w dokumentacji post-incident.'
      ],
      cliTitles: [
        'Symulowane przykłady kodów Reason / Status (syntetyczny ślad labowy)',
        'Filtry wyświetlania Wireshark 4.x do diagnozy kodów Reason i Status'
      ],
      expected:
        'Simulated evidence (Device tested: 0): filtr `wlan.fixed.status_code != 0` czysto oddziela `Status 17` (limit pojemności AP) i `Status 53` (brak PMKID w roamingu) od `Reason 15` (timeout 4-way) i `Reason 34` (drop RF z powodu niskiego ACK) — eliminując błędną diagnozę między zespołami.',
      comparisonTable: {
        title: 'Dokładna referencja IEEE 802.11: kody 1, 2, 3, 4, 7, 8, 15, 17, 34, 47, 53',
        headers: ['Kod', 'Jeśli Reason Code (Deauth/Disassoc)', 'Jeśli Status Code (Auth/Assoc/Reassoc Resp)', 'Pierwsze działanie'],
        rows: [
          ['**1**', 'Unspecified reason', 'Unspecified failure', 'Sprawdź sąsiednie logi WLC/ISE/klienta'],
          ['**2**', 'Previous authentication no longer valid', 'Kontekst Auth/Reassoc wygasł/nieprawidłowy', 'Sprawdź synchronizację roamingu, PMF lub spoofing auth'],
          ['**3**', 'Deauth — nadawca STA opuszcza IBSS/ESS', '(Zwykle kontekst Reason)', 'Norma przy Client->AP; sprawdź flood przy spoofingu'],
          ['**4**', 'Disassociated due to inactivity', '(Zwykle kontekst Reason)', 'Sprawdź uśpienie klienta, DTIM i `idle-timeout`'],
          ['**7**', 'Class 3 (data) frame from non-associated STA', '(Zwykle kontekst Reason)', 'Klient przegapił roam/deauth albo AP się zrestartował'],
          ['**8**', 'Disassoc — nadawca STA opuszcza BSS', '(Zwykle kontekst Reason)', 'Normalny roaming/wyjście wysłane przez klienta'],
          ['**15**', '4-Way Handshake timeout', 'Auth challenge failure (stary WEP)', 'Sprawdź PSK/MIC (pętla M1/M2) lub straty w RF'],
          ['**17**', 'IE in 4-Way differs from Assoc/Beacon', 'AP unable to handle additional STAs (pełny!)', 'Sprawdź RSN IE (Reason) vs limit/AID (Status)'],
          ['**34**', 'Disassoc — nadmiar ramek bez ACK (LOW_ACK)', 'QoS unspecified (rzadko)', 'Sprawdź SNR, retries, zakłócenia, ukryty węzeł'],
          ['**47**', 'Żądane zerwanie TS/usługi / żądanie zewnętrzne', '`TS_NOT_CREATED` (nie utworzono WMM/QoS TS)', 'Audyt WMM Admission Control / pojemności rozmów'],
          ['**53**', '`MESH_PEERING_CANCELLED` (802.11s mesh)', '`INVALID_PMKID` (niezgodny cache roamingu!)', 'Sprawdź synchronizację OKC/11r/PMK (Status 53)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Gęsta aula wykładowa nagle blokuje dołączanie nowych uczestników do Wi-Fi, podczas gdy obecni pozostają online',
          causes: [
            'Radio AP osiągnęło skonfigurowany limit klientów lub wyczerpało Association ID, zwracając **`Status Code 17`**.'
          ],
          resolution: [
            'Sprawdź `wlan.fixed.status_code == 17` w śladzie oraz liczbę klientów per radio w `show ap dot11 5ghz summary`; dodaj pojemność AP / dostrój moc i rozmiar komórki RRM / włącz odciążanie do 6 GHz.'
          ]
        },
        {
          symptom: 'Skanery magazynowe logują serie **`Reason Code 7`** (`CLASS3_FRAME_FROM_NONASSOC_STA`) z krótkimi rozłączeniami',
          causes: [
            'AP zrestartował się, WLC wyczyścił stan klienta albo skaner dalej wysyłał zaszyfrowane dane po wygaśnięciu wpisu asocjacji (power-save / timer bezczynności).'
          ],
          resolution: [
            'Sprawdź uptime AP (`show ap uptime`) oraz `idle-timeout` w Policy Profile; skoreluj z cyklami wybudzania skanerów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego powiedzenie „widziałem kod 17 w pcapie” jest dwuznaczne bez podania typu ramki?',
          a: 'B1-B2: Ponieważ kod 17 znaczy zupełnie coś innego w ramce rozłączenia niż w odpowiedzi na asocjację. Szczegół Senior: **Reason Code 17** (Deauth/Disassoc) oznacza **`IE_IN_4WAY_DIFFERS`** (niezgodność/manipulację elementu bezpieczeństwa w 4-way handshake). **Status Code 17** (Association Response) oznacza **`AP_UNABLE_TO_HANDLE_NEW_STA`** (limit klientów AP lub wyczerpanie AID).',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między `Reason Code 3` a `Reason Code 8` w normalnym roamingu enterprise?',
          a: 'B1-B2: Oba zwykle oznaczają uprzejme wyjście klienta — Reason 3 kończy również autoryzację (wyjście z ESS), a Reason 8 rozłącza asocjację z jednym BSS. Szczegół Senior: Wysłane **Client -> AP**: `Reason 3` (`DEAUTH_LEAVING`) kończy Auth+Assoc (wyłączenie Wi-Fi lub opuszczenie sieci); `Reason 8` (`DISASSOC_STA_HAS_LEFT`) kończy Association ze starym BSS przy zwykłym roamingu. Kierunek jest kluczowy — flood *z* MAC AP sugeruje spoofing lub wymuszenie WLC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki rzeczywisty problem RF wyzwala **`Reason Code 34` (`DISASSOC_LOW_ACK`)**?',
          a: 'B1-B2: Klient przestał odpowiadać na pakiety, zwykle przez słaby sygnał lub silne zakłócenia. Szczegół Senior: Gdy AP wysyła kolejne ramki unicast bez otrzymania ACK 802.11 (wysoki szum, ukryty węzeł, lepki klient poza zasięgiem albo asymetria mocy), sterownik/AP przekracza próg ponowień i wysyła `Disassoc Reason 34`, aby zamknąć martwy link.',
          difficulty: 'Senior'
        },
        {
          q: 'Co powoduje **`Reason Code 7` (`CLASS3_FRAME_FROM_NONASSOC_STA`)** w przechwyconym ruchu Wi-Fi?',
          a: 'B1-B2: Urządzenie próbowało wysłać dane przed ukończeniem dołączania albo po tym, jak AP o nim zapomniał. Szczegół Senior: Ramki Class 3 (dane/QoS) wymagają aktywnego wpisu State 3 (Authenticated + Associated). Reason 7 pojawia się, gdy klient budzi się z uśpienia po usunięciu wpisu na AP (`Reason 4`), po cichym restarcie AP lub podczas wyścigu przy asymetrycznym roamingu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Szybkie ćwiczenie kodów Reason vs Status',
        objectives: [
          'Odróżniaj `wlan.fixed.reason_code` od `wlan.fixed.status_code`',
          'Poprawnie diagnozuj wszystkie 11 kluczowych kodów (1–53)',
          'Sprawdzaj kierunek ramki przed zgłaszaniem incydentów bezpieczeństwa'
        ],
        steps: [
          'Napisz osobne filtry Wireshark łapiące `Status 17` vs `Reason 17` bez fałszywych trafień krzyżowych.',
          'Wyjaśnij, dlaczego `Status 53` w `Reassociation Response` natychmiast kieruje uwagę na synchronizację Mobility/OKC/PMK zamiast mocy RF.',
          'Zmapuj sekwencję `Reason 4` -> `Reason 7` występującą po wybudzeniu śpiącego skanera kodów po przekroczeniu `idle-timeout` AP.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. wifi-pcap-radiotap-retry-rssi
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-radiotap-retry-rssi',
    {
      title: 'Метадані Radiotap, RSSI, Data Rate, MCS, Retries (`wlan.fc.retry == 1`) і межі захоплення',
      designBrief:
        'Коректно інтерпретувати заголовки Radiotap у Wireshark — сигнал dBm, шум, частоту каналу, PHY data rate, індекс MCS, просторові потоки та `wlan.fc.retry == 1` — уникаючи класичних спотворень адаптера (хибна точка спостереження, пропущені ACK, некалібрований RSSI).',
      overview:
        'Кожен пакет 802.11 у режимі monitor mode починається з **псевдозаголовка Radiotap**, який локально додає **адаптер захоплення**, а НЕ передає по повітрю! Він показує, як *саме сніфер* почув кадр: **dBm Antenna Signal**, **Data Rate / MCS / Bandwidth / Guard Interval**, **Channel Frequency** та 802.11 MAC-прапорець **`Retry` (`wlan.fc.retry == 1`)**. Невірне тлумачення точки спостереження Radiotap (наприклад, твердження «-52 dBm означає, що AP почула клієнта на -52 dBm») — одна з найпоширеніших аналітичних помилок у безпроводовій інженерії.',
      keyConcepts: [
        {
          term: 'Radiotap — це локальні метадані спостерігача!',
          detail: 'Якщо сніфер стоїть за 1 метр від клієнта і за 25 метрів від AP, він чує клієнта на `-42 dBm`, а AP — на `-78 dBm`, навіть якщо *сама AP* насправді чує клієнта на `-78 dBm`! **Ставте сніфер ближче до приймача, який оцінюєте** (зазвичай біля AP для перевірки uplink клієнта або біля клієнта для downlink).'
        },
        {
          term: 'Застереження до точного відсотка Retries',
          detail: '`wlan.fc.retry == 1` рахує кадри з установленим бітом MAC Retry. Завжди виключайте кадри Control/Beacon (або рахуйте коефіцієнт retry суворо на unicast Data/Mgmt по кожному напрямку!). Також зважайте на **адаптери, що не декодують high-MCS/4x4 MIMO/MU-MIMO** — сніфер 2x2 фізично не здатен розібрати кадри 3- чи 4-го потоків, створюючи фантомні «втрачені пакети»!'
        },
        {
          term: 'PHY-поля Wireshark (`radiotap.*` / `wlan_radio.*`)',
          detail: 'У Wireshark 4.x перевіряйте **`radiotap.dbm_antsignal`** (RSSI), **`radiotap.datarate`** (старий Mbps), **`radiotap.he.*`** / **`radiotap.vht.*`** / **`radiotap.mcs.*`** (802.11ax/ac/n MCS і BW) та **`wlan_radio.data_rate`** / **`wlan_radio.duration`** для обчисленого ефірного часу.'
        }
      ],
      architectureDetails: [
        'Завжди записуйте **модель адаптера, кількість просторових потоків і точне фізичне розташування** у README кожної траси. USB-донгл 2x2, що слухає розмову між 4x4 Catalyst 9136 <-> 3x3 MacBook Pro, *тихо* втрачає кадри понад 2 потоки.',
        'Дивіться на **підказки асиметрії потужності** у розбитті `wlan.fc.retry == 1`: високі retries **AP -> Client** проти низьких **Client -> AP** часто вказують на завади біля *клієнта* або втрату AP клієнтських ACK; високі retries **Client -> AP** свідчать про шум біля AP, слабкий Tx клієнта або прихований вузол біля AP.',
        'Передумова та попередження про ризики: ніколи не калібруйте гарантії RF-покриття чи штрафи SLA виключно за показником `radiotap.dbm_antsignal` некаліброваного USB Wi-Fi донгла — споживчі донгли часто плавають на +/- 4–8 dB залежно від каналу й орієнтації антени.',
        'Детермінований відкат: суто пасивний аналіз має нульовий ризик для RF; якщо для віддаленого захоплення ви переводите AP Catalyst у Sniffer Mode, зафіксуйте команду й час повернення до режиму Local/Flex.'
      ],
      cliTitles: [
        'Симульована таблиця спрямованості Radiotap і Retries (синтетична лаба)',
        'Фільтри відображення Wireshark 4.x для Radiotap, MCS і Retries'
      ],
      expected:
        'Simulated evidence (Device tested: 0): розбиття retries по напрямках показує `Client -> AP`, застряглий на `HE MCS 1` із сильними `retry == 1`, тоді як `AP -> Client` чисто передає на `HE MCS 7` — вказуючи на завади в uplink або асиметрію потужності (за припущення, що спостерігач сидить біля клієнта; перевірте біля AP перед висновком).',
      comparisonTable: {
        title: 'Типові обмеження Radiotap і адаптерів захоплення',
        headers: ['Пастка / артефакт', 'Як це виглядає у Wireshark', 'Чому так стається', 'Правильне пом’якшення'],
        rows: [
          ['Викривлення точки спостерігача', 'Клієнт показує `-42 dBm`, але нескінченно повторює', 'Сніфер сидить біля клієнта, далеко від AP', 'Захоплюйте біля AP (або одночасно з обох кінців)'],
          ['Сліпота до просторових потоків', 'Номери seq «стрибають»; видно лише ACK', 'Сніфер 2x2 не декодує кадри 3x3 / 4x4 MIMO', 'Узгодьте MIMO сніфера або використовуйте AP Sniffer Mode'],
          ['Хибний відсутній ACK', 'AP шле дані, ACK не видно взагалі', 'Малопотужний ACK не долетів до далекого сніфера', 'Перевіряйте біт retry на наступному кадрі, не довіряйте відсутності ACK'],
          ['Некалібрований дрейф RSSI', 'Донгл показує на 6 dB нижче за Ekahau/AP', 'Апаратний/драйверний зсув залежить від діапазону й каналу', 'Використовуйте RSSI відносно, не заявляйте абсолютні специфікації']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wireshark показує, що AP надсилає кадри Data з **нулем кадрів 802.11 ACK** у всій трасі, але завантаження клієнта завершується на 250 Mbps',
          causes: [
            'Сніфер пропустив кадри ACK через провал антени/відстань, або агрегація Block-ACK (`802.11n/ac/ax`) замінила поодинокі ACK, або невідповідність просторових потоків.'
          ],
          resolution: [
            'Перевірте, чи наступні кадри збільшують номери послідовності з `wlan.fc.retry == 0` — нуль повторних передач математично доводить, що ACK успішно дійшли по повітрю, навіть якщо сніфер їх не почув!'
          ]
        },
        {
          symptom: 'Відсоток retry ноутбука становить 52% під час 10-секундного захоплення Wireshark, хоча користувач не відчуває проблем зі швидкістю',
          causes: [
            'Фільтр захопив шумні broadcast/probe кадри від далеких сусідніх AP або фоновий шум каналу поза BSS клієнта.'
          ],
          resolution: [
            'Обмежте розрахунок retry суворо `wlan.bssid == <target-BSSID>` і unicast `wlan.fc.type == 2`, розділивши за напрямком `SA`/`DA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому показник Radiotap RSSI `-45 dBm` на пакеті клієнта НЕ доводить, що AP чує клієнта на `-45 dBm`?',
          a: 'B1-B2: Radiotap вимірює сигнал, який досяг *вашого ноутбука-сніфера*, а не AP. Деталі Senior: Radiotap — це псевдозаголовок, доданий локально адаптером захоплення. Щоб оцінити, наскільки добре AP чує слабкий uplink телефону, фізично поставте сніфер поруч з AP — або перевірте власну метрику uplink RSSI точки доступу на Catalyst 9800.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому USB-адаптер захоплення 2x2 може зобразити здоровий канал Wi-Fi 6 4x4 як повний втрачених пакетів?',
          a: 'B1-B2: Дешевший адаптер просто не вміє декодувати швидкі багатопотокові передачі. Деталі Senior: Коли 4x4 AP спілкується з 3x3/4x4 клієнтом на 3 чи 4 просторових потоках (або окремих алокаціях HE OFDMA/MU-MIMO), сніфер 2x2 повністю не проходить PHY-декодування — створюючи видимі прогалини в номерах послідовності попри чистий зв’язок у повітрі.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо Wireshark не показує жодних пакетів ACK після відправлення даних AP, як дізнатися, чи пакети реально впали, чи сніфер просто пропустив ACK?',
          a: 'B1-B2: Подивіться на наступний пакет від AP — якщо номер послідовності пішов далі з `Retry = 0`, ACK реально надійшов. Деталі Senior: Перевірте `wlan.fc.retry` і прогресію номерів послідовності (плюс кадри `BlockAck`!). Зростання sequence numbers за `retry == 0` доводить, що передавач *отримав* ACK/BlockAck, який локація чи антена сніфера пропустили.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між `radiotap.datarate` і `MCS` у сучасних захопленнях Wi-Fi 6/6E?',
          a: 'B1-B2: Data rate — це одне число в Mbps; MCS описує схему кодування та модуляції для швидкостей Wi-Fi 4/5/6. Деталі Senior: Застарілі кадри OFDM/DSSS повідомляють плоский `radiotap.datarate`. Сучасні кадри HT/VHT/HE повідомляють **індекс MCS (0–11 у HE)**, **ширину каналу (20/40/80/160 MHz)**, **NSS (просторові потоки)** та **Guard Interval (GI)** — які разом визначають фактичну PHY-швидкість.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відокремлення реальних uplink retries від сліпих зон сніфера',
        objectives: [
          'Точно фільтрувати спрямовані unicast retries',
          'Враховувати зміщення точки спостереження Radiotap',
          'Перевіряти прогресію номерів послідовності до звинувачення у відсутності ACK'
        ],
        steps: [
          'Напишіть окремі фільтри Wireshark для retries unicast-даних AP->STA і STA->AP на синтетичному BSS `00:53:aa:01:01:01`.',
          'Задокументуйте мінімальні метадані для імені файлу/README кожного польового захоплення (`Channel`, `BW`, `Adapter`, `MIMO`, `Location`).',
          'Поясніть, чому сирий відсоток `retry == 1` по всьому захопленню вводить в оману в переповненому конференц-центрі.'
        ]
      }
    },
    {
      title: 'Metadane Radiotap, RSSI, Data Rate, MCS, Retries (`wlan.fc.retry == 1`) i ograniczenia przechwytywania',
      designBrief:
        'Poprawnie interpretuj nagłówki Radiotap w Wiresharku — sygnał dBm, szum, częstotliwość kanału, PHY data rate, indeks MCS, strumienie przestrzenne oraz `wlan.fc.retry == 1` — unikając klasycznych przekłamań adaptera (zły punkt obserwacji, brakujące ACK, nieskalibrowany RSSI).',
      overview:
        'Każdy pakiet 802.11 w trybie monitor mode zaczyna się od **pseudonagłówka Radiotap** dopisywanego lokalnie przez **adapter przechwytujący**, a NIE nadawanego w powietrzu! Raportuje on, jak *sniffer* usłyszał ramkę: **dBm Antenna Signal**, **Data Rate / MCS / Bandwidth / Guard Interval**, **Channel Frequency** oraz flagę MAC 802.11 **`Retry` (`wlan.fc.retry == 1`)**. Błędna interpretacja punktu widzenia Radiotap (np. twierdzenie „-52 dBm znaczy, że AP słyszy klienta na -52 dBm”) to jeden z najczęstszych błędów analitycznych w inżynierii Wi-Fi.',
      keyConcepts: [
        {
          term: 'Radiotap to lokalne metadane obserwatora!',
          detail: 'Gdy sniffer stoi 1 metr od klienta i 25 metrów od AP, słyszy klienta na `-42 dBm`, a AP na `-78 dBm` — mimo że *sam AP* słyszy klienta na `-78 dBm`! **Ustawiaj sniffer blisko odbiornika, który oceniasz** (zwykle przy AP dla uplinku klienta lub przy kliencie dla downlinku).'
        },
        {
          term: 'Zastrzeżenia do dokładnego procentu Retries',
          detail: '`wlan.fc.retry == 1` zlicza ramki z ustawionym bitem MAC Retry. Zawsze wykluczaj ramki Control/Beacon (albo licz retry wyłącznie na unicast Data/Mgmt dla każdego kierunku!). Uważaj też na **karty niesłyszące wysokich MCS/4x4 MIMO/MU-MIMO** — sniffer 2x2 fizycznie nie zdekoduje ramek 3- lub 4-strumieniowych, produkując fałszywe „zagubione pakiety”!'
        },
        {
          term: 'Pola PHY w Wiresharku (`radiotap.*` / `wlan_radio.*`)',
          detail: 'W Wireshark 4.x sprawdzaj **`radiotap.dbm_antsignal`** (RSSI), **`radiotap.datarate`** (starszy Mbps), **`radiotap.he.*`** / **`radiotap.vht.*`** / **`radiotap.mcs.*`** (802.11ax/ac/n MCS i BW) oraz **`wlan_radio.data_rate`** / **`wlan_radio.duration`** dla wyliczonego czasu antenowego.'
        }
      ],
      architectureDetails: [
        'Zawsze zapisuj **model karty, liczbę strumieni przestrzennych oraz dokładną pozycję fizyczną** w README każdego śladu. Dongle USB 2x2 słuchający rozmowy 4x4 Catalyst 9136 <-> 3x3 MacBook Pro *po cichu* gubi ramki powyżej 2 strumieni.',
        'Obserwuj **wskazówki asymetrii mocy** w podziale `wlan.fc.retry == 1`: wysokie retries **AP -> Client** przy niskich **Client -> AP** często oznaczają zakłócenia przy *kliencie* lub brak odbioru ACK klienta przez AP; wysokie retries **Client -> AP** wskazują na szum przy AP, słaby Tx klienta lub ukryty węzeł przy AP.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie kalibruj gwarancji pokrycia RF ani kar SLA wyłącznie na podstawie `radiotap.dbm_antsignal` z nieskalibrowanego dongla USB Wi-Fi — tanie karty często pływają o +/- 4–8 dB w zależności od kanału i orientacji anteny.',
        'Deterministyczne wycofanie: analiza pasywna niesie zerowe ryzyko dla RF; jeśli używasz AP Catalyst w trybie Sniffer Mode jako zdalnego sensora, zapisz polecenie i czas powrotu do trybu Local/Flex.'
      ],
      cliTitles: [
        'Symulowana tabela kierunkowości Radiotap i Retries (syntetyczny lab)',
        'Filtry wyświetlania Wireshark 4.x dla Radiotap, MCS i Retries'
      ],
      expected:
        'Simulated evidence (Device tested: 0): rozdział retries według kierunku ujawnia `Client -> AP` zablokowany na `HE MCS 1` z ciężkim `retry == 1`, podczas gdy `AP -> Client` nadaje czysto na `HE MCS 7` — co wskazuje na zakłócenia uplinku lub asymetrię mocy (przy założeniu obserwatora blisko klienta; sprawdź też przy AP przed wnioskiem).',
      comparisonTable: {
        title: 'Typowe ograniczenia Radiotap i adapterów przechwytujących',
        headers: ['Pułapka / artefakt', 'Jak wygląda w Wiresharku', 'Dlaczego powstaje', 'Poprawna mitygacja'],
        rows: [
          ['Błąd pozycji obserwatora', 'Klient pokazuje `-42 dBm`, ale stale ponawia', 'Sniffer leży przy kliencie, daleko od AP', 'Przechwytuj blisko AP (lub jednocześnie na obu końcach)'],
          ['Ślepota na strumienie przestrzenne', 'Numery seq „skaczą”; same ACK są widoczne', 'Sniffer 2x2 nie dekoduje ramek 3x3 / 4x4 MIMO', 'Dopasuj MIMO sniffera lub użyj AP Sniffer Mode'],
          ['Fałszywy brak ACK', 'AP śle dane, brak ACK w ogóle', 'Słaby ACK ominięty przez daleki sniffer', 'Sprawdź bit retry następnej ramki zamiast ufać brakowi ACK'],
          ['Nieskalibrowany dryf RSSI', 'Dongle pokazuje 6 dB mniej niż Ekahau/AP', 'Przesunięcie sprzętu/sterownika zależne od pasma i kanału', 'Traktuj RSSI względnie; nie powołuj się na wartości bezwzględne']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wireshark pokazuje, że AP wysyła ramki Data z **zerem ramek 802.11 ACK** w całym śladzie, a mimo to pobieranie klienta kończy się z prędkością 250 Mbps',
          causes: [
            'Sniffer pominął ACK przez martwy punkt anteny/dystans, albo agregacja Block-ACK (`802.11n/ac/ax`) zastąpiła pojedyncze ACK, albo wystąpiła niezgodność strumieni przestrzennych.'
          ],
          resolution: [
            'Sprawdź, czy kolejne ramki zwiększają numery sekwencyjne z `wlan.fc.retry == 0` — zero retransmisji matematycznie dowodzi dotarcia ACK w powietrzu, nawet jeśli sniffer ich nie zobaczył!'
          ]
        },
        {
          symptom: 'Współczynnik retry laptopa wynosi 52% w 10-sekundowym śladzie Wiresharka, chociaż prędkość odczuwana przez użytkownika jest normalna',
          causes: [
            'Filtr objął głośne ramki broadcast/probe z dalekich sąsiednich AP lub szum tła kanału spoza BSS klienta.'
          ],
          resolution: [
            'Zawęź wyliczanie retry ściśle do `wlan.bssid == <target-BSSID>` oraz unicast `wlan.fc.type == 2`, z podziałem na kierunki `SA`/`DA`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego odczyt Radiotap RSSI `-45 dBm` na pakiecie klienta NIE dowodzi, że AP słyszy klienta na `-45 dBm`?',
          a: 'B1-B2: Radiotap mierzy sygnał docierający do *twojego laptopa-sniffera*, nie do AP. Szczegół Senior: Radiotap to pseudonagłówek dopisywany lokalnie przez kartę przechwytującą. Aby ocenić, jak dobrze AP słyszy słaby uplink telefonu, ustaw sniffer fizycznie obok AP — albo sprawdź własną metrykę uplink RSSI na Catalyst 9800.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego adapter przechwytujący USB 2x2 potrafi pokazać zdrowe łącze Wi-Fi 6 4x4 jako pełne zagubionych pakietów?',
          a: 'B1-B2: Tańszy adapter po prostu nie dekoduje szybkich wielostrumieniowych transmisji. Szczegół Senior: Gdy AP 4x4 komunikuje się z klientem 3x3/4x4 na 3 lub 4 strumieniach (lub niektórych alokacjach HE OFDMA/MU-MIMO), sniffer 2x2 całkowicie gubi dekodowanie PHY — generując pozorne luki w numeracji sekwencyjnej przy czystej transmisji w powietrzu.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy Wireshark nie pokazuje żadnych ACK po danych wysłanych przez AP, jak rozpoznać, czy pakiety naprawdę padły, czy sniffer tylko pominął ACK?',
          a: 'B1-B2: Spójrz na następny pakiet AP — jeśli numer sekwencyjny poszedł dalej z `Retry = 0`, ACK naprawdę dotarł. Szczegół Senior: Sprawdź `wlan.fc.retry` oraz przyrost numeru sekwencyjnego (plus ramki `BlockAck`!). Postępujące numery sekwencyjne przy `retry == 0` dowodzą, że nadawca *otrzymał* ACK/BlockAck przeoczony przez lokalizację lub antenę sniffera.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między `radiotap.datarate` a `MCS` we współczesnych śladach Wi-Fi 6/6E?',
          a: 'B1-B2: Data rate to jedna liczba w Mbps; MCS opisuje przepis modulacji i kodowania używany w Wi-Fi 4/5/6. Szczegół Senior: Starsze ramki OFDM/DSSS raportują płaski `radiotap.datarate`. Nowoczesne ramki HT/VHT/HE podają **indeks MCS (0–11 w HE)**, **szerokość kanału (20/40/80/160 MHz)**, **NSS (strumienie przestrzenne)** oraz **Guard Interval (GI)** — które wspólnie wyznaczają realną prędkość PHY.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Oddzielenie prawdziwych retry uplinku od martwych pól sniffera',
        objectives: [
          'Precyzyjnie filtruj kierunkowe unicast retries',
          'Uwzględniaj błąd punktu obserwacji Radiotap',
          'Sprawdzaj przyrost numerów sekwencyjnych przed obwinianiem braku ACK'
        ],
        steps: [
          'Napisz osobne filtry Wireshark dla retry danych unicast AP->STA i STA->AP w syntetycznym BSS `00:53:aa:01:01:01`.',
          'Opisz minimalne metadane wymagane w nazwie pliku/README każdego śladu terenowego (`Channel`, `BW`, `Adapter`, `MIMO`, `Location`).',
          'Wyjaśnij, dlaczego surowy procent `retry == 1` z całego pliku wprowadza w błąd w zatłoczonym centrum konferencyjnym.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. wifi-pcap-roaming-ft-pmkid-trace
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-roaming-ft-pmkid-trace',
    {
      title: 'Аналіз пакетів роумінгу: повний 802.1X проти 802.11r FT Auth/Reassoc і таймлайнів кешування PMKID',
      designBrief:
        'Покадрово порівняти таймлайни роумінгу у Wireshark — відкат на повний 802.1X EAP-TLS, Opportunistic Key Caching / повторне використання PMKID та IEEE 802.11r Fast BSS Transition (Over-the-Air і Over-the-DS) — щоб точно визначити, де губляться мілісекунди переходу.',
      overview:
        'Користувачі скаржаться «мій дзвінок обірвався, коли я йшов повз кабінет 204», але графік контролера виглядає рівно. Вимірювання точних **дельт часових міток (`frame.time_delta_displayed`)** у Wireshark між **останнім кадром на AP-A** та **першим розшифрованим/авторизованим кадром на AP-B** миттєво розрізняє **FT 802.11r (~20–50 ms)**, **кешування PMKID/OKC (~50–150 ms)** та **відкат на повний 802.1X EAP-TLS (~300–1200+ ms)** — водночас виявляючи збої `Status 53 (INVALID_PMKID)` і переговорів `Auth Algo 2`.',
      keyConcepts: [
        {
          term: 'Три криптографічні сигнатури роумінгу',
          detail: '(1) **Повний 802.1X**: Open Auth (`0`) -> Reassoc -> повний EAP-Identity / TLS-сертифікати / RADIUS -> 4-Way Handshake. (2) **Кешування PMKID / OKC**: Open Auth (`0`) -> Reassoc із **PMKID** -> пропускає EAP! -> одразу 4-Way Handshake. (3) **802.11r FT Over-the-Air**: **Auth Algo `2` (FT)** вбудовує ANonce/SNonce/MIC прямо в Auth/Reassoc -> **без окремого EAPOL 4-Way Handshake!**'
        },
        {
          term: 'FT Over-the-Air проти FT Over-the-DS',
          detail: 'В **Over-the-Air (OTA)** клієнт надсилає `FT Auth` безпосередньо до цільової AP-B (`0x0b`, Algo `2`). В **Over-the-DS** клієнт надсилає **Action-кадр** (`0x0d`, FT Request) через *поточну* AP-A по проводовій системі розподілу перед стрибком на AP-B.'
        },
        {
          term: 'Пауза сканування проти паузи автентифікації',
          detail: 'Розділяйте повний простій роумінгу на **Discovery/Scan Gap** (час між виходом із AP-A і відправленням Auth на AP-B — покращується через **802.11k/v**) та **Security/Handoff Gap** (Auth -> Reassoc -> ключі готові — покращується через **802.11r/OKC**!).'
        }
      ],
      architectureDetails: [
        'Завжди перевіряйте **`Current AP` BSSID** і **`Mobility Domain IE (Tag 54)`** усередині `Reassociation Request` (`0x02`): розбіжність MDID між WLC/майданчиками миттєво ламає FT-роумінг і змушує відкочуватися до повного EAP.',
        'Щоб захоплювати міжканальний роумінг без сліпих зон, ставте **два синхронізованих сніфери** (один на каналі AP-A, інший на каналі AP-B) із синхронізованими по NTP годинниками — або тестуйте тимчасово між двома AP на одному тестовому каналі в лабораторії.',
        'Передумова та попередження про ризики: ніколи не вимірюйте роумінг виключно стаціонарними пінгами; проводьте реалістичний рух з активним потоком DSCP EF / RTP або синтетичною пробою UDP кожні 20 мс і вимірюйте реальний інтервал між прибуттям пакетів.',
        'Детермінований відкат: суто пасивний аналіз не несе жодного ризику для продакшену; якщо тестуєте перемикання 802.11r/OKC на лабораторному SSID для порівняння трас, після завершення відновіть точні початкові параметри WLAN AKM.'
      ],
      cliTitles: [
        'Симульоване порівняння таймлайнів роумінгу: Full 802.1X проти PMKID проти 11r FT (лаба)',
        'Фільтри відображення Wireshark 4.x для роумінгу й перевірки 802.11r / PMKID'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Trace C завершує криптоперехід за `18 ms` через `Auth Algo=2 (FT)` + `Reassoc` (без EAPOL M1–M4); Trace B економить ~430 ms, пропускаючи EAP-TLS через кеш PMKID; Trace A ловить `Status 53`, що примушує до `485 ms` повного EAP-TLS роумінгу з перериванням голосу.',
      comparisonTable: {
        title: 'Порівняння механізмів Wi-Fi роумінгу у Wireshark',
        headers: ['Метод', 'Алгоритм Auth', 'Обхід EAP?', 'Окремий EAPOL M1–M4?', 'Типовий час криптопереходу*'],
        rows: [
          ['**Повний 802.1X**', '`0` (Open)', 'Так (повний TLS/RADIUS)', 'Так', '~300–1200+ ms (залежить від RADIUS RTT)'],
          ['**PMKID / OKC**', '`0` (Open)', 'Ні (влучення в кеш)', 'Так', '~40–150 ms'],
          ['**802.11r FT (OTA)**', '`2` (FT)', 'Ні (PMK-R0/R1)', '**Ні** (вбудовано!)', '~15–50 ms'],
          ['**802.11r FT (Over-DS)**', 'Спочатку Action `0x0d`', 'Ні', '**Ні**', '~15–60 ms (залежить від навантаження AP/DS)']
        ]
      },
      troubleshooting: [
        {
          symptom: '802.11r увімкнено на WLAN, але Wireshark під час роумінгу досі показує `Auth Algo=0 (Open)` і повний EAP-TLS',
          causes: [
            'ОС/драйвер клієнта не підтримує 802.11r (або adaptive 11r вимкнено/несумісний).',
            'Клієнт бачить інший Mobility Domain ID (MDID) на AP-B на межі контролера/майданчика.'
          ],
          resolution: [
            'Перевірте `wlan.tag.number == 54` (MDIE) у біконах обох AP і перевірте `AKM Suite` у `Assoc Req`, щоб підтвердити вибір клієнтом FT (`00-0f-ac:3` або `:4`).'
          ]
        },
        {
          symptom: 'Роумінг працює чисто всередині Будівлі A, але обриває дзвінки при переході галереєю до Будівлі B (окремий WLC)',
          causes: [
            'Невідповідність Mobility Group/domain або несинхронізований кеш PMK-R0/PMK між WLC-A і WLC-B викликає `Status 53` чи повну реавтентифікацію.'
          ],
          resolution: [
            'Перевірте, що `show wireless mobility summary` на Catalyst 9800 показує обидва контролери у стані `Up/Up` в одній Mobility Group з однаковими MDID/FT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як у Wireshark за 2 секунди визначити, чи клієнт виконав роумінг **802.11r FT**, чи **PMKID/OKC**?',
          a: 'B1-B2: Роумінг 802.11r FT показує `Auth Algorithm 2` і пропускає 4-way handshake; PMKID використовує `Open Auth (0)` і все одно проходить 4-way handshake. Деталі Senior: Дивіться на `wlan.fixed.auth.alg == 2` і відсутність `eapol` M1–M4 після Reassoc — FT передає `ANonce/SNonce/MIC/GTK` безпосередньо всередині обміну FT Auth + Reassoc.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому **802.11k** прискорює роумінг інакше, ніж **802.11r**?',
          a: 'B1-B2: 11k скорочує час пошуку наступної AP; 11r скорочує час входу, коли AP уже вибрано. Деталі Senior: Повна пауза роумінгу дорівнює `Час сканування/виявлення` + `Час автентифікації/обміну ключами`. 802.11k Neighbor Reports зменшують затримку позаканального активного зондування; 802.11r скорочує RTT криптографічного рукостискання.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між **FT Over-the-Air** і **FT Over-the-DS** у пакетному захопленні?',
          a: 'B1-B2: Over-the-Air спілкується одразу з новою AP; Over-the-DS спершу надсилає запит через стару AP. Деталі Senior: OTA шле `Authentication (0x0b, Algo 2)` напряму до цільової AP-B. Over-the-DS шле кадр `Action` (`0x0d`, FT Request) до поточної AP-A, яка пересилає його проводовою системою розподілу перед реасоціацією клієнта до AP-B.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому потрібні синхронізовані годинники під час злиття двох захоплень Wireshark з AP-A (ch 36) і AP-B (ch 149)?',
          a: 'B1-B2: Інакше часові мітки не співпадуть, і розрахунок часу роумінгу буде неправильним. Деталі Senior: Навіть розбіжність у 100 мс між двома ноутбуками-сніферами породжує фальшивий від’ємний чи роздутий час роумінгу після `mergecap`. Синхронізуйте обидва хости з одним стратумом NTP (або використовуйте один дворадійний аналізатор), перш ніж цитувати затримки роумінгу.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Анотування симульованого таймлайну роумінгу (`Full` проти `OKC` проти `FT`)',
        objectives: [
          'Вимірювати паузу сканування проти паузи криптопереходу',
          'Розпізнавати `Auth Algo=2`, `Tag 54 (MDIE)` і `Status 53`',
          'Пояснювати, чому 11r пропускає EAPOL M1–M4'
        ],
        steps: [
          'Напишіть фільтри відображення, що розділяють `FT Over-the-Air` (`0x0b`, Algo `2`), `FT Over-the-DS` (`0x0d`) і `OKC/PMKID` (`0x02` + `eapol`).',
          'Перевірте, як `mergecap` + NTP-синхронізація підтримують міжканальні вимірювання роумінгу.',
          'Поясніть, чому зміна MDID між двома WLC ламає безшовний роумінг 802.11r.'
        ]
      }
    },
    {
      title: 'Analiza pakietów roamingu: pełny 802.1X vs 802.11r FT Auth/Reassoc i osie czasu PMKID',
      designBrief:
        'Porównaj ramka po ramce osie czasu roamingu w Wiresharku — fallback do pełnego 802.1X EAP-TLS, Opportunistic Key Caching / ponowne użycie PMKID oraz IEEE 802.11r Fast BSS Transition (Over-the-Air i Over-the-DS) — aby dokładnie wskazać miejsce utraty milisekund.',
      overview:
        'Użytkownicy zgłaszają „rozmowa urwała się przy pokoju 204”, lecz wykres kontrolera wygląda gładko. Pomiar dokładnych **delt znaczników czasu (`frame.time_delta_displayed`)** w Wiresharku między **ostatnią ramką na AP-A** a **pierwszą odszyfrowaną/autoryzowaną ramką na AP-B** natychmiast odróżnia **FT 802.11r (~20–50 ms)**, **cache PMKID/OKC (~50–150 ms)** oraz **fallback pełnego 802.1X EAP-TLS (~300–1200+ ms)** — jednocześnie ujawniając błędy `Status 53 (INVALID_PMKID)` i negocjacji `Auth Algo 2`.',
      keyConcepts: [
        {
          term: 'Trzy kryptograficzne sygnatury roamingu',
          detail: '(1) **Pełny 802.1X**: Open Auth (`0`) -> Reassoc -> pełny EAP-Identity / certyfikaty TLS / RADIUS -> 4-Way Handshake. (2) **Cache PMKID / OKC**: Open Auth (`0`) -> Reassoc z **PMKID** -> pomija EAP! -> prosto do 4-Way Handshake. (3) **802.11r FT Over-the-Air**: **Auth Algo `2` (FT)** przenosi ANonce/SNonce/MIC bezpośrednio w Auth/Reassoc -> **brak osobnego EAPOL 4-Way Handshake!**'
        },
        {
          term: 'FT Over-the-Air vs FT Over-the-DS',
          detail: 'W **Over-the-Air (OTA)** klient wysyła `FT Auth` prosto do docelowego AP-B (`0x0b`, Algo `2`). W **Over-the-DS** klient wysyła ramkę **Action** (`0x0d`, FT Request) przez *bieżący* AP-A przez sieć dystrybucji kablowej przed przeskokiem na AP-B.'
        },
        {
          term: 'Luka skanowania vs luka uwierzytelniania',
          detail: 'Podziel całkowitą przerwę roamingu na **Discovery/Scan Gap** (czas między opuszczeniem AP-A a wysłaniem Auth do AP-B — skracany przez **802.11k/v**) oraz **Security/Handoff Gap** (Auth -> Reassoc -> gotowe klucze — skracany przez **802.11r/OKC**!).'
        }
      ],
      architectureDetails: [
        'Zawsze sprawdzaj **`Current AP` BSSID** oraz **`Mobility Domain IE (Tag 54)`** w `Reassociation Request` (`0x02`): niezgodny MDID między WLC/lokalizacjami natychmiast psuje roaming FT i wymusza powrót do pełnego EAP.',
        'Aby złapać roaming międzykanałowy bez martwych stref, użyj **dwóch zsynchronizowanych snifferów** (jeden na kanale AP-A, drugi na AP-B) z zegarami zsynchronizowanymi przez NTP — albo testuj tymczasowo między dwoma AP na tym samym kanale w labie.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie mierz roamingu samymi statycznymi pingami; wykonuj realistyczny ruch z aktywnym strumieniem DSCP EF / RTP lub syntetyczną sondą UDP co 20 ms i mierz rzeczywistą przerwę między pakietami.',
        'Deterministyczne wycofanie: analiza wyłącznie pasywna niesie zerowe ryzyko produkcyjne; przy testowaniu przełączników 802.11r/OKC na labowym SSID w celu porównania śladów przywróć potem dokładnie oryginalne ustawienia WLAN AKM.'
      ],
      cliTitles: [
        'Symulowane porównanie osi czasu roamingu: Full 802.1X vs PMKID vs 11r FT (lab)',
        'Filtry wyświetlania Wireshark 4.x dla roamingu i inspekcji 802.11r / PMKID'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Trace C kończy przełączenie bezpieczeństwa w `18 ms` dzięki `Auth Algo=2 (FT)` + `Reassoc` (zero EAPOL M1–M4); Trace B oszczędza ~430 ms, pomijając EAP-TLS przez cache PMKID; Trace A ujawnia `Status 53`, wymuszając `485 ms` pełnego EAP-TLS z przerwą w głosie.',
      comparisonTable: {
        title: 'Porównanie mechanizmów roamingu Wi-Fi w Wiresharku',
        headers: ['Metoda', 'Algorytm Auth', 'Runda EAP?', 'Osobny EAPOL M1–M4?', 'Typowy czas przełączenia kluczy*'],
        rows: [
          ['**Pełny 802.1X**', '`0` (Open)', 'Tak (pełny TLS/RADIUS)', 'Tak', '~300–1200+ ms (zależy od RADIUS RTT)'],
          ['**PMKID / OKC**', '`0` (Open)', 'Nie (trafienie cache)', 'Tak', '~40–150 ms'],
          ['**802.11r FT (OTA)**', '`2` (FT)', 'Nie (PMK-R0/R1)', '**Nie** (osadzone!)', '~15–50 ms'],
          ['**802.11r FT (Over-DS)**', 'Najpierw Action `0x0d`', 'Nie', '**Nie**', '~15–60 ms (zależy od obciążenia AP/DS)']
        ]
      },
      troubleshooting: [
        {
          symptom: '802.11r jest włączony na WLAN, lecz Wireshark nadal pokazuje `Auth Algo=0 (Open)` i pełny EAP-TLS podczas roamingu',
          causes: [
            'System/sterownik klienta nie wspiera 802.11r (lub adaptive 11r jest wyłączony/niekompatybilny).',
            'Klient widzi inny Mobility Domain ID (MDID) na AP-B po drugiej stronie granicy kontrolera/lokalizacji.'
          ],
          resolution: [
            'Sprawdź `wlan.tag.number == 54` (MDIE) w beaconach obu AP i sprawdź `AKM Suite` w `Assoc Req`, aby potwierdzić wybór FT przez klienta (`00-0f-ac:3` lub `:4`).'
          ]
        },
        {
          symptom: 'Roaming działa płynnie wewnątrz Budynku A, ale zrywa rozmowy podczas przejścia łącznikiem do Budynku B (osobny WLC)',
          causes: [
            'Niezgodność Mobility Group/domeny lub niezsynchronizowany cache PMK-R0/PMK między WLC-A i WLC-B wyzwala `Status 53` lub pełną reautoryzację.'
          ],
          resolution: [
            'Zweryfikuj, że `show wireless mobility summary` na Catalyst 9800 pokazuje oba kontrolery `Up/Up` w tej samej Mobility Group ze zgodnymi MDID/FT.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak w Wiresharku w 2 sekundy rozpoznać, czy klient wykonał roaming **802.11r FT**, czy **PMKID/OKC**?',
          a: 'B1-B2: Roaming 802.11r FT ma `Auth Algorithm 2` i pomija 4-way handshake; PMKID używa `Open Auth (0)` i nadal wykonuje 4-way handshake. Szczegół Senior: Sprawdź `wlan.fixed.auth.alg == 2` oraz brak `eapol` M1–M4 po Reassoc — FT przenosi `ANonce/SNonce/MIC/GTK` bezpośrednio w wymianie FT Auth + Reassoc.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego **802.11k** przyspiesza roaming inaczej niż **802.11r**?',
          a: 'B1-B2: 11k skraca szukanie kolejnego AP; 11r skraca logowanie po jego wybraniu. Szczegół Senior: Łączna przerwa roamingu to `Czas skanowania/odkrywania` + `Czas autoryzacji/wymiany kluczy`. 802.11k Neighbor Reports zmniejszają opóźnienie aktywnego skanowania poza kanałem; 802.11r redukuje RTT handshake kryptograficznego.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest różnica między **FT Over-the-Air** a **FT Over-the-DS** w śladzie pakietowym?',
          a: 'B1-B2: Over-the-Air rozmawia prosto z nowym AP; Over-the-DS najpierw śle żądanie przez stary AP. Szczegół Senior: OTA wysyła `Authentication (0x0b, Algo 2)` bezpośrednio do docelowego AP-B. Over-the-DS wysyła ramkę `Action` (`0x0d`, FT Request) do obecnego AP-A, który przekazuje ją kablową siecią dystrybucji przed reasocjacją klienta do AP-B.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego potrzebujesz zsynchronizowanych zegarów przy łączeniu dwóch śladów Wiresharka z AP-A (ch 36) i AP-B (ch 149)?',
          a: 'B1-B2: Inaczej znaczniki czasu się rozjadą i wyliczenie czasu roamingu będzie błędne. Szczegół Senior: Nawet 100 ms rozjazdu między dwoma laptopami-snifferami tworzy fałszywe ujemne lub zawyżone czasy roamingu po `mergecap`. Zsynchronizuj oba hosty z tym samym stratum NTP (lub użyj jednego analizatora dwuradiowego) przed podawaniem wyników opóźnień.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Adnotacja symulowanej osi czasu roamingu (`Full` vs `OKC` vs `FT`)',
        objectives: [
          'Mierz lukę skanowania vs lukę przełączenia kluczy',
          'Wskazuj `Auth Algo=2`, `Tag 54 (MDIE)` i `Status 53`',
          'Wyjaśnij, dlaczego 11r pomija EAPOL M1–M4'
        ],
        steps: [
          'Napisz filtry wyświetlania rozdzielające `FT Over-the-Air` (`0x0b`, Algo `2`), `FT Over-the-DS` (`0x0d`) oraz `OKC/PMKID` (`0x02` + `eapol`).',
          'Sprawdź, jak `mergecap` + synchronizacja NTP wspierają pomiary roamingu międzykanałowego.',
          'Wyjaśnij, dlaczego zmiana MDID między dwoma WLC psuje płynny roaming 802.11r.'
        ]
      }
    }
  );

  // =========================================================================
  // 17. wifi-pcap-capwap-ctrl-data-dissect
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-capwap-ctrl-data-dissect',
    {
      title: 'Розбір пакетів CAPWAP: UDP 5246/5247, шифрований DTLS Control проти відкритого Data та перевірка Split-Tunnel',
      designBrief:
        'Захоплювати й розбирати трафік **RFC 5415/5416 CAPWAP** на проводовому аплінку між AP та Catalyst 9800 — відокремлюючи **DTLS-шифрований Control (UDP 5246)** від **відкритого/шифрованого Data (UDP 5247)**, читаючи інкапсульовані внутрішні 802.11/IP-пакети та підтверджуючи локальний вихід Split-Tunnel/FlexConnect.',
      overview:
        'Коли немає можливості поставити безпроводовий сніфер на об’єкті, **проводове захоплення на порті світча AP або Embedded Packet Capture (EPC) на Catalyst 9800** відкриває всю фабрику **CAPWAP**. **UDP 5246** переносить Discovery + зашифровані DTLS повідомлення керування (Join, Config, Echo Keepalives); **UDP 5247** переносить клієнтські безпроводові кадри даних — **незашифровані в проводі за замовчуванням** (якщо явно не ліцензовано й не увімкнено CAPWAP Data DTLS!). Перевірка внутрішніх IP/DHCP/DNS усередині UDP 5247 миттєво доводить, чи дійшов трафік до WLC, чи вийшов локально через FlexConnect.',
      keyConcepts: [
        {
          term: 'UDP 5246 (Control) проти UDP 5247 (Data)',
          detail: '**Control (`UDP 5246`)**: Discovery Request/Response ідуть **відкрито**, далі DTLS 1.2 огортає Join, Image, Config, Stats та Echo Request/Response. **Data (`UDP 5247`)**: переносить **кадри 802.11** (інкапсульовані заголовком CAPWAP) між AP та WLC у режимі Central Switching; внутрішні IP/DNS/DHCP клієнта читаються, якщо не увімкнено Data DTLS.'
        },
        {
          term: 'Доказ локального виходу Split-MAC / FlexConnect',
          detail: 'У **FlexConnect Local Switching** клієнтський трафік з’являється як **звичайні теговані 802.1Q Ethernet-кадри** прямо на порті світча AP — *не* загорнуті в UDP 5247! Лише безпроводове керування/802.1X (за Central Auth) іде через CAPWAP.'
        },
        {
          term: 'Декодування `capwap` у Wireshark і перевірка фрагментації',
          detail: 'Використовуйте `udp.port in {5246, 5247}` і `capwap`. Перевіряйте зовнішній IP `ip.flags.mf == 1` або `ip.frag_offset > 0`, щоб виявити **IPv4-фрагментацію CAPWAP**, і `dtls.alert_message` усередині UDP 5246 для виявлення **збоїв сертифіката/шифрів під час рукостискання**!'
        }
      ],
      architectureDetails: [
        '**Embedded Packet Capture (EPC)** на Catalyst 9800 (`monitor capture`) дозволяє інспектувати проводовий CAPWAP прямо на uplink Port-Channel контролера WLC без підключення фізичного ноутбука зі SPAN — завжди застосовуйте жорсткі обмеження **ACL/тривалості/буфера**!',
        'Перевіряйте **внутрішній 802.11 проти зовнішнього IP DSCP**: переконайтеся, що маркування QoS зберегло зовнішній DSCP CAPWAP IP (`EF 46` для голосу), щоб маршрутизатори WAN/ядра пріоритезували інкапсульований RTP належним чином.',
        'Передумова та попередження про ризики: ніколи не запускайте необмежений EPC на завантаженому Port-Channel WLC із 2 000 AP без ACL-фільтра і ліміту пакетів/часу — нефільтровані швидкісні захоплення забивають пам’ять/CPU або експортують величезні pcap із персональними даними.',
        'Детермінований відкат: зупиніть і видаліть тимчасові буфери EPC одразу (`monitor capture CAP1 stop` + `no monitor capture CAP1`), і видаліть експортовані файли pcap із bootflash після закриття інциденту.'
      ],
      cliTitles: [
        'Симульований розбір CAPWAP UDP 5246/5247 (синтетична проводова траса)',
        'Точковий EPC на Catalyst 9800 і фільтри Wireshark для CAPWAP (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): проводова траса EPC виявляє `DTLSv1.2 Fatal Alert: Bad Certificate` на UDP `5246` (пояснюючи збій приєднання AP), тоді як UDP `5247` показує відкритий інкапсульований DHCP Discover клієнта поруч із зовнішнім прапорцем IP-фрагментації `MF=1`, вказуючи на перевищення MTU у WAN.',
      comparisonTable: {
        title: 'Площини трафіку CAPWAP у проводовій мережі',
        headers: ['Канал', 'Порт', 'Шифрування за замовчуванням', 'Що розкриває Wireshark'],
        rows: [
          ['Discovery', 'UDP 5246', 'Відкритий текст', 'Модель AP, назва, відповідь Discovery WLC, навантаження'],
          ['Control (після Disc)', 'UDP 5246', '**Зашифровано DTLS 1.2**', 'Лише рукостискання DTLS, Fatal Alerts, таймінг Echo'],
          ['Data (Central Switch)', 'UDP 5247', 'Відкрито (якщо Data DTLS вимк.)', 'Повний внутрішній 802.11 / ARP / DHCP / DNS / TCP / DSCP'],
          ['Data (Flex Local Switch)', 'Native VLAN (без 5247)', 'Клієнт 802.11->802.3 відкрито', 'Звичайні кадри 802.1Q Ethernet на порті світча AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Проводове захоплення на Catalyst 9800 показує коректний прихід DTLS на UDP 5246, але `Join Response` ніколи не відбувається',
          causes: [
            'DTLS Fatal Alert усередині рукостискання (`Bad Certificate`, `Certificate Expired`, `Unknown CA` або непідтримуваний шифр).',
            'Завеликий пакет сертифіката DTLS відкинуто через path MTU до завершення перескладання.'
          ],
          resolution: [
            'Відфільтруйте `dtls.alert_message && udp.port == 5246` і звірте розмір пакета останнього `ServerHello/Certificate` із MTU каналу.'
          ]
        },
        {
          symptom: 'Wireshark показує корисне навантаження `UDP 5247` лише як нечитабельні байти UDP замість декодованого `802.11 / IPv4`',
          causes: [
            'Для цієї AP/майданчика увімкнено **шифрування даних CAPWAP (DTLS)** АБО дисектор Wireshark потребує `Decode As -> CAPWAP` на нестандартних портах.'
          ],
          resolution: [
            'Перевірте стан `show wireless capwap dtls`; якщо дані не зашифровані, застосуйте `Analyze -> Decode As -> UDP 5247 -> CAPWAP-Data`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'На проводовому аплінку між AP і Catalyst 9800 який трафік шифрується за замовчуванням, а який іде відкрито?',
          a: 'B1-B2: Повідомлення керування шифруються DTLS, а тунелі даних користувачів ідуть відкрито за замовчуванням (якщо ви не увімкнули шифрування даних). Деталі Senior: Після початкового відкритого Discovery **CAPWAP Control (`UDP 5246`)** завжди **зашифрований DTLS**. **CAPWAP Data (`UDP 5247`)** за замовчуванням **не шифрується** в проводовому андерлеї (для зручності DPI/діагностики та продуктивності; клієнтський трафік уже захищено WPA2/3 у повітрі та HTTPS на L7!). Data DTLS потребує явного ввімкнення та перевірки ліцензій/продуктивності.',
          difficulty: 'Principal'
        },
        {
          q: 'Як проводове захоплення на порті світча AP за 5 секунд доводить, чи філіальний WLAN працює в режимі FlexConnect Local Switching, чи Central Switching?',
          a: 'B1-B2: Якщо трафік клієнта загорнуто в UDP 5247 — це Central Switching; якщо він виглядає як звичайний Ethernet VLAN — це Local Switching. Деталі Senior: Central Switching інкапсулює кадри 802.11 усередину зовнішнього IP/UDP `5247` до WMI контролера WLC. FlexConnect Local Switching знімає 802.11 прямо на AP і передає стандартні 802.1Q Ethernet-кадри на транк світча доступу.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку критичну підказку розкриває `dtls.alert_message` усередині UDP `5246` без ключів дешифрування?',
          a: 'B1-B2: Показує точний код помилки TLS, чому захищений тунель керування впав. Деталі Senior: Повідомлення DTLS Alert під час початкового рукостискання (до завершення шифрування) **читаються у відкритому тексті** — миттєво виявляючи `Certificate Expired`, `Bad Certificate`, `Handshake Failure` або `Protocol Version`.',
          difficulty: 'Senior'
        },
        {
          q: 'Який крок очищення ОБОВ’ЯЗКОВО має йти після запуску Embedded Packet Capture (`monitor capture`) на робочому Catalyst 9800?',
          a: 'B1-B2: Зупиніть захоплення, видаліть його з конфігурації та зітріть експортований pcap, якщо він більше не потрібен. Деталі Senior: Активні хуки захоплення на швидкому Port-Channel марнують ресурси пересилання/CPU та загрожують заповненням bootflash чи зберіганням чутливих даних. Завжди виконуйте `stop`, `no monitor capture <name>` і `delete bootflash:<file>` після безпечного перенесення.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План точкового EPC і тренування розбору CAPWAP',
        objectives: [
          'Відокремлювати DTLS-керування UDP 5246 від даних UDP 5247',
          'Виявляти зовнішню фрагментацію IP (`ip.flags.mf == 1`)',
          'Перевіряти локальний вихід FlexConnect проти центрального тунелю'
        ],
        steps: [
          'Напишіть обмежений ACL EPC-захоплення на Catalyst 9800 суворо для синтетичної AP `10.20.10.22` і WLC `192.0.2.10`.',
          'Поясніть, чому внутрішній 802.11 DSCP `Client -> AP` має відображатися у зовнішній IP DSCP CAPWAP на каналах WAN.',
          'Додайте явні команди очищення після захоплення до свого операційного ранбуку.'
        ]
      }
    },
    {
      title: 'Dekodowanie pakietów CAPWAP: UDP 5246/5247, szyfrowany DTLS Control vs jawny Data i Split-Tunnel',
      designBrief:
        'Przechwytuj i dekoduj ruch **RFC 5415/5416 CAPWAP** na kablowym uplinku między AP i Catalyst 9800 — oddzielając **szyfrowany DTLS Control (UDP 5246)** od **jawnego/szyfrowanego Data (UDP 5247)**, odczytując wewnętrzne ramki 802.11/IP i potwierdzając wyjście lokalne Split-Tunnel/FlexConnect.',
      overview:
        'Gdy nie możesz umieścić sniffera radiowego na miejscu, **kablowe przechwytywanie na porcie switcha AP lub Embedded Packet Capture (EPC) na Catalyst 9800** odsłania całą strukturę **CAPWAP**. **UDP 5246** przenosi Discovery + szyfrowane DTLS komunikaty kontrolne (Join, Config, Echo Keepalives); **UDP 5247** przenosi klienckie ramki danych Wi-Fi — **domyślnie nieszyfrowane na kablu** (o ile nie włączono i nie zalicencjonowano CAPWAP Data DTLS!). Sprawdzenie wewnętrznych IP/DHCP/DNS w UDP 5247 natychmiast udowadnia, czy ruch trafił do WLC, czy wyszedł lokalnie na FlexConnect.',
      keyConcepts: [
        {
          term: 'UDP 5246 (Control) vs UDP 5247 (Data)',
          detail: '**Control (`UDP 5246`)**: Discovery Request/Response idą **jawnie**, potem DTLS 1.2 otacza Join, Image, Config, Stats oraz Echo Request/Response. **Data (`UDP 5247`)**: przenosi **ramki 802.11** (w nagłówku CAPWAP) między AP a WLC w Central Switching; wewnętrzne IP/DNS/DHCP klienta są czytelne bez włączonego Data DTLS.'
        },
        {
          term: 'Dowód lokalnego wyjścia Split-MAC / FlexConnect',
          detail: 'We **FlexConnect Local Switching** ruch klienta pojawia się jako **standardowe ramki Ethernet tagowane 802.1Q** prosto na porcie switcha AP — *nie* owinięte w UDP 5247! Tylko kontrola/802.1X (dla Central Auth) biegnie przez CAPWAP.'
        },
        {
          term: 'Dekodowanie `capwap` w Wiresharku i sprawdzanie fragmentacji',
          detail: 'Używaj `udp.port in {5246, 5247}` i `capwap`. Sprawdzaj zewnętrzny IP `ip.flags.mf == 1` lub `ip.frag_offset > 0` pod kątem **fragmentacji IPv4 CAPWAP** oraz `dtls.alert_message` wewnątrz UDP 5246 pod kątem **przerwania handshake certyfikatu/szyfru**!'
        }
      ],
      architectureDetails: [
        '**Embedded Packet Capture (EPC)** na Catalyst 9800 (`monitor capture`) pozwala oglądać kablowy CAPWAP wprost na uplinku Port-Channel WLC bez fizycznego laptopa SPAN — zawsze stosuj ścisłe limity **ACL/czasu/bufora**!',
        'Sprawdzaj **wewnętrzny 802.11 vs zewnętrzny IP DSCP**: potwierdź, że remarking QoS zachował zewnętrzny DSCP CAPWAP IP (`EF 46` dla głosu), aby routery WAN/rdzenia poprawnie priorytetyzowały enkapsulowany RTP.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie uruchamiaj nieograniczonego EPC na obciążonym Port-Channel WLC z 2 000 AP bez filtra ACL oraz limitu pakietów/czasu — niefiltrowane szybkie przechwytywanie zapełnia pamięć/CPU lub zapisuje wielkie pcapy z PII.',
        'Deterministyczne wycofanie: zatrzymaj i usuń tymczasowe bufory EPC natychmiast (`monitor capture CAP1 stop` + `no monitor capture CAP1`), a także skasuj wyeksportowane pliki pcap z bootflash po zamknięciu incydentu.'
      ],
      cliTitles: [
        'Symulowane dekodowanie CAPWAP UDP 5246/5247 (syntetyczny ślad kablowy)',
        'Zawężony EPC na Catalyst 9800 i filtry Wireshark CAPWAP (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): kablowy ślad EPC ujawnia `DTLSv1.2 Fatal Alert: Bad Certificate` na UDP `5246` (tłumacząc błąd dołączenia AP), podczas gdy UDP `5247` pokazuje jawny enkapsulowany DHCP Discover klienta wraz z zewnętrznymi flagami fragmentacji IP `MF=1` wskazującymi narzut MTU w WAN.',
      comparisonTable: {
        title: 'Płaszczyzny ruchu CAPWAP w sieci kablowej',
        headers: ['Kanał', 'Port', 'Domyślne szyfrowanie', 'Co pokazuje Wireshark'],
        rows: [
          ['Discovery', 'UDP 5246', 'Tekst jawny', 'Model AP, nazwa, odpowiedź Discovery WLC, obciążenie'],
          ['Control (po Disc)', 'UDP 5246', '**Szyfrowany DTLS 1.2**', 'Tylko handshake DTLS, Fatal Alerts, czasy Echo'],
          ['Data (Central Switch)', 'UDP 5247', 'Jawny (bez Data DTLS)', 'Pełny wewnętrzny 802.11 / ARP / DHCP / DNS / TCP / DSCP'],
          ['Data (Flex Local Switch)', 'Native VLAN (bez 5247)', 'Klient 802.11->802.3 jawnie', 'Standardowe ramki Ethernet 802.1Q na porcie switcha AP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kablowy ślad na Catalyst 9800 pokazuje poprawnie docierające pakiety DTLS UDP 5246, ale `Join Response` nigdy nie następuje',
          causes: [
            'DTLS Fatal Alert w trakcie handshake (`Bad Certificate`, `Certificate Expired`, `Unknown CA` lub nieobsługiwany szyfr).',
            'Zbyt duży pakiet certyfikatu DTLS zrzucony przez path MTU przed złożeniem fragmentów.'
          ],
          resolution: [
            'Filtruj `dtls.alert_message && udp.port == 5246` i porównaj rozmiar ostatniego `ServerHello/Certificate` z MTU łącza.'
          ]
        },
        {
          symptom: 'Wireshark pokazuje ładunek `UDP 5247` wyłącznie jako nieczytelne bajty UDP zamiast zdekodowanego `802.11 / IPv4`',
          causes: [
            'Włączono **szyfrowanie danych CAPWAP (DTLS)** dla tego AP/lokalizacji ALBO dissector Wiresharka wymaga `Decode As -> CAPWAP` na niestandardowych portach.'
          ],
          resolution: [
            'Sprawdź stan `show wireless capwap dtls`; jeśli dane są jawne, użyj `Analyze -> Decode As -> UDP 5247 -> CAPWAP-Data`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Na kablowym uplinku między AP a Catalyst 9800 który ruch jest domyślnie szyfrowany, a który idzie jawnie?',
          a: 'B1-B2: Komunikaty kontrolne są szyfrowane DTLS, a tunele danych użytkowników domyślnie lecą jawnie (chyba że włączysz szyfrowanie danych). Szczegół Senior: Po wstępnym jawnym Discovery **CAPWAP Control (`UDP 5246`)** jest zawsze **szyfrowany DTLS**. **CAPWAP Data (`UDP 5247`)** jest domyślnie **nieszyfrowany** w kablowym underlayu (ułatwia DPI/diagnostykę i wydajność; ruch klienta jest już szyfrowany WPA2/3 w powietrzu oraz HTTPS w L7!). Data DTLS wymaga jawnego włączenia i weryfikacji licencji/wydajności.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak kablowy ślad na porcie switcha AP w 5 sekund dowodzi, czy oddziałowy WLAN działa w trybie FlexConnect Local Switching, czy Central Switching?',
          a: 'B1-B2: Jeśli ruch klienta jest owinięty w UDP 5247, to Central Switching; jeśli to zwykły ruch Ethernet VLAN, to Local Switching. Szczegół Senior: Central Switching enkapsuluje ramki 802.11 w zewnętrzny IP/UDP `5247` do WMI WLC. FlexConnect Local Switching zdejmuje 802.11 na AP i wysyła standardowe ramki 802.1Q Ethernet na trunk switcha dostępowego.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką kluczową wskazówkę ujawnia `dtls.alert_message` wewnątrz UDP `5246` bez kluczy deszyfrujących?',
          a: 'B1-B2: Pokazuje dokładny kod błędu TLS wyjaśniający upadek bezpiecznego tunelu kontrolnego. Szczegół Senior: Alerty DTLS wysyłane podczas wstępnego handshake (przed zakończeniem szyfrowania) są **czytelne w tekście jawnym** — natychmiast pokazując `Certificate Expired`, `Bad Certificate`, `Handshake Failure` lub `Protocol Version`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki krok sprzątania ZAWSZE musi nastąpić po uruchomieniu Embedded Packet Capture (`monitor capture`) na produkcyjnym Catalyst 9800?',
          a: 'B1-B2: Zatrzymaj ślad, usuń go z konfiguracji i skasuj wyeksportowany plik pcap, jeśli nie jest już potrzebny. Szczegół Senior: Aktywne haki capture na szybkim Port-Channel marnują zasoby forwarding/CPU oraz grożą zapełnieniem bootflash lub przetrzymywaniem wrażliwych danych. Zawsze wykonaj `stop`, `no monitor capture <name>` i `delete bootflash:<file>` po bezpiecznym pobraniu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan zawężonego EPC i ćwiczenie dekodowania CAPWAP',
        objectives: [
          'Oddzielaj DTLS control UDP 5246 od danych UDP 5247',
          'Łap zewnętrzną fragmentację IP (`ip.flags.mf == 1`)',
          'Weryfikuj lokalne wyjście FlexConnect vs centralny tunel'
        ],
        steps: [
          'Napisz ograniczony ACL capture EPC na Catalyst 9800 ściśle dla syntetycznego AP `10.20.10.22` i WLC `192.0.2.10`.',
          'Wyjaśnij, dlaczego wewnętrzny 802.11 DSCP `Client -> AP` musi być mapowany na zewnętrzny IP DSCP CAPWAP na łączach WAN.',
          'Uwzględnij jawne polecenia czyszczenia po capture w swoim runbooku operacyjnym.'
        ]
      }
    }
  );

  // =========================================================================
  // 18. wifi-pcap-wireshark-filter-cookbook
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-wireshark-filter-cookbook',
    {
      title: 'Продуктивна книга рецептів фільтрів Wireshark: нюанси версій і попередження про хибні спрацювання',
      designBrief:
        'Підтримувати перевірену на практиці книгу рецептів фільтрів відображення Wireshark 4.x для Wi-Fi — підключення, RF/retries, роумінг, EAPOL/RADIUS, DHCP/DNS, CAPWAP і широкомовний шум — із явним описом нюансів версій і пасток хибних спрацювань.',
      overview:
        'Під тиском аварійного мосту недбалий фільтр Wireshark (`wlan.sa` замість `wlan.addr`, старі імена `wlan_mgt.*`, які тихо ламаються, або змішування `&&` і `||` без дужок!) **ховає головний доказ** і забирає 30 критичних хвилин. Ця книга рецептів збирає перевірені фільтри відображення Wireshark 4.x разом із точними **застереженнями щодо пріоритету операторів, перейменувань версій і хибних спрацювань**, якими користуються інженери рівня Principal.',
      keyConcepts: [
        {
          term: 'Пастки MAC-фільтрів (`wlan.addr` проти `sa`/`da`/`ta`/`ra`/`bssid`)',
          detail: '`wlan.sa`/`wlan.da` відповідають логічним **Source/Destination**, тоді як `wlan.ta`/`wlan.ra` — безпосереднім радіо **Transmitter/Receiver** (різні у кадрах WDS/mesh/DS!). **`wlan.addr`** збігається з *будь-яким* із SA/DA/TA/RA — завжди перевіряйте, який напрямок важливий, перш ніж рахувати retries або дропи!'
        },
        {
          term: 'Логічний пріоритет і пастка `!=`',
          detail: 'У Wireshark вираз **`wlan.addr != aa:bb:cc:11:22:33`** обчислюється як **TRUE**, якщо *будь-яка* адреса в пакеті відрізняється від цього MAC — тож кадри *від* цього MAC усе одно потраплять у вибірку, бо *адресат* інший! Завжди заперечуйте безпечно: **`!(wlan.addr == aa:bb:cc:11:22:33)`**. Також беріть вирази з `||` у дужки при поєднанні з `&&`.'
        },
        {
          term: 'Фільтр захоплення (BPF) проти фільтра відображення',
          detail: 'Фільтри захоплення (`ether host ...`, `udp port 5246`) працюють *до* запису на диск через синтаксис libpcap BPF; фільтри відображення (`wlan.fc.type_subtype == 0x0c`, `eapol`) працюють *після* захоплення через дисектори Wireshark. Ніколи не вставляйте синтаксис Display Filter у поле Capture Filter!'
        }
      ],
      architectureDetails: [
        'Використовуйте **Coloring Rules та ізоляцію профілю** (наприклад, окремий профіль Wireshark `WiFi-Tshoot`), виділяючи Deauth/Disassoc червоним, Retries помаранчевим, EAPOL/802.1X бірюзовим і Beacons приглушено-сірим — це радикально скорочує час візуального пошуку.',
        'Пам’ятайте про **Decrypt-on-Fly проти Save-Filtered**: збереження лише відображених пакетів (`Export Specified Packets`) після вузького фільтра може випадково викинути **M1 (`ANonce`)** чи **Beacon RSN IE**, потрібні колезі! Завжди зберігайте недоторкану сиру майстер-копію.',
        'Передумова та попередження про ризики: уникайте живих захоплень `tshark` / Wireshark GUI на слабких jump-хостах проти 10 Gbps SPAN-портів без BPF Capture Filters — дропи кільцевого буфера створюють фальшиві графіки втрат пакетів, що хибно звинувачують мережу!',
        'Детермінований відкат: чисто експортуйте свій профіль `WiFi-Tshoot`; скидайте тимчасові правила `Decode As` при перемиканні між лабораторними трасами.'
      ],
      cliTitles: [
        'Перевірена книга рецептів фільтрів відображення Wireshark 4.x (готові до копіювання)',
        'Консольне витягнення підсумків `tshark` (без GUI, симульована лаба)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): застосування `!(wlan.addr == ...)` повністю прибирає кожен пакет, що торкається хоста (0 хибних спрацювань проти сирого `!=`), а `dhcp` (Wireshark 3+/4.x) чисто виявляє обмін DHCP Discover/Offer/Ack без застарілих ідентифікаторів `bootp` або `wlan_mgt`.',
      comparisonTable: {
        title: 'Класичні нюанси версій і пастки хибних спрацювань фільтрів Wireshark',
        headers: ['Старий / хибний фільтр', 'Як ламається', 'Перевірена заміна Wireshark 4.x'],
        rows: [
          ['`wlan.addr != aa:bb:cc:11:22:33`', 'Хибні спрацювання (збігається протилежне поле!)', '`!(wlan.addr == aa:bb:cc:11:22:33)`'],
          ['`wlan_mgt.ssid == "CORP"`', 'Застарілий (<2.4); може падати у 4.x', '`wlan.ssid == "CORP"`'],
          ['`bootp` (фільтр DHCP)', 'Плутанина перейменування (<3.0)', '`dhcp` (звірте версію в автодоповненні)'],
          ['`wlan.sa == X && eapol \\|\\| dns`', 'Помилка пріоритету повертає ВЕСЬ DNS!', '`wlan.sa == X && (eapol \\|\\| dns)`'],
          ['Використання `wlan.fc.retry == 1` у Capture Filter', 'Помилка синтаксису (лише BPF!)', 'Вводьте у рядок **Display Filter**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Аналітик фільтрує `wlan.addr == 00:53:cc:09:99:11 && eapol || wlan.fc.type_subtype == 0x0c` і хибно звітує про «масовий deauth-флуд проти нашого ноутбука»',
          causes: [
            'Відсутність дужок навколо `||` змусила Wireshark показати *кожний* кадр Deauth у всій будівлі серед *усіх* клієнтів!'
          ],
          resolution: [
            'Явно групуйте логічні альтернативи: `wlan.addr == 00:53:cc:09:99:11 && (eapol || wlan.fc.type_subtype == 0x0c)`.'
          ]
        },
        {
          symptom: 'Збережений відфільтрований pcap, надісланий у Cisco TAC, не розшифровує дані WPA2, хоча TAC має лабораторний PSK',
          causes: [
            'Експорт із вузьким фільтром відображення викинув пакети рукостискання `M1–M4` із збереженого файлу.'
          ],
          resolution: [
            'Завжди зберігайте недоторкану сиру майстер-трасу або явно додавайте `(eapol || ...)` перед експортом зрізів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому **`wlan.addr != 00:53:cc:09:99:11`** усе одно показує пакети, надіслані `00:53:cc:09:99:11`, у Wireshark?',
          a: 'B1-B2: Бо адреса отримувача в тому ж пакеті *не* дорівнює цьому MAC, тож Wireshark повертає «true». Деталі Senior: Багатозначні поля на кшталт `wlan.addr` (що охоплює SA/DA/TA/RA/BSSID) обчислюють `!=` як «щонайменше одне поле не рівне». Використовуйте **`!(wlan.addr == 00:53:cc:09:99:11)`**, щоб точно виключити всі пакети за участю цього MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між `wlan.sa` і `wlan.ta` у пакетному захопленні 802.11?',
          a: 'B1-B2: `SA` — початковий відправник даних; `TA` — радіоантена, що передає цей хоп по повітрю. Деталі Senior: У низхідному трафіку від проводового сервера через AP до ноутбука **`SA`** — це MAC сервера/шлюзу, а **`TA`** — BSSID/радіо MAC точки доступу. Для вимірювання RF retries на конкретному радіоканалі фільтруйте за **`wlan.ta`**.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому НІКОЛИ не слід вставляти `wlan.fc.type_subtype == 0x0c` у поле Capture Filter у Wireshark?',
          a: 'B1-B2: Capture filters і Display filters використовують абсолютно різні мови. Деталі Senior: Capture filters використовують синтаксис libpcap **BPF** (швидке відсіювання до запису на диск), тоді як Display filters застосовують багаті дисектори протоколів Wireshark (`wlan.*`, `eapol`, `dhcp`). Завжди перевіряйте, що рядок фільтра став **зеленим** перед запуском.',
          difficulty: 'Senior'
        },
        {
          q: 'Назвіть два типові перейменування старих фільтрів Wireshark, об які спотикаються інженери, читаючи старі шпаргалки 802.11.',
          a: 'B1-B2: `wlan_mgt.*` стало `wlan.*`, а `bootp` стало `dhcp`. Деталі Senior: Wireshark 2.4+ об’єднав теговані параметри `wlan_mgt` у `wlan.*` (наприклад, `wlan.ssid`, `wlan.tag.number`), а Wireshark 3.0+ перейменував `bootp` на `dhcp`. Старі фільтри `ssl` також перейшли на `tls`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виправлення 4 зламаних фільтрів відображення Wireshark',
        objectives: [
          'Знаходити помилки `!=`, пріоритету, BPF-vs-display і старих назв полів',
          'Безпечно експортувати зрізи без втрати EAPOL M1–M4',
          'Користуватися консольними CSV-підсумками `tshark`'
        ],
        steps: [
          'Перепишіть `wlan.addr != 00:53:cc:09:99:11 && wlan_mgt.ssid == "CORP" || bootp` у безпомилковий синтаксис Wireshark 4.x.',
          'Поясніть, чому фільтр виключно за `wlan.sa` губить половину двонапрямного рукостискання EAPOL.',
          'Складіть однорядкову команду `tshark`, що витягує часову мітку, TA, RA, підтип, retry та коди Reason/Status.'
        ]
      }
    },
    {
      title: 'Produkcyjny cookbook filtrów Wireshark: zmiany wersji i ostrzeżenia o false-positive',
      designBrief:
        'Utrzymuj sprawdzony w boju zbiór filtrów wyświetlania Wireshark 4.x dla Wi-Fi — onboarding, RF/retries, roaming, EAPOL/RADIUS, DHCP/DNS, CAPWAP i szum broadcast — z jawnym opisem zmian wersji oraz pułapek fałszywych trafień.',
      overview:
        'Pod presją mostka awaryjnego niechlujny filtr Wiresharka (`wlan.sa` zamiast `wlan.addr`, stare pola `wlan_mgt.*` zawodzące po cichu albo mieszanie `&&` i `||` bez nawiasów!) **ukrywa główny dowód** i marnuje 30 krytycznych minut. Ten cookbook zbiera zweryfikowane filtry wyświetlania Wireshark 4.x wraz z dokładnymi **pułapkami priorytetu operatorów, zmian nazw między wersjami i false-positive** używanymi przez inżynierów Principal.',
      keyConcepts: [
        {
          term: 'Pułapki filtrów MAC (`wlan.addr` vs `sa`/`da`/`ta`/`ra`/`bssid`)',
          detail: '`wlan.sa`/`wlan.da` dopasowują logiczne **Source/Destination**, a `wlan.ta`/`wlan.ra` — bezpośrednie radiowe **Transmitter/Receiver** (różne w ramkach WDS/mesh/DS!). **`wlan.addr`** pasuje do *dowolnego* z SA/DA/TA/RA — zawsze sprawdź, który kierunek ma znaczenie przy liczeniu retries lub dropów!'
        },
        {
          term: 'Priorytet logiczny i pułapka `!=`',
          detail: 'W Wiresharku **`wlan.addr != aa:bb:cc:11:22:33`** daje **TRUE**, gdy *dowolny* adres w pakiecie różni się od tego MAC — więc ramki *od* tego MAC wciąż przechodzą, bo *odbiorca* jest inny! Zawsze neguj bezpiecznie: **`!(wlan.addr == aa:bb:cc:11:22:33)`**. Również obejmuj wyrażenia `||` nawiasami przy łączeniu z `&&`.'
        },
        {
          term: 'Capture Filter (BPF) vs Display Filter',
          detail: 'Filtry przechwytywania (`ether host ...`, `udp port 5246`) działają *przed* zapisem na dysk w składni libpcap BPF; filtry wyświetlania (`wlan.fc.type_subtype == 0x0c`, `eapol`) działają *po* nagraniu na dissectorach Wiresharka. Nigdy nie wklejaj Display Filter do pola Capture Filter!'
        }
      ],
      architectureDetails: [
        'Stosuj **Coloring Rules i izolację profilu** (np. dedykowany profil Wireshark `WiFi-Tshoot`) kolorując Deauth/Disassoc na czerwono, Retries na pomarańczowo, EAPOL/802.1X na morsko i Beacony na stonowaną szarość — znacznie skraca to czas wizualnej analizy.',
        'Pamiętaj o **Decrypt-on-Fly vs Save-Filtered**: eksport samych wyświetlonych pakietów (`Export Specified Packets`) po wąskim filtrze potrafi przypadkiem wyciąć **M1 (`ANonce`)** lub **Beacon RSN IE** potrzebne koledze! Zawsze zachowuj nienaruszoną surową kopię master.',
        'Warunek wstępny i ostrzeżenie o ryzyku: unikaj żywego uruchamiania `tshark` / Wireshark GUI na słabych stacjach jump box wobec portów SPAN 10 Gbps bez filtrów BPF Capture — dropy bufora pierścieniowego tworzą fałszywe wykresy strat pakietów!',
        'Deterministyczne wycofanie: czysto eksportuj swój profil `WiFi-Tshoot`; przywracaj tymczasowe reguły `Decode As` podczas przełączania się między śladami labowymi.'
      ],
      cliTitles: [
        'Zweryfikowany cookbook filtrów wyświetlania Wireshark 4.x (gotowe do kopiowania)',
        'Podsumowanie bez GUI w `tshark` (symulowane użycie labowe)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): zastosowanie `!(wlan.addr == ...)` usuwa każdy pakiet dotykający hosta (0 fałszywych trafień vs surowe `!=`), a `dhcp` (Wireshark 3+/4.x) czysto ujawnia wymianę DHCP Discover/Offer/Ack bez przestarzałych identyfikatorów `bootp` lub `wlan_mgt`.',
      comparisonTable: {
        title: 'Klasyczne zmiany wersji i pułapki false-positive filtrów Wireshark',
        headers: ['Stary / błędny filtr', 'Tryb awarii', 'Zweryfikowany zamiennik Wireshark 4.x'],
        rows: [
          ['`wlan.addr != aa:bb:cc:11:22:33`', 'False positive (pasuje przeciwne pole!)', '`!(wlan.addr == aa:bb:cc:11:22:33)`'],
          ['`wlan_mgt.ssid == "CORP"`', 'Przestarzałe (<2.4); może zawodzić w 4.x', '`wlan.ssid == "CORP"`'],
          ['`bootp` (filtr DHCP)', 'Zamieszanie po zmianie nazwy (<3.0)', '`dhcp` (sprawdź wersję w autouzupełnianiu)'],
          ['`wlan.sa == X && eapol \\|\\| dns`', 'Błąd priorytetu zwraca CAŁY ruch DNS!', '`wlan.sa == X && (eapol \\|\\| dns)`'],
          ['Użycie `wlan.fc.retry == 1` w Capture Filter', 'Błąd składni (tylko BPF!)', 'Wpisz w pasku **Display Filter**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Analityk filtruje `wlan.addr == 00:53:cc:09:99:11 && eapol || wlan.fc.type_subtype == 0x0c` i błędnie raportuje „masowy flood deauth w naszego laptopa”',
          causes: [
            'Brak nawiasów wokół `||` spowodował wyświetlenie *każdej* ramki Deauth w całym budynku dla *wszystkich* klientów!'
          ],
          resolution: [
            'Jawnie grupuj alternatywy logiczne: `wlan.addr == 00:53:cc:09:99:11 && (eapol || wlan.fc.type_subtype == 0x0c)`.'
          ]
        },
        {
          symptom: 'Zapisany odfiltrowany plik pcap wysłany do Cisco TAC nie odszyfrowuje danych WPA2, mimo że TAC ma labowy PSK',
          causes: [
            'Eksport z wąskim filtrem wyświetlania wyciął pakiety handshake `M1–M4` z wyeksportowanego pliku.'
          ],
          resolution: [
            'Zawsze zachowuj nietknięty surowy plik master albo jawnie dołączaj ramki `(eapol || ...)` przed eksportem wycinków.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego **`wlan.addr != 00:53:cc:09:99:11`** wciąż pokazuje pakiety wysłane przez `00:53:cc:09:99:11` w Wiresharku?',
          a: 'B1-B2: Ponieważ adres docelowy w tym samym pakiecie *nie* równa się temu MAC, więc Wireshark zwraca „prawda”. Szczegół Senior: Pola wielowartościowe jak `wlan.addr` (obejmujące SA/DA/TA/RA/BSSID) oceniają `!=` jako „przynajmniej jedno pole jest różne”. Stosuj **`!(wlan.addr == 00:53:cc:09:99:11)`**, by dokładnie wykluczyć wszystkie pakiety dotykające tego MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między `wlan.sa` a `wlan.ta` w śladzie 802.11?',
          a: 'B1-B2: `SA` to pierwotny nadawca danych; `TA` to antena radiowa nadająca ten skok w powietrzu. Szczegół Senior: W ruchu downlink z serwera kablowego przez AP do laptopa **`SA`** to MAC serwera/bramy, podczas gdy **`TA`** to BSSID/MAC radiowy AP. Do liczenia retransmisji RF na konkretnym łączu radiowym filtruj po **`wlan.ta`**.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego NIGDY nie wolno wklejać `wlan.fc.type_subtype == 0x0c` do pola Capture Filter w Wiresharku?',
          a: 'B1-B2: Filtry Capture i Display używają zupełnie różnych języków. Szczegół Senior: Capture filters korzystają ze składni libpcap **BPF** (szybka ocena przed zapisem na dysk), a Display filters z rozbudowanych dissectorów Wiresharka (`wlan.*`, `eapol`, `dhcp`). Zawsze sprawdzaj, czy pasek filtra zaświeci się na **zielono**.',
          difficulty: 'Senior'
        },
        {
          q: 'Wymień dwie częste zmiany nazw starszych filtrów Wiresharka mylące inżynierów czytających stare ściągawki 802.11.',
          a: 'B1-B2: `wlan_mgt.*` zmieniło się na `wlan.*`, a `bootp` na `dhcp`. Szczegół Senior: Wireshark 2.4+ scalił tagowane parametry `wlan_mgt` pod `wlan.*` (np. `wlan.ssid`, `wlan.tag.number`), a Wireshark 3.0+ przemianował `bootp` na `dhcp`. Starsze filtry `ssl` również przeszły na `tls`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Naprawa 4 zepsutych filtrów wyświetlania Wireshark',
        objectives: [
          'Wychwyć błędy `!=`, priorytetu, BPF-vs-display i starych nazw pól',
          'Bezpiecznie eksportuj wycinki bez utraty EAPOL M1–M4',
          'Korzystaj z bezokienkowych podsumowań CSV `tshark`'
        ],
        steps: [
          'Przepisz `wlan.addr != 00:53:cc:09:99:11 && wlan_mgt.ssid == "CORP" || bootp` na bezbłędną składnię Wireshark 4.x.',
          'Wyjaśnij, dlaczego filtrowanie wyłącznie po `wlan.sa` gubi połowę dwukierunkowego handshake EAPOL.',
          'Zbuduj jednolinijkowe polecenie `tshark` wyciągające znacznik czasu, TA, RA, podtyp, retry i kody Reason/Status.'
        ]
      }
    }
  );

  // =========================================================================
  // 19. wifi-pcap-mcast-bcast-airtime
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-mcast-bcast-airtime',
    {
      title: 'Шторми ефірного часу Broadcast і Multicast: mDNS, ARP, SSDP, Multicast-to-Unicast і пробудження DTIM',
      designBrief:
        'Кількісно оцінити й усунути тихий колапс ефіру, спричинений **штормами ARP, mDNS (BonJour), SSDP, NetBIOS та IPv6 RA**, які передаються на низьких обов’язкових швидкостях після **DTIM-біконів** — та оцінити компроміси **mDNS Gateway**, **ARP Proxy/Broadcast Filter** і **Multicast-to-Unicast (DMS)**.',
      overview:
        'Плоскі безпроводові VLAN `/20` чи `/19`, набиті 1 500 смартфонами, Apple TV, принтерами та ноутбуками Windows, тихо знищують ємність Wi-Fi без жодного повідомлення про помилку! Кожен **широкомовний L2-кадр (`ff:ff:ff:ff:ff:ff`)** і **нефільтрований мультикаст (`01:00:5e:xx` / `33:33:xx`)** мусить буферизуватися до кожного **DTIM Beacon** і передаватися на **найнижчій обов’язковій швидкості (без ACK, без retries, без швидкої модуляції MCS!)**, пробуджуючи кожне спляче мобільне радіо й спалюючи величезний обсяг ефірного часу.',
      keyConcepts: [
        {
          term: 'Чому Broadcast/Multicast коштує в 10–50 разів більше ефірного часу',
          detail: 'Unicast Wi-Fi передається на швидкостях, наприклад, 144–600+ Mbps із Block-ACK. Broadcast/Multicast передається на **найнижчій увімкненій базовій/обов’язковій швидкості** (наприклад, 6 чи 12 Mbps — або катастрофічному **1 Mbps** у старому 2.4 GHz!) без повторних передач, різко збільшуючи зайнятість ефіру.'
        },
        {
          term: 'Вплив пробуджень DTIM на батарею і сон',
          detail: 'AP буферизують Broadcast/Multicast-кадри й випускають їх одразу після кожного **DTIM beacon** (біт мультикасту `TIM` = 1). Високий потік ARP/mDNS змушує сотні батарейних сканерів, телефонів та IoT-датчиків не засинати — розряджаючи акумулятори й провокуючи переповнення буферів!'
        },
        {
          term: 'Компроміс Multicast-to-Unicast (DMS / VideoStream)',
          detail: 'Перетворення низькошвидкісних мультикаст-потоків на unicast **для кожного клієнта** прискорює доставку й додає ACK для *малих* груп (наприклад, 5 ноутбуків на презентації), **але підриває ефір**, якщо бездумно ввімкнути його на величезних штормах SSDP/mDNS із 80 клієнтами на AP (1 пакет стає 80 копіями unicast!).'
        }
      ],
      architectureDetails: [
        'Атакуйте **першопричини** в точному порядку пріоритету: (1) зменште розмір VLAN або увімкніть **Client Isolation / Peer-to-Peer Blocking** на гостьових/публічних SSID, (2) увімкніть **ARP Proxy / Broadcast Suppression**, де це підтримується на Catalyst 9800, (3) замініть плоский флуд mDNS на **mDNS Gateway** / точкові політики сервісів і (4) відкидайте непотрібні **NetBIOS/LLMNR/SSDP** у безпроводових VLAN.',
        'Перевіряйте **`show wireless stats multicast`** на WLC поруч із часткою байтів broadcast/multicast у Wireshark (`eth.dst[0] & 1` на кабелі, `wlan.ra[0] & 1` у повітрі), щоб відокремити реальні відеопотоки від паразитного шуму mDNS/ARP.',
        'Передумова та попередження про ризики: ніколи сліпо не блокуйте *весь* мультикаст (`01:00:5e:00:00:00/24`) або IPv6 link-local `ff02::` — блокування IPv6 **Neighbor Discovery (ND/RA)** чи DHCP/mDNS, потрібних Apple AirPlay/Chromecast, миттєво ламає робочі процеси!',
        'Детермінований відкат: збережіть налаштування придушення `broadcast/multicast` у Policy Profile і політики `mdns-sd` перед змінами; перевірте AirPlay/друк/IPv6 RA на канарейковому VLAN перед глобальним розгортанням.'
      ],
      cliTitles: [
        'Симульований розклад шторму Broadcast / Multicast (синтетична лаба)',
        'Фільтри Wireshark 4.x і перевірки Multicast/ARP на Catalyst 9800 (симульовано)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): фільтр `wlan.ra[0] & 1 == 1` виявляє `253 pps` broadcast/multicast-трафіку ARP/mDNS/SSDP, що передається на обов’язковій швидкості `6 Mbps` після DTIM-біконів у плоскому VLAN `/20`. Увімкнення цільового ARP Proxy, фільтрації mDNS Gateway і підняття обов’язкової швидкості (після аудиту старих клієнтів) різко скорочує груповий ефір зі збереженням IPv6 ND/RA.',
      comparisonTable: {
        title: 'Типові винуватці групового Wi-Fi трафіку та безпечні засоби контролю',
        headers: ['Тип трафіку', 'L2 призначення / порт', 'Потрібен на Wi-Fi?', 'Безпечний корпоративний контроль'],
        rows: [
          ['**ARP Flood**', '`ff:ff:ff:ff:ff:ff`', 'Базова IPv4 L2-резолюція', 'Менші L2-домени, ARP Proxy/придушення broadcast'],
          ['**mDNS (Bonjour)**', '`01:00:5e:00:00:fb` / UDP 5353', 'AirPrint / AirPlay / Cast', 'mDNS Gateway / політики видимості на рівні сервісів'],
          ['**SSDP / UPnP**', '`01:00:5e:ff:ff:fa` / UDP 1900', 'Зазвичай НІ в корпоративній', 'Відкидати/фільтрувати на corp і guest SSID, якщо застосунок не вимагає'],
          ['**IPv6 ND / RA**', '`33:33:xx:xx:xx:xx` / ICMPv6', '**ТАК** (якщо IPv6 увімкнено)', 'Ніколи не блокувати сліпо; використовуйте RA Guard проти підробок']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Високощільна університетська лекційна зала показує `Channel Utilization: 68%`, навіть коли студенти майже нічого не завантажують',
          causes: [
            'Плоский студентський VLAN `/19` із 2 500 телефонами постійно розсилає ARP, mDNS, SSDP та NetBIOS на низьких обов’язкових швидкостях.'
          ],
          resolution: [
            'Запустіть у Wireshark `wlan.ra[0] & 1 == 1` + Statistics -> Protocol Hierarchy для ранжування винуватців за pps.',
            'Розділіть на менші VLAN/VLAN-групи, увімкніть фільтрацію ARP/Broadcast і розгорніть mDNS Gateway замість флуду.'
          ]
        },
        {
          symptom: 'Після глобального ввімкнення `Multicast-to-Unicast` на зашумленому SSDP гостьовому VLAN пропускна здатність просіла ще сильніше',
          causes: [
            'Перетворення 1 мультикаст-пакета SSDP/mDNS на 60 окремих unicast-копій на AP помножило загальний обсяг кадрів у 60 разів!'
          ],
          resolution: [
            'Спершу відфільтруйте паразитні протоколи виявлення (SSDP/NetBIOS/необмежений mDNS), а Multicast-to-Unicast обмежуйте лише цільовими малочисельними медіапотоками.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому один шторм ARP broadcast на 100 pps шкодить Wi-Fi набагато більше, ніж завантаження TCP unicast на 100 pps?',
          a: 'B1-B2: Широкомовні пакети надсилаються на найповільнішій базовій швидкості без сучасного прискорення Wi-Fi, спалюючи набагато більше ефіру. Деталі Senior: Unicast використовує високі швидкості MCS (сотні Mbps) і Block-ACK. Broadcast/Multicast мусить передаватися на **найнижчій обов’язковій швидкості** (часто 1–6 Mbps), щоб *кожен* клієнт зміг його декодувати, без ACK і адаптації швидкості — витрачаючи в 10–50 разів більше ефіру на байт І пробуджуючи сплячі радіо на кожному DTIM-біконі.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому НІКОЛИ не можна сліпо блокувати link-local мультикаст IPv6 `ff02::/16` під час чищення шумного Wi-Fi VLAN?',
          a: 'B1-B2: Бо IPv6 використовує ці пакети для пошуку маршрутизаторів та IP-адрес (замість ARP). Деталі Senior: IPv6 замінює IPv4 ARP/broadcast на **Neighbor Solicitation/Advertisement і Router Advertisements** усередині `ff02::1` / solicited-node multicast. Блокування `ff02::/16` миттєво ламає IPv6 SLAAC/DHCPv6/резолюцію шлюзу — використовуйте RA Guard і цільову фільтрацію протоколів (SSDP/NetBIOS).',
          difficulty: 'Senior'
        },
        {
          q: 'Як **Multicast-to-Unicast** допомагає IPTV на 5 ноутбуках, але *знищує* конференц-зал із 80 телефонами, що спамлять SSDP?',
          a: 'B1-B2: Він робить окрему копію для кожного пристрою — чудово для 5 пристроїв, жахливо для 80 шумних. Деталі Senior: Конвертація multicast у unicast дає вищі MCS і надійність ACK для кожного клієнта, економлячи ефір, коли отримувачів мало. На нефільтрованому плоскому VLAN із 80 клієнтами, що шлють mDNS/SSDP, множення кожного пакета на 80 миттєво переповнює радіочергу AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо перевіряти `wlan.tim.bmapctl.multicast == 1` усередині кадру Beacon?',
          a: 'B1-B2: Він каже сплячим телефонам: «є буферизовані broadcast/multicast дані — прокинься прямо зараз!». Деталі Senior: Біт мультикасту TIM (Traffic Indication Map) усередині **DTIM Beacon** одночасно будить усіх клієнтів в енергозбереженні для прийому групового трафіку. Постійний `multicast == 1` на кожному DTIM підтверджує безперервний груповий шум, що садить батареї смартфонів і сканерів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ранжування вартості ефіру та безпечна політика придушення broadcast',
        objectives: [
          'Вимірювати pps групового Wi-Fi трафіку у Wireshark',
          'Відрізняти паразитний SSDP/mDNS від критичного IPv6 ND/RA',
          'Запобігати підсиленню трафіку через Multicast-to-Unicast'
        ],
        steps: [
          'Розрахуйте приблизне співвідношення ефірного часу для 1 000-байтного кадру на `1 Mbps` проти `144 Mbps` (ілюструючи роль базових швидкостей).',
          'Складіть план `wlan.ra[0] & 1 == 1` + Protocol Hierarchy для ранжування топ-3 шумних протоколів у симульованому кампусному VLAN `/20`.',
          'Сформуйте безпечний порядок дій, що захищає AirPrint/mDNS через політики Gateway та зберігає IPv6 RA.'
        ]
      }
    },
    {
      title: 'Burze czasu antenowego Broadcast i Multicast: mDNS, ARP, SSDP, Multicast-to-Unicast i wybudzenia DTIM',
      designBrief:
        'Zmierz i usuń cichy paraliż czasu antenowego wywołany przez **burze ARP, mDNS (BonJour), SSDP, NetBIOS i IPv6 RA** nadawane z niskimi prędkościami bazowymi po **beaconach DTIM** — oraz oceń kompromisy **mDNS Gateway**, **ARP Proxy/Broadcast Filter** i **Multicast-to-Unicast (DMS)**.',
      overview:
        'Płaskie bezprzewodowe VLAN-y `/20` lub `/19` pełne 1 500 smartfonów, Apple TV, drukarek i laptopów Windows po cichu niszczą pojemność Wi-Fi bez ani jednego błędu! Każda **ramka broadcast L2 (`ff:ff:ff:ff:ff:ff`)** i **niefiltrowany multicast (`01:00:5e:xx` / `33:33:xx`)** muszą być buforowane do każdego **DTIM Beacon** i nadawane z **najniższą obowiązkową prędkością (bez ACK, bez retries, bez szybkiej modulacji MCS!)**, budząc każde uśpione radio mobilne i pochłaniając ogromną część czasu antenowego.',
      keyConcepts: [
        {
          term: 'Dlaczego Broadcast/Multicast kosztuje 10–50x więcej czasu antenowego',
          detail: 'Unicast Wi-Fi leci np. z prędkością 144–600+ Mbps z Block-ACK. Broadcast/Multicast musi lecieć z **najniższą włączoną bazową/obowiązkową prędkością** (np. 6 lub 12 Mbps — albo katastrofalne **1 Mbps** w starym 2.4 GHz!) bez retransmisji, drastycznie wydłużając zajętość kanału.'
        },
        {
          term: 'Wpływ wybudzeń DTIM na baterię i uśpienie',
          detail: 'AP buforują ramki Broadcast/Multicast i uwalniają je zaraz po każdym **DTIM beacon** (bit multicast `TIM` = 1). Intensywny szum ARP/mDNS zmusza setki bateryjnych skanerów, telefonów i czujników IoT do ciągłego czuwania — rozładowując baterie i przepełniając bufory!'
        },
        {
          term: 'Kompromis Multicast-to-Unicast (DMS / VideoStream)',
          detail: 'Konwersja wolnego multicastu do unicastu **per klient** przyspiesza transmisję i dodaje ACK dla *małych* grup (np. 5 laptopów na prezentacji), **lecz rozsadza czas antenowy**, jeśli włączy się ją w ciemno przy wielkich burzach SSDP/mDNS z 80 klientami na AP (1 pakiet zmienia się w 80 kopii unicast!).'
        }
      ],
      architectureDetails: [
        'Uderzaj w **źródła** w dokładnej kolejności priorytetów: (1) zmniejsz VLAN-y lub włącz **Client Isolation / Peer-to-Peer Blocking** na gościnnych/publicznych SSID, (2) włącz **ARP Proxy / Broadcast Suppression**, gdzie wspiera to Catalyst 9800, (3) zastąp płaski flood mDNS przez **mDNS Gateway** / zawężone polityki usług i (4) wycinaj zbędne **NetBIOS/LLMNR/SSDP** w VLAN-ach bezprzewodowych.',
        'Monitoruj **`show wireless stats multicast`** na WLC razem z udziałem bajtów broadcast/multicast w Wiresharku (`eth.dst[0] & 1` na kablu, `wlan.ra[0] & 1` w powietrzu), aby oddzielić realne strumienie wideo od pasożytniczego szumu mDNS/ARP.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie wycinaj w ciemno *całego* multicastu (`01:00:5e:00:00:00/24`) ani link-local IPv6 `ff02::` — blokada IPv6 **Neighbor Discovery (ND/RA)** lub DHCP/mDNS wymaganych przez Apple AirPlay/Chromecast natychmiast psuje krytyczne procesy!',
        'Deterministyczne wycofanie: zapisz ustawienia tłumienia `broadcast/multicast` w Policy Profile oraz polityki `mdns-sd` przed zmianą; przetestuj AirPlay/druk/IPv6 RA na kanarkowym VLAN przed wdrożeniem globalnym.'
      ],
      cliTitles: [
        'Symulowany rozkład burzy Broadcast / Multicast (syntetyczny ślad labowy)',
        'Filtry Wireshark 4.x i audyt Multicast/ARP na Catalyst 9800 (symulowane)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): filtr `wlan.ra[0] & 1 == 1` ujawnia `253 pps` ruchu broadcast/multicast ARP/mDNS/SSDP wysyłanego z prędkością obowiązkową `6 Mbps` po beaconach DTIM w płaskim VLAN `/20`. Włączenie celowanego ARP Proxy, filtrowania mDNS Gateway i podniesienie prędkości obowiązkowej (po audycie starszych klientów) drastycznie redukuje zajętość kanału przy zachowaniu IPv6 ND/RA.',
      comparisonTable: {
        title: 'Typowi sprawcy ruchu grupowego Wi-Fi i bezpieczne kontrole',
        headers: ['Typ ruchu', 'L2 docelowy / port', 'Wymagany w Wi-Fi?', 'Bezpieczna kontrola enterprise'],
        rows: [
          ['**ARP Flood**', '`ff:ff:ff:ff:ff:ff`', 'Podstawowa rezolucja L2 IPv4', 'Mniejsze domeny L2, ARP Proxy/tłumienie broadcast'],
          ['**mDNS (Bonjour)**', '`01:00:5e:00:00:fb` / UDP 5353', 'AirPrint / AirPlay / Cast', 'mDNS Gateway / zawężanie na poziomie usług'],
          ['**SSDP / UPnP**', '`01:00:5e:ff:ff:fa` / UDP 1900', 'Zwykle NIE w sieci firmowej', 'Blokuj/filtruj na corp i guest SSID, chyba że aplikacja wymaga'],
          ['**IPv6 ND / RA**', '`33:33:xx:xx:xx:xx` / ICMPv6', '**TAK** (jeśli IPv6 aktywny)', 'Nigdy nie blokuj w ciemno; stosuj RA Guard na fałszywe RA']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Gęsta aula uczelniana pokazuje `Channel Utilization: 68%`, mimo że studenci prawie nic nie pobierają',
          causes: [
            'Płaski studencki VLAN `/19` z 2 500 telefonami ciągle rozgłasza ARP, mDNS, SSDP i NetBIOS z niskimi prędkościami bazowymi.'
          ],
          resolution: [
            'Uruchom w Wiresharku `wlan.ra[0] & 1 == 1` + Statistics -> Protocol Hierarchy, aby posortować winowajców wg pps.',
            'Podziel na mniejsze VLAN-y/grupy VLAN, włącz filtrowanie ARP/Broadcast i wdróż mDNS Gateway zamiast zalewania.'
          ]
        },
        {
          symptom: 'Po globalnym włączeniu `Multicast-to-Unicast` na hałaśliwym gościnnym VLAN z SSDP przepustowość spadła jeszcze bardziej',
          causes: [
            'Zamiana 1 pakietu multicast SSDP/mDNS na 60 osobnych kopii unicast per AP pomnożyła całkowitą liczbę ramek 60x!'
          ],
          resolution: [
            'Najpierw wytnij pasożytnicze protokoły odkrywania (SSDP/NetBIOS/nieograniczony mDNS), a Multicast-to-Unicast ogranicz wyłącznie do celowych nielicznych strumieni wideo.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego pojedynczy flood ARP broadcast 100 pps szkodzi Wi-Fi znacznie bardziej niż pobieranie TCP unicast 100 pps?',
          a: 'B1-B2: Broadcasty lecą z najwolniejszą prędkością bazową bez szybkiej akceleracji Wi-Fi, pożerając znacznie więcej czasu antenowego. Szczegół Senior: Unicast korzysta z wysokich MCS (setki Mbps) i Block-ACK. Broadcast/Multicast musi być nadawany z **najniższą prędkością obowiązkową** (często 1–6 Mbps), by *każdy* klient go odczytał, bez ACK i adaptacji — zużywając 10–50x więcej czasu per bajt ORAZ budząc uśpione radia przy każdym DTIM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego NIGDY nie wolno blokować na ślepo link-local multicast IPv6 `ff02::/16` przy czyszczeniu głośnego VLAN Wi-Fi?',
          a: 'B1-B2: Ponieważ IPv6 potrzebuje tych pakietów do znajdowania routerów i adresów IP (zamiast ARP). Szczegół Senior: IPv6 zastępuje IPv4 ARP/broadcast mechanizmami **Neighbor Solicitation/Advertisement i Router Advertisements** w `ff02::1` / solicited-node multicast. Zablokowanie `ff02::/16` natychmiast psuje IPv6 SLAAC/DHCPv6/bramę — stosuj RA Guard oraz celowane filtrowanie (SSDP/NetBIOS).',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób **Multicast-to-Unicast** pomaga IPTV na 5 laptopach, ale *rujnuje* salę z 80 telefonami spamującymi SSDP?',
          a: 'B1-B2: Tworzy osobną kopię dla każdego urządzenia — świetne dla 5, fatalne dla 80 głośnych. Szczegół Senior: Konwersja multicast do unicastu daje wyższe MCS i niezawodność ACK na klienta, oszczędzając czas przy małej liczbie odbiorców. Na niefiltrowanym płaskim VLAN z 80 klientami ślącymi mDNS/SSDP mnożenie każdego pakietu x80 natychmiast zapycha kolejkę radiową AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Po co sprawdzać `wlan.tim.bmapctl.multicast == 1` w ramce Beacon?',
          a: 'B1-B2: Informuje uśpione telefony: „czekają zbuforowane dane broadcast/multicast — obudźcie się teraz!”. Szczegół Senior: Bit multicast TIM (Traffic Indication Map) w **DTIM Beacon** jednocześnie budzi klientów w trybie oszczędzania energii dla ruchu grupowego. Ciągłe `multicast == 1` na każdym DTIM potwierdza nieprzerwany szum grupowy drenujący baterie telefonów i skanerów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ranking kosztu antenowego i bezpieczna polityka tłumienia broadcast',
        objectives: [
          'Zmierz pps ruchu grupowego Wi-Fi w Wiresharku',
          'Odróżnij pasożytniczy SSDP/mDNS od niezbędnego IPv6 ND/RA',
          'Zapobiegaj amplifikacji przez Multicast-to-Unicast'
        ],
        steps: [
          'Policz orientacyjny stosunek czasu antenowego dla ramki 1 000 B wysłanej przy `1 Mbps` vs `144 Mbps` (ilustrując znaczenie prędkości bazowych).',
          'Ułóż plan `wlan.ra[0] & 1 == 1` + Protocol Hierarchy do rankingu 3 najgłośniejszych protokołów na symulowanym VLAN `/20`.',
          'Zaprojektuj bezpieczną kolejność wdrożenia chroniącą AirPrint/mDNS przez polityki Gateway oraz zachowującą IPv6 RA.'
        ]
      }
    }
  );

  // =========================================================================
  // 20. wifi-pcap-rogue-deauth-wips-triage
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-pcap-rogue-deauth-wips-triage',
    {
      title: 'Захисне виявлення Deauth-флудів, індикаторів Evil Twin і кореляція доказів WIPS',
      designBrief:
        'Проводити виключно **захисний** тріаж безпеки Wi-Fi за допомогою Wireshark і телеметрії WIPS/Rogue на Catalyst 9800 — виявлення підроблених флудів Deauthentication, індикаторів підміни Evil Twin / Karma, меж захисту **802.11w/PMF** та безпечної фізичної кореляції сповіщень.',
      overview:
        'Несанкціоноване втручання у Wi-Fi зазвичай залишає чіткі, безпомилкові відбитки у захопленнях кадрів керування: **флуди Deauthentication (`0x0c`)**, які підробляють BSSID точки доступу з **аномальними стрибками номера послідовності** та **іншим Radiotap RSSI**, або **Evil Twin AP**, що транслюють корпоративний SSID зі **зниженою безпекою (Open/WPA2 проти WPA3)**, **невірним OUI/вендорними IE** або без **802.11w PMF**. Завжди виконуйте лише **захисне виявлення та фізичну кореляцію** — ніколи не запускайте зустрічні атаки deauth/containment проти невідомих сусідських мереж!',
      keyConcepts: [
        {
          term: 'Три ознаки підробленого Deauth у Wireshark',
          detail: 'Справжні кадри AP мають плавну **прогресію номера послідовності 802.11 (`wlan.seq`)**, узгоджений **Radiotap RSSI** (що відповідає реальному місцю AP) та відповідні вендорні **Timing/Capabilities**. Підроблені сплески deauth різко злітають за pps, **скидають або хаотично стрибають у `wlan.seq`** та показують **інший RSSI**, ніж справжні бікони з того ж BSSID!'
        },
        {
          term: 'Індикатори Evil Twin / Rogue AP',
          detail: 'Порівнюйте підозрілі бікони з еталонним корпоративним профілем: невідповідний **BSSID OUI**, відсутні вендорні **Cisco IE**, знижений **RSN/AKM (Open/WPA2-PSK проти WPA2/3-Enterprise)**, неочікуваний **канал** (наприклад, поза планом RRM) або раптовий **інший інтервал/зсув біконів**.'
        },
        {
          term: 'Реальний обсяг захисту 802.11w (PMF)',
          detail: '**Protected Management Frames (802.11w / PMF)** криптографічно автентифікують *unicast* кадри Deauth/Disassoc/Action **після асоціації** (обов’язково у WPA3/6 GHz!). Чесне обмеження: PMF зупиняє підроблені *пост-асоціаційні* розриви deauth, але **НЕ** фізичне глушіння RF, пре-асоціаційні флуди/виснаження ефіру чи бікони Evil Twin.'
        }
      ],
      architectureDetails: [
        'Співставляйте **три незалежні джерела доказів** перед ескалацією інциденту SOC/P1: (1) захоплення Wireshark (`wlan.seq`, `radiotap.dbm_antsignal`, `RSN IE`), (2) **тривоги Rogue / WIPS** на Catalyst 9800 (`show wireless wps rogue ap summary`) та (3) проводова кореляція **MAC/LLDP/Port на світчі** (`RLDP` / збіг сусіднього MAC AP), щоб підтвердити, чи підключено rogue до *корпоративної проводової LAN* (`On-Network` = критично!) чи він працює з вулиці (`Off-Network` / сусід!).',
        'Завжди відрізняйте **легального Wi-Fi сусіда / точку доступу смартфона працівника** від зловмисного Evil Twin — не здіймайте паніку через звичайний хотспот `iPhone` у сусідній кав’ярні.',
        'Передумова та попередження про ризики: **Тільки захисна політика!** Ніколи не активуйте агресивний **Auto-Containment** (повітряний deauth-тарпітинг) навмання проти AP сусідніх компаній або неперевірених BSSID — це порушує роботу сторонніх мереж і несе юридичну/регуляторну відповідальність (зокрема санкції FCC/ETSI щодо глушіння)!',
        'Детермінований відкат: суто захисний збір pcap та read-only аудит WIPS не несуть ризику змін; зберігайте сирі підписані/хешовані докази pcap для ланцюжка зберігання SOC лише за формальної авторизації інциденту.'
      ],
      cliTitles: [
        'Симульовані індикатори підробленого Deauth та Evil Twin (синтетична захисна траса)',
        'Захисні фільтри Wireshark 4.x і кореляція WIPS/Rogue на Catalyst 9800'
      ],
      expected:
        'Simulated evidence (Device tested: 0): легітимний `Beacon` від `00:53:aa:01:01:01` має `Seq=1402` / `-62 dBm` / `WPA3-ENT + PMF`, тоді як підозрілі кадри `Deauth` із тим самим MAC різко стрибають на `Seq=12` / `-38 dBm`. Окремий фільтр ловить `02:53:de:ad:00:99`, що оголошує `CORP-LAB` як **OPEN** (індикатор Evil Twin) для фізичної ескалації в SOC.',
      comparisonTable: {
        title: 'Захисна матриця кореляції WIPS / Rogue / Deauth',
        headers: ['Спостереження / тривога', 'Ключовий індикатор Wireshark', 'Критичне наступне питання', 'Безпечна захисна відповідь'],
        rows: [
          ['Сплеск Deauth-флуду', 'Різкий ріст pps + стрибок `wlan.seq` + дельта RSSI', 'Чи захищені клієнти PMF?', 'Впровадьте PMF/WPA3; зафіксуйте тренд RSSI для фізичної перевірки'],
          ['Evil Twin SSID', 'Той самий SSID + чужий OUI + знижений RSN/Open', 'Чи є він **On-Wire** (MAC на корп. світчі)?', 'Вимикайте порт rogue ЛИШЕ після підтвердження збігу по кабелю'],
          ['Безпечний сусідній AP', 'Інший SSID, зовнішній RSSI, немає MAC на світчі', 'Чи створює сильний CCI?', 'Класифікуйте `Friendly/External`; НЕ глушіть!'],
          ['Широкосмугова RF-завада', 'Сплеск шумового фону + `Reason 34`, нуль deauth', 'Не-802.11 випромінювач чи зловмисник?', 'Пошук CleanAir/спектроаналізатором; PMF не блокує фізичний шум']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SOC ескалює «критичну атаку deauth», помітивши 40 кадрів `Reason 3` від AP переговорної за 10 хвилин захоплення',
          causes: [
            'Звичайні відключення/роумінг клієнтів, плановий RRM/рестарт або таймери простою WLC невірно витлумачені без перевірки напрямку (`SA`/`TA`), `wlan.seq` чи дельти RSSI.'
          ],
          resolution: [
            'Перевірте неперервність `wlan.seq` відносно справжніх біконів AP і порівняйте `radiotap.dbm_antsignal` — плавні номери послідовності й однаковий RSSI доводять, що кадри законно надійшли від реальної AP!'
          ]
        },
        {
          symptom: 'Користувачі гостьового WPA2-PSK SSID скаржаться на раптові повторні відключення щоразу, коли один ноутбук заходить у вестибюль',
          causes: [
            'Незахищені старі кадри керування дозволяють підроблені deauth; або збійний клієнт/хотспот агресивно роумиться чи спамить.'
          ],
          resolution: [
            'Переводьте корпоративні SSID на **WPA3 / PMF Required**, де клієнти це підтримують; зберіть тріангуляцію RSSI з кількох AP (`show wireless wps rogue`) для захисного фізичного огляду.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як довести у Wireshark, що кадр `Deauthentication`, який заявляє MAC вашої AP, насправді **підроблений** іншим передавачем?',
          a: 'B1-B2: Його лічильник пакетів (`Seq`) і сила сигналу (`RSSI`) не збігаються зі справжніми біконами AP. Деталі Senior: Порівняйте `wlan.seq` (номер послідовності 802.11) та `radiotap.dbm_antsignal` (плюс вендорні IE/патерни міток часу) між справжніми біконами AP і підозрілими Deauth. Незалежне радіо атакувальника тримає власний лічильник і стоїть на іншій відстані, створюючи раптові **стрибки послідовності** та **різку дельту RSSI**.',
          difficulty: 'Principal'
        },
        {
          q: 'Які атаки зупиняє **802.11w (Protected Management Frames / PMF)**, а які НЕ здатен зупинити?',
          a: 'B1-B2: PMF зупиняє підроблені повідомлення розриву після підключення, але не фізичне глушіння радіо чи фальшиві назви мереж. Деталі Senior: PMF додає криптографічну цілісність/MIC до *unicast* пост-асоціаційних кадрів керування (Deauth, Disassoc, robust Action), нейтралізуючи примітивний спуфінг відключень. Він **НЕ** запобігає фізичному RF-глушінню, пре-асоціаційним auth-флудам, виснаженню ефіру чи біконам Evil Twin зі зниженою безпекою.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли на Catalyst 9800 спрацьовує сповіщення Rogue AP, яка найперша відмінність визначає, чи це інцидент безпеки P1?',
          a: 'B1-B2: Чи підключено rogue AP до вашого власного корпоративного світча, чи він просто стоїть через дорогу. Деталі Senior: **On-Network (приєднані по кабелю)** rogue-пристрої напряму заводять атакувальника повз периметральні файрволи у внутрішні VLAN (P1 -> знайти порт у MAC-таблиці світча й ізолювати). **Off-Network** сусіди/хотспоти зазвичай мають низький зовнішній RF-ризик — ніколи не запускайте агресивний безпроводовий автоконтеймент проти сусідів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому сліпе ввімкнення автоматичного повітряного **Auto-Containment** небезпечне в багатоорендарній офісній будівлі?',
          a: 'B1-B2: Воно надсилає подібні до атаки пакети розриву, які можуть випадково покласти легальний Wi-Fi сусіда й порушити закон. Деталі Senior: Повітряний containment передає підроблені кадри deauth від імені цільового BSSID. Помилкова класифікація AP сусіднього орендаря (чи хотспота працівника) порушує роботу сторонніх мереж і загрожує юридичними/регуляторними санкціями (наприклад, FCC/ETSI). Віддавайте перевагу фізичній ізоляції проводового порту та сповіщенням WIPS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Захисний чеклист доказів підробленого Deauth та Evil Twin',
        objectives: [
          'Відрізняти справжні й підроблені Deauth за `wlan.seq` і RSSI',
          'Порівнювати бікони Evil Twin з еталонними базами RSN/OUI',
          'Застосовувати сувору захисну політику WIPS containment'
        ],
        steps: [
          'Напишіть фільтр Wireshark, який ловить будь-який бікон із синтетичним SSID `CORP-LAB` від BSSID поза затвердженим інвентарем AP.',
          'Пройдіть 3-колонкову перевірку доказів (`Seq`, `RSSI`, `Direction/Reason`), відрізняючи нормальні виходи `Reason 3` від підроблених сплесків `Reason 7`.',
          'Задокументуйте шлях ескалації, коли Catalyst 9800 класифікує rogue як `On-Network` проти `External/Neighbor`.'
        ]
      }
    },
    {
      title: 'Defensywne wykrywanie floodu Deauth, wskaźników Evil Twin i korelacja dowodów WIPS',
      designBrief:
        'Prowadź wyłącznie **defensywny** triaż bezpieczeństwa Wi-Fi za pomocą Wiresharka i telemetrii WIPS/Rogue na Catalyst 9800 — wykrywając podrobione floody Deauthentication, wskaźniki podszycia Evil Twin / Karma, granice ochrony **802.11w/PMF** oraz bezpieczną fizyczną korelację alertów.',
      overview:
        'Nieautoryzowane zakłócenia bezprzewodowe zwykle zostawiają ostre, jednoznaczne ślady w przechwytach ramek zarządzania: **floody Deauthentication (`0x0c`)** podszywające się pod BSSID AP z **nienaturalnymi skokami numeru sekwencyjnego** oraz **innym Radiotap RSSI**, albo **Evil Twin AP** rozgłaszające firmowe SSID z **obniżonym bezpieczeństwem (Open/WPA2 vs WPA3)**, **błędnym OUI/vendor IE** lub bez **802.11w PMF**. Zawsze wykonuj wyłącznie **defensywną detekcję i fizyczną korelację** — nigdy nie uruchamiaj odwetowych ataków deauth/containment przeciw obcym sieciom sąsiadów!',
      keyConcepts: [
        {
          term: 'Trzy sygnatury podrobionego Deauth w Wiresharku',
          detail: 'Prawdziwe ramki AP mają gładki **przyrost numeru sekwencyjnego 802.11 (`wlan.seq`)**, spójny **Radiotap RSSI** (odpowiadający realnej pozycji AP) oraz zgodne **Timing/Capabilities** producenta. Podrobione serie deauth nagle rosną w pps, **resetują lub skaczą losowo w `wlan.seq`** i mają **inny RSSI** niż prawdziwe beacony z tego samego BSSID!'
        },
        {
          term: 'Wskaźniki Evil Twin / Rogue AP',
          detail: 'Porównuj podejrzane beacony ze złotym firmowym wzorcem: niezgodny **BSSID OUI**, brak specyficznych **Cisco IE**, obniżony **RSN/AKM (Open/WPA2-PSK vs WPA2/3-Enterprise)**, nieoczekiwany **kanał** (np. spoza planu RRM) lub nagły **inny interwał/przesunięcie beacona**.'
        },
        {
          term: 'Rzeczywisty zakres ochrony 802.11w (PMF)',
          detail: '**Protected Management Frames (802.11w / PMF)** kryptograficznie uwierzytelniają *unicastowe* ramki Deauth/Disassoc/Action **po asocjacji** (obowiązkowe w WPA3/6 GHz!). Uczciwe ograniczenie: PMF zatrzymuje podrobione *poasocjacyjne* rozłączenia deauth, lecz **NIE** zagłuszanie fizyczne RF, floody pre-asocjacyjne/zjadanie czasu antenowego ani beacony Evil Twin.'
        }
      ],
      architectureDetails: [
        'Koreluj **trzy niezależne źródła dowodów** przed eskalacją incydentu SOC/P1: (1) ślad Wireshark (`wlan.seq`, `radiotap.dbm_antsignal`, `RSN IE`), (2) **alarmy Rogue / WIPS** na Catalyst 9800 (`show wireless wps rogue ap summary`) oraz (3) kablową korelację **MAC/LLDP/Port na switchu** (`RLDP` / dopasowanie sąsiedniego MAC AP), aby sprawdzić, czy rogue jest wpięty do *firmowej sieci kablowej* (`On-Network` = krytyczny!) czy stoi za ulicą (`Off-Network` / sąsiad!).',
        'Zawsze odróżniaj **legalnego sąsiada Wi-Fi / hotspot telefonu pracownika** od złośliwego Evil Twin — unikaj wywoływania paniki z powodu prywatnego `iPhone` w kawiarni obok.',
        'Warunek wstępny i ostrzeżenie o ryzyku: **Wyłącznie polityka defensywna!** Nigdy nie uruchamiaj agresywnego **Auto-Containment** (radiowego deauth tarpitting) na oślep wobec AP sąsiednich firm lub niezweryfikowanych BSSID — zakłóca to obce sieci i niesie odpowiedzialność prawną/regulacyjną (np. egzekwowanie zakazu zagłuszania FCC/ETSI)!',
        'Deterministyczne wycofanie: czysto defensywne zbieranie pcapów i audyty read-only WIPS niosą zerowe ryzyko zmian; zabezpieczaj surowe podpisane/zahaszowane pliki pcap dla łańcucha dowodowego SOC wyłącznie pod formalnym upoważnieniem.'
      ],
      cliTitles: [
        'Symulowane wskaźniki podrobionego Deauth i Evil Twin (syntetyczny defensywny ślad)',
        'Defensywne filtry Wireshark 4.x i korelacja WIPS/Rogue na Catalyst 9800'
      ],
      expected:
        'Simulated evidence (Device tested: 0): legalny `Beacon` z `00:53:aa:01:01:01` pokazuje `Seq=1402` / `-62 dBm` / `WPA3-ENT + PMF`, podczas gdy podejrzane ramki `Deauth` podające ten sam MAC skaczą nagle do `Seq=12` / `-38 dBm`. Osobny filtr wyłapuje `02:53:de:ad:00:99` ogłaszający `CORP-LAB` jako **OPEN** (wskaźnik Evil Twin) do fizycznej eskalacji SOC.',
      comparisonTable: {
        title: 'Defensywna macierz korelacji WIPS / Rogue / Deauth',
        headers: ['Alert / obserwacja', 'Kluczowy wskaźnik Wireshark', 'Krytyczne kolejne pytanie', 'Bezpieczna odpowiedź defensywna'],
        rows: [
          ['Seria floodu Deauth', 'Ostry skok pps + skok `wlan.seq` + delta RSSI', 'Czy dotknięci klienci mają PMF?', 'Wymuś PMF/WPA3; zapisz trend RSSI do kontroli fizycznej'],
          ['Evil Twin SSID', 'To samo SSID + obcy OUI + obniżony RSN/Open', 'Czy jest **On-Wire** (MAC na switchu firmowym)?', 'Wyłącz port rogue TYLKO po potwierdzeniu kabla'],
          ['Niegroźny sąsiedni AP', 'Inne SSID, zewnętrzny RSSI, brak MAC na switchu', 'Czy wywołuje tylko silne CCI?', 'Oznacz `Friendly/External`; NIE zagłuszaj!'],
          ['Szerokopasmowy jammer RF', 'Skok szumu + `Reason 34`, zero deauth', 'Emiter spoza 802.11 czy złośliwy?', 'Namierzanie CleanAir/widma; PMF nie zablokuje fizycznego szumu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SOC eskaluje „krytyczny atak deauth” po zauważeniu 40 ramek `Reason 3` z AP sali konferencyjnej podczas 10-minutowego śladu',
          causes: [
            'Normalne rozłączenia/roaming klientów, planowy RRM/restart lub timery bezczynności WLC błędnie zinterpretowane bez sprawdzenia kierunku (`SA`/`TA`), `wlan.seq` czy delty RSSI.'
          ],
          resolution: [
            'Zweryfikuj ciągłość `wlan.seq` wobec autentycznych beaconów AP i porównaj `radiotap.dbm_antsignal` — ciągłe numery sekwencyjne i zgodny RSSI dowodzą pochodzenia z prawdziwego AP!'
          ]
        },
        {
          symptom: 'Użytkownicy gościnnego SSID WPA2-PSK skarżą się na nagłe wielokrotne rozłączenia, gdy jeden laptop wchodzi do lobby',
          causes: [
            'Niechronione stare ramki zarządzania pozwalają na podrobione deauth; albo błędny klient/hotspot agresywnie przełącza się/spamuje.'
          ],
          resolution: [
            'Migruj firmowe SSID na **WPA3 / PMF Required**, gdzie wspierają to klienci; zbierz triangulację RSSI z wielu AP (`show wireless wps rogue`) do defensywnej inspekcji fizycznej.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak udowodnić w Wiresharku, że ramka `Deauthentication` podająca MAC twojego AP jest faktycznie **podrobiona** przez inny nadajnik?',
          a: 'B1-B2: Jej licznik pakietów (`Seq`) i siła sygnału (`RSSI`) nie pasują do beaconów prawdziwego AP. Szczegół Senior: Porównaj `wlan.seq` (numer sekwencyjny 802.11) oraz `radiotap.dbm_antsignal` (plus vendor IE/wzorce znaczników czasu) między prawdziwymi beaconami AP a podejrzanymi Deauth. Obce radio atakującego prowadzi własny licznik i stoi w innej odległości, tworząc nagłe **skoki sekwencji** oraz **ostre delty RSSI**.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ataki zatrzymuje **802.11w (Protected Management Frames / PMF)**, a jakich NIE potrafi zatrzymać?',
          a: 'B1-B2: PMF blokuje fałszywe komunikaty rozłączenia po połączeniu, lecz nie zagłuszanie radiowe ani fałszywe nazwy sieci. Szczegół Senior: PMF dodaje integralność kryptograficzną/MIC do *unicastowych* poasocjacyjnych ramek zarządzania (Deauth, Disassoc, robust Action), neutralizując proste rozłączanie spoofingiem. **NIE** zatrzymuje fizycznego zagłuszania RF, pre-asocjacyjnych floodów auth, zjadania czasu antenowego ani beaconów Evil Twin z obniżonym SSID.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy na Catalyst 9800 pojawi się alert Rogue AP, jakie pojedyncze rozróżnienie decyduje, czy to incydent bezpieczeństwa P1?',
          a: 'B1-B2: Czy rogue AP jest wpięty do twojego własnego firmowego switcha, czy stoi po drugiej stronie ulicy. Szczegół Senior: **On-Network (wpięte kablowo)** rogue wprowadzają atakującego bezpośrednio za firewall obwodowy do wewnętrznych VLAN-ów (P1 -> namierz port w tablicy MAC switcha i odizoluj). **Off-Network** sąsiedzi/hotspoty to zwykle niskie ryzyko zewnętrznego RF — nigdy nie uruchamiaj agresywnego auto-containment wobec sąsiadów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego bezmyślne włączenie automatycznego radiowego **Auto-Containment** jest niebezpieczne w biurowcu wielu najemców?',
          a: 'B1-B2: Wysyła przypominające atak pakiety rozłączenia, które mogą przypadkiem zrzucić legalne Wi-Fi sąsiada i złamać prawo. Szczegół Senior: Radiowy containment nadaje podrobione ramki deauth podszywając się pod docelowy BSSID. Błędna klasyfikacja AP sąsiedniego najemcy (lub hotspotu pracownika) zakłóca obce sieci i grozi sankcjami prawnymi/regulacyjnymi (np. FCC/ETSI). Stosuj izolację kablowego portu i alarmy WIPS.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Defensywna lista dowodów podrobionego Deauth i Evil Twin',
        objectives: [
          'Odróżniaj prawdziwe i podrobione Deauth przez `wlan.seq` i RSSI',
          'Porównuj beacony Evil Twin ze złotymi bazami RSN/OUI',
          'Stosuj ścisły defensywny nadzór nad WIPS containment'
        ],
        steps: [
          'Napisz filtr Wireshark łapiący dowolny beacon rozgłaszający syntetyczne SSID `CORP-LAB` z BSSID spoza zatwierdzonego inwentarza AP.',
          'Przejdź 3-kolumnową kontrolę dowodów (`Seq`, `RSSI`, `Direction/Reason`), oddzielając normalne wyjścia `Reason 3` od podrobionych serii `Reason 7`.',
          'Udokumentuj ścieżkę eskalacji, gdy Catalyst 9800 klasyfikuje rogue jako `On-Network` vs `External/Neighbor`.'
        ]
      }
    }
  );
})();
