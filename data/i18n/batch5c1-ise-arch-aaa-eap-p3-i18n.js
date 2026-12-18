// Localized Batch 5C.1 Cisco ISE 3.3/3.4 Architecture, AAA, RADIUS/RadSec, TACACS+ & EAP Internals (Part 3: Topics 13-20)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE/ISE syntax, daemon names, protocol attributes, and acronyms remain strictly in English.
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

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // -------------------------------------------------------------------------
  // 13. nac-eap-over-lan-8021x-state-machine
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-eap-over-lan-8021x-state-machine',
    {
      title: 'Скінченний автомат IEEE 802.1X EAPoL: Controlled/Uncontrolled порти, таймери та Host-Modes',
      designBrief:
        'Простежте скінченний автомат IEEE 802.1X EAPoL (EtherType 0x888E) між Supplicant, Authenticator та ISE PSN — опановуючи віртуальні порти Controlled і Uncontrolled, таймери dot1x в IOS-XE та ізоляцію host-mode.',
      overview:
        'IEEE 802.1X поділяє кожен фізичний порт доступу на **Uncontrolled Port** (до авторизації пропускає лише кадри `EAPoL` `0x888E` на multicast MAC призначення `01:80:C2:00:00:03`) та **Controlled Port** (блокує або фільтрує трафік даних і DHCP доти, доки `Access-Accept` не переведе сесію у стан Authorized). Хибне розуміння переходів станів EAPoL, таймерів `tx-period`/`supp-timeout` або вибір `multi-domain` там, де док-станція чи віртуальна машина VMware на ноутбуці передають кілька DATA MAC-адрес, спричиняє мовчазне відкидання портів, яке виглядає як збій RADIUS.',
      keyConcepts: [
        {
          term: 'Тристороння модель та канальний multicast `01:80:C2:00:00:03` (`EtherType 0x888E`)',
          detail:
            '`Supplicant` (NIC/ОС кінцевого пристрою) обмінюється на Layer 2 кадрами `EAPoL` (`0x888E`) виключно з безпосередньо підключеним `Authenticator` (портом комутатора Catalyst). Оскільки `01:80:C2:00:00:03` є зарезервованою IEEE адресою канального рівня для мостів, комутатори ніколи не розсилають EAPoL по VLAN — комутатор знімає заголовок EAPoL і інкапсулює внутрішній `EAP` у RADIUS `EAP-Message (79)` у бік `Authentication Server` (ISE PSN).'
        },
        {
          term: 'Послідовність кадрів EAPoL (`Start`, `Req/Identity`, `Resp/Identity`, `Success`/`Failure`, `Logoff`)',
          detail:
            'Підняття лінку запускає `session-started`: Authenticator надсилає `EAP-Request/Identity` (або Supplicant ініціює `EAPoL-Start`). Supplicant відповідає `EAP-Response/Identity` -> комутатор пересилає до ISE -> ISE узгоджує метод EAP (`TLS`/`TEAP`) через `Access-Challenge` -> після `Access-Accept` комутатор видає `EAP-Success` та відкриває Controlled Port (або застосовує dACL/VLAN/SGT).'
        },
        {
          term: 'Семантика IOS-XE `host-mode` (`single-host`, `multi-host`, `multi-domain`, `multi-auth`)',
          detail:
            '`single-host`: усього 1 MAC. `multi-host`: небезпечний застарілий режим, де 1-й MAC проходить автентифікацію, а КОЖЕН наступний MAC проходить без перевірки! `multi-domain`: рівно 1 VOICE MAC + 1 DATA MAC (ламається, якщо хаб, док-станція або локальна ВМ у режимі bridge додає 2-й DATA MAC!). `multi-auth`: 1 VOICE MAC + кілька незалежно автентифікованих DATA MAC (рекомендований стандарт).'
        },
        {
          term: 'Критичні таймери IOS-XE `dot1x` (`tx-period`, `supp-timeout`, `max-reauth-req`, `quiet-period`)',
          detail:
            '`tx-period` (`за замовчуванням 30s`, оптимізовано `5–10s`) визначає паузу між початковими запитами `EAP-Request/Identity`; `supp-timeout` (`за замовчуванням 30s`, оптимізовано `10s`) обмежує очікування відповіді супліканта на EAP challenge; `max-reauth-req` (`за замовчуванням 2`) задає кількість повторів до збою; `quiet-period` (`за замовчуванням 60s`, оптимізовано `5–15s`) призупиняє повторні спроби після невдалої автентифікації.'
        },
        {
          term: 'Стани Controlled Port: Pre-Auth Open, Low-Impact ACL та Closed Mode',
          detail:
            '`authentication open` пропускає трафік через Controlled Port до або навіть після збою (Monitor Mode); `Low-Impact Mode` призначає помірний pre-auth ACL для DHCP/DNS/AD, блокуючи корпоративні сервіси; `Closed Mode` обмежує Uncontrolled Port суворо кадрами EAPoL (і за потреби CDP/LLDP) до повної авторизації.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте точну зміну інкапсуляції на комутаторі Catalyst: кінцевий хост надсилає `Ethernet II + EAPoL (0x888E) + EAP` -> комутатор Catalyst повністю термінує L2 EAPoL, витягує байти `EAP`, загортає їх у `IP + UDP/1812 + RADIUS EAP-Message (Attr 79)` та пересилає до ISE PSN. Після отримання `Access-Accept` комутатор програмує привʼязки UADP/ACL/VLAN/SGT на Controlled Port і відправляє `EAP-Success` у кабель.',
        'Передумови: увімкніть `dot1x system-auth-control` глобально; налаштуйте `spanning-tree portfast` на граничних портах, щоб затримки переходу STP (`30s`!) не поглинали перші кадри EAPoL/DHCP; перевірте, що проміжний VoIP-телефон пропускає кадри EAPoL (`01:80:C2:00:00:03`), і налаштуйте `authentication host-mode multi-domain` або `multi-auth`.',
        'Обмеження платформи: кожен порт Catalyst 9300/9200 має апаратне обмеження таблиці сесій (наприклад, максимум `8–32` сесій MAB/802.1X на порт у режимі `multi-auth` залежно від ASIC); підключення некерованого настільного хаба з `> 10` хостами або частим флепом MAC викликає помилки MAC-move/violation.',
        'Попередження про операційний ризик: використання `authentication host-mode multi-host` у продакшені дозволяє зловмиснику підʼєднати дешевий 5-портовий комутатор за автентифікованим принтером чи ПК і отримати повністю неавтентифікований доступ до мережі; навпаки, залишення `tx-period 30` і `max-req 2` змушує headless-принтери MAB чекати `60–90 секунд` перед перемиканням, якщо замість паралельного IBNS 2.0 налаштовано послідовний режим.',
        'Детермінований відкат: якщо надто агресивні `dot1x timeout supp-timeout 2` або `multi-domain` призводять до обриву легітимних багатоадресних робочих станцій чи повільних VoIP-телефонів, збільште `supp-timeout` до `10`, перемкніть `host-mode` на `multi-auth` або тимчасово застосуйте `authentication open` (Monitor Mode) на проблемному шаблоні порту під час збору debug EAPoL.'
      ],
      cliTitles: [
        'Тюнінг таймерів Catalyst 9300 802.1X EAPoL, Multi-Auth та шаблон Low-Impact Pre-Auth',
        'Діагностика скінченного автомата 802.1X та сесій EAPoL в IOS-XE'
      ],
      expected:
        'Simulated evidence: `show dot1x interface GigabitEthernet1/0/14 details` підтверджує `PAE = AUTHENTICATOR`, `TxPeriod = 7`, `SuppTimeout = 10`, `Auth SM State = AUTHENTICATED` та `EAP Controlled Port = AUTHORIZED` у режимі `host-mode multi-auth`.',
      comparisonTable: {
        title: 'Поведінка режимів IEEE 802.1X `host-mode` на Catalyst 9000',
        headers: ['Режим Host Mode', 'Ліміт домену Voice', 'Ліміт домену Data', 'Вердикт безпеки та експлуатації'],
        rows: [
          ['`single-host`', 'Немає (спільно з 1 загальним)', '1 MAC загалом', 'Найсуворіший; ламає послідовне підключення IP-телефон + ПК'],
          ['`multi-host`', 'Спільний відкритий', '1-й MAC автентифікує всіх', 'Небезпечний антипатерн; ніколи не розгортайте в корпоративній LAN'],
          ['`multi-domain`', '1 Voice MAC', '1 Data MAC', 'Ламається, коли USB-C док + MAC ноутбука або bridge ВМ ділять порт'],
          ['`multi-auth`', '1 Voice MAC', 'Кілька незалежно автентифікованих MAC', 'Корпоративний стандарт для портів телефон + ПК + ВМ/док-станція']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Робоча станція, підключена через настільний IP-телефон, застрягає у стані `Auth SM State = CONNECTING` аж до тайм-ауту та переходу в MAB',
          causes: [
            'Служба `Wired AutoConfig (Dot3Svc)` на ноутбуці вимкнена, АБО настільний IP-телефон відкинув кадри EAPoL `01:80:C2:00:00:03` через застарілу прошивку чи збій узгодження живлення CDP/LLDP.',
            'Або режим `multi-domain` уже утримував застарілу MAC-адресу від док-станції, коли до порту ПК на телефоні підʼєднали інший ноутбук (`security-violation`).'
          ],
          resolution: [
            'Перевірте `show dot1x interface ... details` та `show access-session` на наявність `SECURITY_VIOLATION` або нульових лічильників RX `EAPoL`.',
            'Перемкніть порт у `multi-auth`, переконайтеся в наскрізному проходженні EAPoL на ПК-порту телефону та запустіть `Dot3Svc` у Windows.'
          ]
        },
        {
          symptom:
            'Порт комутатора перемикається між `AUTHENTICATED` та `IDLE` кожні кілька хвилин із повідомленням `%DOT1X-5-FAIL` у журналах',
          causes: [
            'Надмірно жорсткий `supp-timeout` (`<= 2s`) обривав повільні рукостискання TLS 1.3 або запити PIN смарт-картки на клієнтах.',
            'Або фізичне моргання Layer 1 (`err-disable`/скидання PoE/несправний конектор RJ45) скинуло скінченний автомат EAPoL (`link-down`).'
          ],
          resolution: [
            'Перевірте лічильники помилок і збоїв інтерфейсу (`show interfaces ... counters errors` та `show power inline`) і налаштуйте `dot1x timeout supp-timeout 10` + `tx-period 7`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ноутбук із віртуальною машиною Linux/Windows у режимі bridge або USB-C док-станцією може раптово втратити звʼязок на порту 802.1X у режимі `multi-domain`?',
          a: '`multi-domain` суворо дозволяє ЛИШЕ одну MAC-адресу в домені DATA та одну MAC-адресу в домені VOICE. Коли bridge ВМ або док-станція предʼявляє другу MAC-адресу в домені даних, IOS-XE фіксує порушення автентифікації та відкидає зайву MAC-адресу — тоді як `multi-auth` автентифікує кожну DATA MAC окремо.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається на Layer 2, коли комутатор Cisco Catalyst отримує кадр `EAPoL`, адресований на `01:80:C2:00:00:03`, і чому EAPoL ніколи не перетинає uplink-транк?',
          a: '`01:80:C2:00:00:03` — це зарезервована IEEE 802.1D link-local multicast адреса моста. Комутатор Catalyst перехоплює кадр безпосередньо на Uncontrolled Port порту доступу (`EAPoL` `0x888E`), ніколи не пересилає його у VLAN чи транки та інкапсулює внутрішній `EAP` у `RADIUS` `Attr 79` у напрямку ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `spanning-tree portfast` має прямий експлуатаційний вплив на час підключення `802.1X` на граничних портах комутатора?',
          a: 'Без `portfast` граничний порт витрачає до `30 секунд` на переходи через стани STP `Listening` і `Learning` (відкат до `802.1D`), блокуючи трафік користувача та DHCP навіть після авторизації Controlled Port протоколом 802.1X — це спричиняє тайм-аути DHCP і повторні спроби супліканта ОС до початку передачі даних.',
          difficulty: 'Senior'
        },
        {
          q: 'У виводі `show dot1x interface` чим відрізняється `Auth SM State` (скінченний автомат PAE) від `Auth BEND SM State` (скінченний автомат Backend Authentication)?',
          a: '`Auth SM State` відстежує обмін EAPoL на стороні каналу з суплікантом кінцевого пристрою (`CONNECTING`, `AUTHENTICATING`, `AUTHENTICATED`, `HELD`), тоді як `Auth BEND SM State` відстежує серверний обмін RADIUS із ISE (`REQUEST`, `RESPONSE`, `SUCCESS`, `FAIL`, `IDLE`), що дозволяє інженерам точно локалізувати затримку — з боку мережевої карти користувача чи з боку ISE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування скінченного автомата 802.1X EAPoL, таймерів та порівняння Multi-Auth і Multi-Domain',
        objectives: [
          'Перевірити переходи станів `EAPoL` `0x888E` на порту доступу IOS-XE.',
          'Спостерігати порушення `multi-domain` порівняно з багатоадресною роботою `multi-auth`.'
        ],
        steps: [
          'Застосуйте шаблон `CORP_EDGE_DOT1X` із `tx-period 7`, `supp-timeout 10` та `multi-domain` на тестовому порту й перевірте `show dot1x interface ... details`.',
          'Подайте другу DATA MAC-адресу (наприклад, bridge ВМ) на тому ж порту та зафіксуйте спрацювання порушення; перемкніть на `multi-auth` і підтвердіть незалежну автентифікацію.',
          'Зніміть дамп кадрів через port mirror і перевірте послідовність `EAPoL-Start`, `Request/Identity`, `Response/Identity` та `EAP-Success`.'
        ]
      }
    },
    {
      title: 'Maszyna stanów IEEE 802.1X EAPoL: porty Controlled/Uncontrolled, timery i tryby Host-Mode',
      designBrief:
        'Prześledź maszynę stanów IEEE 802.1X EAPoL (EtherType 0x888E) pomiędzy Supplicant, Authenticator i ISE PSN — opanowując wirtualne porty Controlled oraz Uncontrolled, timery dot1x w IOS-XE i izolację trybów host-mode.',
      overview:
        'Standard IEEE 802.1X dzieli każdy fizyczny port dostępowy na **Uncontrolled Port** (przepuszczający przed autoryzacją wyłącznie ramki `EAPoL` `0x888E` na docelowy adres multicast `01:80:C2:00:00:03`) oraz **Controlled Port** (blokujący lub filtrujący ruch danych i DHCP do chwili, gdy `Access-Accept` przełączy sesję w stan Authorized). Błędne rozumienie przejść stanów EAPoL, timerów `tx-period`/`supp-timeout` lub wybranie `multi-domain` w miejscu, gdzie stacja dokująca lub maszyna wirtualna VMware na laptopie prezentuje wiele adresów DATA MAC, prowadzi do cichego zrywania portu wyglądającego jak awaria RADIUS.',
      keyConcepts: [
        {
          term: 'Model trójstronny i lokalny multicast `01:80:C2:00:00:03` (`EtherType 0x888E`)',
          detail:
            '`Supplicant` (karta sieciowa/OS urządzenia końcowego) komunikuje się w warstwie 2 za pomocą `EAPoL` (`0x888E`) wyłącznie z bezpośrednio podłączonym `Authenticator` (portem przełącznika Catalyst). Ponieważ `01:80:C2:00:00:03` to zarezerwowany przez IEEE adres multicast mostu warstwy łącza, przełączniki nigdy nie rozsyłają EAPoL po VLAN — przełącznik zdejmuje ramkę EAPoL i kapsułkuje wewnętrzny `EAP` w atrybucie RADIUS `EAP-Message (79)` kierowanym do `Authentication Server` (ISE PSN).'
        },
        {
          term: 'Sekwencja ramek EAPoL (`Start`, `Req/Identity`, `Resp/Identity`, `Success`/`Failure`, `Logoff`)',
          detail:
            'Podniesienie łącza wyzwala `session-started`: Authenticator wysyła `EAP-Request/Identity` (lub Supplicant inicjuje `EAPoL-Start`). Supplicant odsyła `EAP-Response/Identity` -> przełącznik przekazuje do ISE -> ISE negocjuje metodę EAP (`TLS`/`TEAP`) przez `Access-Challenge` -> `Access-Accept` powoduje wysłanie przez przełącznik `EAP-Success` i otwarcie Controlled Port (lub nałożenie dACL/VLAN/SGT).'
        },
        {
          term: 'Semantyka `host-mode` w IOS-XE (`single-host`, `multi-host`, `multi-domain`, `multi-auth`)',
          detail:
            '`single-host`: łącznie 1 MAC. `multi-host`: groźny tryb archaiczny, w którym uwierzytelnienie 1. MAC otwiera port bez kontroli dla KAŻDEGO kolejnego MAC! `multi-domain`: dokładnie 1 VOICE MAC + 1 DATA MAC (zawodzi, gdy hub, stacja dokująca lub lokalna VM w trybie bridge wystawia drugi DATA MAC!). `multi-auth`: 1 VOICE MAC + wiele niezależnie uwierzytelnianych DATA MAC (zalecany standard).'
        },
        {
          term: 'Kluczowe timery `dot1x` w IOS-XE (`tx-period`, `supp-timeout`, `max-reauth-req`, `quiet-period`)',
          detail:
            '`tx-period` (`domyślnie 30s`, dostrojony `5–10s`) reguluje odstęp między początkowymi sondami `EAP-Request/Identity`; `supp-timeout` (`domyślnie 30s`, dostrojony `10s`) ogranicza czas oczekiwania na odpowiedź suplikanta na wyzwanie EAP; `max-reauth-req` (`domyślnie 2`) zlicza ponowienia przed błędem; `quiet-period` (`domyślnie 60s`, dostrojony `5–15s`) wstrzymuje kolejne próby po odrzuceniu.'
        },
        {
          term: 'Stany Controlled Port: Pre-Auth Open, Low-Impact ACL i Closed Mode',
          detail:
            '`authentication open` przepuszcza ruch przez Controlled Port przed autoryzacją lub mimo błędu (Monitor Mode); `Low-Impact Mode` podpina łagodny pre-auth ACL wpuszczający DHCP/DNS/AD przy blokadzie zasobów firmowych; `Closed Mode` ogranicza Uncontrolled Port ściśle do EAPoL (plus opcjonalnie CDP/LLDP) aż do autoryzacji.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź dokładne przejście enkapsulacji w przełączniku Catalyst: stacja wysyła `Ethernet II + EAPoL (0x888E) + EAP` -> przełącznik Catalyst całkowicie terminuje L2 EAPoL, wyodrębnia bajty `EAP`, pakuje je w `IP + UDP/1812 + RADIUS EAP-Message (Attr 79)` i wysyła do ISE PSN. Po otrzymaniu `Access-Accept` przełącznik programuje reguły UADP/ACL/VLAN/SGT na Controlled Port i wysyła `EAP-Success` w przewód.',
        'Warunki wstępne: włącz globalnie `dot1x system-auth-control`; skonfiguruj `spanning-tree portfast` na portach brzegowych, aby opóźnienia przejść STP (`30s`!) nie pochłaniały pierwszych ramek EAPoL/DHCP; zweryfikuj, czy pośredniczący telefon VoIP przepuszcza ramki EAPoL (`01:80:C2:00:00:03`) oraz ustaw `authentication host-mode multi-domain` lub `multi-auth`.',
        'Ograniczenia platformy: każdy port Catalyst 9300/9200 narzuca sprzętowe limity tabeli sesji (np. maks. `8–32` sesji MAB/802.1X na port w trybie `multi-auth` zależnie od ASIC); podłączenie niezarządzalnego przełącznika biurkowego z `> 10` hostami lub częstym przemieszczaniem MAC wywołuje błędy MAC-move/violation.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `authentication host-mode multi-host` na produkcji pozwala atakującemu wpiąć tani 5-portowy switch za uwierzytelnioną drukarką lub komputerem i uzyskać w pełni nieuwierzytelniony dostęp do sieci; z kolei pozostawienie `tx-period 30` i `max-req 2` zmusza drukarki MAB do czekania `60–90 sekund` na przełączenie, gdy zamiast współbieżnego IBNS 2.0 użyto trybu sekwencyjnego.',
        'Deterministyczny rollback: jeśli zbyt agresywne `dot1x timeout supp-timeout 2` lub `multi-domain` przerywają działanie wieloadresowych stacji roboczych czy wolnych telefonów VoIP, podnieś `supp-timeout` do `10`, przełącz `host-mode` na `multi-auth` albo tymczasowo zastosuj `authentication open` (Monitor Mode) w szablonie portu podczas analizy debug EAPoL.'
      ],
      cliTitles: [
        'Strojenie timerów Catalyst 9300 802.1X EAPoL, tryb Multi-Auth oraz szablon Low-Impact Pre-Auth',
        'Diagnostyka maszyny stanów 802.1X oraz sesji EAPoL w systemie IOS-XE'
      ],
      expected:
        'Simulated evidence: `show dot1x interface GigabitEthernet1/0/14 details` potwierdza `PAE = AUTHENTICATOR`, `TxPeriod = 7`, `SuppTimeout = 10`, `Auth SM State = AUTHENTICATED` oraz `EAP Controlled Port = AUTHORIZED` przy włączonym `host-mode multi-auth`.',
      comparisonTable: {
        title: 'Zachowanie trybów IEEE 802.1X `host-mode` na przełącznikach Catalyst 9000',
        headers: ['Tryb Host Mode', 'Limit domeny Voice', 'Limit domeny Data', 'Werdykt bezpieczeństwa i operacyjny'],
        rows: [
          ['`single-host`', 'Brak (współdzieli 1 łącznie)', '1 MAC łącznie', 'Najbardziej restrykcyjny; blokuje kaskadę telefon IP + PC'],
          ['`multi-host`', 'Współdzielony otwarty', '1. MAC otwiera port dla reszty', 'Niebezpieczny antywzorzec; nigdy nie wdrażaj w sieci firmowej'],
          ['`multi-domain`', '1 Voice MAC', '1 Data MAC', 'Zawodzi, gdy stacja dokująca USB-C lub bridge VM współdzieli port'],
          ['`multi-auth`', '1 Voice MAC', 'Wiele niezależnie uwierzytelnianych MAC', 'Standard korporacyjny dla portów telefon + PC + VM/dok']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Stacja robocza podłączona za biurkowym telefonem IP utknęła w stanie `Auth SM State = CONNECTING` aż do przekroczenia czasu i przejścia w MAB',
          causes: [
            'Usługa `Wired AutoConfig (Dot3Svc)` na laptopie była wyłączona LUB telefon biurkowy odrzucił ramki EAPoL `01:80:C2:00:00:03` przez przestarzały firmware albo błąd negocjacji zasilania CDP/LLDP.',
            'Albo tryb `multi-domain` wciąż utrzymywał stary adres MAC z poprzedniej stacji dokującej w chwili podpięcia kolejnego laptopa do portu PC telefonu (`security-violation`).'
          ],
          resolution: [
            'Sprawdź `show dot1x interface ... details` oraz `show access-session` pod kątem `SECURITY_VIOLATION` lub zerowych liczników RX `EAPoL`.',
            'Przełącz port na `multi-auth`, zweryfikuj przekazywanie EAPoL przez port PC telefonu i uruchom usługę `Dot3Svc` w Windows.'
          ]
        },
        {
          symptom:
            'Port przełącznika naprzemiennie przechodzi między `AUTHENTICATED` a `IDLE` co kilka minut z wpisami `%DOT1X-5-FAIL` w logach',
          causes: [
            'Zbyt krótki czas `supp-timeout` (`<= 2s`) przerywał wolne negocjacje TLS 1.3 lub okna PIN kart inteligentnych na stacjach końcowych.',
            'Lub niestabilność fizyczna Layer 1 (`err-disable`/reset PoE/luźny wtyk RJ45) resetowała maszynę stanów EAPoL (`link-down`).'
          ],
          resolution: [
            'Sprawdź liczniki błędów interfejsu (`show interfaces ... counters errors` i `show power inline`), a następnie ustaw `dot1x timeout supp-timeout 10` i `tx-period 7`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego laptop uruchamiający maszynę wirtualną Linux/Windows w trybie bridge lub stację dokującą USB-C może nagle stracić łączność na porcie 802.1X z `multi-domain`?',
          a: '`multi-domain` ściśle dopuszcza WYŁĄCZNIE jeden adres MAC w domenie DATA i jeden w domenie VOICE. Gdy bridge VM lub dok prezentuje drugi adres DATA MAC, IOS-XE zgłasza naruszenie uwierzytelniania i odrzuca dodatkowy adres — podczas gdy `multi-auth` uwierzytelnia każdy adres DATA MAC niezależnie.',
          difficulty: 'Senior'
        },
        {
          q: 'Co dzieje się w warstwie 2, gdy przełącznik Cisco Catalyst odbiera ramkę `EAPoL` zaadresowaną na `01:80:C2:00:00:03`, i dlaczego EAPoL nigdy nie przechodzi przez trunk uplinkowy?',
          a: '`01:80:C2:00:00:03` jest zarezerwowanym adresem multicast mostu lokalnego według IEEE 802.1D. Przełącznik Catalyst przechwytuje ramkę bezpośrednio na porcie Uncontrolled Port interfejsu dostępowego (`EAPoL` `0x888E`), nigdy nie rozgłasza jej po VLAN ani trunkach oraz kapsułkuje wewnętrzny komunikat `EAP` w `RADIUS` `Attr 79` w kierunku ISE.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `spanning-tree portfast` ma bezpośredni wpływ operacyjny na czas podłączania `802.1X` na portach brzegowych?',
          a: 'Bez `portfast` port brzegowy spędza nawet `30 sekund` na przejściu przez stany STP `Listening` i `Learning` (tryb zapasowy `802.1D`), blokując ruch użytkownika i DHCP już po otwarciu Controlled Port przez 802.1X — co wywołuje timeouty DHCP oraz powtórzenia suplikanta systemu operacyjnego przed przepuszczeniem danych.',
          difficulty: 'Senior'
        },
        {
          q: 'Co odróżnia w poleceniu `show dot1x interface` stan `Auth SM State` (maszynę stanów PAE) od `Auth BEND SM State` (maszynę stanów Backend Authentication)?',
          a: '`Auth SM State` śledzi konwersację EAPoL po stronie łącza z suplikantem stacji (`CONNECTING`, `AUTHENTICATING`, `AUTHENTICATED`, `HELD`), natomiast `Auth BEND SM State` śledzi wymianę RADIUS po stronie zaplecza z ISE (`REQUEST`, `RESPONSE`, `SUCCESS`, `FAIL`, `IDLE`), umożliwiając inżynierom rozróżnienie przestoju po stronie karty sieciowej od przestoju po stronie ISE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie maszyny stanów 802.1X EAPoL, timerów oraz porównanie Multi-Auth i Multi-Domain',
        objectives: [
          'Zweryfikować przejścia `EAPoL` `0x888E` na porcie dostępowym IOS-XE.',
          'Zaobserwować naruszenie `multi-domain` w porównaniu z niezależną pracą wielu MAC w `multi-auth`.'
        ],
        steps: [
          'Zastosuj profil `CORP_EDGE_DOT1X` z `tx-period 7`, `supp-timeout 10` i `multi-domain` na porcie testowym oraz zweryfikuj `show dot1x interface ... details`.',
          'Wprowadź drugi DATA MAC (np. maszynę VM w trybie bridge) na tym samym porcie i zaobserwuj wyzwolenie naruszenia; przełącz na `multi-auth` i potwierdź niezależne uwierzytelnienie.',
          'Przechwyć ramki za pomocą port mirroringu i zweryfikuj sekwencję `EAPoL-Start`, `Request/Identity`, `Response/Identity` oraz `EAP-Success`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 14. nac-eap-tls-mutual-auth-tls13
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-eap-tls-mutual-auth-tls13',
    {
      title: 'Взаємна автентифікація EAP-TLS (RFC 5216 / RFC 9190) та криптографічне рукостискання TLS 1.3',
      designBrief:
        'Опануйте криптографічне рукостискання EAP-TLS у TLS 1.2 (RFC 5216) та TLS 1.3 (RFC 9190) в ISE 3.4 — включно з шифрованими сертифікатами клієнта, Commitment Messages, формуванням MSK/EMSK, Certificate Authentication Profiles (CAP) та Strong Cert Mapping (KB5014754).',
      overview:
        'EAP-TLS залишається золотим стандартом корпоративного Zero-Trust доступу до мережі, оскільки і клієнтський суплікант, і ISE PSN криптографічно доводять ідентичність через сертифікати X.509 — повністю усуваючи спільні паролі, NT-хеші та фішинг. Проте перехід на **EAP-TLS 1.3 (RFC 9190)** у Cisco ISE 3.4 приносить нові криптографічні механізми — шифровані повідомлення сертифікатів, післярукостискальні **Commitment Messages** і нові шифронабори TLS 1.3 — тоді як посилення захисту Windows Active Directory (`KB5014754` Strong Certificate Mapping) вимагає коректного вбудовування `SID` користувача чи компʼютера (OID `1.3.6.1.4.1.311.25.2`) усередину сертифікатів.',
      keyConcepts: [
        {
          term: 'Взаємна перевірка X.509 та виведення ключів (`MSK` / `EMSK`)',
          detail:
            'В EAP-TLS суплікант перевіряє сертифікат `EAP Authentication` вузла ISE PSN (ланцюжок до довіреного Root CA, збіг імені хоста в SAN, EKU `Server Authentication 1.3.6.1.5.5.7.3.1`), а ISE перевіряє клієнтський сертифікат (ланцюжок до довіреного CA, EKU `Client Authentication 1.3.6.1.5.5.7.3.2`, статус CRL/OCSP). Обидві сторони обчислюють ідентичний `Master Session Key (MSK)` / `EMSK`, що експортується через `MS-MPPE-Send/Recv-Key` для WPA3 або MACsec MKA.'
        },
        {
          term: 'Рукостискання на дроті: TLS 1.2 (RFC 5216) проти TLS 1.3 (RFC 9190)',
          detail:
            'У TLS 1.2 повідомлення `Certificate` та `CertificateRequest` передаються відкритим текстом до `ChangeCipherSpec`, розкриваючи пасивним спостерігачам CN та імена хостів клієнтів. У **TLS 1.3 (RFC 9190, підтримується в ISE 3.4)** усе після `ServerHello` шифрується ефемерними ключами ECDHE для приховування ідентичності клієнта, а RFC 9190 додає обовʼязковий `Commitment Message` (порожній прикладний запис TLS `0x00`) перед `EAP-Success`, щоб суплікант знав про прийняття сертифіката сервером.'
        },
        {
          term: 'ISE Certificate Authentication Profile (`CAP`) та Binary Certificate Comparison',
          detail:
            'Профіль `CAP` в ISE зіставляє поле (`SAN - User Principal Name`, `SAN - DNS Name`, `Common Name` або `Identity Match`) зі сховищем ідентичності (`AD` / `LDAP`) І опціонально виконує **Binary Certificate Comparison** (побайтне порівняння наданого сертифіката з атрибутом `userCertificate` в AD — заувага: це ламає хмарні/Intune SCEP сертифікати, якщо вони не публікуються в AD!).'
        },
        {
          term: 'Microsoft `KB5014754` Strong Certificate Mapping (`OID 1.3.6.1.4.1.311.25.2`)',
          detail:
            'Сучасні контролери домену Windows примусово вимагають Strong Certificate Mapping (`KB5014754`), відхиляючи слабке зіставлення лише за Subject/UPN, якщо сертифікат X.509 не містить розширення AD `SID` (`1.3.6.1.4.1.311.25.2`). Хоча пошук ISE в AD через `CAP` опитує AD напряму через Kerberos/LDAP, узгодження шаблонів PKI зі Strong Mapping запобігає збоям у AD CS, NPS та Kerberos.'
        },
        {
          term: 'Відновлення сесій EAP-TLS (`Stateless TLS Tickets` та `Session ID`)',
          detail:
            'Повторна автентифікація кожні 60 хвилин із повними асиметричними рукостисканнями ECDHE/RSA перевантажує CPU PSN під час роумінгу або циклів reauth. Увімкнення **TLS Session Resumption** дозволяє швидку симетричну тикетну реавтентифікацію (`1–2` RTT) між PSN одного розгортання ISE за умови синхронізації ключів тикетів.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть, чому EAP-TLS 1.3 (RFC 9190) вимагає одночасно оновлених суплікантів (Windows 11 22H2+/macOS/Linux OpenSSL 3) ТА ISE 3.4 із увімкненим `Allow TLS 1.3` у `Allowed Protocols`. Чітко сформулюйте, коли **Binary Certificate Comparison** усередині ISE `CAP` ПОТРІБНО вимикати: якщо Intune/Jamf NDES/SCEP видає сертифікати пристроям без запису в локальний атрибут AD `userCertificate`, увімкнення Binary Comparison відхилить 100% входів!',
        'Передумови: переконайтеся, що PSN вузли ISE довіряють усьому ланцюжку видавничого Sub-CA + Root CA (`Administration > System > Certificates > Trusted Certificates` з опцією `Trust for authentication within ISE`); перевірте, що системний сертифікат `EAP Authentication` на ISE містить EKU `Server Authentication`, коректний SAN DNS та ключ RSA >= 2048 або ECDSA P-256/384; акуратно налаштуйте політики резервного відкату OCSP/CRL.',
        'Обмеження платформи: TLS 1.3 повністю видаляє застарілу передачу ключів RSA, SHA-1 і шифри 3DES/RC4 — старі вбудовані сканери штрих-кодів, принтери чи термінали Windows 7/CE не зможуть узгодити TLS 1.3, якщо їх не ізолювати в окремому Policy Set із дозволом TLS 1.2 (в ISE можна одночасно увімкнути `Allow TLS 1.2` + `Allow TLS 1.3`!). Повні асиметричні рукостискання EAP-TLS споживають суттєво більше CPU PSN, ніж відновлені тикети або MAB.',
        'Попередження про операційний ризик: увімкнення `Allow TLS 1.3` без тестування старих бездротових сканерів штрих-кодів або старіших суплікантів — так само як і активація `Binary Certificate Comparison` для сертифікатів Intune без синхронізації з AD — спричиняє миттєву загальнокампусну відмову з помилками `12515` / `12520` EAP-TLS.',
        'Детермінований відкат: тримайте `TLS 1.2` увімкненим разом із `TLS 1.3` у налаштуваннях ISE `Allowed Protocols` (`EAP-TLS`) під час поетапного впровадження TLS 1.3; якщо окрема група суплікантів ламається через шифри або обробку Commitment в TLS 1.3, вимкніть TLS 1.3 у цільовому сервісі `Allowed Protocols` (`no Allow TLS 1.3`) і проаналізуйте коди TLS alert у `ise-psc.log`.'
      ],
      cliTitles: [
        'Перевірка ланцюжка OpenSSL, Allowed Protocols та CAP для EAP-TLS 1.3 в ISE 3.4',
        'Змодельований журнал ISE 3.4 EAP-TLS Live Log та трасування Commitment у TLS 1.3'
      ],
      expected:
        'Simulated evidence: `openssl x509` підтверджує клієнтський EKU `1.3.6.1.5.5.7.3.2`, відповідний `SAN DNS/UPN` та Microsoft SID OID `1.3.6.1.4.1.311.25.2`, тоді як трасування ISE Live Log засвідчує шифрований обмін сертифікатами TLS 1.3, RFC 9190 `Commitment Message`, статус OCSP `GOOD` та `Access-Accept` із ключами `MS-MPPE`.',
      comparisonTable: {
        title: 'Порівняння EAP-TLS 1.2 (RFC 5216) та EAP-TLS 1.3 (RFC 9190) у Cisco ISE 3.4',
        headers: ['Аспект рукостискання', 'EAP-TLS 1.2 (RFC 5216)', 'EAP-TLS 1.3 (RFC 9190 / ISE 3.4)'],
        rows: [
          ['Приватність сертифіката клієнта', 'Передається відкритим текстом у TLS-рукостисканні', 'Шифрується після `ServerHello` (ідентичність приховано на дроті)'],
          ['Обмін ключами та шифри', 'RSA або ECDHE (підтримує застарілі шифри)', 'Обовʼязковий ефемерний ECDHE (PFS) + AEAD (`AES-GCM`/`ChaCha20`)'],
          ['Раунди обміну та відновлення', 'Повне рукостискання 2-RTT; Session ID/Ticket', 'Рукостискання 1-RTT + Stateless Session Resumption + `Commitment Msg`'],
          ['Сумісність CAP з AD/Intune', 'Ідентичні перевірки CAP SAN/CN + OCSP/CRL', 'Ідентичні перевірки CAP; вимагає супліканта з підтримкою TLS 1.3']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Зареєстровані в Intune ноутбуки Windows не проходять EAP-TLS із помилкою в ISE Live Logs `12520 Certificate validation failed: Binary comparison mismatch`',
          causes: [
            'У профілі `Certificate Authentication Profile` в ISE було позначено `Binary Certificate Comparison`, що очікувало наявності байтів сертифіката в локальному атрибуті AD `userCertificate` — проте Intune SCEP випускає сертифікати без запису назад до AD.'
          ],
          resolution: [
            'Зніміть прапорець `Binary Certificate Comparison` у `CAP_CORP_AD` при використанні сертифікатів MDM/Intune SCEP (або розгорніть AD CS Intune Certificate Connector чи пошук у AD за SAN + OCSP).'
          ]
        },
        {
          symptom:
            'EAP-TLS обривається одразу після `ServerHello` з кодом `12505 Client sent TLS alert: Unknown CA` або `Bad Certificate`',
          causes: [
            'Кінцевий пристрій не мав сертифіката видавничого Sub-CA чи Root CA для `EAP Authentication` вузла ISE PSN у своєму сховищі Trusted Root Store.',
            'Або профіль MDM пристрою перевіряв `Server Name` за `ise.corp.example`, тоді як SAN сертифіката PSN містив лише `ise-psn1.ise.lab.internal`.'
          ],
          resolution: [
            'Перевірте через `openssl`, що ISE PSN надсилає повний ланцюжок проміжних CA та його SAN перелічує кожен FQDN, закріплений у профілях MDM супліканта, і розповсюдьте Root/Sub-CA через GPO/Intune/Jamf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як EAP-TLS 1.3 (RFC 9190) підвищує приватність кінцевих пристроїв у відкритих Wi-Fi та дротових мережах порівняно з EAP-TLS 1.2 (RFC 5216)?',
          a: 'У TLS 1.2 повідомлення серверного і клієнтського `Certificate` (які містять імена хостів, користувачів і серійні номери) передаються відкрито до активації шифрування. У TLS 1.3 (RFC 9190) ефемерне шифрування ECDHE вмикається одразу після `ServerHello`, шифруючи обидва сертифікати й унеможливлюючи пасивний збір імен пристроїв або UPN користувачів.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке призначення повідомлення `Commitment Message` з RFC 9190 наприкінці рукостискання EAP-TLS 1.3?',
          a: 'У TLS 1.3 клієнт надсилає свої шифровані `Certificate` + `Finished` і лише за самим TLS не може зрозуміти, чи прийняв сервер його сертифікат до надходження незахищеного `EAP-Success` (який могла б підробити шахрайська точка доступу чи комутатор). RFC 9190 вимагає зашифрованого сервером порожнього прикладного `Commitment Message` усередині каналу TLS 1.3 на підтвердження успіху взаємної автентифікації перед відправкою `EAP-Success`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому при розгортанні сертифікатів пристроїв Microsoft Intune SCEP для 802.1X EAP-TLS необхідно перевірити налаштування `Binary Certificate Comparison` в ISE `CAP`?',
          a: 'Binary Certificate Comparison змушує ISE запитувати атрибут `userCertificate` в Active Directory та побайтно звіряти його з предʼявленим сертифікатом. Intune SCEP видає сертифікати безпосередньо пристроям без збереження в AD, тож увімкнене Binary Comparison відхилятиме валідні ноутбуки з Intune.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `EAP-TLS Session Resumption` критично важливе у великих кампусних та Wi-Fi розгортаннях?',
          a: 'Кожне повне рукостискання EAP-TLS виконує ресурсомісткі асиметричні операції підпису ECDHE/RSA впродовж кількох раундів EAP. Session Resumption кешує симетричний сесійний тикет між вузлами ISE PSN, щоб погодинні реавтентифікації та швидкий Wi-Fi роумінг завершувалися за 1–2 раунди з мінімальним навантаженням на CPU PSN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка взаємного сертифікованого рукостискання EAP-TLS 1.3 та зіставлення CAP в ISE 3.4',
        objectives: [
          'Перевірити EKU X.509, SAN та ланцюжки довіри CA на клієнті та ISE PSN.',
          'Порівняти видимість пакетів TLS 1.2 та TLS 1.3 (RFC 9190) у ISE Live Logs.'
        ],
        steps: [
          'Проінспектуйте клієнтський і PSN сертифікати через `openssl x509 -text`, підтвердивши EKU `Client Auth` / `Server Auth` і збіг SAN FQDN.',
          'Увімкніть `Allow EAP-TLS` із `TLS 1.3` та `Session Resumption` в ISE `Allowed Protocols` і привʼяжіть `CAP`, налаштований на `SAN`.',
          'Автентифікуйте клієнта Windows 11/Linux і переконайтеся, що ISE Live Logs фіксують `EAP-TLS`, `TLSv1.3` та виведені ключі `MS-MPPE`.'
        ]
      }
    },
    {
      title: 'Wzajemne uwierzytelnianie EAP-TLS (RFC 5216 / RFC 9190) oraz uścisk dłoni TLS 1.3',
      designBrief:
        'Opanuj kryptograficzny uścisk dłoni EAP-TLS dla TLS 1.2 (RFC 5216) oraz TLS 1.3 (RFC 9190) w ISE 3.4 — obejmujący szyfrowane certyfikaty klienta, komunikaty Commitment Message, wyprowadzanie MSK/EMSK, profile CAP i Strong Cert Mapping (KB5014754).',
      overview:
        'EAP-TLS pozostaje złotym standardem korporacyjnego dostępu Zero-Trust do sieci, ponieważ zarówno suplikant klienta, jak i ISE PSN dowodzą tożsamości kryptograficznie przy użyciu certyfikatów X.509 — całkowicie eliminując współdzielone hasła, skróty NT i phishing. Jednak migracja do **EAP-TLS 1.3 (RFC 9190)** w Cisco ISE 3.4 wprowadza odmienne zachowania kryptograficzne — w tym szyfrowane komunikaty certyfikatów, pouściskowe **Commitment Messages** i nowe zestawy szyfrów TLS 1.3 — podczas gdy zaostrzenie Windows Active Directory (`KB5014754` Strong Certificate Mapping) wymaga poprawnego osadzania identyfikatorów `SID` użytkownika/komputera (OID `1.3.6.1.4.1.311.25.2`) w certyfikatach.',
      keyConcepts: [
        {
          term: 'Wzajemna walidacja X.509 oraz wyprowadzanie kluczy (`MSK` / `EMSK`)',
          detail:
            'W EAP-TLS suplikant weryfikuje certyfikat `EAP Authentication` węzła ISE PSN (ścieżkę do zaufanego Root CA, zgodność nazwy hosta w SAN, EKU `Server Authentication 1.3.6.1.5.5.7.3.1`), a ISE waliduje certyfikat klienta (ścieżkę do zaufanego CA, EKU `Client Authentication 1.3.6.1.5.5.7.3.2`, status CRL/OCSP). Obie strony wyprowadzają identyczny klucz `Master Session Key (MSK)` / `EMSK`, eksportowany przez `MS-MPPE-Send/Recv-Key` na potrzeby WPA3 lub MACsec MKA.'
        },
        {
          term: 'Przebieg TLS 1.2 (RFC 5216) vs TLS 1.3 (RFC 9190) w sieci',
          detail:
            'W TLS 1.2 komunikaty `Certificate` i `CertificateRequest` wędrują otwartym tekstem przed `ChangeCipherSpec`, ujawniając pasywnym obserwatorom nazwy CN i tożsamość klientów. W **TLS 1.3 (RFC 9190, wspieranym w ISE 3.4)** wszystko po `ServerHello` jest szyfrowane efemerycznymi kluczami ECDHE — chroniąc prywatność tożsamości klienta — a RFC 9190 dodaje obowiązkowy `Commitment Message` (pusty rekord danych aplikacji TLS `0x00`) przed `EAP-Success`, by suplikant wiedział, że serwer zaakceptował jego certyfikat.'
        },
        {
          term: 'Profil ISE Certificate Authentication Profile (`CAP`) i Binary Certificate Comparison',
          detail:
            'Profil `CAP` w ISE mapuje pole (`SAN - User Principal Name`, `SAN - DNS Name`, `Common Name` lub `Identity Match`) na magazyn tożsamości (`AD` / `LDAP`) ORAZ opcjonalnie wykonuje **Binary Certificate Comparison** (bajtowe porównanie przedstawionego certyfikatu z atrybutem `userCertificate` w AD — uwaga: psuje certyfikaty chmurowe/Intune SCEP, jeśli nie są zapisywane do AD!).'
        },
        {
          term: 'Microsoft `KB5014754` Strong Certificate Mapping (`OID 1.3.6.1.4.1.311.25.2`)',
          detail:
            'Nowoczesne kontrolery domeny Windows wymuszają Strong Certificate Mapping (`KB5014754`), odrzucając słabe mapowania wyłącznie po Subject/UPN, o ile certyfikat X.509 nie zawiera rozszerzenia `SID` z AD (`1.3.6.1.4.1.311.25.2`). Mimo że zapytanie AD z ISE przez `CAP` odpytuje AD bezpośrednio przez Kerberos/LDAP, dopasowanie szablonów PKI do Strong Mapping zapobiega awariom w AD CS, NPS i Kerberos.'
        },
        {
          term: 'Wznawianie sesji EAP-TLS (`Stateless TLS Tickets` i `Session ID`)',
          detail:
            'Ponowne uwierzytelnianie co 60 minut przez pełny asymetryczny uścisk ECDHE/RSA obciąża procesory PSN podczas roamingu lub cykli reauth. Włączenie **TLS Session Resumption** pozwala na szybkie symetryczne ponowne uwierzytelnienie z biletem (`1–2` RTT) między węzłami PSN w tym samym klastrze ISE po zsynchronizowaniu kluczy biletów.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: wyjaśnij, dlaczego EAP-TLS 1.3 (RFC 9190) wymaga jednocześnie zaktualizowanych suplikantów (Windows 11 22H2+/macOS/Linux OpenSSL 3) ORAZ ISE 3.4 z włączoną opcją `Allow TLS 1.3` w `Allowed Protocols`. Wyraźnie wskaż, kiedy **Binary Certificate Comparison** w ISE `CAP` MUSI zostać wyłączone: gdy Intune/Jamf NDES/SCEP wystawia certyfikaty maszynom bez zapisywania ich do lokalnego atrybutu `userCertificate` w AD — włączenie Binary Comparison odrzuci 100% logowań!',
        'Warunki wstępne: upewnij się, że węzły ISE PSN ufają całemu łańcuchowi wystawiającego Sub-CA + Root CA (`Administration > System > Certificates > Trusted Certificates` z zaznaczonym `Trust for authentication within ISE`); sprawdź, czy certyfikat systemowy `EAP Authentication` w ISE zawiera EKU `Server Authentication`, pasujący SAN DNS i klucz RSA >= 2048 lub ECDSA P-256/384; skonfiguruj przejrzystą politykę awaryjną OCSP/CRL.',
        'Ograniczenia platformy: TLS 1.3 całkowicie usuwa starszy transport kluczy RSA, SHA-1 oraz szyfry 3DES/RC4 — stare wbudowane skanery kodów kreskowych, drukarki lub terminale Windows 7/CE nie przejdą negocjacji TLS 1.3, jeśli nie zostaną wydzielone do starszego Policy Set zezwalającego na TLS 1.2 (w ISE można jednocześnie włączyć `Allow TLS 1.2` + `Allow TLS 1.3`!). Pełne asymetryczne sesje EAP-TLS zużywają znacznie więcej CPU PSN niż wznowienia biletowe czy MAB.',
        'Ostrzeżenie o ryzyku operacyjnym: włączenie `Allow TLS 1.3` bez przetestowania starych bezprzewodowych skanerów lub starszych suplikantów — jak również aktywacja `Binary Certificate Comparison` dla certyfikatów Intune niezsynchronizowanych z AD — wywołuje natychmiastową ogólnokampusową awarię z odrzuceniami EAP-TLS `12515` / `12520`.',
        'Deterministyczny rollback: utrzymuj `TLS 1.2` włączone obok `TLS 1.3` w `Allowed Protocols` ISE (`EAP-TLS`) podczas etapowego wdrażania TLS 1.3; jeśli konkretna grupa suplikantów zawiedzie na obsłudze szyfrów lub Commitment w TLS 1.3, wyłącz TLS 1.3 w docelowej usłudze `Allowed Protocols` (`no Allow TLS 1.3`) i przeanalizuj kody alertów TLS w `ise-psc.log`.'
      ],
      cliTitles: [
        'Weryfikacja łańcucha OpenSSL, Allowed Protocols i CAP dla EAP-TLS 1.3 w ISE 3.4',
        'Symulowany ślad ISE 3.4 EAP-TLS Live Log oraz uścisku dłoni TLS 1.3 Commitment'
      ],
      expected:
        'Simulated evidence: `openssl x509` potwierdza EKU klienta `1.3.6.1.5.5.7.3.2`, pasujący `SAN DNS/UPN` i OID Microsoft SID `1.3.6.1.4.1.311.25.2`, natomiast ślad ISE Live Log waliduje szyfrowaną wymianę certyfikatów TLS 1.3, komunikat RFC 9190 `Commitment Message`, status OCSP `GOOD` oraz `Access-Accept` z kluczami `MS-MPPE`.',
      comparisonTable: {
        title: 'Porównanie EAP-TLS 1.2 (RFC 5216) vs EAP-TLS 1.3 (RFC 9190) w Cisco ISE 3.4',
        headers: ['Aspekt uścisku dłoni', 'EAP-TLS 1.2 (RFC 5216)', 'EAP-TLS 1.3 (RFC 9190 / ISE 3.4)'],
        rows: [
          ['Prywatność certyfikatu klienta', 'Wysyłany jawnym tekstem w uścisku TLS', 'Szyfrowany po `ServerHello` (tożsamość ukryta w sieci)'],
          ['Wymiana kluczy i szyfry', 'RSA lub ECDHE (wspiera starsze szyfry)', 'Obowiązkowe efemeryczne ECDHE (PFS) + AEAD (`AES-GCM`/`ChaCha20`)'],
          ['Liczba rund i wznawianie', 'Pełny uścisk 2-RTT; Session ID/Ticket', 'Uścisk 1-RTT + Stateless Session Resumption + `Commitment Msg`'],
          ['Zgodność CAP z AD/Intune', 'Identyczne sprawdzenia CAP SAN/CN + OCSP/CRL', 'Identyczne sprawdzenia CAP; wymaga suplikanta obsługującego TLS 1.3']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Laptopy Windows zarządzane przez Intune nie przechodzą EAP-TLS, zgłaszając w ISE Live Logs błąd `12520 Certificate validation failed: Binary comparison mismatch`',
          causes: [
            'W profilu `Certificate Authentication Profile` w ISE zaznaczono `Binary Certificate Comparison`, oczekując obecności bajtów certyfikatu w lokalnym atrybucie AD `userCertificate` — tymczasem Intune SCEP wystawia certyfikaty bez zapisywania ich do AD.'
          ],
          resolution: [
            'Odznacz `Binary Certificate Comparison` w `CAP_CORP_AD` przy korzystaniu z certyfikatów MDM/Intune SCEP (albo wdróż AD CS Intune Certificate Connector bądź wyszukiwanie w AD po SAN + OCSP).'
          ]
        },
        {
          symptom:
            'EAP-TLS kończy się niepowodzeniem natychmiast po `ServerHello` z błędem `12505 Client sent TLS alert: Unknown CA` lub `Bad Certificate`',
          causes: [
            'Stacja końcowa nie posiadała zaufanego certyfikatu wystawiającego Sub-CA lub Root CA dla certyfikatu `EAP Authentication` węzła ISE PSN w swoim magazynie Trusted Root Store.',
            'Lub profil MDM na urządzeniu sprawdzał `Server Name` względem `ise.corp.example`, podczas gdy SAN certyfikatu PSN zawierał wyłącznie `ise-psn1.ise.lab.internal`.'
          ],
          resolution: [
            'Zweryfikuj poleceniem `openssl`, że ISE PSN wysyła kompletny łańcuch pośrednich CA oraz że jego SAN obejmuje każdy FQDN przypięty w profilach MDM suplikantów, a następnie rozprowadź certyfikaty Root/Sub-CA przez GPO/Intune/Jamf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób EAP-TLS 1.3 (RFC 9190) poprawia prywatność urządzeń końcowych w otwartych sieciach Wi-Fi i przewodowych względem EAP-TLS 1.2 (RFC 5216)?',
          a: 'W TLS 1.2 komunikaty `Certificate` serwera i klienta (zawierające nazwy hostów, użytkowników i numery seryjne) przechodzą przez sieć niezaszyfrowane przed aktywacją szyfrowania. W TLS 1.3 (RFC 9190) efemeryczne szyfrowanie ECDHE startuje od razu po `ServerHello`, szyfrując oba certyfikaty i uniemożliwiając pasywnemu podsłuchującemu zbieranie nazw hostów czy UPN.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest cel komunikatu `Commitment Message` z RFC 9190 na końcu uścisku dłoni EAP-TLS 1.3?',
          a: 'W TLS 1.3 klient wysyła zaszyfrowane `Certificate` + `Finished` i na podstawie samego TLS nie wie, czy serwer zaakceptował jego certyfikat przed otrzymaniem niechronionego `EAP-Success` (który mógłby podrobić fałszywy AP lub przełącznik). RFC 9190 nakazuje wysłanie zaszyfrowanego przez serwer pustego rekordu aplikacji `Commitment Message` wewnątrz kanału TLS 1.3 potwierdzającego sukces wzajemnego uwierzytelnienia przed emisją `EAP-Success`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przy wdrażaniu certyfikatów urządzeń Microsoft Intune SCEP dla 802.1X EAP-TLS trzeba zweryfikować ustawienie `Binary Certificate Comparison` w ISE `CAP`?',
          a: 'Binary Certificate Comparison wymusza na ISE odpytanie atrybutu `userCertificate` w Active Directory i bajtowe porównanie z prezentowanym certyfikatem. Intune SCEP dostarcza certyfikaty bezpośrednio do urządzeń bez zapisu w AD, więc włączenie Binary Comparison odrzuca poprawne laptopy z Intune.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego mechanizm `EAP-TLS Session Resumption` jest kluczowy w dużych wdrożeniach kampusowych i Wi-Fi?',
          a: 'Każdy pełny uścisk EAP-TLS wykonuje kosztowne asymetryczne operacje podpisu ECDHE/RSA w wielu rundach EAP. Session Resumption buforuje symetryczny bilet sesji pomiędzy węzłami ISE PSN, dzięki czemu godzinne ponowne uwierzytelnienia i szybki roaming Wi-Fi kończą się w 1–2 rundach przy ułamku obciążenia CPU PSN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja wzajemnego uścisku EAP-TLS 1.3 i mapowania CAP w ISE 3.4',
        objectives: [
          'Zweryfikować rozszerzenia X.509 EKU, SAN i łańcuchy zaufania CA na stacji i w ISE PSN.',
          'Porównać widoczność pakietów TLS 1.2 i TLS 1.3 (RFC 9190) w ISE Live Logs.'
        ],
        steps: [
          'Sprawdź certyfikaty klienta i PSN poleceniem `openssl x509 -text`, potwierdzając EKU `Client Auth` / `Server Auth` oraz zgodne FQDN w SAN.',
          'Włącz `Allow EAP-TLS` z `TLS 1.3` oraz `Session Resumption` w `Allowed Protocols` ISE i przypisz `CAP` mapujący pole `SAN`.',
          'Uwierzytelnij klienta Windows 11/Linux i potwierdź, że ISE Live Logs rejestrują `EAP-TLS`, `TLSv1.3` oraz wyprowadzone klucze `MS-MPPE`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 15. nac-teap-eap-chaining-migration
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-teap-eap-chaining-migration',
    {
      title: 'TEAP (RFC 9930 / RFC 7170) та EAP Chaining: Crypto-Binding TLVs, видалення PAC і міграція з PEAP/EAP-FAST',
      designBrief:
        'Спроєктуйте TEAP (RFC 9930, що замінив історичний RFC 7170) із Machine + User EAP Chaining у Cisco ISE 3.4 — розбираючи тунелі Phase 1/2, Intermediate-Result і Crypto-Binding TLVs, зміни RFC 7170 -> RFC 9930, вплив Credential Guard SSO та особливості версій ПЗ.',
      overview:
        'Класичний однопрохідний `802.1X` автентифікує *або* компʼютер при завантаженні, *або* користувача після входу — утворюючи небезпечну сліпу зону, коли співробітник входить на особистий некерований ноутбук із доменними обліковими даними, АБО зловмисник завантажує викрадений корпоративний ноутбук без валідного входу користувача. **TEAP (Tunnel Extensible Authentication Protocol)** вирішує це в межах одного зовнішнього тунелю TLS, послідовно виконуючи **Inner Method 1 (Machine)** та **Inner Method 2 (User)** (`EAP Chaining`), скріплені криптографічним `Crypto-Binding TLV`. Початково описаний у **RFC 7170** (2014), TEAP був формально замінений у лютому 2026 р. на **RFC 9930** (який **замінює RFC 7170** та **оновлює RFC 9427**) — водночас розгорнуті Cisco ISE 3.4 і Windows 11 наразі дотримуються поведінки `RFC 7170` + `RFC 9427` TLS 1.3 до виходу оновлень вендорів.',
      keyConcepts: [
        {
          term: 'Зовнішній тунель TLS Phase 1 та послідовні TLV Phase 2',
          detail:
            'TEAP Phase 1 встановлює зашифрований тунель TLS 1.2/1.3 (із перевіркою X.509 сертифіката сервера — без ризиків анонімного Diffie-Hellman PAC з EAP-FAST!). Усередині Phase 2 TEAP виконує кілька послідовних внутрішніх обмінів EAP (`EAP-Payload TLV`) для Machine та User, розділених `Intermediate-Result TLV` і завершених `Result TLV`.'
        },
        {
          term: '`RFC 9930` (лютий 2026) проти історичного `RFC 7170` та застереження щодо версій ПЗ',
          detail:
            '**RFC 9930** замінює RFC 7170 і оновлює RFC 9427: (1) усуває неоднозначності деривації `IMSK`/`S-IMCK`/`Crypto-Binding` із розд. 5 і 6.2.5 та оновлює діаграми Appendix C, (2) узгоджує `EAP-MSCHAPv2` з EAP-FAST, (3) **повністю прибирає PAC-провіженінг** (не реалізовувався), (4) посилює рекомендації приватності ідентичності та (5) оголошує TLS 1.0/1.1 застарілими (`RFC 8996`). Не припускайте автоматичної підтримки всіх змін RFC 9930 у чинних релізах ISE чи Windows — перевіряйте Release Notes.'
        },
        {
          term: '`Crypto-Binding TLV` (захист від атак зрощування тунелів / MITM)',
          detail:
            'Запобігає ситуації, коли зловмисник змушує легітимний пристрій завершити внутрішній обмін EAP усередині контрольованого нападником зовнішнього тунелю (атака зрощування тунелів `Asokan`). І ISE, і суплікант обчислюють `Compound MAC`, поєднуючи ключовий матеріал зовнішнього TLS (`EMS`/`MSK`) із кожним внутрішнім EAP `MSK`/`EMSK` усередині `Crypto-Binding TLV` — будь-яка невідповідність миттєво перериває сесію.'
        },
        {
          term: 'Результати EAP Chaining у політиках авторизації ISE 3.4',
          detail:
            'ISE надає точні умови `Session:EapChainingResult`: `User and Machine both succeeded` (повний корпоративний VLAN + SGT), `Machine succeeded and User failed` (до входу в ОС / обмежений доступ до AD GPO/SCCM), `User succeeded and Machine failed` (некерований особистий пристрій -> карантинний/BYOD SGT) і `Both failed`.'
        },
        {
          term: 'Нативний суплікант TEAP у Windows 11 і нюанс Windows Credential Guard SSO',
          detail:
            'Windows 10 (2004+) і Windows 11 містять вбудований суплікант Microsoft TEAP із підтримкою ланцюжка `EAP-TLS` + `EAP-TLS` або `EAP-MSCHAPv2`. Важливо: **Windows Credential Guard блокує кешовані/SSO облікові дані NTLMv1 і MSCHAPv2** (змушуючи вводити пароль інтерактивно або зриваючи автоматичні SSO/машинні профілі) — тому **TEAP + подвійні сертифікати Machine/User `EAP-TLS`** є обовʼязковими в корпоративних парках.'
        },
        {
          term: 'Безперервна стратегія міграції (`PEAP/EAP-FAST -> TEAP`)',
          detail:
            'Ніколи не перемикайте всі профілі GPO/Intune у кампусі за одну ніч: спершу увімкніть `Allow TEAP` поруч із `PEAP`/`EAP-TLS` в ISE `Allowed Protocols`, розгорніть сертифікати пристроїв і користувачів через AD CS/Intune, проведіть пілот TEAP chaining в IT/Canary OU із правилами політик `Both Succeeded` проти `Machine Only`, і лише потім вимикайте `PEAP-MSCHAPv2`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть і еволюцію стандарту (`RFC 7170` -> `RFC 9930` лютий 2026, що оновлює `RFC 9427`), І чому TEAP — не просто «PEAP під новою назвою»: (1) TEAP стандартизує **Compound Authentication (`EAP Chaining`)**, щоб ISE оцінював Machine + User в єдиному рішенні, (2) TEAP вимагає `Crypto-Binding TLVs` (`IMSK`/`S-IMCK` уточнено в `RFC 9930`), і (3) TEAP із внутрішніми сертифікатами `EAP-TLS` усуває збої SSO під Windows Credential Guard без ослаблення `LsaCfgFlags`. Враховуйте затримку випусків ПЗ: ISE 3.4 і Windows 11 побудовані на `RFC 7170` + `RFC 9427`.',
        'Передумови: розгорніть **обидва** типи сертифікатів — Machine (`host/fqdn`) та User (`UPN`) — через AD CS або Intune SCEP/PKCS; перевірте збірки Windows 11 (`22H2+`) і патчі Cisco ISE (`3.2+` / `3.4` для TLS 1.3 за RFC 9427); налаштуйте ISE `Allowed Protocols` із `Allow TEAP` + внутрішнім `Allow EAP-TLS` (ніколи не вимикайте Credential Guard як обхідний шлях).',
        'Обмеження платформи: старіші нативні супліканти macOS/iOS історично не мали повної паритетності Machine+User EAP Chaining порівняно з Windows 11 / Cisco Secure Client NAM; виконання двох обмінів `EAP-TLS` в одному тунелі TLS збільшує навантаження сертифікатів — налаштовуйте `Framed-MTU` (`1300B`) та перевіряйте примітки до релізу щодо `RFC 9930`.',
        'Попередження про операційний ризик: конфігурація TEAP із внутрішнім `EAP-MSCHAPv2` під Windows Credential Guard (що блокує кешовані/SSO хеші MSCHAPv2) — чи відсутність правила авторизації для `Machine succeeded and User failed` під час pre-logon GPO — блокує сценарії входу в домен і вхід користувача після перезавантаження!',
        'Детермінований відкат: тримайте `PEAP` / `EAP-TLS` увімкненими в ISE `Allowed Protocols` і збережіть наявні правила авторизації `Non-TEAP` нижче правил TEAP під час розгортання; якщо оновлення Windows чи баг драйвера порушить роботу TEAP у пілотному OU, поверніть XML-профіль `802.1X` у GPO/Intune на `EAP-TLS` (лише машина), паралельно аналізуючи дампи TEAP TLV у `ise-psc.log`.'
      ],
      cliTitles: [
        'Модель Allowed Protocols та набору політик EAP Chaining для TEAP в ISE 3.4',
        'Змодельоване трасування TEAP Chaining у Live Log та перевірка нативного профілю Windows'
      ],
      expected:
        'Simulated evidence: ISE Live Log завершує зовнішній тунель TEAP Phase 1 TLS 1.3, послідовно перевіряє Inner Method 1 (`host/LT-0482.corp.example`) та Inner Method 2 (`alice.kowalski@corp.example`), звіряє Compound MAC у `Crypto-Binding TLV` і спрацьовує на `TEAP_Corp_Machine_AND_User` (`SGT=10`).',
      comparisonTable: {
        title: 'Еволюція стандарту TEAP (`RFC 7170` проти `RFC 9930` [лютий 2026]) та порівняння протоколів',
        headers: ['Специфікація / Властивість', 'RFC 7170 (Історичний 2014)', 'RFC 9930 (Чинний лютий 2026, оновлює RFC 9427)', 'Практика ISE 3.4 / Windows 11'],
        rows: [
          ['Статус і версії TLS', 'Початковий TEAPv1; TLS 1.2 (далі TLS 1.3 за RFC 9427)', 'Замінює RFC 7170; забороняє TLS 1.0/1.1 (`RFC 8996`); інтегрує TLS 1.3 (`RFC 9427`)', 'ISE 3.4 підтримує TLS 1.2/1.3 за RFC 9427; підтримка змін RFC 9930 залежить від патчів'],
          ['`IMSK`/`S-IMCK` і Crypto-Binding', 'Неоднозначності розд. 5 / 6.2.5 спричиняли збої сумісності', 'Уточнює математику `IMSK`/`S-IMCK`/`Compound MAC` та оновлює схеми Appendix C', 'Обовʼязково тестуйте конкретну пару збірок ISE + Windows/NAM перед запуском'],
          ['Внутрішній `EAP-MSCHAPv2` та CredGuard', 'Деривація ключів розходилася з EAP-FAST у окремих стеках', 'Узгоджує деривацію з EAP-FAST; Credential Guard усе одно блокує SSO-хеші', 'Використовуйте внутрішній `EAP-TLS` (Machine + User); CredGuard блокує кешований SSO MSCHAPv2'],
          ['PAC-провіженінг і приватність', 'Містив PAC TLV у стилі EAP-FAST', '**Видаляє всі механізми PAC** і додає вимоги приватності ідентичності', 'У корпоративному ISE 3.4 працюють X.509 сертифікати (`EAP-TLS` inner) без PAC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Ноутбуки Windows 11 чисто проходять автентифікацію на екрані входу (`Machine Only`), але зривають автоматичний SSO або видають неочікуваний запит пароля (`User failed`) одразу після входу користувача',
          causes: [
            'Windows Credential Guard заблокував кешовані/SSO облікові дані NTLMv1 або `EAP-MSCHAPv2` у профілі TEAP замість внутрішніх сертифікатів користувача `EAP-TLS`.',
            'Або сертифікат користувача не містив `UPN` у `SAN` чи не встиг автозареєструватися до першого кешованого входу в домен.'
          ],
          resolution: [
            'Перемкніть TEAP Inner Method 2 з `EAP-MSCHAPv2` на `EAP-TLS` (User Certificate) у профілі Windows XML/Intune (не вимикайте Credential Guard), перевірте збіг `SAN UPN` сертифіката користувача з `userPrincipalName` в AD і переконайтеся, що `Rule 2 (PreLogon)` надає доступ до AD DC.'
          ]
        },
        {
          symptom:
            'TEAP зазнає збою посеред Phase 2 з помилкою ISE `12834 Crypto-Binding TLV mismatch` або `TEAP tunnel negotiation failed`',
          causes: [
            'Невідповідність деривації `IMSK`/`S-IMCK` Compound MAC між суплікантом та ISE (неоднозначності `RFC 7170` розд. 5/6.2.5, усунуті в `RFC 9930`).',
            'Або проміжний TLS-проксі/інспекція чи втрата фрагментів MTU пошкодили пакети Phase 2 TLV.'
          ],
          resolution: [
            'Підтвердьте версію ОС (`Windows 11 22H2+` / пропатчений Cisco Secure Client NAM), перевірте `Framed-MTU` (`<= 1300B`) при проходженні через WAN/IPsec і перегляньте `prrt-JNI.log` для точного кроку збою TLV.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як `Crypto-Binding TLV` у TEAP математично зупиняє атаку зрощування тунелів Asokan MITM?',
          a: 'Навіть якщо нападник перенаправляє внутрішній обмін EAP-TLS пристрою крізь підроблений зовнішній тунель, у нападника немає ОБОХ ключів — легітимного зовнішнього TLS Master Secret та внутрішнього EAP `MSK`/`EMSK`. `Crypto-Binding TLV` обчислює Compound MAC на основі зовнішніх і внутрішніх секретів, тож будь-який зрощений тунель не проходить перевірку й миттєво розривається.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому підприємства, які впроваджують Windows 11 із Credential Guard, повинні налаштовувати TEAP із внутрішнім `EAP-TLS`, а не внутрішнім `EAP-MSCHAPv2`?',
          a: 'Windows Credential Guard ізолює секрети паролів NTLM/NT у VBS і блокує надсилання кешованих/SSO облікових даних NTLMv1 і MSCHAPv2 — зриваючи безшовний вхід SSO або змушуючи щоразу вводити пароль вручну, причому вимкнення Credential Guard небезпечне. Використання сертифікатів `EAP-TLS` для ОБОХ внутрішніх методів Machine та User у TEAP усуває збої MSCHAPv2 SSO.',
          difficulty: 'Senior'
        },
        {
          q: 'Що змінилося між історичним RFC 7170 (2014) та RFC 9930 (лютий 2026) для TEAP і чому перевірка патчів ПЗ усе ще обовʼязкова?',
          a: 'RFC 9930 замінює RFC 7170 та оновлює RFC 9427: уточнює деривації `IMSK`/`S-IMCK`/`Crypto-Binding`, що спричиняли помилки сумісності, узгоджує `EAP-MSCHAPv2` з EAP-FAST, прибирає весь невикористовуваний PAC-провіженінг, оновлює схеми Appendix C та виводить TLS 1.0/1.1 (`RFC 8996`). Проте чинні випуски ISE 3.4 і Windows 11 орієнтовані на RFC 7170 + RFC 9427, тому необхідно перевіряти релізи вендора.',
          difficulty: 'Principal'
        },
        {
          q: 'Що відбувається зі щойно завантаженим корпоративним ноутбуком на екрані входу Windows Ctrl+Alt+Del, якщо інженер забув створити правило політики авторизації ISE для `Machine succeeded and User failed`?',
          a: 'До входу користувача TEAP проходить лише автентифікацію машини (`Machine succeeded and User failed`). Без спеціального pre-logon правила, яке надає мінімальний доступ до AD/DNS/Kerberos/GPO (`VLAN/dACL`), порт потрапляє під стандартний Deny — блокуючи доменний вхід і повністю відрізаючи користувача.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому підприємству при міграції з `EAP-FAST` на `TEAP` варто відмовитися від видачі PAC через `Anonymous Diffie-Hellman`?',
          a: 'Застарілий `EAP-FAST Phase 0` автоматично видавав PAC-файли за допомогою неавтентифікованого анонімного Diffie-Hellman (`ADH`), дозволяючи активному MITM-атакуючому видавати себе за ISE та перехоплювати облікові дані. TEAP перевіряє ISE PSN за повноцінним сертифікатом сервера X.509 у Phase 1 ще до передачі будь-яких внутрішніх облікових даних чи токенів ланцюжка.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розгортання TEAP (RFC 9930 / RFC 7170) Machine+User EAP Chaining та Pre-Logon політики',
        objectives: [
          'Налаштувати TEAP із внутрішнім `EAP-TLS` (Machine + User) в ISE 3.4.',
          'Перевірити перехід CoA від pre-logon `Machine Only` до post-logon `Both Succeeded`.'
        ],
        steps: [
          'Увімкніть `Allow TEAP` із внутрішнім методом `EAP-TLS` та `Require Cryptobinding` в ISE `Allowed Protocols`.',
          'Створіть правила авторизації для `EapChainingResult = Machine succeeded and User failed` (dACL для AD/DNS) вище правила `User and Machine both succeeded` (повний SGT 10).',
          'Завантажте тестову ВМ Windows 11, спостерігайте авторизацію `Machine Only` на екрані входу, увійдіть доменним користувачем із сертифікатом UPN і підтвердіть підвищення прав в ISE до `Full SGT 10`.'
        ]
      }
    },
    {
      title: 'TEAP (RFC 9930 / RFC 7170) i EAP Chaining: Crypto-Binding TLV, usunięcie PAC oraz migracja z PEAP/EAP-FAST',
      designBrief:
        'Zaprojektuj TEAP (RFC 9930, który zastąpił historyczny RFC 7170) z mechanizmem Machine + User EAP Chaining w Cisco ISE 3.4 — zgłębiając tunele Phase 1/2, struktury Intermediate-Result oraz Crypto-Binding TLV, zmiany RFC 7170 -> RFC 9930, wpływ Credential Guard SSO i zachowanie wersji oprogramowania.',
      overview:
        'Klasyczny jednoprzebiegowy `802.1X` uwierzytelnia *albo* komputer przy starcie, *albo* zalogowanego użytkownika — tworząc groźną lukę, gdy pracownik loguje się na prywatnym niezarządzanym laptopie poświadczeniami domenowymi LUB atakujący uruchamia skradziony laptop firmowy bez ważnej sesji użytkownika. **TEAP (Tunnel Extensible Authentication Protocol)** rozwiązuje ten problem w jednym zewnętrznym tunelu TLS przez sekwencyjne wykonanie **Inner Method 1 (Machine)** i **Inner Method 2 (User)** (`EAP Chaining`), spiętych kryptograficznie przez `Crypto-Binding TLV`. Pierwotnie zdefiniowany w **RFC 7170** (2014), TEAP został w lutym 2026 zastąpiony przez **RFC 9930** (który **zastępuje RFC 7170** i **aktualizuje RFC 9427**) — przy czym obecne wydania Cisco ISE 3.4 i Windows 11 realizują zachowanie `RFC 7170` + `RFC 9427` TLS 1.3 do czasu wdrożenia aktualizacji producentów.',
      keyConcepts: [
        {
          term: 'Zewnętrzny tunel TLS Phase 1 oraz sekwencyjne struktury TLV Phase 2',
          detail:
            'TEAP Phase 1 zestawia szyfrowany tunel TLS 1.2/1.3 (uwierzytelnienie certyfikatem X.509 serwera — eliminujące ryzyko anonimowego Diffie-Hellman PAC w EAP-FAST!). Wewnątrz Phase 2 TEAP wykonuje wiele sekwencyjnych wewnętrznych wymian EAP (`EAP-Payload TLV`) dla Machine i User, rozdzielonych przez `Intermediate-Result TLV` oraz sfinalizowanych przez `Result TLV`.'
        },
        {
          term: '`RFC 9930` (luty 2026) vs historyczny `RFC 7170` oraz zastrzeżenia wersji oprogramowania',
          detail:
            '**RFC 9930** zastępuje RFC 7170 i aktualizuje RFC 9427: (1) wyjaśnia dwuznaczności wyprowadzania `IMSK`/`S-IMCK`/`Crypto-Binding` z sek. 5 i 6.2.5 oraz uaktualnia diagramy Appendix C, (2) ujednolica `EAP-MSCHAPv2` z EAP-FAST, (3) **usuwa całkowicie mechanizmy PAC** (nigdy niewdrożone), (4) dodaje wytyczne prywatności tożsamości i (5) wycofuje TLS 1.0/1.1 (`RFC 8996`). Nie zakładaj automatycznej adopcji wszystkich poprawek RFC 9930 w istniejącym ISE czy Windows — zweryfikuj dokumentację wydania.'
        },
        {
          term: '`Crypto-Binding TLV` (ochrona przed atakiem splatania tuneli / MITM)',
          detail:
            'Zapobiega sytuacji, w której atakujący oszukuje uprawnioną stację, by zakończyła wewnętrzną wymianę EAP w kontrolowanym przez niego tunelu zewnętrznym (atak splatania tuneli `Asokan`). Zarówno ISE, jak i suplikant wyliczają `Compound MAC`, łącząc materiał kluczowy zewnętrznego TLS (`EMS`/`MSK`) z każdym wewnętrznym EAP `MSK`/`EMSK` w `Crypto-Binding TLV` — niezgodność natychmiast przerywa sesję.'
        },
        {
          term: 'Wyniki EAP Chaining w politykach autoryzacji ISE 3.4',
          detail:
            'ISE udostępnia precyzyjne warunki `Session:EapChainingResult`: `User and Machine both succeeded` (pełny korporacyjny VLAN + SGT), `Machine succeeded and User failed` (przed logowaniem / ograniczony dostęp do AD GPO/SCCM), `User succeeded and Machine failed` (niezarządzane urządzenie prywatne -> kwarantanna/BYOD SGT) oraz `Both failed`.'
        },
        {
          term: 'Natywny suplikant TEAP w Windows 11 i niuans Windows Credential Guard SSO',
          detail:
            'Windows 10 (2004+) i Windows 11 zawierają wbudowanego suplikanta Microsoft TEAP wspierającego łączenie `EAP-TLS` + `EAP-TLS` lub `EAP-MSCHAPv2`. Uwaga: **Windows Credential Guard blokuje buforowane/SSO poświadczenia NTLMv1 i MSCHAPv2** (wymuszając ręczne logowanie lub zrywając bezobsługowe profile SSO/maszyny) — dlatego **TEAP + podwójne certyfikaty Machine/User `EAP-TLS`** są standardem w przedsiębiorstwach.'
        },
        {
          term: 'Bezprzerwowa strategia migracji (`PEAP/EAP-FAST -> TEAP`)',
          detail:
            'Nigdy nie przełączaj profili GPO/Intune całego kampusu jednej nocy: najpierw włącz `Allow TEAP` obok `PEAP`/`EAP-TLS` w `Allowed Protocols` ISE, rozprowadź certyfikaty maszyn i użytkowników przez AD CS/Intune, przeprowadź pilotaż TEAP chaining w OU IT/Canary z regułami `Both Succeeded` vs `Machine Only`, a dopiero potem wycofaj `PEAP-MSCHAPv2`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: przedstaw zarówno ewolucję standardu (`RFC 7170` -> `RFC 9930` luty 2026 aktualizujący `RFC 9427`), jak i powód, dla którego TEAP NIE jest „PEAP pod nową nazwą”: (1) TEAP standaryzuje **Compound Authentication (`EAP Chaining`)**, dzięki czemu ISE ocenia maszynową i użytkową tożsamość w jednej decyzji, (2) TEAP wymusza `Crypto-Binding TLVs` (`IMSK`/`S-IMCK` doprecyzowane w `RFC 9930`), oraz (3) TEAP z dwoma wewnętrznymi certyfikatami `EAP-TLS` usuwa awarie SSO pod Windows Credential Guard bez osłabiania `LsaCfgFlags`. Pamiętaj o poślizgu wdrożeń: ISE 3.4 i Windows 11 bazują na `RFC 7170` + `RFC 9427`.',
        'Warunki wstępne: wdróż **zarówno** certyfikaty Machine (`host/fqdn`), jak i User (`UPN`) na stacjach korporacyjnych przez AD CS lub Intune SCEP/PKCS; zweryfikuj kompilacje Windows 11 (`22H2+`) oraz łatki Cisco ISE (`3.2+` / `3.4` dla TLS 1.3 wg RFC 9427); skonfiguruj `Allowed Protocols` ISE z `Allow TEAP` + wewnętrzną metodą `Allow EAP-TLS` (nigdy nie wyłączaj Credential Guard jako obejścia).',
        'Ograniczenia platformy: starsze natywne suplikanty macOS/iOS historycznie nie zapewniały pełnej zgodności Machine+User EAP Chaining obecnej w Windows 11 / Cisco Secure Client NAM; dwie kolejne wymiany `EAP-TLS` w jednym tunelu TLS zwiększają rozmiar łańcucha certyfikatów — wymagając strojenia `Framed-MTU` (`1300B`) oraz weryfikacji notatek wydania pod kątem `RFC 9930`.',
        'Ostrzeżenie o ryzyku operacyjnym: konfiguracja TEAP z wewnętrznym `EAP-MSCHAPv2` pod Windows Credential Guard (który blokuje buforowane/SSO skróty MSCHAPv2) — bądź pominięcie reguły autoryzacji dla `Machine succeeded and User failed` przed logowaniem Windows — blokuje skrypty logowania domenowego i logowanie użytkownika po restarcie!',
        'Deterministyczny rollback: pozostaw `PEAP` / `EAP-TLS` włączone w `Allowed Protocols` ISE i zachowaj istniejące reguły autoryzacji `Non-TEAP` poniżej reguł TEAP w trakcie wdrażania; jeśli aktualizacja Windows lub błąd sterownika zepsuje TEAP w pilotażowym OU, przywróć profil XML `802.1X` w GPO/Intune z powrotem na `EAP-TLS` (tylko maszyna), analizując zrzuty TEAP TLV w `ise-psc.log`.'
      ],
      cliTitles: [
        'Model zestawu reguł EAP Chaining oraz Allowed Protocols dla TEAP w ISE 3.4',
        'Symulowany ślad TEAP Chaining w Live Log i weryfikacja natywnego profilu Windows'
      ],
      expected:
        'Simulated evidence: ISE Live Log zestawia zewnętrzny tunel TLS 1.3 TEAP Phase 1, sekwencyjnie waliduje Inner Method 1 (`host/LT-0482.corp.example`) oraz Inner Method 2 (`alice.kowalski@corp.example`), weryfikuje sumy Compound MAC w `Crypto-Binding TLV` i dopasowuje `TEAP_Corp_Machine_AND_User` (`SGT=10`).',
      comparisonTable: {
        title: 'Ewolucja standardu TEAP (`RFC 7170` vs `RFC 9930` [luty 2026]) i porównanie protokołów',
        headers: ['Specyfikacja / Cecha', 'RFC 7170 (Historyczny 2014)', 'RFC 9930 (Obecny luty 2026, aktualizuje RFC 9427)', 'Praktyka ISE 3.4 / Windows 11'],
        rows: [
          ['Status i wersje TLS', 'Początkowy TEAPv1; TLS 1.2 (później TLS 1.3 z RFC 9427)', 'Zastępuje RFC 7170; wycofuje TLS 1.0/1.1 (`RFC 8996`); integruje TLS 1.3 (`RFC 9427`)', 'ISE 3.4 wspiera TLS 1.2/1.3 wg RFC 9427; wdrożenie zmian RFC 9930 zależy od łatek'],
          ['`IMSK`/`S-IMCK` i Crypto-Binding', 'Niejednoznaczności sek. 5 / 6.2.5 powodowały błędy zgodności', 'Prezycuje matematykę `IMSK`/`S-IMCK`/`Compound MAC` i aktualizuje diagramy Appendix C', 'Zawsze testuj docelową parę wydań ISE + Windows/NAM przed masowym wdrożeniem'],
          ['Wewnętrzny `EAP-MSCHAPv2` i CredGuard', 'Wyprowadzanie kluczy różniło się od EAP-FAST w części stosów', 'Wyrównuje wyprowadzanie z EAP-FAST; Credential Guard nadal blokuje SSO NTLM', 'Stosuj wewnętrzny `EAP-TLS` (Machine + User); CredGuard blokuje buforowany SSO MSCHAPv2'],
          ['Mechanizm PAC i prywatność', 'Definiował PAC TLV w stylu EAP-FAST', '**Usuwa wszystkie mechanizmy PAC** i dodaje wytyczne prywatności tożsamości', 'Korporacyjny ISE 3.4 używa certyfikatów X.509 (`EAP-TLS` inner) bez PAC']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Laptopy Windows 11 uwierzytelniają się poprawnie na ekranie logowania (`Machine Only`), lecz zrywają automatyczne SSO lub wymuszają ponowne wpisanie hasła (`User failed`) zaraz po zalogowaniu',
          causes: [
            'Windows Credential Guard zablokował buforowane/SSO poświadczenia NTLMv1 lub `EAP-MSCHAPv2` w profilu TEAP zamiast wewnętrznych certyfikatów użytkownika `EAP-TLS`.',
            'Lub certyfikat użytkownika nie posiadał `UPN` w `SAN` albo nie zdążył przejść autorejestracji przed pierwszym buforowanym logowaniem domenowym.'
          ],
          resolution: [
            'Przełącz TEAP Inner Method 2 z `EAP-MSCHAPv2` na `EAP-TLS` (User Certificate) w profilu Windows XML/Intune (nigdy nie wyłączaj Credential Guard), potwierdź zgodność `SAN UPN` certyfikatu użytkownika z `userPrincipalName` w AD i upewnij się, że `Rule 2 (PreLogon)` zezwala na ruch do kontrolera AD DC.'
          ]
        },
        {
          symptom:
            'TEAP przerywa w połowie Phase 2 z błędem ISE `12834 Crypto-Binding TLV mismatch` lub `TEAP tunnel negotiation failed`',
          causes: [
            'Niezgodne wyliczanie `IMSK`/`S-IMCK` Compound MAC między suplikantem a ISE (dwuznaczności `RFC 7170` sek. 5/6.2.5 rozwiązane w `RFC 9930`).',
            'Lub pośredniczące urządzenie proxy/inspekcji TLS albo utrata pofragmentowanego pakietu MTU uszkodziła pakiety TLV Phase 2.'
          ],
          resolution: [
            'Zweryfikuj kompilację OS (`Windows 11 22H2+` / załatany Cisco Secure Client NAM), sprawdź `Framed-MTU` (`<= 1300B`) przy przejściu przez WAN/IPsec oraz przeanalizuj `prrt-JNI.log` pod kątem konkretnego kroku błędu TLV.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `Crypto-Binding TLV` w TEAP matematycznie powstrzymuje atak splatania tuneli Asokan MITM?',
          a: 'Nawet jeśli atakujący przekieruje wewnętrzną wymianę EAP-TLS stacji przez własny fałszywy tunel zewnętrzny, nie posiada JEDNOCZEŚNIE poprawnego zewnętrznego TLS Master Secret i wewnętrznych sekretów EAP `MSK`/`EMSK`. `Crypto-Binding TLV` wylicza Compound MAC z obu źródeł — więc każdy spleciony tunel oblewa weryfikację i natychmiast zrywa połączenie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przedsiębiorstwa wdrażające Windows 11 z Credential Guard muszą konfigurować TEAP z wewnętrznym `EAP-TLS` zamiast `EAP-MSCHAPv2`?',
          a: 'Windows Credential Guard izoluje sekrety haseł NTLM/NT w VBS i blokuje przekazywanie buforowanych/SSO poświadczeń NTLMv1 i MSCHAPv2 — zrywając bezobsługowe logowanie SSO lub wymuszając ręczne monity o hasło, podczas gdy wyłączenie Credential Guard osłabia ochronę. Certyfikaty `EAP-TLS` dla OBU metod wewnętrznych Machine i User w TEAP usuwają błędy SSO MSCHAPv2.',
          difficulty: 'Senior'
        },
        {
          q: 'Co zmieniło się między historycznym RFC 7170 (2014) a RFC 9930 (luty 2026) w TEAP i dlaczego nadal trzeba sprawdzać wersje wydań?',
          a: 'RFC 9930 zastępuje RFC 7170 i aktualizuje RFC 9427, precyzując wyprowadzanie `IMSK`/`S-IMCK`/`Crypto-Binding` (które powodowało błędy zgodności między dostawcami), wyrównując `EAP-MSCHAPv2` z EAP-FAST, usuwając nieużywany PAC-provisioning, poprawiając diagramy Appendix C i wycofując TLS 1.0/1.1 (`RFC 8996`). Jednak istniejące wydania ISE 3.4 i Windows 11 bazują na RFC 7170 + RFC 9427, więc należy weryfikować notatki wydania.',
          difficulty: 'Principal'
        },
        {
          q: 'Co dzieje się ze świeżo uruchomionym laptopem korporacyjnym na ekranie logowania Windows Ctrl+Alt+Del, jeśli inżynier zapomni reguły polityki autoryzacji ISE dla `Machine succeeded and User failed`?',
          a: 'Przed zalogowaniem użytkownika TEAP zalicza wyłącznie uwierzytelnienie maszyny (`Machine succeeded and User failed`). Bez dedykowanej reguły pre-logon przyznającej minimalny dostęp do AD/DNS/Kerberos/GPO (`VLAN/dACL`) port wpada w domyślny Deny — blokując logowanie do domeny i całkowicie odcinając użytkownika.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego organizacja migrująca z `EAP-FAST` na `TEAP` powinna całkowicie wyeliminować dostarczanie PAC oparte na `Anonymous Diffie-Hellman`?',
          a: 'Starszy `EAP-FAST Phase 0` automatycznie wydawał pliki PAC z użyciem nieuwierzytelnionego anonimowego Diffie-Hellman (`ADH`), pozwalając aktywnemu atakującemu MITM podszyć się pod ISE i przejąć poświadczenia. TEAP weryfikuje ISE PSN pełnym certyfikatem serwera X.509 w Phase 1 zanim jakiekolwiek wewnętrzne dane lub tokeny łańcuchowania zostaną wysłane.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wdrożenie TEAP (RFC 9930 / RFC 7170) Machine+User EAP Chaining i polityki Pre-Logon',
        objectives: [
          'Skonfigurować TEAP z wewnętrznym `EAP-TLS` (Machine + User) w ISE 3.4.',
          'Zweryfikować przejścia CoA z trybu pre-logon `Machine Only` do post-logon `Both Succeeded`.'
        ],
        steps: [
          'Włącz `Allow TEAP` z metodą wewnętrzną `EAP-TLS` i opcją `Require Cryptobinding` w `Allowed Protocols` ISE.',
          'Utwórz reguły autoryzacji dopasowujące `EapChainingResult = Machine succeeded and User failed` (dACL dla AD/DNS) ponad regułą `User and Machine both succeeded` (pełne SGT 10).',
          'Uruchom testową VM Windows 11, zaobserwuj autoryzację `Machine Only` na ekranie logowania, zaloguj się użytkownikiem domenowym z certyfikatem UPN i potwierdź podniesienie uprawnień w ISE do `Full SGT 10`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 16. nac-eap-fast-peap-tls-legacy-iot
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-eap-fast-peap-tls-legacy-iot',
    {
      title: 'Ізоляція застарілих EAP та Headless IoT: PEAP-MSCHAPv2, EAP-FAST, EAP-MD5 і захищений MAB',
      designBrief:
        'Проводьте аудит і безпечно виводьте з експлуатації вразливі методи EAP (EAP-MD5, PEAP-MSCHAPv2, EAP-FAST), проєктуючи багатошарове стримування для headless IoT/OT-пристроїв на базі MAB.',
      overview:
        'Нові проєкти Zero Trust передбачають, що кожен пристрій володіє `EAP-TLS` або `TEAP`, проте існуючі корпоративні мережі регулярно успадковують `PEAPv0/EAP-MSCHAPv2`, `EAP-FAST`, старі комутатори/IP-телефони з `EAP-MD5` та тисячі headless-принтерів, зчитувачів перепусток, контролерів HVAC і медичних насосів без будь-якого супліканта 802.1X. Провідні інженери повинні знати точні криптографічні вади, що вимагають вимкнення старих методів EAP, і водночас будувати компенсаційні контури `MAB + Profiling + IP/MAC/Switchport Containment`, які зупиняють підміну MAC-адрес.',
      keyConcepts: [
        {
          term: '`EAP-MD5` — нульове шифрування, офлайн-підбір за словником та відсутність ключів MSK',
          detail:
            'Застарілий обмін виклик-відповідь (`RFC 3748`) із MD5 поверх відкритих викликів БЕЗ зовнішнього тунелю TLS. Елементарно вразливий до офлайн-атак за словником чи brute-force і нездатний формувати бездротові ключі `PMK`/`MSK` або `CAK` для MACsec (повністю заборонений на Wi-Fi!). Вимикайте глобально в промислових `Allowed Protocols` ISE.'
        },
        {
          term: '`PEAPv0 / EAP-MSCHAPv2`, перехоплення Evil-Twin та збої Credential Guard',
          detail:
            'Загортає внутрішній `MSCHAPv2` у TLS, однак MSCHAPv2 покладається на одинарний DES і несолені хеші MD4 NT — якщо клієнт пропускає перевірку сертифіката RADIUS-сервера (`Do not verify server identity`), підроблена точка доступу чи комутатор перехоплює виклик-відповідь MSCHAPv2 та розшифровує пароль AD офлайн (`hashcat`). Кешовані SSO/машинні обміни NTLM також блокуються Windows Credential Guard.'
        },
        {
          term: '`PEAP-GTC` (Generic Token Card) та `EAP-FAST` (RFC 4851)',
          detail:
            '`PEAP-GTC` замінює MSCHAPv2 на відкриті/OTP-запити токенів усередині TLS (використовується для застарілих входів RSA SecurID або паролів LDAP без NT-хешів). `EAP-FAST` використовував файли `PAC` для швидкості, проте його Phase 0 анонімного Diffie-Hellman не перевіряє ідентичність сервера і замінюється стандартом `TEAP`.'
        },
        {
          term: 'Чому headless IoT/OT-пристрої переходять до `MAB` (MAC Auth Bypass)',
          detail:
            'Коли кінцевий пристрій не відповідає на `EAP-Request/Identity`, комутатор Catalyst витягує його вихідну MAC-адресу та надсилає RADIUS `Access-Request` (`User-Name` і `User-Password` = MAC-адреса, `Service-Type = Call-Check`). Памʼятайте: MAB доводить **ЛИШЕ видимість MAC-адреси**, а не криптографічну ідентичність пристрою!'
        },
        {
          term: 'Компенсаційні контролі захищеного MAB (`Profiling + dACL + Sticky Port`)',
          detail:
            'Ніколи не допускайте `MAB` у загальні корпоративні підмережі! Ізолюйте IoT на MAB у виділені VLAN/SGT (`IoT_Cameras`, `Printers`), обмежуйте трафік жорсткими `dACL` до конкретних портів і серверів призначення (лише IP NVR/Print Server), привʼязуйте `Profiling` (`OUI` + `DHCP` + `CDP`/`LLDP`) і доповнюйте `switchport port-security` (`DAI` + `IPSG`) або скиданням сесії `link-down` в `IBNS 2.0`.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: зіставте криптографічну автентичність (`EAP-TLS` / `TEAP`) із захистом лише транспортного рівня (`PEAP-MSCHAPv2` / `PEAP-GTC`) та некриптографічним `MAB`. На співбесіді часто перевіряють, як саме зламується `PEAP-MSCHAPv2` при вимкненій валідації сертифіката сервера (перехоплення Evil-Twin MSCHAPv2), чому `EAP-MD5` не може працювати на Wi-Fi (відсутня генерація `MSK`) і чому `MAB` ЗАВЖДИ потребує багатофакторного поведінкового та L2/L3 стримування.',
        'Передумови: спершу проведіть аудит MnT `Authentication Summary` за `EAP Protocol` (`PEAP`, `EAP-FAST`, `EAP-MD5`, `MAB`), щоб інвентаризувати кожного старого клієнта ПЕРЕД вимкненням слабких протоколів у `Allowed Protocols`; створюйте окремі ізольовані набори `Allowed Protocols` для кожного Policy Set (`Legacy_MAB_Only` проти `Corp_Dot1X_Strict`), замість того щоб дозволяти `EAP-MD5` у корпоративних наборах політик.',
        'Обмеження платформи: стандартний `MAB` на Catalyst виконує повторну оцінку лише при зміні стану лінку, за таймером reauth або по CoA від ISE; якщо зловмисник вставляє в розрив некерований хаб без розриву лінку або клонує MAC принтера на порту в іншій шафі, чистий статичний MAB пропустить його, доки `Profiler` не виявить суперечливий відбиток OS/DHCP/HTTP або не спрацює `Port-Security` / `DAI`.',
        'Попередження про операційний ризик: миттєве глобальне вимкнення `PEAP-MSCHAPv2` чи `EAP-MD5` у `Default Network Access` без переведення старих принтерів Zebra, сканерів штрих-кодів або VoIP-комутаторів миттєво зупинить роботу складів і клінік — завжди виділяйте застарілі винятки у вузький Policy Set, обмежений `Network Device Group` або `SSID`, із фіксованим терміном виведення.',
        'Детермінований відкат: збережіть старі обʼєкти `Allowed Protocols` (`LEGACY_IOT_TRANSITION`) в ISE (вимкненими або привʼязаними до вузького виняткового/карантинного Policy Set); якщо вимкнення `PEAP` порушить роботу критичного неінвентаризованого класу пристроїв, тимчасово поверніть лише цю `Identity Group` або `Location` у локалізований перехідний Policy Set на час оновлення обладнання чи сертифікатів.'
      ],
      cliTitles: [
        'Захищений MAB, Port-Security та DAI-стримування для Headless IoT на Catalyst 9300',
        'Аудит протоколів ISE 3.4 та модель вузькообмеженого перехідного Policy Set'
      ],
      expected:
        'Simulated evidence: `CORP_STRICT_PROTOCOLS` вимикає `PEAP`, `EAP-FAST` і `EAP-MD5`, тоді як `IOT_HEADLESS_MAB` обмежує `Gi1/0/22` за допомогою `port-security maximum 1`, `ip verify source`, `Profiler LogicalProfile == Video-Surveillance` та `dACL_CAMERA_NVR_ONLY` (`SGT 30`).',
      comparisonTable: {
        title: 'Профіль ризиків застарілих EAP і MAB та посилене виправлення',
        headers: ['Протокол автентифікації', 'Головна криптографічна / операційна вада', 'Ламається на сучасних ОС?', 'Рекомендоване виправлення'],
        rows: [
          ['`EAP-MD5`', 'Немає зовнішнього TLS; словниковий злам; без ключів MSK', 'Не підтримується на Wi-Fi / MDM', 'Вимкнути глобально; мігрувати на `EAP-TLS` або `MAB+dACL`'],
          ['`PEAPv0/MSCHAPv2`', 'Слабкий NT-хеш; перехоплення Evil-Twin без перевірки сертифіката', 'Блокує SSO/кеш у Win11 Credential Guard', 'Мігрувати на `TEAP` або `EAP-TLS`'],
          ['`EAP-FAST`', 'Ризик анонімного DH PAC у Phase 0; пропрієтарний Cisco', 'Немає вбудованого в Windows/macOS', 'Мігрувати на відкритий стандарт `TEAP` (RFC 9930 / іст. 7170)'],
          ['Звичайний `MAB`', 'Нульова криптографія; MAC легко підробити з наклейки', 'Працює на всіх headless NIC', 'Примусово вмикати `Profiler` anomaly + `dACL` + `DAI`/`IPSG`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Старий ручний складський сканер не підключається до Wi-Fi із помилкою `12902 EAP-PEAP inner MSCHAPv2 failed` після переходу Windows AD на чистий AES або вимкнення NTLM',
          causes: [
            'MSCHAPv2 суворо залежить від хешів паролів NTLM/RC4-HMAC (політика контролера домену `NTLMv1/v2`) — блокування NTLM на Domain Controllers миттєво ламає всі автентифікації `PEAP-MSCHAPv2`!'
          ],
          resolution: [
            'Переведіть парк сканерів на сертифікати пристроїв `EAP-TLS` (через SCEP або ручне завантаження сертифіката) або ізолюйте в окремий IoT PSK/MAB + мікросегментований VLAN, якщо старе залізо фізично не підтримує сертифікати.'
          ]
        },
        {
          symptom:
            'Команда аудиту безпеки демонструє відʼєднання офісного принтера (`MAB`) і підміну його MAC-адреси на ноутбуці з Kali для доступу до внутрішніх корпоративних серверів',
          causes: [
            'ISE помістив принтер `MAB` у той самий плаский корпоративний VLAN (`permit ip any any`) без ізоляції через `dACL` чи CoA за аномалією `Profiler`.',
            'На комутаторі були відсутні `port-security` / `DAI` / `IP Source Guard`, а доступ принтера не був обмежений виключно сервером друку.'
          ],
          resolution: [
            'Перенесіть принтери MAB в ізольований VLAN/SGT, призначте жорсткий `dACL`, що дозволяє ЛИШЕ порти Print Server (`TCP/9100`, `443` від сервера друку, `DHCP`/`DNS`), і налаштуйте ISE Profiler Anomaly Detection (відбиток `Windows`/`Linux` викликає карантинний CoA).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `EAP-MD5` абсолютно непридатний у корпоративних Wi-Fi мережах WPA2/WPA3-Enterprise, окрім його криптографічної слабкості?',
          a: 'WPA2/WPA3-Enterprise вимагає, щоб RADIUS-сервер і суплікант під час автентифікації вивели ідентичний Pairwise Master Key (`PMK` з EAP `MSK`) для подальшого 4-крокового рукостискання (`EAPoL-Key`). `EAP-MD5` виконує лише простий обмін виклик-відповідь і генерує нуль ключового матеріалу `MSK`/`EMSK`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як вимкнення автентифікації NTLMv1/NTLM на контролерах домену Active Directory непомітно ламає `PEAP-MSCHAPv2` по всьому підприємству?',
          a: 'Внутрішній `EAP-MSCHAPv2` перевіряє паролі користувачів, передаючи поля виклику/відповіді MSCHAPv2 через Winbind/Netlogon до Active Directory за допомогою NTLM-хешу облікового запису. Посилення захисту AD Domain Controllers із відхиленням NTLM миттєво обриває кожен вхід `PEAP-MSCHAPv2`, тоді як `EAP-TLS` і `TEAP` (із внутрішнім `EAP-TLS`) продовжують працювати бездоганно.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо зловмисник зчитає MAC-адресу з наклейки принтера, відʼєднає принтер і клонує цей MAC на адаптер Ethernet ноутбука, які ешелоновані засоби захисту зупинять горизонтальне переміщення?',
          a: '(1) Сувора мікросегментація `MAB` (`Printer VLAN/SGT` + `dACL`, що дозволяє ЛИШЕ IP Print Server, але не контролери домену чи сервери додатків), (2) ISE `Profiling` (`DHCP Option 55/60`, `TCP SYN`, `HTTP User-Agent`), який виявляє невідповідність ОС ноутбука та негайно надсилає `CoA Quarantine`, і (3) `DHCP Snooping` + `DAI` + `IPSG` проти підміни IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Де інженер досі може натрапити на `PEAP-GTC` під час міграції існуючої мережі та яке обмеження він має?',
          a: '`PEAP-GTC` (Generic Token Card) передає запити відкритим текстом/OTP усередині зовнішнього тунелю TLS, забезпечуючи автентифікацію проти чистих LDAP-каталогів або апаратних MFA-токенів, нездатних виконувати MSCHAPv2. Утім, він усе ще позбавлений взаємної сертифікатної ідентифікації клієнта і не працює в нативних суплікантах Windows без сторонніх модулів (наприклад, Cisco Secure Client NAM).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит застарілих протоколів EAP та побудова захищеного контуру MAB для IoT',
        objectives: [
          'Переконатися, що `CORP_STRICT_PROTOCOLS` відхиляє `EAP-MD5` і `PEAP-MSCHAPv2`, але приймає `EAP-TLS`/`TEAP`.',
          'Забезпечити стримування `MAB + dACL + Profiler Anomaly` на порту IoT.'
        ],
        steps: [
          'Створіть окремі списки `Allowed Protocols`: `CORP_STRICT` (лише `EAP-TLS` + `TEAP`) та `IOT_MAB_ONLY` (лише `MAB`).',
          'Налаштуйте `Gi1/0/22` із `port-security maximum 1`, `ip dhcp snooping`, `ip verify source` та жорстким ISE `dACL`, що пропускає лише DHCP/DNS/IP відеореєстратора NVR.',
          'Змоделюйте підроблений MAC із DHCP-опціями Linux/Windows і підтвердьте, що ISE Profiler запускає карантинний CoA.'
        ]
      }
    },
    {
      title: 'Izolacja starszego EAP i urządzeń Headless IoT: PEAP-MSCHAPv2, EAP-FAST, EAP-MD5 oraz wzmocniony MAB',
      designBrief:
        'Przeprowadzaj audyt i bezpiecznie wycofuj podatne metody EAP (EAP-MD5, PEAP-MSCHAPv2, EAP-FAST), budując warstwową izolację dla urządzeń headless IoT/OT wymagających MAB.',
      overview:
        'Projekty Zero Trust typu greenfield zakładają, że każde urządzenie obsługuje `EAP-TLS` lub `TEAP`, jednak zastane przedsiębiorstwa rutynowo dziedziczą `PEAPv0/EAP-MSCHAPv2`, `EAP-FAST`, stare przełączniki/telefony IP z `EAP-MD5` oraz tysiące bezobsługowych drukarek, czytników kart, sterowników HVAC i pomp medycznych bez żadnego suplikanta 802.1X. Główni inżynierowie muszą rozumieć dokładne luki kryptograficzne wymuszające wyłączenie starszych metod EAP, budując zarazem kompensacyjne granice `MAB + Profiling + IP/MAC/Switchport Containment`, które powstrzymują podszywanie się pod adresy MAC.',
      keyConcepts: [
        {
          term: '`EAP-MD5` — brak szyfrowania, łamanie słownikowe offline i brak kluczy MSK',
          detail:
            'Przestarzały mechanizm challenge-response (`RFC 3748`) wykorzystujący MD5 na jawnych wyzwaniach BEZ zewnętrznego tunelu TLS. Trywialnie podatny na ataki słownikowe/brute-force offline i niezdolny do wygenerowania bezprzewodowych kluczy `PMK`/`MSK` lub `CAK` dla MACsec (całkowicie zabroniony w Wi-Fi!). Wyłącz globalnie w produkcyjnych `Allowed Protocols` ISE.'
        },
        {
          term: '`PEAPv0 / EAP-MSCHAPv2`, przechwytywanie Evil-Twin i błędy Credential Guard',
          detail:
            'Opakowuje wewnętrzny `MSCHAPv2` w TLS, lecz MSCHAPv2 opiera się na pojedynczym DES i niesolonych skrótach MD4 NT — więc jeśli stacja pominie walidację certyfikatu serwera RADIUS (`Do not verify server identity`), fałswywy punkt dostępowy lub przełącznik przechwytuje wymianę MSCHAPv2 i łamie hasło AD offline (`hashcat`). Buforowane logowanie SSO/maszynowe NTLM blokuje też Windows Credential Guard.'
        },
        {
          term: '`PEAP-GTC` (Generic Token Card) oraz `EAP-FAST` (RFC 4851)',
          detail:
            '`PEAP-GTC` zastępuje MSCHAPv2 jawnymi/jednorazowymi żądaniami tokenów OTP w tunelu TLS (stosowany dla starszych logowań RSA SecurID lub haseł LDAP bez skrótów NT). `EAP-FAST` wykorzystywał pliki `PAC` dla szybkości, jednak jego Phase 0 z anonimowym Diffie-Hellman nie uwierzytelnia serwera i został zastąpiony przez `TEAP`.'
        },
        {
          term: 'Dlaczego urządzenia headless IoT/OT spadają do `MAB` (MAC Auth Bypass)',
          detail:
            'Gdy stacja nie odpowiada na `EAP-Request/Identity`, przełącznik Catalyst pobiera jej źródłowy adres MAC i wysyła RADIUS `Access-Request` (`User-Name` i `User-Password` = adres MAC, `Service-Type = Call-Check`). Uwaga: MAB potwierdza **WYŁĄCZNIE widoczność adresu MAC**, nigdy kryptograficznej tożsamości urządzenia!'
        },
        {
          term: 'Kontrole kompensacyjne dla wzmocnionego MAB (`Profiling + dACL + Sticky Port`)',
          detail:
            'Nigdy nie wpuszczaj `MAB` do ogólnych podsieci korporacyjnych! Izoluj urządzenia IoT na MAB w dedykowanych VLAN/SGT (`IoT_Cameras`, `Printers`), ograniczaj ruch ścisłymi `dACL` do konkretnych portów i serwerów docelowych (tylko IP NVR/Print Server), powiąż `Profiling` (`OUI` + `DHCP` + `CDP`/`LLDP`) oraz połącz z `switchport port-security` (`DAI` + `IPSG`) lub czyszczeniem sesji `link-down` w `IBNS 2.0`.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zestaw autentyczność kryptograficzną (`EAP-TLS` / `TEAP`) z samym szyfrowanym transportem (`PEAP-MSCHAPv2` / `PEAP-GTC`) oraz niekryptograficznym `MAB`. Rekruterzy sprawdzają, czy wiesz, jak `PEAP-MSCHAPv2` zawodzi przy braku weryfikacji certyfikatu serwera (przechwycenie Evil-Twin MSCHAPv2), dlaczego `EAP-MD5` nie działa w Wi-Fi (brak generacji `MSK`) i dlaczego `MAB` ZAWSZE wymaga wieloczynnikowej izolacji behawioralnej oraz L2/L3.',
        'Warunki wstępne: zinwentaryzuj każdego starszego klienta w raporcie MnT `Authentication Summary` według `EAP Protocol` (`PEAP`, `EAP-FAST`, `EAP-MD5`, `MAB`) PRZED wyłączeniem słabych protokołów w `Allowed Protocols`; wdrażaj dedykowane, odizolowane zestawy `Allowed Protocols` na poziom Policy Set (`Legacy_MAB_Only` vs `Corp_Dot1X_Strict`), zamiast dopuszczać `EAP-MD5` w politykach korporacyjnych.',
        'Ograniczenia platformy: standardowy `MAB` na przełącznikach Catalyst ponownie weryfikuje sesję jedynie przy zmianie stanu łącza, upływie timera reauth lub CoA z ISE; jeśli atakujący wepnie w przelot niezarządzalny hub bez zrywania łącza albo sklonuje MAC drukarki na porcie w innej szafie, czysty statyczny MAB przepuści ruch do czasu, aż `Profiler` wykryje sprzeczny odcisk OS/DHCP/HTTP lub zadziała `Port-Security` / `DAI`.',
        'Ostrzeżenie o ryzyku operacyjnym: wyłączenie `PEAP-MSCHAPv2` lub `EAP-MD5` globalnie w `Default Network Access` z dnia na dzień bez wcześniejszej migracji starszych drukarek Zebra, skanerów kodów czy przełączników VoIP natychmiast sparaliżuje pracę magazynów i przychodni — zawsze zamykaj starsze wyjątki w wąskim Policy Set ograniczonym przez `Network Device Group` lub `SSID` z jawną datą wygaszenia.',
        'Deterministyczny rollback: zachowaj starsze obiekty `Allowed Protocols` (`LEGACY_IOT_TRANSITION`) zdefiniowane w ISE (wyłączone lub przypisane do wąskiego przejściowego/kwarantannowego Policy Set); jeśli wyłączenie `PEAP` unieruchomi krytyczną niezinwentaryzowaną klasę urządzeń, tymczasowo przypisz tylko tę `Identity Group` lub `Location` z powrotem do przejściowego Policy Set na czas wymiany sprzętu lub wdrożenia certyfikatów.'
      ],
      cliTitles: [
        'Wzmocniony MAB, Port-Security oraz izolacja DAI dla Headless IoT na Catalyst 9300',
        'Audyt protokołów ISE 3.4 oraz model zawężonego przejściowego Policy Set'
      ],
      expected:
        'Simulated evidence: `CORP_STRICT_PROTOCOLS` wyłącza `PEAP`, `EAP-FAST` oraz `EAP-MD5`, natomiast `IOT_HEADLESS_MAB` ogranicza `Gi1/0/22` za pomocą `port-security maximum 1`, `ip verify source`, `Profiler LogicalProfile == Video-Surveillance` i `dACL_CAMERA_NVR_ONLY` (`SGT 30`).',
      comparisonTable: {
        title: 'Profil ryzyka starszych protokołów EAP i MAB vs wzmocniona naprawa',
        headers: ['Protokół uwierzytelniania', 'Główna wada kryptograficzna / operacyjna', 'Zawodzi na nowoczesnych OS?', 'Zalecana naprawa'],
        rows: [
          ['`EAP-MD5`', 'Brak zewnętrznego TLS; słownikowe łamanie offline; brak kluczy MSK', 'Brak wsparcia w Wi-Fi / MDM', 'Wyłącz globalnie; migruj do `EAP-TLS` lub `MAB+dACL`'],
          ['`PEAPv0/MSCHAPv2`', 'Słaby skrót NT; przechwycenie Evil-Twin bez sprawdzenia certyfikatu', 'Blokuje SSO/bufor przy Win11 Credential Guard', 'Migruj do `TEAP` lub `EAP-TLS`'],
          ['`EAP-FAST`', 'Ryzyko anonimowego DH PAC w Phase 0; własnościowy Cisco', 'Brak wbudowanej obsługi Windows/macOS', 'Migruj do otwartego standardu `TEAP` (RFC 9930 / hist. 7170)'],
          ['Zwykły `MAB`', 'Zero kryptografii; MAC łatwy do sklonowania z etykiety', 'Działa na każdym headless NIC', 'Wymuszaj anomalię `Profiler` + `dACL` + `DAI`/`IPSG`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Starszy ręczny skaner magazynowy nie przechodzi logowania Wi-Fi z błędem `12902 EAP-PEAP inner MSCHAPv2 failed` po włączeniu w Windows AD trybu czystego AES lub wyłączeniu NTLM',
          causes: [
            'MSCHAPv2 zależy ściśle od skrótów haseł NTLM/RC4-HMAC (polityka kontrolerów domeny `NTLMv1/v2`) — zablokowanie NTLM na Domain Controllers natychmiast psuje wszystkie logowania `PEAP-MSCHAPv2`!'
          ],
          resolution: [
            'Przenieś flotę skanerów na certyfikaty urządzeń `EAP-TLS` (przez SCEP lub ręczne wgranie certyfikatu) albo wydziel do dedykowanego IoT PSK/MAB + mikro-segmentowanego VLAN, jeśli stary sprzęt fizycznie nie obsługuje certyfikatów.'
          ]
        },
        {
          symptom:
            'Zespół audytu bezpieczeństwa demonstruje odłączenie drukarki biurowej (`MAB`) i podszycie się pod jej MAC na laptopie z Kali w celu dostępu do wewnętrznych serwerów firmowych',
          causes: [
            'ISE przypisał drukarkę `MAB` do tego samego płaskiego VLAN korporacyjnego (`permit ip any any`) bez izolacji `dACL` ani CoA na anomalię `Profiler`.',
            'Przełącznik nie posiadał włączonego `port-security` / `DAI` / `IP Source Guard` i nie zawężał ruchu drukarki wyłącznie do serwera wydruku.'
          ],
          resolution: [
            'Przenieś drukarki MAB do izolowanego VLAN/SGT, wypchnij ścisły `dACL` zezwalający WYŁĄCZNIE na porty Print Server (`TCP/9100`, `443` z serwera wydruku, `DHCP`/`DNS`) oraz włącz ISE Profiler Anomaly Detection (odcisk `Windows`/`Linux` wyzwala CoA kwarantanny).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `EAP-MD5` jest całkowicie bezużyteczny w korporacyjnych sieciach Wi-Fi WPA2/WPA3-Enterprise, poza tym że jest słaby kryptograficznie?',
          a: 'WPA2/WPA3-Enterprise wymaga, aby serwer RADIUS i suplikant wyprowadziły podczas uwierzytelniania identyczny klucz Pairwise Master Key (`PMK` z EAP `MSK`) na potrzeby kolejnego 4-etapowego uścisku (`EAPoL-Key`). `EAP-MD5` wykonuje jedynie prosty challenge-response i nie generuje żadnego materiału kluczowego `MSK`/`EMSK`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób wyłączenie uwierzytelniania NTLMv1/NTLM na kontrolerach domeny Active Directory po cichu psuje `PEAP-MSCHAPv2` w całym przedsiębiorstwie?',
          a: 'Wewnętrzny `EAP-MSCHAPv2` weryfikuje hasła użytkowników, przekazując pola challenge/response MSCHAPv2 przez Winbind/Netlogon do Active Directory z użyciem skrótu NTLM konta. Zaostrzenie polityki AD Domain Controllers odrzucające NTLM natychmiast zrywa każde logowanie `PEAP-MSCHAPv2`, podczas gdy `EAP-TLS` oraz `TEAP` (z wewnętrznym `EAP-TLS`) działają bez zakłóceń.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli atakujący odczyta adres MAC z naklejki drukarki, odłączy ją i sklonuje ten MAC na kartę Ethernet laptopa, jakie warstwowe zabezpieczenia zatrzymają ruch boczny?',
          a: '(1) Ścisła mikro-segmentacja `MAB` (`Printer VLAN/SGT` + `dACL` przepuszczający WYŁĄCZNIE IP serwera wydruku, nigdy kontrolerów domeny czy serwerów aplikacyjnych), (2) ISE `Profiling` (`DHCP Option 55/60`, `TCP SYN`, `HTTP User-Agent`) wykrywający niezgodny system laptopa i wysyłający natychmiastowy `CoA Quarantine` oraz (3) `DHCP Snooping` + `DAI` + `IPSG` blokujące fałszowanie IP.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy inżynier może wciąż spotkać `PEAP-GTC` podczas migracji zastanego środowiska i jakie ma ono ograniczenie?',
          a: '`PEAP-GTC` (Generic Token Card) przesyła komunikaty otwartego tekstu/OTP wewnątrz zewnętrznego tunelu TLS, pozwalając na uwierzytelnianie wobec czystych baz LDAP lub tokenów sprzętowych MFA nieobsługujących MSCHAPv2. Nadal jednak brak mu wzajemnego uwierzytelniania certyfikatem klienta i nie działa na natywnych suplikantach Windows bez zewnętrznych wtyczek (np. Cisco Secure Client NAM).',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt starszych protokołów EAP i budowa wzmocnionej izolacji MAB dla IoT',
        objectives: [
          'Zweryfikować, że `CORP_STRICT_PROTOCOLS` odrzuca `EAP-MD5` oraz `PEAP-MSCHAPv2`, przyjmując `EAP-TLS`/`TEAP`.',
          'Wymusić izolację `MAB + dACL + Profiler Anomaly` na porcie IoT.'
        ],
        steps: [
          'Utwórz osobne listy `Allowed Protocols`: `CORP_STRICT` (wyłącznie `EAP-TLS` + `TEAP`) oraz `IOT_MAB_ONLY` (wyłącznie `MAB`).',
          'Skonfiguruj `Gi1/0/22` z `port-security maximum 1`, `ip dhcp snooping`, `ip verify source` i ciasnym `dACL` ISE dopuszczającym tylko DHCP/DNS/IP rejestratora NVR.',
          'Zasymuluj sfałszowany MAC prezentujący opcje DHCP Linux/Windows i potwierdź, że ISE Profiler wyzwala CoA kwarantanny.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 17. nac-supplicant-windows-macos-linux
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-supplicant-windows-macos-linux',
    {
      title: 'Інженерія корпоративних суплікантів: Windows Dot3Svc/NAM, macOS Mobileconfig та Linux wpa_supplicant',
      designBrief:
        'Детерміновано налаштовуйте промислові супліканти 802.1X на Windows 11 (Wired AutoConfig і Cisco Secure Client NAM), macOS/iOS MDM `.mobileconfig` та Linux `NetworkManager` / `wpa_supplicant` із суворим закріпленням сертифіката сервера.',
      overview:
        'Половина корпоративних впроваджень NAC буксує не всередині Cisco ISE чи комутаторів Catalyst, а через неузгоджені супліканти кінцевих пристроїв. Windows за замовчуванням вимикає дротовий `802.1X` (`Dot3Svc`) із коробки; macOS відхиляє будь-який серверний сертифікат ISE, що порушує суворі правила Apple `TLS` щодо строку дії, SAN або SHA-256; а сучасні дистрибутиви Linux (`RHEL 9` / `Ubuntu 24.04` на `OpenSSL 3.x`) тихо розривають зʼєднання, коли ланцюжок сервера використовує застарілі підписи або не вистачає перевірки SAN `domain-suffix-match`.',
      keyConcepts: [
        {
          term: 'Windows `Dot3Svc` (Wired AutoConfig), профілі GPO та режим `User or Computer`',
          detail:
            'Настільна ОС Windows постачається зі службою `Wired AutoConfig (Dot3Svc)` у стані Manual/Stopped! GPO/Intune повинен перевести `Dot3Svc` у режим Automatic І розповсюдити XML-профіль `Wired Network (IEEE 802.3)` із параметрами `authMode = userOrComputer` (або `TEAP`), `Validate Server Certificate` із закріпленням ЛИШЕ Enterprise Root CA та явних FQDN вузлів ISE PSN (`ise-psn*.ise.lab.internal`), а також `Do not prompt user`.'
        },
        {
          term: 'Cisco Secure Client Network Access Manager (NAM) проти нативних суплікантів',
          detail:
            'Замінює суперечливі вбудовані супліканти Windows/macOS, коли потрібні складні переходи до входу між VPN/Wi-Fi/дротом, суворий EAP-Chaining (`TEAP`) або жорстка пріоритезація підключень (перевага дротовому Ethernet із вимкненням Wi-Fi на док-станції).'
        },
        {
          term: 'macOS / iOS MDM `.mobileconfig` (`com.apple.firstactiveethernet.managed` та правила TLS)',
          detail:
            'Пристрої Apple вимагають MDM-пакет `PayloadType = com.apple.firstactiveethernet.managed` (для дроту) або `com.apple.wifi.managed`, що містить `PayloadCertificateAnchorUUID` (Root/Sub-CA) ТА `TLSTrustedServerNames` (явні SAN вузлів PSN), а також режим `System` для Login Window / серверних Mac mini проти режиму `User`. Apple суворо перевіряє TLS: `<= 398` днів (або `<= 825` залежно від правил ОС/приватного CA), обовʼязковий `SAN`, підпис `SHA-256+`.'
        },
        {
          term: 'Linux `NetworkManager` (`nmcli` `802-1x`) та `wpa_supplicant` для серверів без GUI',
          detail:
            'Сервери Linux і ноутбуки розробників використовують `wpa_supplicant` (навіть для дротового драйвера `wired` `-D wired`) або `NetworkManager` (`802-1x.eap tls`, `ca-cert`, `client-cert`, `private-key`, `domain-suffix-match "ise.lab.internal"`). `OpenSSL 3.x` відхиляє SHA-1 CA та вимагає коректних шифрів/узгодження TLS 1.2/1.3.'
        },
        {
          term: 'Запобігання тихій підміні сертифіката сервера (`Do Not Prompt` + SAN Pinning)',
          detail:
            'Ніколи не розгортайте профіль супліканта без позначки `Validate Server Certificate` або без явних `Trusted Server Names` (`SAN`): інакше будь-яка шахрайська точка доступу Wi-Fi чи комутатор із FreeRADIUS і валідним публічним сертифікатом Letʼs Encrypt для `evil.example` буде беззастережно прийнята пристроєм!'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко зіставте три конвеєри конфігурації ОС: Windows керує дротом і Wi-Fi через XML-профілі GPO/Intune CSP (`Dot3Svc` / `WlanSvc`), macOS/iOS — через підписаний MDM `.mobileconfig` із посиланням на встановлений UUID кореневого CA + `TLSTrustedServerNames`, а Linux — через keyfile-профілі `NetworkManager` `802-1x` або дротові блоки `wpa_supplicant` з `ap_scan=0`. Завжди перевіряйте ОБИДВІ перевірки: криптографічне закріплення кореня та явне закріплення SAN-імені в кожній ОС.',
        'Передумови: стандартизуйте SAN сертифікатів `EAP Authentication` на ISE PSN (`ise-psn1.ise.lab.internal` АБО спільний DNS/SAN рядок на кшталт `radius.ise.lab.internal`, доданий у сертифікат кожного PSN!) ще до створення MDM/GPO-профілів — додавання нового PSN пізніше не повинно вимагати перепушу MDM-профілів на 20,000 пристроїв; переконайтеся, що `Dot3Svc` запущено у Windows.',
        'Обмеження платформи: USB-C Ethernet-адаптери Apple (`AX88179` / `Realtek`) іноді змінюють MAC-адреси або не підхоплюють `firstactiveethernet`, якщо режим `System` + `SetupModes` не збігаються з привʼязкою апаратних інтерфейсів macOS; нативний `802.1X` Windows не здатен одночасно запускати `TEAP` і резервний `EAP-TLS` в одному профілі (лише один тип EAP на профілі дроту чи SSID).',
        'Попередження про операційний ризик: розсилка GPO чи `.mobileconfig` для 802.1X без закріплення `Trusted Root CA` або з помилкою в масці `TLSTrustedServerNames` (`*.ise.lab.internal`, коли Apple/Windows очікують точний FQDN чи суфікс) миттєво відріже кожен віддалений ноутбук від корпоративної LAN після наступного перезавантаження.',
        'Детермінований відкат: розгортайте оновлення профілів супліканта поетапними кільцями Intune/Jamf/Ansible (`Canary -> IT -> Department -> Global`), поки комутатори працюють у `Low-Impact Mode` (`Monitor` або `Pre-Auth ACL`, що дозволяє синхронізацію Intune/AD/MDM!); якщо дефектний профіль MDM відключить ноутбуки від дротового Ethernet, тримайте готовим резервний Wi-Fi або скрипт відновлення (`netsh lan delete profile` / `nmcli con down`).'
      ],
      cliTitles: [
        'Дротовий профіль 802.1X EAP-TLS для Linux NetworkManager (`nmcli`) та `wpa_supplicant`',
        'Діагностика Windows 11 Wired AutoConfig (`Dot3Svc`) та структура MDM-пакета macOS'
      ],
      expected:
        'Simulated evidence: `nmcli` чисто активує `CORP-DOT1X` на Linux із `802-1X.DOMAIN-SUFFIX-MATCH: ise.lab.internal`, тоді як `netsh lan show interfaces` у Windows 11 підтверджує роботу `Dot3Svc` і звітує `State: Authentication succeeded` у профілі `CORP-WIRED-TEAP`.',
      comparisonTable: {
        title: 'Матриця поведінки та підводних каменів корпоративних суплікантів 802.1X',
        headers: ['Операційна система', 'Дротова служба / інструмент', 'Механізм закріплення сертифіката сервера', 'Головний експлуатаційний ризик'],
        rows: [
          ['Windows 11', '`Dot3Svc` (Wired AutoConfig) або Cisco NAM', 'GPO/Intune `Trusted Root CA` + список FQDN сервера', '`Dot3Svc` за замовчуванням у чистій ОС має старт Manual/Stopped'],
          ['macOS / iOS', 'MDM `.mobileconfig` (`firstactiveethernet`)', '`PayloadCertificateAnchorUUID` + `TLSTrustedServerNames`', 'Суворі правила Apple до строку/SAN TLS та зміна MAC у USB-C доках'],
          ['Linux (RHEL/Ubuntu)', '`NetworkManager` / `wpa_supplicant -D wired`', '`ca-cert` + `domain-suffix-match`', '`OpenSSL 3.x` відхиляє SHA-1 або відсутність `domain-suffix-match`'],
          ['Cisco Secure Client NAM', 'Уніфікований крос-ОС агент', 'Відбиток CA в XML-профілі + закріплення SAN', 'Потрібно вимкнути конфліктне керування нативним `Dot3Svc`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Щойно розгорнуті ноутбуки Windows 11 без проблем працюють у корпоративному Wi-Fi (`WlanSvc`), проте повністю не проходять 802.1X на дротових портах Ethernet із нульовими пакетами EAPoL на комутаторі',
          causes: [
            'Служба Windows `Wired AutoConfig (Dot3Svc)` залишилася у стандартному режимі запуску `Manual (Stopped)` в образі ОС або GPO.'
          ],
          resolution: [
            'Увімкніть тип запуску `Dot3Svc` = `Automatic` через GPO (`Computer Configuration > Policies > Windows Settings > Security Settings > System Services`) чи Intune Remediation Script і переконайтеся, що `netsh lan show interfaces` показує активний 802.1X.'
          ]
        },
        {
          symptom:
            'Ноутбуки macOS припиняють проходити EAP-TLS одразу після поновлення сертифіката `EAP Authentication` на ISE PSN, попри те що клієнти Windows і Linux автентифікуються без проблем',
          causes: [
            'Поновлений сертифікат ISE PSN мав строк дії > `825 днів` (або > `398 днів` залежно від політики Apple), не містив точного `FQDN` у `SAN` зі списку `TLSTrustedServerNames` або мав підпис `SHA-1` / слабкий ключ RSA `< 2048` біт.'
          ],
          resolution: [
            'Перевипустіть сертифікат ISE `EAP Authentication` зі строком дії `<= 398–825 днів`, підписом `SHA-256`, EKU `Server Authentication` і точними записами `DNS` SAN, що збігаються з `TLSTrustedServerNames` у MDM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому підприємство повинно додати спільний логічний SAN (або перелічити ВСІ FQDN вузлів PSN) у сертифікатах `EAP Authentication` ISE ще до розгортання профілів суплікантів Windows/macOS?',
          a: 'Корпоративні супліканти перевіряють як ланцюжок CA, так і імʼя хоста в сертифікаті RADIUS-сервера (`TLSTrustedServerNames` / Windows Server Certificate Validation). Якщо профілі закріплюють лише `ise-psn1.ise.lab.internal`, додавання `ise-psn3` пізніше змусить кожен пристрій, скерований на `ise-psn3`, відхилити TLS-рукостискання, доки оновлення MDM/GPO не дійдуть до всіх 20,000 хостів.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка катастрофічна діра в безпеці відкривається, якщо адміністратор зніме прапорець `Validate server identity` у профілях 802.1X Windows або macOS для прискорення впровадження?',
          a: 'Без валідації сертифіката сервера та закріплення SAN зловмисник із підробленою точкою доступу Wi-Fi Evil-Twin або нелегітимним портом комутатора на базі FreeRADIUS може предʼявити БУДЬ-ЯКИЙ самопідписаний сертифікат; клієнт без жодного попередження підʼєднається й передасть внутрішні відповіді PEAP-MSCHAPv2 або облікові дані просто зловмиснику.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому щойно встановлений ноутбук Windows 11 одразу підключається до Wi-Fi 802.1X, але мовчки не працює на дротовому порту Catalyst 9300 у Closed Mode?',
          a: 'Windows автоматично вмикає Wireless AutoConfig (`WlanSvc`), коли присутній Wi-Fi-адаптер, тоді як `Wired AutoConfig (Dot3Svc)` постачається вимкненим (`Manual` / Stopped) за замовчуванням — через що Windows не відповідає на `EAP-Request/Identity` на дротових мережевих картах, доки GPO/Intune не запустить `Dot3Svc`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як параметр `802-1x.domain-suffix-match` у Linux `NetworkManager` захищає сервери Linux без GUI порівняно з передачею лише `ca-cert`?',
          a: 'Вказування лише `ca-cert` підтверджує тільки те, що сертифікат сервера підписано вашим CA — тобто БУДЬ-ЯКИЙ скомпрометований веб-сертифікат, підписаний тим самим внутрішнім Sub-CA, міг би видавати себе за ISE! `domain-suffix-match "ise.lab.internal"` змушує `wpa_supplicant` перевіряти, що `SAN dNSName` сертифіката справді завершується вашим виділеним простором імен ISE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування та перевірка крос-платформених суплікантів (Windows, macOS та Linux)',
        objectives: [
          'Налаштувати `Dot3Svc` у Windows та `nmcli` `802-1x` на Linux із суворим закріпленням CA + SAN.',
          'Перевірити відповідність сертифіката ISE PSN вимогам Apple та OpenSSL 3.'
        ],
        steps: [
          'Перевірте SAN сертифіката ISE `EAP Authentication`, EKU (`1.3.6.1.5.5.7.3.1`), підпис SHA-256 та вікно чинності через `openssl`.',
          'Запустіть `Dot3Svc` у Windows (`netsh lan show interfaces`) і додайте профіль `CORP-DOT1X` на Linux через `nmcli` із `domain-suffix-match`.',
          'Протестуйте зміну `domain-suffix-match` на хибний домен і переконайтеся, що суплікант Linux навмисно обриває TLS-рукостискання замість довіри довільному сертифікату.'
        ]
      }
    },
    {
      title: 'Inżynieria korporacyjnych suplikantów: Windows Dot3Svc/NAM, macOS Mobileconfig i Linux wpa_supplicant',
      designBrief:
        'Konfiguruj produkcyjne suplikanty 802.1X w sposób deterministyczny w Windows 11 (Wired AutoConfig i Cisco Secure Client NAM), pakietach MDM `.mobileconfig` dla macOS/iOS oraz Linux `NetworkManager` / `wpa_supplicant` ze ścisłym przypinaniem certyfikatów serwera.',
      overview:
        'Połowa korporacyjnych wdrożeń NAC zatrzymuje się nie po stronie Cisco ISE czy przełączników Catalyst, lecz z powodu niespójnych suplikantów na stacjach końcowych. Windows domyślnie wyłącza przewodowy `802.1X` (`Dot3Svc`) po instalacji; macOS odrzuca każdy certyfikat serwera ISE naruszający surowe reguły Apple `TLS` dotyczące okresu ważności, SAN lub SHA-256; natomiast nowoczesne dystrybucje Linuksa (`RHEL 9` / `Ubuntu 24.04` z `OpenSSL 3.x`) po cichu zrywają połączenia, gdy łańcuch serwera opiera się na starszych podpisach lub brakuje walidacji SAN `domain-suffix-match`.',
      keyConcepts: [
        {
          term: 'Windows `Dot3Svc` (Wired AutoConfig), profile GPO oraz tryb `User or Computer`',
          detail:
            'System Windows Workstation jest dostarczany z usługą `Wired AutoConfig (Dot3Svc)` ustawioną na Manual/Stopped! GPO/Intune musi przestawić `Dot3Svc` na Automatic ORAZ wypchnąć profil XML `Wired Network (IEEE 802.3)` określający `authMode = userOrComputer` (lub `TEAP`), `Validate Server Certificate` przypinający WYŁĄCZNIE Enterprise Root CA oraz jawne FQDN węzłów ISE PSN (`ise-psn*.ise.lab.internal`), a także `Do not prompt user`.'
        },
        {
          term: 'Cisco Secure Client Network Access Manager (NAM) vs natywne suplikanty',
          detail:
            'Zastępuje niespójne wbudowane suplikanty Windows/macOS wtedy, gdy wymagane są złożone przejścia przed logowaniem między VPN/Wi-Fi/kablem, ścisły EAP-Chaining (`TEAP`) lub deterministyczna priorytetyzacja łączy (preferowanie przewodowego Ethernetu i wyłączanie Wi-Fi po zadokowaniu).'
        },
        {
          term: 'macOS / iOS MDM `.mobileconfig` (`com.apple.firstactiveethernet.managed` i reguły TLS)',
          detail:
            'Urządzenia Apple wymagają ładunku MDM `PayloadType = com.apple.firstactiveethernet.managed` (dla kabla) lub `com.apple.wifi.managed` zawierającego `PayloadCertificateAnchorUUID` (Root/Sub-CA) ORAZ `TLSTrustedServerNames` (jawne SAN węzłów PSN), plus tryb `System` dla Login Window / serwerowych Mac mini względem trybu `User`. Apple egzekwuje surowe TLS: `<= 398` dni (lub `<= 825` zależnie od reguł OS/prywatnego CA), obowiązkowy `SAN` i podpis `SHA-256+`.'
        },
        {
          term: 'Linux `NetworkManager` (`nmcli` `802-1x`) oraz `wpa_supplicant` dla serwerów bez GUI',
          detail:
            'Serwery Linux i laptopy deweloperów korzystają z `wpa_supplicant` (nawet dla przewodowego sterownika `wired` `-D wired`) lub `NetworkManager` (`802-1x.eap tls`, `ca-cert`, `client-cert`, `private-key`, `domain-suffix-match "ise.lab.internal"`). `OpenSSL 3.x` odrzuca SHA-1 CA i wymaga poprawnych szyfrów/negocjacji TLS 1.2/1.3.'
        },
        {
          term: 'Zapobieganie cichemu fałszowaniu certyfikatu serwera (`Do Not Prompt` + przypinanie SAN)',
          detail:
            'Nigdy nie wdrażaj profilu suplikanta z odznaczonym `Validate Server Certificate` ani bez jawnych `Trusted Server Names` (`SAN`): w przeciwnym razie dowolny fałszywy AP Wi-Fi lub przełącznik z FreeRADIUS i ważnym publicznym certyfikatem Let’s Encrypt dla `evil.example` zostanie zaakceptowany przez stację!'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: zestaw trzy potoki konfiguracji OS w przejrzysty sposób: Windows zarządza kablem/Wi-Fi przez profile XML GPO/Intune CSP (`Dot3Svc` / `WlanSvc`), macOS/iOS przez podpisany plik MDM `.mobileconfig` wskazujący zainstalowany UUID Root CA + `TLSTrustedServerNames`, a Linux przez pliki klucza `NetworkManager` `802-1x` lub bloki przewodowe `wpa_supplicant` z `ap_scan=0`. Zawsze weryfikuj OBA elementy: kryptograficzne przypięcie Root CA i jawne przypięcie nazwy SAN na każdym OS.',
        'Warunki wstępne: ustandaryzuj wpisy SAN certyfikatów `EAP Authentication` węzłów ISE PSN (`ise-psn1.ise.lab.internal` LUB wspólny ciąg DNS/SAN, jak `radius.ise.lab.internal`, umieszczony w certyfikacie każdego PSN!) przed przygotowaniem profili MDM/GPO — dodanie kolejnego PSN w przyszłości nie może wymagać rekonfiguracji profili MDM na 20,000 końcówek; upewnij się, że `Dot3Svc` działa w Windows.',
        'Ograniczenia platformy: adaptery USB-C Ethernet dla Apple (`AX88179` / `Realtek`) potrafią okazjonalnie zmieniać adresy MAC lub pomijać wiązanie `firstactiveethernet`, o ile tryb `System` + `SetupModes` nie pasuje do interfejsów sprzętowych macOS; natywny `802.1X` w Windows nie potrafi uruchomić jednocześnie `TEAP` i rezerwowego `EAP-TLS` wewnątrz jednego profilu (pojedynczy typ EAP na profil sieci przewodowej lub SSID).',
        'Ostrzeżenie o ryzyku operacyjnym: wypchnięcie GPO lub `.mobileconfig` dla 802.1X pomijającego przypięcie `Trusted Root CA` albo zawierającego literówkę w symbolu wieloznacznym `TLSTrustedServerNames` (`*.ise.lab.internal`, gdy Apple/Windows wymaga dokładnego FQDN lub poprawnego sufiksu) natychmiast odetnie każdy zdalny laptop od firmowego LAN przy kolejnym restarcie.',
        'Deterministyczny rollback: wdrażaj aktualizacje profili suplikantów etapowymi falami Intune/Jamf/Ansible (`Canary -> IT -> Department -> Global`), gdy przełączniki pozostają w `Low-Impact Mode` (`Monitor` lub `Pre-Auth ACL` przepuszczający synchronizację Intune/AD/MDM!); jeśli wadliwy profil MDM odłączy laptopy od sieci przewodowej, zachowaj zapasowe Wi-Fi lub skrypt naprawczy (`netsh lan delete profile` / `nmcli con down`) do odzyskania łączności.'
      ],
      cliTitles: [
        'Przewodowy profil 802.1X EAP-TLS dla Linux NetworkManager (`nmcli`) i `wpa_supplicant`',
        'Diagnostyka Windows 11 Wired AutoConfig (`Dot3Svc`) oraz struktura pakietu macOS MDM'
      ],
      expected:
        'Simulated evidence: `nmcli` czysto aktywuje `CORP-DOT1X` w Linux z `802-1X.DOMAIN-SUFFIX-MATCH: ise.lab.internal`, podczas gdy `netsh lan show interfaces` w Windows 11 potwierdza działanie `Dot3Svc` i raportuje `State: Authentication succeeded` w profilu `CORP-WIRED-TEAP`.',
      comparisonTable: {
        title: 'Macierz zachowań i pułapek korporacyjnych suplikantów 802.1X',
        headers: ['System operacyjny', 'Usługa / narzędzie przewodowe', 'Mechanizm przypinania certyfikatu serwera', 'Główna pułapka operacyjna'],
        rows: [
          ['Windows 11', '`Dot3Svc` (Wired AutoConfig) lub Cisco NAM', 'GPO/Intune `Trusted Root CA` + lista FQDN serwera', '`Dot3Svc` w świeżym OS startuje domyślnie jako Manual/Stopped'],
          ['macOS / iOS', 'MDM `.mobileconfig` (`firstactiveethernet`)', '`PayloadCertificateAnchorUUID` + `TLSTrustedServerNames`', 'Surowe reguły Apple co do ważności/SAN TLS i zmienne MAC stacji USB-C'],
          ['Linux (RHEL/Ubuntu)', '`NetworkManager` / `wpa_supplicant -D wired`', '`ca-cert` + `domain-suffix-match`', '`OpenSSL 3.x` odrzuca SHA-1 lub brak `domain-suffix-match`'],
          ['Cisco Secure Client NAM', 'Zunifikowany agent międzyplatformowy', 'Odcisk CA w profilu XML + przypięcie SAN', 'Wymaga wyłączenia konfliktowego przejmowania kontroli przez `Dot3Svc`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Świeżo zainstalowane laptopy Windows 11 działają bez zarzutu w firmowym Wi-Fi (`WlanSvc`), ale całkowicie zawodzą na przewodowych portach Ethernet bez ani jednego pakietu EAPoL docierającego do przełącznika',
          causes: [
            'Usługa Windows `Wired AutoConfig (Dot3Svc)` pozostała w domyślnym stanie uruchamiania `Manual (Stopped)` w obrazie OS lub GPO.'
          ],
          resolution: [
            'Ustaw tryb startu `Dot3Svc` = `Automatic` przez GPO (`Computer Configuration > Policies > Windows Settings > Security Settings > System Services`) lub Intune Remediation Script i potwierdź w `netsh lan show interfaces` aktywność 802.1X.'
          ]
        },
        {
          symptom:
            'Laptopy macOS przestają przechodzić EAP-TLS natychmiast po odnowieniu certyfikatu `EAP Authentication` na ISE PSN, mimo że klienci Windows i Linux nadal logują się poprawnie',
          causes: [
            'Odnowiony certyfikat ISE PSN miał okres ważności > `825 dni` (lub > `398 dni` w zależności od polityki Apple), nie posiadał dokładnego `FQDN` w `SAN` zgodnego z `TLSTrustedServerNames` lub używał `SHA-1` / słabego klucza RSA `< 2048` bitów.'
          ],
          resolution: [
            'Wystaw ponownie certyfikat ISE `EAP Authentication` z ważnością `<= 398–825 dni`, podpisem `SHA-256`, EKU `Server Authentication` oraz dokładnymi wpisami `DNS` SAN odpowiadającymi `TLSTrustedServerNames` w MDM.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przedsiębiorstwo musi umieścić wspólny logiczny SAN (lub wpisać WSZYSTKIE FQDN węzłów PSN) w certyfikatach `EAP Authentication` ISE przed wdrożeniem profili suplikantów Windows/macOS?',
          a: 'Korporacyjne suplikanty weryfikują zarówno łańcuch CA, jak i nazwę hosta z certyfikatu serwera RADIUS (`TLSTrustedServerNames` / Windows Server Certificate Validation). Jeśli profile przypinają wyłącznie `ise-psn1.ise.lab.internal`, późniejsze dodanie `ise-psn3` sprawi, że każde urządzenie skierowane do `ise-psn3` odrzuci uścisk TLS, dopóki aktualizacje MDM/GPO nie dotrą do wszystkich 20,000 urządzeń.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka katastrofalna luka bezpieczeństwa powstaje, gdy administrator odznaczy `Validate server identity` w profilach 802.1X Windows lub macOS, by przyspieszyć wdrożenie?',
          a: 'Bez walidacji certyfikatu serwera i przypinania SAN atakujący uruchamiający fałszywy AP Wi-Fi Evil-Twin lub lewy port przełącznika z FreeRADIUS może przedstawić DOWOLNY certyfikat z podpisem własnym; stacja połączy się bez zająknięcia i wyśle wewnętrzne odpowiedzi PEAP-MSCHAPv2 lub poświadczenia wprost do atakującego.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego świeżo zainstalowany laptop Windows 11 łączy się z Wi-Fi 802.1X natychmiast, podczas gdy zawodzi bez komunikatu na przewodowym porcie Catalyst 9300 w Closed Mode?',
          a: 'Windows aktywuje Wireless AutoConfig (`WlanSvc`) automatycznie, gdy wykryje kartę Wi-Fi, podczas gdy `Wired AutoConfig (Dot3Svc)` jest dostarczany domyślnie wyłączony (`Manual` / Stopped) — uniemożliwiając Windows odpowiadanie na `EAP-Request/Identity` na przewodowych kartach sieciowych, dopóki GPO/Intune nie uruchomi `Dot3Svc`.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób parametr `802-1x.domain-suffix-match` w Linux `NetworkManager` chroni serwery Linux bez GUI lepiej niż samo podanie `ca-cert`?',
          a: 'Podanie samego `ca-cert` potwierdza jedynie, że certyfikat serwera został podpisany przez Twoje CA — czyli KAŻDY skompromitowany certyfikat serwera WWW podpisany przez to samo wewnętrzne Sub-CA mógłby podszyć się pod ISE! `domain-suffix-match "ise.lab.internal"` zmusza `wpa_supplicant` do sprawdzenia, czy `SAN dNSName` certyfikatu faktycznie kończy się Twoją wydzieloną przestrzenią nazw ISE.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja i weryfikacja suplikantów międzyplatformowych (Windows, macOS i Linux)',
        objectives: [
          'Skonfigurować `Dot3Svc` w Windows oraz `nmcli` `802-1x` w Linuksie ze ścisłym przypinaniem CA + SAN.',
          'Zweryfikować zgodność certyfikatu ISE PSN z wymaganiami Apple i OpenSSL 3.'
        ],
        steps: [
          'Sprawdź pole SAN certyfikatu ISE `EAP Authentication`, EKU (`1.3.6.1.5.5.7.3.1`), podpis SHA-256 i okno ważności za pomocą `openssl`.',
          'Uruchom `Dot3Svc` w Windows (`netsh lan show interfaces`) i dodaj profil `CORP-DOT1X` w Linuksie przez `nmcli` z `domain-suffix-match`.',
          'Przetestuj zmianę `domain-suffix-match` na błędną domenę i potwierdź, że suplikant Linux celowo przerywa uścisk dłoni TLS zamiast ufać dowolnemu certyfikatowi.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 18. nac-radius-fragmentation-mtu-jumbo
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-radius-fragmentation-mtu-jumbo',
    {
      title: 'Фрагментація RADIUS / EAP, чорні діри Path MTU, ланцюжки сертифікатів TLS та тюнінг Framed-MTU',
      designBrief:
        'Діагностуйте й усувайте тихі зависання EAP-TLS/TEAP у мережах IPsec/GRE/SD-WAN/CAPWAP, відокремлюючи прикладну фрагментацію EAP (прапорці L/M) від IP-фрагментації UDP та налаштовуючи Framed-MTU.',
      overview:
        'Один із найпідступніших продакшн-збоїв NAC вражає ЛИШЕ пристрої з сертифікатами `EAP-TLS` і `TEAP` у віддалених філіях SD-WAN/IPsec, тоді як `MAB` та `PEAP` працюють бездоганно. Чому? Тому що ланцюжки сертифікатів X.509 (сертифікат сервера ISE + видавничий Sub-CA + Root CA, сумарно `2,800–4,500 байтів`) перевищують як Ethernet `1500B`, так і MTU шифрованих тунелів `1360–1420B`. Якщо не узгодити **фрагментацію рівня EAP** (`Framed-MTU` / ISE `EAP-TLS Fragment Size`) чітко нижче Path MTU маршруту, датаграми `UDP/1812` фрагментуються на рівні IP і мовчки відкидаються філійними фаєрволами або маршрутизаторами з бітом DF.',
      keyConcepts: [
        {
          term: 'Два незалежні рівні фрагментації: рівень EAP проти рівня IP/UDP',
          detail:
            'При **фрагментації рівня EAP** ISE розбиває велике навантаження TLS-рукостискання на кілька послідовних невеликих пакетів RADIUS `Access-Challenge` (`EAP-TLS Flags: L=Length, M=More Fragments`), кожен із яких вільно вміщується в один нефрагментований IP-пакет. При **фрагментації рівня IP** одна завелика датаграма `UDP/1812` ріжеться на `IP Fragment 1 (порт UDP 1812)` + `IP Fragment 2 (БЕЗ заголовка UDP!)`, яку stateful-фаєрволи та WAN ACL регулярно відкидають!'
        },
        {
          term: 'RADIUS `Framed-MTU (Attr 12)` проти ISE `EAP-TLS Fragment Size`',
          detail:
            'Комутатор або WLC опціонально сигналізує `Framed-MTU (Attr 12)` (наприклад, `1300`) усередині `Access-Request`, тоді як ISE застосовує власний параметр `EAP-TLS Fragment Size` (у `Allowed Protocols` / `System Settings`, за замовчуванням часто `1100` байтів; старі Cisco WLC/CAPWAP FlexConnect зазвичай вимагають `<= 1024–1100` байтів!). ISE обирає **менше** значення між `Framed-MTU` та власним порогом фрагментації.'
        },
        {
          term: 'Роздуття ланцюжка сертифікатів (`Root + Sub-CA + Server + AIA/CRL bloat`)',
          detail:
            'Передача зайвих сертифікатів Root CA всередині серверного ланцюжка TLS, використання `4096-bit RSA` у 3-рівневому PKI або додавання 5 довгих URL CRL роздуває повідомлення `Certificate` до `4–6 KB`, подвоюючи раунди обміну EAP через WAN і штовхаючи поодинокі UDP-пакети вище Path MTU при завищених порогах фрагментації.'
        },
        {
          term: 'Математика накладних витрат філійного SD-WAN / IPsec / CAPWAP',
          detail:
            'Стандартний андерлей WAN `1500B` мінус інкапсуляція IPsec/ESP/NAT-T/SD-WAN залишає ~`1360–1410B` внутрішнього IP MTU. Додавання `20B` IP + `8B` UDP + `~100B` заголовків RADIUS/AV-пар означає, що будь-який фрагмент EAP понад `~1200B` спричинить IP-фрагментацію у філійному тунелі! Зниження `EAP-TLS Fragment Size` до `1024` (і `radius-server attribute 12` / `Framed-MTU` на комутаторі до `1200–1300`) утримує кожен пакет RADIUS нефрагментованим.'
        },
        {
          term: 'Чому RadSec (`TCP/2083`) повністю усуває втрати через UDP-фрагментацію',
          detail:
            'Оскільки RadSec працює поверх TCP, сегменти TLS природно підпорядковуються TCP MSS (`~1340B` після `ip tcp adjust-mss`) — тож філійні фаєрволи ніколи не стикаються з другим UDP-фрагментом без портів L4.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: поясніть попакетно, чому `MAB` та `PEAP` працюють крізь філійний тунель IPsec із MTU `1380B`, а `EAP-TLS` наглухо зависає одразу після `ServerHello`: пакети `MAB` мають розмір ~`250B`, і `PEAP` надсилає лише один сертифікат сервера (~`1200B`), тоді як `EAP-TLS` передає весь ланцюжок Server Cert + Intermediate CA (~`3,200B`). Якщо в ISE `Fragment Size` підняти до `1400B` або `Framed-MTU` дорівнює `1500B`, результуючий UDP-пакет RADIUS `1480B+` зазнає IP-фрагментації в тунелі IPsec і гине на віртуальному повторному складанні фаєрвола чи блокуванні неперших фрагментів!',
        'Передумови: виміряйте ефективний Path MTU через усі хопи WAN/VPN/CAPWAP між NAD та ISE PSN (`ping -M do -s 1372` / IOS `ping ... df-bit size ...`); перевірте в ISE `EAP-TLS` / `TEAP` `Fragment Size` (`1024–1100` байтів — безпечна база); приберіть надлишкові самопідписані Root CA з вихідних ланцюжків TLS на PSN (супліканти вже закріплюють Root CA локально!).',
        'Обмеження платформи: встановлення в ISE занадто малого `EAP-TLS Fragment Size` (`наприклад, 500 байтів`) подвоює кількість послідовних раундів `Access-Challenge` через WAN, збільшуючи затримку автентифікації; і навпаки, перевищення `1100–1200 байтів` у CAPWAP/IPsec спричиняє мовчазні втрати через `DF`/IP-фрагменти. Класичні стандартні параметри Catalyst `radius-server` (`Framed-MTU 1500`) НЕ виявляють автоматично нижчий MTU тунелю IPsec.',
        'Попередження про операційний ризик: глобальне збільшення в ISE `EAP-TLS Fragment Size` (`наприклад, до 1450 байтів`) на спільному розгортанні PAN у спробі прискорити вхід на дротовій LAN тихо зламає EAP-TLS і TEAP у всіх віддалених IPsec/FlexConnect бездротових філіях підприємства.',
        'Детермінований відкат: тримайте в ISE `Fragment Size` на рівні `1024`–`1100` байтів (або налаштовуйте окремо по `Allowed Protocols` при поділі за сайтами) і прописуйте `Framed-MTU 1250` у шаблонах філійних NAD; якщо після зміни MTU у філії виникли зависання `5440`, знизьте `Fragment Size` назад до `1024`, переконайтеся у чистих однопакетних IP кадрах `UDP/1812` у Wireshark або переведіть філійні NAD на `RadSec TCP/2083`.'
      ],
      cliTitles: [
        'Зондування Path MTU на Catalyst 9300 та тюнінг Framed-MTU у філійному тунелі',
        'Сигнатура дампа Wireshark / ISE: фрагментація рівня EAP проти зламаної IP-фрагментації'
      ],
      expected:
        'Simulated evidence: `ping ... size 1472 df-bit` зазнає невдачі через філійний тунель SD-WAN, тоді як `size 1360 df-bit` проходить `100%`; зниження `Framed-MTU` до `1250` та `EAP-TLS Fragment Size` в ISE до `1024` забезпечує чисту фрагментацію рівня EAP (`Flags=0xC0 L+M`, `IP Len=1148`) без жодного IP-фрагмента UDP.',
      comparisonTable: {
        title: 'Порівняння фрагментації рівня EAP, IP-фрагментації UDP та RadSec TCP MSS',
        headers: ['Механізм', 'Де відбувається розбиття', 'Поведінка при втратах / на Firewall', 'Рекомендований поріг у проєкті'],
        rows: [
          ['Фрагментація рівня EAP (`L`/`M`)', 'Усередині рушія EAP-TLS / TEAP в ISE', 'Кожен UDP-пакет `< Path MTU`; проходить stateful-фаєрволи', 'Задати ISE `Fragment Size = 1024-1100B`'],
          ['IP-фрагментація UDP', 'IP-стек ОС (`>1500B` або `>Tunnel MTU`)', '2-й IP-фрагмент без порту UDP; дропається фаєрволами/ACL', 'Уникати повністю через тюнінг `Framed-MTU`'],
          ['Wi-Fi CAPWAP / FlexConnect', 'Тунель AP <-> WLC CAPWAP UDP/5246', 'Додатковий заголовок CAPWAP + DTLS забирає ~60–100B MTU', 'Тримати на WLC `Framed-MTU <= 1100B` (або `1024B`)'],
          ['RadSec (`TCP/2083`)', 'Транспортна сегментація TCP (`MSS`)', 'Нульова IP/UDP фрагментація; чітко підпорядковується TCP MSS', 'Пріоритетне довгострокове рішення для філій WAN/SD-WAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Філія за IPsec VPN бездоганно автентифікує принтери по MAB, проте 100% ноутбуків EAP-TLS зависають і показують в ISE `5440 Endpoint abandoned EAP session`',
          causes: [
            'ISE PSN надіслав `Access-Challenge` розміром `1,400+ байтів` із великим ланцюжком сертифікатів, що перевищило MTU філійного тунелю IPsec `1,380B` і спричинило фрагментацію на рівні IP.',
            'Філійний фаєрвол або шлюз VPN відкинув IP-фрагмент #2 (`Fragment Offset > 0`), через що комутатор так і не отримав повний пакет `UDP/1812`.'
          ],
          resolution: [
            'Запустіть `ping <psn-ip> size 1400 df-bit` з філійного комутатора для визначення точного MTU тунелю, встановіть в ISE `EAP-TLS Fragment Size` рівним `1024` (та `radius-server attribute 12 default 1200`) або розгорніть RadSec `TCP/2083`.'
          ]
        },
        {
          symptom:
            'Після заміни 2-рівневого PKI на глибший 3-рівневий CA або додавання 4096-бітних сертифікатів RSA час автентифікації 802.1X у філіях різко зростає і бездротові клієнти обриваються',
          causes: [
            'Більші ланцюжки сертифікатів майже подвоїли кількість послідовних раундів `Fragment` EAP-TLS на високозатримкових лінках, перевищивши ліміти `supp-timeout` або `reauth`.'
          ],
          resolution: [
            'Використовуйте компактні сертифікати `ECDSA P-256` або `RSA 2048` без включення зайвого Root CA в ланцюжок TLS, увімкніть `EAP-TLS Session Resumption` та налаштуйте `dot1x timeout supp-timeout 10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому stateful-фаєрволи зазвичай пропускають перший фрагмент `1,500-байтного` RADIUS `Access-Challenge`, але тихо відкидають другий фрагмент?',
          a: 'При UDP/IP-фрагментації лише Fragment 1 (`Offset=0`) містить 8-байтний заголовок UDP (`SrcPort 1812`, `DstPort ...`). Fragment 2 (`Offset=1480`) містить лише сирі байти даних без заголовка L4-порту, тому stateless ACL із дозволом `udp eq 1812` або суворі політики фаєрвола проти фрагментів тихо відкидають Fragment 2 — змушуючи комутатор нескінченно чекати на повну датаграму UDP.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть різницю в поведінці прапорців `L` та `M` у пакеті `Access-Challenge` протоколу `EAP-TLS`.',
          a: 'Коли ISE фрагментує велике повідомлення TLS-рукостискання на рівні EAP, **перший** фрагмент встановлює обидва біти: `L=1` (включено `TLS Message Length`, повідомляючи супліканту повний розмір для буфера) та `M=1` (далі є `More Fragments`). Проміжні фрагменти ставлять `M=1` (`L=0`), а фінальний фрагмент скидає обидва прапорці `L=0` і `M=0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому зміна `Framed-MTU` на `1200` на комутаторі Catalyst усуває втрати EAP-TLS у філії без зменшення MTU Ethernet-інтерфейсу нижче `1500`?',
          a: 'RADIUS `Framed-MTU (Attr 12)` — це підказка контрольної площини всередині `Access-Request`, яка вказує ISE PSN максимальний розмір пакета EAP для відправки (`1200B`), змушуючи ISE акуратно розбивати сертифікати TLS на менші фрагменти рівня EAP, залишаючи кадри даних користувача в Ethernet на рівні повних `1500B` (або `9000B`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому розгортання `RadSec (TCP/2083)` усуває проблеми з MTU/фрагментацією RADIUS навіть через складні тунелі SD-WAN із подвійною інкапсуляцією?',
          a: 'RadSec інкапсулює RADIUS усередину TLS-потоку TCP, керованого стандартним обмеженням `MSS` (`Maximum Segment Size`) та PMTUD. Великі обміни сертифікатами EAP-TLS обсягом `3–4 KB` чисто сегментуються на коректні нефрагментовані TCP-сегменти без залежності від крихкої IP-фрагментації UDP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення втрат IP-фрагментованого RADIUS та виправлення через Framed-MTU / фрагментацію EAP',
        objectives: [
          'Виміряти фактичний Path MTU з бітом DF через філійний канал GRE/IPsec.',
          'Порівняти IP-фрагменти UDP у Wireshark із чистою фрагментацією рівня EAP `L/M`.'
        ],
        steps: [
          'Змоделюйте MTU тунелю WAN `1360B` між філійним комутатором Catalyst і ISE PSN.',
          'Протестуйте `ping ... size 1472 df-bit` проти `size 1330 df-bit` із `Loopback0` комутатора, підтвердивши обмеження траси.',
          'Налаштуйте `Framed-MTU` / ISE `EAP-TLS Fragment Size` на `1024`, виконайте вхід EAP-TLS і переконайтеся у Wireshark у повній відсутності IP-фрагментів (`IP Flags: Donʼt fragment` / один пакет на фрагмент EAP).'
        ]
      }
    },
    {
      title: 'Fragmentacja RADIUS / EAP, czarne dziury Path MTU, łańcuchy certyfikatów TLS oraz strojenie Framed-MTU',
      designBrief:
        'Diagnozuj i eliminuj ciche zacięcia EAP-TLS/TEAP w sieciach IPsec/GRE/SD-WAN/CAPWAP poprzez oddzielenie fragmentacji aplikacji EAP (flagi L/M) od fragmentacji IP datagramów UDP i strojenie Framed-MTU.',
      overview:
        'Jedna z najbardziej podstępnych awarii produkcyjnych NAC dotyka WYŁĄCZNIE końcówki z certyfikatami `EAP-TLS` i `TEAP` w zdalnych oddziałach SD-WAN/IPsec, podczas gdy `MAB` i `PEAP` działają bezbłędnie. Dlaczego? Ponieważ łańcuchy certyfikatów X.509 (certyfikat serwera ISE + wystawiający Sub-CA + Root CA, łącznie `2,800–4,500 bajtów`) przekraczają zarówno `1500B` Ethernetu, jak i MTU szyfrowanych tuneli `1360–1420B`. Jeśli nie dopasujesz **fragmentacji warstwy EAP** (`Framed-MTU` / ISE `EAP-TLS Fragment Size`) czysto poniżej Path MTU trasy, pakiety `UDP/1812` ulegają fragmentacji IP i są po cichu zrzucane przez zapory oddziałowe lub routery z bitem DF.',
      keyConcepts: [
        {
          term: 'Dwie niezależne warstwy fragmentacji: warstwa EAP vs warstwa IP/UDP',
          detail:
            'W **fragmentacji warstwy EAP** ISE dzieli duży ładunek uścisku dłoni TLS na wiele kolejnych małych pakietów RADIUS `Access-Challenge` (`EAP-TLS Flags: L=Length, M=More Fragments`), z których każdy mieści się w pojedynczym niepofragmentowanym pakiecie IP. W **fragmentacji warstwy IP** jeden przerośnięty datagram `UDP/1812` jest cięty na `IP Fragment 1 (port UDP 1812)` + `IP Fragment 2 (BRAK nagłówka UDP!)`, który zapory stanowe i listy ACL w WAN rutynowo zrzucają!'
        },
        {
          term: 'RADIUS `Framed-MTU (Attr 12)` vs ISE `EAP-TLS Fragment Size`',
          detail:
            'Przełącznik/WLC opcjonalnie sygnalizuje `Framed-MTU (Attr 12)` (np. `1300`) w `Access-Request`, podczas gdy ISE wymusza skonfigurowany `EAP-TLS Fragment Size` (w `Allowed Protocols` / `System Settings`, domyślnie często `1100` bajtów; starsze Cisco WLC/CAPWAP FlexConnect często wymagają `<= 1024–1100` bajtów!). ISE stosuje **mniejszą** z wartości `Framed-MTU` oraz własnego progu fragmentacji.'
        },
        {
          term: 'Rozrost łańcucha certyfikatów (`Root + Sub-CA + Server + AIA/CRL bloat`)',
          detail:
            'Wysyłanie zbędnych certyfikatów Root CA w serwerowym łańcuchu TLS, stosowanie `4096-bit RSA` w 3-poziomowym CA lub upychanie 5 długich adresów CRL rozdyma komunikat `Certificate` do `4–6 KB`, mnożąc rundy EAP przez WAN i wypychając pojedyncze pakiety UDP ponad Path MTU przy zbyt wysokim progu fragmentacji.'
        },
        {
          term: 'Matematyka narzutu oddziałowego SD-WAN / IPsec / CAPWAP',
          detail:
            'Standardowy underlay WAN `1500B` pomniejszony o enkapsulację IPsec/ESP/NAT-T/SD-WAN pozostawia ~`1360–1410B` wewnętrznego IP MTU. Dodanie `20B` IP + `8B` UDP + `~100B` nagłówków/par AV RADIUS oznacza, że każdy fragment EAP powyżej `~1200B` wywoła fragmentację IP w tunelu oddziału! Obniżenie `EAP-TLS Fragment Size` do `1024` (i `radius-server attribute 12` / `Framed-MTU` na przełączniku do `1200–1300`) utrzymuje każdy pakiet RADIUS w całości.'
        },
        {
          term: 'Dlaczego RadSec (`TCP/2083`) całkowicie eliminuje straty fragmentacji UDP',
          detail:
            'Ponieważ RadSec używa TCP, segmenty TLS naturalnie przestrzegają TCP MSS (`~1340B` po `ip tcp adjust-mss`) — dzięki czemu zapory w oddziałach nigdy nie widzą drugiego fragmentu UDP pozbawionego nagłówków portów L4.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: prześledź pakiet po pakiecie, dlaczego `MAB` i `PEAP` działają przez tunel IPsec oddziału z MTU `1380B`, podczas gdy `EAP-TLS` zawiesza się na stałe tuż po `ServerHello`: pakiety `MAB` mają ~`250B`, a `PEAP` wysyła tylko jeden certyfikat serwera (~`1200B`), natomiast `EAP-TLS` wysyła cały łańcuch Server Cert + Intermediate CA (~`3,200B`). Jeśli w ISE `Fragment Size` podniesiono do `1400B` lub `Framed-MTU` wynosi `1500B`, wynikowy pakiet UDP RADIUS `1480B+` ulega fragmentacji IP w tunelu IPsec i ginie na wirtualnym składaniu w zaporze albo zrzucaniu fragmentów innych niż pierwszy!',
        'Warunki wstępne: oblicz rzeczywiste Path MTU przez wszystkie przeskoki WAN/VPN/CAPWAP między NAD a węzłami ISE PSN (`ping -M do -s 1372` / IOS `ping ... df-bit size ...`); zweryfikuj wartość `EAP-TLS` / `TEAP` `Fragment Size` w ISE (`1024–1100` bajtów jako bezpieczna baza); usuń nadmiarowe samopodpisane Root CA z wychodzących łańcuchów TLS węzła PSN (suplikanci już przypinają Root CA lokalnie!).',
        'Ograniczenia platformy: ustawienie w ISE zbyt małego `EAP-TLS Fragment Size` (`np. 500 bajtów`) podwaja liczbę szeregowych rund `Access-Challenge` przez WAN, wydłużając czas uwierzytelniania; z kolei przekroczenie `1100–1200 bajtów` w CAPWAP/IPsec wywołuje ciche zrzuty `DF`/fragmentów IP. Domyślne ustawienia `radius-server` na Catalyst (`Framed-MTU 1500`) NIE wykrywają automatycznie MTU tunelu IPsec dalej na trasie.',
        'Ostrzeżenie o ryzyku operacyjnym: globalne podniesienie w ISE `EAP-TLS Fragment Size` (`np. do 1450 bajtów`) we współdzielonym klastrze PAN w celu przyspieszenia logowań w przewodowym LAN po cichu psuje EAP-TLS i TEAP we wszystkich zdalnych oddziałach IPsec oraz bezprzewodowych FlexConnect w całym przedsiębiorstwie.',
        'Deterministyczny rollback: utrzymuj `Fragment Size` w ISE na poziomie `1024`–`1100` bajtów (lub reguluj osobno per `Allowed Protocols` przy rozdziale lokalizacyjnym) i ustaw `Framed-MTU 1250` w szablonach NAD oddziałów; jeśli oddział zacznie zgłaszać zacięcia EAP `5440` po zmianie MTU, przywróć `Fragment Size` do `1024`, potwierdź w Wireshark czyste jednopakietowe ramki `UDP/1812` lub zmigruj oddziałowe NAD na `RadSec TCP/2083`.'
      ],
      cliTitles: [
        'Badanie Path MTU na Catalyst 9300 oraz strojenie Framed-MTU w tunelu oddziałowym',
        'Sygnatura zrzutu Wireshark / ISE: fragmentacja warstwy EAP vs uszkodzona fragmentacja IP'
      ],
      expected:
        'Simulated evidence: `ping ... size 1472 df-bit` zawodzi w tunelu SD-WAN oddziału, podczas gdy `size 1360 df-bit` przechodzi w `100%`; ustawienie `Framed-MTU` na `1250` oraz `EAP-TLS Fragment Size` w ISE na `1024` wymusza czystą fragmentację warstwy EAP (`Flags=0xC0 L+M`, `IP Len=1148`) bez ani jednego fragmentu IP pakietów UDP.',
      comparisonTable: {
        title: 'Fragmentacja warstwy EAP vs fragmentacja IP UDP vs RadSec TCP MSS',
        headers: ['Mechanizm', 'Miejsce podziału pakietu', 'Straty pakietów / zachowanie zapory', 'Zalecany próg projektowy'],
        rows: [
          ['Fragmentacja warstwy EAP (`L`/`M`)', 'Wewnątrz silnika EAP-TLS / TEAP w ISE', 'Każdy pakiet UDP `< Path MTU`; przechodzi zapory stanowe', 'Ustaw w ISE `Fragment Size = 1024-1100B`'],
          ['Fragmentacja IP datagramów UDP', 'Stos IP systemu (`>1500B` lub `>Tunnel MTU`)', '2. fragment IP nie ma portu UDP; odrzucany przez zapory/ACL', 'Eliminuj całkowicie przez strojenie `Framed-MTU`'],
          ['Wi-Fi CAPWAP / FlexConnect', 'Tunel AP <-> WLC CAPWAP UDP/5246', 'Dodatkowy nagłówek CAPWAP + DTLS zabiera ~60–100B MTU', 'Trzymaj na WLC `Framed-MTU <= 1100B` (lub `1024B`)'],
          ['RadSec (`TCP/2083`)', 'Segmentacja transportowa TCP (`MSS`)', 'Zero fragmentacji IP/UDP; ściśle przestrzega TCP MSS', 'Preferowane docelowe rozwiązanie dla oddziałów WAN/SD-WAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Oddział za IPsec VPN poprawnie uwierzytelnia drukarki po MAB, lecz 100% laptopów EAP-TLS zawiesza się, pokazując w ISE `5440 Endpoint abandoned EAP session`',
          causes: [
            'ISE PSN wysłał `Access-Challenge` o rozmiarze `1,400+ bajtów` zawierający duży łańcuch certyfikatów, który przekroczył MTU `1,380B` tunelu IPsec oddziału i uległ fragmentacji w warstwie IP.',
            'Zapora oddziału lub brama VPN zrzuciła fragment IP #2 (`Fragment Offset > 0`), przez co przełącznik nigdy nie skompletował całego pakietu `UDP/1812`.'
          ],
          resolution: [
            'Uruchom `ping <psn-ip> size 1400 df-bit` z przełącznika oddziałowego, aby znaleźć dokładne MTU tunelu, ustaw w ISE `EAP-TLS Fragment Size` na `1024` (oraz `radius-server attribute 12 default 1200`) lub wdróż RadSec `TCP/2083`.'
          ]
        },
        {
          symptom:
            'Po zastąpieniu 2-poziomowego PKI głębszym 3-poziomowym CA lub dodaniu certyfikatów 4096-bit RSA czasy logowań 802.1X w oddziałach gwałtownie rosną i klienci Wi-Fi odpadają',
          causes: [
            'Większe łańcuchy certyfikatów niemal podwoiły liczbę sekwencyjnych rund `Fragment` EAP-TLS na łączach o wysokim RTT, przekraczając limity `supp-timeout` lub `reauth`.'
          ],
          resolution: [
            'Stosuj zwarte certyfikaty `ECDSA P-256` lub `RSA 2048` bez osadzania nadmiarowego Root CA w łańcuchu TLS, włącz `EAP-TLS Session Resumption` oraz ustaw `dot1x timeout supp-timeout 10`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zapory stanowe często przepuszczają pierwszy fragment `1,500-bajtowego` RADIUS `Access-Challenge`, a po cichu zrzucają drugi fragment?',
          a: 'Przy fragmentacji UDP/IP wyłącznie Fragment 1 (`Offset=0`) zawiera 8-bajtowy nagłówek UDP (`SrcPort 1812`, `DstPort ...`). Fragment 2 (`Offset=1480`) zawiera już tylko surowe bajty danych bez nagłówka portu L4, więc bezstanowe listy ACL wpuszczające `udp eq 1812` lub restrykcyjne polityki antyfragmentacyjne zapór po cichu odrzucają Fragment 2 — zmuszając przełącznik do bezowocnego czekania na kompletny datagram UDP.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij różnicę w zachowaniu flag `L` oraz `M` w pakiecie `Access-Challenge` protokołu `EAP-TLS`.',
          a: 'Gdy ISE fragmentuje duży komunikat uścisku TLS w warstwie EAP, **pierwszy** fragment ustawia obie flagi: `L=1` (dołączono `TLS Message Length`, informując suplikanta o łącznej liczbie bajtów do złożenia) oraz `M=1` (nastąpią `More Fragments`). Pośrednie fragmenty ustawiają `M=1` (`L=0`), a końcowy fragment zeruje obie flagi `L=0` i `M=0`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zmiana `Framed-MTU` na `1200` na przełączniku Catalyst rozwiązuje zrywanie EAP-TLS w oddziale bez zmniejszania MTU interfejsu Ethernet poniżej `1500`?',
          a: 'RADIUS `Framed-MTU (Attr 12)` jest wskazówką płaszczyzny sterowania wewnątrz `Access-Request`, informującą ISE PSN o maksymalnym dopuszczalnym rozmiarze pakietu EAP (`1200B`), co zmusza ISE do czystego podziału certyfikatów TLS na mniejsze fragmenty warstwy EAP przy zachowaniu pełnych ramek Ethernet `1500B` (lub `9000B`) w płaszczyźnie danych użytkowników.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wdrożenie `RadSec (TCP/2083)` eliminuje błędy MTU/fragmentacji RADIUS nawet przez złożone podwójnie kapsułkowane tunele SD-WAN?',
          a: 'RadSec zamyka RADIUS wewnątrz strumienia TLS opartego na TCP, regulowanego standardowym dopasowaniem `MSS` (`Maximum Segment Size`) i PMTUD. Duże `3–4 KB` wymiany certyfikatów EAP-TLS są czysto dzielone na poprawne niepofragmentowane segmenty TCP bez polegania na zawodnej fragmentacji IP dla UDP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie strat pofragmentowanego IP RADIUS i naprawa przez Framed-MTU / fragmentację EAP',
        objectives: [
          'Zmierzyć rzeczywiste Path MTU z bitem DF na łączu oddziałowym GRE/IPsec.',
          'Porównać fragmenty IP pakietów UDP w Wireshark z czystymi fragmentami warstwy EAP `L/M`.'
        ],
        steps: [
          'Zasymuluj MTU tunelu WAN `1360B` między przełącznikiem Catalyst w oddziale a ISE PSN.',
          'Przetestuj `ping ... size 1472 df-bit` vs `size 1330 df-bit` z `Loopback0` przełącznika, potwierdzając limit ścieżki.',
          'Ustaw `Framed-MTU` / `EAP-TLS Fragment Size` w ISE na `1024`, wyzwól logowanie EAP-TLS i potwierdź w Wireshark zero fragmentów warstwy IP (`IP Flags: Don’t fragment` / jeden pakiet na fragment EAP).'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 19. nac-identity-stores-ad-entra-ldap
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-identity-stores-ad-entra-ldap',
    {
      title: 'Сховища ідентичностей ISE 3.4: Multi-Forest Active Directory, Entra ID (Azure AD), LDAPS та ID Sequences',
      designBrief:
        'Проєктуйте розвʼязання ідентичностей у багатолісовому Active Directory, хмарному Microsoft Entra ID (Graph/REST/SAML), сховищах LDAPS/ODBC та Identity Source Sequences без пасток наскрізного перебору.',
      overview:
        'Кожне рішення авторизації Cisco ISE спирається на отримання атрибутів ідентичності та членства у групах із авторитетних каталогів — проте сучасні підприємства рідко експлуатують лише один чистий ліс Active Directory. Злиття компаній породжують багатолісові домени AD, cloud-first ініціативи розгортають ноутбуки **Microsoft Entra-joined (без AD)**, які взагалі не мають обʼєктів компʼютерів на землі, а команди Linux/IoT тримають сервісні облікові записи в **LDAPS (`TCP/636`)** або SQL/ODBC. Помилки в **Identity Source Sequences** (`Treat as if user was not found` проти fall-through) чи правах приєднання до AD мовчки ламають автентифікацію або відкривають дірки підміни між каталогами.',
      keyConcepts: [
        {
          term: 'Архітектура приєднання до Active Directory (окреме приєднання PSN та найменші привілеї)',
          detail:
            'Кожен ISE PSN незалежно приєднується до домену AD (створюючи власний обліковий запис машини через Kerberos/RPC/LDAP) за допомогою тимчасового облікового запису — ISE НІКОЛИ не зберігає паролі Domain Admin постійно! Важливо: у сайті AD потрібні `Writable` контролери домену для первинного вступу та ротації пароля машини (уникайте спрямування ISE виключно на `RODC` без резерву на записуваний DC).'
        },
        {
          term: 'Багатолісовий AD: транзитивні довіри проти кількох точок приєднання AD',
          detail:
            'ISE 3.x підтримує приєднання до `50` окремих точок AD (для недовірених поглинених лісів) АБО вступ до головного домену-хабу з обходом двосторонніх довір лісів (`Enable Trust`). Обережно: обхід зламаних або закритих фаєрволом односторонніх довір викликає затримки RPC-запитів понад `30s+` — для ізольованих лісів надавайте перевагу прямим точкам приєднання.'
        },
        {
          term: 'Інтеграція Microsoft Entra ID в ISE 3.3/3.4 (хмарні ноутбуки та SAML/REST)',
          detail:
            'Ноутбуки Entra-joined (`Azure AD Joined`, без гібрида) НЕ МАЮТЬ **обʼєкта компʼютера в локальному AD**! ISE 3.3/3.4 підтримує нативну інтеграцію з **Microsoft Entra ID** через `REST Identity Store` / Microsoft Graph API (перевіряючи атрибути груп користувачів і пристроїв, відповідність `Intune` MDM та `OAuth` / `SAML 2.0` для порталів Guest/Sponsor/BYOD) у поєднанні із сертифікатами `EAP-TLS` Intune SCEP.'
        },
        {
          term: 'Універсальні сховища `LDAPS (TCP/636)` та `ODBC`',
          detail:
            'Застосовуються для зовнішніх до AD каталогів OpenLDAP, FreeIPA або баз даних IoT. Критичне обмеження: звичайний LDAP підтримує привʼязку за паролем (`PAP`/`PEAP-GTC`) і пошук атрибутів/груп (`CAP` + `EAP-TLS`), проте НЕ МОЖЕ автентифікувати `PEAP-MSCHAPv2`, якщо відсутні NTLM/Netlogon AD чи нестандартні відкриті/NT-хешовані атрибути.'
        },
        {
          term: 'Identity Source Sequences та логіка `Break on User Not Found`',
          detail:
            '`Identity Source Sequence` опитує сховища зверху вниз (`CAP_AD -> AD_CORP -> Internal_Users`). Розуміння параметра `Do not access other stores / Treat as if user was not found` визначає, чи невірний пароль у Сховищі 1 перейде далі до Сховища 2 (загроза перебору `Wait/Retry`!), чи негайно перерветься, коли користувач ІСНУЄ в Сховищі 1.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: чітко опишіть, як `EAP-TLS` автентифікує чисті Entra-ноутбуки навіть за відсутності локального обʼєкта AD: Intune розгортає сертифікат пристрою `EAP-TLS`, що містить Intune Device ID (`DeviceId`) в SAN/CN; ISE довіряє Root/Sub-CA, перевіряє сертифікат через OCSP/CRL і звертається до конектора **Entra ID / Intune MDM REST** (замість AD!), щоб отримати стан відповідності пристрою (`Compliant=True`) та групи безпеки Entra перед наданням корпоративного `SGT`!',
        'Передумови: відкрийте обовʼязкові порти AD між кожним ISE PSN і регіональними DC (`UDP/TCP 88` Kerberos, `389/3268` LDAP/GC, `445` SMB, `135` + динамічний RPC `49152-65535`, `53` DNS, `123` NTP); імпортуйте сертифікати LDAP/Entra CA у `Trusted Certificates`; зареєструйте ISE Enterprise App у Microsoft Entra ID з мінімальними правами читання Graph API.',
        'Обмеження платформи: запити `Machine/User Group` в AD ненадовго кешуються, але опитування неіндексованих користувацьких атрибутів AD або обхід повільних порушених довір лісів затягує `AD Lookup Time` понад `2,000 мс`; ISE обмежує кількість точок приєднання AD (`50` доменів) і вимагає ретельного відбору груп `Groups` при імпорті в ISE (`Імпортуйте ЛИШЕ NAC-групи безпеки`, ніколи не завантажуйте `100,000` списків розсилки!).',
        'Попередження про операційний ризик: позначення `Continue to next store in sequence` при помилках автентифікації (`Bad Password`) дозволяє зловмисникам зондувати внутрішні акаунти ISE після відмови в AD або блокує доменні акаунти (`BadPwdCount`), якщо кілька резервних Identity Stores повторно надсилають хибний пароль; так само підмережі лише з `RODC` без доступності записуваного DC зривають 30-денну ротацію пароля машини ISE в AD.',
        'Детермінований відкат: тримайте резервні `Identity Source Sequences` модульними (`SEQ_CORP_EAPTLS`, `SEQ_ENTRA_CLOUD`); якщо ротація облікових даних Entra ID Graph API або зміна довіри AD зірве автентифікацію, перемкніть сховище `Authentication Policy` ураженого Policy Set назад на перевірене локальне сховище `AD_CORP` / `CAP_CORP` на час перевірки через ISE `AD Diagnostic Tool` та `REST ID Store Test`.'
      ],
      cliTitles: [
        'Перевірка приєднання до Active Directory, Kerberos та діагностика в ISE 3.4',
        'Модель політики ISE 3.4 для хмарних Entra ID EAP-TLS та відповідності Intune'
      ],
      expected:
        'Simulated evidence: `nslookup -type=srv` розвʼязує `_kerberos._tcp.corp.example` на `dc01.corp.example`, AD Diagnostic Tool успішно проходить перевірку TGT + Global Catalog за `4 мс`, а `SEQ_CORP_HYBRID` чисто спрямовує чисті Entra-пристрої за умовою `ENTRA_ID:DeviceCompliance == Compliant` без потреби в локальних компʼютерних акаунтах AD.',
      comparisonTable: {
        title: 'Матриця можливостей зовнішніх сховищ ідентичностей у Cisco ISE 3.4',
        headers: ['Тип сховища ідентичностей', 'Підтримувані протоколи', 'Підтримка хмарних / не-AD хостів', 'Ключова інженерна вимога'],
        rows: [
          ['Active Directory (`AD Join`)', '`EAP-TLS`, `TEAP`, `PEAP-MSCHAPv2`, `PAP`', 'Лише On-prem / Hybrid AD', 'Приєднання кожного PSN, доступність записуваного DC у сайті, DNS SRV'],
          ['Microsoft Entra ID (Graph/SAML)', '`EAP-TLS` (з Intune), портали `SAML`, `REST`', 'Повна нативна підтримка Entra-only ноутбуків і користувачів', 'Секрети/сертифікати реєстрації App + вихідний `TCP/443`'],
          ['Універсальний `LDAPS (TCP/636)`', '`EAP-TLS` (CAP), `PAP`, `PEAP-GTC`', 'OpenLDAP / FreeIPA / не-AD каталоги', 'Не може виконувати `PEAP-MSCHAPv2` без NTLM-хешу'],
          ['SQL база `ODBC`', '`PAP` / кастомна auth та збагачення атрибутів', 'Спеціалізовані БД IoT / додатків', 'SQL views лише для читання та TLS-зʼєднання з БД']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Хмарні ноутбуки Entra-ID Cloud-Only із валідними сертифікатами Intune SCEP не проходять 802.1X в ISE Live Logs із кодом `22056 Subject not found in the applicable identity store`',
          causes: [
            '`Certificate Authentication Profile` (`CAP`) посилався виключно на локальний `Active Directory`, де зовсім немає компʼютерних обʼєктів для пристроїв Entra-only.',
            'Або `Identity Source Sequence` не перейшов далі, коли AD повернув `User Not Found`.'
          ],
          resolution: [
            'Налаштуйте інтеграцію ISE 3.4 `Entra ID` / `MDM Intune` (`REST Identity Store` / конектор `MDM`), задайте в `CAP` оцінку атрибутів сертифіката (`SAN`/`CN`) або вимкніть пошук у AD та перевіряйте `ENTRA_ID` / `MDM:ComplianceStatus` у правилах авторизації.'
          ]
        },
        {
          symptom:
            'Один із вузлів PSN раптово перестає автентифікувати користувачів AD (`24432 Kerberos error: Pre-authentication failed` / `Client not found in Kerberos database`) після 30+ днів аптайму',
          causes: [
            'Обліковий запис машини PSN не зміг виконати автоматичну 30-денну ротацію пароля в AD через заблоковані порти `TCP/445`/`TCP/135`/динамічний RPC або вказівку лише на Read-Only Domain Controller (`RODC`).'
          ],
          resolution: [
            'Перевірте двосторонній доступ Kerberos + RPC до Writable Domain Controller, виконайте `Leave` та `Rejoin` на цьому конкретному PSN у `Administration > Identity Management > Active Directory` і запустіть `AD Diagnostic Tool`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому організація, що розгортає ноутбуки Windows 11 виключно в `Entra-ID` (Azure AD Joined, нуль локального AD), НЕ може просто перевикористати стару політику ISE `CAP -> Active Directory` для машин?',
          a: 'Ноутбуки Entra-only не мають обʼєкта компʼютера в локальному Active Directory, тому запити ISE `CAP` до `AD_CORP` миттєво повертають `22056 Subject not found`. Архітектори мають або зіставити сертифікат з REST-атрибутами Microsoft Entra ID / Intune MDM в ISE 3.4 (`DeviceId` / `Compliance`), або прибрати залежність CAP від сховища ідентичностей AD, автентифікуючи суворо за довіреним PKI + OCSP + статусом MDM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `Identity Source Sequence` в ISE НІКОЛИ не повинен трактувати явну помилку `Invalid Credentials / Access Denied` так само, як `User Not Found`?',
          a: 'Якщо `Access Denied` запускає перехід до другого сховища (`AD_Forest_B` чи `Internal_Users`), зловмисник, перебираючи паролі заблокованого чи вимкненого акаунта AD, викликає повторні запити по наступних каталогах — а якщо таке саме імʼя існує в неконтрольованому резерві `Internal_Users`, виникає небезпечний обхід автентифікації.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому універсальний `LDAPS (TCP/636)` може перевіряти акаунти для `EAP-TLS` (`CAP`) і `PEAP-GTC`, але повністю не працює з `PEAP-MSCHAPv2`?',
          a: '`MSCHAPv2` вимагає перевірки виклик-відповідь, обчисленої над несоленим NT-хешем пароля `MD4` через Microsoft Netlogon/Winbind RPC (`AD Join`). Стандартні bind-запити `LDAPS` приймають лише відкритий пароль (`Simple Bind`) і ніколи не видають сирих хешів паролів для валідації MSCHAPv2.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому адміністратор ISE повинен імпортувати в налаштування Active Directory ЛИШЕ цільові групи безпеки, потрібні для NAC, замість натискання `Select All` на лісі підприємства з 50,000 груп?',
          a: 'Імпорт десятків тисяч списків розсилки та вкладених не-NAC груп роздуває базу політик Oracle, гальмує реплікацію з PAN на PSN і підвищує затримку памʼяті та запитів при кожній оцінці `AD Group` у правилах авторизації.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка багатосховищних Identity Source Sequences та здоровʼя діагностики AD',
        objectives: [
          'Перевірити DNS SRV, NTP та справність Kerberos TGT через ISE `AD Diagnostic Tool`.',
          'Протестувати сувору поведінку `Break on User Not Found` проти переходу при `Invalid Password`.'
        ],
        steps: [
          'Перевірте записи DNS SRV `_kerberos._tcp` та `_ldap._tcp` із CLI PSN (`nslookup -type=srv`).',
          'Імпортуйте лише цільові NAC-групи безпеки (`Corp_Laptops`, `NetOps_Admins`) в ISE `Active Directory > Groups` та запустіть діагностику `Test User`.',
          'Побудуйте двоетапний `Identity Source Sequence` (`AD_CORP` -> `Internal_Users`), переконайтеся, що неіснуючі тестові користувачі переходять далі, а хибні паролі AD зупиняються негайно на Сховищі 1.'
        ]
      }
    },
    {
      title: 'Magazyny tożsamości ISE 3.4: wielolasowy Active Directory, Entra ID (Azure AD), LDAPS i ID Sequences',
      designBrief:
        'Projektuj rozwiązywanie tożsamości przez wielolasowe połączenia Active Directory, chmurowy Microsoft Entra ID (Graph/REST/SAML), magazyny LDAPS/ODBC oraz Identity Source Sequences bez pułapek kaskadowego przechodzenia.',
      overview:
        'Każda decyzja autoryzacji Cisco ISE polega na pobraniu atrybutów tożsamości i przynależności do grup z autorytatywnych katalogów — lecz współczesne przedsiębiorstwa rzadko utrzymują jeden czysty las Active Directory. Fuzje tworzą wielolasowe domeny AD, strategie cloud-first wdrażają laptopy **Microsoft Entra-joined (bez AD)** pozbawione lokalnych obiektów komputerów, a zespoły Linux/IoT przechowują konta usługowe w **LDAPS (`TCP/636`)** lub SQL/ODBC. Błędna konfiguracja **Identity Source Sequences** (`Treat as if user was not found` vs fall-through) lub uprawnień dołączania do AD po cichu psuje uwierzytelnianie albo otwiera luki podszywania między katalogami.',
      keyConcepts: [
        {
          term: 'Architektura dołączania do Active Directory (dołączenie per PSN i najmniejsze uprawnienia)',
          detail:
            'Każdy ISE PSN niezależnie dołącza do domeny AD (tworząc własne konto maszyny przez Kerberos/RPC/LDAP) z użyciem tymczasowych poświadczeń — ISE NIGDY nie przechowuje na stałe haseł Domain Admin! Uwaga: w lokacji AD wymagane są kontrolery `Writable` do wstępnego dołączenia i rotacji hasła maszyny (unikaj kierowania ISE wyłącznie na `RODC` bez zapasu zapisywalnego DC).'
        },
        {
          term: 'Wielolasowy AD: relacje zaufania przechodniego vs wiele punktów dołączenia AD',
          detail:
            'ISE 3.x wspiera dołączenie do `50` osobnych punktów AD (dla niezaufanych przejętych lasów) LUB dołączenie do głównej domeny hub i przechodzenie dwukierunkowych relacji zaufania lasów (`Enable Trust`). Uwaga: przechodzenie uszkodzonych lub wyciętych przez zaporę jednokierunkowych relacji zaufania powoduje ponad `30s+` przestoje zapytań RPC — dla izolowanych lasów preferuj bezpośrednie punkty dołączenia.'
        },
        {
          term: 'Integracja Microsoft Entra ID w ISE 3.3/3.4 (laptopy czysto chmurowe i SAML/REST)',
          detail:
            'Laptopy Entra-joined (`Azure AD Joined`, niehybrydowe) NIE POSIADAJĄ **obiektu komputera w lokalnym AD**! ISE 3.3/3.4 natywnie integruje się z **Microsoft Entra ID** przez `REST Identity Store` / Microsoft Graph API (walidując atrybuty grup użytkowników i urządzeń, zgodność `Intune` MDM oraz `OAuth` / `SAML 2.0` dla portali Guest/Sponsor/BYOD), w parze z certyfikatami `EAP-TLS` Intune SCEP.'
        },
        {
          term: 'Ogólne magazyny `LDAPS (TCP/636)` oraz `ODBC`',
          detail:
            'Wykorzystywane dla niezależnych od AD katalogów OpenLDAP, FreeIPA lub baz IoT. Kluczowe ograniczenie: ogólny LDAP obsługuje uwierzytelnianie hasłem (`PAP`/`PEAP-GTC`) oraz wyszukiwanie atrybutów/grup (`CAP` + `EAP-TLS`), ale NIE MOŻE uwierzytelniać `PEAP-MSCHAPv2`, chyba że dostępny jest AD NTLM/Netlogon lub niestandardowe atrybuty z jawnym hasłem/skrótem NT.'
        },
        {
          term: 'Identity Source Sequences i logika `Break on User Not Found`',
          detail:
            '`Identity Source Sequence` przeszukuje magazyny od góry do dołu (`CAP_AD -> AD_CORP -> Internal_Users`). Zrozumienie opcji `Do not access other stores / Treat as if user was not found` decyduje o tym, czy błędne hasło w Magazynie 1 przejdzie do Magazynu 2 (ryzyko brute-force `Wait/Retry`!), czy zostanie natychmiast odrzucone, gdy użytkownik ISTNIEJE w Magazynie 1.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: jasno wytłumacz, jak `EAP-TLS` czysto uwierzytelnia laptopy Entra-only mimo braku obiektu w lokalnym AD: Intune dostarcza certyfikat urządzenia `EAP-TLS` niosący Intune Device ID (`DeviceId`) w SAN/CN; ISE ufa Root/Sub-CA, weryfikuje certyfikat przez OCSP/CRL i odpytuje łącznik **Entra ID / Intune MDM REST** (zamiast AD!), by pobrać stan zgodności urządzenia (`Compliant=True`) oraz grupy zabezpieczeń Entra przed nadaniem firmowego `SGT`!',
        'Warunki wstępne: otwórz wymagane porty AD między każdym ISE PSN a regionalnymi kontrolerami DC (`UDP/TCP 88` Kerberos, `389/3268` LDAP/GC, `445` SMB, `135` + dynamiczne RPC `49152-65535`, `53` DNS, `123` NTP); zaimportuj certyfikaty LDAP/Entra CA do `Trusted Certificates`; zarejestruj aplikację ISE Enterprise App w Microsoft Entra ID z uprawnieniami odczytu Graph API o najmniejszych przywilejach.',
        'Ograniczenia platformy: zapytania `Machine/User Group` w AD są krótko buforowane, ale odpytywanie nieindeksowanych niestandardowych atrybutów AD lub przechodzenie powolnych zepsutych zaufania lasów wydłuża `AD Lookup Time` ponad `2,000 ms`; ISE ogranicza punkty dołączenia AD (`50` domen) i wymaga starannego doboru grup `Groups` importowanych do ISE (`Importuj WYŁĄCZNIE grupy bezpieczeństwa NAC`, nigdy `100,000` list dystrybucyjnych!).',
        'Ostrzeżenie o ryzyku operacyjnym: zaznaczenie `Continue to next store in sequence` przy błędach uwierzytelniania (`Bad Password`) pozwala atakującym sondować konta wewnętrzne ISE po odrzuceniu w AD albo blokuje konta domenowe (`BadPwdCount`), jeśli kolejne zapasowe Identity Stores wielokrotnie sprawdzają złe hasło; podobnie podsieci z samym `RODC` bez dostępu do zapisywalnego DC przerywają 30-dniową rotację hasła maszyny ISE w AD.',
        'Deterministyczny rollback: utrzymuj zapasowe `Identity Source Sequences` w sposób modularny (`SEQ_CORP_EAPTLS`, `SEQ_ENTRA_CLOUD`); jeśli rotacja poświadczeń Entra ID Graph API lub zmiana zaufania AD zepsuje uwierzytelnianie, przełącz magazyn `Authentication Policy` zagrożonego Policy Set z powrotem na sprawdzony lokalny `AD_CORP` / `CAP_CORP`, testując równolegle za pomocą `AD Diagnostic Tool` i `REST ID Store Test` w ISE.'
      ],
      cliTitles: [
        'Weryfikacja dołączenia do Active Directory, Kerberos i diagnostyka w ISE 3.4',
        'Model polityki ISE 3.4 dla chmurowego Entra ID EAP-TLS i zgodności Intune'
      ],
      expected:
        'Simulated evidence: `nslookup -type=srv` rozwiązuje `_kerberos._tcp.corp.example` na `dc01.corp.example`, narzędzie AD Diagnostic Tool zalicza TGT + Global Catalog w `4 ms`, a `SEQ_CORP_HYBRID` bezbłędnie kieruje urządzenia Entra-only poprzez `ENTRA_ID:DeviceCompliance == Compliant` bez konieczności posiadania lokalnych kont komputerów AD.',
      comparisonTable: {
        title: 'Macierz możliwości zewnętrznych magazynów tożsamości w Cisco ISE 3.4',
        headers: ['Typ magazynu tożsamości', 'Wspierane protokoły', 'Wsparcie chmurowe / poza AD', 'Kluczowe wymaganie inżynierskie'],
        rows: [
          ['Active Directory (`AD Join`)', '`EAP-TLS`, `TEAP`, `PEAP-MSCHAPv2`, `PAP`', 'Tylko On-prem / Hybrid AD', 'Dołączenie per PSN, osiągalność zapisywalnego DC w lokacji, DNS SRV'],
          ['Microsoft Entra ID (Graph/SAML)', '`EAP-TLS` (z Intune), portale `SAML`, `REST`', 'Pełne natywne wsparcie laptopów i użytkowników Entra-only', 'Sekrety/certyfikaty App registration + ruch wychodzący `TCP/443`'],
          ['Ogólny `LDAPS (TCP/636)`', '`EAP-TLS` (CAP), `PAP`, `PEAP-GTC`', 'OpenLDAP / FreeIPA / katalogi poza AD', 'Nie obsłuży `PEAP-MSCHAPv2` bez skrótu NTLM'],
          ['Baza SQL `ODBC`', '`PAP` / niestandardowe auth i wzbogacanie atrybutów', 'Dedykowane bazy IoT / aplikacji', 'Widoki SQL tylko do odczytu oraz szyfrowane TLS połączenia DB']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Chmurowe laptopy Entra-ID Cloud-Only z ważnymi certyfikatami Intune SCEP nie przechodzą 802.1X w ISE Live Logs z błędem `22056 Subject not found in the applicable identity store`',
          causes: [
            '`Certificate Authentication Profile` (`CAP`) wskazywał wyłącznie na lokalny `Active Directory`, który nie zawiera żadnych obiektów komputerów dla urządzeń Entra-only.',
            'Lub `Identity Source Sequence` nie przeszedł do kolejnego kroku, gdy AD zwrócił `User Not Found`.'
          ],
          resolution: [
            'Skonfiguruj integrację ISE 3.4 `Entra ID` / `MDM Intune` (`REST Identity Store` / łącznik `MDM`), ustaw `CAP` tak, by oceniał atrybuty certyfikatu (`SAN`/`CN`) lub pomijał wyszukiwanie w AD, i odpytuj `ENTRA_ID` / `MDM:ComplianceStatus` w regułach autoryzacji.'
          ]
        },
        {
          symptom:
            'Jeden z węzłów PSN nagle przestaje uwierzytelniać użytkowników AD (`24432 Kerberos error: Pre-authentication failed` / `Client not found in Kerberos database`) po ponad 30 dniach pracy',
          causes: [
            'Konto maszyny PSN nie przeszło automatycznej 30-dniowej rotacji hasła w AD przez zablokowane porty `TCP/445`/`TCP/135`/dynamiczne RPC albo wskazanie wyłącznie na Read-Only Domain Controller (`RODC`).'
          ],
          resolution: [
            'Zweryfikuj dwukierunkowe porty Kerberos + RPC do zapisywalnego Domain Controllera, wykonaj `Leave` oraz `Rejoin` na tym konkretnym PSN w `Administration > Identity Management > Active Directory` i uruchom `AD Diagnostic Tool`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przedsiębiorstwo wdrażające laptopy Windows 11 wyłącznie w `Entra-ID` (Azure AD Joined, zero lokalnego AD) NIE może po prostu ponownie użyć starej polityki maszynowej ISE `CAP -> Active Directory`?',
          a: 'Laptopy Entra-only nie mają obiektu komputera w lokalnym Active Directory, więc odpytania ISE `CAP` wobec `AD_CORP` natychmiast zwracają `22056 Subject not found`. Architekci muszą albo zmapować certyfikat do atrybutów REST Microsoft Entra ID / Intune MDM w ISE 3.4 (`DeviceId` / `Compliance`), albo wyłączyć zależność CAP od magazynu tożsamości AD, uwierzytelniając ściśle przez zaufane PKI + OCSP + stan MDM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `Identity Source Sequence` w ISE NIGDY nie może traktować jawnego błędu `Invalid Credentials / Access Denied` tak samo jak `User Not Found`?',
          a: 'Gdy `Access Denied` wyzwala przejście do kolejnego magazynu (`AD_Forest_B` lub `Internal_Users`), atakujący zgadujący hasło zablokowanego bądź wyłączonego konta AD wywołuje ponowne próby w podrzędnych katalogach — a jeśli ten sam login widnieje w niemonitorowanym zapasie `Internal_Users`, tworzy to niebezpieczne obejście uwierzytelniania.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ogólny `LDAPS (TCP/636)` potrafi zweryfikować konta dla `EAP-TLS` (`CAP`) i `PEAP-GTC`, ale całkowicie zawodzi w `PEAP-MSCHAPv2`?',
          a: '`MSCHAPv2` wymaga weryfikacji challenge-response wyliczanej względem niesolonego skrótu hasła NT `MD4` przez Microsoft Netlogon/Winbind RPC (`AD Join`). Standardowe operacje bind `LDAPS` przyjmują wyłącznie jawne hasła (`Simple Bind`) i nigdy nie udostępniają surowych skrótów haseł do walidacji MSCHAPv2.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego administrator ISE powinien importować do konfiguracji Active Directory WYŁĄCZNIE konkretne grupy bezpieczeństwa potrzebne dla NAC, zamiast klikać `Select All` w lesie z 50,000 grup?',
          a: 'Importowanie dziesiątek tysięcy list dystrybucyjnych i zagnieżdżonych grup spoza NAC rozdyma bazę polityk Oracle, spowalnia replikację z PAN do PSN oraz zwiększa zużycie pamięci i opóźnienie zapytań przy każdym sprawdzaniu `AD Group` w regułach autoryzacji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja wielomagazynowych Identity Source Sequences i diagnostyki AD',
        objectives: [
          'Zweryfikować rekordy DNS SRV, NTP oraz kondycję Kerberos TGT w ISE `AD Diagnostic Tool`.',
          'Przetestować ścisłe zachowanie `Break on User Not Found` vs przejście przy `Invalid Password`.'
        ],
        steps: [
          'Zweryfikuj rekordy DNS SRV `_kerberos._tcp` i `_ldap._tcp` z poziomu CLI PSN (`nslookup -type=srv`).',
          'Zaimportuj wyłącznie wybrane grupy bezpieczeństwa NAC (`Corp_Laptops`, `NetOps_Admins`) w ISE `Active Directory > Groups` i wykonaj diagnostykę `Test User`.',
          'Zbuduj dwustopniowy `Identity Source Sequence` (`AD_CORP` -> `Internal_Users`), sprawdź czy nieistniejący użytkownicy testowi przechodzą dalej, a błędne hasła AD zatrzymują się natychmiast na Magazynie 1.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 20. nac-access-switch-radius-scale-tuning
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'nac-access-switch-radius-scale-tuning',
    {
      title: 'Тюнінг масштабу AAA на комутаторах доступу й WLC: шторми Reauth, шаблони інтерфейсів, Throttle та CoPP',
      designBrief:
        'Запобігайте кампусним колапсам автентифікації після відновлення живлення будівлі чи синхронізованих сплесків таймерів, налаштовуючи `radius-server throttle`, рознесений jitter реавтентифікації, шаблони інтерфейсів `IBNS 2.0` та черги CoPP на Catalyst 9000.',
      overview:
        'Кластер Cisco ISE, розрахований на штатні `200 TPS` денного трафіку, може лягти за 10 секунд, коли в кросовій шафі зникає живлення і одночасно перезавантажуються `800` портів — або коли політика `authentication timer reauthenticate 3600` синхронізує 5,000 пристроїв на одну й ту саму секунду щогодини! Проєктування живучості комутаторів доступу на великому масштабі вимагає налаштування черг `radius-server throttle`, відмови від зайвих періодичних таймерів reauth на користь `CoA` + `Session Resumption`, стандартизації розгортання через `source template` та аудиту черг Control Plane Policing `system-cpp-police-dot1x` / `aaa` на Catalyst 9000.',
      keyConcepts: [
        {
          term: 'Післяаварійний `Thundering Herd` при відновленні живлення та `radius-server throttle`',
          detail:
            'Коли стек із 8 комутаторів C9300 (`384` порти) вмикається одночасно, 384 пристрої вистрілюють `EAPoL-Start` + `MAB` протягом 2 секунд — кожен запускає 8–12 пакетів EAP-TLS (`~4,000` пакетів UDP!). Налаштування `radius-server throttle access <inflight>` (наприклад, `50–100`) і `throttle accounting` обмежує одночасні незавершені транзакції UDP на PSN, щоб буфер приймального сокета UDP на PSN (`net.core.rmem_max`) не переповнився та не погубив напівзавершені сесії EAP.'
        },
        {
          term: 'Синхронізовані шторми реавтентифікації проти подієвого `CoA` + Jitter',
          detail:
            'Встановлення фіксованого `authentication timer reauthenticate 3600` без розсіювання змушує тисячі пристроїв, які завантажилися разом після відновлення електрики, проходити повторну автентифікацію строєм щогодини! Cisco рекомендує довші таймаути сесій (`8–24h` через RADIUS `Session-Timeout` із `reauth` в ISE або `EAP-TLS Session Resumption`) плюс CoA для реальних змін політики чи posture замість агресивного штурму кожні 15–60 хвилин.'
        },
        {
          term: 'Гігієна `source template` в IBNS 2.0 (`1,000+` портів без дрейфу конфігурації)',
          detail:
            'Повторення 18 рядків C3PL/IBNS 2.0 CLI на всіх 48 інтерфейсах кожного комутатора роздуває NVRAM, гальмує `show running-config` та провокує ручні розбіжності. Конструкція IOS-XE `template CORP_EDGE_DOT1X` + `source template CORP_EDGE_DOT1X` стискає конфігурацію порту до 2 рядків і атомарно поширює оновлення шаблону на кожен порт доступу.'
        },
        {
          term: 'Захист CoPP (`system-cpp-police-dot1x` і `aaa`) на Catalyst 9000 при перенаправленні до CPU',
          detail:
            'Кожен контрольний пакет `EAPoL` (`0x888E`) та `RADIUS`, що надходить на Catalyst 9300/9500, перенаправляється (punt) з ASIC UADP у CPU IOSd через Control Plane Policing (`show platform hardware fed switch active qos queue stats internal cpu policer`). Необмежені потоки EAPoL від несправних мережевих карт або шкідливих інструментів впираються в ліміти `system-cpp-police-dot1x` — під час штормів завжди моніторте втрати апаратного полісера `Dot1x`/`AAA`.'
        },
        {
          term: 'Відокремлення черг Accounting (`suppress` та ізоляція `deadtime`)',
          detail:
            'Під час збою завислі повтори обліку RADIUS (`Start/Stop`) можуть забити внутрішні буфери процесу AAA в IOS-XE, якщо `aaa accounting` посилається на мертві сервери; поєднання `automate-tester` + `deadtime 5` + `load-balance method least-outstanding` миттєво відводить облік від несправних PSN.'
        }
      ],
      architectureDetails: [
        'Архітектура та пояснення на співбесіді: простежте, що відбувається, коли в 10-поверховій штаб-квартирі короткочасно перемикається ДБЖ і 4,000 портів + 300 точок доступу падають і повертаються у момент `T=0`: (1) комутатори Catalyst акуратно дозують одночасні вихідні транзакції через `radius-server throttle access 50` та розподіляють навантаження між регіональними PSN через `least-outstanding batch-size 25`, (2) вузли ISE PSN спираються на `EAP-TLS Session Resumption` + локальні кеші `AD/OCSP`, утримуючи CPU суттєво нижче `60%`, і (3) вікна повторної автентифікації `8–24h` + `CoA` виключають щогодинні синхронізовані повторні шторми.',
        'Передумови: зафіксуйте базові лічильники `show platform hardware fed switch active qos queue stats internal cpu policer` на типовому обладнанні Catalyst 9300/9500; стандартизуйте визначення `template` у золотих конфігах Catalyst Center / Ansible; перевірте параметри `Session-Timeout` (`>= 28800s` = `8h`) + `Termination-Action = RADIUS-Request` у профілях авторизації ISE.',
        'Обмеження платформи: черга `system-cpp-police-dot1x` на Catalyst 9300 встановлює стандартні для платформи ліміти пакетів на секунду в CPU (зазвичай від сотень до ~1,000+ pps на стек); зниження `dot1x timeout tx-period` менше `5s` або `supp-timeout` менше `5s` експоненціально роздмухує лавину повторів під час перевантаження CPU — роблячи `tx-period 7–10s` і `supp-timeout 10s` надійною золотою серединою для високого масштабу.',
        'Попередження про операційний ризик: вимкнення `CoPP` (`no service-policy input system-cpp-policy`) або глобальне встановлення `Session-Timeout = 300` (`5 хвилин`) для `20,000` пристроїв призводить до постійного 100% завантаження CPU площини керування як на комутаторах Catalyst, так і на ISE PSN — фактично створюючи самоспричинену DoS-атаку.',
        'Детермінований відкат: зберігайте історію змін `template` у Git/Catalyst Center; якщо надто низький `radius-server throttle access` (`наприклад, 10`) гальмує штатне підключення 8-комутаторного стека чи агресивний `Session-Timeout` заливає PSN, поверніть `throttle access 50` (або приберіть обмеження) і збільште `Session-Timeout` у профілі авторизації ISE до `28800–43200s`.'
      ],
      cliTitles: [
        'Високомасштабний RADIUS Throttle, перевірка CoPP та Source Template на Catalyst 9300',
        'Телеметрія черг RADIUS та апаратного CoPP Dot1x/AAA на Catalyst 9000'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active qos queue stats internal cpu policer` підтверджує `0` апаратних втрат у чергах `Dot1x Auth` та `AAA`, а `show radius statistics` засвідчує, що `radius-server throttle access 50` чисто буферизував `18` надлишкових запитів під час сплеску (`0` таймаутів PSN).',
      comparisonTable: {
        title: 'Вузькі місця масштабування AAA на комутаторах доступу та детерміновані заходи захисту',
        headers: ['Вузьке місце масштабування', 'Першопричина виникнення', 'Сигнатура телеметрії', 'Інженерне рішення'],
        rows: [
          ['Шторм після відновлення живлення', '384+ портів запускають EAP-TLS одночасно', 'Втрати UDP на ISE PSN / зростають `Timeouts`', '`radius-server throttle access 50` + `least-outstanding`'],
          ['Синхронний щогодинний reauth', 'Короткий фіксований `Session-Timeout` (`3600s`)', 'Періодичні піки CPU рівно на :00 хвилині', 'Задати `Session-Timeout 8–24h` + `EAP-TLS Session Resume` + `CoA`'],
          ['Флуд несправного супліканта', 'Зламана NIC шле петлю `EAPoL-Start` (`>2000 pps`)', 'Апаратні дропи в CoPP полісері `Dot1x Auth`', 'Знайти шумний порт через `show dot1x` + `err-disable`/shutdown'],
          ['Роздутий CLI на 2,000 портах', 'Окремі 18 рядків IBNS 2.0 на кожному порту', 'Повільна синхронізація конфігу та людський дрейф', 'Стандартизувати `template` + `source template`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після відновлення живлення будівлі половина ноутбуків на 4-комутаторному стеку Catalyst 9300 вилітає за таймаутом у Critical Auth або MAB, хоча ISE PSN доступні',
          causes: [
            'Недросельваний сплеск викинув сотні одночасних транзакцій EAP-TLS і повторів, переповнивши буфери приймальних сокетів UDP на PSN або спрацювавши на надто агресивних таймерах `tx-period 2` / `supp-timeout 2`.',
            'Або полісер CoPP `dot1x` на майстрі стека відкинув сплески `EAPoL`.'
          ],
          resolution: [
            'Увімкніть `radius-server throttle access 50`, підніміть `tx-period` / `supp-timeout` до `10s`, переконайтеся, що `least-outstanding` балансує між кількома PSN, і перевірте статистику `cpu policer`.'
          ]
        },
        {
          symptom:
            'CPU вузла ISE PSN демонструє ідентичні піки о `09:00`, `10:00` і `11:00` щодня, викликаючи тимчасові попередження `slow AD response`',
          causes: [
            'Усі робочі станції ввімкнулися о `08:00` і отримали однаковий RADIUS `Session-Timeout` на `3600s` (`1h`) із повною реавтентифікацією та вимкненим TLS Session Resumption.'
          ],
          resolution: [
            'Збільште `Session-Timeout` (таймер `Reauthentication`) в ISE до `28800–86400` секунд (`8–24h`), спирайтеся на `CoA` для динамічних змін posture чи безпеки та увімкніть `EAP-TLS Session Resumption`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як `radius-server throttle access 50` захищає ISE PSN під час кампусного шторму завантаження після відключення електрики, не відкидаючи пристрої?',
          a: 'Замість того щоб вистрілити 384+ одночасних потоків `Access-Request` у буфер UDP-сокета PSN за одну мить (що спричиняє хвостові втрати та каскадні 5-секундні повтори), `throttle access 50` акуратно ставить надлишкові вихідні транзакції в чергу всередині IOS-XE і випускає нові запити EAP у міру завершення активних — утримуючи CPU та сокети UDP на PSN стабільними.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому короткий 30-хвилинний `Session-Timeout` у профілях `802.1X` насправді погіршує стабільність кампусу порівняно з таймаутом `8–24 години` у парі з `CoA`?',
          a: 'Пристрої, які вмикаються одночасно вранці чи після відновлення живлення, мають синхронізовані таймери зворотного відліку, що породжує одночасні щогодинні шторми автентифікації з піками CPU на PSN, AD та OCSP. Довгі таймери `8–24h` разом із `EAP-TLS Session Resumption` та подієвим `CoA` зберігають динамічну безпеку з мінімальним фоновим навантаженням.',
          difficulty: 'Principal'
        },
        {
          q: 'Як на Catalyst 9300 довести, що відсутність відповідей `EAPoL` викликана багом мережевої карти хоста, а не апаратним Control Plane Policing (`CoPP`), що дропає кадри ще до `IOSd`?',
          a: 'Перевірте `show platform hardware fed switch active qos queue stats internal cpu policer | include Dot1x|AAA`. Зростання апаратних лічильників `Dropped` у черзі `Dot1x Auth` доводить, що CoPP-полісер UADP ASIC обрізав флуд `EAPoL` ще до потрапляння в програмний процес `dot1x` комутатора.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому розгортання `IBNS 2.0` через `source template` експлуатаційно перевершує копіювання 20 рядків C3PL-конфігурації безпосередньо на кожен інтерфейс доступу?',
          a: 'Шаблони інтерфейсів скорочують обсяг попортної конфігурації у `running-config` приблизно на ~85%, унеможливлюють випадковий синтаксичний дрейф між кросовими шафами та дозволяють атомарно розповсюдити зміну таймера, `host-mode` або `service-policy` на сотні інтерфейсів правкою одного визначення шаблону.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тюнінг високомасштабного тротлінгу RADIUS на Catalyst 9300, шаблонів і перевірки CoPP',
        objectives: [
          'Акуратно розгорнути конфігурацію IBNS 2.0 через `source template` на діапазонах портів.',
          'Перевірити лічильники `radius-server throttle` і `cpu policer` під час групового перезапуску портів.'
        ],
        steps: [
          'Налаштуйте `radius-server throttle access 50`, `throttle accounting 50` та шаблон `ACCESS_HIGH_SCALE`, застосований через `source template`.',
          'Запустіть одночасну реавтентифікацію на діапазоні портів (`clear access-session interface range ...`) та огляньте `show radius statistics` на наявність `Throttled transactions` і `Current in-flight requests`.',
          'Переконайтеся, що `show platform hardware fed switch active qos queue stats internal cpu policer` фіксує нуль несподіваних втрат у чергах `Dot1x Auth` та `AAA`.'
        ]
      }
    },
    {
      title: 'Strojenie skali AAA na przełącznikach dostępowych i WLC: burze Reauth, szablony interfejsów, Throttle i CoPP',
      designBrief:
        'Zapobiegaj ogólnokampusowym załamaniom uwierzytelniania po powrocie zasilania w budynku lub zsynchronizowanych falach timerów dzięki dostrojeniu `radius-server throttle`, rozproszeniu jittera reauth, szablonom interfejsów `IBNS 2.0` i kolejkom CoPP Catalyst 9000.',
      overview:
        'Klaster Cisco ISE zwymiarowany pod normalne dzienne obciążenie `200 TPS` może zostać rzucony na kolana w 10 sekund, gdy szafa dystrybucyjna IDF straci zasilanie i `800` portów zrestartuje się równocześnie — albo gdy reguła `authentication timer reauthenticate 3600` zsynchronizuje 5,000 końcówek co do dokładnie tej samej sekundy co godzinę! Inżynieria odporności przełączników dostępowych w dużej skali wymaga dostrojenia kolejek `radius-server throttle`, rezygnacji ze zbędnych cyklicznych timerów reauth na rzecz `CoA` + `Session Resumption`, standaryzacji wdrożeń przez `source template` i audytu kolejek Control Plane Policing `system-cpp-police-dot1x` / `aaa` na Catalyst 9000.',
      keyConcepts: [
        {
          term: 'Poawaryjny `Thundering Herd` po zaniku zasilania oraz `radius-server throttle`',
          detail:
            'Gdy stos 8 przełączników C9300 (`384` porty) włącza się naraz, 384 urządzenia wysyłają `EAPoL-Start` + `MAB` w ciągu 2 sekund — każde inicjuje 8–12 pakietów EAP-TLS (`~4,000` pakietów UDP!). Ustawienie `radius-server throttle access <inflight>` (np. `50–100`) i `throttle accounting` ogranicza równoległe otwarte transakcje UDP na PSN, aby bufor gniazda odbiorczego UDP na PSN (`net.core.rmem_max`) nie przepełnił się i nie pogubił niedokończonych sesji EAP.'
        },
        {
          term: 'Zsynchronizowane burze ponownego uwierzytelniania vs zdarzeniowy `CoA` + Jitter',
          detail:
            'Ustawienie stałego `authentication timer reauthenticate 3600` bez rozproszenia powoduje, że tysiące stacji uruchomionych razem po powrocie zasilania uwierzytelniają się ponownie równym krokiem co godzinę! Cisco zaleca dłuższe czasy sesji (`8–24h` przez RADIUS `Session-Timeout` z `reauth` w ISE lub `EAP-TLS Session Resumption`) plus CoA przy realnych zmianach polityki albo posture zamiast agresywnego odpytywania co 15–60 minut.'
        },
        {
          term: 'Higiena `source template` w IBNS 2.0 (`1,000+` portów bez dryfu konfiguracji)',
          detail:
            'Powielanie 18 wierszy CLI C3PL/IBNS 2.0 na 48 interfejsach każdego przełącznika rozdyma pamięć NVRAM, spowalnia `show running-config` i sprzyja ręcznym rozbieżnościom. Konstrukcja IOS-XE `template CORP_EDGE_DOT1X` + `source template CORP_EDGE_DOT1X` skraca konfigurację portu do 2 linii i propaguje aktualizacje szablonu atomowo na każdy port dostępowy.'
        },
        {
          term: 'Ochrona CoPP (`system-cpp-police-dot1x` i `aaa`) dla ruchu kierowanego do CPU na Catalyst 9000',
          detail:
            'Każdy pakiet sterujący `EAPoL` (`0x888E`) oraz `RADIUS` docierający do Catalyst 9300/9500 jest przekazywany (punt) z układu ASIC UADP do CPU IOSd przez Control Plane Policing (`show platform hardware fed switch active qos queue stats internal cpu policer`). Niekontrolowane zalewy EAPoL z uszkodzonych kart sieciowych lub złośliwych narzędzi uderzają w limity `system-cpp-police-dot1x` — podczas burz zawsze kontroluj zrzuty sprzętowego policera `Dot1x`/`AAA`.'
        },
        {
          term: 'Separacja kolejek Accounting (`suppress` oraz izolacja `deadtime`)',
          detail:
            'Podczas awarii zablokowane ponowienia rozliczania RADIUS (`Start/Stop`) potrafią zapełnić wewnętrzne bufory procesu AAA w IOS-XE, jeśli `aaa accounting` wskazuje na martwe serwery; połączenie `automate-tester` + `deadtime 5` + `load-balance method least-outstanding` natychmiast odsuwa ruch accounting od uszkodzonych PSN.'
        }
      ],
      architectureDetails: [
        'Architektura i odpowiedź rekrutacyjna: opisz przebieg sytuacji, gdy w 10-piętrowej centrali dochodzi do krótkiego przełączenia UPS i 4,000 portów + 300 AP odłącza się i wraca w chwili `T=0`: (1) przełączniki Catalyst czysto ograniczają równoczesne transakcje wychodzące przez `radius-server throttle access 50` oraz rozkładają ruch na regionalne PSN przez `least-outstanding batch-size 25`, (2) węzły ISE PSN opierają się na `EAP-TLS Session Resumption` + lokalnych buforach `AD/OCSP`, utrzymując CPU wyraźnie poniżej `60%`, a (3) okna reauth `8–24h` + `CoA` eliminują cogodzinne zsynchronizowane burze wtórne.',
        'Warunki wstępne: zmierz bazowe wartości `show platform hardware fed switch active qos queue stats internal cpu policer` na reprezentatywnym sprzęcie Catalyst 9300/9500; ustandaryzuj definicje `template` w złotych konfiguracjach Catalyst Center / Ansible; potwierdź `Session-Timeout` (`>= 28800s` = `8h`) + `Termination-Action = RADIUS-Request` w profilach autoryzacji ISE.',
        'Ograniczenia platformy: kolejka `system-cpp-police-dot1x` w Catalyst 9300 wymusza domyślne dla platformy limity pakietów na sekundę do CPU (zwykle od kilkuset do ~1,000+ pps na stos); obniżenie `dot1x timeout tx-period` poniżej `5s` lub `supp-timeout` poniżej `5s` wykładniczo potęguje fale ponowień przy wysyceniu CPU — stąd `tx-period 7–10s` i `supp-timeout 10s` to bezpieczniejszy punkt optymalny dla dużej skali.',
        'Ostrzeżenie o ryzyku operacyjnym: wyłączenie `CoPP` (`no service-policy input system-cpp-policy`) lub globalne ustawienie `Session-Timeout = 300` (`5 minut`) na `20,000` końcówkach wywołuje ciągłe 100% nasycenie CPU płaszczyzny sterowania zarówno na przełącznikach Catalyst, jak i węzłach ISE PSN — skutecznie wywołując samobójczy atak DoS.',
        'Deterministyczny rollback: utrzymuj wersjonowanie zmian `template` w Git/Catalyst Center; jeśli zbyt niski `radius-server throttle access` (`np. 10`) opóźnia standardowe podnoszenie 8-przełącznikowego stosu albo agresywny `Session-Timeout` zalewa węzły PSN, przywróć `throttle access 50` (lub usuń nadpisanie throttle) i wydłuż `Session-Timeout` w profilu autoryzacji ISE do `28800–43200s`.'
      ],
      cliTitles: [
        'Wysokoskalowy RADIUS Throttle, kontrola CoPP oraz Source Template na Catalyst 9300',
        'Telemetria kolejek RADIUS i sprzętowego CoPP Dot1x/AAA na Catalyst 9000'
      ],
      expected:
        'Simulated evidence: `show platform hardware fed switch active qos queue stats internal cpu policer` potwierdza `0` sprzętowych odrzuceń w kolejkach `Dot1x Auth` oraz `AAA`, natomiast `show radius statistics` dowodzi, że `radius-server throttle access 50` czysto zbuforował `18` nadmiarowych żądań podczas skoku obciążenia (`0` timeoutów PSN).',
      comparisonTable: {
        title: 'Wąskie gardła skalowania AAA na przełącznikach dostępowych i deterministyczne środki zaradcze',
        headers: ['Wąskie gardło skali', 'Pierwotny wyzwalacz', 'Sygnatura telemetryczna', 'Rozwiązanie inżynierskie'],
        rows: [
          ['Burza po powrocie zasilania', '384+ portów startuje EAP-TLS jednocześnie', 'Zrzuty UDP w ISE PSN / rosną `Timeouts`', '`radius-server throttle access 50` + `least-outstanding`'],
          ['Synchroniczne godzinne reauth', 'Krótki stały `Session-Timeout` (`3600s`)', 'Cykliczne skoki CPU dokładnie o minucie :00', 'Ustaw `Session-Timeout 8–24h` + `EAP-TLS Session Resume` + `CoA`'],
          ['Zalew wadliwego suplikanta', 'Uszkodzony NIC wysyła pętlę `EAPoL-Start` (`>2000 pps`)', 'Sprzętowe zrzuty w policerze CoPP `Dot1x Auth`', 'Namierz głośny port przez `show dot1x` + `err-disable`/shutdown'],
          ['Rozrost CLI na 2,000 portach', 'Powielone 18 linii IBNS 2.0 na każdym porcie', 'Wolna synchronizacja i ludzki dryf konfiguracji', 'Ustandaryzuj `template` + `source template`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po przywróceniu zasilania w budynku połowa laptopów na 4-przełącznikowym stosie Catalyst 9300 wpada po timeoutach do Critical Auth lub MAB, mimo że węzły ISE PSN są osiągalne',
          causes: [
            'Niedławiony skok ruchu wysłał setki równoległych transakcji EAP-TLS wraz z ponowieniami, przepełniając bufory gniazd UDP na PSN lub wpadając na zbyt agresywne timery `tx-period 2` / `supp-timeout 2`.',
            'Lub policer CoPP `dot1x` na przełączniku głównym stosu odrzucił fale pakietów `EAPoL`.'
          ],
          resolution: [
            'Włącz `radius-server throttle access 50`, podnieś `tx-period` / `supp-timeout` do `10s`, potwierdź że `least-outstanding` rozkłada ruch na wiele PSN i sprawdź liczniki `cpu policer`.'
          ]
        },
        {
          symptom:
            'Obciążenie CPU węzła ISE PSN skacze identycznie o `09:00`, `10:00` i `11:00` każdego dnia, wywołując przejściowe ostrzeżenia `slow AD response`',
          causes: [
            'Wszystkie stacje robocze uruchomiły się o `08:00` i otrzymały identyczny `Session-Timeout` RADIUS wynoszący `3600s` (`1h`) z pełnym ponownym uwierzytelnianiem i wyłączonym TLS Session Resumption.'
          ],
          resolution: [
            'Zwiększ `Session-Timeout` (timer `Reauthentication`) w ISE do `28800–86400` sekund (`8–24h`), wykorzystuj `CoA` przy dynamicznych zmianach posture lub bezpieczeństwa i włącz `EAP-TLS Session Resumption`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób `radius-server throttle access 50` chroni węzeł ISE PSN podczas kampusowej burzy rozruchowej po awarii prądu bez odrzucania urządzeń końcowych?',
          a: 'Zamiast wpuścić 384+ równoległych strumieni `Access-Request` w bufor gniazda UDP PSN w jednej chwili (powodując zrzuty końca kolejki i kaskadowe 5-sekundowe ponowienia), `throttle access 50` czysto kolejkuje nadmiarowe transakcje wychodzące w IOS-XE i zwalnia nowe żądania EAP wraz z kończeniem bieżących — utrzymując stabilne CPU i gniazda UDP na PSN.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ustawienie krótkiego 30-minutowego `Session-Timeout` w profilach `802.1X` faktycznie pogarsza stabilność kampusu względem czasu `8–24 godzin` w parze z `CoA`?',
          a: 'Stacje uruchamiające się razem po porannym przyjściu do pracy lub powrocie zasilania dzielą identyczne zegary odliczania, wywołując zsynchronizowane cogodzinne burze uwierzytelniania przeciążające jednocześnie CPU PSN, AD i OCSP. Długie timery `8–24h` z `EAP-TLS Session Resumption` i sterowanym zdarzeniami `CoA` utrzymują dynamiczne bezpieczeństwo przy minimalnym narzucie w stanie ustalonym.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak udowodnić na Catalyst 9300, czy brakujące odpowiedzi `EAPoL` wynikają z błędu karty sieciowej stacji, czy sprzętowego Control Plane Policing (`CoPP`) zrzucającego ramki przed `IOSd`?',
          a: 'Sprawdź `show platform hardware fed switch active qos queue stats internal cpu policer | include Dot1x|AAA`. Rosnące sprzętowe liczniki `Dropped` w kolejce `Dot1x Auth` dowodzą, że policer CoPP układu UADP ASIC przyciął zalew `EAPoL`, zanim dotarł do procesora i procesu programowego `dot1x` przełącznika.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wdrażanie `IBNS 2.0` przez `source template` jest operacyjnie lepsze niż wklejanie 20 wierszy konfiguracji C3PL bezpośrednio na każdym interfejsie dostępowym?',
          a: 'Szablony interfejsów zmniejszają objętość konfiguracji per port w `running-config` o około ~85%, eliminują przypadkowy dryf składniowy między szafami dystrybucyjnymi oraz pozwalają atomowo wdrożyć zmianę timera, `host-mode` czy `service-policy` na setkach interfejsów przez edycję jednej definicji szablonu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Strojenie wysokoskalowego dławienia RADIUS na Catalyst 9300, szablonów i weryfikacji CoPP',
        objectives: [
          'Wdrożyć czysto konfigurację IBNS 2.0 przez `source template` na zakresach portów.',
          'Zweryfikować liczniki `radius-server throttle` i `cpu policer` podczas jednoczesnego restartu grupy portów.'
        ],
        steps: [
          'Skonfiguruj `radius-server throttle access 50`, `throttle accounting 50` oraz szablon `ACCESS_HIGH_SCALE` przypisany przez `source template`.',
          'Wyzwól jednoczesne ponowne uwierzytelnienie na zakresie portów (`clear access-session interface range ...`) i sprawdź w `show radius statistics` pola `Throttled transactions` oraz `Current in-flight requests`.',
          'Potwierdź, że `show platform hardware fed switch active qos queue stats internal cpu policer` raportuje zero nieoczekiwanych odrzuceń w kolejkach `Dot1x Auth` i `AAA`.'
        ]
      }
    }
  );
})();
