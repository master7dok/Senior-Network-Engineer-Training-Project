// Batch 5D.1 Cisco Catalyst SD-WAN Expert Masterclass — Subcategory: sdwan-vpn-tloc-transport (12 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, config stanzas, backticked commands, protocol names, RFCs, IP/CIDR literals & acronyms in English.
// Never includes cliConfigs inside i18n overlays.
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
    'sdwan-vpn-tloc-transport',
    {
      name: 'Архітектура VPN, TLOC, транспорт, BFD та інженерія площини даних',
      summary:
        'Ізоляція underlay VPN 0 та позасмугового VPN 512, сегментація VRF сервісних VPN, прапорці безпеки тунельних інтерфейсів, кольори/restrict/розширення TLOC, проходження NAT, тюнінг BFD, ротація ключів IPsec і бюджети MTU/MSS.'
    },
    {
      name: 'Architektura VPN, TLOC, transport, BFD i inżynieria płaszczyzny danych',
      summary:
        'Izolacja underlay VPN 0 i pozapasmowego VPN 512, segmentacja VRF usługowych VPN, flagi bezpieczeństwa interfejsów tunelowych, kolory/restrict/rozszerzenia TLOC, przechodzenie przez NAT, strojenie BFD, rotacja kluczy IPsec oraz budżety MTU/MSS.'
    }
  );

  // =========================================================================
  // 1. sdwan5d1-vpn-0-transport-design
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-vpn-0-transport-design',
    {
      title: 'Транспортна архітектура VPN 0 — два ISP, MPLS, LTE/5G та ізоляція маршрутів базової мережі',
      designBrief:
        'Спроєктуйте передбачувану транспортну таблицю VPN 0 на граничних маршрутизаторах Catalyst 8000/ISR для каналів двох ISP, MPLS та LTE/5G без витоків маршрутів базової мережі й асиметричного виходу до контролерів.',
      overview:
        '**VPN 0** — це глобальна транспортна таблиця маршрутизації в Cisco Catalyst SD-WAN, де розташовані фізичні інтерфейси WAN, тунельні інтерфейси, керівні з’єднання з контролерами (DTLS/TLS до vBond/vManage/vSmart) і кінцеві точки оверлею IPsec/GRE. На відміну від традиційних маршрутизаторів, де WAN і LAN ділять спільну таблицю маршрутизації, VPN 0 суворо ізольований від сервісних VPN, щоб збої BGP/ISP у базовій мережі ніколи не пошкоджували маршрутизацію оверлею, а префікси LAN ніколи не просочувалися в публічні канали WAN.',
      keyConcepts: [
        {
          term: 'Єдина транспортна таблиця з типовими маршрутами для кожного каналу',
          detail:
            'На cEdge (IOS-XE) VPN 0 безпосередньо відповідає глобальній таблиці маршрутизації (GRT). Канали двох ISP і MPLS термінуються тут із різними наступними вузлами; статичні типові маршрути або маршрути базової мережі eBGP/OSPF безпечно співіснують лише тоді, коли відстежуються через об’єкти IP SLA/track або явні route-map, щоб несправний ISP не створював чорну діру для сеансів DTLS контролерів.'
        },
        {
          term: 'NAT DIA проти чистого розділення транспорту',
          detail:
            'Direct Internet Access (DIA) дозволяє трафіку сервісних VPN виходити через VPN 0 за допомогою записів витоку `ip nat route-dia`. Такий контрольований витік додає типовий маршрут, що вказує на `global` усередині сервісного VRF, тоді як зворотний трафік використовує таблиці трансляції NAT зі збереженням стану, прив’язані до VPN 0, не розкриваючи маршрути RFC 1918 провайдеру ISP.'
        },
        {
          term: 'Резервування LTE/5G і семантика каналу останньої надії',
          detail:
            'Лімітовані стільникові канали належать до VPN 0 з явно вищою адміністративною відстанню на їхньому типовому маршруті (наприклад, AD 10 проти AD 1 для оптики) або політикою `last-resort-circuit`, щоб керівні з’єднання контролерів залишалися активними, а трафік площини даних не витрачав тарифікований обсяг, доки не відмовлять основні транспорти.'
        }
      ],
      architectureDetails: [
        {
          title: 'Прив’язка керівних з’єднань і ризик асиметричного повернення',
          detail:
            'Кожен тунельний інтерфейс WAN ініціює сокети DTLS/TLS із власною IP-адресою джерела. Якщо два ISP одночасно інжектують маршрути `0.0.0.0/0` однакової вартості в VPN 0 без маршрутизації за політиками на основі джерела (яку автоматично обробляє прив’язка тунельного інтерфейсу SD-WAN), вихідні пакети ISP-A можуть піти через ISP-B і не пройти перевірку uRPF вище за потоком. Завжди перевіряйте, що `show sdwan control local-properties` показує очікувані IP-адреси джерела WAN і зіставлення NAT.'
        },
        {
          title: 'Обмеження області маршрутів базової мережі MPLS',
          detail:
            'На каналах MPLS уникайте витоку повних корпоративних маршрутів VPN у VPN 0. VPN 0 потрібна досяжність лише до віддалених TLOC MPLS (адрес Loopback/WAN) і приватних кінцевих точок контролерів (якщо контролери доступні через MPLS). Тримайте корпоративні підмережі користувачів суворо всередині сервісних VPN (1–511), які анонсуються через OMP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Віддалена зміна типових маршрутів VPN 0, IP-адрес інтерфейсів або параметрів `tunnel-interface` може розірвати сеанс DTLS/TLS до vManage і заблокувати застосування шаблонів. Перед внесенням змін у VPN 0 переконайтеся в наявності позасмугового доступу VPN 512 або резервного каналу WAN із перевіреними керівними з’єднаннями.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Покладайтеся на автоматичний **таймер відкату конфігурації** Catalyst SD-WAN (типово 5 хвилин за відсутності зв’язку з vManage) та попередні знімки running-config (`copy running-config flash:pre-vpn0-chg.cfg`). Якщо потрібна перевірка в CLI, завжди використовуйте `commit confirmed 5` (vEdge) або плануйте `reload in 10` на автономних лабораторних вузлах.'
        }
      ],
      cliTitles: [
        'Конфігурація транспорту VPN 0: два ISP + MPLS + LTE (Simulated evidence)',
        'Перевірка таблиці маршрутизації VPN 0 і керівних з’єднань (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route` відображає основний типовий маршрут ISP через `198.51.100.1` (AD 1), резервний/LTE типовий маршрут через `203.0.113.1` (AD 10) та обмежену транспортну сумаризацію MPLS `10.250.0.0/16` через `10.250.1.1`. `show sdwan control connections` показує DTLS/TLS у стані `up` через обидва транспортні інтерфейси з нульовим витоком адрес RFC 1918 сервісних VPN у глобальну таблицю.',
      troubleshooting: [
        {
          symptom: 'TLOC MPLS залишається в стані `down` для керівних з’єднань, навіть коли ISP1 перебуває в стані `up`',
          causes: [
            'Відсутній маршрут базової мережі в VPN 0 для досяжності приватних VIP контролерів або vBond через MPLS.',
            'Навмисно налаштовано `max-control-connections 0` на тунельному інтерфейсі MPLS без підтвердження проєктного наміру оверлею.'
          ],
          resolution: [
            'Перевірте, що `ping <controller-ip> source GigabitEthernet0/0/1` виконується успішно в глобальній таблиці.',
            'Перевірте `show sdwan running-config sdwan` на наявність `max-control-connections` на Tunnel2; переконайтеся, що таблиця маршрутизації MPLS містить сумарні маршрути PE у бік контролерів ЦОД/концентратора.'
          ]
        },
        {
          symptom: 'Основна оптика ISP деградує (м’яка відмова, фізичний лінк лишається UP), а резерв LTE не перебирає керівний трафік',
          causes: [
            'Статичний типовий маршрут не має відстеження об’єктів, утримуючи `198.51.100.1` у RIB попри втрати вище за потоком.',
            'NAT DIA або розв’язання DNS прив’язані до непрацюючого шляху ISP1.'
          ],
          resolution: [
            'Поєднайте статичні типові маршрути з об’єктами `ip sla` + `track` або переведіть стик з ISP на сусідство eBGP, де ISP відкликає типовий маршрут при збої вище за потоком.',
            'Переконайтеся, що інтерфейс LTE має коректний APN SIM-картки, оренду DHCP і `allow-service` дозволяє DNS/NTP/STUN за потреби.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція мультитранспорту VPN 0 і пріоритет типових маршрутів',
        objectives: [
          'Налаштувати транспортні інтерфейси двох ISP і MPLS у VPN 0',
          'Перевірити суворе відокремлення від сервісного VPN 10 із підтвердженням прив’язки виходу DTLS'
        ],
        steps: [
          'Налаштуйте Gi0/0/0 (`198.51.100.2/30`, `biz-internet`), Gi0/0/1 (`10.250.1.2/30`, `mpls`) та Cellular0/2/0 (`lte`) у VPN 0.',
          'Установіть основний типовий маршрут через ISP1, плаваючий типовий маршрут (AD 10) через LTE та обмежений транспортний маршрут `/16` через MPLS.',
          'Змоделюйте втрату зв’язку вище за потоком на ISP1 (заблокуйте трафік на наступному вузлі без вимкнення Gi0/0/0) і спостерігайте за часом перемикання DTLS та поведінкою RIB у VPN 0.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco Catalyst SD-WAN ізолює транспорти WAN у VPN 0 замість спільного використання таблиці маршрутизації з підмережами LAN?',
          a: 'B1-B2: Відокремлення каналів WAN у VPN 0 не дає проблемам маршрутизації ISP змішуватися з внутрішніми мережами офісу й захищає внутрішні IP від витоку в інтернет. Деталі Senior: VPN 0 (GRT на cEdge) переносить лише досяжність базової мережі, кінцеві точки TLOC і керівні сокети DTLS/TLS. Сервісні VPN працюють в ізольованих VRF із нульовим прямим обміном RIB, якщо це явно не ввімкнено політиками NAT DIA або обміну маршрутами, забезпечуючи криптографічну й маршрутизаційну ізоляцію відмов.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо два канали ISP одночасно анонсують `0.0.0.0/0` з однаковою адміністративною відстанню в VPN 0?',
          a: 'B1-B2: Маршрутизатор установлює обидва типові маршрути як шляхи однакової вартості, через що зворотний трафік може піти через неправильного ISP без належної обробки. Деталі Senior: Тунельні інтерфейси SD-WAN прив’язують сокети DTLS/IPsec до конкретних інтерфейсів джерела, але нетунельний трафік (DNS, NTP, TACACS+, неприв’язаний DIA) може хешуватися через ECMP між обома ISP і спричиняти відкидання uRPF вище за потоком. Архітектори або задають детерміновану AD/відстеження, або застосовують NAT overload, прив’язаний до вихідного інтерфейсу політикою.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли на майданчику варто застосовувати `last-resort-circuit` на транспорті LTE/5G у VPN 0?',
          a: 'B1-B2: Коли стільникові дані дорогі й мають переносити трафік лише за відмови всіх основних дротових каналів. Деталі Senior: `last-resort-circuit` зберігає TLOC LTE та керівні з’єднання адміністративно придатними, але не дає тунелям BFD площини даних споживати тарифікований трафік під час штатної роботи — активуючи сеанси оверлею лише тоді, коли основні транспорти без цього прапорця втрачають усі дійсні шляхи.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим VPN 0 відрізняється на попередній ОС vEdge від Cisco IOS-XE Catalyst SD-WAN (cEdge)?',
          a: 'B1-B2: vEdge показує VPN 0 як явний VRF із назвою `vpn 0`, тоді як cEdge зіставляє VPN 0 безпосередньо з глобальною таблицею маршрутизації маршрутизатора. Деталі Senior: На cEdge класичні команди IOS-XE (`show ip route`, `show ip cef`, `ping <ip>`) працюють усередині VPN 0 без ключового слова `vrf`, тоді як сервісні VPN зіставляються з `vrf definition <id>`. Нерозуміння цього змушує інженерів запускати `show ip route vrf 0`, що повертає помилку на IOS-XE.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Architektura transportowa VPN 0 — dwóch ISP, MPLS, LTE/5G i izolacja tras sieci bazowej',
      designBrief:
        'Zaprojektuj przewidywalną tablicę transportową VPN 0 na routerach brzegowych Catalyst 8000/ISR dla łączy dwóch ISP, MPLS i LTE/5G bez wycieku tras sieci bazowej i asymetrycznego wyjścia do kontrolerów.',
      overview:
        '**VPN 0** to globalna tablica routingu transportowego w Cisco Catalyst SD-WAN, w której rezydują fizyczne interfejsy WAN, interfejsy tunelowe, połączenia sterujące do kontrolerów (DTLS/TLS do vBond/vManage/vSmart) oraz punkty końcowe nakładki IPsec/GRE. W przeciwieństwie do klasycznych routerów, gdzie WAN i LAN dzielą domyślną tablicę routingu, VPN 0 jest ściśle odizolowany od usługowych VPN, dzięki czemu awarie BGP/ISP w sieci bazowej nigdy nie psują routingu nakładki, a prefiksy LAN nigdy nie wyciekają do publicznych łączy WAN.',
      keyConcepts: [
        {
          term: 'Jedna tablica transportowa z trasami domyślnymi na łącze',
          detail:
            'Na platformie cEdge (IOS-XE) VPN 0 odpowiada bezpośrednio globalnej tablicy routingu (GRT). Łącza dwóch ISP oraz MPLS kończą się tutaj z odrębnymi kolejnymi przeskokami; statyczne trasy domyślne lub trasy sieci bazowej eBGP/OSPF współistnieją bezpiecznie tylko wtedy, gdy są monitorowane obiektami IP SLA/track lub jawnymi route-mapami, aby uszkodzony ISP nie tworzył czarnej dziury dla sesji DTLS kontrolerów.'
        },
        {
          term: 'NAT DIA a czyste rozdzielenie transportu',
          detail:
            'Direct Internet Access (DIA) pozwala ruchowi z usługowych VPN wychodzić przez VPN 0 za pomocą wpisów kontrolowanego przecieku `ip nat route-dia`. Taki kontrolowany przeciek wstawia trasę domyślną wskazującą na `global` wewnątrz usługowego VRF, podczas gdy ruch powrotny korzysta ze stanowych tablic translacji NAT powiązanych z VPN 0 bez rozgłaszania tras RFC 1918 do ISP.'
        },
        {
          term: 'Zapas LTE/5G i semantyka łącza ostatniej szansy',
          detail:
            'Taryfowane łącza komórkowe należą do VPN 0 z jawnie wyższym dystansem administracyjnym na trasie domyślnej (np. AD 10 wobec AD 1 dla światłowodu) lub polityką `last-resort-circuit`, tak aby połączenia sterujące kontrolerów pozostawały gotowe, a ruch płaszczyzny danych nie zużywał płatnego transferu, dopóki nie zawiodą główne transporty.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przypięcie połączeń sterujących i ryzyko asymetrycznego powrotu',
          detail:
            'Każdy interfejs tunelowy WAN inicjuje gniazda DTLS/TLS z własnym adresem źródłowym IP. Jeśli dwaj ISP wstrzykują do VPN 0 trasy `0.0.0.0/0` o równym koszcie bez routingu opartego na adresie źródłowym (automatycznie obsługiwanego przez powiązanie interfejsu tunelowego SD-WAN), pakiety wychodzące dla ISP-A mogą opuścić router przez ISP-B i zostać odrzucone przez kontrole uRPF wyżej. Zawsze sprawdzaj, czy `show sdwan control local-properties` pokazuje oczekiwane źródłowe IP WAN oraz mapowania NAT.'
        },
        {
          title: 'Ograniczenie zakresu tras sieci bazowej MPLS',
          detail:
            'Na łączach MPLS unikaj przeciekania pełnych tras korporacyjnych VPN do VPN 0. VPN 0 potrzebuje osiągalności wyłącznie do zdalnych TLOC MPLS (adresów Loopback/WAN) i prywatnych punktów końcowych kontrolerów (jeśli kontrolery są osiągalne przez MPLS). Utrzymuj podsieci użytkowników firmowych wyłącznie wewnątrz usługowych VPN (1–511) rozgłaszanych przez OMP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zdalna modyfikacja tras domyślnych VPN 0, adresów IP interfejsów lub ustawień `tunnel-interface` może zerwać sesję DTLS/TLS do vManage i zablokować wypychanie szablonów. Przed zatwierdzeniem zmian w VPN 0 potwierdź istnienie dostępu pozapasmowego VPN 512 lub zapasowego łącza WAN ze zweryfikowanymi połączeniami sterującymi.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Polegaj na automatycznym **liczniku wycofania konfiguracji** Catalyst SD-WAN (domyślnie 5 minut po utracie łączności z vManage) oraz zrzutach bieżącej konfiguracji sprzed zmiany (`copy running-config flash:pre-vpn0-chg.cfg`). Jeśli wymagany jest test w CLI, zawsze używaj `commit confirmed 5` (vEdge) lub zaplanuj `reload in 10` na samodzielnych węzłach laboratoryjnych.'
        }
      ],
      cliTitles: [
        'Konfiguracja transportu VPN 0: dwóch ISP + MPLS + LTE (Simulated evidence)',
        'Weryfikacja tablicy tras VPN 0 i połączeń sterujących (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route` wyświetla główną trasę domyślną ISP przez `198.51.100.1` (AD 1), trasę zapasową/LTE przez `203.0.113.1` (AD 10) oraz zawężoną trasę sumaryczną transportu MPLS `10.250.0.0/16` przez `10.250.1.1`. `show sdwan control connections` pokazuje stan DTLS/TLS `up` przez oba interfejsy transportowe z zerowym przeciekiem adresów RFC 1918 usługowych VPN do tablicy globalnej.',
      troubleshooting: [
        {
          symptom: 'TLOC MPLS pozostaje w stanie `down` dla połączeń sterujących, mimo że ISP1 jest w stanie `up`',
          causes: [
            'Brak trasy sieci bazowej w VPN 0 do osiągnięcia prywatnych VIP kontrolerów lub vBond przez MPLS.',
            'Celowo ustawiono `max-control-connections 0` na interfejsie tunelowym MPLS bez potwierdzenia intencji projektowej nakładki.'
          ],
          resolution: [
            'Sprawdź, czy `ping <controller-ip> source GigabitEthernet0/0/1` działa w tablicy globalnej.',
            'Sprawdź `show sdwan running-config sdwan` pod kątem `max-control-connections` na Tunnel2; potwierdź, że tablica routingu MPLS zawiera trasy sumaryczne PE w kierunku kontrolerów DC/koncentratora.'
          ]
        },
        {
          symptom: 'Główne łącze światłowodowe ISP ulega degradacji (miękka awaria, łącze fizyczne pozostaje UP), a zapas LTE nie przejmuje ruchu sterującego',
          causes: [
            'Statyczna trasa domyślna nie ma śledzenia obiektów, utrzymując `198.51.100.1` w RIB mimo strat powyżej w sieci operatora.',
            'NAT DIA lub rozwiązywanie DNS są przypięte do niedziałającej ścieżki ISP1.'
          ],
          resolution: [
            'Połącz statyczne trasy domyślne z obiektami `ip sla` + `track` lub przejdź na sesję eBGP z ISP, w której operator wycofuje trasę domyślną przy awarii powyżej.',
            'Potwierdź, że interfejs LTE ma poprawny APN karty SIM, dzierżawę DHCP oraz że `allow-service` przepuszcza DNS/NTP/STUN zgodnie z wymaganiami.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja wielotransportowa VPN 0 i pierwszeństwo tras domyślnych',
        objectives: [
          'Skonfigurować interfejsy transportowe dwóch ISP oraz MPLS w VPN 0',
          'Zweryfikować ścisłe odseparowanie od usługowego VPN 10 przy jednoczesnym potwierdzeniu przypięcia wyjścia DTLS'
        ],
        steps: [
          'Skonfiguruj Gi0/0/0 (`198.51.100.2/30`, `biz-internet`), Gi0/0/1 (`10.250.1.2/30`, `mpls`) oraz Cellular0/2/0 (`lte`) w VPN 0.',
          'Zainstaluj główną trasę domyślną przez ISP1, pływającą trasę domyślną (AD 10) przez LTE oraz zawężoną trasę transportową `/16` przez MPLS.',
          'Zasymuluj utratę łączności powyżej ISP1 (zablokuj ruch na kolejnym węźle bez wyłączania Gi0/0/0) i obserwuj czas przełączenia DTLS oraz zachowanie RIB w VPN 0.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco Catalyst SD-WAN izoluje transporty WAN w VPN 0 zamiast współdzielić tablicę routingu z podsieciami LAN?',
          a: 'B1-B2: Utrzymywanie łączy WAN w VPN 0 zapobiega mieszaniu się problemów routingu ISP z wewnętrznymi sieciami biurowymi i chroni wewnętrzne adresy IP przed wyciekiem do internetu. Szczegóły Senior: VPN 0 (GRT na cEdge) przenosi wyłącznie osiągalność sieci bazowej, punkty końcowe TLOC i gniazda sterujące DTLS/TLS. Usługowe VPN działają w odizolowanych VRF bez bezpośredniej wymiany RIB, chyba że zostanie to jawnie włączone przez NAT DIA lub polityki przecieku tras, zapewniając kryptograficzną i routingową separację awarii.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli dwa łącza ISP jednocześnie rozgłaszają `0.0.0.0/0` z identycznym dystansem administracyjnym do VPN 0?',
          a: 'B1-B2: Router instaluje obie trasy domyślne jako ścieżki o równym koszcie, co może powodować wychodzenie ruchu powrotnego przez niewłaściwego ISP bez odpowiedniego sterowania. Szczegóły Senior: Interfejsy tunelowe SD-WAN wiążą gniazda DTLS/IPsec z określonymi interfejsami źródłowymi, ale ruch nietunelowy (DNS, NTP, TACACS+, nieprzypięty DIA) może być równoważony przez ECMP pomiędzy oboma ISP i powodować odrzucenia uRPF u operatora. Architekci przypisują deterministyczny AD/śledzenie lub stosują NAT overload powiązany polityką z interfejsem wyjściowym.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy w lokalizacji należy użyć `last-resort-circuit` dla transportu LTE/5G w VPN 0?',
          a: 'B1-B2: Gdy transfer komórkowy jest kosztowny i powinien przenosić ruch wyłącznie w razie awarii wszystkich podstawowych łączy przewodowych. Szczegóły Senior: `last-resort-circuit` utrzymuje TLOC LTE i połączenia sterujące w stanie gotowości administracyjnej, zapobiegając jednocześnie zużywaniu płatnych bajtów przez tunele BFD płaszczyzny danych podczas normalnej pracy — sesje nakładki są uruchamiane dopiero wtedy, gdy podstawowe transporty bez tej flagi utracą wszystkie poprawne ścieżki.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym różni się VPN 0 w starszym vEdge OS od Cisco IOS-XE Catalyst SD-WAN (cEdge)?',
          a: 'B1-B2: vEdge pokazuje VPN 0 jako jawny VRF o nazwie `vpn 0`, natomiast cEdge mapuje VPN 0 bezpośrednio na globalną tablicę routingu routera. Szczegóły Senior: Na cEdge klasyczne polecenia IOS-XE (`show ip route`, `show ip cef`, `ping <ip>`) działają w VPN 0 bez słowa kluczowego `vrf`, podczas gdy usługowe VPN odpowiadają `vrf definition <id>`. Niezrozumienie tej różnicy sprawia, że inżynierowie uruchamiają `show ip route vrf 0`, co na IOS-XE zwraca błąd.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 2. sdwan5d1-vpn-512-mgmt-oob
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-vpn-512-mgmt-oob',
    {
      title: 'Позасмугове керування VPN 512 — ізоляція, безпека VRF і контроль доступу',
      designBrief:
        'Спроєктуйте захищену архітектуру позасмугового керування VPN 512 (`Mgmt-intf`) граничними маршрутизаторами, яка гарантує аварійне відновлення через SSH/SNMP/NETCONF без передавання адміністративного трафіку через транспорт WAN площини даних.',
      overview:
        '**VPN 512** (`vrf definition Mgmt-intf` на cEdge) — це виділений VRF позасмугового керування (OOB) у Cisco Catalyst SD-WAN. Він ніколи не анонсується через OMP, ніколи не переносить оверлейні тунелі IPsec і існує виключно для ізоляції SSH, TACACS+, SNMP, syslog та доступу до відновлення через консольний сервер від VPN 0 і сервісних VPN. Неправильно налаштований типовий маршрут або ACL у VPN 512 може або заблокувати доступ черговим інженерам в аварії, або випадково створити несанкціонований обхідний шлях між мережами керування та мережами філій.',
      keyConcepts: [
        {
          term: 'Гарантія нульового анонсу в OMP',
          detail:
            'OMP принципово не приймає й не анонсує префікси VPN 512 крізь фабрику SD-WAN. Навіть якщо інженер створить надмірно широку політику перерозподілу OMP, `Mgmt-intf` залишається суворо локальним для пристрою.'
        },
        {
          term: 'Незалежність аварійного доступу від площини керування',
          detail:
            'Оскільки VPN 512 має власну таблицю маршрутизації та інтерфейс (зазвичай `GigabitEthernet0` на ISR/Catalyst 8300), адміністратори можуть підключитися через SSH до маршрутизатора для відновлення пошкодженого транспорту VPN 0 або невідповідності сертифіката, навіть коли всі керівні з’єднання vSmart/vManage недоступні.'
        },
        {
          term: 'Посилення захисту площини адміністрування (VTY/ACL/CoPP)',
          detail:
            'Прив’язуйте `access-class` на `line vty` суворо до підмереж бастіону/jump-хоста RFC 1918 із параметром `vrf-also`, вимикайте застарілі HTTP/Telnet і вмикайте лише SNMPv3 `priv` та SSHv2 на `Mgmt-intf`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Проєктування внутрішньосмугової проти позасмугової телеметрії',
          detail:
            'SNMP, syslog і NetFlow/IPFIX можуть виходити або через VPN 512 (переважний варіант у ЦОД і великих концентраторах із виділеними комутаторами OOB), або через сервісний VPN (типово на віддалених філіях без мереж OOB). Ніколи не розділяйте один протокол керування між обома VRF без детермінованої прив’язки інтерфейсу джерела (`ip tacacs source-interface`, `logging source-interface`).'
        },
        {
          title: 'Заборона витоку маршрутів між VRF',
          detail:
            'Ніколи не передавайте маршрути між `Mgmt-intf` (VPN 512) і VPN 0 чи сервісними VPN. Об’єднання позасмугового керування з корпоративною таблицею або таблицею WAN руйнує фізичну/логічну ізоляцію та перетворює скомпрометований ПК у філії на точку атаки проти інтерфейсів керування маршрутизатором.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Перед зміною IP-адрес `Mgmt-intf` або ACL для VTY переконайтеся в наявності активного консольного сервера (Opengear/Digi) або робочого керівного з’єднання vManage. Видалення `vrf-also` в ACL VTY чи типового маршруту OOB миттєво обриває аварійний SSH.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Використовуйте `configure replace flash:pre-mgmt.cfg` в IOS-XE (або таймер відкату конфігурації vManage) із паралельного консольного сеансу, якщо редагування ACL заблокує SSH.'
        }
      ],
      cliTitles: [
        'Посилення захисту VPN 512 Mgmt-intf та VTY (Simulated evidence)',
        'Перевірка VPN 512 і підтвердження відсутності в OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf Mgmt-intf` показує лише безпосередньо підключену мережу `10.255.12.0/24` і типовий маршрут через `10.255.12.1`. `show sdwan omp routes | include 10.255.12` повертає нуль записів, підтверджуючи сувору ізоляцію від оверлею SD-WAN.',
      troubleshooting: [
        {
          symptom: 'SSH до `GigabitEthernet0` (`10.255.12.20`) вичерпує час очікування з jump-хоста (`10.255.1.50`), хоча ping у локальній підмережі OOB працює',
          causes: [
            'Відсутнє ключове слово `vrf-also` в `access-class` на `line vty`, через що сеанси SSH із неглобального VRF тихо відкидаються.',
            'Відсутній зворотний статичний маршрут усередині `vrf Mgmt-intf`.'
          ],
          resolution: [
            'Додайте `vrf-also` до `access-class ACL-OOB-MGMT in vrf-also` та перевірте, що `ACL-OOB-MGMT` дозволяє `10.255.0.0/16`.',
            'Перевірте, що `show ip route vrf Mgmt-intf 10.255.1.50` розв’язується через шлюз OOB `10.255.12.1`.'
          ]
        },
        {
          symptom: 'Автентифікація TACACS+ не працює під час збою ISP у VPN 0, хоча інтерфейс OOB перебуває у стані UP',
          causes: [
            '`ip tacacs source-interface` прив’язаний до інтерфейсу сервісного VPN або VPN 0 замість `GigabitEthernet0` усередині `Mgmt-intf`.',
            'У визначенні групи серверів відсутній `vrf Mgmt-intf`.'
          ],
          resolution: [
            'Оновіть групу серверів AAA, указавши `ip vrf forwarding Mgmt-intf`, і прив’яжіть інтерфейс джерела до `GigabitEthernet0`, якщо TACACS+ доступний через OOB.',
            'Переконайтеся, що локальний аварійний обліковий запис (`aaa authentication login default group TACACS local`) налаштований і перевірений.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Тренування аварійного відновлення через захищений VPN 512',
        objectives: [
          'Налаштувати VRF `Mgmt-intf` із суворими ACL для VTY',
          'Перевірити, що відновлення через SSH працює за вимкнених каналів WAN у VPN 0'
        ],
        steps: [
          'Налаштуйте `GigabitEthernet0` у `Mgmt-intf` з адресою `10.255.12.20/24` та типовим маршрутом `10.255.12.1`.',
          'Застосуйте `ACL-OOB-MGMT` із `vrf-also` та без нього і спостерігайте за поведінкою SSH з `10.255.1.50`.',
          'Вимкніть інтерфейси WAN у VPN 0 і підтвердьте, що OOB SSH, опитування SNMPv3 і `show sdwan control connections` залишаються доступними.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи можуть маршрути VPN 512 колись анонсуватися крізь оверлей Cisco Catalyst SD-WAN через OMP?',
          a: 'B1-B2: Ні, VPN 512 є суворо локальним для пристрою для позасмугового керування і ніколи не передається через OMP. Деталі Senior: Хоча vManage може налаштовувати інтерфейси та статичні маршрути всередині VPN 512 через шаблони, демон SD-WAN примусово забезпечує архітектурне відокремлення — для VPN 512 не відбуваються ані прив’язка TLOC, ані інкапсуляція IPsec, ані приймання vRoutes в OMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інженери часто блокують собі доступ SSH на `Mgmt-intf` після застосування стандартного ACL для VTY?',
          a: 'B1-B2: Вони забувають ключове слово `vrf-also`, тому IOS-XE відхиляє сеанси SSH, що надходять усередині VRF. Деталі Senior: Типово `access-class <acl> in` на `line vty` дозволяє лише з’єднання, які входять через глобальну таблицю маршрутизації (VPN 0). Додавання `vrf-also` поширює перевірку ACL на такі VRF, як `Mgmt-intf`; його відсутність спричиняє негайне скидання TCP RST/відмову, навіть якщо IP дозволено в ACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо віддалена філія не має фізичної мережі OOB, як безпечно спроєктувати трафік керування?',
          a: 'B1-B2: Використовуйте виділений внутрішньосмуговий сервісний VPN керування (наприклад, VPN 99 або VPN 10) замість підключення VPN 512 до користувацьких портів. Деталі Senior: Передавайте SNMP/syslog/TACACS+ поверх шифрованого оверлею IPsec усередині обмеженого сервісного VPN керування під дією централізованої політики керування (hub-and-spoke лише до NOC/ЦОД), залишаючи `Mgmt-intf` виключно для локального підключення ноутбука техніка чи сервісного візка.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому полягає операційна небезпека підключення `GigabitEthernet0` (`Mgmt-intf`) до користувацького VLAN на комутаторі філії?',
          a: 'B1-B2: Це відкриває адміністративні інтерфейси маршрутизатора безпосередньо для недовірених користувацьких пристроїв у LAN. Деталі Senior: Якщо робоча станція користувача буде скомпрометована, вона отримає пряму суміжність L2/L3 до площини адміністрування маршрутизатора в обхід перевірки міжмережевого екрана та централізованих політик сегментації SD-WAN. Завжди розміщуйте `Mgmt-intf` на фізично відокремленому OOB-комутаторі або у виділеній зоні керування VRF на міжмережевому екрані.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Zarządzanie pozapasmowe VPN 512 — izolacja, bezpieczeństwo VRF i kontrola dostępu',
      designBrief:
        'Zaprojektuj bezpieczną architekturę pozapasmowego zarządzania VPN 512 (`Mgmt-intf`) routerami brzegowymi, gwarantującą awaryjne odzyskanie dostępu przez SSH/SNMP/NETCONF bez przenoszenia ruchu zarządzania na transport WAN płaszczyzny danych.',
      overview:
        '**VPN 512** (`vrf definition Mgmt-intf` na cEdge) to dedykowany VRF zarządzania pozapasmowego (OOB) w Cisco Catalyst SD-WAN. Nigdy nie jest rozgłaszany przez OMP, nigdy nie przenosi tuneli IPsec nakładki i istnieje wyłącznie w celu odizolowania dostępu SSH, TACACS+, SNMP, syslog oraz serwera konsolowego od VPN 0 i usługowych VPN. Błędnie skonfigurowana trasa domyślna lub ACL w VPN 512 może albo zablokować dostęp zespołom awaryjnym, albo przypadkowo utworzyć nieautoryzowane tylne przejście między sieciami zarządzania a sieciami oddziałów.',
      keyConcepts: [
        {
          term: 'Gwarancja zerowego rozgłaszania w OMP',
          detail:
            'OMP odmawia przyjmowania i rozgłaszania prefiksów VPN 512 w obrębie fabricu SD-WAN. Nawet jeśli inżynier utworzy agresywną politykę redystrybucji OMP, `Mgmt-intf` pozostaje ściśle lokalny dla urządzenia.'
        },
        {
          term: 'Niezależność dostępu awaryjnego od płaszczyzny sterowania',
          detail:
            'Ponieważ VPN 512 ma własną tablicę routingu oraz interfejs (zazwyczaj `GigabitEthernet0` na ISR/Catalyst 8300), administratorzy mogą połączyć się przez SSH z routerem, aby naprawić uszkodzony transport VPN 0 lub niezgodność certyfikatu, nawet gdy wszystkie połączenia sterujące vSmart/vManage nie działają.'
        },
        {
          term: 'Utwardzanie płaszczyzny zarządzania (VTY/ACL/CoPP)',
          detail:
            'Powiąż `access-class` na `line vty` ściśle z podsieciami hostów przesiadkowych/bastionowych RFC 1918 ze słowem kluczowym `vrf-also`, wyłącz starsze HTTP/Telnet i wymuś wyłącznie SNMPv3 `priv` oraz SSHv2 na `Mgmt-intf`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Projektowanie telemetrii pasmowej i pozapasmowej',
          detail:
            'SNMP, syslog oraz NetFlow/IPFIX mogą wychodzić przez VPN 512 (preferowane w DC i dużych koncentratorach z dedykowanymi przełącznikami OOB) albo przez usługowy VPN (częste w zdalnych oddziałach bez sieci OOB). Nigdy nie dziel jednego protokołu zarządzania między oba VRF bez deterministycznego wiązania interfejsu źródłowego (`ip tacacs source-interface`, `logging source-interface`).'
        },
        {
          title: 'Zakaz przecieku tras między VRF',
          detail:
            'Nigdy nie przenoś tras między `Mgmt-intf` (VPN 512) a VPN 0 lub usługowymi VPN. Łączenie zarządzania OOB z tablicą firmową lub WAN niszczy separację fizyczną/logiczną i zamienia przejęty komputer w oddziale w punkt wyjścia do ataku na interfejsy zarządzania routerem.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Przed zmianą adresów IP `Mgmt-intf` lub list ACL na VTY potwierdź dostępność aktywnego serwera konsolowego (Opengear/Digi) lub działającego połączenia sterującego vManage. Usunięcie `vrf-also` w listach ACL VTY lub usunięcie trasy domyślnej OOB natychmiast odcina awaryjny dostęp SSH.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Użyj polecenia `configure replace flash:pre-mgmt.cfg` w IOS-XE (lub licznika wycofania konfiguracji vManage) z równoległej sesji konsolowej, jeśli edycja ACL zablokuje SSH.'
        }
      ],
      cliTitles: [
        'Utwardzanie VPN 512 Mgmt-intf oraz VTY (Simulated evidence)',
        'Weryfikacja VPN 512 i potwierdzenie braku w OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route vrf Mgmt-intf` wyświetla wyłącznie bezpośrednio podłączoną sieć `10.255.12.0/24` oraz trasę domyślną przez `10.255.12.1`. `show sdwan omp routes | include 10.255.12` zwraca zero wpisów, dowodząc ścisłej izolacji od nakładki SD-WAN.',
      troubleshooting: [
        {
          symptom: 'SSH do `GigabitEthernet0` (`10.255.12.20`) przekracza limit czasu z hosta przesiadkowego (`10.255.1.50`), mimo że ping w lokalnej podsieci OOB działa',
          causes: [
            'Brak słowa kluczowego `vrf-also` w `access-class` na `line vty`, co po cichu odrzuca sesje SSH z VRF innego niż globalny.',
            'Brak powrotnej trasy statycznej wewnątrz `vrf Mgmt-intf`.'
          ],
          resolution: [
            'Dodaj `vrf-also` do `access-class ACL-OOB-MGMT in vrf-also` i sprawdź, czy `ACL-OOB-MGMT` zezwala na `10.255.0.0/16`.',
            'Zweryfikuj, czy `show ip route vrf Mgmt-intf 10.255.1.50` wskazuje bramę OOB `10.255.12.1`.'
          ]
        },
        {
          symptom: 'Uwierzytelnianie TACACS+ zawodzi podczas awarii ISP w VPN 0, mimo że interfejs OOB jest UP',
          causes: [
            '`ip tacacs source-interface` jest powiązany z interfejsem usługowego VPN lub VPN 0 zamiast z `GigabitEthernet0` w `Mgmt-intf`.',
            'Definicja grupy serwerów pomija `vrf Mgmt-intf`.'
          ],
          resolution: [
            'Zaktualizuj grupę serwerów AAA, dodając `ip vrf forwarding Mgmt-intf`, i powiąż interfejs źródłowy z `GigabitEthernet0`, jeśli TACACS+ jest osiągalny przez OOB.',
            'Upewnij się, że lokalne konto awaryjne (`aaa authentication login default group TACACS local`) jest skonfigurowane i przetestowane.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ćwiczenie awaryjnego odzyskiwania dostępu przez utwardzony VPN 512',
        objectives: [
          'Skonfigurować VRF `Mgmt-intf` ze ścisłymi listami ACL dla VTY',
          'Potwierdzić działanie odzyskiwania przez SSH przy wyłączonych łączach WAN w VPN 0'
        ],
        steps: [
          'Skonfiguruj `GigabitEthernet0` w `Mgmt-intf` z adresem `10.255.12.20/24` i trasą domyślną `10.255.12.1`.',
          'Zastosuj `ACL-OOB-MGMT` z `vrf-also` oraz bez niego i obserwuj zachowanie SSH z `10.255.1.50`.',
          'Wyłącz interfejsy WAN w VPN 0 i potwierdź, że OOB SSH, odpytywanie SNMPv3 oraz `show sdwan control connections` pozostają dostępne.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy trasy VPN 512 mogą kiedykolwiek zostać rozgłoszone w nakładce Cisco Catalyst SD-WAN przez OMP?',
          a: 'B1-B2: Nie, VPN 512 jest ściśle lokalny dla urządzenia na potrzeby zarządzania pozapasmowego i nigdy nie jest wysyłany przez OMP. Szczegóły Senior: Mimo że vManage może konfigurować interfejsy i trasy statyczne wewnątrz VPN 512 za pomocą szablonów, demon SD-WAN wymusza separację architektoniczną — dla VPN 512 nie zachodzi powiązanie z TLOC, enkapsulacja IPsec ani przyjmowanie tras vRoute do OMP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego inżynierowie często blokują sobie dostęp SSH na `Mgmt-intf` po zastosowaniu standardowej listy ACL na VTY?',
          a: 'B1-B2: Zapominają o słowie kluczowym `vrf-also`, przez co IOS-XE odrzuca sesje SSH przychodzące z wnętrza VRF. Szczegóły Senior: Domyślnie `access-class <acl> in` na `line vty` przepuszcza wyłącznie połączenia wchodzące przez globalną tablicę routingu (VPN 0). Dodanie `vrf-also` rozszerza sprawdzanie ACL na VRF takie jak `Mgmt-intf`; jego brak powoduje natychmiastowe odrzucenie/TCP RST, nawet jeśli IP jest dozwolony w ACL.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy zdalny oddział nie ma fizycznej sieci OOB, jak bezpiecznie zaprojektować ruch zarządzania?',
          a: 'B1-B2: Użyj dedykowanego pasmowego usługowego VPN zarządzania (np. VPN 99 lub VPN 10) zamiast wystawiania VPN 512 na porty użytkowników. Szczegóły Senior: Przesyłaj SNMP/syslog/TACACS+ przez szyfrowaną nakładkę IPsec wewnątrz ograniczonego usługowego VPN zarządzania wymuszonego centralną polityką sterowania (hub-and-spoke wyłącznie do NOC/DC), rezerwując `Mgmt-intf` wyłącznie dla lokalnego laptopa technika lub wózka serwisowego.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie zagrożenie operacyjne niesie podłączenie `GigabitEthernet0` (`Mgmt-intf`) do sieci VLAN użytkowników na przełączniku w oddziale?',
          a: 'B1-B2: Wystawia interfejsy administracyjne routera bezpośrednio na niezaufane urządzenia użytkowników w sieci LAN. Szczegóły Senior: Jeśli stacja robocza użytkownika zostanie przejęta, uzyskuje bezpośrednie sąsiedztwo L2/L3 z płaszczyzną zarządzania routera, omijając inspekcję zapory i centralne polityki segmentacji SD-WAN. Zawsze umieszczaj `Mgmt-intf` na fizycznie odseparowanym przełączniku OOB lub w dedykowanej strefie zarządzania VRF na zaporze.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 3. sdwan5d1-vpn-service-segmentation
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-vpn-service-segmentation',
    {
      title: 'Сервісні VPN (VPN 1–511/513–65527) — відповідність VRF і макросегментація корпоративних, OT, гостьових і голосових мереж',
      designBrief:
        'Спроєктуйте наскрізну макросегментацію корпоративних, OT/IoT, гостьових і голосових сервісних VPN із передбачуваними числовими ID, узгодженням RT/VRF із кампусними VN SD-Access та контрольованим включенням міжмережевих екранів ЦОД до ланцюжків сервісів.',
      overview:
        '**Сервісні VPN** (допустимі ID `1–511` і `513–65527`, за винятком зарезервованих `0` та `512`) забезпечують наскрізну макросегментацію віртуальної маршрутизації та пересилання (VRF) рівня L3 по всьому оверлею SD-WAN. Кожен маршрут OMP vRoute несе свій числовий VPN ID як мітку, що дозволяє маршрутизаторам підтримувати повністю ізольовані таблиці пересилання для корпоративної мережі (`VPN 10`), голосу (`VPN 20`), OT/виробництва (`VPN 30`) і гостьового доступу (`VPN 50`) поверх тих самих фізичних тунелів IPsec без покрокової конфігурації VRF-Lite на кожному вузлі.',
      keyConcepts: [
        {
          term: 'Збереження числових міток крізь оверлей',
          detail:
            'Пакети площини даних усередині тунелів IPsec/GRE переносять **мітку VPN**, виділену кожним вихідним маршрутизатором та анонсовану через OMP. На віддаленій філії маршрутизатор, що виконує декапсуляцію, перемикає пакет суворо у відповідний сервісний VRF — ніколи не звертаючись до VPN 0 або інших сервісних VRF.'
        },
        {
          term: 'Узгодження з кампусними VN та VRF у ЦОД',
          detail:
            'Корпоративним архітекторам варто вести **глобальний реєстр зіставлення VPN-ID-до-VN** (наприклад, SD-WAN VPN 10 ↔ SD-Access `CORP_VN` ↔ BGP VRF ЦОД `CORP-VRF` з узгодженими правилами RD/RT), щоб шаблони автоматизації та стики з міжмережевими екранами залишалися детермінованими.'
        },
        {
          term: 'Відсутність типової маршрутизації між VPN',
          detail:
            'Сервісні VPN не можуть обмінюватися трафіком напряму на маршрутизаторі cEdge. Між-VPN взаємодія (наприклад, доступ корпоративного користувача до історика OT) має бути навмисно прокладена через зовнішній міжмережевий екран (ланцюжки сервісів або міжмережевий екран у концентраторі ЦОД) чи через явний обмін маршрутами з інспекцією зонного міжмережевого екрана.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ізоляція гостьового VPN та патерн DIA',
          detail:
            'Уникайте пересилання гостьового інтернет-трафіку (`VPN 50`) назад до ЦОД, якщо цього не вимагає регуляторна інспекція. Натомість розмістіть гостьову мережу в ізольованому сервісному VPN із **типовим маршрутом, переданим у VPN 0 DIA**, а також фільтром OMP, який блокує обмін гостьовими маршрутами між майданчиками — перетворюючи філію на локальний вихід в інтернет без горизонтального переміщення схід–захід.'
        },
        {
          title: 'Обмеження масштабу VRF на платформах',
          detail:
            'Хоча протокол SD-WAN підтримує тисячі VPN ID, фізичні апаратні платформи (особливо старіші філіальні ISR 4000 / C8200 / C8300) мають суворі обмеження на кількість активних VRF, маршрутів OMP на VRF і записів FIB/TCAM. Тримайте корпоративні макросегменти компактними (зазвичай 4–16 базових VPN), а для відділів використовуйте мікросегментацію (SGT/ZBFW) всередині VPN замість створення окремого VPN для кожного підрозділу.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна ID сервісного VPN на робочому маршрутизаторі є **руйнівною операцією**: вона знищує VRF, обриває всі підключені SVI/підінтерфейси та вимагає повторного налаштування BGP/OSPF/DHCP. Вважайте розподіл VPN ID незмінною архітектурою після впровадження у виробництво.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Переносьте підмережі на новий ID сервісного VPN, створюючи новий VRF/підінтерфейс паралельно зі старим, перевіряючи анонсування OMP та стик із міжмережевим екраном ЦОД, а потім перемикаючи шлюз LAN/SVI у плановому вікні зі збереженням старого VPN неактивним на 24 години для відкату.'
        }
      ],
      cliTitles: [
        'Зіставлення кількох VRF сервісних VPN на cEdge (Simulated evidence)',
        'Перевірка ізоляції сервісних VPN в OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip vrf brief` відображає `10` та `30`, прив’язані до підінтерфейсів `.10` і `.30`. `show ip route vrf 10 10.30.10.0` повертає `% Network not in table`, підтверджуючи відсутність небажаного витоку між VPN.',
      troubleshooting: [
        {
          symptom: 'Корпоративні хости філії (`VPN 10`) досягають ЦОД у `VPN 10`, але хости OT (`VPN 30`) не мають жодного маршруту в `show sdwan omp routes vpn 30`',
          causes: [
            '`VPN 30` відсутній у списку `advertise` майданчика в `router omp` або централізована політика керування відкидає маршрути `vpn 30`.',
            'На маршрутизаторі-концентраторі ЦОД не визначено `vrf definition 30` і підінтерфейс стику з ядром ЦОД.'
          ],
          resolution: [
            'Перевірте, що `show sdwan running-config sdwan | section omp` містить анонсування маршрутів `vpn 30`.',
            'Перевірте `show omp routes vpn 30` на vSmart, щоб визначити, де відкидається маршрут: при експорті з філії, політикою vSmart чи при імпорті на концентраторі.'
          ]
        },
        {
          symptom: 'Гостьові користувачі у `VPN 50` на Філії A можуть пінгувати гостьових хостів на Філії B',
          causes: [
            'Для `VPN 50` увімкнена типова повнозв’язна топологія SD-WAN без централізованої політики керування, яка блокує прямий обмін гостьовими маршрутами між філіями.'
          ],
          resolution: [
            'Застосуйте централізовану політику керування зі збігом `vpn-list GUEST` та дією `action reject` для анонсування маршрутів між філіями, залишивши активним лише локальний вихід DIA.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Архітектурний план сегментації чотирьох VPN підприємства',
        objectives: [
          'Спроєктувати макросегментацію VPN 10/20/30/50 із різними топологіями',
          'Перевірити ізольовані таблиці RIB та локальний вихід Guest DIA'
        ],
        steps: [
          'Створіть VRF `10` (Corp, повнозв’язна мережа), `20` (Voice, повнозв’язна мережа), `30` (OT, hub-and-spoke через міжмережевий екран ЦОД) і `50` (Guest, лише локальний DIA).',
          'Переконайтеся, що `show ip route vrf 10` не містить жодного префікса `VPN 30` або `VPN 50`.',
          'Простежте пакет від `10.30.10.10` (OT філії) до `10.30.200.10` (OT ЦОД) та підтвердьте, що тунель SD-WAN переносить мітку VPN 30.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому підприємству не варто створювати понад 100 сервісних VPN — по одному на кожен відділ чи команду — у Cisco SD-WAN?',
          a: 'B1-B2: Занадто велика кількість VPN витрачає пам’ять маршрутизатора та ускладнює пошук несправностей. Деталі Senior: Кожен сервісний VPN примножує таблиці VRF, екземпляри протоколів маршрутизації, виділення міток OMP, підінтерфейси та стики з міжмережевими екранами ЦОД. Найкраща практика — використовувати макросегментацію (4–16 VPN за зонами довіри: Corp, OT, Voice, Guest, PCI), а деталізовані правила для відділів/користувачів реалізувати через мікросегментацію (SGT або Zone-Based Firewall).',
          difficulty: 'Senior'
        },
        {
          q: 'Як приймаючий граничний маршрутизатор дізнається, до якого сервісного VRF належить вхідний пакет IPsec?',
          a: 'B1-B2: Кожен пакет переносить мітку VPN, призначену маршрутизатором призначення та передану через OMP. Деталі Senior: Вихідний cEdge виділяє числову мітку для кожного сервісного VPN (видно в `show sdwan omp routes`) і анонсує її разом із кожним vRoute. Вхідний маршрутизатор додає цю мітку всередину інкапсуляції ESP/GRE; після розшифрування приймаючий маршрутизатор виконує прямий пошук відповідності мітки до VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо два пристрої перебувають у різних сервісних VPN (`VPN 10` і `VPN 30`), який найбезпечніший спосіб дозволити вибірковий трафік між ними?',
          a: 'B1-B2: Направити трафік через міжмережевий екран зі збереженням стану замість прямого з’єднання VPN на маршрутизаторах. Деталі Senior: Тримайте сервісні VPN ізольованими по всій WAN та інспектуйте між-VPN потоки на центральному міжмережевому екрані ЦОД (ланцюжок сервісів або стик на концентраторі) або через локальний ZBFW/обмін маршрутами лише тоді, коли локальний вихід із малою затримкою виправдовує операційну складність.',
          difficulty: 'Principal'
        },
        {
          q: 'Які VPN ID постійно зарезервовані й не можуть призначатися як сервісні VPN?',
          a: 'B1-B2: VPN 0 (транспорт) і VPN 512 (позасмугове керування). Деталі Senior: Допустимі ID сервісних VPN охоплюють `1–511` та `513–65527`. VPN 0 містить транспорти WAN базової мережі та сокети площини керування, тоді як VPN 512 призначений виключно для немаршрутизованого локального керування OOB (`Mgmt-intf`).',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Usługowe VPN (VPN 1–511/513–65527) — mapowanie VRF i makrosegmentacja sieci firmowych, OT, gościnnych i głosowych',
      designBrief:
        'Zaprojektuj kompleksową makrosegmentację firmowych, OT/IoT, gościnnych i głosowych VPN usługowych z przewidywalnymi liczbowymi ID, zgodnością RT/VRF z kampusowymi VN SD-Access i kontrolowanym włączaniem zapór DC do łańcuchów usług.',
      overview:
        '**Usługowe VPN** (poprawne ID `1–511` i `513–65527`, z wyłączeniem zarezerwowanych `0` i `512`) zapewniają kompleksową makrosegmentację wirtualnego routingu i przekazywania (VRF) warstwy L3 w całej nakładce SD-WAN. Każda trasa OMP vRoute przenosi swój liczbowy identyfikator VPN jako etykietę, co pozwala routerom utrzymywać całkowicie odizolowane tablice przekazywania dla sieci firmowej (`VPN 10`), głosowej (`VPN 20`), OT/produkcyjnej (`VPN 30`) oraz gościnnej (`VPN 50`) w tych samych fizycznych tunelach IPsec bez konfiguracji VRF-Lite skok po skoku.',
      keyConcepts: [
        {
          term: 'Zachowanie etykiet liczbowych w całej nakładce',
          detail:
            'Pakiety płaszczyzny danych wewnątrz tuneli IPsec/GRE przenoszą **etykietę VPN** przydzieloną przez każdy router wyjściowy i rozgłoszoną przez OMP. W zdalnym oddziale router dekapsulujący przełącza pakiet wyłącznie do pasującego usługowego VRF — nigdy nie odwołując się do VPN 0 ani innych usługowych VRF.'
        },
        {
          term: 'Spójność z kampusowymi VN i VRF w DC',
          detail:
            'Architekci korporacyjni powinni publikować **globalny rejestr mapowania VPN-ID-do-VN** (np. SD-WAN VPN 10 ↔ SD-Access `CORP_VN` ↔ BGP VRF w DC `CORP-VRF` ze spójnymi konwencjami RD/RT), aby szablony automatyzacji i styki z zaporami pozostały deterministyczne.'
        },
        {
          term: 'Brak domyślnego routingu między VPN',
          detail:
            'Usługowe VPN nie mogą komunikować się ze sobą bezpośrednio na routerze cEdge. Komunikacja między VPN (np. dostęp użytkownika firmowego do historyka OT) musi zostać celowo poprowadzona przez zewnętrzną zaporę (łańcuchy usług lub zapora w koncentratorze DC) albo przez jawny przeciek tras z inspekcją zapory strefowej.'
        }
      ],
      architectureDetails: [
        {
          title: 'Izolacja VPN dla gości i wzorzec DIA',
          detail:
            'Unikaj przesyłania ruchu internetowego gości (`VPN 50`) z powrotem do centrum danych, chyba że wymaga tego inspekcja regulacyjna. Zamiast tego umieść sieć gościnną w odizolowanym usługowym VPN z **trasą domyślną przekazaną do VPN 0 DIA** oraz filtrem OMP blokującym wymianę tras gościnnych między lokalizacjami — zamieniając oddział w lokalne wyjście do internetu bez ruchu poziomego wschód–zachód.'
        },
        {
          title: 'Limity skali VRF na platformach sprzętowych',
          detail:
            'Chociaż protokół SD-WAN obsługuje tysiące ID VPN, fizyczne platformy sprzętowe (szczególnie starsze routery oddziałowe ISR 4000 / C8200 / C8300) narzucają ścisłe limity aktywnych VRF, tras OMP na VRF i wpisów FIB/TCAM. Utrzymuj firmowe makrosegmenty zwarte (zwykle 4–16 podstawowych VPN) i stosuj mikrosegmentację (SGT/ZBFW) wewnątrz VPN zamiast tworzenia osobnego VPN dla każdego działu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana ID usługowego VPN na działającym routerze jest **operacją zakłócającą działanie**: usuwa VRF, zrywa wszystkie podpięte interfejsy SVI/podinterfejsy i wymusza ponowną konfigurację BGP/OSPF/DHCP. Traktuj przydział ID VPN jako niezmienną architekturę po wdrożeniu produkcyjnym.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Migruj podsieci do nowego ID usługowego VPN, przygotowując nowy VRF/podinterfejs równolegle ze starszym, weryfikując rozgłaszanie OMP i styk z zaporą DC, a następnie przełączając bramę LAN/SVI w oknie serwisowym z pozostawieniem starego VPN nieaktywnego przez 24 godziny na wypadek wycofania.'
        }
      ],
      cliTitles: [
        'Mapowanie wielu VRF usługowych VPN na cEdge (Simulated evidence)',
        'Weryfikacja izolacji usługowych VPN w OMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip vrf brief` wyświetla `10` i `30` powiązane z podinterfejsami `.10` oraz `.30`. `show ip route vrf 10 10.30.10.0` zwraca `% Network not in table`, potwierdzając brak niezamierzonego przecieku między VPN.',
      troubleshooting: [
        {
          symptom: 'Hosty firmowe w oddziale (`VPN 10`) osiągają DC w `VPN 10`, lecz hosty OT (`VPN 30`) nie mają żadnych tras w `show sdwan omp routes vpn 30`',
          causes: [
            '`VPN 30` nie znajduje się na liście `advertise` lokalizacji w `router omp` lub centralna polityka sterowania odrzuca trasy `vpn 30`.',
            'Router koncentratora DC nie ma zdefiniowanego `vrf definition 30` i podinterfejsu styku z rdzeniem DC.'
          ],
          resolution: [
            'Sprawdź, czy `show sdwan running-config sdwan | section omp` zawiera rozgłaszanie tras `vpn 30`.',
            'Sprawdź `show omp routes vpn 30` na vSmart, aby ustalić, czy trasa została odrzucona przy eksporcie z oddziału, przez politykę vSmart czy przy imporcie na koncentratorze.'
          ]
        },
        {
          symptom: 'Użytkownicy gościnni w `VPN 50` w Oddziale A mogą pingować hosty gościnne w Oddziale B',
          causes: [
            'Dla `VPN 50` włączono domyślną topologię pełnej siatki SD-WAN bez centralnej polityki sterowania blokującej bezpośrednią wymianę tras gościnnych między oddziałami.'
          ],
          resolution: [
            'Zastosuj centralną politykę sterowania dopasowującą `vpn-list GUEST` z akcją `action reject` dla rozgłaszania tras między oddziałami, pozostawiając aktywne wyłącznie lokalne wyjście DIA.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan segmentacji czterech VPN w przedsiębiorstwie',
        objectives: [
          'Zaprojektować makrosegmentację VPN 10/20/30/50 o odmiennych topologiach',
          'Zweryfikować odizolowane tablice RIB oraz lokalne wyjście Guest DIA'
        ],
        steps: [
          'Zdefiniuj VRF `10` (Corp, pełna siatka), `20` (Voice, pełna siatka), `30` (OT, hub-and-spoke przez zaporę DC) i `50` (Guest, wyłącznie lokalny DIA).',
          'Sprawdź, czy `show ip route vrf 10` nie zawiera żadnych prefiksów `VPN 30` ani `VPN 50`.',
          'Prześledź pakiet z `10.30.10.10` (OT oddziału) do `10.30.200.10` (OT w DC) i potwierdź, że tunel SD-WAN przenosi etykietę VPN 30.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przedsiębiorstwo nie powinno tworzyć ponad 100 usługowych VPN — po jednym dla każdego działu lub zespołu — w Cisco SD-WAN?',
          a: 'B1-B2: Zbyt wiele VPN marnuje pamięć routera i utrudnia diagnostykę. Szczegóły Senior: Każdy usługowy VPN mnoży tablice VRF, instancje protokołów routingu, przydziały etykiet OMP, podinterfejsy oraz styki na zaporach DC. Najlepszą praktyką jest makrosegmentacja (4–16 VPN według stref zaufania: Corp, OT, Voice, Guest, PCI) i obsługa szczegółowych reguł działów/użytkowników przez mikrosegmentację (SGT lub Zone-Based Firewall).',
          difficulty: 'Senior'
        },
        {
          q: 'Skąd odbierający router brzegowy wie, do którego usługowego VRF należy przychodzący pakiet IPsec?',
          a: 'B1-B2: Każdy pakiet przenosi etykietę VPN przydzieloną przez router docelowy i rozesłaną przez OMP. Szczegóły Senior: Wyjściowy cEdge przydziela etykietę liczbową dla każdego usługowego VPN (widoczną w `show sdwan omp routes`) i rozgłasza ją z każdą trasą vRoute. Router wejściowy umieszcza tę etykietę wewnątrz enkapsulacji ESP/GRE; po odszyfrowaniu router odbierający wykonuje bezpośrednie odwzorowanie etykiety na VRF.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli dwa urządzenia znajdują się w różnych usługowych VPN (`VPN 10` i `VPN 30`), jaki jest najbezpieczniejszy sposób dopuszczenia wybranego ruchu między nimi?',
          a: 'B1-B2: Skieruj ruch przez stanową zaporę zamiast pozwalać routerom bezpośrednio łączyć te VPN. Szczegóły Senior: Utrzymuj usługowe VPN odizolowane w całej sieci WAN i poddawaj przepływy między VPN inspekcji na centralnej zaporze DC (łańcuchowanie usług lub styk w koncentratorze) albo przez lokalny ZBFW/przeciek tras wyłącznie wtedy, gdy niskie opóźnienie lokalnego wyjścia uzasadnia złożoność operacyjną.',
          difficulty: 'Principal'
        },
        {
          q: 'Które identyfikatory VPN są na stałe zarezerwowane i nie mogą być przypisane jako usługowe VPN?',
          a: 'B1-B2: VPN 0 (transportowy) i VPN 512 (zarządzanie pozapasmowe). Szczegóły Senior: Poprawne identyfikatory usługowych VPN obejmują zakres `1–511` oraz `513–65527`. VPN 0 utrzymuje transporty WAN sieci bazowej i gniazda płaszczyzny sterowania, natomiast VPN 512 służy wyłącznie do nieroutowanego, lokalnego zarządzania OOB (`Mgmt-intf`).',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 4. sdwan5d1-vpn-tunnel-interface-opts
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-vpn-tunnel-interface-opts',
    {
      title: 'Безпека тунельного інтерфейсу — allow-service, Color, інкапсуляція та керівні прапорці',
      designBrief:
        'Захистіть тунельні інтерфейси WAN у SD-WAN, застосовуючи політики `allow-service` з мінімальними привілеями, явно задані режими інкапсуляції та однозначні обмеження керівних з’єднань проти несанкціонованого доступу до площин.',
      overview:
        'У секції `sdwan interface <name> tunnel-interface` **параметри тунельного інтерфейсу** працюють як вбудований апаратно прискорений міжмережевий екран площини керування на кожному каналі WAN. Такі прапорці, як `allow-service` (`dhcp`, `dns`, `icmp`, `ssh`, `snmp`, `netconf`, `ntp`, `stun`, `bgp`, `ospf`), визначають, які локальні сервіси доступні з недовіреної базової мережі, тоді як `encapsulation ipsec`, `color`, `max-control-connections` і `nat-refresh-interval` керують формуванням оверлейних сеансів.',
      keyConcepts: [
        {
          term: 'Неявна заборона сервісів на WAN',
          detail:
            'Типово на публічних кольорах (`biz-internet`, `public-internet`) небезпечні протоколи керування (`ssh`, `snmp`, `netconf`) **заборонені** з боку інтернету. Увімкнення `allow-service all` на публічному каналі ISP відкриває SSH/SNMP маршрутизатора безпосередньо для сканерів в інтернеті — це критичне порушення безпеки.'
        },
        {
          term: 'Залежності конкретних сервісів',
          detail:
            '`allow-service dhcp` потрібен на каналах ISP з адресацією через DHCP; `allow-service dns` дає змогу маршрутизатору розв’язувати FQDN vBond; `allow-service stun` використовується для виявлення публічних зіставлень NAT; `allow-service bgp` або `ospf` потрібний суворо на каналах MPLS/PE, де працюють протоколи маршрутизації базової мережі.'
        },
        {
          term: 'Запобіжники площини керування (`max-control-connections`)',
          detail:
            '`max-control-connections 0` запобігає побудові сеансів DTLS/TLS до vSmart/vManage конкретним транспортом (наприклад, ізольованим каналом MPLS або лімітованим резервом LTE), водночас дозволяючи формувати тунелі IPsec площини даних на основі інформації про контролери, отриманої через інший транспорт.'
        }
      ],
      architectureDetails: [
        {
          title: 'Типові налаштування публічних і приватних кольорів',
          detail:
            'На каналах `biz-internet` / `public-internet` обмежуйте `allow-service` суворо до `dhcp` (за потреби), `dns`, `icmp` (опційно для діагностики) та `stun`. Ніколи не вмикайте `sshd`, `netconf` або `snmp` на публічних транспортах; тримайте доступ керування всередині VPN 512 або приватного сервісного VPN.'
        },
        {
          title: 'Інкапсуляція тунелю та пріоритет',
          detail:
            'Виробничі мережі стандартизуються на `encapsulation ipsec` (типово AES-GCM-256). Уникайте `encapsulation gre`, якщо конкретна застаріла вимога не диктує нешифрований транспорт поверх приватного каналу MPLS — і враховуйте, що вага/пріоритет IPsec можуть впливати на вибір ECMP за наявності обох.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Вимкнення `allow-service dhcp` на інтерфейсі ISP з DHCP зупиняє поновлення оренди й відключає канал після закінчення таймера T1/T2. Вимкнення `allow-service bgp` на каналі MPLS з eBGP негайно розриває сусідство базової мережі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Застосовуйте посилення захисту `allow-service` через шаблони функцій vManage, щоб автоматичний 5-хвилинний відкат зв’язності скасував будь-яку зміну, яка випадково порушить DTLS/TLS або досяжність DHCP/BGP базової мережі.'
        }
      ],
      cliTitles: [
        'Захищений тунельний інтерфейс публічного ISP проти MPLS (Simulated evidence)',
        'Перевірка активних прапорців tunnel-interface (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Gi0/0/0` (`biz-internet`) дозволяє лише `dns` та `icmp` (усі протоколи адміністрування вимкнені), тоді як `Gi0/0/1` (`mpls restrict`) дозволяє `bgp` і встановлює `max-control-connections 0`, щоб жодні сеанси DTLS не проходили через приватний канал MPLS.',
      troubleshooting: [
        {
          symptom: 'Маршрутизатор філії зникає з мережі рівно через 12 годин після застосування шаблону посилення безпеки на кабельному/DHCP каналі ISP',
          causes: [
            'Шаблон вимкнув `allow-service dhcp`, заблокувавши одноадресні/широкомовні пакети поновлення оренди DHCP.'
          ],
          resolution: [
            'Повторно ввімкніть `allow-service dhcp` на тунельному інтерфейсі ISP; перевірте таймер оренди через `show dhcp lease`.'
          ]
        },
        {
          symptom: 'FQDN vBond не розв’язується після перезавантаження на маршрутизаторі із захищеним інтерфейсом `biz-internet`',
          causes: [
            '`allow-service dns` було вимкнено за відсутності іншого транспорту, здатного розв’язати FQDN vBond.'
          ],
          resolution: [
            'Повторно ввімкніть `allow-service dns` на інтернет-транспорті VPN 0 або налаштуйте резервний статичний IP, якщо DNS обмежено політикою.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит тунельного інтерфейсу за принципом мінімальних привілеїв',
        objectives: [
          'Перевірити прапорці `allow-service` на публічному інтерфейсі ISP проти MPLS',
          'Підтвердити недоступність `sshd` на публічній IP-адресі WAN'
        ],
        steps: [
          'Перегляньте `show sdwan running-config sdwan` і випишіть кожен дозволений протокол `allow-service` на Gi0/0/0.',
          'Спробуйте підключитися по SSH до `198.51.100.2` із зовнішнього тестового хоста й перевірте відкидання трафіку.',
          'Встановіть `max-control-connections 0` на MPLS (`Gi0/0/1`) та переконайтеся, що тунелі даних IPsec усе одно формуються через TLOC, анонсований поверх ISP1.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому `allow-service all` вважається критичною вразливістю на публічному інтерфейсі `biz-internet`?',
          a: 'B1-B2: Це відкриває сервіси керування, такі як SSH, SNMP і NETCONF, безпосередньо в публічний інтернет. Деталі Senior: `allow-service` на тунельному інтерфейсі працює як неявний міжмережевий екран WAN для пакетів local-in на cEdge. Увімкнення `all` вимикає цей захист, підставляючи демони керування під атаки перебором паролів та сканування CVE з недовірених вузлів інтернету.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо на каналі MPLS налаштовано `max-control-connections 0`, чи може цей канал усе одно переносити трафік IPsec площини даних?',
          a: 'B1-B2: Так, це зупиняє лише з’єднання з контролерами, а не тунелі даних користувачів. Деталі Senior: Маршрутизатор усе одно анонсує свій TLOC MPLS до vSmart через керівне з’єднання резервного ISP. Віддалені вузли дізнаються про цей TLOC MPLS через OMP і будують прямі тунелі даних IPsec/BFD поверх базової мережі MPLS — це корисно, коли контролери доступні лише через публічний інтернет.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `no allow-service all` іноді виглядає надлишковим поруч з окремими рядками `allow-service` у running-config cEdge?',
          a: 'B1-B2: IOS-XE виводить явні рядки `no allow-service <proto>` під `tunnel-interface`, щоб чинна політика була однозначною. Деталі Senior: Під час діагностики ніколи не покладайтеся на побіжний погляд на `allow-service all`; завжди перевіряйте повний блок або `show sdwan control local-properties`, щоб упевнитися в точних чинних прапорцях, оскільки конкретні винятки `no allow-service` мають пріоритет.',
          difficulty: 'Senior'
        },
        {
          q: 'Який протокол `allow-service` непомітно потрібен маршрутизаторам vEdge/cEdge за NAT оператора для виявлення своєї публічної IP-адреси?',
          a: 'B1-B2: `stun` (плюс `dns` для розв’язання імені вузла vBond). Деталі Senior: SD-WAN використовує механізми, подібні до STUN, у взаємодії з vBond під час підняття площини керування для виявлення зовнішніх зіставлень IP/порту NAT. Блокування `stun` або UDP 12346 порушує проходження NAT і не дає граничному вузлу анонсувати придатний публічний TLOC.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Bezpieczeństwo interfejsu tunelowego — allow-service, Color, enkapsulacja i flagi sterujące',
      designBrief:
        'Zabezpiecz interfejsy tunelowe WAN w SD-WAN, stosując polityki `allow-service` o minimalnych uprawnieniach, jawne tryby enkapsulacji i jednoznaczne ograniczenia połączeń sterujących przed nieuprawnionym dostępem do płaszczyzn.',
      overview:
        'W sekcji `sdwan interface <name> tunnel-interface` **opcje interfejsu tunelowego** działają jak wbudowana, sprzętowo akcelerowana zapora płaszczyzny sterowania na każdym łączu WAN. Flagi takie jak `allow-service` (`dhcp`, `dns`, `icmp`, `ssh`, `snmp`, `netconf`, `ntp`, `stun`, `bgp`, `ospf`) kontrolują, które lokalne usługi są osiągalne z niezaufanej sieci bazowej, natomiast `encapsulation ipsec`, `color`, `max-control-connections` oraz `nat-refresh-interval` regulują sposób tworzenia sesji nakładki.',
      keyConcepts: [
        {
          term: 'Domyślna blokada usług na WAN',
          detail:
            'Domyślnie na kolorach publicznych (`biz-internet`, `public-internet`) niebezpieczne protokoły zarządzania (`ssh`, `snmp`, `netconf`) są **zablokowane** od strony internetu. Włączenie `allow-service all` na publicznym łączu ISP wystawia SSH/SNMP routera bezpośrednio na skanery internetowe — co stanowi krytyczne zagrożenie bezpieczeństwa.'
        },
        {
          term: 'Zależności konkretnych usług',
          detail:
            '`allow-service dhcp` jest wymagane na łączach ISP z adresacją z DHCP; `allow-service dns` pozwala routerowi rozwiązać FQDN vBond; `allow-service stun` służy do wykrywania publicznych mapowań NAT; `allow-service bgp` lub `ospf` jest wymagane wyłącznie na łączach MPLS/PE obsługujących protokoły routingu sieci bazowej.'
        },
        {
          term: 'Zabezpieczenia płaszczyzny sterowania (`max-control-connections`)',
          detail:
            '`max-control-connections 0` powstrzymuje konkretny transport (np. odizolowane łącze MPLS lub taryfowany zapas LTE) przed budowaniem sesji DTLS/TLS do vSmart/vManage, jednocześnie pozwalając na tworzenie tuneli IPsec płaszczyzny danych z użyciem informacji o kontrolerach poznanych przez inny transport.'
        }
      ],
      architectureDetails: [
        {
          title: 'Domyślne ustawienia kolorów publicznych i prywatnych',
          detail:
            'Na łączach `biz-internet` / `public-internet` ogranicz `allow-service` wyłącznie do `dhcp` (jeśli potrzebne), `dns`, `icmp` (opcjonalnie do diagnostyki) oraz `stun`. Nigdy nie włączaj `sshd`, `netconf` ani `snmp` na transportach publicznych; utrzymuj dostęp zarządzania wewnątrz VPN 512 lub prywatnego usługowego VPN.'
        },
        {
          title: 'Enkapsulacja tunelu i preferencja',
          detail:
            'Sieci produkcyjne standaryzują `encapsulation ipsec` (domyślnie AES-GCM-256). Unikaj `encapsulation gre`, chyba że szczególny wymóg starszego systemu narzuca nieszyfrowany transport przez prywatne łącze MPLS — i pamiętaj, że waga/preferencja IPsec może wpływać na wybór ECMP, gdy istnieją oba.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Wyłączenie `allow-service dhcp` na interfejsie ISP korzystającym z DHCP zatrzymuje odnawianie dzierżawy i zrywa łącze po wygaśnięciu timerów T1/T2. Wyłączenie `allow-service bgp` na łączu MPLS z sesją eBGP natychmiast zrywa sąsiedztwo sieci bazowej.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Wypychaj utwardzanie `allow-service` przez szablony funkcji vManage, aby automatyczne 5-minutowe wycofanie przy utracie łączności cofnęło każdą zmianę, która przypadkowo przerwie DTLS/TLS lub osiągalność DHCP/BGP w sieci bazowej.'
        }
      ],
      cliTitles: [
        'Utwardzony interfejs tunelowy publicznego ISP a MPLS (Simulated evidence)',
        'Weryfikacja aktywnych flag tunnel-interface (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `Gi0/0/0` (`biz-internet`) zezwala wyłącznie na `dns` i `icmp` (wszystkie protokoły zarządzania wyłączone), podczas gdy `Gi0/0/1` (`mpls restrict`) zezwala na `bgp` i ustawia `max-control-connections 0`, dzięki czemu żadne sesje DTLS nie przechodzą przez prywatne łącze MPLS.',
      troubleshooting: [
        {
          symptom: 'Router oddziału traci łączność dokładnie 12 godzin po wdrożeniu szablonu utwardzającego na łączu kablowym/DHCP ISP',
          causes: [
            'Szablon wyłączył `allow-service dhcp`, blokując pakiety odnowienia dzierżawy DHCP (unicast/broadcast).'
          ],
          resolution: [
            'Ponownie włącz `allow-service dhcp` na interfejsie tunelowym ISP; zweryfikuj licznik dzierżawy poleceniem `show dhcp lease`.'
          ]
        },
        {
          symptom: 'FQDN vBond nie rozwiązuje się po restarcie na routerze z utwardzonym interfejsem `biz-internet`',
          causes: [
            '`allow-service dns` zostało wyłączone bez innego transportu zdolnego do rozwiązania FQDN vBond.'
          ],
          resolution: [
            'Ponownie włącz `allow-service dns` na transporcie internetowym VPN 0 lub skonfiguruj zapasowy statyczny adres IP, jeśli DNS jest ograniczony polityką.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt interfejsu tunelowego o minimalnych uprawnieniach',
        objectives: [
          'Przeprowadzić audyt flag `allow-service` na publicznym interfejsie ISP i na MPLS',
          'Potwierdzić niedostępność `sshd` na publicznym adresie IP WAN'
        ],
        steps: [
          'Przejrzyj `show sdwan running-config sdwan` i wypisz każdy dozwolony protokół `allow-service` na Gi0/0/0.',
          'Spróbuj nawiązać sesję SSH do `198.51.100.2` z zewnętrznego hosta testowego i zweryfikuj odrzucanie ruchu.',
          'Ustaw `max-control-connections 0` na MPLS (`Gi0/0/1`) i potwierdź, że tunele danych IPsec nadal powstają przez TLOC rozgłoszony przez ISP1.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego `allow-service all` jest uznawane za krytyczną podatność na publicznym interfejsie `biz-internet`?',
          a: 'B1-B2: Otwiera usługi zarządzania, takie jak SSH, SNMP i NETCONF, bezpośrednio na publiczny internet. Szczegóły Senior: `allow-service` na interfejsie tunelowym działa jak niejawna zapora WAN dla pakietów local-in na cEdge. Włączenie `all` wyłącza tę ochronę, wystawiając demony sterowania i zarządzania na ataki brute-force oraz skanowanie podatności CVE z niezaufanych hostów internetowych.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli na łączu MPLS skonfigurowano `max-control-connections 0`, czy to łącze nadal może przenosić ruch IPsec płaszczyzny danych?',
          a: 'B1-B2: Tak, zatrzymuje to wyłącznie połączenia z kontrolerami, a nie tunele danych użytkowników. Szczegóły Senior: Router nadal rozgłasza swój TLOC MPLS do vSmart przez połączenie sterujące zapasowego ISP. Zdalne routery poznają ten TLOC MPLS przez OMP i budują bezpośrednie tunele danych IPsec/BFD przez sieć bazową MPLS — co jest przydatne, gdy kontrolery są osiągalne tylko przez publiczny internet.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `no allow-service all` wygląda czasem na nadmiarowe obok pojedynczych wierszy `allow-service` w konfiguracji cEdge?',
          a: 'B1-B2: IOS-XE renderuje jawne wiersze `no allow-service <proto>` pod `tunnel-interface`, aby efektywna polityka była jednoznaczna. Szczegóły Senior: Podczas diagnostyki nigdy nie polegaj na pobieżnym spojrzeniu na `allow-service all`; zawsze sprawdzaj cały blok lub `show sdwan control local-properties`, aby zweryfikować dokładne aktywne flagi, ponieważ szczegółowe wykluczenia `no allow-service` mają pierwszeństwo.',
          difficulty: 'Senior'
        },
        {
          q: 'Który protokół `allow-service` jest po cichu wymagany dla routerów vEdge/cEdge za NAT operatora do wykrycia ich publicznego IP?',
          a: 'B1-B2: `stun` (plus `dns` do rozwiązania nazwy hosta vBond). Szczegóły Senior: SD-WAN używa mechanizmów zbliżonych do STUN wobec vBond podczas zestawiania płaszczyzny sterowania, aby wykryć zewnętrzne mapowania IP/portu NAT. Zablokowanie `stun` lub UDP 12346 psuje przechodzenie przez NAT i uniemożliwia routerowi brzegowemu rozgłoszenie użytecznego publicznego TLOC.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 5. sdwan5d1-tloc-anatomy-colors
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-tloc-anatomy-colors',
    {
      title: 'Структура TLOC (System IP, Color, інкапсуляція) — значення публічних і приватних кольорів для шляхів',
      designBrief:
        'Опануйте трійку ідентифікаторів Transport Locator (TLOC) і з’ясуйте, як значення публічних та приватних кольорів визначає вибір IP-адрес, проходження NAT і автоматичне створення повнозв’язної сітки тунелів у різнорідних WAN.',
      overview:
        '**TLOC (Transport Locator)** — це унікальний ідентифікатор наступного вузла для кінцевої точки оверлейного тунелю SD-WAN, визначений точною трійкою **`(System IP, Color, Encapsulation)`**. На відміну від традиційних IPsec VPN, де вузли жорстко прив’язані до статичних публічних IP-адрес, TLOC відокремлюють ідентичність оверлею від змінних IP провайдера — дозволяючи каналам із DHCP/NAT змінювати IP безшовно, поки OMP і надалі посилається на стабільну трійку.',
      keyConcepts: [
        {
          term: 'Ідентичність у вигляді трійки',
          detail:
            '`System IP` (унікальний ідентифікатор маршрутизатора, RFC 1918, ніколи не маршрутизується в базовій мережі), `Color` (логічна мітка транспорту, наприклад `biz-internet` або `mpls`) і `Encapsulation` (`ipsec` або `gre`). Зміна будь-якого одного елемента створює **окремий TLOC** і запускає нові сеанси OMP/BFD.'
        },
        {
          term: 'Публічні кольори проти приватних кольорів',
          detail:
            'Публічні кольори (`default`, `biz-internet`, `public-internet`, `3g`, `lte`, `blue`, `gold`, `green`, `red`, `silver`, `bronze`) очікують, що віддалені вузли звертатимуться до них через **публічну IP-адресу** (після NAT). Приватні кольори (`mpls`, `metro-ethernet`, `private1`–`private6`) очікують досяжності через **приватну IP-адресу** (до NAT) без припущень про проходження NAT.'
        },
        {
          term: 'Правила найменування кольорів і симетрія',
          detail:
            'Назви кольорів — це **глобально значущі** мітки площини керування, а не декоративні описи. Використання `mpls` на публічному широкосмуговому каналі змушує vSmart анонсувати приватну IP-адресу RFC 1918 іншим вузлам — що миттєво зриває встановлення інтернет-тунелів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Поведінка сітки для однакових і різних кольорів',
          detail:
            'Без прапорця `restrict` SD-WAN намагається побудувати **повнозв’язну сітку** між кожним досяжним публічним TLOC та кожним іншим публічним TLOC (наприклад, `biz-internet` ↔ `public-internet` ↔ `lte`), а також між кожним приватним TLOC та кожним іншим приватним TLOC. Розуміння цього типового розростання сітки критично важливе при розрахунку кількості сеансів BFD на концентраторах.'
        },
        {
          title: 'Багатство атрибутів TLOC',
          detail:
            'Окрім ключа-трійки, кожен маршрут TLOC в OMP анонсує метадані: Private IP/Port, Public IP/Port, Carrier (`default`, `carrier1`–`carrier8`), Preference, Weight, Site ID, Tag і параметри інкапсуляції (IPsec SPI, ключ шифрування/автентифікації, вікно захисту від повторів).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Зміна `system-ip` маршрутизатора або `color` інтерфейсу WAN спричиняє негайне **розірвання TLOC і повторну реєстрацію** на vSmart, що робить активні сеанси BFD недійсними й тимчасово перериває весь оверлейний трафік через цей транспорт. Ніколи не використовуйте одну й ту саму мітку кольору для непов’язаних типів провайдерів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Задокументуйте точну матрицю `(System IP, Color, Encapsulation)` перед міграцією. Залишайте старі призначення кольорів активними на одному каналі під час зміни другого каналу під захистом відкату vManage, щоб зберегти керівну зв’язність.'
        }
      ],
      cliTitles: [
        'Перевірка локальних і віддалених TLOC через OMP (Simulated evidence)',
        'Приклад конфігурації публічного та приватного кольору (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp tlocs detail` виводить `(10.255.0.11, biz-internet, ipsec)` з анонсуванням публічного IP `198.51.100.2` (статус `installed,C,R`) та `(10.255.0.11, mpls, ipsec)` з анонсуванням приватного IP `10.250.1.2` (статус `installed,C,R`).',
      troubleshooting: [
        {
          symptom: 'Канал широкосмугового DIA за NAT оператора показує BFD `down` до всіх інших майданчиків, хоча керівне з’єднання DTLS перебуває у стані `up`',
          causes: [
            'Інженер помилково налаштував **приватний колір** (наприклад, `private1` або `mpls`) на інтернет-каналі за NAT, через що вузли намагаються будувати IPsec до немаршрутизованого IP RFC 1918.'
          ],
          resolution: [
            'Змініть колір інтерфейсу на **публічний колір** (`biz-internet` або `public-internet`), щоб vSmart анонсував публічну IP-адресу після NAT, виявлену через vBond STUN.'
          ]
        },
        {
          symptom: 'OMP показує два конфліктні записи TLOC після заміни граничного маршрутизатора',
          causes: [
            'Старий і новий маршрутизатори короткий час одночасно використовували той самий `system-ip`, доки не сплив час очікування старих керівних сеансів.'
          ],
          resolution: [
            'Переконайтеся, що кожен граничний маршрутизатор має глобально унікальний `system-ip`; перевірте очищення застарілих керівних сеансів на vSmart через `show control connections`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Трійка TLOC і поведінка публічних/приватних кольорів',
        objectives: [
          'Спостерігати за атрибутами маршруту OMP TLOC для публічних і приватних кольорів',
          'Продемонструвати, як помилкова класифікація кольору руйнує формування тунелів'
        ],
        steps: [
          'Виконайте `show sdwan omp tlocs detail` на філії з двома WAN (`biz-internet` + `mpls`) і зафіксуйте Private IP та Public IP.',
          'Тимчасово змініть `biz-internet` на `private1` на лабораторному маршрутизаторі за NAT і подивіться в `show sdwan bfd sessions`, до якої IP-адреси намагаються підключитися віддалені вузли.',
          'Поверніть `biz-internet` та підтвердьте повернення BFD у стан `up`.'
        ]
      },
      interviewQA: [
        {
          q: 'Які три значення однозначно визначають TLOC у Cisco SD-WAN?',
          a: 'B1-B2: System IP, Color та Encapsulation. Деталі Senior: Разом `(System IP, Color, Encapsulation)` виступають як ключ наступного вузла в стилі BGP для OMP vRoutes. Зміна фізичного IP від ISP через DHCP не змінює ідентичність TLOC — через OMP оновлюються лише поля атрибутів TLOC.',
          difficulty: 'Senior'
        },
        {
          q: 'У чому полягає експлуатаційна різниця між публічним і приватним кольором у SD-WAN?',
          a: 'B1-B2: Публічні кольори використовують зовнішній IP після NAT для тунелів, тоді як приватні кольори використовують локальний приватний IP. Деталі Senior: Вузли, що звертаються до публічного кольору (`biz-internet`, `public-internet`, `lte`), надсилають пакети ESP/UDP на Public IP/Port, виявлений через STUN. Вузли, що звертаються до приватного кольору (`mpls`, `private1`–`private6`), адресують Private IP/Port напряму, припускаючи приватну L3-досяжність без NAT.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому `system-ip` ніколи не слід налаштовувати як IP-адресу інтерфейсу, яка має маршрутизуватися в базовій мережі?',
          a: 'B1-B2: Це суто логічний ідентифікатор маршрутизатора, подібний до Router ID в OSPF. Деталі Senior: Використання виділеного немаршрутизованого блоку RFC 1918 (наприклад, `10.255.0.0/16`) гарантує стабільність `system-ip` під час міграцій каналів, зміни операторів і перенумерації майданчиків, запобігаючи зайвому перестроюванню площини керування.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли два TLOC вважаються різними, навіть якщо вони розташовані на одному й тому самому маршрутизаторі та інтерфейсі WAN?',
          a: 'B1-B2: Якщо вони використовують різні інкапсуляції, наприклад IPsec і GRE. Деталі Senior: Хоча це трапляється рідко, налаштування подвійної інкапсуляції (`ipsec` і `gre`) на одному інтерфейсі створює дві трійки TLOC зі спільними System IP та Color, але різною Encapsulation — кожна має власний запис OMP і сеанс BFD.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Budowa TLOC (System IP, Color, enkapsulacja) — znaczenie publicznych i prywatnych kolorów dla tras',
      designBrief:
        'Poznaj trójkę identyfikatorów Transport Locator (TLOC) i ustal, jak znaczenie kolorów publicznych i prywatnych określa wybór adresów IP, przechodzenie przez NAT i automatyczne tworzenie pełnej siatki tuneli w niejednorodnych WAN.',
      overview:
        '**TLOC (Transport Locator)** to unikalny identyfikator kolejnego przeskoku dla punktu końcowego tunelu nakładki SD-WAN, zdefiniowany dokładną trójką **`(System IP, Color, Encapsulation)`**. W przeciwieństwie do tradycyjnych VPN IPsec, gdzie punkty końcowe są sztywno powiązane ze statycznymi publicznymi adresami IP, TLOC oddzielają tożsamość nakładki od zmiennych adresów IP operatorów — pozwalając łączom DHCP/NAT płynnie zmieniać adresy IP, podczas gdy OMP nadal odwołuje się do stabilnej trójki.',
      keyConcepts: [
        {
          term: 'Tożsamość w postaci trójki',
          detail:
            '`System IP` (unikalny identyfikator routera, RFC 1918, nigdy nieroutowany w sieci bazowej), `Color` (logiczna etykieta transportu, np. `biz-internet` lub `mpls`) oraz `Encapsulation` (`ipsec` lub `gre`). Zmiana któregokolwiek pojedynczego elementu tworzy **odrębny TLOC** i uruchamia nowe sesje OMP/BFD.'
        },
        {
          term: 'Kolory publiczne a kolory prywatne',
          detail:
            'Kolory publiczne (`default`, `biz-internet`, `public-internet`, `3g`, `lte`, `blue`, `gold`, `green`, `red`, `silver`, `bronze`) zakładają, że zdalne węzły osiągają je przez ich **publiczny adres IP** (po NAT). Kolory prywatne (`mpls`, `metro-ethernet`, `private1`–`private6`) zakładają osiągalność przez **prywatny adres IP** (przed NAT) bez założeń dotyczących przechodzenia przez NAT.'
        },
        {
          term: 'Zasady nazewnictwa kolorów i symetria',
          detail:
            'Nazwy kolorów to **globalnie znaczące** etykiety płaszczyzny sterowania, a nie ozdobne opisy. Użycie `mpls` na publicznym łączu szerokopasmowym nakazuje vSmart rozgłaszać prywatny adres RFC 1918 routera do innych węzłów — co natychmiast psuje nawiązywanie tuneli przez internet.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zachowanie siatki dla tych samych i różnych kolorów',
          detail:
            'Bez flagi `restrict` SD-WAN próbuje zbudować **pełną siatkę** między każdym osiągalnym publicznym TLOC a każdym innym publicznym TLOC (np. `biz-internet` ↔ `public-internet` ↔ `lte`) oraz między każdym prywatnym TLOC a każdym innym prywatnym TLOC. Zrozumienie tej domyślnej eksplozji siatki jest kluczowe przy wymiarowaniu sesji BFD na routerach koncentratorów.'
        },
        {
          title: 'Bogactwo atrybutów TLOC',
          detail:
            'Poza kluczem trójki każda trasa TLOC w OMP rozgłasza metadane: Private IP/Port, Public IP/Port, Carrier (`default`, `carrier1`–`carrier8`), Preference, Weight, Site ID, Tag oraz parametry enkapsulacji (IPsec SPI, klucz szyfrowania/uwierzytelniania, okno ochrony przed powtórzeniami).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zmiana `system-ip` routera lub `color` interfejsu WAN powoduje natychmiastowe **zerwanie TLOC i ponowną rejestrację** w vSmart, unieważniając aktywne sesje BFD i chwilowo zrywając cały ruch nakładki przez ten transport. Nigdy nie używaj tej samej etykiety koloru dla niepowiązanych typów operatorów.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Udokumentuj dokładną macierz `(System IP, Color, Encapsulation)` przed migracją. Utrzymuj stare przypisania kolorów aktywne na jednym łączu podczas zmiany drugiego łącza pod ochroną wycofania vManage, aby zachować łączność sterującą.'
        }
      ],
      cliTitles: [
        'Sprawdzanie lokalnych i zdalnych TLOC przez OMP (Simulated evidence)',
        'Przykładowa konfiguracja koloru publicznego i prywatnego (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan omp tlocs detail` wyświetla `(10.255.0.11, biz-internet, ipsec)` rozgłaszający publiczne IP `198.51.100.2` (status `installed,C,R`) oraz `(10.255.0.11, mpls, ipsec)` rozgłaszający prywatne IP `10.250.1.2` (status `installed,C,R`).',
      troubleshooting: [
        {
          symptom: 'Łącze szerokopasmowe DIA za NAT operatora pokazuje BFD `down` do wszystkich innych lokalizacji, mimo że sterowanie DTLS jest `up`',
          causes: [
            'Inżynier omyłkowo skonfigurował **kolor prywatny** (np. `private1` lub `mpls`) na łączu internetowym za NAT, przez co węzły próbują budować IPsec do nieroutowalnego IP RFC 1918.'
          ],
          resolution: [
            'Zmień kolor interfejsu na **kolor publiczny** (`biz-internet` lub `public-internet`), aby vSmart rozgłaszał publiczny adres IP po NAT wykryty przez vBond STUN.'
          ]
        },
        {
          symptom: 'OMP pokazuje dwa sprzeczne wpisy TLOC po wymianie routera brzegowego',
          causes: [
            'Stary i nowy router przez krótki czas używały tego samego `system-ip`, zanim wygasły stare sesje sterujące.'
          ],
          resolution: [
            'Upewnij się, że każdy router brzegowy ma globalnie unikalny `system-ip`; sprawdź wyczyszczenie nieaktualnych sesji sterujących na vSmart przez `show control connections`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Trójka TLOC i zachowanie kolorów publicznych/prywatnych',
        objectives: [
          'Zaobserwować atrybuty trasy OMP TLOC dla kolorów publicznych i prywatnych',
          'Pokazać, jak błędna klasyfikacja koloru psuje zestawianie tuneli'
        ],
        steps: [
          'Uruchom `show sdwan omp tlocs detail` w oddziale dual-WAN (`biz-internet` + `mpls`) i zanotuj Private IP oraz Public IP.',
          'Tymczasowo zmień `biz-internet` na `private1` na routerze laboratoryjnym za NAT i obserwuj w `show sdwan bfd sessions`, z jakim adresem IP próbują łączyć się zdalne węzły.',
          'Przywróć `biz-internet` i potwierdź powrót BFD do stanu `up`.'
        ]
      },
      interviewQA: [
        {
          q: 'Jakie trzy wartości jednoznacznie definiują TLOC w Cisco SD-WAN?',
          a: 'B1-B2: System IP, Color i Encapsulation. Szczegóły Senior: Łącznie `(System IP, Color, Encapsulation)` pełnią rolę klucza kolejnego przeskoku w stylu BGP dla tras OMP vRoute. Zmiana fizycznego adresu IP od ISP w DHCP nie zmienia tożsamości TLOC — przez OMP aktualizują się jedynie pola atrybutów TLOC.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest praktyczna różnica między kolorem publicznym a prywatnym w SD-WAN?',
          a: 'B1-B2: Kolory publiczne używają zewnętrznego adresu IP po NAT do tuneli, podczas gdy kolory prywatne używają lokalnego prywatnego adresu IP. Szczegóły Senior: Węzły komunikujące się z kolorem publicznym (`biz-internet`, `public-internet`, `lte`) wysyłają pakiety ESP/UDP na Public IP/Port wykryty przez STUN. Węzły łączące się z kolorem prywatnym (`mpls`, `private1`–`private6`) kierują ruch bezpośrednio na Private IP/Port, zakładając prywatną osiągalność L3 bez NAT.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego `system-ip` nigdy nie powinien być konfigurowany jako adres IP interfejsu wymagający routingu w sieci bazowej?',
          a: 'B1-B2: Jest to wyłącznie logiczny identyfikator routera, podobny do Router ID w OSPF. Szczegóły Senior: Użycie dedykowanego nieroutowanego bloku RFC 1918 (np. `10.255.0.0/16`) gwarantuje stabilność `system-ip` podczas migracji łączy, zmian operatorów i przenumerowania lokalizacji, zapobiegając zbędnym zawirowaniom w płaszczyźnie sterowania.',
          difficulty: 'Senior'
        },
        {
          q: 'Kiedy dwa TLOC są uznawane za odrębne, mimo że znajdują się na dokładnie tym samym routerze i interfejsie WAN?',
          a: 'B1-B2: Gdy używają różnych enkapsulacji, takich jak IPsec i GRE. Szczegóły Senior: Choć zdarza się to rzadko, skonfigurowanie podwójnej enkapsulacji (`ipsec` i `gre`) na jednym interfejsie tworzy dwie trójki TLOC współdzielące System IP i Color, lecz różniące się polem Encapsulation — każda ma własny wpis OMP i sesję BFD.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // 6. sdwan5d1-tloc-restrict-matrix
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-tloc-restrict-matrix',
    {
      title: 'Прапорець `restrict` кольору TLOC — запобігання сітці між транспортами й асиметричним обхідним шляхам',
      designBrief:
        'Точно застосуйте прапорець TLOC `restrict`, щоб усунути марні спроби BFD між різними кольорами, запобігти асиметричним тунельним обхідним шляхам від MPLS до ISP і зменшити кількість тунелів на концентраторі.',
      overview:
        'Типово маршрутизатор Cisco SD-WAN намагається побудувати тунелі IPsec/BFD від кожного **кольору** до кожного **іншого кольору**, анонсованого віддаленими вузлами. У реальних корпоративних WAN `mpls` не може маршрутизуватися напряму до `biz-internet` (якщо немає виділеного міжоператорського шлюзу). Застосування прапорця **`restrict`** вказує маршрутизатору: *«Будуй тунелі з використанням цього TLOC **лише** до віддалених TLOC із точно таким самим кольором».*',
      keyConcepts: [
        {
          term: 'Суворе поєднання однакових кольорів',
          detail:
            'Коли на граничному інтерфейсі налаштовано `color mpls restrict`, він намагається встановлювати сеанси BFD/IPsec **лише** з віддаленими TLOC `mpls` — і ніколи з `biz-internet`, `public-internet` або `lte`.'
        },
        {
          term: 'Типова поведінка без `restrict`',
          detail:
            'Без `restrict` маршрутизатор з `mpls` + `biz-internet` намагається побудувати **4 тунелі** до іншого майданчика з двома WAN (`mpls↔mpls`, `inet↔inet`, `mpls↔inet`, `inet↔mpls`). Половина з них негайно переходить у стан `down`, засмічуючи `show sdwan bfd sessions` і витрачаючи CPU площини керування на концентраторах із понад 1000 філій.'
        },
        {
          term: 'Винятки для шлюзів між приватними й публічними мережами',
          detail:
            '**Єдиний** випадок, коли варто свідомо не ставити `restrict` на приватному кольорі — це коли провайдер MPLS надає явну точку стику з інтернетом/хмарою або коли транспорт `private1` справді має спільну L3-досяжність із `private2`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Вплив на масштабування тунелів концентратора',
          detail:
            'За 500 філій із двома WAN, підключених до концентратора з двома WAN, відсутність `restrict` подвоює матрицю спроб BFD з 1000 очікуваних тунелів до 2000 (половина постійно `down`). Додавання `restrict` на `mpls` усуває зайві повтори узгодження SA і робить сповіщення NOC чіткішими.'
        },
        {
          title: 'Ризик асиметричної політики з `restrict`',
          detail:
            'Пам’ятайте, що `restrict` діє **двонаправлено за ефектом**: якщо Філія A має `color mpls restrict`, а Філія B не має `restrict` на `mpls`, Філія A відмовиться формувати тунелі `mpls↔biz-internet` із Філією B — це добре для детермінованості, але завжди налаштовуйте `restrict` узгоджено через спільні шаблони vManage.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не застосовуйте `restrict` наосліп до `biz-internet`, якщо віддалені філії використовують `public-internet` або `lte` як свій публічний колір! Це миттєво обриває **всі** між-ISP тунелі типу публічний-до-публічного (наприклад, `biz-internet ↔ public-internet` і `biz-internet ↔ lte`) та спричиняє негайний збій WAN.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед додаванням `restrict` до будь-якого кольору виконайте `show sdwan bfd sessions | include up` на вибірці концентраторів і філій, щоб переконатися, що жодні активні тунелі `up` між різними кольорами не покладаються на цей колір. Відкат виконується видаленням `restrict` у шаблоні `tunnel-interface`.'
        }
      ],
      cliTitles: [
        'Рекомендована конфігурація Color Restrict для двох WAN (Simulated evidence)',
        'Аудит тунелів BFD між різними кольорами (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd sessions` показує `mpls ↔ mpls` у стані `up` та `biz-internet ↔ biz-internet`/`lte` у стані `up`, без жодних постійно `down` записів `mpls ↔ biz-internet`, що засмічують таблицю.',
      troubleshooting: [
        {
          symptom: 'Після ввімкнення `restrict` на всіх каналах WAN резервні філії LTE більше не можуть досягти концентратора ЦОД (`biz-internet`)',
          causes: [
            'Інженер застосував `restrict` до `biz-internet` на концентраторі ЦОД, заблокувавши тунелі `biz-internet ↔ lte` та `biz-internet ↔ public-internet`.'
          ],
          resolution: [
            'Видаліть `restrict` із публічних інтернет-кольорів (`biz-internet`, `public-internet`, `lte`) на концентраторах і філіях; залишайте `restrict` суворо на ізольованих приватних кольорах, таких як `mpls`.'
          ]
        },
        {
          symptom: 'Дві приватні мережі MPLS від різних операторів (`mpls` і `private1`) навмисно з’єднані через операторський NNI, але тунелі не формуються',
          causes: [
            '`restrict` увімкнено і на `mpls`, і на `private1`, що вимагає точного збігу кольорів.'
          ],
          resolution: [
            'Або стандартизуйте обидва канали на однаковий колір, або приберіть `restrict` з обох боків, задокументувавши контракт маршрутизації NNI.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця поєднання кольорів і вплив `restrict`',
        objectives: [
          'Виміряти кількість сеансів BFD із `mpls restrict` і без нього',
          'Перевірити взаємну сітку публічних кольорів (`biz-internet` ↔ `lte`)'
        ],
        steps: [
          'Налаштуйте Філію A (`biz-internet`, `mpls`) і Філію B (`public-internet`, `mpls`) без `restrict` та порахуйте загальну кількість сеансів BFD і кількість у стані `up`.',
          'Додайте `restrict` до `mpls` на обох маршрутизаторах і спостерігайте, як зникають записи `down` між різними кольорами.',
          'Спробуйте додати `restrict` до `biz-internet` на Філії A, перевірте падіння `biz-internet ↔ public-internet`, а потім негайно поверніть назад.'
        ]
      },
      interviewQA: [
        {
          q: 'Який найпоширеніший виробничий збій спричиняє неправильне використання прапорця TLOC `restrict`?',
          a: 'B1-B2: Додавання `restrict` до `biz-internet`, коли інші майданчики використовують `public-internet` або `lte`. Деталі Senior: `restrict` вимагає точного рядкового збігу назви кольору. Публічні кольори зазвичай утворюють працездатну сітку між різними кольорами через інтернет; додавання `restrict` до `biz-internet` одночасно обриває кожен тунель до філій із `public-internet`, `default` та `lte`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому відсутність `restrict` на ізольованому інтерфейсі `mpls` шкодить масштабуванню концентратора, навіть якщо трафік усе одно ходить?',
          a: 'B1-B2: Маршрутизатори постійно намагаються побудувати неможливі тунелі між `mpls` і інтернет-каналами, витрачаючи пам’ять і засмічуючи журнали. Деталі Senior: Без `restrict` кожен маршрутизатор безперервно ініціює узгодження IPsec `mpls ↔ biz-internet`, генеруючи невдалі записи BFD, шумні трапи SNMP і зайве навантаження на площину керування/CPU на великому масштабі.',
          difficulty: 'Senior'
        },
        {
          q: 'Якщо дві філії мають `private1` і `private2` поверх єдиної спільної корпоративної WAN, які є два коректні варіанти?',
          a: 'B1-B2: Або назвати їх однаковим кольором, або залишити `restrict` вимкненим, щоб вони могли з’єднуватися. Деталі Senior: Використання різних кольорів *без* `restrict` дає змогу будувати тунелі між різними кольорами за наявності L3-досяжності, зберігаючи гранулярність кольорів для політик AAR (наприклад, надаючи перевагу `private1` для голосу та `private2` для масових даних).',
          difficulty: 'Principal'
        },
        {
          q: 'Чи зупиняє `restrict` з одного боку побудову тунелю, навіть якщо віддалений вузол не має `restrict`?',
          a: 'B1-B2: Так, обидва боки мають погоджуватися на створення тунелю між різними кольорами. Деталі Senior: Якщо Майданчик A встановлює `mpls restrict`, Майданчик A не буде ані ініціювати, ані приймати узгодження тунелів від іншого кольору з Майданчика B, забезпечуючи детерміноване застосування правила.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Flaga `restrict` koloru TLOC — zapobieganie siatce między transportami i asymetrycznym objazdom',
      designBrief:
        'Precyzyjnie zastosuj flagę TLOC `restrict`, aby wyeliminować bezcelowe próby BFD między kolorami, zapobiec asymetrycznym objazdom tunelowymi trasami z MPLS do ISP i zmniejszyć liczbę tuneli na koncentratorze.',
      overview:
        'Domyślnie router Cisco SD-WAN próbuje budować tunele IPsec/BFD z każdego **koloru** do każdego **innego koloru** rozgłaszanego przez zdalne węzły. W rzeczywistych korporacyjnych sieciach WAN `mpls` nie ma bezpośredniego routingu do `biz-internet` (chyba że istnieje dedykowana brama międzyoperatorska). Zastosowanie flagi **`restrict`** instruuje router: *„Buduj tunele z użyciem tego TLOC **wyłącznie** do zdalnych TLOC o dokładnie tym samym kolorze.”*',
      keyConcepts: [
        {
          term: 'Ścisłe parowanie tego samego koloru',
          detail:
            'Gdy na interfejsie brzegowym skonfigurowano `color mpls restrict`, nawiązuje on sesje BFD/IPsec **wyłącznie** ze zdalnymi TLOC `mpls` — nigdy z `biz-internet`, `public-internet` ani `lte`.'
        },
        {
          term: 'Domyślne zachowanie bez `restrict`',
          detail:
            'Bez `restrict` router z `mpls` + `biz-internet` próbuje zbudować **4 tunele** do innej lokalizacji dual-WAN (`mpls↔mpls`, `inet↔inet`, `mpls↔inet`, `inet↔mpls`). Połowa z nich natychmiast przechodzi w stan `down`, zaśmiecając `show sdwan bfd sessions` i zużywając CPU płaszczyzny sterowania na koncentratorach z ponad 1000 oddziałów.'
        },
        {
          term: 'Wyjątki bram między sieciami prywatnymi i publicznymi',
          detail:
            '**Jedyny** przypadek, w którym świadomie pomijasz `restrict` na kolorze prywatnym, występuje wtedy, gdy operator MPLS oferuje jawny styk z internetem/chmurą lub gdy transport `private1` rzeczywiście współdzieli osiągalność L3 z `private2`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wpływ na skalowanie tuneli koncentratora',
          detail:
            'Przy 500 oddziałach dual-WAN łączących się z koncentratorem dual-WAN pominięcie `restrict` podwaja macierz prób BFD z 1000 oczekiwanych tuneli do 2000 (połowa trwale `down`). Zastosowanie `restrict` na `mpls` ogranicza zbędne próby negocjacji SA i porządkuje alerty NOC.'
        },
        {
          title: 'Ryzyko asymetrycznej polityki przy `restrict`',
          detail:
            'Pamiętaj, że `restrict` działa **dwukierunkowo w skutkach**: jeśli Oddział A ma `color mpls restrict`, a Oddział B nie ma `restrict` na `mpls`, Oddział A odmówi zestawienia tuneli `mpls↔biz-internet` z Oddziałem B — co sprzyja determinizmowi, ale zawsze konfiguruj `restrict` spójnie poprzez wspólne szablony vManage.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie stosuj `restrict` na ślepo do `biz-internet`, jeśli zdalne oddziały używają `public-internet` lub `lte` jako swojego koloru publicznego! Takie działanie natychmiast zrywa **wszystkie** tunele publiczny-do-publicznego między różnymi ISP (np. `biz-internet ↔ public-internet` oraz `biz-internet ↔ lte`) i powoduje natychmiastową awarię WAN.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed dodaniem `restrict` do dowolnego koloru uruchom `show sdwan bfd sessions | include up` na próbce koncentratorów i oddziałów, aby potwierdzić, że żadne aktualnie aktywne (`up`) tunele międzykolorowe nie polegają na tym kolorze. Wycofanie polega na usunięciu `restrict` w szablonie `tunnel-interface`.'
        }
      ],
      cliTitles: [
        'Zalecana konfiguracja Color Restrict dla dual-WAN (Simulated evidence)',
        'Audyt tuneli BFD między różnymi kolorami (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd sessions` pokazuje `mpls ↔ mpls` w stanie `up` oraz `biz-internet ↔ biz-internet`/`lte` w stanie `up`, bez żadnych stale `down` wpisów `mpls ↔ biz-internet` zaśmiecających tablicę.',
      troubleshooting: [
        {
          symptom: 'Po włączeniu `restrict` na wszystkich łączach WAN zapasowe oddziały LTE nie mogą już osiągnąć koncentratora DC (`biz-internet`)',
          causes: [
            'Inżynier zastosował `restrict` do `biz-internet` na koncentratorze DC, blokując tunele `biz-internet ↔ lte` i `biz-internet ↔ public-internet`.'
          ],
          resolution: [
            'Usuń `restrict` z publicznych kolorów internetowych (`biz-internet`, `public-internet`, `lte`) na koncentratorach i oddziałach; pozostaw `restrict` wyłącznie na odizolowanych kolorach prywatnych takich jak `mpls`.'
          ]
        },
        {
          symptom: 'Dwie prywatne sieci MPLS różnych operatorów (`mpls` i `private1`) są celowo połączone przez NNI operatora, lecz tunele nie chcą się zestawić',
          causes: [
            '`restrict` jest włączone zarówno na `mpls`, jak i na `private1`, wymuszając dokładne dopasowanie koloru.'
          ],
          resolution: [
            'Ujednolić oba łącza do tego samego koloru lub usuń `restrict` po obu stronach, dokumentując kontrakt routingu NNI.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz parowania kolorów i wpływ `restrict`',
        objectives: [
          'Zmierzyć liczbę sesji BFD z `mpls restrict` i bez niego',
          'Zweryfikować krzyżową siatkę kolorów publicznych (`biz-internet` ↔ `lte`)'
        ],
        steps: [
          'Skonfiguruj Oddział A (`biz-internet`, `mpls`) oraz Oddział B (`public-internet`, `mpls`) bez `restrict` i policz łączną liczbę sesji BFD oraz sesje `up`.',
          'Dodaj `restrict` do `mpls` na obu routerach i obserwuj znikanie wpisów `down` między różnymi kolorami.',
          'Przetestuj dodanie `restrict` do `biz-internet` w Oddziale A, potwierdź zerwanie `biz-internet ↔ public-internet`, a następnie natychmiast wycofaj zmianę.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest najczęstsza awaria produkcyjna wywołana błędnym użyciem flagi TLOC `restrict`?',
          a: 'B1-B2: Ustawienie `restrict` na `biz-internet`, gdy inne lokalizacje korzystają z `public-internet` lub `lte`. Szczegóły Senior: `restrict` wymusza dokładne dopasowanie ciągu nazwy koloru. Kolory publiczne standardowo tworzą zdrową siatkę międzykolorową w internecie; dodanie `restrict` do `biz-internet` zrywa jednocześnie każdy tunel do oddziałów z `public-internet`, `default` oraz `lte`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pozostawienie wyłączonego `restrict` na odizolowanym interfejsie `mpls` szkodzi skalowalności koncentratora, nawet jeśli ruch nadal płynie?',
          a: 'B1-B2: Routery stale próbują budować niemożliwe tunele między `mpls` a łączami internetowymi, marnując pamięć i zasypując logi. Szczegóły Senior: Bez `restrict` każdy router nieustannie ponawia negocjacje IPsec `mpls ↔ biz-internet`, generując nieudane wpisy BFD, hałaśliwe pułapki SNMP oraz zbędne obciążenie płaszczyzny sterowania/CPU w dużej skali.',
          difficulty: 'Senior'
        },
        {
          q: 'Jeśli dwa oddziały mają `private1` i `private2` w ramach jednej wspólnej korporacyjnej sieci WAN, jakie są dwie poprawne opcje?',
          a: 'B1-B2: Albo nazwać je tym samym kolorem, albo wyłączyć `restrict`, aby mogły tworzyć siatkę. Szczegóły Senior: Użycie odrębnych kolorów *bez* `restrict` umożliwia budowę tuneli międzykolorowych przy istniejącej osiągalności L3, zachowując ziarnistość kolorów dla polityk AAR (np. preferowanie `private1` dla głosu i `private2` dla ruchu masowego).',
          difficulty: 'Principal'
        },
        {
          q: 'Czy `restrict` po jednej stronie zatrzymuje tunel, nawet jeśli zdalny węzeł nie ma `restrict`?',
          a: 'B1-B2: Tak, obie strony muszą zezwalać na utworzenie tunelu między różnymi kolorami. Szczegóły Senior: Jeśli Lokalizacja A ustawia `mpls restrict`, Lokalizacja A nie zainicjuje ani nie zaakceptuje negocjacji tunelu z innego koloru z Lokalizacji B, gwarantując deterministyczne egzekwowanie.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 7. sdwan5d1-tloc-extension-l2-l3
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-tloc-extension-l2-l3',
    {
      title: 'TLOC Extension (L2 / L3 GRE) — резервування філії в режимі Active/Active із двома маршрутизаторами',
      designBrief:
        'Усуньте обмеження доступу лише до одного ISP у філіях HA з двома маршрутизаторами за допомогою TLOC Extension рівнів L2 і L3, щоб обидва граничні маршрутизатори підтримували незалежні тунелі BFD/IPsec через обидва канали WAN.',
      overview:
        'У класичній філії HA з двома маршрутизаторами Маршрутизатор 1 термінує `ISP-1` (`biz-internet`), а Маршрутизатор 2 — `MPLS`. Без **TLOC Extension** Маршрутизатор 1 не бачить відмов MPLS і втрачає резервування у разі падіння ISP-1, поки трафік LAN усе ще спрямований на Маршрутизатор 1 (що змушує перемикати сервісний бік). **TLOC Extension** прокидає через міст або маршрутизує транспорт WAN через міжмаршрутизаторний лінк, щоб Маршрутизатор 1 міг побудувати власний тунель `mpls` через Маршрутизатор 2, а Маршрутизатор 2 — власний тунель `biz-internet` через Маршрутизатор 1.',
      keyConcepts: [
        {
          term: 'L2 TLOC Extension',
          detail:
            'Обидва інтерфейси розширення перебувають в одній підмережі — або напряму, або через комутатор рівня 2. Приватний міжмаршрутизаторний VLAN може переносити це розширення. Адресація провайдера та потреба в source NAT — це окремі питання.'
        },
        {
          term: 'L3 TLOC Extension',
          detail:
            'Маршрутизований стрибок розділяє кінцеві точки розширення в різних підмережах. Проєкт Cisco використовує GRE між маршрутизаторами IOS XE SD-WAN. Перевірте досяжність кінцевих точок і фактичний MTU. Посібник IOS XE 17.x виключає IPv6 для цього сценарію L3.'
        },
        {
          term: 'Відсутність штрафу сервісного транзиту для оверлею',
          detail:
            'Оскільки кожен маршрутизатор термінує обидва транспорти як власні локальні TLOC, **AAR і перемикання на рівні тунелю** працюють локально на активному маршрутизаторі ще до виникнення потреби в перемиканні VRRP/OMP на боці сервісів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Смуга пропускання ISP і ризик перепідписки',
          detail:
            'Під час відмови основного лінка міжмаршрутизаторне з’єднання переносить **подвійний** обсяг трафіку (маршрутизатор A → маршрутизатор B → WAN). Закладайте пропускну здатність лінка TLOC-extension щонайменше рівною сукупній пропускній здатності WAN (зазвичай 10G SFP+ між Catalyst 8300) із належним MTU (+100 байт запасу на IPsec + накладні витрати розширення).'
        },
        {
          title: 'Зворотний шлях',
          detail:
            'Простежте адресу джерела, яку бачить мережа вище за потоком. У цьому прикладі зі суміжністю L2 ISP не має зворотного маршруту для приватної підмережі розширення. Перевірте трансляцію джерела на R1 та зворотне зіставлення. Натомість маршрутизований приватний транспорт потребує двонаправленої досяжності. NAT не визначає тип розширення.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не підключайте інтерфейс TLOC-extension через користувацький комутатор філії без виділеного ізольованого VLAN/транка. Помилкове розміщення розширеного лінка VPN 0 у VLAN сервісного VPN створює катастрофічний обхідний маршрут між користувацькими LAN та публічним ISP.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перед пілотом збережіть ревізії обох пристроїв і перевірте доступ OOB. Зупиніться, якщо базовий нативний шлях нездоровий. Розвантажте розширений шлях, відновіть ревізію граничного вузла-позичальника, перевірте нативний BFD і сервісний трафік, а потім відновіть ревізію вузла, що розширює канал. Порівняйте маршрути, трансляції та двонаправлені транзакції з базовою лінією. Явно перевірте стан сеансів, оскільки розширені керівні з’єднання можуть зберігатися.'
        }
      ],
      cliTitles: [
        'L2 TLOC Extension на маршрутизаторі-власнику (R1) (Simulated evidence)',
        'L2 TLOC Extension на маршрутизаторі-позичальнику (R2) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd sessions` на R2 показує **два** тунелі у стані `up`: нативний `mpls` та розширений `biz-internet` із джерелом `172.16.100.2` (трансльований NAT у `198.51.100.2` на R1).',
      troubleshooting: [
        {
          symptom: 'Розширений тунель `biz-internet` на R2 залишається `down`, хоча R2 пінгує інтерфейс `172.16.100.1` маршрутизатора R1',
          causes: [
            'Відсутній `ip nat inside source` на R1, коли ISP1 маршрутизує лише `198.51.100.2/32`, відкидаючи пакети RFC 1918 із джерелом `172.16.100.2`.',
            'Відсутня прив’язка `tloc-extension GigabitEthernet0/0/0` на R1.'
          ],
          resolution: [
            'Перевірте, що `show ip nat translations` на R1 показує активні трансляції UDP 12346 для `172.16.100.2`.',
            'Підтвердьте, що `sdwan interface GigabitEthernet0/0/3.100` на R1 прив’язує `tloc-extension` до активного інтерфейсу WAN.'
          ]
        },
        {
          symptom: 'Трафік TCP зависає через розширений лінк, тоді як ICMP-пінги проходять',
          causes: [
            'Невідповідність MTU на міжмаршрутизаторному лінку dot1Q, що переносить IPsec + накладні витрати GRE/підінтерфейсу.'
          ],
          resolution: [
            'Встановіть фізичний MTU на міжмаршрутизаторних транкових портах рівним `9000` (або щонайменше `1600+`) і застосуйте узгоджене обмеження TCP MSS на тунельних інтерфейсах.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перемикання при відмові на двох маршрутизаторах із L2 TLOC Extension',
        objectives: [
          'Побудувати двонаправлений L2 TLOC Extension між R1 (ISP1) та R2 (MPLS)',
          'Перевірити живучість тунелів активного маршрутизатора при відмові ISP1'
        ],
        steps: [
          'Налаштуйте `/30` VLAN 100 (`172.16.100.0/30`) для розширення ISP1 R1→R2 і `/30` VLAN 200 (`172.16.200.0/30`) для розширення MPLS R2→R1.',
          'Перевірте, що обидва маршрутизатори показують 2 активні TLOC у `show sdwan omp tlocs`.',
          'Вимкніть аплінк ISP1 на R1 і спостерігайте, як R1 продовжує пересилати оверлейний трафік через розширений TLOC MPLS без перехоплення VRRP.'
        ]
      },
      interviewQA: [
        {
          q: 'Чи доводить приватна підмережа `/30` між інтерфейсами розширення, що це L3 TLOC Extension?',
          a: 'B1-B2: Ні. Тут інтерфейси спільно використовують одну підмережу. Деталі Senior: Перевірте суміжність і простежте шлях. Комутатор, що переносить той самий VLAN, зберігає суміжність L2. Окремі підмережі через маршрутизований стрибок вимагають проєкту L3 із GRE. Перевіряйте досяжність GRE та MTU окремо від NAT провайдера ISP.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка проблема виникає у філії HA з двома маршрутизаторами без TLOC Extension при падінні ISP1?',
          a: 'B1-B2: Активний маршрутизатор (R1) повністю втрачає канал WAN, що змушує виконувати повільніше перемикання на боці сервісів на R2. Деталі Senior: Без TLOC Extension R1 не бачить MPLS. Він мусить покладатися на відстеження VRRP/OMP для перенесення трафіку LAN на R2 — це додає затримку збіжності й заважає локальному AAR плавно спрямовувати голос через обидва транспорти на одному маршрутизаторі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому фізичний лінк ISP маршрутизатора-власника має виконувати NAT для публічного L2 TLOC Extension маршрутизатора-позичальника?',
          a: 'B1-B2: Тому що ISP відкине приватні пакети RFC 1918 із міжмаршрутизаторної підмережі `/30`. Деталі Senior: Маршрутизатор-позичальник формує пакети DTLS/IPsec, наприклад, із `172.16.100.2`. Маршрутизатор-власник транслює цю адресу джерела у власну публічну адресу WAN (`198.51.100.2`) з унікальними портами джерела, дозволяючи vBond STUN вивчити окремі прив’язки NAT для обох маршрутизаторів.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається, якщо виходить з ладу фізичний міжмаршрутизаторний лінк, використаний для TLOC Extension?',
          a: 'B1-B2: Обидва маршрутизатори втрачають *розширений* TLOC, але зберігають роботу власного прямого нативного каналу WAN. Деталі Senior: Нативний `biz-internet` залишається активним на R1, а нативний `mpls` — на R2, плавно деградуючи філію з 4 логічних шляхів TLOC до 2 зі збереженням зв’язності — за умови, що міжмаршрутизаторний лінк також не є єдиним шляхом LAN на боці сервісів.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'TLOC Extension (L2 / L3 GRE) — redundancja oddziału w trybie Active/Active z dwoma routerami',
      designBrief:
        'Usuń ograniczenie dostępu do jednego ISP w oddziałach HA z dwoma routerami za pomocą TLOC Extension warstw L2 i L3, aby oba routery brzegowe utrzymywały niezależne tunele BFD/IPsec przez oba łącza WAN.',
      overview:
        'W klasycznym oddziale HA z dwoma routerami Router 1 terminuje `ISP-1` (`biz-internet`), a Router 2 terminuje `MPLS`. Bez **TLOC Extension** Router 1 nie ma widoczności awarii MPLS i traci całą redundancję w razie awarii ISP-1, gdy ruch LAN nadal kieruje się na Router 1 (wymuszając przełączenie po stronie usługowej). **TLOC Extension** mostkuje lub trasuje transport WAN przez łącze międzyrouterowe, dzięki czemu Router 1 może zestawić własny natywny tunel `mpls` przez Router 2, a Router 2 może zestawić własny natywny tunel `biz-internet` przez Router 1.',
      keyConcepts: [
        {
          term: 'L2 TLOC Extension',
          detail:
            'Oba interfejsy rozszerzenia współdzielą podsieć — bezpośrednio lub przez przełącznik warstwy 2. Prywatny międzyrouterowy VLAN może przenosić to rozszerzenie. Adresacja operatora i potrzeba source NAT to odrębne zagadnienia.'
        },
        {
          term: 'L3 TLOC Extension',
          detail:
            'Trasowany przeskok oddziela punkty końcowe rozszerzenia w różnych podsieciach. Projekt Cisco wykorzystuje GRE między routerami IOS XE SD-WAN. Zweryfikuj osiągalność punktów końcowych i efektywne MTU. Przewodnik IOS XE 17.x wyklucza IPv6 dla tego przypadku L3.'
        },
        {
          term: 'Brak narzutu objazdu po stronie usługowej dla nakładki',
          detail:
            'Ponieważ każdy router terminuje oba transporty jako własne lokalne TLOC, **AAR oraz przełączenie per tunel** działają lokalnie na aktywnym routerze, zanim kiedykolwiek zaistnieje potrzeba przełączenia VRRP/OMP po stronie usługowej.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przepustowość ISP i ryzyko nadsubskrypcji',
          detail:
            'Podczas awarii głównego łącza połączenie międzyrouterowe przenosi **podwójny** ruch (router A → router B → WAN). Zwymiaruj łącze TLOC-extension tak, aby odpowiadało co najmniej łącznej przepustowości WAN (zwykle 10G SFP+ między Catalyst 8300) z odpowiednim MTU (+100 bajtów zapasu na IPsec + narzut rozszerzenia).'
        },
        {
          title: 'Ścieżka powrotna',
          detail:
            'Prześledź adres źródłowy widziany powyżej w sieci. W tym przykładzie z przyległością L2 ISP nie ma trasy powrotnej dla prywatnej podsieci rozszerzenia. Sprawdź translację źródła na R1 i mapowanie powrotne. Z kolei trasowany transport prywatny wymaga dwukierunkowej osiągalności. NAT nie definiuje typu rozszerzenia.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie podłączaj interfejsu TLOC-extension przez przełącznik użytkowników w oddziale bez dedykowanego odizolowanego VLAN/trunka. Omyłkowe umieszczenie rozszerzonego łącza VPN 0 w sieci VLAN usługowego VPN tworzy katastrofalne obejście routingu między sieciami LAN użytkowników a publicznym ISP.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Przed pilotażem zapisz rewizje obu urządzeń i przetestuj dostęp OOB. Zatrzymaj się, jeśli ścieżka natywna jest niesprawna. Odciąż ścieżkę rozszerzoną, przywróć rewizję routera pożyczającego, zweryfikuj natywny BFD i ruch usługowy, a następnie przywróć rewizję routera udostępniającego. Porównaj trasy, translacje i dwukierunkowe transakcje ze stanem bazowym. Jawnie zweryfikuj stan sesji, ponieważ rozszerzone połączenia sterujące mogą się utrzymywać.'
        }
      ],
      cliTitles: [
        'L2 TLOC Extension na routerze właścicielu (R1) (Simulated evidence)',
        'L2 TLOC Extension na routerze pożyczającym (R2) (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd sessions` na R2 pokazuje **dwa** tunele w stanie `up`: natywny `mpls` i rozszerzony `biz-internet` ze źródłem `172.16.100.2` (translacja NAT do `198.51.100.2` na R1).',
      troubleshooting: [
        {
          symptom: 'Rozszerzony tunel `biz-internet` na R2 pozostaje w stanie `down`, mimo że R2 pinguje interfejs `172.16.100.1` na R1',
          causes: [
            'Brak `ip nat inside source` na R1, gdy ISP1 routuje wyłącznie `198.51.100.2/32`, co powoduje odrzucanie pakietów RFC 1918 ze źródłem `172.16.100.2`.',
            'Brak powiązania `tloc-extension GigabitEthernet0/0/0` na R1.'
          ],
          resolution: [
            'Sprawdź, czy `show ip nat translations` na R1 wyświetla aktywne translacje UDP 12346 dla `172.16.100.2`.',
            'Potwierdź, że `sdwan interface GigabitEthernet0/0/3.100` na R1 wiąże `tloc-extension` z aktywnym interfejsem WAN.'
          ]
        },
        {
          symptom: 'Ruch TCP zacina się na rozszerzonym łączu, podczas gdy pingi ICMP przechodzą',
          causes: [
            'Niezgodność MTU na międzyrouterowym łączu dot1Q przenoszącym IPsec + narzut GRE/podinterfejsu.'
          ],
          resolution: [
            'Ustaw fizyczne MTU na międzyrouterowych portach trunkowych na `9000` (lub co najmniej `1600+`) i zastosuj spójne ograniczanie TCP MSS na interfejsach tunelowych.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Przełączanie awaryjne L2 TLOC Extension na dwóch routerach',
        objectives: [
          'Zbudować dwukierunkowe L2 TLOC Extension między R1 (ISP1) a R2 (MPLS)',
          'Potwierdzić przeżywalność tuneli aktywnego routera po awarii ISP1'
        ],
        steps: [
          'Skonfiguruj `/30` VLAN 100 (`172.16.100.0/30`) dla rozszerzenia ISP1 R1→R2 oraz `/30` VLAN 200 (`172.16.200.0/30`) dla rozszerzenia MPLS R2→R1.',
          'Sprawdź, czy oba routery pokazują 2 aktywne TLOC w `show sdwan omp tlocs`.',
          'Wyłącz łącze wyjściowe ISP1 na R1 i obserwuj, jak R1 nadal przekazuje ruch nakładki przez rozszerzony TLOC MPLS bez wywłaszczania VRRP.'
        ]
      },
      interviewQA: [
        {
          q: 'Czy prywatna podsieć `/30` między interfejsami rozszerzenia dowodzi, że jest to L3 TLOC Extension?',
          a: 'B1-B2: Nie. Tutaj interfejsy współdzielą jedną podsieć. Szczegóły Senior: Sprawdź przyległość i prześledź ścieżkę. Przełącznik przenoszący ten sam VLAN zachowuje przyległość L2. Odrębne podsieci przez trasowany przeskok wymagają projektu L3 z GRE. Weryfikuj osiągalność GRE i MTU niezależnie od NAT operatora ISP.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki problem występuje w oddziale HA z dwoma routerami bez TLOC Extension po awarii ISP1?',
          a: 'B1-B2: Aktywny router (R1) całkowicie traci łącze WAN, wymuszając wolniejsze przełączenie po stronie usługowej na R2. Szczegóły Senior: Bez TLOC Extension R1 nie ma widoczności MPLS. Musi polegać na śledzeniu VRRP/OMP, aby przenieść ruch LAN na R2 — co zwiększa opóźnienie zbieżności i uniemożliwia lokalnemu AAR płynne kierowanie głosu przez oba transporty na jednym routerze.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego fizyczne łącze ISP routera właściciela musi obsługiwać NAT dla publicznego L2 TLOC Extension routera pożyczającego?',
          a: 'B1-B2: Ponieważ ISP odrzuci prywatne pakiety RFC 1918 pochodzące z międzyrouterowej podsieci `/30`. Szczegóły Senior: Router pożyczający wysyła pakiety DTLS/IPsec np. z `172.16.100.2`. Router właściciel tłumaczy ten adres źródłowy na własny publiczny adres WAN (`198.51.100.2`) z unikalnymi portami źródłowymi, pozwalając vBond STUN poznać osobne powiązania NAT dla obu routerów.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, jeśli ulegnie awarii fizyczne łącze międzyrouterowe używane przez TLOC Extension?',
          a: 'B1-B2: Oba routery tracą *rozszerzony* TLOC, ale zachowują działanie własnego bezpośredniego natywnego łącza WAN. Szczegóły Senior: Natywny `biz-internet` pozostaje aktywny na R1, a natywny `mpls` na R2, łagodnie degradując oddział z 4 logicznych ścieżek TLOC do 2 przy zachowaniu łączności — pod warunkiem, że łącze międzyrouterowe nie przenosi jednocześnie jedynej ścieżki LAN po stronie usługowej.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 8. sdwan5d1-tloc-carrier-nat-public
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-tloc-carrier-nat-public',
    {
      title: 'Приватні кольори за NAT оператора й публічні кольори — `nat-refresh` і правила формування тунелів',
      designBrief:
        'Розв’яжіть нетипові проблеми подвійного NAT, CGNAT і симетричного NAT, налаштувавши таймери STUN/NAT-refresh, передбачуваний розподіл портів і вибір публічних або приватних кольорів.',
      overview:
        'Коли граничний маршрутизатор розміщений за широкосмуговим NAT, операторським CGNAT або зовнішнім міжмережевим екраном, його локальна IP-адреса інтерфейсу належить до RFC 1918 (`192.168.1.2` або `100.64.x.x`), тоді як зовнішній світ бачить трансльовані публічні IP/порт. Cisco SD-WAN вирішує це за допомогою **виявлення STUN через vBond**, **семантики публічних кольорів** і періодичних повідомлень підтримки стану **`nat-refresh-interval`** — доки **симетричний NAT** не порушить пряме пробивання IPsec між філіями.',
      keyConcepts: [
        {
          term: 'Full-Cone / Restricted NAT проти Symmetric NAT',
          detail:
            'За full-cone або port-restricted NAT зовнішній порт, виявлений vBond, збігається з портом, який бачать віддалені вузли, що дозволяє прямий IPsec між філіями. За **symmetric NAT** провайдер призначає **різний зовнішній порт для кожної IP-адреси призначення**, що порушує пряме пробивання між периферійними вузлами й потребує концентратора без NAT або топології з `restrict`/hub-and-spoke.'
        },
        {
          term: 'Механіка `nat-refresh-interval`',
          detail:
            'Типовий `nat-refresh-interval` становить 5 секунд (`nat-refresh-interval 5`, максимум 60 с). Він надсилає легкі UDP keepalive до vSmart/vBond, щоб агресивні таблиці станів UDP на CGNAT/міжмережевих екранах (часто з тайм-аутом простою 30–60 с) не закрили зовнішнє зіставлення портів маршрутизатора.'
        },
        {
          term: 'Чому приватні кольори суперечать припущенням про NAT',
          detail:
            'Приватні кольори передбачають **відсутність NAT** уздовж шляху базової мережі й анонсують свої **Private IP/Port**. Якщо приватний колір несподівано проходить через NAT оператора, віддалені вузли надсилають ESP/UDP на немаршрутизовану адресу RFC 1918, і тунелі ніколи не встановлюються.'
        }
      ],
      architectureDetails: [
        {
          title: 'Реальність Symmetric NAT + LTE/5G CGNAT',
          detail:
            'Багато комерційних операторів LTE/5G розгортають агресивний **симетричний CGNAT** із 30-секундними таймерами UDP. Дві філії LTE за симетричним CGNAT **не можуть** побудувати прямий тунель IPsec між собою; проєктуйте їх у топології hub-and-spoke до концентратора в ЦОД або хмарі зі статичною публічною IP-адресою.'
        },
        {
          title: 'Діагностика `nat-type` у Control Properties',
          detail:
            'Завжди перевіряйте `nat-type` у `show sdwan control local-properties` (`E` = Endpoint Independent / Full-Cone, `N` = No NAT, `A` = Address Restricted, `P` = Port Restricted, `S` = Symmetric). Значення `S` на обох філіях є негайним математичним доказом того, що прямі тунелі між філіями не запрацюють.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Збільшення `nat-refresh-interval` понад 30 секунд для економії стільникового трафіку може призвести до тихого видалення зіставлень UDP на CGNAT/міжмережевих екранах зі збереженням стану, спричиняючи регулярні розриви DTLS/TLS і повторну автентифікацію сертифікатів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Залишайте `nat-refresh-interval` на типовому значенні Cisco (`5` секунд), якщо захоплення пакетів не доводить надмірних накладних витрат на наднизькошвидкісних супутникових лінках. Відкочуйте зміни топології для симетричного NAT, повертаючи політику hub-and-spoke OMP на vSmart.'
        }
      ],
      cliTitles: [
        'Налаштування nat-refresh-interval на Broadband/LTE (Simulated evidence)',
        'Перевірка типу NAT і виявленого публічного/приватного зіставлення TLOC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` показує `nat-type E` (або `N`) на `biz-internet` зі збігом публічних/приватних портів. На LTE за CGNAT, якщо з’являється `nat-type S`, тунелі філія–концентратор залишаються `up`, тоді як прямі тунелі філія–філія залишаються `down`.',
      troubleshooting: [
        {
          symptom: 'Тунелі IPsec філія–концентратор працюють `up` через LTE, але прямі тунелі між двома майданчиками LTE залишаються `down`',
          causes: [
            'Обидва оператори LTE використовують **симетричний NAT** (`nat-type S`), змінюючи зовнішній порт UDP для кожної IP-адреси призначення.'
          ],
          resolution: [
            'Підтвердьте через `show sdwan control local-properties | include nat-type`. Змініть топологію сервісного VPN для цих майданчиків на hub-and-spoke через централізовану політику керування на vSmart.'
          ]
        },
        {
          symptom: 'Керівні з’єднання перериваються кожні ~90 секунд на майданчику за зовнішнім корпоративним міжмережевим екраном',
          causes: [
            'Тайм-аут UDP-сеансів міжмережевого екрана коротший за `nat-refresh-interval` або ALG (SIP/IPsec) спотворює пакети UDP 12346–12426.'
          ],
          resolution: [
            'Зменште `nat-refresh-interval` до `5` секунд, вимкніть втручання NAT-T/UDP ALG на міжмережевому екрані та збільште тайм-аут простою UDP до >=120 с для портів SD-WAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка типу NAT і резервування через Hub-and-Spoke',
        objectives: [
          'Інтерпретувати коди `nat-type` у `show sdwan control local-properties`',
          'Діагностувати, чому симетричний NAT порушує прямі тунелі між філіями'
        ],
        steps: [
          'Перегляньте `show sdwan control local-properties` на двох граничних вузлах broadband/LTE й зафіксуйте `public-ip`, `public-port`, `private-ip`, `private-port` і `nat-type`.',
          'Переконайтеся, що на тунельних інтерфейсах за NAT активний параметр `nat-refresh-interval 5`.',
          'Простежте поведінку шляхів керування та даних, якщо філію перенести за міжмережевий екран із симетричним NAT; підтвердьте, що hub-and-spoke відновлює 100% зв’язності.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому дві філії за симетричним NAT не можуть побудувати прямі тунелі IPsec SD-WAN, навіть коли обидві спілкуються з концентратором у ЦОД?',
          a: 'B1-B2: Симетричний NAT змінює зовнішній порт для кожного адресата, тому порт, вивчений vBond, не працює для іншої філії. Деталі Senior: Коли Філія A звертається до vBond, NAT призначає порт `P1`, і vBond анонсує `P1` через OMP. Коли Філія A намагається звернутися напряму до Філії B, симетричний NAT виділяє зовсім новий порт `P2`, якого Філія B не очікує й відкидає. Концентратор зі статичним IP вирішує це, бо філії завжди ініціюють вихідний трафік до відомого IP/порту концентратора.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке призначення `nat-refresh-interval` на тунельному інтерфейсі SD-WAN?',
          a: 'B1-B2: Він надсилає періодичні сигнали підтримки активності, щоб зовнішні маршрутизатори NAT не забули зіставлення UDP-порту маршрутизатора. Деталі Senior: Типове значення — 5 секунд. Агресивні CGNAT і корпоративні міжмережеві екрани швидко завершують неактивні потоки UDP; регулярні оновлення підтримують трансляцію NAT живою, щоб небажані чи вхідні пакети керування/IPsec від вузлів і контролерів і далі потрапляли у відкритий порт.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи вирішує зміна `color` з `biz-internet` на `private1` проблеми проходження NAT?',
          a: 'B1-B2: Ні, насправді це повністю ламає проходження NAT. Деталі Senior: Приватні кольори наказують OMP анонсувати **приватну IP/порт до NAT** замість виявлених через STUN публічних IP/порту. За будь-яким операторським NAT віддалені вузли надсилатимуть пакети на немаршрутизовану адресу RFC 1918.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка єдина команда на cEdge одразу показує, чи перебуває канал WAN за симетричним NAT?',
          a: 'B1-B2: `show sdwan control local-properties` із перевіркою поля `nat-type`. Деталі Senior: `N` позначає відсутність NAT, `E` — незалежний від кінцевої точки, `A`/`P` — обмежений за адресою/портом, а `S` позначає симетричний NAT — це миттєво підтверджує, чи можливе пряме тунелювання між периферійними вузлами.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Kolory prywatne za NAT operatora a kolory publiczne — `nat-refresh` i zasady tworzenia tuneli',
      designBrief:
        'Rozwiąż nietypowe problemy podwójnego NAT, CGNAT i symetrycznego NAT, dobierając timery STUN/NAT-refresh, przewidywalny przydział portów oraz kolory publiczne lub prywatne.',
      overview:
        'Gdy router brzegowy znajduje się za szerokopasmowym NAT, operatorskim CGNAT lub zewnętrzną zaporą, jego lokalny adres IP interfejsu pochodzi z RFC 1918 (`192.168.1.2` lub `100.64.x.x`), podczas gdy świat zewnętrzny widzi przetłumaczony publiczny adres IP i port. Cisco SD-WAN rozwiązuje to za pomocą **wykrywania STUN przez vBond**, **semantyki kolorów publicznych** oraz okresowych komunikatów podtrzymujących **`nat-refresh-interval`** — dopóki **symetryczny NAT** nie uniemożliwi bezpośredniego przebijania IPsec między oddziałami.',
      keyConcepts: [
        {
          term: 'Full-Cone / Restricted NAT a Symmetric NAT',
          detail:
            'W trybie full-cone lub port-restricted NAT port zewnętrzny poznany przez vBond jest taki sam jak port widziany przez zdalne węzły, co umożliwia bezpośredni IPsec między oddziałami. W trybie **symmetric NAT** operator przydziela **inny port zewnętrzny dla każdego docelowego IP**, co uniemożliwia bezpośrednie przebijanie między oddziałami i wymaga koncentratora bez NAT lub topologii z `restrict`/hub-and-spoke.'
        },
        {
          term: 'Mechanika `nat-refresh-interval`',
          detail:
            'Domyślny `nat-refresh-interval` wynosi 5 sekund (`nat-refresh-interval 5`, maks. 60 s). Wysyła lekkie pakiety UDP keepalive do vSmart/vBond, aby agresywne tablice stanów UDP w CGNAT/zaporach (często z limitem bezczynności 30–60 s) nie wygasiły zewnętrznego mapowania portu routera.'
        },
        {
          term: 'Dlaczego kolory prywatne przeczą założeniom NAT',
          detail:
            'Kolory prywatne zakładają **brak NAT** na trasie sieci bazowej i rozgłaszają swoje **Private IP/Port**. Jeśli kolor prywatny niespodziewanie przechodzi przez NAT operatora, zdalne węzły wysyłają ESP/UDP na nieroutowalny adres RFC 1918 i tunele nigdy nie powstają.'
        }
      ],
      architectureDetails: [
        {
          title: 'Realia Symmetric NAT + LTE/5G CGNAT',
          detail:
            'Wielu komercyjnych operatorów LTE/5G wdraża agresywny **symetryczny CGNAT** z 30-sekundowymi timerami UDP. Dwa oddziały LTE za symetrycznym CGNAT **nie mogą** zbudować bezpośredniego tunelu IPsec między sobą; projektuj je w topologii hub-and-spoke do koncentratora w DC lub chmurze ze statycznym publicznym IP.'
        },
        {
          title: 'Diagnostyka `nat-type` w Control Properties',
          detail:
            'Zawsze sprawdzaj `nat-type` w `show sdwan control local-properties` (`E` = Endpoint Independent / Full-Cone, `N` = No NAT, `A` = Address Restricted, `P` = Port Restricted, `S` = Symmetric). Wartość `S` w obu oddziałach jest natychmiastowym matematycznym dowodem na to, że bezpośrednie tunele między oddziałami zawiodą.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Zwiększanie `nat-refresh-interval` powyżej 30 sekund w celu oszczędzania pakietu danych komórkowych może sprawić, że stanowe CGNAT/zapory po cichu usuną mapowania UDP, wywołując powtarzające się niestabilności DTLS/TLS i ponowne uwierzytelnianie certyfikatów.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Pozostaw `nat-refresh-interval` na wartości domyślnej Cisco (`5` sekund), chyba że przechwytywanie pakietów dowodzi nadmiernego narzutu na bardzo wolnych łączach satelitarnych. Wycofuj zmiany topologii dla symetrycznego NAT, przywracając politykę hub-and-spoke OMP na vSmart.'
        }
      ],
      cliTitles: [
        'Strojenie nat-refresh-interval dla Broadband/LTE (Simulated evidence)',
        'Sprawdzenie typu NAT i wykrytego publicznego/prywatnego mapowania TLOC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan control local-properties` zgłasza `nat-type E` (lub `N`) na `biz-internet` z pasującymi portami publicznymi/prywatnymi. Na LTE za CGNAT, jeśli pojawia się `nat-type S`, tunele oddział–koncentrator pozostają `up`, podczas gdy bezpośrednie tunele oddział–oddział pozostają `down`.',
      troubleshooting: [
        {
          symptom: 'Tunele IPsec oddział–koncentrator pozostają `up` przez LTE, ale bezpośrednie tunele między dwiema lokalizacjami LTE pozostają `down`',
          causes: [
            'Obaj operatorzy LTE stosują **symetryczny NAT** (`nat-type S`), zmieniając zewnętrzny port UDP dla każdego docelowego IP.'
          ],
          resolution: [
            'Potwierdź za pomocą `show sdwan control local-properties | include nat-type`. Zmień topologię usługowego VPN dla tych lokalizacji na hub-and-spoke poprzez centralną politykę sterowania na vSmart.'
          ]
        },
        {
          symptom: 'Połączenia sterujące zrywają się co ~90 sekund w lokalizacji za zewnętrzną zaporą korporacyjną',
          causes: [
            'Limit bezczynności sesji UDP na zaporze jest krótszy niż `nat-refresh-interval` albo ALG (SIP/IPsec) zniekształca pakiety UDP 12346–12426.'
          ],
          resolution: [
            'Obniż `nat-refresh-interval` do `5` sekund, wyłącz ingerencję NAT-T/UDP ALG na zaporze i zwiększ limit bezczynności UDP na zaporze do >=120 s dla portów SD-WAN.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja typu NAT i zapasowy tryb Hub-and-Spoke',
        objectives: [
          'Zinterpretować kody `nat-type` w `show sdwan control local-properties`',
          'Zdiagnozować, dlaczego symetryczny NAT uniemożliwia bezpośrednie tunele między oddziałami'
        ],
        steps: [
          'Sprawdź `show sdwan control local-properties` na dwóch węzłach brzegowych broadband/LTE i zapisz `public-ip`, `public-port`, `private-ip`, `private-port` oraz `nat-type`.',
          'Potwierdź, że `nat-refresh-interval 5` jest aktywne na interfejsach tunelowych za NAT.',
          'Prześledź zachowanie ścieżki sterowania i danych po przeniesieniu oddziału za zaporę z symetrycznym NAT; potwierdź, że hub-and-spoke przywraca 100% osiągalności.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego dwa oddziały za symetrycznym NAT nie mogą zbudować bezpośrednich tuneli IPsec SD-WAN, mimo że oba komunikują się z koncentratorem w DC?',
          a: 'B1-B2: Symetryczny NAT zmienia port zewnętrzny dla każdego celu, więc port poznany przez vBond nie działa dla drugiego oddziału. Szczegóły Senior: Gdy Oddział A łączy się z vBond, NAT przydziela port `P1`, a vBond rozgłasza `P1` przez OMP. Gdy Oddział A próbuje połączyć się bezpośrednio z Oddziałem B, symetryczny NAT przydziela zupełnie nowy port `P2`, którego Oddział B nie oczekuje i odrzuca. Koncentrator ze statycznym IP rozwiązuje ten problem, ponieważ oddziały zawsze inicjują ruch wychodzący do znanego IP/portu koncentratora.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest cel parametru `nat-refresh-interval` na interfejsie tunelowym SD-WAN?',
          a: 'B1-B2: Wysyła okresowe pakiety podtrzymujące, aby nadrzędne routery NAT nie usunęły mapowania portu UDP routera. Szczegóły Senior: Domyślna wartość to 5 sekund. Agresywne CGNAT i zapory korporacyjne szybko wygaszają nieaktywne przepływy UDP; regularne odświeżanie utrzymuje translację NAT przy życiu, dzięki czemu przychodzące pakiety sterujące/IPsec od węzłów i kontrolerów nadal trafiają w otwarty port.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy zmiana `color` z `biz-internet` na `private1` rozwiązuje problemy z przechodzeniem przez NAT?',
          a: 'B1-B2: Nie, w rzeczywistości całkowicie psuje przechodzenie przez NAT. Szczegóły Senior: Kolory prywatne nakazują OMP rozgłaszać **prywatny adres IP/port sprzed NAT** zamiast publicznego IP/portu wykrytego przez STUN. Za jakimkolwiek NAT operatora zdalne węzły wysyłałyby pakiety na nieroutowalny adres RFC 1918.',
          difficulty: 'Senior'
        },
        {
          q: 'Które pojedyncze polecenie na cEdge natychmiast informuje, czy łącze WAN znajduje się za symetrycznym NAT?',
          a: 'B1-B2: `show sdwan control local-properties` ze sprawdzeniem pola `nat-type`. Szczegóły Senior: `N` oznacza brak NAT, `E` niezależny od punktu końcowego, `A`/`P` ograniczony adresem/portem, a `S` oznacza symetryczny NAT — od razu potwierdzając, czy bezpośrednie tunelowanie między oddziałami jest wykonalne.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 9. sdwan5d1-bfd-liveness-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-bfd-liveness-architecture',
    {
      title: 'BFD у тунелях IPsec — механізми Echo/Control, вимірювання втрат, затримки та джитера',
      designBrief:
        'Поясніть, як Cisco Catalyst SD-WAN використовує BFD у тунелях IPsec ESP і для визначення працездатності тунелю за двома станами, і для безперервної телеметрії втрат, затримки та джитера для Application-Aware Routing (AAR).',
      overview:
        'У класичній маршрутизації **BFD** (RFC 5880) є виключно швидким двійковим протоколом стану вгору/вниз. У Cisco Catalyst SD-WAN **BFD працює автоматично всередині кожного тунелю IPsec** (без потреби ручного налаштування сусідів) і виконує **два завдання одночасно**: (1) швидке виявлення працездатності площини даних для виведення з роботи мертвих TLOC і (2) активне **синтетичне зондування**, яке вимірює для кожного тунелю **% втрат, односторонню/кругову затримку (мс) і джитер (мс)** упродовж ковзних інтервалів опитування для вибору шляхів AAR.',
      keyConcepts: [
        {
          term: 'Автоматичне зондування сітки без ручної конфігурації',
          detail:
            'Щоразу, коли два маршрутизатори виявляють сумісні TLOC через OMP (однакові кольори або дозволене поєднання різних кольорів), вони узгоджують IPsec SA й автоматично запускають BFD поверх UDP усередині шифрованого тунелю — без жодних списків сусідів CLI `bfd`.'
        },
        {
          term: 'Режим Echo проти Asynchronous та апаратне розвантаження',
          detail:
            'SD-WAN використовує пакети **BFD Echo/Control** із мітками часу та порядковими номерами, щоб маршрутизатор-відправник точно вимірював наскрізні RTT/джитер/втрати крізь тунель IPsec. На платформах Catalyst 8000 апаратне забезпечення QFP/ASIC обробляє BFD незалежно від великих навантажень CPU площини керування.'
        },
        {
          term: 'Подвійне призначення: працездатність проти телеметрії SLA',
          detail:
            'Один втрачений пакет ніколи не кладе тунель; добуток `hello-interval × multiplier` оголошує тунель у стані **down** (двійкове перемикання). Водночас `app-route-poll-interval` (типово 600 000 мс = 10 хв) і `app-route-multiplier` (типово 6) агрегують лічильники зондів BFD у ковзні вікна SLA, які споживають політики AAR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Незалежність площини даних від площини керування',
          detail:
            'BFD працює суворо **між вузлами (peer-to-peer) у площині даних**, і ніколи через vSmart. Навіть якщо всі контролери vManage/vSmart зникнуть (режим «headless»), BFD продовжує контролювати тунелі й ініціювати локальне перемикання TLOC/AAR.'
        },
        {
          title: 'Бюджет накладних витрат BFD на великому масштабі',
          detail:
            'Кожен пакет BFD усередині IPsec має невеликий розмір (~100–130 байт у каналі), тож за типового `hello-interval` 1 с він споживає <1 кбіт/с на тунель. Однак на концентраторі з **2000 тунелів** зменшення `hello-interval` до 100 мс збільшує частоту пакетів у 10 разів (20 000 pps у двох напрямках) і може перевантажити QFP/CPU концентратора за необережного планування.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не блокуйте внутрішні зонди BFD UDP/ESP агресивними ACL на боці сервісів або обмежувачами швидкості на транзитних міжмережевих екранах; відкидання пакетів BFD обриває весь тунель SD-WAN, навіть коли користувацький трафік TCP усе ще проходить.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевіряйте `show sdwan bfd summary` і `show sdwan app-route stats` до та після будь-якої зміни QoS або міжмережевого екрана; зберігайте виділену пріоритетну чергу QoS для керівного трафіку BFD (`DSCP CS6`), щоб масове перевантаження ніколи не витісняло зонди працездатності.'
        }
      ],
      cliTitles: [
        'Перевірка сеансів BFD, історії та метрик SLA App-Route (Simulated evidence)',
        'Перевірка детальних таймерів BFD SLA для кожного кольору (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` підтверджує, що `sessions-total` збігається з `sessions-up` для всіх допустимих пар кольорів. `show sdwan app-route stats summary` показує актуальні метрики `loss`, `latency` і `jitter` для кожної пари віддалених TLOC.',
      troubleshooting: [
        {
          symptom: 'Сеанс BFD періодично переривається під час інтенсивного завантаження FTP/резервного копіювання на 50-Мбіт/с каналі ISP',
          causes: [
            'Керівні пакети BFD конкурують у типовій черзі QoS best-effort замість пріоритетної/DSCP CS6, що спричиняє втрати через переповнення буфера (bufferbloat).'
          ],
          resolution: [
            'Забезпечте, щоб політики QoS надавали пріоритет керівному трафіку SD-WAN/BFD (`DSCP CS6` / `EF` або явний клас керування) перед масовими завантаженнями TCP, і перевірте, що шейпінг відповідає реальному CIR провайдера ISP.'
          ]
        },
        {
          symptom: 'AAR перемикається **дуже повільно** (хвилинами), хоча канал зазнає 10% втрати пакетів',
          causes: [
            'Типовий `app-route-poll-interval` (10 хвилин) × `app-route-multiplier` (6) створює величезне 60-хвилинне ковзне середнє, яке згладжує короткі сплески втрат.'
          ],
          resolution: [
            'Налаштуйте `app-route-poll-interval` (наприклад, 10000–60000 мс) і `app-route-multiplier` (наприклад, 3–6) відповідно до масштабу платформи та бізнес-вимог SLA перемикання.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інжекція втрат/затримки BFD і телеметрія SLA',
        objectives: [
          'Виміряти показники BFD SLA за нормальних і деградованих умов WAN',
          'Розрізняти двійковий стан BFD `down` від порушення SLA AAR'
        ],
        steps: [
          'Виконайте `show sdwan bfd summary` і `show sdwan app-route stats summary` на філії з двома WAN у базовому стані.',
          'Додайте 5% втрат пакетів і 80 мс затримки на ISP1 через емулятор WAN; переконайтеся, що BFD лишається `up` (працездатність), тоді як `app-route stats` фіксує погіршення SLA.',
          'Збільште втрати до 100% і заміряйте, як швидко `show sdwan bfd history` зафіксує перехід у `down`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чим BFD у Cisco Catalyst SD-WAN відрізняється від класичного BFD для OSPF/BGP?',
          a: 'B1-B2: BFD у SD-WAN працює автоматично всередині тунелів IPsec і вимірює втрати, затримку та джитер — не лише стан вгору/вниз. Деталі Senior: Класичний BFD за RFC 5880 лише сповіщає протоколи маршрутизації про двійкову відмову суміжності. SD-WAN доповнює зонди BFD відстеженням послідовності/часових міток для наповнення ковзної статистики SLA `app-route`, яку використовують політики AAR, водночас зберігаючи швидке відключення недієздатного TLOC.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи припиняє працювати BFD, якщо контролери vSmart повністю вийдуть з ладу?',
          a: 'B1-B2: Ні, BFD працює безпосередньо між маршрутизаторами у площині даних. Деталі Senior: У режимі «headless» маршрутизатори зберігають останні відомі TLOC і маршрути OMP до вичерпання таймерів Graceful Restart, а BFD продовжує виконувати перевірку працездатності та локальне перемикання шляхів AAR автономно.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому інтенсивний вихідний трафік завантаження файлів іноді спричиняє хибні події BFD `down` на широкосмугових каналах?',
          a: 'B1-B2: Переповнені черги затримують або відкидають пакети BFD до завершення таймера відмови. Деталі Senior: Без вихідного шейпінгу трохи нижче CIR провайдера ISP та суворої черги QoS для трафіку керування/BFD (`DSCP CS6`) глибокі FIFO-буфери ISP/маршрутизатора вносять багатосекундні стрибки затримки, через які відповіді BFD echo не встигають прийти.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому полягає практична різниця між `bfd-multiplier` та `app-route-multiplier`?',
          a: 'B1-B2: `bfd-multiplier` визначає, коли тунель вважається мертвим; `app-route-multiplier` визначає, скільки інтервалів опитування AAR усереднює перед реакцією на низьку якість. Деталі Senior: `hello-interval × multiplier` (типово `1000ms × 7 = 7s`) оголошує TLOC у стані **down**. `app-route-poll-interval × app-route-multiplier` визначає ковзне вікно вимірювання для оцінювання м’яких порушень SLA (втрати/затримка/джитер).',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'BFD w tunelach IPsec — mechanizmy Echo/Control, pomiary strat, opóźnienia i jittera',
      designBrief:
        'Wyjaśnij, jak Cisco Catalyst SD-WAN wykorzystuje BFD w tunelach IPsec ESP do dwustanowej oceny dostępności tunelu oraz ciągłego zbierania telemetrii strat, opóźnienia i jittera dla Application-Aware Routing (AAR).',
      overview:
        'W klasycznym routingu **BFD** (RFC 5880) jest wyłącznie szybkim dwustanowym protokołem góra/dół. W Cisco Catalyst SD-WAN **BFD działa automatycznie wewnątrz każdego tunelu IPsec** (bez ręcznej konfiguracji sąsiadów) i wykonuje **dwa zadania jednocześnie**: (1) szybkie wykrywanie dostępności płaszczyzny danych w celu usunięcia niedziałających TLOC oraz (2) aktywne **sondowanie syntetyczne** mierzące dla każdego tunelu **% strat, opóźnienie jednokierunkowe/RTT (ms) oraz jitter (ms)** w kroczących interwałach odpytywania na potrzeby wyboru ścieżek AAR.',
      keyConcepts: [
        {
          term: 'Automatyczne sondowanie siatki bez konfiguracji ręcznej',
          detail:
            'Za każdym razem, gdy dwa routery odkryją zgodne TLOC przez OMP (pasujące kolory lub dozwolone połączenie różnych kolorów), negocjują IPsec SA i automatycznie uruchamiają BFD po UDP wewnątrz szyfrowanego tunelu — bez żadnej listy sąsiadów CLI `bfd`.'
        },
        {
          term: 'Tryb Echo a Asynchronous oraz odciążenie sprzętowe',
          detail:
            'SD-WAN wykorzystuje pakiety **BFD Echo/Control** ze znacznikami czasu i numerami sekwencyjnymi, dzięki czemu router wysyłający mierzy dokładne RTT/jitter/straty od końca do końca przez tunel IPsec. Na platformach Catalyst 8000 układy QFP/ASIC obsługują BFD niezależnie od wysokich obciążeń CPU płaszczyzny sterowania.'
        },
        {
          term: 'Podwójne przeznaczenie: dostępność a telemetria SLA',
          detail:
            'Pojedynczy utracony pakiet nigdy nie zrywa tunelu; iloczyn `hello-interval × multiplier` ogłasza tunel jako **down** (przełączenie dwustanowe). Jednocześnie `app-route-poll-interval` (domyślnie 600 000 ms = 10 min) i `app-route-multiplier` (domyślnie 6) agregują liczniki sond BFD w kroczące okna SLA wykorzystywane przez polityki AAR.'
        }
      ],
      architectureDetails: [
        {
          title: 'Niezależność płaszczyzny danych od płaszczyzny sterowania',
          detail:
            'BFD działa wyłącznie **peer-to-peer w płaszczyźnie danych**, nigdy przez vSmart. Nawet jeśli znikną wszystkie kontrolery vManage/vSmart (tryb „headless”), BFD nadal monitoruje tunele i uruchamia lokalne przełączanie TLOC/AAR.'
        },
        {
          title: 'Budżet narzutu BFD w dużej skali',
          detail:
            'Każdy pakiet BFD wewnątrz IPsec jest niewielki (~100–130 bajtów w łączu), więc przy domyślnym `hello-interval` 1 s zużywa <1 kb/s na tunel. Jednak na koncentratorze z **2000 tuneli** obniżenie `hello-interval` do 100 ms zwiększa częstotliwość pakietów 10-krotnie (20 000 pps dwukierunkowo) i przy nieostrożnym wymiarowaniu może nasycić QFP/CPU koncentratora.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie blokuj wewnętrznych sond BFD UDP/ESP agresywnymi listami ACL po stronie usługowej ani limiterami pasma na zaporach tranzytowych; odrzucanie pakietów BFD zrywa cały tunel SD-WAN, nawet gdy ruch TCP użytkowników nadal przechodzi.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Monitoruj `show sdwan bfd summary` oraz `show sdwan app-route stats` przed każdą zmianą QoS lub zapory i po niej; utrzymuj kolejkę priorytetową QoS zarezerwowaną dla ruchu sterującego BFD (`DSCP CS6`), aby masowe przeciążenia nigdy nie zagłodziły sond dostępności.'
        }
      ],
      cliTitles: [
        'Sprawdzanie sesji BFD, historii i metryk SLA App-Route (Simulated evidence)',
        'Sprawdzanie szczegółowych timerów BFD SLA dla każdego koloru (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan bfd summary` potwierdza, że `sessions-total` odpowiada `sessions-up` dla wszystkich poprawnych par kolorów. `show sdwan app-route stats summary` wyświetla bieżące metryki `loss`, `latency` i `jitter` dla każdej pary zdalnych TLOC.',
      troubleshooting: [
        {
          symptom: 'Sesja BFD przerywa podczas dużego wysycenia ruchem FTP/kopii zapasowych na łączu ISP 50 Mb/s',
          causes: [
            'Pakiety sterujące BFD konkurują w domyślnej klasie QoS best-effort zamiast klasy priorytetowej/DSCP CS6, co powoduje odrzucenia przez przepełnienie buforów (bufferbloat).'
          ],
          resolution: [
            'Zapewnij, aby polityki QoS priorytetyzowały ruch sterujący SD-WAN/BFD (`DSCP CS6` / `EF` lub jawną klasę sterowania) przed ruchem masowym TCP, i sprawdź, czy shaping odpowiada rzeczywistemu CIR operatora ISP.'
          ]
        },
        {
          symptom: 'AAR przełącza się **bardzo wolno** (w minutach), mimo że łącze ma 10% strat pakietów',
          causes: [
            'Domyślny `app-route-poll-interval` (10 minut) × `app-route-multiplier` (6) tworzy ogromną 60-minutową średnią kroczącą, która wygładza krótkie skoki strat.'
          ],
          resolution: [
            'Dostrój `app-route-poll-interval` (np. 10000–60000 ms) oraz `app-route-multiplier` (np. 3–6) zależnie od skali platformy i biznesowego SLA przełączania.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wstrzykiwanie strat/opóźnień BFD i telemetria SLA',
        objectives: [
          'Zmierzyć wyjście BFD SLA w warunkach normalnych i zdegradowanych WAN',
          'Odróżnić dwustanowe przejście BFD `down` od naruszenia SLA AAR'
        ],
        steps: [
          'Uruchom `show sdwan bfd summary` i `show sdwan app-route stats summary` w oddziale dual-WAN w stanie bazowym.',
          'Wstrzyknij 5% strat pakietów i 80 ms opóźnienia na ISP1 przez emulator WAN; potwierdź, że BFD pozostaje `up` (dostępność), podczas gdy `app-route stats` rejestruje degradację SLA.',
          'Zwiększ straty do 100% i zmierz, jak szybko `show sdwan bfd history` zapisuje przejście w stan `down`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czym BFD w Cisco Catalyst SD-WAN różni się od klasycznego BFD dla OSPF/BGP?',
          a: 'B1-B2: BFD w SD-WAN działa automatycznie wewnątrz tuneli IPsec i mierzy straty, opóźnienie oraz jitter — nie tylko stan góra/dół. Szczegóły Senior: Klasyczny BFD z RFC 5880 powiadamia protokoły routingu jedynie o dwustanowej awarii przyległości. SD-WAN rozszerza sondy BFD o śledzenie sekwencji i znaczników czasu, aby zasilać kroczące statystyki SLA `app-route` dla polityk AAR, jednocześnie obsługując szybkie zrywanie martwego TLOC.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy BFD przestaje działać, jeśli kontrolery vSmart całkowicie stracą łączność?',
          a: 'B1-B2: Nie, BFD działa bezpośrednio między routerami w płaszczyźnie danych. Szczegóły Senior: W trybie „headless” routery zachowują ostatnio znane TLOC i trasy OMP do wygaśnięcia timerów Graceful Restart, a BFD nadal autonomicznie wykrywa dostępność i lokalnie przełącza ścieżki AAR.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego intensywny ruch wysyłania dużych plików czasem powoduje fałszywe zdarzenia BFD `down` na łączach szerokopasmowych?',
          a: 'B1-B2: Przepełnione kolejki opóźniają lub gubią pakiety BFD aż do wygaśnięcia timera martwego łącza. Szczegóły Senior: Bez kształtowania ruchu wyjściowego nieco poniżej CIR operatora ISP oraz ścisłego kolejkowania QoS dla ruchu sterującego/BFD (`DSCP CS6`), głębokie bufory FIFO po stronie ISP/routera wprowadzają wielosekundowe skoki opóźnień, które głodzą odpowiedzi BFD echo.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest praktyczna różnica między `bfd-multiplier` a `app-route-multiplier`?',
          a: 'B1-B2: `bfd-multiplier` decyduje, kiedy tunel jest martwy; `app-route-multiplier` decyduje, ile interwałów odpytywania AAR uśrednia przed reakcją na słabą jakość. Szczegóły Senior: `hello-interval × multiplier` (domyślnie `1000ms × 7 = 7s`) ogłasza TLOC jako **down**. `app-route-poll-interval × app-route-multiplier` definiuje kroczące okno pomiarowe do oceny miękkich naruszeń SLA (straty/opóźnienie/jitter).',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 10. sdwan5d1-bfd-tuning-flaps
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-bfd-tuning-flaps',
    {
      title: 'Налаштування таймерів BFD — `hello-interval`, `multiplier`, `app-route-multiplier` і пригнічення коливань',
      designBrief:
        'Розрахуйте безпечні значення BFD hello/multiplier і таймерів опитування AAR з урахуванням оптики, MPLS, широкосмугових каналів і LTE/супутникових ліній, збалансувавши збіжність за частки секунди й ризик масових хибних перемикань.',
      overview:
        'Типові таймери BFD у SD-WAN (`hello-interval 1000` мс, `multiplier 7` = **7-секундний** таймер відмови; `app-route-poll-interval 600000` мс = **10 хв**, `app-route-multiplier 6`) навмисно зроблені консервативними, щоб запобігти хибним коливанням на нестабільних масових інтернет-каналах. Корпоративні архітектори налаштовують таймери **для кожного кольору** — швидше на чистому MPLS/оптиці, вільніше на LTE/супутнику з високим джитером — і скорочують опитування `app-route`, щоб AAR реагував за десятки секунд, а не за годину.',
      keyConcepts: [
        {
          term: 'Профілі таймерів для кожного кольору',
          detail:
            'Застосовуйте окремі параметри `bfd color <name>`: наприклад, `mpls` (`hello-interval 300`, `multiplier 5` = 1,5 с), `biz-internet` (`hello-interval 1000`, `multiplier 5` = 5 с) і `lte` (`hello-interval 2000`, `multiplier 7` = 14 с), щоб джитер у стільниковій мережі ніколи не викликав коливань, як на оптиці.'
        },
        {
          term: 'Математика часу реакції AAR',
          detail:
            'AAR виявляє стійке порушення SLA після **`app-route-poll-interval × app-route-multiplier`** (типово `600s × 6 = 3,600s`!). Встановлення `poll-interval 60000` мс (1 хв) × `app-route-multiplier 3` скорочує найгірший час виявлення до **3 хвилин** (або `10000 ms × 6 = 60s` на критичних голосових WAN).'
        },
        {
          term: 'Пригнічення коливань і взаємодія з `pmtu-discovery`',
          detail:
            'Надмірно агресивні таймери BFD (<300 мс у публічному інтернеті) спричиняють **шторми нестабільності маршрутів**: 400-мс мікросплеск розриває тунель, перекидає тисячі потоків на резерв, а через 2 секунди повертається назад — ламаючи TCP/голос із підтримкою стану гірше, ніж короткий повтор.'
        }
      ],
      architectureDetails: [
        {
          title: 'Правило розрахунку CPU / PPS на концентраторі',
          detail:
            'Перед глобальним зниженням `hello-interval` помножте `(Загальна кількість тунелів концентратора) × (1000 / hello-interval_ms) × 2` (Tx + Rx). Концентратор із 1000 тунелів за `1000ms` обробляє 2000 pps; за `100ms` це число підскакує до **20 000 pps**, загрожуючи стабільності площини керування під час пікових сплесків.'
        },
        {
          title: 'Асиметричне узгодження таймерів',
          detail:
            'Так само, як у BFD за RFC 5880, дві кінцеві точки узгоджують **повільніший (більший)** `hello-interval`, анонсований будь-якою зі сторін. Пам’ятайте про це, коли змінюєте налаштування лише з одного боку: концентратор із `1000ms` не дасть філії з `300ms` зондувати швидше за `1000ms`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не опускайте `hello-interval` нижче `1000ms` на публічному широкосмуговому доступі, LTE/5G або геостаціонарних супутникових каналах без 7-денної базової телеметрії джитеру, яка доводить, що транспорт здатен це витримати.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Проведіть пілот налаштованих профілів BFD на 5–10 репрезентативних філіях кожного типу оператора протягом 48 годин, відстежуючи `show sdwan bfd history` на наявність переходів `Down` за 24 год перед розгортанням через політику vManage. Відкат виконується поверненням типового профілю `1000ms / 7`.'
        }
      ],
      cliTitles: [
        'Тюнінг таймерів BFD і App-Route за кольорами (Simulated evidence)',
        'Перевірка узгоджених таймерів BFD і кількості коливань (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Сеанси MPLS показують `hello 300ms / mult 5` (виявлення 1,5 с), `biz-internet` показує `1000ms / mult 5` (5 с), `lte` показує `2000ms / mult 7` (14 с), а `app-route` усереднює 6×10 с = **60-секундне вікно SLA**.',
      troubleshooting: [
        {
          symptom: 'Налаштовано `hello-interval 300` на MPLS філії, але `show sdwan bfd sessions` усе одно показує `1000ms`',
          causes: [
            'Віддалений маршрутизатор-концентратор усе ще налаштований із `hello-interval 1000`, а BFD узгоджує повільніше з двох значень.'
          ],
          resolution: [
            'Оновіть профіль BFD для `color mpls` симетрично в шаблонах і концентратора, і філії.'
          ]
        },
        {
          symptom: 'Голосові дзвінки короткочасно перериваються кожні 15 хвилин, хоча втрати пінгів ISP становлять <0,5%',
          causes: [
            'Агресивні `hello-interval 100` / `multiplier 3` (300 мс) у публічному інтернеті різко реагують на звичайні 350-мс мікросплески оператора.'
          ],
          resolution: [
            'Послабте `biz-internet` до `hello-interval 1000` і `multiplier 5` (5 с) і дозвольте QoS згладжувати джитер до частки секунди замість розриву всього тунелю IPsec.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок таймерів BFD та уникнення коливань',
        objectives: [
          'Обчислити навантаження PPS на концентратор для 3 кандидатних профілів таймерів',
          'Спостерігати за узгодженою поведінкою таймерів на неузгоджених кінцевих точках'
        ],
        steps: [
          'Обчисліть двонаправлений PPS для концентратора на 500 майданчиків із двома WAN за `1000ms`, `500ms` та `200ms`.',
          'Налаштуйте `hello-interval 300` на Філії A і залиште концентратор на `1000ms`; перевірте узгоджений `tx-interval` через `show sdwan bfd sessions`.',
          'Встановіть `app-route-poll-interval 10000` та `app-route-multiplier 6` і підтвердьте, що збіжність SLA відповідає ~60 с.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому типові значення `app-route-poll-interval` (10 хв) × `app-route-multiplier` (6) у виробництві майже завжди зменшують?',
          a: 'B1-B2: Тому що 60 хвилин — це занадто повільно для реального перемикання голосу або SaaS. Деталі Senior: За типових значень AAR усереднює втрати/затримку/джитер упродовж цілої години перед перемиканням шляхів. Підприємства зазвичай зменшують `poll-interval` до `10,000–60,000 ms` із `multiplier 3–6`, щоб м’яке перемикання при деградації спрацьовувало за 60–180 секунд без реакції на поодинокі секундні збої.',
          difficulty: 'Senior'
        },
        {
          q: 'Коли два маршрутизатори SD-WAN мають різні налаштування BFD `hello-interval` на одному кольорі, яке значення перемагає?',
          a: 'B1-B2: Перемагає повільніший (більший) інтервал. Деталі Senior: За правилами узгодження RFC 5880 кожен вузол використовує максимум із власного бажаного мінімального інтервалу Tx і необхідного мінімального інтервалу Rx віддаленого вузла, гарантуючи, що жоден пристрій не буде засипаний зондами швидше, ніж здатен обробити.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку метрику слід перевірити перед погодженням `hello-interval 200` на маршрутизаторі-концентраторі ЦОД?',
          a: 'B1-B2: Загальну кількість активних тунелів і результуюче навантаження пакетів за секунду (PPS) на концентратор. Деталі Senior: Концентратор із 1500 тунелями на `200ms` обробляє `15,000 pps` у двох напрямках лише для BFD — плюс накладні витрати шифрування/розшифрування. Завжди перевіряйте паспортні межі масштабу платформи й тримайте схильні до джитеру публічні/LTE кольори на `1000ms+`.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому занадто агресивний таймер відмови BFD може погіршити досвід користувачів порівняно з 5-секундним таймером?',
          a: 'B1-B2: Він постійно розриває тунель на дрібних інтернет-затримках, ламаючи активні застосунки. Деталі Senior: Виведення TLOC із роботи змушує перебудовувати OMP/FIB і перекидає потоки посеред сеансу через асиметричні стани NAT різних ISP. Таймер у 3–5 секунд переживає короткочасні мікросплески, водночас швидко відновлюючись після справжніх обривів каналу.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Strojenie timerów BFD — `hello-interval`, `multiplier`, `app-route-multiplier` i tłumienie wahań',
      designBrief:
        'Oblicz bezpieczne wartości BFD hello/multiplier i timerów odpytywania AAR dla światłowodów, MPLS, łączy szerokopasmowych i LTE/satelitarnych, równoważąc zbieżność w ułamku sekundy i ryzyko masowych fałszywych przełączeń.',
      overview:
        'Domyślne timery BFD w SD-WAN (`hello-interval 1000` ms, `multiplier 7` = **7-sekundowy** timer martwy; `app-route-poll-interval 600000` ms = **10 min**, `app-route-multiplier 6`) są celowo zachowawcze, aby zapobiegać fałszywym wahaniom na niestabilnych łączach konsumenckich ISP. Architekci korporacyjni stroją timery **per kolor** — szybciej na czystym MPLS/światłowodzie, luźniej na LTE/satelicie o dużym jitterze — i skracają odpytywanie `app-route`, aby AAR reagował w dziesiątkach sekund zamiast godziny.',
      keyConcepts: [
        {
          term: 'Profile timerów dla każdego koloru',
          detail:
            'Stosuj odrębne ustawienia `bfd color <name>`: np. `mpls` (`hello-interval 300`, `multiplier 5` = 1,5 s), `biz-internet` (`hello-interval 1000`, `multiplier 5` = 5 s) oraz `lte` (`hello-interval 2000`, `multiplier 7` = 14 s), aby jitter w sieci komórkowej nigdy nie powodował wahań jak na światłowodzie.'
        },
        {
          term: 'Matematyka czasu reakcji AAR',
          detail:
            'AAR wykrywa trwałe naruszenie SLA po czasie **`app-route-poll-interval × app-route-multiplier`** (domyślnie `600s × 6 = 3,600s`!). Ustawienie `poll-interval 60000` ms (1 min) × `app-route-multiplier 3` skraca najgorszy czas wykrycia do **3 minut** (lub `10000 ms × 6 = 60s` w krytycznych głosowych sieciach WAN).'
        },
        {
          term: 'Tłumienie wahań i interakcja z `pmtu-discovery`',
          detail:
            'Zbyt agresywne timery BFD (<300 ms w publicznym internecie) wywołują **burze niestabilności tras**: 400-ms mikroskok zrywa tunel, przerzuca tysiące przepływów na zapas, po czym wraca po 2 sekundach — niszcząc stanowe sesje TCP/głos bardziej niż krótka retransmisja.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zasada wymiarowania CPU / PPS koncentratora',
          detail:
            'Przed globalnym obniżeniem `hello-interval` pomnóż `(Łączna liczba tuneli koncentratora) × (1000 / hello-interval_ms) × 2` (Tx + Rx). Koncentrator z 1000 tuneli przy `1000ms` obsługuje 2000 pps; przy `100ms` wartość ta skacze do **20 000 pps**, zagrażając stabilności płaszczyzny sterowania podczas skoków ruchu.'
        },
        {
          title: 'Asymetryczna negocjacja timerów',
          detail:
            'Podobnie jak w BFD z RFC 5880, dwa punkty końcowe negocjują **wolniejszy (większy)** `hello-interval` rozgłaszany przez którąkolwiek ze stron. Pamiętaj o tym, strojąc tylko jedną stronę: koncentrator z `1000ms` nie pozwoli oddziałowi skonfigurowanemu na `300ms` sondować szybciej niż `1000ms`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie schodź z `hello-interval` poniżej `1000ms` na publicznych łączach szerokopasmowych, LTE/5G czy satelitarnych GEO bez 7-dniowej bazowej telemetrii jittera dowodzącej, że transport jest w stanie to utrzymać.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Pilotażowo wdróż dostrojone profile BFD na 5–10 reprezentatywnych oddziałach każdego typu operatora na 48 godzin, obserwując `show sdwan bfd history` pod kątem przejść `Down` na dobę przed wdrożeniem przez politykę vManage. Wycofanie polega na przywróceniu domyślnego profilu `1000ms / 7`.'
        }
      ],
      cliTitles: [
        'Strojenie timerów BFD i App-Route per kolor (Simulated evidence)',
        'Walidacja wynegocjowanych timerów BFD i liczby wahań (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): Sesje MPLS pokazują `hello 300ms / mult 5` (wykrycie 1,5 s), `biz-internet` pokazuje `1000ms / mult 5` (5 s), `lte` pokazuje `2000ms / mult 7` (14 s), a `app-route` uśrednia 6×10 s = **60-sekundowe okno SLA**.',
      troubleshooting: [
        {
          symptom: 'Skonfigurowano `hello-interval 300` na MPLS w oddziale, ale `show sdwan bfd sessions` nadal wyświetla `1000ms`',
          causes: [
            'Zdalny router koncentratora ma wciąż skonfigurowane `hello-interval 1000`, a BFD negocjuje wolniejszą z obu wartości.'
          ],
          resolution: [
            'Zaktualizuj profil BFD dla `color mpls` symetrycznie w szablonach koncentratora i oddziału.'
          ]
        },
        {
          symptom: 'Połączenia głosowe przerywają krótko co 15 minut, mimo że straty pingów ISP wynoszą <0,5%',
          causes: [
            'Agresywne `hello-interval 100` / `multiplier 3` (300 ms) w publicznym internecie gwałtownie reaguje na typowe 350-ms mikroskoki operatora.'
          ],
          resolution: [
            'Złagodź `biz-internet` do `hello-interval 1000` oraz `multiplier 5` (5 s) i pozwól QoS obsłużyć subsekundowy jitter zamiast zrywania całego tunelu IPsec.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obliczanie timerów BFD i unikanie wahań',
        objectives: [
          'Obliczyć obciążenie PPS koncentratora dla 3 proponowanych profili timerów',
          'Zaobserwować negocjowane zachowanie timerów na niedopasowanych punktach końcowych'
        ],
        steps: [
          'Oblicz dwukierunkowy PPS dla koncentratora obsługującego 500 lokalizacji dual-WAN przy `1000ms`, `500ms` oraz `200ms`.',
          'Skonfiguruj `hello-interval 300` w Oddziale A i pozostaw Koncentrator na `1000ms`; zweryfikuj wynegocjowany `tx-interval` poleceniem `show sdwan bfd sessions`.',
          'Ustaw `app-route-poll-interval 10000` i `app-route-multiplier 6`, a następnie potwierdź, że zbieżność SLA odpowiada ~60 s.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego domyślne `app-route-poll-interval` (10 min) × `app-route-multiplier` (6) jest w produkcji niemal zawsze obniżane?',
          a: 'B1-B2: Ponieważ 60 minut to stanowczo za wolno na rzeczywiste przełączanie głosu lub SaaS. Szczegóły Senior: Przy wartościach domyślnych AAR uśrednia straty/opóźnienie/jitter przez całą godzinę przed zmianą ścieżek. Przedsiębiorstwa zazwyczaj obniżają `poll-interval` do `10,000–60,000 ms` z `multiplier 3–6`, aby przełączenie przy miękkiej degradacji następowało w ciągu 60–180 sekund bez reagowania na pojedyncze sekundowe wahnięcia.',
          difficulty: 'Senior'
        },
        {
          q: 'Gdy dwa routery SD-WAN mają różne ustawienia BFD `hello-interval` na tym samym kolorze, która wartość wygrywa?',
          a: 'B1-B2: Wygrywa wolniejszy (większy) interwał. Szczegóły Senior: Zgodnie z negocjacją RFC 5880 każdy węzeł przyjmuje maksimum z własnego pożądanego minimalnego interwału Tx i wymaganego przez zdalny węzeł minimalnego interwału Rx, gwarantując, że żadne urządzenie nie zostanie zasypane sondami szybciej, niż jest w stanie je obsłużyć.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką metrykę należy sprawdzić przed zatwierdzeniem `hello-interval 200` na routerze koncentratora DC?',
          a: 'B1-B2: Łączną liczbę aktywnych tuneli i wynikowe obciążenie pakietów na sekundę (PPS) na koncentratorze. Szczegóły Senior: Koncentrator z 1500 tunelami przy `200ms` obsługuje `15,000 pps` dwukierunkowo dla samego BFD — plus narzut szyfrowania/deszyfrowania. Zawsze sprawdzaj limity skali w dokumentacji platformy i utrzymuj podatne na jitter kolory publiczne/LTE na `1000ms+`.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zbyt agresywny timer martwego łącza BFD może pogorszyć odczucia użytkowników bardziej niż timer 5-sekundowy?',
          a: 'B1-B2: Nieustannie zrywa tunel przy drobnych zawahaniach internetu, przerywając aktywne aplikacje. Szczegóły Senior: Usunięcie TLOC wymusza rekonwergencję OMP/FIB oraz przełączanie w trakcie trwania przepływów przez asymetryczne stany NAT u ISP. Timer 3–5-sekundowy przetrwa przejściowe mikroskoki, wciąż szybko odzyskując łączność po prawdziwym zerwaniu łącza.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 11. sdwan5d1-ipsec-key-rotation-ike
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-ipsec-key-rotation-ike',
    {
      title: 'IPsec площини даних SD-WAN — обмін ключами через контролер, оновлення ключів і вікно захисту від повторів',
      designBrief:
        'Розберіть архітектуру IPsec без IKE у Cisco SD-WAN, де OMP/vSmart розподіляє симетричні ключі через DTLS/TLS. Доберіть інтервали оновлення ключів, Pairwise-Keying і розмір вікна захисту від повторів для середовищ QoS.',
      overview:
        'На відміну від застарілих VPN DMVPN/IOS IPsec, які запускають **IKEv1/IKEv2 (UDP 500/4500)** точка-точка між кожною парою маршрутизаторів, Cisco Catalyst SD-WAN **повністю усуває IKE** у стандартному режимі. Натомість кожен маршрутизатор генерує власний локальний ключ шифрування IPsec, передає його до vSmart усередині автентифікованого **маршруту OMP TLOC**, а vSmart відбиває ці ключі авторизованим вузлам — різко прискорюючи підняття тунелів і масштабуючись до тисяч майданчиків із мінімальними витратами на узгодження.',
      keyConcepts: [
        {
          term: 'Обмін ключами через контролер (без IKE)',
          detail:
            'Ключі площини даних генеруються локально за допомогою CSPRNG, шифруються всередині керівного сеансу DTLS/TLS до vSmart і переносяться як атрибути OMP TLOC (типово `aes-gcm-256`). Оскільки керівні сеанси використовують взаємну автентифікацію за сертифікатами X.509, вузли площини даних миттєво довіряють одне одному без рукостискань Phase 1/Phase 2.'
        },
        {
          term: 'Типове оновлення ключів (`rekey 86400`)',
          detail:
            'Кожен маршрутизатор автоматично оновлює свій локальний ключ IPsec кожні **24 години (`86400` секунд)** за замовчуванням. І старий, і новий ключі співіснують протягом короткого вікна перекриття, щоб пакети в польоті розшифровувалися без втрат і розриву потоків користувачів.'
        },
        {
          term: 'Вікно захисту від повторів і перевпорядкування QoS',
          detail:
            'Порядкові номери IPsec ESP захищають від атак повтору пакетів. Типове вікно захисту від повторів становить **512 пакетів** (`replay-window 512`). Коли агресивний QoS пріоритизує голос EF попереду трафіку AF/BE всередині **тієї самої** IPsec SA, масові пакети прибувають не по порядку й тихо відкидаються як «помилки повтору», якщо не розширити вікно (до `4096`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Pairwise-Keying (посилений захист / PFS)',
          detail:
            'Стандартний розподіл ключів через контролер теоретично дає змогу скомпрометованому вузлу бачити ключовий матеріал публічного TLOC іншого вузла, якщо вони ділять єдиний ключ отримувача. Увімкнення **Pairwise-Keying** (`pairwise-keying`) запускає легкий обмін ключами ECDH на кожну пару вузлів (PFS) поверх SD-WAN — усуваючи спільні ключі ціною трохи вищого навантаження CPU під час початкового встановлення тунелю.'
        },
        {
          title: 'Життєвий цикл SPI та перекриття без простою',
          detail:
            'Кожне оновлення ключа збільшує **SPI (Security Parameter Index)** і надсилає оновлення OMP TLOC. Отримувачі короткий час зберігають попередній SPI активним (пільговий період), щоб пакети, які вже прямують каналами WAN із великою затримкою, коректно розшифровувалися під час ротації.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Встановлення занадто малого `replay-window` на високошвидкісних каналах (>1 Гбіт/с) із багатокласовим QoS спричиняє тихе **падіння пропускної здатності TCP** через хибні відкидання захисту від повторів. І навпаки, повне вимкнення захисту від повторів не проходить аудити PCI/ISO/NIST.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевіряйте `show sdwan ipsec inbound-connections` і `show sdwan ipsec outbound-connections` після ввімкнення `pairwise-keying` або зміни `cipher`. Примітка: **усі** вузли, які спільно використовують колір TLOC, мають підтримувати налаштований шифр (`aes-gcm-256` проти `aes-256-cbc-integrity-sha1`).'
        }
      ],
      cliTitles: [
        'Налаштування оновлення ключів IPsec, шифру та вікна захисту від повторів (Simulated evidence)',
        'Перевірка активних IPsec SA, SPI та відкидань захисту від повторів (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan ipsec local-sa` підтверджує `aes-gcm-256`, `rekey 86400` та активні записи SPI, що відповідають `outbound-connections` віддалених вузлів. Під час сплесків багаточергового QoS лічильник відкидань захисту від повторів не зростає.',
      troubleshooting: [
        {
          symptom: 'Масова пропускна здатність TCP падає до кількох Мбіт/с, тоді як ping і голос залишаються чистими на 1-Гбіт/с каналі SD-WAN',
          causes: [
            'Багаточерговий QoS пріоритизує голос EF попереду масового трафіку BE всередині тієї самої IPsec SA, змінюючи порядок пакетів за межі типового вікна захисту від повторів `512`.'
          ],
          resolution: [
            'Перевірте `show crypto ipsec sa detail` на наявність відкидань `replay-window`; розширте `replay-window` до `1024` або `4096` (згідно з рекомендаціями RFC 6479) у `sdwan security ipsec`.'
          ]
        },
        {
          symptom: 'Нова філія не може побудувати тунелі IPsec до старіших маршрутизаторів після ввімкнення `pairwise-keying`',
          causes: [
            'На віддаленому пристрої працює старіший випуск ПЗ або не збігається прапорець підтримки `pairwise-keying`.'
          ],
          resolution: [
            'Переконайтеся, що всі залучені граничні вузли підтримують і мають увімкнений `pairwise-keying` на сумісних версіях, або поверніться до стандартного обміну ключами через OMP під час поетапних оновлень.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Спостереження за безшовною ротацією ключів IPsec і вікном повторів',
        objectives: [
          'Переглянути активні SPI та параметри шифрування без IKE',
          'Ініціювати оновлення ключів і переконатися у відсутності втрат пакетів ping'
        ],
        steps: [
          'Виконайте `show sdwan ipsec local-sa` та запишіть активний вихідний SPI.',
          'Тимчасово скоротіть `rekey` до `3600` (або викличте `request platform software sdwan ipsec rekey` у лабораторії) та спостерігайте за безперервним ping крізь тунель.',
          'Переконайтеся, що новий SPI з’являється в `show sdwan ipsec local-sa`, а старий SPI завершує роботу чисто з нульовою втратою пакетів.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому Cisco Catalyst SD-WAN не потребує IKEv1/IKEv2 між кожною парою маршрутизаторів філій?',
          a: 'B1-B2: Тому що vSmart безпечно розповсюджує ключі IPsec кожного маршрутизатора наявною автентифікованою площиною керування. Деталі Senior: Традиційний DMVPN вимагає `O(N²)` узгоджень IKE Phase 1/2 поверх UDP 500/4500. SD-WAN генерує ключі локально, анонсує їх як шифровані атрибути OMP TLOC усередині сеансів DTLS/TLS до vSmart і дає змогу вузлам миттєво встановлювати тунелі ESP одразу після отримання маршруту.',
          difficulty: 'Principal'
        },
        {
          q: 'Що спричиняє відкидання IPsec через захист від повторів на справному високошвидкісному каналі, який переносить і голос, і масовий трафік?',
          a: 'B1-B2: QoS відправляє голосові пакети попереду великих масових пакетів, через що масові пакети здаються системі IPsec «позачерговими». Деталі Senior: Усередині однієї ESP SA порядкові номери зростають суворо за порядком надсилання. Якщо голос EF обганяє сотні поставлених у чергу пакетів BE, ці пакети BE можуть опинитися за межами типового вікна захисту від повторів у `512` пакетів на приймачі й будуть тихо відкинуті. Збільшення `replay-window` до `1024–4096` усуває хибні спрацювання.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку перевагу безпеки додає `pairwise-keying` поверх стандартного IPsec у SD-WAN?',
          a: 'B1-B2: Він надає кожній парі маршрутизаторів власний унікальний ключ шифрування замість спільного ключа для багатьох вузлів. Деталі Senior: У стандартному режимі маршрутизатор використовує єдиний ключ приймання, анонсований через OMP, для всіх вузлів, що спілкуються з цим TLOC. `pairwise-keying` додає узгодження ключів ECDH/PFS для кожної пари вузлів, щоб компрометація одного маршрутизатора філії ніколи не розкривала ключовий матеріал інших філій.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому планове оновлення ключів IPsec кожні 24 години не обриває активні сеанси TCP?',
          a: 'B1-B2: Маршрутизатор короткий час тримає старий ключ активним одночасно з новим під час перемикання. Деталі Senior: Коли спрацьовує `rekey 86400`, через OMP анонсується новий SPI, тоді як попередній SPI залишається встановленим у вхідній таблиці SA протягом пільгового перекриття, дозволяючи пакетам, що вже шифрувалися в дорозі, плавно розшифруватися.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'IPsec płaszczyzny danych SD-WAN — wymiana kluczy przez kontroler, odnowienie kluczy i okno ochrony przed powtórzeniami',
      designBrief:
        'Przeanalizuj architekturę IPsec bez IKE w Cisco SD-WAN, w której OMP/vSmart rozsyła klucze symetryczne przez DTLS/TLS. Dobierz odstępy odnawiania kluczy, Pairwise-Keying i rozmiar okna ochrony przed powtórzeniami w środowiskach QoS.',
      overview:
        'W przeciwieństwie do starszych VPN DMVPN/IOS IPsec, które uruchamiają **IKEv1/IKEv2 (UDP 500/4500)** punkt-punkt między każdą parą routerów, Cisco Catalyst SD-WAN **całkowicie eliminuje IKE** w trybie standardowym. Zamiast tego każdy router generuje własny lokalny klucz szyfrowania IPsec, przesyła go do vSmart wewnątrz uwierzytelnionej **trasy OMP TLOC**, a vSmart rozsyła te klucze do autoryzowanych węzłów — radykalnie skracając czas zestawiania tuneli i skalując się do tysięcy lokalizacji przy minimalnym narzucie negocjacji.',
      keyConcepts: [
        {
          term: 'Wymiana kluczy za pośrednictwem kontrolera (bez IKE)',
          detail:
            'Klucze płaszczyzny danych są generowane lokalnie przez CSPRNG, szyfrowane wewnątrz sesji sterującej DTLS/TLS do vSmart i przenoszone jako atrybuty OMP TLOC (domyślnie `aes-gcm-256`). Ponieważ sesje sterujące wykorzystują wzajemne uwierzytelnianie certyfikatami X.509, węzły płaszczyzny danych natychmiast sobie ufają bez uzgodnień Phase 1/Phase 2.'
        },
        {
          term: 'Domyślne odnawianie kluczy (`rekey 86400`)',
          detail:
            'Każdy router domyślnie rotuje swój lokalny klucz IPsec automatycznie co **24 godziny (`86400` sekund)**. Zarówno stary, jak i nowy klucz współistnieją w krótkim oknie zakładki, dzięki czemu pakiety będące w locie są deszyfrowane bezstratnie bez zrywania przepływów użytkowników.'
        },
        {
          term: 'Okno ochrony przed powtórzeniami i zmiana kolejności przez QoS',
          detail:
            'Numery sekwencyjne IPsec ESP chronią przed atakami powtórzeniowymi. Domyślne okno ochrony przed powtórzeniami wynosi **512 pakietów** (`replay-window 512`). Gdy agresywny QoS priorytetyzuje głos EF przed ruchem AF/BE wewnątrz **tego samego** IPsec SA, pakiety masowe docierają poza kolejnością i są po cichu odrzucane jako „błędy powtórzeń”, jeśli nie rozszerzysz okna (do `4096`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Pairwise-Keying (wzmocnione bezpieczeństwo / PFS)',
          detail:
            'Standardowe rozsyłanie kluczy przez kontroler teoretycznie pozwala przejętemu węzłowi podejrzeć materiał kluczowy publicznego TLOC innego węzła przy współdzieleniu jednego klucza odbiorcy. Włączenie **Pairwise-Keying** (`pairwise-keying`) uruchamia lekką wymianę kluczy ECDH per para węzłów (PFS) na warstwie SD-WAN — eliminując współdzielone klucze kosztem nieco wyższego zużycia CPU przy początkowym zestawianiu tunelu.'
        },
        {
          title: 'Cykl życia SPI i bezprzerwowa zakładka',
          detail:
            'Każde odnowienie klucza zwiększa **SPI (Security Parameter Index)** i wysyła aktualizację OMP TLOC. Odbiorcy utrzymują poprzednie SPI aktywne przez krótki okres karencji, aby pakiety przemierzające już łącza WAN o wysokim opóźnieniu mogły zostać czysto odszyfrowane podczas rotacji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Ustawienie zbyt niskiego `replay-window` na szybkich łączach (>1 Gb/s) z wieloklasowym QoS powoduje ciche **załamanie przepustowości TCP** przez fałszywe odrzucenia ochrony przed powtórzeniami. Z kolei całkowite wyłączenie ochrony przed powtórzeniami powoduje niezaliczenie audytów PCI/ISO/NIST.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Zweryfikuj `show sdwan ipsec inbound-connections` i `show sdwan ipsec outbound-connections` po włączeniu `pairwise-keying` lub zmianie `cipher`. Uwaga: **wszystkie** węzły współdzielące kolor TLOC muszą obsługiwać skonfigurowany szyfr (`aes-gcm-256` wobec `aes-256-cbc-integrity-sha1`).'
        }
      ],
      cliTitles: [
        'Strojenie odnawiania kluczy IPsec, szyfru i okna ochrony przed powtórzeniami (Simulated evidence)',
        'Weryfikacja aktywnych IPsec SA, SPI i odrzuceń ochrony przed powtórzeniami (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show sdwan ipsec local-sa` potwierdza `aes-gcm-256`, `rekey 86400` oraz aktywne wpisy SPI odpowiadające `outbound-connections` zdalnych węzłów. Podczas skoków wielokolejkowego QoS nie przyrastają liczniki odrzuceń ochrony przed powtórzeniami.',
      troubleshooting: [
        {
          symptom: 'Przepustowość ruchu masowego TCP spada do kilku Mb/s, podczas gdy ping i głos pozostają czyste na łączu SD-WAN 1 Gb/s',
          causes: [
            'Wielokolejkowy QoS priorytetyzuje głos EF przed ruchem masowym BE w tym samym IPsec SA, zmieniając kolejność pakietów poza domyślne okno ochrony przed powtórzeniami `512`.'
          ],
          resolution: [
            'Sprawdź `show crypto ipsec sa detail` pod kątem odrzuceń `replay-window`; rozszerz `replay-window` do `1024` lub `4096` (zgodnie z zaleceniami RFC 6479) w sekcji `sdwan security ipsec`.'
          ]
        },
        {
          symptom: 'Nowy oddział nie może zbudować tuneli IPsec do starszych routerów po włączeniu `pairwise-keying`',
          causes: [
            'Zdalne urządzenie działa na starszym wydaniu oprogramowania lub ma niezgodną flagę obsługi `pairwise-keying`.'
          ],
          resolution: [
            'Upewnij się, że wszystkie uczestniczące węzły brzegowe obsługują i mają włączone `pairwise-keying` na zgodnych wersjach, lub wróć do standardowego rozsyłania kluczy przez OMP podczas etapowych aktualizacji.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obserwacja bezprzerwowej rotacji kluczy IPsec i okna powtórzeń',
        objectives: [
          'Zbadać aktywne SPI i parametry szyfrowania bez IKE',
          'Wywołać odnowienie kluczy i potwierdzić zerową utratę pakietów ping'
        ],
        steps: [
          'Uruchom `show sdwan ipsec local-sa` i zanotuj aktywny wychodzący SPI.',
          'Tymczasowo skróć `rekey` do `3600` (lub wywołaj `request platform software sdwan ipsec rekey` w laboratorium) i obserwuj ciągły ping przez tunel.',
          'Potwierdź, że nowy SPI pojawia się w `show sdwan ipsec local-sa`, a stary SPI wygasa czysto przy zerowej utracie pakietów.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego Cisco Catalyst SD-WAN nie potrzebuje IKEv1/IKEv2 między każdą parą routerów oddziałowych?',
          a: 'B1-B2: Ponieważ vSmart bezpiecznie rozsyła klucze IPsec każdego routera przez istniejącą uwierzytelnioną płaszczyznę sterowania. Szczegóły Senior: Tradycyjny DMVPN wymaga `O(N²)` negocjacji IKE Phase 1/2 po UDP 500/4500. SD-WAN generuje klucze lokalnie, rozgłasza je jako szyfrowane atrybuty OMP TLOC wewnątrz sesji DTLS/TLS do vSmart i pozwala węzłom natychmiast zestawiać tunele ESP po otrzymaniu trasy.',
          difficulty: 'Principal'
        },
        {
          q: 'Co powoduje odrzucenia ochrony przed powtórzeniami IPsec na sprawnym szybkim łączu przenoszącym zarówno głos, jak i ruch masowy?',
          a: 'B1-B2: QoS wysyła pakiety głosowe przed dużymi pakietami masowymi, przez co pakiety masowe wyglądają dla IPsec jak dostarczone „poza kolejnością”. Szczegóły Senior: Wewnątrz jednego ESP SA numery sekwencyjne rosną ściśle według kolejności wysyłania. Jeśli głos EF wyprzedza setki zakolejkowanych pakietów BE, te pakiety BE mogą wypaść poza domyślne `512`-pakietowe okno ochrony przed powtórzeniami po stronie odbiorcy i zostać po cichu odrzucone. Podniesienie `replay-window` do `1024–4096` eliminuje fałszywe odrzucenia.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką korzyść w zakresie bezpieczeństwa wnosi `pairwise-keying` ponad standardowy IPsec w SD-WAN?',
          a: 'B1-B2: Zapewnia każdej parze routerów własny unikalny klucz szyfrowania zamiast współdzielenia jednego klucza między wieloma węzłami. Szczegóły Senior: W trybie standardowym router używa pojedynczego klucza odbiorczego rozgłoszonego przez OMP dla wszystkich węzłów łączących się z tym TLOC. `pairwise-keying` dodaje negocjację kluczy ECDH/PFS per para węzłów, dzięki czemu przejęcie jednego routera oddziałowego nigdy nie ujawnia materiału kluczowego innych oddziałów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego zaplanowane 24-godzinne odnowienia kluczy IPsec nie zrywają aktywnych sesji TCP?',
          a: 'B1-B2: Router przez chwilę utrzymuje stary klucz aktywny równolegle z nowym kluczem podczas przełączenia. Szczegóły Senior: Gdy uruchamia się `rekey 86400`, nowy SPI jest rozgłaszany przez OMP, podczas gdy poprzedni SPI pozostaje zainstalowany w przychodzącej tablicy SA przez okres karencji, umożliwiając płynne odszyfrowanie pakietów będących w locie.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // 12. sdwan5d1-mtu-pmtud-mss-clamping
  // =========================================================================
  regTopic(
    'cisco',
    'sdwan5d1-mtu-pmtud-mss-clamping',
    {
      title: 'MTU оверлею, запас на заголовки IPsec, PMTUD та обмеження TCP MSS для різних транспортів',
      designBrief:
        'Точно розрахуйте накладні витрати IPsec/NAT-T/VLAN/PPPoE на пакет для різних каналів WAN і впровадьте передбачуване поєднання PMTUD та обмеження TCP MSS, щоб усунути зависання через непомітну втрату пакетів.',
      overview:
        'Інкапсуляція оверлею додає **54–90+ байтів** до кожного пакета (зовнішній заголовок IP + UDP NAT-T + заголовок ESP + IV + ICV + вирівнювання + опційні PPPoE/QinQ). На стандартному широкосмуговому каналі WAN із `1500` байтами кадр TCP користувача на `1500` байтів із `DF=1` тихо потрапляє в **чорну діру PMTUD**, щоразу коли проміжні міжмережеві екрани відкидають ICMP `Fragmentation Needed` (Type 3, Code 4). Правильне **бюджетування MTU, PMTUD і обмеження TCP MSS** усувають загадкові зависання вебзастосунків, збої рукостискання TLS та зупинки Citrix/SQL.',
      keyConcepts: [
        {
          term: 'Бюджет накладних витрат у найгіршому випадку (IPv4 IPsec + NAT-T)',
          detail:
            'Зовнішній IPv4 (`20B`) + UDP NAT-T (`8B`) + заголовок ESP (`8B`) + AES-GCM IV (`8B`) + тег ICV (`16B`) + трейлер/вирівнювання ESP (`~14–18B`) = **~74–78 байтів** (плюс `8B`, якщо є PPPoE!). На каналі ISP `1500B` ефективний внутрішній MTU корисного навантаження падає до **`1422B`–`1414B`**.'
        },
        {
          term: 'Формула обмеження TCP MSS',
          detail:
            'Ефективний TCP MSS = `Внутрішній MTU - 20B (IP) - 20B (TCP)`. За безпечного внутрішнього MTU `1400B` (що залишає запас для міток PPPoE/MPLS) обмеження **`ip tcp adjust-mss 1360`** гарантує, що сегменти TCP ніколи не перевищать MTU шляху — навіть коли повідомлення ICMP PMTUD блокуються вище за потоком.'
        },
        {
          term: 'PMTUD (`pmtu-discovery`) проти не-TCP трафіку',
          detail:
            'Обмеження MSS виправляє лише **TCP**; **UDP** (DTLS, QUIC/HTTP3, VoIP RTP, Kerberos, DNSSEC) покладається на зовнішню/внутрішню фрагментацію або механізм **SD-WAN `pmtu-discovery`**, увімкнений для кожного кольору в `sdwan color <name> pmtu-discovery`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Пастка асиметричного MTU у змішаних транспортах',
          detail:
            'Маршрутизатор філії з MPLS (`1500B` L3) і PPPoE DSL (`1492B` L3) має **різний** ефективний внутрішній MTU на кожному шляху. Завжди обмежуйте TCP MSS за **найменшим спільним знаменником** серед активних транспортів майданчика (зазвичай `1350`–`1360`), щоб перемикання AAR з MPLS на PPPoE ніколи не ламало наявні довготривалі сеанси TCP.'
        },
        {
          title: 'MTU фізичного інтерфейсу проти MTU тунелю',
          detail:
            'Залишайте фізичні Ethernet-інтерфейси WAN на `1500` (якщо оператор за контрактом не підтверджує підтримку jumbo-кадрів наскрізно). Залишайте MTU `Tunnel` динамічним з увімкненим `pmtu-discovery` та явно обмежуйте MSS на інтерфейсі **Tunnel** або **LAN сервісного VPN**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Ніколи не задавайте `ip tcp adjust-mss` вищим за `1380` на широкосмуговому/LTE оверлеї. Значення `1460` повністю вимикає захист, повертаючи тихі зависання TLS/HTTPS, за яких малі пінги ICMP проходять.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Перевіряйте серії пакетів із бітом DF (`ping <dest> size 1372 df-bit`) до та після зміни MSS/MTU; тримайте `pmtu-discovery` увімкненим як страховку для потоків UDP.'
        }
      ],
      cliTitles: [
        'Конфігурація обмеження MSS на тунелі та PMTUD (Simulated evidence)',
        'Перевірка серією DF-bit та аудит лічильників фрагментації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping vrf 10 10.10.200.10 size 1372 df-bit` (загальний IP-пакет 1400B із 28B заголовків ICMP+IP) проходить `5/5`. `show interfaces Tunnel1` відображає динамічно виявлений MTU ~`1420–1426` байтів із нульовими небажаними втратами через фрагментацію.',
      troubleshooting: [
        {
          symptom: 'Малі пінги та DNS працюють крізь SD-WAN, але сторінки HTTPS зависають на обміні TLS ServerHello / Certificate і RDP замерзає',
          causes: [
            'Класична **чорна діра PMTUD**: повнорозмірні пакети TCP `1500B` (`DF=1`) перевищують MTU інкапсульованого тунелю, а зовнішній міжмережевий екран відкидає ICMP Type 3 Code 4.'
          ],
          resolution: [
            'Застосуйте `ip tcp adjust-mss 1360` на інтерфейсах Tunnel/LAN і переконайтеся, що `pmtu-discovery` увімкнено в `sdwan color <name>`.'
          ]
        },
        {
          symptom: 'Великі пакети UDP Kerberos/QUIC періодично не проходять лише через резервний канал PPPoE',
          causes: [
            'PPPoE віднімає додаткові `8 байтів` (`1492B` WAN MTU), опускаючи придатне внутрішнє корисне навантаження нижче MTU основного каналу.'
          ],
          resolution: [
            'Дозвольте фрагментацію для зовнішніх заголовків із DF=0 там, де це потрібно, переконайтеся, що `pmtu-discovery` визначає зменшений MTU шляху `1414B`, і обмежте TCP MSS до `1350` на майданчиках зі змішаними PPPoE/оптикою.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: Точний бюджет IPsec MTU і перевірка з бітом DF',
        objectives: [
          'Виміряти точне максимальне корисне навантаження з бітом DF крізь тунель IPsec SD-WAN',
          'Підтвердити, що обмеження TCP MSS усуває зависання при заблокованому ICMP Unreachable'
        ],
        steps: [
          'Виконайте поступовий `ping vrf 10 <remote> size <N> df-bit` від `1350` до `1460`, щоб точно визначити внутрішній MTU тунелю.',
          'Застосуйте `ip tcp adjust-mss 1360` на `Tunnel1` і перевірте за допомогою захоплення пакетів, що TCP SYN несе `MSS=1360`.',
          'Переконайтеся, що `show sdwan tunnel statistics` показує точний виявлений PMTU для кожного кольору.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому пінги та малі вебзапити проходять через SD-WAN, тоді як рукостискання TLS і завантаження файлів повністю зависають?',
          a: 'B1-B2: Великі пакети впираються в обмеження MTU IPsec і тихо відкидаються (чорна діра PMTUD). Деталі Senior: Інкапсуляція додає ~74–82 байти на каналі ISP `1500B`. Малі пінги проходять легко, але пакети TCP `1500B` із `DF=1` перевищують MTU тунелю. Коли проміжні міжмережеві екрани блокують ICMP `Fragmentation Needed` (Type 3, Code 4), кінцеві вузли ніколи не дізнаються про потребу зменшити пакети.',
          difficulty: 'Senior'
        },
        {
          q: 'Як обчислити безпечне значення `ip tcp adjust-mss` для змішаного оверлею broadband + PPPoE SD-WAN?',
          a: 'B1-B2: Візьміть найменший MTU тунелю й відніміть 40 байтів (на заголовки IP і TCP). Деталі Senior: На каналі PPPoE `1492B` мінус ~`80B` накладних витрат IPsec/NAT-T внутрішній MTU становить ~`1412B` (`MSS 1372`). Додавання запасу безпеки для міток VLAN/MPLS дає стандартне значення **`ip tcp adjust-mss 1360`** (або `1350` для особливо консервативних змішаних середовищ).',
          difficulty: 'Senior'
        },
        {
          q: 'Чи вирішує `ip tcp adjust-mss 1360` проблеми MTU для VoIP, QUIC/HTTP3 або Kerberos поверх UDP?',
          a: 'B1-B2: Ні, обмеження MSS переписує лише пакети TCP SYN — а не UDP. Деталі Senior: Застосунки UDP мають покладатися на **`pmtu-discovery`** у SD-WAN, коректну поведінку зовнішньої/внутрішньої фрагментації або налаштування розміру на рівні застосунку (наприклад, перехід Kerberos на TCP), оскільки UDP не має рукостискання SYN для переписування.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо філія має MPLS (1500B) і PPPoE DSL (1492B), на який MTU має орієнтуватися ваша політика обмеження MSS?',
          a: 'B1-B2: Завжди обмежуйте за **меншим** каналом (PPPoE), щоб перемикання не розривало активні сеанси TCP. Деталі Senior: Наявний сеанс TCP, узгоджений із `MSS 1380` на MPLS, раптово потрапить у чорну діру, якщо AAR перекине його на канал PPPoE `1492B`, чий внутрішній MTU нижчий. Послідовне обмеження до `1350–1360` гарантує безшовне перемикання транспорту посеред потоку.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'MTU nakładki, zapas na nagłówki IPsec, PMTUD i ograniczanie TCP MSS dla różnych transportów',
      designBrief:
        'Oblicz dokładny narzut IPsec/NAT-T/VLAN/PPPoE na pakiet dla różnych łączy WAN i wprowadź przewidywalne połączenie PMTUD z ograniczaniem TCP MSS, aby usunąć zastoje wynikające z niezauważalnej utraty pakietów.',
      overview:
        'Enkapsulacja nakładki dodaje **54–90+ bajtów** do każdego pakietu (zewnętrzny nagłówek IP + UDP NAT-T + nagłówek ESP + IV + ICV + dopełnienie + opcjonalne PPPoE/QinQ). Na standardowym szerokopasmowym łączu WAN `1500` bajtów ramka TCP użytkownika o rozmiarze `1500` bajtów z `DF=1` po cichu wpada w **czarną dziurę PMTUD**, gdy pośrednie zapory odrzucają komunikaty ICMP `Fragmentation Needed` (Type 3, Code 4). Prawidłowe **budżetowanie MTU, PMTUD i ograniczanie TCP MSS** eliminują zagadkowe zastoje aplikacji webowych, błędy uzgadniania TLS oraz zawieszenia Citrix/SQL.',
      keyConcepts: [
        {
          term: 'Budżet narzutu w najgorszym przypadku (IPv4 IPsec + NAT-T)',
          detail:
            'Zewnętrzny IPv4 (`20B`) + UDP NAT-T (`8B`) + nagłówek ESP (`8B`) + AES-GCM IV (`8B`) + znacznik ICV (`16B`) + stopka/dopełnienie ESP (`~14–18B`) = **~74–78 bajtów** (plus `8B`, jeśli występuje PPPoE!). Na łączu ISP `1500B` efektywne wewnętrzne MTU ładunku spada do **`1422B`–`1414B`**.'
        },
        {
          term: 'Wzór na ograniczanie TCP MSS',
          detail:
            'Efektywne TCP MSS = `Wewnętrzne MTU - 20B (IP) - 20B (TCP)`. Przy bezpiecznym wewnętrznym MTU `1400B` (pozostawiającym zapas na etykiety PPPoE/MPLS) wymuszenie **`ip tcp adjust-mss 1360`** gwarantuje, że segmenty TCP nigdy nie przekroczą MTU ścieżki — nawet gdy komunikaty ICMP PMTUD są blokowane wyżej.'
        },
        {
          term: 'PMTUD (`pmtu-discovery`) a ruch inny niż TCP',
          detail:
            'Ograniczanie MSS naprawia wyłącznie **TCP**; **UDP** (DTLS, QUIC/HTTP3, VoIP RTP, Kerberos, DNSSEC) polega na fragmentacji zewnętrznej/wewnętrznej lub na **SD-WAN `pmtu-discovery`** włączanym dla każdego koloru w `sdwan color <name> pmtu-discovery`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Pułapka asymetrycznego MTU przy mieszanych transportach',
          detail:
            'Router oddziału z MPLS (`1500B` L3) i PPPoE DSL (`1492B` L3) doświadcza **różnych** efektywnych wewnętrznych MTU na każdej ścieżce. Zawsze ograniczaj TCP MSS do **najmniejszego wspólnego mianownika** wśród aktywnych transportów lokalizacji (zwykle `1350`–`1360`), aby przełączenie AAR z MPLS na PPPoE nigdy nie zerwało istniejących długotrwałych sesji TCP.'
        },
        {
          title: 'MTU interfejsu fizycznego a MTU tunelu',
          detail:
            'Utrzymuj fizyczne interfejsy Ethernet WAN na `1500` (chyba że operator umownie potwierdza obsługę ramek jumbo od końca do końca). Pozostaw MTU interfejsu `Tunnel` dynamiczne z włączonym `pmtu-discovery` i jawnie ograniczaj MSS na interfejsie **Tunnel** lub **LAN usługowego VPN**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Nigdy nie ustawiaj `ip tcp adjust-mss` powyżej `1380` na nakładce szerokopasmowej/LTE. Ustawienie na `1460` całkowicie wyłącza ochronę, odtwarzając ciche zastoje TLS/HTTPS, przy których małe pingi ICMP przechodzą.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian',
          detail:
            'Sprawdzaj pakiety z bitem DF (`ping <dest> size 1372 df-bit`) przed zmianą MSS/MTU i po niej; utrzymuj `pmtu-discovery` włączone jako zabezpieczenie dla przepływów UDP.'
        }
      ],
      cliTitles: [
        'Konfiguracja ograniczania MSS na tunelu i PMTUD (Simulated evidence)',
        'Test pakietem z bitem DF i audyt liczników fragmentacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `ping vrf 10 10.10.200.10 size 1372 df-bit` (pakiet IP o łącznym rozmiarze 1400B z 28B nagłówków ICMP+IP) przechodzi `5/5`. `show interfaces Tunnel1` odzwierciedla dynamicznie wykryte MTU ~`1420–1426` bajtów bez nieoczekiwanych odrzuceń z powodu fragmentacji.',
      troubleshooting: [
        {
          symptom: 'Małe pingi i DNS działają przez SD-WAN, lecz strony HTTPS zawieszają się na wymianie TLS ServerHello / Certificate, a RDP zamiera',
          causes: [
            'Klasyczna **czarna dziura PMTUD**: pełnowymiarowe pakiety TCP `1500B` (`DF=1`) przekraczają MTU enkapsulowanego tunelu, a nadrzędna zapora odrzuca ICMP Type 3 Code 4.'
          ],
          resolution: [
            'Zastosuj `ip tcp adjust-mss 1360` na interfejsach Tunnel/LAN i sprawdź, czy `pmtu-discovery` jest włączone pod `sdwan color <name>`.'
          ]
        },
        {
          symptom: 'Duże pakiety UDP Kerberos/QUIC okresowo zawodzą wyłącznie na łączu zapasowym PPPoE',
          causes: [
            'PPPoE odejmuje dodatkowe `8 bajtów` (`1492B` WAN MTU), obniżając użyteczny ładunek wewnętrzny poniżej MTU łącza podstawowego.'
          ],
          resolution: [
            'Zezwól na fragmentację dla nagłówków zewnętrznych z DF=0 tam, gdzie jest wymagana, zweryfikuj, czy `pmtu-discovery` poznaje zmniejszone MTU ścieżki `1414B`, i ogranicz TCP MSS do `1350` w lokalizacjach z mieszanym PPPoE/światłowodem.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dokładny budżet IPsec MTU i weryfikacja z bitem DF',
        objectives: [
          'Zmierzyć dokładny maksymalny ładunek z bitem DF przez tunel IPsec SD-WAN',
          'Potwierdzić, że ograniczanie TCP MSS eliminuje zastoje przy zablokowanym ICMP Unreachable'
        ],
        steps: [
          'Uruchom przyrostowy `ping vrf 10 <remote> size <N> df-bit` od `1350` do `1460`, aby dokładnie wyznaczyć wewnętrzne MTU tunelu.',
          'Zastosuj `ip tcp adjust-mss 1360` na `Tunnel1` i zweryfikuj przez przechwycenie pakietów, że TCP SYN przenosi `MSS=1360`.',
          'Sprawdź, czy `show sdwan tunnel statistics` raportuje dokładne wykryte PMTU dla każdego koloru.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego pingi i małe żądania HTTP przechodzą przez SD-WAN, podczas gdy uzgadnianie TLS i przesyłanie plików całkowicie się zawieszają?',
          a: 'B1-B2: Duże pakiety trafiają na limit MTU IPsec i są po cichu odrzucane (czarna dziura PMTUD). Szczegóły Senior: Enkapsulacja dodaje ~74–82 bajty na łączu ISP `1500B`. Małe pingi mieszczą się bez trudu, lecz pakiety TCP `1500B` z `DF=1` przekraczają MTU tunelu. Gdy pośrednie zapory blokują komunikaty ICMP `Fragmentation Needed` (Type 3, Code 4), punkty końcowe nigdy nie dowiadują się o konieczności zmniejszenia pakietów.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak obliczyć bezpieczną wartość `ip tcp adjust-mss` dla mieszanej nakładki szerokopasmowej + PPPoE SD-WAN?',
          a: 'B1-B2: Weź najmniejsze MTU tunelu i odejmij 40 bajtów (na nagłówki IP i TCP). Szczegóły Senior: Na łączu PPPoE `1492B` minus ~`80B` narzutu IPsec/NAT-T wewnętrzne MTU wynosi ~`1412B` (`MSS 1372`). Dodanie marginesu bezpieczeństwa na etykiety VLAN/MPLS daje standardową wartość **`ip tcp adjust-mss 1360`** (lub `1350` w szczególnie konserwatywnych środowiskach mieszanych).',
          difficulty: 'Senior'
        },
        {
          q: 'Czy `ip tcp adjust-mss 1360` rozwiązuje problemy z MTU dla VoIP, QUIC/HTTP3 lub Kerberosa po UDP?',
          a: 'B1-B2: Nie, ograniczanie MSS przepisuje wyłącznie pakiety TCP SYN — nie UDP. Szczegóły Senior: Aplikacje UDP muszą polegać na **`pmtu-discovery`** w SD-WAN, właściwym zachowaniu fragmentacji zewnętrznej/wewnętrznej albo ustawieniach rozmiaru po stronie aplikacji (jak przejście Kerberosa na TCP), ponieważ UDP nie ma uzgadniania SYN do przepisania.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli oddział ma MPLS (1500B) oraz PPPoE DSL (1492B), którym MTU powinna kierować się polityka ograniczania MSS?',
          a: 'B1-B2: Zawsze ograniczaj według **mniejszego** łącza (PPPoE), aby przełączenie awaryjne nie zrywało aktywnych sesji TCP. Szczegóły Senior: Nawiązana sesja TCP wynegocjowana z `MSS 1380` na MPLS nagle wpadnie w czarną dziurę, jeśli AAR przeniesie ją na łącze PPPoE `1492B`, którego wewnętrzne MTU jest niższe. Spójne ograniczanie do `1350–1360` gwarantuje płynne przełączanie transportu w trakcie trwania przepływu.',
          difficulty: 'Senior'
        }
      ]
    }
  );
})();
