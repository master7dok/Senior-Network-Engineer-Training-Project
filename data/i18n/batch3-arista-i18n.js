// Localized Batch 3 additions for Arista Networks Mastery (+30 Topics: 30 -> 60)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, EOS syntax, YAML/JSON/Jinja2/Python snippets, protocol names, and acronyms remain strictly in English.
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

  ensureVendor('uk', 'arista');
  ensureVendor('pl', 'arista');

  const regCat = (id, ukCat, plCat) => {
    ensureVendor('uk', 'arista').categories[id] = ukCat;
    ensureVendor('pl', 'arista').categories[id] = plCat;
  };

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'arista').subcategories[id] = ukSub;
    ensureVendor('pl', 'arista').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'arista').topics[id] = ukTopic;
    ensureVendor('pl', 'arista').topics[id] = plTopic;
  };

  // =========================================================================
  // CATEGORY (1)
  // =========================================================================
  regCat(
    'arista-ai-highperf-dc',
    {
      name: 'Високопродуктивні фабрики, AI-мережі та еталонна архітектура ЦОД',
      summary: 'Порівняння cut-through буферів StrataXGS і глибоких буферів VOQ у Jericho, видимість мікросплесків LANZ, RoCEv2 PFC/ECN/DCQCN, AI Clos із DLB та Rail-Optimized топологією, оптика 400G/800G OSFP/FEC та повний еталонний проєкт ЦОД 2-Spine/4-Leaf/2-Border.'
    },
    {
      name: 'Sieci wysokiej wydajności, klastry AI i wzorzec architektury DC',
      summary: 'Porównanie buforów cut-through StrataXGS z głębokimi buforami VOQ w Jericho, analiza mikrowybuchów LANZ, RoCEv2 PFC/ECN/DCQCN, AI Clos z DLB i topologią Rail-Optimized, optyka 400G/800G OSFP/FEC oraz pełny projekt referencyjny DC 2-Spine/4-Leaf/2-Border.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (8)
  // =========================================================================
  regSub(
    'arista-eos-ops-hardware-lifecycle',
    {
      name: 'EOS ProcMgr, CoPP, Rollback/SSU та апаратна діагностика',
      summary: 'Життєвий цикл агентів через ProcMgr і Linux namespaces, захист площини керування CoPP, оновлення через configure replace/SSU та діагностика TCAM, живлення й DOM.'
    },
    {
      name: 'EOS ProcMgr, CoPP, Rollback/SSU i diagnostyka sprzętowa',
      summary: 'Cykl życia agentów w ProcMgr i przestrzeniach nazw Linux, ochrona płaszczyzny sterowania CoPP, aktualizacje configure replace/SSU oraz diagnostyka TCAM, zasilania i DOM.'
    }
  );

  regSub(
    'arista-mlag-resilience-operations',
    {
      name: 'Домени відмов MLAG, оновлення та міжувендорне порівняння',
      summary: 'Ізоляція Peer-Link через trunk group, reload-delay та orphan-порти, відновлення після split-brain dual-primary, оновлення через SSU/Maintenance Mode і порівняння MLAG vs vPC vs VSX.'
    },
    {
      name: 'Domeny awarii MLAG, aktualizacje i porównanie międzyplatformowe',
      summary: 'Izolacja Peer-Link przez trunk group, reload-delay i porty orphan, odzyskiwanie po split-brain dual-primary, aktualizacje przez SSU/Maintenance Mode oraz porównanie MLAG vs vPC vs VSX.'
    }
  );

  regSub(
    'arista-underlay-routing-scale',
    {
      name: 'Маршрутизація Underlay фабрики, політики BGP, BFD і діагностика FIB',
      summary: 'Компроміси OSPF проти eBGP в underlay, peer-group і порядок політик BGP, апаратний BFD/ECMP resilient hashing та пошук несправностей у RIB/FIB/ASIC.'
    },
    {
      name: 'Routing Underlay, polityki BGP, BFD i diagnostyka FIB',
      summary: 'Kompromisy OSPF vs eBGP w warstwie underlay, peer-group i kolejność polityk BGP, sprzętowy BFD/ECMP resilient hashing oraz diagnostyka RIB/FIB/ASIC.'
    }
  );

  regSub(
    'arista-evpn-overlay-border-dci',
    {
      name: 'Накладені мережі EVPN-VXLAN, Anycast/ESI-LAG, Border Leaf і DCI',
      summary: 'Проєктування VTEP/L2VNI/L3VNI/RD/RT, маршрути Type-2/3/5 та ARP suppression, мультихомінг MLAG проти ESI-LAG, витік VRF на Border Leaf, планування MTU для DCI і глибокий траблшутинг.'
    },
    {
      name: 'Nakładki EVPN-VXLAN, Anycast/ESI-LAG, Border Leaf i DCI',
      summary: 'Projektowanie VTEP/L2VNI/L3VNI/RD/RT, trasy Type-2/3/5 i ARP suppression, multihoming MLAG vs ESI-LAG, wyciek VRF na Border Leaf, planowanie MTU dla DCI i głęboka diagnostyka pakietów.'
    }
  );

  regSub(
    'arista-cvp-fleet-automation',
    {
      name: 'Кластер CloudVision, Studios проти Configlets, відповідність та API',
      summary: 'Порівняння 3-вузлового CVP і CVaaS, декларативні Studios проти Configlets, контроль відповідності/дрейфу, заміна ZTP RMA та автоматизація через gRPC/REST API.'
    },
    {
      name: 'Klaster CloudVision, Studios vs Configlets, zgodność i API',
      summary: 'Architektura 3-węzłowego klastra CVP vs CVaaS, deklaratywne Studios vs Configlets, kontrola zgodności/dryfu, wymiana ZTP RMA oraz automatyzacja gRPC/REST API.'
    }
  );

  regSub(
    'arista-avd-anta-containerlab-iac',
    {
      name: 'Arista AVD, PyAVD, ANTA GitOps і цифровий двійник Containerlab',
      summary: 'Структуроване моделювання group_vars в AVD/PyAVD, ворота валідації Jinja2 + ANTA у CI/CD та автономна емуляція в Containerlab + cEOS-lab.'
    },
    {
      name: 'Arista AVD, PyAVD, ANTA GitOps i cyfrowy bliźniak Containerlab',
      summary: 'Strukturalne modelowanie group_vars w AVD/PyAVD, bramki walidacyjne Jinja2 + ANTA w CI/CD oraz emulacja offline w Containerlab + cEOS-lab.'
    }
  );

  regSub(
    'arista-ai-buffers-rocev2-optics',
    {
      name: 'Кремнієві буфери, LANZ, Lossless RDMA, AI Clos та оптика 400G/800G',
      summary: 'Архітектури апаратних буферів, телеметрія мікросплесків LANZ, інженерія безвтратного RoCEv2, AI-кластери з DLB/packet-spraying і високошвидкісна оптика RS-FEC.'
    },
    {
      name: 'Bufory krzemowe, LANZ, Lossless RDMA, AI Clos i optyka 400G/800G',
      summary: 'Architektury buforów sprzętowych, telemetria mikrowybuchów LANZ, inżynieria bezstratnego RoCEv2, klastry AI z DLB/packet-spraying i szybka optyka RS-FEC.'
    }
  );

  regSub(
    'arista-dc-reference-architecture',
    {
      name: 'Еталонний проєкт архітектури корпоративного ЦОД',
      summary: 'Наскрізна еталонна архітектура корпоративного ЦОД EVPN-VXLAN (2 Spine, 4 Leaf, 2 Border Leaf) зі схемою адресації, VNI/RD/RT, сценаріями відмов і верифікацією.'
    },
    {
      name: 'Wzorcowy projekt architektury korporacyjnego Data Center',
      summary: 'Kompleksowa architektura referencyjna DC EVPN-VXLAN (2 Spine, 4 Leaf, 2 Border Leaf) ze schematem adresacji, VNI/RD/RT, scenariuszami awarii i weryfikacją.'
    }
  );

  // =========================================================================
  // TOPIC 1: arista-procmgr-linux-copp
  // =========================================================================
  regTopic(
    'arista-procmgr-linux-copp',
    {
      title: 'Агенти EOS ProcMgr, Linux Namespaces (netns) та CoPP-діагностика площини керування',
      designBrief: 'Ізолюйте поведінку користувацьких агентів EOS під керуванням ProcMgr, виконуйте VRF-орієнтовану діагностику ядра Linux через ip netns і захищайте площину керування EOS полісерами CoPP та лічильниками черг.',
      overview: 'Arista EOS працює як немодифікована екосистема простору користувача Linux під керуванням **ProcMgr** (`ProcMgr-master`), який контролює кожен демон — від `Bgp`, `Ospf`, `Mlag` та апаратних агентів `Sand`/`Strata` до `TerminAttr` і `Snmp`. Оскільки кожен EOS VRF прив’язаний безпосередньо до виділеного Linux network namespace (`ns-<VRF>`), інженери можуть перевіряти сокети, маршрути та пакети на рівні ядра, покладаючись на **Control Plane Policing (`copp-system-policy`)** для захисту CPU на шляху PCIe punt від штормів ARP, TTL=1, glean чи керуючого трафіку.',
      keyConcepts: [
        {
          term: 'Життєвий цикл агентів ProcMgr і збереження стану в Sysdb',
          detail: '`ProcMgr` запускає, відстежує та перезапускає окремі агенти простору користувача EOS у разі збою, записуючи перезапуски й core dumps (`/var/core`). Оскільки операційний стан зберігається в Sysdb, перезапуск нефорвардингового демона (наприклад, `Snmp` або `Httpd`) не перериває апаратну комутацію в ASIC; водночас падіння SDK-агента ASIC (`Sand`/`Strata`/`Fap`) впливає на програмування апаратної таблиці.'
        },
        {
          term: 'EOS VRF як мережеві простори імен Linux (`ns-<VRF>`)',
          detail: 'Базовий VRF відповідає глобальному простору `default`, тоді як `vrf MGMT` відображається в `ns-MGMT`, а `vrf TENANT-A` — у `ns-TENANT-A`. Виконання `sudo ip netns exec ns-MGMT ss -tulnp` або `tcpdump` показує точні прив’язки сокетів ядра і пакети площини керування у відповідному VRF.'
        },
        {
          term: 'Обов’язковий Control Plane Policing (`copp-system-policy`)',
          detail: 'EOS застосовує вбудовану базову політику лише для читання `copp-system-policy` (охоплює черги BGP, OSPF/IS-IS, LACP, ARP, ICMP, TTL-expired та glean/unknown-dest), спрямовуючи перехоплені кадри у виділені апаратні черги CPU із шейперами/полісерами. Там, де апаратна платформа підтримує налаштування CoPP, політику можна клонувати й адаптувати через `control-plane -> service-policy input <custom-policy>`.'
        },
        {
          term: 'Шлях PCIe Punt та насичення черг CPU',
          detail: 'Апаратні комутатори пересилають транзитний трафік у конвеєрах ASIC на мультитерабітній швидкості, тоді як канал до CPU зазвичай має 1–10 Gbps і обмежений апаратними чергами CoPP. Аналіз `show cpu counters queue` відокремлює безпечно обмежені шторми (наприклад, `RxQueue-ARP`, що відкидає флуд) від реального голодування CPU, яке б’є по BGP чи LACP.'
        }
      ],
      architectureDetails: [
        'Платформна застосовність і ліміти: відображення черг `copp-system-policy` та допустимі діапазони швидкостей відрізняються між Broadcom StrataXGS (`7050X3`/`7060X`), Jericho (`7280R3`/`7500R3`) і віртуальними `cEOS-lab`/`vEOS`. Завжди перевіряйте апаратні можливості через `show policy-map type control-plane` та `show cpu counters queue` перед зміною смуги чи шейпера CoPP.',
        'Передумови та попередження про операційні ризики: ніколи не знімайте й не вимикайте CoPP (`no service-policy input`) на продуктивних комутаторах і не піднімайте наосліп полісери glean/TTL-expiry — це дає змогу скануванню немаршрутизованих IP або петлі пересилання заморити процеси `Bgp`, `Bfd` і `Mlag` keepalive та заблокувати SSH-керування. Ніколи не запускайте `agent <name> terminate` на активних процесах пересилання/SDK (`Strata`, `Sand`, `Fap`, `Rib`, `Bgp`) поза затвердженим вікном обслуговування.',
        'Детермінована процедура відкату: зафіксуйте базові знімки `show policy-map type control-plane`, `show cpu counters queue` та `show processes top once`. Якщо застосування кастомної політики `control-plane` усередині `configure session` викликає аномалію маршрутизації чи CPU, дочекайтеся завершення `commit timer` або негайно виконайте `configure session <name> abort` / поверніть `service-policy input copp-system-policy`.'
      ],
      expected: 'Simulated evidence: `show cpu counters queue` виявляє зростання `DropPkts: 482,910` у `copp-system-ip-options` або `copp-system-l3-glean` під час сканування периметра, тоді як `copp-system-bgp` і `copp-system-lacp` утримують `DropPkts: 0`; команда `ip netns list` відображає `ns-MGMT` і `ns-TENANT_PROD` відповідно до налаштованих EOS VRF.',
      labExercise: {
        title: 'Аудит процесів ProcMgr, відображення VRF у Namespace та інспекція черг CoPP',
        objectives: [
          'Дослідити багатоагентні процеси `ProcMgr` та розташування журналів `/var/log/agents/`.',
          'Перевірити ізоляцію VRF у Linux `netns` між `MGMT` і клієнтським VRF.',
          'Провести аудит стандартних класів `copp-system-policy` і лічильників `show cpu counters queue`.'
        ],
        steps: [
          'Створіть `vrf instance LAB-VRF` із `Loopback99` (`10.99.99.1/32` у `LAB-VRF`) і перевірте `show vrf`.',
          'Перейдіть у `bash` і виконайте `ip netns list` та `sudo ip netns exec ns-LAB-VRF ip addr show`, щоб довести ізоляцію в ядрі.',
          'Перегляньте `show policy-map type control-plane` і `show cpu counters queue`, зафіксувавши класи, що захищають `Bgp`, `Mlag` та `Arp`.',
          'Видаліть `vrf instance LAB-VRF` і переконайтеся, що `ns-LAB-VRF` зник із `ip netns list`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Навантаження CPU комутатора підскакує до 85%+ (високе споживання `Bgp` / `ProcMgr`) і SSH гальмує, попри завантаження портів нижче 15%',
          causes: [
            'Сканування невиділеної підмережі або петля маршрутизації викликає безперервний punt пакетів L3 glean (`resolve`) чи TTL=1 з ASIC у Linux CPU.',
            'Надто м’який ліміт кастомної політики CoPP дозволяє некритичним класам винятків наситити потоки CPU, або агресивний скрипт опитування перевантажує eAPI/SNMP.'
          ],
          resolution: [
            'Виконайте `show processes top once` і `show cpu counters queue` для визначення точного процесу й класу CoPP.',
            'Запустіть обмежений збір `bash sudo tcpdump -nni cpu0 -c 50` або перевірте `show hardware counter drop` для пошуку джерел IP/інтерфейсів.',
            'Додайте апаратний ACL або сумарний null-маршрут (`ip route <unallocated-cidr> Null0`), щоб ASIC відкидав сканування в залізі, та за потреби відновіть `copp-system-policy`.'
          ]
        },
        {
          symptom: '`ping` або `curl` із оболонки EOS `bash` не досягає колектора керування, хоча в EOS CLI `ping vrf MGMT <ip>` працює справно',
          causes: [
            'Інженер запустив команди Linux у просторі `default` замість перемикання в мережевий простір імен `ns-MGMT`.'
          ],
          resolution: [
            'Перевірте відповідність VRF до namespace командою `bash ip netns list` і виконуйте діагностику Linux у цільовому VRF через `bash sudo ip netns exec ns-MGMT <command>` (або в EOS через `routing-context vrf MGMT`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на комутаторі EOS може спостерігатися 90% CPU і втрата BGP keepalive, тоді як транзитний 100G-трафік серверів продовжує передаватися на швидкості порту?',
          a: 'Коротка відповідь: транзитні потоки залишаються виключно в апаратній площині даних ASIC, тоді як керуючий трафік і пакети винятків проходять через обмежений за швидкістю канал PCIe punt до CPU.\n\nМеханізм: в Arista EOS комутація L2/L3 виконується в апаратних таблицях StrataXGS/Jericho. Винятки (нерозв’язаний ARP/ND glean, TTL=1, IP options або неполісовані шторми керування) спрямовуються в Linux-ядро CPU. Якщо помилковий CoPP або неполісована черга винятків насичують ядра CPU, користувацькі демони `Bgp`/`Lldp`/`Cli` голодують, хоча наявні записи FIB у ASIC продовжують форвардити незачеплені потоки.\n\nТипова помилка: перевіряти утилізацію інтерфейсів (`show interfaces`) і вважати низьке завантаження лінків ознакою відсутності тиску на CPU. Завжди перевіряйте `show cpu counters queue` і `show processes top once`.',
          difficulty: 'Principal'
        },
        {
          q: 'Як EOS ізолює таблиці маршрутизації VRF всередині базового ядра Linux та як запустити `ss` чи `tcpdump` усередині конкретного VRF?',
          a: 'Коротка відповідь: EOS прив’язує кожен небазовий VRF напряму до нативного Linux network namespace із назвою `ns-<VRF_NAME>`.\n\nМеханізм і приклад: замість модифікації ядра пропрієтарним стеком EOS розміщує VRF-інтерфейси, сокети й маршрути ядра в Linux `netns`. Вхід у `bash` відкриває простір `default`, тому звичайний `ss -tulnp` не побачить сервісів у `vrf MGMT` (таких як TerminAttr або eAPI). Команди `sudo ip netns exec ns-MGMT ss -tulnp` чи `sudo ip netns exec ns-PROD tcpdump -nni vlan100` інспектують стек конкретного VRF.\n\nДодатковий нюанс: у самому EOS CLI команда `routing-context vrf <VRF>` перемикає контекст для `ping`, `traceroute`, `ssh` і `scp`.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Agenci EOS ProcMgr, przestrzenie nazw Linux (netns) i diagnostyka CoPP płaszczyzny sterowania',
      designBrief: 'Odizoluj działanie agentów EOS w przestrzeni użytkownika pod kontrolą ProcMgr, prowadź diagnostykę jądra Linux w kontekście VRF przez ip netns i chroń płaszczyznę sterowania za pomocą mechanizmów CoPP oraz liczników kolejek.',
      overview: 'Arista EOS działa jako niemodyfikowane środowisko przestrzeni użytkownika Linux nadzorowane przez **ProcMgr** (`ProcMgr-master`), który kontroluje każdy demon — od `Bgp`, `Ospf`, `Mlag` i agentów sprzętowych `Sand`/`Strata` po `TerminAttr` oraz `Snmp`. Ponieważ każdy VRF w EOS odpowiada bezpośrednio dedykowanej przestrzeni nazw sieciowych Linux (`ns-<VRF>`), inżynierowie mogą badać gniazda, trasy i pakiety na poziomie jądra, a **Control Plane Policing (`copp-system-policy`)** chroni CPU na ścieżce PCIe punt przed burzami ARP, TTL=1, glean czy ruchem sterującym.',
      keyConcepts: [
        {
          term: 'Cykl życia agentów ProcMgr i trwałość stanu w Sysdb',
          detail: '`ProcMgr` uruchamia, monitoruje i restartuje pojedyncze agenty przestrzeni użytkownika EOS po awarii, rejestrując restarty i zrzuty pamięci (`/var/core`). Ponieważ stan operacyjny rezyduje w Sysdb, restart demona nieodpowiadającego za przekazywanie ruchu (np. `Snmp` lub `Httpd`) nie przerywa pracy układu ASIC; jednak awaria agenta SDK ASIC (`Sand`/`Strata`/`Fap`) wpływa na programowanie ścieżki sprzętowej.'
        },
        {
          term: 'VRF w EOS jako przestrzenie nazw sieciowych Linux (`ns-<VRF>`)',
          detail: 'Domyślny VRF odpowiada globalnej przestrzeni `default`, natomiast `vrf MGMT` mapuje się na `ns-MGMT`, a `vrf TENANT-A` na `ns-TENANT-A`. Uruchomienie `sudo ip netns exec ns-MGMT ss -tulnp` lub `tcpdump` ujawnia dokładne powiązania gniazd jądra i ruch sterujący dla danego VRF.'
        },
        {
          term: 'Obowiązkowy Control Plane Policing (`copp-system-policy`)',
          detail: 'EOS wymusza wbudowaną politykę bazową tylko do odczytu `copp-system-policy` (obejmującą BGP, OSPF/IS-IS, LACP, ARP, ICMP, TTL-expired oraz kolejki glean/unknown-dest), kierującą pakiety punt do dedykowanych kolejek sprzętowych CPU z poliserami/shaperami. Tam, gdzie platforma sprzętowa na to pozwala, politykę można sklonować i dostroić przez `control-plane -> service-policy input <custom-policy>`.'
        },
        {
          term: 'Ścieżka PCIe Punt i nasycenie kolejek CPU',
          detail: 'Przełączniki sprzętowe kierują ruch tranzytowy w potokach ASIC z wieloterabitową przepustowością, podczas gdy łącze do CPU ma zazwyczaj 1–10 Gbps i jest ograniczane przez sprzętowe kolejki CoPP. Analiza `show cpu counters queue` oddziela kontrolowane burze (np. `RxQueue-ARP` odrzucające flood) od rzeczywistego głodzenia CPU uderzającego w BGP lub LACP.'
        }
      ],
      architectureDetails: [
        'Stosowalność platformowa i limity: mapowania kolejek `copp-system-policy` oraz dopuszczalne zakresy pasma różnią się między Broadcom StrataXGS (`7050X3`/`7060X`), Jericho (`7280R3`/`7500R3`) a wirtualnym `cEOS-lab`/`vEOS`. Przed zmianą jakichkolwiek wartości pasma lub shapera CoPP sprawdź możliwości sprzętu przez `show policy-map type control-plane` oraz `show cpu counters queue`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie usuwaj ani nie odpinaj CoPP (`no service-policy input`) na przełącznikach produkcyjnych i nie podnoś na ślepo poliserów glean/TTL-expiry — pozwoli to skanom niezaalokowanych adresów IP lub pętlom routingu zagłodzić pakiety `Bgp`, `Bfd` i `Mlag` keepalive oraz zablokować zarządzanie SSH. Nigdy nie wykonuj `agent <name> terminate` na aktywnych procesach przekazywania/SDK (`Strata`, `Sand`, `Fap`, `Rib`, `Bgp`) poza zatwierdzonym oknem serwisowym.',
        'Deterministyczna procedura wycofania zmian: zapisz bazowe wyjścia `show policy-map type control-plane`, `show cpu counters queue` i `show processes top once`. Jeśli wdrożenie własnej polityki `control-plane` wewnątrz `configure session` wywoła anomalie routingu lub CPU, pozwól wygasnąć `commit timer` albo natychmiast wykonaj `configure session <name> abort` / przywróć `service-policy input copp-system-policy`.'
      ],
      expected: 'Simulated evidence: `show cpu counters queue` ujawnia narastanie `DropPkts: 482,910` w klasie `copp-system-ip-options` lub `copp-system-l3-glean` podczas skanu brzegowego, podczas gdy `copp-system-bgp` i `copp-system-lacp` utrzymują `DropPkts: 0`; polecenie `ip netns list` wyświetla `ns-MGMT` i `ns-TENANT_PROD` zgodnie ze skonfigurowanymi VRF EOS.',
      labExercise: {
        title: 'Audyt procesów ProcMgr, mapowanie VRF na przestrzenie nazw i inspekcja kolejek CoPP',
        objectives: [
          'Zbadać wieloagentowe procesy `ProcMgr` oraz lokalizację logów `/var/log/agents/`.',
          'Zweryfikować izolację VRF w Linux `netns` między `MGMT` a VRF dzierżawcy.',
          'Przeprowadzić audyt domyślnych klas `copp-system-policy` oraz liczników `show cpu counters queue`.'
        ],
        steps: [
          'Utwórz `vrf instance LAB-VRF` z interfejsem `Loopback99` (`10.99.99.1/32` w `LAB-VRF`) i potwierdź przez `show vrf`.',
          'Wejdź do `bash` i uruchom `ip netns list` oraz `sudo ip netns exec ns-LAB-VRF ip addr show`, aby potwierdzić izolację na poziomie jądra.',
          'Sprawdź `show policy-map type control-plane` oraz `show cpu counters queue`, dokumentując klasy chroniące `Bgp`, `Mlag` i `Arp`.',
          'Usuń `vrf instance LAB-VRF` i zweryfikuj zniknięcie `ns-LAB-VRF` z listy `ip netns list`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Obciążenie CPU przełącznika skacze do 85%+ (wysokie użycie `Bgp` / `ProcMgr`) i SSH zacina się mimo utylizacji portów poniżej 15%',
          causes: [
            'Skanowanie nieużywanej podsieci IP lub pętla routingu powoduje ciągły punt pakietów L3 glean (`resolve`) albo TTL=1 z układu ASIC do CPU Linux.',
            'Zbyt luźny limit własnej polityki CoPP pozwala niekrytycznym klasom wyjątków wysycić wątki CPU, bądź agresywny skrypt odpytujący przeciąża eAPI/SNMP.'
          ],
          resolution: [
            'Uruchom `show processes top once` i `show cpu counters queue`, aby wskazać konkretny proces i klasę CoPP.',
            'Wykonaj ograniczony zrzut `bash sudo tcpdump -nni cpu0 -c 50` lub sprawdź `show hardware counter drop`, by namierzyć źródłowe adresy IP i interfejsy.',
            'Skonfiguruj sprzętowy ACL lub trasę podsumowującą do `Null0` (`ip route <unallocated-cidr> Null0`), aby ASIC odrzucał skany sprzętowo, i w razie potrzeby przywróć `copp-system-policy`.'
          ]
        },
        {
          symptom: '`ping` lub `curl` z powłoki EOS `bash` nie osiąga kolektora zarządzania dostępnego z poziomu EOS CLI `ping vrf MGMT <ip>`',
          causes: [
            'Inżynier uruchomił polecenia Linux w domyślnej przestrzeni nazw `default` zamiast w przestrzeni sieciowej `ns-MGMT`.'
          ],
          resolution: [
            'Potwierdź mapowanie VRF na przestrzeń nazw przez `bash ip netns list` i uruchamiaj diagnostykę Linux w docelowym VRF poleceniem `bash sudo ip netns exec ns-MGMT <command>` (lub w EOS przez `routing-context vrf MGMT`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik EOS może doświadczać 90% obciążenia CPU i zrywania sesji BGP keepalive, podczas gdy tranzytowy ruch serwerowy 100G nadal płynie z pełną prędkością łącza?',
          a: 'Krótka odpowiedź: przepływy tranzytowe pozostają wyłącznie w sprzętowej płaszczyźnie danych ASIC, natomiast ruch sterujący i wyjątki przechodzą przez ograniczony przepustowością kanał PCIe punt do CPU.\n\nMechanizm: w Arista EOS przekazywanie L2/L3 zachodzi w tablicach sprzętowych StrataXGS/Jericho. Wyjątki (nierozwiązany glean ARP/ND, TTL=1, opcje IP czy nieograniczone burze sterujące) są kierowane do jądra Linux na CPU. Jeśli błędna polityka CoPP lub niepolicowana kolejka wyjątków wysycą rdzenie CPU, demony `Bgp`/`Lldp`/`Cli` ulegają zagłodzeniu mimo sprawnego przekazywania istniejących wpisów FIB w ASIC.\n\nCzęsty błąd: sprawdzanie utylizacji pasma portów (`show interfaces`) i zakładanie braku presji na CPU. Zawsze sprawdzaj `show cpu counters queue` oraz `show processes top once`.',
          difficulty: 'Principal'
        },
        {
          q: 'W jaki sposób EOS izoluje tablice routingu VRF wewnątrz jądra Linux i jak uruchomić `ss` lub `tcpdump` wewnątrz konkretnego VRF?',
          a: 'Krótka odpowiedź: EOS mapuje każdy niedomyślny VRF bezpośrednio na natywną przestrzeń nazw sieciowych Linux o nazwie `ns-<VRF_NAME>`.\n\nMechanizm i przykład: zamiast własnego forka jądra EOS wiąże interfejsy VRF, gniazda i tablice routingu jądra w `netns`. Wejście do `bash` umieszcza użytkownika w przestrzeni `default` — więc samo `ss -tulnp` pominie usługi powiązane z `vrf MGMT` (takie jak TerminAttr czy eAPI). Uruchomienie `sudo ip netns exec ns-MGMT ss -tulnp` lub `sudo ip netns exec ns-PROD tcpdump -nni vlan100` bada dokładny stos jądra danego VRF.\n\nDodatkowy niuans: wewnątrz samego EOS CLI polecenie `routing-context vrf <VRF>` ustawia kontekst dla narzędzi takich jak `ping`, `traceroute`, `ssh` i `scp`.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 2: arista-config-replace-rollback-ssu
  // =========================================================================
  regTopic(
    'arista-config-replace-rollback-ssu',
    {
      title: 'Configure Replace проти Config Sessions, контрольні точки та Smart System Upgrade (SSU)',
      designBrief: 'Порівняйте атомарний configure replace із транзакційними config sessions із таймерами підтвердження та організуйте оновлення образів EOS через Smart System Upgrade (SSU) або контрольоване перезавантаження з детермінованим відкатом.',
      overview: 'Безпечне керування змінами у продакшені на Arista EOS спирається на три ешелоновані запобіжники: **Config Sessions** (`configure session`) для транзакційної підготовки та автоматичного відкату за таймером `commit timer`, **атомарний `configure replace`** (і контрольні точки) для повернення всієї поточної конфігурації до еталонного знімка однією обчисленою дельтою, а також **Smart System Upgrade (SSU)** або контрольовані безрозривні перезавантаження для мінімізації перерв площини даних під час оновлення `.swi`.',
      keyConcepts: [
        {
          term: 'Config Sessions проти `configure replace`',
          detail: '`configure session <name>` ізолює інкрементальні правки в пісочниці, обчислює `show session-config diffs` та підтримує `commit timer HH:MM:SS` для автовідкату в разі втрати доступу. Натомість `configure replace flash:baseline.cfg` розраховує точну дельту між поточним `running-config` і цілим еталонним файлом — ідеально для повного відкату або CI/CD-узгодження.'
        },
        {
          term: 'Контрольні точки та знімки у `flash:`',
          detail: 'Перед будь-якою великою зміною чи оновленням збереження `copy running-config flash:pre-chg-YYYYMMDD.cfg` (або `configure checkpoint save pre-chg`) створює незмінну локальну точку відновлення. Зверніть увагу, що `configure replace` вимагає збігу режиму маршрутизації (`service routing protocols model multi-agent`) — зміну моделі маршрутизації неможливо відкотити наживо без перезавантаження.'
        },
        {
          term: 'Механіка Smart System Upgrade (SSU) і критерії сумісності',
          detail: 'SSU (`reload fast-boot` / безрозривне оновлення SSU на підтримуваних фіксованих і модульних платформах) зберігає програмування площини пересилання ASIC під час перезапуску ПЗ площини керування та підтримує LACP PDU (через апаратний/міні-агент LACP keepalive) разом із BGP/OSPF Graceful Restart — скорочуючи втрату пакетів із хвилин до секунд або субсекундних значень.'
        },
        {
          term: 'Послідовність оновлення образів EOS `.swi` та розширень',
          detail: 'Перевіряйте `boot system flash:/EOS-4.33.1F.swi`, інспектуйте `show boot-config` і `verify /sha512 flash:/EOS-4.33.1F.swi`, звіряйте сумісність `.swix` розширення TerminAttr за Release Notes та гарантуйте достатній вільний простір `/mnt/flash` (>= 2 GB рекомендовано на сучасних 64-бітних платформах EOS64).'
        }
      ],
      architectureDetails: [
        'Платформні та функціональні обмеження SSU: безрозривне перезавантаження SSU НЕ підтримується універсально для всіх функцій і заліза (наприклад, певні масштаби EVPN-VXLAN, перехід із 32-бітної EOS на 64-бітну `EOS64` або непідтримувані ревізії ASIC відкочуються до холодного перезавантаження). Завжди перевіряйте таблицю підтримки SSU у Release Notes і виконуйте `show reload cause` / `show boot-config` перед вибором SSU замість дренування через Maintenance Mode.',
        'Передумови та попередження про операційні ризики: ніколи не перезаписуйте `startup-config` (`write memory`) одразу після зміни ACL керування, політик BGP або завантажувальних вказівників до завершення перевірки телеметрії. Переконайтеся, що `show running-config diffs` не містить небажаних змін перед перезавантаженням, і підтвердьте позасмуговий доступ через консоль або MGMT VRF.',
        'Детермінована процедура відкату: для змін конфігурації дочекайтеся спрацювання `commit timer` або виконайте `configure replace flash:pre-chg.cfg`. Якщо оновлення ПЗ EOS погіршило площину керування, переключіть `boot system flash:/<previous-EOS.swi>` (забезпечивши відповідність `startup-config` попередній версії або відновивши `flash:pre-upg.cfg`) та виконайте контрольований `reload now`.'
      ],
      expected: 'Simulated evidence: `show boot-config` підтверджує `Software image: flash:/EOS64-4.33.1F.swi` без помилок підпису; `show session-config diffs` виводить точні рядки `+`/`-` перед фіксацією, а `configure replace flash:pre-chg-20261217.cfg` повертає `running-config` без флапів незмінених портів.',
      labExercise: {
        title: 'Транзакційна сесія із захистом від блокування та золотий відкат через `configure replace`',
        objectives: [
          'Продемонструвати автоматичний відкат за таймером безпеки через `configure session` + `commit timer`.',
          'Очистити дрейф кількох VLAN одним атомарним викликом `configure replace`.'
        ],
        steps: [
          'Збережіть базову конфігурацію через `copy running-config flash:lab-golden.cfg`.',
          'Відкрийте `configure session TEST-LOCKOUT`, змініть опис інтерфейсу й IP loopback, застосуйте `commit timer 00:01:00` і НЕ підтверджуйте фіксацію.',
          'Зачекайте 60 секунд і перевірте за `show running-config` та `show configuration sessions`, що відкат відбувся автоматично.',
          'Створіть вручну 3 зайві VLAN (`vlan 901-903`), виконайте `configure replace flash:lab-golden.cfg` і переконайтеся, що всі 3 VLAN чисто зникли.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після оновлення EOS `.swi` агент `TerminAttr` не запускається або залишається неактивним у `show daemon TerminAttr`',
          causes: [
            'Старе розширення `TerminAttr.swix` у `/mnt/flash` залишилося в `boot-extensions` і несумісне з новим бінарником EOS 4.33.',
            'Розширення скопійоване на flash, але забуто `copy installed-extensions boot-extensions` перед перезавантаженням.'
          ],
          resolution: [
            'Перегляньте `show extensions` і `show boot-extensions`, щоб звірити вбудовану та кастомну версії `.swix`.',
            'Видаліть застарілий `.swix` або встановіть сумісний з EOS 4.33 TerminAttr `.swix`, виконайте `copy installed-extensions boot-extensions` та перезапустіть `TerminAttr`.'
          ]
        },
        {
          symptom: '`configure replace` переривається посередині через синтаксичну відмову або залишає завислу конфігурацію BGP-сесії',
          causes: [
            'Цільовий файл `.cfg` містить зміну глобального режиму (наприклад, `service routing protocols model multi-agent` або `hardware tcam profile`), що потребує перезавантаження замість заміни наживо.',
            'Файл перенесено з іншої моделі шасі з іншим іменуванням інтерфейсів (`Et1/1` проти `Et1`).'
          ],
          resolution: [
            'Порівняйте `show running-config` із цільовим файлом через `diff` у `bash`, приберіть рядки режимів, що потребують перезавантаження, або скопіюйте в `startup-config` та заплануйте сервісний ребут.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли варто обрати `configure replace flash:<file>` замість `configure session` із `commit timer`, і що жоден із них не може відкотити наживо?',
          a: 'Коротка відповідь: використовуйте `configure session` + `commit timer` для інкрементальних змін наживо з автоматичним захистом від втрати доступу, а `configure replace` — для приведення всього комутатора до декларативного золотого файлу.\n\nМеханізм: `configure session` автоматично відкочується при обриві SSH до `commit`, тоді як `configure replace` обчислює мінімальну дельту по всьому дереву конфігурації (ідеально для GitOps/AVD чи повного відновлення). Жодна команда не здатна без перезавантаження скасувати глобальні режимні зміни: перемикання `service routing protocols model multi-agent`, зміну `hardware tcam profile` чи перехід між 32-бітною EOS та 64-бітною `EOS64`.',
          difficulty: 'Senior'
        },
        {
          q: 'Що відбувається при запуску `reload fast-boot` (SSU) під час оновлення EOS, якщо перетинається межа непідтримуваної функції чи версії ядра?',
          a: 'Коротка відповідь: EOS перевіряє придатність SSU на етапі передпольотної перевірки; у разі виявлення несумісної функції, стану ASIC чи стрибка ядра SSU або переривається, або падає в холодне перезавантаження — створюючи багатохвилинний простій, якщо резервування не підготовлене.\n\nНайкраща практика: ніколи не покладайтеся сліпо на SSU замість топологічного резервування. Для пар MLAG чи дубльованих EVPN-лифів переводьте вузол у режим `maintenance` (дренуючи BGP через Graceful Shutdown `65535:0` і переконавшись у відсутності транзитного трафіку) перед оновленням, а після старту перевіряйте `show reload cause`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Configure Replace vs Config Sessions, punkty kontrolne i Smart System Upgrade (SSU)',
      designBrief: 'Porównaj atomowe configure replace z transakcyjnymi sesjami konfiguracyjnymi z timerami zatwierdzenia oraz zaplanuj aktualizacje EOS przy użyciu Smart System Upgrade (SSU) lub kontrolowanego restartu z deterministycznym rollbackiem.',
      overview: 'Bezpieczne zarządzanie zmianami produkcyjnymi w Arista EOS opiera się na trzech warstwach ochrony: **Config Sessions** (`configure session`) zapewniających izolowane testowanie i automatyczne cofnięcie po wygaśnięciu `commit timer`, **atomowym `configure replace`** (oraz punktach kontrolnych) przywracającym cały `running-config` do wzorcowej migawki jedną wyliczoną deltą, oraz **Smart System Upgrade (SSU)** lub bezprzerwowym restarcie minimalizującym zakłócenia w płaszczyźnie danych przy aktualizacji `.swi`.',
      keyConcepts: [
        {
          term: 'Config Sessions vs `configure replace`',
          detail: '`configure session <name>` izoluje przyrostowe edycje w piaskownicy, wylicza `show session-config diffs` i wspiera `commit timer HH:MM:SS` do automatycznego przerwania w razie utraty łączności. Natomiast `configure replace flash:baseline.cfg` wylicza dokładną różnicę między bieżącym `running-config` a kompletnym plikiem wzorcowym — idealnie do pełnego wycofania lub uzgadniania CI/CD.'
        },
        {
          term: 'Punkty kontrolne i migawki w `flash:`',
          detail: 'Przed każdą dużą zmianą lub aktualizacją zapis `copy running-config flash:pre-chg-YYYYMMDD.cfg` (lub `configure checkpoint save pre-chg`) tworzy niezmienny lokalny punkt przywracania. Pamiętaj, że `configure replace` wymaga zgodnego trybu routingu (`service routing protocols model multi-agent`) — zmiany modelu routingu nie można cofnąć na żywo bez restartu.'
        },
        {
          term: 'Mechanika Smart System Upgrade (SSU) i kwalifikacja platform',
          detail: 'SSU (`reload fast-boot` / bezprzerwowa aktualizacja SSU na wspieranych przełącznikach stałych i modularnych) utrzymuje zaprogramowaną płaszczyznę przekazywania ASIC w czasie restartu oprogramowania płaszczyzny sterowania, podtrzymuje ramki LACP PDU (przez sprzętowy/mini-agent LACP keepalive) wraz z BGP/OSPF Graceful Restart — redukując straty pakietów z minut do pojedynczych sekund lub ułamków sekundy.'
        },
        {
          term: 'Sekwencja aktualizacji obrazów EOS `.swi` i rozszerzeń',
          detail: 'Zweryfikuj `boot system flash:/EOS-4.33.1F.swi`, sprawdź `show boot-config` oraz `verify /sha512 flash:/EOS-4.33.1F.swi`, uzgodnij wersję rozszerzenia `.swix` TerminAttr z dokumentacją wydania i upewnij się, że na `/mnt/flash` jest wystarczająca ilość wolnego miejsca (>= 2 GB zalecane na nowoczesnych platformach 64-bitowych EOS64).'
        }
      ],
      architectureDetails: [
        'Ograniczenia platformowe i funkcjonalne SSU: bezprzerwowy restart SSU NIE jest wspierany uniwersalnie dla każdej funkcji ani sprzętu (np. określone limity skali EVPN-VXLAN, migracja z 32-bitowego EOS na 64-bitowy `EOS64` czy starsze rewizje ASIC przełączają się na zimny restart). Zawsze sprawdzaj macierz wsparcia SSU w Release Notes oraz `show reload cause` / `show boot-config` przed wybraniem SSU zamiast drenowania w trybie Maintenance Mode.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie nadpisuj `startup-config` (`write memory`) od razu po zmianie ACL zarządzania, polityk BGP czy wskaźników startowych, dopóki pozmianowa telemetria nie przejdzie testów. Upewnij się przed restartem, że `show running-config diffs` nie wykazuje nieoczekiwanej różnicy i potwierdź dostęp poza pasmem przez konsolę lub MGMT VRF.',
        'Deterministyczna procedura wycofania: dla zmian konfiguracji pozwól wygasnąć `commit timer` lub uruchom `configure replace flash:pre-chg.cfg`. Jeśli aktualizacja EOS pogorszy działanie płaszczyzny sterowania, przywróć `boot system flash:/<previous-EOS.swi>` (z dopasowanym `startup-config` sprzed aktualizacji lub przywróconym `flash:pre-upg.cfg`) i wykonaj kontrolowany `reload now`.'
      ],
      expected: 'Simulated evidence: `show boot-config` potwierdza `Software image: flash:/EOS64-4.33.1F.swi` bez błędów podpisu; `show session-config diffs` pokazuje dokładne linie `+`/`-` przed zatwierdzeniem, a `configure replace flash:pre-chg-20261217.cfg` przywraca `running-config` bez zrywania niezmienionych portów.',
      labExercise: {
        title: 'Transakcyjna sesja z odzyskiwaniem po utracie dostępu i cofnięcie migawką `configure replace`',
        objectives: [
          'Zademonstrować automatyczny rollback zegarem bezpieczeństwa przez `configure session` + `commit timer`.',
          'Usunąć dryf wielu sieci VLAN jednym atomowym wywołaniem `configure replace`.'
        ],
        steps: [
          'Zapisz konfigurację bazową poleceniem `copy running-config flash:lab-golden.cfg`.',
          'Otwórz `configure session TEST-LOCKOUT`, zmień opis interfejsu i adres IP loopback, włącz `commit timer 00:01:00` i NIE zatwierdzaj sesji.',
          'Odczekaj 60 sekund i potwierdź w `show running-config` oraz `show configuration sessions` automatyczne wycofanie zmian.',
          'Utwórz ręcznie 3 nadmiarowe sieci VLAN (`vlan 901-903`), uruchom `configure replace flash:lab-golden.cfg` i zweryfikuj ich całkowite usunięcie.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po aktualizacji EOS `.swi` agent `TerminAttr` nie startuje lub widnieje jako nieaktywny w `show daemon TerminAttr`',
          causes: [
            'Stare rozszerzenie `TerminAttr.swix` na `/mnt/flash` pozostało w `boot-extensions` i jest niezgodne z nowym binarium EOS 4.33.',
            'Rozszerzenie skopiowano na flash, lecz pominięto `copy installed-extensions boot-extensions` przed restartem.'
          ],
          resolution: [
            'Sprawdź `show extensions` oraz `show boot-extensions`, porównując wersje wbudowane i niestandardowe `.swix`.',
            'Usuń przestarzały plik `.swix` lub zainstaluj TerminAttr `.swix` zgodny z EOS 4.33, wykonaj `copy installed-extensions boot-extensions` i zrestartuj `TerminAttr`.'
          ]
        },
        {
          symptom: '`configure replace` przerywa działanie w trakcie z błędem składni lub pozostawia niespójną konfigurację sesji BGP',
          causes: [
            'Plik docelowy `.cfg` zawiera globalną zmianę trybu (np. `service routing protocols model multi-agent` albo `hardware tcam profile`), która wymaga restartu zamiast podmiany na żywo.',
            'Plik pochodzi z innej platformy sprzętowej o odmiennym nazewnictwie portów (`Et1/1` vs `Et1`).'
          ],
          resolution: [
            'Porównaj `show running-config` z plikiem docelowym przez `diff` w `bash`, usuń linie trybów wymagających restartu z podmiany na żywo lub zapisz jako `startup-config` i zaplanuj okno restartu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy wybrać `configure replace flash:<file>` zamiast `configure session` z `commit timer`, i czego żadne z tych poleceń nie cofnie na żywo?',
          a: 'Krótka odpowiedź: stosuj `configure session` + `commit timer` przy zmianach przyrostowych na żywo z automatyczną ochroną przed odcięciem dostępu, natomiast `configure replace` przy uzgadnianiu całego przełącznika ze wzorcowym plikiem konfiguracyjnym.\n\nMechanizm: `configure session` cofa zmiany automatycznie po zerwaniu SSH przed `commit`, a `configure replace` wylicza minimalną deltę w całym drzewie konfiguracji (idealne w GitOps/AVD lub do pełnego przywracania). Żadne z nich nie wycofa na żywo zmian wymagających restartu: przełączenia `service routing protocols model multi-agent`, zmiany `hardware tcam profile` ani przejścia z 32-bitowego EOS na 64-bitowy `EOS64`.',
          difficulty: 'Senior'
        },
        {
          q: 'Co się stanie po uruchomieniu `reload fast-boot` (SSU) przy aktualizacji EOS przekraczającej granicę niewspieranej funkcji lub wersji jądra?',
          a: 'Krótka odpowiedź: EOS sprawdza kwalifikację SSU podczas kontroli wstępnej; w razie wykrycia niekompatybilnej funkcji, stanu ASIC lub dużego skoku jądra SSU przerywa operację albo przechodzi w zimny restart — wywołując wielominutową przerwę, jeśli nie przygotowano redundancji.\n\nDobra praktyka: nigdy nie polegaj ślepo na SSU zamiast redundancji topologicznej. W parach MLAG lub redundantnych liściach EVPN wprowadź węzeł w tryb `maintenance` (drenując BGP przez Graceful Shutdown `65535:0` i potwierdzając brak ruchu) przed aktualizacją, a po starcie sprawdź `show reload cause`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 3: arista-tcam-env-interface-tshoot
  // =========================================================================
  regTopic(
    'arista-tcam-env-interface-tshoot',
    {
      title: 'Масштабування TCAM / FlexRoute, алерти середовища та діагностика помилок інтерфейсів',
      designBrief: 'Діагностуйте вичерпання апаратних таблиць TCAM і FlexRoute на ASIC Broadcom Trident/Tomahawk і Jericho, локалізуйте збої БЖ/вентиляторів/температури та відокремлюйте фізичні помилки CRC оптики й кабелів від відкидань ASIC.',
      overview: 'Комутатори на базі merchant silicon мають скінченні вбудовані таблиці — **TCAM** (для ACL, QoS, PBR, VXLAN і точних правил безпеки), **LPM / FlexRoute** (для маршрутів IPv4/IPv6) та **таблиці Host/MAC**. Вичерпання одного зрізу спричиняє тихі збої інсталяції маршрутів (`FIB full`) або ризик обходу/блокування ACL навіть тоді, коли Linux RIB виглядає справним. Водночас показники фізичного рівня **DOM**, **лічильники PCS/CRC** і **датчики БЖ/охолодження** слід корелювати системно перед заміною обладнання.',
      keyConcepts: [
        {
          term: 'Профілі TCAM та аудит апаратної ємності',
          detail: 'StrataXGS (`7050X3`/`7060X`) ділить зрізи TCAM між Ingress ACL, Egress ACL, QoS та VXLAN, тоді як Jericho (`7280R3`) використовує алгоритмічні таблиці FlexRoute/KBP/LEM із підтримкою 1M+ маршрутів. `show hardware capacity` показує точні значення `Used`, `Committed`, `Free` і `Max` для кожної апаратної таблиці платформи.'
        },
        {
          term: 'Пастки переповнення FlexRoute та LPM/Host-таблиць',
          detail: 'Коли leaf-комутатор із таблицею на 32K–128K хостів/LPM отримує несподіваний витік повної таблиці BGP або вибух груп ECMP, маршрути залишаються в BGP/RIB (`show ip route`), але не програмуються в залізо — викликаючи сислог-помилки вичерпання `Fap`/`Strata` та асиметричний blackholing.'
        },
        {
          term: 'Охолодження середовища, резервування БЖ і тепловий захист ASIC',
          detail: '`show environment all`, `show environment temperature` та `show environment power` відстежують датчики вхідного повітря й кристала ASIC (`Alert` проти `Critical`). Високопотужні трансивери 400G/800G OSFP перегріваються значно раніше за вентилятори шасі, якщо змішано напрямок потоку повітря у стійці (невідповідність `Port-side Intake` і `Port-side Exhaust`!).'
        },
        {
          term: 'Помилки інтерфейсів: CRC/FCS проти Stomped FCS та Symbol/PCS',
          detail: 'Зростання `FCS` / `CRC` у `show interfaces EtX counters errors` зазвичай вказує на брудну оптику, нещільний DAC/AOC або деградацію Rx-лазера — якщо тільки вищестоящий cut-through комутатор не проштампував уже пошкоджений транзитний кадр (`stomped CRC`!). Завжди простежуйте помилки покроково від джерела назовні.'
        }
      ],
      architectureDetails: [
        'Поширення пошкоджених кадрів у режимі Cut-Through: на комутаторах Trident/Tomahawk (`7050X`/`7060X`) у режимі cut-through ASIC починає передачу кадру на вихідний порт до перевірки кінцевого 4-байтового FCS. Якщо вхідний висхідний лінк вносить бітові помилки, комутатор передає пошкоджений кадр далі (іноді проставляючи помітний невалідний FCS), через що на нижчестоящих портах ростуть лічильники `FCS`, хоча їхній локальний патч-корд ідеальний.',
        'Передумови та попередження про операційні ризики: зміна `hardware tcam profile <profile>` перерозподіляє апаратну пам’ять ASIC і вимагає перезапуску агента пересилання або повного перезавантаження (`write memory` + `reload`) — НІКОЛИ не змінюйте профіль TCAM у продакшені без погодженого вікна простою. Ніколи не змішуйте БЖ чи вентиляторні модулі прямого (`-F`) і зворотного (`-R`) обдуву в одному шасі.',
        'Детермінована процедура відкату: перед втручанням зніміть `show hardware capacity`, `show environment all` і `show interfaces counters errors`. Якщо новий ACL чи PBR уперся в межу TCAM (`TCAM allocation failed`), негайно зніміть нову групу ACL (`no ip access-group ...`), щоб звільнити ресурс; якщо зміна профілю TCAM викликає нестабільність агента, поверніть `no hardware tcam profile ...` і перезавантажте вузол.'
      ],
      expected: 'Simulated evidence: `show hardware capacity` позначає `Ingress-ACL-TCAM` на рівні `98% (2012/2048)`, тоді як `show interfaces Ethernet12 counters errors` локалізує `SymbolErr: 14,920` і `FCS: 812` разом із `Rx Power: -11.4 dBm` (нижче порогу попередження `-8.2 dBm`) — підтверджуючи брудний чи збійний оптичний канал на Ethernet12, а не вичерпання ASIC.',
      labExercise: {
        title: 'Аудит ємності апаратних таблиць та ізоляція помилок рівня L1',
        objectives: [
          'Зафіксувати базові межі `show hardware capacity` на цільовій платформі EOS.',
          'Локалізувати змодельовану несправність забрудненого волокна через `phy detail`, `transceiver detail` і `counters errors`.'
        ],
        steps: [
          'Виконайте `show hardware capacity` та задокументуйте поточні `Used` проти `Max` для `MAC`, `Host`, `LPM`, `ECMP` та `ACL-TCAM`.',
          'Змоделюйте розгортання ACL із великою кількістю діапазонів портів (або перевірте правила розширення L4-діапазонів у TCAM) і простежте нелінійне споживання TCAM.',
          'Перевірте `show environment all` і `show interfaces counters errors | nonzero`, розрізняючи `SymbolErr` (фізичний рівень PCS) та розповсюдження `FCS`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий ACL безпеки не застосовується (`%HARDWARE-3-TCAM_RESOURCE_EXHAUSTED`) або префікси BGP є в `show ip route`, але не пересилаються',
          causes: [
            'ACL високої кардинальності (численні діапазони портів L4, що розгортаються в десятки записів TCAM) вичерпав зріз `Ingress-ACL` TCAM.',
            'Несподіваний витік маршрутів BGP переповнив апаратну таблицю LPM/Host на комутаторі merchant silicon.'
          ],
          resolution: [
            'Виконайте `show hardware capacity`, щоб визначити точний вичерпаний апаратний зріз (`ACL`, `LPM` чи `Host`).',
            'Укрупніть діапазони ACL або увімкніть object-groups/стиснення TCAM, обмежте `maximum-routes` на пірах BGP або мігруйте під час обслуговування на відповідний `hardware tcam profile` / платформу Jericho.'
          ]
        },
        {
          symptom: 'Мережеві карти серверів на Leaf-2 фіксують CRC-помилки одразу на 12 портах попри заміну серверних патч-кордів',
          causes: [
            'Висхідний 100G/400G-трансивер Spine-to-Leaf-2 деградує по Rx/Tx, а Leaf-2 у режимі cut-through транслює биті кадри вниз без локального відкидання.',
            'Порушення потоку охолодження або забитий пиловий фільтр перегріли оптичну шахту.'
          ],
          resolution: [
            'Перевірте `show interfaces counters errors | nonzero` і `show interfaces <uplink> phy detail` на ОБОХ сторонах (uplink Leaf і downlink Spine), щоб виявити первинне джерело `SymbolErr` / `Pre-FEC BER`.',
            'Перевірте `show environment cooling` і температуру трансиверів, очистіть/замініть дефектну оптику чи кабель і переконайтеся, що дельти помилок обнулилися.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на кількох серверних портах Arista 7050X/7060X одночасно можуть з’являтися помилки `FCS/CRC`, коли забруднений лише один висхідний кабель до Spine?',
          a: 'Коротка відповідь: комутація cut-through починає передачу заголовка кадру ще до надходження кінцевого FCS, поширюючи пошкодження бітів з аплінку вниз по портах.\n\nМеханізм: низьколатентні лифи StrataXGS за замовчуванням працюють у режимі cut-through — передаючи перші байти на вихід приблизно за ~500 ns після читання L2/L3-заголовка. Оскільки кінцевий 4-байтовий FCS на вході ще не прийнятий, бітовий збій на волокні Spine-to-Leaf транслюється далі до серверів (іноді з маркуванням stomped FCS). Перевірка `SymbolErr` / `Pre-FEC BER` на аплінках миттєво знаходить корінь проблеми.\n\nНюанс: перехід у store-and-forward відкидає биті кадри на вході ціною невеликого зростання затримки на довгих кадрах.',
          difficulty: 'Principal'
        },
        {
          q: 'Що показує `show hardware capacity`, чого не видно ні в `show ip route summary`, ні в `show access-lists`?',
          a: 'Коротка відповідь: `show hardware capacity` розкриває реальне заповнення фізичної пам’яті ASIC/TCAM на відміну від програмних таблиць у Linux.\n\nДеталі: комутатор EOS може легко утримувати сотні тисяч префіксів у пам’яті Linux `Rib`/`Bgp` або приймати тисячі правил ACL у CLI — доки відповідний зріз ASIC (`LPM`, `LEM/Host`, `ECMP` або `Ingress-ACL TCAM`) не досягне 100%. Після заповнення нові маршрути лишаються в RIB неінстальованими (тихий blackhole), а нові ACL відхиляються (`TCAM_RESOURCE_EXHAUSTED`).',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Skalowanie sprzętowe TCAM / FlexRoute, alerty środowiskowe i diagnostyka błędów interfejsów',
      designBrief: 'Diagnozuj wyczerpanie sprzętowych tablic TCAM i FlexRoute na układach Broadcom Trident/Tomahawk oraz Jericho, izoluj alarmy zasilaczy/wentylatorów/temperatury i oddzielaj fizyczne błędy CRC optyki/okablowania od odrzuceń ASIC.',
      overview: 'Przełączniki merchant-silicon dysponują skończoną pamięcią tablic w układzie ASIC — **TCAM** (dla ACL, QoS, PBR, VXLAN i reguł bezpieczeństwa), **LPM / FlexRoute** (dla tras IPv4/IPv6) oraz **tablic Host/MAC**. Wyczerpanie jednego segmentu powoduje ciche błędy programowania tras (`FIB full`) lub problemy z aplikacją ACL nawet wtedy, gdy Linux RIB wygląda zdrowo. Jednocześnie odczyty **DOM**, **liczniki PCS/CRC** oraz **czujniki zasilania i chłodzenia** trzeba korelować metodycznie przed wymianą sprzętu.',
      keyConcepts: [
        {
          term: 'Profile TCAM i audyt pojemności sprzętowej',
          detail: 'StrataXGS (`7050X3`/`7060X`) dzieli segmenty TCAM między Ingress ACL, Egress ACL, QoS i VXLAN, podczas gdy Jericho (`7280R3`) stosuje algorytmiczne tablice FlexRoute/KBP/LEM mieszczące 1M+ tras. Polecenie `show hardware capacity` pokazuje dokładne wartości `Used`, `Committed`, `Free` i `Max` dla każdej tablicy sprzętowej na aktywnej platformie.'
        },
        {
          term: 'Pułapki przepełnienia tablic FlexRoute i LPM/Host',
          detail: 'Gdy liść z tablicą 32K–128K wpisów Host/LPM otrzyma nieoczekiwany wyciek pełnej tablicy BGP lub gwałtowny wzrost grup ECMP, trasy pozostają w BGP/RIB (`show ip route`), lecz nie trafiają do sprzętu — wywołując błędy logów `Fap`/`Strata` i asymetryczne czarne dziury.'
        },
        {
          term: 'Chłodzenie szafy, redundancja PSU i wyłączenie termiczne ASIC',
          detail: '`show environment all`, `show environment temperature` i `show environment power` monitorują temperaturę powietrza wlotowego i rdzenia ASIC (`Alert` vs `Critical`). Moduły 400G/800G OSFP o dużym poborze mocy przegrzewają się znacznie szybciej niż wentylatory obudowy przy odwróconym obiegu powietrza (niezgodność `Port-side Intake` vs `Port-side Exhaust`!).'
        },
        {
          term: 'Błędy interfejsów: CRC/FCS vs Stomped FCS i błędy Symbol/PCS',
          detail: 'Rosnące `FCS` / `CRC` w `show interfaces EtX counters errors` wskazują zazwyczaj na zabrudzony światłowód, luźny DAC/AOC lub słabnący odbiornik Rx — chyba że przełącznik cut-through wyżej w ścieżce przepuścił i oznaczył uszkodzoną już ramkę tranzytową (`stomped CRC`!). Zawsze śledź błędy skok po skoku od strony źródła.'
        }
      ],
      architectureDetails: [
        'Propagacja uszkodzonych ramek w trybie Cut-Through: na przełącznikach Trident/Tomahawk (`7050X`/`7060X`) w trybie cut-through układ ASIC rozpoczyna transmisję ramki przed weryfikacją końcowej 4-bajtowej sumy FCS. Jeśli łącze w górę ścieżki wprowadza przekłamania bitów, przełącznik przesyła uszkodzoną ramkę dalej (czasem ze znacznikiem niepoprawnego FCS), powodując naliczanie `FCS` na portach poniżej mimo sprawnego okablowania lokalnego.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zmiana `hardware tcam profile <profile>` realokuje pamięć ASIC i wymaga restartu agenta przekazywania albo pełnego rebootu (`write memory` + `reload`) — NIGDY nie zmieniaj profilu TCAM na produkcji bez zaplanowanego okna przestoju. Nigdy nie mieszaj zasilaczy lub wentylatorów z obiegiem przód-tył (`-F`) i tył-przód (`-R`) w jednej obudowie.',
        'Deterministyczna procedura wycofania: zapisz bazowe `show hardware capacity`, `show environment all` i `show interfaces counters errors` przed interwencją. Jeśli nowa lista ACL lub PBR przekroczy limit TCAM (`TCAM allocation failed`), natychmiast odepnij nową politykę (`no ip access-group ...`), odzyskując pamięć; w razie niestabilności po zmianie profilu TCAM przywróć `no hardware tcam profile ...` i zrestartuj urządzenie.'
      ],
      expected: 'Simulated evidence: `show hardware capacity` sygnalizuje `Ingress-ACL-TCAM` na poziomie `98% (2012/2048)`, podczas gdy `show interfaces Ethernet12 counters errors` wykazuje `SymbolErr: 14,920` i `FCS: 812` przy `Rx Power: -11.4 dBm` (poniżej progu ostrzeżenia `-8.2 dBm`) — potwierdzając zabrudzony/uszkodzony tor optyczny na Ethernet12 zamiast przepełnienia ASIC.',
      labExercise: {
        title: 'Audyt pojemności tablic sprzętowych i izolacja błędów warstwy L1',
        objectives: [
          'Zebrać wartości bazowe `show hardware capacity` na docelowej platformie EOS.',
          'Prześledzić symulowaną usterkę zabrudzonego włókna za pomocą `phy detail`, `transceiver detail` i `counters errors`.'
        ],
        steps: [
          'Uruchom `show hardware capacity` i zanotuj bieżące zajętości `Used` względem `Max` dla `MAC`, `Host`, `LPM`, `ECMP` oraz `ACL-TCAM`.',
          'Zasymuluj rozrost ACL o wysokiej kardynalności (lub przeanalizuj reguły ekspansji zakresów portów L4 w TCAM) i sprawdź nieliniowy wzrost zużycia wpisów TCAM.',
          'Sprawdź `show environment all` i `show interfaces counters errors | nonzero`, odróżniając błędy fizyczne `SymbolErr` (warstwa PCS) od propagowanego `FCS`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowa lista ACL nie daje się zaaplikować (`%HARDWARE-3-TCAM_RESOURCE_EXHAUSTED`) lub prefiksy BGP widnieją w `show ip route`, ale ruch nie przechodzi',
          causes: [
            'ACL o dużej złożoności (wiele zakresów portów L4 rozwijających się do wielu wpisów TCAM) wyczerpała segment `Ingress-ACL` TCAM.',
            'Nieoczekiwany wyciek tras BGP przepełnił sprzętową tablicę LPM/Host na liściu merchant-silicon.'
          ],
          resolution: [
            'Uruchom `show hardware capacity`, aby wskazać dokładnie wyczerpaną tablicę sprzętową (`ACL`, `LPM` lub `Host`).',
            'Skonsoliduj zakresy ACL lub użyj object-groups/kompresji TCAM, wymuś `maximum-routes` na sesjach BGP albo zmigruj w oknie serwisowym na właściwy `hardware tcam profile` / platformę Jericho.'
          ]
        },
        {
          symptom: 'Karty sieciowe serwerów na Leaf-2 zgłaszają błędy CRC jednocześnie na 12 portach mimo wymiany kabli serwerowych',
          causes: [
            'Moduł optyczny 100G/400G na łączu Spine-do-Leaf-2 wykazuje błędy Rx/Tx, a Leaf-2 (w trybie cut-through) przekazuje uszkodzone ramki w dół bez lokalnego odrzucenia.',
            'Odwrócony przepływ powietrza lub zapchany filtr kurzu przegrzały gniazdo modułu optycznego.'
          ],
          resolution: [
            'Porównaj `show interfaces counters errors | nonzero` oraz `show interfaces <uplink> phy detail` po OBU stronach (uplink Leaf i downlink Spine), by znaleźć miejsce powstawania `SymbolErr` / `Pre-FEC BER`.',
            'Sprawdź `show environment cooling` i temperaturę modułów optycznych, wyczyść/wymień wadliwy transceiver lub światłowód i potwierdź zatrzymanie przyrostu błędów.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wiele portów serwerowych na przełączniku Arista 7050X/7060X może zgłaszać błędy `FCS/CRC` jednocześnie, gdy zabrudzony jest tylko jeden światłowód do Spine?',
          a: 'Krótka odpowiedź: przełączanie cut-through wysyła nagłówek ramki, zanim dotrze końcowy FCS, przenosząc błędy bitowe z łącza nadrzędnego na porty podrzędne.\n\nMechanizm: niskoopóźnieniowe liście StrataXGS domyślnie pracują w trybie cut-through — rozpoczynając transmisję na port wyjściowy po ~500 ns od odczytu nagłówka L2/L3. Ponieważ końcowy 4-bajtowy FCS jeszcze nie nadszedł na wejściu, przekłamanie bitu na włóknie Spine-to-Leaf trafia w dół do serwerów (czasem ze znacznikiem stomped FCS). Sprawdzenie `SymbolErr` / `Pre-FEC BER` na uplinkach wskazuje właściwe źródło.\n\nNiuans: tryb store-and-forward odrzuca uszkodzone ramki na wejściu kosztem nieco wyższego opóźnienia.',
          difficulty: 'Principal'
        },
        {
          q: 'Co ujawnia polecenie `show hardware capacity`, czego nie pokażą ani `show ip route summary`, ani `show access-lists`?',
          a: 'Krótka odpowiedź: `show hardware capacity` pokazuje rzeczywiste zużycie fizycznych tablic pamięci ASIC/TCAM w odróżnieniu od programowych struktur w Linuxie.\n\nSzczegóły: EOS bez problemu pomieści setki tysięcy prefiksów w pamięci Linux `Rib`/`Bgp` czy tysiące reguł ACL w CLI — aż do chwili, gdy odpowiedni segment ASIC (`LPM`, `LEM/Host`, `ECMP` lub `Ingress-ACL TCAM`) osiągnie 100%. Po zapełnieniu nowe trasy zostają w RIB bez wpisu w sprzęcie (cichy blackhole), a nowe ACL nie zaprogramują się (`TCAM_RESOURCE_EXHAUSTED`).',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 4: arista-mlag-peerlink-reload-orphan
  // =========================================================================
  regTopic(
    'arista-mlag-peerlink-reload-orphan',
    {
      title: 'Інженерія MLAG: Trunk Group для Peer-Link, контрольне SVI, Reload-Delay та Orphan-порти',
      designBrief: 'Спроєктуйте безвідмовну ізоляцію MLAG Peer-Link через trunk group, розрахуйте таймери reload-delay для портів MLAG та orphan/L3 і усуньте чорні діри при транзиті трафіку одинарних orphan-хостів.',
      overview: 'Arista MLAG об’єднує два незалежні комутатори EOS в одного логічного LACP-партнера зі збереженням роздільних площин керування. На практиці збої рідко виникають через складність синтаксису — вони трапляються, коли **VLAN 4094 витікає на серверні транки**, коли **reload-delay коротший за збіжність BGP**, або коли **одинарні orphan-хости** залежать від Peer-Link і втрачають висхідні канали чи мають розбіжність маршрутизації.',
      keyConcepts: [
        {
          term: 'Ізоляція Peer-Link через `trunk group` (`MLAGPEER`)',
          detail: 'Керуючий VLAN `4094` (який переносить стан MLAG, синхронізацію ARP/MAC і L3 keepalive) має бути суворо ізольований через `trunk group MLAGPEER` і в `vlan 4094`, і на `interface Port-Channel1000` (плюс `no spanning-tree vlan-id 4094`). Без `trunk group` директива `switchport trunk allowed vlan all` виводить VLAN 4094 на зовнішні транки або створює петлі.'
        },
        {
          term: 'Пропускна здатність Peer-Link та транзит Orphan-портів',
          detail: 'За штатної активної роботи dual-homed портів трафік хешується локально й майже не навантажує Peer-Link. Проте при втраті одного NIC на сервері або коли **orphan (single-homed) хост** підключений лише до Leaf-1, а Leaf-1 втрачає аплінки до Spine, 100% трафіку цього хоста йде через Peer-Link! Ніколи не занижуйте смугу Peer-Link (мінімум 2x 40G/100G на різних портах/оптиці).'
        },
        {
          term: 'Маршрутизація Orphan-портів і iBGP-транзит через Peer-Link (`Vlan4093`)',
          detail: 'В eBGP underlay за RFC 7938, де обидва комутатори MLAG мають спільний ASN, при повній втраті аплінків Spine на Leaf-1 комутатори Spine продовжують маршрутизувати підмережу Leaf-1 через Leaf-2. Leaf-2 ПОВИНЕН мати L3-шлях через окремий транзитний VLAN без 4094 (`Vlan4093` із `trunk group MLAGPEER` + iBGP-сесія між Leaf-1 і Leaf-2) для доставки пакетів на orphan-порти Leaf-1!'
        },
        {
          term: 'Послідовність `reload-delay mlag` проти `reload-delay non-mlag`',
          detail: 'Під час завантаження фізичні порти піднімаються на секунди раніше за збіжність BGP/EVPN/OSPF. `reload-delay mlag 300` тримає MLAG-порти в стані errdisabled до завершення синхронізації пари, а `reload-delay non-mlag` утримує L3/orphan-порти вимкненими доки таблиці маршрутизації до Spine не стабілізуються.'
        }
      ],
      architectureDetails: [
        'Механіка таймінгу `reload-delay` в EOS: під час старту Peer-1 значення `reload-delay mlag` (типово 300 с на DC-платформах) не дає Peer-1 підняти port-channel `mlag` до синхронізації по Peer-Link та збіжності маршрутизації. Значення `reload-delay non-mlag` (встановлюється >= `reload-delay mlag`, наприклад 330 с) гарантує, що одинарні orphan-хости не почнуть слати трафік у незбіжний комутатор без маршрутів до Spine.',
        'Передумови та попередження про операційні ризики: ніколи не вимикайте `Vlan4094` і не прибирайте `trunk group MLAGPEER` під живим навантаженням, а також не будуйте Peer-Link на одному нерезервованому порту 10G/25G для стійки зі 400G-аплінками. Завжди включайте щонайменше 2 фізичні лінки у `Port-Channel1000` з узгодженими таймерами LACP.',
        'Детермінована процедура відкату: збережіть знімки `show mlag detail`, `show mlag config-sanity` та `show bgp ipv4 unicast summary`. Якщо додавання транзиту `Vlan4093` або зміна `reload-delay` усередині `configure session` порушує суміжність, скасуйте сесію (`configure session <name> abort`) або негайно поверніть попередню секцію `mlag configuration`.'
      ],
      expected: 'Simulated evidence: `show mlag detail` показує `state: Active`, `peer-link: Port-Channel1000`, `reload-delay mlag: 300s (inactive)`, `reload-delay non-mlag: 330s (inactive)`, а `show bgp ipv4 unicast summary` фіксує iBGP-сусіда `10.255.253.0` (`Vlan4093`) у стані `Estab`.',
      labExercise: {
        title: 'Побудова ізольованого MLAG Peer-Link, L3-транзиту `Vlan4093` та аудит Reload-Delay',
        objectives: [
          'Переконатися, що VLAN 4094 обмежений суворо до `Port-Channel1000` через `trunk group MLAGPEER`.',
          'Довести виживаність L3-трафіку orphan-портів через `Vlan4093` при втраті аплінків Leaf-1 до Spine.'
        ],
        steps: [
          'Налаштуйте `Port-Channel1000`, `Vlan4094`, `Vlan4093` і `mlag configuration` із `reload-delay mlag 300` та `reload-delay non-mlag 330` на двох вузлах EOS.',
          'Виконайте `show vlan 4094` і переконайтеся, що учасником є ЛИШЕ `Port-Channel1000`.',
          'Підключіть orphan-хост (`10.150.0.10/24`) лише до Leaf-1, вимкніть аплінки Leaf-1 до Spine і підтвердьте неперервну досяжність зі Spine через Leaf-2 -> `Vlan4093` -> Leaf-1.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Одинарний orphan-хост на Leaf-1 втрачає 100% зв’язку щоразу, коли Leaf-1 втрачає аплінки до Spine, хоча Leaf-2 має здорові аплінки',
          causes: [
            'Відсутні виділений L3-транзитний SVI (`Vlan4093` у `trunk group MLAGPEER`) та iBGP-сесія між Leaf-1 і Leaf-2.',
            'Peer-Link пропускає лише L2-VLAN клієнтів, тому Leaf-2 відкидає L3-трафік до orphan-підмережі Leaf-1 або не має next-hop.'
          ],
          resolution: [
            'Налаштуйте `Vlan4093` у `trunk group MLAGPEER`, виділіть `/31` IP на SVI обох комутаторів і підніміть iBGP через `Vlan4093` (`next-hop-self`).',
            'Змоделюйте обрив аплінків Leaf-1 до Spine і переконайтеся, що Leaf-2 справно пересилає трафік до orphan-хостів через `Vlan4093`.'
          ]
        },
        {
          symptom: 'Після раптового перезавантаження по живленню Leaf-1 сервери на MLAG Po10 втрачають трафік на 25 секунд попри миттєве підняття лінку Po10',
          causes: [
            'Параметр `reload-delay mlag` був видалений або виставлений надто малим (наприклад, `0`), через що Leaf-1 підняв `Po10` раніше за синхронізацію Peer-Link і заповнення апаратних маршрутів Spine eBGP/EVPN.'
          ],
          resolution: [
            'Задайте `reload-delay mlag 300` і `reload-delay non-mlag 330` у `mlag configuration`, збережіть конфігурацію (`write memory`) і перевірте `show mlag detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пара MLAG, що працює на eBGP за RFC 7938, також мусить підтримувати iBGP-сесію через окремий L3 VLAN (`Vlan4093`) поверх Peer-Link?',
          a: 'Коротка відповідь: щоб гарантувати L3-маршрут для одинарних orphan-хостів та при асиметричних збоях аплінків.\n\nМеханізм: якщо Leaf-1 і Leaf-2 ділять ASN `65101`, і Leaf-1 втрачає всі аплінки до Spine, комутатори Spine все ще бачать маршрути через Leaf-2. Без L3 SVI та iBGP поверх Peer-Link (`Vlan4093` у `trunk group MLAGPEER`) у Leaf-2 відсутній L3 next-hop до orphan-підмереж на Leaf-1 (або локально вивчених L3-маршрутів), що утворює чорну діру. `Vlan4093` тримає цей транзит виключно всередині Peer-Link.',
          difficulty: 'Principal'
        },
        {
          q: 'Навіщо ізолювати VLAN `4094` за допомогою `trunk group MLAGPEER` і `no spanning-tree vlan-id 4094` замість звичайного списку дозволених VLAN?',
          a: 'Коротка відповідь: щоб STP ніколи не заблокував керуючий SVI MLAG і щоб VLAN 4094 гарантовано не просочився на сусідні транки.\n\nМеханізм: `trunk group MLAGPEER` обмежує членство VLAN `4094` виключно інтерфейсами з командою `switchport trunk group MLAGPEER` (`Port-Channel1000`), навіть якщо інші транки дозволяють `all`. Вимкнення STP для VLAN `4094` гарантує, що жодна зміна топології STP не переведе керуючий VLAN Peer-Link у стан Discarding.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Inżynieria MLAG: Trunk Group dla Peer-Link, SVI kontrolne, Reload-Delay i porty Orphan',
      designBrief: 'Zaprojektuj bezawaryjną izolację MLAG Peer-Link przez trunk group, dobierz timery reload-delay dla interfejsów MLAG oraz orphan/L3 i wyeliminuj czarne dziury w ruchu pojedynczo podłączonych hostów orphan.',
      overview: 'Arista MLAG łączy dwa niezależne przełączniki EOS w jednego logicznego partnera LACP z zachowaniem rozdzielonych płaszczyzn sterowania. Awarie produkcyjne rzadko wynikają ze złożoności składni — pojawiają się wtedy, gdy **VLAN 4094 wycieka na trunki serwerowe**, **reload-delay jest krótszy od zbieżności BGP** albo **hosty orphan** polegają na Peer-Link i tracą uplinki lub mają rozbieżny routing.',
      keyConcepts: [
        {
          term: 'Izolacja Peer-Link przez `trunk group` (`MLAGPEER`)',
          detail: 'Kontrolny VLAN `4094` (przenoszący stan MLAG, synchronizację ARP/MAC i keepalive L3) musi być rygorystycznie odizolowany za pomocą `trunk group MLAGPEER` zarówno pod `vlan 4094`, jak i na `interface Port-Channel1000` (wraz z `no spanning-tree vlan-id 4094`). Bez `trunk group` konfiguracja `switchport trunk allowed vlan all` wystawia VLAN 4094 na inne przełączniki lub zapętla go na przypadkowych trunkach.'
        },
        {
          term: 'Wymiarowanie Peer-Link i tranzyt portów Orphan',
          detail: 'W normalnym trybie dual-homed active-active ruch haszuje się lokalnie i niemal nie obciąża Peer-Link. Jednak gdy serwer straci jedną kartę NIC albo **host orphan (single-homed)** jest podpięty tylko do Leaf-1, a Leaf-1 straci uplinki do Spine, 100% jego ruchu przechodzi przez Peer-Link! Nigdy nie zaniżaj pasma Peer-Link (minimum 2x 40G/100G na osobnych portach/optyce).'
        },
        {
          term: 'Routing portów Orphan i tranzyt iBGP przez Peer-Link (`Vlan4093`)',
          detail: 'W warstwie underlay eBGP wg RFC 7938, gdzie oba liście MLAG współdzielą ASN, po utracie wszystkich uplinków Spine na Leaf-1 przełączniki Spine nadal kierują podsieć Leaf-1 przez Leaf-2. Leaf-2 MUSI posiadać ścieżkę L3 przez dedykowany VLAN tranzytowy poza 4094 (`Vlan4093` z `trunk group MLAGPEER` + sesja iBGP między Leaf-1 i Leaf-2), aby dostarczyć pakiety do portów orphan na Leaf-1!'
        },
        {
          term: 'Kolejność `reload-delay mlag` vs `reload-delay non-mlag`',
          detail: 'Podczas rozruchu porty fizyczne podnoszą się na sekundy przed ustabilizowaniem BGP/EVPN/OSPF. `reload-delay mlag 300` utrzymuje porty członkowskie MLAG w stanie errdisabled do zakończenia synchronizacji pary, a `reload-delay non-mlag` blokuje porty L3/orphan do momentu zbieżności tablic routingu.'
        }
      ],
      architectureDetails: [
        'Mechanika zegara `reload-delay` w EOS: przy starcie Peer-1 `reload-delay mlag` (domyślnie 300 s na wielu platformach DC) powstrzymuje Peer-1 przed podniesieniem grup `mlag` przed synchronizacją Peer-Link i tablic tras. `reload-delay non-mlag` (ustawiany >= `reload-delay mlag`, np. 330 s) gwarantuje, że hosty orphan nie zaczną wysyłać ruchu do niezbiegłego liścia bez tras do Spine.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wyłączaj `Vlan4094` ani nie usuwaj `trunk group MLAGPEER` podczas pracy na żywo oraz nie twórz Peer-Link z jednego niesredundantnego łącza 10G/25G dla pary z uplinkami 400G. Zawsze konfiguruj minimum 2 fizyczne łącza w `Port-Channel1000` ze spójnymi timerami LACP.',
        'Deterministyczna procedura wycofania: wykonaj migawkę `show mlag detail`, `show mlag config-sanity` i `show bgp ipv4 unicast summary`. Jeśli dodanie tranzytu `Vlan4093` lub korekta `reload-delay` w `configure session` zakłóci sąsiedztwo, przerwij sesję (`configure session <name> abort`) lub natychmiast przywróć poprzednią sekcję `mlag configuration`.'
      ],
      expected: 'Simulated evidence: `show mlag detail` raportuje `state: Active`, `peer-link: Port-Channel1000`, `reload-delay mlag: 300s (inactive)`, `reload-delay non-mlag: 330s (inactive)`, a `show bgp ipv4 unicast summary` pokazuje sąsiada iBGP `10.255.253.0` (`Vlan4093`) w stanie `Estab`.',
      labExercise: {
        title: 'Budowa izolowanego MLAG Peer-Link, tranzytu iBGP `Vlan4093` i audyt Reload-Delay',
        objectives: [
          'Zweryfikować ograniczenie VLAN 4094 wyłącznie do `Port-Channel1000` za pomocą `trunk group MLAGPEER`.',
          'Udowodnić przeżywalność ruchu L3 portów orphan przez `Vlan4093` po utracie uplinków Leaf-1 do Spine.'
        ],
        steps: [
          'Skonfiguruj `Port-Channel1000`, `Vlan4094`, `Vlan4093` oraz `mlag configuration` z `reload-delay mlag 300` i `reload-delay non-mlag 330` na dwóch węzłach EOS.',
          'Uruchom `show vlan 4094` i potwierdź, że jedynym członkiem jest `Port-Channel1000`.',
          'Podłącz hosta orphan (`10.150.0.10/24`) wyłącznie do Leaf-1, wyłącz uplinki Leaf-1 do Spine i zweryfikuj ciągłą osiągalność ze Spine przez Leaf-2 -> `Vlan4093` -> Leaf-1.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host orphan na Leaf-1 traci 100% łączności za każdym razem, gdy Leaf-1 traci uplinki Spine, mimo że Leaf-2 ma sprawne uplinki',
          causes: [
            'Brak dedykowanego tranzytowego SVI L3 (`Vlan4093` w `trunk group MLAGPEER`) oraz sesji iBGP między Leaf-1 a Leaf-2.',
            'Peer-Link przenosi wyłącznie sieci L2 VLAN dzierżawców, więc Leaf-2 odrzuca ruch L3 do podsieci orphan na Leaf-1 lub brakuje mu next-hopa.'
          ],
          resolution: [
            'Skonfiguruj `Vlan4093` w `trunk group MLAGPEER`, przydziel adresy `/31` na obu SVI i zestaw sesję iBGP przez `Vlan4093` (`next-hop-self`).',
            'Zasymuluj awarię uplinków Leaf-1 do Spine i potwierdź, że Leaf-2 płynnie przekazuje ruch do portów orphan przez `Vlan4093`.'
          ]
        },
        {
          symptom: 'Po nagłym restarcie zasilania Leaf-1 serwery na MLAG Po10 tracą ruch przez 25 sekund mimo natychmiastowego podniesienia łącza Po10',
          causes: [
            'Parametr `reload-delay mlag` został usunięty lub ustawiony zbyt nisko (np. `0`), przez co Leaf-1 podniósł `Po10` przed synchronizacją Peer-Link i załadowaniem tras Spine eBGP/EVPN do sprzętu.'
          ],
          resolution: [
            'Ustaw `reload-delay mlag 300` oraz `reload-delay non-mlag 330` w `mlag configuration`, zapisz konfigurację (`write memory`) i potwierdź w `show mlag detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego para MLAG korzystająca z eBGP wg RFC 7938 musi dodatkowo utrzymywać sesję iBGP w dedykowanym VLAN L3 (`Vlan4093`) przez Peer-Link?',
          a: 'Krótka odpowiedź: aby zagwarantować ścieżkę L3 dla pojedynczo podłączonych hostów orphan i podczas asymetrycznych awarii uplinków.\n\nMechanizm: gdy Leaf-1 i Leaf-2 współdzielą ASN `65101`, a Leaf-1 straci wszystkie uplinki do Spine, przełączniki Spine nadal kierują ruch przez Leaf-2. Bez SVI L3 i sesji iBGP przez Peer-Link (`Vlan4093` w `trunk group MLAGPEER`) Leaf-2 nie ma next-hopa L3 do podsieci orphan podpiętych wyłącznie do Leaf-1, co powoduje czarną dziurę. `Vlan4093` zamyka ten tranzyt w obrębie Peer-Link.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego izolujemy VLAN `4094` przez `trunk group MLAGPEER` i `no spanning-tree vlan-id 4094` zamiast zwykłej listy dozwolonych VLAN-ów?',
          a: 'Krótka odpowiedź: aby STP nigdy nie zablokował kontrolnego SVI MLAG oraz aby VLAN 4094 nigdy nie wyciekł na trunki serwerowe czy zewnętrzne.\n\nMechanizm: `trunk group MLAGPEER` ogranicza VLAN `4094` wyłącznie do interfejsów posiadających `switchport trunk group MLAGPEER` (`Port-Channel1000`), nawet gdy inne trunki dopuszczają `all`. Wyłączenie STP dla VLAN `4094` uniemożliwia przełączenie kontrolnego VLAN-u Peer-Link w stan Discarding podczas zmian topologii STP.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 5: arista-mlag-dual-primary-failures
  // =========================================================================
  regTopic(
    'arista-mlag-dual-primary-failures',
    {
      title: 'Split-Brain в MLAG: позасмуговий Heartbeat, відновлення Dual-Primary та Config-Sanity',
      designBrief: 'Унеможливте аварії MLAG split-brain завдяки позасмуговим keepalive-сигналам heartbeat у мережі керування, автоматичному блокуванню інтерфейсів dual-primary та проактивному аудиту config-sanity.',
      overview: 'Стан **split-brain (dual-primary)** в MLAG виникає при падінні Peer-Link, коли ОБИДВА комутатори залишаються ввімкненими. Без позасмугового шляху heartbeat обидва вузли вважають напарника мертвим, оголошують себе Primary і продовжують анонсувати однакові LACP System-ID, віртуальні MAC VARP та VTEP-адреси `Loopback1` — спричиняючи жорсткий MAC-флапінг, дублювання пакетів і 50% втрату трафіку. Додавання `peer-address heartbeat` через `vrf MGMT` разом із `dual-primary detection` перетворює катастрофічний split-brain на детерміноване перемикання.',
      keyConcepts: [
        {
          term: 'Сліпа зона внутрішньосмугового Keepalive проти позасмугового Heartbeat',
          detail: 'Основний `peer-address` (поверх `Vlan4094` через Peer-Link) поділяє фізичну долю з самим Peer-Link. Додавання `peer-address heartbeat <peer-mgmt-ip> vrf MGMT` надсилає періодичні UDP keepalive через окремий позасмуговий комутатор керування — миттєво доводячи, чи впав сусід, чи розірвався лише Peer-Link.'
        },
        {
          term: 'Затримка виявлення Dual-Primary та дія (`errdisable all-interfaces`)',
          detail: 'Налаштування `dual-primary detection delay 5 action errdisable all-interfaces` змушує **Secondary**-комутатор через 5 секунд відсутності keepalive у `Vlan4094` (за живого `MGMT` heartbeat) перевести всі фронтальні порти (крім Peer-Link і порту MGMT!) у стан errdisabled.'
        },
        {
          term: 'Автоматичне відновлення (`errdisable recovery cause mlag-dual-primary`)',
          detail: 'Після лагодження Peer-Link і відновлення `Vlan4094` заблоковані інтерфейси потребують розблокування. Без `errdisable recovery cause mlag-dual-primary` (або ручного відновлення/перезавантаження) порти залишаться в errdisabled! В EOS автовідновлення спрацьовує ЛИШЕ ПІСЛЯ повторної синхронізації MLAG.'
        },
        {
          term: 'Глобальні та портові перевірки `show mlag config-sanity`',
          detail: 'Невідповідності режиму STP, списку VLAN, L2 MTU, IGMP snooping або активного/пасивного LACP між пірами MLAG фіксуються у `show mlag config-sanity`. Ігнорування статусів `Inconsistent` викликає приховані асиметричні дропи або петлі spanning-tree.'
        }
      ],
      architectureDetails: [
        'Детермінізм Primary проти Secondary під час Split-Brain: Primary-комутатор MLAG (обраний за меншим системним MAC або `primary-priority`) залишається в роботі і пропускає весь трафік, тоді як Secondary застосовує `action errdisable all-interfaces` (залишаючи активними `Port-Channel1000` і `Management1` для відновлення й телеметрії). Натомість `action none` лише пише попередження в лог, залишаючи dual-primary активним — це небезпечно в продакшені!',
        'Передумови та попередження про операційні ризики: ніколи не маршрутизуйте `peer-address heartbeat` через Peer-Link або крізь саму фабрику даних — він ПОВИНЕН проходити через незалежний позасмуговий комутатор керування (`vrf MGMT`). Перевірте поведінку `errdisable recovery` у лабораторії до ввімкнення в продакшені.',
        'Детермінована процедура відновлення та відкату: якщо обрив Peer-Link перевів Peer-2 у стан dual-primary errdisable: 1) НІКОЛИ не вводьте вручну `no shut` на серверних портах Peer-2, доки Peer-Link ще лежить! 2) Відновіть фізичний Peer-Link (`show port-channel 1000 detailed`) і перевірте пінг по `Vlan4094`. 3) Переконайтеся, що `show mlag detail` повернувся в `Active`, і дозвольте `errdisable recovery` (або виконайте `clear mlag dual-primary recovery`).'
      ],
      expected: 'Simulated evidence: при обриві `Port-Channel1000` за активного `Management1` команда `show mlag detail` на Peer-2 за 5 секунд переходить у `State: Inactive`, `Dual primary detection: Dual primary detected`, а `show interfaces status errdisabled` показує всі клієнтські та аплінк-порти у стані `mlag-dual-primary`, поки Peer-1 безперервно пересилає трафік.',
      labExercise: {
        title: 'Позасмуговий MLAG Heartbeat і відпрацювання відмови Split-Brain',
        objectives: [
          'Налаштувати `peer-address heartbeat` у `vrf MGMT` та `dual-primary detection delay 5`.',
          'Змоделювати обрив Peer-Link, простежити блокування Secondary-портів і чисте відновлення.'
        ],
        steps: [
          'Переконайтеся, що `show mlag detail` показує здоровий стан обох каналів (`Peer address` і `Heartbeat`) на Peer-1 та Peer-2.',
          'Внесіть збій Peer-Link (у лабораторії `shutdown` на `Port-Channel1000` лише на Peer-1), залишаючи `MGMT` активним.',
          'Через 5 секунд зафіксуйте записи syslog та `show interfaces status errdisabled` на Secondary-комутаторі.',
          'Поверніть `Port-Channel1000` і переконайтеся, що `errdisable recovery cause mlag-dual-primary` піднімає порти ЛИШЕ після повернення MLAG у стан `Active`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Виявлення Dual-Primary хибно спрацьовує та вимикає Peer-2, хоча Peer-Link фізично UP',
          causes: [
            'Керуючий VLAN `4094` випадково виключений із Peer-Link або заблокований STP, тоді як `MGMT` heartbeat працює.',
            'Розбіжність MTU або ACL заблокували TCP/UDP-трафік керування `Vlan4094` між пірами.'
          ],
          resolution: [
            'Перевірте `no spanning-tree vlan-id 4094` та `trunk group MLAGPEER` на обох пірах.',
            'Протестуйте `ping 10.255.254.2 source 10.255.254.1 size 9000 df-bit` і `show mlag config-sanity`. Після відновлення `Vlan4094` переконайтеся, що `show mlag detail` показує `Heartbeat: Alive` і `State: Active`.'
          ]
        },
        {
          symptom: '`show mlag config-sanity` виявляє невідповідність `Global` або `Per-Interface` для VLAN чи LACP після додавання клієнта',
          causes: [
            'Новий VLAN, VRF SVI або port-channel `mlag <id>` додано лише на Peer-1 (або з різними дозволеними VLAN чи MTU).'
          ],
          resolution: [
            'Перегляньте точні розбіжності в розділах `Global` та `Interface` команди `show mlag config-sanity`.',
            'Синхронізуйте відсутню секцію VLAN/MTU/port-channel на Peer-2 (або запустіть CloudVision Studio / AVD) до повного очищення `config-sanity`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо Peer-Link розірвався й `dual-primary` перевів порти Peer-2 в errdisable, чому категорично не можна вручну робити `shut`/`no shut` на серверних портах Peer-2 до ремонту Peer-Link?',
          a: 'Коротка відповідь: ручне ввімкнення портів Peer-2 при несправному Peer-Link знову запускає активний split-brain і ламає сервери.\n\nМеханізм: Peer-2 не має L2-синхронізації з Peer-1 і досі оголошує той самий LACP System ID та MAC шлюзу VARP/Anycast, що й Peer-1. Підняття даунлінків змусить сервери слати 50% трафіку на ізольований острів без таблиць ARP/MAC і шляху до orphan-портів Peer-1. ЗАВЖДИ спершу відновіть `Port-Channel1000` і перевірте `show mlag` = `Active`.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка операційна різниця між `action none` та `action errdisable all-interfaces` у налаштуванні `dual-primary detection`?',
          a: 'Коротка відповідь: `action none` лише пише syslog-попередження, залишаючи split-brain активним; `action errdisable all-interfaces` детерміновано ізолює Secondary для захисту фабрики.\n\nДеталі: при `action errdisable all-interfaces` Secondary-комутатор вимикає фронтальні користувацькі й аплінк-порти (залишаючи Peer-Link та `Management1`), тож 100% LACP-трафіку і маршрутів BGP миттєво сходять на Primary без конфліктів VTEP чи VARP.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Split-Brain w MLAG: poza-pasmowy Heartbeat, odzyskiwanie Dual-Primary i Config-Sanity',
      designBrief: 'Wyeliminuj katastrofalne awarie MLAG split-brain poprzez poza-pasmowe komunikaty keepalive heartbeat w sieci zarządzania, automatyczną izolację interfejsów dual-primary oraz proaktywny audyt config-sanity.',
      overview: 'Stan **split-brain (dual-primary)** w MLAG występuje po awarii łącza Peer-Link, gdy OBA przełączniki pozostają zasilone. Bez poza-pasmowej ścieżki heartbeat oba przełączniki uznają partnera za martwego, ogłaszają się rolą Primary i nadal rozgłaszają identyczne LACP System-ID, wirtualne adresy MAC VARP oraz adresy VTEP `Loopback1` — wywołując ciężki flapping MAC, duplikację pakietów i 50% czarnych dziur. Konfiguracja `peer-address heartbeat` przez `vrf MGMT` wraz z `dual-primary detection` zmienia niekontrolowany split-brain w deterministyczne przełączenie.',
      keyConcepts: [
        {
          term: 'Ślepy punkt pasmowego Keepalive vs poza-pasmowy Heartbeat',
          detail: 'Podstawowy `peer-address` (przez `Vlan4094` na Peer-Link) dzieli fizyczne ryzyko awarii z samym łączem Peer-Link. Dodanie `peer-address heartbeat <peer-mgmt-ip> vrf MGMT` wysyła okresowe ramki UDP keepalive przez niezależną sieć zarządzania OOB — natychmiast rozróżniając awarię sąsiada od przerwania samego Peer-Link.'
        },
        {
          term: 'Opóźnienie detekcji Dual-Primary i akcja (`errdisable all-interfaces`)',
          detail: 'Ustawienie `dual-primary detection delay 5 action errdisable all-interfaces` nakazuje przełącznikowi **Secondary** po 5 sekundach braku keepalive na `Vlan4094` (przy aktywnym `MGMT` heartbeat) przełączyć wszystkie porty frontowe (z wyjątkiem Peer-Link i portu MGMT!) w stan errdisabled.'
        },
        {
          term: 'Automatyczne przywracanie (`errdisable recovery cause mlag-dual-primary`)',
          detail: 'Po naprawie Peer-Link i przywróceniu `Vlan4094` zablokowane porty wymagają odblokowania. Bez `errdisable recovery cause mlag-dual-primary` (albo ręcznej ingerencji/restartu) pozostaną w errdisabled! W EOS automatyczne odzyskiwanie uruchamia się DOPIERO PO ponownej pełnej synchronizacji MLAG.'
        },
        {
          term: 'Globalne i per-interfejsowe kontrole `show mlag config-sanity`',
          detail: 'Niezgodności trybu STP, istnienia VLAN-ów, L2 MTU, IGMP snooping czy trybu active/passive LACP między węzłami MLAG pojawiają się w `show mlag config-sanity`. Ignorowanie statusu `Inconsistent` prowadzi do ukrytych asymetrycznych strat lub pętli STP.'
        }
      ],
      architectureDetails: [
        'Determinizm Primary vs Secondary przy Split-Brain: przełącznik MLAG Primary (wybrany niższym systemowym MAC lub `primary-priority`) pozostaje w pracy obsługując cały ruch, podczas gdy Secondary egzekwuje `action errdisable all-interfaces` (utrzymując aktywne `Port-Channel1000` oraz `Management1` do odzyskiwania i telemetrii). Tryb `action none` wyłącznie loguje zdarzenie, pozostawiając aktywny split-brain — co jest groźne na produkcji!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie kieruj `peer-address heartbeat` przez Peer-Link ani przez samą sieć danych — ścieżka ta MUSI przechodzić przez niezależny przełącznik zarządzania OOB (`vrf MGMT`). Przetestuj działanie `errdisable recovery` w laboratorium przed wdrożeniem automatycznego odzyskiwania produkcyjnie.',
        'Deterministyczna procedura odzyskiwania i wycofania: jeśli zerwanie Peer-Link wprowadziło Peer-2 w stan dual-primary errdisable: 1) NIE wykonuj ręcznie `no shut` na portach serwerowych Peer-2, dopóki Peer-Link nie działa! 2) Napraw fizyczny Peer-Link (`show port-channel 1000 detailed`) i zweryfikuj ping po `Vlan4094`. 3) Potwierdź w `show mlag detail` stan `Active`, po czym pozwól zadziałać `errdisable recovery` (lub wykonaj `clear mlag dual-primary recovery`).'
      ],
      expected: 'Simulated evidence: po przerwaniu `Port-Channel1000` przy działającym `Management1` polecenie `show mlag detail` na Peer-2 w 5 sekund przechodzi na `State: Inactive`, `Dual primary detection: Dual primary detected`, a `show interfaces status errdisabled` wymienia wszystkie porty klienckie i uplinki w stanie `mlag-dual-primary`, podczas gdy Peer-1 bez zakłóceń obsługuje ruch.',
      labExercise: {
        title: 'Ćwiczenie poza-pasmowego Heartbeat MLAG i test awarii Split-Brain',
        objectives: [
          'Skonfigurować `peer-address heartbeat` w `vrf MGMT` oraz `dual-primary detection delay 5`.',
          'Zasymulować przecięcie Peer-Link, obserwując izolację interfejsów Secondary i bezpieczny powrót.'
        ],
        steps: [
          'Potwierdź w `show mlag detail`, że oba kanały (`Peer address` i `Heartbeat`) są sprawne na Peer-1 oraz Peer-2.',
          'Wywołaj przerwę Peer-Link (`shutdown` na `Port-Channel1000` wyłącznie na Peer-1 w laboratorium), utrzymując `MGMT` w pracy.',
          'Po 5 sekundach odczytaj syslog i `show interfaces status errdisabled` na przełączniku Secondary.',
          'Przywróć `Port-Channel1000` i zweryfikuj, że `errdisable recovery cause mlag-dual-primary` odblokuje porty WYŁĄCZNIE po powrocie MLAG do stanu `Active`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Detekcja Dual-Primary fałszywie zadziałała i wyłączyła Peer-2, mimo że Peer-Link jest fizycznie UP',
          causes: [
            'Kontrolny VLAN `4094` został przypadkowo odfiltrowany na Peer-Link lub zablokowany przez STP, podczas gdy `MGMT` heartbeat działał.',
            'Niezgodność MTU albo lista ACL zablokowały ruch TCP/UDP `Vlan4094` między partnerami.'
          ],
          resolution: [
            'Zweryfikuj `no spanning-tree vlan-id 4094` oraz `trunk group MLAGPEER` na obu przełącznikach.',
            'Przetestuj `ping 10.255.254.2 source 10.255.254.1 size 9000 df-bit` i `show mlag config-sanity`. Po przywróceniu sterowania Peer-Link sprawdź w `show mlag detail` status `Heartbeat: Alive` i `State: Active`.'
          ]
        },
        {
          symptom: '`show mlag config-sanity` zgłasza niezgodność `Global` lub `Per-Interface` dla sieci VLAN lub LACP po wdrożeniu nowego dzierżawcy',
          causes: [
            'Nowy VLAN, VRF SVI lub grupa `mlag <id>` zostały dodane tylko na Peer-1 (lub mają niezgodne listy VLAN na trunku albo MTU).'
          ],
          resolution: [
            'Odczytaj dokładne rozbieżności w sekcjach `Global` i `Interface` wyjścia `show mlag config-sanity`.',
            'Zsynchronizuj brakującą sekcję VLAN/MTU/port-channel na Peer-2 (lub wdróż przez CloudVision Studio / AVD), aż `config-sanity` wykaże zero niezgodności.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli łącze MLAG Peer-Link ulegnie awarii, a detekcja `dual-primary` wyłączy porty Peer-2 w tryb errdisable, dlaczego nigdy nie wolno ręcznie odbijać (`shut`/`no shut`) portów w dół przed naprawą Peer-Link?',
          a: 'Krótka odpowiedź: ręczne podniesienie portów na Peer-2 przy uszkodzonym Peer-Link ponownie uruchamia aktywny split-brain i zrywa pracę serwerów.\n\nMechanizm: Peer-2 nie ma synchronizacji L2 ze Spine-to-Peer-1, a wciąż dzieli identyczny LACP System ID oraz adres MAC bramy VARP/Anycast z Peer-1. Odblokowanie portów zmusza serwery do kierowania 50% ruchu na odizolowaną wyspę bez zsynchronizowanych tablic ARP/MAC i bez dostępu do portów orphan na Peer-1. NAJPIERW przywróć `Port-Channel1000` i potwierdź `show mlag` = `Active`.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaka jest różnica operacyjna między `action none` a `action errdisable all-interfaces` w konfiguracji `dual-primary detection`?',
          a: 'Krótka odpowiedź: `action none` wyłącznie loguje ostrzeżenie syslog, pozostawiając split-brain aktywny; `action errdisable all-interfaces` deterministycznie izoluje węzeł Secondary w celu ochrony fabryki.\n\nSzczegóły: przy `action errdisable all-interfaces` przełącznik Secondary wyłącza wszystkie przednie porty użytkowników i uplinki (zachowując Peer-Link i `Management1`), dzięki czemu 100% ruchu LACP oraz tras BGP zbiega na Primary bez kolizji VTEP czy VARP.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 6: arista-mlag-maintenance-upgrade-runbook
  // =========================================================================
  regTopic(
    'arista-mlag-maintenance-upgrade-runbook',
    {
      title: 'Runbook живого оновлення пари MLAG: Maintenance Mode, BGP GSHUT і детермінований відкат',
      designBrief: 'Виконуйте безрозривні оновлення ПЗ EOS у живій парі MLAG за допомогою профілів Maintenance Mode, BGP Graceful Shutdown (65535:0), перевірок дренування LACP і суворих перед-/післязмінних воріт.',
      overview: 'Оновлення активної пари MLAG у ЦОД без зупинки продакшн-застосунків вимагає ставлення до кожного комутатора як до окремого плавно дренованого вузла — ніколи не перезавантажувати обидва піри одночасно і не знімати живлення, поки BGP притягує північно-південний трафік. **Maintenance Mode (`maintenance`)** в Arista EOS оркеструє плавне виведення BGP (`GSHUT` спільнота `65535:0` / подовження AS-path), поетапне вимкнення інтерфейсів та детерміноване повернення після завантаження.',
      keyConcepts: [
        {
          term: 'Правило незалежного оновлення MLAG (завжди перевіряйте здоров’я пари та оновлюйте по одному)',
          detail: 'Починайте з перевірки нульового числа наявних збоїв: обидва аплінки до Spine UP, `show mlag` = `Active`, `show mlag config-sanity` чистий, відсутні критичні одинарні orphan-хости без зовнішнього резервування (попередьте власників orphan!). Повністю оновіть один комутатор і дочекайтеся ПОВНОЇ збіжності + вигрівання, перш ніж чіпати другий.'
        },
        {
          term: 'EOS Maintenance Mode (профілі `maintenance` і `quiesce`)',
          detail: 'Замість ручного вимикання 40 інтерфейсів чи різкого розриву сесій BGP, `maintenance -> unit <name>` визначає `profile bgp` (анонс спільноти `graceful-shutdown` `65535:0` / `local-preference 0` до закриття сусідств) і `profile interface` (поетапне вимкнення `Port-Channel` / аплінків після дренування маршрутів).'
        },
        {
          term: 'BGP Graceful Shutdown (RFC 8326 `65535:0`) проти жорсткого розриву сесії',
          detail: 'Коли leaf переходить у maintenance, відправлення `65535:0` повідомляє Spine та Border Leaf про перевагу альтернативного піру MLAG ДО закриття BGP TCP-сесії — усуваючи вікно втрат у 1–3 секунди між TCP FIN та оновленням віддаленого FIB.'
        },
        {
          term: 'Ворота очікування збіжності між Peer-1 і Peer-2',
          detail: 'Ніколи не починайте оновлення Peer-2, доки Peer-1 не завершить ОБИДВА таймери `reload-delay mlag` і `reload-delay non-mlag`, `show mlag` не покаже `Active` + чистий `config-sanity`, а всі сесії `show bgp evpn summary` / `show bgp ipv4 unicast summary` не повернуться в `Estab` з очікуваною кількістю префіксів.'
        }
      ],
      architectureDetails: [
        'Поводження з orphan-портами під час оновлення MLAG: сервери з подвійним підключенням плавно переходять на напарника через LACP (член `Po` падає). Одинарні orphan-хости, підключені лише до Peer-1, ВТРАТЯТЬ лінк на час перезавантаження Peer-1, якщо не використовується SSU (для підтримуваних безрозривних рестартів) або не організовано завчасний вивід застосунку.',
        'Передумови та попередження про операційні ризики: негайно перервіть вікно обслуговування, якщо `show mlag` НЕ `Active`, є будь-яка невідповідність `config-sanity`, сервери dual-homed показують лише 1 активний LACP-лінк до старту, або `show environment power` фіксує несправний БЖ. Звірте матрицю сумісності MLAG ISSU між старою і новою версіями EOS у Release Notes.',
        'Детермінована процедура відкату: завчасно завантажте старий образ `.swi` на flash і збережіть `copy running-config flash:pre-upg.cfg` + зовнішню копію. Якщо Peer-1 не проходить післяоновлювальні перевірки (брак EVPN-маршрутів, MLAG `Inactive` або втрати пакетів), залиште Peer-2 недоторканим на старому EOS, вкажіть `boot system flash:/<old-EOS.swi>` на Peer-1, відновіть `pre-upg.cfg` за потреби й перезавантажте Peer-1 у вихідний стан.'
      ],
      expected: 'Simulated evidence: перехід у `quiesce` зміщує весь LACP і BGP-трафік із `LEAF-01` на `LEAF-02` за 10 секунд із 0% втрат на dual-homed навантаженні; після ребуту `show version` підтверджує `EOS 4.33.1F`, `show mlag detail` переходить у `Active`, а `no quiesce` відновлює симетричний ECMP на обох вузлах.',
      labExercise: {
        title: 'Симульований сценарій Maintenance Mode для двовузлового MLAG та відкату',
        objectives: [
          'Налаштувати профілі `maintenance` для BGP та інтерфейсів на Leaf-1.',
          'Простежити дренування трафіку перед вимкненням портів і перевірити 0% втрат на dual-homed пінгу.'
        ],
        steps: [
          'Запустіть безперервний ICMP-потік із dual-homed сервера (`Po10`) через Leaf-1/Leaf-2 до loopback на Spine.',
          'Налаштуйте `maintenance unit` на Leaf-1 та введіть `quiesce`, відстежуючи `show maintenance` і `show bgp neighbors` на Spine.',
          'Переконайтеся у 0% втрат під час виведення Leaf-1, зімітуйте перевірки після завантаження й виконайте `no quiesce`.',
          'Задокументуйте точні критерії переривання та команди повернення завантаження, якщо Leaf-1 не пройде перевірки.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Після оновлення Leaf-1 команда `show mlag` зависає в `Negotiating` або повідомляє про несумісність версій із Leaf-2',
          causes: [
            'Занадто великий стрибок через кілька мажорних гілок EOS за один крок, що перетнув межу сумісності протоколу MLAG.',
            '`Vlan4094` або `Port-Channel1000` не розпарсилися після запуску нового образу EOS.'
          ],
          resolution: [
            'Перегляньте `show mlag detail` і `show agent logs | grep -i mlag` для точної причини неузгодженості.',
            'Перевірте матрицю MLAG ISSU в EOS Release Notes; у разі несумісності відкотіть Leaf-1 на узгоджену версію EOS або завершіть оновлення Leaf-2 лише якщо Leaf-1 стабільно тримає роботу як standby.'
          ]
        },
        {
          symptom: 'Трафік BGP продовжує йти через Leaf-1 під час дренування в maintenance попри активний `quiesce`',
          causes: [
            'Вищестоящі Spine не враховують загальновідому спільноту BGP Graceful Shutdown (`65535:0`), бо `route-map` на Spine відкидає спільноти або не налаштовано обробку `graceful-shutdown`.'
          ],
          resolution: [
            'Перевірте `show bgp neighbors <spine> advertised-routes` на наявність `65535:0` / зниженого LP і додайте розпізнавання `bgp graceful-shutdown` (або `route-map` на спільноту `65535:0` із `set local-preference 0`) на Spine до подальших робіт.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Опишіть точні ворота безпеки перед перезавантаженням ДРУГОГО піру пари MLAG під час живого оновлення EOS.',
          a: 'Коротка відповідь: ніколи не перезавантажуйте Peer-2, доки Peer-1 не завершить reload-delay, чисто не синхронізує MLAG, не відновить усі сесії BGP/EVPN і не пройде перевірку L2/L3-пересилання.\n\nЧекліст: 1) `show version` підтверджує цільовий образ EOS і розширення TerminAttr; 2) `show mlag detail` показує `State: Active`, `Negotiation status: Connected` та завершений `Reload-delay` (`inactive`); 3) `show mlag config-sanity` без глобальних/портових розбіжностей; 4) `show port-channel summary` показує кожен dual-homed LAG-учасник активним `(P)` на Peer-1; 5) `show bgp evpn summary` / `ipv4 summary` відповідають вихідній кількості префіксів; 6) `no quiesce` виконано й пройдено тест вигрівання.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому BGP Graceful Shutdown (`65535:0`) у режимі EOS Maintenance Mode безпечніший за просте виконання `shutdown` на аплінках до Spine?',
          a: 'Коротка відповідь: Graceful Shutdown переводить трафік ДО розриву TCP-сесій BGP, усуваючи короткі чорні діри на час оновлення віддаленого FIB.\n\nМеханізм: жорстке вимкнення аплінків до Spine обриває лінки миттєво, поки Spine оновлюють таблиці ECMP/BGP сотні мілісекунд або секунди. Анонс `65535:0` (або зниження local-preference / подовження AS-path) змушує Spine завчасно перевести всі кошики ECMP на здорового піра MLAG, поки Peer-1 ще коректно доставляє пакети в польоті.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Runbook aktualizacji pary MLAG na żywo: Maintenance Mode, BGP GSHUT i deterministyczny rollback',
      designBrief: 'Przeprowadzaj bezprzerwowe aktualizacje oprogramowania EOS w aktywnej parze MLAG przy użyciu profili Maintenance Mode, BGP Graceful Shutdown (65535:0), weryfikacji drenowania LACP i ścisłych bramek przed-/pozmianowych.',
      overview: 'Aktualizacja aktywnej pary MLAG w centrum danych bez przerywania pracy aplikacji wymaga traktowania każdego przełącznika jako niezależnie odwadnianego węzła — nigdy nie wolno restartować obu partnerów naraz ani zrywać zasilania, gdy BGP wciąż przyciąga ruch północ-południe. **Maintenance Mode (`maintenance`)** w Arista EOS automatyzuje płynne wycofanie BGP (społeczność `GSHUT` `65535:0` / wydłużenie AS-path), sekwencyjne wyłączanie interfejsów oraz kontrolowany powrót po restarcie.',
      keyConcepts: [
        {
          term: 'Zasada niezależnej aktualizacji MLAG (zawsze zweryfikuj zdrowie pary i aktualizuj pojedynczo)',
          detail: 'Zacznij od potwierdzenia braku jakichkolwiek usterek wstępnych: oba uplinki do Spine UP, `show mlag` = `Active`, czysty `show mlag config-sanity` i brak krytycznych niezdublowanych hostów orphan (uprzedź właścicieli!). Zaktualizuj w pełni jeden węzeł i odczekaj do PEŁNEJ zbieżności oraz wygrzania, zanim przejdziesz do drugiego.'
        },
        {
          term: 'EOS Maintenance Mode (profile `maintenance` i `quiesce`)',
          detail: 'Zamiast ręcznego zamykania 40 interfejsów czy twardego zrywania sesji BGP, `maintenance -> unit <name>` definiuje `profile bgp` (rozgłaszający społeczność `graceful-shutdown` `65535:0` / `local-preference 0` przed zamknięciem sąsiedztw) i `profile interface` (łagodne zamykanie `Port-Channel` / uplinków po wydrenowaniu tras).'
        },
        {
          term: 'BGP Graceful Shutdown (RFC 8326 `65535:0`) vs twarde zerwanie sesji',
          detail: 'Gdy liść przechodzi w tryb maintenance, wysłanie `65535:0` nakazuje Spine oraz Border Leaf preferować drugiego partnera MLAG ZANIM sesja BGP zostanie zamknięta — eliminując 1–3-sekundowe okno strat między TCP FIN a przebudową zdalnego FIB.'
        },
        {
          term: 'Bramka zbieżności między Peer-1 a Peer-2',
          detail: 'Nigdy nie aktualizuj Peer-2, dopóki Peer-1 nie ukończy OBU zegarów `reload-delay mlag` oraz `reload-delay non-mlag`, `show mlag` nie wskaże `Active` z czystym `config-sanity`, a wszystkie sesje `show bgp evpn summary` / `show bgp ipv4 unicast summary` nie wrócą do `Estab` z oczekiwaną liczbą prefiksów.'
        }
      ],
      architectureDetails: [
        'Obsługa portów orphan podczas aktualizacji MLAG: serwery dual-homed płynnie przełączają się na partnera dzięki LACP (spadek członka `Po`). Hosty orphan podpięte wyłącznie do Peer-1 UTRACĄ łącze podczas restartu Peer-1, chyba że zastosujesz SSU (dla wspieranych bezprzerwowych restartów) lub wcześniej przeniesiesz ruch aplikacji.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: natychmiast przerwij okno serwisowe, jeśli `show mlag` NIE ma stanu `Active`, występuje jakakolwiek rozbieżność `config-sanity`, serwery dual-homed mają tylko 1 aktywne łącze LACP przed startem lub `show environment power` zgłasza awarię zasilacza. Sprawdź w Release Notes macierz zgodności MLAG ISSU między wersją docelową a starą.',
        'Deterministyczna procedura wycofania: przygotuj wcześniej stary obraz `.swi` na flashu i zapisz `copy running-config flash:pre-upg.cfg` oraz kopię poza urządzeniem. Jeśli Peer-1 nie przejdzie testów po restarcie (brak tras EVPN, MLAG `Inactive` lub utrata pakietów), pozostaw Peer-2 nietknięty na starym EOS, przestaw `boot system flash:/<old-EOS.swi>` na Peer-1, przywróć w razie potrzeby `pre-upg.cfg` i zrestartuj Peer-1 do stanu wyjściowego.'
      ],
      expected: 'Simulated evidence: wejście w `quiesce` przenosi cały ruch LACP i BGP z `LEAF-01` na `LEAF-02` w ciągu 10 sekund przy 0% strat na obciążeniach dual-homed; po restarcie `show version` potwierdza `EOS 4.33.1F`, `show mlag detail` wraca do `Active`, a `no quiesce` przywraca symetryczny ECMP.',
      labExercise: {
        title: 'Symulacja procedury Maintenance Mode dla pary MLAG i wycofania',
        objectives: [
          'Skonfigurować profile `maintenance` BGP i interfejsów na Leaf-1.',
          'Zaobserwować drenowanie ruchu przed zamknięciem portów i potwierdzić brak strat w teście dual-homed.'
        ],
        steps: [
          'Uruchom ciągły strumień ICMP z serwera dual-homed (`Po10`) przez Leaf-1/Leaf-2 do adresu loopback na Spine.',
          'Skonfiguruj `maintenance unit` na Leaf-1 i włącz `quiesce`, monitorując `show maintenance` oraz `show bgp neighbors` na Spine.',
          'Potwierdź 0% ciągłych strat podczas drenowania Leaf-1, zasymuluj testy po restarcie i wykonaj `no quiesce`.',
          'Zapisz dokładne kryteria przerwania prac i polecenia powrotu do poprzedniego obrazu boot, gdyby Leaf-1 zawiódł po restarcie.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Po aktualizacji Leaf-1 polecenie `show mlag` utknęło w `Negotiating` lub zgłasza niezgodność wersji z Leaf-2',
          causes: [
            'Przeskok o zbyt wiele głównych gałęzi EOS w jednym kroku przekroczył okno kompatybilności protokołu MLAG.',
            'Konfiguracja `Vlan4094` lub `Port-Channel1000` nie załadowała się poprawnie w nowym wydaniu EOS.'
          ],
          resolution: [
            'Sprawdź `show mlag detail` oraz `show agent logs | grep -i mlag`, aby ustalić dokładny błąd negocjacji.',
            'Sprawdź macierz MLAG ISSU w Release Notes EOS; w razie niezgodności wycofaj Leaf-1 na kompatybilną wersję EOS albo dokończ aktualizację Leaf-2 tylko jeśli Leaf-1 stabilnie utrzymuje pracę.'
          ]
        },
        {
          symptom: 'Ruch BGP nadal trafia na Leaf-1 podczas drenowania mimo aktywnego stanu `quiesce`',
          causes: [
            'Przełączniki Spine nie respektują standardowej społeczności BGP Graceful Shutdown (`65535:0`), ponieważ `route-map` na Spine usuwa społeczności lub nie włączono obsługi `graceful-shutdown`.'
          ],
          resolution: [
            'Sprawdź w `show bgp neighbors <spine> advertised-routes` obecność `65535:0` / niższego LP oraz włącz na Spine obsługę `bgp graceful-shutdown` (lub `route-map` dopasowujący `65535:0` i ustawiający `local-preference 0`) przed kolejnymi oknami.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wymień dokładne bramki bezpieczeństwa egzekwowane przed restartem DRUGIEGO przełącznika pary MLAG podczas aktualizacji EOS na żywo.',
          a: 'Krótka odpowiedź: nigdy nie restartuj Peer-2, dopóki Peer-1 nie ukończy reload-delay, nie zsynchronizuje MLAG, nie podniesie wszystkich sesji BGP/EVPN i nie przejdzie testów przekazywania L2/L3.\n\nLista kontrolna: 1) `show version` potwierdza docelowy obraz EOS i rozszerzenie TerminAttr; 2) `show mlag detail` wykazuje `State: Active`, `Negotiation status: Connected` oraz wygasłe timery `Reload-delay` (`inactive`); 3) `show mlag config-sanity` ma zero błędów globalnych i portowych; 4) `show port-channel summary` potwierdza aktywność `(P)` wszystkich członków LAG dual-homed na Peer-1; 5) `show bgp evpn summary` / `ipv4 summary` zgadzają się z wyjściową liczbą tras; 6) wykonano `no quiesce` i okres wygrzewania.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego BGP Graceful Shutdown (`65535:0`) w EOS Maintenance Mode jest lepszy od zwykłego wykonania `shutdown` na uplinkach Spine?',
          a: 'Krótka odpowiedź: Graceful Shutdown przenosi ruch PRZED zamknięciem sesji TCP BGP, eliminując przejściowe czarne dziury w czasie przebudowy zdalnego FIB.\n\nMechanizm: twarde wyłączenie uplinków do Spine zrywa łącza natychmiast, podczas gdy Spine opróżnia tablice ECMP/BGP przez setki milisekund lub sekundy. Wysłanie `65535:0` (lub niższego local-preference / dłuższego AS-path) skłania Spine do płynnego przerzucenia koszyków ECMP na zdrowego partnera MLAG, gdy Peer-1 wciąż posiada ważne wpisy dla pakietów w locie.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 7: arista-mlag-vs-vpc-vs-vsx
  // =========================================================================
  regTopic(
    'arista-mlag-vs-vpc-vs-vsx',
    {
      title: 'Міжвендорний Multi-Chassis LAG: Arista MLAG проти Cisco Nexus vPC та HPE Aruba CX VSX',
      designBrief: 'Порівняйте архітектури multi-chassis LAG в Arista EOS MLAG, Cisco NX-OS vPC та HPE Aruba CX VSX — включаючи семантику peer-link, вимоги keepalive, маршрутизацію FHRP/Anycast та поведінку під час оновлень.',
      overview: 'Архітектори ЦОД у мультивендорних середовищах не мають права плутати внутрішні запобіжники **Arista MLAG**, **Cisco Nexus vPC** та **HPE Aruba CX VSX**. Усі три технології зберігають дві незалежні площини керування, показуючи серверу єдиний логічний LACP-комутатор, однак їхні правила split-brain, взаємодія L3-маршрутизації через peer-link, моделі синхронізації конфігурації та інтеграція з EVPN-VXLAN суттєво відрізняються.',
      keyConcepts: [
        {
          term: 'Розділення площин керування та вимоги до Keepalive',
          detail: 'Cisco vPC ВИМАГАЄ окремого L3-каналу `peer-keepalive` (зазвичай `vrf management`) до підняття vPC. Arista MLAG формально дозволяє роботу лише через внутрішній `Vlan4094` по Peer-Link — тому позасмуговий `peer-address heartbeat vrf MGMT` є критичною виробничою нормою, про яку часто забувають! Aruba CX VSX вимагає виділений `keepalive peer` через `vrf mgmt` поряд із ISL LAG.'
        },
        {
          term: 'Шлюз першого стрибка та L3-пересилання через Peer-Link',
          detail: 'Arista використовує **VARP** (`ip virtual-router address`) або EVPN `ip address virtual`, щоб обидва піри маршрутизували локально без проходу по Peer-Link. Cisco vPC історично потребував `peer-gateway` + `layer3 peer-router` над HSRP/VRRP або Anycast GW (`fabric forwarding anycast-gateway-mac`) в EVPN. Aruba CX VSX застосовує нативний **Active Gateway** (`active-gateway ip <ip> mac <mac>`) на кожному SVI.'
        },
        {
          term: 'Філософія синхронізації конфігурацій',
          detail: 'Arista MLAG покладається на аудит `show mlag config-sanity` (і автоматизацію CloudVision/AVD), а не на автокопіювання CLI через Peer-Link. Cisco vPC застосовує перевірки узгодженості Type-1 (блокує vPC при розбіжності) і Type-2 (лише логування). Aruba CX VSX вбудовує `vsx-sync` безпосередньо у CLI (`vsx-sync vlans bgp ospf qos`), активно передаючи дельти Primary на Secondary.'
        },
        {
          term: 'Еволюція до EVPN ESI-LAG',
          detail: 'Усі три вендори підтримують стандартний EVPN All-Active ESI-LAG (`Type-1`/`Type-4`) для повної відмови від фізичного Peer-Link/ISL у нових модулях, тоді як MLAG/vPC/VSX залишаються домінантними там, де цінується простота 2-вузлових стійок і підтримка legacy-схем.'
        }
      ],
      architectureDetails: [
        'Паритет правил запобігання петлям: Cisco vPC забороняє кадрам, що прибули по vPC Peer-Link, виходити через будь-який активний порт-учасник vPC (скидаючи петлі, якщо локальний порт vPC не впав). Arista MLAG застосовує ідентичне правило split-horizon з `Port-Channel1000` у бік `mlag`-портів, а Aruba VSX — між ISL та VSX-LAG.',
        'Передумови та попередження про операційні ризики: ніколи не переносіть звички одного вендора на інший наосліп — наприклад, звикнувши до `vsx-sync` в Aruba, на Arista EOS ви залишите Peer-2 без налаштувань без AVD/CloudVision або коміту на обидва вузли; і навпаки, ігнорування правил блокування `type-1` у Cisco vPC під час живого додавання VLAN може покласти весь vPC port-channel!',
        'Детермінована процедура відкату: тримайте вендорно-специфічні базові чеклісти (`show mlag config-sanity`, `show vpc consistency-parameters global`, `show vsx status`) у золотих runbook-ах, щоб чергові інженери ніколи не вгадували команди відновлення split-brain під час реальної аварії.'
      ],
      expected: 'Simulated evidence: на Arista EOS команда `show mlag config-sanity` попереджає про будь-який дрейф VLAN/MTU без раптової зупинки незачеплених VLAN, тоді як невідповідності Cisco vPC Type-1 миттєво переводять розбіжні vPC VLAN або порти у стан `down` до вирівнювання параметрів.',
      comparisonTable: {
        title: 'Arista EOS MLAG проти Cisco NX-OS vPC та HPE Aruba CX VSX',
        headers: [
          'Архітектурний вимір',
          'Arista EOS MLAG',
          'Cisco NX-OS vPC',
          'HPE Aruba CX VSX'
        ],
        rows: [
          [
            'Керуючий міжузловий лінк',
            '`Port-Channel` + `Vlan4094` (`trunk group`)',
            '`port-channel` (`vpc peer-link`)',
            'Inter-Switch Link (`inter-switch-link lag`)'
          ],
          [
            'Позасмуговий Keepalive',
            'Опційний у синтаксисі, ОБОВ’ЯЗКОВИЙ у проді (`peer-address heartbeat vrf MGMT`)',
            'Обов’язковий (`vpc peer-keepalive ... vrf management`)',
            'Обов’язковий (`keepalive peer ... vrf mgmt`)'
          ],
          [
            'Механізм синхронізації конфігу',
            'Лише аудит (`show mlag config-sanity`) + AVD/CVP',
            'Механізм консистентності Type-1 (зупинка) / Type-2',
            'Вбудований push (`vsx-sync` за модулями)'
          ],
          [
            'Active-Active L3-шлюз',
            'VARP (`ip virtual-router address`) / EVPN `ip address virtual`',
            'HSRP + `peer-gateway` / EVPN Anycast GW',
            'VSX `active-gateway ip <ip> mac <mac>`'
          ],
          [
            'Запобіжник Split-Brain',
            '`dual-primary detection ... action errdisable all-interfaces`',
            'Secondary зупиняє всі vPC + SVI (опція `auto-recovery`)',
            'Secondary вимикає VSX LAG (`split-recovery`)'
          ],
          [
            'Стабілізація при завантаженні',
            '`reload-delay mlag` і `reload-delay non-mlag`',
            '`delay restore` і `delay restore interface-vlan`',
            '`linkup-delay-timer`'
          ]
        ]
      },
      labExercise: {
        title: 'Порівняльна вправа з архітектури та матриці відмов MLAG/vPC/VSX',
        objectives: [
          'Зіставити кожну команду верифікації Arista MLAG з її еквівалентом у NX-OS vPC та Aruba CX VSX.',
          'Перевірити, як `show mlag config-sanity` виявляє асиметричні зміни VLAN і MTU.'
        ],
        steps: [
          'Складіть таблицю перекладу для peer-link, позасмугового keepalive, active-active шлюзу, reload-delay і поведінки split-brain для всіх трьох вендорів.',
          'У двовузловій лабораторії Arista EOS налаштуйте MLAG + VARP і навмисно додайте VLAN 333 лише на Peer-1.',
          'Виконайте `show mlag config-sanity`, зафіксуйте точне попередження та усуньте розбіжність симетричною конфігурацією чи через AVD.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інженер після досвіду з Aruba CX VSX додає VLAN 250 на Arista Leaf-1, вважаючи що він сам реплікується на Leaf-2, що спричиняє 50% втрат',
          causes: [
            'Arista EOS MLAG не використовує автореплікацію `vsx-sync` поверх Peer-Link; VLAN 250 існує лише на Leaf-1, а Leaf-2 відкидає кадри VLAN 250 від dual-homed серверів.'
          ],
          resolution: [
            'Запустіть `show mlag config-sanity`, щоб миттєво виявити відсутній VLAN 250 на Leaf-2.',
            'Розгорніть VLAN 250 симетрично на обох комутаторах (бажано через CloudVision Studios або `network_services` YAML в Arista AVD).'
          ]
        },
        {
          symptom: 'Інженер із Cisco NX-OS розгортає Arista MLAG без `peer-address heartbeat`, оскільки CLI EOS прийняв конфіг без помилок',
          causes: [
            'На відміну від NX-OS vPC (який блокує підняття без `peer-keepalive`), EOS дозволяє активувати MLAG лише через внутрішній `Vlan4094`, залишаючи пару беззахисною до split-brain.'
          ],
          resolution: [
            'Негайно додайте `peer-address heartbeat <peer-mgmt-ip> vrf MGMT` та `dual-primary detection delay 5 action errdisable all-interfaces` на всіх парах MLAG.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Arista MLAG вимагає особливої інженерної дисципліни щодо `peer-address heartbeat` порівняно з Cisco Nexus vPC і Aruba CX VSX?',
          a: 'Коротка відповідь: Cisco vPC і Aruba VSX відмовляються повноцінно підніматися без налаштованого позасмугового keepalive, тоді як Arista EOS дозволяє MLAG працювати лише через `Vlan4094` — створюючи приховану пастку split-brain, якщо про це забути.\n\nДеталі: без `peer-address heartbeat <mgmt-ip> vrf MGMT` та `dual-primary detection` вихід із ладу Peer-Link змушує обидва лифи вважати партнера мертвим, що веде до двох Primary і дублювання LACP/VARP/VTEP. Завжди закладайте позасмуговий heartbeat + `dual-primary detection` у базові шаблони EOS.',
          difficulty: 'Architect'
        },
        {
          q: 'Як відрізняється синхронізація конфігурацій у Arista MLAG, Cisco vPC та HPE Aruba CX VSX?',
          a: 'Коротка відповідь: Arista виконує аудит (`config-sanity`) без автопушу, Cisco перевіряє узгодженість Type-1/Type-2 (блокуючи розбіжності Type-1), а Aruba VSX нативно реплікує вибрані секції через `vsx-sync`.\n\nАрхітектурний наслідок: Arista спирається на зовнішню декларативну оркестрацію (CloudVision Studios або Arista AVD) як єдине джерело істини замість прихованої p2p-синхронізації — це не дає одному пошкодженому комутатору автоматично скопіювати помилку CLI на сусіда.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Międzyplatformowy Multi-Chassis LAG: Arista MLAG vs Cisco Nexus vPC vs HPE Aruba CX VSX',
      designBrief: 'Porównaj architektury multi-chassis LAG w Arista EOS MLAG, Cisco NX-OS vPC i HPE Aruba CX VSX — obejmując semantykę peer-link, wymogi keepalive, routing FHRP/Anycast oraz zachowanie podczas aktualizacji.',
      overview: 'Architekci centrów danych w środowiskach wielodostawcowych nie mogą mylić wewnętrznych mechanizmów ochronnych **Arista MLAG**, **Cisco Nexus vPC** i **HPE Aruba CX VSX**. Wszystkie trzy zachowują dwie niezależne płaszczyzny sterowania, prezentując serwerom pojedynczy logiczny przełącznik LACP, lecz ich reguły split-brain, zachowanie routingu L3 przez peer-link, modele synchronizacji konfiguracji oraz integracja z EVPN-VXLAN istotnie się różnią.',
      keyConcepts: [
        {
          term: 'Separacja płaszczyzny sterowania i wymogi Keepalive',
          detail: 'Cisco vPC WYMAGA osobnej ścieżki L3 `peer-keepalive` (zwykle `vrf management`) przed podniesieniem vPC. Arista MLAG składniowo dopuszcza sam wewnętrzny `Vlan4094` przez Peer-Link — co czyni poza-pasmowy `peer-address heartbeat vrf MGMT` kluczową dobrą praktyką, o której inżynierowie często zapominają! Aruba CX VSX wymusza dedykowany `keepalive peer` w `vrf mgmt` obok ISL LAG.'
        },
        {
          term: 'Brama pierwszego przeskoku i przekazywanie L3 przez Peer-Link',
          detail: 'Arista stosuje **VARP** (`ip virtual-router address`) lub EVPN `ip address virtual`, dzięki czemu oba węzły routują lokalnie bez przechodzenia przez Peer-Link. Cisco vPC historycznie wymagało `peer-gateway` + `layer3 peer-router` nad HSRP/VRRP albo Anycast GW (`fabric forwarding anycast-gateway-mac`) w EVPN. Aruba CX VSX używa natywnego **Active Gateway** (`active-gateway ip <ip> mac <mac>`) na każdym SVI.'
        },
        {
          term: 'Filozofia synchronizacji konfiguracji',
          detail: 'Arista MLAG polega na detekcji `show mlag config-sanity` (oraz automatyzacji CloudVision/AVD) zamiast wypychania CLI przez Peer-Link. Cisco vPC egzekwuje kontrolę spójności Type-1 (zawiesza vPC przy niezgodności) i Type-2 (tylko logowanie). Aruba CX VSX wbudowuje `vsx-sync` bezpośrednio w CLI (`vsx-sync vlans bgp ospf qos`), aktywnie wypychając zmiany z Primary na Secondary.'
        },
        {
          term: 'Ewolucja w kierunku EVPN ESI-LAG',
          detail: 'Wszyscy trzej dostawcy wspierają oparty na standardach EVPN All-Active ESI-LAG (`Type-1`/`Type-4`), który całkowicie eliminuje fizyczny Peer-Link/ISL w nowych podach, podczas gdy MLAG/vPC/VSX dominują tam, gdzie ceniona jest prostota par 2-przełącznikowych i obsługa starszych obciążeń.'
        }
      ],
      architectureDetails: [
        'Równoważność reguł unikania pętli: Cisco vPC blokuje ramki przychodzące przez vPC Peer-Link przed wyjściem przez aktywny port członkowski vPC (zapobiegając pętlom, dopóki lokalny port vPC nie padnie). Arista MLAG stosuje identyczną regułę split-horizon z `Port-Channel1000` w stronę portów `mlag`, a Aruba VSX między ISL a VSX-LAG.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie przenoś bezrefleksyjnie nawyków od innego dostawcy — np. przyzwyczajenie do `vsx-sync` z Aruby sprawi, że na Arista EOS zostawisz Peer-2 bez konfiguracji, jeśli nie użyjesz AVD/CloudVision lub symetrycznych wdrożeń; z kolei zlekceważenie zawieszenia `type-1` w Cisco vPC podczas dodawania VLAN na żywo może położyć cały vPC port-channel!',
        'Deterministyczna procedura wycofania: utrzymuj dedykowane listy kontrolne dla każdego dostawcy (`show mlag config-sanity`, `show vpc consistency-parameters global`, `show vsx status`) w procedurach operacyjnych, aby dyżurni inżynierowie nigdy nie zgadywali komend ratunkowych split-brain w trakcie awarii.'
      ],
      expected: 'Simulated evidence: na Arista EOS polecenie `show mlag config-sanity` ostrzega o dowolnym dryfie VLAN/MTU bez nagłego zawieszania działających sieci VLAN, podczas gdy niezgodności Cisco vPC Type-1 natychmiast przełączają niezgodne VLAN-y lub porty vPC w stan `down` do czasu wyrównania parametrów.',
      comparisonTable: {
        title: 'Arista EOS MLAG vs Cisco NX-OS vPC vs HPE Aruba CX VSX',
        headers: [
          'Wymiar architektoniczny',
          'Arista EOS MLAG',
          'Cisco NX-OS vPC',
          'HPE Aruba CX VSX'
        ],
        rows: [
          [
            'Łącze kontrolne pary',
            '`Port-Channel` + `Vlan4094` (`trunk group`)',
            '`port-channel` (`vpc peer-link`)',
            'Inter-Switch Link (`inter-switch-link lag`)'
          ],
          [
            'Poza-pasmowy Keepalive',
            'Opcjonalny składniowo, OBOWIĄZKOWY na produkcji (`peer-address heartbeat vrf MGMT`)',
            'Obowiązkowy (`vpc peer-keepalive ... vrf management`)',
            'Obowiązkowy (`keepalive peer ... vrf mgmt`)'
          ],
          [
            'Mechanizm synchronizacji',
            'Tylko audyt (`show mlag config-sanity`) + AVD/CVP',
            'Silnik spójności Type-1 (zawiesza) / Type-2',
            'Wbudowane wypychanie (`vsx-sync` per moduł)'
          ],
          [
            'Brama L3 Active-Active',
            'VARP (`ip virtual-router address`) / EVPN `ip address virtual`',
            'HSRP + `peer-gateway` / EVPN Anycast GW',
            'VSX `active-gateway ip <ip> mac <mac>`'
          ],
          [
            'Ochrona Split-Brain',
            '`dual-primary detection ... action errdisable all-interfaces`',
            'Secondary zawiesza wszystkie vPC + SVI (opcja `auto-recovery`)',
            'Secondary wyłącza grupy VSX LAG (`split-recovery`)'
          ],
          [
            'Stabilizacja przy rozruchu',
            '`reload-delay mlag` i `reload-delay non-mlag`',
            '`delay restore` i `delay restore interface-vlan`',
            '`linkup-delay-timer`'
          ]
        ]
      },
      labExercise: {
        title: 'Porównanie architektury oraz macierzy awarii MLAG/vPC/VSX',
        objectives: [
          'Zmapować każdą komendę weryfikacyjną Arista MLAG na jej odpowiednik w NX-OS vPC i Aruba CX VSX.',
          'Sprawdzić, jak `show mlag config-sanity` wychwytuje asymetryczne edycje VLAN i MTU.'
        ],
        steps: [
          'Przygotuj zestawienie porównawcze dla peer-link, poza-pasmowego keepalive, bramy active-active, reload-delay oraz zachowania split-brain dla wszystkich trzech dostawców.',
          'W dwuwęzłowym laboratorium Arista EOS skonfiguruj MLAG + VARP i celowo dodaj VLAN 333 wyłącznie na Peer-1.',
          'Uruchom `show mlag config-sanity`, zweryfikuj dokładny komunikat ostrzegawczy i usuń niezgodność przez symetryczną konfigurację lub AVD.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Inżynier przenoszący nawyki z Aruba CX VSX dodaje VLAN 250 na Arista Leaf-1, zakładając automatyczną synchronizację na Leaf-2, co powoduje 50% strat',
          causes: [
            'Arista EOS MLAG nie używa automatycznej replikacji `vsx-sync` po Peer-Link; VLAN 250 istnieje tylko na Leaf-1, a Leaf-2 odrzuca ramki VLAN 250 z serwerów dual-homed.'
          ],
          resolution: [
            'Uruchom `show mlag config-sanity`, aby natychmiast wskazać brakujący VLAN 250 na Leaf-2.',
            'Wdróż VLAN 250 spójnie na obu przełącznikach (najlepiej przez CloudVision Studios albo `network_services` YAML w Arista AVD).'
          ]
        },
        {
          symptom: 'Inżynier ze świata Cisco NX-OS wdraża Arista MLAG bez `peer-address heartbeat`, ponieważ CLI EOS przyjęło konfigurację bez błędu',
          causes: [
            'W przeciwieństwie do NX-OS vPC (który blokuje podniesienie bez `peer-keepalive`), EOS pozwala uruchomić MLAG wyłącznie przez pasmowy `Vlan4094`, wystawiając parę na split-brain.'
          ],
          resolution: [
            'Natychmiast dodaj `peer-address heartbeat <peer-mgmt-ip> vrf MGMT` oraz `dual-primary detection delay 5 action errdisable all-interfaces` na wszystkich parach MLAG.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Arista MLAG wymaga szczególnej dyscypliny przy konfiguracji `peer-address heartbeat` w porównaniu do Cisco Nexus vPC oraz Aruba CX VSX?',
          a: 'Krótka odpowiedź: Cisco vPC i Aruba VSX nie uruchomią się poprawnie bez poza-pasmowego keepalive, podczas gdy Arista EOS pozwala podnieść MLAG wyłącznie na `Vlan4094` — tworząc cichą pułapkę split-brain, jeśli się o tym zapomni.\n\nSzczegóły: bez `peer-address heartbeat <mgmt-ip> vrf MGMT` i `dual-primary detection` awaria łącza Peer-Link sprawia, że oba liście uznają się za jedynego aktywnego partnera, wywołując kolizje LACP/VARP/VTEP. Zawsze traktuj poza-pasmowy heartbeat + `dual-primary detection` jako element obowiązkowy w szablonach produkcyjnych EOS.',
          difficulty: 'Architect'
        },
        {
          q: 'Czym różni się synchronizacja konfiguracji między Arista MLAG, Cisco vPC i Aruba CX VSX?',
          a: 'Krótka odpowiedź: Arista wyłącznie audytuje (`config-sanity`) bez automatycznego wypychania, Cisco weryfikuje spójność Type-1/Type-2 (zawieszając błędy Type-1), a Aruba VSX natywnie wypycha wybrane bloki konfiguracji przez `vsx-sync`.\n\nKonsekwencja architektoniczna: Arista stawia na zewnętrzną deklaratywną orkiestrację (CloudVision Studios lub Arista AVD) jako jedyne źródło prawdy zamiast ukrytej synchronizacji między węzłami — zapobiegając powieleniu błędnej zmiany CLI na sąsiedni przełącznik.',
          difficulty: 'Principal'
        }
      ]
    }
  );


  // =========================================================================
  // TOPIC 8: arista-ospf-vs-ebgp-underlay
  // =========================================================================
  regTopic(
    'arista-ospf-vs-ebgp-underlay',
    {
      title: 'Underlay OSPF проти eBGP у фабриці Leaf-Spine EOS: таймери, BFD, редистрибуція і масштаб',
      designBrief: 'Порівняйте OSPF та eBGP за RFC 7938 як underlay-протокол на Arista EOS — радіус ураження SPF, пастка reference-bandwidth, збіжність BFD, ризики редистрибуції та масштабування на кілька модулів.',
      overview: 'Хоча канонічна гіперскейл-архітектура Arista використовує **eBGP за RFC 7938** (із ненумерованими лінками RFC 5549 або без них), корпоративні команди часто запитують, чи не простіший **OSPF** для менших фабрик 2-Spine/8-Leaf. Правильний вибір вимагає зважити простоту link-state у OSPF та пастку базової reference-bandwidth 100M проти чіткої ізоляції відмов, меж політик і єдиної операційної площини underlay/overlay в eBGP.',
      keyConcepts: [
        {
          term: 'Радіус ураження SPF проти ізоляції path-vector у BGP',
          detail: 'В OSPF Area 0 один нестабільний point-to-point лінк запускає лавину Type-1 Router LSA і повний перерахунок SPF на кожному лифі та спайні зони (вимагає тюнінгу `timers throttle spf`). В eBGP за RFC 7938 збій лінку поширює локалізовані повідомлення `UPDATE`/`WITHDRAW` зі строгим захистом від петель по ASN і без синхронізації бази LSDB.'
        },
        {
          term: 'Пастка `auto-cost reference-bandwidth` в OSPF на 10G/25G/100G/400G',
          detail: 'EOS OSPF за замовчуванням встановлює `auto-cost reference-bandwidth` у **100 Mbps** — тобто лінки 10G, 25G, 100G та 400G отримують однакову метрику `1`! Без налаштування `auto-cost reference-bandwidth 1000000` (1 Tbps) або `4000000` OSPF сліпо балансує трафік порівну між 10G та 100G каналами.'
        },
        {
          term: 'OSPF `network point-to-point` і прискорення BFD',
          detail: 'Звичайні Ethernet-інтерфейси в OSPF за замовчуванням мають тип мережі `broadcast` — втрачаючи 40 секунд на вибори DR/BDR! Завжди вмикайте `ip ospf network point-to-point` та `ip ospf bfd` (або `bfd default`) на кожному маршрутизованому лінку фабрики для субсекундного виявлення обриву.'
        },
        {
          term: 'Заборона редистрибуції клієнтських маршрутів у Underlay фабрики',
          detail: 'Underlay переносить ВИКЛЮЧНО `/32` адреси Loopback0/Loopback1 і транспортні point-to-point лінки (зазвичай < 500 маршрутів). Редистрибуція клієнтських SVI чи зовнішніх маршрутів BGP у underlay OSPF спричиняє шторм SPF і зворотні петлі маршрутизації.'
        }
      ],
      architectureDetails: [
        'Перевага єдиного протоколу з eBGP: у фабриці EVPN-VXLAN ви ВЖЕ зобов’язані тримати BGP для EVPN (`address-family evpn`). Використання eBGP також і для underlay (`address-family ipv4`) означає один демон маршрутизації (`Bgp`), єдиний BFD і природне масштабування без супроводу додаткового IGP-демона (`Ospf`) та фільтрів редистрибуції.',
        'Передумови та попередження про операційні ризики: під час міграції з OSPF underlay на eBGP або зміни `reference-bandwidth` у OSPF НІКОЛИ не змінюйте `auto-cost reference-bandwidth` лише на половині комутаторів — асиметричні метрики між лифами й спайнами викличуть субоптимальні шляхи або деградацію ECMP. Завжди синхронізуйте `maximum-paths 8 ecmp 8` (за кількістю Spine) і в OSPF, і в BGP.',
        'Детермінована процедура відкату: до зміни reference bandwidth чи таймерів OSPF зафіксуйте `show ip ospf neighbor`, `show ip ospf database` і `show ip route`. Вносьте правки у `configure session` із `commit timer` або тримайте OSPF з вищою адміністративною відстанню (AD 110) на час перевірки досяжності Loopback через eBGP (AD 20) перед чистим видаленням OSPF.'
      ],
      expected: 'Simulated evidence: на 4-спайновій Clos-фабриці з `ip ospf network point-to-point` і `auto-cost reference-bandwidth 4000000` команда `show ip ospf neighbor` пропускає DR/BDR (`FULL/-`), `show bfd peers` показує `Up` (`50ms x 3`), а `show ip route 10.255.1.12/32` встановлює 4 симетричні шляхи ECMP.',
      comparisonTable: {
        title: 'Порівняння Underlay в Arista EOS: OSPF Area 0 проти RFC 7938 eBGP',
        headers: [
          'Критерій проєктування',
          'Underlay OSPFv2',
          'Underlay eBGP (RFC 7938 / RFC 5549)'
        ],
        rows: [
          [
            'Демони площини керування',
            '2 демони (`Ospf` + `Bgp` для EVPN)',
            '1 демон (`Bgp` обслуговує і underlay, і EVPN)'
          ],
          [
            'Радіус ураження відмови',
            'Лавина LSA по всій зоні + SPF на всіх вузлах',
            'Локалізований BGP update; ASN Spine блокує петлі'
          ],
          [
            'Витрати на адресацію',
            'Вимагає `/30` або `/31` IPv4 (якщо не OSPFv3)',
            'Підтримує ненумерований RFC 5549 без `/31`'
          ],
          [
            'Пастка метрик 100G/400G',
            'Базова 100M ref-bw прирівнює 10G=400G без тюнінгу',
            'Лічильник кроків AS-path (природний симетричний Clos ECMP)'
          ],
          [
            'Політики та фільтрація префіксів',
            'Мінімальна всередині єдиної зони (Area 0)',
            'Повна фільтрація `route-map`/`prefix-list` на кожному хопі'
          ],
          [
            'Стеля масштабування / Multi-Pod',
            'Деградує при рості LSDB/вузлів >100–200 комутаторів',
            'Перевірено до тисяч лифів (гіперскейл Clos)'
          ]
        ]
      },
      labExercise: {
        title: 'Лабораторія Reference Bandwidth у OSPF проти збіжності eBGP Underlay',
        objectives: [
          'Продемонструвати помилку ECMP при `reference-bandwidth 100` у OSPF на змішаних лінках 10G/100G.',
          'Перевірити швидкість збіжності `ip ospf network point-to-point` + BFD проти RFC 7938 eBGP.'
        ],
        steps: [
          'Налаштуйте underlay 2-Spine, 2-Leaf на OSPF зі стандартними параметрами й огляньте `show ip ospf interface` (зафіксуйте очікування DR/BDR та вартість `10` або `1`).',
          'Додайте `ip ospf network point-to-point` і `auto-cost reference-bandwidth 4000000` на всіх вузлах; переконайтеся, що `show ip ospf neighbor` не обирає DR/BDR.',
          'Порівняйте обсяг маршрутів, кількість активних демонів (`show processes top once`) і час відновлення з eBGP RFC 5549 underlay.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Лиф порівну балансує VXLAN-трафік через повільний резервний лінк 10G та три швидкі аплінки 100G до Spine у OSPF',
          causes: [
            'Стандартна `auto-cost reference-bandwidth 100` надала як 10G, так і 100G лінкам однакову вартість OSPF `1`.'
          ],
          resolution: [
            'Налаштуйте `auto-cost reference-bandwidth 4000000` (4 Tbps) узгоджено на ВСІХ OSPF-маршрутизаторах, щоб 400G=10, 100G=40, а 10G=400, відновивши правильний пріоритет шляхів.'
          ]
        },
        {
          symptom: 'Збіжність фабрики OSPF займає >40 секунд при піднятті нового лінку leaf-spine',
          causes: [
            'Маршрутизовані інтерфейси лишилися в типі мережі `broadcast`, запускаючи таймер Wait і вибори DR/BDR на `/31` лінках.'
          ],
          resolution: [
            'Додайте `ip ospf network point-to-point` на всіх маршрутизованих аплінках leaf-spine і увімкніть `ip ospf bfd` для субсекундної збіжності.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Arista рекомендує eBGP (RFC 7938) замість OSPF для underlay EVPN-VXLAN фабрик навіть у середніх ЦОД?',
          a: 'Коротка відповідь: єдиний протокол маршрутизації (`Bgp`) для underlay і EVPN overlay, нативне масштабування без `/31` за RFC 5549 і жорстко обмежений радіус ураження.\n\nДеталі: оскільки EVPN уже потребує BGP, додавання OSPF створює другий протокол площини керування, флуд LSDB при флапах лінків, ризики DR/BDR та ручну адресацію `/31`. eBGP ізолює оновлення по хопах, використовує спільний ASN на Spine проти розвороту трафіку leaf-spine-leaf і дає повний контроль політиками.',
          difficulty: 'Principal'
        },
        {
          q: 'Якщо замовник наполягає на OSPF як underlay для EOS-фабрики, які три налаштування з першого дня запобігають типовим збоям?',
          a: 'Коротка відповідь: задайте `auto-cost reference-bandwidth 4000000` (або `1000000`), примусово виставте `ip ospf network point-to-point` на всіх лінках фабрики та увімкніть `passive-interface default` + `bfd default`.\n\nНавіщо: базові 100 Mbps зрівнюють вартості 10G/100G/400G; режим broadcast марнує 40 с на DR; а `passive-interface default` блокує небажані сусідства на клієнтських SVI, поки BFD забезпечує миттєву детекцію відмов.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Underlay OSPF vs eBGP w fabryce Leaf-Spine EOS: timery, BFD, redystrybucja i skala',
      designBrief: 'Porównaj OSPF i eBGP wg RFC 7938 jako warstwę underlay w Arista EOS — analizując zasięg przeliczeń SPF, pułapki reference-bandwidth, zbieżność BFD, zagrożenia redystrybucji i skalowanie wielopodowe.',
      overview: 'Choć kanoniczny projekt hyperscale Arista wykorzystuje **eBGP wg RFC 7938** (z nienumerowanymi łączami RFC 5549 lub bez nich), zespoły korporacyjne często rozważają **OSPF** w mniejszych fabrykach 2-Spine/8-Leaf. Trafna decyzja wymaga zestawienia prostoty protokołu link-state i pułapki domyślnej przepustowości odniesienia 100M z izolacją awarii, kontrolą polityk oraz jednolitą obsługą underlay/overlay w eBGP.',
      keyConcepts: [
        {
          term: 'Promień rażenia SPF vs izolacja wektora ścieżki w BGP',
          detail: 'W OSPF Area 0 pojedynczy niestabilny link point-to-point wyzwala rozgłaszanie Type-1 Router LSA i pełne przeliczenie SPF na każdym liściu i spinie w obszarze (wymagając strojenia `timers throttle spf`). W eBGP wg RFC 7938 awarie propagują lokalnie komunikaty `UPDATE`/`WITHDRAW` z wbudowaną ochroną przed pętlami ASN i bez wspólnej bazy LSDB.'
        },
        {
          term: 'Pułapka `auto-cost reference-bandwidth` OSPF na 10G/25G/100G/400G',
          detail: 'EOS OSPF domyślnie ustawia `auto-cost reference-bandwidth` na **100 Mbps** — przez co łącza 10G, 25G, 100G i 400G wyliczają identyczny koszt `1`! Bez ustawienia `auto-cost reference-bandwidth 1000000` (1 Tbps) albo `4000000` OSPF ślepo rozkłada ruch po równo na łącza 10G i 100G.'
        },
        {
          term: 'OSPF `network point-to-point` i przyspieszenie BFD',
          detail: 'Interfejsy Ethernet w OSPF domyślnie używają typu sieci `broadcast` — marnując 40 sekund na elekcje DR/BDR! Zawsze konfiguruj `ip ospf network point-to-point` oraz `ip ospf bfd` (lub `bfd default`) na każdym łączu routowanym fabryki dla subsekundowej detekcji awarii.'
        },
        {
          term: 'Zakaz redystrybucji tras dzierżawców do warstwy Underlay',
          detail: 'Warstwa underlay przenosi WYŁĄCZNIE prefiksy `/32` Loopback0/Loopback1 oraz łącza transportowe point-to-point (zwykle < 500 tras). Redystrybucja SVI dzierżawców lub zewnętrznych tras BGP do OSPF underlay wywołuje ciągłe SPF i pętle routingu.'
        }
      ],
      architectureDetails: [
        'Przewaga jednego protokołu z eBGP: w sieci EVPN-VXLAN i TAK musisz uruchomić BGP dla EVPN (`address-family evpn`). Użycie eBGP także dla warstwy underlay (`address-family ipv4`) daje jeden demon routingu (`Bgp`), wspólne BFD i naturalne skalowanie bez utrzymywania osobnego demona IGP (`Ospf`) i filtrów redystrybucji.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przy migracji istniejącego underlay OSPF na eBGP lub zmianie `reference-bandwidth` NIGDY nie zmieniaj `auto-cost reference-bandwidth` tylko na połowie przełączników — asymetryczne metryki między liśćmi i spinami wywołają suboptymalne trasy lub utratę ECMP. Zawsze ustawiaj `maximum-paths 8 ecmp 8` (zgodnie z liczbą Spine) zarówno w OSPF, jak i BGP.',
        'Deterministyczna procedura wycofania: przed modyfikacją reference-bandwidth lub timerów OSPF zapisz `show ip ospf neighbor`, `show ip ospf database` oraz `show ip route`. Wdrażaj zmiany w `configure session` z `commit timer` lub utrzymuj OSPF z wyższym dystansem administracyjnym (110), testując osiągalność Loopback po eBGP (AD 20) przed usunięciem OSPF.'
      ],
      expected: 'Simulated evidence: w fabryce Clos z 4 przełącznikami Spine przy `ip ospf network point-to-point` i `auto-cost reference-bandwidth 4000000` polecenie `show ip ospf neighbor` pomija DR/BDR (`FULL/-`), `show bfd peers` zgłasza `Up` (`50ms x 3`), a `show ip route 10.255.1.12/32` instaluje 4 symetryczne ścieżki ECMP.',
      comparisonTable: {
        title: 'Porównanie Underlay w Arista EOS: OSPF Area 0 vs RFC 7938 eBGP',
        headers: [
          'Kryterium projektowe',
          'OSPFv2 Underlay',
          'eBGP Underlay (RFC 7938 / RFC 5549)'
        ],
        rows: [
          [
            'Demony płaszczyzny sterowania',
            '2 demony (`Ospf` + `Bgp` dla EVPN)',
            '1 demon (`Bgp` obsługuje underlay + EVPN)'
          ],
          [
            'Promień rażenia awarii',
            'Rozgłaszanie LSA w całym obszarze + SPF na każdym węźle',
            'Ograniczona aktualizacja BGP; ASN Spine blokuje odbicia'
          ],
          [
            'Narzut adresacji',
            'Wymaga podsieci `/30` lub `/31` IPv4 (poza OSPFv3)',
            'Obsługuje nienumerowany RFC 5549 bez `/31`'
          ],
          [
            'Pułapka metryk 100G/400G',
            'Domyślne 100M ref-bw zrównuje 10G=400G bez strojenia',
            'Długość AS-path (naturalnie symetryczny Clos ECMP)'
          ],
          [
            'Polityki i filtrowanie prefiksów',
            'Minimalne wewnątrz jednego obszaru (Area 0)',
            'Pełne filtrowanie `route-map`/`prefix-list` na każdym skoku'
          ],
          [
            'Limit skali / Multi-Pod',
            'Degraduje przy wzroście LSDB/węzłów >100–200 przełączników',
            'Sprawdzone do tysięcy liści (hyperscale Clos)'
          ]
        ]
      },
      labExercise: {
        title: 'Laboratorium Reference Bandwidth w OSPF vs zbieżność eBGP Underlay',
        objectives: [
          'Zademonstrować błąd ECMP przy `reference-bandwidth 100` w OSPF na mieszanych łączach 10G/100G.',
          'Zweryfikować szybkość zbieżności `ip ospf network point-to-point` + BFD wobec eBGP RFC 7938.'
        ],
        steps: [
          'Skonfiguruj warstwę underlay 2-Spine, 2-Leaf z domyślnym OSPF i sprawdź `show ip ospf interface` (obserwuj oczekiwanie DR/BDR i koszt `10` lub `1`).',
          'Dodaj `ip ospf network point-to-point` i `auto-cost reference-bandwidth 4000000` na wszystkich węzłach; sprawdź w `show ip ospf neighbor` brak elekcji DR/BDR.',
          'Porównaj skalę tras, liczbę aktywnych demonów (`show processes top once`) oraz czas przełączenia względem eBGP RFC 5549.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Liść rozkłada ruch VXLAN po równo na wolne łącze zapasowe 10G oraz trzy szybkie uplinki 100G do Spine w OSPF',
          causes: [
            'Domyślne `auto-cost reference-bandwidth 100` nadało zarówno łączom 10G, jak i 100G identyczny koszt OSPF `1`.'
          ],
          resolution: [
            'Skonfiguruj `auto-cost reference-bandwidth 4000000` (4 Tbps) spójnie na WSZYSTKICH routerach OSPF, aby 400G=10, 100G=40, a 10G=400, przywracając deterministyczny wybór ścieżki.'
          ]
        },
        {
          symptom: 'Zbieżność sieci OSPF trwa >40 sekund przy podnoszeniu nowego łącza leaf-spine',
          causes: [
            'Interfejsy routowane pozostały w domyślnym trybie `broadcast`, wymuszając timer Wait oraz wybory DR/BDR na łączach `/31`.'
          ],
          resolution: [
            'Dodaj `ip ospf network point-to-point` na wszystkich routowanych uplinkach leaf-spine oraz włącz `ip ospf bfd` dla subsekundowej zbieżności.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Arista zaleca eBGP (RFC 7938) zamiast OSPF w warstwie underlay fabryk EVPN-VXLAN nawet w średnich centrach danych?',
          a: 'Krótka odpowiedź: jeden protokół routingu (`Bgp`) dla warstwy underlay i nakładki EVPN, natywne skalowanie bez adresacji `/31` w RFC 5549 oraz ściśle ograniczony promień awarii.\n\nSzczegóły: ponieważ EVPN i tak wymaga BGP, dodanie OSPF wprowadza drugi protokół sterowania, zalewanie LSDB przy niestabilności łączy, ryzyko DR/BDR oraz ręczną adresację `/31`. eBGP izoluje aktualizacje na każdym skoku, używa wspólnego ASN na przełącznikach Spine przeciw odbiciu ruchu oraz oferuje pełne filtrowanie politykami.',
          difficulty: 'Principal'
        },
        {
          q: 'Jeśli klient wymaga OSPF jako underlay w fabryce EOS, jakie trzy ustawienia wdrożone od pierwszego dnia zapobiegają najczęstszym awariom?',
          a: 'Krótka odpowiedź: ustaw `auto-cost reference-bandwidth 4000000` (lub `1000000`), wymuś `ip ospf network point-to-point` na wszystkich łączach fabryki oraz włącz `passive-interface default` + `bfd default`.\n\nDlaczego: domyślne 100 Mbps zrównuje koszty 10G/100G/400G; tryb broadcast marnuje 40 s na DR; a `passive-interface default` blokuje przypadkowe sąsiedztwa na podsieciach SVI, podczas gdy BFD zapewnia szybką detekcję awarii.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 9: arista-bgp-policies-peergroups
  // =========================================================================
  regTopic(
    'arista-bgp-policies-peergroups',
    {
      title: 'Політики маршрутизації EOS BGP: Prefix-Lists, Communities, Peer-Groups і бюджети маршрутів',
      designBrief: 'Будуйте модульні політики EOS BGP через peer-group, prefix-list, списки стандартних і розширених спільнот, переходи continue у route-map та безпечні ліміти maximum-routes.',
      overview: 'Чиста архітектура BGP-політик в Arista EOS зменшує дрейф конфігурацій, знижує навантаження на CPU при серіалізації оновлень через **peer-groups** і захищає комутатори від переповнення пам’яті/FIB через витоки маршрутів. Розуміння специфіки EOS — особливо вбудованого обмеження за замовчуванням **`maximum-routes 12000`** та семантики `continue` у `route-map` — рятує від несподіваних скидань BGP-сесій під час міграцій.',
      keyConcepts: [
        {
          term: 'Запобіжний ліміт EOS за замовчуванням `maximum-routes 12000`',
          detail: 'На відміну від IOS-XE чи NX-OS, де піри BGP приймають необмежену кількість маршрутів, Arista EOS накладає **типовий ліміт `maximum-routes 12000`** на кожного сусіда! Якщо зовнішній ISP, Border Leaf або ядро передасть понад 12 000 префіксів, EOS розриває сесію (`Peer exceeded maximum-routes`), доки ліміт не піднято або не задано `maximum-routes 0` (ризиковано без `prefix-list`).'
        },
        {
          term: 'Peer-Groups для спільних Update-груп і єдиної політики',
          detail: 'Винесення `remote-as`, `bfd`, `timers`, `send-community extended`, `maximum-routes` та вхідних/вихідних `route-map` у `peer group` (`SPINE-UNDERLAY`, `EVPN-OVERLAY`, `EXT-WAN`) дозволяє демону EOS `Bgp` формувати вихідні оновлення один раз на всю групу замість кожного сусіда окремо.'
        },
        {
          term: 'Порядок обчислення Route-Map та семантика `continue` і `additive`',
          detail: 'Послідовності перевіряються від меншої до більшої й зупиняються на першому збігу `permit` або `deny`, якщо `continue` не передає керування далі (зручно для тегування спільнотами в seq 10 та зміни `local-preference` у seq 20). Завжди пишіть `set community ... additive`, щоб не затерти наявні спільноти фабрики чи `65535:0` GSHUT!'
        },
        {
          term: 'Списки стандартних і розширених спільнот для EVPN і WAN',
          detail: '`ip community-list` зіставляє 32-бітні стандартні спільноти (`65100:100`, `no-export`) або великі спільноти (`ip large-community-list`), а `ip extcommunity-list` фільтрує 64-бітні EVPN Route-Targets (`RT:50001:50001`) чи BGP Site-of-Origin (`SoO`) на Border Leaf.'
        }
      ],
      architectureDetails: [
        'Конвеєр оцінки політик в EOS: вхідний `prefix-list` / `route-map` фільтрує маршрути до потрапляння в Adj-RIB-In / Loc-RIB (`show bgp neighbors <ip> received-routes` вимагає `soft-reconfiguration inbound` або `route-refresh`). Вибір найкращого шляху відбувається в Loc-RIB, після чого перед анонсом виконується вихідний `route-map`.',
        'Передумови та попередження про операційні ризики: ніколи не встановлюйте `maximum-routes 0` на невідфільтрованому eBGP-пірі без строгого вхідного `ip prefix-list` або `route-map`, що відкидає богони й витоки RFC1918; водночас не залишайте базовий ліміт `12000` на Border Leaf із WAN-маршрутизатором, що передає >12K корпоративних чи інтернет-маршрутів, без `maximum-routes <budget> warning-limit 80 percent`.',
        'Детермінована процедура відкату: готуйте всі правки `ip prefix-list` і `route-map` у `configure session` із `commit timer 00:05:00`, переглядайте `show session-config diffs` і застосовуйте м’яке оновлення (`clear bgp <peer> soft in` — лише переконавшись у підтримці `route-refresh`!). Ніколи не виконуйте жорсткий `clear bgp *` у продакшені.'
      ],
      expected: 'Simulated evidence: `show bgp neighbors 192.0.2.2` підтверджує `Maximum routes: 50000 (warning at 40000)`, `Inbound route-map: RM-EXT-IN`, а `show bgp ipv4 unicast 10.50.0.0/16` показує `Community: 65199:100` із `localpref 200`.',
      labExercise: {
        title: 'Тестування бюджету `maximum-routes` у EOS та ланцюжків `continue` з `additive`',
        objectives: [
          'Перевірити базовий захист EOS `12000` `maximum-routes` у `show bgp neighbors`.',
          'З’єднати два блоки `route-map` через `continue` і `set community ... additive`.'
        ],
        steps: [
          'Підніміть eBGP-сусідство між лабораторним Border Leaf і вузлом WAN та перевірте `show bgp neighbors <ip>`, щоб побачити стандартний ліміт 12,000.',
          'Налаштуйте `maximum-routes 100 warning-limit 80 percent` у лабораторії та впорсніть 120 тестових префіксів для спостереження за syslog-попередженням і відсіканням.',
          'Застосуйте `RM-EXT-IN` із `continue 20` та `set community ... additive`, а потім перевірте через `show bgp ipv4 unicast`, що обидві спільноти збереглися.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'BGP-сесія із зовнішнім WAN-маршрутизатором циклічно падає (`NOTIFICATION Cease / Maximum Number of Prefixes Reached`) щойно число префіксів доходить до ~12,000',
          causes: [
            'Типовий для Arista EOS поріг `maximum-routes 12000` на сусіді або peer-group ініціював автоматичне розірвання сесії.'
          ],
          resolution: [
            'Перевірте `show bgp neighbors <ip>` на поле `Maximum routes` і логи `BGP-3-MAX_ROUTES`.',
            'Якщо >12K маршрутів очікуються за проєктом, підніміть `maximum-routes <expected * 1.5> warning-limit 80 percent` (або агрегуйте префікси на боці WAN) і перевірте стабілізацію `show bgp summary`.'
          ]
        },
        {
          symptom: 'Додавання нового правила `set community 65199:200` у вихідний `route-map` затерло спільноти `no-export` або `65535:0` в наявних маршрутів',
          causes: [
            'Пропущено ключове слово `additive` в команді `set community`, через що EOS перезаписала весь атрибут BGP community замість додавання.'
          ],
          resolution: [
            'Виправте правило на `set community 65199:200 additive` та виконайте м’яке вихідне оновлення (`clear bgp <peer> soft out`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Яке неочевидне типове налаштування Arista EOS BGP найчастіше застає зненацька інженерів із Cisco IOS-XE під час перемикань WAN/ядра?',
          a: 'Коротка відповідь: EOS за замовчуванням накладає ліміт `maximum-routes 12000` на кожного сусіда BGP.\n\nМеханізм: у IOS-XE піри приймають необмежену кількість префіксів, доки не задано `maximum-prefix`. В Arista EOS будь-який сусід, що надіслав >12,000 маршрутів, отримує BGP Cease і миттєво розривається. Завжди розраховуйте `maximum-routes <budget> warning-limit 80 percent` (і поєднуйте зі строгими prefix-list) на Border Leaf і WAN-пірах.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в модульних політиках EOS `route-map` потрібно обережно поєднувати `additive` і `continue`?',
          a: 'Коротка відповідь: відсутність `additive` знищує попередні спільноти (ламаючи інженерію трафіку чи GSHUT), а `continue` дає змогу будувати багатоетапні конвеєри в межах однієї `route-map`.\n\nДеталі: за замовчуванням `set community X:Y` замінює всі стандартні спільноти маршруту. Ключове слово `additive` додає тег без втрати наявних, а `continue <seq>` дає змогу в seq 10 проставити спільноту, а в seq 20 — обробити іншу умову чи змінити MED/LP без дублювання правил prefix-list.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Polityki routingu EOS BGP: Prefix-Lists, Communities, Peer-Groups i budżety tras',
      designBrief: 'Twórz modularne polityki EOS BGP przy użyciu peer-group, prefix-list, list społeczności standardowych i rozszerzonych, klauzul continue w route-map oraz bezpiecznych limitów maximum-routes.',
      overview: 'Przejrzysta architektura polityk BGP w Arista EOS ogranicza dryf konfiguracji, obniża narzut CPU przy generowaniu aktualizacji przez **peer-groups** oraz chroni przełączniki przed przepełnieniem pamięci/FIB w razie wycieków tras. Znajomość specyfiki EOS — zwłaszcza domyślnego bezpiecznika **`maximum-routes 12000`** i semantyki `continue` w `route-map` — zapobiega niespodziewanemu zrywaniu sesji BGP podczas migracji.',
      keyConcepts: [
        {
          term: 'Domyślny bezpiecznik EOS `maximum-routes 12000`',
          detail: 'W odróżnieniu od IOS-XE czy NX-OS, gdzie sąsiedzi BGP domyślnie przyjmują nieograniczoną liczbę tras, Arista EOS narzuca **domyślny limit `maximum-routes 12000`** na każdego sąsiada! Jeśli zewnętrzny ISP, Border Leaf lub rdzeń prześle ponad 12 000 prefiksów, EOS zerwie sesję (`Peer exceeded maximum-routes`), dopóki limit nie zostanie podniesiony lub ustawiony na `maximum-routes 0` (ryzykowne bez `prefix-list`).'
        },
        {
          term: 'Peer-Groups dla współdzielenia aktualizacji i spójności polityk',
          detail: 'Przypisanie `remote-as`, `bfd`, `timers`, `send-community extended`, `maximum-routes` oraz wejściowych/wyjściowych `route-map` do `peer group` (`SPINE-UNDERLAY`, `EVPN-OVERLAY`, `EXT-WAN`) pozwala procesowi EOS `Bgp` wyliczać aktualizacje raz dla całej grupy zamiast osobno dla każdego sąsiada.'
        },
        {
          term: 'Kolejność ewaluacji Route-Map oraz semantyka `continue` i `additive`',
          detail: 'Sekwencje wykonują się od najniższej do najwyższej i zatrzymują na pierwszym dopasowaniu `permit` lub `deny`, chyba że `continue` przekaże wykonanie dalej (przydatne do oznaczania społecznościami w seq 10 oraz korekty `local-preference` w seq 20). Zawsze używaj `set community ... additive`, aby nie nadpisać istniejących społeczności fabryki ani `65535:0` GSHUT!'
        },
        {
          term: 'Listy społeczności standardowych i rozszerzonych dla EVPN i WAN',
          detail: '`ip community-list` dopasowuje 32-bitowe społeczności standardowe (`65100:100`, `no-export`) lub duże (`ip large-community-list`), natomiast `ip extcommunity-list` filtruje 64-bitowe EVPN Route-Targets (`RT:50001:50001`) albo atrybut Site-of-Origin (`SoO`) na Border Leaf.'
        }
      ],
      architectureDetails: [
        'Potok przetwarzania polityk w EOS: wejściowe `prefix-list` / `route-map` filtrują trasy przed wpisaniem do Adj-RIB-In / Loc-RIB (`show bgp neighbors <ip> received-routes` wymaga `soft-reconfiguration inbound` lub `route-refresh`). Wybór najlepszej ścieżki zachodzi w Loc-RIB, po czym wyjściowa `route-map` filtruje ogłoszenia na zewnątrz.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie włączaj `maximum-routes 0` na niefiltrowanej sesji eBGP bez ścisłego wejściowego `ip prefix-list` lub `route-map` odrzucającego bogony i wycieki RFC1918; z drugiej strony nie zostawiaj domyślnego limitu `12000` na Border Leaf zestawionym z routerem WAN niosącym >12K tras bez ustawienia `maximum-routes <budget> warning-limit 80 percent`.',
        'Deterministyczna procedura wycofania: przygotuj wszystkie modyfikacje `ip prefix-list` i `route-map` w `configure session` z `commit timer 00:05:00`, obejrzyj `show session-config diffs` i wywołaj miękkie odświeżenie (`clear bgp <peer> soft in` — tylko po potwierdzeniu obsługi `route-refresh`!). Nigdy nie wykonuj twardego `clear bgp *` na produkcji.'
      ],
      expected: 'Simulated evidence: `show bgp neighbors 192.0.2.2` potwierdza `Maximum routes: 50000 (warning at 40000)`, `Inbound route-map: RM-EXT-IN`, a `show bgp ipv4 unicast 10.50.0.0/16` wyświetla `Community: 65199:100` z `localpref 200`.',
      labExercise: {
        title: 'Test budżetu `maximum-routes` w EOS oraz łączenia klauzul `continue` i `additive`',
        objectives: [
          'Zweryfikować domyślną ochronę EOS `12000` `maximum-routes` w `show bgp neighbors`.',
          'Połączyć dwie sekwencje `route-map` przy pomocy `continue` oraz `set community ... additive`.'
        ],
        steps: [
          'Zestaw sesję eBGP między laboratoryjnym Border Leaf i węzłem WAN, a następnie sprawdź `show bgp neighbors <ip>`, by zobaczyć domyślny limit 12,000.',
          'Skonfiguruj `maximum-routes 100 warning-limit 80 percent` w laboratorium i wstrzyknij 120 testowych prefiksów, obserwując ostrzeżenie syslog oraz bezpieczne rozłączenie.',
          'Zastosuj `RM-EXT-IN` z `continue 20` oraz `set community ... additive`, po czym potwierdź w `show bgp ipv4 unicast`, że obie społeczności współistnieją.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja BGP z zewnętrznym routerem WAN cyklicznie zrywa się (`NOTIFICATION Cease / Maximum Number of Prefixes Reached`) dokładnie po przekroczeniu ~12,000 tras',
          causes: [
            'Domyślny w Arista EOS próg `maximum-routes 12000` na sąsiedzie lub peer-group wywołał automatyczne zamknięcie sesji.'
          ],
          resolution: [
            'Sprawdź w `show bgp neighbors <ip>` parametr `Maximum routes` oraz wpisy syslog `BGP-3-MAX_ROUTES`.',
            'Jeśli ponad 12K tras jest wymagane projektowo, podnieś `maximum-routes <expected * 1.5> warning-limit 80 percent` (lub podsumuj prefiksy po stronie WAN) i sprawdź stabilizację `show bgp summary`.'
          ]
        },
        {
          symptom: 'Dodanie nowej reguły `set community 65199:200` w wyjściowej `route-map` wyczyściło społeczności `no-export` lub `65535:0` z istniejących tras',
          causes: [
            'Pominięto słowo kluczowe `additive` w `set community`, wskutek czego EOS nadpisała cały atrybut BGP community zamiast dopisać wartość.'
          ],
          resolution: [
            'Zmień wpis na `set community 65199:200 additive` i uruchom miękkie odświeżenie wyjściowe (`clear bgp <peer> soft out`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie nieoczywiste domyślne ustawienie Arista EOS BGP najczęściej zaskakuje inżynierów przechodzących z Cisco IOS-XE podczas prac na WAN/rdzeniu?',
          a: 'Krótka odpowiedź: EOS wymusza domyślny limit `maximum-routes 12000` dla każdego sąsiada BGP.\n\nMechanizm: w IOS-XE sąsiedzi przyjmują nielimitowaną liczbę prefiksów bez jawnego `maximum-prefix`. W Arista EOS wysłanie ponad 12,000 tras wyzwala komunikat BGP Cease i automatyczne zerwanie sesji. Zawsze wymiaruj `maximum-routes <budget> warning-limit 80 percent` (w parze z ostrymi listami prefix-list) na Border Leaf i sesjach WAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego w modularnych politykach EOS `route-map` trzeba starannie łączyć `additive` i `continue`?',
          a: 'Krótka odpowiedź: brak `additive` nadpisuje dotychczasowe społeczności (psując sterowanie ruchem lub GSHUT), natomiast `continue` pozwala budować wieloetapowe potoki w obrębie jednej `route-map`.\n\nSzczegóły: domyślnie `set community X:Y` zastępuje wszystkie standardowe społeczności na trasie. Dodanie `additive` zachowuje wcześniejsze tagi, a `continue <seq>` pozwala w seq 10 przypisać społeczność, a w seq 20 dopasować kolejny warunek lub zmodyfikować MED/LP bez duplikowania dopasowań prefix-list.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 10: arista-bfd-ecmp-resilient-scale
  // =========================================================================
  regTopic(
    'arista-bfd-ecmp-resilient-scale',
    {
      title: 'Апаратний BFD Offload, ECMP Resilient Hashing, Graceful Restart та масштаб FIB',
      designBrief: 'Оптимізуйте субсекундне перемикання в underlay завдяки апаратному BFD, усуньте перерозподіл активних потоків через resilient ECMP hashing, розв’яжіть конфлікт BFD і Graceful Restart та розрахуйте ємність таблиць FIB/ECMP.',
      overview: 'У фабриці Clos leaf-spine покладання лише на фізичне падіння порту пропускає приховані збої в оптичних системах DWDM або транзитному обладнанні провайдера. Поєднання **апаратного BFD** із **ECMP Resilient Hashing** забезпечує субсекундну детекцію збоїв і гарантує, що падіння одного аплінку Spine перехешує ЛИШЕ ті потоки, які реально йшли через збійний лінк — не чіпаючи здорових потоків на решті шляхів.',
      keyConcepts: [
        {
          term: 'Апаратно-вивантажений BFD проти масштабування CPU BFD',
          detail: 'На апаратних платформах Arista (`7050X3`/`7280R3`/`7060X`) кадри BFD echo/async розвантажуються в ASIC-движки замість роботи виключно в user-space Linux, що дає `50ms x 3` (150 мс детекції) на сотнях сесій без навантаження CPU. Проте `cEOS-lab` або старіші CPU крутять BFD програмно — ніколи не ставте `50ms` для сотень програмних multi-hop сесій!'
        },
        {
          term: 'ECMP Resilient Hashing проти звичайного хешування за модулем',
          detail: 'Звичайний модуль (`hash(5-tuple) % N_paths`) перекидає **майже всі активні потоки** між живими лінками при зміні `N` із 4 до 3 — провокуючи порушення порядку пакетів у непошкоджених з’єднаннях. **Resilient ECMP hashing** (`ip hardware ecmp resilient` / таблиці кошиків `load-balance`) заповнює фіксовану таблицю віртуальних слотів (64/128/256), тож при втраті 1 із 4 лінків перепризначаються ЛИШЕ 25% слотів мертвого лінку!'
        },
        {
          term: 'Пастка взаємодії BFD та BGP/OSPF Graceful Restart (GR)',
          detail: 'Якщо BFD працює БЕЗ підтримки `C-bit` (Control-Plane Independent) під час перезапуску площини керування сусіда (`SSU` чи `graceful-restart`), BFD-сесія обривається за 150 мс і МИТТЄВО скидає BGP — повністю знецінюючи Graceful Restart! Перевіряйте апаратну незалежність BFD або узгоджуйте використання `bfd` із SSU.'
        },
        {
          term: 'Симетричне хешування та ентропія Underlay (`load-balance policies`)',
          detail: 'Налаштування UDF-полів `port-channel load-balance` / `ip load-sharing` (5-кортеж L3/L4 плюс внутрішня ентропія VXLAN через вихідний UDP-порт) запобігає поляризації хешування в багаторівневих топологіях leaf-spine-superspine.'
        }
      ],
      architectureDetails: [
        'Вплив на бюджет апаратних таблиць ECMP: Resilient ECMP витрачає більше записів апаратних груп/учасників ECMP на кожен унікальний набір next-hop, ніж звичайний ECMP (`show hardware capacity` таблиця ECMP). У великих фабриках із тисячами унікальних комбінацій next-hop перевіряйте ємність груп ECMP перед глобальним ввімкненням resilient hashing.',
        'Передумови та попередження про операційні ризики: ніколи не встановлюйте агресивні таймери BFD (`50ms x 3`) поверх нестабільних WAN/MPLS-каналів із високим джиттером чи multi-hop EVPN overlay, де мікроперевантаження спричинять хибні розриви BGP! Резервуйте `50–100ms x 3` виключно для однохопових P2P лінків фабрики й ставте спокійніші таймери (`300ms x 3`) на WAN/DCI.',
        'Детермінована процедура відкату: зніміть `show bfd peers`, `show hardware capacity` і `show ip route summary`. Якщо агресивний BFD викликає флапінг, послабте таймери (`bfd interval 300 min-rx 300 multiplier 3`) або вимкніть BFD для групи пірів (`no neighbor UNDERLAY bfd`) у `configure session` із `commit timer`.'
      ],
      expected: 'Simulated evidence: `show bfd peers detail` показує `State: Up`, `MinTX: 100ms`, `MinRX: 100ms`, `Mult: 3`, `Diagnostic: No Diagnostic`; вимкнення 1 із 4 лінків до Spine змушує `show ip hardware ecmp` перебалансувати ЛИШЕ 25% зачеплених resilient-слотів без жодного зсуву потоків на трьох уцілілих спайнах.',
      labExercise: {
        title: 'Аудит часу перемикання BFD та стабільності потоків Resilient ECMP',
        objectives: [
          'Налаштувати однохоповий BFD `100ms x 3` у peer-group `SPINE-UNDERLAY`.',
          'Простежити таймери `show bfd peers detail`, прапорці `C-bit` та оновлення шляхів ECMP.'
        ],
        steps: [
          'Увімкніть `bfd` у топології 2-Spine, 2-Leaf (примітка для `cEOS-lab`: ставте `300ms x 3` на програмному `cEOS`, щоб уникнути джиттера планувальника CPU!).',
          'Інспектуйте `show bfd peers detail` і перевірте поля `LocalDiag` та `Flags`.',
          'Запустіть два паралельні потоки `iperf3` через обидва Spine, вимкніть інтерфейс Spine-1 та виміряйте час перемикання і незмінність маршруту другого потоку.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Запланований SSU / Graceful Restart на Spine-1 викликає 100% розрив BGP-сесій на всіх підключених лифах за 150 мс',
          causes: [
            'На лифах був увімкнений агресивний BFD 50ms x 3 без апаратної підтримки `C-bit` (незалежності від площини керування), або агент BFD на Spine перестав відповідати під час ребуту.'
          ],
          resolution: [
            'Виконайте `show bfd peers detail` на лифі, щоб перевірити стан `Flags` (`C-bit` / `CPI`).',
            'Звірте підтримку апаратного розвантаження BFD за матрицею SSU для платформи або дренажуйте Spine через Maintenance Mode GSHUT перед перезавантаженням.'
          ]
        },
        {
          symptom: 'Один великий потік резервного копіювання через VXLAN забиває один аплінк до Spine на 100%, тоді як 3 паралельні лінки завантажені на <5%',
          causes: [
            'Не змінюється ентропія зовнішнього UDP-порту VXLAN або один довгоживучий слоновий потік TCP/RDMA детерміновано потрапив в один кошик ECMP.'
          ],
          resolution: [
            'Перевірте `show load-balance policies` і `show interfaces counters rates` на `Et1-4`.',
            'Переконайтеся, що EOS варіює зовнішній вихідний UDP-порт VXLAN із внутрішнього 5-кортежу (типово в EOS), а для постійних AI/слонових потоків оцініть Dynamic Load Balancing (`DLB`) на підтримуваних StrataXGS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Resilient ECMP hashing підвищує стабільність застосунків при відмові одного аплінку Spine порівняно зі звичайним modulo ECMP?',
          a: 'Коротка відповідь: звичайний modulo (`hash % N`) при зміні `N` перетасовує майже ВСІ наявні потоки на вцілілих лінках; resilient ECMP перехешовує лише потоки зі збійного лінку.\n\nМеханізм: коли 4 спайни падають до 3, `hash % 4` проти `hash % 3` перекидає ~75% незачеплених потоків на нові канали, створюючи сплески out-of-order у TCP і мікродропи. Resilient hashing прив’язує потоки до фіксованої таблиці кошиків (наприклад, 128 слотів); втрата Spine-1 замінює ЛИШЕ 32 слоти Spine-1, залишаючи інші 96 недоторканими.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому поєднання агресивних таймерів BFD (`50ms x 3`) із BGP Graceful Restart може погіршити переривання під час перезапуску площини керування?',
          a: 'Коротка відповідь: якщо BFD не сигналізує апаратний режим `C-bit` (незалежний від control plane) на час перезапуску, BFD спливає за 150 мс і скасовує BGP Graceful Restart.\n\nДеталі: BGP Graceful Restart наказує пірам утримувати таблиці пересилання протягом `restart-time` (наприклад, 120 с), поки перезавантажується `Bgp`. Якщо BFD виконується у CPU або припиняє відповіді без `C-bit`, BFD миттєво оголошує сусіда мертвим і змушує BGP стерти всі маршрути.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Sprzętowy BFD Offload, ECMP Resilient Hashing, Graceful Restart i skala FIB',
      designBrief: 'Zoptymalizuj subsekundowe przełączanie w warstwie underlay za pomocą sprzętowego BFD, wyeliminuj zakłócenia aktywnych przepływów przez resilient ECMP hashing, rozwiąż konflikt BFD z Graceful Restart oraz zaplanuj skalę tablic FIB/ECMP.',
      overview: 'W fabryce Clos leaf-spine poleganie wyłącznie na fizycznym spadku portu nie wykrywa cichych awarii w transmisji optycznej DWDM czy u operatora. Połączenie **sprzętowego BFD** z **ECMP Resilient Hashing** daje subsekundową detekcję awarii i sprawia, że utrata jednego uplinku do Spine przelicza WYŁĄCZNIE przepływy biegnące przez uszkodzone łącze — pozostawiając nietknięty ruch na zdrowych ścieżkach.',
      keyConcepts: [
        {
          term: 'Sprzętowy BFD Offload vs skalowanie programowego CPU BFD',
          detail: 'Na platformach sprzętowych Arista (`7050X3`/`7280R3`/`7060X`) ramki BFD echo/async są odciążane do silników ASIC zamiast działać wyłącznie w przestrzeni użytkownika Linux, co pozwala utrzymać `50ms x 3` (150 ms detekcji) na setkach sesji bez obciążenia CPU. Natomiast `cEOS-lab` i starsze CPU obsługują BFD programowo — nigdy nie ustawiaj `50ms` na setkach programowych sesji multi-hop!'
        },
        {
          term: 'ECMP Resilient Hashing vs standardowe haszowanie modulo',
          detail: 'Standardowe haszowanie modulo (`hash(5-tuple) % N_paths`) przy zmianie `N` z 4 na 3 przenosi **prawie wszystkie aktywne przepływy** na inne łącza — powodując rozrzut kolejności pakietów w nietkniętych sesjach. **Resilient ECMP hashing** (`ip hardware ecmp resilient` / tablice koszyków `load-balance`) używa stałej tablicy wirtualnych slotów (np. 64/128/256), dzięki czemu utrata 1 z 4 ścieżek przenosi WYŁĄCZNIE 25% koszyków należących do martwego łącza!'
        },
        {
          term: 'Pułapka interakcji BFD i BGP/OSPF Graceful Restart (GR)',
          detail: 'Jeśli BFD działa BEZ obsługi `C-bit` (niezależności od płaszczyzny sterowania) podczas restartu sterowania u sąsiada (`SSU` lub `graceful-restart`), sesja BFD wygaśnie po 150 ms i NATYCHMIAST zerwie BGP — całkowicie niwecząc Graceful Restart! Weryfikuj sprzętowy offload BFD lub ostrożnie dobieraj `bfd` przy SSU.'
        },
        {
          term: 'Symetryczne haszowanie i entropia Underlay (`load-balance policies`)',
          detail: 'Konfiguracja pól UDF w `port-channel load-balance` / `ip load-sharing` (krotka L3/L4 plus wewnętrzna entropia VXLAN przez źródłowy port UDP) zapobiega polaryzacji haszowania w wielowarstwowych topologiach leaf-spine-superspine.'
        }
      ],
      architectureDetails: [
        'Koszt w tablicy sprzętowej ECMP: Resilient ECMP zużywa więcej wpisów sprzętowych grup/członków ECMP na każdy unikalny zestaw next-hop niż klasyczny ECMP (`show hardware capacity` tabela ECMP). W wielkich fabrykach o tysiącach unikalnych grup next-hop sprawdź pojemność tablicy ECMP przed globalnym włączeniem resilient hashing.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie stosuj agresywnych timerów BFD (`50ms x 3`) na łączach WAN/MPLS o dużym jitterze ani wieloskokowych nakładkach EVPN, gdzie mikroprzeciążenia wywołają fałszywe resety BGP! Rezerwuj `50–100ms x 3` wyłącznie dla jednoskokowych łączy fabryki P2P, a na WAN/DCI stosuj spokojniejsze wartości (`300ms x 3`).',
        'Deterministyczna procedura wycofania: zapisz bazowe `show bfd peers`, `show hardware capacity` oraz `show ip route summary`. Jeśli agresywny BFD wywołuje niestabilność, wydłuż `bfd interval 300 min-rx 300 multiplier 3` albo wyłącz BFD na grupie (`no neighbor UNDERLAY bfd`) w `configure session` z `commit timer`.'
      ],
      expected: 'Simulated evidence: `show bfd peers detail` pokazuje `State: Up`, `MinTX: 100ms`, `MinRX: 100ms`, `Mult: 3`, `Diagnostic: No Diagnostic`; odłączenie 1 z 4 łączy do Spine sprawia, że `show ip hardware ecmp` przerzuca WYŁĄCZNIE 25% koszyków z uszkodzonego łącza bez zakłócenia przepływów na 3 sprawnych przełącznikach Spine.',
      labExercise: {
        title: 'Audyt czasu przełączania BFD i stabilności przepływów Resilient ECMP',
        objectives: [
          'Skonfigurować jednoskokowy BFD `100ms x 3` w grupie `SPINE-UNDERLAY`.',
          'Zweryfikować timery `show bfd peers detail`, flagi `C-bit` oraz aktualizacje ścieżek ECMP.'
        ],
        steps: [
          'Włącz `bfd` w laboratorium 2-Spine, 2-Leaf (uwaga dla `cEOS-lab`: użyj `300ms x 3` na programowym `cEOS`, aby uniknąć jittera CPU!).',
          'Sprawdź `show bfd peers detail` i zweryfikuj pola `LocalDiag` oraz `Flags`.',
          'Uruchom dwa równoległe strumienie `iperf3` przez oba przełączniki Spine, wyłącz interfejs Spine-1 i zmierz czas przełączenia oraz stabilność drugiego przepływu.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Planowany SSU / Graceful Restart na Spine-1 powoduje natychmiastowe zerwanie 100% sesji BGP na wszystkich liściach w 150 ms',
          causes: [
            'Na liściach włączono agresywny BFD 50ms x 3 bez sprzętowej obsługi `C-bit`, albo agent BFD na Spine przestał odpowiadać podczas restartu.'
          ],
          resolution: [
            'Sprawdź `show bfd peers detail` na liściu pod kątem flag `C-bit` / `CPI`.',
            'Zweryfikuj sprzętowy offload BFD w macierzy SSU dla danej platformy lub wcześniej wydrenuj ruch ze Spine przez Maintenance Mode GSHUT.'
          ]
        },
        {
          symptom: 'Pojedynczy duży strumień kopii zapasowych przez VXLAN wysyca jeden uplink do Spine w 100%, podczas gdy 3 równoległe łącza stoją poniżej 5%',
          causes: [
            'Brak zmienności źródłowego portu UDP VXLAN albo jeden długotrwały strumień słoniowy TCP/RDMA wpada deterministycznie w jeden koszyk ECMP.'
          ],
          resolution: [
            'Sprawdź `show load-balance policies` i `show interfaces counters rates` na `Et1-4`.',
            'Upewnij się, że EOS zmienia zewnętrzny port źródłowy UDP VXLAN z wewnętrznej krotki 5-elementowej (domyślne zachowanie EOS), a dla stałych przepływów AI/słoniowych rozważ Dynamic Load Balancing (`DLB`) na wspieranych platformach StrataXGS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Resilient ECMP hashing poprawia stabilność aplikacji przy awarii jednego uplinku Spine w porównaniu ze zwykłym modulo ECMP?',
          a: 'Krótka odpowiedź: standardowe modulo (`hash % N`) przy zmianie `N` przetasowuje niemal WSZYSTKIE aktywne sesje na pozostałych łączach; resilient ECMP przelicza wyłącznie przepływy z uszkodzonego łącza.\n\nMechanizm: gdy 4 przełączniki Spine spadają do 3, przejście `hash % 4` -> `hash % 3` przenosi ~75% nietkniętych strumieni na inne łącza, wywołując rozrzut TCP i mikrostraty. Resilient hashing przypisuje przepływy do stałej tablicy koszyków (np. 128 slotów); utrata Spine-1 zastępuje TYLKO 32 sloty po Spine-1, zostawiając pozostałe 96 nienaruszone.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego połączenie agresywnych timerów BFD (`50ms x 3`) z BGP Graceful Restart może pogorszyć skutki restartu płaszczyzny sterowania?',
          a: 'Krótka odpowiedź: jeśli BFD nie sygnalizuje pracy sprzętowej `C-bit` (niezależnej od sterowania) podczas restartu, BFD wygasa po 150 ms i unieważnia BGP Graceful Restart.\n\nSzczegóły: BGP Graceful Restart nakazuje sąsiadom zachować trasy przez `restart-time` (np. 120 s) w trakcie restartu `Bgp`. Gdy BFD działa w CPU lub milknie bez ochrony `C-bit`, natychmiast zgłasza śmierć sąsiada i zmusza BGP do usunięcia wszystkich tras.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 11: arista-rib-fib-routing-tshoot
  // =========================================================================
  regTopic(
    'arista-rib-fib-routing-tshoot',
    {
      title: 'Діагностика таблиць маршрутизації EOS: RIB, ядро Linux та програмування апаратного FIB',
      designBrief: 'Простежуйте маршрути крізь чотири площини — BGP Loc-RIB, EOS Rib/Sysdb, таблиці ядра Linux і апаратний FIB ASIC Strata/Jericho — для локалізації рекурсивних чорних дір і неповного програмування заліза.',
      overview: 'Наявність маршруту в `show bgp ipv4 unicast` НЕ доводить, що пакети реально пересилаються в ASIC. В Arista EOS кожен префікс проходить чотири окремі рівні: **протокольна таблиця** (`Bgp`/`Ospf`) -> **EOS RIB** (агент `Rib` у Sysdb) -> **таблиця маршрутизації ядра Linux** -> **апаратний FIB у ASIC** (`Strata`/`Fap` SDK). Систематичне зіставлення цих шарів миттєво виявляє збої рекурсивного next-hop, обрізання ECMP чи переповнення таблиці LPM.',
      keyConcepts: [
        {
          term: 'Чотирирівневий конвеєр перевірки (BGP -> RIB -> Ядро -> ASIC FIB)',
          detail: '1) `show bgp ...` доводить отримання і вибір найкращого шляху (`>`). 2) `show ip route [vrf X] <prefix> detail` доводить, що `Rib` розв’язав рекурсивний next-hop і записав його в Sysdb. 3) `bash ip netns exec ns-<VRF> ip route get <ip>` перевіряє стан у ядрі Linux. 4) `show platform ...` / `show hardware capacity` підтверджує запис у ASIC.'
        },
        {
          term: 'Рекурсивне розв’язання Next-Hop і пастки неповної суміжності',
          detail: 'Маршрути BGP EVPN або iBGP спираються на next-hop в underlay (наприклад, віддалений `Loopback0` чи `Loopback1`). Якщо `/32`-маршрут до цього next-hop зникає — або починає рекурсивно збігатися через сумарний `0.0.0.0/0` у бік бордера чи `Null0`! — маршрут BGP здається валідним, хоча рекурсія кидає трафік у чорну діру або петлю.'
        },
        {
          term: 'Розбіжність масштабу RIB і FIB та часткова інсталяція в залізо',
          detail: 'Якщо `Rib` тримає 250,000 маршрутів, а таблиця LPM лифа Trident3 обмежена 131,072 записами (залежно від профілю), `show ip route` виглядатиме повним, поки `show hardware capacity` показує 100% заповнення LPM і ASIC скидає пакети за маршрутом за замовчуванням або punting.'
        },
        {
          term: 'Агрегати відкидання `Null0` та несподіваний fallback на менш специфічний префікс',
          detail: 'Статичні сумарні маршрути (`ip route 10.0.0.0/8 Null0`) захищають від петель для нерозподіленого простору, але якщо лиф втратить конкретний `/24` під час збою underlay, трафік тихо провалиться в локальний `Null0`, якщо не контролювати розміщення агрегатів на Border Leaf.'
        }
      ],
      architectureDetails: [
        'Запобігання рекурсивному розв’язанню через `0.0.0.0/0`: на EVPN-VXLAN лифі НІКОЛИ не допускайте рекурсивного розв’язання BGP next-hop (віддалених VTEP `Loopback1`) крізь маршрут за замовчуванням `0.0.0.0/0`! Якщо лиф втратить `/32` до віддаленого `Loopback1`, але бачитиме `0.0.0.0/0` у бік Border Leaf, VXLAN-кадри поїдуть хибно або зникнуть. Тримайте виділені `/32` префікси underlay і обмеження рекурсії через `route-map`.',
        'Передумови та попередження про операційні ризики: ніколи не очищайте всю таблицю BGP (`clear ip bgp *`) і не вбивайте `Rib` (`agent Rib terminate`) на живому комутаторі для «лікування» непрограмованого маршруту — перезапуск `Rib` обнуляє маршрути ядра та ASIC у ВСІХ VRF одночасно! Завжди спершу перевіряйте `show hardware capacity` і `show agent logs`.',
        'Детермінована процедура відкату: збережіть `show ip route vrf <VRF> detail` і `show bgp ipv4 unicast <prefix>` до будь-якої правки статичних маршрутів чи політик рекурсії. Тестуйте виправлення `route-map` у `configure session` із `commit timer 00:05:00` і перевіряйте миттєве повернення запису в FIB.'
      ],
      expected: 'Simulated evidence: `show bgp vrf TENANT-PROD ipv4 unicast 10.120.5.0/24` показує валідний шлях `best` через `10.255.1.14`, тоді як `show ip route 10.255.1.14/32 detail` розв’язується через `Ethernet1..4` (`fe80::...`), а `show hardware capacity` підтверджує `LPM: 14%` (`Free: 112,400`) — доводячи повну синхронізацію площини керування та заліза.',
      labExercise: {
        title: 'Трасування від площини керування до ASIC FIB та виявлення рекурсивної пастки',
        objectives: [
          'Зіставити один запис у `show bgp`, `show ip route detail`, `ip netns` і `show hardware capacity`.',
          'Побачити вплив видалення `/32` маршруту next-hop на статус `best` у BGP проти інсталяції в RIB.'
        ],
        steps: [
          'Оберіть активний маршрут EVPN/BGP на лабораторному лифі та зафіксуйте його стан на всіх чотирьох рівнях діагностики.',
          'Додайте вхідний `route-map`, що відфільтровує `/32` Loopback1 next-hop в underlay, залишаючи BGP overlay сесію по Loopback0 активною.',
          'Спостерігайте статус `(inaccessible)` у `show bgp evpn` та переконайтеся, що `show ip route` чисто прибирає клієнтський маршрут.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Маршрут у `show bgp` позначений як валідний (`*>`), однак у `show ip route` він неактивний або пакети губляться на вхідному лифі',
          causes: [
            'IP-адреса BGP next-hop недосяжна в таблиці underlay або розв’язується лише через непридатний тип маршруту (маршрут за замовчуванням чи інший VRF).',
            'Локальний запис ARP/ND до фізичного next-hop перебуває у стані `Incomplete`, блокуючи програмування суміжності в ASIC.'
          ],
          resolution: [
            'Перегляньте точний атрибут `nexthop` у `show bgp <afi> <prefix>`, а далі виконайте `show ip route <nexthop> detail`.',
            'Перевірте `show ip arp` на вихідному інтерфейсі та `show hardware counter drop` на предмет відкидань glean/нерозв’язаної суміжності.'
          ]
        },
        {
          symptom: 'Трафік до нових зовнішніх `/24` префіксів зникає лише на Leaf-3, тоді як Leaf-1 та Leaf-2 пересилають без проблем',
          causes: [
            'Leaf-3 використовує іншу апаратну модель або профіль TCAM/LPM із меншим лімітом таблиці LPM (`show hardware capacity` на 100%) і не зміг записати нові префікси у FIB.'
          ],
          resolution: [
            'Перевірте `show hardware capacity` і `show agent logs | grep -i fib` на Leaf-3.',
            'Сумаризуйте зовнішні WAN-префікси на Border Leaf (сумаризовані Type-5) або переведіть Leaf-3 на відповідний `hardware tcam profile` / платформу FlexRoute.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо `show bgp ipv4 unicast 10.50.0.0/24` показує валідний (`*>`) шлях на лифі Arista, чому транзитні пакети все одно можуть відкидатися в залізі?',
          a: 'Коротка відповідь: вибір найкращого шляху BGP доводить лише коректність у площині керування; пересилання вимагає успішного рекурсивного розв’язання `Rib`, валідної L2-суміжності (ARP/VTEP) і вільного місця в апаратній таблиці LPM/FIB ASIC.\n\nЧекліст: перевірте 1) `show ip route <prefix> detail` (чи інсталював `Rib` через реальний інтерфейс/VTEP, а не `Null0` чи default?); 2) `show ip arp` / `show vxlan vtep` (чи завершена L2-суміжність?); 3) `show hardware capacity` (чи не переповнена таблиця LPM/Host на 100%?).',
          difficulty: 'Principal'
        },
        {
          q: 'Як маршрут за замовчуванням `0.0.0.0/0` у таблиці underlay може спричинити підступну чорну діру EVPN-VXLAN при падінні одного VTEP loopback?',
          a: 'Коротка відповідь: якщо рекурсія BGP next-hop падає на `0.0.0.0/0` після зникнення `/32` маршруту VTEP, трафік до цього VTEP тунелюється в бік Border/Core замість швидкого перемикання або скасування.\n\nВиправлення: тримайте `0.0.0.0/0` виключно всередині клієнтських VRF (ніколи в GRT underlay!) або фільтруйте маршрути VTEP у underlay суворими `/32` prefix-list, щоб зникнення VTEP одразу припиняло резолвінг.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Diagnostyka tablic routingu EOS: RIB, jądro Linux i programowanie sprzętowego FIB',
      designBrief: 'Śledź ścieżki przekazywania od BGP Loc-RIB przez EOS Rib/Sysdb i tablice jądra Linux do sprzętowego FIB układów ASIC Strata/Jericho, izolując rekurencyjne czarne dziury i niepełne programowanie sprzętu.',
      overview: 'Obecność trasy w `show bgp ipv4 unicast` NIE dowodzi, że układ ASIC faktycznie przekazuje pakiety. W Arista EOS każdy prefiks przechodzi cztery warstwy: **tablicę protokołu** (`Bgp`/`Ospf`) -> **EOS RIB** (agent `Rib` w Sysdb) -> **tablicę routingu jądra Linux** -> **sprzętowy FIB w ASIC** (`Strata`/`Fap` SDK). Systematyczne porównanie tych warstw błyskawicznie ujawnia błędy rekurencji next-hop, ucięcie ECMP lub wyczerpanie tablicy LPM.',
      keyConcepts: [
        {
          term: 'Czterowarstwowy potok weryfikacji (BGP -> RIB -> Jądro -> ASIC FIB)',
          detail: '1) `show bgp ...` potwierdza odbiór i wybór najlepszej ścieżki (`>`). 2) `show ip route [vrf X] <prefix> detail` dowodzi, że `Rib` rozwiązał rekurencyjny next-hop i zapisał go w Sysdb. 3) `bash ip netns exec ns-<VRF> ip route get <ip>` bada stan jądra Linux. 4) `show platform ...` / `show hardware capacity` weryfikuje zaprogramowanie układu ASIC.'
        },
        {
          term: 'Rekurencyjne rozwiązywanie Next-Hop i pułapki niepełnego sąsiedztwa',
          detail: 'Trasy BGP EVPN lub iBGP rozwiązują się przez next-hop w warstwie underlay (np. zdalny `Loopback0` lub `Loopback1`). Jeśli trasa `/32` do tego next-hopa zniknie — albo rekurencja wpadnie w domyślny `0.0.0.0/0` kierujący do granicy lub `Null0`! — trasa BGP wygląda poprawnie, ale ruch wpada w czarną dziurę lub pętlę.'
        },
        {
          term: 'Rozbieżność skali RIB vs FIB i częściowa instalacja sprzętowa',
          detail: 'Gdy `Rib` mieści 250,000 tras, a tablica LPM liścia Trident3 kończy się na 131,072 wpisach (zależnie od profilu), `show ip route` wygląda kompletnie, podczas gdy `show hardware capacity` wskazuje 100% zajętości LPM, a ASIC odrzuca ruch lub kieruje go trasą domyślną.'
        },
        {
          term: 'Agregaty odrzucające `Null0` i niezamierzony powrót na mniej specyficzną trasę',
          detail: 'Statyczne sumy (`ip route 10.0.0.0/8 Null0`) chronią przed pętlami dla nieprzydzielonej przestrzeni, lecz gdy liść straci bardziej szczegółowy `/24` podczas awarii underlay, ruch cicho wpada w lokalny `Null0`, jeśli agregaty nie są umieszczone wyłącznie na Border Leaf.'
        }
      ],
      architectureDetails: [
        'Blokada rekurencji przez trasę domyślną `0.0.0.0/0`: na liściu EVPN-VXLAN NIGDY nie pozwalaj, by next-hopy BGP (jak zdalne adresy VTEP `Loopback1`) rozwiązywały się rekurencyjnie przez trasę domyślną `0.0.0.0/0`! Jeśli liść utraci trasę `/32` do zdalnego `Loopback1` mając jednocześnie `0.0.0.0/0` do Border Leaf, ramki VXLAN zostaną skierowane błędnie lub utracone. Stosuj dedykowane prefiksy `/32` underlay i ograniczenia rekurencji przez `route-map`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie czyść całej tablicy BGP (`clear ip bgp *`) ani nie restartuj `Rib` (`agent Rib terminate`) na żywym przełączniku, by „naprawić” niezaprogramowaną trasę — restart `Rib` czyści trasy jądra i ASIC we WSZYSTKICH VRF jednocześnie! Najpierw sprawdź `show hardware capacity` i `show agent logs`.',
        'Deterministyczna procedura wycofania: przed modyfikacją tras statycznych czy polityk rekurencji wyeksportuj `show ip route vrf <VRF> detail` oraz `show bgp ipv4 unicast <prefix>`. Korekty `route-map` testuj w `configure session` z `commit timer 00:05:00` i natychmiast zweryfikuj odbudowę FIB.'
      ],
      expected: 'Simulated evidence: `show bgp vrf TENANT-PROD ipv4 unicast 10.120.5.0/24` wskazuje poprawną ścieżkę `best` przez `10.255.1.14`, `show ip route 10.255.1.14/32 detail` rozwiązuje się przez `Ethernet1..4` (`fe80::...`), a `show hardware capacity` potwierdza `LPM: 14%` (`Free: 112,400`) — dowodząc pełnej synchronizacji sterowania i sprzętu.',
      labExercise: {
        title: 'Śledzenie ścieżki od sterowania do ASIC FIB oraz test pułapki rekurencyjnego Next-Hop',
        objectives: [
          'Skorelować ten sam wpis między `show bgp`, `show ip route detail`, `ip netns` i `show hardware capacity`.',
          'Zaobserwować wpływ usunięcia trasy `/32` next-hop na status `best` w BGP względem instalacji w RIB.'
        ],
        steps: [
          'Wybierz aktywną trasę EVPN/BGP na liściu laboratoryjnym i udokumentuj jej stan we wszystkich czterech poleceniach weryfikacyjnych.',
          'Wstrzyknij wejściową `route-map` filtrującą `/32` next-hop Loopback1 w warstwie underlay przy utrzymanej sesji nakładki BGP na Loopback0.',
          'Zaobserwuj status `(inaccessible)` w `show bgp evpn` i potwierdź, że `show ip route` czysto wycofuje trasę dzierżawcy.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Trasa w `show bgp` widnieje jako poprawna (`*>`), lecz w `show ip route` jest nieaktywna lub pakiety giną na liściu wejściowym',
          causes: [
            'Adres IP BGP next-hop jest nieosiągalny w tablicy underlay albo rozwiązuje się tylko przez niedozwolony typ trasy (trasę domyślną lub inny VRF).',
            'Lokalny wpis ARP/ND dla fizycznego interfejsu next-hop pozostaje `Incomplete`, uniemożliwiając zaprogramowanie sąsiedztwa w ASIC.'
          ],
          resolution: [
            'Odczytaj dokładny atrybut `nexthop` w `show bgp <afi> <prefix>`, a następnie uruchom `show ip route <nexthop> detail`.',
            'Sprawdź `show ip arp` na wyjściowym interfejsie oraz `show hardware counter drop` pod kątem odrzuceń glean/brakującego sąsiedztwa.'
          ]
        },
        {
          symptom: 'Ruch do nowo rozgłoszonych zewnętrznych prefiksów `/24` wpada w czarną dziurę wyłącznie na Leaf-3, gdy Leaf-1 i Leaf-2 przekazują poprawnie',
          causes: [
            'Leaf-3 ma inną wersję sprzętową lub profil TCAM/LPM o mniejszej pojemności LPM (`show hardware capacity` na 100%) i odrzucił nowe zapisy FIB.'
          ],
          resolution: [
            'Sprawdź `show hardware capacity` oraz `show agent logs | grep -i fib` na Leaf-3.',
            'Podsumuj prefiksy WAN na Border Leaf (agregaty Type-5) lub zmigruj Leaf-3 na odpowiedni `hardware tcam profile` / platformę FlexRoute.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli `show bgp ipv4 unicast 10.50.0.0/24` wskazuje poprawną trasę (`*>`) na liściu Arista, dlaczego pakiety tranzytowe wciąż mogą być odrzucane w sprzęcie?',
          a: 'Krótka odpowiedź: wybór najlepszej ścieżki BGP dowodzi jedynie kwalifikacji w płaszczyźnie sterowania; przekazywanie wymaga udanego rekurencyjnego rozwiązania w `Rib`, ważnego sąsiedztwa L2 (ARP/VTEP) oraz wolnego miejsca w sprzętowej tablicy LPM/FIB ASIC.\n\nLista kontrolna: sprawdź 1) `show ip route <prefix> detail` (czy `Rib` zainstalował ją przez realny interfejs/VTEP zamiast `Null0` lub default?); 2) `show ip arp` / `show vxlan vtep` (czy sąsiedztwo L2 jest kompletne?); 3) `show hardware capacity` (czy tablica LPM/Host w ASIC nie osiągnęła 100%?).',
          difficulty: 'Principal'
        },
        {
          q: 'Jak trasa domyślna `0.0.0.0/0` w tablicy underlay może wywołać podstępną czarną dziurę EVPN-VXLAN przy utracie jednego adresu VTEP loopback?',
          a: 'Krótka odpowiedź: gdy rekurencja BGP next-hop opada na `0.0.0.0/0` po wycofaniu `/32` trasy VTEP, ruch do tego VTEP jest tunelowany w stronę bramy brzegowej/rdzenia zamiast szybkiego przełączenia lub odrzucenia.\n\nRozwiązanie: utrzymuj `0.0.0.0/0` wyłącznie wewnątrz VRF-ów dzierżawców (nigdy w underlay GRT) albo filtruj trasy VTEP w underlay ścisłym `prefix-list` `/32`, by brak VTEP natychmiast przerywał rozwiązywanie.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 12: arista-vtep-l2vni-l3vni-rdrt
  // =========================================================================
  regTopic(
    'arista-vtep-l2vni-l3vni-rdrt',
    {
      title: 'Проєктування EVPN-VXLAN: VTEP Loopback1, L2VNI проти L3VNI та схеми RD/RT',
      designBrief: 'Спроєктуйте чітке розділення між BGP Loopback0 і VTEP Loopback1, детерміновану нумерацію L2VNI/L3VNI, унікальні Route Distinguishers на VTEP та безконфліктні Route Targets.',
      overview: 'Продумана схема нумерації EVPN-VXLAN запобігає найважчим аваріям мультитенантних ЦОД — випадковому витоку між VRF, приховуванню маршрутів на Spine/Route Reflector через однакові RD та збоям розщепленого MLAG VTEP. Еталонний дизайн Arista розділяє **`Loopback0` (площина керування)** та **`Loopback1` (спільний Anycast VTEP площини даних)**, застосовуючи передбачувані **L2VNI (`10000+VLAN`)**, **L3VNI (`50000+VRF`)**, унікальний **RD** на кожен комутатор та узгоджені політики **RT**.',
      keyConcepts: [
        {
          term: 'Чому `Loopback0` (Control) має бути окремо від `Loopback1` (VTEP)',
          detail: 'У парі MLAG `Leaf-1` (`Loopback0 10.255.0.11/32`) і `Leaf-2` (`Loopback0 10.255.0.12/32`) потребують унікальних IP для пірингу BGP та унікальних RD, тоді як обидва комутатори мають ОДНАКОВИЙ **Anycast VTEP IP** на `Loopback1` (`10.255.1.11/32`), щоб віддалені лифи бачили пару MLAG як єдине призначення VXLAN. На не-MLAG лифах з ESI-LAG `Loopback1` лишається унікальним на кожен лиф.'
        },
        {
          term: 'Детермінована нумерація L2VNI та L3VNI',
          detail: 'Формуйте L2VNI передбачувано з ID VLAN — наприклад `10000 + VLAN` (`VLAN 100` -> `VNI 10100`, або `100000 + VLAN` для ширших діапазонів) — і виділяйте L3VNI із повністю непересічного блоку на кшталт `50001..50999` (`VRF-PROD` -> `50001`, `VRF-DEV` -> `50002`). Ніколи не використовуйте однаковий номер як L2VNI та L3VNI!'
        },
        {
          term: 'Правило унікальності Route Distinguisher (`<Loopback0>:<VNI>`)',
          detail: 'RD НЕ керує імпортом/експортом маршрутів — він суто робить ідентичні префікси MAC/IP унікальними в MP-BGP! Завжди кодуйте **унікальний для комутатора `Loopback0_IP:<VNI>`** (`10.255.0.11:10100` на Leaf-1 і `10.255.0.12:10100` на Leaf-2). Однакові RD на парі MLAG за Spine/RR змусять BGP відсіяти маршрут одного з пірів!'
        },
        {
          term: 'Зіставлення Route Target (RT) і подвійний експорт L2VNI + L3VNI',
          detail: 'RT визначають, які MAC-VRF та IP-VRF імпортують маршрут. Для L2VNI (`vlan 100`) задають `route-target both 10100:10100` (або `<ASN>:<L2VNI>`), а для L3VNI (`vrf PROD`) — `route-target import/export evpn 50001:50001`. Коли хост виконує ARP у VLAN 100 всередині VRF PROD, EOS експортує маршрут Type-2 MAC/IP із ОБОМА тегами `RT:10100:10100` і `RT:50001:50001`, щоб віддалені лифи без VLAN 100 усе одно встановили його `/32`-маршрут у `VRF PROD`!'
        }
      ],
      architectureDetails: [
        'Модель `vlan-aware-bundle` проти по-VLAN секцій `vlan <id>` в `router bgp` EOS: Arista EOS підтримує як індивідуальні блоки `vlan <id>` (1:1 VLAN-до-MAC-VRF, найпростіше для ізоляції RT на рівні VLAN), так і `vlan-aware-bundle <name>` (об’єднання багатьох VLAN одного орендаря під спільними RD/RT MAC-VRF, що суттєво зменшує накладні витрати BGP EVPN у великих фабриках).',
        'Передумови та попередження про операційні ризики: ніколи не перевикористовуйте зайняті VNI, RD чи RT між різними орендарями — збіг RT миттєво зливає маршрути між VRF! Переконайтеся, що Spine у режимі eBGP EVPN зберігають `next-hop-unchanged` І не відкидають невідомі RT (`no bgp default route-target filter`, якщо спайни слугують EVPN Route Server без локальних VRF!).',
        'Детермінована процедура відкату: збережіть `show bgp evpn summary`, `show vxlan vtep` і `show running-config section router bgp`. Якщо зміна RD або RT у `configure session` порушила імпорт віддалених MAC/IP, негайно відкотіться за таймером `commit timer` або командою `configure session abort`.'
      ],
      expected: 'Simulated evidence: `show bgp evpn route-type mac-ip detail` виводить `RD: 10.255.0.11:10100`, `ExtComm: RT:10100:10100, RT:50001:50001, Encapsulation:vxlan, Router MAC:00:1c:73:00:00:99`, підтверджуючи коректний імпорт запису хоста і для L2, і для L3 EVPN.',
      labExercise: {
        title: 'Проєктування та перевірка VTEP, RD/RT і фільтра Route-Target на Spine',
        objectives: [
          'Перевірити розділення унікального RD з `Loopback0` і спільного Anycast VTEP на `Loopback1`.',
          'Перевірити збереження EVPN-маршрутів на Spine за допомогою `no bgp default route-target filter`.'
        ],
        steps: [
          'Складіть таблицю адресації/VNI для 2 орендарів (`PROD` = L3VNI `50001`, VLAN `100/101`; `DEV` = L3VNI `50002`, VLAN `200/201`) на 4 лифах.',
          'Налаштуйте VLAN 100 лише на Leaf-1 і VLAN 101 лише на Leaf-3 (обидва в `VRF-PROD`).',
          'Виконайте `show bgp evpn route-type mac-ip detail` на Leaf-3 і переконайтеся, що Type-2 від Leaf-1 несе `RT:50001:50001` та з’являється в `show ip route vrf VRF-PROD` на Leaf-3.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спайни отримують EVPN-маршрути Type-2/Type-3 від Leaf-1, але `show bgp evpn summary` показує `0` маршрутів, переданих на Leaf-2',
          causes: [
            'Спайни не мають локальних RT для `vlan 100` чи `vrf TENANT-PROD`, а активний `bgp default route-target filter` (RTC за замовчуванням) змусив Spine відкинути EVPN-маршрути з невідомими RT!'
          ],
          resolution: [
            'Додайте `no bgp default route-target filter` у секції `address-family evpn` на всіх Spine Route Server/Reflector (або правильно налаштуйте Route-Target Constraint) і виконайте `clear bgp evpn * soft`.'
          ]
        },
        {
          symptom: 'Leaf-1 та Leaf-2 в MLAG обидва анонсують MAC хоста, проте віддалений Leaf-3 бачить лише один шлях або флапає між ними',
          causes: [
            'Обидва піри MLAG помилково задали однаковий `rd` (на основі спільного `Loopback1` замість унікального `Loopback0`), через що Spine приховав другий анонс.'
          ],
          resolution: [
            'Переконайтеся, що кожен комутатор будує RD з унікального `Loopback0` (`10.255.0.11:<VNI>` проти `10.255.0.12:<VNI>`), розділяючи лише `Loopback1` для VTEP площини даних.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому пара MLAG повинна мати УНІКАЛЬНІ IP-адреси `Loopback0` для BGP RD і водночас ІДЕНТИЧНИЙ IP на `Loopback1` як VXLAN VTEP?',
          a: 'Коротка відповідь: спільний `Loopback1` показує обидва комутатори MLAG як один логічний VTEP у площині даних, тоді як унікальні RD на базі `Loopback0` змушують Spine/Route Reflector зберегти обидва шляхи EVPN у площині керування.\n\nДеталі: якщо `Leaf-1` і `Leaf-2` матимуть однаковий RD (`Loopback1:VNI`), Spine або RR бачитиме два оновлення з однаковим NLRI + RD і передасть лише один найкращий шлях — приховавши другого піра при асиметричних відмовах. Використання `Loopback0:VNI` дає унікальні NLRI, а `Loopback1` — спільний ECMP Anycast VTEP.',
          difficulty: 'Principal'
        },
        {
          q: 'Як у режимі Symmetric IRB віддалений лиф, на якому взагалі НЕ налаштовано VLAN 100, усе одно вивчає `/32` маршрут хоста із VLAN 100 на Leaf-1?',
          a: 'Коротка відповідь: Leaf-1 експортує маршрут EVPN Type-2 MAC/IP із ОБОМА Route Target — для L2VNI (`10100:10100`) і для L3VNI орендаря (`50001:50001`), плюс розширену спільноту Router MAC.\n\nМеханізм: віддалений Leaf-3 має `vrf TENANT-PROD` (`RT 50001:50001`), навіть без VLAN 100. Оскільки маршрут Type-2 несе `RT:50001:50001`, Leaf-3 імпортує `/32` IP у `TENANT-PROD` із прив’язкою до VTEP і Router MAC Leaf-1 для миттєвого маршрутизування Symmetric IRB.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Projektowanie EVPN-VXLAN: VTEP Loopback1, L2VNI vs L3VNI oraz schematy RD/RT',
      designBrief: 'Zaprojektuj czystą separację BGP Loopback0 od VTEP Loopback1, deterministyczną numerację L2VNI/L3VNI, unikalne Route Distinguishers na każdy VTEP i bezkonfliktowe Route Targets.',
      overview: 'Spójna numeracja w EVPN-VXLAN zapobiega najpoważniejszym awariom wielodzierżawczych centrów danych — przypadkowemu wyciekowi tras między VRF, ukrywaniu ścieżek przez Spine/Route Reflector wskutek identycznych RD oraz problemom z niespójnym VTEP w MLAG. Standard Arista rozdziela **`Loopback0` (płaszczyzna sterowania)** i **`Loopback1` (współdzielony Anycast VTEP płaszczyzny danych)** wraz z przewidywalnymi **L2VNI (`10000+VLAN`)**, **L3VNI (`50000+VRF`)**, unikalnym **RD** na przełącznik i spójnymi regułami **RT**.',
      keyConcepts: [
        {
          term: 'Dlaczego `Loopback0` (Control) musi być oddzielony od `Loopback1` (VTEP)',
          detail: 'W parze MLAG `Leaf-1` (`Loopback0 10.255.0.11/32`) i `Leaf-2` (`Loopback0 10.255.0.12/32`) wymagają unikalnych IP dla sesji BGP oraz unikalnych RD, podczas gdy oba węzły współdzielą JEDEN **Anycast VTEP IP** na `Loopback1` (`10.255.1.11/32`), aby zdalne liście widziały parę MLAG jako pojedynczy cel VXLAN. Na liściach bez MLAG z ESI-LAG `Loopback1` pozostaje unikalny dla każdego liścia.'
        },
        {
          term: 'Deterministyczna numeracja L2VNI i L3VNI',
          detail: 'Mapuj L2VNI przewidywalnie z ID sieci VLAN — np. `10000 + VLAN` (`VLAN 100` -> `VNI 10100` lub `100000 + VLAN` w większych wdrożeniach) — i przydzielaj L3VNI z całkowicie rozłącznego bloku, jak `50001..50999` (`VRF-PROD` -> `50001`, `VRF-DEV` -> `50002`). Nigdy nie współdziel tej samej liczby jako L2VNI i L3VNI!'
        },
        {
          term: 'Zasada unikalności Route Distinguisher (`<Loopback0>:<VNI>`)',
          detail: 'RD NIE kontroluje importu ani eksportu tras — służy wyłącznie rozróżnianiu identycznych prefiksów MAC/IP w MP-BGP! Zawsze koduj **unikalny dla przełącznika `Loopback0_IP:<VNI>`** (`10.255.0.11:10100` na Leaf-1 i `10.255.0.12:10100` na Leaf-2). Identyczny RD na obu węzłach MLAG za Spine/RR spowoduje stłumienie jednej z tras przy wyborze najlepszej ścieżki BGP!'
        },
        {
          term: 'Dopasowanie Route Target (RT) i podwójny eksport L2VNI + L3VNI',
          detail: 'RT decydują, które MAC-VRF i IP-VRF importują trasę. Dla L2VNI (`vlan 100`) stosuj `route-target both 10100:10100` (lub `<ASN>:<L2VNI>`), a dla L3VNI (`vrf PROD`) — `route-target import/export evpn 50001:50001`. Gdy host wyśle ARP w VLAN 100 wewnątrz VRF PROD, EOS eksportuje trasę Type-2 MAC/IP z OBOMA tagami `RT:10100:10100` oraz `RT:50001:50001`, dzięki czemu zdalne liście nieposiadające VLAN 100 i tak wpiszą jego `/32` do `VRF PROD`!'
        }
      ],
      architectureDetails: [
        'Model `vlan-aware-bundle` vs osobne sekcje `vlan <id>` w `router bgp` EOS: Arista EOS wspiera zarówno indywidualne bloki `vlan <id>` (1:1 VLAN do MAC-VRF, najprostsze do izolacji RT per VLAN), jak i `vlan-aware-bundle <name>` (grupowanie wielu sieci VLAN jednego dzierżawcy pod wspólnym RD/RT MAC-VRF, drastycznie redukując narzut BGP EVPN przy dużej liczbie VLAN-ów).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie używaj ponownie raz zajętych VNI, RD ani RT między dzierżawcami — kolizja RT natychmiast wywołuje przeciek tras między VRF! Upewnij się, że przełączniki Spine w trybie eBGP EVPN zachowują `next-hop-unchanged` ORAZ nie odrzucają obcych RT (`no bgp default route-target filter`, gdy Spine działają jako serwery tras EVPN bez lokalnych VRF!).',
        'Deterministyczna procedura wycofania: zapisz `show bgp evpn summary`, `show vxlan vtep` i `show running-config section router bgp`. Jeśli zmiana RD lub RT w `configure session` przerwie import zdalnych MAC/IP, natychmiast wycofaj przez wygaśnięcie `commit timer` lub polecenie `configure session abort`.'
      ],
      expected: 'Simulated evidence: `show bgp evpn route-type mac-ip detail` wyświetla `RD: 10.255.0.11:10100`, `ExtComm: RT:10100:10100, RT:50001:50001, Encapsulation:vxlan, Router MAC:00:1c:73:00:00:99`, potwierdzając poprawny import wpisu hosta dla konsumentów L2 i L3 EVPN.',
      labExercise: {
        title: 'Projekt i weryfikacja VTEP, RD/RT oraz filtra Route-Target na Spine',
        objectives: [
          'Zweryfikować rozdzielenie unikalnego RD na bazie `Loopback0` od współdzielonego Anycast VTEP `Loopback1`.',
          'Zaobserwować zachowanie tras EVPN na Spine przy `no bgp default route-target filter`.'
        ],
        steps: [
          'Zaprojektuj tabelę adresacji/VNI dla 2 dzierżawców (`PROD` = L3VNI `50001`, VLAN `100/101`; `DEV` = L3VNI `50002`, VLAN `200/201`) na 4 liściach.',
          'Wdróż VLAN 100 wyłącznie na Leaf-1 i VLAN 101 wyłącznie na Leaf-3 (oba w `VRF-PROD`).',
          'Uruchom `show bgp evpn route-type mac-ip detail` na Leaf-3 i potwierdź, że trasa Type-2 z Leaf-1 niesie `RT:50001:50001` i trafia do `show ip route vrf VRF-PROD` na Leaf-3.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełączniki Spine odbierają trasy EVPN Type-2/Type-3 od Leaf-1, lecz `show bgp evpn summary` wykazuje `0` tras rozgłaszanych do Leaf-2',
          causes: [
            'Spine nie mają skonfigurowanych lokalnych RT dla `vlan 100` lub `vrf TENANT-PROD`, a aktywny `bgp default route-target filter` (domyślne RTC) kazał Spine odrzucić trasy EVPN dla obcych RT!'
          ],
          resolution: [
            'Skonfiguruj `no bgp default route-target filter` pod `address-family evpn` na wszystkich serwerach/reflektorach tras Spine (albo wdróż poprawnie Route-Target Constraint) i wykonaj `clear bgp evpn * soft`.'
          ]
        },
        {
          symptom: 'Leaf-1 i Leaf-2 w MLAG oba ogłaszają MAC hosta, ale zdalny Leaf-3 uczy się tylko jednej ścieżki lub skacze między nimi',
          causes: [
            'Oba przełączniki MLAG przypadkowo użyły identycznego `rd` (pochodnego od wspólnego `Loopback1` zamiast unikalnego `Loopback0`), przez co Spine ukrył jedno ogłoszenie.'
          ],
          resolution: [
            'Upewnij się, że każdy przełącznik wylicza RD z własnego unikalnego `Loopback0` (`10.255.0.11:<VNI>` vs `10.255.0.12:<VNI>`), współdzieląc wyłącznie `Loopback1` dla płaszczyzny danych VTEP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego para MLAG musi używać UNIKALNYCH adresów `Loopback0` dla BGP RD, współdzieląc jednocześnie IDENTYCZNY adres `Loopback1` jako VXLAN VTEP?',
          a: 'Krótka odpowiedź: współdzielony `Loopback1` prezentuje oba liście MLAG jako jeden logiczny VTEP w płaszczyźnie danych, podczas gdy unikalne RD z `Loopback0` gwarantują, że Spine/Route Reflector zachowają ścieżki obu partnerów w płaszczyźnie sterowania.\n\nSzczegóły: gdyby `Leaf-1` i `Leaf-2` miały ten sam RD (`Loopback1:VNI`), Spine lub RR zobaczy dwa wpisy z identycznym NLRI + RD i przekaże tylko jedną najlepszą ścieżkę — ukrywając drugiego partnera przy awarii asymetrycznej. `Loopback0:VNI` daje rozłączne NLRI, a `Loopback1` wspólny cel ECMP Anycast VTEP.',
          difficulty: 'Principal'
        },
        {
          q: 'W trybie Symmetric IRB, w jaki sposób zdalny liść nieposiadający w ogóle skonfigurowanego VLAN 100 poznaje mimo to trasę `/32` do hosta w VLAN 100 na Leaf-1?',
          a: 'Krótka odpowiedź: Leaf-1 eksportuje trasę EVPN Type-2 MAC/IP z OBOMA Route Target — dla L2VNI (`10100:10100`) i dla L3VNI dzierżawcy (`50001:50001`), wraz z rozszerzoną społecznością Router MAC.\n\nMechanizm: zdalny Leaf-3 posiada `vrf TENANT-PROD` (`RT 50001:50001`) nawet bez VLAN 100. Ponieważ trasa Type-2 zawiera `RT:50001:50001`, Leaf-3 importuje `/32` IP do `TENANT-PROD` wskazując VTEP i Router MAC Leaf-1 dla natychmiastowego routingu Symmetric IRB.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 13: arista-evpn-types-arp-suppression
  // =========================================================================
  regTopic(
    'arista-evpn-types-arp-suppression',
    {
      title: 'Типи маршрутів EVPN 2, 3, 5 та механіка й крайні випадки ARP Suppression',
      designBrief: 'Опануйте оголошення EVPN Type-2 MAC/IP, Type-3 IMET ingress replication та Type-5 IP Prefix в Arista EOS, включно з кешами ARP suppression, «мовчазними хостами» і порядковими номерами MAC mobility.',
      overview: 'BGP EVPN замінює класичний flood-and-learn Ethernet площини даних детермінованою сигналізацією площини керування через маршрути **Type-2 (MAC/IP)**, **Type-3 (IMET)** та **Type-5 (IP Prefix)**. Розуміння того, як саме EOS формує списки головного тиражування BUM, відповідає на локальні ARP-запити через **ARP suppression** без флуду через Spine та відстежує міграцію ВМ через **розширені спільноти MAC mobility**, є ключовим для захисту фабрики від широкомовних штормів і проблем із тихими хостами.',
      keyConcepts: [
        {
          term: 'Type-2 (MAC та MAC/IP) + порядкові номери MAC Mobility',
          detail: 'Коли Leaf-1 вивчає MAC у VLAN 100 (або MAC+IP через ARP/GARP), він породжує маршрут EVPN Type-2. При vMotion ВМ на Leaf-2 той фіксує локальне переміщення MAC та анонсує Type-2 зі збільшеним лічильником `MAC Mobility` (`seq 1` > `seq 0`), змушуючи Leaf-1 чисто відкликати застарілий запис.'
        },
        {
          term: 'Type-3 (IMET — Inclusive Multicast Ethernet Tag)',
          detail: 'Кожен лиф, що обслуговує L2VNI `10100`, анонсує Type-3 IMET на VNI зі своїм VTEP IP (`Loopback1`) і міткою PMSI Ingress Replication. EOS будує список флуду `show vxlan vtep` для кожного VNI прямо з Type-3 — і ніколи не шле BUM-трафік VLAN 100 на лифи, які не беруть участь у VLAN 100!'
        },
        {
          term: 'Type-5 (IP Prefix) для підмереж і зовнішніх маршрутів',
          detail: 'Type-5 анонсує цілі CIDR-префікси IPv4/IPv6 (`10.100.0.0/24` або зовнішній `0.0.0.0/0`) всередині клієнтського L3VNI (`redistribute connected` / `static` / `bgp`). Це дозволяє Border Leaf і хостам без локального VLAN вільно маршрутизуватися без потреби вивчати кожен `/32` хоста.'
        },
        {
          term: 'ARP Suppression (`arp suppression` / Proxy ARP) і пастка мовчазних хостів',
          detail: 'Із ARP suppression (`interface Vlan100 -> ip virtual-router` / кеш відповідей ARP з таблиці Type-2 MAC/IP) Leaf-1 перехоплює локальний широкомовний ARP (`Who has 10.100.0.25?`) і відповідає з локальної таблиці BGP Type-2! Крайній випадок: **мовчазний хост** (сервер, що лише приймає і ніколи не шле ARP/GARP) має в Type-2 лише MAC без прив’язки IP — тож ARP suppression не спрацює без резервного флуду BUM ARP або проактивного опитування ARP.'
        }
      ],
      architectureDetails: [
        'Узгодження таймерів ARP Aging і MAC Aging в EOS: завжди тримайте час старіння MAC (`mac address-table aging-time`, типово 300 с) і таймаут ARP на SVI (`arp aging timeout`, типово 14400 с / 4 години!) узгодженими або налаштованими (наприклад, ARP timeout <= 1200–1800 с або проактивне оновлення ARP), щоб застарілі зв’язки MAC/IP не змушували ARP suppression віддавати хибні MAC.',
        'Передумови та попередження про операційні ризики: не вимикайте наосліп Type-3 флуд під час пошуку проблем із тихими хостами й остерігайтеся петель дубльованих MAC (`MAC move` тріпотіння): якщо два сервери випадково мають однаковий підроблений MAC або є петля між Leaf-1 і Leaf-2, захист EOS **MAC Mobility duplicate detection** заморожує/блокує флапуючий MAC після частих переходів (типово `5 переміщень за 180с`) до скидання!',
        'Детермінована процедура відкату: зніміть `show bgp evpn route-type imet`, `show bgp evpn route-type mac-ip` та `show vxlan address-table`. Якщо ввімкнення ARP suppression ламає старі кластери з плаваючими VIP CARP/Keepalived без GARP, відкотіть `no arp suppression` (або ввімкніть проактивне ARP-зондування) у `configure session` із `commit timer`.'
      ],
      expected: 'Simulated evidence: `show bgp evpn route-type imet` містить віддалений VTEP `10.255.1.12` для VNI `10100`, `show bgp evpn route-type mac-ip` показує `0050.56ab.1122 / 10.100.0.25` із `seq 1`, а `show bgp evpn host-flap` підтверджує `0` заблокованих дублікатів MAC.',
      labExercise: {
        title: 'Спостереження за сигналізацією EVPN Type-2/3/5, мобільністю vMotion та виявленням Host-Flap',
        objectives: [
          'Переконатися, що списки Type-3 IMET обмежують тиражування VNI лише задіяними лифами.',
          'Зафіксувати зростання sequence у Type-2 MAC mobility при імітації живої міграції ВМ.'
        ],
        steps: [
          'Налаштуйте `VLAN 100` (`VNI 10100`) лише на Leaf-1 і Leaf-2, а `VLAN 200` (`VNI 10200`) лише на Leaf-1 і Leaf-3; виконайте `show vxlan flood vtep` на Leaf-1, щоб перевірити різні списки розсилки.',
          'Перемістіть тестовий MAC `0050.56aa.0010` із Leaf-1 на Leaf-2 та перевірте у `show bgp evpn route-type mac-ip`, як `Seq: 1` витісняє `Seq: 0`.',
          'Перевірте `show bgp evpn host-flap` і `show bgp evpn route-type ip-prefix` для підтвердження видимості підмереж Type-5.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'ВМ-A на Leaf-1 не може отримати ARP для пасивної резервної ВМ-B на Leaf-2, поки ВМ-B сама не надішле вихідний трафік',
          causes: [
            'ВМ-B — мовчазний хост: Leaf-2 знає її MAC (Type-2 MAC-only) через L2-лінк чи пропуск GARP, або ще не має ARP-запису, а жорсткий ARP suppression відкинув початковий широкомовний ARP без флуду.'
          ],
          resolution: [
            'Перевірте `show bgp evpn route-type mac-ip` на Leaf-2, щоб упевнитися у відсутності IP `10.100.0.25`.',
            'Налаштуйте проактивне опитування хоста (`ip arp` / `arp monitor-mac-ip` / fallback-флуд при промаху ARP у VXLAN) або періодичний GARP/пінг із мовчазного хоста.'
          ]
        },
        {
          symptom: 'Віртуальна IP-адреса (кластер Keepalived/HA) періодично зникає між лифами, а `show bgp evpn host-flap` показує MAC у карантині',
          causes: [
            'Два вузли кластера одночасно передавали пакети/ARP з однаковим MAC через різні лифи (або спрацювала петля L2), активувавши захист EOS EVPN від дублікатів MAC (`5` переходів за `180s`).'
          ],
          resolution: [
            'Перегляньте `show bgp evpn host-flap` та syslog `%EVPN-4-HOST_FLAP`, щоб знайти два конкуруючі порти/лифи.',
            'Спершу усуньте дублювання MAC у кластері чи L2-петлю, а потім скиньте або дочекайтеся завершення таймера блокування (`clear bgp evpn host-flap` за потреби).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як EVPN Type-3 (IMET) не допускає, щоб лиф без VLAN 200 отримував широкомовний трафік для VLAN 200?',
          a: 'Коротка відповідь: кожен лиф породжує маршрути Type-3 IMET ВИКЛЮЧНО для локально створених L2VNI, тому списки розсилки віддалених вузлів включають лише зацікавлені VTEP.\n\nМеханізм: коли Leaf-1 має VLAN 200 (`VNI 10200`), а Leaf-4 не має, Leaf-4 ніколи не анонсує маршрут Type-3 IMET із `RT:10200:10200`. Відповідно список `show vxlan flood vtep` для VNI `10200` на Leaf-1 повністю виключає Leaf-4 — прибираючи зайве тиражування BUM через спайни.',
          difficulty: 'Senior'
        },
        {
          q: 'Що змушує захист від дублікатів MAC (`host-flap`) в EVPN заморозити робочий MAC і чому для тихих хостів інколи відмовляє ARP suppression?',
          a: 'Коротка відповідь: часті перескакування MAC між двома VTEP (наприклад, 5 переходів за 180 с через петлю або збійний HA-кластер) активують карантин дублів MAC, тоді як тихі хости не мають прив’язки IP-до-MAC у Type-2 до першого вихідного L3/ARP-пакета.\n\nВиправлення: спершу приберіть петлю чи дублікат MAC перед очищенням `host-flap`, а для мовчазних хостів забезпечте резервний флуд при промаху ARP або проактивне ARP-зондування зі шлюзу, щоб Leaf-1 міг розіслати початковий ARP Who-Has через Type-3 IMET.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Typy tras EVPN 2, 3, 5 oraz mechanika i przypadki brzegowe ARP Suppression',
      designBrief: 'Opanuj rozgłoszenia EVPN Type-2 MAC/IP, Type-3 IMET ingress replication i Type-5 IP Prefix w Arista EOS, w tym bufory ARP suppression, pułapki cichych hostów i numery sekwencyjne MAC mobility.',
      overview: 'BGP EVPN zastępuje tradycyjny flood-and-learn sieci Ethernet deterministyczną sygnalizacją płaszczyzny sterowania przez trasy **Type-2 (MAC/IP)**, **Type-3 (IMET)** oraz **Type-5 (IP Prefix)**. Zrozumienie, jak dokładnie EOS buduje listy replikacji BUM, odpowiada lokalnie na żądania ARP dzięki **ARP suppression** bez zalewania przełączników Spine i wykrywa migrację maszyn wirtualnych przez **rozszerzone społeczności MAC mobility**, chroni fabrykę przed burzami rozgłoszeniowymi i czarnymi dziurami.',
      keyConcepts: [
        {
          term: 'Type-2 (MAC i MAC/IP) + numery sekwencyjne MAC Mobility',
          detail: 'Gdy Leaf-1 nauczy się adresu MAC w VLAN 100 (lub MAC+IP z ARP/GARP), rozgłasza trasę EVPN Type-2. Po vMotion maszyny na Leaf-2 ten wykrywa lokalne przeniesienie MAC i ogłasza Type-2 z podbitym licznikiem `MAC Mobility` (`seq 1` > `seq 0`), zmuszając Leaf-1 do czystego wycofania starego wpisu.'
        },
        {
          term: 'Type-3 (IMET — Inclusive Multicast Ethernet Tag)',
          detail: 'Każdy liść obsługujący L2VNI `10100` ogłasza trasę Type-3 IMET per VNI ze swoim adresem VTEP (`Loopback1`) i etykietą PMSI Ingress Replication. EOS buduje listę zalewania `show vxlan vtep` per VNI bezpośrednio z tras Type-3 — nigdy nie wysyłając ruchu BUM VLAN 100 do liści nieposiadających VLAN 100!'
        },
        {
          term: 'Type-5 (IP Prefix) dla podsieci i tras zewnętrznych',
          detail: 'Type-5 rozgłasza całe prefiksy CIDR IPv4/IPv6 (`10.100.0.0/24` lub domyślny `0.0.0.0/0`) wewnątrz L3VNI dzierżawcy (`redistribute connected` / `static` / `bgp`). Pozwala to Border Leaf i hostom na liściach bez lokalnej sieci VLAN routować się bez konieczności nauki każdego pojedynczego `/32` hosta.'
        },
        {
          term: 'ARP Suppression (`arp suppression` / Proxy ARP) i pułapki cichych hostów',
          detail: 'Z włączonym ARP suppression (`interface Vlan100 -> ip virtual-router` / pamięć odpowiedzi ARP z tablicy Type-2 MAC/IP) Leaf-1 przechwytuje lokalne rozgłoszenia ARP (`Who has 10.100.0.25?`) i odpowiada z własnej tablicy BGP Type-2! Przypadek brzegowy: **cichy host** (serwer wyłącznie odbierający, który nie wysyła ARP ani GARP) ma w Type-2 sam MAC bez powiązania IP — więc ARP suppression zawiedzie bez awaryjnego floodu ARP lub aktywnego sondowania ARP.'
        }
      ],
      architectureDetails: [
        'Synchronizacja czasów starzenia ARP i MAC w EOS: zawsze utrzymuj starzenie MAC (`mac address-table aging-time`, domyślnie 300 s) i czas życia ARP na SVI (`arp aging timeout`, domyślnie 14400 s / 4 godziny!) zsynchronizowane lub odpowiednio dostrojone (np. ARP timeout <= 1200–1800 s albo aktywne odświeżanie ARP), aby nieaktualne wpisy nie powodowały serwowania starych adresów MAC przez ARP suppression.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nie wyłączaj ślepo zalewania Type-3 podczas diagnozy cichych hostów i uważaj na pętle zduplikowanych MAC (`MAC move` thrashing): jeśli dwa serwery przypadkiem używają sfałszowanego tego samego MAC lub pętla między Leaf-1 a Leaf-2 odbija ramki, mechanizm EOS **MAC Mobility duplicate detection** zamrozi ruch dla skaczącego MAC po szybkich przenosinach (domyślnie `5 ruchów w 180s`) do momentu odblokowania!',
        'Deterministyczna procedura wycofania: zapisz `show bgp evpn route-type imet`, `show bgp evpn route-type mac-ip` i `show vxlan address-table`. Jeśli włączenie ARP suppression psuje starsze klastry z pływającymi adresami VIP CARP/Keepalived pomijającymi GARP, cofnij do `no arp suppression` (lub włącz aktywne sondowanie ARP) w `configure session` z `commit timer`.'
      ],
      expected: 'Simulated evidence: `show bgp evpn route-type imet` zawiera zdalny VTEP `10.255.1.12` dla VNI `10100`, `show bgp evpn route-type mac-ip` trzyma `0050.56ab.1122 / 10.100.0.25` z `seq 1`, a `show bgp evpn host-flap` potwierdza `0` stłumionych duplikatów MAC.',
      labExercise: {
        title: 'Obserwacja sygnalizacji EVPN Type-2/3/5, mobilności vMotion i detekcji Host-Flap',
        objectives: [
          'Zweryfikować, że listy Type-3 IMET ograniczają replikację VNI wyłącznie do uczestniczących liści.',
          'Zaobserwować wzrost numeru sekwencji Type-2 MAC mobility podczas symulowanej migracji VM.'
        ],
        steps: [
          'Skonfiguruj `VLAN 100` (`VNI 10100`) wyłącznie na Leaf-1 i Leaf-2 oraz `VLAN 200` (`VNI 10200`) wyłącznie na Leaf-1 i Leaf-3; uruchom `show vxlan flood vtep` na Leaf-1, by potwierdzić osobne zbiory zalewania.',
          'Przenieś testowy MAC `0050.56aa.0010` z Leaf-1 na Leaf-2 i sprawdź w `show bgp evpn route-type mac-ip`, jak `Seq: 1` zastępuje `Seq: 0`.',
          'Sprawdź `show bgp evpn host-flap` oraz `show bgp evpn route-type ip-prefix`, potwierdzając widoczność podsieci Type-5.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'VM-A na Leaf-1 nie może rozwiązać ARP do pasywnej zapasowej VM-B na Leaf-2, dopóki VM-B sama nie wyśle ruchu wychodzącego',
          causes: [
            'VM-B to cichy host: Leaf-2 poznał jej MAC (Type-2 MAC-only) na warstwie L2 lub ominął GARP albo brakuje wpisu ARP, a restrykcyjny ARP suppression odrzucił początkowy rozgłos ARP bez zalewania.'
          ],
          resolution: [
            'Sprawdź `show bgp evpn route-type mac-ip` na Leaf-2, czy brakuje adresu IP `10.100.0.25`.',
            'Skonfiguruj aktywne sondowanie hosta (`ip arp` / `arp monitor-mac-ip` / awaryjne zalewanie przy chybieniu ARP w VXLAN) albo wyzwalaj okresowy GARP/ping z cichego hosta.'
          ]
        },
        {
          symptom: 'Wirtualny adres IP (klaster Keepalived/HA) losowo przestaje działać między liśćmi, a `show bgp evpn host-flap` pokazuje zablokowany MAC',
          causes: [
            'Dwa węzły klastra wysyłały nakładające się ramki/ARP dla tego samego MAC przez dwa liście (lub pętla L2 odbijała pakiety), uruchamiając wykrywanie duplikatów MAC EVPN (`5` przeskoków w `180s`).'
          ],
          resolution: [
            'Sprawdź `show bgp evpn host-flap` oraz syslog `%EVPN-4-HOST_FLAP`, wskazując dwa rywalizujące liście/porty.',
            'Najpierw usuń duplikację MAC w klastrze lub pętlę L2, a potem wyczyść lub odczekaj wygaśnięcie blokady (`clear bgp evpn host-flap` w razie potrzeby).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób EVPN Type-3 (IMET) zapobiega sytuacji, w której liść nieposiadający VLAN 200 odbiera zalewany ruch rozgłoszeniowy z VLAN 200?',
          a: 'Krótka odpowiedź: każdy liść generuje trasy Type-3 IMET WYŁĄCZNIE dla L2VNI lokalnie uruchomionych na tym liściu, więc listy replikacji zdalnych węzłów obejmują tylko zainteresowane VTEP.\n\nMechanizm: gdy Leaf-1 posiada VLAN 200 (`VNI 10200`), a Leaf-4 nie, Leaf-4 nigdy nie ogłasza trasy Type-3 IMET z `RT:10200:10200`. W efekcie lista `show vxlan flood vtep` na Leaf-1 dla VNI `10200` całkowicie pomija Leaf-4 — eliminując zbędną replikację BUM przez Spine.',
          difficulty: 'Senior'
        },
        {
          q: 'Co sprawia, że ochrona przed duplikacją MAC (`host-flap`) w EVPN zamraża adres MAC, i dlaczego w przypadku cichych hostów czasem zawodzi ARP suppression?',
          a: 'Krótka odpowiedź: gwałtowne przeskoki MAC między dwoma VTEP (np. 5 przeskoków w 180 s z pętli lub wadliwego klastra HA) uruchamiają blokadę duplikatów, natomiast ciche hosty nie mają powiązania IP-do-MAC w Type-2 do chwili wysłania pakietu L3/ARP.\n\nRozwiązanie: najpierw usuń pętlę lub zdublowany MAC przed czyszczeniem `host-flap`, a dla cichych hostów zapewnij awaryjny flood przy braku wpisu ARP lub aktywne odpytywanie ARP z bramy, by Leaf-1 mógł rozesłać pierwsze ARP Who-Has po Type-3 IMET.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 14: arista-anycast-mlag-vs-evpn-mh
  // =========================================================================
  regTopic(
    'arista-anycast-mlag-vs-evpn-mh',
    {
      title: 'Архітектура Multihoming: MLAG Anycast VTEP проти EVPN ESI-LAG (Type-1 / Type-4)',
      designBrief: 'Порівняйте мультихомінг на базі спільного VTEP у MLAG зі стандартизованим EVPN All-Active ESI-LAG (маршрути Type-1 EAD та вибори DF Type-4 ES), включаючи Distributed Anycast Gateway і поведінку при відмовах.',
      overview: 'Arista EOS підтримує у фабриках EVPN-VXLAN обидві провідні архітектури подвійного підключення серверів: **MLAG зі спільним Anycast VTEP (`Loopback1`)** і стандартизований **EVPN All-Active Multihoming (ESI-LAG, RFC 7432)**. Якщо MLAG домінує в корпоративних ЦОД завдяки операційній простоті й локальній комутації L2 без зайвого шуму BGP, то **EVPN ESI-LAG** повністю позбувається фізичного Peer-Link та масштабує active-active серверні LAG на 3 або 4 лифи за допомогою маршрутів EVPN **Type-1** і **Type-4**.',
      keyConcepts: [
        {
          term: 'Distributed Anycast Gateway (`ip address virtual` проти `ip virtual-router address`)',
          detail: 'Обидві архітектури використовують єдиний глобальний віртуальний MAC (`ip virtual-router mac-address 00:1c:73:00:00:99`). У EVPN Symmetric IRB на багатьох лифах усі комутатори отримують ідентичний `ip address virtual 10.100.0.1/24` (економія унікальних SVI IP та миттєва міграція ВМ!). Примітка: якщо DHCP relay чи зовнішня маршрутизація потребують унікального IP на кожному SVI, поєднуйте `ip address <unique>` + `ip virtual-router address <vip>`.'
        },
        {
          term: 'Механіка спільного VTEP у MLAG (`Loopback1`)',
          detail: 'Обидва комутатори пари MLAG налаштовують ідентичну VTEP-адресу `Loopback1` (`10.255.1.11/32`). Віддалені лифи бачать єдиний логічний VTEP, доступний по ECMP через Spine-до-Leaf-1 та Spine-до-Leaf-2. Якщо Leaf-1 втрачає серверний лінк (`Po10`), трафік від віддалених VTEP на Leaf-1 переходить по MLAG Peer-Link (`Port-Channel1000`) на сервер через Leaf-2.'
        },
        {
          term: 'EVPN ESI-LAG: Type-1 (EAD/ES і EAD/EVI) та Type-4 (ES / вибори DF)',
          detail: 'Кожен лиф тримає УНІКАЛЬНИЙ `Loopback1` VTEP і не має Peer-Link! Серверні port-channel отримують однаковий 10-байтовий Ethernet Segment Identifier (`evpn ethernet-segment -> identifier 0000:1111:...` + `lacp system-id`). Лифи анонсують маршрути **Type-1 EAD** для **aliasing** (балансування ECMP з віддалених VTEP на всі лифи цього ESI) та **mass-withdraw** (миттєва збіжність при падінні лінку), а також **Type-4 ES** для вибору єдиного **Designated Forwarder (DF)** на VLAN, щоб сервер не отримував дублікатів BUM!'
        },
        {
          term: 'Компроміси швидкої збіжності та радіуса ураження',
          detail: 'В ESI-LAG при втраті всіх аплінків Spine Leaf-1 відкликає Type-1 EAD/ES (або віддалені VTEP оновлюють aliasing через площину керування), тоді як MLAG не створює жодного шуму BGP при падінні одного серверного лінку завдяки миттєвому мосту через Peer-Link.'
        }
      ],
      architectureDetails: [
        'BUM Split-Horizon в ESI-LAG проти MLAG: в ESI-LAG без Peer-Link, коли Server-A шле broadcast-кадр на Leaf-1, Leaf-1 інкапсулює його з міткою ESI (або перевіркою VTEP) по VXLAN на Leaf-2; Leaf-2 бачить, що вихідний ESI збігається з його локальним `Po10` ESI, і відкидає кадр за **split-horizon фільтрацією**, тоді як лише обраний **DF** передає віддалений BUM вниз на Server-A.',
        'Передумови та попередження про операційні ризики: ніколи не змішуйте MLAG та ESI-LAG на одній парі лифів для того самого серверного port-channel і ніколи не призначайте дубльовані 10-байтові ESI різним стійкам (автогенерація з LACP або строгий облік IPAM/AVD унеможливлюють колізії!). Завжди перевіряйте стан DF у `show evpn ethernet-segment` перед перемиканням ESI-LAG хостів.',
        'Детермінована процедура відкату: збережіть знімки `show bgp evpn route-type ethernet-segment`, `show bgp evpn route-type auto-discovery` і `show mlag detail` перед зміною `evpn ethernet-segment` ID чи `lacp system-id`. Якщо будь-який лінк LAG не збирається в LACP (`show port-channel detailed`), відкотіться через `configure session` із `commit timer`.'
      ],
      expected: 'Simulated evidence: `show evpn ethernet-segment` показує `ESI: 0011:2233:4455:6677:0010`, `Interface: Port-Channel10 (Up)`, `Designated Forwarder` = `Leaf-1` для VLAN 100 та `Leaf-2` для VLAN 200 (розподіл навантаження DF по VLAN), а віддалений Leaf-3 встановлює 2 шляхи ECMP VTEP (`10.255.1.11` і `10.255.1.12`) через Type-1 EAD aliasing.',
      comparisonTable: {
        title: 'Мультихомінг Arista EVPN-VXLAN: MLAG Shared VTEP проти EVPN ESI-LAG',
        headers: [
          'Параметр дизайну',
          'MLAG + спільний VTEP (`Loopback1`)',
          'EVPN All-Active ESI-LAG'
        ],
        rows: [
          [
            'Фізичний Peer-Link',
            'Обов’язковий (`Port-Channel1000` + `Vlan4094`)',
            'Не потрібен (економить по 2 порти 100G/400G на пару)'
          ],
          [
            'Максимум лифів на один LAG',
            '2 лифи (сувора пара)',
            '2, 3 або 4+ лифів (N-сторонній мультихомінг)'
          ],
          [
            'Адресація VTEP',
            'Спільний ідентичний `Loopback1` на пару',
            'Унікальний `Loopback1` на кожен лиф'
          ],
          [
            'Використовувані типи маршрутів EVPN',
            'Лише Type-2, Type-3, Type-5',
            'Type-1 (EAD), Type-2, Type-3, Type-4 (ES), Type-5'
          ],
          [
            'Втрата одного серверного лінку',
            'Локально через Peer-Link (нуль BGP EVPN-шуму)',
            'Вимагає відкликання Type-1/Type-2 BGP або локального L3/VXLAN'
          ],
          [
            'Запобігання петлям BUM',
            'Split-horizon на MLAG Peer-Link',
            'Вибори DF Type-4 + ESI Split-Horizon'
          ],
          [
            'Найкраще застосування',
            'Стандартні 2-лифові стійки, прості операції, підтримка orphan',
            'Clos без Peer-Link, 3/4-кратне резервування хостів, чистий EVPN'
          ]
        ]
      },
      labExercise: {
        title: 'Порівняння та перевірка збіжності ESI-LAG Type-1 / Type-4 проти пари MLAG',
        objectives: [
          'Налаштувати спільний 10-байтовий ESI та `lacp system-id` на двох незалежних VTEP.',
          'Спостерігати вибори DF Type-4 та aliasing Type-1 на віддаленому третьому лифі.'
        ],
        steps: [
          'Призначте унікальні `Loopback1` на Leaf-1 (`10.255.1.11/32`) та Leaf-2 (`10.255.1.12/32`) без Peer-Link.',
          'Налаштуйте `Port-Channel10` з ідентичним `evpn ethernet-segment identifier` та `lacp system-id` на обох лифах.',
          'Перевірте `show evpn ethernet-segment` для контролю розподілу DF за VLAN і `show bgp evpn route-type auto-discovery` на Leaf-3 для підтвердження ECMP aliasing на обидва VTEP.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сервер на ESI-LAG отримує по дві копії кожного широкомовного/ARP-пакета через обидва порти',
          causes: [
            'Неузгоджений 10-байтовий `identifier` на `Port-Channel10` між Leaf-1 і Leaf-2 завадив пірам Type-4 ES обрати єдиного Designated Forwarder (обидва вважають себе єдиним DF!).'
          ],
          resolution: [
            'Виконайте `show evpn ethernet-segment` і `show bgp evpn route-type ethernet-segment` на обох лифах, щоб звірити ESI та `lacp system-id`.',
            'Виправте розбіжність ESI, щоб обидва лифи узгодили єдиного DF для кожного VLAN.'
          ]
        },
        {
          symptom: 'Серверний LACP port-channel активує лише 1 лінк (`Standby`/`Suspended`) у режимі ESI-LAG',
          causes: [
            'Leaf-1 та Leaf-2 мали різні MAC-адреси `lacp system-id` під `Port-Channel10`, через що серверний LACP відхилив другий комутатор.'
          ],
          resolution: [
            'Уніфікуйте однаковий `lacp system-id` (і ключ/пріоритет порту LACP) на всіх лифах сегмента Ethernet і перевірте `show port-channel 10 detailed`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому EVPN ESI-LAG потребує маршрутів Type-1 (EAD) і Type-4 (ES), які зовсім не потрібні у VXLAN-фабриці на MLAG?',
          a: 'Коротка відповідь: без спільного VTEP і Peer-Link MLAG віддалені лифи потребують Type-1 EAD для балансування на два різні VTEP IP (aliasing) та миттєвого відкликання MAC при падінні лінку (mass-withdraw), а локальні лифи потребують Type-4 ES для обрання одного Designated Forwarder для BUM.\n\nДеталі: у MLAG обидва лифи видають себе за один VTEP (`Loopback1`) і координуються локально по `Port-Channel1000`. В ESI-LAG Leaf-1 і Leaf-2 мають різні VTEP: Type-1 дає віддалений aliasing/ECMP + швидкий failover, а Type-4 запобігає дублюванню broadcast і петлям до сервера.',
          difficulty: 'Architect'
        },
        {
          q: 'Коли варто залишитися на MLAG + Shared VTEP замість переходу на EVPN ESI-LAG в Arista EOS?',
          a: 'Коротка відповідь: коли топології стійок використовують стандартні пари з 2 лифів, мають багато одиночних orphan-хостів або потребують простішого операційного траблшутингу без додаткового шуму BGP Type-1/Type-4.\n\nКомпроміс: MLAG витрачає по 2 швидкісні порти на пару для Peer-Link, тоді як ESI-LAG вивільняє ці порти й дає резервування на 3–4 лифи — тож ESI-LAG оптимальний для уніфікованих гіперскейл-стійок, а MLAG — для змішаних корпоративних навантажень.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura Multihoming: MLAG Anycast VTEP vs EVPN ESI-LAG (Type-1 / Type-4)',
      designBrief: 'Porównaj multihoming ze współdzielonym VTEP w MLAG ze standardowym EVPN All-Active ESI-LAG (trasy Type-1 EAD i elekcja DF Type-4 ES), z uwzględnieniem Distributed Anycast Gateway oraz zachowania podczas awarii.',
      overview: 'Arista EOS wspiera w fabrykach EVPN-VXLAN dwie główne architektury nadmiarowego podłączania serwerów: **MLAG ze współdzielonym Anycast VTEP (`Loopback1`)** oraz oparty na standardach **EVPN All-Active Multihoming (ESI-LAG, RFC 7432)**. Choć MLAG dominuje w środowiskach korporacyjnych przez prostotę operacyjną i lokalny ruch L2 bez dodatkowego BGP, **EVPN ESI-LAG** całkowicie eliminuje fizyczny Peer-Link i skaluje aktywne grupy LAG serwerów na 3 lub 4 liście za pomocą tras EVPN **Type-1** i **Type-4**.',
      keyConcepts: [
        {
          term: 'Distributed Anycast Gateway (`ip address virtual` vs `ip virtual-router address`)',
          detail: 'Obie architektury współdzielą jeden globalny wirtualny MAC (`ip virtual-router mac-address 00:1c:73:00:00:99`). W EVPN Symmetric IRB na wielu liściach wszystkie przełączniki dostają identyczny `ip address virtual 10.100.0.1/24` (oszczędzając unikalne IP na SVI i umożliwiając natychmiastową mobilność VM!). Uwaga: jeśli DHCP relay lub zewnętrzny routing wymaga unikalnego IP per SVI, połącz `ip address <unique>` + `ip virtual-router address <vip>`.'
        },
        {
          term: 'Mechanika współdzielonego VTEP w MLAG (`Loopback1`)',
          detail: 'Oba przełączniki pary MLAG konfigurują identyczny adres VTEP `Loopback1` (`10.255.1.11/32`). Zdalne liście widzą jeden logiczny VTEP osiągalny przez ECMP przez Spine-do-Leaf-1 oraz Spine-do-Leaf-2. Gdy Leaf-1 straci łącze do serwera (`Po10`), ruch przychodzący ze zdalnych VTEP na Leaf-1 przechodzi przez MLAG Peer-Link (`Port-Channel1000`) do serwera przez Leaf-2.'
        },
        {
          term: 'EVPN ESI-LAG: Type-1 (EAD/ES i EAD/EVI) oraz Type-4 (ES / elekcja DF)',
          detail: 'Każdy liść zachowuje UNIKALNY `Loopback1` VTEP bez żadnego Peer-Link! Porty serwerowe otrzymują identyczny 10-bajtowy Ethernet Segment Identifier (`evpn ethernet-segment -> identifier 0000:1111:...` + `lacp system-id`). Liście ogłaszają trasy **Type-1 EAD** dla **aliasing** (ECMP ze zdalnych VTEP na wszystkie liście tego ESI) i **mass-withdraw** (błyskawiczna zbieżność przy zerwaniu łącza) oraz **Type-4 ES** do wyboru jednego **Designated Forwarder (DF)** per VLAN, aby uniknąć duplikacji BUM do serwera!'
        },
        {
          term: 'Kompromisy szybkiej zbieżności i promienia rażenia',
          detail: 'W ESI-LAG po utracie wszystkich uplinków Spine Leaf-1 wycofuje trasy Type-1 EAD/ES (a zdalne VTEP aktualizują aliasing przez sterowanie), podczas gdy MLAG nie generuje żadnego ruchu BGP przy awarii jednego łącza serwerowego dzięki natychmiastowemu przejściu przez Peer-Link.'
        }
      ],
      architectureDetails: [
        'BUM Split-Horizon w ESI-LAG vs MLAG: w ESI-LAG bez Peer-Link, gdy Server-A wysyła ramkę rozgłoszeniową do Leaf-1, Leaf-1 kapsułkuje ją ze znacznikiem ESI (lub weryfikacją VTEP) przez VXLAN do Leaf-2; Leaf-2 widzi zgodność źródłowego ESI ze swoim lokalnym `Po10` ESI i odrzuca ramkę przez **filtrowanie split-horizon**, a tylko wybrany **DF** przekazuje zdalny BUM w dół do Server-A.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie mieszaj MLAG i ESI-LAG na tej samej parze liści dla tego samego port-channel serwera i nigdy nie przypisuj zduplikowanych 10-bajtowych identyfikatorów ESI różnym szafom (automatyczne wyliczanie z LACP lub rygorystyczne IPAM/AVD zapobiega kolizjom!). Zawsze sprawdzaj stan DF w `show evpn ethernet-segment` przed przepięciem hostów ESI-LAG.',
        'Deterministyczna procedura wycofania: zapisz migawki `show bgp evpn route-type ethernet-segment`, `show bgp evpn route-type auto-discovery` oraz `show mlag detail` przed edycją ID `evpn ethernet-segment` lub `lacp system-id`. Wycofuj w `configure session` z `commit timer`, jeśli którykolwiek członek LAG nie wiąże LACP (`show port-channel detailed`).'
      ],
      expected: 'Simulated evidence: `show evpn ethernet-segment` pokazuje `ESI: 0011:2233:4455:6677:0010`, `Interface: Port-Channel10 (Up)`, `Designated Forwarder` = `Leaf-1` dla VLAN 100 i `Leaf-2` dla VLAN 200 (podział DF per VLAN), a zdalny Leaf-3 instaluje 2 ścieżki ECMP VTEP (`10.255.1.11` i `10.255.1.12`) przez aliasing Type-1 EAD.',
      comparisonTable: {
        title: 'Multihoming Arista EVPN-VXLAN: MLAG Shared VTEP vs EVPN ESI-LAG',
        headers: [
          'Parametr projektowy',
          'MLAG + współdzielony VTEP (`Loopback1`)',
          'EVPN All-Active ESI-LAG'
        ],
        rows: [
          [
            'Fizyczny Peer-Link',
            'Wymagany (`Port-Channel1000` + `Vlan4094`)',
            'Brak (oszczędza 2 porty 100G/400G na parę)'
          ],
          [
            'Maks. liczba liści na LAG',
            '2 liście (ścisła para)',
            '2, 3 lub 4+ liści (multihoming N-kierunkowy)'
          ],
          [
            'Adresacja VTEP',
            'Współdzielony identyczny `Loopback1` dla pary',
            'Unikalny `Loopback1` na każdy liść'
          ],
          [
            'Używane typy tras EVPN',
            'Tylko Type-2, Type-3, Type-5',
            'Type-1 (EAD), Type-2, Type-3, Type-4 (ES), Type-5'
          ],
          [
            'Utrata pojedynczego łącza serwera',
            'Obsłużona lokalnie przez Peer-Link (zero szumu EVPN)',
            'Wymaga wycofania Type-1/Type-2 BGP lub lokalnego L3/VXLAN'
          ],
          [
            'Zapobieganie pętlom BUM',
            'Split-horizon na MLAG Peer-Link',
            'Elekcja DF Type-4 + ESI Split-Horizon'
          ],
          [
            'Najlepsze dopasowanie',
            'Standardowe pary 2-liściowe, prosta obsługa, porty orphan',
            'Clos bez Peer-Link, 3/4-krotna redundancja hostów, czysty EVPN'
          ]
        ]
      },
      labExercise: {
        title: 'Porównanie i test zbieżności ESI-LAG Type-1 / Type-4 względem pary MLAG',
        objectives: [
          'Skonfigurować zgodny 10-bajtowy ESI i `lacp system-id` na dwóch niezależnych VTEP.',
          'Zaobserwować elekcję DF Type-4 i aliasing Type-1 na zdalnym trzecim liściu.'
        ],
        steps: [
          'Ustaw unikalne adresy `Loopback1` na Leaf-1 (`10.255.1.11/32`) oraz Leaf-2 (`10.255.1.12/32`) bez Peer-Link.',
          'Skonfiguruj `Port-Channel10` z identycznym `evpn ethernet-segment identifier` oraz `lacp system-id` na obu liściach.',
          'Sprawdź `show evpn ethernet-segment` pod kątem własności DF dla VLAN-ów oraz `show bgp evpn route-type auto-discovery` na Leaf-3, by potwierdzić aliasing ECMP na oba VTEP.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer podpięty przez ESI-LAG otrzymuje po dwie kopie każdego pakietu broadcast/ARP przez oba łącza',
          causes: [
            'Niezgodny 10-bajtowy `identifier` na `Port-Channel10` między Leaf-1 a Leaf-2 uniemożliwił sąsiadom Type-4 ES wyłonienie jednego Designated Forwarder (oba uznają się za jedynego DF!).'
          ],
          resolution: [
            'Uruchom `show evpn ethernet-segment` i `show bgp evpn route-type ethernet-segment` na obu liściach, aby porównać ESI i `lacp system-id`.',
            'Skoryguj niezgodny ESI, by oba liście wybrały wspólnego DF dla każdego VLAN.'
          ]
        },
        {
          symptom: 'Port-channel LACP serwera aktywuje tylko 1 łącze (`Standby`/`Suspended`) w trybie ESI-LAG',
          causes: [
            'Leaf-1 i Leaf-2 skonfigurowały różne adresy MAC `lacp system-id` pod `Port-Channel10`, przez co partner LACP serwera odrzucił drugi przełącznik.'
          ],
          resolution: [
            'Ujednolić `lacp system-id` (oraz klucz/priorytet portu LACP) na każdym liściu współdzielącym dany segment Ethernet i zweryfikuj `show port-channel 10 detailed`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego EVPN ESI-LAG wymaga tras Type-1 (EAD) oraz Type-4 (ES), które są zupełnie zbędne w fabryce VXLAN opartej na MLAG?',
          a: 'Krótka odpowiedź: bez współdzielonego VTEP i Peer-Link MLAG zdalne liście potrzebują Type-1 EAD do równoważenia ruchu między dwa różne VTEP IP (aliasing) oraz szybkiego wycofania MAC przy awarii łącza (mass-withdraw), natomiast lokalne liście potrzebują Type-4 ES do wyboru jednego Designated Forwarder dla ruchu BUM.\n\nSzczegóły: w MLAG oba liście udają jeden VTEP (`Loopback1`) i koordynują się lokalnie przez `Port-Channel1000`. W ESI-LAG Leaf-1 i Leaf-2 mają własne VTEP: Type-1 daje zdalny aliasing/ECMP + szybki failover, a Type-4 zapobiega duplikacji broadcastów i pętlom do serwera.',
          difficulty: 'Architect'
        },
        {
          q: 'Kiedy warto pozostać przy MLAG + Shared VTEP zamiast przechodzić na EVPN ESI-LAG w Arista EOS?',
          a: 'Krótka odpowiedź: gdy szafy używają standardowych par 2-liściowych, opierają się mocno na pojedynczych hostach orphan lub zespół preferuje prostszą diagnostykę bez dodatkowego ruchu BGP Type-1/Type-4.\n\nKompromis: MLAG zużywa po 2 porty klasy uplink na parę dla Peer-Link, podczas gdy ESI-LAG odzyskuje te porty i pozwala na 3- lub 4-liściową redundancję hostów — przez co ESI-LAG świetnie pasuje do ustandaryzowanych szaf hyperscale, a MLAG do mieszanych środowisk korporacyjnych.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 15: arista-border-leaf-vrf-leaking
  // =========================================================================
  regTopic(
    'arista-border-leaf-vrf-leaking',
    {
      title: 'Проєктування Border Leaf: зовнішній піринг VRF-Lite, витік маршрутів VRF і захист від петель',
      designBrief: 'Спроєктуйте резервовані EVPN Border Leaf, що з’єднують клієнтські VRF із зовнішніми Firewall/WAN-ядром через VRF-Lite eBGP, порівняйте витік EVPN Route-Target із локальним витоком EOS і запобігайте петлям між двома Border Leaf.',
      overview: 'Кожна EVPN-VXLAN фабрика ЦОД виходить із оверлею на **Border Leaf** (`BORDER-01` / `BORDER-02`) у корпоративне ядро WAN або міжмережеві екрани. Помилки в дизайні Border Leaf спричиняють три класичні виробничі катастрофи: **петлі маршрутизації між резервованими Border Leaf**, **асиметрію стану на firewall** або **випадковий витік маршрутів між VRF в обхід перевірки безпеки**.',
      keyConcepts: [
        {
          term: 'Трансляція EVPN-у-VRF-Lite на Border Leaf',
          detail: 'Border Leaf беруть участь в underlay та EVPN overlay так само, як обчислювальні лифи (`VRF-PROD` -> `L3VNI 50001`), але додатково тримають виділені L3-підінтерфейси/SVI на кожен VRF (`Ethernet48.101` у `VRF-PROD`) для eBGP-пірингу з зовнішніми фаєрволами чи ядром WAN. Таким чином VXLAN чисто закінчується на Border Leaf, а зовнішні лінки залишаються чистим IP.'
        },
        {
          term: 'Два способи витоку спільних сервісів (`route-target` EVPN проти локального `router general`)',
          detail: '1) **EVPN RT Leaking**: імпорт/експорт RT `SHARED-SVC` у клієнтських VRF під `router bgp -> vrf <X>` (масштабується на всю фабрику через EVPN Type-5 із використанням `route-map` на імпорт!). 2) **Локальний витік EOS `router general`**: `router general -> vrf <DEST> -> leak routes source-vrf <SRC> subscribe-policy <RM>` перекидає маршрути всередині одного комутатора (зручно на Border/Services-лифі без перетину адрес).'
        },
        {
          term: 'Захист від петель між двома Border Leaf (`AS-Path`, `SoO` і небезпеки редистрибуції)',
          detail: 'Коли `BORDER-01` і `BORDER-02` обидва підключені до того самого зовнішнього Core чи пари HA Firewall (`AS 65000`), маршрути від `BORDER-01` з EVPN (`AS 65199`) можуть відбитися крізь `AS 65000` назад у `BORDER-02`, якщо `AS 65199` спільний або запущена редистрибуція статики/OSPF! Застосовуйте BGP `SoO` (Site-of-Origin), унікальні ASN або строгі вихідні prefix-list + теги спільнот проти петель (`deny 65199:999`).'
        },
        {
          term: 'Симетрія Stateful Firewall (Active/Passive проти пасток ECMP Active/Active)',
          detail: 'Якщо пара зовнішніх фаєрволів працює в Active/Passive HA, зробіть так, щоб `BORDER-01` і `BORDER-02` слали трафік на активний VIP (або детерміновано віддавали перевагу основному Border Leaf через Local Preference / MED), доки обидва Border Leaf не підключені до кластера з повною синхронізацією сесій.'
        }
      ],
      architectureDetails: [
        'Запобігання транзиту Border-to-Border крізь зовнішній фаєрвол: завжди маркуйте префікси орендарів з EVPN при виході з Border Leaf (`set community 65199:100`) і відкидайте цю спільноту на ВХІДНИХ політиках eBGP із зовнішнього WAN — АБО суворо дозволяйте лише внутрішні агрегати фабрики на вихід і нефабричні WAN-префікси на вхід (`ip prefix-list` симетрія).',
        'Передумови та попередження про операційні ризики: ніколи не обходьте міжмережеві екрани випадковим імпортом RT `VRF-PROD` напряму у `VRF-DMZ` на обчислювальних лифах, коли політика вимагає інспекції північ-південь (`VRF-PROD` -> Firewall -> `VRF-DMZ`)! Ретельно перевіряйте `show bgp evpn` RT перед ввімкненням витоку спільних сервісів.',
        'Детермінована процедура відкату: збережіть `show ip route vrf <VRF>`, `show bgp vrf <VRF> ipv4 unicast summary` і таблиці BGP на фаєрволі. Готуйте всі правки `route-map` і `route-target` на Border Leaf усередині `configure session` із `commit timer 00:05:00` для автовідкату за 5 хвилин.'
      ],
      expected: 'Simulated evidence: `show bgp vrf TENANT-PROD ipv4 unicast` на `BORDER-01` анонсує сумарний `10.100.0.0/16` (`Community: 65199:100`) до фаєрвола `172.16.101.2`, а `RM-FROM-FW-PROD` відкидає будь-яке відбиття `10.100.0.0/16` і приймає спільні VIP `10.200.10.0/24` у EVPN Type-5.',
      labExercise: {
        title: 'Підключення VRF-Lite на двох Border Leaf і фільтрація спільних сервісів Hub-and-Spoke',
        objectives: [
          'Налаштувати eBGP-піринг Border Leaf для `TENANT-PROD` із сумаризацією й захистом від петель на вході.',
          'Перевірити вибірковий імпорт EVPN RT через `route-map` для VIP-адрес `VRF-SHARED`.'
        ],
        steps: [
          'Налаштуйте `BORDER-01` і `BORDER-02` у пірингу з імітованим фаєрволом `AS 65000` на підінтерфейсах `Et48.101`.',
          'Застосуйте `RM-TO-FW-PROD` і `RM-FROM-FW-PROD`, перевірте через `show bgp vrf TENANT-PROD neighbors 172.16.101.2 advertised-routes`, що анонсується лише `10.100.0.0/16`.',
          'Додайте фільтрований `route-target import evpn 50099:50099 route-map RM-IMPORT-SHARED` у `TENANT-PROD` і переконайтеся, що в `show ip route vrf TENANT-PROD` потрапляє ЛИШЕ `10.200.10.0/24`, а `TENANT-DEV` ізольований.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Обчислювальні лифи втрачають зв’язок із зовнішнім WAN щоразу при перезавантаженні BORDER-01 попри здоровий eBGP на BORDER-02',
          causes: [
            '`BORDER-02` не анонсував `0.0.0.0/0` чи префікси WAN в EVPN через відсутній `route-target export evpn 50001:50001` або пропущений `redistribute`/EVPN у секції VRF.',
            'Асиметрична політика фаєрвола скинула зворотні пакети через `BORDER-02`, бо `BORDER-01` працював на окремому інтерфейсі без синхронізації стану HA.'
          ],
          resolution: [
            'Звірте `show bgp evpn route-type ip-prefix` від `BORDER-01` (`10.255.0.21`) та `BORDER-02` (`10.255.0.22`) на обчислювальному лифі.',
            'Підтвердьте симетричний експорт VRF RT, стан пірів на зовнішньому фаєрволі (`show bgp vrf TENANT-PROD summary`) і симетрію сесій firewall.'
          ]
        },
        {
          symptom: 'Імпорт `RT 50099:50099` у два клієнтські VRF випадково дозволив Spoke-A (`VRF-PROD`) напряму маршрутизуватися до Spoke-B (`VRF-DEV`)',
          causes: [
            'Обидва VRF (`VRF-PROD` і `VRF-DEV`) експортували `50099:50099` (або вказали RT хаба і на import, і на export!), перетворивши hub-and-spoke на повний mesh.'
          ],
          resolution: [
            'Перевірте `show running-config section router bgp` у всіх VRF: клієнти-промені повинні ЛИШЕ робити `route-target import` хаб-RT (`50099:50099`) і НІКОЛИ не робити `export`; хаб імпортує унікальні RT променів (`50001:50001`, `50002:50002`) зі строгим `route-map`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо два Border Leaf (`BORDER-01` і `BORDER-02`) мають спільний ASN `65199` і піряться із зовнішнім кластером Firewall (`AS 65000`), як не дати `BORDER-02` прийняти власні маршрути фабрики, відбиті назад крізь фаєрвол?',
          a: 'Коротка відповідь: поєднайте строгу фільтрацію prefix-list (заборона локальних CIDR фабрики на вході від фаєрвола) з явним тегом спільноти проти петель (`65199:100`), що відкидається вхідною `route-map`.\n\nДеталі: оскільки `BORDER-01` та `BORDER-02` мають різні лінки й обидва породжують Type-5, покладатися лише на перевірку AS-path ризиковано, якщо фаєрвол прибирає AS або використовує статику. Заборона маршрутів за `PL-FABRIC-PROD-SUM` і `CL-FROM-FABRIC` надійно виключає зворотні петлі.',
          difficulty: 'Architect'
        },
        {
          q: 'Порівняйте витік EVPN Route-Target (`route-target import evpn ... route-map`) і локальний витік EOS `router general`. Коли краще кожен варіант?',
          a: 'Коротка відповідь: використовуйте EVPN RT leaking, коли спільні сервіси мають бути доступні напряму на кожному лифі через VXLAN; застосовуйте локальний `router general`, коли термінація чи обмін відбуваються на одному шлюзі/Border-вузлі поза EVPN.\n\nЗастереження: ніколи не забувайте додавати фільтр `route-map` до спільного імпорту RT — інакше `50099:50099` імпортує всю таблицю VRF (включно з `0.0.0.0/0`!), миттєво зламавши вихідні маршрути орендаря.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Projektowanie Border Leaf: peering VRF-Lite, wyciek tras VRF i zapobieganie pętlom',
      designBrief: 'Zaprojektuj redundantne węzły EVPN Border Leaf łączące VRF-y dzierżawców z zaporami sieciowymi lub rdzeniem WAN przez VRF-Lite eBGP, porównaj wyciek EVPN Route-Target z lokalnym wyciekiem EOS oraz wyeliminuj pętle między dwoma Border Leaf.',
      overview: 'Każda fabryka EVPN-VXLAN ostatecznie wychodzi poza nakładkę na **Border Leaf** (`BORDER-01` / `BORDER-02`) do korporacyjnego rdzenia WAN lub stanowych zapór sieciowych. Błędny projekt Border Leaf prowadzi do trzech klasycznych katastrof produkcyjnych: **pętli routingu między redundantnymi Border Leaf**, **asymetrii sesji na zaporze** albo **przypadkowego wycieku tras między VRF z pominięciem kontroli bezpieczeństwa**.',
      keyConcepts: [
        {
          term: 'Translacja EVPN-do-VRF-Lite na Border Leaf',
          detail: 'Border Leaf uczestniczą w warstwie underlay i nakładce EVPN identycznie jak liście obliczeniowe (`VRF-PROD` -> `L3VNI 50001`), ale utrzymują też dedykowane podinterfejsy L3/SVI per VRF dzierżawcy (`Ethernet48.101` w `VRF-PROD`) do sesji eBGP z zewnętrznymi zaporami lub rdzeniem WAN. Dzięki temu VXLAN kończy się czysto na Border Leaf, a łącza zewnętrzne są zwykłym IP.'
        },
        {
          term: 'Dwie metody wycieku usług wspólnych (`route-target` EVPN vs lokalny `router general`)',
          detail: '1) **EVPN RT Leaking**: import/eksport RT `SHARED-SVC` w VRF-ach dzierżawców pod `router bgp -> vrf <X>` (skaluje się w całej fabryce przez EVPN Type-5 z filtrowaniem `route-map` na import!). 2) **Lokalny wyciek EOS `router general`**: `router general -> vrf <DEST> -> leak routes source-vrf <SRC> subscribe-policy <RM>` przekazuje trasy wewnątrz pojedynczego przełącznika (przydatne na Border/Services Leaf bez nakładania IP).'
        },
        {
          term: 'Zapobieganie pętlom przy parze Border Leaf (`AS-Path`, `SoO` i pułapki redystrybucji)',
          detail: 'Gdy `BORDER-01` i `BORDER-02` łączą się z tym samym rdzeniem Core lub parą HA Firewall (`AS 65000`), trasy z `BORDER-01` przez EVPN (`AS 65199`) mogą odbić się przez `AS 65000` z powrotem do `BORDER-02`, jeśli `AS 65199` jest współdzielony lub działa redystrybucja statyczna/OSPF! Stosuj BGP `SoO` (Site-of-Origin), osobne ASN lub ścisłe wyjściowe prefix-list + tagi społeczności pętlowych (`deny 65199:999`).'
        },
        {
          term: 'Symetria stanowej zapory sieciowej (Active/Passive vs pułapki ECMP Active/Active)',
          detail: 'Gdy zewnętrzne zapory pracują w trybie Active/Passive HA, zadbaj aby `BORDER-01` i `BORDER-02` kierowały ruch na aktywny VIP (lub deterministycznie preferowały podstawowy Border Leaf przez Local Preference / MED), chyba że oba Border Leaf łączą się z klastrem w pełni synchronizującym tablice sesji.'
        }
      ],
      architectureDetails: [
        'Blokada tranzytu Border-to-Border przez zewnętrzną zaporę: zawsze oznaczaj prefiksy dzierżawców z EVPN przy wyjściu z Border Leaf (`set community 65199:100`) i odrzucaj tę społeczność w WEJŚCIOWYCH politykach eBGP z zewnętrznego WAN — ALBO ściśle zezwalaj wyłącznie na agregaty fabryki na wyjściu i pozafabryczne prefiksy WAN na wejściu (symetria `ip prefix-list`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie omijaj stanowej zapory przez przypadkowy bezpośredni import RT `VRF-PROD` do `VRF-DMZ` na liściach obliczeniowych, gdy polityka wymaga inspekcji północ-południe (`VRF-PROD` -> Firewall -> `VRF-DMZ`)! Dokładnie audytuj importy RT w `show bgp evpn` przed uruchomieniem wycieku usług wspólnych.',
        'Deterministyczna procedura wycofania: zapisz `show ip route vrf <VRF>`, `show bgp vrf <VRF> ipv4 unicast summary` oraz tablice BGP na zaporze. Wprowadzaj modyfikacje `route-map` i `route-target` na Border Leaf wewnątrz `configure session` z `commit timer 00:05:00`, aby błędna zmiana cofnęła się sama po 5 minutach.'
      ],
      expected: 'Simulated evidence: `show bgp vrf TENANT-PROD ipv4 unicast` na `BORDER-01` ogłasza agregat `10.100.0.0/16` (`Community: 65199:100`) do zapory `172.16.101.2`, a `RM-FROM-FW-PROD` odrzuca wszelkie odbite pętle `10.100.0.0/16` i przyjmuje wspólne VIP-y `10.200.10.0/24` czysto do EVPN Type-5.',
      labExercise: {
        title: 'Peering VRF-Lite na parze Border Leaf oraz filtrowanie usług wspólnych Hub-and-Spoke',
        objectives: [
          'Zestawić peering eBGP Border Leaf dla `TENANT-PROD` z agregacją i ochroną przed pętlami na wejściu.',
          'Zweryfikować selektywny import EVPN RT filtrowany `route-map` dla adresów VIP `VRF-SHARED`.'
        ],
        steps: [
          'Skonfiguruj `BORDER-01` i `BORDER-02` w peeringu z symulowaną zaporą `AS 65000` na podinterfejsach `Et48.101`.',
          'Zastosuj `RM-TO-FW-PROD` oraz `RM-FROM-FW-PROD` i sprawdź w `show bgp vrf TENANT-PROD neighbors 172.16.101.2 advertised-routes`, że wychodzi wyłącznie `10.100.0.0/16`.',
          'Wdróż filtrowany `route-target import evpn 50099:50099 route-map RM-IMPORT-SHARED` w `TENANT-PROD` i potwierdź, że do `show ip route vrf TENANT-PROD` trafia TYLKO `10.200.10.0/24`, a `TENANT-DEV` pozostaje odizolowany.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Liście obliczeniowe tracą łączność z zewnętrznym WAN zawsze podczas restartu BORDER-01, mimo sprawnej sesji eBGP na BORDER-02',
          causes: [
            '`BORDER-02` nie ogłaszał `0.0.0.0/0` ani prefiksów WAN do EVPN z powodu braku `route-target export evpn 50001:50001` lub pominięcia `redistribute`/aktywacji EVPN w sekcji VRF.',
            'Asymetryczna polityka zapory odrzuciła ruch powrotny przez `BORDER-02`, ponieważ `BORDER-01` używał osobnego interfejsu bez synchronizacji sesji HA.'
          ],
          resolution: [
            'Porównaj `show bgp evpn route-type ip-prefix` od `BORDER-01` (`10.255.0.21`) oraz `BORDER-02` (`10.255.0.22`) na liściu obliczeniowym.',
            'Potwierdź symetryczny eksport RT w VRF, status sesji na zewnętrznej zaporze (`show bgp vrf TENANT-PROD summary`) i symetrię sesji firewall.'
          ]
        },
        {
          symptom: 'Import `RT 50099:50099` do dwóch VRF dzierżawców przypadkowo umożliwił bezpośredni routing między Spoke-A (`VRF-PROD`) a Spoke-B (`VRF-DEV`)',
          causes: [
            'Oba VRF (`VRF-PROD` i `VRF-DEV`) eksportowały `50099:50099` (lub wpisały RT huba zarówno w import, jak i export!), zamieniając hub-and-spoke w pełny mesh.'
          ],
          resolution: [
            'Sprawdź `show running-config section router bgp` we wszystkich VRF: odnogi (spokes) mogą WYŁĄCZNIE robić `route-target import` huba (`50099:50099`) i NIGDY nie mogą go eksportować (`export`); hub importuje unikalne RT odnóg (`50001:50001`, `50002:50002`) z ścisłą listą prefiksów (`route-target import evpn ... route-map ...`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli dwa Border Leaf (`BORDER-01` i `BORDER-02`) dzielą ASN `65199` i współpracują z zewnętrznym klastrem Firewall (`AS 65000`), jak powstrzymać `BORDER-02` przed przyjęciem własnych tras fabryki odbitych przez zaporę?',
          a: 'Krótka odpowiedź: połącz ścisłe filtrowanie prefix-list (odrzucające lokalne CIDR fabryki na wejściu z zapory) z jawnym tagiem społeczności przeciw pętlom (`65199:100`) odrzucanym w wejściowej `route-map`.\n\nSzczegóły: ponieważ `BORDER-01` i `BORDER-02` mają niezależne łącza i oba mogą ogłaszać trasy Type-5, samo wykrywanie pętli w AS-path zawiedzie, gdy zapora wycina AS lub używa tras statycznych. Odrzucanie tras pasujących do `PL-FABRIC-PROD-SUM` lub `CL-FROM-FABRIC` skutecznie zapobiega odbitym pętlom granicznym.',
          difficulty: 'Architect'
        },
        {
          q: 'Porównaj wyciek EVPN Route-Target (`route-target import evpn ... route-map`) z lokalnym wyciekiem EOS `router general`. Kiedy które podejście sprawdza się najlepiej?',
          a: 'Krótka odpowiedź: stosuj EVPN RT leaking, gdy usługi wspólne muszą być dostępne bezpośrednio na każdym liściu przez VXLAN; stosuj lokalny wyciek `router general`, gdy wymiana lub terminacja zachodzi na pojedynczej bramie/Borderze poza EVPN.\n\nOstrzeżenie: nigdy nie zapominaj o podpięciu filtra `route-map` do wspólnego importu RT — w przeciwnym razie `50099:50099` zaimportuje całą tablicę VRF (włącznie z `0.0.0.0/0`!), natychmiast nadpisując trasy wyjściowe dzierżawcy.',
          difficulty: 'Principal'
        }
      ]
    }
  );


  // =========================================================================
  // TOPIC 16: arista-multisite-dci-mtu-planning
  // =========================================================================
  regTopic(
    'arista-multisite-dci-mtu-planning',
    {
      title: 'Багатомайданчиковий EVPN DCI Gateway, контроль BUM-флуду та планування MTU 50/54 байти VXLAN',
      designBrief: 'Спроєктуйте міжмайданчикові EVPN-VXLAN з’єднання DCI на базі EVPN DCI Gateway для стримування радіуса BUM і точного розрахунку бюджетів MTU під інкапсуляцію VXLAN 50/54 байти на каналах WAN.',
      overview: 'Розтягування плоского домену EVPN-VXLAN напряму між майданчиками піддає кожен локальний лиф міжмайданчиковим штормам ARP, флуктуаціям віддалених VTEP і тихим чорним дірам через **накладні витрати VXLAN у 50 байтів (або 54 байти з тегом VLAN)**. Архітектори рівня Principal розгортають **EVPN DCI Gateway** (прикордонні шлюзи, які переоголошують EVPN Type-2/3/5 із локальною термінацією DCI VTEP), суворо обмежують розтягування L2 і перевіряють наскрізний `df-bit` jumbo MTU через кожен хоп DCI.',
      keyConcepts: [
        {
          term: 'Точна математика накладних витрат VXLAN (50B без тега / 54B із тегом)',
          detail: 'Зовнішній Ethernet (14B) + зовнішній IPv4 (20B) + зовнішній UDP (8B) + заголовок VXLAN (8B) = **50 байтів** (54B із зовнішнім тегом 802.1Q, або 70B поверх IPv6!). Серверний кадр 1500B перетворюється у **1550B/1554B** у каналі, а jumbo-кадр 9000B — у **9050B/9054B**. Оскільки VXLAN типово виставляє `DF=1` (Don’t Fragment) у зовнішньому IP, будь-яка ланка underlay нижче 1554B (для 1500B) або 9054B (для 9000B) тихо губить великі кадри!'
        },
        {
          term: 'Underlay `mtu 9214` проти клієнтського `mtu 9000` (або `1500`)',
          detail: 'Встановіть **`mtu 9214`** (максимум jumbo в EOS) на ВСІХ маршрутизованих лінках underlay leaf-spine і на `Vlan4094` / `Vlan4093`, обмежуючи серверні порти та SVI орендарів значенням **`mtu 9000`** (або `1500`). Запас у 214 байтів в underlay легко поглинає VXLAN (50B), QinQ чи заголовки MACsec.'
        },
        {
          term: 'Реоригінація через EVPN DCI Gateway проти прямого розтягування Leaf-to-Leaf',
          detail: 'При прямому розтягуванні VTEP 200 лифів у DC1 будують повні списки розсилки Type-3 IMET на 200 лифів у DC2 — багаторазово множачи WAN BUM-трафік і розкриваючи внутрішні VTEP між ЦОД. **EVPN DCI Gateway** (`interface Vxlan1` + конфіг DCI gateway на `BORDER-DCI-01/02`) термінує локальні тунелі VXLAN, переоголошує Type-2/3/5 у DC2 від імені власного DCI VTEP IP та відсікає зайву BUM-реплікацію.'
        },
        {
          term: 'Стримування BUM-флуду, Storm Control і пріоритет L3-лише Type-5',
          detail: 'Коли застосунки не вимагають єдиної L2-підмережі між майданчиками, з’єднуйте DC1 і DC2 виключно через **EVPN Type-5 (L3VNI-до-L3VNI)** замість розтягування L2VNI. Там, де L2-розтягування неминуче (heartbeat кластера чи жива міграція ВМ), застосовуйте `storm-control broadcast/unknown-unicast` та ARP suppression на DCI-бордерах.'
        }
      ],
      architectureDetails: [
        'Пастка MTU на темному волокні / Metro-E провайдерів: чимало операторів Metro-E / MPLS обіцяють «jumbo 9000 MTU», але відкидають Ethernet-кадри понад 9018B у дроті — отже, пакет 9000B у 50B VXLAN + 14B зовнішнього Ethernet + 4B FCS (`9068B` разом!) падає на операторському каналі 9000B! ЗАВЖДИ тестуйте живі канали DCI через `ping <remote-dci-vtep> source <local-dci-vtep> size <target> df-bit` ДО ввімкнення VXLAN.',
        'Передумови та попередження про операційні ризики: ніколи не розтягуйте spanning-tree (`BPDU`) чи MLAG `Vlan4094` крізь канали DCI — DCI має нести виключно чистий L3 IP underlay + BGP EVPN (або L3 Type-5), з `bpdufilter` і storm-control для локалізації L2-аварій одним майданчиком.',
        'Детермінована процедура відкату: до розтягування L2VNI крізь DCI зніміть базові тести `ping df-bit` MTU та `show bgp evpn route-type imet`. У разі появи широкомовних штормів чи MTU-чорних дір приберіть проблемний `vxlan vlan <id> vni <l2vni>` з експортного `route-map` на DCI gateway (`configure session` + `commit timer`), негайно ізолювавши L2 локально зі збереженням L3 Type-5.'
      ],
      expected: 'Simulated evidence: `ping 10.255.20.21 source 10.255.10.21 size 1550 df-bit` успішно проходить (`5/5 received`), тоді як `size 9050 df-bit` відхиляється з `Frag needed`, якщо проміжний DCI-порт має `1500` чи `9000` — доводячи потребу обмеження MTU серверів до `1500` (або `<= 8950`, якщо оператор обмежує канал на `9000`).',
      labExercise: {
        title: 'Аудит MTU з урахуванням 50/54-байтового оверхеду VXLAN і фільтрація L3 Type-5 на DCI',
        objectives: [
          'Перевірити вплив 50/54-байтових витрат VXLAN через тести `ping df-bit`.',
          'Відфільтрувати маршрути EVPN на імітованому пірингу DCI так, щоб між сайтами йшли лише L3VNI Type-5 та погоджені L2VNI.'
        ],
        steps: [
          'Налаштуйте на проміжному WAN-маршрутизаторі між двома майданчиками `mtu 1500` і порівняйте `ping <vtep2> source <vtep1> size 1550 df-bit` проти `size 1450 df-bit`.',
          'Підніміть `mtu 9214` на WAN-лінку й переконайтеся, що `size 9050 df-bit` проходить.',
          'Застосуйте `RM-EVPN-TO-DC2` на DCI-пірі й перевірте через `show bgp evpn route-type imet` у DC2, що непогоджені локальні VLAN не протікають крізь DCI.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Короткі ICMP-пінги (`64 байти`) проходять крізь розтягнутий DCI VXLAN, але SSH, TLS-рукостискання HTTPS і реплікація БД миттєво зависають',
          causes: [
            'Проміжний WAN/DCI комутатор або шифрований канал IPsec/MACsec має `MTU 1500` (або `1540`), відкидаючи внутрішні пакети 1500B після додавання 50–54B VXLAN із зовнішнім `DF=1`.'
          ],
          resolution: [
            'Виконайте `ping <remote-VTEP> source <local-VTEP> size 1554 df-bit` покроково вздовж траси DCI, щоб знайти ділянку, що ріже кадри.',
            'Підніміть MTU вздовж усієї траси DCI щонайменше до `1600` (для 1500B всередині) чи `9214` (для 9000B), або увімкніть TCP MSS clamping / знизьте MTU на SVI.'
          ]
        },
        {
          symptom: 'Широкомовний ARP-шторм у DC1 VLAN 100 піднімає CPU й забиває 10G DCI-канал до DC2',
          causes: [
            'VLAN 100 розтягнуто напряму між сайтами без ARP suppression, storm-control або обмеження флуду на DCI gateway.'
          ],
          resolution: [
            'Переконайтеся в роботі ARP suppression у VLAN 100 на обох майданчиках, увімкніть `storm-control broadcast`/`unknown-unicast` на портах доступу й переведіть застосунок на окремі локальні VLAN через L3 Type-5.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо підприємство хоче передавати 9000-байтні jumbo-кадри всередині EVPN-VXLAN крізь операторський канал Metro-E DCI, який мінімальний фізичний IP/L2 MTU мусить підтримувати канал?',
          a: 'Коротка відповідь: щонайменше `9054 байти` IP-навантаження (`9072+` байтів Ethernet-кадру в дроті), а стандарт Arista передбачає `mtu 9214` на всіх інтерфейсах underlay.\n\nРозрахунок: внутрішній IP-пакет 9000B + 14B внутрішній Ethernet + 8B VXLAN + 8B UDP + 20B зовнішній IP = 9050B зовнішнього IP-пакета (9054B із зовнішнім тегом 802.1Q). Канали операторів із «рівно 9000 MTU» відкидають кадри >9000B, спричиняючи тихі чорні діри, якщо заздалегідь не перевірити `ping size 9050 df-bit`.',
          difficulty: 'Architect'
        },
        {
          q: 'Чому EVPN DCI Gateway має термінувати й переоголошувати маршрути замість прямого VXLAN-з’єднання кожного лифа DC1 із кожним лифом DC2?',
          a: 'Коротка відповідь: реоригінація згортає повну сітку N*M VTEP, ізолює домени флуду Type-3 BUM у межах кожного сайту та приховує внутрішню топологію VTEP від WAN.\n\nДеталі: без DCI Gateway додавання одного лифа в DC2 змінює списки розсилки на 200 лифах у DC1, а перебій у WAN дестабілізує внутрішні тунелі. DCI Gateway обмежує міжмайданчикові тунелі парою резервованих шлюзів, чисто фільтрує непотрібні RT Type-2/Type-3 і віддає пріоритет L3 Type-5.',
          difficulty: 'Architect'
        }
      ]
    },
    {
      title: 'Wielosajtowy EVPN DCI Gateway, kontrola ruchu BUM i planowanie MTU 50/54 bajtów VXLAN',
      designBrief: 'Zaprojektuj połączenia EVPN-VXLAN między centrami danych z użyciem EVPN DCI Gateway do izolacji ruchu BUM oraz dokładnie wylicz budżety MTU dla narzutu kapsułkowania VXLAN 50/54 bajtów w sieciach WAN.',
      overview: 'Rozciąganie płaskiej domeny EVPN-VXLAN bezpośrednio przez łącza WAN naraża każdy lokalny liść na międzysajtowe burze ARP, wahania zdalnych VTEP oraz ciche czarne dziury wynikające z **narzutu VXLAN wynoszącego 50 bajtów (lub 54 bajty z tagiem VLAN)**. Architekci Principal wdrażają **EVPN DCI Gateway** (bramy brzegowe reoryginujące trasy EVPN Type-2/3/5 z lokalną terminacją VTEP DCI), rygorystycznie ograniczają rozciąganie L2 i testują `df-bit` jumbo MTU na każdym skoku DCI.',
      keyConcepts: [
        {
          term: 'Dokładna matematyka narzutu VXLAN (50B bez tagu / 54B z tagiem)',
          detail: 'Zewnętrzny Ethernet (14B) + zewnętrzny IPv4 (20B) + zewnętrzny UDP (8B) + nagłówek VXLAN (8B) = **50 bajtów** (54B z zewnętrznym tagiem 802.1Q lub 70B przy IPv6!). Ramka serwerowa 1500B rośnie do **1550B/1554B** w sieci, a jumbo 9000B — do **9050B/9054B**. Ponieważ VXLAN domyślnie ustawia `DF` (Don’t Fragment) w zewnętrznym IP, każde ogniwo underlay poniżej 1554B (dla 1500B) lub 9054B (dla 9000B) cicho porzuca duże pakiety!'
        },
        {
          term: 'Underlay `mtu 9214` vs porty serwerowe `mtu 9000` (lub `1500`)',
          detail: 'Ustaw **`mtu 9214`** (maksimum jumbo w EOS) na WSZYSTKICH routowanych łączach underlay leaf-spine oraz `Vlan4094` / `Vlan4093`, ograniczając porty serwerowe i SVI dzierżawców do **`mtu 9000`** (lub `1500`). Zapas 214 bajtów w warstwie underlay bezpiecznie mieści nagłówki VXLAN (50B), QinQ czy MACsec.'
        },
        {
          term: 'Reoryginacja na EVPN DCI Gateway vs bezpośrednie rozciąganie Leaf-do-Leaf',
          detail: 'Przy bezpośrednim rozciąganiu VTEP 200 liści w DC1 buduje pełne listy Type-3 IMET do 200 liści w DC2 — mnożąc ruch BUM po WAN i ujawniając wewnętrzne VTEP między centrami. **EVPN DCI Gateway** (`interface Vxlan1` + konfiguracja bramy DCI na `BORDER-DCI-01/02`) kończy lokalne tunele VXLAN, reoryginuje trasy Type-2/3/5 do DC2 pod własnym IP VTEP DCI i tłumi niechcianą replikację BUM.'
        },
        {
          term: 'Kontrola zalewania BUM, Storm Control i priorytet L3-only Type-5',
          detail: 'Gdy aplikacje nie wymagają bezwzględnie współdzielonej podsieci L2 między ośrodkami, łącz DC1 i DC2 wyłącznie przez **EVPN Type-5 (L3VNI-do-L3VNI)** zamiast rozciągać L2VNI. Tam, gdzie L2 jest konieczne (heartbeat klastra lub migracja VM), włącz `storm-control broadcast/unknown-unicast` oraz ARP suppression na bramach DCI.'
        }
      ],
      architectureDetails: [
        'Pułapka MTU na ciemnym włóknie / u operatorów Metro-E: wielu operatorów Metro-E / MPLS reklamuje „jumbo 9000 MTU”, ale odrzuca ramki Ethernet przekraczające 9018B — przez co pakiet 9000B w 50B VXLAN + 14B zewnętrznego Ethernetu + 4B FCS (łącznie `9068B`!) ginie na łączu 9000B! ZAWSZE testuj ścieżki DCI poleceniem `ping <remote-dci-vtep> source <local-dci-vtep> size <target> df-bit` PRZED uruchomieniem VXLAN.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie rozciągaj spanning-tree (`BPDU`) ani MLAG `Vlan4094` przez łącza DCI — DCI musi przenosić wyłącznie czysty L3 IP underlay + BGP EVPN (lub L3 Type-5), z `bpdufilter` i storm-control izolującymi awarie L2 do jednego ośrodka.',
        'Deterministyczna procedura wycofania: przed rozciągnięciem L2VNI przez DCI zapisz testy bazowe `ping df-bit` MTU oraz `show bgp evpn route-type imet`. W razie burz rozgłoszeniowych lub czarnych dziur MTU usuń konkretny `vxlan vlan <id> vni <l2vni>` z eksportowej `route-map` na bramie DCI (`configure session` + `commit timer`), natychmiast izolując L2 lokalnie przy utrzymaniu tras L3 Type-5.'
      ],
      expected: 'Simulated evidence: `ping 10.255.20.21 source 10.255.10.21 size 1550 df-bit` przechodzi bez strat (`5/5 received`), podczas gdy `size 9050 df-bit` zwraca `Frag needed`, jeśli port DCI po drodze ma `1500` lub `9000` — udowadniając konieczność ograniczenia MTU serwerów do `1500` (lub `<= 8950`, gdy operator tnie na `9000`).',
      labExercise: {
        title: 'Audyt MTU dla narzutu 50/54 bajtów VXLAN i filtrowanie L3 Type-5 na DCI',
        objectives: [
          'Zweryfikować działanie narzutu 50/54 bajtów VXLAN testami `ping df-bit`.',
          'Odfiltrować trasy EVPN na symulowanym peeringu DCI tak, aby między ośrodkami przechodziły wyłącznie L3VNI Type-5 i zatwierdzone L2VNI.'
        ],
        steps: [
          'Skonfiguruj na pośrednim routerze WAN między dwoma centrami celowo `mtu 1500`, a następnie porównaj `ping <vtep2> source <vtep1> size 1550 df-bit` z `size 1450 df-bit`.',
          'Podnieś MTU łącza WAN do `9214` i potwierdź poprawne przejście `size 9050 df-bit`.',
          'Zastosuj `RM-EVPN-TO-DC2` na sesji DCI i sprawdź w `show bgp evpn route-type imet` w DC2, czy niezatwierdzone lokalne sieci VLAN nie wyciekają przez DCI.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Małe pingi ICMP (`64 bajty`) przechodzą przez rozciągnięty DCI VXLAN, ale SSH, sesje TLS HTTPS i replikacja baz danych natychmiast zamierają',
          causes: [
            'Pośredni przełącznik WAN/DCI lub tunel IPsec/MACsec ma `MTU 1500` (albo `1540`), odrzucając pakiety 1500B po dodaniu 50–54B VXLAN z zewnętrzną flagą `DF=1`.'
          ],
          resolution: [
            'Uruchom `ping <remote-VTEP> source <local-VTEP> size 1554 df-bit` krok po kroku wzdłuż ścieżki DCI, aby zlokalizować odcinek tnący ramki jumbo.',
            'Podnieś MTU na całej ścieżce DCI co najmniej do `1600` (dla 1500B wewnątrz) lub `9214` (dla 9000B) albo zastosuj TCP MSS clamping / obniżenie MTU na SVI.'
          ]
        },
        {
          symptom: 'Burza rozgłoszeniowa ARP w DC1 VLAN 100 wysyca CPU oraz łącze 10G DCI do DC2',
          causes: [
            'VLAN 100 został rozciągnięty między ośrodkami bez ARP suppression, storm-control ani tłumienia zalewania na bramie DCI.'
          ],
          resolution: [
            'Sprawdź aktywność ARP suppression w VLAN 100 w obu centrach, wymuś `storm-control broadcast`/`unknown-unicast` na portach dostępowych i rozważ migrację aplikacji na osobne lokalne sieci VLAN połączone przez L3 Type-5.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli firma chce przesyłać ramki jumbo 9000 bajtów wewnątrz sieci EVPN-VXLAN przez łącze operatorskie Metro-E DCI, jakie minimalne fizyczne MTU musi obsłużyć operator?',
          a: 'Krótka odpowiedź: co najmniej `9054 bajty` ładunku IP (`9072+` bajtów ramki Ethernet w przewodzie), a Arista zaleca ustawienie `mtu 9214` na wszystkich portach underlay.\n\nMatematyka: wewnętrzny pakiet IP 9000B + 14B wewnętrzny Ethernet + 8B VXLAN + 8B UDP + 20B zewnętrzny IP = 9050B zewnętrznego pakietu IP (9054B z zewnętrznym tagiem 802.1Q). Wielu operatorów z „9000 MTU” odrzuca ramki >9000B, wywołując ciche czarne dziury VXLAN, jeśli wcześniej nie sprawdzi się tego przez `ping size 9050 df-bit`.',
          difficulty: 'Architect'
        },
        {
          q: 'Dlaczego EVPN DCI Gateway powinien kończyć i reoryginować trasy zamiast bezpośrednich tuneli VXLAN każdego liścia DC1 z każdym liściem DC2?',
          a: 'Krótka odpowiedź: reoryginacja zwija pełną siatkę N*M VTEP, izoluje domeny zalewania Type-3 BUM wewnątrz lokalizacji i ukrywa wewnętrzną topologię VTEP przed siecią WAN.\n\nSzczegóły: bez DCI Gateway dodanie jednego liścia w DC2 zmienia listy zalewania na 200 liściach w DC1, a niestabilność WAN rozchwiewa tunele wewnętrzne. DCI Gateway ogranicza tunele przez WAN do dwóch redundantnych bram, czysto filtruje niechciane RT Type-2/Type-3 i preferuje routing L3 Type-5.',
          difficulty: 'Architect'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 17: arista-evpn-vxlan-deep-tshoot
  // =========================================================================
  regTopic(
    'arista-evpn-vxlan-deep-tshoot',
    {
      title: 'Глибокий траблшутинг EVPN-VXLAN: BGP EVPN, VXLAN Sanity і перехоплення UDP/4789',
      designBrief: 'Застосовуйте детермінований 5-рівневий алгоритм ізоляції збоїв EVPN-VXLAN — зіставляючи досяжність VTEP в underlay, таблиці BGP EVPN, VXLAN sanity/address-table та апаратне дзеркалювання UDP/4789.',
      overview: 'Сліпий пошук несправностей у EVPN-VXLAN шляхом скидання BGP-пірів чи перезавантаження комутаторів марнує дорогоцінний час інциденту. Оскільки EVPN-VXLAN чітко розділяє **IP-транспорт underlay**, **сигналізацію MP-BGP EVPN**, **відображення Vxlan1** та **локальний доступ L2/L3**, суворе дотримання 5-рівневої схеми перевірок миттєво вказує, де зник пакет — до інкапсуляції, всередині VXLAN-тунелю чи на декапсуляції.',
      keyConcepts: [
        {
          term: 'Рівень 1–2: Досяжність VTEP в Underlay та MTU (`Loopback1` до `Loopback1`)',
          detail: 'Перш ніж розбирати маршрути EVPN, доведіть, що `ping <remote-VTEP-Lo1> source <local-VTEP-Lo1> size 1550 df-bit` проходить по ECMP underlay! Якщо відсутній `/32` до віддаленого VTEP у `show ip route`, маршрути EVPN у BGP НІКОЛИ не встановляться в залізо.'
        },
        {
          term: 'Рівень 3: `show vxlan config-sanity` і відображення VTEP/VNI',
          detail: '`show vxlan config-sanity` запускає вбудовану перевірку EOS: стан `Loopback1`, UDP-порт `4789`, конфлікти VLAN-to-VNI, узгодженість MLAG VTEP (розбіжність `MLAG VTEP IP`!) та збіг MAC віртуального маршрутизатора.'
        },
        {
          term: 'Рівень 4: Площина керування EVPN проти таблиць даних `show vxlan address-table`',
          detail: 'Зіставте `show bgp evpn route-type mac-ip` (чи вивчив та оголосив Leaf-2 хоста?) із `show vxlan address-table` (чи запрограмував Leaf-1 цей віддалений MAC через `Vxlan1` на правильний VTEP?) та `show ip route vrf <X>` (чи інсталював Leaf-1 префікс `/32` або Type-5?).'
        },
        {
          term: 'Рівень 5: Апаратне дзеркалювання Mirror-to-CPU для трафіку VXLAN `udp port 4789`',
          detail: 'Пам’ятайте: звичайний `tcpdump interface Et1` бачить ЛИШЕ керуючий трафік, спрямований на CPU! Щоб довести проходження апаратно-комутованих пакетів VXLAN (`UDP/4789` із внутрішнім VNI та кадром орендаря) на аплінку до Spine, прив’яжіть обмежений ACL-фільтром `monitor session` до `destination Cpu` і декодуйте `udp port 4789` на `mirror0`.'
        }
      ],
      architectureDetails: [
        'Пастка спільного VTEP у MLAG для `config-sanity`: у парі MLAG, якщо `Leaf-1` має `Loopback1 = 10.255.1.11/32`, а `Leaf-2` випадково отримав `10.255.1.12/32`, `show vxlan config-sanity` миттєво зафіксує MLAG VTEP IP mismatch — і 50% віддалених VXLAN-потоків тихо зникнуть при попаданні на помилковий вузол!',
        'Передумови та попередження про операційні ризики: НІКОЛИ не вмикайте невідфільтрований `monitor session ... destination Cpu` на навантаженому аплінку 100G/400G! Без жорсткого `ip access-list` (наприклад, лише `udp port 4789` між двома тестовими VTEP IP) або ліміту швидкості дзеркалювання 100 Gbps у CPU викличе голодування CoPP і падіння BGP/LACP. ЗАВЖДИ знімайте `no monitor session <name>` одразу після захоплення.',
        'Детермінована процедура відкату: тримайте всі кроки діагностики виключно read-only до доведення збійного рівня. Якщо тимчасово створювали `monitor session`, видаліть `no monitor session <name>` та `no ip access-list <capture-acl>` відразу після збереження `.pcap`.'
      ],
      expected: 'Simulated evidence: `show vxlan config-sanity` повертає `OK` на перевірках Local/Remote/MLAG, а `tcpdump -nni mirror0` виводить `10.255.1.11.54192 > 10.255.1.12.4789: VXLAN, flags [I] (0x08), vni 50001` із вкладеним ICMP `10.100.0.10 > 10.200.0.20` — доводячи справну інкапсуляцію Symmetric IRB L3VNI.',
      labExercise: {
        title: '5-рівнева ін’єкція несправності EVPN-VXLAN і перехоплення VXLAN UDP/4789',
        objectives: [
          'Пройти повне 5-рівневе дерево діагностики (`ip route` -> `config-sanity` -> `evpn` -> `vxlan address-table`).',
          'Перехопити й декодувати VXLAN-інкапсульований ICMP-потік через ACL-фільтрований `monitor session ... destination Cpu`.'
        ],
        steps: [
          'Зламайте прив’язку `vxlan vrf TENANT-PROD vni 50001` на Leaf-2 у лабораторії та виконайте `show vxlan config-sanity` + `show ip route vrf TENANT-PROD`, щоб побачити точну сигнатуру збою.',
          'Відновіть VNI і переконайтеся, що `show vxlan vtep` і міжлифовий пінг відновилися.',
          'Прив’яжіть `ACL-CAP-VXLAN` до `monitor session VXLAN-DBG destination Cpu`, захопіть 10 пакетів через `bash sudo tcpdump -nni mirror0 -c 10 -vvv udp port 4789`, перевірте зовнішній VNI та внутрішні L2/L3-заголовки й приберіть сесію дзеркалювання.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host-A (VLAN 100 на Leaf-1) не бачить Host-B (VLAN 200 на Leaf-3), а `show vxlan vtep` на Leaf-1 порожній або не містить Leaf-3',
          causes: [
            'IP `Loopback1` віддаленого Leaf-3 не анонсований в underlay (`redistribute connected route-map RM-LOOPBACKS` пропустив `10.255.1.13/32`).',
            'На Leaf-3 забули `vxlan vrf TENANT-PROD vni 50001` або `ip virtual-router mac-address`.'
          ],
          resolution: [
            'Перевірте `show ip route 10.255.1.13/32` на Leaf-1 спершу; якщо маршруту немає, виправте анонс у underlay на Leaf-3.',
            'Запустіть `show vxlan config-sanity` на Leaf-3, щоб виявити пропущені прив’язки `Vxlan1` або глобальний vMAC.'
          ]
        },
        {
          symptom: 'Захоплення на `mirror0` доводить вихід VXLAN UDP/4789 з Leaf-1 із VNI `50001`, але Leaf-3 не доставляє пакет до Host-B',
          causes: [
            'Проміжний Spine або ACL/фаєрвол між Leaf-1 і Leaf-3 блокує UDP/4789 або має менший MTU, що відкидає інкапсульовані кадри.',
            'Внутрішній Router MAC всередині VXLAN не збігається з `ip virtual-router mac-address` на Leaf-3, через що Leaf-3 скидає декапсульований L3-кадр.'
          ],
          resolution: [
            'Запустіть аналогічний фільтрований `monitor session ... destination Cpu` на вхідному порті Leaf-3 від Spine, щоб довести прибуття UDP/4789.',
            'Перевірте збіг `ip virtual-router mac-address` на всіх лифах (`show ip virtual-router`) та спільноту Router MAC у `show bgp evpn route-type mac-ip detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо `show bgp evpn route-type mac-ip` показує віддалений маршрут хоста на Leaf-1, які 3 найімовірніші причини того, що VXLAN-пересилання до нього все одно не працює?',
          a: 'Коротка відповідь: 1) відсутній маршрут underlay до віддаленого VTEP `Loopback1`; 2) у `Vxlan1` не задано відповідність `vlan/vrf` до `VNI` або не збігається `vMAC`; 3) underlay MTU < 1550/9050 або трафік UDP/4789 блокується транзитом.\n\nПослідовність діагностики: виконайте `show ip route <remote-Lo1>`, `show vxlan config-sanity`, `show vxlan address-table` і `ping <remote-Lo1> source <local-Lo1> size 1550 df-bit` перед запуском захоплення пакетів.',
          difficulty: 'Principal'
        },
        {
          q: 'Як безпечно перехопити транзитний трафік VXLAN UDP/4789 на живому 100G-комутаторі Arista без перевантаження CPU?',
          a: 'Коротка відповідь: поєднайте `monitor session <name> destination Cpu` із вузьким `ip access-group`, що пропускає лише два тестові VTEP і UDP/4789, захопіть обмежену кількість `-c N` пакетів на `mirror0` та одразу видаліть сесію.\n\nЧому: звичайний `tcpdump interface Et1` ніколи не бачить транзитні VXLAN-кадри в ASIC, тоді як невідфільтроване дзеркалювання на `Cpu` заллє шину PCIe лінійним трафіком.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Głęboka diagnostyka EVPN-VXLAN: BGP EVPN, VXLAN Sanity i przechwytywanie UDP/4789',
      designBrief: 'Stosuj deterministyczny 5-warstwowy schemat izolacji awarii EVPN-VXLAN — korelując osiągalność VTEP w underlay, tablice BGP EVPN, VXLAN sanity/address-table oraz sprzętowe lustrowanie ruchu UDP/4789.',
      overview: 'Ślepe resetowanie sąsiedztw BGP lub restartowanie przełączników przy awarii EVPN-VXLAN marnuje cenne minuty przestoju. Ponieważ EVPN-VXLAN wyraźnie rozdziela **transport IP underlay**, **sygnalizację MP-BGP EVPN**, **mapowanie Vxlan1** oraz **lokalny dostęp L2/L3**, ścisłe przejście przez 5 warstw weryfikacji błyskawicznie wskazuje, czy pakiet zginął przed kapsułkowaniem, w tunelu VXLAN, czy przy dekapsulacji.',
      keyConcepts: [
        {
          term: 'Warstwa 1–2: Osiągalność VTEP w Underlay i MTU (`Loopback1` do `Loopback1`)',
          detail: 'Zanim zaczniesz analizować trasy EVPN, udowodnij, że `ping <remote-VTEP-Lo1> source <local-VTEP-Lo1> size 1550 df-bit` przechodzi przez ECMP underlay! Jeśli brakuje trasy `/32` do zdalnego VTEP w `show ip route`, ważne trasy EVPN w BGP NIGDY nie trafią do sprzętu.'
        },
        {
          term: 'Warstwa 3: `show vxlan config-sanity` i mapowanie VTEP/VNI',
          detail: '`show vxlan config-sanity` uruchamia wbudowany audyt EOS sprawdzający stan `Loopback1`, port UDP `4789`, konflikty VLAN-do-VNI, spójność MLAG VTEP (niezgodność `MLAG VTEP IP`!) oraz zgodność wirtualnego MAC routera.'
        },
        {
          term: 'Warstwa 4: Sterowanie EVPN vs tablica danych `show vxlan address-table`',
          detail: 'Porównaj `show bgp evpn route-type mac-ip` (czy Leaf-2 nauczył się i rozgłosił hosta?) z `show vxlan address-table` (czy Leaf-1 zaprogramował zdalny MAC przez `Vxlan1` wskazujący zdalny VTEP?) oraz `show ip route vrf <X>` (czy Leaf-1 zainstalował prefiks `/32` lub Type-5?).'
        },
        {
          term: 'Warstwa 5: Sprzętowe lustrowanie Mirror-to-CPU dla VXLAN `udp port 4789`',
          detail: 'Pamiętaj: zwykły `tcpdump interface Et1` widzi WYŁĄCZNIE pakiety sterujące kierowane do CPU! Aby udowodnić obecność przekazywanych sprzętowo pakietów VXLAN (`UDP/4789` z wewnętrznym VNI i ramką dzierżawcy) na uplinku Spine, podepnij ograniczony listą ACL `monitor session` do `destination Cpu` i zdekoduj `udp port 4789` na `mirror0`.'
        }
      ],
      architectureDetails: [
        'Pułapka współdzielonego VTEP w MLAG dla `config-sanity`: w parze MLAG, jeśli `Leaf-1` ma `Loopback1 = 10.255.1.11/32`, a `Leaf-2` omyłkowo skonfigurował `10.255.1.12/32`, `show vxlan config-sanity` natychmiast zgłosi rozbieżność MLAG VTEP IP — a 50% zdalnych tuneli VXLAN cicho zawiedzie po trafieniu na błędny węzeł!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie przypinaj niefiltrowanego `monitor session ... destination Cpu` na obciążonym uplinku 100G/400G! Bez wąskiego `ip access-list` (np. wyłącznie `udp port 4789` między dwoma badanymi VTEP IP) lub limitowania pasma lustrowanie 100 Gbps na CPU Linuxa wywoła głód CoPP i zrzucenie sesji BGP/LACP. ZAWSZE usuwaj `no monitor session <name>` natychmiast po zrzucie.',
        'Deterministyczna procedura wycofania: utrzymuj diagnostykę wyłącznie w trybie odczytu do momentu wskazania uszkodzonej warstwy. Jeśli włączono tymczasowe przechwytywanie (`monitor session`), wykonaj `no monitor session <name>` oraz `no ip access-list <capture-acl>` od razu po zapisaniu pliku `.pcap`.'
      ],
      expected: 'Simulated evidence: `show vxlan config-sanity` zwraca `OK` w kontrolach Local/Remote/MLAG, a `tcpdump -nni mirror0` pokazuje `10.255.1.11.54192 > 10.255.1.12.4789: VXLAN, flags [I] (0x08), vni 50001` z wewnętrznym ICMP `10.100.0.10 > 10.200.0.20`, potwierdzając poprawną kapsułację Symmetric IRB L3VNI.',
      labExercise: {
        title: '5-warstwowa symulacja usterki EVPN-VXLAN i przechwytywanie VXLAN UDP/4789',
        objectives: [
          'Przejść kompletne 5-warstwowe drzewo weryfikacji (`ip route` -> `config-sanity` -> `evpn` -> `vxlan address-table`).',
          'Przechwycić i zdekodować przepływ ICMP w VXLAN za pomocą filtrowanego ACL `monitor session ... destination Cpu`.'
        ],
        steps: [
          'Zeprzyj mapowanie `vxlan vrf TENANT-PROD vni 50001` na Leaf-2 w laboratorium i uruchom `show vxlan config-sanity` + `show ip route vrf TENANT-PROD`, obserwując dokładny objaw awarii.',
          'Przywróć mapowanie VNI i zweryfikuj powrót wpisów `show vxlan vtep` oraz pingów między liśćmi.',
          'Podepnij `ACL-CAP-VXLAN` pod `monitor session VXLAN-DBG destination Cpu`, przechwyć 10 pakietów przez `bash sudo tcpdump -nni mirror0 -c 10 -vvv udp port 4789`, zbadaj zewnętrzne VNI i wewnętrzne nagłówki L2/L3, a potem usuń sesję monitorowania.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Host-A (VLAN 100 na Leaf-1) nie osiąga Host-B (VLAN 200 na Leaf-3), a `show vxlan vtep` na Leaf-1 jest puste lub pomija Leaf-3',
          causes: [
            'Adres `Loopback1` VTEP zdalnego Leaf-3 nie jest ogłaszany w underlay (`redistribute connected route-map RM-LOOPBACKS` pominął `10.255.1.13/32`).',
            'Na Leaf-3 zabrakło `vxlan vrf TENANT-PROD vni 50001` lub `ip virtual-router mac-address`.'
          ],
          resolution: [
            'Sprawdź najpierw `show ip route 10.255.1.13/32` na Leaf-1; jeśli go brak, napraw rozgłaszanie underlay na Leaf-3.',
            'Uruchom `show vxlan config-sanity` na Leaf-3, aby wyłapać brakujące mapowania `Vxlan1` lub globalny vMAC.'
          ]
        },
        {
          symptom: 'Zrzut na `mirror0` potwierdza wyjście VXLAN UDP/4789 z Leaf-1 z VNI `50001`, ale Leaf-3 nigdy nie dostarcza ruchu do Host-B',
          causes: [
            'Pośredni Spine lub lista ACL/zapora między Leaf-1 a Leaf-3 blokuje UDP/4789 albo ma niższe MTU odrzucające kapsułkowane ramki.',
            'Wewnętrzny Router MAC wewnątrz ładunku VXLAN nie zgadza się z `ip virtual-router mac-address` na Leaf-3, przez co Leaf-3 odrzuca zdekapsulowane ramki L3.'
          ],
          resolution: [
            'Uruchom analogiczny filtrowany `monitor session ... destination Cpu` na porcie wejściowym Leaf-3 od strony Spine, aby udowodnić dotarcie UDP/4789.',
            'Zweryfikuj identyczność `ip virtual-router mac-address` na wszystkich liściach (`show ip virtual-router`) oraz społeczność Router MAC w `show bgp evpn route-type mac-ip detail`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli `show bgp evpn route-type mac-ip` pokazuje trasę zdalnego hosta na Leaf-1, jakie 3 najczęstsze przyczyny sprawiają, że przekazywanie VXLAN nadal zawodzi?',
          a: 'Krótka odpowiedź: 1) brak trasy underlay do zdalnego VTEP `Loopback1`; 2) brak mapowania `vlan/vrf` na `VNI` w `Vxlan1` lub niezgodny `vMAC`; 3) underlay MTU < 1550/9050 albo blokada UDP/4789 po drodze.\n\nKolejność diagnostyki: wykonaj `show ip route <remote-Lo1>`, `show vxlan config-sanity`, `show vxlan address-table` i `ping <remote-Lo1> source <local-Lo1> size 1550 df-bit` przed rozpoczęciem przechwytywania pakietów.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak bezpiecznie przechwycić tranzytowy ruch VXLAN UDP/4789 na produkcyjnym przełączniku 100G Arista bez przeciążenia CPU?',
          a: 'Krótka odpowiedź: połącz `monitor session <name> destination Cpu` z wąską regułą `ip access-group` ograniczoną wyłącznie do dwóch badanych VTEP i portu UDP/4789, zbierz ograniczoną liczbę `-c N` pakietów na `mirror0` i natychmiast usuń sesję.\n\nDlaczego: zwykły `tcpdump interface Et1` nie widzi pakietów VXLAN przełączanych w ASIC, a niefiltrowane lustro na `Cpu` wpuści ruch liniowy na magistralę PCIe.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 18: arista-cvp-architecture-inventory
  // =========================================================================
  regTopic(
    'arista-cvp-architecture-inventory',
    {
      title: 'Архітектура CloudVision: 3-вузловий On-Prem CVP проти CVaaS, Inventory та TerminAttr Streaming',
      designBrief: 'Порівняйте кворум і масштабування локального 3-вузлового кластера CloudVision Portal (CVP) із хмарним CloudVision-as-a-Service (CVaaS), механізми підключення пристроїв і конвеєр потокової телеметрії TerminAttr.',
      overview: 'Arista CloudVision відокремлює мережеву телеметрію й оркестрацію від застарілого опитування SNMP завдяки розподіленому рушію часових рядів **NetDB**, який живлять агенти **TerminAttr** на кожному комутаторі EOS. Вибір між **3-вузловим локальним CVP** (віртуальні або апаратні пристрої з кворумом стану HBase/Kafka/Kubernetes) та **CVaaS (CloudVision-as-a-Service)** визначає вимоги до ізоляції air-gap, життєвий цикл оновлень і архітектуру автентифікації онбордингу.',
      keyConcepts: [
        {
          term: 'Кворумна архітектура локального 3-вузлового CVP',
          detail: 'Продуктивний on-prem CVP розгортається як **3-вузловий кластер** (ніколи 2 вузли!), що ділить стан між розподіленими сервісами зберігання й координації (ZooKeeper/Kubernetes/Kafka/HBase). Втрата 1 вузла зберігає повну доступність прийому даних та UI; втрата 2 вузлів руйнує кворум і зупиняє пуш конфігурацій до відновлення кворуму. Одновузлове розгортання — лише для лабораторій і PoC.'
        },
        {
          term: 'CVaaS (CloudVision-as-a-Service) проти On-Prem CVP',
          detail: 'CVaaS (`apiserver.arista.io:443` / регіональні кластери) позбавляє від патчингу віртуалок, планування дискової підсистеми й оновлень HBase/БД, автоматично надаючи свіжі функції та бази PSIRT CVE. On-prem CVP обирають для суверенних, оборонних або суворо ізольованих air-gap ЦОД, де телеметрія не може виходити по TLS у хмару Arista.'
        },
        {
          term: 'Потокова передача стану TerminAttr і тюнінг `-smashexcludes`',
          detail: 'Кожен комутатор EOS встановлює вихідне з’єднання поверх TCP/443 (gRPC/TLS) через `daemon TerminAttr` у `vrf MGMT`, передаючи дельти Sysdb у NetDB. Прапорці `-smashexcludes=ale,flexCounter,hardware,kni,pulse,strata` та `-ingestexclude` відфільтровують надлишкові низькорівневі таблиці ASIC, оптимізуючи канал і глибину зберігання в CVP.'
        },
        {
          term: 'Інвентаризація, підключення до Workspace і токенна проти сертифікатної автентифікації',
          detail: 'Комутатори підключаються до CVP Inventory через **токенний бутстрап** (`-cvauth=token,<path>` або `token-secure`, що після першої реєстрації випускає індивідуальні клієнтські TLS-сертифікати) або взаємний TLS (`-cvauth=certs`). Завжди перевіряйте синхронізацію NTP та доступність DNS/проксі у `vrf MGMT`!'
        }
      ],
      architectureDetails: [
        'Пропускна здатність телеметрії та сайзинг CVP: навантажений 400G AI/EVPN лиф генерує суттєво більше потокових оновлень Sysdb (лічильники портів, таблиці BGP, події черг LANZ, записи sFlow/IPFIX), ніж тихий кампусний комутатор. Достатні IOPS дисків (обов’язкові NVMe/SSD) та мережева смуга on-prem CVP не дають NetDB відставати від потоку.',
        'Передумови та попередження про операційні ризики: ніколи не розгортайте 2-вузловий продакшн-кластер CVP (розкол кворуму!) і не реєструйте комутатори без синхронізації NTP із точністю <60 секунд (зсув часу ламає TLS-сертифікати й часову вісь NetDB). Не зберігайте довгоживучі токени онбордингу в Git — використовуйте одноразові токени, що ротуються у клієнтські сертифікати (`token-secure`).',
        'Детермінована процедура відкату: перед оновленням 3-вузлового on-prem CVP або зміною прапорців TerminAttr зробіть бекапи (`cvpi` backup / знімки ВМ у погодженому стані за інструкцією Arista) та спершу обкатайте нові параметри `daemon TerminAttr` на одному канарейковому лифі.'
      ],
      expected: 'Simulated evidence: `show daemon TerminAttr` підтверджує `Running: Yes` з активним gRPC-потоком на `192.168.100.21:9910` у просторі `ns-MGMT`, а `show ntp status` фіксує `synchronised to NTP server` (stratum 2, зміщення `< 5 ms`).',
      labExercise: {
        title: 'Аудит потокового конвеєра TerminAttr, сокета у VRF та вимог часу/TLS',
        objectives: [
          'Перевірити опції CLI `TerminAttr` (`-cvaddr`, `-cvvrf`, `-smashexcludes`, `-cvauth`).',
          'Довести, що `TerminAttr` встановлює з’єднання виключно всередині Linux network namespace `ns-MGMT`.'
        ],
        steps: [
          'Перегляньте `show running-config section TerminAttr` та розберіть кожен прапорець (`-cvvrf`, `-smashexcludes`, `-ingestexclude`).',
          'Переконайтеся через `show ntp status` і `bash sudo ip netns exec ns-MGMT ss -tnp`, що NTP синхронізований і TCP-потік відкрито.',
          'Огляньте `/var/log/agents/TerminAttr-*` у `bash` для підтвердження чистого стрімінгу без помилок TLS/сертифікатів.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно змонтований у стійці лиф не з’являється в CloudVision Inventory попри `no shutdown` у `daemon TerminAttr`',
          causes: [
            'Термін дії токена `/tmp/cvp-onboard.tok` минув або токен лежав у волатильному `/tmp` перед ребутом (`/tmp` очищається при старті! Використовуйте `/mnt/flash/token` або `token-secure`).',
            'Системний годинник комутатора відстав (1970/2020) без NTP, через що перевірка TLS-сертифіката CVP/CVaaS завершилася помилкою.'
          ],
          resolution: [
            'Перевірте `show ntp status` і `bash ls -l /mnt/flash/*tok* /tmp/*tok*`.',
            'Знайдіть у `/var/log/agents/TerminAttr-*` повідомлення `x509: certificate has expired or is not yet valid` чи `connection refused`, виправте NTP/DNS/фаєрвол TCP 9910/443 і надайте свіжий короткоживучий токен.'
          ]
        },
        {
          symptom: 'Інтерфейс локального CVP відображає телеметрію із запізненням на 15 хвилин від реальних змін на комутаторі',
          causes: [
            'Один із вузлів 3-вузлового кластера CVP деградував, або затримка дискового I/O створила вузьке місце при компакції NetDB/HBase.'
          ],
          resolution: [
            'Перевірте стан кластера (`cvpi status all` в оболонці основного вузла CVP), переконайтеся у здоров’ї всіх 3 вузлів і сховища та перевірте наявність `-smashexcludes` на комутаторах.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому продуктивний локальний кластер CloudVision Portal (CVP) вимагає саме 3 вузли, а не 2 для високої доступності?',
          a: 'Коротка відповідь: сервіси розподіленого консенсусу (ZooKeeper/Kubernetes/Kafka) вимагають непарного кворуму більшості (2 з 3), щоб пережити відмову одного вузла без split-brain.\n\nДеталі: у 2-вузловому кластері падіння будь-якого вузла залишає 1 із 2 (50%), що руйнує кворум більшості й зупиняє запис стану та розгортання конфігурацій. 3-вузловий кластер повноцінно працює на 2 живих вузлах при збої або оновленні 1 вузла.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому в `daemon TerminAttr` не слід постійно посилатися на токен у `/tmp/token` і як `token-secure` посилює безпеку?',
          a: 'Коротка відповідь: `/tmp` розміщений в оперативній пам’яті й стирається при кожному перезавантаженні, тоді як `token-secure` обмінює одноразовий токен на постійний клієнтський TLS-сертифікат пристрою.\n\nНайкраща практика: кладіть початкові токени у постійний `/mnt/flash` під час ZTP або застосовуйте `token-secure`, щоб комутатор зареєструвався, стер тимчасовий токен і надалі автентифікувався за взаємним TLS.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Architektura CloudVision: 3-węzłowy On-Prem CVP vs CVaaS, Inventory i streaming TerminAttr',
      designBrief: 'Porównaj kworum i skalowanie lokalnego 3-węzłowego klastra CloudVision Portal (CVP) z chmurowym CloudVision-as-a-Service (CVaaS), proces rejestracji urządzeń i potok telemetrii strumieniowej TerminAttr.',
      overview: 'Arista CloudVision oddziela telemetrię sieciową i orkiestrację od archaicznego odpytywania SNMP dzięki rozproszonemu silnikowi szeregów czasowych **NetDB**, zasilanemu przez agenty **TerminAttr** działające na każdym przełączniku EOS. Wybór między **3-węzłowym lokalnym CVP** (apliancjami wirtualnymi lub sprzętowymi z kworum HBase/Kafka/Kubernetes) a **CVaaS (CloudVision-as-a-Service)** determinuje wymogi izolacji air-gap, cykl aktualizacji oraz architekturę uwierzytelniania przyłączanych urządzeń.',
      keyConcepts: [
        {
          term: 'Architektura kworum 3-węzłowego klastra CVP On-Premises',
          detail: 'Produkcyjny CVP on-prem działa jako **klaster 3-węzłowy** (nigdy 2-węzłowy!), współdzielący stan przez rozproszone usługi pamięci i koordynacji (ZooKeeper/Kubernetes/Kafka/HBase). Utrata 1 węzła utrzymuje pełny odbiór danych i UI; awaria 2 węzłów łamie kworum i blokuje wypychanie zmian aż do odzyskania kworum. Wersja 1-węzłowa służy wyłącznie do laboratoriów i PoC.'
        },
        {
          term: 'CVaaS (CloudVision-as-a-Service) vs On-Prem CVP',
          detail: 'CVaaS (`apiserver.arista.io:443` / klastry regionalne) zdejmuje obowiązek łatania maszyn wirtualnych, planowania dysków i aktualizacji HBase/DB, dostarczając na bieżąco nowe funkcje oraz analizy PSIRT CVE. On-prem CVP wybiera się w środowiskach suwerennych, obronnych lub ściśle odizolowanych (air-gap), gdzie telemetria nie może wychodzić po TLS do chmury Arista.'
        },
        {
          term: 'Strumieniowanie stanu TerminAttr i strojenie `-smashexcludes`',
          detail: 'Każdy przełącznik EOS nawiązuje połączenie wychodzące przez TCP/443 (gRPC/TLS) za pomocą `daemon TerminAttr` w `vrf MGMT`, przesyłając delty Sysdb do NetDB. Flagi takie jak `-smashexcludes=ale,flexCounter,hardware,kni,pulse,strata` i `-ingestexclude` odfiltrowują hałaśliwe niskopoziomowe tabele ASIC, oszczędzając pasmo i przestrzeń dyskową CVP.'
        },
        {
          term: 'Inwentarz urządzeń, rejestracja w Workspace i uwierzytelnianie Token vs Certyfikat',
          detail: 'Przełączniki dołączają do CVP Inventory przez **token startowy** (`-cvauth=token,<path>` lub `token-secure` generujący indywidualny certyfikat TLS urządzenia po pierwszej rejestracji) albo wzajemny TLS (`-cvauth=certs`). Zawsze pilnuj synchronizacji NTP oraz łączności DNS/proxy w `vrf MGMT`!'
        }
      ],
      architectureDetails: [
        'Przepustowość telemetrii i wymiarowanie CVP: obciążony liść 400G AI/EVPN generuje wielokrotnie więcej aktualizacji strumieniowych Sysdb (liczniki portów, tablice BGP, zdarzenia kolejek LANZ, rekordy sFlow/IPFIX) niż spokojny przełącznik kampusowy. Odpowiednia wydajność IOPS dysków (obowiązkowe NVMe/SSD) i pasmo sieciowe CVP on-prem zapobiegają opóźnieniom zapisu w NetDB.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj 2-węzłowego klastra CVP na produkcji (utrata kworum!) i nie rejestruj przełączników bez zegara NTP zsynchronizowanego z dokładnością <60 sekund (rozjazd czasu psuje certyfikaty TLS i oś czasu NetDB). Nigdy nie przechowuj długowiecznych tokenów rejestracyjnych w repozytoriach Git — używaj czasowych tokenów rotujących automatycznie do certyfikatów per urządzenie (`token-secure`).',
        'Deterministyczna procedura wycofania: przed aktualizacją 3-węzłowego klastra CVP lub zmianą flag TerminAttr w parku urządzeń wykonaj kopię zapasową CVP (`cvpi` backup / migawki VM w stanie spoczynku wg instrukcji Arista) oraz przetestuj modyfikacje `daemon TerminAttr` na pojedynczym liściu kanarkowym.'
      ],
      expected: 'Simulated evidence: `show daemon TerminAttr` potwierdza `Running: Yes` z aktywnym strumieniem gRPC do `192.168.100.21:9910` w `ns-MGMT`, a `show ntp status` raportuje `synchronised to NTP server` (stratum 2, odchyłka `< 5 ms`).',
      labExercise: {
        title: 'Audyt potoku strumieniowania TerminAttr, gniazda VRF i wymogów czasu/TLS',
        objectives: [
          'Zweryfikować flagi CLI `TerminAttr` (`-cvaddr`, `-cvvrf`, `-smashexcludes`, `-cvauth`).',
          'Udowodnić, że `TerminAttr` łączy się wyłącznie wewnątrz przestrzeni nazw Linux `ns-MGMT`.'
        ],
        steps: [
          'Przejrzyj `show running-config section TerminAttr` i opisz znaczenie każdej flagi (`-cvvrf`, `-smashexcludes`, `-ingestexclude`).',
          'Potwierdź przez `show ntp status` oraz `bash sudo ip netns exec ns-MGMT ss -tnp` poprawną synchronizację NTP i otwarte gniazdo TCP.',
          'Zbadaj `/var/log/agents/TerminAttr-*` w `bash`, upewniając się, że strumień działa bez błędów TLS/certyfikatów.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Świeżo zamontowany w szafie liść nie pojawia się w CloudVision Inventory mimo `no shutdown` w `daemon TerminAttr`',
          causes: [
            'Token rejestracyjny `/tmp/cvp-onboard.tok` wygasł lub został umieszczony w ulotnym katalogu `/tmp` przed restartem (`/tmp` czyści się przy reboocie! Użyj `/mnt/flash/token` lub `token-secure`).',
            'Zegar przełącznika pozostał na roku 1970/2020 bez NTP, odrzucając weryfikację certyfikatu TLS serwera CVP/CVaaS.'
          ],
          resolution: [
            'Sprawdź `show ntp status` oraz `bash ls -l /mnt/flash/*tok* /tmp/*tok*`.',
            'Przeszukaj `/var/log/agents/TerminAttr-*` pod kątem `x509: certificate has expired or is not yet valid` lub `connection refused`, napraw NTP/DNS/reguły zapory TCP 9910/443 i dostarcz aktualny token krótkiego życia.'
          ]
        },
        {
          symptom: 'Interfejs lokalnego CVP pokazuje historyczną telemetrię opóźnioną o 15 minut względem zmian na przełączniku',
          causes: [
            'Jeden z węzłów 3-węzłowego klastra CVP uległ degradacji lub opóźnienia I/O dysków zdławiły kompakcję NetDB/HBase.'
          ],
          resolution: [
            'Sprawdź stan klastra (`cvpi status all` w powłoce głównego węzła CVP), potwierdź zdrowie wszystkich 3 węzłów oraz pamięci masowej i zweryfikuj aktywność `-smashexcludes` na przełącznikach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego produkcyjny klaster CloudVision Portal (CVP) on-premises wymaga 3 węzłów zamiast 2 dla zapewnienia wysokiej dostępności?',
          a: 'Krótka odpowiedź: rozproszone usługi konsensusu (ZooKeeper/Kubernetes/Kafka) wymagają nieparzystego kworum większościowego (2 z 3), aby przetrwać awarię jednego węzła bez split-brain.\n\nSzczegóły: w klastrze 2-węzłowym utrata jednego węzła pozostawia 1 z 2 (50%), co łamie kworum większości i blokuje zapisy stanu oraz wypychanie zmian. Klaster 3-węzłowy działa w pełni na 2 pozostałych węzłach podczas awarii lub aktualizacji kroczącej 1 węzła.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego tokeny rejestracyjne w `daemon TerminAttr` nie powinny na stałe wskazywać na `/tmp/token` i jak `token-secure` poprawia bezpieczeństwo?',
          a: 'Krótka odpowiedź: `/tmp` to ulotny RAM czyszczony przy każdym restarcie przełącznika, podczas gdy `token-secure` wymienia jednorazowy token na trwały indywidualny certyfikat klienta TLS zapisywany bezpiecznie między restartami.\n\nDobra praktyka: umieszczaj wstępne tokeny w trwałym `/mnt/flash` przy ZTP lub korzystaj z `token-secure`, aby przełącznik zarejestrował się, skasował tymczasowy token i uwierzytelniał się dalej przez wzajemny TLS.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 19: arista-cvp-studios-vs-configlets
  // =========================================================================
  regTopic(
    'arista-cvp-studios-vs-configlets',
    {
      title: 'CloudVision Studios проти статичних Configlets: моделі даних, теги та brownfield-міграція',
      designBrief: 'Порівняйте декларативні CloudVision Studios із застарілими статичними Configlets/Builders, побудуйте таксономію тегів пристроїв та інтерфейсів і безпечно мігруйте brownfield-комутатори без випадкового видалення CLI.',
      overview: 'Застарілі **Configlets** (і Python Configlet Builders) у CloudVision працюють як ієрархічні текстові фрагменти CLI, прикріплені до дерева контейнерів — через що конфлікти між різними configlet або ручними правками стаються непомітно. Сучасні **CloudVision Studios** переводять CVP на інтент-орієнтовану модель зі схемною валідацією, побудовану навколо **Workspaces** і **тегів топології/інтерфейсів**, автоматично генеруючи перехресно перевірені конфігурації EOS.',
      keyConcepts: [
        {
          term: 'Обмеження статичних Configlets та ієрархії контейнерів',
          detail: 'У Classic Network Provisioning конфігурації існують як плоскі текстові файли CLI або Python-генератори в контейнерах (`Pod1`, `Leaves`). CVP перевіряє синтаксис лише при злитті рядків для одного пристрою — і ніяк не розуміє, що BGP ASN чи VNI на Leaf-1 конфліктує з Leaf-2.'
        },
        {
          term: 'CloudVision Studios та Workspaces зі схемною валідацією',
          detail: 'Studios (`Enterprise L3LS EVPN`, `Campus Fabric`, `Inventory & Topology`, `Static Configuration Studio`) відділяють структуровані вхідні дані від згенерованого EOS CLI. Будь-яка правка відбувається в ізольованому **Workspace**, який перевіряє міжпристроєві інваріанти (унікальні Loopback, узгоджені MLAG-пари, коректні VNI/RT) ДО створення Change Control.'
        },
        {
          term: 'Таксономія тегів (`topology_type`, `role`, `pod`, `mlag-pair`, інтерфейсні теги)',
          detail: 'Studios прив’язують логіку через теги метаданих (`role: leaf`, `pod: dc1-pod1`, `mlag-domain: pair01`, `server-profile: vmware-trunk`) замість жорстких вкладених папок контейнерів — тож один комутатор гнучко успадковує теги NTP/syslog сайту, underlay пода та шаблони ролей.'
        },
        {
          term: 'Brownfield-міграція: Configlets -> Static Configuration Studio -> L3LS Studio',
          detail: 'Ніколи не вмикайте Studios поверх діючих Configlet наосліп — Studios керують усім цільовим конфігом! Мігруйте безпечно: спершу імпортуйте поточні CLI-блоки у **Static Configuration Studio** (або через Arista AVD `cv_deploy`), переконайтеся у нульовій дельті під час Build і поетапно переходьте на L3LS/Interface Studios.'
        }
      ],
      architectureDetails: [
        'Попередження про співіснування (Classic Provisioning проти Studios): одним пристроєм у CloudVision НІКОЛИ не повинні керувати одночасно Classic Network Provisioning і Studios — це створює конфлікти володіння рядками конфігурації. Мігруйте чітко в межах визначеного пода/пристрою.',
        'Передумови та попередження про операційні ризики: при переведенні існуючих комутаторів у Studios ЗАВЖДИ переглядайте повний **Workspace Build Diff** рядок за рядком перед відправленням Change Control! Якщо Studio не містить старого ключа NTP, SNMP view чи кастомного ACL зі старого configlet, підтвердження Workspace видалить цей блок із `running-config`.',
        'Детермінована процедура відкату: перед перемиканням на Studios збережіть `running-config` кожного цільового комутатора (`show running-config` / знімок CVP NetDB). Якщо пуш Workspace видалив непередбачений рядок CLI, натисніть **Change Control Rollback** в один клік у CloudVision (відновлює точний знімок NetDB) або виконайте `configure replace flash:pre-studio.cfg` на пристрої.'
      ],
      expected: 'Simulated evidence: відправлення тегованого Workspace у Studios симетрично оновлює `LEAF-01` і `LEAF-02`, проходить валідацію Workspace Build з `0 syntax/semantic errors` і генерує чистий diff Change Control, що додає ЛИШЕ `VLAN 150` (`VNI 10150`) без змін у наявному BGP underlay чи ACL керування.',
      comparisonTable: {
        title: 'CloudVision Static Configlets проти CloudVision Studios',
        headers: [
          'Можливість',
          'Класичні Configlets / Builders',
          'CloudVision Studios (2026–2027)'
        ],
        rows: [
          [
            'Парадигма конфігурації',
            'Плоскі CLI-фрагменти та ручні Python-генератори тексту',
            'Структуровані моделі даних YAML/JSON зі схемною валідацією'
          ],
          [
            'Міжпристроєва валідація',
            'Мінімальна (лише синтаксис парсера EOS per-device)',
            'На рівні всієї фабрики (ловить дублі IP, розбіжності ASN/MLAG)'
          ],
          [
            'Механізм таргетингу',
            'Жорстке дерево контейнерів + прив’язка до пристрою',
            'Гнучкі багатовимірні теги пристроїв та інтерфейсів'
          ],
          [
            'Підготовка змін',
            'Прямі чернеткові задачі в Network Provisioning',
            'Ізольовані Workspaces з повним прев’ю Build & Diff до сабміту'
          ],
          [
            'Робота з дрейфом Day-2',
            'Ручне узгодження configlet із running-config',
            'Безперервний контроль відповідності наміру + синхронізація Workspace'
          ],
          [
            'Рекомендована роль',
            'Старий brownfield / перехід через Static Studio',
            'Нові L3LS EVPN, Campus Fabric та інтеграція з AVD'
          ]
        ]
      },
      labExercise: {
        title: 'Проєктування тегової моделі Studios та перевірка Diff у Workspace',
        objectives: [
          'Спроєктувати безконфліктну ієрархію тегів пристроїв і портів для пода 2-Spine, 4-Leaf.',
          'Відпрацювати перевірку прев’ю Build Diff, щоб не пропустити випадкове видалення старого ACL.'
        ],
        steps: [
          'Розпишіть теги (`role`, `pod`, `mlag_domain`, `server_profile`) у YAML для 4 лифів і 2 спайнів.',
          'Змоделюйте наявність на старому лифі позасмугового `ip access-list MGMT-V2` і простежте різницю між наївним увімкненням Studios та попереднім імпортом у Static Configuration Studio.',
          'Зафіксуйте чіткі критерії погодження diff перед затвердженням Change Control.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Збірка Studios Workspace завершується помилкою `Duplicate IP / Conflicting MLAG VTEP` ще до створення Change Control',
          causes: [
            'Двом непов’язаним лифам без спільного тегу `mlag_domain` помилково призначили однаковий VTEP IP `Loopback1` у параметрах Studio.'
          ],
          resolution: [
            'Відкрийте вкладку Workspace Validation, перевірте прив’язки тегів (`mlag_domain` і `vtep_loopback1`), виправте конфліктний тег/IP у Workspace та запустіть Build повторно.'
          ]
        },
        {
          symptom: 'Міграція наявного лифа в Studios показує `- no router ospf ...` або видалення рядків SNMP/TACACS у прев’ю diff Workspace',
          causes: [
            'Ці старі секції CLI жили в немігрованому статичному configlet або ручній конфігурації комутатора й не були імпортовані в Static Configuration Studio.'
          ],
          resolution: [
            'Негайно скасуйте відправлення Workspace! Імпортуйте відсутні глобальні/маршрутизаційні секції у **Static Configuration Studio** (або відповідне Studio), перезберіть і переконайтеся, що diff містить ЛИШЕ заплановані зміни.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як CloudVision Studios блокують конфліктні зміни — наприклад, однакові IP `Loopback0` чи асиметричні VLAN у MLAG — ще до створення Change Control?',
          a: 'Коротка відповідь: Studios валідують структуровані вхідні дані по всій моделі фабрики всередині ізольованого етапу збірки **Workspace** до генерації задач Change Control.\n\nМеханізм: на відміну від текстових Configlets, що перевіряють лише синтаксис CLI окремого комутатора, Studios розуміють ролі топології, пари MLAG, пули IP та VNI — миттєво відхиляючи суперечливі конфігурації з міжпристроєвою діагностикою.',
          difficulty: 'Principal'
        },
        {
          q: 'Який найбезпечніший безрозривний сценарій міграції діючого комутатора зі старих Configlets на CloudVision Studios?',
          a: 'Коротка відповідь: зніміть бекап поточних конфігурацій, імпортуйте весь brownfield CLI спершу в **Static Configuration Studio** до отримання нульового Workspace diff, а далі поетапно переводьте функціональні блоки в L3LS/Campus Studios.\n\nЗастереження: ніколи не перемикайте Studios на живий комутатор без повної перевірки Build diff — усе відсутнє в Studios буде видалено з `running-config`.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'CloudVision Studios vs statyczne Configlets: modele danych, tagi i migracja brownfield',
      designBrief: 'Porównaj deklaratywne CloudVision Studios z tradycyjnymi statycznymi Configlets/Builders, zaprojektuj taksonomię tagów urządzeń i interfejsów oraz bezpiecznie migruj przełączniki brownfield bez niezamierzonego usuwania CLI.',
      overview: 'Starsze **Configlets** (i skrypty Configlet Builders) w CloudVision działają jak hierarchiczne wycinki tekstu CLI przypinane do drzewa kontenerów — przez co konflikty między wieloma configletami czy ręcznymi zmianami są trudne do wychwycenia. Nowoczesne **CloudVision Studios** przenoszą CVP do modelu opartego na intencjach ze ścisłą walidacją schematów, działającego przez **Workspaces** oraz **tagi topologii i interfejsów**, generując spójną konfigurację EOS.',
      keyConcepts: [
        {
          term: 'Ograniczenia statycznych Configlets i drzewa kontenerów',
          detail: 'W Classic Network Provisioning konfiguracje są płaskimi blokami CLI lub skryptami Python przypiętymi do kontenerów (`Pod1`, `Leaves`). CVP sprawdza wyłącznie składnię przy scalaniu dla jednego urządzenia — nie wykrywa samoistnie, że ASN BGP lub VNI na Leaf-1 koliduje z Leaf-2.'
        },
        {
          term: 'CloudVision Studios i Workspaces z walidacją schematów',
          detail: 'Studios (`Enterprise L3LS EVPN`, `Campus Fabric`, `Inventory & Topology`, `Static Configuration Studio`) oddzielają strukturalne dane wejściowe od wyrenderowanego EOS CLI. Każda edycja odbywa się w izolowanym **Workspace**, sprawdzającym spójność w skali całej fabryki (unikalne Loopbacki, pary MLAG, spójne VNI/RT) PRZED wygenerowaniem zadań Change Control.'
        },
        {
          term: 'Taksonomia tagów (`topology_type`, `role`, `pod`, `mlag-pair`, tagi interfejsów)',
          detail: 'Studios sterują konfiguracją za pomocą tagów metadanych (`role: leaf`, `pod: dc1-pod1`, `mlag-domain: pair01`, `server-profile: vmware-trunk`) zamiast sztywnej hierarchii folderów — dzięki czemu jeden przełącznik jednocześnie dziedziczy tagi NTP/syslog lokalizacji, tagi underlay poda oraz szablony roli.'
        },
        {
          term: 'Migracja brownfield: Configlets -> Static Configuration Studio -> L3LS Studio',
          detail: 'Nigdy nie przełączaj istniejącej sieci Configlets bezpośrednio na Studios bez kontroli — Studios przejmują pełną własność konfiguracji! Migruj bezpiecznie, importując obecne bloki CLI do **Static Configuration Studio** (lub przez Arista AVD `cv_deploy`), uzyskując zerowy diff w Workspace Build, a następnie stopniowo przenosząc sekcje do L3LS/Interface Studios.'
        }
      ],
      architectureDetails: [
        'Ostrzeżenie przed współistnieniem (Classic Provisioning vs Studios): tym samym urządzeniem w CloudVision NIGDY nie powinny zarządzać jednocześnie Classic Network Provisioning oraz Studios — rodzi to konflikty własności konfiguracji. Migruj zawsze czysto na wyraźnej granicy poda lub przełącznika.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: migrując istniejące przełączniki do Studios, ZAWSZE przejrzyj linia po linii pełny **Workspace Build Diff** przed wysłaniem Change Control! Jeśli Studio pominie stary klucz NTP, widok SNMP lub niestandardową listę ACL ze starego configleta, zatwierdzenie Workspace usunie ten blok z `running-config`.',
        'Deterministyczna procedura wycofania: przed wysłaniem migracji Workspace zapisz `running-config` każdego docelowego przełącznika (`show running-config` / migawka CVP NetDB). Jeśli wdrożenie Workspace usunęło nieoczekiwane linie CLI, użyj funkcji **Change Control Rollback** jednym kliknięciem w CloudVision (przywraca dokładną migawkę NetDB) lub wykonaj `configure replace flash:pre-studio.cfg` na urządzeniu.'
      ],
      expected: 'Simulated evidence: wysłanie otagowanego Workspace w Studios aktualizuje symetrycznie `LEAF-01` i `LEAF-02`, przechodzi walidację Workspace Build z `0 syntax/semantic errors` i tworzy czysty diff Change Control dodający WYŁĄCZNIE `VLAN 150` (`VNI 10150`) bez ruszania BGP underlay ani ACL zarządzania.',
      comparisonTable: {
        title: 'CloudVision Static Configlets vs CloudVision Studios',
        headers: [
          'Cecha',
          'Klasyczne Configlets / Builders',
          'CloudVision Studios (2026–2027)'
        ],
        rows: [
          [
            'Paradygmat konfiguracji',
            'Płaskie wycinki CLI i własne generatory tekstu w Pythonie',
            'Walidowane schematem modele strukturalne YAML/JSON'
          ],
          [
            'Walidacja między urządzeniami',
            'Minimalna (tylko parser składni EOS per przełącznik)',
            'W skali fabryki (wykrywa duplikaty IP, błędy ASN/MLAG)'
          ],
          [
            'Mechanizm celowania',
            'Sztywne drzewo kontenerów + przypisanie per węzeł',
            'Elastyczne wielowymiarowe tagi urządzeń i interfejsów'
          ],
          [
            'Przygotowanie zmian',
            'Bezpośrednie zadania robocze w Network Provisioning',
            'Izolowane Workspaces z pełnym Build & Diff przed wysłaniem'
          ],
          [
            'Obsługa dryfu Day-2',
            'Ręczne uzgadnianie configletów z running-config',
            'Ciągła kontrola zgodności intencji + synchronizacja Workspace'
          ],
          [
            'Rekomendowane użycie',
            'Starszy brownfield / etap przejścia przez Static Studio',
            'Nowe wdrożenia L3LS EVPN, Campus Fabric i integracja AVD'
          ]
        ]
      },
      labExercise: {
        title: 'Projekt modelu tagów Studios i ćwiczenie weryfikacji diffu w Workspace',
        objectives: [
          'Zaprojektować bezkolizyjną hierarchię tagów urządzeń i interfejsów dla poda 2-Spine, 4-Leaf.',
          'Przećwiczyć kontrolę podglądu Build Diff w celu wyłapania przypadkowego usunięcia starszej listy ACL.'
        ],
        steps: [
          'Rozpisz tagi (`role`, `pod`, `mlag_domain`, `server_profile`) w YAML dla 4 liści i 2 przełączników Spine.',
          'Zasymuluj istnienie poza-pasmowej reguły `ip access-list MGMT-V2` na starym liściu; prześledź różnicę między naiwnym uruchomieniem Studios a wcześniejszym importem do Static Configuration Studio.',
          'Zdefiniuj ścisłe kryteria akceptacji diffu przed zatwierdzeniem Change Control.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Budowanie Workspace w Studios kończy się błędem `Duplicate IP / Conflicting MLAG VTEP` jeszcze przed utworzeniem Change Control',
          causes: [
            'Dwóm niepowiązanym liściom bez wspólnego tagu `mlag_domain` omyłkowo przypisano ten sam adres VTEP `Loopback1` w danych wejściowych Studio.'
          ],
          resolution: [
            'Otwórz zakładkę Workspace Validation, sprawdź powiązania tagów (`mlag_domain` i `vtep_loopback1`), popraw kolidujący tag/IP w Workspace i ponów Build.'
          ]
        },
        {
          symptom: 'Migracja istniejącego liścia do Studios pokazuje `- no router ospf ...` lub usunięcie linii SNMP/TACACS w podglądzie diffu Workspace',
          causes: [
            'Te starsze sekcje CLI znajdowały się w nieprzeniesionym statycznym configlecie albo ręcznej konfiguracji przełącznika i nie zostały zaimportowane do Static Configuration Studio.'
          ],
          resolution: [
            'Natychmiast przerwij wysyłanie Workspace! Zaimportuj brakujące bloki globalne/routingu do **Static Configuration Studio** (lub właściwego Studio), przebuduj całość i potwierdź, że diff zawiera WYŁĄCZNIE zamierzone zmiany.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób CloudVision Studios uniemożliwiają przedostanie się sprzecznych zmian — takich jak zdublowane IP `Loopback0` czy niesymetryczne sieci VLAN MLAG — do etapu Change Control?',
          a: 'Krótka odpowiedź: Studios walidują ustrukturyzowane dane wejściowe w kontekście całej fabryki wewnątrz izolowanej fazy budowania **Workspace**, zanim powstaną zadania Change Control.\n\nMechanizm: w przeciwieństwie do tekstowych Configlets sprawdzających tylko składnię pojedynczego przełącznika, Studios rozumieją role w topologii, pary MLAG, pule adresowe IP i mapowania VNI — natychmiast blokując błędne kompilacje komunikatem międzywęzłowym.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki jest najbezpieczniejszy bezprzerwowy proces migracji działającego przełącznika ze starych Configlets do CloudVision Studios?',
          a: 'Krótka odpowiedź: zapisz migawkę konfiguracji, zaimportuj najpierw cały dotychczasowy CLI do **Static Configuration Studio**, aby osiągnąć zerowy diff w Workspace, a następnie stopniowo przenoś obszary do L3LS/Campus Studios.\n\nOstrzeżenie: nigdy nie przełączaj Studios na produkcyjny przełącznik bez pełnej inspekcji Build diff; wszystko nieobecne w Studios zostanie usunięte z `running-config`.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 20: arista-cvp-compliance-drift-rma
  // =========================================================================
  regTopic(
    'arista-cvp-compliance-drift-rma',
    {
      title: 'CloudVision Change Control, усунення дрейфу конфігурацій і заміна обладнання через ZTP RMA',
      designBrief: 'Оркеструйте поетапні CloudVision Change Controls із перед- і післяперевірками, виявляйте та усувайте позасмуговий дрейф CLI й прогалини відповідності PSIRT CVE та виконуйте автоматизовану заміну обладнання через ZTP RMA.',
      overview: 'Дрейф конфігурацій — коли інженери правлять CLI напряму під час аварії й забувають оновити джерело істини — непомітно руйнує детермінізм фабрики. CloudVision безперервно порівнює поточний **стан Sysdb** із **запланованим наміром** (а також із правилами ПЗ та CVE), миттєво позначає дрейф, формує контрольовані **Change Controls** з автоматичними знімками і дозволяє проводити **ZTP RMA-заміну несправного шасі** без консольного налаштування.',
      keyConcepts: [
        {
          term: 'Безперервна перевірка відповідності конфігу, ПЗ та PSIRT CVE',
          detail: 'CloudVision постійно звіряє передану версію EOS, апаратний SKU та активні функції кожного пристрою з рекомендаціями безпеки Arista (CVE / Field Notices) і золотим профілем — миттєво сигналізуючи при виході з відповідності (`Config Out of Sync` або `Bug/CVE Exposed`).'
        },
        {
          term: 'Усунення дрейфу: узгодження (Reconcile) проти перезапису (Overwrite)',
          detail: 'Коли виник дрейф CLI, сліпий пуш цільової конфігурації з CloudVision **перезапише** аварійне виправлення (що здатне повернути початковий збій!). ЗАВЖДИ спершу перевіряйте diff у CVP: або **Reconcile** (перенести валідний хотфікс у Studios/AVD/Configlet), або **Revert/Remediate** (повернути золотий намір, видаливши несанкціонований CLI).'
        },
        {
          term: 'Поетапні Change Control і автоматизовані перед-/післяперевірки',
          detail: 'Change Control структурує завдання у послідовні й паралельні **Етапи (Stages)** (наприклад, Stage 1: оновлення/пуш `LEAF-01` -> автоматичний post-check MLAG `Active` і BGP `Estab` -> гейт -> Stage 2: `LEAF-02`). Збій будь-якого етапу зупиняє процес до втручання в резервного напарника!'
        },
        {
          term: 'Заміна обладнання через Zero-Touch Provisioning (ZTP) RMA',
          detail: 'При апаратному RMA встановіть новий заводський комутатор (без startup-config -> стартує у ZTP!), налаштуйте на OOB DHCP опцію 67 (`http://<cvp>/ztp/bootstrap`) + опцію 43/DNS на CVP і перепризначте серійний номер/MAC в Inventory/Studios. CVP сам оновить EOS до цільової версії й накатить точну попередню конфігурацію!'
        }
      ],
      architectureDetails: [
        'Послідовність завантаження ZTP та нюанс VRF: заводські комутатори EOS виконують ZTP як через фронтальні порти, так і через `Management1` у `default` VRF доти, доки не з’явиться startup-config! Забезпечте на OOB DHCP видачу Option 67 (`bootstrap` URL), DNS і NTP на OOB VLAN; щойно записано `startup-config` (зокрема з `vrf MGMT`), ZTP назавжди вимикається.',
        'Передумови та попередження про операційні ризики: НІКОЛИ не запускайте масовий «Sync All Out-of-Sync Devices» без перегляду кожного diff — якщо хтось додав екстрений ACL чи маршрут по SSH, автосинхронізація миттєво зітре його! Також ніколи не кладіть обидва вузли `MLAG` в один **паралельний** етап перезавантаження Change Control.',
        'Детермінована процедура відкату: кожен Change Control у CloudVision автоматично зберігає знімок NetDB до зміни. Якщо post-check завалився, натисніть **Rollback** прямо в картці Change Control для автоматичного відкату — або при проблемах із ZTP RMA відключіть порт від DHCP/ZTP і перевірте `/var/log/ztp.log` через локальну консоль.'
      ],
      expected: 'Simulated evidence: під час заміни RMA файл `ztp.log` фіксує отримання DHCP-адреси на `Management1`, успішне завантаження CVP `bootstrap` і цільового `EOS64-4.33.1F.swi`, реєстрацію TerminAttr та завершення Change Control із порожнім `show running-config diffs` (`0` незбережених рядків).',
      labExercise: {
        title: 'Симуляція узгодження дрейфу та поетапний runbook MLAG Change Control',
        objectives: [
          'Навчитися обирати між Reconcile та Overwrite при виявленні дрейфу.',
          'Скласти двохетапний план Change Control із чіткими воротами pre/post перевірок.'
        ],
        steps: [
          'Внесіть позасмугову правку CLI (`interface Et10 -> description EMERGENCY-HOTFIX-PORT`) на лабораторному комутаторі та звірте `show running-config` із золотим знімком.',
          'Опишіть двохетапний Change Control (Stage 1: Peer-1 + перевірки post-check; Stage 2: Peer-2 + перевірки) з умовами переривання й відкату.',
          'Перегляньте поведінку `/var/log/ztp.log` або змоделюйте передумови ZTP RMA (`DHCP Option 67`, переприв’язка серійника, збіг образу EOS).'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор після RMA нескінченно крутиться в циклі ZTP і не з’являється в CloudVision',
          causes: [
            'OOB DHCP-сервер видав IP без Option 67 (`bootfile-name`) з URL скрипта `bootstrap` CVP/CVaaS.',
            'Комутатор не зміг перевірити TLS-сертифікат CVP під час ZTP через відсутність NTP-часу чи блокування TCP/443.'
          ],
          resolution: [
            'Підключіться до консолі та перегляньте `bash cat /var/log/ztp.log` для точної HTTP/TLS/DHCP-помилки.',
            'Налаштуйте видачу `option bootfile-name`, DNS/IP для CVP та NTP у DHCP або відкрийте доступ на фаєрволі для нової DHCP-адреси RMA-вузла.'
          ]
        },
        {
          symptom: 'Change Control у CloudVision зупиняється з помилкою після застосування конфігу на `LEAF-01`',
          causes: [
            'Автоматичний post-check зафіксував, що `show mlag` досі у `reload-delay` або очікуваний BGP-сусід не повернувся в `Estab` за відведений час — тож Stage 2 (`LEAF-02`) заблоковано.'
          ],
          resolution: [
            'Перевірте журнали збійного Stage у Change Control (`show mlag detail`, `show bgp evpn summary` на `LEAF-01`).',
            'Усуньте причину або виконайте CVP Change Control Rollback на `LEAF-01`, поки `LEAF-02` продовжує обслуговувати 100% продуктивного трафіку.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли CloudVision позначає лиф як `Config Out of Sync` (дрейф), чому не можна сліпо натискати Push/Sync без перегляду diff?',
          a: 'Коротка відповідь: сліпий пуш цільової конфігурації зітре будь-який легітимний екстрений хотфікс, внесений по CLI під час попередньої аварії — і здатен повторно спричинити збій.\n\nПравильний порядок: відкрийте CVP Compliance Diff. Якщо зміна в CLI була помилковою — усуньте її через Change Control; якщо це був правильний інцидентний фікс (наприклад, корекція MTU чи опису), спершу **узгодьте (reconcile)** його назад у Studios/AVD Git.',
          difficulty: 'Principal'
        },
        {
          q: 'Як структурувати Change Control у CloudVision для оновлення пари MLAG так, щоб збій одного вузла не поклав усю стійку?',
          a: 'Коротка відповідь: рознесіть `LEAF-01` і `LEAF-02` у окремі послідовні Stages, розділені автоматичними перевірками здоров’я MLAG/BGP і за потреби ручним гейтом підтвердження.\n\nЧому: ніколи не запускайте оновлення обох пірів MLAG в одному паралельному Stage. Stage 1 оновлює `LEAF-01`, чекає `reload-delay`, перевіряє `show mlag` = `Active` та повне відновлення BGP/EVPN, і ЛИШЕ тоді допускає старт Stage 2 (`LEAF-02`).',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'CloudVision Change Control, obsługa dryfu zgodności i wymiana ZTP RMA',
      designBrief: 'Orkiestruj wieloetapowe CloudVision Change Controls z bramkami pre/post, wykrywaj i naprawiaj poza-pasmowy dryf CLI oraz luki zgodności PSIRT CVE, a także realizuj zautomatyzowaną wymianę sprzętu przez ZTP RMA.',
      overview: 'Dryf konfiguracji — gdy inżynierowie zmieniają CLI bezpośrednio podczas awarii i zapominają zaktualizować źródło prawdy — stopniowo niszczy determinizm fabryki. CloudVision stale porównuje bieżący **stan Sysdb** z **zaprojektowaną intencją** (oraz regułami oprogramowania i CVE), natychmiast sygnalizuje dryf, pakuje poprawki w audytowane **Change Controls** z automatycznymi migawkami i pozwala na **wymianę sprzętu ZTP RMA** bez konfiguracji konsolowej.',
      keyConcepts: [
        {
          term: 'Ciągła kontrola zgodności konfiguracji, oprogramowania i PSIRT CVE',
          detail: 'CloudVision nieprzerwanie ocenia przesyłaną wersję EOS, model sprzętowy i aktywne funkcje każdego urządzenia pod kątem biuletynów bezpieczeństwa Arista (CVE / Field Notices) i wzorca konfiguracji — alarmując od razu po wykryciu niezgodności (`Config Out of Sync` lub `Bug/CVE Exposed`).'
        },
        {
          term: 'Naprawa dryfu: uzgodnienie (Reconcile) vs nadpisanie (Overwrite)',
          detail: 'Gdy pojawi się dryf CLI, bezrefleksyjne wypchnięcie wzorcowej konfiguracji z CloudVision **nadpisze** awaryjną poprawkę CLI (ryzykując powrót wcześniejszej awarii!). ZAWSZE najpierw przeanalizuj diff w CVP: wykonaj **Reconcile** (wciągnij słuszną poprawkę do Studios/AVD/Configlet) ALBO **Revert/Remediate** (wypchnij intencję, usuwając nieautoryzowane wpisy).'
        },
        {
          term: 'Wieloetapowe Change Controls i automatyczne bramki Pre/Post',
          detail: 'Change Control dzieli zadania na sekwencyjne oraz równoległe **Etapy (Stages)** (np. Stage 1: aktualizacja/wypchnięcie `LEAF-01` -> automatyczny post-check MLAG `Active` i BGP `Estab` -> bramka akceptacji -> Stage 2: `LEAF-02`). Niepowodzenie dowolnego etapu zatrzymuje cały proces przed dotknięciem zapasowego węzła!'
        },
        {
          term: 'Wymiana sprzętu przez Zero-Touch Provisioning (ZTP) RMA',
          detail: 'Przy awarii sprzętowej zamontuj fabrycznie nowy przełącznik RMA (brak startup-config -> bootuje bezpośrednio w ZTP!), wskaż w OOB DHCP opcję 67 (`http://<cvp>/ztp/bootstrap`) + opcję 43/DNS na CVP i podmień numer seryjny/MAC w Inventory/Studios. CVP sam zaktualizuje EOS do docelowej wersji i wgra dokładną konfigurację poprzednika!'
        }
      ],
      architectureDetails: [
        'Sekwencja bootowania ZTP i pułapka VRF: fabryczne przełączniki EOS uruchamiają ZTP zarówno na portach frontowych, jak i na `Management1` w `default` VRF, dopóki nie powstanie startup-config! Zapewnij na serwerze DHCP OOB opcję 67 (`bootstrap` URL) wraz z osiągalnym DNS/NTP w VLAN OOB; po zapisaniu `startup-config` (w tym z `vrf MGMT`) ZTP wyłącza się na stałe.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie uruchamiaj masowej operacji „Sync All Out-of-Sync Devices” bez przeglądu każdego diffu — jeśli wcześniejszy dyżurny dodał przez SSH awaryjny ACL lub trasę statyczną, automatyczna synchronizacja natychmiast ją skasuje! Nigdy też nie umieszczaj obu węzłów `MLAG` w jednym **równoległym** etapie restartu Change Control.',
        'Deterministyczna procedura wycofania: każdy Change Control w CloudVision automatycznie zapisuje migawkę NetDB sprzed zmiany. Jeśli weryfikacja pozmianowa zawiedzie, kliknij **Rollback** w widoku Change Control, generując automatyczne cofnięcie — a przy błędach ZTP RMA odłącz wadliwy port od DHCP/ZTP i sprawdź `/var/log/ztp.log` przez konsolę szeregową.'
      ],
      expected: 'Simulated evidence: podczas wymiany RMA plik `ztp.log` rejestruje pobranie dzierżawy DHCP na `Management1`, pomyślne pobranie CVP `bootstrap` i docelowego `EOS64-4.33.1F.swi`, rejestrację TerminAttr oraz zakończenie Change Control z pustym `show running-config diffs` (`0` niezapisanych linii).',
      labExercise: {
        title: 'Symulacja uzgadniania dryfu i etapowy runbook MLAG Change Control',
        objectives: [
          'Rozróżnić sytuacje wymagające Reconcile vs Overwrite przy wykryciu dryfu konfiguracji.',
          'Zaprojektować dwuetapowy plan Change Control z deterministycznymi bramkami pre/post.'
        ],
        steps: [
          'Wprowadź poza-pasmową zmianę CLI (`interface Et10 -> description EMERGENCY-HOTFIX-PORT`) na przełączniku testowym i porównaj `show running-config` z migawką wzorcową.',
          'Przygotuj dwuetapowy plan Change Control (Stage 1: Peer-1 + bramki post-check; Stage 2: Peer-2 + bramki) z kryteriami przerwania i wycofania.',
          'Przeanalizuj zachowanie `/var/log/ztp.log` lub zasymuluj wymagania wstępne ZTP RMA (`DHCP Option 67`, podmiana numeru seryjnego, zgodność wersji EOS).'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik zamienny RMA zapętla się w procesie ZTP i nie rejestruje się w CloudVision',
          causes: [
            'Serwer DHCP OOB przydzielił IP bez Option 67 (`bootfile-name`) wskazującej adres `bootstrap` CVP/CVaaS.',
            'Przełącznik nie mógł zweryfikować certyfikatu TLS serwera CVP w trakcie ZTP z powodu braku czasu NTP lub blokady TCP/443.'
          ],
          resolution: [
            'Podłącz konsolę szeregową i sprawdź `bash cat /var/log/ztp.log`, odczytując konkretny błąd HTTP/TLS/DHCP.',
            'Upewnij się, że DHCP dostarcza `option bootfile-name`, DNS/IP dla CVP oraz czas NTP, albo sprawdź czy zapora nie zablokowała adresu nowego urządzenia RMA.'
          ]
        },
        {
          symptom: 'Change Control w CloudVision zatrzymuje się z błędem etapu po wdrożeniu konfiguracji na `LEAF-01`',
          causes: [
            'Automatyczny post-check wykrył, że `show mlag` wciąż odlicza `reload-delay` albo oczekiwany sąsiad BGP nie wrócił do `Estab` w założonym limicie czasu — blokując start Stage 2 (`LEAF-02`).'
          ],
          resolution: [
            'Sprawdź logi nieudanego etapu w CVP Change Control (`show mlag detail`, `show bgp evpn summary` na `LEAF-01`).',
            'Usuń przyczynę źródłową albo wywołaj CVP Change Control Rollback na `LEAF-01`, podczas gdy `LEAF-02` nadal obsługuje 100% ruchu produkcyjnego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdy CloudVision oznacza liść statusem `Config Out of Sync` (dryf), dlaczego nigdy nie wolno w ciemno klikać Push/Sync bez sprawdzenia diffu?',
          a: 'Krótka odpowiedź: ślepe wypchnięcie wzorcowej konfiguracji nadpisze każdą zasadną poprawkę awaryjną wprowadzoną bezpośrednio w CLI podczas wcześniejszego incydentu — potencjalnie wywołując jego powrót.\n\nPoprawny proces: najpierw otwórz CVP Compliance Diff. Jeśli wpis CLI był błędem — przywróć wzorzec przez Change Control; jeśli była to słuszna naprawa (np. korekta opisu lub MTU), najpierw **uzgodnij (reconcile)** ją z powrotem do Studios/AVD w Git.',
          difficulty: 'Principal'
        },
        {
          q: 'Jak zorganizować CloudVision Change Control do aktualizacji pary MLAG, aby awaria jednego przełącznika nie odcięła całej szafy?',
          a: 'Krótka odpowiedź: umieść `LEAF-01` i `LEAF-02` w osobnych, następujących po sobie etapach (Stages), rozdzielonych automatycznymi testami zdrowia MLAG/BGP i ewentualną bramką ręcznej akceptacji.\n\nDlaczego: nigdy nie wykonuj aktualizacji obu partnerów MLAG w jednym równoległym etapie. Stage 1 aktualizuje `LEAF-01`, odczekuje `reload-delay`, potwierdza `show mlag` = `Active` oraz pełną odbudowę BGP/EVPN i DOPIERO wtedy dopuszcza start Stage 2 (`LEAF-02`).',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 21: arista-cvp-apis-automation
  // =========================================================================
  regTopic(
    'arista-cvp-apis-automation',
    {
      title: 'API CloudVision: gRPC Resource APIs, REST Gateway та автоматизація аудиту із синтетичними фікстурами',
      designBrief: 'Автоматизуйте аудит відповідності CloudVision Inventory, створення Workspace та запуск Change Control через сучасні Protobuf gRPC Resource APIs і HTTPS REST Gateway із використанням обмежених Service Accounts.',
      overview: 'Сучасний CloudVision (`2024+` / `CVaaS`) надає строго типізовані, описані у Protobuf **gRPC Resource APIs** (`arista.inventory.v1`, `arista.workspace.v1`, `arista.changecontrol.v1`, `arista.tag.v2`) через нативний gRPC (`port 443`/`8443`) і вбудований HTTPS **REST API Gateway** (`/api/resources/...`), поступово виводячи з ужитку застарілі `/cvpservice/`. Застосування **Service Accounts** з обмеженими RBAC-токенами дозволяє CI/CD-скриптам на Python безпечно перевіряти відповідність і керувати Workspaces без скрапінгу CLI.',
      keyConcepts: [
        {
          term: 'gRPC Resource APIs проти застарілого `/cvpservice/` REST (`cvprac`)',
          detail: 'Старі кінцеві точки `/cvpservice/` працювали із сирими Configlets та legacy-задачами й витісняються в сучасних процесах Studios/Workspaces. Сучасні **Resource APIs** дотримуються єдиного шаблону `GetOne` / `GetAll` / `Set` / `Subscribe` у пакетах `arista.workspace.v1`, `arista.changecontrol.v1`, `arista.inventory.v1` та `arista.configstatus.v1`.'
        },
        {
          term: 'REST-over-HTTPS Gateway (`/api/resources/...`) зі стандартною бібліотекою Python',
          detail: 'Кожен protobuf-метод CloudVision Resource API напряму відображається на JSON-ендпоінти HTTPS REST під `/api/resources/<package>/<version>/<Service>` — що дозволяє CI/CD-раннерам та скриптам аудиту опитувати інвентар і Change Control за стандартними bearer-токенами (`Authorization: Bearer <TOKEN>`).'
        },
        {
          term: 'Service Accounts, принцип найменших привілеїв RBAC та ротація токенів',
          detail: 'Ніколи не зашивайте паролі живих адміністраторів або безстрокові токени в пайплайни! Створюйте окремі **Service Accounts** у CVP (`ci-ro-auditor` лише для читання проти `avd-deployer` із доступом до Workspace), тримайте перевірку TLS-сертифікатів увімкненою та ротуйте токени через сховище секретів CI.'
        },
        {
          term: 'Ідемпотентний життєвий цикл Workspace -> Build -> Submit -> Change Control',
          detail: 'Програмні зміни проходять чіткі переходи станів: 1) створення/вибір `WorkspaceConfig` (`workspace_id`); 2) зміна вхідних даних Studio або тегів; 3) запит `START_BUILD` та опитування статусу (`BUILD_STATE_SUCCESS`); 4) запит `SUBMIT` для створення `ChangeControl`; 5) схвалення й запуск Change Control.'
        }
      ],
      architectureDetails: [
        'Потоковий `Subscribe` проти REST-опитування: тоді як HTTPS `/api/resources/.../all` підходить для регулярного аудиту та CI/CD-конвеєрів, нативний gRPC `Subscribe` миттєво транслює події зміни стану (реєстрацію нового пристрою чи переходи стадій Change Control) без повторного опитування.',
        'Передумови та попередження про операційні ризики: ніколи не надавайте скрипту аудиту глобальну роль `cvp-admin` і не вмикайте автосхвалення (`Approve` + `Start`) Change Control у CI/CD, якщо звіт Build Validation (`Workspace`) не показав НУЛЬ помилок і НУЛЬ непередбачених видалень конфігурації! У продакшені завжди перевіряйте TLS-сертифікати.',
        'Детермінована процедура відкату: позначайте кожен автоматизований Workspace і Change Control хешем коміту Git (`CHG-<sha>`). При збої післядеплойних тестів запустіть відкат `ChangeControlConfig` через Resource API (або інтерфейс CVP) та негайно відкличте скомпрометовані токени Service Account.'
      ],
      expected: 'Simulated evidence: парсинг синтетичного потоку NDJSON Resource API точно позначає `DC1-LEAF-02` за `eos_drift:4.32.2F!=4.33.1F` та `telemetry_inactive`, підтверджуючи 100% відповідність `DC1-LEAF-01` для передачі алертів у Slack/Jira або блокування гейту pre-check.',
      labExercise: {
        title: 'Розробка автономного парсера аудиту й дрейфу з NDJSON-фікстури CloudVision',
        objectives: [
          'Розібрати синтетичні NDJSON-записи пристроїв і статусів із CloudVision Resource API за допомогою stdlib Python.',
          'Сформувати структурований звіт порушень відповідності для блокування умовного Change Control.'
        ],
        steps: [
          'Запустіть наданий автономний скрипт на стандартному Python (`python3`) локально і переконайтеся, що JSON-вивід коректно фіксує дрейф `DC1-LEAF-02`.',
          'Розширте синтетичний NDJSON-фікстур полем `configCompliance` (`CONFIG_SYNC_OUT_OF_SYNC`) і відфільтруйте пристрої, що потребують Change Control.',
          'Задокументуйте точні шляхи REST API Gateway (`/api/resources/inventory/v1/...`, `/api/resources/workspace/v1/...`) та мінімальні права RBAC для Service Account.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'HTTPS REST-запит до `/api/resources/inventory/v1/Device/all` завершується `401 Unauthorized` або `403 Permission Denied`',
          causes: [
            'Термін дії токена Service Account вичерпано, токен відкликано або пропущено заголовок `Authorization: Bearer <TOKEN>`.',
            'Роль Service Account не має права Read на ресурси `Inventory` / `Workspace`.'
          ],
          resolution: [
            'Перевірте статус Service Account та прив’язану роль RBAC у CloudVision Settings -> Access Control -> Service Accounts.',
            'Випустіть новий токен через менеджер секретів і спершу перевірте безпечний read-only GET-запит.'
          ]
        },
        {
          symptom: 'Парсер JSON кидає `json.JSONDecodeError: Extra data` при читанні відповідей CloudVision `/all` Resource API',
          causes: [
            'Кінцеві точки CloudVision REST Resource `/all` повертають **NDJSON** (потокові об’єкти JSON, по одному на рядок), а не єдиний зовнішній масив `[...]`!'
          ],
          resolution: [
            'Розбирайте відповідь порядково (`for line in resp.splitlines(): json.loads(line)`), як показано в Python-фікстурі, замість виклику `json.loads()` на всьому тілі відповіді.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому прямий виклик `json.loads()` до відповіді CloudVision Resource API `/all` викликає `JSONDecodeError`, і як правильно його парсити?',
          a: 'Коротка відповідь: REST-ендпоінти `/all` у CloudVision Resource API віддають **NDJSON (Newline-Delimited JSON)** — по одному повному JSON-об’єкту на рядок замість одного масиву.\n\nРеалізація: розбийте тіло відповіді за переведенням рядка (`splitlines()`) і розбирайте кожен непорожній рядок окремо (`json.loads(line)`), що забезпечує ефективну потокову обробку тисяч комутаторів із мінімумом пам’яті.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим сучасні gRPC Resource APIs у CloudVision безпечніші для автоматизації порівняно зі старими ендпоінтами Configlet `/cvpservice/`?',
          a: 'Коротка відповідь: Resource APIs використовують строго типізовані схеми Protobuf з ізоляцією Workspace, етапами валідації Build та воротами затвердження Change Control замість прямої зміни сирих текстових блоків Configlet.\n\nАспект безпеки: у поєднанні з Service Accounts із найменшими привілеями скрипти чітко відокремлюють аудит лише для читання від обмеженого створення Workspace.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'API CloudVision: gRPC Resource APIs, REST Gateway i automatyzacja audytu na syntetycznych danych',
      designBrief: 'Automatyzuj audyty zgodności CloudVision Inventory, tworzenie Workspace oraz realizację Change Control za pomocą nowoczesnych gRPC Resource APIs w Protobuf i bramy HTTPS REST Gateway z kontami Service Accounts.',
      overview: 'Nowoczesny CloudVision (`2024+` / `CVaaS`) udostępnia silnie typowane, modelowane w Protobuf **gRPC Resource APIs** (`arista.inventory.v1`, `arista.workspace.v1`, `arista.changecontrol.v1`, `arista.tag.v2`) zarówno przez natywny gRPC (`port 443`/`8443`), jak i wbudowaną bramę HTTPS **REST API Gateway** (`/api/resources/...`), wycofując starsze punkty końcowe `/cvpservice/`. Wykorzystanie **Service Accounts** z ograniczonymi rolami RBAC pozwala potokom Python CI/CD bezpiecznie sprawdzać zgodność i sterować Workspace bez parsowania CLI.',
      keyConcepts: [
        {
          term: 'gRPC Resource APIs vs starsze REST `/cvpservice/` (`cvprac`)',
          detail: 'Starsze API `/cvpservice/` operowały na surowych Configletach i przestarzałych zadaniach provisioningowych, ustępując w nowoczesnych procesach Studios/Workspaces. Nowoczesne **Resource APIs** stosują spójny wzorzec `GetOne` / `GetAll` / `Set` / `Subscribe` w przestrzeniach `arista.workspace.v1`, `arista.changecontrol.v1`, `arista.inventory.v1` i `arista.configstatus.v1`.'
        },
        {
          term: 'Brama REST-over-HTTPS (`/api/resources/...`) w standardowej bibliotece Pythona',
          detail: 'Każda metoda protobuf CloudVision Resource API odwzorowuje się bezpośrednio na punkt końcowy HTTPS REST JSON pod `/api/resources/<package>/<version>/<Service>` — dzięki czemu runnery CI/CD lub skrypty audytowe mogą odpytywać inwentarz i statusy Change Control zwykłymi tokenami bearer (`Authorization: Bearer <TOKEN>`).'
        },
        {
          term: 'Service Accounts, zasada najmniejszych uprawnień RBAC i rotacja tokenów',
          detail: 'Nigdy nie umieszczaj haseł administratorów ani bezterminowych tokenów w potokach automatyzacji! Twórz dedykowane **Service Accounts** w CVP (`ci-ro-auditor` tylko do odczytu vs `avd-deployer` ograniczony do Workspace), utrzymuj włączoną weryfikację certyfikatu TLS i rotuj tokeny przez sejf sekretów CI.'
        },
        {
          term: 'Idempotentny cykl życia Workspace -> Build -> Submit -> Change Control',
          detail: 'Programowe wdrożenia przechodzą przez ścisłą maszynę stanów: 1) utworzenie/użycie `WorkspaceConfig` (`workspace_id`); 2) zmiana danych Studio lub tagów; 3) wywołanie `START_BUILD` i oczekiwanie na status (`BUILD_STATE_SUCCESS`); 4) żądanie `SUBMIT` tworzące `ChangeControl`; 5) zatwierdzenie i wykonanie Change Control.'
        }
      ],
      architectureDetails: [
        'Strumieniowe `Subscribe` vs odpytywanie REST: podczas gdy HTTPS `/api/resources/.../all` sprawdza się w cyklicznych audytach i potokach CI/CD, natywny gRPC `Subscribe` przesyła zdarzenia zmian stanu na bieżąco (np. dołączenie urządzenia lub przejścia etapów Change Control) bez powtarzalnego odpytywania.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie nadawaj skryptowi audytowemu globalnych uprawnień `cvp-admin` ani nie włączaj automatycznego zatwierdzania (`Approve` + `Start`) Change Control z CI/CD, jeśli walidacja `Workspace` nie zakończyła się z ZEREM błędów i ZEREM niezamierzonych usunięć linii konfiguracji! Produkcyjnie zawsze utrzymuj weryfikację TLS.',
        'Deterministyczna procedura wycofania: oznaczaj każdy automatyczny Workspace i Change Control hashem commita Git (`CHG-<sha>`). Gdy walidacja po wdrożeniu zawiedzie, wywołaj wycofanie `ChangeControlConfig` przez Resource API (lub GUI CVP) i natychmiast unieważnij podejrzane tokeny Service Account.'
      ],
      expected: 'Simulated evidence: parsowanie syntetycznego strumienia NDJSON Resource API jednoznacznie oznacza `DC1-LEAF-02` jako `eos_drift:4.32.2F!=4.33.1F` i `telemetry_inactive`, przy 100% zgodności `DC1-LEAF-01` — gotowe do alertów Slack/Jira lub bramkowania wdrożenia.',
      labExercise: {
        title: 'Budowa parsera audytu zgodności i dryfu offline na danych NDJSON z CloudVision',
        objectives: [
          'Przeparsować syntetyczne rekordy NDJSON urządzeń i statusów z CloudVision Resource API przy użyciu stdlib Python.',
          'Wygenerować ustrukturyzowaną listę niezgodności blokującą symulowany Change Control.'
        ],
        steps: [
          'Uruchom dostarczony skrypt offline w standardowym Pythonie (`python3`) lokalnie i potwierdź wykrycie dryfu `DC1-LEAF-02` w wyjściu JSON.',
          'Rozszerz syntetyczny ładunek NDJSON o pole `configCompliance` (`CONFIG_SYNC_OUT_OF_SYNC`) i przefiltruj przełączniki wymagające Change Control.',
          'Udokumentuj dokładne ścieżki bramy REST API (`/api/resources/inventory/v1/...`, `/api/resources/workspace/v1/...`) oraz minimalne zakresy uprawnień RBAC dla Service Account.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wywołanie HTTPS REST do `/api/resources/inventory/v1/Device/all` kończy się kodem `401 Unauthorized` lub `403 Permission Denied`',
          causes: [
            'Token Service Account wygasł, został cofnięty albo pominięto nagłówek `Authorization: Bearer <TOKEN>`.',
            'Rola konta Service Account nie posiada prawa odczytu na zasobach `Inventory` / `Workspace`.'
          ],
          resolution: [
            'Sprawdź status Service Account oraz przypisaną rolę RBAC w CloudVision Settings -> Access Control -> Service Accounts.',
            'Wygeneruj świeży token w menedżerze sekretów i sprawdź najpierw bezpieczne zapytanie GET tylko do odczytu.'
          ]
        },
        {
          symptom: 'Parser JSON zgłasza `json.JSONDecodeError: Extra data` przy odczycie odpowiedzi `/all` z CloudVision Resource API',
          causes: [
            'Punkty końcowe `/all` w CloudVision REST Resource zwracają **NDJSON** (strumień osobnych obiektów JSON rozdzielonych nową linią), a nie pojedynczą tablicę `[...]`!'
          ],
          resolution: [
            'Parsuj odpowiedź linia po linii (`for line in resp.splitlines(): json.loads(line)`), tak jak w dostarczonym przykładzie Pythona, zamiast wywoływać `json.loads()` na całej treści naraz.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego bezpośrednie wywołanie `json.loads()` na odpowiedzi z CloudVision Resource API `/all` kończy się błędem `JSONDecodeError` i jak to obsłużyć?',
          a: 'Krótka odpowiedź: punkty końcowe `/all` w CloudVision Resource API przesyłają **NDJSON (Newline-Delimited JSON)** — jeden pełny obiekt JSON w każdej linii — zamiast jednej wielkiej tablicy JSON.\n\nImplementacja: podziel ciało odpowiedzi na linie (`splitlines()`) i sparsuj każdą niepustą linię osobno (`json.loads(line)`), uzyskując oszczędne pamięciowo strumieniowanie dla tysięcy przełączników.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego nowoczesne gRPC Resource APIs w CloudVision są bezpieczniejsze dla automatyzacji niż starsze punkty Configlet `/cvpservice/`?',
          a: 'Krótka odpowiedź: Resource APIs używają silnie typowanych schematów Protobuf z izolacją Workspace, etapem walidacji Build oraz bramkami akceptacji Change Control zamiast bezpośredniej modyfikacji surowego tekstu Configletów.\n\nBezpieczeństwo: w połączeniu z kontami Service Accounts o najmniejszych uprawnieniach skrypty mogą ściśle rozdzielić audyt tylko do odczytu od ograniczonego zgłaszania Workspace.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 22: arista-avd-pyavd-structured-data
  // =========================================================================
  regTopic(
    'arista-avd-pyavd-structured-data',
    {
      title: 'Arista AVD та PyAVD: YAML group_vars, structured_config і конвеєр валідації',
      designBrief: 'Декларативно моделюйте повноцінні мультитенантні фабрики EVPN-VXLAN у групових змінних Arista AVD group_vars та Python-конвеєрах PyAVD — перетворюючи високорівневий намір на детерміновані structured_config й артефакти EOS CLI.',
      overview: '**Arista Validated Designs (AVD)** (колекція Ansible `arista.avd` та чиста Python-бібліотека **`pyavd`**) є галузевим стандартом Infrastructure-as-Code для Arista EOS. Замість написання тисяч крихких рядків Jinja2 під кожен комутатор окремо, архітектори описують **намір фабрики одноразово** (`group_vars/` YAML із пулами спайнів/лифів, парами MLAG, аплінками та `network_services` VLAN/VRF), а двохетапний компілятор AVD детерміновано генерує валідований **`structured_config`**, **конфіги EOS** та **актуальну документацію**.',
      keyConcepts: [
        {
          term: 'Двошарова компіляція AVD (`eos_designs` -> `eos_cli_config_gen`)',
          detail: '**Етап 1 (`eos_designs`)** поглинає абстрактний YAML фабрики (`FABRIC.yml`, `SPINES.yml`, `L3_LEAVES.yml`, `TENANTS.yml`), автоматично виділяє `/31` P2P-лінки чи лінки RFC 5549, IP Loopback0/Loopback1, BGP ASN, MLAG `Vlan4094` і RD/RT у попристроєвий **`structured_config`** YAML. **Етап 2 (`eos_cli_config_gen`)** валідує `structured_config` за JSON-схемами та рендерить чистий EOS CLI і Markdown-документацію.'
        },
        {
          term: 'PyAVD (чиста Python-бібліотека `pyavd`)',
          detail: '`pyavd` надає той самий рушій компіляції, валідації та рендерингу AVD напряму в Python без накладних витрат Ansible! Мережеві API, плагіни NetBox/Nautobot або CI-скрипти викликають `validate_inputs()`, `get_avd_facts()`, `get_device_structured_config()` і `get_device_config()` за мілісекунди.'
        },
        {
          term: 'Сувора валідація схем та механізми розширення `eos_cli_config_gen`',
          detail: 'AVD 5.x жорстко перевіряє кожен ключ YAML за типізованими схемами (миттєво ловлячи одруківки кшталт `vrf_id` замість `vrf_vni`!). Для рідкісного кастомного EOS CLI, ще не змодельованого в `eos_designs`, розширення `custom_structured_configuration_*` або `raw_eos_cli` чисто вбудовують винятки.'
        },
        {
          term: 'Автоматична документація фабрики та матриці кабелювання',
          detail: 'Кожен запуск AVD автоматично оновлює Markdown-паспорт кожного комутатора і зведені таблиці фабрики в CSV/Markdown (`Point-to-Point Links`, `VTEP/Loopback Allocations`, `VNI/VRF Matrix`) — утримуючи документацію в 100% синхронізації з продакшн-конфігами.'
        }
      ],
      architectureDetails: [
        'Безпека детермінованого обчислення IP та ASN: оскільки `eos_designs` вираховує Loopback0, Loopback1 та IP-адреси P2P-аплінків послідовно з цілочисельних індексів `id` (`id: 1, 2, 3...` на вузлах!), НІКОЛИ не переставляйте і не змінюйте `id` існуючого комутатора в продакшн YAML — це миттєво перенумерує всі його Loopback і лінки underlay!',
        'Передумови та попередження про операційні ризики: завжди комітьте згенеровані `intended/configs/*.cfg` і `intended/structured_configs/*.yml` у Git та перевіряйте `git diff` у КОЖНОМУ PR перед деплоєм через CloudVision чи eAPI. При оновленні мажорної версії AVD (наприклад, 4.x -> 5.x) проганяйте валідацію на окремій гілці й звіряйте `intended/configs/` на відсутність зайвих змін CLI.',
        'Детермінована процедура відкату: оскільки кожен артефакт фабрики (`group_vars/`, `intended/configs/`, `documentation/`) версіонується в Git, відкат помилкового орендаря чи BGP-політики зводиться до миттєвого `git revert <commit>`, прогону CI та деплою через CloudVision Workspace — без жодного ручного втручання на комутаторах.'
      ],
      expected: 'Simulated evidence: компіляція `L3_LEAVES.yml` + `TENANTS.yml` через `eos_designs` детерміновано формує `10.255.0.1/32` (`LEAF-01` Lo0), `10.255.0.2/32` (`LEAF-02` Lo0), спільний `10.255.1.1/32` (`Loopback1` Anycast VTEP), конфігурацію MLAG `Vlan4094` + `Vlan4093`, `VNI 10100` (`10000 + 100`) і `VRF TENANT-PROD` (`L3VNI 50001`) симетрично на обох лифах.',
      labExercise: {
        title: 'Побудова декларативної моделі AVD `group_vars` і трасування формування structured_config',
        objectives: [
          'Створити мінімальну топологію AVD 5.x із `SPINES.yml`, `L3_LEAVES.yml` і `TENANTS.yml`.',
          'Простежити точне виведення `Loopback0`, `Loopback1`, `Vlan4094`, `L2VNI` та `L3VNI` із `id` та `mac_vrf_vni_base`.'
        ],
        steps: [
          'Опишіть 2 Spine (`id: 1, 2`, ASN `65100`) та 2 MLAG Leaf (`id: 1, 2`, ASN `65101`) із непересічними пулами loopback/P2P RFC1918.',
          'Вирахуйте вручну (або за допомогою PyAVD у локальному Python-середовищі) точні IP-адреси й VNI для `LEAF-01` і `LEAF-02`.',
          'Додайте другий VRF `TENANT-DEV` (`vrf_vni: 50002`) з VLAN `200` і перевірте ізоляцію в `git diff`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зміна `id` із `3` на `1` для наявного лифа змушує `git diff` перенумерувати `Loopback0`, `Loopback1` та всі P2P IP до спайнів',
          causes: [
            'AVD алгоритмічно розраховує зміщення IP із цілого `id` вузла (`pool_base + id`). Зміна `id` автоматично змінює кожен похідний IP!'
          ],
          resolution: [
            'НІКОЛИ не змінюйте `id` розгорнутих у продакшені комутаторів. Вважайте `id` незмінним індексом IPAM (або жорстко фіксуйте `loopback_ipv4_address` / `vtep_loopback_ipv4_address` при міграції brownfield).'
          ]
        },
        {
          symptom: 'AVD `eos_cli_config_gen` падає на схемній валідації з `SchemaError: Unexpected key` після додавання нової функції',
          causes: [
            'Суворий валідатор схем AVD 5.x відхилив непередбачений ключ або застарілий синтаксис змінних AVD 3.x/4.x.'
          ],
          resolution: [
            'Звіртеся з актуальною документацією схеми AVD 5.0 (`avd.arista.com/5.0/docs`), оновіть застарілі ключі або передайте нестандартні CLI-рядки чисто через `eos_cli` / `custom_structured_configuration_*`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Arista AVD розбиває компіляцію на два кроки (`eos_designs` і `eos_cli_config_gen`) замість рендерингу EOS CLI напряму з `group_vars`?',
          a: 'Коротка відповідь: відокремлення абстракції фабрики (`eos_designs`) від попристроєвого рендерингу (`eos_cli_config_gen`) забезпечує чисті перевизначення для brownfield, інтеграцію з іншими інструментами (PyAVD, ANTA, NetBox) та сувору перевірку схем.\n\nДеталі: `eos_designs` розраховує зв’язки топології (аплінки, MLAG, VNI, RD/RT) у нормалізований `structured_config` YAML; `eos_cli_config_gen` валідує цю модель і детерміновано генерує EOS CLI, Markdown-доки та вхідні дані для ANTA.',
          difficulty: 'Principal'
        },
        {
          q: 'Яка катастрофічна помилка станеться, якщо інженер перенумерує значення `id:` всередині `L3_LEAVES.yml` під час прибирання в стійці?',
          a: 'Коротка відповідь: `eos_designs` вираховує `Loopback0`, `Loopback1`, адреси MLAG-пірингу та P2P-підмережі аплінків безпосередньо з `id:` — зміна `id` тихо переадресовує весь комутатор і рве живі сесії BGP/VXLAN.\n\nЗапобігання: завжди перевіряйте `git diff intended/configs/` у CI/CD перед деплоєм і фіксуйте незмінні `id` у Git/NetBox.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Arista AVD i PyAVD: YAML group_vars, structured_config i potok walidacji',
      designBrief: 'Modeluj deklaratywnie pełne wielodzierżawcze fabryki EVPN-VXLAN za pomocą Arista AVD group_vars oraz potoków PyAVD w Pythonie — przekształcając intencję w deterministyczny structured_config i artefakty EOS CLI.',
      overview: '**Arista Validated Designs (AVD)** (kolekcja Ansible `arista.avd` oraz czysta biblioteka Pythona **`pyavd`**) to branżowy standard Infrastructure-as-Code dla Arista EOS. Zamiast pisać tysiące kruchych szablonów Jinja2 per przełącznik, architekci definiują **intencję sieci raz** (`group_vars/` YAML z pulami spine/leaf, parami MLAG, uplinkami i usługami `network_services` VLAN/VRF), a dwuetapowy kompilator AVD deterministycznie generuje zwalidowany **`structured_config`**, **konfiguracje EOS** i **aktualną dokumentację**.',
      keyConcepts: [
        {
          term: 'Dwuwarstwowa kompilacja AVD (`eos_designs` -> `eos_cli_config_gen`)',
          detail: '**Etap 1 (`eos_designs`)** przetwarza abstrakcyjny YAML fabryki (`FABRIC.yml`, `SPINES.yml`, `L3_LEAVES.yml`, `TENANTS.yml`), automatycznie przydziela łącza `/31` P2P lub RFC 5549, adresy Loopback0/Loopback1, numery BGP ASN, MLAG `Vlan4094` oraz RD/RT do plików **`structured_config`** YAML dla każdego urządzenia. **Etap 2 (`eos_cli_config_gen`)** waliduje `structured_config` ze schematami JSON i renderuje czysty EOS CLI oraz dokumentację Markdown.'
        },
        {
          term: 'PyAVD (czysta biblioteka Pythona `pyavd`)',
          detail: '`pyavd` udostępnia ten sam silnik kompilacji, walidacji i renderowania AVD bezpośrednio w Pythonie bez narzutu środowiska Ansible! Sieciowe API, wtyczki NetBox/Nautobot czy skrypty CI wywołują `validate_inputs()`, `get_avd_facts()`, `get_device_structured_config()` oraz `get_device_config()` w milisekundach.'
        },
        {
          term: 'Ścisła walidacja schematów i furtki rozszerzeń `eos_cli_config_gen`',
          detail: 'AVD 5.x rygorystycznie sprawdza każdy klucz YAML względem typowanych schematów (od razu wyłapując literówki typu `vrf_id` zamiast `vrf_vni`!). Dla rzadkich komend EOS CLI nieujętych jeszcze w `eos_designs`, mechanizmy `custom_structured_configuration_*` lub `raw_eos_cli` wstrzykują własne fragmenty bez psucia aktualizacji.'
        },
        {
          term: 'Automatyczna dokumentacja fabryki i macierze okablowania',
          detail: 'Każde uruchomienie AVD automatycznie generuje dokumentację Markdown dla każdego przełącznika oraz zbiorcze tabele okablowania CSV/Markdown (`Point-to-Point Links`, `VTEP/Loopback Allocations`, `VNI/VRF Matrix`), utrzymując pełną zgodność dokumentacji z produkcją.'
        }
      ],
      architectureDetails: [
        'Bezpieczeństwo deterministycznego wyliczania IP i ASN: ponieważ `eos_designs` wylicza adresy Loopback0, Loopback1 i P2P sekwencyjnie z całkowitych indeksów `id` (`id: 1, 2, 3...` na węzłach!), NIGDY nie zmieniaj kolejności ani wartości `id` istniejących przełączników w produkcyjnym YAML — natychmiast przenumeruje to ich Loopbacki oraz łącza underlay!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: zawsze zapisuj wygenerowane `intended/configs/*.cfg` oraz `intended/structured_configs/*.yml` w Git i przeglądaj `git diff` w KAŻDYM PR przed wdrożeniem przez CloudVision czy eAPI. Przy podnoszeniu głównej wersji AVD (np. 4.x -> 5.x) uruchom walidację na osobnej gałęzi i porównaj `intended/configs/` pod kątem braku niechcianych zmian CLI.',
        'Deterministyczna procedura wycofania: ponieważ każdy artefakt fabryki (`group_vars/`, `intended/configs/`, `documentation/`) jest wersjonowany w Git, cofnięcie błędnego dzierżawcy lub polityki BGP sprowadza się do `git revert <commit>`, przejścia walidacji CI i wdrożenia przez CloudVision Workspace — bez ręcznego logowania na urządzenia.'
      ],
      expected: 'Simulated evidence: kompilacja `L3_LEAVES.yml` + `TENANTS.yml` w `eos_designs` deterministycznie generuje `10.255.0.1/32` (`LEAF-01` Lo0), `10.255.0.2/32` (`LEAF-02` Lo0), współdzielony `10.255.1.1/32` (`Loopback1` Anycast VTEP), konfigurację MLAG `Vlan4094` + `Vlan4093`, `VNI 10100` (`10000 + 100`) i `VRF TENANT-PROD` (`L3VNI 50001`) symetrycznie na obu liściach.',
      labExercise: {
        title: 'Projekt deklaratywnego modelu AVD `group_vars` i śledzenie wyprowadzenia structured_config',
        objectives: [
          'Napisać minimalną topologię AVD 5.x w plikach `SPINES.yml`, `L3_LEAVES.yml` i `TENANTS.yml`.',
          'Prześledzić dokładne wyprowadzanie `Loopback0`, `Loopback1`, `Vlan4094`, `L2VNI` oraz `L3VNI` z pól `id` i `mac_vrf_vni_base`.'
        ],
        steps: [
          'Zdefiniuj 2 przełączniki Spine (`id: 1, 2`, ASN `65100`) oraz 2 liście MLAG (`id: 1, 2`, ASN `65101`) z rozłącznymi pulami loopback/P2P RFC1918.',
          'Wylicz ręcznie (lub przy użyciu PyAVD w lokalnym Pythonie) dokładne adresy IP i VNI przypisane do `LEAF-01` i `LEAF-02`.',
          'Dodaj drugi VRF `TENANT-DEV` (`vrf_vni: 50002`) z VLAN `200` i zweryfikuj izolację w `git diff`.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zmiana `id` z `3` na `1` na istniejącym liściu powoduje, że `git diff` przenumerowuje `Loopback0`, `Loopback1` i wszystkie adresy P2P do Spine',
          causes: [
            'AVD oblicza przesunięcia adresów IP algorytmicznie z liczby całkowitej `id` węzła (`pool_base + id`). Edycja `id` zmienia każdy adres pochodny!'
          ],
          resolution: [
            'NIGDY nie zmieniaj `id` wdrożonych przełączników produkcyjnych. Traktuj `id` jako niezmienny indeks IPAM (albo przypnij na sztywno `loopback_ipv4_address` / `vtep_loopback_ipv4_address` przy migracji brownfield).'
          ]
        },
        {
          symptom: 'AVD `eos_cli_config_gen` zwraca błąd walidacji schematu `SchemaError: Unexpected key` po dodaniu własnej funkcji',
          causes: [
            'Ścisły walidator schematów AVD 5.x odrzucił nieznany klucz albo starszą składnię zmiennych z AVD 3.x/4.x.'
          ],
          resolution: [
            'Sprawdź dokumentację schematu AVD 5.0 (`avd.arista.com/5.0/docs`), zaktualizuj przestarzałe zmienne lub przekaż niestandardowe bloki czysto przez `eos_cli` / `custom_structured_configuration_*`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Arista AVD rozdziela kompilację na `eos_designs` i `eos_cli_config_gen` zamiast renderować EOS CLI bezpośrednio z `group_vars`?',
          a: 'Krótka odpowiedź: rozdzielenie abstrakcji fabryki (`eos_designs`) od walidowanego renderowania per urządzenie (`eos_cli_config_gen`) ułatwia nadpisywanie brownfield, integrację z innymi narzędziami (PyAVD, ANTA, NetBox) oraz rygorystyczną kontrolę schematów.\n\nSzczegóły: `eos_designs` wylicza relacje topologii (uplinki, MLAG, VNI, RD/RT) do znormalizowanego `structured_config` YAML; `eos_cli_config_gen` waliduje ten model i deterministycznie generuje EOS CLI, dokumentację Markdown i dane wejściowe ANTA.',
          difficulty: 'Principal'
        },
        {
          q: 'Jaki katastrofalny błąd wystąpi, jeśli inżynier przenumeruje wartości `id:` wewnątrz `L3_LEAVES.yml` podczas porządkowania szaf?',
          a: 'Krótka odpowiedź: `eos_designs` wyprowadza `Loopback0`, `Loopback1`, adresy peerów MLAG i podsieci P2P wprost z `id:` — zmiana `id` po cichu zmienia adresację całego przełącznika i zrywa żywe sesje BGP/VXLAN.\n\nZapobieganie: zawsze analizuj `git diff intended/configs/` w CI/CD przed wdrożeniem oraz blokuj niezmienne `id` w Git/NetBox.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  // =========================================================================
  // TOPIC 23: arista-jinja2-anta-gitops-pipeline
  // =========================================================================
  regTopic(
    'arista-jinja2-anta-gitops-pipeline',
    {
      title: 'Шаблони Jinja2 для EOS, автоматизоване тестування Arista ANTA та ворота GitOps CI/CD',
      designBrief: 'Пишіть детерміновані шаблони Jinja2 для EOS, складайте декларативні YAML-каталоги перевірок Arista ANTA для NRFU й післязмінної верифікації та впроваджуйте автоматичні гейти валідації в конвеєри GitOps CI/CD.',
      overview: 'Генерація конфігурацій — лише половина автоматизації мережі; доведення того, що кожен BGP-сусід, пара MLAG, оптична лінія і VXLAN VTEP реально відповідають проєктному наміру до й після змін, запобігає тихим регресіям. **ANTA (Arista Network Test Automation)** замінює самописний парсинг `show`-команд швидким асинхронним набором тестів на Python, інтегрованим у AVD 5.x (`eos_validate_state` із `use_anta: true`) та GitOps CI/CD.',
      keyConcepts: [
        {
          term: 'Детерміновані шаблони Jinja2 для EOS (нульовий дрейф пробілів і порядку)',
          detail: 'Чи то при розширенні кастомних шаблонів AVD, чи при окремих Jinja2-шаблонах EOS завжди застосовуйте `| sort`, `trim_blocks`, `lstrip_blocks`, явні значення за замовчуванням (`| default(...)`) та канонічне форматування EOS (відступ 3 пробіли, явні `!`), щоб `git diff` та CloudVision не засмічувалися пробільним шумом.'
        },
        {
          term: 'Каталоги тестування Arista ANTA (`anta.tests.*`)',
          detail: 'ANTA перевіряє живі комутатори асинхронно поверх eAPI HTTPS за декларативними YAML-каталогами в модулях `anta.tests.bgp` (`VerifyBGPSpecificPeers`, `VerifyBGPEVPNCount`), `anta.tests.mlag` (`VerifyMlagStatus`, `VerifyMlagConfigSanity`), `anta.tests.vxlan` (`VerifyVxlanConfigSanity`, `VerifyVxlanVtep`), `anta.tests.interfaces` (`VerifyInterfacesStatus`, `VerifyInterfaceErrors`) та `anta.tests.system` (`VerifyNTP`, `VerifyCoredump`).'
        },
        {
          term: 'Динамічна генерація тестів в AVD `eos_validate_state` (`use_anta: true`)',
          detail: 'Починаючи з AVD 5.0 роль `eos_validate_state` типово працює на базі ANTA — читаючи `structured_config` кожного пристрою напряму, щоб автоматично згенерувати релевантні тести (пропускаючи MLAG на спайнах, але перевіряючи кожного заданого EVPN-піра та SVI) й сформувати звіти Markdown/CSV.'
        },
        {
          term: 'Чотири гейти конвеєра GitOps (Lint -> Build -> Digital Twin ANTA -> Prod ANTA)',
          detail: 'Gate 1: лінтер YAML/Jinja2 і валідація схем AVD; Gate 2: збірка PyAVD/AVD + перевірка `git diff`, що `intended/configs` оновлені; Gate 3: підняття цифрового двійника Containerlab `cEOS-lab` + прогін ANTA в CI; Gate 4: розгортання CloudVision Workspace + живий post-check ANTA перед закриттям тикета.'
        }
      ],
      architectureDetails: [
        'Робота з очікуваними винятками в ANTA (`filters` / `tags`): у великій фабриці окремий запасний порт може навмисно бути `admin down`, а `cEOS-lab` не має фізичних оптичних DOM-датчиків. Використовуйте теги інвентарю ANTA та точкові фільтри замість вимкнення всього набору `anta.tests.interfaces`!',
        'Передумови та попередження про операційні ризики: ніколи не пуште зміни з CI/CD у `main` -> продакшн без обов’язкового peer-review від людини та збереженого артефакту відкату, і не запускайте ANTA з незахищеного ноутбука з відкритими паролями EOS — зберігайте сервісні облікові дані eAPI у захищеному сховищі CI поверх TLS.',
        'Детермінована процедура відкату: якщо Gate 4 (живий post-check ANTA) провалюється на канарейковому лифі (`VerifyBGPEVPNCount` чи `VerifyMlagConfigSanity` = `failure`), автоматично блокуйте наступні стадії Change Control, запускайте CloudVision Change Control Rollback (або `git revert` + деплой попереднього тега) і повторюйте ANTA до 100% `success`.'
      ],
      expected: 'Simulated evidence: `anta nrfu` асинхронно виконує 28 перевірок eAPI по `LEAF-01..04` і `SPINE-01..02` за <4 секунди, формуючи чистий звіт `SUCCESS: 28/28` у Markdown/CSV (`VerifyMlagConfigSanity: success`, `VerifyVxlanConfigSanity: success`, `VerifyInterfaceErrors: success`) для прикріплення до Change Control.',
      labExercise: {
        title: 'Розробка детермінованого блока Jinja2 і каталогу перевірок ANTA NRFU',
        objectives: [
          'Написати детермінований шаблон Jinja2 для prefix-list/route-map без дрейфу порядку словників.',
          'Описати 10 виробничих інваріантів у каталозі `anta_catalog.yml`.'
        ],
        steps: [
          'Створіть фрагмент Jinja2 із `| dictsort` та перевірте, що подвійний рендеринг дає побайтово ідентичний результат.',
          'Сформуйте `anta_catalog.yml`, що охоплює `VerifyNTP`, `VerifyMlagStatus`, `VerifyMlagConfigSanity`, `VerifyBGPPeerCount`, `VerifyVxlanConfigSanity` і `VerifyInterfaceErrors`.',
          'Визначте чіткі правила fail-fast у CI/CD (які збої ANTA зупиняють Stage 2 Change Control та активують автоматичний відкат).'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Перевірка `intended/configs/` у CI/CD падає з `Uncommitted changes detected`, хоча інженер коректно оновив `group_vars/`',
          causes: [
            'Інженер оновив `group_vars/TENANTS.yml` і зробив push без повторного запуску збірки AVD (`eos_designs` + `eos_cli_config_gen`), АБО шаблон Jinja2 ітерував несортований словник Python (`dict` без `| dictsort`).'
          ],
          resolution: [
            'Запровадьте `| dictsort` / `| sort` у всіх шаблонах Jinja2 і додайте pre-commit / CI-перевірку чистоти `git status --porcelain intended/`.'
          ]
        },
        {
          symptom: '`anta nrfu` провалює `VerifyInterfaceErrors` на старому некритичному порту або падає з SSL-помилкою в лабораторії',
          causes: [
            'Самопідписаний eAPI-сертифікат у лабораторному `cEOS-lab` без відповідного TLS trust/опції, або некерований порт мав історичні CRC-лічильники до зміни.'
          ],
          resolution: [
            'У продакшені розгортайте валідні сертифікати внутрішнього CA у `management api http-commands`; звіряйте JSON-різницю ANTA до та після зміни, відокремлюючи старі зауваження від регресій.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Arista ANTA (`anta nrfu`) перевершує власні Ansible `assert` або regex-перевірки CLI після зміни у фабриці?',
          a: 'Коротка відповідь: ANTA виконує типізовані асинхронні Python-перевірки безпосередньо над структурованим JSON із eAPI на базі підтримуваної бібліотеки тестів — усуваючи крихкий regex-парсинг і працюючи у 10 разів швидше на великих парках.\n\nІнтеграція: разом з AVD 5.x (`eos_validate_state`) ANTA сама виводить точні очікування щодо кількості пірів, SVI та VTEP прямо зі `structured_config` без дублювання даних.',
          difficulty: 'Principal'
        },
        {
          q: 'Які чотири гейти CI/CD мають стояти в безпечному конвеєрі Arista GitOps перед потраплянням автоматизованої зміни в CloudVision?',
          a: 'Коротка відповідь: 1) перевірка синтаксису YAML/Jinja2 + схем AVD; 2) детермінована збірка + огляд `git diff`; 3) підняття цифрового двійника Containerlab `cEOS-lab` + проходження ANTA; 4) peer-review + поетапний CloudVision Change Control із живим післязмінним гейтом ANTA.\n\nРезультат: помилкові EVPN RT, зламані route-map або синтаксичні збої відловлюються на етапах 1–3 задовго до реального заліза.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Szablony Jinja2 dla EOS, automatyczne testy Arista ANTA i bramki GitOps CI/CD',
      designBrief: 'Twórz deterministyczne szablony Jinja2 dla EOS, pisz deklaratywne katalogi testów YAML Arista ANTA do weryfikacji NRFU i pozmianowej oraz wdrażaj automatyczne bramki walidacyjne w potokach GitOps CI/CD.',
      overview: 'Generowanie konfiguracji to zaledwie połowa automatyzacji sieci — udowodnienie, że każdy sąsiad BGP, para MLAG, łącze optyczne oraz VXLAN VTEP faktycznie spełniają założenia przed i po zmianie, chroni przed cichymi regresjami. **ANTA (Arista Network Test Automation)** zastępuje doraźne parsowanie komend `show` szybkim asynchronicznym zestawem testów w Pythonie, zintegrowanym z AVD 5.x (`eos_validate_state` z `use_anta: true`) i GitOps CI/CD.',
      keyConcepts: [
        {
          term: 'Deterministyczne szablony Jinja2 dla EOS (zero dryfu białych znaków i kolejności)',
          detail: 'Zarówno przy rozbudowie własnych szablonów AVD, jak i samodzielnych szablonach Jinja2 dla EOS zawsze stosuj `| sort`, `trim_blocks`, `lstrip_blocks`, jawne wartości domyślne (`| default(...)`) i kanoniczne formatowanie EOS (wcięcie 3 spacje, jawne `!`), aby `git diff` oraz CloudVision nie zaśmiecały się pustymi różnicami.'
        },
        {
          term: 'Katalogi testowe Arista ANTA (`anta.tests.*`)',
          detail: 'ANTA asynchronicznie waliduje żywe przełączniki przez eAPI HTTPS za pomocą deklaratywnych katalogów YAML w modułach takich jak `anta.tests.bgp` (`VerifyBGPSpecificPeers`, `VerifyBGPEVPNCount`), `anta.tests.mlag` (`VerifyMlagStatus`, `VerifyMlagConfigSanity`), `anta.tests.vxlan` (`VerifyVxlanConfigSanity`, `VerifyVxlanVtep`), `anta.tests.interfaces` (`VerifyInterfacesStatus`, `VerifyInterfaceErrors`) i `anta.tests.system` (`VerifyNTP`, `VerifyCoredump`).'
        },
        {
          term: 'Dynamiczne generowanie testów w AVD `eos_validate_state` (`use_anta: true`)',
          detail: 'Od wersji AVD 5.0 rola `eos_validate_state` domyślnie korzysta z ANTA — czytając `structured_config` każdego przełącznika i automatycznie generując dopasowane testy (pomijając testy MLAG na Spine, sprawdzając wszystkich sąsiadów EVPN i SVI) oraz eksportując raporty Markdown/CSV.'
        },
        {
          term: 'Cztery bramki potoku GitOps (Lint -> Build -> Digital Twin ANTA -> Prod ANTA)',
          detail: 'Bramka 1: linter YAML/Jinja2 i walidacja schematu AVD; Bramka 2: kompilacja PyAVD/AVD + test `git diff` sprawdzający aktualność `intended/configs`; Bramka 3: uruchomienie cyfrowego bliźniaka Containerlab `cEOS-lab` + ANTA w CI; Bramka 4: wdrożenie CloudVision Workspace + żywy post-check ANTA przed zamknięciem zgłoszenia.'
        }
      ],
      architectureDetails: [
        'Obsługa oczekiwanych wyjątków w ANTA (`filters` / `tags`): w dużej fabryce pojedynczy zapasowy port może celowo być `admin down`, a `cEOS-lab` nie posiada fizycznych sensorów optycznych DOM. Używaj tagów inwentarza ANTA oraz selektywnych filtrów zamiast wyłączania całego zestawu `anta.tests.interfaces`!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj automatycznie z CI/CD gałęzi `main` na produkcję bez recenzji drugiego inżyniera i niezmiennego artefaktu wycofania, ani nie odpalaj ANTA z niezabezpieczonego laptopa z jawnymi hasłami EOS — przechowuj poświadczenia eAPI w sejfie CI po TLS.',
        'Deterministyczna procedura wycofania: jeśli Bramka 4 (żywy post-check ANTA) zawiedzie na dowolnym liściu kanarkowym (`VerifyBGPEVPNCount` lub `VerifyMlagConfigSanity` = `failure`), natychmiast zatrzymaj kolejne etapy Change Control, wywołaj CloudVision Change Control Rollback (lub `git revert` + wdrożenie poprzedniego tagu) i ponów ANTA do 100% `success`.'
      ],
      expected: 'Simulated evidence: `anta nrfu` wykonuje 28 asynchronicznych testów eAPI na `LEAF-01..04` i `SPINE-01..02` w <4 sekundy, generując czysty raport `SUCCESS: 28/28` Markdown/CSV (`VerifyMlagConfigSanity: success`, `VerifyVxlanConfigSanity: success`, `VerifyInterfaceErrors: success`) gotowy do załączenia do Change Control.',
      labExercise: {
        title: 'Przygotowanie deterministycznego szablonu Jinja2 i katalogu testów ANTA NRFU',
        objectives: [
          'Napisać deterministyczny szablon Jinja2 dla prefix-list/route-map odporny na losową kolejność słowników.',
          'Przełożyć 10 produkcyjnych inwariantów operacyjnych na katalog `anta_catalog.yml`.'
        ],
        steps: [
          'Stwórz wycinek Jinja2 z użyciem `| dictsort` i upewnij się, że dwukrotne renderowanie daje wynik identyczny co do bajta.',
          'Zbuduj `anta_catalog.yml` obejmujący `VerifyNTP`, `VerifyMlagStatus`, `VerifyMlagConfigSanity`, `VerifyBGPPeerCount`, `VerifyVxlanConfigSanity` i `VerifyInterfaceErrors`.',
          'Zdefiniuj ścisłe reguły fail-fast dla potoku CI/CD (które błędy ANTA blokują Stage 2 Change Control i wyzwalają automatyczny rollback).'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kontrola `intended/configs/` w CI/CD zgłasza `Uncommitted changes detected`, mimo że inżynier poprawnie edytował `group_vars/`',
          causes: [
            'Inżynier zmodyfikował `group_vars/TENANTS.yml` i wysłał zmianę bez ponownego wygenerowania AVD (`eos_designs` + `eos_cli_config_gen`), ALBO szablon Jinja2 iterował po nieposortowanym słowniku Pythona (`dict` bez `| dictsort`).'
          ],
          resolution: [
            'Wymuś `| dictsort` / `| sort` we wszystkich szablonach Jinja2 i dodaj krok pre-commit / CI sprawdzający czystość `git status --porcelain intended/`.'
          ]
        },
        {
          symptom: '`anta nrfu` zgłasza błąd `VerifyInterfaceErrors` na starym nieużywanym porcie lub błąd SSL w laboratorium',
          causes: [
            'Samopodpisany certyfikat eAPI na `cEOS-lab` bez zaufania TLS/flagi wyłączającej weryfikację w labie lub niezarządzany port z dawnymi licznikami CRC sprzed zmiany.'
          ],
          resolution: [
            'Produkcyjnie wdrażaj ważne certyfikaty wewnętrznego CA na `management api http-commands`; porównuj różnice JSON ANTA sprzed i po zmianie, oddzielając stare ostrzeżenia od regresji.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Arista ANTA (`anta nrfu`) przewyższa własne zadania Ansible `assert` lub parsowanie regex CLI po zmianie w fabryce?',
          a: 'Krótka odpowiedź: ANTA uruchamia typowane, asynchroniczne asercje w Pythonie bezpośrednio na ustrukturyzowanym JSON-ie z eAPI w oparciu o wspólne biblioteki testów — eliminując kruche wyrażenia regularne i działając 10x szybciej na dużych flotach.\n\nIntegracja: w parze z AVD 5.x (`eos_validate_state`) ANTA sama wylicza oczekiwaną liczbę sąsiadów, SVI i VTEP wprost ze `structured_config` bez duplikacji danych testowych.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie cztery bramki CI/CD powinny znaleźć się w bezpiecznym potoku Arista GitOps, zanim zautomatyzowana zmiana trafi do CloudVision?',
          a: 'Krótka odpowiedź: 1) składnia YAML/Jinja2 + walidacja schematów AVD; 2) deterministyczna kompilacja + przegląd `git diff`; 3) cyfrowy bliźniak Containerlab `cEOS-lab` + zaliczenie ANTA; 4) recenzja zmian + etapowany CloudVision Change Control z żywą bramką ANTA po wdrożeniu.\n\nEfekt: błędne EVPN RT, zepsute route-mapy czy regresje składni odpadają w bramkach 1–3 na długo przed sprzętem produkcyjnym.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  regTopic(
    'arista-containerlab-ceos-testing',
    {
      title: 'Цифровий двійник Containerlab і cEOS-lab: дизайн топології, обмеження та ін’єкція збоїв',
      designBrief: 'Будуйте легкі відтворювані цифрові двійники leaf-spine за допомогою Containerlab і ліцензованих контейнерів cEOS-lab — враховуючи межі точності control plane відносно ASIC silicon та автоматизуючи ін’єкцію збоїв.',
      overview: '**Containerlab** у парі з Arista **cEOS-lab** дає змогу підняти повну фабрику EVPN-VXLAN із 2 Spine, 4 Leaf та хостами Alpine Linux на одній Linux VM або CI-раннері менш ніж за 60 секунд. На відміну від важких KVM VM `vEOS-lab` (~4 GB RAM на вузол), `cEOS-lab` запускає нативні процеси EOS (`Sysdb`, `Bgp`, `Mlag`, `eAPI`, `TerminAttr`) у Linux-контейнерах (~512 MB–1 GB RAM на вузол) — роблячи передрелізне тестування ANTA практичним на кожному Git Pull Request.',
      keyConcepts: [
        {
          term: 'Вимога ліцензованого образу `cEOS-lab` та імпорт',
          detail: '`cEOS-lab` (`cEOS64-lab-4.33.1F.tar.xz`) є пропрієтарним ПЗ Arista, що потребує зареєстрованого акаунта Arista Support Portal. Після легального завантаження імпортуйте його в Docker (`docker import cEOS64-lab-4.33.1F.tar.xz ceos:4.33.1F`); Containerlab автоматично налаштовує `EOS_PLATFORM=ceoslab`, монтування Sysdb та відображення інтерфейсів `veth`.'
        },
        {
          term: 'Точність Control Plane проти обмежень апаратного ASIC',
          detail: '`cEOS-lab` виконує РЕАЛЬНІ бінарні процеси EOS (`Bgp`, `Ospf`, `Mlag`, `Rib`, `Cli`, `Httpd` eAPI, `TerminAttr` gNMI), достовірно перевіряючи EVPN Type-1..5, RFC 5549 unnumbered, VARP, MLAG, Config Sessions і AVD/ANTA. Однак програмний форвардинг (`Linux` / `EosSdk`) НЕ здатний емулювати ліміти TCAM merchant-silicon ASIC, затримки cut-through, черги мікросплесків LANZ, апаратні буфери RoCEv2 PFC/ECN або оптику 400G RS-FEC.'
        },
        {
          term: 'Топологія Containerlab (`*.clab.yml`) та емуляція хостів',
          detail: 'Описуйте вузли `kind: arista_ceos` для Spine/Leaf, `startup-config:` прямо на згенеровані AVD `intended/configs/<host>.cfg` та легкі контейнери `alpine` / `ghcr.io/srl-labs/network-multitool` із LACP `teamd`/`bonding` для перевірки реального dual-homed failover MLAG/ESI-LAG.'
        },
        {
          term: 'Автоматизована ін’єкція збоїв (`containerlab` / `tc netem` / eAPI)',
          detail: 'Вносьте реалістичні збої програмно без фізичних кабелів: `docker exec clab-dc-spine1 ip link set eth1 down` (обрив лінку), `tc qdisc add dev eth1 root netem delay 50ms loss 1%` (brownout/стрес BFD) або graceful BGP shutdown перед фінальною перевіркою збіжності через ANTA.'
        }
      ],
      architectureDetails: [
        'Калібрування BFD і таймерів у `cEOS-lab`: оскільки `cEOS-lab` виконує BFD у Linux user-space без апаратного розвантаження ASIC, агресивні таймери `50ms x 3` під навантаженням CI CPU можуть давати хибні флапи! У перевизначеннях Containerlab `.clab.yml` задавайте лабораторні таймери BFD (`300ms x 3`), а стрес-тести апаратних таймерів BFD виконуйте на фізичному стенді.',
        'Передумови та застереження щодо операційних ризиків: ніколи не розгортайте образи або конфігурації `cEOS-lab` у продакшен-мережі, не розповсюджуйте публічно пропрієтарні архіви `cEOS-lab` і не додавайте їх у Git-репозиторії, а також не вважайте, що успішний прогін `cEOS-lab` перевіряє місткість ASIC TCAM (`show hardware capacity`) чи налаштування RoCEv2 PFC/ECN на фізичних 7050X/7060X/7280R3.',
        'Детерміноване очищення та скидання лабораторії: завжди чисто видаляйте тестові топології (`containerlab destroy -t fabric.clab.yml --cleanup`), щоб залишкові Docker bridges, пари `veth` та старі файли `startup-config` не забруднювали наступні прогони CI.'
      ],
      cliTitles: [
        'Топологія Containerlab 2-Spine / 2-MLAG-Leaf + Linux-хости (`dc_twin.clab.yml`)',
        'Життєвий цикл Containerlab, ін’єкція збоїв і чисте згортання стенда'
      ],
      expected: 'Simulated evidence: `containerlab deploy` піднімає всі 4 контейнери `cEOS-lab` із згенерованими AVD файлами `startup-config` за ~45 секунд; відключення `leaf1:eth1` викликає чисте зняття BGP на `spine2` (`eth2`), а `anta nrfu` підтверджує MLAG `Active` і нульовий blackhole EVPN.',
      labExercise: {
        title: 'Дизайн цифрового двійника і матриця ін’єкції збоїв для Containerlab `cEOS-lab`',
        objectives: [
          'Скласти файл `.clab.yml`, що прив’язує згенеровані AVD конфіги до вузлів `ceos:4.33.1F`.',
          'Визначити відтворювану матрицю ін’єкції збоїв (обрив аплінку, відмова Peer-Link, втрата Spine), підтверджену через ANTA.'
        ],
        steps: [
          'Опишіть `dc_twin.clab.yml` для 2 Spines + 2 MLAG Leaves + 2 тестових хостів Alpine (із приміткою про ліцензовану вимогу образу Arista `cEOS-lab`).',
          'Узгодьте іменування `Ethernet1/1` vs `cEOS` `eth1` через `IntfMapping.json` або відповідний лабораторний профіль AVD.',
          'Задокументуйте точні команди ін’єкції збоїв (`ip link down`, `tc netem`) та очікувані pass/fail асерти `anta nrfu` для кожного сценарію.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Контейнер `cEOS-lab` не стартує або скаржиться на назви інтерфейсів (`Et1` проти `eth1`) із продакшен-конфігів AVD',
          causes: [
            'Продуктивне залізо використовує нотацію `Ethernet1/1` (`7060X` / `7280R3`) або breakout `Ethernet49/1`, тоді як `cEOS` за замовчуванням відображає `eth1` -> `Ethernet1`, якщо не задано карту інтерфейсів EOS (`ceos-config` / `intf-mapping`).'
          ],
          resolution: [
            'Використовуйте файл мапінгу інтерфейсів Containerlab (`IntfMapping.json`) або апаратні профілі AVD для `ceos_lab`, щоб `Ethernet1/1` чисто відповідав Linux `eth1` у цифровому двійнику.'
          ]
        },
        {
          symptom: 'MLAG peer-link (`eth49-50`) не збирає LACP або не працює BGP unnumbered у `cEOS-lab`',
          causes: [
            'Linux bridge/veth хоста відкидав slow-protocol multicast кадри LACP/LLDP (`01:80:c2:00:00:02`) або всередині sysctl Docker-контейнера було вимкнено `ipv6`.'
          ],
          resolution: [
            'Використовуйте прямі point-to-point `veth` зв’язки Containerlab (а не проміжний Linux bridge без `group_fwd_mask`) і перевіряйте `sysctl net.ipv6.conf.all.disable_ipv6=0` на Docker-хості.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які продакшен-ризики цифровий двійник Containerlab `cEOS-lab` здатний надійно виявити до впровадження, а які ОБОВ’ЯЗКОВО потрібно перевіряти на фізичному обладнанні?',
          a: 'Коротка відповідь: `cEOS-lab` відловлює 100% помилок control plane, синтаксису, AVD YAML, політик BGP/EVPN, узгодженості MLAG та логіки eAPI/ANTA, але НЕ може перевірити межі апаратного ASIC чи фізику проводу.\n\nНе перевіряється у cEOS: вичерпання TCAM/FlexRoute (`show hardware capacity`), cut-through затримки, пороги мікросплесків LANZ, налаштування апаратних буферів RoCEv2 PFC/ECN та оптичний бюджет RS-FEC / DOM на 400G/800G.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `cEOS-lab` дозволяє протестувати повну 12-комутаторну топологію EVPN-VXLAN на одному CI-раннері там, де KVM VM `vEOS-lab` вичерпали б RAM?',
          a: 'Коротка відповідь: `cEOS-lab` ділить ядро Linux хоста й запускає лише user-space процеси EOS у легких контейнерах (~512 MB–1 GB RAM кожен), тоді як кожна VM `vEOS-lab` піднімає окремий гіпервізор і ядро (~4 GB RAM).\n\nПеревага: команди можуть розгортати ефемерні цифрові двійники у GitLab/GitHub Actions PR-пайплайнах, проганяти `anta nrfu` і згортати стенд менш ніж за 3 хвилини.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Cyfrowy bliźniak Containerlab i cEOS-lab: projekt topologii, ograniczenia i wstrzykiwanie awarii',
      designBrief: 'Buduj lekkie, powtarzalne bliźniaki cyfrowe leaf-spine przy użyciu Containerlab i licencjonowanych kontenerów cEOS-lab — rozumiejąc granice wierności control plane względem ASIC oraz automatyzując testy awarii.',
      overview: '**Containerlab** w połączeniu z Arista **cEOS-lab** pozwala uruchomić kompletną fabrykę EVPN-VXLAN z 2 Spine, 4 Leaf i hostami Alpine Linux na jednej maszynie Linux lub runnerze CI poniżej 60 sekund. W przeciwieństwie do ciężkich maszyn KVM `vEOS-lab` (~4 GB RAM na węzeł), `cEOS-lab` uruchamia natywne procesy EOS (`Sysdb`, `Bgp`, `Mlag`, `eAPI`, `TerminAttr`) w kontenerach Linux (~512 MB–1 GB RAM), czyniąc walidację ANTA praktyczną przy każdym Git Pull Request.',
      keyConcepts: [
        {
          term: 'Wymóg licencjonowanego obrazu `cEOS-lab` i import',
          detail: '`cEOS-lab` (`cEOS64-lab-4.33.1F.tar.xz`) to własnościowe oprogramowanie Arista wymagające zarejestrowanego konta w Arista Support Portal. Po legalnym pobraniu zaimportuj je do Dockera (`docker import cEOS64-lab-4.33.1F.tar.xz ceos:4.33.1F`); Containerlab automatycznie wstrzykuje `EOS_PLATFORM=ceoslab`, montowania Sysdb i mapowania interfejsów `veth`.'
        },
        {
          term: 'Wierność Control Plane vs ograniczenia krzemu ASIC',
          detail: '`cEOS-lab` wykonuje RZECZYWISTE binarki control plane EOS (`Bgp`, `Ospf`, `Mlag`, `Rib`, `Cli`, `Httpd` eAPI, `TerminAttr` gNMI), wiernie testując EVPN Type-1..5, RFC 5549 unnumbered, VARP, MLAG, Config Sessions i AVD/ANTA. Natomiast programowe przekazywanie (`Linux` / `EosSdk`) NIE emuluje limitów TCAM w ASIC, opóźnień cut-through, kolejek LANZ, sprzętowych buforów RoCEv2 PFC/ECN ani optyki 400G RS-FEC.'
        },
        {
          term: 'Topologia Containerlab (`*.clab.yml`) i emulacja hostów',
          detail: 'Definiuj węzły `kind: arista_ceos` dla Spine/Leaf, wskazuj `startup-config:` wprost na wygenerowane przez AVD `intended/configs/<host>.cfg` i dodawaj lekkie kontenery `alpine` / `ghcr.io/srl-labs/network-multitool` z `teamd`/`bonding` LACP do testów realnego failoveru dual-homed MLAG/ESI-LAG.'
        },
        {
          term: 'Zautomatyzowane wstrzykiwanie awarii (`containerlab` / `tc netem` / eAPI)',
          detail: 'Wstrzykuj realistyczne usterki programowo bez fizycznych kabli: `docker exec clab-dc-spine1 ip link set eth1 down` (utrata łącza), `tc qdisc add dev eth1 root netem delay 50ms loss 1%` (brownout / stres BFD) lub kontrolowane zamykanie BGP przed weryfikacją zbieżności w ANTA.'
        }
      ],
      architectureDetails: [
        'Kalibracja BFD i timerów w `cEOS-lab`: ponieważ `cEOS-lab` uruchamia BFD w przestrzeni użytkownika Linux zamiast w ASIC, agresywne timery `50ms x 3` pod dużym obciążeniem CPU w CI mogą powodować fałszywe flapy! W nadpisaniach Containerlab `.clab.yml` stosuj złagodzone timery labowe (`300ms x 3`), a testy sprzętowych timerów BFD rezerwuj dla fizycznych laboratoriów.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj obrazów ani konfiguracji `cEOS-lab` w sieciach produkcyjnych, nie rozpowszechniaj publicznie archiwów `cEOS-lab` ani nie commituj ich do repozytoriów Git, i nigdy nie zakładaj, że czysty wynik `cEOS-lab` potwierdza pojemność sprzętowego TCAM (`show hardware capacity`) czy strojenie RoCEv2 PFC/ECN na przełącznikach 7050X/7060X/7280R3.',
        'Deterministyczne czyszczenie i reset laboratorium: zawsze czysto niszcz topologie testowe (`containerlab destroy -t fabric.clab.yml --cleanup`), aby pozostałe mostki Docker, pary `veth` i stare pliki `startup-config` nie zakłócały kolejnych uruchomień CI.'
      ],
      cliTitles: [
        'Topologia Containerlab 2-Spine / 2-MLAG-Leaf + hosty Linux (`dc_twin.clab.yml`)',
        'Cykl życia Containerlab, wstrzykiwanie usterek i czyste wyłączanie środowiska'
      ],
      expected: 'Simulated evidence: `containerlab deploy` uruchamia wszystkie 4 kontenery `cEOS-lab` z wygenerowanymi przez AVD plikami `startup-config` w ~45 sekund; wyłączenie `leaf1:eth1` powoduje czyste wycofanie BGP na `spine2` (`eth2`), a `anta nrfu` potwierdza MLAG `Active` i brak czarnej dziury EVPN.',
      labExercise: {
        title: 'Projekt cyfrowego bliźniaka i macierz wstrzykiwania usterek dla Containerlab `cEOS-lab`',
        objectives: [
          'Przygotować plik `.clab.yml` wiążący konfiguracje z AVD z węzłami `ceos:4.33.1F`.',
          'Zdefiniować powtarzalną macierz wstrzykiwania awarii (utrata uplinku, awaria Peer-Link, utrata Spine) weryfikowaną przez ANTA.'
        ],
        steps: [
          'Napisz `dc_twin.clab.yml` dla 2 Spines + 2 MLAG Leaves + 2 hostów testowych Alpine (z uwagą o wymogu licencjonowanego obrazu Arista `cEOS-lab`).',
          'Zmapuj nazewnictwo `Ethernet1/1` względem `cEOS` `eth1` przez `IntfMapping.json` lub odpowiedni profil sprzętowy AVD.',
          'Udokumentuj dokładne komendy wstrzykiwania usterek (`ip link down`, `tc netem`) oraz oczekiwane asercje pass/fail `anta nrfu` dla każdego scenariusza.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Kontener `cEOS-lab` nie uruchamia się lub zgłasza błędy nazewnictwa interfejsów (`Et1` vs `eth1`) z produkcyjnych konfiguracji AVD',
          causes: [
            'Sprzęt produkcyjny używa zapisu `Ethernet1/1` (`7060X` / `7280R3`) lub `Ethernet49/1`, podczas gdy domyślny `cEOS` mapuje `eth1` -> `Ethernet1`, jeśli nie zdefiniowano mapowania (`ceos-config` / `intf-mapping`).'
          ],
          resolution: [
            'Użyj pliku mapowania interfejsów Containerlab (`IntfMapping.json`) lub profili sprzętowych AVD dla `ceos_lab`, aby `Ethernet1/1` odpowiadał `eth1` wewnątrz cyfrowego bliźniaka.'
          ]
        },
        {
          symptom: 'MLAG peer-link (`eth49-50`) nie zestawia LACP albo BGP unnumbered nie wstaje w `cEOS-lab`',
          causes: [
            'Mostek Linux bridge/veth na hoście odrzucał ramki multicastowe protokołów wolnych LACP/LLDP (`01:80:c2:00:00:02`) albo w sysctl kontenera Docker wyłączono `ipv6`.'
          ],
          resolution: [
            'Stosuj bezpośrednie połączenia punkt-punkt `veth` w Containerlab (zamiast niekonfigurowanego mostka Linux bez `group_fwd_mask`) i sprawdź `sysctl net.ipv6.conf.all.disable_ipv6=0` na hoście Docker.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Które ryzyka produkcyjne cyfrowy bliźniak Containerlab `cEOS-lab` wychwyci niezawodnie przed wdrożeniem, a które MUSZĄ zostać sprawdzone na sprzęcie fizycznym?',
          a: 'Krótka odpowiedź: `cEOS-lab` wyłapuje 100% błędów control plane, składni, YAML w AVD, polityk BGP/EVPN, spójności MLAG i logiki eAPI/ANTA — lecz NIE waliduje limitów krzemu ASIC ani fizyki toru.\n\nPoza zasięgiem cEOS: wyczerpanie TCAM/FlexRoute (`show hardware capacity`), opóźnienia cut-through, progi buforów LANZ dla mikrowybuchów, strojenie sprzętowe RoCEv2 PFC/ECN WRED oraz marginesy optyczne 400G/800G RS-FEC/DOM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `cEOS-lab` pozwala testować pełną 12-przełącznikową topologię EVPN-VXLAN na jednym runnerze CI, na którym maszyny KVM `vEOS-lab` wyczerpałyby pamięć RAM?',
          a: 'Krótka odpowiedź: `cEOS-lab` współdzieli jądro Linux hosta i uruchamia wyłącznie procesy użytkownika EOS w lekkich kontenerach (~512 MB–1 GB RAM każdy), podczas gdy każda VM `vEOS-lab` startuje osobny hiperwizor i jądro (~4 GB RAM).\n\nKorzyść: zespoły mogą stawiać efemeryczne bliźniaki w potokach GitLab/GitHub Actions PR, wykonywać `anta nrfu` i sprzątać środowisko poniżej 3 minut.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  regTopic(
    'arista-buffer-voq-cutthrough-arch',
    {
      title: 'Буфери ASIC: спільний Cut-Through у StrataXGS проти глибоких буферів VOQ у Jericho',
      designBrief: 'Обирайте правильну родину кремнію Arista, порівнюючи комутатори StrataXGS зі спільним буфером cut-through (7050X/7060X) і платформи Broadcom StrataDNX Jericho з глибокими буферами VOQ (7280R/7500R/7800R).',
      overview: 'Arista чітко поділяє портфель комутації між двома лінійками merchant silicon Broadcom — і встановлення хибного ASIC на хибну роль призводить або до хронічних tail drops, або до невиправданих капітальних витрат. **StrataXGS (`Trident` / `Tomahawk` — 7050X3, 7060X5/X6, 7368X)** робить ставку на субмікросекундну затримку cut-through із компактним вбудованим спільним буфером (десятки — ~160 MB), тоді як **StrataDNX (`Jericho2` / `Jericho2c+` / `Jericho3-AI` — 7280R3, 7500R3, 7800R3/R4)** надає гігабайтні **глибокі буфери HBM/DRAM** та **Virtual Output Queuing (VOQ)** для поглинання невідповідностей швидкостей, сплесків WAN/DCI і storage/AI incast без блокування Head-of-Line (HoL).',
      keyConcepts: [
        {
          term: 'Спільний буфер Cut-Through у StrataXGS (7050X / 7060X)',
          detail: 'Вбудована SRAM-пам’ять пакетів (наприклад, 32 MB у 7050X3 і до 132–160+ MB у Tomahawk 4/5 7060X5/X6) динамічно розподіляється між портами через пороги доступу (alpha/динамічні пули). Режим cut-through починає передавати заголовок кадру у вихідний порт за ~400–900 наносекунд — ідеально для симетричних 100G/400G/800G Clos-рівнів та RoCEv2 з ECN/PFC.'
        },
        {
          term: 'Virtual Output Queuing (VOQ) і глибокі буфери у StrataDNX (7280R3 / 7500R3 / 7800R)',
          detail: 'Замість постановки перевантажених пакетів у чергу на вихідному порту (де один повільний порт забиває спільний буфер і спричиняє HoL-блокування), **VOQ** буферизує пакети на **ВХІДНОМУ** процесорі пакетів у віртуальних чергах за кожним портом призначення, підкріплених гігабайтами HBM/DRAM. Пакет перетинає фабрику лише коли вихідний порт видає **credit** — на 100% усуваючи HoL-блокування.'
        },
        {
          term: 'Де не витримують малі буфери: Speed Step-Down та High-BDP WAN / Storage Incast',
          detail: 'Коли 400G/100G Spine або вузли NVMe-сховищ одночасно віддають трафік у повільніші 10G/25G сервери — або через WAN/DCI канал із великим RTT (20–80ms), де TCP BDP вимагає десятків мегабайт буферизації — дрібний 32 MB буфер миттєво переповнюється, спричиняючи лавину TCP-ретрансмісій.'
        },
        {
          term: 'Масштаб маршрутів і компроміси TCAM (Jericho KBP/LEM проти Trident LPM)',
          detail: 'Платформи `R`-серії Jericho (`7280R3` / `7500R3`) підтримують 1M–2M+ маршрутів FlexRoute/LPM IPv4/IPv6 для Border Leaf, WAN-ядер і Internet Peering, тоді як комутатори `X`-серії (`7050X`/`7060X`) сфокусовані на щільній низьколатентній комутації стійок і Spine (~100K–300K маршрутів).'
        }
      ],
      architectureDetails: [
        'Чому змішування Cut-Through і Speed Step-Down фактично примушує Store-and-Forward: пакет, що заходить на 100G і виходить на 25G, фізично НЕ може передаватися у cut-through — вихідний серіалізатор у 4 рази повільніший, що змушує комутатор повністю буферизувати пакет (`store-and-forward` на зниженні швидкості). За постійних fan-in 100G->25G/10G без ECN глибокий буфер VOQ `7280R3` драматично випереджає малі буфери.',
        'Передумови та застереження щодо операційних ризиків: ніколи не ставте комутатор із малим буфером (`7050X3` 32 MB) як Internet/DCI Border Router перед 40ms WAN-каналами чи повною BGP-таблицею Інтернету (>950K маршрутів) — переповняться і буфери, і LPM-таблиці. І навпаки, не купуйте дорогі шасі з глибоким буфером там, де однорідний 400G Clos з ECN/DCQCN тримає черги майже порожніми.',
        'Детермінована процедура перевірки та відкату: перед вибором апаратної SKU або тюнінгом порогів `qos` динамічних буферів (`alpha`) зніміть базові показники `show hardware capacity`, `show qos interfaces` та `show queue-monitor length` під піковим сплеском, щоб довести, чи це короткі мікросплески, чи стійке перепідписання порту (яке жоден розмір буфера не вилікує нескінченно).'
      ],
      cliTitles: [
        'Перевірка апаратного буфера ASIC, відкидань у чергах і режиму форвардингу',
        'Безпечне налаштування Alpha-порогів і динамічного буферного пулу (StrataXGS)'
      ],
      expected: 'Simulated evidence: `show hardware capacity` на `7280R3` Border Leaf підтверджує місткість LPM `1,500,000+` із нулем скидань у черзі під час 40ms WAN BDP сплеску, тоді як `show interfaces counters queue drops` на комутаторі з малим буфером під fan-in 100G-to-10G фіксує тисячі `UQ0` tail drops.',
      comparisonTable: {
        title: 'Архітектура кремнію Arista: StrataXGS (`7050X`/`7060X`) проти StrataDNX (`7280R3`/`7500R3`/`7800R`)',
        headers: [
          'Архітектурний параметр',
          'StrataXGS (Trident / Tomahawk)',
          'StrataDNX (Jericho2 / 2c+ / 3-AI)'
        ],
        rows: [
          [
            'Типові моделі EOS',
            '7050X3 / 7050X4 / 7060X5 / 7060X6',
            '7280R3 / 7500R3 / 7800R3 / 7800R4'
          ],
          [
            'Затримка пересилання',
            'Наднизька (~400–900 нс cut-through)',
            'Store-and-forward VOQ (~2.5–5+ мкс)'
          ],
          [
            'Архітектура буферів',
            'Спільна вбудована SRAM (32 MB – 160+ MB)',
            'Зовнішня глибока пам’ять HBM/DRAM (4 GB – 32+ GB)'
          ],
          [
            'Ізоляція перевантажень',
            'Спільний пул alpha-порогів + ECN/PFC',
            'Вхідний кредитний VOQ (нульове HoL-блокування)'
          ],
          [
            'Масштаб BGP / LPM',
            'Масштаб DC Spine/Leaf (~128K–350K LPM)',
            'Масштаб Core / Border / Internet (1M–2M+ маршрутів)'
          ],
          [
            'Оптимальна роль',
            'Симетричні Clos Spine, ToR Leaf, AI Rail Leaf',
            'Border/DCI шлюзи, Storage Incast, 400G->10G Fan-In, AI Spine'
          ]
        ]
      },
      labExercise: {
        title: 'Матриця розміщення ASIC-платформ і поведінки буферів',
        objectives: [
          'Зіставити Arista StrataXGS (`7050X`/`7060X`) проти StrataDNX (`7280R3`/`7800R`) для 5 окремих ролей у ЦОД.',
          'Перевірити індикатори `show hardware capacity` і `show interfaces counters queue drops`.'
        ],
        steps: [
          'Оберіть оптимальні серії Arista для: 1) 400G Leaf-Spine EVPN; 2) Internet + Multi-Site DCI Border Leaf; 3) змішаний 100G/10G Ceph/MinIO storage leaf; 4) ультранизьколатентний trading leaf; 5) великий 800G AI Spine.',
          'Поясніть, чому зниження швидкості (100G -> 10G) ламає чистий cut-through і вимагає буферизації.',
          'Перегляньте `show interfaces counters queue drops` і `show hardware capacity` на доступному вузлі для фіксації базової телеметрії.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Кластер NVMe/iSCSI-сховища зазнає випадкових 100-кратних стрибків затримки і TCP RTO на leaf 7050X3 попри середнє завантаження лінку лише 25%',
          causes: [
            '100G вузли сховища одночасно шлють блоки кільком 25G/10G обчислювальним клієнтам, переповнюючи 32 MB спільний cut-through буфер під час 2-мілісекундних синхронних сплесків fan-in.'
          ],
          resolution: [
            'Підтвердьте сплескові tail drops через `show interfaces counters queue drops` і `show queue-monitor length`.',
            'Увімкніть ECN/DCTCP або вирівняйте швидкості NIC (усунувши speed step-down!), або переведіть стійки інтенсивного сховища на VOQ-комутатори `7280R3` із глибоким буфером.'
          ]
        },
        {
          symptom: 'Один перевантажений застарілий 10G WAN-порт погіршує стійкість до сплесків на сусідніх 100G портах комутатора зі спільним буфером',
          causes: [
            'Один повільний вихідний порт монополізував сторінки динамічного спільного буфера (надто вільний ліміт `alpha`) до скидання кадрів.'
          ],
          resolution: [
            'Затягніть почергові динамічні ліміти `alpha` (`mmu` / QoS profile), щоб повільний порт раніше скидав власний надлишок без голодування сусідніх портів, або винесіть WAN/DCI аплінки на VOQ `7280R3` Border Leaf.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Virtual Output Queuing (VOQ) на Arista 7280R3 / 7800R не дає одному повільному вихідному порту погіршити трафік у здорові порти?',
          a: 'Коротка відповідь: VOQ буферизує перевантажений трафік на **вхідному** ASIC у окремих чергах за кожним портом призначення й пропускає комірки крізь фабрику лише за кредитом вихідного порту.\n\nМеханізм: у комутаторі з вихідними чергами забитий вихідний порт A заповнює спільну пам’ять і викликає HoL-блокування чи відбирає буфер у порту B. У VOQ пакети для повільного порту A залишаються ізольованими у виділеній вхідній VOQ на гігабайтах HBM/DRAM — тоді як трафік у порт B іде на повній швидкості без перешкод.',
          difficulty: 'Architect'
        },
        {
          q: 'Чому комутатор із глибоким буфером 7280R3 може працювати ГІРШЕ за 7060X5 із малим буфером, якщо в застосунку постійне перепідписання виходу >105%, а не мікросплески?',
          a: 'Коротка відповідь: глибокі буфери чудово гасять короткі мікросплески, але за постійного перевантаження >100% лише роздувають чергову затримку (**bufferbloat**) на десятки мілісекунд замість того, щоб скинути пакет раніше і ввімкнути TCP congestion control.\n\nПравило: застосовуйте глибокі буфери для сплесків fan-in / високого BDP; стійке перевантаження усувайте більшою смугою або ECN/WRED.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Bufory ASIC: wspólny Cut-Through StrataXGS vs głębokie bufory VOQ w Jericho',
      designBrief: 'Dobieraj właściwą rodzinę układów Arista, zestawiając przełączniki StrataXGS ze wspólnym buforem cut-through (7050X/7060X) z głębokobuforowymi platformami Broadcom StrataDNX Jericho VOQ (7280R/7500R/7800R).',
      overview: 'Arista wyraźnie rozdziela swoje portfolio przełączników między dwie rodziny układów Broadcom — wstawienie niewłaściwego ASIC do danej roli kończy się przewlekłym odrzucaniem ogona kolejki albo zbędnym CAPEX. **StrataXGS (`Trident` / `Tomahawk` — 7050X3, 7060X5/X6, 7368X)** stawia na submikrosekundowe opóźnienia cut-through z kompaktowym współdzielonym buforem na układzie (dziesiątki do ~160 MB), podczas gdy **StrataDNX (`Jericho2` / `Jericho2c+` / `Jericho3-AI` — 7280R3, 7500R3, 7800R3/R4)** oferuje gigabajtowe **głębokie bufory HBM/DRAM** i **Virtual Output Queuing (VOQ)** do absorpcji różnic prędkości, wybuchów WAN/DCI oraz ruchu incast bez blokowania Head-of-Line (HoL).',
      keyConcepts: [
        {
          term: 'Współdzielony bufor Cut-Through w StrataXGS (7050X / 7060X)',
          detail: 'Wbudowana pamięć SRAM na pakiety (np. 32 MB w 7050X3 do 132–160+ MB w Tomahawk 4/5 7060X5/X6) dzielona jest dynamicznie między porty progami dostępu (alpha). Tryb cut-through rozpoczyna wysyłanie nagłówka ramki na porcie wyjściowym w ~400–900 ns — ideał dla symetrycznych warstw Clos 100G/400G/800G i RoCEv2 z ECN/PFC.'
        },
        {
          term: 'Virtual Output Queuing (VOQ) i głębokie bufory w StrataDNX (7280R3 / 7500R3 / 7800R)',
          detail: 'Zamiast kolejkowania przeciążonych pakietów na porcie wyjściowym (gdzie jeden wolny port zapycha wspólną pulę i wywołuje blokowanie HoL), **VOQ** buforuje pakiety na **WEJŚCIOWYM** procesorze pakietów w wirtualnych kolejkach przypisanych per port docelowy i podpartych gigabajtami HBM/DRAM. Komórki przekraczają matrycę dopiero po przyznaniu **credit** przez port wyjściowy — całkowicie eliminując blokowanie HoL.'
        },
        {
          term: 'Kiedy płytkie bufory zawodzą: Speed Step-Down i High-BDP WAN / Storage Incast',
          detail: 'Gdy 400G/100G Spine albo macierze NVMe wysyłają wybuchowo do wolniejszych serwerów 10G/25G — lub przez łącze WAN/DCI o wysokim RTT (20–80ms), gdzie TCP BDP wymaga dziesiątek megabajtów bufora — płytkie bufory 32 MB przepełniają się błyskawicznie, wyzwalając lawinę retransmisji TCP.'
        },
        {
          term: 'Skala tras i kompromisy TCAM (Jericho KBP/LEM vs Trident LPM)',
          detail: 'Platformy `R` oparte na Jericho (`7280R3` / `7500R3`) oferują 1M–2M+ tras FlexRoute/LPM IPv4/IPv6 dla Border Leaf, rdzeni WAN i peeringu Internet, podczas gdy przełączniki `X` (`7050X`/`7060X`) skupiają się na gęstej, niskoopóźnieniowej komutacji szaf i Spine (~100K–300K tras).'
        }
      ],
      architectureDetails: [
        'Dlaczego mieszanie Cut-Through i Speed Step-Down wymusza Store-and-Forward: pakiet wchodzący z 100G i wychodzący na 25G fizycznie NIE może zostać nadany metodą cut-through — wyjściowy serializer jest 4 razy wolniejszy, więc przełącznik i tak musi zbuforować cały pakiet (`store-and-forward` przy redukcji prędkości). Przy stałych zbieżnościach fan-in 100G->25G/10G bez ECN głębokie bufory VOQ `7280R3` znacząco wyprzedzają płytkie bufory.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie stawiaj przełącznika z płytkim buforem (`7050X3` 32 MB) jako Internet/DCI Border Router dla 40ms łączy WAN czy pełnej tablicy BGP Internet (>950K tras) — wyczerpią się zarówno bufory, jak i tablice LPM. Odwrotnie, nie przepłacaj za głębokie bufory tam, gdzie jednorodny Clos 400G z ECN/DCQCN utrzymuje puste kolejki.',
        'Deterministyczna procedura weryfikacji i wycofania: przed wyborem modeli lub dostrajaniem progów `qos` buforów (`alpha`) zbierz bazowe `show hardware capacity`, `show qos interfaces` i `show queue-monitor length` podczas szczytowego ruchu, aby odróżnić chwilowe mikrowybuchy od trwałego przekroczenia pojemności łącza.'
      ],
      cliTitles: [
        'Inspekcja sprzętowego bufora ASIC, odrzuceń kolejek i trybu przekazywania',
        'Konfiguracja bezpiecznych progów Alpha / puli dynamicznej (strojenie StrataXGS)'
      ],
      expected: 'Simulated evidence: `show hardware capacity` na `7280R3` Border Leaf potwierdza pojemność LPM `1,500,000+` z zerem odrzuceń kolejki podczas wybuchu WAN BDP 40ms, natomiast `show interfaces counters queue drops` na przełączniku z płytkim buforem pod fan-in 100G-to-10G rejestruje tysiące odrzuceń `UQ0` tail drops.',
      comparisonTable: {
        title: 'Architektura krzemu Arista: StrataXGS (`7050X`/`7060X`) vs StrataDNX (`7280R3`/`7500R3`/`7800R`)',
        headers: [
          'Parametr architektoniczny',
          'StrataXGS (Trident / Tomahawk)',
          'StrataDNX (Jericho2 / 2c+ / 3-AI)'
        ],
        rows: [
          [
            'Typowe modele EOS',
            '7050X3 / 7050X4 / 7060X5 / 7060X6',
            '7280R3 / 7500R3 / 7800R3 / 7800R4'
          ],
          [
            'Opóźnienie przekazywania',
            'Ultra-niskie (~400–900 ns cut-through)',
            'Store-and-forward VOQ (~2.5–5+ µs)'
          ],
          [
            'Architektura buforów',
            'Współdzielona SRAM na układzie (32 MB – 160+ MB)',
            'Zewnętrzny głęboki bufor HBM/DRAM (4 GB – 32+ GB)'
          ],
          [
            'Izolacja przeciążeń',
            'Wspólna pula progów alpha + ECN/PFC',
            'Wejściowy kredytowy VOQ (zero blokowania HoL)'
          ],
          [
            'Skala tras BGP / LPM',
            'Skala DC Spine/Leaf (~128K–350K LPM)',
            'Skala Core / Border / Internet (1M–2M+ tras)'
          ],
          [
            'Idealne miejsce w sieci',
            'Symetryczne Clos Spine, ToR Leaf, AI Rail Leaf',
            'Bramy Border/DCI, Storage Incast, 400G->10G Fan-In, AI Spine'
          ]
        ]
      },
      labExercise: {
        title: 'Macierz doboru układów ASIC i zachowania buforów w centrum danych',
        objectives: [
          'Dopasować platformy Arista StrataXGS (`7050X`/`7060X`) vs StrataDNX (`7280R3`/`7800R`) do 5 odrębnych ról w centrum danych.',
          'Przeanalizować wskazania `show hardware capacity` i `show interfaces counters queue drops`.'
        ],
        steps: [
          'Przypisz optymalne rodziny Arista dla: 1) fabryki 400G Leaf-Spine EVPN; 2) Border Leaf dla Internet + Multi-Site DCI; 3) mieszanego liścia storage 100G/10G Ceph/MinIO; 4) liścia tradingowego ultra-low-latency; 5) rdzenia 800G AI Spine.',
          'Wyjaśnij, dlaczego redukcja prędkości (100G -> 10G) uniemożliwia czysty cut-through i wymusza buforowanie.',
          'Zbadaj `show interfaces counters queue drops` oraz `show hardware capacity` na dostępnym węźle testowym w celu ustalenia bazowej telemetrii.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Klaster pamięci NVMe/iSCSI doświadcza losowych 100-krotnych skoków opóźnień i TCP RTO na liściu 7050X3 mimo średniego obciążenia łącza rzędu 25%',
          causes: [
            'Węzły pamięci 100G transmitujące jednocześnie do wielu klientów 25G/10G przepełniają współdzielony 32 MB bufor cut-through podczas 2-milisekundowych zsynchronizowanych wybuchów fan-in.'
          ],
          resolution: [
            'Potwierdź wybuchowe odrzucenia ogona kolejki przez `show interfaces counters queue drops` i `show queue-monitor length`.',
            'Włącz ECN/DCTCP lub wyrównaj prędkości NIC (likwidując speed step-down!), albo zastosuj głębokobuforowe liście VOQ `7280R3` dla szaf storage.'
          ]
        },
        {
          symptom: 'Jeden przeciążony starszy port WAN 10G pogarsza odporność na wybuchy sąsiednich portów 100G na przełączniku ze wspólnym buforem',
          causes: [
            'Pojedynczy wolny port wyjściowy zmonopolizował strony dynamicznej puli wspólnego bufora (zbyt łagodny limit `alpha`) przed rozpoczęciem odrzucania ramek.'
          ],
          resolution: [
            'Zaostrz per-kolejkowe limity dynamiczne `alpha` (`mmu` / profil QoS), aby wolny port wcześniej odrzucał własny nadmiar bez głodzenia sąsiednich portów, lub przenieś wolne łącza WAN/DCI na Border Leaf VOQ `7280R3`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Virtual Output Queuing (VOQ) w Arista 7280R3 / 7800R chroni ruch kierowany do zdrowych portów przed jednym wolnym portem wyjściowym?',
          a: 'Krótka odpowiedź: VOQ buforuje przeciążony ruch po stronie **wejściowej** ASIC w oddzielnych kolejkach przypisanych per port docelowy i wpuszcza komórki w matrycę dopiero po przyznaniu kredytu przez port wyjściowy.\n\nMechanizm: w architekturze z kolejkami wyjściowymi zatkany port A zapycha pamięć współdzieloną, wywołując blokowanie HoL lub kradnąc pulę portowi B. Dzięki VOQ pakiety dla wolnego portu A pozostają odizolowane w dedykowanej wejściowej kolejce VOQ na gigabajtach HBM/DRAM — a ruch do portu B płynie z pełną prędkością liniową.',
          difficulty: 'Architect'
        },
        {
          q: 'Dlaczego przełącznik z głębokim buforem 7280R3 może wypaść GORZEJ niż płytkobuforowy 7060X5, gdy aplikacja ma trwałe 105% nadsubskrypcji wyjścia zamiast mikrowybuchów?',
          a: 'Krótka odpowiedź: głębokie bufory świetnie pochłaniają chwilowe mikrowybuchy, ale przy ciągłym przeciążeniu >100% jedynie nadmuchują opóźnienia kolejek (**bufferbloat**) o dziesiątki milisekund zamiast wcześnie odrzucić pakiet i uruchomić kontrolę przeciążenia TCP.\n\nZasada: głębokie bufory stosuj przy wybuchach fan-in/BDP i redukcjach prędkości; trwałe przeciążenie lecz większą przepustowością lub sygnalizacją ECN/WRED.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  regTopic(
    'arista-microbursts-lanz-queues',
    {
      title: 'Виявлення мікросплесків і телеметрія черг Arista LANZ (Latency Analyzer)',
      designBrief: 'Виявляйте субмілісекундні мікросплески TCP incast, невидимі для 5-хвилинного SNMP/CLI-опитування, вмикаючи пороги глибини черг Arista LANZ, потокові записи перевантажень і корелюючи їх із ECN.',
      overview: 'Порт 10 Gbps або 100 Gbps із середнім завантаженням 18% у Grafana/SNMP може водночас спричиняти катастрофічну хвостову затримку застосунків і ретрансмісії TCP. Причина — **мікросплески** (many-to-one **incast**, коли 32 сервери відповідають одночасно в межах 200 мікросекунд, миттєво забиваючи вихідні черги і спричиняючи втрати до будь-якого 1-секундного чи 5-хвилинного лічильника). Arista **LANZ (Latency Analyzer)** відстежує глибину буфера ASIC із мікросекундною апаратною точністю та логує/стрімить точні піки перевантажень.',
      keyConcepts: [
        {
          term: 'Чому опитування сліпо пропускає мікросплески (пастка 100 мкс проти 5 хв)',
          detail: 'Отримання 32 синхронізованих шматків по 64 KB через 25G порти доставляє ~2 MB в один вихідний 25G порт за <500 мікросекунд — повністю переповнюючи неглибоку чергу при підвищенні 5-хвилинного середнього лічильника менш ніж на 0.01%! Зловити це здатні лише апаратні watermark-лічильники черги.'
        },
        {
          term: 'Arista LANZ (`queue-monitor length`) High/Low Watermarks',
          detail: 'Увімкнення `queue-monitor length` задає апаратні пороги перевантаження ASIC (`high` / `low` у байтах або мікросекундах затримки). Щойно будь-яка черга перетинає поріг `high`, LANZ фіксує точний час початку, пікову глибину черги, тривалість і кількість дропів (`show queue-monitor length`).'
        },
        {
          term: 'Потокова телеметрія LANZ (`queue-monitor streaming` + TerminAttr)',
          detail: 'Для безперервної аналітики по кластеру `queue-monitor streaming` передає субмілісекундні protobuf-записи LANZ про заповнення буферів/затримки через gRPC або TerminAttr прямо у CloudVision NetDB — поєднуючи точні моменти incast зі сповільненнями застосунку.'
        },
        {
          term: 'Видимість Tail-Drop проти ECN у LANZ і лічильниках черг',
          detail: 'Зіставлення `show queue-monitor length` (пікова глибина черги) з `show interfaces counters queue drops` (реально відкинуті байти) та лічильниками маркування ECN CE показує, чи ECN встиг пригальмувати відправників (`0` втрат при високій черзі), чи буфер дійшов до tail-drop.'
        }
      ],
      architectureDetails: [
        'Апаратна підтримка та навантаження LANZ: LANZ апаратно підтримується на StrataXGS (`7050X`/`7060X`) та Jericho (`7280R`/`7500R` з платформо-залежними одиницями `queue-monitor` — байти/комірки проти мікросекунд!). Задання занадто низьких порогів (наприклад, 1 KB) засипає CPU/TerminAttr штатними одиночними сплесками; калібруйте пороги (наприклад, 100 KB–500 KB або ~100–500 мкс), щоб виділялися лише реальні події.',
        'Передумови та застереження щодо операційних ризиків: програмні комутатори `cEOS-lab` не мають реальних черг апаратного ASIC MMU і НЕ формують реалістичні записи мікросплесків LANZ (`show queue-monitor` залежить від фізичної платформи!). Ніколи не залишайте поріг `queue-monitor length` на рівні `0` у продакшені зі стрімінгом у CVP — нескінченний потік подій перевантажить CPU TerminAttr та диск NetDB.',
        'Детермінована процедура відкату: зафіксуйте `show running-config section queue-monitor`. Якщо агресивні пороги LANZ генерують надлишковий обсяг телеметрії, негайно підвищте `thresholds` або виконайте `no queue-monitor length` всередині `configure session` без впливу на пересилання трафіку.'
      ],
      cliTitles: [
        'Увімкнення порогів мікросплесків Arista LANZ і потокової телеметрії',
        'Інспекція історії пікових мікросплесків LANZ і лічильників втрат по чергах'
      ],
      expected: 'Simulated evidence: `show queue-monitor length` фіксує подію перевантаження тривалістю `380 microsecond` на `Ethernet10` із піковою глибиною `4.2 MB` (`TxLatency: 1.4 ms`, `Drops: 42 packets`) о `14:02:11.042 UTC`, виявляючи точний сплеск синхронного читання з розподіленого сховища при середній швидкості інтерфейсу `2.4 Gbps` (24%).',
      labExercise: {
        title: 'Зіставлення порогів мікросплесків LANZ із втратами в чергах і затримкою застосунку',
        objectives: [
          'Налаштувати високі/низькі пороги `queue-monitor length` і `queue-monitor streaming`.',
          'Проінтерпретувати змодельовані мітки часу LANZ разом із `counters queue drops`.'
        ],
        steps: [
          'Перегляньте `show queue-monitor length status` і платформо-специфічні одиниці (байти/комірки на Trident проти мікросекунд на Jericho).',
          'Увімкніть `queue-monitor length` із верхнім порогом 512 KB / нижнім 128 KB та розберіть, як `show queue-monitor length` розрізняє поглинання чергою (`0 drops`) і реальне переповнення буфера (`Drops > 0`).',
          'Зіставте змодельований запис сплеску incast із розрахунком TCP RTO (200 ms), щоб пояснити, чому завантаження 15% може зупиняти розподілені запити.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Застосунок БД/трейдингу скаржиться на раптові 200ms зависання TCP кожні 15 хвилин, тоді як графіки SNMP показують стабільні 20% завантаження',
          causes: [
            'Періодичний checkpointing або мікросплески incast переповнювали буфери вихідної черги менше ніж на 1 мілісекунду, запускаючи 200ms TCP RTO затримки, невидимі для опитування SNMP.'
          ],
          resolution: [
            'Увімкніть `queue-monitor length` з відповідними порогами (`512 KB` / `128 KB`) та зніміть точні мітки часу через `show queue-monitor length`.',
            'Зіставте час сплесків із планувальниками завдань, увімкніть ECN/DCTCP на вузлах або рознесіть кінцеві точки по кількох фізичних NIC/портах.'
          ]
        },
        {
          symptom: '`show queue-monitor length` показує нуль зафіксованих подій, хоча `show interfaces Et10 counters queue drops` продовжує зростати',
          causes: [
            'Задані пороги LANZ перевищили фактичний поріг tail-drop для даної черги класу трафіку (або `queue-monitor length` був вимкнений на шасі).'
          ],
          resolution: [
            'Перевірте `show queue-monitor length status` та `show qos interfaces Et10`, щоб порівняти ліміт буфера активної черги з порогами LANZ; знизьте верхній поріг LANZ нижче стелі динамічного скидання черги.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як 25G серверний порт може зазнавати серйозних втрат TCP (`OutDiscards` / queue drops), коли 1-хвилинні графіки моніторингу показують усього 15% завантаження?',
          a: 'Коротка відповідь: мікросплеск incast забиває буфери ASIC за мікросекунди та скидає пакети задовго до того, як усереднені в часі лічильники інтерфейсу відобразять перевантаження.\n\nМеханізм: коли 20 вузлів сховища/обчислень одночасно відповідають одному клієнтському порту на 25G кожен (сукупний сплеск 500G), вихідний порт віддає зі швидкістю 25G, а решта 475G навалюється в MMU-буфери і переповнює їх за <1 мс. Лише субмілісекундна апаратна телеметрія типу Arista LANZ (`queue-monitor length`) фіксує пікову чергу та момент втрат.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому встановлення надто низьких порогів LANZ `queue-monitor length` шкодить спостережуваності та стабільності control plane комутатора?',
          a: 'Коротка відповідь: надчутливі пороги у байтах/мікросекундах генерують безперервний потік хибнопозитивних подій LANZ від звичайного поглинання дрібних сплесків, перевантажуючи потік TerminAttr і ховаючи реальні аварійні інциденти.\n\nПрактика: задавайте осмислені пороги (наприклад, 25–50% типового запасу черги на порт) і грамотно налаштовуйте інтервали логування.',
          difficulty: 'Senior'
        }
      ]
    },
    {
      title: 'Wykrywanie mikrowybuchów i telemetria kolejek Arista LANZ (Latency Analyzer)',
      designBrief: 'Ujawniaj submilisekundowe mikrowybuchy TCP incast niewidoczne dla 5-minutowego odpytywania SNMP/CLI poprzez progi głębokości kolejek Arista LANZ, strumieniowanie rekordów przeciążeń i korelację z ECN.',
      overview: 'Port 10 Gbps lub 100 Gbps wykazujący w Grafanie/SNMP średnie użycie rzędu 18% może jednocześnie generować katastrofalne opóźnienia ogona aplikacji i retransmisje TCP. Winowajcą są **mikrowybuchy** (incast wiele-do-jednego, gdzie 32 serwery odpowiadają równocześnie w ciągu 200 mikrosekund, błyskawicznie zapełniając kolejki wyjściowe i odrzucając pakiety, zanim jakikolwiek 1-sekundowy lub 5-minutowy licznik zauważy skok). Arista **LANZ (Latency Analyzer)** monitoruje głębokość bufora ASIC z mikrosekundową rozdzielczością sprzętową i rejestruje dokładne szczyty przeciążeń.',
      keyConcepts: [
        {
          term: 'Dlaczego odpytywanie ślepo przeocza mikrowybuchy (pułapka 100 µs vs 5 min)',
          detail: 'Odebranie 32 zsynchronizowanych porcji po 64 KB z portów 25G wtłacza ~2 MB do jednego portu wyjściowego 25G w <500 mikrosekund — przepełniając płytką kolejkę przy podniesieniu 5-minutowej średniej o <0.01%! Wyłapią to wyłącznie sprzętowe progi głębokości kolejek.'
        },
        {
          term: 'Progi Arista LANZ (`queue-monitor length`) High/Low Watermarks',
          detail: 'Włączenie `queue-monitor length` ustawia sprzętowe progi przeciążenia ASIC (`high` / `low` w bajtach lub mikrosekundach opóźnienia). Gdy kolejka przekroczy próg `high`, LANZ zapisuje dokładny czas startu, szczytową głębokość, czas trwania oraz liczbę odrzuceń (`show queue-monitor length`).'
        },
        {
          term: 'Strumieniowa telemetria LANZ (`queue-monitor streaming` + TerminAttr)',
          detail: 'Dla ciągłej analityki klastrowej `queue-monitor streaming` wysyła submilisekundowe rekordy protobuf LANZ o zapełnieniu buforów/opóźnieniach przez gRPC lub TerminAttr prosto do CloudVision NetDB — wiążąc dokładne momenty incast ze spowolnieniami aplikacji.'
        },
        {
          term: 'Widoczność Tail-Drop vs ECN w LANZ i licznikach kolejek',
          detail: 'Korelacja `show queue-monitor length` (szczyty głębokości kolejki) z `show interfaces counters queue drops` (rzeczywiście odrzucone bajty) i licznikami znakowania ECN CE pokazuje, czy ECN wyhamował nadawców na czas (`0` strat mimo wysokiej kolejki), czy bufor osiągnął tail-drop.'
        }
      ],
      architectureDetails: [
        'Wsparcie sprzętowe i narzut LANZ: LANZ jest wspierany sprzętowo na StrataXGS (`7050X`/`7060X`) oraz Jericho (`7280R`/`7500R` z zależnymi od platformy jednostkami `queue-monitor` — bajty/komórki vs mikrosekundy!). Zbyt niskie progi (np. 1 KB) zalewają CPU/TerminAttr nieszkodliwymi pojedynczymi pikami; kalibruj progi (np. 100 KB–500 KB lub ~100–500 µs), aby wyróżnić autentyczne przeciążenia.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: programowe przełączniki `cEOS-lab` nie posiadają fizycznych kolejek ASIC MMU i NIE generują realistycznych rekordów LANZ (`show queue-monitor` zależy od platformy sprzętowej!). Nigdy nie zostawiaj progu `queue-monitor length` na `0` w produkcji strumieniującej do CVP — lawina zdarzeń może przeciążyć CPU TerminAttr i dysk NetDB.',
        'Deterministyczna procedura wycofania: zanotuj `show running-config section queue-monitor`. Jeśli agresywne progi LANZ produkują nadmiarową telemetrię, natychmiast podnieś `thresholds` lub wykonaj `no queue-monitor length` wewnątrz `configure session` bez wpływu na przekazywanie pakietów.'
      ],
      cliTitles: [
        'Włączenie progów mikrowybuchów Arista LANZ i strumieniowania telemetrii',
        'Inspekcja historii szczytów LANZ i liczników odrzuceń per kolejka'
      ],
      expected: 'Simulated evidence: `show queue-monitor length` rejestruje zdarzenie przeciążenia o długości `380 microsecond` na `Ethernet10` z maksymalnym zajęciem `4.2 MB` (`TxLatency: 1.4 ms`, `Drops: 42 packets`) o `14:02:11.042 UTC`, wskazując dokładnie zsynchronizowany wybuch odczytu z pamięci rozproszonej przy średnim obciążeniu `2.4 Gbps` (24%).',
      labExercise: {
        title: 'Korelacja progów mikrowybuchów LANZ z odrzuceniami kolejek i opóźnieniem aplikacji',
        objectives: [
          'Skonfigurować wysokie/niskie progi `queue-monitor length` oraz `queue-monitor streaming`.',
          'Zinterpretować symulowane znaczniki czasu LANZ razem z `counters queue drops`.'
        ],
        steps: [
          'Sprawdź `show queue-monitor length status` i jednostki właściwe dla platformy (bajty/komórki w Trident vs mikrosekundy w Jericho).',
          'Włącz `queue-monitor length` z progami 512 KB high / 128 KB low i przeanalizuj, jak `show queue-monitor length` odróżnia absorpcję kolejkową (`0 drops`) od rzeczywistego przepełnienia bufora (`Drops > 0`).',
          'Skoreluj symulowany rekord wybuchu incast z obliczeniami TCP RTO (200 ms), aby wyjaśnić, dlaczego 15% średniego ruchu potrafi wstrzymywać zapytania rozproszone.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Aplikacja bazodanowa/tradingowa zgłasza nagłe 200ms zacięcia TCP co 15 minut, podczas gdy wykresy SNMP pokazują gładkie 20% obciążenia łącza',
          causes: [
            'Okresowe wybuchy checkpointingu lub incast przepełniały bufory kolejki wyjściowej na <1 ms, wywołując 200ms przestoje TCP RTO niewidoczne w odpytywaniu SNMP.'
          ],
          resolution: [
            'Włącz `queue-monitor length` z odpowiednimi progami (`512 KB` / `128 KB`) i uchwyć dokładne znaczniki czasu przez `show queue-monitor length`.',
            'Skoreluj czasy wybuchów z harmonogramami zadań, włącz ECN/DCTCP na węzłach lub rozłóż ruch na wiele fizycznych portów/kart NIC.'
          ]
        },
        {
          symptom: '`show queue-monitor length` pokazuje zero zarejestrowanych zdarzeń mimo stałego przyrostu `show interfaces Et10 counters queue drops`',
          causes: [
            'Domyślne progi LANZ ustawiono wyżej niż rzeczywisty próg odrzucania tail-drop danej kolejki klasy ruchu (lub na obudowie pominięto `queue-monitor length`).'
          ],
          resolution: [
            'Porównaj `show queue-monitor length status` i `show qos interfaces Et10`, zestawiając limity bufora kolejki z progami LANZ; obniż próg high LANZ poniżej limitu dynamicznego odrzucania kolejki.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak port serwerowy 25G może doświadczać dotkliwych strat pakietów TCP (`OutDiscards` / queue drops), gdy 1-minutowe wykresy monitoringu pokazują tylko 15% użycia?',
          a: 'Krótka odpowiedź: mikrowybuch incast wypełnia bufory wyjściowe ASIC w mikrosekundach i odrzuca pakiety na długo przed tym, zanim uśrednione w czasie liczniki interfejsu pokażą przeciążenie.\n\nMechanizm: gdy 20 węzłów storage/obliczeniowych jednocześnie odpowiada jednemu portowi 25G (łącznie 500G wybuchu), port wyjściowy opróżnia się z prędkością 25G, a 475G wlewa się do buforów MMU — przepełniając je w <1 ms. Dopiero submilisekundowa telemetria sprzętowa taka jak Arista LANZ (`queue-monitor length`) chwyta szczyt kolejki i moment strat.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ustawienie zbyt niskich progów LANZ `queue-monitor length` może zaszkodzić obserwowalności lub zdrowiu control plane przełącznika?',
          a: 'Krótka odpowiedź: nadmiernie czułe progi w bajtach/mikrosekundach wywołują ciągłą powódź fałszywych zdarzeń LANZ przy zwykłej absorpcji krótkich wybuchów, przeciążając strumień TerminAttr i zagłuszając prawdziwe awarie.\n\nDobra praktyka: ustawiaj rozsądne progi (np. 25–50% typowego zapasu kolejki na port) oraz dostrój interwały logowania.',
          difficulty: 'Senior'
        }
      ]
    }
  );

  regTopic(
    'arista-rocev2-rdma-pfc-ecn-dcqcn',
    {
      title: 'Lossless RoCEv2 і RDMA на EOS: PFC, PFC Watchdog, ECN WRED і DCQCN',
      designBrief: 'Будуйте вільний від deadlock lossless Ethernet для GPU- і storage-фабрик RoCEv2/RDMA на Arista EOS — узгоджуючи DSCP trust/черги TC3, раннє маркування ECN WRED, адаптацію швидкості DCQCN і захист PFC Watchdog.',
      overview: 'Remote Direct Memory Access поверх Converged Ethernet v2 (**RoCEv2**, порт UDP `4791`) обходить стек TCP ядра для прямого обміну між пам’яттю GPU/NVMe з ультранизькою затримкою — однак традиційні RDMA NIC використовують крихкий повтор Go-Back-N, за якого навіть 0.1% втрат руйнує пропускну здатність. Високошвидкісний lossless Ethernet на EOS спирається на **DCQCN** (поєднання проактивного гальмування **ECN** і покрокових аварійних пауз **PFC**), обов’язково захищених **PFC Watchdog** від шторму пауз.',
      keyConcepts: [
        {
          term: 'Цикл керування DCQCN (Маркування ECN -> Відповідь CNP -> Гальмування відправника)',
          detail: 'Здоровий RoCEv2 спирається передусім на **ECN (Explicit Congestion Notification)**, а не на PFC! Коли заповнення вихідної черги входить у криву WRED комутатора (від `min` до `max`), комутатор виставляє біти ECN `CE` (`11`) в IP-заголовку без відкидання пакета. Приймальний NIC повертає відправнику **CNP (Congestion Notification Packet)**, плавно знижуючи темп RDMA-потоку ДО переповнення буферів.'
        },
        {
          term: 'PFC (IEEE 802.1Qbb) як останній резерв (ніколи не основне керування потоком)',
          detail: 'Якщо миттєвий сплеск наростає швидше за RTT циклу DCQCN, **Priority Flow Control (`PFC`)** призупиняє ТІЛЬКИ виділений lossless-клас (`priority 3` / DSCP `26` або `24`), надсилаючи кадри `XOFF` на крок вгору — не зачіпаючи звичайні TCP/management черги (`priority 0`). Правило розмірності: вхідний **headroom buffer** має вмістити байти у польоті за час затримки оптики + реакції NIC під час поширення `XOFF`.'
        },
        {
          term: 'PFC Deadlock і PFC Watchdog (`priority-flow-control watchdog`)',
          detail: 'Якщо збійний NIC, завислий GPU чи L2-петля безперервно генерують кадри паузи PFC `XOFF`, зворотний тиск пауз поширюється крок за кроком вгору, доки не замерзне вся фабрика (**PFC Pause Storm / Deadlock**). **PFC Watchdog** стежить, скільки часу черга стоїть на паузі (наприклад, таймаут `100–200 ms`), після чого тимчасово ігнорує PFC і **відкидає** застряглі пакети (`action drop`) на інтервал відновлення (`200–500 ms`), рятуючи всю решту фабрики!'
        },
        {
          term: 'Наскрізний Trust (`qos trust dscp`) і симетричний контракт DSCP-to-Queue',
          detail: 'Кожен NIC, Leaf та Spine зобов’язаний однаково відображати RoCEv2 DSCP (зазвичай `DSCP 26 / AF31` -> `TC 3` для даних RoCEv2, `DSCP 48 / CS6` -> `TC 6` або `TC 5` для CNP/control!) — ніколи не довіряйте невідфільтрованому DSCP на користувацьких портах і тримайте `PFC` вимкненим на не-RDMA інтерфейсах.'
        }
      ],
      architectureDetails: [
        'Пороги ECN мають спрацьовувати НАБАГАТО нижче порогів PFC XOFF: якщо PFC спрацює раніше, ніж ECN промаркує достатньо пакетів, мережа смикатиметься між повним розгоном і повною зупинкою лінку (осциляція швидкості!). Завжди калібруйте `random-detect ecn` `minimum-threshold` / `maximum-threshold` суттєво нижче точки спрацювання вхідної паузи PFC headroom.',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не вмикайте `priority-flow-control mode on` у продакшені без **PFC Watchdog** (`priority-flow-control watchdog`)! Один несправний NIC, що шле нескінченні `XOFF`, без watchdog заморозить весь багатостійковий кластер за мілісекунди. Також пам’ятайте, що віртуальний `cEOS-lab` не емулює фізику ASIC PFC/ECN — перевіряйте апаратні профілі QoS на фізичному стенді `7060X5`/`7060X6`/`7800R`.',
        'Детермінована процедура відкату: зафіксуйте базові `show qos interfaces`, `show priority-flow-control` та `show interfaces counters queue`. Якщо оновлена крива ECN WRED викликає хибні паузи чи передчасне гальмування, відкотіть профіль `tx-queue` `random-detect` у `configure session` (`commit timer 00:05:00`) чисто і без розриву активних сесій.'
      ],
      cliTitles: [
        'Профіль EOS RoCEv2 Lossless QoS: DSCP-to-TC3, ECN WRED, PFC і PFC Watchdog',
        'Аудит кадрів паузи PFC, спрацювань Watchdog і телеметрії маркування ECN'
      ],
      expected: 'Simulated evidence: під час синхронного AI-навантаження AllReduce `show interfaces counters queue detail` фіксує зростання лічильників `ECN Marked` у `tx-queue 3`, тоді як `PFC Tx/Rx Pause` лишаються біля нуля, а `PFC Watchdog` показує `0` примусових дропів — доводячи, що DCQCN утримав черги нижче аварійних порогів XOFF.',
      labExercise: {
        title: 'Перевірка політики RoCEv2 ECN/PFC/Watchdog і тренування локалізації Pause-Storm',
        objectives: [
          'Побудувати наскрізну lossless QoS-політику `DSCP 26 -> TC 3` + `PFC Watchdog` на EOS.',
          'Розрізняти за лічильниками здорове ECN-маркування DCQCN і deadlock-шторм пауз PFC.'
        ],
        steps: [
          'Перегляньте `show qos map` і налаштуйте `dscp 26 -> tc 3` та `dscp 48 -> tc 6` плюс `priority-flow-control watchdog` (`timeout 100ms`, `recovery 200ms`, `action drop`).',
          'Перевірте `show qos interfaces` і `show priority-flow-control status` для підтвердження апаратного застосування політики.',
          'Розберіть інцидент, де `TxPause` розходиться по Spine-1..4, а `RxPause` локалізовано на `Leaf-3 Et12`: визначте проблемний NIC і опишіть відновлення через watchdog.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Увесь GPU-под завмирає з нульовим трафіком, а сторонній трафік SSH/телеметрії в TC0 також деградує під час запису у сховище',
          causes: [
            'Завислий NIC або несправна оптика безперервно передає кадри PFC `XOFF` на пріоритеті 3, а `PFC Watchdog` був вимкнений або мав завеликий таймаут / дію `errdisable`, через що зворотний тиск паузи піднявся крізь Spine.'
          ],
          resolution: [
            'Виконайте `show priority-flow-control counters detail` (`RxPause` постійно росте на одному порту, поки `TxPause` поширюється на всі інші порти!), щоб ізолювати проблемний вузол унизу.',
            'Негайно увімкніть `priority-flow-control watchdog action drop`, вимкніть/перезапустіть проблемний NIC чи порт і переконайтеся, що `TxPause` зупинився.'
          ]
        },
        {
          symptom: 'Лічильники пауз PFC різко зростають (`RxPause` / `TxPause` високі), хоча лічильник `ECN Marked` у `tx-queue 3` лишається `0`',
          causes: [
            'Серверні NIC НЕ виставляють біти ECN (`ECT(0)`/`ECT(1)`) у вихідних IP-заголовках RoCEv2, АБО поріг `random-detect ecn` на комутаторі поставили вище за тригер вхідної паузи PFC (або бракує `qos trust dscp`, через що RoCEv2 іде в `tx-queue 0`!).'
          ],
          resolution: [
            'Перевірте через `show qos interfaces Et1` наявність `qos trust dscp` і відображення `DSCP 26 -> TC 3`.',
            'Упевніться, що драйвер RoCEv2 NIC вмикає ECN/DCQCN (біти `ECT`), і виставте `minimum-threshold` у `random-detect ecn` набагато нижче буферних порогів PFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в добре налаштованій фабриці RoCEv2 DCQCN бажано бачити зростання ECN-міток на `tx-queue 3` за майже нульової кількості пауз PFC?',
          a: 'Коротка відповідь: ECN + DCQCN плавно пригальмовує лише конкретні проблемні RDMA-потоки end-to-end, тоді як PFC без розбору ставить на паузу весь клас трафіку на лінку, ризикуючи HoL-блокуванням і штормами пауз.\n\nМеханізм: коли пороги ECN WRED розташовані значно нижче лімітів паузи PFC headroom, перевантаження маркує пакети завчасно -> приймач повертає CNP -> відправник плавно знижує темп при повному заповненні каналів. PFC лишається виключно аварійним запобіжником від миттєвих сплесків.',
          difficulty: 'Architect'
        },
        {
          q: 'Який саме збій у фабриці Arista RoCEv2 відвертає `priority-flow-control watchdog action drop`?',
          a: 'Коротка відповідь: він зупиняє катастрофічні **PFC Pause Storms (Deadlock)**, коли аварійний NIC або циклічна петля нескінченно генерують кадри паузи `XOFF`.\n\nДеталі: без watchdog нескінченний `XOFF` котиться назад у Spine і заморожує всі комутатори цього пріоритету. Watchdog виявляє чергу, що стоїть на паузі довше `100ms`, тимчасово ігнорує вхідні паузи та чисто скидає кадри застряглої черги, дозволяючи решті фабрики працювати безперебійно.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Bezstratny RoCEv2 i RDMA w EOS: PFC, PFC Watchdog, ECN WRED i DCQCN',
      designBrief: 'Projektuj wolny od zakleszczeń (deadlock) bezstratny Ethernet dla klastrów GPU i macierzy RoCEv2/RDMA na Arista EOS — harmonizując zaufanie DSCP/kolejki TC3, wczesne znakowanie ECN WRED, sterowanie tempem DCQCN oraz ochronę PFC Watchdog.',
      overview: 'Remote Direct Memory Access po Converged Ethernet v2 (**RoCEv2**, port UDP `4791`) omija stos TCP jądra, przesyłając dane bezpośrednio między pamięcią GPU/NVMe z ultraniskim opóźnieniem — jednak klasyczne karty RDMA używają delikatnego mechanizmu retransmisji Go-Back-N, gdzie nawet 0.1% strat załamuje przepustowość. Bezstratny Ethernet wysokiej wydajności w EOS opiera się na **DCQCN** (łączącym proaktywne zwalnianie **ECN** z awaryjną hop-by-hop pauzą **PFC**) pod ścisłym nadzorem **PFC Watchdog**, który zapobiega burzom pauz.',
      keyConcepts: [
        {
          term: 'Pętla sterowania DCQCN (Znakowanie ECN -> Pakiet CNP -> Wyhamowanie nadawcy)',
          detail: 'Zdrowe środowisko RoCEv2 opiera się przede wszystkim na **ECN (Explicit Congestion Notification)** zamiast PFC! Gdy kolejka wyjściowa wchodzi w krzywą WRED przełącznika (`min` do `max`), przełącznik ustawia bity ECN `CE` (`11`) w nagłówku IP bez gubienia pakietu. Karta odbiorcza odsyła **CNP (Congestion Notification Packet)** do nadawcy, płynnie zmniejszając tempo RDMA ZANIM przepełnią się bufory.'
        },
        {
          term: 'PFC (IEEE 802.1Qbb) jako ostatnia deska ratunku (nigdy podstawowe sterowanie ruchem)',
          detail: 'Jeśli nagły mikrowybuch narasta szybciej niż RTT pętli DCQCN, **Priority Flow Control (`PFC`)** wstrzymuje WYŁĄCZNIE bezstratną klasę ruchu (`priority 3` / DSCP `26` lub `24`), wysyłając ramki `XOFF` w górę łącza — pozostawiając zwykłe kolejki TCP/zarządzania (`priority 0`) nietknięte. Zasada wymiarowania: wejściowy **headroom buffer** musi pomieścić bajty w locie podczas opóźnienia optyki i reakcji NIC na propagację `XOFF`.'
        },
        {
          term: 'Zakleszczenie PFC (Deadlock) i PFC Watchdog (`priority-flow-control watchdog`)',
          detail: 'Gdy uszkodzony NIC, zawieszone GPU lub pętla L2 bez przerwy wysyła ramki pauzy PFC `XOFF`, przeciwciśnienie rozlewa się w górę aż do zamrożenia całej fabryki (**PFC Pause Storm / Deadlock**). **PFC Watchdog** kontroluje czas zatrzymania kolejki (np. `100–200 ms`); po jego przekroczeniu ignoruje tymczasowo PFC i **odrzuca** zablokowane pakiety (`action drop`) na okres odzyskiwania (`200–500 ms`), ratując resztę klastra!'
        },
        {
          term: 'Zaufanie end-to-end (`qos trust dscp`) i symetryczny kontrakt DSCP-do-kolejki',
          detail: 'Każda karta NIC, Leaf i Spine musi mapować dokładnie ten sam DSCP dla RoCEv2 (zwykle `DSCP 26 / AF31` -> `TC 3` dla danych RoCEv2, `DSCP 48 / CS6` -> `TC 6` lub `TC 5` dla CNP/sterowania!) — nigdy nie ufaj niefiltrowanemu DSCP na zwykłych portach biurowych i wyłącz `PFC` na portach nie-RDMA.'
        }
      ],
      architectureDetails: [
        'Progi ECN muszą zadziałać ZNACZNIE poniżej progów pauzy PFC XOFF: jeśli PFC wyzwoli się zanim ECN oznaczy wystarczająco dużo pakietów, sieć oscyluje między pełną prędkością a całkowitymi pauzami łączy. Zawsze kalibruj `random-detect ecn` `minimum-threshold` / `maximum-threshold` znacznie poniżej progu pauzy wejściowego bufora headroom PFC.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie uruchamiaj `priority-flow-control mode on` w produkcji bez **PFC Watchdog** (`priority-flow-control watchdog`)! Jedna zawieszona karta NIC śląca ciągłe `XOFF` bez watchdoga zamrozi wieloszafowy klaster Spine/Leaf w milisekundy. Pamiętaj też, że wirtualny `cEOS-lab` nie symuluje sprzętowej fizyki ASIC PFC/ECN — testuj profile QoS na sprzęcie `7060X5`/`7060X6`/`7800R`.',
        'Deterministyczna procedura wycofania: zapisz bazowe `show qos interfaces`, `show priority-flow-control` i `show interfaces counters queue`. Jeśli zmodyfikowana krzywa ECN WRED powoduje fałszywe pauzy lub przedwczesne zwalnianie, wycofaj profil `tx-queue` `random-detect` wewnątrz `configure session` (`commit timer 00:05:00`) czysto bez przerywania aktywnych sesji.'
      ],
      cliTitles: [
        'Profil EOS RoCEv2 Lossless QoS: DSCP-to-TC3, ECN WRED, PFC i PFC Watchdog',
        'Audyt ramek pauzy PFC, wyzwoleń Watchdog i telemetrii znakowania ECN'
      ],
      expected: 'Simulated evidence: pod zsynchronizowanym obciążeniem AI AllReduce `show interfaces counters queue detail` rejestruje rosnące pakiety `ECN Marked` na `tx-queue 3`, podczas gdy `PFC Tx/Rx Pause` pozostają bliskie zera, a `PFC Watchdog` wykazuje `0` wymuszonych odrzuceń — dowodząc, że DCQCN utrzymał kolejki poniżej progu awaryjnego XOFF.',
      labExercise: {
        title: 'Weryfikacja polityki RoCEv2 ECN/PFC/Watchdog i ćwiczenie opanowania burzy pauz',
        objectives: [
          'Zbudować na EOS kompleksową politykę lossless QoS `DSCP 26 -> TC 3` + `PFC Watchdog`.',
          'Rozróżnić na podstawie liczników zdrowe znakowanie ECN w DCQCN od zakleszczenia Pause Storm.'
        ],
        steps: [
          'Sprawdź `show qos map` i skonfiguruj `dscp 26 -> tc 3`, `dscp 48 -> tc 6` oraz `priority-flow-control watchdog` (`timeout 100ms`, `recovery 200ms`, `action drop`).',
          'Zweryfikuj wdrożenie w sprzęcie przez `show qos interfaces` i `show priority-flow-control status`.',
          'Przeanalizuj log incydentu, gdzie `TxPause` promieniuje przez Spine-1..4, a `RxPause` ogranicza się do `Leaf-3 Et12`: wskaż źródłową kartę NIC i opisz odzyskanie przez watchdog.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Cały klaster GPU zamiera z zerowym ruchem, a nawet zwykły ruch SSH/telemetrii w TC0 ulega degradacji podczas zapisów storage',
          causes: [
            'Zawieszona karta NIC lub wadliwy moduł optyczny stale wysyła ramki PFC `XOFF` na priorytecie 3, a `PFC Watchdog` był wyłączony albo miał ustawiony wysoki timeout / akcję `errdisable`, przez co przeciwciśnienie rozlało się na Spine.'
          ],
          resolution: [
            'Uruchom `show priority-flow-control counters detail` (`RxPause` stale rośnie na jednym porcie, gdy `TxPause` promieniuje na pozostałych portach!), aby wskazać winny węzeł.',
            'Natychmiast włącz `priority-flow-control watchdog action drop`, zamknij/zresetuj uszkodzony NIC lub port i potwierdź zatrzymanie `TxPause`.'
          ]
        },
        {
          symptom: 'Ramki pauzy PFC gwałtownie rosną (`RxPause` / `TxPause` wysokie), mimo że licznik `ECN Marked` na `tx-queue 3` pozostaje `0`',
          causes: [
            'Karty serwerowe NIE ustawiają bitów ECN (`ECT(0)`/`ECT(1)`) w wychodzących nagłówkach IP RoCEv2, ALBO próg `random-detect ecn` na przełączniku jest wyższy od wejściowego wyzwalacza pauzy PFC (lub brakuje `qos trust dscp`, przez co RoCEv2 trafia do `tx-queue 0`!).'
          ],
          resolution: [
            'Sprawdź przez `show qos interfaces Et1` obecność `qos trust dscp` oraz mapowanie `DSCP 26 -> TC 3`.',
            'Zweryfikuj w sterowniku NIC obsługę bitów ECN/DCQCN (`ECT`) i ustaw `minimum-threshold` w `random-detect ecn` znacznie poniżej buforowych progów PFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w dobrze dostrojonej fabryce RoCEv2 DCQCN pożądanym zjawiskiem jest wzrost znaczników ECN w `tx-queue 3` przy liczbie pauz PFC bliskiej zera?',
          a: 'Krótka odpowiedź: ECN + DCQCN płynnie wyhamowuje tylko konkretne przeciążone strumienie RDMA end-to-end, podczas gdy PFC bez rozróżnienia zatrzymuje całą klasę ruchu na łączu, ryzykując propagacją blokady HoL i burzą pauz.\n\nMechanizm: gdy progi ECN WRED leżą wyraźnie poniżej limitów pauzy PFC headroom, przeciążenie wcześnie oznacza pakiety -> odbiorca wysyła CNP -> nadawca zwalnia płynnie, utrzymując pełne wypełnienie łączy. PFC służy wyłącznie jako bezpiecznik awaryjny na nagłe piki.',
          difficulty: 'Architect'
        },
        {
          q: 'Jakiej dokładnie awarii w fabryce Arista RoCEv2 zapobiega `priority-flow-control watchdog action drop`?',
          a: 'Krótka odpowiedź: przerywa katastrofalne **PFC Pause Storms (Deadlock)** wywołane przez uszkodzony NIC lub pętlę nieprzerwanie nadającą ramki pauzy `XOFF`.\n\nSzczegóły: bez watchdoga ciągłe `XOFF` cofa się aż do przełączników Spine i zamraża każdy przełącznik dzielący ten priorytet. Watchdog wykrywa kolejkę zablokowaną dłużej niż `100ms`, chwilowo ignoruje nadchodzące pauzy i bezpiecznie odrzuca zakleszczone ramki, utrzymując ciągłość pracy pozostałych obciążeń.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  regTopic(
    'arista-ai-cluster-clos-dlb-rail',
    {
      title: 'Мережі кластерів AI/ML: неблокуючий Clos, DLB, Packet Spraying і Rail-Optimized топологія',
      designBrief: 'Проєктуйте високорадіксні неблокуючі 1:1 бекенд-фабрики Ethernet для GPU AI/ML із використанням Rail-Optimized Clos топологій, Arista Dynamic Load Balancing (DLB) та інформованого про перевантаження packet spraying.',
      overview: 'Корпоративні ЦОД зазвичай допускають перепідписання 3:1 і статичний 5-tuple ECMP-хеш, бо тисячі незалежних web/TCP потоків самі вирівнюють колізії. Розподілене навчання AI/ML (`AllReduce`, `All-to-All`) перевертає цю фізику: кілька гігантських багатосотгігабітних RDMA elephant-потоків ідуть синхронними бар’єрами, де **одна колізія хешу сповільнює все тисячо-GPU завдання до найповільнішого лінку (tail latency)**. Arista **Etherlink AI** вирішує це через **неблокуючі 1:1 Rail-Optimized Clos-топології**, **Dynamic Load Balancing (DLB)** і **Packet Spraying, сумісний із UEC**.',
      keyConcepts: [
        {
          term: 'Чому статичний 5-tuple ECMP провалюється в AI-навчанні (поляризація хешу та колізії слонів)',
          detail: 'Два 400G GPU RDMA Queue Pair (QP) потоки, які через статичний 5-tuple modulo-хеш потрапляють на один і той самий аплінк Spine, забивають його на 100%, залишаючи сусідні аплінки абсолютно порожніми — зменшуючи ефективну пропускну здатність і погіршуючи Job Completion Time (JCT) на 30–50%!'
        },
        {
          term: 'Dynamic Load Balancing (DLB) і маршрутизація за flowlet / перевантаженням',
          detail: 'На відміну від сліпого статичного хешування, **DLB** (динамічний / flowlet-режим `load-balance` на Tomahawk 4/5 `7060X5`/`7060X6` і Etherlink `7700R4`) у реальному часі відстежує завантаження вихідних лінків, глибину черг буферів (плюс стан PFC!). Він спрямовує нові потоки або паузи між flowlet на **найменш навантажений, вільний** аплінк Spine — усуваючи колізії без порушення порядку всередині сплеску.'
        },
        {
          term: 'Packet Spraying і NIC стандарту UEC (Ultra Ethernet Consortium) із перестановкою (OOO)',
          detail: 'Там, де старі RoCEv2 NIC вимагають суворого порядку пакетів (змушуючи до flowlet/flow DLB), сучасні AI NIC і транспорт **Ultra Ethernet Consortium (UEC)** допускають по-пакетне розпилення (**packet spraying** по всіх рівноцінних лінках Spine одночасно з апаратним впорядкуванням out-of-order на NIC) — даючи майже 100% теоретичної бісекції Clos!'
        },
        {
          term: 'Rail-Optimized Clos топологія (1 хоп для внутрішньо-рейкових колективів)',
          detail: 'У 8-GPU сервері (`H100`/`B200`) GPU `0` кожного сервера підключається виключно до **Rail-0 Leaf**, GPU `1` — до **Rail-1 Leaf**, ..., GPU `7` — до **Rail-7 Leaf**! Внутрішньовузловий обмін GPU йде через NVLink/NVSwitch, а міжсерверний `AllReduce` між GPU `k` і GPU `k` замикається всередині одного Rail Leaf (нуль хопів Spine!), залишаючи смугу Spine чисто під міжрейковий `All-to-All`.'
        }
      ],
      architectureDetails: [
        'Обов’язкова вимога 1:1 неблокуючої бісекції для AI Back-End: на відміну від фронтенд-мережі офісу/сховища (на окремих NIC!), бекенд-мережа GPU RDMA ПОВИННА проєктуватися **1:1 без перепідписання** (рівна пропускна здатність даунлінків GPU й аплінків Spine на кожному Rail Leaf), щоб усі GPU могли інжектувати 400G/800G одночасно.',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не вмикайте сліпий по-пакетний `packet-spraying` у бік застарілих RoCEv2 NIC без апаратної підтримки Out-of-Order (OOO) RDMA — це викличе лавину Go-Back-N ретрансмісій! Узгоджуйте режим балансування (Static -> Flowlet DLB -> Packet Spraying / CLB) чітко з можливостями NIC та UEC/RoCEv2.',
        'Детермінована процедура відкату: зафіксуйте базові `show load-balance policies` і бенчмарки `iperf3`/NCCL `all_reduce_perf` (`algbw`/`busbw`). Якщо таймери flowlet у DLB спричиняють OOO-втрати на старіших NIC, миттєво поверніться до статичного 5-tuple або Queue-Pair (`qp-spray`/flowlet) хешування в `configure session` із `commit timer`.'
      ],
      cliTitles: [
        'Конфігурація Dynamic Load Balancing (DLB) та Flowlet для AI Clos',
        'Аудит балансу лінків AI-фабрики, перекосу завантаження та неблокуючої ємності'
      ],
      expected: 'Simulated evidence: під час `8x400G` NCCL `AllReduce` тесту увімкнення Flowlet DLB усуває 42% колізії хешу на аплінках Spine, вирівнюючи TX-завантаження `Ethernet49-56` у межах `±3%` по всіх 8 Spine та підвищуючи ефективний `busbw` кластера на `~38%`.',
      labExercise: {
        title: 'Проєктування 64-GPU (8-вузлового x 8-GPU) неблокуючого 1:1 Rail-Optimized AI кластера',
        objectives: [
          'Розписати точні фізичні порти для 8 GPU-вузлів (`8x 400G` NIC у кожному) між 8 Rail Leaf і 4 Spine зі співвідношенням 1:1.',
          'Обрати між статичним ECMP, Flowlet DLB та Packet Spraying згідно з можливостями OOO NIC.'
        ],
        steps: [
          'Побудуйте схему з’єднань Rail-0..Rail-7: GPU `k` кожного сервера -> Rail Leaf `k` (8 портів по 400G = 3.2T вниз на кожен Rail Leaf -> 8 x 400G аплінків на 4 Spine = 3.2T вгору, рівно 1:1!).',
          'Розрахуйте деградацію ємності при збої (3 з 4 Spine = 75% бісекції) та перевірте реакцію `ip hardware ecmp dynamic`.',
          'Опишіть правила суворого розділення Front-End (корпоративний/сховище/MGMT) та Back-End (ізольований lossless RDMA) контурів.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Бенчмарк NCCL `all_reduce_perf` видає лише ~55% лінійної швидкості навіть при нулі CRC-помилок і нулі пауз PFC',
          causes: [
            'Статичний 5-tuple ECMP поклав кілька 400G RDMA Queue Pairs на одну й ту ж підмножину аплінків Spine (поляризація хешу), залишивши паралельні Spine недозавантаженими.',
            'Один аплінк Spine упав або некоректний `maximum-paths` обмежив ECMP до 4 замість 8 Spine.'
          ],
          resolution: [
            'Виконайте `show interfaces counters rates` на всіх аплінках Spine під час прогону NCCL, щоб виявити асиметричний перекіс `98%` проти `10%`.',
            'Перевірте відповідність `maximum-paths` кількості Spine, увімкніть кілька QP на GPU-потік і активуйте Flowlet DLB (або Cluster Load Balancing / packet spraying на сумісних із OOO NIC).'
          ]
        },
        {
          symptom: 'Увімкнення по-пакетного розпилення викликає масові повтори RDMA Go-Back-N і помилки послідовності на обчислювальних вузлах',
          causes: [
            'Встановлені RoCEv2 NIC працюють лише у суворому in-order RDMA режимі й сприйняли різницю затримок шляхів (>кількох сотень нс) як втрачені пакети.'
          ],
          resolution: [
            'Перемкніть режим із per-packet spraying на **Flowlet-aware DLB** (тримаючи пакети одного сплеску in-order, балансуючи лише на міжсплескових паузах) або ввімкніть апаратний OOO/Selective Repeat на сумісних AI NIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Поясніть, чому Rail-Optimized Clos топологія скорочує Job Completion Time у навчанні GPU порівняно зі звичайною стоєчною комутацією сервер-до-leaf.',
          a: 'Коротка відповідь: Rail-оптимізоване з’єднання утримує колективний трафік `AllReduce` між `GPU k` та `GPU k` у межах одного Rail Leaf хопу без виходу на Spine — зменшуючи затримку, навантаження на буфери та конкуренцію на Spine.\n\nМеханізм: у 8-GPU сервері кожен GPU `0..7` під час кільцевих/деревоподібних колективів спілкується переважно з відповідним індексом (`GPU 0` <-> `GPU 0` на сусідніх серверах). Підключення всіх `GPU 0` до `Rail-Leaf-0` робить внутрішньорейковий обмін 1-хоповим, залишаючи Spine вільними для міжрейкових `All-to-All` і MoE-операцій.',
          difficulty: 'Architect'
        },
        {
          q: 'Як Flowlet Dynamic Load Balancing (DLB) перебалансовує elephant-потоки без порушення порядку доставки для in-order RoCEv2 NIC?',
          a: 'Коротка відповідь: DLB чекає коротких мікросекундних пауз ("flowlet gaps", довших за максимальний перекіс затримки шляхів) між сплесками, перш ніж переключити потік на менш навантажений аплінк Spine.\n\nМеханізм: пакети всередині одного сплеску йдуть тим самим маршрутом і не обганяють одне одного — а щойно виникає мікросекундна пауза, DLB оцінює реальне навантаження черг і спрямовує наступний сплеск в обхід перевантаженого Spine.',
          difficulty: 'Architect'
        }
      ]
    },
    {
      title: 'Sieci klastrów AI/ML: nieblokujący Clos, DLB, Packet Spraying i topologia Rail-Optimized',
      designBrief: 'Projektuj wysokoprzepustowe, nieblokujące 1:1 fabryki backendowe Ethernet dla GPU AI/ML z topologią Rail-Optimized Clos, Arista Dynamic Load Balancing (DLB) oraz packet sprayingiem świadomym przeciążeń.',
      overview: 'Korporacyjne centra danych zazwyczaj akceptują nadsubskrypcję 3:1 i statyczne haszowanie 5-tuple ECMP, bo tysiące drobnych sesji web/TCP samoistnie wyrównują kolizje. Rozproszony trening AI/ML (`AllReduce`, `All-to-All`) odwraca tę fizykę: garść potężnych wielusetgigabitowych strumieni RDMA typu elephant biegnie w zsynchronizowanych barierach, gdzie **jedna kolizja hasha spowalnia całe zadanie na tysiącu GPU do najwolniejszego łącza (tail latency)**. Arista **Etherlink AI** rozwiązuje to za pomocą **nieblokujących 1:1 topologii Rail-Optimized Clos**, **Dynamic Load Balancing (DLB)** i **Packet Sprayingu zgodnego z UEC**.',
      keyConcepts: [
        {
          term: 'Dlaczego statyczny 5-tuple ECMP zawodzi w treningu AI (polaryzacja hasha i kolizje strumieni)',
          detail: 'Dwa strumienie 400G GPU RDMA Queue Pair (QP) trafiające przez statyczny hash modulo na ten sam uplink Spine wysycają go w 100%, pozostawiając równoległe uplinki bezczynne — co ścina efektywne pasmo i wydłuża Job Completion Time (JCT) o 30–50%!'
        },
        {
          term: 'Dynamic Load Balancing (DLB) i routing oparty na flowlet / obciążeniu',
          detail: 'W odróżnieniu od ślepego statycznego haszowania **DLB** (tryb dynamiczny / flowlet `load-balance` na Tomahawk 4/5 `7060X5`/`7060X6` i Etherlink `7700R4`) w czasie rzeczywistym monitoruje utylizację łączy wyjściowych oraz zapełnienie kolejek (plus stan PFC!). Przydziela nowe strumienie lub przerwy między flowletami na **najmniej obciążony, nieprzeciążony** uplink Spine bez zmiany kolejności pakietów w serii.'
        },
        {
          term: 'Packet Spraying i karty UEC (Ultra Ethernet Consortium) tolerujące Out-of-Order',
          detail: 'Tam, gdzie starsze karty RoCEv2 wymagają ścisłego porządku pakietów (wymuszając flowlet/flow DLB), nowoczesne AI NIC i transport **Ultra Ethernet Consortium (UEC)** pozwalają na rozpylanie per pakiet (**packet spraying** równocześnie po wszystkich ścieżkach Spine z układowym porządkowaniem OOO po stronie NIC) — dając niemal 100% teoretycznej przepustowości bisekcyjnej Clos!'
        },
        {
          term: 'Topologia Rail-Optimized Clos (1 przeskok dla operacji wewnątrz szyny)',
          detail: 'W serwerze 8-GPU (`H100`/`B200`) układ GPU `0` każdego serwera łączy się wyłącznie z **Rail-0 Leaf**, GPU `1` z **Rail-1 Leaf**, ..., GPU `7` z **Rail-7 Leaf**! Ruch wewnątrz serwera idzie przez NVLink/NVSwitch, a międzyserwerowy `AllReduce` między GPU `k` i GPU `k` zamyka się w obrębie jednego Rail Leaf (zero przeskoków przez Spine!), rezerwując Spine dla `All-to-All` między szynami.'
        }
      ],
      architectureDetails: [
        'Wymóg nieblokującej bisekcji 1:1 dla zaplecza AI Back-End: w przeciwieństwie do sieci front-end korporacyjnej/storage (na osobnych kartach NIC!), sieć zaplecza GPU RDMA MUSI być zaprojektowana **1:1 bez nadsubskrypcji** (równa przepustowość downlinków GPU oraz uplinków Spine na każdym Rail Leaf), aby każdy GPU mógł wstrzykiwać 400G/800G równocześnie.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie włączaj ślepego per-packet `packet-spraying` w stronę starszych kart RoCEv2 pozbawionych sprzętowej obsługi Out-of-Order (OOO) RDMA — wywoła to lawinę retransmisji Go-Back-N! Dopasuj tryb równoważenia (Static -> Flowlet DLB -> Packet Spraying / CLB) ściśle do możliwości kart NIC i UEC/RoCEv2.',
        'Deterministyczna procedura wycofania: zapisz bazowe `show load-balance policies` i wyniki `iperf3`/NCCL `all_reduce_perf` (`algbw`/`busbw`). Jeśli timery flowlet w DLB wywołują straty OOO na starszych NIC, natychmiast przywróć statyczne haszowanie 5-tuple lub Queue-Pair (`qp-spray`/flowlet) w `configure session` z `commit timer`.'
      ],
      cliTitles: [
        'Wzorzec konfiguracji Dynamic Load Balancing (DLB) i Flowlet dla AI Clos',
        'Audyt równoważenia łączy fabryki AI, skośności utylizacji i pojemności nieblokującej'
      ],
      expected: 'Simulated evidence: podczas testu `8x400G` NCCL `AllReduce` włączenie Flowlet DLB likwiduje 42% kolizji hasha na uplinkach Spine widoczną przy statycznym ECMP — wyrównując utylizację TX `Ethernet49-56` w granicach `±3%` na wszystkich 8 Spine i podnosząc efektywny `busbw` klastra o `~38%`.',
      labExercise: {
        title: 'Projekt 64-GPU (8-węzłowej x 8-GPU) nieblokującej fabryki 1:1 Rail-Optimized AI',
        objectives: [
          'Rozpisać dokładne porty fizyczne dla 8 węzłów GPU (`8x 400G` NIC każdy) na 8 Rail Leaves i 4 Spines w proporcji 1:1.',
          'Wybrać między statycznym ECMP, Flowlet DLB i Packet Spraying na podstawie wsparcia OOO w kartach NIC.'
        ],
        steps: [
          'Rozrysuj okablowanie Rail-0..Rail-7 łączące GPU `k` każdego serwera z Rail Leaf `k` (8 portów serwerowych x 400G = 3.2T w dół na Rail Leaf -> 8 x 400G uplinków na 4 Spines = 3.2T w górę, dokładnie 1:1!).',
          'Policz degradację przepustowości przy awarii (3 z 4 Spines sprawne = 75% bisekcji) i zweryfikuj zachowanie `ip hardware ecmp dynamic`.',
          'Udokumentuj reguły ścisłej separacji sieci Front-End (korporacja/storage/MGMT) od Back-End (izolowany bezstratny RDMA).'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Test NCCL `all_reduce_perf` osiąga tylko ~55% prędkości liniowej mimo zera błędów CRC i zera pauz PFC',
          causes: [
            'Statyczny 5-tuple ECMP zmapował wiele par Queue Pair 400G RDMA na ten sam podzbiór uplinków Spine (polaryzacja hasha), zostawiając równoległe Spines niedociążone.',
            'Jeden uplink Spine jest wyłączony lub błędny limit `maximum-paths` przyciął ECMP do 4 zamiast 8 Spines.'
          ],
          resolution: [
            'Wykonaj `show interfaces counters rates` na wszystkich uplinkach Spine podczas biegu NCCL, aby wychwycić asymetrię `98%` vs `10%`.',
            'Zweryfikuj zgodność `maximum-paths` z liczbą Spines, włącz wiele QP na przepływ GPU i aktywuj Flowlet DLB (albo Cluster Load Balancing / packet spraying dla NIC obsługujących OOO).'
          ]
        },
        {
          symptom: 'Włączenie rozpylania per-packet wywołuje lawinowe ponowienia RDMA Go-Back-N i błędy sekwencji na węzłach obliczeniowych',
          causes: [
            'Zainstalowane karty RoCEv2 wymagają ścisłego trybu in-order RDMA i potraktowały niewielką różnicę opóźnień ścieżek (>kilkaset ns) jako zgubione pakiety.'
          ],
          resolution: [
            'Przełącz tryb z per-packet spraying z powrotem na **Flowlet-aware DLB** (utrzymujący pakiety jednej serii w kolejności, równoważąc w lukach między seriami) lub włącz sprzętowe OOO/Selective Repeat na obsługujących je kartach AI NIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Wyjaśnij, dlaczego topologia Rail-Optimized Clos poprawia Job Completion Time treningu GPU w porównaniu ze zwykłym okablowaniem serwer-do-leaf.',
          a: 'Krótka odpowiedź: okablowanie Rail-optimized utrzymuje ruch kolektywny `AllReduce` między `GPU k` a `GPU k` w jednym przeskoku wewnątrz pojedynczego Rail Leaf bez przechodzenia przez Spine — obniżając opóźnienie, presję buforów i rywalizację o pasmo Spine.\n\nMechanizm: w węźle 8-GPU układy `0..7` podczas kolektywów pierścieniowych/drzewiastych rozmawiają głównie z odpowiadającym indeksem (`GPU 0` z `GPU 0` na innych serwerach). Podpięcie wszystkich `GPU 0` do `Rail-Leaf-0` zamyka ruch wewnątrz szyny w 1 przeskoku, zostawiając Spines wolne dla transferów `All-to-All` i MoE.',
          difficulty: 'Architect'
        },
        {
          q: 'Jak Flowlet Dynamic Load Balancing (DLB) równoważy strumienie elephant bez łamania kart RoCEv2 wymagających dostarczenia in-order?',
          a: 'Krótka odpowiedź: DLB czeka na krótkie mikrosekundowe luki bezczynności ("flowlet gaps" dłuższe od maksymalnej różnicy opóźnień ścieżek) między seriami przed przeniesieniem przepływu na mniej obciążony uplink Spine.\n\nMechanizm: pakiety w obrębie jednej serii podążają dokładnie tą samą ścieżką i nie wyprzedzają się — ale gdy tylko pojawi się mikrosekundowa przerwa, DLB bada bieżące kolejki wyjściowe i kieruje kolejną serię z dala od zatkanych Spines.',
          difficulty: 'Architect'
        }
      ]
    }
  );

  regTopic(
    'arista-100g-400g-800g-optics-fec',
    {
      title: 'Оптика 100G / 400G / 800G (OSFP, QSFP-DD), бюджети лінків RS-FEC, брейкаути та DOM',
      designBrief: 'Проєктуйте фізичні рівні 100G/400G/800G на Arista EOS — обираючи форм-фактори OSFP проти QSFP-DD та оптику DR4/FR4/LR4/SR8, аналізуючи pre/post-FEC бюджети RS-FEC, плануючи вісімкові брейкаути та відстежуючи DOM.',
      overview: 'Перехід від 25G/100G NRZ до **400G і 800G PAM4** докорінно змінює інженерію Layer 1: лінії PAM4 на 50G/100G на доріжку не прощають похибок бюджету без **Reed-Solomon Forward Error Correction (`RS-FEC`, KP4)**. Грамотний вибір між **OSFP** (кращий тепловий запас 15–20W+ для 800G/AI кластерів) і **QSFP-DD**, контроль **pre-FEC BER** задовго до появи CRC-помилок і дотримання меж **speed-group SerDes breakout** запобігають дорогому перекладанню оптики в стійках.',
      keyConcepts: [
        {
          term: 'OSFP проти QSFP-DD і модулі з ребрами (`finned-top`) проти пласких (`flat-top`)',
          detail: '**QSFP-DD** зберігає зворотну механічну сумісність із QSFP28/QSFP56 (зручно для кампусних/корпоративних міграцій), тоді як **OSFP** має ширший корпус із вбудованим радіатором (`finned-top` для комутаторів проти `flat-top` для NIC і рідинного охолодження), легко відводячи 15–20W+ від 800G DSP (і малопотужної **LPO/XPO** оптики) за нижчих температур лазера.'
        },
        {
          term: 'Матриця оптичних стандартів: SR8, DR4/DR8, FR4 і LR4',
          detail: '**SR8** працює по паралельному OM4/OM5 мультимоду MPO-16 (50–100 м, дешево, але вразливо до брудного MPO). **DR4/DR8** використовують паралельний Single-Mode (SMF) MPO-12/MPO-16 до **500 м** — роблячи брейкаут 400G-DR4 -> 4x100G-DR1 та 800G-DR8 -> 2x400G-DR4 або 8x100G-DR1 тривіальним по єдиній SMF-кабелізації Spine! **FR4** (2 км) і **LR4** (10 км) мультиплексують 4 довжини хвилі по звичайному **дуплексному LC** SMF.'
        },
        {
          term: 'Обов’язковий PAM4 RS-FEC (KP4) і телеметрія Pre-FEC проти Post-FEC',
          detail: 'Усі лінки 400G/800G PAM4 ОБОВ’ЯЗКОВО потребують `RS-FEC` (`reed-solomon`). Навіть справне 400G волокно постійно зазнає поодиноких **Pre-FEC символьних помилок**, які FEC безслідно виправляє (`Pre-FEC BER < 1e-5` у нормі). Відстежуйте `show interfaces EtX phy detail`: зростання **Pre-FEC BER** передбачає деградацію волокна за тижні ДО того, як **Uncorrected Codewords** перетворяться на втрати `FCS/CRC`!'
        },
        {
          term: 'Обмеження Speed-Group / SerDes Breakout (`hardware speed-group`)',
          detail: 'Розбиття 400G/800G-порту на `4x100G` чи `8x100G` (`interface Et1/1 speed forced 100g-1` / `100g-2` залежно від 50G проти 100G SerDes!) споживає фізичні лінії SerDes та MAC-порти — на щільних платформах зміна breakout чи `speed-group` на Порту 1 здатна вимкнути або обмежити сусідній Порт 2!'
        }
      ],
      architectureDetails: [
        'Пастка сумісності 50G PAM4 проти 100G PAM4 Breakout: 800G OSFP порт на `8x 100G` SerDes нативно розбивається на `2x 400G-DR4` (по `4 лінії`) або `8x 100G-DR` (по `1 лінії` 100G PAM4 кожен) — він НЕ може розбитися на застарілий `8x 100G-SR4` (`4x25G` NRZ)! Завжди зіставляйте І швидкість доріжки SerDes (25G NRZ vs 50G PAM4 vs 100G PAM4), І режим FEC (`reed-solomon` vs `fc-fec`) з обох боків.',
        'Передумови та застереження щодо операційних ризиків: НІКОЛИ не вимикайте FEC (`error-correction encoding disabled`) на 50G/100G PAM4 або 400G/800G лінках — лінк миттєво впаде або заллє порти масовими CRC! Перед зміною `hardware speed-group` чи breakout звірте `show hardware port-group` і даташит платформи, щоб випадково не покласти сусідні активні порти.',
        'Детермінована процедура відкату: зафіксуйте `show interfaces status`, `show interfaces transceiver detail` та `show interfaces phy detail` до встановлення оптики чи зміни speed/FEC. Якщо вимушений `speed` або breakout поклав сусідній лінк, негайно виконайте `default interface EthernetX/1-8` (або `no hardware speed-group ...`) всередині `configure session`.'
      ],
      cliTitles: [
        'Приклад 400G/800G breakout, примусової швидкості та узгодження RS-FEC',
        'Аудит оптичної потужності DOM, Pre-FEC BER, Uncorrected Codewords і ліній SerDes'
      ],
      expected: 'Simulated evidence: `show interfaces Ethernet1/1 phy detail` показує `FEC: Reed-Solomon`, `Pre-FEC BER: 2.1e-07` (значно краще порогу `1e-4`), `Corrected Codewords: 18,402` та `Uncorrected Codewords: 0` із `Rx Power: -1.8 dBm` по всіх 4 лініях — підтверджуючи чистий фізичний запас без пошкодження пакетів.',
      labExercise: {
        title: 'Планування 400G/800G брейкаутів, бюджету Pre-FEC та аудиту аномалій DOM',
        objectives: [
          'Перевіряти мапінг доріжок SerDes (`100g-1` vs `100g-2` vs `100g-4`) і сумісність RS-FEC.',
          'Діагностувати деградацію оптичної лінії до появи CRC через `phy detail` і `transceiver detail`.'
        ],
        steps: [
          'Складіть таблицю сумісності оптики 400G-DR4, 400G-FR4, 800G-DR8 та 100G-DR/FR/LR за типом волокна, дальністю, конектором і варіантами breakout.',
          'Проаналізуйте змодельований вивід `show interfaces phy detail` у нормальному (`Pre-FEC BER 1e-8`) та деградованому (`Pre-FEC BER 1.8e-4`, `Rx -7.9 dBm` на Lane 2) станах.',
          'Перевірте правила порт-груп платформи перед налаштуванням брейкаутів, щоб не вимкнути сусідні порти.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Два нові модулі 400G-DR4 / 100G-DR показують нормальні `-2.0 dBm` DOM Rx з обох сторін, але лінк лишається у стані `notconnect`',
          causes: [
            'Невідповідність режиму FEC (один бік у `reed-solomon` KP4, а сусід примусово у `firecode` чи без FEC), АБО невідповідність доріжок SerDes (`100g-1` одинарна 100G PAM4 проти `100g-2` подвійної 50G PAM4 / `100g-4` четверної 25G NRZ!).',
            'Перевернута полярність MPO (`Type A` проти `Type B` поміняла місцями Tx/Rx волокна).'
          ],
          resolution: [
            'Звірте `show interfaces EtX phy detail` на обох сусідах для точного збігу `speed` кількості ліній (`100g-1` vs `100g-2` vs `100g-4`) та `FEC` (`reed-solomon`).',
            'Огляньте порозрядний Rx-рівень у `show interfaces transceiver detail` — відсутність світла на лініях 1/4 при нормальних 2/3 вказує на полярність або забруднення MPO.'
          ]
        },
        {
          symptom: '400G лінк тримає Up із нулем `FCS/CRC`, але телеметрія сигналізує про ріст `Pre-FEC BER` (`1e-4`) на Lane 3',
          causes: [
            'Мікрозабруднення торця MPO чи деградоване зварювання підвели Lane 3 до критичної межі корекції FEC (`~2.4e-4` для KP4 RS-FEC), перед початком катастрофічних втрат пакетів.'
          ],
          resolution: [
            'Відстежуйте тренд `Pre-FEC BER` на кожній лінії через `show interfaces EtX phy detail` + TerminAttr.',
            'Заплануйте профілактичне вікно для інспекції/чищення конектора MPO й радіуса згину волокна ДО появи нескоригованих слів і CRC-втрат!'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show interfaces phy detail` може показувати тисячі виправлених FEC кодових слів, поки `show interfaces counters errors` ще показує `0` помилок FCS/CRC — і чому ця метрика критична?',
          a: 'Коротка відповідь: RS-FEC виправляє одиничні бітові помилки до того, як Ethernet MAC обчислить FCS, тож `Pre-FEC BER` виявляє деградацію волокна за тижні ДО появи `Uncorrected Codewords` і реальних дропів `CRC`.\n\nЕксплуатаційний поріг: щойно `Pre-FEC BER` наближається до межі корекції RS-FEC KP4 (~`2.4e-4`), навіть незначне коливання температури скидає лінк з обриву FEC у важку втрату пакетів.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому модуль 400G-DR4 легко ділиться на `4x 100G-DR` по SMF, але `4x 100G` breakout не запрацює зі старим трансивером `100G-SR4` QSFP28?',
          a: 'Коротка відповідь: невідповідність модуляції та числа доріжок — `400G-DR4` розбивається на однолінійний `100G PAM4` (`100g-1` по SMF), тоді як старий `100G-SR4` використовує чотири доріжки `25G NRZ` по багатомодовому волокну!\n\nПравило проєкту: узгоджуйте І оптичне середовище/довжину хвилі (`SMF 1310nm` vs `MMF 850nm`), І електричну архітектуру SerDes (`1x100G PAM4` vs `2x50G PAM4` vs `4x25G NRZ`) + RS-FEC.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Optyka 100G / 400G / 800G (OSFP, QSFP-DD), budżety RS-FEC, breakouty i DOM',
      designBrief: 'Projektuj warstwę fizyczną 100G/400G/800G w Arista EOS — dobierając formaty OSFP vs QSFP-DD i optykę DR4/FR4/LR4/SR8, weryfikując budżety pre/post-FEC RS-FEC, planując breakouty ósemkowe oraz monitorując DOM.',
      overview: 'Przejście z 25G/100G NRZ na **400G i 800G PAM4** fundamentalnie zmienia inżynierię warstwy 1: linie 50G/100G PAM4 nie wybaczają słabego budżetu optycznego bez **Reed-Solomon Forward Error Correction (`RS-FEC`, KP4)**. Świadomy wybór między **OSFP** (większy zapas termiczny 15–20W+ dla 800G/AI) i **QSFP-DD**, śledzenie **pre-FEC BER** na tygodnie przed pojawieniem się błędów CRC oraz respektowanie granic **speed-group SerDes breakout** oszczędza kosztownego przeokablowania szaf.',
      keyConcepts: [
        {
          term: 'OSFP vs QSFP-DD oraz obudowy z radiatorem (`finned-top`) vs płaskie (`flat-top`)',
          detail: '**QSFP-DD** zachowuje wsteczną zgodność mechaniczną z QSFP28/QSFP56 (dogodną przy migracjach kampusowych), natomiast **OSFP** daje szerszą obudowę z wbudowanym radiatorem (`finned-top` do przełączników vs `flat-top` do NIC i chłodzenia cieczą), odprowadzając 15–20W+ z DSP 800G (oraz energooszczędnej optyki **LPO/XPO**) przy niższej temperaturze złącza lasera.'
        },
        {
          term: 'Macierz standardów optycznych: SR8, DR4/DR8, FR4 i LR4',
          detail: '**SR8** pracuje na wielomodowym światłowodzie równoległym OM4/OM5 MPO-16 (50–100m, niski koszt, wrażliwe na brud w MPO). **DR4/DR8** wykorzystują równoległy jednomod (SMF) MPO-12/MPO-16 do **500m** — ułatwiając trywialne rozbicie 400G-DR4 -> 4x100G-DR1 i 800G-DR8 -> 2x400G-DR4 lub 8x100G-DR1 po jednolitym okablowaniu SMF! **FR4** (2 km) i **LR4** (10 km) multipleksują 4 długości fali po zwykłym **dupleksowym LC** SMF.'
        },
        {
          term: 'Obowiązkowy PAM4 RS-FEC (KP4) oraz telemetria Pre-FEC vs Post-FEC',
          detail: 'Wszystkie łącza 400G/800G PAM4 WYMAGAJĄ `RS-FEC` (`reed-solomon`). Nawet zdrowe włókno 400G notuje ciągłe drobne błędy symboli **Pre-FEC** bezstratnie naprawiane przez FEC (`Pre-FEC BER < 1e-5` w normie). Obserwuj `show interfaces EtX phy detail`: rosnący **Pre-FEC BER** zapowiada awarię światłowodu na tygodnie PRZED pojawieniem się **Uncorrected Codewords** wywołujących dropy `FCS/CRC`!'
        },
        {
          term: 'Ograniczenia Speed-Group / linii SerDes przy breakout (`hardware speed-group`)',
          detail: 'Rozbicie klatki 400G/800G na `4x100G` lub `8x100G` (`interface Et1/1 speed forced 100g-1` / `100g-2` zależnie od 50G vs 100G SerDes!) zużywa fizyczne linie SerDes i porty MAC — na gęstych platformach konfiguracja breakout lub zmiana `speed-group` na Porcie 1 może wyłączyć lub ograniczyć sąsiedni Port 2!'
        }
      ],
      architectureDetails: [
        'Pułapka zgodności breakout 50G PAM4 vs 100G PAM4: port 800G OSFP oparty na `8x 100G` SerDes rozbija się natywnie na `2x 400G-DR4` (`4 linie` każdy) albo `8x 100G-DR` (`1 linia` 100G PAM4 każda) — NIE rozbije się natomiast na starsze `8x 100G-SR4` (`4x25G` NRZ)! Zawsze dopasuj ZARÓWNO prędkość linii SerDes (25G NRZ vs 50G PAM4 vs 100G PAM4), jak i tryb FEC (`reed-solomon` vs `fc-fec`) po obu stronach.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: NIGDY nie wyłączaj FEC (`error-correction encoding disabled`) na łączach 50G/100G PAM4 i 400G/800G — port natychmiast padnie lub zaleje liczniki CRC! Sprawdź `show hardware port-group` i kartę katalogową przed zmianą `hardware speed-group` czy breakoutów, aby nie wyłączyć sąsiednich aktywnych portów.',
        'Deterministyczna procedura wycofania: zbierz `show interfaces status`, `show interfaces transceiver detail` i `show interfaces phy detail` przed montażem wkładek lub edycją speed/FEC. Jeśli wymuszony `speed` albo breakout położy sąsiedni port, natychmiast przywróć `default interface EthernetX/1-8` (lub `no hardware speed-group ...`) w `configure session`.'
      ],
      cliTitles: [
        'Przykład breakout 400G/800G, wymuszonej prędkości i dopasowania RS-FEC',
        'Audyt mocy optycznej DOM, Pre-FEC BER, Uncorrected Codewords i linii SerDes'
      ],
      expected: 'Simulated evidence: `show interfaces Ethernet1/1 phy detail` raportuje `FEC: Reed-Solomon`, `Pre-FEC BER: 2.1e-07` (zdrowy zapas daleko poniżej progu `1e-4`), `Corrected Codewords: 18,402` oraz `Uncorrected Codewords: 0` z `Rx Power: -1.8 dBm` na wszystkich 4 liniach — dowodząc czystego budżetu optycznego bez uszkodzeń ramek.',
      labExercise: {
        title: 'Planowanie breakout 400G/800G, budżetu Pre-FEC oraz audyt anomalii DOM',
        objectives: [
          'Zweryfikować mapowanie linii SerDes (`100g-1` vs `100g-2` vs `100g-4`) i zgodność RS-FEC.',
          'Rozpoznać degradację toru optycznego przed pojawieniem się błędów CRC używając `phy detail` i `transceiver detail`.'
        ],
        steps: [
          'Zbuduj tabelę kompatybilności dla 400G-DR4, 400G-FR4, 800G-DR8 i 100G-DR/FR/LR obejmującą typ włókna, maksymalny zasięg, złącze i obsługiwane breakouty.',
          'Przeanalizuj symulowane wyjście `show interfaces phy detail` w stanie zdrowym (`Pre-FEC BER 1e-8`) i zdegradowanym (`Pre-FEC BER 1.8e-4`, `Rx -7.9 dBm` na Lane 2).',
          'Sprawdź ograniczenia port-group platformy przed wdrożeniem breakoutu, aby nigdy przypadkowo nie wyłączyć sąsiednich klatek.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dwie fabrycznie nowe wkładki 400G-DR4 / 100G-DR wykazują zdrowe `-2.0 dBm` mocy DOM Rx po obu stronach, ale port pozostaje `notconnect`',
          causes: [
            'Niezgodność trybu FEC (jedna strona wymusza `reed-solomon` KP4, druga `firecode` albo ma wyłączony FEC) LUB niezgodność trybu linii SerDes (`100g-1` pojedynczy 100G PAM4 vs `100g-2` podwójny 50G PAM4 / `100g-4` poczwórny 25G NRZ!).',
            'Odwrócona polaryzacja MPO (`Type A` vs `Type B` zamieniła włókna Tx/Rx).'
          ],
          resolution: [
            'Porównaj `show interfaces EtX phy detail` po obu stronach, dopasowując dokładną liczbę linii `speed` (`100g-1` vs `100g-2` vs `100g-4`) i `FEC` (`reed-solomon`).',
            'Sprawdź moc Rx per linia w `show interfaces transceiver detail` — brak światła na liniach 1/4 przy poprawnym poziomie na 2/3 zdradza błąd polaryzacji lub zabrudzenie MPO.'
          ]
        },
        {
          symptom: 'Łącze 400G stoi w stanie Up bez żadnych błędów `FCS/CRC`, ale telemetria alarmuje rosnący `Pre-FEC BER` (`1e-4`) na Lane 3',
          causes: [
            'Mikrozanieczyszczenie czoła złącza MPO lub zdegradowany spaw doprowadziły Lane 3 w pobliże urwiska korekcji FEC (`~2.4e-4` dla KP4 RS-FEC), tuż przed masowym gubieniem pakietów.'
          ],
          resolution: [
            'Śledź trend `Pre-FEC BER` per linia przez `show interfaces EtX phy detail` + TerminAttr.',
            'Zaplanuj okno serwisowe na inspekcję/czyszczenie złącza MPO oraz kontrolę promienia gięcia włókna PRZED pojawieniem się błędów nieskorygowanych i CRC!'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show interfaces phy detail` potrafi pokazywać tysiące słów naprawionych przez FEC przy zerowych błędach `FCS/CRC` w `counters errors` — i dlaczego ten wskaźnik jest tak ważny?',
          a: 'Krótka odpowiedź: RS-FEC naprawia pojedyncze błędy bitowe, zanim Ethernet MAC zweryfikuje FCS, więc `Pre-FEC BER` ujawnia degradację światłowodu na tygodnie PRZED pojawieniem się `Uncorrected Codewords` i realnych odrzuceń `CRC`.\n\nPróg operacyjny: gdy `Pre-FEC BER` zbliża się do granicy korekcji RS-FEC KP4 (~`2.4e-4`), nawet niewielka zmiana temperatury potrafi zrzucić łącze z krawędzi FEC w ciężką utratę pakietów.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego moduł 400G-DR4 można łatwo rozbić na `4x 100G-DR` po SMF, a jednak breakout `4x 100G` nie zestawi połączenia ze starszym modułem `100G-SR4` QSFP28?',
          a: 'Krótka odpowiedź: niezgodność modulacji i liczby linii — `400G-DR4` rozbija się na jednoliniowy `100G PAM4` (`100g-1` po SMF), podczas gdy starszy `100G-SR4` używa czterech linii `25G NRZ` po światłowodzie wielomodowym!\n\nZasada projektowa: dopasuj ZARÓWNO medium/długość fali (`SMF 1310nm` vs `MMF 850nm`), jak i architekturę elektryczną SerDes (`1x100G PAM4` vs `2x50G PAM4` vs `4x25G NRZ`) oraz RS-FEC.',
          difficulty: 'Principal'
        }
      ]
    }
  );

  regTopic(
    'arista-dc-2spine-4leaf-2border-blueprint',
    {
      title: 'Еталонний проєкт Enterprise ЦОД: 2 Spines, 4 Leaves і 2 Border Leaves (EVPN-VXLAN)',
      designBrief: 'Об’єднайте наскрізний продакшен-еталон ЦОД Arista Enterprise: 2 Spine, 4 обчислювальні Leaf (2 MLAG-пари), 2 Border Leaf, dual-homed сервери, мультитенантний EVPN-VXLAN, резервні зовнішні L3-фаєрволи, OOB Management, повну схему IP/ASN/VNI/RD/RT, сценарії відмов і план валідації.',
      overview: 'Цей фінальний еталонний проєкт збирає кожен архітектурний шар Arista EOS в єдиний готовий до аудиту дизайн корпоративного ЦОД: **2x 7060X5 Spines (`AS 65100`)**, **4x 7050X3 Compute Leaves (`LEAF-01/02` в `AS 65101`, `LEAF-03/04` в `AS 65102`)** як dual-homed MLAG + спільні Anycast VTEP пари, **2x 7280R3 Deep-Buffer Border Leaves (`AS 65199`)**, що встановлюють VRF-Lite eBGP із **2x зовнішніми Firewalls / WAN Core (`AS 65000`)**, та виділений **Out-of-Band `vrf MGMT` (`192.168.100.0/24`)** для MLAG heartbeat, eAPI/gNMI й потоку CloudVision.',
      keyConcepts: [
        {
          term: 'Underlay-фабрика: RFC 7938 eBGP + RFC 5549 Unnumbered (`mtu 9214`)',
          detail: 'Усі 6 Leaf (`4 Compute + 2 Border`) з’єднані подвійними 100G/400G лінками з `SPINE-01` та `SPINE-02` через IPv6 Link-Local BGP Unnumbered (`ipv6 enable`, `neighbor interface Et1-2`) — без жодної `/31` IP-підмережі на лінках underlay. Spines поділяють `AS 65100`; кожна пара MLAG Leaf має спільний ASN (`65101`, `65102`); Border Leaves використовують `AS 65199`. Усі аплінки мають `mtu 9214` та апаратний `bfd` (`100ms x 3`).'
        },
        {
          term: 'Overlay Control і Data Plane: мультитенантний EVPN-VXLAN Symmetric IRB',
          detail: 'Spines працюють як eBGP EVPN Route Servers (`next-hop-unchanged`, `no bgp default route-target filter`, `ebgp-multihop 3`), встановлюючи піринг з унікальним `Loopback0` кожного комутатора. Пари MLAG 1 і 2 поділяють Anycast VTEP на `Loopback1` (`10.255.1.11/32` та `10.255.1.12/32`), а `BORDER-01` і `BORDER-02` мають окремі VTEP (`10.255.1.21/32` і `.22/32`). Тенанти `VRF-PROD` (`L3VNI 50001`) та `VRF-DEV` (`L3VNI 50002`) суворо ізольовані.'
        },
        {
          term: 'Out-of-Band Management і захист від MLAG Split-Brain',
          detail: 'Окремий OOB-комутатор керування `7010T` (`vrf MGMT`, `192.168.100.0/24`) забезпечує зв’язність `Management1` для SSH/TACACS+, NTP, CloudVision `TerminAttr`, тестів ANTA eAPI та MLAG `peer-address heartbeat` (`dual-primary detection delay 5 action errdisable all-interfaces`). `Vlan4093` (`trunk group MLAGPEER`) обслуговує міжлистовий iBGP транзит сиріт-портів.'
        },
        {
          term: 'Безпека North-South і резервні граничні виходи (Border)',
          detail: '`BORDER-01` і `BORDER-02` термінують VXLAN-тунелі й піряться через VRF-Lite dot1q-субінтерфейси (`Et48.101` для `VRF-PROD`, `Et48.102` для `VRF-DEV`) із зовнішніми Firewalls / WAN Core (`AS 65000`), застосовуючи агреговані вихідні prefix-list + community-теги захисту від петель (`65199:100`), щоб трафік ніколи не розвертався через міжфаєрвольний hairpin назад між Border Leaf.'
        }
      ],
      architectureDetails: [
        'Чекліст усунення єдиних точок відмови (SPOF): 1) кожна обчислювальна стійка підключена dual-homed LACP `Po10..Po40` у MLAG-пару з подвійними PSU; 2) кожен Leaf з’єднаний з ОБОМА Spines лінками `mtu 9214`; 3) обидві MLAG-пари мають `Vlan4093` iBGP + `vrf MGMT` heartbeat; 4) `BORDER-01/02` працюють на незалежному залізі 7280R3 із резервними аплінками до `AS 65000`; 5) OOB `MGMT` VRF повністю відокремлений від data plane EVPN.',
        'Передумови та застереження щодо операційних ризиків: до розгортання на обладнанні перевірте `service routing protocols model multi-agent` (потребує початкового ребута!), підтвердьте `mtu 9214` наскрізно на всіх аплінках і `Vlan4094`/`Vlan4093`, звірте ідентичність `ip virtual-router mac-address 00:1c:73:00:00:99` на ВСІХ 6 Leaf (compute + border!) та послідовно протестуйте кожну відмову в Containerlab (`cEOS-lab`) + ANTA до переключення живих серверів.',
        'Детермінована процедура відкату: керуйте 100% цього проєкту через Arista AVD `group_vars/` у Git та CloudVision Studios/Workspaces (`Change Control` за стійками/рівнями). Будь-який провал післязмінної перевірки ANTA (`VerifyMlagConfigSanity`, `VerifyBGPPeerCount`, `VerifyVxlanConfigSanity`) зупиняє наступні хвилі Change Control та активує миттєвий NetDB Rollback + `git revert`.'
      ],
      cliTitles: [
        'ASCII-схема еталонної архітектури та карта доменів відмови',
        'Матриця верифікації еталону та контрольні команди перевірки моделі'
      ],
      expected: 'Simulated evidence: за повної перевірки ANTA + CLI усі 6 Leaf звітують `MLAG: Active` (`0` sanity errors), `SPINE-01/02` тримають 6 Established EVPN-пірів, `VRF-PROD` чисто ізольований від `VRF-DEV`, `ping size 9050 df-bit` підтверджує jumbo-запас VXLAN, а відключення будь-якого Spine, Border Leaf або одного MLAG-вузла дає субсекундне відновлення з 0% втрат для dual-homed серверів.',
      comparisonTable: {
        title: 'Еталонний проєкт ЦОД: схема адресації, ASN, VTEP, VNI, RD та RT',
        headers: [
          'Вузол / Тенант',
          'ASN / VNI',
          'Loopback0 (BGP/RD)',
          'Loopback1 (VTEP) / SVI',
          'RD & RT / OOB MGMT IP'
        ],
        rows: [
          [
            'SPINE-01 / SPINE-02',
            'AS 65100 (спільний)',
            '10.255.0.1 / .2 /32',
            'Н/З (Чистий IP Underlay + EVPN RS)',
            '192.168.100.1 / .2 (`vrf MGMT`)'
          ],
          [
            'LEAF-01 + LEAF-02 (MLAG-1)',
            'AS 65101 (спільний)',
            '10.255.0.11 / .12 /32',
            '10.255.1.11/32 (Спільний VTEP)',
            'V4094: 10.255.254.0/30 · MGMT .11/.12'
          ],
          [
            'LEAF-03 + LEAF-04 (MLAG-2)',
            'AS 65102 (спільний)',
            '10.255.0.13 / .14 /32',
            '10.255.1.12/32 (Спільний VTEP)',
            'V4094: 10.255.254.4/30 · MGMT .13/.14'
          ],
          [
            'BORDER-01 / BORDER-02',
            'AS 65199 (border)',
            '10.255.0.21 / .22 /32',
            '10.255.1.21 / .22 /32',
            'Зовнішній eBGP `172.16.101.0/30` · MGMT .21/.22'
          ],
          [
            'Тенант: VRF-PROD (L3/L2)',
            'L3VNI 50001 / L2 10100,10110',
            'VLAN 100: 10.100.0.1/24',
            'VLAN 110: 10.110.0.1/24',
            'RD `<Lo0>:<VNI>` · RT `50001:50001` / `10100:10100`'
          ],
          [
            'Тенант: VRF-DEV (L3/L2)',
            'L3VNI 50002 / L2 10200',
            'VLAN 200: 10.200.0.1/24',
            'Ізольований від VRF-PROD',
            'RD `<Lo0>:<VNI>` · RT `50002:50002` / `10200:10200`'
          ]
        ]
      },
      labExercise: {
        title: 'Огляд еталонного проєкту, аудит адресації та наскрізна таблиця відмов',
        objectives: [
          'Перевірити відсутність перетинів CIDR, ASN, VNI, RD та RT у схемі 8 комутаторів.',
          'Промоделювати/протрасувати 4 одночасні сценарії відмов (обрив Spine, обрив Peer-Link, падіння Border eBGP, зріз Jumbo MTU) проти очікуваного виводу CLI/ANTA.'
        ],
        steps: [
          'Перевірте таблицю адресації (`SPINE-01..02`, `LEAF-01..04`, `BORDER-01..02`, `VRF-PROD`, `VRF-DEV`) на унікальність `Loopback0`, спільність MLAG `Loopback1`, окремі `Vlan4094`/`Vlan4093` та неперетинні L2/L3VNI.',
          'Окресліть структуру Containerlab + AVD `group_vars`, потрібну для чистого підняття цієї 8-комутаторної топології у цифровому двійнику CI.',
          'Пройдіть 4-кроковий чекліст перевірки (`Underlay/BFD` -> `MLAG` -> `EVPN/VXLAN` -> `Border/MTU`) і підтвердьте відповідність кожного тесту ANTA очікуваним результатам.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сценарій відмови A: `SPINE-01` несподівано перезавантажується АБО рветься Peer-Link на `LEAF-01`, поки `MGMT` heartbeat лишається живим',
          causes: [
            'Втрата одного Spine зменшує аплінк-ємність фабрики на 50% (компенсується ECMP/BFD); обрив Peer-Link активує dual-primary захист MLAG на `LEAF-02`.'
          ],
          resolution: [
            'Переконайтеся, що вцілілий `SPINE-02` тримає 100% ECMP underlay та EVPN-сигналізації (`show bgp evpn summary` у `Estab`).',
            'На `LEAF-02` звірте `show mlag detail`, що підтверджує виявлення dual-primary через `vrf MGMT` heartbeat і чистий errdisable серверних портів `LEAF-02`, щоб `LEAF-01` форвардив 100% без MAC-флапів до відновлення оптики Peer-Link.'
          ]
        },
        {
          symptom: 'Сценарій відмови B: `BORDER-01` втрачає зовнішній лінк на Firewall (`Et48.101`) АБО сервери `VRF-PROD` на `LEAF-01` втрачають вихід в інтернет/WAN, поки `VRF-DEV` працює',
          causes: [
            '`BORDER-01` продовжував анонсувати `0.0.0.0/0` в EVPN через статичний маршрут за замовчуванням без BFD-трекінгу — створюючи blackhole для трафіку `VRF-PROD` замість переходу на здоровий `BORDER-02`!'
          ],
          resolution: [
            'Ніколи не оголошуйте статичний `0.0.0.0/0` сліпо з Border Leaf; приймайте `0.0.0.0/0` динамічно через eBGP із Firewall/WAN Core (`Et48.101` + `bfd`), щоб падіння `Et48.101` миттєво знімало Type-5 default route `BORDER-01` і переводило весь вихід `VRF-PROD` на `BORDER-02`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в цьому проєкті з 2 Spine, 4 Leaf і 2 Border ми закладаємо `7060X5` на Spines, `7050X3` на Compute Leaves і `7280R3` на Border Leaves?',
          a: 'Коротка відповідь: кожен рівень кремнію відповідає фізиці свого навантаження — низьколатентне 100G/400G cut-through розгалуження на Spines/Leaves проти глибокого буфера VOQ + великої таблиці LPM маршрутів на Border Leaves.\n\nДеталі: Compute leaves (`7050X3`) дають вигідну щільність 25G/100G + аплінки 100G/400G; Spines (`7060X5`) забезпечують високий радікс симетричного 100G/400G Clos; Border Leaves (`7280R3`) стоять на межі пониження швидкості з WAN/Firewall (`400G/100G` -> `10G/25G/100G`), потребуючи гігабайтних буферів VOQ для поглинання WAN BDP сплесків і 1M+ LPM-таблиці маршрутів.',
          difficulty: 'Architect'
        },
        {
          q: 'Якщо `BORDER-01` втратить фізичне підключення до WAN/Firewall (`Et48`), але лишиться на зв’язку з `SPINE-01/02`, як гарантувати, що обчислювальні Leaf припинять слати зовнішній трафік `VRF-PROD` на `BORDER-01`?',
          a: 'Коротка відповідь: оголошуйте зовнішні маршрути (`0.0.0.0/0` та агрегати WAN) динамічно через захищений BFD eBGP із Firewalls/WAN Core всередину `VRF-PROD` замість статичних default-маршрутів на Border Leaves.\n\nМеханізм: щойно падає `Et48` або його BFD-сесія, `BORDER-01` миттєво знімає свій EVPN Type-5 `0.0.0.0/0` зі `SPINE-01/02`, змушуючи `LEAF-01..04` перемкнутися на `BORDER-02` за ~300ms.',
          difficulty: 'Architect'
        },
        {
          q: 'Перелічіть усі сценарії відмови, за яких dual-homed `Server Cluster 1` (`Po10` на `LEAF-01/02`) залишається онлайн без ручного втручання в цій еталонній архітектурі.',
          a: 'Коротка відповідь: відмова однієї NIC/кабелю (перемикання LACP), втрата одного Spine (ECMP + BFD), відмова одного Border Leaf (зняття Type-5 на `BORDER-02`), відмова одного PSU (живлення A+B) та розрив Peer-Link (heartbeat у `vrf MGMT` запускає errdisable на Secondary `LEAF-02`).\n\nЗалишковий ризик: одиночно підключений (orphan) сервер лише в `LEAF-01` все одно впаде при ребуті `LEAF-01` — саме тому критичні сервери завжди підключають dual-homed через MLAG або ESI-LAG.',
          difficulty: 'Principal'
        }
      ]
    },
    {
      title: 'Projekt referencyjny Enterprise DC: 2 Spines, 4 Leaves i 2 Border Leaves (EVPN-VXLAN)',
      designBrief: 'Zsyntetyzuj gotowy do audytu produkcyjny projekt Arista Enterprise Data Center: 2 Spines, 4 Compute Leaves (2 pary MLAG), 2 Border Leaves, serwery dual-homed, wielodzierżawczy EVPN-VXLAN, redundantne zapory L3, OOB Management, pełny schemat IP/ASN/VNI/RD/RT, scenariusze awarii oraz plan weryfikacji.',
      overview: 'Ten zamykający projekt referencyjny łączy wszystkie warstwy Arista EOS w spójną, gotową na audyt architekturę centrum danych: **2x 7060X5 Spines (`AS 65100`)**, **4x 7050X3 Compute Leaves (`LEAF-01/02` w `AS 65101`, `LEAF-03/04` w `AS 65102`)** w parach MLAG + współdzielony Anycast VTEP, **2x 7280R3 Deep-Buffer Border Leaves (`AS 65199`)** zestawiające sesje VRF-Lite eBGP z **2x zewnętrznymi zaporami Firewall / WAN Core (`AS 65000`)** oraz dedykowane **Out-of-Band `vrf MGMT` (`192.168.100.0/24`)** dla heartbeatów MLAG, eAPI/gNMI i strumieniowania CloudVision.',
      keyConcepts: [
        {
          term: 'Fabryka Underlay: RFC 7938 eBGP + RFC 5549 Unnumbered (`mtu 9214`)',
          detail: 'Wszystkie 6 liści (`4 Compute + 2 Border`) łączy się podwójnymi linkami 100G/400G ze `SPINE-01` i `SPINE-02` za pomocą IPv6 Link-Local BGP Unnumbered (`ipv6 enable`, `neighbor interface Et1-2`) — bez alokacji żadnych podsieci `/31` na underlay. Spines dzielą `AS 65100`; każda para MLAG Leaf ma wspólny ASN (`65101`, `65102`); Border Leaves działają w `AS 65199`. Wszystkie uplinki mają `mtu 9214` i sprzętowy `bfd` (`100ms x 3`).'
        },
        {
          term: 'Overlay Control i Data Plane: wielodzierżawczy EVPN-VXLAN Symmetric IRB',
          detail: 'Spines pełnią rolę eBGP EVPN Route Servers (`next-hop-unchanged`, `no bgp default route-target filter`, `ebgp-multihop 3`), zestawiając sesje z unikalnym `Loopback0` każdego przełącznika. Pary MLAG 1 i 2 dzielą Anycast VTEP na `Loopback1` (`10.255.1.11/32` i `10.255.1.12/32`), zaś `BORDER-01` i `BORDER-02` mają własne VTEP (`10.255.1.21/32` i `.22/32`). Dzierżawcy `VRF-PROD` (`L3VNI 50001`) oraz `VRF-DEV` (`L3VNI 50002`) pozostają ściśle odizolowani.'
        },
        {
          term: 'Zarządzanie Out-of-Band i ochrona przed Split-Brain MLAG',
          detail: 'Dedykowany przełącznik OOB `7010T` (`vrf MGMT`, `192.168.100.0/24`) dostarcza łączność `Management1` dla SSH/TACACS+, NTP, CloudVision `TerminAttr`, testów ANTA eAPI oraz MLAG `peer-address heartbeat` (`dual-primary detection delay 5 action errdisable all-interfaces`). `Vlan4093` (`trunk group MLAGPEER`) przenosi ruch iBGP między parą dla portów orphan.'
        },
        {
          term: 'Bezpieczeństwo North-South i redundantne wyjścia Border',
          detail: '`BORDER-01` i `BORDER-02` zamykają tunele VXLAN i peerują przez podinterfejsy VRF-Lite dot1q (`Et48.101` dla `VRF-PROD`, `Et48.102` dla `VRF-DEV`) z zaporami / WAN Core (`AS 65000`), wymuszając sumaryczne listy prefiksów i tagi społeczności przeciw pętlom (`65199:100`), aby ruch nie wracał w pętli przez zaporę między przełącznikami Border.'
        }
      ],
      architectureDetails: [
        'Lista eliminacji pojedynczych punktów awarii (SPOF): 1) każda szafa serwerowa jest podpięta dual-homed LACP `Po10..Po40` przez parę MLAG z podwójnymi zasilaczami; 2) każdy Leaf łączy się z OBIEMA warstwami Spine łączami `mtu 9214`; 3) obie pary MLAG mają `Vlan4093` iBGP + heartbeat w `vrf MGMT`; 4) `BORDER-01/02` korzystają z niezależnego sprzętu 7280R3 z redundantnymi łączami do `AS 65000`; 5) VRF `MGMT` OOB jest całkowicie niezależny od data plane EVPN.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem na sprzęcie zweryfikuj `service routing protocols model multi-agent` (wymaga początkowego restartu!), potwierdź `mtu 9214` end-to-end na wszystkich uplinkach oraz `Vlan4094`/`Vlan4093`, sprawdź identyczność `ip virtual-router mac-address 00:1c:73:00:00:99` na WSZYSTKICH 6 liściach (compute + border!) i przetestuj kolejno każdy tryb awarii w Containerlab (`cEOS-lab`) + ANTA przed przełączeniem serwerów.',
        'Deterministyczna procedura wycofania: zarządzaj w 100% projektem przez Arista AVD `group_vars/` w Git i CloudVision Studios/Workspaces (`Change Control` per szafa/warstwa). Każdy błąd pozmianowej bramki ANTA (`VerifyMlagConfigSanity`, `VerifyBGPPeerCount`, `VerifyVxlanConfigSanity`) wstrzymuje dalsze etapy Change Control i wyzwala natychmiastowy NetDB Rollback + `git revert`.'
      ],
      cliTitles: [
        'Diagram ASCII architektury referencyjnej i mapa domen awarii',
        'Macierz weryfikacji projektu i komendy walidacyjne modelu'
      ],
      expected: 'Simulated evidence: przy pełnej walidacji ANTA + CLI wszystkie 6 liści raportuje `MLAG: Active` (`0` błędów sanity), `SPINE-01/02` utrzymują 6 Established sesji EVPN, `VRF-PROD` jest czysto odseparowany od `VRF-DEV`, `ping size 9050 df-bit` potwierdza zapas jumbo VXLAN, a utrata dowolnego Spine, Border Leaf czy węzła MLAG daje subsekundową konwergencję przy 0% strat dla serwerów dual-homed.',
      comparisonTable: {
        title: 'Projekt referencyjny DC: schemat adresacji, ASN, VTEP, VNI, RD i RT',
        headers: [
          'Węzeł / Dzierżawca',
          'ASN / VNI',
          'Loopback0 (BGP/RD)',
          'Loopback1 (VTEP) / SVI',
          'RD i RT / OOB MGMT IP'
        ],
        rows: [
          [
            'SPINE-01 / SPINE-02',
            'AS 65100 (wspólny)',
            '10.255.0.1 / .2 /32',
            'N/D (Czysty IP Underlay + EVPN RS)',
            '192.168.100.1 / .2 (`vrf MGMT`)'
          ],
          [
            'LEAF-01 + LEAF-02 (MLAG-1)',
            'AS 65101 (wspólny)',
            '10.255.0.11 / .12 /32',
            '10.255.1.11/32 (Wspólny VTEP)',
            'V4094: 10.255.254.0/30 · MGMT .11/.12'
          ],
          [
            'LEAF-03 + LEAF-04 (MLAG-2)',
            'AS 65102 (wspólny)',
            '10.255.0.13 / .14 /32',
            '10.255.1.12/32 (Wspólny VTEP)',
            'V4094: 10.255.254.4/30 · MGMT .13/.14'
          ],
          [
            'BORDER-01 / BORDER-02',
            'AS 65199 (border)',
            '10.255.0.21 / .22 /32',
            '10.255.1.21 / .22 /32',
            'Zewn. eBGP `172.16.101.0/30` · MGMT .21/.22'
          ],
          [
            'Dzierżawca: VRF-PROD (L3/L2)',
            'L3VNI 50001 / L2 10100,10110',
            'VLAN 100: 10.100.0.1/24',
            'VLAN 110: 10.110.0.1/24',
            'RD `<Lo0>:<VNI>` · RT `50001:50001` / `10100:10100`'
          ],
          [
            'Dzierżawca: VRF-DEV (L3/L2)',
            'L3VNI 50002 / L2 10200',
            'VLAN 200: 10.200.0.1/24',
            'Odizolowany od VRF-PROD',
            'RD `<Lo0>:<VNI>` · RT `50002:50002` / `10200:10200`'
          ]
        ]
      },
      labExercise: {
        title: 'Przegląd projektu docelowego, audyt adresacji i tabela awarii end-to-end',
        objectives: [
          'Zweryfikować brak nakładających się CIDR, ASN, VNI, RD i RT w architekturze 8 przełączników.',
          'Prześledzić 4 jednoczesne scenariusze awarii (utrata Spine, przerwanie Peer-Link, utrata Border eBGP, ucięcie Jumbo MTU) względem oczekiwań CLI/ANTA.'
        ],
        steps: [
          'Zweryfikuj schemat (`SPINE-01..02`, `LEAF-01..04`, `BORDER-01..02`, `VRF-PROD`, `VRF-DEV`) pod kątem unikalnych `Loopback0`, współdzielonych `Loopback1` MLAG, odrębnych `Vlan4094`/`Vlan4093` i rozłącznych L2/L3VNI.',
          'Zaprojektuj strukturę Containerlab + AVD `group_vars` pozwalającą postawić tę 8-węzłową topologię w cyfrowym bliźniaku CI.',
          'Przejdź 4-etapową listę kontrolną (`Underlay/BFD` -> `MLAG` -> `EVPN/VXLAN` -> `Border/MTU`) i potwierdź zgodność każdego testu ANTA z projektem.'
        ]
      },
      troubleshooting: [
        {
          symptom: 'Scenariusz awarii A: `SPINE-01` niespodziewanie się restartuje ALBO światłowód Peer-Link na `LEAF-01` zostaje przerwany przy działającym `MGMT` heartbeat',
          causes: [
            'Utrata pojedynczego Spine obniża pojemność uplinków o 50% (przejmuje to ECMP/BFD); przerwanie Peer-Link wyzwala ochronę dual-primary MLAG na `LEAF-02`.'
          ],
          resolution: [
            'Zweryfikuj, że `SPINE-02` utrzymuje 100% underlay ECMP i sygnalizacji EVPN (`show bgp evpn summary` pozostaje `Estab`).',
            'Na `LEAF-02` sprawdź `show mlag detail`, potwierdzając wykrycie dual-primary przez heartbeat `vrf MGMT` i czyste przejście portów serwerowych `LEAF-02` w errdisable, dzięki czemu `LEAF-01` obsługuje 100% ruchu bez flapowania MAC aż do naprawy światłowodu.'
          ]
        },
        {
          symptom: 'Scenariusz awarii B: `BORDER-01` traci zewnętrzne łącze do Firewalla (`Et48.101`) ALBO serwery `VRF-PROD` na `LEAF-01` tracą dostęp do Internetu/WAN, podczas gdy `VRF-DEV` działa',
          causes: [
            '`BORDER-01` dalej rozgłaszał statyczną trasę `0.0.0.0/0` do EVPN bez monitoringu BFD — tworząc czarną dziurę ruchu `VRF-PROD` zamiast przełączenia na zdrowego `BORDER-02`!'
          ],
          resolution: [
            'Nigdy nie rozgłaszaj ślepo statycznego `0.0.0.0/0` na Border Leaf; pobieraj `0.0.0.0/0` dynamicznie przez eBGP z BFD od zewnętrznych Firewalli / WAN Core (`Et48.101` + `bfd`), aby awaria `Et48.101` natychmiast wycofała trasę Type-5 `BORDER-01` i przekierowała wyjście `VRF-PROD` na `BORDER-02`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w tym projekcie 2-Spine, 4-Leaf, 2-Border wybieramy `7060X5` jako Spine, `7050X3` jako Compute Leaf i `7280R3` jako Border Leaf?',
          a: 'Krótka odpowiedź: każda warstwa krzemu odpowiada fizyce obciążenia — niskoopóźnieniowe rozgałęzienie cut-through 100G/400G w Spine/Leaf kontra głębokie bufory VOQ i duża skala LPM w Border Leaf.\n\nSzczegóły: Compute Leaves (`7050X3`) zapewniają opłacalną gęstość 25G/100G i uplinki 100G/400G; Spines (`7060X5`) dają wysoki radix symetrycznego Clos 100G/400G; Border Leaves (`7280R3`) stoją na granicy redukcji prędkości WAN/Firewall (`400G/100G` -> `10G/25G/100G`), wymagając gigabajtowych buforów VOQ do pochłaniania wybuchów WAN BDP oraz 1M+ skali tras LPM.',
          difficulty: 'Architect'
        },
        {
          q: 'Jeśli `BORDER-01` straci fizyczne łącze WAN/Firewall (`Et48`), zachowując połączenie ze `SPINE-01/02`, jak zagwarantujesz, że liście obliczeniowe przestaną wysyłać zewnętrzny ruch `VRF-PROD` do `BORDER-01`?',
          a: 'Krótka odpowiedź: rozgłaszaj trasy zewnętrzne (`0.0.0.0/0` i prefiksy WAN) dynamicznie przez eBGP z BFD z Firewalli/WAN Core do `VRF-PROD` zamiast konfigurowania statycznych tras domyślnych na Border Leaves.\n\nMechanizm: awaria `Et48` lub sesji BFD powoduje natychmiastowe wycofanie trasy EVPN Type-5 `0.0.0.0/0` z `BORDER-01` na `SPINE-01/02`, przełączając `LEAF-01..04` wyłącznie na `BORDER-02` w ~300ms.',
          difficulty: 'Architect'
        },
        {
          q: 'Wymień wszystkie scenariusze awarii, w których serwery dual-homed `Server Cluster 1` (`Po10` na `LEAF-01/02`) pozostają online bez ręcznej interwencji w tej architekturze referencyjnej.',
          a: 'Krótka odpowiedź: awaria pojedynczej karty NIC/kabla (LACP failover), utrata pojedynczego Spine (ECMP + BFD), utrata jednego Border Leaf (wycofanie Type-5 do `BORDER-02`), awaria jednego zasilacza (zasilanie A+B) oraz przerwanie Peer-Link (heartbeat w `vrf MGMT` wyzwala errdisable na Secondary `LEAF-02`).\n\nRyzyko resztkowe: serwer single-homed podłączony WYŁĄCZNIE do `LEAF-01` nadal straci łączność przy restarcie `LEAF-01` — co podkreśla konieczność podpinania usług krytycznych w dual-homed MLAG lub ESI-LAG.',
          difficulty: 'Principal'
        }
      ]
    }
  );
})();
