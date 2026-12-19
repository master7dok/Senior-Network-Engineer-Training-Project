// Batch 5C.2 Cisco Catalyst Center Expert Engineering — Module 1 Localization (Category + Subcats 1–3, 16 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, Maglev identifiers, API paths, JSON keys & technical acronyms in English.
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

  const regCat = (vendorId, id, ukCat, plCat) => {
    ensureVendor('uk', vendorId).categories[id] = ukCat;
    ensureVendor('pl', vendorId).categories[id] = plCat;
  };

  const regSub = (vendorId, id, ukSub, plSub) => {
    ensureVendor('uk', vendorId).subcategories[id] = ukSub;
    ensureVendor('pl', vendorId).subcategories[id] = plSub;
  };

  const regTopic = (vendorId, id, ukTopic, plTopic) => {
    ensureVendor('uk', vendorId).topics[id] = ukTopic;
    ensureVendor('pl', vendorId).topics[id] = plTopic;
  };

  regCat(
    'cisco',
    'catalyst-center-masterclass',
    {
      name: 'Інженерія Catalyst Center корпоративного рівня (2.3.7.x / 3.x)',
      summary:
        'Повна інженерна майстерність рівня Principal щодо Cisco Catalyst Center (колишній DNA Center): архітектура кластера, ієрархія 50 майданчиків, звірка логічних та фізичних стеків, хвилі оновлень SWIM на 2 000 світчів, криміналістика Assurance, REST API, інтеграції та підготовка до співбесід.'
    },
    {
      name: 'Inżynieria Catalyst Center klasy Enterprise (2.3.7.x / 3.x)',
      summary:
        'Pełna ekspertyza na poziomie Principal dla Cisco Catalyst Center (dawniej DNA Center): architektura klastra, hierarchia 50 lokalizacji, uzgadnianie stosów logicznych i fizycznych, fale SWIM dla 2 000 przełączników, diagnostyka Assurance, REST API, integracje oraz obrona na rozmowach.'
    }
  );

  regSub(
    'cisco',
    'catc-arch-ha-dr',
    {
      name: 'Архітектура, аплаєнси, 3-NIC мережа, HA і DR',
      summary:
        'Еволюція DNAC у Catalyst Center, мікросервіси Maglev/Kubernetes, сайзинг DN2/DN3/DN4 проти Virtual ESXi/AWS/Azure/KVM, маршрутизація 3-NIC, кворум 3-Node HA, ліцензування, бекапи й Global Manager.'
    },
    {
      name: 'Architektura, urządzenia, sieć 3-NIC, HA i DR',
      summary:
        'Ewolucja DNAC w Catalyst Center, mikroserwisy Maglev/Kubernetes, wymiarowanie DN2/DN3/DN4 vs Virtual ESXi/AWS/Azure/KVM, routing 3-NIC, kworum 3-Node HA, licencjonowanie, kopie zapasowe oraz Global Manager.'
    }
  );

  regSub(
    'cisco',
    'catc-hierarchy-design',
    {
      name: 'Ієрархія мережі, успадкування та мультисайтовий дизайн',
      summary:
        'Моделювання Global-Area-Building-Floor, пули IP-адрес, успадкування та перевизначення DNS/DHCP/NTP/AAA/Syslog/SNMP, інтеграція M&A та масштаб 50 виробничих майданчиків.'
    },
    {
      name: 'Hierarchia sieci, dziedziczenie i projekt wielooddziałowy',
      summary:
        'Modelowanie Global-Area-Building-Floor, pule adresów IP, dziedziczenie i nadpisania DNS/DHCP/NTP/AAA/Syslog/SNMP, asymilacja M&A oraz skala 50 zakładów.'
    }
  );

  regSub(
    'cisco',
    'catc-discovery-inventory',
    {
      name: 'Авторизований Discovery та звірка операційного інвентарю',
      summary:
        'Контроль меж Discovery, Reachable проти Partial Collection Failure, звірка логічних пристроїв і фізичних шасі StackWise/SVL, гігієна RMA/дублікатів і керування обліковими даними.'
    },
    {
      name: 'Autoryzowany Discovery i uzgadnianie inwentarza operacyjnego',
      summary:
        'Zarządzanie zakresem Discovery, Reachable vs Partial Collection Failure, uzgadnianie logicznych urządzeń z podwoziami StackWise/SVL, higiena RMA/duplikatów oraz kontrola uprawnień.'
    }
  );

  // =========================================================================
  // 1. catc-arch-evolution-maglev-services
  // =========================================================================
  regTopic(
    'cisco',
    'catc-arch-evolution-maglev-services',
    {
      title: 'Архітектура Catalyst Center, спадщина назв DNA Center та площина керування Maglev/Kubernetes',
      designBrief:
        'Розібрати внутрішню архітектуру Cisco Catalyst Center: мікросервіси Maglev + Kubernetes, шлюз Kong API, сховища PostgreSQL/Neo4j/Cassandra та жорстке відділення площини керування від площини передачі даних.',
      overview:
        'Після ребрендингу з **Cisco DNA Center (DNAC)** на **Cisco Catalyst Center** (починаючи з 2.3.7+) контролер зберіг шляхи `/dna/intent/api/` та утиліти `maglev`/`magctl` для повної зворотної сумісності. Під вебінтерфейсом працює середовище **Maglev**, що оркеструє мікросервіси Kubernetes: запити йдуть через Kong Gateway, інвентар зберігається в PostgreSQL + графі Neo4j, а Assurance приймає високошвидкісні потоки NetFlow/Syslog/MDT.',
      keyConcepts: [
        {
          term: 'Спадковість DNA Center у Catalyst Center 2.3.7 / 3.x',
          detail: 'Інтерфейс і документація носять назву Catalyst Center, але REST URI (`/dna/intent/api/v1/*`, `/dna/system/api/v1/*`), SKU аплаєнсів (`DN3`/`DN4`) та CLI (`magctl`, `maglev`) не змінювалися, щоб не зламати існуючу автоматизацію клієнтів.'
        },
        {
          term: 'Відокремлення площини керування (Management Plane) від пересилання (Data Plane)',
          detail: 'Catalyst Center — це суворо out-of-band управління та аналітика Assurance. Комутація Catalyst 9000, маршрутизація OSPF/BGP та навіть LISP/VXLAN площини SD-Access продовжують працювати, якщо аплаєнс перезавантажиться або зникне.'
        },
        {
          term: 'Основні домени мікросервісів (Maglev Namespaces)',
          detail: 'Навантаження поділено між `fusion` (Design/Inventory/SWIM/PnP/Templates), `ndp`/`maglev-system` (Network Data Platform / аналітика телеметрії Assurance) та шлюзом Kong API.'
        }
      ],
      architectureDetails: [
        'Ланцюжок залежностей сервісів: Discovery/Collection записують логічні й топологічні звʼязки до реляційних та графових сховищ, із яких потім читають Provision/SWIM/Templates; переповнення `/data/maglev` або збій NTP ламає синхронізацію раніше, ніж GUI покаже попередження.',
        'У 1- і 3-вузлових кластерах внутрішні Pod/Service CIDR (`169.254.x.x` чи типові підмережі кластера) НІКОЛИ не повинні перекриватися з корпоративними LAN/WAN RFC 1918 або андерлей-пулами SD-Access.',
        'Передумова та ризик: ніколи вручну не редагуйте таблиці PostgreSQL і не видаляйте хаотично поди через `kubectl` чи параметри Docker/containerd на оболонці `maglev` без вказівок Cisco TAC — непідтримувані правки зривають майбутні міграції.',
        'Детермінований відкат: у разі тимчасового зависання подів спершу зберіть діагностику `magctl appstack status` та `rca` перед узгодженим рестартом; тримайте позавузлові бекапи перед кожним оновленням.'
      ],
      cliTitles: [
        'Перевірка стану кластера та сервісів Maglev (Catalyst Center 2.3.7.x / 3.x CLI)',
        'Чеклист перевірки ізоляції площини керування та площини даних'
      ],
      expected:
        'Simulated evidence: `magctl node display` та `magctl service status -a` підтверджують збіжність кластера Maglev, тоді як проходження трафіку OSPF/BGP/802.1X у кампусі лишається незмінним під час робіт на контролері.',
      comparisonTable: {
        title: 'Спадщина DNA Center проти реалій Catalyst Center 2.3.7.x / 3.x',
        headers: ['Рівень / Компонент', 'Історичне посилання DNAC', 'Статус у Catalyst Center 2.3.7.x / 3.x'],
        rows: [
          ['База Northbound API', '`/dna/intent/api/v1/*`', 'Збережено ідентично (`/dna/intent/api/v1/*` і `v2/*`)'],
          ['CLI аплаєнса', '`maglev` / `magctl` на SSH 2222', 'Збережено ідентично на Gen3/Gen4/Virtual'],
          ['Покоління заліза', 'DN1 (M4 EoL) / DN2 (M5 EoS)', 'DN3 (UCS M6, оголошено EoS) / DN4 (UCS C225 M8, 3.x)'],
          ['Віртуальні платформи', 'Обмежений лабораторний OVA у ранніх версіях', 'ESXi 7.0+ OVA, AWS, Azure (3.1+), Ubuntu KVM (3.2.3+)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI повертає HTTP 502/503 Bad Gateway, поки світчі пінгуються нормально',
          causes: ['Kong живий, але поди `fusion` чи PostgreSQL впали через заповнений `/data/maglev` або конфлікт CIDR кластера.', 'Після живлення ще не минуло вікно збіжності Maglev StatefulSets (30–45 хв).'],
          resolution: ['Зайдіть по SSH TCP/2222 (`maglev`), перевірте `magctl node display`, `magctl service status -a` та `df -h`.', 'Дочекайтеся повних 30–45 хв після холодного старту; приберіть старі локальні архіви RCA, якщо `/data` >85%.']
        },
        {
          symptom: 'Самописний скрипт отримує 404 на шляху `/catalyst-center/api/v1/`',
          causes: ['Розробник припустив, що перейменування продукту змінило шляхи REST URI з `/dna/intent/api/v1/...`.'],
          resolution: ['Поверніть задокументовані `/dna/system/api/v1/auth/token` та `/dna/intent/api/v1/...` згідно зі специфікацією DevNet.']
        }
      ],
      interviewQA: [
        {
          q: 'Якщо наш 3-вузловий кластер Catalyst Center повністю вимкнеться на 4 години, що зламається на 50 заводах?',
          a: 'B1-B2: Продуктивний трафік не зупиниться — комутатори та AP продовжать пересилати пакети. Детальніше рівня Senior: Catalyst Center виконує виключно out-of-band управління та аналітику. Комутація L2, OSPF/BGP, автентифікація 802.1X на ISE та фабрики SD-Access продовжують роботу; призупиняються лише GUI, SWIM, пуш шаблонів і запис нової телеметрії.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому REST API Catalyst Center досі використовує префікс `/dna/intent/api/v1/` через роки після перейменування продукту?',
          a: 'Cisco зберегла простори імен `/dna/` та команди `maglev`/`magctl`, щоб гарантувати повну зворотну сумісність існуючих скриптів Python, вебхуків ITSM і плейбуків при переходах із 2.3.x на 3.x.',
          difficulty: 'Senior'
        },
        {
          q: 'Що станеться, якщо під час розгортання обрати Pod/Service CIDR Maglev (`169.254.x.x` або `172.16.x.x`), що перетинається із заводською мережею OT?',
          a: 'Трафік мікросервісів Maglev до заводських вузлів у тій самій підмережі завернеться локально всередину Kubernetes overlay замість виходу в Enterprise NIC — породжуючи загадкові збої досяжності й неповний збір.',
          difficulty: 'Principal'
        },
        {
          q: 'Скільки слід зачекати після холодного увімкнення аплаєнса, перш ніж ескалювати помилку 503 у GUI?',
          a: 'Згідно з офіційною документацією HA/Operations, підняття всіх сервісів Maglev/Kubernetes триває 30–45 хвилин; контролюйте готовність командами `magctl node display` та `magctl appstack status`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка меж сервісів Maglev та ізоляції управління/даних',
        objectives: ['Вивчити оффлайн-вивід CLI Catalyst Center (або авторизований стенд)', 'Звірити чеклист ізоляції маршрутизації та NAC кампусу'],
        steps: [
          'Простежте CLI-робочий процес (`magctl node display`, `magctl service status -a`), розрізняючи готовність вузла від подів Kong/Assurance.',
          'Зафіксуйте вимоги неперекриття Maglev Pod/Service CIDR відносно корпоративних `10.0.0.0/8` та OT VLAN.',
          'Обґрунтуйте, чому ISE 802.1X та OSPF у кампусі не зупиняються при відключенні площини управління.'
        ]
      }
    },
    {
      title: 'Architektura Catalyst Center, dziedzictwo DNA Center oraz płaszczyzna Maglev/Kubernetes',
      designBrief:
        'Rozłóż wewnętrzną architekturę Cisco Catalyst Center na mikroserwisy Maglev + Kubernetes, bramkę Kong API, bazy PostgreSQL/Neo4j/Cassandra oraz rygorystyczną izolację płaszczyzny zarządzania od przekazywania ruchu.',
      overview:
        'Po zmianie nazwy z **Cisco DNA Center (DNAC)** na **Cisco Catalyst Center** od wersji 2.3.7+ kontroler zachował ścieżki `/dna/intent/api/` oraz narzędzia `maglev`/`magctl` dla pełnej kompatybilności wstecznej. Pod interfejsem WWW działa warstwa **Maglev** orkiestrująca klaster Kubernetes: żądania wchodzą przez Kong Gateway, inwentarz trafia do PostgreSQL i grafu Neo4j, a Assurance przetwarza strumienie NetFlow/Syslog/MDT.',
      keyConcepts: [
        {
          term: 'Dziedzictwo DNA Center w Catalyst Center 2.3.7 / 3.x',
          detail: 'Interfejs i dokumentacja noszą nazwę Catalyst Center, podczas gdy REST URI (`/dna/intent/api/v1/*`, `/dna/system/api/v1/*`), kody SKU (`DN3`/`DN4`) oraz narzędzia CLI (`magctl`, `maglev`) zachowują stare identyfikatory, aby nie psuć istniejącej automatyzacji.'
        },
        {
          term: 'Separacja Management Plane i Forwarding Plane',
          detail: 'Catalyst Center działa wyłącznie out-of-band jako płaszczyzna zarządzania i analityki Assurance. Ruch na przełącznikach Catalyst 9000, routing OSPF/BGP oraz nawet tkanina LISP/VXLAN w SD-Access działają dalej podczas restartu kontrolera.'
        },
        {
          term: 'Główne domeny mikroserwisów (przestrzenie Maglev)',
          detail: 'Obciążenie rozdzielone jest między `fusion` (Design/Inventory/SWIM/PnP/Templates), `ndp`/`maglev-system` (Network Data Platform / analityka Assurance) i bramkę Kong API.'
        }
      ],
      architectureDetails: [
        'Łańcuch zależności usług: Discovery/Collection zapisują topologię i stan logiczny w relacyjno-grafowych bazach danych, z których korzystają Provision/SWIM/Templates; zapełnienie `/data/maglev` lub zły NTP psują kolekcję przed pojawieniem się alertów w GUI.',
        'W klastrach 1- i 3-węzłowych wewnętrzne sieci Pod/Service CIDR (`169.254.x.x` lub domyślne pule nakładki) NIGDY nie mogą nakładać się na firmowe podsieci LAN/WAN RFC 1918 ani pule underlay SD-Access.',
        'Warunek wstępny i ryzyko: nigdy nie edytuj ręcznie tabel PostgreSQL, nie kasuj podów w ciemno przez `kubectl` ani nie modyfikuj Docker/containerd na powłoce `maglev` bez wskazówek TAC — grozi to uszkodzeniem migracji.',
        'Deterministyczne wycofanie: przy zawieszeniu podów sprawdź najpierw `magctl appstack status` i zbierz paczkę `rca` przed restartem uzgodnionym z TAC; utrzymuj aktualne kopie zapasowe poza klastrem.'
      ],
      cliTitles: [
        'Inspekcja stanu klastra i usług Maglev (Catalyst Center 2.3.7.x / 3.x CLI)',
        'Lista kontrolna izolacji płaszczyzny zarządzania od przekazywania danych'
      ],
      expected:
        'Simulated evidence: `magctl node display` i `magctl service status -a` potwierdzają konwergencję klastra Maglev przy zerowym wpływie na ruch OSPF/BGP/802.1X w kampusie podczas prac na kontrolerze.',
      comparisonTable: {
        title: 'Historyczny DNA Center vs rzeczywistość Catalyst Center 2.3.7.x / 3.x',
        headers: ['Warstwa / Komponent', 'Historyczne odniesienie DNAC', 'Status w Catalyst Center 2.3.7.x / 3.x'],
        rows: [
          ['Baza Northbound API', '`/dna/intent/api/v1/*`', 'Zachowana identycznie (`/dna/intent/api/v1/*` i `v2/*`)'],
          ['CLI urządzenia', '`maglev` / `magctl` na SSH 2222', 'Zachowane identycznie na Gen3/Gen4/Virtual'],
          ['Generacje sprzętowe', 'DN1 (M4 EoL) / DN2 (M5 EoS)', 'DN3 (UCS M6, ogłoszone EoS) / DN4 (UCS C225 M8, 3.x)'],
          ['Warianty wirtualne', 'Ograniczony OVA w pierwszych wydaniach', 'ESXi 7.0+ OVA, AWS, Azure (3.1+), Ubuntu KVM (3.2.3+)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'GUI zwraca HTTP 502/503 Bad Gateway, mimo że przełączniki odpowiadają na ping',
          causes: ['Kong działa, lecz pody `fusion` lub PostgreSQL spadają z powodu pełnego `/data/maglev` lub kolizji CIDR klastra.', 'Klaster wciąż podnosi StatefulSets po restarcie (trwa to 30–45 minut).'],
          resolution: ['Zaloguj się przez SSH TCP/2222 (`maglev`), uruchom `magctl node display`, `magctl service status -a` i `df -h`.', 'Odczekaj pełne 30–45 minut po zimnym starcie przed eskalacją; wyczyść stare archiwa RCA przy zajętości `/data` >85%.']
        },
        {
          symptom: 'Skrypt zwraca błąd 404 na ścieżce `/catalyst-center/api/v1/`',
          causes: ['Programista błędnie założył, że rebranding zmienił ścieżki URI z `/dna/intent/api/v1/...`.'],
          resolution: ['Przywróć udokumentowane prefiksy `/dna/system/api/v1/auth/token` oraz `/dna/intent/api/v1/...` zgodnie ze specyfikacją DevNet.']
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli nasz 3-węzłowy klaster Catalyst Center całkowicie wyłączy się na 4 godziny, co przestanie działać w 50 zakładach?',
          a: 'B1-B2: Ruch produkcyjny nie stanie — przełączniki i AP dalej przesyłają pakiety. Szczegół Senior: Catalyst Center to czysto zarządzanie out-of-band oraz analityka. Przełączanie L2, routing OSPF/BGP, uwierzytelnianie 802.1X ISE i płaszczyzna SD-Access pracują nieprzerwanie; wstrzymane są wyłącznie GUI, SWIM, wypychanie szablonów i zbieranie nowej telemetrii.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego interfejsy REST Catalyst Center nadal korzystają ze ścieżek `/dna/intent/api/v1/` lata po zmianie nazwy produktu?',
          a: 'Cisco zachowało przestrzeń `/dna/` oraz komendy `maglev`/`magctl` celowo, aby chronić istniejące skrypty Pythona, webhooki ITSM i playbooki klientów przed awariami przy aktualizacjach z 2.3.x do 3.x.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie, gdy administrator wybierze dla Maglev Pod/Service CIDR zakres (`169.254.x.x` lub `172.16.x.x`) kolidujący z fabryczną siecią OT?',
          a: 'Ruch z mikroserwisów Maglev do urządzeń OT z tej samej podsieci zostaje zroutowany lokalnie wewnątrz nakładki Kubernetes zamiast opuścić interfejs Enterprise NIC, wywołując trudne do diagnozy błędy zbierania.',
          difficulty: 'Principal'
        },
        {
          q: 'Ile czasu należy odczekać po zimnym uruchomieniu urządzenia przed zgłoszeniem trwałego błędu 503 w GUI?',
          a: 'Zgodnie z dokumentacją operacyjną i HA Cisco pełne uruchomienie mikroserwisów i baz Maglev trwa 30–45 minut; postęp obserwuj komendami `magctl node display` oraz `magctl appstack status`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Weryfikacja granic usług Maglev oraz izolacji płaszczyzny zarządzania i danych',
        objectives: ['Zbadaj wydruki CLI Catalyst Center offline lub autoryzowanego środowiska', 'Zweryfikuj listę kontrolną izolacji routingu i NAC w kampusie'],
        steps: [
          'Prześledź polecenia (`magctl node display`, `magctl service status -a`), oddzielając gotowość węzła od podów Kong/Assurance.',
          'Udokumentuj reguły niekolizyjnej alokacji Pod/Service CIDR Maglev względem firmowego `10.0.0.0/8` oraz sieci OT.',
          'Uzasadnij, dlaczego autoryzacja ISE i routing OSPF w kampusie nie przerywają pracy przy zaniku kontrolera.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. catc-appliances-virtual-sizing-scale
  // =========================================================================
  regTopic(
    'cisco',
    'catc-appliances-virtual-sizing-scale',
    {
      title: 'Покоління аплаєнсів (DN2/DN3/DN4), віртуальні форм-фактори (ESXi/AWS/Azure/KVM) і перевірені межі масштабування',
      designBrief:
        'Підбирати фізичні (`DN2` EoS, `DN3` UCS M6, `DN4` UCS C225 M8 на 3.x) та віртуальні (`DN-SW-APL` ESXi 7.0+, AWS, Azure, Ubuntu KVM) аплаєнси за перевіреними лімітами пристроїв, портів, клієнтів та IOPS.',
      overview:
        'Вибір заліза або віртуальної форми Catalyst Center для компанії на 50 майданчиків, `2 000` комутаторів і `2 000` AP (`~4 000` пристроїв) вимагає перевіряти **кожну** вісь масштабування! Попри ліміт у `5 000` пристроїв на `DN3-HW-APL` / Virtual Appliance, кількість фізичних портів (`48 000` на Standard проти `72 000–96 000` реальних портів!), одночасні клієнти, NetFlow/с та затримка диска (`2 000–2 500 IOPS < 5 ms`) примушують переходити на `-L` (`192 000` портів) або 3-вузловий кластер.',
      keyConcepts: [
        {
          term: 'Лінійка заліза (DN1/DN2 EoL проти DN3 і DN4)',
          detail: 'DN1 (UCS M4) і DN2 (UCS M5) вже у EoS/EoL. DN3 (`DN3-HW-APL` 32c UCS C220 M6, `-L` 56c, `-XL` 80c UCS C240 M6, також під оголошенням EoS Gen3) та Gen4 DN4 (`DN4-HW-APL`/`-L`/`-XL` на UCS C225 M8, вимагає Release `3.3.1+`) складають сучасний парк.'
        },
        {
          term: 'Підтримка віртуального аплаєнса (`DN-SW-APL`)',
          detail: 'Офіційно підтримується на VMware vSphere ESXi `7.0.x+`, AWS, Microsoft Azure (`3.1+`) та Ubuntu KVM (`3.2.3+`). База ESXi вимагає виділені `32 vCPU / 64 GHz` резерву, `256 GB` зарезервованої RAM, `3 TB` сховища й `2 000–2 500 IOPS < 5 ms`. Несертифіковані гіпервізори позбавляють підтримки TAC.'
        },
        {
          term: 'Загальний ліміт пристроїв проти прихованих вузьких місць',
          detail: 'Ніколи не рахуйте лише `4 000 < 5 000`: перевіряйте стелю `48 000` портів на Standard (проти `192 000` на `-L` та `480 000` на `-XL`), `30 000` NetFlow/сек, `25 000` одночасних клієнтів (`75 000` за 14 днів) та відсутність HA в одиничному вузлі.'
        }
      ],
      architectureDetails: [
        'Пастка лічильника портів на 2 000 комутаторах: `2 000` світчів із 36–48 портами дають **72 000–96 000 фізичних портів**, миттєво перевищуючи ліміт **48 000 портів** базового `DN3-HW-APL` / `DN-SW-APL` і вимагаючи **`-L` (`192 000` портів / `8 000` пристроїв)** або 3-вузловий кластер!',
        'Дисципліна дискових IOPS на ESXi: перевантажені спільні SAN із затримкою `>5 ms` душать Cassandra/PostgreSQL під час нічного збору на 4 000 пристроях і хешування SWIM.',
        'Передумова та ризик: одиничний Virtual Appliance або фізичний аплаєнс для критичних 50 заводів не дає аплаєнсного HA при оновленнях чи збої хоста (vMotion HA рятує при падінні ESXi-сервера через 30–45 хв ребуту, але не замінює програмну відмовостійкість кластера).',
        'Детермінований відкат: звіряйте сайзинг по Compatibility Matrix та Data Sheet ДО закупівлі SKU — переїзд із Standard на Large чи на 3-вузловий кластер вимагає міграційних вікон Backup & Restore.'
      ],
      cliTitles: [
        'Python-перевірка сайзингу та вузьких місць (аудит флоту 4 000 пристроїв)',
        'Передінсталяційний чеклист ресурсів та IOPS для ESXi Virtual Appliance'
      ],
      expected:
        'Simulated evidence: Python-аудит підсвічує перевищення 48 000-портової стелі при 2 000 x 48-портових комутаторах (~96 000 портів), рекомендуючи `-L` чи 3-вузловий кластер і перевірку ESXi `<5 ms` / `2 000–2 500 IOPS`.',
      comparisonTable: {
        title: 'Перевірені рівні масштабування Catalyst Center (Data Sheet 2.3.7 і 3.2.4)',
        headers: ['Рівень / SKU', 'Пристроїв всього', 'Фізичних портів', 'Одночасні клієнти', 'NetFlow / сек'],
        rows: [
          ['`DN-SW-APL` (Virtual ESXi/AWS)', 'До `5 000`', 'До `48 000`', 'До `25 000` (`75 000` 14д)', '`30 000`'],
          ['`DN3-HW-APL` (32c, UCS M6)', 'До `5 000`', 'До `48 000`', 'До `25 000` (`75 000` 14д)', '`30 000`'],
          ['`DN3-HW-APL-L` (56c, UCS M6)', 'До `8 000`', 'До `192 000`', 'До `40 000` (`120 000` 14д)', '`48 000`'],
          ['`DN3-HW-APL-XL` (80c, UCS M6)', 'До `18 000`', 'До `480 000`', 'До `100 000` (`250 000` 14д)', '`120 000`'],
          ['`3-Node DN3-HW-APL-XL` Cluster', 'Кластерна шкала за матрицею', 'До `768 000` (`2M` сумарно)', 'До `300 000`', 'Кластерне HA + шкала']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одиночний `DN3-HW-APL` або Virtual Appliance гальмує в GUI, втрачає Assurance і зриває інвентаризацію при 2 000 світчах + 2 000 AP',
          causes: ['Сума фізичних портів (~80 000+) і клієнтів (>25 000) перевищила ліміт Standard (`48 000` портів / `25 000` клієнтів) попри `4 000 < 5 000`.', 'На ESXi затримка SAN перевищила 5 ms або забракло резервувань CPU/RAM.'],
          resolution: ['Перерахуйте порти по стеках і підійміться до `-L`/`-XL` (чи `DN4` на 3.x).', 'Закріпіть 64 GHz CPU / 256 GB RAM та перенесіть ВМ на NVMe/all-flash <5 ms.']
        },
        {
          symptom: 'Відділ закупівель замовляє фізичний `DN4` під софт Catalyst Center 2.3.7.x',
          causes: ['Не враховано Compatibility Matrix: аплаєнси 4-го покоління `DN4` (`UCS C225 M8`) вимагають версію `3.x+`.'],
          resolution: ['Плануйте реліз `3.x+` на `DN4` або використовуйте чинне залізо під `2.3.7.x` згідно з матрицею.']
        }
      ],
      interviewQA: [
        {
          q: 'У нас 2 000 світчів і 2 000 AP (разом 4 000 пристроїв). Чому один стандартний `DN3-HW-APL` (на 5 000 пристроїв) задихнеться?',
          a: 'B1-B2: Загальна кількість пристроїв — лише одне з обмежень; порти чи клієнти все одно зламають аплаєнс. Senior-деталізація: 2 000 48-портових комутаторів дають ~96 000 фізичних портів — удвічі більше ліміту Standard у `48 000` портів (плюс >25 000 клієнтів). Потрібен `-L` (192 000 портів / 40 000 клієнтів) або 3-вузловий кластер.',
          difficulty: 'Principal'
        },
        {
          q: 'Які гіпервізори й хмарні платформи офіційно підтримуються TAC для Virtual Appliance Catalyst Center?',
          a: 'VMware vSphere ESXi 7.0.x+ (OVA), AWS (AMI), Microsoft Azure (VHD з 3.1+) та Ubuntu KVM (з 3.2.3+). Без виділеного резерву 32 vCPU / 64 GHz, 256 GB RAM і дисків <5ms IOPS підтримка TAC анулюється.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому категорично НЕ МОЖНА робити VMware-снапшоти працюючого Virtual Appliance Catalyst Center?',
          a: 'Живі знімки заморожують дискове I/O для розподілених потоків Cassandra, PostgreSQL та телеметрії, що руйнує синхронізацію баз Maglev. Використовуйте виключно вбудовані бекапи Automation + Assurance на NFS/SFTP.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому апаратна різниця та мінімальна вимога ПЗ для `DN4` порівняно з `DN3`?',
          a: 'DN3 базується на UCS C220/C240 M6 (підтримує 2.3.7.x і 3.x, перебуває в EoS-переході), тоді як DN4 (`UCS C225 M8`, 32c/48c/72c) вимагає Catalyst Center Release `3.3.1+`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Кількісний аудит аплаєнса й ресурсів ВМ для 4 000 пристроїв',
        objectives: ['Проаналізувати профіль парку (2 000 комутаторів, 2 000 AP, ~84 000 портів)', 'Звірити вимоги ESXi `<5 ms` і матриці `DN3`/`DN4`'],
        steps: [
          'Проженіть Python-перевірку сайзингу, показавши відмову `DN3-HW-APL` (`48 000` портів) та проходження `-L` (`192 000`).',
          'Порівняйте вимоги резерву ESXi (`32 vCPU / 64 GHz`, `256 GB RAM`, `3 TB`, `<5 ms`) із перепідписаними ВМ.',
          'Перевірте сумісність `DN4` (Release 3.x+) проти `DN3` у Compatibility Matrix.'
        ]
      }
    },
    {
      title: 'Generacje urządzeń (DN2/DN3/DN4), warianty wirtualne (ESXi/AWS/Azure/KVM) i zweryfikowane limity skali',
      designBrief:
        'Dobierz fizyczne (`DN2` EoS, `DN3` UCS M6, `DN4` UCS C225 M8 na 3.x) oraz wirtualne (`DN-SW-APL` ESXi 7.0+, AWS, Azure, Ubuntu KVM) platformy Catalyst Center w oparciu o oficjalne limity urządzeń, portów, klientów i IOPS.',
      overview:
        'Dobór sprzętu lub wersji wirtualnej Catalyst Center dla przedsiębiorstwa z 50 oddziałami, `2 000` przełącznikami i `2 000` AP (`~4 000` urządzeń) wymaga kontroli **każdego** wymiaru skali! Mimo limitu `5 000` urządzeń w `DN3-HW-APL` / Virtual Appliance, liczba portów fizycznych (`48 000` na Standard vs `72 000–96 000` w realnej sieci!), równolegli klienci, NetFlow/s oraz opóźnienia dysków (`2 000–2 500 IOPS < 5 ms`) wymuszają wariant `-L` (`192 000` portów) lub klaster 3-węzłowy.',
      keyConcepts: [
        {
          term: 'Linia sprzętowa (DN1/DN2 EoL vs DN3 i DN4)',
          detail: 'DN1 (UCS M4) i DN2 (UCS M5) weszły w EoS/EoL. DN3 (`DN3-HW-APL` 32c UCS C220 M6, `-L` 56c, `-XL` 80c UCS C240 M6, również z ogłoszeniem EoS Gen3) oraz Gen4 DN4 (`DN4-HW-APL`/`-L`/`-XL` na UCS C225 M8, wymagający wydania `3.3.1+`) stanowią współczesną bazę.'
        },
        {
          term: 'Wsparcie platform dla Virtual Appliance (`DN-SW-APL`)',
          detail: 'Oficjalnie wspierane na VMware vSphere ESXi `7.0.x+`, AWS, Microsoft Azure (`3.1+`) oraz Ubuntu KVM (`3.2.3+`). ESXi wymaga dedykowanej rezerwacji `32 vCPU / 64 GHz`, `256 GB` gwarantowanego RAM, `3 TB` przestrzeni oraz `2 000–2 500 IOPS < 5 ms`. Niecertyfikowane hypervisory znoszą wsparcie TAC.'
        },
        {
          term: 'Limit urządzeń vs ukryte wąskie gardła',
          detail: 'Nigdy nie patrz tylko na `4 000 < 5 000`: kontroluj limit `48 000` portów na Standard (wobec `192 000` na `-L` i `480 000` na `-XL`), `30 000` NetFlow/s, `25 000` aktywnych klientów (`75 000` w oknie 14d) oraz brak HA w pojedynczym węźle.'
        }
      ],
      architectureDetails: [
        'Pułapka liczby portów przy 2 000 przełączników: `2 000` przełączników po 36–48 portów to **72 000–96 000 portów fizycznych**, co natychmiast przekracza limit **48 000 portów** pojedynczego `DN3-HW-APL` / `DN-SW-APL` i wymaga **`-L` (`192 000` portów / `8 000` urządzeń)** lub klastra 3-węzłowego!',
        'Dyscyplina IOPS na ESXi: przeciążone macierze SAN z opóźnieniem `>5 ms` głodzą bazy Cassandra i PostgreSQL podczas nocnych synchronizacji 4 000 urządzeń i obliczania hashy SWIM.',
        'Warunek i ryzyko: pojedynczy Virtual Appliance lub sprzętowy wariant dla 50 krytycznych zakładów nie daje żadnego HA przy awarii hosta czy aktualizacji (vMotion HA chroni restart sprzętu ESXi kosztem ~30–45 min przestoju, lecz nie zastępuje klastra).',
        'Deterministyczne wycofanie: zweryfikuj dobór z Compatibility Matrix i Data Sheet PRZED zakupem — migracja ze Standard na Large albo do klastra 3-węzłowego wymaga okien migracyjnych Backup & Restore.'
      ],
      cliTitles: [
        'Skrypt Python sprawdzający wąskie gardła skalowania (audyt 4 000 urządzeń)',
        'Checklista zasobów i IOPS dla ESXi Virtual Appliance przed wdrożeniem'
      ],
      expected:
        'Simulated evidence: audyt Python wykrywa przekroczenie limitu 48 000 portów przy 2 000 x 48-portowych przełącznikach (~96 000 portów), zalecając `-L` lub klaster 3-węzłowy wraz z testem ESXi `<5 ms` / `2 000–2 500 IOPS`.',
      comparisonTable: {
        title: 'Zweryfikowane warianty skali Catalyst Center (Data Sheet 2.3.7 i 3.2.4)',
        headers: ['Poziom / SKU', 'Łącznie urządzeń', 'Porty fizyczne', 'Jednocześni klienci', 'NetFlow / s'],
        rows: [
          ['`DN-SW-APL` (Virtual ESXi/AWS)', 'Do `5 000`', 'Do `48 000`', 'Do `25 000` (`75 000` 14d)', '`30 000`'],
          ['`DN3-HW-APL` (32c, UCS M6)', 'Do `5 000`', 'Do `48 000`', 'Do `25 000` (`75 000` 14d)', '`30 000`'],
          ['`DN3-HW-APL-L` (56c, UCS M6)', 'Do `8 000`', 'Do `192 000`', 'Do `40 000` (`120 000` 14d)', '`48 000`'],
          ['`DN3-HW-APL-XL` (80c, UCS M6)', 'Do `18 000`', 'Do `480 000`', 'Do `100 000` (`250 000` 14d)', '`120 000`'],
          ['`3-Node DN3-HW-APL-XL` Cluster', 'Skala klastra wg macierzy', 'Do `768 000` (`2M` łącznie)', 'Do `300 000`', 'Klaster HA + skala']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Pojedynczy `DN3-HW-APL` lub Virtual Appliance działa wolno, gubi dane Assurance i zrywa kolekcję przy 2 000 przełączników + 2 000 AP',
          causes: ['Łączna liczba portów fizycznych (~80 000+) i klientów (>25 000) przebiła limit wariantu Standard (`48 000` portów / `25 000` klientów) mimo `4 000 < 5 000`.', 'Na ESXi opóźnienia pamięci masowej przekroczyły 5 ms lub zabrakło gwarancji CPU/RAM.'],
          resolution: ['Podsumuj porty na stosach i zmigruj na `-L`/`-XL` (lub `DN4` na 3.x).', 'Ustaw pełną rezerwację 64 GHz CPU / 256 GB RAM i przenieś dyski na all-flash NVMe <5 ms.']
        },
        {
          symptom: 'Zespół zakupów planuje fizyczny serwer `DN4` dla oprogramowania Catalyst Center 2.3.7.x',
          causes: ['Przeoczono warunek Compatibility Matrix: platformy Gen4 `DN4` (`UCS C225 M8`) wymagają wersji `3.x+`.'],
          resolution: ['Wdróż wydanie `3.x+` na `DN4` lub dobierz sprzęt wspierany dla `2.3.7.x` zgodnie z matrycą.']
        }
      ],
      interviewQA: [
        {
          q: 'Nasza sieć ma 2 000 przełączników i 2 000 AP (4 000 urządzeń). Dlaczego pojedynczy `DN3-HW-APL` (limit 5 000 urządzeń) może zawieść?',
          a: 'B1-B2: Liczba urządzeń to tylko jeden z limitów — porty lub klienci wciąż potrafią przeciążyć kontroler. Szczegół Senior: 2 000 przełączników po ~48 portów daje ~96 000 portów fizycznych, niemal dwukrotnie więcej niż limit 48 000 portów w wersji Standard (a także >25 000 klientów). Należy dobrać wariant `-L` (192 000 portów / 40 000 klientów) lub klaster 3-węzłowy.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie hypervisory i chmury są oficjalnie wspierane przez Cisco TAC dla Catalyst Center Virtual Appliance?',
          a: 'VMware vSphere ESXi 7.0.x+ (OVA), AWS (AMI), Microsoft Azure (VHD od 3.1+) oraz Ubuntu KVM (od 3.2.3+). Praca bez pełnych rezerwacji 32 vCPU / 64 GHz, 256 GB RAM i <5ms IOPS unieważnia wsparcie TAC.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego operatorom NIE WOLNO wykonywać migawek (snapshots) VMware na uruchomionym Virtual Appliance Catalyst Center?',
          a: 'Migawki na żywo wstrzymują zapis I/O rozproszonych baz Cassandra, PostgreSQL oraz kolektorów telemetrii, prowadząc do uszkodzenia bazy Maglev. Stosuj wyłącznie natywne kopie Automation + Assurance na zewnętrzne NFS/SFTP.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym różni się sprzęt `DN4` od `DN3` pod kątem minimalnej wersji oprogramowania?',
          a: 'DN3 opiera się na UCS C220/C240 M6 (obsługuje 2.3.7.x i 3.x, w fazie przejściowej EoS Gen3), podczas gdy DN4 (`UCS C225 M8`, 32c/48c/72c) wymaga wydania Catalyst Center `3.3.1+`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt ilościowy sprzętu i zasobów wirtualnych dla 4 000 urządzeń',
        objectives: ['Przeanalizuj profil floty (2 000 przełączników, 2 000 AP, ~84 000 portów)', 'Zweryfikuj limity ESXi `<5 ms` oraz macierz `DN3`/`DN4`'],
        steps: [
          'Uruchom skrypt Python potwierdzający, że `DN3-HW-APL` (`48 000` portów) odpada, a `-L` (`192 000`) przechodzi.',
          'Zestaw wymagane rezerwacje ESXi (`32 vCPU / 64 GHz`, `256 GB RAM`, `3 TB`, `<5 ms`) z przeciążonymi hostami.',
          'Sprawdź wymagania wersji oprogramowania w matrycy zgodności dla `DN4` (3.x+) vs `DN3`.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. catc-three-nic-routing-vip-networking
  // =========================================================================
  regTopic(
    'cisco',
    'catc-three-nic-routing-vip-networking',
    {
      title: 'Розділення інтерфейсів (Enterprise, Management, Cluster), VIP та вимоги до маршрутизації',
      designBrief:
        'Спроєктувати неперекривну топологію портів Enterprise, Management, Cluster і CIMC зі суміжністю L2, профілактикою асиметричної маршрутизації, віртуальними IP (VIP) та вимогою `<10 ms RTT` усередині кластера.',
      overview:
        'Аплаєнси Catalyst Center чітко розносять трафік по фізичних NIC: **Enterprise** (до світчів, WLC, ISE, телеметрії та SWIM), **Management** (адміністративний SSH/GUI, CCO-проксі, ITSM), **Cluster** (швидка синхронізація Kubernetes/БД між 3 вузлами) та **CIMC** (апаратний OOB BMC). Хибний шлюз або маршрутизація Cluster NIC крізь L3-маршрутизатор зриває failover VIP та кворум.',
      keyConcepts: [
        {
          term: 'L2-суміжність Cluster-порту та правило `<10 ms RTT`',
          detail: 'У 3-вузлових кластерах Cluster NIC усіх вузлів (та підмережі VIP) вимагають прямого Layer 2 у спільному VLAN із затримкою значно нижче `10 ms` (зазвичай `<1–2 ms` у межах одного ЦОД).'
        },
        {
          term: 'Статичні маршрути проти єдиного Default Gateway',
          detail: 'Linux/Maglev використовує ОДИН основний шлюз за замовчуванням (зазвичай на Enterprise або Management) плюс явні статичні маршрути підмереж на вторинному NIC — ніколи не ставте два конкуруючих default gateway!'
        },
        {
          term: 'Семантика збоїв Enterprise / Management / Cluster NIC',
          detail: 'За документацією 2.3.7 HA: втрата Cluster NIC дає 5-хв виявлення та 10-хв міграцію сервісів; падіння Enterprise обриває доступ до світчів і SWIM; падіння Management зупиняє CCO/інтеграції на цьому інтерфейсі.'
        }
      ],
      architectureDetails: [
        'Уникайте **асиметричної маршрутизації** між Enterprise і Management VIP: якщо Loopback світча (`10.240.x.x`) іде на Enterprise, увесь зворотний трафік (SNMP, SSH, NETCONF, SWIM HTTPS, Syslog) має виходити крізь Enterprise.',
        'Міжмережеві екрани між Enterprise NIC і 50 сайтами мусять пропускати документовані двосторонні порти: SSH (`22`), NETCONF (`830`), HTTPS (`443`), SNMP (`161/162`), Syslog (`514`/`6514`), NetFlow (`2055`/`9995`), gRPC MDT (`25103`) та pxGrid (`8910` до ISE).',
        'Передумова та ризик: зміна VIP або Cluster-підмереж після інсталяції вимагає повної реконфігурації Maglev зі значним простоєм; фіксуйте VLAN, MTU `1500+` і маршрути ДО майстра встановлення.',
        'Детермінований відкат: збережіть знімок маршрутів (`ip route`, `maglev-config`) та правил фаєрвола до змін; за помилки одразу видаліть конфліктний статичний маршрут.'
      ],
      cliTitles: [
        'План неперекривних IP і статичних маршрутів для 3-NIC (3-вузловий кластер)',
        'Команди read-only перевірки мережі та маршрутів на вузлі Maglev'
      ],
      expected:
        'Simulated evidence: `ip route` і `maglev-config display` підтверджують неперекривні маршрути Enterprise, Cluster (`>=10 Gbps L2 <10 ms`) та Management/OOB, де Enterprise VIP чисто обслуговує звʼязок із комутаторами.',
      comparisonTable: {
        title: 'Матриця ролей NIC Catalyst Center та наслідків відмови (2.3.7 HA Docs)',
        headers: ['Інтерфейс', 'Основний трафік', 'Обмеження L2 / RTT', 'Наслідок відмови'],
        rows: [
          ['**Enterprise (`VIP`)**', 'Світчі, WLC, PnP, SWIM, SNMP, MDT, ISE pxGrid', 'L2 VIP по кластеру; чистий шлях до loopback', 'Контролер втрачає звʼязок із парком і SWIM'],
          ['**Cluster (`10G+`)**', 'Maglev K8s, синхрон БД Cassandra/Postgres', 'Суворий L2 один VLAN, `<10 ms RTT`', '5 хв виявлення, 10 хв міграція; при втраті 2 вузлів падає кворум'],
          ['**Management (`VIP`)**', 'Northbound API/GUI (або спільний з Ent), проксі, CCO', 'Опційний VIP; явні статичні маршрути якщо не GW', 'Зупинка хмарних завантажень та NBI на цьому NIC'],
          ['**CIMC (`BMC`)**', 'Апаратна консоль KVM, живлення, firmware HUU', 'Виділений OOB management VLAN', 'Втрата віддаленого керування сервером при зависанні ОС']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Клієнти API заходять на Management VIP, але SWIM або PnP до філій зриваються',
          causes: ['Фаєрвол ріже відповіді від Enterprise VIP (`10.255.10.50`) по 443/22 або статичний маршрут пускав `10.240.0.0/16` через Management NIC замість Enterprise (асиметричний дроп).'],
          resolution: ['Перевірте `ip route get <branch_ip>` на Maglev і спрямуйте агрегат філій строго в Enterprise NIC, узгодивши порти на фаєрволі ЦОД.']
        },
        {
          symptom: '3-вузловий кластер не приймає вузол або перекидає сервіси по колу',
          causes: ['Cluster-порти рознесено крізь WAN >10 ms RTT або занижене MTU (<1500) ріже VXLAN-оверлей Kubernetes.'],
          resolution: ['Перевірте прямий L2 VLAN між усіма 3 Cluster NIC (`ping -M do -s 1472`) і підтвердьте `<10 ms` RTT.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому НЕ МОЖНА рознести 3-вузловий кластер Catalyst Center між двома ЦОД із затримкою 25 ms WAN?',
          a: 'B1-B2: Синхронізація кластера вимагає дуже швидкого локального L2 звʼязку (<10 ms). Senior: PostgreSQL, Cassandra й Maglev/etcd синхронізуються через Cluster NIC із вимогою L2 VIP та `<10 ms RTT`; 25 ms WAN викликає помилкові failover NodeLost і ризик split-brain БД.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка різниця між падінням лише Management-порту проти лише Enterprise-порту в HA 2.3.7?',
          a: 'Падіння Enterprise відрізає звʼязок із комутаторами, WLC й Assurance, тоді як відмова Management перериває завантаження з хмари CCO та northbound NBI-інтеграції.',
          difficulty: 'Senior'
        },
        {
          q: 'Як правильно налаштувати маршрутизацію, коли окремо задіяно Enterprise і Management NIC?',
          a: 'Ставте ОДИН default gateway на головному інтерфейсі та явні статичні маршрути підмереж на другому NIC, щоб виключити асиметрію через stateful-фаєрволи.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому на інтерфейсі `Cluster` не ставлять default gateway?',
          a: 'Cluster NIC служить виключно для внутрішньокластерного east-west трафіку в одному L2 VLAN; зовнішній шлюз загрожує витоком службового трафіку Maglev.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка матриці підмереж 3-NIC, портів фаєрвола та VIP',
        objectives: ['Розподілити підмережі Enterprise/Cluster/Management/CIMC без перетинів', 'Описати статичні маршрути проти асиметрії до `10.240.0.0/16`'],
        steps: [
          'Зіставте NIC, VIP та неперекривні Service/Pod CIDR Maglev.',
          'Запишіть точні статичні маршрути без асиметричного виходу через stateful NGFW.',
          'Складіть матрицю мінімальних дозволів фаєрвола (SSH 22, NETCONF 830, HTTPS 443, SNMP, Syslog, NetFlow, ISE pxGrid 8910).'
        ]
      }
    },
    {
      title: 'Separacja interfejsów (Enterprise, Management, Cluster), VIP i wymagania routingu',
      designBrief:
        'Zaprojektuj nienakładającą się topologię kart Enterprise, Management, Cluster oraz CIMC z łącznością L2, unikaniem routingu asymetrycznego, adresami VIP oraz wymogiem `<10 ms RTT` wewnątrz klastra.',
      overview:
        'Urządzenia Catalyst Center ściśle rozdzielają ruch na fizycznych kartach: **Enterprise** (do przełączników, WLC, ISE, telemetrii i SWIM), **Management** (GUI/SSH admina, proxy CCO, ITSM), **Cluster** (szybka synchronizacja Kubernetes/baz między 3 węzłami) oraz **CIMC** (sprzętowy OOB BMC). Błędna brama domyślna lub puszczenie kart Cluster przez router L3 psuje przełączanie VIP i kworum.',
      keyConcepts: [
        {
          term: 'Sąsiedztwo L2 portu Cluster i reguła `<10 ms RTT`',
          detail: 'W klastrach 3-węzłowych wszystkie karty Cluster (i podsieci VIP) muszą znajdować się w bezpośredniej domenie Layer 2 tego samego VLAN z opóźnieniem znacznie poniżej `10 ms` (typowo `<1–2 ms` w tym samym DC).'
        },
        {
          term: 'Trasy statyczne vs pojedyncza brama domyślna',
          detail: 'Linux/Maglev posiada JEDNĄ główną bramę domyślną (zwykle na Enterprise lub Management) oraz jawne trasy statyczne dla podsieci na drugiej karcie — nigdy nie konfiguruj dwóch równorzędnych bram domyślnych!'
        },
        {
          term: 'Semantyka awarii kart Enterprise / Management / Cluster',
          detail: 'Wg dokumentacji HA 2.3.7: utrata portu Cluster powoduje 5-min detekcję i 10-min migrację usług; utrata Enterprise odcina sieć kampusową i SWIM; awaria Management przerywa pobieranie obrazów CCO i ruch NBI na tym interfejsie.'
        }
      ],
      architectureDetails: [
        'Unikaj **routingu asymetrycznego** między Enterprise a Management VIP: jeśli Loopback przełącznika (`10.240.x.x`) łączy się z Enterprise, cały ruch zwrotny (SNMP, SSH, NETCONF, SWIM HTTPS, Syslog) musi wracać przez Enterprise.',
        'Zapory między Enterprise NIC a 50 zakładami muszą przepuszczać udokumentowane dwukierunkowe porty: SSH (`22`), NETCONF (`830`), HTTPS (`443`), SNMP (`161/162`), Syslog (`514`/`6514`), NetFlow (`2055`/`9995`), gRPC MDT (`25103`) i pxGrid (`8910` do ISE).',
        'Warunek i ryzyko: zmiana VIP lub podsieci Cluster po instalacji wymaga pełnej rekonfiguracji klastra ze sporym przestojem; zamróź VLAN-y, MTU `1500+` oraz trasy statyczne przed uruchomieniem kreatora instalacji.',
        'Deterministyczne wycofanie: wyeksportuj aktualną tablicę tras (`ip route`, `maglev-config`) i obiekty zapory przed zmianami; błędne trasy statyczne wycofaj natychmiast.'
      ],
      cliTitles: [
        'Plan nienakładających się adresów IP i tras statycznych 3-NIC (klaster 3-węzłowy)',
        'Polecenia tylko do odczytu sprawdzające sieć i routing na węźle Maglev'
      ],
      expected:
        'Simulated evidence: `ip route` oraz `maglev-config display` potwierdzają rozdzielone podsieci Enterprise, Cluster (`>=10 Gbps L2 <10 ms`) i Management/OOB z prawidłowym przepływem przez Enterprise VIP.',
      comparisonTable: {
        title: 'Macierz ról kart NIC Catalyst Center i skutków awarii (2.3.7 HA Docs)',
        headers: ['Interfejs', 'Główny ruch', 'Ograniczenie L2 / RTT', 'Skutek awarii'],
        rows: [
          ['**Enterprise (`VIP`)**', 'Przełączniki, WLC, PnP, SWIM, SNMP, MDT, ISE pxGrid', 'L2 VIP w klastrze; czysta trasa do loopbacków', 'Utrata zasięgu urządzeń, odkrywania i SWIM'],
          ['**Cluster (`10G+`)**', 'Maglev K8s, synchronizacja Cassandra/Postgres', 'Ścisłe L2 jeden VLAN, `<10 ms RTT`', '5m wykrycie, 10m migracja; utrata 2 węzłów łamie kworum'],
          ['**Management (`VIP`)**', 'Northbound API/GUI (lub współdzielone), proxy, CCO', 'Opcjonalny VIP; jawne trasy statyczne jeśli brak GW', 'Błąd pobierań CCO/SWIM oraz przerwa NBI'],
          ['**CIMC (`BMC`)**', 'Konsola sprzętowa KVM, zasilanie, aktualizacje HUU', 'Dedykowany VLAN OOB', 'Brak zdalnego ratunku sprzętowego przy zawieszeniu OS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klienci API logują się na Management VIP, lecz dystrybucja SWIM lub PnP do oddziałów nie działa',
          causes: ['Zapora wycina zwrot z Enterprise VIP (`10.255.10.50`) na 443/22 lub trasa statyczna kierowała `10.240.0.0/16` przez Management NIC zamiast Enterprise (zrzut asymetryczny).'],
          resolution: ['Sprawdź `ip route get <branch_ip>` na Maglev, skieruj trasy oddziałów ściśle przez Enterprise NIC i otwórz wymagane porty na firewallu DC.']
        },
        {
          symptom: 'Klaster 3-węzłowy odmawia dołączenia lub ciągle przerzuca pody między węzłami',
          causes: ['Porty Cluster rozpięto przez WAN >10 ms RTT lub zaniżone MTU (<1500) gubi pakiety nakładki VXLAN Kubernetes.'],
          resolution: ['Zweryfikuj bezpośredni VLAN L2 między wszystkimi 3 kartami Cluster (`ping -M do -s 1472`) i potwierdź `<10 ms` RTT.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIE MOŻNA rozstawić 3-węzłowego klastra Catalyst Center w dwóch DC oddalonych o 25 ms WAN?',
          a: 'B1-B2: Synchronizacja węzłów wymaga bardzo szybkiego lokalnego łącza L2 (<10 ms). Senior: PostgreSQL, Cassandra i etcd/Maglev synchronizują stan przez Cluster NIC z wymogiem sąsiedztwa L2 VIP i `<10 ms RTT`; opóźnienie 25 ms wywołuje fałszywe failover NodeLost oraz grozi split-brain bazy.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym operacyjnie różni się awaria samego portu Management od awarii samego portu Enterprise w HA 2.3.7?',
          a: 'Awaria Enterprise odcina łączność z przełącznikami, WLC i Assurance, natomiast awaria Management przerywa pobieranie pakietów z chmury CCO oraz integracje NBI na tej karcie.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak prawidłowo prowadzić routing przy rozdzielonych kartach Enterprise i Management?',
          a: 'Konfiguruje się JEDNĄ bramę domyślną na karcie obsługującej szerszy ruch oraz jawne trasy statyczne na drugiej karcie, aby wykluczyć asymetrię na stanowych zaporach.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego interfejs `Cluster` pozostawia się bez bramy domyślnej?',
          a: 'Interfejs Cluster obsługuje wyłącznie ruch wewnątrzklastrowy w jednej domenie rozgłoszeniowej L2; brama zewnętrzna mogłaby kierować wewnętrzny ruch sterujący Maglev na zewnątrz.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja macierzy podsieci 3-NIC, portów zapory i VIP',
        objectives: ['Zaplanuj rozłączne podsieci Enterprise/Cluster/Management/CIMC', 'Wskaż trasy statyczne chroniące `10.240.0.0/16` przed asymetrią'],
        steps: [
          'Przypisz karty NIC, adresy VIP oraz nienakładające się Pod/Service CIDR Maglev.',
          'Zdefiniuj trasy statyczne gwarantujące symetryczny powrót przez zaporę NGFW.',
          'Udokumentuj wymaganą listę portów (SSH 22, NETCONF 830, HTTPS 443, SNMP, Syslog, NetFlow, ISE pxGrid 8910).'
        ]
      }
    }
  );

  // =========================================================================
  // 4. catc-ha-3node-quorum-split-brain-recovery
  // =========================================================================
  regTopic(
    'cisco',
    'catc-ha-3node-quorum-split-brain-recovery',
    {
      title: 'Кворум 3-Node HA, переключення <2 хв проти >2 хв і відновлення після заміни вузла',
      designBrief:
        'Безпечно керувати 3-вузловим HA-кластером Catalyst Center: механіка кворуму `2/3`, таймери `<2 хв` проти `>2 хв`, обмеження деградованого 2-вузлового режиму та послідовність заміни RMA.',
      overview:
        'High Availability у Catalyst Center працює ВИКЛЮЧНО у **3-вузловому кластері** (постійної 2-вузлової схеми active/standby не існує!). Для кворуму потрібні мінімум **2 з 3 вузлів**. Машина станів HA відрізняє короткий збій (`<2 хв`: GUI недоступний, поди не мігрують) від тривалої відмови (`>2 хв`: сервіси переїжджають на два вцілілі вузли через VIP), і суворо забороняє видаляти вузол із деградованої пари.',
      keyConcepts: [
        {
          term: 'Сувора вимога кворуму 2 із 3',
          detail: 'При збої ОДНОГО вузла решта 2 тримають кворум і керують мережею. При одночасній втраті ДВОХ вузлів кворум втрачається, а GUI/API зупиняються до повернення звʼязку.'
        },
        {
          term: 'Поріг 2 хвилин (<2 хв проти >2 хв)',
          detail: 'До 2 хв: GUI коротко недоступний, сервіси НЕ мігрують. Понад 2 хв: GUI працює через VIP на 2 вузлах і поди переміщуються автоматично (~10 хв); історія Assurance зберігається, окрім даних у момент переходу.'
        },
        {
          term: 'Планове виведення (Drain) та повернення вузла',
          detail: 'Перед обслуговуванням виконайте `maglev node drain <ip>`, перевірте `drain_history`, вимкніть вузол; після повернення зачекайте `30–45 хв` до `Ready`, далі `maglev node allow` + `Activate High Availability`.'
        }
      ],
      architectureDetails: [
        'НІКОЛИ не залишайте систему на двох вузлах надовго: щойно впав 1 вузол, НЕГАЙНО запустіть позавузловий **Automation Backup**, бо втрата другого вузла зруйнує кворум!',
        'Критична пастка RMA: замінний аплаєнс має бути встановлений із **точно того самого базового ISO Catalyst Center**, що й вцілілі вузли, і приєднаний до **Cluster IP** активного вузла.',
        'Передумова та ризик: ніколи не запускайте `maglev node remove`, коли в кластері вже лишилися 2 вузли або триває розпад без вказівок Cisco TAC — це пошкодить etcd/БД.',
        'Відновлення: після ремонту планово вмикайте третій вузол, чекайте 30–45 хв до `Ready`, потім `maglev node allow` і **Activate High Availability**.'
      ],
      cliTitles: [
        'Безпечне планове виведення вузла (Drain), видалення RMA та повернення',
        'Аудит кворуму при аварійній втраті одного вузла'
      ],
      expected:
        'Simulated evidence: `magctl node display` показує 3 здорові вузли (`2/3` кворуму збережено під час RMA одного вузла), затримка кластера `<10 ms`, `0` завислих split-brain подів.',
      comparisonTable: {
        title: 'Поведінка HA Catalyst Center при відмовах (Cisco HA Guide)',
        headers: ['Подія відмови', 'Кворум', 'Поведінка GUI та NBI', 'Дії інженера'],
        rows: [
          ['Втрата 1 вузла `< 2 хв`', 'Збережено (2/3)', 'GUI зникає ~2 хв; міграції подів немає', 'Контролюйте `magctl node display`'],
          ['Втрата 1 вузла `> 2 хв`', 'Збережено (2/3)', 'GUI працює через VIP на 2 вузлах; міграція сервісів', '**Негайно зробіть Automation Backup**; діагностика/RMA'],
          ['Одночасна втрата 2 вузлів', '**ВТРАЧЕНО (1/3)**', 'Кластер неробочий; GUI/API офлайн', 'Відновіть живлення/мережу або зверніться в TAC'],
          ['Збій Cluster NIC на 1 вузлі', 'Виявлено за 5 хв', 'Банер помилки, міграція за 10 хв', 'Полагодьте L2 Cluster NIC SFP та перевірте `<10 ms`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий RMA-вузол відхиляє приєднання до кластера по Enterprise VIP',
          causes: ['Оператор вказав Enterprise/Management IP замість **Cluster IP** живого вузла або базова версія ISO відрізняється від кластера.'],
          resolution: ['Встановіть точний базовий ISO-образ і вкажіть у майстрі приєднання **Cluster IP** вцілілого вузла.']
        },
        {
          symptom: 'Після ввімкнення поверненого вузла навантаження лишилося на двох інших',
          causes: ['Не виконано `maglev node allow <ip>` та `Activate High Availability` після 30–45 хв завантаження.'],
          resolution: ['Дочекайтеся `Ready` у `magctl node display`, запустіть `maglev node allow` і натисніть **Activate High Availability**.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco вимагає 3 вузли для HA Catalyst Center замість класичної пари active/standby із 2 вузлів?',
          a: 'B1-B2: Три вузли запобігають split-brain завдяки згоді мінімум двох із них. Senior: Розподілений консенсус (Kubernetes etcd/БД) вимагає непарного кворуму (`2 з 3`); пара не здатна без арбітра розрішити розрив звʼязку без ризику розходження записів.',
          difficulty: 'Principal'
        },
        {
          q: 'У чому різниця між 90-секундним зникненням вузла й 10-хвилинною відмовою у HA 2.3.7?',
          a: 'До 2 хвилин поди лишаються на місці без зайвого переміщення; понад 2 хвилини вузол визнається втраченим і сервіси мігрують на два інші вузли (~10 хв) за VIP-доступом.',
          difficulty: 'Senior'
        },
        {
          q: 'Ваша ПЕРША дія при апаратному збої материнської плати одного з 3 вузлів кластера?',
          a: 'Негайно зняти позавузловий **Automation Backup**, поки 2 вузли тримають кворум (падіння другого паралізує кластер), а далі готувати точний за версією RMA.',
          difficulty: 'Principal'
        },
        {
          q: 'Яку IP-адресу та версію образу треба вказати при заміні RMA-вузла?',
          a: 'Точну базову версію ISO, що відповідає вцілілому кластеру, та **Cluster IP** (не Enterprise VIP!) живого учасника.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План безпечного обслуговування та RMA для 3-вузлового HA кластера',
        objectives: ['Описати карту IP 3-вузлового кластера', 'Закласти послідовність бекапу, drain і rejoin'],
        steps: [
          'Складіть покроковий план: перевірка `magctl node display`, Automation Backup, `maglev node drain`, перевірка `drain_history`, вимкнення.',
          'Опишіть повернення: очікування 30–45 хв `Ready`, `maglev node allow`, `Activate HA`.',
          'Поясніть заборону `maglev node remove` на деградованій парі з 2 вузлів без TAC.'
        ]
      }
    },
    {
      title: 'Kworum 3-Node HA, przełączenie <2 min vs >2 min i odtwarzanie po awarii węzła',
      designBrief:
        'Bezpiecznie zarządzaj 3-węzłowym klastrem HA Catalyst Center: mechanizm kworum `2/3`, progi `<2 min` vs `>2 min`, ograniczenia pracy zdegradowanej na 2 węzłach oraz procedura wymiany RMA.',
      overview:
        'Wysoka dostępność Catalyst Center działa WYŁĄCZNIE jako **klaster 3-węzłowy** (brak stałej pary 2-węzłowej active/standby!). Kworum wymaga obecności minimum **2 z 3 węzłów**. Maszyna stanów HA oddziela krótkie zaniki (`<2 min`: brak GUI, usługi zostają na węźle) od dłuższych awarii (`>2 min`: usługi migrują automatycznie na ocalałe 2 węzły przez VIP) i surowo zabrania usuwania węzła ze zdegradowanej pary.',
      keyConcepts: [
        {
          term: 'Ścisły wymóg kworum 2 z 3',
          detail: 'Awaria JEDNEGO węzła utrzymuje kworum (2/3) i zarządzanie siecią. Jednoczesna utrata DWÓCH węzłów niszczy kworum oraz zatrzymuje GUI/API aż do powrotu łączności.'
        },
        {
          term: 'Próg 2 minut (<2 min vs >2 min)',
          detail: 'Poniżej 2 min: GUI chwilowo niedostępne, brak migracji podów. Powyżej 2 min: GUI działa przez VIP na 2 węzłach, a obciążenie migruje (~10 min); historyczne dane Assurance zostają zachowane.'
        },
        {
          term: 'Planowe opróżnienie (Drain) i powrót węzła',
          detail: 'Przed pracami uruchom `maglev node drain <ip>`, sprawdź `drain_history` i wyłącz węzeł; po uruchomieniu odczekaj `30–45 min` do `Ready`, wykonaj `maglev node allow` + `Activate High Availability`.'
        }
      ],
      architectureDetails: [
        'NIGDY nie traktuj klastra po awarii 1 węzła jako docelowego: gdy tylko padnie jeden węzeł, NATYCHMIAST wykonaj zewnętrzny **Automation Backup**, zanim awaria drugiego odbierze kworum!',
        'Pułapka RMA: wymienione urządzenie musi mieć zainstalowaną **dokładnie tę samą bazową wersję ISO** co pozostałe węzły oraz połączyć się do **Cluster IP** działającego węzła.',
        'Warunek i ryzyko: nigdy nie wykonuj `maglev node remove`, gdy działają już tylko 2 węzły, bez wyraźnej instrukcji Cisco TAC — grozi to uszkodzeniem etcd i baz danych.',
        'Odzyskanie: po naprawie uruchom 3. węzeł, poczekaj 30–45 min na stan `Ready`, następnie wykonaj `maglev node allow` i **Activate High Availability**.'
      ],
      cliTitles: [
        'Bezpieczne opróżnienie (Drain), usunięcie RMA i ponowne dołączenie węzła',
        'Audyt kworum przy nagłej awarii jednego węzła'
      ],
      expected:
        'Simulated evidence: `magctl node display` potwierdza 3 zdrowe węzły (`2/3` kworum zachowane podczas RMA jednego węzła), opóźnienie `<10 ms` oraz `0` zawieszonych podów split-brain.',
      comparisonTable: {
        title: 'Zachowanie klastra HA Catalyst Center podczas awarii (Cisco HA Guide)',
        headers: ['Zdarzenie awaryjne', 'Kworum klastra', 'Zachowanie GUI i NBI', 'Wymagane działanie operatora'],
        rows: [
          ['Utrata 1 węzła `< 2 min`', 'Utrzymane (2/3)', 'GUI niedostępne ~2 min; brak migracji podów', 'Monitoruj `magctl node display`'],
          ['Utrata 1 węzła `> 2 min`', 'Utrzymane (2/3)', 'GUI działa przez VIP na 2 węzłach; migracja usług', '**Natychmiast wykonaj Automation Backup**; diagnoza/RMA'],
          ['Jednoczesna utrata 2 węzłów', '**UTRACONE (1/3)**', 'Klaster nieczynny; GUI/API offline', 'Przywróć zasilanie/sieć; kontakt z TAC przy problemie'],
          ['Awaria Cluster NIC na 1 węźle', 'Wykrycie do 5m', 'Alert o niedostępnych usługach; migracja do 10m', 'Napraw link L2 Cluster SFP i sprawdź `<10 ms`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zastępczy węzeł RMA nie może dołączyć do klastra po podaniu Enterprise VIP',
          causes: ['Wpisano Enterprise/Management IP zamiast **Cluster IP** aktywnego węzła lub wersja bazowa ISO różni się od klastra.'],
          resolution: ['Zainstaluj dokładnie bazowe ISO zgodne z klastrem i podaj **Cluster IP** zdrowego węzła podczas dołączania.']
        },
        {
          symptom: 'Po włączeniu naprawionego węzła usługi nadal siedzą tylko na 2 węzłach',
          causes: ['Pominięto `maglev node allow <ip>` i `Activate High Availability` po 30–45 minutach startu.'],
          resolution: ['Poczekaj na `Ready` w `magctl node display`, uruchom `maglev node allow` i kliknij **Activate High Availability**.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco wymaga 3 węzłów dla HA Catalyst Center zamiast tradycyjnej pary 2-węzłowej active/standby?',
          a: 'B1-B2: Trzy węzły zapobiegają split-brain dzięki zgodzie co najmniej dwóch z nich. Senior: Rozproszony konsensus Kubernetes (etcd/bazy) wymaga nieparzystego kworum (`2 z 3`); para 2 węzłów nie rozstrzyga podziału sieci bez arbitra i grozi rozjazdem baz.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym różni się 90-sekundowe zniknięcie węzła od 10-minutowej awarii w Catalyst Center HA 2.3.7?',
          a: 'Poniżej 2 minut pody pozostają przypięte, aby uniknąć zbędnych migracji; powyżej 2 minut kontroler uznaje utratę węzła, udostępnia GUI przez VIP na 2 ocalałych i migruje usługi w ~10 minut.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka jest Twoja PIERWSZA czynność operacyjna po awarii płyty głównej w jednym z 3 węzłów?',
          a: 'Natychmiastowe uruchomienie **Automation Backup** poza klaster, dopóki ocalałe 2 węzły utrzymują kworum, a następnie przygotowanie wymiany RMA dokładnie tej samej wersji.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki adres IP oraz obraz systemu należy podać przy włączaniu wymienionego węzła RMA?',
          a: 'Dokładnie bazową wersję ISO klastra oraz adres **Cluster IP** (nie Enterprise VIP!) aktywnego sąsiada.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Procedura utrzymaniowa i RMA dla 3-węzłowego klastra HA',
        objectives: ['Opracuj mapę IP klastra 3-węzłowego', 'Ułóż kolejność backupu, drainu oraz przyłączenia'],
        steps: [
          'Spisz kroki: sprawdzenie `magctl node display`, Automation Backup, `maglev node drain`, weryfikacja `drain_history` i wyłączenie.',
          'Opisz powrót: oczekiwanie 30–45 min na `Ready`, `maglev node allow`, `Activate HA`.',
          'Wyjaśnij zakaz wykonywania `maglev node remove` na zdegradowanej parze 2 węzłów bez TAC.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. catc-dependencies-licensing-ise-certs-proxy
  // =========================================================================
  regTopic(
    'cisco',
    'catc-dependencies-licensing-ise-certs-proxy',
    {
      title: 'Зовнішні залежності: NTP, DNS, PKI-сертифікати, Proxy, Smart Licensing та ISE pxGrid',
      designBrief:
        'Налаштувати й захистити критичні інфраструктурні залежності Catalyst Center: точність NTP, A+PTR DNS, SAN X.509 сертифікати, проксі/air-gap CCO, рівні ліцензій Smart Licensing та довіру ISE ERS + pxGrid.',
      overview:
        'Надійність Catalyst Center спирається на пʼять зовнішніх опор: **NTP** (дрейф руйнує кореляцію Assurance й токени), **DNS** (`A` і `PTR` для вузлів, ISE та `pnpserver`), **Сертифікати** (SAN + EKU `serverAuth`/`clientAuth`), **Proxy/Air-Gap** до CCO та **Smart Licensing** (`Essentials` vs `Advantage`) разом з інтеграцією **Cisco ISE** ERS/pxGrid.',
      keyConcepts: [
        {
          term: 'Заміна сертифіката від Enterprise CA та вимоги SAN',
          detail: 'Самопідписаний сертифікат зриває `verify=True` в Python і pxGrid. Випустіть сертифікат Enterprise CA із FQDN і VIP у `SAN` та повним ланцюжком Root/Sub-CA у Trustpool.'
        },
        {
          term: 'Рівні ліцензій Smart Licensing (Essentials проти Advantage)',
          detail: 'Базовий інвентар, Discovery, CLI-шаблони та базовий SWIM працюють на Cisco DNA Essentials, а Assurance AI-аналітика, SD-Access Fabric, AVC/QoS та Group-Based Policy вимагають **Advantage** (чи Premier).'
        },
        {
          term: 'Подвійна інтеграція з Cisco ISE (ERS/OpenAPI + pxGrid 2.0)',
          detail: 'Catalyst Center одночасно є клієнтом pxGrid (читає сесії/SGT для Client 360) і ERS/OpenAPI адміністратором (реєструє NAD-світчі в ISE під час провіжнингу).'
        }
      ],
      architectureDetails: [
        'Середовища Air-gap проти Proxy: закриті заводи без прямого інтернету використовують або автентифікований вихідний HTTPS-проксі (без TLS MITM інспекції Cisco-доменів!), або офлайн процедуру Air Gap Deployment Guide.',
        'Пастка довіри ISE: оновлення сертифіката на Catalyst Center або ISE pxGrid без взаємного обміну новим ланцюжком CA миттєво переводить інтеграцію в статус `FAILED`.',
        'Передумова та ризик: завантаження leaf-сертифіката без обох EKU (`serverAuth` + `clientAuth`) або невідповідним приватним ключем блокує доступ до UI до відновлення через `maglev`.',
        'Детермінований відкат: тримайте архів попередніх ключів і CA-ланцюжка; при розсинхронізації ISE користуйтеся офіційною нотою *Reintegrate Cisco ISE with Catalyst Center* без видалення політик сайтів.'
      ],
      cliTitles: [
        'Передінсталяційна перевірка інфраструктури та сертифікатів (Linux Bastion)',
        'Перевірка узгодженості телеметрії й PnP довіри на IOS-XE'
      ],
      expected:
        'Simulated evidence: `openssl s_client` підтверджує повний SAN-ланцюжок на Catalyst Center та ISE pxGrid, `ntpstat`/`show ntp` показують `< 1s` дрейфу, а проксі виключення ізольовані.',
      comparisonTable: {
        title: 'Пʼять обовʼязкових залежностей та радіус їх збою',
        headers: ['Залежність', 'Технічна вимога', 'Симптом збою'],
        rows: [
          ['**NTP**', 'Stratum 1/2/3 синхронно на кластері, світчах, WLC і ISE', 'Збій токенів, порожній Assurance, хибні події онбордингу'],
          ['**DNS**', 'A + PTR записи для FQDN кластера, `pnpserver`, вузлів ISE', 'Відмова PnP, збій виявлення вузлів pxGrid, помилки CCO'],
          ['**PKI / Certs**', 'SAN FQDN+VIP, `serverAuth`+`clientAuth` EKU, повний CA-ланцюг', 'Обрив pxGrid, `SSLError` у Python, відмова mTLS PnP'],
          ['**Proxy / CCO**', 'HTTPS проксі без SSL-розшифрування доменів Cisco (або Air-Gap)', 'Не завантажуються образи CCO й Compatibility Matrix'],
          ['**Smart Licensing**', 'CSSM/SSM On-Prem відповідно до Essentials/Advantage парку', 'Статус Out-of-Compliance та обмеження функцій Advantage']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтеграція ISE перейшла в `FAILED` одразу після планової ротації сертифіката ISE',
          causes: ['Catalyst Center тримає старий pxGrid-сертифікат або не імпортовано нову Sub-CA у Trustpool.', 'Внутрішні IP ISE випадково пішли через корпоративний HTTPS-проксі.'],
          resolution: ['Внесіть RFC 1918 / внутрішні підмережі ISE у виключення No-Proxy.', 'Імпортуйте новий CA ланцюжок в Trustpool і перепідтвердьте клієнта в `ISE > pxGrid Services`.']
        },
        {
          symptom: 'SWIM видає "Unable to connect to Cisco.com" за корпоративним проксі',
          causes: ['Проксі виконує SSL-інспекцію, підміняючи сертифікат `software.cisco.com`, або застаріли облікові дані проксі.'],
          resolution: ['Додайте домени Cisco у виняток SSL decryption згідно з Admin Guide або імпортуйте `.bin` вручну.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому TLS-інспекція на вихідному корпоративному проксі ламає завантаження CCO / Smart Licensing у Catalyst Center?',
          a: 'B1-B2: Контролер перевіряє справжній сертифікат Cisco і відхиляє підставлений проксі-сертифікат. Senior: Maglev закріплює довірені ланцюжки Cisco PKI; підміна сертифіката при MITM-інспекції зриває SSL handshake до вимкнення декрипту.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо системному сертифікату Catalyst Center обидва EKU (`serverAuth` + `clientAuth`) і запис VIP IP + FQDN у SAN?',
          a: 'Catalyst Center одночасно виступає HTTPS-сервером (для GUI, API, PnP) І mTLS-клієнтом pxGrid/вебхуків щодо Cisco ISE (`clientAuth`).',
          difficulty: 'Principal'
        },
        {
          q: 'Що трапиться, якщо Catalyst Center та ISE мають точний NTP, а світчі віддаленого заводу відстали на 20 секунд?',
          a: 'Assurance зводить події syslog/SNMP/RADIUS за часовою міткою; розходження >5с спотворює послідовність або викидає події за вікно кореляції.',
          difficulty: 'Senior'
        },
        {
          q: 'Які функції працюють на ліцензії Cisco DNA Essentials проти Advantage на 2 000 світчах C9300?',
          a: 'Essentials покриває інвентар, топологію, PnP, шаблони CLI та базовий SWIM; AI-аналітика Assurance, SD-Access Fabric, Application Visibility та Group-Based Policy потребують Advantage.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит PKI SAN/EKU, виключень проксі та довіри ISE',
        objectives: ['Перевірити SAN та обидва EKU через OpenSSL CLI', 'Скласти No-Proxy список та послідовність відновлення pxGrid'],
        steps: [
          'Проінспектуйте SAN і EKU (`TLS Web Server Authentication`, `TLS Web Client Authentication`) на тестовому сертифікаті через `openssl`.',
          'Опишіть перелік виключень No-Proxy для підмереж ISE та VIP кластера.',
          'Зафіксуйте кроки реінтеграції ISE pxGrid/ERS після ротації сертифіката.'
        ]
      }
    },
    {
      title: 'Zależności zewnętrzne: NTP, DNS, certyfikaty PKI, Proxy, Smart Licensing i ISE pxGrid',
      designBrief:
        'Zabezpiecz kluczowe zależności Catalyst Center: precyzję NTP, rekordy A+PTR DNS, certyfikaty SAN X.509, ruch CCO przez proxy/air-gap, poziomy Smart Licensing i zaufanie ISE ERS + pxGrid.',
      overview:
        'Stabilność Catalyst Center opiera się na pięciu zewnętrznych filarach: **NTP** (dryft psuje korelację Assurance i tokeny), **DNS** (`A` i `PTR` dla węzłów, ISE i `pnpserver`), **Certyfikaty** (SAN + EKU `serverAuth`/`clientAuth`), **Proxy/Air-Gap** do CCO oraz **Smart Licensing** (`Essentials` vs `Advantage`) z integracją **Cisco ISE** ERS/pxGrid.',
      keyConcepts: [
        {
          term: 'Wymiana certyfikatu na Enterprise CA i wymogi SAN',
          detail: 'Certyfikaty samopodpisane psują `verify=True` w Pythonie i pxGrid. Wgraj certyfikat z Enterprise CA posiadający w `SAN` zarówno FQDN, jak i adresy VIP wraz z pełnym łańcuchem Root/Sub-CA w Trustpool.'
        },
        {
          term: 'Dopasowanie licencji Smart Licensing (Essentials vs Advantage)',
          detail: 'Inwentarz, Discovery, szablony CLI oraz bazowy SWIM działają w DNA Essentials, natomiast analityka AI Assurance, SD-Access Fabric, AVC/QoS i Group-Based Policy wymagają **Advantage** (lub Premier).'
        },
        {
          term: 'Podwójna integracja z Cisco ISE (ERS/OpenAPI + pxGrid 2.0)',
          detail: 'Catalyst Center pełni rolę klienta pxGrid (pobiera sesje/SGT do Client 360) oraz administratora ERS/OpenAPI (rejestruje przełączniki NAD w ISE podczas provisioningu).'
        }
      ],
      architectureDetails: [
        'Środowiska Air-gap vs Proxy: odizolowane zakłady bez bezpośredniego internetu wymagają albo uwierzytelnianego proxy HTTPS (z wyłączeniem inspekcji TLS na domenach Cisco!), albo procedury offline z Air Gap Deployment Guide.',
        'Pułapka zaufania ISE: odnowienie certyfikatu na Catalyst Center lub ISE pxGrid bez wymiany nowego łańcucha CA po obu stronach natychmiast zmienia status integracji na `FAILED`.',
        'Warunek i ryzyko: wgranie certyfikatu bez obu rozszerzeń EKU (`serverAuth` + `clientAuth`) lub ze złym kluczem prywatnym blokuje GUI do czasu przywrócenia przez `maglev`.',
        'Deterministyczne wycofanie: zabezpiecz wcześniejszy zestaw kluczy i CA; przy rozpadzie integracji z ISE postępuj według noty *Reintegrate Cisco ISE with Catalyst Center* bez kasowania polityk lokalizacji.'
      ],
      cliTitles: [
        'Przedwdrożeniowa weryfikacja infrastruktury i certyfikatów (Linux Bastion)',
        'Sprawdzenie spójności telemetrii oraz zaufania PnP w IOS-XE'
      ],
      expected:
        'Simulated evidence: `openssl s_client` potwierdza pełny łańcuch SAN na Catalyst Center i ISE pxGrid, `ntpstat`/`show ntp` wykazują dryft `< 1s`, a wyjątki proxy są poprawnie wyizolowane.',
      comparisonTable: {
        title: 'Pięć obowiązkowych zależności i zasięg skutków awarii',
        headers: ['Zależność', 'Wymaganie techniczne', 'Objaw w razie błędu'],
        rows: [
          ['**NTP**', 'Stratum 1/2/3 spójne na klastrze, przełącznikach, WLC i ISE', 'Błędy walidacji tokenów, brak danych Assurance, fałszywe alerty'],
          ['**DNS**', 'Rekordy A + PTR dla FQDN klastra, `pnpserver` i węzłów ISE', 'Błąd PnP, problemy wykrywania pxGrid, zawieszenie pobrań CCO'],
          ['**PKI / Certs**', 'SAN FQDN+VIP, `serverAuth`+`clientAuth` EKU, łańcuch CA', 'Zerwanie pxGrid, `SSLError` w Pythonie, odmowa mTLS PnP'],
          ['**Proxy / CCO**', 'Proxy HTTPS bez inspekcji SSL na domenach Cisco (lub Air-Gap)', 'Brak pobierania obrazów i aktualizacji Compatibility Matrix w SWIM'],
          ['**Smart Licensing**', 'CSSM online / SSM On-Prem zgodne z Essentials/Advantage', 'Ostrzeżenia Out-of-Compliance i blokada funkcji Advantage']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Status integracji ISE zmienił się na `FAILED` tuż po corocznym odnowieniu certyfikatu na ISE',
          causes: ['Catalyst Center ma nadal stary certyfikat pxGrid albo nie wgrano nowej Sub-CA do Trustpool.', 'Wewnętrzne adresy ISE puszczono przypadkiem przez firmowe proxy HTTPS.'],
          resolution: ['Wyłącz ruch do RFC 1918 / adresów ISE z konfiguracji Proxy.', 'Wgraj zaktualizowane CA ISE do Trustpool i zaakceptuj klienta ponownie w `ISE > pxGrid Services`.']
        },
        {
          symptom: 'Repozytorium SWIM zgłasza „Unable to connect to Cisco.com” za firmowym proxy',
          causes: ['Proxy wykonuje inspekcję TLS MITM podmieniając certyfikat `software.cisco.com` lub wygasło hasło proxy.'],
          resolution: ['Dodaj domeny pobierania Cisco do wyjątków deszyfrowania SSL zgodnie z Admin Guide albo wgrywaj pliki `.bin` ręcznie.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego deszyfrowanie SSL/TLS na wychodzącym proxy psuje pobieranie obrazów CCO i Smart Licensing w Catalyst Center?',
          a: 'B1-B2: Kontroler sprawdza autentyczny certyfikat Cisco i odrzuca podstawiony certyfikat proxy. Senior: Maglev weryfikuje zaufane łańcuchy PKI Cisco; wstawienie certyfikatu proxy przy MITM zrywa handshake SSL bez dodania wyjątków.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego certyfikat systemowy Catalyst Center musi posiadać oba EKU (`serverAuth` + `clientAuth`) oraz zarówno FQDN, jak i VIP IP w SAN?',
          a: 'Ponieważ pełni jednocześnie rolę serwera HTTPS (GUI, API, PnP) ORAZ klienta mTLS pxGrid/webhooków łączącego się z Cisco ISE (`clientAuth`).',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie, gdy Catalyst Center i ISE mają dokładny NTP, ale przełączniki w oddziale spóźniają się o 20 sekund?',
          a: 'Assurance koreluje zdarzenia syslog/SNMP/RADIUS po czasie; rozjazd >5s zaburza kolejność lub wyrzuca zdarzenia poza okno korelacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Co działa przy licencji Cisco DNA Essentials na 2 000 przełączników C9300, a co wymaga Advantage?',
          a: 'Essentials obejmuje inwentarz, topologię, PnP, szablony CLI i podstawowy SWIM; analityka AI Assurance, SD-Access Fabric, AVC i polityki grupowe wymagają Advantage.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt PKI SAN/EKU, reguł ominięcia Proxy i integracji z ISE',
        objectives: ['Sprawdź SAN oraz oba EKU w OpenSSL CLI', 'Zbuduj listę No-Proxy i kroki reintegracji pxGrid'],
        steps: [
          'Zweryfikuj pola SAN oraz EKU (`Server Auth`, `Client Auth`) na testowym certyfikacie przez `openssl`.',
          'Sporządź wykluczenia No-Proxy dla podsieci wewnętrznych, węzłów ISE i VIP klastra.',
          'Prześledź procedurę ponownego powiązania ISE pxGrid/ERS po wymianie certyfikatów.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. catc-upgrade-backup-restore-dr-global-mgr
  // =========================================================================
  regTopic(
    'cisco',
    'catc-upgrade-backup-restore-dr-global-mgr',
    {
      title: 'Оновлення контролера, бекапи Automation проти Assurance, DR та Global Manager',
      designBrief:
        'Планувати оновлення самого Catalyst Center (`2.3.7.x -> 3.x`), розділяти бекапи Automation (SFTP/PostgreSQL) та Assurance (NFS), будувати Disaster Recovery і федерацію Global Manager.',
      overview:
        'Оновлення самого контролера відбувається у два етапи: **System Upgrade** (платформа Maglev + K8s) і **Application Package Updates**. Критично розрізняти **Automation Backup** (малий, швидкий, SFTP/NFS щодня) та **Assurance Backup** (величезна аналітика, суворо **NFS**). Багаторегіональні підприємства можуть консолідувати видимість у **Catalyst Center Global Manager**.',
      keyConcepts: [
        {
          term: 'Automation Backup проти Assurance Backup',
          detail: 'Automation зберігає PostgreSQL намір, сайти, пули, шаблони та метадані SWIM через SCP/SFTP/NFS (`швидке щоденне RPO`). Assurance копіює величезні часові ряди метрик і суворо вимагає швидкий **NFS**.'
        },
        {
          term: 'Життєвий цикл оновлення та передпольотний health-check',
          detail: 'Звіряйте проміжні хопи у Release Notes/Upgrade Guide (не стрибайте через непідтримувані версії!), перевіряйте `3/3 Ready`, свіжий позавузловий бекап та зелені pre-check перед стартом.'
        },
        {
          term: 'Disaster Recovery (VIP-перемикання / Witness) і Global Manager',
          detail: 'Нативний DR (`Main <-> Recovery` + Witness) захищає від втрати всього ЦОД. **Global Manager** збирає кілька незалежних регіональних кластерів Catalyst Center на єдину оглядову консоль NOC.'
        }
      ],
      architectureDetails: [
        'Тримання 30–90 днів даних Assurance значно збільшує обʼєм бекапу NFS — контролюйте Automation та Assurance бекапи окремо, щоб затримка Assurance не зривала щоденний конфігураційний бекап!',
        'Пастка сумісності Restore: бекап Automation відновлюється ВИКЛЮЧНО на аплаєнс **тієї самої версії та патча Catalyst Center** — не можна зняти бекап із 2.3.7.4 і напряму залити на 3.2.4!',
        'Передумова та ризик: запуск оновлення при 2 з 3 вузлів, `<20%` вільного `/data` або без бекапу загрожує застряганням у `System Update Failed`.',
        'Детермінований відкат: "кнопки даунгрейду" після міграції схем БД немає — відкат полягає у чистій переінсталяції попередньої версії + відновленні перевіреного бекапу (або DR failover).'
      ],
      cliTitles: [
        'Скрипт перевірки готовності до оновлення та бекапів (Maglev CLI)',
        'Стандарт політики резервного копіювання (синтетичний корпоративний графік)'
      ],
      expected:
        'Simulated evidence: перед-оновлювальна перевірка підтверджує цілісність позавузлового NFS/SCP бекапу (`magctl backup display`) і коректний шлях апгрейду за Compatibility Matrix.',
      comparisonTable: {
        title: 'Типи резервних копій, моделі DR та межі Global Manager',
        headers: ['Механізм', 'Протокол / Вимога', 'Від чого захищає', 'Головне обмеження'],
        rows: [
          ['**Automation Backup**', 'SFTP або NFS + ключ шифрування', 'Втрата сайтів, пулів, шаблонів, облікових даних, SWIM DB', 'Відновлення лише на ТОЧНО ту саму версію; втрачений пароль не відновлюється'],
          ['**Assurance Backup**', 'Виділений **NFS** сервер обовʼязковий', 'Історичні графіки клієнтів і пристроїв (14–90 днів)', 'Великі обсяги I/O; не працює через звичайний SFTP'],
          ['**Native DR (1+1 / Witness)**', 'Main + Recovery + Witness сайт', 'Повна втрата основного ЦОД', 'Суворий бюджет WAN RTT і ідентичне ПЗ/залізо'],
          ['**Global Manager**', 'Окремий вузол GM', 'Мультикластерний огляд для NOC/менеджменту', 'Зводить кілька регіонів; не замінює всі локальні пуші безпосередньо']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Плановий бекап падає після переїзду сховища, хоча SFTP-тест для Automation проходить',
          causes: ['Вказано SFTP-приймач, тоді як у завдання входив Assurance-бекап (який вимагає **NFS**!).'],
          resolution: ['Виділіть правильний NFS-експорт (`no_root_squash` згідно з Admin Guide) або рознесіть щоденний SFTP Automation і тижневий NFS Assurance.']
        },
        {
          symptom: 'Спроба відновити бекап 2.3.7.4 на чистий RMA-аплаєнс 3.1.6 обривається помилкою',
          causes: ['Розбіжність версій: схеми БД жорстко привʼязані до точної версії ПЗ.'],
          resolution: ['Перевстановіть RMA-сервер на 2.3.7.4, розгорніть бекап і лише потім проведіть штатне оновлення до 3.1.6.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому корпоративні стандарти розділяють щоденні Automation-бекапи й Assurance-бекапи?',
          a: 'B1-B2: Automation малі й швидкі, а Assurance величезні й вимагають NFS. Senior: В Automation лежать критичні наміри (пули, шаблони, сайти, облікові записи), які легко тримати щоденним RPO по SFTP/NFS, тоді як терабайтні історії Assurance при спільному запуску можуть зірвати вікно бекапу.',
          difficulty: 'Principal'
        },
        {
          q: 'Що станеться у разі втрати парольної фрази бекапу або спроби залити бекап на новіший мінорний реліз?',
          a: 'Загублена passphrase робить архів нерозшифровуваним назавжди; відмінність версій блокує відновлення через незбіг схем PostgreSQL/Neo4j — спершу встановлюється ідентична вихідна версія.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому не існує "кнопки даунгрейду" у разі збою мажорного оновлення Catalyst Center?',
          a: 'Під час апгрейду мігрують схеми десятків контейнерів і баз даних — безпечний відкат вимагає чистого інсталювання попередньої версії та заливання передоновлювального бекапу або DR-переключення.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли виправданий Catalyst Center Global Manager?',
          a: 'Коли компанія тримає декілька регіональних кластерів (масштаб, суверенність даних, затримка WAN AMER/EMEA/APAC), але NOC потребує єдиної глобальної панелі здоровʼя та інвентарю.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План DR та перед-оновлювальних воріт контролера',
        objectives: ['Визначити Tier-1 (Automation) та Tier-2 (Assurance) цілі RPO/RTO', 'Звірити переходи апгрейду `2.3.7.x -> 3.x` і вимоги відновлення'],
        steps: [
          'Окресліть графіки щоденного Automation і тижневого Assurance NFS та зберігання паролів у Vault.',
          'Перевірте допустимі кроки оновлень без перестрибувань.',
          'Складіть послідовність чистої інсталяції + restore із точним збігом версії.'
        ]
      }
    },
    {
      title: 'Cykl aktualizacji kontrolera, kopie Automation vs Assurance, DR oraz Global Manager',
      designBrief:
        'Planuj aktualizacje samego Catalyst Center (`2.3.7.x -> 3.x`), rozdzielaj kopie Automation (SFTP/PostgreSQL) od Assurance (NFS), projektuj Disaster Recovery oraz federację Global Manager.',
      overview:
        'Aktualizacja samego kontrolera przebiega w dwóch etapach: **System Upgrade** (platforma Maglev + K8s) oraz **Application Package Updates**. Kluczowe jest rozdzielenie **Automation Backup** (małe, szybkie kopie dzienne SFTP/NFS) od **Assurance Backup** (masywne dane telemetryczne wymagające dedykowanego **NFS**). Wieloregionalne firmy mogą spiąć widoczność w **Catalyst Center Global Manager**.',
      keyConcepts: [
        {
          term: 'Automation Backup vs Assurance Backup',
          detail: 'Automation zapisuje PostgreSQL intencji, lokalizacje, pule, szablony i metadane SWIM przez SCP/SFTP/NFS (`szybkie dzienne RPO`). Assurance przechowuje rozległe szeregi czasowe analityki i bezwzględnie wymaga wydajnego **NFS**.'
        },
        {
          term: 'Cykl aktualizacji i wstępne testy zdrowia',
          detail: 'Sprawdzaj dozwolone ścieżki aktualizacji w Release Notes (nie przeskakuj nieobsługiwanych wydań!), potwierdź `3/3 Ready`, świeżą kopię poza klastrem oraz zielone testy pre-check przed startem.'
        },
        {
          term: 'Disaster Recovery (przełączenie VIP / Witness) i Global Manager',
          detail: 'Natywny DR (`Main <-> Recovery` + Witness) chroni przed utratą całego DC. **Global Manager** integruje kilka niezależnych klastrów regionalnych w jeden wspólny ekran NOC.'
        }
      ],
      architectureDetails: [
        'Utrzymywanie 30–90 dni historii Assurance drastycznie wydłuża okna kopii NFS — monitoruj osobno status Automation i Assurance, by przeciążenie NFS nie opóźniało codziennych kopii konfiguracji!',
        'Pułapka kompatybilności odtwarzania: backup Automation wolno przywrócić WYŁĄCZNIE na urządzenie w **identycznej wersji i łatce Catalyst Center** — nie wgrasz kopii z 2.3.7.4 bezpośrednio na 3.2.4!',
        'Warunek i ryzyko: rozpoczęcie aktualizacji klastra na 2 z 3 węzłów, przy `<20%` wolnego `/data` albo bez backupu grozi zatrzymaniem w stanie `System Update Failed`.',
        'Deterministyczne wycofanie: po migracji schematów baz danych nie ma przycisku „downgrade” — odtworzenie polega na czystej reinstalacji starej wersji i wgraniu sprawdzonej kopii sprzed zmiany (lub przełączeniu DR).'
      ],
      cliTitles: [
        'Skrypt sprawdzający gotowość do aktualizacji i kopii zapasowych (Maglev CLI)',
        'Standard polityki kopii zapasowych (syntetyczny harmonogram firmowy)'
      ],
      expected:
        'Simulated evidence: test przed aktualizacją weryfikuje zewnętrzne kopie NFS/SCP (`magctl backup display`) i poprawność ścieżki przejścia z Compatibility Matrix.',
      comparisonTable: {
        title: 'Typy kopii zapasowych, modele DR i rola Global Manager',
        headers: ['Mechanizm', 'Protokół / Wymaganie', 'Przed czym chroni', 'Główne ograniczenie'],
        rows: [
          ['**Automation Backup**', 'SFTP lub NFS + hasło szyfrowania', 'Utrata lokalizacji, pul, szablonów, poświadczeń, bazy SWIM', 'Restore wyłącznie na IDENTYCZNĄ wersję; brak odzyskania zagubionego hasła'],
          ['**Assurance Backup**', 'Wymagany dedykowany serwer **NFS**', 'Historyczne metryki klientów i urządzeń (14–90 dni)', 'Duże obciążenie I/O; brak obsługi samego SFTP'],
          ['**Native DR (1+1 / Witness)**', 'Main + Recovery + Witness', 'Pełna awaria głównego Data Center', 'Ścisłe wymogi pasma/RTT WAN i zgodności wersji'],
          ['**Global Manager**', 'Osobny węzeł wirtualny/sprzętowy', 'Skonsolidowany pulpit wielu klastrów dla NOC', 'Agreguje kontrolery regionalne; nie zastępuje bezpośrednio każdej funkcji pchania zmian']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Planowy backup zawodzi po migracji macierzy, mimo że test samego Automation SFTP przechodzi',
          causes: ['Wskazano cel SFTP, podczas gdy zadanie obejmowało też dane Assurance wymagające serwera **NFS**!'],
          resolution: ['Skonfiguruj udział NFS (`no_root_squash` wg Admin Guide) albo oddziel dzienne kopie SFTP Automation od tygodniowych NFS Assurance.']
        },
        {
          symptom: 'Próba wgrania backupu 2.3.7.4 na świeże urządzenie RMA w wersji 3.1.6 przerywa się błędem',
          causes: ['Niezgodność wersji: kopie są sztywno powiązane ze schematem bazy danej edycji.'],
          resolution: ['Zainstaluj na RMA dokładnie wersję 2.3.7.4, wykonaj restore, a następnie przejdź oficjalną ścieżką aktualizacji do 3.1.6.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego procedury rozdzielają codzienne kopie Automation od kopii Assurance w Catalyst Center?',
          a: 'B1-B2: Automation są małe i szybkie, a Assurance ogromne i wymagają NFS. Senior: Automation zabezpiecza krytyczną konfigurację intencji (lokalizacje, pule, szablony, SWIM) szybkim dziennym RPO przez SFTP/NFS, podczas gdy terabajtowe dane Assurance mogłyby opóźnić lub zawiesić backup.',
          difficulty: 'Principal'
        },
        {
          q: 'Co się stanie po utracie hasła szyfrującego kopii lub przy próbie restore na wyższą wersję Catalyst Center?',
          a: 'Utrata hasła trwale uniemożliwia odszyfrowanie archiwum; niezgodność wersji blokuje odtworzenie przez zmieniony schemat baz — najpierw musisz wgrać dokładnie wersję źródłową.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego po przerwaniu dużej aktualizacji Catalyst Center nie ma prostego przycisku „downgrade”?',
          a: 'Podczas aktualizacji zmieniają się obrazy kontenerów i struktury dziesiątek baz danych; bezpieczny powrót wymaga czystej instalacji poprzedniego wydania i odtworzenia kopii sprzed prac (lub przełączenia DR).',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy międzynarodowa firma powinna wdrożyć Catalyst Center Global Manager?',
          a: 'Gdy wymagane jest kilka niezależnych klastrów regionalnych (skala, rezydencja danych, opóźnienia WAN AMER/EMEA/APAC), ale NOC i zarząd potrzebują jednego wspólnego panelu zasobów i alertów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt planu DR oraz bramek przed aktualizacją kontrolera',
        objectives: ['Określ budżety RPO/RTO dla Tier-1 (Automation) i Tier-2 (Assurance)', 'Zweryfikuj ścieżki `2.3.7.x -> 3.x` i wymagania odtwarzania'],
        steps: [
          'Zdefiniuj harmonogramy dziennych kopii SFTP/NFS Automation i tygodniowych NFS Assurance z przechowywaniem haseł w Vault.',
          'Sprawdź dozwolone skoki aktualizacji bez pomijania wersji pośrednich.',
          'Opisz kolejność czystej reinstalacji i restore z zachowaniem ścisłej zgodności wersji.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. catc-hierarchy-50site-10country-blueprint
  // =========================================================================
  regTopic(
    'cisco',
    'catc-hierarchy-50site-10country-blueprint',
    {
      title: 'Еталон мережевої ієрархії: 50 майданчиків, 10 країн, 2 000 комутаторів і 2 000 AP',
      designBrief:
        'Побудувати однозначну 4-рівневу ієрархію (`Global > Region Area > Country Area > Site Building > Floors`) для 50 заводів, офісів, складів, R&D та ЦОД.',
      overview:
        'Ієрархія є фундаментом успадкування налаштувань, IP-пулів, мап Wi-Fi, SWIM та аналітики Assurance. Для компанії на **10 країн, 50 локацій, ~2 000 комутаторів і ~2 000 AP** помилки проєктування дерева пізніше змушують болісно перепровіжнити все, оскільки профілі, пули й привʼязки напряму тримаються за Buildings та Areas.',
      keyConcepts: [
        {
          term: 'Чітка семантика вузлів (Area проти Building проти Floor)',
          detail: '`Global` — корінь. **Areas** групують регіони й країни логічно. **Buildings** тримають адреси/координати, комутатори й підмережі. **Floors** існують строго всередині Buildings для планів поверхів RF і точок доступу.'
        },
        {
          term: 'Рекомендоване 4-рівневе дерево (`Global -> Region -> Country -> Site Building`)',
          detail: 'Використовуйте `Global / EMEA|AMER|APAC / PL|DE|... / PL-S01-MFG / Floor-XX`, не перевищуючи 4–5 рівнів вкладеності, щоб запити `/site` та успадкування лишалися швидкими.'
        },
        {
          term: 'Детермінована класифікація ролей пристроїв',
          detail: 'Позначайте точні ролі (`CORE`, `DISTRIBUTION`, `ACCESS`, `BORDER ROUTER`, `WLC`), щоб скрипти SWIM і шаблони доступу ніколи випадково не зачепили ядра ЦОД.'
        }
      ],
      architectureDetails: [
        'Кампус із кількома корпусами (Цех А + Склад B + Офіс C) моделюється як **Area (`PL-KRK-CAMPUS`)** із окремими **Buildings (`BLDG-MFG`, `BLDG-WHS`, `BLDG-OFC`)** для чіткого поділу RF-карт і доменів PoE.',
        'Відокремлення заводських OT-будівель (`MFG`) від офісних (`OFC`) дозволяє ізолювати freeze-вікна та шаблони безпеки.',
        'Передумова та ризик: переміщення вже провіжнених світчів/WLC або видалення/перейменування Area ламає IP-резерви й site-теги Wi-Fi; фіксуйте іменування (`CC-SSS-TYP`) ДО підключення 4 000 пристроїв.',
        'Детермінований відкат: зберігайте повний знімок `GET /dna/intent/api/v1/site` у Git перед масовими змінами дерева та не видаляйте непорожні Buildings.'
      ],
      cliTitles: [
        'Схема ієрархії 50 майданчиків / 10 країн (синтетичний зразок YAML)',
        'Програмне створення Area і Building через Intent API (`POST /v1/site`)'
      ],
      expected:
        'Simulated evidence: `POST /dna/intent/api/v1/site` приймає детерміновану ієрархію `Global -> Region/Country -> Site Building -> Floor` без змішаних хаотичних назв.',
      comparisonTable: {
        title: 'Вибір структури ієрархії для 50 майданчиків',
        headers: ['Профіль обʼєкта', 'Шаблон вкладеності', 'Фокус налаштувань рівня сайту'],
        rows: [
          ['**Завод (`MFG`)**', 'Site Area + Plant Building + RF Floor Maps', 'Локальні DHCP/NTP, жорсткі freeze-теги, щільні карти цехів'],
          ['**Офіс (`OFC`)**', 'Building + карти поверхів', 'Регіональні ISE PSN, гостьові SSID і 802.1X профілі'],
          ['**Склад (`WHS`)**', 'Building + високостельові RF-карти', 'Денні ліміти 100M SWIM, спрямовані антени холодних коридорів'],
          ['**Лабораторія (`RND`)**', 'Окрема Building з ізольованим пулом', 'Непродуктивні винятки змін і окремі підмережі'],
          ['**ЦОД (`DC`)**', 'Окрема `DC` Area поза філіальними хвилями', 'Окрема інтеграція C9606R SVL / C9800 HA під суворим контролем']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Точки доступу є в інвентарі, але не працюють у Wireless Provisioning / Heatmaps',
          causes: ['AP привʼязали лише до Area чи Building без створення **Floor** із фізичними розмірами.', 'На Building бракує координат/адреси.'],
          resolution: ['Додайте обʼєкти Floor під Building, задайте розміри й перенесіть AP на поверхи.']
        },
        {
          symptom: 'Регіональний фільтр SWIM випадково підтягнув ядра ЦОД C9606R у хвилю світчів доступу',
          causes: ['Невиставлена роль пристрою лишилася `ACCESS`, а DC-ядра лежали у спільній Area.'],
          resolution: ['Тримайте ЦОД в ізольованій Area `DC` і проставляйте точні ролі `CORE`/`DISTRIBUTION` одразу при онбордингу.']
        }
      ],
      interviewQA: [
        {
          q: 'Як би ви спроєктували ієрархію Catalyst Center для 50 локацій у 10 країнах (~2 000 комутаторів і 2 000 AP)?',
          a: 'B1-B2: Логічно розкладіть `Global > Region > Country > Site`, розділивши виробничі будівлі, офіси й ЦОД по поверхах. Senior: `Global > Region (EMEA/AMER/APAC) > Country > Site`; рознесення корпусів і ЦОД забезпечує чисте успадкування RF, freeze-календарів та виключає потрапляння ядер у масові хвилі доступу.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка функціональна різниця між Area, Building і Floor у Catalyst Center?',
          a: 'Areas групують політики й налаштування; Buildings несуть координати й приймають світчі та IP-резервації; Floors живуть усередині Building виключно для фізичного планування Wi-Fi AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому роль пристрою (`Role`) настільки ж критична для SWIM і Assurance, як і привʼязка до сайту?',
          a: 'Тег ролі (`CORE`, `DISTRIBUTION`, `ACCESS`, `BORDER`) не дає шаблонам доступу лягати на ядра та дозволяє відокремлювати пари ядра в окремі безпечні хвилі.',
          difficulty: 'Senior'
        },
        {
          q: 'Які ризики виникають при масовому перейменуванні й перенесенні 500 уже провіжнених комутаторів між Area?',
          a: 'Зміна ієрархії здатна зірвати привʼязки пулів IP, індексування бездротових тегів WLC і вимагає контрольованого вікна ре-провіжнингу.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка JSON-макета 50-сайтової ієрархії',
        objectives: ['Розкласти 50 майданчиків по EMEA/AMER/APAC до 4–5 рівнів', 'Перевірити ізоляцію ЦОД та координати поверхів для AP'],
        steps: [
          'Розмістіть 50 обʼєктів під `EMEA` (30), `AMER` (10) і `APAC` (10) без зайвої глибини.',
          'Відокремте будівлі Data Center від виробничих/офісних будівель.',
          'Сформулюйте авто-перевірку наявності координат на кожній Building та Floor на кожній AP.'
        ]
      }
    },
    {
      title: 'Wzorcowa hierarchia sieci: 50 lokalizacji, 10 państw, 2 000 przełączników i 2 000 AP',
      designBrief:
        'Zaprojektuj jednoznaczną 4-poziomową hierarchię (`Global > Region Area > Country Area > Site Building > Floors`) dla 50 zakładów produkcyjnych, biur, magazynów, R&D i DC.',
      overview:
        'Hierarchia stanowi fundament dziedziczenia polityk, pul IP, map Wi-Fi, kampanii SWIM oraz statystyk Assurance. W skali **10 państw, 50 obiektów, ~2 000 przełączników i ~2 000 AP** błędy struktury wymuszają potem kosztowne ponowne wdrażanie, ponieważ profile, pule IP i przypisania wiążą się wprost z obiektami Buildings i Areas.',
      keyConcepts: [
        {
          term: 'Ścisła semantyka węzłów (Area vs Building vs Floor)',
          detail: '`Global` to korzeń. **Areas** grupują regiony i kraje logicznie. **Buildings** przechowują adresy/współrzędne, przełączniki i pule. **Floors** istnieją wyłącznie wewnątrz Buildings dla planów RF oraz punktów dostępowych.'
        },
        {
          term: 'Zalecane 4-poziomowe drzewo (`Global -> Region -> Country -> Site Building`)',
          detail: 'Stosuj `Global / EMEA|AMER|APAC / PL|DE|... / PL-S01-MFG / Floor-XX`, nie przekraczając 4–5 poziomów zagłębienia, by zapytania `/site` oraz dziedziczenie działały szybko.'
        },
        {
          term: 'Deterministyczna klasyfikacja ról urządzeń',
          detail: 'Przypisuj dokładne role (`CORE`, `DISTRIBUTION`, `ACCESS`, `BORDER ROUTER`, `WLC`), aby szablony dostępowe i masowe fale SWIM nigdy nie objęły rdzeni Data Center.'
        }
      ],
      architectureDetails: [
        'Kampus wielobudynkowy (Hala A + Magazyn B + Biuro C) modeluj jako **Area (`PL-KRK-CAMPUS`)** zawierający osobne **Buildings (`BLDG-MFG`, `BLDG-WHS`, `BLDG-OFC`)** dla czystych map RF i stref PoE.',
        'Oddzielenie budynków OT (`MFG`) od biurowych (`OFC`) pozwala precyzyjnie izolować kalendarze freeze i szablony dostępu.',
        'Warunek i ryzyko: przenoszenie już uruchomionych przełączników/WLC lub kasowanie/zmiana nazw Area narusza rezerwacje pul IP i tagi site WLC; zatwierdź nazewnictwo (`CC-SSS-TYP`) PRZED włączeniem 4 000 urządzeń.',
        'Deterministyczne wycofanie: zrzuć strukturę `GET /dna/intent/api/v1/site` do Gita przed przebudową i nigdy nie usuwaj niepustych budynków.'
      ],
      cliTitles: [
        'Schemat hierarchii 50 lokalizacji / 10 krajów (syntetyczny wzorzec YAML)',
        'Programowe tworzenie Area i Building przez Intent API (`POST /v1/site`)'
      ],
      expected:
        'Simulated evidence: `POST /dna/intent/api/v1/site` akceptuje deterministyczną hierarchię `Global -> Region/Country -> Site Building -> Floor` bez niespójnych nazw.',
      comparisonTable: {
        title: 'Wybory struktury hierarchii dla 50 zakładów',
        headers: ['Profil obiektu', 'Wzorzec zagnieżdżenia', 'Kierunek ustawień poziomu lokalizacji'],
        rows: [
          ['**Zakład produkcyjny (`MFG`)**', 'Site Area + Plant Building + RF Floor Maps', 'Lokalne DHCP/NTP, ścisłe tagi freeze, gęste mapy hal'],
          ['**Biuro (`OFC`)**', 'Building + piętra AP', 'Regionalne serwery ISE PSN, SSID gościnny i 802.1X'],
          ['**Magazyn (`WHS`)**', 'Building + mapy RF wysokiego składowania', 'Limity pasma SWIM na łączach 100M, anteny korytarzowe'],
          ['**Laboratorium R&D (`RND`)**', 'Osobny Building z izolowaną pulą', 'Wyłączone spod rygoru produkcyjnego, osobne podsieci'],
          ['**Regionalne DC (`DC`)**', 'Wydzielony obszar `DC` poza falami oddziałów', 'Rdzenie C9606R SVL / WLC C9800 HA pod ręczną kontrolą']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Punkty dostępowe są w inwentarzu, ale nie działają w Wireless Provisioning / mapach ciepła',
          causes: ['AP przypisano tylko do Area lub Building bez utworzenia obiektów **Floor** z wymiarami.', 'W Building brakuje współrzędnych geograficznych.'],
          resolution: ['Utwórz piętra Floor wewnątrz Building, wgraj wymiary i przypisz AP do konkretnych pięter.']
        },
        {
          symptom: 'Regionalna kampania SWIM przypadkowo objęła rdzenie DC C9606R w fali dostępowej',
          causes: ['Role urządzeń pozostały jako domyślne `ACCESS`, a węzły DC umieszczono w tym samym Area co przełączniki piętrowe.'],
          resolution: ['Wydziel osobną ścieżkę `Global/.../<DC>` i ustaw dokładne role `CORE`/`DISTRIBUTION` natychmiast przy odkrywaniu.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak zorganizowałbyś hierarchię Catalyst Center dla 50 lokalizacji w 10 krajach (~2 000 przełączników i 2 000 AP)?',
          a: 'B1-B2: Uporządkuj drzewo `Global > Region > Country > Site`, rozdzielając hale produkcyjne, biura i DC z piętrami dla AP. Senior: `Global > Region (EMEA/AMER/APAC) > Country > Site`; rozgraniczenie budynków i osobny obszar DC gwarantują czyste dziedziczenie RF, kalendarzy freeze i chronią rdzenie przed falami dostępowymi.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym w działaniu różnią się węzły Area, Building i Floor w Catalyst Center?',
          a: 'Areas służą logicznemu grupowaniu ustawień; Buildings przechowują adresy i kotwiczą przełączniki oraz rezerwacje IP; Floors istnieją wyłącznie wewnątrz Buildings do planowania pokrycia Wi-Fi AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego rola urządzenia (`Role`) jest równie ważna jak przypisanie lokalizacji dla SWIM i Assurance?',
          a: 'Klasyfikacja roli (`CORE`, `DISTRIBUTION`, `ACCESS`, `BORDER`) blokuje wypychanie szablonów dostępowych na rdzenie i pozwala separować pary rdzeniowe w fali SWIM.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyko niesie reorganizacja nazw i przenoszenie 500 wdrożonych przełączników między obszarami w trakcie roku?',
          a: 'Zmiana drzewa narusza rezerwacje pul IP oraz mapowania tagów lokalizacji WLC, wymuszając kontrolowane okna re-provisioningu.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Walidacja schematu JSON hierarchii 50 lokalizacji',
        objectives: ['Rozmieść 50 obiektów w EMEA/AMER/APAC w max 4–5 poziomach', 'Sprawdź izolację obszarów DC i przypisania pięter dla AP'],
        steps: [
          'Zmapuj 50 lokalizacji w `EMEA` (30), `AMER` (10) i `APAC` (10) unikając zbędnego zagłębienia.',
          'Oddziel budynki Data Center od hal produkcyjnych i biur.',
          'Zapisz test sprawdzający współrzędne na każdym Building oraz przypięcie Floor na każdym AP.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. catc-site-inheritance-network-settings
  // =========================================================================
  regTopic(
    'cisco',
    'catc-site-inheritance-network-settings',
    {
      title: 'Правила успадкування конфігурації: Global проти Regional проти Site (DNS, DHCP, NTP, AAA, Syslog, SNMP)',
      designBrief:
        'Уникати глобального витоку політик між 10 країнами, виносячи Syslog/SNMP на Global, ISE PSN і NTP на Regional Area, а локальні DHCP relay — на Site із розумінням блокування при Override.',
      overview:
        'Catalyst Center передає **Network Settings** зверху вниз (`Global -> Area -> Building`): дочірні обʼєкти успадковують усе автоматично, ДОКИ хтось не натисне **Override**. Помилкова зміна у `Global` не перезавантажить мережу тієї ж секунди, але викличе масовий дрейф комплаєнсу і штовхне невірний конфіг під час наступного Provision!',
      keyConcepts: [
        {
          term: 'Суворо рівень `Global` (єдиний стандарт для всіх 50 майданчиків)',
          detail: 'Виносьте сюди облікові дані та приймачі **SNMPv3 AuthPriv**, корпоративний **Syslog SIEM**, часовий пояс (`UTC`) і колектори NetFlow для уніфікації моніторингу 2 000 світчів.'
        },
        {
          term: 'Рівень `Regional Area` (`EMEA` / `AMER` / `APAC`)',
          detail: 'Задавайте пари **Cisco ISE PSN**, **регіональні DNS** та **регіональні Stratum-2 NTP**, щоб польські світчі не ганяли 802.1X чи DNS через Атлантику.'
        },
        {
          term: 'Рівень `Site / Building` (локальні перевизначення)',
          detail: 'Тримайте тут **локальні DHCP-релеї**, локальний виживальний DHCP/DNS віддалених заводів та локальні банери.'
        }
      ],
      architectureDetails: [
        'Пастка фіксації Override: щойно інженер натиснув **Override** на дочірньому Building (наприклад, для тимчасового DNS), наступні оновлення на `Global`/`Regional Area` БІЛЬШЕ НЕ спускаються туди до скасування перевизначення!',
        'Збереження в `Design > Network Settings` змінює лише намір у БД — на живі комутатори CLI йде виключно при `Provision Device`.',
        'Передумова та ризик: зміна `RADIUS` секретів або ISE PSN у `Global`/`Region` без звірки NAD-записів у Cisco ISE здатна відрізати 802.1X і SSH TACACS+ після пушу.',
        'Детермінований відкат: експортуйте налаштування через `/site` API перед правками верхніх рівнів і перевіряйте **Config Preview** на одному пілотному світчі.'
      ],
      cliTitles: [
        'Корпоративна матриця успадкування Global / Regional / Site',
        'Приклад IOS-XE CLI, згенерованого з успадкованих Network Settings (Preview)'
      ],
      expected:
        'Simulated evidence: попередній перегляд `Network Settings` формує точні регіональні блоки DNS/NTP/Syslog/SNMP/AAA для `C9300`, ізолюючи локальні перевизначення сайтів.',
      comparisonTable: {
        title: 'Типові помилки успадкування Network Settings та профілактика',
        headers: ['Помилка', 'Радіус ураження', 'Правильна профілактика'],
        rows: [
          ['Один глобальний IP DHCP на `Global`', 'Філії шлють DHCP через WAN або не отримують адреси локально', 'Лишайте Global DHCP порожнім; задавайте релеї в Building'],
          ['Північноамериканський ISE PSN у `Global` без override', 'Заводи в Європі ходять по 802.1X через WAN >120ms', 'Перевизначайте порядок AAA по регіонах `EMEA`/`AMER`/`APAC`'],
          ['Забутий тимчасовий Override на будівлі', 'Міграція NTP пропускає 3 заводи мовчки', 'Аудитуйте перевизначені поля через Intent API перед міграціями']
        ]
      },
      troubleshooting: [
        {
          symptom: '47 із 50 сайтів перейшли на новий регіональний NTP після Provision, але 3 німецькі заводи лишились зі старим IP',
          causes: ['На цих 3 будівлях лишився активний **Building Override** на полі NTP, який заблокував каскад зверху.'],
          resolution: ['Перевірте кожну з 3 будівель у `Design > Network Settings`, перемкніть NTP на **Inherit from Parent**, перевірте Diff Preview і перепровіжньте.']
        },
        {
          symptom: 'Нова адреса SNMPv3-пастки збережена у Global, але світчі все ще шлють трапи на стару',
          causes: ['Збереження в Design оновлює лише БД намірів — потрібен етап `Provision` / `Deploy`.'],
          resolution: ['Виділіть невідповідні світчі в Inventory, перегляньте згенерований Diff і проведіть контрольовану хвилю Provision.']
        }
      ],
      interviewQA: [
        {
          q: 'Які параметри Network Settings у Catalyst Center ставляться на `Global`, які на `Regional Area` і які строго на `Site/Building`?',
          a: 'B1-B2: Моніторинг — глобально, автентифікацію/DNS — по регіонах, DHCP — локально. Senior: Уніфіковані Syslog, SNMPv3 та NetFlow — на `Global`; пари ISE PSN, регіональні DNS та NTP — на `Regional Area` для низької затримки; локальні DHCP-релеї — на `Site/Building`.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому невідстежений Building-level Override небезпечний на 50 майданчиках?',
          a: 'Будь-яке перевизначення блокує подальше каскадне успадкування змін із батьківських рівнів `Global`/`Region`, утворюючи тихий дрейф при міграціях.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому правка DNS/NTP у `Design > Network Settings` не змінює конфігурацію світчів миттєво?',
          a: 'Design тримає виключно *бажаний* стан (Intent); на обладнання конфігурація потрапляє лише після запуску **Provision** (чи шаблону).',
          difficulty: 'Senior'
        },
        {
          q: 'Які перевірки слід виконати перед зміною списків RADIUS/TACACS+ у `Regional Area`?',
          a: 'Звірити збіг NAD і секретів на стороні Cisco ISE, оглянути згенерований CLI у Config Preview на тестовому комутаторі та зберегти аварійний локальний резерв доступу.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит дерева успадкування та очищення прихованих Override',
        objectives: ['Розподілити DNS, NTP, DHCP, AAA, Syslog і SNMP по трьох рівнях', 'Описати безпечне переключення AAA без втрати доступу'],
        steps: [
          'Складіть 3-рівневу таблицю налаштувань Global/EMEA/Plant.',
          'Продемонструйте блокування каскаду на дитині з активним Override.',
          'Запишіть порядок CLI Preview + поетапного Provisioning для змін AAA.'
        ]
      }
    },
    {
      title: 'Zasady dziedziczenia konfiguracji: Global vs Regional vs Site (DNS, DHCP, NTP, AAA, Syslog, SNMP)',
      designBrief:
        'Zapobiegaj wyciekom globalnych polityk między 10 państwami: przypisuj Syslog/SNMP na Global, pary ISE PSN i NTP w Regional Area, a lokalne DHCP relay na poziomie Site, pamiętając o blokadzie po Override.',
      overview:
        'Catalyst Center przekazuje **Network Settings** z góry na dół (`Global -> Area -> Building`): obiekty podrzędne dziedziczą parametry automatycznie, DOPÓKI nie kliknięto **Override**. Nieostrożna zmiana w `Global` nie zrestartuje sieci natychmiast, lecz wywoła masowy dryft i wypchnie błędny CLI przy najbliższym uruchomieniu Provision!',
      keyConcepts: [
        {
          term: 'Ścisły zakres `Global` (jednolity dla wszystkich 50 lokalizacji)',
          detail: 'Umieszczaj tu poświadczenia i odbiorniki **SNMPv3 AuthPriv**, korporacyjny **Syslog SIEM**, standard czasu (`UTC`) oraz kolektory NetFlow dla spójnej obserwowalności 2 000 przełączników.'
        },
        {
          term: 'Zakres `Regional Area` (`EMEA` / `AMER` / `APAC`)',
          detail: 'Przypisuj pary serwerów **Cisco ISE PSN**, **regionalne DNS** oraz **regionalne NTP Stratum-2**, aby zakłady w Polsce nie wysyłały zapytań 802.1X ani DNS przez Atlantyk.'
        },
        {
          term: 'Zakres `Site / Building` (lokalne wyjątki)',
          detail: 'Definiuj wyłącznie tutaj **lokalne serwery DHCP/Helper IP**, lokalne przetrwanie DHCP/DNS dla odizolowanych fabryk oraz komunikaty lokalne.'
        }
      ],
      architectureDetails: [
        'Pułapka trwałości Override: gdy inżynier kliknie **Override** w budynku (np. podczas chwilowej podmiany DNS), przyszłe aktualizacje w `Global`/`Region` PRZESTAJĄ spływać w dół aż do cofnięcia nadpisania!',
        'Zapis w `Design > Network Settings` modyfikuje wyłącznie intencję w bazie — na urządzenia konfiguracja trafia dopiero podczas `Provision Device`.',
        'Warunek i ryzyko: edycja serwerów `RADIUS` czy sekretów w `Global`/`Region` bez potwierdzenia zgodnych wpisów NAD w ISE odcina 802.1X i SSH TACACS+ po wdrożeniu.',
        'Deterministyczne wycofanie: wykonaj zrzut ustawień przez `/site` API przed edycją nadrzędnych obszarów i przejrzyj **Config Preview** na pojedynczym przełączniku pilotażowym.'
      ],
      cliTitles: [
        'Korporacyjna macierz dziedziczenia Global / Regional / Site',
        'Przykładowy CLI IOS-XE wygenerowany z dziedziczonych Network Settings (Preview)'
      ],
      expected:
        'Simulated evidence: podgląd `Network Settings` generuje poprawne regionalne bloki DNS/NTP/Syslog/SNMP/AAA na `C9300`, utrzymując izolację lokalnych nadpisań.',
      comparisonTable: {
        title: 'Typowe błędy dziedziczenia Network Settings i prewencja',
        headers: ['Błąd', 'Zasięg zakłócenia', 'Prawidłowy wzorzec prewencji'],
        rows: [
          ['Jeden globalny serwer DHCP w `Global`', 'Oddziały ślą DHCP przez WAN lub tracą lokalną dzierżawę', 'Zostaw Global DHCP puste; przypisuj lokalne helpery per Building'],
          ['Amerykański ISE PSN w `Global` bez nadpisania', 'Europejskie zakłady realizują 802.1X przez WAN >120ms', 'Nadpisz kolejność serwerów AAA w obszarach `EMEA`/`AMER`/`APAC`'],
          ['Pozostawiony tymczasowy Override w Building', 'Migracja NTP po cichu omija 3 zakłady', 'Audytuj nadpisane pola przez Intent API przed globalnymi migracjami']
        ]
      },
      troubleshooting: [
        {
          symptom: '47 z 50 zakładów przyjęło nowy regionalny NTP po Provision, lecz 3 niemieckie fabryki wciąż mają stary IP',
          causes: ['Na tych 3 budynkach pozostał stary **Building Override** dla NTP blokujący dziedziczenie z `EMEA`/`Germany`.'],
          resolution: ['Otwórz `Design > Network Settings` dla 3 budynków, przywróć **Inherit from Parent**, sprawdź Diff Preview i wykonaj Provision.']
        },
        {
          symptom: 'Zapisano nowy odbiornik pułapek SNMPv3 w Global, ale przełączniki dalej ślą na stary adres NMS',
          causes: ['Edycja w Design zmienia jedynie bazę intencji — nie wykonano jeszcze kroku `Provision` / `Deploy`.'],
          resolution: ['Wybierz niezgodne przełączniki w Inventory, obejrzyj wyliczony diff SNMP i wdróż falami.']
        }
      ],
      interviewQA: [
        {
          q: 'Które parametry Network Settings należą do `Global`, które do `Regional Area`, a które ściśle do `Site/Building`?',
          a: 'B1-B2: Monitoring globalnie, uwierzytelnianie/DNS regionalnie, DHCP lokalnie. Senior: Jednolite Syslog, SNMPv3 oraz NetFlow ustaw na `Global`; pary ISE PSN, lokalny regionalny DNS i NTP ustaw na `Regional Area` dla niskich opóźnień; lokalnych helperów DHCP używaj wyłącznie na `Site/Building`.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nieśledzony Override na poziomie Building jest groźny w sieci z 50 zakładami?',
          a: 'Aktywny Override odcina dalszą propagację zmian z poziomów `Global` i `Region`, powodując cichy rozjazd standardów podczas rotacji serwerów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego zmiana DNS/NTP w `Design > Network Settings` nie modyfikuje przełączników od razu?',
          a: 'Moduł Design przechowuje jedynie konfigurację *docelową* (Intent); wygenerowany CLI trafia na urządzenia dopiero po uruchomieniu **Provision**.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kroki bezpieczeństwa wykonasz przed zmianą serwerów AAA RADIUS/TACACS+ na poziomie Regional Area?',
          a: 'Sprawdź obecność wszystkich przełączników w ISE NAD wraz ze zgodnymi sekretami, przejrzyj Config Preview na pilocie i zachowaj awaryjny dostęp lokalny/konsolowy.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt drzewa dziedziczenia i usuwanie ukrytych Override',
        objectives: ['Rozdziel DNS, NTP, DHCP, AAA, Syslog i SNMP między 3 poziomy', 'Opisz bramki Preview + falowego Provisioning dla zmian AAA'],
        steps: [
          'Zbuduj 3-warstwową tabelę ustawień Global/EMEA/Plant.',
          'Prześledź blokadę propagacji na budynku z włączonym Override.',
          'Zdefiniuj kolejność podglądu CLI i wdrożenia chroniącą przed odcięciem dostępu AAA.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. catc-ip-pools-reservations-overlap-design
  // =========================================================================
  regTopic(
    'cisco',
    'catc-ip-pools-reservations-overlap-design',
    {
      title: 'Пули IP-адрес, резервації сайтів, підмережі та профілактика перекриття CIDR',
      designBrief:
        'Структурувати глобальні супермережі та дочірні резервації сайтів (`LAN`, `Wireless`, `Management`, `Telemetry`) із запобіганням перетинам CIDR і вичерпанню адрес.',
      overview:
        'Рушій IP Pool у Catalyst Center виділяє **Global parent pools** (агреговані блоки на кшталт `10.240.0.0/16`) та нарізає з них непересічні **Site/Area reservations** (наприклад, `/23` управління або `/22` клієнтів на завод). Чи використовуєте вбудований IPAM, чи зовнішній Infoblox/BlueCat — **точність меж та блокування активних резервів** критичні для безпроблемного розширення.',
      keyConcepts: [
        {
          term: 'Global Parent Pool проти Child Site Reservation',
          detail: 'Великі агрегати (`10.240.0.0/16` Mgmt, `10.100.0.0/14` Data) заводяться на `Global`, а точні підмережі (`/24` для `PL-S01-MFG`) з шлюзом та DHCP резервуються на рівні Area/Building.'
        },
        {
          term: 'Типи пулів і правила відсутності перетинів',
          detail: '`Generic` пули тримають користувацькі VLAN/SVI/Wi-Fi; `LAN` пули нарізають `/30` чи `/31` P2P-лінки для LAN Automation. Перетин двох глобальних пулів одразу відхиляється.'
        },
        {
          term: 'Пастка видалення чи зменшення активних резервацій',
          detail: 'Щойно бодай один IP із резервації провіжнився на SVI, SSID чи L3-бордер, Catalyst Center **блокує** зміну чи видалення пулу до повного зняття всіх споживачів.'
        }
      ],
      architectureDetails: [
        'Вибір SSOT для IPAM: якщо Infoblox або BlueCat уже керують DNS/DHCP на 50 сайтах, підключіть їх як **External IPAM** (або жорстко делегуйте виділені префікси в Infoblox під Catalyst Center), щоб два інструменти не роздали один `/24` різним заводам!',
        'Закладайте запас під ріст: промислові заводи розширюються AGV, камерами й ПЛК — виділяйте `/22` чи `/23` замість тісних `/25`.',
        'Передумова та ризик: не реєструйте перекривний `10.0.0.0/8` єдиним пласким пулом при інтеграції строкатих M&A-сайтів; спершу сегментуйте чисті агрегати.',
        'Детермінований відкат: вивантажте перелік пулів до створення нових резервів; невикористані помилкові дочірні резервації видаляються чисто до моменту привʼязки.'
      ],
      cliTitles: [
        'Агрегований план IP-пулів для 10 країн / 50 майданчиків (документаційний RFC 1918)',
        'Офлайн-валідатор перекриттів IP-резервацій (`Python 3.11+ ipaddress`)'
      ],
      expected:
        'Simulated evidence: скрипт Python `ipaddress` перехоплює перекриття CIDR ще до створення глобальних пулів і підтверджує входження дочірніх резервів будівель у регіональні `/16`.',
      comparisonTable: {
        title: 'Внутрішній проти зовнішнього IPAM у Catalyst Center',
        headers: ['Підхід', 'Найкраще підходить', 'Ризик конфлікту та контроль'],
        rows: [
          ['**Внутрішній IPAM Catalyst Center**', 'Нові поди чи SD-Access без Infoblox як майстра', 'Середній: ризик зіткнення з філіями без делегованих блоків у корпоративному IPAM'],
          ['**Зовнішній IPAM (Infoblox/BlueCat)**', 'Корпорація з 50 сайтами, де Infoblox веде DNS/DHCP та CIDR', 'Низький за умови доступності API та валідного TLS під час резервування']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst Center блокує новий пул сайту помилкою `Subnet overlaps with existing pool`, хоча там пусто',
          causes: ['Стара будівля тримає невикористаний або застарілий резерв цього `/23`, або глобальний пул заданий надто широко (`10.100.0.0/12`).'],
          resolution: ['Витягніть `/global-pool` і резерви сайтів API-запитом, знайдіть пересічний блок і приберіть незадіяну стару резервацію.']
        },
        {
          symptom: 'Кнопка видалення чи правки шлюзу в резервації Building неактивна (сіра)',
          causes: ['Пул вже привʼязаний до провіжненого SVI, SSID або SD-Access Fabric пулу.'],
          resolution: ['Спершу відʼєднайте споживача VLAN/VN/SSID у Provision/Fabric, перевірте нуль активних привʼязок і створіть резерв наново.']
        }
      ],
      interviewQA: [
        {
          q: 'Як запобігти конфліктам IP-адрес між Catalyst Center та наявним Infoblox IPAM на 50 майданчиках?',
          a: 'B1-B2: Одне джерело істини та чітке делегування виділених підмереж. Senior: Або підключіть Infoblox як External IPAM-плагін, або наперед виділіть і зафіксуйте в Infoblox сумарні підблоки спеціально під Catalyst Center.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим пул типу `LAN` у Catalyst Center принципово відрізняється від `Generic`?',
          a: '`LAN` пули виділяють P2P `/30`/`/31` лінки та loopback-адреси андерлею під час LAN Automation, не фрагментуючи користувацькі/Wi-Fi підмережі.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому видалення чи звуження активної резервації Building заблоковано?',
          a: 'Catalyst Center береже цілісність посилань: поки резерв задіяно в SVI, Wi-Fi чи Anycast Gateway, видалення заборонено до зняття всіх привʼязок.',
          difficulty: 'Senior'
        },
        {
          q: 'Що робити, коли придбаний завод уже використовує `192.168.10.0/24`, яка перекривається з іншим майданчиком?',
          a: 'Не вносьте перекривні мережі в спільний Global-пул; ізолюйте сайт в окремий VRF/NAT-контур або переадресуйте в плановий регіональний блок `10.x.y.0/22`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Перевірка нульового перетину CIDR на 10 країнах / 50 сайтах',
        objectives: ['Використати `ipaddress` stdlib на синтетичній таблиці пулів', 'Перевірити перехоплення навмисно введеного перекриття `/25` всередині `/24`'],
        steps: [
          'Проженіть скрипт перевірки перекриття по Mgmt, User, Voice, OT і Wireless пулах.',
          'Додайте тестове перекриття `/25` у зайнятому `/24` та переконайтесь у негайному блокуванні.',
          'Задокументуйте порядок відʼєднання споживачів перед зміною активної резервації.'
        ]
      }
    },
    {
      title: 'Pule adresów IP, rezerwacje podrzędne, podsieci i zapobieganie kolizjom CIDR',
      designBrief:
        'Zaprojektuj globalne kontenery CIDR i rezerwacje dla lokalizacji (`LAN`, `Wireless`, `Management`, `Telemetry`), chroniąc sieć przed nakładaniem się podsieci oraz wyczerpaniem pul.',
      overview:
        'Mechanizm IP Pool w Catalyst Center definiuje **Global parent pools** (zagregowane bloki np. `10.240.0.0/16`) i wydziela z nich rozłączne **Site/Area reservations** (np. `/23` zarządzania czy `/22` użytkowników). Niezależnie od użycia wbudowanego IPAM lub zewnętrznego Infoblox/BlueCat — **szczelne granice podsieci oraz blokady aktywnych rezerwacji** decydują o płynności wdrożeń.',
      keyConcepts: [
        {
          term: 'Global Parent Pool vs Child Site Reservation',
          detail: 'Szerokie kontenery (`10.240.0.0/16` Mgmt, `10.100.0.0/14` User/Voice) zakładaj na poziomie `Global`, zaś konkretne podsieci lokalizacji (`/24` dla `PL-S01-MFG`) z bramą i DHCP rezerwuj na poziomie Area/Building.'
        },
        {
          term: 'Typy pul i reguły rozłączności',
          detail: 'Pule `Generic` przechowują podsieci VLAN/SVI/Wi-Fi; pule `LAN` przydzielają łącza P2P `/30` lub `/31` w trakcie LAN Automation. Nakładanie się pul globalnych jest odrzucane.'
        },
        {
          term: 'Pułapka usuwania lub zmniejszania aktywnych rezerwacji',
          detail: 'Gdy jakikolwiek adres z rezerwacji zostanie użyty w SVI, SSID czy bramce brzegowej, Catalyst Center **blokuje** modyfikację i kasowanie puli aż do odpięcia wszystkich konsumentów.'
        }
      ],
      architectureDetails: [
        'Wybór źródła prawdy IPAM: jeśli Infoblox lub BlueCat zarządza firmowym DNS/DHCP w 50 zakładach, zintegruj go jako **External IPAM** (lub deleguj dedykowane podbloki wyłącznie dla Catalyst Center), by dwa systemy nie rozdały tej samej sieci `/24`!',
        'Zapas na rozwój zakładu: fabryki rosną o roboty AGV, kamery i sterowniki PLC — przydzielaj `/22` lub `/23` zamiast ciasnych `/25`.',
        'Warunek i ryzyko: nigdy nie wrzucaj jednego płaskiego `10.0.0.0/8` przy przejęciach M&A ze starym rozproszonym `10.x`; wydziel wcześniej czyste agregacje per region/funkcja.',
        'Deterministyczne wycofanie: wyeksportuj istniejące pule przed rezerwacjami; nieużywane błędne rezerwacje podrzędne skasujesz czysto przed ich powiązaniem z urządzeniami.'
      ],
      cliTitles: [
        'Plan agregowalnych pul IP dla 10 krajów / 50 zakładów (struktura RFC 1918)',
        'Walidator nakładania się rezerwacji IP (`Python 3.11+ ipaddress`)'
      ],
      expected:
        'Simulated evidence: walidator `ipaddress` wykrywa nakładanie się CIDR przed utworzeniem pul nadrzędnych oraz potwierdza mieszczące się w regionalnych `/16` rezerwacje budynków.',
      comparisonTable: {
        title: 'Wewnętrzny vs zewnętrzny IPAM w Catalyst Center',
        headers: ['Model', 'Najlepsze zastosowanie', 'Ryzyko kolizji i nadzór'],
        rows: [
          ['**Wewnętrzny IPAM Catalyst Center**', 'Środowiska greenfield / SD-Access bez nadrzędnego Infoblox', 'Średnie: ryzyko kolizji z ręcznymi sieciami bez delegacji bloku w IPAM firmy'],
          ['**Zewnętrzny IPAM (Infoblox/BlueCat)**', 'Przedsiębiorstwo 50 lokalizacji z Infoblox jako mistrzem DNS/DHCP/CIDR', 'Niskie przy zachowaniu dostępności API i poprawnego TLS podczas rezerwacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Catalyst Center blokuje utworzenie puli błędem `Subnet overlaps with existing pool`, mimo pustego zakładu',
          causes: ['Stary lub wycofany budynek wciąż blokuje rezerwację obejmującą ten zakres `/23`, albo pula Global została wgrana zbyt szeroko (`10.100.0.0/12`).'],
          resolution: ['Odpytaj `/global-pool` oraz rezerwacje podrzędne, odszukaj kolidujący zakres i usuń nieużywaną starą rezerwację.']
        },
        {
          symptom: 'Usunięcie pomylonej bramy domyślnej na rezerwacji Building jest nieaktywne (wyszarzone)',
          causes: ['Pula jest aktywnie używana przez wdrożone SVI, interfejs SSID lub pulę SD-Access.'],
          resolution: ['Odepnij najpierw VLAN/VN/SSID w Provision/Fabric, upewnij się co do braku powiązań i utwórz rezerwację z poprawną bramą.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak zapobiegniesz konfliktom IP między Catalyst Center a istniejącym Infoblox IPAM w 50 lokalizacjach?',
          a: 'B1-B2: Utrzymuj jeden system jako nadrzędne źródło prawdy i jasno deleguj bloki. Senior: Połącz Catalyst Center przez oficjalny plugin External IPAM z Infobloxem albo wydziel i zablokuj w Infoblox dedykowane zakresy pod kontroler.',
          difficulty: 'Senior'
        },
        {
          q: 'Do czego służą pule typu `LAN` w odróżnieniu od pul `Generic` w Catalyst Center?',
          a: 'Pule `LAN` dostarczają połączenia P2P `/30`/`/31` i adresy loopback w ramach LAN Automation / underlay, dzięki czemu nie rozdrabniają podsieci użytkowników i Wi-Fi.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego nie można zmniejszyć ani usunąć aktywnej rezerwacji puli IP w budynku?',
          a: 'Kontroler chroni spójność referencyjną: dopóki SVI, interfejsy bezprzewodowe lub bramy SD-Access korzystają z puli, blokada utrzymuje się aż do ich odpięcia.',
          difficulty: 'Senior'
        },
        {
          q: 'Co zrobić, gdy przejęta fabryka ma już w użyciu `192.168.10.0/24` kolidujące z inną lokalizacją?',
          a: 'Nigdy nie dodawaj nakładających się sieci do jednej puli Global; odizoluj zakład osobnym VRF/NAT lub zaplanuj przeadresowanie w regionalny blok `10.x.y.0/22`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Kontrola braku kolizji CIDR w 10 krajach / 50 zakładach',
        objectives: ['Wykorzystaj bibliotekę standardową `ipaddress` na syntetycznych pulach', 'Potwierdź wykrycie umyślnej kolizji `/25` wewnątrz `/24`'],
        steps: [
          'Uruchom skrypt walidacji nakładania się dla pul Mgmt, User, Voice, OT i Wireless.',
          'Wprowadź testowy konflikt `/25` w zajętym `/24` i sprawdź natychmiastowe zatrzymanie.',
          'Opisz kroki odpinania konsumentów przed korektą rozmiaru aktywnej rezerwacji.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. catc-network-wireless-telemetry-profiles
  // =========================================================================
  regTopic(
    'cisco',
    'catc-network-wireless-telemetry-profiles',
    {
      title: 'Профілі Network, Wireless і Site Telemetry: залежності та ризик `Force Telemetry`',
      designBrief:
        'Формувати Switching Profiles (привʼязка Day-N шаблонів до сайтів), Wireless Profiles (SSID, FlexConnect/Local, теги C9800) та Telemetry Profiles без знищення існуючого OOB-моніторингу.',
      overview:
        'Якщо `Network Settings` задають адреси серверів, то **Network Profiles** привʼязують **шаблони Day-N, SSID і бездротові RF/Site/Policy теги** до конкретних будівель, перетворюючи намір на автоматизований провіжнинг; **Telemetry Profiles** розгортають підписки SNMP, Syslog, NetFlow та gRPC MDT.',
      keyConcepts: [
        {
          term: 'Switching & Routing Network Profiles',
          detail: 'Обʼєднують шаблони Day-N (`CLI`, `Jinja2`, `Velocity`) і приписуються до обраних будівель (`Prof-MFG` vs `Prof-OFC`), автоматично інжектуючись під час Provision.'
        },
        {
          term: 'Залежності Wireless Profile (SSID -> Інтерфейс -> C9800 Tags)',
          detail: 'Повʼязують корпоративні SSID (`CORP-DOT1X`, `OT-SCANNER`, `GUEST-CWA`) із VLAN-групами C9800 та режимами Local vs FlexConnect, генеруючи Policy/Site/RF теги автоматично.'
        },
        {
          term: 'Site Telemetry Profiles і небезпека прапора `Force`',
          detail: 'Керують експортерами SNMP, Syslog, NetFlow та gRPC MDT. Опція `Force Telemetry` перезаписує сторонні рядки SIEM/NMS, налаштовані вручну!'
        }
      ],
      architectureDetails: [
        'Заборона конфліктуючих Switching-профілів на одному сайті: тримайте чіткі профілі за типом будівель і виносьте Core SVL в окремий профіль.',
        'Межа **FlexConnect vs Local Switching**: віддалені заводи (наприклад, `MX-S40-MFG`) мусять працювати у FlexConnect Local Switching, щоб локальний трафік не ганявся через WAN CAPWAP до центрального C9800!',
        'Передумова та ризик: оновлення Wireless Profile на живому C9800 WLC змінює Policy/Site/RF теги і здатне короткочасно скинути CAPWAP-асоціації AP або змінити VLAN.',
        'Детермінований відкат: завжди перевіряйте **Preview Configuration** до пушу й зберігайте до-зміни `show run` на `flash:`/`SFTP`.'
      ],
      cliTitles: [
        'Приклад підписки Site Telemetry (Catalyst 9300 IOS-XE 17.12+)',
        'Персоніфіковане мапування профілів для 50-сайтового підприємства'
      ],
      expected:
        'Simulated evidence: підписки телеметрії на світчах і WLC підключають регіональні колектори Assurance/Syslog, а `telemetry ietf subscription` переходить у стан `Valid` на IOS-XE `17.12+`.',
      comparisonTable: {
        title: 'Типи профілів мережі та їхній радіус впливу при Provision',
        headers: ['Тип профілю', 'Керовані елементи', 'Ризик живої зміни'],
        rows: [
          ['**Switching Profile**', 'Onboarding / Day-N шаблони (`CLI`, `Jinja2`, `Velocity`)', 'Застосовує команди шаблону при Provision; потрібен Diff Preview'],
          ['**Wireless Profile**', 'SSID, FlexConnect/Local, VLAN і теги WLC', 'Оновлює теги C9800; помилка може відʼєднати AP сайту'],
          ['**Telemetry Profile**', 'SNMPv3 trap, Syslog, NetFlow IPFIX, gRPC MDT', '`Force` перезаписує сторонні SIEM/NMS адресати на світчах']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після провіжнингу офісного комутатора замовкли сповіщення у Splunk / SolarWinds',
          causes: ['Telemetry Profile із `Force` або базовим перезаписом затер локальні `snmp-server host`/`logging host`.'],
          resolution: ['Впишіть сервери SIEM (`Splunk`) і старий NMS безпосередньо в `Design > Network Settings` (Syslog/SNMP) ДО пушу Telemetry Profile.']
        },
        {
          symptom: 'Користувачі філіального заводу втрачають локальний сервер під час короткого збою WAN, хоча є локальний ISE PSN',
          causes: ['У Wireless Profile залишено `Central Switching` (Local Mode) замість `FlexConnect Local Switching`.'],
          resolution: ['Переключіть профіль філії на `FlexConnect` із локальними VLAN ID та оновіть WLC у схваленому вікні.']
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між `Network Settings` та `Network Profiles` у Catalyst Center?',
          a: 'Network Settings тримають параметри середовища (DNS, NTP, DHCP, AAA, Syslog, SNMP, пули IP), що успадковуються по сайтах; Network Profiles привʼязують функціональні Day-N шаблони, SSID і RF-параметри до цільових сайтів для провіжнингу.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому обовʼязково перевіряти CLI diff перед пушем Site Telemetry Profile на brownfield-світчі?',
          a: 'Форсування Site Telemetry може стерти або замінити існуючі хости SNMP/Syslog/NetFlow, засліпивши паралельні системи Splunk чи PRTG, якщо їхні адреси не внесені в Network Settings.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому заводи та склади в 50-сайтовій мережі зазвичай використовують FlexConnect, а штаб-квартира — Local Mode?',
          a: 'FlexConnect комутує трафік локально на філії навіть при обриві WAN до центрального C9800, тоді як у штаб-квартирі над 40G-ядром простіше керувати централізованим Local Mode.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому ядра SVL (`C9606R` / `C9500`) не включають у спільні профілі рівня доступу?',
          a: 'Помилка змінної в профілі Access здатна накотити порт-параметри на магістральні аглінки ядра — ядра ізолюють в окремих строгих профілях із ручним Preview.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Безпечні профілі Switching/Wireless та збереження паралельного SIEM',
        objectives: ['Додати адреси SIEM/NMS у Global Network Settings для співіснування', 'Перевірити генеровані підписки `telemetry ietf` та винятки для DC ядер'],
        steps: [
          'Розділіть `Prof-MFG-Access` і `Prof-OFC-Access`, виключивши ядра `DC`.',
          'Внесіть IP корпоративного SIEM в Global Settings, щоб Telemetry пуш не стирала існуючий моніторинг.',
          'Звірте попередній вигляд `show telemetry ietf subscription all` і `flow exporter`.'
        ]
      }
    },
    {
      title: 'Profile Network, Wireless i Telemetry: zależności oraz ryzyko `Force Telemetry`',
      designBrief:
        'Twórz Switching Profiles (wiązanie szablonów Day-N z lokalizacjami), Wireless Profiles (SSID, FlexConnect/Local, tagi C9800) oraz Telemetry Profiles bez wycinania dotychczasowego monitoringu OOB.',
      overview:
        'Podczas gdy `Network Settings` opisują adresy serwerów, **Network Profiles** przypinają **szablony Day-N, sieci SSID i tagi Wi-Fi RF/Site/Policy** do konkretnych budynków w ramach automatycznego provisioningu — natomiast **Telemetry Profiles** konfigurują eksport SNMP, Syslog, NetFlow oraz gRPC MDT.',
      keyConcepts: [
        {
          term: 'Switching & Routing Network Profiles',
          detail: 'Grupują szablony Day-N (`CLI`, `Jinja2`, `Velocity`) i są przypisane do wskazanych budynków (`Prof-MFG` vs `Prof-OFC`), wstrzykując CLI automatycznie podczas Provision.'
        },
        {
          term: 'Zależności Wireless Profile (SSID -> Interfejs -> Tagi C9800)',
          detail: 'Mapują firmowe SSID (`CORP-DOT1X`, `OT-SCANNER`, `GUEST-CWA`) na grupy VLAN C9800 i tryb Local lub FlexConnect, automatycznie budując Policy, Site i RF Tags.'
        },
        {
          term: 'Site Telemetry Profiles oraz pułapka `Force`',
          detail: 'Sterują odbiornikami SNMP, Syslog, NetFlow i gRPC MDT. Wariant `Force Telemetry` nadpisuje własne wpisy SIEM/NMS wgrane wcześniej na przełączniki poza Catalyst Center!'
        }
      ],
      architectureDetails: [
        'Zakaz nakładania sprzecznych profili przełączania na jednym budynku: zaprojektuj czyste profile per typ lokalizacji i trzymaj rdzenie SVL w osobnym profilu.',
        'Granica **FlexConnect vs Local Switching**: oddalone zakłady (np. `MX-S40-MFG`) muszą używać FlexConnect Local Switching, żeby ruch lokalny nie krążył przez WAN CAPWAP do centralnego WLC!',
        'Warunek i ryzyko: wdrożenie zaktualizowanego Wireless Profile na działający C9800 WLC modyfikuje Policy/Site/RF tagi, co może na moment przeładować sesje CAPWAP AP lub zmienić przypisanie VLAN.',
        'Deterministyczne wycofanie: zawsze uruchamiaj **Preview Configuration** przed wysłaniem profilu i miej zapisane `show run` sprzed zmiany na `flash:`/`SFTP`.'
      ],
      cliTitles: [
        'Podgląd subskrypcji Site Telemetry (Catalyst 9300 IOS-XE 17.12+)',
        'Architektura przypisania profili oparta na rolach (standard 50 lokalizacji)'
      ],
      expected:
        'Simulated evidence: subskrypcje telemetrii przełączników i WLC dopisują regionalne kolektory Assurance/Syslog, a `telemetry ietf subscription` raportuje stan `Valid` w IOS-XE `17.12+`.',
      comparisonTable: {
        title: 'Typy profili sieciowych oraz zasięg zmian przy Provision',
        headers: ['Typ profilu', 'Zarządzane elementy', 'Ryzyko zmiany na żywo'],
        rows: [
          ['**Switching Profile**', 'Szablony Onboarding/Day-N (`CLI`, `Jinja2`, `Velocity`)', 'Wykonuje CLI szablonu podczas Provision; sprawdzaj Preview Diff'],
          ['**Wireless Profile**', 'SSID, FlexConnect/Local, mapowania VLAN/Tag WLC', 'Zmienia tagi WLAN/Policy/Site/RF na C9800; grozi rozłączeniem AP'],
          ['**Telemetry Profile**', 'Odbiorniki SNMPv3, Syslog, NetFlow IPFIX, gRPC MDT', 'Flaga `Force` nadpisuje własne cele SIEM/NMS na przełącznikach']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Provisioning przełącznika w biurze z domyślnym Telemetry Profile zatrzymał alerty Splunk / SolarWinds',
          causes: ['Wypchnięcie Telemetry Profile (szczególnie z `Force`) nadpisało lokalne wpisy `snmp-server host` / `logging host`.'],
          resolution: ['Dopisz serwery SIEM (`Splunk`) i NMS do `Design > Network Settings` (Syslog/SNMP) PRZED wdrożeniem Telemetry Profile, by działały równolegle.']
        },
        {
          symptom: 'Użytkownicy Wi-Fi na odległym zakładzie tracą dostęp do lokalnego serwera przy wahnięciu WAN mimo lokalnego ISE PSN',
          causes: ['Wireless Profile ustawił `Central Switching` (Local Mode) zamiast `FlexConnect Local Switching`, przepuszczając ruch tunelem CAPWAP do odległego WLC.'],
          resolution: ['Zmień profil oddziału na `FlexConnect` z lokalnymi VLAN-ami, przejrzyj diff i zaplanuj okno wdrożenia.']
        }
      ],
      interviewQA: [
        {
          q: 'Czym różnią się `Network Settings` od `Network Profiles` w Catalyst Center?',
          a: 'Network Settings określają parametry środowiskowe (DNS, NTP, DHCP, AAA, Syslog, SNMP, pule IP) dziedziczone w hierarchii; Network Profiles przypinają funkcjonalne szablony (Day-N CLI/Jinja2) oraz definicje SSID/RF do konkretnych lokalizacji.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego trzeba sprawdzić różnicę CLI przed wdrożeniem Site Telemetry Profile na istniejących przełącznikach?',
          a: 'Wymuszenie Site Telemetry modyfikuje lub zastępuje istniejące adresy SNMP, NetFlow i Syslog — grożąc oślepieniem innych kolektorów SIEM/PRTG/SolarWinds, jeśli pominięto je w Network Settings.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w sieci 50 lokalizacji zakłady/magazyny zazwyczaj stosują FlexConnect, a centrala Local Mode?',
          a: 'FlexConnect utrzymuje lokalne przełączanie ruchu na brzegu nawet przy awarii łącza WAN do WLC, podczas gdy w biurowcu głównym z łączami 40G centralny Local Mode upraszcza administrację.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego rdzeniowych przełączników SVL (`C9606R` / `C9500`) należy unikać w masowych profilach dostępu?',
          a: 'Jeden błąd zmiennej w profilu Access mógłby nałożyć konfigurację portów dostępowych na trunki szkieletowe; rdzenie izoluje się osobnym rygorystycznym profilem i ręcznym podglądem.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Bezpieczne profile Switching/Wireless oraz zachowanie zewnętrznego SIEM',
        objectives: ['Dodaj IP Splunk/NMS do Global Network Settings, by współistniały z Assurance', 'Zweryfikuj komendy `telemetry ietf` i wykluczenie rdzeni DC'],
        steps: [
          'Zdefiniuj osobne `Prof-MFG-Access` i `Prof-OFC-Access` z pominięciem budynków `DC`.',
          'Wpisz IP korporacyjnego SIEM w ustawieniach globalnych tak, by wypchnięcie telemetrii nie kasowało istniejącego logowania.',
          'Zweryfikuj wygenerowane `show telemetry ietf subscription all` oraz `flow exporter`.'
        ]
      }
    }
  );

  // =========================================================================
  // 11. catc-brownfield-ma-onboarding-naming
  // =========================================================================
  regTopic(
    'cisco',
    'catc-brownfield-ma-onboarding-naming',
    {
      title: 'Онбординг Brownfield M&A: дублікати імен, нестандартні хости та виправлення ієрархії',
      designBrief:
        'Безпечно асимілювати куплені brownfield-мережі з однаковими назвами (`SW-01`), старим IOS і перекритими підмережами RFC 1918 без зупинки виробництва.',
      overview:
        'Поглинання нового заводу (`ACQ-OLDPLANT-09` із дублікатами імен `SW-01` і старими SNMP-строками) миттєво руйнує наївні шаблони. Безпечна інтеграція чітко розводить **тільки-читаючий Discovery у карантинну Area**, стандартизацію назв та IP, і лише потім поетапний перехід на шаблони.',
      keyConcepts: [
        {
          term: 'Карантинна зона Discovery (`M&A-Onboarding`)',
          detail: 'Приймайте придбані заводи у верхню ізольовану Area (`Global/M_and_A_Staging/<AcqSite>`) із НУЛЬОВИМИ прикріпленими профілями — видимість Assurance без ризику небажаного пушу CLI.'
        },
        {
          term: 'Усунення дублікатів імен до провіжнингу',
          detail: 'Два однакових `SW-01` ламають кореляцію топології, syslog і привʼязки шаблонів! Перейменовуйте хости у вікні змін (`ACQ-S38-MFG-SW01`) і робіть Resync до ввімкнення шаблонів.'
        },
        {
          term: 'Read-Only Discovery випереджає Device Controllability',
          detail: 'Спочатку виявляйте в режимі читання, доки не перевірите VTY ACL, NTP та резервні облікові дані.'
        }
      ],
      architectureDetails: [
        'Ніколи не запускайте LAN Automation або PnP-скидання на працюючих brownfield-світчах — використовуйте авторизований CLI/SNMP Discovery.',
        'Передумова та ризик: імпорт хостів зі спільним `ip domain-name`/FQDN зливає або перетирає вузли на карті топології.',
        'Детермінований відкат: зніміть резервний `show running-config` із кожного придбаного світча перед виводом із `M&A-Staging`.'
      ],
      cliTitles: [
        'Чеклист вхідних воріт перед асиміляцією Brownfield M&A',
        'Автоматичний детектор дублікатів імен та порушень стандарту найменувань (Python)'
      ],
      expected:
        'Simulated evidence: перед-асиміляційний аудит Python ловить дублікати імен, конфліктні loopback-адреси та нестандартні ACL на придбаному заводі ще до Discovery.',
      comparisonTable: {
        title: 'Стратегія онбордингу Greenfield PnP проти Brownfield M&A',
        headers: ['Вимір', 'Greenfield (новий обʼєкт)', 'Brownfield / придбаний завод'],
        rows: [
          ['**Метод підключення**', 'PnP (Option 43 / DNS / SUDI) на чистому світчі', 'Авторизований SNMP/CLI Discovery у карантинній зоні'],
          ['**Початкова ієрархія**', 'Одразу в `Global/<Region>/<Country>/<Site>`', 'Тимчасова `M&A-Staging` Area БЕЗ авто-профілів'],
          ['**Назви / дублікати**', 'Наперед згенерований хост у Day-0 Bootstrap', 'Обовʼязковий аудит та усунення дублікатів `hostname`'],
          ['**Стандартизація CLI**', 'Повний Golden Day-0 + Day-1 на монтажі', 'Поетапно: бекап -> імена -> телеметрія -> NAC Monitor']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Набуті заводи злилися на одну іконку в Topology Explorer з лінками з різних країн',
          causes: ['Обидва заводи мали комутатори з іменем `Switch01.local` або `core-sw1`, спричинивши колізію за імʼям/sysName.'],
          resolution: ['Уніфікуйте `hostname` (`DE-S38-MFG-SW01`) та `ip domain-name`, очистьте злитий запис і зробіть свіжий Resync.']
        },
        {
          symptom: 'Provision на придбаному світчі падає на перевірці NETCONF/облікових даних',
          causes: ['На старому ПЗ не ввімкнено `netconf-yang`, старі SSH-шифри або лише SNMP без privilege-15.'],
          resolution: ['Перевірте SSHv2, AAA privilege-15, протестуйте read-only Command Runner і звірьте PID у Compatibility Matrix.']
        }
      ],
      interviewQA: [
        {
          q: 'Як безпечно інтегрувати 3 придбані заводи з різними іменами та старим конфігом у Catalyst Center?',
          a: 'B1-B2: Спершу відкрийте їх у карантинному режимі лише для читання, виправте дублікати й зробіть бекапи, а потім перенесіть у робочі сайти. Senior: Окрема `M&A-Staging` Area без профілів -> авторизований Discovery -> бекап конфігів -> виявлення EoL/flash/дублікатів імен -> уніфікація імен, SNMPv3 і NTP у вікні змін -> фінальний перенос.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому не можна запускати PnP на працюючому brownfield-комутаторі?',
          a: 'PnP запускається за відсутності `startup-config` (`write erase`); скидання зупинить живу роботу заводу замість безпечного Discovery.',
          difficulty: 'Senior'
        },
        {
          q: 'Що ламається при однакових іменах пристроїв (`SW-CORE-01`) між двома придбаними сайтами?',
          a: 'Топологічна кореляція, DNS/PTR, відповідність NAD в ISE, журнали аудиту й змінні шаблонів по імені хоста.',
          difficulty: 'Senior'
        },
        {
          q: 'Навіщо перевіряти Compatibility Matrix перед обіцянкою повного SWIM/Assurance на старому парку?',
          a: 'Застарілі серії `C2960-S`/`C3560-X`/`C4500` можуть мати обмеження лише на моніторинг або бути повністю поза підтримкою в 2.3.7.x / 3.x.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Детектор стандартних імен і дублікатів у парку M&A',
        objectives: ['Прогнати регулятивний аудит `^[A-Z]{2}-S\\d{2}-(MFG|OFC|WHS|RND|DC)-SW\\d{2}$`', 'Скласти 3-хвильовий план переходу з карантину до продакшну'],
        steps: [
          'Запустіть Python-сканер імен і дублікатів на змішаному списку `ACQ-*`.',
          'Розділіть кроки без впливу на мережу (read-only) та кроки для вікна змін.',
          'Перевірте моделі апаратури за офіційною Compatibility Matrix.'
        ]
      }
    },
    {
      title: 'Asymilacja Brownfield M&A: duplikaty nazw, niestandardowe hosty i naprawa hierarchii',
      designBrief:
        'Bezpiecznie przyłączaj przejęte sieci brownfield z powtarzającymi się nazwami (`SW-01`), starymi konfiguracjami IOS oraz kolidującymi podsieciami RFC 1918 bez przerywania produkcji.',
      overview:
        'Przejęcie nowego zakładu (`ACQ-OLDPLANT-09` z nazwami `SW-01` i własnymi ciągami SNMP) łatwo rozbija nieostrożną automatyzację. Bezpieczna asymilacja rozdziela **Discovery tylko do odczytu w strefie kwarantanny**, ujednolicenie nazw i adresów, a dopiero potem etapowe włączanie szablonów.',
      keyConcepts: [
        {
          term: 'Strefa kwarantanny Discovery (`M&A-Onboarding`)',
          detail: 'Importuj przejęte zakłady do izolowanego obszaru (`Global/M_and_A_Staging/<AcqSite>`) z ZEROWĄ liczbą podpiętych profili — pełna widoczność Assurance bez ryzyka wypchnięcia CLI.'
        },
        {
          term: 'Usuwanie duplikatów nazw przed provisioningiem',
          detail: 'Dwa przełączniki o tej samej nazwie `SW-01` mylą mapę topologii, korelację syslog oraz szablony! Zmień `hostname` w oknie serwisowym (`ACQ-S38-MFG-SW01`) i zrób Resync przed włączeniem profili.'
        },
        {
          term: 'Odkrywanie Read-Only przed włączeniem Device Controllability',
          detail: 'Zaczynaj od odczytu SNMP/SSH do czasu zweryfikowania list VTY ACL, NTP oraz zapasowych haseł dostępowych.'
        }
      ],
      architectureDetails: [
        'Nigdy nie uruchamiaj LAN Automation ani resetu PnP na działających przełącznikach brownfield — używaj autoryzowanego CLI/SNMP Discovery.',
        'Warunek i ryzyko: import urządzeń ze wspólną domeną `ip domain-name`/FQDN potrafi scalić dwa różne zakłady na jednym węźle w topologii.',
        'Deterministyczne wycofanie: zarchiwizuj bieżące `show running-config` każdego przełącznika przed przeniesieniem z `M&A-Staging` do docelowego kraju.'
      ],
      cliTitles: [
        'Lista kontrolna bramek przed asymilacją Brownfield M&A',
        'Automatyczny wykrywacz duplikatów nazw i odstępstw nazewniczych (Python)'
      ],
      expected:
        'Simulated evidence: przedwdrożeniowy audyt Python wykrywa zduplikowane nazwy hostów, konflikty adresacji loopback oraz przestarzałe ACL VTY/SNMP przed uruchomieniem Discovery.',
      comparisonTable: {
        title: 'Strategia wdrożenia Greenfield PnP vs Brownfield M&A',
        headers: ['Wymiar', 'Greenfield (nowy obiekt)', 'Brownfield / przejęty zakład'],
        rows: [
          ['**Metoda odkrycia**', 'PnP (Option 43 / DNS / SUDI) na czystym sprzęcie', 'Autoryzowane SNMP/CLI Discovery w strefie kwarantanny'],
          ['**Początkowa hierarchia**', 'Od razu pod `Global/<Region>/<Country>/<Site>`', 'Tymczasowy obszar `M&A-Staging` BEZ profili auto'],
          ['**Nazwy / duplikaty**', 'Docelowy `hostname` w Day-0 Bootstrap', 'Obowiązkowy audyt i usunięcie duplikatów przed synchronizacją'],
          ['**Standaryzacja CLI**', 'Pełny Golden Day-0 + Day-1 przy montażu', 'Etapami: backup -> nazwy -> telemetria -> tryb Monitor NAC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przejęte zakłady zlały się w jedną ikonę w Topology Explorer z linkami z dwóch różnych państw',
          causes: ['Oba zakłady mają przełączniki nazwane `Switch01.local` lub `core-sw1`, co zmyliło dopasowanie po sysName.'],
          resolution: ['Ujednolić `hostname` (`DE-S38-MFG-SW01`) oraz `ip domain-name`, usuń błędnie scalony obiekt i powtórz Resync.']
        },
        {
          symptom: 'Włączenie Provision na przejętym przełączniku zawodzi na kontroli NETCONF/poświadczeń',
          causes: ['Stary system nie ma włączonego `netconf-yang`, obsługuje przestarzałe szyfry SSH albo ma tylko SNMP bez privilege-15.'],
          resolution: ['Zweryfikuj szyfry SSHv2, autoryzację AAA privilege-15, przetestuj Command Runner tylko do odczytu i sprawdź sprzęt w Compatibility Matrix.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak bezpiecznie włączysz 3 przejęte fabryki z niespójnymi nazwami i starą konfiguracją do Catalyst Center?',
          a: 'B1-B2: Najpierw odkryj je w strefie kwarantanny tylko do odczytu, napraw nazwy i zrób kopie, a dopiero potem przenieś do lokalizacji docelowych. Senior: Izolowany obszar `M&A-Staging` bez profili -> autoryzowane Discovery -> archiwizacja konfiguracji -> przegląd EoL/flash/duplikatów -> ujednolicenie nazw, SNMPv3 i NTP w oknach -> końcowe przypisanie.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nigdy nie wymusza się PnP na produkcyjnych przełącznikach brownfield?',
          a: 'PnP działa tylko po wyczyszczeniu `startup-config` (`write erase`); taki reset zatrzymałby produkcję zamiast bezpiecznego odkrycia przez SNMP/CLI.',
          difficulty: 'Senior'
        },
        {
          q: 'Co przestaje działać poprawnie przy identycznych nazwach (`SW-CORE-01`) między dwoma zakładami?',
          a: 'Korelacja topologii, rozwiązywanie DNS/PTR, mapowanie urządzeń NAD w ISE, dzienniki audytu oraz zmienne szablonów.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego warto sprawdzić Compatibility Matrix przed obiecywaniem pełnego SWIM/Assurance na przejętym sprzęcie?',
          a: 'Starsze modele `C2960-S`/`C3560-X`/`C4500` mogą być wspierane wyłącznie do monitoringu albo całkowicie wycofane w wersjach 2.3.7.x / 3.x.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Detektor standardu nazewnictwa i duplikatów dla M&A',
        objectives: ['Przetestuj wyrażenie `^[A-Z]{2}-S\\d{2}-(MFG|OFC|WHS|RND|DC)-SW\\d{2}$`', 'Ułóż 3-etapowy plan migracji z kwarantanny na produkcję'],
        steps: [
          'Uruchom skrypt Python szukający duplikatów na mieszanej liście `ACQ-*`.',
          'Rozdziel kroki bez wpływu na ruch (tylko odczyt) od zmian w oknie serwisowym.',
          'Sprawdź kody PID sprzętu względem oficjalnej Compatibility Matrix.'
        ]
      }
    }
  );

  // =========================================================================
  // 12. catc-discovery-lifecycle-managed-states
  // =========================================================================
  regTopic(
    'cisco',
    'catc-discovery-lifecycle-managed-states',
    {
      title: 'Механіка авторизованого Discovery, стани Managed/Unmanaged і Device Controllability',
      designBrief:
        'Налаштовувати авторизовані межі Discovery (`IP Range/CSV` vs обмежений за хопами `CDP/LLDP`), уникаючи несанкціонованого сканування зовнішніх чи партнерських мереж.',
      overview:
        'Discovery підтягує світчі, маршрутизатори й WLC до інвентарю за SNMPv3, SSH/CLI та NETCONF. **Залізне правило безпеки:** НІКОЛИ не пускайте багатохоповий CDP/LLDP через WAN або кордони партнерів (він сканує ISP і бʼє тривоги IDS!). Обмежуйте Discovery чіткими loopback-діапазонами або CSV.',
      keyConcepts: [
        {
          term: 'Явний IP-діапазон / CSV проти безмежного CDP Discovery',
          detail: 'Для 50 країн використовуйте **IP Address Range** (`10.240.x.0/24` loopback-блоки) чи вивірені CSV із NetBox; глибину CDP (`<=1–2`) застосовуйте тільки в ізольованих нових корпусах.'
        },
        {
          term: 'Операційні стани Managed / Unmanaged / Ignored',
          detail: '**Managed**: активний синхронізований пристрій. **Unmanaged / Ignored**: не-Cisco або виключені лабораторні коробки, щоб не засмічувати тривоги та комплаєнс.'
        },
        {
          term: 'Політика Device Controllability',
          detail: 'Коли увімкнена, автоматично прописує trap-хости, syslog, NETCONF і сертифікати під час Discovery — тримайте вимкненою або суворо обмеженою на чутливих ядрах до перевірки!'
        }
      ],
      architectureDetails: [
        'Вибір адреси управління: фіксуйте **Loopback0** замість фізичних `/31` інтерфейсів — обрив одного оптоволокна інакше зробить світч `Unreachable` попри робочий ECMP!',
        'Відкриття AP: точки доступу НЕ сканують за їхніми IP! Виявляйте **Catalyst 9800 WLC** — контролер сам синхронізує всі приєднані CAPWAP AP.',
        'Передумова та ризик: широке сканування старими SNMP-строками на DMZ/WAN запускає IPS brute-force тривоги.',
        'Детермінований відкат: видаліть зайві завдання Discovery, приберіть сторонні пристрої з інвентарю та закріпіть `ACL_CATC_ONLY` лише під Enterprise VIP.'
      ],
      cliTitles: [
        'Зміцнення інтерфейсів керування комутатора для Discovery (IOS-XE)',
        'Перевірка передумов авторизованого Discovery до запуску Sync'
      ],
      expected:
        'Simulated evidence: точковий Loopback0 Discovery переводить світчі у `Reachable` + `collectionStatus=Managed` після проходження `SNMPv3`, `SSH` і `NETCONF 830`.',
      comparisonTable: {
        title: 'Методи Discovery та операційні компроміси',
        headers: ['Метод Discovery', 'Найкраще застосування', 'Головний ризик'],
        rows: [
          ['**IP Range / CIDR (`Loopback0`)**', 'Продакшн 50 майданчиків із loopback-блоками', 'Мінімальний ризик за точних `/24` loopback-діапазонів'],
          ['**CDP / LLDP Multi-Hop**', 'Ізольований новий поверх (`hops <= 2`)', 'Виповзає за межі підприємства у WAN/ISP і бʼє тривоги IDS'],
          ['**Single IP / CSV Bulk**', 'Поетапний онбординг філій M&A', 'Вимагає актуального списку IP з CMDB/NetBox']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Discovery швидко завершився з `0` точок доступу, хоча комутатори зʼявились',
          causes: ['Вказано DHCP-підмережу AP замість IP-адреси Catalyst 9800 WLC, або WLC має інші SNMPv3-ключі.'],
          resolution: ['Виявіть loopback/WMI адресу C9800 WLC із валідними SNMPv3/CLI/NETCONF ключами — усі AP завантажаться автоматично.']
        },
        {
          symptom: 'Комутатор стає Unreachable при падінні одного аглінка, хоча OSPF ECMP працює',
          causes: ['Пристрій виявлено за IP фізичного P2P-порту замість стабільного `Loopback0`.'],
          resolution: ['Задайте `Preferred Management IP` = `Loopback0` у налаштуваннях Discovery та привʼяжіть SNMP/SSH source до `Loopback0`.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому світчі слід виявляти через Loopback0, а як виявляються бездротові AP?',
          a: 'B1-B2: Loopback лишається доступним при обриві одного лінку, а AP підтягуються через контролер WLC. Senior: падіння фізичного інтерфейсу обриває моніторинг попри резерв OSPF ECMP, тоді як Loopback0 доступний будь-яким маршрутом. Точки доступу не сканують напряму — виявлення C9800 WLC імпортує всі приєднані AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Чим небезпечний багатохоповий CDP/LLDP Discovery у корпоративній мережі WAN?',
          a: 'Він виходить за межі підприємства через стики L2/WAN/ISP, атакує чужі пристрої зондами SNMP/SSH і піднімає інциденти SIEM/IDS.',
          difficulty: 'Senior'
        },
        {
          q: 'Що робить `Device Controllability` у Catalyst Center і чому її перевіряють перед brownfield Discovery?',
          a: 'Увімкнений прапор автоматично штовхає налаштування trap-хостів, syslog, NETCONF та сертифікатів при виявленні, що може перебити старі NMS без підготовки.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому пристрої потрапляють до інвентарю зі статусом `Unmanaged` чи `Unsupported`?',
          a: 'Апаратура/IOS-XE за межами Compatibility Matrix, сторонні не-Cisco вендори чи ручне переведення у `Unmanaged` виключають їх із активного керування SWIM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Побудова ACL-обмеженого Loopback0 Discovery профілю',
        objectives: ['Привʼязати `ACL_CATC_ONLY` до VTY SSH та SNMPv3 під Enterprise VIP `10.255.10.50`', 'Перевірити потік WLC-to-AP проти прямого виявлення світчів'],
        steps: [
          'Звірте, що `ACL_CATC_ONLY` захищає і VTY SSH, і SNMPv3.',
          'Задайте пріоритет `Loopback0` у налаштуваннях Discovery.',
          'Простежте автоматичне підтягування AP через C9800 WLC.'
        ]
      }
    },
    {
      title: 'Mechanika autoryzowanego Discovery, stany Managed/Unmanaged i Device Controllability',
      designBrief:
        'Konfiguruj bezpieczne granice Discovery (`IP Range/CSV` vs ograniczony skokami `CDP/LLDP`), eliminując ryzyko przypadkowego skanowania obcych sieci partnerskich i ISP.',
      overview:
        'Discovery pobiera przełączniki, routery oraz WLC do inwentarza przy użyciu SNMPv3, SSH/CLI i NETCONF. **Żelazna zasada bezpieczeństwa:** NIGDY nie puszczaj wieloskokowego CDP/LLDP przez łącza WAN ani granice partnerów (skanuje routery ISP i uruchamia alarmy IDS!). Zawężaj zakres do bloków Loopback lub list CSV.',
      keyConcepts: [
        {
          term: 'Jawny zakres IP / CSV vs nieograniczony CDP Discovery',
          detail: 'W sieci 50 lokalizacji stosuj **IP Address Range** (`10.240.x.0/24`) lub zweryfikowany CSV z NetBox; skoki CDP (`<=1–2`) ogranicz wyłącznie do odizolowanych nowych budynków.'
        },
        {
          term: 'Stany operacyjne Managed / Unmanaged / Ignored',
          detail: '**Managed**: aktywnie synchronizowane urządzenie. **Unmanaged / Ignored**: sprzęt firm trzecich lub odłożone testy, by nie zaniżały wskaźników zgodności.'
        },
        {
          term: 'Kontrola Device Controllability',
          detail: 'Gdy włączona, automatycznie wgrywa odbiorniki trapów, syslog, NETCONF oraz certyfikaty podczas Discovery — wyłączaj lub ograniczaj na kluczowych rdzeniach aż do weryfikacji!'
        }
      ],
      architectureDetails: [
        'Wybór adresu zarządzania: ustaw **Loopback0** zamiast fizycznych interfejsów `/31` — przerwanie jednego światłowodu przy OSPF ECMP nie oznaczy wtedy całego przełącznika jako `Unreachable`!',
        'Odkrywanie punktów dostępowych: nie skanuj bezpośrednio podsieci IP dla AP! Odkryj **Catalyst 9800 WLC** — kontroler sam dostarczy wszystkie podłączone AP CAPWAP.',
        'Warunek i ryzyko: szerokie skanowanie starymi ciągami SNMP w strefach WAN/DMZ wyzwala alerty IPS brute-force.',
        'Deterministyczne wycofanie: usuń nadmiernie szerokie zadania Discovery, wyczyść obce urządzenia i przypnij `ACL_CATC_ONLY` wyłącznie do Enterprise VIP.'
      ],
      cliTitles: [
        'Utwardzenie zarządzania na przełączniku pod Catalyst Center Discovery (IOS-XE)',
        'Sprawdzenie wymagań przed uruchomieniem autoryzowanego Discovery'
      ],
      expected:
        'Simulated evidence: precyzyjny Discovery na Loopback0 wprowadza przełączniki w stan `Reachable` + `collectionStatus=Managed` po poprawnym przejściu `SNMPv3`, `SSH` i `NETCONF 830`.',
      comparisonTable: {
        title: 'Metody Discovery i kompromisy operacyjne',
        headers: ['Metoda Discovery', 'Najlepsze użycie', 'Główne ryzyko'],
        rows: [
          ['**IP Range / CIDR (`Loopback0`)**', 'Produkcja 50 lokalizacji z dedykowanymi blokami loopback', 'Minimalne przy zawężeniu do podsieci `/24` loopback'],
          ['**CDP / LLDP Multi-Hop**', 'Odizolowane uruchomienie nowego piętra (`hops <= 2`)', 'Przechodzi za granicę WAN/ISP wywołując alerty IDS'],
          ['**Single IP / CSV Bulk**', 'Faza po fazie asymilacja M&A', 'Wymaga aktualnej listy adresów z CMDB/NetBox']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Discovery szybko kończy się z `0` AP mimo poprawnego dodania przełączników',
          causes: ['Wpisano podsieć DHCP punktów AP zamiast adresu Catalyst 9800 WLC lub WLC używa innego klucza SNMPv3.'],
          resolution: ['Odkryj adres loopback/WMI kontrolera C9800 WLC z poprawnymi danymi SNMPv3/CLI/NETCONF — wszystkie AP załadują się same.']
        },
        {
          symptom: 'Przełącznik przechodzi w `Unreachable` przy awarii jednego łącza mimo działającego OSPF ECMP',
          causes: ['Urządzenie odkryto przez IP fizycznego portu P2P zamiast stabilnego `Loopback0`.'],
          resolution: ['Ustaw `Preferred Management IP` = `Loopback0` oraz źródło SNMP/SSH na `Loopback0`.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełączniki należy odkrywać przez Loopback0 i jak odkrywane są bezprzewodowe AP?',
          a: 'B1-B2: Loopback działa mimo przerwania jednego uplinku, a AP są pobierane z kontrolera. Senior: awaria fizycznego portu wywołuje fałszywy alarm mimo zapasowej ścieżki OSPF ECMP, podczas gdy Loopback0 pozostaje osiągalny. Punktów AP nie odkrywa się wprost — odkrycie C9800 WLC automatycznie importuje powiązane AP.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie zagrożenia rodzi uruchomienie wieloskokowego CDP/LLDP Discovery na firmowym WAN?',
          a: 'Przekracza granice korporacyjne na stykach L2/WAN/ISP, sonduje obce urządzenia żądaniami SNMP/SSH i uruchamia alarmy SIEM/IDS.',
          difficulty: 'Senior'
        },
        {
          q: 'Co zmienia `Device Controllability` i dlaczego należy je sprawdzić przed odkryciem brownfield?',
          a: 'Automatycznie dopisuje odbiorniki SNMP, Syslog, NETCONF i certyfikaty na nowo odkrytych urządzeniach, mogąc zakłócić istniejący monitoring NMS.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego niektóre urządzenia widnieją w inwentarzu ze stanem `Unmanaged` lub `Unsupported`?',
          a: 'Sprzęt lub wersje poza Compatibility Matrix, urządzenia innych firm albo ręcznie wyłączone z zarządzania laboratoria pozostają wykluczone z SWIM i konfiguracji.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Profil Discovery po Loopback0 chroniony przez ACL',
        objectives: ['Powiąż `ACL_CATC_ONLY` z VTY SSH i SNMPv3 dla VIP `10.255.10.50`', 'Prześledź import AP przez WLC względem bezpośredniego odkrycia przełączników'],
        steps: [
          'Zweryfikuj przypisanie `ACL_CATC_ONLY` do linii VTY oraz SNMPv3.',
          'Potwierdź priorytet `Loopback0` w opcjach Discovery.',
          'Opisz przepływ pobierania AP przez C9800 WLC.'
        ]
      }
    }
  );

  // =========================================================================
  // 13. catc-reachability-vs-partial-collection-triage
  // =========================================================================
  regTopic(
    'cisco',
    'catc-reachability-vs-partial-collection-triage',
    {
      title: 'Діагностика Reachability проти синхронізації інвентарю та `Partial Collection Failure`',
      designBrief:
        'Визначати, чому зелений `reachabilityStatus === Reachable` НЕ означає зібраний інвентар, коли збої SSH/NETCONF дають `Partial Collection Failure` із замороженою версією ПЗ.',
      overview:
        'Одна з найчастіших пасток на роботі та співбесідах: комутатор показує **`Reachable`** (пінг і базовий SNMP є), проте **`collectionStatus`** стоїть у **`Partial Collection Failure`**. Поки колекція не завершена, дані flash, таблиці портів і версія IOS-XE лишаються замороженими у старому кеші — отруюючи SWIM та NetBox, якщо скрипти не перевіряють `collectionStatus === "Managed"`!',
      keyConcepts: [
        {
          term: 'Статус доступності (`Reachability`) проти статусу збору (`Collection`)',
          detail: '`reachabilityStatus` (`Reachable`/`Ping Reachable Only`/`Unreachable`) перевіряє базову живучість IP/SNMP. `collectionStatus` (`Managed`, `Partial Collection Failure`, `In Progress`, `Unreachable`) свідчить, що пройшли УСІ SNMP MIB, CLI-парсери та NETCONF.'
        },
        {
          term: 'Головні причини `Partial Collection Failure`',
          detail: '(1) SNMP відповідає, але зайняті всі лінії `vty 0 4` або відмовив TACACS+ privilege-15; (2) великі таблиці ARP/MAC перевищують таймаут SNMP; (3) заблоковано `NETCONF TCP/830`; (4) розбіжність enable-пароля.'
        },
        {
          term: 'Отруєння даних застарілим кешем',
          detail: 'Пристрій у `Partial Collection Failure` утримує попереднє значення `softwareVersion` — тому звіти не бачать світчів, оновлених вручну чи через консоль!'
        }
      ],
      architectureDetails: [
        'Правило оборони в API: НІКОЛИ не довіряйте `/network-device` лише за кодом `HTTP 200` — перевіряйте ОБИДВА поля: `reachabilityStatus === "Reachable"` І `collectionStatus === "Managed"` та свіжість `lastUpdateTime`.',
        'Вичерпання VTY у парку на 2 000 комутаторів: одночасні синхронізації, Command Runner і сесії адміністраторів легко забивають стандартні `vty 0 4` без `exec-timeout 10 0`.',
        'Передумова та ризик: не видаляйте сліпо комутатор у `Partial Collection Failure`, якщо бережете історію Assurance — усувайте першопричини SSH/VTY/NETCONF і робіть Resync.',
        'Детермінований відкат: після розширення пулу VTY або правки TACACS+ перевірте `Resync` на 1 пілотному комутаторі до переходу на стан `Managed`.'
      ],
      cliTitles: [
        'Діагностика `Partial Collection Failure` на стороні комутатора (IOS-XE)',
        'Захисний фільтр статусу збору в Python (запобігання пошкодженню SSOT)'
      ],
      expected:
        'Simulated evidence: захисний фільтр ізолює світчі в `Reachable` але `Partial Collection Failure` (`vty` / `TCP/830` / TACACS), не пропускаючи застарілі версії до запису в CMDB.',
      comparisonTable: {
        title: 'Матриця Reachability проти Collection (значення в API та UI)',
        headers: ['`reachabilityStatus`', '`collectionStatus`', 'Що сталося технічно', 'Безпечна дія автоматизації'],
        rows: [
          ['`Reachable`', '`Managed`', 'ICMP + SNMPv3 + CLI/NETCONF пройшли повністю', 'Довіряти для SWIM, комплаєнсу і NetBox'],
          ['`Reachable`', '`Partial Collection Failure`', 'IP/SNMP відповів, але CLI/SSH/NETCONF або MIB впали', '**КАРАНТИН**: не оновлювати SWIM/CMDB; ремонтувати SSH/VTY/830'],
          ['`Ping Reachable Only`', '`Unreachable`', 'Відповідає лише ICMP, SNMPv3 відхиляється', 'Перевірити `ACL_CATC_ONLY` і паролі SNMPv3'],
          ['`Unreachable`', '`Unreachable`', 'Немає ICMP та SNMP (аварія WAN/живлення)', 'Виключити з робочої черги змін; перевірити WAN']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після ручного оновлення `PL-S01-MFG-SW05` по консолі до `17.12.4` контролер 2 тижні показує `17.9.4a`',
          causes: ['Після оновлення змінився VTY ACL чи TACACS+ і світч завис у `Partial Collection Failure`, заморозивши `17.9.4a` у базі.'],
          resolution: ['Відновіть доступ SSH/NETCONF/TACACS+ для облікового запису CatC, запустіть Resync і дочекайтесь `Managed` + `17.12.4`.']
        },
        {
          symptom: 'Декілька комутаторів у цеху періодично блимають між `Managed` та `Partial Collection Failure` у робочі години',
          causes: ['Забиття вузького `line vty 0 4` (5 слотів) паралельними полінгами або затримки SNMP на завантаженому WAN.'],
          resolution: ['Розширте `line vty 0 15` / `0 31`, задайте `exec-timeout 10 0` і підкрутіть SNMP таймаути.']
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між статусом `Reachable` та успішною інвентаризацією в Catalyst Center?',
          a: 'B1-B2: Reachable перевіряє лише ping чи простий SNMP, а не повне завантаження конфігурації. Senior: `reachabilityStatus=Reachable` підтверджує живучість ICMP/SNMP, тоді як `collectionStatus=Managed` доводить завершення всіх MIB, CLI-парсерів і NETCONF. За збоїв SSH/VTY/NETCONF світч застрягає у `Partial Collection Failure` із застарілою версією й памʼяттю.',
          difficulty: 'Principal'
        },
        {
          q: 'Назвіть три виробничі причини `Partial Collection Failure`, коли SNMPv3 працює справно.',
          a: '(1) Вичерпані слоти `line vty 0 4` під час паралельного опитування; (2) TACACS+ авторизація команд блокує `show` для користувача CatC; (3) Закритий або вимкнений `TCP/830 NETCONF`.',
          difficulty: 'Senior'
        },
        {
          q: 'Як сліпий скрипт синхронізації з NetBox псує базу даних без перевірки `collectionStatus`?',
          a: 'При `Partial Collection Failure` контролер віддає старі `softwareVersion`/інтерфейси або поля `null`, що затирає правдиві записи в CMDB або фальшиво ховає порти.',
          difficulty: 'Principal'
        },
        {
          q: 'Як виправити завислу стару версію IOS-XE на дисплеї після ручного оновлення по консолі?',
          a: 'Перевірте доступ SSH/SNMP/NETCONF з Enterprise VIP (`show users`, `ACL`), запустіть Inventory **Resync** і переконайтеся у переході до `Managed` зі свіжим `lastUpdated`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Фільтрація довірених vs Partial/Stale записів інвентарю',
        objectives: ['Просіяти JSON із `Partial Collection Failure` перед передачею в NetBox/SWIM', 'Скласти перевірку VTY та NETCONF відновлення'],
        steps: [
          'Проженіть `partition_by_collection_trust()` на змішаному JSON із `Managed`, `Partial` і `Unreachable`.',
          'Переконайтесь, що частково зібрані світчі ізолюються в чергу розслідування замість SWIM/NetBox.',
          'Звірте вимоги розширення VTY та відкриття `TCP/830` для повернення в `Managed`.'
        ]
      }
    },
    {
      title: 'Diagnostyka Reachability vs synchronizacja inwentarza oraz `Partial Collection Failure`',
      designBrief:
        'Rozpoznawaj, dlaczego status `reachabilityStatus === Reachable` NIE gwarantuje poprawnego inwentarza, gdy błędy SSH/NETCONF skutkują stanem `Partial Collection Failure` z nieświeżą wersją systemu.',
      overview:
        'Jedna z najczęstszych pułapek na rozmowach i w utrzymaniu: przełącznik świeci na **`Reachable`** (ICMP i bazowe SNMP działają), lecz **`collectionStatus`** utknęło jako **`Partial Collection Failure`**. Dopóki kolekcja jest niepełna, informacje o flash, portach i wersji IOS-XE zamrażają się w buforze — zatruwając SWIM oraz NetBox, jeśli skrypty nie sprawdzają `collectionStatus === "Managed"`!',
      keyConcepts: [
        {
          term: 'Status osiągalności (`Reachability`) vs status zbierania (`Collection`)',
          detail: '`reachabilityStatus` (`Reachable`/`Ping Reachable Only`/`Unreachable`) sprawdza bazowe ICMP/SNMP. `collectionStatus` (`Managed`, `Partial Collection Failure`, `In Progress`, `Unreachable`) potwierdza pełne pobranie MIB, wyjść CLI i schematów NETCONF.'
        },
        {
          term: 'Główne źródła `Partial Collection Failure`',
          detail: '(1) SNMP odpowiada, lecz linie `vty 0 4` są wysycone lub zawodzi autoryzacja TACACS+ privilege-15; (2) duże tablice ARP/MAC przekraczają timeout SNMP; (3) `TCP/830 NETCONF` jest wycięty na ACL; (4) niezgodne hasło enable.'
        },
        {
          term: 'Ciche zatrucie danych starym buforem',
          detail: 'Urządzenie w `Partial Collection Failure` zatrzymuje poprzednie `softwareVersion` — przez co raporty nie widzą przełączników zaktualizowanych z konsoli!'
        }
      ],
      architectureDetails: [
        'Reguła obrony API: NIGDY nie ufaj rekordom `/network-device` wyłącznie po kodzie `HTTP 200`; sprawdzaj OBIE flagi `reachabilityStatus === "Reachable"` ORAZ `collectionStatus === "Managed"` i świeżość `lastUpdateTime`.',
        'Wyczerpanie linii VTY we flocie 2 000 przełączników: równoległy Resync, Command Runner, sesje administratorów i skrypty błyskawicznie zapychają domyślne `vty 0 4` bez `exec-timeout 10 0`.',
        'Warunek i ryzyko: nie usuwaj bezmyślnie przełącznika w `Partial Collection Failure`, jeśli zależy Ci na historii Assurance — usuń blokadę SSH/VTY/NETCONF i uruchom Resync.',
        'Deterministyczne wycofanie: po poszerzeniu puli VTY lub korekcie TACACS+ przetestuj `Resync` na 1 pilocie aż do potwierdzenia `Managed` przed grupowym odświeżeniem.'
      ],
      cliTitles: [
        'Diagnostyka `Partial Collection Failure` po stronie przełącznika (IOS-XE)',
        'Bramka ochrony statusu zbierania w Pythonie (zapobieganie uszkodzeniu SSOT)'
      ],
      expected:
        'Simulated evidence: filtr zbiórki izoluje urządzenia `Reachable`, lecz z `Partial Collection Failure` (`vty` / `TCP/830` / TACACS), uniemożliwiając nadpisanie CMDB przestarzałymi wersjami.',
      comparisonTable: {
        title: 'Macierz Reachability vs Collection (znaczenie w API i UI)',
        headers: ['`reachabilityStatus`', '`collectionStatus`', 'Co zaszło technicznie', 'Bezpieczna decyzja automatyzacji'],
        rows: [
          ['`Reachable`', '`Managed`', 'ICMP + SNMPv3 + CLI/NETCONF zakończone sukcesem', 'Zaufany dla SWIM, zgodności oraz NetBox'],
          ['`Reachable`', '`Partial Collection Failure`', 'IP/SNMP działa, ale CLI/SSH/NETCONF lub duży MIB wygasł', '**KWARANTANNA**: nie aktualizuj SWIM/CMDB; napraw SSH/VTY/830'],
          ['`Ping Reachable Only`', '`Unreachable`', 'Odpowiada ping, lecz SNMPv3 zawodzi całkowicie', 'Sprawdź `ACL_CATC_ONLY` i dane SNMPv3'],
          ['`Unreachable`', '`Unreachable`', 'Brak ICMP i SNMP (awaria WAN/zasilania)', 'Sprawdź trasę WAN; wyklucz z bieżących zadań']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po ręcznej aktualizacji `PL-S01-MFG-SW05` przez OOB do `17.12.4`, Catalyst Center przez 2 tygodnie raportuje `17.9.4a`',
          causes: ['Po restarcie nowy ACL VTY lub polityka TACACS+ zablokowała SSH/NETCONF wprowadzając `Partial Collection Failure` i zamrażając stary wpis `17.9.4a`.'],
          resolution: ['Przywróć uprawnienia SSH/NETCONF/TACACS+ konta serwisowego, uruchom Resync i potwierdź `Managed` + `17.12.4`.']
        },
        {
          symptom: 'Kilka przełączników w hali przechodzi losowo między `Managed` a `Partial Collection Failure` w ciągu dnia',
          causes: ['Wysycenie wąskiej puli `line vty 0 4` (5 sesji) przez równoczesne skrypty i monitoring albo przekroczenia czasu SNMP na łączach WAN.'],
          resolution: ['Poszerz `line vty 0 15`/`0 31`, dodaj `exec-timeout 10 0` oraz dostrój czasy SNMP bez zalewania oddziałów.']
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest różnica między statusem `Reachable` a udanym zebraniem inwentarza w Catalyst Center?',
          a: 'B1-B2: Reachable dowodzi tylko pingu lub podstawowego SNMP, nie pełnej synchronizacji. Senior: `reachabilityStatus=Reachable` potwierdza żywotność IP/SNMP, natomiast `collectionStatus=Managed` gwarantuje pełny odczyt MIB, parserów CLI oraz NETCONF. Przy blokadzie SSH/VTY/NETCONF przełącznik utyka w `Partial Collection Failure` z nieaktualną wersją i flash.',
          difficulty: 'Principal'
        },
        {
          q: 'Wymień trzy produkcyjne przyczyny `Partial Collection Failure` przy poprawnym SNMPv3.',
          a: '(1) Zajęte wszystkie linie `line vty 0 4` podczas równoległych zadań; (2) TACACS+ blokujący polecenia `show` konta CatC; (3) Zablokowany `TCP/830 NETCONF` na ACL lub wyłączony `netconf-yang`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak bezrefleksyjny skrypt synchronizacji z NetBox może uszkodzić bazę bez sprawdzania `collectionStatus`?',
          a: 'Podczas `Partial Collection Failure` pola `softwareVersion`, portów czy modułów bywają nieaktualne lub `null` — ich ślepy zapis nadpisuje poprawne dane w CMDB.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak usunąć nieaktualną wersję systemu widoczną w UI po ręcznej aktualizacji z konsoli?',
          a: 'Sprawdź dostęp SSH/SNMP/NETCONF z VIP (`show users`, `ACL`), uruchom **Resync** i upewnij się, że stan przeszedł na `Managed` ze świeżym `lastUpdated`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Separacja zaufanych rekordów od Partial/Stale przed automatyzacją',
        objectives: ['Odfiltruj obiekty z `Partial Collection Failure` z przykładowego JSON', 'Wskaż checklistę VTY i NETCONF potrzebną do powrotu do `Managed`'],
        steps: [
          'Uruchom `partition_by_collection_trust()` na mieszanym zbiorze `Managed`, `Partial` i `Unreachable`.',
          'Potwierdź przekierowanie rekordów niekompletnych do kolejki naprawczej zamiast do SWIM/CMDB.',
          'Sprawdź wymagania puli VTY oraz otwarcia `TCP/830` dla odblokowania `Managed`.'
        ]
      }
    }
  );

  // =========================================================================
  // 14. catc-logical-vs-physical-chassis-stack-svl
  // =========================================================================
  regTopic(
    'cisco',
    'catc-logical-vs-physical-chassis-stack-svl',
    {
      title: 'Звірка логічних пристроїв і фізичних шасі: стеки StackWise та пари StackWise Virtual (SVL)',
      designBrief:
        'Узгодити, чому 2 000 логічних комутаторів Catalyst Center відповідають `~3 400–5 000+` фізичним шасі, розбиваючи серійники через кому та перевіряючи `/physical-component` по стеках і SVL.',
      overview:
        'У парку на 2 000 світчів виникає ключове розходження: **1 логічний комутатор у `/network-device` часто представляє від 2 до 8 фізичних шасі**! Оскільки StackWise (`C9200/C9300`) і StackWise Virtual (`C9400/C9500/C9600`) ділять одну керуючу IP-адресу й імʼя, API зливає серійники та PID у рядки через кому (`"FOC1, FOC2, FOC3"`), що змушує писати позиційне розгортання для точного обліку RMA та SmartNet.',
      keyConcepts: [
        {
          term: 'Логічний пристрій проти фізичного шасі',
          detail: '**Логічний пристрій**: єдина площина керування UUID (`id`, одна `managementIpAddress`, одне імʼя). **Фізичне шасі**: кожен серійний корпус усередині StackWise або SVL (`serialNumber` або сутності `/physical-component`).'
        },
        {
          term: 'Пастка рядків через кому в API',
          detail: 'Для 3-членного `C9300` API повертає `serialNumber: "SN1, SN2, SN3"` і `platformId: "C9300-48UXM, C9300-48UXM, C9300-48UXM"`! Скрипти з простим `sn == cmdb_sn` провалюються на КОЖНОМУ стеку!'
        },
        {
          term: 'Відображення StackWise Virtual (SVL)',
          detail: 'За даташитами Cisco, пара `C9400`/`C9500` SVL ведеться як один логічний обʼєкт UUID (із показом обох фізичних серійників, ролей Active/Standby та лінків SVL/DAD на підтримуваних IOS-XE).'
        }
      ],
      architectureDetails: [
        'Вплив на аудит SmartNet і фінанси: закупівлі й NetBox рахують **фізичні серійні номери шасі** (1 S/N = 1 контракт/гарантія), тоді як операційний моніторинг рахує **логічні вузли** (`2 000`). Звіряйте обидва рівні, щоб не загубити 1 400+ членів стеків!',
        'Якщо 3-членний стек втрачає Члена 3 (`provisioned`), кеш до Resync ще може показувати старі дані — перехресно перевіряйте `show switch` або `/physical-component`.',
        'Передумова та ризик: ніколи не пишіть необроблений рядок `"SN1, SN2"` у поле єдиного серійника в NetBox — це створює неіснуючі збірні активи, що ламають перевірку RMA.',
        'Детермінований відкат: зберігайте звʼязок `1 логічний UUID -> N фізичних серійників` у проміжних таблицях звірки до затвердження людьми в CMDB.'
      ],
      cliTitles: [
        'Python-нормалізатор логічних стеків/SVL у фізичні шасі (Stdlib)',
        'Команди перевірки фізичних серійників стека та SVL на комутаторі (IOS-XE)'
      ],
      expected:
        'Simulated evidence: позиційне розбиття рядків `serialNumber` + `platformId` через кому розгортає 1 логічний `C9300` стек чи `C9500` SVL у окремі фізичні шасі, що збігаються з `show switch` / `show switch virtual`.',
      comparisonTable: {
        title: 'Порівняння логічного комутатора та фізичних шасі',
        headers: ['Атрибут / Метрика', 'Логічний вигляд (`/network-device`)', 'Фізичний вигляд (члени стека / CMDB)'],
        rows: [
          ['**2 000 світчів компанії**', '`2 000` логічних UUID (`2 000` Mgmt IP)', '`~3 400–5 000+` фізичних шасі (`1..8` у стеку, `2` у SVL)'],
          ['**`serialNumber`**', 'Один зшитий CSV-рядок (`"SN1, SN2, SN3"`)', 'Нормалізований масив одиничних S/N (по 1 на корпус)'],
          ['**`platformId`**', 'Змішані PID через кому (`C9300-48UXM, C9300-24P`)', 'Індивідуальний PID за позицією кожного слота'],
          ['**Імена портів**', 'Єдина нумерація слотів (`Gi1/0/1`, `Gi2/0/1`)', 'Фізична приналежність до шасі `1`, `2`, `3` у стійці']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нічна звірка з NetBox щодня позначає 900 стекових комутаторів як "Serial Mismatch"',
          causes: ['Скрипт порівнював одиночний серійник шасі NetBox зі зшитим через кому рядком Catalyst Center `SN1, SN2, SN3`.'],
          resolution: ['Розбивайте рядки `serialNumber` і `platformId` атомарно (зі звіркою `/physical-component`) для мапування `1 логічний -> N дочірніх шасі` у NetBox Virtual Chassis.']
        },
        {
          symptom: 'Через 48 год після заміни RMA Члена 2 у стеку C9300 досі показує старий серійник',
          causes: ['Заміна пройшла з auto-join, але плановий Resync контролера не виконувався чи не оновився.'],
          resolution: ['Запустіть ручний **Resync** стека в Catalyst Center і перевірте серійник у Device 360.']
        }
      ],
      interviewQA: [
        {
          q: 'Як би ви звірили 2 000 логічних світчів із Catalyst Center проти 3 500+ фізичних активів у фінансах/CMDB?',
          a: 'B1-B2: Розбити рядки серійників через кому на окремі одиниці та звірити з фізичними компонентами. Senior: У `/network-device` стеки й SVL займають один UUID, обʼєднуючи серійники та PID через кому; пайплайн мусить розбивати обидва списки позиційно (плюс звіряти `/physical-component`), відображаючи `1` логічний обʼєкт на `N` фізичних шасі без дублікатів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому наївний `split(",")` лише по `platformId` може схибити у змішаному стеку C9300?',
          a: 'У змішаних стеках (`C9300-48UXM` + `C9300-24P`) позиційні індекси повинні точно збігатися з порядком серійників (або братися з `/physical-component`), щоб Член 2 отримав свій справжній PID.',
          difficulty: 'Senior'
        },
        {
          q: 'Як пари StackWise Virtual (`C9500-48Y4C` / `C9606R`) представлені в інвентарі Catalyst Center?',
          a: 'Як один логічний запис `network-device` (єдине імʼя та Mgmt IP), що обʼєднує інвентар обох фізичних шасі, активні/резервні ролі та стан SVL/DAD-лінка.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому вихід із ладу одного з 4 членів стека може тимчасово не зменшити кількість серійників у кеші?',
          a: 'До запуску Inventory Resync або зняття `provisioned`-слоту в кеші залишаються старі дані; завжди звіряйте реальні активні серійники проти `provisioned` перед SWIM чи RMA.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Логічно-фізичне розгортання стеків і мапінг змішаних PID',
        objectives: ['Запустити `expand_logical_to_physical()` на змішаному JSON (одиночні, C9300 3-стек, SVL)', 'Звірити `logical_count < physical_chassis_count`'],
        steps: [
          'Виконайте `expand_logical_to_physical()` на змішаному наборі тестових даних.',
          'Переконайтеся у правильності позиційного зіставлення `platform_id` і `serial`.',
          'Експортуйте нормалізований звіт для NetBox Virtual Chassis.'
        ]
      }
    },
    {
      title: 'Uzgadnianie urządzeń logicznych i podwozi fizycznych: stosy StackWise i pary SVL',
      designBrief:
        'Wyjaśnij, dlaczego 2 000 przełączników logicznych w Catalyst Center odpowiada `~3 400–5 000+` obudowom fizycznym, rozbijając ciągi po przecinku oraz weryfikując `/physical-component` na stosach i SVL.',
      overview:
        'Przy flocie 2 000 przełączników pojawia się ostra rozbieżność: **1 logiczny przełącznik w `/network-device` oznacza często od 2 do 8 fizycznych obudów**! Ponieważ stosy StackWise (`C9200/C9300`) i pary SVL (`C9400/C9500/C9600`) współdzielą jedno IP zarządzania oraz nazwę, API skleja numery seryjne i kody PID w ciągi po przecinku (`"FOC1, FOC2, FOC3"`), wymuszając precyzyjne parsowanie dla audytów RMA i SmartNet.',
      keyConcepts: [
        {
          term: 'Urządzenie logiczne vs fizyczna obudowa',
          detail: '**Urządzenie logiczne**: jeden UUID płaszczyzny sterowania (`id`, jedno `managementIpAddress`, jeden `hostname`). **Fizyczna obudowa**: każda pojedyncza jednostka z numerem seryjnym w stosie lub parze SVL (`/physical-component`).'
        },
        {
          term: 'Pułapka ciągów rozdzielonych przecinkami w API',
          detail: 'Dla 3-jednostkowego stosu `C9300` API zwraca `serialNumber: "SN1, SN2, SN3"` oraz `platformId: "C9300-48UXM, C9300-48UXM, C9300-48UXM"`! Proste porównanie `sn == cmdb_sn` zawodzi na KAŻDYM stosie!'
        },
        {
          term: 'Widoczność StackWise Virtual (SVL) dwóch obudów',
          detail: 'Zgodnie z kartami katalogowymi Cisco, para SVL (`C9400`/`C9500`) działa jako jeden logiczny wpis UUID przy jednoczesnym śledzeniu obu fizycznych S/N, ról Active/Standby oraz łącz SVL/DAD.'
        }
      ],
      architectureDetails: [
        'Wpływ na finanse i SmartNet: dział zakupów i NetBox zliczają **fizyczne numery seryjne obudów** (1 S/N = 1 kontrakt i RMA), natomiast monitoring sieci zlicza **jednostki logiczne** (`2 000`). Rozliczaj oba poziomy, by nie zgubić ponad 1 400 jednostek ze stosów!',
        'Jeśli w 3-jednostkowym stosie odpadnie jednostka #3 (`provisioned`), bufor przed Resync może wciąż pokazywać nieświeżą liczbę — porównuj `show switch` lub `/physical-component`.',
        'Warunek i ryzyko: nigdy nie wpisuj surowego `"SN1, SN2"` w pole pojedynczego numeru seryjnego w NetBox — tworzy to fałszywe aktywa nienadające się do weryfikacji RMA.',
        'Deterministyczne wycofanie: przechowuj czytelne mapowanie `1 logiczne UUID -> N fizycznych S/N` w tabeli pośredniej przed zatwierdzeniem wpisów w CMDB.'
      ],
      cliTitles: [
        'Normalizator logiczno-fizyczny stosów/SVL w Pythonie (Stdlib)',
        'Polecenia sprawdzające numery seryjne stosu i SVL bezpośrednio na urządzeniu (IOS-XE)'
      ],
      expected:
        'Simulated evidence: pozycyjny podział `serialNumber` + `platformId` zamienia 1 logiczny stos `C9300` lub parę `C9500` SVL w pojedyncze jednostki fizyczne zgodne z `show switch` / `show switch virtual`.',
      comparisonTable: {
        title: 'Porównanie widoku logicznego i fizycznego przełączników',
        headers: ['Atrybut / Metryka', 'Widok logiczny (`/network-device`)', 'Widok fizyczny (jednostki stosu / CMDB)'],
        rows: [
          ['**2 000 przełączników firmy**', '`2 000` logicznych UUID (`2 000` Mgmt IP)', '`~3 400–5 000+` obudów fizycznych (`1..8` w stosie, `2` w SVL)'],
          ['**`serialNumber`**', 'Pojedynczy ciąg CSV (`"SN1, SN2, SN3"`)', 'Znormalizowana tablica pojedynczych S/N (1 na obudowę)'],
          ['**`platformId`**', 'Mieszane PID po przecinku (`C9300-48UXM, C9300-24P`)', 'Indywidualny PID dopasowany pozycyjnie do slotu'],
          ['**Nazewnictwo portów**', 'Wspólna numeracja (`Gi1/0/1`, `Gi2/0/1`)', 'Fizyczna przynależność do obudowy `1`, `2`, `3` w szafie']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nocne uzgadnianie z NetBox oznacza codziennie 900 przełączników ze stosami jako „Serial Mismatch”',
          causes: ['Skrypt porównywał pojedynczy S/N z NetBox bezpośrednio z nierozbitym ciągiem stosu `SN1, SN2, SN3` z Catalyst Center.'],
          resolution: ['Dziel atomowo `serialNumber` oraz `platformId` (wspierając się `/physical-component`) w mapowaniu `1 logiczny -> N obudów podrzędnych` w NetBox Virtual Chassis.']
        },
        {
          symptom: 'Jednostka #2 w stosie C9300 przez 48h po wymianie RMA wyświetla stary numer seryjny',
          causes: ['Wymiana przeszła pomyślnie przez auto-join, lecz nie uruchomiono jeszcze pełnego Resync w kontrolerze.'],
          resolution: ['Wywołaj ręczny **Resync** tego stosu w Catalyst Center i potwierdź nowy S/N w Device 360.']
        }
      ],
      interviewQA: [
        {
          q: 'Jak uzgodnisz 2 000 przełączników logicznych z Catalyst Center z ponad 3 500 aktywami fizycznymi w finansach/CMDB?',
          a: 'B1-B2: Podziel rozdzielane przecinkami ciągi numerów seryjnych na osobne jednostki i sprawdź komponenty fizyczne. Senior: W `/network-device` stosy i pary SVL zajmują jeden rekord UUID łączący S/N oraz PID przecinkami; potok musi dzielić je pozycyjnie (krzyżowo weryfikując `/physical-component`), by zamapować 1 jednostkę logiczną na N fizycznych bez fałszywych niezgodności.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego naiwne `split(",")` samego `platformId` bywa zawodne na mieszanym stosie C9300?',
          a: 'W stosach mieszanych (`C9300-48UXM` + `C9300-24P`) indeks pozycji musi ściśle zgadzać się z kolejnością S/N (lub być pobrany z `/physical-component`), aby jednostka #2 otrzymała właściwy model.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak pary StackWise Virtual (`C9500-48Y4C` / `C9606R`) są widoczne w inwentarzu Catalyst Center?',
          a: 'Jako jeden logiczny wpis `network-device` (wspólna nazwa i IP zarządzania) skupiający jednocześnie obie fizyczne obudowy, role Active/Standby i monitorowanie łącza SVL/DAD.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego awaria jednej jednostki w stosie 4-elementowym może chwilowo nie zmniejszyć liczby S/N w API?',
          a: 'Do czasu wykonania Inventory Resync lub wyczyszczenia slotu `provisioned` bufor przechowuje wcześniejsze wpisy — przed SWIM lub RMA zawsze weryfikuj żywe jednostki względem `provisioned`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozwijanie stosów logiczno-fizycznych i mapowanie mieszanych PID',
        objectives: ['Uruchom `expand_logical_to_physical()` na mieszanym JSON (pojedynczy, C9300 3-stos, SVL)', 'Potwierdź `logical_count < physical_chassis_count`'],
        steps: [
          'Przetestuj `expand_logical_to_physical()` na mieszanym zestawie rekordów.',
          'Sprawdź dokładność pozycyjnego parowania `platform_id` z numerem `serial`.',
          'Wyeksportuj deterministyczną mapę gotową dla NetBox Virtual Chassis.'
        ]
      }
    }
  );

  // =========================================================================
  // 15. catc-inventory-hygiene-rma-duplicates-transceivers
  // =========================================================================
  regTopic(
    'cisco',
    'catc-inventory-hygiene-rma-duplicates-transceivers',
    {
      title: 'Гігієна інвентарю: порти, оптика/PSU, дублікати серійників/IP, застарілі записи й RMA',
      designBrief:
        'Тримати 4 000 пристроїв у чистоті, вчасно знаходячи дублікати серійників після RMA, конфлікти Mgmt IP, аномалії трансиверів DOM, збої PSU та ризики End-of-Sale.',
      overview:
        'Навіть стабільні кластери на 50 сайтах накопичують сміття: ручна заміна по гарантії лишає **дублікати серійників або імен**, збій адресації створює **конфлікти Management IP**, а вимкнені старі світчі висять у `Unreachable` і псують звітність. Регулярна гігієна розділяє **виявлення**, **звірку живих доказів** і **керований RMA/очищення**.',
      keyConcepts: [
        {
          term: 'Дублікати після заміни чи зміни IP керування',
          detail: 'Якщо світч замінили вручну без вбудованого **Device Replacement (RMA workflow)**, Discovery нерідко створює ДРУГИЙ сирітський UUID, лишаючи старий `Unreachable` назавжди.'
        },
        {
          term: 'Переваги керованого RMA Workflow у Catalyst Center',
          detail: 'Автоматизований RMA переносить історію KPI, привʼязку сайту, Golden Image, конфіг CLI, ліцензії та оновлення NAD/сертифіката ISE на новий серійний номер без дублювання!'
        },
        {
          term: 'Інвентар компонентів (модулі, PSU та трансивери)',
          detail: 'Зчитує `C9300-NM-8X`, SFP+/SFP28 і блоки живлення для планування ЗІП по 50 заводах та перевірки резерву живлення N+1 перед SWIM.'
        }
      ],
      architectureDetails: [
        'Чому не можна рубати дублікати навмання: звірте, який UUID має свіжіший `lastUpdated` і `collectionStatus=Managed` та підтвердьте серійник командою `show inventory` на пристрої ДО видалення привида!',
        'Ведіть реєстр End-of-Software (`EoSW`) та Last Day of Support (`LDOS`), зʼєднуючи `platformId` і `softwareVersion`, щоб вчасно планувати бюджетну заміну застарілих моделей.',
        'Передумова та ризик: видалення активного UUID видаляє історію Assurance та може лишити сироти в ISE NAD — видаляйте виключно підтверджених мертвих привидів `Unreachable`.',
        'Детермінований відкат: зберігайте повний JSON-експорт обʼєкта (`deviceId`, `serialNumber`, `managementIpAddress`, `siteId`) перед видаленням.'
      ],
      cliTitles: [
        'Детектор дублікатів IP, серійників і застарілих записів (Python аудит)',
        'Команди перед-SWIM перевірки трансиверів, модулів і подвійного живлення PSU (IOS-XE)'
      ],
      expected:
        'Simulated evidence: скрипт гігієни парку точно виявляє застарілі RMA-дублікати, конфлікти Mgmt IP та оптичні аномалії DOM перед експортом у SmartNet/CMDB.',
      comparisonTable: {
        title: 'Ручна заміна консоллю проти Catalyst Center RMA Workflow',
        headers: ['Крок операції', 'Ручна заміна консоллю (Ad-Hoc)', 'Catalyst Center RMA Workflow'],
        rows: [
          ['**Конфіг і сертифікати**', 'Вручну по TFTP/USB; ризик старих ключів', 'Автоматично відновлює архів конфігу й сертифікати'],
          ['**Образ IOS-XE**', 'Ручне розпакування по USB/TFTP', 'Авто-заливання Golden Image через PnP/RMA'],
          ['**Інвентар і KPI**', 'Ризик дублікатів UUID і втрати історії', 'Зберігає телеметрію й оновлює S/N безшовно'],
          ['**Запис NAD в ISE**', 'Часто забувають почистити вручну', 'Автоматично оновлює метадані NAD через ERS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Звіт комплаєнсу застряг на 94% через 12 списаних філіальних світчів у `Unreachable`',
          causes: ['Списане залізо фізично зняли, проте не закрили й не видалили з інвентарю контролера.'],
          resolution: ['Звірте акт списання / NetBox `Decommissioned`, заархівуйте JSON-запис для аудиту і безпечно видаліть мертві записи.']
        },
        {
          symptom: 'Два різних комутатори показують ідентичний серійник `FOC9999DUPL`',
          causes: ['Один із записів тримає старий стек, чий другий юніт переставили в інший корпус чи лабораторію без Resync батьківського стека.'],
          resolution: ['Перевірте живий `show inventory` на обох IP, зробіть Resync батьківського стека і приберіть осиротілий дублікат.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому в Catalyst Center виникають дублікати пристроїв чи серійників після заміни заліза або IP?',
          a: 'B1-B2: Ручна заміна залишає старий запис у базі, поки Discovery додає новий. Senior: Заміна без штатного RMA чи Re-IP workflow залишає старий UUID у стані Unreachable, а Discovery реєструє новий UUID під тією ж назвою або дублює серійники.',
          difficulty: 'Senior'
        },
        {
          q: 'Яку операційну перевагу дає керований Device Replacement (RMA) проти заливання через USB-консоль?',
          a: 'Автоматично накочує Golden Image, відновлює точний конфіг, узгоджує обліковий запис NAD у Cisco ISE та зберігає безперервну історію KPI Device 360 без утворення дублікатів.',
          difficulty: 'Senior'
        },
        {
          q: 'Як застарілі записи непомітно викривляють звіти відповідності ПЗ по підприємству?',
          a: 'Давно вимкнені або списані світчі тримають старі версії IOS у базі, штучно занижуючи відсоток комплаєнсу і засмічуючи черги SWIM.',
          difficulty: 'Senior'
        },
        {
          q: 'Які апаратні дані окрім хоста/IP варто витягати Python-колектором для 50 сайтів?',
          a: 'Усі серійники членів стека, модулі `C9300-NM-*`, моделі й оптичний DOM SFP+/SFP28, стан резервування PSU (`OK` vs одинарне живлення) та `collectionStatus`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Виявлення дублікатів IP/серійників і застарілих вузлів у парку',
        objectives: ['Запустити `audit_inventory_hygiene()` на синтетичному JSON', 'Сформулювати чеклист підтвердження мертвого UUID до видалення'],
        steps: [
          'Проженіть `audit_inventory_hygiene()` над синтетичним набором пристроїв.',
          'Підтвердьте знаходження дублікату Mgmt IP (`10.240.0.10`), RMA-серійника (`FOC9999DUPL`) та `lastSyncHoursAgo > 24`.',
          'Опишіть безпечний регламент підтвердження перед будь-яким видаленням.'
        ]
      }
    },
    {
      title: 'Higiena inwentarza: porty, optyka/PSU, duplikaty S/N i IP, stare wpisy oraz RMA',
      designBrief:
        'Utrzymuj czystość inwentarza 4 000 urządzeń przez wykrywanie duplikatów S/N po RMA, kolizji Mgmt IP, luk DOM optyki, awarii zasilaczy PSU oraz ryzyk End-of-Sale.',
      overview:
        'Nawet sprawne klastry 50 zakładów obrastają bałaganem: ręczne wymiany RMA zostawiają **zduplikowane numery seryjne lub nazwy**, pomyłki adresacji tworzą **konflikty Management IP**, a wyłączony sprzęt wisi jako `Unreachable` psując wskaźniki zgodności. Systematyczna higiena rozdziela **detekcję**, **weryfikację na żywo** oraz **kontrolowany RMA/czyszczenie**.',
      keyConcepts: [
        {
          term: 'Duplikaty po wymianie sprzętu lub zmianie IP',
          detail: 'Gdy przełącznik wymieniono ręcznie (nowy S/N, to samo IP) lub zmieniono IP bez **Device Replacement (RMA workflow)**, Discovery potrafi stworzyć DRUGI osierocony rekord UUID, zostawiając stary jako `Unreachable`.'
        },
        {
          term: 'Zalety prowadzonego procesu RMA w Catalyst Center',
          detail: 'Zautomatyzowany RMA przenosi historyczne trendy KPI, lokalizację, obraz Golden Image, konfigurację CLI, licencje i aktualizację wpisu NAD/certyfikatu ISE czysto na nowy numer seryjny!'
        },
        {
          term: 'Inwentarz podzespołów (moduły, PSU i transceivery)',
          detail: 'Odczytuje `C9300-NM-8X`, wkładki SFP+/SFP28 oraz stan zasilaczy (`PWR-C1-1100WAC-P`) — kluczowe dla planowania zapasów magazynowych i kontroli redundancji zasilania przed SWIM.'
        }
      ],
      architectureDetails: [
        'Dlaczego nie kasować duplikatów pochopnie: sprawdź, który UUID ma świeższy `lastUpdated` i `collectionStatus=Managed`, oraz zweryfikuj S/N komendą `show inventory` PRZED usunięciem wpisu widma!',
        'Śledź daty End-of-Software (`EoSW`) i Last Day of Support (`LDOS`) łącząc `platformId` i `softwareVersion`, aby wyprzedzać budżetowo wymiany starych modeli `C2960X`.',
        'Warunek i ryzyko: skasowanie aktywnego UUID zrywa powiązania ISE NAD i kasuje historię Assurance — usuwaj wyłącznie zweryfikowane martwe obiekty `Unreachable`.',
        'Deterministyczne wycofanie: zrzuć pełny JSON obiektu (`deviceId`, `serialNumber`, `managementIpAddress`, `siteId`) przed każdą operacją usunięcia.'
      ],
      cliTitles: [
        'Wykrywacz duplikatów IP, S/N oraz nieświeżych rekordów (audyt Python offline)',
        'Polecenia kontroli optyki, modułów i redundancji PSU przed SWIM (IOS-XE)'
      ],
      expected:
        'Simulated evidence: audyt higieny floty wyłapuje nieaktywne duplikaty RMA, zduplikowane adresy zarządzania i anomalie optyczne DOM przed eksportem do SmartNet/CMDB.',
      comparisonTable: {
        title: 'Ręczna podmiana z konsoli vs proces RMA Catalyst Center',
        headers: ['Etap operacji', 'Ręczna wymiana z konsoli', 'Proces RMA w Catalyst Center'],
        rows: [
          ['**Konfiguracja i certyfikaty**', 'Ręczne wgrywanie TFTP/USB; ryzyko starych kluczy', 'Odtwarza zarchiwizowaną konfigurację i certyfikaty'],
          ['**Obraz IOS-XE**', 'Ręczne rozpakowanie z USB/TFTP', 'Automatyczne wgranie Golden Image przez PnP/RMA'],
          ['**Spójność inwentarza i KPI**', 'Ryzyko duplikatu UUID i utraty historii', 'Zachowuje telemetrię i bezszwowo podmienia S/N'],
          ['**Rekord NAD w ISE**', 'Ręczne czyszczenie często pomijane', 'Automatycznie aktualizuje metadane NAD przez ERS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Raport zgodności stoi na 94%, ponieważ 12 zezłomowanych przełączników widnieje jako `Unreachable`',
          causes: ['Wycofany sprzęt został fizycznie odłączony w oddziale, lecz nigdy nie usunięto go w inwentarzu Catalyst Center.'],
          resolution: ['Potwierdź bilet wycofania / status `Decommissioned` w NetBox, zarchiwizuj JSON dla audytu i usuń zbędne wpisy.']
        },
        {
          symptom: 'Dwa przełączniki zgłaszają identyczny numer seryjny `FOC9999DUPL` w raporcie API',
          causes: ['Stary rekord stosu zatrzymał jednostkę #2 przeniesioną później do innego urządzenia lub laboratorium bez Resync stosu macierzystego.'],
          resolution: ['Sprawdź żywy `show inventory` na obu IP, uruchom Resync na starszym stosie i usuń osierocony duplikat.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego po wymianie sprzętu lub zmianie IP w Catalyst Center pojawiają się duplikaty rekordów albo numerów seryjnych?',
          a: 'B1-B2: Ręczna wymiana zostawia stary wpis, a Discovery dodaje obok nowy. Senior: Podmiana bez procedury RMA czy Re-IP zostawia pierwotny UUID w stanie Unreachable, podczas gdy Discovery zakłada świeży obiekt, generując powielone nazwy lub osierocone numery S/N.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaką przewagę daje wbudowane narzędzie Device Replacement (RMA) nad ręcznym kopiowaniem przez kabel konsolowy?',
          a: 'Automatyzuje wgranie Golden Image, przywraca zarchiwizowaną konfigurację, uzgadnia zaufanie NAD w Cisco ISE i przenosi historyczne KPI Device 360 bez tworzenia duplikatu UUID.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak nieaktywne lub wycofane rekordy zniekształcają wskaźniki zgodności oprogramowania?',
          a: 'Dawno wyłączone urządzenia trzymają zamrożone stare wersje IOS, fałszywie zaniżając procent zgodności regionu oraz zaśmiecając listy SWIM.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie parametry sprzętowe poza nazwą/IP powinien zbierać kolektor Pythona dla 50 zakładów?',
          a: 'Rozbite numery seryjne stosów, moduły `C9300-NM-*`, modele i parametry DOM wkładek SFP+/SFP28, status zasilaczy PSU (`OK` vs brak redundancji) oraz `collectionStatus`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wykrywanie duplikatów IP/S/N i nieaktualnych węzłów we flocie',
        objectives: ['Uruchom `audit_inventory_hygiene()` na syntetycznych danych', 'Zdefiniuj bezpieczną weryfikację przed usunięciem starego UUID'],
        steps: [
          'Przetestuj `audit_inventory_hygiene()` na syntetycznym inwentarzu.',
          'Potwierdź wykrycie duplikatu IP (`10.240.0.10`), duplikatu RMA (`FOC9999DUPL`) i `lastSyncHoursAgo > 24`.',
          'Napisz bezpieczną procedurę weryfikacji rozróżniającą martwy UUID widmo od żywego sprzętu.'
        ]
      }
    }
  );

  // =========================================================================
  // 16. catc-credentials-controllability-lifecycle-governance
  // =========================================================================
  regTopic(
    'cisco',
    'catc-credentials-controllability-lifecycle-governance',
    {
      title: 'Управління обліковими даними, сервісні акаунти, життєвий цикл і непідтримувані платформи',
      designBrief:
        'Проводити планову ротацію CLI/SNMP/HTTP-ключів на 4 000 пристроях без масових блокувань колекції, формалізувавши облік EoL та непідтримуваних пристроїв.',
      overview:
        'Catalyst Center зберігає **Device Credentials** (SSH/Enable, SNMPv3/v2c, HTTP/NETCONF). Неузгоджена ротація паролів миттєво паралізує інвентаризацію всього підприємства. Водночас поєднання старих світчів (`C2960X`), OT-апаратури та сучасних Catalyst 9000 вимагає чіткого **Lifecycle & RBAC Governance**.',
      keyConcepts: [
        {
          term: 'Глобальні та сайт-рівневі сервісні облікові записи',
          detail: 'Використовуйте виключно сервісні акаунти (`svc-catc-cli` через TACACS+, унікальний SNMPv3 `AuthPriv` SHA-256/AES-128) — НІКОЛИ особисті AD-акаунти інженерів!'
        },
        {
          term: 'Безперервна ротація без блокування (Dual-Overlap)',
          detail: 'Етапи: (1) тимчасово дозволити старий + новий ключі на мережі/TACACS+; (2) перемкнути Catalyst Center на новий ключ і перевірити 1-світчевий Canary Sync; (3) видалити старий ключ після 100% `Managed`.'
        },
        {
          term: 'Реєстр життєвого циклу непідтримуваних платформ',
          detail: 'Чітко маркуйте `Active`, `EoSW-ActionRequired`, `LDOS-Planned` і `Unsupported-MonitorOnly` за Compatibility Matrix.'
        }
      ],
      architectureDetails: [
        'RBAC у GUI та API: розмежовуйте обовʼязки (`Super-Admin-Role` суворо break-glass, `Network-Admin-Role` по сайтах, `Observer-Role` read-only для NOC і Python-колекторів).',
        'Передумова та ризик: перезапис активного Global CLI/SNMPv3 пароля без подвійного перекриття на TACACS+ та світчах викликає миттєві збої й блокування облікового запису.',
        'Детермінований відкат: тримайте локальний break-glass у Vault/CyberArk та поверніть пріоритет попереднього ключа при помилці Canary `Auth Failure`.'
      ],
      cliTitles: [
        'Патерн ротації ключів із подвійним перекриттям (Zero-Lockout SOP)',
        'Матриця найменших привілеїв RBAC сервісних акаунтів Catalyst Center'
      ],
      expected:
        'Simulated evidence: поетапна ротація AAA/TACACS+ і SNMPv3 доводить безперебійне оновлення `Manage -> Credentials` у Catalyst Center без блокування VTY на `C9200`/`C9300`.',
      comparisonTable: {
        title: 'Помилки врядування доступом та корпоративні контролі',
        headers: ['Зона ризику', 'Антипатерн', 'Корпоративний стандарт'],
        rows: [
          ['**Сервісні акаунти**', 'Особистий AD-акаунт інженера в Discovery/API', 'Виділені `svc-catc-*` із TACACS+ найменших привілеїв'],
          ['**Ротація паролів**', 'Прямий перезапис SNMPv3 на 2 000 світчах', 'Додати v2 -> Canary -> Глобальний перехід -> прибрати v1'],
          ['**API-токени**', '`Super-Admin-Role` у кожному cron-скрипті Python', '`Observer-Role` для колекторів; окрема роль для SWIM'],
          ['**EoL / Старе залізо**', 'Залишати `C2960X` як вічні збої комплаєнсу', 'Офіційний реєстр Lifecycle + звірка з Compatibility Matrix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Усі 40 світчів на заводі EMEA одночасно стали `Partial Collection Failure` о 09:00 UTC',
          causes: ['Протермінувався чи змінився особистий AD-пароль інженера, вписаний у Discovery, або SNMPv3 змінили до оновлення світчів.'],
          resolution: ['Замініть особисті логіни виділеним сервісним акаунтом через TACACS+, перевірте 1 світч і зробіть Resync сайту.']
        },
        {
          symptom: 'Python-скрипт отримує HTTP `403 Forbidden` на `Command Runner`, хоча `/network-device` працює',
          causes: ['Токен належить `Observer-Role` (лише читання GET), яка блокує `POST` виконання команд.'],
          resolution: ['Залиште збирач інвентарю на `Observer-Role`, а діагностичний Command Runner перенесіть на виділену роль із вузьким переліком безпечних `show` команд.']
        }
      ],
      interviewQA: [
        {
          q: 'Чому ніколи не можна привʼязувати Discovery чи REST-колектори Catalyst Center до особистого AD-акаунта інженера?',
          a: 'B1-B2: Коли людина змінює пароль або звільняється, тисячі пристроїв одразу втрачають синхронізацію. Senior: Людські паролі протерміновуються, MFA ламає неінтерактивні токени, а аудит слідів розмивається. Потрібні виключно сервісні акаунти у Vault.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть безпечну ротацію SNMPv3 на 2 000 комутаторах без втрати синхронізації.',
          a: 'Додайте нового користувача `catc-svc-v2` шаблоном, зберігаючи `v1`; зареєструйте `v2` у Catalyst Center; протестуйте Canary-сайт; переведіть парк; видаліть `v1` після 24 год без помилок.',
          difficulty: 'Principal'
        },
        {
          q: 'Як розмежувати ролі RBAC між NOC, Python-колекторами CMDB та операторами SWIM?',
          a: '`Observer-Role` суворо для читання CMDB/NetBox (`GET`), локальний `Network-Admin` за сайтами для операторів, і `Super-Admin-Role` лише через PAM break-glass.',
          difficulty: 'Senior'
        },
        {
          q: 'Як коректно обслуговувати старі Catalyst 2960-X чи сторонні OT-світчі поруч із сучасним парком?',
          a: 'Перевірити підтримку в Compatibility Matrix; перевести підтримувані EoSW-моделі у формальний план заміни, а непідтримувані сторонні OT позначити як `Unmanaged`/зовнішні без фальшивих штрафів.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План RBAC найменших привілеїв та безперебійної ротації ключів',
        objectives: ['Розділити `api-cmdb-ro`, `api-swim-ops` і `breakglass`', 'Скласти 3-фазовий сценарій `v1+v2 -> Canary -> чистка v1` для SNMPv3'],
        steps: [
          'Окресліть права ролей RBAC для збирача, оператора SWIM та break-glass.',
          'Запишіть 3-крокову ротацію SNMPv3 без блокування сесій.',
          'Звірте обмеження старого заліза з матрицею сумісності.'
        ]
      }
    },
    {
      title: 'Zarządzanie poświadczeniami, konta serwisowe, cykl życia i platformy niewspierane',
      designBrief:
        'Przeprowadzaj rotację poświadczeń CLI/SNMP/HTTP na 4 000 urządzeniach bez masowych blokad kolekcji, prowadząc sformalizowaną ewidencję EoL i sprzętu niewspieranego.',
      overview:
        'Catalyst Center przechowuje **Device Credentials** (SSH/Enable, SNMPv3/v2c, HTTP/NETCONF). Nieskoordynowana zmiana haseł natychmiast blokuje zbiórkę w całym przedsiębiorstwie. Z kolei łączenie starszych modeli (`C2960X`), przełączników OT i Catalyst 9000 wymaga rygorystycznego **Lifecycle & RBAC Governance**.',
      keyConcepts: [
        {
          term: 'Zakres globalny i lokalny kont serwisowych',
          detail: 'Stosuj dedykowane konta serwisowe (`svc-catc-cli` przez TACACS+, unikalny SNMPv3 `AuthPriv` SHA-256/AES-128) — NIGDY prywatnych kont AD inżynierów!'
        },
        {
          term: 'Rotacja bez blokady dostępu (Dual-Overlap)',
          detail: 'Sekwencja: (1) przejściowo dopuść stare ORAZ nowe klucze na sieci i w TACACS+; (2) włącz nowe poświadczenia w Catalyst Center na 1 przełączniku Canary; (3) usuń stare klucze dopiero po 100% statusie `Managed`.'
        },
        {
          term: 'Klasyfikacja cyklu życia nieobsługiwanego sprzętu',
          detail: 'Oznaczaj jawnie stany `Active`, `EoSW-ActionRequired`, `LDOS-Planned` oraz `Unsupported-MonitorOnly` wg Compatibility Matrix.'
        }
      ],
      architectureDetails: [
        'RBAC w GUI i API: egzekwuj rozdział ról (`Super-Admin-Role` wyłącznie awaryjnie, `Network-Admin-Role` przypisany do obszarów, `Observer-Role` tylko do odczytu dla NOC i kolektorów Pythona).',
        'Warunek i ryzyko: bezpośrednie nadpisanie używanych poświadczeń Global CLI/SNMPv3 bez okresu przejściowego po stronie TACACS+/przełączników natychmiast blokuje kolekcję.',
        'Deterministyczne wycofanie: trzymaj awaryjne konta lokalne w PAM/CyberArk i przywróć priorytet starego wpisu w Catalyst Center, jeśli test Canary zgłosi `Auth Failure`.'
      ],
      cliTitles: [
        'Wzorzec rotacji poświadczeń na zakładkę (Zero-Lockout SOP)',
        'Macierz najmniejszych uprawnień RBAC kont serwisowych Catalyst Center'
      ],
      expected:
        'Simulated evidence: etapowa rotacja AAA/TACACS+ oraz SNMPv3 potwierdza płynne przełączenie `Manage -> Credentials` bez blokowania linii VTY na `C9200`/`C9300`.',
      comparisonTable: {
        title: 'Pułapki zarządzania dostępem i wymagane mechanizmy kontroli',
        headers: ['Obszar ryzyka', 'Antywzorzec', 'Standard korporacyjny'],
        rows: [
          ['**Konta serwisowe**', 'Prywatne konto AD inżyniera w Discovery/API', 'Dedykowane `svc-catc-*` z TACACS+ o minimalnych prawach'],
          ['**Rotacja haseł**', 'Bezpośrednie nadpisanie SNMPv3 na 2 000 urządzeń', 'Dodaj v2 -> Canary -> Przełącz globalnie -> Usuń v1'],
          ['**Dostęp tokenów API**', 'Dawanie `Super-Admin-Role` każdemu zadaniu Python', '`Observer-Role` dla odczytu; wydzielona rola dla SWIM'],
          ['**Sprzęt EoL / starszy**', 'Pozostawianie `C2960X` jako stałych błędów zgodności', 'Jawny rejestr Lifecycle + weryfikacja w Compatibility Matrix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wszystkie 40 przełączników w fabryce EMEA przeszło jednocześnie w `Partial Collection Failure` o 09:00 UTC',
          causes: ['Wygasło prywatne hasło AD inżyniera zapisane w Discovery lub zmieniono klucz SNMPv3 przed zaktualizowaniem przełączników.'],
          resolution: ['Podmień prywatne poświadczenia kontem serwisowym ze skarbca przez TACACS+, sprawdź 1 przełącznik i uruchom Resync.']
        },
        {
          symptom: 'Skrypt Python zwraca HTTP `403 Forbidden` przy wywołaniu `Command Runner`, choć `/network-device` działa',
          causes: ['Konto używa roli `Observer-Role` (wyłącznie GET), która zabrania wywołań `POST` na przełącznikach.'],
          resolution: ['Zostaw kolektor inwentarza na `Observer-Role`, a diagnostykę Command Runner przenieś na dedykowaną rolę z wąską listą bezpiecznych komend `show`.']
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego NIGDY nie wolno wiązać poświadczeń Discovery ani kolektorów REST z osobistym kontem AD inżyniera?',
          a: 'B1-B2: Zmiana hasła lub odejście pracownika natychmiast psuje synchronizację tysięcy urządzeń. Senior: Hasła użytkowników wygasają, MFA przerywa automaty, a ślad audytowy staje się niejasny. Należy stosować wyłącznie konta serwisowe w skarbcu PAM z TACACS+.',
          difficulty: 'Senior'
        },
        {
          q: 'Opisz bezpieczną kolejność rotacji SNMPv3 na 2 000 przełączników zarządzanych przez Catalyst Center.',
          a: 'Wdróż drugiego użytkownika `catc-svc-v2` szablonem przy utrzymaniu `v1`; dopisz `v2` w Catalyst Center; przetestuj w lokalizacji Canary; przełącz pozostałe; usuń `v1` po 24h czystej pracy.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak podzielić role RBAC między podgląd NOC, kolektory Python CMDB oraz operatorów SWIM?',
          a: '`Observer-Role` wyłącznie dla skryptów odczytowych CMDB/NetBox (`GET`), regionalnie zawężony `Network-Admin` dla operatorów oraz `Super-Admin-Role` pod kontrolą break-glass w PAM.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak postępować ze starszymi Catalyst 2960-X lub przełącznikami OT firm trzecich wykrytymi w sieci?',
          a: 'Sprawdź granice wsparcia w Compatibility Matrix; objęte EoSW ujmij w formalnym planie wymiany, a nieobsługiwany sprzęt OT oznacz jako `Unmanaged`/zewnętrzny bez sztucznych alarmów.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Projekt RBAC najmniejszych uprawnień i bezpiecznej rotacji haseł',
        objectives: ['Rozdziel role `api-cmdb-ro`, `api-swim-ops` i `breakglass`', 'Rozpisz 3-etapową rotację `v1+v2 -> Canary -> usunięcie v1` dla SNMPv3'],
        steps: [
          'Zdefiniuj osobne uprawnienia RBAC dla kolektora, operatora SWIM oraz konta awaryjnego.',
          'Udokumentuj 3-fazową procedurę rotacji SNMPv3 chroniącą przed utratą kolekcji.',
          'Zweryfikuj ograniczenia starszych platform w matrycy zgodności.'
        ]
      }
    }
  );
})();
