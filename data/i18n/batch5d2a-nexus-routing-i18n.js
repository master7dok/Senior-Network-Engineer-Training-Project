// Batch 5D.2A Cisco Nexus, NX-OS & Data Center Expert Masterclass — Module F (12 Topics) Localization
// Complete Ukrainian (uk) and Polish (pl) overlays safely merged via ??= and regSub/regTopic.
// Preserves all CLI commands, config stanzas, protocol acronyms, RFCs, IP/MAC addresses & (Simulated evidence) labels.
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
    'nexus-l3-underlay',
    {
      name: 'Інженерія маршрутизації Layer 3 та Underlay у Data Center',
      summary:
        'Архітектура Layer 3 у NX-OS: маршрутизовані порти проти SVI і сабінтерфейсів, ізоляція VRF/VRF-Lite, статична маршрутизація та рекурсивне визначення next-hop, underlay OSPF і eBGP/iBGP Spine-Leaf, апаратне пересилання ECMP, HSRP і dual-active FHRP у vPC, операційні нюанси BFD, адресація /30//31 і Loopback, а також траблшутинг від RIB до ASIC.'
    },
    {
      name: 'Inżynieria routingu Layer 3 i Underlay w Data Center',
      summary:
        'Architektura Layer 3 w NX-OS: porty trasowane vs SVI i subinterfejsy, izolacja VRF/VRF-Lite, routing statyczny i rekurencyjne rozwiązywanie next-hop, underlay OSPF i eBGP/iBGP Spine-Leaf, sprzętowe przekazywanie ECMP, HSRP oraz dual-active FHRP w vPC, aspekty operacyjne BFD, adresacja /30//31 i Loopback oraz diagnostyka od RIB do ASIC.'
    }
  );

  // =========================================================================
  // 1. nx5d2a-l3-routed-vs-switched-ports
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-routed-vs-switched-ports',
    {
      title: 'Маршрутизовані порти (no switchport) проти комутованих портів і сабінтерфейсів у NX-OS',
      designBrief:
        'Оцініть моделі інтерфейсів Layer 3 у Cisco NX-OS — виділені маршрутизовані порти (no switchport), L3-сабінтерфейси dot1Q та комутовані транкові порти з SVI — за виділенням внутрішніх VLAN, ізоляцією STP та апаратним пересиланням ASIC.',
      overview:
        'У **Cisco NX-OS** порти Nexus 9000 за замовчуванням працюють у режимі Layer 2 `switchport`, якщо їх явно не перевести через `no switchport` або глобально не вимкнути `system default switchport`. Вибір між виділеним **маршрутизованим фізичним/Port-Channel інтерфейсом**, **L3-сабінтерфейсом** IEEE 802.1Q (`Ethernet1/x.y`) або L2-транком із **SVI** (`interface Vlan<N>`) безпосередньо визначає домени відмов STP, споживання внутрішніх VLAN (`3968–4094`), масштаб MAC/ARP і ризик витоку широкомовного трафіку.',
      keyConcepts: [
        {
          term: 'Виділення внутрішніх VLAN для маршрутизованих портів',
          detail:
            'Навіть коли інтерфейс працює як чистий порт Layer 3 через `no switchport`, ASIC Nexus Cloud Scale внутрішньо привʼязують його до прихованого VLAN із зарезервованого пулу (за замовчуванням `3968–4094`). Інженери повинні уникати виділення користувацьких VLAN у цьому діапазоні, якщо `system vlan <start> reserve` не було змінено при початковому розгортанні.'
        },
        {
          term: 'Ізоляція STP та межа широкомовного домену',
          detail:
            'Маршрутизований порт (`no switchport`) або маршрутизований сабінтерфейс (`encapsulation dot1q <vid>`) ніколи не запускає Spanning Tree Protocol і не розсилає L2 BUM-трафік через лінк. Натомість L2-транк із SVI бере участь у STP для кожного дозволеного VLAN і піддає SVI впливу широкомовних штормів L2.'
        },
        {
          term: 'Тегування сабінтерфейсів і масштабування Port-Channel',
          detail:
            'L3-сабінтерфейси (`interface Ethernet1/1.100` або `port-channel10.100`) вимагають `no switchport` на батьківському інтерфейсі та `encapsulation dot1q <vid>` на кожному сабінтерфейсі, що забезпечує чисте розділення VRF-Lite поверх одного 100G-аплінка без створення загальнокомутаторних L2 VLAN.'
        }
      ],
      architectureDetails: [
        {
          title: 'Батьківський інтерфейс і успадкування MTU',
          detail:
            'У NX-OS Jumbo MTU (`mtu 9216`), налаштований на батьківському маршрутизованому інтерфейсі, успадковується дочірніми сабінтерфейсами, якщо не перевизначений у межах максимуму батьківського порту. Перевіряйте апаратне програмування та призначення внутрішнього VLAN командами `show interface Ethernet1/1`, `show vlan internal usage` і `show ip interface brief`.'
        },
        {
          title: 'Маршрутизовані Port-Channel проти L2-транків',
          detail:
            'При обʼєднанні кількох spine-аплінків у маршрутизований Port-Channel застосовуйте `no switchport` на портах-учасниках до `channel-group <id> mode active` і дублюйте `no switchport` на `interface port-channel<id>`. Змішування L2 `switchport` і L3 `no switchport` учасників в одному Port-Channel викликає негайну апаратну відмову агрегації.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: перемикання активного порту між `switchport` і `no switchport` негайно видаляє всі налаштування L2 VLAN/транку або L3 IP/OSPF/BGP на цьому інтерфейсі й спричиняє коротке переривання лінка. Перед виконанням `no switchport` на робочому аплінку перевірте вільні слоти в `show vlan internal usage` і переконайтеся, що жоден SVI не покладається на цей порт як єдиний транк пересилання.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-l3-port-chg` і збережіть `show running-config interface Ethernet1/1` перед зміною режиму порту. Якщо маршрутизація не піднімається після переходу на `no switchport` або додавання сабінтерфейсів, атомарно відновіть попередній стан через `rollback running-config checkpoint pre-l3-port-chg` або вимкніть мігрований сабінтерфейс і поверніть `switchport`.'
        }
      ],
      cliTitles: [
        'Маршрутизований spine-аплінк і L3-сабінтерфейс 802.1Q у NX-OS (Simulated evidence)',
        'Перевірка внутрішніх VLAN, режиму порту та інкапсуляції L3 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 switchport` підтверджує `Switchport: Disabled` (маршрутизований режим), `show vlan internal usage` відображає привʼязку `Ethernet1/49` до внутрішнього VLAN у діапазоні `3968–4094`, а `show ip interface brief` показує `Ethernet1/49` (`10.255.1.0/31`) та `Ethernet1/50.101` (`172.16.101.1/30`) у стані `protocol-up/link-up/admin-up`.',
      comparisonTable: {
        title: 'Порівняння моделей L3-інтерфейсів у NX-OS',
        headers: ['Інженерний критерій', 'Маршрутизований порт (no switchport)', 'L3-сабінтерфейс (Eth1/x.y)', 'Комутований транк + SVI (VlanN)'],
        rows: [
          ['Участь у STP', 'Відсутня (чиста L3 P2P межа)', 'Відсутня (L3 інкапсуляція dot1Q)', 'Повний Rapid-PVST+/MST для кожного VLAN'],
          ['Споживання внутрішніх VLAN', '1 внутрішній VLAN із 3968–4094', '1 внутрішній VLAN на кожен сабінтерфейс', 'Використовує явний VLAN ID (1–3967)'],
          ['L2-комутація між багатьма хостами', 'Ні (один P2P L3 сусід)', 'Ні (лише L3-сусідство на VLAN)', 'Так (множинні access/trunk хости)'],
          ['Масштабованість VRF-Lite', '1 VRF на фізичний лінк/LAG', 'Висока (багато VRF поверх 1 аплінка)', 'Потребує загальнокомутаторного VLAN + SVI'],
          ['Радіус ураження відмови', 'Ізольований одним L3-лінком', 'Ізольований сабінтерфейсом / лінком', 'Охоплює весь L2-домен трансляції']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сабінтерфейс Ethernet1/50.101 залишається down/down або відхиляє IP-конфігурацію після створення',
          causes: [
            'Батьківський інтерфейс Ethernet1/50 досі в режимі `switchport` за замовчуванням або адміністративно `shutdown`.',
            'VLAN ID 101 в інкапсуляції конфліктує з уже налаштованим глобальним Layer 2 `vlan 101`, що передає комутований трафік на тому ж порту.'
          ],
          resolution: [
            'Перевірте через `show interface Ethernet1/50 switchport`, що режим вимкнено (`no switchport`) і батьківський лінк `up/up`.',
            'Переконайтеся, що `encapsulation dot1q 101` не перетинається з активним L2-транковим VLAN на тому самому фізичному порту; приберіть конфліктні L2 VLAN з маршрутизованого порту.'
          ]
        },
        {
          symptom: 'Створення маршрутизованого порту або сабінтерфейсу завершується помилкою вичерпання внутрішніх VLAN',
          causes: [
            'Забагато маршрутизованих портів/сабінтерфейсів перевищили стандартний блок із 128 внутрішніх VLAN (`3968–4094`).',
            'Підприємство мігрувало користувацькі VLAN у межах `3968–4094`, або зарезервований блок перетинається з ручними VLAN.'
          ],
          resolution: [
            'Перевірте `show vlan internal usage`, щоб підрахувати виділені внутрішні VLAN і звільнити невикористовувані сабінтерфейси.',
            'Якщо потрібно >128 маршрутизованих інтерфейсів або інші діапазони, сплануйте вікно обслуговування для перенесення пулу командою `system vlan <start> reserve`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: маршрутизований spine-аплінк проти L3-сабінтерфейсу',
        objectives: [
          'Розрізнити виділення внутрішніх VLAN для інтерфейсів `no switchport` і явних користувацьких VLAN',
          'Чисто налаштувати маршрутизований `/31` P2P-інтерфейс та L3-сабінтерфейс 802.1Q'
        ],
        steps: [
          'Перегляньте `show vlan internal usage` до додавання L3-інтерфейсів, щоб зафіксувати базове споживання внутрішніх VLAN.',
          'Налаштуйте `Ethernet1/49` із `no switchport`, `mtu 9216` та `10.255.1.0/31`; переконайтеся, що STP не показує `Eth1/49`.',
          'Налаштуйте `Ethernet1/50` як маршрутизований батьківський порт із `Ethernet1/50.101` (`encapsulation dot1q 101`) та зафіксуйте призначений внутрішній VLAN ID.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому маршрутизований порт Cisco Nexus 9000 (`no switchport`) усе одно відображається в `show vlan internal usage`?',
          a: 'B1-B2: Апаратне забезпечення комутатора використовує внутрішній VLAN ID у фоновому режимі для представлення кожного L3-інтерфейсу в таблицях ASIC. Деталі Senior: Конвеєри пересилання Cloud Scale уніфікують L2- і L3-пошук навколо внутрішніх дескрипторів bridge-domain/VLAN. NX-OS автоматично виділяє ID із зарезервованого пулу `3968–4094` при кожному `no switchport` або сабінтерфейсі, не експонуючи STP чи L2-флудинг назовні.'
        },
        {
          q: 'Коли в NX-OS варто віддавати перевагу L3-сабінтерфейсу 802.1Q замість комутованого транку + SVI?',
          a: 'B1-B2: Використовуйте L3-сабінтерфейси для point-to-point VRF-Lite аплінків до фаєрволів чи WAN-маршрутизаторів, де L2-комутація не потрібна. Деталі Senior: Сабінтерфейси усувають скінченні автомати STP, вивчення MAC-адрес на лінку та розростання загальнокомутаторної бази VLAN. SVI слід залишати для багатохостових L2-сегментів (сервери/гіпервізори) або топологій vPC.'
        },
        {
          q: 'Що відбувається з наявною конфігурацією при виконанні `no switchport` на інтерфейсі, де раніше були налаштовані транкові команди?',
          a: 'B1-B2: NX-OS негайно очищає всі L2-команди switchport і trunk із цього інтерфейсу. Деталі Senior: Перемикання між режимами L2 і L3 є деструктивним на рівні станци інтерфейсу — параметри `switchport trunk allowed vlan` і STP видаляються, а зворотна зміна (`switchport`) стирає `ip address` та налаштування маршрутизації. Завжди створюйте checkpoint перед зміною режиму.'
        },
        {
          q: 'Чому NX-OS відмовляється додавати фізичний інтерфейс `no switchport` до наявного Layer 2 Port-Channel?',
          a: 'B1-B2: Усі фізичні порти-учасники в Port-Channel повинні мати точно такий самий режим Layer 2 або Layer 3, як і сам інтерфейс Port-Channel. Деталі Senior: NX-OS перевіряє паритет `switchport` до додавання учасників у апаратні таблиці LAG; змішування маршрутизованих і комутованих портів викликає негайне блокування через невідповідність типу й зриває формування LACP.'
        }
      ]
    },
    {
      title: 'Porty trasowane (no switchport) vs porty przełączane i subinterfejsy w NX-OS',
      designBrief:
        'Oceń modele interfejsów Layer 3 w Cisco NX-OS — dedykowane porty trasowane (no switchport), subinterfejsy L3 dot1Q oraz porty trunk połączone z SVI — pod kątem przydziału wewnętrznych VLAN, izolacji STP i przekazywania w ASIC.',
      overview:
        'W **Cisco NX-OS** porty Nexus 9000 domyślnie działają w trybie Layer 2 `switchport`, o ile nie zostaną jawnie przełączone przez `no switchport` lub globalnie przez wyłączenie `system default switchport`. Wybór między dedykowanym **trasowanym portem fizycznym/Port-Channel**, **subinterfejsem Layer 3** IEEE 802.1Q (`Ethernet1/x.y`) a trunkiem L2 z **SVI** (`interface Vlan<N>`) bezpośrednio determinuje domeny awarii STP, zużycie wewnętrznych VLAN (`3968–4094`), skalę MAC/ARP oraz ryzyko wycieku ruchu broadcast.',
      keyConcepts: [
        {
          term: 'Przydział wewnętrznych VLAN dla portów trasowanych',
          detail:
            'Nawet gdy interfejs działa jako czysty port Layer 3 przez `no switchport`, układy ASIC Nexus Cloud Scale wewnętrznie wiążą go z ukrytym VLAN-em z zarezerwowanej puli (domyślnie `3968–4094`). Inżynierowie muszą unikać przydzielania VLAN-ów użytkowników w tym zakresie, chyba że `system vlan <start> reserve` zmieniono przy inicjalnym wdrożeniu.'
        },
        {
          term: 'Izolacja STP i granica domeny rozgłoszeniowej',
          detail:
            'Port trasowany (`no switchport`) lub trasowany subinterfejs (`encapsulation dot1q <vid>`) nigdy nie uruchamia Spanning Tree Protocol i nie zalewa łącza ruchem L2 BUM. Z kolei trunk L2 + SVI nadal uczestniczy w STP dla każdego dozwolonego VLAN i naraża SVI na burze rozgłoszeniowe L2.'
        },
        {
          term: 'Tagowanie subinterfejsów i skalowanie Port-Channel',
          detail:
            'Subinterfejsy L3 (`interface Ethernet1/1.100` lub `port-channel10.100`) wymagają `no switchport` na interfejsie nadrzędnym oraz `encapsulation dot1q <vid>` na każdym subinterfejsie, umożliwiając czystą separację VRF-Lite na pojedynczym uplinku 100G bez tworzenia globalnych VLAN L2.'
        }
      ],
      architectureDetails: [
        {
          title: 'Interfejs nadrzędny i dziedziczenie MTU',
          detail:
            'W NX-OS Jumbo MTU (`mtu 9216`) skonfigurowane na trasowanym interfejsie nadrzędnym jest dziedziczone przez podrzędne subinterfejsy, o ile nie zostanie nadpisane w ramach maksimum portu nadrzędnego. Weryfikuj programowanie sprzętowe i przypisanie wewnętrznego VLAN poleceniami `show interface Ethernet1/1`, `show vlan internal usage` oraz `show ip interface brief`.'
        },
        {
          title: 'Trasowane Port-Channel vs trunki L2',
          detail:
            'Łącząc wiele uplinków spine w trasowany Port-Channel, ustaw `no switchport` na portach członkowskich przed `channel-group <id> mode active` i powtórz `no switchport` na `interface port-channel<id>`. Mieszanie członków L2 `switchport` i L3 `no switchport` w jednym Port-Channel powoduje natychmiastowe odrzucenie wiązki przez sprzęt.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: przełączanie aktywnego portu między `switchport` i `no switchport` natychmiast usuwa wszystkie polecenia L2 VLAN/trunk lub L3 IP/OSPF/BGP z tego interfejsu i powoduje krótkie zresetowanie łącza. Przed wykonaniem `no switchport` na produkcyjnym uplinku sprawdź wolne pozycje w `show vlan internal usage` i upewnij się, że żaden SVI nie polega na tym porcie jako jedynym trunku.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: utwórz `checkpoint pre-l3-port-chg` i zapisz `show running-config interface Ethernet1/1` przed zmianą trybu portu. Jeśli routing nie zestawi się po przejściu na `no switchport` lub dodaniu subinterfejsów, przywróć poprzedni stan atomowo przez `rollback running-config checkpoint pre-l3-port-chg` lub wyłącz zmigrowany subinterfejs i przywróć `switchport`.'
        }
      ],
      cliTitles: [
        'Trasowany uplink spine i subinterfejs L3 802.1Q w NX-OS (Simulated evidence)',
        'Weryfikacja wewnętrznych VLAN, trybu portu i enkapsulacji L3 (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Ethernet1/49 switchport` potwierdza `Switchport: Disabled` (tryb trasowany), `show vlan internal usage` przypisuje `Ethernet1/49` do wewnętrznego VLAN z puli `3968–4094`, a `show ip interface brief` wykazuje `Ethernet1/49` (`10.255.1.0/31`) i `Ethernet1/50.101` (`172.16.101.1/30`) w stanie `protocol-up/link-up/admin-up`.',
      comparisonTable: {
        title: 'Porównanie modeli interfejsów L3 w NX-OS',
        headers: ['Kryterium inżynierskie', 'Port trasowany (no switchport)', 'Subinterfejs L3 (Eth1/x.y)', 'Trunk przełączany + SVI (VlanN)'],
        rows: [
          ['Udział w STP', 'Brak (czysta granica L3 P2P)', 'Brak (enkapsulacja L3 dot1Q)', 'Pełny Rapid-PVST+/MST per VLAN'],
          ['Zużycie wewnętrznych VLAN', '1 wewnętrzny VLAN z 3968–4094', '1 wewnętrzny VLAN na subinterfejs', 'Używa jawnego VLAN ID (1–3967)'],
          ['Mostkowanie L2 wielu hostów', 'Nie (pojedyncza sesja P2P L3)', 'Nie (tylko przyległość L3 per VLAN)', 'Tak (wiele hostów access/trunk)'],
          ['Skalowalność VRF-Lite', '1 VRF na fizyczne łącze/LAG', 'Wysoka (wiele VRF przez 1 uplink)', 'Wymaga globalnego VLAN + SVI'],
          ['Promień rażenia awarii', 'Ograniczony do pojedynczego łącza L3', 'Ograniczony do subinterfejsu / łącza', 'Obejmuje całą domenę rozgłoszeniową L2']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Subinterfejs Ethernet1/50.101 pozostaje down/down lub odrzuca konfigurację IP po utworzeniu',
          causes: [
            'Interfejs nadrzędny Ethernet1/50 nadal działa w domyślnym trybie `switchport` lub jest administracyjnie `shutdown`.',
            'VLAN ID 101 w enkapsulacji koliduje ze skonfigurowanym globalnie Layer 2 `vlan 101` obsługującym ruch przełączany na tym samym porcie.'
          ],
          resolution: [
            'Sprawdź przez `show interface Ethernet1/50 switchport`, czy tryb jest wyłączony (`no switchport`) i czy łącze nadrzędne jest `up/up`.',
            'Upewnij się, że `encapsulation dot1q 101` nie nakłada się na aktywny VLAN trunku L2 na tym samym porcie fizycznym; usuń kolizyjne VLAN-y L2 z portu trasowanego.'
          ]
        },
        {
          symptom: 'Tworzenie portu trasowanego lub subinterfejsu kończy się błędem wyczerpania wewnętrznych VLAN',
          causes: [
            'Zbyt wiele portów trasowanych/subinterfejsów przekroczyło domyślny blok 128 wewnętrznych VLAN (`3968–4094`).',
            'Przedsiębiorstwo zmigrowało VLAN-y użytkowników do zakresu `3968–4094` lub pula koliduje z ręcznymi definicjami VLAN.'
          ],
          resolution: [
            'Przejrzyj `show vlan internal usage`, aby policzyć przydzielone wewnętrzne VLAN i odzyskać nieużywane subinterfejsy.',
            'Jeśli wymagane jest >128 interfejsów trasowanych lub inne zakresy, zaplanuj okno serwisowe na relokację puli poleceniem `system vlan <start> reserve`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: trasowany uplink spine vs subinterfejs L3',
        objectives: [
          'Rozróżnić przydział wewnętrznych VLAN dla interfejsów `no switchport` oraz jawnych VLAN użytkowników',
          'Czysto skonfigurować trasowany interfejs `/31` P2P i subinterfejs L3 802.1Q'
        ],
        steps: [
          'Sprawdź `show vlan internal usage` przed dodaniem interfejsów L3, aby zapisać bazowe zużycie wewnętrznych VLAN.',
          'Skonfiguruj `Ethernet1/49` z `no switchport`, `mtu 9216` i `10.255.1.0/31`; potwierdź brak `Eth1/49` w STP.',
          'Skonfiguruj `Ethernet1/50` jako port nadrzędny z `Ethernet1/50.101` (`encapsulation dot1q 101`) i odnotuj przydzielony wewnętrzny VLAN ID.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego trasowany port Cisco Nexus 9000 (`no switchport`) nadal widnieje w `show vlan internal usage`?',
          a: 'B1-B2: Sprzęt przełącznika wykorzystuje wewnętrzny VLAN ID w tle do reprezentacji każdego interfejsu L3 w tablicach ASIC. Szczegóły Senior: Potoki przekazywania Cloud Scale unifikują wyszukiwanie L2 i L3 wokół wewnętrznych deskryptorów bridge-domain/VLAN. NX-OS automatycznie przydziela ID z zarezerwowanej puli `3968–4094` przy każdym `no switchport` lub subinterfejsie, bez eksponowania STP czy zalewania L2 na zewnątrz.'
        },
        {
          q: 'Kiedy w NX-OS należy preferować subinterfejs L3 802.1Q zamiast przełączanego trunku + SVI?',
          a: 'B1-B2: Używaj subinterfejsów L3 dla uplinków point-to-point VRF-Lite do zapór lub routerów WAN, gdzie mostkowanie L2 jest zbędne. Szczegóły Senior: Subinterfejsy eliminują automaty stanów STP, uczenie tablicy MAC na łączu oraz rozrost globalnej bazy VLAN. SVI należy rezerwować dla wielohostowych segmentów L2 (serwery/hiperwizory) lub topologii vPC.'
        },
        {
          q: 'Co dzieje się z istniejącą konfiguracją po wpisaniu `no switchport` na interfejsie z wcześniejszymi poleceniami trunku?',
          a: 'B1-B2: NX-OS natychmiast usuwa z tego interfejsu wszystkie polecenia L2 switchport i trunk. Szczegóły Senior: Zmiana trybu między L2 a L3 jest destrukcyjna na poziomie sekcji interfejsu — ustawienia `switchport trunk allowed vlan` i STP znikają, a zmiana odwrotna (`switchport`) usuwa `ip address` i konfigurację routingu. Zawsze wykonuj checkpoint przed zmianą trybu.'
        },
        {
          q: 'Dlaczego NX-OS odrzuca dodanie fizycznego interfejsu `no switchport` do istniejącego Port-Channel Layer 2?',
          a: 'B1-B2: Wszystkie fizyczne porty członkowskie w Port-Channel muszą mieć dokładnie ten sam tryb Layer 2 lub Layer 3 co sam interfejs Port-Channel. Szczegóły Senior: NX-OS weryfikuje zgodność `switchport` przed dodaniem portów do sprzętowych tablic LAG; mieszanie portów trasowanych i przełączanych wywołuje natychmiastowe zawieszenie i blokuje zestawienie LACP.'
        }
      ]
    }
  );

  // =========================================================================
  // 2. nx5d2a-l3-svi-architecture
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-svi-architecture',
    {
      title: 'Архітектура SVI: feature interface-vlan, ip redirects, no autostate та апаратна суміжність ARP',
      designBrief:
        'Опануйте життєвий цикл активації Switch Virtual Interface (SVI) у NX-OS, вимкнення autostate, приглушення ICMP redirect та програмування ARP/adjacency в ASIC Cloud Scale для багатохостових серверних підмереж.',
      overview:
        '**Switch Virtual Interface (SVI)** (`interface Vlan<N>`) виступає шлюзом за замовчуванням Layer 3 та межею між-VLAN маршрутизації для робочих навантажень усередині VLAN Nexus. На відміну від кампусного IOS, де синтаксис `interface Vlan` доступний одразу, NX-OS вимагає `feature interface-vlan`, застосовує суворі правила **Autostate**, спирається на апаратне програмування **ARP-to-Adjacency** в ASIC Cloud Scale і потребує вимкнення **ICMP redirects** (`no ip redirects`) для захисту CPU (CoPP) і запобігання аномаліям шлюзу.',
      keyConcepts: [
        {
          term: 'feature interface-vlan і скінченний автомат Autostate',
          detail:
            'Без `feature interface-vlan` NX-OS відхиляє CLI `interface Vlan<N>`. Після створення SVI лишається в `line protocol down (Autostate)`, доки `vlan <N>` не існує в стані `active` і щонайменше один порт із цим VLAN не перебуває в STP `FWD`. Команда `no autostate` примусово піднімає SVI в `up/up` навіть без активних портів (якщо сам VLAN активний).'
        },
        {
          term: 'Вимкнення ip redirects на SVI у Data Center',
          detail:
            'Коли хост надсилає трафік на SVI, який маршрутизує його назад у *ту саму* підмережу SVI (типово для фаєрволів чи балансувальників), `ip redirects` змушує площину керування генерувати ICMP Redirect (`Type 5`). У сучасних ЦОД Cisco рекомендує `no ip redirects` для захисту CoPP CPU, уникнення отруєння кешу маршрутів хостів та конфліктів FHRP/vPC.'
        },
        {
          term: 'Апаратне пересилання та програмування суміжності ARP',
          detail:
            'Коли SVI визначає підключений хост через ARP (`RFC 826`), NX-OS програмує `/32` запис суміжності безпосередньо в таблицю L3 host/adjacency ASIC Cloud Scale (`show ip arp` + `show forwarding adjacency`). Наступні пакети комутуються на лінійній швидкості в залізі без передачі на CPU.'
        }
      ],
      architectureDetails: [
        {
          title: 'Порядок створення SVI та призначення MAC',
          detail:
            'Усі SVI на комутаторі Nexus спільно використовують системний MAC шасі (`show interface Vlan100 | include Hardware`), якщо не задано інший `mac-address` або віртуальний MAC FHRP. Завжди створюйте `vlan <N>` (`state active`, `no shutdown`) перед або разом із `interface Vlan<N>` для коректного виділення апаратних таблиць.'
        },
        {
          title: 'Узгодження MTU між L2 і L3',
          detail:
            'Параметр `mtu` на SVI (за замовчуванням `1500`) має відповідати фізичним L2-портам (`mtu 9216`) при маршрутизації jumbo-кадрів між серверними VLAN. Якщо `interface Vlan100` лишається на `1500`, коли хости шлють `9000`-байтні кадри між підмережами, NX-OS фрагментує або відкидає пакети `DF=1` з ICMP `Frag Needed`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: застосування `no autostate` на SVI на ізольованому ToR-комутаторі зберігає анонс його `/24` connected-маршруту в OSPF/BGP навіть коли всі серверні порти впали, створюючи чорну діру для вхідного трафіку, якщо хост підключений ще десь. Крім того, `no feature interface-vlan` видаляє абсолютно всі секції `interface Vlan<N>` на комутаторі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-svi-chg` перед зміною `no autostate`, `mtu` або `ip redirects` на робочих SVI. Якщо хости втрачають звʼязок зі шлюзом або маршрутизація анонсує порожній префікс SVI, поверніть `autostate` під `interface Vlan<N>` або виконайте `rollback running-config checkpoint pre-svi-chg`.'
        }
      ],
      cliTitles: [
        'Захищене налаштування SVI у Data Center на NX-OS (Simulated evidence)',
        'Перевірка активності SVI, Autostate та апаратної суміжності ARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Vlan100` звітує `Vlan100 is up, line protocol is up` із `MTU 9216`, `show ip interface Vlan100` показує `IP redirects: disabled`, а `show ip arp` і `show forwarding adjacency` відображають визначені MAC-адреси хостів, запрограмовані в апаратні таблиці.',
      comparisonTable: {
        title: 'Режими SVI Autostate у NX-OS та операційний вплив',
        headers: ['Налаштування', 'Умова підняття SVI', 'Вплив на анонс у IGP/BGP', 'Рекомендований сценарій ЦОД'],
        rows: [
          ['autostate (за замовч.)', 'VLAN active + >=1 порт пересилання в STP FWD', 'Маршрут автоматично знімається при падінні всіх портів VLAN', 'Стандартні шлюзи серверних/клієнтських VLAN'],
          ['no autostate', 'VLAN існує та active/no shutdown (навіть за 0 FWD-портів)', 'Маршрут залишається в RIB/IGP/BGP', 'Стендовий тест або ізольований транзит з обережністю']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SVI interface Vlan100 має статус admin up, але line protocol down (Autostate) попри підключені сервери',
          causes: [
            'VLAN 100 відсутній у базі VLAN, перебуває в `state suspend` або вимкнений (`shutdown` під `vlan 100`).',
            'Усі порти access/trunk із VLAN 100 знаходяться в STP `BLK` або виключають VLAN 100 зі списку `switchport trunk allowed vlan`.'
          ],
          resolution: [
            'Виконайте `show vlan id 100` для перевірки статусу `active` та наявності хоча б одного порту пересилання.',
            'Перевірте `show spanning-tree vlan 100` на наявність порту в `FWD` і впевніться, що `no shutdown` задано і в `vlan 100`, і в `interface Vlan100`.'
          ]
        },
        {
          symptom: 'Високі втрати CoPP glean/redirect на CPU та періодичні затримки при маршрутизації між фаєрволом і серверами в одному SVI',
          causes: [
            'На SVI увімкнено `ip redirects`, що змушує NX-OS піднімати транзитний трафік на CPU і генерувати ICMP Redirect.',
            'Невизначені IP-адреси в межах `/24` запускають постійний ARP gleaning проти лімітів CoPP.'
          ],
          resolution: [
            'Застосуйте `no ip redirects` на всіх SVI у Data Center (`interface Vlan<N>`).',
            'Перевірте `show policy-map interface control-plane` на втрати `glean` чи `redirect` та приберіть сканування недосяжних адрес.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: перевірка SVI Autostate та апаратної суміжності ARP',
        objectives: [
          'Простежити перехід SVI зі стану `down (Autostate)` у `up/up` при переході порту в STP `FWD`',
          'Перевірити встановлення апаратної суміжності для ARP-запису підключеного хоста'
        ],
        steps: [
          'Увімкніть `feature interface-vlan`, створіть `vlan 100` та `interface Vlan100` без активних портів; зафіксуйте стан `show interface Vlan100`.',
          'Підніміть порт доступу у `vlan 100` (або транк із `100`) і переконайтеся, що `Vlan100` перейшов у `up/up`.',
          'Налаштуйте `no ip redirects`, пропінгуйте хост (`10.100.10.50`) та порівняйте `show ip arp` із `show forwarding adjacency`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому SVI у NX-OS залишається в стані `line protocol down` навіть після налаштування `no shutdown` і `ip address`?',
          a: 'B1-B2: За замовчуванням NX-OS Autostate тримає SVI вимкненим, доки хоча б один порт у цьому VLAN не почне активно пересилати трафік. Деталі Senior: Щоб не анонсувати недосяжну підмережу в OSPF чи BGP, SVI вимагає активного `vlan <N>` і щонайменше одного порту (або vPC peer-link із цим VLAN) у стані STP `FWD` — якщо не застосовано `no autostate`.'
        },
        {
          q: 'Чому `no ip redirects` є стандартом для Data Center SVI на комутаторах Nexus?',
          a: 'B1-B2: Надсилання ICMP redirect піднімає транзитний трафік на CPU комутатора й може збивати з пантелику хости або фаєрволи в спільному сегменті. Деталі Senior: Коли трафік входить і виходить через той самий SVI (наприклад, hairpin через inline-пристрій), генерація ICMP Redirect витрачає квоти CoPP, розкриває топологію й конфліктує з семантикою віртуальних MAC FHRP/vPC.'
        },
        {
          q: 'Що станеться з наявними SVI, якщо інженер випадково виконає `no feature interface-vlan`?',
          a: 'B1-B2: NX-OS негайно видалить усі секції `interface Vlan` і зупинить усю маршрутизацію SVI на комутаторі. Деталі Senior: Вимкнення будь-якого `feature` у NX-OS зносить відповідний стан демона і повʼязані блоки конфігурації без збереження в `running-config`. Відновлення потребує повторного ввімкнення `feature interface-vlan` і відкату до збереженого checkpoint.'
        },
        {
          q: 'Як ASIC Nexus Cloud Scale уникає передачі кожного маршрутизованого пакета на CPU після першого визначення ARP?',
          a: 'B1-B2: Щойно ARP визначає MAC-адресу хоста, NX-OS записує апаратну суміжність у таблицю пересилання ASIC. Деталі Senior: Перший пакет до невідомого підключеного хоста потрапляє на суміжність `glean`, що піднімається на процес ARP CPU (`RFC 826`). Після отримання відповіді ARP NX-OS інсталює L2 rewrite-заголовок (dst-MAC, src-MAC, VLAN) у таблицю `forwarding adjacency` ASIC для маршрутизації на лінійній швидкості.'
        }
      ]
    },
    {
      title: 'Architektura SVI: feature interface-vlan, ip redirects, no autostate i sprzętowa przyległość ARP',
      designBrief:
        'Opanuj cykl aktywacji Switch Virtual Interface (SVI) w NX-OS, wyłączanie autostate, tłumienie ICMP redirect oraz programowanie ARP/adjacency w układach ASIC Cloud Scale dla wielohostowych podsieci serwerowych.',
      overview:
        '**Switch Virtual Interface (SVI)** (`interface Vlan<N>`) stanowi bramę domyślną Layer 3 oraz granicę routingu między VLAN-ami dla obciążeń wewnątrz VLAN-u Nexus. W odróżnieniu od kampusowego IOS, gdzie składnia `interface Vlan` istnieje od razu, NX-OS wymaga `feature interface-vlan`, egzekwuje ścisłe reguły **Autostate**, opiera się na sprzętowym programowaniu **ARP-to-Adjacency** w ASIC Cloud Scale i wymaga wyłączenia **ICMP redirects** (`no ip redirects`) w celu ochrony CPU (CoPP) oraz unikania anomalii bram.',
      keyConcepts: [
        {
          term: 'feature interface-vlan i automat stanów Autostate',
          detail:
            'Bez `feature interface-vlan` NX-OS odrzuca składnię `interface Vlan<N>`. Po utworzeniu SVI pozostaje w `line protocol down (Autostate)`, dopóki `vlan <N>` nie istnieje w stanie `active` i co najmniej jeden port przenoszący ten VLAN nie jest w STP `FWD`. Polecenie `no autostate` wymusza stan `up/up` nawet przy braku aktywnych portów (o ile sam VLAN jest aktywny).'
        },
        {
          term: 'Wyłączanie ip redirects na interfejsach SVI w Data Center',
          detail:
            'Gdy host wysyła ruch do SVI, który trasuje go z powrotem do *tej samej* podsieci SVI (częste przy zaporach lub load balancerach), `ip redirects` nakazuje płaszczyźnie sterowania wysyłać komunikaty ICMP Redirect (`Type 5`). W nowoczesnych centrach danych Cisco zaleca `no ip redirects`, aby chronić CoPP CPU oraz zapobiegać zatruciu tablic tras hostów i konfliktom FHRP/vPC.'
        },
        {
          term: 'Przekazywanie sprzętowe i programowanie przyległości ARP',
          detail:
            'Po rozwiązaniu adresu MAC podłączonego hosta przez ARP (`RFC 826`) NX-OS programuje wpis `/32` bezpośrednio w sprzętowej tablicy L3 host/adjacency układu ASIC Cloud Scale (`show ip arp` + `show forwarding adjacency`). Kolejne pakiety są przekazywane z pełną prędkością łącza bez angażowania CPU.'
        }
      ],
      architectureDetails: [
        {
          title: 'Kolejność tworzenia SVI i przypisanie MAC',
          detail:
            'Wszystkie SVI na przełączniku Nexus współdzielą systemowy MAC obudowy (`show interface Vlan100 | include Hardware`), chyba że ustawiono własny `mac-address` lub wirtualny MAC FHRP. Zawsze definiuj `vlan <N>` (`state active`, `no shutdown`) przed lub razem z `interface Vlan<N>` dla poprawnej alokacji tablic sprzętowych.'
        },
        {
          title: 'Spójność MTU między L2 i L3',
          detail:
            'Wartość `mtu` na SVI (domyślnie `1500`) musi być zgodna z fizycznymi portami L2 (`mtu 9216`), gdy między VLAN-ami serwerowymi trasowane są ramki jumbo. Jeśli `interface Vlan100` pozostanie na `1500` przy ruchu `9000` bajtów między podsieciami, NX-OS fragmentuje lub odrzuca pakiety `DF=1` komunikatem ICMP `Frag Needed`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: włączenie `no autostate` na SVI na odizolowanym przełączniku ToR utrzymuje rozgłaszanie podsieci `/24` do OSPF/BGP nawet wtedy, gdy wszystkie porty serwerowe padły, tworząc czarną dziurę dla ruchu przychodzącego do hostów podłączonych także w innym miejscu. Ponadto `no feature interface-vlan` usuwa wszystkie sekcje `interface Vlan<N>` na przełączniku.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: utwórz `checkpoint pre-svi-chg` przed zmianą `no autostate`, `mtu` lub `ip redirects` na aktywnych SVI. Jeśli hosty stracą dostęp do bramy lub routing ogłasza osierocony prefiks SVI, przywróć `autostate` w `interface Vlan<N>` lub wykonaj `rollback running-config checkpoint pre-svi-chg`.'
        }
      ],
      cliTitles: [
        'Utwardzona konfiguracja SVI w Data Center na NX-OS (Simulated evidence)',
        'Weryfikacja aktywności SVI, Autostate i sprzętowej przyległości ARP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show interface Vlan100` raportuje `Vlan100 is up, line protocol is up` z `MTU 9216`, `show ip interface Vlan100` wskazuje `IP redirects: disabled`, a `show ip arp` wraz z `show forwarding adjacency` pokazują rozwiązane adresy MAC hostów zaprogramowane w sprzęcie.',
      comparisonTable: {
        title: 'Tryby SVI Autostate w NX-OS i wpływ operacyjny',
        headers: ['Ustawienie', 'Warunek podniesienia SVI', 'Wpływ na rozgłaszanie w IGP/BGP', 'Zalecane zastosowanie w DC'],
        rows: [
          ['autostate (Domyślny)', 'VLAN active + >=1 port w stanie STP FWD', 'Trasa automatycznie wycofywana po awarii wszystkich portów VLAN', 'Standardowe bramy serwerowych/dostępowych VLAN-ów'],
          ['no autostate', 'VLAN istnieje i jest active/no shutdown (nawet przy 0 portów FWD)', 'Trasa pozostaje w RIB/IGP/BGP', 'Testy laboratoryjne lub izolowany tranzyt z zachowaniem ostrożności']
        ]
      },
      troubleshooting: [
        {
          symptom: 'SVI interface Vlan100 jest admin up, ale line protocol down (Autostate) mimo podłączonych serwerów',
          causes: [
            'VLAN 100 nie istnieje w bazie VLAN, jest w stanie `state suspend` lub wyłączony (`shutdown` w `vlan 100`).',
            'Wszystkie porty access/trunk przenoszące VLAN 100 są w stanie STP `BLK` albo nie dopuszczają VLAN 100 w `switchport trunk allowed vlan`.'
          ],
          resolution: [
            'Uruchom `show vlan id 100`, aby potwierdzić status `active` i obecność co najmniej jednego portu przekazującego.',
            'Sprawdź `show spanning-tree vlan 100` pod kątem portu w stanie `FWD` i upewnij się, że `no shutdown` jest ustawione zarówno w `vlan 100`, jak i `interface Vlan100`.'
          ]
        },
        {
          symptom: 'Wysokie odrzuty CoPP glean/redirect na CPU i okresowe opóźnienia przy routingu między zaporą a serwerami w tym samym SVI',
          causes: [
            'Na SVI włączono `ip redirects`, co zmusza NX-OS do kierowania pakietów na CPU i generowania komunikatów ICMP Redirect.',
            'Nierozwiązane adresy IP wewnątrz `/24` wywołują ciągły ARP gleaning uderzający w limity CoPP.'
          ],
          resolution: [
            'Zastosuj `no ip redirects` na wszystkich interfejsach SVI w centrum danych (`interface Vlan<N>`).',
            'Sprawdź `show policy-map interface control-plane` pod kątem strat `glean` lub `redirect` i ogranicz skanowanie nieosiągalnych adresów.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: weryfikacja SVI Autostate i sprzętowej przyległości ARP',
        objectives: [
          'Zaobserwować przejście SVI ze stanu `down (Autostate)` do `up/up` po wejściu portu w STP `FWD`',
          'Zweryfikować instalację sprzętowej przyległości dla wpisu ARP podłączonego hosta'
        ],
        steps: [
          'Włącz `feature interface-vlan`, utwórz `vlan 100` oraz `interface Vlan100` bez aktywnych portów; zapisz stan `show interface Vlan100`.',
          'Podnieś port dostępowy w `vlan 100` (lub trunk z `100`) i sprawdź, czy `Vlan100` przechodzi w `up/up`.',
          'Skonfiguruj `no ip redirects`, spinguj podłączonego hosta (`10.100.10.50`) i porównaj `show ip arp` z `show forwarding adjacency`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego SVI w NX-OS pozostaje w stanie `line protocol down` nawet po skonfigurowaniu `no shutdown` i `ip address`?',
          a: 'B1-B2: Domyślnie NX-OS Autostate utrzymuje SVI w stanie down, dopóki przynajmniej jeden port w tym VLAN aktywnie nie przekazuje ruchu. Szczegóły Senior: Aby nie rozgłaszać nieosiągalnej podsieci do OSPF czy BGP, SVI wymaga aktywnego `vlan <N>` oraz przynajmniej jednego portu fizycznego/Port-Channel (lub vPC peer-link przenoszącego ten VLAN) w stanie STP `FWD` — chyba że jawnie użyto `no autostate`.'
        },
        {
          q: 'Dlaczego `no ip redirects` jest standardem na interfejsach SVI w centrum danych Nexus?',
          a: 'B1-B2: Wysyłanie ICMP redirect kieruje ruch tranzytowy do CPU przełącznika i może dezorientować hosty lub zapory we wspólnym segmencie. Szczegóły Senior: Gdy ruch wchodzi i wychodzi tym samym SVI (np. hairpin przez urządzenie inline), generowanie ICMP Redirect zużywa limity CoPP, ujawnia szczegóły topologii i koliduje z wirtualnymi adresami MAC FHRP/vPC.'
        },
        {
          q: 'Co się stanie z istniejącymi SVI, jeśli inżynier przypadkowo wykona `no feature interface-vlan`?',
          a: 'B1-B2: NX-OS natychmiast usunie wszystkie sekcje `interface Vlan` i przerwie cały routing SVI na przełączniku. Szczegóły Senior: Wyłączenie funkcji `feature` w NX-OS zamyka powiązanego demona i usuwa wszystkie powiązane bloki konfiguracyjne z `running-config`. Odzyskanie wymaga ponownego włączenia `feature interface-vlan` i wycofania do zapisanego checkpointu.'
        },
        {
          q: 'W jaki sposób układ ASIC Nexus Cloud Scale unika kierowania każdego trasowanego pakietu do CPU po pierwszym zapytaniu ARP?',
          a: 'B1-B2: Gdy ARP ustali adres MAC hosta, NX-OS zapisuje wpis przyległości sprzętowej w tablicy przekazywania ASIC. Szczegóły Senior: Pierwszy pakiet do nieznanego podłączonego hosta trafia w przyległość `glean`, która kieruje go do procesu ARP w CPU (`RFC 826`). Natychmiast po nadejściu odpowiedzi ARP NX-OS instaluje nagłówek przepisania L2 (dst-MAC, src-MAC, VLAN) w tablicy `forwarding adjacency` ASIC do routingu z pełną szybkością łącza.'
        }
      ]
    }
  );

  // =========================================================================
  // 3. nx5d2a-l3-vrf-vrflite
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-vrf-vrflite',
    {
      title: 'VRF і VRF-Lite у NX-OS: vrf context, management проти tenant VRF та ризики route-leaking',
      designBrief:
        'Спроєктуйте багатоорендну ізоляцію таблиць Layer 3 на Nexus 9000 через vrf context, відокремлення management VRF, 802.1Q-транкінг VRF-Lite та запобіжники контрольованого route-leaking.',
      overview:
        '**Virtual Routing and Forwarding (VRF)** розділяє один фізичний комутатор Nexus на кілька незалежних таблиць маршрутизації Layer 3 (RIB), FIB і кешів ARP. NX-OS містить дві вбудовані таблиці — `default` (глобальний data-plane) та `management` (виділена виключно для позасмугового інтерфейсу `mgmt0`) — і використовує `vrf context <name>` для створення клієнтських доменів **VRF-Lite** без потреби в мітках MPLS.',
      keyConcepts: [
        {
          term: 'vrf context у NX-OS і обовʼязковий порядок конфігурації',
          detail:
            'У NX-OS VRF визначаються через `vrf context <NAME>`, а не через IOS-синтаксис `ip vrf` чи `vrf definition`. Критично важливо, що застосування `vrf member <NAME>` до маршрутизованого порту, сабінтерфейсу чи SVI **негайно видаляє наявну `ip address`** на цьому інтерфейсі — завжди призначайте `vrf member` *перед* IP-адресою.'
        },
        {
          term: 'management VRF проти default та клієнтських VRF',
          detail:
            'Позасмуговий порт `mgmt0` постійно знаходиться у `vrf context management`, унеможливлюючи витік трафіку SSH/TACACS+/Syslog/SNMP у робочі таблиці data-plane (`default` або tenant VRF). Протоколи BGP/OSPF не перетинають межу між `management` і даними.'
        },
        {
          term: 'VRF-Lite та ризики між-VRF витоку маршрутів (Route-Leaking)',
          detail:
            'VRF-Lite розширює VRF покроково через `802.1Q`-сабінтерфейси (`Eth1/1.10` у VRF-A, `Eth1/1.20` у VRF-B) у бік фаєрволів чи PE-маршрутизаторів. Внутрішній витік маршрутів між VRF (через BGP `route-target` import/export чи статичні між-VRF маршрути) обходить перевірку зовнішнього фаєрвола та створює гострі ризики **асиметричної маршрутизації** й конфлікту однакових IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Підтримка VRF у протоколах та діагностиці',
          detail:
            'Кожна утиліта і процес маршрутизації в NX-OS привʼязані до VRF: `ping <ip> vrf <name>`, `traceroute <ip> vrf <name>`, `show ip route vrf <name>`, `router ospf <tag> -> vrf <name>` та `router bgp <asn> -> vrf <name>`. Пропуск `vrf <name>` опитує таблицю `default` і часто вводить в оману під час діагностики.'
        },
        {
          title: 'Апаратне розділення таблиць VRF',
          detail:
            'Кожен `vrf context` отримує унікальний апаратний VRF ID у таблицях LPM/host ASIC Cloud Scale, дозволяючи однаковим підмережам RFC 1918 (наприклад, `10.10.0.0/24`) співіснувати одночасно в `VRF-TENANT-A` та `VRF-TENANT-B` без перехресного пересилання.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: ніколи не вводьте `vrf member <name>` на робочому SVI чи маршрутизованому аплінку в робочий час, очікуючи збереження IP — NX-OS миттєво стирає IPv4/IPv6 адреси, спричиняючи негайний збій L3. Так само уникайте прямого між-VRF route-leaking на рівні NX-OS між DMZ і внутрішніми VRF, якщо політика вимагає інспекції на stateful-фаєрволі.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: збережіть `show running-config interface <intf>` і створіть `checkpoint pre-vrf-chg` перед привʼязкою `vrf member` чи додаванням BGP `import`/`export` route-map. Якщо ізоляція орендарів порушена або інтерфейс втратив IP, повторно застосуйте збережений блок IP/протоколу у цільовому VRF або виконайте `rollback running-config checkpoint pre-vrf-chg`.'
        }
      ],
      cliTitles: [
        'Контекст VRF-Lite для орендаря та впорядкована привʼязка інтерфейсу (Simulated evidence)',
        'Перевірка ізоляції таблиць VRF і розділення management VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrf` відображає `default`, `management` і `TENANT_FINANCE` у стані `Up`; `show vrf interface` підтверджує належність `Ethernet1/50.200` і `Vlan210` до `TENANT_FINANCE`, тоді як `mgmt0` ізольовано в `management`; `show ip route vrf TENANT_FINANCE` показує `0.0.0.0/0` через `172.16.200.2` та connected `10.210.10.0/24`.',
      comparisonTable: {
        title: 'Типи таблиць VRF у NX-OS та операційні межі',
        headers: ['Таблиця VRF', 'Основне призначення', 'Дозволені інтерфейси', 'Поведінка між-VRF пересилання'],
        rows: [
          ['default', 'Глобальний underlay / несегментований L3', 'Маршрутизовані порти, сабінтерфейси, SVI, Loopback', 'Ізольована від клієнтських і management VRF'],
          ['management', 'Виділена позасмугова площина керування', 'Лише фізичний OOB-порт mgmt0', 'Суворо ізольована; ніколи не маршрутизує data-plane'],
          ['vrf context <TENANT>', 'Багатоорендна або зонна L3-сегментація', 'Будь-який L3-порт, сабінтерфейс, SVI, Loopback', 'Ізольована без явного route-leaking або зовнішнього FW']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Інтерфейс втратив IP-адресу й випав з OSPF/BGP одразу після призначення VRF',
          causes: [
            'Інженер виконав `vrf member <name>` на інтерфейсі, де вже була налаштована `ip address`.',
            'Шаблон автоматизації подав `ip address` раніше за `vrf member`, через що NX-OS стер IP на наступному рядку.'
          ],
          resolution: [
            'Завжди розташовуйте `vrf member <name>` суворо перед `ip address` та параметрами протоколів маршрутизації.',
            'Повторно застосуйте `ip address` і команди маршрутизації (`ip router ospf` / `hsrp`) та перевірте `show ip interface brief vrf <name>`.'
          ]
        },
        {
          symptom: 'Пінг до шлюзу орендаря падає з "Network is unreachable", хоча SVI Vlan210 перебуває в up/up',
          causes: [
            'Оператор виконав `ping 10.210.10.1` без `vrf TENANT_FINANCE`, перевіривши таблицю `default`.',
            'У `vrf context TENANT_FINANCE` відсутній статичний або BGP зворотний маршрут.'
          ],
          resolution: [
            'Завжди додавайте `vrf TENANT_FINANCE` до команд `ping`, `traceroute` і `show ip route`.',
            'Перевірте наявність префікса в `show ip route vrf TENANT_FINANCE` і переконайтеся, що next-hop фаєрвола/маршрутизатора дивиться у відповідний сабінтерфейс VRF-Lite.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: багатоорендна ізоляція VRF-Lite та перевірка management VRF',
        objectives: [
          'Довести сувору ізоляцію IP/RIB між `default`, `management` і користувацьким `vrf context`',
          'Перевірити правила порядку конфігурації `vrf member` у NX-OS'
        ],
        steps: [
          'Створіть `vrf context TENANT_FINANCE` і переконайтеся через `show vrf`, що виділено окремий VRF-ID поряд із `default` і `management`.',
          'Привʼяжіть `interface Vlan210` і `Ethernet1/50.200` до `TENANT_FINANCE`, задавши `vrf member` перед `ip address`, та звірте `show ip interface brief` із `show ip interface brief vrf TENANT_FINANCE`.',
          'Підтвердьте, що `show ip route vrf management` містить лише OOB-підмережі `mgmt0` і жодного префікса `TENANT_FINANCE`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому NX-OS видаляє IP-адресу інтерфейсу при введенні команди `vrf member <name>`?',
          a: 'B1-B2: Зміна VRF переносить інтерфейс в абсолютно іншу таблицю маршрутизації, тому NX-OS очищає стару IP-адресу для запобігання конфліктам. Деталі Senior: Оскільки різні VRF можуть законно повторно використовувати однакові підмережі RFC 1918, збереження старої адреси з `default` VRF при переході в клієнтський VRF пошкодило б RIB/FIB або спричинило витік трафіку. Тому `vrf member` завжди має передувати `ip address`.'
        },
        {
          q: 'Навіщо Cisco Nexus утримує `mgmt0` всередині виділеного VRF `management`?',
          a: 'B1-B2: Це ізолює позасмуговий трафік SSH, AAA та телеметрії від робочих таблиць маршрутизації площини даних. Деталі Senior: Розміщення `mgmt0` у `vrf context management` гарантує, що збій BGP/OSPF, перехоплення маршруту за замовчуванням або петля в клієнтському VRF не відріжуть OOB-доступ, а пакети керування не підуть через робочі аплінки ASIC.'
        },
        {
          q: 'Які архітектурні ризики виникають при прямому витоку маршрутів між двома VRF на leaf-комутаторі Nexus замість проходження через фаєрвол?',
          a: 'B1-B2: Прямий route-leaking на комутаторі обходить stateful-інспекцію безпеки й може спричинити асиметричне відкидання пакетів. Деталі Senior: Між-VRF route-leaking (`import`/`export` через BGP VPNv4 або статичні між-VRF маршрути) пересилає трафік на швидкості ASIC без контролю стану зʼєднань на фаєрволі, ламається при перетині IP-діапазонів і легко створює асиметричні шляхи.'
        },
        {
          q: 'Як VRF-Lite підтримує ізоляцію через кілька переходів без запуску MPLS?',
          a: 'B1-B2: Він привʼязує кожен VRF до окремого тегу VLAN IEEE 802.1Q або сабінтерфейсу на кожному лінку між комутаторами та маршрутизаторами. Деталі Senior: За відсутності міток MPLS VPN для розрізнення орендарів в одному кабелі VRF-Lite використовує окремі сабінтерфейси `encapsulation dot1q <vid>` на кожному хопі, щоб кожен пристрій поміщав вхідні кадри у відповідну локальну таблицю VRF.'
        }
      ]
    },
    {
      title: 'VRF i VRF-Lite w NX-OS: vrf context, management vs tenant VRF oraz ryzyka route-leaking',
      designBrief:
        'Zaprojektuj wielodostępową izolację tablic Layer 3 na Nexus 9000 przy użyciu vrf context, separacji management VRF, trunkingu 802.1Q VRF-Lite i mechanizmów ochrony przed niekontrolowanym route-leaking.',
      overview:
        '**Virtual Routing and Forwarding (VRF)** dzieli pojedynczy fizyczny przełącznik Nexus na wiele niezależnych tablic routingu Layer 3 (RIB), FIB i pamięci podręcznych ARP. NX-OS posiada dwie wbudowane tablice — `default` (globalny data-plane) oraz `management` (dedykowany wyłącznie dla pozapasmowego portu `mgmt0`) — i używa `vrf context <name>` do tworzenia domen klienckich **VRF-Lite** bez konieczności wdrażania etykiet MPLS.',
      keyConcepts: [
        {
          term: 'vrf context w NX-OS i obowiązkowa kolejność konfiguracji',
          detail:
            'W NX-OS instancje VRF definiuje się przez `vrf context <NAME>` zamiast klasycznego IOS `ip vrf` lub `vrf definition`. Co kluczowe, przypisanie `vrf member <NAME>` do portu trasowanego, subinterfejsu lub SVI **natychmiast usuwa istniejący `ip address`** z tego interfejsu — zawsze ustawiaj `vrf member` *przed* adresem IP.'
        },
        {
          term: 'management VRF vs default i tenant VRF',
          detail:
            'Port pozapasmowy `mgmt0` działa na stałe w `vrf context management`, zapobiegając wyciekowi ruchu SSH/TACACS+/Syslog/SNMP do produkcyjnych tablic data-plane (`default` lub VRF dzierżawców). Protokoły routingu takie jak BGP/OSPF nie przekraczają granicy między `management` a VRF-ami danych.'
        },
        {
          term: 'VRF-Lite i ryzyka przecieku tras między VRF (Route-Leaking)',
          detail:
            'VRF-Lite rozszerza VRF krok po kroku przez subinterfejsy `802.1Q` (`Eth1/1.10` w VRF-A, `Eth1/1.20` w VRF-B) w stronę zapór ogniowych lub routerów PE. Wewnętrzny route-leaking między VRF (przez BGP `route-target` import/export lub trasy statyczne cross-VRF) omija inspekcję zapory i wprowadza ryzyko **routingu asymetrycznego** oraz kolizji nakładających się adresów IP.'
        }
      ],
      architectureDetails: [
        {
          title: 'Świadomość VRF w protokołach i diagnostyce',
          detail:
            'Każde narzędzie i proces routingu w NX-OS ma zakres VRF: `ping <ip> vrf <name>`, `traceroute <ip> vrf <name>`, `show ip route vrf <name>`, `router ospf <tag> -> vrf <name>` i `router bgp <asn> -> vrf <name>`. Pominięcie `vrf <name>` odpytuje tablicę `default` i często myli podczas diagnostyki.'
        },
        {
          title: 'Sprzętowy podział tablic VRF',
          detail:
            'Każdy `vrf context` otrzymuje unikalny sprzętowy VRF ID w tablicach LPM/host układu ASIC Cloud Scale, pozwalając identycznym podsieciom RFC 1918 (np. `10.10.0.0/24`) współistnieć jednocześnie w `VRF-TENANT-A` i `VRF-TENANT-B` bez przekazywania pakietów między tablicami.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: nigdy nie stosuj `vrf member <name>` na produkcyjnym SVI lub trasowanym uplinku, oczekując zachowania obecnej konfiguracji IP — NX-OS czyści adresy IPv4/IPv6 w momencie przypisania VRF, powodując natychmiastową przerwę L3. Unikaj też bezpośredniego route-leaking w NX-OS między VRF DMZ a wewnętrznym, jeśli polityka wymaga inspekcji przez zaporę stanową.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: zapisz `show running-config interface <intf>` i utwórz `checkpoint pre-vrf-chg` przed przypisaniem `vrf member` lub dodaniem reguł BGP `import`/`export`. Jeśli izolacja zostanie naruszona lub interfejs straci IP, przywróć zapisany blok IP/protokołu w docelowym VRF albo wykonaj `rollback running-config checkpoint pre-vrf-chg`.'
        }
      ],
      cliTitles: [
        'Kontekst VRF-Lite dzierżawcy i uporządkowane przypisanie interfejsu (Simulated evidence)',
        'Weryfikacja izolacji tablic VRF i separacji management VRF (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vrf` wyświetla `default`, `management` oraz `TENANT_FINANCE` w stanie `Up`; `show vrf interface` potwierdza przynależność `Ethernet1/50.200` i `Vlan210` do `TENANT_FINANCE`, podczas gdy `mgmt0` pozostaje odizolowany w `management`; `show ip route vrf TENANT_FINANCE` pokazuje `0.0.0.0/0` przez `172.16.200.2` i connected `10.210.10.0/24`.',
      comparisonTable: {
        title: 'Typy tablic VRF w NX-OS i granice operacyjne',
        headers: ['Tablica VRF', 'Główne przeznaczenie', 'Dozwolone interfejsy', 'Zachowanie przekazywania cross-VRF'],
        rows: [
          ['default', 'Globalny underlay / niesegmentowany L3', 'Porty trasowane, subinterfejsy, SVI, Loopback', 'Izolowany od VRF dzierżawców i management'],
          ['management', 'Dedykowana pozapasmowa płaszczyzna zarządzania', 'Wyłącznie fizyczny port OOB mgmt0', 'Ściśle izolowany; nigdy nie trasuje ruchu data-plane'],
          ['vrf context <TENANT>', 'Wielodostępowe lub strefowe segmentowanie L3', 'Dowolny port L3, subinterfejs, SVI, Loopback', 'Izolowany bez jawnego route-leaking lub zewnętrznej zapory']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Interfejs stracił adres IP i rozłączył się z OSPF/BGP natychmiast po przypisaniu VRF',
          causes: [
            'Inżynier wykonał `vrf member <name>` na interfejsie, który miał już skonfigurowany `ip address`.',
            'Szablon automatyzacji zastosował `ip address` przed `vrf member`, przez co NX-OS usunął IP w kolejnej linii.'
          ],
          resolution: [
            'Zawsze umieszczaj `vrf member <name>` ściśle przed `ip address` i parametrami protokołów routingu.',
            'Ponownie zastosuj `ip address` oraz polecenia routingu (`ip router ospf` / `hsrp`) i zweryfikuj stan przez `show ip interface brief vrf <name>`.'
          ]
        },
        {
          symptom: 'Ping do bramy dzierżawcy kończy się błędem "Network is unreachable" mimo że SVI Vlan210 jest up/up',
          causes: [
            'Operator uruchomił `ping 10.210.10.1` bez wskazania `vrf TENANT_FINANCE`, odpytując tablicę `default`.',
            'Brak trasy statycznej lub BGP powrotnej wewnątrz `vrf context TENANT_FINANCE`.'
          ],
          resolution: [
            'Zawsze dodawaj `vrf TENANT_FINANCE` w poleceniach `ping`, `traceroute` i `show ip route`.',
            'Zweryfikuj obecność prefiksu w `show ip route vrf TENANT_FINANCE` i sprawdź, czy next-hop zapory/routera kieruje ruch do właściwego subinterfejsu VRF-Lite.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: izolacja wielodostępowa VRF-Lite i weryfikacja management VRF',
        objectives: [
          'Wykazać ścisłą izolację IP/RIB między `default`, `management` i niestandardowym `vrf context`',
          'Zweryfikować reguły kolejności konfiguracji `vrf member` w NX-OS'
        ],
        steps: [
          'Utwórz `vrf context TENANT_FINANCE` i potwierdź przez `show vrf`, że przydzielono odrębny VRF-ID obok `default` i `management`.',
          'Przypisz `interface Vlan210` i `Ethernet1/50.200` do `TENANT_FINANCE`, wpisując `vrf member` przed `ip address`, a następnie porównaj `show ip interface brief` z `show ip interface brief vrf TENANT_FINANCE`.',
          'Potwierdź, że `show ip route vrf management` zawiera wyłącznie podsieci OOB `mgmt0` i zero prefiksów `TENANT_FINANCE`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego NX-OS usuwa adres IP interfejsu po wpisaniu `vrf member <name>`?',
          a: 'B1-B2: Zmiana VRF przenosi interfejs do zupełnie innej tablicy routingu, więc NX-OS czyści stary adres IP, aby zapobiec konfliktom. Szczegóły Senior: Ponieważ różne VRF mogą legalnie ponownie używać pokrywających się podsieci RFC 1918, pozostawienie starego adresu z `default` VRF podczas przenoszenia do VRF dzierżawcy mogłoby uszkodzić RIB/FIB lub spowodować wyciek ruchu. Dlatego `vrf member` musi zawsze poprzedzać `ip address`.'
        },
        {
          q: 'Dlaczego Cisco Nexus utrzymuje `mgmt0` wewnątrz dedykowanego VRF `management`?',
          a: 'B1-B2: Oddziela to pozapasmowy ruch SSH, AAA i telemetrii od produkcyjnych tablic routingu płaszczyzny danych. Szczegóły Senior: Izolacja `mgmt0` w `vrf context management` gwarantuje, że awaria BGP/OSPF, przejęcie trasy domyślnej czy pętla w VRF dzierżawcy nie odetnie dostępu OOB, a pakiety zarządzania nie trafią na produkcyjne uplinki ASIC.'
        },
        {
          q: 'Jakie ryzyka architektoniczne powstają przy bezpośrednim wycieku tras między dwoma VRF na przełączniku leaf Nexus zamiast skierowania ruchu przez zaporę?',
          a: 'B1-B2: Bezpośredni route-leaking na przełączniku omija stanową inspekcję bezpieczeństwa i może powodować asymetryczne odrzucanie pakietów. Szczegóły Senior: Między-VRF route-leaking (`import`/`export` przez BGP VPNv4 lub statyczne trasy cross-VRF) przekazuje pakiety sprzętowo w ASIC bez egzekwowania reguł zapory, zawodzi przy nakładających się zakresach IP i łatwo tworzy trasy asymetryczne.'
        },
        {
          q: 'W jaki sposób VRF-Lite utrzymuje izolację przez wiele przeskoków bez uruchamiania MPLS?',
          a: 'B1-B2: Mapuje każdy VRF na oddzielny tag VLAN IEEE 802.1Q lub subinterfejs na każdym łączu między przełącznikami a routerami. Szczegóły Senior: Bez etykiet MPLS VPN rozróżniających dzierżawców na jednym przewodzie VRF-Lite wykorzystuje oddzielne subinterfejsy `encapsulation dot1q <vid>` na każdym skoku, aby każde urządzenie kierowało przychodzące ramki do właściwej lokalnej tablicy VRF.'
        }
      ]
    }
  );

  // =========================================================================
  // 4. nx5d2a-l3-static-nexthop-res
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-static-nexthop-res',
    {
      title: 'Статична маршрутизація, Floating Static та рекурсивне визначення Next-Hop у NX-OS',
      designBrief:
        'Налаштуйте детерміновані статичні маршрути, резервні floating static через Administrative Distance, blackhole Null0 та рекурсивне визначення next-hop між таблицями RIB і FIB у NX-OS.',
      overview:
        'Навіть у динамічних фабриках Spine-Leaf **статична маршрутизація** залишається незамінною в NX-OS для шлюзів `management` VRF, позасмугових jump-хостів, агрегатних заглушок `Null0` і резервних шляхів **floating static**. Розуміння того, як NX-OS розміщує статичні маршрути всередині `vrf context`, оцінює **Administrative Distance (AD)**, виконує **рекурсивний пошук next-hop** крізь IGP/BGP і транслює записи RIB у `show forwarding ipv4 route`, запобігає прихованим чорним дірам і петлям маршрутизації.',
      keyConcepts: [
        {
          term: 'VRF-привʼязаний синтаксис ip route та Administrative Distance',
          detail:
            'У NX-OS статичні маршрути для `default` VRF прописуються в глобальній конфігурації, тоді як маршрути клієнтських VRF або `management` — *усередині* `vrf context <name>`. Додавання явної AD (`1–255`, за замовчуванням `1`) створює **floating static** (наприклад, AD `210` за OSPF AD `110` або eBGP AD `20`), що лишається неактивним у RIB до зникнення динамічного маршруту.'
        },
        {
          term: 'Рекурсивне визначення Next-Hop і пастки Proxy-ARP',
          detail:
            'Коли статичний маршрут вказує лише next-hop IP (`ip route 10.50.0.0/16 10.255.1.5`), який *не* підключений безпосередньо, NX-OS виконує **рекурсивний пошук** у RIB для визначення вихідного інтерфейсу до `10.255.1.5`. Уникайте статичних маршрутів на голий Ethernet-інтерфейс без next-hop IP (наприклад, `Ethernet1/1`), оскільки це провокує Proxy-ARP і роздуває таблиці ARP.'
        },
        {
          term: 'Null0 Summary Blackholing та відстеження обʼєктів (track)',
          detail:
            'Поєднання агрегатного статичного маршруту в `Null0` запобігає петлям між вузлами, коли активна лише частина дочірніх підмереж. Для Ethernet-маршрутів до WAN/фаєрволів, де фізичний порт лишається `up` при збої за ним, привʼязуйте `track <obj-id>` (`ip route ... track 10`), щоб IP SLA чи відстеження маршруту автоматично відкликало статичний запис.'
        }
      ],
      architectureDetails: [
        {
          title: 'Перевірка пересилання: RIB проти FIB',
          detail:
            '**URIB** (`show ip route`) зберігає виграшний префікс площини керування та рекурсивний ланцюг next-hop, тоді як **UFIB** (`show forwarding ipv4 route`) містить розгорнуту апаратну суміжність виходу для ASIC Cloud Scale. Завжди перевіряйте успішне рекурсивне розвʼязання в обох таблицях.'
        },
        {
          title: 'Постійні (permanent) статичні маршрути проти динамічного відкликання',
          detail:
            'За замовчуванням NX-OS знімає статичний маршрут, коли його рекурсивний next-hop стає недосяжним або вихідний інтерфейс падає. Ключове слово `permanent` примусово утримує запис незалежно від стану лінка — корисно лише для окремих моніторингових заглушок і небезпечно для резервування в продакшені.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: ніколи не задавайте floating static маршруту Administrative Distance, нижчу або рівну основному протоколу маршрутизації (`AD <= 20` проти eBGP або `AD <= 110` проти OSPF), інакше статика негайно витіснить динамічний маршрут. Також стежте, щоб рекурсивний next-hop не розвʼязувався через маршрут за замовчуванням `0.0.0.0/0` у петлю.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-static-route` перед додаванням чи зміною ваги статичних маршрутів у `default` або клієнтських VRF. Якщо трафік потрапляє в чорну діру чи петлю рекурсії, видаліть рядок командою `no ip route <prefix> <mask> <nh>` у відповідному `vrf context` або виконайте `rollback running-config checkpoint pre-static-route`.'
        }
      ],
      cliTitles: [
        'Floating Static, рекурсивний Next-Hop і заглушка Null0 (Simulated evidence)',
        'Перевірка рекурсивного визначення в RIB проти встановлення в апаратному FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.60.0.0/16 detail` показує рекурсивне визначення `10.255.1.1` лише за відсутності маршруту з нижчою AD, `show forwarding ipv4 route` відображає розгорнутий вихідний інтерфейс і суміжність, а `show ip route vrf TENANT_APP` тримає активним `172.16.10.2`, доки `track 10` не перейде в `Down` для перемикання на `172.16.20.2` (`AD 220`).',
      troubleshooting: [
        {
          symptom: 'Маршрут floating static з AD 210 не зʼявляється в RIB навіть після падіння основного шляху OSPF',
          causes: [
            'IP-адреса next-hop резервного маршруту недосяжна (відсутній connected або IGP-маршрут до next-hop).',
            'Привʼязаний обʼєкт `track` перебуває в стані `Down`, блокуючи встановлення маршруту.'
          ],
          resolution: [
            'Перевірте `show ip route <next-hop>` на успішне розвʼязання та переконайтеся, що `show track <id>` має статус `UP`.',
            'Виконайте `show ip static-route`, щоб побачити неактивні статичні маршрути й точну причину блокування (`NH unreachable` або `Track down`).'
          ]
        },
        {
          symptom: 'Статичний маршрут, введений у глобальному режимі, не маршрутизує трафік `mgmt0` або клієнтського VRF',
          causes: [
            'Статичний маршрут було додано у глобальний `default` VRF замість блоку `vrf context management` чи `vrf context <tenant>`.'
          ],
          resolution: [
            'Видаліть помилковий глобальний маршрут (`no ip route ...`) та перенесіть його всередину `vrf context management` або цільового VRF.',
            'Підтвердьте інсталяцію через `show ip route vrf management` і перевірте звʼязність `ping <dst> vrf management`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: рекурсивне визначення Next-Hop і перемикання Tracked Floating Static',
        objectives: [
          'Простежити, як NX-OS розгортає рекурсивний статичний маршрут із URIB в UFIB',
          'Протестувати автоматичний перехід із відстежуваного основного маршруту на резервний з AD 220'
        ],
        steps: [
          'Налаштуйте статичний маршрут на віддалений Loopback (`10.255.255.1`), вивчений через OSPF, і порівняйте `show ip route <prefix> detail` із `show forwarding ipv4 route <prefix>`.',
          'Створіть обʼєкт `track`, що моніторить транзитну підмережу основного фаєрвола, та привʼяжіть основний статичний маршрут (`AD 1`) і резервний (`AD 220`) у `vrf context TENANT_APP`.',
          'Вимкніть основний транзитний інтерфейс, переконайтеся, що `show track` перейшов у `Down`, і зафіксуйте появу маршруту `AD 220` у URIB та UFIB.'
        ]
      },
      interviewQA: [
        {
          q: 'У чому різниця між `show ip route` та `show forwarding ipv4 route` у NX-OS?',
          a: 'B1-B2: `show ip route` показує таблицю площини керування (RIB), тоді як `show forwarding ipv4 route` відображає розгорнуту таблицю пересилання (FIB), яка програмується в залізо. Деталі Senior: В URIB маршрут може рекурсивно вказувати на віддалений next-hop IP. UFIB розгортає цю рекурсію до конкретних вихідних інтерфейсів, L2-суміжностей і груп ECMP, якими ASIC Cloud Scale оперує на лінійній швидкості.'
        },
        {
          q: 'Чому не слід налаштовувати статичний маршрут на Ethernet-інтерфейсі, вказуючи лише вихідний порт (`ip route 10.0.0.0/8 Ethernet1/1`) без next-hop IP?',
          a: 'B1-B2: Без next-hop IP на широкомовному Ethernet-інтерфейсі комутатор вважає всю цільову підмережу безпосередньо підключеною і покладається на Proxy-ARP. Деталі Senior: Кожна унікальна IP-адреса всередині `10.0.0.0/8` запускає ARP-запит на `Ethernet1/1`; якщо сусідній пристрій відповідає через Proxy-ARP, Nexus кешує тисячі `/32` записів ARP і суміжностей, переповнюючи апаратні таблиці та навантажуючи CoPP.'
        },
        {
          q: 'Як NX-OS не дає резервному floating static маршруту випадково витіснити eBGP або OSPF під час штатної роботи?',
          a: 'B1-B2: За допомогою призначення резервному маршруту Administrative Distance вищої за AD динамічного протоколу. Деталі Senior: У NX-OS eBGP має AD `20`, OSPF — `110`, iBGP — `200`, тоді як статичні маршрути за замовчуванням мають `1`. Призначення резервному маршруту AD `210` або `220` тримає його в неактивному стані в RIB, доки динамічний маршрут не зникне.'
        },
        {
          q: 'Чому статичний маршрут із обʼєктом `track` вирішує проблему прихованої чорної діри на Ethernet краще за просте відстеження падіння порту?',
          a: 'B1-B2: Ethernet-порт, підключений через комутатор чи оптичний транспорт, може залишатися фізично `up`, навіть коли віддалений маршрутизатор next-hop вийшов із ладу. Деталі Senior: Привʼязка `track <id>` (моніторинг досяжності через IP SLA або контрольну підмережу) змушує NX-OS відкликати статичний маршрут із URIB/UFIB при збої логічної досяжності, дозволяючи резервному шляху перейняти трафік.'
        }
      ]
    },
    {
      title: 'Routing statyczny, Floating Static i rekurencyjne rozwiązywanie Next-Hop w NX-OS',
      designBrief:
        'Skonfiguruj deterministyczne trasy statyczne, zapasowe trasy floating static z użyciem Administrative Distance, wygaszanie Null0 oraz rekurencyjne rozwiązywanie next-hop między tablicami RIB i FIB w NX-OS.',
      overview:
        'Nawet w dynamicznych fabricach Spine-Leaf **routing statyczny** pozostaje niezbędny w NX-OS dla bram `management` VRF, hostów OOB, podsumowań `Null0` i ścieżek zapasowych **floating static**. Zrozumienie, jak NX-OS umieszcza trasy statyczne w `vrf context`, ocenia **Administrative Distance (AD)**, realizuje **rekurencyjne rozwiązywanie next-hop** przez IGP/BGP i tłumaczy wpisy RIB na `show forwarding ipv4 route`, zapobiega cichym czarnym dziurom i pętlom.',
      keyConcepts: [
        {
          term: 'Składnia ip route w kontekście VRF i Administrative Distance',
          detail:
            'W NX-OS trasy statyczne dla `default` VRF konfiguruje się globalnie, natomiast dla VRF dzierżawców lub `management` — *wewnątrz* `vrf context <name>`. Podanie jawnego AD (`1–255`, domyślnie `1`) tworzy trasę **floating static** (np. AD `210` za OSPF AD `110` lub eBGP AD `20`), która pozostaje uśpiona w RIB do czasu wycofania trasy dynamicznej.'
        },
        {
          term: 'Rekurencyjne rozwiązywanie Next-Hop i pułapki Proxy-ARP',
          detail:
            'Gdy trasa statyczna wskazuje jedynie adres next-hop IP (`ip route 10.50.0.0/16 10.255.1.5`), który *nie* jest bezpośrednio podłączony, NX-OS wykonuje **wyszukiwanie rekurencyjne** w RIB, aby znaleźć interfejs wyjściowy do `10.255.1.5`. Unikaj tras statycznych kierowanych na sam wielodostępny interfejs Ethernet bez next-hop IP (np. `Ethernet1/1`), co wymusza Proxy-ARP i zapełnia pamięć ARP.'
        },
        {
          term: 'Blackholing Null0 dla podsumowań i śledzenie obiektów (track)',
          detail:
            'Dodanie zbiorczej trasy statycznej do `Null0` zapobiega pętlom pakietów, gdy istnieje tylko część podsieci składowych. Dla tras statycznych przez Ethernet do WAN/zapory, gdzie port fizyczny pozostaje `up` przy awarii za nim, powiąż `track <obj-id>` (`ip route ... track 10`), aby IP SLA lub śledzenie trasy automatycznie wycofało wpis statyczny.'
        }
      ],
      architectureDetails: [
        {
          title: 'Weryfikacja przekazywania: RIB vs FIB',
          detail:
            '**URIB** (`show ip route`) przechowuje zwycięski prefiks płaszczyzny sterowania oraz łańcuch rekurencyjny next-hop, natomiast **UFIB** (`show forwarding ipv4 route`) zawiera spłaszczoną sprzętową przyległość wyjściową dla układów ASIC Cloud Scale. Zawsze potwierdzaj poprawne rozwiązanie rekurencji w obu tablicach.'
        },
        {
          title: 'Stałe trasy statyczne (permanent) vs dynamiczne wycofanie',
          detail:
            'Domyślnie NX-OS wycofuje trasę statyczną, gdy jej rekurencyjny next-hop stanie się nieosiągalny lub interfejs wyjściowy padnie. Słowo kluczowe `permanent` wymusza utrzymanie wpisu niezależnie od stanu łącza — przydatne wyłącznie dla specyficznych testów/monitoringu i niebezpieczne w produkcyjnym failover.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: nigdy nie konfiguruj trasy floating static z Administrative Distance równą lub niższą od podstawowego protokołu routingu (`AD <= 20` wobec eBGP lub `AD <= 110` wobec OSPF), gdyż natychmiast przejmie ona ruch. Ponadto upewnij się, że rekurencyjne adresy next-hop nie rozwiązują się przez trasę domyślną `0.0.0.0/0` w pętlę.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: utwórz `checkpoint pre-static-route` przed dodaniem lub zmianą wag tras statycznych w `default` lub VRF dzierżawców. Jeśli ruch wpada w czarną dziurę lub pętlę rekurencji, usuń wpis przez `no ip route <prefix> <mask> <nh>` w odpowiednim `vrf context` lub uruchom `rollback running-config checkpoint pre-static-route`.'
        }
      ],
      cliTitles: [
        'Floating Static, rekurencyjny Next-Hop i blackhole Null0 (Simulated evidence)',
        'Weryfikacja rekurencyjnego rozwiązywania w RIB vs instalacji w sprzętowym FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route 10.60.0.0/16 detail` pokazuje rekurencyjne rozwiązanie `10.255.1.1` wyłącznie przy braku trasy o niższym AD, `show forwarding ipv4 route` wyświetla spłaszczony interfejs wyjściowy i przyległość, a `show ip route vrf TENANT_APP` utrzymuje aktywną trasę `172.16.10.2`, dopóki `track 10` nie przejdzie w `Down`, aktywując `172.16.20.2` (`AD 220`).',
      troubleshooting: [
        {
          symptom: 'Trasa floating static z AD 210 nie pojawia się w RIB mimo awarii podstawowej ścieżki OSPF',
          causes: [
            'Adres IP next-hop trasy zapasowej jest nieosiągalny (brak trasy connected lub IGP do next-hop).',
            'Powiązany obiekt `track` jest w stanie `Down`, wstrzymując instalację trasy.'
          ],
          resolution: [
            'Sprawdź `show ip route <next-hop>` pod kątem poprawnego rozwiązania i potwierdź stan `UP` w `show track <id>`.',
            'Użyj `show ip static-route`, aby zobaczyć nieaktywne trasy statyczne i dokładny powód wstrzymania (`NH unreachable` lub `Track down`).'
          ]
        },
        {
          symptom: 'Trasa statyczna wpisana w trybie globalnym nie trasuje ruchu `mgmt0` ani VRF dzierżawcy',
          causes: [
            'Trasa statyczna została wprowadzona do globalnego `default` VRF zamiast wewnątrz `vrf context management` lub `vrf context <tenant>`.'
          ],
          resolution: [
            'Usuń błędną trasę globalną (`no ip route ...`) i wprowadź ją ponownie w `vrf context management` lub docelowym VRF.',
            'Zweryfikuj instalację przez `show ip route vrf management` i przetestuj łączność poleceniem `ping <dst> vrf management`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: rekurencyjne rozwiązywanie Next-Hop i przełączanie Tracked Floating Static',
        objectives: [
          'Zaobserwować, jak NX-OS spłaszcza rekurencyjną trasę statyczną z URIB do UFIB',
          'Przetestować automatyczne przełączenie ze śledzonej trasy głównej na zapasową z AD 220'
        ],
        steps: [
          'Skonfiguruj trasę statyczną wskazującą zdalny Loopback (`10.255.255.1`) nauczony przez OSPF i porównaj `show ip route <prefix> detail` z `show forwarding ipv4 route <prefix>`.',
          'Skonfiguruj obiekt `track` monitorujący tranzytową podsieć głównej zapory i powiąż główną trasę statyczną (`AD 1`) oraz zapasową (`AD 220`) w `vrf context TENANT_APP`.',
          'Wyłącz główny interfejs tranzytowy, potwierdź zmianę `show track` na `Down` i sprawdź instalację trasy `AD 220` w URIB oraz UFIB.'
        ]
      },
      interviewQA: [
        {
          q: 'Jaka jest różnica między `show ip route` a `show forwarding ipv4 route` w NX-OS?',
          a: 'B1-B2: `show ip route` wyświetla tablicę płaszczyzny sterowania (RIB), natomiast `show forwarding ipv4 route` pokazuje spłaszczoną tablicę przekazywania (FIB) programowaną w sprzęcie. Szczegóły Senior: W URIB trasa może rekurencyjnie wskazywać pośredni adres next-hop IP. UFIB rozwiązuje tę rekurencję do konkretnych interfejsów wyjściowych, przyległości L2 oraz grup ECMP używanych sprzętowo przez ASIC Cloud Scale.'
        },
        {
          q: 'Dlaczego nie należy konfigurować trasy statycznej na interfejsie Ethernet, podając wyłącznie port wyjściowy (`ip route 10.0.0.0/8 Ethernet1/1`) bez next-hop IP?',
          a: 'B1-B2: Bez next-hop IP na rozgłoszeniowym interfejsie Ethernet przełącznik traktuje całą docelową podsieć jako bezpośrednio podłączoną i polega na Proxy-ARP. Szczegóły Senior: Każdy unikalny docelowy adres IP z `10.0.0.0/8` wyzwala zapytanie ARP na `Ethernet1/1`; jeśli sąsiednie urządzenie odpowiada przez Proxy-ARP, Nexus buforuje tysiące wpisów `/32` ARP i przyległości, wyczerpując tablice sprzętowe i obciążając CoPP.'
        },
        {
          q: 'W jaki sposób NX-OS zapobiega przypadkowemu nadpisaniu eBGP lub OSPF przez trasę floating static w normalnej pracy?',
          a: 'B1-B2: Przez przypisanie trasie zapasowej Administrative Distance wyższej niż AD protokołu dynamicznego. Szczegóły Senior: W NX-OS eBGP używa AD `20`, OSPF ma `110`, iBGP ma `200`, natomiast trasy statyczne domyślnie mają `1`. Ustawienie dla trasy zapasowej wartości `210` lub `220` utrzymuje ją nieaktywną w RIB do momentu zniknięcia trasy dynamicznej.'
        },
        {
          q: 'Dlaczego trasa statyczna z obiektem `track` lepiej rozwiązuje ciche czarne dziury w sieci Ethernet niż samo wykrywanie stanu portu?',
          a: 'B1-B2: Port Ethernet podłączony przez przełącznik lub transport optyczny może pozostać fizycznie `up` mimo awarii zdalnego routera next-hop. Szczegóły Senior: Powiązanie `track <id>` (monitorującego osiągalność przez IP SLA lub konkretną trasę tranzytową) wymusza wycofanie trasy statycznej z URIB/UFIB przy awarii logicznej osiągalności, umożliwiając przejęcie ruchu przez ścieżkę zapasową.'
        }
      ]
    }
  );


  // =========================================================================
  // 5. nx5d2a-l3-ospf-nxos
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-ospf-nxos',
    {
      title: 'OSPF у NX-OS: feature ospf, лінки Point-to-Point, BFD, Graceful-Restart і RIB проти FIB',
      designBrief:
        'Спроєктуйте underlay OSPFv2 у Cisco NX-OS через інтерфейсну привʼязку областей, оптимізацію network point-to-point, швидке виявлення відмов BFD, graceful-restart та перевірку збіжності RIB-to-FIB.',
      overview:
        'На відміну від класичного IOS, де `network <ip> <wildcard> area <id>` зіставляє інтерфейси неявно, **OSPFv2 у Cisco NX-OS** (`RFC 2328`) вимагає `feature ospf` і використовує **інтерфейсно-орієнтовану модель активації** (`ip router ospf <tag> area <area>`). В underlay-фабриках Spine-Leaf поєднання `ip ospf network point-to-point`, `passive-interface default`, апаратного **BFD** та **Graceful Restart (NSF)** усуває зайві вибори DR/BDR, зменшує накладні витрати LSA Type-2 і прискорює збіжність RIB/FIB.',
      keyConcepts: [
        {
          term: 'Інтерфейсна активація OSPF і режим Passive Default',
          detail:
            'У `router ospf UNDERLAY` NX-OS рекомендує глобально вмикати `passive-interface default`, щоб серверні SVI анонсували підмережі без формування небажаних сусідств, а потім вибірково додавати `no ip ospf passive-interface` та `ip router ospf UNDERLAY area 0.0.0.0` на аплінках spine/leaf.'
        },
        {
          term: 'Оптимізація ip ospf network point-to-point',
          detail:
            'Ethernet-порти за замовчуванням працюють у типі мережі OSPF `BROADCAST`, запускаючи 40-секундний таймер Wait для виборів DR/BDR і генеруючи LSA Type-2 Network на кожному P2P-лінку. Налаштування `ip ospf network point-to-point` на маршрутизованих `/31` лінках усуває вибори DR/BDR і вдвічі скорочує базу LSDB.'
        },
        {
          term: 'Graceful Restart (RFC 3623) та інтеграція BFD',
          detail:
            'Увімкнення `graceful-restart` зберігає апаратні записи FIB під час планового перемикання супервізора чи ISSU, поки процес OSPF перезапускається і повторно синхронізує LSDB через Grace-LSA. Водночас `ip ospf bfd` виявляє фізичні або оптичні збої за мілісекунди, не чекаючи 40-секундного Dead-таймера.'
        }
      ],
      architectureDetails: [
        {
          title: 'Явний Router-ID і Reference Bandwidth',
          detail:
            'NX-OS за замовчуванням встановлює OSPF `auto-cost reference-bandwidth` на рівні `40 Gbps` (40000 Mbps) — тому аплінки 100G і 400G отримують однакову вартість `1`, якщо не підняти поріг (наприклад, `auto-cost reference-bandwidth 400 Gbps`). Завжди фіксуйте `router-id` на Loopback0.'
        },
        {
          title: 'Збіжність OSPF RIB проти апаратного FIB',
          detail:
            'Після завершення розрахунку SPF (`show ip ospf spf-runs`) OSPF встановлює найкращі та ECMP-шляхи в URIB (`show ip route ospf`), які UFIB (`show forwarding ipv4 route`) програмує в апаратні групи суміжності ASIC. Налаштовуйте `timers throttle spf` помірно, щоб уникати мікропетель при нестабільних лінках.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: обидва кінці лінка OSPF Spine-Leaf повинні мати ідентичні `mtu` (наприклад, `mtu 9216`), тип `network` (`point-to-point` проти `broadcast`), ID області та автентифікацію; розбіжність MTU назавжди заморожує сусідство в `EXSTART`/`EXCHANGE`. Також перевіряйте підтримку та здоровʼя BFD з обох боків перед активацією `ip ospf bfd` у продакшені.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-ospf-chg` і зафіксуйте `show ip ospf neighbors` перед зміною `network point-to-point`, `reference-bandwidth` або `bfd` на робочих лінках фабрики. Якщо сусідство застрягло в `EXSTART` або `INIT`, поверніть параметр інтерфейсу (`no ip ospf network point-to-point` чи `no ip ospf bfd`) або виконайте `rollback running-config checkpoint pre-ospf-chg`.'
        }
      ],
      cliTitles: [
        'Конфігурація OSPFv2 Spine-Leaf Underlay у NX-OS (Simulated evidence)',
        'Перевірка сусідів OSPF, типу мережі інтерфейсу, RIB і FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf neighbors` показує `FULL/ -` (без DR/BDR), `show ip ospf interface Ethernet1/49` підтверджує `Network Type POINT_TO_POINT`, `Cost: 4`, `BFD is enabled`, а `show forwarding ipv4 route` відображає відповідні апаратні шляхи ECMP до віддалених `/32` Loopback0.',
      comparisonTable: {
        title: 'OSPF Broadcast проти Point-to-Point на лінках Nexus Spine-Leaf',
        headers: ['Параметр', 'Broadcast (за замовчуванням NX-OS)', 'Point-to-Point (рекомендовано для P2P)'],
        rows: [
          ['Вибори DR / BDR', 'Так (таймер Wait + ролі DR/BDR)', 'Відсутні (`FULL/ -`)'],
          ['LSA Type-2 Network', 'Генеруються на кожну транзитну підмережу', 'Виключені (лише LSA Type-1 Router)'],
          ['Швидкість збіжності', 'Повільніша через вибори DR/BDR', 'Швидший SPF і менше навантаження на LSDB'],
          ['Ризик розбіжності', 'Має збігатися з обох боків', 'Має збігатися з обох боків (`ip ospf network point-to-point`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сусідство OSPF застрягло в стані EXSTART або EXCHANGE між Nexus leaf і spine',
          causes: [
            'Невідповідність MTU на лінку (наприклад, Leaf `mtu 9216` проти Spine `1500`), через що пакети DBD відкидаються.',
            'Одностороння втрата jumbo-кадрів на проміжному оптичному або транспортному обладнанні.'
          ],
          resolution: [
            'Звірте `show interface Ethernet1/49 | include MTU` на обох сусідах і вирівняйте до `mtu 9216` наскрізно.',
            'Перевірте проходження jumbo-пакетів через `ping <peer-ip> df-bit packet-size 9188` перед перезапуском сусідства (`clear ip ospf neighbor`).'
          ]
        },
        {
          symptom: 'Сусід OSPF досягає стану FULL, але префікси Loopback0 не потрапляють до SPF/RIB',
          causes: [
            'Один бік налаштував `ip ospf network point-to-point`, а інший залишився у `BROADCAST` (конфлікт топології Type-1 проти Type-2 LSA).',
            'Дублікат `router-id` на двох комутаторах leaf в одній області.'
          ],
          resolution: [
            'Виконайте `show ip ospf interface` на обох сусідах і переконайтеся в однаковому `Network Type POINT_TO_POINT`.',
            'Перевірте унікальність `show ip ospf` Router ID на кожному комутаторі (IP інтерфейсу `Loopback0`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: інтерфейсний OSPFv2 Spine-Leaf Underlay із Point-to-Point і BFD',
        objectives: [
          'Налаштувати `feature ospf` із `passive-interface default` та явним `router-id`',
          'Порівняти LSA Type-2 у LSDB до та після увімкнення `ip ospf network point-to-point`'
        ],
        steps: [
          'Підніміть сусідство OSPF між Leaf-1 і Spine-1 у стандартному режимі `BROADCAST` і збережіть `show ip ospf database network`.',
          'Застосуйте `ip ospf network point-to-point` з обох боків, перевірте перехід у `FULL/ -` і зникнення LSA Type-2 Network.',
          'Увімкніть `auto-cost reference-bandwidth 400 Gbps` на обох пристроях і переконайтеся, що `show ip route ospf` коректно оновив вартості.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому в проєктах OSPF Spine-Leaf на NX-OS на кожному маршрутизованому Ethernet-лінку задають `ip ospf network point-to-point`?',
          a: 'B1-B2: Це пропускає вибори DR/BDR і прибирає зайві LSA Type-2 Network із бази OSPF. Деталі Senior: На point-to-point `/31` лінку є лише два маршрутизатори. Залишення режиму `BROADCAST` за замовчуванням марнує час на Wait-таймер і створює зайві LSA Type-2; режим `point-to-point` зменшує LSDB, спрощує граф SPF і прискорює збіжність.'
        },
        {
          q: 'Що відбудеться, якщо один кінець лінка OSPF використовує `network point-to-point`, а інший залишається на `network broadcast`?',
          a: 'B1-B2: Сусіди все одно встановлять стан `FULL`, тому проблема виглядає прихованою, але маршрути OSPF не потраплять до таблиці маршрутизації. Деталі Senior: Пір у режимі `BROADCAST` очікує LSA Type-2 від DR для перевірки двостороннього звʼязку, тоді як пір `point-to-point` не генерує Type-2. Алгоритм SPF відбраковує ці шляхи й не інсталює їх у URIB.'
        },
        {
          q: 'Чому на фабриках 100G/400G потрібно змінювати стандартний `auto-cost reference-bandwidth` у NX-OS?',
          a: 'B1-B2: Стандартна опорна смуга 40 Gbps дає лінкам 40G, 100G і 400G однакову вартість OSPF, що дорівнює 1. Деталі Senior: Оскільки метрика OSPF обчислюється як `reference-bandwidth / interface-bandwidth` із мінімумом `1`, збереження `40 Gbps` не дозволяє OSPF віддати перевагу 400G-аплінку перед 40G. Значення `400 Gbps` (однакове на всіх маршрутизаторах) відновлює точне розрізнення метрик.'
        },
        {
          q: 'Як OSPF Graceful Restart дозволяє не втрачати трафік під час перемикання супервізора Nexus?',
          a: 'B1-B2: Комутатор, що перезавантажується, просить сусідів OSPF тимчасово продовжувати маршрутизацію через нього під час рестарту площини керування. Деталі Senior: Супервізор надсилає Grace-LSA (`RFC 3623`), утримує чинні апаратні таблиці UFIB/ASIC на час перемикання й тихо відновлює LSDB — за умови підтримки Grace-Helper сусідами та стабільності топології.'
        }
      ]
    },
    {
      title: 'OSPF w NX-OS: feature ospf, łącza Point-to-Point, BFD, Graceful-Restart i RIB vs FIB',
      designBrief:
        'Zaprojektuj underlay OSPFv2 w Cisco NX-OS z użyciem wiązania obszarów na interfejsach, optymalizacji network point-to-point, szybkiego wykrywania awarii BFD, graceful-restart oraz kontroli konwergencji RIB-to-FIB.',
      overview:
        'W przeciwieństwie do klasycznego IOS, gdzie `network <ip> <wildcard> area <id>` dopasowuje interfejsy niejawnie, **OSPFv2 w Cisco NX-OS** (`RFC 2328`) wymaga `feature ospf` i stosuje **model aktywacji oparty na interfejsach** (`ip router ospf <tag> area <area>`). W fabricach Spine-Leaf połączenie `ip ospf network point-to-point`, `passive-interface default`, sprzętowego **BFD** i **Graceful Restart (NSF)** eliminuje zbędne wybory DR/BDR, zmniejsza narzut LSA Type-2 i przyspiesza zbieżność RIB/FIB.',
      keyConcepts: [
        {
          term: 'Aktywacja OSPF na interfejsie i tryb Passive Default',
          detail:
            'W sekcji `router ospf UNDERLAY` NX-OS zaleca globalne ustawienie `passive-interface default`, aby serwerowe SVI rozgłaszały podsieci bez tworzenia niepożądanych sąsiedztw, a następnie selektywne włączenie `no ip ospf passive-interface` i `ip router ospf UNDERLAY area 0.0.0.0` na uplinkach spine/leaf.'
        },
        {
          term: 'Optymalizacja ip ospf network point-to-point',
          detail:
            'Porty Ethernet domyślnie używają typu sieci OSPF `BROADCAST`, uruchamiając 40-sekundowy timer Wait dla wyborów DR/BDR i generując LSA Type-2 Network na każdym łączu P2P. Ustawienie `ip ospf network point-to-point` na trasowanych łączach `/31` usuwa elekcję DR/BDR i redukuje rozmiar LSDB.'
        },
        {
          term: 'Graceful Restart (RFC 3623) i integracja BFD',
          detail:
            'Włączenie `graceful-restart` zachowuje sprzętowe wpisy FIB podczas planowanego przełączenia nadzorcy (supervisor) lub ISSU, gdy proces OSPF restartuje i resynchronizuje LSDB za pomocą Grace-LSA. Z kolei `ip ospf bfd` wykrywa awarie fizyczne i optyczne w milisekundach bez czekania na 40-sekundowy Dead timer.'
        }
      ],
      architectureDetails: [
        {
          title: 'Jawny Router-ID i Reference Bandwidth',
          detail:
            'NX-OS domyślnie ustawia OSPF `auto-cost reference-bandwidth` na `40 Gbps` (40000 Mbps) — dlatego uplinki 100G i 400G dostają identyczny koszt `1`, o ile nie podniesie się progu (np. `auto-cost reference-bandwidth 400 Gbps`). Zawsze przypisuj `router-id` do Loopback0.'
        },
        {
          title: 'Zbieżność OSPF RIB vs sprzętowy FIB',
          detail:
            'Po zakończeniu obliczeń SPF (`show ip ospf spf-runs`) OSPF instaluje najlepsze ścieżki i ścieżki ECMP w URIB (`show ip route ospf`), które UFIB (`show forwarding ipv4 route`) programuje w sprzętowych grupach przyległości ASIC. Dostosuj zachowawczo `timers throttle spf`, aby unikać mikropętli przy niestabilnych łączach.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: oba końce łącza OSPF Spine-Leaf muszą mieć identyczne `mtu` (np. `mtu 9216`), typ `network` (`point-to-point` vs `broadcast`), ID obszaru oraz uwierzytelnianie; niezgodność MTU na stałe blokuje sąsiedztwo w stanie `EXSTART`/`EXCHANGE`. Sprawdź także obsługę i stabilność BFD po obu stronach przed włączeniem `ip ospf bfd` w produkcji.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: zapisz `checkpoint pre-ospf-chg` oraz `show ip ospf neighbors` przed zmianą `network point-to-point`, `reference-bandwidth` lub `bfd` na aktywnych łączach fabricu. Jeśli sąsiedztwo utknie w `EXSTART` lub `INIT`, cofnij parametr interfejsu (`no ip ospf network point-to-point` albo `no ip ospf bfd`) lub wykonaj `rollback running-config checkpoint pre-ospf-chg`.'
        }
      ],
      cliTitles: [
        'Konfiguracja OSPFv2 Spine-Leaf Underlay w NX-OS (Simulated evidence)',
        'Weryfikacja sąsiadów OSPF, typu sieci interfejsu, RIB i FIB (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip ospf neighbors` pokazuje `FULL/ -` (bez DR/BDR), `show ip ospf interface Ethernet1/49` potwierdza `Network Type POINT_TO_POINT`, `Cost: 4`, `BFD is enabled`, a `show forwarding ipv4 route` wyświetla odpowiadające sprzętowe ścieżki ECMP do zdalnych `/32` Loopback0.',
      comparisonTable: {
        title: 'OSPF Broadcast vs Point-to-Point na łączach Nexus Spine-Leaf',
        headers: ['Parametr', 'Broadcast (Domyślny w NX-OS)', 'Point-to-Point (Zalecany dla P2P)'],
        rows: [
          ['Wybory DR / BDR', 'Tak (timer Wait + role DR/BDR)', 'Brak (`FULL/ -`)'],
          ['LSA Type-2 Network', 'Generowane na każdą podsieć tranzytową', 'Wyeliminowane (tylko LSA Type-1 Router)'],
          ['Szybkość konwergencji', 'Wolniejsza przez wybory DR/BDR', 'Szybszy SPF i mniejszy narzut LSDB'],
          ['Ryzyko niezgodności', 'Musi się zgadzać po obu stronach', 'Musi się zgadzać po obu stronach (`ip ospf network point-to-point`)']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sąsiedztwo OSPF utknęło w stanie EXSTART lub EXCHANGE między przełącznikiem Nexus leaf i spine',
          causes: [
            'Niezgodność MTU na łączu (np. Leaf `mtu 9216` vs Spine `1500`), powodująca odrzucanie pakietów DBD.',
            'Jednokierunkowa utrata ramek jumbo na pośrednim sprzęcie optycznym lub transportowym.'
          ],
          resolution: [
            'Porównaj `show interface Ethernet1/49 | include MTU` po obu stronach i wyrównaj do `mtu 9216` na całej ścieżce.',
            'Zweryfikuj przejście ramek jumbo poleceniem `ping <peer-ip> df-bit packet-size 9188` przed restartem sesji OSPF (`clear ip ospf neighbor`).'
          ]
        },
        {
          symptom: 'Sąsiad OSPF osiąga stan FULL, ale prefiksy Loopback0 nie instalują się w SPF/RIB',
          causes: [
            'Jedna strona skonfigurowała `ip ospf network point-to-point`, podczas gdy druga pozostała w `BROADCAST` (niezgodność Type-1 vs Type-2 LSA).',
            'Zduplikowany `router-id` na dwóch przełącznikach leaf w tym samym obszarze.'
          ],
          resolution: [
            'Uruchom `show ip ospf interface` na obu sąsiadach i upewnij się, że oba raportują `Network Type POINT_TO_POINT`.',
            'Sprawdź unikalność `show ip ospf` Router ID na każdym przełączniku (adres IP `Loopback0`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: interfejsowy OSPFv2 Spine-Leaf Underlay z Point-to-Point i BFD',
        objectives: [
          'Skonfigurować `feature ospf` z `passive-interface default` i jawnym `router-id`',
          'Porównać LSA Type-2 w bazie LSDB przed i po włączeniu `ip ospf network point-to-point`'
        ],
        steps: [
          'Zestaw sąsiedztwo OSPF między Leaf-1 i Spine-1 w domyślnym trybie `BROADCAST` i zapisz `show ip ospf database network`.',
          'Zastosuj `ip ospf network point-to-point` po obu stronach, sprawdź przejście do `FULL/ -` i zniknięcie LSA Type-2 Network.',
          'Włącz `auto-cost reference-bandwidth 400 Gbps` na obu urządzeniach i potwierdź aktualizację kosztów w `show ip route ospf`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego projekty OSPF Spine-Leaf w NX-OS konfigurują `ip ospf network point-to-point` na każdym trasowanym łączu Ethernet?',
          a: 'B1-B2: Pomija to elekcję DR/BDR i usuwa zbędne LSA Type-2 Network z bazy OSPF. Szczegóły Senior: Na łączu `/31` point-to-point istnieją tylko dwa routery. Domyślny tryb `BROADCAST` marnuje czas na timer Wait i tworzy nadmiarowe LSA Type-2; `point-to-point` zmniejsza LSDB, upraszcza graf SPF i przyspiesza konwergencję.'
        },
        {
          q: 'Co się stanie, jeśli jeden koniec łącza OSPF używa `network point-to-point`, a drugi pozostaje na `network broadcast`?',
          a: 'B1-B2: Sąsiedzi nadal przejdą do stanu `FULL`, więc problem wydaje się ukryty, lecz trasy OSPF nie trafią do tablicy routingu. Szczegóły Senior: Peer w trybie `BROADCAST` oczekuje LSA Type-2 od DR do walidacji dwukierunkowej, podczas gdy peer `point-to-point` pomija Type-2. Algorytm SPF odrzuca takie ścieżki podczas budowy drzewa i nie instaluje ich w URIB.'
        },
        {
          q: 'Dlaczego w fabricach 100G/400G trzeba zmienić domyślne `auto-cost reference-bandwidth` w NX-OS?',
          a: 'B1-B2: Domyślna przepustowość referencyjna 40 Gbps nadaje łączom 40G, 100G i 400G dokładnie ten sam koszt OSPF równy 1. Szczegóły Senior: Ponieważ koszt OSPF wynosi `reference-bandwidth / interface-bandwidth` z minimum równym `1`, pozostawienie `40 Gbps` uniemożliwia preferowanie łącza 400G ponad 40G. Ustawienie `400 Gbps` spójnie na wszystkich routerach przywraca poprawne zróżnicowanie metryk.'
        },
        {
          q: 'W jaki sposób OSPF Graceful Restart unika utraty ruchu danych podczas przełączenia nadzorcy (supervisor switchover) w Nexus?',
          a: 'B1-B2: Restartujący przełącznik prosi sąsiadów OSPF o tymczasowe utrzymanie routingu przez niego podczas przeładowania płaszczyzny sterowania. Szczegóły Senior: Nadzorca wysyła Grace-LSA (`RFC 3623`), zachowuje istniejące sprzętowe tablice UFIB/ASIC w oknie przełączenia i po cichu odbudowuje LSDB — pod warunkiem obsługi Grace-Helper przez sąsiadów i stabilnej topologii.'
        }
      ]
    }
  );

  // =========================================================================
  // 6. nx5d2a-l3-bgp-nxos
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-bgp-nxos',
    {
      title: 'BGP у NX-OS: eBGP/iBGP Spine-Leaf Underlay, maximum-paths, Route-Maps і soft-reconfiguration',
      designBrief:
        'Побудуйте eBGP та iBGP Spine-Leaf underlay згідно з RFC 7938 на Nexus 9000 з урахуванням обовʼязкових eBGP route-map у NX-OS, ECMP maximum-paths та неруйнівного Route Refresh проти soft-reconfiguration.',
      overview:
        'Великі центри даних дедалі частіше обирають **eBGP** (`RFC 7938`) як єдиний протокол underlay Spine-Leaf — відмовляючись від звʼязки IGP+BGP — або поєднують **iBGP** зі Spine Route Reflector поверх OSPF/IS-IS. У **Cisco NX-OS** `feature bgp` має важливі операційні відмінності від IOS: піри eBGP за замовчуванням відхиляють усі префікси без явних **вхідних/вихідних `route-map`** (`RFC 8212`), ECMP вимагає `maximum-paths`, а оновлення політик спирається на **Route Refresh** (`RFC 2918`) замість витратної памʼяті `soft-reconfiguration inbound`.',
      keyConcepts: [
        {
          term: 'Політика eBGP за замовчуванням у NX-OS (RFC 8212)',
          detail:
            'У сучасних релізах NX-OS налаштування eBGP-сусіда (`remote-as` != локальний ASN) без `route-map <name> in` і `route-map <name> out` під `address-family ipv4 unicast` блокує обмін префіксами за замовчуванням (`ebgp-requires-policy`). Завжди привʼязуйте явні route-map на базі prefix-list для гігієни префіксів Spine-Leaf.'
        },
        {
          term: 'Архітектура ASN у eBGP Spine-Leaf (RFC 7938)',
          detail:
            'У класичному underlay RFC 7938 кожен комутатор Leaf використовує унікальний приватний ASN (`65101`, `65102`, ...), тоді як усі Spine спільно мають один Spine ASN (`65000`). Унікальні ASN для кожного Leaf гарантують природний захист від петель через AS-Path без небезпечного `allowas-in`.'
        },
        {
          term: 'ECMP maximum-paths і компроміси soft-reconfiguration',
          detail:
            'За замовчуванням BGP інсталює лише 1 найкращий шлях. Налаштування `maximum-paths 8` (та `maximum-paths ibgp 8` для iBGP) в `address-family ipv4 unicast` відкриває ECMP через Spine. Уникайте зайвого `soft-reconfiguration inbound` на великих пірах, адже це дублює Adj-RIB-In у RAM; сучасні піри NX-OS автоматично узгоджують Route Refresh (`clear bgp ... soft in`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Прямий P2P eBGP проти iBGP через Loopback',
          detail:
            'Сесії eBGP underlay зазвичай будуються напряму поверх фізичних `/31` P2P-інтерфейсів, щоб падіння лінка миттєво активувало `fast-external-fallover` без `ebgp-multihop`. Навпаки, сесії iBGP встановлюються між адресами Loopback0 `/32` через `update-source loopback0` поверх IGP ECMP.'
        },
        {
          title: 'Вирівнювання шляхів і bestpath as-path multipath-relax',
          detail:
            'У нестандартних багаторівневих топологіях Clos, де шляхи мають однакову довжину AS-Path, але різні номери AS, команда `bestpath as-path multipath-relax` дозволяє ECMP через різні ASN Spine. Без неї BGP вимагає ідентичної послідовності AS-Path.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: ніколи не скидайте активну сесію BGP жорсткою командою `clear bgp *` (або `clear ip bgp *`) у продакшені — це розриває TCP-сесії та зупиняє весь транзитний трафік через leaf. Памʼятайте також, що пропуск `route-map ... in/out` на eBGP-сусідах NX-OS залишає сесію в `Established` з `0` обміняних префіксів.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: перед зміною `route-map`, `prefix-list` або `maximum-paths` у BGP збережіть `checkpoint pre-bgp-chg` і зафіксуйте `show bgp ipv4 unicast summary`. Якщо route-map відфільтрував потрібні префікси, поверніть попередню політику й виконайте неруйнівне `clear bgp ipv4 unicast <peer-ip> soft in` / `soft out` (або `rollback running-config checkpoint pre-bgp-chg`).'
        }
      ],
      cliTitles: [
        'eBGP Leaf Underlay за RFC 7938 із явними Route-Maps та ECMP (Simulated evidence)',
        'Перевірка стану сесій BGP, отриманих/анонсованих префіксів та ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast summary` показує пірів Spine у стані `Established` із `PfxRcd > 0`, `show bgp ipv4 unicast neighbors` підтверджує підтримку `Route-Refresh` без `soft-reconfiguration inbound`, а `show bgp ipv4 unicast 10.255.255.12/32` відображає `multipath`-шляхи до межі `maximum-paths 8`.',
      comparisonTable: {
        title: 'eBGP Spine-Leaf Underlay проти OSPF + iBGP Underlay на Nexus 9000',
        headers: ['Критерій', 'Чистий eBGP Underlay (RFC 7938)', 'OSPF Underlay + iBGP Route-Reflector'],
        rows: [
          ['Кількість протоколів', 'Один протокол (лише BGP)', 'Два протоколи (OSPF для Loopback + iBGP)'],
          ['Захист від петель AS-Path', 'Вбудована перевірка AS-Path (`AS 65000` на Spine)', 'Потребує правил Cluster-ID / Originator-ID RR'],
          ['Гранулярність політик', 'Нативні prefix-list і route-map на кожен лінк', 'Плаский OSPF; політики переважно в iBGP'],
          ['Активація ECMP', 'Потребує `maximum-paths` (+ `multipath-relax` за різних AS)', 'Нативний ECMP в OSPF + `maximum-paths ibgp`'],
          ['Особливість NX-OS', 'Обовʼязкові вхідні/вихідні eBGP route-map', 'Узгодження MTU і типу мережі на P2P-лінках OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сесія eBGP перебуває в Established у `show bgp summary`, але 0 префіксів отримано чи анонсовано',
          causes: [
            'Активна політика NX-OS `ebgp-requires-policy`, а сусід не має `route-map ... in` і `route-map ... out` під `address-family ipv4 unicast`.',
            'Prefix-list у `RM-EBGP-UNDERLAY` відхиляє `/32` Loopback через відсутність `eq 32` або `le 32`.'
          ],
          resolution: [
            'Перевірте `show bgp ipv4 unicast neighbors <ip>` на відсутність `Inbound/Outbound route-map` або відхилення політикою.',
            'Привʼяжіть явні `route-map ... in` і `out` для `/32` пулу underlay та оновіть мʼяко через `clear bgp ipv4 unicast <ip> soft`.'
          ]
        },
        {
          symptom: 'BGP отримує кілька шляхів через Spine для віддаленого Loopback Leaf, але в RIB/FIB потрапляє лише 1 next-hop',
          causes: [
            'Пропущено `maximum-paths <N>` під `address-family ipv4 unicast` (за замовчуванням 1).',
            'Атрибути відрізняються (нерівна довжина AS-Path, MED або різні ASN Spine без `bestpath as-path multipath-relax`).'
          ],
          resolution: [
            'Налаштуйте `maximum-paths 8` (і `maximum-paths ibgp 8` для iBGP) в `address-family ipv4 unicast`.',
            'Виконайте `show bgp ipv4 unicast <prefix>`, щоб побачити причину відхилення додаткових шляхів від multipath.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: eBGP Spine-Leaf Underlay за RFC 7938 із політиками та ECMP',
        objectives: [
          'Спостерігати дію політики NX-OS за замовчуванням для eBGP без route-map',
          'Увімкнути багатошляховий Spine ECMP і перевірити неруйнівне оновлення через Route Refresh'
        ],
        steps: [
          'Зʼєднайте Leaf-1 (`AS 65101`) із Spine-1 (`AS 65000`) і Spine-2 (`AS 65000`) без route-map та переконайтеся, що обмін становить `0` префіксів попри `Established`.',
          'Привʼяжіть `RM-EBGP-UNDERLAY-IN` і `RM-EBGP-UNDERLAY-OUT` для `10.255.255.0/24 eq 32`, виконайте `clear bgp ipv4 unicast * soft` та перевірте появу `/32` Leaf-2.',
          'Додайте `maximum-paths 8` і перегляньте `show ip route 10.255.255.12/32`, щоб підтвердити інсталяцію обох Spine next-hop.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому сесія eBGP у сучасному NX-OS переходить у `Established`, але обмінюється нулем маршрутів, якщо забути `route-map`?',
          a: 'B1-B2: NX-OS за замовчуванням дотримується `RFC 8212`, вимагаючи явних вхідних і вихідних route-map на пірах eBGP до прийому чи анонсування префіксів. Деталі Senior: На відміну від старого IOS, що мовчки пропускав усі маршрути eBGP без фільтрів, NX-OS блокує неконтрольований обмін, аби запобігти випадковим витокам маршрутів. Кожен eBGP-сусід потребує `route-map ... in` і `route-map ... out`.'
        },
        {
          q: 'Чому `soft-reconfiguration inbound` зазвичай непотрібний і небажаний на масштабі в NX-OS BGP?',
          a: 'B1-B2: Він подвоює споживання памʼяті таблицею BGP через зберігання нефільтрованої копії отриманих маршрутів, тоді як сучасний BGP використовує Route Refresh. Деталі Senior: Коли обидва піри узгоджують можливість `Route-Refresh` (`RFC 2918`), команда `clear bgp ipv4 unicast <ip> soft in` просить піра повторно надіслати Adj-RIB-Out на вимогу без витрати оперативної памʼяті супервізора на дублікат Adj-RIB-In.'
        },
        {
          q: 'У фабриці Clos за RFC 7938, де всі Spine мають спільний `AS 65000`, чому кожен Leaf повинен мати унікальний ASN?',
          a: 'B1-B2: Якби два Leaf мали однаковий ASN, механізм запобігання петлям AS-Path у BGP відкидав би маршрути іншого Leaf після проходження через Spine. Деталі Senior: Коли Leaf-1 (`AS 65101`) анонсує префікс до Spine (`AS 65000`), Spine додає `65000` і передає на Leaf-2. Якби Leaf-2 також працював в `AS 65101`, він побачив би власний ASN в AS-Path і відхилив би маршрут без ризикованого `allowas-in`.'
        },
        {
          q: 'Чому eBGP Spine-Leaf underlay уникають `ebgp-multihop` і будують піринг напряму через фізичні `/31` інтерфейси?',
          a: 'B1-B2: Прямий піринг через інтерфейс миттєво падає при розриві фізичного лінка й уникає рекурсивних петель маршрутизації. Деталі Senior: При прямому `/31` eBGP-пірингу падіння порту негайно активує `fast-external-fallover`, не чекаючи Hold Timer і не залежачи від окремого IGP для досяжності Loopback.'
        }
      ]
    },
    {
      title: 'BGP w NX-OS: eBGP/iBGP Spine-Leaf Underlay, maximum-paths, Route-Maps i soft-reconfiguration',
      designBrief:
        'Zaprojektuj underlay eBGP i iBGP Spine-Leaf zgodny z RFC 7938 na Nexus 9000 z uwzględnieniem obowiązkowych route-map eBGP w NX-OS, ECMP maximum-paths oraz bezinwazyjnego Route Refresh vs soft-reconfiguration.',
      overview:
        'Wielkoskalowe centra danych coraz częściej wybierają **eBGP** (`RFC 7938`) jako jedyny protokół underlay Spine-Leaf — eliminując zależność IGP+BGP — lub łączą **iBGP** z Spine Route Reflector na bazie OSPF/IS-IS. W **Cisco NX-OS** `feature bgp` wymusza kluczowe reguły inne niż w IOS: sąsiedzi eBGP domyślnie odrzucają wszystkie prefiksy bez jawnych **przychodzących/wychodzących `route-map`** (`RFC 8212`), ECMP wymaga `maximum-paths`, a odświeżanie polityk korzysta z **Route Refresh** (`RFC 2918`) zamiast pamięciożernego `soft-reconfiguration inbound`.',
      keyConcepts: [
        {
          term: 'Domyślna polityka eBGP w NX-OS (RFC 8212)',
          detail:
            'W nowoczesnych wydaniach NX-OS skonfigurowanie sąsiada eBGP (`remote-as` != lokalny ASN) bez `route-map <name> in` i `route-map <name> out` w `address-family ipv4 unicast` domyślnie blokuje wymianę prefiksów (`ebgp-requires-policy`). Zawsze dołączaj jawne route-mapy oparte na prefix-listach dla higieny prefiksów Spine-Leaf.'
        },
        {
          term: 'Architektura ASN w eBGP Spine-Leaf (RFC 7938)',
          detail:
            'W klasycznym underlayu RFC 7938 każdy przełącznik Leaf używa unikalnego prywatnego ASN (`65101`, `65102`, ...), podczas gdy wszystkie Spine współdzielą jeden Spine ASN (`65000`). Unikalne ASN dla każdego Leaf zachowują naturalną ochronę przed pętlami AS-Path bez niebezpiecznego `allowas-in`.'
        },
        {
          term: 'ECMP maximum-paths i kompromisy soft-reconfiguration',
          detail:
            'Domyślnie BGP instaluje tylko 1 najlepszą ścieżkę. Konfiguracja `maximum-paths 8` (oraz `maximum-paths ibgp 8` dla iBGP) pod `address-family ipv4 unicast` odblokowuje ECMP przez Spine. Unikaj zbędnego `soft-reconfiguration inbound` przy dużej skali, gdyż przechowuje duplikat niefiltrowanego Adj-RIB-In w RAM; nowoczesne peery NX-OS negocjują Route Refresh automatycznie (`clear bgp ... soft in`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Bezpośredni P2P eBGP vs iBGP przez Loopback',
          detail:
            'Sesje eBGP underlay zestawia się zazwyczaj bezpośrednio na fizycznych interfejsach `/31` P2P, aby awaria łącza natychmiast wyzwalała `fast-external-fallover` bez `ebgp-multihop`. Natomiast sesje iBGP łączą adresy Loopback0 `/32` przez `update-source loopback0` nad ECMP z IGP.'
        },
        {
          title: 'Poluzowanie ścieżek i bestpath as-path multipath-relax',
          detail:
            'W niestandardowych wielopoziomowych architekturach Clos, gdzie ścieżki mają równą długość AS-Path, lecz różne numery AS, `bestpath as-path multipath-relax` umożliwia instalację ECMP przez różne ASN Spine. Bez tego BGP wymaga identycznych sekwencji AS-Path.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: nigdy nie resetuj aktywnej sesji BGP twardym `clear bgp *` (ani `clear ip bgp *`) w produkcji — zrywa to sesje TCP i przerywa cały ruch tranzytowy przez leaf. Pamiętaj również, że pominięcie `route-map ... in/out` na sąsiadach eBGP w NX-OS pozostawia sesje w stanie `Established` z `0` wymienionych prefiksów.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: przed modyfikacją `route-map`, `prefix-list` lub `maximum-paths` w BGP zapisz `checkpoint pre-bgp-chg` oraz `show bgp ipv4 unicast summary`. Jeśli route-map odfiltruje właściwe prefiksy, przywróć poprzednią politykę i wykonaj bezinwazyjne `clear bgp ipv4 unicast <peer-ip> soft in` / `soft out` (lub `rollback running-config checkpoint pre-bgp-chg`).'
        }
      ],
      cliTitles: [
        'Underlay eBGP Leaf wg RFC 7938 z jawnymi Route-Maps i ECMP (Simulated evidence)',
        'Weryfikacja stanu sesji BGP, otrzymanych/ogłaszanych prefiksów i ECMP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bgp ipv4 unicast summary` wykazuje peerów Spine w stanie `Established` z `PfxRcd > 0`, `show bgp ipv4 unicast neighbors` potwierdza wynegocjowaną funkcję `Route-Refresh` bez potrzeby `soft-reconfiguration inbound`, a `show bgp ipv4 unicast 10.255.255.12/32` prezentuje ścieżki `multipath` do limitu `maximum-paths 8`.',
      comparisonTable: {
        title: 'eBGP Spine-Leaf Underlay vs OSPF + iBGP Underlay na Nexus 9000',
        headers: ['Wymiar', 'Czysty eBGP Underlay (RFC 7938)', 'OSPF Underlay + iBGP Route-Reflector'],
        rows: [
          ['Liczba protokołów', 'Jeden protokół (tylko BGP)', 'Dwa protokoły (OSPF dla Loopback + iBGP)'],
          ['Ochrona przed pętlami AS-Path', 'Wbudowana kontrola AS-Path (`AS 65000` na Spine)', 'Wymaga reguł Cluster-ID / Originator-ID RR'],
          ['Granularność polityk', 'Natywne prefix-listy i route-mapy na łącze', 'Płaski OSPF; polityki głównie w iBGP'],
          ['Aktywacja ECMP', 'Wymaga `maximum-paths` (+ `multipath-relax` przy różnych AS)', 'Natywne ECMP w OSPF + `maximum-paths ibgp`'],
          ['Pułapka NX-OS', 'Obowiązkowe przychodzące/wychodzące route-mapy eBGP', 'Zgodność MTU i typu sieci na łączach P2P OSPF']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja eBGP ma stan Established w `show bgp summary`, ale 0 prefiksów jest odbieranych lub rozgłaszanych',
          causes: [
            'Domyślna reguła NX-OS `ebgp-requires-policy` jest aktywna, a sąsiad nie ma `route-map ... in` i `route-map ... out` pod `address-family ipv4 unicast`.',
            'Prefix-list podpięta do `RM-EBGP-UNDERLAY` odrzuca `/32` Loopback z powodu braku `eq 32` lub `le 32`.'
          ],
          resolution: [
            'Sprawdź `show bgp ipv4 unicast neighbors <ip>` pod kątem braku `Inbound/Outbound route-map` lub odrzucenia przez politykę.',
            'Przypisz jawne `route-map ... in` i `out` dopuszczające pulę `/32` underlay i odśwież miękko przez `clear bgp ipv4 unicast <ip> soft`.'
          ]
        },
        {
          symptom: 'BGP odbiera wiele ścieżek Spine dla zdalnego Loopback Leaf, ale tylko 1 next-hop trafia do RIB/FIB',
          causes: [
            'Pominięto `maximum-paths <N>` pod `address-family ipv4 unicast` (domyślnie 1).',
            'Atrybuty różnią się (nierówna długość AS-Path, MED lub różne ASN Spine bez `bestpath as-path multipath-relax`).'
          ],
          resolution: [
            'Skonfiguruj `maximum-paths 8` (oraz `maximum-paths ibgp 8` dla iBGP) w `address-family ipv4 unicast`.',
            'Uruchom `show bgp ipv4 unicast <prefix>`, aby ustalić, dlaczego dodatkowe ścieżki nie zostały zakwalifikowane do multipath.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: eBGP Spine-Leaf Underlay wg RFC 7938 z politykami i ECMP',
        objectives: [
          'Zaobserwować domyślne egzekwowanie polityki eBGP w NX-OS przy braku route-map',
          'Włączyć wielościeżkowe ECMP Spine i zweryfikować bezinwazyjne aktualizacje przez Route Refresh'
        ],
        steps: [
          'Zestaw sesje Leaf-1 (`AS 65101`) ze Spine-1 (`AS 65000`) i Spine-2 (`AS 65000`) bez route-map i sprawdź, że wymienianych jest `0` prefiksów mimo `Established`.',
          'Zastosuj `RM-EBGP-UNDERLAY-IN` i `RM-EBGP-UNDERLAY-OUT` dla `10.255.255.0/24 eq 32`, wykonaj `clear bgp ipv4 unicast * soft` i potwierdź pojawienie się `/32` Leaf-2.',
          'Dodaj `maximum-paths 8` i sprawdź `show ip route 10.255.255.12/32`, aby zweryfikować jednoczesną instalację obu next-hopów Spine.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego sesja eBGP w nowoczesnym NX-OS przechodzi do `Established`, ale wymienia zero tras, jeśli zapomnisz o `route-map`?',
          a: 'B1-B2: NX-OS domyślnie egzekwuje `RFC 8212`, wymagając jawnych przychodzących i wychodzących route-map na peerach eBGP przed przyjęciem lub rozgłoszeniem prefiksów. Szczegóły Senior: W odróżnieniu od starszego IOS, który po cichu przepuszczał wszystkie trasy eBGP bez filtrów, NX-OS blokuje niekontrolowanych peerów eBGP, aby zapobiegać przypadkowym wyciekom tras. Każdy sąsiad eBGP wymaga `route-map ... in` i `route-map ... out`.'
        },
        {
          q: 'Dlaczego `soft-reconfiguration inbound` jest zazwyczaj zbędne i odradzane w dużej skali w NX-OS BGP?',
          a: 'B1-B2: Podwaja zużycie pamięci tablicy BGP przez przechowywanie niefiltrowanej kopii odebranych tras, podczas gdy nowoczesny BGP używa Route Refresh. Szczegóły Senior: Gdy oba peery wynegocjują zdolność `Route-Refresh` (`RFC 2918`), `clear bgp ipv4 unicast <ip> soft in` prosi peera o ponowne przesłanie Adj-RIB-Out na żądanie bez marnowania RAM-u nadzorcy na dodatkowy Adj-RIB-In.'
        },
        {
          q: 'W fabricu Clos wg RFC 7938, gdzie wszystkie Spine współdzielą `AS 65000`, dlaczego każdy Leaf musi mieć unikalny ASN?',
          a: 'B1-B2: Gdyby dwa Leafy współdzieliły ten sam ASN, mechanizm zapobiegania pętlom AS-Path w BGP odrzucałby trasy z drugiego Leaf po przejściu przez Spine. Szczegóły Senior: Gdy Leaf-1 (`AS 65101`) ogłasza prefiks do Spine (`AS 65000`), Spine dopisuje `65000` i wysyła do Leaf-2. Gdyby Leaf-2 też używał `AS 65101`, wykryłby własny ASN w AS-Path i odrzucił trasę bez ryzykownych obejść `allowas-in`.'
        },
        {
          q: 'Dlaczego underlaye eBGP Spine-Leaf unikają `ebgp-multihop` i zestawiają sesje bezpośrednio na fizycznych adresach `/31`?',
          a: 'B1-B2: Bezpośredni peering na interfejsie zrywa się natychmiast po awarii łącza fizycznego i unika rekurencyjnych pętli routingu. Szczegóły Senior: Przy bezpośrednim peeringu `/31` eBGP utrata łącza natychmiast wyzwala `fast-external-fallover` bez czekania na BGP Hold Timer ani polegania na osobnym IGP dla osiągalności Loopbacków.'
        }
      ]
    }
  );

  // =========================================================================
  // 7. nx5d2a-l3-ecmp-forwarding
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-ecmp-forwarding',
    {
      title: 'Пересилання ECMP, різноманітність шляхів та апаратна інсталяція маршрутів на Nexus 9000',
      designBrief:
        'Спроєктуйте апаратну різноманітність шляхів ECMP на ASIC Nexus Cloud Scale, усуньте поляризацію хешування між рівнями, інспектуйте групи суміжності пересилання та керуйте відмовостійким дренуванням лінків.',
      overview:
        'Маршрутизація Equal-Cost Multi-Path (**ECMP**) забезпечує горизонтальне масштабування пропускної здатності у фабриках Spine-Leaf, розподіляючи потоки між до 8, 16, 32 або 64 рівноцінними next-hop безпосередньо всередині **Cloud Scale ASIC** Nexus. Проте саме по собі `maximum-paths` у площині керування не усуває **поляризацію хешування ECMP** (коли нижчестоящі комутатори систематично залишають половину аплінків порожніми) і не гарантує плавного перехешування при падінні одного spine-лінка.',
      keyConcepts: [
        {
          term: 'Апаратні групи суміжності ECMP (show forwarding adjacency)',
          detail:
            'Коли URIB інсталює кілька рівноцінних next-hop для префікса, UFIB будує єдину спільну **апаратну групу суміжності ECMP** (`show forwarding ipv4 route` -> `show forwarding adjacency`), що вказує на кожен вихідний інтерфейс і L2 rewrite MAC. Усі префікси з ідентичним набором Spine next-hop перевикористовують одну ECMP-групу для економії памʼяті ASIC.'
        },
        {
          term: 'Поляризація хешування ECMP між рівнями Spine-Leaf',
          detail:
            'Якщо кожен Leaf і Spine використовує ідентичну детерміновану 5-tuple хеш-функцію та однакове зерно (seed), потоки, що потрапили на Spine-1, прибувають туди вже з відфільтрованою ентропією — змушуючи Spine-1 обирати лише вузьку підмножину даунлінків (**hash polarization**). NX-OS усуває це через унікальний `universal-id <seed>` у `ip load-sharing` на кожному комутаторі та симетричний вибір `source-destination port`.'
        },
        {
          term: 'Стійкість ECMP проти повторного перехешування',
          detail:
            'За стандартного хешування за модулем `hash % N` втрата 1 із 4 аплінків (`N=4 -> 3`) перехешовує *усі* активні TCP-потоки на 3 решту лінки, спричиняючи коротку перестановку пакетів. Платформи Cloud Scale підтримують **ECMP resilient hashing** або плавне виведення через BGP/OSPF (`graceful-shutdown` / `max-metric`) перед обслуговуванням.'
        }
      ],
      architectureDetails: [
        {
          title: 'Симетричний кортеж балансування L3 + L4',
          detail:
            'Глобально налаштуйте в NX-OS `ip load-sharing address source-destination port universal-id <1-4294967295>`. Призначення унікальних `universal-id` для різних вузлів/рівнів розриває поляризацію, а включення L4 `port` розподіляє потужні elephant-потоки між однією парою серверних IP (наприклад, багатопотокові бекапи чи сховища).'
        },
        {
          title: 'Комбіноване хешування Port-Channel + ECMP',
          detail:
            'Коли next-hop ECMP сам є L3 Port-Channel (`Po49`), трафік проходить два незалежні етапи хешування: вибір L3 ECMP серед маршрутних next-hop і вибір фізичного порту `port-channel load-balance`. Тримайте алгоритми або seed для L3 ECMP і Port-Channel різними, щоб уникнути взаємної поляризації.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: зміна глобального `ip load-sharing address ...` або `universal-id` перезаписує апаратні регістри хешування ASIC і може короткочасно перевпорядкувати пакети в активних TCP-потоках. Стандартизацію hash-seed виконуйте у вікно обслуговування та перевіряйте ліміти апаратних груп ECMP перед збільшенням `maximum-paths` понад 16.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: зафіксуйте `show ip load-sharing` і створіть `checkpoint pre-ecmp-tune` перед зміною параметрів хешування, `universal-id` чи `maximum-paths`. Якщо нерівномірність завантаження лінків посилиться або виникнуть попередження про вичерпання груп ECMP, поверніть попередню команду (`ip load-sharing address source-destination port`) або виконайте `rollback running-config checkpoint pre-ecmp-tune`.'
        }
      ],
      cliTitles: [
        'Деполяризоване балансування ECMP і налаштування multi-path (Simulated evidence)',
        'Інспекція апаратного маршруту ECMP, суміжності та хешування load-sharing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` підтверджує `source-destination port` з унікальним `universal-id 1011`, `show forwarding ipv4 route 10.255.255.12/32 detail` перелічує всі 4 Spine next-hop та їхні дескриптори суміжності, а `show interface counters brief` демонструє рівномірне завантаження Tx/Rx по `Eth1/49–52`.',
      troubleshooting: [
        {
          symptom: 'Усі 4 аплінки Spine присутні в `show ip route`, але 90% трафіку йде лише через 1 або 2 лінки',
          causes: [
            'Поляризація хешування: комутатори Leaf і Spine мають однаковий алгоритм та `universal-id`, або `ip load-sharing` хешує лише за `destination` IP без портів L4.',
            'Elephant flow (один TCP/VXLAN-потік із фіксованим 5-tuple) природно закріплюється за однією ногою ECMP.'
          ],
          resolution: [
            'Переконайтеся, що `show ip load-sharing` включає `source-destination port`, і задайте унікальний `universal-id` на кожному комутаторі.',
            'Використайте лічильники потоків / захоплення трафіку, щоб відрізнити справжню поляризацію (багато 5-tuple на 1 лінку) від одного високошвидкісного elephant TCP-потоку.'
          ]
        },
        {
          symptom: 'Кількість шляхів ECMP у `show forwarding ipv4 route` менша за налаштоване `maximum-paths`',
          causes: [
            'Один із пірів Spine не має визначеного ARP/суміжності (`incomplete` або `down`) в UFIB.',
            'Апаратна таблиця груп ECMP досягла ліміту платформи (`hardware profile`) або маршрути протоколу мають нерівну метрику/AS-Path.'
          ],
          resolution: [
            'Перевірте `show ip arp` на відсутньому P2P-аплінку та `show forwarding adjacency` на наявність нерозвʼязаних next-hop.',
            'Підтвердьте ідентичність метрик протоколу в `show ip route <prefix>` і перевірте запас таблиць у `show hardware capacity forwarding`.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: перевірка апаратної суміжності ECMP і деполяризація Hash Seed',
        objectives: [
          'Простежити ECMP-префікс із URIB в UFIB і до апаратних дескрипторів суміжності',
          'Перевірити кортеж `ip load-sharing` та унікальні значення `universal-id`'
        ],
        steps: [
          'Налаштуйте 4 паралельні P2P-шляхи між Leaf-1 і Spine 1–4 та увімкніть `maximum-paths 8` в OSPF/BGP.',
          'Порівняйте `show ip route <remote-loopback>` із `show forwarding ipv4 route <remote-loopback> detail` і зіставте кожен next-hop із записом у `show forwarding adjacency`.',
          'Задайте унікальний `ip load-sharing address source-destination port universal-id <id>` на кожному комутаторі та перевірте через `show ip load-sharing`.'
        ]
      },
      interviewQA: [
        {
          q: 'Що таке поляризація хешування ECMP у фабриці Spine-Leaf і як її усунути в NX-OS?',
          a: 'B1-B2: Поляризація хешування виникає, коли кілька послідовних комутаторів використовують однакове зерно хешування, залишаючи частину нижчестоящих лінків майже порожніми. Деталі Senior: Коли Leaf-1 обирає Spine-1 за умовою `hash(5-tuple) mod 4 == 0`, Spine-1 отримує лише потоки з цим залишком. Якщо Spine-1 має ідентичну хеш-функцію та seed, він непропорційно направляє їх в один даунлінк. Унікальний `universal-id <seed>` у `ip load-sharing` на кожному комутаторі усуває цю кореляцію.'
        },
        {
          q: 'Чому перехід від modulo-N ECMP до консистентного (resilient) хешування зменшує вплив при збої одного spine-лінка?',
          a: 'B1-B2: Звичайне хешування за модулем перемішує майже всі активні потоки при зміні числа лінків, тоді як resilient-хешування переносить лише потоки зі збійного лінка. Деталі Senior: При `hash % N` падіння з 4 до 3 шляхів змінює кошик для ~75% активних потоків, викликаючи сплески перевпорядкованих пакетів TCP. Resilient ECMP перенаправляє тільки втрачені бакети на вцілілі лінки, залишаючи здорові потоки на місці.'
        },
        {
          q: 'Чому один потік резервного копіювання на 40 Гбіт/с усе одно насичує один 25G spine-лінк попри ECMP 4x25G?',
          a: 'B1-B2: Стандартний ECMP хешує по потоках (5-tuple), а не по пакетах, щоб уникнути порушення порядку доставки TCP. Деталі Senior: Попакетний round-robin спричиняє критичне перевпорядкування сегментів TCP і хибні повторні передачі. Оскільки один TCP-сокет має незмінні IP і порти L4, він закріплений за одним фізичним лінком; перевищити швидкість одного порту можна лише багатопотоковим TCP або аплінками 100G/400G.'
        },
        {
          q: 'Як ASIC Nexus економить місце в апаратній таблиці ECMP, коли тисячі префіксів вказують на ті самі 4 Spine?',
          a: 'B1-B2: Усі префікси, що поділяють ідентичний набір next-hop, посилаються на одну спільну групу суміжності ECMP у залізі. Деталі Senior: Замість дублювання 4 покажчиків суміжності для кожного `/24` або `/32` у памʼяті LPM, UFIB створює один багаторазовий обʼєкт multipath adjacency і повʼязує всі відповідні префікси з одним ID групи.'
        }
      ]
    },
    {
      title: 'Przekazywanie ECMP, różnorodność ścieżek i sprzętowa instalacja tras na Nexus 9000',
      designBrief:
        'Zaprojektuj sprzętową różnorodność ścieżek ECMP na układach ASIC Nexus Cloud Scale, wyeliminuj polaryzację haszowania między warstwami, analizuj grupy przyległości oraz zarządzaj odpornym opróżnianiem łączy.',
      overview:
        'Routing Equal-Cost Multi-Path (**ECMP**) odblokowuje poziome skalowanie przepustowości w fabricach Spine-Leaf, rozkładając przepływy na nawet 8, 16, 32 lub 64 równorzędne next-hopy bezpośrednio w układzie **Cloud Scale ASIC** przełącznika Nexus. Samo `maximum-paths` w płaszczyźnie sterowania nie zapobiega jednak **polaryzacji haszowania ECMP** (gdzie niższe warstwy systematycznie zostawiają połowę uplinków bez ruchu) ani nie zapewnia płynnego przehaszowania po awarii pojedynczego łącza spine.',
      keyConcepts: [
        {
          term: 'Sprzętowe grupy przyległości ECMP (show forwarding adjacency)',
          detail:
            'Gdy URIB instaluje wiele równorzędnych next-hopów dla prefiksu, UFIB buduje jedną współdzieloną **sprzętową grupę przyległości ECMP** (`show forwarding ipv4 route` -> `show forwarding adjacency`) wskazującą każdy interfejs wyjściowy i L2 rewrite MAC. Wszystkie prefiksy dzielące ten sam zestaw next-hopów Spine wykorzystują wspólną grupę ECMP, oszczędzając pamięć ASIC.'
        },
        {
          term: 'Polaryzacja haszowania ECMP między warstwami Spine-Leaf',
          detail:
            'Jeśli każdy przełącznik Leaf i Spine używa identycznej deterministycznej funkcji skrótu 5-tuple z tym samym ziarnem (seed), przepływy kierowane na Spine-1 trafiają tam z już przefiltrowaną entropią — sprawiając, że Spine-1 wybiera tylko wąski podzbiór downlinków (**hash polarization**). NX-OS eliminuje to przez unikalny `universal-id <seed>` w `ip load-sharing` per przełącznik i symetryczną krotkę `source-destination port`.'
        },
        {
          term: 'Odporność ECMP vs przetasowanie przy zmianie liczby ścieżek',
          detail:
            'W standardowym haszowaniu modulo `hash % N` utrata 1 z 4 uplinków (`N=4 -> 3`) przehaszowuje *wszystkie* aktywne przepływy TCP na pozostałe 3 łącza, powodując przejściową zmianę kolejności pakietów. Platformy Cloud Scale wspierają **ECMP resilient hashing** lub kontrolowane opróżnianie BGP/OSPF (`graceful-shutdown` / `max-metric`) przed pracami serwisowymi.'
        }
      ],
      architectureDetails: [
        {
          title: 'Symetryczna krotka równoważenia L3 + L4',
          detail:
            'Skonfiguruj globalnie w NX-OS `ip load-sharing address source-destination port universal-id <1-4294967295>`. Nadanie unikalnych `universal-id` na węzeł/warstwę przełamuje polaryzację, a uwzględnienie portu L4 `port` rozdziela przepływy typu elephant między tą samą parą serwerowych adresów IP (np. wielowątkowe kopie zapasowe lub ruch storage).'
        },
        {
          title: 'Łączone haszowanie Port-Channel + ECMP',
          detail:
            'Gdy next-hop ECMP sam jest L3 Port-Channelem (`Po49`), ruch przechodzi dwa niezależne etapy haszowania: wybór L3 ECMP spośród next-hopów routingu, a następnie wybór portu członkowskiego `port-channel load-balance`. Utrzymuj algorytmy lub ziarna L3 ECMP i Port-Channel rozdzielne, aby uniknąć sprzężonej polaryzacji.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: zmiana globalnego `ip load-sharing address ...` lub `universal-id` nadpisuje sprzętowe rejestry haszowania w ASIC i może chwilowo zmienić kolejność pakietów w aktywnych strumieniach TCP. Standaryzację ziaren wykonuj w oknie serwisowym i zweryfikuj limity sprzętowych grup ECMP przed rozszerzeniem `maximum-paths` powyżej 16.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: zapisz `show ip load-sharing` oraz `checkpoint pre-ecmp-tune` przed zmianą krotek haszowania, `universal-id` lub `maximum-paths`. Jeśli nierównomierność ruchu wzrośnie lub pojawią się alarmy wyczerpania grup ECMP, przywróć poprzednią komendę (`ip load-sharing address source-destination port`) lub wykonaj `rollback running-config checkpoint pre-ecmp-tune`.'
        }
      ],
      cliTitles: [
        'Zdepolaryzowane równoważenie ECMP i strojenie multi-path (Simulated evidence)',
        'Inspekcja sprzętowej trasy ECMP, przyległości i skrótu load-sharing (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip load-sharing` potwierdza `source-destination port` z unikalnym `universal-id 1011`, `show forwarding ipv4 route 10.255.255.12/32 detail` wymienia wszystkie 4 next-hopy Spine wraz z uchwytami przyległości, a `show interface counters brief` pokazuje zrównoważone wykorzystanie Tx/Rx na `Eth1/49–52`.',
      troubleshooting: [
        {
          symptom: 'Wszystkie 4 uplinki Spine widnieją w `show ip route`, lecz 90% ruchu idzie tylko przez 1 lub 2 łącza',
          causes: [
            'Polaryzacja haszowania: przełączniki Leaf i Spine dzielą identyczny algorytm oraz `universal-id` lub `ip load-sharing` haszuje wyłącznie po `destination` IP bez portów L4.',
            'Elephant flow (pojedynczy strumień TCP/VXLAN o stałym 5-tuple) naturalnie przypina się do jednej ścieżki ECMP.'
          ],
          resolution: [
            'Sprawdź, czy `show ip load-sharing` obejmuje `source-destination port` i ustaw unikalne `universal-id` na każdym przełączniku.',
            'Użyj liczników przepływów / przechwytywania pakietów, aby odróżnić prawdziwą polaryzację (wiele 5-tuple na 1 łączu) od jednego szybkiego przepływu elephant TCP.'
          ]
        },
        {
          symptom: 'Liczba ścieżek ECMP w `show forwarding ipv4 route` jest mniejsza niż skonfigurowane `maximum-paths`',
          causes: [
            'Jeden z peerów Spine nie ma rozwiązanego wpisu ARP/przyległości (`incomplete` lub `down`) w UFIB.',
            'Sprzętowa tablica grup ECMP osiągnęła limit platformy (`hardware profile`) lub ścieżki protokołu miały różne metryki/AS-Path.'
          ],
          resolution: [
            'Sprawdź `show ip arp` na brakującym uplinku P2P oraz `show forwarding adjacency` pod kątem nierozwiązanych next-hopów.',
            'Potwierdź zgodność metryk w `show ip route <prefix>` i zweryfikuj zapas w `show hardware capacity forwarding`.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: weryfikacja sprzętowej przyległości ECMP i depolaryzacja Hash Seed',
        objectives: [
          'Prześledzić prefiks ECMP z URIB do UFIB i sprzętowych uchwytów przyległości',
          'Zweryfikować włączenie krotki `ip load-sharing` i unikalne ziarna `universal-id`'
        ],
        steps: [
          'Skonfiguruj 4 równoległe ścieżki P2P między Leaf-1 i Spine 1–4 oraz włącz `maximum-paths 8` w OSPF/BGP.',
          'Porównaj `show ip route <remote-loopback>` z `show forwarding ipv4 route <remote-loopback> detail` i zmapuj każdy next-hop na wpis w `show forwarding adjacency`.',
          'Ustaw unikalne `ip load-sharing address source-destination port universal-id <id>` na każdym przełączniku i sprawdź przez `show ip load-sharing`.'
        ]
      },
      interviewQA: [
        {
          q: 'Czym jest polaryzacja haszowania ECMP w fabricu Spine-Leaf i jak ją wyeliminować w NX-OS?',
          a: 'B1-B2: Polaryzacja haszowania występuje, gdy kilka przełączników po kolei używa dokładnie tego samego ziarna haszowania, pozostawiając część niższych łączy prawie pustą. Szczegóły Senior: Gdy Leaf-1 wybiera Spine-1 według `hash(5-tuple) mod 4 == 0`, Spine-1 odbiera tylko przepływy o tej reszcie. Jeśli Spine-1 ma identyczną funkcję i ziarno, nieproporcjonalnie kieruje te przepływy w jeden downlink. Unikalny `universal-id <seed>` w `ip load-sharing` per przełącznik przełamuje tę korelację.'
        },
        {
          q: 'Dlaczego przejście z ECMP modulo-N na spójne/odporne haszowanie (resilient hashing) ogranicza zakłócenia przy awarii jednego łącza spine?',
          a: 'B1-B2: Zwykłe haszowanie modulo przetasowuje niemal wszystkie aktywne przepływy po zmianie liczby łączy, podczas gdy resilient hashing przenosi wyłącznie ruch z uszkodzonego łącza. Szczegóły Senior: Przy `hash % N` spadek z 4 do 3 ścieżek zmienia mapowanie dla ~75% aktywnych sesji, generując pakiety poza kolejnością. Resilient ECMP kieruje jedynie utracone koszyki na ocalałe łącza, zostawiając zdrowe przepływy bez zmian.'
        },
        {
          q: 'Dlaczego pojedynczy strumień backupu 40 Gb/s nadal wysyca jedno łącze spine 25G mimo ECMP 4x25G?',
          a: 'B1-B2: Standardowe ECMP haszuje per przepływ (5-tuple), a nie per pakiet, aby uniknąć dostarczania pakietów TCP poza kolejnością. Szczegóły Senior: Rozrzucanie per pakiet powoduje poważną zmianę kolejności segmentów TCP i fałszywe retransmisje. Ponieważ jedno gniazdo TCP ma stałe IP i porty L4, pozostaje przypięte do jednego łącza fizycznego; przekroczenie przepustowości pojedynczego portu wymaga wielu strumieni TCP lub szybszych portów (100G/400G).'
        },
        {
          q: 'W jaki sposób układ ASIC Nexus oszczędza pamięć sprzętowej tablicy ECMP, gdy tysiące prefiksów wskazują te same 4 Spine?',
          a: 'B1-B2: Wszystkie prefiksy współdzielące ten sam zestaw next-hopów wskazują na jedną wspólną grupę przyległości ECMP w sprzęcie. Szczegóły Senior: Zamiast powielać 4 wskaźniki przyległości dla każdego `/24` lub `/32` w pamięci LPM, UFIB tworzy jeden współdzielony obiekt multipath adjacency i dowiązuje wszystkie pasujące prefiksy do jednego ID grupy.'
        }
      ]
    }
  );

  // =========================================================================
  // 8. nx5d2a-l3-hsrp-nxos
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-hsrp-nxos',
    {
      title: 'Робота HSRP у NX-OS: feature hsrp, HSRPv2, таймери, відстеження та площина керування проти даних',
      designBrief:
        'Налаштуйте Hot Standby Router Protocol (HSRPv2) на SVI Nexus 9000 із детермінованим preemption, відстеженням аплінків, BFD/мілісекундними таймерами та чітким розмежуванням ролей керування і пересилання vPC L3.',
      overview:
        '**Hot Standby Router Protocol (HSRP)** (`RFC 2281`) забезпечує відмовостійкість шлюзу за замовчуванням на парі SVI Nexus через спільний Virtual IP (VIP) і Virtual MAC (vMAC). У **Cisco NX-OS** HSRP потребує `feature hsrp`, підтримує **HSRPv2** (`version 2`) для груп `0–4095` та IPv6, інтегрується з обʼєктами `track` і має критичну особливість у **vPC**: ролі Active/Standby у площині керування визначають відповіді ARP, тоді як **обидва піри vPC пересилають L3-трафік одночасно в апаратному забезпеченні**.',
      keyConcepts: [
        {
          term: 'HSRPv1 проти HSRPv2 у NX-OS',
          detail:
            'HSRPv1 обмежує групи діапазоном `0–255` (vMAC `0000.0c07.acXX`, multicast `224.0.0.2`), що легко спричиняє колізії при використанні 4-значних VLAN ID (`Vlan1000`). **HSRPv2** (`version 2`) розширює номери груп до `0–4095` (vMAC `0000.0c9f.fXXX`, multicast `224.0.0.102`), додає 6-байтовий ідентифікатор і підтримує IPv6.'
        },
        {
          term: 'Затримка Preemption і відстеження обʼєктів (track)',
          detail:
            'Без `preempt` первинний шлюз після перезавантаження залишається у Standby. Завжди поєднуйте `preempt delay minimum <sec>` (наприклад, `60–120` с) із `track <id> decrement <val>` на висхідних лінках ядра, щоб комутатор після відновлення дочекався збіжності OSPF/BGP перед поверненням ролі HSRP Active.'
        },
        {
          term: 'Active/Standby у керуванні проти Dual-Active L3 пересилання у vPC',
          detail:
            'На автономних не-vPC комутаторах лише HSRP Active маршрутизує пакети, адресовані на HSRP vMAC. Усередині **домену vPC** NX-OS встановлює для локального SVI на пірі Standby прапор `G` (Gateway) в ASIC, завдяки чому *обидва* піри vPC локально маршрутизують трафік на HSRP vMAC без перетину Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Таймери, BFD і масштабування CoPP',
          detail:
            'Стандартні таймери HSRP (`3s` hello / `10s` hold) цілком прийнятні в парі з dual-active пересиланням vPC. Якщо на десятках SVI потрібне субсекундне перемикання керування HSRP, привʼязуйте HSRP до **BFD** (`hsrp bfd`) замість налаштування `timers msec 250 750` на 200+ VLAN, що перевантажує CPU/CoPP супервізора.'
        },
        {
          title: 'Узгодження STP Root, vPC Primary та HSRP Active',
          detail:
            'У звичайних STP-трикутниках без vPC узгоджуйте HSRP Active із кореневим мостом STP Root, щоб хости не йшли довшими шляхами L2 до шлюзу. У vPC з `peer-switch` обидва піри ділять логічний корінь STP і маршрутизують L3 локально.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: обидва піри HSRP повинні мати однакову `version` (`2` або `1`), номер групи, VIP та автентифікацію; розбіжність `version 2` на одному пірі й `version 1` на іншому викликає **dual-Active split-brain** із різними vMAC (`0000.0c07.acXX` vs `0000.0c9f.fXXX`). Також уникайте агресивних `timers msec` на сотнях SVI без перевірки `show policy-map interface control-plane`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-hsrp-chg` і зніміть `show hsrp brief` перед зміною `version 2`, `priority`, `preempt` або `timers`. Якщо під час міграції версії чи таймерів зʼявляться збої ARP/шлюзу, поверніть попередній блок `hsrp` (`no version 2` або старі таймери) чи виконайте `rollback running-config checkpoint pre-hsrp-chg`.'
        }
      ],
      cliTitles: [
        'HSRPv2 із Preempt Delay та відстеженням аплінка на NX-OS SVI (Simulated evidence)',
        'Перевірка стану HSRPv2, таймерів, статусу Track та vMAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hsrp brief` показує `Vlan100 Grp 100 v2 Prio 120 P Active` із VIP `10.100.10.1` на Peer-1 (`Standby` prio `100` на Peer-2), `show hsrp interface Vlan100` підтверджує vMAC `0000.0c9f.f064` і `Track object 1 state Up decrement 30`.',
      comparisonTable: {
        title: 'HSRPv1 проти HSRPv2 у Cisco NX-OS',
        headers: ['Параметр', 'HSRPv1 (застарілий)', 'HSRPv2 (рекомендовано для NX-OS)'],
        rows: [
          ['Діапазон номерів груп', '0–255', '0–4095 (відповідає 12-бітним VLAN ID 802.1Q)'],
          ['Префікс Virtual MAC', '0000.0c07.acXX', '0000.0c9f.fXXX'],
          ['Multicast Hello IP', '224.0.0.2', '224.0.0.102'],
          ['Підтримка IPv6', 'Ні', 'Так (`hsrp <grp> ipv6`)'],
          ['Сумісність із v1', 'Несумісні в одному VLAN', 'Обидва піри мають використовувати `hsrp version 2`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Обидва піри Nexus одночасно повідомляють HSRP `Active` для VLAN 100 (`Active router is local`)',
          causes: [
            'Один пір налаштований із `hsrp version 2` (`224.0.0.102`), тоді як інший лишився на `version 1` (`224.0.0.2`).',
            'VLAN 100 відсутній або відфільтрований на транку / vPC Peer-Link між пірами, блокуючи multicast HSRP Hello.'
          ],
          resolution: [
            'Перевірте `show hsrp interface Vlan100` на обох комутаторах і впевніться в ідентичній версії (`v2`) та номері групи.',
            'Підтвердьте, що VLAN 100 активний і дозволений на Peer-Link / міжкомутаторному транку (`show vpc brief` і `show interface port-channel10 trunk`).'
          ]
        },
        {
          symptom: 'Первинний Nexus повертає роль HSRP Active одразу після перезавантаження й створює чорну діру на 30 секунд',
          causes: [
            '`preempt` увімкнено без `delay minimum`, через що HSRP перехоплює трафік до завершення збіжності OSPF/BGP.',
            'Відсутній обʼєкт `track` на висхідних лінках ядра, тож комутатор із мертвими аплінками все одно стає Active.'
          ],
          resolution: [
            'Додайте `preempt delay minimum 60` (або під час збіжності IGP/BGP) у `hsrp <grp>`.',
            'Налаштуйте `track <id>` для контролю аплінків/BGP та `track <id> decrement 30`, щоб пріоритет падав нижче Standby (`100`).'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: перехід на HSRPv2 і відстежуваний Preemption у NX-OS',
        objectives: [
          'Налаштувати `hsrp version 2` збіжно з VLAN 100 (`Grp 100`) і затримкою перехоплення',
          'Перевірити перемикання за зниженням пріоритету при падінні основного аплінка'
        ],
        steps: [
          'Увімкніть `feature hsrp` на обох Nexus, налаштуйте `Vlan100` (`10.100.10.2/24` та `.3/24`) і запустіть `hsrp version 2` групу `100` із VIP `10.100.10.1`.',
          'Переконайтеся, що `show hsrp interface Vlan100` показує vMAC `0000.0c9f.f064` і Peer-1 став `Active` (`Prio 120`).',
          'Вимкніть `Ethernet1/49` на Peer-1, перевірте зниження пріоритету `track 1` зі `120` до `90` і перехід Peer-2 (`Prio 100`) у `Active`.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому комутатори Nexus у ЦОД повинні використовувати `hsrp version 2` замість стандартного HSRPv1?',
          a: 'B1-B2: HSRPv2 підтримує номери груп до 4095, що дозволяє просту відповідність 1:1 із VLAN ID понад 255, і додає підтримку IPv6. Деталі Senior: HSRPv1 обмежує групи діапазоном `0–255`, змушуючи повторно використовувати номери на великих фабриках. HSRPv2 використовує vMAC `0000.0c9f.fXXX`, multicast `224.0.0.102` і 6-байтовий TLV відправника для швидкої діагностики конфліктів.'
        },
        {
          q: 'Що відбувається, якщо увімкнути `preempt` у HSRP без `preempt delay minimum`?',
          a: 'B1-B2: Після перезавантаження комутатор може негайно перехопити роль HSRP Active до того, як протоколи маршрутизації завершать збіжність, створюючи чорну діру. Деталі Senior: Коли SVI піднімається раніше за сусідства OSPF/BGP і встановлення висхідних маршрутів, миттєвий preemption притягує трафік серверів на комутатор без вихідного маршруту. `preempt delay minimum 60` дає площині керування час стабілізуватися.'
        },
        {
          q: 'Чому `hsrp bfd` кращий за агресивні мілісекундні таймери `timers msec` на 200+ SVI?',
          a: 'B1-B2: Програмні субсекундні hello HSRP на сотнях SVI перевантажують CPU комутатора і черги CoPP. Деталі Senior: Керуючі пакети HSRP обробляє CPU супервізора, тоді як BFD розвантажується в ASIC (`feature bfd`). Привʼязка HSRP до одного спільного BFD-сеансу виявляє падіння піра за мілісекунди без сотень окремих програмних таймерів.'
        },
        {
          q: 'Чим поведінка Standby-комутатора HSRP всередині домену vPC відрізняється від звичайної не-vPC пари?',
          a: 'B1-B2: У не-vPC парі трафік на vMAC маршрутизує лише HSRP Active, тоді як у vPC обидва піри — і Active, і Standby — маршрутизують локально в залізі. Деталі Senior: Поза vPC Standby-пір ігнорує кадри на vMAC HSRP і пересилає їх по L2 до Active. У vPC NX-OS програмує vMAC HSRP у таблиці шлюзу (`G` flag) на ASIC обох пірів, щоб L3-трафік не перетинав Peer-Link.'
        }
      ]
    },
    {
      title: 'Działanie HSRP w NX-OS: feature hsrp, HSRPv2, timery, tracking i Control vs Data Plane',
      designBrief:
        'Skonfiguruj Hot Standby Router Protocol (HSRPv2) na interfejsach SVI Nexus 9000 z deterministycznym wywłaszczaniem (preemption), śledzeniem uplinków, timerami BFD/milisekundowymi i rozgraniczeniem stanów sterowania od przekazywania vPC L3.',
      overview:
        '**Hot Standby Router Protocol (HSRP)** (`RFC 2281`) zapewnia redundancję bramy domyślnej na parze SVI Nexus poprzez współdzielony Virtual IP (VIP) i Virtual MAC (vMAC). W **Cisco NX-OS** HSRP wymaga `feature hsrp`, obsługuje **HSRPv2** (`version 2`) dla grup `0–4095` i IPv6, integruje się z obiektami `track` oraz wykazuje kluczową właściwość w **vPC**: role Active/Standby w płaszczyźnie sterowania odpowiadają za odpowiedzi ARP, natomiast **oba peery vPC trasują ruch L3 równocześnie w sprzęcie**.',
      keyConcepts: [
        {
          term: 'HSRPv1 vs HSRPv2 w NX-OS',
          detail:
            'HSRPv1 ogranicza numery grup do `0–255` (vMAC `0000.0c07.acXX`, multicast `224.0.0.2`), łatwo prowadząc do kolizji przy 4-cyfrowych VLAN ID (`Vlan1000`). **HSRPv2** (`version 2`) rozszerza grupy do `0–4095` (vMAC `0000.0c9f.fXXX`, multicast `224.0.0.102`), dodaje 6-bajtowy identyfikator i wspiera IPv6.'
        },
        {
          term: 'Opóźnienie Preemption i śledzenie obiektów (track)',
          detail:
            'Bez `preempt` pierwotna brama główna pozostaje Standby po restarcie. Zawsze łącz `preempt delay minimum <sec>` (np. `60–120` s) z `track <id> decrement <val>` na uplinkach rdzeniowych, aby wracający Nexus odczekał na zbieżność OSPF/BGP przed odzyskaniem roli HSRP Active.'
        },
        {
          term: 'Active/Standby sterowania vs Dual-Active L3 przekazywanie w vPC',
          detail:
            'Na samodzielnych przełącznikach bez vPC tylko router HSRP Active trasuje pakiety skierowane na vMAC HSRP. Wewnątrz **domeny vPC** NX-OS ustawia na lokalnym SVI peera Standby flagę `G` (Gateway) w ASIC, dzięki czemu *oba* peery vPC trasują pakiety na vMAC HSRP lokalnie bez przechodzenia przez Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Timery, BFD i skalowanie CoPP',
          detail:
            'Domyślne timery HSRP (`3s` hello / `10s` hold) są w zupełności wystarczające przy dual-active przekazywaniu vPC. Jeśli wymagane jest subsekundowe przełączanie sterowania HSRP na dziesiątkach SVI, powiąż HSRP z **BFD** (`hsrp bfd`), zamiast ustawiać `timers msec 250 750` na ponad 200 VLAN-ach, co obciąża CPU/CoPP nadzorcy.'
        },
        {
          title: 'Spójność STP Root, vPC Primary i HSRP Active',
          detail:
            'W klasycznych trójkątach STP bez vPC wyrównuj HSRP Active z mostem głównym STP Root, aby hosty nie pokonywały wydłużonych ścieżek L2 do bramy. W vPC z `peer-switch` oba peery współdzielą logiczny korzeń STP i wykonują routing L3 lokalnie.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: oba peery HSRP muszą mieć zgodną `version` (`2` lub `1`), numer grupy, VIP i uwierzytelnianie; niezgodność `version 2` na jednym peerze i `version 1` na drugim powoduje **dual-Active split-brain** z różnymi vMAC (`0000.0c07.acXX` vs `0000.0c9f.fXXX`). Unikaj też agresywnych `timers msec` na setkach SVI bez sprawdzenia `show policy-map interface control-plane`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: utwórz `checkpoint pre-hsrp-chg` i zapisz `show hsrp brief` przed zmianą `version 2`, `priority`, `preempt` lub `timers`. Jeśli wystąpią zaniki ARP/bramy podczas zmiany wersji lub timerów, cofnij sekcję `hsrp` na SVI (`no version 2` lub poprzednie timery) albo uruchom `rollback running-config checkpoint pre-hsrp-chg`.'
        }
      ],
      cliTitles: [
        'HSRPv2 z Preempt Delay i śledzeniem uplinku na SVI w NX-OS (Simulated evidence)',
        'Weryfikacja stanu HSRPv2, timerów, statusu Track i vMAC (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show hsrp brief` wyświetla `Vlan100 Grp 100 v2 Prio 120 P Active` z VIP `10.100.10.1` na Peer-1 (`Standby` prio `100` na Peer-2), `show hsrp interface Vlan100` potwierdza vMAC `0000.0c9f.f064` i `Track object 1 state Up decrement 30`.',
      comparisonTable: {
        title: 'HSRPv1 vs HSRPv2 w Cisco NX-OS',
        headers: ['Atrybut', 'HSRPv1 (Starszy)', 'HSRPv2 (Zalecany w NX-OS)'],
        rows: [
          ['Zakres numerów grup', '0–255', '0–4095 (zgodny z 12-bitowymi VLAN ID 802.1Q)'],
          ['Prefiks Virtual MAC', '0000.0c07.acXX', '0000.0c9f.fXXX'],
          ['Adres Multicast Hello', '224.0.0.2', '224.0.0.102'],
          ['Wsparcie IPv6', 'Nie', 'Tak (`hsrp <grp> ipv6`)'],
          ['Współpraca z v1', 'Niezgodne w tym samym VLAN', 'Oba peery muszą używać `hsrp version 2`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Oba peery Nexus zgłaszają jednocześnie HSRP `Active` dla VLAN 100 (`Active router is local`)',
          causes: [
            'Jeden peer ma `hsrp version 2` (`224.0.0.102`), podczas gdy drugi pozostał na domyślnym `version 1` (`224.0.0.2`).',
            'VLAN 100 brakuje lub jest wycięty na trunku / vPC Peer-Link między peerami, blokując multicast HSRP Hello.'
          ],
          resolution: [
            'Sprawdź `show hsrp interface Vlan100` na obu przełącznikach i potwierdź identyczną wersję (`v2`) oraz numer grupy.',
            'Upewnij się, że VLAN 100 jest aktywny i dozwolony na Peer-Link / trunku między przełącznikami (`show vpc brief` i `show interface port-channel10 trunk`).'
          ]
        },
        {
          symptom: 'Główny Nexus odzyskuje HSRP Active natychmiast po restarcie i wycina ruch na 30 sekund',
          causes: [
            '`preempt` włączono bez `delay minimum`, co powoduje przejęcie ruchu zanim zbiegną się OSPF/BGP.',
            'Brak obiektu `track` na uplinkach rdzeniowych, przez co przełącznik z martwymi uplinkami nadal zgłasza się jako Active.'
          ],
          resolution: [
            'Dodaj `preempt delay minimum 60` (lub dopasuj do okna zbieżności IGP/BGP) w `hsrp <grp>`.',
            'Skonfiguruj `track <id>` monitorujący uplinki/BGP i `track <id> decrement 30`, aby priorytet spadł poniżej peera Standby (`100`).'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: migracja do HSRPv2 i śledzone wywłaszczanie w NX-OS',
        objectives: [
          'Skonfigurować `hsrp version 2` dopasowane do VLAN 100 (`Grp 100`) z opóźnionym preemption',
          'Przetestować przełączenie z obniżeniem priorytetu po awarii głównego uplinku'
        ],
        steps: [
          'Włącz `feature hsrp` na obu przełącznikach Nexus, skonfiguruj `Vlan100` (`10.100.10.2/24` i `.3/24`) i uruchom `hsrp version 2` grupę `100` z VIP `10.100.10.1`.',
          'Potwierdź w `show hsrp interface Vlan100` wyliczenie vMAC `0000.0c9f.f064` i przejście Peer-1 do `Active` (`Prio 120`).',
          'Wyłącz `Ethernet1/49` na Peer-1, sprawdź spadek priorytetu `track 1` ze `120` do `90` oraz wywłaszczenie na Peer-2 (`Prio 100`) do `Active`.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego przełączniki Nexus w centrum danych powinny używać `hsrp version 2` zamiast domyślnego HSRPv1?',
          a: 'B1-B2: HSRPv2 obsługuje numery grup do 4095, umożliwiając czyste mapowanie 1:1 z VLAN ID powyżej 255, oraz dodaje wsparcie IPv6. Szczegóły Senior: HSRPv1 ogranicza grupy do `0–255`, wymuszając ponowne używanie numerów w dużych sieciach. HSRPv2 stosuje adresy vMAC `0000.0c9f.fXXX`, multicast `224.0.0.102` i 6-bajtowy TLV nadawcy przyspieszający wykrywanie konfliktów.'
        },
        {
          q: 'Co się stanie, jeśli włączysz `preempt` w HSRP bez skonfigurowania `preempt delay minimum`?',
          a: 'B1-B2: Po restarcie przełącznik może natychmiast odebrać rolę HSRP Active zanim protokoły routingu zakończą zbieżność, tworząc czarną dziurę dla ruchu. Szczegóły Senior: Gdy SVI wstanie przed nawiązaniem sesji OSPF/BGP i instalacją tras nadrzędnych, natychmiastowe przejęcie przyciąga ruch serwerów na przełącznik bez ważnej trasy wyjściowej. `preempt delay minimum 60` daje płaszczyźnie sterowania czas na stabilizację.'
        },
        {
          q: 'Dlaczego `hsrp bfd` jest lepsze niż agresywne timery milisekundowe `timers msec` na ponad 200 SVI?',
          a: 'B1-B2: Utrzymywanie subsekundowych komunikatów hello HSRP programowo na setkach SVI przeciąża CPU przełącznika i kolejki CoPP. Szczegóły Senior: Pakiety sterujące HSRP przetwarza CPU nadzorcy, podczas gdy BFD może być odciążone do układów ASIC (`feature bfd`). Powiązanie HSRP ze wspólną sesją BFD wykrywa awarię peera w milisekundach bez generowania setek programowych timerów.'
        },
        {
          q: 'Czym zachowanie przełącznika HSRP Standby wewnątrz domeny vPC różni się od samodzielnej pary bez vPC?',
          a: 'B1-B2: W parze bez vPC tylko przełącznik HSRP Active trasuje pakiety na wirtualny MAC, natomiast w vPC zarówno Active, jak i Standby trasują lokalnie w sprzęcie. Szczegóły Senior: Poza vPC peer Standby ignoruje ramki adresowane na vMAC HSRP i przekazuje je w warstwie L2 do Active. W vPC NX-OS programuje vMAC HSRP w tablicach bramy (`G` flag) w ASIC obu peerów, aby żaden nie kierował ruchu L3 przez Peer-Link.'
        }
      ]
    }
  );


  // =========================================================================
  // 9. nx5d2a-l3-fhrp-in-vpc
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-fhrp-in-vpc',
    {
      title: 'Резервування першого хопа (FHRP) у vPC: Dual-Active L3 пересилання та взаємодія з peer-gateway',
      designBrief:
        'Проаналізуйте, як Nexus vPC перетворює HSRP/VRRP з активного-резервного пересилання на двосторонню апаратну маршрутизацію без перетину Peer-Link, включно із взаємодією peer-gateway та layer3 peer-router.',
      overview:
        'У традиційних мережах без vPC трафік, що захешувався на комутатор HSRP Standby, повинен перетнути міжкомутаторний лінк на Layer 2 до HSRP Active перед маршрутизацією — марнуючи пропускну здатність. Усередині **домену Cisco Nexus vPC** NX-OS автоматично вмикає **dual-active Layer 3 пересилання**: і HSRP Active, і HSRP Standby програмують віртуальний MAC HSRP (прапор `G`) у власних таблицях маршрутизації ASIC, щоб жоден пір не гнав трафік шлюзу через **vPC Peer-Link**. Розуміння взаємодії з `peer-gateway` і `layer3 peer-router` запобігає підступним втратам пакетів NAS і фаєрволів.',
      keyConcepts: [
        {
          term: 'Dual-Active пересилання шлюзу HSRP (G-Flag)',
          detail:
            'У парі vPC лише HSRP Active відповідає на ARP-запити для VIP (`10.100.10.1`) віртуальним MAC HSRP (`0000.0c9f.f064`). Проте NX-OS записує цей самий vMAC в апаратну таблицю router-MAC на **обох** вузлах Peer-1 і Peer-2 (прапор `G` / Gateway у `show mac address-table`), даючи змогу тому піру, що прийняв кадр через LACP, маршрутизувати його напряму на північ.'
        },
        {
          term: 'peer-gateway для NAS/фаєрволів, що відповідають на фізичний Src-MAC',
          detail:
            'Деякі СГД, балансувальники та фаєрволи ігнорують ARP для HSRP VIP і шлють зворотні пакети прямо на **фізичний MAC SVI** комутатора, від якого востаннє отримали маршрутизований пакет. Якщо така відповідь хешується на *інший* пір vPC, вона йде через Peer-Link і відкидається правилом запобігання петлям vPC — доки в `vpc domain` не ввімкнено `peer-gateway`, що дозволяє кожному піру перехоплювати фізичний router-MAC партнера локально.'
        },
        {
          term: 'Нюанси динамічного пірингу та layer3 peer-router',
          detail:
            'Хоча `peer-gateway` вирішує маршрутизацію для кінцевих хостів, протоколи маршрутизації (OSPF/BGP) поверх vPC SVI потребують `layer3 peer-router` (разом із `peer-gateway`), щоб пір vPC, який отримав пакет керування чи транзиту OSPF/BGP на router-MAC партнера, не відкинув його та не зациклив через Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Чому трафік FHRP ніколи не перетинає Peer-Link',
          detail:
            'За правилом запобігання петлям vPC кадр, що перетнув `vpc peer-link`, не може вийти через порт-учасник `vpc <id>`. Оскільки обидва піри виконують локальну L3-маршрутизацію для vMAC HSRP (`G` flag) і router-MAC у режимі `peer-gateway`, висхідний та міжпідмережевий трафік виходить через локальні L3-аплінки, зберігаючи Peer-Link для синхронізації CFSoE й Orphan Port.'
        },
        {
          title: 'Перевірка програмування Dual-Active Router MAC',
          detail:
            'Перевіряйте `show vpc brief` (`Peer-gateway: Enabled`), `show hsrp interface Vlan100` та `show mac address-table static | include G|Vlan100`, щоб підтвердити, що і vMAC HSRP, і фізичний MAC SVI сусіда мають прапор `G` (Gateway).'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: завжди вмикайте `peer-gateway` однаково на *обох* пірах vPC (`vpc domain <id>`) — активація лише на одному комутаторі створює асиметричну чорну діру L3 для потоків NAS/фаєрволів, що потрапляють на неналаштований пір. Також переконайтеся, що на кожному vPC SVI задано `no ip redirects`, щоб комутатори не генерували зайві ICMP redirect.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-fhrp-vpc` і збережіть `show vpc brief` перед увімкненням `peer-gateway` або `layer3 peer-router`. Вмикання `peer-gateway` зазвичай не перериває трафік, а при несподіваних аномаліях динамічної маршрутизації на vPC SVI відкотіть зміни через `no layer3 peer-router` / `no peer-gateway` або `rollback running-config checkpoint pre-fhrp-vpc`.'
        }
      ],
      cliTitles: [
        'Dual-Active HSRP у vPC із peer-gateway і захищеним SVI (Simulated evidence)',
        'Перевірка програмування Dual-Active Gateway MAC і vPC Peer-Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` показує `Peer-gateway: Enabled` і `Peer adjacency formed ok`; `show mac address-table static` на обох Peer-1 і Peer-2 містить vMAC HSRP (`0000.0c9f.f064`) та фізичний MAC SVI партнера з прапором `G` (Gateway), підтверджуючи локальну маршрутизацію на обох пірах без перетину Peer-Link.',
      troubleshooting: [
        {
          symptom: 'Сховище (NAS/SAN) за vPC зазнає 50% втрати пакетів при міжпідмережевому обміні попри активний HSRP',
          causes: [
            'ОС сховища кешує фізичний MAC SVI на Peer-1 із вхідних пакетів замість використання HSRP vMAC, а `peer-gateway` вимкнений у `vpc domain 10`.',
            'Зворотний трафік, захешований на Peer-2, перетинає Peer-Link до Peer-1 і блокується правилом запобігання петлям vPC при спробі виходу в порт vPC.'
          ],
          resolution: [
            'Увімкніть `peer-gateway` однаково під `vpc domain 10` на обох Peer-1 і Peer-2.',
            'Додайте `no ip redirects` на всіх vPC SVI та перевірте `show mac address-table static` на наявність прапора `G` для фізичного MAC сусіда на обох комутаторах.'
          ]
        },
        {
          symptom: 'Пір vPC Standby коректно відповідає на ARP або бачить VIP, але відкидає маршрутизований трафік при цілому Peer-Link',
          causes: [
            'Невідповідність конфігурації HSRP (різні `version 2` чи номер групи) не дає Standby-піру розпізнавати спільний HSRP vMAC.',
            'На Peer-2 відсутні висхідні L3-маршрути через падіння чи асиметрію його аплінків OSPF/BGP.'
          ],
          resolution: [
            'Виконайте `show hsrp brief` на обох пірах і звірте ідентичність VIP, версії (`v2`) та групи (`100`).',
            'Перевірте симетрію висхідної маршрутизації на Peer-2 через `show ip route` і `show forwarding ipv4 route` незалежно від Peer-1.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: відстеження програмування Dual-Active HSRP і peer-gateway MAC у vPC',
        objectives: [
          'Довести, що HSRP Standby у vPC локально маршрутизує пакети на HSRP vMAC',
          'Простежити появу прапора `G` у MAC-таблиці до та після `peer-gateway`'
        ],
        steps: [
          'Перегляньте `show mac address-table static` на пірі HSRP Standby і переконайтеся, що vMAC HSRP (`0000.0c9f.f064`) має прапор `G` навіть у стані `Standby`.',
          'Зафіксуйте `show mac address-table static` до та після увімкнення `peer-gateway` у `vpc domain 10` на обох пірах, відзначивши появу прапора `G` для фізичного MAC партнера.',
          'Простежте потік від dual-homed сервера, захешований на Peer-2 (`Standby`), до північної підмережі та підтвердьте відсутність зростання лічильників Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Як пір HSRP Standby у vPC може маршрутизувати трафік для HSRP Virtual IP без дублювання відповідей ARP чи L2-петель?',
          a: 'B1-B2: Лише HSRP Active відповідає на ARP для VIP, але NX-OS програмує vMAC HSRP у таблиці пересилання обох пірів, щоб кожен міг маршрутизувати локально. Деталі Senior: Оскільки піри vPC синхронізують ARP через CFSoE (`ip arp synchronize`) і мають власні висхідні таблиці маршрутизації, інсталяція vMAC HSRP із прапором перехоплення `G` (Gateway) в ASIC на Standby усуває потребу переганяти L3-трафік через Peer-Link.'
        },
        {
          q: 'Яку проблему вирішує `peer-gateway` у домені vPC і чому поруч із ним ставлять `no ip redirects`?',
          a: 'B1-B2: `peer-gateway` дозволяє кожному комутатору vPC локально маршрутизувати пакети, адресовані на фізичний SVI MAC партнера, рятуючи пристрої, які ігнорують vMAC HSRP. Деталі Senior: Деякі NAS і фаєрволи відповідають на source MAC вхідного пакета (фізичний MAC комутатора) замість HSRP vMAC. Без `peer-gateway` такий пакет на іншому пірі йде через Peer-Link і ризикує бути відкинутим правилом петель vPC. Команда `no ip redirects` запобігає генерації плутаних ICMP redirect при локальному перехопленні.'
        },
        {
          q: 'Коли на пірах Nexus 9000 vPC окрім `peer-gateway` потрібна ще й команда `layer3 peer-router`?',
          a: 'B1-B2: `layer3 peer-router` необхідний, коли зовнішні маршрутизатори чи фаєрволи встановлюють динамічні сусідства (OSPF/BGP) безпосередньо поверх vPC SVI. Деталі Senior: Звичайний `peer-gateway` не охоплює пакети керування протоколів маршрутизації з TTL=1 та низку сценаріїв next-hop поверх vPC VLAN. Активація `layer3 peer-router` забезпечує стабільний динамічний піринг через vPC Port-Channel без чорних дір.'
        },
        {
          q: 'Що відбувається з трафіком шлюзу від dual-homed хоста, якщо HSRP Active у vPC втрачає всі висхідні spine-аплінки, а Peer-Link лишається активним?',
          a: 'B1-B2: Якщо налаштований HSRP `track` знижує пріоритет, Standby стає Active; водночас пакети, що надходять на пір без аплінків, потребують резервного маршруту або відстеження обʼєктів. Деталі Senior: У vPC Peer-1 може перенаправляти потоки на Peer-2 через виділений L3 транзит (якщо це підтримано проєктом) або через привʼязку `track` до стану `vpc`, щоб ізольований пір не створював чорну діру для локально отриманих кадрів.'
        }
      ]
    },
    {
      title: 'Redundancja pierwszego skoku (FHRP) w vPC: przekazywanie Dual-Active L3 i rola peer-gateway',
      designBrief:
        'Przeanalizuj, w jaki sposób Nexus vPC przekształca HSRP/VRRP z pojedynczej bramy aktywnej w równoległy routing sprzętowy bez przechodzenia przez Peer-Link, z uwzględnieniem peer-gateway i layer3 peer-router.',
      overview:
        'W tradycyjnych sieciach bez vPC ruch zahaszowany na przełącznik HSRP Standby musi przejść łączem międzyprzełącznikowym w warstwie L2 do HSRP Active przed routingiem — marnując pasmo międzysystemowe. Wewnątrz **domeny Cisco Nexus vPC** NX-OS automatycznie włącza **przekazywanie dual-active Layer 3**: zarówno HSRP Active, jak i HSRP Standby programują wirtualny MAC HSRP (flaga `G`) w lokalnych tablicach ASIC, dzięki czemu żaden peer nie kieruje ruchu do bramy przez **vPC Peer-Link**. Zrozumienie współdziałania z `peer-gateway` i `layer3 peer-router` zapobiega trudnym awariom NAS i zapór.',
      keyConcepts: [
        {
          term: 'Przekazywanie Dual-Active bramy HSRP (Flaga G)',
          detail:
            'W parze vPC tylko HSRP Active odpowiada na zapytania ARP dla VIP (`10.100.10.1`) wirtualnym MAC HSRP (`0000.0c9f.f064`). Jednak NX-OS wpisuje ten sam vMAC do sprzętowej tablicy router-MAC na **obu** węzłach Peer-1 i Peer-2 (flaga `G` / Gateway w `show mac address-table`), pozwalając peerowi odbierającemu ramkę przez LACP trasować ją bezpośrednio w górę.'
        },
        {
          term: 'peer-gateway dla NAS/zapór odpowiadających na fizyczny Src-MAC',
          detail:
            'Niektóre macierze pamięci, load balancery i zapory ignorują ARP dla HSRP VIP i wysyłają pakiety zwrotne prosto na **fizyczny MAC SVI** przełącznika, z którego ostatnio otrzymały pakiet. Jeśli odpowiedź zahaszuje się na *drugi* peer vPC, przejdzie przez Peer-Link i zostanie odrzucona przez regułę pętli vPC — chyba że w `vpc domain` włączono `peer-gateway`, pozwalające każdemu peerowi przechwytywać fizyczny router-MAC partnera lokalnie.'
        },
        {
          term: 'Zależności dynamicznego peeringu i layer3 peer-router',
          detail:
            'Chociaż `peer-gateway` rozwiązuje routing dla hostów końcowych, protokoły routingu (OSPF/BGP) zestawiane na vPC SVI wymagają `layer3 peer-router` (wraz z `peer-gateway`), aby peer vPC odbierający pakiet sterujący lub tranzytowy OSPF/BGP na router-MAC partnera nie wywołał czarnej dziury ani pętli przez Peer-Link.'
        }
      ],
      architectureDetails: [
        {
          title: 'Dlaczego ruch FHRP nigdy nie przechodzi przez Peer-Link',
          detail:
            'Zgodnie z regułą zapobiegania pętlom vPC ramka, która przekroczyła `vpc peer-link`, nie może wyjść przez port członkowski `vpc <id>`. Ponieważ oba peery realizują lokalny routing L3 dla vMAC HSRP (flaga `G`) i MAC-ów `peer-gateway`, ruch w górę i między podsieciami opuszcza przełączniki lokalnymi uplinkami L3, zostawiając Peer-Link dla synchronizacji CFSoE oraz portów Orphan.'
        },
        {
          title: 'Weryfikacja programowania Dual-Active Router MAC',
          detail:
            'Sprawdzaj `show vpc brief` (`Peer-gateway: Enabled`), `show hsrp interface Vlan100` oraz `show mac address-table static | include G|Vlan100`, aby potwierdzić flagę `G` (Gateway) zarówno na vMAC HSRP, jak i fizycznym adresie MAC SVI sąsiada.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: zawsze konfiguruj `peer-gateway` identycznie na *obu* peerach vPC (`vpc domain <id>`) — włączenie go tylko po jednej stronie tworzy asymetryczną czarną dziurę L3 dla sesji NAS/zapór trafiających na nieskonfigurowanego peera. Upewnij się też, że na każdym vPC SVI ustawiono `no ip redirects`, aby przełączniki nie wysyłały mylących komunikatów ICMP redirect.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: zapisz `checkpoint pre-fhrp-vpc` i `show vpc brief` przed włączeniem `peer-gateway` lub `layer3 peer-router`. Włączenie `peer-gateway` jest zwykle bezprzerwowe, a w razie nieoczekiwanych anomalii routingu dynamicznego na vPC SVI wycofaj zmiany przez `no layer3 peer-router` / `no peer-gateway` lub `rollback running-config checkpoint pre-fhrp-vpc`.'
        }
      ],
      cliTitles: [
        'Dual-Active HSRP w vPC z peer-gateway i utwardzonym SVI (Simulated evidence)',
        'Weryfikacja programowania Dual-Active Gateway MAC i vPC Peer-Gateway (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show vpc brief` raportuje `Peer-gateway: Enabled` i `Peer adjacency formed ok`; `show mac address-table static` na obu Peer-1 i Peer-2 wyświetla vMAC HSRP (`0000.0c9f.f064`) oraz fizyczny MAC SVI partnera z flagą `G` (Gateway), potwierdzając lokalny routing na obu peerach bez przechodzenia przez Peer-Link.',
      troubleshooting: [
        {
          symptom: 'Macierz storage za vPC notuje 50% strat pakietów w komunikacji między podsieciami mimo aktywnego HSRP',
          causes: [
            'System macierzy buforuje fizyczny MAC SVI Peer-1 z przychodzących pakietów zamiast vMAC HSRP, a `peer-gateway` jest wyłączone w `vpc domain 10`.',
            'Ruch zwrotny zahaszowany na Peer-2 przechodzi przez Peer-Link do Peer-1 i zostaje odrzucony przez regułę zapobiegania pętlom vPC.'
          ],
          resolution: [
            'Włącz `peer-gateway` identycznie pod `vpc domain 10` na obu Peer-1 i Peer-2.',
            'Dodaj `no ip redirects` na wszystkich vPC SVI i potwierdź w `show mac address-table static` obecność flagi `G` dla fizycznego MAC sąsiada na obu przełącznikach.'
          ]
        },
        {
          symptom: 'Peer vPC Standby poprawnie obsługuje ARP dla VIP, lecz odrzuca ruch trasowany przy sprawnym Peer-Linku',
          causes: [
            'Niezgodność konfiguracji HSRP (inna wersja `version 2` lub numer grupy) uniemożliwia peerowi Standby rozpoznanie wspólnego vMAC HSRP.',
            'Na Peer-2 brakuje nadrzędnych tras L3 z powodu awarii lub asymetrii jego uplinków OSPF/BGP.'
          ],
          resolution: [
            'Uruchom `show hsrp brief` na obu peerach i sprawdź identyczność VIP, wersji (`v2`) i numeru grupy (`100`).',
            'Zweryfikuj symetrię tras nadrzędnych na Peer-2 przez `show ip route` oraz `show forwarding ipv4 route` niezależnie od Peer-1.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: śledzenie programowania Dual-Active HSRP i peer-gateway MAC w vPC',
        objectives: [
          'Wykazać, że peer HSRP Standby w vPC lokalnie trasuje pakiety skierowane na vMAC HSRP',
          'Zaobserwować pojawienie się flagi `G` w tablicy MAC przed i po włączeniu `peer-gateway`'
        ],
        steps: [
          'Sprawdź `show mac address-table static` na peerze HSRP Standby i potwierdź, że vMAC HSRP (`0000.0c9f.f064`) posiada flagę `G` nawet w stanie `Standby`.',
          'Porównaj `show mac address-table static` przed i po wpisaniu `peer-gateway` w `vpc domain 10` na obu peerach, odnotowując flagę `G` przy fizycznym MAC partnera.',
          'Prześledź pakiet z serwera dual-homed zahaszowany na Peer-2 (`Standby`) w kierunku podsieci nadrzędnej i potwierdź brak wzrostu liczników Peer-Link.'
        ]
      },
      interviewQA: [
        {
          q: 'Jak peer HSRP Standby w vPC może trasować ruch dla HSRP Virtual IP bez powodowania duplikatów odpowiedzi ARP ani pętli L2?',
          a: 'B1-B2: Tylko HSRP Active odpowiada na zapytania ARP o VIP, ale NX-OS programuje vMAC HSRP w tablicach przekazywania obu peerów, aby oba mogły trasować lokalnie. Szczegóły Senior: Ponieważ peery vPC synchronizują ARP przez CFSoE (`ip arp synchronize`) i utrzymują własne nadrzędne tablice routingu, instalacja vMAC HSRP z flagą przechwytywania `G` (Gateway) w ASIC na Standby eliminuje potrzebę przesyłania ruchu L3 przez Peer-Link.'
        },
        {
          q: 'Jaki problem rozwiązuje `peer-gateway` w domenie vPC i dlaczego łączy się go z `no ip redirects`?',
          a: 'B1-B2: `peer-gateway` pozwala każdemu przełącznikowi vPC trasować pakiety wysłane na fizyczny MAC SVI partnera, chroniąc urządzenia ignorujące vMAC HSRP. Szczegóły Senior: Niektóre macierze NAS i zapory odpowiadają na źródłowy MAC pakietu przychodzącego (fizyczny MAC przełącznika) zamiast HSRP vMAC. Bez `peer-gateway` taka odpowiedź na drugim peerze trafia na Peer-Link i podlega odrzuceniu pętli vPC. `no ip redirects` zapobiega wysyłaniu mylących komunikatów ICMP redirect.'
        },
        {
          q: 'Kiedy na peerach Nexus 9000 vPC oprócz `peer-gateway` wymagane jest także `layer3 peer-router`?',
          a: 'B1-B2: `layer3 peer-router` jest wymagane, gdy zewnętrzne routery lub zapory zestawiają dynamiczne sąsiedztwa routingu (OSPF/BGP) bezpośrednio na vPC SVI. Szczegóły Senior: Standardowe `peer-gateway` nie obejmuje pakietów sterujących protokołów routingu z TTL=1 oraz części interakcji next-hop nad vPC VLAN. Włączenie `layer3 peer-router` zapewnia poprawny dynamiczny peering przez vPC Port-Channel bez czarnych dziur.'
        },
        {
          q: 'Co się dzieje z ruchem do bramy z hosta dual-homed, jeśli peer HSRP Active w vPC straci wszystkie uplinki spine przy działającym Peer-Linku?',
          a: 'B1-B2: Jeśli skonfigurowane śledzenie HSRP `track` obniży priorytet, peer Standby staje się Active; natomiast pakiety trafiające na peera bez uplinków wymagają trasy zapasowej lub wyłączenia portu przez śledzenie. Szczegóły Senior: W vPC Peer-1 kieruje ruch do Peer-2 przez dedykowany tranzyt L3 (jeśli zaprojektowano) lub powiązany obiekt `track` zawieszający odcięte interfejsy, aby uniknąć czarnej dziury na osamotnionym peerze.'
        }
      ]
    }
  );

  // =========================================================================
  // 10. nx5d2a-l3-bfd-considerations
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-bfd-considerations',
    {
      title: 'Операційні нюанси BFD у NX-OS: Echo Interface, апаратне розвантаження, CoPP та ISSU',
      designBrief:
        'Безпечно впроваджуйте Bidirectional Forwarding Detection (BFD) на Nexus 9000, балансуючи субсекундну збіжність маршрутизації з лімітами апаратного розвантаження, bfd echo-interface, обмеженнями CoPP та вимогами ISSU/vPC.',
      overview:
        '**Bidirectional Forwarding Detection (BFD)** (`RFC 5880` / `RFC 5881`) забезпечує єдине субсекундне виявлення життєздатності площини пересилання незалежно від таймерів hello OSPF/BGP/HSRP. Втім, у **Cisco NX-OS** BFD має критичні платформні особливості: режим Echo вимагає явного **`bfd echo-interface loopback<N>`**, сеанси площини керування взаємодіють із **CoPP** (`copp-system-p-class-bfd`), а поведінка **ISSU** і **vPC Port-Channel** micro-BFD залежить від покоління ASIC Nexus 9000.',
      keyConcepts: [
        {
          term: 'Асинхронний режим проти Echo та bfd echo-interface',
          detail:
            'У **Asynchronous mode** обидва піри обмінюються контрольними пакетами BFD UDP `3784` з узгодженими інтервалами `min_tx`/`min_rx`. У **Echo mode** (`UDP 3785`) локальний комутатор шле Echo-пакети, які завертає апаратний ASIC сусіда — це потребує виділеного `bfd echo-interface loopback<N>` як адреси джерела Echo, щоб NX-OS не відкидав пакети із власною адресою.'
        },
        {
          term: 'Апаратне розвантаження BFD проти чутливості CPU/CoPP',
          detail:
            'Комутатори Nexus 9000 Cloud Scale розвантажують таймери single-hop BFD в апаратні рушії ASIC там, де це підтримується, ізолюючи субсекундний джитер від завантаження CPU. Проте **multihop BFD** (`UDP 4784`), масштабний SVI BFD або пакети BFD на CPU проходять крізь **CoPP** (`copp-system-p-class-bfd`); за DDoS або шторму маршрутів дропи CoPP можуть викликати хибне падіння BFD.'
        },
        {
          term: 'Обмеження ISSU, Port-Channel Per-Link і vPC',
          detail:
            'Оновлення **ISSU** встановлює суворі мінімальні пороги таймерів BFD (часто >= `300ms` TX/RX і множник `3`, тобто >= `900ms` виявлення), щоб сесії переживали перемикання супервізора без розриву BGP/OSPF. Крім того, BFD поверх vPC SVI чи L3 Port-Channel потребує перевірки підтримки **BFD per-link** (`bfd per-link`), щоб флап одного лінка не скидав увесь LAG.'
        }
      ],
      architectureDetails: [
        {
          title: 'Рекомендовані продакшен-таймери BFD',
          detail:
            'Уникайте сліпого виставлення агресивних `50ms x 3 = 150ms` на десятках Spine-Leaf сесій без перевірки оптики та вимог ISSU. Надійний корпоративний базовий профіль (`bfd interval 250 min_rx 250 multiplier 3` = `750ms` або `300ms x 3` для ISSU) дає субсекундне перемикання та витримує короткочасні мікропаузи CPU/ISSU.'
        },
        {
          title: 'Перевірка інтеграції з протоколами',
          detail:
            'Саме увімкнення `feature bfd` не запускає жодного сеансу — клієнтські протоколи мають підписатися (`bfd` у `router bgp`/`neighbor`, `ip ospf bfd` або `hsrp bfd`). Перевіряйте активних клієнтів, статус апаратного розвантаження та інтервали через `show bfd neighbors details` і `show policy-map interface control-plane | include bfd`.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: ніколи не вмикайте BFD Echo без налаштування `bfd echo-interface loopback<N>` і перевірки, що висхідні ACL/uRPF не блокують Echo-пакети (`UDP 3785`) з цього Loopback. Також не запускайте агресивні `<100ms` таймери BFD поверх DWDM/WAN чи неграціозних оновлень ISSU без перевірки сумісності таймерів ISSU, інакше короткий сплеск одночасно розірве всі сусідства BGP/OSPF.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-bfd-chg` і зніміть `show bfd neighbors` перед зміною `bfd interval` або привʼязкою протоколів до BFD. Якщо хибні спрацьовування BFD дестабілізують OSPF чи BGP, негайно зніміть привʼязку (`no bfd` на сусіді/інтерфейсі) або збільште таймери (`bfd interval 500 min_rx 500 multiplier 3`) без скидання самої сесії маршрутизації — або виконайте `rollback running-config checkpoint pre-bfd-chg`.'
        }
      ],
      cliTitles: [
        'Глобальний BFD Echo Interface і консервативні таймери Spine-Leaf (Simulated evidence)',
        'Перевірка стану BFD-сесій, клієнтів, таймерів і лічильників CoPP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bfd neighbors details` показує `State: Up` з узгодженими `MinTxInt: 250000`, `MinRxInt: 250000`, `Multiplier: 3`, зареєстрованим клієнтом `ospf-UNDERLAY` (або `bgp-65101`) та нульовими втратами CoPP у `copp-system-p-class-bfd`.',
      comparisonTable: {
        title: 'Режими роботи BFD у NX-OS та операційні застереження',
        headers: ['Режим / Функція', 'Шлях пакета і порт UDP', 'Передумова NX-OS', 'Головне обмеження'],
        rows: [
          ['BFD Asynchronous', 'Контрольні пакети UDP 3784 між CPU/ASIC пірів', '`feature bfd` + `bfd` у протоколі/інтерфейсі', 'Залежить від лімітів CoPP і мін. таймерів ISSU'],
          ['BFD Echo Mode', 'UDP 3785 із Loopback, повертається ASIC піра', 'Потрібен `bfd echo-interface loopback<N>`', 'Блокується, якщо uRPF/ACL фільтрує self-loop'],
          ['Multihop BFD', 'Маршрутизований UDP 4784 через >=2 L3 хопи', '`bfd multihop interval ...` + `update-source`', 'Зазвичай обробляється CPU; чутливіший до джитеру']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Сеанс сусідства BFD залишається в стані `Down` або `Init`, тоді як базова сесія OSPF/BGP перебуває в `Up`',
          causes: [
            'Відсутній `bfd echo-interface loopback<N>`, коли на інтерфейсі активовано режим Echo.',
            'Суворий ACL або обмеження швидкості CoPP відкидає пакети UDP `3784`/`3785` між пірами.'
          ],
          resolution: [
            'Налаштуйте `bfd echo-interface loopback10` глобально (або тимчасово перевірте `no bfd echo`, щоб ізолювати Echo від Async).',
            'Перевірте `show policy-map interface control-plane | section bfd` та лічильники ACL на втрати `UDP 3784`/`3785`.'
          ]
        },
        {
          symptom: 'Усі BFD-захищені сесії BGP/OSPF падають одночасно під час піку CPU площини керування або ISSU',
          causes: [
            'Таймери BFD виставлено надто агресивно (наприклад, `50ms x 3`), нижче порогів виживання ISSU або програмного пересилання.',
            'Клас CoPP `copp-system-p-class-bfd` переповнений стороннім сплеском трафіку керування.'
          ],
          resolution: [
            'Збільште таймери до `250ms–300ms x 3` (`>= 750ms–900ms` виявлення) згідно з рекомендаціями Nexus ISSU.',
            'Переконайтеся, що `show bfd neighbors details` показує апаратне розвантаження там, де підтримується, та перевірте CIR класу BFD у CoPP.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: налаштування BFD Echo, привʼязка протоколів і перевірка CoPP',
        objectives: [
          'Налаштувати `feature bfd` із `bfd echo-interface` та консервативними таймерами `250ms x 3`',
          'Перевірити реєстрацію клієнта протоколу та роботу без втрат у CoPP'
        ],
        steps: [
          'Увімкніть `feature bfd`, створіть `loopback10` (`10.255.254.11/32`) та призначте `bfd echo-interface loopback10`.',
          'Активуйте `ip ospf bfd` (або `neighbor ... bfd`) на `Ethernet1/49` і переконайтеся, що `show bfd neighbors details` показує `State: Up` і клієнта.',
          'Перевірте `show policy-map interface control-plane | section bfd` до та після імітації падіння лінка для підтвердження чистої роботи CoPP.'
        ]
      },
      interviewQA: [
        {
          q: 'Навіщо NX-OS вимагає `bfd echo-interface loopback<N>`, коли увімкнено режим BFD Echo?',
          a: 'B1-B2: Пакети BFD Echo повинні мати коректну локальну Loopback-адресу джерела, щоб площина пересилання сусіда могла повернути їх назад. Деталі Senior: У режимі Echo (`UDP 3785`) сусідній комутатор повертає пакет через власну апаратну таблицю маршрутизації до IP відправника без обробки у своєму демоні BFD. Окремий `bfd echo-interface` дає NX-OS стабільний `/32` source IP і запобігає дропам uRPF або anti-spoofing.'
        },
        {
          q: 'Що відбувається з BGP чи OSPF, якщо на комутаторі Nexus сесія BFD впала через переповнення CoPP, а не реальний обрив лінка?',
          a: 'B1-B2: BFD миттєво повідомляє BGP або OSPF про смерть сусіда, безпідставно розриваючи здорові сесії маршрутизації. Деталі Senior: Оскільки клієнти BFD реагують на подію BFD Down негайно, втрати в `copp-system-p-class-bfd` (для нерозвантажених чи multihop-сесій) імітують обрив оптики й провокують повну перезбіжність маршрутизації на справних лінках.'
        },
        {
          q: 'Чому процедури оновлення Nexus ISSU вимагають дотримання мінімальних таймерів BFD перед стартом оновлення?',
          a: 'B1-B2: Під час перезавантаження/перемикання площини керування в ISSU нерозвантажені таймери або передача стану можуть ненадовго призупинитися, що зірве надто короткі таймери BFD. Деталі Senior: Навіть за наявності апаратного розвантаження чи Graceful Restart інструкції Nexus ISSU задають мінімальні пороги (часто `>= 300ms` із множником `3`), щоб пережити вікно паузи площини керування без розриву маршрутизації.'
        },
        {
          q: 'Як поводиться BFD поверх Layer 3 Port-Channel (`port-channel49`), якщо відмовляє лише один із двох фізичних лінків-учасників?',
          a: 'B1-B2: При звичайній одиничній сесії BFD на Port-Channel трафік продовжує йти через вцілілий лінк; із `bfd per-link` BFD моніторить кожен фізичний порт окремо. Деталі Senior: Стандартний BFD тримає одну логічну сесію на одному з учасників; якщо LACP встигає вилучити збійний порт, BFD виживає на іншому. Режим `bfd per-link` (`RFC 7130` micro-BFD) запускає окрему сесію BFD на кожному фізичному лінку для точного вилучення деградованої оптики.'
        }
      ]
    },
    {
      title: 'Aspekty operacyjne BFD w NX-OS: Echo Interface, odciążenie sprzętowe, CoPP i ISSU',
      designBrief:
        'Wdrażaj bezpiecznie Bidirectional Forwarding Detection (BFD) na platformach Nexus 9000, równoważąc subsekundową konwergencję routingu z limitami odciążenia sprzętowego, wymaganiami bfd echo-interface, CoPP oraz ograniczeniami ISSU/vPC.',
      overview:
        '**Bidirectional Forwarding Detection (BFD)** (`RFC 5880` / `RFC 5881`) zapewnia jednolite, subsekundowe wykrywanie żywotności płaszczyzny przekazywania niezależnie od timerów hello OSPF/BGP/HSRP. W **Cisco NX-OS** BFD niesie jednak istotne ograniczenia platformowe: tryb Echo wymaga jawnego **`bfd echo-interface loopback<N>`**, sesje płaszczyzny sterowania podlegają **CoPP** (`copp-system-p-class-bfd`), a zachowanie **ISSU** oraz **vPC Port-Channel** micro-BFD zależy od generacji ASIC Nexus 9000.',
      keyConcepts: [
        {
          term: 'Tryb asynchroniczny vs Echo i bfd echo-interface',
          detail:
            'W **trybie asynchronicznym** oba peery wymieniają pakiety sterujące BFD UDP `3784` w wynegocjowanych interwałach `min_tx`/`min_rx`. W **trybie Echo** (`UDP 3785`) lokalny przełącznik wysyła pakiety Echo zawracane przez układ ASIC sąsiada — wymaga to dedykowanego `bfd echo-interface loopback<N>` jako adresu źródłowego Echo, aby NX-OS nie odrzucał pakietów z własnym adresem.'
        },
        {
          term: 'Sprzętowe odciążenie BFD vs wrażliwość CPU/CoPP',
          detail:
            'Przełączniki Nexus 9000 Cloud Scale odciążają timery single-hop BFD do sprzętowych silników ASIC tam, gdzie jest to wspierane, uniezależniając subsekundowy jitter od obciążenia CPU. Natomiast **multihop BFD** (`UDP 4784`), duża liczba sesji na SVI lub pakiety kierowane do CPU przechodzą przez **CoPP** (`copp-system-p-class-bfd`); przy DDoS lub burzy tras odrzuty CoPP mogą powodować fałszywe zrywanie sesji BFD.'
        },
        {
          term: 'Ograniczenia ISSU, Port-Channel Per-Link i vPC',
          detail:
            'Aktualizacja **ISSU** narzuca ścisłe minimalne wartości timerów BFD (często >= `300ms` TX/RX i mnożnik `3`, czyli >= `900ms` detekcji), aby sesje przetrwały przełączenie nadzorcy bez zrywania BGP/OSPF. Ponadto BFD na vPC SVI lub L3 Port-Channel wymaga sprawdzenia wsparcia dla **BFD per-link** (`bfd per-link`), by awaria jednego kabla nie zerwała całego LAG.'
        }
      ],
      architectureDetails: [
        {
          title: 'Zalecane produkcyjne timery BFD',
          detail:
            'Unikaj bezrefleksyjnego ustawiania agresywnych `50ms x 3 = 150ms` na dziesiątkach sesji Spine-Leaf bez weryfikacji optyki i wymogów ISSU. Odporny korporacyjny punkt odniesienia (`bfd interval 250 min_rx 250 multiplier 3` = `750ms` lub `300ms x 3` dla ISSU) zapewnia subsekundowy failover i przetrwa krótkie mikroprzestoje CPU/ISSU.'
        },
        {
          title: 'Weryfikacja integracji z protokołami',
          detail:
            'Samo włączenie `feature bfd` nie uruchamia żadnej sesji — protokoły muszą się zasubskrybować (`bfd` w `router bgp`/`neighbor`, `ip ospf bfd` lub `hsrp bfd`). Sprawdzaj aktywnych klientów, status odciążenia sprzętowego i interwały przez `show bfd neighbors details` oraz `show policy-map interface control-plane | include bfd`.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: nigdy nie włączaj trybu BFD Echo bez skonfigurowania `bfd echo-interface loopback<N>` i upewnienia się, że nadrzędne ACL/uRPF nie odrzucają pakietów Echo (`UDP 3785`) z tego Loopbacka. Ponadto nie uruchamiaj agresywnych timerów `<100ms` na łączach WAN/DWDM ani podczas aktualizacji ISSU bez potwierdzenia zgodności timerów ISSU, bo drobne zawahanie zerwie wszystkie sąsiedztwa BGP/OSPF naraz.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: utwórz `checkpoint pre-bfd-chg` i zapisz `show bfd neighbors` przed zmianą `bfd interval` lub podpięciem protokołów do BFD. Jeśli fałszywe alarmy BFD destabilizują OSPF lub BGP, natychmiast usuń powiązanie (`no bfd` na sąsiedzie/interfejsie) albo wydłuż timery (`bfd interval 500 min_rx 500 multiplier 3`) bez zrywania samej sesji routingu — lub wykonaj `rollback running-config checkpoint pre-bfd-chg`.'
        }
      ],
      cliTitles: [
        'Globalny BFD Echo Interface i konserwatywne timery Spine-Leaf (Simulated evidence)',
        'Weryfikacja stanu sesji BFD, klientów, timerów i liczników CoPP (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show bfd neighbors details` raportuje `State: Up` z wynegocjowanymi `MinTxInt: 250000`, `MinRxInt: 250000`, `Multiplier: 3`, zarejestrowanym klientem `ospf-UNDERLAY` (lub `bgp-65101`) oraz zerową liczbą odrzuceń CoPP w `copp-system-p-class-bfd`.',
      comparisonTable: {
        title: 'Tryby pracy BFD w NX-OS i zastrzeżenia operacyjne',
        headers: ['Tryb / Funkcja', 'Ścieżka pakietu i port UDP', 'Warunek wstępny NX-OS', 'Główne ograniczenie'],
        rows: [
          ['BFD Asynchronous', 'Pakiety sterujące UDP 3784 między CPU/ASIC peerów', '`feature bfd` + `bfd` w protokole/interfejsie', 'Zależne od pojemności CoPP i min. timerów ISSU'],
          ['BFD Echo Mode', 'UDP 3785 z Loopbacka, zawracane przez ASIC peera', 'Wymaga `bfd echo-interface loopback<N>`', 'Blokowane, jeśli uRPF/ACL filtruje własne źródło'],
          ['Multihop BFD', 'Trasowane UDP 4784 przez >=2 skoki L3', '`bfd multihop interval ...` + `update-source`', 'Zwykle obsługiwane przez CPU; wrażliwsze na jitter']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Sesja sąsiedztwa BFD pozostaje w stanie `Down` lub `Init`, podczas gdy sesja OSPF/BGP jest `Up`',
          causes: [
            'Brak `bfd echo-interface loopback<N>`, gdy na interfejsie aktywny jest tryb Echo.',
            'Restrykcyjna lista ACL lub limit CoPP odrzuca pakiety UDP `3784`/`3785` między peerami.'
          ],
          resolution: [
            'Skonfiguruj `bfd echo-interface loopback10` globalnie (lub tymczasowo przetestuj `no bfd echo`, aby oddzielić Echo od Async).',
            'Sprawdź `show policy-map interface control-plane | section bfd` oraz liczniki ACL pod kątem odrzuceń `UDP 3784`/`3785`.'
          ]
        },
        {
          symptom: 'Wszystkie sesje BGP/OSPF chronione przez BFD rozłączają się jednocześnie przy skoku CPU płaszczyzny sterowania lub ISSU',
          causes: [
            'Timery BFD ustawiono zbyt agresywnie (np. `50ms x 3`), poniżej progów przetrwania ISSU lub obsługi programowej.',
            'Klasa CoPP `copp-system-p-class-bfd` została wysycona przez poboczny ruch sterujący lub burzę rozgłoszeniową.'
          ],
          resolution: [
            'Złagodź timery do `250ms–300ms x 3` (`>= 750ms–900ms` detekcji) zgodnie z wytycznymi Nexus ISSU.',
            'Sprawdź w `show bfd neighbors details` obecność odciążenia sprzętowego tam, gdzie jest wspierane, oraz zweryfikuj CIR dla klasy BFD w CoPP.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: konfiguracja BFD Echo, wiązanie protokołów i weryfikacja CoPP',
        objectives: [
          'Skonfigurować `feature bfd` z `bfd echo-interface` oraz zachowawczymi timerami `250ms x 3`',
          'Zweryfikować rejestrację klienta protokołu i bezstratną pracę CoPP'
        ],
        steps: [
          'Włącz `feature bfd`, utwórz `loopback10` (`10.255.254.11/32`) i przypisz `bfd echo-interface loopback10`.',
          'Włącz `ip ospf bfd` (lub `neighbor ... bfd`) na `Ethernet1/49` i potwierdź w `show bfd neighbors details` stan `Up` oraz rejestrację klienta.',
          'Sprawdź `show policy-map interface control-plane | section bfd` przed i po symulowanej awarii łącza, aby potwierdzić czystą obsługę CoPP.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego NX-OS wymaga `bfd echo-interface loopback<N>`, gdy włączony jest tryb BFD Echo?',
          a: 'B1-B2: Pakiety BFD Echo muszą być wysyłane z poprawnym lokalnym adresem źródłowym Loopback, aby płaszczyzna przekazywania sąsiada mogła odesłać je z powrotem. Szczegóły Senior: W trybie Echo (`UDP 3785`) sąsiedni przełącznik odsyła pakiet bezpośrednio przez swoją sprzętową tablicę routingu do adresu nadawcy bez przetwarzania go w swoim demonie BFD. Dedykowany `bfd echo-interface` daje NX-OS stabilny adres `/32` i zapobiega odrzutom uRPF lub anti-spoofing.'
        },
        {
          q: 'Co się dzieje z BGP lub OSPF, jeśli na przełączniku Nexus sesja BFD padnie przez wysycenie CoPP zamiast rzeczywistej awarii łącza?',
          a: 'B1-B2: BFD natychmiast informuje BGP lub OSPF o śmierci sąsiada, niepotrzebnie zrywając zdrowe sesje routingu. Szczegóły Senior: Ponieważ klienci BFD reagują na komunikat BFD Down natychmiast, odrzuty w `copp-system-p-class-bfd` (dla sesji nieodciążonych lub multihop) imitują przerwanie światłowodu i wymuszają pełną rekonwergencję routingu na sprawnych łączach.'
        },
        {
          q: 'Dlaczego procedury aktualizacji Nexus ISSU określają minimalne wartości timerów BFD przed rozpoczęciem aktualizacji?',
          a: 'B1-B2: Podczas przeładowania/przełączenia płaszczyzny sterowania w ISSU nieodciążone timery lub przekazanie stanu mogą na chwilę zwolnić, zrywając zbyt krótkie sesje BFD. Szczegóły Senior: Nawet przy odciążeniu sprzętowym lub Graceful Restart wytyczne Nexus ISSU wymagają odpowiednio dużych timerów (często `>= 300ms` z mnożnikiem `3`), aby przetrwać okno wyciszenia płaszczyzny sterowania bez rozrywania tras.'
        },
        {
          q: 'Jak zachowuje się BFD na Layer 3 Port-Channel (`port-channel49`), jeśli ulegnie awarii tylko jedno z dwóch fizycznych łączy członkowskich?',
          a: 'B1-B2: Przy standardowej pojedynczej sesji BFD na Port-Channel ruch płynie dalej przez ocalałe łącze; z `bfd per-link` BFD monitoruje każdy fizyczny port niezależnie. Szczegóły Senior: Zwykłe BFD utrzymuje jedną logiczną sesję zahaszowaną na jednym łączu — jeśli LACP wycofa uszkodzony port wystarczająco szybko, BFD przetrwa na drugim. Tryb `bfd per-link` (`RFC 7130` micro-BFD) wiąże osobną sesję z każdym portem członkowskim, szybko izolując zdegradowaną optykę.'
        }
      ]
    }
  );

  // =========================================================================
  // 11. nx5d2a-l3-loopback-p2p-underlay
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-loopback-p2p-underlay',
    {
      title: 'Адресація Loopback та Point-to-Point /30 проти /31 в Underlay (готовність до VXLAN/EVPN)',
      designBrief:
        'Спроєктуйте детерміновану схему адресації Loopback0 (/32) і point-to-point /31 (RFC 3021) проти /30 на NX-OS для чистої базової досяжності underlay перед майбутніми модулями VXLAN/EVPN.',
      overview:
        'Кожен відмовостійкий Layer 3 underlay Spine-Leaf починається з дисциплінованого плану адресації, що розділяє **Loopback-ідентифікатори вузлів (`/32`)** та **транзитні лінки point-to-point (`/31` або `/30`)**. Закріплення Router-ID для OSPF/BGP і майбутніх точок overlay суворо за **Loopback0** (`/32`) разом із стандартизацією лінків на **`/31` (`RFC 3021`)** вдвічі зменшує витрати адресного простору, усуває широкомовні вектори на P2P-лінках і формує готовність underlay для наступних модулів **VXLAN/EVPN**.',
      keyConcepts: [
        {
          term: 'Стабільність Loopback0 (/32) та готовність Underlay',
          detail:
            'IP-адреси фізичних інтерфейсів зникають при кожному падінні трансивера чи оптики. Виділення окремого `interface loopback0` (`/32`) з неперервного блоку сумаризації (наприклад, `10.255.255.0/24`) дає завжди активний Router-ID, якір керування/iBGP і майбутню транспортну ціль VTEP поверх будь-якого вцілілого шляху ECMP.'
        },
        {
          term: 'Адресація Point-to-Point /31 (RFC 3021) проти /30',
          detail:
            'Традиційна підмережа `/30` витрачає 4 IP на кожен P2P-лінк (мережа, 2 хости, broadcast), марнуючи 50% адрес на сотнях кабелів Spine-Leaf. **RFC 3021 `/31`** використовує обидві адреси (`x.y.z.0` і `x.y.z.1`) як дійсні кінцеві точки на лінках point-to-point без broadcast-адреси — подвоюючи щільність лінків на кожен блок `/24`.'
        },
        {
          term: 'ip unnumbered Loopback0 проти наочності явних /31',
          detail:
            'NX-OS підтримує `ip unnumbered loopback0` на P2P-лінках underlay (позичаючи IP з Loopback0 для повної економії транзитних підмереж), що добре поєднується з OSPF `point-to-point` чи BGP unnumbered. Втім, явна адресація `/31` лишається популярною на підприємствах завдяки однозначній ідентифікації хопів у `traceroute`, опитуванню SNMP та точковій діагностиці лінків.'
        }
      ],
      architectureDetails: [
        {
          title: 'Детерміноване кодування Pod/Spine/Leaf в IP-адресах',
          detail:
            'Кодуйте топологію прямо в октетах IP: наприклад, `10.255.255.1–10` для Loopback0 Spine, `10.255.255.11–99` для Loopback0 Leaf і `10.255.<spine-id>.<leaf-pair>/31` для P2P-аплінків. Сумаризовані блоки спрощують фільтри `prefix-list` (`10.255.255.0/24 eq 32`) і запобігають перетину із серверними VLAN (`10.100.x.x`).'
        },
        {
          title: 'Межа курсу: лише базова готовність Underlay',
          detail:
            'На цьому етапі Layer 3 underlay досяжність Loopback0 перевіряється виключно через OSPF або eBGP/iBGP unicast IPv4 (`ping <remote-lo0> source loopback0`). Спеціалізовані інтерфейси VXLAN NVE, Anycast VTEP Loopback (`Loopback1`) і MP-BGP EVPN L2VPN будуються поверх цього `/32` фундаменту в окремих наступних модулях.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: ніколи не пропускайте `/31` P2P-лінк крізь проміжний комутатор L2 або спільний широкомовний VLAN — `/31` (`RFC 3021`) передбачає суворо дві кінцеві точки на дроті point-to-point (`no switchport`). Також перевіряйте підтримку масок `/31` системами моніторингу, фаєрволами та застарілим обладнанням перед виходом із `/31` за межі ядра Spine-Leaf.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: створіть `checkpoint pre-addr-chg` і переконайтеся у відсутності перекриття підмереж у `show ip route` перед перенумерацією P2P-лінків із `/30` на `/31`. Якщо старий сусідній пристрій відхиляє призначення `.0` чи `.1` у `/31`, поверніть конкретний межовий лінк до виділеної `/30` (`rollback running-config checkpoint pre-addr-chg`), залишивши `/31` усередині фабрики Nexus.'
        }
      ],
      cliTitles: [
        'Адресація Loopback0 і RFC 3021 /31 для Spine-Leaf Underlay (Simulated evidence)',
        'Перевірка /31 підмереж, звʼязності Loopback0 та гігієни таблиці маршрутизації (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface brief` відображає `Lo0` (`10.255.255.11/32`), `Eth1/49` (`10.255.1.0/31`) та `Eth1/50` (`10.255.2.0/31`) у стані `up/up`, а `ping 10.255.255.12 source 10.255.255.11 count 5` успішно проходить по шляхах ECMP через Spine із 5/5 ICMP-відповідями.',
      comparisonTable: {
        title: 'Варіанти адресації P2P Underlay Spine-Leaf (/30 vs /31 vs Unnumbered)',
        headers: ['Критерій', 'Підмережа /30 (4 IP)', '/31 RFC 3021 (2 IP)', 'ip unnumbered Loopback0'],
        rows: [
          ['Придатних IP на лінк', '2 з 4 (50% втрат)', '2 з 2 (100% ефективність)', '0 транзитних IP витрачається'],
          ['Чіткість хопів у traceroute', 'Явний IP на кожному інтерфейсі', 'Явний IP на кожному інтерфейсі', 'Усі хопи показують IP Loopback0 (важче визначити лінк)'],
          ['Сумісність зі старим ПЗ', 'Універсальна на всіх пристроях', 'Підтримка в NX-OS/IOS/EOS/Junos; перевірте старі FW', 'Потребує OSPF P2P або BGP unnumbered'],
          ['Рекомендована роль у ЦОД', 'Зовнішні стики WAN / застарілі фаєрволи', 'Стандарт для внутрішнього P2P underlay Spine-Leaf', 'Гігантські фабрики Clos із дефіцитом IP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Фаєрвол або застарілий пристрій відхиляє IP-адресу `.0` чи `.1` на транзитному лінку `/31`',
          causes: [
            'Зовнішній сторонній пристрій або застарілий стек керування не реалізує RFC 3021 `/31`.',
            'Лінк проходить через комутований L2 VLAN SVI замість справжнього інтерфейсу `no switchport` P2P.'
          ],
          resolution: [
            'Залиште `/31` адресацію для P2P-лінків `no switchport` між сучасними маршрутизаторами й комутаторами Nexus.',
            'Використовуйте `/30` (`255.255.255.252`) виключно на зовнішніх стиках зі старими приладами або багатоточкових SVI.'
          ]
        },
        {
          symptom: 'Пінг між Loopback0 проходить, але падає при перевірці jumbo MTU або без явного source-адреси для готовності underlay',
          causes: [
            'Оператор виконав `ping 10.255.255.12` без `source 10.255.255.11`, через що використалася IP вихідного `/31` порту замість Loopback0.',
            'MTU транзитного лінка залишено на `1500` замість `9216`, що блокує jumbo-перевірки (`df-bit packet-size 9000`).'
          ],
          resolution: [
            'Завжди тестуйте досяжність Loopback-до-Loopback явно через `ping <remote-lo0> source <local-lo0> df-bit packet-size 9000`.',
            'Стандартизуйте `mtu 9216` на всіх маршрутизованих аплінках spine і leaf перед переходом до налаштування overlay.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: адресація /31 за RFC 3021 та перевірка готовності Loopback0 Underlay',
        objectives: [
          'Виділити неперервний блок Loopback0 `/32` та `/31` P2P-лінки на комутаторах Nexus',
          'Перевірити двосторонню готовність underlay із jumbo-пакетами між Loopback0'
        ],
        steps: [
          'Виділіть `10.255.255.0/24` для ідентифікаторів Loopback0 `/32` та блоки `10.255.1.0/24` і `10.255.2.0/24` нарізкою по `/31` для аплінків Spine-1 і Spine-2.',
          'Налаштуйте `Loopback0` і `Ethernet1/49–50` (`no switchport`, `mtu 9216`) та анонсуйте Loopback0 `/32` через OSPF або eBGP.',
          'Виконайте `ping 10.255.255.12 source 10.255.255.11 df-bit packet-size 9000` і зафіксуйте 100% успішність як ворота готовності underlay.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому underlay-мережі Spine-Leaf у центрах даних стандартизують внутрішні P2P-лінки на `/31` замість `/30`?',
          a: 'B1-B2: `/31` (`RFC 3021`) використовує лише дві IP-адреси на point-to-point лінк замість чотирьох, подвоюючи кількість лінків на один блок `/24`. Деталі Senior: Оскільки маршрутизований Ethernet-лінк (`no switchport`) не має широкомовного домену, якому потрібна адреса мережі чи broadcast, `/31` призначає `.0` і `.1` двом маршрутизаторам — вміщуючи 128 P2P-лінків у `/24` замість 64.'
        },
        {
          q: 'Чому площини керування overlay і майбутні VTEP у VXLAN повинні привʼязуватися до `Loopback0` (`/32`), а не до IP фізичного аплінка?',
          a: 'B1-B2: IP-адреси фізичних інтерфейсів падають при обриві одного кабелю, тоді як Loopback0 залишається активним, доки існує хоча б один шлях через Spine. Деталі Senior: Loopback0 є віртуальним інтерфейсом, незалежним від фізичної оптики. Анонсування `/32` Loopback0 крізь ECMP дає змогу BGP-сесіям і майбутнім тунелям VTEP плавно оминати пошкоджені аплінки без розриву кінцевих точок.'
        },
        {
          q: 'Чому багато інженерів досі віддають перевагу явній адресації `/31` замість `ip unnumbered loopback0` у корпоративних фабриках Spine-Leaf?',
          a: 'B1-B2: Явні `/31` адреси роблять `traceroute`, SNMP-моніторинг і пошук несправностей на окремих лінках набагато наочнішими. Деталі Senior: Хоча `ip unnumbered` економить транзитні IP, кожен хоп у `traceroute` показує однаковий IP Loopback0, приховуючи, який саме spine-кабель або лінійна карта втрачає пакети чи накопичує CRC-помилки.'
        },
        {
          q: 'Навіщо перевіряти underlay P2P-лінки з jumbo MTU (`9216`) під час тестування Loopback ще до побудови будь-якого overlay?',
          a: 'B1-B2: Майбутні інкапсуляції overlay на кшталт VXLAN додають понад 50 байтів зовнішніх заголовків, тому фізичний underlay має пропускати кадри >1500 байтів без фрагментації. Деталі Senior: Виконання `ping <remote-lo0> source <local-lo0> df-bit packet-size 9000` на етапі underlay миттєво виявляє порти зі стандартним `mtu 1500` до того, як інкапсуляція перетворить це на загадкове зависання застосунків.'
        }
      ]
    },
    {
      title: 'Adresacja Loopback i Point-to-Point /30 vs /31 w Underlay (gotowość pod VXLAN/EVPN)',
      designBrief:
        'Zaprojektuj deterministyczny schemat adresacji Loopback0 (/32) i point-to-point /31 (RFC 3021) vs /30 w NX-OS, aby zapewnić czystą osiągalność bazowego underlayu przed kolejnymi modułami VXLAN/EVPN.',
      overview:
        'Każdy odporny underlay Layer 3 Spine-Leaf zaczyna się od zdyscyplinowanego planu adresacji oddzielającego **Loopbacki tożsamości węzłów (`/32`)** od **łączy tranzytowych point-to-point (`/31` lub `/30`)**. Przypisanie Router-ID dla OSPF/BGP oraz przyszłych punktów końcowych overlay ściśle do **Loopback0** (`/32`) wraz ze standaryzacją łączy na **`/31` (`RFC 3021`)** zmniejsza o połowę marnotrawstwo adresów, eliminuje wektory broadcast na łączach P2P i buduje gotowość underlayu przed przyszłymi modułami **VXLAN/EVPN**.',
      keyConcepts: [
        {
          term: 'Stabilność Loopback0 (/32) i gotowość Underlayu',
          detail:
            'Adresy IP interfejsów fizycznych znikają przy każdym błędzie transceivera lub światłowodu. Przydzielenie dedykowanego `interface loopback0` (`/32`) z ciągłego bloku sumaryzacji (np. `10.255.255.0/24`) zapewnia zawsze aktywny Router-ID, kotwicę zarządzania/iBGP oraz przyszły cel transportowy VTEP osiągalny przez dowolną działającą ścieżkę ECMP.'
        },
        {
          term: 'Adresacja Point-to-Point /31 (RFC 3021) vs /30',
          detail:
            'Tradycyjna podsieć `/30` przydziela 4 adresy IP na każde łącze P2P (sieć, 2 hosty, broadcast), marnując 50% adresacji na setkach kabli Spine-Leaf. **RFC 3021 `/31`** wykorzystuje oba adresy (`x.y.z.0` i `x.y.z.1`) jako poprawne końcówki łącza point-to-point bez adresu broadcast — podwajając gęstość łączy na blok `/24`.'
        },
        {
          term: 'ip unnumbered Loopback0 vs przejrzystość jawnych /31',
          detail:
            'NX-OS obsługuje `ip unnumbered loopback0` na łączach P2P underlay (pożyczając IP z Loopback0 dla pełnej oszczędności podsieci tranzytowych), co dobrze współpracuje z OSPF `point-to-point` lub BGP unnumbered. Mimo to jawna adresacja `/31` jest szeroko preferowana w przedsiębiorstwach dla jednoznacznej identyfikacji skoków w `traceroute`, odpytywania SNMP oraz izolowania awarii łączy.'
        }
      ],
      architectureDetails: [
        {
          title: 'Deterministyczne kodowanie Pod/Spine/Leaf w adresach IP',
          detail:
            'Koduj topologię bezpośrednio w oktetach IP: np. `10.255.255.1–10` dla Loopback0 Spine, `10.255.255.11–99` dla Loopback0 Leaf oraz `10.255.<spine-id>.<leaf-pair>/31` dla uplinków P2P. Sumaryzowalne bloki upraszczają filtry `prefix-list` (`10.255.255.0/24 eq 32`) i zapobiegają kolizjom z serwerowymi VLAN-ami (`10.100.x.x`).'
        },
        {
          title: 'Granica zakresu: wyłącznie gotowość Underlayu',
          detail:
            'Na tym etapie Layer 3 underlay osiągalność Loopback0 weryfikuje się wyłącznie przez unicast IPv4 OSPF lub eBGP/iBGP (`ping <remote-lo0> source loopback0`). Dedykowane interfejsy VXLAN NVE, Anycast VTEP Loopback (`Loopback1`) oraz MP-BGP EVPN L2VPN powstają bezpośrednio na tym fundamencie `/32` w późniejszych modułach fabricu.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: nigdy nie prowadź łącza `/31` P2P przez pośredni przełącznik L2 lub współdzielony rozgłoszeniowy VLAN — `/31` (`RFC 3021`) zakłada dokładnie dwa punkty końcowe na połączeniu point-to-point (`no switchport`). Zweryfikuj także obsługę masek `/31` w narzędziach monitoringu, zaporach i starszych urządzeniach przed użyciem `/31` poza rdzeniem Spine-Leaf.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: utwórz `checkpoint pre-addr-chg` i sprawdź brak nakładających się podsieci w `show ip route` przed przenumerowaniem łączy P2P z `/30` na `/31`. Jeśli starsze urządzenie brzegowe odrzuci przypisanie `.0` lub `.1` w `/31`, przywróć to konkretne łącze graniczne do `/30` (`rollback running-config checkpoint pre-addr-chg`), pozostawiając `/31` wewnątrz fabricu Nexus.'
        }
      ],
      cliTitles: [
        'Adresacja Loopback0 i RFC 3021 /31 dla Spine-Leaf Underlay (Simulated evidence)',
        'Weryfikacja podsieci /31, osiągalności Loopback0 i higieny tablicy routingu (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip interface brief` pokazuje `Lo0` (`10.255.255.11/32`), `Eth1/49` (`10.255.1.0/31`) oraz `Eth1/50` (`10.255.2.0/31`) w stanie `up/up`, a `ping 10.255.255.12 source 10.255.255.11 count 5` przechodzi przez ścieżki ECMP Spine z 5/5 odpowiedziami ICMP.',
      comparisonTable: {
        title: 'Opcje adresacji P2P Underlay Spine-Leaf (/30 vs /31 vs Unnumbered)',
        headers: ['Kryterium', 'Podsieć /30 (4 IP)', '/31 RFC 3021 (2 IP)', 'ip unnumbered Loopback0'],
        rows: [
          ['Użyteczne IP na łącze', '2 z 4 (50% straty)', '2 z 2 (100% wydajności)', '0 zużytych IP tranzytowych'],
          ['Czytelność skoków traceroute', 'Jawny IP na każdym interfejsie', 'Jawny IP na każdym interfejsie', 'Wszystkie skoki zgłaszają IP Loopback0 (trudniejsza identyfikacja)'],
          ['Zgodność ze starszym sprzętem', 'Uniwersalna na wszystkich urządzeniach', 'Wspierane w NX-OS/IOS/EOS/Junos; sprawdź stare zapory', 'Wymaga OSPF P2P lub BGP unnumbered'],
          ['Zalecana rola w DC', 'Zewnętrzne styki WAN / starsze zapory', 'Standard dla wewnętrznego P2P underlay Spine-Leaf', 'Ogromne fabryki Clos optymalizujące pulę IP']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Zapora ogniowa lub starsze urządzenie odrzuca adres IP `.0` albo `.1` na łączu tranzytowym `/31`',
          causes: [
            'Zewnętrzne urządzenie lub starszy stos zarządzający nie implementuje przydziału hostów RFC 3021 `/31`.',
            'Łącze przechodzi przez przełączany SVI L2 VLAN zamiast prawdziwego interfejsu `no switchport` P2P.'
          ],
          resolution: [
            'Zarezerwuj adresację `/31` dla łączy P2P `no switchport` między nowoczesnymi routerami i przełącznikami Nexus.',
            'Stosuj podsieci `/30` (`255.255.255.252`) wyłącznie na zewnętrznych stykach ze starszymi urządzeniami lub wielodostępowymi SVI.'
          ]
        },
        {
          symptom: 'Ping między Loopback0 działa, ale zawodzi podczas testu jumbo MTU lub bez jawnego źródła dla gotowości underlayu',
          causes: [
            'Operator uruchomił `ping 10.255.255.12` bez `source 10.255.255.11`, przez co użyto adresu wyjściowego `/31` zamiast Loopback0.',
            'MTU łącza tranzytowego pozostało na `1500` zamiast `9216`, blokując testy jumbo (`df-bit packet-size 9000`).'
          ],
          resolution: [
            'Zawsze weryfikuj osiągalność Loopback-do-Loopback jawnie przez `ping <remote-lo0> source <local-lo0> df-bit packet-size 9000`.',
            'Ujednolić `mtu 9216` na wszystkich trasowanych uplinkach spine i leaf przed wdrożeniem overlay.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: podsieci /31 wg RFC 3021 i test gotowości Loopback0 Underlay',
        objectives: [
          'Przydzielić ciągły blok Loopback0 `/32` oraz łącza `/31` P2P na przełącznikach Nexus',
          'Zweryfikować dwukierunkową gotowość underlayu z ramkami jumbo między Loopback0'
        ],
        steps: [
          'Przydziel `10.255.255.0/24` dla identyfikatorów Loopback0 `/32` oraz wycinki `/31` z `10.255.1.0/24` i `10.255.2.0/24` dla uplinków Spine-1 i Spine-2.',
          'Skonfiguruj `Loopback0` i `Ethernet1/49–50` (`no switchport`, `mtu 9216`) i rozgłoś Loopback0 `/32` przez OSPF lub eBGP.',
          'Wykonaj `ping 10.255.255.12 source 10.255.255.11 df-bit packet-size 9000` i potwierdź 100% skuteczności jako bramkę gotowości underlayu.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego underlaye Spine-Leaf w centrach danych standaryzują wewnętrzne łącza P2P na `/31` zamiast `/30`?',
          a: 'B1-B2: `/31` (`RFC 3021`) zużywa tylko dwa adresy IP na łącze point-to-point zamiast czterech, podwajając liczbę łączy w bloku `/24`. Szczegóły Senior: Ponieważ łącze Ethernet `no switchport` nie ma domeny rozgłoszeniowej wymagającej adresu sieci ani broadcastu, `/31` przypisuje `.0` i `.1` bezpośrednio dwóm routerom — mieszcząc 128 łączy P2P w `/24` zamiast 64.'
        },
        {
          q: 'Dlaczego płaszczyzny sterowania overlay i przyszłe VTEP-y VXLAN muszą kotwiczyć się na `Loopback0` (`/32`), a nie na adresie fizycznego uplinku?',
          a: 'B1-B2: Adresy interfejsów fizycznych znikają przy awarii jednego kabla, podczas gdy Loopback0 pozostaje aktywny tak długo, jak działa choćby jedna ścieżka spine. Szczegóły Senior: Loopback0 jest interfejsem wirtualnym oddzielonym od optyki. Rozgłaszanie `/32` Loopback0 przez ECMP pozwala sesjom BGP i przyszłym tunelom VTEP płynnie omijać uszkodzone uplinki bez zrywania punktów końcowych.'
        },
        {
          q: 'Dlaczego wielu operatorów nadal woli jawną adresację `/31` zamiast `ip unnumbered loopback0` w korporacyjnych sieciach Spine-Leaf?',
          a: 'B1-B2: Jawne adresy `/31` czynią `traceroute`, monitoring SNMP i diagnostykę poszczególnych łączy znacznie czytelniejszymi. Szczegóły Senior: Choć `ip unnumbered` oszczędza adresy tranzytowe, każdy przeskok w `traceroute` zwraca ten sam adres IP Loopback0, ukrywając, który konkretnie kabel spine lub karta liniowa gubi pakiety czy zbiera błędy CRC.'
        },
        {
          q: 'Dlaczego łącza P2P underlayu trzeba zweryfikować pod kątem jumbo MTU (`9216`) podczas testu Loopback przed zbudowaniem jakiegokolwiek overlayu?',
          a: 'B1-B2: Przyszłe enkapsulacje overlay takie jak VXLAN dodają ponad 50 bajtów zewnętrznych nagłówków, więc fizyczny underlay musi przenosić ramki >1500 bajtów bez fragmentacji. Szczegóły Senior: Test `ping <remote-lo0> source <local-lo0> df-bit packet-size 9000` na etapie underlayu natychmiast wyłapuje porty pozostawione na `mtu 1500`, zanim enkapsulacja zmieni to w trudne do zdiagnozowania zacięcia aplikacji.'
        }
      ]
    }
  );

  // =========================================================================
  // 12. nx5d2a-l3-tshoot-underlay
  // =========================================================================
  regTopic(
    'cisco',
    'nx5d2a-l3-tshoot-underlay',
    {
      title: 'Пошук несправностей Layer 3 і валідація Underlay: RIB vs FIB vs Hardware Adjacency та E2E-шлях',
      designBrief:
        'Виконуйте структуровану 5-етапну методологію тріажу Layer 3 у NX-OS, що поєднує стан протоколів керування, URIB, UFIB, апаратне програмування суміжності/ARP в ASIC та наскрізну перевірку CoPP і MTU.',
      overview:
        'Наявність маршруту в `show ip route` ще **не** доводить, що комутатор Nexus пересилатиме пакети в апаратному забезпеченні. Ефективний старший тріаж Layer 3 у **Cisco NX-OS** послідовно ізолює збої на пʼяти етапах конвеєра: **(1) Протокол площини керування** (стан сусідів OSPF/BGP), **(2) URIB** (`show ip route`), **(3) UFIB** (`show forwarding ipv4 route`), **(4) Апаратна суміжність і ARP** (`show forwarding adjacency`, `show ip arp`, таблиці Cloud Scale ASIC) та **(5) Наскрізний datapath і CoPP** (`ping df-bit`, `traceroute`, `show policy-map interface control-plane`).',
      keyConcepts: [
        {
          term: 'Етапи 1–2: Площина керування проти виграшного шляху URIB',
          detail:
            'Префікс, отриманий у `show bgp ipv4 unicast` чи `show ip ospf database`, може не потрапити в URIB (`show ip route vrf <name>`) через недосяжний BGP next-hop (`inaccessible`), вищу Administrative Distance (`AD`) або фільтр `route-map`. Не переходьте до перевірок заліза, доки не переконаєтеся, що префікс позначений `*best` у URIB цільового VRF.'
        },
        {
          term: 'Етапи 3–4: Синхронізація UFIB і апаратної суміжності',
          detail:
            'UFIB (`show forwarding ipv4 route`) транслює шляхи URIB у покажчики next-hop ASIC. Якщо `show forwarding ipv4 route` показує `Drop`, `Null` або пропускає ногу ECMP, наявну в URIB, перевірте `show forwarding adjacency` і `show ip arp` — незавершений ARP (`incomplete`) чи вичерпання TCAM/LPM (`show hardware capacity forwarding`) тихо відкидають трафік.'
        },
        {
          term: 'Етап 5: MTU, асиметричний зворотний шлях і тріаж CoPP',
          detail:
            'Навіть коли прямі записи URIB/UFIB/ASIC бездоганні, наскрізний трафік падає, якщо віддалений вузол не має зворотного маршруту, проміжний лінк дропає jumbo-кадри `DF=1` (`ping ... df-bit packet-size 9000`) або **CoPP** обмежує пакети ARP/BFD/OSPF (`show policy-map interface control-plane`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Інспекція внутрішнього апаратного пересилання',
          detail:
            'На платформах Nexus 9000 Cloud Scale команди `show hardware internal forwarding l3 routes` і `show consistency-checker forwarding ipv4` виявляють рідкісну розсинхронізацію між програмним UFIB і памʼяттю ASIC, коли UFIB показує коректний маршрут, відсутній у залізі.'
        },
        {
          title: 'VRF-усвідомлені зонди з привʼязкою джерела',
          detail:
            'Завжди запускайте `ping <dst> vrf <vrf> source <src-lo0> packet-size <size> df-bit` і `traceroute` симетрично з *обох* кінців. Звичайний `ping <dst>` використовує IP вихідного `/31` порту та `64`-байтний MTU у `default` VRF — приховуючи прогалини маршрутів `/32` Loopback і чорні діри MTU.'
        },
        {
          title: 'Передумова та попередження про ризик',
          detail:
            'Precondition & Risk: ніколи не запускайте агресивні `clear ip route *` або `clear bgp *` на робочих spine/leaf, щоб «вилікувати» підозру на розсинхронізацію RIB/FIB — це спричинить загальнофабричний збій пересилання. Завжди починайте діагностику з read-only команд `show` та `consistency-checker` і не вмикайте нелімітований `debug` на CPU без `debug-filter`.'
        },
        {
          title: 'Детермінована стратегія відкату',
          detail:
            'Rollback: зніміть `show tech-support routing` / `checkpoint pre-tshoot-fix` перед внесенням будь-яких виправлень route-map, MTU або статичних маршрутів. Якщо виведення одного лінка (`ip ospf shutdown` або `neighbor <ip> shutdown`) виявляє пошкодження апаратної суміжності саме на цьому аплінку, залиште його ізольованим на вцілілих шляхах ECMP до планового обслуговування або відкотіть зміни (`rollback running-config checkpoint pre-tshoot-fix`).'
        }
      ],
      cliTitles: [
        '5-етапна перевірка конвеєра Underlay RIB -> FIB -> Adjacency -> Hardware (Simulated evidence)',
        'Етап 5: валідація MTU, втрат CoPP та Consistency Checker (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route` і `show forwarding ipv4 route` показують однакові next-hop (`10.255.1.1`, `10.255.2.1`), `show forwarding adjacency` містить коректні вказівники MAC/інтерфейсу, `show hardware capacity forwarding` підтверджує запас LPM/ECMP, `ping ... df-bit packet-size 9000` дає 5/5 відповідей, а `show consistency-checker forwarding ipv4` звітує `PASSED`.',
      troubleshooting: [
        {
          symptom: 'Префікс присутній у `show ip route` (URIB), але транзитний трафік тихо зникає на комутаторі Nexus leaf',
          causes: [
            'UFIB або апаратна таблиця ASIC не змогла встановити маршрут через переповнення LPM/Host таблиць або застарілу суміжність (`show hardware capacity forwarding`).',
            'ARP-запис для next-hop застряг у стані `INCOMPLETE` в `show ip arp`, залишаючи `show forwarding adjacency` невизначеним.'
          ],
          resolution: [
            'Порівняйте `show ip route <prefix> detail` із `show forwarding ipv4 route <prefix> detail` та виконайте `show consistency-checker forwarding ipv4`.',
            'Переконайтеся, що `show ip arp <next-hop>` містить чинний MAC на вихідному інтерфейсі, та перевірте `show hardware capacity forwarding` на наявність вільних ресурсів ASIC.'
          ]
        },
        {
          symptom: 'Короткі ICMP-пінги (`64 байти`) між Loopback проходять, а великі потоки застосунків/overlay зависають',
          causes: [
            'Один із лінків Spine-Leaf у групі ECMP має стандартний `mtu 1500` замість `9216`, тихо відкидаючи jumbo-пакети `DF=1`, що потрапляють саме на цю ногу.',
            'Механізм Path MTU Discovery (`ICMP Type 3 Code 4`) заблокований ACL на інтерфейсі або лімітером CoPP.'
          ],
          resolution: [
            'Запустіть `ping <remote-lo0> source <local-lo0> packet-size 9000 df-bit` по кожній P2P-адресі окремо, щоб виявити порт із `1500` байтами.',
            'Уніфікуйте `mtu 9216` на всіх маршрутизованих інтерфейсах spine/leaf (`show interface | include Ethernet|MTU`) і дозвольте ICMP Frag-Needed.'
          ]
        }
      ],
      labExercise: {
        title: 'Лабораторна: наскрізна ізоляція несправностей Layer 3 Underlay від RIB до ASIC',
        objectives: [
          'Зіставити один префікс `/32` у BGP/OSPF, URIB, UFIB, ARP/Adjacency та перевірках консистентності заліза',
          'Діагностувати приховану невідповідність MTU на одній нозі всередині групи ECMP Spine-Leaf'
        ],
        steps: [
          'Простежте `10.255.255.12/32` через `show ip route`, `show forwarding ipv4 route` і `show forwarding adjacency`, зафіксувавши базові покажчики.',
          'Зімітуйте приховану розбіжність MTU (`mtu 1500` на `Ethernet1/50`) та спостерігайте, чому `64`-байтний `ping` проходить, а `packet-size 9000 df-bit` падає вибірково на одному хеші ECMP.',
          'Перевірте `show policy-map interface control-plane` і `show consistency-checker forwarding ipv4`, щоб підтвердити чистий стан CoPP та апаратних таблиць після виправлення.'
        ]
      },
      interviewQA: [
        {
          q: 'Чому перевірки лише `show ip route` недостатньо, щоб довести, що комутатор Nexus 9000 пересилатиме пакети до мети?',
          a: 'B1-B2: `show ip route` показує лише програмну таблицю площини керування (URIB); фактично пакети пересилаються за апаратним FIB та таблицями суміжності ASIC. Деталі Senior: Якщо UFIB не зміг розгорнути рекурсивний маршрут, ARP для next-hop завис у `incomplete` або таблиці LPM/ECMP в ASIC заповнені чи розсинхронізовані, Nexus відкидатиме пакети в залізі, навіть коли `show ip route` виглядає ідеально.'
        },
        {
          q: 'Чому малі тести `ping` часто проходять у фабриці Spine-Leaf, тоді як продуктивний TCP-трафік і передача баз даних зависають?',
          a: 'B1-B2: Стандартний `64`-байтний ping уміщується в `1500`-байтний MTU й може потрапити на справний шлях ECMP, маскуючи втрату jumbo-кадрів на одному хибно налаштованому лінку. Деталі Senior: Якщо один із чотирьох аплінків ECMP залишився на `mtu 1500` замість `9216`, базовий ICMP минає його непомітно, тоді як jumbo-кадри `DF=1` на цій нозі тихо зникають — це миттєво виявляє `ping ... packet-size 9000 df-bit`.'
        },
        {
          q: 'Яка команда перевіряє, чи програмний стан RIB/FIB у Nexus справді відповідає апаратним таблицям ASIC Cloud Scale?',
          a: 'B1-B2: NX-OS має вбудовані команди `show consistency-checker` (`show consistency-checker forwarding ipv4`) поряд із `show forwarding ipv4 route`. Деталі Senior: `show consistency-checker forwarding ipv4` (та `l3-interface`) звіряє записи програмного UFIB безпосередньо з апаратним програмуванням ASIC, виявляючи приховані розбіжності без переривання робочого трафіку.'
        },
        {
          q: 'Чому під час перевірки готовності underlay завжди потрібно вказувати `vrf` і `source loopback0` у `ping` та `traceroute`?',
          a: 'B1-B2: Пропуск `vrf` тестує таблицю `default` замість клієнтського VRF, а пропуск `source loopback0` використовує IP фізичного порту замість тестування маршрутизації `/32` Loopback. Деталі Senior: Використання вихідного `/31` IP перевіряє лише досяжність транзитного лінка, але не доводить, що віддалений вузол має коректний `/32` маршрут до вашого Loopback0 і симетричний зворотний шлях.'
        }
      ]
    },
    {
      title: 'Diagnostyka Layer 3 i walidacja Underlayu: RIB vs FIB vs Hardware Adjacency i ścieżka E2E',
      designBrief:
        'Przeprowadzaj ustrukturyzowany 5-etapowy triaż Layer 3 w NX-OS łączący stan protokołów sterowania, URIB, UFIB, programowanie przyległości/ARP w ASIC oraz końcową weryfikację CoPP i MTU.',
      overview:
        'Obecność trasy w `show ip route` **nie** dowodzi jeszcze, że przełącznik Nexus przekaże pakiety sprzętowo. Skuteczna zaawansowana diagnostyka Layer 3 w **Cisco NX-OS** izoluje usterki systematycznie na pięciu etapach potoku: **(1) Protokół płaszczyzny sterowania** (stan sąsiadów OSPF/BGP), **(2) URIB** (`show ip route`), **(3) UFIB** (`show forwarding ipv4 route`), **(4) Sprzętowa przyległość i ARP** (`show forwarding adjacency`, `show ip arp`, tablice Cloud Scale ASIC) oraz **(5) Ścieżka E2E i CoPP** (`ping df-bit`, `traceroute`, `show policy-map interface control-plane`).',
      keyConcepts: [
        {
          term: 'Etapy 1–2: Płaszczyzna sterowania vs zwycięska trasa URIB',
          detail:
            'Prefiks odebrany w `show bgp ipv4 unicast` lub `show ip ospf database` może nie trafić do URIB (`show ip route vrf <name>`) z powodu nieosiągalnego BGP next-hop (`inaccessible`), wyższej Administrative Distance (`AD`) lub odrzucenia przez `route-map`. Nie przechodź do sprawdzania sprzętu przed potwierdzeniem oznaczenia `*best` w URIB docelowego VRF.'
        },
        {
          term: 'Etapy 3–4: Synchronizacja UFIB i przyległości sprzętowej',
          detail:
            'UFIB (`show forwarding ipv4 route`) przekłada ścieżki URIB na wskaźniki next-hop w ASIC. Jeśli `show forwarding ipv4 route` wskazuje `Drop`, `Null` lub gubi ścieżkę ECMP widoczną w URIB, sprawdź `show forwarding adjacency` i `show ip arp` — niekompletne ARP (`incomplete`) lub wyczerpanie TCAM/LPM (`show hardware capacity forwarding`) po cichu odrzucają ruch.'
        },
        {
          term: 'Etap 5: MTU, asymetria ścieżki powrotnej i triaż CoPP',
          detail:
            'Nawet gdy wpisy URIB/UFIB/ASIC są idealne, ruch końcowy zawodzi, jeśli zdalny węzeł nie ma trasy powrotnej, pośrednie łącze gubi ramki jumbo `DF=1` (`ping ... df-bit packet-size 9000`) lub **CoPP** limituje pakiety ARP/BFD/OSPF (`show policy-map interface control-plane`).'
        }
      ],
      architectureDetails: [
        {
          title: 'Inspekcja wewnętrznego przekazywania sprzętowego',
          detail:
            'Na platformach Nexus 9000 Cloud Scale polecenia `show hardware internal forwarding l3 routes` oraz `show consistency-checker forwarding ipv4` ujawniają rzadkie rozsynchronizowanie między programowym UFIB a pamięcią ASIC, gdy UFIB pokazuje poprawną trasę pominiętą w sprzęcie.'
        },
        {
          title: 'Sondy świadome VRF z przypiętym adresem źródłowym',
          detail:
            'Zawsze uruchamiaj `ping <dst> vrf <vrf> source <src-lo0> packet-size <size> df-bit` oraz `traceroute` symetrycznie z *obu* końców. Zwykły `ping <dst>` używa wyjściowego IP `/31` i MTU `64` bajty w `default` VRF — maskując braki tras `/32` Loopback oraz czarne dziury MTU.'
        },
        {
          title: 'Warunek wstępny i ostrzeżenie o ryzyku',
          detail:
            'Precondition & Risk: nigdy nie wykonuj inwazyjnych `clear ip route *` ani `clear bgp *` na produkcyjnych spine/leafach w celu „naprawy” podejrzewanej niespójności RIB/FIB — wywoła to przerwę przekazywania w całym fabricu. Zawsze zaczynaj od poleceń tylko do odczytu (`show`, `consistency-checker`) i unikaj nieograniczonego `debug` na CPU bez `debug-filter`.'
        },
        {
          title: 'Deterministyczna strategia wycofania',
          detail:
            'Rollback: zapisz `show tech-support routing` / `checkpoint pre-tshoot-fix` przed wdrożeniem jakichkolwiek zmian route-map, MTU czy tras statycznych. Jeśli odciążenie jednego łącza (`ip ospf shutdown` lub `neighbor <ip> shutdown`) wykaże uszkodzenie przyległości sprzętowej na tym uplinku, utrzymaj go odizolowanym na pozostałych ścieżkach ECMP do okna serwisowego lub wycofaj zmianę (`rollback running-config checkpoint pre-tshoot-fix`).'
        }
      ],
      cliTitles: [
        '5-etapowy przegląd potoku Underlay RIB -> FIB -> Adjacency -> Hardware (Simulated evidence)',
        'Etap 5: walidacja MTU, odrzuceń CoPP i Consistency Checker (Simulated evidence)'
      ],
      expected:
        'Simulated evidence (Device tested: 0): `show ip route` i `show forwarding ipv4 route` wykazują identyczne next-hopy (`10.255.1.1`, `10.255.2.1`), `show forwarding adjacency` wskazuje poprawne wskaźniki MAC/interfejsu, `show hardware capacity forwarding` potwierdza zapas LPM/ECMP, `ping ... df-bit packet-size 9000` daje 5/5 odpowiedzi, a `show consistency-checker forwarding ipv4` zwraca `PASSED`.',
      troubleshooting: [
        {
          symptom: 'Prefiks istnieje w `show ip route` (URIB), ale ruch tranzytowy znika po cichu na przełączniku Nexus leaf',
          causes: [
            'UFIB lub sprzętowa tablica ASIC nie zainstalowała trasy z powodu wyczerpania LPM/Host lub nieaktualnej przyległości (`show hardware capacity forwarding`).',
            'Wpis ARP dla next-hop utknął w stanie `INCOMPLETE` w `show ip arp`, pozostawiając `show forwarding adjacency` nierozwiązanym.'
          ],
          resolution: [
            'Porównaj `show ip route <prefix> detail` z `show forwarding ipv4 route <prefix> detail` i uruchom `show consistency-checker forwarding ipv4`.',
            'Sprawdź, czy `show ip arp <next-hop>` rozwiązuje poprawny MAC na interfejsie wyjściowym i zweryfikuj wolne zasoby w `show hardware capacity forwarding`.'
          ]
        },
        {
          symptom: 'Małe pingi ICMP (`64 bajty`) między Loopbackami przechodzą, a duże strumienie aplikacji/overlay zawieszają się',
          causes: [
            'Jedno łącze Spine-Leaf w wiązce ECMP ma domyślne `mtu 1500` zamiast `9216`, po cichu odrzucając pakiety jumbo `DF=1` trafiające na tę ścieżkę.',
            'Mechanizm Path MTU Discovery (`ICMP Type 3 Code 4`) jest blokowany przez ACL na interfejsie lub limiter CoPP.'
          ],
          resolution: [
            'Uruchom `ping <remote-lo0> source <local-lo0> packet-size 9000 df-bit` na każdym adresie P2P osobno, aby zlokalizować port z `1500` bajtami.',
            'Ujednolić `mtu 9216` na wszystkich trasowanych interfejsach spine/leaf (`show interface | include Ethernet|MTU`) i zezwól na ICMP Frag-Needed.'
          ]
        }
      ],
      labExercise: {
        title: 'Laboratorium: kompleksowa izolacja usterek Layer 3 Underlay od RIB do ASIC',
        objectives: [
          'Skorelować pojedynczy prefiks `/32` w BGP/OSPF, URIB, UFIB, ARP/Adjacency i testach spójności sprzętu',
          'Zdiagnozować ukrytą niezgodność MTU na pojedynczej ścieżce wewnątrz wiązki ECMP Spine-Leaf'
        ],
        steps: [
          'Prześledź `10.255.255.12/32` przez `show ip route`, `show forwarding ipv4 route` i `show forwarding adjacency`, zapisując bazowe wskaźniki.',
          'Zasymuluj ukrytą rozbieżność MTU (`mtu 1500` na `Ethernet1/50`) i zaobserwuj, dlaczego `64`-bajtowy `ping` działa, a `packet-size 9000 df-bit` zawodzi wybiórczo dla jednego hasha ECMP.',
          'Sprawdź `show policy-map interface control-plane` oraz `show consistency-checker forwarding ipv4`, aby potwierdzić czysty stan CoPP i tablic sprzętowych po naprawie.'
        ]
      },
      interviewQA: [
        {
          q: 'Dlaczego sprawdzenie samego `show ip route` nie wystarcza do potwierdzenia, że przełącznik Nexus 9000 przekaże pakiety do celu?',
          a: 'B1-B2: `show ip route` pokazuje wyłącznie programową tablicę płaszczyzny sterowania (URIB); pakiety są faktycznie przekazywane przez sprzętowy FIB i tablice przyległości ASIC. Szczegóły Senior: Jeśli UFIB nie spłaszczył trasy rekurencyjnej, ARP dla next-hop utknęło w `incomplete` lub tablice LPM/ECMP w ASIC są przepełnione bądź rozsynchronizowane, Nexus odrzuci pakiety sprzętowo mimo poprawnego widoku `show ip route`.'
        },
        {
          q: 'Dlaczego małe testy `ping` często przechodzą w fabricu Spine-Leaf, podczas gdy produkcyjne transfery TCP i baz danych zacinają się?',
          a: 'B1-B2: Domyślny `64`-bajtowy ping mieści się w MTU `1500` i może trafić na zdrową ścieżkę ECMP, ukrywając gubienie ramek jumbo na jednym błędnie skonfigurowanym łączu. Szczegóły Senior: Gdy jeden z czterech uplinków ECMP pozostał na `mtu 1500` zamiast `9216`, mały ICMP omija problem, natomiast ramki jumbo `DF=1` na tym łączu znikają po cichu — wykrywa to natychmiast `ping ... packet-size 9000 df-bit`.'
        },
        {
          q: 'Które polecenie weryfikuje, czy programowy stan RIB/FIB w Nexus faktycznie odpowiada sprzętowym tablicom ASIC Cloud Scale?',
          a: 'B1-B2: NX-OS udostępnia wbudowane polecenia `show consistency-checker` (`show consistency-checker forwarding ipv4`) obok `show forwarding ipv4 route`. Szczegóły Senior: `show consistency-checker forwarding ipv4` (oraz `l3-interface`) porównuje wpisy programowego UFIB bezpośrednio ze sprzętowym programowaniem ASIC, wykrywając ciche rozbieżności bez przerywania ruchu.'
        },
        {
          q: 'Dlaczego podczas walidacji gotowości underlayu zawsze należy podawać `vrf` oraz `source loopback0` w poleceniach `ping` i `traceroute`?',
          a: 'B1-B2: Pominięcie `vrf` testuje tablicę `default` zamiast VRF dzierżawcy, a brak `source loopback0` używa IP portu fizycznego zamiast weryfikacji routingu `/32` Loopback. Szczegóły Senior: Użycie wyjściowego IP `/31` sprawdza jedynie osiągalność łącza tranzytowego — nie dowodzi, że zdalny węzeł posiada poprawną trasę `/32` do Twojego Loopback0 oraz symetryczną ścieżkę powrotną.'
        }
      ]
    }
  );
})();
