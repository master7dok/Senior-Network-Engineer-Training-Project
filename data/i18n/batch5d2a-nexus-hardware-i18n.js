// Batch 5D.2A Cisco Nexus & Data Center NX-OS Masterclass — Module B Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, hardware SKUs, ASIC names, and acronyms in English.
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
    'nexus-dc-masterclass',
    {
      name: 'Cisco Nexus та Data Center NX-OS: майстер-клас',
      summary:
        'Інженерія ЦОД рівня Senior/Principal на базі Cisco Nexus 9000/9500/9800: архітектура Cloud Scale ASIC, фіксовані й модульні шасі, TCAM і буферизація, NX-OS, vPC, фабрики VXLAN EVPN та операційний життєвий цикл.'
    },
    {
      name: 'Cisco Nexus i Data Center NX-OS: kurs mistrzowski',
      summary:
        'Inżynieria centrów danych poziomu Senior/Principal na platformach Cisco Nexus 9000/9500/9800: architektura Cloud Scale ASIC, przełączniki stałe i modularne, TCAM i buforowanie, NX-OS, vPC, fabryki VXLAN EVPN oraz cykl życia.'
    }
  );

  regSub(
    'cisco',
    'nexus-platforms-hardware',
    {
      name: 'Платформи Cisco Nexus, Cloud Scale ASIC і внутрішня архітектура обладнання',
      summary:
        'Орієнтація у лінійці Nexus 9300/9500/9800 проти Catalyst 9000, фіксовані та модульні шасі, відмінності EX/FX/FX2/FX3/GX/GX2, спадщина N2K/N5K/N7K, межі NX-OS Standalone та ACI, ролі SUP/SC/LC/FM, пересилання ASIC, CoPP, TCAM, буфери/AFD/DPP, охолодження, живлення й ліцензування.'
    },
    {
      name: 'Platformy Cisco Nexus, układy Cloud Scale ASIC i architektura sprzętu',
      summary:
        'Orientacja w rodzinie Nexus 9300/9500/9800 vs Catalyst 9000, architektura stała vs modularna, różnice EX/FX/FX2/FX3/GX/GX2, cykl życia N2K/N5K/N7K, granice NX-OS Standalone vs ACI, role SUP/SC/LC/FM, przełączanie ASIC, CoPP, TCAM, bufory/AFD/DPP, chłodzenie, zasilanie i licencjonowanie.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-hw-nexus-family-orientation
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-nexus-family-orientation',
    {
      title: 'Орієнтація у сімействі продуктів Cisco Nexus (Nexus 9300/9500/9800 проти Catalyst 9000, NX-OS проти IOS-XE)',
      designBrief:
        'Розрізняйте платформи ЦОД Cisco Nexus 9300, 9500 та 9800 і кампусні комутатори Catalyst 9000 за архітектурою ASIC, конвеєром cut-through проти store-and-forward, модульністю ОС і вибором домену впровадження.',
      overview:
        'Хоча і **Cisco Nexus 9000/9800**, і **Catalyst 9000** використовують сучасні програмовані ASIC, вони спроєктовані для принципово різних доменів відмови та профілів трафіку. Платформи Nexus працюють під керуванням **NX-OS** на модульній Linux-моделі процесів у поєднанні з **Cloud Scale** (або **Silicon One** у Nexus 9800 і окремих моделях 9300-400G/800G) ASIC, оптимізованими для субмікросекундної комутації cut-through у East-West фабриках ЦОД, високої щільності оптики 25G/100G/400G/800G, VXLAN EVPN та напрямків повітряного потоку у стійках. **Catalyst 9000** працює на **IOS-XE** з **UADP** ASIC для кампусного PoE/UPOE+, фізичного стекування StackWise, глибоких черг кампусного QoS та SD-Access LISP/CTS.',
      keyConcepts: [
        {
          term: 'Архітектура процесів NX-OS проти IOS-XE',
          detail: 'NX-OS ізолює протоколи (`bgp`, `ospf`, `l2fm`, `ethpm`, `nve`) в окремих користувацьких процесах Linux, які взаємодіють через MTS (Message and Transaction Service) та PSS (Persistent Storage Service), дозволяючи перезапуск окремих демонів і ISSU на підтримуваному обладнанні. IOS-XE використовує єдиний `iosd` поверх ядра Linux із драйверами пересилання FED/QFP для кампусно-WAN модульності.'
        },
        {
          term: 'Cloud Scale / Silicon One проти UADP',
          detail: 'ASIC Cloud Scale у Nexus орієнтовані на наднизьку затримку cut-through, великий масштаб MAC/host/VXLAN та спільні динамічні буфери (~40 MB у багатьох 9300 ToR, більше в GX/R-варіантах). Кампусні ASIC UADP у Catalyst оптимізовані під гнучкий NetFlow, вбудоване тегування TrustSec SGT, глибокий ієрархічний QoS та 802.3bt PoE.'
        },
        {
          term: 'Межі доменів і типові антипатерни',
          detail: 'Розгортання Catalyst 9300/9500 у високощільному East-West spine/leaf ЦОД створює звʼязаність control plane StackWise і нижчий 100G/400G radix; навпаки, стандартний Nexus 9300 ToR у поверховій шафі позбавлений PoE (поза нішевими моделями FX3P) та кампусної інтеграції 802.1X/SD-Access.'
        }
      ],
      architectureDetails: [
        {
          title: 'Ролі лінійок Nexus 9300 / 9500 / 9800',
          detail: '**Nexus 9300** виконує роль фіксованих 1RU/2RU/4RU leaf, border-leaf і компактних spine (1G/10G/25G/100G/400G). **Nexus 9500** (9504/9508/9516) — це модульні EoR/агрегаційні та 100G/400G spine шасі з резервованими Supervisors і Fabric Modules. **Nexus 9800** (9804/9808) націлені на гіпермасштабні AI/ML та 400G/800G spine-фабрики на базі Cisco Silicon One замість Cloud Scale.'
        },
        {
          title: 'Режим пересилання та відмінності функціоналу',
          detail: 'Комутатори Nexus працюють у режимі **cut-through** за замовчуванням за рівних швидкостей входу й виходу, оминаючи буферизацію повного кадру до моменту перевантаження чи невідповідності швидкостей. Для активного двогомування Nexus застосовує **vPC (Virtual PortChannel)** із незалежними control plane, тоді як Catalyst використовує фізичний StackWise або StackWise Virtual (SVL) із єдиним control plane.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вважайте, що функції NX-OS і IOS-XE або апаратні таблиці є однаковими між Nexus 9300, 9500 та 9800. Підтримка MACsec, FCoE, PTP boundary clock, оптики 400G ZR+ чи режиму ACI залежить від конкретного SKU та покоління ASIC; завжди перевіряйте Cisco Nexus 9000 Release Notes і Hardware Compatibility Matrix перед закупівлею чи стикуванням Catalyst і Nexus.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час міграцій на межі кампус–ЦОД або оновлення обладнання залишайте старі аплінки Catalyst/агрегації в окремих маршрутизованих VRF або ізольованих перехідних VLAN із явним STP root-guard і BFD. Зберігайте контрольні точки (`checkpoint pre-migration`) до переключення, щоб відкат вимагав лише `rollback running-config checkpoint pre-migration` або повернення членства port-channel.'
        }
      ],
      cliTitles: [
        'Перевірка апаратної платформи Nexus, модулів та процесів NX-OS (Simulated evidence)',
        'Аудит режиму Cut-Through, домену vPC та активованих функцій (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show module` ідентифікує точний SKU шасі/лінійної карти Nexus 9300/9500, `show switching-mode` підтверджує пересилання `Cut-Through`, а `show system internal mts buffers summary` показує відсутність завислих черг IPC між модульними процесами NX-OS.',
      comparisonTable: {
        title: 'Порівняльна матриця Cisco Nexus 9300/9500/9800 проти Catalyst 9000',
        headers: ['Критерій', 'Catalyst 9000 (9300/9500/9600)', 'Nexus 9300 / 9500', 'Nexus 9800 (9804/9808)'],
        rows: [
          ['Операційна система', 'Cisco IOS-XE (єдиний iosd + FED)', 'Cisco NX-OS (модульні процеси Linux)', 'Cisco NX-OS (модульні процеси Linux)'],
          ['Основне сімейство ASIC', 'Cisco UADP (2.0 / 3.0)', 'Cloud Scale ASIC (або -R Jericho/Ramon)', 'Cisco Silicon One'],
          ['Цільовий домен', 'Кампусний Access / Core', 'ЦОД Leaf / Border / Spine', 'Гіпермасштабний / AI-ML 400G/800G Spine'],
          ['Модель dual-homing', 'StackWise / StackWise Virtual (SVL)', 'vPC (розділений control plane) або EVPN MH', 'EVPN / L3 ECMP Clos Spine'],
          ['Базовий режим комутації', 'Store-and-Forward (кампусний QoS)', 'Cut-Through (за рівних швидкостей портів)', 'Cut-Through / високорадіусна cell-фабрика']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Команди кампусного StackWise або Catalyst QoS не працюють чи поводяться несподівано на щойно розгорнутих Nexus 9300 ToR',
          causes: [
            'Інженери перенесли ментальну модель IOS-XE (очікування єдиного control plane StackWise замість розділеного vPC або кампусних макросів Auto-QoS).',
            'Увімкнено STP Bridge Assurance або несумісний `spanning-tree port type` на стику Catalyst–Nexus.'
          ],
          resolution: [
            'Перевірте `show vpc consistency-parameters global` та ізоляцію vPC peer-keepalive і peer-link замість трактування vPC-пірів як єдиного стека.',
            'Стандартизуйте стики ЦОД–кампус як чисті маршрутизовані L3 ECMP лінки (`no switchport`), де L2-розширення не є обовʼязковим.'
          ]
        },
        {
          symptom: 'Підвищена затримка або неочікувані tail-drops на портах 100G-до-10G змішаної швидкості порівняно з потоками 100G-до-100G',
          causes: [
            'Невідповідність швидкостей між вхідним аплінком 100G та вихідним серверним портом 10G/25G примушує ASIC перейти з cut-through у store-and-forward.',
            'Вичерпання спільного буфера під час сплесків трафіку сховища або телеметрії типу many-to-one.'
          ],
          resolution: [
            'Перевірте шляхи зі зміною швидкості через `show switching-mode` і `show queuing interface ethernet 1/1`.',
            'Увімкніть AFD/ECN або оновіть серверні NIC до 25G/100G для зменшення коефіцієнта зниження швидкості та часу перебування пакета в буфері.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Cisco підтримує окремі лінійки Nexus (NX-OS) і Catalyst (IOS-XE) замість одного універсального комутатора?',
          a: 'B1-B2: Центри обробки даних і кампуси мають протилежні вимоги до швидкості, буферизації, PoE та резервування. Детальніше рівня Senior: ASIC Nexus Cloud Scale і Silicon One оптимізовані під субмікросекундну затримку cut-through, щільність 25G/100G/400G/800G, VXLAN EVPN і vPC із розділеним control plane, тоді як Catalyst UADP оптимізовані під PoE/UPOE+, StackWise, TrustSec SGT/SD-Access та глибокий кампусний QoS.'
        },
        {
          q: 'Чим ізоляція процесів NX-OS відрізняється від IOS-XE під час збою демона BGP або L2?',
          a: 'B1-B2: У NX-OS кожен протокол працює в окремому Linux-процесі, тому збій одного демона не зупиняє весь комутатор. Детальніше рівня Senior: У NX-OS демони на кшталт `bgp`, `l2fm` та `ethpm` взаємодіють через MTS, поки апаратне пересилання триває на Cloud Scale ASIC; на Catalyst IOS-XE протоколи керування живуть у спільному процесі `iosd`.'
        },
        {
          q: 'Коли доцільно обрати Nexus 9800 замість Nexus 9500 для рівня spine у ЦОД?',
          a: 'B1-B2: Nexus 9800 створений для надвисокощільних 400G та 800G spine, наприклад у кластерах AI/ML. Детальніше рівня Senior: Тоді як Nexus 9500 (до 9516) із картами `-GX` обслуговує корпоративні 100G/400G spine, Nexus 9800 використовує Silicon One ASIC для величезного 400G/800G radix, вищих теплових/енергетичних бюджетів та масштабних Clos-фабрик.'
        },
        {
          q: 'Чому підключення 100G-аплінка напряму до 10G-серверного порту нівелює перевагу cut-through у Nexus?',
          a: 'B1-B2: Повільніший вихідний порт змушує комутатор прийняти й буферизувати весь кадр перед відправленням. Детальніше рівня Senior: Cut-through працює лише тоді, коли швидкості входу та виходу збігаються (або вхід повільніший за вихід). На зниженні 100G-до-10G Cloud Scale ASIC перемикається в store-and-forward і поглинає затримку серіалізації у спільному буфері.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Картування доменів та меж ОС — Nexus проти Catalyst',
        objectives: [
          'Класифікувати 4 корпоративні рівні мережі (кампусний access, кампусне ядро, DC Leaf/Spine, AI 400G Spine) до точних лінійок Nexus/Catalyst',
          'Перевірити розділення процесів NX-OS, режим cut-through та вивід апаратних можливостей'
        ],
        steps: [
          'Задокументуйте ASIC пересилання, сімейство ОС і механізм багатошасійного резервування для Catalyst 9300, Nexus 93180YC-FX3, Nexus 9508 та Nexus 9808.',
          'Перегляньте `show processes`, `show module` і `show switching-mode` на лабораторному вузлі NX-OS та визначте 5 незалежних демонів control plane.',
          'Спроєктуйте межу L3 між ядром Catalyst 9500 та парою border-leaf Nexus 9300 через `/31` P2P-лінки та BGP без розтягування STP між доменами.'
        ]
      }
    },
    {
      title: 'Orientacja w rodzinie produktów Cisco Nexus (Nexus 9300/9500/9800 vs Catalyst 9000, NX-OS vs IOS-XE)',
      designBrief:
        'Rozróżnij platformy centrów danych Cisco Nexus 9300, 9500 i 9800 od przełączników kampusowych Catalyst 9000 pod kątem architektury ASIC, potoku cut-through vs store-and-forward, modularności systemu OS i doboru domeny.',
      overview:
        'Choć zarówno **Cisco Nexus 9000/9800**, jak i **Catalyst 9000** wykorzystują nowoczesne programowalne układy ASIC, zostały zaprojektowane dla odmiennych domen awarii i profili ruchu. Platformy Nexus działają pod kontrolą **NX-OS** w modularnym modelu procesów Linux połączonym z układami **Cloud Scale** (lub **Silicon One** w Nexus 9800 oraz wybranych modelach 9300-400G/800G) ASIC, zoptymalizowanymi pod submikrosekundowe przełączanie cut-through w fabrykach East-West, wysoką gęstość portów 25G/100G/400G/800G, VXLAN EVPN i kierunkowy przepływ powietrza w szafach. **Catalyst 9000** działa na **IOS-XE** z układami **UADP** pod kampusowe PoE/UPOE+, fizyczny StackWise, głębokie kolejki QoS i SD-Access LISP/CTS.',
      keyConcepts: [
        {
          term: 'Architektura procesów NX-OS vs IOS-XE',
          detail: 'NX-OS izoluje protokoły (`bgp`, `ospf`, `l2fm`, `ethpm`, `nve`) w oddzielnych procesach przestrzeni użytkownika Linux komunikujących się przez MTS (Message and Transaction Service) i PSS (Persistent Storage Service), umożliwiając restart pojedynczych demonów oraz ISSU na wspieranym sprzęcie. IOS-XE uruchamia zunifikowany `iosd` nad jądrem Linux ze sterownikami FED/QFP dla modularności kampusowo-WAN.'
        },
        {
          term: 'Cloud Scale / Silicon One vs UADP',
          detail: 'Układy Cloud Scale w Nexus stawiają na ultraniskie opóźnienia cut-through, wysoką skalę tablic MAC/host/VXLAN oraz współdzielone dynamiczne bufory (~40 MB w wielu modelach 9300 ToR, większe w wariantach GX/R). Układy Catalyst UADP optymalizują elastyczny NetFlow, znakowanie TrustSec SGT, głęboki hierarchiczny QoS oraz 802.3bt PoE.'
        },
        {
          term: 'Granice domen i unikanie antywzorców',
          detail: 'Wdrożenie Catalyst 9300/9500 w gęstym centrum danych East-West spine/leaf wprowadza sprzężenie płaszczyzny sterowania StackWise i mniejszy radix 100G/400G; z kolei typowy Nexus 9300 ToR w szafie kampusowej nie ma PoE (poza niszowymi SKU FX3P) ani integracji 802.1X/SD-Access.'
        }
      ],
      architectureDetails: [
        {
          title: 'Role w portfolio Nexus 9300 / 9500 / 9800',
          detail: '**Nexus 9300** pełni role stałych przełączników 1RU/2RU/4RU leaf, border-leaf i kompaktowych spine (1G/10G/25G/100G/400G). **Nexus 9500** (9504/9508/9516) oferuje modularne obudowy EoR/agregacyjne i spine 100G/400G z redundantnymi Supervisorami i modułami Fabric. **Nexus 9800** (9804/9808) celuje w hiperskalowe wdrożenia AI/ML oraz 400G/800G spine na układach Cisco Silicon One zamiast Cloud Scale.'
        },
        {
          title: 'Tryb przełączania i rozbieżność funkcji',
          detail: 'Przełączniki Nexus domyślnie pracują w trybie **cut-through** przy zgodnych prędkościach wejścia i wyjścia, omijając buforowanie całej ramki aż do wystąpienia przeciążenia lub różnicy prędkości. Do aktywnego dual-homingu Nexus używa **vPC (Virtual PortChannel)** z niezależnymi płaszczyznami sterowania, podczas gdy Catalyst stosuje StackWise lub StackWise Virtual (SVL) ze wspólną płaszczyzną sterowania.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj identyczności funkcji NX-OS i IOS-XE ani rozmiarów tablic sprzętowych pomiędzy seriami Nexus 9300, 9500 i 9800. Funkcje takie jak MACsec, FCoE, PTP boundary clock, optyka 400G ZR+ czy tryb ACI zależą ściśle od konkretnego SKU i generacji ASIC; przed zakupem lub połączeniem domen Catalyst i Nexus zweryfikuj Cisco Nexus 9000 Release Notes i macierz zgodności sprzętowej.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Podczas migracji na granicy kampus–DC lub wymiany sprzętu utrzymuj dotychczasowe uplinki Catalyst/agregacji na odseparowanych VRF L3 lub izolowanych przejściowych VLAN-ach z jawnym STP root-guard i timerami BFD. Zachowaj punkty kontrolne (`checkpoint pre-migration`), aby wycofanie wymagało jedynie `rollback running-config checkpoint pre-migration` lub przywrócenia członków port-channel.'
        }
      ],
      cliTitles: [
        'Sprawdzenie sprzętu Nexus, modułów i procesów NX-OS (Simulated evidence)',
        'Audyt trybu Cut-Through, domeny vPC i włączonych funkcji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show module` identyfikuje dokładny SKU obudowy/karty liniowej Nexus 9300/9500, `show switching-mode` potwierdza przełączanie `Cut-Through`, a `show system internal mts buffers summary` potwierdza brak zablokowanych kolejek IPC między modularnymi procesami NX-OS.',
      comparisonTable: {
        title: 'Macierz porównawcza Cisco Nexus 9300/9500/9800 vs Catalyst 9000',
        headers: ['Wymiar', 'Catalyst 9000 (9300/9500/9600)', 'Nexus 9300 / 9500', 'Nexus 9800 (9804/9808)'],
        rows: [
          ['System operacyjny', 'Cisco IOS-XE (zunifikowany iosd + FED)', 'Cisco NX-OS (modularne procesy Linux)', 'Cisco NX-OS (modularne procesy Linux)'],
          ['Główna rodzina ASIC', 'Cisco UADP (2.0 / 3.0)', 'Cloud Scale ASIC (lub -R Jericho/Ramon)', 'Cisco Silicon One'],
          ['Domena docelowa', 'Kampusowy Access / Core', 'Data Center Leaf / Border / Spine', 'Hiperskalowy / AI-ML 400G/800G Spine'],
          ['Model dual-homing', 'StackWise / StackWise Virtual (SVL)', 'vPC (rozdzielony control plane) lub EVPN MH', 'EVPN / L3 ECMP Clos Spine'],
          ['Domyślne przełączanie', 'Store-and-Forward (QoS kampusowy)', 'Cut-Through (zgodne prędkości portów)', 'Cut-Through / fabryka komórkowa high-radix']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Polecenia kampusowe StackWise lub Catalyst QoS zawodzą albo zachowują się nieoczekiwanie na nowo wdrożonych Nexus 9300 ToR',
          causes: [
            'Zespół zastosował nawyki z IOS-XE (oczekując wspólnego control plane StackWise zamiast rozdzielonego vPC lub makr Auto-QoS).',
            'Włączony STP Bridge Assurance lub niezgodny `spanning-tree port type` na styku Catalyst–Nexus.'
          ],
          resolution: [
            'Zweryfikuj `show vpc consistency-parameters global` oraz izolację vPC peer-keepalive i peer-link zamiast traktowania par vPC jak jednego stosu.',
            'Standaryzuj styki DC–kampus jako czyste trasowane łącza L3 ECMP (`no switchport`) wszędzie tam, gdzie rozciąganie L2 nie jest wymagane.'
          ]
        },
        {
          symptom: 'Wysokie opóźnienia lub nieoczekiwane odrzucenia tail-drop na portach o mieszanych prędkościach 100G-do-10G w porównaniu z przepływami 100G-do-100G',
          causes: [
            'Różnica prędkości między uplinkiem wejściowym 100G a portem serwerowym 10G/25G wymusza przejście z cut-through na store-and-forward.',
            'Wyczerpanie współdzielonego bufora podczas nagłych skoków ruchu storage lub telemetrii typu many-to-one.'
          ],
          resolution: [
            'Sprawdź ścieżki ze zmianą prędkości poprzez `show switching-mode` oraz `show queuing interface ethernet 1/1`.',
            'Włącz AFD/ECN lub zmodernizuj karty NIC serwerów do 25G/100G, aby zmniejszyć dysproporcję prędkości i czas zalegania w buforze.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Cisco utrzymuje osobne linie Nexus (NX-OS) i Catalyst (IOS-XE) zamiast jednej platformy sprzętowej wszędzie?',
          a: 'B1-B2: Centra danych i sieci kampusowe mają przeciwstawne wymagania co do prędkości, buforowania, PoE i redundancji. Szczegóły Senior: Układy Nexus Cloud Scale i Silicon One optymalizują submikrosekundowe opóźnienia cut-through, gęstość 25G/100G/400G/800G, VXLAN EVPN i rozdzielony control plane vPC, podczas gdy Catalyst UADP optymalizuje PoE/UPOE+, StackWise, TrustSec SGT/SD-Access i rozbudowany kampusowy QoS.'
        },
        {
          q: 'Czym izolacja procesów NX-OS różni się od IOS-XE podczas awarii demona BGP lub L2?',
          a: 'B1-B2: NX-OS uruchamia każdy protokół w osobnym procesie Linux, dzięki czemu awaria jednego demona nie zatrzymuje całego przełącznika. Szczegóły Senior: W NX-OS demony takie jak `bgp`, `l2fm` i `ethpm` komunikują się przez MTS, podczas gdy przełączanie sprzętowe działa dalej na układzie Cloud Scale ASIC; w Catalyst IOS-XE protokoły sterujące działają wewnątrz jednego procesu `iosd`.'
        },
        {
          q: 'Kiedy warto wybrać Nexus 9800 zamiast Nexus 9500 w warstwie spine centrum danych?',
          a: 'B1-B2: Nexus 9800 jest przeznaczony do ultragęstych warstw spine 400G i 800G, takich jak klastry AI/ML. Szczegóły Senior: Podczas gdy Nexus 9500 (do 9516) z kartami `-GX` obsługuje korporacyjne warstwy spine 100G/400G, Nexus 9800 wykorzystuje układy Silicon One dla olbrzymiego radixu 400G/800G, wyższych budżetów zasilania/chłodzenia oraz wielkoskalowych fabryk Clos.'
        },
        {
          q: 'Dlaczego bezpośrednie podłączenie uplinku 100G do portu serwerowego 10G niweluje zaletę niskich opóźnień cut-through w Nexus?',
          a: 'B1-B2: Wolniejszy port wyjściowy zmusza przełącznik do odebrania i zbuforowania całego pakietu przed wysłaniem go dalej. Szczegóły Senior: Przełączanie cut-through działa wyłącznie przy równych prędkościach wejścia i wyjścia (lub wolniejszym wejściu). Przy redukcji z 100G na 10G układ Cloud Scale ASIC przechodzi w tryb store-and-forward i absorbuje opóźnienie serializacji we współdzielonym buforze.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie granic portfolio i OS — Nexus vs Catalyst',
        objectives: [
          'Przyporządkować 4 warstwy sieci korporacyjnej (szafa kampusowa, rdzeń kampusu, DC Leaf/Spine, AI 400G Spine) do właściwych rodzin Nexus/Catalyst',
          'Zweryfikować separację procesów NX-OS, tryb cut-through i parametry możliwości sprzętowych'
        ],
        steps: [
          'Udokumentuj układ ASIC przełączania, rodzinę systemu OS i mechanizm redundancji wielo-obudowowej dla Catalyst 9300, Nexus 93180YC-FX3, Nexus 9508 i Nexus 9808.',
          'Sprawdź `show processes`, `show module` oraz `show switching-mode` na węźle laboratoryjnym NX-OS i wskaż 5 niezależnych demonów płaszczyzny sterowania.',
          'Zaprojektuj granicę L3 między rdzeniem Catalyst 9500 a parą border-leaf Nexus 9300 z użyciem łączy P2P `/31` i BGP bez rozciągania STP między domenami.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. nx5d2a-hw-n9k-fixed-vs-modular
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-n9k-fixed-vs-modular',
    {
      title: 'Архітектура фіксованих (Nexus 9300) проти модульних (Nexus 9500) платформ Nexus 9000',
      designBrief:
        'Оцініть фіксовані комутатори Nexus 9300 порівняно з модульними шасі Nexus 9500 без midplane за внутрішнім шляхом пакетів, доменами відмови, живленням/охолодженням та економікою Clos leaf-spine.',
      overview:
        'Вибір між **фіксованими Nexus 9300** і **модульними шасі Nexus 9500** (9504, 9508, 9516) визначає радіус відмови ЦОД, кабельну топологію та ризики оновлень. Фіксовані Nexus 9300 інтегрують один або два Cloud Scale ASIC безпосередньо на системній платі разом із x86 CPU у корпусах 1RU–4RU, забезпечуючи просту одноетапну комутацію та малий радіус ураження. Модульні Nexus 9500 відокремлюють передні **Line Cards** від задніх **Fabric Modules** через **ортогональне зʼєднання без midplane**, масштабуючи щільність портів на юніт за рахунок багатоетапної коміркової комутації та спільної інфраструктури шасі.',
      keyConcepts: [
        {
          term: 'Одноетапний фіксований проти багатоетапного модульного шляху даних',
          detail: 'Більшість 1RU Nexus 9300 ToR комутують пакети через один локальний Cloud Scale ASIC за один прохід із рівномірною низькою затримкою. У Nexus 9500 трафік між різними Line Cards проходить шлях: вхідна LC -> ортогональний розʼєм -> задні Fabric Modules -> вихідна LC, що залежить від справності FM і балансування VoQ.'
        },
        {
          term: 'Ортогональна конструкція без midplane (Nexus 9500)',
          detail: 'На відміну від старих шасі з пасивним мідним midplane, який обмежує повітряний потік і апгрейди SerDes, Nexus 9500 зʼєднує передні лінійні карти напряму із задніми ортогональними Fabric Modules, покращуючи охолодження спереду назад і дозволяючи заміну fabric-модулів до 400G (`-FM-G`).'
        },
        {
          term: 'Радіус ураження та економіка Clos leaf-spine',
          detail: 'Сучасні фабрики Clos часто віддають перевагу фіксованим високорадіусним 100G/400G spine Nexus 9300 (наприклад, 9336C-FX2, 9364C-GX) замість великих модульних шасі 9508/9516, оскільки втрата одного фіксованого spine забирає лише 1/N шляхів ECMP і коштує дешевше за живленням, місцем у стійці та ЗІП.'
        }
      ],
      architectureDetails: [
        {
          title: 'Резервування Supervisor і радіус відмови під час перезавантаження',
          detail: 'Nexus 9300 має один x86 CPU керування на шасі — оновлення ОС або перезавантаження ядра вимикають весь комутатор (компенсується резервуванням vPC або ECMP-пірів). Nexus 9500 підтримує два активний/резервний Supervisors із SSO та ISSU на сумісних комбінаціях, хоча оновлення EPLD чи збої живлення шасі лишаються спільним ризиком.'
        },
        {
          title: 'Ємність Fabric і масштабування слотів Line Card',
          detail: 'У Nexus 9500 пропускна здатність на слот безпосередньо визначається кількістю та поколінням встановлених Fabric Modules (до 6 задніх FM у 9504/9508/9516). Експлуатація 9508 із меншою кількістю FM, ніж вимагає лінійна карта, перепідписує fabric або не дозволяє карті вийти на повну швидкість лінії.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перед встановленням шасі Nexus 9500 у комерційному чи корпоративному ЦОД перевірте навантаження на підлогу (повністю укомплектований 9508/9516 швидко перевищує типові ліміти ваги шафи), високоамперні лінії живлення 208V/240V та сувору відповідність покоління Line Card (`-EX`/`-FX`/`-GX`) і Fabric Module (`-FM-E`/`-FM-E2`/`-FM-G`). Змішування несумісних поколінь утримує карти у стані `powered-dn` або `failure`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час міграції навантажень із модульних End-of-Row шасі 9500 до розподілених фіксованих 9300 leaf-spine обʼєднуйте дві топології через L3 BGP ECMP транки або тимчасові міграційні лінки vPC із чіткими політиками BGP AS-Path / route-tag. Перемикайте двогомування серверів між старим і новим рівнями лише в межах контрольованого вікна змін для миттєвого повернення портів на карту 9500.'
        }
      ],
      cliTitles: [
        'Аудит слотів модульного шасі Nexus 9500, Fabric Modules та резервування живлення (Simulated evidence)',
        'Перевірка ASIC фіксованого Nexus 9300 та резервованого Spine ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на модульному шасі 9508 `show module` показує `active *` і `ha-standby` Supervisors та всі встановлені fabric-модулі `-FM-` у стані `ok`; на фіксованому 93180YC-FX3 `show ip route` демонструє рівноважні шляхи ECMP через незалежні вузли spine.',
      comparisonTable: {
        title: 'Порівняння фіксованого Nexus 9300 проти модульного Nexus 9500',
        headers: ['Параметр', 'Nexus 9300 фіксований (1RU–4RU)', 'Nexus 9500 модульний (9504/9508/9516)'],
        rows: [
          ['Внутрішній шлях даних', 'Одноплатний ASIC (1–2 ASIC)', 'Передня LC <-> Ортогональні задні FM'],
          ['Резервування Supervisor', 'Один CPU (опора на vPC/ECMP)', 'Подвійні Active/Standby Supervisors (SSO)'],
          ['Кабельна топологія', 'Top-of-Rack (короткі DAC/AOC)', 'End-of-Row / агрегація Spine'],
          ['Радіус ураження при ТО', '1 комутатор (ізольований leaf або 1 spine)', 'Спільне шасі (живлення, SC, ПЗ/EPLD)'],
          ['Габарити та живлення', 'Компактний (1RU–4RU, стандартні PDU)', 'Важкий (7RU–21RU, потужні 208V/HVDC)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Щойно встановлена лінійна карта Nexus 9500 лишається у стані `powered-dn` або `fail` після завантаження шасі',
          causes: [
            'Встановлені Fabric Modules не відповідають поколінню ASIC лінійної карти (наприклад, карта `-GX` у шасі лише з `-FM-E`).',
            'Недостатній бюджет потужності PSU або режим `power redundancy-mode` не дозволяє увімкнути додатковий слот.'
          ],
          resolution: [
            'Виконайте `show module` та `show system internal module <slot> info`, щоб перевірити попередження про апаратну несумісність.',
            'Перевірте доступну потужність у `show environment power` та переконайтеся, що всі необхідні модулі `-FM-E2` або `-FM-G` вставлені та онлайн.'
          ]
        },
        {
          symptom: 'Асиметрична затримка або втрати на одному шасі Nexus 9500 між різними лінійними картами при чистому локальному трафіку в межах однієї LC',
          causes: [
            'Один або кілька задніх Fabric Modules вийшли з ладу або нещільно зафіксовані, зменшуючи міжслотову пропускну здатність.',
            'Помилки CRC/лінка на внутрішніх лініях SerDes між LC і FM.'
          ],
          resolution: [
            'Перевірте `show module` на наявність офлайн/деградованих слотів FM (слоти 21–26) та перегляньте `show hardware internal fabric-errors`.',
            'Перевстановіть або замініть несправний Fabric Module й перевірте відновлення балансу в `show hardware capacity fabric-utilization`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому сучасні архітектури Clos часто віддають перевагу фіксованим spine Nexus 9300 замість великих модульних шасі Nexus 9500?',
          a: 'B1-B2: Кілька фіксованих spine зменшують радіус відмови та потребують менше живлення й місця, ніж гігантські модульні шасі. Детальніше рівня Senior: За наявності 4 або 8 фіксованих 100G/400G 9300 spine (наприклад, 9336C-FX2 або 9364C-GX) втрата чи оновлення одного вузла забирає лише 12.5%–25% ємності фабрики замість 50% у парі шасі 9508, усуваючи багатоетапний fabric і важке EoR-кабелювання.'
        },
        {
          q: 'Яку проблему вирішила Cisco за допомогою ортогональної архітектури без midplane у Nexus 9500?',
          a: 'B1-B2: Прибирання пасивного midplane відкрило прямий потік повітря та пряме зʼєднання лінійних карт із fabric-модулями. Детальніше рівня Senior: Традиційні мідні midplane створюють теплові перешкоди й обмежують зростання швидкості SerDes. Пряме ортогональне стикування передніх LC із задніми FM покращило охолодження спереду назад і дозволило оновити шасі 9500 з 40G/100G (`-FM-E`) до 400G (`-FM-G`) без заміни металевого корпусу.'
        },
        {
          q: 'Чи захищають подвійні Supervisors на Nexus 9500 від втрат пакетів при виході з ладу активного Fabric Module?',
          a: 'B1-B2: Ні, Supervisors керують control plane та маршрутизацією, а реальні пакети даних між картами переносять Fabric Modules. Детальніше рівня Senior: Подвійні Supervisors забезпечують лише SSO-резервування control plane, а не ємність матриці комутації. Відмова Fabric Module пропорційно зменшує міжслотову смугу (або спричиняє мікровтрати до перебудови VoQ на решту FM), хоча локальна комутація всередині однієї LC не страждає.'
        },
        {
          q: 'Коли модульний Nexus 9500 усе ще залишається правильним вибором замість фіксованих 9300?',
          a: 'B1-B2: Коли проєкт End-of-Row потребує дуже високої щільності портів 10G/25G/100G в одному логічному пристрої або глибоких буферів `-R`. Детальніше рівня Senior: Підприємства, що мігрують існуючу кабельну систему EoR, потребують 400+ мідних/оптичних портів в одному шасі або глибокобуферних карт `-R`/`-R2` для WAN/DCI таблиць маршрутизації, часто обґрунтовано обирають шасі 9504/9508.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок фіксованого Spine Pod проти модульного ядра 9508',
        objectives: [
          'Порівняти юніти у стійці, живлення, кабелювання та радіус відмови між 4x фіксованими spine Nexus 9336C-FX2 та 2x модульними spine Nexus 9508',
          'Розрахувати необхідну кількість Fabric Modules для неблокуючої пропускної здатності лінійних карт 100G/400G'
        ],
        steps: [
          'Проінвентаризуйте 48 ToR leaf-комутаторів, кожен із яких потребує 4x 100G аплінки (загалом 192x 100G порти на рівні spine).',
          'Спроєктуйте Варіант A (4x фіксовані spine Nexus 9336C-FX2) проти Варіанта B (2x шасі Nexus 9508 із картами 9736C-FX) та порівняйте кількість RU, ліній живлення PSU і вплив втрати одного вузла (25% проти 50% ємності).',
          'Задокументуйте точну кількість слотів FM у Варіанті B для уникнення перепідписки fabric.'
        ]
      }
    },
    {
      title: 'Architektura stała (Nexus 9300) vs modularna (Nexus 9500) w serii Nexus 9000',
      designBrief:
        'Oceń przełączniki stałe Nexus 9300 względem obudów modularnych Nexus 9500 bez midplane pod kątem wewnętrznych ścieżek danych, domen awarii, zasilania/chłodzenia oraz ekonomiki Clos leaf-spine.',
      overview:
        'Wybór między **stałymi przełącznikami Nexus 9300** a **modularnymi obudowami Nexus 9500** (9504, 9508, 9516) kształtuje domeny awarii centrum danych, okablowanie oraz ryzyko aktualizacji. Stałe Nexus 9300 integrują jeden lub dwa układy Cloud Scale ASIC bezpośrednio na płycie głównej z procesorem x86 w obudowach 1RU–4RU, dając proste przełączanie jednoetapowe i mały promień rażenia. Modularne Nexus 9500 rozdzielają przednie **Line Cards** od tylnych **Fabric Modules** poprzez **bezmidplane’owe połączenie ortogonalne**, zwiększając gęstość portów na jednostkę szafy kosztem wieloetapowego przełączania komórkowego i wspólnej infrastruktury obudowy.',
      keyConcepts: [
        {
          term: 'Jednoetapowa stała vs wieloetapowa modularna ścieżka danych',
          detail: 'Większość przełączników 1RU Nexus 9300 ToR kieruje pakiety przez pojedynczy układ Cloud Scale ASIC w jednym przebiegu z jednolitym niskim opóźnieniem. W Nexus 9500 ruch między różnymi kartami liniowymi przechodzi przez: wejściowa LC -> złącze ortogonalne -> tylne Fabric Modules -> wyjściowa LC, wymagając sprawnych FM i zrównoważonego harmonogramowania VoQ.'
        },
        {
          term: 'Konstrukcja ortogonalna bez midplane (Nexus 9500)',
          detail: 'W przeciwieństwie do starszych obudów z pasywnym miedzianym midplane ograniczającym przepływ powietrza i prędkość SerDes, Nexus 9500 łączy przednie karty liniowe bezpośrednio z tylnymi ortogonalnymi Fabric Modules, poprawiając chłodzenie przód-tył oraz umożliwiając wymianę modułów fabric aż do 400G (`-FM-G`).'
        },
        {
          term: 'Promień rażenia i ekonomika Clos leaf-spine',
          detail: 'Współczesne fabryki Clos często preferują stałe wysokoradixowe spine 100G/400G Nexus 9300 (np. 9336C-FX2, 9364C-GX) zamiast dużych obudów 9508/9516, ponieważ awaria jednego stałego spine odbiera tylko 1/N ścieżek ECMP i kosztuje mniej w zasilaniu, miejscu w szafie oraz zapasach.'
        }
      ],
      architectureDetails: [
        {
          title: 'Redundancja Supervisor i promień awarii przy restarcie',
          detail: 'Nexus 9300 polega na pojedynczym CPU x86 na obudowę — aktualizacja OS lub restart jądra wyłącza cały przełącznik (mitygowane przez redundancję vPC lub ECMP). Nexus 9500 obsługuje dwa nadmiarowe Supervisors (Active/Standby) dla SSO oraz ISSU w wspieranych zestawieniach, choć aktualizacje EPLD lub awarie zasilania obudowy pozostają wspólnym ryzykiem.'
        },
        {
          title: 'Wydajność Fabric i skalowanie slotów Line Card',
          detail: 'W Nexus 9500 przepustowość na slot zależy bezpośrednio od liczby i generacji zainstalowanych Fabric Modules (do 6 tylnych FM w 9504/9508/9516). Praca obudowy 9508 z mniejszą liczbą FM niż wymaga karta liniowa powoduje nadsubskrypcję fabric lub brak pełnej prędkości liniowej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Przed wdrożeniem obudowy Nexus 9500 w kolokacji lub własnym DC zweryfikuj nośność podłogi (w pełni obsadzony 9508/9516 szybko przekracza typowe limity wagowe szaf), zasilanie wysokoprądowe 208V/240V oraz ścisłą zgodność generacji Line Card (`-EX`/`-FX`/`-GX`) i Fabric Module (`-FM-E`/`-FM-E2`/`-FM-G`). Mieszanie niezgodnych generacji utrzymuje karty w stanie `powered-dn` lub `failure`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Podczas migracji obciążeń z modularnych obudów End-of-Row 9500 do rozproszonych stałych podów 9300 leaf-spine połącz obie topologie łączami L3 BGP ECMP lub tymczasowymi linkami vPC z jawnymi politykami BGP AS-Path / route-tag. Przełączaj dual-homing serwerów między starą i nową warstwą wyłącznie w kontrolowanym oknie serwisowym, aby móc natychmiast wrócić na porty karty 9500.'
        }
      ],
      cliTitles: [
        'Audyt slotów obudowy modularnej Nexus 9500, Fabric Modules i redundancji zasilania (Simulated evidence)',
        'Sprawdzenie ASIC stałego Nexus 9300 oraz redundantnego Spine ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): w modularnym 9508 `show module` pokazuje `active *` i `ha-standby` Supervisors oraz wszystkie moduły fabric `-FM-` jako `ok`; w stałym 93180YC-FX3 `show ip route` potwierdza równokosztowe ścieżki ECMP przez niezależne węzły spine.',
      comparisonTable: {
        title: 'Porównanie stałego Nexus 9300 vs modularnego Nexus 9500',
        headers: ['Atrybut', 'Nexus 9300 stały (1RU–4RU)', 'Nexus 9500 modularny (9504/9508/9516)'],
        rows: [
          ['Wewnętrzna ścieżka danych', 'Jednopłytowy ASIC (1–2 układy)', 'Przednia LC <-> Ortogonalne tylne FM'],
          ['Redundancja Supervisor', 'Pojedynczy CPU (oparcie na vPC/ECMP)', 'Podwójne Active/Standby Supervisors (SSO)'],
          ['Topologia okablowania', 'Top-of-Rack (krótkie DAC/AOC)', 'End-of-Row / agregacja Spine'],
          ['Promień prac serwisowych', '1 przełącznik (izolowany leaf lub 1 spine)', 'Wspólna obudowa (zasilanie, SC, OS/EPLD)'],
          ['Gabaryty i zasilanie', 'Kompaktowy (1RU–4RU, zwykłe PDU)', 'Ciężki (7RU–21RU, zasilanie 208V/HVDC)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowo włożona karta liniowa Nexus 9500 pozostaje w stanie `powered-dn` lub `fail` po uruchomieniu obudowy',
          causes: [
            'Zainstalowane Fabric Modules nie pasują do generacji ASIC karty liniowej (np. karta `-GX` w obudowie z modułami `-FM-E`).',
            'Niewystarczający budżet mocy PSU lub tryb `power redundancy-mode` nie pozwala zasilić kolejnego slotu.'
          ],
          resolution: [
            'Uruchom `show module` i `show system internal module <slot> info`, aby sprawdzić komunikaty niezgodności sprzętowej.',
            'Zweryfikuj dostępną moc w `show environment power` i upewnij się, że wszystkie wymagane moduły `-FM-E2` lub `-FM-G` są poprawnie osadzone i online.'
          ]
        },
        {
          symptom: 'Asymetryczne opóźnienia lub utrata pakietów na jednej obudowie Nexus 9500 między kartami liniowymi przy czystym ruchu wewnątrz tej samej LC',
          causes: [
            'Jeden lub więcej tylnych Fabric Modules uległo awarii bądź nie jest dociśniętych, co redukuje przepustowość między slotami.',
            'Błędy CRC/łącza na wewnętrznych liniach SerDes między LC a FM.'
          ],
          resolution: [
            'Sprawdź `show module` pod kątem nieaktywnych/zdegradowanych slotów FM (sloty 21–26) i przeanalizuj `show hardware internal fabric-errors`.',
            'Dociśnij lub wymień uszkodzony Fabric Module i potwierdź przywrócenie równowagi w `show hardware capacity fabric-utilization`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nowoczesne architektury Clos często preferują stałe spine Nexus 9300 zamiast dużych obudów modularnych Nexus 9500?',
          a: 'B1-B2: Wiele stałych spine zmniejsza promień awarii oraz zużywa mniej prądu i miejsca w szafie niż ogromne obudowy modularne. Szczegóły Senior: Przy 4 lub 8 stałych przełącznikach spine 100G/400G 9300 (np. 9336C-FX2 czy 9364C-GX) utrata lub aktualizacja jednego spine odbiera tylko 12.5%–25% pojemności fabryki zamiast 50% w parze obudów 9508, eliminując wieloetapowy fabric i ciężkie okablowanie EoR.'
        },
        {
          q: 'Jaki problem rozwiązało Cisco dzięki architekturze ortogonalnej bez midplane w Nexus 9500?',
          a: 'B1-B2: Usunięcie pasywnego midplane otworzyło prosty przepływ powietrza i bezpośrednie łączenie kart liniowych z modułami fabric. Szczegóły Senior: Tradycyjne miedziane midplane tworzą bariery termiczne i blokują wzrost prędkości SerDes. Bezpośrednie ortogonalne połączenie przednich LC z tylnymi FM poprawia chłodzenie przód-tył i pozwoliło rozbudować obudowy 9500 z 40G/100G (`-FM-E`) do 400G (`-FM-G`) bez wymiany samej szafy.'
        },
        {
          q: 'Czy posiadanie podwójnych Supervisorów w Nexus 9500 chroni przed utratą pakietów przy awarii aktywnego Fabric Module?',
          a: 'B1-B2: Nie, Supervisori obsługują płaszczyznę sterowania i routing, natomiast pakiety danych między kartami przenoszą moduły Fabric. Szczegóły Senior: Podwójne Supervisori zapewniają wyłącznie redundancję SSO płaszczyzny sterowania, a nie przepustowość matrycy przełączającej. Awaria Fabric Module proporcjonalnie obniża pasmo międzyslotowe (lub powoduje krótkie zakłócenie przed przeplanowaniem VoQ na pozostałe FM), choć przełączanie wewnątrz jednej LC pozostaje nienaruszone.'
        },
        {
          q: 'Kiedy modularny Nexus 9500 wciąż jest właściwszym wyborem niż stałe przełączniki 9300?',
          a: 'B1-B2: Gdy projekt End-of-Row wymaga bardzo dużej gęstości portów 10G/25G/100G w jednym urządzeniu logicznym lub kart głębokobuforowych `-R`. Szczegóły Senior: Przedsiębiorstwa migrujące istniejące okablowanie EoR, potrzebujące 400+ portów miedzianych/światłowodowych w jednej obudowie lub wymagające głębokobuforowych kart `-R`/`-R2` pod tabele routingu WAN/DCI nadal zasadnie wybierają obudowy 9504/9508.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wymiarowanie stałego Spine Pod vs modularnego rdzenia 9508',
        objectives: [
          'Porównać miejsce w szafie, zasilanie, okablowanie i promień awarii między 4x stałymi spine Nexus 9336C-FX2 a 2x modularnymi spine Nexus 9508',
          'Obliczyć wymaganą liczbę Fabric Modules dla nieblokującej przepustowości kart liniowych 100G/400G'
        ],
        steps: [
          'Zinwentaryzuj 48 przełączników leaf ToR wymagających po 4x uplinki 100G (łącznie 192 porty 100G na warstwie spine).',
          'Porównaj Opcję A (4x stałe spine Nexus 9336C-FX2) z Opcją B (2x obudowy Nexus 9508 z kartami 9736C-FX) pod kątem liczby RU, zasilaczy PSU i skutku awarii jednego węzła (25% vs 50% pojemności).',
          'Udokumentuj dokładną liczbę slotów FM potrzebną w Opcji B, aby uniknąć nadsubskrypcji fabric.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. nx5d2a-hw-n9300-vs-n9500-internals
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-n9300-vs-n9500-internals',
    {
      title: 'Внутрішні відмінності поколінь Nexus 9300 (EX/FX/FX2/FX3/GX/GX2) та Nexus 9500',
      designBrief:
        'Розрізняйте покоління ASIC Cloud Scale у Nexus 9300 (EX, FX, FX2, FX3, GX, GX2) та сімейства лінійних карт/fabric-модулів Nexus 9500 за MACsec, PTP-синхронізацією, 400G, буферами та підтримкою релізів NX-OS.',
      overview:
        'Не всі комутатори Nexus 9000 мають однаковий кристал, буфери чи апаратні функції. У поколіннях **EX**, **FX**, **FX2**, **FX3**, **GX** та **GX2** серії Nexus 9300 — і відповідних картах `-EX`/`-FX`/`-GX` для Nexus 9500 — Cisco розвинула Cloud Scale ASIC від першого покоління 10G/25G/100G до мультитерабітних фабрик 400G/800G із вбудованим апаратним **MACsec**, **IEEE 1588v2 PTP**, **FC/FCoE** (на окремих моделях FX) та **розширеними рушіями телеметрії й таблиць потоків**. Ставлення до цих поколінь як до взаємозамінних спричиняє відмови функцій, несумісність оптики та передчасне досягнення End-of-Software-Maintenance.',
      keyConcepts: [
        {
          term: 'Еволюція EX проти FX/FX2/FX3 (10G/25G/100G)',
          detail: '**EX** запровадив перше покоління Cloud Scale (~40 MB буфер) для 10/25G/100G, але не має апаратного MACsec на базових SKU на кшталт 93180YC-EX і впирається у старі стелі релізів NX-OS. **FX/FX2** додали вбудований Cloud Scale MACsec на всіх портах, глибшу телеметрію й підтримку FCoE на 93180YC-FX. **FX3** (наприклад, 93180YC-FX3, 93108TC-FX3P) додав апаратну точність SyncE/PTP та сучасну лінійку підтримки NX-OS 10.4(x).'
        },
        {
          term: 'Покоління GX і GX2 (100G/400G Spine та високощільний Leaf)',
          detail: '**GX** (наприклад, 9316D-GX, 9364C-GX, 93600CD-GX) принесли нативний 400G QSFP-DD (клас 12.8 Tbps, 40–80 MB буфер залежно від SKU), тоді як **GX2** (наприклад, 9332D-GX2B, 9364D-GX2A) масштабувались до 25.6 Tbps (32/64x 400G) на Cloud Scale Gen4 з апаратним MACsec і більшим масштабом таблиць пересилання.'
        },
        {
          term: 'Лінійні карти Nexus 9500 та відмінність глибокобуферних -R/-R2',
          detail: 'Стандартні карти 9500 `-EX`, `-FX` та `-GX` використовують Cloud Scale ASIC у парі з fabric-модулями `-FM-E`/`-FM-E2`/`-FM-G`. Натомість платформи `-R` та `-R2` (наприклад, 9636C-R / 96136YC-R з `-FM-R`) використовують мультигігабайтні глибокобуферні VoQ-чіпи Merchant+ для масштабу WAN/DCI маршрутизації, а не для cut-through комутації Cloud Scale.'
        }
      ],
      architectureDetails: [
        {
          title: 'Апаратна матриця MACsec, PTP та FCoE',
          detail: 'Апаратний лінійний **MACsec (802.1AE)** відсутній на стандартних ToR серії EX (зокрема 93180YC-EX), наявний на FX/FX2/FX3/GX2 і залежить від конкретної моделі в серії GX/9500. Нативний FC/FCoE на портах SFP28 доступний на 93180YC-FX/FX3 (у межах підтримуваних матриць NX-OS), а апаратне тактування SyncE/Class-C PTP зʼявилося саме на поколінні FX3/GX.'
        },
        {
          title: 'Розбіжності підтримки релізів NX-OS і життєвого циклу EoL',
          detail: 'Перше покоління EX (наприклад, 93180YC-EX) досягло End-of-Sale і припиняє отримувати нові мажорні гілки NX-OS 10.4(x)/10.5(x) значно раніше за FX3 і GX2. Змішування leaf-комутаторів EX зі spine GX2 в одній фабриці VXLAN EVPN створює асиметричну фіксацію версій NX-OS і несумісні можливості NVE/телеметрії.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не копіюйте еталонну конфігурацію Nexus 93180YC-FX3 напряму на платформу EX чи `-R` без перевірки апаратної підтримки. Застосування непідтримуваних ключів MACsec, профілів PTP для FX3 або регіонів TCAM Cloud Scale на несумісному кристалі призводить до помилок коміту, тихих збоїв програмування в апаратне забезпечення або циклів вимушених перезавантажень.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Підтримуйте привʼязані до SKU базові шаблони конфігурації (`n9k-fx3`, `n9k-gx2`, `n9k-9508`) у Git/NDFC та перевіряйте апаратно-залежні функції (MACsec, PTP, нарізання TCAM, breakout) на ідентичному SKU в лабораторії чи на одному пілотному leaf перед розгортанням на всю фабрику, зберігаючи `checkpoint pre-asic-feature` для миттєвого відкату.'
        }
      ],
      cliTitles: [
        'Перевірка покоління ASIC, буфера та апаратних можливостей функцій (Simulated evidence)',
        'Перевірка апаратного штампування часу PTP та готовності інтерфейсів MACsec (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hardware internal dev-version` ідентифікує точну ревізію кристала Cloud Scale на 93180YC-FX3, `show hardware profile buffer` показує специфічний для SKU розподіл спільного буфера, а `show macsec mka session` / `show ptp brief` підтверджують апаратну роботу там, де вона підтримується.',
      comparisonTable: {
        title: 'Покоління Cloud Scale ASIC у Nexus 9300 (типові моделі)',
        headers: ['Покоління', 'Типові SKU', 'Макс. порти / клас фабрики', 'Спільний буфер (типово)', 'Ключова апаратна відмінність'],
        rows: [
          ['EX (Gen 1)', 'N9K-C93180YC-EX', '10/25G + 40/100G (3.6 Tbps)', '~40 MB спільний', 'Перший Cloud Scale ToR; без нативного MACsec; старіший EoS'],
          ['FX / FX2', 'N9K-C93180YC-FX / C9336C-FX2', '25G/100G (3.6–7.2 Tbps)', '~40 MB спільний', 'Нативний MACsec на всіх портах; FCoE на 93180YC-FX'],
          ['FX3', 'N9K-C93180YC-FX3 / C93108TC-FX3P', '10G/25G/100G (3.6 Tbps)', '~40 MB спільний', 'Апаратний SyncE/PTP; UPOE+ на FX3P; NX-OS 10.4+'],
          ['GX', 'N9K-C9316D-GX / C9364C-GX', '100G/400G (12.8 Tbps)', '40–80 MB (залежно від SKU)', 'Нативний 400G QSFP-DD; вищий масштаб і телеметрія'],
          ['GX2', 'N9K-C9332D-GX2B / C9364D-GX2A', '400G (клас 25.6 Tbps)', 'Специфічний Gen4', 'Високорадіусний 400G spine/leaf; нативний MACsec']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія MACsec MKA не піднімається або команда апаратного шифрування відхиляється на існуючому leaf Nexus 9300',
          causes: [
            'Комутатор належить до застарілої серії `-EX` (наприклад, 93180YC-EX), кристал якої не має вбудованих рушіїв MACsec.',
            'Несумісність оптики/DAC або режиму breakout із шифром MACsec (GCM-AES-256/128).'
          ],
          resolution: [
            'Уточніть точний PID шасі через `show inventory` і перевірте підтримку MACsec у даташиті SKU (FX/FX2/FX3/GX2 проти EX).',
            'На непідтримуваному обладнанні EX термінуйте шифрування на вищих вузлах FX3/GX2 або замініть ToR на сумісний SKU.'
          ]
        },
        {
          symptom: 'ISSU або оновлення NX-OS до 10.4(x) заблоковано у змішаній фабриці leaf-spine з EX та FX3',
          causes: [
            'Старіші платформи EX досягли межі підтримуваних релізів ПЗ і не можуть запускати ту саму цільову версію 10.4(x), що й FX3/GX2.',
            'Несумісна ревізія EPLD або Fabric Module у змішаному шасі 9500.'
          ],
          resolution: [
            'Перевірте Cisco Software Checker / NX-OS Release Notes для кожного SKU перед плануванням оновлення фабрики.',
            'Заплануйте заміну EX на FX3 перед стандартизацією цільової версії NX-OS 10.4(x).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Які найважливіші практичні відмінності між Nexus 93180YC-EX і Nexus 93180YC-FX3 у продуктивній мережі?',
          a: 'B1-B2: FX3 додає апаратний MACsec, точну синхронізацію часу та новіші релізи NX-OS, яких немає в EX. Детальніше рівня Senior: Попри однаковий форм-фактор 48x 10/25G SFP28 + 6x 40/100G QSFP28 і ~40 MB спільний буфер, FX3 підтримує лінійний апаратний MACsec, SyncE/IEEE 1588v2 PTP та сучасні гілки NX-OS 10.4(x)+, тоді як EX не має MACsec і досяг віх End-of-Sale/замороження ПЗ.'
        },
        {
          q: 'Чим лінійні карти Nexus 9500 `-R` / `-R2` архітектурно відрізняються від стандартних Cloud Scale карт `-EX`/`-FX`/`-GX`?',
          a: 'B1-B2: Карти серії `-R` використовують глибокі буфери пакетів і гігантські таблиці маршрутизації для WAN/DCI межі, а не cut-through комутацію Cloud Scale. Детальніше рівня Senior: Платформи `-R`/`-R2` побудовані на VoQ-кремнії Merchant+ із мультигігабайтними буферами та розширеною шкалою FIB/LPM (мільйони маршрутів) у парі з `-FM-R`, тоді як Cloud Scale `-EX`/`-FX`/`-GX` оптимізовані під субмікросекундний cut-through усередині ЦОД.'
        },
        {
          q: 'Чому не можна вставити 400G лінійну карту Nexus 9500 `-GX` у шасі 9508 зі старими fabric-модулями `-FM-E`?',
          a: 'B1-B2: Старіші fabric-модулі не мають потрібних ліній задньої шини та пропускної здатності для роботи з 400G картами. Детальніше рівня Senior: Кожне покоління лінійних карт 9500 вимагає відповідних швидкостей SerDes і формату комірок на задніх ортогональних модулях; карти `-GX` обовʼязково потребують `-FM-G` (і сумісних супервізорів SUP-A+/B+) для ініціалізації та передачі трафіку.'
        },
        {
          q: 'Чому архітектор має перевіряти конкретний SKU GX перед тим, як припускати однакову ємність буфера для всіх 400G Nexus 9300?',
          a: 'B1-B2: Різні моделі GX мають різний обʼєм буфера залежно від кількості ASIC і компонування портів. Детальніше рівня Senior: Наприклад, одночіповий 93600CD-GX несе ~40 MB спільного буфера, тоді як 9364C-GX має 80 MB на двох ASIC; припущення про однаковий буфер у всіх GX/GX2 призводить до помилок розрахунку запасу під мікроберсти на сховищах і AI leaf.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця можливостей SKU Cloud Scale та аудит оновлень',
        objectives: [
          'Провести аудит змішаного парку Nexus 9300/9500 щодо підтримки MACsec, PTP, 400G і NX-OS 10.4(x)',
          'Визначити вимоги заміни `-FM-E` на `-FM-G` у шасі 9508'
        ],
        steps: [
          'Порівняйте N9K-C93180YC-EX, N9K-C93180YC-FX3, N9K-C9364C-GX та N9K-C9332D-GX2B за чотирма вимогами: 400G аплінки, MACsec, PTP boundary clock і підтримка NX-OS 10.4(x).',
          'Перегляньте специфікацію 9508 при переході з 9732C-EX на 9716D-GX і зафіксуйте обовʼязкові заміни Supervisor (`SUP-A+`/`B+`) і Fabric Module (`-FM-G`).',
          'Складіть чек-лист сумісності, що блокує одночасне застосування шаблону конфігурації до різнорідних EX і FX3.'
        ]
      }
    },
    {
      title: 'Różnice wewnętrzne generacji Nexus 9300 (EX/FX/FX2/FX3/GX/GX2) i Nexus 9500',
      designBrief:
        'Rozróżnij generacje układów Cloud Scale ASIC w Nexus 9300 (EX, FX, FX2, FX3, GX, GX2) oraz rodziny kart liniowych/modułów fabric Nexus 9500 pod względem MACsec, PTP, 400G, buforów i wsparcia wydań NX-OS.',
      overview:
        'Nie wszystkie przełączniki Nexus 9000 mają ten sam krzem, bufory ani możliwości sprzętowe. W generacjach **EX**, **FX**, **FX2**, **FX3**, **GX** i **GX2** serii Nexus 9300 — oraz odpowiadających kartach `-EX`/`-FX`/`-GX` dla Nexus 9500 — Cisco rozwinęło układy Cloud Scale ASIC od pierwszej generacji 10G/25G/100G do wieloterabitowych fabryk 400G/800G z natywnym sprzętowym **MACsec**, **IEEE 1588v2 PTP**, **FC/FCoE** (wybrane modele FX) i **rozszerzonymi silnikami telemetrii oraz tablic przepływów**. Traktowanie tych generacji jako zamiennych powoduje błędy funkcji, niezgodności optyki i przedwczesne osiągnięcie End-of-Software-Maintenance.',
      keyConcepts: [
        {
          term: 'Ewolucja EX vs FX/FX2/FX3 (10G/25G/100G)',
          detail: '**EX** wprowadził pierwszą generację Cloud Scale (bufor ~40 MB) dla 10/25G/100G, lecz brakuje mu sprzętowego MACsec w podstawowych SKU jak 93180YC-EX i ma niższy pułap wydań NX-OS. **FX/FX2** dodały natywny Cloud Scale MACsec na wszystkich portach, szerszą telemetrię oraz wsparcie FCoE w 93180YC-FX. **FX3** (np. 93180YC-FX3, 93108TC-FX3P) dodał sprzętową precyzję SyncE/PTP i długie wsparcie NX-OS 10.4(x).'
        },
        {
          term: 'Generacje GX i GX2 (100G/400G Spine i gęste Leaf)',
          detail: '**GX** (np. 9316D-GX, 9364C-GX, 93600CD-GX) wprowadziły natywne 400G QSFP-DD (klasa 12.8 Tbps, bufor 40–80 MB zależnie od SKU), natomiast **GX2** (np. 9332D-GX2B, 9364D-GX2A) osiągnęły 25.6 Tbps (32/64x 400G) na Cloud Scale Gen4 ze sprzętowym MACsec i większą skalą tablic przekazywania.'
        },
        {
          term: 'Karty liniowe Nexus 9500 i odrębność głębokobuforowych -R/-R2',
          detail: 'Standardowe karty 9500 `-EX`, `-FX` i `-GX` wykorzystują układy Cloud Scale ASIC w parze z modułami `-FM-E`/`-FM-E2`/`-FM-G`. Natomiast platformy `-R` i `-R2` (np. 9636C-R / 96136YC-R z `-FM-R`) stosują wielogigabajtowe głębokobuforowe układy VoQ Merchant+ dla skali routingu WAN/DCI, a nie przełączania cut-through Cloud Scale.'
        }
      ],
      architectureDetails: [
        {
          title: 'Sprzętowa macierz MACsec, PTP i FCoE',
          detail: 'Sprzętowy **MACsec (802.1AE)** z pełną prędkością łącza jest nieobecny w standardowych ToR EX (jak 93180YC-EX), dostępny na FX/FX2/FX3/GX2 oraz zależny od modelu w serii GX/9500. Natywne FC/FCoE na portach SFP28 istnieje na 93180YC-FX/FX3 (w ramach wspieranych macierzy NX-OS), a sprzętowe taktowanie SyncE/Class-C PTP pojawiło się w generacji FX3/GX.'
        },
        {
          title: 'Rozbieżności wsparcia wydań NX-OS i cyklu EoL',
          detail: 'Pierwsza generacja EX (np. 93180YC-EX) osiągnęła End-of-Sale i przestaje otrzymywać nowe główne linie NX-OS 10.4(x)/10.5(x) znacznie wcześniej niż FX3 i GX2. Mieszanie przełączników leaf EX ze spine GX2 w jednej fabryce VXLAN EVPN wymusza asymetryczne przypięcie wersji NX-OS i niespójne funkcje NVE/telemetrii.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie kopiuj wzorcowej konfiguracji Nexus 93180YC-FX3 bezpośrednio na platformę EX ani `-R` bez sprawdzenia wsparcia sprzętowego. Wgranie niewspieranych łańcuchów kluczy MACsec, profili PTP dla FX3 lub regionów TCAM Cloud Scale na niezgodny układ wywołuje błędy zatwierdzenia, ciche błędy programowania sprzętu lub pętle wymuszonych restartów.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Utrzymuj przypisane do SKU profile bazowe (`n9k-fx3`, `n9k-gx2`, `n9k-9508`) w Git/NDFC i testuj funkcje zależne od sprzętu (MACsec, PTP, podział TCAM, breakout) na identycznym SKU w laboratorium lub na pojedynczym węźle kanarkowym przed wdrożeniem w fabryce, zachowując `checkpoint pre-asic-feature` do szybkiego wycofania.'
        }
      ],
      cliTitles: [
        'Sprawdzenie generacji ASIC, bufora i sprzętowych możliwości funkcji (Simulated evidence)',
        'Weryfikacja sprzętowego znakowania czasu PTP i gotowości interfejsów MACsec (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hardware internal dev-version` wskazuje dokładną rewizję krzemu Cloud Scale na 93180YC-FX3, `show hardware profile buffer` raportuje przydział współdzielonego bufora właściwy dla SKU, a `show macsec mka session` / `show ptp brief` potwierdzają wsparcie sprzętowe tam, gdzie jest dostępne.',
      comparisonTable: {
        title: 'Generacje układów Cloud Scale ASIC w Nexus 9300 (reprezentatywne modele)',
        headers: ['Generacja', 'Przykładowe SKU', 'Maks. porty / klasa fabryki', 'Bufor współdzielony (typowo)', 'Kluczowy wyróżnik sprzętowy'],
        rows: [
          ['EX (Gen 1)', 'N9K-C93180YC-EX', '10/25G + 40/100G (3.6 Tbps)', '~40 MB współdzielony', 'Pierwszy Cloud Scale ToR; brak natywnego MACsec; starszy EoS'],
          ['FX / FX2', 'N9K-C93180YC-FX / C9336C-FX2', '25G/100G (3.6–7.2 Tbps)', '~40 MB współdzielony', 'Natywny MACsec na wszystkich portach; FCoE na 93180YC-FX'],
          ['FX3', 'N9K-C93180YC-FX3 / C93108TC-FX3P', '10G/25G/100G (3.6 Tbps)', '~40 MB współdzielony', 'Sprzętowy SyncE/PTP; UPOE+ w FX3P; NX-OS 10.4+'],
          ['GX', 'N9K-C9316D-GX / C9364C-GX', '100G/400G (12.8 Tbps)', '40–80 MB (zależnie od SKU)', 'Natywne 400G QSFP-DD; większa skala i telemetria'],
          ['GX2', 'N9K-C9332D-GX2B / C9364D-GX2A', '400G (klasa 25.6 Tbps)', 'Specyficzny dla Gen4', 'Wysokoradixowy 400G spine/leaf; natywny MACsec']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja MACsec MKA nie wstaje lub polecenie szyfrowania sprzętowego jest odrzucane na istniejącym przełączniku leaf Nexus 9300',
          causes: [
            'Przełącznik to starszy model `-EX` (np. 93180YC-EX), którego krzem nie posiada sprzętowych silników MACsec.',
            'Niezgodność optyki/DAC lub trybu breakout z zestawem szyfrów MACsec (GCM-AES-256/128).'
          ],
          resolution: [
            'Potwierdź dokładny PID obudowy przez `show inventory` i sprawdź wsparcie MACsec w karcie katalogowej SKU (FX/FX2/FX3/GX2 vs EX).',
            'Dla niewspieranego sprzętu EX zakańczaj szyfrowanie na wyższych węzłach FX3/GX2 lub wymień ToR na zgodny SKU.'
          ]
        },
        {
          symptom: 'ISSU lub aktualizacja NX-OS do 10.4(x) zablokowana w mieszanej fabryce leaf-spine EX i FX3',
          causes: [
            'Starsze platformy EX osiągnęły pułap wspieranych wydań oprogramowania i nie uruchomią tego samego docelowego obrazu 10.4(x) co FX3/GX2.',
            'Niezgodna rewizja EPLD lub Fabric Module w mieszanej obudowie 9500.'
          ],
          resolution: [
            'Sprawdź Cisco Software Checker / NX-OS Release Notes dla każdego SKU przed zaplanowaniem aktualizacji fabryki.',
            'Zaplanuj wymianę sprzętu EX na FX3 przed standaryzacją docelowego wydania NX-OS 10.4(x).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jakie są najważniejsze praktyczne różnice między Nexus 93180YC-EX a Nexus 93180YC-FX3 w środowisku produkcyjnym?',
          a: 'B1-B2: FX3 dodaje sprzętowy MACsec, precyzyjną synchronizację czasu i nowsze wydania NX-OS, których brakuje w EX. Szczegóły Senior: Mimo tego samego formatu 48x 10/25G SFP28 + 6x 40/100G QSFP28 i ~40 MB współdzielonego bufora, FX3 obsługuje sprzętowy MACsec z pełną prędkością, SyncE/IEEE 1588v2 PTP oraz nowoczesne gałęzie NX-OS 10.4(x)+, podczas gdy EX nie ma MACsec i osiągnął kamienie milowe End-of-Sale/zamrożenia kodu.'
        },
        {
          q: 'Czym karty liniowe Nexus 9500 `-R` / `-R2` różnią się architektonicznie od standardowych kart Cloud Scale `-EX`/`-FX`/`-GX`?',
          a: 'B1-B2: Karty serii `-R` wykorzystują głębokie bufory pakietów i ogromne tablice routingu dla styku WAN/DCI zamiast przełączania cut-through Cloud Scale. Szczegóły Senior: Platformy `-R`/`-R2` używają układów VoQ Merchant+ z wielogigabajtowymi buforami i rozszerzoną skalą FIB/LPM (miliony tras) w parze z `-FM-R`, podczas gdy karty Cloud Scale `-EX`/`-FX`/`-GX` optymalizują submikrosekundowy cut-through wewnątrz centrum danych.'
        },
        {
          q: 'Dlaczego nie można włożyć karty liniowej 400G Nexus 9500 `-GX` do obudowy 9508 ze starszymi modułami fabric `-FM-E`?',
          a: 'B1-B2: Starsze moduły fabric nie mają linii magistrali ani przepustowości wymaganej przez karty 400G. Szczegóły Senior: Każda generacja kart liniowych 9500 narzuca dopasowane prędkości sygnalizacji SerDes oraz format komórek na tylnych ortogonalnych modułach fabric; karty `-GX` wymagają modułów `-FM-G` (oraz zgodnych supervisorów SUP-A+/B+), aby się uruchomić i przekazywać ruch.'
        },
        {
          q: 'Dlaczego architekt musi sprawdzić konkretny SKU GX przed założeniem, że każdy Nexus 9300 400G ma identyczną pojemność bufora?',
          a: 'B1-B2: Różne modele GX mają odmienną pojemność bufora w zależności od liczby układów ASIC i układu portów. Szczegóły Senior: Przykładowo jednoukładowy 93600CD-GX ma ~40 MB bufora współdzielonego, natomiast 9364C-GX oferuje 80 MB na dwóch układach ASIC; założenie jednakowego bufora dla wszystkich GX/GX2 skutkuje błędnym zwymiarowaniem zapasu pod mikroburty na węzłach storage/AI.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz możliwości SKU Cloud Scale i audyt aktualizacji',
        objectives: [
          'Przeprowadzić audyt mieszanej floty Nexus 9300/9500 pod kątem wsparcia MACsec, PTP, 400G oraz NX-OS 10.4(x)',
          'Określić wymagania wymiany `-FM-E` na `-FM-G` w obudowie 9508'
        ],
        steps: [
          'Porównaj N9K-C93180YC-EX, N9K-C93180YC-FX3, N9K-C9364C-GX oraz N9K-C9332D-GX2B pod względem 4 wymagań: uplinki 400G, MACsec, PTP boundary clock i wsparcie NX-OS 10.4(x).',
          'Przeanalizuj zestawienie BOM dla 9508 przy przejściu z 9732C-EX na 9716D-GX i wypisz obowiązkowe wymiany Supervisor (`SUP-A+`/`B+`) oraz Fabric Module (`-FM-G`).',
          'Opracuj listę kontrolną zgodności blokującą wypychanie wspólnego szablonu konfiguracyjnego na niejednorodne EX i FX3.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. nx5d2a-hw-legacy-n2k-n5k-n7k
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-legacy-n2k-n5k-n7k',
    {
      title: 'Застарілі середовища Nexus 2000 (FEX), 5000 і 7000 проти сучасного життєвого циклу Nexus 9000',
      designBrief:
        'Проаналізуйте архітектурні обмеження застарілих Nexus 2000 Fabric Extenders (FEX), Nexus 5000/5600 і Nexus 7000/7700 VDC/OTV/FabricPath та сплануйте детерміновану міграцію на leaf-spine Nexus 9000.',
      overview:
        'Багато корпоративних ЦОД досі експлуатують **Nexus 2000 Fabric Extenders (FEX)**, **Nexus 5000/5600** та ядра **Nexus 7000/7700**, побудовані навколо **VDC (Virtual Device Contexts)**, **FabricPath** та **OTV**. Хоча Nexus 9000 успадкував синтаксис NX-OS, його архітектура Cloud Scale свідомо відмовилась від старих абстракцій: **Nexus 9000 не підтримує VDC, FabricPath та OTV**, а підтримка **Nexus 2000 FEX** суттєво звузилась (відсутня на 400G моделях GX/GX2 і новіших релізах NX-OS) на користь нативних 1G/10G/25G ToR leaf-комутаторів Nexus 9300.',
      keyConcepts: [
        {
          term: 'Hairpinning у Nexus 2000 FEX та привʼязка до батьківського комутатора',
          detail: 'Модуль Nexus 2000 FEX не має локальної комутації; кожен пакет із Host Interface (HIF) проходить через Fabric Interface (NIF) до батьківського комутатора (N5K/N7K/підтримуваний N9K) із заголовками VN-Tag/802.1BR і повертається назад — спричиняючи перепідписку East-West, повільні перезавантаження FEX разом із батьківським NX-OS і відсутність локального SPAN/маршрутизації.'
        },
        {
          term: 'Nexus 7000 VDC проти сегментації VRF/VXLAN у Nexus 9000',
          detail: 'Nexus 7000 ділив фізичне обладнання на ізольовані віртуальні комутатори (**VDC**) на картах M1/M2/F2/F3/M3. Nexus 9000 замінює нарізання одного шасі на **VRF-Lite / мультитенантність VXLAN EVPN** і виділені фіксовані комутатори, уникаючи спільних доменів відмови супервізора між зонами безпеки.'
        },
        {
          term: 'Заміна FabricPath та OTV на VXLAN EVPN',
          detail: 'Nexus 5500/5600/7000 використовували пропрієтарний **FabricPath** (MAC-in-MAC IS-IS) усередині ЦОД та **OTV** (MAC-in-IP) між ЦОД. Сучасний Nexus 9000 стандартизує і внутрішньоцодовий рівень, і Data Center Interconnect (DCI) на базі **MP-BGP VXLAN EVPN** + **EVPN Multi-Site**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Апаратне та програмне згортання підтримки FEX',
          detail: 'Хоча окремі leaf Nexus 9300-EX/FX/FX2/FX3 підтримували певні моделі N2K FEX на старіших і середніх гілках NX-OS, Cisco послідовно вивела обладнання N2K у EoS/EoL і виключила FEX із платформ GX/GX2 та нових релізів 10.x. Збереження FEX блокує перехід серверів на 25G/100G і зберігає нюанси прямої та dual-homed vPC FEX топології.'
        },
        {
          title: 'Зрушення в Unified Port (FC/FCoE) і конвергенції SAN',
          detail: 'Старі впровадження Nexus 5500/5600 широко використовували Unified Ports для FCoE + Ethernet. На Nexus 9000 нативний FC/FCoE обмежений окремими SKU (як-от 93180YC-FX/FX3 зі спеціальними ліцензіями та матрицями SAN); більшість сучасних ЦОД відокремлюють фабрики MDS Fibre Channel або переходять на NVMe/TCP та RoCEv2 поверх Ethernet.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розраховуйте підключити існуючу кабельну базу Nexus 2000 FEX до нового leaf Nexus 9300-GX/GX2 чи зберегти незмінну роботу під NX-OS 10.4(x). Перевіряйте точну матрицю сумісності FEX-to-Parent і враховуйте, що під час перезавантаження чи помилки конфігурації STP/LACP на dual-homed vPC FEX однопідключені сервери втрачають звʼязок.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Мігруйте середовища N7K/N5K/FEX стійка за стійкою через **L2/L3 міст** (vPC між старою агрегацією N7K/N5K та новими border-leaf Nexus 9300 EVPN) із жорсткою фільтрацією VLAN і BPDU Guard. Не демонтуйте старі FEX-стійки, поки сервери фізично не перекомутовані на нативні 9300 ToR, щоб зберегти можливість миттєвого перепідключення патч-кордів назад на HIF старого FEX у вікні змін.'
        }
      ],
      cliTitles: [
        'Виявлення FEX на батьківському комутаторі та аудит перепідписки HIF (Simulated evidence)',
        'Інвентаризація функцій застарілих N7K/N5K перед міграцією на N9K (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show fex detail` показує кожен підключений PID FEX, кількість портів HIF і аплінків NIF для оцінки перепідписки та ризику orphan-портів, а `show feature` підсвічує залежності від FabricPath/OTV/FCoE, які потребують архітектурної трансляції до переходу на Nexus 9000.',
      comparisonTable: {
        title: 'Застарілі Nexus (2K/5K/7K) проти сучасної архітектури Nexus 9000',
        headers: ['Можливість', 'Застарілі N2K/N5K/N7K', 'Сучасний Nexus 9000 (9300/9500)'],
        rows: [
          ['Модель рівня доступу', 'N2K FEX (hairpin через батьківський комутатор)', 'Нативний N9300 10/25G ToR Leaf (локальна комутація)'],
          ['Віртуалізація мультитенантності', 'Апаратні VDC у N7K + VRF', 'VRF + VXLAN EVPN (без VDC)'],
          ['L2/фабричний overlay', 'FabricPath (IS-IS MAC-in-MAC)', 'Стандартизований MP-BGP VXLAN EVPN'],
          ['DCI overlay', 'OTV (Nexus 7000)', 'EVPN Multi-Site Border Gateways'],
          ['Життєвий цикл підтримки', 'EoS / EoL для більшості SKU', 'Активні NX-OS 10.4(x)+ Cloud Scale / GX2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Однопідключені сервери за dual-homed N2K FEX втрачають звʼязок під час оновлення чи перезавантаження батьківського комутатора',
          causes: [
            'Серверна NIC підключена одним лінком до одного FEX (без LACP між двома FEX) або FEX працює у straight-through топології за одним батьківським комутатором.',
            'Призупинення orphan-портів при відмові vPC peer-link вимикає порти без vPC.'
          ],
          resolution: [
            'Проведіть аудит через `show vpc orphan-ports` і задокументуйте всі однопідключені сервери перед плануванням робіт на батьківському вузлі.',
            'Замініть стійки FEX на пару ToR Nexus 9300 vPC/EVPN Multi-Homing із подвійним LACP-підключенням серверних NIC.'
          ]
        },
        {
          symptom: 'Трафік East-West резервного копіювання або vMotion між серверами в одній стійці перевантажує NIF-аплінки FEX попри низьке завантаження NIC хостів',
          causes: [
            'FEX не має локального ASIC-пересилання; два сервери на одному FEX змушені ганяти трафік вгору до батьківського N5K/N7K/N9K і назад вниз.',
            'Високий коефіцієнт перепідписки HIF:NIF (наприклад, 48x 10G HIF ділять 4x 10G/40G NIF).'
          ],
          resolution: [
            'Виміряйте насичення NIF командами `show interface fex-fabric` і `show interface counters`.',
            'Перенесіть стійки з інтенсивним East-West обміном безпосередньо на нативні ToR Nexus 9300 із локальною комутацією на швидкості лінії.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому трафік East-West між двома серверами в одному Nexus 2000 FEX усе одно стикається з перевантаженням?',
          a: 'B1-B2: FEX не вміє комутувати пакети локально, тому трафік мусить підніматися до батьківського комутатора й спускатися назад. Детальніше рівня Senior: Модулі Nexus 2000 FEX є віддаленими лінійними картами з інкапсуляцією VN-Tag/802.1BR поверх лінків NIF. Кожен внутрішній потік FEX робить hairpin через NIF до ASIC батьківського комутатора, створюючи вузьке місце, якого позбавлені нативні ToR Nexus 9300.'
        },
        {
          q: 'Як замінити VDC із Nexus 7000 під час міграції на архітектуру Nexus 9000?',
          a: 'B1-B2: Nexus 9000 не підтримує VDC, тому тенантів ізолюють через VRF, VXLAN EVPN або окремі фізичні комутатори. Детальніше рівня Senior: Там, де N7K використовував VDC для ізоляції площин керування management/DMZ/core в одному шасі, N9K забезпечує логічну ізоляцію через L3 VRF і EVPN VNI, а жорстку фізичну ізоляцію control plane — виділенням окремих фіксованих border/DMZ leaf Nexus 9300.'
        },
        {
          q: 'Чому FabricPath і OTV відсутні на сучасних платформах Nexus 9000?',
          a: 'B1-B2: Cisco консолідувала оверлеї ЦОД на відкритому стандартизованому MP-BGP VXLAN EVPN. Детальніше рівня Senior: FabricPath і OTV були пропрієтарними технологіями N5K/N7K; VXLAN EVPN із Multi-Site Border Gateways надає єдину L2/L3 віртуалізацію, anycast-шлюзи, мультивендорну сумісність та апаратне прискорення Cloud Scale ASIC.'
        },
        {
          q: 'Який найбільший операційний ризик несе збереження старих модулів N2K FEX за батьківськими Nexus 9300 під час оновлення парку?',
          a: 'B1-B2: Обмеження підтримки в залізі та NX-OS привʼязують вас до старіших комутаторів і старіших версій ПЗ. Детальніше рівня Senior: Нові платформи 400G GX/GX2 і новіші релізи NX-OS повністю прибирають підтримку FEX, замикаючи залежні від FEX стійки на застарілому обладнанні/коді та зберігаючи залежність від перезавантаження єдиного батьківського комутатора.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: План міграції від N7K/N5K/N2K до Nexus 9000',
        objectives: [
          'Трансформувати 3-рівневу топологію N7K (2 VDC + OTV) + N5K + N2K FEX у leaf-spine дизайн Nexus 9300/9500 VXLAN EVPN',
          'Кількісно оцінити перепідписку NIF FEX та радіус ураження orphan-портів'
        ],
        steps: [
          'Перекладіть Admin/Core/DMZ VDC на N7K у виділені border-leaf Nexus 9000 та ізольовані VRF/фаєрволи.',
          'Замініть FabricPath + OTV на MP-BGP VXLAN EVPN + EVPN Multi-Site Anycast Gateways.',
          'Обчисліть економію смуги East-West hairpin при заміні 48x10G N2K FEX (4x10G NIF) на нативний leaf N9K-C93180YC-FX3.'
        ]
      }
    },
    {
      title: 'Starsze środowiska Nexus 2000 (FEX), 5000 i 7000 vs nowoczesny cykl życia Nexus 9000',
      designBrief:
        'Przeanalizuj ograniczenia architektoniczne starszych Nexus 2000 Fabric Extenders (FEX), Nexus 5000/5600 i Nexus 7000/7700 VDC/OTV/FabricPath oraz zaplanuj deterministyczną migrację do leaf-spine Nexus 9000.',
      overview:
        'Wiele korporacyjnych centrów danych wciąż utrzymuje **Nexus 2000 Fabric Extenders (FEX)**, **Nexus 5000/5600** oraz rdzenie **Nexus 7000/7700** oparte na **VDC (Virtual Device Contexts)**, **FabricPath** i **OTV**. Choć Nexus 9000 dzieli korzenie składni NX-OS, jego architektura Cloud Scale celowo rezygnuje ze starszych abstrakcji: **Nexus 9000 nie wspiera VDC, FabricPath ani OTV**, a wsparcie **Nexus 2000 FEX** zostało mocno zawężone (brak na modelach 400G GX/GX2 oraz nowszych wydaniach NX-OS) na rzecz natywnych przełączników leaf 1G/10G/25G Nexus 9300 ToR.',
      keyConcepts: [
        {
          term: 'Hairpinning w Nexus 2000 FEX i sprzężenie z przełącznikiem nadrzędnym',
          detail: 'Moduł Nexus 2000 FEX nie posiada lokalnego przełączania; każdy pakiet z Host Interface (HIF) wędruje przez Fabric Interface (NIF) do przełącznika nadrzędnego (N5K/N7K/wspierany N9K) w ramkach VN-Tag/802.1BR i wraca w dół — powodując nadsubskrypcję East-West, powolne restarty FEX powiązane z nadrzędnym NX-OS oraz brak lokalnego SPAN/routingu.'
        },
        {
          term: 'Nexus 7000 VDC vs segmentacja VRF/VXLAN w Nexus 9000',
          detail: 'Nexus 7000 dzielił fizyczny sprzęt na odizolowane wirtualne przełączniki (**VDC**) na kartach M1/M2/F2/F3/M3. Nexus 9000 zastępuje cięcie jednej obudowy przez **VRF-Lite / wielodostępność VXLAN EVPN** i dedykowane przełączniki stałe, eliminując wspólne domeny awarii supervisora między strefami bezpieczeństwa.'
        },
        {
          term: 'Zastąpienie FabricPath i OTV przez VXLAN EVPN',
          detail: 'Nexus 5500/5600/7000 wykorzystywały własnościowy **FabricPath** (MAC-in-MAC IS-IS) wewnątrz DC oraz **OTV** (MAC-in-IP) między DC. Współczesny Nexus 9000 standaryzuje zarówno warstwę wewnątrz DC, jak i Data Center Interconnect (DCI) w oparciu o **MP-BGP VXLAN EVPN** + **EVPN Multi-Site**.'
        }
      ],
      architectureDetails: [
        {
          title: 'Wycofywanie sprzętowe i programowe FEX',
          detail: 'Choć wybrane przełączniki leaf Nexus 9300-EX/FX/FX2/FX3 obsługiwały określone modele N2K FEX w starszych i pośrednich liniach NX-OS, Cisco stopniowo wycofało sprzęt N2K (EoS/EoL) i usunęło obsługę FEX z platform GX/GX2 oraz nowszych wydań 10.x. Utrzymywanie FEX blokuje migrację serwerów do 25G/100G i niesie ograniczenia topologii straight-through oraz dual-homed vPC FEX.'
        },
        {
          title: 'Zmiany w Unified Port (FC/FCoE) i konwergencji SAN',
          detail: 'Starsze wdrożenia Nexus 5500/5600 często wykorzystywały Unified Ports dla FCoE + Ethernet. Na Nexus 9000 natywne FC/FCoE jest ograniczone do wybranych SKU (np. 93180YC-FX/FX3 z odpowiednimi licencjami i macierzami SAN); większość nowoczesnych DC oddziela fabryki MDS Fibre Channel lub migruje do NVMe/TCP i RoCEv2 po Ethernecie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie zakładaj, że istniejące okablowanie Nexus 2000 FEX można przepiąć do nowego leafa Nexus 9300-GX/GX2 lub uruchomić bez zmian pod NX-OS 10.4(x). Zweryfikuj dokładną macierz zgodności FEX-to-Parent i pamiętaj o ryzyku dla serwerów single-homed podczas restartu lub błędu STP/LACP na dual-homed vPC FEX.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Migruj środowiska N7K/N5K/FEX szafa po szafie poprzez **most L2/L3** (vPC między starą agregacją N7K/N5K a nowymi border-leafami Nexus 9300 EVPN) ze ścisłym filtrowaniem VLAN i BPDU Guard. Pozostaw stare szafy FEX nienaruszone aż do fizycznego przepięcia serwerów na natywne 9300 ToR, co pozwala na natychmiastowe fizyczne cofnięcie patchcordów na stare HIF FEX w oknie serwisowym.'
        }
      ],
      cliTitles: [
        'Wykrywanie FEX na przełączniku nadrzędnym i audyt nadsubskrypcji HIF (Simulated evidence)',
        'Inwentaryzacja funkcji starszych N7K/N5K przed migracją do N9K (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show fex detail` ujawnia każdy podłączony PID FEX, liczbę portów HIF oraz uplinków NIF do oceny nadsubskrypcji i ryzyka orphan, podczas gdy `show feature` wskazuje zależności od FabricPath/OTV/FCoE wymagające przełożenia architektonicznego przed przejściem na Nexus 9000.',
      comparisonTable: {
        title: 'Starsze Nexus (2K/5K/7K) vs nowoczesna architektura Nexus 9000',
        headers: ['Obszar', 'Starsze N2K/N5K/N7K', 'Nowoczesny Nexus 9000 (9300/9500)'],
        rows: [
          ['Model warstwy dostępowej', 'N2K FEX (hairpin przez przełącznik nadrzędny)', 'Natywny N9300 10/25G ToR Leaf (przełączanie lokalne)'],
          ['Wirtualizacja wielodostępności', 'Sprzętowe VDC w N7K + VRF', 'VRF + VXLAN EVPN (brak VDC)'],
          ['Overlay L2 / fabryki', 'FabricPath (IS-IS MAC-in-MAC)', 'Standardowy MP-BGP VXLAN EVPN'],
          ['DCI overlay', 'OTV (Nexus 7000)', 'EVPN Multi-Site Border Gateways'],
          ['Cykl życia wsparcia', 'EoS / EoL dla większości SKU', 'Aktywne NX-OS 10.4(x)+ Cloud Scale / GX2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwery single-homed za dual-homed N2K FEX tracą łączność podczas aktualizacji lub restartu przełącznika nadrzędnego',
          causes: [
            'Karta NIC serwera ma pojedynczy link do jednego FEX (brak LACP na dwa FEX) albo FEX pracuje w topologii straight-through pod jednym przełącznikiem nadrzędnym.',
            'Mechanizm zawieszania orphan-portów przy awarii vPC peer-link wyłącza porty bez vPC.'
          ],
          resolution: [
            'Wykonaj audyt `show vpc orphan-ports` i zmapuj każdy serwer single-homed przed zaplanowaniem prac na urządzeniu nadrzędnym.',
            'Zastąp szafy FEX parą przełączników Nexus 9300 vPC/EVPN Multi-Homing z kartami NIC połączonymi w LACP.'
          ]
        },
        {
          symptom: 'Ruch East-West backupu lub vMotion między serwerami w tej samej szafie wysyca uplinki NIF FEX mimo niskiego obciążenia NIC hostów',
          causes: [
            'FEX nie posiada lokalnego przełączania ASIC; dwa serwery w tym samym FEX muszą wysyłać ruch w górę do nadrzędnego N5K/N7K/N9K i z powrotem w dół.',
            'Wysoki współczynnik nadsubskrypcji HIF:NIF (np. 48x 10G HIF dzielące 4x 10G/40G NIF).'
          ],
          resolution: [
            'Zmierz wysycenie NIF za pomocą `show interface fex-fabric` i `show interface counters`.',
            'Przenieś szafy o dużym ruchu East-West bezpośrednio na natywne ToR Nexus 9300 z lokalnym przełączaniem ASIC z pełną prędkością łącza.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ruch East-West między dwoma serwerami podłączonymi do tego samego Nexus 2000 FEX wciąż ulega przeciążeniom?',
          a: 'B1-B2: FEX nie potrafi przełączać pakietów lokalnie, więc ruch musi przejść w górę do przełącznika nadrzędnego i wrócić w dół. Szczegóły Senior: Moduły Nexus 2000 FEX to zdalne karty liniowe z enkapsulacją VN-Tag/802.1BR po łączach NIF. Każdy przepływ wewnątrz FEX wykonuje hairpin przez NIF do ASIC przełącznika nadrzędnego, tworząc wąskie gardło eliminowane przez natywne ToR Nexus 9300.'
        },
        {
          q: 'Jak zastąpić VDC z Nexus 7000 podczas migracji do architektury Nexus 9000?',
          a: 'B1-B2: Nexus 9000 nie posiada VDC, więc izoluje się dzierżawców poprzez VRF, VXLAN EVPN albo osobne fizyczne przełączniki. Szczegóły Senior: Tam, gdzie N7K używał VDC do izolacji płaszczyzn sterowania management/DMZ/core w jednej obudowie, N9K zapewnia izolację logiczną przez L3 VRF i EVPN VNI, a twardą izolację fizyczną control plane przez dedykowane stałe przełączniki border/DMZ leaf Nexus 9300.'
        },
        {
          q: 'Dlaczego FabricPath i OTV nie występują na współczesnych platformach Nexus 9000?',
          a: 'B1-B2: Cisco skonsolidowało nakładki DC w otwartym, standardowym protokole MP-BGP VXLAN EVPN. Szczegóły Senior: FabricPath i OTV były własnościowymi technologiami N5K/N7K; VXLAN EVPN z Multi-Site Border Gateways dostarcza jednolitą wirtualizację L2/L3, bramy anycast, interoperacyjność multivendor i natywną akcelerację w układach Cloud Scale ASIC.'
        },
        {
          q: 'Jakie jest największe ryzyko operacyjne utrzymywania starych modułów N2K FEX podłączonych do Nexus 9300 podczas odświeżania sprzętu?',
          a: 'B1-B2: Ograniczenia wsparcia sprzętowego i NX-OS zmuszają do pozostania na starszych przełącznikach i starszym kodzie. Szczegóły Senior: Nowsze platformy 400G GX/GX2 oraz nowsze wydania NX-OS całkowicie usuwają wsparcie FEX, blokując szafy zależne od FEX na starzejącym się sprzęcie/oprogramowaniu i przedłużając sprzężenie restartów z urządzeniem nadrzędnym.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Plan migracji z N7K/N5K/N2K na Nexus 9000',
        objectives: [
          'Przełożyć 3-warstwową topologię N7K (2 VDC + OTV) + N5K + N2K FEX na projekt leaf-spine Nexus 9300/9500 VXLAN EVPN',
          'Skwantyfikować nadsubskrypcję NIF FEX oraz promień rażenia portów orphan'
        ],
        steps: [
          'Przekształć Admin/Core/DMZ VDC z N7K w dedykowane border-leafy Nexus 9000 oraz odizolowane VRF/firewalle.',
          'Zastąp FabricPath + OTV przez MP-BGP VXLAN EVPN + EVPN Multi-Site Anycast Gateways.',
          'Oblicz oszczędność pasma East-West hairpin przy zamianie 48x10G N2K FEX (4x10G NIF) na natywny leaf N9K-C93180YC-FX3.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. nx5d2a-hw-nxos-standalone-vs-aci
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-nxos-standalone-vs-aci',
    {
      title: 'Автономний режим NX-OS проти керування Cisco ACI (платформні межі режимів)',
      designBrief:
        'Визначте апаратні, образні, контрольно-площинні та операційні межі між автономним режимом Nexus 9000 NX-OS і режимом Cisco ACI під керуванням APIC без змішування несумісних робочих процесів.',
      overview:
        'Багато платформ Cloud Scale серій Cisco Nexus 9300 і 9500 можуть працювати або в **автономному режимі NX-OS** (включно з фабриками VXLAN EVPN під оркестрацією NDFC), або в **режимі Cisco ACI (Application Centric Infrastructure)** під контролерами APIC — але ніколи одночасно. Хоча фізичні Cloud Scale ASIC на дворежимних SKU ідентичні, **образ операційної системи, площина керування, право запису в CLI та матриця сумісності SKU повністю відрізняються**. Розуміння цих меж запобігає помилкам закупівлі (наприклад, замовленню `-R` або непідтримуваних SKU з розрахунком на ACI) і невдалим конвертаціям режиму.',
      keyConcepts: [
        {
          term: 'Дворежимне залізо проти обмежень SKU за режимами',
          detail: 'Дворежимні Cloud Scale SKU (наприклад, 93180YC-FX3, 9336C-FX2, 9364C-GX, карти 9500 `-EX`/`-FX`/`-GX`) завантажують або `nxos64-cs...bin`, або `aci-n9000dk9...bin`. Проте окремі моделі — зокрема глибокобуферні карти Nexus 9500 `-R`/`-R2`, Nexus 9800 або деякі UPOE+/нішеві SKU — підтримують **лише NX-OS** і не можуть приєднатися до фабрики ACI.'
        },
        {
          term: 'Межа площини керування та повноважень політик',
          detail: 'У **NX-OS Standalone** кожен комутатор запускає автономні локальні протоколи маршрутизації (BGP, OSPF, IS-IS, EVPN, vPC) із керуванням через CLI, NX-API, Ansible або NDFC. У **режимі ACI** локальні зміни конфігурації заблоковані; кластер APIC штовхає декларативний намір через `policyelem`, а комутатори працюють на внутрішніх ACI IS-IS, COOP і OpFlex.'
        },
        {
          term: 'Деструктивний життєвий цикл зміни режиму',
          detail: 'Переведення комутатора Nexus 9000 між NX-OS та ACI є офлайновою операцією обслуговування — ніколи не живим перемиканням без перезавантаження. Воно потребує очищення конфігурації (`write erase`), запису цільового BIOS/образу на bootflash, зміни змінних завантаження та повторного онбордингу (POAP/NDFC або виявлення фабрикою APIC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Різниця між площинами керування ACI та NDFC',
          detail: 'Інженери часто плутають **Cisco NDFC (Nexus Dashboard Fabric Controller)** з **ACI**. NDFC автоматизує стандартні комутатори **NX-OS Standalone** через SSH/NX-API, залишаючи стандартний CLI NX-OS, BGP EVPN та локальну діагностику без змін. ACI повністю замінює NX-OS на пропрієтарну фабричну ОС APIC, де локальний CLI суворо діагностичний (`show` / `moquery` / `vsh`).'
        },
        {
          title: 'Зміни поведінки інтерфейсів, TCAM і телеметрії',
          detail: 'У режимі NX-OS інженери явно налаштовують нарізання TCAM (`hardware access-list tcam region`), класи CoPP і домени vPC. У режимі ACI APIC автоматично й динамічно виділяє policy CAM, розподілені Anycast-шлюзи, VXLAN-GPO VNID/pcTag та профілі апаратної телеметрії на вузлах leaf/spine.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не запускайте конвертацію образу NX-OS-у-ACI (або ACI-у-NX-OS) віддалено без перевіреного позасмугового серійного консольного доступу (`mgmt0` IP та ключі SSH стираються під час `write erase` та зміни образу). Завжди спершу перевіряйте цільовий PID, версію EPLD/BIOS та мінімальну матрицю сумісності APIC/NX-OS.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед зміною режиму на продуктивному чи тестовому комутаторі зробіть архів поточного файлу образу на bootflash, `show running-config all` і файлів ліцензій на зовнішній jump-хост. Залишайте початковий образ на bootflash (якщо вистачає місця) або на TFTP/SCP-сервері, щоб відновлення через `loader>` по консолі могло повернути попередній образ і конфіг у межах одного вікна змін.'
        }
      ],
      cliTitles: [
        'Перевірка автономного режиму NX-OS та передінвентаризація перед конвертацією (Simulated evidence)',
        'Передпольотна перевірка офлайн-конвертації завантаження NX-OS у ACI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` і `show boot` підтверджують активний автономний образ NX-OS, `dir bootflash:` перевіряє достатність вільного місця для образів, а `checkpoint` і резервні файли конфігурації збережені перед будь-яким деструктивним переходом режиму.',
      comparisonTable: {
        title: 'NX-OS Standalone проти NX-OS + NDFC проти режиму Cisco ACI',
        headers: ['Вимір', 'NX-OS Standalone (CLI/Ansible)', 'NX-OS + NDFC Fabric', 'Режим Cisco ACI (APIC)'],
        rows: [
          ['Файл ОС комутатора', '`nxos64-cs.*.bin`', '`nxos64-cs.*.bin`', '`aci-n9000dk9.*.bin`'],
          ['Control Plane', 'BGP / OSPF / IS-IS / EVPN / vPC', 'BGP / OSPF / IS-IS / EVPN / vPC', 'ACI IS-IS / COOP / OpFlex'],
          ['Право локального запису CLI', 'Повний локальний CLI / NX-API запис', 'CLI + відповідність шаблонам NDFC', 'CLI лише для читання; декларативна політика APIC'],
          ['Апаратна сумісність', 'Усі SKU N9K / N9800', 'Підтримувані SKU N9K NX-OS', 'Лише сертифіковані для ACI SKU N9K (без -R/9800)'],
          ['Перемикання режиму', 'Н/З', 'Можливий безперервний імпорт', 'Вимагає `write erase` + холодного перезавантаження']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор зупиняється на запрошенні `loader>` після спроби конвертації режиму NX-OS-у-ACI або ACI-у-NX-OS',
          causes: [
            'Неправильно вказано шлях до цільового образу у змінній `boot` або попередній образ видалили без перевірки контрольної суми.',
            'Версія BIOS/EPLD на старішому шасі надто застаріла для цільового образу ACI чи NX-OS 10.4(x).'
          ],
          resolution: [
            'Підключіться через серійну консоль на `loader>`, виконайте `dir` для огляду доступних файлів на `bootflash:` або USB.',
            'Завантажте валідний перевірений образ через `boot bootflash:<image.bin>` (або `cmdline recoverymode`) і коректно оновіть BIOS/EPLD.'
          ]
        },
        {
          symptom: 'Щойно змонтований у стійку Nexus 9300 відхиляє виявлення фабрикою APIC або не приймає команди NX-OS CLI',
          causes: [
            'Комутатор надійшов із заводу чи зі складу ЗІП із неправильним базовим образом (образ ACI у мережі NX-OS або навпаки).',
            'DHCP/LLDP discovery заблоковано на лінках leaf-to-spine або замовлено несумісний PID (SKU лише для NX-OS у середовище ACI).'
          ],
          resolution: [
            'Підключіться консоллю й перевірте `show version` / рядок запрошення (`switch#` проти `apic#`/`leaf#`), щоб визначити завантажений режим ОС.',
            'Звірте PID у матриці сумісності Cisco Nexus 9000 ACI/NX-OS перед записом цільового образу ОС.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи може комутатор Nexus 93180YC-FX3 одночасно працювати в NX-OS Standalone і Cisco ACI або перемикатися наживо без простою?',
          a: 'B1-B2: Ні, він завантажує лише один режим ОС одночасно, а зміна режиму вимагає стирання конфігу та перезавантаження. Детальніше рівня Senior: Хоча дворежимні SKU Cloud Scale мають однаковий фізичний кристал, NX-OS (`nxos64-cs`) та ACI (`aci-n9000dk9`) мають абсолютно різні ядра, control plane і бази конфігурацій; конвертація потребує `write erase`, заміни образу на bootflash і холодного перезавантаження через OOB-консоль.'
        },
        {
          q: 'У чому принципова різниця між керуванням Nexus 9000 через Cisco NDFC та роботою в режимі Cisco ACI?',
          a: 'B1-B2: NDFC автоматизує стандартні комутатори NX-OS, тоді як ACI замінює NX-OS на фабричну ОС під керуванням APIC. Детальніше рівня Senior: З NDFC комутатори залишаються в режимі NX-OS Standalone зі стандартним BGP EVPN/OSPF/vPC і повною видимістю CLI; у режимі ACI комутатори завантажують образ ACI, блокують локальний запис CLI й покладаються на APIC `policyelem`, IS-IS та COOP.'
        },
        {
          q: 'Які сімейства обладнання Nexus 9000/9800 не можуть працювати в режимі Cisco ACI, хоча підтримують NX-OS?',
          a: 'B1-B2: Глибокобуферні платформи серії `-R` та комутатори Nexus 9800 працюють лише під NX-OS. Детальніше рівня Senior: Cisco ACI орієнтований на Cloud Scale SKU Nexus 9300/9500 зі списку сумісності ACI; лінійні карти Merchant+ `-R`/`-R2`, spine-комутатори Silicon One Nexus 9800 та окремі спеціалізовані UPOE+/кампусно-межові SKU не підтримують образи ACI.'
        },
        {
          q: 'Чому перед конвертацією NX-OS у ACI обовʼязково потрібно перевірити позасмуговий доступ через серійну консоль?',
          a: 'B1-B2: Стирання конфігурації та зміна образу завантаження видаляють IP-адресу `mgmt0` і доступ по SSH під час ребута. Детальніше рівня Senior: Оскільки `write erase` очищає адресацію `mgmt0`, VRF і SSH-ключі до ініціалізації POAP чи APIC discovery новим образом, будь-яка одруківка у змінній boot чи відсутній файл залишає комутатор у `loader>`, куди можна дістатися лише через консоль.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Управління режимами платформи та передпольотний чек-лист конвертації',
        objectives: [
          'Розмежувати режими NX-OS Standalone, NX-OS під керуванням NDFC та ACI на однаковому обладнанні Cloud Scale',
          'Побудувати СОП офлайн-конвертації режиму з перевіркою OOB-консолі та контрольних сум'
        ],
        steps: [
          'Перевірте, які SKU зі змішаної специфікації (93180YC-FX3, 9364C-GX, 9636C-R, 9808) можуть запускати ACI, а які лише NX-OS.',
          'Задокументуйте точну послідовність резервного копіювання, перевірки MD5/SHA256, `write erase`, оновлення змінної boot і консольної перевірки для переведення 93180YC-FX3 із NX-OS у ACI.',
          'Поясніть, чому міграція на NDFC зберігає стандартну діагностику NX-OS CLI, тоді як ACI змінює весь control plane.'
        ]
      }
    },
    {
      title: 'Tryb autonomiczny NX-OS vs praca zarządzana przez Cisco ACI (granice trybów platformy)',
      designBrief:
        'Zdefiniuj granice sprzętowe, obrazów OS, płaszczyzny sterowania oraz operacyjne między trybem autonomicznym Nexus 9000 NX-OS a trybem Cisco ACI pod kontrolą APIC bez mieszania niezgodnych procesów.',
      overview:
        'Wiele platform Cloud Scale serii Cisco Nexus 9300 i 9500 może działać w **trybie autonomicznym NX-OS** (w tym z fabrykami VXLAN EVPN orkiestrowanymi przez NDFC) albo w **trybie Cisco ACI (Application Centric Infrastructure)** pod kontrolą klastrów APIC — lecz nigdy jednocześnie. Choć fizyczne układy Cloud Scale ASIC w dwutrybowych SKU są identyczne, **obraz systemu operacyjnego, płaszczyzna sterowania, uprawnienia zapisu CLI i macierz zgodności SKU różnią się całkowicie**. Zrozumienie tych granic zapobiega błędom zakupowym (np. zamawianiu `-R` lub niewspieranych SKU z myślą o ACI) i nieudanym konwersjom trybu.',
      keyConcepts: [
        {
          term: 'Sprzęt dwutrybowy vs ograniczenia SKU dla trybów',
          detail: 'Dwutrybowe SKU Cloud Scale (np. 93180YC-FX3, 9336C-FX2, 9364C-GX, karty 9500 `-EX`/`-FX`/`-GX`) uruchamiają `nxos64-cs...bin` albo `aci-n9000dk9...bin`. Jednak wybrane modele — takie jak głębokobuforowe karty Nexus 9500 `-R`/`-R2`, Nexus 9800 czy część SKU UPOE+/niszowych — wspierają **wyłącznie NX-OS** i nie dołączą do fabryki ACI.'
        },
        {
          term: 'Granica płaszczyzny sterowania i uprawnień polityk',
          detail: 'W **NX-OS Standalone** każdy przełącznik uruchamia autonomiczne lokalne protokoły routingu (BGP, OSPF, IS-IS, EVPN, vPC) zarządzane przez CLI, NX-API, Ansible lub NDFC. W **trybie ACI** lokalne zmiany konfiguracji są zablokowane; klaster APIC wypycha deklaratywne intencje przez `policyelem`, a przełączniki działają na wewnętrznych ACI IS-IS, COOP i OpFlex.'
        },
        {
          term: 'Destrukcyjny cykl konwersji trybu',
          detail: 'Przełączenie Nexus 9000 między NX-OS a ACI jest operacją serwisową offline — nigdy przełączeniem na żywo bez restartu. Wymaga wyczyszczenia konfiguracji (`write erase`), wgrania docelowego BIOS/obrazu na bootflash, zmiany zmiennych rozruchowych i ponownego wdrożenia (POAP/NDFC lub wykrycia przez APIC).'
        }
      ],
      architectureDetails: [
        {
          title: 'Rozróżnienie płaszczyzn zarządzania ACI vs NDFC',
          detail: 'Inżynierowie często mylą **Cisco NDFC (Nexus Dashboard Fabric Controller)** z **ACI**. NDFC automatyzuje standardowe przełączniki **NX-OS Standalone** przez SSH/NX-API, pozostawiając klasyczne CLI NX-OS, BGP EVPN i lokalną diagnostykę nienaruszone. ACI całkowicie zastępuje NX-OS własnościowym systemem fabryki APIC, w którym lokalne CLI jest wyłącznie diagnostyczne (`show` / `moquery` / `vsh`).'
        },
        {
          title: 'Zmiany w interfejsach, TCAM i telemetrii',
          detail: 'W trybie NX-OS inżynierowie jawnie konfigurują podział TCAM (`hardware access-list tcam region`), klasy CoPP oraz domeny vPC. W trybie ACI to APIC dynamicznie przydziela policy CAM, rozproszone bramy Anycast, VXLAN-GPO VNID/pcTag oraz profile telemetrii sprzętowej na węzłach leaf/spine.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie uruchamiaj zdalnie konwersji obrazu NX-OS-do-ACI (ani ACI-do-NX-OS) bez sprawdzonego pozapasmowego dostępu po konsoli szeregowej (adres IP `mgmt0` oraz klucze SSH są usuwane podczas `write erase` i zmiany obrazu). Zawsze najpierw zweryfikuj docelowy PID, wersję EPLD/BIOS oraz minimalną macierz zgodności APIC/NX-OS.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Przed konwersją przełącznika produkcyjnego lub testowego zarchiwizuj obraz z bootflash, `show running-config all` oraz pliki licencji na zewnętrznym hoście przesiadkowym. Pozostaw oryginalny obraz na bootflash (jeśli pozwala pamięć) lub serwerze TFTP/SCP, aby odzyskiwanie z poziomu `loader>` przez konsolę mogło przywrócić poprzedni obraz i konfigurację w jednym oknie zmian.'
        }
      ],
      cliTitles: [
        'Weryfikacja trybu autonomicznego NX-OS i inwentaryzacja przed konwersją (Simulated evidence)',
        'Sprawdzenie wstępne przed konwersją rozruchu offline z NX-OS do ACI (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show version` i `show boot` potwierdzają aktywny autonomiczny obraz NX-OS, `dir bootflash:` weryfikuje wolne miejsce na obrazy, a `checkpoint` oraz kopia konfiguracji są zabezpieczone przed destrukcyjną zmianą trybu.',
      comparisonTable: {
        title: 'NX-OS Standalone vs NX-OS + NDFC vs tryb Cisco ACI',
        headers: ['Wymiar', 'NX-OS Standalone (CLI/Ansible)', 'NX-OS + NDFC Fabric', 'Tryb Cisco ACI (APIC)'],
        rows: [
          ['Obraz OS przełącznika', '`nxos64-cs.*.bin`', '`nxos64-cs.*.bin`', '`aci-n9000dk9.*.bin`'],
          ['Płaszczyzna sterowania', 'BGP / OSPF / IS-IS / EVPN / vPC', 'BGP / OSPF / IS-IS / EVPN / vPC', 'ACI IS-IS / COOP / OpFlex'],
          ['Lokalny zapis w CLI', 'Pełny zapis CLI / NX-API', 'CLI + zgodność szablonów NDFC', 'CLI tylko do odczytu; deklaratywna polityka APIC'],
          ['Zgodność sprzętowa', 'Wszystkie SKU N9K / N9800', 'Wspierane SKU N9K NX-OS', 'Tylko SKU N9K certyfikowane pod ACI (bez -R/9800)'],
          ['Zmiana trybu', 'Nie dotyczy', 'Możliwy bezprzerwowy import', 'Wymaga `write erase` + zimnego restartu']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik zatrzymuje się w trybie `loader>` po próbie konwersji NX-OS-do-ACI lub ACI-do-NX-OS',
          causes: [
            'Błędna ścieżka docelowego obrazu w zmiennej `boot` lub usunięcie poprzedniego obrazu przed sprawdzeniem sumy kontrolnej.',
            'Wersja BIOS/EPLD w starszej obudowie jest zbyt stara dla docelowego obrazu ACI lub NX-OS 10.4(x).'
          ],
          resolution: [
            'Podłącz się przez konsolę szeregową do `loader>`, uruchom `dir`, aby zobaczyć dostępne pliki na `bootflash:` lub USB.',
            'Uruchom poprawny zweryfikowany obraz poleceniem `boot bootflash:<image.bin>` (lub `cmdline recoverymode`) i zaktualizuj BIOS/EPLD.'
          ]
        },
        {
          symptom: 'Nowo zamontowany w szafie Nexus 9300 odrzuca wykrywanie przez fabrykę APIC albo odmawia przyjęcia poleceń NX-OS CLI',
          causes: [
            'Przełącznik przyszedł z fabryki lub magazynu zapasów z niewłaściwym systemem OS (obraz ACI w sieci NX-OS lub odwrotnie).',
            'Wykrywanie DHCP/LLDP zablokowane na łączach leaf-to-spine lub zamówiony niezgodny PID (SKU tylko dla NX-OS w środowisku ACI).'
          ],
          resolution: [
            'Zaloguj się przez konsolę i sprawdź `show version` / znak zachęty (`switch#` vs `apic#`/`leaf#`), aby potwierdzić uruchomiony tryb OS.',
            'Zweryfikuj zgodność PID w macierzy Cisco Nexus 9000 ACI/NX-OS przed wgraniem docelowego obrazu OS.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy przełącznik Nexus 93180YC-FX3 może uruchamiać jednocześnie NX-OS Standalone i Cisco ACI lub przełączać się na żywo bez przestoju?',
          a: 'B1-B2: Nie, uruchamia jeden tryb OS naraz, a zmiana trybu wymaga wyczyszczenia konfiguracji i restartu. Szczegóły Senior: Mimo że dwutrybowe SKU Cloud Scale współdzielą ten sam układ fizyczny, NX-OS (`nxos64-cs`) i ACI (`aci-n9000dk9`) mają zupełnie różne jądra, płaszczyzny sterowania i bazy konfiguracji; konwersja wymaga `write erase`, podmiany obrazu na bootflash oraz zimnego restartu przez konsolę OOB.'
        },
        {
          q: 'Jaka jest fundamentalna różnica między zarządzaniem Nexus 9000 przez Cisco NDFC a pracą w trybie Cisco ACI?',
          a: 'B1-B2: NDFC automatyzuje standardowe przełączniki NX-OS, podczas gdy ACI zastępuje NX-OS własnym systemem fabryki kontrolowanym przez APIC. Szczegóły Senior: Z NDFC przełączniki pozostają w trybie NX-OS Standalone ze standardowym BGP EVPN/OSPF/vPC i pełną widocznością CLI; w trybie ACI uruchamiają obraz ACI, blokują lokalny zapis CLI i polegają na APIC `policyelem`, IS-IS oraz COOP.'
        },
        {
          q: 'Które rodziny sprzętu Nexus 9000/9800 nie mogą działać w trybie Cisco ACI, mimo że obsługują NX-OS?',
          a: 'B1-B2: Platformy głębokobuforowe serii `-R` oraz przełączniki Nexus 9800 wspierają wyłącznie NX-OS. Szczegóły Senior: Cisco ACI jest przeznaczone dla Cloud Scale SKU Nexus 9300/9500 z macierzy zgodności ACI; karty liniowe Merchant+ `-R`/`-R2`, przełączniki spine Silicon One Nexus 9800 oraz wybrane wyspecjalizowane SKU UPOE+/brzegowe nie wspierają obrazów ACI.'
        },
        {
          q: 'Dlaczego przed konwersją z NX-OS do ACI trzeba obowiązkowo zweryfikować pozapasmowy dostęp po konsoli szeregowej?',
          a: 'B1-B2: Wyczyszczenie konfiguracji i zmiana obrazu rozruchowego usuwa adres IP `mgmt0` oraz dostęp SSH podczas restartu. Szczegóły Senior: Ponieważ `write erase` kasuje adresację `mgmt0`, VRF-y i klucze SSH zanim nowy obraz zainicjuje POAP lub wykrywanie APIC, każda literówka w zmiennej boot lub brakujący plik zostawia przełącznik w `loader>`, dostępnym wyłącznie z konsoli.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Nadzór nad trybami platformy i lista kontrolna przed konwersją',
        objectives: [
          'Rozróżnić tryby NX-OS Standalone, NX-OS zarządzany przez NDFC i tryb ACI na tym samym sprzęcie Cloud Scale',
          'Zbudować procedurę SOP konwersji trybu offline z weryfikacją konsoli OOB i sum kontrolnych'
        ],
        steps: [
          'Sprawdź, które SKU z mieszanego zestawienia (93180YC-FX3, 9364C-GX, 9636C-R, 9808) mogą uruchamiać ACI, a które wyłącznie NX-OS.',
          'Udokumentuj dokładną kolejność kopii zapasowej, weryfikacji MD5/SHA256, `write erase`, aktualizacji zmiennej boot oraz testu konsoli do przełączenia 93180YC-FX3 z NX-OS na ACI.',
          'Wyjaśnij, dlaczego migracja do NDFC zachowuje klasyczną diagnostykę NX-OS CLI, podczas gdy ACI wymienia całą płaszczyznę sterowania.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. nx5d2a-hw-sup-lc-fm-roles
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-sup-lc-fm-roles',
    {
      title: 'Ролі пересилання Supervisor, System Controller, Line Card і Fabric Module у Nexus 9500',
      designBrief:
        'Відстежте точні маршрути площини керування, моніторингу середовища та площини даних крізь Supervisors, System Controllers, Line Cards і Fabric Modules у модульному шасі Nexus 9500.',
      overview:
        'Усередині модульного шасі **Nexus 9500** (9504, 9508, 9516) обовʼязки пересилання чітко розділені між чотирма типами апаратних модулів: **Supervisors (SUP)**, **System Controllers (SC)**, **Line Cards (LC)** та **Fabric Modules (FM)**. Усупереч поширеній хибній думці, **Supervisor не пересилає транзитні користувацькі пакети**, а **System Controller ніколи не торкається таблиць маршрутизації**. Усі апаратні пошуки та інкапсуляцію виконують Cloud Scale ASIC на вхідних і вихідних Line Cards, використовуючи задні **Fabric Modules** лише тоді, коли пакети переходять між різними Line Cards.',
      keyConcepts: [
        {
          term: 'Supervisor (SUP) та площина керування EOBC',
          detail: 'Активний і резервний Supervisors запускають x86 control plane NX-OS (BGP, OSPF, EVPN, LACP, CLI, SNMP) і програмують стан RIB/FIB/ACL у локальні CPU та ASIC лінійних карт через внутрішній канал **EOBC (Ethernet Out-of-Band Channel)**. До Supervisor потрапляють лише контрольні пакети й винятки, адресовані CPU комутатора.'
        },
        {
          term: 'System Controller (SC) — інфраструктура шасі',
          detail: 'Два резервовані **System Controllers** (слоти 29–30 у 9504/9508/9516) керують датчиками температури/середовища, вентиляторами, послідовністю живлення PSU, індикацією LED та живленням/станом Fabric Modules — розвантажуючи арбітраж низькорівневих шин шасі від Supervisors.'
        },
        {
          term: 'Локальна комутація на Line Card проти матриці Fabric Module',
          detail: 'Коли вхідний і вихідний порти розташовані на **тому самому Cloud Scale ASIC або тій самій Line Card**, пакети комутуються локально на LC без виходу на задні Fabric Modules. Коли порти знаходяться на **різних Line Cards**, вхідна LC сегментує кадри в комірки, перевіряє кредити **Virtual Output Queueing (VoQ)**, рівномірно розкидає комірки по всіх активних **Fabric Modules** і збирає їх на вихідній LC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Virtual Output Queueing (VoQ) і запобігання Head-of-Line Blocking',
          detail: 'Модульні шасі Nexus 9500 застосовують VoQ із запитом-дозволом через Fabric Modules, щоб перевантаження вихідної Line Card у слоті 4 не гальмувало трафік до незавантаженої Line Card у слоті 2, що прибуває на ту саму вхідну LC. Комірки балансуються між активними FM (слоти 21–26) на апаратній швидкості.'
        },
        {
          title: 'Ізоляція збоїв EOBC та IPC',
          detail: 'Оскільки Supervisors програмують Line Cards через EOBC (внутрішні резервовані Ethernet-канали спільно з System Controllers), помилки CRC на EOBC, затори MTS або подвійна відмова SC можуть ізолювати Line Card від оновлень control plane, навіть якщо наявні записи FIB ще певний час пересилають трафік — створюючи стан split-brain до скидання LC або відновлення EOBC.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не виймайте обидва System Controllers одночасно і не зменшуйте кількість активних Fabric Modules нижче мінімуму, якого вимагають встановлені Line Cards (`-EX`/`-FX`/`-GX`). Зниження кількості FM нижче необхідного рівня деградує міжслотову смугу або вимикає LC; вилучення обох SC зупиняє керування вентиляторами й запускає захисне вимкнення шасі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час заміни модульних Supervisor, SC або Fabric Module переконайтесь у синхронізації Active/Standby Supervisor (`show system redundancy status` = `ha-standby`) та плавно відведіть ECMP/BGP/vPC трафік (`system mode maintenance` / Graceful Insertion and Removal - GIR) перед фізичним витягуванням модуля, забезпечуючи швидке відновлення на сусідньому шасі, якщо модуль не ініціалізується.'
        }
      ],
      cliTitles: [
        'Аудит апаратного стану SUP, SC, LC та FM у Nexus 9500 (Simulated evidence)',
        'Перевірка EOBC, процесора Line Card і здоровʼя міжслотового Fabric (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system redundancy status` підтверджує `Active with HA standby`, `show module` показує `active` + `standby` System Controllers та статус `ok` на всіх встановлених LC і FM, а `show hardware internal eobc stats` підтверджує нуль втрат на лінку EOBC.',
      comparisonTable: {
        title: 'Розподіл апаратних площин у модульному Nexus 9500',
        headers: ['Модуль', 'Роль слотів', 'Control / Management Plane', 'Транзитний шлях Data Plane'],
        rows: [
          ['Supervisor (SUP)', 'Слоти 27–28', 'Запускає демони NX-OS, RIB/EVPN, mgmt0, SSO', 'Лише винятки / CPU-пунти (без транзиту)'],
          ['System Controller (SC)', 'Слоти 29–30', 'Телеметрія PSU/вентиляторів, живлення FM, арбітраж EOBC', 'Нуль пакетів користувацького data plane'],
          ['Line Card (LC)', 'Передні слоти 1–16', 'Локальний CPU LC отримує FIB/ACL через EOBC', 'Усі вхідні/вихідні пошуки та внутрішньокартова комутація'],
          ['Fabric Module (FM)', 'Задні слоти 21–26', 'Керується SC/SUP (без протоколів маршрутизації)', 'Лише міжкартова коміркова комутація']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Line Card у Nexus 9500 припиняє засвоювати нові оновлення BGP/ARP або не синхронізує зміни ACL, хоча порти лишаються Link-Up',
          causes: [
            'Збій внутрішнього каналу EOBC або зависла черга MTS між активним Supervisor і локальним CPU конкретної Line Card.',
            'Перевантаження локального процесора Line Card або розсинхронізація програмування FIB.'
          ],
          resolution: [
            'Перегляньте `show hardware internal eobc stats` та `show system internal mts buffers summary` на наявність заблокованих IPC-повідомлень.',
            'Відведіть трафік через GIR (`system mode maintenance`) або мʼяке вимкнення BGP на зачеплених портах і виконайте `reload module <slot>`, якщо EOBC/IPC не відновився.'
          ]
        },
        {
          symptom: 'Системні аварії сигналізують про втрату керування вентиляторами/живленням або недоступність Fabric Module під час обслуговування шасі',
          causes: [
            'Один із System Controllers відмовив або був нещільно вставлений, залишивши слоти SC 29–30 без резервування.',
            'Задній Fabric Module вийнято без попереднього програмного вимкнення слота.'
          ],
          resolution: [
            'Виконайте `show module` для перевірки слотів 29–30 (`SC`) і `show environment` для стану опитування датчиків.',
            'Перед фізичним вийманням FM виконайте `poweroff module <fm-slot>` і переконайтеся у справності резервного SC перед заміною основного SC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чи проходить транзитний трафік між двома лінійними картами Nexus 9500 через активний Supervisor?',
          a: 'B1-B2: Ні, Supervisor обробляє лише протоколи керування маршрутизацією та менеджмент, і ніколи — транзитні пакети користувачів. Детальніше рівня Senior: Вхідні та вихідні Line Cards виконують усі L2/L3/VXLAN пошуки на власних Cloud Scale ASIC і передають міжслотові комірки даних напряму через задні ортогональні Fabric Modules за механізмом VoQ.'
        },
        {
          q: 'Що відбувається, коли пакет заходить і виходить через порти на тій самій Line Card у Nexus 9500?',
          a: 'B1-B2: Він комутується локально на самій лінійній карті без перетину задніх Fabric Modules. Детальніше рівня Senior: Локальна комутація лишається всередині Cloud Scale ASIC (або локальної шини карти), зберігаючи пропускну здатність задніх Fabric Modules і уникаючи додаткової міжслотової затримки серіалізації.'
        },
        {
          q: 'Яка конкретна роль двох System Controllers (SC) у шасі Nexus 9500?',
          a: 'B1-B2: System Controllers керують живленням, вентиляторами та внутрішньою шиною керування шасі, а не маршрутизацією чи пакетами. Детальніше рівня Senior: SC (слоти 29–30) беруть на себе моніторинг середовища, керування вентиляторами/PSU, ініціалізацію Fabric Modules і арбітраж каналу EOBC, розвантажуючи Supervisors.'
        },
        {
          q: 'Навіщо всередині модульного Nexus 9500 потрібен EOBC і як проявляється несправність EOBC?',
          a: 'B1-B2: EOBC — це внутрішня мережа керування, яка зʼєднує Supervisor з кожною Line Card для завантаження маршрутів і збору винятків. Детальніше рівня Senior: Оскільки через EOBC ідуть оновлення FIB, IPC-повідомлення MTS та пуновані до CPU контрольні пакети між SUP і LC, помилки EOBC спричиняють зупинку програмування RIB-у-FIB, флапи протоколів (BFD/BGP/LACP) або перезавантаження модулів при справних задніх Fabric Modules.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Проходження пакета через модульне шасі Nexus 9508',
        objectives: [
          'Простежити маршрути пакетів intra-LC, inter-LC та CPU-punt через SUP, SC, LC і FM',
          'Перевірити процедуру відведення трафіку GIR перед заміною FM або LC'
        ],
        steps: [
          'Простежте потік 100G від `Eth1/1` до `Eth1/10` (одна LC) проти `Eth1/1` до `Eth3/10` (різні LC) і вкажіть, які модулі обробляють пакет.',
          'Простежте OSPF Hello, що надходить на `Eth1/1`, за шляхом: вхідний ASIC -> EOBC -> Active Supervisor -> синхронізація SSO на Standby Supervisor.',
          'Складіть точний перелік перевірок до і після `poweroff module` / GIR при заміні Fabric Module у слоті 22.'
        ]
      }
    },
    {
      title: 'Role przekazywania Supervisor, System Controller, Line Card i Fabric Module w Nexus 9500',
      designBrief:
        'Prześledź dokładne ścieżki płaszczyzny sterowania, zarządzania środowiskiem i płaszczyzny danych przez moduły Supervisor, System Controller, Line Card oraz Fabric Module w obudowie modularnej Nexus 9500.',
      overview:
        'Wewnątrz obudowy modularnej **Nexus 9500** (9504, 9508, 9516) odpowiedzialność za przekazywanie ruchu jest ściśle podzielona między cztery typy modułów: **Supervisors (SUP)**, **System Controllers (SC)**, **Line Cards (LC)** i **Fabric Modules (FM)**. Wbrew częstemu mitowi **Supervisor nie przesyła tranzytowych pakietów użytkowników**, a **System Controller nigdy nie dotyka tablic routingu**. Wszelkie przeszukiwania sprzętowe i enkapsulację realizują układy Cloud Scale ASIC na wejściowych i wyjściowych kartach Line Card, wykorzystując tylne **Fabric Modules** wyłącznie wtedy, gdy pakiety przechodzą między różnymi kartami LC.',
      keyConcepts: [
        {
          term: 'Supervisor (SUP) i płaszczyzna sterowania EOBC',
          detail: 'Aktywny i rezerwowy Supervisor uruchamiają płaszczyznę sterowania NX-OS na x86 (BGP, OSPF, EVPN, LACP, CLI, SNMP) oraz programują stan RIB/FIB/ACL w lokalnych procesorach i układach ASIC kart liniowych przez wewnętrzny kanał **EOBC (Ethernet Out-of-Band Channel)**. Do Supervisora trafiają wyłącznie pakiety sterujące i wyjątki kierowane do CPU przełącznika.'
        },
        {
          term: 'System Controller (SC) — infrastruktura obudowy',
          detail: 'Dwa redundantne moduły **System Controller** (sloty 29–30 w 9504/9508/9516) zarządzają czujnikami środowiskowymi, wentylatorami, sekwencjonowaniem zasilaczy PSU, diodami LED oraz zasilaniem/stanem Fabric Modules — odciążając Supervisora z niskopoziomowej arbitrażu szyn obudowy.'
        },
        {
          term: 'Przełączanie lokalne na Line Card vs matryca Fabric Module',
          detail: 'Gdy port wejściowy i wyjściowy znajdują się na **tym samym układzie Cloud Scale ASIC lub tej samej karcie Line Card**, pakiety są przełączane lokalnie na LC bez przechodzenia przez tylne Fabric Modules. Gdy porty leżą na **różnych kartach Line Card**, wejściowa LC dzieli ramki na komórki, sprawdza kredyty **Virtual Output Queueing (VoQ)**, rozprasza komórki równomiernie przez aktywne **Fabric Modules** i scala je na wyjściowej LC.'
        }
      ],
      architectureDetails: [
        {
          title: 'Virtual Output Queueing (VoQ) i zapobieganie blokowaniu Head-of-Line',
          detail: 'Modularne obudowy Nexus 9500 stosują mechanizm VoQ żądanie-przydział przez Fabric Modules, aby przeciążenie na wyjściowej karcie w slocie 4 nie wstrzymywało ruchu kierowanego do nieobciążonej karty w slocie 2 przychodzącego na tę samą kartę wejściową. Komórki są równoważone między aktywnymi FM (sloty 21–26) z prędkością sprzętową.'
        },
        {
          title: 'Izolacja awarii EOBC i IPC',
          detail: 'Ponieważ Supervisori programują karty Line Card przez EOBC (wewnętrzne redundantne kanały Ethernet zarządzane wspólnie z System Controllers), błędy CRC na EOBC, zatory MTS lub podwójna awaria SC mogą odciąć kartę liniową od aktualizacji płaszczyzny sterowania, podczas gdy istniejące wpisy FIB nadal chwilowo kierują ruch — tworząc split-brain aż do resetu LC lub odzyskania EOBC.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wyjmuj obu modułów System Controller jednocześnie ani nie redukuj liczby aktywnych Fabric Modules poniżej minimum wymaganego przez zainstalowane Line Cards (`-EX`/`-FX`/`-GX`). Spadek liczby FM poniżej progu obniża przepustowość międzyslotową lub wyłącza LC; usunięcie obu SC odcina kontrolę wentylatorów i wywołuje ochronne wyłączenie obudowy.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Podczas wymiany modularnego Supervisora, SC lub Fabric Module potwierdź pełną synchronizację Active/Standby (`show system redundancy status` = `ha-standby`) i płynnie odprowadź ruch ECMP/BGP/vPC (`system mode maintenance` / Graceful Insertion and Removal - GIR) przed fizycznym wysunięciem modułu, co gwarantuje szybkie przejęcie ruchu przez sąsiednią obudowę w razie błędu inicjalizacji.'
        }
      ],
      cliTitles: [
        'Audyt stanu sprzętowego SUP, SC, LC i FM w Nexus 9500 (Simulated evidence)',
        'Sprawdzenie EOBC, procesora Line Card i kondycji międzyslotowego Fabric (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show system redundancy status` potwierdza `Active with HA standby`, `show module` pokazuje `active` + `standby` System Controllers oraz status `ok` wszystkich zainstalowanych LC i FM, a `show hardware internal eobc stats` wykazuje zero odrzuceń na łączu EOBC.',
      comparisonTable: {
        title: 'Podział płaszczyzn sprzętowych w modularnym Nexus 9500',
        headers: ['Moduł', 'Rola slotów', 'Control / Management Plane', 'Ścieżka tranzytowa Data Plane'],
        rows: [
          ['Supervisor (SUP)', 'Sloty 27–28', 'Uruchamia demony NX-OS, RIB/EVPN, mgmt0, SSO', 'Wyłącznie wyjątki / CPU punts (bez tranzytu)'],
          ['System Controller (SC)', 'Sloty 29–30', 'Telemetria PSU/wentylatorów, zasilanie FM, arbitraż EOBC', 'Zero pakietów danych użytkownika'],
          ['Line Card (LC)', 'Przednie sloty 1–16', 'Lokalny CPU LC odbiera FIB/ACL przez EOBC', 'Wszystkie lookup-y we/wy i przełączanie wewnątrz LC'],
          ['Fabric Module (FM)', 'Tylne sloty 21–26', 'Zarządzany przez SC/SUP (brak protokołów routingu)', 'Wyłącznie przełączanie komórkowe między LC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Karta liniowa Nexus 9500 przestaje uczyć się nowych aktualizacji BGP/ARP lub nie synchronizuje zmian ACL, choć porty pozostają Link-Up',
          causes: [
            'Usterka wewnętrznego kanału EOBC lub zablokowana kolejka MTS między aktywnym Supervisorem a lokalnym CPU danej karty Line Card.',
            'Przeciążenie lokalnego procesora Line Card lub rozsynchronizowanie programowania FIB.'
          ],
          resolution: [
            'Sprawdź `show hardware internal eobc stats` oraz `show system internal mts buffers summary` pod kątem zablokowanych komunikatów IPC.',
            'Odprowadź ruch przez GIR (`system mode maintenance`) lub miękkie wyłączenie BGP na objętych portach i wykonaj `reload module <slot>`, jeśli EOBC/IPC pozostaje zablokowane.'
          ]
        },
        {
          symptom: 'Alarmy systemowe ostrzegają o utracie zarządzania wentylatorami/zasilaniem lub niedostępności Fabric Module podczas prac serwisowych',
          causes: [
            'Jeden z modułów System Controller uległ awarii lub nie jest poprawnie osadzony, pozbawiając sloty SC 29–30 redundancji.',
            'Tylny Fabric Module został wysunięty bez uprzedniego wyłączenia slotu programowo.'
          ],
          resolution: [
            'Uruchom `show module`, aby zweryfikować sloty 29–30 (`SC`), oraz `show environment` dla odpytywania czujników.',
            'Wykonaj `poweroff module <fm-slot>` przed fizycznym wysunięciem FM i potwierdź sprawność zapasowego SC przed wymianą głównego SC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czy ruch tranzytowy między dwiema kartami liniowymi Nexus 9500 przechodzi przez aktywnego Supervisora?',
          a: 'B1-B2: Nie, Supervisor obsługuje tylko protokoły sterowania routingiem i zarządzanie, nigdy tranzytowe pakiety danych użytkowników. Szczegóły Senior: Wejściowe i wyjściowe karty Line Card realizują wszystkie wyszukiwania L2/L3/VXLAN w układach Cloud Scale ASIC i wymieniają między sobą komórki danych bezpośrednio przez tylne ortogonalne Fabric Modules za pomocą mechanizmu VoQ.'
        },
        {
          q: 'Co dzieje się, gdy pakiet wchodzi i wychodzi przez porty na dokładnie tej samej karcie Line Card w Nexus 9500?',
          a: 'B1-B2: Zostaje przełączony lokalnie na karcie liniowej bez przechodzenia przez tylne Fabric Modules. Szczegóły Senior: Przełączanie lokalne pozostaje wewnątrz układu Cloud Scale ASIC karty (lub lokalnej magistrali karty), oszczędzając przepustowość tylnych Fabric Modules i unikając dodatkowego opóźnienia serializacji międzyslotowej.'
        },
        {
          q: 'Jaka jest dokładna rola dwóch modułów System Controller (SC) w obudowie Nexus 9500?',
          a: 'B1-B2: System Controllery zarządzają zasilaniem, chłodzeniem i wewnętrzną magistralą sterującą obudowy, a nie routingiem czy pakietami. Szczegóły Senior: Moduły SC (sloty 29–30) przejmują monitoring środowiskowy, sterowanie wentylatorami/PSU, inicjalizację Fabric Modules oraz arbitraż kanału EOBC, odciążając Supervisori.'
        },
        {
          q: 'Do czego służy EOBC wewnątrz modularnego przełącznika Nexus 9500 i jak objawia się usterka EOBC?',
          a: 'B1-B2: EOBC to wewnętrzna sieć sterująca łącząca Supervisora z każdą kartą Line Card w celu przesyłania tras i zbierania wyjątków. Szczegóły Senior: Ponieważ przez EOBC płyną aktualizacje FIB, komunikaty IPC MTS oraz pakiety kontrolne kierowane do CPU między SUP a LC, błędy EOBC powodują zastoje programowania RIB-do-FIB, niestabilność protokołów (BFD/BGP/LACP) lub restarty modułów nawet przy zdrowych tylnych Fabric Modules.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Ścieżka pakietu w modularnej obudowie Nexus 9508',
        objectives: [
          'Prześledzić ścieżki pakietów intra-LC, inter-LC oraz CPU-punt przez SUP, SC, LC i FM',
          'Zweryfikować procedurę odprowadzania ruchu GIR przed symulowaną wymianą FM lub LC'
        ],
        steps: [
          'Prześledź przepływ 100G z `Eth1/1` do `Eth1/10` (ta sama LC) vs z `Eth1/1` do `Eth3/10` (różne LC) i wskaż moduły dotykające pakietu.',
          'Prześledź pakiet OSPF Hello przychodzący na `Eth1/1` przez ścieżkę: wejściowy ASIC -> EOBC -> Active Supervisor -> synchronizacja SSO na Standby Supervisor.',
          'Zapisz dokładną listę sprawdzeń przed i po `poweroff module` / GIR podczas wymiany Fabric Module w slocie 22.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. nx5d2a-hw-cloudscale-asic-forwarding
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-cloudscale-asic-forwarding',
    {
      title: 'Основи Cloud Scale ASIC: апаратне пересилання проти програмних CPU-пунтів (CoPP)',
      designBrief:
        'Дослідіть конвеєр пересилання пакетів у Cloud Scale ASIC, розмежуйте апаратне пересилання на швидкості лінії від тригерів CPU-пунтів і налаштуйте політики CoPP за допомогою апаратних лічильників.',
      overview:
        'На швидкості лінії **Cloud Scale ASIC** виконує парсинг на вході, пошук L2/L3/VXLAN, полісинг ACL/QoS, перезапис/інкапсуляцію та постановку в черги на виході повністю у кремнії — жодного разу не залучаючи x86 CPU комутатора. Лише **виняткові пакети та пакети площини керування** (ARP/ND, BGP/OSPF/IS-IS/BFD, LACP, STP, TTL=1/ICMP, glean-суміжності, DHCP relay) спрямовуються внутрішніми **чергами punt** до CPU через внутрішній інтерфейс CPU-MAC inband. Оскільки x86 CPU обробляє десятки тисяч пакетів за секунду проти мільярдів у кремнії, **Control Plane Policing (CoPP)** слугує критичним апаратним екраном, що захищає суміжності маршрутизації від штормів пунтів.',
      keyConcepts: [
        {
          term: 'Уніфікований конвеєр пошуку Cloud Scale',
          detail: 'Кристал Cloud Scale використовує уніфікований програмований конвеєр пересилання, де пошук L2 MAC, L3 host (`/32`/`/128`), LPM префікса, інкапсуляція/декапсуляція VXLAN VTEP та безпекові ACL/QoS виконуються детерміновано в залізі на мультитерабітних швидкостях — незалежно від того, чи це чистий L2, L3 або VXLAN EVPN.'
        },
        {
          term: 'Причини апаратних пунтів і пастка glean-суміжностей',
          detail: 'Типові тригери пунту — привітання протоколів маршрутизації, ARP/ND, IP options, `TTL <= 1`, перевірки перевищення MTU та **glean-суміжності** (трафік до невирішеного IP у безпосередньо підключеній підмережі SVI). Неконтрольовані glean-сканування (наприклад, сканування портів по серверному VLAN `/22`) породжують масивні шторми CPU-пунтів.'
        },
        {
          term: 'Апаратне обмеження швидкості CoPP і розділення черг punt',
          detail: 'NX-OS розгортає базовий `copp-profile` (`strict`, `moderate`, `lenient`, `dense`), запрограмований безпосередньо в **апаратні вхідні полісери** перед CPU. Окремі апаратні черги punt не дають низькопріоритетним потокам glean або ICMP-TTL-expired заморити голодом високопріоритетні BFD, BGP, LACP та vPC CFS keepalive.'
        }
      ],
      architectureDetails: [
        {
          title: 'Кореляція апаратних і програмних лічильників',
          detail: 'Ефективний тріаж Nexus порівнює три рівні: (1) апаратні скиди за класами CoPP (`show policy-map interface control-plane`), (2) лічильники причин inband/punt між ASIC та CPU (`show hardware internal cpu-mac inband counters` / `show system internal pktmgr stats`) і (3) статистику сокетів/процесів (`netstat` / `show bgp`). Високі скиди CoPP у `class-default` або `glean` вказують на сканування хостів, тоді як скиди у `critical`/`important` — на голодування BGP/BFD.'
        },
        {
          title: 'TTL-1, traceroute та апаратні ліміти ICMP',
          detail: 'Оскільки пакети з `TTL=1` потребують генерації ICMP Time Exceeded програмно на CPU (під дією полісерів CoPP `ttl1`/`icmp` і лімітів `ip icmp-errors`), інтенсивні сканування traceroute або петлі маршрутизації L3 швидко насичують класи CoPP ICMP/TTL1 без впливу на звичайний транзитний трафік.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вимикайте CoPP (`no service-policy input` на `control-plane`) і не послаблюйте сліпо полісери `glean`/`ttl1` під час пошуку несправностей — це відкриває x86 CPU для DoS-затоплення на швидкості лінії, що валить BGP/BFD/LACP. І навпаки, застосування `copp-profile strict` на високонавантажених border-leaf без аудиту кількості BGP-пірів може скидати легітимні оновлення BGP або пакети BFD.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед налаштуванням власних класів CoPP (`copp copy profile ...`) збережіть `checkpoint pre-copp` і зафіксуйте добовий базовий рівень скидів `show policy-map interface control-plane`. Застосовуйте зміни CoPP у вікні змін із консольною страховкою чи запланованим відкатом (`rollback running-config checkpoint pre-copp`), якщо суміжності маршрутизації почнуть падати.'
        }
      ],
      cliTitles: [
        'Інспекція скидів апаратних полісерів CoPP і активного профілю (Simulated evidence)',
        'Діагностика причин CPU-пунтів та апаратних черг inband (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show policy-map interface control-plane` показує нуль скидів у `copp-system-p-class-critical` (BGP/OSPF/BFD/LACP) та `important`, тоді як поодинокі скиди у `glean` або `undesirable` підтверджують, що CoPP захищає CPU від сканувань підмережі без шкоди для транзитного пересилання.',
      comparisonTable: {
        title: 'Апаратне пересилання Cloud Scale проти обробки CPU-пунтів',
        headers: ['Категорія трафіку', 'Хто обробляє', 'Апаратний механізм', 'Ризик за неправильного налаштування'],
        rows: [
          ['Звичайний транзит L2/L3/VXLAN', 'Cloud Scale ASIC', 'Апаратний конвеєр MAC/FIB/NVE', 'Вичерпання TCAM/таблиць -> скиди/флуд'],
          ['BGP / OSPF / IS-IS / BFD / LACP', 'CPU (захищений punt)', 'Високопріоритетний CoPP `critical`/`important`', 'Занадто жорсткий CoPP -> флапи сусідів/BFD'],
          ['Нерозвʼязані хости підмережі (Glean)', 'CPU (обмежений punt)', 'Апаратний полісер CoPP `glean`', 'Скан портів -> сплеск ARP/CPU при слабкому CoPP'],
          ['TTL=1 / MTU Exceeded / IP Options', 'CPU (обмежений punt)', 'Полісер CoPP `ttl1` / `exception`', 'Петля L3 -> шторм CPU-пунтів'],
          ['Невідомі/пошкоджені кадри керування', 'ASIC / низькопріоритетний CoPP', 'Полісер CoPP `class-default` / drop', 'DoS на CPU при вимкненому CoPP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесії BGP і BFD періодично флапають на leaf-комутаторі під час високого трафіку або сканування підмережі, а ping до локального SVI гальмує',
          causes: [
            'Хост або сканер перебирає невикористані IP-адреси у великому SVI `/21`, породжуючи лавину **glean**-пунтів до CPU.',
            'Занадто мʼякий профіль CoPP (`lenient`) або конкуренція у спільній черзі punt блокує обробку BGP/BFD на CPU.'
          ],
          resolution: [
            'Перевірте `show policy-map interface control-plane` на стрімке зростання `violated` у `glean`, `arp` або `class-default` та `show processes cpu sort`.',
            'Коротко зніміть дамп пунтованого трафіку через `ethanalyzer local interface inband capture-filter ... limit-captured-frames 100`, щоб знайти джерело і заблокувати його вхідним порт-ACL.'
          ]
        },
        {
          symptom: 'Легітимні піри OSPF/BGP або сплески маршрутів VXLAN EVPN губляться під час масштабної конвергенції на border-leaf',
          causes: [
            'Пороги CIR/PIR за замовчуванням у `copp-profile strict` для класів `critical` чи `important` затісні для десятків високошвидкісних сусідів BGP/BFD.',
            'Зворотний тиск апаратної черги punt під час одночасної перебудови пірів.'
          ],
          resolution: [
            'Перевірте `show policy-map interface control-plane class copp-system-p-class-critical` на ненульові `violated` пакети.',
            'Склонуйте профіль (`copp copy profile strict prefix custom-dc`) та обережно підніміть PIR/BC лише для підтвердженого класу маршрутизації замість вимкнення CoPP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор Cloud Scale на 3.6 Tbps усе одно може втрачати пакети BGP або BFD при затопленні його x86 CPU?',
          a: 'B1-B2: ASIC пересилає звичайний трафік даних у залізі, але протоколи маршрутизації на кшталт BGP та BFD має обробляти CPU комутатора. Детальніше рівня Senior: Тоді як транзит data plane лишається у кремнії, контрольні пакети й винятки (glean, ARP, TTL=1) проходять через внутрішні черги punt CPU-MAC inband до x86 CPU. Без розділення черг і апаратного лімітування CoPP потік винятків перевантажує потоки CPU і валить суміжності.'
        },
        {
          q: 'Що таке glean-пунт на Nexus 9000 і чому це класичний вектор DoS-атак у ЦОД?',
          a: 'B1-B2: Glean-пунт виникає, коли приходить трафік до IP із підключеної підмережі, для якого ще немає запису ARP. Детальніше рівня Senior: Коли пакети влучають у підключений префікс SVI без розвʼязаної суміжності `/32`, Cloud Scale ASIC перенаправляє пакет до CPU, щоб NX-OS надіслав ARP-запит. Сканування тисяч порожніх IP у великому `/21` VLAN спричиняє glean-шторм, якщо не працює полісер CoPP `glean`.'
        },
        {
          q: 'Як переглянути пакети, що реально доходять до CPU площини керування Nexus, без налаштування зовнішньої сесії SPAN?',
          a: 'B1-B2: Скористайтеся вбудованим інструментом захоплення пакетів `ethanalyzer local interface inband` у NX-OS. Детальніше рівня Senior: `ethanalyzer` перехоплює лише кадри на внутрішньому шляху CPU-MAC inband (пунтовані контрольні/виняткові пакети та згенеровані CPU кадри) — і ніколи звичайний транзит ASIC, що робить його безпечним при використанні `limit-captured-frames` і фільтрів.'
        },
        {
          q: 'Чому глобальне вимкнення CoPP (`no service-policy`) майже ніколи не є прийнятним кроком діагностики?',
          a: 'B1-B2: Видалення CoPP відкриває CPU комутатора для потоку пакетів на повній швидкості дроту, що може покласти комутатор. Детальніше рівня Senior: Замість видалення CoPP перевірте `show policy-map interface control-plane`, визначте конкретний клас, що відкидає легітимний трафік, клонуйте профіль через `copp copy profile` та налаштуйте лише цей клас, лишивши `glean`, `ttl1` і `class-default` під захистом.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Ізоляція CoPP-пунтів і тріаж через `ethanalyzer` inband',
        objectives: [
          'Розмежувати апаратне транзитне пересилання та черги CPU-пунтів за допомогою лічильників NX-OS',
          'Безпечно використати `ethanalyzer local interface inband` для виявлення джерела шторму glean/punt'
        ],
        steps: [
          'Запустіть `show copp status` і зіставте, які класи CoPP обслуговують BFD, BGP, ARP, glean і TTL=1.',
          'Змоделюйте сканування невикористаних IP у підмережі SVI та простежте зростання скидів `glean` у `show policy-map interface control-plane` без впливу на транзит.',
          'Захопіть 50 кадрів inband командою `ethanalyzer local interface inband limit-captured-frames 50` та опишіть ізоляцію джерела без послаблення CoPP.'
        ]
      }
    },
    {
      title: 'Podstawy Cloud Scale ASIC: przekazywanie sprzętowe vs programowe CPU punts (CoPP)',
      designBrief:
        'Przeanalizuj potok przekazywania pakietów w Cloud Scale ASIC, rozróżnij sprzętowe przełączanie z prędkością łącza od wyzwalaczy CPU punt i zaprojektuj polityki CoPP z wykorzystaniem liczników sprzętowych.',
      overview:
        'Z pełną prędkością łącza **Cloud Scale ASIC** wykonuje parsowanie wejściowe, przeszukiwania L2/L3/VXLAN, egzekwowanie ACL/QoS, przepisanie/enkapsulację oraz kolejkowanie wyjściowe całkowicie w krzemie — nigdy nie angażując procesora x86 przełącznika. Jedynie **pakiety wyjątków i płaszczyzny sterowania** (ARP/ND, BGP/OSPF/IS-IS/BFD, LACP, STP, TTL=1/ICMP, sąsiedztwa glean, DHCP relay) są przekazywane wewnętrznymi **kolejkami punt** do CPU przez interfejs CPU-MAC inband. Ponieważ CPU x86 przetwarza dziesiątki tysięcy pakietów na sekundę wobec miliardów w krzemie, **Control Plane Policing (CoPP)** stanowi kluczową zaporę sprzętową chroniącą sesje routingu przed zalaniami punt.',
      keyConcepts: [
        {
          term: 'Zunifikowany potok wyszukiwania Cloud Scale',
          detail: 'Układ Cloud Scale stosuje zunifikowany programowalny potok przekazywania, w którym przeszukiwania L2 MAC, L3 host (`/32`/`/128`), prefiksów LPM, enkapsulacja/dekapsulacja VXLAN VTEP oraz ACL/QoS wykonują się deterministycznie w sprzęcie przy wieloterabitowych prędkościach — niezależnie od tego, czy ruch jest czystym L2, routingiem L3 czy VXLAN EVPN.'
        },
        {
          term: 'Powody sprzętowych puntów i pułapka sąsiedztw glean',
          detail: 'Typowe wyzwalacze punt to powitania protokołów routingu, ARP/ND, opcje IP, `TTL <= 1`, testy przekroczenia MTU oraz **sąsiedztwa glean** (ruch kierowany na nierozwiązany adres IP w bezpośrednio podłączonej podsieci SVI). Niekontrolowane skanowanie glean (np. skan portów po serwerowym VLAN `/22`) wywołuje gwałtowne burze CPU punt.'
        },
        {
          term: 'Sprzętowe limitowanie CoPP i separacja kolejek punt',
          detail: 'NX-OS wdraża domyślny `copp-profile` (`strict`, `moderate`, `lenient`, `dense`) zaprogramowany bezpośrednio w **sprzętowych policerach wejściowych** przed CPU. Osobne sprzętowe kolejki punt zapobiegają zagłodzeniu krytycznych ramek BFD, BGP, LACP i vPC CFS keepalive przez niskopriorytetowy ruch glean lub ICMP-TTL-expired.'
        }
      ],
      architectureDetails: [
        {
          title: 'Korelacja liczników sprzętowych i programowych',
          detail: 'Skuteczny triaż Nexus porównuje trzy warstwy: (1) sprzętowe odrzucenia w klasach CoPP (`show policy-map interface control-plane`), (2) liczniki powodów inband/punt między ASIC a CPU (`show hardware internal cpu-mac inband counters` / `show system internal pktmgr stats`) oraz (3) statystyki gniazd/procesów (`netstat` / `show bgp`). Wysokie odrzucenia CoPP w `class-default` lub `glean` wskazują na skanowanie hostów, a odrzucenia w `critical`/`important` — na głodzenie BGP/BFD.'
        },
        {
          title: 'TTL-1, traceroute i sprzętowe limity ICMP',
          detail: 'Ponieważ pakiety z `TTL=1` wymagają wygenerowania komunikatów ICMP Time Exceeded programowo na CPU (podlegających policerom CoPP `ttl1`/`icmp` i limitom `ip icmp-errors`), intensywne skany traceroute lub pętle routingu L3 szybko wysycają klasy CoPP ICMP/TTL1 bez wpływu na zwykły ruch tranzytowy.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wyłączaj CoPP (`no service-policy input` na `control-plane`) ani nie luzuj na ślepo policerów `glean`/`ttl1` podczas diagnostyki — wystawia to CPU x86 bezpośrednio na zalania DoS z prędkością łącza, co zrywa BGP/BFD/LACP. Z drugiej strony ustawienie `copp-profile strict` na gęstych węzłach border-leaf bez audytu liczby sąsiadów BGP może odrzucać poprawne aktualizacje BGP lub pakiety BFD.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Przed modyfikacją klas CoPP (`copp copy profile ...`) utwórz `checkpoint pre-copp` i zbierz dobową bazę odrzuceń `show policy-map interface control-plane`. Wprowadzaj korekty CoPP w oknie serwisowym z zabezpieczeniem konsolowym lub zaplanowanym wycofaniem (`rollback running-config checkpoint pre-copp`) na wypadek zerwania sąsiedztw routingu.'
        }
      ],
      cliTitles: [
        'Inspekcja odrzuceń sprzętowych policerów CoPP i profilu (Simulated evidence)',
        'Diagnostyka powodów CPU punt oraz sprzętowych kolejek inband (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show policy-map interface control-plane` wykazuje zero odrzuceń w `copp-system-p-class-critical` (BGP/OSPF/BFD/LACP) i `important`, natomiast pojedyncze odrzucenia w `glean` lub `undesirable` potwierdzają, że CoPP chroni CPU przed skanowaniem podsieci bez szkody dla ruchu tranzytowego.',
      comparisonTable: {
        title: 'Przekazywanie sprzętowe Cloud Scale vs obsługa CPU punt',
        headers: ['Kategoria ruchu', 'Obsługiwane przez', 'Mechanizm sprzętowy', 'Ryzyko błędnej konfiguracji'],
        rows: [
          ['Normalny tranzyt L2/L3/VXLAN', 'Cloud Scale ASIC', 'Sprzętowy potok MAC/FIB/NVE', 'Wyczerpanie TCAM/tablic -> odrzucenia/flooding'],
          ['BGP / OSPF / IS-IS / BFD / LACP', 'CPU (chroniony punt)', 'Wysokopriorytetowy CoPP `critical`/`important`', 'Zbyt ciasny CoPP -> niestabilność sąsiadów/BFD'],
          ['Nierozwiązane hosty w podsieci (Glean)', 'CPU (limitowany punt)', 'Sprzętowy policer CoPP `glean`', 'Skan portów -> skok ARP/CPU przy luźnym CoPP'],
          ['TTL=1 / MTU Exceeded / IP Options', 'CPU (limitowany punt)', 'Policer CoPP `ttl1` / `exception`', 'Pętla L3 -> burza CPU punt'],
          ['Nieznane/uszkodzone ramki sterujące', 'ASIC / niskopriorytetowy CoPP', 'Policer CoPP `class-default` / drop', 'DoS na CPU przy wyłączonym CoPP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesje BGP i BFD okresowo zrywają się na przełączniku leaf podczas dużego ruchu lub skanowania podsieci, a ping do lokalnego SVI zwalnia',
          causes: [
            'Host lub skaner odpytuje nieużywane adresy IP w dużym SVI `/21`, wywołując falę puntów **glean** do CPU.',
            'Zbyt pobłażliwy profil CoPP (`lenient`) lub rywalizacja we wspólnej kolejce punt głodzi przetwarzanie BGP/BFD na CPU.'
          ],
          resolution: [
            'Sprawdź `show policy-map interface control-plane` pod kątem rosnących liczników `violated` w `glean`, `arp` lub `class-default` oraz `show processes cpu sort`.',
            'Wykonaj krótkie przechwycenie przez `ethanalyzer local interface inband capture-filter ... limit-captured-frames 100`, aby namierzyć źródłowy IP/MAC i zablokować go wejściowym ACL na porcie.'
          ]
        },
        {
          symptom: 'Poprawni sąsiedzi OSPF/BGP lub duże serie tras VXLAN EVPN są gubione podczas konwergencji na border-leaf',
          causes: [
            'Domyślne progi CIR/PIR w `copp-profile strict` dla klas `critical` lub `important` są zbyt ciasne dla dziesiątek szybkich sesji BGP/BFD.',
            'Przeciążenie sprzętowej kolejki punt podczas jednoczesnej odbudowy wielu sąsiedztw.'
          ],
          resolution: [
            'Zweryfikuj `show policy-map interface control-plane class copp-system-p-class-critical` pod kątem niezerowych pakietów `violated`.',
            'Sklonuj profil (`copp copy profile strict prefix custom-dc`) i ostrożnie zwiększ PIR/BC wyłącznie dla potwierdzonej klasy routingu zamiast wyłączać CoPP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego przełącznik Cloud Scale 3.6 Tbps nadal potrafi gubić pakiety BGP lub BFD, gdy jego procesor x86 zostanie zalany?',
          a: 'B1-B2: ASIC przesyła normalny ruch danych w sprzęcie, lecz protokoły routingu takie jak BGP i BFD muszą być obsłużone przez CPU przełącznika. Szczegóły Senior: Podczas gdy tranzyt data plane pozostaje w krzemie, pakiety sterujące i wyjątki (glean, ARP, TTL=1) płyną wewnętrznymi kolejkami punt CPU-MAC inband do CPU x86. Bez separacji kolejek i limitowania sprzętowego CoPP zalew wyjątków przeciąża wątki CPU i powoduje zrywanie sesji.'
        },
        {
          q: 'Czym jest punt glean na Nexus 9000 i dlaczego stanowi klasyczny wektor ataków DoS w centrum danych?',
          a: 'B1-B2: Punt glean występuje, gdy ruch trafia na adres IP z podłączonej podsieci, który nie ma jeszcze wpisu ARP. Szczegóły Senior: Gdy pakiety trafiają w podłączony prefiks SVI bez rozwiązanego sąsiedztwa `/32`, układ Cloud Scale ASIC przekazuje pakiet do CPU, aby NX-OS wysłał zapytanie ARP. Skanowanie tysięcy pustych adresów IP w dużym VLAN `/21` wywołuje burzę glean, o ile nie ogranicza jej policer CoPP `glean`.'
        },
        {
          q: 'Jak podejrzeć pakiety faktycznie docierające do CPU płaszczyzny sterowania Nexus bez zestawiania zewnętrznej sesji SPAN?',
          a: 'B1-B2: Użyj wbudowanego narzędzia przechwytywania pakietów `ethanalyzer local interface inband` w NX-OS. Szczegóły Senior: `ethanalyzer` rejestruje wyłącznie ramki na wewnętrznej ścieżce CPU-MAC inband (puntowane pakiety sterujące/wyjątki oraz ramki generowane przez CPU) — nigdy normalny ruch tranzytowy ASIC, dzięki czemu jest bezpieczny z parametrem `limit-captured-frames` i filtrami.'
        },
        {
          q: 'Dlaczego globalne wyłączenie CoPP (`no service-policy`) niemal nigdy nie jest akceptowalnym krokiem diagnostycznym?',
          a: 'B1-B2: Usunięcie CoPP wystawia CPU przełącznika na zalew pakietów z pełną prędkością łącza, co może zawiesić urządzenie. Szczegóły Senior: Zamiast usuwać CoPP, sprawdź `show policy-map interface control-plane`, wskaż konkretną klasę odrzucającą poprawny ruch, sklonuj profil przez `copp copy profile` i dostosuj wyłącznie tę klasę, utrzymując ochronę `glean`, `ttl1` i `class-default`.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Izolacja puntów CoPP i triaż przez `ethanalyzer` inband',
        objectives: [
          'Odróżnić sprzętowe przełączanie tranzytowe od kolejek CPU punt przy użyciu liczników NX-OS',
          'Bezpiecznie użyć `ethanalyzer local interface inband` do zidentyfikowania źródła burzy glean/punt'
        ],
        steps: [
          'Uruchom `show copp status` i przypisz klasy CoPP obsługujące BFD, BGP, ARP, glean i TTL=1.',
          'Zasymuluj skanowanie nieużywanych adresów IP w podsieci SVI i obserwuj wzrost odrzuceń `glean` w `show policy-map interface control-plane` bez wpływu na tranzyt.',
          'Przechwyć 50 ramek inband poleceniem `ethanalyzer local interface inband limit-captured-frames 50` i opisz izolację źródła bez osłabiania CoPP.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. nx5d2a-hw-tcam-tables-resource-limits
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-tcam-tables-resource-limits',
    {
      title: 'TCAM, таблиці пересилання (`system routing template`), ліміти масштабу та вичерпання ресурсів',
      designBrief:
        'Спроєктуйте нарізання регіонів TCAM у Nexus 9000 та профілі таблиць пересилання (UFT/LPM/Host) на платформах EX/FX/FX3/GX, щоб запобігти тихим відмовам програмування ACL і вичерпанню FIB.',
      overview:
        'Cloud Scale ASIC розділяють апаратну памʼять на **таблиці точного збігу / хеш-таблиці SRAM** (MAC, хост-маршрути `/32` та `/128`, ARP/ND, суміжності ECMP), **таблиці префіксів LPM (Longest Prefix Match)** та фіксовані зрізи **TCAM (Ternary Content-Addressable Memory)** для пошуку за масками (`ing-racl`, `egr-racl`, `ing-ifacl`, `qos`, `span`, `redirect`, `ing-sup`). Кожен SKU Nexus 9300/9500 має скінченну ємність апаратних таблиць, яка змінюється залежно від покоління ASIC і функцій (подвійні записи IPv6 або масштаб хостів VXLAN EVPN). Нехтування нарізанням TCAM або вибором `system routing template` до впровадження призводить до раптових збоїв ACL, непрограмованих маршрутів і тихих втрат трафіку.',
      keyConcepts: [
        {
          term: 'Нарізання регіонів TCAM (`hardware access-list tcam region`)',
          detail: 'TCAM поділений на іменовані регіони (`ing-racl`, `egr-racl`, `ing-ifacl`, `vacl`, `qos`, `span`, `redirect`, `arp-ether`, `vpc-convergence`). Увімкнення нових маскованих функцій (наприклад, PBR `redirect`, ERSPAN або великих IPv6 ACL із подвійними записами) потребує звільнення зрізів із невикористовуваних регіонів (зменшення `ing-ifacl` чи `span`) та перезавантаження комутатора/модуля на більшості платформ.'
        },
        {
          term: 'Уніфікована таблиця пересилання та `system routing template`',
          detail: 'Cloud Scale ASIC дозволяють перерозподіляти спільну памʼять хеш/префіксів між **масштабом host/MAC** (великі фабрики L2/VXLAN EVPN) та **масштабом маршрутів LPM** (border-leaf/DCI з великими таблицями IPv4/IPv6 префіксів) через `system routing template-lpm-heavy`, `template-dual-stack` або специфічні профілі платформи — що також потребує збереження конфігурації й перезавантаження.'
        },
        {
          term: 'Тихе вичерпання та ризики режимів відмови',
          detail: 'Коли TCAM заповнюється, NX-OS фіксує `ACLMGR-2-NOMEM` / `ACLQOS-SLOT1-2-ACLQOS_OVERFLOW` і залишає нові ACL незапрограмованими або переводить порти у стан error-disabled / без фільтрації залежно від політики. При вичерпанні таблиць LPM/Host маршрути залишаються в RIB, але не потрапляють до апаратної FIB (`show forwarding consistency`), спричиняючи чорні діри або шторми CPU-пунтів.'
        }
      ],
      architectureDetails: [
        {
          title: 'Подвійна ширина IPv6 та розростання L4-портів',
          detail: 'Один запис IPv6 ACL споживає **подвійну ширину (2x)** записів TCAM порівняно з IPv4 на Cloud Scale ASIC, а діапазони портів TCP/UDP (`range 10000 20000`) чи object-groups без оптимізації LOU (Logical Operation Unit) розгортаються в десятки окремих масок TCAM — вичерпуючи регіони `ing-racl` або `ing-ifacl` набагато швидше, ніж показує кількість рядків у `show running-config`.'
        },
        {
          title: 'Атомарне оновлення ACL і вимога подвійного запасу ємності',
          detail: 'Щоб оновити живий ACL без втрати пакетів під час коміту, NX-OS виконує **атомарне оновлення ACL**: спершу програмує змінений ACL у вільні комірки TCAM, і лише потім вилучає старі записи. Тому оновлення ACL, який уже займає >50% свого регіону TCAM, зазнає невдачі за відсутності вільного запасу (якщо атомарне оновлення тимчасово не вимкнути під час ТО).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Зміна `hardware access-list tcam region` або `system routing template-*` вимагає `copy running-config startup-config` і **холодного перезавантаження** майже на всьому обладнанні Nexus 9000; перевіряйте точні розміри зрізів TCAM та ліміти SKU через `show hardware access-list tcam region` і Cisco Verified Scalability Guide до застосування шаблонів на продуктивних парах vPC.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед перенарізанням TCAM або зміною шаблону маршрутизації на парі vPC зніміть трафік із Leaf A (`system mode maintenance` / GIR), збережіть `checkpoint pre-tcam-carve`, застосуйте нову нарізку, перезавантажте лише Leaf A і перевірте `show hardware access-list resource utilization` та програмування FIB. Якщо Leaf A не пройшов перевірку, відновіть `pre-tcam-carve` у startup-config і перезавантажте Leaf A, не чіпаючи Leaf B.'
        }
      ],
      cliTitles: [
        'Аудит розподілу регіонів TCAM, утилізації та атомарних оновлень (Simulated evidence)',
        'Перевірка масштабу таблиць пересилання, шаблону маршрутизації та узгодженості RIB/FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hardware access-list resource utilization` показує заповнення `< 50%` в активних зрізах `ing-racl`/`egr-racl` (зберігаючи запас для атомарних комітів ACL), а `show hardware capacity forwarding` підтверджує, що поточні лічильники MAC, хостів `/32` та маршрутів LPM суттєво нижчі за ліміти SKU.',
      comparisonTable: {
        title: 'Апаратні структури памʼяті Nexus 9000 і симптоми вичерпання',
        headers: ['Апаратна таблиця', 'Що зберігає', 'Параметр налаштування', 'Симптом вичерпання'],
        rows: [
          ['TCAM (`ing-racl`, `ing-ifacl`, `qos`)', 'Масковані ACL, QoS, PBR `redirect`, SPAN', '`hardware access-list tcam region`', '`ACLQOS_OVERFLOW`, збій редагування ACL, невідфільтровані порти'],
          ['Таблиця LPM (Routing)', 'Агреговані префікси IPv4/IPv6', '`system routing template-lpm-heavy`', 'Маршрути є в RIB, відсутні у FIB; чорні діри'],
          ['Хеш-таблиця Host / MAC', 'MAC, хост-маршрути `/32` і `/128`, ARP/ND', '`system routing template` / режим UFT', 'Колізії хешу, збої ARP, флуд unknown-unicast'],
          ['LOU (Logical Operation Units)', 'Оператори портів TCP/UDP `gt`/`lt`/`range`', 'Консолідація діапазонів портів / object-groups', 'Вибух споживання TCAM від розгортання діапазонів портів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Зміна існуючого вхідного RACL завершується помилкою `%ACLQOS-SLOT1-2-ACLQOS_OVERFLOW: Tcam resource exhausted`, хоча `show hardware access-list resource utilization` показує лише 55% зайнятості',
          causes: [
            'Атомарне оновлення ACL у NX-OS вимагає тимчасового вільного місця в TCAM, рівного розміру оновленого ACL (~55% зайнято + 55% нового > 100%).',
            'Нещодавнє додавання записів IPv6 (подвійної ширини) або діапазонів портів TCP/UDP несподівано роздуло обсяг у TCAM.'
          ],
          resolution: [
            'Перегляньте `show hardware access-list resource utilization` і перевірте розгортання діапазонів портів/object-groups.',
            'Для швидкого помʼякшення оптимізуйте/агрегуйте ACL або заплануйте вікно обслуговування з перенарізанням: зменште невикористовувані зрізи (`vacl`, `span`, `qos`) і подвойте `ing-racl`.'
          ]
        },
        {
          symptom: 'Border-leaf отримує повні префікси BGP WAN/DCI у `show ip bgp` і `show ip route`, але частина підмереж провалюється в чорну діру при транзиті',
          causes: [
            'Базовий шаблон із пріоритетом під хости вичерпав апаратну ємність префіксів LPM на Cloud Scale ASIC.',
            'Велика кількість префіксів IPv6 LPM займає ширші слоти, ніж маршрути IPv4 `/24`.'
          ],
          resolution: [
            'Виконайте `show hardware capacity l3-routes` та `show forwarding consistency ipv4`, щоб виявити незапрограмовані префікси FIB.',
            'Агрегуйте префікси на межі DCI/WAN або заплануйте перезавантаження з переходом на `system routing template-lpm-heavy` (чи перенесіть роль border на `-R` / GX2 із більшим масштабом).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому оновлення ACL може впасти з помилкою вичерпання TCAM, коли таблиця зайнята лише на 55%?',
          a: 'B1-B2: NX-OS потребує достатньо вільного TCAM, щоб завантажити нову копію ACL поруч зі старою перед перемиканням. Детальніше рівня Senior: Атомарні оновлення ACL уникають пропусків фільтрації чи втрати пакетів, спершу програмуючи змінений ACL у вільні комірки перед видаленням старих записів. Щойно ACL перевищує ~50% регіону TCAM, атомарне оновлення не спрацьовує без розширення регіону або агрегування правил.'
        },
        {
          q: 'Чому IPv6 ACL та діапазони портів TCP/UDP споживають у Nexus набагато більше TCAM, ніж здається за рядками конфігу?',
          a: 'B1-B2: Адреси IPv6 ширші, а діапазони портів розпадаються на багато апаратних правил. Детальніше рівня Senior: Записи IPv6 зазвичай займають подвійну ширину (2x) зрізів TCAM на Cloud Scale ASIC, а діапазони портів TCP/UDP (`range 1024 65535`) розгортаються в численні бітові маски TCAM після заповнення апаратних регістрів LOU (Logical Operation Unit).'
        },
        {
          q: 'Що насправді змінює команда `system routing template-lpm-heavy` усередині комутатора Nexus 9000?',
          a: 'B1-B2: Вона перерозподіляє спільну памʼять пересилання ASIC від таблиць MAC/хостів на користь таблиць префіксів IP-маршрутизації. Детальніше рівня Senior: Уніфіковані таблиці пересилання Cloud Scale ділять фізичні банки SRAM між хеш-записами MAC/хостів та префіксами LPM. Перехід на шаблон LPM-heavy збільшує масштаб префіксів IPv4/IPv6 для border-leaf ціною зменшення максимуму L2 MAC/хостів і вимагає перезавантаження.'
        },
        {
          q: 'Як перевірити, що маршрути з `show ip route` справді запрограмовані в Cloud Scale ASIC?',
          a: 'B1-B2: Перевірте команди апаратної ємності пересилання та узгодженості RIB-у-FIB замість припущення, що RIB дорівнює стану ASIC. Детальніше рівня Senior: Виконайте `show hardware capacity forwarding`, `show hardware capacity l3-routes` і `show forwarding consistency ipv4` (разом із `show system internal forwarding ...`), щоб переконатися у відсутності незапрограмованих префіксів чи попереджень про переповнення апаратних таблиць.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Інженерія нарізання TCAM і шаблонів таблиць маршрутизації',
        objectives: [
          'Розрахувати вплив на бюджет TCAM при увімкненні PBR (`redirect`) та IPv6 RACL на leaf Cloud Scale',
          'Перевірити запас ємності RIB-to-FIB перед введенням border-leaf в експлуатацію'
        ],
        steps: [
          'Зніміть базовий вивід `show hardware access-list tcam region` і підсумуйте загальну кількість зрізів TCAM по всіх регіонах.',
          'Складіть план перенарізання, що звільняє 512 зрізів із невикористовуваних регіонів `vacl`/`span`, додаючи 256 зрізів до `redirect` та 256 до `ing-racl` (зі збереженням 50% запасу під атомарне оновлення).',
          'Порівняйте ліміти `show hardware capacity forwarding` для стандартного профілю та `template-lpm-heavy` на вашому цільовому SKU.'
        ]
      }
    },
    {
      title: 'TCAM, tablice przekazywania (`system routing template`), limity skali i wyczerpanie zasobów',
      designBrief:
        'Zaprojektuj podział regionów TCAM w Nexus 9000 oraz szablony tablic przekazywania (UFT/LPM/Host) na platformach EX/FX/FX3/GX, aby zapobiec cichym błędom programowania ACL i wyczerpaniu FIB.',
      overview:
        'Układy Cloud Scale ASIC dzielą pamięć sprzętową na **tablice dokładnego dopasowania / haszowe SRAM** (MAC, trasy hostów `/32` i `/128`, ARP/ND, sąsiedztwa ECMP), **tablice prefiksów LPM (Longest Prefix Match)** oraz stałe wycinki **TCAM (Ternary Content-Addressable Memory)** dla przeszukiwań z maską (`ing-racl`, `egr-racl`, `ing-ifacl`, `qos`, `span`, `redirect`, `ing-sup`). Każdy SKU Nexus 9300/9500 ma skończoną pojemność tablic sprzętowych, zmieniającą się między generacjami ASIC i funkcjami (wpisy IPv6 o podwójnej szerokości lub skala hostów VXLAN EVPN). Brak odpowiedniego podziału TCAM lub wyboru `system routing template` przed wdrożeniem skutkuje nagłymi błędami ACL, nieprogramowaniem tras i cichym odrzucaniem ruchu.',
      keyConcepts: [
        {
          term: 'Podział regionów TCAM (`hardware access-list tcam region`)',
          detail: 'TCAM jest podzielony na nazwane regiony (`ing-racl`, `egr-racl`, `ing-ifacl`, `vacl`, `qos`, `span`, `redirect`, `arp-ether`, `vpc-convergence`). Włączenie nowych funkcji maskowanych (np. PBR `redirect`, ERSPAN czy dużych ACL IPv6 o podwójnej szerokości) wymaga odzyskania wycinków z nieużywanych regionów (zmniejszenie `ing-ifacl` lub `span`) i restartu przełącznika/modułu na większości platform.'
        },
        {
          term: 'Zunifikowana tablica przekazywania i `system routing template`',
          detail: 'Układy Cloud Scale ASIC pozwalają przesuwać wspólną pamięć haszową/prefiksów między **skalą host/MAC** (duże fabryki L2/VXLAN EVPN) a **skalą tras LPM** (węzły border-leaf/DCI z dużymi tablicami prefiksów IPv4/IPv6) poprzez `system routing template-lpm-heavy`, `template-dual-stack` lub profile platformowe — co również wymaga zapisu konfiguracji i restartu.'
        },
        {
          term: 'Ciche wyczerpanie zasobów i zagrożenia trybu awarii',
          detail: 'Gdy TCAM zapełni się, NX-OS loguje `ACLMGR-2-NOMEM` / `ACLQOS-SLOT1-2-ACLQOS_OVERFLOW` i zostawia nowe ACL niezaprogramowane albo przełącza porty w stan error-disabled / bez filtrowania zależnie od polityki. Gdy wyczerpią się tablice LPM/Host, trasy są w RIB, ale nigdy nie trafiają do sprzętowego FIB (`show forwarding consistency`), powodując czarne dziury lub burze CPU punt.'
        }
      ],
      architectureDetails: [
        {
          title: 'Podwójna szerokość IPv6 i ekspansja portów L4',
          detail: 'Pojedynczy wpis IPv6 ACL zużywa **podwójną szerokość (2x)** wpisów TCAM względem IPv4 w układach Cloud Scale ASIC, a zakresy portów TCP/UDP (`range 10000 20000`) lub object-groups bez optymalizacji LOU (Logical Operation Unit) rozwijają się w dziesiątki pojedynczych masek TCAM — wyczerpując regiony `ing-racl` czy `ing-ifacl` znacznie szybciej, niż sugeruje liczba wierszy w `show running-config`.'
        },
        {
          title: 'Atomowa aktualizacja ACL i wymóg podwójnego zapasu',
          detail: 'Aby zaktualizować aktywny ACL bez gubienia pakietów w trakcie zatwierdzania, NX-OS wykonuje **atomową aktualizację ACL**: najpierw programuje zmodyfikowany ACL w wolnych komórkach TCAM, a dopiero potem zwalnia stare wpisy. Dlatego modyfikacja ACL zajmującego już >50% swojego regionu TCAM kończy się błędem bez wolnego zapasu (o ile atomowa aktualizacja nie zostanie wyłączona w oknie serwisowym).'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Zmiana `hardware access-list tcam region` lub `system routing template-*` wymaga `copy running-config startup-config` oraz **zimnego restartu** niemal na całym sprzęcie Nexus 9000; zweryfikuj dokładne rozmiary wycinków TCAM i limity SKU poleceniem `show hardware access-list tcam region` oraz Cisco Verified Scalability Guide przed wdrożeniem szablonów na produkcyjnych parach vPC.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Przed zmianą podziału TCAM lub szablonu routingu na parze vPC odprowadź ruch z Leaf A (`system mode maintenance` / GIR), utwórz `checkpoint pre-tcam-carve`, zastosuj nowy podział, zrestartuj wyłącznie Leaf A i sprawdź `show hardware access-list resource utilization` oraz programowanie FIB. Jeśli Leaf A nie przejdzie weryfikacji, przywróć `pre-tcam-carve` do startup-config i zrestartuj Leaf A bez ruszania Leaf B.'
        }
      ],
      cliTitles: [
        'Audyt przydziału regionów TCAM, wykorzystania i aktualizacji atomowych (Simulated evidence)',
        'Sprawdzenie skali tablic przekazywania, szablonu routingu i spójności RIB/FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hardware access-list resource utilization` wykazuje zajętość `< 50%` w aktywnych wycinkach `ing-racl`/`egr-racl` (utrzymując zapas pod atomowe aktualizacje ACL), a `show hardware capacity forwarding` potwierdza, że bieżące liczniki MAC, hostów `/32` i tras LPM mieszczą się bezpiecznie poniżej limitów SKU.',
      comparisonTable: {
        title: 'Struktury pamięci sprzętowej Nexus 9000 i objawy wyczerpania',
        headers: ['Tablica sprzętowa', 'Przechowuje', 'Parametr strojenia', 'Objaw wyczerpania'],
        rows: [
          ['TCAM (`ing-racl`, `ing-ifacl`, `qos`)', 'Maskowane ACL, QoS, PBR `redirect`, SPAN', '`hardware access-list tcam region`', '`ACLQOS_OVERFLOW`, błąd edycji ACL, niefiltrowane porty'],
          ['Tablica LPM (Routing)', 'Zagregowane prefiksy IPv4/IPv6', '`system routing template-lpm-heavy`', 'Trasy w RIB brakujące w FIB; czarne dziury'],
          ['Tablica haszowa Host / MAC', 'MAC, trasy hostów `/32` i `/128`, ARP/ND', '`system routing template` / tryb UFT', 'Kolizje haszy, błędy ARP, zalewanie unknown-unicast'],
          ['LOU (Logical Operation Units)', 'Operatory portów TCP/UDP `gt`/`lt`/`range`', 'Konsolidacja zakresów portów / object-groups', 'Eksplozja zużycia TCAM przez rozwijanie zakresów portów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Modyfikacja istniejącego wejściowego RACL kończy się błędem `%ACLQOS-SLOT1-2-ACLQOS_OVERFLOW: Tcam resource exhausted`, mimo że `show hardware access-list resource utilization` pokazuje 55% użycia',
          causes: [
            'Atomowa aktualizacja ACL w NX-OS wymaga tymczasowego wolnego miejsca w TCAM równego rozmiarowi aktualizowanego ACL (~55% zajęte + 55% nowe > 100%).',
            'Niedawne dodanie wpisów IPv6 (podwójna szerokość) lub zakresów portów TCP/UDP nieoczekiwanie powiększyło zajętość TCAM.'
          ],
          resolution: [
            'Przeanalizuj `show hardware access-list resource utilization` i sprawdź rozwijanie zakresów portów/object-groups.',
            'Jako szybkie obejście zoptymalizuj/zagreguj ACL lub zaplanuj okno serwisowe na re-carve: zmniejsz nieużywane wycinki (`vacl`, `span`, `qos`) i podwój `ing-racl`.'
          ]
        },
        {
          symptom: 'Border-leaf otrzymuje pełne prefiksy BGP WAN/DCI w `show ip bgp` i `show ip route`, lecz konkretne podsieci wpadają w czarną dziurę podczas tranzytu',
          causes: [
            'Domyślny szablon z priorytetem dla hostów wyczerpał sprzętową pojemność prefiksów LPM w układzie Cloud Scale ASIC.',
            'Wysoka liczba tras IPv6 LPM zajmuje szersze sloty niż prefiksy IPv4 `/24`.'
          ],
          resolution: [
            'Uruchom `show hardware capacity l3-routes` oraz `show forwarding consistency ipv4`, aby wykryć niezaprogramowane prefiksy FIB.',
            'Zagreguj prefiksy na brzegu DCI/WAN lub zaplanuj restart z zastosowaniem `system routing template-lpm-heavy` (albo przenieś rolę border na `-R` / GX2 o wyższej skali).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego aktualizacja ACL może zakończyć się błędem wyczerpania TCAM, gdy wykorzystanie wynosi zaledwie 55%?',
          a: 'B1-B2: NX-OS potrzebuje tyle wolnego miejsca w TCAM, aby wgrać nową kopię ACL obok starej przed przełączeniem. Szczegóły Senior: Atomowe aktualizacje ACL zapobiegają lukom w filtrowaniu czy stratom pakietów, programując zmieniony ACL w wolnych wpisach przed usunięciem starych. Gdy ACL przekracza ~50% swojego regionu TCAM, atomowa aktualizacja zawodzi bez powiększenia regionu lub konsolidacji wpisów.'
        },
        {
          q: 'Dlaczego ACL IPv6 oraz zakresy portów TCP/UDP zużywają w Nexus znacznie więcej TCAM, niż wskazuje liczba linii konfiguracji?',
          a: 'B1-B2: Adresy IPv6 są szersze, a zakresy portów rozbijają się na wiele reguł sprzętowych. Szczegóły Senior: Wpisy IPv6 zajmują zazwyczaj podwójną szerokość (2x) wycinków TCAM na układach Cloud Scale ASIC, a zakresy portów TCP/UDP (`range 1024 65535`) rozwijają się w wiele masek bitowych TCAM po wyczerpaniu sprzętowych rejestrów LOU (Logical Operation Unit).'
        },
        {
          q: 'Co dokładnie zmienia polecenie `system routing template-lpm-heavy` wewnątrz przełącznika Nexus 9000?',
          a: 'B1-B2: Przesuwa wspólną pamięć przekazywania ASIC z tablic MAC/hostów na rzecz tablic prefiksów routingu IP. Szczegóły Senior: Zunifikowane tablice przekazywania Cloud Scale dzielą fizyczne banki SRAM między wpisy dokładne MAC/host a prefiksy LPM. Przełączenie na szablon LPM-heavy zwiększa skalę prefiksów IPv4/IPv6 dla węzłów border-leaf kosztem maksimum MAC/hostów L2 i wymaga restartu.'
        },
        {
          q: 'Jak potwierdzić, że trasy widoczne w `show ip route` zostały faktycznie zaprogramowane w układzie Cloud Scale ASIC?',
          a: 'B1-B2: Sprawdź komendy sprzętowej pojemności przekazywania i spójności RIB-do-FIB zamiast zakładać, że RIB równa się stanowi ASIC. Szczegóły Senior: Uruchom `show hardware capacity forwarding`, `show hardware capacity l3-routes` oraz `show forwarding consistency ipv4` (oraz `show system internal forwarding ...`), aby potwierdzić brak niezaprogramowanych prefiksów lub alarmów przepełnienia tablic.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Inżynieria podziału TCAM i szablonów tablic routingu',
        objectives: [
          'Obliczyć wpływ na budżet TCAM po włączeniu PBR (`redirect`) i IPv6 RACL na węźle leaf Cloud Scale',
          'Zweryfikować zapas pojemności RIB-to-FIB przed uruchomieniem border-leafa'
        ],
        steps: [
          'Zbierz bazowy wynik `show hardware access-list tcam region` i zsumuj wszystkie wycinki TCAM we wszystkich regionach.',
          'Zaprojektuj plan re-carve zwalniający 512 wycinków z nieużywanych regionów `vacl`/`span`, aby dodać 256 do `redirect` i 256 do `ing-racl` (z zachowaniem 50% zapasu na aktualizacje atomowe).',
          'Porównaj limity `show hardware capacity forwarding` dla profilu domyślnego oraz `template-lpm-heavy` na docelowym SKU.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. nx5d2a-hw-buffers-microbursts-afd
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-buffers-microbursts-afd',
    {
      title: 'Буферизація пакетів, перевантаження, мікроберсти, AFD/DPP та апаратні лічильники втрат',
      designBrief:
        'Діагностуйте субмілісекундні мікроберсти ЦОД у спільних буферах Cloud Scale, налаштовуйте активне керування чергами AFD/DPP та ECN і корелюйте апаратні лічильники буферів та tail-drop.',
      overview:
        'Стандартні **Cloud Scale ASIC у Nexus 9300/9500** покладаються на швидкі спільні пакетні буфери (зазвичай ~40 MB на моделях EX/FX/FX2/FX3, до ~80 MB на окремих GX — на відміну від мультигігабайтних глибоких буферів лінійних карт `-R`), створені для малозатримкових фабрик ЦОД. Хоча 5-хвилинні графіки SNMP показують лише 25% завантаження лінка, **субмілісекундні мікроберсти** від множинних читань сховища (iSCSI/NVMe-oF), обчислювальних shuffle чи зниження швидкості (100G-до-10G/25G) вичерпують пороги вихідної черги за мікросекунди. Кремній Cloud Scale протидіє цьому за допомогою **AFD (Approximate Fair Dropping)**, **DPP (Dynamic Packet Prioritization)** і маркування **ECN** разом із детальною апаратною телеметрією буферів.',
      keyConcepts: [
        {
          term: 'Спільний динамічний пул буфера проти фіксованих резервів порту',
          detail: 'Замість закріплення приватної памʼяті за порожніми портами Cloud Scale ASIC обʼєднують буферну памʼять у пул на слайс/інстанс ASIC. Динамічні порогові алгоритми (`q-limit` / alpha-масштабування) дозволяють завантаженому порту тимчасово позичати спільний буфер, а при зростанні конкуренції між портами пропорційно звужують його частку.'
        },
        {
          term: 'Мікроберсти Incast та підсилення при зниженні швидкості',
          detail: 'За сценарію **TCP Incast** або злиття **100G-до-10G/25G** 8–32 відправників шлють пакети одночасно в один порт отримувача. Навіть 20–40 MB спільного буфера переповнюються за лічені мілісекунди на швидкостях 100G/400G, викликаючи раптові скиди tail-drop (`outDiscard`) і таймаути TCP RTO, тоді як 30-секундні середні лічильники виглядають спокійними.'
        },
        {
          term: 'AFD (Approximate Fair Dropping) та DPP (Dynamic Packet Prioritization)',
          detail: '**AFD** використовує апаратне відстеження потоків-слонів (elephant flows), щоб пропорційно скидати або позначати ECN агресивні високошвидкісні потоки до заповнення буфера, тоді як **DPP** підіймає короткі **потоки-миші** (RPC, контрольні й інтерактивні запити) перед масивними слонами — знижуючи хвостові затримки без глибоких буферів.'
        }
      ],
      architectureDetails: [
        {
          title: 'ECN / WRED і дизайн RoCEv2: lossless проти lossy',
          detail: 'Для чутливих до затримок TCP або фабрик RoCEv2 поєднання WRED + **ECN (Explicit Congestion Notification)** із шейпінгом/AFD сигналізує відправникам сповільнитися до переповнення буферів. Натомість **PFC (Priority Flow Control / 802.1Qbb)** ставить на паузу вхідні лінки замість скидання пакетів, що без PFC Watchdog може спричинити блокування head-of-line або каскадні шторми пауз по всій фабриці.'
        },
        {
          title: 'Таксономія апаратних лічильників втрат',
          detail: 'NX-OS розрізняє **помилки фізичного рівня** (`CRC`, `RxError`, `SymbolErr` -> брудний патч-корд/несправна оптика), **скиди перевантаження буфера** (`OutDiscards`, `no-buffer`, `tail-drop`, `WRED/AFD drops` у `show queuing interface`) та **вхідні скиди пересилання** (`ACL/CoPP/L3-lookup`). Ніколи не звинувачуйте глибину буфера до перевірки `show interface counters errors` та `show queuing interface`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не вмикайте агресивний PFC (`priority-flow-control mode on`) чи нестандартне статичне нарізання буфера на продуктивних leaf сховищ/обчислень без налаштованого **PFC Watchdog** і наскрізної валідації ECN/DCQCN; некеровані кадри паузи PFC можуть заморозити цілі порти leaf-spine під час збою єдиної NIC. Також памʼятайте, що помірні буфери Cloud Scale не замінюють глибокобуферні `-R` маршрутизатори на WAN/DCI з великим RTT.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Впроваджуйте політики QoS queuing, AFD або WRED/ECN через версіоновані шаблони `policy-map type queuing` спершу на одній тестовій стійці, контролюючи секундні/субсекундні піки (`show hardware internal buffer info pkt-stats`). Зберігайте `checkpoint pre-qos-afd`, щоб скасування `system qos` / `service-policy` повернуло базову динамічну буферизацію без перезавантаження.'
        }
      ],
      cliTitles: [
        'Інспекція утилізації буферів, піків мікроберстів і скидів черг (Simulated evidence)',
        'Перевірка політик черг AFD / WRED / ECN та стану PFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface counters errors` показує нуль помилок FCS/CRC, тоді як `show queuing interface ethernet 1/1` і `show hardware internal buffer info pkt-stats` точно визначають вихідні `out-drops`, мітки ECN і пікове заповнення комірок спільного буфера під час сплесків.',
      comparisonTable: {
        title: 'Механізми буферизації та боротьби з перевантаженням у профілях Nexus',
        headers: ['Профіль', 'Клас буфера', 'Основний інструмент', 'Найкраще застосування'],
        rows: [
          ['Cloud Scale 9300 (EX/FX/FX2/FX3)', '~40 MB спільний динамічний', 'Динамічний пул + AFD/DPP + ECN', 'East-West ЦОД ToR (25G/100G)'],
          ['Cloud Scale 9300-GX / GX2', '40–80 MB+ (залежно від SKU)', 'Швидкий спільний пул + ECN/AFD/телеметрія', '100G/400G Leaf і Clos Spine'],
          ['Nexus 9500 `-R`/`-R2` (Merchant+)', 'Мульти-GB глибокий VoQ', 'Попортовий глибокий VoQ + WRED/ECN', 'WAN/DCI межа, високий BDP / fan-in'],
          ['Змішане зниження 100G -> 10G', 'Затримка store-and-forward', 'ECN + AFD + апгрейд NIC', 'Тимчасова міграція старих серверів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сховища або мікросервіси фіксують періодичні ретрансмісії TCP і піки затримки p99 при завантаженні порту <30% за 5-хвилинними графіками SNMP',
          causes: [
            'Субмілісекундний **мікроберст fan-in** (кілька 25G/100G відправників бʼють в один порт одночасно) переповнює динамічні ліміти черги між інтервалами опитування SNMP.',
            'Зниження швидкості (100G spine -> 10G сервер) змушує буфер поглинати затримку store-and-forward.'
          ],
          resolution: [
            'Перевірте лічильники скидів `show queuing interface` та пікові водяні знаки буфера в `show hardware internal buffer info pkt-stats`.',
            'Увімкніть WRED/ECN та AFD/DPP у політиці черг (або оновіть вузькі 10G-отримувачі до 25G/100G / LACP) і переконайтесь, що мітки ECN зростають, а tail-drops падають.'
          ]
        },
        {
          symptom: 'Увесь трафік на порту leaf повністю завмирає або накопичує паузи в суміжних чергах у VLAN RDMA/сховища',
          causes: [
            'Несправна NIC або перевантажений отримувач надсилає безперервні **кадри паузи PFC** (`802.1Qbb`), поширюючи зворотний тиск по фабриці leaf-spine.',
            'Вимкнений PFC Watchdog дозволяє нескінченне замороження черги замість примусового скидання завислих потоків.'
          ],
          resolution: [
            'Перевірте `show queuing pfc-queue` і `show interface priority-flow-control` на різке зростання `RxPPP` / `TxPPP`.',
            'Увімкніть `priority-flow-control watch-dog-interval`, щоб автоматично відновлювати/скидати заблоковані черги PFC та ізолювати проблемний порт хоста.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 5-хвилинні графіки SNMP виглядають абсолютно спокійними, тоді як застосунки втрачають пакети через мікроберсти?',
          a: 'B1-B2: Мікроберсти тривають лише мілісекунди, тому 5-хвилинне усереднення приховує короткі піки, що переповнюють буфери комутатора. Детальніше рівня Senior: Порт 25G, що передає на 100% протягом 50 мс у 300-секундному інтервалі опитування, показує в SNMP менше 1% середнього завантаження, але при одночасному збігу потоків 100G/25G на 40 MB спільному буфері Cloud Scale пороги вихідної черги вичерпуються за лічені мілісекунди.'
        },
        {
          q: 'Як AFD (Approximate Fair Dropping) та DPP (Dynamic Packet Prioritization) допомагають неглибоким буферам Cloud Scale обслуговувати змішані навантаження?',
          a: 'B1-B2: Вони не дають великим фоновим передачам витісняти короткі чутливі до затримок пакети під час сплесків. Детальніше рівня Senior: AFD відстежує агресивні потоки-слони в залізі та раніше скидає або позначає їх ECN зі зростанням черги, тоді як DPP пріоритизує короткі потоки-миші — захищаючи інтерактивні RPC і трафік керування без потреби в мультигігабайтних буферах.'
        },
        {
          q: 'Коли 40–80 MB буфера Cloud Scale принципово недостатньо і потрібне глибокобуферне обладнання `-R`/`-R2`?',
          a: 'B1-B2: На високозатримкових лінках WAN/DCI або при екстремальних зниженнях швидкості, де TCP потребує десятків мілісекунд буферизації. Детальніше рівня Senior: За правилом Bandwidth-Delay Product потік 10G/100G на трасі WAN/DCI із RTT 50–100 мс потребує сотень мегабайтів або гігабайтів VoQ-буфера при перевантаженні чи fan-in 100G-на-1G/10G — саме це забезпечують глибокобуферні карти Merchant+ `-R`/`-R2`.'
        },
        {
          q: 'Які команди NX-OS доводять, що втрати на порту Nexus спричинені пошкодженою оптикою, а не переповненням вихідного буфера?',
          a: 'B1-B2: Порівняйте лічильники фізичних помилок інтерфейсу з лічильниками відкидання черг. Детальніше рівня Senior: `show interface counters errors` виявляє проблеми фізичного рівня (`FCS/CRC`, `RxError`, `SymbolErr`), тоді як `show queuing interface` і `show hardware internal buffer info pkt-stats` показують `out-drops` пулу буфера, мітки WRED/ECN та пікову зайнятість черги.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Водяні знаки мікроберстів і тріаж лічильників втрат',
        objectives: [
          'Розрізнити фізичні втрати CRC/оптики від вихідних чергових `OutDiscards` та вхідних скидів ACL/CoPP',
          'Спроєктувати профіль черг AFD + ECN для змішаного East-West трафіку elephant/mice'
        ],
        steps: [
          'Порівняйте вивід `show interface counters errors`, `show queuing interface` та `show hardware internal buffer info pkt-stats` для класифікації 3 різних сигнатур втрат.',
          'Обчисліть, як довго 40 MB спільний буфер здатен поглинати 4:1 25G-до-25G incast сплеск (100 Gbps -> 25 Gbps = 75 Gbps надлишку) до заповнення (~4.2 мс теоретично без інших споживачів).',
          'Обґрунтуйте, чому маркування ECN + AFD/DPP перевершує сліпий tail-drop для змішаного трафіку RPC і резервного копіювання.'
        ]
      }
    },
    {
      title: 'Buforowanie pakietów, przeciążenia, mikroburty, AFD/DPP i sprzętowe liczniki odrzuceń',
      designBrief:
        'Diagnozuj submilisekundowe mikroburty centrum danych we współdzielonych buforach Cloud Scale, dostrajaj aktywne zarządzanie kolejkami AFD/DPP oraz ECN i koreluj sprzętowe liczniki buforów i tail-drop.',
      overview:
        'Standardowe układy **Cloud Scale ASIC w Nexus 9300/9500** bazują na szybkich współdzielonych buforach pakietowych (typowo ~40 MB w modelach EX/FX/FX2/FX3, do ~80 MB w wybranych GX — w odróżnieniu od wielogigabajtowych głębokich buforów kart `-R`), zaprojektowanych dla niskoopóźnieniowych fabryk DC. Podczas gdy 5-minutowe wykresy SNMP pokazują zaledwie 25% obciążenia łącza, **submilisekundowe mikroburty** z jednoczesnych odczytów storage (iSCSI/NVMe-oF), obliczeń shuffle lub redukcji prędkości (100G-do-10G/25G) potrafią wysycić progi kolejek wyjściowych w mikrosekundach. Krzem Cloud Scale przeciwdziała temu przez **AFD (Approximate Fair Dropping)**, **DPP (Dynamic Packet Prioritization)** i znakowanie **ECN** wraz ze szczegółową telemetrią buforów.',
      keyConcepts: [
        {
          term: 'Współdzielona dynamiczna pula bufora vs stałe rezerwacje portów',
          detail: 'Zamiast przypisywać prywatną pamięć bezczynnym portom, układy Cloud Scale ASIC łączą pamięć buforową we wspólną pulę na wycinek/instancję ASIC. Dynamiczne algorytmy progowe (`q-limit` / skalowanie alfa) pozwalają obciążonemu portowi chwilowo pożyczać współdzielony bufor, a wraz ze wzrostem rywalizacji między portami proporcjonalnie zmniejszają jego przydział.'
        },
        {
          term: 'Mikroburty Incast i wzmocnienie przy redukcji prędkości',
          detail: 'W scenariuszu **TCP Incast** lub zbiegu **100G-do-10G/25G** 8–32 nadawców transmituje jednocześnie do jednego portu odbiorcy. Nawet 20–40 MB współdzielonego bufora opróżnia się lub przepełnia w pojedyncze milisekundy przy 100G/400G, wywołując nagłe odrzucenia tail-drop (`outDiscard`) i zastoje TCP RTO, podczas gdy 30-sekundowe średnie wyglądają niegroźnie.'
        },
        {
          term: 'AFD (Approximate Fair Dropping) i DPP (Dynamic Packet Prioritization)',
          detail: '**AFD** śledzi sprzętowo agresywne przepływy-słonie (elephant flows) i proporcjonalnie je odrzuca lub oznacza ECN zanim bufor się zapełni, natomiast **DPP** podnosi krótkotrwałe **przepływy-myszy** (RPC, sterowanie, zapytania interaktywne) przed masywne słonie — poprawiając opóźnienia ogonowe bez głębokich buforów.'
        }
      ],
      architectureDetails: [
        {
          title: 'ECN / WRED oraz projektowanie RoCEv2 lossless vs lossy',
          detail: 'Dla wrażliwego na opóźnienia TCP lub fabryk RoCEv2 połączenie WRED + **ECN (Explicit Congestion Notification)** z kształtowaniem/AFD sygnalizuje nadawcom spowolnienie przed przepełnieniem buforów. Natomiast **PFC (Priority Flow Control / 802.1Qbb)** wstrzymuje łącza nadrzędne zamiast odrzucać pakiety, co bez PFC Watchdog może wywołać blokowanie head-of-line lub burze ramek pause w całej fabryce.'
        },
        {
          title: 'Taksonomia sprzętowych liczników odrzuceń',
          detail: 'NX-OS rozróżnia **błędy warstwy fizycznej** (`CRC`, `RxError`, `SymbolErr` -> brudny światłowód/wadliwa optyka), **odrzucenia z przeciążenia bufora** (`OutDiscards`, `no-buffer`, `tail-drop`, `WRED/AFD drops` w `show queuing interface`) oraz **wejściowe odrzucenia przekazywania** (`ACL/CoPP/L3-lookup`). Nigdy nie obwiniaj głębokości bufora przed sprawdzeniem `show interface counters errors` i `show queuing interface`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj agresywnego PFC (`priority-flow-control mode on`) ani własnego statycznego podziału buforów na produkcyjnych węzłach storage/compute bez skonfigurowanego **PFC Watchdog** oraz pełnej walidacji ECN/DCQCN; niekontrolowane ramki pause PFC mogą zamrozić całe porty leaf-spine przy usterce jednej karty NIC. Pamiętaj też, że płytkie bufory Cloud Scale nie zastąpią głębokobuforowych routerów `-R` na łączach WAN/DCI o wysokim RTT.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Wdrażaj polityki kolejkowania QoS, AFD lub WRED/ECN poprzez wersjonowane szablony `policy-map type queuing` najpierw na jednej szafie testowej, obserwując sekundowe/subsekundowe szczyty (`show hardware internal buffer info pkt-stats`). Zachowaj `checkpoint pre-qos-afd`, aby wycofanie `system qos` / `service-policy` przywróciło domyślne buforowanie dynamiczne bez restartu.'
        }
      ],
      cliTitles: [
        'Inspekcja wykorzystania buforów, szczytów mikroburtów i odrzuceń kolejek (Simulated evidence)',
        'Weryfikacja polityki kolejek AFD / WRED / ECN oraz stanu PFC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface counters errors` wykazuje zero błędów FCS/CRC, podczas gdy `show queuing interface ethernet 1/1` oraz `show hardware internal buffer info pkt-stats` precyzyjnie wskazują wyjściowe `out-drops`, znaczniki ECN i szczytową zajętość komórek bufora podczas skoków ruchu.',
      comparisonTable: {
        title: 'Mechanizmy buforowania i kontroli przeciążeń w profilach sprzętu Nexus',
        headers: ['Profil', 'Klasa bufora', 'Główne narzędzie kontroli', 'Najlepsze zastosowanie'],
        rows: [
          ['Cloud Scale 9300 (EX/FX/FX2/FX3)', '~40 MB współdzielony dynamiczny', 'Dynamiczna pula + AFD/DPP + ECN', 'East-West DC ToR (25G/100G)'],
          ['Cloud Scale 9300-GX / GX2', '40–80 MB+ (zależnie od SKU)', 'Szybka pula + ECN/AFD/telemetria', '100G/400G Leaf i Clos Spine'],
          ['Nexus 9500 `-R`/`-R2` (Merchant+)', 'Wielogigabajtowy głęboki VoQ', 'Per-port głęboki VoQ + WRED/ECN', 'Brzeg WAN/DCI, wysoki BDP / fan-in'],
          ['Mieszana redukcja 100G -> 10G', 'Zaleganie store-and-forward', 'ECN + AFD + upgrade NIC', 'Tymczasowa migracja starszych serwerów']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Hosty storage lub mikroserwisy doświadczają okresowych retransmisji TCP i skoków opóźnień p99 przy obciążeniu portu <30% na 5-minutowych wykresach SNMP',
          causes: [
            'Submilisekundowy **mikroburt fan-in** (wielu nadawców 25G/100G trafiających jednocześnie w jeden port) przepełnia dynamiczne limity kolejek między próbkami SNMP.',
            'Niedopasowanie prędkości (100G spine -> 10G serwer) wymuszające opóźnienie buforowania store-and-forward.'
          ],
          resolution: [
            'Sprawdź liczniki odrzuceń `show queuing interface` i szczytowe progi bufora w `show hardware internal buffer info pkt-stats`.',
            'Włącz WRED/ECN oraz AFD/DPP w polityce kolejkowania (lub rozbuduj wąskie gardła 10G do 25G/100G / LACP) i potwierdź wzrost oznaczeń ECN przy spadku tail-drops.'
          ]
        },
        {
          symptom: 'Cały ruch na porcie leaf zatrzymuje się całkowicie lub wykazuje masowe wstrzymania w powiązanych kolejkach VLAN RDMA/storage',
          causes: [
            'Wadliwa karta NIC lub przeciążony odbiorca wysyła ciągłe **ramki pause PFC** (`802.1Qbb`), propagując ciśnienie zwrotne po fabryce leaf-spine.',
            'Wyłączony PFC Watchdog pozwala na bezterminowe zamrożenie kolejki zamiast zrzucania zablokowanych przepływów.'
          ],
          resolution: [
            'Zweryfikuj `show queuing pfc-queue` oraz `show interface priority-flow-control` pod kątem rosnących liczników `RxPPP` / `TxPPP`.',
            'Włącz `priority-flow-control watch-dog-interval`, aby automatycznie odblokować/odrzucić zablokowane kolejki PFC i odizolować wadliwy port hosta.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 5-minutowe wykresy SNMP wyglądają zupełnie normalnie, podczas gdy aplikacje tracą pakiety przez mikroburty?',
          a: 'B1-B2: Mikroburty trwają zaledwie milisekundy, więc średnie 5-minutowe ukrywają krótkie skoki przepełniające bufory przełącznika. Szczegóły Senior: Port 25G nadający z prędkością 100% przez 50 ms w oknie 300-sekundowym daje średnio poniżej 1% utylizacji w SNMP, lecz gdy wiele przepływów 100G/25G zbiegnie się naraz na 40 MB współdzielonym buforze Cloud Scale, progi kolejki wyjściowej wysycają się w pojedyncze milisekundy.'
        },
        {
          q: 'Jak AFD (Approximate Fair Dropping) i DPP (Dynamic Packet Prioritization) pomagają płytkobufrowym układom Cloud Scale przy mieszanym ruchu?',
          a: 'B1-B2: Powstrzymują duże transfery przed wypychaniem małych pakietów wrażliwych na opóźnienia podczas skoków ruchu. Szczegóły Senior: AFD śledzi sprzętowo agresywne przepływy-słonie i wcześniej je odrzuca lub oznacza ECN wraz ze wzrostem kolejki, podczas gdy DPP priorytetyzuje krótkie przepływy-myszy — chroniąc interaktywne RPC i ruch sterujący bez potrzeby wielogigabajtowych buforów.'
        },
        {
          q: 'Kiedy bufor Cloud Scale 40–80 MB jest fundamentalnie niewystarczający i wymaga sprzętu głębokobuforowego `-R`/`-R2`?',
          a: 'B1-B2: Na łączach WAN/DCI o wysokim opóźnieniu lub przy skrajnych redukcjach prędkości, gdzie TCP wymaga dziesiątek milisekund buforowania. Szczegóły Senior: Zgodnie z regułą Bandwidth-Delay Product przepływ 10G/100G przez łącze WAN/DCI o RTT 50–100 ms wymaga setek megabajtów do gigabajtów bufora VoQ podczas przeciążenia lub fan-in 100G-na-1G/10G — dokładnie to zapewniają karty głębokobuforowe Merchant+ `-R`/`-R2`.'
        },
        {
          q: 'Które polecenia NX-OS dowodzą, że odrzucenia pakietów na porcie Nexus wynikają z uszkodzonego światłowodu, a nie z przeciążenia bufora wyjściowego?',
          a: 'B1-B2: Porównaj liczniki błędów fizycznych interfejsu z licznikami odrzuceń kolejek. Szczegóły Senior: `show interface counters errors` ujawnia problemy warstwy fizycznej (`FCS/CRC`, `RxError`, `SymbolErr`), natomiast `show queuing interface` i `show hardware internal buffer info pkt-stats` pokazują `out-drops` puli bufora, oznaczenia WRED/ECN oraz szczytowe zajęcie kolejki.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Progi mikroburtów i triaż liczników odrzuceń',
        objectives: [
          'Odróżnić fizyczne odrzucenia CRC/optyki od wyjściowych kolejkowych `OutDiscards` oraz wejściowych odrzuceń ACL/CoPP',
          'Zaprojektować profil kolejkowania AFD + ECN dla mieszanego ruchu East-West elephant/mice'
        ],
        steps: [
          'Porównaj wyniki `show interface counters errors`, `show queuing interface` i `show hardware internal buffer info pkt-stats`, aby sklasyfikować 3 odrębne sygnatury odrzuceń.',
          'Oblicz, jak długo bufor współdzielony 40 MB może absorbować skok incast 4:1 25G-do-25G (100 Gbps -> 25 Gbps = 75 Gbps nadmiaru) przed zapełnieniem (~4.2 ms teoretycznie bez innych przepływów).',
          'Wyjaśnij, dlaczego znakowanie ECN + AFD/DPP sprawdza się lepiej niż ślepy tail-drop przy jednoczesnym ruchu RPC i kopii zapasowych.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. nx5d2a-hw-selection-env-lifecycle
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-hw-selection-env-lifecycle',
    {
      title: 'Вибір платформи та інженерні обмеження середовища (повітряний потік, PSU, breakout, ліцензування й життєвий цикл)',
      designBrief:
        'Побудуйте наскрізну методику вибору обладнання Nexus 9000 та фізичної валідації: напрямок повітряного потоку, режими резервування PSU, ліміти SerDes для breakout, рівні Smart Licensing і EoS.',
      overview:
        'Навіть бездоганний логічний дизайн EVPN зазнає невдачі в перший день, якщо проігноровано фізичні, електричні чи ліцензійні обмеження. Розгортання Cisco Nexus 9000/9500/9800 вимагає точного узгодження **напрямку повітряного потоку** (**Port-Side Intake** проти **Port-Side Exhaust**) з гарячим/холодним коридором, проєктування **резервування PSU** (`ps-redundant` / `src-redundant`) під потужну оптику, дотримання **лімітів SerDes для port-group breakout**, вибору **NX-OS Essentials / Advantage / Premier Smart Licensing** під функції на кшталт BGP EVPN/MACsec та перевірки віх **EoS/EoL** до стандартизації.',
      keyConcepts: [
        {
          term: 'Полярність повітряного потоку (Port-Side Intake проти Port-Side Exhaust)',
          detail: 'Комутатори Nexus вимагають суворо односпрямованого обдуву: **Port-Side Intake (F2B / синій)** забирає холодне повітря зі сторони портів при монтажі портами у холодний коридор, а **Port-Side Exhaust (B2F / червоний)** забирає повітря зі сторони PSU/вентиляторів, коли порти виходять у гарячий коридор позаду серверів. Змішування синіх PSU і червоних вентиляторів викликає аварії та теплове вимкнення.'
        },
        {
          term: 'Енергетичний бюджет і режими резервування PSU',
          detail: 'NX-OS підтримує `combined` (без виживання при втраті PSU), `ps-redundant` (резерв N+1 за блоками живлення) та `insuf` / `src-redundant` (резерв N+N при втраті всього променя живлення PDU). Високощільна оптика 400G QSFP-DD (особливо когерентна ZR/ZR+ або AOC) і моделі UPOE+ (наприклад, 93108TC-FX3P) суттєво збільшують ватний бюджет порівняно з пасивними DAC.'
        },
        {
          term: 'Breakout портів і ліміти порт-груп SerDes',
          detail: 'Розбиття 100G QSFP28 (`interface breakout module 1 port 49 map 25g-4x`) або 400G QSFP-DD (`100g-4x`) споживає 4x логічних ліній та ресурси SerDes. На багатьох SKU Nexus breakout дозволений лише на окремих блоках портів, вимикає сусідні порти при перевищенні ліміту логічних портів або потребує точного узгодження **RS-FEC / FC-FEC** і перезапуску порту/модуля.'
        }
      ],
      architectureDetails: [
        {
          title: 'Рівні NX-OS Smart Licensing (Essentials проти Advantage проти Premier)',
          detail: 'Базова комутація L2/L3 (OSPF/базовий BGP/vPC) входить до **NX-OS Essentials**, тоді як фабрики VXLAN EVPN, повний BGP/MPLS/Segment Routing і розширена оркестрація NDFC зазвичай потребують **NX-OS Advantage** або **Premier** (плюс окремі аддони для апаратного MACsec або FC/SAN). Завжди перевіряйте вимоги CSSM або автономного SLR (Specific License Reservation) для ізольованих мереж.'
        },
        {
          title: 'Узгодження оптики, FEC та управління життєвим циклом',
          detail: 'Оптика 25G (`25GBASE-SR/LR`), 100G (`100GBASE-SR4/LR4/CWDM4`) та 400G (`400G-DR4/FR4/LR4`) висуває жорсткі вимоги до **Forward Error Correction (FEC)** (`rs-fec` / `fc-fec` / `off`) — розбіжність FEC лишає лінк у `up/down` або `LinkFailure`. Водночас нові закупівлі варто стандартизувати на актуальному залізі **FX3 / GX2 / 9800**, а не на залишках **EX/FX** поблизу EoS.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не встановлюйте PSU/вентилятори з різним напрямком потоку в одне шасі й не перевантажуйте одну фазу/промінь PDU — у режимі `src-redundant` втрата вводу A миттєво перекидає 100% навантаження шасі на автомат вводу B. Також ніколи не виконуйте `interface breakout` наосліп на робочих портах spine/leaf, оскільки сусідні порти в тій самій групі кваду можуть перепіднятися або перейти в `inactive`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед монтажем у стійку чи зміною breakout/ліцензування перевірте кольорові коди повітряного потоку в специфікації (`PI`/`PE`), протестуйте відмову одного вводу живлення в лабораторії та збережіть `checkpoint pre-breakout`, щоб команда `no interface breakout ...` + `rollback running-config checkpoint pre-breakout` чисто відновила нативну нумерацію 100G/400G портів.'
        }
      ],
      cliTitles: [
        'Перевірка напрямку повітряного потоку, резервування PSU та температурних датчиків (Simulated evidence)',
        'Аудит breakout портів, DOM оптики, FEC і Smart Licensing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show environment fan` і `show environment power` підтверджують єдину полярність потоку (`Port-Side Intake` або `Port-Side Exhaust`) зі статусом `Ok` резервування PSU (`ps-redundant` або `src-redundant`), а `show interface transceiver details` і `show license usage` підтверджують норму рівнів DOM оптики та відповідність ліцензій Advantage/Essentials.',
      comparisonTable: {
        title: 'Чек-лист середовища, живлення, breakout та ліцензування',
        headers: ['Область обмежень', 'Типовий сценарій відмови', 'Команда перевірки', 'Інженерне правило'],
        rows: [
          ['Полярність потоку повітря', 'Змішування синіх (Intake) і червоних (Exhaust) модулів', '`show environment fan`', 'Узгоджуйте з орієнтацією ToR (гарячий проти холодного коридору)'],
          ['Резервування живлення', 'Спрацювання автомата при перемиканні A/B PDU', '`show environment power`', 'Розраховуйте кожен ввід на 100% навантаження у `src-redundant`'],
          ['Breakout портів', 'Вимкнення сусідніх портів / розбіжність FEC', '`show interface ... capabilities`', 'Перевіряйте правила порт-груп та RS-FEC до прокладання кабелів'],
          ['Smart Licensing', 'Попередження неліцензованого EVPN/MACsec', '`show license usage`', 'Обирайте Advantage/Premier + SLR для ізольованих ЦОД']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Комутатор видає `%PLATFORM-2-FAN_AIRFLOW_MISMATCH` або `%PLATFORM-2-PS_DETECT` та вимикається або розкручує вентилятори на 100%',
          causes: [
            'Під час заміни ЗІП вставлено PSU або лоток вентиляторів із протилежним напрямком потоку (Port-Side Intake замість Port-Side Exhaust).',
            'Змішано AC та DC блоки живлення або відмовив датчик вентилятора PSU.'
          ],
          resolution: [
            'Негайно виконайте `show environment fan` і `show environment power`, щоб визначити проблемний слот FRU.',
            'Замініть невідповідний PSU/вентилятор на точний PID (`-PI` або `-PE`), що відповідає повітряному коридору стійки.'
          ]
        },
        {
          symptom: 'Субінтерфейси breakout 25G або 100G (`Eth1/49/1-4`) залишаються у стані `notconnect`, `xcvrAbsen` або `linkFlap` після налаштування `interface breakout`',
          causes: [
            'Розбіжність FEC на лінії breakout (`rs-fec` проти `fc-fec` проти `off`) між Nexus і серверною NIC чи сусіднім leaf.',
            'Порт належить до порт-групи ASIC, яка вимагає вимкнення сусідніх портів або обмежує швидкість breakout на цьому слоті.'
          ],
          resolution: [
            'Перевірте `show interface ethernet 1/49 capabilities` і `show interface ethernet 1/49/1 transceiver details` на рівні DOM та підтримуваний FEC.',
            'Задайте явний узгоджений `fec rs-fec` або `fec cl91-rs-fec` / `off` згідно зі специфікацією оптики та перевірте драйвер/прошивку breakout на NIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як правильно обрати між Port-Side Intake (синій) та Port-Side Exhaust (червоний) при замовленні ToR-комутатора Nexus 9300?',
          a: 'B1-B2: Зорієнтуйте сторону забору повітря комутатора на холодний коридор залежно від того, куди дивляться порти — уперед чи назад. Детальніше рівня Senior: Коли порти ToR дивляться в гарячий коридор позаду стійки поруч із вихлопом серверів, замовляйте **Port-Side Exhaust (червоний / B2F)**, щоб холодне повітря заходило зі сторони PSU/вентиляторів і виходило з боку портів; коли порти дивляться в холодний коридор — **Port-Side Intake (синій / F2B)**.'
        },
        {
          q: 'У чому операційна різниця між режимами живлення `ps-redundant` та `src-redundant` (резервування вводів) на Nexus 9000?',
          a: 'B1-B2: `ps-redundant` переживає втрату одного блока живлення, а `src-redundant` — втрату цілого променя A або B електроживлення залу. Детальніше рівня Senior: У `ps-redundant` (N+1) шасі з 2+1 PSU продовжує роботу при відмові одного PSU; у `src-redundant` (N+N) половина PSU на вводі A має миттєво витримати 100% навантаження шасі при вимкненні автомата вводу B.'
        },
        {
          q: 'Які типові підводні камені виникають під час розбиття (breakout) портів 100G QSFP28 або 400G QSFP-DD на комутаторах Nexus 9000?',
          a: 'B1-B2: Breakout може вимкнути сусідні порти або не підняти лінк, якщо режим FEC не збігається із серверною NIC. Детальніше рівня Senior: Частина платформ Nexus має обмеження SerDes або максимуму логічних портів, через які сусідні порти стають `inactive`, а доріжки breakout 25G/100G часто не узгоджують лінк, доки `fec` (`rs-fec` / `fc-fec` / `off`) не буде явно узгоджений із трансивером і NIC.'
        },
        {
          q: 'Чому ліцензування NX-OS і дати End-of-Sale обладнання потрібно перевіряти разом із характеристиками ASIC на етапі вибору платформи?',
          a: 'B1-B2: Функції на кшталт VXLAN EVPN або MACsec потребують вищих рівнів ліцензій, а старі SKU рано втрачають оновлення ПЗ. Детальніше рівня Senior: Ліцензія лише Essentials блокує EVPN/VXLAN, ізольовані ЦОД потребують Specific License Reservation (SLR) замість хмарного CSSM, а закупівля застарілих EX/FX скорочує горизонт підтримки NX-OS 10.4(x)+ порівняно з FX3/GX2.'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Специфікація ЦОД та чек-лист приймання Day-0',
        objectives: [
          'Перевірити повний BOM стійки на полярність повітряного потоку, струм вводів N+N PSU, правила breakout та Smart Licensing',
          'Перевірити рівні DOM трансивера й узгодження FEC на лінку breakout 100G-до-4x25G'
        ],
        steps: [
          'Для стійки із заднім монтажем ToR (порти у гарячому коридорі) підберіть точні PID PSU та вентиляторів Port-Side Exhaust (`-PE`) і поясніть, чому Port-Side Intake (`-PI`) провалить тепловий аудит.',
          'Розрахуйте піковий струм та струм при аварійному переключенні PDU для пари Nexus 9364C-GX із 400G/100G оптикою в режимі `src-redundant`.',
          'Складіть 6-пунктовий чек-лист приймання Day-0 із перевіркою `show environment`, `show module`, `show interface transceiver`, `show license status` і дати EoS.'
        ]
      }
    },
    {
      title: 'Dobór platformy i ograniczenia środowiskowe (przepływ powietrza, PSU, breakout, licencjonowanie i cykl życia)',
      designBrief:
        'Zbuduj kompleksową metodykę doboru sprzętu Nexus 9000 oraz walidacji warstwy fizycznej: kierunek przepływu powietrza, tryby redundancji PSU, limity SerDes dla breakout, poziomy Smart Licensing i EoS.',
      overview:
        'Nawet poprawny projekt logiczny EVPN zawiedzie pierwszego dnia, jeśli zignorowane zostaną ograniczenia fizyczne, elektryczne lub licencyjne. Wdrożenie Cisco Nexus 9000/9500/9800 wymaga ścisłego dopasowania **kierunku przepływu powietrza** (**Port-Side Intake** vs **Port-Side Exhaust**) do korytarzy szafy, zaprojektowania **redundancji PSU** (`ps-redundant` / `src-redundant`) pod prądożerną optykę, poszanowania limitów **SerDes grup portów dla breakout**, dopasowania **NX-OS Essentials / Advantage / Premier Smart Licensing** do funkcji jak BGP EVPN/MACsec oraz weryfikacji kamieni milowych **EoS/EoL** przed standaryzacją.',
      keyConcepts: [
        {
          term: 'Polaryzacja przepływu powietrza (Port-Side Intake vs Port-Side Exhaust)',
          detail: 'Przełączniki Nexus wymuszają jednokierunkowy nawiew: **Port-Side Intake (F2B / niebieski)** zasysa chłodne powietrze od strony portów przy montażu portami do zimnego korytarza, natomiast **Port-Side Exhaust (B2F / czerwony)** zasysa powietrze od strony PSU/wentylatorów, gdy porty skierowane są w gorący korytarz za serwerami. Mieszanie niebieskich PSU z czerwonymi wentylatorami wywołuje alarmy i wyłączenie termiczne.'
        },
        {
          term: 'Budżet mocy i tryby redundancji PSU',
          detail: 'NX-OS obsługuje tryby `combined` (brak przeżycia awarii PSU), `ps-redundant` (redundancja N+1 na zasilaczach) oraz `insuf` / `src-redundant` (redundancja N+N na wypadek utraty całej linii zasilania PDU). Gęsta optyka 400G QSFP-DD (szczególnie koherentna ZR/ZR+ lub AOC) oraz modele UPOE+ (np. 93108TC-FX3P) znacząco podnoszą pobór mocy względem pasywnych DAC.'
        },
        {
          term: 'Breakout portów i limity grup portów SerDes',
          detail: 'Rozbicie 100G QSFP28 (`interface breakout module 1 port 49 map 25g-4x`) lub 400G QSFP-DD (`100g-4x`) zużywa 4x linii logicznych i zasobów SerDes. W wielu SKU Nexus breakout jest dostępny wyłącznie na określonych blokach portów, wyłącza sąsiednie porty po przekroczeniu limitu portów logicznych lub wymaga zgodnego **RS-FEC / FC-FEC** i przeładowania portu/modułu.'
        }
      ],
      architectureDetails: [
        {
          title: 'Poziomy NX-OS Smart Licensing (Essentials vs Advantage vs Premier)',
          detail: 'Podstawowe przełączanie L2/L3 (OSPF/podstawowy BGP/vPC) mieści się w **NX-OS Essentials**, natomiast fabryki VXLAN EVPN, pełny BGP/MPLS/Segment Routing i zaawansowana orkiestracja NDFC wymagają zazwyczaj **NX-OS Advantage** lub **Premier** (plus osobnych dodatków dla sprzętowego MACsec lub FC/SAN). Zawsze weryfikuj wymogi CSSM lub trybu offline SLR (Specific License Reservation) dla odizolowanych sieci.'
        },
        {
          title: 'Zgodność optyki, FEC oraz cykl życia sprzętu',
          detail: 'Optyka 25G (`25GBASE-SR/LR`), 100G (`100GBASE-SR4/LR4/CWDM4`) oraz 400G (`400G-DR4/FR4/LR4`) narzuca rygorystyczne wymagania wobec **Forward Error Correction (FEC)** (`rs-fec` / `fc-fec` / `off`) — niezgodność FEC utrzymuje łącze w stanie `up/down` lub `LinkFailure`. Nowe zakupy należy standaryzować na aktywnym sprzęcie **FX3 / GX2 / 9800**, a nie na zapasach **EX/FX** zbliżających się do EoS.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie instaluj w jednej obudowie PSU i wentylatorów o przeciwnych kierunkach przepływu powietrza ani nie przeciążaj pojedynczego toru PDU — w trybie `src-redundant` utrata zasilania z linii A natychmiast przerzuca 100% obciążenia obudowy na bezpiecznik linii B. Nie włączaj też `interface breakout` na ślepo na produkcyjnych portach spine/leaf, ponieważ sąsiednie porty w tym samym kwadzie mogą zrestartować się lub przejść w stan `inactive`.'
        },
        {
          title: 'Deterministyczna strategia wycofania zmian (Rollback)',
          detail: 'Przed okablowaniem szafy lub zmianą breakout/licencji sprawdź oznaczenia przepływu w BOM (`PI`/`PE`), przetestuj przełączenie pojedynczego zasilania w laboratorium i zapisz `checkpoint pre-breakout`, aby polecenie `no interface breakout ...` + `rollback running-config checkpoint pre-breakout` czysto przywróciło natywną numerację portów 100G/400G.'
        }
      ],
      cliTitles: [
        'Weryfikacja kierunku przepływu powietrza, redundancji PSU i czujników temperatury (Simulated evidence)',
        'Audyt breakout portów, DOM optyki, FEC i Smart Licensing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show environment fan` i `show environment power` potwierdzają jednolitą polaryzację nawiewu (`Port-Side Intake` lub `Port-Side Exhaust`) ze statusem `Ok` redundancji PSU (`ps-redundant` lub `src-redundant`), podczas gdy `show interface transceiver details` i `show license usage` potwierdzają poprawne poziomy DOM optyki oraz zgodne licencje Advantage/Essentials.',
      comparisonTable: {
        title: 'Lista kontrolna środowiska, zasilania, breakout i licencjonowania',
        headers: ['Obszar ograniczeń', 'Typowy tryb awarii', 'Polecenie weryfikacyjne', 'Zasada projektowa'],
        rows: [
          ['Polaryzacja powietrza', 'Mieszanie niebieskich (Intake) i czerwonych (Exhaust) tac', '`show environment fan`', 'Dopasuj do orientacji montażu ToR (korytarz gorący vs zimny)'],
          ['Redundancja zasilania', 'Wyzwolenie bezpiecznika przy przełączeniu A/B PDU', '`show environment power`', 'Zwymiaruj każdy tor na 100% obciążenia w `src-redundant`'],
          ['Breakout portów', 'Wyłączenie sąsiednich portów / niezgodność FEC', '`show interface ... capabilities`', 'Sprawdź reguły grup portów i RS-FEC przed okablowaniem'],
          ['Smart Licensing', 'Alarm nielicencjonowanego EVPN/MACsec', '`show license usage`', 'Wybierz Advantage/Premier + SLR dla odizolowanych DC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Przełącznik loguje `%PLATFORM-2-FAN_AIRFLOW_MISMATCH` lub `%PLATFORM-2-PS_DETECT` i wyłącza się albo wkręca wentylatory na 100%',
          causes: [
            'Podczas wymiany zapasu włożono PSU lub tacę wentylatorów o przeciwnym kierunku przepływu (Port-Side Intake zamiast Port-Side Exhaust).',
            'Zmieszano zasilacze AC i DC albo uszkodzony jest czujnik wentylatora PSU.'
          ],
          resolution: [
            'Uruchom natychmiast `show environment fan` oraz `show environment power`, aby wskazać niezgodny slot FRU.',
            'Wymień niezgodny PSU/wentylator na dokładny PID (`-PI` lub `-PE`) pasujący do korytarza powietrznego szafy.'
          ]
        },
        {
          symptom: 'Podinterfejsy breakout 25G lub 100G (`Eth1/49/1-4`) pozostają w stanie `notconnect`, `xcvrAbsen` lub `linkFlap` po włączeniu `interface breakout`',
          causes: [
            'Niezgodność FEC między linią breakout (`rs-fec` vs `fc-fec` vs `off`) na Nexus a kartą NIC serwera lub sąsiednim przełącznikiem.',
            'Port należy do grupy portów ASIC wymagającej wyłączenia sąsiednich portów lub ograniczającej prędkość breakout na tym slocie.'
          ],
          resolution: [
            'Zweryfikuj `show interface ethernet 1/49 capabilities` i `show interface ethernet 1/49/1 transceiver details` pod kątem mocy DOM i wspieranego FEC.',
            'Ustaw jawnie dopasowany `fec rs-fec` lub `fec cl91-rs-fec` / `off` zgodnie ze specyfikacją optyki oraz sprawdź sterownik/firmware breakout na karcie NIC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak prawidłowo dobrać Port-Side Intake (niebieski) vs Port-Side Exhaust (czerwony) przy zamawianiu przełącznika Nexus 9300 ToR?',
          a: 'B1-B2: Dopasuj stronę wlotu powietrza przełącznika do zimnego korytarza zależnie od tego, czy porty są skierowane do przodu czy do tyłu szafy. Szczegóły Senior: Gdy porty ToR wychodzą w gorący korytarz z tyłu szafy obok wywiewu serwerów, zamów **Port-Side Exhaust (czerwony / B2F)**, aby chłodne powietrze wchodziło od strony PSU/wentylatorów w zimnym korytarzu; gdy porty wychodzą na zimny korytarz — wybierz **Port-Side Intake (niebieski / F2B)**.'
        },
        {
          q: 'Jaka jest praktyczna różnica między trybami zasilania `ps-redundant` i `src-redundant` (redundancja źródeł) w Nexus 9000?',
          a: 'B1-B2: `ps-redundant` przetrwa awarię jednego zasilacza, natomiast `src-redundant` przetrwa utratę całego toru zasilania A lub B serwerowni. Szczegóły Senior: W `ps-redundant` (N+1) obudowa z 2+1 PSU działa dalej po awarii jednego zasilacza; w `src-redundant` (N+N) połowa zasilaczy na torze A musi natychmiast przejąć 100% obciążenia obudowy przy zadziałaniu wyłącznika toru B.'
        },
        {
          q: 'Jakie częste pułapki występują podczas dzielenia (breakout) portów 100G QSFP28 lub 400G QSFP-DD w przełącznikach Nexus 9000?',
          a: 'B1-B2: Breakout potrafi wyłączyć sąsiednie porty lub nie zestawić łącza, jeśli ustawienia FEC nie zgadzają się z kartą NIC serwera. Szczegóły Senior: Część platform Nexus ma ograniczenia SerDes lub liczby portów logicznych wyłączające sąsiednie porty jako `inactive`, a tory breakout 25G/100G często nie negocjują łącza bez jawnego uzgodnienia `fec` (`rs-fec` / `fc-fec` / `off`) między wkładką a kartą NIC.'
        },
        {
          q: 'Dlaczego licencjonowanie NX-OS oraz daty End-of-Sale sprzętu muszą być sprawdzane razem ze specyfikacją ASIC podczas wyboru platformy?',
          a: 'B1-B2: Funkcje takie jak VXLAN EVPN czy MACsec wymagają wyższych poziomów licencji, a starsze SKU wcześnie tracą aktualizacje kodu. Szczegóły Senior: Sama licencja Essentials blokuje EVPN/VXLAN, odizolowane centra danych wymagają Specific License Reservation (SLR) zamiast chmurowego CSSM, a zakup starszych zapasów EX/FX skraca horyzont wsparcia NX-OS 10.4(x)+ względem FX3/GX2.'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Zestawienie BOM centrum danych i lista akceptacyjna Day-0',
        objectives: [
          'Zweryfikować pełny BOM szafy pod kątem polaryzacji powietrza, prądu torów N+N PSU, reguł breakout i Smart Licensing',
          'Sprawdzić poziomy DOM transceiwera oraz zgodność FEC na łączu breakout 100G-do-4x25G'
        ],
        steps: [
          'Dla szafy z tylnym montażem ToR (porty w gorącym korytarzu) dobierz dokładne PID PSU i wentylatorów Port-Side Exhaust (`-PE`) oraz wyjaśnij, dlaczego Port-Side Intake (`-PI`) nie przejdzie audytu termicznego.',
          'Oblicz szczytowy prąd oraz prąd po przełączeniu awaryjnym toru PDU dla pary Nexus 9364C-GX obsadzonej optyką 400G/100G w trybie `src-redundant`.',
          'Przygotuj 6-punktowy skrypt odbiorczy Day-0 sprawdzający `show environment`, `show module`, `show interface transceiver`, `show license status` oraz datę EoS.'
        ]
      }
    }
  );
})();
