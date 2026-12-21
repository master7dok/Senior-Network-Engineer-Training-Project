// Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module A Localization (10 Topics)
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regCat/regSub/regTopic.
// Preserves all CLI commands, protocol names, RFCs, IP addresses, and acronyms in English.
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
      name: 'Cisco Nexus, NX-OS і майстер-клас дата-центрів рівня Expert',
      summary:
        'Мережі дата-центрів рівня Senior/Principal, платформи Cisco Nexus 9000 Cloud Scale, адміністрування NX-OS, комутація Layer 2, майстер-клас vPC, маршрутизація Layer 3 underlay, фізична оптика та операційний життєвий цикл.'
    },
    {
      name: 'Cisco Nexus, NX-OS i mistrzowski kurs Data Center poziomu Expert',
      summary:
        'Sieci centrów danych poziomu Senior/Principal, platformy Cisco Nexus 9000 Cloud Scale, administracja NX-OS, przełączanie Layer 2, mistrzowski kurs vPC, routing Layer 3 underlay, optyka fizyczna oraz operacje cyklu życia.'
    }
  );

  regSub(
    'cisco',
    'nexus-dc-architecture',
    {
      name: 'Архітектура дата-центрів та інженерія пропускної здатності',
      summary:
        'Відмінності кампусу та дата-центру, 3-рівнева архітектура проти Spine-Leaf Clos, інженерія трафіку East-West і North-South, розрахунки oversubscription, домени відмови, розміщення ToR/EoR/MoR, межі L2/L3, віртуалізація/сховища та масштабування корпоративних ЦОД.'
    },
    {
      name: 'Architektura Data Center i inżynieria pojemności',
      summary:
        'Różnice między kampusem a centrum danych, architektura 3-warstwowa vs Spine-Leaf Clos, inżynieria ruchu East-West i North-South, obliczenia oversubscription, domeny awarii, rozmieszczenie ToR/EoR/MoR, granice L2/L3, wirtualizacja/storage oraz dobór architektury korporacyjnych DC.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-arch-campus-vs-dc
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-campus-vs-dc',
    {
      title: 'Кампус проти дата-центру: від Catalyst 9000 і SVL до Nexus 9000 і vPC/Clos',
      designBrief:
        'Перенесіть інженерні моделі кампусів Catalyst 9000 / StackWise Virtual на реалії Cisco Nexus 9000, NX-OS, незалежних площин керування vPC, буферів Cloud Scale та фабрик Spine-Leaf у дата-центрах.',
      overview:
        'Інженери, які переходять із кампусних фабрик **Cisco Catalyst 9000** (IOS-XE, StackWise і StackWise Virtual) до дата-центрів на базі **Cisco Nexus 9000**, стикаються з принципово іншими доменами відмови, апаратними конвеєрами пересилання та операційними примітивами. Якщо кампусна мережа оптимізується під доступ користувачів, PoE, NAC і North-South вихід через єдину площину керування SVL, то ЦОД ставить у пріоритет детерміновану низьколатентну пропускну здатність East-West, спільні буфери для мікросплесків, незалежні площини керування через **vPC** або **BGP EVPN** та сувору теплову інженерію повітряних потоків.',
      keyConcepts: [
        {
          term: 'Єдина площина SVL проти незалежних площин vPC',
          detail: 'Кампусний **StackWise Virtual (SVL)** обʼєднує два шасі в один логічний комутатор IOS-XE з єдиною активною площиною керування і спільною конфігурацією. Nexus **vPC (Virtual Port Channel)** навмисно зберігає дві окремі площини керування NX-OS (маршрутизація, STP, таблиці MAC), синхронізовані через peer-link і peer-keepalive, щоб збій або оновлення на Peer A не поклали Peer B.'
        },
        {
          term: 'Архітектура буферів і поглинання мікросплесків',
          detail: 'Кампусні ASIC UADP обробляють поривчастий веб- і відеотрафік глибокими буферами під перепади швидкостей (1G у 10G/25G). Дата-центрові **Cloud Scale ASIC** (Nexus 9300-FX3/GX2) використовують динамічно розподілені спільні буфери та cut-through комутацію для субмікросекундної затримки на потоках 25G/100G/400G East-West.'
        },
        {
          term: 'Фізична експлуатація: повітряні потоки, оптика й живлення',
          detail: 'Кампусні комутатори мають стандартний потік спереду назад і PoE+. Комутатори Nexus 9000 не мають PoE, потребують чіткого добору вентиляторів і блоків живлення **port-side exhaust (PSE)** або **port-side intake (PSI)** під гарячий/холодний коридор та живляться від двох незалежних вводів PSU з оптикою SFP28/QSFP28/QSFP-DD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Відмінності CLI та поведінки control plane',
          detail: 'NX-OS ізолює процеси за допомогою явних прапорців `feature <name>` (`feature vpc`, `feature lacp`, `feature bgp`), зменшуючи домен памʼяті та відмов. На відміну від IOS-XE SVL зі спільним `show running-config`, vPC вимагає ідентичних параметрів Type-1 на обох автономних комутаторах (перевірка через `show vpc consistency-parameters global`).'
        },
        {
          title: 'Симетрія трафіку та forwarding plane',
          detail: 'Кампусні мережі переносять переважно North-South потоки користувачів до ЦОД/Інтернету зі значним oversubscription (часто 10:1–20:1). Фабрики ЦОД обслуговують щільний East-West трафік віртуальних машин, гіперконвергентних сховищ і реплікації БД, що потребує низького oversubscription (зазвичай 3:1 або менше) та симетричного ECMP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не переносьте звички Catalyst StackWise — очікування, що одна команда `write memory` чи `reload` синхронізує обидва вузли, — на пару Nexus vPC. Встановлення невідповідних SKU напрямку обдуву (`-F` проти `-B`) у стійці з гарячим/холодним коридором призводить до перегріву та аварійного вимкнення під навантаженням.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед міграцією робочих навантажень зі старого ядра Catalyst на Nexus 9000 тримайте двопідключені хости зі збереженим активним L2/L3 шлюзом на старому ядрі, фіксуйте знімки `checkpoint pre-cutover` в NX-OS і зберігайте відкат однією командою `rollback running-config checkpoint pre-cutover` у межах вікна змін.'
        }
      ],
      cliTitles: [
        'Аудит активації функцій NX-OS та напрямку обдуву обладнання (Simulated evidence)',
        'Перевірка подвійної площини керування vPC проти моделі SVL (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature | include enabled` показує лише явно активовані процеси (`vpc`, `lacp`, `bgp`, `interface-vlan`), `show environment fan` підтверджує однаковий напрямок обдуву всіх вентиляторів і PSU, а `show vpc consistency-parameters global` звітує `success` без жодної розбіжності Type-1.',
      comparisonTable: {
        title: 'Catalyst 9000 (SVL Кампус) проти Cisco Nexus 9000 (vPC / Clos Дата-центр)',
        headers: ['Параметр', 'Catalyst 9000 (IOS-XE / SVL)', 'Nexus 9000 (NX-OS / vPC або Clos)'],
        rows: [
          ['Модель площини керування', 'Єдина спільна площина керування в парі SVL', 'Дві незалежні площини NX-OS (vPC) або BGP EVPN'],
          ['Основний профіль трафіку', 'North-South доступ користувачів до ЦОД/SaaS', 'East-West трафік VM, сховищ, БД і бекапів'],
          ['Типовий oversubscription', 'Від 8:1 до 20:1 (access-to-distribution)', 'Від 1:1 до 3:1 (leaf-to-spine)'],
          ['Апаратні особливості', 'PoE+, TrustSec/SD-Access, глибокі буфери UADP', 'Без PoE, спільні буфери Cloud Scale, мінімальна затримка'],
          ['Ізоляція оновлень', 'ISSU / координований перезапуск SVL', 'Почергове оновлення вузла або плавний дренаж BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port-channel до двопідключеного сервера блокується на одному Leaf Nexus після переходу з Catalyst SVL',
          causes: [
            'Інженер налаштував однакові номери `port-channel` на обох Leaf Nexus, не звʼязавши їх ідентичною директивою `vpc <id>`.',
            'Наявна розбіжність Type-1 (native VLAN, список дозволених VLAN або MTU) між двома незалежними комутаторами NX-OS.'
          ],
          resolution: [
            'Перевірте `show vpc <id>` і переконайтеся, що обидва вузли привʼязали порт-канал до одного й того самого `vpc` ID.',
            'Виконайте `show vpc consistency-parameters interface port-channel <id>` і вирівняйте VLAN, швидкість, дуплекс та MTU на обох Leaf.'
          ]
        },
        {
          symptom: 'Nexus 9300 фіксує тривоги перегріву в стандартній шафі гарячого/холодного коридору попри справне охолодження ЦОД',
          causes: [
            'У шафу під Port-Side Exhaust (PSE) встановлено касети вентиляторів Port-Side Intake (PSI), через що гарячий вихлоп рециркулює.',
            'Змішані модулі вентиляторів та PSU різних напрямків обдуву після заміни ЗІП.'
          ],
          resolution: [
            'Перевірте `show environment fan` і `show environment power`, переконайтеся в ідентичному напрямку потоку на всіх модулях.',
            'Заплануйте заміну невідповідних FRU вентиляторів/PSU у вікні обслуговування після дренажу трафіку з вузла.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому полягає фундаментальна різниця площини керування між Catalyst StackWise Virtual (SVL) та Nexus vPC?',
          a: 'B1-B2: SVL обʼєднує два комутатори в один спільний мозок, тоді як vPC зберігає два окремі комутатори, що працюють узгоджено. Деталі Senior: SVL зливає два шасі Catalyst 9500/9600 в єдину площину керування IOS-XE і спільну конфігурацію; критична помилка control plane здатна одночасно вразити обидва шасі. Nexus vPC тримає дві автономні площини керування NX-OS, таблиці маршрутизації та конфіги, синхронізуючи лише стан пересилання MAC/ARP/IGMP через peer-link.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому кампусні Catalyst 9000 та дата-центрові Nexus 9000 мають різну архітектуру буферів і ASIC?',
          a: 'B1-B2: Кампусні комутатори згладжують великі перепади швидкостей від портів користувачів до аплінків, а Nexus оптимізовані під швидкий East-West трафік серверів. Деталі Senior: Кампусні UADP ASIC поглинають асиметричні сплески 1G->10G/25G і виконують політики TrustSec/QoS для тисяч клієнтів. Cloud Scale ASIC у Nexus використовують спільні динамічні буфери й cut-through комутацію для мікросплесків 25G/100G/400G із субмікросекундною затримкою.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому інженер дата-центру обовʼязково перевіряє напрямок обдуву (`PSE` проти `PSI`) перед монтажем Nexus 9300 у стійку?',
          a: 'B1-B2: Неправильний напрямок вентиляторів видуває гаряче повітря в холодний коридор і перегріває комутатор. Деталі Senior: Стійки ЦОД ізолюють холодний вхід і гарячий вихлоп. Оскільки Nexus 9000 монтують портами або в гарячий коридор (до серверних NIC), або в холодний, Cisco постачає окремі комплекти вентиляторів/PSU для PSE та PSI; їх змішування створює теплову рециркуляцію і захисне вимкнення.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка операційна звичка після Catalyst 9500 SVL найчастіше спричиняє збої під час переходу на Nexus 9000 Spine-Leaf?',
          a: 'B1-B2: Припущення, що зміна конфігурації на одному комутаторі Nexus автоматично застосується на парному вузлі. Деталі Senior: Інженери зі звичкою SVL змінюють SVI, список VLAN чи ACL на одному CLI й чекають кластерної синхронізації. У NX-OS vPC або eBGP Leaf-Spine кожен Leaf є окремою ОС; неузгоджені правки призводять до блокування vPC Type-1, асиметрії FHRP чи тихого blackholing без шаблонів або автоматизації.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Аудит операційної готовності переходу з Campus SVL на Nexus NX-OS',
        objectives: [
          'Порівняти поведінку єдиного конфігу IOS-XE SVL із подвійним станом NX-OS vPC',
          'Перевірити напрямок обдуву, резервування PSU та механіку відкату checkpoint в NX-OS'
        ],
        steps: [
          'Складіть перелік прапорців `feature` NX-OS для L2/L3 vPC Leaf-пари (`lacp`, `vpc`, `interface-vlan`, `hsrp` або `bgp`) і поясніть, чому зайві модулі залишаються вимкненими.',
          'Порівняйте конфіг port-channel у Catalyst SVL із двома незалежними конфігами Nexus Leaf і назвіть 5 параметрів vPC Type-1, незбіг яких підвішує лінк.',
          'Опишіть процедуру створення `checkpoint` до змін і точну послідовність `rollback running-config checkpoint <name>`.'
        ]
      }
    },
    {
      title: 'Kampus vs Data Center: od Catalyst 9000 i SVL do Nexus 9000 i vPC/Clos',
      designBrief:
        'Przenieś modele inżynierskie kampusów Catalyst 9000 / StackWise Virtual na realia Cisco Nexus 9000, NX-OS, niezależnych płaszczyzn sterowania vPC, buforów Cloud Scale oraz fabriców Spine-Leaf w centrach danych.',
      overview:
        'Inżynierowie przechodzący z kampusowych sieci **Cisco Catalyst 9000** (IOS-XE, StackWise i StackWise Virtual) do centrów danych opartych na **Cisco Nexus 9000** stykają się z zupełnie innymi domenami awarii, sprzętowymi ścieżkami przekazywania i prymitywami operacyjnymi. Podczas gdy sieć kampusowa optymalizuje dostęp użytkowników, PoE, NAC i ruch North-South przez jedną płaszczyznę SVL, centrum danych stawia na deterministyczną niskoopóźnieniową przepustowość East-West, współdzielone bufory na mikropiki, niezależne płaszczyzny sterowania przez **vPC** lub **BGP EVPN** oraz ścisłą inżynierię przepływu powietrza.',
      keyConcepts: [
        {
          term: 'Jedna płaszczyzna SVL vs niezależne płaszczyzny vPC',
          detail: 'Kampusowy **StackWise Virtual (SVL)** łączy dwa chassis w jeden logiczny przełącznik IOS-XE ze wspólną płaszczyzną sterowania i jedną konfiguracją. Nexus **vPC (Virtual Port Channel)** celowo utrzymuje dwie odrębne płaszczyzny sterowania NX-OS (routing, STP, uczenie MAC), synchronizowane przez peer-link i peer-keepalive, dzięki czemu awaria lub aktualizacja Peer A nie zatrzymuje Peer B.'
        },
        {
          term: 'Architektura buforów i pochłanianie mikropików',
          detail: 'Kampusowe układy UADP obsługują skokowe zmiany prędkości (1G na 10G/25G) głębokimi buforami per port. Układy **Cloud Scale ASIC** (Nexus 9300-FX3/GX2) stosują dynamicznie współdzielone bufory pakietów i przełączanie cut-through dla submikrosekundowych opóźnień w ruchu 25G/100G/400G East-West.'
        },
        {
          term: 'Operacje fizyczne: przepływ powietrza, optyka i zasilanie',
          detail: 'Przełączniki kampusowe mają standardowy nawiew przód-tył i PoE+. Przełączniki Nexus 9000 nie mają PoE, wymagają dokładnego doboru wentylatorów i zasilaczy **port-side exhaust (PSE)** lub **port-side intake (PSI)** pod zimny/gorący korytarz oraz dwóch zasilaczy z osobnych torów zasilania plus optyki SFP28/QSFP28/QSFP-DD.'
        }
      ],
      architectureDetails: [
        {
          title: 'Różnice CLI i zachowania control plane',
          detail: 'NX-OS izoluje procesy za pomocą jawnych flag `feature <name>` (`feature vpc`, `feature lacp`, `feature bgp`), ograniczając zasięg awarii pamięci i procesów. W przeciwieństwie do IOS-XE SVL ze wspólnym `show running-config`, vPC wymaga identycznych parametrów Type-1 na obu autonomicznych przełącznikach (weryfikacja przez `show vpc consistency-parameters global`).'
        },
        {
          title: 'Symetria ruchu i forwarding plane',
          detail: 'Sieci kampusowe przenoszą głównie ruch North-South użytkowników do DC/Internetu z dużym oversubscription (często 10:1–20:1). Fabriki DC obsługują gęsty ruch East-West maszyn wirtualnych, macierzy HCI i replikacji baz danych, wymagając niskiego oversubscription (zwykle 3:1 lub mniej) i symetrycznego ECMP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przenoś nawyków z Catalyst StackWise — jak oczekiwanie, że jedno `write memory` czy `reload` zsynchronizuje oba węzły — na parę Nexus vPC. Montaż niezgodnych wariantów przepływu powietrza (`-F` vs `-B`) w szafie z zimnym/gorącym korytarzem powoduje przegrzanie i awaryjne wyłączenie pod obciążeniem.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed migracją obciążeń ze starego rdzenia Catalyst na przełączniki Nexus 9000 utrzymuj hosty dual-homed z aktywną bramą L2/L3 na dotychczasowym rdzeniu, wykonaj migawki `checkpoint pre-cutover` w NX-OS i zachowaj wycofanie jednym poleceniem `rollback running-config checkpoint pre-cutover` podczas okna serwisowego.'
        }
      ],
      cliTitles: [
        'Audyt aktywacji funkcji NX-OS oraz kierunku przepływu powietrza (Simulated evidence)',
        'Weryfikacja podwójnej płaszczyzny sterowania vPC vs model SVL (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show feature | include enabled` pokazuje tylko jawnie włączone procesy (`vpc`, `lacp`, `bgp`, `interface-vlan`), `show environment fan` potwierdza jednolity kierunek nawiewu na wszystkich modułach i PSU, a `show vpc consistency-parameters global` raportuje `success` bez rozbieżności Type-1.',
      comparisonTable: {
        title: 'Catalyst 9000 (SVL Kampus) vs Cisco Nexus 9000 (vPC / Clos Data Center)',
        headers: ['Wymiar', 'Catalyst 9000 (IOS-XE / SVL)', 'Nexus 9000 (NX-OS / vPC lub Clos)'],
        rows: [
          ['Model płaszczyzny sterowania', 'Jedna zunifikowana płaszczyzna dla pary SVL', 'Dwie niezależne płaszczyzny NX-OS (vPC) lub BGP EVPN'],
          ['Główny profil ruchu', 'North-South dostęp użytkowników do DC/SaaS', 'East-West ruch VM, storage, baz danych i backupów'],
          ['Typowe oversubscription', '8:1 do 20:1 (access-to-distribution)', '1:1 do 3:1 (leaf-to-spine)'],
          ['Zakres funkcji sprzętowych', 'PoE+, TrustSec/SD-Access, głębokie bufory UADP', 'Brak PoE, współdzielone bufory Cloud Scale, cut-through'],
          ['Izolacja aktualizacji', 'ISSU / koordynowany restart SVL', 'Niezależna aktualizacja węzła lub płynny drenaż BGP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port-channel do hosta dual-homed zostaje zawieszony na jednym Leaf Nexus po migracji z Catalyst SVL',
          causes: [
            'Inżynier skonfigurował identyczne numery `port-channel` na obu Leaf Nexus bez powiązania ich tą samą dyrektywą `vpc <id>`.',
            'Występuje niezgodność Type-1 (native VLAN, lista dozwolonych VLAN lub MTU) między dwoma niezależnymi przełącznikami NX-OS.'
          ],
          resolution: [
            'Sprawdź `show vpc <id>` i upewnij się, że oba przełączniki wiążą port-channel z dokładnie tym samym identyfikatorem `vpc`.',
            'Uruchom `show vpc consistency-parameters interface port-channel <id>` i wyrównaj VLAN, prędkość, dupleks oraz MTU na obu Leaf.'
          ]
        },
        {
          symptom: 'Nexus 9300 zgłasza alarmy wysokiej temperatury w standardowej szafie z zimnym/gorącym korytarzem mimo sprawnego chłodzenia hali',
          causes: [
            'W szafie zaprojektowanej pod Port-Side Exhaust (PSE) zainstalowano wentylatory Port-Side Intake (PSI), powodując recyrkulację gorącego powietrza.',
            'Wymieszane moduły wentylatorów i zasilaczy o różnych kierunkach przepływu po wymianie serwisowej.'
          ],
          resolution: [
            'Sprawdź `show environment fan` oraz `show environment power`, potwierdzając identyczny kierunek przepływu na wszystkich modułach.',
            'Zaplanuj wymianę niezgodnych modułów FRU wentylatorów/PSU w oknie serwisowym po zdrenowaniu ruchu z przełącznika.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaka jest fundamentalna różnica w płaszczyźnie sterowania między Catalyst StackWise Virtual (SVL) a Nexus vPC?',
          a: 'B1-B2: SVL łączy dwa przełączniki w jeden wspólny mózg, natomiast vPC utrzymuje dwa oddzielne przełączniki współpracujące ze sobą. Szczegóły Senior: SVL scala dwa chassis Catalyst 9500/9600 w jedną płaszczyznę sterowania IOS-XE i jedną konfigurację; poważny błąd control plane może jednocześnie dotknąć oba chassis. Nexus vPC zachowuje dwie niezależne płaszczyzny NX-OS, tablice routingu i konfiguracje, synchronizując jedynie stan MAC/ARP/IGMP przez vPC peer-link.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego przełączniki kampusowe Catalyst 9000 i serwerowniowe Nexus 9000 stosują odmienne bufory i układy ASIC?',
          a: 'B1-B2: Przełączniki kampusowe buforują duże skoki prędkości z portów użytkowników do uplinków, a Nexus skupia się na szybkim ruchu East-West między serwerami. Szczegóły Senior: Układy UADP w kampusie absorbują asymetryczne skoki 1G->10G/25G i egzekwują polityki TrustSec/QoS dla tysięcy końcówek. Układy Cloud Scale ASIC w Nexus wykorzystują dynamicznie współdzielone bufory oraz cut-through dla mikropików 25G/100G/400G z submikrosekundowym opóźnieniem.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego inżynier centrum danych musi sprawdzić kierunek przepływu powietrza (`PSE` vs `PSI`) przed montażem Nexus 9300 w szafie?',
          a: 'B1-B2: Montaż wentylatorów w złą stronę wdmuchuje gorące powietrze w zimny korytarz i powoduje przegrzanie przełącznika. Szczegóły Senior: Szafy DC ściśle separują zimny nawiew i gorący wyrzut. Ponieważ Nexus 9000 bywają montowane portami zarówno do gorącego korytarza (od strony NIC serwerów), jak i do zimnego, Cisco dostarcza osobne warianty PSE i PSI; ich pomieszanie powoduje recyrkulację ciepła i wyłączenie termiczne.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaki nawyk wyniesiony z pracy na Catalyst 9500 SVL najczęściej wywołuje awarie po przejściu na Nexus 9000 Spine-Leaf?',
          a: 'B1-B2: Zakładanie, że zmiana konfiguracji na jednym przełączniku Nexus automatycznie przeniesie się na przełącznik partnerski. Szczegóły Senior: Inżynierowie przyzwyczajeni do SVL edytują SVI, listę VLAN lub ACL na jednym CLI, oczekując synchronizacji klastra. W NX-OS vPC lub eBGP Leaf-Spine każdy Leaf jest niezależnym systemem; nieskoordynowane edycje powodują zawieszenia Type-1 vPC, asymetrię FHRP albo ciche blackholing bez szablonów i automatyzacji.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Audyt gotowości operacyjnej przy przejściu z Campus SVL na Nexus NX-OS',
        objectives: [
          'Zestawić pojedynczą konfigurację IOS-XE SVL z niezależnym stanem pary NX-OS vPC',
          'Zweryfikować kierunek przepływu powietrza, redundancję PSU oraz mechanizm wycofania checkpoint w NX-OS'
        ],
        steps: [
          'Wypisz wszystkie flagi `feature` NX-OS potrzebne dla pary L2/L3 vPC Leaf (`lacp`, `vpc`, `interface-vlan`, `hsrp` lub `bgp`) i uzasadnij, dlaczego zbędne funkcje pozostają wyłączone.',
          'Porównaj konfigurację port-channel w Catalyst SVL z dwiema osobnymi konfiguracjami Nexus Leaf oraz wskaż 5 parametrów vPC Type-1 powodujących zawieszenie łącza przy niezgodności.',
          'Przygotuj procedurę `checkpoint` przed zmianą oraz dokładną sekwencję `rollback running-config checkpoint <name>`.'
        ]
      }
    }
  );

  // =========================================================================
  // 2. nx5d2a-arch-legacy-3tier-vs-clos
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-legacy-3tier-vs-clos',
    {
      title: 'Традиційна 3-рівнева архітектура Access/Aggregation/Core проти Spine-Leaf Clos',
      designBrief:
        'Оцініть застарілі 3-рівневі мережі ЦОД (access/aggregation/core) проти 2-рівневих згорнутих фабрик Spine-Leaf Clos за блокуванням STP, розкидом затримки по хопах, вузькими місцями East-West та економікою горизонтального масштабування.',
      overview:
        'Застарілі **3-рівневі топології дата-центрів** (Access -> Aggregation -> Core) формувалися за часів, коли серверний трафік рухався переважно North-South між клієнтами й фізичними серверами. Коли віртуалізація, гіперконвергентні сховища та мікросервіси перенесли 70–85% трафіку у площину **East-West**, 3-рівневі дерева зіткнулися із заблокованими лінками Spanning Tree Protocol (STP), накопичувальним oversubscription агрегації та змінною затримкою маршрутів. **Spine-Leaf Clos** замінює деревоподібну ієрархію на плоску двочасткову фабрику L3 ECMP з однаковою кількістю хопів між будь-якими серверами.',
      keyConcepts: [
        {
          term: 'Заблоковані лінки STP проти активного ECMP',
          detail: 'Без MLAG/vPC класичні комутатори доступу 3-рівневої схеми під STP блокують половину резервних аплінків для уникнення петель L2, втрачаючи 50% придбаного волокна та оптики. Навіть із vPC на агрегації міжподовий трафік змушений робити петлю крізь громіздке шасійне ядро. Spine-Leaf використовує Layer 3 ECMP на всіх аплінках одночасно.'
        },
        {
          term: 'Змінна кількість хопів проти детермінованої затримки',
          detail: 'У 3-рівневій моделі трафік між серверами одного поду проходить 2–3 хопи, а між подами — Access -> Agg -> Core -> Agg -> Access (5+ хопів) із накопиченням черг. Двоступенева фабрика Spine-Leaf фіксує найгірший міжстійковий шлях на рівні **Leaf -> Spine -> Leaf (3 комутаторні хопи)**.'
        },
        {
          term: 'Масштабування вгору шасі ядра проти горизонтального Clos',
          detail: 'Розширення 3-рівневого ядра вимагає повної заміни на більші модульні шасі (наприклад, Nexus 9508/9516) із високим стартовим CapEx і величезним радіусом відмови. Clos масштабується горизонтально додаванням стандартизованих фіксованих комутаторів Leaf і Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Перекіс під North-South проти реальності East-West',
          detail: 'Пари агрегації в 3-рівневих мережах концентрують East-West трафік десятків стійок доступу на одній парі перевантажених аплінків шасі. Під час VMware vMotion, роботи vSAN або реплікації бекапів між подами аплінки Aggregation-to-Core насичуються й гальмують North-South транзакції ERP.'
        },
        {
          title: 'Радіус відмови та ризики оновлення',
          detail: 'Перезавантаження супервізора шасі Core або помилка кореневого моста STP у 3-рівневому поді зачіпає цілий ряд або зал ЦОД. У фабриці Clos із 4+ Spine виведення одного Spine на обслуговування зменшує загальну міжстійкову пропускну здатність лише на 25% без розриву сесій на інших Spine.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Перехід із 3-рівневого STP/vPC ядра на Spine-Leaf не можна виконати прямим підключенням Spine до старих L2-транків. Змішування доменів L2 STP із L3 underlay Spine-Leaf створює петлі комутації/маршрутизації або втрату шлюзів без ізольованих L2 handoff на виділених Border Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Розгорніть новий Spine-Leaf под поруч зі старим 3-рівневим ядром як незалежний L3-под, зʼєднаний маршрутизованими транзитними лінками на Border Leaf. Мігруйте підмережі хвилями по VLAN/стійці після перевірки симетричного повернення; відкат зводиться до повернення SVI/анонсу BGP на стару пару агрегації.'
        }
      ],
      cliTitles: [
        'Аудит блокувань STP та port-channel на старій 3-рівневій агрегації (Simulated evidence)',
        'Перевірка L3 ECMP у фабриці Spine-Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): на застарілому 3-рівневому комутаторі `show spanning-tree blockedports` виявляє заблоковані резервні лінки L2; на комутаторі Spine-Leaf `show ip route 10.20.40.0/24` показує 4 активні рівноцінні BGP next-hop через Spine-1..Spine-4 без участі STP на аплінках.',
      comparisonTable: {
        title: 'Традиційний 3-рівневий ЦОД проти 2-ступеневого Spine-Leaf Clos',
        headers: ['Критерій', 'Традиційний 3-рівневий (Access/Agg/Core)', '2-ступеневий Spine-Leaf Clos'],
        rows: [
          ['Захист від петель (аплінки)', 'Межі доменів STP / vPC', 'Маршрутизація L3 + ECMP (без STP на аплінках)'],
          ['Кількість хопів між стійками', 'Змінна: від 2 до 5+ хопів', 'Фіксована: 3 хопи (Leaf -> Spine -> Leaf)'],
          ['Використання лінків', '50% заблоковано без vPC; вузькі місця ядра', '100% активний ECMP по всіх аплінках до Spine'],
          ['Розширення ємності', 'Масштабування вгору модульними шасі Core', 'Масштабування вшир фіксованими Leaf/Spine'],
          ['Радіус відмови', 'Цілий под/ряд при збої Agg або Core', 'Втрата 1/N ємності Spine; 1 стійка при збої Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Затримки між серверами різних подів різко зростають під час нічного бекапу в 3-рівневому ЦОД',
          causes: [
            'Трафік бекапу між Pod A і Pod B проходить крізь перевантажені аплінки Aggregation-to-Core.',
            'Повідомлення STP TCN від портів хостів, що флапають, скидають таблиці MAC по всьому L2-поду й викликають флудинг unknown-unicast.'
          ],
          resolution: [
            'Негайно увімкніть `spanning-tree portfast` і `bpduguard` на всіх серверних L2-портах для зупинки TCN.',
            'Заплануйте винесення високошвидкісних подів бекапу та сховищ на виділені пари Spine-Leaf або ізолюйте їх на маршрутизованих L3-аплінках.'
          ]
        },
        {
          symptom: 'Нерівномірний розподіл трафіку по 4 аплінках після міграції стійки з 3-рівневої схеми на Spine-Leaf',
          causes: [
            'Відсутня директива `maximum-paths 4` (або `8`) у `router bgp` / `router ospf` на комутаторі Leaf — у RIB/FIB потрапляє лише 1 найкращий шлях.',
            'Один великий потік (elephant flow, наприклад iSCSI/backup TCP-сесія) хешується в один лінк ECMP.'
          ],
          resolution: [
            'Перевірте `show ip route <prefix>`, щоб переконатися в наявності всіх 4 next-hop Spine; задайте `maximum-paths 8` у процесі маршрутизації.',
            'Перевірте режим апаратного балансування (`show port-channel load-balance`) і переконайтеся у використанні портів L4 (`src-dst ip-l4port`) для 5-tuple ентропії.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому 3-рівнева архітектура дата-центру не справляється із сучасними віртуалізованими навантаженнями East-West?',
          a: 'B1-B2: Більшість трафіку тепер іде між серверами всередині ЦОД, а не назовні до користувачів, перевантажуючи рівні агрегації та ядра. Деталі Senior: 3-рівневі дерева розраховані на North-South коефіцієнт агрегації. Міграція VM, розподілені сховища та мікросервіси змушені підніматися до Aggregation або Core для переходу між подами, вичерпуючи перепідписані аплінки та додаючи непередбачувані затримки черг.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яким чином Spine-Leaf прибирає Spanning Tree Protocol із міжкомутаторних аплінків?',
          a: 'B1-B2: Усі зʼєднання між комутаторами Leaf і Spine працюють як маршрутизовані IP-лінки Layer 3 замість L2-транків. Деталі Senior: Оскільки кожен лінк Leaf-to-Spine є маршрутизованим P2P-інтерфейсом `/30` або `/31` під eBGP чи OSPF, широкомовні домени L2 та BPDU закінчуються на комутаторі Leaf. Балансування і захист від петель виконують ECMP та IP TTL замість блокування портів STP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому під час переходу з 3-рівневої схеми на Spine-Leaf потрібно явно вмикати `maximum-paths` у BGP або OSPF?',
          a: 'B1-B2: За замовчуванням BGP встановлює в таблицю лише один найкращий маршрут, навіть коли є чотири рівноцінні лінки до Spine. Деталі Senior: Без `maximum-paths <N>` (та `multipath-relax` при різних AS на Spine) NX-OS записує у RIB/FIB лише один next-hop Spine, залишаючи 75% пропускної здатності 4-Spine фабрики невикористаною для даного префікса.',
          difficulty: 'Senior'
        },
        {
          q: 'Чи бувають ситуації, коли 3-рівневе шасійне ядро досі виправдане замість фабрики Spine-Leaf на підприємстві?',
          a: 'B1-B2: Так, у невеликих застарілих ЦОД із малою кількістю стійок або жорсткою залежністю від старих монолітних L2-пристроїв. Деталі Senior: Якщо підприємство має <4 стійок, мінімальний East-West трафік сховищ та чинні модульні шасі Catalyst/Nexus із запасом життєвого циклу, розгортання окремих Spine-комутаторів додає витрати на юніти, оптику й BGP/EVPN без суттєвого виграшу над згорнутим ядром vPC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Картування шляхів і доменів відмови — 3-рівнева схема проти Spine-Leaf',
        objectives: [
          'Відстежити кількість хопів та вузькі місця oversubscription у 3-рівневій топології проти Clos',
          'Перевірити поведінку ECMP `maximum-paths` у апаратній FIB NX-OS'
        ],
        steps: [
          'Намалюйте ЦОД на 12 стійок у 3-рівневій схемі (2 Core, 4 Agg, 12 Access) проти Spine-Leaf (4 Spine, 12 Leaf) і порахуйте хопи для внутрішньоподового та міжподового трафіку.',
          'Позначте лінки, заблоковані STP (без vPC), проти активного ECMP у Spine-Leaf.',
          'Напишіть фрагмент конфігурації NX-OS `router bgp` для активації 4-шляхового ECMP на Leaf Nexus 9300.'
        ]
      }
    },
    {
      title: 'Tradycyjna architektura 3-warstwowa Access/Aggregation/Core vs Spine-Leaf Clos',
      designBrief:
        'Porównaj starsze 3-warstwowe sieci Data Center (access/aggregation/core) z dwuetapowymi zwiniętymi fabrikami Spine-Leaf Clos pod kątem blokowania STP, wariancji opóźnień per skok, wąskich gardeł East-West i ekonomii skalowania wszerz.',
      overview:
        'Starsze **3-warstwowe topologie centrów danych** (Access -> Aggregation -> Core) powstały w epoce, gdy ruch serwerowy płynął głównie North-South między klientami a fizycznymi serwerami. Gdy wirtualizacja, pamięć hiperkonwergentna i mikroserwisy przesunęły 70–85% ruchu w kierunek **East-West**, drzewa 3-warstwowe zaczęły cierpieć z powodu łączy blokowanych przez Spanning Tree Protocol (STP), kumulującego się oversubscription warstwy agregacji i zmiennej liczby skoków. **Spine-Leaf Clos** zastępuje hierarchiczne drzewo płaskim, dwudzielnym fabrykiem L3 ECMP o stałej liczbie skoków między serwerami.',
      keyConcepts: [
        {
          term: 'Łącza blokowane przez STP vs aktywne ECMP',
          detail: 'Bez MLAG/vPC klasyczne przełączniki dostępowe 3-warstwowe ze STP blokują połowę redundantnych uplinków dla ochrony przed pętlami L2, marnując 50% zakupionego światłowodu i optyki. Nawet z vPC na warstwie agregacji ruch między podami musi zawracać przez ciężki rdzeń chassis. Spine-Leaf wykorzystuje Layer 3 ECMP na wszystkich uplinkach naraz.'
        },
        {
          term: 'Zmienna liczba skoków vs deterministyczne opóźnienie',
          detail: 'W modelu 3-warstwowym ruch w tym samym podzie pokonuje 2–3 skoki, a między podami ścieżkę Access -> Agg -> Core -> Agg -> Access (5+ skoków) ze zmiennym kolejkowaniem. Dwuetapowy fabryk Spine-Leaf utrzymuje najgorszą ścieżkę międzyszafową na stałym poziomie **Leaf -> Spine -> Leaf (3 skoki)**.'
        },
        {
          term: 'Skalowanie w górę chassis rdzenia vs skalowanie wszerz Clos',
          detail: 'Rozbudowa 3-warstwowego rdzenia wymaga wymiany na większe modularne chassis (np. Nexus 9508/9516) z wysokim kosztem startowym CapEx i ogromnym promieniem awarii. Clos skaluje się poziomo przez dokładanie ustandaryzowanych przełączników stałoparametrowych Leaf i Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Skłonność North-South vs rzeczywistość East-West',
          detail: 'Pary agregacji w projektach 3-warstwowych skupiają ruch East-West z dziesiątek szaf na jednej parze przewymiarowanych łącz chassis. Podczas VMware vMotion, pracy vSAN lub replikacji backupów między podami uplinki Aggregation-to-Core nasycają się i spowalniają transakcje ERP North-South.'
        },
        {
          title: 'Promień awarii i ryzyko aktualizacji',
          detail: 'Restart supervisora chassis Core albo błąd root bridge STP w 3-warstwowym podzie dotyka całego rzędu lub hali DC. W fabriku Clos z 4+ Spine wyłączenie jednego Spine do serwisu obniża całkowitą przepustowość międzyszafową zaledwie o 25% bez zrywania sesji na pozostałych Spine.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Migracji z 3-warstwowego rdzenia STP/vPC do Spine-Leaf nie wolno wykonywać przez bezpośrednie wpięcie Spine w stare trunki L2. Mieszanie domen L2 STP z trasowanym L3 underlay Spine-Leaf powoduje pętle przełączania/routingu lub czarne dziury bramy bez odseparowanych Border Leaf L2 handoff.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Zbuduj nowy pod Spine-Leaf obok starego rdzenia 3-warstwowego jako niezależny pod L3 połączony trasowanymi łączami tranzytowymi na Border Leaf. Migruj podsieci falami po VLAN/szafie po potwierdzeniu symetrycznego routingu powrotnego; wycofanie polega na przywróceniu SVI/rozgłaszania BGP na starej parze agregacji.'
        }
      ],
      cliTitles: [
        'Inspekcja blokad STP i port-channel na starszej agregacji 3-warstwowej (Simulated evidence)',
        'Weryfikacja L3 ECMP w fabriku Spine-Leaf (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): na starszym przełączniku 3-warstwowym `show spanning-tree blockedports` wykazuje zablokowane łącza redundantne L2; na przełączniku Spine-Leaf `show ip route 10.20.40.0/24` pokazuje 4 aktywne równokosztowe next-hopy BGP przez Spine-1..Spine-4 bez udziału STP na uplinkach.',
      comparisonTable: {
        title: 'Tradycyjne 3-warstwowe Data Center vs 2-etapowy Spine-Leaf Clos',
        headers: ['Metryka', 'Tradycyjne 3-warstwowe (Access/Agg/Core)', '2-etapowy Spine-Leaf Clos'],
        rows: [
          ['Ochrona przed pętlami (uplinki)', 'Granice domen STP / vPC', 'Routing Layer 3 + ECMP (brak STP na uplinkach)'],
          ['Liczba skoków międzyszafowych', 'Zmienna: od 2 do 5+ skoków', 'Stała: 3 skoki (Leaf -> Spine -> Leaf)'],
          ['Wykorzystanie łączy', '50% zablokowane bez vPC; gardła w rdzeniu', '100% aktywne ECMP na wszystkich uplinkach Spine'],
          ['Rozbudowa pojemności', 'Skalowanie w górę modularnym chassis Core', 'Skalowanie wszerz stałoportowymi Leaf/Spine'],
          ['Promień awarii', 'Cały pod/rząd przy awarii Agg lub Core', 'Utrata 1/N pasma Spine; 1 szafa przy awarii Leaf']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Opóźnienia między serwerami różnych podów gwałtownie rosną w trakcie nocnych okien backupowych w 3-warstwowym DC',
          causes: [
            'Ruch backupowy między Pod A i Pod B przechodzi przez przewymiarowane uplinki Aggregation-to-Core.',
            'Powiadomienia STP TCN z niestabilnych portów serwerowych czyszczą tablice MAC w całym podzie L2, wywołując zalewanie unknown-unicast.'
          ],
          resolution: [
            'Natychmiast włącz `spanning-tree portfast` i `bpduguard` na wszystkich serwerowych portach L2, aby zatrzymać propagację TCN.',
            'Zaplanuj przeniesienie wysokoprzepustowych podów backupowych i storage na dedykowane pary Spine-Leaf lub odseparuj je na trasowanych uplinkach L3.'
          ]
        },
        {
          symptom: 'Nierówny rozkład ruchu na 4 uplinkach po migracji szafy z topologii 3-warstwowej do Spine-Leaf',
          causes: [
            'Brak `maximum-paths 4` (lub `8`) w `router bgp` / `router ospf` na Leaf — w RIB/FIB instalowana jest tylko 1 najlepsza ścieżka.',
            'Pojedynczy duży przepływ (elephant flow, np. sesja TCP iSCSI/backup) trafia do jednego łącza ECMP.'
          ],
          resolution: [
            'Sprawdź `show ip route <prefix>`, aby potwierdzić instalację wszystkich 4 next-hopów Spine; skonfiguruj `maximum-paths 8` w procesie routingu.',
            'Zweryfikuj sprzętowy tryb równoważenia (`show port-channel load-balance`), aby zawierał porty L4 (`src-dst ip-l4port`) dla pełnej entropii 5-tuple.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego 3-warstwowy projekt Data Center ma trudności ze współczesnymi wirtualizowanymi obciążeniami East-West?',
          a: 'B1-B2: Większość ruchu krąży dziś między serwerami wewnątrz serwerowni zamiast na zewnątrz do użytkowników, przeciążając warstwy agregacji i rdzenia. Szczegóły Senior: Drzewa 3-warstwowe projektowano pod proporcje ruchu North-South. Migracje VM, pamięć rozproszona i mikroserwisy muszą wspinać się do Aggregation lub Core, aby przejść między podami, wysycając oversubscribed uplinki i dokładając zmienne opóźnienia kolejek.',
          difficulty: 'Foundation'
        },
        {
          q: 'W jaki sposób Spine-Leaf eliminuje Spanning Tree Protocol z uplinków między przełącznikami?',
          a: 'B1-B2: Wszystkie połączenia między przełącznikami Leaf i Spine to trasowane łącza IP Layer 3 zamiast trunków Layer 2. Szczegóły Senior: Ponieważ każdy link Leaf-to-Spine jest trasowanym interfejsem P2P `/30` lub `/31` pod eBGP albo OSPF, domeny rozgłoszeniowe L2 i BPDU kończą się na Leaf. Równoważenie i ochronę przed pętlami realizują ECMP oraz IP TTL zamiast blokowania portów przez STP.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego przy migracji z układu 3-warstwowego do Spine-Leaf trzeba jawnie skonfigurować `maximum-paths` w BGP lub OSPF?',
          a: 'B1-B2: Domyślnie BGP instaluje tylko jedną najlepszą trasę, mimo że istnieją cztery równe łącza do przełączników Spine. Szczegóły Senior: Bez `maximum-paths <N>` (oraz `multipath-relax` przy różnych AS na Spine) NX-OS instaluje w RIB/FIB tylko jeden next-hop Spine, pozostawiając 75% przepustowości 4-Spine fabryku niewykorzystane dla tego prefiksu.',
          difficulty: 'Senior'
        },
        {
          q: 'Czy 3-warstwowy rdzeń chassis bywa jeszcze uzasadniony zamiast fabryku Spine-Leaf w przedsiębiorstwie?',
          a: 'B1-B2: Tak, w małych starszych serwerowniach o bardzo małej liczbie szaf lub silnym uzależnieniu od starych monolitycznych urządzeń L2. Szczegóły Senior: Jeśli organizacja ma <4 szafy, minimalny ruch East-West storage oraz sprawne modularne chassis Catalyst/Nexus z aktywnym wsparciem, dokładanie osobnych przełączników Spine zwiększa koszt szaf, optyki i złożoność BGP/EVPN bez realnej przewagi nad zwiniętym rdzeniem vPC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Mapowanie ścieżek i domen awarii — układ 3-warstwowy vs Spine-Leaf',
        objectives: [
          'Prześledzić liczbę skoków oraz wąskie gardła oversubscription w topologii 3-warstwowej vs Clos',
          'Zweryfikować działanie ECMP `maximum-paths` w sprzętowej tablicy FIB NX-OS'
        ],
        steps: [
          'Rozrysuj centrum danych o 12 szafach w układzie 3-warstwowym (2 Core, 4 Agg, 12 Access) vs Spine-Leaf (4 Spine, 12 Leaf) i policz skoki dla ruchu wewnątrz poda oraz między podami.',
          'Zaznacz łącza blokowane przez STP (bez vPC) w porównaniu z aktywnym ECMP w Spine-Leaf.',
          'Zapisz fragment konfiguracji NX-OS `router bgp` włączający 4-ścieżkowy ECMP na Leaf Nexus 9300.'
        ]
      }
    }
  );

  // =========================================================================
  // 3. nx5d2a-arch-spine-leaf-clos
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-spine-leaf-clos',
    {
      title: 'Основи Spine-Leaf і Clos: ECMP, кількість хопів і математика масштабування',
      designBrief:
        'Опануйте теорію згорнутих 3-ступеневих мереж Clos, правила повного двочасткового зʼєднання Leaf-Spine, математику неблокувальної та перепідписаної фабрики, 5-tuple ECMP хешування та фізичні обмеження radix у Nexus 9000.',
      overview:
        'Сучасна дата-центрова фабрика **Spine-Leaf** є **згорнутою 3-ступеневою мережею Clos**, сформульованою Чарльзом Клосом у 1953 році для неблокувальної телефонної комутації. У 2-рівневому впровадженні Nexus 9000 кожен комутатор **Leaf** зʼєднується з кожним комутатором **Spine** (повний двочастковий граф), Leaf ніколи не зʼєднуються безпосередньо з іншими Leaf (крім vPC peer-link у парі стійки), а Spine не зʼєднуються зі Spine. Така геометрія забезпечує сталу затримку, лінійне нарощування East-West пропускної здатності та чітку межу кількості стійок, визначену **порт-радиксом Spine**.',
      keyConcepts: [
        {
          term: 'Суворі правила двочасткової топології',
          detail: 'Кожен Leaf має `S` аплінків — по одному до кожного із `S` комутаторів Spine. Leaf не зʼєднуються з сусідніми Leaf інших стійок, а Spine не зʼєднуються між собою. Порушення правила руйнує детерміновану кількість хопів, створює асиметрію маршрутів або випадковий транзит через ASIC рівня доступу.'
        },
        {
          term: 'Неблокувальна (1:1) проти контрольованого oversubscription',
          detail: 'Ступінь Clos є неблокувальним, коли сумарна смуга аплінків Leaf-to-Spine дорівнює або перевищує суму даунлінків Leaf (наприклад, 32 × 25G до серверів = 800G проти 8 × 100G аплінків = 800G). Корпоративні ЦОД свідомо задають oversubscription (наприклад, 2:1 або 3:1), балансуючи ціну оптики з реальними піками навантаження.'
        },
        {
          term: 'Порт-радикс Spine обмежує максимум Leaf',
          detail: 'Максимальна кількість комутаторів Leaf в одному 2-рівневому поді дорівнює числу портів (**radix**) одного комутатора Spine. Наприклад, 32-портовий Spine 100G/400G (Nexus 9332D-GX2B або 9364C) підтримує максимум 32 чи 64 аплінки Leaf — тобто 16 або 32 пари vPC до переходу на 5-ступеневий Super-Spine або Multi-Pod.'
        }
      ],
      architectureDetails: [
        {
          title: 'Хешування ECMP та уникнення поляризації потоків',
          detail: 'NX-OS розподіляє пакети між рівноцінними лінками Spine за **5-tuple хешем** (Source IP, Destination IP, IP Protocol, Source L4 Port, Destination L4 Port) разом з унікальним налаштуванням seed/offset на кожному вузлі. Різні seed на рівнях Leaf та Spine запобігають **поляризації ECMP**, коли обидва рівні згортають різні потоки в один перевантажений даунлінк.'
        },
        {
          title: 'Масштабування смуги проти масштабування щільності портів',
          detail: 'Потрібно більше пропускної здатності East-West на стійку — додайте ще один Spine (до ліміту аплінк-портів Leaf, зазвичай 4–8 × 100G/400G). Потрібно більше серверних стійок — додайте нову пару Leaf (до ліміту портів Spine). Кожен Spine несе ідентичний стан маршрутизації й однакову пропускну здатність.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте неоднакові швидкості портів чи різну кількість аплінків на різних Leaf (наприклад, 4 × 100G на Leaf-1..4 і 2 × 100G на Leaf-5) без моделювання ємності. Асиметрія аплінків перекошує ECMP, а пряме підключення сервера до порту Spine ламає абстракцію Clos і зʼїдає дефіцитний радикс фабрики.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Додаючи новий Spine до робочої фабрики, піднімайте фізичні лінки й сесії BGP/OSPF спочатку в `shutdown` або з фільтром `route-map`, перевірте статус `Established` і MTU з усіма Leaf, а потім вмикайте ECMP-анонси поступово, щоб зняття `route-map` могло миттєво дренувати новий Spine за секунди.'
        }
      ],
      cliTitles: [
        'Аудит хешування ECMP та апаратного балансування Spine-Leaf (Simulated evidence)',
        'Перевірка BGP ECMP та симетрії лінків до Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` підтверджує активне 5-tuple хешування (`source-destination` IP + L4 port), `show bgp ipv4 unicast 10.30.10.0/24` показує multipath ECMP через усі 4 Spine, а `show interface Ethernet1/49-52 counters brief` демонструє рівномірний розподіл пакетів на аплінках.',
      comparisonTable: {
        title: 'Порівняння порт-радиксу Spine та масштабу фабрики (Nexus 9000)',
        headers: ['Клас платформи Spine', 'Радикс Spine', 'Макс. Leaf (1 лінк/Spine)', 'Макс. vPC-пар Leaf', 'Типовий сценарій поду'],
        rows: [
          ['32-port 100G/400G (9332C/9332D)', '32 порти', '32 Leaf', '16 пар стійок', 'Малий і середній корпоративний ЦОД'],
          ['64-port 100G (9364C)', '64 порти', '64 Leaf', '32 пари стійок', 'Середній і великий корпоративний ЦОД'],
          ['Модульний Spine Nexus 9504/9508', '144–288+ портів', '144+ Leaf', '72+ пари стійок', 'Великий / багаторядний кампусний ЦОД'],
          ['2-Tier + Super-Spine (3-Stage Folded)', 'Multi-Pod', '256–1000+ Leaf', '128+ пар стійок', 'Хмарний / багатозальний корпоративний ЦОД']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Один лінк до Spine завантажений на 85% TX, тоді як інші 3 лінки до Spine несуть <10% трафіку попри сотні активних VM',
          causes: [
            'Увімкнено лише L3 IP-хешування (`source-destination` без L4-портів), що зливає всі потоки між парою серверів сховищ/додатків на один Spine.',
            'Поляризація ECMP між рівнями Spine і Leaf через однакові алгоритми хешування без зсуву (rotation) на кожному рівні.'
          ],
          resolution: [
            'Перевірте `show ip load-sharing` і увімкніть `ip load-sharing address source-destination port source-destination`.',
            'Увімкніть resilient hashing або окремі hash-offset / rotate значення на Spine проти Leaf і перевірте збереження ентропії зовнішнього UDP source-port для VXLAN/GRE.'
          ]
        },
        {
          symptom: 'Додавання 17-ї пари стійок неможливе через відсутність вільних портів на існуючих 32-портових Spine',
          causes: [
            'Архітектор розрахував 32-портові Spine без резерву портів під Border Leaf, Services Leaf або майбутнє зростання.',
            'Подвійні кабелі від Leaf до Spine (2 × 100G на кожен Spine) вдвічі скоротили доступний радикс Leaf із 32 до 16.'
          ],
          resolution: [
            'Оцініть breakout 400G портів Spine у 4 × 100G (QSFP-DD у 4×QSFP28), якщо дозволяють оптика та платформа.',
            'Для постійного зростання понад радикс Spine сплануйте поетапну заміну на 64-портові Spine або запровадьте Super-Spine / Multi-Pod L3.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому в стандартній топології Spine-Leaf Clos комутатори Leaf різних стійок ніколи не зʼєднуються безпосередньо між собою?',
          a: 'B1-B2: Звʼязок лише через Spine робить кожен шлях передбачуваним і вільним від петель. Деталі Senior: Прямі міжстійкові лінки Leaf-to-Leaf руйнують детерміновану кількість хопів Clos, створюють неоптимальний транзит через ASIC рівня доступу (не розраховані на магістральну комутацію) і повертають ризики STP чи складних петель маршрутизації.',
          difficulty: 'Foundation'
        },
        {
          q: 'Що визначає максимальну кількість серверних стійок, яку здатний обслужити 2-рівневий под Spine-Leaf?',
          a: 'B1-B2: Кількість портів на кожному комутаторі Spine задає жорстку стелю того, скільки Leaf можна підключити. Деталі Senior: Оскільки кожен Leaf підключається до кожного Spine, 32-портовий Spine підтримує до 32 Leaf з одним аплінком (16 vPC-пар стійок) мінус порти для Border Leaf чи сервісів. Перевищення цього радіксу потребує Spine із більшою щільністю портів, breakout 400G або Super-Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що таке поляризація ECMP і як NX-OS запобігає їй у фабриці Leaf-Spine?',
          a: 'B1-B2: Поляризація виникає, коли два рівні комутаторів приймають однакове рішення хешування, збиваючи весь трафік на один лінк замість рівномірного розподілу. Деталі Senior: Якщо Leaf і Spine мають однакові вхідні поля хешу й ідентичний seed/поліном, усі потоки, що потрапили на Spine-1, при виборі даунлінка знову збіжаться в ті самі бакети. NX-OS запобігає цьому унікальними hash-seed/rotate на вузлах і resilient 5-tuple хешуванням.',
          difficulty: 'Senior'
        },
        {
          q: 'Як масштабувати фабрику Spine-Leaf, якщо трафік East-West подвоївся без додавання нових серверних стійок?',
          a: 'B1-B2: Додайте ще комутатори Spine і підключіть по одному лінку від кожного наявного Leaf до нових Spine. Деталі Senior: За наявності вільних аплінк-портів на Leaf (наприклад, розширення з 2 до 4 чи 6 Spine на Nexus 9300 із 6 аплінками) додавання Spine лінійно збільшує бісекційну смугу без перекаблювання серверів — потрібні лише нові P2P L3-інтерфейси та шляхи BGP ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розрахунок радиксу Clos і неблокувальної ємності',
        objectives: [
          'Обчислити максимальну кількість Leaf із порт-радиксу Spine та цільового oversubscription',
          'Перевірити налаштування 5-tuple ECMP та багатошляхову інсталяцію RIB в NX-OS'
        ],
        steps: [
          'Маючи Leaf Nexus 93180YC-FX3 (48 × 25G серверних портів + 6 × 100G аплінків) і 4 × 32-портових 100G Spine, обчисліть максимум Leaf, максимум серверних портів 25G та коефіцієнт oversubscription.',
          'Повторіть розрахунок за умови резервування 4 портів на кожному Spine для 2 Border Leaf.',
          'Задокументуйте точні команди NX-OS для перевірки 5-tuple ECMP хешування та лічильників на аплінках.'
        ]
      }
    },
    {
      title: 'Podstawy Spine-Leaf i Clos: ECMP, liczba skoków i matematyka skalowania',
      designBrief:
        'Opanuj teorię zwiniętych 3-etapowych sieci Clos, reguły pełnego dwudzielnego grafu Leaf-Spine, matematykę nieblokującą vs oversubscription, haszowanie 5-tuple ECMP oraz fizyczne limity radix w Nexus 9000.',
      overview:
        'Współczesny fabryk **Spine-Leaf** w centrum danych to **zwinięta 3-etapowa sieć Clos** sformułowana przez Charlesa Closa w 1953 roku dla bezblokadowych central telefonicznych. W dwuwarstwowym wdrożeniu Nexus 9000 każdy przełącznik **Leaf** łączy się z każdym przełącznikiem **Spine** (pełny graf dwudzielny), przełączniki Leaf nie łączą się bezpośrednio z innymi Leaf (poza vPC peer-link w parze szafy), a Spine nie łączą się między sobą. Taka geometria daje przewidywalne opóźnienia, liniowe skalowanie pasma East-West przez dokładanie Spine oraz twardy limit szaf wyznaczony przez **radix portów Spine**.',
      keyConcepts: [
        {
          term: 'Ścisłe reguły grafu dwudzielnego',
          detail: 'Każdy Leaf ma `S` uplinków — po jednym do każdego z `S` przełączników Spine. Leaf nie łączą się z sąsiednimi Leaf z innych szaf, a Spine nie łączą się z innymi Spine. Złamanie tej reguły niszczy stałą liczbę skoków, wprowadza asymetrię tras albo przypadkowy ruch tranzytowy przez układy ASIC warstwy dostępowej.'
        },
        {
          term: 'Architektura bezblokadowa (1:1) vs kontrolowane oversubscription',
          detail: 'Etap Clos jest bezblokadowy, gdy łączne pasmo uplinków Leaf-to-Spine dorównuje lub przewyższa pasmo downlinków Leaf (np. 32 × 25G serwerowe = 800G vs 8 × 100G uplinków = 800G). Korporacyjne DC celowo stosują oversubscription (np. 2:1 lub 3:1), równoważąc koszt optyki z rzeczywistymi profilami szczytów ruchu.'
        },
        {
          term: 'Radix portów Spine ogranicza maksymalną liczbę Leaf',
          detail: 'Maksymalna liczba przełączników Leaf w jednym dwupoziomowym podzie równa się liczbie portów (**radix**) pojedynczego przełącznika Spine. Na przykład 32-portowy Spine 100G/400G (Nexus 9332D-GX2B lub 9364C) obsłuży maksymalnie 32 lub 64 uplinki Leaf — czyli 16 albo 32 pary vPC przed przejściem na 5-etapowy Super-Spine lub Multi-Pod.'
        }
      ],
      architectureDetails: [
        {
          title: 'Haszowanie ECMP i unikanie polaryzacji przepływów',
          detail: 'NX-OS rozkłada pakiety na równokosztowe łącza Spine za pomocą **hasza 5-tuple** (Source IP, Destination IP, IP Protocol, Source L4 Port, Destination L4 Port) w połączeniu z unikalnym seedem/offsetem per przełącznik. Różne seedy między warstwą Leaf i Spine zapobiegają **polaryzacji ECMP**, w której obie warstwy zbijają wiele strumieni na ten sam przeciążony downlink.'
        },
        {
          title: 'Skalowanie pasma vs skalowanie gęstości portów',
          detail: 'Potrzebujesz większego pasma East-West na szafę — dodaj kolejny przełącznik Spine (do limitu wolnych uplinków Leaf, zwykle 4–8 × 100G/400G). Potrzebujesz więcej szaf serwerowych — dodaj kolejną parę Leaf (do limitu portów Spine). Każdy Spine utrzymuje identyczny stan routingu i identyczną wydajność przekazywania.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie mieszaj różnych prędkości portów Spine ani nierównej liczby uplinków między przełącznikami Leaf (np. 4 × 100G na Leaf-1..4 oraz 2 × 100G na Leaf-5) bez analizy pojemności. Asymetria uplinków zaburza rozkład ECMP, a wpięcie serwera bezpośrednio do portu Spine łamie abstrakcję Clos i marnuje cenny radix fabryku.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Włączając nowy Spine do działającego fabryku, podnieś fizyczne łącza oraz sesje BGP/OSPF najpierw w stanie `shutdown` lub z filtrem `route-map`, potwierdź stan `Established` i spójne MTU ze wszystkimi Leaf, a następnie odblokuj rozgłaszanie ECMP stopniowo, aby przywrócenie `route-map` błyskawicznie zdrenowało nowy Spine w kilka sekund.'
        }
      ],
      cliTitles: [
        'Audyt haszowania ECMP i sprzętowego równoważenia w Spine-Leaf (Simulated evidence)',
        'Weryfikacja BGP ECMP oraz symetrii łączy do Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` potwierdza aktywne haszowanie 5-tuple (`source-destination` IP + port L4), `show bgp ipv4 unicast 10.30.10.0/24` wyświetla multipath ECMP przez wszystkie 4 Spine, a `show interface Ethernet1/49-52 counters brief` pokazuje zrównoważony ruch na uplinkach.',
      comparisonTable: {
        title: 'Zestawienie radixu Spine i skali fabryku (Nexus 9000)',
        headers: ['Klasa platformy Spine', 'Radix Spine', 'Maks. Leaf (1 link/Spine)', 'Maks. par vPC Leaf', 'Typowe zastosowanie podu'],
        rows: [
          ['32-port 100G/400G (9332C/9332D)', '32 porty', '32 Leaf', '16 par szaf', 'Małe i średnie korporacyjne DC'],
          ['64-port 100G (9364C)', '64 porty', '64 Leaf', '32 pary szaf', 'Średnie i duże korporacyjne DC'],
          ['Modularny Spine Nexus 9504/9508', '144–288+ portów', '144+ Leaf', '72+ pary szaf', 'Duże / wielorzędowe kampusowe DC'],
          ['2-Tier + Super-Spine (3-Stage Folded)', 'Multi-Pod', '256–1000+ Leaf', '128+ par szaf', 'Chmurowe / wielohalowe korporacyjne DC']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jedno łącze do Spine osiąga 85% TX, podczas gdy pozostałe 3 łącza przenoszą <10% ruchu mimo setek aktywnych VM',
          causes: [
            'Włączono jedynie haszowanie L3 IP (`source-destination` bez portów L4), co zbija cały ruch między parą serwerów storage/app na jeden Spine.',
            'Polaryzacja ECMP między warstwami Spine i Leaf przez identyczne algorytmy haszujące bez rotacji per warstwa.'
          ],
          resolution: [
            'Sprawdź `show ip load-sharing` i włącz `ip load-sharing address source-destination port source-destination`.',
            'Aktywuj resilient hashing lub odrębne wartości hash-offset / rotate na Spine vs Leaf oraz upewnij się, że ruch VXLAN/GRE zachowuje entropię zewnętrznego portu źródłowego UDP.'
          ]
        },
        {
          symptom: 'Dodanie 17. pary szaf kończy się niepowodzeniem z powodu braku wolnych portów na istniejących 32-portowych Spine',
          causes: [
            'Architekt zwymiarował 32-portowe Spine bez rezerwy portów dla Border Leaf, Services Leaf lub przyszłej rozbudowy.',
            'Podwójne okablowanie Leaf-do-Spine (2 × 100G na każdy Spine) zmniejszyło o połowę maksymalną liczbę Leaf z 32 do 16.'
          ],
          resolution: [
            'Rozważ rozbicie portów 400G na Spine na 4 × 100G (QSFP-DD na 4×QSFP28), jeśli optyka i platforma na to pozwalają.',
            'Przy stałym wzroście ponad radix Spine zaplanuj etapową wymianę na 64-portowe Spine albo wdrożenie Super-Spine / Multi-Pod L3.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego w standardowym fabriku Spine-Leaf Clos przełączniki Leaf z różnych szaf nigdy nie łączą się bezpośrednio ze sobą?',
          a: 'B1-B2: Łączenie wyłącznie przez Spine gwarantuje przewidywalną trasę i brak pętli. Szczegóły Senior: Bezpośrednie łącza między Leaf różnych szaf niszczą deterministyczną liczbę skoków Clos, wprowadzają nieoptymalny tranzyt przez układy ASIC warstwy dostępowej i przywracają ryzyko STP lub złożonych pętli routingu.',
          difficulty: 'Foundation'
        },
        {
          q: 'Co wyznacza maksymalną liczbę szaf serwerowych obsługiwanych przez 2-warstwowy pod Spine-Leaf?',
          a: 'B1-B2: Liczba portów w pojedynczym przełączniku Spine stanowi twardy limit liczby podłączanych przełączników Leaf. Szczegóły Senior: Ponieważ każdy Leaf musi łączyć się z każdym Spine, 32-portowy Spine obsłuży do 32 pojedynczo połączonych Leaf (16 par vPC) minus porty zarezerwowane na Border Leaf lub usługi. Przekroczenie tego radixu wymaga gęstszych Spine, breakoutów 400G lub Super-Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym jest polaryzacja ECMP i jak NX-OS jej zapobiega w fabriku Leaf-Spine?',
          a: 'B1-B2: Polaryzacja występuje wtedy, gdy dwie warstwy przełączników podejmują identyczną decyzję haszującą, zbijając ruch na jedno łącze zamiast go rozpraszać. Szczegóły Senior: Jeśli Leaf i Spine korzystają z tych samych pól wejściowych i identycznego seeda/wielomianu, przepływy wybrane dla Spine-1 znowu skupią się w tych samych koszykach przy wyborze downlinku. NX-OS przeciwdziała temu unikalnym hash-seed/rotate per węzeł oraz resilient 5-tuple hashingiem.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak przeskalować fabryk Spine-Leaf, gdy ruch East-West podwaja się bez dokładania nowych szaf serwerowych?',
          a: 'B1-B2: Dołóż kolejne przełączniki Spine i poprowadź po jednym łączu z każdego istniejącego Leaf do nowych Spine. Szczegóły Senior: Jeśli przełączniki Leaf mają wolne porty uplink (np. rozbudowa z 2 do 4 lub 6 Spine na 6-uplinkowym Nexus 9300), dołożenie Spine liniowo zwiększa pasmo bisekcyjne bez przekablowania serwerów — dochodzą jedynie nowe interfejsy P2P L3 i ścieżki BGP ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obliczanie radixu Clos i pasma bezblokadowego',
        objectives: [
          'Obliczyć maksymalną liczbę Leaf z radixu portów Spine oraz docelowego oversubscription',
          'Zweryfikować konfigurację 5-tuple ECMP oraz instalację wielu ścieżek w RIB NX-OS'
        ],
        steps: [
          'Mając Leaf Nexus 93180YC-FX3 (48 × 25G serwerowych + 6 × 100G uplinków) oraz 4 × 32-portowe 100G Spine, oblicz maksymalną liczbę Leaf, maksymalną liczbę portów 25G i współczynnik oversubscription.',
          'Powtórz obliczenia przy rezerwacji 4 portów na każdym Spine dla 2 Border Leaf.',
          'Zapisz dokładne polecenia NX-OS potwierdzające haszowanie 5-tuple ECMP oraz liczniki pakietów na uplinkach.'
        ]
      }
    }
  );

  // =========================================================================
  // 4. nx5d2a-arch-ew-vs-ns-traffic
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-ew-vs-ns-traffic',
    {
      title: 'Інженерія трафіку East-West і North-South та розміщення Border Leaf',
      designBrief:
        'Розділіть потоки East-West (VM, сховища, ERP, бекапи) і North-South (WAN, фаєрволи, Інтернет) за допомогою виділених Border Leaf, уникаючи тромбону через Spine та асиметричних дропів фаєрволів.',
      overview:
        'Корпоративні ЦОД обслуговують два структурно протилежні профілі трафіку: високообʼємні потоки **East-West** усередині ЦОД (VM vMotion, розподілені сховища iSCSI/NFS, запити ERP до БД, потоки резервного копіювання) та керовані політиками безпеки потоки **North-South** на вихід до кампусу, WAN/SD-WAN чи DMZ. Змішування обох потоків або підключення маршрутизаторів WAN/фаєрволів напряму до Spine призводить до **виснаження буферів, асиметричних обривів сесій і витрати портів Spine**. Виділені **Border Leaf** ізолюють зовнішній піринг та інспекцію від чистого транзиту Spine.',
      keyConcepts: [
        {
          term: 'Характеристики навантаження East-West',
          detail: 'East-West домінує в сумарному трафіку ЦОД: реплікація гіперконвергентних сховищ, живі міграції VM, синхронізація баз даних ERP і нічні потоки бекапу створюють тривалі високошвидкісні сплески між Compute Leaf із високою чутливістю до затримок.'
        },
        {
          term: 'North-South і виділення Border Leaf',
          detail: 'Трафік North-South входить і виходить через WAN-маршрутизатори, SD-WAN або периметрові фаєрволи. Підключення зовнішніх пристроїв до виділених **Border Leaf** (замість Spine) залишає Spine ультрачистими транзитними L3-комутаторами без складних VRF, NAT і PBR-політик.'
        },
        {
          term: 'Запобігання петлям через фаєрвол і конкуренції бекапу',
          detail: 'Пропуск East-West трафіку сховищ або бекапів крізь периметровий фаєрвол North-South перевантажує рушії інспекції й утворює шлях-тромбон. Аналогічно, ізоляція важких потоків резервного копіювання в окремі VLAN/VRF або черги QoS захищає низьколатентний трафік ERP і сховищ.'
        }
      ],
      architectureDetails: [
        {
          title: 'Виділений Border Leaf проти згорнутого Border-Spine',
          detail: 'Малі фабрики (<6 стійок) інколи підключають фаєрволи прямо до Spine («Border-Spine») заради економії двох 1RU комутаторів, жертвуючи радиксом Spine і змішуючи L3 underlay зі зовнішнім BGP/OSPF. Середні та великі ЦОД розгортають виділену **vPC-пару Border Leaf**, підключену до всіх Spine нарівні з іншими Leaf.'
        },
        {
          title: 'Симетрія stateful-фаєрволів на парі Border Leaf',
          detail: 'Підключаючи кластер Active/Standby або Active/Active NGFW до двох Border Leaf, використовуйте vPC port-channel для транзитних L2 VLAN або окремі L3-лінки BGP/OSPF з узгодженим Local-Preference/MED, щоб прямий і зворотний пакети не потрапляли на різні ноди фаєрвола асинхронно.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не направляйте високошвидкісну реплікацію iSCSI/NFS чи бекапу через ті самі зовнішні лінки фаєрвола, що обслуговують вихід North-South в Інтернет/WAN, і не анонсуйте маршрут за замовчуванням (`0.0.0.0/0`) із неготового Border Leaf до повної перевірки правил безпеки й зворотних маршрутів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Під час перемикання на Border Leaf піднімайте BGP/OSPF піринги до WAN із фільтрами `route-map` у мʼякому режимі, перевірте симетричний traceroute на тестовому префіксі `/24` і тримайте старі WAN-аплінки ядра активними з гіршим AS-Path/OSPF cost для миттєвого відкату однією метрикою.'
        }
      ],
      cliTitles: [
        'Налаштування VRF на Border Leaf та зовнішнього BGP-пірингу North-South (Simulated evidence)',
        'Перевірка QoS та ізоляції трафіку сховищ/бекапів East-West (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf PROD_ERP ipv4 unicast summary` показує `Established` піринг із краєм WAN/Firewall (`172.16.254.2`), `show ip route vrf PROD_ERP 0.0.0.0/0` підтверджує детермінований вихід North-South, а `show queuing interface Ethernet1/49` фіксує нуль скидів (tail drops) у пріоритетній черзі ERP під час сплесків бекапу.',
      comparisonTable: {
        title: 'Інженерія трафіку East-West проти North-South у ЦОД',
        headers: ['Характеристика', 'Трафік East-West', 'Трафік North-South'],
        rows: [
          ['Типові кінцеві точки', 'VM-to-VM, ERP App-to-DB, Storage, Backup', 'Користувачі кампусу/WAN, Інтернет, DMZ, Cloud Edge'],
          ['Частка смуги ЦОД', '70%–85% від загальних Gbps фабрики', '15%–30% від загальних Gbps фабрики'],
          ['Точка приєднання', 'Compute Leaf + Storage Leaf через Spine', 'Виділені Border Leaf -> Firewall / WAN CE'],
          ['Інспекція та політика', 'Мікросегментація / ACL; без петлі через NGFW', 'Stateful NGFW, IPS, NAT, шейпінг WAN QoS'],
          ['Головний ризик вузького місця', 'Oversubscription аплінків Leaf і мікросплески', 'Пропускна здатність фаєрвола та асиметрія маршрутів']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесії ERP періодично рвуться за таймаутом після перенесення шлюзу North-South на подвійні Border Leaf',
          causes: [
            'Асиметрична маршрутизація: вихідний пакет іде через Border-Leaf-1 -> FW-Active, а зворотний заходить через Border-Leaf-2 через нерівні налаштування ECMP/BGP.',
            'Не ввімкнено vPC `peer-gateway` або є розбіжність HSRP/VRRP на внутрішньому інтерфейсі фаєрвола.'
          ],
          resolution: [
            'Виконайте `show bgp vrf PROD_ERP ipv4 unicast` на обох Border Leaf і вирівняйте Local-Preference/MED для однозначного активного шляху.',
            'Перевірте таблицю сесій фаєрвола і впевніться, що `peer-gateway` активовано в домені vPC на Border Leaf.'
          ]
        },
        {
          symptom: 'Затримки бази даних ERP різко зростають щоночі о 23:00, хоча утилізація WAN North-South менша за 20%',
          causes: [
            'Нічні агенти бекапу East-West насичують спільні 25G NIC хостів та 100G аплінки Leaf, заповнюючи спільні буфери комутатора.',
            'Трафік бекапу не відокремлений чергами QoS або лімітами пропускної здатності від VLAN ERP/сховищ.'
          ],
          resolution: [
            'Перевірте `show queuing interface` та `show interface counters brief` о 23:00 для виявлення перевантажених аплінків.',
            'Винесіть бекап в окремий VLAN/VRF із нижчим пріоритетом QoS або обмеженням швидкості завдань і рознесіть графік реплікації з пакетними вікнами ERP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'У чому різниця між трафіком East-West та North-South у дата-центрі?',
          a: 'B1-B2: East-West залишається всередині дата-центру між серверами й сховищами, тоді як North-South виходить назовні до користувачів або в Інтернет. Деталі Senior: У сучасних віртуалізованих ЦОД 70–85% усього обсягу бітів припадає на East-West (vMotion, синхронізація БД, iSCSI/NFS, бекапи). Фабрики Clos оптимізують смугу East-West через Spine, а інспекцію North-South і стики з WAN ізолюють на Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому архітектори підключають WAN-маршрутизатори та фаєрволи до виділених Border Leaf, а не до комутаторів Spine?',
          a: 'B1-B2: Збереження Spine виключно для швидкого пересилання між Leaf робить ядро простим, однорідним і масштабованим. Деталі Senior: Spine зазвичай працюють без NAT, зовнішніх BGP-пірингів, складного витоку VRF чи інтерфейсів stateful-фаєрвола, щоб високощільні порти 100G/400G залишалися стандартизованими. Border Leaf виносять зовнішню маршрутизацію, політики безпеки та складний траблшутинг за межі транзитної площини Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як трафік бекапу East-West здатен погіршити роботу бази даних ERP, навіть коли CPU та канали WAN виглядають вільними?',
          a: 'B1-B2: Потужні потоки резервного копіювання забивають черги аплінків Leaf і викликають втрати дрібних пакетів ERP через мікросплески. Деталі Senior: Навіть за 40% середньої утилізації за 5-хвилинним SNMP, багатогігабітні TCP-сплески бекапу вичерпують спільний пакетний буфер ASIC на аплінках 100G, підвищуючи tail-latency і запускаючи повторні передачі TCP для транзакцій ERP без QoS-ізоляції.',
          difficulty: 'Senior'
        },
        {
          q: 'Що спричиняє асиметричні скиди пакетів на фаєрволі між двома Border Leaf і як цьому запобігти в архітектурі?',
          a: 'B1-B2: Вихідний пакет проходить крізь один Leaf і фаєрвол, а відповідь повертається крізь другий Leaf, де немає стану цієї сесії. Деталі Senior: Коли два незалежні Border Leaf анонсують однакові префікси ЦОД до зовнішнього маршрутизатора або кластера active/standby NGFW, ECMP може розщеплювати прямий і зворотний потоки. Це усувають через vPC port-channel до кластера, детермінований BGP Local-Pref/MED або виділені L3-транзити на активний вузол.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Розміщення Border Leaf та ізоляція потоків East-West',
        objectives: [
          'Спроєктувати підключення HA NGFW і двох SD-WAN маршрутизаторів через виділені Border Leaf',
          'Відокремити нічну реплікацію бекапу East-West від шляхів ERP/сховищ без петлі через Spine'
        ],
        steps: [
          'Накресліть 6-Leaf, 2-Spine фабрику (4 Compute/Storage Leaf + 2 Border Leaf) і прокладіть шлях ERP-to-DB проти шляху користувача філії до ERP.',
          'Поясніть, чому пряме підключення NGFW до Spine-1 і Spine-2 витрачає дорогий радикс Spine та ускладнює роботу VRF.',
          'Визначте межі QoS і VLAN так, щоб сплеск бекапу на 40 Gbps не викликав втрат пріоритетних пакетів ERP або iSCSI.'
        ]
      }
    },
    {
      title: 'Inżynieria ruchu East-West vs North-South oraz rozmieszczenie Border Leaf',
      designBrief:
        'Odseparuj przepływy East-West (VM, storage, ERP, backup) od North-South (WAN, firewalle, Internet) z użyciem dedykowanych Border Leaf, unikając zawracania przez Spine i asymetrycznych zrzutów sesji na firewallu.',
      overview:
        'Korporacyjne centra danych obsługują dwa strukturalnie przeciwstawne wzorce ruchu: wysokoprzepustowy ruch **East-West** wewnątrz DC (VM vMotion, rozproszone macierze iSCSI/NFS, zapytania ERP do baz danych, strumienie backupu) oraz kontrolowany politykami ruch **North-South** wychodzący do kampusu, WAN/SD-WAN i strefy DMZ. Łączenie obu profili lub podłączanie routerów WAN/firewalli wprost do Spine prowadzi do **przepełnienia buforów, asymetrycznych zrzutów firewalli i marnowania portów Spine**. Dedykowane **Border Leaf** odizolowują peering zewnętrzny i inspekcję od czystego tranzytu Spine.',
      keyConcepts: [
        {
          term: 'Charakterystyka obciążeń East-West',
          detail: 'East-West dominuje w całkowitym wolumenie Gbps serwerowni: replikacja pamięci hiperkonwergentnej, migracje na żywo VM, synchronizacja baz danych ERP i nocne okna backupowe generują długotrwałe skoki pasma między Compute Leaf o wysokiej wrażliwości na opóźnienia.'
        },
        {
          term: 'North-South i separacja Border Leaf',
          detail: 'Ruch North-South wchodzi i wychodzi przez routery WAN, bramy SD-WAN lub firewalle brzegowe. Wpinanie urządzeń zewnętrznych do dedykowanych **Border Leaf** (zamiast do Spine) utrzymuje warstwę Spine jako czyste, szybkie przełączniki tranzytowe L3 bez złożonych VRF, NAT i polityk PBR.'
        },
        {
          term: 'Unikanie zawracania na firewallu i kolizji backupu',
          detail: 'Kierowanie ruchu East-West storage lub backupu przez brzegowy firewall North-South wysyca silniki inspekcji i tworzy zbędne pętle ruchu. Podobnie wydzielenie intensywnego ruchu backupowego do osobnych VLAN/VRF lub kolejek QoS chroni niskoopóźnieniowe transakcje ERP i I/O macierzy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dedykowany Border Leaf vs zwinięty Border-Spine',
          detail: 'Małe fabriki (<6 szaf) czasem podpinają firewalle bezpośrednio do Spine („Border-Spine”), oszczędzając dwa przełączniki 1RU kosztem radixu Spine i mieszania L3 underlay z zewnętrznym BGP/OSPF. Średnie i duże DC wdrażają dedykowaną **parę vPC Border Leaf** podpiętą do wszystkich Spine tak samo jak pozostałe Leaf.'
        },
        {
          title: 'Symetria firewalli stanowych na parze Border Leaf',
          detail: 'Przyłączając klaster NGFW Active/Standby lub Active/Active do dwóch Border Leaf, użyj port-channeli vPC dla tranzytowych VLAN L2 lub wydzielonych łączy trasowanych BGP/OSPF ze spójnym Local-Preference/MED, aby pakiety wychodzące i powrotne nie trafiały asynchronicznie w różne węzły firewalla.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie kieruj wysokoprzepustowej replikacji iSCSI/NFS ani backupów przez te same zewnętrzne łącza firewalla, które obsługują ruch North-South do Internetu/WAN, ani nie rozgłaszaj trasy domyślnej (`0.0.0.0/0`) z niezweryfikowanego Border Leaf przed pełnym testem reguł bezpieczeństwa i ścieżek powrotnych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Podczas przełączenia na Border Leaf uruchom sesje BGP/OSPF do routerów WAN z filtrami `route-map` w trybie miękkim, zweryfikuj symetryczny traceroute na testowym prefiksie `/24` i utrzymuj stare uplinki WAN rdzenia aktywne z gorszą metryką AS-Path/OSPF dla natychmiastowego wycofania jedną zmianą kosztu.'
        }
      ],
      cliTitles: [
        'Konfiguracja VRF na Border Leaf i zewnętrznego peeringu BGP North-South (Simulated evidence)',
        'Kontrola QoS i separacji ruchu storage/backup East-West (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf PROD_ERP ipv4 unicast summary` pokazuje sesję `Established` z brzegiem WAN/Firewall (`172.16.254.2`), `show ip route vrf PROD_ERP 0.0.0.0/0` potwierdza deterministyczne wyjście North-South, a `show queuing interface Ethernet1/49` wykazuje zero odrzuceń (tail drops) w kolejce ERP podczas szczytów backupowych.',
      comparisonTable: {
        title: 'Inżynieria ruchu East-West vs North-South w centrum danych',
        headers: ['Cecha', 'Ruch East-West', 'Ruch North-South'],
        rows: [
          ['Typowe punkty końcowe', 'VM-to-VM, ERP App-to-DB, Storage, Backup', 'Użytkownicy kampusu/WAN, Internet, DMZ, Cloud Edge'],
          ['Udział w pasmie DC', '70%–85% całkowitych Gbps fabryku', '15%–30% całkowitych Gbps fabryku'],
          ['Punkt przyłączenia', 'Compute Leaf + Storage Leaf przez Spine', 'Dedykowane Border Leaf -> Firewall / WAN CE'],
          ['Inspekcja i polityki', 'Mikrosegmentacja / ACL; unikać NGFW hairpin', 'Stanowy NGFW, IPS, NAT, kształtowanie WAN QoS'],
          ['Główne ryzyko wąskiego gardła', 'Oversubscription uplinków Leaf i mikropiki', 'Wydajność firewalla i zrzuty z asymetrii tras']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesje aplikacji ERP zrywają się z powodu timeoutów po migracji bramy North-South na podwójne Border Leaf',
          causes: [
            'Routing asymetryczny: pakiet wychodzący idzie przez Border-Leaf-1 -> FW-Active, a powrotny wraca przez Border-Leaf-2 przez nierówne preferencje ECMP/BGP.',
            'Brak vPC `peer-gateway` albo niezgodność HSRP/VRRP na wewnętrznym interfejsie firewalla.'
          ],
          resolution: [
            'Uruchom `show bgp vrf PROD_ERP ipv4 unicast` na obu Border Leaf i wyrównaj Local-Preference/MED dla jednoznacznej ścieżki aktywnej.',
            'Zweryfikuj tablicę sesji firewalla oraz upewnij się, że w domenie vPC na Border Leaf włączono `peer-gateway`.'
          ]
        },
        {
          symptom: 'Opóźnienia bazy danych ERP gwałtownie rosną każdej nocy o 23:00 przy wykorzystaniu łączy WAN poniżej 20%',
          causes: [
            'Nocni agenci backupowi East-West wysycają współdzielone karty 25G serwerów oraz uplinki 100G Leaf, zapełniając współdzielone bufory przełącznika.',
            'Ruch backupowy nie ma separacji kolejek QoS ani limitów pasma względem VLAN-ów ERP/storage.'
          ],
          resolution: [
            'Sprawdź `show queuing interface` i `show interface counters brief` o 23:00, aby wskazać przeciążone uplinki.',
            'Przenieś ruch backupowy do dedykowanego VLAN/VRF z niższym priorytetem QoS lub limitowaniem zadań oraz rozsuń harmonogram replikacji poza okna wsadowe ERP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Czym różni się ruch East-West od ruchu North-South w centrum danych?',
          a: 'B1-B2: Ruch East-West pozostaje wewnątrz centrum danych między serwerami i macierzami, natomiast North-South wchodzi lub wychodzi do użytkowników czy Internetu. Szczegóły Senior: We współczesnych zwirtualizowanych serwerowniach 70–85% wszystkich bitów płynie East-West (vMotion, synchronizacja baz, iSCSI/NFS, backupy). Fabriki Clos optymalizują pasmo East-West przez Spine, zamykając inspekcję North-South i styki WAN na Border Leaf.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego architekci podłączają routery WAN i firewalle do dedykowanych Border Leaf zamiast bezpośrednio do Spine?',
          a: 'B1-B2: Utrzymanie Spine wyłącznie do szybkiego przełączania między Leaf sprawia, że rdzeń pozostaje prosty, jednolity i skalowalny. Szczegóły Senior: Przełączniki Spine działają zwykle bez NAT, zewnętrznych sesji BGP, złożonego wycieku VRF czy interfejsów firewalla stanowego, zachowując standardowe porty 100G/400G. Border Leaf izolują zewnętrzny routing, polityki bezpieczeństwa i złożoną diagnostykę od warstwy tranzytowej Spine.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak ruch backupowy East-West potrafi pogorszyć wydajność bazy ERP mimo niskiego obciążenia CPU i łączy WAN?',
          a: 'B1-B2: Ciężkie strumienie backupu zapełniają kolejki na uplinkach Leaf i powodują zrzuty mniejszych pakietów ERP podczas krótkich skoków ruchu. Szczegóły Senior: Nawet przy 40% średniego obciążenia z 5-minutowego SNMP wielogigabitowe skoki TCP z backupu wyczerpują współdzielony bufor pakietów ASIC na łączach 100G, podnosząc opóźnienia ogonowe i wywołując retransmisje TCP dla transakcji ERP pozbawionych separacji QoS.',
          difficulty: 'Senior'
        },
        {
          q: 'Co powoduje asymetryczne zrzuty na firewallu między dwoma Border Leaf i jak przed tym projektować sieć?',
          a: 'B1-B2: Pakiet wychodzący przechodzi przez jeden Leaf i firewall, a odpowiedź wraca przez drugi Leaf, który nie posiada stanu sesji. Szczegóły Senior: Gdy dwa niezależne Border Leaf rozgłaszają te same prefiksy DC do zewnętrznego routera lub klastra active/standby NGFW, ECMP może rozdzielić ruch tam i z powrotem. Zapobiegają temu port-channele vPC do firewalla, deterministyczne BGP Local-Pref/MED albo dedykowane tranzyty L3 do aktywnego węzła.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Rozmieszczenie Border Leaf i separacja przepływów East-West',
        objectives: [
          'Zaprojektować podłączenie klastra HA NGFW i dwóch routerów SD-WAN przez dedykowane Border Leaf',
          'Odizolować nocną replikację backupu East-West od ścieżek ERP/storage bez zawracania przez Spine'
        ],
        steps: [
          'Rozrysuj fabryk z 6 Leaf i 2 Spine (4 Compute/Storage Leaf + 2 Border Leaf) i prześledź ścieżkę ERP-to-DB vs ruch użytkownika oddziału do ERP.',
          'Wyjaśnij, dlaczego wpięcie NGFW wprost w Spine-1 i Spine-2 marnuje cenny radix Spine i komplikuje konfigurację VRF.',
          'Określ granice QoS i VLAN tak, aby skok backupu rzędu 40 Gbps nie powodował odrzuceń priorytetowych pakietów ERP ani iSCSI.'
        ]
      }
    }
  );

  // =========================================================================
  // 5. nx5d2a-arch-oversubscription-math
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-oversubscription-math',
    {
      title: 'Oversubscription та інженерія пропускної здатності: розрахунки, N+1 і ліміти одного потоку',
      designBrief:
        'Виконуйте точні розрахунки oversubscription між Leaf і Spine у штатному режимі, при відмові N-1 і під час обслуговування, враховуючи накладні витрати інкапсуляції, мікросплески й обмеження хешування одного потоку ECMP/LACP.',
      overview:
        'Інженерія ємності у фабриці Nexus 9000 Clos спирається на точну арифметику, а не рекламні швидкості портів. Розглянемо типовий ToR Leaf із **48 серверами по 25 Gbps** (**1 200 Gbps** сумарного доступу), підключений до 4 Spine через **4 × 100 Gbps** аплінки (**400 Gbps** сумарних аплінків): у штатному режимі oversubscription становить **3:1**. Щойно один аплінк чи один Spine виходить із ладу — або дренується для оновлення NX-OS — доступна смуга аплінків падає до **300 Gbps**, підвищуючи oversubscription до **4:1**. Principal-інженери також розмежовують теоретичну лінійну швидкість і реальний TCP goodput та враховують обмеження **5-tuple хешування одного потоку**.',
      keyConcepts: [
        {
          term: 'Практична математика Leaf Oversubscription (Штатний режим проти N-1)',
          detail: 'Доступ серверів = `48 × 25 Gbps = 1 200 Gbps`. Штатні аплінки = `4 × 100 Gbps = 400 Gbps`, що дає `1 200 / 400 = 3:1` oversubscription. При втраті 1 Spine або 1 аплінка (`3 × 100 Gbps = 300 Gbps`) коефіцієнт зростає до `1 200 / 300 = 4:1`. За наявності лише 2 Spine (`2 × 100G = 200G`, `6:1` у нормі) втрата 1 Spine залишає `100G` (деградація `12:1`!).'
        },
        {
          term: 'Планування ємності N+1 та режиму обслуговування',
          detail: 'Відмовостійка фабрика має витримувати SLA під час **обслуговування N+1**, а не лише в ідеальному стані. Коли ви дренуєте 1 із 4 Spine через `system mode maintenance` у робочий час, фабрика тимчасово працює в `N-1` (`300 Gbps`, 4:1). Додаткова раптова відмова оптики на другому Spine знижує смугу до `200 Gbps` (6:1).'
        },
        {
          term: 'Теоретична швидкість лінії проти корисного goodput і межа одного потоку',
          detail: 'Ethernet-лінк 100 Gbps ніколи не передає 100 Gbps корисних даних додатка: накладні витрати L1/L2 (preamble, SFD, IFG, FCS, VLAN) залишають ~94–97% чистого L2/L3 трафіку, а заголовок VXLAN (50–54 байти) зменшує goodput ще більше. Критично важливо: ECMP і LACP хешують за **5-tuple потоком**, тож одна TCP-сесія бекапу або vMotion не перевищить **100 Gbps** (або **25 Gbps** на NIC сервера) попри сумарні `400 Gbps`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Реальний попит хостів проти пікової швидкості портів',
          detail: 'Сервери з двома 25G NIC у режимі `active/standby` чи LACP `active/active` рідко навантажують усі 48 × 25G портів на 100% одночасно — за винятком перебудови сховищ, масової евакуації кластера чи синхронних бекапів. Інженерні норми зазвичай утримують штатний oversubscription у межах **2:1–3:1** для обчислювальних стійок і **1:1–1.5:1** для стійок сховищ/AI.'
        },
        {
          title: 'Мікросплески проти 5-хвилинних середніх значень SNMP',
          detail: 'Опитування SNMP кожні 300 секунд приховує субсекундні затори: аплінк із «35% середньої утилізації» може зазнавати 100% насичення протягом 10 мілісекунд під час сплесків знімків VM, переповнюючи спільні буфери Cloud Scale і породжуючи egress tail drops.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не проєктуйте 2-Spine фабрику (наприклад, 2 × 100G аплінки на Leaf = 6:1 у нормі) під чутливі до затримок сховища або ERP без перевірки, чи викличе відмова одного Spine (`12:1` у залишку) скидання черг у денний пік. Завжди закладайте щонайменше **4 аплінки (або 4 Spine)** там, де обслуговування N-1 мусить зберігати <= 4:1.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перед переведенням Spine в режим обслуговування (`system mode maintenance`) перевірте, що 1-хвилинний пік TX/RX на решті Spine нижчий за 60% (запас під `300 Gbps`). Якщо після дренажу зʼявляються tail drops або скарги на затримку, виконайте `no system mode maintenance` для негайного відновлення 4-шляхового ECMP.'
        }
      ],
      cliTitles: [
        'Аудит утилізації аплінків Leaf та скидів буфера (Simulated evidence)',
        'Перевірка запасу N+1 перед плановим дренажем Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49-52` підтверджує 4 активні `100G` аплінки зі збалансованим навантаженням (~30 Gbps кожен, 120 Gbps сумарно), `show queuing interface` звітує нуль tail drops, а перехід у `system mode maintenance` чисто переводить потоки на 3 інші Spine (oversubscription 3:1 -> 4:1 у межах порогу).',
      comparisonTable: {
        title: 'Розрахована матриця ємності: 48 × 25G серверів (1 200 Gbps доступу) на Leaf',
        headers: ['Стан фабрики', 'Активні аплінки', 'Смуга аплінків', 'Oversubscription', 'Оцінка операційного ризику'],
        rows: [
          ['Штатний режим (4 Spine)', '4 × 100G', '400 Gbps', '3:1', 'Здоровий корпоративний цільовий рівень'],
          ['Відмова N-1 / Обслуговування (4 Spine)', '3 × 100G', '300 Gbps', '4:1', 'Безпечне вікно обслуговування із запасом'],
          ['Подвійна відмова N-2 (4 Spine)', '2 × 100G', '200 Gbps', '6:1', 'Ризик заторів під час пікового бекапу/vMotion'],
          ['Штатний режим (лише 2 Spine)', '2 × 100G', '200 Gbps', '6:1', 'Щільно для важких сховищ; ризиковий N-1'],
          ['Відмова N-1 (лише 2 Spine)', '1 × 100G', '100 Gbps', '12:1', 'Високий ризик tail-drop і вичерпання буфера']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Один 100G аплінк завантажений на 95%+, тоді як інші 3 × 100G аплінки мають 15% під час реплікації сховищ',
          causes: [
            'Реплікація використовує єдину тривалу TCP-сесію (1 × 5-tuple), яку ECMP жорстко привʼязує до одного фізичного 100G лінка.',
            'Масив сховищ або хост використовує одну пару IP/портів iSCSI замість багатошляхового MPIO.'
          ],
          resolution: [
            'Перевірте розподіл потоків через `show system internal forwarding` або телеметрію NetFlow, щоб підтвердити домінування одного elephant-потоку.',
            'Увімкніть багатопотокову реплікацію, iSCSI MPIO через кілька IP ініціатора/цілі або багатосесійний SMB/NFS v4.1 для розподілу ECMP по всіх 4 Spine.'
          ]
        },
        {
          symptom: 'Власники додатків фіксують втрати пакетів у стійці 3:1, хоча графіки SNMP показують лише 45% утилізації аплінка',
          causes: [
            '5-хвилинні середні значення SNMP маскують субсекундні 100G мікросплески під час синхронізованих знімків VM або BUM-пакетів.',
            'Динамічний поріг буфера вичерпано на перевантаженому вихідному порту.'
          ],
          resolution: [
            'Перевірте `show queuing interface` та `show interface counters errors` на реальні вихідні відкидання (tail drops).',
            'Увімкніть моніторинг мікросплесків (`hardware profile buffer-monitor`), налаштуйте ваги черг QoS або розширте аплінки з 4 × 100G до 6 × 100G (2:1) чи 400G.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Який коефіцієнт oversubscription має Leaf із 48 серверними портами 25G та 4 аплінками 100G?',
          a: 'B1-B2: У штатному режимі це 3:1, оскільки 1 200 Gbps серверного доступу ділять 400 Gbps аплінків. Деталі Senior: Добуток 48 × 25 Gbps дає 1 200 Gbps сумарного доступу проти 4 × 100 Gbps = 400 Gbps аплінків (`1200 / 400 = 3:1`). Якщо один аплінк або Spine відмовляє, залишкова смуга падає до 300 Gbps, змінюючи коефіцієнт на 4:1 (`1200 / 300`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому передача даних одного додатка не може досягти 400 Gbps через пучок 4 × 100G ECMP?',
          a: 'B1-B2: Комутатори тримають усі пакети однієї розмови на одному фізичному лінку, щоб уникнути порушення порядку пакетів. Деталі Senior: І LACP, і L3 ECMP обчислюють детермінований 5-tuple хеш (Src IP, Dst IP, Protocol, Src Port, Dst Port). Один TCP-потік завжди потрапляє на єдиний 100G лінк (або обмежується 25G NIC сервера). Для сумарної смуги потрібні кілька паралельних потоків із різними IP або L4-портами.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чим моделювання режиму обслуговування N+1 відрізняється від розрахунку штатного oversubscription?',
          a: 'B1-B2: Потрібно рахувати пропускну здатність із одним навмисно вимкненим для патчингу Spine, а не лише коли все працює справно. Деталі Senior: У схемі з 2 Spine дренаж Spine-1 для оновлення NX-OS ріже бісекційну смугу навпіл (втрата 50%: 3:1 стає 6:1, або 6:1 стає 12:1). Схема з 4 Spine втрачає під час обслуговування лише 25% (3:1 переходить у 4:1), зберігаючи запас проти мікросплесків і другого збою.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому 5-хвилинні графіки SNMP на рівні 40% не спростовують заторів на аплінках Nexus 9300?',
          a: 'B1-B2: Короткі мілісекундні сплески здатні повністю переповнити буфери комутатора, навіть коли середній показник за 5 хвилин низький. Деталі Senior: Навантаження віртуалізації та ефект fan-in (багато 25G відправників сходять на один 100G аплінк або 25G отримувач) створюють субмілісекундні мікросплески, що переповнюють спільні буфери Cloud Scale ASIC і гублять пакети, доки 300-секундний SNMP усереднює пік. Завжди перевіряйте tail drops у `show queuing interface`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Моделювання oversubscription Leaf та запасу для обслуговування',
        objectives: [
          'Обчислити коефіцієнти oversubscription у штатному, N-1 та N-2 станах для 25G/100G Leaf Nexus',
          'Оцінити обмеження 5-tuple хешування одного потоку та накладні витрати VXLAN'
        ],
        steps: [
          'Обчисліть штатний та аварійний (втрата 1 аплінка) oversubscription для стійки з 48 × 25G серверами і 4 × 100G аплінками (3:1 -> 4:1), а потім повторіть для 6 × 100G аплінків (2:1 -> 2.4:1).',
          'Порахуйте максимальний теоретичний TCP goodput на лінках 25G та 100G до і після додавання 50-байтового заголовка VXLAN для кадрів 1500 та 9000 байтів.',
          'Поясніть, чому один TCP-потік vMotion на 40 Gbps не балансується між 4 × 100G аплінками і як це вирішує multi-NIC vMotion.'
        ]
      }
    },
    {
      title: 'Oversubscription i inżynieria pasma: obliczenia, N+1 oraz limity pojedynczego przepływu',
      designBrief:
        'Wykonuj dokładne obliczenia oversubscription między Leaf i Spine w stanie normalnym, awarii N-1 oraz podczas serwisu, uwzględniając narzut ramkowania/enkapsulacji, mikropiki oraz limity haszowania pojedynczego przepływu ECMP/LACP.',
      overview:
        'Inżynieria pojemności w fabriku Nexus 9000 Clos opiera się na ścisłej arytmetyce, a nie marketingowych prędkościach portów. Rozważmy klasyczny ToR Leaf obsługujący **48 serwerów po 25 Gbps** (**1 200 Gbps** łącznego pasma dostępowego) podpięty do 4 Spine przez **4 × 100 Gbps** uplinki (**400 Gbps** łącznych uplinków): w stanie normalnym oversubscription wynosi **3:1**. W chwili awarii jednego uplinku lub jednego Spine — albo jego zdrenowania na aktualizację NX-OS — dostępne pasmo uplinków spada do **300 Gbps**, podnosząc oversubscription do **4:1**. Inżynierowie Principal rozróżniają też teoretyczną przepływność linii od użytecznego goodputu TCP oraz uwzględniają limit **haszowania 5-tuple dla pojedynczego strumienia**.',
      keyConcepts: [
        {
          term: 'Praktyczna matematyka Leaf Oversubscription (Normalny vs N-1)',
          detail: 'Popyt serwerów = `48 × 25 Gbps = 1 200 Gbps`. Normalne uplinki = `4 × 100 Gbps = 400 Gbps`, co daje `1 200 / 400 = 3:1` oversubscription. Przy stracie 1 Spine lub 1 uplinku (`3 × 100 Gbps = 300 Gbps`) współczynnik rośnie do `1 200 / 300 = 4:1`. Przy zaledwie 2 Spine (`2 × 100G = 200G`, `6:1` normalnie) utrata 1 Spine zostawia `100G` (`12:1` w degradacji!).'
        },
        {
          term: 'Planowanie pojemności N+1 oraz okna serwisowego',
          detail: 'Odporny fabryk musi spełniać SLA również w stanie **konserwacji N+1**, a nie tylko w stanie idealnym. Odstawiając 1 z 4 Spine przez `system mode maintenance` w godzinach pracy, działasz tymczasowo w `N-1` (`300 Gbps`, 4:1). Kolejna niespodziewana awaria optyki na drugim Spine obniża pasmo do `200 Gbps` (6:1).'
        },
        {
          term: 'Teoretyczna prędkość linii vs użyteczny goodput i limit jednego przepływu',
          detail: 'Łącze Ethernet 100 Gbps nigdy nie dostarcza 100 Gbps ładunku aplikacji: narzut L1/L2 (preambuła, SFD, IFG, FCS, VLAN) zostawia ok. 94–97% pasma L2/L3, a nagłówek VXLAN (50–54 bajty) dodatkowo obniża goodput. Co kluczowe, ECMP i LACP haszują per **przepływ 5-tuple**, więc pojedyncza sesja TCP backupu lub vMotion nie przekroczy **100 Gbps** (ani **25 Gbps** na karcie serwera) mimo łącznej puli `400 Gbps`.'
        }
      ],
      architectureDetails: [
        {
          title: 'Realne zapotrzebowanie hostów vs szczytowa prędkość portów',
          detail: 'Serwery z dwiema kartami 25G w trybie `active/standby` lub LACP `active/active` rzadko wysycają wszystkie 48 × 25G porty w 100% jednocześnie — z wyjątkiem odbudowy macierzy, ewakuacji klastra czy zsynchronizowanych backupów. Standardy projektowe utrzymują zwykle **2:1–3:1** dla szaf obliczeniowych oraz **1:1–1.5:1** dla szaf storage/AI.'
        },
        {
          title: 'Mikropiki vs 5-minutowe średnie SNMP',
          detail: 'Odpytywanie SNMP co 300 sekund ukrywa subsekundowe przeciążenia: uplink wykazujący „35% średniego obciążenia” może przez 10 milisekund osiągać 100% nasycenia podczas migawek VM, przepełniając współdzielone bufory Cloud Scale i generując odrzucenia egress tail drops.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wymiaruj fabryku z 2 Spine (np. 2 × 100G uplinki na Leaf = 6:1 normalnie) dla wrażliwego storage lub ERP bez sprawdzenia, czy awaria jednego Spine (`12:1` po redukcji) wywoła zrzuty w kolejkach podczas szczytu dziennego. Zapewnij co najmniej **4 uplinki (lub 4 Spine)** wszędzie tam, gdzie serwis N-1 musi utrzymać <= 4:1.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przed przełączeniem Spine w tryb serwisowy (`system mode maintenance`) sprawdź, czy 1-minutowy szczyt TX/RX na pozostałych Spine nie przekracza 60% (zapas pod `300 Gbps`). Jeśli po zdrenowaniu pojawią się tail drops lub alerty opóźnień, wykonaj `no system mode maintenance`, przywracając natychmiast pełne 4-ścieżkowe ECMP.'
        }
      ],
      cliTitles: [
        'Audyt obciążenia uplinków Leaf oraz odrzuceń bufora (Simulated evidence)',
        'Kontrola zapasu N+1 przed planowanym drenażem Spine (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49-52` potwierdza 4 aktywne uplinki `100G` ze zrównoważonym ruchem (~30 Gbps każdy, łącznie 120 Gbps), `show queuing interface` raportuje zero tail drops, a `system mode maintenance` płynnie przenosi ruch na 3 ocalałe Spine (wzrost oversubscription z 3:1 do 4:1 w bezpiecznych granicach).',
      comparisonTable: {
        title: 'Macierz pojemności: 48 × 25G serwerów (1 200 Gbps dostępu) na Leaf',
        headers: ['Stan fabryku', 'Aktywne uplinki', 'Pasmo uplinków', 'Oversubscription', 'Ocena ryzyka operacyjnego'],
        rows: [
          ['Normalny (4 Spine)', '4 × 100G', '400 Gbps', '3:1', 'Zdrowy cel dla korporacyjnego compute'],
          ['Awaria N-1 / Serwis (4 Spine)', '3 × 100G', '300 Gbps', '4:1', 'Bezpieczne okno serwisowe z zapasem'],
          ['Podwójna awaria N-2 (4 Spine)', '2 × 100G', '200 Gbps', '6:1', 'Ryzyko zatorów w szczycie backupu/vMotion'],
          ['Normalny (tylko 2 Spine)', '2 × 100G', '200 Gbps', '6:1', 'Ciasno dla ciężkiego storage; ryzykowne N-1'],
          ['Awaria N-1 (tylko 2 Spine)', '1 × 100G', '100 Gbps', '12:1', 'Wysokie ryzyko tail-drop i wyczerpania bufora']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Jeden uplink 100G osiąga 95%+ podczas replikacji storage, podczas gdy pozostałe 3 × 100G mają 15%',
          causes: [
            'Replikacja korzysta z pojedynczej długotrwałej sesji TCP (1 × 5-tuple), którą ECMP przypina do jednego fizycznego łącza 100G.',
            'Macierz lub host używa pojedynczej pary IP/port iSCSI zamiast wielościeżkowego MPIO.'
          ],
          resolution: [
            'Sprawdź rozkład przepływów przez `show system internal forwarding` lub telemetrię NetFlow, aby potwierdzić przypięcie pojedynczego elephant flow.',
            'Włącz wielostrumieniową replikację, iSCSI MPIO przez wiele IP inicjatora/celu lub wielosesyjny SMB/NFS v4.1, aby ECMP rozłożyło ruch na wszystkie 4 Spine.'
          ]
        },
        {
          symptom: 'Właściciele aplikacji zgłaszają utratę pakietów w szafie 3:1 mimo wykresów SNMP pokazujących tylko 45% obciążenia uplinków',
          causes: [
            '5-minutowe średnie SNMP ukrywają subsekundowe mikropiki 100G wywołane zsynchronizowanymi migawkami VM lub ruchem BUM.',
            'Dynamiczny próg bufora wyczerpał się na przeciążonym porcie wyjściowym.'
          ],
          resolution: [
            'Sprawdź `show queuing interface` i `show interface counters errors` pod kątem rzeczywistych odrzuceń wyjściowych (tail drops).',
            'Włącz monitorowanie mikropików (`hardware profile buffer-monitor`), dostrój wagi kolejek QoS albo rozbuduj uplinki z 4 × 100G do 6 × 100G (2:1) lub 400G.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jaki jest współczynnik oversubscription dla przełącznika Leaf z 48 portami serwerowymi 25G i 4 uplinkami 100G?',
          a: 'B1-B2: W normalnej pracy wynosi 3:1, ponieważ 1 200 Gbps portów serwerowych dzieli 400 Gbps uplinków. Szczegóły Senior: Przemnożenie 48 × 25 Gbps daje 1 200 Gbps łącznego pasma dostępowego wobec 4 × 100 Gbps = 400 Gbps uplinków (`1200 / 400 = 3:1`). Jeśli jeden uplink lub Spine ulegnie awarii, pozostaje 300 Gbps, co zmienia proporcję na 4:1 (`1200 / 300`).',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego pojedynczy transfer aplikacji nie osiągnie 400 Gbps przez wiązkę 4 × 100G ECMP?',
          a: 'B1-B2: Ponieważ przełączniki utrzymują wszystkie pakiety jednej konwersacji na tym samym fizycznym łączu, aby uniknąć zmiany kolejności pakietów. Szczegóły Senior: Zarówno LACP, jak i L3 ECMP wyliczają deterministyczny hasz 5-tuple (Src IP, Dst IP, Protocol, Src Port, Dst Port). Pojedynczy strumień TCP trafia na jedno łącze 100G (lub 25G na karcie serwera). Wykorzystanie całego pasma wymaga wielu równoległych przepływów o różnych IP lub portach L4.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Czym różni się modelowanie stanu serwisowego N+1 od planowania oversubscription w stanie normalnym?',
          a: 'B1-B2: Musisz policzyć pasmo przy jednym Spine celowo wyłączonym do aktualizacji, a nie tylko wtedy, gdy wszystko jest sprawne. Szczegóły Senior: W układzie 2-Spine zdrenowanie Spine-1 pod aktualizację NX-OS ścina pasmo bisekcyjne o połowę (strata 50%: 3:1 skacze na 6:1, a 6:1 na 12:1). Układ 4-Spine traci podczas serwisu jedynie 25% (3:1 przechodzi w 4:1), zachowując margines na mikropiki i drugą awarię.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego 5-minutowe wykresy SNMP na poziomie 40% nie wykluczają zatorów na uplinkach Nexus 9300?',
          a: 'B1-B2: Krótkie milisekundowe skoki mogą całkowicie przepełnić bufory przełącznika, nawet gdy średnia z 5 minut wygląda nisko. Szczegóły Senior: Ruch wirtualizacji i zjawisko fan-in (wielu nadawców 25G zbiegających się na jeden uplink 100G lub odbiorcę 25G) tworzą submilisekundowe mikropiki przepełniające współdzielone bufory Cloud Scale ASIC i gubiące pakiety, zanim 300-sekundowe SNMP uśredni szczyt. Zawsze sprawdzaj tail drops w `show queuing interface`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Modelowanie oversubscription Leaf i zapasu serwisowego',
        objectives: [
          'Obliczyć współczynniki oversubscription w stanach normalnym, N-1 i N-2 dla 25G/100G Leaf Nexus',
          'Określić ograniczenia haszowania 5-tuple pojedynczego strumienia oraz narzut enkapsulacji VXLAN'
        ],
        steps: [
          'Policz oversubscription w stanie normalnym i po utracie 1 uplinku dla szafy 48 × 25G z 4 × 100G uplinkami (3:1 -> 4:1), a następnie powtórz dla 6 × 100G uplinków (2:1 -> 2.4:1).',
          'Oblicz maksymalny teoretyczny goodput TCP na łączu 25G vs 100G przed i po dodaniu 50-bajtowego nagłówka VXLAN dla ramek 1500 i 9000 bajtów.',
          'Wyjaśnij, dlaczego pojedynczy strumień TCP vMotion 40 Gbps nie rozkłada się na 4 × 100G uplinki i jak rozwiązuje to multi-NIC vMotion.'
        ]
      }
    }
  );

  // =========================================================================
  // 6. nx5d2a-arch-redundancy-failure-domains
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-redundancy-failure-domains',
    {
      title: 'Відмовостійкість, доступність і домени відмови: радіус ураження, два ЦОД і вікна обслуговування',
      designBrief:
        'Локалізуйте радіус відмови на рівні апаратного забезпечення, ліній живлення, стійок, меж двох ЦОД і стислих вікон обслуговування за допомогою незалежних доменів відмови Nexus та контрольованого дренажу.',
      overview:
        'Висока доступність у корпоративному дата-центрі вимірюється не кількістю резервних портів, а **ізоляцією доменів відмови**, щоб жоден збій шини живлення, падіння ОС комутатора, помилка конфігурації чи вікно змін не перекинулися на сусідні стійки чи другий ЦОД. У безперервному виробництві 24/7 та середовищах ERP справжня надійність спирається на фізичне **резервування живлення A+B і PSU**, подвійне підключення серверів до незалежних Leaf, **ізоляцію control plane між DC1 та DC2** і повторюваний **плавний дренаж обслуговування**.',
      keyConcepts: [
        {
          term: 'Локалізація радіуса відмови по рівнях',
          detail: 'Відмова одного ToR Leaf має зачіпати лише однопідключені хости в тій самій стійці; двопідключені сервери продовжують працювати через парний Leaf. Відмова Spine забирає лише `1/S` смуги. Збій control plane ніколи не повинен переходити між незалежними ОС Nexus чи між двома ЦОД.'
        },
        {
          term: 'Резервування живлення, PSU та рознесення по стійках',
          detail: 'Кожен комутатор Nexus 9000 оснащується двома гарячезамінними PSU, підключеними до окремих шин **Feed A і Feed B UPS/PDU** у режимі `grid-redundant` (`1+1`). Spine та Border Leaf розміщують у фізично різних шафах (наприклад, Spine-1/3 у Ряду A, Spine-2/4 у Ряду B), щоб локальний збій охолодження чи PDU не поклав усі Spine.'
        },
        {
          term: 'Ізоляція control plane двох ЦОД проти розтягнутого L2',
          detail: 'Розтягування єдиного домену vPC чи STP L2 між DC1 та DC2 зливає два дата-центри в один домен відмови — широкомовний шторм, петля STP або split-brain у DC1 миттєво руйнує DC2. Між двома ЦОД застосовують **маршрутизовані межі L3** (або відокремлений Multi-Site EVPN).'
        }
      ],
      architectureDetails: [
        {
          title: 'Двопідключення (Dual-Homing) проти одинарного підключення',
          detail: 'Однопідключені сервери на одному Leaf-A повністю втрачають звʼязок під час оновлення NX-OS на Leaf-A. Продуктивні гіпервізори, вузли сховищ та сервери ERP мають підключатися до Leaf-A і Leaf-B через LACP/vPC, active-backup або MPIO, щоб будь-який Leaf міг перезавантажитися без зупинки сервісу.'
        },
        {
          title: 'Стислі вікна обслуговування на виробництвах 24/7',
          detail: 'Виробничі та ERP-майданчики часто виділяють лише 2–4-годинні вікна у вихідні. Хвильові оновлення — спершу непарні комутатори (`Spine-1`, `Spine-3`, `Leaf-A`) у Хвилі 1 після `system mode maintenance`, перевірка відновлення всіх шляхів хостів, і лише потім парні у Хвилі 2 — виключають одночасну втрату резервних вузлів.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не оновлюйте й не перезавантажуйте `Leaf-B` одразу після `Leaf-A` без підтвердження, що всі двопідключені сервери ESXi/Linux справді відновили обидва лінки (`up/up` у `show port-channel summary` та `show vpc`). Перезапуск Peer B, поки Peer A ще відновлює vPC/LACP, спричиняє повний блекаут стійки.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Тримайте перевірені золоті образи NX-OS на bootflash (`show install all impact`), фіксуйте `show vpc` + `show bgp summary` + `checkpoint` перед кожною хвилею та забезпечуйте окрему мережу позасмугового керування (OOB console), щоб відновлення чи відкат виконувалися навіть без in-band звʼязку.'
        }
      ],
      cliTitles: [
        'Перевірка резервування живлення Grid PSU та OOB доступності (Simulated evidence)',
        'Дренаж Leaf перед обслуговуванням і перевірка впливу оновлення (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show environment power` показує обидва PSU у стані `Ok` в режимі `Redundant`, `show install all impact` підтверджує сумісність BIOS/FPGA, а `system mode maintenance` чисто виводить BGP/OSPF транзит перед перезавантаженням.',
      comparisonTable: {
        title: 'Матриця доменів відмови та радіуса ураження в ЦОД',
        headers: ['Аварійна подія', 'Наслідок у добре ізольованому дизайні', 'Наслідок у погано ізольованому дизайні'],
        rows: [
          ['Відмова шини живлення A', '0% втрати хостів (тримає Feed B PSU)', '50%–100% втрати стійки на одноблокових світчах'],
          ['Перезапуск / збій Leaf-A', '0% втрати для dual-homed хостів (Leaf-B)', 'Повна відмова стійки при single-homing чи збої vPC'],
          ['Апаратна відмова Spine-1', 'Зменшення смуги на 1/S; плавний зсув ECMP', '50%–100% збою при єдиному Spine або кривому роутингу'],
          ['Шторм Broadcast / STP у DC1', 'Локалізований у VLAN/парі Leaf у DC1', 'Перекидається на DC2 при розтягнутому L2 по DCI'],
          ['Помилка оновлення NX-OS', 'Обмежена 1 непарним вузлом; зупинка до Хвилі 2', 'Одночасне падіння обох вузлів при сумісному апгрейді']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Спрацювання автомата одного PDU у Ряду 2 повністю вимикає половину ToR-комутаторів',
          causes: [
            'Обидва блоки живлення уражених Nexus 9300 помилково увімкнули в PDU-A замість Feed A + Feed B.',
            'Режим живлення комутатора встановлено в `combined` замість `ps-redundant` за високого споживання шасі.'
          ],
          resolution: [
            'Перевірте `show environment power` на всіх комутаторах, підтвердіть режим `Redundant` і живлення обох PSU 1 і PSU 2.',
            'Проведіть трасування силових кабелів у стійках і зафіксуйте кольорове маркування Feed-A та Feed-B в DCIM.'
          ]
        },
        {
          symptom: 'Сервер втрачає мережу під час Хвилі 2 (`Leaf-B`) попри успішне проходження Хвилі 1 (`Leaf-A`)',
          causes: [
            'NIC хоста до `Leaf-A` не відновив узгодження LACP після перезавантаження Хвилі 1, залишивши хост лише на `Leaf-B`.',
            'Механізми vPC `auto-recovery` або `peer-keepalive` утримували port-channel у пасивному стані на `Leaf-A` без явного алерту перед Хвилею 2.'
          ],
          resolution: [
            'Негайно зупиніть Хвилю 2, доки `show vpc` і `show port-channel summary` на `Leaf-A` не підтвердять статус `P` для кожного хоста.',
            'Запровадьте обовʼязковий чекпоінт звірки `show port-channel summary` рядок за рядком між Хвилею 1 та Хвилею 2.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому PSU 1 та PSU 2 на Nexus 9300 завжди потрібно підключати до окремих вводів живлення A і B?',
          a: 'B1-B2: Щоб відмова одного ДБЖ, автомата або PDU ніколи не вимкнула комутатор. Деталі Senior: У режимі `grid-redundant` (`1+1`) кожен блок PSU здатен забезпечити 100% навантаження комутатора. Підключення обох PSU в один PDU створює приховану єдину точку відмови, знецінюючи апаратне резервування.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому розтягування vPC або VLAN Layer 2 між двома дата-центрами небезпечне для доступності?',
          a: 'B1-B2: Петля, широкомовний шторм чи помилка на комутаторі в одній будівлі може миттєво покласти й другу будівлю. Деталі Senior: Розтягнутий L2 крізь DCI зливає два ЦОД в єдиний спільний широкомовний і контрольний домен, жене BUM-флуд дорогими каналами WAN і породжує ризик split-brain при обриві DCI. DC1 і DC2 мають розділятися маршрутизацією L3.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Яку критичну перевірку необхідно пройти між Хвилею 1 (`Leaf-A`) та Хвилею 2 (`Leaf-B`) під час оновлення NX-OS?',
          a: 'B1-B2: Потрібно переконатися, що всі серверні лінки на Leaf-A повернулися в роботу до того, як чіпати Leaf-B. Деталі Senior: Навіть якщо Leaf-A завантажився чисто, завислий LACP, флап SFP чи блокування vPC consistency можуть залишити сервери виключно на Leaf-B. Перезапуск Leaf-B без перевірки `show vpc` і `show port-channel summary` на Leaf-A перетворює штатний патч на повний простій стійки.',
          difficulty: 'Senior'
        },
        {
          q: 'Як ізолювати домени відмови всередині рівня Spine, розміщеного в кількох шафах?',
          a: 'B1-B2: Розміщуйте комутатори Spine у різних стійках із різним живленням та охолодженням замість однієї шафи. Деталі Senior: Рознесення Spine-1/3 у Ряд-A (зона живлення 1) та Spine-2/4 у Ряд-B (зона живлення 2) гарантує, що локальний інцидент у шафі, протікання чи помилка техніка виведуть із ладу щонайбільше половину Spine, зберігаючи звʼязність фабрики.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Двохвильове обслуговування та аудит доменів живлення/відмов',
        objectives: [
          'Скласти непарну/парну послідовність хвиль обслуговування для поду 4-Spine, 8-Leaf',
          'Розробити обовʼязковий контрольний перехід перед Хвилею 2 для запобігання каскадним відмовам'
        ],
        steps: [
          'Розподіліть 4 Spine та 8 Leaf (4 пари vPC) на Хвилю 1 (непарні) і Хвилю 2 (парні).',
          'Перелічіть 5 точних команд `show` NX-OS, які мають дати успіх на пристроях Хвилі 1 до старту Хвилі 2.',
          'Накресліть схему живлення Feed A / Feed B для пар Leaf-A/B і стійок зі Spine-1/2/3/4.'
        ]
      }
    },
    {
      title: 'Redundancja, dostępność i domeny awarii: promień rażenia, Dual-DC i okna serwisowe',
      designBrief:
        'Izoluj promień awarii w warstwie sprzętu, torów zasilania, szaf, granic dwóch centrów danych i ciasnych okien serwisowych dzięki niezależnym domenom awarii Nexus oraz procedurom płynnego drenażu.',
      overview:
        'Wysoka dostępność w korporacyjnym centrum danych nie polega na liczeniu zapasowych portów, lecz na **izolowaniu domen awarii**, tak aby żadna awaria szyny zasilającej, błąd OS przełącznika, pomyłka konfiguracji ani okno zmian nie rozlały się na kolejne szafy lub drugie DC. W zakładach produkcyjnych 24/7 i środowiskach ERP prawdziwa odporność wymaga fizycznej **dywersyfikacji zasilania A+B i PSU**, podwójnego wpięcia serwerów do niezależnych Leaf, **separacji control plane między DC1 a DC2** oraz powtarzalnego **płynnego drenażu serwisowego**.',
      keyConcepts: [
        {
          term: 'Ograniczanie promienia awarii na każdym poziomie',
          detail: 'Awaria pojedynczego ToR Leaf powinna dotykać wyłącznie hostów single-homed w tej jednej szafie; serwery dual-homed działają dalej przez Leaf partnerski. Awaria Spine zabiera jedynie `1/S` pasma fabryku. Błąd control plane nigdy nie może przeskakiwać między niezależnymi systemami Nexus ani między centrami danych.'
        },
        {
          term: 'Zasilanie, PSU oraz rozproszenie między szafami',
          detail: 'Każdy przełącznik Nexus 9000 ma dwa zasilacze hot-swap podpięte do osobnych linii **Feed A i Feed B UPS/PDU** w trybie `grid-redundant` (`1+1`). Przełączniki Spine oraz Border Leaf umieszcza się w fizycznie osobnych szafach (np. Spine-1/3 w Rzędzie A, Spine-2/4 w Rzędzie B), aby lokalna awaria chłodzenia lub PDU nie unieruchomiła wszystkich Spine.'
        },
        {
          term: 'Separacja control plane Dual-DC vs rozciągnięte L2',
          detail: 'Rozciąganie jednej domeny vPC lub STP L2 między DC1 a DC2 łączy dwie serwerownie we wspólną domenę awarii — burza rozgłoszeniowa, pętla STP albo split-brain w DC1 natychmiast paraliżują DC2. Korporacyjne układy Dual-DC wymuszają **granice trasowane L3** (lub rozsprzężone Multi-Site EVPN) między centrami.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dual-Homing vs realia Single-Homing',
          detail: 'Serwery wpięte pojedynczo tylko do Leaf-A tracą łączność na czas aktualizacji NX-OS na Leaf-A. Produkcyjne hypervisory, węzły storage i serwery ERP muszą być podpięte dual-homed do Leaf-A i Leaf-B przez LACP/vPC, active-backup lub MPIO, umożliwiając bezprzerwowy restart jednego Leaf w oknie serwisowym.'
        },
        {
          title: 'Ciasne okna serwisowe w zakładach 24/7',
          detail: 'Zakłady produkcyjne i systemy ERP często dają zaledwie 2–4-godzinne okna weekendowe. Aktualizacje falami — najpierw nieparzyste (`Spine-1`, `Spine-3`, `Leaf-A`) w Fali 1 po `system mode maintenance`, weryfikacja wszystkich ścieżek hostów, a następnie parzyste w Fali 2 — wykluczają jednoczesną utratę pary redundantnej.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie aktualizuj ani nie restartuj `Leaf-B` bezpośrednio po `Leaf-A` bez potwierdzenia, że wszystkie serwery dual-homed ESXi/Linux faktycznie odbudowały oba łącza (`up/up` w `show port-channel summary` i `show vpc`). Restart Peer B, gdy Peer A wciąż odbudowuje vPC/LACP, powoduje pełną przerwę w szafie.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Utrzymuj sprawdzone obrazy NX-OS na bootflash (`show install all impact`), zbierz `show vpc` + `show bgp summary` + `checkpoint` przed każdą falą oraz zapewnij osobną sieć konsoli OOB, aby odzyskiwanie lub wycofanie działało nawet bez łączności in-band.'
        }
      ],
      cliTitles: [
        'Kontrola redundancji zasilania Grid PSU oraz dostępności OOB (Simulated evidence)',
        'Drenaż serwisowy Leaf i test wpływu aktualizacji (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show environment power` zgłasza oba zasilacze jako `Ok` w trybie `Redundant`, `show install all impact` potwierdza zgodność BIOS/FPGA, a `system mode maintenance` czysto izoluje tranzyt BGP/OSPF przed restartem.',
      comparisonTable: {
        title: 'Macierz domen awarii i promienia rażenia w Data Center',
        headers: ['Zdarzenie awaryjne', 'Skutek przy dobrej izolacji', 'Skutek przy słabej izolacji'],
        rows: [
          ['Awaria szyny zasilającej A', '0% utraty hostów (trzyma Feed B PSU)', '50%–100% utraty szafy na sprzęcie 1-PSU'],
          ['Restart / awaria Leaf-A', '0% strat na hostach dual-homed (Leaf-B)', 'Pełna przerwa szafy przy single-homing lub błędzie vPC'],
          ['Awaria sprzętowa Spine-1', 'Redukcja pasma o 1/S; płynne przesunięcie ECMP', '50%–100% przestoju przy 1 Spine lub złym routingu'],
          ['Burza Broadcast / STP w DC1', 'Zamknięta w VLAN/parze Leaf w DC1', 'Przenosi się do DC2 przy rozciągniętym L2 po DCI'],
          ['Błąd aktualizacji NX-OS', 'Dotyczy 1 węzła fali nieparzystej; stop przed Falą 2', 'Jednoczesny pad obu węzłów przy równoległej aktualizacji']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Wyzwolenie wyłącznika jednego PDU w Rzędzie 2 wyłącza całkowicie połowę przełączników ToR',
          causes: [
            'Oba zasilacze dotkniętych Nexus 9300 omyłkowo podłączono do PDU-A zamiast Feed A + Feed B.',
            'Tryb PSU ustawiono na `combined` zamiast `ps-redundant` przy wysokim poborze mocy chassis.'
          ],
          resolution: [
            'Wykonaj `show environment power` na wszystkich przełącznikach i potwierdź tryb `Redundant` oraz aktywne wejście na PSU 1 i PSU 2.',
            'Prześledź fizyczne przewody zasilające w szafach i wymuś kolorystyczne oznaczanie Feed-A / Feed-B w dokumentacji DCIM.'
          ]
        },
        {
          symptom: 'Serwer traci sieć w trakcie Fali 2 (`Leaf-B`), mimo że bez problemu przetrwał Falę 1 (`Leaf-A`)',
          causes: [
            'Karta NIC hosta wpięta do `Leaf-A` nie odnowiła negocjacji LACP po restarcie Fali 1, zostawiając host tylko na `Leaf-B`.',
            'Mechanizm vPC `auto-recovery` lub `peer-keepalive` utrzymywał port-channel w stanie zawieszonym na `Leaf-A` bez alarmu przed Falą 2.'
          ],
          resolution: [
            'Natychmiast wstrzymaj Falę 2, dopóki `show vpc` i `show port-channel summary` na `Leaf-A` nie potwierdzą stanu `P` dla wszystkich port-channeli.',
            'Wprowadź obowiązkową bramkę kontrolną porównującą `show port-channel summary` linia po linii z bazą sprzed Fali 1.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego PSU 1 i PSU 2 w przełączniku Nexus 9300 muszą być zawsze podpięte do osobnych linii zasilania A i B?',
          a: 'B1-B2: Aby awaria jednego UPS-a, bezpiecznika lub listwy PDU nigdy nie wyłączyła przełącznika. Szczegóły Senior: W trybie `grid-redundant` (`1+1`) każdy pojedynczy zasilacz przenosi 100% obciążenia urządzenia. Podłączenie obu PSU do tego samego PDU tworzy ukryty pojedynczy punkt awarii niweczący sprzętową redundancję.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego rozciąganie vPC lub VLAN Layer 2 między dwoma centrami danych zagraża dostępności?',
          a: 'B1-B2: Pętla, burza rozgłoszeniowa lub błąd konfiguracji w jednym budynku może natychmiast unieruchomić drugi budynek. Szczegóły Senior: Rozciągnięcie L2 przez DCI scala dwie niezależne serwerownie we wspólną domenę broadcastową i control plane, wysyła ruch BUM przez drogie łącza WAN oraz stwarza ryzyko split-brain przy zerwaniu DCI. DC1 i DC2 powinny dzielić granice Layer 3.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jaka kluczowa weryfikacja musi zakończyć się sukcesem między Falą 1 (`Leaf-A`) a Falą 2 (`Leaf-B`) podczas aktualizacji NX-OS?',
          a: 'B1-B2: Trzeba potwierdzić, że wszystkie łącza serwerowe na Leaf-A wróciły do pracy przed dotknięciem Leaf-B. Szczegóły Senior: Nawet po czystym starcie Leaf-A zawieszony stan LACP, niestabilna optyka SFP czy blokada spójności vPC mogą zostawić serwery wyłącznie na Leaf-B. Restart Leaf-B bez kontroli `show vpc` i `show port-channel summary` na Leaf-A zmienia rutynowy patch w pełną awarię szafy.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak zarządzać domenami awarii w warstwie Spine rozmieszczonej w wielu szafach?',
          a: 'B1-B2: Umieść przełączniki Spine w różnych szafach z niezależnym zasilaniem i chłodzeniem zamiast skupiać wszystkie w jednej szafie. Szczegóły Senior: Rozmieszczenie Spine-1/3 w Rzędzie-A (strefa zasilania 1) i Spine-2/4 w Rzędzie-B (strefa zasilania 2) gwarantuje, że pożar jednej szafy, wyciek wody, awaria PDU czy przypadkowe wypięcie światłowodu usunie co najwyżej połowę Spine, zachowując łączność fabryku.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Dwufalowy harmonogram serwisu oraz audyt zasilania i domen awarii',
        objectives: [
          'Zaprojektować sekwencję fal nieparzystych/parzystych dla podu 4-Spine, 8-Leaf',
          'Zdefiniować obowiązkową bramkę kontrolną przed Falą 2 zapobiegającą kaskadowym przestojom'
        ],
        steps: [
          'Podziel 4 Spine i 8 Leaf (4 pary vPC) na Falę 1 (nieparzyste) oraz Falę 2 (parzyste).',
          'Wypisz 5 dokładnych poleceń `show` NX-OS wymagających pozytywnego wyniku na urządzeniach Fali 1 przed rozpoczęciem Fali 2.',
          'Rozrysuj połączenia zasilające Feed A / Feed B dla par Leaf-A/B oraz szaf ze Spine-1/2/3/4.'
        ]
      }
    }
  );

  // =========================================================================
  // 7. nx5d2a-arch-tor-eor-mor
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-tor-eor-mor',
    {
      title: 'Top-of-Rack (ToR) проти End-of-Row (EoR) та Middle-of-Row (MoR): кабелі й оптика',
      designBrief:
        'Порівняйте фізичне розміщення комутаторів ToR, MoR і EoR за щільністю структурованого кабелювання, вартістю DAC/AOC та оптичних трансиверів, повітряними потоками в шафі й радіусом ураження.',
      overview:
        'Фізичне розміщення комутаторів у машинному залі — **Top-of-Rack (ToR)**, **Middle-of-Row (MoR)** або **End-of-Row (EoR)** — безпосередньо визначає бюджет на трансивери, завантаженість верхніх кабельних лотків, напрямок охолодження та радіус відмови. Сучасні фабрики Nexus 9000 Spine-Leaf переважно обирають **ToR** (два 1RU Leaf Nexus 9300 у кожній стійці з дешевими 1–3 м DAC/AOC до серверів і оптичними аплінками до Spine), тоді як **EoR/MoR** збирають порти доступу в центральні шафи крізь довгі горизонтальні магістралі оптики чи Cat6A.',
      keyConcepts: [
        {
          term: 'Механіка Top-of-Rack (ToR)',
          detail: 'Кожна серверна шафа містить власну резервовану пару Leaf (`Leaf-A` і `Leaf-B`) у верхніх U-позиціях. Сервери підключаються вертикально кабелями **Twinax DAC** або **AOC** довжиною 1–3 м, і лише `4–8` оптичних аплінків виходять назовні до Spine — скорочуючи горизонтальне кабелювання на 80%+ та ізолюючи відмову комутатора однією стійкою.'
        },
        {
          term: 'Компроміси End-of-Row (EoR) та Middle-of-Row (MoR)',
          detail: 'EoR зосереджує високощільні модульні комутатори в одній шафі в кінці ряду з 10–16 стійок, вимагаючи сотень 15–30 м горизонтальних патчів по лотках. MoR ставить мережеву шафу посередині ряду, вдвічі скорочуючи максимальну довжину ліній (~10–15 м), але зберігаючи централізовану комутацію.'
        },
        {
          term: 'Вартість оптики та дальність 25G/100G',
          detail: 'На серверній швидкості **25 Gbps** пасивні мідні **SFP28 DAC** працюють лише до **3–5 м** — ідеально для ToR і непридатно для EoR! Підключення 48 серверів на стійку в ряді з 12 стійок через EoR на 25G змушує купувати дорогі AOC або оптичні трансивери **SFP28-25G-SR** + касети OM4 на кожен порт.'
        }
      ],
      architectureDetails: [
        {
          title: 'Радіус ураження та ефективність утилізації портів',
          detail: 'EoR/MoR краще утилізує порти при розрідженому заповненні шаф (наприклад, по 8 серверів у стійці), адже один 48-портовий комутатор обслуговує 4–6 шаф без простою 40 портів. Проте відмова одного шасі EoR чи живлення одночасно зачіпає весь ряд.'
        },
        {
          title: 'Узгодження повітряних потоків із гарячим/холодним коридором',
          detail: 'ToR-комутатори Nexus 9300, змонтовані ззаду серверної шафи (портами в гарячий коридор до серверних NIC), мусять мати потік **Port-Side Exhaust (PSE)** для забору з холодного коридору й вихлопу в гарячий. Передній монтаж вимагає **Port-Side Intake (PSI)**.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не проєктуйте ряд 25G EoR у розрахунку на дешеві пасивні DAC-кабелі між Стійкою 1 і Стійкою 12: пасивний 25GBASE-CR DAC втрачає стабільність лінка або сипле CRC понад 3–5 метрів. Перевірте радіуси згину та навантаження на лотки до протягування щільних пучків OM4/Cat6A.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'При міграції старого ряду Cat6A EoR на ToR Nexus 9300 Spine-Leaf залишайте порти EoR активними під час пошафного перемикання: змонтуйте пару ToR, заздалегідь підніміть волокно до Spine і переносіть по одному NIC кожного двопідключеного сервера на ToR після перевірки LACP/маршрутизації.'
        }
      ],
      cliTitles: [
        'Перевірка трансиверів ToR DAC/оптики, FEC і лічильників CRC (Simulated evidence)',
        'Валідація напрямку обдуву й температури в стійці (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 transceiver details` визначає SFP-H25G-CU2M (2-метровий пасивний 25G DAC) із чистим станом лінка та нульовими `FCS-Err`/`Rcv-Err`, а `show interface Ethernet1/49 transceiver details` показує справну оптичну потужність DOM RX/TX на 100G аплінках до Spine.',
      comparisonTable: {
        title: 'Порівняння Top-of-Rack (ToR) проти Middle-of-Row (MoR) проти End-of-Row (EoR)',
        headers: ['Параметр', 'Top-of-Rack (ToR)', 'Middle-of-Row (MoR)', 'End-of-Row (EoR)'],
        rows: [
          ['Кабель до сервера (25G)', '1–3 м пасивний DAC / короткий AOC', '10–15 м оптика OM4 / AOC', '15–30 м+ оптика OM4 / AOC'],
          ['CapEx оптики на порт', 'Найнижчий (DAC дешевий/у комплекті)', 'Середньо-високий (SFP28 SR + касети)', 'Найвищий (довгі магістралі + оптика)'],
          ['Завантаження верхніх лотків', 'Дуже низьке (4–8 аплінків/шафу)', 'Помірне (півряду магістралей)', 'Дуже високе (пучки на весь ряд)'],
          ['Радіус ураження комутатора', '1 шафа (за умови dual-homing)', 'Півряду при відмові центру', 'Увесь ряд при збої шасі'],
          ['Найкращий сценарій', 'Щільні фабрики Clos 25G/100G', 'Розріджені стійки зі спільними портами', 'Старі ряди 1G/10G на мідних шасі']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Нові 25G серверні лінки в схемі EoR втрачають пакети або не піднімаються через 7-метрові мідні DAC',
          causes: [
            'Пасивні кабелі 25GBASE-CR DAC перевищують межу затухання 3–5 м (особливо без узгодженого RS-FEC).',
            'NIC сервера і порт Nexus 9300 мають різні налаштування Forward Error Correction (`cl91-rs-fec` проти `fc-fec` чи `off`).'
          ],
          resolution: [
            'Замініть >3–5 м пасивні 25G DAC на AOC або оптичні трансивери 25GBASE-SR по багатомодовому волокну OM4.',
            'Перевірте `show interface Ethernet1/x capabilities` та узгодьте `fec cl91-rs-fec` (або `auto`) між драйвером NIC і NX-OS.'
          ]
        },
        {
          symptom: 'Комутатори ToR перегріваються після встановлення портами в передній холодний коридор',
          causes: [
            'Комутатори Port-Side Exhaust (PSE), змонтовані спереду шафи, видувають гарячий вихлоп просто в холодний коридор.',
            'Відсутні заглушки (blanking panels) у порожніх U-позиціях стійки, через що циркулює гаряче повітря.'
          ],
          resolution: [
            'Перевірте `show environment fan` і перенесіть комутатори на задній монтаж у гарячий коридор (для PSE) або замініть касети на PSI для переднього монтажу.',
            'Установіть заглушки в усі порожні юніти 1U/2U.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Top-of-Rack (ToR) здебільшого витіснив End-of-Row (EoR) у сучасних дата-центрах 25G/100G?',
          a: 'B1-B2: ToR тримає серверні кабелі короткими всередині кожної шафи й не потребує сотень довгих кабелів уздовж усього ряду. Деталі Senior: На швидкостях 25 Gbps і 100 Gbps пасивна мідь DAC працює лише на 3–5 метрах. ToR дозволяє дешеві 1–3 м DAC до кожного сервера й агрегує трафік у кілька 100G/400G оптичних аплінків до Spine, різко знижуючи CapEx на оптику, завантаження лотків та радіус відмови.',
          difficulty: 'Foundation'
        },
        {
          q: 'Коли Middle-of-Row (MoR) або EoR усе ще доцільніші за ToR?',
          a: 'B1-B2: Коли в шафах дуже мало серверів — наприклад, масиви сховищ чи телеком-обладнання, де порти ToR простоювали б. Деталі Senior: Якщо кожна шафа містить лише 2–4 вузли (обмеження за живленням або 1G/10G обладнання керування), виділяти по два 48-портові ToR на шафу нерентабельно; MoR/EoR ділить порти між сусідніми шафами, а MoR ще й скорочує траси вдвічі.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Що трапиться, якщо змонтувати Nexus із потоком Port-Side Exhaust портами до холодного коридору?',
          a: 'B1-B2: Комутатор засмоктуватиме гаряче повітря з тилу серверів і видуватиме тепло в холодний коридор, спричиняючи перегрів. Деталі Senior: Port-Side Exhaust (PSE) забирає прохолодне повітря з боку PSU/вентиляторів і викидає гаряче з боку портів. При монтажі в холодний коридор це порушує ізоляцію коридорів і рециркулює вихлоп серверів, провокуючи термічне вимкнення NX-OS.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому пасивні мідні кабелі 25G DAC частіше відмовляють у схемах EoR, ніж це було зі старими 10G лінками?',
          a: 'B1-B2: Вища частота сигналу 25G значно швидше згасає в міді, обмежуючи довжину кабелю буквально кількома метрами. Деталі Senior: Якщо 10G SFP+ twinax стабільно працював на 7–10 м, то 25G NRZ подвоює символьну швидкість і покладається на Forward Error Correction (RS-FEC / FC-FEC) для дотримання BER. Понад 3–5 м затухання пасивної міді зриває запас сигналу, вимагаючи AOC або оптики OM4.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Порівняння специфікації (BOM) кабелів і оптики для ToR проти EoR',
        objectives: [
          'Порівняти BOM трансиверів і кабелів для 10 стійок із 240 серверами 25G у варіантах ToR та EoR',
          'Узгодити SKU напрямку обдуву Nexus 9300 із заднім і переднім монтажем у стійці'
        ],
        steps: [
          'Порахуйте кількість трансиверів і кабелів для 240 двопідключених 25G серверів (480 портів) у ToR (2 м DAC) проти EoR (SFP28-25G-SR + магістралі OM4).',
          'Порахуйте кількість оптичних аплінків у верхніх лотках від 20 ToR Leaf до 4 Spine (`4 × 100G` на Leaf = 80 аплінків).',
          'Вкажіть точний напрямок обдуву (`PSE` проти `PSI`) при монтажі Nexus 93180YC-FX3 ззаду шафи з холодним/гарячим коридором.'
        ]
      }
    },
    {
      title: 'Top-of-Rack (ToR) vs End-of-Row (EoR) vs Middle-of-Row (MoR): okablowanie i optyka',
      designBrief:
        'Porównaj fizyczne rozmieszczenie przełączników ToR, MoR i EoR pod kątem zagęszczenia okablowania strukturalnego, kosztów DAC/AOC i wkładek optycznych, przepływu powietrza w szafie oraz promienia awarii.',
      overview:
        'Fizyczne rozmieszczenie przełączników w hali serwerowni — **Top-of-Rack (ToR)**, **Middle-of-Row (MoR)** czy **End-of-Row (EoR)** — bezpośrednio determinuje budżet na optykę, zatłoczenie koryt kablowych, kierunek chłodzenia i promień awarii. Nowoczesne fabriki Nexus 9000 Spine-Leaf zdecydowanie preferują **ToR** (dwa 1RU Leaf Nexus 9300 w każdej szafie z tanimi kablami 1–3 m DAC/AOC do serwerów i uplinkami światłowodowymi do Spine), podczas gdy **EoR/MoR** skupiają porty dostępowe w centralnych szafach poprzez długie wiązki poziome światłowodu lub skrętki Cat6A.',
      keyConcepts: [
        {
          term: 'Mechanika Top-of-Rack (ToR)',
          detail: 'Każda szafa serwerowa mieści własną redundantną parę Leaf (`Leaf-A` i `Leaf-B`) w górnych pozycjach U. Serwery łączą się pionowo kablami **Twinax DAC** lub **AOC** o długości 1–3 m, a szafę opuszcza górą zaledwie `4–8` uplinków światłowodowych do Spine — redukując okablowanie poziome o ponad 80% i izolując awarię przełącznika do jednej szafy.'
        },
        {
          term: 'Kompromisy End-of-Row (EoR) i Middle-of-Row (MoR)',
          detail: 'EoR umieszcza gęste przełączniki modularne w jednej szafie na końcu rzędu 10–16 szaf, wymuszając setki poziomych kabli 15–30 m w korytach nad szafami. MoR przenosi szafę sieciową na środek rzędu, skracając najdłuższe trasy o połowę (~10–15 m) przy zachowaniu scentralizowanego krosowania.'
        },
        {
          term: 'Koszty optyki i ograniczenia zasięgu 25G/100G',
          detail: 'Przy prędkości serwerowej **25 Gbps** pasywne miedziane **SFP28 DAC** sięgają tylko **3–5 m** — idealnie dla ToR, nieprzydatne w EoR! Podłączenie 48 serwerów na szafę przez 12 szaf w EoR przy 25G zmusza do użycia drogich AOC albo wkładek **SFP28-25G-SR** + kaset OM4 na każdym porcie serwerowym.'
        }
      ],
      architectureDetails: [
        {
          title: 'Promień awarii i efektywność wykorzystania portów',
          detail: 'EoR/MoR osiąga wyższe wykorzystanie portów przy rzadko obsadzonych szafach (np. 8 serwerów na szafę), bo jeden 48-portowy przełącznik obsługuje 4–6 szaf bez marnowania 40 portów. Jednak awaria jednego chassis EoR lub jego zasilania dotyka jednocześnie całego rzędu serwerów.'
        },
        {
          title: 'Przepływ powietrza i korytarz zimny/gorący',
          detail: 'Przełączniki ToR Nexus 9300 montowane z tyłu szafy serwerowej (portami w stronę gorącego korytarza, gdzie znajdują się karty NIC serwerów) muszą używać przepływu **Port-Side Exhaust (PSE)**, pobierając chłodne powietrze z przodu i wyrzucając ciepłe do tyłu. Montaż z przodu wymaga **Port-Side Intake (PSI)**.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie projektuj rzędu 25G EoR z założeniem, że tanie pasywne kable DAC sięgną z Szafy 1 do Szafy 12: pasywne 25GBASE-CR DAC tracą stabilność lub sypią błędami CRC powyżej 3–5 metrów. Sprawdź promienie gięcia i nośność koryt kablowych przed położeniem gęstych wiązek OM4/Cat6A.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Podczas migracji starszego rzędu Cat6A EoR na ToR Nexus 9300 Spine-Leaf utrzymuj porty EoR aktywne przy cięciu szafa po szafie: zamontuj parę ToR, wcześniej uruchom światłowody do Spine i przenoś po jednej karcie NIC każdego serwera dual-homed na ToR po weryfikacji LACP/routingu.'
        }
      ],
      cliTitles: [
        'Weryfikacja wkładek ToR DAC/optyki, trybu FEC i błędów CRC (Simulated evidence)',
        'Walidacja przepływu powietrza i temperatur w szafie (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/1 transceiver details` rozpoznaje SFP-H25G-CU2M (2m pasywny 25G DAC) z czystym stanem łącza i zerową liczbą `FCS-Err`/`Rcv-Err`, a `show interface Ethernet1/49 transceiver details` raportuje zdrową moc optyczną DOM RX/TX na uplinkach 100G do Spine.',
      comparisonTable: {
        title: 'Porównanie Top-of-Rack (ToR) vs Middle-of-Row (MoR) vs End-of-Row (EoR)',
        headers: ['Wymiar', 'Top-of-Rack (ToR)', 'Middle-of-Row (MoR)', 'End-of-Row (EoR)'],
        rows: [
          ['Medium do serwera (25G)', '1–3 m pasywny DAC / krótki AOC', '10–15 m światłowód OM4 / AOC', '15–30 m+ światłowód OM4 / AOC'],
          ['CapEx optyki per port', 'Najniższy (tani DAC)', 'Średnio-wysoki (SFP28 SR + kasety)', 'Najwyższy (długie trunki + optyka)'],
          ['Zatłoczenie koryt górnych', 'Bardzo niskie (4–8 uplinków/szafę)', 'Umiarkowane (pół rzędu trunków)', 'Bardzo wysokie (wiązki całego rzędu)'],
          ['Promień awarii przełącznika', '1 szafa (przy dual-homing)', 'Pół rzędu przy awarii środka', 'Cały rząd przy awarii chassis'],
          ['Najlepsze zastosowanie', 'Gęste fabriki Clos 25G/100G', 'Rzadkie szafy dzielące porty', 'Starsze rzędy 1G/10G na chassis miedzianych']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Nowe łącza serwerowe 25G w układzie EoR gubią pakiety lub nie wstają na 7-metrowych miedzianych kablach DAC',
          causes: [
            'Pasywne kable 25GBASE-CR DAC przekraczają limit tłumienia 3–5 m (szczególnie bez zgodnego trybu RS-FEC).',
            'Karta NIC serwera i port Nexus 9300 mają rozbieżne ustawienia Forward Error Correction (`cl91-rs-fec` vs `fc-fec` czy `off`).'
          ],
          resolution: [
            'Zastąp pasywne kable 25G DAC dłuższe niż 3–5 m kablami AOC lub wkładkami optycznymi 25GBASE-SR po włóknie wielomodowym OM4.',
            'Sprawdź `show interface Ethernet1/x capabilities` i uzgodnij `fec cl91-rs-fec` (lub `auto`) między sterownikiem NIC a NX-OS.'
          ]
        },
        {
          symptom: 'Przełączniki ToR przegrzewają się po zamontowaniu portami w stronę przedniego zimnego korytarza',
          causes: [
            'Przełączniki Port-Side Exhaust (PSE) zamontowane z przodu szafy wydmuchują gorące powietrze wprost do zimnego korytarza.',
            'Brak zaślepek (blanking panels) w pustych przestrzeniach U szafy umożliwiający recyrkulację gorącego powietrza.'
          ],
          resolution: [
            'Sprawdź `show environment fan` i przenieś przełączniki na montaż tylny do gorącego korytarza (dla PSE) albo zmień moduły wentylatorów/PSU na PSI dla montażu przedniego.',
            'Zamontuj zaślepki 1U/2U we wszystkich wolnych przestrzeniach szafy.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Top-of-Rack (ToR) w dużej mierze zastąpiło End-of-Row (EoR) w nowoczesnych centrach danych 25G/100G?',
          a: 'B1-B2: ToR utrzymuje krótkie kable serwerowe wewnątrz każdej szafy i unika ciągnięcia setek długich kabli wzdłuż rzędu. Szczegóły Senior: Przy 25 Gbps i 100 Gbps pasywna miedź DAC sięga tylko 3–5 metrów. ToR pozwala użyć tanich 1–3 m DAC do każdego serwera i skupia ruch na kilku uplinkach światłowodowych 100G/400G do Spine, drastycznie obniżając CapEx na optykę, zatory w korytach i promień awarii.',
          difficulty: 'Foundation'
        },
        {
          q: 'Kiedy Middle-of-Row (MoR) lub EoR nadal ma sens zamiast ToR?',
          a: 'B1-B2: Gdy w szafach znajduje się bardzo mało serwerów, np. macierze dyskowe lub sprzęt telekomunikacyjny, który zmarnowałby większość portów ToR. Szczegóły Senior: Jeśli każda szafa mieści zaledwie 2–4 urządzenia (np. szafy limitowane mocą lub sprzęt zarządzający 1G/10G), dedykowanie dwóch 48-portowych przełączników ToR na szafę marnuje porty, U i licencje; MoR/EoR dzieli porty między sąsiednie szafy, a MoR skraca trasy o połowę.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Co się stanie, jeśli zainstalujesz przełącznik Nexus Port-Side Exhaust portami do zimnego korytarza?',
          a: 'B1-B2: Przełącznik zasysa gorące powietrze z tyłu serwerów i dmucha gorącym wyrzutem w zimny korytarz, wywołując przegrzanie. Szczegóły Senior: Port-Side Exhaust (PSE) pobiera chłodne powietrze od strony PSU/wentylatorów i wypycha gorące od strony portów. Montaż od strony zimnego korytarza łamie separację korytarzy i recyrkuluje ciepło serwerów, grożąc termicznym wyłączeniem NX-OS.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego pasywne miedziane łącza 25G DAC zawodzą w układach EoR częściej niż dawne łącza 10G?',
          a: 'B1-B2: Wyższe częstotliwości sygnału 25G znacznie szybciej tłumią się w miedzi, skracając maksymalny zasięg kabla do kilku metrów. Szczegóły Senior: Podczas gdy 10G SFP+ twinax rutynowo działał na 7–10 metrach, 25G NRZ podwaja szybkość symbolową i wymaga korekcji błędów FEC (RS-FEC / FC-FEC) do utrzymania BER. Powyżej 3–5 metrów tłumienie miedzi zrywa margines łącza, wymuszając AOC lub światłowód OM4.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Porównanie zestawienia (BOM) okablowania i optyki dla ToR vs EoR',
        objectives: [
          'Porównać BOM wkładek i kabli dla 10 szaf z 240 serwerami 25G w modelu ToR oraz EoR',
          'Dopasować warianty przepływu powietrza Nexus 9300 do montażu tylnego vs przedniego w szafie'
        ],
        steps: [
          'Oblicz całkowite zapotrzebowanie na wkładki i kable dla 240 serwerów dual-homed 25G (480 portów) w ToR (2 m DAC) vs EoR (SFP28-25G-SR + trunki OM4).',
          'Policz światłowodowe uplinki w korytach górnych od 20 przełączników ToR Leaf do 4 Spine (`4 × 100G` na Leaf = 80 uplinków).',
          'Wskaż dokładny kierunek nawiewu (`PSE` vs `PSI`) przy montażu Nexus 93180YC-FX3 z tyłu szafy w układzie zimny/gorący korytarz.'
        ]
      }
    }
  );

  // =========================================================================
  // 8. nx5d2a-arch-l2-vs-l3-boundaries
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-l2-vs-l3-boundaries',
    {
      title: 'Межі Layer 2 і Layer 3 у дата-центрі: завершення STP, SVI проти Routed і превʼю EVPN',
      designBrief:
        'Визначте точні межі L2 та L3 у ЦОД на базі Nexus 9000: обмежте STP краєм підключення хостів, порівняйте агрегацію vPC SVI із чистим L3 Leaf-Spine та окресліть оглядову модель VXLAN BGP EVPN.',
      overview:
        'Вибір точки, де **закінчується Layer 2 і починається Layer 3**, є найвпливовішим архітектурним рішенням у фабриці ЦОД. У старих проєктах Spanning Tree Protocol (STP) та SVI розтягували через ряди чи цілі зали заради мобільності VM. У сучасних інсталяціях Cisco Nexus 9000 **STP закінчується на краю доступу Leaf** як захисний запобіжник (`bpduguard`), аплінки працюють суто як **Layer 3 ECMP**, а міжстійкова L2-мобільність за реальної потреби реалізується через ізольований overlay **VXLAN BGP EVPN**, а не крихкі фізичні L2-транки.',
      keyConcepts: [
        {
          term: 'Де закінчується STP у сучасному ЦОД',
          detail: 'У фабриці Spine-Leaf протокол STP **ніколи** не працює між Leaf і Spine, оскільки аплінки є чистими маршрутизованими інтерфейсами `no switchport`. STP активний лише на серверних портах ToR Leaf (`port type edge` + `bpduguard`) та через vPC peer-link (`bridge assurance`) виключно як запобіжник від випадкової петлі патчкорду чи віртуального моста.'
        },
        {
          term: 'Агрегація vPC SVI проти чистого L3 Leaf-Spine',
          detail: 'У моделі **vPC Aggregation SVI** (типовій для малих/згорнутих ЦОД) VLAN простягаються між стійками по L2-транках, а шлюзи живуть як **SVI + HSRP/vPC peer-gateway** на ядрі агрегації. У моделі **Pure L3 Leaf-Spine** кожна пара ToR Leaf обслуговує власні локальні підмережі стійки (`VLAN 110` у Стійці 1, `VLAN 210` у Стійці 2) з нульовим розтягуванням L2.'
        },
        {
          term: 'Огляд межі VXLAN BGP EVPN',
          detail: 'Що робити, коли бізнес-вимоги (кластери, живий vMotion, legacy-додатки) все ж вимагають однакової IP-підмережі в Стійці 1 і Стійці 12 без розтягування STP? **VXLAN BGP EVPN** зберігає чистий **L3 ECMP underlay** між Leaf і Spine, інкапсулює трафік L2/L3 у тунелі VXLAN та надає **Distributed Anycast Gateway** на кожному Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Флудинг BUM та ізоляція збоїв',
          detail: 'Кожен розтягнутий фізичний L2 VLAN розширює радіус ураження широкомовних штормів (BUM) і ARP-флуду. Обмеження L2 однією парою ToR Leaf (Pure L3) зводить міжстійковий витік broadcast до нуля; VXLAN EVPN додатково пригнічує ARP через маршрути BGP Type-2 MAC/IP.'
        },
        {
          title: 'Шлях еволюції: vPC Core -> Routed Leaf-Spine -> EVPN',
          detail: 'Підприємствам не обовʼязково впроваджувати EVPN у перший день. Прагматичний шлях починається з **пари vPC ToR Leaf + L3-аплінки до Spine** (якщо підмережі локальні для стійки), або додає **VXLAN BGP EVPN** пізніше на тому самому обладнанні Nexus 9300-FX3/GX2 і тому самому L3 underlay, коли зʼявиться потреба у міжстійковій мобільності.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не простягайте L2 vPC-транки безпосередньо на комутатори Spine, щоб «тимчасово зʼєднати VLAN між двома стійками». L2-транки поверх лінків Spine руйнують симетрію L3 ECMP, відкривають Spine для STP TCN і створюють конфлікти подвійних шлюзів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Переносячи підмережу з розтягнутого SVI ядра vPC на локальний SVI Leaf (або EVPN Anycast Gateway), виконуйте переключення по одному `/24` VLAN: підготуйте новий SVI у `shutdown`, зменште таймери ARP, вимкніть старий SVI ядра, увімкніть SVI на Leaf + BGP-анонс і за потреби поверніть ці два кроки у зворотному порядку.'
        }
      ],
      cliTitles: [
        'Перевірка захисних механізмів STP на краю та чистого L3 на аплінках (Simulated evidence)',
        'Локальний L3 SVI стійки проти превʼю Anycast Gateway VXLAN (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree interface Ethernet1/10` показує `edge trunk` із `bpduguard`, `show spanning-tree interface Ethernet1/49` підтверджує відсутність STP на маршрутизованому L3-аплінку до Spine, а `show hsrp brief` демонструє локальне володіння шлюзом SVI на парі ToR Leaf.',
      comparisonTable: {
        title: 'Моделі меж Layer 2 / Layer 3 у ЦОД на Cisco Nexus 9000',
        headers: ['Архітектурна модель', 'Межа Broadcast L2', 'Маршрутизація аплінків', 'Міжстійкова мобільність IP VM', 'Операційна складність'],
        rows: [
          ['Розтягнутий vPC / L2 ядро агрегації', 'Кілька стійок або весь зал', 'STP / vPC до ядра агрегації', 'Так (через фізичні VLAN-транки)', 'Низька спочатку, великий радіус відмови'],
          ['Чистий L3 Leaf-Spine (локальний L2 стійки)', 'Одна стійка / ToR vPC пара', 'Чистий L3 ECMP (eBGP / OSPF)', 'Ні (IP змінюється між стійками)', 'Низько-середня; дуже простий тріаж'],
          ['L3 Underlay + VXLAN BGP EVPN', 'Логічна на VNI (ARP пригнічено)', 'Чистий L3 ECMP Underlay', 'Так (Anycast GW + EVPN Type-2)', 'Вища (underlay + BGP EVPN overlay)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Порт хоста переходить у стан `err-disabled` одразу після підключення блейд-шасі або віртуального комутатора до Leaf Nexus',
          causes: [
            'Підключений блейд-комутатор або помилково налаштований vSwitch надіслав STP BPDU у порт із `spanning-tree bpduguard enable`.',
            'На нижньому пристрої є фізична петля або неузгоджений режим моста.'
          ],
          resolution: [
            'Перевірте `show interface status err-disabled` та `show logging logfile | include BPDUGUARD` для підтвердження отримання BPDU.',
            'Зʼясуйте, чи пристрій є чистим серверним NIC (приберіть петлю/міст), чи це комутатор, якому потрібен `port type normal` замість `edge`.'
          ]
        },
        {
          symptom: 'Жива міграція VM між стійками завершується на рівні vCenter, після чого VM назавжди втрачає мережеву звʼязність',
          causes: [
            'Фабрика працює в моделі Pure L3 Leaf-Spine із локальними підмережами стійки (`10.10.110.0/24` лише у Стійці 1), тому у Стійці 2 немає цього VLAN/шлюзу.',
            'Між Стійкою 1 та Стійкою 2 відсутній VXLAN EVPN overlay або розтягнутий L2-домен.'
          ],
          resolution: [
            'Перевірте наявність VLAN у цільовій стійці командами `show vlan id <id>` і `show interface vlan <id>`.',
            'Поверніть VM у Стійку 1, переадресуйте її під підмережу Стійки 2 або впровадьте VXLAN BGP EVPN, якщо міжстійкова мобільність IP є бізнес-вимогою.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Де саме повинен працювати Spanning Tree Protocol (STP) у сучасному дата-центрі Nexus Spine-Leaf?',
          a: 'B1-B2: Лише на серверних портах на краю як захисний механізм і ніколи — на лінках між Leaf та Spine. Деталі Senior: Оскільки всі лінки Leaf-to-Spine маршрутизуються на L3 (`no switchport`), STP у ядрі фабрики відсутній. На портах доступу Leaf `spanning-tree port type edge trunk` плюс `bpduguard` захищають від випадкових петель, а `bridge assurance` контролює vPC peer-link.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яка головна операційна різниця між дизайном vPC SVI Aggregation та Pure L3 Leaf-Spine?',
          a: 'B1-B2: vPC Aggregation розтягує VLAN через кілька стійок, тоді як Pure L3 Leaf-Spine тримає кожен VLAN у межах однієї стійки. Деталі Senior: У vPC Aggregation L2-транки йдуть від доступу до агрегації, дозволяючи серверам різних стійок мати одну `/24` підмережу ціною ширшого домену broadcast/STP. Pure L3 Leaf-Spine виносить SVI на пару ToR Leaf, повністю прибираючи міжстійковий L2-флудинг.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як VXLAN BGP EVPN вирішує міжстійкову мобільність VM без повернення розтягнутих доменів STP?',
          a: 'B1-B2: Він передає кадри Layer 2 всередині IP-тунелів Layer 3 через Spine, надаючи кожному Leaf однакові IP і MAC шлюзу. Деталі Senior: VXLAN EVPN зберігає чистий L3 ECMP underlay між Leaf і Spine (нуль розтягнутих фізичних VLAN або STP), а маршрути BGP EVPN Type-2/Type-5 поширюють привʼязки `/32` та MAC між VTEP із локальним маршрутизатором Distributed Anycast Gateway.',
          difficulty: 'Senior'
        },
        {
          q: 'Які архітектурні помилки виникають, якщо інженер розтягне старий VLAN крізь фабрику Spine-Leaf без VXLAN?',
          a: 'B1-B2: Перетворення аплінків Spine на L2-транки вмикає блокування STP, руйнує балансування ECMP і розносить шторми по всій мережі. Деталі Senior: Фізичний L2 поверх лінків Spine робить комутатори Spine учасниками STP, ламає симетрію L3 ECMP, піддає всю фабрику скидам MAC через TCN та створює ризик розщеплення FHRP/шлюзів.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Визначення межі L2/L3 у 4-стійковому поді Clos',
        objectives: [
          'Ізолювати STP виключно на портах доступу хостів і vPC peer-link',
          'Оцінити, коли достатньо Pure L3 Leaf-Spine, а коли необхідний VXLAN EVPN'
        ],
        steps: [
          'Налаштуйте шаблони інтерфейсів, що розділяють L3-аплінки до Spine (`no switchport`, `mtu 9216`) та серверні порти (`port type edge trunk`, `bpduguard`).',
          'Розподіліть підмережі для 4 стійок за моделлю Pure L3 Leaf-Spine (окрема `/24` на стійку) проти VXLAN EVPN (спільна Anycast `/24` між стійками).',
          'Опишіть 3 типові навантаження (наприклад, кластер Windows Failover / legacy ERP / stateless Kubernetes) і обґрунтуйте вибір межі для кожного.'
        ]
      }
    },
    {
      title: 'Granice Layer 2 vs Layer 3 w Data Center: koniec STP, SVI vs Routed i zapowiedź EVPN',
      designBrief:
        'Wyznacz dokładną granicę między L2 a L3 w centrach danych Nexus 9000: ogranicz STP do portów brzegowych hostów, porównaj agregację vPC SVI z czystym L3 Leaf-Spine oraz nakreśl model mobilności VXLAN BGP EVPN.',
      overview:
        'Wybór miejsca, w którym **kończy się Layer 2, a zaczyna Layer 3**, jest najważniejszą decyzją architektoniczną w fabriku DC. W dawnych projektach Spanning Tree Protocol (STP) i interfejsy SVI rozciągano przez całe rzędy lub hale dla mobilności VM. We współczesnych wdrożeniach Cisco Nexus 9000 **STP kończy się na krawędzi dostępowej Leaf** jako zabezpieczenie pętli (`bpduguard`), uplinki działają wyłącznie jako **Layer 3 ECMP**, a mobilność L2 między szafami — gdy jest naprawdę potrzebna — zapewnia izolowana nakładka **VXLAN BGP EVPN** zamiast kruchych trunków L2.',
      keyConcepts: [
        {
          term: 'Gdzie kończy się STP w nowoczesnym Data Center',
          detail: 'W fabriku Spine-Leaf protokół STP **nigdy** nie działa między Leaf i Spine, ponieważ uplinki to czyste trasowane interfejsy `no switchport`. STP działa wyłącznie na serwerowych portach ToR Leaf (`port type edge` + `bpduguard`) oraz na vPC peer-link (`bridge assurance`) jako bezpiecznik przed przypadkową pętlą kablową.'
        },
        {
          term: 'Agregacja vPC SVI vs czysty L3 Leaf-Spine',
          detail: 'W modelu **vPC Aggregation SVI** (częstym w małych/zwiniętych DC) sieci VLAN rozciągają się między szafami przez trunki L2, a bramy działają jako **SVI + HSRP/vPC peer-gateway** na parze agregacji. W modelu **Pure L3 Leaf-Spine** każda para ToR Leaf obsługuje unikalne podsieci lokalne dla szafy (`VLAN 110` w Szafie 1, `VLAN 210` w Szafie 2) bez rozciągania L2.'
        },
        {
          term: 'Zapowiedź granicy VXLAN BGP EVPN',
          detail: 'Co zrobić, gdy wymagania biznesowe (klastry, live vMotion, starsze aplikacje) wciąż wymuszają tę samą podsieć IP w Szafie 1 i Szafie 12 bez rozciągania STP? **VXLAN BGP EVPN** utrzymuje czysty **L3 ECMP underlay** między Leaf a Spine, enkapsulując ruch L2/L3 w tunele VXLAN oraz oferując **Distributed Anycast Gateway** na każdym Leaf.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zalewanie BUM i izolacja usterek',
          detail: 'Każdy rozciągnięty fizyczny VLAN L2 powiększa promień awarii burz rozgłoszeniowych (BUM) i zalewania ARP. Ograniczenie L2 do jednej pary ToR Leaf (Pure L3) redukuje międzyszafowy wyciek broadcastów do zera; VXLAN EVPN dodatkowo tłumi ARP przez trasy BGP Type-2 MAC/IP.'
        },
        {
          title: 'Ścieżka ewolucji: vPC Core -> Routed Leaf-Spine -> EVPN',
          detail: 'Przedsiębiorstwo nie musi wdrażać EVPN pierwszego dnia. Pragmatyczna ścieżka zaczyna się od **par vPC ToR Leaf + trasowane uplinki L3 do Spine** (gdy podsieci są lokalne dla szafy), a następnie włącza **VXLAN BGP EVPN** na tym samym sprzęcie Nexus 9300-FX3/GX2 i tym samym L3 underlay, gdy mobilność międzyszafowa stanie się konieczna.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie przeciągaj trunków L2 vPC bezpośrednio na przełączniki Spine, aby „tymczasowo przerzucić VLAN między dwoma szafami”. Trunki L2 na łączach Spine psują symetrię L3 ECMP, narażają Spine na STP TCN i tworzą konflikty podwójnych bram domyślnych.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przenosząc podsieć z rozciągniętego SVI rdzenia vPC na lokalne SVI Leaf (lub EVPN Anycast Gateway), wykonuj cięcie po jednym VLAN `/24`: przygotuj nowy SVI w stanie `shutdown`, obniż timery ARP, wyłącz stary SVI rdzenia, podnieś SVI na Leaf + rozgłaszanie BGP i w razie błędu odwróć oba kroki.'
        }
      ],
      cliTitles: [
        'Weryfikacja strażników brzegowych STP oraz czystych uplinków L3 (Simulated evidence)',
        'Lokalne SVI L3 szafy vs zapowiedź VXLAN Anycast Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show spanning-tree interface Ethernet1/49` potwierdza brak STP na trasowanym interfejsie L3 do Spine, porty serwerowe wymuszają `edge trunk` + `bpduguard`, a `show hsrp brief` potwierdza lokalną własność bramy SVI na parze ToR Leaf.',
      comparisonTable: {
        title: 'Modele granic Layer 2 / Layer 3 w Data Center na Cisco Nexus 9000',
        headers: ['Model architektury', 'Zasięg broadcastu L2', 'Routing uplinków', 'Mobilność IP VM między szafami', 'Złożoność operacyjna'],
        rows: [
          ['Rozciągnięty vPC / rdzeń L2 Agg', 'Wiele szaf lub cała hala', 'STP / vPC do rdzenia agregacji', 'Tak (przez fizyczne trunki VLAN)', 'Niska na starcie, duży promień awarii'],
          ['Czyste L3 Leaf-Spine (lokalne L2)', 'Jedna szafa / para ToR vPC', 'Czyste L3 ECMP (eBGP / OSPF)', 'Nie (zmiana IP między szafami)', 'Niska-średnia; bardzo przejrzysty triaż'],
          ['L3 Underlay + VXLAN BGP EVPN', 'Logiczny per VNI (tłumienie ARP)', 'Czysty L3 ECMP Underlay', 'Tak (Anycast GW + EVPN Type-2)', 'Wyższa (underlay + nakładka BGP EVPN)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Port hosta wpada w stan `err-disabled` natychmiast po podłączeniu obudowy blade lub vSwitcha do Leaf Nexus',
          causes: [
            'Podłączony przełącznik blade lub błędnie skonfigurowany vSwitch wysłał ramkę STP BPDU na port ze włączonym `spanning-tree bpduguard enable`.',
            'Urządzenie podrzędne ma fizyczną pętlę albo błędną konfigurację mostka.'
          ],
          resolution: [
            'Sprawdź `show interface status err-disabled` oraz `show logging logfile | include BPDUGUARD`, aby potwierdzić odbiór BPDU.',
            'Ustal, czy urządzenie jest czystą kartą NIC serwera (usuń pętlę/mostek), czy przełącznikiem wymagającym `port type normal` zamiast `edge`.'
          ]
        },
        {
          symptom: 'Migracja na żywo VM między szafami kończy się sukcesem w vCenter, po czym VM trwale traci łączność sieciową',
          causes: [
            'Fabryk działa w trybie Pure L3 Leaf-Spine z lokalnymi podsieciami szaf (`10.10.110.0/24` tylko w Szafie 1), więc w Szafie 2 brakuje tego VLAN/bramy.',
            'Brak nakładki VXLAN EVPN lub rozciągniętej domeny L2 między Szafą 1 i Szafą 2.'
          ],
          resolution: [
            'Sprawdź istnienie VLAN w docelowej szafie poleceniami `show vlan id <id>` oraz `show interface vlan <id>`.',
            'Cofnij VM do Szafy 1, zmień jej adres IP na podsieć Szafy 2 albo wdróż VXLAN BGP EVPN, jeśli mobilność IP między szafami jest twardym wymogiem biznesowym.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Gdzie powinien działać Spanning Tree Protocol (STP) w nowoczesnym centrum danych Nexus Spine-Leaf?',
          a: 'B1-B2: Wyłącznie na portach serwerowych na brzegu jako zabezpieczenie, nigdy na łączach między Leaf a Spine. Szczegóły Senior: Ponieważ wszystkie łącza Leaf-to-Spine są trasowane w L3 (`no switchport`), STP nie działa w rdzeniu fabryku. Na portach dostępowych Leaf `spanning-tree port type edge trunk` i `bpduguard` chronią przed przypadkowymi pętlami, a `bridge assurance` nadzoruje vPC peer-link.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka jest główna różnica operacyjna między projektem vPC SVI Aggregation a Pure L3 Leaf-Spine?',
          a: 'B1-B2: vPC Aggregation rozciąga VLAN-y między wieloma szafami, podczas gdy Pure L3 Leaf-Spine zamyka każdy VLAN w pojedynczej szafie. Szczegóły Senior: W vPC Aggregation trunki L2 biegną z dostępu do agregacji, pozwalając serwerom w różnych szafach dzielić tę samą podsieć `/24` kosztem szerszej domeny broadcast/STP. Pure L3 Leaf-Spine przenosi SVI wprost na parę ToR Leaf, eliminując międzyszafowe zalewanie L2.',
          difficulty: 'Intermediate'
        },
        {
          q: 'W jaki sposób VXLAN BGP EVPN zapewnia mobilność VM między szafami bez powrotu do rozciągniętych domen STP?',
          a: 'B1-B2: Przenosi ramki Layer 2 wewnątrz tuneli IP Layer 3 przez Spine, dając każdemu Leaf ten sam adres IP i MAC bramy. Szczegóły Senior: VXLAN EVPN utrzymuje czysty L3 ECMP underlay między Leaf i Spine (zero rozciągniętych fizycznych VLAN-ów ani STP), podczas gdy trasy BGP EVPN Type-2/Type-5 dystrybuują wpisy `/32` i MAC między VTEP z lokalnym Distributed Anycast Gateway.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie błędy architektoniczne powstają, gdy inżynier rozciągnie stary VLAN przez fabryk Spine-Leaf bez VXLAN?',
          a: 'B1-B2: Zamiana uplinków Spine w trunki L2 wymusza blokowanie STP, niszczy równoważenie ECMP i roznosi burze na całą sieć. Szczegóły Senior: Fizyczne L2 na łączach Spine czyni ze Spine mosty STP, psuje symetrię L3 ECMP, naraża cały fabryk na czyszczenie tablic MAC przez TCN i grozi rozjechaniem bram FHRP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Wyznaczanie granicy L2/L3 w 4-szafowym podzie Clos',
        objectives: [
          'Ograniczyć STP wyłącznie do portów dostępowych hostów oraz vPC peer-link',
          'Ocenić, kiedy wystarcza Pure L3 Leaf-Spine, a kiedy wymagany jest VXLAN EVPN'
        ],
        steps: [
          'Skonfiguruj szablony interfejsów rozdzielające trasowane uplinki L3 do Spine (`no switchport`, `mtu 9216`) od portów serwerowych (`port type edge trunk`, `bpduguard`).',
          'Rozplanuj adresację 4 szaf w modelu Pure L3 Leaf-Spine (osobne `/24` na szafę) vs VXLAN EVPN (wspólne Anycast `/24` między szafami).',
          'Opisz 3 konkretne przypadki obciążeń (np. klaster Windows Failover / legacy ERP / bezstanowy Kubernetes) i uzasadnij wybór granicy dla każdego.'
        ]
      }
    }
  );

  // =========================================================================
  // 9. nx5d2a-arch-server-virt-storage
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-server-virt-storage',
    {
      title: 'Підключення серверів, віртуалізація та залежності сховищ: ESXi, Linux Bonding та iSCSI/NFS',
      designBrief:
        'Узгодьте port-channel, LACP та ізоляцію VLAN/QoS на Leaf Nexus 9000 із політиками тімінгу VMware ESXi vSwitch/VDS, бондингом Linux (`mode=4` проти `mode=1`) і вимогами iSCSI MPIO, NFS та бекапів.',
      overview:
        'Навіть бездоганно спроєктована фабрика Nexus 9000 дасть збій, якщо тімінг NIC серверів та багатошляховість сховищ суперечать налаштуванням port-channel комутатора. Мережеві архітектори повинні точно узгоджувати політики балансування **VMware ESXi Standard vSwitch / VDS**, **Linux bonding** (`802.3ad` LACP `mode=4` проти `active-backup` `mode=1`) і транспортні правила сховищ — передусім тримаючи **iSCSI MPIO** на окремих VLAN/шляхах без LACP та ізолюючи **NFS** і **бекапи** від чутливих до затримок робочих потоків.',
      keyConcepts: [
        {
          term: 'VMware ESXi vSwitch / VDS проти Nexus vPC',
          detail: 'У режимах ESXi **Route based on originating virtual port**, **MAC hash** та VDS **Route based on physical NIC load (LBT)** гіпервізор використовує незалежні транк-порти на `Leaf-A` і `Leaf-B` **БЕЗ port-channel і БЕЗ vPC** на серверних портах! Натомість **Route based on IP hash** або **LACP** на VDS жорстко вимагають симетричного статичного EtherChannel чи LACP **vPC** на обох Leaf.'
        },
        {
          term: 'Linux Bonding: Mode 4 (802.3ad LACP) проти Mode 1 (Active-Backup)',
          detail: '**`mode=4` (LACP)** агрегує обидва 25G NIC крізь Nexus vPC (`lacp rate fast` = інтервали PDU 1 с, `xmit_hash_policy=layer3+4`) для активної смуги та швидкого фейловеру, але залежить від узгодження LACP. **`mode=1` (active-backup)** не потребує **жодного port-channel/vPC** на комутаторах — лише звичайних транк-портів — даючи надпростий фейловер на 50% сумарної смуги NIC.'
        },
        {
          term: 'Ізоляція сховищ: iSCSI MPIO проти NFS і бекапу',
          detail: '**iSCSI Multipath I/O (MPIO)** **ніколи** не має працювати поверх LACP/port-channel: iSCSI покладається на два окремі VMkernel/IP-інтерфейси в різних підмережах/VLAN із привʼязкою 1:1 до `Leaf-A` і `Leaf-B`, щоб ініціатор бачив детерміновані незалежні TCP-шляхи. **NFS** може працювати через LACP/vPC або LBT, а **трафік бекапу** слід тримати в ізольованих VLAN/чергах QoS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Перевага ESXi Load-Based Teaming (LBT)',
          detail: 'На VMware VDS політика **Route based on physical NIC load (LBT)** динамічно переносить VM з перевантаженого 25G аплінка (>75% за 30 с) без потреби в LACP чи vPC на серверних портах доступу. Це відокремлює запуск хостів ESXi від супроводу vPC port-channel і залишає порти простими транками (`switchport mode trunk` + `port type edge trunk`).'
        },
        {
          title: 'PXE-завантаження та LACP fallback (`lacp suspend-individual`)',
          detail: 'Під час PXE-завантаження «голого» сервера NIC надсилає запити DHCP/TFTP **до** запуску драйвера LACP в ОС. За замовчуванням у NX-OS `lacp suspend-individual` переводить порти без LACP PDU у стан `(s)` suspended, ламаючи PXE! Налаштуйте `no lacp suspend-individual` на LACP vPC портах для PXE — лише якщо ОС гарантовано підніме LACP після старту.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не поєднуйте ESXi `Route based on IP hash` із незалежними портами без vPC і не вмикайте `Route based on originating virtual port` проти активного LACP vPC на Nexus — обидві помилки спричиняють флапінг MAC, мовчазну втрату 50% VM або блокування port-channel. Так само ніколи не обʼєднуйте два iSCSI-лінки в один LACP port-channel.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Переводячи хости ESXi/Linux між незалежними транками (`active-backup`/LBT) і LACP vPC (`mode=4`), спершу евакуюйте всі VM з одного хоста через vMotion у maintenance mode, переведіть його як канарейку, перевірте нуль MAC-флапів і консистентність vPC, тримаючи стару конфігурацію порту готовою до миттєвого повернення.'
        }
      ],
      cliTitles: [
        'Порівняння серверного порту Nexus vPC LACP та незалежного транк-порту (Simulated evidence)',
        'Перевірка LACP PDU, флапінгу MAC і Jumbo MTU для сховищ (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lacp neighbor interface port-channel101` показує активну синхронізацію партнера (`F` fast rate) на обох Leaf Nexus, `show mac address-table notification mac-move` фіксує нуль переїздів MAC, а `show interface Ethernet1/12` підтверджує `MTU 9216` на окремому шляху iSCSI.',
      comparisonTable: {
        title: 'Матриця режимів тімінгу серверів та сховищ проти конфігурації Nexus',
        headers: ['Режим хоста / сховища', 'Конфігурація комутатора Nexus', 'Активна смуга', 'Головна перевага / застереження'],
        rows: [
          ['ESXi Originating Port / LBT (VDS)', 'Незалежні транки (БЕЗ vPC/Po)', 'Усі NIC активні per-VM', 'Найпростіший конфіг; без залежності від LACP'],
          ['ESXi IP Hash / VDS LACP', 'LACP vPC між Leaf-A і Leaf-B', 'Сумарна багатопотокова', 'Вимагає точної парності LACP/vPC та хешу'],
          ['Linux Bonding `mode=4` (802.3ad)', 'LACP vPC (`lacp rate fast`)', 'Усі NIC активні (5-tuple)', 'Для PXE потрібен `no lacp suspend-individual`'],
          ['Linux Bonding `mode=1` (Active-Backup)', 'Незалежні транки (БЕЗ vPC/Po)', '1 активний NIC (2-й резерв)', 'Нуль складності тімінгу на світчі; швидкий фейловер'],
          ['iSCSI MPIO (VMware / Linux)', 'Окремі L2/L3 шляхи (БЕЗ LACP)', 'Усі шляхи активні через MPIO', 'Детермінований фейловер сховищ; jumbo MTU 9000']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Новий сервер Linux не завантажується через PXE/DHCP при підключенні до порту LACP vPC',
          causes: [
            'Стандартна поведінка NX-OS `lacp suspend-individual` переводить `Ethernet1/11` у стан `(s)` suspended, бо PXE ROM не генерує LACP PDU.',
            'Відсутній `port type edge trunk` (PortFast), через що затримка STP перевищує таймаут PXE DHCP.'
          ],
          resolution: [
            'Додайте `no lacp suspend-individual` до `interface port-channel101` (на обох вузлах vPC) і перевірте наявність `spanning-tree port type edge trunk`.',
            'Переконайтеся, що PXE/DHCP завершується через одиночний порт, а потім перевірте перехід у `(P)` bundled через `show lacp neighbor` після завантаження `bonding mode=4`.'
          ]
        },
        {
          symptom: '50% віртуальних машин на хості ESXi випадково втрачають звʼязок, а NX-OS фіксує постійні тривоги `MAC_MOVE`',
          causes: [
            'На ESXi vSwitch увімкнено `Route based on IP hash` поверх окремих портів без vPC, АБО вибрано `Route based on originating virtual port` проти активного port-channel.',
            'Один NIC у пучку LACP розсинхронізувався непомітно для ESXi.'
          ],
          resolution: [
            'Перевірте `show mac address-table notification mac-move` і `show port-channel summary` на Leaf-A та Leaf-B.',
            'Узгодьте політику хоста й комутатора строго 1:1 (або VDS LBT + незалежні транки, або VDS LACP + Nexus vPC LACP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому iSCSI Multipath I/O (MPIO) ніколи не можна поміщати всередину port-channel LACP?',
          a: 'B1-B2: iSCSI потребує двох повністю окремих мережевих шляхів для прямого контролю й балансування, тоді як LACP ховає обидва лінки за одним віртуальним інтерфейсом. Деталі Senior: iSCSI MPIO відкриває незалежні TCP-сесії ініціатор-ціль у різних підмережах/VLAN (Шлях A через Leaf-A, Шлях B через Leaf-B), балансуючи I/O по командах SCSI. Використання LACP привʼязує TCP-сесію до одного хеш-бакета і приховує часткову деградацію лінка від MPIO.',
          difficulty: 'Foundation'
        },
        {
          q: 'Яке налаштування port-channel на комутаторах Nexus потрібне при використанні VMware ESXi `Route based on physical NIC load (LBT)`?',
          a: 'B1-B2: Жодного — налаштовуються звичайні незалежні транк-порти без LACP і без vPC port-channel. Деталі Senior: LBT відстежує завантаження фізичних NIC всередині ESXi й динамічно перемикає віртуальні порти між автономними транками `vmnic`. Створення EtherChannel або vPC на цих портах Nexus ламає LBT, бо комутатор очікує стабільні MAC на єдиному логічному каналі.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Чому сервер із Linux `bonding mode=4` (LACP) не завантажується через PXE на типовому порту Nexus NX-OS LACP і як це виправити?',
          a: 'B1-B2: Завантажувач PXE у BIOS не підтримує LACP, тому NX-OS блокує порт ще до старту операційної системи. Деталі Senior: За замовчуванням NX-OS тримає `lacp suspend-individual`, блокуючи форвардинг на портах без вхідних LACPDU. Команда `no lacp suspend-individual` дозволяє одному порту працювати автономно під час PXE/DHCP, доки ядро Linux не ініціалізує LACP.',
          difficulty: 'Senior'
        },
        {
          q: 'Порівняйте Linux `mode=1` (`active-backup`) проти `mode=4` (`802.3ad` LACP) для критичних корпоративних серверів.',
          a: 'B1-B2: `mode=1` простіший і не залежить від налаштувань тімінгу комутатора, тоді як `mode=4` задіює обидва лінки одночасно для подвійної сумарної смуги. Деталі Senior: Обирайте `mode=1`, коли експлуатаційна простота і відсутність звʼязку станів LACP/vPC важливіші за смугу понад 25G (контролери домену, сервери керування). Обирайте `mode=4` із `lacp rate fast` і `xmit_hash_policy=layer3+4` для гіпервізорів, NFS-клієнтів і багатопотокових додатків.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Матриця узгодження серверного тімінгу та iSCSI MPIO',
        objectives: [
          'Точно зіставити політики ESXi VDS та Linux bonding із vPC проти автономних портів Nexus 9000',
          'Налаштувати PXE-сумісний LACP та порти iSCSI MPIO із jumbo MTU на NX-OS'
        ],
        steps: [
          'Налаштуйте Nexus vPC LACP `port-channel` (`lacp rate fast`, `no lacp suspend-individual`) для хоста KVM/Linux у `mode=4`.',
          'Налаштуйте два виділені порти iSCSI без LACP на `Leaf-A` (`VLAN 301`) і `Leaf-B` (`VLAN 302`) з `mtu 9216` для iSCSI MPIO.',
          'Задокументуйте команди перевірки відсутності MAC-move, синхронізації партнера LACP та наскрізного ping 9000-байтових кадрів (`df-bit`) у VLAN сховищ.'
        ]
      }
    },
    {
      title: 'Łączność serwerów, wirtualizacja i zależności storage: ESXi, Linux Bonding oraz iSCSI/NFS',
      designBrief:
        'Dopasuj port-channele, LACP i izolację VLAN/QoS na przełącznikach Leaf Nexus 9000 do polityk teamingu VMware ESXi vSwitch/VDS, Linux bonding (`mode=4` vs `mode=1`) oraz wymagań iSCSI MPIO, NFS i backupu.',
      overview:
        'Nawet wzorcowo zaprojektowany fabryk Nexus 9000 zawiedzie, jeśli teaming kart NIC serwerów i wielościeżkowość storage kłócą się z konfiguracją port-channeli przełącznika. Architekci sieci muszą ściśle zgrać polityki równoważenia **VMware ESXi Standard vSwitch / VDS**, **Linux bonding** (`802.3ad` LACP `mode=4` vs `active-backup` `mode=1`) oraz reguły transportowe pamięci masowej — przede wszystkim trzymając **iSCSI MPIO** na osobnych VLAN-ach/ścieżkach bez LACP oraz izolując **NFS** i **strumienie backupowe** od ruchu wrażliwego na opóźnienia.',
      keyConcepts: [
        {
          term: 'VMware ESXi vSwitch / VDS vs Nexus vPC',
          detail: 'W trybach ESXi **Route based on originating virtual port**, **MAC hash** i VDS **Route based on physical NIC load (LBT)** hypervisor używa niezależnych portów trunk na `Leaf-A` i `Leaf-B` **BEZ port-channela i BEZ vPC** na portach serwerowych! Natomiast **Route based on IP hash** lub **LACP** na VDS bezwzględnie wymagają zgodnego statycznego EtherChannela lub LACP **vPC** na obu Leaf.'
        },
        {
          term: 'Linux Bonding: Mode 4 (802.3ad LACP) vs Mode 1 (Active-Backup)',
          detail: '**`mode=4` (LACP)** agreguje obie karty 25G przez Nexus vPC (`lacp rate fast` = pakiety PDU co 1 s, `xmit_hash_policy=layer3+4`) dla aktywnego pasma i szybkiego przełączenia, lecz zależy od negocjacji LACP. **`mode=1` (active-backup)** nie wymaga **żadnego port-channela/vPC** po stronie przełącznika — jedynie zwykłych portów trunk — dając bardzo prosty failover przy 50% łącznego pasma NIC.'
        },
        {
          term: 'Separacja storage: iSCSI MPIO vs NFS vs Backup',
          detail: '**iSCSI Multipath I/O (MPIO)** **nigdy** nie może działać na LACP/port-channelu: iSCSI wymaga dwóch odrębnych interfejsów VMkernel/IP w osobnych podsieciach/VLAN-ach powiązanych 1:1 z `Leaf-A` i `Leaf-B`, aby inicjator widział deterministyczne niezależne ścieżki TCP. **NFS** może działać na LACP/vPC lub LBT, a **ruch backupowy** powinien trafiać do osobnych VLAN/kolejek QoS.'
        }
      ],
      architectureDetails: [
        {
          title: 'Przewaga ESXi Load-Based Teaming (LBT)',
          detail: 'Na VMware VDS polityka **Route based on physical NIC load (LBT)** dynamicznie przenosi VM z przeciążonego uplinku 25G (>75% przez 30 s) bez użycia LACP ani vPC na portach serwerowych. Oddziela to wdrażanie hostów ESXi od utrzymania port-channeli vPC, zostawiając proste niezależne trunki (`switchport mode trunk` + `port type edge trunk`).'
        },
        {
          title: 'PXE Boot oraz tryb awaryjny LACP (`lacp suspend-individual`)',
          detail: 'Podczas startu PXE serwera bare-metal karta NIC wysyła pakiety DHCP/TFTP **zanim** system uruchomi sterownik LACP. Domyślne w NX-OS `lacp suspend-individual` zawiesza porty bez ramek LACP w stanie `(s)`, blokując PXE! Włącz `no lacp suspend-individual` na portach LACP vPC dla PXE — wyłącznie gdy docelowy OS natychmiast uruchomi LACP po starcie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie łącz ESXi `Route based on IP hash` z niezależnymi portami bez vPC ani nie ustawiaj `Route based on originating virtual port` wobec aktywnego LACP vPC na Nexus — oba błędy wywołują skakanie adresów MAC, cichą utratę ruchu 50% VM lub zawieszenie port-channela. Nigdy też nie spinaj dwóch ścieżek inicjatora iSCSI w jeden port-channel LACP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Przy zmianie hostów ESXi/Linux między niezależnymi trunkami (`active-backup`/LBT) a LACP vPC (`mode=4`) najpierw ewakuuj wszystkie VM z jednego hosta przez vMotion w tryb serwisowy, zmigruj go pilotażowo, potwierdź brak MAC-flapów i spójność vPC, zachowując poprzednią konfigurację portu do szybkiego wycofania per host.'
        }
      ],
      cliTitles: [
        'Porównanie portu serwerowego Nexus vPC LACP vs niezależnego portu trunk (Simulated evidence)',
        'Weryfikacja LACP PDU, MAC Flap i Jumbo MTU dla storage (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show lacp neighbor interface port-channel101` pokazuje aktywną synchronizację partnera (`F` fast rate) na obu Leaf Nexus, `show mac address-table notification mac-move` wykazuje zero przeskoków MAC, a `show interface Ethernet1/12` potwierdza `MTU 9216` na niezależnej ścieżce iSCSI.',
      comparisonTable: {
        title: 'Macierz trybów teamingu serwerów i storage vs wymagania na Nexus',
        headers: ['Tryb hosta / storage', 'Konfiguracja przełącznika Nexus', 'Aktywne pasmo', 'Główna zaleta / zastrzeżenie'],
        rows: [
          ['ESXi Originating Port / LBT (VDS)', 'Niezależne trunki (BEZ vPC/Po)', 'Wszystkie NIC aktywne per-VM', 'Najprostsza konfiguracja; brak zależności od LACP'],
          ['ESXi IP Hash / VDS LACP', 'LACP vPC między Leaf-A a Leaf-B', 'Agregat wielostrumieniowy', 'Wymaga ścisłej zgodności LACP/vPC i haszowania'],
          ['Linux Bonding `mode=4` (802.3ad)', 'LACP vPC (`lacp rate fast`)', 'Wszystkie NIC aktywne (5-tuple)', 'Dla PXE wymaga `no lacp suspend-individual`'],
          ['Linux Bonding `mode=1` (Active-Backup)', 'Niezależne trunki (BEZ vPC/Po)', '1 aktywny NIC (2. zapasowy)', 'Zero złożoności teamingu na switchu; szybki failover'],
          ['iSCSI MPIO (VMware / Linux)', 'Osobne ścieżki L2/L3 (BEZ LACP)', 'Wszystkie ścieżki aktywne przez MPIO', 'Deterministyczny failover storage; jumbo MTU 9000']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Serwer bare-metal Linux nie startuje z PXE/DHCP po wpięciu w nowo utworzony port-channel LACP vPC',
          causes: [
            'Domyślne `lacp suspend-individual` w NX-OS przełącza `Ethernet1/11` w stan `(s)` suspended, bo BIOS PXE nie wysyła ramek LACP PDU.',
            'Brak `port type edge trunk` (PortFast), przez co opóźnienie STP przekracza timeout PXE DHCP.'
          ],
          resolution: [
            'Skonfiguruj `no lacp suspend-individual` na `interface port-channel101` (na obu węzłach vPC) i upewnij się, że ustawiono `spanning-tree port type edge trunk`.',
            'Potwierdź zakończenie PXE/DHCP na pojedynczym porcie, a po uruchomieniu `bonding mode=4` w Linuksie zweryfikuj przejście do stanu `(P)` bundled w `show lacp neighbor`.'
          ]
        },
        {
          symptom: '50% maszyn wirtualnych na hoście ESXi losowo traci łączność, a NX-OS loguje ciągłe alarmy `MAC_MOVE`',
          causes: [
            'ESXi vSwitch używa `Route based on IP hash` na zwykłych portach bez vPC ALBO `Route based on originating virtual port` wobec aktywnego port-channela.',
            'Jedna karta NIC w grupie LACP straciła synchronizację bez wykrycia po stronie ESXi.'
          ],
          resolution: [
            'Uruchom `show mac address-table notification mac-move` i `show port-channel summary` na Leaf-A i Leaf-B.',
            'Dopasuj politykę hosta i przełącznika ściśle 1:1 (albo VDS LBT + niezależne trunki, albo VDS LACP + Nexus vPC LACP).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego iSCSI Multipath I/O (MPIO) nigdy nie powinno być umieszczane wewnątrz port-channela LACP?',
          a: 'B1-B2: iSCSI potrzebuje dwóch całkowicie oddzielnych ścieżek sieciowych do bezpośredniego monitorowania i równoważenia, a LACP ukrywa oba łącza za jednym wirtualnym interfejsem. Szczegóły Senior: iSCSI MPIO otwiera osobne sesje TCP inicjator-cel w niezależnych podsieciach/VLAN-ach (Ścieżka A przez Leaf-A, Ścieżka B przez Leaf-B), równoważąc I/O per komenda SCSI. LACP przypina pojedynczą sesję TCP do jednego koszyka hasha i ukrywa degradację jednego łącza przed MPIO.',
          difficulty: 'Foundation'
        },
        {
          q: 'Jaka konfiguracja port-channela na przełącznikach Nexus jest wymagana przy VMware ESXi `Route based on physical NIC load (LBT)`?',
          a: 'B1-B2: Żadna — konfiguruje się zwykłe niezależne porty trunk bez LACP i bez port-channeli vPC. Szczegóły Senior: LBT monitoruje rzeczywiste obciążenie NIC wewnątrz ESXi i dynamicznie przenosi porty wirtualne między autonomicznymi trunkami `vmnic`. Utworzenie EtherChannela lub vPC na tych portach Nexus psuje LBT, bo przełącznik oczekuje stałych MAC na jednym kanale logicznym.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Dlaczego serwer z Linux `bonding mode=4` (LACP) nie uruchamia się przez PXE na domyślnym porcie Nexus NX-OS LACP i jak to naprawić?',
          a: 'B1-B2: Bootloader PXE w BIOS-ie nie obsługuje LACP, więc NX-OS zawiesza port przed startem systemu operacyjnego. Szczegóły Senior: Domyślnie NX-OS włącza `lacp suspend-individual`, blokując ruch na portach składowych nieotrzymujących LACPDU. Dodanie `no lacp suspend-individual` pozwala pojedynczemu portowi działać samodzielnie podczas PXE/DHCP, dopóki jądro Linux nie zainicjuje LACP.',
          difficulty: 'Senior'
        },
        {
          q: 'Porównaj Linux `mode=1` (`active-backup`) vs `mode=4` (`802.3ad` LACP) dla krytycznych serwerów korporacyjnych.',
          a: 'B1-B2: `mode=1` jest prostszy i nie ma żadnych zależności teamingu po stronie przełącznika, podczas gdy `mode=4` używa obu łączy naraz dla podwojonego pasma łącznego. Szczegóły Senior: Wybierz `mode=1`, gdy prostota operacyjna i brak sprzężenia stanów LACP/vPC przeważają nad pasmem powyżej 25G (kontrolery domeny, serwery zarządzania). Wybierz `mode=4` z `lacp rate fast` i `xmit_hash_policy=layer3+4` dla hypervisorów, klientów NFS i aplikacji wielostrumieniowych.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Macierz dopasowania teamingu serwerów i iSCSI MPIO',
        objectives: [
          'Ściśle dopasować polityki ESXi VDS i Linux bonding do vPC vs niezależnych portów Nexus 9000',
          'Skonfigurować bezpieczny dla PXE port-channel LACP oraz porty iSCSI MPIO z jumbo MTU w NX-OS'
        ],
        steps: [
          'Skonfiguruj na Nexus vPC LACP `port-channel` (`lacp rate fast`, `no lacp suspend-individual`) dla hosta KVM/Linux w trybie `mode=4`.',
          'Skonfiguruj dwa dedykowane porty iSCSI bez LACP na `Leaf-A` (`VLAN 301`) i `Leaf-B` (`VLAN 302`) z `mtu 9216` dla iSCSI MPIO.',
          'Zapisz polecenia weryfikujące brak przeskoków MAC, aktywną synchronizację partnera LACP oraz końcowy test ping 9000-bajtowych ramek (`df-bit`) w VLAN-ie storage.'
        ]
      }
    }
  );

  // =========================================================================
  // 10. nx5d2a-arch-enterprise-sizing
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-arch-enterprise-sizing',
    {
      title: 'Вибір архітектури для малих, середніх і великих корпоративних дата-центрів',
      designBrief:
        'Синтезуйте вибір платформ, рівнів топології, oversubscription та ізоляції доменів відмови для малих, середніх і великих корпоративних ЦОД — включно з обґрунтуванням 2-ЦОД архітектури для виробництва + ERP + Backup + DR.',
      overview:
        'Principal-архітектори уникають як надмірного ускладнення малих майданчиків, так і недопроєктованих багатосайтових ядер. Вибір правильної топології **Cisco Nexus 9000** визначається кількістю стійок, щільністю East-West сховищ, вимогами вікон обслуговування та показниками RPO/RTO аварійного відновлення. Для **малих (<6 стійок)**, **середніх (6–24 стійки)** і **великих (>24 стійок)** ЦОД — і зокрема для підприємства з **2 ЦОД (Виробництво + ERP + Backup + DR)** — кожне рішення збалансовує CapEx, ізоляцію відмов і простоту супроводу.',
      keyConcepts: [
        {
          term: 'Малий ЦОД (<6 стійок / згорнуте ядро vPC)',
          detail: 'Для 1–5 серверних стійок (регіональний завод або периферійний ЦОД) згорнута пара високощільних Nexus 93180YC-FX3 чи 93360YC-FX2 у **vPC** обслуговує і серверний доступ ToR/MoR, і L3-стик до WAN/фаєрволів — прибираючи окремі Spine, знижуючи CapEx і спрощуючи експлуатацію.'
        },
        {
          term: 'Середній ЦОД (6–24 стійки / 2-рівневий Spine-Leaf)',
          detail: 'Понад ~6 стійок впроваджують чистий **2-рівневий Spine-Leaf Clos**: **2 або 4 Spine** (32/64-портові 100G Nexus 9332C/9364C), пари ToR **Leaf** у vPC на шафу (oversubscription 3:1 або 2:1) та виділені **Border Leaf** для WAN/SD-WAN/NGFW. VXLAN BGP EVPN додають лише за жорсткої потреби міжстійкової мобільності підмереж.'
        },
        {
          term: 'Великий ЦОД (>24 стійки / Multi-Pod і спеціалізовані Leaf)',
          detail: 'За масштабу 24–100+ стійок розгортають **4–8 Spine** (100G/400G) із **VXLAN BGP EVPN**, окремі **Compute Leaf**, **Storage Leaf** (oversubscription 1:1 або 1.5:1) і **Border/Service Leaf**, а при перевищенні радиксу одного Spine — Multi-Pod або Super-Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Обґрунтування моделі 2-ЦОД: Виробництво + ERP + Backup + DR',
          detail: 'У виробничому підприємстві з 2 ЦОД (DC1 Основне виробництво ERP/MES + DC2 Теплий/Активний DR + Офсайт бекап) **DC1** працює на 4-Spine середньому Clos (`N+1` обслуговування у вікнах вихідного дня, `<=4:1` у деградації), а **DC2** — на доцільно підібраному 2-Spine Clos або згорнутій парі vPC під DR та прийом бекапів. **Принципово: нуль розтягнутого L2/vPC між DC1 і DC2** — DCI використовує маршрутизований **eBGP по резервованих каналах WAN/темного волокна** із DNS/GSLB або детермінованим перемиканням L3-маршрутів DR.'
        },
        {
          title: 'Бюджетування смуги для бекапів та реплікації',
          detail: 'Реплікація БД ERP (`RPO < 15 хв`) і нічні копії VM крізь DCI безпосередньо конкурують із живим трафіком MES заводів. Ізолюйте реплікацію та бекапи в окремих VRF або класах QoS DSCP на Border Leaf і налаштуйте шейпінг WAN, щоб вікна бекапу ніколи не блокували синхронізацію журналів БД ERP.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail: 'Ніколи не розгортайте складну фабрику VXLAN EVPN Multi-Site у 4-стійковому цеху чи команді без автоматизації лише заради модного стеку, і ніколи не розтягуйте один домен vPC між DC1 та DC2, щоб уникнути оновлення DNS при DR — спільний split-brain і широкомовний радіус ставлять під загрозу всю ERP-систему.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail: 'Перевіряйте архітектуру DR щоквартальними тестами в ізольованому VRF: заздалегідь підготуйте перемикачі BGP Local-Pref/AS-Path на Border Leaf у DC1 та DC2, перевіряйте доступність ERP із тестового VLAN заводу й тримайте готові скрипти відкату BGP `route-map`, щоб повернути первинну маршрутизацію на DC1 менш ніж за 60 секунд.'
        }
      ],
      cliTitles: [
        'Маршрутизований DCI на Border Leaf DC1/DC2 та пріоритизація VRF ERP (Simulated evidence)',
        'Зведений аудит готовності корпоративного масштабування ЦОД (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf PROD_ERP ipv4 unicast summary` підтверджує чистий L3 DCI піринг (`192.0.2.2`), відокремлений від `BACKUP_REPL` (`198.51.100.2`), тоді як DC1 і DC2 керують повністю незалежними доменами vPC і BGP без розтягнутого Layer 2.',
      comparisonTable: {
        title: 'Матриця вибору архітектури корпоративних дата-центрів',
        headers: ['Рівень / Масштаб', 'Рекомендована топологія', 'Платформи Spine / Leaf', 'Межа L2/L3', 'Модель 2-ЦОД / DR'],
        rows: [
          ['Малий (<6 стійок)', 'Згорнута пара vPC Core/ToR', '2 × Nexus 93180YC-FX3 / 93360YC-FX2', 'Локальні vPC SVI + HSRP', 'Маршрутизований L3 WAN/DCI до DR'],
          ['Середній (6–24 стійки)', '2-рівневий Spine-Leaf + Border Leaf', '2–4 Spine (9332C/9364C) + Leaf 93180YC-FX3', 'Локальний L3 стійки або VXLAN EVPN', 'Незалежні DC1/DC2 BGP + GSLB/DR'],
          ['Великий (>24 стійки)', '4–8 Spine Clos / Multi-Pod EVPN', '9364C/9332D/9508 Spine + Compute/Storage Leaf', 'VXLAN BGP EVPN Anycast GW', 'EVPN Multi-Site (BGW) або L3 DCI'],
          ['2-ЦОД Виробництво + ERP + DR', 'DC1: 4-Spine Clos; DC2: 2-Spine/Згорнутий', '9332C Spine + 93180YC-FX3 Compute/Border', 'Без розтягнутого vPC через DCI', 'Розділення ERP і Backup через VRF + QoS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Під час тесту DR термінали MES на заводі застрягають, намагаючись достукатися до старих ARP/MAC адрес DC1',
          causes: [
            'У попередній схемі намагалися частково розтягнути L2 через DCI або залишили завеликі TTL кешу ARP/DNS.',
            'DC1 і DC2 одночасно анонсували перекривні префікси `/24` без чіткого відкликання маршруту в BGP.'
          ],
          resolution: [
            'Замініть розтягнутий L2 окремими L3 підмережами DC1 (`10.100.10.0/24`) та DC2 (`10.200.10.0/24`) під низьким TTL DNS/GSLB (`TTL <= 60s`), або використовуйте контрольований L3 anycast-фейловер.',
            'Перевіряйте відкликання старого маршруту DC1 через `show bgp vrf PROD_ERP ipv4 unicast` на Border Leaf під час навчань DR.'
          ]
        },
        {
          symptom: 'Регіональний заводський ЦОД на 5 стійок потерпає від складності та довгого відновлення після впровадження VXLAN BGP EVPN',
          causes: [
            'Надмірне проєктування застосувало складність великого ЦОД (EVPN/Multi-Site) до малого майданчика (<6 стійок) без автоматизації NOC.',
            'Інженери Tier-1 не мають навичок тріажу маршрутів EVPN Type-2/Type-5 і NVE VTEP.'
          ],
          resolution: [
            'Стандартизуйте малі регіональні заводи (<6 стійок) на згорнутій парі Nexus 9300 vPC із простими SVI та L3 BGP виходом у WAN.',
            'Залиште Spine-Leaf Clos і VXLAN EVPN для головних хабів, де кількість стійок, East-West і зрілість команди виправдовують ускладнення control plane.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли згорнута пара з двох комутаторів Nexus vPC краща за повноцінну фабрику Spine-Leaf?',
          a: 'B1-B2: Для малих дата-центрів до 5–6 стійок, де купівля окремих комутаторів Spine марнує бюджет, юніти та зусилля на супровід. Деталі Senior: Згорнута пара високощільних Nexus 93180YC-FX3 або 93360YC-FX2 у vPC чисто закриває двопідключений доступ, SVI та L3 стик із WAN/фаєрволами за мінімального CapEx, меншої кількості оптики та простої підтримки Tier-1.',
          difficulty: 'Foundation'
        },
        {
          q: 'Чому для 10-стійкового ЦОД безперервного виробництва ERP варто обрати 4 Spine замість 2 Spine?',
          a: 'B1-B2: Із 4 Spine виведення одного Spine на оновлення забирає лише 25% пропускної здатності замість 50%. Деталі Senior: На виробництві 24/7 зі стислими вікнами змін 2-Spine фабрика втрачає половину бісекційної смуги (`3:1` стає `6:1`, а `6:1` — `12:1`) під час патчингу, залишаючись без запасу проти другого збою. Архітектура з 4 Spine плавно деградує лише з `3:1` до `4:1` у режимі N+1.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Як правильно зʼєднати DC1 (основний ERP) і DC2 (DR + Backup) на підприємстві з двома дата-центрами?',
          a: 'B1-B2: Зʼєднуйте їх маршрутизацією Layer 3 з окремими VRF/QoS для реплікації ERP і бекапів, а не розтягуйте Layer 2 VLAN між майданчиками. Деталі Senior: Зберігайте DC1 та DC2 повністю автономними доменами control plane та L2 (ніколи не розтягуйте vPC через DCI). Маршрутизуйте між майданчиками через eBGP на Border Leaf, розділяйте `PROD_ERP` і `BACKUP_REPL` за допомогою VRF/QoS і виконуйте DR через DNS/GSLB або кероване перемикання маршрутів.',
          difficulty: 'Senior'
        },
        {
          q: 'Які критерії визначають, чи варто середньому ЦОД (10–20 стійок) залишатися на Pure L3/vPC Leaf-Spine або переходити на VXLAN BGP EVPN?',
          a: 'B1-B2: Впроваджуйте VXLAN EVPN лише тоді, коли додаткам реально потрібна незмінна IP-адреса в різних стійках або масштабна мультитенантність VRF. Деталі Senior: VXLAN BGP EVPN додає NVE VTEP, route-target, діагностику Type-2/Type-5 і суворий MTU 9216 усюди. Якщо сервери приймають локальні підмережі стійок або кластери поміщаються в одну vPC-пару, Pure L3 Leaf-Spine суттєво знижує MTTR, залишаючи те саме залізо Nexus 9300/9500 готовим до EVPN у майбутньому.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторна: Архітектурний захист моделі 2-ЦОД (Виробництво + ERP + Backup + DR)',
        objectives: [
          'Обґрунтувати вибір архітектури Nexus 9000 для Small/Medium/Large за стійками, смугою й операційними критеріями',
          'Спроєктувати ізольовану за відмовами топологію 2-ЦОД для виробництва + ERP + DR'
        ],
        steps: [
          'Розрахуйте DC1 (12 обчислювальних/сховищних стійок, 24/7 ERP) і DC2 (4 стійки DR/бекапу): вкажіть кількість Spine, моделі Leaf, пару Border Leaf і коефіцієнт oversubscription.',
          'Задайте розділення VRF та QoS на лінках DCI (`PROD_ERP`, `BACKUP_REPL`, `OOB_MGMT`) і поясніть, чому розтягнутий vPC між DC1 і DC2 відхилено.',
          'Складіть 5-кроковий детермінований чек-лист перемикання на DR і зворотного відкату.'
        ]
      }
    },
    {
      title: 'Dobór architektury dla małych, średnich i dużych korporacyjnych centrów danych',
      designBrief:
        'Zsyntetyzuj dobór platform, warstw topologii, oversubscription oraz izolacji domen awarii dla małych, średnich i dużych DC — wraz z pełnym uzasadnieniem projektu Dual-DC dla zakładu produkcyjnego z ERP, backupem i DR.',
      overview:
        'Architekci poziomu Principal unikają zarówno przewymiarowania małych lokalizacji, jak i niedoszacowania rdzeni wielolokalizacyjnych. Wybór właściwej topologii **Cisco Nexus 9000** zależy od liczby szaf, gęstości ruchu East-West storage, tolerancji okien serwisowych oraz celów RPO/RTO dla Disaster Recovery. W skalach **Małej (<6 szaf)**, **Średniej (6–24 szaf)** i **Dużej (>24 szaf)** — a szczególnie dla przedsiębiorstwa **Dual-DC (Produkcja + ERP + Backup + DR)** — każda decyzja równoważy CapEx, izolację awarii i prostotę utrzymania.',
      keyConcepts: [
        {
          term: 'Małe DC (<6 szaf / zwinięty rdzeń vPC)',
          detail: 'Dla 1–5 szaf serwerowych (regionalny zakład lub lokalne DC) zwinięta para gęstych przełączników Nexus 93180YC-FX3 lub 93360YC-FX2 w **vPC** obsługuje równocześnie dostęp ToR/MoR do serwerów i styk L3 z WAN/firewallami — eliminując osobne Spine, tnąc CapEx i upraszczając utrzymanie.'
        },
        {
          term: 'Średnie DC (6–24 szaf / 2-warstwowy Spine-Leaf)',
          detail: 'Powyżej ~6 szaf wdraża się czysty **2-warstwowy Spine-Leaf Clos**: **2 lub 4 Spine** (32/64-portowe 100G Nexus 9332C/9364C), pary ToR **Leaf** w vPC na szafę (oversubscription 3:1 lub 2:1) oraz dedykowane **Border Leaf** do WAN/SD-WAN/NGFW. VXLAN BGP EVPN dokłada się tylko przy twardym wymogu mobilności podsieci między szafami.'
        },
        {
          term: 'Duże DC (>24 szaf / Multi-Pod i wyspecjalizowane Leaf)',
          detail: 'Przy 24–100+ szafach stosuje się **4–8 Spine** (100G/400G) z **VXLAN BGP EVPN**, wydzielone **Compute Leaf**, **Storage Leaf** (oversubscription 1:1 lub 1.5:1) oraz **Border/Service Leaf**, a po przekroczeniu radixu pojedynczego Spine — Multi-Pod lub Super-Spine.'
        }
      ],
      architectureDetails: [
        {
          title: 'Uzasadnienie architektury Dual-DC: Produkcja + ERP + Backup + DR',
          detail: 'W przedsiębiorstwie produkcyjnym z dwoma DC (DC1 Podstawowa produkcja ERP/MES + DC2 Ciepły/Aktywny DR + Zdalny Backup) **DC1** działa na 4-Spine średnim Clos (`N+1` serwis w oknach weekendowych, `<=4:1` po degradacji), a **DC2** na dopasowanym 2-Spine Clos lub zwiniętej parze vPC pod DR i przyjmowanie backupów. **Kluczowa zasada: zero rozciągniętego L2/vPC między DC1 a DC2** — DCI wykorzystuje trasowane **eBGP na redundantnym WAN/ciemnym włóknie** wraz z DNS/GSLB lub deterministycznym przełączaniem tras L3 DR.'
        },
        {
          title: 'Budżetowanie pasma dla backupu i replikacji',
          detail: 'Replikacja baz danych ERP (`RPO < 15 min`) i nocne kopie VM przez DCI bezpośrednio konkurują z bieżącym ruchem fabryk MES. Odizoluj replikację i backupy w osobnych VRF lub klasach QoS DSCP na Border Leaf oraz włącz kształtowanie WAN, aby okna backupowe nigdy nie dławiły przesyłania logów baz ERP.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail: 'Nigdy nie wdrażaj złożonego fabryku VXLAN EVPN Multi-Site w 4-szafowej serwerowni zakładowej ani w małym zespole bez automatyzacji tylko dla modnego stosu technologicznego, i nigdy nie rozciągaj jednej domeny vPC między DC1 i DC2, aby uniknąć aktualizacji DNS przy DR — wspólny split-brain i zasięg broadcastu zagrażają całemu systemowi ERP.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail: 'Weryfikuj architekturę DR kwartalnymi ćwiczeniami w izolowanym VRF: przygotuj przełączniki BGP Local-Pref/AS-Path na Border Leaf w DC1 i DC2, testuj osiągalność ERP z pilotażowego VLAN-u zakładu oraz utrzymuj gotowe skrypty wycofania BGP `route-map`, przywracające pierwotny routing na DC1 w mniej niż 60 sekund.'
        }
      ],
      cliTitles: [
        'Trasowany DCI na Border Leaf DC1/DC2 i priorytetyzacja VRF ERP (Simulated evidence)',
        'Podsumowanie gotowości dobranej architektury korporacyjnego DC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp vrf PROD_ERP ipv4 unicast summary` potwierdza czysty peering L3 DCI (`192.0.2.2`) odseparowany od `BACKUP_REPL` (`198.51.100.2`), podczas gdy DC1 i DC2 prowadzą całkowicie niezależne domeny vPC i BGP bez rozciągniętego Layer 2.',
      comparisonTable: {
        title: 'Macierz doboru architektury korporacyjnych centrów danych',
        headers: ['Poziom / Skala', 'Zalecana topologia', 'Platformy Spine / Leaf', 'Granica L2/L3', 'Model Dual-DC / DR'],
        rows: [
          ['Małe (<6 szaf)', 'Zwinięta para vPC Core/ToR', '2 × Nexus 93180YC-FX3 / 93360YC-FX2', 'Lokalne vPC SVI + HSRP', 'Trasowany L3 WAN/DCI do DR'],
          ['Średnie (6–24 szaf)', '2-warstwowy Spine-Leaf + Border Leaf', '2–4 Spine (9332C/9364C) + Leaf 93180YC-FX3', 'Lokalne L3 szafy lub VXLAN EVPN', 'Niezależne DC1/DC2 BGP + GSLB/DR'],
          ['Duże (>24 szaf)', '4–8 Spine Clos / Multi-Pod EVPN', '9364C/9332D/9508 Spine + Compute/Storage Leaf', 'VXLAN BGP EVPN Anycast GW', 'EVPN Multi-Site (BGW) lub L3 DCI'],
          ['Dual-DC Prod + ERP + DR', 'DC1: 4-Spine Clos; DC2: 2-Spine/Zwinięty', '9332C Spine + 93180YC-FX3 Compute/Border', 'Brak rozciągniętego vPC przez DCI', 'Separacja ERP i Backup przez VRF + QoS']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Podczas testu DR terminale MES w fabryce zawieszają się, próbując komunikacji ze starymi adresami ARP/MAC z DC1',
          causes: [
            'Poprzedni projekt częściowo rozciągał L2 przez DCI lub utrzymywał zbyt długie TTL pamięci podręcznej ARP/DNS.',
            'DC1 i DC2 jednocześnie rozgłaszały nakładające się prefiksy `/24` bez czystego wycofania tras w BGP.'
          ],
          resolution: [
            'Zastąp rozciągnięte L2 osobnymi podsieciami L3 DC1 (`10.100.10.0/24`) i DC2 (`10.200.10.0/24`) za niskim TTL DNS/GSLB (`TTL <= 60s`) lub kontrolowanym przełączeniem anycast L3.',
            'Weryfikuj wycofanie starych tras DC1 przez `show bgp vrf PROD_ERP ipv4 unicast` na Border Leaf podczas testów DR.'
          ]
        },
        {
          symptom: 'Regionalne DC zakładu o 5 szafach cierpi na wysoką złożoność i długi czas naprawy po wdrożeniu VXLAN BGP EVPN',
          causes: [
            'Przeinżynierowanie zastosowało złożoność dużego DC (EVPN/Multi-Site) w małej lokalizacji (<6 szaf) bez automatyzacji NOC.',
            'Zespół Tier-1 nie ma przeszkolenia z diagnostyki tras EVPN Type-2/Type-5 i NVE VTEP.'
          ],
          resolution: [
            'Ustandaryzuj małe zakłady regionalne (<6 szaf) na zwiniętej parze Nexus 9300 vPC z prostymi SVI i stykiem L3 BGP do WAN.',
            'Zarezerwuj Spine-Leaf Clos i VXLAN EVPN dla głównych hubów, gdzie skala szaf, ruch East-West i dojrzałość zespołu uzasadniają ten control plane.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy zwinięta para dwóch przełączników Nexus vPC jest lepsza od pełnego fabryku Spine-Leaf?',
          a: 'B1-B2: W małych centrach danych poniżej ok. 5–6 szaf, gdzie zakup osobnych przełączników Spine marnuje budżet, miejsce w szafie i czas utrzymania. Szczegóły Senior: Zwinięta para gęstych Nexus 93180YC-FX3 lub 93360YC-FX2 w vPC czysto obsługuje dostęp dual-homed, bramy SVI oraz styk L3 z WAN/firewallami przy minimalnym CapEx, mniejszej liczbie wkładek i prostej obsłudze Tier-1.',
          difficulty: 'Foundation'
        },
        {
          q: 'Dlaczego w 10-szafowym centrum danych dla zakładu produkcyjnego ERP 24/7 warto wybrać 4 Spine zamiast 2 Spine?',
          a: 'B1-B2: Przy 4 Spine wyłączenie jednego Spine na aktualizację zabiera tylko 25% przepustowości zamiast 50%. Szczegóły Senior: W środowisku 24/7 z krótkimi oknami serwisowymi fabryk z 2 Spine traci połowę pasma bisekcyjnego (`3:1` skacze na `6:1`, a `6:1` na `12:1`) podczas łatania, nie zostawiając marginesu na drugą awarię. Układ 4-Spine degraduje płynnie z `3:1` do `4:1` w trybie N+1.',
          difficulty: 'Intermediate'
        },
        {
          q: 'Jak połączyć DC1 (podstawowy ERP) i DC2 (DR + Backup) w przedsiębiorstwie produkcyjnym z dwoma centrami danych?',
          a: 'B1-B2: Połącz je routingiem Layer 3 z osobnymi VRF/QoS dla replikacji ERP i backupów zamiast rozciągać VLAN-y Layer 2 między lokalizacjami. Szczegóły Senior: Utrzymuj DC1 i DC2 jako w pełni autonomiczne domeny control plane i L2 (nigdy nie rozciągaj vPC przez DCI). Trasuj między ośrodkami przez eBGP na Border Leaf, rozdziel `PROD_ERP` oraz `BACKUP_REPL` przez VRF i kształtowanie QoS, a przełączenie DR realizuj przez DNS/GSLB lub kontrolowaną zmianę tras L3.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie kryteria decydują o tym, czy średnie DC (10–20 szaf) powinno zostać przy Pure L3/vPC Leaf-Spine, czy wdrożyć VXLAN BGP EVPN?',
          a: 'B1-B2: Wdróż VXLAN EVPN wyłącznie wtedy, gdy aplikacje naprawdę wymagają tego samego adresu IP w różnych szafach albo masowej wielodostępności VRF. Szczegóły Senior: VXLAN BGP EVPN wprowadza NVE VTEP, route-targets, diagnostykę Type-2/Type-5 i rygor MTU 9216 wszędzie. Jeśli serwery akceptują podsieci lokalne dla szafy lub klastry mieszczą się w jednej parze vPC, Pure L3 Leaf-Spine wyraźnie skraca MTTR, pozostawiając ten sam sprzęt Nexus 9300/9500 gotowy na EVPN w przyszłości.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Laboratorium: Obrona architektury Dual-DC (Produkcja + ERP + Backup + DR)',
        objectives: [
          'Uzasadnić dobór architektury Nexus 9000 dla Small/Medium/Large na podstawie liczby szaf, pasma i kryteriów operacyjnych',
          'Zaprojektować odizolowaną od awarii topologię Dual-DC dla produkcji, ERP i DR'
        ],
        steps: [
          'Zwymiaruj DC1 (12 szaf compute/storage, ERP 24/7) oraz DC2 (4 szafy DR/backup): wskaż liczbę Spine, modele Leaf, parę Border Leaf i współczynnik oversubscription.',
          'Określ separację VRF i QoS na łączach DCI (`PROD_ERP`, `BACKUP_REPL`, `OOB_MGMT`) i wyjaśnij, dlaczego odrzucono rozciągnięty vPC między DC1 a DC2.',
          'Zapisz 5-etapową deterministyczną listę kontrolną przełączenia DR i wycofania.'
        ]
      }
    }
  );
})();
