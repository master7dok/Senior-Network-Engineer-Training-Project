// Localized Batch 5B Enterprise Routing: EIGRP, IS-IS, Redistribution, VRF-Lite, MPLS L3VPN, Segment Routing & SD-WAN Handover
// (1 subcategory under routing-sdwan, 16 topics) in Ukrainian (uk) and Polish (pl).
// CLI commands, IOS-XE syntax, interface names, protocol keywords, and industry acronyms remain strictly in English.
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

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  // =========================================================================
  // SUBCATEGORY UNDER routing-sdwan (1)
  // =========================================================================
  regSub(
    'cisco',
    'igp-redist-mpls-sr',
    {
      name: 'EIGRP, IS-IS, редистрибуція, MPLS L3VPN та Segment Routing',
      summary:
        'Експертиза IOS-XE рівня Principal: EIGRP DUAL/Named/Stub/OTP, IS-IS NSAP/TLV/витік/MT, петлі багатоточкової редистрибуції, ліміти TCAM PBR, VRF-Lite, LDP/L3VPN, апаратні межі SR-MPLS/SRv6/TI-LFA та передача маршрутів SD-WAN OMP.'
    },
    {
      name: 'EIGRP, IS-IS, redystrybucja, MPLS L3VPN i Segment Routing',
      summary:
        'Zaawansowana inżynieria IOS-XE poziomu Principal: EIGRP DUAL/Named/Stub/OTP, IS-IS NSAP/TLV/wycieki/MT, pętle wielopunktowej redystrybucji, limity TCAM dla PBR, VRF-Lite, LDP/L3VPN, granice sprzętowe SR-MPLS/SRv6/TI-LFA oraz integracja SD-WAN OMP.'
    }
  );

  // -------------------------------------------------------------------------
  // 1. rt-eigrp-dual-fd-fc-sia
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-eigrp-dual-fd-fc-sia',
    {
      title: 'Скінченний автомат EIGRP DUAL, Feasibility Condition, область Active-запитів та аналіз першопричин SIA',
      designBrief:
        'Опануйте скінченний автомат DUAL — розрізняйте Feasible Distance та Reported Distance, забезпечуйте безпетльовий резерв за Feasibility Condition, обмежуйте поширення Active-запитів та ізолюйте збої Stuck-in-Active (SIA).',
      overview:
        'Enhanced Interior Gateway Routing Protocol (EIGRP) покладає безпетльовий вибір шляхів і швидке локальне перемикання на алгоритм Diffusing Update Algorithm (DUAL). Попередньо обчислений Feasible Successor забезпечує локальне перемикання площини керування без опитування сусідів, але втрата останнього дійсного Successor без Feasible Successor переводить префікси зі стану Passive у стан Active, розсилаючи DUAL Query кожному non-stub сусіду в очікуванні Reply. Коли асиметрична втрата пакетів, перевантажені черги CoPP або необмежена область запитів затримують Reply довше за таймер active-time, сусідства падають зі скиданням Stuck-in-Active (SIA), перетворюючи локальні флепи WAN на збій усього кампусу.',
      keyConcepts: [
        {
          term: 'Feasible Distance (FD) проти Reported Distance (RD / AD)',
          detail:
            'Reported Distance (`RD`) — це композитна метрика, яку анонсує сусід вищого рівня до призначення. Feasible Distance (`FD`) — найнижча зафіксована локальна повна метрика (`RD + локальна вартість лінка`) для цього префікса з моменту останнього виходу зі стану `Active`; `FD` зменшується лише в стані `Passive` і скидається тільки після локального перерахунку.'
        },
        {
          term: 'Feasibility Condition (FC: RD < FD) та доказ відсутності петель',
          detail:
            'Маршрут сусіда отримує статус безпетльового Feasible Successor (`FS`) тоді й лише тоді, коли його `RD` строго менша за поточну `FD` локального маршрутизатора (`RD < FD`). Оскільки сусід вищого рівня, власна відстань якого до цілі строго менша за нашу найкращу історичну відстань, не може маршрутизувати трафік назад крізь нас, DUAL гарантує миттєву безпетльову придатність резерву без очікування загальномережевого флудингу.'
        },
        {
          term: 'Стан Passive проти Active та область дифузійних Query',
          detail:
            'Якщо Successor відмовляє за наявності `FS` у таблиці топології EIGRP, DUAL локально підвищує `FS` у стані `Passive` — із затримкою лише на програмування апаратного FIB (`десятки або перші сотні мс` разом із BFD або падінням L1, але ніколи не гарантована нульова втрата). За відсутності `FS` із `RD < FD` DUAL переводить префікс в `Active`, блокує маршрут і надсилає надійні пакети `Query` усім non-stub сусідам, доки не надійдуть усі `Reply`.'
        },
        {
          term: 'SIA-Query / SIA-Reply та життєвий цикл Active-Time (180s / 90s)',
          detail:
            'Типово (`timers active-time 3`) EIGRP очікує 180 секунд на всі незавершені `Reply`. На половині інтервалу (90 секунд) маршрутизатор-ініціатор надсилає адресний `SIA-Query`; якщо сусід відповідає `SIA-Reply`, сусідство зберігається, поки тривають висхідні запити. Відсутність `SIA-Reply` або `Reply` на 180-й секунді генерує `%DUAL-3-SIA` і розриває сусідство.'
        },
        {
          term: 'Нерівномірне балансування Variance DUAL та IP FRR (LFA)',
          detail:
            '`variance <1-128>` інсталює кілька шляхів ECMP/UCMP до RIB лише для сусідів, які вже задовольнили Feasibility Condition (`RD < FD`) і чия повна метрика вкладається в `variance * FD`. EIGRP IP FRR (`fast-reroute per-prefix`) заздалегідь програмує найкращий шлях відновлення `FS` безпосередньо в CEF/апаратний FIB до моменту аварії.'
        }
      ],
      architectureDetails: [
        'Передумови: перед тюнінгом EIGRP DUAL у продакшені перевірте збіг K-значень на всіх маршрутизаторах AS, увімкніть `passive-interface default` на всіх користувацьких і серверних VLAN (щоб Query не зависали на підмережах хостів) та зафіксуйте чіткі межі запитів на точках розподілу WAN.',
        'Обмеження платформи: комутатори Catalyst 9300/9500 UADP покладаються на оновлення суміжностей IOSd/FED (резервні шляхи `fast-reroute` споживають додаткові записи FIB/суміжностей), тоді як маршрутизатори Catalyst 8300/8500 та ASR1K QFP масштабують більшу кількість одночасних пірингів DUAL і підтримують апаратний BFD до `50ms x 3`. Завжди узгоджуйте `maximum-prefix` і `timers active-time` між ядром і філіями.',
        'Попередження про операційний ризик: вимкнення `active-time` (`timers active-time disabled`) або сліпе збільшення таймера маскує однонаправлені втрати MTU/ACL і назавжди заморожує префікси в стані `Active`, блокуючи збіжність на справні альтернативні шляхи. Крім того, перемикання на `Feasible Successor` НЕ гарантує нульової втрати пакетів для кожного сценарію — багатокрокові збої L2 без BFD або фізичної втрати носія досі чекають завершення Hello/Hold (`15s` типово) до запуску DUAL.',
        'Детермінований відкат: збережіть знімки `show ip eigrp topology all-links` і `show ip eigrp neighbors detail` перед змінами. Якщо модифікації `timers`, `variance` чи `fast-reroute` спричиняють осциляцію маршрутів або вичерпання RIB, виконайте `no fast-reroute per-prefix`, `variance 1` та `timers active-time 3` або атомарно відкотіться через `configure replace flash:pre_eigrp.cfg force`.'
      ],
      cliTitles: [
        'Захист Named EIGRP DUAL на IOS-XE, Per-Prefix FRR та обмеження запитів і префіксів',
        'Діагностика топології DUAL, Active-запитів і SIA зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show ip eigrp topology 10.44.0.0/16` підтверджує стан `Passive` із підготовленим `Repair Path` через `HundredGigE1/0/50`, чия `RD (1310720)` строго `< FD (1638400)`, тоді як `show ip eigrp topology active` виявляє завислий префікс `10.88.12.0/24` у стані очікування на `Tunnel10` (`r, Q, s`) після відправлення `SIA-Query`.',
      comparisonTable: {
        title: 'Стани маршруту DUAL та механізми відновлення',
        headers: ['Сценарій', 'Оцінювана умова', 'Дія DUAL', 'Профіль збіжності та ризиків'],
        rows: [
          ['Доступний Feasible Successor', '`RD(backup) < FD(current)`', 'Залишається в `Passive`; підвищує FS (або активує FRR)', 'Субсекундне після падіння лінка/BFD; нуль Query-пакетів'],
          ['Резерв не проходить Feasibility Check', '`RD(backup) >= FD(current)`', 'Переходить в `Active`; шле `Query` усім non-stub пірам', 'Збіжність обмежена багатокроковим RTT Query/Reply'],
          ['Усі Reply отримано', 'Усі прапорці `r` зняті до `active-time`', 'Обирає новий Successor із мін. метрикою, оновлює `FD`', 'Повертається в `Passive`; можливий тимчасовий blackhole в `Active`'],
          ['Відсутній Reply на 90s / 180s', 'Однонаправлена втрата / скид CoPP / глибокий ланцюг', 'Надсилає `SIA-Query` на 90s; рве піринг на 180s (`%DUAL-3-SIA`)', 'Каскадні скидання сусідств у неізольованих WAN-топологіях']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'На `Core-R1` регулярно з’являється `%DUAL-3-SIA: Route 10.88.12.0/24 stuck-in-active state in IP-EIGRP 100` під час кожного флепу віддаленої філії',
          causes: [
            'Віддалені WAN-філії не налаштовані як `eigrp stub` і не мають меж агрегації, що змушує `Core-R1` розсилати DUAL Query крізь повільні WAN-тунелі.',
            'Асиметрична невідповідність MTU або обмеження швидкості ACL/CoPP на `Tunnel10` відкидають великі unicast-пакети EIGRP `Reply` чи `SIA-Reply`, поки дрібні 60-байтні multicast Hello утримують сусідство.'
          ],
          resolution: [
            'Перегляньте `show ip eigrp topology active`, щоб виявити конкретного сусіда без відповіді (прапорці `r` та `s`), і протестуйте двонаправлений unicast MTU (`ping <peer> size 1400 df-bit`) через WAN-лінк.',
            'Налаштуйте `eigrp stub` на філіях та `summary-address` на вузлах розподілу для припинення поширення Query, і усуньте втрату MTU/CoPP для надійних пакетів EIGRP RTP.'
          ]
        },
        {
          symptom:
            'Під `topology base` налаштовано `variance 2`, однак `show ip route 10.44.0.0` встановлює лише один next-hop, попри те що резервний шлях у `show ip eigrp topology all-links` має метрику `1.4 * FD`',
          causes: [
            'Резервний шлях не задовольняє Feasibility Condition (`RD >= FD`), тому DUAL не допускає його до статусу `Feasible Successor` — а `variance` суворо ігнорує не-feasible лінки для запобігання петлям маршрутизації.'
          ],
          resolution: [
            'Порівняйте `RD` резервного сусіда з основною `FD` у виводі `show ip eigrp topology all-links`.',
            'Коректно підлаштуйте `delay` лінка на висхідній ділянці, щоб альтернативний шлях виконав `RD < FD`, або збережіть детерміноване active/standby пересилання без примусового небезпечного балансування.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Прослідкуйте, як DUAL вирішує, чи при збої основного шляху залишитися в стані Passive, чи запустити загальномережеві Active Query, і поясніть математичний доказ відсутності петель.',
          a: 'Коли Successor виходить із ладу, DUAL перевіряє таблицю топології на наявність резервного шляху, що виконує Feasibility Condition (`Reported Distance < поточна Feasible Distance`). Якщо такий є, він миттєво стає новим Successor у стані `Passive` без розсилання Query. Безпетльовість доводиться тим, що `FD` фіксує нашу найкращу історичну відстань до мети: жоден сусід, чия власна `RD` строго менша за нашу `FD`, не може маршрутизувати трафік через нас (інакше його `RD` перевищувала б нашу `FD`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому два маршрутизатори можуть годинами утримувати сусідство EIGRP із нульовими втратами Hello/Hold, але отримати скидання `%DUAL-3-SIA` щойно зникне підмережа за одним із них?',
          a: 'Пакети EIGRP Hello є крихітними multicast-повідомленнями (`224.0.0.10`) без підтвердження RTP, тоді як Query, Update та Reply використовують Reliable Transport Protocol (`RTP`) із unicast-нумерацією послідовностей і більшим корисним навантаженням. Чорні діри Path MTU, асиметричні правила файрвола щодо unicast IP protocol 88 або зрізи `CoPP` на надійному трафіку EIGRP пропускають Hello, але тихо відкидають `Reply` і `SIA-Reply` до вичерпання 180-секундного `active-time`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `fast-reroute per-prefix all` в EIGRP безпечніший за агресивне зменшення `hello-interval 1 / hold-time 3` на WAN-каналах і де FRR все ж має прогалину?',
          a: 'Зниження Hello/Hold EIGRP до 1s/3s провокує хибні флепи сусідства під час коротких сплесків CPU або мікросплесків у WAN. `fast-reroute per-prefix` заздалегідь записує безпетльовий шлях відновлення `Feasible Successor` у CEF/апаратний FIB, тож перемикання слідує за апаратним падінням лінка або апаратним BFD замість таймерів протоколу. Проте FRR не захищає, якщо жоден сусід не проходить `RD < FD`, а багатокрокові збої L2 без BFD досі чекають завершення Hello/Hold.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому архітектор корпоративної мережі ніколи не повинен використовувати `timers active-time disabled` як постійний обхідний шлях для флепів SIA?',
          a: 'Вимкнення `active-time` приховує симптом (скидання сусіда `%DUAL-3-SIA`), залишаючи префікс назавжди замороженим у стані `Active`. Уражені маршрутизатори безкінечно чекають загублених Reply, відмовляючись збігатися на дійсні альтернативні маршрути або відкликати застарілі записи до ручного втручання в процес.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення проходження/провалу Feasibility Condition та ізоляція завислого SIA-запиту',
        objectives: [
          'Перевірити нерівність `FD` проти `RD` (`RD < FD`) на паралельних лінках і підтвердити запис шляху відновлення `fast-reroute per-prefix`.',
          'Спостерігати прапорці `Active`-запитів (`Q`, `r`, `s`) і поведінку `SIA-Query` при фільтрації RTP Reply.'
        ],
        steps: [
          'Побудуйте трикутник із 3 маршрутизаторів (`R1–R2–R3`), встановивши на `R1–R3` вищий `delay`, ніж на `R1–R2–R3`, і виконайте `show ip eigrp topology all-links` на `R1` для порівняння `RD` та `FD`.',
          'Підкрутіть `delay` на `R2–R3`, щоб `R3` провалив `RD < FD`, вимкніть `R1–R2` і зафіксуйте поширення `Active`-запитів перед відновленням.',
          'Заблокуйте вхідний unicast protocol 88 `Reply` від `R3` до `R1`, вимкніть loopback на `R3` та спостерігайте перехід у `show ip eigrp topology active` через `SIA-Query` (прапорець `s`) на 90-й секунді.'
        ]
      }
    },
    {
      title: 'Automat skończony EIGRP DUAL, Feasibility Condition, zasięg zapytań Active oraz analiza przyczyn SIA',
      designBrief:
        'Opanuj automat skończony DUAL — rozróżniaj Feasible Distance i Reported Distance, wymuszaj bezpętlowe ścieżki zapasowe wg Feasibility Condition, ograniczaj rozprzestrzenianie zapytań Active i izoluj awarie Stuck-in-Active (SIA).',
      overview:
        'Enhanced Interior Gateway Routing Protocol (EIGRP) powierza wybór ścieżek bez pętli oraz szybkie lokalne przełączanie algorytmowi Diffusing Update Algorithm (DUAL). Wstępnie wyliczony Feasible Successor pozwala na lokalne przełączenie płaszczyzny sterowania bez odpytywania sąsiadów, ale utrata ostatniego ważnego Successora bez Feasible Successora przełącza prefiksy ze stanu Passive do Active i rozsyła DUAL Query do każdego sąsiada non-stub w oczekiwaniu na Reply. Gdy asymetryczna utrata pakietów, przeciążone kolejki CoPP lub nieograniczony zasięg zapytań opóźniają Reply ponad timer active-time, sesje zrywają się z resetem Stuck-in-Active (SIA), zamieniając lokalne wahania WAN w awarię całego kampusu.',
      keyConcepts: [
        {
          term: 'Feasible Distance (FD) vs Reported Distance (RD / AD)',
          detail:
            'Reported Distance (`RD`) to metryka złożona rozgłaszana przez sąsiada nadrzędnego do sieci docelowej. Feasible Distance (`FD`) to najniższa historyczna lokalna metryka całkowita (`RD + lokalny koszt łącza`) dla danego prefiksu od czasu ostatniego wyjścia ze stanu `Active`; `FD` maleje wyłącznie w stanie `Passive` i resetuje się dopiero po lokalnym przeliczeniu.'
        },
        {
          term: 'Feasibility Condition (FC: RD < FD) i dowód braku pętli',
          detail:
            'Ścieżka sąsiada kwalifikuje się jako bezpętlowy Feasible Successor (`FS`) wtedy i tylko wtedy, gdy jego `RD` jest ostro mniejsza od bieżącej wartości `FD` lokalnego routera (`RD < FD`). Ponieważ sąsiad nadrzędny o własnym dystansie mniejszym niż nasz najlepszy historyczny dystans nie może kierować ruchu z powrotem przez nas, DUAL gwarantuje natychmiastową gotowość trasy zapasowej bez czekania na zalewanie sieci.'
        },
        {
          term: 'Stan Passive vs Active oraz zasięg rozsyłania Query',
          detail:
            'Gdy Successor zawiedzie przy istniejącym `FS` w tabeli topologii EIGRP, DUAL promuje `FS` lokalnie w stanie `Passive` — wprowadzając wyłącznie opóźnienie programowania sprzętowego FIB (`dziesiątki do niskich setek ms` z BFD lub detekcją L1, bez obietnicy zerowej utraty w każdym scenariuszu). Przy braku `FS` spełniającego `RD < FD`, DUAL oznacza prefiks jako `Active`, blokuje trasę i wysyła niezawodne pakiety `Query` do wszystkich sąsiadów non-stub aż do otrzymania wszystkich `Reply`.'
        },
        {
          term: 'SIA-Query / SIA-Reply i cykl życia Active-Time (180s / 90s)',
          detail:
            'Domyślnie (`timers active-time 3`) EIGRP oczekuje 180 sekund na brakujące odpowiedzi `Reply`. W połowie czasu (90 sekund) router pytający wysyła ukierunkowany `SIA-Query`; jeśli sąsiad odpowie `SIA-Reply`, sesja pozostaje aktywna na czas dalszych zapytań w górę drzewa. Brak `SIA-Reply` lub `Reply` po 180 sekundach rejestruje `%DUAL-3-SIA` i zrywa sąsiedztwo.'
        },
        {
          term: 'Nierównokosztowy Variance DUAL i IP FRR (LFA)',
          detail:
            '`variance <1-128>` instaluje wiele ścieżek ECMP/UCMP w RIB wyłącznie dla sąsiadów spełniających już Feasibility Condition (`RD < FD`), których łączna metryka mieści się w `variance * FD`. EIGRP IP FRR (`fast-reroute per-prefix`) programuje najlepszą ścieżkę naprawczą `FS` w CEF/sprzętowym FIB przed wystąpieniem awarii.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed strojeniem EIGRP DUAL w produkcji ujednolić wartości K na wszystkich routerach systemu autonomicznego, wdróż `passive-interface default` na wszystkich VLAN-ach użytkowników i serwerów (aby Query nie blokowały się na podsieciach hostów) i udokumentuj dokładne granice zapytań w punktach dystrybucji WAN.',
        'Ograniczenia platformy: przełączniki Catalyst 9300/9500 UADP polegają na aktualizacjach sąsiedztwa IOSd/FED (ścieżki naprawcze `fast-reroute` zużywają dodatkowe wpisy FIB/przyległości), podczas gdy routery Catalyst 8300/8500 i ASR1K QFP skalują wyższą liczbę jednoczesnych sesji DUAL i wspierają sprzętowo odciążany BFD do `50ms x 3`. Zawsze utrzymuj spójne `maximum-prefix` i `timers active-time` między rdzeniem a oddziałami.',
        'Ostrzeżenie o ryzyku operacyjnym: wyłączenie `active-time` (`timers active-time disabled`) lub ślepe wydłużanie timera maskuje jednokierunkowe straty MTU/ACL i na stałe zamraża prefiksy w stanie `Active`, blokując konwergencję na działające ścieżki alternatywne. Ponadto przełączenie na `Feasible Successor` NIE zapewnia zerowej utraty pakietów w każdym trybie awarii — wieloskokowe usterki L2 bez BFD lub fizycznego zaniku nośnika nadal czekają na wygaśnięcie Hello/Hold (`15s` domyślnie).',
        'Deterministyczny rollback: przed zmianami zapisz migawki `show ip eigrp topology all-links` i `show ip eigrp neighbors detail`. Jeśli korekty `timers`, `variance` lub `fast-reroute` wywołają oscylację tras albo przepełnienie RIB, wycofaj przez `no fast-reroute per-prefix`, `variance 1` oraz `timers active-time 3` albo przywróć atomowo przez `configure replace flash:pre_eigrp.cfg force`.'
      ],
      cliTitles: [
        'Utwardzanie Named EIGRP DUAL w IOS-XE, Per-Prefix FRR oraz limity zapytań i prefiksów',
        'Diagnostyka topologii DUAL, zapytań Active i SIA z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show ip eigrp topology 10.44.0.0/16` potwierdza stan `Passive` z przygotowaną ścieżką `Repair Path` przez `HundredGigE1/0/50`, której `RD (1310720)` jest ostro `< FD (1638400)`, natomiast `show ip eigrp topology active` wykazuje `10.88.12.0/24` oczekujące na `Tunnel10` (`r, Q, s`) po wysłaniu `SIA-Query`.',
      comparisonTable: {
        title: 'Stany trasy DUAL i mechanizmy odtwarzania',
        headers: ['Scenariusz', 'Sprawdzany warunek', 'Działanie DUAL', 'Profil konwergencji i ryzyka'],
        rows: [
          ['Dostępny Feasible Successor', '`RD(backup) < FD(current)`', 'Pozostaje w `Passive`; promuje FS (lub aktywuje FRR)', 'Subsekundowe po awarii łącza/BFD; zero pakietów Query'],
          ['Zapas nie spełnia Feasibility Check', '`RD(backup) >= FD(current)`', 'Przechodzi do `Active`; wysyła `Query` do sąsiadów non-stub', 'Konwergencja ograniczona wieloskokowym RTT Query/Reply'],
          ['Otrzymano wszystkie Reply', 'Wszystkie flagi `r` czyste przed `active-time`', 'Wybiera nowego Successora o najniższej metryce, aktualizuje `FD`', 'Wraca do `Passive`; możliwa chwilowa czarna dziura w `Active`'],
          ['Brak Reply w 90s / 180s', 'Jednokierunkowa strata / zrzut CoPP / głęboki łańcuch', 'Wysyła `SIA-Query` w 90s; resetuje sąsiada w 180s (`%DUAL-3-SIA`)', 'Kaskadowe resety sąsiedztw w nieograniczonych topologiach WAN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Na `Core-R1` podczas każdego krótkiego rozłączenia oddziału powtarza się komunikat `%DUAL-3-SIA: Route 10.88.12.0/24 stuck-in-active state in IP-EIGRP 100`',
          causes: [
            'Oddziały WAN nie są skonfigurowane jako `eigrp stub` i nie posiadają granic sumaryzacji, zmuszając `Core-R1` do rozsyłania DUAL Query przez wolne tunele WAN.',
            'Asymetryczna niezgodność MTU lub limity ACL/CoPP na `Tunnel10` odrzucają większe pakiety unicast EIGRP `Reply` i `SIA-Reply`, podczas gdy małe 60-bajtowe multicast Hello utrzymują sesję.'
          ],
          resolution: [
            'Sprawdź `show ip eigrp topology active`, aby wskazać nieodpowiadającego sąsiada (flagi `r` i `s`), oraz przetestuj dwukierunkowe unicast MTU (`ping <peer> size 1400 df-bit`) przez łącze WAN.',
            'Skonfiguruj `eigrp stub` w oddziałach i `summary-address` na hubach dystrybucyjnych w celu ograniczenia zapytań oraz usuń problem MTU/CoPP blokujący niezawodne pakiety EIGRP RTP.'
          ]
        },
        {
          symptom:
            'W `topology base` skonfigurowano `variance 2`, ale `show ip route 10.44.0.0` instaluje tylko jeden next-hop mimo że ścieżka zapasowa w `show ip eigrp topology all-links` ma metrykę `1.4 * FD`',
          causes: [
            'Ścieżka zapasowa nie spełnia warunku Feasibility Condition (`RD >= FD`), więc DUAL wyklucza ją ze statusu `Feasible Successor` — a `variance` bezwzględnie ignoruje niespełniające warunku łącza w celu uniknięcia pętli.'
          ],
          resolution: [
            'Porównaj `RD` sąsiada zapasowego z bieżącym `FD` w `show ip eigrp topology all-links`.',
            'Skoryguj czysto `delay` łącza na ścieżce nadrzędnej, aby ścieżka zapasowa spełniła `RD < FD`, lub pozostaw deterministyczny routing active/standby bez wymuszania niebezpiecznego podziału ruchu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź, jak DUAL decyduje czy po awarii ścieżki głównej pozostać w stanie Passive, czy uruchomić sieciowe zapytania Active, i wyjaśnij matematyczny dowód braku pętli.',
          a: 'Gdy Successor zawiedzie, DUAL przeszukuje tabelę topologii pod kątem ścieżki zapasowej spełniającej Feasibility Condition (`Reported Distance < bieżąca Feasible Distance`). Jeśli istnieje, staje się natychmiast nowym Successorem w stanie `Passive` bez wysyłania zapytań Query. Brak pętli wynika z faktu, że `FD` rejestruje nasz najlepszy historyczny dystans do celu: żaden sąsiad z własnym `RD` ostro mniejszym niż nasze `FD` nie może kierować ruchu z powrotem przez nas (w przeciwnym razie jego `RD` przekraczałoby nasze `FD`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego dwa routery mogą godzinami utrzymywać sesję EIGRP bez żadnych strat Hello/Hold, a mimo to ulec resetowi `%DUAL-3-SIA` natychmiast po zaniku podsieci za jednym z nich?',
          a: 'Pakiety EIGRP Hello to niewielkie ramki multicast (`224.0.0.10`) bez potwierdzeń RTP, natomiast Query, Update i Reply korzystają z Reliable Transport Protocol (`RTP`) z numeracją sekwencyjną unicast i większym ładunkiem. Czarne dziury Path MTU, asymetryczne reguły zapory blokujące unicast IP protocol 88 albo zrzuty `CoPP` na niezawodnym ruchu EIGRP przepuszczają Hello, lecz po cichu odrzucają `Reply` oraz `SIA-Reply` aż do wygaśnięcia 180-sekundowego `active-time`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `fast-reroute per-prefix all` w EIGRP jest bezpieczniejsze niż agresywne skracanie `hello-interval 1 / hold-time 3` na łączach WAN i gdzie FRR nadal ma ograniczenia?',
          a: 'Obniżenie Hello/Hold EIGRP do 1s/3s powoduje fałszywe zrywanie sesji podczas krótkich skoków CPU lub mikroimpulsów w sieci WAN. `fast-reroute per-prefix` z wyprzedzeniem wpisuje bezpętlową ścieżkę naprawczą `Feasible Successor` do CEF/sprzętowego FIB, dzięki czemu przełączenie następuje po sprzętowej detekcji awarii portu lub BFD zamiast oczekiwania na timery protokołu. FRR nie chroni jednak, gdy żaden sąsiad nie przechodzi `RD < FD`, a wieloskokowe awarie L2 bez BFD nadal czekają na wygaśnięcie Hello/Hold.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego architekt sieci nigdy nie powinien traktować `timers active-time disabled` jako stałego obejścia dla zrywających się sesji SIA?',
          a: 'Wyłączenie `active-time` ukrywa objaw (reset sąsiada `%DUAL-3-SIA`), ale pozostawia prefiks bezterminowo zamrożony w stanie `Active`. Dotknięte routery czekają w nieskończoność na utracone pakiety Reply, odmawiając konwergencji na poprawne trasy alternatywne lub wycofania nieaktualnych tras do czasu ręcznej interwencji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie zaliczenia/odrzucenia Feasibility Condition oraz izolacja zablokowanego zapytania SIA',
        objectives: [
          'Zweryfikować nierówność `FD` vs `RD` (`RD < FD`) na łączach równoległych i potwierdzić instalację ścieżki `fast-reroute per-prefix`.',
          'Zaobserwować flagi zapytań `Active` (`Q`, `r`, `s`) i mechanizm `SIA-Query` przy filtrowaniu pakietów RTP Reply.'
        ],
        steps: [
          'Zbuduj trójkąt 3 routerów (`R1–R2–R3`), ustawiając wyższy `delay` na `R1–R3` niż na `R1–R2–R3`, i wykonaj `show ip eigrp topology all-links` na `R1` w celu porównania `RD` i `FD`.',
          'Dostosuj `delay` na `R2–R3`, aby `R3` przestał spełniać `RD < FD`, wyłącz `R1–R2` i przeanalizuj propagację zapytań `Active` przed przywróceniem łącza.',
          'Zablokuj przychodzący ruch unicast protocol 88 `Reply` z `R3` do `R1`, wyłącz interfejs loopback na `R3` i obserwuj przejście w `show ip eigrp topology active` przez `SIA-Query` (flaga `s`) po 90s.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. rt-eigrp-named-wide-metrics
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-eigrp-named-wide-metrics',
    {
      title: 'Класичний проти іменованого режиму EIGRP (Named Mode), 64-бітні Wide Metrics, rib-scale і безпечна міграція',
      designBrief:
        'Усуньте сліпоту класичних 32-бітних метрик EIGRP на лінках 10G/25G/40G/100G за допомогою 64-бітних Wide Metrics у Named Mode, пікосекундної роздільної здатності затримки, metric rib-scale та безперебійного переходу eigrp upgrade-cli.',
      overview:
        'Класичний EIGRP обчислює 32-бітну композитну метрику з верхньою межею 10 Gbps (`10^7 / 10,000,000 kbps = 1`), через що канали 10G, 25G, 40G і 100G стають математично нерозрізненими — нерідко спрямовуючи трафік кампусного ядра через повільні 10G-резерви з такою самою кількістю хопів. Named EIGRP запроваджує уніфіковану багатоадресну конфігурацію (`router eigrp <NAME>`), автентифікацію SHA-256 та 64-бітні Wide Metrics із пікосекундною точністю затримки (множник масштабування `65536`) і параметром `metric rib-scale` (типово `128`) для коректного стиснення 64-бітних метрик у 32-бітну таблицю IPv4 RIB.',
      keyConcepts: [
        {
          term: 'Класична 32-бітна стеля смуги пропускання (злиття від 10 Gbps)',
          detail:
            'Класичний EIGRP рахує `256 * ((10^7 / min_bw_kbps) + sum_delay_tens_us)` за `K1=1, K3=1`. Оскільки цілочисельне ділення обнуляє дроби для `10^7 / 25,000,000` (`25G`) і `10^7 / 100,000,000` (`100G`) до `0` (із примусовим округленням до `1`), класичний EIGRP бачить інтерфейси 10G, 25G, 40G та 100G як ідентичні за смугою, доки інженери вручну не перевизначать `delay`.'
        },
        {
          term: 'Формула 64-бітних Wide Metrics і пікосекундна затримка',
          detail:
            'Named EIGRP обчислює throughput (`(10^7 * 65536) / min_bw_kbps`) і latency (`(delay_picoseconds * 65536) / 10^6`) у 64-бітному регістрі при `K1=1, K3=1, K6=0` (плюс опційні розширені атрибути `K6` для джитера/енергії). Канал 100G дає компонент смуги `6553` проти `65536` для 10G — відновлюючи точне розрізнення аж до `655 Tbps`.'
        },
        {
          term: 'metric rib-scale (перетворення 64-бітної топології в 32-бітний RIB)',
          detail:
            'Оскільки RIB IPv4/IPv6 в IOS-XE зберігає лише 32-бітне поле метрики, Named EIGRP ділить 64-бітну Wide Metric на `metric rib-scale` (типово `128`) перед записом у `show ip route`. Зниження `rib-scale` загрожує переповненням 32-бітної стелі RIB (`4,294,967,295`) на повільних WAN-лініях, а неузгоджений `rib-scale` на межах редистрибуції спотворює порівняння зовнішніх маршрутів.'
        },
        {
          term: 'Ієрархія Named Mode (af-interface та topology base)',
          detail:
            'Named Mode об’єднує адресні сімейства IPv4, IPv6 і VRF під однією секцією `router eigrp <VIRTUAL-INSTANCE>`, чітко розмежовуючи інтерфейсні налаштування сусідства (`af-interface`: `passive-interface`, `authentication mode hmac-sha-256`, `split-horizon`, `summary-address`) та політику таблиці маршрутизації (`topology base`: `redistribute`, `distribute-list`, `variance`, `fast-reroute`).'
        },
        {
          term: 'Сумісність Classic/Named та команда eigrp upgrade-cli',
          detail:
            'Named EIGRP автоматично розпізнає класичних сусідів і знижує масштаб TLV — проте змішані домени Wide/Classic деградують до класичної точності на хопах без Wide Metric TLV, доки `metric version 64bit` не запрацює наскрізно. Виконання `eigrp upgrade-cli <NAME>` перетворює класичні блоки на синтаксис Named на льоту.'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте всі K-значення, `distribute-list`, `offset-list` та ручні перевизначення `delay` на кожному маршрутизаторі AS перед переходом до Named EIGRP. Пам’ятайте, що числові поправки `offset-list` від класичного режиму стають майже непомітними (`розбавленими у 128 разів`) у 64-бітному масштабі Wide Metrics, якщо їх не замінити налаштуваннями смуги/затримки або `route-map`.',
        'Обмеження платформи: Catalyst 9300/9500/9600 і Catalyst 8300/8500 на IOS-XE 17.15 підтримують повні Named EIGRP Wide Metrics та автентифікацію `hmac-sha-256`. Старі філіальні маршрутизатори на IOS до 15.x не вміють розбирати Wide Metric TLV (`K1..K6`), примусово знижуючи ці конкретні сусідства до 32-бітних Classic TLV.',
        'Попередження про операційний ризик: запуск `eigrp upgrade-cli` у продакшені здатен викликати коротку ресинхронізацію сусідів, якщо змінюється синтаксис інтерфейсної автентифікації чи stub, а зміна `metric rib-scale` негайно перебудовує метрики RIB (потенційно змінюючи пріоритет при змішаній редистрибуції). Ніколи не змішуйте нестандартні K-значення (`metric weights`) між пірами Named і Classic.',
        'Детермінований відкат: збережіть повну класичну конфігурацію у `flash:pre_named_eigrp.cfg` перед запуском `eigrp upgrade-cli`. Оскільки в IOS-XE немає зворотної команди `downgrade-cli`, відкат потребує застосування `configure replace flash:pre_named_eigrp.cfg force` у погодженому вікні обслуговування.'
      ],
      cliTitles: [
        'Двостекова конфігурація Named EIGRP із Wide Metrics, SHA-256 та налаштуванням rib-scale',
        'Команда міграції на місці та перевірка Wide Metrics зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show eigrp address-family ipv4 protocols` підтверджує `Metric version: 64bit` із `Metric rib-scale: 128`, а `show eigrp address-family ipv4 topology` чітко відрізняє `100G` (`FD 1310720`, `RIB 10240`) від `10G` (`6553600`) без ручної підкрутки `delay` інтерфейсів.',
      comparisonTable: {
        title: 'Порівняння Classic EIGRP та Named EIGRP Mode',
        headers: ['Функція / Поведінка', 'Classic Mode (`router eigrp <AS>`)', 'Named Mode (`router eigrp <NAME>`)'],
        rows: [
          ['Розрядність метрики та стеля швидкості', '32-бітна (межа `10 Gbps`; 10G/25G/100G рівні)', '64-бітні Wide Metrics (розрізнення до `655 Tbps`)'],
          ['Роздільна здатність затримки', 'Одиниці по `10 microseconds` (CLI `delay`)', 'Внутрішні `picoseconds` (`bandwidth`/`delay` помножені на `65536`)'],
          ['Підтримка автентифікації', 'Лише MD5 key-chain', 'MD5 + `HMAC-SHA-256` на рівні `af-interface`'],
          ['Організація конфігурації', 'Розкидана між `router eigrp` та інтерфейсами `ip ... eigrp`', 'Централізовано в `af-interface` і `topology base`'],
          ['VRF та Dual-Stack', 'Окремий процес `ipv6 router eigrp`', 'Єдина інстанція для IPv4, IPv6 і багатьох VRF']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після міграції пари розподілу на Named EIGRP трафік досі ділиться порівну між основним `100G`-транком і резервним `10G`-лінком',
          causes: [
            'Нижній комутатор досі працює в Classic EIGRP (або сумісності `metric version 32bit`), змушуючи Named-маршрутизатор приймати масштабовані класичні метрики, де 100G і 10G однакові.',
            'Збережений від старої конфігурації параметр `delay` штучно завищив метрику шляху 100G.'
          ],
          resolution: [
            'Перевірте, що `show eigrp address-family ipv4 protocols` звітує `Metric version: 64bit` на ВСІХ пірах уздовж тракту, і перевірте `show interface` на наявність застарілих ручних перевизначень `delay`.',
            'Завершіть `eigrp upgrade-cli` на решті Classic-сусідів для наскрізної роботи 64-бітних TLV.'
          ]
        },
        {
          symptom:
            'Зовнішні маршрути, редистрибуйовані з EIGRP із ручними штрафами `offset-list`, раптово змінюють пріоритет після оновлення одного маршрутизатора ядра до Named Mode',
          causes: [
            'Цілочислові прирости застарілих `offset-list` (наприклад, `+5000`) додаються до 64-бітної Wide Metric до ділення на `rib-scale 128`, зменшуючи свій відносний вплив приблизно в `256x` разів порівняно з 32-бітним Classic.'
          ],
          resolution: [
            'Видаліть застарілі налаштування `offset-list` перед впровадженням Named Mode та замініть їх на чисте регулювання інтерфейсних `bandwidth`/`delay` або політики `summary-metric` / `route-map`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть точну математику, через яку класичний 32-бітний EIGRP ламається на кампусних ядрах 25G/40G/100G, і як Named Mode Wide Metrics відновлює детермінований вибір основного/ECMP шляху.',
          a: 'Класичний EIGRP розраховує вартість смуги як `(10^7 / min_bw_kbps) * 256`. Будь-який інтерфейс швидший за `10 Gbps` (`10,000,000 kbps`) дає частку `10^7 / bw` меншу за `1`, яку цілочисельна арифметика округлює до `1`, роблячи 10G, 25G, 40G і 100G однаковими. Wide Metrics запроваджує множник `65536` (`(10^7 * 65536) / bw_kbps`) та пікосекундну затримку (`delay_ps * 65536 / 10^6`) у 64-бітних регістрах, чітко ранжуючи 100G (`6553`) попереду 40G (`16384`), 25G (`26214`) і 10G (`65536`).',
          difficulty: 'Principal'
        },
        {
          q: 'Яку функцію виконує `metric rib-scale 128` у Named EIGRP і що станеться, якщо два маршрутизатори в одному домені мають різні значення `rib-scale`?',
          a: '`metric rib-scale` ділить 64-бітну композитну метрику DUAL, щоб вона помістилася в 32-бітний IPv4/IPv6 RIB IOS-XE (`show ip route`). Оскільки сусіди EIGRP обмінюються сирими векторами Wide Metric (смугою пропускання та пікосекундною затримкою), а не поділеними значеннями RIB, розбіжний `rib-scale` не ламає сам розрахунок шляхів EIGRP, але породжує сильно розбіжні метрики RIB при порівнянні маршрутів на межах редистрибуції чи в моніторингу SNMP/телеметрії.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому команда `eigrp upgrade-cli` загалом безпечна для синтаксису, але все одно вимагає вилучення `offset-list` і перевірки автентифікації перед запуском у продакшені?',
          a: '`eigrp upgrade-cli` автоматично конвертує класичні інтерфейсні й процесні команди в `af-interface` і `topology base`, зберігаючи номери AS і router-ID. Проте числові зміщення `offset-list` втрачають вагу у 64-бітній шкалі, а будь-яка ручна невідповідність `ip authentication` на учасниках стеку/SVL або пропущений `passive-interface` може перервати сусідства під час конвертації.',
          difficulty: 'Senior'
        },
        {
          q: 'Які операційні переваги, окрім 64-бітних метрик, виправдовують упровадження Named EIGRP навіть на філіальних маршрутизаторах Catalyst 8200 із лінками 1G/10G?',
          a: 'Named Mode є єдиним синтаксисом EIGRP із підтримкою автентифікації `HMAC-SHA-256` (відповідність сучасним аудитам безпеки, що забороняють MD5), об’єднує адресні сімейства IPv4/IPv6/VRF у єдиному блоці та забезпечує чистіше керування інтерфейсами (`af-interface default` -> `passive-interface`) замість розкидання команд по десятках SVI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Конвертація Classic EIGRP у Named Mode та перевірка Wide Metrics 10G проти 100G',
        objectives: [
          'Продемонструвати нерозрізнення 10G проти 100G у Classic EIGRP і виправлення через `eigrp upgrade-cli`.',
          'Обчислити та перевірити `RIB Metric = Wide FD / 128` між `show eigrp address-family ipv4 topology` і `show ip route`.'
        ],
        steps: [
          'Налаштуйте Classic `router eigrp 200` між двома маршрутизаторами з паралельними інтерфейсами `10G` (`bandwidth 10000000`) та `100G` (`bandwidth 100000000`) з однаковим delay і переконайтеся, що ECMP встановлює обидва лінки.',
          'Збережіть резервну копію (`copy running-config flash:pre_named_eigrp.cfg`), виконайте `eigrp upgrade-cli CORE_FABRIC` на обох вузлах і перевірте `Metric version: 64bit`.',
          'Перегляньте `show eigrp address-family ipv4 topology` та `show ip route`, довівши, що `100G` стає єдиним Successor, а `RIB Metric` дорівнює `Wide FD / 128`.'
        ]
      }
    },
    {
      title: 'Klasyczny vs nazwany tryb EIGRP (Named Mode), 64-bitowe Wide Metrics, rib-scale i bezpieczna migracja',
      designBrief:
        'Wyeliminuj ślepotę klasycznych 32-bitowych metryk EIGRP na łączach 10G/25G/40G/100G za pomocą 64-bitowych Wide Metrics w trybie Named Mode, pikosekundowej rozdzielczości opóźnień, metric rib-scale oraz bezprzerwowej migracji eigrp upgrade-cli.',
      overview:
        'Klasyczny EIGRP wylicza 32-bitową metrykę złożoną z limitem 10 Gbps (`10^7 / 10,000,000 kbps = 1`), przez co łącza 10G, 25G, 40G i 100G stają się matematycznie nierozróżnialne w wyborze ścieżek — kierując często ruch rdzenia kampusu przez wolne zapasy 10G o tej samej liczbie przeskoków. Named EIGRP wprowadza zunifikowaną konfigurację wieloadresową (`router eigrp <NAME>`), uwierzytelnianie SHA-256 oraz 64-bitowe Wide Metrics z pikosekundową granularnością opóźnienia (stała skalująca `65536`) i parametrem `metric rib-scale` (domyślnie `128`) kompresującym 64-bitowe ścieżki do 32-bitowej tabeli IPv4 RIB.',
      keyConcepts: [
        {
          term: 'Klasyczny limit 32-bitowej przepustowości (zrównanie powyżej 10 Gbps)',
          detail:
            'Klasyczny EIGRP oblicza `256 * ((10^7 / min_bw_kbps) + sum_delay_tens_us)` przy `K1=1, K3=1`. Ponieważ dzielenie całkowite obcina `10^7 / 25,000,000` (`25G`) oraz `10^7 / 100,000,000` (`100G`) do `0` (podciągane do `1`), klasyczny EIGRP widzi interfejsy 10G, 25G, 40G i 100G jako identyczne przepustowościowo bez ręcznego nadpisywania `delay`.'
        },
        {
          term: 'Formuła 64-bitowych Wide Metrics i pikosekundowe opóźnienie',
          detail:
            'Named EIGRP skaluje przepustowość (`(10^7 * 65536) / min_bw_kbps`) i opóźnienie (`(delay_picoseconds * 65536) / 10^6`) w rejestrze 64-bitowym przy `K1=1, K3=1, K6=0` (oraz opcjonalne atrybuty `K6` dla jittera/energii). Łącze 100G generuje składnik przepustowości `6553` wobec `65536` dla 10G — przywracając dokładne różnicowanie aż do `655 Tbps`.'
        },
        {
          term: 'metric rib-scale (przekład 64-bitowej topologii na 32-bitowy RIB)',
          detail:
            'Ponieważ RIB IPv4/IPv6 w IOS-XE przechowuje wyłącznie 32-bitowe pole metryki, Named EIGRP dzieli 64-bitową metrykę Wide Metric przez `metric rib-scale` (domyślnie `128`) przed zapisaniem tras w `show ip route`. Obniżenie `rib-scale` grozi przepełnieniem 32-bitowego limitu RIB (`4,294,967,295`) na wolnych łączach WAN, a niespójne `rib-scale` na granicach redystrybucji zniekształca porównania tras zewnętrznych.'
        },
        {
          term: 'Hierarchia Named Mode (af-interface i topology base)',
          detail:
            'Tryb Named konsoliduje rodziny adresowe IPv4, IPv6 i VRF w jednej sekcji `router eigrp <VIRTUAL-INSTANCE>`, wyraźnie rozdzielając interfejsowe parametry sąsiedztwa (`af-interface`: `passive-interface`, `authentication mode hmac-sha-256`, `split-horizon`, `summary-address`) od polityk tablicy routingu (`topology base`: `redistribute`, `distribute-list`, `variance`, `fast-reroute`).'
        },
        {
          term: 'Współpraca Classic/Named oraz polecenie eigrp upgrade-cli',
          detail:
            'Named EIGRP automatycznie wykrywa klasycznych sąsiadów i skaluje w dół TLV — jednak mieszane domeny Wide/Classic tracą precyzję na przeskokach bez Wide Metric TLV, dopóki `metric version 64bit` nie działa od końca do końca. Wykonanie `eigrp upgrade-cli <NAME>` konwertuje klasyczne bloki do składni Named w locie.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zweryfikuj wszystkie wartości K, `distribute-list`, `offset-list` i ręczne nadpisania `delay` na każdym routerze w AS przed wdrożeniem Named EIGRP. Pamiętaj, że wartości `offset-list` dopasowane do skali Classic stają się znikome (`rozcieńczone 128-krotnie`) w 64-bitowej skali Wide Metrics bez przeliczenia na pasmo/opóźnienie lub `route-map`.',
        'Ograniczenia platformy: Catalyst 9300/9500/9600 oraz Catalyst 8300/8500 w IOS-XE 17.15 w pełni wspierają Named EIGRP Wide Metrics i uwierzytelnianie `hmac-sha-256`. Starsze routery oddziałowe z IOS sprzed 15.x nie dekodują Wide Metric TLV (`K1..K6`), wymuszając spadek do 32-bitowego skalowania Classic na tych konkretnych sąsiedztwach.',
        'Ostrzeżenie o ryzyku operacyjnym: uruchomienie `eigrp upgrade-cli` na działającym routerze może wywołać krótką resynchronizację sąsiedztwa, jeśli w trakcie konwersji zmieni się składnia uwierzytelniania lub stub, a modyfikacja `metric rib-scale` natychmiast przelicza metryki RIB (potencjalnie zmieniając preferencje wobec OSPF/BGP na granicach redystrybucji). Nigdy nie mieszaj niestandardowych wag K (`metric weights`) między sąsiadami Named i Classic.',
        'Deterministyczny rollback: zapisz pełną konfigurację Classic do `flash:pre_named_eigrp.cfg` przed użyciem `eigrp upgrade-cli`. Ponieważ IOS-XE nie udostępnia komendy `downgrade-cli`, wycofanie wymaga przywrócenia przez `configure replace flash:pre_named_eigrp.cfg force` w uzgodnionym oknie serwisowym.'
      ],
      cliTitles: [
        'Dwustackowa konfiguracja Named EIGRP z Wide Metrics, SHA-256 i własnym rib-scale',
        'Polecenie migracji w miejscu i weryfikacja Wide Metrics z symulowanym wynikiem'
      ],
      expected:
        'Simulated evidence: `show eigrp address-family ipv4 protocols` potwierdza `Metric version: 64bit` przy `Metric rib-scale: 128`, a `show eigrp address-family ipv4 topology` precyzyjnie rozróżnia `100G` (`FD 1310720`, `RIB 10240`) od `10G` (`6553600`) bez ręcznych modyfikacji `delay` na interfejsach.',
      comparisonTable: {
        title: 'Porównanie Classic EIGRP vs Named EIGRP Mode',
        headers: ['Cecha / Zachowanie', 'Classic Mode (`router eigrp <AS>`)', 'Named Mode (`router eigrp <NAME>`)'],
        rows: [
          ['Szerokość metryki i limit prędkości', '32-bitowa (limit `10 Gbps`; 10G/25G/100G równe)', '64-bitowe Wide Metrics (rozróżnia do `655 Tbps`)'],
          ['Rozdzielczość opóźnienia', 'Jednostki `10 microseconds` (CLI `delay`)', 'Wewnętrzne `picoseconds` (`bandwidth`/`delay` mnożone przez `65536`)'],
          ['Obsługa uwierzytelniania', 'Wyłącznie MD5 key-chain', 'MD5 + `HMAC-SHA-256` w sekcji `af-interface`'],
          ['Zakres konfiguracji', 'Rozproszony między `router eigrp` a interfejsy `ip ... eigrp`', 'Scentralizowany w `af-interface` oraz `topology base`'],
          ['VRF i Dual-Stack', 'Osobny proces `ipv6 router eigrp`', 'Zunifikowane IPv4, IPv6 i wiele VRF w jednej instancji']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po migracji pary dystrybucyjnej do Named EIGRP ruch nadal rozkłada się równomiernie między głównym trunkiem `100G` a łączem zapasowym `10G`',
          causes: [
            'Sąsiedni przełącznik nadal działa w Classic EIGRP (lub w zgodności `metric version 32bit`), powodując przyjmowanie przeskalowanych metryk klasycznych, gdzie 100G i 10G mają ten sam składnik przepustowości.',
            'Pozostawione po migracji ręczne ustawienie `delay` na interfejsie sztucznie zawyżyło metrykę łącza 100G.'
          ],
          resolution: [
            'Zweryfikuj, czy `show eigrp address-family ipv4 protocols` zgłasza `Metric version: 64bit` na WSZYSTKICH sąsiadach na ścieżce oraz sprawdź `show interface` pod kątem starych ręcznych wartości `delay`.',
            'Dokończ `eigrp upgrade-cli` na pozostałych sąsiadach Classic, aby zadziałały pełne 64-bitowe TLV.'
          ]
        },
        {
          symptom:
            'Trasy zewnętrzne redystrybuowane z EIGRP ze starymi karami `offset-list` nagle zamieniają preferencje po aktualizacji jednego routera rdzeniowego do Named Mode',
          causes: [
            'Starsze przyrosty całkowite `offset-list` (np. `+5000`) dodają się do 64-bitowej metryki Wide Metric przed dzieleniem przez `rib-scale 128`, zmniejszając swoją relatywną wagę ~`256-krotnie` wobec 32-bitowej skali Classic.'
          ],
          resolution: [
            'Usuń stare wpisy `offset-list` przed wdrożeniem Named Mode i zastąp je czystym dostrojeniem `bandwidth`/`delay` na interfejsach lub politykami `summary-metric` / `route-map`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij dokładną matematykę powodującą błąd klasycznego 32-bitowego EIGRP w rdzeniach kampusowych 25G/40G/100G oraz sposób, w jaki Named Mode Wide Metrics przywraca deterministyczny wybór ścieżek.',
          a: 'Klasyczny EIGRP wylicza koszt przepustowości jako `(10^7 / min_bw_kbps) * 256`. Każdy interfejs szybszy niż `10 Gbps` (`10,000,000 kbps`) daje wynik `10^7 / bw` mniejszy od `1`, co arytmetyka całkowita obcina i podnosi do `1`, zrównując 10G, 25G, 40G i 100G. Wide Metrics wprowadza mnożnik `65536` (`(10^7 * 65536) / bw_kbps`) i pikosekundowe opóźnienie (`delay_ps * 65536 / 10^6`) w rejestrach 64-bitowych, wyraźnie klasyfikując 100G (`6553`) przed 40G (`16384`), 25G (`26214`) i 10G (`65536`).',
          difficulty: 'Principal'
        },
        {
          q: 'Jaką rolę pełni `metric rib-scale 128` w Named EIGRP i co się dzieje, gdy dwa routery w tej samej domenie routingu mają różne wartości `rib-scale`?',
          a: '`metric rib-scale` dzieli 64-bitową metrykę złożoną DUAL, aby zmieścić ją w 32-bitowej tabeli IPv4/IPv6 RIB systemu IOS-XE (`show ip route`). Ponieważ sąsiedzi EIGRP wymieniają surowe składowe wektora Wide Metric (przepustowość i opóźnienie pikosekundowe), a nie podzielone liczby RIB, rozbieżne `rib-scale` nie psuje samego wyliczania ścieżek EIGRP, ale generuje niespójne metryki RIB przy porównywaniu tras na granicach redystrybucji lub w monitoringu SNMP/telemetrii.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `eigrp upgrade-cli` jest bezpieczne składniowo, lecz mimo to wymaga usunięcia `offset-list` i weryfikacji uwierzytelniania przed uruchomieniem na produkcji?',
          a: '`eigrp upgrade-cli` automatycznie tłumaczy klasyczne komendy interfejsowe i procesowe na `af-interface` i `topology base` z zachowaniem numerów AS i router-ID. Jednak liczbowe korekty `offset-list` stają się pomijalne w 64-bitowej skali Wide, a ewentualne ręczne niezgodności `ip authentication` na członkach stosu/SVL lub pominięty `passive-interface` mogą zerwać sąsiedztwo w trakcie konwersji.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie korzyści operacyjne poza 64-bitowymi metrykami uzasadniają wdrażanie Named EIGRP nawet na oddziałowych routerach Catalyst 8200 z łączami 1G/10G?',
          a: 'Named Mode jest jedynym trybem CLI EIGRP obsługującym uwierzytelnianie `HMAC-SHA-256` (wymagane przez współczesne audyty bezpieczeństwa zakazujące MD5), unifikuje rodziny adresowe IPv4/IPv6/VRF w jednej sekcji oraz wymusza czytelniejszą kontrolę interfejsów (`af-interface default` -> `passive-interface`) zamiast rozrzucania reguł po dziesiątkach SVI.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konwersja Classic EIGRP do Named Mode i weryfikacja metryk Wide 10G vs 100G',
        objectives: [
          'Zademonstrować brak rozróżnienia 10G vs 100G w Classic EIGRP oraz naprawę przez `eigrp upgrade-cli`.',
          'Obliczyć i zweryfikować `RIB Metric = Wide FD / 128` między `show eigrp address-family ipv4 topology` a `show ip route`.'
        ],
        steps: [
          'Skonfiguruj Classic `router eigrp 200` na dwóch routerach spiętych równoległymi interfejsami `10G` (`bandwidth 10000000`) i `100G` (`bandwidth 100000000`) z równym opóźnieniem i potwierdź instalację obu ścieżek w ECMP.',
          'Wykonaj kopię zapasową (`copy running-config flash:pre_named_eigrp.cfg`), uruchom `eigrp upgrade-cli CORE_FABRIC` na obu routerach i sprawdź `Metric version: 64bit`.',
          'Przeanalizuj `show eigrp address-family ipv4 topology` i `show ip route`, potwierdzając wybór `100G` jako jedynego Successora oraz zgodność `RIB Metric` z `Wide FD / 128`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. rt-eigrp-stub-summary-leak
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-eigrp-stub-summary-leak',
    {
      title: 'Проєктування EIGRP Stub (receive-only, connected, summary, leak-map), Auto-Summary та ізоляція WAN-запитів',
      designBrief:
        'Локалізуйте шторми DUAL Query у WAN та запобігайте транзиту через філії у схемах hub-and-spoke, поєднуючи TLV-прапорці EIGRP Stub, вибіркові винятки leak-map, межі агрегації Null0 та контроль auto-summary.',
      overview:
        'Великі корпоративні WAN-мережі з необмеженим EIGRP зазнають каскадних відмов під час флепів каналів, оскільки вузлові маршрутизатори пересилають DUAL Query крізь сотні філій, перетворюючи кожне падіння тунелю на багатихвилинну аварію SIA. Позначення філіальних маршрутизаторів як `eigrp stub` (типово `connected summary`) додає до пакетів EIGRP Hello прапорець Stub Peer, який наказує висхідним вузлам ніколи не надсилати туди Query і водночас забороняє транзит маршрутів через філію. Поєднання stub-ізоляції з `summary-address` + `Null0` на регіональних вузлах (і вибірковим `leak-map` для гранулярного анонсу `/25` чи `/32`) локалізує зміни топології виключно всередині відповідного сегмента.',
      keyConcepts: [
        {
          term: 'Режими EIGRP Stub (receive-only, connected, summary, static, redistributed)',
          detail:
            'Налаштування `eigrp stub` без параметрів типово активує `connected summary`, анонсуючи лише безпосередньо підключені та підсумовані префікси й блокуючи Query від висхідних сусідів. `receive-only` повністю вимикає будь-які вихідні анонси маршрутів (вимагаючи статики чи summary на хабі); `static` і `redistributed` явно дозволяють відповідні типи лише за обґрунтованої потреби.'
        },
        {
          term: 'Stub Peer TLV та механіка придушення запитів Query',
          detail:
            'Коли філіальний маршрутизатор надсилає Hello з бітом `Stub` TLV, висхідний хаб фіксує сусіда як `Stub Peer Advertising` і не додає його до таблиці очікування `Reply Status` під час DUAL Query. Це гарантує, що недоступна або перевантажена філія ніколи не спричинить `%DUAL-3-SIA` на регіональному хабі.'
        },
        {
          term: 'eigrp stub leak-map та вибірковий витік конкретних префіксів',
          detail:
            'Оскільки `eigrp stub` (або `summary-address` на хабі) пригнічує окремі компонентні/редистрибуйовані маршрути, філії з подвійним підключенням, які потребують керування трафіком на рівні вузького префікса, застосовують `eigrp stub leak-map <ROUTE-MAP>` (або `summary-address <net> <mask> leak-map <ROUTE-MAP>`) за узгодженим ACL/prefix-list.'
        },
        {
          term: 'Запобіжник Null0 у summary-address та пастка auto-summary',
          detail:
            'Команда `summary-address 10.40.0.0 255.255.0.0` на хабі зупиняє поширення DUAL Query (поки живий хоча б один компонент, хаб відповідає миттєво без розсилання далі) й інсталює локальний маршрут `Null0` (`AD 5`), щоб пакети до неіснуючих піддіапазонів відкидалися замість петляння до шлюзу за замовчуванням. Сучасний IOS-XE типово вимикає `auto-summary` (`no auto-summary`), усуваючи класові чорні діри (`10.x` через `172.16.x`).'
        },
        {
          term: 'Захист від транзиту у філіях із двома WAN-каналами',
          detail:
            'Без `eigrp stub` філія з підключенням до WAN-A та WAN-B може при розриві магістралі почати анонсувати маршрути Hub-A назад у Hub-B — затягуючи трафік ядра через вузький філіальний LTE чи широкосмуговий канал. `eigrp stub` забороняє повторний анонс вивчених динамічних маршрутів EIGRP.'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте топологію кожної філії, переконавшись, що це справжні кінцеві вузли (без транзитних EIGRP-маршрутизаторів за ними), перш ніж застосовувати `eigrp stub`; підтвердьте `no auto-summary` скрізь у мережі IOS-XE та підготуйте точні `ip prefix-list` для будь-яких винятків `leak-map`.',
        'Обмеження платформи: Catalyst 9300/9500 і Catalyst 8200/8300 підтримують тисячі записів `summary-address` і `leak-map`, обмежуючись передусім кількістю сусідів `show ip eigrp interfaces` (`100–500+` на DMVPN/WAN-хаб залежно від ОЗП/CPU моделі C8300/C8500). Врахуйте, що додавання `eigrp stub` викликає миттєвий короткий перезапуск сусідства для обміну оновленим Stub Peer TLV.',
        'Попередження про операційний ризик: застосування `eigrp stub` на комутаторі розподілу чи регіональному хабі, який мусить пропускати маршрути між двома будівлями кампусу, миттєво перекриває всі динамічні EIGRP-маршрути за ним! Аналогічно, увімкнення `eigrp stub receive-only` без налаштованого `summary-address` чи зворотного статика на хабі робить локальні мережі філії недосяжними.',
        'Детермінований відкат: тримайте відкритою консоль або позасмугове управління перед зміною `eigrp stub`, оскільки піринг EIGRP скидається для повторного узгодження можливостей. Відкат виконується видаленням `eigrp stub` під address-family (або `router eigrp`) чи зняттям `summary-address ... leak-map` при втраті компонентних маршрутів.'
      ],
      cliTitles: [
        'Філіальний Stub із винятком Leak-Map та вузлова межа агрегації Hub Summary',
        'Перевірка Stub Peer TLV, Summary Null0 та витоку зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show ip eigrp neighbors detail` підтверджує `Stub Peer Advertising (CONNECTED SUMMARY ) Routes` і `Suppressing queries` щодо `10.254.0.12`, тоді як `show ip route longer-prefixes` показує співіснування вузлового агрегату `Null0` (`10.40.0.0/16`) та витоку філіального `/24` префікса (`10.40.12.0/24`).',
      comparisonTable: {
        title: 'Матриця поведінки режимів EIGRP Stub',
        headers: ['Параметр Stub', 'Анонсується філією', 'Відповідає на висхідні Query?', 'Типова роль у мережі'],
        rows: [
          ['`connected summary` (типово)', 'Connected + ручні summary-маршрути', 'Ні (`Suppressing queries`)', 'Стандартний офіс філії або маршрутизований IDF-вузол'],
          ['`receive-only`', 'Нічого (0 анонсованих маршрутів)', 'Ні', 'Надмала філія за NAT/хабом зі статичним маршрутом'],
          ['`connected static`', 'Connected + static (наприклад, локальні мережі принтерів)', 'Ні', 'Філія з локальними статичними маршрутами за L3-комутатором'],
          ['`connected summary leak-map`', 'Connected + summaries + конкретика з `route-map`', 'Ні', 'Двоканальна філія з витоком `/24` для асиметричного входу']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після ввімкнення `eigrp stub` на філіальному маршрутизаторі з двома каналами підмережа за локальним L3-файрволом (`static route` на філії) зникає з усього ядра підприємства',
          causes: [
            'Базова команда `eigrp stub` типово обмежується лише `connected summary`, тихо приховуючи `static` і `redistributed` маршрути без явного дозволу.'
          ],
          resolution: [
            'Перевірте прапорці stub через `show ip eigrp neighbors detail` на висхідному хабі.',
            'Змініть конфігурацію на `eigrp stub connected summary static` (або додайте `leak-map` для конкретних підмереж за файрволом).'
          ]
        },
        {
          symptom:
            'Агрегат `summary-address 10.40.0.0 255.255.0.0` на хабі тихо відкидає пакети до нерозподіленої адреси `10.40.99.5` у зоні філіального файрвола замість маршрутизації за статичним маршрутом файрвола',
          causes: [
            'EIGRP `summary-address` встановлює на хабі локальний маршрут відкидання `Null0` (`AD 5`); якщо в RIB відсутній точніший `/24` маршрут, збіг найдовшого префікса (`LPM`) відкидає піддіапазони, що не збіглися.'
          ],
          resolution: [
            'Перевірте `show ip route 10.40.99.5`, щоб переконатися у спрацюванні `Null0`.',
            'Інсталюйте або зробіть витік точного `/24` маршруту для `10.40.99.0/24` до RIB хаба (точніший префікс переб’є `10.40.0.0/16 Null0`), або звузьте маску агрегації до реальних адрес філії.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як налаштування `eigrp stub` на філіальних маршрутизаторах із двома WAN-каналами одночасно вирішує дві принципово різні виробничі проблеми?',
          a: 'По-перше, Stub Peer TLV сигналізує висхідним хабам придушити розсилання DUAL `Query` у бік філій (`Suppressing queries`), виключаючи віддалені офіси як джерело збоїв `%DUAL-3-SIA` при флепах у ядрі. По-друге, оскільки stub-вузли відмовляються повторно анонсувати маршрути EIGRP від Hub-A у бік Hub-B, філія ніколи не стане вузьким транзитним шляхом при падінні магістральних каналів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `summary-address` на вузлі розподілу встановлює маршрут `Null0` з адміністративною відстанню `5`, і яка петля виникає при ручному піднятті її до `255`?',
          a: 'Анонсуючи узагальнений `10.40.0.0/16` у ядро й одночасно передаючи типовий `0.0.0.0/0` вниз, вузол розподілу приймає з ядра пакети на неактивну підмережу `10.40.99.10` за узагальненням, і без `Null0` перенаправив би їх назад за `0.0.0.0/0` у бік ядра/краю, запускаючи петлю пересилання до вичерпання TTL. Підняття distance до `255` прибирає запобіжник `Null0` і відкриває саме цю петлю.',
          difficulty: 'Principal'
        },
        {
          q: 'Як у Named EIGRP узагальнити `10.40.0.0/16` у WAN-тунель і водночас пропустити витік `10.40.12.0/24` для керування активним вхідним трафіком?',
          a: 'Налаштуйте `summary-address 10.40.0.0 255.255.0.0 leak-map RM_LEAK` у `af-interface Tunnel10` (і поєднайте з `eigrp stub leak-map`, якщо вузол також є stub-філією). Переконайтеся, що `route-map` посилається на `ip prefix-list`, який пропускає суто `10.40.12.0/24` — порожній ACL чи `permit any` пропустить усю таблицю і знівелює ізоляцію запитів.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому залишений параметр `auto-summary` на одному забутому маршрутизаторі підприємства з несуміжними підмережами `10.x.x.x` через WAN `172.16.x.x` може тихо заблокувати 50% філіального трафіку?',
          a: 'Коли `auto-summary` перетинає межу класових мереж (`10.0.0.0/8` -> `172.16.0.0/16`), обидва регіональні хаби узагальнюють свої локальні філії в ідентичний маршрут `10.0.0.0/8` до транзитного ядра `172.16.x.x`. Ядро обирає ближчий `10.0.0.0/8` або балансує ECMP на обидва, відправляючи пакети для Західного регіону `10.20.x.x` на Східний хаб, де `10.0.0.0/8 Null0` їх відкидає.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція запитів EIGRP за допомогою Stub TLV, агрегатів Null0 та Leak-Map',
        objectives: [
          'Підтвердити статус `Suppressing queries` у `show ip eigrp neighbors detail` до та після активації stub.',
          'Перевірити вибірковий витік `/24` через `summary-address ... leak-map` поруч із `/16` `Null0`.'
        ],
        steps: [
          'У топології `Hub–Spoke1–Spoke2` вимкніть LAN loopback на `Hub`, увімкнувши `debug eigrp packets query` на `Spoke1` (без stub), щоб зафіксувати вхідні Query.',
          'Застосуйте `eigrp stub connected summary` на `Spoke1`, підтвердьте `Suppressing queries` на `Hub` і повторіть вимкнення loopback, довівши відсутність Query на `Spoke1`.',
          'Додайте `summary-address 10.40.0.0 255.255.0.0 leak-map RM_LEAK` із дозволом `10.40.12.0/24` та переконайтеся в одночасній наявності `Null0` і конкретного `/24` у `show ip route`.'
        ]
      }
    },
    {
      title: 'Projektowanie EIGRP Stub (receive-only, connected, summary, leak-map), Auto-Summary i ograniczanie zapytań WAN',
      designBrief:
        'Powstrzymaj burze zapytań DUAL w sieci WAN i zapobiegaj tranzytowi przez oddziały w topologiach hub-and-spoke, łącząc flagi TLV EIGRP Stub, selektywne wyjątki leak-map, granice sumaryzacji Null0 oraz kontrolę auto-summary.',
      overview:
        'Rozległe sieci korporacyjne WAN oparte na nieograniczonym EIGRP ulegają kaskadowym awariom podczas niestabilności łączy, ponieważ węzły koncentratora rozsyłają DUAL Query do setek oddziałów, zamieniając każdą usterkę tunelu w wielominutową awarię SIA. Oznaczenie routerów oddziałowych jako `eigrp stub` (domyślnie `connected summary`) umieszcza w pakietach Hello flagę Stub Peer, która nakazuje hubom nadrzędnym nie wysyłać tam zapytań Query i jednocześnie blokuje tranzyt tras przez oddział. Połączenie izolacji stub z granicami `summary-address` + `Null0` na hubach (oraz selektywnym `leak-map` dla wyjątków `/25` czy `/32`) zamyka zmiany topologii lokalnie.',
      keyConcepts: [
        {
          term: 'Tryby EIGRP Stub (receive-only, connected, summary, static, redistributed)',
          detail:
            'Konfiguracja `eigrp stub` bez opcji przyjmuje domyślnie `connected summary`, rozgłaszając tylko trasy bezpośrednio podłączone i sumaryczne przy jednoczesnym blokowaniu zapytań Query od sąsiadów nadrzędnych. `receive-only` całkowicie wyłącza rozgłaszanie tras (wymaga trasy statycznej lub sumaryzacji na hubie); `static` oraz `redistributed` włącza się wyłącznie celowo.'
        },
        {
          term: 'Stub Peer TLV i mechanizm tłumienia zapytań Query',
          detail:
            'Gdy router oddziałowy wysyła pakiety Hello z bitem `Stub` TLV, nadrzędny hub rejestruje sąsiada jako `Stub Peer Advertising` i pomija go na liście oczekiwania `Reply Status` podczas zapytań DUAL. Gwarantuje to, że niedostępny lub przeciążony oddział nigdy nie wywoła resetu `%DUAL-3-SIA` na hubie regionalnym.'
        },
        {
          term: 'eigrp stub leak-map i selektywne wycieki konkretnych prefiksów',
          detail:
            'Ponieważ `eigrp stub` (oraz `summary-address` na hubie) blokuje trasy składowe/redystrybuowane, dwuhomowane oddziały wymagające sterowania ruchem przychodzącym dla konkretnego podsieci stosują `eigrp stub leak-map <ROUTE-MAP>` (lub `summary-address <net> <mask> leak-map <ROUTE-MAP>`) dopasowującą dozwoloną listę prefiksów.'
        },
        {
          term: 'Ochrona przed pętlą Null0 w summary-address i pułapka auto-summary',
          detail:
            'Utworzenie `summary-address 10.40.0.0 255.255.0.0` na hubie terminuje zapytania DUAL (dopóki żyje jakakolwiek podsieć składowa, hub odpowiada natychmiast bez propagowania Query) i instaluje lokalną trasę odrzucającą `Null0` (`AD 5`), aby pakiety do nieprzydzielonych podsieci spadały zamiast krążyć przez trasę domyślną. Nowoczesny IOS-XE ma wyłączone `auto-summary` (`no auto-summary`), zapobiegając czarnym dziurom nieciągłych sieci klasowych.'
        },
        {
          term: 'Ochrona przed tranzytem w oddziałach z dwoma łączami WAN',
          detail:
            'Bez `eigrp stub` oddział podpięty równocześnie do WAN-A i WAN-B może w razie awarii łączy rdzeniowych zacząć ogłaszać trasy z Hub-A z powrotem do Hub-B — przeciągając ruch korporacyjny przez wolne łącze LTE/broadband oddziału. `eigrp stub` blokuje ponowne ogłaszanie tras nauczonych przez EIGRP.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zweryfikuj topologię każdego oddziału pod kątem braku routerów tranzytowych EIGRP za nim przed włączeniem `eigrp stub`; potwierdź `no auto-summary` na całej flocie IOS-XE oraz przygotuj precyzyjne listy `ip prefix-list` dla wyjątków `leak-map`.',
        'Ograniczenia platformy: Catalyst 9300/9500 i Catalyst 8200/8300 obsługują tysiące wpisów `summary-address` oraz `leak-map`, ograniczone głównie skalą sąsiadów `show ip eigrp interfaces` (`100–500+` na hub DMVPN/WAN zależnie od pamięci/CPU w C8300/C8500). Pamiętaj, że włączenie `eigrp stub` powoduje natychmiastowy krótki reset sesji w celu wymiany zaktualizowanego Stub Peer TLV.',
        'Ostrzeżenie o ryzyku operacyjnym: skonfigurowanie `eigrp stub` na przełączniku dystrybucyjnym lub hubie regionalnym obsługującym ruch tranzytowy między budynkami kampusu natychmiast odetnie wszystkie dynamiczne trasy EIGRP za nim! Podobnie włączenie `eigrp stub receive-only` bez `summary-address` lub trasy statycznej na hubie uczyni sieci LAN oddziału całkowicie nieosiągalnymi.',
        'Deterministyczny rollback: utrzymuj aktywną sesję konsoli lub zarządzanie OOB przed zmianą `eigrp stub`, ponieważ sesja EIGRP zrywa się na czas renegocjacji zdolności. Wycofanie polega na usunięciu `eigrp stub` z address-family (lub `router eigrp`) albo cofnięciu `summary-address ... leak-map` przy zaniku tras szczegółowych.'
      ],
      cliTitles: [
        'Oddziałowy Stub z wyjątkiem Leak-Map oraz granica sumaryzacji Hub Summary',
        'Weryfikacja Stub Peer TLV, Summary Null0 i wycieków z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show ip eigrp neighbors detail` potwierdza `Stub Peer Advertising (CONNECTED SUMMARY ) Routes` oraz `Suppressing queries` dla `10.254.0.12`, a `show ip route longer-prefixes` pokazuje współistnienie sumy `Null0` (`10.40.0.0/16`) i wycieku oddziałowego prefiksu `/24` (`10.40.12.0/24`).',
      comparisonTable: {
        title: 'Macierz zachowań trybów EIGRP Stub',
        headers: ['Opcja Stub', 'Rozgłaszane przez oddział', 'Odpowiada na zapytania Query?', 'Typowa rola w przedsiębiorstwie'],
        rows: [
          ['`connected summary` (domyślnie)', 'Bezpośrednie + ręczne trasy sumaryczne', 'Nie (`Suppressing queries`)', 'Standardowy oddział lub routowana szafa IDF'],
          ['`receive-only`', 'Brak (0 rozgłaszanych tras)', 'Nie', 'Mikrooddział z trasowaniem statycznym na hubie'],
          ['`connected static`', 'Bezpośrednie + statyczne (np. lokalne drukarki)', 'Nie', 'Oddział z lokalnymi trasami statycznymi za przełącznikiem L3'],
          ['`connected summary leak-map`', 'Bezpośrednie + sumy + dopasowania `route-map`', 'Nie', 'Oddział dual-homed ujawniający `/24` dla asymetrii ruchu']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po włączeniu `eigrp stub` na dwuhomowanym routerze oddziałowym podsieć za lokalnym firewallem L3 (`static route` na oddziale) znika z całego rdzenia firmy',
          causes: [
            'Sama komenda `eigrp stub` domyślnie dopuszcza wyłącznie `connected summary`, po cichu blokując trasy `static` oraz `redistributed` bez jawnego zezwolenia.'
          ],
          resolution: [
            'Sprawdź flagi stub przez `show ip eigrp neighbors detail` na hubie nadrzędnym.',
            'Zmień deklarację na `eigrp stub connected summary static` (lub dołącz `leak-map` wskazującą podsieci za zaporą).'
          ]
        },
        {
          symptom:
            'Sumaryzacja `summary-address 10.40.0.0 255.255.0.0` na hubie powoduje ciche odrzucanie ruchu do nieprzydzielonego IP `10.40.99.5` w strefie zapory zamiast wyjścia przez trasę statyczną',
          causes: [
            'EIGRP `summary-address` instaluje na hubie lokalną trasę `Null0` (`AD 5`); jeśli w RIB brak dokładniejszego wpisu `/24`, dopasowanie najdłuższego prefiksu (`LPM`) odrzuca niepasujące podsieci.'
          ],
          resolution: [
            'Sprawdź `show ip route 10.40.99.5`, aby potwierdzić trafienie w `Null0`.',
            'Zainstaluj lub przepuść przez wyciek dokładny wpis `/24` dla `10.40.99.0/24` do RIB huba (dłuższy prefiks wygrywa z `10.40.0.0/16 Null0`) albo zawęź maskę sumaryzacji do ciągłych bloków oddziału.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak włączenie `eigrp stub` na dwuhomowanych routerach oddziałowych rozwiązuje jednocześnie dwa zupełnie odrębne problemy produkcyjne?',
          a: 'Po pierwsze, flaga Stub Peer TLV nakazuje hubom stłumić zapytania DUAL `Query` kierowane do oddziałów (`Suppressing queries`), eliminując oddziały jako źródło awarii `%DUAL-3-SIA` przy wahaniach w rdzeniu. Po drugie, ponieważ węzły stub nie rozgłaszają tras EIGRP nauczonych od Hub-A z powrotem do Hub-B, oddział nigdy nie stanie się przypadkową ścieżką tranzytową po awarii łączy głównych.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `summary-address` na hubie instaluje trasę `Null0` o dystansie administracyjnym `5` i jaka pętla powstaje po ręcznym podniesieniu dystansu do `255`?',
          a: 'Gdy hub sumaryzuje `10.40.0.0/16` w górę i wysyła `0.0.0.0/0` w dół, pakiety do martwej podsieci `10.40.99.10` trafiają z rdzenia do huba po sumie, a bez `Null0` hub odesłałby je trasą domyślną `0.0.0.0/0` z powrotem do rdzenia/brzegu w pętli aż do wyczerpania TTL. Ustawienie dystansu `255` usuwa zawór bezpieczeństwa `Null0` i ponownie otwiera tę pętlę.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak w Named EIGRP zsumaryzować `10.40.0.0/16` na tunel WAN i równocześnie wypuścić wyciek `10.40.12.0/24` dla sterowania ruchem przychodzącym?',
          a: 'Skonfiguruj `summary-address 10.40.0.0 255.255.0.0 leak-map RM_LEAK` w `af-interface Tunnel10` (oraz połącz z `eigrp stub leak-map`, gdy router jest również stubem). Upewnij się, że `route-map` używa `ip prefix-list` zezwalającego wyłącznie na `10.40.12.0/24` — puste ACL lub `permit any` wypuści całą tablicę i zniweczy izolację zapytań.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pozostawienie legacy `auto-summary` na jednym zapomnianym routerze w firmie z nieciągłymi podsieciami `10.x.x.x` za łączami `172.16.x.x` może po cichu wyciąć 50% ruchu oddziałowego?',
          a: 'Gdy `auto-summary` przekracza granicę sieci klasowej (`10.0.0.0/8` -> `172.16.0.0/16`), oba huby regionalne sumują swoje oddziały do identycznej trasy `10.0.0.0/8` kierowanej w tranzytowe jądro `172.16.x.x`. Rdzeń wybiera bliższy `10.0.0.0/8` lub dzieli ECMP między oba, wysyłając pakiety dla zachodniego `10.20.x.x` na hub wschodni, gdzie `10.0.0.0/8 Null0` je odrzuca.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wymuszenie izolacji zapytań EIGRP za pomocą Stub TLV, sum Null0 i Leak-Map',
        objectives: [
          'Zweryfikować stan `Suppressing queries` w `show ip eigrp neighbors detail` przed i po wdrożeniu stub.',
          'Potwierdzić selektywny wyciek `/24` przez `summary-address ... leak-map` obok agregatu `/16` `Null0`.'
        ],
        steps: [
          'W topologii `Hub–Spoke1–Spoke2` wyłącz LAN loopback na `Hub` przy włączonym `debug eigrp packets query` na `Spoke1` (bez stub), aby obserwować nadchodzące Query.',
          'Dodaj `eigrp stub connected summary` na `Spoke1`, zweryfikuj `Suppressing queries` na `Hub` i powtórz wyłączenie loopbacka, potwierdzając brak Query na `Spoke1`.',
          'Skonfiguruj `summary-address 10.40.0.0 255.255.0.0 leak-map RM_LEAK` zezwalający na `10.40.12.0/24` i sprawdź współistnienie `Null0` oraz `/24` w `show ip route`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. rt-eigrp-otp-dmvpn-scale
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-eigrp-otp-dmvpn-scale',
    {
      title: 'EIGRP Over-the-Top (OTP), DMVPN Phase 3 nhrp redirect/shortcut та WAN-дизайни Split-Horizon',
      designBrief:
        'Побудуйте масштабовані корпоративні оверлеї WAN без прив’язки PE-CE до оператора — порівнюючи EIGRP Over-the-Top (інкапсуляція даних LISP) із DMVPN Phase 3 NHRP redirect/shortcut для динамічних тунелів spoke-to-spoke.',
      overview:
        'Підприємства, що переходять між операторським MPLS, темним волокном Ethernet або гібридним Інтернетом, часто потребують приватної динамічної маршрутизації CE-to-CE без передачі політик чи метрик IGP провайдеру — і без руйнування прямих зв’язків через тромбонування крізь хаб. Це вирішують дві архітектури IOS-XE: EIGRP Over-the-Top (OTP) поєднує багатокрокову unicast-площину керування у стилі Route-Reflector з автоматичною інкапсуляцією даних LISP поверх IP-андерлею (`UDP/4341`), тоді як DMVPN Phase 3 поєднує mGRE + IPSec із `ip nhrp redirect` та `ip nhrp shortcut`, щоб філії обходили обмеження агрегації на хабі й будували прямі тунелі за запитом.',
      keyConcepts: [
        {
          term: 'Площина керування EIGRP Over-the-Top (OTP) та площина даних LISP',
          detail:
            'OTP встановлює багатокрокові unicast-сусідства EIGRP (`neighbor <ip> <intf> remote <max-hops> lisp-encap`) або Hub Route Reflector (`remote-neighbors source <intf> unicast-listen lisp-encap`) поверх операторського IP/MPLS андерлею без запуску EIGRP у провайдера. Пакети даних динамічно інкапсулюються в LISP (`UDP/4341`, без шифрування, якщо не захищено IPSec/GETVPN) напряму до віддаленої адреси CE.'
        },
        {
          term: 'DMVPN Phase 2 проти Phase 3: Split-Horizon і Next-Hop-Self',
          detail:
            'Застарілий DMVPN Phase 2 вимагав вимикати на хабі І `no ip split-horizon eigrp`, І `no ip next-hop-self eigrp` при повній забороні агрегації — тож кожна філія тримала точні маршрути на тунельні IP сусідніх філій. DMVPN Phase 3 дозволяє хабу зберігати `summary-address` (і навіть `0.0.0.0/0`) із увімкненим `ip next-hop-self eigrp`, кардинально зменшуючи таблиці маршрутизації філій.'
        },
        {
          term: 'NHRP Redirect та NHRP Shortcut Override у DMVPN Phase 3',
          detail:
            'Коли Spoke-1 шле трафік до Spoke-2 крізь Hub за узагальненим маршрутом, Hub пересилає початкові пакети, фіксує вхід і вихід через один інтерфейс `mGRE` і відповідає `NHRP Traffic Indication` (`ip nhrp redirect`). Spoke-1 надсилає `NHRP Resolution Request` до Spoke-2, піднімає динамічний тунель IPSec/mGRE та встановлює запис `NHRP` `/32` або префіксний override (прапорець `%` у RIB через `ip nhrp shortcut`) в обхід хаба.'
        },
        {
          term: 'Податок фрагментації MTU / MSS для LISP-OTP і mGRE/IPSec',
          detail:
            'Інкапсуляція OTP LISP додає ~`36 байтів` (IPv4) зовнішнього заголовка IP+UDP+LISP (`макс. 1464` внутрішнього MTU на 1500B WAN); DMVPN `mGRE + IPSec AES-GCM + NAT-T` забирає `60–90+ байтів` (`ip mtu 1400`, `ip tcp adjust-mss 1360`). Без корекції MSS тунелі тихо підвішують TLS/SMB сесії, коли ICMP Fragmentation Needed фільтрується.'
        },
        {
          term: 'Надлишковість OTP Route Reflector (один RR проти пари RR)',
          detail:
            'У масштабних розгортаннях EIGRP OTP виділений Hub працює як EIGRP OTP Route Reflector (`lisp-encap`, пасивний транзит або суто площина керування без `next-hop-self`). Завжди розгортайте пару резервованих OTP RR із `remote-neighbors` у різних POP, щоб перезавантаження одного RR не залишило нові філії без реєстрацій.'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте двонаправлену IP-досяжність по WAN-андерлею між усіма Loopback/WAN інтерфейсами CE (`UDP/4341` дозволено для площини даних OTP LISP; `UDP/500`, `UDP/4500`, `ESP` і `GRE` дозволено для DMVPN) та заздалегідь узгодьте `ip mtu` + `ip tcp adjust-mss`.',
        'Обмеження платформи: EIGRP OTP (`lisp-encap`) та високомасштабний DMVPN Phase 3 + IPSec криптографія є можливостями маршрутизаторів Catalyst 8200/8300/8500 та ASR1000 QFP — кампусні комутатори Catalyst 9300/9500 НЕ мають апаратного IPSec-шифрування та масштабу WAN-хабів OTP/DMVPN (9500 підтримує лише базовий нешифрований NHRP/GRE). Окремо зауважте, що чистий EIGRP OTP LISP не шифрує трафік сам по собі.',
        'Попередження про операційний ризик: запуск EIGRP OTP через публічний Інтернет без обгортання в IPSec/GETVPN передає весь внутрішній корпоративний трафік у відкритому вигляді всередині фреймів `UDP/4341` LISP! На хабах DMVPN пропуск `no ip split-horizon eigrp` або помилкове розміщення `ip nhrp redirect` на філіях замість хаба зриває побудову прямих тунелів і приковує 100% трафіку до хаба.',
        'Детермінований відкат: готуйте DMVPN Phase 3 або OTP на паралельному `Tunnel` чи окремому `VRF` (`vrf` у Named EIGRP) під час міграції; при зависанні NHRP shortcut або LISP-інкапсуляції поверніть трафік збільшенням EIGRP `delay` нового інтерфейсу або вимкненням тестового `Tunnel` / видаленням `remote-neighbors`.'
      ],
      cliTitles: [
        'Конфігурація EIGRP OTP Route Reflector + DMVPN Phase 3 Hub',
        'Налаштування DMVPN Phase 3 Spoke Shortcut, OTP LISP Encap та змодельована перевірка'
      ],
      expected:
        'Simulated evidence: `show ip nhrp shortcut` підтверджує пряме перевизначення spoke-to-spoke NHRP (`10.22.0.0/16 -> NBMA 198.51.100.11`), ініційоване командою `ip nhrp redirect` на хабі, а `show ip route 10.22.0.0` показує, що `Spoke2` обходить вузловий next-hop хаба (`172.30.0.1`) напряму на `172.30.0.11`.',
      comparisonTable: {
        title: 'Порівняння EIGRP OTP, DMVPN Phase 2 та DMVPN Phase 3',
        headers: ['Архітектурний атрибут', 'EIGRP OTP (LISP-Encap)', 'DMVPN Phase 2', 'DMVPN Phase 3'],
        rows: [
          ['Інкапсуляція площини даних', 'Динамічний LISP (`UDP/4341`), відкритий без IPSec/GETVPN', 'mGRE + IPSec (`ESP`/`UDP 4500`)', 'mGRE + IPSec (`ESP`/`UDP 4500`)'],
          ['Чи дозволено агрегацію на хабі?', 'Так (за `no next-hop-self` на RR)', 'Ні (ламає next-hop spoke-to-spoke)', 'Так (`ip nhrp redirect/shortcut` перевизначають)'],
          ['`split-horizon` / `next-hop-self` хаба', '`no split-horizon`, `no next-hop-self` на RR', '`no split-horizon`, `no next-hop-self` обов’язкові', '`no split-horizon`; `next-hop-self` дозволено'],
          ['Виявлення spoke-to-spoke', 'Напряму через EIGRP CE-ID/LISP locator', 'Next-hop збережений у EIGRP Update + NHRP', 'За запитом через `NHRP Traffic Indication` хаба']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Філії DMVPN Phase 3 бездоганно обмінюються трафіком із підмережами `Hub`, але трафік spoke-to-spoke (`10.21.0.0/16 <-> 10.22.0.0/16`) постійно повертається через `Hub`',
          causes: [
            'На інтерфейсі `Tunnel100` хаба забули `ip nhrp redirect` або на одній/обох філіях не налаштовано `ip nhrp shortcut`.',
            'Філії розташовані за симетричним PAT NAT, який блокує пряму ініціацію IPSec/NHRP між двома філіями.'
          ],
          resolution: [
            'Переконайтеся у наявності `ip nhrp redirect` на `Tunnel100` хаба та `ip nhrp shortcut` на філіях і перегляньте `show ip nhrp traffic` на наявність пакетів `Traffic Indication`.',
            'Перевірте досяжність публічних NBMA-адрес із `show ip nhrp` по `UDP/500`/`4500` без симетричного PAT.'
          ]
        },
        {
          symptom:
            'Сусідства EIGRP OTP переходять у стан `UP` між філіальними `C8200` поверх операторського L3VPN андерлею, проте data-plane `ping` між локальними мережами філій втрачає 100% пакетів',
          causes: [
            'Оператор або периметровий файрвол блокує `UDP/4341` (площина даних LISP), пропускаючи IP protocol 88 (площина керування EIGRP), або навпаки.',
            'Адреса джерела `lisp-encap` посилається на немаршрутизований локальний IP, недосяжний у WAN провайдера.'
          ],
          resolution: [
            'Перевірте `show lisp session` та протестуйте зв’язність по `UDP/4341` між заданими інтерфейсами джерела `remote-neighbors source`.',
            'Дозвольте `UDP/4341` у транзитних ACL/файрволах і встановіть `ip mtu 1460` / `ip tcp adjust-mss 1420` з урахуванням 36-байтного заголовка LISP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому хаби DMVPN Phase 3 можуть анонсувати `summary-address 10.0.0.0/8` чи `0.0.0.0/0` з увімкненим `next-hop-self` і водночас будувати прямі тунелі spoke-to-spoke, тоді як DMVPN Phase 2 за такої умови ламається?',
          a: 'У DMVPN Phase 2 філії покладаються виключно на збереження оригінальної тунельної адреси філії в EIGRP (`no next-hop-self`), що неможливо при агрегації на хабі (агрегація змушує хаб ставити власну адресу як next-hop). Phase 3 відокремлює виявлення next-hop від EIGRP: коли хаб пропускає перші пакети між філіями, `ip nhrp redirect` надсилає NHRP Traffic Indication джерелу, а його `ip nhrp shortcut` визначає NBMA-адресу віддаленої філії та встановлює пряме перевизначення CEF/RIB NHRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли корпоративний архітектор обирає EIGRP Over-the-Top (OTP) поверх наявної операторської мережі MPLS замість стандартного пірингу PE-CE BGP/EIGRP?',
          a: 'EIGRP OTP усуває залежність від таблиць маршрутизації оператора під час поглинання компаній або міграцій WAN — CE-маршрутизатори філій формують EIGRP безпосередньо поверх IP-сервісу провайдера за допомогою `lisp-encap` (`UDP/4341`), не вимагаючи від ISP підтримки EIGRP PE-CE, та зберігають власні метрики Wide Metrics під повним контролем підприємства. Проте сам OTP не дає шифрування без додаткового GETVPN або IPSec.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому EIGRP OTP Route Reflector має залишати `next-hop-self` вимкненим, одночасно вимикаючи `split-horizon` на своєму тунельному чи loopback-інтерфейсі?',
          a: 'Вимкнення `split-horizon` дає змогу OTP RR віддзеркалювати маршрути від Spoke-A назад через той самий логічний інтерфейс у бік Spoke-B. Залишення вимкненим `next-hop-self` зберігає андерлейну NBMA/Loopback-адресу Spoke-A як ціль інкапсуляції LISP, завдяки чому Spoke-A та Spoke-B передають дані напряму замість проходження через RR.',
          difficulty: 'Senior'
        },
        {
          q: 'Який збій фрагментації пакетів тихо блокує великі TLS-рукостискання на нових філіях DMVPN Phase 3 та EIGRP OTP, навіть коли `ping 10.22.1.1` проходить успішно?',
          a: 'Звичайні 100-байтні ICMP-пінги вільно вкладаються нижче межі інкапсуляції, тоді як 1500-байтні пакети HTTPS/TLS із `DF=1` перевищують корисний MTU тунелю (`~1400B` для mGRE+IPSec або `~1464B` для LISP-OTP). Якщо ICMP Type 3 Code 4 (PMTUD) блокуються, великі TLS-пакети зависають назавжди, доки `ip mtu` і `ip tcp adjust-mss` (`1360` чи `1420`) не зменшать MSS під час TCP SYN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова DMVPN Phase 3 з агрегацією EIGRP та перевіркою NHRP Redirect/Shortcut',
        objectives: [
          'Продемонструвати проходження через хаб до спрацювання shortcut і подальшу пряму переадресацію CEF між філіями.',
          'Перевірити `ip tcp adjust-mss 1360` і поведінку `no split-horizon` на mGRE-інтерфейсі хаба.'
        ],
        steps: [
          'Розгорніть 3-маршрутизаторну топологію mGRE (`Hub`, `Spoke1`, `Spoke2`) з Named EIGRP та `summary-address 10.0.0.0/8` на `Tunnel100` хаба.',
          'До ввімкнення `ip nhrp shortcut` на `Spoke1` виконайте `traceroute 10.22.1.1` з `Spoke1`, зафіксувавши 2-хоповий шлях через `172.30.0.1`.',
          'Увімкніть `ip nhrp redirect` на `Hub` та `ip nhrp shortcut` на філіях, ініціюйте новий потік і перевірте `show ip nhrp shortcut` та однохоповий `traceroute` напряму на `Spoke2`.'
        ]
      }
    },
    {
      title: 'EIGRP Over-the-Top (OTP), DMVPN Phase 3 nhrp redirect/shortcut oraz projekty WAN Split-Horizon',
      designBrief:
        'Projektuj skalowalne nakładki WAN bez wiązania PE-CE z operatorem — zestawiając EIGRP Over-the-Top (enkapsulacja danych LISP) z DMVPN Phase 3 NHRP redirect/shortcut dla dynamicznych tuneli spoke-to-spoke.',
      overview:
        'Przedsiębiorstwa migrujące między operatorskim MPLS, ciemnym włóknem Ethernet a hybrydowym Internetem często potrzebują prywatnego dynamicznego routingu CE-to-CE bez przekazywania polityk czy metryk IGP do dostawcy — oraz bez zawracania ruchu przez koncentrator. Dwie architektury IOS-XE rozwiązują ten problem: EIGRP Over-the-Top (OTP) łączy wieloskokową płaszczyznę sterowania unicast typu Route-Reflector z automatyczną enkapsulacją LISP po sieci IP (`UDP/4341`), podczas gdy DMVPN Phase 3 łączy mGRE + IPSec z `ip nhrp redirect` i `ip nhrp shortcut`, pozwalając oddziałom omijać ograniczenia sumaryzacji na hubie i budować bezpośrednie tunele na żądanie.',
      keyConcepts: [
        {
          term: 'Płaszczyzna sterowania EIGRP Over-the-Top (OTP) i płaszczyzna danych LISP',
          detail:
            'OTP zestawia wieloskokowe sąsiedztwa unicast EIGRP (`neighbor <ip> <intf> remote <max-hops> lisp-encap`) lub Hub Route Reflector (`remote-neighbors source <intf> unicast-listen lisp-encap`) przez podkład IP/MPLS operatora bez uruchamiania EIGRP u dostawcy. Pakiety danych są dynamicznie enkapsulowane w LISP (`UDP/4341`, otwartym tekstem bez IPSec/GETVPN) wprost do zdalnego adresu CE.'
        },
        {
          term: 'DMVPN Phase 2 vs Phase 3: Split-Horizon i Next-Hop-Self',
          detail:
            'Starsza architektura DMVPN Phase 2 wymuszała na hubie wyłączenie zarówno `no ip split-horizon eigrp`, jak i `no ip next-hop-self eigrp` przy zakazie sumaryzacji — przez co każdy oddział trzymał szczegółowe trasy na adresy tunelowe innych oddziałów. DMVPN Phase 3 pozwala hubowi zachować `summary-address` (a nawet `0.0.0.0/0`) przy włączonym `ip next-hop-self eigrp`, drastycznie odchudzając tablice routingu oddziałów.'
        },
        {
          term: 'DMVPN Phase 3 NHRP Redirect i NHRP Shortcut Override',
          detail:
            'Gdy Spoke-1 wysyła ruch do Spoke-2 przez Hub zgodnie z trasą sumaryczną, Hub przesyła początkowe pakiety, wykrywa wejście i wyjście na tym samym interfejsie `mGRE` i odsyła `NHRP Traffic Indication` (`ip nhrp redirect`). Spoke-1 kieruje `NHRP Resolution Request` do Spoke-2, zestawia dynamiczny tunel IPSec/mGRE i instaluje nadpisanie `NHRP` `/32` lub prefiksu (flaga `%` w RIB przez `ip nhrp shortcut`) z pominięciem huba.'
        },
        {
          term: 'Koszt fragmentacji MTU / MSS w LISP-OTP i mGRE/IPSec',
          detail:
            'Enkapsulacja OTP LISP dokłada ~`36 bajtów` (IPv4) zewnętrznego nagłówka IP+UDP+LISP (`maks. 1464` wewnętrznego MTU dla 1500B WAN); DMVPN `mGRE + IPSec AES-GCM + NAT-T` zabiera `60–90+ bajtów` (`ip mtu 1400`, `ip tcp adjust-mss 1360`). Niekorygowane tunele po cichu zawieszają sesje TLS/SMB przy filtrowaniu ICMP Fragmentation Needed.'
        },
        {
          term: 'Redundancja OTP Route Reflector (pojedynczy vs para RR)',
          detail:
            'W dużych wdrożeniach EIGRP OTP wydzielony Hub pełni rolę EIGRP OTP Route Reflector (`lisp-encap`, pasywny tranzyt lub sama płaszczyzna sterowania z wyłączonym `next-hop-self`). Zawsze wdrażaj parę nadmiarowych OTP RR z `remote-neighbors` w odrębnych lokalizacjach POP, aby restart jednego RR nie osierocił nowych rejestracji.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zweryfikuj dwukierunkową osiągalność IP w sieci podkładowej WAN między wszystkimi interfejsami Loopback/WAN urządzeń CE (`UDP/4341` przepuszczane dla danych OTP LISP; `UDP/500`, `UDP/4500`, `ESP` i `GRE` dla DMVPN) oraz uzgodnij `ip mtu` + `ip tcp adjust-mss` przed migracją.',
        'Ograniczenia platformy: EIGRP OTP (`lisp-encap`) i wysokoskalowalny DMVPN Phase 3 + krypto IPSec są funkcjami routerów Catalyst 8200/8300/8500 i ASR1000 QFP — przełączniki kampusowe Catalyst 9300/9500 NIE posiadają sprzętowego szyfrowania IPSec ani skali hubów WAN OTP/DMVPN (9500 obsługuje jedynie podstawowy nieszyfrowany NHRP/GRE). Pamiętaj też, że sam EIGRP OTP LISP nie zapewnia szyfrowania ruchu.',
        'Ostrzeżenie o ryzyku operacyjnym: uruchomienie EIGRP OTP przez publiczny Internet bez warstwy IPSec/GETVPN naraża cały wewnętrzny ruch korporacyjny w postaci jawnej w ramkach `UDP/4341` LISP! Na hubach DMVPN pominięcie `no ip split-horizon eigrp` lub omyłkowe ustawienie `ip nhrp redirect` na oddziałach zamiast huba blokuje skróty spoke-to-spoke i wymusza 100% ruchu przez hub.',
        'Deterministyczny rollback: przygotuj DMVPN Phase 3 lub OTP na równoległym interfejsie `Tunnel` albo w osobnym `VRF` (`vrf` w Named EIGRP) w trakcie przełączania; w razie problemów z rozwiązywaniem NHRP shortcut lub LISP wycofaj ruch podnosząc `delay` EIGRP nowego interfejsu lub wyłączając testowy `Tunnel` / usuwając `remote-neighbors`.'
      ],
      cliTitles: [
        'Konfiguracja EIGRP OTP Route Reflector + DMVPN Phase 3 Hub',
        'Konfiguracja DMVPN Phase 3 Spoke Shortcut, OTP LISP Encap i symulowana weryfikacja'
      ],
      expected:
        'Simulated evidence: `show ip nhrp shortcut` potwierdza bezpośrednie nadpisanie NHRP spoke-to-spoke (`10.22.0.0/16 -> NBMA 198.51.100.11`) wywołane przez `ip nhrp redirect` huba, natomiast `show ip route 10.22.0.0` wykazuje ominięcie sumy huba (`172.30.0.1`) bezpośrednio do `172.30.0.11`.',
      comparisonTable: {
        title: 'Porównanie EIGRP OTP vs DMVPN Phase 2 vs DMVPN Phase 3',
        headers: ['Cecha architektury', 'EIGRP OTP (LISP-Encap)', 'DMVPN Phase 2', 'DMVPN Phase 3'],
        rows: [
          ['Enkapsulacja płaszczyzny danych', 'Dynamiczny LISP (`UDP/4341`), jawny bez IPSec/GETVPN', 'mGRE + IPSec (`ESP`/`UDP 4500`)', 'mGRE + IPSec (`ESP`/`UDP 4500`)'],
          ['Dozwolona sumaryzacja na hubie?', 'Tak (z `no next-hop-self` na RR)', 'Nie (psuje next-hop spoke-to-spoke)', 'Tak (`ip nhrp redirect/shortcut` nadpisują)'],
          ['`split-horizon` / `next-hop-self` huba', '`no split-horizon`, `no next-hop-self` na RR', '`no split-horizon`, `no next-hop-self` wymagane', '`no split-horizon`; `next-hop-self` dozwolone'],
          ['Wykrywanie spoke-to-spoke', 'Bezpośrednio przez EIGRP CE-ID/LISP locator', 'Next-hop zachowany w EIGRP Update + NHRP', 'Na żądanie przez `NHRP Traffic Indication` huba']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Oddziały DMVPN Phase 3 komunikują się poprawnie z podsieciami `Hub`, ale ruch spoke-to-spoke (`10.21.0.0/16 <-> 10.22.0.0/16`) jest na stałe zawracany przez `Hub`',
          causes: [
            'Pominięto `ip nhrp redirect` na `Tunnel100` huba albo `ip nhrp shortcut` na jednym lub obu oddziałach.',
            'Oddziały znajdują się za symetrycznym translatorem PAT NAT blokującym bezpośrednią inicjację IPSec/NHRP między oddziałami.'
          ],
          resolution: [
            'Zweryfikuj obecność `ip nhrp redirect` na `Tunnel100` huba oraz `ip nhrp shortcut` na oddziałach i sprawdź licznik `Traffic Indication` w `show ip nhrp traffic`.',
            'Upewnij się, że publiczne adresy NBMA z `show ip nhrp` są bezpośrednio osiągalne przez `UDP/500`/`4500` bez symetrycznego PAT.'
          ]
        },
        {
          symptom:
            'Sesje EIGRP OTP przechodzą w stan `UP` między oddziałowymi `C8200` nad operatorskim L3VPN, ale `ping` płaszczyzny danych między sieciami LAN traci 100% pakietów',
          causes: [
            'Operator lub firewall brzegowy blokuje `UDP/4341` (płaszczyzna danych LISP), przepuszczając protokół IP 88 (sterowanie EIGRP) lub odwrotnie.',
            'Interfejs źródłowy `lisp-encap` wskazuje prywatny adres nieosiągalny przez sieć podkładową operatora.'
          ],
          resolution: [
            'Uruchom `show lisp session` i przetestuj osiągalność `UDP/4341` między skonfigurowanymi adresami źródłowymi `remote-neighbors source`.',
            'Przepuść `UDP/4341` przez tranzytowe ACL/zapory oraz ustaw `ip mtu 1460` / `ip tcp adjust-mss 1420` dla 36-bajtowego narzutu LISP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego huby DMVPN Phase 3 mogą rozgłaszać `summary-address 10.0.0.0/8` lub `0.0.0.0/0` z włączonym `next-hop-self` i nadal zestawiać bezpośrednie tunele spoke-to-spoke, podczas gdy DMVPN Phase 2 ulega awarii?',
          a: 'W DMVPN Phase 2 oddziały polegają wyłącznie na zachowaniu przez EIGRP oryginalnego IP tunelowego zdalnego oddziału (`no next-hop-self`), co jest niemożliwe przy sumaryzacji na hubie (sumaryzacja zmusza hub do przejęcia next-hopu). Phase 3 oddziela wykrywanie next-hopu od EIGRP: gdy hub przekazuje pierwsze pakiety między oddziałami, `ip nhrp redirect` odsyła NHRP Traffic Indication do źródła, a jego `ip nhrp shortcut` rozwiązuje adres NBMA celu i wpisuje bezpośrednie nadpisanie CEF/RIB NHRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy architekt decyduje się na EIGRP Over-the-Top (OTP) ponad łączami MPLS operatora zamiast standardowego peerowania PE-CE BGP/EIGRP?',
          a: 'EIGRP OTP usuwa sprzężenie z routingiem dostawcy podczas fuzji firm lub migracji WAN — routery CE oddziałów prowadzą EIGRP bezpośrednio ponad usługą IP operatora z użyciem `lisp-encap` (`UDP/4341`), bez wymuszania na ISP wsparcia EIGRP PE-CE, z pełnym zachowaniem metryk Wide Metrics pod kontrolą przedsiębiorstwa. Sam OTP nie szyfruje jednak ruchu bez dodatkowego GETVPN lub IPSec.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego EIGRP OTP Route Reflector musi pozostawić `next-hop-self` wyłączone przy równoczesnym wyłączeniu `split-horizon` na swoim interfejsie tunelowym/loopback?',
          a: 'Wyłączenie `split-horizon` pozwala OTP RR odbijać trasy nauczone od Spoke-A tym samym interfejsem logicznym do Spoke-B. Pozostawienie wyłączonego `next-hop-self` zachowuje podkładowy adres NBMA/Loopback Spoke-A jako cel enkapsulacji LISP, dzięki czemu Spoke-A i Spoke-B wymieniają dane bezpośrednio z pominięciem RR.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka awaria fragmentacji po cichu zrywa duże uzgodnienia TLS w nowo wdrożonych oddziałach DMVPN Phase 3 i EIGRP OTP mimo przechodzącego `ping 10.22.1.1`?',
          a: 'Zwykłe 100-bajtowe pakiety ICMP mieszczą się bezpiecznie poniżej narzutu enkapsulacji, podczas gdy 1500-bajtowe pakiety HTTPS/TLS z flagą `DF=1` przekraczają użyteczne MTU tunelu (`~1400B` dla mGRE+IPSec lub `~1464B` dla LISP-OTP). Przy zablokowanych komunikatach PMTUD ICMP Type 3 Code 4 duże pakiety TLS zawieszają się do czasu przycięcia MSS przez `ip mtu` i `ip tcp adjust-mss` (`1360` lub `1420`) podczas TCP SYN.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa DMVPN Phase 3 z sumaryzacją EIGRP i weryfikacją NHRP Redirect/Shortcut',
        objectives: [
          'Zademonstrować zawracanie przez hub przed zadziałaniem shortcut oraz późniejsze bezpośrednie przekierowanie CEF spoke-to-spoke.',
          'Zweryfikować `ip tcp adjust-mss 1360` i działanie `no split-horizon` na interfejsach mGRE huba.'
        ],
        steps: [
          'Zbuduj topologię mGRE z 3 routerami (`Hub`, `Spoke1`, `Spoke2`) z Named EIGRP i `summary-address 10.0.0.0/8` na `Tunnel100` huba.',
          'Przed włączeniem `ip nhrp shortcut` na `Spoke1` uruchom `traceroute 10.22.1.1` ze `Spoke1`, aby zaobserwować 2-skokową trasę przez `172.30.0.1`.',
          'Włącz `ip nhrp redirect` na `Hub` i `ip nhrp shortcut` na oddziałach, wygeneruj nowy ruch i potwierdź wpis w `show ip nhrp shortcut` oraz jednoskokowy `traceroute` wprost do `Spoke2`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 5. rt-isis-nsap-levels-dis
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-isis-nsap-levels-dis',
    {
      title: 'Архітектура IS-IS: адресація NSAP/NET, сусідства L1/L2/L1-L2, Overload Bit та DIS проти OSPF DR',
      designBrief:
        'Будуйте ієрархії маршрутизації IS-IS з нуля — розшифровуючи ідентифікатори NSAP/NET, розмежовуючи області Level-1 і Level-2, уникаючи неоптимальних маршрутів ATT-bit, порівнюючи преемптивний DIS з OSPF DR та безпечно відводячи трафік через Overload Bit.',
      overview:
        'Intermediate System to Intermediate System (IS-IS, ISO 10589 / RFC 1195) лежить в основі магістральних операторських ядер MPLS, андерлеїв Segment Routing та фабрик Cisco SD-Access, оскільки його модель меж областей на рівні маршрутизатора уникає складності поділу інтерфейсів OSPF. Кожен маршрутизатор IS-IS належить до однієї області за Network Entity Title (NET), формує сусідства Level-1 (внутрішньообласні) або Level-2 (магістральні) безпосередньо поверх кадрів Layer 2 (`SAP 0xFEFE`), обирає преемптивного Designated IS (DIS) без BDR і керує транзитним потоком за допомогою біта Attached (`ATT`) або `set-overload-bit`.',
      keyConcepts: [
        {
          term: 'Структура NSAP / NET (AFI + Area ID + System ID + NSEL)',
          detail:
            'Стандартний приватний NET (`49.0001.1921.6800.1001.00`) розбивається на `AFI 49` (приватна локальна область), `Area ID` (`0001`, змінна довжина `1–13` байтів), фіксований `6-байтний System ID` (`1921.6800.1001`, зазвичай BCD-кодований із Loopback0) та `1-байтний NSEL` (`00`, що позначає сам маршрутизатор). Кожен маршрутизатор потребує глобально унікального System ID у домені флудингу.'
        },
        {
          term: 'Межі областей L1, L2 та L1-L2 (рівень маршрутизатора проти інтерфейсного ABR в OSPF)',
          detail:
            'На відміну від OSPF, де інтерфейси належать до різних областей і з’єднуються через ABR, увесь маршрутизатор IS-IS входить в одну область. Маршрутизатори `Level-1` будують L1-сусідства лише з пірами ідентичного `Area ID`; `Level-2` формують суцільний хребет незалежно від збігу `Area ID`; типовий режим IOS-XE `is-type level-1-2` підтримує ОБИДВІ бази даних, марнуючи CPU і пам’ять у плоских ядрах, якщо його не обмежити до `level-2-only`.'
        },
        {
          term: 'Біт ATT (Attached) і пастка маршрутизації до найближчого виходу',
          detail:
            'Коли маршрутизатор `L1-L2` підключений до інших областей Level-2, він виставляє біт `ATT` у своєму L1 LSP (`0x01`). Чисті маршрутизатори `Level-1` автоматично генерують маршрут `0.0.0.0/0` на найближчий вузол L1-L2 — що спричиняє неоптимальну асиметричну маршрутизацію, якщо один вузол L1-L2 розташований трохи ближче за оптимальний вихід L2 WAN.'
        },
        {
          term: 'Преемптивний DIS проти виборів OSPF DR/BDR',
          detail:
            'У широкомовних сегментах Ethernet IS-IS обирає одного Designated Intermediate System (`DIS`, найвищий `isis priority 0–127`, типово `64`, тай-брейк за найвищим SNPA/MAC) для генерації Pseudonode LSP і розсилання періодичних `CSNP` кожні 10 секунд. Принципово: вибори DIS є преемптивними (`без BDR`), а всі не-DIS маршрутизатори формують повні сусідства з кожним сусідом замість зупинки у `2-Way`.'
        },
        {
          term: 'Overload Bit (set-overload-bit) для планового дренажу й синхронізації BGP',
          detail:
            'Команда `set-overload-bit` піднімає прапорець `OL` у LSP маршрутизатора (`0x04`), інструктуючи всіх пірів обходити його для транзитного трафіку зі збереженням доступності локальних stub-префіксів. Параметр `set-overload-bit on-startup wait-for-bgp` запобігає втратам трафіку при завантаженні маршрутизатора ядра до повної збіжності BGP.'
        }
      ],
      architectureDetails: [
        'Передумови: стандартизуйте детерміновану схему BCD System ID прямо з адрес `Loopback0` (`10.255.0.1` -> `0102.5500.0001`), явно задавайте `is-type level-2-only` (якщо не спроєктована дворівнева ієрархія) та скрізь активуйте `metric-style wide`.',
        'Обмеження платформи: Catalyst 9300/9500/9600 і Catalyst 8300/8500 на IOS-XE 17.15 підтримують IS-IS для IPv4/IPv6 (`multi-topology`) та VRF; враховуйте, що ліцензія Catalyst 9200 Network Essentials виключає повноцінну динамічну маршрутизацію IS-IS (потрібна Advantage). Перевіряйте ліміти `show clns interface` та `show isis database` при роботі з SD-Access або багатообласним MPLS.',
        'Попередження про операційний ризик: клонування шаблонів VM/маршрутизаторів (C8000V/CSR) з однаковим System ID у `net 49.0001...` призводить до катастрофічного взаємного перезапису LSP у магістралі. Залишення типового `is-type level-1-2` на плоскому корпоративному ядрі подвоює навантаження флудингу LSP та обчислень SPF без користі, а ігнорування `set-overload-bit on-startup wait-for-bgp` спричиняє падіння транзитних пакетів на щойно перезавантаженому ядрі до завершення імпорту MP-BGP.',
        'Детермінований відкат: перед зміною `is-type` чи `net` зніміть `show isis neighbors`, `show isis database` та `show ip route isis`. Зняти дренаж можна через `no set-overload-bit`, а повернути збережений `net`/`is-type` — через `configure replace flash:pre_isis.cfg force`.'
      ],
      cliTitles: [
        'Продакшен-конфігурація плоского ядра Level-2 IS-IS із Overload BGP-Sync та Passive Loopback',
        'Перевірка сусідств IS-IS, DIS, прапорця Overload та LSDB зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show isis neighbors detail` підтверджує `L2 UP` point-to-point сусідство (`Circuit Id 00`, без DIS pseudonode) із захистом `BFD: Up`, а `show isis database` показує, що `Core-9500-2.00-00` виставив `ATT/P/OL = 0/0/1` (`OL=1`) для безпечного відведення транзитного трафіку.',
      comparisonTable: {
        title: 'Порівняння IS-IS DIS та рівнів L1/L2 з OSPF DR',
        headers: ['Архітектурний вимір', 'IS-IS (`DIS` і `L1/L2`)', 'OSPF (`DR/BDR` і `Areas`)'],
        rows: [
          ['Преемпція виборів LAN', '`DIS` преемптивний; вищий пріоритет перехоплює роль', '`DR` непреемптивний (уникає змін до відмови DR)'],
          ['Резервний призначений вузол', 'Відсутній (`no BDR`; будь-хто одразу може стати DIS)', 'Обов’язковий `BDR` на multi-access сегментах'],
          ['Сусідства в широкомовній мережі', 'Повне сусідство з УСІМА пірами (не лише з DIS)', '`DROTHER` лишаються у `2-Way` між собою'],
          ['Розташування межі області', 'На рівні маршрутизатора (`L1` / `L2` / `L1-L2`)', 'На рівні інтерфейсу (ABR розділяє області по лінках)'],
          ['Плавне відведення транзиту', '`set-overload-bit` (`OL=1`) у LSP', '`max-metric router-lsa` (`65535` stub-router)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Два новорозгорнуті `Catalyst 8000V` у межах `Area 49.0001` постійно рвуть сусідства IS-IS або демонструють зниклі маршрути зі стрімким зростанням номерів послідовності LSP',
          causes: [
            'Обидва віртуальні маршрутизатори розгорнуто з одного базового шаблону з ідентичним `6-байтним System ID` в адресі `net` (`49.0001.1921.6800.1001.00`), через що кожен вузол очищає/перезаписує LSP іншого.'
          ],
          resolution: [
            'Виконайте `show isis database` і `show clns protocol` на обох вузлах для перевірки унікальності `System ID`.',
            'Призначте кожному вузлу унікальний `System ID` у `net` на основі його власної адреси `Loopback0` і виконайте `clear isis *`.'
          ]
        },
        {
          symptom:
            'Граничний маршрутизатор `Level-1`, підключений до двох вузлів розподілу `L1-L2`, спрямовує весь інтернет-/ЦОД-трафік через повільніший резервний вихід WAN',
          causes: [
            'Обидва вузли `L1-L2` анонсують біт `ATT` в `Area 49.0001`; маршрутизатор `L1` сліпо встановлює `0.0.0.0/0` до вузла `L1-L2` із меншою внутрішньою метрикою L1 — ігноруючи реальну вартість L2 WAN.'
          ],
          resolution: [
            'Перевірте `show ip route 0.0.0.0` на вузлі `L1` і `show isis database` на наявність `ATT=1`.',
            'Налаштуйте контрольований витік L2-to-L1 на ABR `L1-L2` (або переведіть ядро в єдиний `level-2-only`), щоб L1 бачив наскрізні wide-метрики.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому два маршрутизатори IS-IS з абсолютно різними `Area ID` (`49.0001` і `49.0002`) можуть установити сусідство `UP` на прямому лінку, тоді як два `Level-1` маршрутизатори у різних областях зазнають невдачі?',
          a: 'В IS-IS збіг `Area ID` суворо перевіряється лише для сусідств `Level-1`. `Level-2` утворює міжобласну магістраль, тому маршрутизатори `Level-2` та `Level-1-2` навмисно ігнорують розбіжність `Area ID` в L2 Hello та піднімають сусідство `L2` між різними областями — за умови унікальності їхніх `System ID`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим IS-IS `DIS` функціонально відрізняється від OSPF `DR`, і чому IS-IS може дозволити собі преемптивні вибори DIS без `BDR`?',
          a: 'В OSPF вузли `DROTHER` не синхронізують LSA напряму між собою — вони встановлюють стан `FULL` лише з `DR` та `BDR`, тому преемпція `DR` розірвала б і змусила перебудовувати всі `FULL` сесії сегмента. В IS-IS кожен маршрутизатор на широкомовному LAN формує повне сусідство з УСІМА сусідами й обмінюється LSP напряму; `DIS` лише генерує Pseudonode LSP і шле періодичні `CSNP` кожні 10s, допускаючи чисту преемпцію без розриву сусідств.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `set-overload-bit on-startup wait-for-bgp` є критично обов’язковим на ядерних MPLS/BGP маршрутизаторах з IS-IS?',
          a: 'Під час перезавантаження маршрутизатора ядра IS-IS збігається за лічені секунди — значно раніше, ніж MP-BGP відновить сесії та завантажить сотні тисяч префіксів VPN/Інтернету. Без `wait-for-bgp` сусіди одразу спрямовують транзитні пакети крізь перезавантажений вузол, який відкидає їх через незаповнений BGP FIB. Утримання `OL=1` до збіжності BGP утримує транзит на резервних вузлах ядра.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому інженер має негайно перемикати `is-type` із типового значення IOS-XE (`level-1-2`) на `level-2-only` під час побудови однообласного корпоративного ядра?',
          a: 'Залишення типового `level-1-2` змушує кожен вузол підтримувати дві окремі бази LSDB (L1 і L2), розсилати подвійні набори L1 та L2 IIH Hello на кожному широкомовному інтерфейсі, генерувати дублі LSP і запускати два рушії SPF — подвоюючи накладні витрати площини керування без жодної архітектурної вигоди в однорівневому ядрі.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Налаштування Level-2 IS-IS ядра, порівняння P2P vs DIS Pseudonode та тест дренажу Overload',
        objectives: [
          'Порівняти широкомовний DIS Pseudonode LSP (`R1.01-00`) із `isis network point-to-point` (`Circuit Id 00`).',
          'Продемонструвати обхід транзитного трафіку навколо вузла ядра при активації `set-overload-bit` (`OL=1`).'
        ],
        steps: [
          'Розгорніть 3-маршрутизаторне ядро IS-IS (`R1`, `R2`, `R3`) із `is-type level-2-only` та `metric-style wide`, спершу залишивши Ethernet широкомовним і перевіривши `.01-00` у `show isis database`.',
          'Налаштуйте `isis network point-to-point` на лінках `/31` та переконайтеся у зникненні Pseudonode LSP.',
          'Додайте `set-overload-bit` на `R2` і підтвердьте `OL=1` у `show isis database` при перемиканні транзиту `R1->R3` на прямий лінк `R1–R3` без втрати досяжності Loopback `R2`.'
        ]
      }
    },
    {
      title: 'Architektura IS-IS: adresacja NSAP/NET, sąsiedztwa L1/L2/L1-L2, Overload Bit oraz DIS vs OSPF DR',
      designBrief:
        'Projektuj hierarchie routingu IS-IS od podstaw — dekodując identyfikatory NSAP/NET, egzekwując granice obszarów Level-1 i Level-2, eliminując nieoptymalne trasy ATT-bit, zestawiając wywłaszczający DIS z OSPF DR oraz osuszając rdzeń za pomocą Overload Bit.',
      overview:
        'Intermediate System to Intermediate System (IS-IS, ISO 10589 / RFC 1195) napędza wielkie rdzenie operatorskie MPLS, podkłady Segment Routing i fabryki Cisco SD-Access, ponieważ jego model granic obszarów na poziomie routera omija złożoność podziału interfejsów w OSPF. Każdy router IS-IS znajduje się w jednym obszarze identyfikowanym przez Network Entity Title (NET), buduje sąsiedztwa Level-1 lub Level-2 bezpośrednio nad ramkami warstwy 2 (`SAP 0xFEFE`), wybiera wywłaszczający Designated IS (DIS) bez BDR i steruje ruchem tranzytowym za pomocą bitu Attached (`ATT`) lub `set-overload-bit`.',
      keyConcepts: [
        {
          term: 'Struktura NSAP / NET (AFI + Area ID + System ID + NSEL)',
          detail:
            'Standardowy prywatny adres NET (`49.0001.1921.6800.1001.00`) dzieli się na `AFI 49` (prywatny obszar lokalny), `Area ID` (`0001`, zmiennej długości `1–13` bajtów), stały `6-bajtowy System ID` (`1921.6800.1001`, typowo kodowany BCD z Loopback0) oraz `1-bajtowy NSEL` (`00` wskazujący sam router). Każdy router wymaga globalnie unikalnego System ID w domenie zalewania.'
        },
        {
          term: 'Granice obszarów L1, L2 i L1-L2 (poziom routera vs interfejsowy ABR w OSPF)',
          detail:
            'W odróżnieniu od OSPF, gdzie interfejsy należą do różnych obszarów łączonych przez ABR, cały router IS-IS należy do jednego obszaru. Routery `Level-1` zestawiają sesje L1 wyłącznie z sąsiadami o tym samym `Area ID`; `Level-2` tworzą ciągły szkielet niezależnie od `Area ID`; domyślny tryb IOS-XE `is-type level-1-2` utrzymuje OBIE bazy danych, marnując pamięć i CPU w płaskim rdzeniu bez ustawienia `level-2-only`.'
        },
        {
          term: 'Bit ATT (Attached) i pułapka domyślnej trasy do najbliższego wyjścia',
          detail:
            'Gdy router `L1-L2` styka się z innymi obszarami Level-2, ustawia bit `ATT` w swoim L1 LSP (`0x01`). Czyste routery `Level-1` automatycznie instalują trasę domyślną `0.0.0.0/0` do najbliższego węzła L1-L2 — co powoduje nieoptymalny ruch asymetryczny, jeśli jeden węzeł L1-L2 leży nieco bliżej niż optymalne wyjście WAN w L2.'
        },
        {
          term: 'Wywłaszczający DIS vs wybory OSPF DR/BDR',
          detail:
            'W sieciach rozgłoszeniowych Ethernet IS-IS wybiera jednego Designated Intermediate System (`DIS`, najwyższy `isis priority 0–127`, domyślnie `64`, rozstrzygane najwyższym SNPA/MAC) do generowania Pseudonode LSP i wysyłania okresowych `CSNP` co 10 sekund. Co kluczowe, wybór DIS jest wywłaszczający (`brak BDR`), a wszystkie routery niebędące DIS nawiązują pełne sąsiedztwo ze wszystkimi pozostałymi zamiast zatrzymania w `2-Way`.'
        },
        {
          term: 'Overload Bit (set-overload-bit) do bezpiecznego osuszania i synchronizacji BGP',
          detail:
            'Komenda `set-overload-bit` ustawia flagę `OL` w LSP routera (`0x04`), nakazując sąsiadom omijać go dla ruchu tranzytowego przy zachowaniu osiągalności jego własnych podsieci stub. Połączenie `set-overload-bit on-startup wait-for-bgp` zapobiega czarnym dziurom podczas startu routera rdzeniowego przed pełną konwergencją BGP.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: ujednolić schemat BCD System ID wyprowadzony bezpośrednio z adresów `Loopback0` (`10.255.0.1` -> `0102.5500.0001`), jawnie ustawić `is-type level-2-only` (o ile nie zaprojektowano jawnej hierarchii dwupoziomowej) i włączyć wszędzie `metric-style wide`.',
        'Ograniczenia platformy: Catalyst 9300/9500/9600 oraz Catalyst 8300/8500 na IOS-XE 17.15 wspierają IS-IS dla IPv4/IPv6 (`multi-topology`) i VRF; pamiętaj, że licencja Catalyst 9200 Network Essentials wyklucza pełny dynamiczny routing IS-IS (wymagana Advantage). Monitoruj limity `show clns interface` i `show isis database` w sieciach SD-Access oraz wieloobszarowym MPLS.',
        'Ostrzeżenie o ryzyku operacyjnym: klonowanie obrazów VM/routerów (C8000V/CSR) z identycznym System ID w `net 49.0001...` powoduje katastrofalne nadpisywanie LSP w całym szkielecie. Pozostawienie domyślnego `is-type level-1-2` w płaskim rdzeniu podwaja zalewanie LSP i przeliczanie SPF bez potrzeby, a pominięcie `set-overload-bit on-startup wait-for-bgp` zrzuca pakiety tranzytowe na nowo uruchomionym rdzeniu zanim MP-BGP zaimportuje trasy.',
        'Deterministyczny rollback: przed zmianą `is-type` lub `net` zapisz `show isis neighbors`, `show isis database` i `show ip route isis`. Osuszanie wycofasz poleceniem `no set-overload-bit`, a stary `net`/`is-type` przywrócisz przez `configure replace flash:pre_isis.cfg force`.'
      ],
      cliTitles: [
        'Produkcyjna konfiguracja płaskiego rdzenia Level-2 IS-IS z Overload BGP-Sync i Passive Loopback',
        'Audyt sąsiedztw IS-IS, DIS, flagi Overload oraz LSDB z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show isis neighbors detail` potwierdza sesję `L2 UP` point-to-point (`Circuit Id 00`, brak pseudowęzła DIS) chronioną przez `BFD: Up`, natomiast `show isis database` pokazuje `Core-9500-2.00-00` z flagą `ATT/P/OL = 0/0/1` (`OL=1`) bezpiecznie omijającą tranzyt.',
      comparisonTable: {
        title: 'Porównanie IS-IS DIS i poziomów L1/L2 z OSPF DR',
        headers: ['Wymiar architektury', 'IS-IS (`DIS` i `L1/L2`)', 'OSPF (`DR/BDR` i `Areas`)'],
        rows: [
          ['Wywłaszczanie wyboru w LAN', '`DIS` wywłaszcza; wyższy priorytet przejmuje rolę czysto', '`DR` niewywłaszczalny (unika wahań do awarii DR)'],
          ['Zapasowy węzeł wyznaczony', 'Brak (`no BDR`; każdy może od razu zostać DIS)', 'Obowiązkowy `BDR` na segmentach multi-access'],
          ['Sąsiedztwa w sieci rozgłoszeniowej', 'Pełne sąsiedztwo ze WSZYSTKIMI sąsiadami (nie tylko DIS)', '`DROTHER` pozostają w `2-Way` między sobą'],
          ['Umiejscowienie granicy obszaru', 'Na routerze (`L1` / `L2` / `L1-L2`)', 'Na interfejsach (ABR dzieli obszary na łączach)'],
          ['Kontrolowane osuszanie tranzytu', '`set-overload-bit` (`OL=1`) w LSP', '`max-metric router-lsa` (`65535` stub-router)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Dwa nowo uruchomione `Catalyst 8000V` w `Area 49.0001` wielokrotnie zrywają sąsiedztwa IS-IS lub wykazują zanikające trasy przy gwałtownie rosnących numerach sekwencyjnych LSP',
          causes: [
            'Oba routery wirtualne zostały utworzone z tego samego szablonu i współdzielą identyczny `6-bajtowy System ID` w adresie `net` (`49.0001.1921.6800.1001.00`), przez co nawzajem czyszczą/nadpisują swoje LSP.'
          ],
          resolution: [
            'Sprawdź unikalność `System ID` na obu węzłach poleceniami `show isis database` oraz `show clns protocol`.',
            'Przypisz unikalny `System ID` w `net` wyliczony z indywidualnego `Loopback0` i wyczyść proces (`clear isis *`).'
          ]
        },
        {
          symptom:
            'Router brzegowy `Level-1` podpięty do dwóch węzłów dystrybucyjnych `L1-L2` wysyła cały ruch do Internetu i DC przez wolniejsze zapasowe wyjście WAN',
          causes: [
            'Oba węzły `L1-L2` ogłaszają bit `ATT` w `Area 49.0001`; router `L1` ślepo instaluje `0.0.0.0/0` przez węzeł `L1-L2` o niższej wewnętrznej metryce L1 — ignorując faktyczne koszty L2 WAN.'
          ],
          resolution: [
            'Zweryfikuj `show ip route 0.0.0.0` na węźle `L1` oraz flagę `ATT=1` w `show isis database`.',
            'Wdróż kontrolowany wyciek L2-to-L1 na węzłach ABR `L1-L2` (lub spłaszcz domenę do `level-2-only`), aby L1 widział rzeczywiste metryki Wide.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego dwa routery IS-IS o całkowicie różnych `Area ID` (`49.0001` vs `49.0002`) wciąż nawiązują sąsiedztwo `UP` na wspólnym łączu, podczas gdy dwa routery `Level-1` w różnych obszarach zawodzą?',
          a: 'W IS-IS zgodność `Area ID` jest wymagana wyłącznie dla sąsiedztw `Level-1`. `Level-2` tworzy szkielet międzyobszarowy, więc routery `Level-2` i `Level-1-2` celowo ignorują niezgodność `Area ID` w pakietach L2 Hello i zestawiają sąsiedztwo `L2` między różnymi obszarami — pod warunkiem zachowania unikalnych `System ID`.',
          difficulty: 'Senior'
        },
        {
          q: 'Czym IS-IS `DIS` różni się funkcjonalnie od OSPF `DR` i dlaczego IS-IS może bezpiecznie wywłaszczać DIS bez utrzymywania `BDR`?',
          a: 'W OSPF routery `DROTHER` nie wymieniają LSA bezpośrednio między sobą — osiągają `FULL` wyłącznie z `DR` i `BDR`, więc wywłaszczenie `DR` zerwałoby i zmuszało do odbudowy wszystkie sesje `FULL` w segmencie. W IS-IS każdy router w sieci LAN nawiązuje pełne sąsiedztwo ze WSZYSTKIMI sąsiadami i bezpośrednio wymienia LSP; `DIS` generuje jedynie Pseudonode LSP i wysyła `CSNP` co 10s, co pozwala na wywłaszczenie bez utraty sąsiedztw.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `set-overload-bit on-startup wait-for-bgp` jest obowiązkowy na rdzeniowych routerach MPLS/BGP pracujących pod kontrolą IS-IS?',
          a: 'Po restarcie routera rdzeniowego IS-IS osiąga konwergencję w kilka sekund — znacznie wcześniej niż MP-BGP odtworzy sesje i zaimportuje setki tysięcy prefiksów VPN/Internet. Bez `wait-for-bgp` sąsiedzi od razu kierują ruch tranzytowy przez uruchomiony router, który go gubi z powodu niepełnego BGP FIB. Utrzymanie `OL=1` aż do zbieżności BGP zatrzymuje tranzyt na zapasowych węzłach rdzenia.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego w płaskim jednowarstwowym rdzeniu korporacyjnym należy od razu zmienić domyślny `is-type` z `level-1-2` na `level-2-only`?',
          a: 'Pozostawienie domyślnego `level-1-2` zmusza każdy router do utrzymywania dwóch osobnych baz LSDB (L1 i L2), wysyłania osobnych pakietów L1 i L2 IIH Hello na każdym interfejsie rozgłoszeniowym, generowania podwójnych LSP i uruchamiania dwóch silników SPF — podwajając obciążenie płaszczyzny sterowania bez żadnego zysku w płaskim rdzeniu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Konfiguracja rdzenia Level-2 IS-IS, porównanie P2P vs DIS Pseudonode i test osuszania Overload',
        objectives: [
          'Zestawić rozgłoszeniowy DIS Pseudonode LSP (`R1.01-00`) z `isis network point-to-point` (`Circuit Id 00`).',
          'Zademonstrować przekierowanie ruchu tranzytowego wokół węzła rdzenia po włączeniu `set-overload-bit` (`OL=1`).'
        ],
        steps: [
          'Skonfiguruj 3-routerowy rdzeń IS-IS (`R1`, `R2`, `R3`) z `is-type level-2-only` i `metric-style wide`, zostawiając początkowo Ethernet jako broadcast i weryfikując `.01-00` w `show isis database`.',
          'Dodaj `isis network point-to-point` na łączach `/31` i potwierdź zniknięcie wpisów Pseudonode LSP.',
          'Włącz `set-overload-bit` na `R2` i sprawdź ustawienie `OL=1` w `show isis database`, podczas gdy tranzyt `R1->R3` przenosi się na bezpośrednie łącze `R1–R3` bez utraty osiągalności Loopbacka `R2`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 6. rt-isis-tlv-lsp-csnp-psnp
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-isis-tlv-lsp-csnp-psnp',
    {
      title: 'Розширюваність TLV в IS-IS, флудинг LSP, синхронізація CSNP/PSNP та пастки заповнення MTU',
      designBrief:
        'Розберіть транспорт Layer 2 CLNS в IS-IS, розширюваність через Type-Length-Value (TLV), синхронізацію бази через CSNP/PSNP і небезпечні пастки приховування дефектів L2 MTU через вимкнення IS-IS Hello padding.',
      overview:
        'IS-IS завдячує своїм десятиліттям актуальності для IPv4, IPv6, MPLS-TE, Segment Routing та андерлеїв EVPN кодуванню Type-Length-Value (TLV) всередині Link State PDU (LSP), що передаються напряму в кадрах Ethernet Layer 2 (`802.2 LLC SAP 0xFEFE`) без IP-заголовків. Відсутність залежності від IP-транспорту захищає від віддаленої IP-підміни й дозволяє легко додавати нові TLV без перероблення протоколу — водночас типова поведінка `hello padding` навмисно доповнює IIH-кадри до повного MTU інтерфейсу (`1497+` байтів), миттєво виявляючи приховані збої операторського MTU або створюючи тихі чорні діри флудингу LSP при необережному вимкненні.',
      keyConcepts: [
        {
          term: 'Інкапсуляція CLNS Layer 2 та ізоляція безпеки',
          detail:
            'PDU протоколу IS-IS (`IIH`, `LSP`, `CSNP`, `PSNP`) інкапсулюються безпосередньо в кадри 802.2 LLC (`DSAP=0xFE, SSAP=0xFE, Control=0x03`), а НЕ в IP-пакети (`IP protocol 89` належить OSPF). Зловмисник із віддаленої підмережі не здатен маршрутизувати підроблені пакети IS-IS крізь L3-хопи.'
        },
        {
          term: 'Базові та розширені TLV IS-IS (128/130 проти 22/135/235/236)',
          detail:
            'Кожен PDU IS-IS складається з заголовка та змінних кортежів `TLV` (`Type`, `Length`, `Value`): `TLV 1` (Area Addr), `TLV 129` (NLPID: `0xCC` IPv4 / `0x8E` IPv6), `TLV 132` (Interface IP) і `TLV 137` (Dynamic Hostname). Застарілі вузькі метрики використовують `TLV 2` (6 біт) і `TLV 128/130`, тоді як сучасний `metric-style wide` — `TLV 22` (24-бітна Extended IS Reachability + суб-TLV для TE/SR), `TLV 135` (32-бітна Extended IP Reachability) і `TLV 235/236` для Multi-Topology IPv6.'
        },
        {
          term: 'Формат LSPID (SystemID.Pseudonode-Fragment) і зворотний відлік Holdtime',
          detail:
            'Ідентифікатор `0102.5500.0001.00-02` кодує `System ID` відправника, `00` для реального вузла (`01+` для LAN Pseudonode) і `02` для номера фрагмента LSP, коли оголошення перевищують `lsp-mtu` (`1492` типово). На відміну від OSPF, де `LS Age` росте *вгору* до `3600s`, в IS-IS `Holdtime` іде *вниз* від `max-lsp-lifetime` (`1200s` типово) до `0` (`purge`), оновлюючись кожні `900s` (`lsp-refresh-interval`).'
        },
        {
          term: 'Синхронізація CSNP проти PSNP (P2P проти широкомовного LAN)',
          detail:
            '`CSNP` (Complete Sequence Number PDU) містить повний підсумок LSDB; на широкомовному LAN `DIS` розсилає `CSNP` кожні `10s` (`без явного ACK`), а піри запитують відсутні LSP через `PSNP`. На лінках Point-to-Point `CSNP` надсилається один раз при піднятті сусідства, а кожен отриманий `LSP` явно підтверджується `PSNP` (і повторюється без підтвердження).'
        },
        {
          term: 'Пастки Hello Padding (IIH Padding) та lsp-mtu',
          detail:
            'Типово IOS-XE доповнює кожен IS-IS Hello (`IIH`) до повного MTU інтерфейсу (`1497` байтів на 1500B Ethernet), щоб відловити асиметричні дефекти L2 MTU ДО формування сусідства. Вимкнення `no isis hello padding` пропускає сусідство поверх лінка 1400B MTU — але великі оновлення `LSP` розміром `1492` байти тихо зникатимуть, якщо також не знизити `lsp-mtu`!'
        }
      ],
      architectureDetails: [
        'Передумови: уніфікуйте фізичний/L2 MTU на всіх транзитних транках (`system mtu` / `mtu 9000` або однорідний `1500`), встановіть `lsp-mtu` нижче найменшого MTU андерлею (наприклад, `1400` на інкапсульованих лінках MPLS/GRE проти `1492` на чистому Ethernet) і ввімкніть криптографічну автентифікацію IS-IS (`authentication mode` / `key-chain`) на зовнішніх WAN-лінках.',
        'Обмеження платформи: Catalyst 9500/9600 і Catalyst 8300/8500 на IOS-XE 17.15 підтримують автентифікацію RFC 5310 HMAC-SHA (`key-chain` із `cryptographic-algorithm hmac-sha-256`) та до 256 фрагментів LSP на один System ID (`00`–`FF`). Контролюйте `lsp-gen-interval` і `lsp-refresh-interval` при масштабі понад `2,000+` префіксів.',
        'Попередження про операційний ризик: сліпе додавання `no isis hello padding` для запуску сусідства, що застрягло в `INIT` поверх QinQ/VPLS, пропускає 60-байтний Hello у `UP`, але блокує флудинг `1492`-байтних `LSP` — створюючи `UP` сусідство з розсинхронізованим LSDB (зниклі маршрути й шторми повторних передач). Увімкнений `hello padding` навпаки оберігає цілісність LSDB.',
        'Детермінований відкат: збережіть `show isis database detail`, `show clns traffic` та `show isis lsp-log` перед редагуванням `lsp-mtu`, `hello padding` або `key-chain`. При зростанні помилок контрольних сум чи ретрансмісій поверніть `lsp-mtu 1492` і `hello padding` (або відкотіть ключі) через `configure replace flash:pre_isis_tlv.cfg force`.'
      ],
      cliTitles: [
        'IS-IS Wide TLV, автентифікація HMAC-SHA, таймери LSP та узгодження MTU інкапсуляції',
        'Аудит TLV, фрагментів LSP, лічильників CSNP/PSNP й автентифікації зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show isis database detail` виводить сучасні `TLV 22` (`IS-Extended`), `TLV 135` (`IP-Extended`), `TLV 137` (`Hostname`) і `NLPID 0xCC/0x8E`, тоді як `show clns traffic` підтверджує синхронний обмін `CSNP`/`PSNP` із нульовими `Auth Failures` і `LSP Checksum Errors`.',
      comparisonTable: {
        title: 'Типи PDU протоколу IS-IS та ключові функції TLV',
        headers: ['Ідентифікатор PDU / TLV', 'Область і транспорт', 'Основна інженерна функція'],
        rows: [
          ['`IIH` (L1/L2/P2P Hello)', 'Multicast L2 (`0180.c200.0014/15` або P2P)', 'Виявляє пірів, звіряє Area/Auth/MTU (`hello padding`), обирає DIS'],
          ['`LSP` (Link State PDU)', 'Флудиться по домену L1 або L2', 'Переносить TLV топології/префіксів; відраховує життя вниз до `0`'],
          ['`CSNP` (Complete SNP)', 'Кожні 10s від DIS; одноразово при P2P up', 'Узагальнює заголовки повної LSDB (`LSPID`, `Seq`, `Checksum`, `Holdtime`)'],
          ['`PSNP` (Partial SNP)', 'Multicast LAN або unicast P2P', 'Запитує відсутні LSP (LAN/P2P) і підтверджує отримані LSP (P2P)'],
          ['`TLV 22` та `TLV 135`', 'Всередині L1/L2 LSP (`metric-style wide`)', '24-бітні метрики лінків (+ суб-TLV TE/SR) і 32-бітні IPv4 префікси']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Піринг IS-IS через операторський QinQ зависає в `INIT`, а вимкнення `hello padding` піднімає сусідство в `UP`, проте віддалені префікси відсутні в `show ip route`',
          causes: [
            'Операторський канал пропускає стандартні 1500B IP-кадри (`1514` L2), але ріже кадри понад 1518 байтів із QinQ-тегами — блокуючи як доповнені `IIH`, так і `1492`-байтні `LSP`.'
          ],
          resolution: [
            'Знову ввімкніть `isis hello padding`, щоб виключити приховану часткову синхронізацію, перевірте канальний MTU через `ping <peer> size 1500 df-bit` і підніміть MTU оператора до `1522+` або симетрично зменште `clns mtu` / `lsp-mtu 1400`.'
          ]
        },
        {
          symptom:
            '`show clns traffic` на P2P-транку стрімко нарощує `Retransmitted LSPs`, а завантаження CPU залишається підвищеним',
          causes: [
            'Невідповідність `authentication key-chain` або асиметричні втрати MTU/контрольних сум `LSP` заважають сусіду надсилати підтвердження `PSNP` на фрагменти LSP.'
          ],
          resolution: [
            'Звірте збіг режиму автентифікації (`md5` проти `hmac-sha-256`) і `key-chain` на обох вузлах через `show isis lsp-log` та `debug isis update-packets`.',
            'Переконайтеся, що `lsp-mtu` не перевищує найменший `clns mtu` на жодній P2P-ділянці домену флудингу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому IS-IS здатен упроваджувати абсолютно нові технології на кшталт IPv6, MPLS-TE, Multi-Topology і Segment Routing SID без переписування базового пакетного рушія, на відміну від OSPFv2, який потребував OSPFv3?',
          a: 'OSPFv2 жорстко вшив семантику IPv4 у заголовки пакетів, структури Router-LSA і LS-ID Network-LSA, що змусило створювати окремий протокол (`OSPFv3`, RFC 5340) для IPv6. IS-IS працює напряму поверх Layer 2 CLNS (`SAP 0xFEFE`) і зберігає весь стан маршрутизації всередині універсальних кортежів `TLV` (`TLV 22`, `135`, `236`, суб-TLV Segment Routing) — тому додавання нового сімейства адрес або індексу MPLS зводиться до реєстрації нового коду TLV.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, чому сліпе додавання `no isis hello padding` для запуску сусідства IS-IS, що застрягло в `INIT`, часто перетворює помітний збій на невидимий розкол LSDB.',
          a: 'IS-IS навмисно доповнює Hello (`IIH`) до MTU інтерфейсу, щоб перевірити цілісність L2 повного розміру ще до прийому сусіда. Вимкнення заповнення дозволяє коротким 60-байтним Hello підняти стан `UP` крізь канал зі зламаним MTU, але великі `1492`-байтні флуди `LSP` і далі зникають у транзиті — залишаючи обох пірів `UP` із несинхронізованими таблицями маршрутизації.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте, як `CSNP` і `PSNP` в IS-IS забезпечують надійний флудинг на лінку Point-to-Point проти широкомовного LAN Ethernet.',
          a: 'На лінку Point-to-Point піри обмінюються одним початковим `CSNP` під час старту для звірки баз, а кожен наступний `LSP` явно підтверджується пакетом `PSNP` (і повторюється без ACK). На широкомовному LAN явні `PSNP` ACK для звичайного флудингу не надсилаються — натомість `DIS` кожні `10` секунд розсилає повний `CSNP`, за яким вузол із прогалиною запитує бракуючий LSP через `PSNP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому IS-IS веде зворотний відлік `LSP Holdtime` до `0` (`max-lsp-lifetime 1200s` типово) замість зростального `LS Age` в OSPF, і що станеться, якщо `lsp-refresh-interval` перевищить `max-lsp-lifetime`?',
          a: 'Зворотний відлік до нуля спрощує очищення: щойно LSP досягає `0`, будь-який маршрутизатор вилучає його (`purge`), а автор оновлює LSP кожні `lsp-refresh-interval` (`900s` типово) для скидання лічильника. Якщо `lsp-refresh-interval` більший за `max-lsp-lifetime`, дійсні LSP встигатимуть прострочуватися й видалятися на сусідах до планового оновлення автором.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аналіз IS-IS TLV 22/135/137, лічильників CSNP/PSNP і збою MTU Hello-Padding',
        objectives: [
          'Дослідити `TLV 22`, `TLV 135` і `TLV 137` у `show isis database detail` за `metric-style wide`.',
          'Відтворити й діагностувати чорну діру MTU, коли `no isis hello padding` маскує зрив синхронізації `LSP`.'
        ],
        steps: [
          'Увімкніть `metric-style wide` на парі маршрутизаторів IS-IS та перегляньте `TLV 22` і `TLV 135` у `show isis database detail`.',
          'Знизьте L2 MTU на проміжному комутаторі до `1400` байтів при `1500` на маршрутизаторах та переконайтеся, що `IIH` hello padding блокує підняття сусідства.',
          'Тимчасово задайте `no isis hello padding`, зафіксуйте стан `UP` із застряглими `PSNP`/відсутніми великими LSP-фрагментами, після чого встановіть `lsp-mtu 1350` і поверніть `hello padding`.'
        ]
      }
    },
    {
      title: 'Rozszerzalność TLV w IS-IS, zalewanie LSP, synchronizacja CSNP/PSNP i pułapki wypełniania MTU',
      designBrief:
        'Rozszyfruj transport warstwy 2 CLNS w IS-IS, rozszerzalność protokołu przez Type-Length-Value (TLV), synchronizację baz przez CSNP/PSNP oraz groźne pułapki wyłączania IS-IS Hello padding przy niezgodnym MTU łączy.',
      overview:
        'IS-IS zawdzięcza swoją wieloletnią aktualność dla IPv4, IPv6, MPLS-TE, Segment Routing i podkładów EVPN kodowaniu Type-Length-Value (TLV) w pakietach Link State PDU (LSP) przesyłanych bezpośrednio w ramkach Ethernet warstwy 2 (`802.2 LLC SAP 0xFEFE`) bez nagłówków IP. Brak zależności od transportu IP chroni przed zdalnym spoofingiem i pozwala łatwo dodawać nowe TLV bez przeprojektowania protokołu — jednak domyślne zachowanie `hello padding` celowo dopełnia ramki IIH do pełnego MTU interfejsu (`1497+` bajtów), natychmiast ujawniając ukryte wady MTU operatora albo tworząc ciche czarne dziury zalewania LSP po pochopnym wyłączeniu.',
      keyConcepts: [
        {
          term: 'Enkapsulacja CLNS warstwy 2 i izolacja bezpieczeństwa',
          detail:
            'Pakiety PDU protokołu IS-IS (`IIH`, `LSP`, `CSNP`, `PSNP`) są osadzane bezpośrednio w ramkach 802.2 LLC (`DSAP=0xFE, SSAP=0xFE, Control=0x03`), a NIE w pakietach IP (`IP protocol 89` należy do OSPF). Atakujący z odległej podsieci nie może przesłać sfałszowanych pakietów IS-IS przez skoki warstwy 3.'
        },
        {
          term: 'Podstawowe i rozszerzone TLV IS-IS (128/130 vs 22/135/235/236)',
          detail:
            'Każdy PDU IS-IS składa się z nagłówka oraz zmiennych krotek `TLV` (`Type`, `Length`, `Value`): `TLV 1` (Area Addr), `TLV 129` (NLPID: `0xCC` IPv4 / `0x8E` IPv6), `TLV 132` (Interface IP) oraz `TLV 137` (Dynamic Hostname). Starsze wąskie metryki używają `TLV 2` (6 bitów) i `TLV 128/130`, natomiast współczesny `metric-style wide` — `TLV 22` (24-bitowe Extended IS Reachability + sub-TLV dla TE/SR), `TLV 135` (32-bitowe Extended IP Reachability) oraz `TLV 235/236` dla Multi-Topology IPv6.'
        },
        {
          term: 'Struktura LSPID (SystemID.Pseudonode-Fragment) i odliczanie czasu życia',
          detail:
            'Identyfikator `0102.5500.0001.00-02` koduje `System ID` źródła, `00` dla fizycznego routera (`01+` dla pseudowęzła LAN) i `02` jako numer fragmentu LSP przy przekroczeniu `lsp-mtu` (`1492` domyślnie). W przeciwieństwie do OSPF zliczającego `LS Age` w górę do `3600s`, IS-IS odlicza `Holdtime` w dół od `max-lsp-lifetime` (`1200s` domyślnie) do `0` (`purge`), odświeżając go co `900s` (`lsp-refresh-interval`).'
        },
        {
          term: 'Synchronizacja CSNP vs PSNP (P2P vs sieć rozgłoszeniowa LAN)',
          detail:
            '`CSNP` (Complete Sequence Number PDU) zawiera podsumowanie całej bazy LSDB; w sieci LAN `DIS` rozsyła `CSNP` co `10s` (`bez jawnego ACK`), a sąsiedzi proszą o brakujące LSP przez `PSNP`. Na łączach Point-to-Point `CSNP` wysyłany jest raz przy starcie sesji, a każdy odebrany `LSP` jest jawnie potwierdzany pakietem `PSNP` (z retransmisją przy braku ACK).'
        },
        {
          term: 'Pułapki Hello Padding (IIH Padding) oraz lsp-mtu',
          detail:
            'Domyślnie IOS-XE dopełnia każdy pakiet IS-IS Hello (`IIH`) do pełnego MTU interfejsu (`1497` bajtów dla 1500B Ethernet), aby wykryć asymetryczne czarne dziury MTU L2 PRZED nawiązaniem sąsiedztwa. Wyłączenie `no isis hello padding` pozwala zestawić sesję na łączu 1400B MTU — ale duże aktualizacje `LSP` o rozmiarze `1492` bajtów będą po cichu ginąć bez jednoczesnego obniżenia `lsp-mtu`!'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: ujednolić MTU fizyczne/L2 na wszystkich trunkach tranzytowych (`system mtu` / `mtu 9000` lub spójne `1500`), ustaw `lsp-mtu` poniżej najmniejszego MTU podkładu (np. `1400` dla łączy z narzutem MPLS/GRE wobec domyślnych `1492` w czystym Ethernecie) oraz włącz kryptograficzne uwierzytelnianie IS-IS (`authentication mode` / `key-chain`) na zewnętrznych łączach WAN.',
        'Ograniczenia platformy: Catalyst 9500/9600 oraz Catalyst 8300/8500 w IOS-XE 17.15 obsługują uwierzytelnianie RFC 5310 HMAC-SHA (`key-chain` z `cryptographic-algorithm hmac-sha-256`) oraz do 256 fragmentów LSP na jeden System ID (`00`–`FF`). Kontroluj `lsp-gen-interval` i `lsp-refresh-interval` przy skali powyżej `2,000+` prefiksów.',
        'Ostrzeżenie o ryzyku operacyjnym: ślepe zastosowanie `no isis hello padding` jako lekarstwa na sesję utkniętą w `INIT` przez QinQ/VPLS przepuszcza 60-bajtowe Hello do stanu `UP`, ale zrywa zalewanie `1492`-bajtowych pakietów `LSP` — tworząc sesję `UP` z rozjechaną bazą LSDB (brakujące trasy i burze retransmisji). Zachowanie `hello padding` chroni integralność LSDB.',
        'Deterministyczny rollback: zapisz `show isis database detail`, `show clns traffic` i `show isis lsp-log` przed zmianami `lsp-mtu`, `hello padding` lub `key-chain`. Jeśli wzrosną błędy sum kontrolnych lub retransmisje LSP, przywróć `lsp-mtu 1492` i `hello padding` (lub wycofaj klucze) przez `configure replace flash:pre_isis_tlv.cfg force`.'
      ],
      cliTitles: [
        'IS-IS Wide TLV, uwierzytelnianie HMAC-SHA, timery LSP i wyrównanie MTU enkapsulacji',
        'Audyt TLV, fragmentów LSP, liczników CSNP/PSNP i uwierzytelniania z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show isis database detail` pokazuje nowoczesne `TLV 22` (`IS-Extended`), `TLV 135` (`IP-Extended`), `TLV 137` (`Hostname`) oraz `NLPID 0xCC/0x8E`, podczas gdy `show clns traffic` potwierdza zsynchronizowaną wymianę `CSNP`/`PSNP` przy zerowych `Auth Failures` i `LSP Checksum Errors`.',
      comparisonTable: {
        title: 'Typy pakietów PDU w IS-IS i główne funkcje TLV',
        headers: ['Identyfikator PDU / TLV', 'Zakres i transport', 'Główna funkcja inżynierska'],
        rows: [
          ['`IIH` (L1/L2/P2P Hello)', 'Multicast L2 (`0180.c200.0014/15` lub P2P)', 'Wykrywa sąsiadów, sprawdza Area/Auth/MTU (`hello padding`), wybiera DIS'],
          ['`LSP` (Link State PDU)', 'Rozsyłany po domenie L1 lub L2', 'Przenosi TLV topologii/prefiksów; odlicza czas życia w dół do `0`'],
          ['`CSNP` (Complete SNP)', 'Co 10s przez DIS; raz na starcie P2P', 'Podsumowuje nagłówki całej LSDB (`LSPID`, `Seq`, `Checksum`, `Holdtime`)'],
          ['`PSNP` (Partial SNP)', 'Multicast LAN lub unicast P2P', 'Żąda brakujących LSP (LAN/P2P) i potwierdza odebrane LSP (P2P)'],
          ['`TLV 22` i `TLV 135`', 'Wewnątrz L1/L2 LSP (`metric-style wide`)', '24-bitowe metryki łączy (+ sub-TLV TE/SR) i 32-bitowe prefiksy IPv4']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Sąsiedztwo IS-IS przez operatorskie łącze QinQ stoi w `INIT`, a dodanie `no isis hello padding` zmienia stan na `UP`, lecz zdalne prefiksy nie pojawiają się w `show ip route`',
          causes: [
            'Łącze operatora przepuszcza standardowe ramki IP 1500B (`1514` L2), ale odrzuca ramki powyżej 1518 bajtów z tagiem QinQ — gubiąc zarówno dopełnione `IIH`, jak i `1492`-bajtowe `LSP`.'
          ],
          resolution: [
            'Przywróć `isis hello padding`, aby wykluczyć ukrytą desynchronizację, przetestuj MTU ścieżki przez `ping <peer> size 1500 df-bit` i podnieś MTU operatora do `1522+` albo symetrycznie obniż `clns mtu` / `lsp-mtu 1400`.'
          ]
        },
        {
          symptom:
            '`show clns traffic` gwałtownie zlicza `Retransmitted LSPs` na łączu P2P przy podwyższonym zużyciu CPU',
          causes: [
            'Niezgodny `authentication key-chain` albo asymetryczne odrzucanie większych ramek `LSP` uniemożliwia sąsiadowi odesłanie potwierdzeń `PSNP` dla rozsyłanych fragmentów LSP.'
          ],
          resolution: [
            'Zweryfikuj identyczny tryb uwierzytelniania (`md5` vs `hmac-sha-256`) i `key-chain` na obu routerach poprzez `show isis lsp-log` oraz `debug isis update-packets`.',
            'Upewnij się, że `lsp-mtu` nie przekracza najmniejszego `clns mtu` na żadnym łączu P2P w domenie.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego IS-IS potrafi wchłaniać zupełnie nowe technologie jak IPv6, MPLS-TE, Multi-Topology czy Segment Routing SID bez przebudowy podstawowego silnika pakietów, w przeciwieństwie do OSPFv2 wymagającego OSPFv3?',
          a: 'OSPFv2 wbudował semantykę IPv4 na sztywno w nagłówki pakietów, struktury Router-LSA oraz LS-ID dla Network-LSA, wymuszając osobny protokół (`OSPFv3`, RFC 5340) dla IPv6. IS-IS działa bezpośrednio nad warstwą 2 CLNS (`SAP 0xFEFE`) i przechowuje wszystkie informacje routingu w generycznych rekordach `TLV` (`TLV 22`, `135`, `236`, sub-TLV Segment Routing) — dodanie nowej rodziny adresowej czy indeksu MPLS wymaga jedynie nowego typu TLV.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, dlaczego bezrefleksyjne włączenie `no isis hello padding` w celu naprawy sesji utkniętej w `INIT` często zamienia widoczny alarm w cichy rozjazd baz LSDB.',
          a: 'IS-IS celowo dopełnia pakiety Hello (`IIH`) do pełnego MTU interfejsu, aby zweryfikować drożność L2 dla pełnowymiarowych ramek jeszcze przed akceptacją sąsiada. Wyłączenie dopełniania pozwala małym 60-bajtowym Hello zestawić stan `UP` mimo uszkodzonego MTU, ale duże `1492`-bajtowe zalewy `LSP` nadal giną po drodze — zostawiając oba routery `UP` z niepełnymi tablicami tras.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj mechanizm zapewniania niezawodnego zalewania przez `CSNP` i `PSNP` na łączu Point-to-Point względem sieci rozgłoszeniowej Ethernet.',
          a: 'Na łączu Point-to-Point sąsiedzi wymieniają jeden początkowy `CSNP` na starcie w celu uzgodnienia baz, a każdy kolejny `LSP` jest jawnie potwierdzany pakietem `PSNP` (z retransmisją w razie braku ACK). W sieci rozgłoszeniowej LAN zwykłe pakiety `LSP` nie dostają jawnych `PSNP` ACK — zamiast tego `DIS` co `10` sekund rozsyła pełny `CSNP`, pozwalając węzłom z brakami pobrać zgubione LSP przez `PSNP`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego IS-IS odlicza `LSP Holdtime` w dół do `0` (`max-lsp-lifetime 1200s` domyślnie) zamiast rosnącego `LS Age` jak w OSPF i co się dzieje, gdy `lsp-refresh-interval` przekracza `max-lsp-lifetime`?',
          a: 'Odliczanie w dół do zera upraszcza wygaszanie: każdy LSP osiągający `0` jest usuwany (`purge`), a router źródłowy odświeża swój LSP co `lsp-refresh-interval` (`900s` domyślnie), resetując licznik. Jeśli `lsp-refresh-interval` będzie większe niż `max-lsp-lifetime`, ważne LSP będą wygasać i znikać u sąsiadów, zanim autor zdąży je odświeżyć.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Analiza TLV 22/135/137 w IS-IS, liczników CSNP/PSNP oraz błędu MTU Hello-Padding',
        objectives: [
          'Zbadać `TLV 22`, `TLV 135` i `TLV 137` w `show isis database detail` przy `metric-style wide`.',
          'Odtworzyć i zdiagnozować czarną dziurę MTU, w której `no isis hello padding` ukrywa brak synchronizacji `LSP`.'
        ],
        steps: [
          'Skonfiguruj `metric-style wide` na parze routerów IS-IS i zweryfikuj opisy `TLV 22` oraz `TLV 135` w `show isis database detail`.',
          'Obniż MTU ścieżki L2 na pośredniczącym przełączniku do `1400` bajtów przy `1500` na routerach, obserwując jak `IIH` hello padding blokuje nawiązanie sesji.',
          'Przetestuj chwilowo `no isis hello padding`, obserwując sesję `UP` z zablokowanymi `PSNP`/brakującymi dużymi LSP, a następnie ustaw `lsp-mtu 1350` i włącz z powrotem `hello padding`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 7. rt-isis-leaking-mt-fast-conv
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-isis-leaking-mt-fast-conv',
    {
      title: 'Витік маршрутів IS-IS L2-to-L1, Multi-Topology (RFC 5120), Wide Metrics та швидка збіжність SPF/PRC',
      designBrief:
        'Усуньте неоптимальну маршрутизацію L1 через ATT-bit за допомогою витоку L2-to-L1 під захистом біта Up/Down RFC 5302, розділіть топології IPv4/IPv6 через RFC 5120 Multi-Topology та прискорте відновлення з PRC, iSPF і тротлінгом SPF.',
      overview:
        'Стандартний багаторівневий IS-IS має дві типові експлуатаційні пастки в мережах із подвійним підключенням: чисті маршрутизатори Level-1 сліпо обирають типовий маршрут `0.0.0.0/0` від найближчого L1-L2 вузла за бітом ATT незалежно від реальної WAN-відстані Level-2, а режим Single-Topology IPv6 створює чорну діру, щойно одна ланка на найкоротшому шляху IPv4 не має IPv6. Керований витік L2-to-L1 (захищений від петель бітом Up/Down у TLV 135), RFC 5120 Multi-Topology (`multi-topology` в IPv6 AF), Wide Metrics (`metric-style wide`) та експоненціальний тротлінг SPF/LSP + Partial Route Calculation (PRC) дають субсекундну збіжність без перехресних збоїв.',
      keyConcepts: [
        {
          term: 'Витік маршрутів L2-to-L1 та петлезахисний біт Up/Down',
          detail:
            'Команда `redistribute isis ip level-2 into level-1 route-map <RM>` на парі L1-L2 ABR передає вибрані L2-префікси в область L1, щоб L1-вузли обирали справді найкращий вихід за сумарною wide-метрикою замість найближчого `ATT`. Важливо: ABR піднімає прапорець `Up/Down` (`U/D`, `Down=1`) у `TLV 135` — і всі сусідні L1-L2 вузли суворо забороняють зворотний анонс такого L1-префікса назад у Level-2.'
        },
        {
          term: 'RFC 5120 Multi-Topology (MT-IS-IS) проти пастки Single-Topology IPv6',
          detail:
            'У режимі `Single-Topology` IS-IS будує одне дерево SPF для IPv4 (`MT 0`) та IPv6: якщо на одному інтерфейсі найкоротшого шляху IPv4 вимкнуто IPv6, пакети IPv6 усе одно підуть туди й зникнуть! Увімкнення `multi-topology` під `address-family ipv6` створює незалежні `TLV 222/236` MT-2 та окремий SPF, дозволяючи IPv4 і IPv6 розходитися безпечно.'
        },
        {
          term: '24/32-бітна стеля Wide Metrics проти 6-бітного обмеження Narrow',
          detail:
            'Застарілі narrow-метрики обмежують кожен лінк числом `63` (6 біт) і шлях числом `1023`, ламаючи розрізнення 10G/25G/100G та чистий захист `Up/Down` при витоку L2-to-L1. `metric-style wide` відкриває до `16,777,214` на лінк (`TLV 22` / `TLV 135`), суб-TLV Traffic Engineering та Segment Routing SID.'
        },
        {
          term: 'Повний SPF проти iSPF і Partial Route Calculation (PRC)',
          detail:
            'При зміні лінка між маршрутизаторами IS-IS запускає Dijkstra SPF (`iSPF` перераховує лише змінену гілку дерева). Коли змінюється лише кінцевий IP-префікс (`TLV 135`) без зміни графа сусідств (`TLV 22`), IS-IS запускає `Partial Route Calculation (PRC)`, оновлюючи FIB за одиниці мілісекунд без повного SPF.'
        },
        {
          term: 'Експоненціальний тротлінг SPF/LSP-Gen/PRC та інтеграція BFD',
          detail:
            'Типові таймери IOS-XE витримують паузи перед генерацією LSP або запуском SPF. Налаштування `spf-interval 5 50 200`, `lsp-gen-interval 5 50 200`, `prc-interval 5 50 200` та `isis bfd` дає першу реакцію за `50ms`, одночасно нарощуючи затримку експоненціально під час шторму флепів.'
        }
      ],
      architectureDetails: [
        'Передумови: перевірте, що `metric-style wide` увімкнено на 100% маршрутизаторів Level-1 і Level-2 до активації витоку L2-to-L1 чи `multi-topology` (змішані вузли narrow/wide тихо відкидають маршрути `TLV 135`/`TLV 236`!). Узгодьте ідентичні `route-map` витоку на обох резервованих L1-L2 ABR.',
        'Обмеження платформи: Catalyst 9500/9600 і Catalyst 8300/8500 на IOS-XE 17.15 підтримують RFC 5120 Multi-Topology (перехідний режим `multi-topology transition`, потім чистий `multi-topology`), `iSPF`, `PRC` і локальний захист від мікропетель (`microloop avoidance protected`). Обмежуйте список витоку L2-to-L1 виключно loopback/агрегатами ядра (`<500` префіксів), не перевантажуючи FIB комутаторів L1.',
        'Попередження про операційний ризик: пряме перемикання на `multi-topology` без проміжного `multi-topology transition` обриває IPv6 IS-IS зв’язність по всій області, доки не перемкнеться кожен маршрутизатор! Так само необмежений витік (`permit any`) повної таблиці L2 у малі L1-шафи знищує всю економію пам’яті Level-1.',
        'Детермінований відкат: зафіксуйте `show isis topology`, `show isis ipv6 topology` та `show isis rib` перед правками. Якщо перехід до `multi-topology` або агресивні таймери `spf-interval` перевантажують CPU, поверніть `multi-topology transition` (чи `no multi-topology`) і безпечніші `spf-interval 5 1000 5000`, або виконайте `configure replace flash:pre_isis_mt.cfg force`.'
      ],
      cliTitles: [
        'Керований витік IS-IS L2-to-L1, RFC 5120 MT IPv6 та таймери швидкої збіжності',
        'Перевірка біта Up/Down, Multi-Topology RIB та журналу SPF/PRC зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show isis rib` підтверджує вивчення `10.255.0.2/32` в Level-1 із `Up/Down Bit: 1` (`[L1/30]`) через оптимальний вихід `ABR-1`, а `show isis spf-log` фіксує `3 ms` для `PRC` при префіксному оновленні проти `8 ms` для `iSPF` при зміні топології лінка.',
      comparisonTable: {
        title: 'Механізми збіжності IS-IS та керування топологіями',
        headers: ['Механізм', 'Умова запуску', 'Вплив на CPU і масштаб', 'Ключове операційне застереження'],
        rows: [
          ['Full SPF', 'Великі зміни графа / початкова синхронізація', 'Перебудовує все дерево найкоротших шляхів', 'Використовуйте тротлінг `spf-interval` проти стрибків CPU'],
          ['Incremental SPF (`ispf`)', 'Поодиноке падіння лінка/вузла у стабільному графі', 'Перераховує лише уражену гілку дерева', 'Працює на L1 і L2 за `metric-style wide`'],
          ['Partial Route Calc (`PRC`)', 'Лише додавання/вилучення листкового `TLV 135`', 'Оновлює префікси без перебудови дерева SPF', 'Потребує `passive-interface` на SVI для стабільної швидкості'],
          ['Витік L2->L1 (`Up/Down=1`)', 'Явний `redistribute isis ip level-2 into level-1`', 'Усуває неоптимальний вихід за `ATT`-бітом', 'Фільтруйте через `route-map` для захисту пам’яті L1'],
          ['RFC 5120 `multi-topology`', 'Асиметричне ввімкнення лінків IPv4 і IPv6', 'Роздільні дерева SPF IPv4 (`MT 0`) та IPv6 (`MT 2`)', 'Упроваджуйте спочатку через `multi-topology transition`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після активації `ipv6 router isis` на частині лінків ядра у двостековому кампусі трафік IPv6 між двостековими філіями раптово зникає на проміжному IPv4-only вузлі',
          causes: [
            'IS-IS досі працює в режимі Single-Topology (`no multi-topology`), тож площина керування IPv6 слідує єдиним деревом SPF IPv4 через інтерфейс без IPv6.'
          ],
          resolution: [
            'Перевірте `show isis protocols` і `show isis ipv6 topology`, щоб з’ясувати активність `MT-2` (`Multi-Topology`).',
            'Послідовно активуйте `multi-topology transition` під `address-family ipv6` на всіх вузлах, після чого переведіть на чистий `multi-topology`, коли кожен вузол почне генерувати `TLV 236`.'
          ]
        },
        {
          symptom:
            'Префікс `10.255.0.2/32`, переданий із L2 в L1 на `ABR-1`, з’являється в `Area 49.0010`, але не поширюється далі через старіший маршрутизатор із вузькими метриками',
          causes: [
            'Старіший маршрутизатор використовує `metric-style narrow` (`TLV 128/130`), ігноруючи маршрути витоку `TLV 135` (або не підтримує петлезахисний прапорець `Up/Down` wide-режиму).'
          ],
          resolution: [
            'Перевірте `metric-style wide` на всіх маршрутизаторах командою `show clns protocol` і переведіть вузли з `narrow`/`transition` на чистий `metric-style wide`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як біт `Up/Down` всередині `TLV 135` протоколу IS-IS гарантує відсутність петель маршрутизації, коли два резервовані `L1-L2` ABR передають префікси Level-2 вниз в одну область `Level-1`?',
          a: 'Коли `ABR-1` пропускає L2-маршрут у L1, він виставляє біт `Up/Down` (`U/D`) у `1` (`Down`) у записі L1 `TLV 135`. Отримавши цей L1 LSP, `ABR-2` підкоряється суворому правилу IS-IS: жоден `L1-L2` вузол не має права повторно анонсувати L1-префікс із `Down=1` назад у Level-2 — розриваючи цикл відбиття L2->L1->L2 і даючи L1-маршрутизаторам обчислити точні наскрізні метрики.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Single-Topology IPv6 IS-IS може тихо перетворити на чорну діру IPv6-трафік навіть тоді, коли кожен маршрутизатор резервного IPv6-шляху цілком справний?',
          a: 'У Single-Topology IS-IS рахує єдине дерево SPF за посиланнями IPv4 `TLV 22`. Якщо найкоротший фізичний шлях `R1 -> R2 -> R3` має IPv4 на всіх лінках, але `R2` не має IPv6 на `R2–R3`, `R1` усе одно обере `R2` як next-hop для IPv6-префіксів `R3`, а `R2` відкине IPv6. Увімкнення RFC 5120 `multi-topology` будує окреме дерево `MT-2` (`TLV 222/236`), обходячи `R2`.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому операційна різниця між `iSPF` та `PRC` під час збіжності IS-IS і як `passive-interface` на користувацьких SVI прискорює `PRC`?',
          a: '`iSPF` запускається при зміні лінка між маршрутизаторами (`TLV 22`), перераховуючи тільки змінену гілку дерева SPF. `PRC` (Partial Route Calculation) спрацьовує, коли додається або зникає лише IP-підмережа (`TLV 135`) без зміни графа вузлів — оновлюючи FIB за ~2–5 мс без торкання SPF. Тримання клієнтських SVI у `passive-interface` не дає частим флепам інтерфейсів викликати повні чи `iSPF` події.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому перехід активного двостекового IS-IS ядра з Single-Topology на RFC 5120 Multi-Topology потрібно виконувати через `multi-topology transition`, а не прямим увімкненням `multi-topology`?',
          a: 'Пряме перемикання на `multi-topology` змушує маршрутизатор миттєво припинити анонс IPv6 у стандартному `TLV 135/22` і перенести його суто в `MT-2` `TLV 236/222`, які немігровані Single-Topology сусіди ігнорують — спричиняючи жорсткий збій IPv6 посеред вікна змін. Режим `multi-topology transition` паралельно оголошує ОБИДВА набори TLV, доки всі вузли не перейдуть на `MT-2`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка витоку L2-to-L1 із бітом Up/Down і розходження RFC 5120 Multi-Topology',
        objectives: [
          'Продемонструвати усунення хибного виходу за `ATT`-бітом через `redistribute isis ip level-2 into level-1` і перевірити `Up/Down Bit: 1`.',
          'Показати чорну діру IPv6 у Single-Topology проти автоматичного відновлення під RFC 5120 `multi-topology`.'
        ],
        steps: [
          'Побудуйте 4-маршрутизаторний ромб (`L1-Spoke` до `ABR-1` і `ABR-2`, які виходять на `Core-PE` у L2 з метрикою `1000` на `ABR-2` проти `10` на `ABR-1`) та зафіксуйте хибний вибір `ABR-2` за `ATT`-бітом при меншій L1-метриці до `ABR-2`.',
          'Увімкніть `redistribute isis ip level-2 into level-1 route-map RM_LEAK` на обох ABR і підтвердьте перемикання `L1-Spoke` на `ABR-1` із `Up/Down Bit: 1`.',
          'Вимкніть IPv6 на `ABR-1 -> Core-PE` у Single-Topology для спостереження втрати IPv6, а потім через `multi-topology transition` -> `multi-topology` переконайтесь у чистому обході через `ABR-2`.'
        ]
      }
    },
    {
      title: 'Wyciek tras IS-IS L2-to-L1, Multi-Topology (RFC 5120), Wide Metrics i szybka konwergencja SPF/PRC',
      designBrief:
        'Wyeliminuj nieoptymalny routing L1 przez ATT-bit za pomocą wycieku L2-to-L1 chronionego bitem Up/Down RFC 5302, rozdziel topologie IPv4/IPv6 przez RFC 5120 Multi-Topology oraz przyspiesz konwergencję dzięki PRC, iSPF i dławieniu SPF.',
      overview:
        'Domyślny wielopoziomowy IS-IS kryje dwie pułapki w środowiskach dual-homed: czyste routery Level-1 ślepo podążają za trasą `0.0.0.0/0` od najbliższego węzła L1-L2 przez bit ATT bez wiedzy o rzeczywistym koszcie WAN w Level-2, a domyślny tryb Single-Topology dla IPv6 tworzy czarną dziurę, gdy jedno łącze na najkrótszej ścieżce IPv4 nie posiada konfiguracji IPv6. Kontrolowany wyciek L2-to-L1 (zabezpieczony przed pętlami bitem Up/Down w TLV 135), RFC 5120 Multi-Topology (`multi-topology` w IPv6 AF), Wide Metrics (`metric-style wide`) oraz wykładnicze dławienie SPF/LSP z Partial Route Calculation (PRC) zapewniają subsekundową konwergencję bez sprzężeń awarii.',
      keyConcepts: [
        {
          term: 'Wyciek tras L2-to-L1 i zabezpieczenie przed pętlą bitem Up/Down',
          detail:
            'Konfiguracja `redistribute isis ip level-2 into level-1 route-map <RM>` na redundantnych ABR L1-L2 wstrzykuje wybrane prefiksy L2 do obszaru L1, pozwalając węzłom L1 wybrać rzeczywiście optymalne wyjście według łącznych metryk Wide zamiast najbliższego `ATT`. ABR ustawia bit `Up/Down` (`U/D`, `Down=1`) w `TLV 135`; sąsiednie węzły L1-L2 kategorycznie odmawiają ponownego rozgłaszania prefiksu `Down=1` z powrotem do Level-2.'
        },
        {
          term: 'RFC 5120 Multi-Topology (MT-IS-IS) vs pułapka Single-Topology IPv6',
          detail:
            'Starszy tryb `Single-Topology` współdzieli jedno drzewo SPF dla IPv4 (`MT 0`) i IPv6: jeśli interfejs na najkrótszej ścieżce IPv4 nie ma włączonego IPv6, pakiety IPv6 mimo to trafiają na ten przeskok i giną! Włączenie `multi-topology` w `address-family ipv6` buduje niezależne topologie `TLV 222/236` MT-2 i osobne SPF, umożliwiając bezpieczne rozejście ścieżek IPv4 i IPv6.'
        },
        {
          term: '24/32-bitowy zasięg Wide Metrics vs 6-bitowy limit Narrow',
          detail:
            'Stare metryki wąskie ograniczają koszt interfejsu do `63` (6 bitów), a całej ścieżki do `1023`, uniemożliwiając rozróżnienie 10G/25G/100G oraz ochronę `Up/Down` przy wycieku L2-to-L1. `metric-style wide` odblokowuje metryki do `16,777,214` na łącze (`TLV 22` / `TLV 135`), sub-TLV dla TE oraz identyfikatory Segment Routing SID.'
        },
        {
          term: 'Pełne SPF vs iSPF oraz Partial Route Calculation (PRC)',
          detail:
            'Przy zmianie łącza lub sąsiedztwa IS-IS uruchamia algorytm Dijkstry SPF (`iSPF` przelicza wyłącznie dotknięte poddrzewo). Gdy zmienia się jedynie prefiks końcowy IP (`TLV 135`) przy niezmienionym grafie sąsiedztw (`TLV 22`), IS-IS wykonuje `Partial Route Calculation (PRC)` — aktualizując prefiks w FIB w milisekundy bez przeliczania całego SPF.'
        },
        {
          term: 'Wykładnicze dławienie SPF/LSP-Gen/PRC i integracja z BFD',
          detail:
            'Domyślne timery IOS-XE zwlekają sekundy przed wygenerowaniem LSP lub uruchomieniem SPF przy seriach wahań. Strojenie `spf-interval 5 50 200`, `lsp-gen-interval 5 50 200`, `prc-interval 5 50 200` i `isis bfd` wyzwala pierwsze obliczenie w `50ms`, płynnie wydłużając odstępy podczas ciągłej niestabilności.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: upewnij się, że `metric-style wide` działa na 100% routerów Level-1 i Level-2 przed aktywacją wycieku L2-to-L1 lub `multi-topology` (mieszane węzły narrow/wide po cichu odrzucają trasy `TLV 135`/`TLV 236`!). Uzgodnij identyczne polityki `route-map` wycieku na obu węzłach ABR L1-L2.',
        'Ograniczenia platformy: Catalyst 9500/9600 oraz Catalyst 8300/8500 na IOS-XE 17.15 obsługują RFC 5120 Multi-Topology (najpierw `multi-topology transition`, potem czyste `multi-topology`), `iSPF`, `PRC` oraz lokalne unikanie mikropętli (`microloop avoidance protected`). Ograniczaj zestawy wyciekające z L2 do L1 wyłącznie do pętli zwrotnych/agregatów rdzenia (`<500` prefiksów), chroniąc FIB małych przełączników L1.',
        'Ostrzeżenie o ryzyku operacyjnym: bezpośrednie przełączenie na `multi-topology` bez trybu pośredniego `multi-topology transition` zrywa komunikację IPv6 IS-IS w całym obszarze do czasu przełączenia każdego routera! Podobnie niefiltrowany wyciek całej tablicy L2 (`permit any`) do małych szaf L1 niweczy całą oszczędność pamięci Level-1.',
        'Deterministyczny rollback: zapisz `show isis topology`, `show isis ipv6 topology` i `show isis rib` przed zmianami. Jeśli przejście `multi-topology` lub krótkie timery `spf-interval` przeciążają CPU, wycofaj się do `multi-topology transition` (lub `no multi-topology`) oraz bezpiecznych `spf-interval 5 1000 5000` albo zastosuj `configure replace flash:pre_isis_mt.cfg force`.'
      ],
      cliTitles: [
        'Kontrolowany wyciek IS-IS L2-to-L1, RFC 5120 MT IPv6 i timery szybkiej konwergencji',
        'Weryfikacja bitu Up/Down, Multi-Topology RIB i logów SPF/PRC z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show isis rib` potwierdza instalację `10.255.0.2/32` w Level-1 z flagą `Up/Down Bit: 1` (`[L1/30]`) przez optymalne wyjście `ABR-1`, a `show isis spf-log` rejestruje `3 ms` wykonania `PRC` dla zmian prefiksu wobec `8 ms` `iSPF` dla zmian topologii łączy.',
      comparisonTable: {
        title: 'Mechanizmy konwergencji IS-IS i kontrola topologii',
        headers: ['Mechanizm', 'Warunek wyzwolenia', 'Wpływ na CPU i zasięg', 'Kluczowe zastrzeżenie operacyjne'],
        rows: [
          ['Pełne SPF', 'Duże zmiany topologii / startowa synchronizacja', 'Przebudowuje całe drzewo najkrótszych ścieżek', 'Stosuj dławienie `spf-interval` przeciw skokom CPU'],
          ['Incremental SPF (`ispf`)', 'Pojedyncza awaria łącza/węzła w stabilnym grafie', 'Przelicza wyłącznie dotkniętą gałąź drzewa', 'Obsługiwane w L1 i L2 przy `metric-style wide`'],
          ['Partial Route Calc (`PRC`)', 'Dodanie/usunięcie samego prefiksu `TLV 135`', 'Aktualizuje liście IP bez przebudowy drzewa SPF', 'Wymaga `passive-interface` na SVI użytkowników dla szybkości'],
          ['Wyciek L2->L1 (`Up/Down=1`)', 'Jawne `redistribute isis ip level-2 into level-1`', 'Eliminuje nieoptymalne wyjście po bicie `ATT`', 'Filtruj ściśle przez `route-map` dla ochrony pamięci L1'],
          ['RFC 5120 `multi-topology`', 'Asymetryczne uruchamianie łączy IPv4 i IPv6', 'Niezależne SPF dla IPv4 (`MT 0`) i IPv6 (`MT 2`)', 'Wdrażaj etapowo przez `multi-topology transition`']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po włączeniu `ipv6 router isis` na wybranych łączach rdzenia w dwustackowym kampusie ruch IPv6 między dwustackowymi oddziałami wpada w czarną dziurę na routerze pośrednim IPv4-only',
          causes: [
            'IS-IS nadal działa w trybie Single-Topology (`no multi-topology`), więc płaszczyzna sterowania IPv6 kieruje się jednolitym drzewem SPF IPv4 przez interfejs pozbawiony IPv6.'
          ],
          resolution: [
            'Sprawdź `show isis protocols` i `show isis ipv6 topology` pod kątem aktywności `MT-2` (`Multi-Topology`).',
            'Wdróż kolejno `multi-topology transition` w `address-family ipv6` na wszystkich routerach, a po potwierdzeniu `TLV 236` wszędzie przełącz na czyste `multi-topology`.'
          ]
        },
        {
          symptom:
            'Wyciekający z L2 do L1 prefiks (`10.255.0.2/32`) pojawia się w `Area 49.0010` na `ABR-1`, lecz nie propaguje się przez starszy router używający wąskich metryk',
          causes: [
            'Starszy router pracuje w `metric-style narrow` (`TLV 128/130`), pomijając trasy wycieku `TLV 135` (oraz nie obsługuje mechanizmu flagi pętlowej `Up/Down` z trybu wide).'
          ],
          resolution: [
            'Zweryfikuj `metric-style wide` na wszystkich routerach poleceniem `show clns protocol` i podnieś urządzenia `narrow` lub `transition` do czystego `metric-style wide`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak bit `Up/Down` w rekordzie `TLV 135` protokołu IS-IS gwarantuje brak pętli routingu, gdy dwa nadmiarowe routery `L1-L2` ABR wpuszczają prefiksy Level-2 w dół do tego samego obszaru `Level-1`?',
          a: 'Gdy `ABR-1` wpuszcza trasę L2 do L1, ustawia bit `Up/Down` (`U/D`) na `1` (`Down`) w ogłoszeniu L1 `TLV 135`. Gdy `ABR-2` odbierze ten L1 LSP, reguły IS-IS bezwzględnie zabraniają każdemu routerowi `L1-L2` ponownego ogłaszania prefiksu L1 z `Down=1` w górę do Level-2 — przerywając cykl odbicia L2->L1->L2 i pozwalając routerom L1 obliczyć rzeczywiste końcowe metryki Wide.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego tryb Single-Topology IPv6 IS-IS potrafi po cichu wyciąć ruch IPv6 nawet wtedy, gdy każdy router na zapasowej ścieżce obsługującej IPv6 działa bez zarzutu?',
          a: 'W trybie Single-Topology IS-IS wylicza jedno wspólne drzewo SPF na podstawie łączy IPv4 `TLV 22`. Jeśli najkrótsza fizyczna ścieżka `R1 -> R2 -> R3` ma IPv4 na wszystkich łączach, ale `R2` nie ma IPv6 na `R2–R3`, `R1` nadal wybiera `R2` jako next-hop dla prefiksów IPv6 routera `R3`, a `R2` zrzuca pakiety IPv6. Włączenie RFC 5120 `multi-topology` tworzy osobny graf `MT-2` (`TLV 222/236`), automatycznie omijając `R2`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest praktyczna różnica między `iSPF` a `PRC` w konwergencji IS-IS i jak `passive-interface` na klienckich interfejsach SVI maksymalizuje udział `PRC`?',
          a: '`iSPF` uruchamia się po zmianie łącza między routerami (`TLV 22`), przeliczając wyłącznie naruszoną gałąź grafu SPF. `PRC` (Partial Route Calculation) odpala się, gdy zmienia się wyłącznie końcowa podsieć IP (`TLV 135`) bez zmiany topologii węzłów — aktualizując wpisy FIB w ~2–5 ms bez dotykania SPF. Utrzymanie klienckich SVI jako `passive-interface` sprawia, że wahania portów dostępowych nie wywołują przeliczeń iSPF/SPF.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego działający dwustackowy rdzeń IS-IS należy migrować z Single-Topology do RFC 5120 Multi-Topology przez `multi-topology transition`, a nie bezpośrednim włączeniem `multi-topology`?',
          a: 'Bezpośrednie przełączenie na `multi-topology` powoduje natychmiastowe wycofanie prefiksów IPv6 ze standardowego `TLV 135/22` i przeniesienie ich wyłącznie do `MT-2` `TLV 236/222`, które sąsiedzi w trybie Single-Topology ignorują — wywołując pełną przerwę IPv6 w trakcie wdrożenia. `multi-topology transition` ogłasza OBA formaty TLV jednocześnie aż do migracji ostatniego routera.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja wycieku L2-to-L1 z bitem Up/Down oraz rozejścia ścieżek w RFC 5120 Multi-Topology',
        objectives: [
          'Zademonstrować usunięcie błędnego wyjścia przez `ATT`-bit za pomocą `redistribute isis ip level-2 into level-1` i sprawdzić `Up/Down Bit: 1`.',
          'Udowodnić czarną dziurę IPv6 w trybie Single-Topology vs automatyczne obejście pod RFC 5120 `multi-topology`.'
        ],
        steps: [
          'Zbuduj romb z 4 routerów (`L1-Spoke` podpięty do `ABR-1` i `ABR-2` połączonych w L2 z `Core-PE`, gdzie `ABR-2 -> Core-PE` ma metrykę `1000` vs `10` na `ABR-1`) i potwierdź zły wybór `ABR-2` przez `ATT`-bit przy mniejszej metryce L1 do `ABR-2`.',
          'Włącz `redistribute isis ip level-2 into level-1 route-map RM_LEAK` na obu ABR i potwierdź przełączenie `L1-Spoke` na `ABR-1` z `Up/Down Bit: 1`.',
          'Wyłącz IPv6 na `ABR-1 -> Core-PE` w Single-Topology, obserwując zrzut pakietów IPv6, następnie przejdź przez `multi-topology transition` -> `multi-topology` i sprawdź przełączenie IPv6 przez `ABR-2`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 8. rt-isis-vs-ospf-sp-core
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-isis-vs-ospf-sp-core',
    {
      title: 'Інженерні компроміси: IS-IS проти OSPF для великих корпоративних ядер, андерлеїв MPLS/SR та простоти експлуатації',
      designBrief:
        'Приймайте обґрунтовані архітектурні рішення рівня Principal між IS-IS та OSPFv2/v3 для великих кампусних ядер, Cisco SD-Access й андерлеїв MPLS/Segment Routing на основі механіки протоколу, лімітів масштабу та готовності команди експлуатації.',
      overview:
        'Вибір між IS-IS та OSPFv2/OSPFv3 для великого корпоративного ядра чи андерлею MPLS/SR рідко визначається швидкістю обчислення SPF — на сучасних CPU Catalyst 9500/8500 обидва виконують Dijkstra за лічені мілісекунди. Вирішальні компроміси стосуються уніфікації адресних сімейств (один процес IS-IS для IPv4+IPv6+SR проти окремих процесів OSPFv2 й OSPFv3), гнучкості поділу областей (хребет `L2` без жорстких обмежень `Area 0` ABR), захисту транспорту Layer 2 CLNS проти вразливостей IP-шару, сумісності з LAN-автоматизацією Cisco SD-Access і реальної підготовки NOC.',
      keyConcepts: [
        {
          term: 'Розширюваність протоколу та консолідація Dual-Stack',
          detail:
            'IS-IS використовує один демон, єдину LSDB та єдиний механізм флудингу для IPv4, IPv6 (`MT-2`), MPLS-TE і Segment Routing завдяки модульним TLV. Класичний корпоративний OSPF вимагає окремих процесів `router ospf` (IPv4, RFC 2328) і `router ospfv3` (IPv6 або мульти-AF RFC 5838) із різними типами LSA (`Type 1/2/3/5` проти `Type 8/9`), подвоюючи стан діагностики.'
        },
        {
          term: 'Гнучкість розширення областей (межа на маршрутизаторі проти інтерфейсного ABR)',
          detail:
            'Додавання або об’єднання магістрального регіону в OSPF змушує кожну область фізично торкатися `Area 0` (або спиратися на крихкі `virtual-link`). Оскільки IS-IS закріплює області за маршрутизатором (`L1` проти `L2`), розширення чи поділ ядра `Level-2` і підключення `Level-1` підів не потребує перероблення фізичної топології `Area 0`.'
        },
        {
          term: 'Безпека транспорту та радіус ураження площини керування',
          detail:
            'IS-IS працює поверх L2-кадрів CLNS (`802.2 SAP 0xFEFE`) і не піддається ін’єкції чи підміні з віддалених L3-підмереж — на відміну від OSPF (`IP protocol 89`), який потребує інфраструктурних ACL та `GTSM` на межі для блокування багатохопового IP-спуфінгу.'
        },
        {
          term: 'Детальна фільтрація LSA та звичність для кампусних команд',
          detail:
            'OSPF домінує в класичних кампусах завдяки миттєвому розумінню інженерами `Area 0`, типів `Stub`/`NSSA` (`Type 3/5/7`), `filter-list` та IP-трасувань у Wireshark. Водночас IS-IS не має настільки ж гнучких готових типів областей усередині магістралі без явної політики `L1`/`L2` або `prefix-list`.'
        },
        {
          term: 'Орієнтація Cisco SD-Access та операторських ядер MPLS/SR',
          detail:
            'Cisco Catalyst Center LAN Automation і фабрики SD-Access нативно розгортають плоский `IS-IS` (`Level-2-only`, `metric-style wide`) як L3-андерлей саме завдяки швидкій збіжності на ненумерованих/P2P-лінках без жорсткості `Area 0`. Операторські ядра MPLS/SR також надають перевагу IS-IS через гнучкість суб-TLV `TLV 22/135`.'
        }
      ],
      architectureDetails: [
        'Передумови: оцініть реальний рівень навичок NOC, мульти-вендорне оточення (Catalyst 9500, Juniper MX/QFX, Arista EOS, NGFW Palo Alto/Fortinet) та дорожню карту IPv6/Segment Routing ДО затвердження корпоративного стандарту. Ніколи не змішуйте IS-IS і OSPF всередині одного шару ядра без чіткого розмежування на межі BGP ASBR.',
        'Обмеження платформи: ліцензія Catalyst 9200 Network Essentials підтримує базовий stub OSPF (`1` процес, обмежені маршрути), але повністю виключає IS-IS (на Catalyst 9000 для IS-IS обов’язкова ліцензія `Advantage`!). Крім того, периметрові NGFW (Palo Alto PAN-OS, Fortinet FortiOS, Check Point Gaia) мають відпрацьовану підтримку OSPFv2/v3 у VDOM/VR, тоді як чимало файрволів та SD-WAN пристроїв не підтримують IS-IS.',
        'Попередження про операційний ризик: нав’язування IS-IS у малому чи середньому підприємстві, де інженери мережі та файрволів знають виключно OSPF, різко погіршує `MTTR` під час нічних аварій — особливо коли файрволи чи SD-WAN-шлюзи не підтримують IS-IS і змушують створювати зайві межі редистрибуції.',
        'Детермінований відкат: при паралельній міграції ядра з OSPF на IS-IS ("ships-in-the-night") тримайте IS-IS із гіршою адміністративною відстанню (`distance 125` проти OSPF `110`) на етапі перевірки LSDB і traceroute, потім інвертуйте AD (`115` проти піднятого OSPF `130`), і лишайте старий OSPF пасивним/вимкненим до завершення періоду стабілізації.'
      ],
      cliTitles: [
        'Паралельний перехід "Ships-in-the-Night" з OSPF на IS-IS (безпечне стадіювання AD)',
        'Аудит паралельного андерлею та перевірка пріоритету AD зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show isis rib` підтверджує повну збіжність `L2` IS-IS (`10.255.0.2/32 [L2/10]`) до перемикання, тоді як `show ip route` безпечно утримує в живому FIB маршрут `ospf 10` (`AD 110 < 125`) до фінального перемикання AD.',
      comparisonTable: {
        title: 'Матриця рішень рівня Principal: IS-IS проти OSPF',
        headers: ['Критерій оцінки', 'IS-IS (`metric-style wide`)', 'OSPFv2 / OSPFv3'],
        rows: [
          ['Найкращі домени застосування', 'Ядра MPLS/SR, андерлеї Cisco SD-Access, великі мульти-AF ядра', 'Кампуси/філії, піринг з NGFW/хмарами/SD-WAN, ліцензії Essentials'],
          ['Транспортний рівень', 'Layer 2 CLNS (`SAP 0xFEFE`, захищений від L3-спуфінгу)', 'Layer 3 IP (`Protocol 89`; потрібні ACL/GTSM на краю)'],
          ['Уніфікація IPv4 + IPv6', 'Єдиний процес + єдина LSDB (`MT-0`/`MT-2` TLV)', 'Окремі процеси `ospf` / `ospfv3` (або AF RFC 5838)'],
          ['Підтримка NGFW / мульти-вендор', 'Обмежена на NGFW та комутаторах Essentials', 'Універсальна на майже кожному маршрутизаторі, файрволі та балансувальнику'],
          ['Правило неперервності області', 'На рівні маршрутизатора L1/L2; без жорсткості `Area 0`', 'Суворий хребет `Area 0` (обхід `virtual-link` при розриві)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після вибору IS-IS для модернізації кампусу два філіальні комутатори доступу `Catalyst 9200` і периметровий файрвол відкидають команди `router isis`',
          causes: [
            'Catalyst 9200 із ліцензією `Network Essentials` не містить функціоналу IS-IS, а корпоративний NGFW на периметрі не підтримує IS-IS.'
          ],
          resolution: [
            'Тримайте IS-IS суворо в межах ядра/агрегації з ліцензією `Advantage` (`C9500`/`C9300` SD-Access), а на межі з файрволом чи філіями застосовуйте `eBGP` або `OSPF` без витоку сирих флепів периметра в IS-IS ядро.'
          ]
        },
        {
          symptom:
            'Під час паралельної міграції OSPF-на-IS-IS повернення `distance` з `125` на `115` не перемикає маршрути на IS-IS на половині маршрутизаторів ядра',
          causes: [
            'OSPF зберігає типову `AD 110`, яка все одно перемагає типову AD протоколу IS-IS (`115`). Зняття `distance 125` залишає IS-IS на `115`, програючи кожен префікс OSPF `110`.'
          ],
          resolution: [
            'Або тимчасово знизьте AD для IS-IS до `distance 105` (або одночасно підніміть OSPF до `distance 130` на всіх вузлах), звіряючи `show ip route` перед коректним вимкненням OSPF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'За яких конкретних технічних і організаційних критеріїв ви обираєте IS-IS замість OSPF для нового корпоративного ядра, а коли об’єктивно сильнішим вибором є OSPF?',
          a: 'Обирайте IS-IS для ядра MPLS/Segment Routing, андерлею Cisco SD-Access або двостекового хребта операторського класу (на `Advantage`-комутаторах Catalyst 9500/8500), де потрібні єдині TLV для IPv4/IPv6, захищеність L2 CLNS від IP-спуфінгу та гнучке розщеплення доменів `L2` — за наявності підготовленої команди. Обирайте OSPF при прямому пірингу з мульти-вендорними NGFW, хмарними шлюзами, SD-WAN або пристроями `Network Essentials`, де універсальна підтримка та низький MTTR команди важливіші за гнучкість TLV.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому паралельний запуск IS-IS (`AD 115`) разом з OSPF (`AD 110`) під час міграції IGP здатен породити тихий асиметричний роутинг, якщо частина вузлів уже вимкнула OSPF, а інші залишили типову AD?',
          a: 'Оскільки `AD 110` (OSPF) б’є `AD 115` (IS-IS), кожен маршрутизатор із живим OSPF продовжить встановлювати маршрути OSPF (наприклад, через старий резервний лінк), тоді як сусіди без OSPF перейдуть на шляхи IS-IS — викликаючи асиметричні потоки чи тимчасові петлі при різній вартості лінків. Завжди інвертуйте AD узгоджено на ВСІХ вузлах (`IS-IS 105` або `OSPF 130`) до вимкнення OSPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому автоматизація Cisco Catalyst Center LAN Automation для андерлеїв SD-Access типово налаштовує саме IS-IS замість OSPF?',
          a: 'IS-IS працює поверх Layer 2 CLNS і переносить IP-досяжність у `TLV 135`, дозволяючи автоматичне формування сусідств на щойно згенерованих `/31` лінках без жорстких перевірок топології `Area 0`, конфліктів типів областей (`Stub`/`NSSA`) чи розведення окремих процесів OSPFv2/OSPFv3 для двостекових фабрик.',
          difficulty: 'Senior'
        },
        {
          q: 'Як IS-IS нативно захищає свою площину керування від віддалених атак IP-спуфінгу порівняно з OSPF (`IP protocol 89`), і який додатковий крок обов’язковий для OSPF?',
          a: 'IS-IS інкапсулює PDU безпосередньо в кадри Ethernet 802.2 LLC (`SAP 0xFEFE`) без IP-заголовка — отже, не підключений напряму зловмисник фізично не може маршрутизувати підроблений пакет IS-IS до маршрутизатора. OSPF працює поверх IP (`Protocol 89`), тому потребує інфраструктурних ACL на краю/WAN і `ttl-security` (`GTSM`) за підтримки, щоб відсікати багатокрокові підроблені пакети.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виконання безперебійного переходу з OSPF на IS-IS через керування AD (Ships-in-the-Night)',
        objectives: [
          'Підтвердити повну збіжність `local RIB` IS-IS у фоні активного OSPF (`AD 110`) через `distance 125`.',
          'Продемонструвати атомарне перемикання за допомогою `distance 105` перед виведенням OSPF.'
        ],
        steps: [
          'Побудуйте 3-маршрутизаторний трикутник OSPF `Area 0` (`R1–R2–R3`) із безперервним `ping` між Loopback `R1` і `R3`.',
          'Розгорніть `router isis NEW_CORE` (`level-2-only`, `metric-style wide`, `distance 125`) і звірте, що `show isis rib` збігається на 100% з префіксами OSPF, поки `show ip route` лишається на OSPF.',
          'Знизьте `distance 105` в IS-IS на `R1–R3`, переконайтеся в переході `show ip route` на `i L2 [105/...]` без втрати пінгів, потім видаліть `router ospf` і поверніть стандартну IS-IS `distance 115`.'
        ]
      }
    },
    {
      title: 'Kompromisy inżynierskie: IS-IS vs OSPF w dużych rdzeniach korporacyjnych, podkładach MPLS/SR i prostocie utrzymania',
      designBrief:
        'Podejmuj uargumentowane decyzje architektoniczne poziomu Principal między IS-IS a OSPFv2/v3 dla rozległych rdzeni kampusowych, Cisco SD-Access oraz sieci podkładowych MPLS/Segment Routing w oparciu o mechanikę protokołów, limity skali i gotowość zespołu NOC.',
      overview:
        'Wybór między IS-IS a OSPFv2/OSPFv3 w dużym rdzeniu korporacyjnym lub podkładzie MPLS/SR rzadko rozstrzyga się samym czasem wykonywania SPF — współczesne CPU Catalyst 9500/8500 liczą Dijkstrę w pojedyncze milisekundy w obu przypadkach. Decydujące są unifikacja rodzin adresowych (jeden proces IS-IS dla IPv4+IPv6+SR vs osobne OSPFv2 i OSPFv3), elastyczność podziału obszarów (szkielet `L2` bez sztywnego wymogu styku z `Area 0`), izolacja transportu warstwy 2 CLNS względem warstwy IP, zgodność z automatyzacją Cisco SD-Access oraz praktyczne kompetencje NOC.',
      keyConcepts: [
        {
          term: 'Rozszerzalność protokołu i konsolidacja Dual-Stack',
          detail:
            'IS-IS wykorzystuje jednego demona, jedną bazę LSDB i jeden mechanizm zalewania dla IPv4, IPv6 (`MT-2`), MPLS-TE oraz Segment Routing za pomocą modularnych TLV. Klasyczny OSPF wymaga utrzymywania odrębnych procesów `router ospf` (IPv4, RFC 2328) oraz `router ospfv3` (IPv6 lub multi-AF RFC 5838) o różnych typach LSA (`Type 1/2/3/5` vs `Type 8/9`), podwajając zakres diagnostyki.'
        },
        {
          term: 'Elastyczność rozbudowy obszarów (granica na routerze vs interfejsowy ABR)',
          detail:
            'Dodanie lub scalenie regionu szkieletu w OSPF wymaga fizycznego styku każdego obszaru z `Area 0` (albo kruchych obejść `virtual-link`). Ponieważ IS-IS przypisuje obszary do całego routera (`L1` vs `L2`), rozbudowa rdzenia `Level-2` lub podłączanie podów `Level-1` nie narzuca żadnych ograniczeń fizycznych względem `Area 0`.'
        },
        {
          term: 'Bezpieczeństwo transportu i promień rażenia płaszczyzny sterowania',
          detail:
            'IS-IS pracuje w ramkach warstwy 2 CLNS (`802.2 SAP 0xFEFE`) i jest odporny na wstrzykiwanie pakietów z odległych podsieci L3 — w przeciwieństwie do OSPF (`IP protocol 89`), który wymaga list ACL infrastruktury oraz `GTSM` na brzegu przeciw wieloskokowemu spoofingowi IP.'
        },
        {
          term: 'Szczegółowe filtrowanie LSA i znajomość w zespołach kampusowych',
          detail:
            'OSPF dominuje w standardowych kampusach dzięki powszechnej znajomości `Area 0`, typów `Stub`/`NSSA` (`Type 3/5/7`), `filter-list` i zrzutów IP w Wiresharku. IS-IS nie dysponuje natomiast tak gotowymi typami obszarów wewnątrz szkieletu bez jawnego sterowania `L1`/`L2` lub `prefix-list`.'
        },
        {
          term: 'Zgodność z Cisco SD-Access i operatorskimi rdzeniami MPLS/SR',
          detail:
            'Cisco Catalyst Center LAN Automation oraz fabryki SD-Access natywnie wdrażają płaski `IS-IS` (`Level-2-only`, `metric-style wide`) jako podkład L3 właśnie dzięki sprawnej konwergencji na łączach nienumerowanych/P2P bez sztywnych reguł `Area 0`. Sieci operatorskie MPLS/SR równie silnie preferują IS-IS za sprawą elastyczności sub-TLV w `TLV 22/135`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: oceń kompetencje zespołu NOC, heterogeniczność dostawców (Catalyst 9500, Juniper MX/QFX, Arista EOS, NGFW Palo Alto/Fortinet) i mapę drogową IPv6/Segment Routing PRZED przyjęciem standardu korporacyjnego. Nigdy nie mieszaj IS-IS i OSPF wewnątrz tej samej warstwy rdzenia bez ścisłej granicy na BGP ASBR.',
        'Ograniczenia platformy: licencja Catalyst 9200 Network Essentials wspiera podstawowy stub OSPF (`1` proces, ograniczona liczba tras), lecz całkowicie wyklucza IS-IS (na Catalyst 9000 wymagana jest licencja `Advantage`!). Ponadto zapory brzegowe NGFW (Palo Alto PAN-OS, Fortinet FortiOS, Check Point Gaia) mają dojrzałe wsparcie OSPFv2/v3 w VDOM/VR, podczas gdy część firewalli i rozwiązań SD-WAN w ogóle nie wspiera IS-IS.',
        'Ostrzeżenie o ryzyku operacyjnym: narzucenie IS-IS w średnim przedsiębiorstwie, gdzie zespoły sieciowe i bezpieczeństwa znają wyłącznie OSPF, drastycznie wydłuża `MTTR` podczas nocnych awarii — zwłaszcza gdy zapory czy bramy SD-WAN nie zestawiają sąsiedztw IS-IS i wymuszają zbędne granice redystrybucji.',
        'Deterministyczny rollback: przy równoległej migracji rdzenia z OSPF na IS-IS ("ships-in-the-night") uruchom IS-IS z gorszym dystansem administracyjnym (`distance 125` vs OSPF `110`) na czas weryfikacji LSDB i traceroute, następnie odwróć AD (`115` vs podniesiony OSPF `130`), pozostawiając nieużywany proces OSPF pasywny/wyłączony do końca okna obserwacji.'
      ],
      cliTitles: [
        'Równoległe przełączenie "Ships-in-the-Night" z OSPF na IS-IS (bezpieczne stopniowanie AD)',
        'Audyt dwuprotokołowego podkładu i preferencji AD z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show isis rib` potwierdza pełną konwergencję `L2` IS-IS (`10.255.0.2/32 [L2/10]`) przed przełączeniem, podczas gdy `show ip route` bezpiecznie utrzymuje w aktywnym FIB wpis `ospf 10` (`AD 110 < 125`) aż do finalnego przestawienia AD.',
      comparisonTable: {
        title: 'Macierz decyzyjna Principal: IS-IS vs OSPF',
        headers: ['Kryterium oceny', 'IS-IS (`metric-style wide`)', 'OSPFv2 / OSPFv3'],
        rows: [
          ['Główne zastosowania', 'Rdzenie MPLS/SR, podkłady Cisco SD-Access, duże rdzenie multi-AF', 'Kampusy/oddziały, peering z NGFW/chmurą/SD-WAN, licencje Essentials'],
          ['Warstwa transportowa', 'Layer 2 CLNS (`SAP 0xFEFE`, odporny na spoofing L3)', 'Layer 3 IP (`Protocol 89`; wymaga ACL/GTSM na brzegu)'],
          ['Unifikacja IPv4 + IPv6', 'Jeden proces + jedna baza LSDB (`MT-0`/`MT-2` TLV)', 'Osobne procesy `ospf` / `ospfv3` (lub AF RFC 5838)'],
          ['Wsparcie NGFW / multi-vendor', 'Ograniczone na zaporach NGFW i przełącznikach Essentials', 'Powszechne na niemal każdym routerze, firewallu i ADC'],
          ['Zasada ciągłości obszarów', 'Poziom routera L1/L2; brak sztywnego wymogu `Area 0`', 'Sztywny szkielet `Area 0` (wymaga `virtual-link` przy podziale)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po wyborze IS-IS do modernizacji kampusu dwa oddziałowe przełączniki dostępowe `Catalyst 9200` oraz firewall brzegowy odrzucają polecenia `router isis`',
          causes: [
            'Catalyst 9200 z licencją `Network Essentials` nie obejmuje routingu IS-IS, a wiele korporacyjnych zapór NGFW nie obsługuje protokołu IS-IS.'
          ],
          resolution: [
            'Ogranicz IS-IS wyłącznie do warstwy rdzenia/agregacji z licencją `Advantage` (`C9500`/`C9300` SD-Access), a na styku z zaporą lub oddziałami używaj `eBGP` albo `OSPF` bez wycieku niestabilności brzegowych do rdzenia IS-IS.'
          ]
        },
        {
          symptom:
            'Podczas równoległej migracji OSPF-na-IS-IS zmiana `distance` z `125` na `115` nie przełącza tras na IS-IS na połowie routerów rdzeniowych',
          causes: [
            'OSPF zachowuje domyślne `AD 110`, które nadal bije domyślne AD protokołu IS-IS (`115`). Usunięcie `distance 125` zostawia IS-IS z `115`, przegrywając każdy prefiks z OSPF `110`.'
          ],
          resolution: [
            'Obniż przejściowo dystans IS-IS do `distance 105` (lub podnieś równocześnie OSPF do `distance 130` na wszystkich routerach), weryfikując `show ip route` przed czystym wyłączeniem OSPF.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Według jakich konkretnych kryteriów technicznych i organizacyjnych wybierasz IS-IS zamiast OSPF dla nowego rdzenia korporacyjnego, a kiedy obiektywnie lepszym wyborem pozostaje OSPF?',
          a: 'Wybierz IS-IS dla rdzeni MPLS/Segment Routing, podkładów Cisco SD-Access lub dwustackowych szkieletów operatorskich (na przełącznikach `Advantage` Catalyst 9500/8500), gdzie liczą się zunifikowane TLV IPv4/IPv6, izolacja L2 CLNS od spoofingu IP i swoboda dzielenia domen `L2` — przy przeszkolonym zespole. Wybierz OSPF przy bezpośrednim peeringu z wielodostawcowymi NGFW, bramami chmurowymi, SD-WAN lub przełącznikami `Network Essentials`, gdzie powszechność i niski czas naprawy MTTR przeważają nad elastycznością TLV.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego równoległe utrzymywanie IS-IS (`AD 115`) i OSPF (`AD 110`) podczas migracji IGP może wywołać cichy routing asymetryczny, jeśli część węzłów wyłączyła już OSPF, a inne zachowały domyślne AD?',
          a: 'Ponieważ OSPF `AD 110` wygrywa z IS-IS `AD 115`, każdy router nadal utrzymujący OSPF instaluje ścieżki OSPF (np. przez stare łącze zapasowe), podczas gdy routery bez OSPF przechodzą na ścieżki IS-IS — powodując przepływy asymetryczne lub przejściowe pętle przy różnicach kosztów. Zawsze wykonuj spójną inwersję AD na WSZYSTKICH węzłach (`IS-IS 105` lub `OSPF 130`) przed wyłączeniem OSPF.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego automatyzacja Cisco Catalyst Center LAN Automation dla podkładów SD-Access domyślnie wdraża IS-IS zamiast OSPF?',
          a: 'IS-IS korzysta z warstwy 2 CLNS i przenosi osiągalność IP w `TLV 135`, umożliwiając automatyczne zestawianie sąsiedztw na nowo przydzielonych łączach `/31` bez sztywnych weryfikacji topologii `Area 0`, konfliktów typów obszarów (`Stub`/`NSSA`) czy osobnych procesów OSPFv2/OSPFv3 dla fabryk dwustackowych.',
          difficulty: 'Senior'
        },
        {
          q: 'W jaki sposób IS-IS natywnie chroni swoją płaszczyznę sterowania przed zdalnymi atakami spoofingu IP w porównaniu z OSPF (`IP protocol 89`) i jaki dodatkowy krok jest niezbędny w OSPF?',
          a: 'IS-IS enkapsuluje PDU bezpośrednio w ramkach Ethernet 802.2 LLC (`SAP 0xFEFE`) bez nagłówka IP — atakujący niebędący w bezpośrednim segmencie nie może trasować sfałszowanego pakietu IS-IS do routera. OSPF działa nad IP (`Protocol 89`), dlatego wymaga list ACL infrastruktury na brzegu/WAN oraz `ttl-security` (`GTSM`), aby odrzucać wieloskokowe sfałszowane pakiety.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezprzerwowe przejście z OSPF na IS-IS przez stopniowanie AD (Ships-in-the-Night)',
        objectives: [
          'Zweryfikować pełną konwergencję `local RIB` IS-IS za aktywnym OSPF (`AD 110`) z użyciem `distance 125`.',
          'Zademonstrować atomowe przełączenie przez `distance 105` przed wycofaniem OSPF.'
        ],
        steps: [
          'Zestaw 3-routerowy trójkąt OSPF `Area 0` (`R1–R2–R3`) z ciągłym `ping` między Loopbackami `R1` i `R3`.',
          'Wdróż `router isis NEW_CORE` (`level-2-only`, `metric-style wide`, `distance 125`) i sprawdź 100% zgodność `show isis rib` z prefiksami OSPF, gdy `show ip route` wciąż wskazuje na OSPF.',
          'Zmniejsz `distance 105` w IS-IS na `R1–R3`, potwierdź przejście `show ip route` na `i L2 [105/...]` bez straty pingów, a następnie usuń `router ospf` i przywróć standardowy IS-IS `distance 115`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 9. rt-redist-seeds-ad-metrics
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-redist-seeds-ad-metrics',
    {
      title: 'Механіка редистрибуції: Seed Metrics, пастки Connected/Subnets та типова AD (170 проти 110 проти 115 проти 20/200)',
      designBrief:
        'Усуньте тихе зникнення префіксів під час редистрибуції протоколів, опанувавши вимоги IOS-XE до seed metric, пастку OSPF subnets, включення connected-інтерфейсів, поведінку BGP match internal external і пріоритет Administrative Distance.',
      overview:
        'Більшість збоїв редистрибуції виникає ще до появи петель — маршрути просто зникають на ASBR через забуту seed-метрику або неправильне розуміння правил фільтрації IOS-XE. На відміну від OSPF (типова вартість `20` Type `E2`, `1` із BGP) та BGP (копіює метрику IGP у MED), EIGRP призначає нескінченну seed-метрику зовнішнім динамічним протоколам (`OSPF`, `IS-IS`, `BGP`) без явної вказівки `metric`, OSPF викидає безкласові VLSM-префікси без `subnets`, редистрибуція OSPF у BGP тихо ігнорує зовнішні маршрути `Type-5/7` без `match internal external`, а IS-IS передає лише Level-2 без опції `level-1-2`.',
      keyConcepts: [
        {
          term: 'Правила Seed Metric для протоколів (нескінченність проти фіксованих)',
          detail:
            'Редистрибуція в `EIGRP` із `OSPF`/`IS-IS`/`BGP` тихо провалюється (`infinite metric`), якщо не задано `metric <bw> <delay> <rel> <load> <mtu>` або `default-metric` (`connected`/`static` беруть метрику інтерфейсу). В `OSPF` типово ставиться `20` Type `E2` (`1` із BGP); в `IS-IS` типово `0` (лише `level-2` без `level-1-2`); `BGP` переносить метрику IGP у `MED`.'
        },
        {
          term: 'Ключове слово OSPF subnets і неявне включення Connected-інтерфейсів',
          detail:
            'Запуск `redistribute eigrp 100` у `router ospf` без `subnets` змушує IOS-XE відкидати УСІ CIDR/VLSM префікси (`% Only classful networks will be redistributed`). Крім того, `redistribute <IGP_A>` в `<IGP_B>` ТАКОЖ інжектує безпосередньо підключені інтерфейси, які беруть участь в `IGP_A` — навіть без команди `redistribute connected`!'
        },
        {
          term: 'Пастка match internal external при OSPF-у-BGP',
          detail:
            'В IOS-XE `router bgp` команда `redistribute ospf 1` типово бере ВИКЛЮЧНО `internal` (`O` і `O IA`) маршрути! Зовнішні `E1`/`E2` та NSSA `N1`/`N2` префікси з бази OSPF тихо пропускаються, доки не задано `redistribute ospf 1 match internal external 1 external 2 nssa-external 1 nssa-external 2`.'
        },
        {
          term: 'Ієрархія Administrative Distance (170 проти 110, 115, 20/200)',
          detail:
            'IOS-XE ранжує локальні джерела за AD (`Connected 0`, `Static 1`, `eBGP 20`, `EIGRP Internal 90`, `OSPF 110`, `IS-IS 115`, `EIGRP External 170`, `iBGP 200`). Критично: маршрутизатор редистрибує лише префікси, які РЕАЛЬНО виграли місце в його активному RIB (`show ip route`) від цього протоколу — якщо `eBGP 20` перебиває `OSPF 110` для `X`, `redistribute ospf` припиняє анонс `X`!'
        },
        {
          term: 'Запобіжник BGP bgp redistribute-internal',
          detail:
            'Типово IOS-XE забороняє редистрибуцію `iBGP` (`AD 200`) в IGP (`OSPF`/`EIGRP`) для запобігання масштабному витоку інтернет-таблиць та петель усередині AS. Команда `bgp redistribute-internal` знімає цей захист і припустима лише за жорстких фільтрів `prefix-list` / `route-map`.'
        }
      ],
      architectureDetails: [
        'Передумови: задокументуйте точний перелік префіксів на кожній межі редистрибуції через явні `ip prefix-list` + `route-map` (НІКОЛИ не застосовуйте невідфільтровану команду `redistribute <proto>` у продакшені!), звірте власність в активному RIB через `show ip route` і задайте пороги `redistribute maximum-prefix` в OSPF/EIGRP.',
        'Обмеження платформи: Catalyst 9300/9500/9600 і Catalyst 8300/8500 дотримуються ідентичних правил RIB-to-Redistribution в IOS-XE (`обов’язковий активний RIB`). На комутаторах доступу/розподілу Catalyst 9200/9300 випадкове вкидання >`10,000` префіксів BGP у OSPF/EIGRP здатне вичерпати таблиці FIB (`redistribute maximum-prefix` рятує від краху).',
        'Попередження про операційний ризик: припущення, ніби `redistribute ospf 1` у BGP експортує всі зовнішні маршрути замовника, тихо губить кожен префікс `O E1`/`O E2` — а пропуск `metric` під час `redistribute ospf 1` в EIGRP миттєво відкидає 100% префіксів OSPF без жодного повідомлення в syslog! Не менш небезпечно забути, що при конкуренції двох протоколів редистрибується тільки переможець RIB.',
        'Детермінований відкат: застосовуйте фільтри `route-map` із запобіжними правилами `deny` перед увімкненням `redistribute` та тримайте активним `redistribute maximum-prefix <limit> <warn%>` (`router ospf`). Відкат виконується негайним видаленням рядка `redistribute` у цільовому протоколі або командою `configure replace`.'
      ],
      cliTitles: [
        'Детерміновані Seed Metrics, OSPF Subnets, OSPF->BGP Match All і захисні ліміти префіксів',
        'Аудит власності RIB, Seed Metric та редистрибуції зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show ip ospf database external` підтверджує ін’єкцію безкласової `/24` зовнішньої Type-1 LSA із `Tag 90` (діє `subnets`), а `show ip eigrp topology` засвідчує інсталяцію `/24` з OSPF за явною seed-метрикою EIGRP (`Tag 110`).',
      comparisonTable: {
        title: 'Типові налаштування та пастки редистрибуції в IOS-XE',
        headers: ['Цільовий протокол', 'Типова Seed Metric', 'Головна пастка тихої втрати', 'Обов’язкова найкраща практика'],
        rows: [
          ['EIGRP (`Classic`/`Named`)', '`Infinity` (для динамічних IGP/BGP)', 'Нуль інжектованих маршрутів без `metric`', 'Завжди задавайте `metric <bw> <dly> 255 1 1500` + `route-map`'],
          ['OSPFv2 (`router ospf`)', 'Вартість `20` Type `E2` (`1` із BGP)', 'Викидає всі VLSM-префікси без `subnets`', 'Додайте `subnets` + налаштуйте `redistribute maximum-prefix`'],
          ['IS-IS (`router isis`)', 'Вартість `0`, лише `level-2`', 'Маршрути L1/L1-L2 ігноруються без явного параметра', 'Використовуйте `metric-style wide` + явний `level-1`/`level-2`'],
          ['BGP (`router bgp`)', 'Копіює метрику IGP у `MED`', '`redistribute ospf` ігнорує `E1`/`E2`/`N1`/`N2`', 'Додайте `match internal external 1 external 2` за потреби']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після додавання `redistribute ospf 10` у `topology base` Named EIGRP команда `show ip eigrp topology` не показує жодного OSPF-маршруту, хоча підключені підмережі видно нормально',
          causes: [
            'Не вказано ані `metric` безпосередньо в `redistribute ospf 10`, ані `default-metric` під `topology base`, тож IOS-XE призначає префіксам OSPF нескінченну seed-метрику і відкидає їх.'
          ],
          resolution: [
            'Додайте `metric 10000000 10 255 1 1500` до команди `redistribute ospf 10` (і перевірте через `show ip eigrp topology` та `show ip protocols`).'
          ]
        },
        {
          symptom:
            'Ядерний BGP-маршрутизатор із `redistribute ospf 10` справно анонсує кампусні `O` та `O IA` підмережі в BGP, проте не передає статично редистрибуйовані префікси файрвола `O E2`',
          causes: [
            'У BGP IOS-XE `redistribute ospf 10` типово відбирає лише `internal` маршрути OSPF, ігноруючи `external 1/2` та `nssa-external` LSA.'
          ],
          resolution: [
            'Оновіть конфігурацію BGP до `redistribute ospf 10 match internal external 1 external 2 route-map RM_TO_BGP` (із суворою фільтрацією `ip prefix-list`, щоб не допустити витоку сторонніх зовнішніх маршрутів).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому редистрибуція `OSPF` в `EIGRP` без seed-метрики тихо не встановлює жодного маршруту, тоді як редистрибуція `EIGRP` в `OSPF` без `subnets` встановлює лише класові межі `/8`, `/16` і `/24`?',
          a: 'EIGRP відмовляється вигадувати векторні параметри смуги та затримки для динамічних протоколів на кшталт OSPF/IS-IS/BGP, ставлячи їм метрику `infinity` (недосяжно), доки не буде вказано `metric` або `default-metric`. OSPF типово призначає вартість `20` (`E2`), однак синтаксис `redistribute` в IOS/IOS-XE досі вимагає ключове слово `subnets` для прийому безкласових VLSM-префіксів — без `subnets` усі некласові CIDR тихо відкидаються.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому підключена підмережа, додана ТІЛЬКИ командою `network` в EIGRP, може раптово з’явитися в OSPF як зовнішній Type-5 LSA, хоча `redistribute connected` ніколи не вмикали?',
          a: 'В IOS-XE команда `redistribute eigrp 100 subnets` в OSPF сканує активний RIB на наявність маршрутів EIGRP **плюс** усі безпосередньо підключені інтерфейси, охоплені операторами `network` в EIGRP (оскільки EIGRP відносить ці інтерфейси до своєї топології). Завжди обгортайте `redistribute` у суворий `route-map` з `ip prefix-list`, не сподіваючись, що connected-лінки залишаться прихованими.',
          difficulty: 'Principal'
        },
        {
          q: 'Припустімо, граничний маршрутизатор працює з `eBGP` (`AD 20`) та `OSPF` (`AD 110`), отримує `10.90.0.0/24` по ОБОХ протоколах і має `redistribute ospf 1` у EIGRP. Чому `10.90.0.0/24` зникає з EIGRP?',
          a: 'Редистрибуція в IOS-XE зчитує суворо **активний глобальний/VRF RIB** (`show ip route`), а НЕ внутрішні LSDB чи таблицю BGP. Оскільки `eBGP` (`AD 20`) перемагає `OSPF` (`AD 110`) в активному RIB, власником `10.90.0.0/24` у RIB є `bgp` — тому `redistribute ospf 1` не знаходить активного OSPF-маршруту для передачі в EIGRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `redistribute ospf 1` під `router bgp` тихо відсіває маршрути файрвола, що вже є в OSPF LSDB як `O E2`, і яке застереження діє при додаванні `match external`?',
          a: 'IOS-XE типово обмежує `redistribute ospf` у BGP лише внутрішніми маршрутами (`match internal`: `O` та `O IA`) як запобіжник проти повторного вкидання зовнішніх BGP/статичних маршрутів між ASBR. Додавання `match internal external 1 external 2` експортує `E1`/`E2` LSA, тому ОБОВ’ЯЗКОВО має поєднуватися з явним `route-map` + `ip prefix-list` (або відсіканням за route tag), щоб не зациклити BGP назад у BGP через OSPF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення пасток Seed Metric, OSPF Subnets і витіснення в активному RIB',
        objectives: [
          'Підтвердити тихе ігнорування маршрутів, коли в EIGRP бракує seed-метрики, а в OSPF — `subnets`.',
          'Довести придушення редистрибуції OSPF через вищий пріоритет AD (`eBGP 20` проти `OSPF 110`).'
        ],
        steps: [
          'На двопротокольному ASBR (`R2`) налаштуйте `redistribute ospf 10` у Named EIGRP без `metric` і переконайтеся, що `show ip eigrp topology` лишається порожнім для `/24` з OSPF.',
          'Додайте `metric 10000000 10 255 1 1500` в EIGRP і перевірте `redistribute eigrp 100` в OSPF із `subnets` та без нього для підмережі `/26`.',
          'Подайте `10.90.0.0/24` через `eBGP` (`AD 20`) на `R2` паралельно з `OSPF` (`AD 110`) та переконайтеся, що `redistribute ospf 10` миттєво відкликає `10.90.0.0/24` з EIGRP.'
        ]
      }
    },
    {
      title: 'Mechanika redystrybucji: Seed Metrics, pułapki Connected/Subnets i domyślny AD (170 vs 110 vs 115 vs 20/200)',
      designBrief:
        'Wyeliminuj ciche gubienie prefiksów podczas redystrybucji protokołów, opanowując wymagania IOS-XE dotyczące seed metric, pułapkę OSPF subnets, dołączanie interfejsów connected, domyślne filtrowanie BGP match internal external oraz hierarchię Administrative Distance.',
      overview:
        'Większość awarii po redystrybucji występuje jeszcze przed powstaniem jakichkolwiek pętli — trasy po prostu znikają na ASBR przez brak seed metric lub niezrozumienie reguł filtrowania IOS-XE. W przeciwieństwie do OSPF (domyślny koszt `20` Type `E2`, `1` z BGP) i BGP (kopiującego metrykę IGP do MED), EIGRP przypisuje nieskończoną metrykę startową zewnętrznym protokołom dynamicznym (`OSPF`, `IS-IS`, `BGP`) bez jawnego `metric`, OSPF pomija bezklasowe podsieci VLSM bez `subnets`, redystrybucja OSPF do BGP domyślnie ignoruje trasy zewnętrzne `Type-5/7` bez `match internal external`, a IS-IS redystrybuuje wyłącznie Level-2 bez podania `level-1-2`.',
      keyConcepts: [
        {
          term: 'Zasady Seed Metric dla protokołów (nieskończoność vs wartości domyślne)',
          detail:
            'Redystrybucja do `EIGRP` z `OSPF`/`IS-IS`/`BGP` po cichu przepada (`infinite metric`), jeśli nie podano `metric <bw> <delay> <rel> <load> <mtu>` lub `default-metric` (`connected`/`static` biorą metrykę interfejsu). W `OSPF` domyślnie wchodzi koszt `20` Type `E2` (`1` z BGP); w `IS-IS` koszt `0` (tylko `level-2` bez `level-1-2`); `BGP` kopiuje metrykę źródłowego IGP do `MED`.'
        },
        {
          term: 'Słowo kluczowe OSPF subnets i ukryte dołączanie interfejsów Connected',
          detail:
            'Wykonanie `redistribute eigrp 100` w `router ospf` bez dopisania `subnets` nakazuje IOS-XE odrzucić WSZYSTKIE prefiksy CIDR/VLSM (`% Only classful networks will be redistributed`). Ponadto `redistribute <IGP_A>` do `<IGP_B>` wprowadza RÓWNIEŻ bezpośrednio podłączone interfejsy objęte `IGP_A` — nawet bez włączonego `redistribute connected`!'
        },
        {
          term: 'Pułapka OSPF-do-BGP match internal external',
          detail:
            'W IOS-XE `router bgp` komenda `redistribute ospf 1` domyślnie dopasowuje WYŁĄCZNIE trasy `internal` (`O` oraz `O IA`)! Trasy zewnętrzne `E1`/`E2` i NSSA `N1`/`N2` z bazy OSPF są po cichu pomijane, dopóki nie wpiszesz `redistribute ospf 1 match internal external 1 external 2 nssa-external 1 nssa-external 2`.'
        },
        {
          term: 'Pierwszeństwo Administrative Distance (170 vs 110 vs 115 vs 20/200)',
          detail:
            'IOS-XE szereguje lokalne źródła według AD (`Connected 0`, `Static 1`, `eBGP 20`, `EIGRP Internal 90`, `OSPF 110`, `IS-IS 115`, `EIGRP External 170`, `iBGP 200`). Co kluczowe, router redystrybuuje tylko prefiksy FAKTYCZNIE zainstalowane w aktywnym RIB (`show ip route`) z danego protokołu — jeśli `eBGP 20` wygrywa z `OSPF 110` dla prefiksu `X`, `redistribute ospf` przestaje rozgłaszać `X`!'
        },
        {
          term: 'Zabezpieczenie BGP bgp redistribute-internal',
          detail:
            'Domyślnie IOS-XE blokuje redystrybucję `iBGP` (`AD 200`) do IGP (`OSPF`/`EIGRP`), chroniąc przed masowym wyciekiem tablicy Internetu i pętlami wewnątrz AS. Włączenie `bgp redistribute-internal` zdejmuje tę blokadę i wymaga bezwzględnej osłony listami `prefix-list` / `route-map`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: udokumentuj dokładną listę prefiksów przekraczających każdą granicę redystrybucji za pomocą jawnych `ip prefix-list` + `route-map` (NIGDY nie uruchamiaj niefiltrowanego `redistribute <proto>` na produkcji!), zweryfikuj własność w aktywnym RIB przez `show ip route` i ustaw progi `redistribute maximum-prefix` w OSPF/EIGRP.',
        'Ograniczenia platformy: Catalyst 9300/9500/9600 oraz Catalyst 8300/8500 stosują identyczne reguły RIB-to-Redistribution w IOS-XE (`wymagany aktywny RIB`). Na przełącznikach dostępowych/dystrybucyjnych Catalyst 9200/9300 przypadkowe wstrzyknięcie >`10,000` prefiksów BGP do OSPF/EIGRP może wyczerpać tablice FIB (`redistribute maximum-prefix` zapobiega awarii).',
        'Ostrzeżenie o ryzyku operacyjnym: założenie, że `redistribute ospf 1` w BGP eksportuje wszystkie trasy zewnętrzne klienta, po cichu wycina każdy prefiks `O E1`/`O E2` — natomiast brak `metric` przy `redistribute ospf 1` do EIGRP natychmiast odrzuca 100% prefiksów OSPF bez błędu w syslogu! Równie groźne jest przeoczenie faktu, że redystrybuowane są tylko trasy wygrywające w RIB.',
        'Deterministyczny rollback: zastosuj filtry `route-map` z bezpiecznymi regułami `deny` przed włączeniem `redistribute` i utrzymuj `redistribute maximum-prefix <limit> <warn%>` (`router ospf`). Wycofanie polega na usunięciu linii `redistribute` w docelowym protokole albo na `configure replace`.'
      ],
      cliTitles: [
        'Deterministyczne Seed Metrics, OSPF Subnets, OSPF->BGP Match All oraz limity prefiksów',
        'Audyt własności RIB, Seed Metric i redystrybucji z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show ip ospf database external` potwierdza wstrzyknięcie bezklasowej zewnętrznej LSA Type-1 `/24` z `Tag 90` (zadziałało `subnets`), a `show ip eigrp topology` potwierdza instalację `/24` z OSPF przy jawnym seed metric EIGRP (`Tag 110`).',
      comparisonTable: {
        title: 'Domyślne zachowania i pułapki redystrybucji w IOS-XE',
        headers: ['Protokół docelowy', 'Domyślna Seed Metric', 'Główna pułapka cichego odrzucania', 'Obowiązkowa najlepsza praktyka'],
        rows: [
          ['EIGRP (`Classic`/`Named`)', '`Infinity` (dla dynamicznych IGP/BGP)', 'Zero wstrzykniętych tras bez `metric`', 'Zawsze podawaj `metric <bw> <dly> 255 1 1500` + `route-map`'],
          ['OSPFv2 (`router ospf`)', 'Koszt `20` Type `E2` (`1` z BGP)', 'Odrzuca wszystkie prefiksy VLSM bez `subnets`', 'Dopisz `subnets` + ustaw `redistribute maximum-prefix`'],
          ['IS-IS (`router isis`)', 'Koszt `0`, tylko `level-2`', 'Trasy L1/L1-L2 pomijane bez jawnej opcji', 'Stosuj `metric-style wide` + jawne `level-1`/`level-2`'],
          ['BGP (`router bgp`)', 'Kopiuje metrykę IGP do `MED`', '`redistribute ospf` pomija `E1`/`E2`/`N1`/`N2`', 'Dodaj `match internal external 1 external 2` gdy potrzebne']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po dodaniu `redistribute ospf 10` w `topology base` Named EIGRP polecenie `show ip eigrp topology` nie pokazuje żadnych tras OSPF, mimo że podsieci connected pojawiają się normalnie',
          causes: [
            'Nie podano ani `metric` przy `redistribute ospf 10`, ani `default-metric` w `topology base`, więc IOS-XE nadaje prefiksom OSPF nieskończony seed metric i je odrzuca.'
          ],
          resolution: [
            'Dopisz `metric 10000000 10 255 1 1500` bezpośrednio do `redistribute ospf 10` (i zweryfikuj przez `show ip eigrp topology` oraz `show ip protocols`).'
          ]
        },
        {
          symptom:
            'Rdzeniowy router brzegowy BGP z `redistribute ospf 10` rozgłasza kampusowe podsieci `O` i `O IA` poprawnie do BGP, ale nie przekazuje statycznie redystrybuowanych tras zapory `O E2`',
          causes: [
            'Komenda BGP `redistribute ospf 10` w IOS-XE domyślnie dopasowuje wyłącznie wewnętrzne trasy OSPF i ignoruje LSA `external 1/2` oraz `nssa-external`.'
          ],
          resolution: [
            'Zmień wpis w BGP na `redistribute ospf 10 match internal external 1 external 2 route-map RM_TO_BGP` (ściśle filtrowane przez `ip prefix-list`, aby nie dopuścić do wycieku niechcianych tras zewnętrznych).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego redystrybucja `OSPF` do `EIGRP` bez podania seed metric po cichu nie instaluje żadnej trasy, podczas gdy redystrybucja `EIGRP` do `OSPF` bez `subnets` wpuszcza tylko granice klasowe `/8`, `/16` i `/24`?',
          a: 'EIGRP nie zgaduje wektorów przepustowości i opóźnienia dla protokołów dynamicznych takich jak OSPF/IS-IS/BGP, ustawiając ich metrykę startową na `infinity` (nieosiągalną) aż do podania `metric` lub `default-metric`. OSPF przypisuje domyślny koszt `20` (`E2`), ale starsza składnia `redistribute` w IOS/IOS-XE wymaga słowa kluczowego `subnets` dla bezklasowych prefiksów VLSM — bez `subnets` nieklasowe bloki CIDR są po cichu pomijane.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego podsieć connected skonfigurowana WYŁĄCZNIE przez `network` w EIGRP potrafi nagle pojawić się w OSPF jako zewnętrzne LSA Type-5, mimo że nikt nie wpisał `redistribute connected`?',
          a: 'W IOS-XE `redistribute eigrp 100 subnets` w OSPF przegląda aktywny RIB dla tras EIGRP **oraz** wszystkie bezpośrednio podłączone interfejsy objęte deklaracjami `network` w EIGRP (ponieważ EIGRP traktuje te interfejsy jako część własnej topologii). Zawsze osłaniaj `redistribute` ścisłym `route-map` z `ip prefix-list`, zamiast zakładać izolację interfejsów connected.',
          difficulty: 'Principal'
        },
        {
          q: 'Załóżmy, że router brzegowy ma `eBGP` (`AD 20`) i `OSPF` (`AD 110`), otrzymuje `10.90.0.0/24` z OBU protokołów i ma `redistribute ospf 1` do EIGRP. Dlaczego `10.90.0.0/24` znika z EIGRP?',
          a: 'Redystrybucja w IOS-XE czyta wyłącznie **aktywny RIB globalny/VRF** (`show ip route`), a NIE wewnętrzne bazy LSDB ani tablicę BGP. Ponieważ `eBGP` (`AD 20`) pokonuje `OSPF` (`AD 110`) w aktywnym RIB, właścicielem `10.90.0.0/24` w RIB jest `bgp` — więc `redistribute ospf 1` nie znajduje aktywnej trasy OSPF do wstrzyknięcia w EIGRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `redistribute ospf 1` w `router bgp` po cichu pomija trasy zapory obecne w bazie OSPF jako `O E2` i jakie zastrzeżenie obowiązuje przy dopisaniu `match external`?',
          a: 'IOS-XE domyślnie zawęża `redistribute ospf` w BGP wyłącznie do `match internal` (`O` i `O IA`) jako bezpiecznik chroniący przed wpychaniem zewnętrznych tras BGP/statycznych z powrotem między ASBR. Dodanie `match internal external 1 external 2` eksportuje LSA `E1`/`E2`, więc MUSI być sparowane z jawnym `route-map` + `ip prefix-list` (lub blokowaniem route tagów), aby uniknąć pętli BGP->OSPF->BGP.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie pułapek Seed Metric, OSPF Subnets i wyparcia w aktywnym RIB',
        objectives: [
          'Zweryfikować ciche pomijanie tras przy braku seed metric w EIGRP oraz braku `subnets` w OSPF.',
          'Udowodnić tłumienie redystrybucji OSPF przez niższe AD (`eBGP 20` vs `OSPF 110`).'
        ],
        steps: [
          'Na dwuprotokołowym ASBR (`R2`) wpisz `redistribute ospf 10` w Named EIGRP bez `metric` i potwierdź brak prefiksów `/24` z OSPF w `show ip eigrp topology`.',
          'Dodaj `metric 10000000 10 255 1 1500` w EIGRP oraz sprawdź `redistribute eigrp 100` w OSPF z `subnets` i bez dla podsieci `/26`.',
          'Wstrzyknij `10.90.0.0/24` przez `eBGP` (`AD 20`) na `R2` obok `OSPF` (`AD 110`) i potwierdź natychmiastowe wycofanie `10.90.0.0/24` z EIGRP przez `redistribute ospf 10`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 10. rt-redist-two-way-tag-loop
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-redist-two-way-tag-loop',
    {
      title: 'Двосторонні багатоточкові петлі редистрибуції (EIGRP EX 170 -> OSPF 110 -> EIGRP), Route Tags і маніпуляція AD',
      designBrief:
        'Усуньте катастрофічні багатоточкові двосторонні петлі редистрибуції та перестрибування шляхів між EIGRP та OSPF, поєднуючи двонаправлені Route Tags, узгодження доменної Administrative Distance та коригування зовнішньої AD.',
      overview:
        'Одноточкова редистрибуція між двома протоколами маршрутизації не здатна зациклитися сама по собі — проте злиття компаній і міграції двох ядер регулярно з’єднують два або більше ASBR зі взаємною двосторонньою редистрибуцією (`EIGRP <-> OSPF`). Оскільки EIGRP призначає зовнішнім маршрутам (`D EX`) адміністративну відстань `170`, тоді як OSPF дає `110` і внутрішнім, і зовнішнім (`O E1`/`O E2`) LSA, зовнішній маршрут із домену EIGRP (`AD 170`) потрапляє в OSPF (`AD 110`) через ASBR-1, виграє гонку AD (`110 < 170`) на ASBR-2 й закидається назад в EIGRP — породжуючи стійкі петлі пересилання та осциляцію до запровадження тегів і вирівнювання AD.',
      keyConcepts: [
        {
          term: 'Анатомія петлі зворотного зв’язку EIGRP EX (170) -> OSPF (110)',
          detail:
            'Нехай префікс `172.20.10.0/24` потрапляє в домен EIGRP як `D EX` (`AD 170`). `ASBR-1` редистрибує його в OSPF (`O E2`). Тепер `ASBR-2` бачить `172.20.10.0/24` одночасно через EIGRP (`D EX`, `AD 170`) і OSPF (`O E2`, `AD 110`). Оскільки `110 < 170`, `ASBR-2` відкидає прямий шлях EIGRP, встановлює OSPF на `ASBR-1` (завертаючи трафік крізь ядро OSPF до `ASBR-1`), а при зміні метрик чи зникненні лінка обидва ASBR нескінченно перехоплюють власність маршруту.'
        },
        {
          term: 'Двонаправлене тегування Route-Map (set tag / match tag deny)',
          detail:
            'Кожен багатоточковий ASBR ЗОБОВ’ЯЗАНИЙ застосовувати симетричні теги `route-map` в обох напрямках: при експорті EIGRP в OSPF ставити `set tag 100` (`EIGRP-origin`) і блокувати `match tag 200` (`OSPF-origin`); при експорті OSPF в EIGRP ставити `set tag 200` і блокувати `match tag 100`! Ідентична політика на обох ASBR виключає відбиття чужих маршрутів назад у рідний домен.'
        },
        {
          term: 'Чому самих лише Route Tags недостатньо без вирівнювання AD (субоптимальне тромбонування)',
          detail:
            'Route Tags блокують лише **повторну редистрибуцію** між протоколами, але НЕ виправляють хибний локальний вибір у RIB! Навіть за бездоганних тегів `ASBR-2` у власній таблиці досі віддаватиме перевагу OSPF (`AD 110`) перед EIGRP External (`AD 170`), змушуючи трафік EIGRP кружляти крізь усе ядро OSPF до `ASBR-1` замість прямого лінка.'
        },
        {
          term: 'Цільова маніпуляція AD (distance ospf external 175 проти EIGRP distance)',
          detail:
            'Щоб `OSPF External (110)` не перебивав `EIGRP External (170)` на `ASBR-2`, або знизьте зовнішню AD у OSPF відносно EIGRP EX (`distance ospf external 175`, залишивши intra/inter-area на `110`), або точково підлаштуйте `distance eigrp 90 105` ВИКЛЮЧНО там, де інженерно обґрунтовано й безпечно.'
        },
        {
          term: 'Порівняння вибіркової AD (`distance <ad> <src-ip> <mask> <acl>`) і процесної AD',
          detail:
            'Процесна `distance ospf external 175` чисто знижує пріоритет УСІХ зовнішніх OSPF LSA нижче EIGRP `D EX 170` на ASBR без впливу на внутрішній OSPF `110`, тоді як точкова `distance <ad> <advertising-rid> <wildcard> <prefix-acl>` локалізує зміну AD на окремі префікси під час поетапного злиття мереж.'
        }
      ],
      architectureDetails: [
        'Передумови: нанесіть на карту ВСІ межі редистрибуції між обома доменами (ніколи не припускайте наявність лише двох ASBR — перевірте й забуті маршрутизатори GRE/DMVPN!), зарезервуйте глобальні доменні Route Tags (`Tag 100 = EIGRP`, `Tag 200 = OSPF`, `Tag 65000 = BGP`) та переконайтесь у симетричності `route-map` до ввімкнення взаємної редистрибуції.',
        'Обмеження платформи: Catalyst 9300/9500/9600 і Catalyst 8300/8500 підтримують 32-бітні теги маршрутів (`0–4294967295`) в Named EIGRP (`TLV`), OSPF Type-5/7 LSA, IS-IS (`TLV 135`) та BGP. Пильнуйте сумісність тегів у вкрай старих комутаторах (<IOS 12.4) і уникайте надмірно заплутаних комбінацій `distance <ad> ... <acl>`, що ускладнюють аудит.',
        'Попередження про операційний ризик: сліпе впровадження `distance eigrp 90 105` на ASBR, де справжні маршрути `O E2` зі сторони OSPF ТАКОЖ передаються в EIGRP, змусить `ASBR-1` віддати перевагу копії з `EIGRP` (`AD 105`) перед власним нативним `O E2` (`110`) — розвернувши ту саму петлю у зворотний бік! Підняття `distance ospf external 175` також безпечне лише тоді, коли зовнішні маршрути OSPF не конкурують з іншим протоколом на рівні `171–179`. Завжди поєднуйте Route Tags + `ip prefix-list` власності + гігієну AD.',
        'Детермінований відкат: тримайте позасмугове керування/консоль за межами редистрибуйованих IGP. Якщо петля редистрибуції спричиняє `%OSPF-4-FLOOD_WAR` або флеп RIB, негайно зніміть один напрямок редистрибуції на одному з ASBR (`no redistribute ...`) для розриву двоточкового циклу до безпечної одноточкової схеми, після чого відновіть еталон через `configure replace`.'
      ],
      cliTitles: [
        'Багатоточковий двосторонній захист EIGRP <-> OSPF (Route Tags + OSPF External AD 175)',
        'Перевірка тегів, аудит AD та виявлення петель зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show ip route 172.20.10.0` на `ASBR-2` утримує прямий зовнішній шлях `eigrp 100` (`AD 170`) замість переходу на OSPF-копію (`AD 175`), а послідовність 10 у `RM_OSPF_TO_EIGRP` активно відсіває префікси з `tag 100` від повернення в EIGRP.',
      comparisonTable: {
        title: 'Рівні захисту при двосторонній редистрибуції',
        headers: ['Рівень контролю', 'Яку проблему вирішує', 'Що лишається вразливим за використання наодинці?'],
        rows: [
          ['Двонаправлені Route Tags (`100` / `200`)', 'Блокує повторну ін’єкцію префікса назад через межу протоколів', 'НЕ виправляє хибний локальний вибір AD (`OSPF 110 < EIGRP EX 170`)'],
          ['`distance ospf external 175`', 'Не дає `O E1/E2` перебивати `EIGRP D EX 170` на ASBR', 'НЕ зупиняє зворотне просочування без тегів / prefix-list'],
          ['Явна власність через `ip prefix-list`', 'Закріплює кожен домен суворо за його власним простором адрес', 'Вимагає дисциплінованого оновлення при появі нових підмереж'],
          ['`redistribute maximum-prefix`', 'Зупиняє лавиноподібні цикли таблиці від обвалу FIB ядра', 'Спрацьовує як аварійний запобіжник уже після виникнення збою']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після запуску другого міжцодівського стику `ASBR-2` зі взаємною редистрибуцією `EIGRP <-> OSPF` traceroute до `172.20.10.5` багаторазово стрибає між `ASBR-1` і `ASBR-2` до вичерпання TTL',
          causes: [
            'На `ASBR-2` були відсутні блокування тегів `RM_OSPF_TO_EIGRP` та `distance ospf external 175`, через що `ASBR-2` обрав OSPF (`AD 110`) на `ASBR-1` замість прямого EIGRP External (`AD 170`) і вкинув маршрут назад в EIGRP.'
          ],
          resolution: [
            'Негайно вимкніть один напрямок редистрибуції на `ASBR-2` (`no redistribute ospf 10`) для розриву петлі.',
            'Розгорніть симетричні `route-map` із `set tag` / `deny tag` та `distance ospf external 175` на ОБОХ `ASBR-1` і `ASBR-2` перед поверненням подвійної редистрибуції.'
          ]
        },
        {
          symptom:
            'Маршрути з `set tag 100` в OSPF не спрацьовують на правилі `match tag 100` усередині `RM_OSPF_TO_EIGRP` на старішому резервному маршрутизаторі філії',
          causes: [
            'Проміжний старий Classic EIGRP сусід або сторонній файрвол між `ASBR-1` і `ASBR-2` очистив або перезаписав тег маршруту.'
          ],
          resolution: [
            'Перевірте збереження тега наскрізно через `show ip ospf database external` і `show ip eigrp topology <prefix>`.',
            'Запровадьте суворі межі `ip prefix-list` (`EIGRP_SUBNETS` проти `OSPF_SUBNETS`) разом із route tags, щоб затирання тегів ніколи не відкривало петлю.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Прослідкуйте покроково, чому взаємна двостороння редистрибуція між EIGRP та OSPF на двох ASBR миттєво ламається на зовнішніх префіксах `EIGRP External (D EX)`, навіть коли внутрішні префікси `EIGRP Internal` працюють справно.',
          a: 'EIGRP Internal має `AD 90` (`< OSPF 110`), тому ASBR завжди зберігає свій прямий шлях EIGRP Internal поверх копії з OSPF. Натомість EIGRP External (`D EX`) має `AD 170` (`> OSPF 110`): щойно `ASBR-1` передає `D EX` в OSPF (`AD 110`), `ASBR-2` віддає перевагу копії OSPF `110` перед власним прямим шляхом `D EX 170`, скидає прямий маршрут і вкидає вивчений з OSPF префікс назад в EIGRP — утворюючи петлю чи безперервне перемикання.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо `ASBR-1` та `ASBR-2` уже мають симетричні `route-map` (`set tag 100` / `deny tag 100` і `set tag 200` / `deny tag 200`), яка помилка субоптимальної маршрутизації ВСЕ ОДНО лишається до коригування AD?',
          a: 'Теги маршрутів забороняють лише повторну редистрибуцію назад у вихідний протокол, але НЕ змінюють переможця у власному RIB маршрутизатора. `ASBR-2` досі бачитиме, що `OSPF E2 (AD 110)` б’є `EIGRP EX (AD 170)` у `show ip route`, змушуючи `ASBR-2` гнати зовнішній трафік EIGRP через увесь хребет OSPF на `ASBR-1` замість прямого локального лінка EIGRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Порівняйте підняття `distance ospf external 175` зі зниженням `distance eigrp 90 105` на подвійних ASBR `EIGRP <-> OSPF` — яку нову проблему приносить зниження зовнішньої AD EIGRP?',
          a: 'Зниження зовнішньої AD EIGRP до `105` виправляє префікси походження `EIGRP` (`105 < OSPF 110`), проте водночас змушує зовнішні префікси походження `OSPF`, редистрибуйовані в EIGRP (`105`), перемагати нативний `OSPF E1/E2` (`110`) на іншому ASBR — дзеркально відтворюючи ту саму петлю! Натомість `distance ospf external 175` чисто опускає OSPF external нижче EIGRP `170` без шкоди для внутрішніх OSPF `110`, а в парі з тегами та `prefix-list` закриває обидва напрямки.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому команда `distance 175 <src-rid> 0.0.0.0 <acl>` в OSPF може тихо не спрацювати, якщо вказати IP інтерфейсу сусіда замість OSPF Router-ID?',
          a: 'В IOS-XE `router ospf` поле `<source-ip>` команди `distance` звіряється з **OSPF Router-ID маршрутизатора-анонсувальника** (для `E1`/`E2` LSA — з Router-ID відповідного ASBR із виводу `show ip ospf database external`), а НЕ з фізичною IP-адресою безпосередньо підключеного інтерфейсу сусіда. Підстановка IP інтерфейсу не збігається з жодним LSA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відтворення петлі EIGRP EX 170 -> OSPF 110 та виправлення Route Tags + OSPF External AD',
        objectives: [
          'Продемонструвати інверсію AD (`OSPF 110` перемагає `EIGRP D EX 170`) на двох ASBR.',
          'Перевірити лічильники відкидання тегів (`match tag 100` / `200`) і відновлення `AD 170` через `distance ospf external 175`.'
        ],
        steps: [
          'Зберіть 4-маршрутизаторне кільце (`EIGRP-Edge` <-> `ASBR-1` і `ASBR-2` <-> `OSPF-Core`) та інжектуйте статик `172.20.10.0/24` в EIGRP на `EIGRP-Edge` (`D EX 170`).',
          'Увімкніть невідфільтровану взаємну редистрибуцію на `ASBR-1` і `ASBR-2`, зафіксувавши перехід `show ip route 172.20.10.0` на `O E2 [110/...]` на `ASBR-2` та зациклення traceroute.',
          'Застосуйте симетричні тегові фільтри `RM_EIGRP_TO_OSPF` / `RM_OSPF_TO_EIGRP` плюс `distance ospf external 175` на обох ASBR і підтвердьте повернення `ASBR-2` до `D EX [170/...]` із прямим traceroute.'
        ]
      }
    },
    {
      title: 'Dwukierunkowe wielopunktowe pętle redystrybucji (EIGRP EX 170 -> OSPF 110 -> EIGRP), Route Tags i manipulacja AD',
      designBrief:
        'Wyeliminuj katastrofalne wielopunktowe pętle redystrybucji oraz przeskoki ścieżek między EIGRP a OSPF, łącząc dwukierunkowe Route Tags, wyrównanie domenowego Administrative Distance i korektę zewnętrznego AD.',
      overview:
        'Jednopunktowa redystrybucja między dwoma protokołami nie może sama z siebie zapętlić ruchu — lecz fuzje firm i migracje par rdzeni regularnie łączą dwa lub więcej routerów ASBR ze wzajemną dwukierunkową redystrybucją (`EIGRP <-> OSPF`). Ponieważ EIGRP przypisuje trasom zewnętrznym (`D EX`) dystans administracyjny `170`, podczas gdy OSPF nadaje `110` zarówno LSA wewnętrznym, jak i zewnętrznym (`O E1`/`O E2`), trasa zewnętrzna z domeny EIGRP (`AD 170`) trafia przez ASBR-1 do OSPF (`AD 110`), wygrywa wyścig AD (`110 < 170`) na ASBR-2 i zostaje wstrzyknięta z powrotem do EIGRP — wywołując trwałe pętle pakietów i niestabilność aż do wdrożenia tagów i korekty AD.',
      keyConcepts: [
        {
          term: 'Anatomia pętli sprzężenia zwrotnego EIGRP EX (170) -> OSPF (110)',
          detail:
            'Załóżmy, że prefiks `172.20.10.0/24` wchodzi do domeny EIGRP jako `D EX` (`AD 170`). `ASBR-1` redystrybuuje go do OSPF (`O E2`). Wówczas `ASBR-2` widzi `172.20.10.0/24` jednocześnie przez EIGRP (`D EX`, `AD 170`) oraz OSPF (`O E2`, `AD 110`). Ponieważ `110 < 170`, `ASBR-2` porzuca bezpośrednią ścieżkę EIGRP, instaluje OSPF w stronę `ASBR-1` (zawracając ruch przez rdzeń OSPF do `ASBR-1`), a przy zmianie metryk lub awarii łącza oba ASBR bez końca odbijają sobie trasę.'
        },
        {
          term: 'Dwukierunkowe znakowanie Route-Map (set tag / match tag deny)',
          detail:
            'Każdy wielopunktowy ASBR MUSI stosować spójne tagi `route-map` w obu kierunkach: przy eksporcie EIGRP do OSPF nadawać `set tag 100` (`pochodzenie EIGRP`) i odrzucać `match tag 200` (`pochodzenie OSPF`); przy eksporcie OSPF do EIGRP nadawać `set tag 200` i odrzucać `match tag 100`! Identyczna polityka na obu ASBR blokuje odbijanie obcych tras z powrotem do domeny źródłowej.'
        },
        {
          term: 'Dlaczego same Route Tags nie wystarczają bez wyrównania AD (nieoptymalne zawracanie)',
          detail:
            'Tagi tras blokują wyłącznie **ponowną redystrybucję** między protokołami, lecz NIE naprawiają błędnego wyboru lokalnego w RIB! Nawet przy idealnych tagach `ASBR-2` w własnym RIB nadal preferuje OSPF (`AD 110`) ponad EIGRP External (`AD 170`), zmuszając ruch EIGRP do okrążania całego rdzenia OSPF do `ASBR-1` zamiast wyjścia lokalnym łączem.'
        },
        {
          term: 'Celowana manipulacja AD (distance ospf external 175 vs EIGRP distance)',
          detail:
            'Aby `OSPF External (110)` nie nadpisywał `EIGRP External (170)` na `ASBR-2`, podnieś zewnętrzny AD OSPF per router (`distance ospf external 175`, zostawiając intra/inter na `110`) albo selektywnie obniż zewnętrzny AD EIGRP (`distance eigrp 90 105`) WYŁĄCZNIE tam, gdzie jest to bezpiecznie zaprojektowane.'
        },
        {
          term: 'Porównanie selektywnego AD (`distance <ad> <src-ip> <mask> <acl>`) z AD całego procesu',
          detail:
            'Procesowe `distance ospf external 175` czysto obniża WSZYSTKIE zewnętrzne LSA OSPF poniżej EIGRP `D EX 170` na routerach ASBR bez naruszania wewnętrznego OSPF `110`, podczas gdy celowane `distance <ad> <advertising-rid> <wildcard> <prefix-acl>` zawęża zmianę AD do wybranych prefiksów w trakcie etapowych migracji M&A.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zinwentaryzuj WSZYSTKIE granice redystrybucji między dwiema domenami (nigdy nie zakładaj istnienia tylko dwóch ASBR — sprawdź też zapomniane routery GRE/DMVPN!), zarezerwuj globalne domenowe Route Tags (`Tag 100 = EIGRP`, `Tag 200 = OSPF`, `Tag 65000 = BGP`) i potwierdź symetrię polityk `route-map` przed uruchomieniem wzajemnej redystrybucji.',
        'Ograniczenia platformy: Catalyst 9300/9500/9600 oraz Catalyst 8300/8500 wspierają 32-bitowe tagi tras (`0–4294967295`) w Named EIGRP (`TLV`), OSPF Type-5/7 LSA, IS-IS (`TLV 135`) i BGP. Uważaj na niezgodności tagów na bardzo starych przełącznikach (<IOS 12.4) oraz unikaj nadmiernie rozbudowanych kombinacji `distance <ad> ... <acl>` utrudniających audyt.',
        'Ostrzeżenie o ryzyku operacyjnym: ślepe włączenie `distance eigrp 90 105` na ASBR, gdzie prawdziwe trasy `O E2` ze strony OSPF RÓWNIEŻ wchodzą do EIGRP, sprawi, że `ASBR-1` wybierze kopię z `EIGRP` (`AD 105`) ponad własne natywne `O E2` (`110`) — odwracając identyczną pętlę w drugą stronę! Z kolei `distance ospf external 175` wymaga pewności, że zewnętrzne trasy OSPF nie konkurują z trzecim protokołem na poziomie `171–179`. Zawsze łącz Route Tags + `ip prefix-list` własności + higienę AD.',
        'Deterministyczny rollback: utrzymuj konsolę lub zarządzanie OOB poza redystrybuowanymi IGP. Jeśli pętla redystrybucji wywoła `%OSPF-4-FLOOD_WAR` lub gwałtowne wahania RIB, natychmiast usuń jeden kierunek redystrybucji na jednym ASBR (`no redistribute ...`), aby rozbić pętlę do bezpiecznego modelu jednopunktowego, a następnie przywróć konfigurację przez `configure replace`.'
      ],
      cliTitles: [
        'Wielopunktowa dwukierunkowa ochrona EIGRP <-> OSPF (Route Tags + OSPF External AD 175)',
        'Weryfikacja tagów, audyt AD i wykrywanie pętli z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show ip route 172.20.10.0` na `ASBR-2` utrzymuje bezpośrednią ścieżkę zewnętrzną `eigrp 100` (`AD 170`) zamiast przełączać się na kopię OSPF (`AD 175`), a sekwencja 10 w `RM_OSPF_TO_EIGRP` aktywnie blokuje powrót prefiksów z `tag 100` do EIGRP.',
      comparisonTable: {
        title: 'Warstwy obrony przy dwukierunkowej redystrybucji',
        headers: ['Warstwa kontroli', 'Rozwiązywany problem', 'Co pozostaje podatne przy użyciu w pojedynkę?'],
        rows: [
          ['Dwukierunkowe Route Tags (`100` / `200`)', 'Blokuje ponowne wstrzykiwanie prefiksu przez granicę protokołów', 'NIE naprawia błędnego lokalnego wyboru AD (`OSPF 110 < EIGRP EX 170`)'],
          ['`distance ospf external 175`', 'Zapobiega nadpisaniu `EIGRP D EX 170` przez `O E1/E2` na ASBR', 'NIE zatrzymuje ponownego wstrzyknięcia bez tagów / prefix-list'],
          ['Jawna własność przez `ip prefix-list`', 'Zamyka każdą domenę ściśle w jej własnej przestrzeni adresowej', 'Wymaga zdyscyplinowanej aktualizacji przy nowych podsieciach'],
          ['`redistribute maximum-prefix`', 'Zatrzymuje niekontrolowane pętle tablicy przed przepełnieniem FIB', 'Działa jako bezpiecznik po fakcie, a nie filtr zapobiegawczy']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po uruchomieniu drugiego połączenia DC `ASBR-2` ze wzajemną redystrybucją `EIGRP <-> OSPF` traceroute do `172.20.10.5` odbija się wielokrotnie między `ASBR-1` i `ASBR-2` aż do wygaśnięcia TTL',
          causes: [
            'Na `ASBR-2` zabrakło blokady tagów `RM_OSPF_TO_EIGRP` oraz `distance ospf external 175`, przez co `ASBR-2` wybrał OSPF (`AD 110`) przez `ASBR-1` zamiast bezpośredniego EIGRP External (`AD 170`) i wstrzyknął go z powrotem do EIGRP.'
          ],
          resolution: [
            'Natychmiast usuń jeden kierunek redystrybucji na `ASBR-2` (`no redistribute ospf 10`), aby przerwać pętlę.',
            'Wdróż spójne filtry `route-map` z `set tag` / `deny tag` oraz `distance ospf external 175` na OBU `ASBR-1` i `ASBR-2` przed ponownym włączeniem podwójnej redystrybucji.'
          ]
        },
        {
          symptom:
            'Trasy oznaczone `set tag 100` w OSPF nie dopasowują reguły `match tag 100` w `RM_OSPF_TO_EIGRP` na starszym zapasowym routerze oddziałowym',
          causes: [
            'Pośredni stary sąsiad Classic EIGRP lub obca zapora między `ASBR-1` a `ASBR-2` usunęły lub nadpisały tag trasy.'
          ],
          resolution: [
            'Zweryfikuj przenoszenie tagu od końca do końca przez `show ip ospf database external` oraz `show ip eigrp topology <prefix>`.',
            'Wymuś ścisłe granice `ip prefix-list` (`EIGRP_SUBNETS` vs `OSPF_SUBNETS`) obok tagów tras, aby usunięcie tagu nigdy nie pozwoliło na pętlę.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Prześledź pakiet po pakiecie, dlaczego dwukierunkowa redystrybucja między EIGRP a OSPF na dwóch ASBR załamuje się natychmiast na prefiksach `EIGRP External (D EX)`, nawet gdy prefiksy `EIGRP Internal` działają poprawnie.',
          a: 'EIGRP Internal ma `AD 90` (`< OSPF 110`), więc ASBR zawsze zachowuje bezpośrednią ścieżkę EIGRP Internal ponad kopią z OSPF. Natomiast EIGRP External (`D EX`) ma `AD 170` (`> OSPF 110`): gdy `ASBR-1` wpuści `D EX` do OSPF (`AD 110`), `ASBR-2` przedkłada kopię OSPF `110` ponad własną bezpośrednią ścieżkę `D EX 170`, odrzuca bezpośrednią trasę i wstrzykuje prefiks nauczony z OSPF z powrotem do EIGRP — tworząc pętlę lub ciągłe przełączanie.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli zarówno `ASBR-1`, jak i `ASBR-2` mają już symetryczne `route-map` (`set tag 100` / `deny tag 100` oraz `set tag 200` / `deny tag 200`), jaki błąd nieoptymalnego routingu NADAL występuje przed korektą AD?',
          a: 'Tagi tras powstrzymują jedynie ponowną redystrybucję z powrotem do źródłowego protokołu, lecz NIE zmieniają zwycięzcy we własnym RIB routera ASBR. `ASBR-2` nadal widzi wygraną `OSPF E2 (AD 110)` nad `EIGRP EX (AD 170)` w `show ip route`, zmuszając `ASBR-2` do zawracania zewnętrznego ruchu EIGRP przez cały szkielet OSPF do `ASBR-1` zamiast wyjścia lokalnym łączem EIGRP.',
          difficulty: 'Principal'
        },
        {
          q: 'Porównaj podniesienie `distance ospf external 175` z obniżeniem `distance eigrp 90 105` na podwójnych ASBR `EIGRP <-> OSPF` — jaki nowy błąd wprowadza obniżenie zewnętrznego AD EIGRP?',
          a: 'Obniżenie zewnętrznego AD EIGRP do `105` rozwiązuje prefiksy pochodzenia `EIGRP` (`105 < OSPF 110`), lecz równocześnie powoduje, że zewnętrzne trasy pochodzenia `OSPF` redystrybuowane do EIGRP (`105`) biją natywny `OSPF E1/E2` (`110`) na drugim ASBR — odtwarzając tę samą pętlę w odwrotną stronę! Natomiast `distance ospf external 175` czysto zsuwa OSPF external poniżej EIGRP `170` bez naruszania wewnętrznego OSPF `110`, a z tagami i `prefix-list` domyka oba kierunki.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego wpis `distance 175 <src-rid> 0.0.0.0 <acl>` w OSPF potrafi po cichu nie zadziałać, gdy podasz adres IP interfejsu sąsiada zamiast jego OSPF Router-ID?',
          a: 'W IOS-XE `router ospf` argument `<source-ip>` komendy `distance` jest dopasowywany do **OSPF Router-ID routera ogłaszającego** (dla LSA `E1`/`E2` jest to RID właściwego ASBR widoczny w `show ip ospf database external`), a NIE do fizycznego adresu IP bezpośrednio podłączonego interfejsu sąsiada. Wpisanie IP łącza nie dopasowuje żadnych LSA.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Odtworzenie pętli EIGRP EX 170 -> OSPF 110 i naprawa przez Route Tags + OSPF External AD',
        objectives: [
          'Zademonstrować odwrócenie priorytetu AD (`OSPF 110` wygrywa z `EIGRP D EX 170`) na dwóch ASBR.',
          'Zweryfikować liczniki blokowania tagów (`match tag 100` / `200`) oraz przywrócenie `AD 170` przez `distance ospf external 175`.'
        ],
        steps: [
          'Zestaw pierścień 4 routerów (`EIGRP-Edge` <-> `ASBR-1` i `ASBR-2` <-> `OSPF-Core`) i wstrzyknij trasę statyczną `172.20.10.0/24` do EIGRP na `EIGRP-Edge` (`D EX 170`).',
          'Włącz niefiltrowaną wzajemną redystrybucję na `ASBR-1` i `ASBR-2`, obserwując zmianę `show ip route 172.20.10.0` na `O E2 [110/...]` na `ASBR-2` oraz zapętlenie traceroute.',
          'Dodaj symetryczne filtry tagowe `RM_EIGRP_TO_OSPF` / `RM_OSPF_TO_EIGRP` oraz `distance ospf external 175` na obu ASBR i potwierdź powrót `ASBR-2` do `D EX [170/...]` z poprawnym traceroute.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 11. rt-redist-pbr-cat9k-tcam
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-redist-pbr-cat9k-tcam',
    {
      title: 'Policy-Based Routing (PBR): перевірка Next-Hop, рекурсивний PBR та апаратне виділення SDM/TCAM на Catalyst 9000',
      designBrief:
        'Проєктуйте детермінований Policy-Based Routing (PBR) на маршрутизаторах IOS-XE та комутаторах Catalyst 9000 — розрізняючи next-hop і default next-hop, відстеження IP SLA, рекурсивні next-hop та обмеження SDM TCAM на Catalyst 9000.',
      overview:
        'Policy-Based Routing (PBR) перевизначає стандартний пошук CEF за призначенням на вході (`ip policy route-map`), щоб спрямовувати потоки за адресою джерела, DSCP чи портом L4 на виділений файрвол або резервний канал WAN. Проте перенесення `route-map` PBR із маршрутизатора Catalyst 8300/ASR1K напряму на комутатор Catalyst 9300/9500/9600 регулярно викликає `%FMANRP_PBR-3-UNSUPPORTED_RMAP`, вичерпує спільні пули TCAM для NAT/PBR або створює чорну діру, коли неперевірений next-hop опиняється за завислим L2-модемом ISP.',
      keyConcepts: [
        {
          term: 'Пріоритет set ip next-hop проти set ip default next-hop',
          detail:
            '`set ip next-hop <ip>` виконується **ДО** перегляду звичайної таблиці маршрутизації (`show ip route`), перехоплюючи навіть підключені LAN/SVI префікси, якщо ACL явно не виключає внутрішні підмережі! Навпаки, `set ip default next-hop <ip>` спрацьовує **ПІСЛЯ** пошуку в RIB — лише якщо в таблиці немає точного не-default маршруту (крім `0.0.0.0/0`).'
        },
        {
          term: 'set ip next-hop verify-availability і перевірка живості IP SLA',
          detail:
            'Звичайний `set ip next-hop <ip>` перевіряє лише те, чи є `<ip>` у піднятій (`up/up`) прямо підключеній ARP-підмережі — якщо операторський модем зависне або файрвол за комутатором відмовить, PBR продовжить скидати пакети в чорну діру. Додавання `set ip next-hop verify-availability <ip> <seq> track <obj>` прив’язує PBR до зондів `IP SLA` для автоматичного переходу на резервний next-hop чи RIB.'
        },
        {
          term: 'Рекурсивний PBR (set ip next-hop recursive) проти лімітів підключеного Next-Hop',
          detail:
            'На QFP-маршрутизаторах IOS-XE (Catalyst 8300/8500, ASR1K) команда `set ip next-hop recursive <ip>` динамічно розв’язує багатокрокові цілі PBR через RIB (адресу Loopback чи віддаленого тунелю). На комутаторах Catalyst 9000 UADP апаратний PBR здебільшого вимагає **безпосередньо підключених** next-hop (`verify-availability` / `recursive` мають жорсткі обмеження чи не підтримуються).'
        },
        {
          term: 'Апаратні пули SDM TCAM на Catalyst 9000 (sdm prefer custom acl / nat)',
          detail:
            'На комутаторах Catalyst 9300/9500/9600 апаратні ACE для PBR ділять виділений блок TCAM разом із NAT (`pbr` під `sdm prefer nat` або `sdm prefer custom acl` -> `pbr <2K–16K> priority <1–8>` на High-Performance SKU). Зміна шаблону SDM обов’язково потребує повного **перезавантаження** (`sdm prefer custom commit` + `reload`). Крім того, PBR і NAT взаємовиключні на одному інтерфейсі Catalyst 9500.'
        },
        {
          term: 'Локально згенерований трафік (ip local policy route-map) і VRF-Aware PBR',
          detail:
            'Інтерфейсний `ip policy route-map` впливає ЛИШЕ на транзитний трафік, що входить у цей інтерфейс — і ніколи на пакети від CPU самого маршрутизатора (`ping`, `BGP`, `RADIUS`, `TACACS+`). Власні пакети пристрою потребують глобальної `ip local policy route-map`. У мульти-VRF середовищах `VRF-aware PBR` використовує `set vrf <name>` або `set ip vrf <name> next-hop`.'
        }
      ],
      architectureDetails: [
        'Передумови: перед активацією PBR на SVI комутатора Catalyst 9300/9500/9600 перевірте `show sdm prefer` на наявність ненульових записів PBR/NAT TCAM (стандартні кампусні шаблони можуть виділяти `0` або мізерний пул для PBR!), унесіть у початок PBR ACL явні `deny` для всіх внутрішніх RFC 1918 / керуючих підмереж перед `permit` і переконайтеся, що на тому ж інтерфейсі немає NAT.',
        'Обмеження платформи: платформи Catalyst 8200/8300/8500 та ASR1000 QFP виконують повний PBR (`recursive`, `IP SLA verify-availability`, зіставлення за DSCP/довжиною, PBR+NAT) на швидкості маршрутизатора. High-Performance моделі Catalyst 9500 дозволяють налаштування `sdm prefer custom acl` для пулів PBR від `2K` до `16K` записів (із округленням до `2K`), тоді як фіксовані C9500-12Q/16X/24Q/40X і C9200/C9300 не дають довільного нарізання ACL і відкидають непідтримувані умови `route-map` із `%FMANRP_PBR-3-UNSUPPORTED_RMAP` (або відправляють пакети на CPU!).',
        'Попередження про операційний ризик: застосування PBR `route-map` із `permit ip any any` та `set ip next-hop` на SVI миттєво перехоплює локальний кампусний трафік, пінги на шлюз SVI та навіть DHCP/ARP helper-трафік — виганяючи внутрішній трафік на інтернет-файрвол! Ніколи не вмикайте PBR без попередніх `deny` у ACL для внутрішніх супермереж і завжди перевіряйте логи `%FMANRP_PBR` після застосування на C9K.',
        'Детермінований відкат: зніміть `no ip policy route-map <name>` на вхідному інтерфейсі (`1-секундне` безперебійне повернення до CEF RIB). Якщо зміну `sdm prefer` ще не перезавантажено, скасуйте її через `no sdm prefer`; після перезавантаження поверніть попередній шаблон SDM у вікні обслуговування.'
      ],
      cliTitles: [
        'PBR з IP SLA на Catalyst 8300 + виділення SDM TCAM на Catalyst 9500 і безпечний обхід RFC1918',
        'Аудит лічильників PBR, SDM TCAM і програмування платформи зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show route-map RM_PBR_GUEST` підтверджує активність `verify-availability 198.51.100.1` (`[up]` через `track 101`) зі зростанням лічильників (`84219 packets`), а `show sdm prefer` на Catalyst 9500 засвідчує виділення `4096` апаратних `PBR/NAT ACEs` у TCAM.',
      comparisonTable: {
        title: 'Матриця сумісності функцій PBR за платформами',
        headers: ['Можливість PBR', 'Catalyst 8200/8300/8500 та ASR1K (QFP)', 'Catalyst 9300/9500/9600 (UADP ASIC)'],
        rows: [
          ['`set ip next-hop` (підключений)', 'Підтримується в площині даних QFP', 'Підтримується в апаратному TCAM (потрібен пул SDM)'],
          ['`set ip default next-hop`', 'Оцінюється після пошуку RIB (крім `0/0`)', 'Залежить від платформи/SDM; перевіряйте `%FMANRP_PBR`'],
          ['`verify-availability` / `track`', 'Повний IP SLA + резервування через `track`', 'Обмежено або не підтримується на багатьох C9K SKU'],
          ['`set ip next-hop recursive`', 'Повне багатокрокове розв’язання в RIB', 'Не підтримується в апаратурі (лише прямий next-hop)'],
          ['Спільне використання з NAT на 1 інф.', 'Підтримується коректно', 'Заборонено на одному інтерфейсі (спільний пул SDM `pbr`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після активації `ip policy route-map RM_PBR_GUEST` на SVI Catalyst 9500 користувачі VLAN 50 втрачають зв’язок із внутрішніми DNS/AD серверами (`10.10.5.10`), хоча зовнішній Інтернет працює',
          causes: [
            'ACL для PBR містив `permit ip 10.50.0.0 0.0.255.255 any` без попередніх `deny` для `10.0.0.0/8`, і `set ip next-hop` спрацював ДО звичайної маршрутизації, загорнувши внутрішні запити в бік інтернет-файрвола.'
          ],
          resolution: [
            'Додайте на початок `ACL_PBR_GUEST_EGRESS` явні правила `deny` для всіх кампусних/ЦОД-префіксів (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) або перейдіть на `set ip default next-hop`, де це підтримується.'
          ]
        },
        {
          symptom:
            'Застосування складної політики PBR на ядрі Catalyst 9500 реєструє `%FMANRP_PBR-3-UNSUPPORTED_RMAP` і або ігнорує політику, або підіймає CPU комутатора через програмне пересилання',
          causes: [
            '`route-map` містив функції суто для QFP (`recursive`, багатокроковий `verify-availability`, непідтримувані умови збігу), або активний шаблон `sdm prefer` виділяв нуль записів PBR TCAM.'
          ],
          resolution: [
            'Перегляньте `show sdm prefer` і `show logging | include FMANRP_PBR|TCAM`.',
            'Установіть `sdm prefer nat` або `sdm prefer custom acl` (`pbr <entries>`) із плановим перезавантаженням, спростіть `route-map` до безпосередньо підключених next-hop або перенесіть складний IP SLA PBR на маршрутизатор Catalyst 8300.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому перемикання правила `route-map` із `set ip next-hop` на `set ip default next-hop` здатне вберегти від внутрішньокампусного збою, навіть якщо інженер забув перелічити кожну внутрішню підмережу в PBR ACL?',
          a: '`set ip next-hop` спрацьовує раніше звичайної таблиці маршрутизації (`show ip route`), перехоплюючи пакети до підключених, OSPF або BGP-мереж на примусовий next-hop. `set ip default next-hop` виконується ЛИШЕ тоді, коли маршрутизатор не знаходить жодного явного не-типового маршруту (`0.0.0.0/0` виключено) у RIB — дозволяючи локальному трафіку маршрутизуватися нормально при одночасному перенаправленні Інтернету.',
          difficulty: 'Principal'
        },
        {
          q: 'Які апаратні й TCAM-обмеження карають інженерів, що сліпо переносять шаблони PBR `route-map` із Catalyst 8300 на комутатори Catalyst 9500?',
          a: 'Комутатори Catalyst 9500 UADP використовують фіксовані стадії TCAM, розподілені через `sdm prefer` (`sdm prefer nat` або `sdm prefer custom acl` із перезавантаженням, спільний пул `2K–16K` із NAT і заборона PBR+NAT на одному інтерфейсі). Більше того, апаратний PBR на UADP зазвичай вимагає прямо підключених next-hop і видає `%FMANRP_PBR-3-UNSUPPORTED_RMAP` на можливостях QFP на кшталт `set ip next-hop recursive` чи складного трекінгу `IP SLA`.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо сам маршрутизатор надсилає пакети RADIUS чи SNMP зі свого Loopback крізь інтерфейс із налаштованим `ip policy route-map`, чому лічильник збігів у `show route-map` лишається на нулі?',
          a: 'Вхідний інтерфейсний `ip policy route-map` перехоплює виключно **транзитні пакети**, що надходять у цей фізичний/логічний інтерфейс. Трафік площини керування, згенерований CPU самого маршрутизатора (`IOSd`), оминає інтерфейсні політики PBR без глобального оголошення `ip local policy route-map <name>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому голий `set ip next-hop 198.51.100.1` без `verify-availability` є небезпечним при направленні гостьового Wi-Fi через шлюз провайдера, підключений крізь медіаконвертер чи L2-комутатор?',
          a: 'Без перевірки досяжності `IP SLA` (`verify-availability ... track <id>`) IOS-XE перевіряє лише статус `up/up` локального інтерфейсу й наявність ARP для `198.51.100.1`. Якщо канал оператора згасне за L2-комутатором за живого локального порту, PBR безкінечно скидатиме 100% гостьового трафіку в чорну діру замість перемикання на резервний канал.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння `set ip next-hop` проти `default next-hop`, IP SLA Fallback і аудит SDM TCAM',
        objectives: [
          'Простежити перехоплення внутрішнього трафіку за `set ip next-hop` проти збереження під `set ip default next-hop`.',
          'Перевірити автоматичне перемикання PBR за `IP SLA` (`track 101` Down -> `seq 20`) і переглянути ємність `show sdm prefer` на Catalyst 9500.'
        ],
        steps: [
          'Налаштуйте `RM_PBR_GUEST` на тестовому Catalyst 8300 із `set ip next-hop` та `permit any`, зафіксуйте перехоплення внутрішніх OSPF-підмереж, потім додайте явні `deny` для RFC 1918.',
          'Прив’яжіть `track 101` (`ip sla 101`) до `verify-availability` seq 10, заблокуйте ICMP до `198.51.100.1` для падіння `track 101` і переконайтеся в переході на seq 20 (`203.0.113.1`).',
          'Виконайте `show sdm prefer` на лабораторному Catalyst 9500, перевіривши доступні `PBR/NAT ACEs` перед розгортанням апаратного PBR.'
        ]
      }
    },
    {
      title: 'Policy-Based Routing (PBR): weryfikacja Next-Hop, rekurencyjny PBR oraz przydział SDM/TCAM w Catalyst 9000',
      designBrief:
        'Projektuj deterministyczny Policy-Based Routing (PBR) na routerach IOS-XE vs przełącznikach Catalyst 9000 — rozróżniając next-hop i default next-hop, śledzenie IP SLA, rekurencyjne next-hop oraz ograniczenia sprzętowe SDM TCAM w Catalyst 9000.',
      overview:
        'Policy-Based Routing (PBR) nadpisuje na wejściu klasyczne przeszukiwanie CEF według celu (`ip policy route-map`), aby kierować ruch po adresie źródłowym, DSCP czy porcie L4 do wydzielonej zapory lub zapasowego łącza WAN. Jednak przeniesienie `route-map` PBR z routera Catalyst 8300/ASR1K bez zmian na przełącznik Catalyst 9300/9500/9600 często wywołuje `%FMANRP_PBR-3-UNSUPPORTED_RMAP`, wyczerpuje współdzielone pule TCAM dla NAT/PBR albo tworzy czarną dziurę za zawieszonym modemem L2 operatora.',
      keyConcepts: [
        {
          term: 'Pierwszeństwo set ip next-hop vs set ip default next-hop',
          detail:
            '`set ip next-hop <ip>` jest oceniane **PRZED** normalną tablicą routingu (`show ip route`), przechwytując nawet lokalne podsieci LAN/SVI, jeśli lista ACL jawnie nie wyklucza ruchu wewnętrznego! Z kolei `set ip default next-hop <ip>` działa **PO** przeszukaniu RIB — wyłącznie wtedy, gdy brak jawnej trasy niedomyślnej dla celu (z wyłączeniem `0.0.0.0/0`).'
        },
        {
          term: 'set ip next-hop verify-availability i badanie osiągalności IP SLA',
          detail:
            'Zwykłe `set ip next-hop <ip>` sprawdza jedynie, czy `<ip>` należy do podniesionej (`up/up`) bezpośrednio podpiętej podsieci ARP — jeśli modem ISP zawiesi się lub firewall za przełącznikiem padnie, PBR kieruje pakiety w pustkę. Dołączenie `set ip next-hop verify-availability <ip> <seq> track <obj>` wiąże PBR z sondami `IP SLA`, umożliwiając automatyczne przełączenie na zapas lub RIB.'
        },
        {
          term: 'Rekurencyjny PBR (set ip next-hop recursive) vs limity bezpośredniego Next-Hop',
          detail:
            'Na routerach QFP IOS-XE (Catalyst 8300/8500, ASR1K) opcja `set ip next-hop recursive <ip>` rozwiązuje wieloskokowe cele PBR dynamicznie w RIB (np. Loopback lub odległy tunel). Na przełącznikach Catalyst 9000 UADP sprzętowy PBR z reguły wymusza **bezpośrednio podłączone** next-hop (`verify-availability` / `recursive` podlegają ścisłym ograniczeniom lub nie są wspierane).'
        },
        {
          term: 'Wydzielanie SDM TCAM w Catalyst 9000 (sdm prefer custom acl / nat)',
          detail:
            'W przełącznikach Catalyst 9300/9500/9600 wpisy sprzętowe PBR współdzielą dedykowaną pulę TCAM z NAT (`pbr` w `sdm prefer nat` albo `sdm prefer custom acl` -> `pbr <2K–16K> priority <1–8>` na modelach High-Performance). Zmiana szablonu SDM wymaga pełnego **restartu systemu** (`sdm prefer custom commit` + `reload`). Ponadto PBR i NAT nie mogą współistnieć na tym samym interfejsie Catalyst 9500.'
        },
        {
          term: 'Ruch generowany przez router (ip local policy route-map) i VRF-Aware PBR',
          detail:
            'Interfejsowe `ip policy route-map` obejmuje WYŁĄCZNIE pakiety tranzytowe wchodzące przez ten interfejs — nigdy pakiety wysyłane przez własne CPU routera (`ping`, `BGP`, `RADIUS`, `TACACS+`). Ruch własny wymaga globalnego `ip local policy route-map`. W środowiskach wielodostępnych `VRF-aware PBR` stosuje `set vrf <name>` lub `set ip vrf <name> next-hop`.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: przed włączeniem PBR na SVI przełącznika Catalyst 9300/9500/9600 zweryfikuj `show sdm prefer` pod kątem niezerowych wpisów PBR/NAT TCAM (domyślne szablony kampusowe mogą mieć `0` lub małą pulę PBR!), umieść na początku ACL PBR jawne `deny` dla wszystkich wewnętrznych podsieci RFC 1918 / zarządzania przed `permit` i upewnij się, że ten sam interfejs nie ma NAT.',
        'Ograniczenia platformy: routery Catalyst 8200/8300/8500 i ASR1000 QFP realizują pełny PBR (`recursive`, `IP SLA verify-availability`, dopasowanie DSCP/długości, PBR+NAT) z pełną wydajnością. Modele Catalyst 9500 High-Performance umożliwiają własne szablony `sdm prefer custom acl` dla PBR od `2K` do `16K` wpisów (zaokrąglane do `2K`), podczas gdy stałe C9500-12Q/16X/24Q/40X i C9200/C9300 nie wspierają dowolnego podziału ACL i odrzucają nieobsługiwane klauzule `route-map` błędem `%FMANRP_PBR-3-UNSUPPORTED_RMAP` (albo kierują ruch na CPU!).',
        'Ostrzeżenie o ryzyku operacyjnym: wdrożenie `route-map` PBR z `permit ip any any` i `set ip next-hop` na SVI natychmiast przechwytuje wewnętrzny ruch kampusowy, pingi do bramy SVI i ruch DHCP/ARP helper — wyrzucając ruch lokalny na zaporę internetową! Nigdy nie uruchamiaj PBR bez uprzednich reguł `deny` w ACL dla podsieci wewnętrznych i zawsze sprawdzaj logi `%FMANRP_PBR` na C9K.',
        'Deterministyczny rollback: usuń `no ip policy route-map <name>` na interfejsie wejściowym (`1-sekundowy` bezprzerwowy powrót do normalnego CEF RIB). Jeśli zmiana `sdm prefer` nie została jeszcze przeładowana, cofnij ją przez `no sdm prefer`; po restarcie przywróć poprzedni szablon SDM w oknie serwisowym.'
      ],
      cliTitles: [
        'PBR ze śledzeniem IP SLA w Catalyst 8300 + wydzielenie SDM TCAM w Catalyst 9500 i bezpieczne ominięcie RFC1918',
        'Audyt liczników PBR, SDM TCAM i programowania platformy z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show route-map RM_PBR_GUEST` potwierdza działający `verify-availability 198.51.100.1` (`[up]` przez `track 101`) z aktywnymi licznikami (`84219 packets`), podczas gdy `show sdm prefer` na Catalyst 9500 potwierdza przydział `4096` sprzętowych `PBR/NAT ACEs` w pamięci TCAM.',
      comparisonTable: {
        title: 'Macierz zgodności funkcji PBR według platformy',
        headers: ['Funkcja PBR', 'Catalyst 8200/8300/8500 i ASR1K (QFP)', 'Catalyst 9300/9500/9600 (UADP ASIC)'],
        rows: [
          ['`set ip next-hop` (podłączony)', 'Wspierane w płaszczyźnie danych QFP', 'Wspierane w sprzętowym TCAM (wymaga przydziału SDM)'],
          ['`set ip default next-hop`', 'Oceniane po przeszukaniu RIB (poza `0/0`)', 'Zależne od platformy/SDM; sprawdzaj `%FMANRP_PBR`'],
          ['`verify-availability` / `track`', 'Pełny IP SLA + przełączanie obiektów `track`', 'Ograniczone lub nieobsługiwane na wielu C9K SKU'],
          ['`set ip next-hop recursive`', 'Pełne wieloskokowe rozwiązywanie w RIB', 'Nieobsługiwane sprzętowo (wymagany bezpośredni next-hop)'],
          ['Współistnienie z NAT na 1 intf', 'Pełna obsługa', 'Zabronione na jednym interfejsie (wspólna pula SDM `pbr`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po przypisaniu `ip policy route-map RM_PBR_GUEST` do SVI na Catalyst 9500 użytkownicy VLAN 50 tracą dostęp do wewnętrznych serwerów DNS/AD (`10.10.5.10`), choć Internet działa',
          causes: [
            'Lista ACL dla PBR zawierała `permit ip 10.50.0.0 0.0.255.255 any` bez wcześniejszych `deny` dla `10.0.0.0/8`, a `set ip next-hop` wykonało się PRZED normalnym routingiem, wyrzucając ruch wewnętrzny na zaporę internetową.'
          ],
          resolution: [
            'Dopisz na górze `ACL_PBR_GUEST_EGRESS` jawne reguły `deny` dla wszystkich podsieci kampusowych/DC (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) albo przejdź na `set ip default next-hop`, tam gdzie jest wspierane.'
          ]
        },
        {
          symptom:
            'Nałożenie złożonej polityki PBR na rdzeniu Catalyst 9500 wywołuje `%FMANRP_PBR-3-UNSUPPORTED_RMAP` i albo odrzuca politykę, albo obciąża CPU przełącznika przez ruch programowy',
          causes: [
            '`route-map` wykorzystywało funkcje właściwe wyłącznie dla QFP (`recursive`, złożone `verify-availability`, nieobsługiwane kryteria `match`) albo aktywny szablon `sdm prefer` przydzielił zero wpisów PBR TCAM.'
          ],
          resolution: [
            'Sprawdź `show sdm prefer` i `show logging | include FMANRP_PBR|TCAM`.',
            'Ustaw `sdm prefer nat` lub `sdm prefer custom acl` (`pbr <entries>`) z zaplanowanym restartem, uprość `route-map` do bezpośrednio podłączonych next-hopów albo przenieś złożony IP SLA PBR na router Catalyst 8300.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zamiana klauzuli `route-map` z `set ip next-hop` na `set ip default next-hop` chroni przed wewnętrzną awarią kampusu nawet wtedy, gdy inżynier zapomni wpisać wszystkie wewnętrzne podsieci do ACL PBR?',
          a: '`set ip next-hop` działa przed standardową tablicą routingu (`show ip route`), przechwytując pakiety do wewnętrznych sieci podłączonych, OSPF czy BGP na wymuszony next-hop. `set ip default next-hop` uruchamia się WYŁĄCZNIE wtedy, gdy router nie ma żadnej jawnej trasy niedomyślnej (`0.0.0.0/0` pominięte) w swoim RIB — pozwalając podsieciom lokalnym kierować się normalnie przy jednoczesnym sterowaniu ruchem internetowym.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie ograniczenia sprzętowe i TCAM zaskakują inżynierów przenoszących szablony PBR `route-map` z Catalyst 8300 wprost na przełączniki Catalyst 9500?',
          a: 'Przełączniki Catalyst 9500 UADP korzystają ze sztywnych bloków TCAM dzielonych przez `sdm prefer` (`sdm prefer nat` lub `sdm prefer custom acl` z wymogiem restartu, wspólna pula `2K–16K` z NAT oraz zakaz łączenia PBR+NAT na jednym interfejsie). Ponadto sprzętowy PBR na UADP wymusza zazwyczaj bezpośrednio podpięty next-hop i zgłasza `%FMANRP_PBR-3-UNSUPPORTED_RMAP` dla funkcji QFP takich jak `set ip next-hop recursive` czy złożone śledzenie `IP SLA`.',
          difficulty: 'Principal'
        },
        {
          q: 'Gdy sam router generuje pakiety RADIUS lub SNMP ze swojego Loopbacka przez interfejs z `ip policy route-map`, dlaczego licznik dopasowań w `show route-map` pozostaje zerowy?',
          a: 'Interfejsowe `ip policy route-map` przechwytuje wyłącznie **pakiety tranzytowe** wchodzące przez ten fizyczny/logiczny interfejs. Ruch płaszczyzny sterowania generowany przez własne CPU routera (`IOSd`) omija polityki interfejsowe PBR, chyba że zostanie objęty globalnym `ip local policy route-map <name>`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego samo `set ip next-hop 198.51.100.1` bez `verify-availability` jest ryzykowne przy kierowaniu gościnnego Wi-Fi na bramę ISP podłączoną przez konwerter mediów lub przełącznik L2?',
          a: 'Bez weryfikacji osiągalności `IP SLA` (`verify-availability ... track <id>`) IOS-XE sprawdza jedynie stan `up/up` lokalnego portu oraz obecność wpisu ARP dla `198.51.100.1`. Jeśli łącze operatora padnie za przełącznikiem L2 przy podniesionym porcie lokalnym, PBR bezterminowo wrzuca 100% ruchu gości w czarną dziurę zamiast przełączyć na łącze zapasowe.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie `set ip next-hop` vs `default next-hop`, IP SLA Fallback oraz audyt SDM TCAM',
        objectives: [
          'Zaobserwować przechwytywanie ruchu wewnętrznego przy `set ip next-hop` wobec zachowania go pod `set ip default next-hop`.',
          'Przetestować automatyczne przełączanie PBR przez `IP SLA` (`track 101` Down -> `seq 20`) i sprawdzić pojemność `show sdm prefer` na Catalyst 9500.'
        ],
        steps: [
          'Skonfiguruj `RM_PBR_GUEST` na testowym Catalyst 8300 z `set ip next-hop` i `permit any`, zaobserwuj przechwycenie wewnętrznych podsieci OSPF, a potem dodaj jawne `deny` dla RFC 1918.',
          'Podepnij `track 101` (`ip sla 101`) do `verify-availability` seq 10, zablokuj ICMP do `198.51.100.1`, aby `track 101` spadł do Down, i potwierdź przełączenie na seq 20 (`203.0.113.1`).',
          'Uruchom `show sdm prefer` na laboratoryjnym Catalyst 9500, weryfikując dostępne `PBR/NAT ACEs` przed włączeniem sprzętowego PBR.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 12. rt-vrf-lite-isolation-leaking
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-vrf-lite-isolation-leaking',
    {
      title: 'Корпоративна сегментація VRF-Lite, зшивання GRE/802.1Q VRF та контрольований витік маршрутів до спільних сервісів',
      designBrief:
        'Побудуйте багатоорендну корпоративну ізоляцію без повноцінного ядра MPLS за допомогою VRF-Lite (`vrf definition`), наскрізних 802.1Q/GRE front-door VRF і жорстко фільтрованого витоку Route-Target `import map` до спільних сервісів без ризику міжорендного обходу.',
      overview:
        'VRF-Lite віртуалізує таблиці L3-маршрутизації та екземпляри пересилання на комутаторах Catalyst 9300/9500/9600 і маршрутизаторах Catalyst 8300 без розгортання MPLS LDP чи магістралей MP-BGP. Закріплюючи окремі `vrf definition` за кожною зоною (Corporate, OT/IoT, Guest, PCI) і продовжуючи їх покроково крізь транки `802.1Q` або GRE-тунелі з `tunnel vrf`, підприємства досягають чіткої маршрутної ізоляції — але помилкові схеми доступу до спільних сервісів (наприклад, статичні скорочення `ip route vrf ... global` або невідфільтровані `route-target import`) нерідко відкривають прямий обхід периметрових файрволів або ламають орендарів із перехресними IP-адресами.',
      keyConcepts: [
        {
          term: 'vrf definition (Multi-AF) проти застарілого ip vrf',
          detail:
            'Сучасний IOS-XE вимагає `vrf definition <NAME>` із явними блоками `address-family ipv4` та `address-family ipv6` (плюс `rd` при використанні локального витоку BGP), замінюючи застарілий лише IPv4 `ip vrf`. Прив’язка інтерфейсу до VRF (`vrf forwarding <NAME>`) миттєво **витирає його чинні IPv4/IPv6 адреси** — завжди повертайте IP-конфігурацію в тому ж коміті чи блоці.'
        },
        {
          term: 'По-VRF сабінтерфейси 802.1Q проти GRE Front-Door VRF (`tunnel vrf`)',
          detail:
            'У межах кампусу кожен VRF прив’язується до окремого SVI VLAN або маршрутизованого сабінтерфейсу `802.1Q` (`encapsulation dot1Q`). Поверх спільного IP-андерлею, де неможливо протягнути окремі VLAN L2 крізь L3-хопи, команда `tunnel vrf <UNDERLAY>` відокремлює зовнішню таблицю транспорту GRE/IPSec від `vrf forwarding <TENANT>` на `Tunnel` — усуваючи рекурсивні петлі.'
        },
        {
          term: 'Керований локальний витік маршрутів через MP-BGP RD/RT + import map',
          detail:
            'Замість зовнішніх перемичок або крихких статичних витоків у `global`, задання `rd <ASN>:<N>`, `route-target export/import` і `import map <ROUTE-MAP>` під `vrf definition` використовує локальну редистрибуцію в MP-BGP RIB (`address-family ipv4 vrf`) для точкового передавання виключно потрібних `/32` спільних сервісів (DNS/ISE/NTP) між `VRF_SHARED` і клієнтськими VRF без жодних зовнішніх кабелів.'
        },
        {
          term: 'Пастки статичного витоку Global-to-VRF (ip route vrf ... global)',
          detail:
            'Застосування `ip route vrf GUEST 10.10.5.10 255.255.255.255 10.1.1.2 global` (плюс зворотний статик `ip route 172.25.0.0 ... Vlan250` з global) оминає інспекцію файрвола без спеціального завертання, повністю відмовляє, якщо два клієнтські VRF мають однаковий RFC 1918 простір (`192.168.10.0/24`), і позбавлене динамічного перемикання.'
        },
        {
          term: 'Запобігання міжорендному транзиту через Shared-Services VRF',
          detail:
            'Якщо `VRF_CORP` і `VRF_OT` імпортують `VRF_SHARED` (`RT 65100:999`), прослідкуйте, щоб `VRF_SHARED` НЕ реекспортував маршрути `VRF_CORP` із міткою `RT 65100:999` і не пропускав прямий транзит — інакше `VRF_OT` дістанеться до `VRF_CORP` безпосередньо всередині ASIC комутатора, повністю оминаючи корпоративний NGFW.'
        }
      ],
      architectureDetails: [
        'Передумови: зафіксуйте однозначну таблицю відповідності VRF-до-VLAN/сабінтерфейсів на всіх вузлах розподілу та ядра, підтвердьте унікальність адресних блоків орендарів скрізь, де планується локальний витік спільних сервісів, і тримайте спільні сервіси у виділеному `VRF_SHARED` (або DMZ файрвола) замість злиття з таблицею керування `global`.',
        'Обмеження платформи: Catalyst 9300 Network Advantage підтримує до `256` VRF (`1K` на Catalyst 9500/9600, `4K` на Catalyst 8300/8500 залежно від DRAM/SDM; Catalyst 9200 Network Essentials обмежений `1` користувацьким VRF + Mgmt-vrf, `4` на C9200 Advantage). Крім того, `vrf forwarding` на SVI Catalyst 9000 миттєво видаляє IP-адреси — ніколи не вводьте `vrf forwarding` віддалено поверх SVI, через який тримається ваша SSH-сесія!',
        'Попередження про операційний ризик: застосування `vrf forwarding` на активному SVI миттєво обриває SSH/HTTPS/BGP керування, оскільки IOS-XE очищає `ip address` інтерфейсу! Так само налаштування локального витоку всередині ядерного комутатора між `VRF_PCI` та `VRF_CORP` через `route-target` обходить усю інспекцію файрвола — кожна чутлива між-VRF межа ЗОБОВ’ЯЗАНА проходити крізь NGFW через `802.1Q` транк.',
        'Детермінований відкат: збережіть копії `show running-config vrf` і `show ip route vrf *` до змін. Якщо локальний витік RT створив небажаний міжорендний маршрут, зніміть `route-target import` / `import map` у `vrf definition` (`безперебійно`) або відновіть `vrf forwarding` разом з IP-адресою атомарно через `configure replace flash:pre_vrf.cfg force`.'
      ],
      cliTitles: [
        'Оголошення VRF-Lite, Front-Door GRE-тунель та фільтрований витік MP-BGP до спільних сервісів',
        'Аудит таблиць VRF-Lite, витоку префіксів та Tunnel VRF зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show vrf detail VRF_CORP` підтверджує фільтр `Import route-map: RM_ALLOW_SHARED_ONLY` на `RT:65100:999`, а `show ip route vrf VRF_CORP 10.250.5.10` засвідчує точний `/32` між-VRF витік (`via Loopback999 (VRF_SHARED)`) без витоку інших підмереж `VRF_SHARED` чи інших орендарів.',
      comparisonTable: {
        title: 'Шаблони міжорендної взаємодії та витоку VRF-Lite',
        headers: ['Шаблон', 'Рівень ізоляції', 'Безпечний для перехресних IP?', 'Найкраще застосування'],
        rows: [
          ['802.1Q / SVI VRF-Lite крізь NGFW', 'Найвищий (stateful L7-інспекція)', 'Так (разом із NAT на NGFW)', 'Межі політик PCI / OT / Guest проти Corp'],
          ['`tunnel vrf` Front-Door GRE', 'Високий (ізольовані L3-площини керування)', 'Так (окремий VRF на тунель)', 'Продовження VRF-Lite поверх не-MPLS IP WAN'],
          ['Локальний MP-BGP `RD/RT` + `import map`', 'Середній (stateless ASIC-маршрутизація)', 'Ні (потребує унікальних CIDR)', 'Швидкісний доступ до спільних `/32` DNS/NTP/ISE'],
          ['Статичний `ip route vrf ... global`', 'Низький (ручний, крихке резервування)', 'Ні (ламається на перетині)', 'Лише тимчасові міграційні перемички']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після введення `vrf forwarding VRF_CORP` на `Vlan100` користувачі у VLAN 100 повністю втрачають шлюз за замовчуванням і SSH-сесія до комутатора обривається',
          causes: [
            'IOS-XE автоматично видаляє `ip address` та `ipv6 address` із будь-якого інтерфейсу в момент призначення або зміни `vrf forwarding`, запобігаючи випадковому витоку трафіку в чужий VRF.'
          ],
          resolution: [
            'Негайно повторно застосуйте `ip address <gateway> <mask>` (і `ip helper-address`, якщо DHCP relay працює через інший VRF/global) через консоль або пакетний `configure replace`.'
          ]
        },
        {
          symptom:
            'GRE `Tunnel10` із `vrf forwarding VRF_CORP` безперервно флепує (`%TUN-5-RECURDOWN: Tunnel10 temporarily disabled due to recursive routing`)',
          causes: [
            'Не вказано `tunnel vrf <UNDERLAY>`, тому IOS-XE намагається розв’язати `tunnel destination` усередині `VRF_CORP` замість зовнішнього транспортного VRF — і щойно крізь `Tunnel10` з’являється маршрут до його власної мети, рекурсивна маршрутизація вимикає тунель.'
          ],
          resolution: [
            'Додайте `tunnel vrf VRF_UNDERLAY` (або переконайтеся, що `tunnel destination` доступний виключно через глобальну/андерлейну таблицю, а не через сам `Tunnel10`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому IOS-XE автоматично видаляє налаштовані IP-адреси при застосуванні `vrf forwarding <NAME>` на SVI і як `configure replace` захищає віддаленого інженера під час міграцій VRF-Lite?',
          a: 'Видалення IP-адреси не дає поточному трафіку інтерфейсу тимчасово потрапити в іншу таблицю маршрутизації чи конфліктні підмережі в мить зміни VRF. Інтерактивний ввід `vrf forwarding` по SSH обриває сесію ще до того, як ви встигнете вставити `ip address` назад; підготовка повного блоку VRF + IP у файлі й застосування через `configure replace` (або робота через консоль / OOB `Mgmt-vrf`) виконує перемикання атомарно.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому локальний витік MP-BGP `RD/RT` із `import map` архітектурно перевершує `ip route vrf ... global`, і коли необхідно все одно відхилити локальний витік на комутаторі на користь NGFW?',
          a: 'Локальний витік MP-BGP залишається суворо в іменованих VRF без забруднення глобальної таблиці керування комутатора, підтримує динамічну конвергенцію та гранулярний `import map`. Проте локальний витік пересилає пакети напряму в апаратних ASIC UADP без stateful-інспекції — тому міжзонові межі довіри (`Guest -> Corp`, `Corp -> OT/PCI`) МУСЯТЬ проходити крізь зовнішній файрвол через сабінтерфейси `802.1Q`.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть точну роль `tunnel vrf` на GRE-інтерфейсі `Tunnel`, що несе `vrf forwarding VRF_CORP` крізь багатокрокову WAN.',
          a: 'На VRF-Lite GRE-тунелі `vrf forwarding VRF_CORP` прив’язує **внутрішній** клієнтський IP і динамічний протокол маршрутизації (`OSPF`/`EIGRP`/`BGP`) до `VRF_CORP`, тоді як `tunnel vrf VRF_UNDERLAY` прив’язує пошук маршруту для **зовнішніх** адрес `tunnel source` і `tunnel destination` до андерлейного VRF. Без `tunnel vrf` зовнішні пакети шукатимуться в `VRF_CORP`, що зриває зв’язність або викликає `%TUN-5-RECURDOWN`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як імпортування `RT 65100:999` (`VRF_SHARED`) одночасно в `VRF_CORP` і `VRF_IOT` здатне випадково відкрити прямий обхідний місток між двома орендарями через `VRF_SHARED`?',
          a: 'Якщо `VRF_SHARED` імпортує маршрути від ОБОХ (`VRF_CORP` і `VRF_IOT`) і при цьому політика експорту `VRF_SHARED` (або широкий `route-target export 65100:999`) випускає ці вивчені клієнтські маршрути далі, трафік зможе пройти транзитом через `VRF_SHARED`. Завжди обмежуйте `VRF_SHARED` суворим `import map` + `/32` `export map`, щоб мітку `RT 65100:999` несли виключно IP спільних сервісів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Витік VRF-Lite Shared-Services з `import map` і Front-Door GRE `tunnel vrf`',
        objectives: [
          'Повністю ізолювати `VRF_CORP` та `VRF_IOT`, вибірково відкривши лише `10.250.5.10/32` із `VRF_SHARED`.',
          'Переконатися, що `tunnel vrf` усуває `%TUN-5-RECURDOWN` при тунелюванні `VRF_CORP` поверх `VRF_UNDERLAY`.'
        ],
        steps: [
          'Налаштуйте `VRF_CORP`, `VRF_IOT` і `VRF_SHARED` з унікальними `rd` на лабораторному Catalyst 9500/8300 та перевірте нульову зв’язність між VRF.',
          'Додайте MP-BGP `address-family ipv4 vrf` + `import map RM_ALLOW_SHARED_ONLY` лише для `10.250.5.10/32` (`VRF_SHARED`), довівши недосяжність `10.250.5.99/32` із `VRF_CORP`.',
          'Підніміть `Tunnel10` у `VRF_CORP` із `tunnel vrf VRF_UNDERLAY` і підтвердьте стабільність GRE-тунелю крізь два маршрутизатори андерлею.'
        ]
      }
    },
    {
      title: 'Korporacyjna segmentacja VRF-Lite, zszywanie GRE/802.1Q VRF i kontrolowany wyciek tras do usług wspólnych',
      designBrief:
        'Projektuj wielodostępną izolację korporacyjną bez pełnego rdzenia MPLS za pomocą VRF-Lite (`vrf definition`), łączenia 802.1Q/GRE front-door VRF oraz rygorystycznego wycieku Route-Target `import map` bez ryzyka obejścia między najemcami.',
      overview:
        'VRF-Lite wirtualizuje tablice routingu L3 oraz instancje przekazywania na przełącznikach Catalyst 9300/9500/9600 i routerach Catalyst 8300 bez wdrażania szkieletów MPLS LDP czy MP-BGP. Przypisując dedykowane `vrf definition` poszczególnym strefom (Corporate, OT/IoT, Guest, PCI) i przedłużając je krok po kroku po trunkach `802.1Q` lub tunelach GRE z `tunnel vrf`, firmy zyskują czystą izolację routingu — lecz błędne skróty wycieków do usług wspólnych (jak statyczne `ip route vrf ... global` czy niefiltrowane `route-target import`) często omijają zapory brzegowe albo psują się na nakładających się adresach IP.',
      keyConcepts: [
        {
          term: 'vrf definition (Multi-AF) vs przestarzałe ip vrf',
          detail:
            'Nowoczesny IOS-XE wymaga `vrf definition <NAME>` z jawnymi blokami `address-family ipv4` oraz `address-family ipv6` (oraz `rd` przy lokalnym wycieku BGP), zastępując wyłącznie IPv4 `ip vrf`. Przypisanie interfejsu do VRF (`vrf forwarding <NAME>`) natychmiast **usuwa jego obecne adresy IPv4/IPv6** — zawsze przywracaj adresację IP w tej samej zmianie.'
        },
        {
          term: 'Podinterfejsy 802.1Q per VRF vs GRE Front-Door VRF (`tunnel vrf`)',
          detail:
            'W kampusie każdy VRF mapuje się na dedykowany SVI VLAN lub routowany podinterfejs `802.1Q` (`encapsulation dot1Q`). W poprzek współdzielonej sieci IP, gdzie nie można przeciągnąć osobnych VLAN-ów L2 przez skoki L3, `tunnel vrf <UNDERLAY>` oddziela zewnętrzną tablicę transportową GRE/IPSec od `vrf forwarding <TENANT>` na interfejsie `Tunnel` — eliminując pętle rekurencyjne.'
        },
        {
          term: 'Kontrolowany lokalny wyciek tras przez MP-BGP RD/RT + import map',
          detail:
            'Zamiast zewnętrznych połączeń zwrotnych lub kruchych wycieków `global`, ustawienie `rd <ASN>:<N>`, `route-target export/import` i `import map <ROUTE-MAP>` w `vrf definition` wykorzystuje lokalną redystrybucję MP-BGP RIB (`address-family ipv4 vrf`) do wpuszczenia ściśle określonych `/32` usług wspólnych (DNS/ISE/NTP) między `VRF_SHARED` a VRF-ami najemców bez zewnętrznych kabli.'
        },
        {
          term: 'Pułapki statycznego wycieku Global-to-VRF (ip route vrf ... global)',
          detail:
            'Użycie `ip route vrf GUEST 10.10.5.10 255.255.255.255 10.1.1.2 global` (plus statycznej trasy powrotnej `ip route 172.25.0.0 ... Vlan250` z global) omija inspekcję firewalla bez wymuszonego zawrócenia, zawodzi całkowicie przy nakładającej się przestrzeni RFC 1918 (`192.168.10.0/24`) w kilku VRF i nie ma dynamicznego przełączania.'
        },
        {
          term: 'Ochrona przed tranzytem między najemcami przez Shared-Services VRF',
          detail:
            'Jeśli zarówno `VRF_CORP`, jak i `VRF_OT` importują `VRF_SHARED` (`RT 65100:999`), dopilnuj, aby `VRF_SHARED` NIE reeksportował tras `VRF_CORP` z tagiem `RT 65100:999` ani nie kierował ruchu dalej — w przeciwnym razie `VRF_OT` dotrze do `VRF_CORP` bezpośrednio wewnątrz układu ASIC przełącznika z pominięciem zapory NGFW.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: udokumentuj jednoznaczną mapę przypisań VRF-do-VLAN/podinterfejsu na wszystkich węzłach dystrybucji i rdzenia, potwierdź rozłączność bloków adresowych najemców wszędzie tam, gdzie planowany jest lokalny wyciek usług wspólnych, i trzymaj usługi wspólne w dedykowanym `VRF_SHARED` (lub DMZ zapory) zamiast mieszać je z tabelą zarządzania `global`.',
        'Ograniczenia platformy: Catalyst 9300 Network Advantage obsługuje do `256` VRF (`1K` na Catalyst 9500/9600, `4K` na Catalyst 8300/8500 zależnie od DRAM/SDM; Catalyst 9200 Network Essentials pozwala najwyżej na `1` VRF użytkownika + Mgmt-vrf, `4` na C9200 Advantage). Ponadto `vrf forwarding` na SVI Catalyst 9000 natychmiast czyści adres IP — nigdy nie wpisuj `vrf forwarding` zdalnie na SVI obsługującym bieżącą sesję SSH!',
        'Ostrzeżenie o ryzyku operacyjnym: wpisanie `vrf forwarding` na aktywnym SVI natychmiast zrywa połączenia SSH/HTTPS/BGP, ponieważ IOS-XE usuwa `ip address` z interfejsu! Podobnie włączenie lokalnego wycieku wewnątrz przełącznika rdzeniowego między `VRF_PCI` a `VRF_CORP` za pomocą `route-target` całkowicie omija zaporę — każda granica bezpieczeństwa między VRF MUSI przechodzić przez NGFW po trunku `802.1Q`.',
        'Deterministyczny rollback: zapisz kopie `show running-config vrf` i `show ip route vrf *` przed zmianami. Jeśli lokalny wyciek RT otworzy niepożądane przejście między VRF, usuń `route-target import` / `import map` z `vrf definition` (`bezprzerwowo`) lub przywróć `vrf forwarding` wraz z adresacją IP atomowo przez `configure replace flash:pre_vrf.cfg force`.'
      ],
      cliTitles: [
        'Definicja VRF-Lite, tunel GRE Front-Door oraz filtrowany wyciek MP-BGP do usług wspólnych',
        'Audyt tablic VRF-Lite, wycieku prefiksów i Tunnel VRF z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show vrf detail VRF_CORP` potwierdza filtr `Import route-map: RM_ALLOW_SHARED_ONLY` na `RT:65100:999`, a `show ip route vrf VRF_CORP 10.250.5.10` weryfikuje czysty wyciek `/32` między VRF (`via Loopback999 (VRF_SHARED)`) bez wycieku pozostałych podsieci `VRF_SHARED` ani innych najemców.',
      comparisonTable: {
        title: 'Wzorce komunikacji i wycieku tras w VRF-Lite',
        headers: ['Wzorzec', 'Siła izolacji', 'Bezpieczny przy nakładających się IP?', 'Najlepsze zastosowanie'],
        rows: [
          ['802.1Q / SVI VRF-Lite przez NGFW', 'Najwyższa (inspekcja L7 stateful)', 'Tak (z NAT na NGFW)', 'Granice polityk PCI / OT / Guest wobec Corp'],
          ['`tunnel vrf` Front-Door GRE', 'Wysoka (izolowane płaszczyzny sterowania L3)', 'Tak (osobny VRF na tunel)', 'Rozszerzanie VRF-Lite przez sieci WAN bez MPLS'],
          ['Lokalny MP-BGP `RD/RT` + `import map`', 'Średnia (bezstanowe przełączanie ASIC)', 'Nie (wymaga unikalnych CIDR)', 'Wydajny dostęp do wspólnych `/32` DNS/NTP/ISE'],
          ['Statyczny `ip route vrf ... global`', 'Niska (ręczny, kruchy failover)', 'Nie (zawodzi przy kolizji IP)', 'Wyłącznie tymczasowe obejścia migracyjne']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po wpisaniu `vrf forwarding VRF_CORP` na `Vlan100` użytkownicy w VLAN 100 tracą bramę domyślną, a sesja SSH do przełącznika zostaje zerwana',
          causes: [
            'IOS-XE automatycznie usuwa `ip address` i `ipv6 address` z interfejsu w chwili przypisania lub zmiany `vrf forwarding`, aby zapobiec przypadkowemu wyciekowi pakietów do niewłaściwego VRF.'
          ],
          resolution: [
            'Natychmiast przywróć `ip address <gateway> <mask>` (oraz `ip helper-address`, gdy przekaźnik DHCP kieruje do innego VRF/global) z konsoli lub wsadowym `configure replace`.'
          ]
        },
        {
          symptom:
            'Interfejs GRE `Tunnel10` z `vrf forwarding VRF_CORP` ciągle się wyłącza (`%TUN-5-RECURDOWN: Tunnel10 temporarily disabled due to recursive routing`)',
          causes: [
            'Pominięto `tunnel vrf <UNDERLAY>`, przez co IOS-XE próbuje rozwiązywać `tunnel destination` w `VRF_CORP` zamiast zewnętrznego VRF transportowego — a gdy trasa do celu tunelu pojawi się przez sam `Tunnel10`, rekurencja wyłącza tunel.'
          ],
          resolution: [
            'Dodaj `tunnel vrf VRF_UNDERLAY` (lub upewnij się, że `tunnel destination` rozwiązuje się wyłącznie w tablicy globalnej/podkładowej poza samym `Tunnel10`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego IOS-XE automatycznie kasuje skonfigurowane adresy IP przy wpisaniu `vrf forwarding <NAME>` na SVI i jak `configure replace` chroni zdalnego inżyniera podczas migracji VRF-Lite?',
          a: 'Skasowanie adresu IP zapobiega przejściowemu kierowaniu ruchu interfejsu do niewłaściwego VRF lub kolidujących podsieci w momencie zmiany kontekstu. Interaktywne wpisanie `vrf forwarding` po SSH zrywa sesję, zanim zdążysz wkleić `ip address`; przygotowanie całego bloku VRF + IP w pliku i wgranie przez `configure replace` (albo praca przez konsolę / OOB `Mgmt-vrf`) wykonuje zmianę atomowo.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego lokalny wyciek MP-BGP `RD/RT` z `import map` jest strukturalnie lepszy od `ip route vrf ... global` — i kiedy mimo to trzeba bezwzględnie odrzucić lokalny wyciek na przełączniku na rzecz NGFW?',
          a: 'Lokalny wyciek MP-BGP zamyka się czysto w nazwanych VRF bez zaśmiecania globalnej tablicy zarządzania, zachowuje dynamikę protokołu i precyzyjny `import map`. Ponieważ jednak przekazuje ruch bezpośrednio w układach ASIC UADP bez stanowej inspekcji, strefy bezpieczeństwa (`Guest -> Corp`, `Corp -> OT/PCI`) MUSZĄ zawsze przechodzić przez zewnętrzny firewall po podinterfejsach `802.1Q`.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij dokładną rolę `tunnel vrf` na interfejsie GRE `Tunnel` przenoszącym `vrf forwarding VRF_CORP` przez wieloskokową sieć WAN.',
          a: 'Na tunelu VRF-Lite GRE klauzula `vrf forwarding VRF_CORP` wiąże **wewnętrzny** adres IP pasażera i dynamiczny protokół routingu (`OSPF`/`EIGRP`/`BGP`) z `VRF_CORP`, natomiast `tunnel vrf VRF_UNDERLAY` przypisuje **zewnętrzne** wyszukiwanie dla `tunnel source` i `tunnel destination` do VRF podkładu. Bez `tunnel vrf` pakiety zewnętrzne szukają drogi w `VRF_CORP`, powodując brak osiągalności lub `%TUN-5-RECURDOWN`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób zaimportowanie `RT 65100:999` (`VRF_SHARED`) równocześnie do `VRF_CORP` i `VRF_IOT` może przypadkowo otworzyć obejście między dwoma najemcami przez `VRF_SHARED`?',
          a: 'Jeśli `VRF_SHARED` importuje trasy z OBU (`VRF_CORP` i `VRF_IOT`) i zarazem pozwala polityce eksportu `VRF_SHARED` (np. szerokiemu `route-target export 65100:999`) przekazywać nauczone trasy najemców dalej, ruch może przejść tranzytem przez `VRF_SHARED`. Zawsze stosuj na `VRF_SHARED` ścisłe `import map` + `/32` `export map`, aby `RT 65100:999` niosło wyłącznie adresy usług wspólnych.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wyciek VRF-Lite Shared-Services z `import map` oraz GRE Front-Door `tunnel vrf`',
        objectives: [
          'Całkowicie odizolować `VRF_CORP` i `VRF_IOT`, wpuszczając selektywnie jedynie `10.250.5.10/32` z `VRF_SHARED`.',
          'Potwierdzić, że `tunnel vrf` eliminuje `%TUN-5-RECURDOWN` przy tunelowaniu `VRF_CORP` ponad `VRF_UNDERLAY`.'
        ],
        steps: [
          'Skonfiguruj `VRF_CORP`, `VRF_IOT` i `VRF_SHARED` z unikalnymi `rd` na laboratoryjnym Catalyst 9500/8300 i zweryfikuj całkowity brak łączności między VRF.',
          'Dodaj MP-BGP `address-family ipv4 vrf` + `import map RM_ALLOW_SHARED_ONLY` dopuszczający wyłącznie `10.250.5.10/32` (`VRF_SHARED`) i udowodnij nieosiągalność `10.250.5.99/32` z `VRF_CORP`.',
          'Zestaw `Tunnel10` w `VRF_CORP` z `tunnel vrf VRF_UNDERLAY` i potwierdź poprawne działanie tunelu GRE przez dwa routery sieci podkładowej.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 13. rt-mpls-ldp-label-forwarding
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mpls-ldp-label-forwarding',
    {
      title: 'Площини даних і керування MPLS: сесія та розподіл міток LDP, PHP (implicit-null) і комутація за мітками LFIB',
      designBrief:
        'Опануйте внутрішню механіку комутації за мітками MPLS — виявлення LDP по UDP/646 і сесії транспорту TCP/646, програмування LIB проти LFIB, Penultimate Hop Popping (implicit-null проти explicit-null) та синхронізацію LDP-IGP проти тихих чорних дір ядра.',
      overview:
        'Multiprotocol Label Switching (MPLS) дозволяє ядерним маршрутизаторам (`P`) без BGP комутувати трафік багатоорендних L3VPN чи L2VPN виключно за фіксованими 32-бітними мітками (`4 байти`: 20-бітна мітка, 3 біти Traffic Class/EXP QoS, 1 біт Bottom-of-Stack `S` та 8 бітів TTL) замість аналізу внутрішніх IP-заголовків клієнта. Хоча Label Distribution Protocol (LDP) автоматизує розподіл міток поверх OSPF або IS-IS, асиметрична досяжність `/32` Loopback, відсутній шлях до Transport IP LDP, вимкнена `mpls ldp sync` після відновлення лінка чи занижений MPLS MTU (`1508+` байтів) регулярно спричиняють фатальні тихі чорні діри при зовні здоровому `show ip route`.',
      keyConcepts: [
        {
          term: 'Виявлення LDP (UDP/646) проти сесії (TCP/646) і Transport IP',
          detail:
            'Маршрутизатори MPLS знаходять сусідів за допомогою multicast-повідомлень Hello по `UDP/646` (`224.0.0.2`), що несуть **LDP Router ID / Transport IP** (типово найвищий Loopback IP). Сама сесія LDP будується по **TCP/646** між цими двома Transport IP — якщо `Loopback0` узагальнений (`!= /32`), відфільтрований чи відсутній в IGP, Hello фіксуються (`Discovery Sources`), але сесія TCP зависає в `Non-Existent`!'
        },
        {
          term: 'Розділення таблиць RIB, LIB, FIB та LFIB',
          detail:
            'Кожен LSR виділяє локальну мітку для IGP FEC (зазвичай лише `Loopback0 /32` через `mpls ldp label allocate global host-routes` для економії пам’яті) і розсилає прив’язки в режимі Downstream Unsolicited до **LIB** (`show mpls ldp bindings`). У апаратний **LFIB** (`show mpls forwarding-table`) і **FIB** потрапляє виключно мітка, прив’язана до найкращого next-hop IGP (`push` на вхідному PE, `swap` на P, `pop` на передостанньому P).'
        },
        {
          term: 'Penultimate Hop Popping (PHP: implicit-null 3 проти explicit-null 0)',
          detail:
            'Щоб позбавити вихідний PE необхідності робити **подвійний** пошук (спочатку зняти зовнішню транспортну мітку в LFIB, а потім шукати внутрішню мітку VPN або IP-заголовок), вихідний PE анонсує сусіду `P` спеціальну зарезервовану мітку **`3` (`implicit-null` / `Pop Label`)**. Передостанній `P` знімає зовнішню мітку завчасно, лишаючи вихідному PE лише внутрішню VPN-мітку. За потреби збереження бітів QoS DSCP/EXP до останнього хопа `mpls ldp explicit-null` анонсує мітку `0`.'
        },
        {
          term: 'Синхронізація LDP-IGP (mpls ldp sync) проти перехідних чорних дір',
          detail:
            'Після ремонту й підняття транку ядра OSPF/IS-IS сходиться за мілісекунди — РАНІШЕ, ніж `TCP/646` LDP встигає обмінятися мітками! Без `mpls ldp sync` (`Router(config-router)# mpls ldp sync`) маршрутизатори P повертають трафік на лінк і гублять пакети (`untagged` / брак запису LFIB), доки LDP не зійдеться. `mpls ldp sync` утримує максимальну метрику IGP (`65535` OSPF / `16777214` IS-IS) до завершення обміну LDP.'
        },
        {
          term: 'Накладні витрати MPLS MTU і стек міток',
          detail:
            'Звичайний L3VPN додає дві мітки (`8 байтів`: зовнішня Transport + внутрішня VPN) поверх 1500B IP-пакета (`1508B` L3 / `1522B+` Ethernet із тегом VLAN), а L2VPN чи TI-LFA можуть накладати 3–5 міток (`1520B+`). Завжди задавайте `mtu 9000` (або мінімум `1530+`) на всіх інтерфейсах ядра MPLS, щоб мічені кадри не фрагментувалися й не губилися.'
        }
      ],
      architectureDetails: [
        'Передумови: стандартизуйте `/32` адресацію `Loopback0` в OSPF/IS-IS без узагальнення (оскільки LDP прив’язує мітки суворо за точним збігом префікса й маски FEC!), задайте `mpls ldp router-id Loopback0 force`, увімкніть `mpls ldp autoconfig` разом із `mpls ldp sync` та узгодьте `mtu >= 1530` (оптимально `9000`) на всіх ядерних транках.',
        'Обмеження платформи: Catalyst 9500 (UADP 3.0 і C9500X Q200) та Catalyst 9600 підтримують апаратний MPLS LDP, L3VPN і `mpls ldp sync` за ліцензією Network Advantage (`b_1715_mpls_9500_cg.html`), тоді як комутатори доступу Catalyst 9200 і стандартні Catalyst 9300 НЕ є повноцінними ядерними LSR/PE платформами (перевіряйте Cisco Feature Navigator!). Catalyst 8300/8500 та ASR1K забезпечують глибші таблиці міток MPLS та маркування QoS/EXP.',
        'Попередження про операційний ризик: агрегація `/32` Loopback-адрес у `/24` всередині IGP ядра миттєво руйнує наскрізні MPLS LSP (`untagged` у `show mpls forwarding-table`) через суворе порівняння масок FEC у LDP — обриваючи L3VPN, поки звичайний IP ping до `/24` працює! Так само ввімкнення `mpls ldp sync` на лінку до не-MPLS файрвола назавжди залишає IGP-лінк заблокованим з `max-metric` (`65535`).',
        'Детермінований відкат: зберігайте анонси `Loopback0 /32` незмінними; якщо `mpls ldp sync` заморозив вартість лінка IGP через несправного LDP-піра, зніміть його через `no mpls ldp sync` (або `mpls ldp igp sync holddown <ms>`) чи відновіть конфігурацію через `configure replace`.'
      ],
      cliTitles: [
        'Захищене ядро MPLS LDP в IOS-XE, виділення міток лише під host-routes та OSPF LDP-IGP Sync',
        'Діагностика виявлення LDP, LIB/LFIB і PHP зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show mpls ldp neighbor` підтверджує активну `TCP/646` `Oper` сесію до `10.255.0.2:0`, а `show mpls forwarding-table` демонструє `Pop Label` (PHP `implicit-null` для суміжного `10.255.0.2/32`) разом із заміною мітки (`1005 -> 2019`) до `10.255.0.3/32`.',
      comparisonTable: {
        title: 'Таблиці MPLS LDP та механіка зарезервованих міток',
        headers: ['Компонент / Мітка', 'Власник у площині керування', 'Роль у пересиланні та ключовий збій'],
        rows: [
          ['`LIB` (`show mpls ldp bindings`)', 'Площина керування LDP', 'Зберігає ВСІ прив’язки міток від усіх сусідів LDP (не всі в роботі)'],
          ['`LFIB` (`show mpls forwarding-table`)', 'LDP + найкращий шлях IGP', 'Записана в ASIC/QFP; зіставляє вхідну мітку з дією swap/pop'],
          ['Мітка `3` (`implicit-null` / PHP)', 'Вихідний LSR -> передостанній P', 'Вмикає `Pop Label` за крок до мети, прибираючи подвійний пошук на PE'],
          ['Мітка `0` (`explicit-null`)', 'Опція `mpls ldp explicit-null`', 'Змушує передостанній P тримати мітку `0`, зберігаючи біти QoS `EXP` до PE'],
          ['`Untagged` / `No Label` у LFIB', 'Збій LDP/IGP або агрегація `/32`', 'Дочасно знімає мітки; фатальна чорна діра в BGP-free ядрах P']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show mpls ldp discovery` бачить сусіда `10.255.0.2` через `Hu1/0/49`, але `show mpls ldp neighbor` абсолютно порожній (`TCP/646` не переходить у `Oper`)',
          causes: [
            'LDP Transport IP (`10.255.0.2`) або відсутній у `show ip route`, або блокується ACL по `TCP/646`, або анонсується як `/24` замість `/32`.'
          ],
          resolution: [
            'Перевірте двонаправлену IP-зв’язність через `ping 10.255.0.2 source Loopback0` і перевірте ACL/`show ip ospf interface` щодо дропів `TCP/646`.',
            'Задайте `mpls ldp router-id Loopback0 force` і переконайтеся, що Loopback0 іде як `/32` (`ip ospf network point-to-point` на Loopback за потреби).'
          ]
        },
        {
          symptom:
            'Після відновлення оптики між `PE1` і `P1` `ping <remote-PE-loopback>` проходить миттєво, але клієнтський трафік L3VPN зникає на 10–15 секунд при кожному відновленні лінка',
          causes: [
            'OSPF/IS-IS перемкнувся на відновлений транк раніше, ніж піднялася `TCP/646` сесія LDP, залишивши LFIB на `P1` тимчасово в стані `No Label` / `Untagged`.'
          ],
          resolution: [
            'Увімкніть `mpls ldp sync` під `router ospf` / `router isis`, щоб IGP утримував максимальну метрику до завершення синхронізації міток LDP (`show mpls ldp igp sync`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show mpls ldp discovery` може показувати активного сусіда по `UDP/646`, тоді як `show mpls ldp neighbor` залишається порожнім і всі тунелі MPLS L3VPN не працюють?',
          a: 'LDP розділяє виявлення сусідів і транспорт сесії: маршрутизатори розсилають локальні `UDP/646` Hello (`224.0.0.2`) зі своїм `Transport Address` (типово найвищий Loopback), після чого встановлюють багатокрокову сесію `TCP/646` між цими Transport-адресами. Якщо `Loopback0` відсутній в IGP, відфільтрований або заблокований на `TCP/646`, `UDP/646` discovery працює, а `TCP/646` сесія сусідства ніколи не відкриється.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, що саме усуває Penultimate Hop Popping (PHP) `implicit-null` (мітка `3`) на вихідному PE — і навіщо провайдер може навмисно замінити його на `explicit-null` (мітка `0`)?',
          a: 'Без PHP вихідний PE отримує зовнішню транспортну мітку плюс внутрішню VPN-мітку, що вимагає першого пошуку LFIB для зняття транспортної мітки та другого пошуку для VPN-мітки (чи IP-заголовка). Анонс `implicit-null` (мітка `3`) наказує передостанньому P зняти транспортну мітку на крок раніше (`Pop Label`), економлячи вихідному PE зайвий пошук. Але зняття зовнішнього заголовка стирає його біти QoS `MPLS EXP` — тому для наскрізного QoS до вихідного PE вмикають `mpls ldp explicit-null` (мітка `0`).',
          difficulty: 'Principal'
        },
        {
          q: 'Чому узагальнення адрес Loopback `/32` у `/24` всередині IGP ядра MPLS миттєво ламає зв’язність MPLS L3VPN, тоді як звичайний `ping` між Loopback продовжує працювати?',
          a: 'MPLS LDP вимагає суворо точного збігу префікса й маски FEC: коли віддалений PE анонсує MP-BGP VPNv4 маршрут із `Next-Hop = 10.255.0.3`, CEF вхідного PE шукає точну прив’язку транспортної мітки для `10.255.0.3/32`. Якщо ABR узагальнює до `10.255.0.0/24`, LDP не знаходить відповідності `/32` проти `/24`, позначає LFIB як `Untagged` / `No Label`, і P-маршрутизатори без BGP відкидають немічений пакет.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `mpls ldp sync` захищає мічений трафік під час флепів каналів і яка єдина помилка конфігурації перетворює `mpls ldp sync` на постійну втрату пропускної здатності?',
          a: '`mpls ldp sync` утримує вартість інтерфейсу IGP на максимумі (`65535` в OSPF / `16777214` в IS-IS) після підняття порту, доки сесія `TCP/646` LDP не стане `Oper` і не обміняється мітками, тимчасово спрямовуючи трафік резервними MPLS-шляхами. Якщо ввімкнути її на інтерфейсі до не-MPLS пристрою (або вузла без `mpls ip`), LDP ніколи не синхронізується, і IGP триматиме здоровий транк заблокованим без `mpls ldp igp sync holddown` або інтерфейсного `no mpls ldp igp sync`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка сесії LDP TCP/646, дії LFIB PHP Pop і затримки LDP-IGP Sync',
        objectives: [
          'Простежити записи `Push`, `Swap` і `Pop Label` (`implicit-null`) у ланцюгу MPLS `PE1–P1–PE2`.',
          'Спостерігати чорну діру `Untagged` при узагальненні `Loopback0 /32` або збої LDP без `mpls ldp sync`.'
        ],
        steps: [
          'Побудуйте ланцюг із 3 маршрутизаторів OSPF `Area 0` + LDP (`PE1–P1–PE2`), задайте `mpls ldp label allocate global host-routes` і перегляньте `show mpls forwarding-table` на `PE1` (`Push`), `P1` (`Pop Label` до `PE2`) та `PE2`.',
          'Додайте `mpls ldp explicit-null` на `PE2` і простежте зміну LFIB на `P1` з `Pop Label` на вихідну мітку `0`.',
          'Увімкніть `mpls ldp sync` під OSPF, тимчасово заблокуйте `TCP/646` між `P1` і `PE2` та переконайтеся, що OSPF утримує метрику `65535` до відновлення `TCP/646`.'
        ]
      }
    },
    {
      title: 'Płaszczyzna danych i sterowania MPLS: sesja i przydział etykiet LDP, PHP (implicit-null) oraz przełączanie LFIB',
      designBrief:
        'Opanuj mechanikę przełączania etykiet MPLS — wykrywanie LDP po UDP/646 i sesje TCP/646, programowanie LIB vs LFIB, Penultimate Hop Popping (implicit-null vs explicit-null) oraz synchronizację LDP-IGP przeciw cichym czarnym dziurom rdzenia.',
      overview:
        'Multiprotocol Label Switching (MPLS) pozwala rdzeniowym routerom (`P`) wolnym od BGP przełączać ruch wielodostępnych sieci L3VPN lub L2VPN wyłącznie po stałych 32-bitowych etykietach (`4 bajty`: 20-bitowa etykieta, 3 bity Traffic Class/EXP QoS, 1 bit Bottom-of-Stack `S` i 8 bitów TTL) bez badania wewnętrznych nagłówków IP klienta. Choć Label Distribution Protocol (LDP) automatyzuje dystrybucję etykiet w sieci OSPF lub IS-IS, asymetryczna osiągalność `/32` Loopback, brak trasy do Transport IP LDP, wyłączone `mpls ldp sync` po podniesieniu łącza czy zbyt niskie MTU MPLS (`1508+` bajtów) wywołują ciche czarne dziury przy pozornie zdrowym `show ip route`.',
      keyConcepts: [
        {
          term: 'Odkrywanie LDP (UDP/646) vs zestawianie sesji (TCP/646) i Transport IP',
          detail:
            'Routery MPLS wykrywają sąsiadów przez multicastowe pakiety Hello po `UDP/646` (`224.0.0.2`) niosące **LDP Router ID / Transport IP** (domyślnie najwyższy Loopback IP). Sama sesja LDP zestawia się po **TCP/646** między dwoma Transport IP — jeśli `Loopback0` jest zsumaryzowany (`!= /32`), odfiltrowany lub brakuje go w IGP, odkrywanie działa (`Discovery Sources`), lecz sesja TCP tkwi w `Non-Existent`!'
        },
        {
          term: 'Rozdział tabel RIB, LIB, FIB oraz LFIB',
          detail:
            'Każdy LSR przydziela lokalną etykietę dla IGP FEC (zwykle tylko `Loopback0 /32` przez `mpls ldp label allocate global host-routes` dla oszczędności pamięci) i rozsyła powiązania w trybie Downstream Unsolicited do **LIB** (`show mpls ldp bindings`). Do sprzętowej tablicy **LFIB** (`show mpls forwarding-table`) i **FIB** trafia wyłącznie etykieta skojarzona z najlepszym next-hopem IGP (`push` na wejściowym PE, `swap` na P, `pop` na przedostatnim P).'
        },
        {
          term: 'Penultimate Hop Popping (PHP: implicit-null 3 vs explicit-null 0)',
          detail:
            'Aby wyjściowy PE nie musiał wykonywać **podwójnego** wyszukiwania (najpierw zdjęcie zewnętrznej etykiety transportowej w LFIB, a potem badanie wewnętrznej etykiety VPN lub nagłówka IP), wyjściowy PE ogłasza sąsiedniemu `P` zarezerwowaną etykietę **`3` (`implicit-null` / `Pop Label`)**. Przedostatni `P` zdejmuje etykietę transportową o jeden skok wcześniej. Jeśli bity QoS DSCP/EXP muszą przetrwać do ostatniego skoku, `mpls ldp explicit-null` ogłasza etykietę `0`.'
        },
        {
          term: 'Synchronizacja LDP-IGP (mpls ldp sync) przeciw przejściowym czarnym dziurom',
          detail:
            'Po naprawie i podniesieniu trunka rdzeniowego OSPF/IS-IS osiąga konwergencję w milisekundy — ZANIM sesja `TCP/646` LDP zdąży wymienić etykiety! Bez `mpls ldp sync` (`Router(config-router)# mpls ldp sync`) routery P kierują ruch na odzyskane łącze i gubią pakiety (`untagged` / brak wpisu LFIB) do momentu zbieżności LDP. `mpls ldp sync` utrzymuje maksymalny koszt IGP (`65535` OSPF / `16777214` IS-IS) aż do zakończenia wymiany etykiet.'
        },
        {
          term: 'Narzut MPLS MTU i stos etykiet',
          detail:
            'Standardowy L3VPN nakłada dwie etykiety (`8 bajtów`: zewnętrzna Transport + wewnętrzna VPN) na 1500B pakiet IP (`1508B` L3 / `1522B+` Ethernet z VLAN), a L2VPN lub TI-LFA potrafią dokładać 3–5 etykiet (`1520B+`). Zawsze konfiguruj `mtu 9000` (lub minimum `1530+`) na każdym łączu rdzeniowym MPLS, aby ramki z etykietami nie ulegały fragmentacji ani zrzutom.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: ustandaryzuj adresację `/32` `Loopback0` w OSPF/IS-IS bez sumaryzacji (ponieważ LDP wiąże etykiety wyłącznie przy ścisłym dopasowaniu prefiksu i maski FEC!), skonfiguruj `mpls ldp router-id Loopback0 force`, włącz `mpls ldp autoconfig` wraz z `mpls ldp sync` oraz zweryfikuj jednolite `mtu >= 1530` (optymalnie `9000`) na wszystkich trunkach rdzenia.',
        'Ograniczenia platformy: Catalyst 9500 (UADP 3.0 i C9500X Q200) oraz Catalyst 9600 obsługują sprzętowy MPLS LDP, L3VPN i `mpls ldp sync` w licencji Network Advantage (`b_1715_mpls_9500_cg.html`), podczas gdy przełączniki dostępowe Catalyst 9200 i bazowe Catalyst 9300 NIE pełnią roli pełnych rdzeniowych LSR/PE (weryfikuj w Cisco Feature Navigator!). Catalyst 8300/8500 i ASR1K skalują głębsze tablice etykiet MPLS i znakowanie QoS/EXP.',
        'Ostrzeżenie o ryzyku operacyjnym: zsumaryzowanie pętli `/32` do `/24` w IGP rdzenia natychmiast zrywa końcowe ścieżki MPLS LSP (`untagged` w `show mpls forwarding-table`) przez ścisłe dopasowanie FEC w LDP — odcinając L3VPN przy działającym zwykłym pingu IP do `/24`! Z kolei włączenie `mpls ldp sync` na łączu do zapory bez MPLS trwale utrzymuje zdrowe łącze IGP z kosztem `max-metric` (`65535`).',
        'Deterministyczny rollback: zachowaj niezmienione rozgłaszanie `Loopback0 /32`; jeśli `mpls ldp sync` trwale zablokuje koszt IGP przez uszkodzonego sąsiada LDP, wycofaj je komendą `no mpls ldp sync` (albo `mpls ldp igp sync holddown <ms>`) lub przywróć konfigurację przez `configure replace`.'
      ],
      cliTitles: [
        'Utwardzony rdzeń MPLS LDP w IOS-XE, alokacja etykiet host-routes oraz OSPF LDP-IGP Sync',
        'Audyt odkrywania LDP, LIB/LFIB i PHP z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show mpls ldp neighbor` potwierdza aktywną sesję `TCP/646` `Oper` z `10.255.0.2:0`, a `show mpls forwarding-table` potwierdza `Pop Label` (PHP `implicit-null` dla bezpośredniego `10.255.0.2/32`) oraz zamianę etykiet (`1005 -> 2019`) w kierunku `10.255.0.3/32`.',
      comparisonTable: {
        title: 'Tablice MPLS LDP i mechanika etykiet zarezerwowanych',
        headers: ['Komponent / Etykieta', 'Właściciel w płaszczyźnie sterowania', 'Rola przekazywania i typowa awaria'],
        rows: [
          ['`LIB` (`show mpls ldp bindings`)', 'Płaszczyzna sterowania LDP', 'Przechowuje WSZYSTKIE powiązania etykiet od wszystkich sąsiadów LDP'],
          ['`LFIB` (`show mpls forwarding-table`)', 'LDP + najlepsza ścieżka IGP', 'Programowana w ASIC/QFP; mapuje przychodzącą etykietę na akcję swap/pop'],
          ['Etykieta `3` (`implicit-null` / PHP)', 'Wyjściowy LSR -> przedostatni P', 'Powoduje `Pop Label` o jeden skok wcześniej, eliminując podwójny lookup na PE'],
          ['Etykieta `0` (`explicit-null`)', 'Opcjonalne `mpls ldp explicit-null`', 'Wymusza wstawienie/zamianę na `0`, przenosząc bity QoS `EXP` do PE'],
          ['`Untagged` / `No Label` w LFIB', 'Awaria LDP/IGP lub suma `/32`', 'Zdejmuje stos etykiet przedwcześnie; czarna dziura w rdzeniu P bez BGP']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show mpls ldp discovery` wykrywa sąsiada `10.255.0.2` przez `Hu1/0/49`, lecz `show mpls ldp neighbor` pozostaje całkowicie puste (`TCP/646` nigdy nie osiąga `Oper`)',
          causes: [
            'LDP Transport IP (`10.255.0.2`) nie występuje w `show ip route`, jest blokowany przez ACL na `TCP/646` albo jest rozgłaszany jako `/24` zamiast `/32`.'
          ],
          resolution: [
            'Zweryfikuj dwukierunkową osiągalność IP przez `ping 10.255.0.2 source Loopback0` i sprawdź ACL/`show ip ospf interface` pod kątem blokad `TCP/646`.',
            'Ustaw `mpls ldp router-id Loopback0 force` i upewnij się, że Loopback0 wychodzi jako `/32` (`ip ospf network point-to-point` na Loopbacku w razie potrzeby).'
          ]
        },
        {
          symptom:
            'Po naprawie światłowodu między `PE1` a `P1` polecenie `ping <remote-PE-loopback>` działa natychmiast, ale ruch klientów L3VPN zanika na 10–15 sekund przy każdym podniesieniu łącza',
          causes: [
            'OSPF/IS-IS przełączył ruch na naprawiony trunk szybciej niż odbudowała się sesja `TCP/646` LDP, zostawiając tablicę LFIB w `P1` chwilowo w stanie `No Label` / `Untagged`.'
          ],
          resolution: [
            'Włącz `mpls ldp sync` w `router ospf` / `router isis`, aby IGP utrzymywał maksymalny koszt aż do zakończenia synchronizacji etykiet LDP (`show mpls ldp igp sync`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show mpls ldp discovery` może pokazywać żywego sąsiada po `UDP/646`, podczas gdy `show mpls ldp neighbor` jest puste i wszystkie tunele MPLS L3VPN nie przenoszą ruchu?',
          a: 'LDP rozdziela odkrywanie sąsiadów od transportu sesji: routery rozsyłają lokalne pakiety `UDP/646` Hello (`224.0.0.2`) z własnym `Transport Address` (domyślnie najwyższy Loopback), a następnie zestawiają wieloskokową sesję `TCP/646` między tymi adresami Transport. Jeśli `Loopback0` brakuje w IGP, jest odfiltrowany albo zablokowany na `TCP/646`, wykrywanie `UDP/646` działa, lecz sesja sąsiedztwa `TCP/646` nigdy się nie otworzy.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, co dokładnie eliminuje Penultimate Hop Popping (PHP) `implicit-null` (etykieta `3`) na wyjściowym PE — i dlaczego operator może celowo zastąpić go etykietą `explicit-null` (etykieta `0`)?',
          a: 'Bez PHP wyjściowy PE odbiera zewnętrzną etykietę transportową oraz wewnętrzną etykietę VPN, co zmusza go do pierwszego przeszukania LFIB w celu zdjęcia etykiety transportowej i drugiego dla etykiety VPN (lub nagłówka IP). Rozgłaszanie `implicit-null` (etykieta `3`) nakazuje przedostatniemu P zdjęcie zewnętrznej etykiety o skok wcześniej (`Pop Label`), oszczędzając PE drugiego lookupu. Zdjęcie zewnętrznego nagłówka kasuje jednak jego bity QoS `MPLS EXP` — stąd dla ochrony QoS aż do PE włącza się `mpls ldp explicit-null` (etykieta `0`).',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zsumaryzowanie pętli `/32` do `/24` wewnątrz IGP rdzenia MPLS natychmiast przerywa łączność MPLS L3VPN, podczas gdy zwykły `ping` między pętlami nadal działa?',
          a: 'MPLS LDP wymaga ścisłego dopasowania prefiksu i maski FEC: gdy zdalny PE ogłasza trasę MP-BGP VPNv4 z `Next-Hop = 10.255.0.3`, CEF wejściowego PE szuka dokładnego powiązania etykiety transportowej dla `10.255.0.3/32`. Jeśli ABR zsumaryzuje do `10.255.0.0/24`, LDP nie dopasowuje `/32` do `/24`, oznacza LFIB jako `Untagged` / `No Label`, a routery P bez BGP zrzucają nieoznakowany ruch VPN.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `mpls ldp sync` chroni ruch z etykietami podczas wahań łączy i jaki pojedynczy błąd konfiguracyjny zmienia `mpls ldp sync` w trwałą utratę przepustowości?',
          a: '`mpls ldp sync` utrzymuje koszt IGP interfejsu na maksimum (`65535` w OSPF / `16777214` w IS-IS) po podniesieniu portu, dopóki sesja `TCP/646` LDP nie przejdzie w `Oper` i nie wymieni etykiet, kierując tymczasowo ruch na zapasowe ścieżki MPLS. Jeśli włączy się ją na łączu do urządzenia bez MPLS (albo routera bez `mpls ip`), LDP nigdy nie zsynchronizuje się, a IGP na stałe wyłączy zdrowy trunk bez `mpls ldp igp sync holddown` lub interfejsowego `no mpls ldp igp sync`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja sesji LDP TCP/646, akcji LFIB PHP Pop oraz blokady LDP-IGP Sync',
        objectives: [
          'Prześledzić wpisy `Push`, `Swap` i `Pop Label` (`implicit-null`) w łańcuchu MPLS `PE1–P1–PE2`.',
          'Zaobserwować czarną dziurę `Untagged` przy sumaryzacji `Loopback0 /32` lub zerwaniu LDP bez `mpls ldp sync`.'
        ],
        steps: [
          'Zbuduj 3-routerowy łańcuch OSPF `Area 0` + LDP (`PE1–P1–PE2`), ustaw `mpls ldp label allocate global host-routes` i sprawdź `show mpls forwarding-table` na `PE1` (`Push`), `P1` (`Pop Label` do `PE2`) oraz `PE2`.',
          'Dodaj `mpls ldp explicit-null` na `PE2` i zobacz zmianę LFIB na `P1` z `Pop Label` na wychodzącą etykietę `0`.',
          'Włącz `mpls ldp sync` w OSPF, zablokuj tymczasowo `TCP/646` na `P1–PE2` i obserwuj, jak OSPF trzyma metrykę `65535` aż do odblokowania `TCP/646`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 14. rt-mpls-l3vpn-mpbgp-rd-rt
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-mpls-l3vpn-mpbgp-rd-rt',
    {
      title: 'Архітектура MPLS L3VPN: MP-BGP VPNv4/v6, Route Distinguisher проти Route Target і протоколи PE-CE',
      designBrief:
        'Будуйте масштабовані багатоорендні фабрики MPLS L3VPN — розмежовуючи унікальність Route Distinguisher і політику топології Route Target, простежуючи 2-міткове пересилання площини даних та блокуючи петлі PE-CE в eBGP, OSPF Sham-Link і EIGRP SoO.',
      overview:
        'MPLS Layer 3 VPN (RFC 4364) повністю відокремлює стан клієнтської VRF-маршрутизації від ядерних комутаторів `P`, обмінюючись клієнтськими маршрутами виключно між Provider Edge (`PE`) через Multiprotocol BGP (`VPNv4`/`VPNv6`) і передаючи пакети під двомітковим стеком MPLS. Нерозуміння різниці між 64-бітним Route Distinguisher (лише унікалізація префікса) і Extended Community Route Target (політика імпорту/експорту VRF) або ігнорування правил запобігання петлям PE-CE (`as-override`, OSPF `DN-bit` / `Sham-Link`, EIGRP `Site-of-Origin`) призводить до втрати ізоляції або гострих дво-PE петель.',
      keyConcepts: [
        {
          term: 'Route Distinguisher (RD) проти Route Target (RT)',
          detail:
            '`64-бітний RD` (`ASN:NN`, наприклад `65100:101`) додається перед `32-бітним IPv4` префіксом, утворюючи унікальну `96-бітну VPNv4` адресу — суворо для співіснування перехресних підмереж клієнтів (`10.10.0.0/16`) у спільній таблиці MP-BGP (унікальний `RD` на кожен PE у VRF зберігає резервні шляхи за Route Reflector!). Натомість Extended Communities `Route Target (RT)` визначають політику **експорту** й **імпорту** між VRF.'
        },
        {
          term: 'Двоміткова площина даних MPLS L3VPN (Transport + VPN Label)',
          detail:
            'На вхідному `PE1` CEF накладає **дві мітки**: внутрішню **VPN Label** (`S=1`, виділену вихідним `PE2` через MP-BGP для точного VRF/інтерфейсу) та зовнішню **Transport Label** (виділену LDP/SR до `Loopback0` `PE2`). Ядерні комутатори `P` перемикають виключно зовнішню Transport Label (`PHP` знімає її перед `PE2`), тож `PE2` виконує один пошук LFIB за внутрішньою VPN-міткою прямо на CE.'
        },
        {
          term: 'Пастки PE-CE BGP: as-override, allowas-in і SoO',
          detail:
            'Коли два офіси клієнта мають однаковий приватний ASN `65001`, віддалений `CE2` відхиляє маршрути від `CE1`, бо `65001` уже є в `AS_PATH` (перевірка петель BGP). Обхід через `neighbor as-override` (PE підміняє `65001` -> провайдерський `65100`) чи `allowas-in` ламає петлезахист AS_PATH на двоканальних сайтах, якщо не доповнений фільтрацією Extended Community `neighbor <ce> soo 65001:1` (`Site-of-Origin`)!'
        },
        {
          term: 'PE-CE OSPF: Superbackbone DN-Bit, Domain-ID і Sham-Link',
          detail:
            'MPLS VPN OSPF розглядає MP-BGP як Superbackbone (рівень вище `Area 0`): збіг `Domain-ID` дає `O IA` (Inter-Area), розбіжність — `O E2`, а PE виставляє RFC 4577 `DN-bit` (`Down Bit`) + `Domain-Tag` у Type-3/5/7 LSA, щоб подвійні PE не закільцювали маршрути назад у MP-BGP. Якщо ж сайти з’єднує повільний L2/GRE **backdoor-лінк** (`O` intra-area б’є `O IA` через MPLS!), створення OSPF `Sham-Link` між VRF Loopback PE піднімає MPLS до `O`, повертаючи керування вартості MPLS.'
        },
        {
          term: 'PE-CE EIGRP: Cost Community та Site-of-Origin (SoO)',
          detail:
            'Маршрутизатори PE в IOS-XE зберігають внутрішні й зовнішні метрики EIGRP через MP-BGP за допомогою Extended Communities (`EIGRP Cost Community` + `Route Origin`), запобігаючи хибному вибору backdoor-лінка (`Pre-Bestpath` POI), і використовують `route-map` `set extcommunity soo` через `ip vrf sitemap` на інтерфейсах CE проти петель двоканальних сайтів.'
        }
      ],
      architectureDetails: [
        'Передумови: забезпечте наскрізну транспортну досяжність MPLS LDP/SR `/32` Loopback між усіма PE (`show mpls forwarding-table` показує дійсні мітки, а не `Untagged`), активуйте `address-family vpnv4` із `send-community extended` (обов’язково — звичайний `send-community` вирізає `RT`/`SoO`/`EIGRP Cost`!) та призначайте унікальні `rd` на кожен PE у VRF (`<PE_Loopback_IP>:<VRF_ID>`) за наявності Route Reflector.',
        'Обмеження платформи: Catalyst 9500 (Network Advantage) і Catalyst 9600 підтримують ролі MPLS L3VPN PE/P (`b_1715_mpls_9500_cg.html`), проте Catalyst 8300/8500 та ASR1000 QFP забезпечують значно більший масштаб маршрутів VPNv4 (`сотні тисяч` проти десятків тисяч у TCAM/FIB кампусних комутаторів), нативний `6VPE` і повні PE-CE політики. Завжди перевіряйте `mpls ldp` + `send-community extended` на сесіях RR.',
        'Попередження про операційний ризик: використання ідентичного `RD` на парі резервованих PE (`PE1` і `PE2`) за MP-BGP Route Reflector змушує RR обрати ЛИШЕ ОДИН найкращий VPNv4-шлях і приховати резервний — руйнуючи active/active балансування та сповільнюючи аварійне відновлення! Так само ввімкнення `as-override` або `allowas-in` на двоканальному сайті БЕЗ `soo` запускає миттєву BGP-петлю між `PE1` та `PE2`.',
        'Детермінований відкат: зафіксуйте базові знімки `show bgp vpnv4 unicast all` і `show ip route vrf <name>`. Якщо помилка імпорту `route-target` або `as-override`/`sham-link` закільцювала трафік, негайно зніміть `route-target import` / `sham-link` або `as-override` через `configure replace`.'
      ],
      cliTitles: [
        'PE MPLS L3VPN MP-BGP VPNv4, унікальний RD на PE, політика RT і захист EIGRP/BGP SoO',
        'Аудит VPNv4 RD/RT/SoO, двоміткового стека MPLS та VRF FIB зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show bgp vpnv4 unicast` підтверджує збереження `RT:65100:101` і `SoO:65100:22` із VPN-міткою `24018`, а `show ip cef vrf CUST_A` засвідчує накладання двох апаратних міток (`Outer Transport=1005`, `Inner VPN=24018`) у бік `PE2` (`10.255.0.2`).',
      comparisonTable: {
        title: 'Захист від петель PE-CE в MPLS L3VPN і керування backdoor-лінками',
        headers: ['Протокол PE-CE', 'Механізм проти петель на 2-PE сайті', 'Пастка backdoor-лінка та виправлення'],
        rows: [
          ['eBGP (`as-override` / `allowas-in`)', 'Extended Community `SoO` (`neighbor ... soo`)', 'eBGP (`20`) б’є IGP (`110`), потрібне вирівнювання local-pref/метрики'],
          ['OSPF (RFC 4577)', 'Автоматичний `DN-bit` (Type 3/5/7) + `Domain-Tag`', 'Backdoor `O` б’є MPLS `O IA`; виправляється через `Sham-Link` по VRF Loopback'],
          ['EIGRP', '`ip vrf sitemap` (`set extcommunity soo`)', 'Backdoor internal б’є MPLS; BGP `EIGRP Cost Community` зберігає метрики'],
          ['Static / Connected', 'Ручна дисципліна метрик / AD', 'Потрібен тюнінг floating static `AD` для детермінованого active/standby']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show bgp vpnv4 unicast all` показує клієнтські маршрути від `PE2`, проте `show ip route vrf CUST_A` на `PE1` лишається порожнім',
          causes: [
            'Не збігаються `route-target export` на `PE2` та `route-target import` на `PE1`, або на пірингу MP-BGP RR/PE пропущено `send-community extended` (вирізавши всі `RT` у дорозі).'
          ],
          resolution: [
            'Перегляньте `Extended Community` у `show bgp vpnv4 unicast all <prefix>`, перевіривши наявність `RT:65100:101`.',
            'Додайте `send-community extended` на кожному сусіді `address-family vpnv4` (і на PE, і на Route Reflector) та узгодьте `route-target import/export`.'
          ]
        },
        {
          symptom:
            'Клієнтський трафік між Site-1 і Site-2 обирає повільний `100M` L2 backdoor-лінк замість основного `10G` MPLS L3VPN, коли на PE-CE працює OSPF',
          causes: [
            'Без `Sham-Link` маршрути через супермагістраль MPLS L3VPN входять у OSPF Site-1 як Inter-Area (`O IA`), тоді як через прямий backdoor-лінк — як Intra-Area (`O`), а OSPF завжди віддає перевагу `O` перед `O IA` попри будь-яку вартість!'
          ],
          resolution: [
            'Створіть виділені `/32` VRF Loopback на `PE1` та `PE2`, анонсовані виключно через MP-BGP (НЕ в OSPF CE!), налаштуйте `area 0 sham-link <PE1_Lo> <PE2_Lo> cost 1` у `router ospf <pid> vrf CUST_A` і перевірте перехід MPLS на Intra-Area (`O`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому зміна `Route Distinguisher (RD)` клієнтського VRF ніколи не здатна ізолювати чи злити трафік між двома орендарями, і навіщо дво-PE вузлам унікальні `RD` на кожен PE (`<PE_IP>:<VRF>`)?',
          a: '`RD` є виключно `64-бітним` дисабігуатором префікса в таблиці BGP, який робить однакові IPv4-підмережі унікальними `96-бітними VPNv4` NLRI — він не має жодної влади щодо політики імпорту/експорту (видимість між VRF визначають лише Extended Communities `Route Target`). Унікальні по-PE `RD` гарантують, що MP-BGP Route Reflector бачить анонси `PE1` і `PE2` як різні VPNv4-записи, не приховуючи резервний шлях при виборі best-path.',
          difficulty: 'Principal'
        },
        {
          q: 'Прослідкуйте точний стек міток MPLS на вхідному `PE1`, ядерному `P1` і вихідному `PE2`, коли `PE1` пересилає пакет всередині `VRF CUST_A`, і поясніть, чому `P1` не знає нічого про `CUST_A`.',
          a: '`PE1` виконує пошук у CEF `VRF CUST_A`, який рекурсивно вказує на Loopback `PE2`, і накладає дві мітки: нижню (`S=1`) **VPN Label** (виділену `PE2` по MP-BGP) та зовнішню (`S=0`) **Transport Label** (виділену LDP для `PE2` `/32`). Ядерний `P1` комутує суто за зовнішньою Transport Label (`swap` або `PHP Pop`) і ніколи не заглядає у VPN-мітку чи внутрішній IP клієнта — забезпечуючи BGP-free ядро до самого `PE2`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому при використанні OSPF на стику PE-CE в MPLS L3VPN за наявності повільного backdoor-каналу між офісами просте підкручування `cost` в OSPF не допомагає, доки не налаштовано `Sham-Link`?',
          a: 'За правилами RFC 2328 / RFC 4577 OSPF безумовно ставить **Intra-Area (`O`)** маршрути вище **Inter-Area (`O IA`)** маршрутів незалежно від числової метрики. Оскільки маршрути крізь супермагістраль MPLS без Sham-Link приходять до CE як `O IA`, а крізь прямий backdoor — як `O`, OSPF завжди обере повільний backdoor. `Sham-Link` між VRF Loopback двох PE віртуально з’єднує область поверх MPLS, підвищуючи MPLS-шляхи до `O` Intra-Area, де вже працюють звичайні метрики.',
          difficulty: 'Senior'
        },
        {
          q: 'Що миттєво ламається, якщо забути `send-community extended` під `address-family vpnv4` хоча б на одному MP-BGP Route Reflector у мережі MPLS L3VPN?',
          a: 'Route Target (`RT`), Site-of-Origin (`SoO`), OSPF `Domain-ID` і EIGRP `Cost Community` передаються саме як **BGP Extended Communities** (Type 16). IOS-XE типово не пересилає extended communities, доки на кожному пірингу `vpnv4` RR/PE не вказано `send-community extended` (або `both`) — унаслідок чого віддалені PE отримують префікси VPNv4 без жодного RT і тихо відхиляють їх з усіх VRF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трасування 2-міткового VPNv4 стека, унікальний per-PE RD і OSPF Sham-Link поверх Backdoor',
        objectives: [
          'Перевірити накладання двох міток `Outer Transport + Inner VPN` у `show ip cef vrf CUST_A detail`.',
          'Зафіксувати домінування backdoor `O` над MPLS `O IA` і відновити пріоритет MPLS через `sham-link`.'
        ],
        steps: [
          'Зберіть `PE1–P1–PE2` із `VRF CUST_A`, унікальними по-PE `rd` і `send-community extended`, а потім перегляньте обидві MPLS-мітки через `show ip cef vrf CUST_A <prefix> detail`.',
          'Додайте між `CE1` і `CE2` backdoor-лінк OSPF (`cost 5000`) і переконайтеся, що `CE1` переключається на нього як `O` попри `cost 5000`.',
          'Додайте `/32` VRF Loopback у MP-BGP (поза OSPF CE) та налаштуйте `area 0 sham-link` на `PE1`/`PE2` (`cost 10`), підтвердивши повернення трафіку на MPLS-шлях `O`.'
        ]
      }
    },
    {
      title: 'Architektura MPLS L3VPN: MP-BGP VPNv4/v6, Route Distinguisher vs Route Target oraz protokoły PE-CE',
      designBrief:
        'Projektuj skalowalne wielodostępne sieci MPLS L3VPN — oddzielając unikalność Route Distinguisher od polityki Route Target, analizując dwuetykietową ścieżkę danych oraz blokując pętle PE-CE w eBGP, OSPF Sham-Link i EIGRP SoO.',
      overview:
        'MPLS Layer 3 VPN (RFC 4364) całkowicie izoluje stan routingu VRF klientów od rdzeniowych routerów `P`, wymieniając trasy najemców wyłącznie między routerami Provider Edge (`PE`) przez Multiprotocol BGP (`VPNv4`/`VPNv6`) i przesyłając pakiety w dwuetykietowym stosie MPLS. Zatarcie granicy między 64-bitowym Route Distinguisher (tylko unikalizacja prefiksu) a Extended Community Route Target (polityka importu/eksportu VRF) albo pominięcie reguł zapobiegania pętlom PE-CE (`as-override`, OSPF `DN-bit` / `Sham-Link`, EIGRP `Site-of-Origin`) prowadzi do wycieków między VRF lub ostrych pętli na dwuhomowanych oddziałach.',
      keyConcepts: [
        {
          term: 'Route Distinguisher (RD) vs Route Target (RT)',
          detail:
            '`64-bitowy RD` (`ASN:NN`, np. `65100:101`) dokleja się przed `32-bitowym IPv4`, tworząc unikalny `96-bitowy VPNv4` NLRI — wyłącznie po to, by nakładające się podsieci klientów (`10.10.0.0/16`) współistniały w jednej tablicy MP-BGP (unikalny `RD` per PE per VRF zachowuje ścieżki zapasowe za Route Reflectorem!). Natomiast Extended Communities `Route Target (RT)` sterują tym, które VRF **eksportują** i **importują** dane trasy.'
        },
        {
          term: 'Dwuetykietowa płaszczyzna danych MPLS L3VPN (Transport + VPN Label)',
          detail:
            'Na wejściowym `PE1` mechanizm CEF nakłada **dwie etykiety**: wewnętrzną **VPN Label** (`S=1`, przydzieloną przez wyjściowy `PE2` w MP-BGP dla konkretnego VRF) oraz zewnętrzną **Transport Label** (przydzieloną przez LDP/SR do `Loopback0` `PE2`). Rdzeniowe `P` zamieniają wyłącznie zewnętrzną etykietę transportową (`PHP` zdejmuje ją przed `PE2`), dzięki czemu `PE2` wykonuje jedno wyszukiwanie LFIB po wewnętrznej etykiecie VPN wprost do CE.'
        },
        {
          term: 'Pułapki PE-CE BGP: as-override, allowas-in oraz SoO',
          detail:
            'Gdy dwie lokalizacje klienta dzielą ten sam prywatny ASN `65001`, zdalny `CE2` odrzuca trasy od `CE1`, bo `65001` już widnieje w `AS_PATH` (ochrona przed pętlą BGP). Obejście przez `neighbor as-override` (PE nadpisuje `65001` -> operatorski `65100`) lub `allowas-in` wyłącza detekcję pętli AS_PATH w lokalizacjach dual-homed, jeśli nie towarzyszy mu filtrowanie Extended Community `neighbor <ce> soo 65001:1` (`Site-of-Origin`)!'
        },
        {
          term: 'PE-CE OSPF: Superbackbone DN-Bit, Domain-ID i Sham-Link',
          detail:
            'MPLS VPN OSPF traktuje MP-BGP jako Superbackbone (ponad `Area 0`): zgodny `Domain-ID` mapuje trasy zdalne jako `O IA` (Inter-Area), niezgodny jako `O E2`, a PE ustawia RFC 4577 `DN-bit` (`Down Bit`) + `Domain-Tag` w LSA Type-3/5/7, aby pary PE nie odbijały tras VPN z powrotem do MP-BGP. Gdy wolne łącze **backdoor** L2/GRE spina dwie placówki (`O` intra-area bije `O IA` przez MPLS!), zestawienie OSPF `Sham-Link` między VRF Loopbackami PE podnosi MPLS do `O`, oddając decyzyjność kosztom MPLS.'
        },
        {
          term: 'PE-CE EIGRP: Cost Community i Site-of-Origin (SoO)',
          detail:
            'Routery PE w IOS-XE przenoszą metryki wewnętrzne i zewnętrzne EIGRP przez MP-BGP w Extended Communities (`EIGRP Cost Community` + `Route Origin`), chroniąc przed błędnym wyborem łącza backdoor (`Pre-Bestpath` POI), oraz nakładają `route-map` `set extcommunity soo` przez `ip vrf sitemap` na stykach CE przeciw pętlom na dwuhomowanych placówkach.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: zapewnij pełną transportową osiągalność MPLS LDP/SR `/32` Loopback między wszystkimi PE (`show mpls forwarding-table` wskazuje etykiety transportowe, nigdy `Untagged`), włącz `address-family vpnv4` z `send-community extended` (obowiązkowe — zwykłe `send-community` ucina `RT`/`SoO`/`EIGRP Cost`!) i nadawaj unikalne `rd` per PE per VRF (`<PE_Loopback_IP>:<VRF_ID>`) przy obecności Route Reflectorów.',
        'Ograniczenia platformy: Catalyst 9500 (Network Advantage) i Catalyst 9600 wspierają role MPLS L3VPN PE/P (`b_1715_mpls_9500_cg.html`), natomiast Catalyst 8300/8500 i ASR1000 QFP oferują znacznie wyższą skalę tras VPNv4 (`setki tysięcy` wobec dziesiątek tysięcy w TCAM/FIB przełączników kampusowych), natywne `6VPE` i bogatszą politykę PE-CE. Zawsze sprawdzaj `mpls ldp` + `send-community extended` na sesjach RR.',
        'Ostrzeżenie o ryzyku operacyjnym: powtórzenie tego samego `RD` na obu dwuhomowanych PE (`PE1` i `PE2`) za MP-BGP Route Reflectorem sprawia, że RR wybiera TYLKO JEDNĄ najlepszą trasę VPNv4 i ukrywa zapas — niszcząc aktywny podział obciążenia dual-PE i wydłużając przełączanie! Równie groźne jest włączenie `as-override` lub `allowas-in` na lokalizacji dual-homed BEZ `soo`, co natychmiast zapętla ruch między `PE1` a `PE2`.',
        'Deterministyczny rollback: zapisz bazowe `show bgp vpnv4 unicast all` oraz `show ip route vrf <name>` przed zmianami. Jeśli błędny import `route-target` albo `as-override`/`sham-link` zapętli ruch, natychmiast usuń `route-target import` / `sham-link` lub `as-override` przez `configure replace`.'
      ],
      cliTitles: [
        'PE MPLS L3VPN MP-BGP VPNv4, unikalny RD per PE, polityka RT oraz ochrona EIGRP/BGP SoO',
        'Audyt VPNv4 RD/RT/SoO, dwuetykietowego stosu MPLS i VRF FIB z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show bgp vpnv4 unicast` potwierdza zachowanie `RT:65100:101` + `SoO:65100:22` z etykietą VPN `24018`, a `show ip cef vrf CUST_A` weryfikuje sprzętowe nałożenie dwóch etykiet (`Outer Transport=1005`, `Inner VPN=24018`) w stronę `PE2` (`10.255.0.2`).',
      comparisonTable: {
        title: 'Zabezpieczenia przed pętlami PE-CE w MPLS L3VPN i obsługa backdoor',
        headers: ['Protokół PE-CE', 'Mechanizm ochrony na placówce dual-homed', 'Pułapka łącza backdoor i naprawa'],
        rows: [
          ['eBGP (`as-override` / `allowas-in`)', 'Extended Community `SoO` (`neighbor ... soo`)', 'eBGP (`20`) bije IGP (`110`), wymaga strojenia local-pref/kosztów'],
          ['OSPF (RFC 4577)', 'Automatyczny `DN-bit` (Type 3/5/7) + `Domain-Tag`', 'Backdoor `O` bije MPLS `O IA`; naprawa przez `Sham-Link` na VRF Loopbackach'],
          ['EIGRP', '`ip vrf sitemap` (`set extcommunity soo`)', 'Backdoor internal bije MPLS; BGP `EIGRP Cost Community` zachowuje metryki'],
          ['Static / Connected', 'Ręczna dyscyplina metryk / AD', 'Wymagane strojenie floating static `AD` dla deterministycznego active/standby']
        ]
      },
      troubleshooting: [
        {
          symptom:
            '`show bgp vpnv4 unicast all` pokazuje trasy klienta od `PE2`, ale `show ip route vrf CUST_A` na `PE1` pozostaje puste',
          causes: [
            'Niezgodne `route-target export` na `PE2` i `route-target import` na `PE1` albo pominięcie `send-community extended` na sesji MP-BGP RR/PE (co ucina wszystkie `RT` w tranzycie).'
          ],
          resolution: [
            'Sprawdź pole `Extended Community` w `show bgp vpnv4 unicast all <prefix>`, upewniając się, że dotarło `RT:65100:101`.',
            'Dodaj `send-community extended` na każdym sąsiedzie `address-family vpnv4` (zarówno na PE, jak i na Route Reflectorach) i ujednolić `route-target import/export`.'
          ]
        },
        {
          symptom:
            'Ruch klienta między Site-1 a Site-2 wybiera wolne łącze backdoor `100M` L2 zamiast głównego rdzenia `10G` MPLS L3VPN przy PE-CE opartym na OSPF',
          causes: [
            'Bez `Sham-Link` trasy przechodzące przez superbackbone MPLS L3VPN wchodzą do OSPF Site-1 jako Inter-Area (`O IA`), podczas gdy trasy przez bezpośredni backdoor to Intra-Area (`O`) — a OSPF bezwarunkowo przedkłada `O` nad `O IA` niezależnie od kosztu!'
          ],
          resolution: [
            'Utwórz dedykowane `/32` VRF Loopbacki na `PE1` i `PE2` rozgłaszane wyłącznie przez MP-BGP (poza OSPF CE!), skonfiguruj `area 0 sham-link <PE1_Lo> <PE2_Lo> cost 1` w `router ospf <pid> vrf CUST_A` i potwierdź przejście MPLS na Intra-Area (`O`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego zmiana `Route Distinguisher (RD)` w VRF klienta nigdy nie izoluje ani nie łączy ruchu między dwoma najemcami, i czemu redundantne PE powinny używać unikalnych `RD` per PE (`<PE_IP>:<VRF>`)?',
          a: '`RD` jest wyłącznie `64-bitowym` rozróżniaczem prefiksów w tabeli BGP zamieniającym nakładające się sieci IPv4 na unikalne `96-bitowe` wpisy `VPNv4` NLRI — nie ma żadnego wpływu na politykę importu/eksportu (o widoczności VRF decyduje wyłącznie `Route Target`). Unikalne `RD` per PE gwarantują, że MP-BGP Route Reflector widzi ogłoszenia `PE1` i `PE2` jako osobne wpisy VPNv4 zamiast nadpisywać ścieżkę zapasową podczas wyboru best-path.',
          difficulty: 'Principal'
        },
        {
          q: 'Prześledź dokładny stos etykiet MPLS na wejściowym `PE1`, rdzeniowym `P1` i wyjściowym `PE2`, gdy `PE1` przekazuje pakiet w `VRF CUST_A`, i wyjaśnij, dlaczego `P1` nie zna `CUST_A`.',
          a: '`PE1` sprawdza CEF w `VRF CUST_A`, co rekurencyjnie wskazuje na Loopback `PE2`, i nakłada dwie etykiety: dolną (`S=1`) **VPN Label** (przydzieloną przez `PE2` w MP-BGP) oraz zewnętrzną (`S=0`) **Transport Label** (przydzieloną przez LDP dla `/32` `PE2`). Rdzeniowy `P1` przełącza wyłącznie po zewnętrznej Transport Label (`swap` albo `PHP Pop`) i nigdy nie zagląda w etykietę VPN ani wewnętrzny IP klienta — utrzymując czysty rdzeń bez BGP aż do `PE2`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego przy protokole OSPF na styku PE-CE w MPLS L3VPN i wolnym łączu backdoor między dwoma oddziałami sama regulacja kosztu `cost` w OSPF nie działa bez skonfigurowania `Sham-Link`?',
          a: 'Zgodnie z RFC 2328 / RFC 4577 OSPF zawsze przedkłada trasy **Intra-Area (`O`)** ponad **Inter-Area (`O IA`)** niezależnie od wartości metryki. Ponieważ trasy przez superbackbone MPLS bez Sham-Link docierają do CE jako `O IA`, a przez bezpośredni backdoor jako `O`, OSPF zawsze wybierze wolny backdoor. `Sham-Link` między VRF Loopbackami na PE spina obszar przez MPLS, podnosząc trasy MPLS do `O` Intra-Area, gdzie znów decydują metryki.',
          difficulty: 'Senior'
        },
        {
          q: 'Co przestaje działać natychmiast po pominięciu `send-community extended` w `address-family vpnv4` na choćby jednym MP-BGP Route Reflectorze w sieci MPLS L3VPN?',
          a: 'Route Target (`RT`), Site-of-Origin (`SoO`), OSPF `Domain-ID` oraz EIGRP `Cost Community` są przenoszone jako **BGP Extended Communities** (Type 16). IOS-XE domyślnie usuwa extended communities bez jawnego `send-community extended` (lub `both`) na każdym sąsiedztwie `vpnv4` RR/PE — przez co zdalne PE dostają prefiksy VPNv4 pozbawione RT i po cichu odrzucają je ze wszystkich VRF.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie dwuetykietowego stosu VPNv4, unikalnego RD per PE oraz OSPF Sham-Link ponad Backdoor',
        objectives: [
          'Zweryfikować nakładanie dwóch etykiet `Outer Transport + Inner VPN` w `show ip cef vrf CUST_A detail`.',
          'Zaobserwować wyparcie MPLS `O IA` przez backdoor `O` i przywrócić ruch na MPLS przez `sham-link`.'
        ],
        steps: [
          'Zbuduj `PE1–P1–PE2` z `VRF CUST_A`, unikalnymi per-PE `rd` oraz `send-community extended`, a następnie odczytaj obie etykiety MPLS w `show ip cef vrf CUST_A <prefix> detail`.',
          'Dodaj między `CE1` a `CE2` łącze backdoor OSPF (`cost 5000`) i sprawdź przełączenie `CE1` na trasę `O` mimo wysokiego kosztu `5000`.',
          'Dodaj `/32` VRF Loopbacki w MP-BGP (wykluczone z OSPF CE) i uruchom `area 0 sham-link` na `PE1`/`PE2` (`cost 10`), potwierdzając powrót ruchu na ścieżkę `O` przez MPLS.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 15. rt-sr-mpls-srv6-tilfa-overview
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-sr-mpls-srv6-tilfa-overview',
    {
      title: 'Segment Routing (SR-MPLS Prefix/Adj-SID проти SRv6) та захист 50ms за допомогою Topology-Independent LFA (TI-LFA)',
      designBrief:
        'Розрізняйте SR-MPLS (Prefix-SID + Adj-SID в уніфікованому SRGB) та SRv6 uSID маршрутизацію від джерела поверх IPv6, перевіряйте захист TI-LFA з уникненням мікропетель і суворо дотримуйтесь апаратних меж Catalyst 9500/9600 проти Cat8K/ASR1K.',
      overview:
        'Segment Routing (RFC 8402) прибирає стан площини керування LDP і RSVP-TE з ядра, кодуючи впорядковані інструкції пересилання ("Сегменти" / SID) безпосередньо в оголошення IS-IS або OSPF. У **SR-MPLS** глобальні індекси `Prefix-SID` відображаються на ідентичний блок Segment Routing Global Block (`SRGB 16000–23999`), повторно використовуючи наявний кремній MPLS, тоді як локальні `Adj-SID` фіксують конкретні лінки; в **SRv6** (RFC 8986) стиснені 128-бітні IPv6-заголовки `uSID` (`usid-f3216`) узагалі прибирають інкапсуляцію MPLS. У парі з **TI-LFA** та microloop avoidance маршрутизатори будують гарантовано безпетльові постконвергентні обхідні шляхи — за умови поваги до жорстких апаратних меж між Catalyst 9500/9600 та Catalyst 8000/ASR1000.',
      keyConcepts: [
        {
          term: 'SR-MPLS Prefix-SID проти Adjacency-SID та узгодженість SRGB',
          detail:
            '`Prefix-SID` (`index <N>`) має глобальне значення в домені IGP та дає `Label = SRGB_Start + Index` (напр., `16000 + 10 = 16010`). Єдиний `SRGB` (`16000–23999`) на всіх вузлах спрощує експлуатацію завдяки однаковій мітці для Loopback скрізь, хоча математично різні SRGB працюють із перекладом на кожному хопі. `Adj-SID` має локальне значення з динамічного діапазону (`SRLB`) й описує конкретний фізичний інтерфейс/сусіда для TE чи ремонту TI-LFA.'
        },
        {
          term: 'Мережеве програмування SRv6 і стиснений uSID (usid-f3216)',
          detail:
            '`SRv6` замінює стек MPLS-міток нативним пересиланням IPv6 (`Locator:Function:Arguments`), усуваючи LDP і таблиці MPLS LFIB. Cisco IOS-XE (`17.12.1a+`) реалізує формат `uSID` (`usid-f3216` — `32-бітний` префікс блока плюс до шести `16-бітних` micro-SID всередині єдиної 128-бітної IPv6-адреси призначення), різко скорочуючи накладні витрати заголовка SRH у BGP L3VPN, IS-IS і Flex-Algo.'
        },
        {
          term: 'TI-LFA (Topology-Independent LFA) і постконвергентний захист',
          detail:
            'Класичний IP LFA (`RFC 5286`) часто провалюється в кільцях і квадратних топологіях (`0–60%` покриття), а Remote-LFA потребує цільових сесій LDP. **TI-LFA** обчислює по LSDB точний **постконвергентний** безпетльовий шлях для 100% симетричних топологій і готує короткий список ремонту `P/Q`-вузлів (`1–2` додаткові `Prefix-SID` + `Adj-SID`) — забезпечуючи захист класу `~50ms` ЛИШЕ за суб-10мс апаратної/BFD детекції лінка (без неправдивих обіцянок "нульової втрати пакетів"!).'
        },
        {
          term: 'Microloop Avoidance (відкладений список сегментів при збіжності)',
          detail:
            'Навіть із `TI-LFA` сусідні маршрутизатори оновлюють FIB із різницею в одиниці мілісекунд, створюючи короткі 10–50мс перехідні мікропетлі. Segment Routing Microloop Avoidance (`microloop avoidance segment-routing`) тимчасово спрямовує потоки по безпетльовому списку сегментів SR, доки кожен вузол IGP не завершить SPF.'
        },
        {
          term: 'Межі підтримки платформ: Catalyst 9500/9600 проти Catalyst 8000 / ASR1000',
          detail:
            'Критична апаратна реальність в IOS-XE `17.15`: **SRv6 (`uSID-f3216`)**, **SRv6 Flex-Algo (`17.18+`)** і повний стек **SR-TE / TI-LFA** — це можливості **WAN/Edge маршрутизаторів IOS-XE** (**Catalyst 8200/8300/8500/8000V** та **ASR 1000 RP3 / ESP100-X / ESP200-X**, а також **IOS-XR**). Кампусні комутатори (**Catalyst 9500/9600** UADP 3.0 та Q200) підтримують класичний **MPLS LDP, L3VPN, 6PE/6VPE та IP FRR LFA**, але НЕ підтримують нативне SRv6 data-plane пересилання чи повний SRv6-TE/TI-LFA — завжди звіряйте точний PID у Cisco Feature Navigator!'
        }
      ],
      architectureDetails: [
        'Передумови: стандартизуйте IS-IS `level-2-only` з `metric-style wide` (або області OSPFv2 `segment-routing`), зарезервуйте однаковий `SRGB 16000 23999` на всіх SR-MPLS вузлах (без перетину зі статичними чи динамічними LDP-мітками) та перевірте фізичний MTU інтерфейсів (`9000` або `>=1550`) для багатосегментних стеків TI-LFA / заголовків SRv6.',
        'Обмеження платформи: обов’язково звіряйте кожен PID/ASIC у Cisco Feature Navigator: Catalyst 8200/8300/8500/C8000V і ASR1000 (`RP3/ESP-X`) підтримують SR-MPLS, SRv6 `usid-f3216` (`17.12.1a+`), IS-IS `TI-LFA` і microloop avoidance; кампусні комутатори Catalyst 9500/9600 підтримують класичний MPLS LDP/L3VPN (`b_1715_mpls_9500_cg.html`) і базовий IP LFA FRR, а НЕ нативну площину даних SRv6 чи повний SRv6-TE! Також враховуйте апаратну глибину стека міток (`MSD` — зазвичай `3–6` міток).',
        'Попередження про операційний ризик: хибне припущення, що кампусні ядра Catalyst 9500/9600 UADP "із коробки" підтримують `SRv6` або повний `TI-LFA` лише тому, що IOS-XE 17.x має спільний CLI, зриває проєкти на етапі закупівлі! Так само нечесно обіцяти клієнтам "нуль втрачених пакетів через 50ms TI-LFA" — багатокрокові обриви L2 без апаратного BFD усе одно чекають Hello-таймауту (`секунди` втрат), а навіть пряме пошкодження волокна несе `5–50ms+` втрати на LOS/перемиканні ASIC.',
        'Детермінований відкат: під час міграції LDP-на-SR-MPLS залишайте LDP паралельним (`segment-routing mpls` співіснує з `mpls ldp`, причому `ldp` типово має пріоритет до ввімкнення `sr-prefer`). Відкат виконується негайним зняттям `sr-prefer` (повертає пересилання на LDP) або вимкненням `fast-reroute ti-lfa`.'
      ],
      cliTitles: [
        'Еталон IS-IS SR-MPLS, єдиний SRGB, TI-LFA та фрагмент SRv6 uSID для Catalyst 8300/8500',
        'Аудит SRGB, Prefix-SID, Adj-SID і TI-LFA Repair зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show segment-routing mpls lb` підтверджує стандартизований `SRGB: 16000 - 23999`, а `show mpls forwarding-table labels 16002` фіксує наскрізно узгоджену мітку `16002` (`16000 + index 2`) із попередньо обчисленим `[Repair]` стеком `TI-LFA` (`16003 + Adj-SID 24011`) у площині пересилання.',
      comparisonTable: {
        title: 'Порівняння SR-MPLS, SRv6 uSID, класичного LDP і підтримуваних платформ',
        headers: ['Атрибут архітектури', 'MPLS LDP (класичний)', 'SR-MPLS (RFC 8402 / 8660)', 'SRv6 uSID (RFC 8986)'],
        rows: [
          ['Протоколи площини керування', 'IGP + окремий `LDP TCP/646`', 'Тільки IGP (TLV у IS-IS/OSPF)', 'Тільки IGP (IPv6 TLV `IS-IS`); без MPLS'],
          ['Заголовок площини даних', '32-бітні мітки MPLS (випадкові на вузол)', '32-бітні мітки MPLS (`SRGB + Index`)', '128-бітний IPv6 (`usid-f3216` стиснутий)'],
          ['Покриття Fast Reroute', 'Класичний LFA / Remote-LFA (потребує tLDP)', '`TI-LFA` (100% покриття графа без tLDP)', '`TI-LFA` нативний шлях відновлення IPv6'],
          ['Підтримка Catalyst 9500/9600', 'Повні LDP + L3VPN (`17.15` Adv)', 'Обмежена / залежить від SKU (перевіряйте FN; IP-LFA є)', 'Не підтримується для площини даних SRv6 WAN'],
          ['Catalyst 8300/8500 та ASR1K', 'Повні LDP + L3VPN', 'Повні SR-MPLS + TI-LFA + uLoop', 'Підтримка з `17.12.1a+` (`usid-f3216`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'У мульти-вузловому ядрі SR-MPLS `show mpls forwarding-table` показує різні вихідні мітки (`20002` проти `16002`) для того самого індексу Prefix-SID `2`, ламаючи ремонт TI-LFA',
          causes: [
            'На одному вузлі задано нестандартний `SRGB` (`20000–27999`) або блок `SRGB` при старті не зміг зарезервувати `16000–23999` через конфлікт із наявними динамічними мітками LDP.'
          ],
          resolution: [
            'Перегляньте `show segment-routing mpls lb` на всіх вузлах для виявлення розбіжностей SRGB.',
            'Уніфікуйте `global-block 16000 23999` скрізь (запланувавши вікно обслуговування, якщо динамічні мітки вже зайняли `16000+`).'
          ]
        },
        {
          symptom:
            'Архітектор кампусу намагається розгорнути шаблони `segment-routing srv6` та IS-IS `ti-lfa` з `Catalyst 8500` на ядерних комутаторах `Catalyst 9500` і стикається з помилками CLI / апаратного пересилання',
          causes: [
            'Кампусні ASIC UADP на Catalyst 9500/9600 і набори функцій IOS-XE 17.15 орієнтовані на класичний MPLS LDP/L3VPN/SD-Access, а не на повні конвеєри SRv6 uSID та SR-TE, реалізовані на Catalyst 8000 / ASR1000 / IOS-XR.'
          ],
          resolution: [
            'Звірте точну матрицю підтримки PID у Cisco Feature Navigator до фіксації дизайну.',
            'Тримайте `SRv6`/`TI-LFA` на маршрутизаторах Catalyst 8300/8500, ASR1K (`RP3/ESP-X`) або IOS-XR, а на кампусних ядрах Catalyst 9500/9600 використовуйте класичний MPLS LDP + IP LFA FRR (або VXLAN EVPN / SD-Access).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `TI-LFA` гарантує 100% безпетльового захисту лінка й вузла в довільних квадратних чи асиметричних кільцевих топологіях, де покриття стандартного RFC 5286 IP LFA падає до 0%?',
          a: 'Звичайний IP LFA допускає сусіда `N` як резерв лише тоді, коли найкоротший шлях від `N` не завертає через захищений лінк — що часто неможливо в симетричних кільцях, бо `N` маршрутизує назад через первинний вузол. `TI-LFA` явно обчислює з LSDB постконвергентний найкоротший шлях і додає короткий `Segment List` (`Prefix-SID` до `P`-вузла + `Adj-SID` до `Q`-вузла), виводячи пакет одразу в безпетльовий простір після збіжності без сесій targeted LDP.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть операційну перевагу уніфікації однакового `SRGB` (`16000–23999`) у домені SR-MPLS замість використання різних SRGB з перекладом міток на кожному хопі.',
          a: 'Хоча математика SR-MPLS дозволяє кожному маршрутизатору тримати власний `SRGB` (перераховуючи `Next-Hop SRGB Start + Index` при кожній заміні), різнорідні мітки перетворюють аналіз pcap, аудит LFIB і перевірку стеків ремонту `TI-LFA` на кошмар. Однаковий блок `16000–23999` гарантує, що Prefix-SID `10` завжди відповідає мітці `16010` на кожному вузлі.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо замовник вимагає "SRv6 із 50ms безвтратним TI-LFA" наскрізно на кампусних комутаторах Catalyst 9500-48Y4C і WAN-маршрутизаторах Catalyst 8300, які два технічні факти ви мусите негайно скоригувати?',
          a: 'По-перше, **апаратні межі**: `SRv6 uSID` (`17.12.1a+`) та повний `SRv6-TE`/`TI-LFA` підтримуються на маршрутизаторах **Catalyst 8000 / ASR 1000 / IOS-XR** — кампусні комутатори Catalyst 9500 підтримують класичний MPLS LDP/L3VPN та IP LFA, але НЕ нативний SRv6 data plane. По-друге, **чесність щодо збіжності**: `50ms` захист вимагає суб-10мс апаратної/BFD детекції лінка і все одно супроводжується `5–50ms` втратами під час перемикання — жодний протокол не гарантує "нуль втрати пакетів".',
          difficulty: 'Principal'
        },
        {
          q: 'Як стиснений `uSID` у SRv6 (`usid-f3216`) долає велике накладне зростання MTU, яке обмежувало ранні впровадження повних 128-бітних Segment Routing Header (`SRH`)?',
          a: 'Класичний SRv6 розміщував один повний `16-байтний` (128-бітний) IPv6 SID на кожен хоп усередині заголовка `SRH`, роздуваючи 5-хоповий маршрут на `80+ байтів`. `uSID` (`usid-f3216`) резервує спільний `32-бітний` префікс блока та пакує до шести компактних `16-бітних` micro-SID прямо в стандартну `128-бітну` IPv6-адресу призначення (`0 байтів SRH`), зсуваючи й знімаючи сегменти стандартним LPM-пересиланням IPv6.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка мапінгу SR-MPLS Prefix-SID SRGB та підготовленого стека ремонту TI-LFA',
        objectives: [
          'Простежити співіснування LDP та SR-MPLS і тотожність міток (`16000 + index`).',
          'Дослідити превентивні записи `[Repair]` із `Adj-SID` у `show mpls forwarding-table` на квадратному кільці.'
        ],
        steps: [
          'Зберіть 4-маршрутизаторне квадратне кільце (`R1–R2–R3–R4`) на `C8000V` / `IOS-XR` з IS-IS `level-2-only`, `metric-style wide` та однаковим `SRGB 16000 23999` (`index 1..4`).',
          'Налаштуйте метрики `R1–R4–R3` асиметрично так, щоб класичний IP LFA не знаходив резерву для `R1 -> R3` через `R1–R2–R3`, потім увімкніть `fast-reroute per-prefix` та `fast-reroute ti-lfa`.',
          'Перегляньте `show mpls forwarding-table` і `show isis fast-reroute` на `R1`, щоб побачити попередньо сформований список ремонту `TI-LFA` (`Prefix-SID + Adj-SID`) для `R3`.'
        ]
      }
    },
    {
      title: 'Segment Routing (SR-MPLS Prefix/Adj-SID vs SRv6) i ochrona 50ms przez Topology-Independent LFA (TI-LFA)',
      designBrief:
        'Rozróżniaj SR-MPLS (Prefix-SID + Adj-SID w jednolitym SRGB) od SRv6 uSID na bazie IPv6, weryfikuj ochronę TI-LFA z unikaniem mikropętli oraz bezwzględnie przestrzegaj granic sprzętowych Catalyst 9500/9600 vs Cat8K/ASR1K.',
      overview:
        'Segment Routing (RFC 8402) eliminuje stan płaszczyzny sterowania LDP i RSVP-TE z rdzenia, zapisując uporządkowane instrukcje przekazywania („Segmenty” / SID) bezpośrednio w ogłoszeniach IS-IS lub OSPF. W **SR-MPLS** globalne indeksy `Prefix-SID` mapują się na wspólny Segment Routing Global Block (`SRGB 16000–23999`), wykorzystując istniejący krzem MPLS, a lokalne `Adj-SID` wskazują konkretne łącza; w **SRv6** (RFC 8986) skompresowane 128-bitowe nagłówki IPv6 `uSID` (`usid-f3216`) całkowicie zastępują enkapsulację MPLS. W połączeniu z **TI-LFA** i unikaniem mikropętli routery wyliczają gwarantowane bezpętlowe ścieżki pokonwergencyjne — pod warunkiem poszanowania twardych granic wsparcia między Catalyst 9500/9600 a Catalyst 8000/ASR1000.',
      keyConcepts: [
        {
          term: 'SR-MPLS Prefix-SID vs Adjacency-SID i spójność SRGB',
          detail:
            '`Prefix-SID` (`index <N>`) ma znaczenie globalne w domenie IGP i przekłada się na `Label = SRGB_Start + Index` (np. `16000 + 10 = 16010`). Identyczny `SRGB` (`16000–23999`) na każdym węźle upraszcza utrzymanie dzięki jednakowej etykiecie dla Loopbacka wszędzie, choć matematycznie nierówne SRGB działają z tłumaczeniem na przeskokach. `Adj-SID` ma zasięg lokalny z puli dynamicznej (`SRLB`) i identyfikuje konkretny fizyczny interfejs/sąsiada dla TE lub naprawy TI-LFA.'
        },
        {
          term: 'Programowanie sieci SRv6 i skompresowany uSID (usid-f3216)',
          detail:
            '`SRv6` zastępuje stosy etykiet MPLS natywnym przekazywaniem IPv6 (`Locator:Function:Arguments`), eliminując LDP i tabele MPLS LFIB. Cisco IOS-XE (`17.12.1a+`) wdraża format `uSID` (`usid-f3216` — `32-bitowy` prefiks bloku plus do sześciu `16-bitowych` micro-SID upakowanych wewnątrz jednego 128-bitowego adresu docelowego IPv6), radykalnie redukując narzut nagłówka SRH w BGP L3VPN, IS-IS i Flex-Algo.'
        },
        {
          term: 'TI-LFA (Topology-Independent LFA) i ochrona pokonwergencyjna',
          detail:
            'Klasyczny IP LFA (`RFC 5286`) często zawodzi w pierścieniach i kwadratach (`0–60%` pokrycia), a Remote-LFA wymaga docelowych sesji LDP. **TI-LFA** wylicza z LSDB dokładną **pokonwergencyjną** ścieżkę bez pętli dla 100% symetrycznych grafów i koduje krótką listę naprawczą `P/Q` (`1–2` dodatkowe `Prefix-SID` + `Adj-SID`) — dostarczając ochronę klasy `~50ms` WYŁĄCZNIE przy pod-10ms detekcji L1/BFD (nigdy nie gwarantując zera utraconych pakietów!).'
        },
        {
          term: 'Microloop Avoidance (opóźniona lista segmentów przy zbieżności)',
          detail:
            'Nawet z `TI-LFA` sąsiednie routery aktualizują FIB z kilkumilisekundowym rozrzutem, tworząc krótkie 10–50ms przejściowe mikropętle. Segment Routing Microloop Avoidance (`microloop avoidance segment-routing`) tymczasowo kieruje ruch przez bezpętlową listę segmentów SR, aż każdy router w IGP zakończy SPF.'
        },
        {
          term: 'Granice wsparcia platform: Catalyst 9500/9600 vs Catalyst 8000 / ASR1000',
          detail:
            'Kluczowy fakt sprzętowy w IOS-XE `17.15`: **SRv6 (`uSID-f3216`)**, **SRv6 Flex-Algo (`17.18+`)** i pełny stos **SR-TE / TI-LFA** to funkcje **routerów WAN/Edge IOS-XE** (**Catalyst 8200/8300/8500/8000V** i **ASR 1000 RP3 / ESP100-X / ESP200-X**, obok **IOS-XR**). Przełączniki kampusowe (**Catalyst 9500/9600** UADP 3.0 i Q200) obsługują klasyczny **MPLS LDP, L3VPN, 6PE/6VPE oraz IP FRR LFA**, ale NIE obsługują natywnej płaszczyzny danych SRv6 ani pełnego SRv6-TE/TI-LFA — zawsze sprawdzaj dokładny PID w Cisco Feature Navigator!'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: ustandaryzuj IS-IS `level-2-only` z `metric-style wide` (lub obszary OSPFv2 `segment-routing`), zarezerwuj spójny `SRGB 16000 23999` na każdym węźle SR-MPLS (bez kolizji z etykietami statycznymi czy dynamicznymi LDP) i zweryfikuj fizyczne MTU interfejsów (`9000` lub `>=1550`) pod wielosegmentowe stosy TI-LFA / nagłówki SRv6.',
        'Ograniczenia platformy: weryfikuj Cisco Feature Navigator per dokładny PID/ASIC: Catalyst 8200/8300/8500/C8000V oraz ASR1000 (`RP3/ESP-X`) obsługują SR-MPLS, SRv6 `usid-f3216` (`17.12.1a+`), IS-IS `TI-LFA` i microloop avoidance; przełączniki kampusowe Catalyst 9500/9600 obsługują klasyczny MPLS LDP/L3VPN (`b_1715_mpls_9500_cg.html`) oraz standardowy IP LFA FRR, NIE natywny SRv6 forwarding czy pełny SRv6-TE! Sprawdź też maksymalną głębokość etykiet (`MSD` — zwykle `3–6`).',
        'Ostrzeżenie o ryzyku operacyjnym: błędne założenie, że kampusowe rdzenie Catalyst 9500/9600 UADP wspierają bez zmian `SRv6` lub pełne `TI-LFA` tylko dlatego, że IOS-XE 17.x dzieli składnię CLI, prowadzi do kosztownych zmian projektu w trakcie zakupów! Tak samo nieuczciwe jest obiecywanie klientom „zerowej utraty pakietów dzięki 50ms TI-LFA” — wieloskokowe awarie L2 bez sprzętowego BFD nadal czekają na wygaśnięcie Hello (`sekundy` strat), a nawet fizyczne cięcie włókna daje `5–50ms+` zrzutu podczas przełączania LOS/ASIC.',
        'Deterministyczny rollback: podczas migracji LDP-na-SR-MPLS utrzymuj LDP równolegle (`segment-routing mpls` współistnieje z `mpls ldp`, gdzie `ldp` wygrywa domyślnie bez `sr-prefer`). Wycofanie następuje natychmiast po usunięciu `sr-prefer` (powrót do LDP) albo wyłączeniu `fast-reroute ti-lfa`.'
      ],
      cliTitles: [
        'Wzór IS-IS SR-MPLS, spójny SRGB, TI-LFA oraz fragment SRv6 uSID dla Catalyst 8300/8500',
        'Audyt SRGB, Prefix-SID, Adj-SID i naprawy TI-LFA z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show segment-routing mpls lb` potwierdza jednolity `SRGB: 16000 - 23999`, a `show mpls forwarding-table labels 16002` weryfikuje spójną etykietę `16002` (`16000 + index 2`) z wstępnie wyliczonym stosem `[Repair]` `TI-LFA` (`16003 + Adj-SID 24011`) zainstalowanym w płaszczyźnie przekazywania.',
      comparisonTable: {
        title: 'Porównanie SR-MPLS, SRv6 uSID, klasycznego LDP i wsparcia platform',
        headers: ['Cecha architektury', 'MPLS LDP (klasyczny)', 'SR-MPLS (RFC 8402 / 8660)', 'SRv6 uSID (RFC 8986)'],
        rows: [
          ['Protokoły sterowania', 'IGP + osobny `LDP TCP/646`', 'Wyłącznie IGP (TLV w IS-IS/OSPF)', 'Wyłącznie IGP (`IS-IS` IPv6 TLV); zero MPLS'],
          ['Nagłówek danych', '32-bitowe etykiety MPLS (losowe per węzeł)', '32-bitowe etykiety MPLS (`SRGB + Index`)', '128-bitowy IPv6 (skompresowany `usid-f3216`)'],
          ['Pokrycie Fast Reroute', 'Klasyczny LFA / Remote-LFA (wymaga tLDP)', '`TI-LFA` (100% pokrycia grafu bez tLDP)', '`TI-LFA` natywna ścieżka naprawcza IPv6'],
          ['Wsparcie Catalyst 9500/9600', 'Pełne LDP + L3VPN (`17.15` Adv)', 'Ograniczone / zależne od SKU (sprawdź FN; jest IP-LFA)', 'Nieobsługiwane dla płaszczyzny danych SRv6 WAN'],
          ['Catalyst 8300/8500 i ASR1K', 'Pełne LDP + L3VPN', 'Pełne SR-MPLS + TI-LFA + uLoop', 'Wsparcie od `17.12.1a+` (`usid-f3216`)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'W wielowężłowym rdzeniu SR-MPLS `show mpls forwarding-table` pokazuje różne etykiety wychodzące (`20002` vs `16002`) dla tego samego indeksu Prefix-SID `2`, psując naprawy TI-LFA',
          causes: [
            'Jeden węzeł miał niestandardowy `SRGB` (`20000–27999`) albo blok `SRGB` nie przydzielił zakresu `16000–23999` przy starcie z powodu kolizji z istniejącymi etykietami dynamicznymi LDP.'
          ],
          resolution: [
            'Sprawdź `show segment-routing mpls lb` na wszystkich węzłach w poszukiwaniu niezgodności SRGB.',
            'Ujednolić `global-block 16000 23999` wszędzie (planując okno serwisowe, gdy etykiety dynamiczne zajmują już `16000+`).'
          ]
        },
        {
          symptom:
            'Architekt kampusu próbuje wdrożyć szablony `segment-routing srv6` i IS-IS `ti-lfa` z `Catalyst 8500` na rdzeniowych przełącznikach `Catalyst 9500`, napotykając błędy CLI / brak wsparcia sprzętowego',
          causes: [
            'Kampusowe układy ASIC UADP na Catalyst 9500/9600 oraz zbiory funkcji IOS-XE 17.15 są zaprojektowane pod klasyczny MPLS LDP/L3VPN/SD-Access, a nie pod pełne potoki SRv6 uSID i SR-TE dostępne na Catalyst 8000 / ASR1000 / IOS-XR.'
          ],
          resolution: [
            'Zweryfikuj dokładną matrycę wsparcia PID w Cisco Feature Navigator przed zamrożeniem projektu.',
            'Pozostaw `SRv6`/`TI-LFA` na routerach Catalyst 8300/8500, ASR1K (`RP3/ESP-X`) lub IOS-XR, a na rdzeniach kampusowych Catalyst 9500/9600 wdrażaj klasyczny MPLS LDP + IP LFA FRR (lub VXLAN EVPN / SD-Access).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `TI-LFA` zapewnia 100% bezpętlowej ochrony łącza i węzła w dowolnych topologiach kwadratowych czy pierścieniowych, gdzie pokrycie standardowego RFC 5286 IP LFA spada do 0%?',
          a: 'Standardowy IP LFA dopuszcza sąsiada `N` jako ścieżkę zapasową tylko wtedy, gdy najkrótsza droga od `N` nie zawraca przez chronione łącze — co często zawodzi w symetrycznych pierścieniach, bo `N` trasuje z powrotem przez router główny. `TI-LFA` wprost wylicza z LSDB pokonwergencyjną najkrótszą ścieżkę i dokłada krótki `Segment List` (`Prefix-SID` do węzła `P` + `Adj-SID` do `Q`), wpychając pakiet od razu w bezpętlową przestrzeń po zbieżności bez sesji targeted LDP.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij operacyjną korzyść ze standaryzacji identycznego `SRGB` (`16000–23999`) w całej domenie SR-MPLS zamiast stosowania różnych SRGB z tłumaczeniem etykiet na każdym przeskoku.',
          a: 'Choć SR-MPLS matematycznie dopuszcza osobny `SRGB` na każdym routerze (przeliczając `Next-Hop SRGB Start + Index` przy każdej zamianie), heterogeniczne etykiety zamieniają analizę pcap, audyt LFIB i sprawdzanie stosów `TI-LFA` w koszmar diagnostyczny. Jednakowy blok `16000–23999` gwarantuje, że Prefix-SID `10` zawsze odpowiada etykiecie `16010` na każdym routerze.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli sponsor projektu oczekuje „SRv6 z 50ms bezstratnym TI-LFA” od końca do końca na przełącznikach Catalyst 9500-48Y4C i routerach WAN Catalyst 8300, jakie dwa fakty techniczne musisz natychmiast skorygować?',
          a: 'Po pierwsze, **granice platformowe**: `SRv6 uSID` (`17.12.1a+`) i pełny `SRv6-TE`/`TI-LFA` to funkcje routerów **Catalyst 8000 / ASR 1000 / IOS-XR** — przełączniki Catalyst 9500 obsługują klasyczny MPLS LDP/L3VPN oraz IP LFA, lecz NIE natywny SRv6 data plane. Po drugie, **uczciwość w sprawie zbieżności**: ochrona `50ms` wymaga pod-10ms detekcji L1/BFD i nadal wiąże się ze stratą ramek w trakcie `5–50ms` przełączenia — żaden protokół nie daje „zerowej utraty pakietów”.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak skompresowany `uSID` w SRv6 (`usid-f3216`) omija wysoki narzut MTU, który ograniczał wczesne wdrożenia pełnych 128-bitowych nagłówków Segment Routing Header (`SRH`)?',
          a: 'Klasyczny SRv6 umieszczał jeden pełny `16-bajtowy` (128-bitowy) IPv6 SID na każdy przeskok wewnątrz nagłówka `SRH`, powiększając 5-skokową ścieżkę o `80+ bajtów`. `uSID` (`usid-f3216`) rezerwuje wspólny `32-bitowy` prefiks bloku i upycha do sześciu kompaktowych `16-bitowych` micro-SID bezpośrednio wewnątrz standardowego `128-bitowego` adresu docelowego IPv6 (`0 bajtów SRH`), przesuwając segmenty przy użyciu klasycznego LPM IPv6.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja mapowania SR-MPLS Prefix-SID SRGB i wstępnie wyliczonego stosu naprawczego TI-LFA',
        objectives: [
          'Zaobserwować bezproblemowe współistnienie LDP i SR-MPLS oraz identyczność etykiet (`16000 + index`).',
          'Zbadać prewencyjne wpisy `[Repair]` z `Adj-SID` w `show mpls forwarding-table` na topologii kwadratowej.'
        ],
        steps: [
          'Zbuduj pierścień z 4 routerów (`R1–R2–R3–R4`) na `C8000V` / `IOS-XR` z IS-IS `level-2-only`, `metric-style wide` oraz spójnym `SRGB 16000 23999` (`index 1..4`).',
          'Ustaw metryki `R1–R4–R3` asymetrycznie tak, aby klasyczny IP LFA nie miał zapasu dla `R1 -> R3` przez `R1–R2–R3`, a następnie włącz `fast-reroute per-prefix` i `fast-reroute ti-lfa`.',
          'Sprawdź `show mpls forwarding-table` oraz `show isis fast-reroute` na `R1`, aby zobaczyć wstępnie wyliczoną listę naprawczą `TI-LFA` (`Prefix-SID + Adj-SID`) chroniącą `R3`.'
        ]
      }
    }
  );

  // -------------------------------------------------------------------------
  // 16. rt-sdwan-wan-handover-bgp-omp
  // -------------------------------------------------------------------------
  regTopic(
    'cisco',
    'rt-sdwan-wan-handover-bgp-omp',
    {
      title: 'Запобігання петлям при взаємній редистрибуції OMP <-> BGP/OSPF на сервісній стороні Catalyst SD-WAN cEdge (C8000V/C8300)',
      designBrief:
        'Унеможливлюйте катастрофічні петлі між оверлеєм і локальною мережею на подвійних хабах та філіях SD-WAN cEdge, опанувавши поведінку AD 251/252 в OMP, автоматичне тегування OSPF DN-bit RFC 4577 та BGP Site-of-Origin (SoO), propagate-aspath і overlay-as.',
      overview:
        'Розгортання пари резервованих маршрутизаторів Catalyst SD-WAN cEdge (`C8300` / `C8000V`) у кампусному ядрі чи ЦОД вимагає взаємної редистрибуції між оверлеєм SD-WAN (**OMP**, Administrative Distance `251`) і локальною маршрутизацією сервісної сторони (**BGP** або **OSPF** у `Service VPN`). Без жорсткого захисту від петель маршрути, анонсовані з `cEdge-1` у ядро LAN, відбиваються комутатором або файрволом до `cEdge-2` й інжектуються назад в OMP — спричиняючи міжсайтові чорні діри чи нескінченну осциляцію оверлею. IOS-XE SD-WAN поєднує `DN-bit` RFC 4577 / `Domain-ID` для OSPF з автоматичним `Site-of-Origin (SoO)` (`SDWAN Down` `AD 252`), `propagate-aspath` та `overlay-as` для BGP.',
      keyConcepts: [
        {
          term: 'OMP AD 251 проти локальних BGP/OSPF та SDWAN-Down AD 252',
          detail:
            'Архітектурно Catalyst SD-WAN призначає маршрутам `OMP` адміністративну відстань `251` (`252` для маршрутів із прапорцем Down), щоб локальні сервісні маршрути (`eBGP 20`, `OSPF 110`, `iBGP 200`) ЗАВЖДИ перемагали оверлей OMP для локальних префіксів. Якщо `cEdge-2` отримує маршрут походження OMP, відбитий назад із локальної LAN із відповідним Site-ID `SoO`, IOS-XE позначає його `SDWAN Down` (`AD 252`), віддаючи перевагу валідному OMP (`251`) і блокуючи реін’єкцію в OMP.'
        },
        {
          term: 'Захист OSPF на сервісній стороні (RFC 4577 DN-Bit і Domain-ID)',
          detail:
            'Коли `cEdge-1` редистрибує маршрути OMP у процес OSPF Service-VPN (`redistribute omp`), IOS-XE автоматично виставляє **DN-bit** (`Down Bit` = 1) на Type-3/Type-5/Type-7 LSA (`RFC 4577`). Отримавши ці LSA від кампусного ядра Catalyst 9500, `cEdge-2` розпізнає `DN-bit`, відмовляється інсталювати/передавати їх назад в OMP і блокує петлю `OMP -> OSPF -> OMP` — ЯКЩО тільки проміжний старий маршрутизатор або файрвол не знімає DN-bit (тоді обов’язкові явні теги `route-map`!).'
        },
        {
          term: 'Захист BGP на сервісній стороні (SoO, propagate-aspath та overlay-as)',
          detail:
            'Оскільки BGP не має DN-біта як OSPF, Catalyst SD-WAN автоматично додає Extended Community **Site-of-Origin (`SoO`)** за `site-id` cEdge при редистрибуції OMP у BGP (`redistribute omp`). Для сайтів зі стиками до зовнішніх MPLS-доменів, де `SoO` може зрізатися, `propagate-aspath` переносить реальний `AS_PATH` BGP усередині OMP крізь усю фабрику SD-WAN, а глобальний `sdwan -> omp -> overlay-as <ASN>` додає єдиний ASN SD-WAN у шляхи BGP.'
        },
        {
          term: 'Підводні камені передачі сервісної сторони cEdge через iBGP проти eBGP',
          detail:
            'Піринг cEdge із ядром Catalyst 9500 по **eBGP** (`AD 20`) чисто б’є `OMP (251)` — тоді як **iBGP** (`AD 200`) локально все ще б’є `OMP (251)` (`200 < 251`), проте потребує суворого проходження `send-community extended` (для `SoO`) через усі комутатори ядра / route reflector без змін.'
        },
        {
          term: 'Взаємодія TLOC-Extension на парі cEdge з OMP Graceful Restart',
          detail:
            'При розгортанні двох cEdge із `TLOC-extension` і взаємною редистрибуцією BGP/OSPF узгодьте `omp graceful-restart` (`12 годин` типово) із таймерами BGP/OSPF і обов’язково ставте вихідні фільтри `prefix-list` / `route-map` на `redistribute bgp` / `redistribute ospf` в `sdwan omp`, щоб локальні транзитні підмережі або `0.0.0.0/0` не потрапили в кожну філію.'
        }
      ],
      architectureDetails: [
        'Передумови: призначайте **ідентичний** `site-id` обом cEdge в одній фізичній локації (критично обов’язково для автоматичного блокування петель BGP `SoO` — різні `site-id` миттєво ламають `SoO`!), увімкніть `send-community both` / `extended` на всіх сервісних пірах BGP та обмежуйте обидва напрямки `redistribute` явними `route-map` / `ip prefix-list` власності сайту.',
        'Обмеження платформи: Catalyst 8200/8300/8500 та Catalyst 8000V під IOS-XE SD-WAN `17.15` (Controller Mode під керуванням Catalyst SD-WAN Manager `20.15`) суворо регулюються шаблонами/Configuration Groups — у Controller Mode ніколи не редагуйте сервісні `router bgp` чи `router ospf` напряму через локальний CLI без оновлення vManage, інакше контролер перезапише або відхилить розбіжність. Контролюйте й ліміти маршрутів `OMP` (`2,000–10,000+` залежно від ОЗП C8200 проти C8300/C8500).',
        'Попередження про операційний ризик: призначення **різних** `site-id` (`1001` і `1002`) двом cEdge, підключеним до спільного VLAN кампусного ядра, повністю вимикає захист `SoO` — відкриваючи пряму петлю `cEdge-1` -> Ядро кампусу -> `cEdge-2` -> OMP! Так само небезпечно покладатися лише на `DN-bit` у OSPF `Service VPN`, якщо між двома cEdge стоїть файрвол або застарілий маршрутизатор, що затирає `DN-bit` без резервних тегів (`set tag` / `deny tag`).',
        'Детермінований відкат: використовуйте вбудований у Catalyst SD-WAN Manager **Automatic Configuration Rollback Timer** (захист `control-connection`): якщо помилковий шаблон BGP/OSPF/OMP розірве керуюче з’єднання cEdge із Controller (`vSmart`/`vManage`) довше за таймер (`5 хв` типово), cEdge автоматично відкотиться до останньої справної конфігурації.'
      ],
      cliTitles: [
        'Конфігурація Service VPN 10 cEdge для петлезахищеної взаємної передачі OMP <-> BGP і OSPF',
        'Перевірка маршруту OMP, SoO/AS-Path і OSPF DN-Bit зі змодельованим виводом'
      ],
      expected:
        'Simulated evidence: `show sdwan omp routes vpn 10 detail` підтверджує збереження `AS-Path` (`65250`) і `Overlay-AS: 65400`, тоді як `show ip bgp vrf 10` на `Hub-cEdge2` виявляє `SoO:65100:100` (`SDWAN-Down: matches local site-id 100`), блокуючи повторну ін’єкцію відбитого маршруту назад в OMP.',
      comparisonTable: {
        title: 'Механізми запобігання петлям на сервісній стороні Catalyst SD-WAN',
        headers: ['Сервісний протокол', 'Основний вбудований захист', 'Додаткове підсилення', 'Причина збою при помилці налаштування'],
        rows: [
          ['OSPF (`Service VPN`)', 'Автоматичний `DN-bit` (`RFC 4577`) при `redistribute omp`', 'Явні теги `route-map` + `domain-id`', 'Петля, якщо файрвол або старий маршрутизатор стирає `DN-bit`'],
          ['BGP (`Service VPN`)', 'Автоматичний `SoO` (`site-id`) + `SDWAN-Down AD 252`', '`propagate-aspath` + `overlay-as`', 'Петля за різних `site-id` на парі cEdge або вимкненого `send-community extended`'],
          ['EIGRP (`Service VPN`)', 'Автоматичне тегування `SoO` (`site-id`)', 'Явні `ip prefix-list` власності сайту', 'Субоптимальний транзит при незбігу site-id на парі cEdge']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Після додавання другого `C8300` (`Hub-cEdge2`) у двоканальне ядро кампусу SD-WAN із BGP трафік віддалених філій періодично перестрибує між `Hub-cEdge1` і `Hub-cEdge2` крізь кампусне ядро',
          causes: [
            '`Hub-cEdge2` отримав `site-id 101` замість `site-id 100` (зруйнувавши розпізнавання петлі `SoO`), або на BGP-пірингу кампусного комутатора відсутній `send-community extended`.'
          ],
          resolution: [
            'Перевірте ідентичність `site-id` на обох хабах cEdge (`show sdwan running-config system`), увімкніть `send-community extended` на всіх сервісних пірах BGP і налаштуйте `overlay-as` + `redistribute omp propagate-aspath`.'
          ]
        },
        {
          symptom:
            'Взаємна редистрибуція `OMP <-> OSPF` на двох cEdge, розділених L3-файрволом у `Service VPN 10`, утворює цикл `OMP -> OSPF -> Firewall -> OMP`',
          causes: [
            'Проміжний файрвол використовує два окремі процеси OSPF чи редистрибуцію між зонами без збереження RFC 4577 `DN-bit`, через що `Hub-cEdge2` сприймає маршрут як свіжу зовнішню LSA і повертає його в OMP.'
          ],
          resolution: [
            'Додайте в шаблони OSPF у SD-WAN Manager явну двонаправлену політику тегів `route-map` (`set tag 65400` на `OMP -> OSPF` і `deny match tag 65400` на `OSPF -> OMP`) разом із жорстким `ip prefix-list` сайту.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому призначення різних номерів `site-id` (`100` і `101`) двом Catalyst SD-WAN cEdge, підключеним до спільного кампусного BGP-ядра, миттєво руйнує захист від петель?',
          a: 'Catalyst SD-WAN формує Extended Communities BGP `Site-of-Origin (SoO)` безпосередньо з `site-id` кожного маршрутизатора та звіряє збіг `site-id` (`SDWAN-Down` / `AD 252`), щоб розпізнати маршрути, що вийшли з `cEdge-1` у локальну LAN і повернулися на `cEdge-2`. Різні `site-id` змушують `cEdge-2` сприймати відбиті префікси `cEdge-1` як маршрути з чужого майданчика й одразу вкидати їх назад в OMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Під час взаємної редистрибуції `OMP <-> BGP` на cEdge (`C8300`) поясніть окрему роль `SoO`, `propagate-aspath` та `overlay-as` — і чому самого `SoO` недостатньо при стику з багатокроковим старим MPLS.',
          a: '`SoO` надійно зупиняє локальне відбиття (`cEdge-1 -> LAN -> cEdge-2 -> OMP`), доки extended communities проходять незмінно. Але якщо префікс перетинає старий шлюз MPLS або іншого провайдера, який вирізає extended communities чи проходить крізь інший AS, `SoO` зникає. `propagate-aspath` зберігає справжній `AS_PATH` BGP усередині OMP, а `overlay-as <ASN>` додає виділений ASN SD-WAN у BGP, щоб нативна перевірка петель `AS_PATH` у BGP спрацювала скрізь.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `OMP` має типову адміністративну відстань `251` на Catalyst SD-WAN cEdge замість `110` чи `20`, і що відбувається, якщо `eBGP` (`AD 20`) або `OSPF` (`AD 110`) вивчають локальний префікс сайту через локальну мережу?',
          a: 'Призначення `OMP` відстані `AD 251` гарантує, що локальні сервісні IGP (`OSPF 110`, `EIGRP 90/170`) і `BGP` (`eBGP 20`, `iBGP 200`) завжди перемагають віддалені оверлейні маршрути OMP для префіксів, доступних всередині локального кампусу. Гірше за OMP стоять лише маршрути `SDWAN-Down` (`AD 252`), не дозволяючи відбитій локальній копії чужого префікса перебити валідну досяжність по OMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженер ніколи не повинен покладатися виключно на автоматичний `DN-bit` RFC 4577 в OSPF, якщо між двома cEdge у спільному `Service VPN` розташований сторонній файрвол?',
          a: 'Придушення петель через `DN-bit` RFC 4577 діє лише тоді, коли кожен проміжний вузол у домені OSPF прозоро зберігає `DN-bit` у LSA. Якщо проміжний NGFW термінує OSPF в одній зоні й редистрибує в іншу (або не підтримує прозорість `DN-bit`), біт губиться — тож поєднання `OMP -> OSPF` із явним `route-map` (`set tag` / `deny match tag`) та фільтрами `ip prefix-list` забезпечує детермінований захист.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка захисту від петель OMP <-> BGP SoO та OSPF DN-Bit на сервісній стороні SD-WAN cEdge',
        objectives: [
          'Зафіксувати автоматичне блокування `SoO` (`SDWAN-Down`) у `show ip bgp vrf 10` при однаковому `site-id` на двох cEdge.',
          'Перевірити видимість `propagate-aspath` + `overlay-as` та резервне тегування `route-map` для OSPF.'
        ],
        steps: [
          'Розгорніть два `C8000V` cEdge (`site-id 100`) у пірингу `Service VPN 10` eBGP (`send-community extended`) зі спільним кампусним комутатором Catalyst.',
          'Подайте `10.50.0.0/16` з віддаленого офісу `site-id 200` через OMP (`overlay-as 65400`, `propagate-aspath`) і простежте маршрут `cEdge1` -> Кампусний комутатор -> `cEdge2`.',
          'Перегляньте `show ip bgp vrf 10 10.50.0.0/16` на `cEdge2`, підтвердивши позначку `SoO:65100:100` (`SDWAN-Down` `AD 252`), яка блокує повернення префікса до `vSmart`.'
        ]
      }
    },
    {
      title: 'Zapobieganie pętlom przy wzajemnej redystrybucji OMP <-> BGP/OSPF po stronie serwisowej Catalyst SD-WAN cEdge (C8000V/C8300)',
      designBrief:
        'Eliminuj katastrofalne pętle między nakładką a siecią LAN na redundantnych hubach i oddziałach SD-WAN cEdge, opanowując mechanikę AD 251/252 w OMP, automatyczne znakowanie OSPF DN-bit RFC 4577 oraz BGP Site-of-Origin (SoO), propagate-aspath i overlay-as.',
      overview:
        'Wdrożenie pary redundantnych routerów Catalyst SD-WAN cEdge (`C8300` / `C8000V`) w rdzeniu kampusu lub centrum danych wymaga wzajemnej redystrybucji między nakładką SD-WAN (**OMP**, Administrative Distance `251`) a lokalnym routingiem po stronie serwisowej (**BGP** lub **OSPF** w `Service VPN`). Bez rygorystycznej ochrony trasy rozgłoszone z `cEdge-1` do rdzenia LAN wracają przez przełącznik lub zaporę do `cEdge-2` i zostają ponownie wstrzyknięte do OMP — powodując czarne dziury w wielu oddziałach lub ciągłe oscylacje nakładki. IOS-XE SD-WAN łączy `DN-bit` RFC 4577 / `Domain-ID` dla OSPF z automatycznym `Site-of-Origin (SoO)` (`SDWAN Down` `AD 252`), `propagate-aspath` oraz `overlay-as` dla BGP.',
      keyConcepts: [
        {
          term: 'OMP AD 251 vs lokalne BGP/OSPF oraz SDWAN-Down AD 252',
          detail:
            'Z założenia Catalyst SD-WAN nadaje trasom `OMP` dystans administracyjny `251` (`252` dla tras z flagą Down), dzięki czemu lokalne trasy serwisowe (`eBGP 20`, `OSPF 110`, `iBGP 200`) ZAWSZE wygrywają z nakładką OMP dla prefiksów lokalnych. Gdy `cEdge-2` odbiera trasę pochodzącą z OMP, odbitą z lokalnego LAN-u ze zgodnym Site-ID `SoO`, IOS-XE oznacza ją jako `SDWAN Down` (`AD 252`), przedkładając poprawne OMP (`251`) i blokując ponowne wstrzyknięcie do OMP.'
        },
        {
          term: 'Ochrona OSPF po stronie serwisowej (RFC 4577 DN-Bit i Domain-ID)',
          detail:
            'Gdy `cEdge-1` redystrybuuje trasy OMP do procesu OSPF w Service-VPN (`redistribute omp`), IOS-XE automatycznie ustawia **DN-bit** (`Down Bit` = 1) na LSA Type-3/Type-5/Type-7 (`RFC 4577`). Po odebraniu tych LSA z rdzenia Catalyst 9500 router `cEdge-2` wykrywa `DN-bit`, odmawia instalacji/ponownego wstrzyknięcia do OMP i zatrzymuje pętlę `OMP -> OSPF -> OMP` — CHYBA ŻE pośrednia zapora lub stary router kasuje DN-bit (wówczas obowiązkowe są jawne tagi `route-map`!).'
        },
        {
          term: 'Ochrona BGP po stronie serwisowej (SoO, propagate-aspath i overlay-as)',
          detail:
            'Ponieważ BGP nie ma bitu DN jak OSPF, Catalyst SD-WAN automatycznie dokleja Extended Community **Site-of-Origin (`SoO`)** wyliczone z `site-id` cEdge przy redystrybucji OMP do BGP (`redistribute omp`). W środowiskach stykających się ze starszym MPLS-em, gdzie `SoO` może zostać wycięte, `propagate-aspath` przenosi prawdziwy `AS_PATH` BGP przez nakładkę OMP, a globalne `sdwan -> omp -> overlay-as <ASN>` dopisuje wspólny ASN SD-WAN do ścieżek BGP.'
        },
        {
          term: 'Pułapka styku cEdge po stronie serwisowej przez iBGP vs eBGP',
          detail:
            'Peering cEdge z rdzeniem Catalyst 9500 przez **eBGP** (`AD 20`) czysto wygrywa z `OMP (251)` — podczas gdy **iBGP** (`AD 200`) lokalnie również bije `OMP (251)` (`200 < 251`), lecz wymaga bezwzględnego przenoszenia `send-community extended` (dla `SoO`) przez wszystkie przełączniki rdzenia i Route Reflectory bez modyfikacji.'
        },
        {
          term: 'Interakcja TLOC-Extension na parze cEdge z OMP Graceful Restart',
          detail:
            'Przy wdrażaniu dwóch cEdge z `TLOC-extension` i dwukierunkową redystrybucją BGP/OSPF uzgodnij `omp graceful-restart` (`12 godzin` domyślnie) z timerami BGP/OSPF oraz zawsze stosuj filtry wyjściowe `prefix-list` / `route-map` na `redistribute bgp` / `redistribute ospf` w `sdwan omp`, aby lokalne podsieci tranzytowe lub `0.0.0.0/0` nie wyciekły do każdego oddziału.'
        }
      ],
      architectureDetails: [
        'Warunki wstępne: skonfiguruj **identyczne** wartości `site-id` na obu routerach cEdge w tej samej fizycznej lokalizacji (warunek krytyczny dla automatycznego blokowania pętli BGP `SoO` — rozbieżne `site-id` natychmiast unieważniają `SoO`!), włącz `send-community both` / `extended` na każdym sąsiedztwie BGP po stronie serwisowej i ogranicz oba kierunki `redistribute` jawnymi listami `route-map` / `ip prefix-list` własności lokalizacji.',
        'Ograniczenia platformy: Catalyst 8200/8300/8500 oraz Catalyst 8000V z IOS-XE SD-WAN `17.15` (tryb Controller zarządzany przez Catalyst SD-WAN Manager `20.15`) podlegają ścisłej kontroli szablonów/Configuration Groups — w trybie Controller nigdy nie edytuj `router bgp` ani `router ospf` bezpośrednio lokalnym CLI bez aktualizacji vManage, bo kontroler nadpisze lub odrzuci rozjazd. Kontroluj też skalę tras `OMP` (`2,000–10,000+` zależnie od RAM C8200 vs C8300/C8500).',
        'Ostrzeżenie o ryzyku operacyjnym: nadanie **różnych** `site-id` (`1001` vs `1002`) dwóm routerom cEdge podłączonym do wspólnego VLAN-u rdzenia kampusu całkowicie wyłącza ochronę `SoO` — otwierając bezpośrednią pętlę `cEdge-1` -> Rdzeń kampusu -> `cEdge-2` -> OMP! Równie niebezpieczne jest poleganie wyłącznie na `DN-bit` w OSPF `Service VPN`, jeśli między cEdge stoi zapora lub starszy router kasujący `DN-bit` bez rezerwowych tagów (`set tag` / `deny tag`).',
        'Deterministyczny rollback: korzystaj z wbudowanego w Catalyst SD-WAN Manager **Automatic Configuration Rollback Timer** (ochrona `control-connection`): jeśli wadliwy szablon BGP/OSPF/OMP zerwie połączenie sterujące cEdge z Controllerem (`vSmart`/`vManage`) ponad limit czasu (`5 min` domyślnie), cEdge samoczynnie przywróci ostatnią działającą konfigurację.'
      ],
      cliTitles: [
        'Konfiguracja Service VPN 10 cEdge dla bezpiecznej wzajemnej redystrybucji OMP <-> BGP i OSPF',
        'Weryfikacja trasy OMP, SoO/AS-Path i OSPF DN-Bit z symulowanym wyjściem'
      ],
      expected:
        'Simulated evidence: `show sdwan omp routes vpn 10 detail` potwierdza przeniesienie `AS-Path` (`65250`) i `Overlay-AS: 65400`, a `show ip bgp vrf 10` na `Hub-cEdge2` wykrywa `SoO:65100:100` (`SDWAN-Down: matches local site-id 100`), odmawiając ponownego wstrzyknięcia odbitej trasy do OMP.',
      comparisonTable: {
        title: 'Mechanizmy zapobiegania pętlom po stronie serwisowej Catalyst SD-WAN',
        headers: ['Protokół serwisowy', 'Główna wbudowana ochrona', 'Dodatkowe wzmocnienie', 'Przyczyna awarii przy błędzie'],
        rows: [
          ['OSPF (`Service VPN`)', 'Automatyczny `DN-bit` (`RFC 4577`) przy `redistribute omp`', 'Jawne tagi `route-map` + `domain-id`', 'Pętla, gdy zapora lub stary router usuwa `DN-bit`'],
          ['BGP (`Service VPN`)', 'Automatyczne `SoO` (`site-id`) + `SDWAN-Down AD 252`', '`propagate-aspath` + `overlay-as`', 'Pętla przy różnych `site-id` na parze cEdge lub bez `send-community extended`'],
          ['EIGRP (`Service VPN`)', 'Automatyczne znakowanie `SoO` (`site-id`)', 'Jawne listy `ip prefix-list` lokalizacji', 'Nieoptymalny tranzyt przy rozbieżnym site-id na parze cEdge']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Po dodaniu drugiego `C8300` (`Hub-cEdge2`) do dwuhomowanego rdzenia kampusu SD-WAN z BGP ruch zdalnych oddziałów okresowo przeskakuje między `Hub-cEdge1` a `Hub-cEdge2` przez rdzeń LAN',
          causes: [
            '`Hub-cEdge2` otrzymał `site-id 101` zamiast `site-id 100` (psując wykrywanie pętli `SoO`) albo na sesji BGP przełącznika kampusowego zabrakło `send-community extended`.'
          ],
          resolution: [
            'Sprawdź zgodność `site-id` na obu hubach cEdge (`show sdwan running-config system`), włącz `send-community extended` na wszystkich sąsiadach BGP po stronie serwisowej i skonfiguruj `overlay-as` + `redistribute omp propagate-aspath`.'
          ]
        },
        {
          symptom:
            'Wzajemna redystrybucja `OMP <-> OSPF` na dwóch cEdge oddzielonych zaporą L3 w `Service VPN 10` wywołuje pętlę `OMP -> OSPF -> Firewall -> OMP`',
          causes: [
            'Pośrednia zapora prowadzi dwa osobne procesy OSPF lub redystrybucję między strefami bez zachowania RFC 4577 `DN-bit`, przez co `Hub-cEdge2` uznaje trasę za nową zewnętrzną LSA i wpuszcza ją do OMP.'
          ],
          resolution: [
            'Dodaj w szablonach OSPF w SD-WAN Manager jawną dwukierunkową politykę tagów `route-map` (`set tag 65400` dla `OMP -> OSPF` oraz `deny match tag 65400` dla `OSPF -> OMP`) obok ścisłych list `ip prefix-list` lokalizacji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nadanie różnych numerów `site-id` (`100` i `101`) dwóm routerom Catalyst SD-WAN cEdge podpiętym do wspólnego rdzenia BGP w kampusie natychmiast łamie ochronę przed pętlami?',
          a: 'Catalyst SD-WAN wylicza Extended Community BGP `Site-of-Origin (SoO)` bezpośrednio z `site-id` każdego routera i sprawdza zgodność `site-id` (`SDWAN-Down` / `AD 252`), aby rozpoznać trasy wypuszczone przez `cEdge-1` do lokalnego LAN-u i odbite z powrotem do `cEdge-2`. Różne `site-id` sprawiają, że `cEdge-2` traktuje odbite prefiksy `cEdge-1` jako pochodzące z innej lokalizacji i od razu wstrzykuje je z powrotem do OMP.',
          difficulty: 'Principal'
        },
        {
          q: 'Podczas wzajemnej redystrybucji `OMP <-> BGP` na cEdge (`C8300`) wyjaśnij odrębną rolę `SoO`, `propagate-aspath` oraz `overlay-as` — i dlaczego samo `SoO` zawodzi na styku z wieloskokowym starszym MPLS.',
          a: '`SoO` skutecznie blokuje lokalne odbicie (`cEdge-1 -> LAN -> cEdge-2 -> OMP`), dopóki extended communities przechodzą bez zmian. Jeśli jednak prefiks przechodzi przez bramę migracyjną MPLS lub operatora wycinającego extended communities albo przez inny AS, `SoO` znika. `propagate-aspath` przenosi prawdziwy `AS_PATH` BGP przez OMP, a `overlay-as <ASN>` dopisuje dedykowany ASN SD-WAN w BGP, dzięki czemu natywna kontrola pętli `AS_PATH` zadziała w dowolnym miejscu.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `OMP` ma domyślny dystans administracyjny `251` na Catalyst SD-WAN cEdge zamiast `110` lub `20`, i co się dzieje, gdy `eBGP` (`AD 20`) albo `OSPF` (`AD 110`) uczą się własnego prefiksu lokalizacji z sieci LAN?',
          a: 'Ustawienie `OMP` na `AD 251` gwarantuje, że lokalne protokoły serwisowe IGP (`OSPF 110`, `EIGRP 90/170`) oraz `BGP` (`eBGP 20`, `iBGP 200`) zawsze wygrywają ze zdalnymi trasami nakładki OMP dla prefiksów osiągalnych wewnątrz lokalnego kampusu. Gorszy od OMP jest jedynie status `SDWAN-Down` (`AD 252`), blokując sytuację, w której odbita lokalna kopia obcego prefiksu nadpisałaby prawidłową osiągalność przez OMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynier nie może polegać wyłącznie na automatycznym bicie `DN-bit` RFC 4577 w OSPF, gdy między dwoma cEdge we wspólnym `Service VPN` stoi zapora innego producenta?',
          a: 'Tłumienie pętli przez `DN-bit` RFC 4577 działa wyłącznie wtedy, gdy każdy węzeł w domenie OSPF bez zmian zachowuje `DN-bit` w LSA. Jeśli pośredni NGFW terminuje OSPF w jednej strefie i redystrybuuje do drugiej (lub nie wspiera przezroczystości `DN-bit`), bit ginie — dlatego zestawienie `OMP -> OSPF` z jawnym `route-map` (`set tag` / `deny match tag`) oraz filtrami `ip prefix-list` daje deterministyczną odporność na pętle.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja ochrony przed pętlami OMP <-> BGP SoO i OSPF DN-Bit na cEdge SD-WAN',
        objectives: [
          'Zaobserwować automatyczne blokowanie `SoO` (`SDWAN-Down`) w `show ip bgp vrf 10` przy wspólnym `site-id` na parze cEdge.',
          'Zweryfikować widoczność `propagate-aspath` + `overlay-as` oraz rezerwowe tagowanie `route-map` dla OSPF.'
        ],
        steps: [
          'Uruchom dwa `C8000V` cEdge (`site-id 100`) zestawiające eBGP w `Service VPN 10` (`send-community extended`) ze wspólnym przełącznikiem Catalyst w kampusie.',
          'Wstrzyknij `10.50.0.0/16` ze zdalnego oddziału `site-id 200` przez OMP (`overlay-as 65400`, `propagate-aspath`) i prześledź trasę `cEdge1` -> Przełącznik kampusu -> `cEdge2`.',
          'Sprawdź `show ip bgp vrf 10 10.50.0.0/16` na `cEdge2`, potwierdzając wpis `SoO:65100:100` (`SDWAN-Down` `AD 252`), który blokuje powrót prefiksu do `vSmart`.'
        ]
      }
    }
  );
})();
