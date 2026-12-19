// Batch 5C.3 Cisco Enterprise Wireless & RF Engineering — Subcategory 1 Localization
// Subcategory: wifi-ieee-standards-security (14 Topics: wifi-std-*)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, protocol names, RFC citations, SKUs, JSON keys & technical acronyms in English.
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
    'wifi-ieee-standards-security',
    {
      name: 'Стандарти IEEE 802.11a–be, Wi-Fi 6E/7, роумінг та безпека',
      summary:
        'Поколіннєва еволюція Wi-Fi, Wi-Fi 7 MLO/puncturing, BSS coloring, TWT, WMM, 802.11k/v/r/w/h, WPA2/WPA3-Enterprise, SAE, OWE та розрив між стандартами й драйверами клієнтів.'
    },
    {
      name: 'Standardy IEEE 802.11a–be, Wi-Fi 6E/7, roaming i bezpieczeństwo',
      summary:
        'Ewolucja generacji Wi-Fi, Wi-Fi 7 MLO/puncturing, BSS coloring, TWT, WMM, 802.11k/v/r/w/h, WPA2/WPA3-Enterprise, SAE, OWE oraz różnice między standardami a sterownikami klientów.'
    }
  );

  // =========================================================================
  // 1. wifi-std-80211abgn-legacy-compat
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-80211abgn-legacy-compat',
    {
      title: 'Основи спадкових стандартів IEEE 802.11a/b/g/n, механізми захисту та сумісність на складах',
      designBrief:
        'Розібрати PHY-механіку DSSS/CCK, OFDM і HT (802.11n), накладні витрати захисту ERP/HT (`CTS-to-Self`, `RTS/CTS`, `Dual-CTS`) і те, як один старий сканер штрих-кодів просаджує ефірний час 2.4 GHz на складі.',
      overview:
        'Навіть у корпоративних мережах Wi-Fi 6E/7 **обмеження спадкових стандартів 802.11a/b/g/n** досі визначають математику ефірного часу на складах. Старий 802.11b використовує **DSSS/CCK** (1/2/5.5/11 Mbps, спектральна маска 22 MHz), який OFDM-радіомодулі 802.11g/n/ax не можуть декодувати на рівні преамбули без захисту (`ERP-Protection` / `HT-Protection`). Дозвіл обов’язкових або підтримуваних швидкостей 1–11 Mbps роздуває ефірний час beacon/probe кадрів і змушує обгортати швидкі передачі у **CTS-to-Self** чи **RTS/CTS** — перетворюючи сучасну соту на домен конкуренції зі зниженою вдвічі ефективністю.',
      keyConcepts: [
        {
          term: 'DSSS/CCK (802.11b) проти OFDM (802.11a/g) і HT (802.11n)',
          detail: '802.11b розподіляє символи по каналу ~22 MHz за допомогою кодів Баркера (1/2 Mbps) і CCK (5.5/11 Mbps). 802.11a/g ділять 20 MHz на 64-FFT підносії (48 data + 4 pilot, крок 312.5 kHz, символ 4 µs із GI 0.8 µs, до 64-QAM / 54 Mbps). 802.11n (HT) додає MIMO (до 4 просторових потоків), об’єднання каналів 40 MHz, Short GI 0.4 µs, агрегацію A-MPDU/A-MSDU і розширює кількість data-підносіїв у 20 MHz із 48 до 52.'
        },
        {
          term: 'Механізми захисту (ERP-Protection та HT Mixed-Mode)',
          detail: 'Коли клієнт 802.11b асоціюється з BSS у 2.4 GHz (або non-HT клієнт 11a/g приєднується до соти 11n), AP встановлюють `NonERP_Present` / `Use_Protection` або режим захисту `HT Operation`. Кожен кадр OFDM/HT має випереджатися низькошвидкісним, зрозумілим для старих пристроїв обміном `CTS-to-Self` чи `RTS/CTS` (плюс повільніший `slot time` 20 µs замість 9 µs у 2.4 GHz), що поглинає непропорційно великий ефірний час навіть за майже неактивного legacy-клієнта.'
        },
        {
          term: 'Старі складські сканери та дисципліна базових швидкостей',
          detail: 'Вимкнення швидкостей 802.11b (1, 2, 5.5, 11 Mbps) дещо звужує межу покриття BSS (оскільки DSSS витримує нижчий SNR, ніж OFDM) і не дає віддаленим клієнтам зависати на 1 Mbps. Не вимикайте швидкості наосліп: спершу підтвердьте, що кожен сканер штрих-кодів, термінал навантажувача, HVAC-контролер та медичний бейдж підтримує 12 Mbps OFDM.'
        }
      ],
      architectureDetails: [
        'Математика домінування в ефірі: передача одного кадру 1,500 байт на швидкості 1 Mbps DSSS (плюс довга преамбула PLCP ~192 µs та backoff) займає приблизно ~12.5 ms канального часу — протягом яких клієнти HT/HE 100+ Mbps змушені мовчки чекати.',
        'Об’єднання каналів 40 MHz у 2.4 GHz (`HT40`) практично непридатне у багатоточкових корпоративних приміщеннях, оскільки існують лише три непересічні канали 20 MHz (1, 6, 11 в ETSI/FCC); бондинг спричиняє тяжкі взаємні та суміжно-канальні завади між сусідніми сотами.',
        'Передумова та попередження про ризик: вимкнення швидкостей 1/2/5.5/11 Mbps або примусове `12 Mbps mandatory` у RF-профілі 2.4 GHz на складі негайно відключить будь-який legacy-сканер 802.11b, мітку RTLS або пропрієтарний OT-сенсор. Проведіть аудит probe/association кадрів і отримайте погодження матриці пристроїв перед видаленням CCK-швидкостей.',
        'Детермінований відкат: експортуйте чинну секцію `ap dot11 24ghz rf-profile` і прив’язки legacy WLAN перед зміною швидкостей; тримайте готовий профіль відкату, щоб повторне увімкнення `rate RATE_11M mandatory` повернуло відрізані термінали протягом одного циклу оновлення радіо CAPWAP.'
      ],
      cliTitles: [
        'RF-профіль Catalyst 9800 2.4 GHz OFDM-Only для очищення legacy-швидкостей (Simulated)',
        'Аудит підключених клієнтів на предмет legacy-протоколів і прапорців захисту (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless client summary` підтверджує нуль залишкових асоціацій 802.11b на цільовому складському RF-профілі, `RF-WHSE-24-OFDM` показує вимкнені 1/2/5.5/11 Mbps і обов’язкові 12 Mbps, а прапорці захисту в beacon зникають після прибирання legacy-клієнтів (фактична межа SNR залежить від стелажів складу та розміщення антен).',
      comparisonTable: {
        title: 'Порівняння PHY та ефірного часу IEEE 802.11a / b / g / n',
        headers: ['Стандарт', 'Діапазон / Ширина', 'Модуляція / FFT', 'Макс. швидкість PHY (на SS / разом)', 'Ключове корпоративне обмеження'],
        rows: [
          ['802.11b', '2.4 GHz / маска 22 MHz', 'DSSS / Barker / CCK', '11 Mbps (1 SS)', 'Вмикає ERP-Protection; величезна втрата ефірного часу'],
          ['802.11a', '5 GHz / 20 MHz', 'OFDM 64-FFT (48 data)', '54 Mbps (1 SS)', 'Без MIMO та агрегації; вмикає HT-захист'],
          ['802.11g', '2.4 GHz / 20 MHz', 'OFDM 64-FFT (+відкат 11b)', '54 Mbps (1 SS)', 'Перемикає slot time на 20 µs за наявності 11b'],
          ['802.11n (HT)', '2.4 & 5 GHz / 20, 40 MHz', 'OFDM (52 data @ 20 MHz), 64-QAM', '150 Mbps / 600 Mbps (4 SS, 40 MHz, SGI)', '40 MHz ламає повторне використання 2.4 GHz; greenfield ламає 11a/g']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Утилізація каналу 2.4 GHz у проході складу перевищує 65%, хоча графіки пропускної здатності показують <8 Mbps сумарно',
          causes: [
            'Асоційований клієнт 802.11b або віддалений сканер на 1 Mbps вмикає `Use_Protection` (`CTS-to-Self`) на всю BSS.',
            'Надмірні beacon і probe response на базовій швидкості 1 Mbps для 6+ SSID з’їдають ефірний час.'
          ],
          resolution: [
            'Перевірте активні протоколи через `show wireless client summary` та пакети на `NonERP_Present=1` в ERP Information Element.',
            'Приберіть зайві SSID, проведіть інвентаризацію legacy-обладнання й тестуйте вимкнення `1/2/5.5/11 Mbps` у пілотному RF-профілі після погодження зі стейкхолдерами.'
          ]
        },
        {
          symptom: 'Старі термінали на навантажувачах одразу втрачають зв’язок після зміни RF-профілю 2.4 GHz на OFDM-only',
          causes: [
            'Апаратний радіомодуль або прошивка термінала підтримує лише 802.11b CCK або спирається на базові швидкості 1/2 Mbps, щоб тримати край соти всередині сталевих стелажів.'
          ],
          resolution: [
            'Відкотіть прив’язку RF-профілю на проблемних AP у проході, повернувши 11 Mbps mandatory, або ізолюйте legacy-термінали в окрему сегментовану зону/VLAN.',
            'Заплануйте доущільнення фізичних AP або оновлення терміналів перед повторною спробою вимкнення CCK.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому один майже неактивний клієнт 802.11b шкодить клієнтам Wi-Fi 6 на тій самій AP у 2.4 GHz?',
          a: 'B1-B2: Він змушує всю соту сповільнюватися через захисні кадри, щоб старий пристрій не створював колізій. Детальніше рівня Senior: коли асоціюється Non-ERP (802.11b) станція, AP рекламує `ERP Use_Protection=1` і збільшує `slot time` із 9 µs до 20 µs. Сусідні 11g/n/ax радіо мають надсилати зрозумілі legacy заголовки `CTS-to-Self` або `RTS/CTS` на низьких CCK/DSSS швидкостях перед кадрами OFDM/HE, спалюючи ефірний час і збільшуючи затримку конкуренції.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому практична різниця між вимкненням 1, 2, 5.5 і 11 Mbps у 2.4 GHz та залишенням 1 Mbps mandatory?',
          a: 'B1-B2: Вищі мінімальні швидкості відсікають повільних «липких» клієнтів і навантаження від beacon ціною дещо меншого радіуса соти. Детальніше рівня Senior: beacon і broadcast/multicast кадри передаються на найнижчій обов’язковій швидкості — залишення 1 Mbps mandatory марнує значний ефірний час на кожну AP і кожен SSID та дозволяє далеким пристроям триматися на жахливих MCS. Вимкнення CCK примушує використовувати OFDM (зазвичай 12 Mbps mandatory), обрізаючи sticky-зони, але край SNR потрібно перевіряти щодо загасання в сталевих стелажах.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому режим HT Greenfield майже не розгортають у корпоративних мережах 802.11n?',
          a: 'B1-B2: Старіші пристрої не розуміють заголовки Greenfield і спричиняють колізії. Детальніше рівня Senior: HT Greenfield прибирає спадкові поля преамбули L-STF/L-LTF/L-SIG, через що станції 802.11a/g не декодують тривалість кадру та починають передачу посеред чужого пакета. Корпоративні дизайни зберігають HT Mixed Mode для безпечного відкладення CCA/NAV між різними поколіннями клієнтів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому канали 40 MHz майже ніколи не слід використовувати на корпоративних радіо 2.4 GHz?',
          a: 'B1-B2: Існує лише три чистих канали 20 MHz, тому бондинг не залишає місця для уникнення перекриття. Детальніше рівня Senior: у діапазоні 2.4 GHz ISM (2400–2483.5 MHz) об’єднання двох каналів 20 MHz з’їдає ~40 MHz із ~83 MHz, гарантуючи тяжке ко-канальне та суміжно-канальне перекриття на багатоточкових планах і постійну конкуренцію через protection/RTS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит накладних витрат захисту legacy 802.11b і симуляція RF-профілю швидкостей',
        objectives: ['Simulated Wireshark beacon dump / порівняння RF-профілю Catalyst 9800', 'Матриця інвентарю складських клієнтів'],
        steps: [
          'Обчисліть симульований ефірний час, який споживають 6 SSID із beacon кожні 102.4 ms на базовій швидкості 1 Mbps проти 12 Mbps.',
          'Підготуйте поетапний RF-профіль Catalyst 9800 2.4 GHz із вимкненням 1/2/5.5/11 Mbps та збереженням `12 Mbps mandatory` і `24 Mbps mandatory`.',
          'Задокументуйте секцію відкату та критерії приймання перед міграцією сканерів навантажувачів.'
        ]
      }
    },
    {
      title: 'Podstawy legacy IEEE 802.11a/b/g/n, mechanizmy ochrony i zgodność w magazynach',
      designBrief:
        'Rozłóż mechanikę PHY dla DSSS/CCK, OFDM oraz HT (802.11n), narzut ochrony ERP/HT (`CTS-to-Self`, `RTS/CTS`, `Dual-CTS`) i wyjaśnij, jak pojedynczy stary skaner kodów kreskowych obniża wydajność pasma 2.4 GHz w magazynie.',
      overview:
        'Nawet w sieciach korporacyjnych Wi-Fi 6E/7 **ograniczenia legacy 802.11a/b/g/n** nadal dyktują matematykę czasu antenowego w magazynach. Starszy standard 802.11b wykorzystuje **DSSS/CCK** (1/2/5.5/11 Mbps, maska widmowa 22 MHz), którego radia OFDM 802.11g/n/ax nie potrafią zdekodować na poziomie preambuły bez ochrony (`ERP-Protection` / `HT-Protection`). Dopuszczenie prędkości obowiązkowych lub obsługiwanych 1–11 Mbps zwiększa narzut beacon/probe i wymusza owijanie szybszych ramek w **CTS-to-Self** albo **RTS/CTS**, spowalniając całą komórkę.',
      keyConcepts: [
        {
          term: 'DSSS/CCK (802.11b) vs OFDM (802.11a/g) vs HT (802.11n)',
          detail: '802.11b rozprasza symbole na kanale ~22 MHz z użyciem kodów Barkera (1/2 Mbps) oraz CCK (5.5/11 Mbps). 802.11a/g dzielą 20 MHz na 64-FFT podnośne (48 data + 4 pilot, odstęp 312.5 kHz, symbol 4 µs z GI 0.8 µs, do 64-QAM / 54 Mbps). 802.11n (HT) dodaje MIMO (do 4 strumieni przestrzennych), łączenie kanałów 40 MHz, Short GI 0.4 µs, agregację A-MPDU/A-MSDU oraz zwiększa liczbę podnośnych data w 20 MHz z 48 do 52.'
        },
        {
          term: 'Mechanizmy ochrony (ERP-Protection i HT Mixed-Mode)',
          detail: 'Gdy klient 802.11b asocjuje się do BSS w 2.4 GHz (lub klient non-HT 11a/g dołącza do komórki 11n), AP ustawiają `NonERP_Present` / `Use_Protection` albo tryb ochrony `HT Operation`. Każda ramka OFDM/HT musi być poprzedzona wolną wymianą `CTS-to-Self` lub `RTS/CTS` czytelną dla starszych urządzeń (oraz dłuższym `slot time` 20 µs zamiast 9 µs w 2.4 GHz), pochłaniając nieproporcjonalnie dużo czasu antenowego.'
        },
        {
          term: 'Stare skanery magazynowe i dyscyplina stawek podstawowych',
          detail: 'Wyłączenie stawek 802.11b (1, 2, 5.5, 11 Mbps) nieznacznie zmniejsza zasięg komórki BSS (ponieważ DSSS toleruje niższy SNR niż OFDM) i zatrzymuje przyklejanie się dalekich klientów na 1 Mbps. Nie wyłączaj stawek w ciemno: najpierw potwierdź, że każdy skaner, terminal wózka widłowego, sterownik HVAC i identyfikator medyczny obsługuje 12 Mbps OFDM.'
        }
      ],
      architectureDetails: [
        'Matematyka dominacji czasu antenowego: wysłanie jednej ramki 1,500 bajtów przy 1 Mbps DSSS (z długą preambułą PLCP ~192 µs i backoffem) zajmuje około ~12.5 ms kanału — w tym czasie klienci HT/HE 100+ Mbps muszą czekać.',
        'Łączenie kanałów 40 MHz w 2.4 GHz (`HT40`) jest praktycznie nieużyteczne w przestrzeniach wielokomórkowych, ponieważ istnieją tylko trzy nienakładające się kanały 20 MHz (1, 6, 11 w ETSI/FCC); bonding wymusza ciężkie zakłócenia współkanałowe i sąsiednio-kanałowe.',
        'Warunek wstępny i ostrzeżenie o ryzyku: wyłączenie stawek 1/2/5.5/11 Mbps lub wymuszenie `12 Mbps mandatory` w profilu RF 2.4 GHz natychmiast odłączy każdy skaner legacy 802.11b, tag RTLS lub czujnik OT. Przed usunięciem CCK przeprowadź audyt ramek probe/association i zatwierdź macierz urządzeń.',
        'Deterministyczne wycofanie: wyeksportuj obecną sekcję `ap dot11 24ghz rf-profile` i powiązania WLAN przed zmianą stawek; przygotuj profil rollback, aby ponowne włączenie `rate RATE_11M mandatory` przywróciło odcięte terminale w jednym cyklu aktualizacji radia CAPWAP.'
      ],
      cliTitles: [
        'Profil RF Catalyst 9800 2.4 GHz OFDM-Only — usuwanie stawek legacy (Simulated)',
        'Audyt klientów pod kątem protokołów legacy i flag ochrony (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless client summary` potwierdza zero asocjacji 802.11b na docelowym profilu magazynowym, `RF-WHSE-24-OFDM` ma wyłączone 1/2/5.5/11 Mbps z obowiązkowym 12 Mbps, a flagi ochrony w beacon znikają po usunięciu klientów legacy (granica SNR zależy od regałów magazynowych i anten).',
      comparisonTable: {
        title: 'Porównanie PHY i czasu antenowego IEEE 802.11a / b / g / n',
        headers: ['Standard', 'Pasmo / Szerokość', 'Modulacja / FFT', 'Maks. stawka PHY (na SS / razem)', 'Kluczowe ograniczenie korporacyjne'],
        rows: [
          ['802.11b', '2.4 GHz / maska 22 MHz', 'DSSS / Barker / CCK', '11 Mbps (1 SS)', 'Uruchamia ERP-Protection; ogromna kara czasu antenowego'],
          ['802.11a', '5 GHz / 20 MHz', 'OFDM 64-FFT (48 data)', '54 Mbps (1 SS)', 'Brak MIMO i agregacji; uruchamia ochronę HT'],
          ['802.11g', '2.4 GHz / 20 MHz', 'OFDM 64-FFT (+powrót 11b)', '54 Mbps (1 SS)', 'Przełącza slot time na 20 µs w obecności 11b'],
          ['802.11n (HT)', '2.4 & 5 GHz / 20, 40 MHz', 'OFDM (52 data @ 20 MHz), 64-QAM', '150 Mbps / 600 Mbps (4 SS, 40 MHz, SGI)', '40 MHz niszczy plan 2.4 GHz; greenfield psuje 11a/g']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Utylizacja kanału 2.4 GHz w alejce magazynowej przekracza 65%, choć łączny ruch wynosi <8 Mbps',
          causes: [
            'Asocjowany klient 802.11b lub odległy skaner na 1 Mbps uruchamia `Use_Protection` (`CTS-to-Self`) dla całego BSS.',
            'Nadmierne ramki beacon i probe response wysyłane z prędkością 1 Mbps dla 6+ SSID pochłaniają czas antenowy.'
          ],
          resolution: [
            'Sprawdź aktywne protokoły przez `show wireless client summary` oraz przechwyty pod kątem `NonERP_Present=1` w ERP Information Element.',
            'Usuń zbędne SSID, zinwentaryzuj sprzęt legacy i testuj wyłączenie `1/2/5.5/11 Mbps` w pilotażowym profilu RF po akceptacji interesariuszy.'
          ]
        },
        {
          symptom: 'Stare terminale na wózkach widłowych tracą łączność natychmiast po zmianie profilu RF 2.4 GHz na OFDM-only',
          causes: [
            'Sprzęt radiowy lub firmware terminala obsługuje tylko 802.11b CCK albo wymaga stawek 1/2 Mbps, aby utrzymać zasięg między stalowymi regałami.'
          ],
          resolution: [
            'Wycofaj przypisanie profilu RF na AP w danej alejce, przywracając 11 Mbps mandatory, albo wydziel urządzenia legacy do osobnej strefy/VLAN.',
            'Zaplanuj zwiększenie gęstości AP lub wymianę terminali przed kolejną próbą wyłączenia CCK.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego jeden bezczynny klient 802.11b szkodzi klientom Wi-Fi 6 współdzielącym ten sam AP 2.4 GHz?',
          a: 'B1-B2: Zmusza całą komórkę do spowolnienia za pomocą ramek ochronnych, aby starsze urządzenie nie powodowało kolizji. Szczegół Senior: po asocjacji stacji Non-ERP (802.11b) AP ogłasza `ERP Use_Protection=1` i wydłuża `slot time` z 9 µs do 20 µs. Pobliskie radia 11g/n/ax muszą poprzedzać ramki OFDM/HE nagłówkami `CTS-to-Self` lub `RTS/CTS` na niskich stawkach CCK/DSSS, marnując czas antenowy i podnosząc opóźnienia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica między wyłączeniem 1, 2, 5.5 i 11 Mbps w 2.4 GHz a pozostawieniem 1 Mbps mandatory?',
          a: 'B1-B2: Wyższe stawki minimalne redukują wolnych „lepkich” klientów i narzut beaconów kosztem nieco mniejszego promienia komórki. Szczegół Senior: beacony oraz broadcast/multicast lecą z najniższą obowiązkową prędkością — utrzymywanie 1 Mbps mandatory marnuje znaczący czas antenowy per AP/SSID i utrzymuje dalekich klientów na niskich MCS. Wyłączenie CCK wymusza OFDM (zwykle 12 Mbps mandatory), choć krawędź SNR wymaga weryfikacji przy stalowych regałach.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego tryb HT Greenfield jest rzadko wdrażany w korporacyjnych sieciach 802.11n?',
          a: 'B1-B2: Starsze urządzenia nie rozumieją nagłówków Greenfield i powodują kolizje. Szczegół Senior: HT Greenfield usuwa preambułę L-STF/L-LTF/L-SIG, więc stacje 802.11a/g nie dekodują czasu trwania ramki i nadają w środku transmisji. Projekty enterprise zachowują HT Mixed Mode dla bezpiecznego odraczania CCA/NAV.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego kanałów 40 MHz niemal nigdy nie powinno się używać na firmowych radiach 2.4 GHz?',
          a: 'B1-B2: Są tylko trzy czyste kanały 20 MHz, więc bonding nie zostawia miejsca na separację. Szczegół Senior: w paśmie 2.4 GHz ISM (2400–2483.5 MHz) połączenie dwóch kanałów 20 MHz zajmuje ~40 MHz z ~83 MHz, gwarantując silne nakładanie współkanałowe i sąsiednio-kanałowe oraz ciągłą rywalizację RTS/protection.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt narzutu ochrony legacy 802.11b i symulacja profilu stawek RF',
        objectives: ['Simulated Wireshark beacon dump / porównanie profilu RF Catalyst 9800', 'Macierz inwentarza klientów magazynowych'],
        steps: [
          'Oblicz symulowany czas antenowy zużywany przez 6 SSID z beaconami co 102.4 ms przy stawce podstawowej 1 Mbps vs 12 Mbps.',
          'Zaprojektuj etapowy profil RF Catalyst 9800 2.4 GHz wyłączający 1/2/5.5/11 Mbps przy zachowaniu `12 Mbps mandatory` oraz `24 Mbps mandatory`.',
          'Udokumentuj procedurę rollback i kryteria akceptacji przed migracją skanerów wózków widłowych.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. wifi-std-80211ac-wave1-wave2
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-80211ac-wave1-wave2',
    {
      title: 'IEEE 802.11ac (Wi-Fi 5) Wave 1 проти Wave 2: VHT, 256-QAM, 80/160 MHz та обмеження DL MU-MIMO',
      designBrief:
        'Проаналізувати вдосконалення VHT PHY лише для 5 GHz (256-QAM, 80/160/80+80 MHz, явний Transmit Beamforming) і показати, чому Wave 2 DL MU-MIMO дав у реальному корпоративному RF значно менший виграш, ніж обіцяв маркетинг вендорів.',
      overview:
        'IEEE **802.11ac (Wi-Fi 5)** оновив **виключно діапазон 5 GHz** (`Very High Throughput`, VHT), залишивши 2.4 GHz на 802.11n. Wave 1 представив канали 80 MHz, 256-QAM (MCS 8/9) і стандартизований явний Transmit Beamforming (`TxBF`). Wave 2 додав 160 MHz (суцільний або `80+80`), до 4 просторових потоків на типових корпоративних AP та **Downlink MU-MIMO** — але на практиці корпоративні інсталяції часто ігнорували або вимикали очікування від DL MU-MIMO через накладні витрати зондування, мобільність клієнтів та просторову кореляцію.',
      keyConcepts: [
        {
          term: 'VHT 256-QAM та вимоги до високого SNR',
          detail: '256-QAM кодує 8 біт на символ (проти 6 біт у 64-QAM), підвищуючи швидкість на ~33% для MCS 8/9. Проте щільніше сузір’я вимагає помітно чистішого запасу EVM/SNR; фактичні пороги залежать від коефіцієнта шуму приймача, завмирань та завад — клієнти на типових краях офісу часто відкочуються до 64-QAM або 16-QAM.'
        },
        {
          term: 'Межа функцій між Wave 1 і Wave 2',
          detail: 'Wave 1 фокусувався на 3×3:3, каналах 80 MHz та single-user MIMO (`SU-MIMO`). Wave 2 додав радіо 4×4:4, опційний 160 MHz / `80+80 MHz`, розширену підтримку DFS-каналів 5 GHz та 4-користувацький DL MU-MIMO (максимум 4 просторові потоки сумарно на одночасних клієнтів).'
        },
        {
          term: 'Чому Wave 2 DL MU-MIMO недопрацював у корпоративах',
          detail: 'DL MU-MIMO вимагає: (1) стаціонарних клієнтів (рух швидко ламає матриці формування променя), (2) достатнього кутового просторового розділення клієнтів, (3) сумісних клієнтів Wave 2 MU-MIMO (`VHT Capabilities`) і (4) накладних витрат зондування Null Data Packet (`NDP`) кожні кілька десятків мілісекунд. У щільних коридорах і мобільних офісах ефірний час зондування часто з’їдав теоретичний приріст, та й працювало воно **лише на downlink**.'
        }
      ],
      architectureDetails: [
        'Компроміс каналів 80 MHz у 5 GHz: об’єднання чотирьох каналів 20 MHz різко зменшує кількість непересічних каналів (особливо в ETSI EU, де правила DFS та SRD обмежують повторне використання), піднімаючи CCI і погіршуючи запас SNR (+3 dB теплового шуму на кожне подвоєння смуги, тобто +6 dB при переході з 20 на 80 MHz).',
        '160 MHz у 5 GHz майже завжди захоплює радарні канали DFS (UNII-2 / UNII-2e); один імпульс метеорадара запускає евакуацію CAC/CSA для всієї смуги 160 MHz, зриваючи голосові/відеосесії в реальному часі.',
        'Передумова та попередження про ризик: переведення корпоративного RF-профілю 5 GHz із `20 MHz` або `40 MHz` на `80/160 MHz` на щільних поверхах офісу без перевірки доступного чистого non-DFS спектра одразу викликає шторми CCI, агресивне падіння MCS і повтори кадрів.',
        'Детермінований відкат: збережіть базові параметри `dca chan-width` та `dot11ac` VHT у версійованій резервній копії RF-профілю до розширення каналів; повернення `dca chan-width 40` (або `20`) відновить співвідношення повторного використання на наступному циклі DCA або після `ap dot11 5ghz rrm channel dca restart`.'
      ],
      cliTitles: [
        'Збалансований VHT RF-профіль Catalyst 9800 5 GHz (Simulated)',
        'Перевірка VHT MCS, ширини каналу та просторових потоків (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 5ghz rrm channel` підтверджує повторне використання 40 MHz DCA на поверсі офісу, тоді як деталі клієнтів показують VHT 256-QAM лише за достатнього SNR каналу (точний MCS/SNR залежить від антени AP, клієнтського заліза та рівня RF-шуму).',
      comparisonTable: {
        title: '802.11ac Wave 1 проти Wave 2 у корпоративній реальності',
        headers: ['Атрибут', '802.11ac Wave 1', '802.11ac Wave 2', 'Практичний висновок для підприємства'],
        rows: [
          ['Діапазон', 'Лише 5 GHz', 'Лише 5 GHz', 'Клієнти 2.4 GHz досі залежать від 802.11n/b/g'],
          ['Макс. ширина каналу', '80 MHz', '160 MHz / 80+80 MHz', '20/40 MHz домінують у щільних офісах'],
          ['MU-MIMO', 'Відсутній (лише SU-MIMO)', 'Лише Downlink (до 4 користувачів / 4 SS)', 'Обмежений ROI для мобільних клієнтів + витрати NDP'],
          ['Макс. модуляція MCS', '256-QAM (MCS 9)', '256-QAM (MCS 9)', 'Потребує високого SNR; швидко падає крізь стіни/стелажі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти заявляють підтримку 802.11ac 2×2, але пікова швидкість на 80 MHz гірша за сусідів на 40 MHz',
          causes: [
            'Сильні ко-канальні завади (CCI) через замалу кількість непересічних каналів 80 MHz у будівлі.',
            'Підвищення рівня шуму на +3 dB при подвоєнні смуги з 40 до 80 MHz вивело крайніх клієнтів нижче запасу декодування 256-QAM.'
          ],
          resolution: [
            'Перевірте `show ap dot11 5ghz rrm channel` та утилізацію каналів на сусідніх AP.',
            'Зменште ширину DCA до `40` або `20 MHz`, перезапустіть RF-оптимізацію та повторно виміряйте конкуренцію й частку retry.'
          ]
        },
        {
          symptom: 'Лічильники DL MU-MIMO залишаються близькими до нуля на AP Wave 2 попри 30+ підключених ноутбуків',
          causes: [
            'Змішаний парк клієнтів не має підтримки Wave 2 MU-MIMO (часткові `VHT`-можливості), клієнти рухаються або AP стоять тісно без кутового рознесення.',
            'Трафік складається з дрібних/імпульсних пакетів (web/Teams), тому планувальник AP обирає SU-MIMO без накладних витрат зондування NDP.'
          ],
          resolution: [
            'Перевірте `VHT Capabilities` (`MU Beamformee Capable`) у симульованих/лабораторних кадрах асоціації.',
            'Не розраховуйте ємність із множниками MU-MIMO; натомість оцінюйте OFDMA Wi-Fi 6/6E для ефективності малих пакетів.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому подвоєння ширини каналу з 40 MHz до 80 MHz НЕ подвоює автоматично корпоративну ємність?',
          a: 'B1-B2: Ширші канали піднімають фоновий шум і залишають менше окремих каналів для сусідніх AP. Детальніше рівня Senior: подвоєння смуги додає +3 dB теплового шуму (знижуючи SNR на 3 dB при фіксованій потужності) і вдвічі скорочує кількість непересічних каналів 5 GHz — різко посилюючи ко-канальні завади та повтори у щільних офісах.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому 802.11ac Wave 2 DL MU-MIMO не дав теоретичного приросту в 3–4× у типових підприємствах?',
          a: 'B1-B2: Він працював лише на прийом, вимагав сумісних нерухомих клієнтів у різних напрямках і додавав витрати на зондування. Детальніше рівня Senior: явні кадри `NDP`/`Compressed Beamforming Feedback` споживають ефірний час і швидко застарівають при русі клієнтів; legacy/11ac-Wave1 клієнтів не можна групувати; а корпоративний трафік складається переважно з коротких пакетів замість довгих рівновеликих черг.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між суцільними 160 MHz і несуцільними 80+80 MHz каналами у 802.11ac?',
          a: 'B1-B2: 160 MHz використовує один великий блок; 80+80 ділиться на два окремі блоки по 80 MHz. Детальніше рівня Senior: `80+80` дозволяє RF-фронт-ендам із подвійним гетеродином об’єднати два розділені піддіапазони (обходячи радарний блок посередині) ціною складнішого й дорожчого заліза; суцільний 160 MHz простіший, але зазвичай зачіпає DFS, де один радар скидає всю ширину.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з клієнтом 2.4 GHz, підключеним до точки доступу 802.11ac Wave 2?',
          a: 'B1-B2: Він працює як 802.11n/g/b, а не 802.11ac. Детальніше рівня Senior: IEEE 802.11ac — це виключно 5 GHz PHY-доповнення; кадрів VHT не існує в 2.4 GHz (попри нестандартний Broadcom TurboQAM у деяких побутових чипсетах). Wi-Fi 6 (802.11ax) став першим поколінням після 802.11n, яке нативно оновило 2.4 GHz.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння повторного використання каналів 20/40/80 MHz та бюджету рівня шуму',
        objectives: ['Таблиця каналів ETSI/FCC 5 GHz', 'Офлайн Python-оцінювач бюджету радіоканалу'],
        steps: [
          'Порахуйте непересічні канали 20, 40, 80 і 160 MHz у вашому регуляторному домені з DFS та без нього.',
          'Змоделюйте вплив +3 dB теплового шуму на кожне подвоєння смуги при фіксованій EIRP AP та визначте, де клієнти переходять із 256-QAM на 64-QAM.',
          'Обґрунтуйте, чому RF-профіль Catalyst 9800 на 40 MHz (або 20 MHz для високої щільності) перевершує 80/160 MHz на поверсі з 40 AP.'
        ]
      }
    },
    {
      title: 'IEEE 802.11ac (Wi-Fi 5) Wave 1 vs Wave 2: VHT, 256-QAM, 80/160 MHz i ograniczenia DL MU-MIMO',
      designBrief:
        'Przeanalizuj ulepszenia VHT PHY wyłącznie dla 5 GHz (256-QAM, 80/160/80+80 MHz, jawny Transmit Beamforming) i wykaż, dlaczego DL MU-MIMO w Wave 2 dawało w realnym środowisku korporacyjnym znacznie mniejsze zyski niż deklarował marketing.',
      overview:
        'Standard IEEE **802.11ac (Wi-Fi 5)** zmodernizował **wyłącznie pasmo 5 GHz** (`Very High Throughput`, VHT), pozostawiając 2.4 GHz na 802.11n. Wave 1 wprowadził kanały 80 MHz, 256-QAM (MCS 8/9) i ustandaryzowany jawny Transmit Beamforming (`TxBF`). Wave 2 dodał 160 MHz (ciągłe lub `80+80`), do 4 strumieni przestrzennych w typowych AP enterprise oraz **Downlink MU-MIMO** — jednak w rzeczywistych wdrożeniach korporacyjnych korzyści z DL MU-MIMO często znikały przez narzut sondowania, mobilność klientów i korelację przestrzenną.',
      keyConcepts: [
        {
          term: 'VHT 256-QAM i założenia wysokiego SNR',
          detail: '256-QAM przenosi 8 bitów na symbol (vs 6 bitów w 64-QAM), zwiększając przepływność o ~33% przy MCS 8/9. Gęstsza konstelacja wymaga jednak wyraźnie czystszego marginesu EVM/SNR; założenia zależą od szumów własnych odbiornika, zaników i zakłóceń — klienci na typowej krawędzi biura często spadają do 64-QAM lub 16-QAM.'
        },
        {
          term: 'Granica funkcji między Wave 1 a Wave 2',
          detail: 'Wave 1 skupił się na 3×3:3, kanałach 80 MHz i single-user MIMO (`SU-MIMO`). Wave 2 wprowadził radia 4×4:4, opcjonalne 160 MHz / `80+80 MHz`, dodatkowe wsparcie kanałów DFS 5 GHz oraz 4-użytkownikowy DL MU-MIMO (maks. 4 strumienie łącznie między jednoczesnymi klientami).'
        },
        {
          term: 'Dlaczego DL MU-MIMO z Wave 2 zawodziło w enterprise',
          detail: 'DL MU-MIMO wymaga: (1) nieruchomych klientów (ruch błyskawicznie psuje macierze beamformingu), (2) odpowiedniej separacji kątowej między klientami, (3) klientów zgodnych z Wave 2 MU-MIMO (`VHT Capabilities`) oraz (4) narzutu sondowania Null Data Packet (`NDP`) co kilkadziesiąt ms. W gęstych korytarzach i biurach mobilnych narzut zjadał zyski, a funkcja działała **tylko w downlinku**.'
        }
      ],
      architectureDetails: [
        'Kompromis kanału 80 MHz w 5 GHz: łączenie czterech kanałów 20 MHz drastycznie zmniejsza liczbę kanałów nienakładających się (zwłaszcza w ETSI EU z ograniczeniami DFS/SRD), zwiększając CCI i redukując margines SNR (+3 dB szumu termicznego przy podwojeniu szerokości, czyli +6 dB od 20 do 80 MHz).',
        '160 MHz w 5 GHz niemal zawsze wymaga objęcia kanałów radarowych DFS (UNII-2 / UNII-2e); pojedynczy impuls radaru pogodowego wymusza ewakuację CAC/CSA całego bloku 160 MHz, zrywając sesje głosowe/wideo.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie korporacyjnego profilu RF 5 GHz z `20 MHz` lub `40 MHz` na `80/160 MHz` na gęstych piętrach bez sprawdzenia czystego pasma non-DFS wywołuje burze CCI, gwałtowne spadki MCS i retransmisje.',
        'Deterministyczne wycofanie: zapisz bazowe parametry `dca chan-width` i `dot11ac` VHT w wersjonowanej kopii profilu RF przed poszerzeniem kanałów; powrót do `dca chan-width 40` (lub `20`) przywróci współczynnik reużycia w kolejnym cyklu DCA lub po `ap dot11 5ghz rrm channel dca restart`.'
      ],
      cliTitles: [
        'Zrównoważony profil RF Catalyst 9800 5 GHz VHT (Simulated)',
        'Inspekcja VHT MCS, szerokości kanału i strumieni przestrzennych (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 5ghz rrm channel` potwierdza plan reużycia 40 MHz DCA na piętrze biura, a szczegóły klientów pokazują VHT 256-QAM wyłącznie przy odpowiednim SNR łącza (dokładne MCS/SNR zależą od anteny AP, sprzętu klienta i tła szumów RF).',
      comparisonTable: {
        title: '802.11ac Wave 1 vs Wave 2 w praktyce korporacyjnej',
        headers: ['Atrybut', '802.11ac Wave 1', '802.11ac Wave 2', 'Praktyczny wniosek enterprise'],
        rows: [
          ['Pasmo', 'Tylko 5 GHz', 'Tylko 5 GHz', 'Klienci 2.4 GHz nadal podlegają 802.11n/b/g'],
          ['Maks. szerokość kanału', '80 MHz', '160 MHz / 80+80 MHz', '20/40 MHz dominują w gęstym RF korporacyjnym'],
          ['MU-MIMO', 'Brak (tylko SU-MIMO)', 'Tylko Downlink (do 4 klientów / 4 SS)', 'Niski zwrot przy klientach mobilnych + narzut NDP'],
          ['Maks. modulacja MCS', '256-QAM (MCS 9)', '256-QAM (MCS 9)', 'Wymaga wysokiego SNR; szybko spada przez ściany/regały']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci rozgłaszają 802.11ac 2×2, lecz szczytowa przepływność na 80 MHz jest gorsza niż u sąsiadów na 40 MHz',
          causes: [
            'Silne zakłócenia współkanałowe (CCI) wynikające ze zbyt małej liczby niezależnych kanałów 80 MHz w budynku.',
            'Wzrost szumu o +3 dB przy przejściu z 40 na 80 MHz zepchnął klientów na krawędzi poniżej progu dekodowania 256-QAM.'
          ],
          resolution: [
            'Sprawdź `show ap dot11 5ghz rrm channel` oraz utylizację kanałów na sąsiednich AP.',
            'Obniż szerokość DCA do `40` lub `20 MHz`, uruchom ponownie optymalizację RF i zmierz poziom rywalizacji oraz retransmisji.'
          ]
        },
        {
          symptom: 'Liczniki DL MU-MIMO pozostają bliskie zera na AP Wave 2 mimo ponad 30 podłączonych laptopów',
          causes: [
            'Mieszana flota klientów nie obsługuje Wave 2 MU-MIMO (częściowe możliwości `VHT`), klienci się przemieszczają lub AP stoją zbyt blisko bez separacji kątowej.',
            'Ruch zawiera krótkie, impulsowe pakiety (web/Teams), więc harmonogram AP wybiera SU-MIMO bez narzutu sondowania NDP.'
          ],
          resolution: [
            'Zweryfikuj `VHT Capabilities` (`MU Beamformee Capable`) w symulowanych/labowych ramkach asocjacji.',
            'Nie wymiaruj pojemności na podstawie mnożników MU-MIMO; oceń raczej OFDMA z Wi-Fi 6/6E dla małych pakietów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego podwojenie szerokości kanału z 40 MHz do 80 MHz NIE podwaja automatycznie pojemności sieci enterprise?',
          a: 'B1-B2: Szersze kanały podnoszą szum tła i zostawiają mniej oddzielnych kanałów dla sąsiednich AP. Szczegół Senior: podwojenie szerokości pasma dodaje +3 dB szumu termicznego (obniżając SNR o 3 dB przy stałej mocy) i zmniejsza o połowę liczbę nienakładających się kanałów 5 GHz — gwałtownie nasilając CCI i retransmisje.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego 802.11ac Wave 2 DL MU-MIMO nie zapewniło teoretycznych zysków 3–4× w typowych biurach?',
          a: 'B1-B2: Działało tylko w downlinku, wymagało nieruchomych kompatybilnych klientów w różnych kierunkach i dokładało narzut sondowania. Szczegół Senior: ramki `NDP`/`Compressed Beamforming Feedback` zużywają czas antenowy i dezaktualizują się przy ruchu klientów; stacje legacy/Wave1 nie mogą być grupowane; ruch korporacyjny składa się głównie z krótkich pakietów zamiast długich równych kolejek.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica między ciągłym kanałem 160 MHz a nieciągłym 80+80 MHz w 802.11ac?',
          a: 'B1-B2: 160 MHz to jeden duży blok; 80+80 dzieli się na dwa osobne bloki 80 MHz. Szczegół Senior: `80+80` pozwala odbiornikom z podwójnym LO łączyć dwa rozdzielone fragmenty pasma (omijając blok radarowy) kosztem złożoności i ceny; ciągłe 160 MHz jest prostsze, ale zwykle wchodzi w DFS, gdzie pojedynczy radar wyłącza całe 160 MHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z klientem 2.4 GHz połączonym z punktem dostępowym 802.11ac Wave 2?',
          a: 'B1-B2: Pracuje w trybie 802.11n/g/b, a nie 802.11ac. Szczegół Senior: IEEE 802.11ac jest poprawką PHY wyłącznie dla 5 GHz; ramki VHT nie istnieją w 2.4 GHz (mimo niestandardowego Broadcom TurboQAM w wybranych chipach konsumenckich). Dopiero Wi-Fi 6 (802.11ax) natywnie unowocześniło pasmo 2.4 GHz.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie reużycia kanałów 20/40/80 MHz oraz budżetu szumów',
        objectives: ['Tabela kanałów ETSI/FCC 5 GHz', 'Skrypt Python offline do szacowania budżetu łącza RF'],
        steps: [
          'Policz nienakładające się kanały 20, 40, 80 i 160 MHz dostępne w domenie regulacyjnej z DFS i bez DFS.',
          'Zamodeluj wpływ +3 dB szumu termicznego na każde podwojenie pasma przy stałym EIRP AP i wskaż punkt spadku z 256-QAM na 64-QAM.',
          'Uzasadnij, dlaczego profil RF Catalyst 9800 40 MHz (lub 20 MHz high-density) przewyższa 80/160 MHz na piętrze z 40 AP.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. wifi-std-80211ax-wifi6-arch
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-80211ax-wifi6-arch',
    {
      title: 'Архітектура IEEE 802.11ax (Wi-Fi 6): HE-підносії, 1024-QAM, UL/DL OFDMA та UL/DL MU-MIMO',
      designBrief:
        'Дослідити, як High Efficiency (HE / 802.11ax) переводить Wi-Fi з гонитви за піковою швидкістю до багатокористувацької детермінованості через у 4× довші OFDM-символи (крок 78.125 kHz), 1024-QAM, планування Resource Unit (RU) UL/DL OFDMA та UL/DL MU-MIMO.',
      overview:
        'IEEE **802.11ax (Wi-Fi 6)** створювався саме як **High Efficiency (`HE`)** для щільних корпоративних офісів, стадіонів та промислових об’єктів у **2.4 GHz і 5 GHz** (із розширенням на 6 GHz у Wi-Fi 6E). Збільшивши розмір FFT у 4 рази (`256-FFT` у 20 MHz, крок підносія `78.125 kHz`, корисна тривалість символу `12.8 µs`) та додавши заплановані AP ресурсні блоки **UL/DL OFDMA** (`RUs`), Wi-Fi 6 знижує накладні витрати конкуренції на пакет і покращує затримку за великої кількості клієнтів — навіть якщо приріст сирої пікової швидкості над 802.11ac виглядає скромним.',
      keyConcepts: [
        {
          term: '4× FFT і довша тривалість символу (крок 78.125 kHz)',
          detail: '802.11ax зменшує крок між підносіями з 312.5 kHz до **78.125 kHz** (`12.8 µs` тривалість символу проти `3.2 µs`). Захисні інтервали Guard Interval розширюються (`0.8 / 1.6 / 3.2 µs`), забезпечуючи значно кращу стійкість до багатопроменевого розповсюдження та розкиду затримок у високих металевих складах і на відкритих кампусах із низькими відносними витратами.'
        },
        {
          term: 'UL/DL OFDMA та Resource Units (RUs)',
          detail: 'Замість того щоб віддавати весь канал 20/40/80 MHz одному малому IoT-пакету, AP ділить спектр на **RUs**: `26, 52, 106, 242, 484, 996` або `2×996` тонів (до 9 користувачів у 20 MHz на 26-тонових RU). Для **Uplink OFDMA** AP розсилає **Trigger Frame**, вказуючи клієнтам точний RU, таймінг, цільовий RSSI (`TPC`) і MCS, щоб одночасні передачі надходили синхронізовано з точністю до мікросекунд.'
        },
        {
          term: '1024-QAM (MCS 10/11) та UL/DL MU-MIMO',
          detail: '1024-QAM кодує 10 біт/символ (~25% сирого приросту над 256-QAM), досяжної переважно в чистих зонах із високим SNR на малій відстані (залежить від шуму обладнання). **UL/DL MU-MIMO** дозволяє багатоантенним AP просторово розділяти потоки до 8 користувачів одночасно — корисно для високошвидкісних пачок, тоді як **OFDMA** найкращий для малих паралельних кадрів.'
        }
      ],
      architectureDetails: [
        'Обмеження синхронізації Uplink OFDMA: оскільки клієнти передають одночасно на один приймач AP, різниця втрат на шляху спричиняє заваду `near-far`; AP використовує цільові рівні потужності в Trigger Frame, наказуючи ближчим клієнтам зменшити потужність передачі, щоб усі сигнали RU приходили у вузькому динамічному діапазоні.',
        'Застереження щодо реального впровадження OFDMA: не всі ранні драйвери клієнтів Wi-Fi 6 коректно беруть участь в обмінах UL OFDMA Trigger Frame або Buffer Status Reports (`BSR`); змішані legacy + HE соти все одно витрачають чимало ефірного часу на традиційну конкуренцію EDCA.',
        'Передумова та попередження про ризик: увімкнення `OFDMA` чи `1024-QAM` не вилікує поганий RF-дизайн, неправильне перекриття сот чи надлишок SSID. На Catalyst 9800 глобальне тюнінгування `downlink/uplink OFDMA` або MU-MIMO без перевірки відомих багів драйверів може викликати джиттер голосу або зависання проблемної IoT-прошивки.',
        'Детермінований відкат: спершу застосовуйте зміни профілю `dot11ax` лише до канарійкового RF/policy тегу; зберігайте попередні робочі налаштування `ap dot11 5ghz rf-profile` (наприклад, `no dot11ax ofdma-uplink` / `no dot11ax mu-mimo-uplink`), щоб чисто відкотити проблемні чипсети.'
      ],
      cliTitles: [
        'Тюнінг профілю Catalyst 9800 5 GHz HE / OFDMA (Simulated)',
        'Перевірка HE-можливостей клієнтів і узгодження OFDMA (Simulated)'
      ],
      expected:
        'Simulated evidence: `RF-HQ-5G-HE` вмикає UL/DL OFDMA та MU-MIMO, тоді як `show wireless client detail` підтверджує узгодження HE MCS на сумісних клієнтах Wi-Fi 6 (фактичне виділення RU та ефективність залежать від глибини черг клієнта та планувальника Trigger Frame).',
      comparisonTable: {
        title: 'OFDMA проти MU-MIMO в IEEE 802.11ax',
        headers: ['Вимір', 'UL/DL OFDMA', 'UL/DL MU-MIMO', 'Найкращий корпоративний сценарій'],
        rows: [
          ['Домен мультиплексування', 'Частотний (підносії RU)', 'Просторовий (сформовані промені)', 'Взаємодоповнювальні — планувальник AP обирає динамічно'],
          ['Оптимальний розмір пакета', 'Малі/імпульсні кадри (VoIP, DNS, сканери, IoT)', 'Великі кадри (4K-відео, масові завантаження)', 'OFDMA зменшує конкуренцію; MU-MIMO піднімає пік'],
          ['Макс. користувачів @ 20 MHz', 'До 9 користувачів (26-тонові RU)', 'До 8 потоків (обмежено залізом)', 'Типові корпоративні AP мають радіо 4×4:4'],
          ['Профіль накладних витрат', 'Trigger Frame AP + опитування BSR', 'Важке зондування NDP і CSI feedback', 'OFDMA краще переносить легкий рух клієнтів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Старі або ранні клієнти Wi-Fi 6 отримують уривчасте аудіо після увімкнення UL OFDMA на SSID',
          causes: [
            'Деякі драйвери чипсетів помилково обробляють відкат потужності `Target RSSI` із Trigger Frame або зависають в очікуванні MU Block-Ack.',
            'Щільний змішаний трафік 802.11n/ac обмежує можливості AP групувати чисті пачки HE Trigger.'
          ],
          resolution: [
            'Спробуйте вимкнути `dot11ax ofdma-uplink` на канарійковому RF-профілі або сегментуйте проблемних клієнтів, перевіривши примітки до релізів драйверів.',
            'Звірте прошивки клієнтів із рекомендаціями сумісності Cisco/Intel/Qualcomm перед глобальним увімкненням.'
          ]
        },
        {
          symptom: 'У сучасному офісі open-plan не видно жодного влучення у 1024-QAM (MCS 10/11)',
          causes: [
            'Високий CCI через занадто широкі канали, підвищений рівень шуму або недостатній запас SNR відносно чутливості клієнта.',
            'Дисбаланс потужності, де AP працює на вищій EIRP, ніж зворотний шлях клієнта (`асиметричний лінк`).'
          ],
          resolution: [
            'Перевірте щільність сот, ширину каналу (`20/40 MHz`) і суміжні завади через аналізатор спектра / звіти RRM.',
            'Пам’ятайте: 1024-QAM — це опортуністичний бонус біля самої AP; плануйте ємність під стабільні середні MCS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому головний архітектурний зсув від Wi-Fi 5 (802.11ac) до Wi-Fi 6 (802.11ax)?',
          a: 'B1-B2: Wi-Fi 6 орієнтований на ефективність для багатьох пристроїв одночасно, а не лише на пікову швидкість одного ноутбука. Детальніше рівня Senior: 802.11ax замінює суто випадкову конкуренцію на заплановані AP ресурсні блоки **UL/DL OFDMA**, Trigger Frames, у 4× довші OFDM-символи (`12.8 µs`), BSS coloring та TWT — різко скорочуючи накладні витрати й затримки у щільних мережах 2.4 GHz і 5 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому AP надсилає Trigger Frame до того, як клієнти зможуть передавати UL OFDMA?',
          a: 'B1-B2: Клієнтам потрібні точні інструкції, щоб передавати одночасно без колізій. Детальніше рівня Senior: Trigger Frame координує частоту (призначення `RU`), синхронізацію часу, тривалість, MCS і керування потужністю `Target RSSI`, щоб висхідні сигнали від ближніх і дальніх станцій прибували одночасно зі співставними рівнями потужності у FFT-вікно AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому тривалість HE-символу 12.8 µs особливо корисна на складах і в сталевих промислових цехах?',
          a: 'B1-B2: Довші символи значно краще переносять радіовідлуння, відбиті від металевих стелажів. Детальніше рівня Senior: складські сталеві стелажі створюють сильний багатопроменевий розкид затримок. Оскільки 802.11ax підтримує довші захисні інтервали (`1.6` або `3.2 µs`) без величезного відсоткового штрафу, як у спадкових символах `3.2 µs`, міжсимвольна інтерференція (ISI) помітно падає.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли планувальник Wi-Fi має віддавати перевагу OFDMA перед MU-MIMO?',
          a: 'B1-B2: OFDMA виграє для безлічі малих пакетів; MU-MIMO — для великих завантажень на кілька добре рознесених клієнтів. Детальніше рівня Senior: малі навантаження (`VoIP`, телеметрія, сканування штрих-кодів) страждають від великих фіксованих витрат преамбули/конкуренції у SU/MU-MIMO; OFDMA пакує багатьох клієнтів в один обмін PPDU з меншим зондуванням CSI та кращою стійкістю до руху.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок розподілу RU та ефективності ефірного часу HE',
        objectives: ['Офлайн Python-оцінювач RU/OFDMA кадрів', 'Симульовані нотатки декодування HE Beacon/Trigger'],
        steps: [
          'Складіть таблицю допустимих поділів RU у каналах HE 20 MHz (242 тони) і 80 MHz (996 тонів).',
          'Змоделюйте економію ефірного часу при відправці дев’яти IoT uplink-пакетів по 120 байт одним Trigger-based UL OFDMA PPDU проти дев’яти послідовних конкуренцій EDCA.',
          'Задокументуйте процедуру канарійкового відкату Catalyst 9800 для проблемних драйверів UL OFDMA.'
        ]
      }
    },
    {
      title: 'Architektura IEEE 802.11ax (Wi-Fi 6): podnośne HE, 1024-QAM, UL/DL OFDMA i UL/DL MU-MIMO',
      designBrief:
        'Zbadaj, jak High Efficiency (HE / 802.11ax) przestawia Wi-Fi z pogoni za prędkością szczytową na determinizm wieloużytkownikowy dzięki 4× dłuższym symbolom OFDM (odstęp 78.125 kHz), 1024-QAM, harmonogramowaniu Resource Unit (RU) UL/DL OFDMA oraz UL/DL MU-MIMO.',
      overview:
        'Standard IEEE **802.11ax (Wi-Fi 6)** zaprojektowano jako **High Efficiency (`HE`)** dla gęstych biur, stadionów i hal przemysłowych w **2.4 GHz i 5 GHz** (z rozszerzeniem na 6 GHz przez Wi-Fi 6E). Czterokrotne zwiększenie FFT (`256-FFT` w 20 MHz, odstęp podnośnej `78.125 kHz`, użyteczny symbol `12.8 µs`) i wprowadzenie planowanych przez AP bloków **UL/DL OFDMA** (`RUs`) obniżają narzut rywalizacji na pakiet i poprawiają opóźnienia przy dużej liczbie klientów — nawet gdy surowa prędkość szczytowa wobec 802.11ac rośnie umiarkowanie.',
      keyConcepts: [
        {
          term: '4× FFT i dłuższy czas symbolu (odstęp 78.125 kHz)',
          detail: '802.11ax zmniejsza odstęp podnośnych z 312.5 kHz do **78.125 kHz** (symbol `12.8 µs` vs `3.2 µs`). Guard Intervals rosną (`0.8 / 1.6 / 3.2 µs`), zapewniając wyższą odporność na wielodrogowość i opóźnienia w wysokich magazynach stalowych i kampusach zewnętrznych przy niskim narzucie procentowym.'
        },
        {
          term: 'UL/DL OFDMA i Resource Units (RUs)',
          detail: 'Zamiast przydzielać cały kanał 20/40/80 MHz jednemu małemu pakietowi IoT, AP dzieli widmo na **RUs**: `26, 52, 106, 242, 484, 996` lub `2×996` tonów (maks. 9 użytkowników w 20 MHz z 26-tonowymi RU). Dla **Uplink OFDMA** AP wysyła **Trigger Frame** wskazując dokładny RU, czas, docelowy RSSI (`TPC`) i MCS, aby jednoczesne transmisje dotarły zsynchronizowane co do mikrosekund.'
        },
        {
          term: '1024-QAM (MCS 10/11) oraz UL/DL MU-MIMO',
          detail: '1024-QAM koduje 10 bitów/symbol (~25% surowego zysku wobec 256-QAM), osiągalne głównie w czystych strefach bliskiego zasięgu o wysokim SNR (zależnie od szumu sprzętu). **UL/DL MU-MIMO** pozwala wieloantenowym AP rozdzielać przestrzennie strumienie nawet dla 8 użytkowników naraz — świetne dla dużych transferów, podczas gdy **OFDMA** wygrywa przy małych równoległych ramkach.'
        }
      ],
      architectureDetails: [
        'Ograniczenie synchronizacji Uplink OFDMA: ponieważ klienci nadają jednocześnie do jednego odbiornika AP, różnice tłumienia drogi powodują efekt `near-far`; AP używa wartości docelowej mocy w Trigger Frame, by bliżsi klienci obniżyli moc nadawania i wszystkie sygnały RU mieściły się w wąskim zakresie dynamicznym.',
        'Uwaga o realnej adopcji OFDMA: nie wszystkie wczesne sterowniki klientów Wi-Fi 6 poprawnie realizują wymianę UL OFDMA Trigger Frame lub Buffer Status Reports (`BSR`); mieszane komórki legacy + HE wciąż spędzają dużo czasu w tradycyjnej rywalizacji EDCA.',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie `OFDMA` lub `1024-QAM` nie naprawi złego projektu RF, słabego pokrycia komórek ani nadmiaru SSID. Na Catalyst 9800 globalne strojenie `downlink/uplink OFDMA` czy MU-MIMO bez sprawdzenia błędów sterowników grozi jitterem głosu lub zawieszaniem firmware’u IoT.',
        'Deterministyczne wycofanie: najpierw ogranicz zmiany profilu `dot11ax` do kanarkowego tagu RF/policy; utrzymuj wcześniejsze działające parametry `ap dot11 5ghz rf-profile` (np. `no dot11ax ofdma-uplink` / `no dot11ax mu-mimo-uplink`), aby łatwo wycofać kłopotliwe chipsety.'
      ],
      cliTitles: [
        'Strojenie profilu Catalyst 9800 5 GHz HE / OFDMA (Simulated)',
        'Weryfikacja możliwości HE klientów i negocjacji OFDMA (Simulated)'
      ],
      expected:
        'Simulated evidence: `RF-HQ-5G-HE` włącza UL/DL OFDMA oraz MU-MIMO, a `show wireless client detail` potwierdza negocjację HE MCS na zgodnych klientach Wi-Fi 6 (dokładna alokacja RU i efektywność zależą od głębokości kolejek klienta oraz harmonogramu Trigger Frame).',
      comparisonTable: {
        title: 'OFDMA vs MU-MIMO w IEEE 802.11ax',
        headers: ['Wymiar', 'UL/DL OFDMA', 'UL/DL MU-MIMO', 'Najlepszy przypadek enterprise'],
        rows: [
          ['Domena multipleksacji', 'Częstotliwościowa (podnośne RU)', 'Przestrzenna (formowane wiązki)', 'Komplementarne — AP wybiera dynamicznie'],
          ['Optymalny rozmiar pakietu', 'Małe/impulsowe ramki (VoIP, DNS, skanery, IoT)', 'Duże ramki (wideo 4K, masowe wysyłki)', 'OFDMA tnie rywalizację; MU-MIMO podnosi szczyt'],
          ['Maks. użytkowników @ 20 MHz', 'Do 9 użytkowników (26-tonowe RU)', 'Do 8 strumieni (limit sprzętowy)', 'Typowe AP enterprise mają radia 4×4:4'],
          ['Profil narzutu', 'Trigger Frame AP + odpytywanie BSR', 'Ciężkie sondowanie NDP i CSI feedback', 'OFDMA lepiej znosi lekki ruch klientów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Starsi lub wczesnej generacji klienci Wi-Fi 6 mają przerywane audio po włączeniu UL OFDMA na SSID',
          causes: [
            'Niektóre sterowniki błędnie obsługują redukcję mocy `Target RSSI` z Trigger Frame lub zawieszają się w oczekiwaniu na MU Block-Ack.',
            'Duży udział mieszanego ruchu 802.11n/ac ogranicza AP możliwość grupowania czystych serii HE Trigger.'
          ],
          resolution: [
            'Przetestuj wyłączenie `dot11ax ofdma-uplink` na profilu kanarkowym lub wydziel dotkniętych klientów, sprawdzając notatki wydań sterowników.',
            'Zweryfikuj firmware klientów wobec zaleceń zgodności Cisco/Intel/Qualcomm przed globalnym włączeniem.'
          ]
        },
        {
          symptom: 'Brak jakichkolwiek trafień 1024-QAM (MCS 10/11) nawet w nowoczesnym otwartym biurze',
          causes: [
            'Wysokie CCI ze zbyt szerokich kanałów, podniesiony poziom szumów lub za mały margines SNR względem czułości odbiornika.',
            'Asymetria mocy, gdzie AP nadaje z większym EIRP niż ścieżka powrotna klienta (`asymmetric link`).'
          ],
          resolution: [
            'Przeprowadź audyt gęstości komórek, szerokości kanałów (`20/40 MHz`) i zakłóceń sąsiednich w analizatorze widma / raportach RRM.',
            'Traktuj 1024-QAM jako bonus blisko AP — projektuj pojemność pod stabilne niższe/średnie stawki MCS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Na czym polega główna zmiana architektoniczna między Wi-Fi 5 (802.11ac) a Wi-Fi 6 (802.11ax)?',
          a: 'B1-B2: Wi-Fi 6 skupia się na wydajności dla wielu urządzeń naraz, nie tylko na maksymalnej prędkości jednego laptopa. Szczegół Senior: 802.11ax zastępuje czysto losową rywalizację planowanymi przez AP blokami **UL/DL OFDMA**, Trigger Frames, 4× dłuższymi symbolami OFDM (`12.8 µs`), BSS coloring i TWT — redukując narzut oraz opóźnienia w gęstych sieciach 2.4 i 5 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego AP wysyła Trigger Frame zanim klienci mogą nadawać UL OFDMA?',
          a: 'B1-B2: Klienci potrzebują dokładnych instrukcji, żeby nadawać równocześnie bez kolizji. Szczegół Senior: Trigger Frame koordynuje częstotliwość (przydział `RU`), synchronizację czasu, długość, MCS i sterowanie mocą `Target RSSI`, aby sygnały uplink od bliskich i dalekich stacji dotarły jednocześnie o zbliżonej mocy do okna FFT AP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego symbol HE o długości 12.8 µs jest szczególnie pomocny w magazynach i stalowych halach przemysłowych?',
          a: 'B1-B2: Dłuższe symbole znacznie lepiej znoszą echa radiowe odbite od metalowych regałów. Szczegół Senior: stalowe regały tworzą duży rozrzut opóźnień wielodrogowych. Ponieważ 802.11ax obsługuje dłuższe odstępy ochronne (`1.6` lub `3.2 µs`) bez wielkiego narzutu procentowego obecnego przy symbolach `3.2 µs`, interferencja międzysymbolowa (ISI) istotnie spada.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy harmonogram Wi-Fi powinien preferować OFDMA nad MU-MIMO?',
          a: 'B1-B2: OFDMA wygrywa dla dużej liczby małych pakietów; MU-MIMO dla dużych pobrań do kilku dobrze rozdzielonych klientów. Szczegół Senior: krótkie ładunki (`VoIP`, telemetria, skany kodów) mają ogromny stały narzut preambuły i rywalizacji w SU/MU-MIMO; OFDMA pakuje wielu klientów w jedną wymianę PPDU przy niższym narzucie CSI i lepszej tolerancji na ruch.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obliczenia alokacji RU i efektywności czasu antenowego HE',
        objectives: ['Skrypt Python offline do oceny RU/OFDMA', 'Symulowane notatki dekodowania HE Beacon/Trigger'],
        steps: [
          'Zestaw prawidłowe podziały RU wewnątrz kanału HE 20 MHz (242 tony) oraz 80 MHz (996 tonów).',
          'Zamodeluj oszczędność czasu antenowego przy wysyłaniu dziewięciu pakietów IoT po 120 bajtów jednym Trigger-based UL OFDMA PPDU vs dziewięć kolejnych rywalizacji EDCA.',
          'Udokumentuj procedurę kanarkowego rollbacku Catalyst 9800 dla wadliwych sterowników UL OFDMA.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. wifi-std-wifi6e-6ghz-discovery
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-wifi6e-6ghz-discovery',
    {
      title: 'Wi-Fi 6E та виявлення у 6 GHz: 5945–6425 MHz EU, канали PSC, RNR, FILS і Unsolicited Probes',
      designBrief:
        'Опанувати регуляторний розподіл спектра 6 GHz (EU/ETSI 480 MHz проти FCC 1200 MHz), чому сліпе активне сканування провалюється на 59 каналах і як разом працюють Preferred Scanning Channels (PSC), Reduced Neighbor Report (RNR), FILS Discovery та Unsolicited Probe Responses.',
      overview:
        'Розширення IEEE 802.11ax на **6 GHz** створює чистий діапазон без legacy-клієнтів 802.11a/b/g/n/ac — але породжує масштабну **проблему виявлення**. Сканування 24 каналів у **EU/ETSI (`5945–6425 MHz`, 480 MHz LPI)** або 59 каналів у **US/FCC (`5925–7125 MHz`, 1,200 MHz)** зруйнувало б затримку роумінгу та заряд батареї. Wi-Fi 6E вирішує це через **Out-of-Band виявлення** (`RNR` у 2.4/5 GHz), **In-Band стиснене виявлення** (`FILS Discovery` / `Unsolicited Probe Responses` кожні 20 TU) та **Preferred Scanning Channels (`PSC`)** із кроком 80 MHz.',
      keyConcepts: [
        {
          term: 'EU/ETSI (5945–6425 MHz) проти US/FCC (5925–7125 MHz)',
          detail: 'EU/ETSI EN 303 687 виділяє **480 MHz** (еквівалент U-NII-5: 24×20 MHz, 12×40 MHz, 6×80 MHz, 3×160 MHz каналів) для Low Power Indoor (LPI) та Very Low Power (VLP). FCC виділяє **1,200 MHz** (від U-NII-5 до U-NII-8: 59×20 MHz, 14×80 MHz, 7×160 MHz), плюс Standard Power з Automated Frequency Coordination (`AFC`). Мультирегіональні дизайни ЗОБОВ’ЯЗАНІ перевіряти маски каналів за кодом країни.'
        },
        {
          term: 'Preferred Scanning Channels (PSC)',
          detail: 'Щоб уникнути сліпого сканування кожного каналу 20 MHz, **PSC** позначає кожен 4-й канал 20 MHz починаючи з каналу 5 (`5, 21, 37, 53, 69, 85` у EU 480 MHz = 6 PSC; до `229` у США = 15 PSC). Кожен PSC виступає первинним каналом усередині блоку 80 MHz (`ch 5` у `1–13` тощо), чисто узгоджуючи виявлення із ширококанальними планами.'
        },
        {
          term: 'RNR, FILS Discovery (20 TU) і Unsolicited Probe Responses (UPR)',
          detail: '**RNR (`Reduced Neighbor Report`)** вбудовує operating class, канал, зсув TBTT і BSSID діапазону 6 GHz у beacon-кадри 2.4/5 GHz, щоб тридіапазонні клієнти одразу стрибали на 6 GHz. **In-band** AP на 6 GHz транслюють компактні кадри **FILS Discovery** (~20 TU) або повні **Unsolicited Probe Responses** (~20 TU, вища витрата ефіру) на PSC, щоб сканери 6 GHz-only швидко знаходили BSS без шторму активних `Probe Requests`.'
        }
      ],
      architectureDetails: [
        'Компроміс витрат ефіру та затримки виявлення: відправка **Unsolicited Probe Responses (`UPR`)** кожні 20 TU споживає помітно більше ефіру 6 GHz, ніж компактні кадри **FILS Discovery**, особливо з кількома SSID (`Multiple BSSID` / `MBSSID` згортає beacon в один кадр із профілями віртуальних BSSID для зниження навантаження).',
        'Зв’язок безпеки 6 GHz і виявлення: навіть за ідеальної роботи RNR/FILS клієнти Wi-Fi 6E мовчки ігнорують будь-яку BSS на 6 GHz без обов’язкових `PMF (802.11w)`, `WPA3` або `OWE` — тому невідповідність профілів безпеки є однією з найчастіших прихованих причин тікетів «6 GHz SSID невидимий».',
        'Передумова та попередження про ризик: налаштування RF-профілю 6 GHz на первинні канали поза PSC без робочих оголошень RNR зі співрозташованих радіо 2.4/5 GHz призводить до сильних затримок роумінгу або повної відмови виявлення клієнтами, що сканують виключно PSC. Також перевіряйте правила **EU LPI**: лише вбудовані антени всередині приміщень, заборонено вуличне використання LPI.',
        'Детермінований відкат: залишайте `rnr` увімкненим на співрозташованих радіо 2.4/5 GHz і тримайте `psc-enforced` DCA, доки телеметрія роумінгу не підтвердить здоровий відсоток підключень до 6 GHz; вимкнення діапазону (`ap dot11 6ghz shutdown`) миттєво повертає тридіапазонний парк на 5 GHz.'
      ],
      cliTitles: [
        'EU-готовий RF-профіль Catalyst 9800 6 GHz та MBSSID / FILS (Simulated)',
        'Перевірка домену каналів 6 GHz, RNR і підключення клієнтів до діапазону (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 6ghz summary` відображає AP на каналах, вирівняних за EU PSC (`5, 21, 37, 53, 69, 85`) у межах `5945–6425 MHz`, а співрозташовані beacon 5 GHz рекламують елементи RNR, що вказують на активні 6 GHz BSSID.',
      comparisonTable: {
        title: 'Механізми виявлення 6 GHz та регуляторні рамки',
        headers: ['Механізм / Регіон', 'Охоплення каналів / кадрів', 'Накладні витрати ефіру', 'Операційна роль'],
        rows: [
          ['EU/ETSI (`EN 303 687`)', '5945–6425 MHz (480 MHz, 24×20 MHz, 6 PSC)', 'Низькі (лише 6×80 / 3×160 MHz)', 'LPI лише всередині; стежте за реюзом на 160 MHz'],
          ['US/FCC (`U-NII 5–8`)', '5925–7125 MHz (1200 MHz, 59×20 MHz, 15 PSC)', 'Гнучкі (14×80 / 7×160 MHz)', 'Додає Standard Power зовні/всередині через AFC'],
          ['RNR (`Out-of-Band`)', 'Вбудовано в beacon-кадри 2.4 / 5 GHz', 'Мінімальні', 'Основний шлях виявлення для тридіапазонних клієнтів'],
          ['FILS Discovery vs UPR', 'In-band 6 GHz кожні ~20 TU', 'FILS низькі / UPR вищі', 'Прискорює in-band сканування на PSC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ноутбуки Windows/macOS із Wi-Fi 6E тримаються на 5 GHz і ніколи не асоціюються з радіо 6 GHz просто під AP',
          causes: [
            'WLAN працює з WPA2-Enterprise або Transition Mode без обов’язкового PMF (`802.11w`), порушуючи вимоги 6 GHz.',
            'Радіо 5 GHz вимкнено або оголошення `RNR` не включило 6 GHz SSID (або розбіжність коду країни не дозволяє клієнту сканувати канал).'
          ],
          resolution: [
            'Підтвердьте WPA3-Ent/SAE/OWE + `security pmf mandatory` на WLAN, прив’язаному до 6 GHz.',
            'Перевірте `show ap country`, переконайтеся, що співрозташоване радіо 5 GHz оголошує елементи RNR для цільового 6 GHz каналу/BSSID, та звірте домен країни ОС/драйвера клієнта.'
          ]
        },
        {
          symptom: 'Висока утилізація ефіру beacon/management на 6 GHz (>10–15%) за 5+ трансльованих SSID',
          causes: [
            'Налаштовано `Unsolicited Probe Responses` кожні 20 TU замість компактного `FILS Discovery` або старий режим без MBSSID множить повні beacon-кадри.',
            'Розкид не-PSC каналів 20 MHz провокує зайві активні probe-запити від клієнтів у роумінгу.'
          ],
          resolution: [
            'Увімкніть `Multiple-BSSID` (`MBSSID`), тримайте кількість SSID мінімальною (<=3–4 корпоративних профілі), обирайте `FILS Discovery` замість `UPR` і вирівняйте DCA за первинними каналами PSC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому IEEE 802.11ax / Wi-Fi 6E запровадив PSC, RNR і FILS Discovery саме для 6 GHz?',
          a: 'B1-B2: У 6 GHz занадто багато каналів, щоб клієнти могли швидко їх усі сканувати без розряджання батареї. Детальніше рівня Senior: за 24 каналів у EU (`5945–6425 MHz`) та 59 у США (`5925–7125 MHz`) сліпе активне зондування вбиває батарею і виводить роумінг далеко за допуски VoIP. Out-of-band **RNR** підказує тридіапазонним клієнтам, куди дивитися; in-band **PSC** (кожен 4-й канал) + 20 TU **FILS Discovery** прискорюють пошук із мінімальними витратами.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому головна різниця планування спектра 6 GHz між EU/ETSI і US/FCC?',
          a: 'B1-B2: Європа наразі відкрила лише 480 MHz (нижні 6 GHz), тоді як США відкрили 1,200 MHz. Детальніше рівня Senior: EU (`5945–6425 MHz`) дає лише шість каналів 80 MHz, три канали 160 MHz і **один** непересічний канал 320 MHz — отже глобальні шаблони на 160/320 MHz, створені для США, миттєво породжують неприпустимий CCI на багатоповерхових європейських офісах.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому FILS Discovery зазвичай кращий за Unsolicited Probe Responses (UPR) на завантажених корпоративних 6 GHz SSID?',
          a: 'B1-B2: Кадри FILS значно менші, тому марнують менше ефірного часу. Детальніше рівня Senior: обидва транслюються приблизно кожні 20 TU на PSC-каналах 6 GHz, але повний UPR дублює громіздкий Probe Response (сотні байтів), тоді як FILS Discovery надсилає компактний каркасний кадр із таймінгом, коротким хешем SSID та можливостями PHY.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться з розгортанням 6 GHz AP, якщо одночасно вимкнути радіо 2.4 GHz і 5 GHz в офісі?',
          a: 'B1-B2: Клієнти втратять швидку «мапу», яка вказує на 6 GHz, і скануватимуть значно повільніше. Детальніше рівня Senior: вимкнення співрозташованих радіо 2.4/5 GHz усуває Out-of-Band оголошення **RNR**, змушуючи клієнтів покладатися виключно на in-band сканування PSC/FILS (повільніше початкове підключення та довший пошук у роумінгу), а також відрізає пристрої без 6E.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План каналів EU проти US 6 GHz PSC та аудит кадрів виявлення',
        objectives: ['Список каналів EU EN 303 687 (ch 1–93)', 'Симульований чеклист beacon/RNR/FILS'],
        steps: [
          'Перелічіть усі 6 каналів EU PSC (`5, 21, 37, 53, 69, 85`) та зіставте кожен із відповідним блоком 80 MHz і 160 MHz.',
          'Простежте симульовану послідовність запуску тридіапазонного клієнта: 5 GHz Beacon RNR IE -> прямий перехід на 6 GHz ch 37 -> FILS Discovery -> автентифікація WPA3-SAE/Ent.',
          'Порівняйте ефірні витрати 1 SSID із MBSSID + FILS проти 6 SSID без MBSSID з UPR.'
        ]
      }
    },
    {
      title: 'Wi-Fi 6E i odkrywanie 6 GHz: 5945–6425 MHz EU, kanały PSC, RNR, FILS oraz Unsolicited Probes',
      designBrief:
        'Opanuj podział regulacyjny pasma 6 GHz (EU/ETSI 480 MHz vs FCC 1200 MHz), wyjaśnij dlaczego ślepe aktywne skanowanie zawodzi na 59 kanałach i jak współpracują Preferred Scanning Channels (PSC), Reduced Neighbor Report (RNR), FILS Discovery oraz Unsolicited Probe Responses.',
      overview:
        'Rozszerzenie IEEE 802.11ax na **6 GHz** tworzy czyste pasmo bez klientów legacy 802.11a/b/g/n/ac — ale generuje ogromny **problem odkrywania**. Skanowanie 24 kanałów w **EU/ETSI (`5945–6425 MHz`, 480 MHz LPI)** lub 59 kanałów w **US/FCC (`5925–7125 MHz`, 1,200 MHz)** zniszczyłoby opóźnienia roamingu i baterię. Wi-Fi 6E rozwiązuje to przez **odkrywanie Out-of-Band** (`RNR` na 2.4/5 GHz), **kompaktowe odkrywanie In-Band** (`FILS Discovery` / `Unsolicited Probe Responses` co 20 TU) oraz **Preferred Scanning Channels (`PSC`)** rozmieszczone co 80 MHz.',
      keyConcepts: [
        {
          term: 'EU/ETSI (5945–6425 MHz) vs US/FCC (5925–7125 MHz)',
          detail: 'EU/ETSI EN 303 687 przydziela **480 MHz** (odpowiednik U-NII-5: 24×20 MHz, 12×40 MHz, 6×80 MHz, 3×160 MHz) dla Low Power Indoor (LPI) i Very Low Power (VLP). FCC przydziela **1,200 MHz** (U-NII-5 do U-NII-8: 59×20 MHz, 14×80 MHz, 7×160 MHz), plus Standard Power z Automated Frequency Coordination (`AFC`). Projekty wieloregionalne MUSZĄ weryfikować maski kanałów per kod kraju.'
        },
        {
          term: 'Preferred Scanning Channels (PSC)',
          detail: 'Aby wyeliminować ślepe skanowanie każdego kanału 20 MHz, **PSC** wyznacza co czwarty kanał 20 MHz od kanału 5 (`5, 21, 37, 53, 69, 85` w EU 480 MHz = 6 PSC; do `229` w USA = 15 PSC). Każdy PSC jest kanałem podstawowym wewnątrz bloku 80 MHz (`ch 5` w `1–13` itd.), wyrównując odkrywanie z planami szerokich kanałów.'
        },
        {
          term: 'RNR, FILS Discovery (20 TU) i Unsolicited Probe Responses (UPR)',
          detail: '**RNR (`Reduced Neighbor Report`)** umieszcza operating class, kanał, przesunięcie TBTT i BSSID z 6 GHz w beaconach 2.4/5 GHz, aby trójzakresowi klienci przechodzili prosto na 6 GHz. **In-band** AP w 6 GHz rozgłaszają krótkie ramki **FILS Discovery** (~20 TU) albo pełne **Unsolicited Probe Responses** (~20 TU, większy koszt antenowy) na PSC, przyspieszając wyszukiwanie bez zalewania kanału `Probe Requests`.'
        }
      ],
      architectureDetails: [
        'Kompromis narzutu i opóźnień odkrywania: wysyłanie **Unsolicited Probe Responses (`UPR`)** co 20 TU zużywa znacznie więcej pasma 6 GHz niż zwięzłe ramki **FILS Discovery**, szczególnie przy wielu SSID (`Multiple BSSID` / `MBSSID` łączy beacony w jedną ramkę z profilami wirtualnych BSSID).',
        'Powiązanie bezpieczeństwa 6 GHz z odkrywaniem: nawet gdy RNR/FILS działają wzorowo, klienci Wi-Fi 6E po cichu ignorują każdy BSS 6 GHz bez obowiązkowego `PMF (802.11w)`, `WPA3` lub `OWE` — co czyni niezgodność zabezpieczeń częstą ukrytą przyczyną zgłoszeń „nie widać SSID 6 GHz”.',
        'Warunek wstępny i ostrzeżenie o ryzyku: ustawienie profilu RF 6 GHz na kanały inne niż PSC bez działających ogłoszeń RNR ze współlokalizowanych radii 2.4/5 GHz wywołuje długie opóźnienia roamingu lub całkowity brak wykrycia przez klientów skanujących wyłącznie PSC. Sprawdź też zasady **EU LPI**: wyłącznie anteny wewnętrzne w budynkach.',
        'Deterministyczne wycofanie: utrzymuj `rnr` na współlokalizowanych radiach 2.4/5 GHz i `psc-enforced` DCA do potwierdzenia stabilnego przyłączania do 6 GHz; wyłączenie pasma (`ap dot11 6ghz shutdown`) natychmiast kieruje trójzakresową flotę z powrotem na 5 GHz.'
      ],
      cliTitles: [
        'Profil RF Catalyst 9800 6 GHz dla EU oraz MBSSID / FILS (Simulated)',
        'Weryfikacja domeny kanałów 6 GHz, RNR i przypisania klientów (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 6ghz summary` pokazuje AP na kanałach zgodnych z EU PSC (`5, 21, 37, 53, 69, 85`) w zakresie `5945–6425 MHz`, a sąsiednie beacony 5 GHz ogłaszają elementy RNR wskazujące aktywne BSSID 6 GHz.',
      comparisonTable: {
        title: 'Mechanizmy odkrywania 6 GHz i zakres regulacyjny',
        headers: ['Mechanizm / Region', 'Zakres kanałów / ramek', 'Narzut antenowy', 'Rola operacyjna'],
        rows: [
          ['EU/ETSI (`EN 303 687`)', '5945–6425 MHz (480 MHz, 24×20 MHz, 6 PSC)', 'Niski (tylko 6×80 / 3×160 MHz)', 'LPI tylko wewnątrz; uważaj na reużycie 160 MHz'],
          ['US/FCC (`U-NII 5–8`)', '5925–7125 MHz (1200 MHz, 59×20 MHz, 15 PSC)', 'Elastyczny (14×80 / 7×160 MHz)', 'Dodaje Standard Power na zewnątrz/wewnątrz przez AFC'],
          ['RNR (`Out-of-Band`)', 'Osadzony w beaconach 2.4 / 5 GHz', 'Minimalny', 'Główna ścieżka odkrywania dla klientów trójzakresowych'],
          ['FILS Discovery vs UPR', 'In-band 6 GHz co ~20 TU', 'FILS niski / UPR wyższy', 'Przyspiesza skanowanie in-band na PSC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Laptopy Windows/macOS Wi-Fi 6E zostają na 5 GHz i nigdy nie łączą się z radiem 6 GHz tuż pod AP',
          causes: [
            'WLAN działa w trybie WPA2-Enterprise lub Transition Mode bez obowiązkowego PMF (`802.11w`), łamiąc wymogi 6 GHz.',
            'Radio 5 GHz jest wyłączone albo ogłoszenie `RNR` nie zawiera SSID 6 GHz (lub niezgodny kod kraju uniemożliwia skanowanie kanału).'
          ],
          resolution: [
            'Potwierdź WPA3-Ent/SAE/OWE + `security pmf mandatory` na WLAN mapowanym do 6 GHz.',
            'Sprawdź `show ap country`, zweryfikuj ogłoszenia RNR na współlokalizowanym radiu 5 GHz oraz dopasowanie domeny kraju systemu/sterownika klienta.'
          ]
        },
        {
          symptom: 'Wysoka utylizacja czasu zarządzania/beaconów na 6 GHz (>10–15%) przy 5+ rozgłaszanych SSID',
          causes: [
            'Konfiguracja `Unsolicited Probe Responses` co 20 TU zamiast kompaktowego `FILS Discovery` albo brak MBSSID mnożący pełne beacony.',
            'Rozproszone kanały 20 MHz spoza PSC wywołują nadmierne aktywne sondowanie od klientów w roamingu.'
          ],
          resolution: [
            'Włącz `Multiple-BSSID` (`MBSSID`), ogranicz liczbę SSID (<=3–4 profile korporacyjne), preferuj `FILS Discovery` nad `UPR` i wyrównaj DCA do kanałów podstawowych PSC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego IEEE 802.11ax / Wi-Fi 6E wprowadził PSC, RNR i FILS Discovery specjalnie dla 6 GHz?',
          a: 'B1-B2: W 6 GHz jest zbyt wiele kanałów, by szybko je wszystkie skanować bez drenowania baterii. Szczegół Senior: przy 24 kanałach w EU (`5945–6425 MHz`) i 59 w USA (`5925–7125 MHz`) ślepe skanowanie aktywne niszczy baterię i przekracza budżet opóźnień VoIP. Out-of-band **RNR** wskazuje kierunek; in-band **PSC** (co 4. kanał) + 20 TU **FILS Discovery** przyspieszają wykrywanie minimalnym kosztem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest kluczowa różnica planowania pasma 6 GHz między EU/ETSI a US/FCC?',
          a: 'B1-B2: Europa otworzyła obecnie tylko 480 MHz (dolne 6 GHz), podczas gdy USA otworzyły 1,200 MHz. Szczegół Senior: EU (`5945–6425 MHz`) daje zaledwie sześć kanałów 80 MHz, trzy 160 MHz i **jeden** nienakładający się kanał 320 MHz — dlatego globalne szablony 160/320 MHz z USA od razu powodują niedopuszczalne CCI w europejskich biurach.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego FILS Discovery jest zwykle lepsze niż Unsolicited Probe Responses (UPR) na obciążonych firmowych SSID 6 GHz?',
          a: 'B1-B2: Ramki FILS są znacznie mniejsze, więc marnują mniej czasu antenowego. Szczegół Senior: obie nadawane są co ~20 TU na kanałach PSC 6 GHz, ale pełne UPR powielają rozbudowaną ramkę Probe Response (setki bajtów), podczas gdy FILS Discovery wysyła kompaktowy szkielet z czasem, skrótem SSID i możliwościami PHY.',
          difficulty: 'Senior'
        },
        {
          q: 'Co stanie się z siecią 6 GHz, jeśli jednocześnie wyłączysz radia 2.4 GHz i 5 GHz w biurze?',
          a: 'B1-B2: Klienci stracą szybką „mapę” prowadzącą do 6 GHz i będą skanować znacznie wolniej. Szczegół Senior: wyłączenie radii 2.4/5 GHz usuwa ogłoszenia Out-of-Band **RNR**, zmuszając klientów do polegania wyłącznie na skanowaniu in-band PSC/FILS (wolniejsze pierwsze dołączenie i dłuższe wyszukiwanie w roamingu) oraz odcina urządzenia bez 6E.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan kanałów EU vs US 6 GHz PSC i audyt ramek odkrywania',
        objectives: ['Lista kanałów EU EN 303 687 (ch 1–93)', 'Symulowana lista kontrolna beacon/RNR/FILS'],
        steps: [
          'Wypisz wszystkie 6 kanałów EU PSC (`5, 21, 37, 53, 69, 85`) i przypisz każdy do nadrzędnego bloku 80 MHz i 160 MHz.',
          'Prześledź symulowaną sekwencję startu klienta trójzakresowego: 5 GHz Beacon RNR IE -> skok na 6 GHz ch 37 -> FILS Discovery -> uwierzytelnianie WPA3-SAE/Ent.',
          'Porównaj narzut antenowy 1 SSID z MBSSID + FILS wobec 6 SSID bez MBSSID z UPR.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. wifi-std-80211be-wifi7-mlo
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-80211be-wifi7-mlo',
    {
      title: 'IEEE 802.11be (Wi-Fi 7) та Multi-Link Operation (MLO): MLSR/EMLSR/MLMR, STR проти NSTR і Cisco CW9176/CW9178',
      designBrief:
        'Розкласти режими EHT (802.11be) Multi-Link Operation (STR проти NSTR, MLSR/EMLSR проти MLMR), архітектуру PoE++/mGig у Cisco CW9176/CW9178 і відокремити реальні переваги затримки/надійності від незрілої поведінки драйверів клієнтів.',
      overview:
        'IEEE **802.11be (`Extremely High Throughput`, EHT / Wi-Fi 7)** приносить `4096-QAM`, канали до `320 MHz`, Preamble Puncturing, Multi-RU (`MRU`) та — найголовніше для підприємств — **Multi-Link Operation (`MLO`)**. MLO об’єднує кілька радіомодулів (наприклад, 5 GHz + 6 GHz) за єдиною **MAC-ідентичністю Multi-Link Device (`MLD`)**, забезпечуючи швидше перемикання каналів, зниження хвостів затримки та вибіркову багатодіапазонну агрегацію. Проте межі RF-ізоляції **STR проти NSTR** і баги ранніх ОС/драйверів означають, що реальний ROI залежить від заліза (як Cisco **CW9176/CW9178**) та зрілості клієнтів.',
      keyConcepts: [
        {
          term: 'Однорадіо проти багаторадіо режимів (MLSR, EMLSR, MLMR)',
          detail: '**MLSR (`Multi-Link Single Radio`)**: одне активне радіо по черзі перемикається між лінками. **EMLSR (`Enhanced MLSR`)**: слухає кілька лінків мінімальними просторовими ланцюгами, а потім миттєво переносить усі ланцюги на той лінк, який першим виграв конкуренцію — ідеально для бюджетних ноутбуків/телефонів заради меншої затримки без вартості повного dual-TX. **MLMR (`Multi-Link Multi-Radio`)**: справжній одночасний TX/RX кількома радіо між діапазонами.'
        },
        {
          term: 'STR (Simultaneous TX/RX) проти NSTR (Non-STR)',
          detail: '**STR** вимагає сильної фізичної RF-ізоляції (зазвичай широкого частотного рознесення, як 5 GHz + 6 GHz або 2.4 + 5/6 GHz), щоб передача на одному радіо не «глушила» співрозташований приймач (`self-interference / IDC`). Близько розташовані лінки (наприклад, два канали 5 GHz або нижній 6 GHz поруч із верхнім 5 GHz) поводяться як **NSTR**, змушуючи синхронізувати початок/кінець кадрів для уникнення самоглушіння.'
        },
        {
          term: 'Реалії обладнання й інфраструктури Cisco CW9176 / CW9178',
          detail: 'Cisco **CW9176I/D1** (тридіапазонна 4×4 Wi-Fi 7) та **CW9178I** (чотирирадійна з виділеним радіо сканування, клієнтськими радіо 4×4, двома портами 10G mGig і вбудованими BLE/UWB/GNSS) вимагають **802.3bt PoE++** (`Class 6`, ~47–52 W для CW9178I) і лінків **Cat6A mGig** для повного режиму; на старому 802.3at PoE+ радіомодулі обмежуються.'
        }
      ],
      architectureDetails: [
        'Залежність безпеки MLD: Wi-Fi 7 **MLO вимагає WPA3 / SAE / OWE з PMF (`802.11w`)** на всіх залучених лінках, щоб сесійні ключі (`PTK/GTK`) і лічильники повторів залишалися синхронізованими на рівні MLD MAC; старі WPA2-only SSID вимикають MLO.',
        'Реалії затримки клієнтів проти агрегації: багато чипсетів ноутбуків Wi-Fi 7 першої хвилі обирають **EMLSR** (швидке перемикання конкуренції / нижчий найгірший джиттер, один активний TX-лінк за раз) замість повного **STR MLMR**, бо антенна ізоляція в тонких металевих корпусах дорога й енергозатратна.',
        'Передумова та попередження про ризик: підключення CW9176/CW9178 до старих портів 1G PoE+ (802.3at) мовчки обмежує потужність радіо, відключає просторові потоки або USB-порти та створює вузьке місце для 10G mGig. Перевірте бюджет живлення комутаторів (`802.3bt`), кабелі (`Cat6A`) і версію IOS-XE (`17.15.2+` / `17.18.x`) до заміни заліза.',
        'Детермінований відкат: на Catalyst 9800 участь у MLO чисто відокремлена через `dot11be-profile`, прив’язаний до кожного WLAN. Якщо багований драйвер клієнта падає чи зависає під MLO, приберіть проблемний діапазон із `mlo-group` або поверніть WLAN на не-MLO `dot11be-profile` без перезавантаження AP.'
      ],
      cliTitles: [
        'Профіль групи 802.11be / MLO Catalyst 9800 (Simulated)',
        'Перевірка лінків MLD-клієнта, режиму PoE++ і профілю 802.11be (Simulated)'
      ],
      expected:
        'Simulated evidence: `show dot11be profile detailed` підтверджує активні `mlo-group 5ghz` + `6ghz` (2.4 GHz виключено), `show ap name ... power` перевіряє повну роботу 802.3bt, а деталі клієнта показують метадані прив’язки MLD (точний режим STR проти EMLSR залежить від чипсета/драйвера клієнта).',
      comparisonTable: {
        title: 'Порівняння операційних режимів Wi-Fi 7 MLO',
        headers: ['Режим MLO', 'Одночасний TX/RX?', 'Ціна антени / ізоляції', 'Вплив на затримку та швидкість'],
        rows: [
          ['**MLSR**', 'Ні (одне радіо перемикається)', 'Найнижча', 'Помірна надійність; штраф затримки перемикання'],
          ['**EMLSR**', 'Слухає два, TX/RX одним із усіма ланцюгами', 'Низька–помірна (популярний у ноутбуках Wave-1)', 'Сильне скорочення хвостів затримки; без суми смуг'],
          ['**MLMR-NSTR**', 'Немає незалежного TX/RX (синхронний старт/стоп)', 'Помірна', 'Краща різноманітність лінків при близьких смугах (5G-U + 6G-L)'],
          ['**MLMR-STR**', 'Так (незалежний асинхронний TX & RX)', 'Найвища (фільтри + фізичний зазор антен)', 'Справжня агрегація смуг + найкраща затримка; рідко у тонких клієнтах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнт Wi-Fi 7 асоціюється лише на 6 GHz і ніколи не піднімає вторинний лінк MLO на 5 GHz',
          causes: [
            'На SSID увімкнено WPA2 або опційний PMF замість обов’язкового WPA3/PMF.',
            'Драйвер клієнта вимикає MLO на 2.4/5 GHz або в `dot11be-profile` відсутній цільовий діапазон у `mlo-group`; також перевірте розбіжність MLD-адреси чи застарілий білд ОС/драйвера.'
          ],
          resolution: [
            'Перевірте `security wpa wpa3` і `security pmf mandatory`, огляньте `show dot11be profile detailed` і звірте матрицю підтримки Wi-Fi 7 MLO для ОС/чипсета клієнта.'
          ]
        },
        {
          symptom: 'Нововстановлена AP CW9178I показує знижену пропускну здатність і лінкується лише на 2.5G або 1G Ethernet',
          causes: [
            'Порт комутатора доступу видає лише `802.3at` (PoE+, 30 W) замість `802.3bt` (`UPOE / Class 6`), або старий кабель Cat5e не проходить автоузгодження 10G mGig.'
          ],
          resolution: [
            'Перевірте `show power inline` на комутаторі та `show ap name ... power` на WLC 9800; оновіть порт/інжектор (`CW-INJ-8` / `802.3bt`) і сертифікуйте кабель Cat6A для 10GBASE-T.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому багато реальних ноутбуків Wi-Fi 7 працюють як EMLSR замість повного STR MLMR?',
          a: 'B1-B2: Два радіо, що передають і приймають водночас у тонкому ноутбуці, глушать одне одного. Детальніше рівня Senior: справжній **STR** (`Simultaneous TX/RX`) потребує дорогих диплексерів/фільтрів та фізичної дистанції між антенами (найважче між верхнім 5 GHz і нижнім 6 GHz). **EMLSR** дозволяє дешево моніторити два лінки й перекидати всі просторові потоки на канал-переможець — отримуючи виграш у затримці без надмірної вартості й витрат батареї.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому виключення 2.4 GHz із `mlo-group` часто є розумним кроком на корпоративних Wi-Fi 7 WLAN?',
          a: 'B1-B2: 2.4 GHz повільний і зашумлений, тож прив’язка його до MLO зазвичай погіршує передбачуваність. Детальніше рівня Senior: змішування висококонкурентного 2.4 GHz (високий retry, ERP-захист, мізерна ємність 20 MHz) із чистими 5/6 GHz ризикує затягнути логіку вибору лінка MLO в перевантажений спектр, якщо тільки конкретні задачі IoT/покриття не потребують резерву 2.4 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому різниця між STR та NSTR у 802.11be MLO?',
          a: 'B1-B2: STR дозволяє обом лінкам надсилати/приймати незалежно; NSTR змушує їх передавати синхронно, щоб один не глушив інший. Детальніше рівня Senior: у режимі **NSTR** (`Non-Simultaneous TX/RX`) сильний витік `IDC` (in-device coexistence) між суміжними смугами означає, що передача на Link 1 піднімає шум на Link 2 вище порога декодування — змушуючи вирівнювати кадри.',
          difficulty: 'Senior'
        },
        {
          q: 'Які фізичні вимоги до кампусного комутатора легко пропустити при замовленні AP CW9176 / CW9178?',
          a: 'B1-B2: Потрібне живлення PoE++ і швидший кабель Cat6A, а не проста заміна коробок AP на старих портах. Детальніше рівня Senior: CW9178I вимагає `802.3bt` (`Class 6`, ~47–52 W) і подвійні `10G mGig` лінки по Cat6/Cat6A для повної чотирирадійної роботи; підключення до старих портів `802.3at` 30 W запускає обмежений режим радіо/портів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Чеклист дизайну Wi-Fi 7 MLO та аудит готовності PoE++/mGig',
        objectives: ['Технічні характеристики CW9176/CW9178', 'Симульований `dot11be-profile` Catalyst 9800'],
        steps: [
          'Порівняйте поведінку `EMLSR` проти `STR MLMR` під час VoIP/Teams роумінгу між двома AP.',
          'Складіть `dot11be-profile` Catalyst 9800 лише з 5 GHz + 6 GHz і прив’яжіть його до WPA3-Enterprise SSID.',
          'Побудуйте таблицю аудиту портів перед міграцією, позначивши `802.3at` PoE+, `1G` лінки й траси Cat5e, що потребують заміни.'
        ]
      }
    },
    {
      title: 'IEEE 802.11be (Wi-Fi 7) i Multi-Link Operation (MLO): MLSR/EMLSR/MLMR, STR vs NSTR oraz Cisco CW9176/CW9178',
      designBrief:
        'Wyjaśnij tryby EHT (802.11be) Multi-Link Operation (STR vs NSTR, MLSR/EMLSR vs MLMR), architekturę PoE++/mGig w Cisco CW9176/CW9178 oraz oddziel realne zyski opóźnień/niezawodności od niedojrzałych sterowników klientów.',
      overview:
        'Standard IEEE **802.11be (`Extremely High Throughput`, EHT / Wi-Fi 7)** wnosi `4096-QAM`, kanały do `320 MHz`, Preamble Puncturing, Multi-RU (`MRU`) i — najważniejsze dla firm — **Multi-Link Operation (`MLO`)**. MLO wiąże wiele radii (np. 5 GHz + 6 GHz) pod jedną **tożsamością MAC Multi-Link Device (`MLD`)**, przyspieszając przełączanie łączy, ucinając ogony opóźnień i umożliwiając selektywną agregację. Jednak granice izolacji RF **STR vs NSTR** oraz błędy wczesnych sterowników sprawiają, że realny zwrot zależy od sprzętu (jak Cisco **CW9176/CW9178**) i dojrzałości klientów.',
      keyConcepts: [
        {
          term: 'Tryby jednoradiowe i wieloradiowe (MLSR, EMLSR, MLMR)',
          detail: '**MLSR (`Multi-Link Single Radio`)**: jedno aktywne radio przełącza się sekwencyjnie między łączami. **EMLSR (`Enhanced MLSR`)**: nasłuchuje wielu łączy minimalnymi łańcuchami, po czym błyskawicznie przenosi wszystkie łańcuchy na łącze, które pierwsze wygrało rywalizację — idealne dla tańszych laptopów/telefonów dla niższego opóźnienia bez kosztu pełnego dual-TX. **MLMR (`Multi-Link Multi-Radio`)**: rzeczywisty jednoczesny TX/RX wieloma radiami.'
        },
        {
          term: 'STR (Simultaneous TX/RX) vs NSTR (Non-STR)',
          detail: '**STR** wymaga silnej fizycznej izolacji RF (zwykle dużego odstępu pasm, jak 5 GHz + 6 GHz czy 2.4 + 5/6 GHz), aby nadawanie jednego radia nie zagłuszało odbiornika obok (`self-interference / IDC`). Bliskie łącza (np. dwa kanały 5 GHz albo dolne 6 GHz blisko górnego 5 GHz) działają jako **NSTR**, wymuszając synchronizację początku/końca ramek.'
        },
        {
          term: 'Sprzęt i infrastruktura Cisco CW9176 / CW9178',
          detail: 'Cisco **CW9176I/D1** (trójzakresowy 4×4 Wi-Fi 7) oraz **CW9178I** (czteroradiowy z dedykowanym radiem skanującym, 4×4 radiami klienckimi, dwoma portami 10G mGig i BLE/UWB/GNSS) wymagają **802.3bt PoE++** (`Class 6`, ~47–52 W dla CW9178I) oraz okablowania **Cat6A mGig** dla pełnego trybu; na starszym 802.3at PoE+ radia ulegają ograniczeniu.'
        }
      ],
      architectureDetails: [
        'Zależność bezpieczeństwa MLD: Wi-Fi 7 **MLO wymaga WPA3 / SAE / OWE z PMF (`802.11w`)** na uczestniczących łączach, aby klucze sesji (`PTK/GTK`) i liczniki powtórzeń były zsynchronizowane na poziomie MLD MAC; starsze SSID wyłącznie WPA2 wyłączają MLO.',
        'Rzeczywistość opóźnień vs agregacji: wiele chipsetów laptopów Wi-Fi 7 pierwszej fali stawia na **EMLSR** (szybkie przełączanie / mniejszy jitter, jedno aktywne łącze TX na raz) zamiast pełnego **STR MLMR**, bo izolacja antenowa w cienkich metalowych obudowach jest droga i prądożerna.',
        'Warunek wstępny i ostrzeżenie o ryzyku: podłączenie CW9176/CW9178 do starych portów 1G PoE+ (802.3at) po cichu obniża parametry radiowe, wyłącza strumienie lub porty USB i dławi 10G mGig. Sprawdź budżet mocy (`802.3bt`), okablowanie (`Cat6A`) i wersję IOS-XE (`17.15.2+` / `17.18.x`) przed wymianą sprzętu.',
        'Deterministyczne wycofanie: na Catalyst 9800 udział w MLO jest rozdzielony przez `dot11be-profile` przypisany do każdego WLAN. Jeśli wadliwy sterownik zawiesza się przy MLO, usuń kłopotliwe pasmo z `mlo-group` lub cofnij WLAN do profilu bez MLO bez restartu AP.'
      ],
      cliTitles: [
        'Profil grupy 802.11be / MLO Catalyst 9800 (Simulated)',
        'Inspekcja łączy MLD klienta, trybu PoE++ i profilu 802.11be (Simulated)'
      ],
      expected:
        'Simulated evidence: `show dot11be profile detailed` potwierdza aktywne `mlo-group 5ghz` + `6ghz` (wykluczono 2.4 GHz), `show ap name ... power` weryfikuje pełną moc 802.3bt, a szczegóły klienta raportują wiązanie MLD (konkretny tryb STR vs EMLSR zależy od chipsetu/sterownika klienta).',
      comparisonTable: {
        title: 'Porównanie trybów operacyjnych Wi-Fi 7 MLO',
        headers: ['Tryb MLO', 'Jednoczesny TX/RX?', 'Koszt anten / izolacji', 'Wpływ na opóźnienia i przepływność'],
        rows: [
          ['**MLSR**', 'Nie (jedno radio przeskakuje)', 'Najniższy', 'Umiarkowana niezawodność; kara opóźnienia przełączenia'],
          ['**EMLSR**', 'Nasłuchuje obu, TX/RX jednym wszystkimi łańcuchami', 'Niski–umiarkowany (popularny w laptopach Wave-1)', 'Silna redukcja ogonów opóźnień; brak sumy pasm'],
          ['**MLMR-NSTR**', 'Brak niezależnego TX/RX (zsynchronizowany start/stop)', 'Umiarkowany', 'Lepsza różnorodność przy bliskich pasmach (5G-U + 6G-L)'],
          ['**MLMR-STR**', 'Tak (niezależny asynchroniczny TX & RX)', 'Najwyższy (filtry + fizyczny dystans anten)', 'Prawdziwa agregacja + najlepsze opóźnienia; rzadki w cienkich klientach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klient Wi-Fi 7 asocjuje się wyłącznie na 6 GHz i nigdy nie tworzy zapasowego łącza MLO na 5 GHz',
          causes: [
            'SSID korzysta z WPA2 lub opcjonalnego PMF zamiast obowiązkowego WPA3/PMF.',
            'Sterownik wyłącza MLO na 2.4/5 GHz albo `dot11be-profile` nie zawiera docelowego pasma w `mlo-group`; sprawdź też rozjazd adresu MLD i wersję OS/sterownika.'
          ],
          resolution: [
            'Zweryfikuj `security wpa wpa3` oraz `security pmf mandatory`, sprawdź `show dot11be profile detailed` i potwierdź wsparcie Wi-Fi 7 MLO w macierzy sterowników klienta.'
          ]
        },
        {
          symptom: 'Nowo zainstalowany AP CW9178I ma obniżoną przepływność i negocjuje uplink 2.5G lub 1G Ethernet',
          causes: [
            'Port przełącznika dostępowego zapewnia tylko `802.3at` (PoE+, 30 W) zamiast `802.3bt` (`UPOE / Class 6`), lub starsze okablowanie Cat5e nie przechodzi autonegocjacji 10G mGig.'
          ],
          resolution: [
            'Sprawdź `show power inline` na przełączniku oraz `show ap name ... power` na WLC 9800; uaktualnij port/injektor (`CW-INJ-8` / `802.3bt`) i certyfikuj Cat6A do 10GBASE-T.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wiele laptopów Wi-Fi 7 działa jako EMLSR zamiast pełnego STR MLMR?',
          a: 'B1-B2: Dwa radia nadające i odbierające równocześnie w cienkim laptopie wzajemnie się zagłuszają. Szczegół Senior: prawdziwy **STR** (`Simultaneous TX/RX`) wymaga drogich diplekserów/filtrów i separacji anten (najtrudniej między górnym 5 GHz a dolnym 6 GHz). **EMLSR** tanio monitoruje oba łącza i przerzuca wszystkie strumienie na zwycięski kanał — zyskując niższe opóźnienia bez wysokiego kosztu i zużycia baterii.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego wykluczenie 2.4 GHz z `mlo-group` jest często rozsądne w korporacyjnych sieciach Wi-Fi 7?',
          a: 'B1-B2: 2.4 GHz jest wolne i zaszumione, więc włączanie go do MLO zwykle pogarsza przewidywalność. Szczegół Senior: mieszanie obciążonego 2.4 GHz (retransmisje, ochrona ERP, małe 20 MHz) z czystymi 5/6 GHz grozi ściąganiem wyboru łącza MLO na zatłoczone widmo, chyba że zasięg IoT/krawędzi wymusza fallback 2.4 GHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym różni się STR od NSTR w 802.11be MLO?',
          a: 'B1-B2: STR pozwala obu łączom nadawać i odbierać niezależnie; NSTR zmusza je do zsynchronizowanej pracy, by się nie zagłuszały. Szczegół Senior: w trybie **NSTR** (`Non-Simultaneous TX/RX`) silny przesłuch `IDC` (in-device coexistence) między sąsiednimi pasmami oznacza, że nadawanie na Link 1 podnosi szum na Link 2 powyżej progu dekodowania — wymuszając wyrównanie ramek.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie wymagania fizyczne przełącznika łatwo przeoczyć przy zamawianiu AP CW9176 / CW9178?',
          a: 'B1-B2: Potrzebujesz zasilania PoE++ i szybszego okablowania Cat6A, a nie zwykłej podmiany AP na starych portach. Szczegół Senior: CW9178I wymaga `802.3bt` (`Class 6`, ~47–52 W) i podwójnych uplinków `10G mGig` po Cat6/Cat6A do pełnej pracy czteroradiowej; stare porty `802.3at` 30 W wymuszają tryb ograniczony.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Lista kontrolna projektu Wi-Fi 7 MLO oraz audyt gotowości PoE++/mGig',
        objectives: ['Karta katalogowa CW9176/CW9178', 'Symulowany `dot11be-profile` Catalyst 9800'],
        steps: [
          'Porównaj zachowanie `EMLSR` vs `STR MLMR` podczas połączenia VoIP/Teams w roamingu między dwoma AP.',
          'Przygotuj `dot11be-profile` Catalyst 9800 wiążący wyłącznie 5 GHz + 6 GHz i przypisz go do SSID WPA3-Enterprise.',
          'Zbuduj tabelę audytu portów przed migracją oznaczającą `802.3at` PoE+, uplinki `1G` oraz trasy Cat5e wymagające modernizacji.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. wifi-std-preamble-puncturing-320
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-preamble-puncturing-320',
    {
      title: 'Статичне проти динамічного Preamble Puncturing та реалії каналів 320 MHz (EU проти US)',
      designBrief:
        'Пояснити роботу статичного і динамічного Preamble Puncturing + Multi-RU (MRU) в IEEE 802.11be та арифметично довести, чому канали 320 MHz практично неможливо розгорнути у багатокомірковому корпоративному дизайні в діапазоні EU 5945–6425 MHz.',
      overview:
        'До Wi-Fi 7 вузькосмугова завада (радар 20 MHz або перевантажений чинний лінк) усередині каналу 80/160 MHz змушувала весь канал стискатися до 20 або 40 MHz (`channel-width fallback`). **Preamble Puncturing** (опційно представлене у 802.11ax і стандартизоване/обов’язкове для широких каналів Wi-Fi 7 через **Disabled Subchannel Bitmap** + **Multi-RU**) вирізає брудний підканал(и) 20 MHz, зберігаючи решту придатного спектра. Водночас гучна смуга **320 MHz** наштовхується на регуляторну стіну — особливо в **Європі**, де `5945–6425 MHz` дає лише **один** непересічний варіант 320 MHz.',
      keyConcepts: [
        {
          term: 'Статичне проти динамічного Preamble Puncturing',
          detail: '**Static Puncturing**: AP постійно маскує заваджений підканал 20 MHz (або 40 MHz усередині 160/320) через поле `Disabled Subchannel Bitmap` в **EHT Operation** у beacon-кадрах, щоб усі асоційовані EHT-клієнти його оминали. **Dynamic Puncturing**: AP оцінює зайнятість вторинних підканалів (`CCA`) на кожному TXOP і вирізає зайняті сегменти на льоту лише для поточного обміну через `MU-RTS`/EHT-сигналізацію.'
        },
        {
          term: 'Multi-RU (MRU) як доповнення до Puncturing',
          detail: 'У 802.11ax один клієнт міг отримати лише один суцільний RU, залишаючи спектр обабіч вирізаної діри невикористаним. **MRU** у 802.11be об’єднує кілька несуцільних RU для однієї станції (наприклад, `484+242` тонів у каналі 80 MHz із вирізаними 20 MHz), чисто повертаючи доступну смугу.'
        },
        {
          term: 'Арифметика 320 MHz: EU (`480 MHz`) проти US (`1200 MHz`)',
          detail: 'За формулою центральної частоти `5950 + 5 × ch`: EU `5945–6425 MHz` (`ch 1–93`) вміщує лише два **пересічні** блоки 320 MHz — **ch 31** (`5945–6265 MHz`, `320-1`) і **ch 63** (`6105–6425 MHz`, `320-2`), які перекриваються на 160 MHz посередині! Отже EU допускає максимум **1 непересічну соту 320 MHz** (проти США `5925–7125 MHz`, де вміщуються до **3 непересічних** каналів 320 MHz: `31, 95, 159`).'
        }
      ],
      architectureDetails: [
        'Ризик сумісності зі старими клієнтами: клієнти до Wi-Fi 7 (`802.11ax` без puncturing / `11ac`) у спільній BSS НЕ розуміють EHT-дірок `Disabled Subchannel Bitmap` / MRU — тому змішані WLAN мають обмежувати puncturing або зводити старі пристрої на суцільні первинні підканали.',
        'Чому 320 MHz шкодить багатоточковій ємності: навіть у США (3 непересічні канали 320 MHz) 3-канальне повторне використання у 3D багатоповерховій будівлі створює тяжкий горизонтальний і вертикальний CCI. Крім того, розширення смуги з 80 -> 160 -> 320 MHz піднімає тепловий шум приймача на **+6 dB**, скорочуючи дальність високих MCS.',
        'Передумова та попередження про ризик: ніколи не впроваджуйте ширину DCA 320 MHz на продуктивних корпоративних поверхах у ЄС, очікуючи вищої ємності — кожна сусідня AP опиниться ко-канальною на одній і тій самій смузі 320 MHz, обвалюючи ефір у суцільну конкуренцію.',
        'Детермінований відкат: за замовчуванням налаштовуйте корпоративні RF-профілі EU 6 GHz на `40 MHz` або `80 MHz` (6 непересічних каналів 80 MHz у ЄС!). Резервуйте 160/320 MHz виключно для ізольованих лабораторій, екранованих стендів або поодиноких кімнат надблизької дії.'
      ],
      cliTitles: [
        'Перевірка перекриття 6 GHz 320 MHz / 160 MHz / 80 MHz EU проти US на Python (Simulated)',
        'Обмеження ширини каналу 6 GHz Catalyst 9800 для корпоративної мережі EU (Simulated)'
      ],
      expected:
        'Simulated evidence: перевірка на Python підтверджує, що лише `ch 31 (5945–6265 MHz)` і `ch 63 (6105–6425 MHz)` вміщуються в EU `5945–6425 MHz` (перекриття 160 MHz -> 1 непересічний канал 320 MHz), тоді як `RF-EU-6G-ENT80` обмежує багатоточкові розгортання EU до 80 MHz (6 непересічних каналів).',
      comparisonTable: {
        title: 'Кількість непересічних каналів 6 GHz (EU проти US)',
        headers: ['Ширина каналу', 'EU (`5945–6425 MHz`, 480 MHz)', 'US (`5925–7125 MHz`, 1200 MHz)', 'Штраф теплового шуму проти 20 MHz'],
        rows: [
          ['**20 MHz**', '24 канали', '59 каналів', '0 dB (база)'],
          ['**40 MHz**', '12 каналів', '29 каналів', '+3 dB'],
          ['**80 MHz**', '6 каналів (оптимум EU)', '14 каналів', '+6 dB'],
          ['**160 MHz**', '3 канали (тісний 3D-реюз)', '7 каналів', '+9 dB'],
          ['**320 MHz**', '**1 непересічний** (ch 31 АБО 63)', '3 непересічні (ch 31, 95, 159)', '+12 dB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'PoC вендора видає 4+ Gbps на одній тестовій AP 320 MHz, але реальний поверх EU з 20 AP працює гірше за 80 MHz',
          causes: [
            'Лабораторний тест однієї AP не мав сусідів; EU 480 MHz вміщує лише один непересічний канал 320 MHz, створюючи 100% ко-канальну конкуренцію між усіма 20 AP.',
            'Підвищення рівня шуму на +6 dB відносно 80 MHz опустило крайніх клієнтів далеко нижче порогів 4096-QAM.'
          ],
          resolution: [
            'Перепроєктуйте багатоточкові поверхи EU 6 GHz на **80 MHz** (6 непересічних каналів) або **40 MHz** (12 каналів у надщільних залах), залишивши 320 MHz для ізольованих демо-стендів.'
          ]
        },
        {
          symptom: 'Статичне preamble puncturing залишає деградовану швидкість для клієнтів Wi-Fi 6E на каналі 80 MHz',
          causes: [
            'Клієнти до Wi-Fi 7 (802.11ax) не підтримують EHT MRU і відкочуються лише на вужчий не вирізаний первинний підканал.'
          ],
          resolution: [
            'Перевірте частку можливостей клієнтів (`show wireless client summary`); якщо переважають non-EHT пристрої, повністю перенесіть первинний/DCA канал подалі від заваджених 20 MHz замість puncturing.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому сьогодні НЕ можна побудувати багатокоміркову корпоративну мережу Wi-Fi 7 320 MHz у Європі?',
          a: 'B1-B2: Європа відкрила лише 480 MHz у діапазоні 6 GHz, де вміщується тільки один повний непересічний канал 320 MHz. Детальніше рівня Senior: у межах `5945–6425 MHz` канали `320-1` (ch 31, `5945–6265 MHz`) та `320-2` (ch 63, `6105–6425 MHz`) перекриваються на 160 MHz. Кожна сусідня AP на поверсі стає ко-канальною, знищуючи реюз і піднімаючи шум на +12 dB проти 20 MHz.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим Static Preamble Puncturing відрізняється від Dynamic Preamble Puncturing у 802.11be?',
          a: 'B1-B2: Static блокує відомий поганий фрагмент 20 MHz постійно; Dynamic пропускає зайнятий фрагмент лише для поточної пачки. Детальніше рівня Senior: **Static** використовує `Disabled Subchannel Bitmap` в EHT Operation beacon-кадрах для постійних вузькосмугових завад (радар/фіксовані лінки). **Dynamic** дозволяє AP оцінювати вторинні підканали на кожен TXOP і вирізати зайняті блоки 20/40 MHz на льоту.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому Multi-RU (MRU) критично важливий, коли увімкнено Preamble Puncturing?',
          a: 'B1-B2: Без MRU дірка посередині каналу відтинає корисні шматки обабіч для одного користувача. Детальніше рівня Senior: спадковий 802.11ax призначає одній станції максимум один суцільний RU. 802.11be **MRU** об’єднує розділені блоки (як `484+242` тонів), щоб один клієнт використовував обидва боки вирізаного підканалу 20 MHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається з клієнтом Wi-Fi 6E, який підключається до AP Wi-Fi 7 із вирізаним підканалом 20 MHz?',
          a: 'B1-B2: Він не вміє працювати з вирізаним широким MRU, як клієнт Wi-Fi 7, і відкочується на вужчу суцільну ширину. Детальніше рівня Senior: preamble puncturing у 802.11ax був опційним і рідко реалізовувався в чипсетах клієнтів Wi-Fi 6/6E; Wi-Fi 7 повноцінно стандартизував EHT-сигналізацію та комбінації MRU.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Математика каналів 6 GHz 320 MHz EU проти US та аудит рівня шуму',
        objectives: ['Скрипт Python 3.11+', 'Таблиця спектра EU/FCC 6 GHz'],
        steps: [
          'Запустіть офлайн Python-калькулятор меж, щоб довести перекриття `ch 31` і `ch 63` на 160 MHz у межах EU `5945–6425 MHz`.',
          'Перевірте, що `ch 31, 95, 159` утворюють три непересічні блоки 320 MHz у США `5925–7125 MHz`.',
          'Спроєктуйте план каналів 6 GHz для офісу в ЄС на 80 MHz PSC, максимізуючи горизонтальне та вертикальне рознесення.'
        ]
      }
    },
    {
      title: 'Statyczny vs dynamiczny Preamble Puncturing i rzeczywistość kanałów 320 MHz (EU vs US)',
      designBrief:
        'Wyjaśnij statyczne i dynamiczne Preamble Puncturing + Multi-RU (MRU) w IEEE 802.11be oraz udowodnij arytmetycznie, dlaczego kanały 320 MHz są praktycznie niewdrażalne w wielokomórkowych sieciach korporacyjnych w europejskim paśmie 5945–6425 MHz.',
      overview:
        'Przed Wi-Fi 7 wąskopasmowe zakłócenie (radar 20 MHz lub zajęte łącze) wewnątrz kanału 80/160 MHz zmuszało cały kanał do spadku na 20 lub 40 MHz (`channel-width fallback`). **Preamble Puncturing** (opcjonalne w 802.11ax, ustandaryzowane/obowiązkowe dla szerokich kanałów Wi-Fi 7 przez **Disabled Subchannel Bitmap** + **Multi-RU**) wycina brudny podkanał(y) 20 MHz, zachowując resztę sprawnego widma. Tymczasem flagowe **320 MHz** rozbija się o bariery regulacyjne — zwłaszcza w **Europie**, gdzie `5945–6425 MHz` daje tylko **jeden** nienakładający się kanał 320 MHz.',
      keyConcepts: [
        {
          term: 'Statyczny vs dynamiczny Preamble Puncturing',
          detail: '**Static Puncturing**: AP trwale maskuje zakłócony podkanał 20 MHz (lub 40 MHz wewnątrz 160/320) poprzez `Disabled Subchannel Bitmap` w **EHT Operation** w beaconach, aby wszyscy klienci EHT go omijali. **Dynamic Puncturing**: AP bada zajętość podkanałów wtórnych (`CCA`) per TXOP i wycina zajęte fragmenty w locie na czas jednej wymiany za pomocą sygnalizacji `MU-RTS`/EHT.'
        },
        {
          term: 'Multi-RU (MRU) jako dopełnienie Puncturingu',
          detail: 'W 802.11ax klient mógł otrzymać tylko jeden ciągły RU, marnując widmo po drugiej stronie wyciętej dziury. **MRU** w 802.11be łączy wiele nieciągłych RU dla jednej stacji (np. `484+242` tony w kanale 80 MHz z wyciętymi 20 MHz), czysto odzyskując dostępną przepływność.'
        },
        {
          term: 'Matematyka 320 MHz: EU (`480 MHz`) vs US (`1200 MHz`)',
          detail: 'Ze wzoru częstotliwości środkowej `5950 + 5 × ch`: EU `5945–6425 MHz` (`ch 1–93`) mieści tylko dwa **nakładające się** bloki 320 MHz — **ch 31** (`5945–6265 MHz`, `320-1`) i **ch 63** (`6105–6425 MHz`, `320-2`), dzielące 160 MHz pośrodku! Dlatego EU pozwala na maks. **1 nienakładającą się komórkę 320 MHz** (vs USA `5925–7125 MHz`, mieszczące do **3 nienakładających się** kanałów 320 MHz: `31, 95, 159`).'
        }
      ],
      architectureDetails: [
        'Ryzyko zgodności ze starszymi klientami: klienci sprzed Wi-Fi 7 (`802.11ax` bez puncturingu / `11ac`) we wspólnym BSS NIE rozumieją wycięć EHT `Disabled Subchannel Bitmap` / MRU — mieszane WLAN muszą ograniczać puncturing lub kierować starsze stacje na ciągłe podkanały podstawowe.',
        'Dlaczego 320 MHz szkodzi pojemności wielo-AP: nawet w USA (3 nienakładające się kanały 320 MHz) reużycie 3-kanałowe w budynku 3D generuje silne poziome i pionowe CCI. Poszerzenie pasma 80 -> 160 -> 320 MHz podnosi też szum termiczny o **+6 dB**, skracając zasięg wysokich MCS.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie włączaj DCA 320 MHz na produkcyjnych piętrach biurowych w UE z nadzieją na większą pojemność — wszystkie sąsiednie AP wylądują współkanałowo na dokładnie tym samym bloku 320 MHz.',
        'Deterministyczne wycofanie: domyślnie ustawiaj korporacyjne profile RF EU 6 GHz na `40 MHz` lub `80 MHz` (6 nienakładających się kanałów 80 MHz w UE!). Zarezerwuj 160/320 MHz wyłącznie dla izolowanych laboratoriów, komór RF i pojedynczych pomieszczeń krótkiego zasięgu.'
      ],
      cliTitles: [
        'Skrypt Python weryfikujący nakładanie 6 GHz 320 / 160 / 80 MHz EU vs US (Simulated)',
        'Wymuszenie szerokości kanału 6 GHz na Catalyst 9800 dla EU Enterprise (Simulated)'
      ],
      expected:
        'Simulated evidence: skrypt Python potwierdza, że wyłącznie `ch 31 (5945–6265 MHz)` i `ch 63 (6105–6425 MHz)` mieszczą się w EU `5945–6425 MHz` (nakładanie 160 MHz -> 1 nienakładający się kanał 320 MHz), a `RF-EU-6G-ENT80` ogranicza wdrożenia wielo-AP EU do 80 MHz (6 nienakładających się kanałów).',
      comparisonTable: {
        title: 'Liczba nienakładających się kanałów 6 GHz (EU vs US)',
        headers: ['Szerokość kanału', 'EU (`5945–6425 MHz`, 480 MHz)', 'US (`5925–7125 MHz`, 1200 MHz)', 'Kara szumu termicznego vs 20 MHz'],
        rows: [
          ['**20 MHz**', '24 kanały', '59 kanałów', '0 dB (baza)'],
          ['**40 MHz**', '12 kanałów', '29 kanałów', '+3 dB'],
          ['**80 MHz**', '6 kanałów (złoty środek EU)', '14 kanałów', '+6 dB'],
          ['**160 MHz**', '3 kanały (ciasny reużytek 3D)', '7 kanałów', '+9 dB'],
          ['**320 MHz**', '**1 nienakładający się** (ch 31 LUB 63)', '3 nienakładające się (ch 31, 95, 159)', '+12 dB']
        ]
      },
      troubleshooting: [
        {
          symptom: 'PoC producenta osiąga 4+ Gbps na jednym testowym AP 320 MHz, lecz realne piętro EU z 20 AP działa wolniej niż 80 MHz',
          causes: [
            'Test pojedynczego AP nie miał sąsiadów; EU 480 MHz mieści tylko jeden niezależny kanał 320 MHz, tworząc 100% rywalizacji współkanałowej na wszystkich 20 AP.',
            'Wzrost szumu o +6 dB względem 80 MHz zepchnął klientów na krawędzi poniżej progu 4096-QAM.'
          ],
          resolution: [
            'Przeprojektuj piętra EU 6 GHz na **80 MHz** (6 nienakładających się kanałów) lub **40 MHz** (12 kanałów przy bardzo dużej gęstości), zostawiając 320 MHz na izolowane pokazy.'
          ]
        },
        {
          symptom: 'Statyczny preamble puncturing obniża prędkość klientów Wi-Fi 6E współdzielących kanał 80 MHz',
          causes: [
            'Klienci sprzed Wi-Fi 7 (802.11ax) nie obsługują EHT MRU i spadają wyłącznie na węższy ciągły podkanał podstawowy.'
          ],
          resolution: [
            'Sprawdź udział generacji klientów (`show wireless client summary`); jeśli dominują urządzenia non-EHT, całkowicie przenieś kanał podstawowy/DCA poza zakłócane 20 MHz.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nie można dziś zbudować wielokomórkowej firmowej sieci Wi-Fi 7 320 MHz w Europie?',
          a: 'B1-B2: Europa otworzyła tylko 480 MHz w 6 GHz, co mieści zaledwie jeden pełny nienakładający się kanał 320 MHz. Szczegół Senior: w pasmie `5945–6425 MHz` bloki `320-1` (ch 31, `5945–6265 MHz`) oraz `320-2` (ch 63, `6105–6425 MHz`) nakładają się na 160 MHz. Wszystkie sąsiednie AP stają się współkanałowe, niszcząc reużycie i podnosząc szum o +12 dB względem 20 MHz.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym różni się Static Preamble Puncturing od Dynamic Preamble Puncturing w 802.11be?',
          a: 'B1-B2: Static blokuje znany zły fragment 20 MHz na stałe; Dynamic pomija zajęty fragment tylko dla bieżącej transmisji. Szczegół Senior: **Static** wykorzystuje `Disabled Subchannel Bitmap` w beaconach EHT Operation dla stałych źródeł zakłóceń. **Dynamic** ocenia podkanały wtórne per TXOP i wycina zajęte fragmenty 20/40 MHz w locie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego Multi-RU (MRU) jest niezbędne przy włączonym Preamble Puncturing?',
          a: 'B1-B2: Bez MRU wycięcie dziury w środku kanału odcina zdrowe fragmenty po obu stronach dla pojedynczego użytkownika. Szczegół Senior: starsze 802.11ax przydziela jednej stacji maksymalnie jeden ciągły RU. 802.11be **MRU** łączy rozdzielone bloki (jak `484+242` tony), dzięki czemu jeden klient używa obu stron wyciętego pasma 20 MHz.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się z klientem Wi-Fi 6E łączącym się z AP Wi-Fi 7 z wyciętym podkanałem 20 MHz?',
          a: 'B1-B2: Nie potrafi wykorzystać szerokiego układu MRU jak klient Wi-Fi 7, więc spada do węższej ciągłej szerokości. Szczegół Senior: preamble puncturing w 802.11ax było opcjonalne i rzadko wdrażane w krzemie klienckim; dopiero Wi-Fi 7 ustandaryzowało sygnalizację EHT i kombinacje MRU.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Matematyka kanałów 6 GHz 320 MHz EU vs US oraz audyt poziomu szumów',
        objectives: ['Skrypt Python 3.11+', 'Tabela widma EU/FCC 6 GHz'],
        steps: [
          'Uruchom offline kalkulator zakresów Pythona, aby udowodnić nakładanie `ch 31` i `ch 63` na 160 MHz w EU `5945–6425 MHz`.',
          'Zweryfikuj, że `ch 31, 95, 159` tworzą trzy nienakładające się kanały 320 MHz w US `5925–7125 MHz`.',
          'Zaprojektuj plan kanałów EU 6 GHz na 80 MHz PSC maksymalizujący separację poziomą i pionową.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. wifi-std-bss-coloring-obss-pd
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-bss-coloring-obss-pd',
    {
      title: 'BSS Coloring та Spatial Reuse (OBSS-PD / SRG): пороги, правила потужності передачі та приховані колізії',
      designBrief:
        'Дослідити, як IEEE 802.11ax BSS Coloring позначає внутрішні та зовнішні кадри у PHY-заголовку, як Spatial Reuse (`non-SRG OBSS-PD` і `SRG`) пропорційно змінює пороги CCA та потужність передачі, і чому агресивний тюнінг викликає колізії прихованого вузла.',
      overview:
        'Традиційний 802.11 CSMA/CA однаково ставиться до кожної декодованої ко-канальної преамбули вище `-82 dBm` (`Signal Detect`) — змушуючи AP поступатися ефіром навіть слабкому сусідньому BSS у кінці коридору. **BSS Coloring** (`6-бітний Color`, значення `1–63` у заголовку `HE-SIG-A`) дозволяє радіо відрізняти **свою BSS** від **Overlapping BSS (`OBSS`)**. У поєднанні з **OBSS-PD (`Packet Detect`) Spatial Reuse** станції можуть ігнорувати слабкі чужі преамбули до налаштованого порога (`-82 dBm`..`-62 dBm`) **лише за умови** пропорційного зниження власної потужності передачі для захисту сусідньої соти.',
      keyConcepts: [
        {
          term: '6-бітний BSS Color (1–63) та обробка колізій кольорів',
          detail: 'Кожна AP 802.11ax/be рекламує `Color` (`1–63`, `0` зарезервовано/вимкнено) в `HE Operation` і проставляє його в кожен `HE` PHY-заголовок. На Catalyst 9800 **RRM** координує призначення кольорів, щоб сусідні ко-канальні AP не мали однакового кольору; при виникненні колізій AP повідомляють про події `BSS Color Collision` і чисто змінюють колір.'
        },
        {
          term: 'Поріг Non-SRG OBSS-PD проти правила потужності TX',
          detail: 'Стандартний поріг виявлення преамбули IEEE CCA становить `-82 dBm`. Підняття **non-SRG OBSS-PD** на `+X dB` (наприклад, із `-82` до `-72 dBm`, `+10 dB`) дозволяє паралельну передачу поверх слабких чужих кадрів — **але зобов’язує** знизити TX-потужність на ті самі `-X dB` відносно еталонної стелі `+21 dBm` (`max TX <= 21 - (OBSS_PD - (-82))`, тобто `+11 dBm` при `-72 dBm` OBSS-PD), щоб не заглушити сусіда!'
        },
        {
          term: 'SRG (Spatial Reuse Group) проти Non-SRG',
          detail: '**Non-SRG** трактує всі чужі кольори однаково (`-82`..`-62 dBm` макс.). **SRG** дозволяє підприємству визначати групи дружніх AP зі спільною бітовою маскою BSS/груп і скоординованими мінімальними/максимальними правилами OBSS-PD (застосовується рідше за базовий non-SRG у змішаних середовищах).'
        }
      ],
      architectureDetails: [
        'Обмеження сумісності: **BSS Coloring працює ЛИШЕ для кадрів HE (`802.11ax`) та EHT (`802.11be`)**! Legacy-кадри `802.11a/b/g/n/ac` не містять поля PHY-кольору, тому радіо ЗОБОВ’ЯЗАНІ консервативно поступатися на `-82 dBm` щоразу, коли канал заповнений legacy-трафіком.',
        'Плутанина RX-SOP проти OBSS-PD: НЕ плутайте `RX-SOP` (який сліпо відкидає слабкі вхідні кадри *включно з вашими віддаленими клієнтами*!) із `OBSS-PD` (який вибірково ігнорує *чужоколірні* слабкі HE-кадри, продовжуючи чути власних клієнтів до `-82 dBm`).',
        'Передумова та попередження про ризик: надто агресивне значення `non-srg-max` (наприклад, `-62 dBm`) у щільних офісах або металевих складах різко збільшує кількість **колізій прихованого вузла** — особливо шкодячи uplink-передачам крайніх клієнтів, які не бачать SNR віддаленого приймача.',
        'Детермінований відкат: зафіксуйте базове значення `non-srg-max` (`-82 dBm` / вимкнено) до тестування помірних порогів на кшталт `-76`..`-72 dBm` на одному канарійковому RF-профілі; стежте за часткою retry, падінням MCS і голосовим MOS перед масштабуванням.'
      ],
      cliTitles: [
        'Канарійковий тюнінг OBSS-PD Spatial Reuse Catalyst 9800 5 GHz (Simulated)',
        'Перевірка призначених BSS Color та стану Spatial Reuse (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 5ghz rf-profile` підтверджує активний `obss-pd non-srg-max -78` (пропорційне коригування +4 dB у парі зі строгим зниженням стелі TX-потужності), а RRM призначає непересічні BSS Color `1–63` сусіднім ко-канальним AP.',
      comparisonTable: {
        title: 'OBSS-PD Spatial Reuse проти RX-SOP і Legacy CCA',
        headers: ['Функція', 'До чого застосовується', 'Чи зачіпає власних дальніх клієнтів?', 'Ризик прихованого вузла'],
        rows: [
          ['**Legacy CCA (`-82 dBm`)**', 'Усі кадри 802.11a–be', 'Ні (чує до межі чутливості)', 'Найнижчий (найконсервативніший)'],
          ['**OBSS-PD (`-82..-62 dBm`)**', 'Лише чужоколірні кадри HE/EHT', 'Ні (зберігає внутрішній прийом BSS)', 'Помірний–Високий при агресії (`>-70 dBm`)'],
          ['**RX-SOP (Тюнінг вендора)**', 'Відкидає слабкі кадри без розбору', '**ТАК** (обрізає і власних слабких клієнтів!)', 'Високий — розриває крайових клієнтів і роумінг']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Частка retry клієнтів різко стрибає з ~10% до 35%+ після встановлення `obss-pd non-srg-max -64` у відкритому офісі',
          causes: [
            'Агресивний поріг `-64 dBm` дозволяє станціям передавати одночасно під час прийому слабких сусідів, створюючи класичні колізії прихованого вузла.',
            'Правило зниження TX-потужності обрізало запас SNR uplink/downlink нижче стабільних MCS.'
          ],
          resolution: [
            'Негайно поверніть `non-srg-max` до консервативних `-78`..`-82 dBm` (або вимкніть OBSS-PD) і підтвердьте падіння retry.',
            'Усуньте першопричину CCI правильними вужчими каналами (`20 MHz`) і нижчою EIRP AP, замість викручування крайніх значень OBSS-PD.'
          ]
        },
        {
          symptom: 'Нульовий ефект від Spatial Reuse у змішаному університетському залі на AP 802.11ax',
          causes: [
            'Значна частка ноутбуків/планшетів є клієнтами 802.11ac/n, чиї кадри не мають заголовка BSS Color.',
            'RRM або статична помилка залишили сусіднім ко-канальним AP однакові BSS Color (`Color Collision`).'
          ],
          resolution: [
            'Перевірте склад поколінь клієнтів і огляньте `show ap dot11 5ghz network` на предмет дубльованих BSS Color.',
            'Запустіть повторну оцінку кольорів RRM там, де колізії зберігаються.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як OBSS-PD Spatial Reuse заважає станції знищити дзвінок сусідньої AP, коли вона ігнорує її преамбулу?',
          a: 'B1-B2: Їй дозволено говорити поверх слабкого сусіда лише якщо вона пропорційно знизить власну гучність. Детальніше рівня Senior: IEEE 802.11ax пов’язує кожне підвищення порога `OBSS-PD` на `+1 dB` (вище `-82 dBm`) зі строгим **зниженням максимальної потужності передачі на `-1 dB`** (від еталонної стелі, наприклад `21 dBm` при `-82 dBm` -> `11 dBm` при `-72 dBm`), обмежуючи зовнішні завади.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому фундаментальна різниця між BSS Coloring (`OBSS-PD`) і Cisco RX-SOP?',
          a: 'B1-B2: RX-SOP ігнорує *будь-який* тихий пристрій — навіть власного далекого клієнта, — а OBSS-PD ігнорує лише *сусідські* соти Wi-Fi 6/7. Детальніше рівня Senior: **RX-SOP** сліпо піднімає шумодав приймача (всі покоління, внутрішній і зовнішній трафік), ризикуючи відключити крайніх клієнтів. **OBSS-PD** спершу читає 6-бітний `HE-SIG-A` BSS Color і застосовує м’якший поріг лише до *inter-BSS* HE/EHT кадрів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому BSS Coloring втрачає ефективність у змішаному середовищі Wi-Fi 5 (802.11ac) та Wi-Fi 6?',
          a: 'B1-B2: Старі кадри Wi-Fi 5 не мають тегу кольору, тому радіо не знають, чий це AP. Детальніше рівня Senior: спадкові преамбули `802.11a/b/g/n/ac` не містять поля `BSS Color`; при зустрічі з не-HE кадрами станції повертаються до стандартного порога `-82 dBm`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженер має виправити ко-канальний дизайн (наприклад, 20 MHz / Tx power) до того, як крутити `obss-pd non-srg-max` до `-62 dBm`?',
          a: 'B1-B2: Агресивне ігнорування сусідів викликає приховані колізії та змушує сильно різати потужність. Детальніше рівня Senior: Spatial Reuse — вторинна оптимізація для вже якісно спроєктованих сот; агресивні `-62 dBm` сильно знижують TX (ламаючи асиметричні лінки) і запускають одночасні передачі, які мовчки стикаються на приймаючій AP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Бюджет порога OBSS-PD проти макс. потужності TX та огляд прихованого вузла',
        objectives: ['Таблиця правила зв’язку потужності IEEE 802.11ax', 'Канарійковий RF-профіль Catalyst 9800'],
        steps: [
          'Обчисліть максимально дозволену TX-потужність (`21 dBm - Δ`) для значень OBSS-PD `-82, -78, -74, -70, -62 dBm`.',
          'Складіть критерій канарійкового відкату, порівнявши базовий відсоток retry проти результату після зміни у щільній аудиторії.',
          'Поясніть, чому під час ескалації TAC не можна плутати `RX-SOP` із `OBSS-PD`.'
        ]
      }
    },
    {
      title: 'BSS Coloring i Spatial Reuse (OBSS-PD / SRG): progi, reguły mocy nadawania i ukryte kolizje',
      designBrief:
        'Przeanalizuj, jak IEEE 802.11ax BSS Coloring oznacza ramki własne vs obce w nagłówku PHY, jak Spatial Reuse (`non-SRG OBSS-PD` i `SRG`) proporcjonalnie reguluje progi CCA i moc nadawania oraz dlaczego agresywne strojenie wywołuje kolizje ukrytego węzła.',
      overview:
        'Tradycyjne 802.11 CSMA/CA traktuje każdą dekodowalną preambułę współkanałową powyżej `-82 dBm` (`Signal Detect`) identycznie — zmuszając AP do ustępowania nawet słabemu sąsiedniemu BSS na końcu korytarza. **BSS Coloring** (`6-bitowy Color`, wartości `1–63` w nagłówku `HE-SIG-A`) pozwala odróżnić **własny BSS** od **Overlapping BSS (`OBSS`)**. Razem z **OBSS-PD (`Packet Detect`) Spatial Reuse** stacje mogą ignorować słabe obce preambuły aż do progu (`-82 dBm`..`-62 dBm`) **wyłącznie wtedy**, gdy proporcjonalnie obniżą własną moc nadawania.',
      keyConcepts: [
        {
          term: '6-bitowy BSS Color (1–63) i obsługa kolizji kolorów',
          detail: 'Każdy AP 802.11ax/be ogłasza `Color` (`1–63`, `0` zarezerwowane/wyłączone) w `HE Operation` i wstawia go do każdego nagłówka PHY `HE`. Na Catalyst 9800 **RRM** koordynuje kolory, aby sąsiednie współkanałowe AP nie dzieliły jednego koloru; przy kolizji AP zgłaszają `BSS Color Collision` i płynnie zmieniają kolor.'
        },
        {
          term: 'Próg Non-SRG OBSS-PD vs zasada mocy TX',
          detail: 'Domyślny próg detekcji preambuły IEEE CCA wynosi `-82 dBm`. Podniesienie **non-SRG OBSS-PD** o `+X dB` (np. z `-82` do `-72 dBm`, `+10 dB`) umożliwia równoległą transmisję nad słabymi obcymi ramkami — **ale wymusza** obniżenie mocy TX o identyczne `-X dB` względem sufitu referencyjnego `+21 dBm` (`max TX <= 21 - (OBSS_PD - (-82))`, tj. `+11 dBm` przy `-72 dBm` OBSS-PD).'
        },
        {
          term: 'SRG (Spatial Reuse Group) vs Non-SRG',
          detail: '**Non-SRG** traktuje wszystkie obce kolory równo (`-82`..`-62 dBm` maks.). **SRG** pozwala firmie definiować zaufane grupy przyjaznych AP dzielące wspólną mapę bitową BSS/grup ze skoordynowanymi progami OBSS-PD (rzadziej stosowane niż podstawowe non-SRG).'
        }
      ],
      architectureDetails: [
        'Ograniczenie zgodności: **BSS Coloring dotyczy WYŁĄCZNIE ramek HE (`802.11ax`) i EHT (`802.11be`)**! Ramki legacy `802.11a/b/g/n/ac` nie mają pola koloru PHY, więc radia MUSZĄ nadal konserwatywnie odraczać transmisję przy `-82 dBm` wobec ruchu legacy.',
        'Mylenie RX-SOP z OBSS-PD: NIE myl `RX-SOP` (który ślepo odrzuca słabe ramki *włącznie z Twoimi dalekimi klientami*!) z `OBSS-PD` (który wybiórczo ignoruje *obce* słabe ramki HE, dalej słysząc własnych klientów przy `-82 dBm`).',
        'Warunek wstępny i ostrzeżenie o ryzyku: ustawienie zbyt agresywnego `non-srg-max` (np. `-62 dBm`) w gęstych biurach lub metalowych magazynach mocno zwiększa **kolizje ukrytego węzła** — najbardziej szkodząc transmisjom uplink klientów z krawędzi komórki.',
        'Deterministyczne wycofanie: zapisz domyślne `non-srg-max` (`-82 dBm` / wyłączone) przed testem umiarkowanych wartości jak `-76`..`-72 dBm` na jednym profilu kanarkowym; obserwuj wskaźnik retry, spadek MCS i głosowy MOS przed rozszerzeniem.'
      ],
      cliTitles: [
        'Kanarkowe strojenie OBSS-PD Spatial Reuse na Catalyst 9800 5 GHz (Simulated)',
        'Weryfikacja przypisanych BSS Color i stanu Spatial Reuse (Simulated)'
      ],
      expected:
        'Simulated evidence: `show ap dot11 5ghz rf-profile` potwierdza aktywne `obss-pd non-srg-max -78` (proporcjonalna korekta +4 dB powiązana ze ścisłym obniżeniem sufitu TX), a RRM przydziela bezkolizyjne BSS Color `1–63` sąsiednim AP.',
      comparisonTable: {
        title: 'OBSS-PD Spatial Reuse vs RX-SOP vs Legacy CCA',
        headers: ['Funkcja', 'Dotyczy', 'Wpływa na własnych dalekich klientów?', 'Ryzyko ukrytego węzła'],
        rows: [
          ['**Legacy CCA (`-82 dBm`)**', 'Wszystkie ramki 802.11a–be', 'Nie (słyszy do granicy czułości)', 'Najniższe (najbardziej konserwatywne)'],
          ['**OBSS-PD (`-82..-62 dBm`)**', 'Tylko obce ramki HE/EHT', 'Nie (zachowuje odbiór własnego BSS)', 'Umiarkowane–Wysokie przy agresji (`>-70 dBm`)'],
          ['**RX-SOP (Strojenie producenta)**', 'Odrzuca słabe ramki bez wyjątku', '**TAK** (odrzuca też własnych słabych klientów!)', 'Wysokie — zrywa krawędź i roaming']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Współczynnik retry klientów skacze z ~10% do 35%+ po ustawieniu `obss-pd non-srg-max -64` w biurze open-plan',
          causes: [
            'Agresywny próg `-64 dBm` pozwala stacjom nadawać jednocześnie podczas słabego odbioru u sąsiada, tworząc klasyczne kolizje ukrytego węzła.',
            'Zasada redukcji mocy TX obcięła margines SNR uplink/downlink poniżej stabilnego MCS.'
          ],
          resolution: [
            'Natychmiast cofnij `non-srg-max` do konserwatywnych `-78`..`-82 dBm` (lub wyłącz OBSS-PD) i potwierdź spadek retry.',
            'Usuń bazowe CCI węższymi kanałami (`20 MHz`) i niższym EIRP AP zamiast forsować skrajne wartości OBSS-PD.'
          ]
        },
        {
          symptom: 'Brak poprawy z tytułu Spatial Reuse w mieszanej auli uczelni z AP 802.11ax',
          causes: [
            'Znaczna część laptopów/tabletów to klienci 802.11ac/n bez nagłówka BSS Color.',
            'Błąd RRM lub ręczna konfiguracja zostawiły sąsiednim współkanałowym AP ten sam BSS Color (`Color Collision`).'
          ],
          resolution: [
            'Sprawdź strukturę generacji klientów i `show ap dot11 5ghz network` pod kątem powtarzających się BSS Color.',
            'Wymuś ponowną ewaluację kolorów RRM tam, gdzie występują kolizje.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak OBSS-PD Spatial Reuse chroni połączenie sąsiedniego AP przed zakłóceniem, gdy ignoruje jego preambułę?',
          a: 'B1-B2: Stacja może nadawać na tle słabego sąsiada tylko wtedy, gdy proporcjonalnie obniży własną głośność. Szczegół Senior: IEEE 802.11ax wiąże każdy wzrost progu `OBSS-PD` o `+1 dB` (powyżej `-82 dBm`) ze ścisłą **redukcją maksymalnej mocy TX o `-1 dB`** (np. `21 dBm` przy `-82 dBm` -> `11 dBm` przy `-72 dBm`), ograniczając zakłócenia na zewnątrz.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest fundamentalna różnica między BSS Coloring (`OBSS-PD`) a Cisco RX-SOP?',
          a: 'B1-B2: RX-SOP ignoruje *każde* ciche urządzenie — nawet własnego dalekiego klienta — podczas gdy OBSS-PD ignoruje tylko *sąsiednie* komórki Wi-Fi 6/7. Szczegół Senior: **RX-SOP** podnosi próg wyciszenia bez rozróżnienia generacji i BSS, grożąc rozłączaniem klientów na krawędzi. **OBSS-PD** czyta 6-bitowy BSS Color w `HE-SIG-A` i luzuje próg wyłącznie dla ramek *inter-BSS* HE/EHT.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego BSS Coloring traci skuteczność w mieszanym środowisku Wi-Fi 5 (802.11ac) i Wi-Fi 6?',
          a: 'B1-B2: Starsze ramki Wi-Fi 5 nie mają znacznika koloru, więc radio nie wie, do którego AP należą. Szczegół Senior: preambuły legacy `802.11a/b/g/n/ac` nie zawierają pola `BSS Color`, więc napotykając je stacje wracają do standardowego progu `-82 dBm`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego należy najpierw poprawić plan współkanałowy (np. 20 MHz / moc TX) przed ustawieniem `obss-pd non-srg-max` na `-62 dBm`?',
          a: 'B1-B2: Agresywne ignorowanie sąsiadów wywołuje ukryte kolizje i ogromne cięcia mocy. Szczegół Senior: Spatial Reuse to optymalizacja wtórna dla dobrze zaprojektowanych komórek; `-62 dBm` mocno tnie TX (psując asymetryczne łącza) i wywołuje ciche kolizje na odbierających AP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budżet progu OBSS-PD vs maks. moc TX i przegląd ukrytego węzła',
        objectives: ['Tabela zasady mocy IEEE 802.11ax', 'Kanarkowy profil RF Catalyst 9800'],
        steps: [
          'Oblicz maksymalną dozwoloną moc TX (`21 dBm - Δ`) dla wartości OBSS-PD `-82, -78, -74, -70, -62 dBm`.',
          'Zdefiniuj kryterium wycofania kanarka porównując bazowe retry % z wynikiem po zmianie w gęstym audytorium.',
          'Wyjaśnij, dlaczego nie wolno mylić `RX-SOP` z `OBSS-PD` podczas eskalacji do TAC.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. wifi-std-twt-powersave-iot
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-twt-powersave-iot',
    {
      title: 'Target Wake Time (TWT), U-APSD і Legacy PS-Poll: батарейні сканери проти затримок підприємства',
      designBrief:
        'Порівняти класичний 802.11 Power Save (TIM/DTIM PS-Poll), WMM Power Save (U-APSD) та індивідуальний/широкомовний Target Wake Time (TWT) у 802.11ax, балансуючи автономність IoT/сканерів проти затримок VoIP і втрати буферизованих пакетів.',
      overview:
        'Акумуляторні сканери штрих-кодів, трубки VoWiFi та сенсори витримують робочі зміни, присипляючи свої радіо між кадрами. Спадковий **PS-Poll (`TIM/DTIM`)** сліпо будить клієнтів на інтервалах beacon і забирає по одному кадру на запит; **U-APSD (`WMM-PS`)** скидає пачки буферизованого голосу/відео через тригерні пакети; **Target Wake Time (`TWT`)** у 802.11ax/be дозволяє AP і клієнту узгодити явні розклади пробудження (`від секунд до годин`) без конкуренції опитування beacon. Проте розсинхронізовані таймери DTIM/TWT додають джиттер інтерактивним додаткам або мовчки скидають черги, коли клієнти роумлять або сплять надто довго.',
      keyConcepts: [
        {
          term: 'Legacy PS-Poll (TIM / DTIM) та витрати буферизації',
          detail: 'У стандартному режимі енергозбереження AP буферизує unicast-трафік і ставить біт у Beacon **TIM (`Traffic Indication Map`)**. Клієнти прокидаються кожен `listen interval`, надсилають `PS-Poll` і отримують по одному кадру (`More Data` біт). Broadcast/multicast кадри скидаються строго на **DTIM**-beacon — `DTIM=1` будить клієнтів постійно (шкодить батареї), тоді як `DTIM=2` або `3` економить заряд, але трохи затримує ARP/mDNS.'
        },
        {
          term: 'U-APSD (Unscheduled Automatic Power Save Delivery)',
          detail: 'Частина WMM-PS (`802.11e`), **U-APSD** дозволяє трубці VoWiFi надіслати один uplink-пакет (наприклад, голосовий RTP), який одночасно діє як **Trigger Frame**, спонукаючи AP негайно скинути буферизовані downlink-кадри в цій категорії доступу — різко знижуючи затримку енергозбереження для двостороннього голосу.'
        },
        {
          term: 'Individual TWT проти Broadcast TWT (802.11ax / be)',
          detail: '**Individual TWT** узгоджує приватні графіки пробудження AP–STA (`Trigger-Enabled` або `Non-Trigger`), відв’язуючи розклад від beacon для IoT-сенсорів і смартфонів. **Broadcast TWT** групує кількох клієнтів у спільні вікна пробудження всередині beacon/probe — ідеально для передбачуваної низькоенергетичної телеметрії. Пам’ятайте: **TWT економить батарею і зменшує конкуренцію, а НЕ пікову швидкість.**'
        }
      ],
      architectureDetails: [
        'Ризик старіння буфера/пам’яті AP: якщо IoT-сенсор домовляється про довгий сон TWT, поки додаток продовжує слати TCP keepalive або multicast ARP, черги кадрів на AP для STA можуть переповнитися чи протухнути — викликаючи тиху втрату пакетів і повтори TCP.',
        'Особливості реальних сканерів / VoWiFi: старі складські сканери часто мають баговані прошивки **U-APSD** (наприклад, не ставлять тригерний біт у `AC_VO` або зависають на переходах `DTIM`), спричиняючи одностороннє аудіо чи пропущені сповіщення WMS, поки режим не переведуть у `CAM` (`Constantly Awake Mode`) або перевірений `PS-Poll`.',
        'Передумова та попередження про ризик: глобальне увімкнення `dot11ax twt-broadcast-support` або підняття `DTIM` вище `3` на WLAN із чутливим VoWiFi/медичними викликами або mDNS AirPlay може викликати обрізання дзвінків, пропущені пейджингові широкомовні сповіщення чи запізніле пробудження.',
        'Детермінований відкат: тримайте зміни `dot11ax target-waketime` та `DTIM` лише на виділених IoT/голосових профілях WLAN; повернення `dtim 1` (або `no dot11ax twt-broadcast-support`) одразу відновлює стандартний час пробудження для нових асоціацій клієнтів.'
      ],
      cliTitles: [
        'Налаштування TWT і DTIM Catalyst 9800 для IoT / корпоративної WLAN (Simulated)',
        'Перевірка узгоджень TWT і станів енергозбереження клієнтів (Simulated)'
      ],
      expected:
        'Simulated evidence: `show run wlan WLAN-IOT-TWT` показує увімкнені `dot11ax target-waketime` та `twt-broadcast-support`, а деталі клієнта звітують про активний стан power-save / TWT-угоди (реальний виграш батареї сильно залежить від споживання сну радіо пристрою, фонових програм і кількості retry на AP).',
      comparisonTable: {
        title: 'Порівняння механізмів енергозбереження Wi-Fi',
        headers: ['Механізм', 'Планування пробуджень', 'Найкращий клас пристроїв', 'Пастка затримки / збоїв'],
        rows: [
          ['**Legacy PS-Poll (`TIM/DTIM`)**', 'За beacon (`DTIM=1..5`)', 'Старі сканери / базові сенсори', '1 кадр на запит; повільні downlink-пачки'],
          ['**U-APSD (`WMM-PS`)**', 'Uplink-кадр клієнта запускає скидання', 'VoWiFi трубки, push-to-talk', 'Баговані прошивки дають тихі втрати DL'],
          ['**Individual TWT (`11ax/be`)**', 'Індивідуальний графік AP–STA', 'Сучасні смартфони, розумні сенсори', 'Довгий сон призводить до старіння черг ARP/TCP'],
          ['**Broadcast TWT (`11ax/be`)**', 'Спільні когортні вікна від AP', 'Щільний парк складського IoT', 'Вимагає узгодження прошивок AP і клієнта']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ручні складські сканери періодично пропускають push-сповіщення WMS на 5–15 секунд попри сильний RF-сигнал',
          causes: [
            'Агресивний таймер сну `U-APSD` або TWT у поєднанні з високим `DTIM` (`>=5`) затримує доставку multicast/ARP або пробудження від сервера.',
            'Сканер скидає чергу `PS-Poll` при роумінгу між AP до того, як буферизовані пакети встигли відправитися.'
          ],
          resolution: [
            'Спробуйте знизити `DTIM` до `1–2` або тимчасово вимкніть `U-APSD`/TWT на профілі сканера, щоб ізолювати баги прошивки.',
            'Перегляньте захоплення пакетів AP на наявність прапорців `More Data=1` без відповідних `PS-Poll` / тригерних кадрів клієнта.'
          ]
        },
        {
          symptom: 'Заявлений час роботи батареї IoT-пристроїв Wi-Fi 6 не покращується після увімкнення TWT на WLC 9800',
          causes: [
            'Додаток опитує хмарну телеметрію кожні 2 секунди, зводячи нанівець економію сну; або чипсет лише рекламує підтримку TWT без активних запитів угод.',
            'На AP не увімкнено `twt-broadcast` на рівні радіо разом із налаштуванням WLAN.'
          ],
          resolution: [
            'Перевірте `show wireless client detail` на фактичні активні сесії TWT (`TWT Flow ID`) і перегляньте радіорівневі налаштування `show ap dot11 5ghz network`.',
            'Узгодьте частоту keepalive додатка разом із RF-таймерами сну.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Target Wake Time (TWT) зменшує одночасно і витрату батареї, і канальну конкуренцію порівняно з legacy PS-Poll?',
          a: 'B1-B2: Замість того щоб усі сплячі пристрої прокидалися на одному й тому самому beacon-таймері, вони домовляються з AP про приватні «візити» пробудження. Детальніше рівня Senior: legacy PS-Poll синхронізує пробудження з `DTIM`/beacon, викликаючи сплески конкуренції (`thundering herd`). **TWT** планує непересічні індивідуальні чи когортні інтервали — довше тримаючи RF-ланцюги клієнтів вимкненими та детерміновано розподіляючи попит на ефір.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому зміна DTIM із 1 на 3 впливає на батарею проти затримки multicast?',
          a: 'B1-B2: Вищий DTIM дозволяє пристроям довше спати між перевірками широкомовного трафіку ціною легкої затримки broadcast. Детальніше рівня Senior: AP буферизує broadcast/multicast (ARP, mDNS, пейджинг) до `DTIM`-beacon. При beacon `102.4 ms`, `DTIM=1` будить клієнтів кожні `~102 ms`; `DTIM=3` — кожні `~307 ms`, зменшуючи цикли пробудження ціною до ~300 ms затримки для multicast.',
          difficulty: 'Senior'
        },
        {
          q: 'Як U-APSD покращує енергоефективність саме для трубок VoWiFi?',
          a: 'B1-B2: Щойно телефон відправляє голосовий пакет вгору, AP одразу відповідає всіма голосовими пакетами, що чекають униз — і телефон миттєво засинає назад. Детальніше рівня Senior: двосторонній RTP генерує періодичні uplink-кадри (наприклад, кожні 20 ms). За **U-APSD (`WMM-PS`)** uplink-кадр у тригерній категорії AC миттєво будить чергу AP без окремих службових кадрів `PS-Poll`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що трапиться, якщо IoT-пристрій використовує 60-секундний сон TWT за корпоративним комутатором із коротким ARP-кешем або таймаутом TCP на фаєрволі?',
          a: 'B1-B2: Пакети можуть губитися або з’єднання скидатися, поки сенсор спить. Детальніше рівня Senior: downlink-буфери AP мають обмежену місткість і час життя; якщо unicast-пінги, ARP-запити або keepalive надходять під час довгого сну, вони протухають до пробудження клієнта — спричиняючи повтори, збиті сесії чи хибні алерти «пристрій офлайн» у моніторингу.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит затримок енергозбереження та бюджету DTIM для складських сканерів',
        objectives: ['Симульований конфіг WLAN/DTIM Catalyst 9800', 'Матриця power-save із даташитів сканерів'],
        steps: [
          'Обчисліть найгіршу затримку буферизації multicast для `DTIM=1, 2, 3, 5`, припускаючи інтервал beacon `102.4 ms` (100 TU).',
          'Порівняйте поведінку `PS-Poll`, `U-APSD` і `TWT` для голосової трубки (RTP кожні 20 ms) проти датчика температури (раз на 10 с).',
          'Підготуйте сегментований профіль `IOT-SENSORS`, ізолюючи `TWT` від старих сканерів штрих-кодів.'
        ]
      }
    },
    {
      title: 'Target Wake Time (TWT), U-APSD i Legacy PS-Poll: bateryjne skanery vs opóźnienia enterprise',
      designBrief:
        'Porównaj legacy 802.11 Power Save (TIM/DTIM PS-Poll), WMM Power Save (U-APSD) oraz indywidualny/rozgłoszeniowy Target Wake Time (TWT) w 802.11ax, równoważąc żywotność baterii IoT/skanerów z opóźnieniami VoIP i utratą buforowanych pakietów.',
      overview:
        'Bateryjne skanery kodów, słuchawki VoWiFi i czujniki wytrzymują zmiany dzięki usypianiu radia między ramkami. Starszy **PS-Poll (`TIM/DTIM`)** budzi klientów na beaconach i pobiera po jednej ramce na żądanie; **U-APSD (`WMM-PS`)** opróżnia bufor głosu/wideo za pomocą pakietów wyzwalających; **Target Wake Time (`TWT`)** w 802.11ax/be pozwala AP i klientowi uzgodnić jawne harmonogramy wybudzeń (`od sekund do godzin`) bez rywalizacji po beaconie. Źle ustawione timery DTIM/TWT wprowadzają jednak jitter lub gubią kolejki podczas roamingu i długiego snu.',
      keyConcepts: [
        {
          term: 'Legacy PS-Poll (TIM / DTIM) i narzut buforowania',
          detail: 'W standardowym oszczędzaniu energii AP buforuje unicast i ustawia bit w Beacon **TIM (`Traffic Indication Map`)**. Klienci budzą się co `listen interval`, wysyłają `PS-Poll` i odbierają po jednej ramce (`More Data` bit). Broadcast/multicast schodzą wyłącznie na beaconach **DTIM** — `DTIM=1` budzi stale (krótsza bateria), a `DTIM=2` lub `3` oszczędza energię kosztem lekkiego opóźnienia ARP/mDNS.'
        },
        {
          term: 'U-APSD (Unscheduled Automatic Power Save Delivery)',
          detail: 'Część WMM-PS (`802.11e`), **U-APSD** pozwala słuchawce VoWiFi wysłać pojedynczy pakiet uplink (np. ramkę RTP), który działa jednocześnie jako **Trigger Frame** nakazujący AP natychmiastowe wysłanie buforowanych ramek downlink w tej kategorii — znacząco obniżając opóźnienie dwukierunkowego głosu.'
        },
        {
          term: 'Individual TWT vs Broadcast TWT (802.11ax / be)',
          detail: '**Individual TWT** negocjuje prywatne harmonogramy AP–STA (`Trigger-Enabled` lub `Non-Trigger`), odłączając budzenie od beaconów dla czujników IoT i telefonów. **Broadcast TWT** grupuje klientów we wspólnych oknach definiowanych przez AP w beaconach/probe — idealne dla flot telemetrycznych. Pamiętaj: **TWT oszczędza baterię i zmniejsza rywalizację, NIE zwiększa prędkości szczytowej.**'
        }
      ],
      architectureDetails: [
        'Ryzyko starzenia bufora/pamięci AP: jeśli czujnik IoT wynegocjuje długi sen TWT, a aplikacja dalej wysyła keepalive TCP lub multicast ARP, kolejki per-STA na AP mogą się przepełnić lub wygasnąć — powodując cichą utratę pakietów i retransmisje TCP.',
        'Uwaga o skanerach / VoWiFi: starsze skanery magazynowe często mają wadliwy firmware **U-APSD** (np. brak bitu wyzwalającego na `AC_VO` lub zawieszanie podczas `DTIM`), co powoduje jednokierunkowe audio lub utracone powiadomienia WMS, aż do przejścia na `CAM` (`Constantly Awake Mode`) lub sprawdzony `PS-Poll`.',
        'Warunek wstępny i ostrzeżenie o ryzyku: globalne włączenie `dot11ax twt-broadcast-support` lub podniesienie `DTIM` powyżej `3` na WLAN obsługujących krytyczne VoWiFi/przywołania lub mDNS AirPlay może wywołać przycinanie głosu, opóźnione alarmy lub późne wybudzenia.',
        'Deterministyczne wycofanie: trzymaj zmiany `dot11ax target-waketime` i `DTIM` wyłącznie na dedykowanych profilach WLAN IoT/głos; cofnięcie `dtim 1` (lub `no dot11ax twt-broadcast-support`) natychmiast przywraca standardowe budzenie przy nowych asocjacjach.'
      ],
      cliTitles: [
        'Konfiguracja TWT i DTIM na Catalyst 9800 dla IoT / Enterprise WLAN (Simulated)',
        'Inspekcja negocjacji TWT i stanów oszczędzania energii klientów (Simulated)'
      ],
      expected:
        'Simulated evidence: `show run wlan WLAN-IOT-TWT` pokazuje aktywne `dot11ax target-waketime` oraz `twt-broadcast-support`, a szczegóły klienta raportują aktywne sesje power-save / TWT (realny zysk na baterii silnie zależy od poboru w uśpieniu, aplikacji w tle i liczby retry na AP).',
      comparisonTable: {
        title: 'Porównanie mechanizmów oszczędzania energii Wi-Fi',
        headers: ['Mechanizm', 'Harmonogram wybudzeń', 'Najlepsza klasa urządzeń', 'Pułapka opóźnień / awarii'],
        rows: [
          ['**Legacy PS-Poll (`TIM/DTIM`)**', 'Napędzany beaconem (`DTIM=1..5`)', 'Stare skanery / proste czujniki', '1 ramka na poll; wolne serie downlink'],
          ['**U-APSD (`WMM-PS`)**', 'Ramka uplink klienta wyzwala wysyłkę', 'Słuchawki VoWiFi, push-to-talk', 'Wadliwy firmware powoduje ciche straty DL'],
          ['**Individual TWT (`11ax/be`)**', 'Indywidualny harmonogram AP–STA', 'Nowoczesne smartfony, czujniki', 'Długi sen postarza kolejki ARP/TCP'],
          ['**Broadcast TWT (`11ax/be`)**', 'Wspólne okna kohortowe z AP', 'Gęste floty magazynowe IoT', 'Wymaga zgodności firmware AP i klienta']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ręczne skanery magazynowe gubią powiadomienia push WMS na 5–15 sekund mimo silnego sygnału RF',
          causes: [
            'Agresywny sen `U-APSD` lub TWT połączony z wysokim `DTIM` (`>=5`) opóźnia multicast/ARP albo wybudzenia od serwera.',
            'Skaner porzuca kolejkę `PS-Poll` podczas roamingu zanim bufor zdąży się opróżnić.'
          ],
          resolution: [
            'Obniż `DTIM` do `1–2` lub tymczasowo wyłącz `U-APSD`/TWT w profilu skanera, aby wyizolować błędy firmware.',
            'Sprawdź przechwyt pakietów AP pod kątem flag `More Data=1` bez pasujących ramek `PS-Poll` / wyzwalających.'
          ]
        },
        {
          symptom: 'Deklarowana żywotność baterii IoT Wi-Fi 6 nie wzrasta po włączeniu TWT na WLC 9800',
          causes: [
            'Aplikacja wysyła telemetrię do chmury co 2 sekundy niwecząc sen; lub chipset tylko ogłasza wsparcie TWT bez inicjowania umów.',
            'AP nie ma włączonego `twt-broadcast` na poziomie radia obok opcji WLAN.'
          ],
          resolution: [
            'Sprawdź `show wireless client detail` pod kątem aktywnych umów TWT (`TWT Flow ID`) oraz radiowy `show ap dot11 5ghz network`.',
            'Dostosuj cykl keepalive aplikacji równolegle z timerami snu RF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Target Wake Time (TWT) zmniejsza jednocześnie zużycie baterii I rywalizację o kanał względem PS-Poll?',
          a: 'B1-B2: Zamiast budzić się naraz na tym samym beaconie, urządzenia umawiają z AP indywidualne godziny pobudki. Szczegół Senior: legacy PS-Poll synchronizuje budzenie do `DTIM`/beaconów, tworząc skoki rywalizacji (`thundering herd`). **TWT** planuje nienakładające się okna indywidualne lub kohortowe — utrzymując radia dłużej w uśpieniu i rozkładając ruch deterministycznie.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zmiana DTIM z 1 na 3 wpływa na baterię vs opóźnienie multicast?',
          a: 'B1-B2: Wyższy DTIM pozwala urządzeniom dłużej spać między sprawdzeniami broadcastów kosztem niewielkiego opóźnienia. Szczegół Senior: AP buforuje broadcast/multicast (ARP, mDNS, paging) do beaconu `DTIM`. Przy beaconie `102.4 ms`, `DTIM=1` budzi co `~102 ms`; `DTIM=3` co `~307 ms` — oszczędzając cykle budzenia kosztem do ~300 ms opóźnienia multicast.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak U-APSD poprawia oszczędność energii konkretnie dla słuchawek VoWiFi?',
          a: 'B1-B2: Gdy telefon wysyła głos w górę, AP natychmiast odsyła czekające pakiety w dół — więc telefon od razu wraca do snu. Szczegół Senior: dwukierunkowe RTP generuje regularne ramki uplink (np. co 20 ms). W **U-APSD (`WMM-PS`)** ramka uplink w wyzwalanej kategorii AC natychmiast opróżnia kolejkę AP bez osobnych ramek `PS-Poll`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy czujnik IoT używa 60-sekundowego snu TWT za przełącznikiem z krótkim cache ARP lub timeoutem TCP firewalla?',
          a: 'B1-B2: Pakiety mogą przepadać lub połączenia być resetowane podczas snu czujnika. Szczegół Senior: bufory downlink AP mają skończony rozmiar i wiek; jeśli unicast pingi, zapytania ARP lub keepalive nadejdą w trakcie długiego snu, wygasają przed pobudką — wywołując retransmisje, zerwane sesje i fałszywe alerty „offline”.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt opóźnień oszczędzania energii i budżetu DTIM dla skanerów magazynowych',
        objectives: ['Symulowana konfiguracja WLAN/DTIM Catalyst 9800', 'Macierz power-save z kart katalogowych skanerów'],
        steps: [
          'Oblicz najgorsze opóźnienie buforowania multicast dla `DTIM=1, 2, 3, 5` przy beaconach `102.4 ms` (100 TU).',
          'Porównaj `PS-Poll`, `U-APSD` i `TWT` dla słuchawki głosowej (RTP co 20 ms) vs czujnika temperatury (co 10 s).',
          'Zaprojektuj wydzielony profil `IOT-SENSORS`, izolujący `TWT` od starszych skanerów kodów kreskowych.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. wifi-std-wmm-80211e-edca-qos
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-wmm-80211e-edca-qos',
    {
      title: 'WMM (IEEE 802.11e) EDCA QoS: AC_VO/AC_VI/AC_BE/AC_BK, AIFS/CWmin/TXOP, DSCP-to-UP та Fastlane',
      designBrief:
        'Простежити наскрізне маркування QoS між дротовою та бездротовою мережами (`DSCP` <-> `802.1p/UP` <-> `WMM AC`), параметри конкуренції EDCA (`AIFSN`, `CWmin/CWmax`, `TXOP`), вирівнювання Cisco Platinum/Fastlane QoS Map і показати, чому помилкова мітка `AC_VO` на масовому трафіку вбиває ефір.',
      overview:
        'Wi-Fi — це **напівдуплексне спільне середовище**, тож традиційних дротових черг строгого пріоритету в ефірі не існує. **WMM (`Wi-Fi Multimedia`, похідний від IEEE 802.11e)** забезпечує статистичний QoS через **EDCA (`Enhanced Distributed Channel Access`)**: чотири категорії доступу (**`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`**) змагаються за ефір за допомогою налаштованих таймерів **`AIFSN`**, **`CWmin/CWmax`** і **`TXOP`**. Оскільки саме бездротові клієнти — а не лише AP — обирають категорію AC для передачі, **DSCP-to-UP (`RFC 8325`)**, **QoS Map (`802.11u`)** і **Cisco Fastlane / QoS Profiles** критично важливі для симетричної корпоративної якості голосу й відео.',
      keyConcepts: [
        {
          term: 'Чотири категорії доступу WMM та таймери EDCA',
          detail: 'Кожна STA/AP тримає чотири черги конкуренції: **`AC_VO` (UP 6/7, Голос — найменші `AIFSN=2`, `CWmin=3`, `CWmax=7`, `TXOP=1.504 ms` OFDM)**, **`AC_VI` (UP 4/5, Відео — `AIFSN=2`, `CWmin=7`, `CWmax=15`, `TXOP=3.008 ms`)**, **`AC_BE` (UP 0/3, Best Effort — `AIFSN=3`, `CWmin=15`, `CWmax=1023`, `TXOP=0` один кадр)** і **`AC_BK` (UP 1/2, Фоновий — `AIFSN=7`, `CWmin=15`, `CWmax=1023`)**. Менші `AIFSN`/`CWmin` статистично виграють першими — але це ніколи не абсолютне витіснення!'
        },
        {
          term: 'Межа довіри DSCP-to-UP (RFC 8325 проти спадкового відображення)',
          detail: 'Спадкове відкидання до 3 старших біт (MSB) сліпо відображало `EF (DSCP 46)` у `UP 5 (AC_VI)` замість `AC_VO`, а `AF41 (34)` у `UP 4`. Сучасні **RFC 8325** / профілі Catalyst 9800 **Platinum** відображають **`EF (46)` -> `UP 6 (AC_VO)`**, **`CS5/AF4x` -> `AC_VI`**, **`AF3x/AF2x/CS0` -> `AC_BE`** та **`CS1` -> `AC_BK`** чисто крізь зовнішній DSCP CAPWAP + внутрішній 802.11e UP.'
        },
        {
          term: 'Cisco Fastlane / QoS Map та контроль допуску (CAC)',
          detail: 'Сам **WMM** не зупинить 40 відеопотоків від голодування `AC_VO`; **Admission Control (`CAC` / `ADDTS`)** обмежує максимальну частку ефіру для голосу/відео на радіо (переводячи надлишкові потоки в `AC_BE`). **QoS Fastlane / `802.11u QoS Map`** штовхає авторитетні таблиці DSCP-to-UP від AP прямо до підтримуваних клієнтів (`iOS/macOS/Windows`), щоб uplink-мітки збігалися з політикою дротових комутаторів.'
        }
      ],
      architectureDetails: [
        'Небезпека підробки DSCP на uplink: відкрита довіра QoS на порту/WLAN для недовірених ноутбуків або шкідливих програм дозволяє позначати пакети бекапу як `DSCP 46 (EF)` -> `AC_VO`, заморюючи реальні дзвінки Teams/Webex та руйнуючи ефір короткими пачками `TXOP` без агрегації.',
        'Збереження DSCP у тунелі CAPWAP: у режимі Catalyst 9800 Centralized/Local AP інкапсулює клієнтські кадри 802.11 у **CAPWAP** (`UDP 5247`). Проміжні комутатори ЗОБОВ’ЯЗАНІ довіряти і зберігати зовнішній DSCP CAPWAP від портів AP (`trust device cisco-ap` / `auto qos`) до самого WLC — інакше все сплющується до `DSCP 0` (`AC_BE`).',
        'Передумова та попередження про ризик: увімкнення **обов’язкового WMM Admission Control (`CAC`)** для голосу/відео на WLAN, де клієнти НЕ надсилають належні `ADDTS`-запити (багато побутових ноутбуків/браузерів), ламає дзвінки Webex/Teams або скидає їх у заблоковані черги. Перевірте поведінку `ADDTS` клієнтів перед примусовим CAC.',
        'Детермінований відкат: тримайте `wireless profile policy` прив’язаним до іменованого QoS-профілю (`platinum`, `gold`, `silver` або власної мапи `RFC 8325`), щоб повернення прив’язки до `silver` (Best Effort) спрацьовувало чисто без змін глобальних ACL комутатора.'
      ],
      cliTitles: [
        'Політика WMM Catalyst 9800 та відображення QoS за RFC 8325 (Simulated)',
        'Перевірка DSCP-to-UP у policy-map і статистики WMM (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless profile policy detailed POL-CORP-VOICE` підтверджує активні політики `platinum` / `platinum-up` і `qos-map`, із відображенням `EF (46)` -> `UP 6 (AC_VO)` поверх CAPWAP, тоді як недовірений масовий трафік лишається в `AC_BE`.',
      comparisonTable: {
        title: 'Стандартні параметри категорій доступу WMM / EDCA (типово для OFDM AP / клієнтів)',
        headers: ['WMM AC', 'User Priority (UP)', 'Типовий DSCP (`RFC 8325`)', 'Клієнт `AIFSN / CWmin–CWmax`', 'Ліміт `TXOP` (OFDM)'],
        rows: [
          ['**AC_VO (Голос)**', 'UP 6, UP 7', '`EF (46)` / `CS6 (48)`', '2 / 3–7', '1.504 ms'],
          ['**AC_VI (Відео)**', 'UP 4, UP 5', '`AF41–43`, `CS4`, `CS5`', '2 / 7–15', '3.008 ms'],
          ['**AC_BE (Best Effort)**', 'UP 0, UP 3', '`CS0 (0)`, `AF2x`, `AF3x`', '3 / 15–1023', '0 (1 кадр)'],
          ['**AC_BK (Фоновий)**', 'UP 1, UP 2', '`CS1 (8)` (Scavenger)', '7 / 15–1023', '0 (1 кадр)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Звук у Teams/Webex має односторонній джиттер на downlink, тоді як uplink чути кришталево чисто',
          causes: [
            'Вищий кампусний комутатор або WAN-маршрутизатор обнулив `DSCP EF` до `0` перед потраплянням на Catalyst 9800, скинувши downlink CAPWAP в `AC_BE`.',
            'Або на порту AP немає довіри QoS, через що внутрішні та зовнішні мітки розходяться на межі AP.'
          ],
          resolution: [
            'Перевірте заголовки CAPWAP або `show policy-map interface` уздовж маршруту WLC–AP, щоб знайти точку перемаркування `EF (46)` у `CS0`.',
            'Узгодьте `service-policy` та межі довіри на портах наскрізно (`RFC 8325`).'
          ]
        },
        {
          symptom: 'Масові завантаження файлів незрозуміло руйнують якість VoIP і обвалюють загальну швидкість Wi-Fi на поверсі',
          causes: [
            'Додаток або помилкова політика DSCP позначила великі TCP-завантаження міткою `CS6 (48)` чи `EF (46)`, запхнувши масивні пакети в **`AC_VO`** (короткий `TXOP`, низька агрегація, агресивна конкуренція).'
          ],
          resolution: [
            'Перевірте лічильники QoS на клієнтах/комутаторах на аномальний обсяг `AC_VO`; класифікуйте та перемаркуйте неголосові потоки назад у `AC_BE` (`CS0`) або `AC_BK` (`CS1`) на межі політики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому WMM НЕ гарантує детермінований нульовий джиттер голосу, як дротові черги строгого пріоритету?',
          a: 'B1-B2: Пристрої Wi-Fi усе одно ділять ефір через ввічливі випадкові таймери — WMM лише схиляє шанси на користь голосу. Детальніше рівня Senior: **EDCA** призначає менші вікна `AIFSN` і `CWmin/CWmax` для `AC_VO` (`2 / 3–7`), ніж для `AC_BE` (`3 / 15–1023`), тож голос статистично перемагає першим. Він не може перервати вже передаваний повільний legacy-кадр чи запобігти колізіям за надлишку одночасних `AC_VO`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому випадкова мітка `AC_VO` (UP 6) на завданні резервного копіювання сповільнює І голос, І весь Wi-Fi?',
          a: 'B1-B2: Масовий трафік захоплює швидку голосову смугу, блокуючи реальні дзвінки й марнуючи ефір на крихітні дозволені пачки. Детальніше рівня Senior: `AC_VO` використовує агресивне `CWmin=3` (високий ризик колізій під навантаженням) та малий ліміт **`TXOP=1.504 ms`** із нижчою стелею агрегації A-MPDU — заморюючи реальний VoWiFi і руйнуючи ефективність усього каналу.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку проблему вирішив RFC 8325 порівняно зі старішими таблицями відображення DSCP-to-WMM?',
          a: 'B1-B2: Старі правила помилково клали голосовий трафік `EF (46)` у відеочергу замість голосової. Детальніше рівня Senior: класичне відкидання до 3 старших біт (MSB) відображало `DSCP 46` (`101110` -> перші 3 біти `101` = `UP 5`) в **`AC_VI`**, змішуючи голос із відеопачками. **RFC 8325** явно вирівнює `EF (46)` у **`UP 6 (AC_VO)`**, `AF4x` в `AC_VI` і `CS1` в `AC_BK`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `802.11u QoS Map` / Cisco Fastlane допомагає з *uplink* QoS клієнтів?',
          a: 'B1-B2: AP прямо каже телефону/ноутбуку, як маркувати вихідні Wi-Fi пакети, щоб вони відповідали корпоративній політиці. Детальніше рівня Senior: без `QoS Map` операційні системи клієнтів вгадують значення UP непослідовно. Коли функція увімкнена, AP надсилає мапу винятків DSCP-to-UP під час асоціації, щоб підтримувані клієнти (iOS/macOS) стабільно позначали вихідний RTP Webex/Teams як `AC_VO`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування наскрізного відображення DSCP <-> CAPWAP <-> WMM EDCA',
        objectives: ['Таблиця відображення RFC 8325', 'Огляд політик `platinum` / `platinum-up` Catalyst 9800'],
        steps: [
          'Відобразіть `EF (46)`, `AF41 (34)`, `CS0 (0)` і `CS1 (8)` по ланцюгу Ethernet -> зовнішній заголовок CAPWAP -> 802.11e `UP` -> `WMM AC`.',
          'Обчисліть, чому спадкове відкидання 3 MSB-бітів відправляло `EF (46)` в `AC_VI` (`UP 5`) замість `AC_VO` (`UP 6`).',
          'Перевірте, що політики довіри портів між AP і WLC не обнуляють `DSCP 46`.'
        ]
      }
    },
    {
      title: 'WMM (IEEE 802.11e) EDCA QoS: AC_VO/AC_VI/AC_BE/AC_BK, AIFS/CWmin/TXOP, DSCP-to-UP i Fastlane',
      designBrief:
        'Prześledź mapowanie QoS end-to-end między siecią przewodową a bezprzewodową (`DSCP` <-> `802.1p/UP` <-> `WMM AC`), parametry rywalizacji EDCA (`AIFSN`, `CWmin/CWmax`, `TXOP`), Cisco Platinum/Fastlane QoS Map i pokaż, dlaczego błędne znakowanie masowego ruchu jako `AC_VO` niszczy czas antenowy.',
      overview:
        'Wi-Fi jest **współdzielonym medium półdupleksowym**, więc tradycyjne kolejki ścisłego priorytetu z Ethernetu nie istnieją w powietrzu. **WMM (`Wi-Fi Multimedia`, oparty na IEEE 802.11e)** zapewnia statystyczny QoS przez **EDCA (`Enhanced Distributed Channel Access`)**: cztery kategorie dostępu (**`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`**) rywalizują za pomocą timerów **`AIFSN`**, **`CWmin/CWmax`** oraz **`TXOP`**. Ponieważ to klienci — nie tylko AP — wybierają AC nadawania, **DSCP-to-UP (`RFC 8325`)**, **QoS Map (`802.11u`)** i **Cisco Fastlane / profile QoS** są kluczowe dla symetrycznej jakości głosu i wideo.',
      keyConcepts: [
        {
          term: 'Cztery kategorie dostępu WMM i timery EDCA',
          detail: 'Każda STA/AP prowadzi cztery kolejki: **`AC_VO` (UP 6/7, Głos — najmniejsze `AIFSN=2`, `CWmin=3`, `CWmax=7`, `TXOP=1.504 ms` OFDM)**, **`AC_VI` (UP 4/5, Wideo — `AIFSN=2`, `CWmin=7`, `CWmax=15`, `TXOP=3.008 ms`)**, **`AC_BE` (UP 0/3, Best Effort — `AIFSN=3`, `CWmin=15`, `CWmax=1023`, `TXOP=0` jedna ramka)** oraz **`AC_BK` (UP 1/2, Tło — `AIFSN=7`, `CWmin=15`, `CWmax=1023`)**. Niższe `AIFSN`/`CWmin` statystycznie wygrywają wcześniej — lecz nigdy nie są bezwzględnym wywłaszczeniem!'
        },
        {
          term: 'Granica zaufania DSCP-to-UP (RFC 8325 vs legacy)',
          detail: 'Starsze obcinanie do 3 najstarszych bitów (MSB) błędnie mapowało `EF (DSCP 46)` na `UP 5 (AC_VI)` zamiast `AC_VO`, a `AF41 (34)` na `UP 4`. Nowoczesne **RFC 8325** / profile Catalyst 9800 **Platinum** mapują **`EF (46)` -> `UP 6 (AC_VO)`**, **`CS5/AF4x` -> `AC_VI`**, **`AF3x/AF2x/CS0` -> `AC_BE`** oraz **`CS1` -> `AC_BK`** spójnie w zewnętrznym DSCP CAPWAP i wewnętrznym 802.11e UP.'
        },
        {
          term: 'Cisco Fastlane / QoS Map i kontrola dopuszczeń (CAC)',
          detail: 'Samo **WMM** nie powstrzyma 40 strumieni wideo przed zagłodzeniem `AC_VO`; **Admission Control (`CAC` / `ADDTS`)** ogranicza maksymalny udział czasu antenowego głosu/wideo per radio (degradując nadwyżki do `AC_BE`). **QoS Fastlane / `802.11u QoS Map`** przekazuje autorytatywne tabele DSCP-to-UP z AP do wspieranych klientów (`iOS/macOS/Windows`), by uplink odpowiadał polityce przełączników.'
        }
      ],
      architectureDetails: [
        'Zagrożenie fałszowania DSCP w uplinku: otwarte zaufanie QoS dla niezaufanych laptopów lub aplikacji pozwala oznaczać backupy jako `DSCP 46 (EF)` -> `AC_VO`, głodząc realne rozmowy Teams/Webex i niszcząc wydajność krótkimi seriami `TXOP` bez agregacji.',
        'Zachowanie DSCP w tunelu CAPWAP: w trybie Catalyst 9800 Centralized/Local AP kapsułkuje ramki 802.11 w **CAPWAP** (`UDP 5247`). Przełączniki pośrednie MUSZĄ ufać i zachowywać zewnętrzne oznaczenia DSCP CAPWAP od portów AP (`trust device cisco-ap` / `auto qos`) aż do WLC — inaczej wszystko spada do `DSCP 0` (`AC_BE`).',
        'Warunek wstępny i ostrzeżenie o ryzyku: włączenie **obowiązkowego WMM Admission Control (`CAC`)** na WLAN, gdzie klienci nie wysyłają poprawnych żądań `ADDTS` (wiele laptopów/przeglądarkowych aplikacji), psuje połączenia Webex/Teams lub zrzuca je do blokowanych kolejek. Zweryfikuj obsługę `ADDTS` przed wymuszeniem CAC.',
        'Deterministyczne wycofanie: trzymaj `wireless profile policy` powiązane z nazwanym profilem QoS (`platinum`, `gold`, `silver` lub własną mapą `RFC 8325`), aby cofnięcie do `silver` (Best Effort) działało czysto bez ruszania globalnych ACL przełączników.'
      ],
      cliTitles: [
        'Polityka WMM Catalyst 9800 i mapowanie QoS RFC 8325 (Simulated)',
        'Weryfikacja DSCP-to-UP w policy-map oraz statystyk WMM (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless profile policy detailed POL-CORP-VOICE` potwierdza aktywne `platinum` / `platinum-up` oraz `qos-map`, mapując `EF (46)` -> `UP 6 (AC_VO)` w CAPWAP, podczas gdy niezaufany ruch masowy zostaje w `AC_BE`.',
      comparisonTable: {
        title: 'Standardowe parametry kategorii WMM / EDCA (typowe dla AP/klientów OFDM)',
        headers: ['WMM AC', 'User Priority (UP)', 'Typowe DSCP (`RFC 8325`)', 'Klient `AIFSN / CWmin–CWmax`', 'Limit `TXOP` (OFDM)'],
        rows: [
          ['**AC_VO (Głos)**', 'UP 6, UP 7', '`EF (46)` / `CS6 (48)`', '2 / 3–7', '1.504 ms'],
          ['**AC_VI (Wideo)**', 'UP 4, UP 5', '`AF41–43`, `CS4`, `CS5`', '2 / 7–15', '3.008 ms'],
          ['**AC_BE (Best Effort)**', 'UP 0, UP 3', '`CS0 (0)`, `AF2x`, `AF3x`', '3 / 15–1023', '0 (1 ramka)'],
          ['**AC_BK (Tło)**', 'UP 1, UP 2', '`CS1 (8)` (Scavenger)', '7 / 15–1023', '0 (1 ramka)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Audio w Teams/Webex ma jednokierunkowy jitter na downlinku, podczas gdy uplink brzmi czysto',
          causes: [
            'Przełącznik kampusowy lub router WAN wyzerował `DSCP EF` do `0` przed Catalyst 9800, spłaszczając pakiety CAPWAP do `AC_BE`.',
            'Brak zaufania QoS na porcie AP powoduje rozbieżność znaczników wewnętrznych i zewnętrznych na granicy AP.'
          ],
          resolution: [
            'Zbadaj nagłówki CAPWAP lub `show policy-map interface` wzdłuż ścieżki WLC–AP, aby wskazać miejsce przepisywania `EF (46)` na `CS0`.',
            'Wyrównaj `service-policy` i granice zaufania na portach end-to-end (`RFC 8325`).'
          ]
        },
        {
          symptom: 'Masowe pobieranie plików nagle psuje jakość VoIP i obniża ogólną przepływność Wi-Fi na piętrze',
          causes: [
            'Aplikacja lub błędna polityka DSCP oznaczyła ciężkie pobrania TCP jako `CS6 (48)` lub `EF (46)`, kierując wielkie pakiety do **`AC_VO`** (krótki `TXOP`, słaba agregacja, agresywna rywalizacja).'
          ],
          resolution: [
            'Sprawdź liczniki QoS klienta/przełącznika pod kątem nadmiarowego ruchu `AC_VO`; przeklasyfikuj i przepisz ruch niegłosowy z powrotem na `AC_BE` (`CS0`) lub `AC_BK` (`CS1`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego WMM NIE gwarantuje deterministycznego zerowego jittera głosu jak przewodowe kolejki ścisłego priorytetu?',
          a: 'B1-B2: Urządzenia Wi-Fi nadal dzielą powietrze za pomocą losowych timerów — WMM tylko zwiększa szanse głosu. Szczegół Senior: **EDCA** daje mniejsze okna `AIFSN` i `CWmin/CWmax` dla `AC_VO` (`2 / 3–7`) niż `AC_BE` (`3 / 15–1023`), więc głos wygrywa statystycznie. Nie może jednak przerwać powolnej ramki już będącej w powietrzu ani uniknąć kolizji przy zbyt wielu strumieniach `AC_VO`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego przypadkowe oznaczenie kopii zapasowej jako `AC_VO` (UP 6) spowalnia I głos, I całe Wi-Fi?',
          a: 'B1-B2: Ruch masowy zajmuje szybki pas głosu, blokując rozmowy i marnując czas antenowy na malutkie serie. Szczegół Senior: `AC_VO` używa agresywnego `CWmin=3` (wysokie ryzyko kolizji) i małego **`TXOP=1.504 ms`** z ograniczoną agregacją A-MPDU — głodząc VoWiFi i niszcząc wydajność kanału.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki problem naprawił RFC 8325 względem starszych tabel mapowania DSCP-to-WMM?',
          a: 'B1-B2: Stare reguły błędnie kierowały głos `EF (46)` do kolejki wideo zamiast głosowej. Szczegół Senior: klasyczne obcinanie MSB-3 mapowało `DSCP 46` (`101110` -> `101` = `UP 5`) do **`AC_VI`**, mieszając głos z seriami wideo. **RFC 8325** jawnie przypisuje `EF (46)` do **`UP 6 (AC_VO)`**, `AF4x` do `AC_VI` i `CS1` do `AC_BK`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `802.11u QoS Map` / Cisco Fastlane pomaga w *uplink* QoS klientów?',
          a: 'B1-B2: AP mówi telefonowi/laptopowi dokładnie, jak oznaczać wychodzące pakiety Wi-Fi, by zgadzały się z polityką firmy. Szczegół Senior: bez `QoS Map` systemy klientów zgadują UP niespójnie. Po włączeniu AP wysyła mapę wyjątków DSCP-to-UP podczas asocjacji, dzięki czemu zgodne urządzenia (np. iOS/macOS) oznaczają wychodzący RTP Webex/Teams jako `AC_VO`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie mapowania end-to-end DSCP <-> CAPWAP <-> WMM EDCA',
        objectives: ['Tabela mapowania RFC 8325', 'Przegląd polityk `platinum` / `platinum-up` Catalyst 9800'],
        steps: [
          'Zmapuj `EF (46)`, `AF41 (34)`, `CS0 (0)` i `CS1 (8)` przez ścieżkę Ethernet -> zewnętrzny nagłówek CAPWAP -> 802.11e `UP` -> `WMM AC`.',
          'Oblicz, dlaczego legacy obcinanie 3 bitów MSB kierowało `EF (46)` do `AC_VI` (`UP 5`) zamiast `AC_VO` (`UP 6`).',
          'Zweryfikuj, że polityki zaufania portów między AP a WLC nie usuwają `DSCP 46`.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. wifi-std-80211kvr-roaming-suite
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-80211kvr-roaming-suite',
    {
      title: 'Набір роумінгу IEEE 802.11k/v/r: Neighbor Reports, BTM, FT проти Adaptive 11r і сумісність legacy',
      designBrief:
        'Розібрати окремі ролі 802.11k (Neighbor Reports), 802.11v (BSS Transition Management) та 802.11r (Fast BSS Transition: Over-the-Air проти Over-the-DS проти Adaptive 11r), підкресливши, що роумінгом ЗАВЖДИ керує клієнт, і чому legacy-пристрої ламаються на чистому FT.',
      overview:
        'Фундаментальний закон Wi-Fi: **клієнт вирішує, коли і куди роумити**, а не контролер. Набір **802.11k/v/r** прискорює та інформує це рішення: **11k** скорочує пошук каналів через **Neighbor Reports**, **11v** дозволяє AP *радити* клієнту перейти через кадри **BSS Transition Management (`BTM`)** (балансування навантаження / disassoc imminent), а **11r (`Fast BSS Transition`, FT)** заздалегідь формує ієрархію ключів (`PMK-R0/R1`), щоб пропустити повний обмін 802.1X EAP під час переходу. Проте чистий `11r` здатен відсікти старі сканери — ось чому важливі **Adaptive 11r** і ретельне тестування `Over-the-Air` проти `Over-the-DS`.',
      keyConcepts: [
        {
          term: '802.11k (Radio Resource Measurement — Neighbor Report)',
          detail: 'Коли клієнт надсилає `Neighbor Report Request`, AP повертає компактний список сусідніх BSSID тієї самої ESS, operating class і точні канали — позбавляючи клієнта потреби сліпо сканувати всі діапазони 2.4/5/6 GHz перед вибором цілі роумінгу.'
        },
        {
          term: '802.11v (BSS Transition Management — BTM)',
          detail: 'AP надсилає **`BTM Request`**, радячи клієнту перейти на кращих кандидатів BSSID (балансування, band steering, вимкнення AP / оптимізований роумінг). **Головне обмеження**: BTM носить рекомендаційний характер, якщо тільки AP не виставить `Disassociation Imminent=1` (ризиковано — може спричинити пінг-понг або обриви на впертих клієнтах!).'
        },
        {
          term: '802.11r (FT Over-the-Air проти Over-the-DS проти Adaptive 11r)',
          detail: 'Усуває повні `EAP`-звернення до RADIUS/ISE під час роумінгу завдяки кешуванню `PMK-R0` (домен мобільності) і деривації ключів `PMK-R1` на AP (`R0KH/R1KH`). **Over-the-Air** обмінюється FT Auth напряму з цільовою AP (переважно надійніший). **Over-the-DS** тунелює FT-запити через поточну AP (може зірватися, якщо лінк уже згасає!). **Adaptive 11r** ховає стандартні FT AKM у пропрієтарних IE Cisco, щоб старі non-FT клієнти підключалися, а iOS/Windows/сучасні отримували швидкість FT — *ніколи* не вмикайте чистий FT наосліп без аудиту legacy-пристроїв!'
        }
      ],
      architectureDetails: [
        'PMK Caching / OKC проти 802.11r: без 11r **OKC (`Opportunistic Key Caching`)** пропускає EAP на сумісних клієнтах Windows/Android — тоді як **Apple iOS/macOS історично ігнорує OKC** і покладається на **802.11r** (або «липкий» кеш `PMKID`) для голосового роумінгу швидше за 50 ms.',
        'Вимога домену мобільності (`MDID`): усі AP/WLC, які беруть участь у FT-роумінгу, мають розділяти однаковий `Mobility Domain ID` та контекст мобільності Layer 2/Layer 3 (наприклад, групу мобільності Catalyst 9800), щоб ключі `PMK-R1` синхронізувалися чисто.',
        'Передумова та попередження про ризик: переведення чинної продуктивної WLAN з `no security ft` на **обов’язковий чистий FT (`security ft` без `adaptive`)** негайно ламає старі сканери штрих-кодів, VoIP-телефони або OT IoT-клієнти, які відкидають невідомі набори `FT-802.1X` AKM (`00-0F-AC:3`). Також зауважте: `WPA3-Enterprise` / `6 GHz` використовує нативні `FT-SAE` / `FT-802.1X` (Adaptive 11r призначений строго для змішаних **legacy WPA2**!).',
        'Детермінований відкат: пілотуйте `11k/v/r` на тестовій WLAN/policy tag. Вимкнення `security ft` або `wireless bss-transition` плавно повертає клієнтів до стандартного PMKID/OKC/повного EAP під час повторної асоціації.'
      ],
      cliTitles: [
        'WLAN Catalyst 9800 із 802.11k/v/r Adaptive FT (змішаний WPA2) (Simulated)',
        'Перевірка лічильників Fast Transition (FT), BTM і роумінгу (Simulated)'
      ],
      expected:
        'Simulated evidence: `WLAN-CORP-VOICE/OFFICE` показує активні `security ft adaptive`, `no security ft over-the-ds`, `assisted-roaming neighbor-list` (11k) та `wireless bss-transition` (11v); деталі клієнта підтверджують події повторної асоціації FT без повних EAP-запитів до RADIUS на FT-сумісних пристроях.',
      comparisonTable: {
        title: 'Операційні ролі 802.11k проти 802.11v проти 802.11r',
        headers: ['Доповнення', 'Основний механізм', 'Обмін кадрами', 'Типова пастка розгортання'],
        rows: [
          ['**802.11k**', 'Виявлення через Neighbor Report', 'Action-кадри (`Req/Resp`)', 'Марний, якщо таблиця сусідів RF AP застаріла/порожня'],
          ['**802.11v**', 'Рекомендаційний BTM steering / баланс', 'BTM Request / Response', '`Disassoc Imminent` викликає обриви / пінг-понг'],
          ['**802.11r (Чистий FT)**', 'Попередня деривація ключів PMK-R0/R1', '4-кадровий FT Over-the-Air / DS', 'Ламає старі non-FT клієнти (`unknown AKM`)'],
          ['**Adaptive 11r**', 'Подвійне оголошення legacy + FT (WPA2)', 'Підказка Vendor IE для FT-клієнтів', 'Не застосовується до чистого WPA3 / 6 GHz (`нативний FT`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Старі складські сканери відмовляються асоціюватися одразу після увімкнення 802.11r (`security ft`) на корпоративному SSID',
          causes: [
            'Чистий FT замінив/додав набір `FT-802.1X` (`00-0F-AC:3`) або `FT-PSK` (`00-0F-AC:4`) AKM, який старий саплікант сканера не вміє розбирати під час перевірки RSNIE.'
          ],
          resolution: [
            'Увімкніть **`security ft adaptive`** (залишаючи стандартні AKM `dot1x`/`psk` для legacy-пристроїв) на WPA2 WLAN — або відкотіть `no security ft` та ізолюйте старі сканери на окремий SSID без FT.'
          ]
        },
        {
          symptom: 'Голосові трубки мають провали звуку 1–2 секунди під час роумінгу попри налаштований 802.11r',
          causes: [
            'Режим `Over-the-DS` намагається тунелювати FT-автентифікацію крізь *згасаючий лінк вихідної AP*, зазнаючи таймаутів саме при сплеску втрат пакетів.',
            'Відсутні визначення сусідів AP (`11k`), погане фізичне перекриття сот або розсинхронізація `PMK` між WLC.'
          ],
          resolution: [
            'Перемкніться на **`no security ft over-the-ds`** (`Over-the-Air` FT), перевірте фізичне перекриття RF-сот і звірте у `show wireless client detail` фактичну кількість FT-роумінгів проти відкатів на повний EAP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точну різницю між 802.11k, 802.11v та 802.11r в одному циклі роумінгу.',
          a: 'B1-B2: 11k дає мапу сусідніх AP, 11v підказує *коли/куди* перейти, а 11r робить рукостискання безпеки миттєвим під час переходу. Детальніше рівня Senior: **802.11k** надає `Neighbor Reports`, щоб уникнути повного сканування спектра. **802.11v** надсилає `BTM`-запити з кандидатами переходу (балансування/RSSI). **802.11r** заздалегідь обчислює ключі `PMK-R0/R1`, пропускаючи повну RADIUS/EAP автентифікацію під час хендоверу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери Cisco часто вимикають `over-the-ds` на 802.11r WLAN?',
          a: 'B1-B2: Over-the-DS намагається попросити стару згасаючу AP підготувати перехід, що ламається саме коли ви швидко йдете геть. Детальніше рівня Senior: **Over-the-Air** надсилає FT Auth напряму сильній цільовій AP; **Over-the-DS** тунелює action-кадри через *лінк, що вже деградує* — додаючи повтори й відкат на повний EAP під час швидких проходів коридорами.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли слід використовувати Adaptive 11r, а коли він НЕ застосовується?',
          a: 'B1-B2: Adaptive 11r дозволяє старим non-11r пристроям співіснувати із сучасними Apple/Windows на WPA2 SSID. Детальніше рівня Senior: на **WPA2** WLAN Adaptive 11r прибирає стандартний FT AKM із beacon, щоб legacy-сканери спокійно підключалися, тоді як FT-пристрої бачать vendor IE Cisco і узгоджують FT. Він **не** використовується на **чистому WPA3 / 6 GHz**, де сучасні клієнти нативно підтримують стандартний FT (`FT-SAE` / `FT-802.1X`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому увімкнення 802.11k/v/r саме по собі НЕ лікує «липких» (sticky) клієнтів?',
          a: 'B1-B2: Тому що саме клієнт — а не AP — завжди вирішує, коли роумити. Детальніше рівня Senior: 11k/v/r лише прибирають тертя виявлення та автентифікації. Якщо розміри сот погано перекриваються (потужність AP надто висока проти клієнта) або драйвер чекає жахливого сигналу до початку сканування, клієнт усе одно чіплятиметься за далеку AP до втрати пакетів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Послідовність кадрів роумінгу та матриця сумісності legacy',
        objectives: ['Симульований Wireshark-трейс 4-кадрового FT проти повного EAP', 'Профіль Catalyst 9800 11k/v/r'],
        steps: [
          'Порівняйте кількість кадрів і RADIUS round-trip: повний 802.1X EAP проти OKC проти 802.11r Over-the-Air FT.',
          'Складіть таблицю сумісності iOS, Windows, Android та старих складських сканерів щодо чистого FT проти Adaptive 11r.',
          'Чисто налаштуйте `assisted-roaming neighbor-list`, `wireless bss-transition` та `no security ft over-the-ds`.'
        ]
      }
    },
    {
      title: 'Pakiet roamingu IEEE 802.11k/v/r: Neighbor Reports, BTM, FT vs Adaptive 11r i zgodność legacy',
      designBrief:
        'Rozłóż odrębne role 802.11k (Neighbor Reports), 802.11v (BSS Transition Management) i 802.11r (Fast BSS Transition: Over-the-Air vs Over-the-DS vs Adaptive 11r), podkreślając, że roamingiem ZAWSZE steruje klient, a starszy sprzęt psuje się na czystym FT.',
      overview:
        'Fundamentalne prawo Wi-Fi: **to klient decyduje kiedy i dokąd przejdzie**, a nie kontroler. Pakiet **802.11k/v/r** przyspiesza i wspiera tę decyzję: **11k** skraca wyszukiwanie kanałów przez **Neighbor Reports**, **11v** pozwala AP *doradzić* przejście ramkami **BSS Transition Management (`BTM`)** (równoważenie / disassoc imminent), a **11r (`Fast BSS Transition`, FT)** pre-derywuje hierarchię kluczy (`PMK-R0/R1`), omijając pełną wymianę 802.1X EAP podczas przełączania. Czysty `11r` potrafi jednak odciąć stare skanery — dlatego kluczowe są **Adaptive 11r** i testy `Over-the-Air` vs `Over-the-DS`.',
      keyConcepts: [
        {
          term: '802.11k (Radio Resource Measurement — Neighbor Report)',
          detail: 'Gdy klient wyśle `Neighbor Report Request`, AP zwraca zwięzłą listę pobliskich BSSID z tej samej ESS, klas operacyjnych i dokładnych kanałów — oszczędzając klientowi ślepego skanowania całych pasm 2.4/5/6 GHz.'
        },
        {
          term: '802.11v (BSS Transition Management — BTM)',
          detail: 'AP wysyła **`BTM Request`**, doradzając przejście do lepszych kandydatów BSSID (równoważenie obciążenia, band steering, wyłączenie AP). **Kluczowe ograniczenie**: BTM ma charakter doradczy, chyba że AP ustawi `Disassociation Imminent=1` (ryzykowne — grozi ping-pongiem lub zerwaniem na upartych klientach!).'
        },
        {
          term: '802.11r (FT Over-the-Air vs Over-the-DS vs Adaptive 11r)',
          detail: 'Eliminuje pełne rundy `EAP` do RADIUS/ISE podczas roamingu przez buforowanie `PMK-R0` (domena mobilności) i wyliczanie kluczy `PMK-R1` na AP (`R0KH/R1KH`). **Over-the-Air** wymienia FT Auth bezpośrednio z docelowym AP (preferowane). **Over-the-DS** tuneluje żądania FT przez obecny AP (zawodzi, gdy obecne łącze zanika!). **Adaptive 11r** ukrywa standardowe FT AKM w IE Cisco, by starsi klienci non-FT nadal się łączyli, a iOS/Windows/nowocześni mieli szybkość FT — *nigdy* nie włączaj czystego FT w ciemno bez audytu legacy!'
        }
      ],
      architectureDetails: [
        'PMK Caching / OKC vs 802.11r: bez 11r **OKC (`Opportunistic Key Caching`)** omija EAP na wspierających Windows/Android — natomiast **Apple iOS/macOS historycznie pomija OKC** i polega na **802.11r** (lub lepkim cache `PMKID`) dla roamingu głosowego poniżej 50 ms.',
        'Wymóg domeny mobilności (`MDID`): wszystkie AP/WLC biorące udział w roamingu FT muszą współdzielić ten sam `Mobility Domain ID` i kontekst mobilności L2/L3 (np. grupa mobilności Catalyst 9800), by klucze `PMK-R1` synchronizowały się poprawnie.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie produkcyjnego WLAN z `no security ft` na **obowiązkowy czysty FT (`security ft` bez `adaptive`)** natychmiast psuje stare skanery kodów, telefony VoIP lub urządzenia OT IoT odrzucające nieznane zestawy `FT-802.1X` AKM (`00-0F-AC:3`). Uwaga: `WPA3-Enterprise` / `6 GHz` używa natywnych `FT-SAE` / `FT-802.1X` (Adaptive 11r służy wyłącznie mieszanym **legacy WPA2**!).',
        'Deterministyczne wycofanie: testuj `11k/v/r` na wydzielonym WLAN/policy tag. Wyłączenie `security ft` lub `wireless bss-transition` płynnie wraca klientów do PMKID/OKC/pełnego EAP przy ponownej asocjacji.'
      ],
      cliTitles: [
        'WLAN Catalyst 9800 z 802.11k/v/r Adaptive FT (mieszane WPA2) (Simulated)',
        'Weryfikacja liczników Fast Transition (FT), BTM i roamingu (Simulated)'
      ],
      expected:
        'Simulated evidence: `WLAN-CORP-VOICE/OFFICE` ma aktywne `security ft adaptive`, `no security ft over-the-ds`, `assisted-roaming neighbor-list` (11k) i `wireless bss-transition` (11v); szczegóły klienta potwierdzają ponowne asocjacje FT bez pełnych rund RADIUS EAP na zgodnych stacjach.',
      comparisonTable: {
        title: 'Role operacyjne 802.11k vs 802.11v vs 802.11r',
        headers: ['Poprawka', 'Główny mechanizm', 'Wymieniane ramki', 'Typowa pułapka wdrożeniowa'],
        rows: [
          ['**802.11k**', 'Odkrywanie Neighbor Report', 'Ramki Action (`Req/Resp`)', 'Bezużyteczne przy nieaktualnej tabeli sąsiadów AP'],
          ['**802.11v**', 'Doradcze sterowanie BTM / balans', 'BTM Request / Response', '`Disassoc Imminent` powoduje zrywania/ping-pong'],
          ['**802.11r (Czysty FT)**', 'Pre-derywacja kluczy PMK-R0/R1', '4-ramkowy FT Over-the-Air / DS', 'Psuje starych klientów non-FT (`unknown AKM`)'],
          ['**Adaptive 11r**', 'Podwójne ogłoszenie legacy + FT (WPA2)', 'Wskazówka Vendor IE dla FT', 'Nie dotyczy czystego WPA3 / 6 GHz (`natywny FT`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Stare skanery magazynowe odmawiają asocjacji od razu po włączeniu 802.11r (`security ft`) na firmowym SSID',
          causes: [
            'Czysty FT dodał/zastąpił zestaw `FT-802.1X` (`00-0F-AC:3`) lub `FT-PSK` (`00-0F-AC:4`) AKM, którego stary suplikancki stos skanera nie parsuje podczas walidacji RSNIE.'
          ],
          resolution: [
            'Włącz **`security ft adaptive`** (zachowując standardowe AKM `dot1x`/`psk` dla legacy) na WLAN WPA2 — lub cofnij `no security ft` i wydziel skanery na osobne SSID bez FT.'
          ]
        },
        {
          symptom: 'Słuchawki głosowe mają przerwy 1–2 sekundy podczas roamingu mimo skonfigurowanego 802.11r',
          causes: [
            'Tryb `Over-the-DS` próbuje tunelować uwierzytelnianie FT przez *zanikające źródłowe łącze AP*, kończąc timeoutem przy wzroście strat pakietów.',
            'Brak definicji sąsiadów (`11k`), słabe fizyczne pokrycie komórek lub rozjazd `PMK` między WLC.'
          ],
          resolution: [
            'Przełącz na **`no security ft over-the-ds`** (`Over-the-Air` FT), sprawdź fizyczne nakładanie komórek RF i zweryfikuj w `show wireless client detail` rzeczywiste roamingi FT względem fallbacku do pełnego EAP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną różnicę między 802.11k, 802.11v oraz 802.11r w jednym cyklu roamingu.',
          a: 'B1-B2: 11k daje mapę sąsiednich AP, 11v sugeruje *kiedy/dokąd* się przenieść, a 11r błyskawicznie zamyka uwierzytelnianie. Szczegół Senior: **802.11k** dostarcza `Neighbor Reports`, eliminując pełne skanowanie widma. **802.11v** wysyła `BTM` doradzające kandydatów (obciążenie/RSSI). **802.11r** wcześniej wylicza `PMK-R0/R1`, pomijając pełną wymianę RADIUS/EAP przy handoverze.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynierowie Cisco często wyłączają `over-the-ds` na WLAN 802.11r?',
          a: 'B1-B2: Over-the-DS próbuje poprosić stary zanikający AP o przygotowanie przenosin, co zawodzi gdy szybko się oddalasz. Szczegół Senior: **Over-the-Air** wysyła FT Auth wprost do silnego docelowego AP; **Over-the-DS** tuneluje ramki action przez *już degradujące się łącze*, dodając retransmisje i powroty do pełnego EAP.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy należy stosować Adaptive 11r, a kiedy NIE ma zastosowania?',
          a: 'B1-B2: Adaptive 11r pozwala starym urządzeniom non-11r współistnieć z nowoczesnymi Apple/Windows na WPA2 SSID. Szczegół Senior: na WLAN **WPA2** Adaptive 11r ukrywa standardowy FT AKM w beaconach dla bezpieczeństwa skanerów legacy, podczas gdy urządzenia FT czytają vendor IE Cisco. **Nie** używa się go na **czystym WPA3 / 6 GHz**, gdzie klienci natywnie wspierają standardowy FT (`FT-SAE` / `FT-802.1X`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego samo włączenie 802.11k/v/r NIE leczy problemu „lepkich” (sticky) klientów?',
          a: 'B1-B2: Ponieważ to klient — nie AP — zawsze decyduje o momencie roamingu. Szczegół Senior: 11k/v/r usuwa jedynie narzut odkrywania i uwierzytelniania. Jeśli komórki źle się nakładają (za duża moc AP vs klienta) albo sterownik czeka na tragiczny sygnał zanim zacznie skanować, klient dalej trzyma się odległego AP do wystąpienia strat.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Sekwencja ramek roamingu oraz macierz zgodności legacy',
        objectives: ['Symulowany ślad Wireshark 4-ramkowego FT vs pełnego EAP', 'Profil Catalyst 9800 11k/v/r'],
        steps: [
          'Porównaj liczbę ramek i rund RADIUS: pełny 802.1X EAP vs OKC vs 802.11r Over-the-Air FT.',
          'Zbuduj tabelę zgodności iOS, Windows, Android i starych skanerów magazynowych wobec czystego FT vs Adaptive 11r.',
          'Skonfiguruj czysto `assisted-roaming neighbor-list`, `wireless bss-transition` i `no security ft over-the-ds`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. wifi-std-80211w-pmf-80211h-dfs
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-80211w-pmf-80211h-dfs',
    {
      title: 'IEEE 802.11w (PMF) захист від Deauth та відповідність радарам 802.11h TPC/DFS',
      designBrief:
        'Дослідити, як IEEE 802.11w Protected Management Frames (PMF) автентифікує/шифрує unicast і broadcast захищені кадри керування (`Deauth`, `Disassoc`, `Action`) плюс `SA Query`, і як IEEE 802.11h TPC/DFS забезпечує захист радарів 5 GHz (`CAC`, `CSA`, `NOP`).',
      overview:
        'До **IEEE 802.11w (`PMF`, Protected Management Frames)** будь-хто в радіусі радіодії міг підробити незашифрований кадр `Deauthentication` або `Disassociation` із BSSID точки доступу й викинути всіх клієнтів офлайн. PMF захищає unicast/broadcast стійкі кадри керування через `BIP` (`CMAC/GMAC`) + перевірку `SA Query` — і є **обов’язковим на WPA3 та 6 GHz**. Водночас **IEEE 802.11h** регулює **співіснування в 5 GHz** через **Transmit Power Control (`TPC`)** і **Dynamic Frequency Selection (`DFS`)** для виявлення радарів (`CAC`, `CSA`, 30-хв `NOP`).',
      keyConcepts: [
        {
          term: 'Обсяг захисту 802.11w PMF і що лишається незахищеним',
          detail: 'PMF шифрує/автентифікує **unicast** стійкі кадри керування (`Deauth`, `Disassoc`, стійкі `Action`, як `11k/v`) ключем `PTK`, і підписує **broadcast/multicast** `Deauth/Disassoc` ключем **`IGTK` (`BIP-CMAC-128` або `BIP-GMAC-256`)**. **Обмеження**: Beacon, Probe, Auth та Assoc кадри залишаються **незашифрованими** — отже RF-глушіння та флуд підробленими beacon усе ще можливі.'
        },
        {
          term: 'Механізм SA Query (Security Association Query)',
          detail: 'Якщо надходить підроблений незашифрований `Association Request` для вже підключеного PMF-клієнта, AP відмовляється сліпо обривати живу сесію. Натомість вона надсилає зашифрований **`SA Query Request`** поверх поточного `PTK`. Якщо справжній клієнт відповідає (`SA Query Response`), підробка ігнорується; якщо мовчить (клієнт справді перезавантажився), старий стан безпечно очищається.'
        },
        {
          term: 'Життєвий цикл радарів 802.11h TPC та DFS (CAC / CSA / NOP)',
          detail: 'На **DFS-каналах 5 GHz** (`UNII-2 / UNII-2e`, наприклад ETSI ch `52–140`) AP мусять виконати **Channel Availability Check (`CAC`, типово 60 с; 10 хв на каналах метеорадара EU ch `120–128`)** перед початком передачі. При виявленні радарного сигналу AP транслює **`CSA` (`Channel Switch Announcement`)**, евакуюється протягом **10 с** і ставить канал у **Non-Occupancy Period (`NOP`, 30 хв)**. **TPC** оголошує обмеження потужності в beacon/action кадрах.'
        }
      ],
      architectureDetails: [
        'Ризик PMF `Optional` проти `Mandatory`: `PMF Optional` на WPA2 дозволяє змішаних клієнтів і захищає сумісних із PMF — але атакуючі все одно можуть даунгрейдити/спуфити non-PMF клієнтів. `PMF Mandatory` блокує старі сканери/IoT без підтримки 802.11w (і є **безальтернативним** на WPA3-only та всіх 6 GHz SSID).',
        'Операційний вплив хибних спрацьовувань DFS: сусідні аеропортові/метеорадари — або навіть нерадарні імпульсні блоки живлення чи неекрановане обладнання — здатні викликати евакуації DFS (`CSA`), на мить скидаючи голосові дзвінки, поки клієнти переходять (деякі старі драйвери ігнорують `CSA` і повністю відключаються на 5+ секунд!).',
        'Передумова та попередження про ризик: ніколи не розміщуйте критичний VoWiFi або швидкісні навантажувачі AGV на каналах європейського метеорадара (`120–128`, 10-хвилинний CAC!), якщо сусідній аеропорт провокує часті події DFS; спершу перевірте локальну радарну статистику через спектр/RRM.',
        'Детермінований відкат: виключайте шумні радарні канали вибірково зі списку DCA 5 GHz, замість того щоб сліпо вимикати весь DFS (повне вимкнення DFS залишає замало непересічних каналів 5 GHz у щільних офісах). Для PMF зберігайте безпечний профіль відкату `optional` лише на ізольованих 2.4/5 GHz WPA2 legacy SSID.'
      ],
      cliTitles: [
        'Обов’язковий PMF та керування DFS-каналами на Catalyst 9800 (Simulated)',
        'Аудит станів PMF клієнтів та історії радарних подій DFS (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless client detail` підтверджує `PMF=Required` (узгоджено `802.11w` / `IGTK`), а `show ap dot11 5ghz rrm channel` показує активні канали 5 GHz без підтверджено шумних метеорадарних каналів EU (частота радарних подій строго залежить від географії об’єкта).',
      comparisonTable: {
        title: 'Довідник станів PMF (802.11w) і таймерів DFS',
        headers: ['Параметр / Таймер', 'Налаштування / Стандартне значення', 'Захист / Поведінка', 'Операційне застереження'],
        rows: [
          ['**PMF Вимкнено**', 'Off', 'Нуль захисту від підробки deauth/disassoc', 'Заборонено на WPA3-only та 6 GHz'],
          ['**PMF Опційно**', 'WPA2 Transition', 'Захищає 11w-клієнтів; пускає legacy', 'Legacy-клієнти лишаються вразливими до spoofed deauth'],
          ['**PMF Обов’язково**', 'Required (`6 GHz / WPA3`)', 'Блокує незашифровані Deauth/Disassoc + `SA Query`', 'Відключає старі сканери/IoT без 11w'],
          ['**DFS `CAC` / `NOP`**', '60 с (EU ch 120–128: **10 хв**) / **30 хв**', 'Звільнити радарний канал за 10 с через `CSA`', 'Клієнти, що повільно читають `CSA`, коротко обриваються']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі клієнти в одному крилі одночасно відключаються на 5–10 секунд щодня вдень, у логах AP — `Radar detected`',
          causes: [
            'Справжній аеропортовий/метеорологічний радар або локальні промислові EMI-імпульси запустили евакуацію `802.11h DFS` (`CSA`).',
            'Старі драйвери клієнтів не відпрацювали `CSA` плавно і виконали повну повторну асоціацію.'
          ],
          resolution: [
            'Перегляньте `show logging | include RADAR` і `show ap dot11 5ghz rrm channel`, щоб знайти повторювані канали.',
            'Виключіть із DCA лише хронічно уражені канали (або перевірте джерела хибних імпульсів поруч); уникайте сліпої заборони всіх DFS, якщо критична ємність.'
          ]
        },
        {
          symptom: 'Клієнт миттєво зазнає збою асоціації 802.11 із причиною `PMF mismatch` після увімкнення `security pmf mandatory`',
          causes: [
            'Чипсет Wi-Fi клієнта або застарілий драйвер не підтримує `802.11w` / `BIP`, або профіль сапліканта явно вимкнув PMF.'
          ],
          resolution: [
            'Оновіть драйвер/профіль ОС клієнта для увімкнення PMF (`Required`/`Optional`) або перенесіть немодернізоване залізо на окремий сегментований WPA2-Optional SSID (лише 2.4/5 GHz).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи зупиняє IEEE 802.11w (PMF) *усі* Wi-Fi атаки відмови в обслуговуванні (DoS)?',
          a: 'B1-B2: Ні — він зупиняє підроблені команди відключення, а не радіоглушилки. Детальніше рівня Senior: PMF захищає **unicast і broadcast стійкі кадри керування** (`Deauth`, `Disassoc`, стійкі `Action`) та додає **`SA Query`** проти підроблених повторних асоціацій. Він **не** шифрує Beacon, Probe, Auth чи Assoc кадри й не рятує від фізичного глушіння Layer 1 або флуду ефірного часу CSMA/CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Як процедура `SA Query` захищає активного клієнта, коли атакуючий надсилає підроблений Association Request?',
          a: 'B1-B2: AP ставить справжньому підключеному пристрою зашифроване запитання перш ніж скинути з’єднання. Детальніше рівня Senior: замість негайного скидання живої сесії при отриманні незашифрованого `Assoc/Reassoc Request` із MAC клієнта AP надсилає зашифрований `SA Query Request` поверх наявного `PTK`. Валідна відповідь зберігає реальну сесію і відкидає підробку.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому європейські канали 5 GHz 120, 124 і 128 інколи чекають 10 хвилин перед початком передачі AP?',
          a: 'B1-B2: Ці канали перетинаються з європейським метеорадаром, тому правила вимагають довшої тихої перевірки ефіру. Детальніше рівня Senior: за правилами **ETSI 802.11h DFS** стандартні DFS-канали потребують **60-секундного `CAC`**, тоді як канали метео/доплерівського радара (`5600–5650 MHz`, ch `120–128`) вимагають **10-хвилинного тихого `CAC`** перед випромінюванням RF.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому компроміс видалення ВСІХ DFS-каналів із корпоративного плану DCA 5 GHz?',
          a: 'B1-B2: Ви уникаєте радарних викидів, але втрачаєте чисті канали й отримуєте сильні завади в щільних будівлях. Детальніше рівня Senior: Non-DFS 5 GHz (`UNII-1` + `UNII-3`, залежно від регіону) дає значно менше каналів 20/40 MHz — часто лише 4–9×20 MHz — гарантуючи тяжкий CCI на багатоповерхових офісах. Точкове виключення хронічно шумних радарних каналів набагато краще за суцільну заборону DFS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розбір трейсу PMF SA Query та план виключення DFS на майданчику',
        objectives: ['Симульовані нотатки декодування Wireshark `Deauth/SA Query`', 'Таблиця каналів DFS ETSI 5 GHz'],
        steps: [
          'Простежте різницю між незашифрованим спуфом `Deauth` (без PMF) і відхиленим спуфом + `SA Query` (PMF mandatory).',
          'Визначте місцеві регуляторні канали: non-DFS, 60 с CAC та 10 хв метеорадарного CAC (`ch 120–128` EU).',
          'Задокументуйте, чому повна заборона `no DFS` шкодить багатоповерховому реюзу порівняно з видаленням лише підтверджених радарних каналів.'
        ]
      }
    },
    {
      title: 'Ochrona przed Deauth IEEE 802.11w (PMF) oraz zgodność z radarami 802.11h TPC/DFS',
      designBrief:
        'Przeanalizuj, jak IEEE 802.11w Protected Management Frames (PMF) uwierzytelnia/szyfruje unicastowe i broadcastowe ramki zarządzające (`Deauth`, `Disassoc`, `Action`) plus `SA Query`, a także jak 802.11h TPC/DFS egzekwuje ochronę radarów 5 GHz (`CAC`, `CSA`, `NOP`).',
      overview:
        'Przed **IEEE 802.11w (`PMF`, Protected Management Frames)** każdy w zasięgu radiowym mógł sfałszować nieszyfrowaną ramkę `Deauthentication` lub `Disassociation` z BSSID AP i rozłączyć wszystkich klientów. PMF chroni odporne ramki zarządzające unicast/broadcast za pomocą `BIP` (`CMAC/GMAC`) + `SA Query` — i jest **obowiązkowy dla WPA3 oraz 6 GHz**. Z kolei **IEEE 802.11h** reguluje **współistnienie w 5 GHz** przez **Transmit Power Control (`TPC`)** i **Dynamic Frequency Selection (`DFS`)** (`CAC`, `CSA`, 30-min `NOP`).',
      keyConcepts: [
        {
          term: 'Zakres 802.11w PMF i co pozostaje niechronione',
          detail: 'PMF szyfruje/uwierzytelnia **unicastowe** odporne ramki zarządzające (`Deauth`, `Disassoc`, odporne `Action` jak `11k/v`) kluczem `PTK` i podpisuje **broadcast/multicast** `Deauth/Disassoc` kluczem **`IGTK` (`BIP-CMAC-128` lub `BIP-GMAC-256`)**. **Ograniczenie**: ramki Beacon, Probe, Auth i Assoc pozostają **nieszyfrowane** — więc zagłuszanie RF i zalewanie fałszywymi beaconami nadal działają.'
        },
        {
          term: 'Mechanizm SA Query (Security Association Query)',
          detail: 'Gdy nadejdzie sfałszowany nieszyfrowany `Association Request` dla już połączonego klienta PMF, AP nie zrywa ślepo aktywnej sesji. Zamiast tego wysyła zaszyfrowany **`SA Query Request`** po bieżącym `PTK`. Odpowiedź realnego klienta (`SA Query Response`) zachowuje sesję i odrzuca fałszerstwo; brak odpowiedzi bezpiecznie czyści stary stan.'
        },
        {
          term: 'Cykl życia radarów 802.11h TPC i DFS (CAC / CSA / NOP)',
          detail: 'Na kanałach **DFS 5 GHz** (`UNII-2 / UNII-2e`, np. ETSI ch `52–140`) AP musi wykonać **Channel Availability Check (`CAC`, typowo 60 s; 10 min na kanałach radarów pogodowych EU ch `120–128`)** przed nadawaniem. Po wykryciu radaru AP rozgłasza **`CSA` (`Channel Switch Announcement`)**, opuszcza kanał w **10 s** i blokuje go w **Non-Occupancy Period (`NOP`, 30 min)**. **TPC** ogłasza limity mocy.'
        }
      ],
      architectureDetails: [
        'Ryzyko PMF `Optional` vs `Mandatory`: `PMF Optional` na WPA2 chroni klientów z 11w i dopuszcza legacy — ale atakujący dalej mogą podszywać się pod deauth dla klientów bez PMF. `PMF Mandatory` odcina stare skanery/IoT bez 802.11w (jest **bezwzględnie wymagany** na czystym WPA3 i całym 6 GHz).',
        'Wpływ fałszywych alarmów DFS: pobliskie radary lotnicze/pogodowe — albo impulsowe zasilacze czy nieekranowane maszyny — mogą wyzwalać ewakuacje DFS (`CSA`), na chwilę zrywając rozmowy głosowe (starsze sterowniki ignorują `CSA` i rozłączają się na 5+ sekund!).',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie wdrażaj krytycznego VoWiFi ani szybkich wózków AGV na europejskich kanałach radarów pogodowych (`120–128`, 10-minutowy CAC!), jeśli pobliskie lotnisko wywołuje częste zdarzenia DFS; najpierw zbadaj historię widma/RRM.',
        'Deterministyczne wycofanie: wykluczaj hałaśliwe kanały radarowe selektywnie z listy DCA 5 GHz zamiast wyłączać cały DFS (wyłączenie całego DFS zostawia za mało kanałów w gęstych biurach). Dla PMF zachowaj awaryjny profil `optional` tylko na izolowanych legacy SSID WPA2 2.4/5 GHz.'
      ],
      cliTitles: [
        'Obowiązkowy PMF i zarządzanie kanałami DFS na Catalyst 9800 (Simulated)',
        'Audyt stanów PMF klientów i historii zdarzeń radarowych DFS (Simulated)'
      ],
      expected:
        'Simulated evidence: `show wireless client detail` potwierdza `PMF=Required` (`802.11w` / `IGTK`), a `show ap dot11 5ghz rrm channel` dokumentuje aktywne kanały 5 GHz z wykluczeniem potwierdzonych kanałów radarowych EU (częstość radarów zależy wyłącznie od lokalizacji).',
      comparisonTable: {
        title: 'Referencja stanów PMF (802.11w) i timerów DFS',
        headers: ['Parametr / Timer', 'Ustawienie / Wartość standardowa', 'Ochrona / Zachowanie', 'Uwaga operacyjna'],
        rows: [
          ['**PMF Wyłączony**', 'Off', 'Zero ochrony przed spoofed deauth/disassoc', 'Zabronione na WPA3-only i 6 GHz'],
          ['**PMF Opcjonalny**', 'WPA2 Transition', 'Chroni klientów 11w; dopuszcza legacy', 'Klienci legacy pozostają podatni na spoofed deauth'],
          ['**PMF Obowiązkowy**', 'Required (`6 GHz / WPA3`)', 'Blokuje nieszyfrowane Deauth/Disassoc + `SA Query`', 'Odłącza stare skanery/IoT bez 11w'],
          ['**DFS `CAC` / `NOP`**', '60 s (EU ch 120–128: **10 min**) / **30 min**', 'Opuszczenie kanału w 10 s przez `CSA`', 'Wolni klienci ignorujący `CSA` mają krótkie zerwanie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszyscy klienci w jednym skrzydle rozłączają się na 5–10 sekund każdego popołudnia z logiem AP `Radar detected`',
          causes: [
            'Prawdziwy radar lotniskowy/pogodowy lub lokalne impulsy przemysłowe EMI wyzwoliły ewakuację `802.11h DFS` (`CSA`).',
            'Stare sterowniki nie podążyły płynnie za `CSA` i wymusiły pełną ponowną asocjację.'
          ],
          resolution: [
            'Sprawdź `show logging | include RADAR` oraz `show ap dot11 5ghz rrm channel`, aby zidentyfikować powtarzające się kanały.',
            'Wyklucz z DCA tylko stale dotknięte kanały (lub sprawdź zakłócające urządzenia); unikaj wyłączania całego DFS, jeśli potrzebna jest pojemność.'
          ]
        },
        {
          symptom: 'Klient kończy asocjację 802.11 błędem `PMF mismatch` od razu po włączeniu `security pmf mandatory`',
          causes: [
            'Chipset Wi-Fi lub przestarzały sterownik nie wspiera `802.11w` / `BIP`, albo profil suplikanta jawnie wyłączył PMF.'
          ],
          resolution: [
            'Zaktualizuj sterownik/profil OS klienta do PMF (`Required`/`Optional`) lub przenieś nieaktualizowalny sprzęt na osobne SSID WPA2-Optional (tylko 2.4/5 GHz).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy IEEE 802.11w (PMF) zatrzymuje *wszystkie* ataki DoS na Wi-Fi?',
          a: 'B1-B2: Nie — blokuje fałszywe ramki rozłączania, ale nie zagłuszarki radiowe. Szczegół Senior: PMF chroni **unicastowe i broadcastowe odporne ramki zarządzające** (`Deauth`, `Disassoc`, odporne `Action`) oraz dodaje **`SA Query`** przeciw sfałszowanym reasocjacjom. **Nie** szyfruje Beacon, Probe, Auth ani Assoc i nie chroni przed fizycznym zagłuszaniem Layer 1 lub zalewaniem CSMA/CA.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak procedura `SA Query` chroni aktywnego klienta, gdy atakujący wysyła sfałszowany Association Request?',
          a: 'B1-B2: AP zadaje prawdziwemu połączonemu urządzeniu zaszyfrowane pytanie zanim zerwie sesję. Szczegół Senior: zamiast natychmiast kasować sesję po otrzymaniu nieszyfrowanego `Assoc/Reassoc Request` z MAC klienta, AP wysyła zaszyfrowany `SA Query Request` po istniejącym `PTK`. Poprawna odpowiedź utrzymuje realne połączenie i odrzuca fałszerstwo.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego europejskie kanały 5 GHz 120, 124 i 128 potrzebują czasem 10 minut zanim AP zacznie nadawać?',
          a: 'B1-B2: Te kanały pokrywają się z europejskimi radarami pogodowymi, więc przepisy wymuszają dłuższy cichy nasłuch. Szczegół Senior: według **ETSI 802.11h DFS** standardowe kanały DFS wymagają **60-sekundowego `CAC`**, podczas gdy pasmo radarów pogodowych (`5600–5650 MHz`, ch `120–128`) wymusza **10-minutowy cichy `CAC`** przed emisją RF.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki jest kompromis usunięcia WSZYSTKICH kanałów DFS z firmowego planu DCA 5 GHz?',
          a: 'B1-B2: Unikasz wyrzuceń radarowych, ale brakuje czystych kanałów i pojawiają się silne zakłócenia w gęstych budynkach. Szczegół Senior: non-DFS 5 GHz (`UNII-1` + `UNII-3` zależnie od regionu) oferuje znacznie mniej kanałów 20/40 MHz — często tylko 4–9×20 MHz — gwarantując ciężkie CCI na wielu piętrach. Punktowe wykluczanie kanałów radarowych jest lepsze od całkowitego zakazu DFS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza śladu PMF SA Query oraz plan wykluczeń DFS dla obiektu',
        objectives: ['Symulowane notatki dekodowania Wireshark `Deauth/SA Query`', 'Tabela kanałów DFS ETSI 5 GHz'],
        steps: [
          'Prześledź różnicę między nieszyfrowanym spoofem `Deauth` (bez PMF) a odrzuconym spoofem + `SA Query` (PMF mandatory).',
          'Wskaż lokalne kanały regulacyjne: non-DFS, 60 s CAC i 10 min CAC radarów pogodowych (`ch 120–128` EU).',
          'Udokumentuj, dlaczego całkowity zakaz `no DFS` psuje reużycie wielopiętrowe w porównaniu do wykluczenia wyłącznie potwierdzonych kanałów.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. wifi-std-wpa2-wpa3-enterprise
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-wpa2-wpa3-enterprise',
    {
      title: 'WPA2-Enterprise проти WPA3-Enterprise: GCMP-256 / 192-bit CNSA, пастки Transition Mode та EAP-TLS / TEAP (RFC 9930)',
      designBrief:
        'Зіставити WPA2-Enterprise (`CCMP-128/SHA-1`) із WPA3-Enterprise (`CCMP-128/SHA-256`, обов’язковий PMF) і WPA3-Enterprise 192-bit (`GCMP-256`, набір CNSA), викрити пастки даунгрейду Transition Mode і чітко розрізнити **RFC 9930 (TEAP v1, лютий 2026)** та історичний **RFC 7170**.',
      overview:
        'Сучасна корпоративна безпека Wi-Fi 802.1X спирається на **WPA3-Enterprise** у парі з **EAP-TLS** або **EAP-TEAP**. Стандартний WPA3-Enterprise зберігає `CCMP-128` (опційний `GCMP-256` на IOS-XE 17.18+ / 6 GHz), роблячи обов’язковими **SHA-256 AKM** та **PMF (`802.11w`)**. **WPA3-Enterprise 192-bit** відповідає CNSA (`GCMP-256`, `HMAC-SHA-384`, `BIP-GMAC-256`, `ECDSA P-384`/`RSA 3072+`) — строго відсікаючи старі сапліканти й CA. Водночас **EAP-TEAP** (ланцюгова автентифікація машини й користувача в одному TLS-тунелі) отримав офіційне оновлення у лютому 2026 року через **IETF RFC 9930**, який **замінює історичний RFC 7170**.',
      keyConcepts: [
        {
          term: 'WPA2-Ent проти WPA3-Ent проти WPA3-Ent 192-bit (CNSA)',
          detail: '**WPA2-Ent**: `CCMP-128`, `SHA-1` AKM, PMF опційно/вимкнено. **WPA3-Ent (Стандарт)**: `CCMP-128` (або `GCMP-256` у сучасних релізах 6 GHz/Wi-Fi 7), `802.1X-SHA256`, **PMF обов’язково**. **WPA3-Ent 192-bit**: шифр даних `GCMP-256`, `Suite-B-192` (`SHA-384`, `BIP-GMAC-256`), вимагає сертифікатів **≥384-bit ECDSA (або ≥3072-bit RSA)** наскрізь через RADIUS/ISE, CA та кожен ендпоінт.'
        },
        {
          term: 'Пастки Transition Mode (даунгрейд і блокування 6 GHz)',
          detail: 'WPA3-Enterprise Transition Mode рекламує обидва AKM: WPA2 (`SHA-1`) і WPA3 (`SHA-256`) із `PMF Optional`. Пастка 1: **Заборонено на 6 GHz** (6 GHz відкидає опційний PMF / WPA2). Пастка 2: **Тихий даунгрейд** — старі сапліканти Windows/Linux або баговані драйвери підключаються через WPA2 або ламаються на PMF-рукостисканні, поки адміни вважають, що їх захищає WPA3.'
        },
        {
          term: 'EAP-TLS проти EAP-TEAP (RFC 9930 замінює історичний RFC 7170)',
          detail: '**EAP-TLS** (клієнтський + серверний сертифікати X.509) лишається золотим стандартом стійкої до фішингу взаємної автентифікації. **EAP-TEAP** забезпечує **ланцюгову автентифікацію** (сертифікат машини + сертифікат/автентифікація користувача в одному TLS-тунелі для політик Cisco ISE DACL/posture). **Оновлення стандартів**: **RFC 9930** (*Tunnel Extensible Authentication Protocol Version 1*, лютий 2026) офіційно **замінює (obsoletes) історичний RFC 7170**, усуваючи криптографічні та TLS 1.3 неоднозначності — перевіряйте сумісність версій ISE/саплікантів перед припущенням про повний паритет RFC 9930.'
        }
      ],
      architectureDetails: [
        'Пастка ланцюга сертифікатів у режимі 192-bit: увімкнення **WPA3-Enterprise 192-bit (`Suite-B-192`)** миттєво ламається, якщо БУДЬ-ЯКА ланка PKI — Root CA, Issuing CA, EAP-сертифікат Cisco ISE або сертифікат клієнта — використовує `RSA 2048` чи `SHA-256` ECDSA P-256 замість `ECDSA P-384` / `RSA ≥3072` із `SHA-384`!',
        'Еволюція шифрів Cisco Catalyst 9800 + IOS-XE 17.18+: звіряйте точні release notes перед впровадженням `GCMP-256` на змішаному парку Wi-Fi 6E/7; старіші 6 GHz ноутбуки можуть потребувати узгодження `CCMP-128` + `GCMP-256` або оновлених драйверів Intel/Qualcomm.',
        'Передумова та попередження про ризик: перемикання корпоративного `dot1x` SSID напряму з `WPA2-Ent` на `WPA3-Ent Mandatory` або `192-bit` зламає кожен профіль Windows/Linux/сканера без готовності PMF/SHA-256/Suite-B CA. Завжди пілотуйте окремий **новий WPA3 SSID** (або поетапну міграцію через MDM/Intune) перед вимкненням WPA2.',
        'Детермінований відкат: залишайте старий корпоративний WLAN `WPA2` недоторканим на 2.4/5 GHz під час поетапної роздачі MDM-профілів, прив’язуючи новий профіль **WPA3-Enterprise** на окремий WLAN ID/політику, поки телеметрія не покаже >99% готовності пристроїв.'
      ],
      cliTitles: [
        'WLAN WPA3-Enterprise Catalyst 9800 (готовий до 6 GHz / Wi-Fi 7) (Simulated)',
        'Перевірка шифру WPA3-Enterprise, AKM і статусу RADIUS/EAP (Simulated)'
      ],
      expected:
        'Simulated evidence: `WLAN-CORP-WPA3ENT` примусово застосовує `dot1x-sha256` + `security pmf mandatory`, `show wireless client detail` підтверджує узгоджений шифр `WPA3-Ent` (`CCMP-128` або `GCMP-256` залежно від релізу/клієнта) та успіх RADIUS `EAP-TLS`/`EAP-TEAP` на лабораторному ISE `192.0.2.10`.',
      comparisonTable: {
        title: 'Порівняння корпоративних наборів безпеки 802.1X',
        headers: ['Режим', 'Шифр / Хеш / AKM', 'Вимога PMF', 'Поріг сертифікатів / сумісності'],
        rows: [
          ['**WPA2-Enterprise**', '`CCMP-128` / `SHA-1`', 'Опційно / Вимк.', 'Найширша сумісність legacy; **заборонено на 6 GHz**'],
          ['**WPA3-Ent Transition**', 'Змішані `SHA-1` + `SHA-256`', 'Опційно', 'Лише 2.4/5 GHz; **ризик тихого даунгрейду**'],
          ['**WPA3-Ent (Стандарт)**', '`CCMP-128` (або `GCMP-256`) / `SHA-256`', '**Обов’язково**', 'Стандартний корпоративний базовий рівень; потрібен на 6 GHz'],
          ['**WPA3-Ent 192-bit (CNSA)**', '`GCMP-256` / `SHA-384` / `BIP-GMAC-256`', '**Обов’язково**', '**Строгий PKI**: ECDSA P-384 або RSA ≥3072 по всьому ланцюгу']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти падають на `WPA3-Enterprise 192-bit` одразу під час TLS ServerHello до початку автентифікації користувача',
          causes: [
            'Серверний EAP-сертифікат Cisco ISE, Root CA або сертифікат клієнта використовує `RSA 2048` / `SHA-256` замість `ECDSA P-384` / `RSA ≥3072` із підписом `SHA-384`.',
            'ОС сапліканта не підтримує `Suite-B-192` / `GCMP-256`.'
          ],
          resolution: [
            'Перевірте розміри ключів і алгоритми підпису всього ланцюга (`openssl x509 -noout -text`); випустіть сертифікати `P-384`/`SHA-384` для ISE і клієнтів або тимчасово перейдіть на стандартний `WPA3-Enterprise` (`SHA-256`), якщо PKI ще не готовий.'
          ]
        },
        {
          symptom: 'Новий ноутбук Wi-Fi 6E чудово працює на 5 GHz через `Transition Mode` SSID, але не бачить/не підключається до 6 GHz',
          causes: [
            'Wi-Fi 6E/7 вимагає чистого `WPA3` + `PMF Mandatory` на 6 GHz; профіль `Transition Mode` із `PMF Optional` не може транслюватися на 6 GHz.'
          ],
          resolution: [
            'Створіть окремий чистий `WPA3-Enterprise` (`pmf mandatory`) SSID/профіль для 6 GHz і сучасних пристроїв через MDM, залишивши Transition Mode лише на 2.4/5 GHz до виведення legacy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яка реальна пастка PKI спрацьовує, коли архітектор необдумано ставить галочку «WPA3-Enterprise 192-bit»?',
          a: 'B1-B2: Старі корпоративні сертифікати 2048-bit миттєво перестають працювати і на ISE, і на ноутбуках. Детальніше рівня Senior: **192-bit CNSA (`Suite-B-192`)** примушує використовувати `GCMP-256`, `HMAC-SHA-384`, `BIP-GMAC-256` та вимагає, щоб **кожен** сертифікат у ланцюгу — Root CA, Issuing CA, ISE EAP та клієнти — мав `ECDSA P-384` (або `RSA ≥3072`) із `SHA-384`. Більшість підприємств спершу впроваджує стандартний **WPA3-Enterprise (`SHA-256`)**, якщо держполітика не вимагає CNSA.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер має розрізняти RFC 9930 та історичний RFC 7170 при захисті дизайну EAP-TEAP?',
          a: 'B1-B2: RFC 9930 — новий офіційний стандарт TEAP 2026 року, який замінив старіший RFC 7170. Детальніше рівня Senior: історичний **RFC 7170** (2014) мав неоднозначності щодо прив’язки TLV, внутрішніх методів та інтеграції сучасного TLS 1.3 — це викликало баги сумісності між вендорами. **RFC 9930** (лютий 2026) офіційно замінює (`obsoletes`) RFC 7170 як чинний Standards Track для TEAP v1, хоча потрібно звіряти точну підтримку у версіях ISE/Windows.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому WPA3-Enterprise Transition Mode дозволений на 5 GHz, але повністю заборонений на 6 GHz?',
          a: 'B1-B2: 6 GHz — чистий новий діапазон без старих пристроїв, тож стандарти з першого дня вимагають строгого WPA3 та PMF. Детальніше рівня Senior: Transition Mode оголошує спадкові `SHA-1` AKM з `PMF Optional`, що порушує правила безпеки Wi-Fi Alliance для 6 GHz, де обов’язкові `PMF` (`802.11w`) і стійкі AKM WPA3 (`dot1x-sha256` / `SAE` / `OWE`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому EAP-TLS або EAP-TEAP кращі за PEAP-MSCHAPv2 у сучасних zero-trust бездротових архітектурах?',
          a: 'B1-B2: Сертифікати не можна виманити фішингом чи зламати, як паролі, а TEAP перевіряє І ноутбук, І користувача за один вхід. Детальніше рівня Senior: `PEAP-MSCHAPv2` спирається на слабкі хеші паролів NTLM, вразливі до офлайн-підбору, якщо користувач пропустить валідацію сертифіката сервера. **EAP-TLS** забезпечує стійку до фішингу взаємну X.509-автентифікацію; **EAP-TEAP** чисто об’єднує ідентичність машини та користувача в одному захищеному TLS-тунелі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит ланцюга PKI для WPA3-Ent проти 192-bit CNSA і дизайн ланцюгового TEAP',
        objectives: ['Огляд RFC 9930', 'Чеклист синтетичних сертифікатів Root/ISE/Client'],
        steps: [
          'Порівняйте розміри ключів/хеші типового корпоративного `RSA-2048 / SHA-256` CA із вимогами `WPA3-Ent 192-bit` `ECDSA P-384 / SHA-384`.',
          'Побудуйте діаграму ланцюгового потоку автентифікації `EAP-TEAP` (`Outer TLS -> Machine Cert -> User Auth`) у політиках Cisco ISE.',
          'Задокументуйте план міграції з двома SSID через MDM із `WPA2-Ent` -> `WPA3-Ent` без блокування переходу на 6 GHz.'
        ]
      }
    },
    {
      title: 'WPA2-Enterprise vs WPA3-Enterprise: GCMP-256 / 192-bit CNSA, pułapki Transition Mode oraz EAP-TLS / TEAP (RFC 9930)',
      designBrief:
        'Porównaj WPA2-Enterprise (`CCMP-128/SHA-1`) z WPA3-Enterprise (`CCMP-128/SHA-256`, obowiązkowy PMF) i WPA3-Enterprise 192-bit (`GCMP-256`, CNSA), ujawnij pułapki downgrade w Transition Mode oraz rozróżnij **RFC 9930 (TEAP v1, luty 2026)** od historycznego **RFC 7170**.',
      overview:
        'Nowoczesne korporacyjne bezpieczeństwo 802.1X opiera się na **WPA3-Enterprise** z **EAP-TLS** lub **EAP-TEAP**. Standardowy WPA3-Enterprise zachowuje `CCMP-128` (opcjonalnie `GCMP-256` w IOS-XE 17.18+ / 6 GHz), wymuszając **SHA-256 AKM** i **PMF (`802.11w`)**. **WPA3-Enterprise 192-bit** odpowiada CNSA (`GCMP-256`, `HMAC-SHA-384`, `BIP-GMAC-256`, `ECDSA P-384`/`RSA 3072+`), rygorystycznie odrzucając starsze suplikanty i CA. Tymczasem **EAP-TEAP** (łańcuchowe uwierzytelnianie maszyny i użytkownika w jednym tunelu TLS) został w lutym 2026 roku oficjalnie zaktualizowany przez **IETF RFC 9930**, który **zastępuje (obsoletes) historyczny RFC 7170**.',
      keyConcepts: [
        {
          term: 'WPA2-Ent vs WPA3-Ent vs WPA3-Ent 192-bit (CNSA)',
          detail: '**WPA2-Ent**: `CCMP-128`, `SHA-1` AKM, PMF opcjonalny/wyłączony. **WPA3-Ent (Standard)**: `CCMP-128` (lub `GCMP-256` w nowszych wydaniach 6 GHz/Wi-Fi 7), `802.1X-SHA256`, **PMF obowiązkowy**. **WPA3-Ent 192-bit**: szyfr danych `GCMP-256`, `Suite-B-192` (`SHA-384`, `BIP-GMAC-256`), wymaga certyfikatów **≥384-bit ECDSA (lub ≥3072-bit RSA)** na całej ścieżce RADIUS/ISE, CA i klientów.'
        },
        {
          term: 'Pułapki Transition Mode (downgrade i blokady 6 GHz)',
          detail: 'WPA3-Enterprise Transition Mode ogłasza oba AKM: WPA2 (`SHA-1`) i WPA3 (`SHA-256`) z `PMF Optional`. Pułapka 1: **Zabroniony na 6 GHz** (6 GHz odrzuca opcjonalny PMF / WPA2). Pułapka 2: **Cichy downgrade** — starsze suplikanty Windows/Linux lub błędne sterowniki łączą się po WPA2 albo zrywają negocjację PMF.'
        },
        {
          term: 'EAP-TLS vs EAP-TEAP (RFC 9930 zastępuje historyczny RFC 7170)',
          detail: '**EAP-TLS** (certyfikaty X.509 klienta + serwera) to złoty standard odpornego na phishing uwierzytelniania wzajemnego. **EAP-TEAP** umożliwia **uwierzytelnianie łańcuchowe** (certyfikat maszyny + certyfikat/hasło użytkownika w jednym tunelu TLS dla polityk Cisco ISE DACL/posture). **Aktualizacja standardów**: **RFC 9930** (*Tunnel Extensible Authentication Protocol Version 1*, luty 2026) formalnie **zastępuje (obsoletes) historyczny RFC 7170**, usuwając niejasności krypto/TLS 1.3 — zawsze sprawdzaj zgodność wersji ISE/suplikantów.'
        }
      ],
      architectureDetails: [
        'Pułapka łańcucha certyfikatów w trybie 192-bit: włączenie **WPA3-Enterprise 192-bit (`Suite-B-192`)** kończy się natychmiastowym błędem, jeśli KTÓREKOLWIEK ogniwo PKI — Root CA, Issuing CA, certyfikat EAP ISE lub certyfikat klienta — używa `RSA 2048` albo `SHA-256` ECDSA P-256 zamiast `ECDSA P-384` / `RSA ≥3072` z `SHA-384`!',
        'Ewolucja szyfrów Cisco Catalyst 9800 + IOS-XE 17.18+: przed wdrożeniem `GCMP-256` na mieszanej flocie Wi-Fi 6E/7 sprawdź notatki wydań; starsze laptopy 6 GHz mogą wymagać zgodności `CCMP-128` + `GCMP-256` lub aktualizacji sterowników Intel/Qualcomm.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie produkcyjnego SSID `dot1x` wprost z `WPA2-Ent` na `WPA3-Ent Mandatory` lub `192-bit` zepsuje każdy profil Windows/Linux/skanera bez gotowości PMF/SHA-256/Suite-B CA. Zawsze uruchamiaj pilotażowy **nowy SSID WPA3** (lub etapowy rollout przez MDM/Intune) przed wyłączeniem WPA2.',
        'Deterministyczne wycofanie: utrzymuj dotychczasowy firmowy WLAN `WPA2` na 2.4/5 GHz podczas etapowego wdrażania profili MDM, przypisując nowy profil **WPA3-Enterprise** do osobnego ID WLAN/polityki do osiągnięcia >99% gotowości floty.'
      ],
      cliTitles: [
        'WLAN WPA3-Enterprise Catalyst 9800 (gotowy do 6 GHz / Wi-Fi 7) (Simulated)',
        'Weryfikacja szyfru WPA3-Enterprise, AKM oraz statusu RADIUS/EAP (Simulated)'
      ],
      expected:
        'Simulated evidence: `WLAN-CORP-WPA3ENT` wymusza `dot1x-sha256` + `security pmf mandatory`, `show wireless client detail` potwierdza wynegocjowany szyfr `WPA3-Ent` (`CCMP-128` lub `GCMP-256` zależnie od wersji/klienta) i sukces `EAP-TLS`/`EAP-TEAP` wobec labowego ISE `192.0.2.10`.',
      comparisonTable: {
        title: 'Porównanie korporacyjnych zestawów bezpieczeństwa 802.1X',
        headers: ['Tryb', 'Szyfr / Hash / AKM', 'Wymóg PMF', 'Próg certyfikatów / zgodności'],
        rows: [
          ['**WPA2-Enterprise**', '`CCMP-128` / `SHA-1`', 'Opcjonalny / Wył.', 'Najszersza zgodność legacy; **zabroniony na 6 GHz**'],
          ['**WPA3-Ent Transition**', 'Mieszane `SHA-1` + `SHA-256`', 'Opcjonalny', 'Tylko 2.4/5 GHz; **ryzyko cichego downgrade’u**'],
          ['**WPA3-Ent (Standard)**', '`CCMP-128` (lub `GCMP-256`) / `SHA-256`', '**Obowiązkowy**', 'Bazowy standard enterprise; wymagany na 6 GHz'],
          ['**WPA3-Ent 192-bit (CNSA)**', '`GCMP-256` / `SHA-384` / `BIP-GMAC-256`', '**Obowiązkowy**', '**Ścisłe PKI**: ECDSA P-384 lub RSA ≥3072 w całym łańcuchu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci nie przechodzą `WPA3-Enterprise 192-bit` już podczas TLS ServerHello przed autoryzacją użytkownika',
          causes: [
            'Certyfikat EAP serwera Cisco ISE, Root CA lub klienta używa `RSA 2048` / `SHA-256` zamiast `ECDSA P-384` / `RSA ≥3072` z podpisem `SHA-384`.',
            'System operacyjny suplikanta nie wspiera `Suite-B-192` / `GCMP-256`.'
          ],
          resolution: [
            'Zbadaj rozmiary kluczy i algorytmy podpisu całego łańcucha (`openssl x509 -noout -text`); wystaw certyfikaty `P-384`/`SHA-384` lub wróć do standardowego `WPA3-Enterprise` (`SHA-256`), jeśli PKI nie jest gotowe.'
          ]
        },
        {
          symptom: 'Nowy laptop Wi-Fi 6E łączy się na 5 GHz przez SSID `Transition Mode`, ale nigdy nie widzi/nie dołącza do 6 GHz',
          causes: [
            'Wi-Fi 6E/7 wymaga czystego `WPA3` + `PMF Mandatory` na 6 GHz; profil `Transition Mode` z `PMF Optional` nie może być rozgłaszany w 6 GHz.'
          ],
          resolution: [
            'Utwórz dedykowane czyste SSID/profil `WPA3-Enterprise` (`pmf mandatory`) dla 6 GHz i nowoczesnych urządzeń przez MDM, zostawiając Transition Mode tylko na 2.4/5 GHz do wycofania legacy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest prawdziwa pułapka PKI, gdy architekt lekkomyślnie zaznacza opcję „WPA3-Enterprise 192-bit”?',
          a: 'B1-B2: Stare firmowe certyfikaty 2048-bit natychmiast przestają działać na ISE i laptopach. Szczegół Senior: **192-bit CNSA (`Suite-B-192`)** wymusza `GCMP-256`, `HMAC-SHA-384`, `BIP-GMAC-256` oraz wymaga, by **każdy** certyfikat w łańcuchu — Root CA, Issuing CA, ISE EAP i klienci — miał `ECDSA P-384` (lub `RSA ≥3072`) z `SHA-384`. Większość firm wdraża wpierw standardowy **WPA3-Enterprise (`SHA-256`)**, chyba że regulacje wymagają CNSA.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego inżynier musi odróżniać RFC 9930 od historycznego RFC 7170 przy obronie projektu EAP-TEAP?',
          a: 'B1-B2: RFC 9930 to nowy oficjalny standard TEAP z 2026 roku, który zastąpił starszy RFC 7170. Szczegół Senior: historyczny **RFC 7170** (2014) miał niejasności wokół wiązania TLV, metod wewnętrznych i nowoczesnego TLS 1.3, generując błędy interoperacyjności. **RFC 9930** (luty 2026) formalnie zastępuje (`obsoletes`) RFC 7170 jako aktualny Standards Track TEAP v1, choć trzeba potwierdzać wsparcie w konkretnych wersjach ISE/Windows.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego WPA3-Enterprise Transition Mode jest dozwolony na 5 GHz, lecz całkowicie zakazany na 6 GHz?',
          a: 'B1-B2: 6 GHz to czyste pasmo bez starych urządzeń, więc standard wymaga ścisłego WPA3 i PMF od pierwszego dnia. Szczegół Senior: Transition Mode rozgłasza legacy AKM `SHA-1` z `PMF Optional`, łamiąc zasady Wi-Fi Alliance dla 6 GHz wymagające obowiązkowego `PMF` (`802.11w`) oraz silnych AKM WPA3 (`dot1x-sha256` / `SAE` / `OWE`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego EAP-TLS lub EAP-TEAP są lepsze od PEAP-MSCHAPv2 w nowoczesnych sieciach zero-trust?',
          a: 'B1-B2: Certyfikatów nie da się wyłudzić phishingiem ani złamać jak haseł, a TEAP w jednym logowaniu sprawdza I laptopa, I użytkownika. Szczegół Senior: `PEAP-MSCHAPv2` polega na słabych hashach NTLM podatnych na łamanie offline przy pominiętej walidacji certyfikatu serwera. **EAP-TLS** wymusza odporne na phishing wzajemne uwierzytelnianie X.509; **EAP-TEAP** łączy tożsamość maszyny i użytkownika w jednym tunelu TLS.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt łańcucha PKI dla WPA3-Ent vs 192-bit CNSA oraz projekt łańcucha TEAP',
        objectives: ['Podsumowanie RFC 9930', 'Lista kontrolna syntetycznych certyfikatów Root/ISE/Client'],
        steps: [
          'Porównaj rozmiary kluczy i hashe standardowego CA `RSA-2048 / SHA-256` z wymogami `WPA3-Ent 192-bit` `ECDSA P-384 / SHA-384`.',
          'Narysuj przepływ uwierzytelniania łańcuchowego `EAP-TEAP` (`Outer TLS -> Machine Cert -> User Auth`) w politykach Cisco ISE.',
          'Udokumentuj plan migracji MDM z dwoma SSID (`WPA2-Ent` -> `WPA3-Ent`) bez blokowania adopcji 6 GHz.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. wifi-std-sae-owe-6ghz-security
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-sae-owe-6ghz-security',
    {
      title: 'WPA3-Personal (SAE / Dragonfly), обов’язковий H2E на 6 GHz, OWE Enhanced Open і відмова від PSK',
      designBrief:
        'Розібрати стійкість SAE (`Dragonfly` / RFC 7664) до офлайн-атак за словником, чому `Hash-to-Element (H2E)` обов’язково замінив `Hunting-and-Pecking (HnP)` на 6 GHz, як `OWE` (`RFC 8110`) замінює незашифровані гостьові портали та ризики Transition Mode.',
      overview:
        'Спадковий **WPA2-PSK** підставляє 4-стороннє рукостискання під офлайн GPU-перебір словників і не має прямої секретності (forward secrecy). **WPA3-Personal** замінює PSK на **SAE (`Simultaneous Authentication of Equals` / Dragonfly handshake, RFC 7664)** — примушуючи до живого онлайн-обміну на кожну спробу та забезпечуючи пряму секретність. На **6 GHz** WPA3 робить обов’язковим **Hash-to-Element (`H2E`)** (закриваючи таймінгові витоки побічних каналів `HnP`). Для гостьових мереж **OWE (`Opportunistic Wireless Encryption`, RFC 8110)** додає неавтентифіковане шифрування ефіру за Diffie-Hellman — забороняючи голі незашифровані Open SSID на 6 GHz.',
      keyConcepts: [
        {
          term: 'SAE (Dragonfly) проти спадкового 4-стороннього рукостискання PSK',
          detail: 'У WPA2-PSK перехоплення одного 4-стороннього рукостискання дозволяє офлайн перевіряти мільйони паролів за секунду. **SAE** виконує збалансований PAKE (кадри `Commit` + `Confirm` на еліптичних кривих): атакуючий має виконувати живий онлайн-обмін кадрами на кожну здогадку (легко обмежується anti-clogging), і кожна сесія формує унікальний `PMK` (**пряма секретність**).'
        },
        {
          term: 'H2E (Hash-to-Element) обов’язковий на 6 GHz проти HnP',
          detail: 'Первісний WPA3 SAE використовував ітерації **Hunting-and-Pecking (`HnP`)** для отримання Password Element (`PWE`), створюючи тонкі таймінгові витоки CPU (`Dragonblood`). **Hash-to-Element (`H2E`)** обчислює PWE детерміновано за сталий час — і є **строго обов’язковим на 6 GHz** (`both-h2e-hnp` дозволено лише на 2.4/5 GHz для старіших клієнтів WPA3).'
        },
        {
          term: 'OWE (Enhanced Open, RFC 8110) проти OWE Transition Mode',
          detail: '**OWE** виконує неавтентифікований ECDH усередині `Assoc Req/Resp`, щоб гостьовий трафік у кафе шифрувався в ефірі *без* пароля (все ще вразливий до активного MITM Evil-Twin без HTTPS captive-порталу!). **OWE Transition Mode** транслює прихований OWE SSID у парі з видимим legacy Open SSID через RSNXE/beacon IE для сумісності 2.4/5 GHz — **заборонено на 6 GHz**.'
        }
      ],
      architectureDetails: [
        'Примітка про anti-clogging і навантаження CPU: кадри SAE Commit потребують обчислень на еліптичних кривих на AP/WLC; флуд підробленими Commit може перевантажити CPU, якщо не спрацює **обмеження anti-clogging токенів** (`sae-anti-clogging-threshold`).',
        'Попередження про масштабованість спільного пароля: навіть із SAE, WPA3-Personal досі використовує **одну спільну парольну фразу** (або альтернативи вендора iPSK/MPSK там, де підтримується — зауважте, стандартний SAE не змішується тривіально зі старим iPSK без перевірки конкретного релізу IOS-XE!). Ніколи не використовуйте WPA3-Personal для корпоративного доступу співробітників, де потрібні персональна підзвітність/відкликання через 802.1X та ISE.',
        'Передумова та попередження про ризик: перемикання гостьового або IoT SSID на **`SAE H2E-only`** або **`OWE-only`** відріже старі принтери, ТВ та ранні клієнти Wi-Fi 6 без підтримки `H2E` / `RFC 8110`. Тримайте 6 GHz SSID строго у `SAE (H2E)` або `OWE` — ніколи не прив’язуйте Transition Mode до 6 GHz.',
        'Детермінований відкат: розгортайте `SAE-H2E` та `OWE` спершу на окремих WLAN ID (або обмежених тегах політик 6 GHz); якщо IoT-пристрої не підключаються на 2.4/5 GHz, збережіть `both-h2e-hnp` або сегментовані VLAN WPA2-PSK/Open-CWA строго поза 6 GHz.'
      ],
      cliTitles: [
        'Catalyst 9800 WPA3-SAE (обов’язковий H2E 6 GHz) та гостьовий OWE WLAN (Simulated)',
        'Перевірка режиму SAE PWE (H2E проти HnP) і асоціацій клієнтів OWE (Simulated)'
      ],
      expected:
        'Simulated evidence: `WLAN-SAE-6G` примусово вмикає `sae pwe h2e` + `pmf mandatory`, `WLAN-GUEST-OWE` вмикає `akm owe` + `pmf mandatory`, а деталі клієнта підтверджують встановлення сесій `H2E` / `OWE` із прямою секретністю (на живому обладнанні не виконувалося).',
      comparisonTable: {
        title: 'Порівняння персональних і гостьових режимів безпеки Wi-Fi',
        headers: ['Режим', 'Захист від офлайн-перебору', 'Пряма секретність', 'Дозволено на 6 GHz?'],
        rows: [
          ['**Legacy Open**', 'Н/Д (відкритий текст в ефірі!)', 'Ні', '**НІ (Заборонено)**'],
          ['**OWE (`RFC 8110`)**', 'Пасивний сніфінг заблоковано (без автент.)', 'Так (ECDH на сесію)', '**ТАК (Enhanced Open)**'],
          ['**WPA2-PSK**', '**Вразливий** (GPU-злам рукостискання)', 'Ні', '**НІ (Заборонено)**'],
          ['**WPA3-SAE (`HnP`)**', 'Сильний (лише онлайн), легкий витік часу', 'Так', '**НІ (потрібен H2E)**'],
          ['**WPA3-SAE (`H2E`)**', 'Сильний + сталий час PWE', 'Так', '**ТАК (Обов’язково 6 GHz)**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Ранні ноутбуки Wi-Fi 6 не можуть підключитися до нового SSID `WPA3-SAE` із помилкою неправильного пароля навіть за вірної фрази',
          causes: [
            'На 2.4/5 GHz увімкнено строгий `sae pwe h2e`, тоді як старіший драйвер підтримує лише `HnP` (`Hunting-and-Pecking`).',
            'У збереженому профілі Wi-Fi ОС клієнта вимкнено PMF (`802.11w`).'
          ],
          resolution: [
            'На перехідних WLAN лише для 2.4/5 GHz задайте `security wpa akm sae pwe both-h2e-hnp` після перевірки драйверів; тримайте **6 GHz** строго на **`h2e`** або оновіть бездротові драйвери.'
          ]
        },
        {
          symptom: 'Гостьові телефони під час автопідключення до `GUEST-ENHANCED-OPEN` не проходять редирект captive-порталу або не показують мережу',
          causes: [
            'ОС пристрою надто стара для підтримки `OWE` (`RFC 8110`), або приховану BSS OWE Transition Mode заблокувала невідповідність ACL/VLAN.'
          ],
          resolution: [
            'Перевірте підтримку OWE клієнтом (Android 10+, iOS 16+, Windows 11+), підтвердьте однакові політики VLAN/ACL на спарованих OWE + Open Transition SSID (лише 2.4/5 GHz) і перевірте досяжність DNS/HTTP captive-порталу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому WPA3-SAE зупиняє офлайн GPU-перебір паролів, який зламав WPA2-PSK?',
          a: 'B1-B2: Атакуючі більше не можуть перехопити один вхід і перебирати мільйони паролів офлайн — кожна спроба мусить відбуватися наживо з AP. Детальніше рівня Senior: **SAE (`Dragonfly`, RFC 7664)** використовує збалансований PAKE-обмін `Commit/Confirm` на еліптичних кривих, де пасивне перехоплення не дає матеріалу для перевірки за словником. Кожна спроба потребує живого обміну під контролем anti-clogging та створює унікальні ключі `PMK` із прямою секретністю.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `H2E` (`Hash-to-Element`) обов’язковий на 6 GHz замість `HnP` (`Hunting-and-Pecking`)?',
          a: 'B1-B2: H2E прибирає витоки за часом обчислень, які дозволяли атакуючим вгадувати підказки про пароль. Детальніше рівня Senior: `HnP` у циклі перевіряє хеші до потрапляння на валідну точку кривої, змінюючи час CPU залежно від пароля (експлуатувалося атаками `Dragonblood`). **H2E** обчислює точку кривої детерміновано за сталий час.',
          difficulty: 'Principal'
        },
        {
          q: 'Чи захищає OWE (`Enhanced Open`, RFC 8110) користувача в кафе від підробленої AP Evil-Twin?',
          a: 'B1-B2: Ні — OWE приховує трафік від пасивних підслуховувачів, але не від фейкової точки, яка прикидається кафе. Детальніше рівня Senior: OWE виконує неавтентифіковане ECDH-шифрування (`без пароля`, `без сертифіката`), блокуючи пасивний сніфінг. Воно **не** перевіряє особу AP — тож HTTPS/TLS і VPN залишаються обов’язковими проти активних MITM.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому WPA3-Personal (SAE) усе одно неправильний вибір для корпоративного Wi-Fi співробітників?',
          a: 'B1-B2: Усі все одно ділять один пароль, тож неможливо відкликати лише одного звільненого працівника чи відстежити дії. Детальніше рівня Senior: SAE виправляє криптографічні вади рукостискання, а не керування ідентичністю. Корпоративному парку потрібні персональна підзвітність, відкликання сертифікатів та динамічні VLAN/DACL через **WPA3-Enterprise (`802.1X` + `EAP-TLS/TEAP`)**.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння SAE Commit/Confirm проти PSK 4-Way Handshake і модель загроз OWE',
        objectives: ['Концепції RFC 7664 / RFC 8110', 'Конфігурації Catalyst 9800 `WLAN-SAE-6G` і `WLAN-GUEST-OWE`'],
        steps: [
          'Порівняйте потоки кадрів WPA2-PSK (вразливість 4-way handshake) проти WPA3-SAE (`Commit/Confirm` + `4-way handshake`).',
          'Задокументуйте, чому `H2E` усуває таймінгові побічні канали `HnP`, і перевірте область дії `both-h2e-hnp` проти `h2e` для 5 GHz vs 6 GHz.',
          'Складіть 1-сторінкову записку ризиків: що OWE *захищає*, а що *ні* на корпоративній гостьовій мережі.'
        ]
      }
    },
    {
      title: 'WPA3-Personal (SAE / Dragonfly), obowiązkowe H2E na 6 GHz, OWE Enhanced Open i wycofanie PSK',
      designBrief:
        'Wyjaśnij odporność SAE (`Dragonfly` / RFC 7664) na ataki słownikowe offline, dlaczego `Hash-to-Element (H2E)` obowiązkowo zastąpiło `Hunting-and-Pecking (HnP)` na 6 GHz, jak `OWE` (`RFC 8110`) zastępuje nieszyfrowane sieci gościnne oraz ryzyka Transition Mode.',
      overview:
        'Starszy **WPA2-PSK** naraża 4-etapowy handshake na łamanie słownikowe GPU offline i nie zapewnia utajniania z wyprzedzeniem (forward secrecy). **WPA3-Personal** zastępuje PSK protokołem **SAE (`Simultaneous Authentication of Equals` / Dragonfly handshake, RFC 7664)** — wymuszając aktywną wymianę online na każdą próbę i dając forward secrecy. Na **6 GHz** WPA3 wymusza **Hash-to-Element (`H2E`)** (zamykając wycieki czasowe `HnP`). Dla gości **OWE (`Opportunistic Wireless Encryption`, RFC 8110)** dodaje nieuwierzytelnione szyfrowanie ECDH — zakazując otwartych nieszyfrowanych SSID na 6 GHz.',
      keyConcepts: [
        {
          term: 'SAE (Dragonfly) vs starszy 4-etapowy handshake PSK',
          detail: 'W WPA2-PSK podsłuchanie jednego handshake’u pozwala testować miliony haseł offline na sekundę. **SAE** realizuje zrównoważony PAKE (`Commit` + `Confirm` na krzywych eliptycznych): atakujący musi przeprowadzić żywą wymianę ramek per próba (ograniczaną anti-clogging), a każda sesja tworzy unikalny `PMK` (**forward secrecy**).'
        },
        {
          term: 'H2E (Hash-to-Element) obowiązkowe na 6 GHz vs HnP',
          detail: 'Pierwotne WPA3 SAE używało pętli **Hunting-and-Pecking (`HnP`)** do wyliczenia Password Element (`PWE`), tworząc subtelne kanały boczne czasu CPU (`Dragonblood`). **Hash-to-Element (`H2E`)** wyznacza PWE deterministycznie w stałym czasie — i jest **bezwzględnie obowiązkowe na 6 GHz** (`both-h2e-hnp` dopuszczalne wyłącznie na 2.4/5 GHz dla starszych klientów WPA3).'
        },
        {
          term: 'OWE (Enhanced Open, RFC 8110) vs OWE Transition Mode',
          detail: '**OWE** uruchamia nieuwierzytelnione ECDH w `Assoc Req/Resp`, szyfrując ruch gościnny w powietrzu *bez* hasła (nadal podatne na aktywne MITM Evil-Twin bez HTTPS captive-portalu!). **OWE Transition Mode** rozgłasza ukryte SSID OWE w parze z widocznym Open SSID przez RSNXE/beacon IE dla 2.4/5 GHz — **zabronione na 6 GHz**.'
        }
      ],
      architectureDetails: [
        'Uwaga o anti-clogging i obciążeniu CPU: ramki SAE Commit wymagają obliczeń krzywych eliptycznych na AP/WLC; zalew sfałszowanych Commit może przeciążyć CPU, jeśli nie zadziała **limit tokenów anti-clogging** (`sae-anti-clogging-threshold`).',
        'Ostrzeżenie o skalowalności wspólnego hasła: nawet z SAE, WPA3-Personal wciąż używa **jednego wspólnego hasła** (lub rozwiązań iPSK/MPSK producenta tam, gdzie są wspierane — standardowy SAE nie łączy się prosto ze starym iPSK bez weryfikacji wersji IOS-XE!). Nigdy nie stosuj WPA3-Personal dla pracowników, gdzie potrzebna jest rozliczalność i odwołanie dostępu przez 802.1X / ISE.',
        'Warunek wstępny i ostrzeżenie o ryzyku: przełączenie SSID gościnnego lub IoT na **`SAE H2E-only`** albo **`OWE-only`** odetnie stare drukarki, TV i wczesnych klientów Wi-Fi 6 bez wsparcia `H2E` / `RFC 8110`. Utrzymuj SSID 6 GHz wyłącznie jako `SAE (H2E)` lub `OWE` — nigdy nie przypinaj Transition Mode do 6 GHz.',
        'Deterministyczne wycofanie: wdrażaj `SAE-H2E` i `OWE` wpierw na osobnych ID WLAN (lub ograniczonych tagach 6 GHz); jeśli urządzenia IoT zawiodą na 2.4/5 GHz, zachowaj `both-h2e-hnp` lub wydzielone VLAN WPA2-PSK/Open-CWA poza 6 GHz.'
      ],
      cliTitles: [
        'Catalyst 9800 WPA3-SAE (obowiązkowe H2E 6 GHz) oraz gościnny OWE WLAN (Simulated)',
        'Weryfikacja trybu SAE PWE (H2E vs HnP) i asocjacji klientów OWE (Simulated)'
      ],
      expected:
        'Simulated evidence: `WLAN-SAE-6G` wymusza `sae pwe h2e` + `pmf mandatory`, `WLAN-GUEST-OWE` wymusza `akm owe` + `pmf mandatory`, a szczegóły klienta potwierdzają sesje `H2E` / `OWE` z forward secrecy (nie testowano na żywym sprzęcie).',
      comparisonTable: {
        title: 'Porównanie trybów bezpieczeństwa osobistego i gościnnego Wi-Fi',
        headers: ['Tryb', 'Obrona przed łamaniem offline', 'Forward Secrecy', 'Dozwolone na 6 GHz?'],
        rows: [
          ['**Legacy Open**', 'Nd. (czysty tekst w powietrzu!)', 'Nie', '**NIE (Zabronione)**'],
          ['**OWE (`RFC 8110`)**', 'Blokuje pasywny podsłuch (brak auth)', 'Tak (ECDH per sesja)', '**TAK (Enhanced Open)**'],
          ['**WPA2-PSK**', '**Podatny** (łamanie GPU handshake)', 'Nie', '**NIE (Zabronione)**'],
          ['**WPA3-SAE (`HnP`)**', 'Silna (tylko online), drobny wyciek czasu', 'Tak', '**NIE (wymagane H2E)**'],
          ['**WPA3-SAE (`H2E`)**', 'Silna + stałoczasowe PWE', 'Tak', '**TAK (Obowiązkowe 6 GHz)**']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wczesne laptopy Wi-Fi 6 odrzucają nowe SSID `WPA3-SAE` błędem hasła mimo poprawnego wpisania frazy',
          causes: [
            'SSID ma ścisłe `sae pwe h2e` na 2.4/5 GHz, podczas gdy starszy sterownik obsługuje tylko `HnP` (`Hunting-and-Pecking`).',
            'Zapisany profil Wi-Fi w systemie klienta nie ma włączonego PMF (`802.11w`).'
          ],
          resolution: [
            'Na przejściowych WLAN wyłącznie dla 2.4/5 GHz ustaw `security wpa akm sae pwe both-h2e-hnp` po sprawdzeniu luk sterowników; **6 GHz** trzymaj wyłącznie na **`h2e`** lub zaktualizuj sterowniki.'
          ]
        },
        {
          symptom: 'Telefony gości łączące się z `GUEST-ENHANCED-OPEN` nie otwierają portalu przechwytującego lub brakuje ikony sieci',
          causes: [
            'System urządzenia jest za stary dla `OWE` (`RFC 8110`) lub ukryty BSS OWE Transition Mode blokuje niezgodność ACL/VLAN.'
          ],
          resolution: [
            'Potwierdź obsługę OWE (Android 10+, iOS 16+, Windows 11+), zweryfikuj identyczną politykę VLAN/ACL na sparowanych SSID OWE + Open Transition (tylko 2.4/5 GHz) oraz osiągalność DNS/HTTP captive-portalu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego WPA3-SAE udaremnia łamanie haseł GPU offline, które złamało WPA2-PSK?',
          a: 'B1-B2: Atakujący nie może już przechwycić jednego logowania i zgadywać milionów haseł offline — każda próba musi rozmawiać na żywo z AP. Szczegół Senior: **SAE (`Dragonfly`, RFC 7664)** używa zrównoważonego PAKE `Commit/Confirm` na krzywych eliptycznych, więc pasywny podsłuch nie daje materiału słownikowego. Każde zgadywanie wymaga żywej wymiany pod kontrolą anti-clogging i daje unikalne klucze `PMK` (forward secrecy).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `H2E` (`Hash-to-Element`) jest obowiązkowe na 6 GHz zamiast `HnP` (`Hunting-and-Pecking`)?',
          a: 'B1-B2: H2E zamyka wycieki czasowe, dzięki którym atakujący mogli wnioskować wskazówki o haśle. Szczegół Senior: `HnP` wykonuje pętlę haszowania aż trafi w poprawny punkt krzywej — czas CPU zależy od treści hasła (ataki `Dragonblood`). **H2E** oblicza punkt krzywej deterministycznie w stałym czasie.',
          difficulty: 'Principal'
        },
        {
          q: 'Czy OWE (`Enhanced Open`, RFC 8110) chroni gościa w kawiarni przed fałszywym AP Evil-Twin?',
          a: 'B1-B2: Nie — OWE ukrywa ruch przed pasywnym podsłuchem, lecz nie przed fałszywym hotspotem udającym kawiarnię. Szczegół Senior: OWE wykonuje nieuwierzytelnione szyfrowanie ECDH (`brak hasła`, `brak certyfikatu`), blokując pasywne przechwytywanie. **Nie** uwierzytelnia tożsamości AP — więc HTTPS/TLS i VPN zostają obowiązkowe przeciw aktywnemu MITM.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego WPA3-Personal (SAE) nadal jest złym wyborem dla firmowego Wi-Fi pracowników?',
          a: 'B1-B2: Wszyscy dalej dzielą jedno hasło, więc nie możesz unieważnić dostępu jednej zwolnionej osobie ani śledzić odpowiedzialności. Szczegół Senior: SAE naprawia słabości kryptograficzne handshake’u, nie zarządzanie tożsamością. Firmy wymagają rozliczalności per użytkownik/urządzenie, odwoływania certyfikatów i dynamicznych VLAN/DACL przez **WPA3-Enterprise (`802.1X` + `EAP-TLS/TEAP`)**.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie SAE Commit/Confirm vs PSK 4-Way Handshake oraz model zagrożeń OWE',
        objectives: ['Koncepcje RFC 7664 / RFC 8110', 'Konfiguracje Catalyst 9800 `WLAN-SAE-6G` i `WLAN-GUEST-OWE`'],
        steps: [
          'Porównaj przepływy ramek WPA2-PSK (ekspozycja 4-way handshake) vs WPA3-SAE (`Commit/Confirm` + `4-way handshake`).',
          'Udokumentuj, dlaczego `H2E` usuwa kanały boczne czasu `HnP`, i sprawdź zakres `both-h2e-hnp` vs `h2e` dla 5 GHz i 6 GHz.',
          'Przygotuj 1-stronicową notatkę ryzyka wyjaśniającą, przed czym OWE *chroni*, a przed czym *nie* w sieci gościnnej.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. wifi-std-standards-cert-driver-gap
  // =========================================================================
  regTopic(
    'cisco',
    'wifi-std-standards-cert-driver-gap',
    {
      title: 'Розрив між стандартами й реальністю: поправка IEEE vs сертифікація WFA vs регулятор vs реліз WLC vs AP HW vs драйвер клієнта',
      designBrief:
        'Побудувати архітектурну 6-рівневу модель шлюзів (gates), яка розмежовує (1) ратифікацію поправки IEEE 802.11, (2) сертифікацію Wi-Fi Alliance, (3) регулювання EU/FCC, (4) реліз ОС WLC, (5) апаратний SKU AP і (6) зрілість ОС/драйвера клієнта — запобігаючи дорогим помилкам закупівель.',
      overview:
        'Одна з найдорожчих помилок у корпоративній бездротовій архітектурі — прочитати **заголовок IEEE** (наприклад, *«Wi-Fi 7 підтримує 320 MHz, 4096-QAM і STR MLO на 46 Gbps»*) і пообіцяти це CFO. Реальна працездатність функції мусить пройти через **шість незалежних шлюзів**: **Поправка IEEE -> Сертифікація Wi-Fi Alliance -> Регіональний регулятор (ETSI/FCC) -> Реліз WLC (IOS-XE) -> Апаратний SKU AP -> ОС/Драйвер клієнта**. Якщо *хоча б один* шлюз каже «ні», функція не працює або мовчки відкочується — незалежно від банера в даташиті.',
      keyConcepts: [
        {
          term: 'Шлюзи 1–3: Поправка IEEE проти Wi-Fi Alliance проти Регулятора',
          detail: '**IEEE** визначає теоретичні специфікації та опційні/обов’язкові механізми (`802.11be` ратифіковано у 2024–2025). **Wi-Fi Alliance (`WFA`)** сертифікує сумісні базові профілі (`Wi-Fi CERTIFIED 7`, що часто тестує лише підмножину опцій IEEE!). **Регулятор (`ETSI/FCC/Ofcom/MIC`)** юридично диктує спектр, EIRP, LPI/VLP, AFC та правила DFS — наприклад, EU обмежує 6 GHz до `5945–6425 MHz` попри можливості IEEE.'
        },
        {
          term: 'Шлюзи 4–5: Реліз ПЗ WLC проти апаратного SKU AP',
          detail: 'Напис *«Wi-Fi 7 ready»* у даташиті AP не означає паритету функцій на контролері з першого дня: **Cisco Catalyst 9800** поступово нарощував можливості від `17.15.x` -> `17.18.x` (діапазони MLO, шифри GCMP-256, інтеграції AFC, режими dual-5GHz). Аналогічно SKU AP сильно відрізняються підсиленням антен, кількістю просторових потоків, виділеними радіо сканування та обмеженнями живлення `802.3bt` PoE++.'
        },
        {
          term: 'Шлюз 6: Чипсет, ОС і драйвер клієнта (фінальне вузьке місце)',
          detail: 'Більшість корпоративних парків оновлюється кожні 3–5 років (складські сканери — кожні 7–10 років!). Стельова AP `CW9178I` на `IOS-XE 17.18` дає **нуль** вигоди від `MLO`, `4096-QAM` чи `6 GHz` старим ноутбукам Windows 10, пристроям iOS без корпоративних профілів або складським сканерам із максимальною підтримкою `802.11ac` / `WPA2`.'
        }
      ],
      architectureDetails: [
        'Приклад скидання очікувань керівництва: продаж оновлення європейського складу під гаслом *«швидкість Wi-Fi 7 320 MHz для ручних сканерів»* провалює **три шлюзи одночасно** — регулятор EU (1 непересічний канал 320 MHz), фізику AP/RF (багатопроменевість + низька потужність сканера) і драйвери клієнта (більшість промислових сканерів мають 1×1 `802.11ax` чи `11ac` без 320 MHz!).',
        'Пастки обов’язкових і опційних функцій: завжди перевіряйте, чи конкретна функція (наприклад, `UL OFDMA`, `TWT`, `STR MLMR`, `Dynamic Puncturing`, `RFC 9930 TEAP`) є **обов’язковою** чи **опційною** у хвилі сертифікації WFA І підтверджена одночасно у release notes контролера та чипсета клієнта.',
        'Передумова та попередження про ризик: ніколи не фіксуйте тендер на 2,000 AP і не перемикайте виробничий цех виключно на основі маркетингових даташитів чи лабораторних тестів однієї AP. Вимагайте письмове **підтвердження матриці 6 шлюзів** плюс багато-клієнтський PoC із *реальними корпоративними ноутбуками, телефонами й складськими сканерами*!',
        'Детермінований відкат: структуруйте корпоративні міграції поетапними канарійковими хвилями (`1 поверх / 1 прохід складу`) із закріпленими еталонними версіями драйверів клієнтів і перевіреними матрицями сумісності WLC до масової закупівлі чи перемикання.'
      ],
      cliTitles: [
        'Оцінювач готовності функцій за 6 шлюзами на Python (Simulated Design Aid)',
        'Аудит розподілу поколінь клієнтів і безпеки на парку Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: оцінювач 6 шлюзів миттєво позначає `EU_6GHz_320MHz_MultiCell` (`BLOCKED_BY=reg,client`) і `WPA3_192bit_LegacyFleet` (`BLOCKED_BY=client`), пропускаючи `EU_6GHz_80MHz_WPA3_Ent` (`READY`), із підкріпленням командами інвентаризації клієнтів/AP.',
      comparisonTable: {
        title: 'Перевірка реальності функцій корпоративного Wi-Fi за 6 шлюзами',
        headers: ['Шлюз #', 'Рівень / Авторитет', 'Класичний приклад реального збою', 'Запобіжний захід архітектора'],
        rows: [
          ['1', '**Поправка IEEE**', 'Чернетку прийнято за фінал (ранній `802.11be`)', 'Прив’язувати дизайн до ратифікованих функцій'],
          ['2', '**Сертифікація Wi-Fi Alliance**', 'Опційна функція відсутня у Wave-1 сертифікації', 'Звіряти точний профіль сумісності WFA'],
          ['3', '**Регулятор (`ETSI/FCC`)**', 'План US 1200 MHz / 320 MHz скопійовано в EU 480 MHz', 'Окремі регіональні RF-профілі EU/FCC/APAC'],
          ['4', '**Реліз ОС WLC**', '`GCMP-256` / `MLO` відсутні у старій гілці `IOS-XE`', 'Перевіряти Release Notes та баги (`CSC*`)'],
          ['5', '**Апаратний SKU AP**', '`CW9178I` підключено до порту 30 W `802.3at` PoE+', 'Перевіряти живлення, кабелі mGig, антени SKU'],
          ['6', '**ОС / Драйвер клієнта**', 'Складський сканер застряг на `802.11ac / WPA2`', 'Аудит клієнтів + фіксація перевірених драйверів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спонсор проєкту питає, чому нові AP Wi-Fi 7 дають майже таку саму швидкість для офісних ноутбуків, як старі Wi-Fi 6 AP',
          causes: [
            '90%+ корпоративних пристроїв досі мають карти Wi-Fi 5/6 (вузьке місце `Gate 6`), що нівелює EHT/MLO/4096-QAM.',
            'Або порти комутаторів обмежені `1G` / `802.3at` PoE+, придушуючи радіо AP (`Gate 5`).'
          ],
          resolution: [
            'Надайте фактичний розподіл протоколів із `show wireless client summary` разом з аудитом лінків/PoE.',
            'Переформулюйте інвестицію у Wi-Fi 7 AP як *довговічність спектра + готовність до майбутнього оновлення ноутбуків + виділене радіо сканування*, а не миттєву магію для старих ноутбуків.'
          ]
        },
        {
          symptom: 'Глобальний шаблон зі штаб-квартири в США не піднімає радіо AP або різко ріже кількість каналів на заводі в ЄС/Німеччині',
          causes: [
            'Списки каналів FCC США (`5925–7125 MHz`) і вищі припущення EIRP не проходять регуляторну перевірку ETSI EU (`5945–6425 MHz`, `Gate 3`).'
          ],
          resolution: [
            'Запровадьте RF-профілі, специфічні для коду країни, та валідацію регіональних планів каналів перед відправкою глобальних шаблонів Catalyst Center / 9800.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Проведіть мене по 6 шлюзах, які мусить пройти функція Wi-Fi, перш ніж ви пообіцяєте її у продуктивному дизайні.',
          a: 'B1-B2: Функція з плаката не працює, поки стандарти, регулятори, ПЗ контролера, залізо AP *і* ноутбуки клієнтів не погодяться її підтримувати. Детальніше рівня Senior: (1) ратифікація **поправки IEEE**, (2) сертифікація **Wi-Fi Alliance** (обов’язково vs опційно!), (3) **регіональне регулювання** (`ETSI` vs `FCC`), (4) **реліз ОС WLC** (наприклад, IOS-XE 17.15 vs 17.18), (5) **залізо AP + PoE/mGig** (`CW9176/9178`) та (6) **зрілість ОС/драйвера клієнта**. Збій *будь-якого одного* блокує ROI.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому наклейка «Wi-Fi 7 Certified» на коробці AP НЕ гарантує однакову продуктивність для всіх клієнтів Wi-Fi 7?',
          a: 'B1-B2: Сертифікація тестує обов’язкову базу, а просунуті опції на кшталт подвійного активного MLO чи 320 MHz сильно різняться залежно від чипа та ціни. Детальніше рівня Senior: тонкі ноутбуки часто ставлять дешевший **EMLSR** (один активний TX-лінк) замість повного **STR MLMR**, різні стелі ширини (`160` vs `320 MHz`) і мають відмінності багів драйверів на `preamble puncturing` або `GCMP-256`.',
          difficulty: 'Principal'
        },
        {
          q: 'Наведіть один конкретний приклад, де перевірений у США дизайн Wi-Fi 7 порушує інженерну реальність ЄС.',
          a: 'B1-B2: Американські дизайни можуть використовувати широкі 320 MHz чи 160 MHz канали у 1,200 MHz спектра 6 GHz, тоді як Європа має лише 480 MHz. Детальніше рівня Senior: EU `EN 303 687` (`5945–6425 MHz`) допускає лише **один** непересічний канал 320 MHz (проти трьох у США) і наразі не має американських вуличних опцій AFC Standard Power — клонування шаблонів США в EMEA руйнує дизайн.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ви реагуєте на PoC вендора із заявою «5 Gbps реальної швидкості Wi-Fi 7» під час захисту RFP?',
          a: 'B1-B2: Запитайте, який один клієнт, на якій відстані, ширині каналу і в якій порожній кімнаті тестувалися — а потім тестуйте *нашими* реальними пристроями під навантаженням. Детальніше рівня Senior: повторіть тест RFP із продуктивними SKU клієнтів (ноутбуки, телефони, сканери), реалістичною щільністю AP (`20/40/80 MHz`), WPA3-Enterprise + ISE, активним роумінгом і регуляторною EIRP для ЄС — відділяючи маркетингові рекорди від ємності підприємства.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця затвердження функцій за 6 шлюзами для мультирегіонального оновлення Wi-Fi 7',
        objectives: ['Скрипт Python-оцінювача 6 шлюзів', 'Зразок чеклиста RFP для кількох майданчиків EU + US'],
        steps: [
          'Запустіть офлайн Python-оцінювач, додавши дві власні функції (наприклад, `UL_OFDMA_LegacyScanners`, `AFC_Outdoor_EU`).',
          'Задокументуйте точні артефакти доказів для статусу `PASS` кожного шлюзу (RFC/IEEE, WFA cert ID, PDF ETSI, Release Notes IOS-XE, аудит PoE, лог тестів клієнтів).',
          'Напишіть резюме на 5 речень для CFO, щоб скоригувати очікування щодо швидкості Wi-Fi 7 у перший день для наявного парку ноутбуків Wi-Fi 5/6.'
        ]
      }
    },
    {
      title: 'Luka między standardami a rzeczywistością: poprawka IEEE vs certyfikacja WFA vs regulacje vs WLC vs AP HW vs sterownik klienta',
      designBrief:
        'Zbuduj architektoniczny model 6 bramek (gates) rozdzielający (1) ratyfikację poprawki IEEE 802.11, (2) certyfikację Wi-Fi Alliance, (3) regulacje EU/FCC, (4) wydanie OS WLC, (5) SKU sprzętowy AP i (6) dojrzałość OS/sterownika klienta — zapobiegając kosztownym błędom zakupowym.',
      overview:
        'Jednym z najdroższych błędów w architekturze Wi-Fi enterprise jest przeczytanie **nagłówka IEEE** (np. *„Wi-Fi 7 wspiera 320 MHz, 4096-QAM i STR MLO przy 46 Gbps”*) i obiecanie tego CFO. Rzeczywista dostępność funkcji musi przejść przez **sześć niezależnych bramek**: **Poprawka IEEE -> Certyfikacja Wi-Fi Alliance -> Regulacje regionalne (ETSI/FCC) -> Wydanie WLC (IOS-XE) -> SKU sprzętowy AP -> OS/Sterownik klienta**. Jeśli *choć jedna* bramka mówi „nie”, funkcja nie zadziała lub po cichu się wycofa.',
      keyConcepts: [
        {
          term: 'Bramki 1–3: Poprawka IEEE vs Wi-Fi Alliance vs Regulacje',
          detail: '**IEEE** definiuje teoretyczne specyfikacje oraz mechanizmy opcjonalne/obowiązkowe (`802.11be` ratyfikowane 2024–2025). **Wi-Fi Alliance (`WFA`)** certyfikuje interoperacyjne profile bazowe (`Wi-Fi CERTIFIED 7`, często testując podzbiór opcji IEEE!). **Regulator (`ETSI/FCC/Ofcom/MIC`)** prawnie narzuca widmo, EIRP, LPI/VLP, AFC i DFS — np. EU ogranicza 6 GHz do `5945–6425 MHz` niezależnie od tego, na co pozwala IEEE.'
        },
        {
          term: 'Bramki 4–5: Wydanie oprogramowania WLC vs SKU sprzętowy AP',
          detail: 'Napis *„Wi-Fi 7 ready”* w karcie katalogowej AP nie oznacza pełnej gotowości kontrolera w dniu premiery: **Cisco Catalyst 9800** rozwijał funkcje etapami od `17.15.x` -> `17.18.x` (pasma MLO, szyfry GCMP-256, integracje AFC, tryby dual-5GHz). Podobnie różne SKU AP różnią się zyskiem anten, liczbą strumieni, dedykowanym radiem skanującym i wymogiem zasilania `802.3bt` PoE++.'
        },
        {
          term: 'Bramka 6: Krzem, system i sterownik klienta (ostateczne wąskie gardło)',
          detail: 'Większość flot korporacyjnych wymienia się co 3–5 lat (skanery magazynowe co 7–10 lat!). Sufitowy `CW9178I` na `IOS-XE 17.18` daje **zero** korzyści z `MLO`, `4096-QAM` czy `6 GHz` starym laptopom Windows 10, urządzeniom iOS bez profili firmowych lub skanerom ograniczonym do `802.11ac` / `WPA2`.'
        }
      ],
      architectureDetails: [
        'Przykład korygowania oczekiwań zarządu: uzasadnienie modernizacji europejskiego magazynu *„przepływnością Wi-Fi 7 320 MHz dla skanerów ręcznych”* oblewa **trzy bramki naraz** — regulacje EU (1 nienakładający się kanał 320 MHz), fizykę AP/RF (wielodrogowość + niska moc skanera) oraz sterowniki klientów (większość skanerów przemysłowych to 1×1 `802.11ax` lub `11ac` bez 320 MHz!).',
        'Pułapki funkcji obowiązkowych vs opcjonalnych: zawsze sprawdzaj, czy dana funkcja (`UL OFDMA`, `TWT`, `STR MLMR`, `Dynamic Puncturing`, `RFC 9930 TEAP`) jest **obowiązkowa** czy **opcjonalna** w certyfikacji WFA ORAZ potwierdzona w notatkach wydań WLC i chipsetu klienta.',
        'Warunek wstępny i ostrzeżenie o ryzyku: nigdy nie zamrażaj przetargu na 2,000 AP ani nie przełączaj hali produkcyjnej wyłącznie na podstawie kart katalogowych lub testu jednej AP w labie. Żądaj pisemnej **akceptacji macierzy 6 bramek** oraz wieloklienckiego PoC na *rzeczywistych laptopach, telefonach i skanerach*!',
        'Deterministyczne wycofanie: dziel migracje korporacyjne na kanarkowe fale (`1 piętro / 1 alejka magazynowa`) ze sprawdzonymi wersjami sterowników klientów i macierzami zgodności WLC przed masowym zakupem lub przełączeniem.'
      ],
      cliTitles: [
        'Ewaluator gotowości funkcji w 6 bramkach w Pythonie (Simulated Design Aid)',
        'Audyt struktury generacji klientów i bezpieczeństwa na flocie Catalyst 9800 (Simulated)'
      ],
      expected:
        'Simulated evidence: ewaluator 6 bramek natychmiast oznacza `EU_6GHz_320MHz_MultiCell` (`BLOCKED_BY=reg,client`) oraz `WPA3_192bit_LegacyFleet` (`BLOCKED_BY=client`), zatwierdzając `EU_6GHz_80MHz_WPA3_Ent` (`READY`), przy wsparciu komend inwentaryzacji klientów/AP.',
      comparisonTable: {
        title: 'Test rzeczywistości funkcji korporacyjnego Wi-Fi w 6 bramkach',
        headers: ['Bramka #', 'Warstwa / Instytucja', 'Klasyczny przykład porażki', 'Działanie architekta'],
        rows: [
          ['1', '**Poprawka IEEE**', 'Szkic potraktowano jako finał (wczesne `802.11be`)', 'Opieraj projekty na ratyfikowanych funkcjach'],
          ['2', '**Certyfikat Wi-Fi Alliance**', 'Funkcja opcjonalna pominięta w Wave-1', 'Weryfikuj dokładny profil interoperacyjności WFA'],
          ['3', '**Regulacje (`ETSI/FCC`)**', 'Plan US 1200 MHz / 320 MHz skopiowany do EU 480 MHz', 'Osobne regionalne profile RF EU/FCC/APAC'],
          ['4', '**Wydanie OS WLC**', 'Brak `GCMP-256` / `MLO` w starszej gałęzi `IOS-XE`', 'Sprawdzaj Release Notes i błędy (`CSC*`)'],
          ['5', '**SKU sprzętowy AP**', '`CW9178I` wpięty do portu 30 W `802.3at` PoE+', 'Weryfikuj zasilanie, kable mGig i anteny SKU'],
          ['6', '**OS / Sterownik klienta**', 'Skaner magazynowy utknął na `802.11ac / WPA2`', 'Spis klientów + zamrożona wersja sterownika']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sponsor projektu pyta, dlaczego nowe AP Wi-Fi 7 dają niemal identyczne prędkości jak stare AP Wi-Fi 6 na biurowych laptopach',
          causes: [
            '90%+ firmowych końcówek ma wciąż karty Wi-Fi 5/6 (wąskie gardło `Gate 6`), niwelując EHT/MLO/4096-QAM.',
            'Porty przełączników ograniczają się do `1G` / `802.3at` PoE+, dławiąc radia AP (`Gate 5`).'
          ],
          resolution: [
            'Pokaż faktyczny rozkład protokołów z `show wireless client summary` wraz z audytem uplinków i PoE.',
            'Przedstaw zakup AP Wi-Fi 7 jako *inwestycję w trwałość widma, gotowość pod przyszłą wymianę laptopów i lepsze radio skanujące* — nie natychmiastową magię na starym sprzęcie.'
          ]
        },
        {
          symptom: 'Globalny szablon z USA nie uruchamia radii AP lub drastycznie tnie liczbę kanałów w fabryce w UE/Niemczech',
          causes: [
            'Listy kanałów FCC USA (`5925–7125 MHz`) i wyższe założenia EIRP nie przechodzą kontroli regulacyjnej ETSI EU (`5945–6425 MHz`, `Gate 3`).'
          ],
          resolution: [
            'Wymuś profile RF specyficzne dla kodu kraju i walidację regionalnych planów kanałów przed wysyłką globalnych szablonów Catalyst Center / 9800.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Przeprowadź mnie przez 6 bramek, które funkcja Wi-Fi musi przejść zanim obiecasz ją w projekcie produkcyjnym.',
          a: 'B1-B2: Funkcja z plakatu nie działa, dopóki standardy, regulatorzy, oprogramowanie kontrolera, sprzęt AP *i* laptopy klientów nie zgodzą się jej wspierać. Szczegół Senior: (1) ratyfikacja **poprawki IEEE**, (2) certyfikacja **Wi-Fi Alliance** (obowiązkowe vs opcjonalne!), (3) **regulacje regionalne** (`ETSI` vs `FCC`), (4) **wydanie OS WLC** (np. IOS-XE 17.15 vs 17.18), (5) **sprzęt AP + PoE/mGig** (`CW9176/9178`) oraz (6) **dojrzałość OS/sterownika klienta**. Brak *którejkolwiek* blokuje ROI.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego znaczek „Wi-Fi 7 Certified” na pudełku AP NIE gwarantuje identycznej wydajności wszystkich klientów Wi-Fi 7?',
          a: 'B1-B2: Certyfikacja testuje wymagane minimum, a zaawansowane dodatki jak podwójne aktywne MLO czy 320 MHz zależą od układu i ceny urządzenia. Szczegół Senior: cienkie laptopy często mają tańszy **EMLSR** (jedno aktywne łącze TX) zamiast pełnego **STR MLMR**, różne limity szerokości (`160` vs `320 MHz`) oraz różne błędy sterowników w `preamble puncturing` czy `GCMP-256`.',
          difficulty: 'Principal'
        },
        {
          q: 'Podaj konkretny przykład, w którym sprawdzony w USA projekt Wi-Fi 7 łamie europejską rzeczywistość inżynierską.',
          a: 'B1-B2: W USA można używać kanałów 320 MHz i 160 MHz w 1,200 MHz pasma 6 GHz, podczas gdy Europa ma tylko 480 MHz. Szczegół Senior: EU `EN 303 687` (`5945–6425 MHz`) dopuszcza zaledwie **jeden** nienakładający się kanał 320 MHz (vs trzy w USA) i obecnie brakuje amerykańskich opcji zewnętrznych AFC Standard Power — klonowanie szablonów USA do EMEA rujnuje projekt.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak reagujesz na PoC producenta deklarującego „5 Gbps rzeczywistego Wi-Fi 7” podczas obrony RFP?',
          a: 'B1-B2: Zapytaj jaki pojedynczy klient, dystans, szerokość kanału i pusty pokój były testowane — a potem powtórz test na *naszych* urządzeniach pod obciążeniem. Szczegół Senior: odtwórz test RFP z produkcyjnymi modelami klientów (laptopy, telefony, skanery), realną gęstością AP (`20/40/80 MHz`), WPA3-Enterprise + ISE, aktywnym roamingiem i europejskim limitem EIRP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz zatwierdzania funkcji w 6 bramkach dla wieloregionalnego odświeżenia Wi-Fi 7',
        objectives: ['Skrypt ewaluatora 6 bramek w Pythonie', 'Przykładowa lista kontrolna RFP dla EU + US'],
        steps: [
          'Uruchom offline ewaluator Pythona, dodając dwie własne funkcje (np. `UL_OFDMA_LegacyScanners`, `AFC_Outdoor_EU`).',
          'Udokumentuj dokładne dowody wymagane dla statusu `PASS` każdej bramki (RFC/IEEE, ID certyfikatu WFA, PDF ETSI, Release Notes IOS-XE, audyt PoE, log testów klientów).',
          'Napisz 5-zdaniowe podsumowanie dla CFO korygujące oczekiwania co do prędkości Wi-Fi 7 w pierwszym dniu dla istniejącej floty laptopów Wi-Fi 5/6.'
        ]
      }
    }
  );
})();
