// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory 5 (AAR, QoS & AppQoE) Localization (13 Topics)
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
    'sdwan-aar-qos-appqoe',
    {
      name: 'Application-Aware Routing (AAR), QoS та інженерія AppQoE',
      summary:
        'Проєктування промислових класів SLA, розрахунок BFD poll/multiplier, гістерезис деградації проти повної відмови, резервний вибір preferred-color, затримка першого пакета NBAR2, 4/6/8-черговий LLQ/CBWFQ, адаптивний і потунельний QoS, копіювання DSCP у зовнішній заголовок, розрахунок пропускної здатності WAN і налаштування AppQoE TCP/DRE/FEC.'
    },
    {
      name: 'Application-Aware Routing (AAR), QoS oraz inżynieria AppQoE',
      summary:
        'Projektowanie produkcyjnych klas SLA, matematyka BFD poll/multiplier, histereza degradacji vs całkowitej awarii, wybór zapasowy preferred-color, opóźnienie pierwszego pakietu NBAR2, 4/6/8-kolejkowy LLQ/CBWFQ, adaptacyjny i pertunelowy QoS, kopiowanie DSCP do nagłówka zewnętrznego, planowanie pasma WAN oraz strojenie AppQoE TCP/DRE/FEC.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-aar-sla-class-design
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-aar-sla-class-design',
    {
      title: 'Проєктування класів SLA для AAR — пороги затримки, втрат і джитера для голосу, ERP та відео',
      designBrief:
        'Визначте реалістичні класи SLA для Application-Aware Routing (AAR) без частих перемикань для голосу в реальному часі, інтерактивного відео, транзакцій ERP і масової реплікації через різнорідні транспорти MPLS, DIA та LTE/5G.',
      overview:
        '**Клас SLA в AAR** визначає максимально допустимі **втрати пакетів (%)**, **односторонню або RTT-затримку (мс)** та **джитер (мс)**, які безперервно вимірюються пробами BFD у кожному тунелі IPsec/GRE між граничними маршрутизаторами SD-WAN. Надто жорсткі пороги спричиняють постійні перемикання тунелів і розриви сеансів під час незначних мікросплесків у провайдера; надто м’які пороги залишають користувачів із переривчастим звуком VoIP або тайм-аутами ERP на деградованих каналах.',
      keyConcepts: [
        {
          term: 'Узгодження порогів із вимогами застосунків',
          detail:
            'Голос у реальному часі (G.711/G.729/Opus) зазвичай потребує `loss <= 1%`, `latency <= 150 ms` (RTT, або ~75 ms одностороннього бюджету) і `jitter <= 30 ms`. Інтерактивне відео допускає дещо вищий джитер і втрати (~200 ms RTT, 1–2% втрат, 50 ms джитера), тоді як ERP на базі TCP (SAP/Oracle) насамперед чутливий до втрат пакетів (`<= 1–2%`) і передбачуваної затримки (`<= 250–300 ms`).'
        },
        {
          term: 'Урахування базових параметрів транспорту',
          detail:
            'Класи SLA мають бути реалістичними для **фізичної географії** та **типу транспорту**. Застосування SLA `latency 50 ms` до трансатлантичної філії на MPLS/інтернеті гарантує постійне порушення SLA і перехід у резервний режим. Групуйте майданчики в регіональні рівні SLA (внутрішньорегіональний, міжконтинентальний, супутниковий/LTE).'
        },
        {
          term: 'App Probe Class і узгодження DSCP',
          detail:
            'За замовчуванням проби BFD AAR працюють із DSCP `48` (CS6) або в черзі керування. Якщо ISP обробляє CS6 інакше, ніж користувацький трафік EF/AF, результати проб спотворюють реальний досвід застосунків. Використовуйте `app-probe-class`, щоб зіставити вимірювання SLA з відповідним класом пересилання/DSCP там, де це підтримується.'
        }
      ],
      architectureDetails: [
        {
          title: 'Логіка оцінювання SLA: AND проти OR',
          detail:
            'У межах одного класу SLA **усі налаштовані метрики повинні відповідати нормі** (логічне AND), щоб тунель залишався у стані in-SLA; порушення *будь-якої* окремої метрики (втрат, затримки або джитера) переводить тунель у стан out-of-SLA для цієї послідовності політики. Уникайте додавання зайвих метрик (наприклад, жорсткого джитера) до класів SLA масової передачі даних, де важливіша пропускна здатність, ніж варіація затримки.'
        },
        {
          title: 'Обмеження кількості класів SLA і прив’язка до кольорів BFD',
          detail:
            'Catalyst SD-WAN оцінює класи SLA за тим самим потоком сеансів BFD для кожної пари кольорів тунелів у межах апаратних лімітів політики платформи. Консолідуйте застосунки у 4–6 багаторазових бізнес-класів (`SLA_VOICE_RT`, `SLA_VIDEO`, `SLA_ERP_CRITICAL`, `SLA_BULK_DEFAULT`) замість створення окремого SLA для кожного SaaS-застосунку.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перш ніж розгортати жорсткі класи SLA для AAR через централізовану політику даних, підтвердьте базову статистику BFD RTT/втрат/джитера за 7–14 днів (`show sdwan app-route stats`). Застосування `loss 1` на перевантажених широкосмугових каналах одного провайдера без здорового резервного транспорту посилює коливання перемикань і може одночасно перенести весь трафік голосу та ERP на малопотужний LTE.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Зберігайте попередню робочу ревізію централізованої політики в Catalyst SD-WAN Manager. Якщо порушення SLA спричиняють надмірні переміщення шляхів, поступово послабте пороги (наприклад, `latency 150 -> 200` або приберіть обмеження джитера) чи відкріпіть політику AAR для повернення до маршрутизації ECMP/best-route без скидання сеансів BFD/OMP.'
        }
      ],
      cliTitles: [
        'Визначення централізованих класів SLA для AAR у vSmart / Manager (Simulated evidence)',
        'Перевірка дотримання SLA AAR на cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan app-route sla-class` виводить `SLA_VOICE_RT`, `SLA_VIDEO_CONF` і `SLA_ERP_CRIT` із точними порогами, а `show sdwan app-route stats` підтверджує, що `mpls` задовольняє `SLA_VOICE_RT`, тоді як деградований `biz-internet` виключається з вибору для голосу в реальному часі.',
      troubleshooting: [
        {
          symptom: 'Голосовий трафік часто йде з основного широкосмугового каналу в робочі години, хоча скарг на MOS мало',
          causes: [
            'Поріг джитера встановлено занадто жорстко (наприклад, `10 ms`) для асинхронних споживчих або DIA-каналів із нешкідливими мікросплесками.',
            'Невідповідність DSCP проб BFD спричиняє відкидання пакетів проб полісером ISP раніше за користувацькі пакети EF.'
          ],
          resolution: [
            'Проаналізуйте добовий 95-й перцентиль джитера через `show sdwan app-route stats` і розширте `jitter` до `30–40 ms` для не-MPLS каналів.',
            'Узгодьте маркування DSCP в `app-probe-class` із контрактами черг QoS провайдера та перевірте ліміти полісингу керування/проб в оператора.'
          ]
        },
        {
          symptom: 'Сеанси ERP зависають під час деградації каналу ISP, хоча клас SLA AAR прив’язано до VPN',
          causes: [
            'Клас SLA перевіряє лише `latency`, тоді як деградація вносить `5%` втрат пакетів при незмінній затримці.',
            'Порядок послідовностей політики спрацьовує на ширшому правилі префікса або застосунку вище за послідовність ERP.'
          ],
          resolution: [
            'Додайте явний параметр `loss 1` або `loss 2` до `SLA_ERP_CRIT`, щоб деградація з повторними передачами TCP викликала аварійне перемикання.',
            'Виконайте `show sdwan policy from-vsmart` і переконайтеся, що послідовність ERP розміщена вище за загальні правила перехоплення та симетрично збігається в обох напрямках.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проєктування регіональних рівнів SLA для AAR у гібридній WAN',
        objectives: [
          'Створити класи SLA для Voice, Video, ERP і Bulk на основі синтетичних базових значень RTT і втрат',
          'Перевірити логіку оцінювання AND за умов імітованої деградації каналу'
        ],
        steps: [
          'Зафіксуйте синтетичні 24-годинні базові метрики (RTT, втрати, джитер) для MPLS (`192.0.2.1`), DIA (`198.51.100.1`) та LTE (`203.0.113.1`).',
          'Створіть три класи SLA (`SLA_VOICE_RT`, `SLA_ERP_CRIT`, `SLA_BULK`) і прив’яжіть їх до послідовностей `preferred-color`.',
          'Зімітуйте 3% втрат пакетів на DIA та задокументуйте, які класи трафіку переходять на MPLS, тоді як масовий трафік залишається на DIA.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому застосування однакового SLA затримки глобально порушує роботу AAR у міжконтинентальних філіях?',
          a: 'B1-B2: Через обмеження швидкості світла віддалені майданчики природно повільніші за локальні, тому завжди порушують жорсткий поріг. Деталі Senior: RTT між Європою та APAC або Америками зазвичай перевищує 150–220 ms навіть на чистому MPLS. Єдиний глобальний SLA `latency 100 ms` позначає всі тунелі як постійно out-of-SLA, зводячи логіку `preferred-color` до fallback-to-best-path або спричиняючи безперервні коливання, коли прикордонні канали коливаються біля порога.'
        },
        {
          q: 'Як Catalyst SD-WAN оцінює кілька метрик (втрати, затримку, джитер) всередині одного класу SLA?',
          a: 'B1-B2: Усі налаштовані метрики мають пройти одночасно; порушення хоча б однієї позначає тунель як невідповідний. Деталі Senior: Оцінювання SLA використовує логічне AND для втрат, затримки та джитера за ковзними середніми вікнами BFD. Саме тому виключення джитера з класів масового TCP-трафіку запобігає марним перемиканням через незначні коливання затримки, з якими TCP впевнено справляється.'
        },
        {
          q: 'У чому полягає прихований ризик вимірювання проб AAR у CS6, коли користувацький голос іде в EF?',
          a: 'B1-B2: Якщо ISP обробляє пакети керування інакше, ніж голосові пакети, статистика проб не відповідатиме реальній якості дзвінків. Деталі Senior: Деякі оператори MPLS обмежують швидкість або знижують пріоритет CS6/DSCP 48 інакше, ніж EF (DSCP 46). Використання `app-probe-class` (де це підтримує платформа й колір) гарантує, що синтетичні проби BFD/app-route проходять через ту саму чергу оператора й полісинг, що й реальні бізнес-потоки.'
        },
        {
          q: 'Чому підприємствам варто обмежувати класи SLA AAR 4–6 багаторазовими профілями замість окремого класу для кожного SaaS-застосунку?',
          a: 'B1-B2: Меншу кількість класів SLA простіше адмініструвати, відстежувати та масштабувати на маршрутизаторах. Деталі Senior: Застосунки поділяють схожу фізику транспорту (аудіо в реальному часі, інтерактивне відео, транзакційний TCP, масові передачі). Групування у 4–6 рівневих профілів запобігає роздуванню політик, уникає зайвої фрагментації таблиць політик на cEdge і робить панелі порушень SLA придатними для швидких дій під час інцидентів.'
        }
      ]
    },
    {
      title: 'Projektowanie klas SLA dla AAR — progi opóźnienia, strat i jittera dla głosu, ERP i wideo',
      designBrief:
        'Określ realistyczne klasy SLA dla Application-Aware Routing (AAR) bez częstych przełączeń dla głosu w czasie rzeczywistym, interaktywnego wideo, transakcji ERP i masowej replikacji przez różne transporty MPLS, DIA i LTE/5G.',
      overview:
        '**Klasa SLA w AAR** określa maksymalne akceptowalne **straty pakietów (%)**, **opóźnienie jednokierunkowe lub RTT (ms)** oraz **jitter (ms)** mierzone ciągle przez sondy BFD w każdym tunelu IPsec/GRE między routerami brzegowymi SD-WAN. Zbyt restrykcyjne progi powodują ciągłe przełączanie tuneli i zrywanie sesji podczas drobnych mikroskoków u operatora; zbyt luźne progi skazują użytkowników na zniekształcony dźwięk VoIP lub przekroczenia czasu ERP na zdegradowanych łączach.',
      keyConcepts: [
        {
          term: 'Dopasowanie progów do wymagań aplikacji',
          detail:
            'Głos w czasie rzeczywistym (G.711/G.729/Opus) zwykle wymaga `loss <= 1%`, `latency <= 150 ms` (RTT, czyli ~75 ms budżetu w jedną stronę) oraz `jitter <= 30 ms`. Interaktywne wideo toleruje nieco wyższy jitter i straty (~200 ms RTT, 1–2% strat, 50 ms jittera), podczas gdy systemy ERP oparte na TCP (SAP/Oracle) przedkładają niskie straty pakietów (`<= 1–2%`) i przewidywalne opóźnienie (`<= 250–300 ms`).'
        },
        {
          term: 'Świadomość parametrów bazowych transportu',
          detail:
            'Klasy SLA muszą być realistyczne dla **fizycznej geografii** i **typu transportu**. Zastosowanie SLA `latency 50 ms` do oddziału transatlantyckiego na MPLS/internecie gwarantuje trwałe naruszenie SLA i przejście w tryb awaryjny. Grupuj lokalizacje w regionalne poziomy SLA (wewnątrzregionalny, międzykontynentalny, satelitarny/LTE).'
        },
        {
          term: 'App Probe Class i wyrównanie DSCP',
          detail:
            'Domyślnie sondy BFD AAR działają z DSCP `48` (CS6) lub w kolejce sterującej. Jeśli ISP traktuje CS6 inaczej niż ruch użytkowników EF/AF, wyniki sond zniekształcają rzeczywistą jakość aplikacji. Użyj `app-probe-class`, aby powiązać pomiary SLA z odpowiednią klasą przekazywania/DSCP tam, gdzie jest to obsługiwane.'
        }
      ],
      architectureDetails: [
        {
          title: 'Logika oceny SLA: AND vs OR',
          detail:
            'W ramach jednej klasy SLA **wszystkie skonfigurowane metryki muszą zostać spełnione** (logiczne AND), aby tunel pozostał w stanie in-SLA; naruszenie *dowolnej* pojedynczej metryki (strat, opóźnienia lub jittera) oznacza tunel jako out-of-SLA dla tej sekwencji polityki. Unikaj dopisywania zbędnych metryk (np. ciasnego jittera) do klas SLA dla transferów masowych, gdzie liczy się przepustowość, a nie wahania opóźnienia.'
        },
        {
          title: 'Limit klas SLA i powiązanie z kolorami BFD',
          detail:
            'Catalyst SD-WAN ocenia klasy SLA na podstawie tego samego strumienia sesji BFD na parę kolorów tunelu, w granicach limitów skali polityk platformy. Skonsoliduj aplikacje w 4–6 uniwersalnych klas biznesowych (`SLA_VOICE_RT`, `SLA_VIDEO`, `SLA_ERP_CRITICAL`, `SLA_BULK_DEFAULT`) zamiast tworzenia osobnego SLA dla każdej aplikacji SaaS.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed wdrożeniem restrykcyjnych klas SLA AAR przez centralną politykę danych potwierdź bazowe statystyki BFD RTT/strat/jittera z 7–14 dni (`show sdwan app-route stats`). Wymuszenie `loss 1` na przeciążonych łączach szerokopasmowych jednego operatora bez zdrowego transportu zapasowego nasila oscylacje przełączeń i może jednocześnie przerzucić cały ruch głosu oraz ERP na wolne łącze LTE.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj poprzednią działającą rewizję polityki centralnej w Catalyst SD-WAN Manager. Jeśli naruszenia SLA wywołują nadmierne zmiany ścieżek, stopniowo poluzuj progi (np. `latency 150 -> 200` lub usuń ograniczenie jittera) albo odłącz politykę AAR, aby wrócić do przekazywania ECMP/best-route bez resetowania sesji BFD/OMP.'
        }
      ],
      cliTitles: [
        'Definicja centralnych klas SLA dla AAR w vSmart / Manager (Simulated evidence)',
        'Weryfikacja spełnienia SLA AAR na cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan app-route sla-class` wyświetla `SLA_VOICE_RT`, `SLA_VIDEO_CONF` i `SLA_ERP_CRIT` z dokładnymi progami, a `show sdwan app-route stats` potwierdza, że `mpls` spełnia `SLA_VOICE_RT`, podczas gdy zdegradowany `biz-internet` jest wykluczany z wyboru dla głosu w czasie rzeczywistym.',
      troubleshooting: [
        {
          symptom: 'Ruch głosowy często opuszcza główne łącze szerokopasmowe w godzinach pracy, mimo że skarg na MOS jest niewiele',
          causes: [
            'Próg jittera ustawiono zbyt restrykcyjnie (np. `10 ms`) dla asynchronicznych łącz konsumenckich lub DIA wykazujących nieszkodliwe mikroskoki.',
            'Niezgodność DSCP sond BFD powoduje, że policer ISP odrzuca pakiety sond przed pakietami EF użytkowników.'
          ],
          resolution: [
            'Przeanalizuj 24-godzinny 95. percentyl jittera za pomocą `show sdwan app-route stats` i zwiększ `jitter` do `30–40 ms` dla łącz innych niż MPLS.',
            'Dopasuj oznaczenia DSCP w `app-probe-class` do kontraktów kolejek QoS operatora i potwierdź limity policingu sterowania/sond u ISP.'
          ]
        },
        {
          symptom: 'Sesje ERP zamierają podczas degradacji łącza ISP, mimo że klasa SLA AAR jest przypięta do VPN',
          causes: [
            'Klasa SLA sprawdza tylko `latency`, podczas gdy degradacja wprowadza `5%` strat pakietów przy płaskim opóźnieniu.',
            'Kolejność sekwencji polityki dopasowuje szerszą regułę prefiksu lub aplikacji powyżej sekwencji ERP.'
          ],
          resolution: [
            'Dodaj jawne `loss 1` lub `loss 2` do `SLA_ERP_CRIT`, aby degradacje z retransmisjami TCP uruchamiały przełączenie awaryjne.',
            'Uruchom `show sdwan policy from-vsmart` i potwierdź, że sekwencja ERP znajduje się ponad ogólnymi regułami zbiorczymi i działa symetrycznie w obu kierunkach.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projektowanie regionalnych poziomów SLA AAR dla hybrydowej WAN',
        objectives: [
          'Zbudować klasy SLA dla Voice, Video, ERP i Bulk na podstawie syntetycznych wartości bazowych RTT i strat',
          'Zweryfikować logikę oceny AND w warunkach symulowanej degradacji łącza'
        ],
        steps: [
          'Zapisz syntetyczne 24-godzinne metryki bazowe (RTT, straty, jitter) dla MPLS (`192.0.2.1`), DIA (`198.51.100.1`) i LTE (`203.0.113.1`).',
          'Utwórz trzy klasy SLA (`SLA_VOICE_RT`, `SLA_ERP_CRIT`, `SLA_BULK`) i powiąż je z sekwencjami `preferred-color`.',
          'Zasymuluj 3% strat pakietów na DIA i udokumentuj, które klasy ruchu przechodzą na MPLS, podczas gdy ruch masowy pozostaje na DIA.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego stosowanie tego samego SLA opóźnienia globalnie psuje AAR w oddziałach międzykontynentalnych?',
          a: 'B1-B2: Ponieważ prędkość światła sprawia, że odległe lokalizacje są naturalnie wolniejsze niż lokalne i zawsze przekraczają ciasny próg. Szczegóły Senior: RTT między Europą a APAC lub Amerykami rutynowo przekracza 150–220 ms nawet na czystym MPLS. Jedno globalne SLA `latency 100 ms` oznacza wszystkie tunele jako trwale out-of-SLA, redukując logikę `preferred-color` do fallback-to-best-path lub wywołując ciągłe przełączanie przy wahaniach na granicy progu.'
        },
        {
          q: 'W jaki sposób Catalyst SD-WAN ocenia wiele metryk (straty, opóźnienie, jitter) wewnątrz jednej klasy SLA?',
          a: 'B1-B2: Każda skonfigurowana metryka musi zostać spełniona jednocześnie; przekroczenie choćby jednej oznacza tunel jako zły. Szczegóły Senior: Ocena SLA wykorzystuje semantykę logicznego AND dla strat, opóźnienia i jittera wobec kroczących średnich okien BFD. Dlatego pominięcie jittera w klasach masowych TCP zapobiega zbędnym przełączeniom przy drobnych wahaniach opóźnienia, z którymi TCP radzi sobie bez problemu.'
        },
        {
          q: 'Jakie jest ukryte ryzyko mierzenia sond AAR w CS6, gdy ruch głosowy użytkowników podróżuje w EF?',
          a: 'B1-B2: Jeśli ISP traktuje pakiety sterujące inaczej niż pakiety głosowe, statystyki sond nie będą odpowiadać rzeczywistej jakości połączeń. Szczegóły Senior: Niektórzy operatorzy MPLS limitują lub obniżają priorytet CS6/DSCP 48 inaczej niż EF (DSCP 46). Zastosowanie `app-probe-class` (tam, gdzie wspiera to platforma i kolor) zapewnia, że syntetyczne sondy BFD/app-route przechodzą przez tę samą kolejkę operatora i policing co rzeczywiste przepływy biznesowe.'
        },
        {
          q: 'Dlaczego przedsiębiorstwa powinny ograniczać klasy SLA AAR do 4–6 profili wielokrotnego użytku zamiast jednego na aplikację SaaS?',
          a: 'B1-B2: Mniejsza liczba klas SLA jest łatwiejsza w obsłudze, monitorowaniu i skalowaniu na sprzęcie routerów. Szczegóły Senior: Aplikacje dzielą podobną fizykę transportu (dźwięk w czasie rzeczywistym, interaktywne wideo, transakcyjny TCP, transfery masowe). Grupowanie w 4–6 profili poziomów zapobiega rozrostowi polityk, unika zbędnej fragmentacji tabel polityk na cEdge i sprawia, że pulpity naruszeń SLA są czytelne podczas incydentów.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-aar-probe-math-timers
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-aar-probe-math-timers',
    {
      title: 'Розрахунки вимірювань AAR — poll-interval, multiplier, ковзні вікна й гістерезис',
      designBrief:
        'Оцініть розмір вибірки й тривалість вікна AAR, а потім за допомогою телеметрії виміряйте фактичну затримку перемикання трафіку.',
      overview:
        'Для класичного AAR в IOS-XE 17.x кожне опитування (poll) закриває інтервал вимірювань тунелю. Маршрутизатор переоцінює відповідність SLA за останніми значеннями втрат, затримки та джитера. Десятихвилинне опитування із шістьма інтервалами описує одну годину історії. Стійке погіршення може перетнути поріг раніше, тоді як короткий сплеск може взагалі не перетнути його. Відокремлюйте класифікацію SLA від відмови сеансу BFD і від рішення політики про перенесення потоку.',
      keyConcepts: [
        {
          term: 'Сюрприз типових таймерів (10 хв × 6 = 60 хв)',
          detail:
            'За п’яти чистих інтервалів і одного з втратами 12% однакова кількість вибірок дає 2% у середньому за шість інтервалів. Це перевищує ліміт 1% уже на першому ураженому опитуванні. Перевіряйте фактичну кількість вибірок, пороги, придатність шляхів і резервну політику перед прогнозуванням впливу на користувачів.'
        },
        {
          term: 'Роздільна здатність проб BFD проти агрегації AAR',
          detail:
            'За частоти одна проба на секунду десять секунд дають приблизно десять проб. Одна втрата дає 10% у такому інтервалі. Перевіряйте сукупний агрегат перед тим, як робити висновок про порушення SLA.'
        },
        {
          term: 'Асиметричний гістерезис (затримка відновлення)',
          detail:
            'Старі втрати виходять із вікна в міру надходження нових вибірок. Відновлення залежить від перетину порога агрегованим значенням і від чинної політики. Вимірюйте як перехід стану SLA, так і першу успішну транзакцію застосунку.'
        }
      ],
      architectureDetails: [
        {
          title: 'Формула розміру вибірки для точності вимірювання втрат',
          detail:
            'Мінімальна дискретність виміряних втрат в одному інтервалі становить `1 / (poll-interval / hello-interval)`. Щоб точно виміряти `1%` втрат у межах одного інтервалу, потрібно щонайменше **100 пакетів BFD** на інтервал (наприклад, `hello-interval 200 ms`, `poll-interval 20000 ms` = 100 пакетів; або `hello-interval 1000 ms`, `poll-interval 100000 ms`). Коротші інтервали створюють квантовані сплески втрат (0%, 10%, 20%).'
        },
        {
          title: 'Практичні промислові профілі таймерів',
          detail:
            'Тестуйте зміни таймерів на ізольованому пілоті зі збереженим шаблоном і позасмуговим доступом. Порівнюйте кількість вибірок, навантаження CPU, скидання BFD і успішність застосунків під ідентичним навантаженням. Якщо кількість скидань зростає або транзакції деградують, повторно розгорніть збережений шаблон і підтвердьте відновлення початкових таймерів та базових результатів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зниження `hello-interval` із `1000 ms` до `100 ms` збільшує навантаження пакетів BFD за секунду (PPS) у **10 разів** на кожному концентраторі та черзі керування. У великих мережах Hub-and-Spoke (500–2000 тунелів на концентратор) агресивні таймери BFD можуть перенаситити черги CPU/punt концентратора й викликати **масові хибні знеструмлення через всю WAN**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Завжди пілотуйте скорочені значення `poll-interval`/`multiplier` спочатку на одному регіоні або групі шаблонів функцій. Відстежуйте `show sdwan bfd sessions` і завантаження CPU концентратора протягом 48 годин; поверніть `app-route poll-interval` і таймери `bfd color` до типових значень через шаблон пристрою SD-WAN Manager у разі появи punt-втрат або хибних коливань.'
        }
      ],
      cliTitles: [
        'Налаштування таймерів BFD і AAR poll/multiplier на cEdge (Simulated evidence)',
        'Перевірка інтервалів ковзного вікна й лічильників BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` відображає активний інтервал опитування `30000 ms` і множник `4`, а `show sdwan app-route stats` заповнює ковзні середні інтервали кожні 30 секунд із нульовою кількістю хибних скидань сеансів BFD.',
      troubleshooting: [
        {
          symptom: 'AAR витрачає майже годину, щоб перевести трафік із каналу з постійною втратою 8% пакетів',
          causes: [
            'На cEdge залишилися стандартні неналаштовані значення `app-route poll-interval 600000` (10 хв) і `multiplier 6`.',
            'Втрати короткочасно опускалися нижче порога всередині одного вікна опитування, затримуючи сукупне порушення SLA.'
          ],
          resolution: [
            'Налаштуйте `app-route poll-interval` на `30000`–`60000 ms` і `multiplier` на `3`–`4` через шаблон BFD у SD-WAN Manager.',
            'Перевірте активні значення на граничному маршрутизаторі командою `show sdwan bfd summary`.'
          ]
        },
        {
          symptom: 'Тунелі багаторазово перемикаються між in-SLA та out-of-SLA під час нешкідливих втрат 1 пакета',
          causes: [
            '`poll-interval` занадто короткий відносно `hello-interval`, що спричиняє квантовані сплески втрат (наприклад, 1 втрата на 10 проб = 10% втрат).',
            'Параметр `multiplier`, установлений на `1`, усуває згладжування ковзним вікном.'
          ],
          resolution: [
            'Збільште `poll-interval` або зменште `hello-interval` (у межах пропускної здатності PPS концентратора), щоб кожен інтервал збирав щонайменше 30–100 вибірок.',
            'Встановіть `app-route multiplier` щонайменше на `3–4`, щоб забезпечити демпфування ковзним вікном.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок таймерів AAR і таблиця квантування втрат',
        objectives: [
          'Обчислити час реакції на повну відмову та деградацію для трьох профілів філій',
          'Перевірити точність розміру вибірки для запобігання хибним порушенням 1% втрат'
        ],
        steps: [
          'Обчисліть кількість вибірок на інтервал, мінімальний вимірюваний % втрат і повне вікно виявлення для `(hello=1000, poll=10000, mult=3)`, `(hello=1000, poll=30000, mult=4)` та `(hello=500, poll=30000, mult=6)`.',
          'Розрахуйте сумарну кількість BFD PPS на регіональному концентраторі з двома транспортами, що обслуговує 400 філій, для кожного профілю.',
          'Оберіть оптимальний профіль для підприємства на 400 майданчиків і задокументуйте поріг відкату при відкиданні пакетів у punt-черзі концентратора.'
        ]
      },
      interviewQA: [
        {
          q: 'Яким є типовий час виявлення деградації AAR у Catalyst SD-WAN, якщо ніколи не змінювати таймери BFD?',
          a: 'B1-B2: Типова історія охоплює одну годину. Час перемикання залежить від виміряних втрат і політики. Деталі Senior: У класичному AAR аналізуйте кожне десятихвилинне опитування, попередні інтервали, пороги SLA й альтернативний тунель. Порівняйте мітки часу погіршення, переходу SLA та переміщення трафіку. Роботу Enhanced AAR перевіряйте окремо.'
        },
        {
          q: 'Чому зниження `poll-interval` до 10 секунд при 1-секундному BFD hello ламає SLA на 1% втрат?',
          a: 'B1-B2: Бо коли у вікні всього 10 тестових пакетів, навіть один загублений пакет виглядає як 10% втрат. Деталі Senior: Дискретність втрат на інтервал дорівнює `1 / (poll-interval / hello-interval)`. При 10 пакетах на інтервал маршрутизатор може звітувати лише 0%, 10%, 20% тощо, викликаючи масові хибнопозитивні порушення SLA для будь-якої політики `loss 1` або `loss 2`.'
        },
        {
          q: 'Як зменшення `hello-interval` BFD впливає на концентратори у великій корпоративній WAN?',
          a: 'B1-B2: Воно надсилає значно більше пакетів керування на секунду до концентратора, що може перевантажити його CPU. Деталі Senior: Кількість проб BFD зростає лінійно як `tunnels × (1 / hello-interval)`. На концентраторі з 1000 тунелями IPsec зміна hello з `1000 ms` на `200 ms` підвищує вхідну інтенсивність BFD із 1000 PPS до 5000 PPS (плюс TX), створюючи ризик вичерпання punt-черги й каскадних хибних обривів тунелів.'
        },
        {
          q: 'Як `multiplier` працює як вбудований гістерезис під час відновлення каналу?',
          a: 'B1-B2: Поганий тунель має залишатися здоровим протягом кількох послідовних перевірок, перш ніж трафік повернеться на нього. Деталі Senior: Щойно тунель переходить у стан out-of-SLA, його не повертають до пріоритетного статусу, доки всі `multiplier` ковзних інтервалів опитування знову не задовольнять клас SLA, що запобігає миттєвим коливанням туди-сюди на нестабільних каналах ISP.'
        }
      ]
    },
    {
      title: 'Obliczenia pomiarów AAR — poll-interval, multiplier, okna przesuwne i histereza',
      designBrief:
        'Oszacuj wielkość próby i długość okna AAR, a następnie za pomocą telemetrii zmierz rzeczywiste opóźnienie przełączenia ruchu.',
      overview:
        'W klasycznym AAR w IOS-XE 17.x każde odpytanie (poll) zamyka koszyk pomiarów tunelu. Router ponownie ocenia przynależność do SLA na podstawie ostatnich strat, opóźnienia i jittera. Dziesięciominutowe odpytanie z sześcioma koszykami opisuje jedną godzinę historii. Trwała degradacja może przekroczyć próg wcześniej, podczas gdy krótki skok może nigdy go nie przekroczyć. Oddzielaj klasyfikację SLA od awarii sesji BFD oraz od decyzji polityki o przeniesieniu przepływu.',
      keyConcepts: [
        {
          term: 'Pułapka domyślnych timerów (10 min × 6 = 60 min)',
          detail:
            'Przy pięciu czystych koszykach i jednym ze stratą 12% równa liczba próbek daje 2% w sześciu koszykach. Przekracza to limit 1% już przy pierwszym dotkniętym odpytaniu. Sprawdź rzeczywistą liczbę próbek, progi, kwalifikację ścieżek i politykę awaryjną przed prognozowaniem wpływu na użytkowników.'
        },
        {
          term: 'Rozdzielczość sond BFD vs agregacja AAR',
          detail:
            'Przy jednej sondzie na sekundę dziesięć sekund daje około dziesięciu sond. Jedna strata daje 10% w tym koszyku. Sprawdź wynik zagregowany, zanim uznasz, że SLA zostało naruszone.'
        },
        {
          term: 'Asymetryczna histereza (opóźnienie powrotu)',
          detail:
            'Stare straty wypadają z okna wraz z napływem nowych próbek. Powrót zależy od przekroczenia progu przez wartość zagregowaną oraz od aktywnej polityki. Zmierz zarówno przejście stanu SLA, jak i pierwszą udaną transakcję aplikacji.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wzór wielkości próby dla precyzji strat',
          detail:
            'Minimalna ziarnistość zmierzonych strat w jednym koszyku to `1 / (poll-interval / hello-interval)`. Aby dokładnie zmierzyć `1%` strat w pojedynczym koszyku, potrzeba co najmniej **100 pakietów BFD** na koszyk (np. `hello-interval 200 ms`, `poll-interval 20000 ms` = 100 pakietów; lub `hello-interval 1000 ms`, `poll-interval 100000 ms`). Krótsze koszyki tworzą skwantowane skoki strat (0%, 10%, 20%).'
        },
        {
          title: 'Praktyczne produkcyjne profile timerów',
          detail:
            'Testuj zmiany timerów w odizolowanym pilocie z zapisanym szablonem i dostępem pozapasmowym. Porównaj liczbę próbek, zużycie CPU, resety BFD oraz sukces transakcji aplikacji pod identycznym obciążeniem. Jeśli resety wzrosną lub transakcje ulegną regresji, wdróż ponownie zapisany szablon i potwierdź pierwotne timery oraz wyniki bazowe.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Obniżenie `hello-interval` z `1000 ms` do `100 ms` zwiększa obciążenie pakietami BFD na sekundę (PPS) **10-krotnie** na każdym routerze koncentrującym i w kolejce sterowania. W dużych sieciach Hub-and-Spoke (500–2000 tuneli na hub) agresywne timery BFD mogą wysycić kolejki CPU/punt koncentratora i wywołać **fałszywe awarie blackout w całej sieci WAN**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zawsze pilotażowo wdrażaj skrócone wartości `poll-interval`/`multiplier` najpierw w jednym regionie lub grupie szablonów funkcji. Monitoruj `show sdwan bfd sessions` oraz obciążenie CPU koncentratora przez 48 godzin; przywróć `app-route poll-interval` i timery `bfd color` do wartości domyślnych przez szablon urządzenia w SD-WAN Manager, jeśli pojawią się dropy punt lub fałszywe przełączenia.'
        }
      ],
      cliTitles: [
        'Strojenie timerów BFD i AAR poll/multiplier na cEdge (Simulated evidence)',
        'Weryfikacja koszyków okna przesuwnego i liczników BFD (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` wyświetla aktywny interwał odpytywania `30000 ms` i mnożnik `4`, a `show sdwan app-route stats` wypełnia kroczące średnie koszyki aktualizowane co 30 sekund bez fałszywych resetów sesji BFD.',
      troubleshooting: [
        {
          symptom: 'AAR potrzebuje prawie godziny na przeniesienie ruchu z łącza wykazującego stałe 8% strat pakietów',
          causes: [
            'Domyślne `app-route poll-interval 600000` (10 min) i `multiplier 6` pozostały nieskonfigurowane na cEdge.',
            'Straty chwilowo spadły poniżej progu w jednym oknie odpytywania, opóźniając skumulowane naruszenie SLA.'
          ],
          resolution: [
            'Dostrój `app-route poll-interval` do `30000`–`60000 ms` i `multiplier` do `3`–`4` w szablonie BFD w SD-WAN Manager.',
            'Zweryfikuj aktywne wartości na routerze brzegowym za pomocą `show sdwan bfd summary`.'
          ]
        },
        {
          symptom: 'Tunele wielokrotnie przełączają się między in-SLA i out-of-SLA przy nieszkodliwej utracie 1 pakietu',
          causes: [
            '`poll-interval` jest zbyt krótki względem `hello-interval`, co powoduje skwantowane skoki strat (np. 1 strata w 10 sondach = 10% strat).',
            '`multiplier` ustawiony na `1` eliminuje wygładzanie okna przesuwnego.'
          ],
          resolution: [
            'Zwiększ `poll-interval` lub obniż `hello-interval` (w granicach wydajności PPS koncentratora), aby każdy koszyk zebrał co najmniej 30–100 próbek.',
            'Ustaw `app-route multiplier` na co najmniej `3–4`, aby zapewnić tłumienie w oknie przesuwnym.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obliczenia timerów AAR i arkusz kwantyzacji strat',
        objectives: [
          'Obliczyć czasy reakcji dla całkowitej awarii vs degradacji dla trzech profili oddziałów',
          'Zweryfikować precyzję wielkości próby zapobiegającą fałszywym naruszeniom 1% strat'
        ],
        steps: [
          'Oblicz liczbę próbek na koszyk, minimalny mierzalny % strat oraz całkowite okno wykrywania dla `(hello=1000, poll=10000, mult=3)`, `(hello=1000, poll=30000, mult=4)` i `(hello=500, poll=30000, mult=6)`.',
          'Oblicz całkowitą liczbę BFD PPS odbieraną przez regionalny hub z dwoma transportami obsługujący 400 oddziałów dla każdego profilu.',
          'Wybierz optymalny profil dla przedsiębiorstwa z 400 lokalizacjami i udokumentuj próg wycofania dla odrzuceń w kolejce punt koncentratora.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaki jest domyślny czas wykrycia degradacji AAR w Catalyst SD-WAN, jeśli nigdy nie zmienisz timerów BFD?',
          a: 'B1-B2: Domyślna historia obejmuje godzinę. Czas przełączenia zależy od zmierzonych strat i polityki. Szczegóły Senior: W klasycznym AAR analizuj każde dziesięciominutowe odpytanie, poprzednie koszyki, progi SLA i tunel zapasowy. Porównaj znaczniki czasu degradacji, przejścia SLA i przeniesienia ruchu. Działanie Enhanced AAR zweryfikuj osobno.'
        },
        {
          q: 'Dlaczego skrócenie `poll-interval` do 10 sekund przy 1-sekundowym BFD hello psuje SLA dla 1% strat?',
          a: 'B1-B2: Ponieważ przy zaledwie 10 pakietach testowych w oknie nawet jeden zgubiony pakiet wygląda jak 10% strat. Szczegóły Senior: Rozdzielczość strat na koszyk wynosi `1 / (poll-interval / hello-interval)`. Przy 10 pakietach na koszyk router może raportować tylko 0%, 10%, 20% itd., wywołując masowe fałszywie dodatnie naruszenia SLA dla każdej polityki `loss 1` lub `loss 2`.'
        },
        {
          q: 'Jak zmniejszenie `hello-interval` BFD wpływa na routery koncentrujące w dużej firmowej sieci WAN?',
          a: 'B1-B2: Wysyła znacznie więcej pakietów sterujących na sekundę do koncentratora, co może przeciążyć jego CPU. Szczegóły Senior: Sondy BFD skalują się liniowo jako `tunnels × (1 / hello-interval)`. Na hubie kończącym 1000 tuneli IPsec zmiana hello z `1000 ms` na `200 ms` podnosi ruch przychodzący BFD z 1000 PPS do 5000 PPS (plus TX) — ryzykując wyczerpanie kolejki punt i kaskadowe fałszywe upadki tuneli.'
        },
        {
          q: 'W jaki sposób `multiplier` działa jako wbudowana histereza podczas powrotu łącza do sprawności?',
          a: 'B1-B2: Zły tunel musi pozostać zdrowy przez kilka kolejnych sprawdzeń, zanim ruch do niego wróci. Szczegóły Senior: Gdy tunel przejdzie w stan out-of-SLA, nie wraca do statusu preferowanego, dopóki wszystkie `multiplier` kroczące interwały odpytywania ponownie nie spełnią klasy SLA — co zapobiega natychmiastowym wahaniom na niestabilnych łączach ISP.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-aar-brownout-vs-blackout
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-aar-brownout-vs-blackout',
    {
      title: 'Виявлення деградації та повної відмови — запобігання коливанням і перемиканням шляхів за частки секунди',
      designBrief:
        'Розрізняйте аварійне перемикання при повній відмові (BFD down / відкликання OMP) і зміну шляху при погіршенні якості (порушення SLA в AAR). Розробіть стратегії пригнічення коливань і вибору кольорів для запобігання частим змінам шляху на нестабільних каналах ISP.',
      overview:
        '**Повна відмова (blackout)** означає, що тунель узагалі не може передавати пакети (обрив оптики, збій BGP, зникнення живлення в оператора); BFD переводить сеанс у стан **DOWN** за секунди, а OMP/FIB вилучає тунель. **Деградація (brownout)** означає, що тунель залишається у стані **UP**, але зазнає підвищених втрат, затримки або джитера — невидимих для класичних протоколів маршрутизації без втручання AAR. Неправильне проєктування будь-якого з цих механізмів спричиняє **коливання (oscillation)**, коли відведення трафіку з перевантаженого каналу миттєво розвантажує його та одразу повертає весь трафік назад.',
      keyConcepts: [
        {
          term: 'Шлях повної відмови (стан BFD)',
          detail:
            'Спрацьовує, коли пропущено `bfd_multiplier` послідовних пакетів hello. Стан тунелю переходить у `down`, і весь трафік — незалежно від політики AAR — негайно припиняє використовувати цей тунель. Відновлення очікує тристороннього рукостискання BFD (`init -> up`) і додаткового таймера утримання носія.'
        },
        {
          term: 'Шлях м’якої деградації (стан SLA AAR)',
          detail:
            'Стан BFD тунелю залишається `up`, але ковзні середні втрат/затримки/джитера порушують клас SLA. Лише застосунки, зіставлені цією послідовністю AAR, переходять на інший колір in-SLA або резервний пріоритетний колір; масовий трафік може свідомо залишатися на поточному каналі.'
        },
        {
          term: 'Самоіндуковане коливання від перевантаження',
          detail:
            'Коли канал DIA перевантажується, зростають втрати пакетів -> AAR переводить весь трафік на MPLS -> навантаження на DIA падає до 0% -> втрати повертаються до 0% -> після завершення ковзного вікна AAR переводить весь трафік *назад* на DIA -> миттєве повторне перевантаження! Вирішуйте це через **шейпінг QoS**, **розділені таймери SLA** та **планування ємності смуги**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Деградація через завантаження каналу проти збою ядра ISP',
          detail:
            'AAR трактує втрати пакетів у ISP однаково незалежно від того, чи їх спричинив проблемний піринг оператора, чи власний маршрутизатор, що перевищує полісер ISP. Завжди поєднуйте AAR із точним **вихідним шейпінгом** (`shape average` трохи нижче за CIR), щоб LLQ захищав голос і проби BFD від локального насичення аплоаду.'
        },
        {
          title: 'Асиметричне спрямування та ризик фаєрвола зі збереженням стану',
          detail:
            'AAR оцінює стан тунелю незалежно в кожному напрямку (`local -> remote`). Якщо один бік порушує SLA першим, вихідні пакети йдуть через MPLS, тоді як зворотні залишаються на DIA — порушуючи роботу пристроїв stateful-інспекції (якщо вони стоять поза фабрикою) і спричиняючи аномалії розщепленого RTT. Віддавайте перевагу **потунельному QoS і узгодженим таймерам** на парах hub і spoke.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Субсекундне перемикання BFD (`hello 100 ms, mult 3`) на широкосмугових каналах і LTE перетворює короткочасні радіозавмирання на повні обриви тунелів і масові перерахунки OMP/потоків. Залишайте субсекундні таймери суворо для виділених приватних з’єднань Ethernet/MPLS, але ніколи для спільного бездротового зв’язку чи споживчого DIA.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо нестабільний канал створює безперервні коливання під час аварії, негайно й чисто **ізолюйте деградований колір** (збільште таймер демпфування/утримання BFD або адміністративно вимкніть тунельний інтерфейс на час роботи над заявкою в оператора), замість того щоб багаторазово редагувати глобальні політики SLA AAR.'
        }
      ],
      cliTitles: [
        'Виявлення обривів blackout проти м’яких перемикань brownout (Simulated evidence)',
        'Налаштування інтервалів утримання й розділення таймерів за кольорами (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd history` розрізняє справжні події `Down` (повні відмови) від безперервно активних (`Up`) тунелів із високими втратами/джитером (деградація), а колір LTE використовує пом’якшене 15-секундне виявлення BFD для пригнічення коливань через короткі радіозавмирання.',
      troubleshooting: [
        {
          symptom: 'Трафік AAR перемикається туди-сюди між DIA та MPLS кожні 2–4 хвилини, як метроном',
          causes: [
            'Локальне насичення вихідного каналу філії виводить DIA за межі CIR, викликаючи втрати; переведення трафіку на MPLS очищає перевантаження DIA, і канал знову виглядає здоровим.',
            'Відсутній вихідний шейпер QoS або його значення вище за CIR провайдера.'
          ],
          resolution: [
            'Застосуйте вихідний шейпінг на рівні 90–95% від придбаного CIR DIA з пріоритетною чергою для голосу та проб CS6/BFD.',
            'Розширте `app-route multiplier`, щоб ковзне вікно відновлення перевищувало цикли короткочасних сплесків, і перевірте графіки утилізації каналу.'
          ]
        },
        {
          symptom: 'Резервний тунель LTE багаторазово розривається, навіть коли рівень стільникового сигналу виглядає задовільним',
          causes: [
            'Агресивні таймери BFD у стилі MPLS (`hello 500 ms`) сліпо перенесені на транспорт LTE/5G із високим джитером.',
            'Тайм-аут сеансу CGNAT оператора або радіохендовер перевищує короткий інтервал мертвого таймера BFD.'
          ],
          resolution: [
            'Налаштуйте окремий профіль BFD `color lte` із `hello-interval 3000` та `multiplier 5` (15-секундний таймер виявлення відмови).',
            'Переконайтеся, що таймери IPsec DPD / NAT-T keepalive не конфліктують із витісненням неактивних сеансів CGNAT оператора.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрізнення blackout і brownout та налаштування гістерезису',
        objectives: [
          'Внести імітовану втрату пакетів проти повного обриву й порівняти виводи станів BFD/AAR',
          'Продемонструвати, чому вихідний шейпінг запобігає самоіндукованому коливанню AAR'
        ],
        steps: [
          'Порівняйте сигнатури `show sdwan bfd history` для жорсткого обриву каналу (5 с BFD down) і деградації з 4% втрат (BFD залишається UP, SLA порушено).',
          'Спроєктуйте окремі профілі таймерів BFD для `mpls`, `biz-internet` і `lte` у шаблоні філії з двома концентраторами.',
          'Задокументуйте 3-кроковий регламент стабілізації нестабільного кольору ISP без зміни глобальних класів SLA.'
        ]
      },
      interviewQA: [
        {
          q: 'Поясніть операційну різницю між повною відмовою WAN (blackout) і деградацією WAN (brownout) у Catalyst SD-WAN.',
          a: 'B1-B2: Blackout означає, що канал повністю мертвий, тоді як brownout — що канал ще працює, але з поганою якістю. Деталі Senior: Повна відмова розриває сеанс BFD (`bfd_hello × bfd_mult`), глобально видаляючи тунель із таблиць OMP/FIB. Деградація залишає BFD у стані `UP` і покладається на ковзне оцінювання SLA AAR (`poll-interval × multiplier`) для вибіркового відведення уражених класів застосунків із деградованого кольору.'
        },
        {
          q: 'Що спричиняє самоіндуковане коливання AAR під час переходу з перевантаженого широкосмугового каналу?',
          a: 'B1-B2: Відведення трафіку з перевантаженого каналу робить його порожнім і знову «здоровим», тому трафік миттєво повертається на нього. Деталі Senior: Оскільки AAR не може відрізнити втрати на боці ISP від власних відкидань у буфері аплоаду, спорожнення каналу миттєво знижує втрати до 0%. Щойно ковзне вікно заповнюється чистими вибірками, AAR повертає всі потоки й одразу відтворює деградацію. Точний вихідний шейпінг QoS та розширення смуги розривають цей зворотний зв’язок.'
        },
        {
          q: 'Чому LTE/5G та MPLS повинні мати різні таймери BFD на одному маршрутизаторі SD-WAN?',
          a: 'B1-B2: Стільникові канали природно мають більші коливання затримки й короткі паузи, тому жорсткі таймери викликають хибні розриви. Деталі Senior: MPLS/Ethernet зазвичай стабільно витримує `1000 ms × 5` (5 с). Застосування субсекундних таймерів до LTE/5G змушує радіохендовери та джитер планування виглядати як обрив оптики, провокуючи зайві перемикання тунелів і обриви голосу.'
        },
        {
          q: 'Чи може спрямування AAR створювати асиметричні шляхи між філією та концентратором?',
          a: 'B1-B2: Так, один бік може вирішити змінити тунель раніше, ніж інший. Деталі Senior: Кожен cEdge оцінює політику AAR незалежно для вихідних пакетів на основі свого локального ковзного стану SLA. Тимчасова асиметрія під час деградації є нормою для чистого IP-пересилання в оверлеї, але будь-який проміжний фаєрвол зі збереженням стану між кольорами hub/spoke слід розміщувати в симетричній точці або уникати його.'
        }
      ]
    },
    {
      title: 'Wykrywanie degradacji i pełnej awarii — zapobieganie oscylacjom i zmianom trasy w ułamkach sekundy',
      designBrief:
        'Rozróżniaj przełączenie awaryjne przy pełnej utracie łączności (BFD down / wycofanie OMP) i zmianę trasy po pogorszeniu jakości (naruszenie SLA w AAR). Opracuj strategie tłumienia wahań i wyboru kolorów zapobiegające częstym zmianom tras na niestabilnych łączach ISP.',
      overview:
        '**Całkowita awaria (blackout)** oznacza, że tunel w ogóle nie przenosi pakietów (przerwanie światłowodu, spadek BGP, brak zasilania u operatora); BFD oznacza sesję jako **DOWN** w kilka sekund, a OMP/FIB wycofuje tunel. **Degradacja (brownout)** oznacza, że tunel pozostaje **UP**, ale doświadcza podwyższonych strat, opóźnienia lub jittera — niewidocznych dla klasycznych protokołów routingu bez interwencji AAR. Błędne zaprojektowanie któregokolwiek z mechanizmów wywołuje **oscylację**, w której zabranie ruchu z przeciążonego łącza natychmiast je odciąża i od razu ściąga cały ruch z powrotem.',
      keyConcepts: [
        {
          term: 'Ścieżka twardej awarii (stan BFD)',
          detail:
            'Uruchamiana po utracie `bfd_multiplier` kolejnych pakietów hello. Stan tunelu spada do `down`, a cały ruch — niezależnie od polityki AAR — natychmiast przestaje korzystać z tego tunelu. Powrót wymaga trójstronnego uzgodnienia BFD (`init -> up`) oraz opcjonalnego czasu wstrzymania nośnika.'
        },
        {
          term: 'Ścieżka miękkiej degradacji (stan SLA AAR)',
          detail:
            'Stan BFD tunelu pozostaje `up`, lecz kroczące średnie strat/opóźnienia/jittera naruszają klasę SLA. Tylko aplikacje dopasowane przez daną sekwencję AAR przenoszą się na inny kolor in-SLA lub zapasowy kolor preferowany; ruch masowy może celowo pozostać na dotychczasowym łączu.'
        },
        {
          term: 'Samoistna oscylacja przeciążeniowa',
          detail:
            'Gdy łącze DIA ulega przeciążeniu, rosną straty pakietów -> AAR przenosi cały ruch na MPLS -> obciążenie DIA spada do 0% -> straty wracają do 0% -> po wygaśnięciu okna przesuwnego AAR przenosi cały ruch *z powrotem* na DIA -> natychmiastowe ponowne przeciążenie! Rozwiązuj to przez **kształtowanie QoS**, **rozdzielone timery SLA** oraz **planowanie pojemności pasma**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Degradacja wywołana obciążeniem łącza vs awaria szkieletu ISP',
          detail:
            'AAR traktuje straty pakietów w ISP identycznie niezależnie od tego, czy wynikają ze złego styku operatora, czy z własnego routera przepełniającego policer ISP. Zawsze łącz AAR z precyzyjnym **kształtowaniem ruchu wyjściowego** (`shape average` nieco poniżej CIR), aby LLQ chronił głos i sondy BFD przed lokalnym wysyceniem wysyłania.'
        },
        {
          title: 'Asymetryczne kierowanie i ryzyko zapory stanowej',
          detail:
            'AAR ocenia kondycję tunelu niezależnie w każdym kierunku (`local -> remote`). Jeśli jedna strona naruszy SLA wcześniej, pakiety wychodzące idą przez MPLS, a powrotne zostają na DIA — zrywając inspekcję urządzeń stanowych (jeśli stoją poza fabricem) i powodując anomalie rozdzielonego RTT. Preferuj **pertunelowy QoS i spójne timery** na parach hub i spoke.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Subsekundowe przełączanie BFD (`hello 100 ms, mult 3`) na łączach szerokopasmowych i LTE zamienia chwilowe zaniki sygnału radiowego w pełne rozłączenia tuneli i przeliczanie OMP/przepływów. Zastrzeż timery subsekundowe wyłącznie dla dedykowanych łączy prywatnych Ethernet/MPLS, nigdy dla współdzielonych łączy radiowych lub konsumenckiego DIA.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli niestabilne łącze wywołuje ciągłą oscylację podczas awarii, natychmiast i czysto **odizoluj zdegradowany kolor** (zwiększ timer tłumienia/wstrzymania BFD lub wyłącz administracyjnie interfejs tunelu na czas zgłoszenia u operatora), zamiast wielokrotnie edytować globalne polityki SLA AAR.'
        }
      ],
      cliTitles: [
        'Wykrywanie spadków blackout vs miękkich przełączeń brownout (Simulated evidence)',
        'Konfiguracja tłumienia i separacji timerów według kolorów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd history` odróżnia prawdziwe zdarzenia `Down` (całkowite awarie) od stale podniesionych (`Up`) tuneli raportujących wysokie straty/jitter (degradacja), a kolor LTE używa złagodzonego 15-sekundowego wykrywania BFD, tłumiąc wahania przy krótkich zanikach sygnału komórkowego.',
      troubleshooting: [
        {
          symptom: 'Ruch AAR przeskakuje tam i z powrotem między DIA i MPLS co 2–4 minuty jak metronom',
          causes: [
            'Lokalne wysycenie wysyłania w oddziale wypycha DIA ponad CIR, powodując straty; przeniesienie ruchu na MPLS oczyszcza przeciążenie DIA, przez co łącze znów wygląda na zdrowe.',
            'Brakujący shaper wyjściowy QoS lub ustawiony powyżej CIR operatora.'
          ],
          resolution: [
            'Zastosuj kształtowanie wyjściowe na poziomie 90–95% wykupionego CIR DIA z kolejką priorytetową dla głosu oraz sond CS6/BFD.',
            'Zwiększ `app-route multiplier`, aby okno powrotu przekraczało cykle przejściowych skoków ruchu, i zweryfikuj wykresy utylizacji łącza.'
          ]
        },
        {
          symptom: 'Zapasowy tunel LTE wielokrotnie rozłącza się mimo akceptowalnego wskaźnika sygnału komórkowego',
          causes: [
            'Agresywne timery BFD w stylu MPLS (`hello 500 ms`) skopiowane bezrefleksyjnie na transport LTE/5G o dużym jitterze.',
            'Limit czasu sesji CGNAT operatora lub handover radiowy przekracza krótki interwał martwego timera BFD.'
          ],
          resolution: [
            'Skonfiguruj dedykowany profil BFD `color lte` z `hello-interval 3000` i `multiplier 5` (15 s timer wykrywania awarii).',
            'Upewnij się, że timery IPsec DPD / NAT-T keepalive nie kolidują z usuwaniem nieaktywnych sesji CGNAT u operatora.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozróżnianie blackout vs brownout i strojenie histerezy',
        objectives: [
          'Wstrzyknąć symulowaną utratę pakietów vs całkowity zanik i porównać wyniki stanów BFD/AAR',
          'Wykazać, dlaczego kształtowanie wyjściowe zapobiega samoistnej oscylacji AAR'
        ],
        steps: [
          'Porównaj sygnatury `show sdwan bfd history` dla twardego zerwania łącza (5 s BFD down) oraz degradacji z 4% strat (BFD pozostaje UP, SLA naruszone).',
          'Zaprojektuj osobne profile timerów BFD dla `mpls`, `biz-internet` i `lte` na szablonie oddziału z dwoma hubami.',
          'Udokumentuj 3-krokowy runbook stabilizacji niestabilnego koloru ISP bez zmiany globalnych klas SLA.'
        ]
      },
      interviewQA: [
        {
          q: 'Wyjaśnij różnicę operacyjną między awarią blackout a degradacją brownout w Catalyst SD-WAN.',
          a: 'B1-B2: Blackout oznacza całkowicie martwe łącze, podczas gdy brownout oznacza łącze nadal działające, ale o złej jakości. Szczegóły Senior: Blackout zrywa sesję BFD (`bfd_hello × bfd_mult`), usuwając tunel globalnie z tablic OMP/FIB. Brownout pozostawia BFD w stanie `UP` i polega na kroczącej ocenie SLA AAR (`poll-interval × multiplier`), aby selektywnie przenosić dotknięte klasy aplikacji ze zdegradowanego koloru.'
        },
        {
          q: 'Co wywołuje samoistną oscylację AAR po przełączeniu z przeciążonego łącza szerokopasmowego?',
          a: 'B1-B2: Zabranie ruchu z przeciążonego łącza sprawia, że staje się ono puste i znów wygląda na zdrowe, więc ruch wraca na nie z powrotem. Szczegóły Senior: Ponieważ AAR nie odróżnia strat po stronie ISP od własnych odrzuceń w buforze wysyłania, opróżnienie łącza natychmiast obniża straty do 0%. Gdy okno przesuwne zapełni się czystymi próbkami, AAR cofa wszystkie przepływy i natychmiast odtwarza degradację. Precyzyjny shaper wyjściowy QoS i rozbudowa pasma przerywają tę pętlę.'
        },
        {
          q: 'Dlaczego LTE/5G oraz MPLS muszą mieć różne timery BFD na tym samym routerze SD-WAN?',
          a: 'B1-B2: Łącza komórkowe naturalnie mają większe wahania opóźnienia i krótkie przerwy, więc ciasne timery wywołują fałszywe rozłączenia. Szczegóły Senior: MPLS/Ethernet zwykle stabilnie utrzymuje `1000 ms × 5` (5 s). Zastosowanie subsekundowych timerów na LTE/5G sprawia, że przełączenia radiowe i jitter szeregowania wyglądają jak przerwanie światłowodu, powodując zbędne przełączanie tuneli i zrywanie głosu.'
        },
        {
          q: 'Czy kierowanie AAR może powodować asymetryczne ścieżki między oddziałem a hubem?',
          a: 'B1-B2: Tak, jedna strona może zdecydować się na zmianę tunelu wcześniej niż druga. Szczegóły Senior: Każdy cEdge ocenia politykę AAR niezależnie dla ruchu wychodzącego na podstawie lokalnego kroczącego widoku SLA. Chwilowa asymetria podczas degradacji jest normalna przy czystym przekazywaniu IP w nakładce, lecz każda zapora stanowa w torze między kolorami hub/spoke musi stać w symetrycznym punkcie lub zostać pominięta.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-aar-preferred-fallback
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-aar-preferred-fallback',
    {
      title: 'Основний і резервний пріоритетні кольори, strict і fallback-to-best-path',
      designBrief:
        'Опануйте критерії вибору дій AAR у Catalyst SD-WAN — `preferred-color`, `backup-sla-preferred-color`, `strict` і типовий резервний варіант, щоб точно контролювати перемикання, коли жоден тунель не відповідає SLA.',
      overview:
        'Збіг із класом SLA — це лише половина політики AAR; **блок дій** визначає, *який* тунель in-SLA перемагає і що відбувається, коли **кожен** тунель порушує SLA. Нерозуміння відмінностей між `preferred-color`, `backup-sla-preferred-color` і `strict` є причиною №1 ситуацій, коли критичний трафік ERP випадково **непомітно відкидається** під час одночасної деградації двох ISP.',
      keyConcepts: [
        {
          term: 'Preferred Color (перевага в межах SLA)',
          detail:
            'Коли кілька тунелів відповідають класу SLA, трафік прив’язується до списку `preferred-color`. Якщо кілька перелічених кольорів одночасно перебувають у стані in-SLA, трафік **балансується за ECMP** між ними, а не впорядковується суворо зліва направо (якщо не розділити їх іншими механізмами політик або впорядкованими кольорами).'
        },
        {
          term: 'Backup SLA Preferred Color (порятунок при порушенні SLA)',
          detail:
            'Якщо **жоден** тунель не відповідає класу SLA, `backup-sla-preferred-color` спрямовує трафік до визначеного кольору, попри те що він out-of-SLA (наприклад, утримуючи голос на `mpls` замість випадкового розпорошення на перевантажений `biz-internet` чи дорогий лімітований LTE).'
        },
        {
          term: 'Ризик відкидання в режимі `strict`',
          detail:
            'Додавання `strict` наказує cEdge **ВІДКИДАТИ (DROP)** пакети, коли жоден тунель не задовольняє клас SLA (замість переходу на будь-який живий тунель). Використовуйте `strict` *лише* для явного некритичного трафіку або вимог комплаєнсу, який ніколи не повинен іти резервним кольором (наприклад, великі обсяги реплікації, заборонені на лімітованому LTE).'
        }
      ],
      architectureDetails: [
        {
          title: 'Порядок оцінювання дерева рішень',
          detail:
            'Крок 1: Оцінити всі живі тунелі за класом SLA. Крок 2: Якщо >=1 тунель відповідає SLA і збігається з `preferred-color`, балансувати між ними. Крок 3: Якщо >=1 тунель відповідає SLA на *непріоритетних* кольорах, використати ці тунелі in-SLA. Крок 4: Якщо **нуль** тунелів відповідають SLA: якщо задано `strict` -> **DROP**; інакше якщо живий `backup-sla-preferred-color` -> використати його; інакше перейти до будь-якого живого тунелю (best-path / ECMP).'
        },
        {
          title: 'Захист лімітованого LTE від випадкового резервного переходу масового трафіку',
          detail:
            'Для важких резервних копій або потокового відео поєднуйте `preferred-color biz-internet mpls` із `backup-sla-preferred-color biz-internet` і `strict` лише тоді, коли зупинка масової реплікації під час подвійної деградації каналів явно погоджена — це запобігає рахунку за перевищення ліміту LTE на тисячі доларів за одну ніч.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не прикріплюйте `strict` до голосу, автентифікації (RADIUS/ISE/AD), DNS або підмереж керування. Під час регіональної деградації оператора, коли й MPLS, і DIA ненадовго перевищують `150 ms`, `strict` перетворює деградоване, але робоче з’єднання на **100% жорстку відмову**.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед фіксацією будь-якої дії `strict` протестуйте політику в лабораторії або на некритичному пілотному майданчику, зімітувавши відмову SLA обох кольорів. Якщо в промисловому середовищі виникає небажана втрата трафіку, видаліть `strict` із послідовності політики й негайно оновіть централізовану політику через vSmart.'
        }
      ],
      cliTitles: [
        'Комбінації дій AAR: Preferred, Backup і Strict (Simulated evidence)',
        'Перевірка вибору дій Preferred/Strict на cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan policy from-vsmart` відображає точні директиви `preferred-color`, `backup-sla-preferred-color` і `strict` для кожної послідовності, підтверджуючи, що голос ніколи не відкидається при подвійній деградації, тоді як масове резервне копіювання дотримується обмежень `strict`.',
      troubleshooting: [
        {
          symptom: 'Критичний застосунок філії повністю зупиняється, коли й MPLS, і DIA показують незначні сплески затримки вище SLA',
          causes: [
            'Послідовність політики містить `strict`, через що cEdge відкидає пакети щоразу, коли жоден тунель не відповідає класу SLA.',
            'Тунелі BFD залишаються UP, тож команда експлуатації не одразу помічає, що політика AAR активно відкидає трафік.'
          ],
          resolution: [
            'Перевірте `show sdwan policy from-vsmart` на наявність `strict` у відповідному VPN і послідовності.',
            'Видаліть `strict` і налаштуйте `backup-sla-preferred-color mpls` (або покладіться на типовий fallback-to-best-path).'
          ]
        },
        {
          symptom: 'Трафік рівномірно балансується між MPLS і DIA, хоча прописано `preferred-color mpls biz-internet`',
          causes: [
            'Обидва кольори одночасно перебувають у стані in-SLA, а Catalyst SD-WAN розглядає кілька кольорів в одному `preferred-color` як рівноцінну пріоритетну групу.',
            'Адміністратор помилково припустив суворе впорядкування зліва направо.'
          ],
          resolution: [
            'Вкажіть лише `preferred-color mpls`, якщо MPLS має нести 100% трафіку в здоровому стані; DIA буде автоматично використано, коли MPLS порушить SLA.',
            'Використовуйте `backup-sla-preferred-color` або окремий пріоритет TLOC для суворої маршрутизації active/standby.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Таблиця істинності перемикання AAR через 3 транспорти',
        objectives: [
          'Відобразити рішення пересилання пакетів для всіх комбінацій станів SLA (pass/fail)',
          'Переконатися у відсутності ненавмисних відкидань пакетів для критичних VPN'
        ],
        steps: [
          'Складіть таблицю істинності для 3 транспортів (`mpls`, `biz-internet`, `lte`) зі станами `IN-SLA`, `OUT-OF-SLA` та `DOWN`.',
          'Простежте результати для `preferred-color mpls`, `backup-sla-preferred-color mpls` (без strict) порівняно зі `strict`.',
          'Перевірте, де опиняються голос, ERP і масова реплікація під час одночасної деградації MPLS та DIA.'
        ]
      },
      interviewQA: [
        {
          q: 'Якщо і `mpls`, і `biz-internet` відповідають SLA, як поводиться `preferred-color mpls biz-internet`?',
          a: 'B1-B2: Трафік розподіляється між обома каналами замість того, щоб перший вважався активним, а другий резервним. Деталі Senior: Кольори, перелічені в одному рядку `preferred-color`, утворюють рівноцінну пріоритетну множину для балансування ECMP, коли кілька кольорів перебувають у стані in-SLA. Щоб задати суворий режим active/standby, вкажіть лише `preferred-color mpls`; `biz-internet` буде обрано автоматично, коли `mpls` вийде за межі SLA.'
        },
        {
          q: 'Що відбувається, коли ВСІ тунелі порушують клас SLA і налаштовано `strict`?',
          a: 'B1-B2: Маршрутизатор відкидає відповідні пакети замість того, щоб відправляти їх через деградований тунель. Деталі Senior: `strict` пригнічує типовий fallback-to-best-path і навіть резервний перехід `backup-sla-preferred-color`, коли жоден тунель не відповідає порогам SLA. Це доречно лише для некритичних масових передач (наприклад, резервних копій через лімітований LTE), але ніколи для голосу чи трафіку площини керування.'
        },
        {
          q: 'Коли ви б навмисно налаштували `backup-sla-preferred-color` без `strict`?',
          a: 'B1-B2: Коли потрібно, щоб під час подвійної деградації трафік обрав конкретний найменш проблемний канал, а не перестрибнув на дорогий або нестабільний лінк. Деталі Senior: Наприклад, якщо і MPLS, і DIA порушують SLA під час регіональної проблеми ISP, `backup-sla-preferred-color mpls` фіксує голос на передбачуваному приватному MPLS замість випадкового хешування через деградований публічний інтернет або лімітований LTE.'
        },
        {
          q: 'Чому збій через `strict` часто спантеличує інженерів NOC під час первинного тріажу?',
          a: 'B1-B2: Бо інтерфейси, BGP, OMP і тунелі BFD досі відображаються як UP і зелені. Деталі Senior: Оскільки м’яка деградація не розриває BFD, панелі моніторингу показують здоровий стан тунелів, тоді як AAR мовчки відкидає відповідні потоки в площині пересилання. Перевірка `show sdwan policy from-vsmart` разом із `show sdwan app-route stats` миттєво виявляє цю невідповідність.'
        }
      ]
    },
    {
      title: 'Główny i zapasowy preferowany kolor, strict i fallback-to-best-path',
      designBrief:
        'Opanuj kryteria wyboru działań AAR w Catalyst SD-WAN — `preferred-color`, `backup-sla-preferred-color`, `strict` i domyślny wariant awaryjny, aby dokładnie kontrolować przełączanie, gdy żaden tunel nie spełnia SLA.',
      overview:
        'Dopasowanie klasy SLA to tylko połowa polityki AAR; **blok akcji** decyduje, *który* tunel in-SLA wygrywa i co dzieje się, gdy **każdy** tunel narusza SLA. Błędne zrozumienie relacji między `preferred-color`, `backup-sla-preferred-color` i `strict` jest główną przyczyną sytuacji, w której krytyczny ruch ERP zostaje **po cichu odrzucony** podczas jednoczesnej degradacji obu łącz ISP.',
      keyConcepts: [
        {
          term: 'Preferred Color (preferencja w ramach SLA)',
          detail:
            'Gdy wiele tuneli spełnia klasę SLA, ruch jest kierowany do listy `preferred-color`. Jeśli kilka wskazanych kolorów jednocześnie spełnia SLA, ruch jest **równoważony przez ECMP** między nimi, a nie wybierany ściśle od lewej do prawej (chyba że rozdzielono je odrębną logiką polityk lub uporządkowanymi kolorami).'
        },
        {
          term: 'Backup SLA Preferred Color (ratunek poza SLA)',
          detail:
            'Jeśli **żaden** tunel nie spełnia klasy SLA, `backup-sla-preferred-color` kieruje ruch na wskazany kolor mimo stanu out-of-SLA (na przykład utrzymując głos na `mpls` zamiast losowego rozpraszania na przeciążony `biz-internet` lub drogie limitowane LTE).'
        },
        {
          term: 'Ryzyko odrzucania w trybie `strict`',
          detail:
            'Dodanie `strict` nakazuje cEdge **ODRZUCENIE (DROP)** pakietów, gdy żaden tunel nie spełnia klasy SLA (zamiast powrotu do dowolnego żywego tunelu). Stosuj `strict` *wyłącznie* dla jawnie niekrytycznego ruchu lub wymogów zgodności, który nigdy nie może przejść przez łącze zapasowe (np. duże replikacje zabronione na płatnym LTE).'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność oceny drzewa decyzyjnego',
          detail:
            'Krok 1: Oceń wszystkie żywe tunele względem klasy SLA. Krok 2: Jeśli >=1 tunel spełnia SLA i pasuje do `preferred-color`, równoważ obciążenie między nimi. Krok 3: Jeśli >=1 tunel spełnia SLA na *niepreferowanych* kolorach, użyj tych tuneli in-SLA. Krok 4: Jeśli **zero** tuneli spełnia SLA: gdy ustawiono `strict` -> **DROP**; w przeciwnym razie jeśli żyje `backup-sla-preferred-color` -> użyj go; inaczej wróć do dowolnego żywego tunelu (best-path / ECMP).'
        },
        {
          title: 'Ochrona limitowanego LTE przed przypadkowym ruchem masowym',
          detail:
            'Dla ciężkich kopii zapasowych lub strumieni wideo łącz `preferred-color biz-internet mpls` z `backup-sla-preferred-color biz-internet` i `strict` tylko wtedy, gdy przerwanie replikacji masowej podczas podwójnej degradacji jest formalnie zatwierdzone — zapobiega to wysokim opłatom za przekroczenie pakietu LTE w jedną noc.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie przypinaj `strict` do głosu, uwierzytelniania (RADIUS/ISE/AD), DNS ani podsieci zarządzania. Podczas regionalnej degradacji operatora, gdy zarówno MPLS, jak i DIA chwilowo przekraczają `150 ms`, `strict` zamienia zdegradowane, lecz działające połączenie w **100% twardą awarię**.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przed zatwierdzeniem jakiejkolwiek akcji `strict` przetestuj politykę w laboratorium lub na niekrytycznym oddziale pilotażowym, symulując jednoczesne niespełnienie SLA na obu kolorach. Jeśli w produkcji pojawi się niezamierzone wycinanie ruchu, usuń `strict` z sekwencji polityki i natychmiast wypchnij aktualizację polityki centralnej przez vSmart.'
        }
      ],
      cliTitles: [
        'Kombinacje akcji AAR: Preferred, Backup i Strict (Simulated evidence)',
        'Weryfikacja wyboru akcji Preferred/Strict na cEdge (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan policy from-vsmart` odzwierciedla dokładne dyrektywy `preferred-color`, `backup-sla-preferred-color` i `strict` na sekwencję, potwierdzając, że głos nigdy nie jest odrzucany przy podwójnej degradacji, podczas gdy kopie masowe respektują zabezpieczenia `strict`.',
      troubleshooting: [
        {
          symptom: 'Krytyczna aplikacja oddziałowa całkowicie staje, gdy MPLS i DIA wykazują niewielkie skoki opóźnienia ponad SLA',
          causes: [
            'Sekwencja polityki zawiera `strict`, przez co cEdge odrzuca pakiety za każdym razem, gdy żaden tunel nie spełnia klasy SLA.',
            'Tunele BFD pozostają UP, więc zespoły operacyjne nie zauważają od razu, że polityka AAR aktywnie wyrzuca ruch.'
          ],
          resolution: [
            'Sprawdź `show sdwan policy from-vsmart` pod kątem `strict` w danym VPN i sekwencji.',
            'Usuń `strict` i skonfiguruj `backup-sla-preferred-color mpls` (lub zdaj się na domyślny fallback-to-best-path).'
          ]
        },
        {
          symptom: 'Ruch rozkłada się równomiernie między MPLS i DIA mimo wpisu `preferred-color mpls biz-internet`',
          causes: [
            'Oba kolory jednocześnie spełniają SLA, a Catalyst SD-WAN traktuje wiele kolorów na jednej liście `preferred-color` jako grupę o równym koszcie.',
            'Operator błędnie założył ścisłą kolejność od lewej do prawej.'
          ],
          resolution: [
            'Wskaż wyłącznie `preferred-color mpls`, jeśli MPLS ma przenosić 100% ruchu w zdrowym stanie; DIA zostanie użyty automatycznie, gdy MPLS naruszy SLA.',
            'Użyj `backup-sla-preferred-color` lub osobnej preferencji TLOC dla ścisłego trybu active/standby.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Tabela prawdy przełączania AAR na 3 transportach',
        objectives: [
          'Zmapować decyzje przekazywania pakietów dla wszystkich permutacji stanów SLA (pass/fail)',
          'Zweryfikować brak niezamierzonych odrzuceń pakietów dla krytycznych VPN'
        ],
        steps: [
          'Utwórz tabelę prawdy dla 3 transportów (`mpls`, `biz-internet`, `lte`) ze stanami `IN-SLA`, `OUT-OF-SLA` i `DOWN`.',
          'Prześledź wyniki dla `preferred-color mpls`, `backup-sla-preferred-color mpls` (bez strict) w porównaniu do `strict`.',
          'Sprawdź, dokąd trafia głos, ERP oraz replikacja masowa podczas podwójnej degradacji MPLS i DIA.'
        ]
      },
      interviewQA: [
        {
          q: 'Jeśli zarówno `mpls`, jak i `biz-internet` spełniają SLA, jak zachowuje się `preferred-color mpls biz-internet`?',
          a: 'B1-B2: Ruch jest dzielony między oba łącza zamiast traktowania pierwszego jako aktywnego, a drugiego jako zapasowego. Szczegóły Senior: Kolory wymienione w jednej linii `preferred-color` tworzą równoprawny zestaw preferowany dla równoważenia ECMP, gdy wiele kolorów jest in-SLA. Aby wymusić ścisłe active/standby, podaj tylko `preferred-color mpls`; `biz-internet` zostanie wybrany automatycznie, gdy `mpls` wypadnie poza SLA.'
        },
        {
          q: 'Co się dzieje, gdy WSZYSTKIE tunele naruszają klasę SLA i skonfigurowano `strict`?',
          a: 'B1-B2: Router odrzuca dopasowane pakiety zamiast wysyłać je przez zdegradowany tunel. Szczegóły Senior: `strict` blokuje domyślny fallback-to-best-path, a nawet przejście na `backup-sla-preferred-color`, gdy zero tuneli spełnia progi SLA. Nadaje się wyłącznie do niekrytycznych transferów masowych (np. kopii zapasowych przez limitowane LTE), nigdy dla głosu lub ruchu sterowania.'
        },
        {
          q: 'Kiedy celowo skonfigurowałbyś `backup-sla-preferred-color` bez `strict`?',
          a: 'B1-B2: Gdy chcesz, aby podczas podwójnej degradacji ruch wybrał konkretne najmniej złe łącze zamiast przeskoczyć na drogie lub niestabilne. Szczegóły Senior: Przykładowo, jeśli MPLS i DIA naruszą SLA podczas regionalnej awarii ISP, `backup-sla-preferred-color mpls` przypina głos do przewidywalnego prywatnego MPLS zamiast losowego hashowania przez zdegradowany internet publiczny lub limitowane LTE.'
        },
        {
          q: 'Dlaczego awaria spowodowana przez `strict` często dezorientuje inżynierów NOC podczas wstępnego triażu?',
          a: 'B1-B2: Ponieważ interfejsy, BGP, OMP i tunele BFD nadal pokazują stan UP i świecą na zielono. Szczegóły Senior: Ponieważ miękka degradacja nie zrywa BFD, pulpity monitorujące raportują zdrowe tunele, podczas gdy AAR po cichu odrzuca dopasowane przepływy w płaszczyźnie przekazywania. Sprawdzenie `show sdwan policy from-vsmart` z `show sdwan app-route stats` natychmiast ujawnia tę rozbieżność.'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-aar-nbar-dpi-first-pkt
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-aar-nbar-dpi-first-pkt',
    {
      title: 'Класифікація застосунків — затримка першого пакета NBAR2/SD-AVC і динамічні хмарні застосунки',
      designBrief:
        'З’ясуйте, як глибока інспекція пакетів (DPI) NBAR2, SD-AVC та кешування першого пакета класифікують зашифрований трафік хмарних застосунків і SaaS. Усуньте стан гонитви під час спрямування першого пакета, що порушує потоки з відстеженням стану.',
      overview:
        'Політики AAR і DIA часто зіставляють **назви застосунків** (`office365`, `webex`, `sap`, `zoom`) замість статичних IP-префіксів. Оскільки **NBAR2 DPI** не може зчитати ідентифікатор рівня L7 із порожнього пакета TCP `SYN`, перші 3–6 пакетів нового потоку проходять через **типовий маршрут** до завершення класифікації — це класичне джерело непомітних промахів політики, асиметричних виходів DIA і збоїв доступу до SaaS.',
      keyConcepts: [
        {
          term: 'Затримка першого пакета (гонитва TCP SYN)',
          detail:
            'Рукостискання TCP завершується раніше, ніж надходить заголовок HTTP Host або TLS ClientHello SNI. Доки NBAR2 не класифікує пакет 4–6, маршрутизатор пересилає пакети за **резервним/типовим маршрутом**. Щойно класифікацію завершено, наступні пакети цього потоку збігаються з політикою застосунку — **що може переключити активний TCP-потік посеред сеансу**, якщо змінюється NAT або точка виходу!'
        },
        {
          term: 'Кеш потоків і класифікація першого пакета SD-AVC',
          detail:
            'Після одноразової ідентифікації IP/порту/SNI сервера NBAR2 кешує зіставлення всередині **кешу DNS/IP AppQoS/SD-AVC**, щоб *наступні* сеанси до цього IP призначення класифікувалися вже на **пакеті 1 (SYN)** — усуваючи перемикання виходу посеред потоку для наступних користувачів.'
        },
        {
          term: 'Шифрований трафік (TLS 1.3 / ECH / QUIC)',
          detail:
            'Сучасні SaaS-застосунки дедалі частіше використовують **TLS 1.3**, **QUIC (UDP/443)** і спільні IP-адреси CDN (Cloudflare, Akamai, AWS). Коли SNI приховано (майбутній ECH) або Protocol Pack застарів, NBAR2 відкочується до загального `ssl`/`unknown`, порушуючи гранулярні політики AAR/DIA, якщо не оновлювати регулярно Protocol Pack і динамічні списки Microsoft/Cloud SaaS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Динамічні списки хмарних застосунків проти статичних префіксів',
          detail:
            'Використовуйте **списки префіксів Cloud onRamp / SaaS** або **динамічні IP-фіди Microsoft 365** разом із NBAR2 для детермінованої маршрутизації на 1-му пакеті для високооб’ємних SaaS (M365, Webex, Zoom). Поєднання зіставлення за IP-префіксами та DPI гарантує, що навіть 1-й пакет «холодного» потоку піде через правильний вихід DIA або концентратор.'
        },
        {
          title: 'Керування життєвим циклом Protocol Pack',
          detail:
            'Провайдери SaaS щомісяця додають домени та змінюють відбитки TLS. Застарілі **NBAR2 Protocol Packs** на cEdge помилково класифікують медіапотоки Teams/Webex як загальний `ssl` або `udp`, непомітно скидаючи голос/відео в типову чергу best-effort/scavenger і обходячи захист SLA AAR.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнення повної інспекції NBAR2/SD-AVC DPI на високопродуктивних концентраторах підвищує навантаження CPU площини даних і використання пам’яті cEdge. Перед глобальним розгортанням політик на основі застосунків перевірте узгодженість версій Protocol Pack між філіями (`show sdwan app-fwd dpi summary`) і запас оперативної пам’яті на молодших моделях ISR/C8200.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо новий Protocol Pack спричиняє хибну класифікацію або підвищене завантаження CPU площини даних, відкотіться до попередньої перевіреної версії Protocol Pack через SD-WAN Manager Maintenance -> Software Upgrade/Protocol Pack або тимчасово зіставте критичні потоки ERP/голосу за **DSCP + префіксом призначення** на час аудиту сигнатур DPI.'
        }
      ],
      cliTitles: [
        'Перевірка потоків NBAR2 DPI і версії Protocol Pack (Simulated evidence)',
        'Гібридна стратегія зіставлення префіксів та списку застосунків (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip nbar version` показує актуальний випуск Protocol Pack, `show sdwan app-fwd dpi flows` відображає точну класифікацію активних потоків SaaS (`office365`, `webex`), а трафік ERP детерміновано зіставляється на 1-му пакеті через `PFX_ERP_DC`.',
      troubleshooting: [
        {
          symptom: 'Перший сеанс користувача до хмарного застосунку обривається або зависає через DIA, тоді як повторна спроба через 5 секунд працює',
          causes: [
            'Холодний кеш DNS/NBAR: TCP `SYN` вийшов через централізований ЦОД, тоді як TLS ClientHello після DPI збігся з локальним DIA, що призвело до асиметричного розриву NAT.',
            'Жоден статичний префікс-лист SaaS не поєднаний зі списком застосунків NBAR.'
          ],
          resolution: [
            'Увімкніть перегляд DNS (DNS snooping) / кеш першого пакета SD-AVC і додайте офіційні динамічні списки префіксів SaaS (наприклад, фід M365) для спрямування 1-го пакета.',
            'Перевірте поведінку зіставлення командою `show sdwan app-fwd dpi flows`.'
          ]
        },
        {
          symptom: 'Медіатрафік Microsoft Teams або Webex визначається як загальний `ssl` або `unknown` і втрачає захист SLA для голосу',
          causes: [
            'У застарілому NBAR2 Protocol Pack відсутні оновлені сигнатури SaaS TLS/QUIC.',
            'Трафік використовує шифрований DNS/DoH або нові порти UDP, які ще не відстежуються.'
          ],
          resolution: [
            'Оновіть NBAR2 Protocol Pack на всіх cEdge через SD-WAN Manager.',
            'Доповніть DPI явною класифікацією за **DSCP EF / AF41** і зіставленням префіксів призначення UDP-медіа.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит затримки першого пакета та гібридного спрямування префікси + DPI',
        objectives: [
          'Порівняти класифікацію з холодним і прогрітим кешем на cEdge',
          'Поєднати динамічні IP-префікси зі списками застосунків NBAR2 для маршрутизації без стану гонитви'
        ],
        steps: [
          'Простежте імітовану послідовність TCP `SYN` -> `SYN-ACK` -> `ACK` -> `ClientHello (SNI)` і визначте момент спрацьовування NBAR2.',
          'Спроєктуйте гібридну політику AAR/DIA, що спершу зіставляє статичні/динамічні префікси для голосу/ERP/M365, а NBAR2 — для решти SaaS-застосунків.',
          'Складіть щоквартальний чекліст обслуговування Protocol Pack із етапами пілоту, аудиту CPU та відкату.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому маршрутизація DIA на основі DPI може зламати найперший TCP-сеанс до нової IP-адреси SaaS?',
          a: 'B1-B2: Бо маршрутизатор не знає, що це за застосунок, доки не пройде кілька пакетів, тому початок з’єднання може піти хибним шляхом. Деталі Senior: TCP `SYN` не містить заголовків HTTP Host або TLS SNI. Якщо пакет 1 виходить через концентратор ЦОД, а пакет 4 (після класифікації NBAR) намагається вийти через локальний NAT DIA, віддалений сервер відкидає сеанс через зміну вихідної IP-адреси. Кеш першого пакета (DNS snooping/SD-AVC) і списки префіксів SaaS вирішують цю проблему.'
        },
        {
          q: 'Як кешування SD-AVC/NBAR усуває затримку першого пакета для наступних користувачів?',
          a: 'B1-B2: Щойно маршрутизатор розпізнає IP сервера, він запам’ятовує його, щоб майбутні підключення збігалися миттєво. Деталі Senior: Після класифікації пари IP/порт призначення або DNS-відповіді cEdge зберігає це зіставлення в кеші першого пакета. Наступні потоки до цього IP збігаються з політикою вже на початковому TCP `SYN`, не чекаючи інспекції TLS ClientHello.'
        },
        {
          q: 'Чому оновлення Protocol Pack є операційно критичними в Catalyst SD-WAN?',
          a: 'B1-B2: Хмарні застосунки постійно змінюються, і старі сигнатури маршрутизатора перестають їх упізнавати. Деталі Senior: Застарілі NBAR2 Protocol Packs помилково відносять потоки Teams, Zoom або Webex до загальних `ssl`/`udp`, непомітно обходячи захист SLA AAR, маркування QoS LLQ/AF41 і локальні політики виходу DIA.'
        },
        {
          q: 'Який вплив мають TLS 1.3 або QUIC на ідентифікацію застосунків за допомогою NBAR2?',
          a: 'B1-B2: Більше шифрування приховує деталі пакета, ускладнюючи маршрутизаторам визначення назви застосунку. Деталі Senior: TLS 1.3 шифрує сертифікати, а майбутній ECH приховує SNI; QUIC переносить HTTP/3 на шифрований UDP/443. Інженери повинні поєднувати NBAR2 Protocol Packs із довірою до DSCP, офіційними фідами IP/URL SaaS і хмарним спрямуванням замість покладатися лише на DPI.'
        }
      ]
    },
    {
      title: 'Klasyfikacja aplikacji — opóźnienie pierwszego pakietu NBAR2/SD-AVC i dynamiczne aplikacje chmurowe',
      designBrief:
        'Ustal, jak głęboka inspekcja pakietów (DPI) NBAR2, SD-AVC i buforowanie pierwszego pakietu klasyfikują szyfrowany ruch aplikacji chmurowych i SaaS. Usuń wyścig przy kierowaniu pierwszego pakietu zakłócający przepływy ze śledzeniem stanu.',
      overview:
        'Polityki AAR i DIA często dopasowują **nazwy aplikacji** (`office365`, `webex`, `sap`, `zoom`) zamiast statycznych prefiksów IP. Ponieważ **NBAR2 DPI** nie potrafi odczytać tożsamości warstwy L7 z pustego pakietu TCP `SYN`, pierwsze 3–6 pakietów nowego przepływu przechodzi **trasą domyślną** przed zakończeniem klasyfikacji — co stanowi klasyczne źródło cichych chybień polityki, asymetrycznych wyjść DIA oraz błędów dostępu do SaaS.',
      keyConcepts: [
        {
          term: 'Opóźnienie pierwszego pakietu (wyścig TCP SYN)',
          detail:
            'Uzgodnienie TCP kończy się przed nadejściem nagłówka HTTP Host lub TLS ClientHello SNI. Dopóki NBAR2 nie sklasyfikuje pakietu 4–6, router przekazuje pakiety przy użyciu **routingu zapasowego/domyślnego**. Po sklasyfikowaniu kolejne pakiety tego przepływu pasują do polityki aplikacji — **co może przełączyć aktywny przepływ TCP w trakcie sesji**, jeśli zmieni się NAT lub wyjście!'
        },
        {
          term: 'Pamięć podręczna przepływów i klasyfikacja pierwszego pakietu SD-AVC',
          detail:
            'Po jednorazowym zidentyfikowaniu IP/portu/SNI serwera NBAR2 zapisuje mapowanie w **buforze DNS/IP AppQoS/SD-AVC**, dzięki czemu *przyszłe* sesje do tego docelowego IP są klasyfikowane już na **pakiecie 1 (SYN)** — eliminując przełączanie wyjścia w trakcie połączenia dla kolejnych użytkowników.'
        },
        {
          term: 'Ruch szyfrowany (TLS 1.3 / ECH / QUIC)',
          detail:
            'Nowoczesne aplikacje SaaS coraz częściej stosują **TLS 1.3**, **QUIC (UDP/443)** oraz współdzielone adresy IP CDN (Cloudflare, Akamai, AWS). Gdy SNI jest ukryte (przyszły ECH) lub Protocol Pack jest nieaktualny, NBAR2 spada do ogólnego `ssl`/`unknown`, psując szczegółowe polityki AAR/DIA bez regularnej aktualizacji Protocol Packów i dynamicznych list Microsoft/Cloud SaaS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dynamiczne listy aplikacji chmurowych vs statyczne prefiksy',
          detail:
            'Łącz **listy prefiksów Cloud onRamp / SaaS** lub **dynamiczne kanały IP Microsoft 365** z NBAR2, aby zapewnić deterministyczny routing już na pakiecie 1 dla dużego ruchu SaaS (M365, Webex, Zoom). Połączenie dopasowania po prefiksie IP z DPI gwarantuje, że nawet 1. pakiet zimnego przepływu wybierze właściwe wyjście DIA lub koncentrator.'
        },
        {
          title: 'Zarządzanie cyklem życia Protocol Pack',
          detail:
            'Dostawcy SaaS co miesiąc dodają domeny i zmieniają odciski TLS. Przestarzałe **NBAR2 Protocol Packs** na cEdge błędnie klasyfikują strumienie mediów Teams/Webex jako ogólny `ssl` lub `udp`, po cichu kierując głos/wideo do domyślnej kolejki best-effort/scavenger z pominięciem ochrony SLA AAR.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włączenie pełnej inspekcji NBAR2/SD-AVC DPI na wysokoobciążonych hubach zwiększa zużycie CPU płaszczyzny danych i pamięci cEdge. Przed globalnym wdrożeniem polityk opartych na aplikacjach zweryfikuj spójność wersji Protocol Pack między oddziałami (`show sdwan app-fwd dpi summary`) oraz zapas RAM na mniejszych modelach ISR/C8200.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli nowy Protocol Pack wywołuje błędną klasyfikację lub wzrost zużycia CPU płaszczyzny danych, cofnij się do poprzedniej zweryfikowanej wersji Protocol Pack przez SD-WAN Manager Maintenance -> Software Upgrade/Protocol Pack albo tymczasowo dopasuj krytyczne przepływy ERP/głosu po **DSCP + prefiksie docelowym** na czas audytu sygnatur DPI.'
        }
      ],
      cliTitles: [
        'Inspekcja przepływów NBAR2 DPI i wersji Protocol Pack (Simulated evidence)',
        'Hybrydowa strategia dopasowania prefiksów i listy aplikacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip nbar version` wyświetla aktualne wydanie Protocol Pack, `show sdwan app-fwd dpi flows` pokazuje trafną klasyfikację aktywnych przepływów SaaS (`office365`, `webex`), a ruch ERP dopasowuje się deterministycznie już na pakiecie 1 przez `PFX_ERP_DC`.',
      troubleshooting: [
        {
          symptom: 'Pierwsza sesja użytkownika do aplikacji chmurowej zawodzi lub wisi przez DIA, ale ponowienie po 5 sekundach działa',
          causes: [
            'Zimny bufor DNS/NBAR: TCP `SYN` wyszedł przez centralne DC, natomiast TLS ClientHello po DPI dopasował się do lokalnego DIA, powodując asymetryczne zerwanie NAT.',
            'Brak statycznej listy prefiksów SaaS sparowanej z listą aplikacji NBAR.'
          ],
          resolution: [
            'Włącz podsłuch DNS (DNS snooping) / bufor pierwszego pakietu SD-AVC i dodaj oficjalne dynamiczne listy prefiksów SaaS (np. feed M365) do kierowania pakietu 1.',
            'Zweryfikuj dopasowanie poleceniem `show sdwan app-fwd dpi flows`.'
          ]
        },
        {
          symptom: 'Media Microsoft Teams lub Webex pojawiają się jako ogólne `ssl` lub `unknown` i tracą ochronę SLA głosu',
          causes: [
            'Nieaktualny NBAR2 Protocol Pack nie zawiera nowych sygnatur SaaS TLS/QUIC.',
            'Ruch korzysta z szyfrowanego DNS/DoH lub nowych portów UDP, które nie są jeszcze śledzone.'
          ],
          resolution: [
            'Zaktualizuj NBAR2 Protocol Pack na wszystkich cEdge z poziomu SD-WAN Manager.',
            'Uzupełnij DPI o jawną klasyfikację po **DSCP EF / AF41** i dopasowanie prefiksów docelowych mediów UDP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt opóźnienia pierwszego pakietu i hybrydowego kierowania prefiks + DPI',
        objectives: [
          'Porównać klasyfikację przy zimnym i rozgrzanym buforze na cEdge',
          'Połączyć dynamiczne prefiksy IP z listami aplikacji NBAR2 dla routingu bez wyścigu'
        ],
        steps: [
          'Prześledź symulowaną sekwencję TCP `SYN` -> `SYN-ACK` -> `ACK` -> `ClientHello (SNI)` i wskaż moment zadziałania NBAR2.',
          'Zaprojektuj hybrydową politykę AAR/DIA dopasowującą najpierw statyczne/dynamiczne prefiksy dla głosu/ERP/M365, a NBAR2 dla pozostałych aplikacji SaaS.',
          'Opracuj kwartalną listę kontrolną utrzymania Protocol Pack obejmującą etap pilotażu, audyt CPU i procedurę wycofania.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego routing DIA oparty na DPI potrafi zerwać pierwszą sesję TCP do nowego adresu IP SaaS?',
          a: 'B1-B2: Ponieważ router nie wie, jaka to aplikacja, dopóki nie przejdzie kilka pakietów, więc początek połączenia może pójść złą ścieżką. Szczegóły Senior: TCP `SYN` nie przenosi nagłówków HTTP Host ani TLS SNI. Jeśli pakiet 1 wyjdzie przez koncentrator DC, a pakiet 4 (po klasyfikacji NBAR) spróbuje wyjść lokalnym NAT DIA, zdalny serwer odrzuci sesję z powodu zmiany źródłowego IP. Bufor pierwszego pakietu (DNS snooping/SD-AVC) i listy prefiksów SaaS rozwiązują ten problem.'
        },
        {
          q: 'Jak buforowanie SD-AVC/NBAR usuwa opóźnienie pierwszego pakietu dla kolejnych użytkowników?',
          a: 'B1-B2: Gdy router raz rozpozna IP serwera, zapamiętuje je, aby przyszłe połączenia pasowały od razu. Szczegóły Senior: Po sklasyfikowaniu pary IP/port docelowy lub odpowiedzi DNS cEdge zapisuje mapowanie w buforze pierwszego pakietu. Kolejne przepływy do tego IP dopasowują politykę już na początkowym TCP `SYN`, bez czekania na inspekcję TLS ClientHello.'
        },
        {
          q: 'Dlaczego aktualizacje Protocol Pack są operacyjnie krytyczne w Catalyst SD-WAN?',
          a: 'B1-B2: Aplikacje chmurowe stale się zmieniają, a stare sygnatury routera przestają je rozpoznawać. Szczegóły Senior: Przestarzałe NBAR2 Protocol Packs błędnie wrzucają strumienie Teams, Zoom lub Webex do ogólnych `ssl`/`udp`, po cichu omijając ochronę SLA AAR, oznaczanie QoS LLQ/AF41 i lokalne polityki wyjścia DIA.'
        },
        {
          q: 'Jaki wpływ ma TLS 1.3 lub QUIC na identyfikację aplikacji przez NBAR2?',
          a: 'B1-B2: Silniejsze szyfrowanie ukrywa szczegóły pakietów, utrudniając routerom odgadnięcie nazwy aplikacji. Szczegóły Senior: TLS 1.3 szyfruje certyfikaty, a przyszły ECH ukrywa SNI; QUIC przenosi HTTP/3 na szyfrowany UDP/443. Inżynierowie muszą łączyć NBAR2 Protocol Packs z zaufaniem do DSCP, oficjalnymi kanałami IP/URL SaaS i sterowaniem brzegowym chmury zamiast polegać wyłącznie na DPI.'
        }
      ]
    }
  );


  // =========================================================================
  // 6. sdwan5d1-aar-tshoot-wrong-path
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-aar-tshoot-wrong-path',
    {
      title: 'Діагностика AAR — трафік іде хибним тунелем попри порушення SLA',
      designBrief:
        'Виконайте однозначну шестиетапну діагностику на Catalyst SD-WAN cEdge, щоб з’ясувати, чому бізнес-трафік залишається в тунелі зі зниженою якістю попри чинне порушення SLA в AAR.',
      overview:
        'Коли користувачі скаржаться на погану якість голосу чи ERP на деградованому каналі, оператори часто вважають, що AAR «зламався». Насправді 90% інцидентів AAR зводяться до **прогалин у застосуванні політики**, **неправильної області видимості `vpn-list`/`site-list`**, **хибної класифікації DPI**, **відсутності альтернативних тунелів in-SLA** або **повільних таймерів ковзного опитування**. Структурований робочий процес CLI виявляє точну першопричину менш ніж за 5 хвилин.',
      keyConcepts: [
        {
          term: 'Перевірка області дії політики площини керування та даних',
          detail:
            'Політики AAR повинні збігатися з **точним `site-id`** (`site-list`) та **сервісною VPN** (`vpn-list`) на вхідному/вихідному маршрутизаторі. Пропущений ідентифікатор майданчика або невідповідний напрямок (`from-service` проти `from-tunnel`) залишає політику взагалі не застосованою в цій філії.'
        },
        {
          term: 'Порядок послідовностей і правило першого збігу',
          detail:
            'Так само, як ACL, централізовані послідовності політики AAR оцінюються зверху вниз (`seq 10`, `20`, `30`) і зупиняються на **першому правилі, що збіглося**. Широкий префікс або `default-action`, розміщений вище за послідовність застосунку, непомітно затінює правило SLA.'
        },
        {
          term: 'Перевірка фактичного шляху пересилання (`simulate-flows`)',
          detail:
            'Ніколи не вгадуйте лише за таблицями маршрутизації, який тунель переносить потік. Використовуйте `show sdwan policy access-list-counters`, `show sdwan app-route stats` і **Cisco SD-WAN Manager Simulate Flows** (або `traceroute` / packet-trace), щоб довести обраний колір тунелю та стан SLA.'
        }
      ],
      architectureDetails: [
        {
          title: '6-етапний детермінований алгоритм тріажу AAR',
          detail:
            '(1) Підтвердіть отримання політики від vSmart (`show sdwan policy from-vsmart`). (2) Перевірте, що `site-list` і `vpn-list` охоплюють філію. (3) Переконайтеся, що тунелі BFD у стані UP, і перегляньте ковзну статистику (`show sdwan app-route stats`). (4) Перевірте збіг DPI/NBAR або префікса (`show sdwan app-fwd dpi flows`). (5) Перевірте `preferred-color`, `backup-sla-preferred-color` і чи є хоч один інший тунель у стані in-SLA. (6) Переконайтеся, що інтервал `poll-interval × multiplier` уже минув.'
        },
        {
          title: 'Перевірка на рівні пакетів через FIA Trace',
          detail:
            'На IOS-XE cEdge **Packet-Trace (EPC / FIA)** показує точні кроки Feature Invocation Array — підтверджуючи, чи потрапив потік у `SDWAN_APP_ROUTE`, з яким номером послідовності збігся або чи вийшов через правило DIA NAT замість оверлейного тунелю IPsec.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Запуск необмеженого `debug sdwan` або широкого `monitor capture` на перевантаженому промисловому концентраторі може довести завантаження CPU до 100% і поглибити аварію. Завжди застосовуйте жорсткі фільтри за IP джерела/призначення + портом і явні ліміти пакетів під час захоплення живого трафіку.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Після перевірки виправленої послідовності AAR або тимчасового перевизначення пріоритету тунелю під час активного інциденту видаліть усі тимчасові захоплення пакетів (`no monitor capture`), відновіть ревізію політики з історії в разі небажаного зміщення трафіку й задокументуйте першопричину (прогалина політики проти порушення SLA оператором).'
        }
      ],
      cliTitles: [
        '5-хвилинний чекліст CLI при хибному шляху AAR (Simulated evidence)',
        'Умовний Packet-Trace на IOS-XE для одного потоку (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan policy service-path` виводить точний віддалений TLOC/колір, обраний для `10.20.10.25 -> 10.200.10.50:3200`, а `show platform packet-trace summary` підтверджує чисте оцінювання `SDWAN_APP_ROUTE` без прихованих відкидань.',
      troubleshooting: [
        {
          symptom: 'Політика AAR виглядає справною в SD-WAN Manager, але `show sdwan policy from-vsmart` у філії не показує жодної app-route policy',
          causes: [
            '`site-id` філії відсутній у `apply-policy site-list` централізованої політики.',
            'Керівне з’єднання до vSmart застаріло/розірване або політика була збережена, але ніколи не **активована (Activated)**.'
          ],
          resolution: [
            'Перевірте стан активації політики в Manager -> Configuration -> Policies.',
            'Додайте `site-id` філії до цільового `site-list`, повторно активуйте політику та підтвердіть її появу в `show sdwan policy from-vsmart`.'
          ]
        },
        {
          symptom: 'Статистика AAR показує `biz-internet` у стані out-of-SLA, але `show sdwan policy service-path` досі обирає `biz-internet`',
          causes: [
            'Альтернативний тунель (`mpls`) *також* перебуває у стані out-of-SLA або DOWN, що запускає перехід на `backup-sla-preferred-color biz-internet`.',
            'Вихідний потік потрапляє під послідовність із вищим пріоритетом або політику даних, яка примусово задає `set local-tloc color biz-internet`.'
          ],
          resolution: [
            'Перевірте статус SLA для **кожного** віддаленого TLOC у `show sdwan app-route stats` — а не лише проблемного тунелю.',
            'Проведіть аудит правил централізованої **політики даних (data policy)** (які перевизначають/взаємодіють із вибором шляху AAR) і порядку послідовностей.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Пошук першопричин у трьох несправних сценаріях AAR',
        objectives: [
          'Виявити проблеми області дії політики, затінення послідовностей і переходу під час подвійної деградації за допомогою перевірок CLI'
        ],
        steps: [
          'Сценарій A: `show sdwan policy from-vsmart` порожній на філії `site-id 1042` — простежте виправлення в Manager.',
          'Сценарій B: `seq 10` зіставляє `0.0.0.0/0` вище за `seq 20`, що зіставляє `APP_VOICE` — спрогнозуйте та перевірте результат.',
          'Сценарій C: Обидва `mpls` і `biz-internet` перевищують SLA затримки при `backup-sla-preferred-color mpls` — задокументуйте очікувану поведінку.'
        ]
      },
      interviewQA: [
        {
          q: 'Яку найпершу команду ви виконуєте на cEdge, коли трафік ігнорує політику AAR?',
          a: 'B1-B2: Перевірити, чи маршрутизатор справді отримав політику від vSmart. Деталі Senior: Спершу виконайте `show sdwan policy from-vsmart`, щоб підтвердити активацію, `site-list` і область дії `vpn-list`. Багато збоїв зводяться до неактивованої чернетки політики або пропущеного `site-id`, а не до помилки маршрутизації.'
        },
        {
          q: 'Якщо MPLS порушив клас SLA, чому AAR може досі тримати трафік на MPLS?',
          a: 'B1-B2: Або резервний канал також не проходить SLA, або маршрутизатор ще чекає завершення вікна таймерів. Деталі Senior: Три типові причини: (1) усі інші тунелі одночасно перебувають out-of-SLA або down і `backup-sla-preferred-color mpls` утримує трафік, (2) ковзне вікно `poll-interval × multiplier` ще не спливло, або (3) вище за правилом AAR спрацювала централізована політика даних чи інша послідовність.'
        },
        {
          q: 'Як довести, яким саме TLOC піде конкретний TCP-потік, без здогадок?',
          a: 'B1-B2: Використати симулятор SD-WAN або команду `service-path`, щоб протестувати точні адреси джерела, призначення та порт. Деталі Senior: Виконайте `show sdwan policy service-path` (або Manager Simulate Flows) із VPN, вхідним інтерфейсом, src/dst IP, протоколом і портами; звірте з `show sdwan app-route stats` і фільтрованим виводом IOS-XE `packet-trace` FIA для беззаперечного доказу на рівні площини даних.'
        },
        {
          q: 'Яка операційна небезпека запуску нефільтрованих команд `debug` або захоплень під час аварії AAR?',
          a: 'B1-B2: Це може перевантажити CPU маршрутизатора й значно погіршити аварію. Деталі Senior: Нефільтровані захоплення пакетів або широкі debug перенаправляють трафік площини пересилання на керуючий CPU. Завжди обмежуйте трасування через `debug platform condition ipv4 <host>/32` і малу кількість пакетів (16–64), зупиняйте одразу після зняття вибірки та негайно очищайте умови.'
        }
      ]
    },
    {
      title: 'Diagnostyka AAR — ruch wybiera błędny tunel mimo naruszenia SLA',
      designBrief:
        'Przeprowadź jednoznaczną sześcioetapową diagnostykę na Catalyst SD-WAN cEdge, aby ustalić, dlaczego ruch biznesowy pozostaje w tunelu o obniżonej jakości mimo trwającego naruszenia SLA w AAR.',
      overview:
        'Gdy użytkownicy zgłaszają słabą jakość głosu lub ERP na zdegradowanym łączu, operatorzy często zakładają, że AAR „zepsuł się”. W rzeczywistości 90% incydentów AAR wynika z **luk w przypięciu polityki**, **błędnego zakresu `vpn-list`/`site-list`**, **błędnej klasyfikacji DPI**, **braku alternatywnych tuneli in-SLA** lub **powolnych timerów kroczącego odpytywania**. Zdyscyplinowana procedura CLI izoluje dokładną przyczynę źródłową w mniej niż 5 minut.',
      keyConcepts: [
        {
          term: 'Weryfikacja zakresu polityki płaszczyzny sterowania i danych',
          detail:
            'Polityki AAR muszą pasować do **dokładnego `site-id`** (`site-list`) oraz **usługowego VPN** (`vpn-list`) na routerze wejściowym/źródłowym. Pominięte ID lokalizacji lub niezgodny kierunek (`from-service` vs `from-tunnel`) pozostawia politykę całkowicie nieaktywną w tym oddziale.'
        },
        {
          term: 'Kolejność sekwencji i zasada pierwszego dopasowania',
          detail:
            'Podobnie jak ACL, scentralizowane sekwencje polityki AAR są oceniane z góry na dół (`seq 10`, `20`, `30`) i zatrzymują się na **pierwszej pasującej regule**. Szeroki prefiks lub `default-action` umieszczony powyżej sekwencji aplikacji po cichu zasłania regułę SLA.'
        },
        {
          term: 'Weryfikacja rzeczywistej ścieżki przekazywania (`simulate-flows`)',
          detail:
            'Nigdy nie zgaduj z samych tablic routingu, który tunel przenosi przepływ. Użyj `show sdwan policy access-list-counters`, `show sdwan app-route stats` oraz **Cisco SD-WAN Manager Simulate Flows** (lub `traceroute` / packet-trace), aby udowodnić wybrany kolor tunelu i stan SLA.'
        }
      ],
      architectureDetails: [
        {
          title: '6-etapowy deterministyczny przepływ triażu AAR',
          detail:
            '(1) Potwierdź wypchnięcie polityki z vSmart (`show sdwan policy from-vsmart`). (2) Potwierdź, że `site-list` i `vpn-list` obejmują oddział. (3) Potwierdź stan UP tuneli BFD i sprawdź kroczące statystyki (`show sdwan app-route stats`). (4) Sprawdź dopasowanie DPI/NBAR lub prefiksu (`show sdwan app-fwd dpi flows`). (5) Sprawdź `preferred-color`, `backup-sla-preferred-color` i to, czy *jakikolwiek* inny tunel jest rzeczywiście in-SLA. (6) Zweryfikuj, czy minęło okno `poll-interval × multiplier`.'
        },
        {
          title: 'Walidacja na poziomie pakietów przez FIA Trace',
          detail:
            'Na IOS-XE cEdge **Packet-Trace (EPC / FIA)** ujawnia dokładne kroki Feature Invocation Array — potwierdzając, czy przepływ trafił w `SDWAN_APP_ROUTE`, dopasował konkretny numer sekwencji, czy też wyszedł przez regułę DIA NAT zamiast tunelu nakładkowego IPsec.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Uruchomienie nieograniczonego `debug sdwan` lub szerokiego `monitor capture` na wysyconym produkcyjnym hubie może podbić zużycie CPU do 100% i pogłębić awarię. Zawsze stosuj ścisłe filtry źródłowego/docelowego IP + portu oraz jawne limity pakietów przy przechwytywaniu żywego ruchu.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Po przetestowaniu poprawionej sekwencji AAR lub tymczasowego nadpisania preferencji tunelu w aktywnym incydencie usuń wszystkie tymczasowe przechwytywania pakietów (`no monitor capture`), przywróć poprzednią rewizję polityki z historii w razie niezamierzonych przesunięć ruchu i udokumentuj przyczynę źródłową (luka w polityce vs naruszenie SLA operatora).'
        }
      ],
      cliTitles: [
        '5-minutowa lista kontrolna CLI przy błędnej ścieżce AAR (Simulated evidence)',
        'Warunkowy Packet-Trace w IOS-XE dla pojedynczego przepływu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan policy service-path` wyświetla dokładny zdalny TLOC/kolor wybrany dla `10.20.10.25 -> 10.200.10.50:3200`, a `show platform packet-trace summary` potwierdza czyste wykonanie `SDWAN_APP_ROUTE` bez cichych odrzuceń.',
      troubleshooting: [
        {
          symptom: 'Polityka AAR wygląda zdrowo w SD-WAN Manager, jednak `show sdwan policy from-vsmart` w oddziale nie pokazuje żadnej app-route policy',
          causes: [
            '`site-id` oddziału brakuje na liście `apply-policy site-list` polityki centralnej.',
            'Połączenie sterujące z vSmart jest nieaktualne/zerwane lub polityka została zapisana, ale nigdy **nie aktywowana (Activated)**.'
          ],
          resolution: [
            'Sprawdź stan aktywacji polityki w Manager -> Configuration -> Policies.',
            'Dodaj `site-id` oddziału do docelowej `site-list`, ponownie aktywuj politykę i potwierdź pojawienie się w `show sdwan policy from-vsmart`.'
          ]
        },
        {
          symptom: 'Statystyki AAR pokazują `biz-internet` jako out-of-SLA, lecz `show sdwan policy service-path` nadal wybiera `biz-internet`',
          causes: [
            'Tunel zapasowy (`mpls`) jest *również* out-of-SLA lub DOWN, uruchamiając awaryjne `backup-sla-preferred-color biz-internet`.',
            'Przepływ źródłowy trafia na sekwencję o wyższym priorytecie lub politykę danych wymuszającą `set local-tloc color biz-internet`.'
          ],
          resolution: [
            'Sprawdź status SLA **każdego** zdalnego TLOC w `show sdwan app-route stats` — nie tylko uszkodzonego tunelu.',
            'Przeprowadź audyt reguł centralnej **polityki danych (data policy)** (które nadpisują/współdziałają z wyborem ścieżki AAR) oraz kolejności sekwencji.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Triaż przyczyn źródłowych trzech uszkodzonych scenariuszy AAR',
        objectives: [
          'Odizolować problemy zakresu polityki, przesłaniania sekwencji i awaryjnego powrotu przy podwójnej degradacji za pomocą sprawdzeń CLI'
        ],
        steps: [
          'Scenariusz A: `show sdwan policy from-vsmart` jest puste w oddziale `site-id 1042` — prześledź naprawę w Manager.',
          'Scenariusz B: `seq 10` dopasowuje `0.0.0.0/0` powyżej `seq 20` dopasowującej `APP_VOICE` — przewidź i zweryfikuj rezultat.',
          'Scenariusz C: Zarówno `mpls`, jak i `biz-internet` przekraczają SLA opóźnienia przy `backup-sla-preferred-color mpls` — udokumentuj oczekiwane zachowanie.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakie jest absolutnie pierwsze polecenie, które uruchamiasz na cEdge, gdy ruch ignoruje politykę AAR?',
          a: 'B1-B2: Sprawdzić, czy router w ogóle otrzymał politykę z vSmart. Szczegóły Senior: Uruchom najpierw `show sdwan policy from-vsmart`, aby potwierdzić aktywację, `site-list` i zakres `vpn-list`. Wiele awarii wynika z nieaktywowanego szkicu polityki lub brakującego `site-id`, a nie z błędu routingu.'
        },
        {
          q: 'Jeśli MPLS nie spełnia klasy SLA, dlaczego AAR może nadal utrzymywać ruch na MPLS?',
          a: 'B1-B2: Albo łącze zapasowe również nie spełnia SLA, albo router nadal czeka na zamknięcie okna timerów. Szczegóły Senior: Trzy częste powody: (1) wszystkie inne tunele są jednocześnie out-of-SLA lub down i `backup-sla-preferred-color mpls` utrzymuje ruch, (2) kroczące okno `poll-interval × multiplier` jeszcze nie upłynęło, albo (3) centralna polityka danych lub wyższa sekwencja dopasowała ruch przed regułą AAR.'
        },
        {
          q: 'Jak udowodnić bez zgadywania, który dokładnie TLOC obsłuży dany przepływ TCP?',
          a: 'B1-B2: Użyć symulatora SD-WAN lub polecenia `service-path`, aby przetestować dokładne źródło, cel i port. Szczegóły Senior: Uruchom `show sdwan policy service-path` (lub Manager Simulate Flows) z podaniem VPN, interfejsu wejściowego, src/dst IP, protokołu i portów; skoreluj z `show sdwan app-route stats` i filtrowanym wynikiem IOS-XE `packet-trace` FIA dla jednoznacznego dowodu w płaszczyźnie danych.'
        },
        {
          q: 'Jakie jest zagrożenie operacyjne wynikające z uruchamiania niefiltrowanego `debug` lub przechwytywania podczas awarii AAR?',
          a: 'B1-B2: Może to przeciążyć CPU routera i znacznie pogłębić awarię. Szczegóły Senior: Niefiltrowane przechwytywanie pakietów lub szerokie debugi przekierowują ruch płaszczyzny przekazywania na CPU sterowania. Zawsze ograniczaj śledzenie przez `debug platform condition ipv4 <host>/32` oraz małą liczbę pakietów (16–64), zatrzymuj natychmiast po zebraniu próbki i usuwaj warunki zaraz po tym.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-qos-architecture-c8k
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-qos-architecture-c8k',
    {
      title: 'Архітектура QoS Catalyst SD-WAN — вхідна класифікація, черги й формування вихідного трафіку',
      designBrief:
        'Спроєктуйте наскрізний QoS на платформах Cisco Catalyst 8000 (cEdge), охопивши вхідну класифікацію та маркування, локальне зіставлення класів пересилання, ієрархічне формування трафіку на батьківському рівні й вихідне планування LLQ/CBWFQ.',
      overview:
        'На **Cisco Catalyst SD-WAN cEdge (IOS-XE / C8000)** QoS працює у два розділені етапи: (1) **Централізована політика даних (Centralized Data Policy)** класифікує трафік за застосунком/префіксом/DSCP і відображає його в абстрактний **forwarding-class** (`voice`, `critical`, `default`, `bulk`), за потреби перезаписуючи DSCP; та (2) **Локальна політика QoS (Localized QoS Policy)** на кожному транспортному WAN-інтерфейсі прив’язує ці класи пересилання до фізичних **черг, відсотків смуги, пріоритету LLQ, RED/WRED і батьківських вихідних шейперів**.',
      keyConcepts: [
        {
          term: 'Двоетапне розділення QoS',
          detail:
            'Відокремлення **класифікації** (централізована політика, єдина глобально) від **планування черг** (локальний шаблон інтерфейсу WAN, налаштований під швидкість кожного каналу) дозволяє одній глобальній політиці бізнес-класифікації чисто керувати філіями 10 Mbps LTE, майданчиками 200 Mbps DIA та концентраторами ЦОД 10 Gbps.'
        },
        {
          term: 'Ієрархічний QoS (батьківський шейпер HQoS)',
          detail:
            'Канали Carrier Ethernet і широкосмугові порти видають фізичний такт 1G/10G поверх нижчих контрактних CIR (наприклад, 100 Mbps). **Батьківський шейпер** (`bandwidth`/`shaping-rate`, заданий на 90–95% від CIR) переносить точку перевантаження в **буфери маршрутизатора cEdge** замість сліпого полісера ISP — саме там ваша дочірня політика LLQ/CBWFQ реально працює!'
        },
        {
          term: 'Прив’язка Forwarding Class -> Queue (`qos-map`)',
          detail:
            'Кожен клас пересилання зіставляється з апаратною чергою (`queue 0`–`queue 7`). **Queue 0** неявно зарезервовано для **трафіку площини керування / BFD / OMP** (`CS6`/DSCP 48) у Catalyst SD-WAN — ніколи не перезаписуйте й не виснажуйте її.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порядок операцій із пакетами (вихідний WAN)',
          detail:
            'Вхідний пакет LAN -> Централізована політика даних (класифікація -> `forwarding-class` + перемаркування DSCP) -> Інкапсуляція оверлею IPsec (внутрішній DSCP копіюється в зовнішній IP-заголовок) -> Вихідний транспортний інтерфейс **батьківський шейпер HQoS -> дочірні черги LLQ/CBWFQ -> лінія**. Шейпінг на *фізичному або підінтерфейсі* бачить усі шифровані тунелі однаково.'
        },
        {
          title: 'Урахування накладних витрат інкапсуляції IPsec/NAT-T',
          detail:
            'IPsec ESP + зовнішній IP + опційний NAT-T UDP додають ~56–73 байти на пакет (особливо відчутно на малих пакетах VoIP G.711/G.729!). Значення шейпера, задані на `100%` від CIR оператора, непомітно перевищують CIR після врахування зовнішніх заголовків, викликаючи tail-drop полісинг у ISP. Завжди залишайте **запас 5–10%** (або налаштуйте компенсацію накладних витрат `adjust-bytes`, де це підтримується).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Застосування неправильно розрахованого `shaping-rate` (наприклад, введення `10000` kbps замість `100000` kbps = 10-кратне обмеження) миттєво душить канал філії та призводить до падіння сеансів BFD, якщо запас черги керування Queue 0 буде роздавлено. Завжди перевіряйте одиниці виміру (`kbps` проти `bps`) у шаблонах локальної політики SD-WAN Manager перед застосуванням.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Відкріплення локальних `qos-map` і `shaping-rate` від шаблону транспортного інтерфейсу WAN VPN0 миттєво відновлює типове планування best-effort FIFO/FQ без розриву тунелів IPsec/OMP. Зберігайте резервну копію шаблону до змін у SD-WAN Manager.'
        }
      ],
      cliTitles: [
        'Локальна QoS Map і шейпер HQoS на cEdge (Simulated evidence)',
        'Перевірка відкидань у чергах, швидкості шейпера та лічильників буферів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show policy-map interface` підтверджує активний `shape average 95000000` на 100 Mbps каналі WAN, `QOS_VOICE_EF` збігається з `0` відкидань під навантаженням, а `QOS_SCAVENGER_CS1` першим поглинає відкидання під час перевантаження.',
      troubleshooting: [
        {
          symptom: 'Звук голосу переривається під час великих завантажень файлів попри застосовану політику QoS на WAN-інтерфейсі cEdge',
          causes: [
            'Батьківський `shape average` відсутній або встановлений на рівні/вище за CIR оператора, тому перевантаження відбувається всередині **полісера ISP**, а не в cEdge.',
            'Централізована політика даних не призначає голосові пакети до класу пересилання `voice` / `qos-group`.'
          ],
          resolution: [
            'Встановіть батьківський `shape average` на 90–95% від реального вихідного CIR оператора, щоб перенести точку чергування на cEdge.',
            'Перевірте лічильники пакетів у `QOS_VOICE_EF` через `show policy-map interface`; якщо збігів нуль, виправте централізоване правило класифікації `forwarding-class`.'
          ]
        },
        {
          symptom: 'Коливання керування BFD/OMP з’являються лише тоді, коли вихідний канал філії досягає 100% завантаження',
          causes: [
            'Трафік керування / Queue 0 (`CS6`/DSCP 48) не захищений усередині розкладу QoS або ділить смугу з `class-default`.',
            'Надмірно виділений `priority percent` виснажує непріоритетні черги під час сплесків.'
          ],
          resolution: [
            'Переконайтеся, що Catalyst SD-WAN резервує Queue 0 (`qos-group 0` / CS6) із гарантованою смугою й не конкурує з масовими завантаженнями.',
            'Безпечно обмежуйте виділення LLQ `priority` (зазвичай <=25–35% сумарно від сформованої швидкості).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова двоетапного профілю HQoS для філії 100 Mbps DIA',
        objectives: [
          'Зіставити централізовані класи пересилання з локальними чергами `qos-group` IOS-XE',
          'Перевірити розрахунок батьківського шейпінгу з урахуванням накладних витрат IPsec'
        ],
        steps: [
          'Визначте 4 класи пересилання (`CONTROL`, `VOICE`, `ERP`, `SCAVENGER`) у централізованій політиці.',
          'Обчисліть точну швидкість `shape average` для каналу 100 Mbps CIR, залишивши 7% запасу на накладні витрати IPsec/NAT-T.',
          'Перевірте очікувані лічильники `show policy-map interface` під імітованим масовим завантаженням і живим голосовим потоком.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому QoS повністю не працює на 1 Gbps порту Ethernet, обмеженому CIR провайдера 100 Mbps, якщо пропустити батьківський шейпінг?',
          a: 'B1-B2: Бо маршрутизатор вважає, що має вільний 1 Gbps, тому ніколи не ставить пакети в чергу, а просто вистрілює їх у бік ISP, де вони випадково відкидаються. Деталі Senior: Дочірнє планування LLQ/CBWFQ активується **лише під час перевантаження**. Без батьківського шейпера HQoS на 90–95% від CIR вузьке місце залишається в полісері ISP, який ігнорує вашу внутрішню політику черг і відкидає VoIP та ERP разом із резервними копіями.'
        },
        {
          q: 'Чому Catalyst SD-WAN розділяє QoS на централізований `forwarding-class` і локальний `qos-map`?',
          a: 'B1-B2: Щоб визначити *які застосунки важливі* один раз глобально, а *швидкості каналів* обробляти локально на кожному маршрутизаторі. Деталі Senior: Єдина централізована політика даних класифікує ERP/голос/масовий трафік в абстрактні класи пересилання однаково на 1000 майданчиках. Локальні політики інтерфейсів налаштовують швидкості шейпінгу та відсотки черг під фізичну смугу кожного сайту без дублювання правил застосунків.'
        },
        {
          q: 'Чому батьківський шейпінг має залишати 5–10% запасу нижче за контрактний CIR на каналах SD-WAN?',
          a: 'B1-B2: Бо заголовки шифрування IPsec роблять пакети в лінії більшими за початкові дані користувача. Деталі Senior: IPsec ESP + зовнішній IP + опційний NAT-T UDP додають ~56–73 байти на пакет (що становить >30% накладних витрат на малих VoIP-кадрах G.729). Шейпінг на рівні 90–95% від CIR утримує зовнішній трафік у лінії безпечно нижче за полісер оператора.'
        },
        {
          q: 'Що особливого в `queue 0` в архітектурі QoS Catalyst SD-WAN?',
          a: 'B1-B2: Вона зарезервована для керуючого трафіку маршрутизатора, такого як BFD і оновлення маршрутизації, щоб вони ніколи не зазнавали голодування. Деталі Senior: Трафік площини керування (DTLS/TLS до vSmart/vManage/vBond, OMP, BFD) використовує Queue 0 (`CS6`). Перезапис або виснаження Queue 0 спричиняє тайм-аути площини керування та хибні падіння WAN під час звичайних сплесків даних.'
        }
      ]
    },
    {
      title: 'Architektura QoS Catalyst SD-WAN — klasyfikacja wejściowa, kolejki i kształtowanie ruchu wyjściowego',
      designBrief:
        'Zaprojektuj kompleksowy QoS na platformach Cisco Catalyst 8000 (cEdge), uwzględniając klasyfikację i oznaczanie na wejściu, lokalne mapowanie klas przekazywania, hierarchiczne kształtowanie ruchu na poziomie nadrzędnym i szeregowanie LLQ/CBWFQ na wyjściu.',
      overview:
        'Na **Cisco Catalyst SD-WAN cEdge (IOS-XE / C8000)** QoS działa w dwóch rozdzielonych etapach: (1) **Centralna polityka danych (Centralized Data Policy)** klasyfikuje ruch według aplikacji/prefiksu/DSCP i mapuje go na abstrakcyjną klasę **forwarding-class** (`voice`, `critical`, `default`, `bulk`), opcjonalnie przepisując DSCP; oraz (2) **Lokalna polityka QoS (Localized QoS Policy)** na każdym transportowym interfejsie WAN wiąże te klasy przekazywania z fizycznymi **kolejkami, procentami pasma, priorytetem LLQ, RED/WRED i nadrzędnymi shaperami wyjściowymi**.',
      keyConcepts: [
        {
          term: 'Dwuetapowa separacja QoS',
          detail:
            'Oddzielenie **klasyfikacji** (polityka centralna, jednolita globalnie) od **szeregowania** (lokalny szablon interfejsu WAN, dopasowany do prędkości każdego łącza) pozwala jednej globalnej polityce klasyfikacji biznesowej czysto obsługiwać oddziały 10 Mbps LTE, lokalizacje 200 Mbps DIA i huby DC 10 Gbps.'
        },
        {
          term: 'Hierarchiczny QoS (nadrzędny shaper HQoS)',
          detail:
            'Łącza Carrier Ethernet i szerokopasmowe dostarczają fizyczne taktowanie 1G/10G ponad niższymi zakontraktowanymi CIR (np. 100 Mbps). **Nadrzędny shaper** (`bandwidth`/`shaping-rate` ustawiony na 90–95% CIR) wymusza kolejkowanie w **buforach routera cEdge** zamiast w ślepym policerze ISP — tam, gdzie Twoja podrzędna polityka LLQ/CBWFQ faktycznie działa!'
        },
        {
          term: 'Wiązanie Forwarding Class -> Queue (`qos-map`)',
          detail:
            'Każda klasa przekazywania mapuje się na kolejkę sprzętową (`queue 0`–`queue 7`). **Queue 0** jest niejawnie zarezerwowana dla **ruchu płaszczyzny sterowania / BFD / OMP** (`CS6`/DSCP 48) w Catalyst SD-WAN — nigdy jej nie nadpisuj ani nie zagładzaj.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność operacji na pakiecie (wyjście WAN)',
          detail:
            'Pakiet wejściowy LAN -> Centralna polityka danych (klasyfikacja -> `forwarding-class` + zmiana DSCP) -> Enkapsulacja nakładki IPsec (wewnętrzne DSCP kopiowane do zewnętrznego nagłówka IP) -> Wyjściowy interfejs transportowy **nadrzędny shaper HQoS -> podrzędne kolejki LLQ/CBWFQ -> przewód**. Kształtowanie na *interfejsie fizycznym/podinterfejsie* obejmuje wszystkie szyfrowane tunele jednolicie.'
        },
        {
          title: 'Uwzględnienie narzutu enkapsulacji IPsec/NAT-T',
          detail:
            'IPsec ESP + zewnętrzne IP + opcjonalny NAT-T UDP dodają ~56–73 bajty na pakiet (więcej procentowo dla małych pakietów VoIP G.711/G.729!). Wartości shapera ustawione na `100%` CIR operatora po cichu przekraczają CIR po doliczeniu nagłówków zewnętrznych, wywołując odrzucenia tail-drop w policerze ISP. Zawsze zostawiaj **5–10% zapasu** (lub skonfiguruj kompensację narzutu `adjust-bytes`, gdzie jest obsługiwana).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zastosowanie błędnie zwymiarowanego `shaping-rate` (np. wpisanie `10000` kbps zamiast `100000` kbps = 10-krotne dławienie) natychmiast zadusza łącze oddziału i zrywa sesje BFD, jeśli zapas kolejki sterowania Queue 0 zostanie zmiażdżony. Zawsze sprawdzaj jednostki (`kbps` vs `bps`) w szablonach polityk lokalnych SD-WAN Manager przed wypchnięciem.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Odłączenie lokalnego `qos-map` i `shaping-rate` od szablonu transportowego interfejsu WAN VPN0 natychmiast przywraca domyślne szeregowanie best-effort FIFO/FQ bez zrywania tuneli IPsec/OMP. Utrzymuj kopię zapasową szablonu sprzed zmiany w SD-WAN Manager.'
        }
      ],
      cliTitles: [
        'Lokalna mapa QoS i shaper HQoS na cEdge (Simulated evidence)',
        'Weryfikacja odrzuceń w kolejkach, szybkości shapera i liczników buforów (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show policy-map interface` potwierdza aktywny `shape average 95000000` na łączu 100 Mbps WAN, `QOS_VOICE_EF` dopasowuje pakiety z `0` odrzuceń pod obciążeniem, a `QOS_SCAVENGER_CS1` jako pierwszy absorbuje odrzucenia przy przeciążeniu.',
      troubleshooting: [
        {
          symptom: 'Dźwięk głosu przerywa podczas dużych wysyłek plików mimo polityki QoS na interfejsie WAN cEdge',
          causes: [
            'Nadrzędny `shape average` brakuje lub jest ustawiony na równi/powyżej CIR operatora, więc przeciążenie zachodzi w **policerze ISP** zamiast na cEdge.',
            'Centralna polityka danych nie przypisuje pakietów głosowych do klasy przekazywania `voice` / `qos-group`.'
          ],
          resolution: [
            'Ustaw nadrzędny `shape average` na 90–95% rzeczywistego CIR wysyłania u operatora, aby przenieść punkt kolejkowania na cEdge.',
            'Sprawdź liczniki pakietów w `QOS_VOICE_EF` przez `show policy-map interface`; przy zerowych dopasowaniach popraw centralną regułę klasyfikacji `forwarding-class`.'
          ]
        },
        {
          symptom: 'Wahania sterowania BFD/OMP pojawiają się wyłącznie wtedy, gdy wysyłanie w oddziale osiąga 100% utylizacji',
          causes: [
            'Ruch sterowania / Queue 0 (`CS6`/DSCP 48) nie jest chroniony w harmonogramie QoS lub dzieli pasmo z `class-default`.',
            'Zbyt duży `priority percent` zagładza kolejki niepriorytetowe podczas skoków ruchu.'
          ],
          resolution: [
            'Zweryfikuj, czy Catalyst SD-WAN rezerwuje Queue 0 (`qos-group 0` / CS6) z gwarantowanym pasmem i nie konkuruje ona z transferami masowymi.',
            'Bezpiecznie ograniczaj przydziały LLQ `priority` (typowo <=25–35% łącznie dla kształtowanej prędkości).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Budowa dwuetapowego profilu HQoS dla oddziału 100 Mbps DIA',
        objectives: [
          'Zmapować centralne klasy przekazywania na lokalne kolejki `qos-group` IOS-XE',
          'Zweryfikować obliczenia nadrzędnego kształtowania z uwzględnieniem narzutu IPsec'
        ],
        steps: [
          'Zdefiniuj 4 klasy przekazywania (`CONTROL`, `VOICE`, `ERP`, `SCAVENGER`) w polityce centralnej.',
          'Oblicz dokładną prędkość `shape average` dla łącza 100 Mbps CIR z zachowaniem 7% zapasu na narzut IPsec/NAT-T.',
          'Zweryfikuj oczekiwane liczniki `show policy-map interface` podczas symulowanego masowego wysyłania i aktywnego połączenia głosowego.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego QoS całkowicie zawodzi na porcie Ethernet 1 Gbps ograniczonym do 100 Mbps CIR operatora, jeśli pominiesz kształtowanie nadrzędne?',
          a: 'B1-B2: Ponieważ router myśli, że ma wolny 1 Gbps, więc nigdy nie kolejkuje pakietów — po prostu wysyła je w stronę ISP, gdzie są losowo odrzucane. Szczegóły Senior: Podrzędne szeregowanie LLQ/CBWFQ aktywuje się **wyłącznie podczas przeciążenia**. Bez nadrzędnego shapera HQoS na 90–95% CIR wąskie gardło pozostaje w policerze ISP, który ignoruje Twoją wewnętrzną politykę kolejek i odrzuca VoIP oraz ERP razem z kopiami masowymi.'
        },
        {
          q: 'Dlaczego Catalyst SD-WAN dzieli QoS na centralny `forwarding-class` i lokalny `qos-map`?',
          a: 'B1-B2: Aby raz globalnie określić, *które aplikacje są ważne*, a lokalnie na każdym routerze obsłużyć *prędkości łączy*. Szczegóły Senior: Jedna centralna polityka danych klasyfikuje ERP/głos/ruch masowy w abstrakcyjne klasy przekazywania identycznie na 1000 lokalizacjach. Lokalne polityki interfejsów dopasowują prędkości shapera i procenty kolejek do fizycznego pasma każdego łącza bez duplikowania reguł aplikacji.'
        },
        {
          q: 'Dlaczego kształtowanie nadrzędne musi zostawiać 5–10% zapasu poniżej zakontraktowanego CIR na łączach SD-WAN?',
          a: 'B1-B2: Ponieważ nagłówki szyfrowania IPsec powiększają pakiety na łączu względem oryginalnych danych użytkownika. Szczegóły Senior: IPsec ESP + zewnętrzne IP + opcjonalny NAT-T UDP dodają ~56–73 bajty na pakiet (co stanowi >30% narzutu dla małych ramek VoIP G.729). Kształtowanie na 90–95% CIR utrzymuje zewnętrzny ruch na łączu bezpiecznie poniżej policera operatora.'
        },
        {
          q: 'Co jest wyjątkowego w `queue 0` w architekturze QoS Catalyst SD-WAN?',
          a: 'B1-B2: Jest zarezerwowana dla ruchu sterującego routera, takiego jak BFD i aktualizacje routingu, aby nigdy nie zabrakło im pasma. Szczegóły Senior: Ruch płaszczyzny sterowania (DTLS/TLS do vSmart/vManage/vBond, OMP, BFD) korzysta z Queue 0 (`CS6`). Nadpisanie lub zagłodzenie Queue 0 wywołuje przekroczenia czasu płaszczyzny sterowania i fałszywe awarie WAN podczas zwykłych skoków ruchu danych.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-qos-llq-cbwfq-design
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-qos-llq-cbwfq-design',
    {
      title: 'Корпоративна модель 4/6/8 черг — LLQ для голосу, CBWFQ для ERP/SCADA і клас Scavenger',
      designBrief:
        'Виберіть і розрахуйте відповідну RFC 4594 модель QoS корпоративної WAN на 4, 6 або 8 черг із суворим пріоритетом LLQ для голосу й керування, гарантіями CBWFQ для ERP/SCADA і першочерговим відкиданням трафіку Scavenger.',
      overview:
        'Не кожному підприємству потрібні 8 черг — і неправильно розраховані 8-чергові схеми на практиці часто виснажують критичний ERP або помилково класифікують застосунки. Дотримуючись рекомендацій **RFC 4594** і Cisco CVD, обирайте **4-чергову** модель для простих філій, **6-чергову** для стандартних корпоративних майданчиків із відео/масовими передачами або **8-чергову** для конвергентних кампусів і заводів із **керуванням SCADA/OT, голосом, відео, сигналізацією, транзакційним ERP, Best-Effort і Scavenger**.',
      keyConcepts: [
        {
          term: 'Базова 4-чергова модель (проста філія)',
          detail:
            'Включає: (1) **Керування / голос у реальному часі** (`CS6`/`EF`, LLQ), (2) **Критичні бізнес-дані** (`AF31`/`AF21`, CBWFQ), (3) **Типовий / Best-Effort** (`DF`, CBWFQ), (4) **Scavenger / масові дані** (`CS1`, мінімальний %). Проста в експлуатації з низьким ризиком хибної класифікації.'
        },
        {
          term: '8-чергова конвергентна модель підприємства / OT',
          detail:
            'Розділяє **Network Control** (`CS6`), **VoIP** (`EF`, LLQ), **Interactive Video** (`AF41`), **Call Signaling** (`CS3`), **Transactional ERP / OT SCADA** (`AF31`/`AF21`), **Bulk Data** (`AF11`), **Best-Effort** (`DF`) і **Scavenger** (`CS1`). Відповідає апаратним 8-черговим планувальникам на C8000/Cat9000.'
        },
        {
          term: 'Правило вбудованого полісера LLQ',
          detail:
            'В IOS-XE `priority percent` (LLQ) діє як **суворий полісер під час перевантаження** — якщо голос перевищує свій ліміт при заповненому каналі, надлишкові пакети **відкидаються**, а НЕ запозичуються в інших черг. Розраховуйте LLQ точно за реальною кількістю одночасних дзвінків і математикою кодека.'
        }
      ],
      architectureDetails: [
        {
          title: 'Узгодження зі згортанням черг у оператора MPLS',
          detail:
            'Якщо ваш оператор MPLS продає лише **3- або 4-класовий CoS** контракт (наприклад, Real-Time, Business, Default), локальна 8-чергова модель усе одно допомагає на виході філії — просто передбачувано зіставте кілька внутрішніх черг AF із оплаченими кошиками CoS оператора, щоб жоден трафік випадково не провалився в default.'
        },
        {
          title: 'Гарантія низької затримки для OT / SCADA',
          detail:
            'Промислові ПЛК та опитування SCADA (Modbus TCP, EtherNet/IP, IEC-104) — це крихітні пакети, яким потрібна **детермінована доставка без втрат**, а не велика смуга. Виділіть керуванню OT окрему **чергу CBWFQ AF31/CS3** (наприклад, 10–15% гарантовано) окремо від офісних файлів і ERP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не поміщайте **інтерактивне відео** (`AF41`) до **тієї самої черги суворого пріоритету LLQ, що й голос (`EF`)** на низькошвидкісних філіях (<20 Mbps). Сплески I-кадрів відео миттєво вичерпують кошик токенів LLQ і обрізають паралельні голосові пакети VoIP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Під час міграції з 4-чергової на 8-чергову модель зберігайте зворотну сумісність назв централізованих `forwarding-class` і переводьте локальні шаблони інтерфейсів хвиля за хвилею. Поверніться до 4-чергового шаблону `qos-map`, якщо виникне виснаження черг або несподівані відкидання.'
        }
      ],
      cliTitles: [
        'Корпоративна таблиця розподілу 8 черг RFC 4594 (Simulated evidence)',
        'Захист Scavenger/масових потоків і конфігурація WRED (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Сумарні виділення priority + CBWFQ чисто вкладаються в 100% швидкості батьківського шейпера, `random-detect dscp-based` пом’якшує глобальну синхронізацію TCP у класах AF, а Scavenger (`CS1`) обмежується 5% під час перевантаження.',
      troubleshooting: [
        {
          symptom: 'Звук періодично пропадає на 10 Mbps філії під час демонстрації екрана у Webex/Teams',
          causes: [
            'Інтерактивне відео (`AF41`) було помилково розміщене в тій самій пріоритетній черзі LLQ, що й голос (`EF`).',
            'Великі сплески ключових кадрів відео б’ють у полісер LLQ і відкидають голосові пакети.'
          ],
          resolution: [
            'Перенесіть відео `AF41` в окрему **чергу CBWFQ** (`bandwidth remaining percent 20` із WRED) замість суворого LLQ.',
            'Залиште LLQ суворо для малих пакетів голосу (`EF`) із постійним бітрейтом.'
          ]
        },
        {
          symptom: 'Оновлення Windows / розповсюдження ПЗ погіршують час відгуку ERP у робочі години',
          causes: [
            'Трафік оновлень потрапляє в `class-default` (`DF`) і ділить смугу порівну з немаркованими потоками ERP.',
            'У централізованій політиці даних відсутнє правило класифікації Scavenger (`CS1`).'
          ],
          resolution: [
            'Класифікуйте оновлення ОС, хмарні бекапи та потокові медіа у `SCAVENGER` (`CS1`, `5%` CBWFQ).',
            'Перевірте через `show policy-map interface`, що потоки ERP збігаються з `AF31` (`25%` гарантовано).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відображення корпоративної 8-чергової політики на 4-CoS оператора MPLS',
        objectives: [
          'Спроєктувати відсотки черг за RFC 4594 із сумою 100%',
          'Визначити чисті правила згортання CoS оператора без потрапляння ERP у Default'
        ],
        steps: [
          'Складіть 8-чергову таблицю розподілу смуги для виробничої філії з Voice, Video, ERP, SCADA, Default і Scavenger.',
          'Чисто відобразіть усі 8 внутрішніх черг на 4-CoS контракт MPLS (`RT`, `Business-High`, `Business-Low`, `Default`).',
          'Обчисліть максимальну кількість байтів на секунду для LLQ на каналі 20 Mbps із `priority percent 15`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому інтерактивне відео (`AF41`) НЕ повинно ділити чергу суворого пріоритету LLQ із голосом (`EF`) на малих каналах WAN?',
          a: 'B1-B2: Бо великі сплески відео заповнюють пріоритетну смугу й витісняють малі голосові пакети. Деталі Senior: LLQ застосовує неявний полісер під час перевантаження. Ключові кадри відео генерують багатопакетні сплески, що вичерпують кошик токенів LLQ на каналах <20 Mbps, спричиняючи миттєве відкидання паралельних голосових кадрів `EF`. Виділення відео в окрему чергу CBWFQ ізолює якість аудіо.'
        },
        {
          q: 'Яке призначення черги `Scavenger` (`CS1`), якщо вона все одно отримує 5% смуги?',
          a: 'B1-B2: Вона не дає величезним нетерміновим завантаженням (як-от оновлення ОС чи бекапи) сповільнювати реальну роботу, водночас дозволяючи їм завершитися, коли канал вільний. Деталі Senior: Гарантований мінімум 5% запобігає повному голодуванню TCP при тривалому перевантаженні, але стримує шумний масовий трафік, щоб бізнес-критичні ERP, відео та голос залишалися швидкими. Коли канал простоює, Scavenger вільно розганяється до 100%.'
        },
        {
          q: 'Коли 4-чергова модель WAN насправді краща за 8-чергову?',
          a: 'B1-B2: Коли ISP підтримує лише 3–4 класи або команді потрібна простіша експлуатація з меншою кількістю помилок класифікації. Деталі Senior: Кожна додаткова черга додає витрати на зіставлення політик, довіру до DSCP і діагностику. Звичайні роздрібні/віддалені філії без OT/SCADA або суворого розділення відео працюють ідентично на чистій 4-черговій моделі (Control/Voice, Critical Data, Default, Scavenger).'
        },
        {
          q: 'Чому потоки керування OT/SCADA отримують окрему чергу CBWFQ замість спільного Best-Effort?',
          a: 'B1-B2: Бо крихітні команди керування заводом потребують надійної доставки навіть тоді, коли офісний трафік заливає канал. Деталі Senior: Серцебиття ПЛК та опитування Modbus/IEC-104 споживають лічені kbps, але в разі втрати або затримки за офісними передачами файлів призводять до дорогої зупинки виробничої лінії. Ізоляція OT в `AF31`/`CS3` гарантує детерміновану доставку.'
        }
      ]
    },
    {
      title: 'Firmowy model 4/6/8 kolejek — LLQ dla głosu, CBWFQ dla ERP/SCADA i klasa Scavenger',
      designBrief:
        'Wybierz i zwymiaruj zgodny z RFC 4594 model QoS firmowej WAN z 4, 6 lub 8 kolejkami, ścisłym priorytetem LLQ dla głosu i sterowania, gwarancjami CBWFQ dla ERP/SCADA i odrzucaniem ruchu Scavenger w pierwszej kolejności.',
      overview:
        'Nie każde przedsiębiorstwo potrzebuje 8 kolejek — a źle zwymiarowane modele 8-kolejkowe w praktyce często zagładzają krytyczny ERP lub błędnie klasyfikują aplikacje. Zgodnie z **RFC 4594** i wytycznymi Cisco CVD wybierz model **4-kolejkowy** dla prostych oddziałów, **6-kolejkowy** dla standardowych lokalizacji korporacyjnych z wideo/ruchem masowym lub **8-kolejkowy** dla konwergentnych kampusów i fabryk obsługujących **sterowanie SCADA/OT, głos, wideo, sygnalizację, transakcyjny ERP, Best-Effort i Scavenger**.',
      keyConcepts: [
        {
          term: 'Bazowy model 4-kolejkowy (prosty oddział)',
          detail:
            'Obejmuje: (1) **Sterowanie / głos czasu rzeczywistego** (`CS6`/`EF`, LLQ), (2) **Dane krytyczne biznesowo** (`AF31`/`AF21`, CBWFQ), (3) **Domyślny / Best-Effort** (`DF`, CBWFQ), (4) **Scavenger / masowy** (`CS1`, minimalny %). Prosty w utrzymaniu o niskim ryzyku błędnej klasyfikacji.'
        },
        {
          term: '8-kolejkowy model konwergentny Enterprise / OT',
          detail:
            'Rozdziela **Network Control** (`CS6`), **VoIP** (`EF`, LLQ), **Interactive Video** (`AF41`), **Call Signaling** (`CS3`), **Transactional ERP / OT SCADA** (`AF31`/`AF21`), **Bulk Data** (`AF11`), **Best-Effort** (`DF`) i **Scavenger** (`CS1`). Odpowiada sprzętowym 8-kolejkowym schedulerom na C8000/Cat9000.'
        },
        {
          term: 'Reguła wbudowanego policera LLQ',
          detail:
            'W IOS-XE `priority percent` (LLQ) działa podczas przeciążenia jako **ścisły policer** — jeśli głos przekroczy swój przydział na pełnym łączu, nadmiarowe pakiety są **odrzucane**, a NIE pożyczane z innych kolejek. Wymiaruj LLQ precyzyjnie na podstawie rzeczywistej liczby jednoczesnych połączeń i matematyki kodeka.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dopasowanie do redukcji kolejek u operatora MPLS',
          detail:
            'Jeśli operator MPLS sprzedaje tylko kontrakt **3- lub 4-CoS** (np. Real-Time, Business, Default), lokalny model 8-kolejkowy nadal pomaga na wyjściu oddziału — wystarczy przewidywalnie zmapować wiele wewnętrznych kolejek AF na opłacone klasy CoS operatora, aby żaden ruch przypadkowo nie spadł do default.'
        },
        {
          title: 'Gwarancja niskiego opóźnienia dla OT / SCADA',
          detail:
            'Przemysłowe sterowniki PLC i odpytywanie SCADA (Modbus TCP, EtherNet/IP, IEC-104) to drobne pakiety wymagające **deterministycznego dostarczania bez strat**, a nie dużego pasma. Zapewnij sterowaniu OT dedykowaną **kolejkę CBWFQ AF31/CS3** (np. 10–15% gwarantowanego pasma) oddzieloną od biurowych transferów plików i ERP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie umieszczaj **interaktywnego wideo** (`AF41`) w **tej samej kolejce ścisłego priorytetu LLQ co głos (`EF`)** na wolnych łączach oddziałowych (<20 Mbps). Skoki klatek I-frame wideo błyskawicznie wyczerpują zasobnik tokenów LLQ i wycinają równoległe pakiety głosowe VoIP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Przy migracji z modelu 4-kolejowego na 8-kolejkowy utrzymuj kompatybilność wsteczną nazw centralnych `forwarding-class` i wdrażaj lokalne szablony interfejsów falami po lokalizacjach. Wróć do 4-kolejowego szablonu `qos-map`, jeśli wystąpi zagłodzenie kolejek lub nieoczekiwane odrzucenia.'
        }
      ],
      cliTitles: [
        'Firmowa tabela alokacji 8 kolejek RFC 4594 (Simulated evidence)',
        'Ochrona Scavenger/Bulk i konfiguracja WRED (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Łączne przydziały priority + CBWFQ mieszczą się czysto w 100% prędkości nadrzędnego shapera, `random-detect dscp-based` łagodzi globalną synchronizację TCP w klasach AF, a Scavenger (`CS1`) jest ograniczony do 5% podczas przeciążenia.',
      troubleshooting: [
        {
          symptom: 'Dźwięk przerywa okresowo na łączu oddziału 10 Mbps podczas udostępniania ekranu Webex/Teams',
          causes: [
            'Interaktywne wideo (`AF41`) zostało błędnie umieszczone w tej samej priorytetowej kolejce LLQ co głos (`EF`).',
            'Duże skoki klatek kluczowych wideo uderzają w policer LLQ i odrzucają pakiety głosowe.'
          ],
          resolution: [
            'Przenieś wideo `AF41` do dedykowanej **kolejki CBWFQ** (`bandwidth remaining percent 20` z WRED) zamiast ścisłego LLQ.',
            'Zastrzeż LLQ wyłącznie dla małych pakietów głosu (`EF`) o stałej przepływności.'
          ]
        },
        {
          symptom: 'Aktualizacje Windows / dystrybucja oprogramowania pogarszają czasy odpowiedzi ERP w godzinach pracy',
          causes: [
            'Ruch poprawek trafia do `class-default` (`DF`) i dzieli pasmo po równo z nieoznaczonymi przepływami ERP.',
            'Brak reguły klasyfikacji Scavenger (`CS1`) w centralnej polityce danych.'
          ],
          resolution: [
            'Sklasyfikuj aktualizacje OS, kopie w chmurze i media strumieniowe jako `SCAVENGER` (`CS1`, `5%` CBWFQ).',
            'Zweryfikuj dopasowanie przepływów ERP do `AF31` (`25%` gwarantowane) przez `show policy-map interface`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie 8-kolejkowej polityki firmowej na 4 klasy CoS operatora MPLS',
        objectives: [
          'Zaprojektować procenty kolejek według RFC 4594 sumujące się do 100%',
          'Określić czyste reguły redukcji CoS operatora bez zrzucania ERP do Default'
        ],
        steps: [
          'Sporządź 8-kolejkową tabelę alokacji pasma dla oddziału produkcyjnego z Voice, Video, ERP, SCADA, Default i Scavenger.',
          'Zmapuj czysto wszystkie 8 wewnętrznych kolejek na 4-CoS kontrakt MPLS (`RT`, `Business-High`, `Business-Low`, `Default`).',
          'Oblicz maksymalną liczbę bajtów na sekundę dozwoloną w LLQ na łączu 20 Mbps przy `priority percent 15`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego interaktywne wideo (`AF41`) NIE powinno dzielić kolejki ścisłego priorytetu LLQ z głosem (`EF`) na małych łączach WAN?',
          a: 'B1-B2: Ponieważ duże skoki wideo zapychają pas priorytetowy i wycinają małe pakiety głosowe. Szczegóły Senior: LLQ wymusza niejawny policer podczas przeciążenia. Klatki kluczowe wideo generują wielopakietowe serie wyczerpujące zasobnik tokenów LLQ na łączach <20 Mbps, powodując natychmiastowe odrzucenia równoległych ramek głosowych `EF`. Wydzielenie wideo do osobnej kolejki CBWFQ izoluje jakość audio.'
        },
        {
          q: 'Jaki jest sens kolejki `Scavenger` (`CS1`), skoro nadal dostaje 5% pasma?',
          a: 'B1-B2: Powstrzymuje ogromne niepilne pobierania (np. aktualizacje OS lub kopie zapasowe) przed spowalnianiem bieżącej pracy, pozwalając im dokończyć się, gdy łącze jest wolne. Szczegóły Senior: Gwarantowane minimum 5% zapobiega całkowitemu zagłodzeniu TCP przy długim przeciążeniu, a jednocześnie ogranicza głośny ruch masowy, by krytyczne ERP, wideo i głos działały szybko. Gdy łącze jest puste, Scavenger swobodnie rośnie do 100%.'
        },
        {
          q: 'Kiedy 4-kolejkowy model WAN jest w praktyce lepszy od modelu 8-kolejkowego?',
          a: 'B1-B2: Gdy ISP obsługuje tylko 3–4 klasy lub zespół chce prostszej eksploatacji z mniejszą liczbą błędów klasyfikacji. Szczegóły Senior: Każda dodatkowa kolejka dodaje narzut mapowania polityk, zaufania DSCP i diagnostyki. Standardowe oddziały handlowe/zdalne bez OT/SCADA lub ścisłego rozdziału wideo działają identycznie na czystym modelu 4-kolejowym (Control/Voice, Critical Data, Default, Scavenger).'
        },
        {
          q: 'Dlaczego przepływy sterowania OT/SCADA otrzymują dedykowaną kolejkę CBWFQ zamiast wspólnego Best-Effort?',
          a: 'B1-B2: Ponieważ drobne polecenia sterujące w fabryce wymagają pewnego dostarczenia nawet wtedy, gdy ruch biurowy zalewa łącze. Szczegóły Senior: Sygnały heartbeat PLC i odpytywanie Modbus/IEC-104 zużywają znikome kbps, ale opóźnienie lub strata za biurowym transferem plików powoduje kosztowne zatrzymanie linii produkcyjnej. Izolacja OT w `AF31`/`CS3` gwarantuje deterministyczne dostarczenie.'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-qos-adaptive-tunnel-qos
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-qos-adaptive-tunnel-qos',
    {
      title: 'Адаптивний QoS і QoS для окремих тунелів — захист смуги під час перевантаження ISP',
      designBrief:
        'Розгорніть Per-Tunnel QoS на швидкісних концентраторах SD-WAN, щоб великі філії не позбавляли малі доступу до смуги. Оцініть Adaptive QoS для каналів DIA, LTE/5G і супутникових ліній зі змінною пропускною здатністю.',
      overview:
        'Стандартний QoS на інтерфейсі захищає **філію під час передачі в WAN**, але не спрацьовує на **регіональних концентраторах під час завантаження на 200 філій** із разюче різними швидкостями (1 Gbps у штаб-квартирі проти 10 Mbps LTE у точці продажу!). **Per-Tunnel QoS** створює індивідуальні шейпери HQoS *для кожного тунелю філії* на концентраторі, тоді як **Adaptive QoS** динамічно знижує вихідний шейпер, коли втрати BFD/проб доводять, що реальна доступна смуга спільного каналу DIA чи стільникового зв’язку впала нижче за номінальний CIR.',
      keyConcepts: [
        {
          term: 'Проблема невідповідності швидкостей Hub-to-Spoke',
          detail:
            'Концентратор із портом 10 Gbps, що надсилає трафік до філії на 20 Mbps, вистрілює сплески зі швидкістю 10 Gbps, якщо не обмежений для кожного тунелю. Без **Per-Tunnel QoS** концентратор переповнює вхідний полісер ISP у філії — відкидаючи голосові пакети *ще до того*, як вони взагалі дійдуть до маршрутизатора філії.'
        },
        {
          term: 'Per-Tunnel QoS (масштабування DMVPN/SD-WAN NHRP/IPsec)',
          detail:
            'Кожна філія анонсує концентратору свою контрактну **низхідну смугу пропускання** (`bandwidth-downstream`). Концентратор створює динамічний батьківський шейпер для кожного тунелю філії (обмежений лімітами шкали HQoS на QFP платформи), щоб повільні філії ніколи не захлиналися від різких передач із концентратора.'
        },
        {
          term: 'Adaptive QoS (динамічне дроселювання шейпера)',
          detail:
            'Кабельний широкосмуговий доступ, LTE/5G і супутникові канали мають *змінну* пропускну здатність. **Adaptive QoS** відстежує втрати/затримку BFD/даних і автоматично знижує швидкість вихідного шейпера **вниз** (до налаштованого мінімального порога `min`) під час перевантаження ISP — зберігаючи голос LLQ живим — а потім поступово піднімає **вгору**, коли канал очищується.'
        }
      ],
      architectureDetails: [
        {
          title: 'Запобігання вичерпанню шкали Per-Tunnel QoS',
          detail:
            'Кожен екземпляр Per-Tunnel QoS споживає **апаратні планувальники/черги HQoS** на QFP концентратора Catalyst 8500/8300. Перевіряйте точні ліміти платформи для тунельного масштабу (сотні проти тисяч тунелів) перед глобальним увімкненням — великі концентратори можуть групувати майданчики у рівневі регіональні концентратори, щоб залишатися в межах бюджету черг QFP.'
        },
        {
          title: 'Налаштування нижньої/верхньої меж Adaptive QoS',
          detail:
            'Налаштовуйте реалістичні `range-min` (наприклад, 30% від номінальної швидкості) та `range-max` (номінальний CIR) на інтерфейсах з Adaptive QoS. Надто низьке значення `range-min` (наприклад, 1 Mbps) дозволяє короткочасним сплескам у провайдера різко обрізати пропускну здатність для всіх користувачів; надто високе `range-max` затримує виявлення перевантаження.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            '**Не** поєднуйте статичні ручні батьківські шейпери та неузгоджені цикли Adaptive QoS на одному спільному широкосмуговому транспорті, де кілька філій ділять один фізичний висхідний канал — конкуруючі контури керування можуть реагувати на ту саму подію втрат. Перевірте матрицю програмної підтримки платформи перед увімкненням Adaptive QoS на IOS-XE 17.x.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Якщо завантаження CPU концентратора або виділення черг QFP різко зростає після ввімкнення Per-Tunnel QoS, видаліть `per-tunnel-qos` із шаблону транспортного інтерфейсу концентратора, щоб миттєво повернутися до єдиної політики HQoS рівня інтерфейсу без розриву тунелів.'
        }
      ],
      cliTitles: [
        'Низхідна смуга філії та Per-Tunnel QoS на концентраторі (Simulated evidence)',
        'Перевірка Adaptive QoS на змінному каналі DIA / LTE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): На концентраторі `show policy-map interface` підтверджує потунельний шейпінг відповідно до `20000 kbps`, а на філії `show sdwan qos adaptive summary` відображає динамічну адаптацію швидкості (`62 Mbps`) під час імітованого перевантаження ISP.',
      troubleshooting: [
        {
          symptom: 'У філії спостерігаються масові вхідні втрати VoIP під час завантаження файлів із ЦОД, хоча аплоад філії порожній',
          causes: [
            'На концентраторі не налаштовано Per-Tunnel QoS; концентратор передає сплесками на 10G у бік вхідного полісера ISP філії на 20 Mbps.',
            'У філії відсутній або неточний атрибут `bandwidth downstream`.'
          ],
          resolution: [
            'Увімкніть **Per-Tunnel QoS** на WAN-інтерфейсі концентратора та налаштуйте точне значення `bandwidth downstream` у шаблонах тунелів філій.',
            'Перевірте швидкість шейпера для конкретної філії на концентраторі командою `show policy-map interface`.'
          ]
        },
        {
          symptom: 'Adaptive QoS утримує філію на мінімальній межі швидкості ще довго після завершення перевантаження ISP',
          causes: [
            'Інтервал поетапного відновлення занадто консервативний, або втрати на сторонньому віддаленому вузлі впливають на той самий цикл виявлення.',
            'Пороги мінімуму/максимуму не узгоджені з типовим базовим рівнем втрат на LTE/DIA.'
          ],
          resolution: [
            'Перевірте `show sdwan qos adaptive summary` та статистику втрат до віддаленого вузла, щоб підтвердити, чи перевантаження є локальним, чи віддаленим.',
            'Скоригуйте пороги втрат Adaptive QoS і значення `floor`/`ceiling` під конкретний транспортний рівень.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок Per-Tunnel QoS на концентраторі та меж Adaptive QoS',
        objectives: [
          'Обчислити бюджети низхідних шейперів на одну філію для ЦОД із двома концентраторами',
          'Визначити параметри мінімальної та максимальної швидкості Adaptive QoS для спільного кабельного каналу'
        ],
        steps: [
          'Змоделюйте концентратор 1 Gbps, що обслуговує 50 філій: 30 × 20 Mbps, 15 × 50 Mbps і 5 × 100 Mbps. Визначте коефіцієнт перепідписки.',
          'Вкажіть точні значення `bandwidth downstream` і перевірте запас масштабування QFP для платформи концентратора.',
          'Задайте `range-min` і `range-max` для філії зі змінним кабельним каналом 100/20 Mbps, що обслуговує 10 одночасних викликів G.711.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому стандартний QoS на боці філії не захищає *вхідні* дзвінки VoIP під час великого завантаження файлів із ЦОД?',
          a: 'B1-B2: Бо маршрутизатор філії не може перевпорядкувати пакети після того, як ISP уже відкинув їх дорогою на вхід. Деталі Senior: Щойно перевантаження виникає на пірингу або агрегації ISP, що живить низхідний канал філії, cEdge філії отримує вже втрачені кадри VoIP. **Per-Tunnel QoS** на *передавальному* концентраторі формує потік кожного тунелю філії ще до того, як пакети потраплять у мережу ISP.'
        },
        {
          q: 'Як Adaptive QoS вирішує проблему каналів зі змінною смугою, як-от LTE/5G або спільний кабельний інтернет?',
          a: 'B1-B2: Він автоматично знижує ліміт відправлення маршрутизатора, коли інтернет перевантажений, щоб голосові дзвінки й надалі проходили. Деталі Senior: Статичні шейпери потребують фіксованого відомого CIR. Adaptive QoS динамічно знижує швидкість вихідного шейпера до налаштованої нижньої межі, коли втрати/затримка сигналізують про перевантаження — повертаючи точку чергування на cEdge, щоб LLQ залишався ефективним — а потім плавно піднімає її при поліпшенні умов.'
        },
        {
          q: 'Яке апаратне обмеження лімітує Per-Tunnel QoS у масштабних концентраторах?',
          a: 'B1-B2: Концентратори мають фіксовану кількість апаратних слотів черг для окремих тунельних шейперів. Деталі Senior: Кожна динамічна політика Per-Tunnel HQoS виділяє ресурси планувальника/черг QFP на платформах Catalyst 8300/8500. Перевищення лімітів апаратних черг блокує нові тунельні політики або погіршує пропускну здатність, вимагаючи шардингу/регіоналізації концентраторів.'
        },
        {
          q: 'У чому полягає ризик встановлення занадто низької мінімальної межі Adaptive QoS?',
          a: 'B1-B2: Короткий збій в інтернеті може випадково придушити всю філію до крихітної швидкості. Деталі Senior: Встановлення `range-min`, наприклад, на 5% від номінальної швидкості дозволяє короткочасним мікросплескам або втратам на віддаленому вузлі жорстко обмежити весь бізнес-трафік. Завжди розраховуйте `range-min` щонайменше під пікову одночасну кількість дзвінків голосу та базовий ERP (зазвичай 25–40%).'
        }
      ]
    },
    {
      title: 'Adaptacyjny QoS i QoS dla poszczególnych tuneli — ochrona pasma podczas przeciążenia ISP',
      designBrief:
        'Wdróż Per-Tunnel QoS na szybkich koncentratorach SD-WAN, aby duże oddziały nie pozbawiały małych dostępu do pasma. Oceń Adaptive QoS dla łączy DIA, LTE/5G i satelitarnych o zmiennej przepustowości.',
      overview:
        'Standardowy QoS interfejsu chroni **oddział wysyłający ruch do WAN**, lecz zawodzi na **hubach regionalnych pobierających dane do 200 oddziałów** o skrajnie różnych prędkościach (1 Gbps HQ vs 10 Mbps LTE w punkcie sprzedaży!). **Per-Tunnel QoS** uruchamia osobne shapery HQoS *dla każdego tunelu oddziału* na hubie, natomiast **Adaptive QoS** dynamicznie obniża shaper wyjściowy, gdy straty BFD/sond wykażą, że realna dostępna pojemność współdzielonego łącza DIA lub komórkowego spadła poniżej nominalnego CIR.',
      keyConcepts: [
        {
          term: 'Problem niedopasowania prędkości Hub-to-Spoke',
          detail:
            'Hub z portem 10 Gbps wysyłający ruch do oddziału 20 Mbps wypuszcza skoki ruchu z prędkością 10 Gbps, jeśli nie jest kształtowany pertunelowo. Bez **Per-Tunnel QoS** hub przepełnia policer pobierania ISP po stronie oddziału — odrzucając pakiety głosowe *zanim* jeszcze dotrą do routera oddziału.'
        },
        {
          term: 'Per-Tunnel QoS (skalowanie DMVPN/SD-WAN NHRP/IPsec)',
          detail:
            'Każdy oddział rozgłasza do huba zakontraktowane **pasmo pobierania** (`bandwidth-downstream`). Hub tworzy dynamiczny nadrzędny shaper na każdy tunel oddziału (ograniczony limitami skali HQoS w QFP platformy), dzięki czemu wolne oddziały nigdy nie są zalewane przez nagłe transfery z huba.'
        },
        {
          term: 'Adaptive QoS (dynamiczne dławienie shapera)',
          detail:
            'Łącza kablowe, LTE/5G i satelitarne oferują *zmienną* przepustowość. **Adaptive QoS** monitoruje straty/opóźnienia BFD/danych i automatycznie obniża prędkość shapera wyjściowego **w dół** (do skonfigurowanego progu `min`) podczas przeciążenia ISP — utrzymując głos LLQ przy życiu — a następnie stopniowo podnosi ją **w górę**, gdy łącze jest czyste.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zapobieganie wyczerpaniu skali Per-Tunnel QoS',
          detail:
            'Każda instancja Per-Tunnel QoS zużywa **sprzętowe schedulery/kolejki HQoS** w układzie QFP huba Catalyst 8500/8300. Zweryfikuj dokładną skalę pertunelową platformy (np. setki vs tysiące tuneli) przed globalnym włączeniem — duże huby mogą grupować lokalizacje w warstwowe huby regionalne, aby zmieścić się w budżetach kolejek QFP.'
        },
        {
          title: 'Strojenie dolnego i górnego progu Adaptive QoS',
          detail:
            'Skonfiguruj realistyczne `range-min` (np. 30% prędkości nominalnej) oraz `range-max` (nominalny CIR) na interfejsach z Adaptive QoS. Zbyt niski `range-min` (np. 1 Mbps) pozwala przejściowym skokom u ISP drastycznie zdławić przepustowość dla wszystkich użytkowników; zbyt wysoki `range-max` opóźnia wykrycie przeciążenia.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            '**Nie** łącz statycznych ręcznych shaperów nadrzędnych z nieskoordynowanymi pętlami Adaptive QoS na tym samym współdzielonym transporcie szerokopasmowym, gdzie wiele oddziałów dzieli jeden fizyczny uplink — konkurujące pętle sterowania mogą gonić to samo zdarzenie utraty pakietów. Zweryfikuj macierz wsparcia programowego platformy przed włączeniem Adaptive QoS w IOS-XE 17.x.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Jeśli zużycie CPU huba lub alokacja kolejek QFP gwałtownie wzrośnie po włączeniu Per-Tunnel QoS, usuń `per-tunnel-qos` z szablonu interfejsu transportowego huba, aby natychmiast zwinąć konfigurację z powrotem do pojedynczej polityki HQoS na poziomie interfejsu bez rozłączania tuneli.'
        }
      ],
      cliTitles: [
        'Pasmo pobierania oddziału i Per-Tunnel QoS na hubie (Simulated evidence)',
        'Weryfikacja Adaptive QoS na zmiennym łączu DIA / LTE (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Na hubie `show policy-map interface` potwierdza kształtowanie na każdy oddział zgodne z `20000 kbps`, a w oddziale `show sdwan qos adaptive summary` odzwierciedla dynamiczną adaptację prędkości (`62 Mbps`) podczas symulowanego przeciążenia ISP.',
      troubleshooting: [
        {
          symptom: 'Oddział doświadcza ciężkich strat VoIP w ruchu przychodzącym podczas pobierania plików z DC, mimo że wysyłanie oddziału jest puste',
          causes: [
            'Brak Per-Tunnel QoS na hubie; hub wysyła skoki z prędkością 10G w stronę policera pobierania ISP oddziału 20 Mbps.',
            'Atrybut `bandwidth downstream` oddziału jest pominięty lub niedokładny.'
          ],
          resolution: [
            'Włącz **Per-Tunnel QoS** na interfejsie WAN huba i skonfiguruj dokładne `bandwidth downstream` w szablonach tuneli oddziałów.',
            'Zweryfikuj przypisaną oddziałowi prędkość shapera na hubie za pomocą `show policy-map interface`.'
          ]
        },
        {
          symptom: 'Adaptive QoS utrzymuje oddział przypięty do minimalnego progu długo po ustąpieniu przeciążenia ISP',
          causes: [
            'Interwał stopniowego powrotu w górę jest zbyt zachowawczy lub straty niepowiązanego zdalnego węzła zasilają tę samą pętlę detekcji.',
            'Progi minimum/maksimum są niedopasowane do typowych bazowych strat łącza LTE/DIA.'
          ],
          resolution: [
            'Sprawdź `show sdwan qos adaptive summary` oraz statystyki strat do zdalnych peerów, aby potwierdzić, czy przeciążenie jest lokalne czy zdalne.',
            'Dostrój progi strat Adaptive QoS i wartości `floor`/`ceiling` dla konkretnej klasy transportu.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór Per-Tunnel QoS na hubie oraz progów Adaptive QoS',
        objectives: [
          'Obliczyć budżety shaperów pobierania na oddział w DC z dwoma hubami',
          'Określić parametry dolnego i górnego progu Adaptive QoS dla współdzielonego łącza kablowego'
        ],
        steps: [
          'Zamodeluj hub 1 Gbps obsługujący 50 oddziałów: 30 × 20 Mbps, 15 × 50 Mbps i 5 × 100 Mbps. Oblicz współczynnik nadsubskrypcji.',
          'Określ dokładne wartości `bandwidth downstream` i potwierdź zapas skali QFP dla platformy huba.',
          'Ustaw `range-min` i `range-max` dla zmiennego oddziału kablowego 100/20 Mbps obsługującego 10 jednoczesnych połączeń głosowych G.711.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego standardowy QoS w oddziale nie chroni *przychodzących* połączeń VoIP podczas dużego pobierania plików z DC?',
          a: 'B1-B2: Ponieważ router oddziału nie może zmienić kolejności pakietów, gdy ISP już je odrzucił po drodze na wejście. Szczegóły Senior: Gdy przeciążenie wystąpi na styku lub agregacji ISP zasilającej łącze pobierania oddziału, cEdge oddziału otrzymuje już wybrakowane ramki VoIP. **Per-Tunnel QoS** na *wysyłającym* hubie kształtuje każdy tunel oddziału, zanim pakiety w ogóle trafią do sieci ISP.'
        },
        {
          q: 'Jak Adaptive QoS rozwiązuje problem łączy o zmiennym paśmie, takich jak LTE/5G czy współdzielony internet kablowy?',
          a: 'B1-B2: Automatycznie obniża limit wysyłania routera, gdy internet robi się zatłoczony, aby połączenia głosowe nadal przechodziły. Szczegóły Senior: Statyczne shapery wymagają stałego znanego CIR. Adaptive QoS dynamicznie obniża prędkość shapera wyjściowego do skonfigurowanego progu dolnego, gdy straty/opóźnienia sygnalizują przeciążenie — przywracając punkt kolejkowania na cEdge, by LLQ działał skutecznie — a potem stopniowo podnosi go przy poprawie warunków.'
        },
        {
          q: 'Jakie ograniczenie sprzętowe limituje Per-Tunnel QoS w bardzo dużych koncentratorach?',
          a: 'B1-B2: Huby mają stałą liczbę sprzętowych slotów kolejek dla osobnych shaperów tunelowych. Szczegóły Senior: Każda dynamiczna polityka Per-Tunnel HQoS alokuje zasoby schedulera/kolejek QFP na platformach Catalyst 8300/8500. Przekroczenie limitów kolejek sprzętowych blokuje nowe polityki tuneli lub obniża przepustowość, wymagając podziału/regionalizacji hubów.'
        },
        {
          q: 'Jakie jest ryzyko ustawienia dolnego progu Adaptive QoS na zbyt niskim poziomie?',
          a: 'B1-B2: Krótka czkawka internetu może przypadkowo zdławić cały oddział do ułamka prędkości. Szczegóły Senior: Ustawienie `range-min` np. na 5% prędkości nominalnej sprawia, że krótkie mikroskoki lub straty zdalnego peera dotkliwie dławią cały ruch biznesowy. Zawsze wymiaruj `range-min` co najmniej pod szczytową liczbę równoczesnych połączeń głosowych i podstawowy ruch ERP (typowo 25–40%).'
        }
      ]
    }
  );


  // =========================================================================
  // 10. sdwan5d1-qos-dscp-outer-copy
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-qos-dscp-outer-copy',
    {
      title: 'Маркування DSCP і копіювання з внутрішнього заголовка в зовнішній для збереження QoS через MPLS і IPsec',
      designBrief:
        'Налаштуйте тунелювання DiffServ за RFC 2983 (копіювання DSCP `to-outer`, правила перезапису й очищення) в оверлеях IPsec через MPLS та інтернет, щоб оператори базової мережі враховували пріоритет застосунків без поширення недозволених міток.',
      overview:
        'Коли Catalyst SD-WAN інкапсулює пакет користувача всередину **тунелю IPsec/GRE**, фізичний провайдер WAN читає лише **DSCP зовнішнього IP-заголовка** — він абсолютно не бачить зашифрованого внутрішнього пакета! За замовчуванням cEdge копіює внутрішній DSCP у зовнішній заголовок (**uniform mode**), зберігаючи `EF`/`AF31` у приватному MPLS — тоді як публічні інтернет-провайдери зазвичай **обнуляють (скидають до `0`/DF)** зовнішній DSCP у будь-якому разі.',
      keyConcepts: [
        {
          term: 'Копіювання внутрішнього DSCP у зовнішній (RFC 2983 Uniform проти Pipe)',
          detail:
            '**Режим Uniform** копіює DSCP внутрішнього IP-заголовка безпосередньо в зовнішній заголовок IPsec під час інкапсуляції (зберігаючи наскрізне маркування через кооперативний MPLS). **Режим Pipe** ставить фіксований або перемальований зовнішній DSCP (наприклад, зіставляючи `AF31` + `AF21` -> чергу оператора `AF21`), залишаючи внутрішній корпоративний DSCP недоторканим.'
        },
        {
          term: 'Перемаркування в оператора MPLS і межі довіри',
          detail:
            'Більшість операторів MPLS жорстко обмежують швидкість за кожним класом CoS (наприклад, якщо `EF` перевищує контрактний % RT, оператор **відкидає** або перемарковує в `DF`). Завжди перемарковуйте й очищуйте недовірені мітки LAN на межі філії перед копіюванням у зовнішні заголовки.'
        },
        {
          term: 'Збереження ECN (RFC 6040)',
          detail:
            'Окремо від 6-бітного поля DSCP 2-бітне поле **ECN** відповідає за явне сповіщення про перевантаження. Сучасні тунелі IOS-XE зберігають/копіюють біти ECN за RFC 6040 без порушення класифікації DiffServ.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка зовнішнього DSCP: приватний MPLS проти публічного DIA',
          detail:
            'У **приватному MPLS** зовнішній DSCP (`EF`, `AF41`, `AF31`, `CS6`) активно обирає черги ядра оператора й захищає голос наскрізно. У **публічному інтернеті (DIA)** транзитні провайдери ігнорують або **обнуляють (`DSCP 0`)** зовнішні заголовки на межах пірингу — тож основне навантаження QoS несуть **вихідний HQoS філії та Per-Tunnel QoS концентратора**, тоді як внутрішній DSCP залишається цілим усередині IPsec для передачі в кампус/ЦОД.'
        },
        {
          title: 'Запобігання несанкціонованій підміні EF кінцевими точками',
          detail:
            'Ніколи сліпо не довіряйте вхідному DSCP від користувацьких ПК або некерованих портів IoT. Несанкціонований застосунок чи торрент-клієнт, що маркує пакети як `EF` (`46`), викраде смугу голосу LLQ через усю WAN! Забезпечте **межі довіри на рівні доступу кампусу** й централізовано перемарковуйте трафік політикою даних SD-WAN.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна перезапису зовнішнього DSCP (дія `dscp` у політиці даних або `qos-rewrite`) на каналі MPLS без звірки з контрактом CoS оператора може випадково перенести бізнес-трафік у **жорстко лімітований або непідтримуваний клас оператора**, спричинивши раптові втрати по всіх філіях.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевіряйте внутрішні та зовнішні значення DSCP швидким умовним `packet-trace` або захопленням SPAN до та після зміни правил перезапису. Відкотіть дію `set dscp` централізованої політики даних, якщо лічильники втрат у оператора MPLS різко зростуть.'
        }
      ],
      cliTitles: [
        'Централізована політика даних: перезапис DSCP і Forwarding-Class (Simulated evidence)',
        'Перевірка внутрішнього та зовнішнього DSCP при інкапсуляції IPsec (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Зовнішні IPv4-заголовки шифрованих ESP-пакетів голосу переносять `DSCP 46 (EF / TOS 0xB8)` транспортом MPLS, тоді як масові пакети несуть `DSCP 8 (CS1)`, що відповідає контракту CoS оператора.',
      troubleshooting: [
        {
          symptom: 'Оператор MPLS звітує про 0% трафіку в черзі Real-Time (EF), попри активний корпоративний VoIP',
          causes: [
            'Вимкнено перезапис/копіювання зовнішнього DSCP (`dscp` очищено до `0`) або централізована політика даних не зіставила потоки голосу.',
            'Голос надходить на філію немаркованим (`DSCP 0`) і не перемарковується політикою SD-WAN.'
          ],
          resolution: [
            'Перевірте через `show sdwan policy from-vsmart`, чи централізована політика зіставляє голос і застосовує `set dscp 46`.',
            'Захопіть 16 вихідних пакетів ESP на інтерфейсі MPLS, щоб підтвердити, що зовнішній байт TOS дорівнює `0xB8` (`EF`).'
          ]
        },
        {
          symptom: 'Оператор MPLS відкидає легітимний трафік ERP після ввімкнення копіювання DSCP з внутрішнього в зовнішній заголовок',
          causes: [
            'Кінцеві точки надсилають трафік із міткою `AF41`/`EF`, що перевищує вузький ліміт полісера Real-Time оператора.',
            'Недовірені порти LAN дозволили несанкціонованим міткам потрапити у зовнішні заголовки оператора.'
          ],
          resolution: [
            'Запровадьте полісинг/очищення DSCP на межі доступу LAN або у вхідній політиці даних SD-WAN.',
            'Перемалюйте ERP/бізнес-застосунки відповідно до точної законтрактованої черги AF оператора (`AF21`/`AF31`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Відстеження внутрішнього та зовнішнього DSCP у тунелях MPLS і DIA',
        objectives: [
          'Перевірити шістнадцяткові перетворення байта TOS (`EF = 46 -> 0xB8`, `AF31 = 26 -> 0x68`, `CS1 = 8 -> 0x20`)',
          'Спроєктувати правила перемаркування межі довіри для запобігання підміні EF'
        ],
        steps: [
          'Напишіть централізовану політику даних із класифікацією Voice (`46`), Video (`34`), ERP (`26`) і Scavenger (`8`).',
          'Обчисліть очікувані шістнадцяткові значення зовнішнього байта IPv4 TOS для кожного класу DSCP (DSCP, зсунутий ліворуч на 2 біти, за ECN=0).',
          'Задокументуйте, як кожна мітка поводиться в приватному MPLS порівняно з публічним інтернетом, що обнуляє DSCP.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому провайдеру MPLS досі потрібен скопійований зовнішній DSCP на шифрованих IPsec-пакетах SD-WAN?',
          a: 'B1-B2: Бо ISP не може зазирнути всередину зашифрованого тунелю, тому дивиться лише на зовнішній заголовок пакета для пріоритезації голосу. Деталі Senior: IPsec ESP шифрує початковий внутрішній IP-заголовок і корисне навантаження. Копіювання внутрішнього DSCP у зовнішній заголовок (режим uniform RFC 2983) дозволяє маршрутизаторам P/PE ядра MPLS поміщати голос (`EF`) і ERP (`AF31`) у контрактні черги оператора наскрізно.'
        },
        {
          q: 'Що зазвичай відбувається із зовнішніми мітками DSCP, коли тунелі SD-WAN проходять через публічний інтернет?',
          a: 'B1-B2: Більшість інтернет-провайдерів стирають їх назад до нуля. Деталі Senior: Пірингові межі публічного інтернету не підтримують корпоративні SLA DiffServ і зазвичай обнуляють зовнішні біти TOS/DSCP до `0` (`DF`). Проте **внутрішній** DSCP залишається повністю цілим усередині IPsec — зберігаючи QoS на власному виході філії, у Per-Tunnel QoS концентратора та в кампусі ЦОД призначення.'
        },
        {
          q: 'Що станеться, якщо довіряти міткам DSCP користувацьких ПК безпосередньо на WAN?',
          a: 'B1-B2: Будь-який шумний застосунок зможе видавати себе за голос і красти пріоритетну смугу у справжніх дзвінків. Деталі Senior: Зловмисні клієнти або неправильно налаштоване ПЗ можуть ставити `EF (46)` на масові передачі, переповнюючи полісер LLQ та спричиняючи втрати легітимного VoIP по філіях. Завжди встановлюйте сувору межу довіри на комутаторі доступу й чисто перемарковуйте трафік через політику SD-WAN.'
        },
        {
          q: 'Поясніть різницю між режимами RFC 2983 Uniform і Pipe в оверлеї SD-WAN.',
          a: 'B1-B2: Uniform копіює внутрішній пріоритет назовні; Pipe ставить обрану зовнішню мітку, залишаючи внутрішню незмінною. Деталі Senior: Uniform безшовно зберігає наскрізний DSCP, коли класи оператора та підприємства збігаються. Режим Pipe розділяє їх — це ідеально під час згортання 8 внутрішніх корпоративних черг у 3–4 класи CoS оператора MPLS без стирання початкового корпоративного маркування на зворотному боці.'
        }
      ]
    },
    {
      title: 'Oznaczanie DSCP i kopiowanie z nagłówka wewnętrznego do zewnętrznego dla zachowania QoS przez MPLS i IPsec',
      designBrief:
        'Skonfiguruj tunelowanie DiffServ według RFC 2983 (kopiowanie DSCP `to-outer`, reguły nadpisywania i czyszczenia) w nakładkach IPsec przez MPLS i internet, aby operatorzy sieci bazowej honorowali priorytety aplikacji bez propagowania niedozwolonych oznaczeń.',
      overview:
        'Gdy Catalyst SD-WAN kapsułkuje pakiet użytkownika wewnątrz **tunelu IPsec/GRE**, fizyczny operator WAN odczytuje wyłącznie **DSCP zewnętrznego nagłówka IP** — jest całkowicie ślepy na zaszyfrowany pakiet wewnętrzny! Domyślnie cEdge kopiuje wewnętrzny DSCP do nagłówka zewnętrznego (**tryb uniform**), zachowując `EF`/`AF31` w prywatnym MPLS — podczas gdy dostawcy publicznego internetu i tak często **zerują (czyszczą do `0`/DF)** zewnętrzny DSCP.',
      keyConcepts: [
        {
          term: 'Kopiowanie wewnętrznego DSCP na zewnątrz (RFC 2983 Uniform vs Pipe)',
          detail:
            '**Tryb Uniform** kopiuje DSCP wewnętrznego nagłówka IP bezpośrednio do zewnętrznego nagłówka IPsec przy enkapsulacji (zachowując oznaczenia end-to-end przez współpracujący MPLS). **Tryb Pipe** nadaje stały lub przemapowany zewnętrzny DSCP (np. mapując `AF31` + `AF21` -> kolejkę operatora `AF21`), pozostawiając wewnętrzny DSCP korporacyjny bez zmian.'
        },
        {
          term: 'Przemarkowanie u operatora MPLS i granice zaufania',
          detail:
            'Większość operatorów MPLS rygorystycznie limituje ruch według kontraktu CoS (np. jeśli `EF` przekroczy zakontraktowany % RT, operator **odrzuca** lub przemarkowuje do `DF`). Zawsze przemarkuj/oczyszczaj niezaufane oznaczenia LAN na brzegu oddziału przed skopiowaniem do nagłówków zewnętrznych.'
        },
        {
          term: 'Zachowanie ECN (RFC 6040)',
          detail:
            'Niezależnie od 6-bitowego pola DSCP 2-bitowe pole **ECN** obsługuje jawne powiadamianie o przeciążeniu. Nowoczesne tunele IOS-XE zachowują/kopiują bity ECN zgodnie z RFC 6040 bez psucia klasyfikacji DiffServ.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie zewnętrznego DSCP: prywatny MPLS vs publiczny DIA',
          detail:
            'W **prywatnym MPLS** zewnętrzny DSCP (`EF`, `AF41`, `AF31`, `CS6`) aktywnie wybiera kolejki szkieletu operatora i chroni głos na całej trasie. W **publicznym internecie (DIA)** operatorzy tranzytowi ignorują lub **zerują (`DSCP 0`)** zewnętrzne nagłówki na stykach peeringowych — więc rzeczywisty ciężar QoS spoczywa na **wyjściowym HQoS oddziału i Per-Tunnel QoS huba**, podczas gdy wewnętrzny DSCP pozostaje nienaruszony wewnątrz IPsec dla kampusu/DC.'
        },
        {
          title: 'Zapobieganie nieautoryzowanemu podszywaniu się pod EF przez stacje końcowe',
          detail:
            'Nigdy nie ufaj bezkrytycznie przychodzącemu DSCP z komputerów użytkowników lub niezarządzanych portów IoT. Złośliwa aplikacja lub klient torrent oznaczający pakiety jako `EF` (`46`) ukradnie pasmo głosowe LLQ w całej sieci WAN! Wymuś **granice zaufania na krawędzi dostępowej kampusu** i przemarkuj ruch centralnie polityką danych SD-WAN.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana nadpisywania zewnętrznego DSCP (akcja `dscp` w polityce danych lub `qos-rewrite`) na łączu MPLS bez sprawdzenia kontraktu CoS operatora może przypadkowo przenieść ruch biznesowy do **ściśle limitowanej lub nieobsługiwanej klasy operatora**, powodując nagłe straty we wszystkich oddziałach.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Zweryfikuj wewnętrzne i zewnętrzne wartości DSCP szybkim warunkowym `packet-trace` lub przechwytywaniem SPAN przed i po zmianie reguł nadpisywania. Wycofaj akcję `set dscp` centralnej polityki danych, jeśli liczniki odrzuceń u operatora MPLS gwałtownie wzrosną.'
        }
      ],
      cliTitles: [
        'Centralna polityka danych: nadpisanie DSCP i Forwarding-Class (Simulated evidence)',
        'Weryfikacja wewnętrznego vs zewnętrznego DSCP przy enkapsulacji IPsec (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Zewnętrzne nagłówki IPv4 szyfrowanych pakietów głosowych ESP przenoszą `DSCP 46 (EF / TOS 0xB8)` w transporcie MPLS, podczas gdy pakiety masowe niosą `DSCP 8 (CS1)`, zgodnie z kontraktem CoS operatora.',
      troubleshooting: [
        {
          symptom: 'Operator MPLS raportuje 0% ruchu w kolejce Real-Time (EF) mimo intensywnego ruchu VoIP w firmie',
          causes: [
            'Wyłączono kopiowanie/nadpisywanie zewnętrznego DSCP (`dscp` wyzerowany do `0`) lub centralna polityka danych nie dopasowała przepływów głosowych.',
            'Głos dociera do oddziału nieoznaczony (`DSCP 0`) i nie jest przemarkowany przez politykę SD-WAN.'
          ],
          resolution: [
            'Zweryfikuj przez `show sdwan policy from-vsmart`, czy polityka centralna dopasowuje głos i stosuje `set dscp 46`.',
            'Przechwyć 16 wychodzących pakietów ESP na interfejsie MPLS, aby potwierdzić, że zewnętrzny bajt TOS wynosi `0xB8` (`EF`).'
          ]
        },
        {
          symptom: 'Operator MPLS odrzuca uprawniony ruch ERP po włączeniu kopiowania DSCP z nagłówka wewnętrznego do zewnętrznego',
          causes: [
            'Punkty końcowe wysyłają ruch oznaczony `AF41`/`EF`, który przekracza wąski limit policera Real-Time operatora.',
            'Niezaufane porty LAN wpuściły nieuprawnione oznaczenia do zewnętrznych nagłówków operatora.'
          ],
          resolution: [
            'Wymuś policing/czyszczenie DSCP na brzegu dostępowym LAN lub w przychodzącej polityce danych SD-WAN.',
            'Przemapuj aplikacje ERP/biznesowe do dokładnej zakontraktowanej kolejki AF operatora (`AF21`/`AF31`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Śledzenie wewnętrznego i zewnętrznego DSCP w tunelach MPLS vs DIA',
        objectives: [
          'Zweryfikować konwersje szesnastkowe bajtu TOS (`EF = 46 -> 0xB8`, `AF31 = 26 -> 0x68`, `CS1 = 8 -> 0x20`)',
          'Zaprojektować reguły przemarkowania na granicy zaufania zapobiegające fałszowaniu EF'
        ],
        steps: [
          'Napisz centralną politykę danych klasyfikującą Voice (`46`), Video (`34`), ERP (`26`) i Scavenger (`8`).',
          'Oblicz oczekiwane wartości szesnastkowe zewnętrznego bajtu IPv4 TOS dla każdej klasy DSCP (DSCP przesunięte w lewo o 2 bity, przy ECN=0).',
          'Udokumentuj zachowanie każdego oznaczenia w prywatnym MPLS w porównaniu z czyszczącym DSCP publicznym internetem.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego dostawca MPLS nadal potrzebuje skopiowanego zewnętrznego DSCP na szyfrowanych pakietach IPsec SD-WAN?',
          a: 'B1-B2: Ponieważ ISP nie widzi wnętrza szyfrowanego tunelu, więc patrzy tylko na zewnętrzny nagłówek pakietu, aby nadać priorytet głosowi. Szczegóły Senior: IPsec ESP szyfruje oryginalny wewnętrzny nagłówek IP i dane. Skopiowanie wewnętrznego DSCP do nagłówka zewnętrznego (tryb uniform RFC 2983) pozwala routerom szkieletowym P/PE MPLS umieszczać głos (`EF`) i ERP (`AF31`) w zakontraktowanych kolejkach operatora end-to-end.'
        },
        {
          q: 'Co zazwyczaj dzieje się z zewnętrznymi oznaczeniami DSCP, gdy tunele SD-WAN przechodzą przez publiczny internet?',
          a: 'B1-B2: Większość dostawców internetu zeruje je z powrotem do zera. Szczegóły Senior: Styki peeringowe publicznego internetu nie honorują firmowych SLA DiffServ i powszechnie czyszczą zewnętrzne bity TOS/DSCP do `0` (`DF`). Jednak **wewnętrzny** DSCP pozostaje całkowicie nienaruszony wewnątrz IPsec — zachowując QoS na własnym wyjściu oddziału, w Per-Tunnel QoS huba i w docelowym kampusie DC.'
        },
        {
          q: 'Co się stanie, jeśli zaufasz oznaczeniom DSCP z komputerów użytkowników bezpośrednio w sieci WAN?',
          a: 'B1-B2: Dowolna hałaśliwa aplikacja może udawać głos i ukraść pasmo priorytetowe prawdziwym rozmowom telefonicznym. Szczegóły Senior: Nieautoryzowani klienci lub błędnie skonfigurowane oprogramowanie mogą nadawać `EF (46)` transferom masowym, przepełniając policer LLQ i powodując straty uprawnionego VoIP w oddziałach. Zawsze wymuszaj ścisłą granicę zaufania na przełączniku dostępowym i czysto przemarkuj ruch przez politykę SD-WAN.'
        },
        {
          q: 'Wyjaśnij tryb Uniform vs Pipe według RFC 2983 w nakładce SD-WAN.',
          a: 'B1-B2: Uniform kopiuje wewnętrzny priorytet na zewnątrz; Pipe nadaje wybraną etykietę zewnętrzną, pozostawiając wnętrze nietknięte. Szczegóły Senior: Uniform płynnie zachowuje DSCP end-to-end, gdy klasy operatora i firmy są zbieżne. Tryb Pipe rozdziela je — idealnie przy zwijaniu 8 wewnętrznych kolejek firmowych do 3–4 klas CoS operatora MPLS bez wymazywania oryginalnych oznaczeń korporacyjnych na drugim końcu.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-qos-calc-oversubscription
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-qos-calc-oversubscription',
    {
      title: 'Планування пропускної здатності WAN — поглинання сплесків, накладні витрати кодеків і коефіцієнти агрегації концентратора',
      designBrief:
        'Виконайте точні розрахунки смуги WAN з урахуванням накладних витрат пакетизації G.711/G.729/Opus з IPsec, розміру бюджету LLQ, поглинання мікросплесків і коефіцієнтів перепідписки регіональних концентраторів.',
      overview:
        'QoS ніколи **не створює** пропускної здатності — він лише вирішує, *хто чекатиме чи буде відкинутий першим*, коли канал насичується. Провідні архітектори розраховують **точні лінійні бюджети пакетів**, включно із заголовками Ethernet/L2, IPsec ESP, NAT-T і кодеків ще до підписання контрактів з ISP, запобігаючи хронічним втратам голосу та перевантаженню аплоаду концентраторів у перший же день.',
      keyConcepts: [
        {
          term: 'Лінійні накладні витрати голосових кодеків (G.711 проти G.729)',
          detail:
            'При інтервалі пакетизації 20 мс (**50 PPS**): **G.711** (64 kbps корисного навантаження) розширюється до **~87.2 kbps** на звичайному Ethernet і до **~110–116 kbps** усередині SD-WAN **IPsec + NAT-T**! **G.729** (8 kbps корисного навантаження) розширюється до **~50–56 kbps** усередині IPsec — майже **7× накладних витрат** у лінії.'
        },
        {
          term: 'Коефіцієнт перепідписки агрегації концентратора',
          detail:
            'Сума 100 філій × 50 Mbps = 5000 Mbps *номінальної* швидкості філій, але типова активність підприємства рідко виходить на пік одночасно. Звичайне масштабування концентратора орієнтується на **перепідписку від 3:1 до 5:1** для офісних філій та **1:1–2:1** для агрегації ЦОД/резервного копіювання, завжди підтверджену реальними піковими метриками p95.'
        },
        {
          term: 'Поглинання мікросплесків і затримка серіалізації',
          detail:
            'На повільних каналах (<5 Mbps) один кадр MTU 1500 байтів споживає суттєвий час передачі (затримка серіалізації: `12 000 біт / 1 000 000 біт/с = 12 ms` на 1 Mbps!), погіршуючи джитер голосу, навіть коли середнє завантаження виглядає нижче 50%.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило безпечної межі LLQ (<= 33% від шейпера)',
          detail:
            'Найкраща практика Cisco обмежує сумарний суворий пріоритет **LLQ (`EF`)** на рівні **<=33%** від сформованої швидкості каналу, щоб голос не виснажував TCP ACK, маршрутизацію чи сеанси ERP під час аварій. Приклад: 20 одночасних дзвінків G.711 через IPsec = `20 × 116 kbps ≈ 2.32 Mbps` -> мінімально потрібний канал ≈ `2.32 / 0.33 ≈ 7 Mbps` корисного аплоаду.'
        },
        {
          title: 'Формула байтового бюджету IPsec ESP + NAT-T',
          detail:
            'Типові накладні витрати SD-WAN на пакет: Зовнішній IPv4 (`20 B`) + NAT-T UDP (`8 B`) + заголовок ESP (`8 B`) + IV (`8–16 B`) + Padding/Trailer (`~2–15 B`) + ICV/Auth (`16 B`) ≈ **62–73 байти** поверх внутрішнього пакета IP+UDP+RTP! Трафік із високим PPS (VoIP, Citrix, RDP) платить крутий відсотковий податок.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Розрахунок каналів концентратора суто за **середнім добовим завантаженням** приховує ранкові шторми входу о 9:00, вікна резервного копіювання та події аварійного перемикання, коли єдиний вцілілий концентратор поглинає **2× звичайного навантаження** (відмова N+1). Завжди моделюйте **ємність при відмові N-1 концентратора** перед фіналізацією замовлень каналів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Підтримуйте рівні Carrier Ethernet CIR із можливістю сплесків або резервні шляхи розвантаження DIA, щоб раптові піки ємності (наприклад, розгортання образів ОС чи відмова регіонального концентратора) можна було розвантажити, спрямувавши некритичний масовий трафік локально через DIA або обмеженнями QoS Scavenger на час розширення каналу оператором.'
        }
      ],
      cliTitles: [
        'Перевірка пікової пропускної здатності, втрат і навантаження PPS на концентраторі (Simulated evidence)',
        'Швидка таблиця розрахунку ємності дзвінків G.711 через IPsec (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Знімки завантаження концентратора фіксують p95 біт/с, PPS і запас QFP; розрахунок G.711 показує точну лінійну вартість `116.8 kbps/call` усередині SD-WAN IPsec+NAT-T.',
      troubleshooting: [
        {
          symptom: 'Якість голосу деградує під час відмови одного концентратора, хоча середньодобове завантаження вцілілого концентратора становить лише 45%',
          causes: [
            'Вцілілий концентратор прийняв на себе 100% філій (2× навантаження = 90%+ пікового завантаження) під час відмови N-1.',
            'Високе PPS-навантаження IPsec перевищило номінальну криптопропускну здатність QFP концентратора раніше, ніж вичерпалися фізичні Mbps порту.'
          ],
          resolution: [
            'Проєктуйте пари концентраторів так, щоб **кожен концентратор витримував 100% пікового навантаження при <=75% CIR і <=70% рейтингу крипто/QFP**.',
            'Розвантажуйте SaaS/інтернет через локальний DIA, щоб зменшити зайвий транзитний трафік через концентратор.'
          ]
        },
        {
          symptom: 'Малий канал філії досягає 100% завантаження лише за половини очікуваної кількості одночасних VoIP-дзвінків',
          causes: [
            'Планувальник ємності взяв сирий потік кодека (`64 kbps` G.711 або `8 kbps` G.729) без накладних витрат IP/UDP/RTP/ESP/NAT-T.',
            'Інтервал пакетизації змінено з `20 ms` на `10 ms`, що подвоїло PPS і податок на заголовки.'
          ],
          resolution: [
            'Перерахуйте, використовуючи `~116 kbps` (G.711) або `~56 kbps` (G.729) на один дзвінок IPsec при ptime `20 ms`.',
            'Збільште CIR філії або запровадьте CAC (Call Admission Control) + економніший кодек, лише якщо це справді потрібно.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Повна модель розрахунку смуги та концентратора для 120 філій',
        objectives: [
          'Обчислити лінійні швидкості G.711 проти G.729 через IPsec',
          'Розрахувати вимоги до Mbps і PPS вцілілого концентратора за сценарієм N-1'
        ],
        steps: [
          'Обчисліть необхідний вихідний CIR філії для 15 одночасних дзвінків G.711 через IPsec із дотриманням правила 33% LLQ + запасу для ERP/сплесків.',
          'Обчисліть сумарну смугу концентратора для 120 філій (у середньому по 25 Mbps кожна) із коефіцієнтом перепідписки 4:1.',
          'Перевірте запас при відмові N-1, якщо один із двох регіональних концентраторів втрачає живлення під час піку о 9:00 ранку.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому 64 kbps телефонний дзвінок G.711 споживає ~116 kbps усередині тунелю IPsec SD-WAN?',
          a: 'B1-B2: Бо кожен крихітний голосовий пакет загортається в кілька заголовків маршрутизації, голосу та шифрування. Деталі Senior: При ptime 20 ms (50 PPS) 160 байтів голосового навантаження отримують RTP/UDP/IP (40 B) + IPsec ESP/NAT-T/зовнішній IP (~70 B) + L2 Ethernet (~22 B) ≈ 292 байти × 8 × 50 = **116.8 kbps** в один бік дзвінка.'
        },
        {
          q: 'Яким є практичне правило Cisco щодо максимальної пріоритетної смуги LLQ на каналі WAN?',
          a: 'B1-B2: Тримати пріоритетну голосову смугу на рівні не більше однієї третини (33%) швидкості каналу. Деталі Senior: Обмеження LLQ на <=33% запобігає тому, щоб сплески голосового трафіку виснажили TCP ACK, протоколи маршрутизації та критичні транзакції ERP під час перевантаження. Перевищення 33% вимагає явного архітектурного погодження та Call Admission Control.'
        },
        {
          q: 'Чому регіональні концентратори SD-WAN потрібно розраховувати під відмову N-1, а не за середнім завантаженням?',
          a: 'B1-B2: Бо якщо один концентратор вийде з ладу, іншому миттєво доведеться тягнути трафік усіх одночасно. Деталі Senior: Два концентратори, завантажені по 45% кожен, миттєво підскакують до 90%+ при втраті одного концентратора — причому ліміти крипто PPS IPsec або QFP можуть спрацювати *раніше*, ніж фізичний порт дійде до 100%. Розраховуйте кожен концентратор на <=75% пікового навантаження при відмові N-1.'
        },
        {
          q: 'Чому потоки з високим PPS б’ють по маршрутизаторах SD-WAN сильніше, ніж масові передачі файлів по 1500 байтів при тих самих Mbps?',
          a: 'B1-B2: Бо обробка безлічі крихітних пакетів забирає набагато більше ресурсів CPU та криптографії маршрутизатора, ніж кілька великих пакетів. Деталі Senior: Інкапсуляція IPsec, пошук у політиках, NBAR2 і NAT-T масштабуються переважно **на пакет (PPS)**, а не на байт. Завжди перевіряйте як Mbps, *так і* рейтинги PPS/IMIX crypto в технічних описах Catalyst 8000.'
        }
      ]
    },
    {
      title: 'Planowanie przepustowości WAN — absorpcja skoków ruchu, narzut kodeków i współczynniki agregacji koncentratora',
      designBrief:
        'Wykonaj dokładne obliczenia pasma WAN z uwzględnieniem narzutu pakietyzacji G.711/G.729/Opus z IPsec, budżetu LLQ, absorpcji krótkich skoków ruchu i współczynników nadsubskrypcji koncentratorów regionalnych.',
      overview:
        'QoS nigdy **nie tworzy** pasma — decyduje jedynie, *kto czeka lub zostanie odrzucony jako pierwszy*, gdy łącze się wysyci. Główni architekci wyliczają **dokładne budżety pakietowe na łączu**, obejmujące nagłówki Ethernet/L2, IPsec ESP, NAT-T oraz kodeki przed podpisaniem umów z ISP, zapobiegając przewlekłym stratom głosu i przeciążeniom hubów już pierwszego dnia.',
      keyConcepts: [
        {
          term: 'Narzut kodeków głosowych na łączu (G.711 vs G.729)',
          detail:
            'Przy ptime 20 ms (**50 PPS**): **G.711** (64 kbps ładunku) rośnie do **~87.2 kbps** w standardowym Ethernecie i **~110–116 kbps** wewnątrz SD-WAN **IPsec + NAT-T**! **G.729** (8 kbps ładunku) rośnie do **~50–56 kbps** wewnątrz IPsec — to niemal **7-krotny narzut** na przewodzie.'
        },
        {
          term: 'Współczynnik nadsubskrypcji agregacji huba',
          detail:
            'Zsumowanie 100 oddziałów × 50 Mbps = 5000 Mbps *nominalnej* prędkości oddziałów, lecz typowa aktywność firmowa rzadko osiąga szczyt jednocześnie. Standardowe wymiarowanie huba celuje w **nadsubskrypcję od 3:1 do 5:1** dla oddziałów biurowych oraz **1:1–2:1** dla agregacji DC/kopii zapasowych, zawsze weryfikowane na realnych metrykach szczytowych p95.'
        },
        {
          term: 'Absorpcja mikroskoków i opóźnienie serializacji',
          detail:
            'Na wolniejszych łączach (<5 Mbps) pojedyncza ramka MTU 1500 bajtów zajmuje istotny czas transmisji (opóźnienie serializacji: `12 000 bitów / 1 000 000 bps = 12 ms` przy 1 Mbps!), zwiększając jitter głosu nawet wtedy, gdy średnia utylizacja wygląda na niższą niż 50%.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada bezpiecznego limitu LLQ (<= 33% shapera)',
          detail:
            'Dobra praktyka Cisco ogranicza łączny ścisły priorytet **LLQ (`EF`)** do **<=33%** kształtowanej przepustowości łącza, aby głos nie zagłodził potwierdzeń TCP ACK, routingu ani sesji ERP w sytuacjach awaryjnych. Przykład: 20 równoczesnych połączeń G.711 w IPsec = `20 × 116 kbps ≈ 2.32 Mbps` -> minimalne wymagane łącze ≈ `2.32 / 0.33 ≈ 7 Mbps` użytecznego wysyłania.'
        },
        {
          title: 'Wzór budżetu bajtowego IPsec ESP + NAT-T',
          detail:
            'Typowy narzut SD-WAN na pakiet: Zewnętrzny IPv4 (`20 B`) + NAT-T UDP (`8 B`) + nagłówek ESP (`8 B`) + IV (`8–16 B`) + Padding/Trailer (`~2–15 B`) + ICV/Auth (`16 B`) ≈ **62–73 bajty** ponad wewnętrzny pakiet IP+UDP+RTP! Ruch o wysokim PPS (VoIP, Citrix, RDP) płaci dotkliwy podatek procentowy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wymiarowanie łączy huba wyłącznie na podstawie **średniej dobowej utylizacji** ukrywa poranne burze logowań o 9:00, okna kopii zapasowych oraz sytuacje failover, gdy pojedynczy ocalały hub przejmuje **2× normalnego obciążenia** (awaria N+1). Zawsze modeluj **pojemność przy awarii N-1 huba** przed finalizacją zamówień u operatora.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj taryfy Carrier Ethernet CIR z obsługą skoków ruchu lub alternatywne ścieżki odciążenia DIA, aby nagłe skoki zapotrzebowania (np. wdrożenia obrazów OS lub failover huba regionalnego) można było odciążyć, kierując niekrytyczny ruch masowy lokalnie przez DIA lub limity QoS Scavenger na czas rozbudowy łącza.'
        }
      ],
      cliTitles: [
        'Inspekcja szczytowej przepustowości, odrzuceń i obciążenia PPS na hubie (Simulated evidence)',
        'Szybki arkusz pojemności połączeń G.711 w IPsec (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Migawki utylizacji huba rejestrują p95 bitów/s, PPS oraz zapas QFP; arkusz G.711 wykazuje dokładny koszt na łączu wynoszący `116.8 kbps/call` wewnątrz SD-WAN IPsec+NAT-T.',
      troubleshooting: [
        {
          symptom: 'Jakość głosu spada podczas awarii jednego huba, mimo że średnia dzienna utylizacja ocalałego huba wynosi tylko 45%',
          causes: [
            'Ocalały hub przejął 100% oddziałów (2× obciążenie = 90%+ utylizacji szczytowej) podczas awarii N-1.',
            'Wysokie obciążenie PPS IPsec przekroczyło wydajność kryptograficzną QFP huba, zanim wysyciły się surowe Mbps portu.'
          ],
          resolution: [
            'Projektuj pary hubów tak, aby **każdy hub obsłużył 100% szczytowego obciążenia przy <=75% CIR i <=70% limitu krypto/QFP**.',
            'Odciąż ruch SaaS/internetowy przez lokalny DIA, aby ograniczyć zbędny ruch powrotny przez hub.'
          ]
        },
        {
          symptom: 'Małe łącze oddziału osiąga 100% utylizacji już przy połowie oczekiwanej liczby równoczesnych połączeń VoIP',
          causes: [
            'Planista pasma przyjął surowy strumień kodeka (`64 kbps` G.711 lub `8 kbps` G.729) bez narzutu IP/UDP/RTP/ESP/NAT-T.',
            'Interwał pakietyzacji zmieniono z `20 ms` na `10 ms`, podwajając PPS i narzut nagłówków.'
          ],
          resolution: [
            'Przelicz ponownie z użyciem `~116 kbps` (G.711) lub `~56 kbps` (G.729) na połączenie IPsec przy ptime `20 ms`.',
            'Rozbuduj CIR oddziału lub wdróż CAC (Call Admission Control) + oszczędniejszy kodek tylko wtedy, gdy jest to wymagane.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kompletny model wymiarowania pasma i huba dla 120 oddziałów',
        objectives: [
          'Obliczyć przepływności G.711 vs G.729 na łączu w IPsec',
          'Wyliczyć zapotrzebowanie na Mbps i PPS ocalałego huba w scenariuszu N-1'
        ],
        steps: [
          'Oblicz wymagany CIR wysyłania oddziału dla 15 jednoczesnych połączeń G.711 w IPsec z zachowaniem reguły 33% LLQ + zapasu dla ERP/skoków.',
          'Oblicz zagregowane pasmo huba dla 120 oddziałów (średnio 25 Mbps każdy) przy współczynniku nadsubskrypcji 4:1.',
          'Zweryfikuj zapas dla awarii N-1, jeśli jeden z dwóch regionalnych hubów straci zasilanie w szczycie o 9:00 rano.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego rozmowa telefoniczna G.711 o przepływności 64 kbps zużywa ~116 kbps wewnątrz tunelu IPsec SD-WAN?',
          a: 'B1-B2: Ponieważ każdy mały pakiet głosowy jest owijany w kilka nagłówków routingu, głosu i szyfrowania. Szczegóły Senior: Przy ptime 20 ms (50 PPS) 160 bajtów ładunku głosowego zyskuje RTP/UDP/IP (40 B) + IPsec ESP/NAT-T/zewnętrzny IP (~70 B) + L2 Ethernet (~22 B) ≈ 292 bajty × 8 × 50 = **116.8 kbps** na kierunek połączenia.'
        },
        {
          q: 'Jaka jest praktyczna zasada Cisco dotycząca maksymalnego pasma priorytetowego LLQ na łączu WAN?',
          a: 'B1-B2: Utrzymuj pasmo priorytetowe głosu na poziomie maksymalnie jednej trzeciej (33%) prędkości łącza. Szczegóły Senior: Ograniczenie LLQ do <=33% zapobiega zagłodzeniu potwierdzeń TCP ACK, protokołów routingu oraz krytycznych transakcji ERP przez skoki ruchu głosowego w trakcie przeciążenia. Przekroczenie 33% wymaga jawnej akceptacji architektonicznej oraz Call Admission Control.'
        },
        {
          q: 'Dlaczego regionalne huby SD-WAN muszą być wymiarowane pod awarię N-1 zamiast średniej utylizacji?',
          a: 'B1-B2: Ponieważ gdy jeden hub przestanie działać, drugi natychmiast musi przejąć ruch wszystkich lokalizacji naraz. Szczegóły Senior: Dwa huby obciążone po 45% każdy skaczą błyskawicznie do 90%+ po utracie jednego z nich — a limity krypto PPS IPsec lub QFP mogą wyczerpać się *zanim* fizyczny port osiągnie 100%. Wymiaruj każdy hub na <=75% szczytowego obciążenia przy awarii N-1.'
        },
        {
          q: 'Dlaczego przepływy o wysokim PPS obciążają routery SD-WAN mocniej niż masowe transfery plików po 1500 bajtów przy tych samych Mbps?',
          a: 'B1-B2: Ponieważ obsługa mnóstwa małych pakietów wymaga znacznie więcej pracy CPU i układów kryptograficznych niż kilka dużych pakietów. Szczegóły Senior: Enkapsulacja IPsec, wyszukiwanie w politykach, NBAR2 i NAT-T skalują się głównie **na pakiet (PPS)**, a nie na bajt. Zawsze sprawdzaj zarówno Mbps, *jak i* parametry PPS/IMIX crypto w kartach katalogowych Catalyst 8000.'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-appqoe-tcp-dre-fec
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-appqoe-tcp-dre-fec',
    {
      title: 'Поглиблений аналіз AppQoE — оптимізація TCP, DRE, стиснення LZ, FEC і дублювання пакетів',
      designBrief:
        'Виберіть і налаштуйте функції Cisco Catalyst SD-WAN AppQoE — оптимізацію TCP, DRE, стиснення LZ, випереджальну корекцію помилок (FEC) і дублювання пакетів. Узгодьте кожний механізм із типом трафіку та бюджетом пам’яті.',
      overview:
        'AAR спрямовує трафік на *найкращий* шлях, але що робити, коли **жоден** шлях не є чистим? **AppQoE** підвищує пропускну здатність застосунків безпосередньо поверх недосконалих каналів WAN: **TCP Optimization** прискорює масові передачі з високим RTT через локальне проксіювання ACK/BBR/масштабування вікна, **DRE + LZ** дедуплікують і стискають надлишковий нешифрований трафік, **FEC** відновлює випадкові втрати пакетів за допомогою пакетів парності, а **Packet Duplication** надсилає живі клони двома транспортами для надкритичних низькошвидкісних потоків.',
      keyConcepts: [
        {
          term: 'TCP Optimization (локальний проксі ACK + BBR)',
          detail:
            'Розділяє наскрізне TCP-з’єднання на 3 сегменти (`client <-> branch cEdge <-> hub cEdge <-> server`). Завдяки миттєвим локальним ACK і налаштуванню великих вікон прийому / контролю перевантаження BBR пропускна здатність різко зростає на каналах WAN із високою затримкою (наприклад, 80–250 ms RTT).'
        },
        {
          term: 'Стиснення DRE та LZ (лише для нешифрованого трафіку)',
          detail:
            '**Data Redundancy Elimination (DRE)** кешує блоки байтів на локальному диску/SSD/RAM і замінює повтори крихітними покажчиками; **LZ** виконує вбудоване стиснення без втрат. **Головне застереження:** TLS 1.2/1.3 та шифрований трафік мають високу ентропію — DRE/LZ дають **~0% виграшу** на шифрованих даних без дешифрування SSL!'
        },
        {
          term: 'FEC (парність) проти Packet Duplication (+100% накладних витрат)',
          detail:
            '**FEC Adaptive / Always** надсилає 1 додатковий пакет парності на N пакетів даних (наприклад, 20–25% накладних витрат), щоб відновлювати поодинокі втрачені пакети без повторної передачі. **Packet Duplication** клонує **кожен** пакет одночасно у два окремі кольори (**+100% витрат смуги**) — застосовується виключно для крихітних критичних потоків голосу або SCADA.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вимоги платформи до RAM / SSD / Service-Node',
          detail:
            'TCP Opt, DRE та SSL Proxy вимагають значного обсягу **DRAM і сховища SSD** на Catalyst 8300/8200 (або зовнішнього сервісного вузла AppQoE на великих концентраторах). Базові **FEC** і **Packet Duplication** працюють безпосередньо в площині даних IOS-XE зі значно меншими витратами пам’яті.'
        },
        {
          title: 'Вибір між FEC Adaptive, FEC Always та Duplication',
          detail:
            'Використовуйте **FEC Adaptive** для загального голосу/відео на нестабільних каналах DIA (вмикає парність лише тоді, коли втрати перевищують поріг, зазвичай 1–2%, заощаджуючи смугу, коли канал чистий). Використовуйте **FEC Always** лише на хронічно проблемних супутникових/LTE-каналах. Залишайте **Packet Duplication** суворо для **низькошвидкісних потоків із нульовою толерантністю до втрат** (голос керівництва, біржові котирування, керування OT SCADA) через **два незалежні транспорти**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Увімкнення **Packet Duplication** для масових передач файлів або HD-відео миттєво **подвоює** споживання смуги WAN і може спровокувати самоіндуковане перевантаження одразу на обох каналах. Ніколи не застосовуйте дублювання до `class-default` чи неперевірених широких префікс-листів!'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Оскільки політики AppQoE активуються через послідовності централізованої політики даних, вимкніть `loss-correction` або `tcp-optimization` у цільовій послідовності та застосуйте через vSmart, щоб миттєво повернутися до стандартного пересилання IPsec без розриву сеансів BGP/OMP.'
        }
      ],
      cliTitles: [
        'Централізована політика: FEC Adaptive і Packet Duplication (Simulated evidence)',
        'Перевірка статусу AppQoE TCP Opt, DRE і FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan appqoe summary` підтверджує працездатність TCP Opt/DRE на оснащених платформах, `loss-protection packet-duplication` збігається лише з низькошвидкісними потоками OT/SCADA, а `fec-adaptive` динамічно активується під час імітованих втрат пакетів.',
      troubleshooting: [
        {
          symptom: 'Коефіцієнти стиснення DRE/LZ тримаються біля 0–5% попри великі корпоративні передачі файлів',
          causes: [
            'Трафік шифрується наскрізно (HTTPS/TLS 1.3, шифрування SMB3, SSH), утворюючи псевдовипадковий шифротекст, який не піддається стисненню.',
            'На конвеєрі AppQoE не ввімкнено дешифрування SSL proxy.'
          ],
          resolution: [
            'Перевірте склад протоколів через `show sdwan appqoe dre status` і рейтинг топ-потоків NBAR.',
            'Зосередьтеся на **TCP Optimization** (яка прискорює й шифровані потоки!), замість того щоб очікувати економії DRE на трафіку TLS.'
          ]
        },
        {
          symptom: 'Увімкнення Packet Duplication призвело до одночасного перевантаження обох каналів MPLS і DIA',
          causes: [
            'Широке правило `match` випадково продублювало масові потоки TCP/відео замість крихітних пакетів голосу/SCADA.',
            'Сумарний дубльований трафік у Mbps перевищив CIR вторинного каналу.'
          ],
          resolution: [
            'Звузьте `loss-protection packet-duplication` суворо до низькошвидкісного `APP_OT_SCADA` або підмереж пріоритетного VoIP.',
            'Переведіть загальний голос і відео на `fec-adaptive` (зі значно меншими накладними витратами).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Вибір правильної матриці функцій AppQoE для кожного класу трафіку',
        objectives: [
          'Точно зіставити TCP Opt, DRE/LZ, FEC Adaptive і Packet Duplication із 5 корпоративними навантаженнями',
          'Обчислити накладні витрати смуги в найгіршому сценарії'
        ],
        steps: [
          'Класифікуйте: (a) керування PLC/Modbus, (b) HD-відео Webex/Teams, (c) шифрований HTTPS SaaS, (d) нешифрований архів SMB, (e) корпоративний VoIP.',
          'Призначте оптимальний механізм AppQoE (або його відсутність) кожному навантаженню й обґрунтуйте компроміс RAM/смуги.',
          'Обчисліть сумарні додаткові Mbps для 20 дзвінків G.711 при FEC (25% парності) проти Packet Duplication (100% клонування).'
        ]
      },
      interviewQA: [
        {
          q: 'Чому DRE та стиснення LZ дають майже нульову економію на сучасному трафіку TLS 1.3?',
          a: 'B1-B2: Бо шифрування перемішує дані у випадкові на вигляд байти, які неможливо стиснути чи зіставити. Деталі Senior: Дедуплікація (DRE) і стиснення LZ потребують повторюваних відкритих шаблонів. Шифрований трафік TLS/SSH/SMB3 має майже максимальну ентропію, що дає ~0% стиснення, якщо спершу не виконати дешифрування TLS proxy. Натомість **TCP Optimization** усе одно працює на шифрованому TLS, бо оптимізує лише заголовки й ACK рівня L4.'
        },
        {
          q: 'Порівняйте FEC Adaptive і Packet Duplication за накладними витратами смуги та оптимальним сценарієм використання.',
          a: 'B1-B2: FEC додає невеликі ремонтні пакети лише за потреби; дублювання надсилає повну копію кожного пакета через два канали одночасно. Деталі Senior: **FEC Adaptive** додає ~20–25% парності лише під час реальних втрат для відновлення поодиноких зникнень — чудово для загального голосу/відео. **Packet Duplication** подвоює смугу (+100% витрат) через два окремі транспорти — і призначений суворо для надкритичних низькошвидкісних потоків на кшталт OT SCADA чи голосу керівництва.'
        },
        {
          q: 'Як TCP Optimization прискорює передачу файлів на каналі WAN із затримкою 180 ms?',
          a: 'B1-B2: Локальний маршрутизатор швидко відповідає на підтвердження TCP і керує великими ковзними вікнами, щоб передачі не простоювали в очікуванні далеких ACK. Деталі Senior: Пропускна здатність TCP обмежена відношенням розміру вікна до RTT (добутком смуги на затримку) і зниженням швидкості при втратах. Проксіюючи TCP локально на обох краях і застосовуючи оптимізоване керування перевантаженням у тунелі, AppQoE тримає канал заповненим навіть на лініях із великою затримкою.'
        },
        {
          q: 'Чому ввімкнення Packet Duplication для HD-відео може спричинити відмову мережі?',
          a: 'B1-B2: Бо подвоєння великого відеопотоку може миттєво забити обидва канали WAN. Деталі Senior: Packet Duplication надсилає 2× пакетів у лінію через різні кольори. Застосування його до високошвидкісного відео чи масових передач марнує обмежений резервний CIR (особливо LTE) і може викликати самоіндуковану деградацію одразу на обох лінках.'
        }
      ]
    },
    {
      title: 'Szczegółowa analiza AppQoE — optymalizacja TCP, DRE, kompresja LZ, FEC i duplikacja pakietów',
      designBrief:
        'Wybierz i dostrój funkcje Cisco Catalyst SD-WAN AppQoE — optymalizację TCP, DRE, kompresję LZ, korekcję błędów w przód (FEC) i duplikację pakietów. Dopasuj każdy mechanizm do typu ruchu i budżetu pamięci.',
      overview:
        'AAR kieruje ruch na *najlepszą* ścieżkę, ale co wtedy, gdy **żadna** ścieżka nie jest czysta? **AppQoE** zwiększa przepustowość aplikacji bezpośrednio na niedoskonałych łączach WAN: **TCP Optimization** przyspiesza transfery masowe przy wysokim RTT przez lokalne proxy ACK/BBR/skalowanie okna, **DRE + LZ** deduplikują i kompresują nadmiarowe nieszyfrowane dane, **FEC** odtwarza losowe straty pakietów przez pakiety parzystości, a **Packet Duplication** wysyła bieżące klony dwoma transportami dla ultrakrytycznych przepływów o niskiej przepływności.',
      keyConcepts: [
        {
          term: 'TCP Optimization (lokalne proxy ACK + BBR)',
          detail:
            'Dzieli połączenie TCP end-to-end na 3 segmenty (`client <-> branch cEdge <-> hub cEdge <-> server`). Wysyłając natychmiastowe lokalne ACK oraz strojąc duże okna odbioru / kontrolę przeciążenia BBR, przepustowość rośnie gwałtownie na łączach WAN o dużym opóźnieniu (np. 80–250 ms RTT).'
        },
        {
          term: 'Kompresja DRE i LZ (wyłącznie ruch nieszyfrowany)',
          detail:
            '**Data Redundancy Elimination (DRE)** buforuje bloki bajtów na lokalnym dysku/SSD/RAM i zastępuje powtórzenia krótkimi wskaźnikami; **LZ** wykonuje bezstratną kompresję w locie. **Ważne zastrzeżenie:** TLS 1.2/1.3 i ruch szyfrowany mają wysoką entropię — DRE/LZ dają **~0% zysku** na szyfrowanych ładunkach bez deszyfrowania SSL!'
        },
        {
          term: 'FEC (parzystość) vs Packet Duplication (+100% narzutu)',
          detail:
            '**FEC Adaptive / Always** wysyła 1 dodatkowy pakiet parzystości na N pakietów danych (np. 20–25% narzutu), aby odbudować pojedyncze zgubione pakiety bez retransmisji. **Packet Duplication** klonuje **każdy** pakiet jednocześnie na dwa odrębne kolory (**+100% narzutu pasma**) — zarezerwowane ściśle dla drobnych, krytycznych przepływów głosu/SCADA.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wymagania platformy dla RAM / SSD / Service-Node',
          detail:
            'TCP Opt, DRE i SSL Proxy wymagają znacznych zasobów **DRAM i pamięci SSD** na Catalyst 8300/8200 (lub zewnętrznego węzła usługowego AppQoE przy dużych hubach). Podstawowe **FEC** i **Packet Duplication** działają bezpośrednio w płaszczyźnie danych IOS-XE przy znacznie mniejszym zużyciu pamięci.'
        },
        {
          title: 'Wybór między FEC Adaptive, FEC Always i Duplication',
          detail:
            'Stosuj **FEC Adaptive** dla ogólnego głosu/wideo na zmiennych łączach DIA (uruchamia parzystość tylko przy stratach przekraczających próg, zwykle 1–2%, oszczędzając pasmo na czystym łączu). Stosuj **FEC Always** wyłącznie na chronicznie stratnych łączach satelitarnych/LTE. Zastrzeż **Packet Duplication** ściśle dla **przepływów o niskiej przepływności i zerowej tolerancji strat** (głos zarządu, notowania giełdowe, sterowanie OT SCADA) przez **dwa niezależne transporty**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Włączenie **Packet Duplication** dla masowych transferów plików lub wideo HD natychmiast **podwaja** zużycie pasma WAN i może wywołać samoistne przeciążenie obu łącz jednocześnie. Nigdy nie stosuj duplikacji do `class-default` ani niezweryfikowanych szerokich list prefiksów!'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Ponieważ polityki AppQoE są aktywowane przez sekwencje centralnej polityki danych, wyłącz `loss-correction` lub `tcp-optimization` w docelowej sekwencji i wypchnij zmianę przez vSmart, aby natychmiast wrócić do standardowego przekazywania IPsec bez zrywania sesji BGP/OMP.'
        }
      ],
      cliTitles: [
        'Polityka centralna: FEC Adaptive i Packet Duplication (Simulated evidence)',
        'Weryfikacja statusu AppQoE TCP Opt, DRE i FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan appqoe summary` potwierdza sprawność TCP Opt/DRE na wyposażonych platformach, `loss-protection packet-duplication` dopasowuje wyłącznie niskoprzepływnościowe przepływy OT/SCADA, a `fec-adaptive` aktywuje się dynamicznie podczas symulowanych strat pakietów.',
      troubleshooting: [
        {
          symptom: 'Współczynniki kompresji DRE/LZ utrzymują się w okolicach 0–5% mimo dużych firmowych transferów plików',
          causes: [
            'Ruch jest szyfrowany end-to-end (HTTPS/TLS 1.3, szyfrowanie SMB3, SSH), tworząc pseudolosowy szyfrogram niepodatny na kompresję.',
            'Brak włączonego deszyfrowania SSL proxy w potoku AppQoE.'
          ],
          resolution: [
            'Zweryfikuj strukturę protokołów przez `show sdwan appqoe dre status` i statystyki NBAR top-talkers.',
            'Skup się na **TCP Optimization** (która przyspiesza również ruch szyfrowany!), zamiast oczekiwać oszczędności DRE na ruchu TLS.'
          ]
        },
        {
          symptom: 'Włączenie Packet Duplication wywołało jednoczesne przeciążenie obu łącz MPLS i DIA',
          causes: [
            'Szeroka reguła `match` przypadkowo zduplikowała masowe przepływy TCP/wideo zamiast drobnych pakietów głosu/SCADA.',
            'Łączny zduplikowany ruch w Mbps przekroczył CIR łącza zapasowego.'
          ],
          resolution: [
            'Zawęź `loss-protection packet-duplication` ściśle do niskoprzepływnościowego `APP_OT_SCADA` lub podsieci priorytetowego VoIP.',
            'Przenieś ogólny głos i wideo na `fec-adaptive` (znacznie niższy narzut).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór właściwej macierzy funkcji AppQoE dla klasy ruchu',
        objectives: [
          'Trafnie dopasować TCP Opt, DRE/LZ, FEC Adaptive i Packet Duplication do 5 obciążeń firmowych',
          'Obliczyć narzut pasma w najgorszym scenariuszu'
        ],
        steps: [
          'Sklasyfikuj: (a) sterowanie PLC/Modbus, (b) wideo HD Webex/Teams, (c) szyfrowany HTTPS SaaS, (d) nieszyfrowane archiwum SMB, (e) firmowy VoIP.',
          'Przypisz optymalny mechanizm AppQoE (lub jego brak) do każdego obciążenia i uzasadnij kompromis RAM/pasma.',
          'Oblicz całkowity narzut Mbps dla 20 rozmów G.711 przy FEC (25% parzystości) vs Packet Duplication (100% klonowania).'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego DRE i kompresja LZ przynoszą niemal zerowe oszczędności we współczesnym ruchu TLS 1.3?',
          a: 'B1-B2: Ponieważ szyfrowanie zamienia dane w losowo wyglądające bajty, których nie da się ścisnąć ani dopasować. Szczegóły Senior: Deduplikacja (DRE) i kompresja LZ wymagają powtarzalnych wzorców jawnego tekstu. Szyfrowany ruch TLS/SSH/SMB3 ma niemal maksymalną entropię, dając ~0% kompresji bez uprzedniego deszyfrowania TLS proxy. Natomiast **TCP Optimization** nadal działa na szyfrowanym TLS, ponieważ optymalizuje tylko nagłówki i ACK warstwy L4.'
        },
        {
          q: 'Porównaj FEC Adaptive vs Packet Duplication pod kątem narzutu pasma i najlepszego zastosowania.',
          a: 'B1-B2: FEC dodaje małe pakiety naprawcze tylko w razie potrzeby; duplikacja wysyła pełną kopię każdego pakietu dwoma łączami naraz. Szczegóły Senior: **FEC Adaptive** dodaje ~20–25% narzutu parzystości wyłącznie podczas aktywnych strat, aby odbudować okazjonalne zguby — świetne dla ogólnego głosu/wideo. **Packet Duplication** podwaja pasmo (+100% narzutu) na dwóch osobnych transportach — zastrzeżone ściśle dla ultrakrytycznych przepływów o niskiej przepływności, jak OT SCADA czy głos zarządu.'
        },
        {
          q: 'Jak TCP Optimization przyspiesza transfery plików na łączu WAN o opóźnieniu 180 ms?',
          a: 'B1-B2: Lokalny router szybko odpowiada potwierdzeniami TCP i zarządza dużymi oknami przesuwnymi, dzięki czemu transfery nie czekają na odległe ACK. Szczegóły Senior: Przepustowość TCP jest ograniczona przez stosunek rozmiaru okna do RTT (iloczyn pasma i opóźnienia) oraz wycofywanie po stratach. Pośrednicząc w TCP lokalnie na obu krańcach i prowadząc zoptymalizowaną kontrolę przeciążenia w tunelu, AppQoE utrzymuje łącze wypełnione nawet przy dużym opóźnieniu.'
        },
        {
          q: 'Dlaczego włączenie Packet Duplication dla wideo HD może wywołać awarię sieci?',
          a: 'B1-B2: Ponieważ podwojenie wielkiego strumienia wideo może błyskawicznie zapchać oba łącza WAN. Szczegóły Senior: Packet Duplication wysyła 2× pakietów na łączu przez osobne kolory. Zastosowanie go do wideo o dużym bitrate lub transferów masowych marnuje cenny zapasowy CIR (zwłaszcza LTE) i może wywołać samoistną degradację na obu łączach jednocześnie.'
        }
      ]
    }
  );

  // =========================================================================
  // 13. sdwan5d1-appqoe-lossy-satellite-lte
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-appqoe-lossy-satellite-lte',
    {
      title: 'Зменшення втрат пакетів на LTE/5G і супутникових каналах — налаштування FEC та обмеження пам’яті',
      designBrief:
        'Налаштуйте SD-WAN AppQoE, MTU/MSS, таймери BFD і частку надлишкових даних FEC для філій із геостаціонарними супутниковими каналами (GEO) з великою затримкою, LEO класу Starlink і стільниковими LTE/5G із втратами, враховуючи обмеження пам’яті у філіях.',
      overview:
        'Віддалені заводи, судна, бурові платформи та тимчасові торгові точки покладаються на **LTE/5G** і **супутниковий зв’язок (GEO ~600 ms RTT, LEO ~30–60 ms RTT)**. Стандартні корпоративні налаштування SD-WAN тут дають жахливий збій: агресивний BFD обриває тунелі під час нешкідливих завмирань, неоптимізований TCP падає до <1 Mbps через 600 ms затримки GEO, а завищений MTU фрагментується всередині стільникового CGNAT.',
      keyConcepts: [
        {
          term: 'Фізика супутникових каналів GEO проти LEO',
          detail:
            '**Супутникові канали GEO** мають **550–700 ms RTT** — що робить TCP Opt обов’язковим, а голосовий SLA `<= 150 ms` неможливим. **Супутникові канали LEO** знижують RTT до **25–60 ms**, але демонструють періодичні **сплески джитера при перемиканні супутників** приблизно кожні ~15 секунд, що потребує згладженого опитування BFD/AAR.'
        },
        {
          term: 'Обмеження MTU / TCP MSS для стільникового зв’язку та IPsec',
          detail:
            'Багато операторів LTE/5G знижують фізичний MTU базової мережі до **1420–1460 байтів**. Додавання накладних витрат SD-WAN IPsec + NAT-T залишає безпечний внутрішній MTU корисного навантаження близько **1350–1380 байтів** — задайте `ip tcp adjust-mss 1320` (або нижче за виміряним MTU шляху), щоб зупинити приховані втрати через фрагментацію.'
        },
        {
          term: 'Обмеження пам’яті філії та тарифіковані ліміти трафіку',
          detail:
            'Компактні маршрутизатори філій (наприклад, C1111/C8200L/IR1800) мають обмежену DRAM для кешів DRE і буферів перевпорядкування FEC. З огляду на тарифікацію стільникового трафіку завжди **виключайте некритичний масовий трафік** і обмежуйте сплески парності FEC, щоб уникнути неочікуваних перевищень ліміту.'
        }
      ],
      architectureDetails: [
        {
          title: 'Компроміс розміру блока FEC і затримки',
          detail:
            'Менші блоки FEC (`4 дані : 1 парність` = **25% надлишковості**) швидше відновлюють пакети сплесків із меншою затримкою буфера перевпорядкування для голосу в реальному часі, тоді як більші блоки (`10 дані : 1 парність` = **10% надлишковості**) економлять оплачувані байти стільникового трафіку ціною слабшого відновлення сплесків.'
        },
        {
          title: 'Налаштування кольорів BFD для бездротових і супутникових каналів',
          detail:
            'Використовуйте окремі кольори SD-WAN (`lte`, `5g`, `private1` для супутника) із пом’якшеними таймерами BFD: наприклад, **LTE/5G** `hello 3000 ms, mult 5` (15 с dead); **GEO Satellite** `hello 5000 ms, mult 6` (30 с dead). Ніколи не застосовуйте таймери `mpls` глобально.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'На тарифікованих SIM-картах LTE/5G увімкнення **FEC Always** або **Packet Duplication** спалює **25–100% додаткового оплачуваного стільникового трафіку** 24/7, навіть коли канал ідеально чистий! На лімітованих каналах завжди використовуйте за замовчуванням `fec-adaptive` і суворі політики `restrict` / AAR, що не допускають резервні копії в стільникову мережу.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Підтримуйте окрему групу шаблонів пристроїв `TEMPLATE_CELLULAR_SAT`, щоб експериментальні зміни FEC/MSS/BFD зачіпали лише пілотні віддалені майданчики. Тримайте `ip tcp adjust-mss` консервативним (`1320`–`1360`) і негайно перемикайте `fec-always` назад на `fec-adaptive`, якщо спрацьовують сповіщення про перевитрату місячного ліміту оператора.'
        }
      ],
      cliTitles: [
        'Посилені параметри MTU, MSS і BFD для інтерфейсу LTE / Satellite (Simulated evidence)',
        'Моніторинг стільникового сигналу, втрат і використання FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Cellular0/2/0` обмежує TCP MSS до `1320`, запобігаючи чорним дірам PMTU, BFD витримує короткі радіозавмирання (`15 s` dead-таймер), а `fec-adaptive` захищає голос лише під час реальних втрат пакетів без марнування тарифікованої квоти LTE.',
      troubleshooting: [
        {
          symptom: 'Короткі ping і SSH працюють через LTE SD-WAN, але сторінки HTTPS і форми ERP безкінечно зависають',
          causes: [
            'Класична **чорна діра MTU / PMTUD**: стільниковий оператор відкидає пакети з DF, більші за `1420` байтів, а ICMP Fragmentation Needed заблокований.',
            'Відсутнє обмеження `ip tcp adjust-mss` на тунельному інтерфейсі IPsec.'
          ],
          resolution: [
            'Перевірте точний MTU шляху командою `ping <peer> size 1400 df-bit`, знижуючи розмір до чистого проходження.',
            'Застосуйте `ip mtu 1420` (або виміряне значення) та `ip tcp adjust-mss 1320` на транспортному/тунельному інтерфейсі.'
          ]
        },
        {
          symptom: 'Віддалений майданчик вичерпує 100% місячного ліміту 50 GB LTE за 8 днів після ввімкнення AppQoE',
          causes: [
            '`fec-always` або `packet-duplication` увімкнено на тарифікованому LTE, що додає постійні 25–100% накладних витрат.',
            'Необмежені хмарні оновлення/бекапи перейшли на LTE під час збою основного DIA.'
          ],
          resolution: [
            'Переключіть тарифікований LTE із `fec-always` на `fec-adaptive` і вимкніть дублювання для не-SCADA потоків.',
            'Заблокуйте класи масових передач та оновлень ОС від проходження через `color lte` за допомогою AAR `strict` або правил відкидання політики даних.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок MTU/MSS, BFD і обмежень квоти трафіку для майданчика LTE/Satellite',
        objectives: [
          'Обчислити безпечний внутрішній TCP MSS поверх 1420-байтового стільникового MTU + IPsec NAT-T',
          'Оцінити щомісячну перевитрату тарифікованого трафіку при FEC Always проти Adaptive'
        ],
        steps: [
          'Відніміть Outer IP (20 B) + NAT-T UDP (8 B) + IPsec ESP (~36–44 B) + Inner IP/TCP (40 B) від 1420 B, щоб вивести безпечний `adjust-mss`.',
          'Обчисліть додаткові GB/місяць, споживані `fec-always` (25%) на філії, що передає 40 GB/місяць через LTE.',
          'Складіть політику AAR/даних, що захищає план LTE на 25 GB/місяць від оновлень Windows і масової реплікації.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому сторінки HTTPS зависають у філії LTE SD-WAN, навіть коли звичайний ping працює бездоганно?',
          a: 'B1-B2: Бо великі вебпакети непомітно відкидаються, коли після додавання шифрування перевищують менший ліміт розміру в стільниковій мережі. Деталі Senior: Багато операторів LTE/5G знижують MTU базової мережі до ~1420–1460 байтів. Додавання IPsec+NAT-T виштовхує повні 1500-байтові TCP-сегменти за межу; коли ICMP Type 3 Code 4 (Frag Needed) заблокований, PMTUD непомітно відмовляє. Встановлення `ip tcp adjust-mss 1320` надійно усуває проблему.'
        },
        {
          q: 'Чим відрізняються супутникові канали GEO та LEO для проєктування AAR і TCP у SD-WAN?',
          a: 'B1-B2: Старі високоорбітальні супутники дуже повільні (600+ ms затримки), тоді як низькоорбітальні швидкі, але роблять короткі стрибки при перемиканні супутників. Деталі Senior: Канали GEO потребують **TCP Optimization** для подолання величезного добутку смуги на затримку та м’яких 30-секундних таймерів BFD. Канали LEO (25–60 ms RTT) добре працюють зі стандартними застосунками, але потребують згладженого опитування AAR для поглинання коротких хендоверів променя/супутника без хибних перемикань шляху.'
        },
        {
          q: 'Чому варто уникати `fec-always` на тарифікованих стільникових тарифних планах із SIM-картами?',
          a: 'B1-B2: Бо він надсилає зайві ремонтні пакети цілодобово, навіть коли канал чистий, спалюючи ваш оплачений ліміт даних. Деталі Senior: `fec-always` додає постійні 20–25%+ накладних витрат до кожного зіставленого потоку 24/7. На лімітованих філіях LTE/5G режим `fec-adaptive` активує парність *лише* тоді, коли реальні втрати перетинають поріг спрацьовування, захищаючи голос і заощаджуючи витрати на стільниковий зв’язок.'
        },
        {
          q: 'Чому компактні маршрутизатори філій вимагають особливої уваги при ввімкненні функцій AppQoE?',
          a: 'B1-B2: Малі маршрутизатори мають менше пам’яті, тому великі кеші та буфери перевпорядкування можуть вичерпати їхню RAM. Деталі Senior: Такі функції, як дедуплікація DRE на диску/RAM, SSL proxy і великі буфери перевпорядкування FEC, споживають значний обсяг пам’яті та CPU. Завжди перевіряйте вимоги до DRAM/SSD платформи в описах Cisco перед розгортанням політик AppQoE на моделі рівня C1111/IR1800/C8200L.'
        }
      ]
    },
    {
      title: 'Ograniczanie strat pakietów na łączach LTE/5G i satelitarnych — strojenie FEC i limity pamięci',
      designBrief:
        'Dostrój SD-WAN AppQoE, MTU/MSS, timery BFD i proporcje danych nadmiarowych FEC dla oddziałów z geostacjonarnymi łączami satelitarnymi (GEO) o dużym opóźnieniu, LEO klasy Starlink i komórkowymi LTE/5G ze stratami, uwzględniając ograniczenia pamięci w oddziałach.',
      overview:
        'Odległe zakłady, statki, platformy wiertnicze i tymczasowe punkty handlowe polegają na **LTE/5G** oraz **łączach satelitarnych (GEO ~600 ms RTT, LEO ~30–60 ms RTT)**. Domyślne ustawienia firmowe SD-WAN zawodzą tu całkowicie: agresywny BFD zrywa tunele podczas nieszkodliwych zaników, niezoptymalizowany TCP spada poniżej 1 Mbps przy opóźnieniu 600 ms GEO, a zbyt duże MTU ulega fragmentacji w komórkowym CGNAT.',
      keyConcepts: [
        {
          term: 'Fizyka łączy satelitarnych GEO vs LEO',
          detail:
            '**Łącza satelitarne GEO** mają **550–700 ms RTT** — co czyni TCP Opt niezbędnym, a SLA głosowe `<= 150 ms` niemożliwym. **Łącza satelitarne LEO** obniżają RTT do **25–60 ms**, ale wykazują okresowe **skoki jittera przy przełączaniu satelitów** co ~15 sekund, wymagając wygładzonego odpytywania BFD/AAR.'
        },
        {
          term: 'Ograniczanie MTU / TCP MSS dla sieci komórkowych i IPsec',
          detail:
            'Wielu operatorów LTE/5G obniża fizyczne MTU sieci bazowej do **1420–1460 bajtów**. Dodanie narzutu SD-WAN IPsec + NAT-T pozostawia bezpieczne wewnętrzne MTU ładunku w okolicach **1350–1380 bajtów** — ustaw `ip tcp adjust-mss 1320` (lub mniej według zmierzonego MTU ścieżki), aby zatrzymać ciche odrzucenia przez fragmentację.'
        },
        {
          term: 'Pamięć oddziału i limity taryfowe danych',
          detail:
            'Kompaktowe routery oddziałowe (np. C1111/C8200L/IR1800) mają ograniczoną pamięć DRAM dla buforów DRE i kolejek porządkujących FEC. W połączeniu z płatnymi limitami danych komórkowych zawsze **wykluczaj zbędny ruch masowy** i ograniczaj skoki parzystości FEC, aby uniknąć kosztownych przekroczeń pakietów.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kompromis rozmiaru bloku FEC i opóźnienia',
          detail:
            'Mniejsze bloki FEC (`4 dane : 1 parzystość` = **25% narzutu**) szybciej odtwarzają serie strat przy mniejszym opóźnieniu bufora porządkowania dla głosu w czasie rzeczywistym, natomiast większe bloki (`10 dane : 1 parzystość` = **10% narzutu**) oszczędzają płatne bajty komórkowe kosztem słabszego odtwarzania serii strat.'
        },
        {
          title: 'Strojenie kolorów BFD dla sieci bezprzewodowych i satelitarnych',
          detail:
            'Używaj dedykowanych kolorów SD-WAN (`lte`, `5g`, `private1` dla satelity) ze złagodzonymi timerami BFD: np. **LTE/5G** `hello 3000 ms, mult 5` (15 s dead); **GEO Satellite** `hello 5000 ms, mult 6` (30 s dead). Nigdy nie stosuj timerów `mpls` globalnie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'W limitowanych planach SIM LTE/5G włączenie **FEC Always** lub **Packet Duplication** zużywa **25–100% dodatkowych płatnych danych komórkowych** 24/7, nawet gdy łącze jest idealnie czyste! Na łączach taryfowych zawsze stosuj domyślnie `fec-adaptive` oraz ścisłe polityki `restrict` / AAR utrzymujące kopie zapasowe z dala od sieci komórkowej.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Utrzymuj osobną grupę szablonów urządzeń `TEMPLATE_CELLULAR_SAT`, aby eksperymentalne zmiany FEC/MSS/BFD dotyczyły wyłącznie pilotażowych lokalizacji zdalnych. Utrzymuj `ip tcp adjust-mss` zachowawczo (`1320`–`1360`) i natychmiast przełącz `fec-always` z powrotem na `fec-adaptive`, jeśli włączą się alerty miesięcznego zużycia danych u operatora.'
        }
      ],
      cliTitles: [
        'Utwardzone MTU, MSS i BFD dla interfejsu LTE / Satellite (Simulated evidence)',
        'Monitorowanie sygnału komórkowego, strat i zużycia FEC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Cellular0/2/0` ogranicza TCP MSS do `1320`, zapobiegając czarnym dziurom PMTU, BFD przetrwa krótkie zaniki radiowe (`15 s` martwy timer), a `fec-adaptive` chroni głos wyłącznie podczas rzeczywistych strat pakietów bez marnowania płatnego limitu LTE.',
      troubleshooting: [
        {
          symptom: 'Małe pingi i SSH działają przez LTE SD-WAN, lecz strony HTTPS i formularze ERP wiszą w nieskończoność',
          causes: [
            'Klasyczna **czarna dziura MTU / PMTUD**: operator komórkowy odrzuca pakiety z DF większe niż `1420` bajtów, a ICMP Fragmentation Needed jest blokowane.',
            'Brakujące ograniczenie `ip tcp adjust-mss` na interfejsie tunelu IPsec.'
          ],
          resolution: [
            'Przetestuj dokładne MTU ścieżki poleceniem `ping <peer> size 1400 df-bit`, schodząc z rozmiarem aż do czystego przejścia.',
            'Zastosuj `ip mtu 1420` (lub zmierzoną wartość) oraz `ip tcp adjust-mss 1320` na interfejsie transportowym/tunelowym.'
          ]
        },
        {
          symptom: 'Zdalna lokalizacja zużywa 100% miesięcznego limitu 50 GB LTE w 8 dni po włączeniu AppQoE',
          causes: [
            'Włączono `fec-always` lub `packet-duplication` na limitowanym LTE, dokładając ciągły narzut 25–100%.',
            'Nieograniczone aktualizacje chmurowe/kopie zapasowe przełączyły się na LTE podczas awarii głównego DIA.'
          ],
          resolution: [
            'Przełącz limitowane LTE z `fec-always` na `fec-adaptive` i wyłącz duplikację dla przepływów innych niż SCADA.',
            'Zablokuj klasy masowe i aktualizacje OS przed przejściem przez `color lte` za pomocą AAR `strict` lub reguł odrzucania polityki danych.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dobór MTU/MSS, BFD i limitów pakietu danych dla lokalizacji LTE/Satellite',
        objectives: [
          'Obliczyć bezpieczne wewnętrzne TCP MSS na 1420-bajtowym MTU komórkowym + IPsec NAT-T',
          'Oszacować miesięczny narzut płatnych danych przy FEC Always vs Adaptive'
        ],
        steps: [
          'Odejmij Outer IP (20 B) + NAT-T UDP (8 B) + IPsec ESP (~36–44 B) + Inner IP/TCP (40 B) od 1420 B, aby wyliczyć bezpieczne `adjust-mss`.',
          'Oblicz dodatkowe GB/miesiąc zużywane przez `fec-always` (25%) w oddziale przesyłającym 40 GB/miesiąc przez LTE.',
          'Przygotuj politykę AAR/danych chroniącą plan 25 GB/miesiąc LTE przed aktualizacjami Windows i replikacją masową.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego strony HTTPS zawieszają się w oddziale LTE SD-WAN nawet wtedy, gdy ping działa bez zarzutu?',
          a: 'B1-B2: Ponieważ duże pakiety WWW są po cichu odrzucane, gdy po dodaniu szyfrowania przekroczą mniejszy limit rozmiaru sieci komórkowej. Szczegóły Senior: Wielu operatorów LTE/5G obniża MTU sieci bazowej do ~1420–1460 bajtów. Dodanie IPsec+NAT-T wypycha pełne 1500-bajtowe segmenty TCP poza limit; gdy ICMP Type 3 Code 4 (Frag Needed) jest blokowane, PMTUD zawodzi po cichu. Ustawienie `ip tcp adjust-mss 1320` rozwiązuje to niezawodnie.'
        },
        {
          q: 'Czym różnią się łącza satelitarne GEO i LEO w projektowaniu AAR oraz TCP w SD-WAN?',
          a: 'B1-B2: Stare satelity na wysokiej orbicie są bardzo wolne (600 ms+ opóźnienia), podczas gdy niskoorbitowe są szybkie, lecz miewają krótkie wahnięcia przy zmianie satelity. Szczegóły Senior: Łącza GEO wymagają **TCP Optimization** do pokonania ogromnego iloczynu pasma i opóźnienia oraz łagodnych 30-sekundowych martwych timerów BFD. Łącza LEO (25–60 ms RTT) działają dobrze ze standardowymi aplikacjami, ale potrzebują wygładzonego odpytywania AAR, aby pochłonąć krótkie przełączenia wiązki/satelity bez fałszywych zmian ścieżki.'
        },
        {
          q: 'Dlaczego należy unikać `fec-always` w limitowanych planach komórkowych SIM?',
          a: 'B1-B2: Ponieważ wysyła nadmiarowe pakiety naprawcze przez całą dobę, nawet gdy łącze działa dobrze, wypalając płatny pakiet danych. Szczegóły Senior: `fec-always` dokłada ciągły narzut 20–25%+ do każdego dopasowanego przepływu 24/7. W limitowanych oddziałach LTE/5G tryb `fec-adaptive` uruchamia parzystość *tylko* wtedy, gdy realne straty przekroczą próg wyzwalania, chroniąc głos i oszczędzając koszty transmisji komórkowej.'
        },
        {
          q: 'Dlaczego kompaktowe routery oddziałowe wymagają szczególnej uwagi przy funkcjach AppQoE?',
          a: 'B1-B2: Małe routery mają mniej pamięci, więc duże bufory i kolejki porządkujące mogą wyczerpać ich RAM. Szczegóły Senior: Funkcje takie jak deduplikacja DRE na dysku/RAM, SSL proxy i duże bufory porządkujące FEC zużywają dużo pamięci i CPU. Zawsze sprawdzaj wymagania DRAM/SSD platformy w kartach katalogowych Cisco przed wdrożeniem polityk AppQoE na modelach klasy C1111/IR1800/C8200L.'
        }
      ]
    }
  );
})();
