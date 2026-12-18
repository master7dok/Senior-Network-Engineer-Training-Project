// Localized Batch 3 additions for Extreme Networks Switch Engine (EXOS) & Fabric Engine (VOSS/SPBM) (+20 Topics: 25 -> 45)
// in Ukrainian (uk) and Polish (pl).
// CLI commands, EXOS/VOSS stanzas, .pol scripts, protocol names, and industry acronyms remain strictly in English.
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

  ensureVendor('uk', 'extreme');
  ensureVendor('pl', 'extreme');

  const regCat = (id, ukCat, plCat) => {
    ensureVendor('uk', 'extreme').categories[id] = ukCat;
    ensureVendor('pl', 'extreme').categories[id] = plCat;
  };

  const regSub = (id, ukSub, plSub) => {
    ensureVendor('uk', 'extreme').subcategories[id] = ukSub;
    ensureVendor('pl', 'extreme').subcategories[id] = plSub;
  };

  const regTopic = (id, ukTopic, plTopic) => {
    ensureVendor('uk', 'extreme').topics[id] = ukTopic;
    ensureVendor('pl', 'extreme').topics[id] = plTopic;
  };

  // =========================================================================
  // CATEGORY (1)
  // =========================================================================
  regCat(
    'extreme-cross-vendor-campus',
    {
      name: 'Мультивендорна кампусна архітектура і компроміси',
      summary: 'Порівняння рівня Principal між Extreme Fabric Connect (SPB), Cisco SD-Access, HPE Aruba CX Dynamic Segmentation, EVPN-VXLAN, радіусом ураження та 5-річним TCO.'
    },
    {
      name: 'Międzywendorowa architektura kampusowa i kompromisy projektowe',
      summary: 'Porównanie poziomu Principal dla Extreme Fabric Connect (SPB), Cisco SD-Access, HPE Aruba CX Dynamic Segmentation, EVPN-VXLAN, promienia awarii i 5-letniego TCO.'
    }
  );

  // =========================================================================
  // SUBCATEGORIES (3)
  // =========================================================================
  regSub(
    'exos-system-stacking-recovery',
    {
      name: 'Життєвий цикл Switch Engine, стекування, маршрутизація та відновлення',
      summary: 'Розділи primary/secondary, оновлення XMOD/XOSS, SummitStack/Universal Stacking, OSPF/BGP, .pol ACL, відновлення Failsafe та діагностика петель ELRP.'
    },
    {
      name: 'Cykl życia Switch Engine, stackowanie, routing i odzyskiwanie',
      summary: 'Partycje primary/secondary, aktualizacje XMOD/XOSS, SummitStack/Universal Stacking, OSPF/BGP, listy ACL .pol, odzyskiwanie Failsafe i diagnostyka pętli ELRP.'
    }
  );

  regSub(
    'spb-redundancy-multicast-extend',
    {
      name: 'SMLT/vIST, SPBM Multicast, Fabric Attach/Extend і Day-2 експлуатація',
      summary: 'Відмовостійкість Virtual IST multi-chassis, SPBM multicast без PIM, Fabric Attach/Extend крізь WAN, міграції з класичного кампусу на фабрику та глибокий тріаж SPB.'
    },
    {
      name: 'SMLT/vIST, SPBM Multicast, Fabric Attach/Extend i operacje Day-2',
      summary: 'Odporność multi-chassis Virtual IST, SPBM multicast bez PIM, Fabric Attach/Extend przez WAN, migracje kampusu do fabryki i zaawansowana diagnostyka SPB.'
    }
  );

  regSub(
    'campus-fabric-architecture-comparison',
    {
      name: 'SD-Access проти Fabric Connect проти Aruba CX і EVPN-VXLAN',
      summary: 'Порівняння площин керування, накладних витрат інкапсуляції, доменів відмов, складності brownfield-міграцій, моделей ліцензування та операційного навантаження команди.'
    },
    {
      name: 'SD-Access vs Fabric Connect vs Aruba CX i EVPN-VXLAN',
      summary: 'Porównanie płaszczyzn sterowania, narzutu enkapsulacji, domen awarii, złożoności migracji brownfield, modeli licencyjnych oraz obciążenia operacyjnego zespołu.'
    }
  );

  // =========================================================================
  // TOPICS (20)
  // =========================================================================
  regTopic(
    'extreme-exos-vlans-mlag-lacp',
    {
      title: 'Об’єктна модель VLAN у Switch Engine, очищення Default Untagged, LACP Sharing і MLAG Peer-Check',
      designBrief: 'Опануйте модель «VLAN володіє портами» в EXOS, гігієну untagged у Default VLAN, агрегування LACP через master-port, спільний LACP System-ID у MLAG і виявлення split-brain через позасмугову alternate-ipaddress.',
      overview: 'Інженери після Cisco IOS чи Aruba AOS-CX часто спотикаються об дві фундаментальні особливості Switch Engine (EXOS): по-перше, **об’єкти VLAN володіють портами** (а не інтерфейси задають `switchport access/trunk`), і кожен порт зі старту є **untagged-членом VLAN `Default` (VID 1)**; по-друге, агрегація лінків (`enable sharing`) прив’язує **master logical port**, який замінює фізичні порти-члени в усіх подальших командах VLAN, STP і MLAG. Розуміння взаємодії цих правил із Switch Engine MLAG (`ISC` + `alternate-ipaddress` + `lacp-mac`) запобігає тихим blackhole, витоку VLAN 1 та розщепленню MLAG.',
      keyConcepts: [
        {
          term: 'Гігієна видалення портів з untagged VLAN `Default`',
          detail: 'Із заводу всі порти Switch Engine належать як untagged до `Default` (VLAN 1). Оскільки порт 802.1Q може бути untagged лише в **одному** VLAN, явно виконуйте `configure vlan Default delete ports <list>` перед призначенням користувацьких access-VLAN чи тегованих аплінків — це запобігає просоченню VLAN 1 по транках і відповідає CIS hardening.'
        },
        {
          term: 'Load Sharing (`enable sharing`) і прив’язка Master Port',
          detail: 'EXOS створює LAG командою `enable sharing <master-port> grouping <port-list> algorithm address-based L3_L4 lacp`. Після об’єднання `<master-port>` представляє весь LAG: ви додаєте до VLAN саме `<master-port>` (ніколи slave-порти: `configure vlan CORP add ports 1 tagged`) і підключаєте у MLAG саме `<master-port>` (`enable mlag port 1 peer PEER2 id 10`).'
        },
        {
          term: 'ISC (Inter-Switch Connection) і протокол Checkpoint',
          detail: 'Два MLAG-піри обмінюються станами MAC/FDB, таблицями IGMP snooping і записами ARP/ND через виділений LACP LAG із point-to-point ISC VLAN IP (`configure mlag peer <name> ipaddress <ip> vr VR-Default`). Ніколи не фільтруйте й не блокуйте STP на ISC VLAN, і розраховуйте смугу ISC під orphan-трафік та відмову аплінку одного шасі.'
        },
        {
          term: 'Позасмуговий `alternate-ipaddress` і синхронізація `lacp-mac`',
          detail: 'Налаштування `configure mlag peer <name> alternate-ipaddress <mgmt-ip> vr VR-Mgmt` дозволяє обом комутаторам відрізнити розрив оптики ISC від смерті сусіда — запобігаючи dual-primary split-brain. Однаковий `lacp-mac` (`configure mlag peer <name> lacp-mac auto` або явний віртуальний MAC) гарантує, що нижчестоячі комутатори бачать єдиний Partner System ID.'
        }
      ],
      architectureDetails: [
        'Хешування LACP і перекіс потоків: на транках і MLAG у Switch Engine вмикайте `algorithm address-based L3_L4` (або `custom` з IP + L4 TCP/UDP портами); застарілий `L2` (Src/Dst MAC) за замовчуванням жене весь маршрутизований шлюзовий трафік між фаєрволом і комутатором по одному фізичному кабелю.',
        'MLAG Reload-Delay і захист збіжності: після перезавантаження MLAG-піра його фізичні лінки підіймаються раніше, ніж синхронізується ISC checkpoint або зібраний ARP/routing. Увімкніть `configure mlag peer <name> reload-delay <seconds>` (чи `configure mlag convergence-control fast`) і контролюйте `show mlag peer` (`Checkpoint Status: Up`), щоб не створювати тимчасовий blackhole.',
        'Передумови та застереження щодо операційних ризиків: перед редагуванням активного MLAG ISC або `lacp-mac` перевірте збіг версій ОС, ідентичні теги VLAN на обох пірах і неперетинні цілі `mlag port id`. Зміна `lacp-mac` або видалення `sharing` на живому dual-homed аплінку миттєво скидає LACP та рве трафік.',
        'Детермінована процедура відкату: збережіть базовий знімок (`save configuration pre-mlag-edit.cfg`) до правок sharing чи MLAG. Якщо новий MLAG-порт застряг у `Down` або спричинив розбіжність LACP Partner, виконайте `disable mlag port <master-port>` і відкотіть конфіг VLAN/sharing на ізольованому пірі (`unconfigure vlan ...` / `disable sharing <master-port>`), повернувши одноногий форвардинг на вцілілому MLAG-пірі.'
      ],
      cliTitles: [
        'Чисте очищення Default, L3_L4 LACP Sharing та відмовостійка конфігурація MLAG',
        'Аудит володіння VLAN, стану LACP Partner та здоров’я MLAG Checkpoint'
      ],
      expected: 'Simulated evidence (offline lab model): `show vlan Default` підтверджує виключення портів `1-24,49-50`; `show sharing` показує master-порти `49` (`49,50`) та `1` (`1,2`) з активним `LACP` та хешем `L3_L4`; `show mlag peer CORE_B` звітує `Checkpoint Status: Up`, `Alternate Path: Up` і збіг `LACP MAC 02:04:96:00:10:01`; `show mlag ports` показує ID `101` у стані `Local: Active` та `Remote: Active`.',
      troubleshooting: [
        {
          symptom: 'Нижчестоячий комутатор доступу збирає LACP лише на одне плече MLAG-пари й тримає друге в `Standby` або `Down`',
          causes: [
            'Розбіжний `lacp-mac` на двох Switch Engine MLAG-пірах, через що сусід бачить два різні LACP Partner System ID.',
            'Незбіг `mlag port id` або забутий `enable sharing ... lacp` на одному з пірів.'
          ],
          resolution: [
            'Виконайте `show mlag peer` і `show lacp lag <port> detail` на обох комутаторах і порівняйте `Actor System ID` / `Partner System ID`.',
            'Задайте ідентичні `lacp-mac` (`02:04:96:...`) і `mlag port <p> peer <name> id <id>` на обох пірах, після чого перевірте об’єднання обох ніг у `show mlag ports`.'
          ]
        },
        {
          symptom: 'Додавання VLAN до учасника транку падає з помилкою `Port is part of load sharing; configure master port` або VLAN губиться на одному пірі MLAG',
          causes: [
            'Інженер звернувся до slave-порту `50` замість master-порту `49`, або додав новий VLAN на Peer A, забувши додати його на ISC (`49`) і даунлінк Peer B.',
            'Порт лишився untagged у `Default` (VID 1), спричинивши конфлікт native/untagged.'
          ],
          resolution: [
            'Дізнайтеся master-порт через `show sharing` і додавайте VLAN саме на master-порт (`49` і `1`) на ОБОХ пірах та на лінку ISC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Switch Engine відхиляє команду `configure vlan CORP add ports 50 tagged`, коли порти 49–50 об’єднано в LACP, і як це впливає на експлуатацію MLAG?',
          a: 'В EXOS/Switch Engine команда `enable sharing 49 grouping 49-50 ... lacp` призначає порт `49` як **master port**, що репрезентує весь логічний LAG. Усі прив’язки VLAN, STP та `enable mlag port` зобов’язані адресуватися до master-порту (`49`). Спроба змінити slave-порт (`50`) блокується для запобігання асиметричному членству у VLAN всередині одного LAG.',
          difficulty: 'Senior'
        },
        {
          q: 'Який саме збій виникає в MLAG-парі Switch Engine, якщо не вказано `alternate-ipaddress` і обривається транк ISC?',
          a: 'Без `alternate-ipaddress` (який зазвичай працює через `VR-Mgmt`) жоден комутатор не може з’ясувати, чи впав сусід, чи лише обірвався ISC-кабель. Обидва вважають одне одного мертвими, лишають порти MLAG активними, припиняють обмін FDB/ARP і провокують класичний dual-primary split-brain із MAC flapping та втратою зворотних потоків.',
          difficulty: 'Senior'
        },
        {
          q: 'Як `configure mlag peer <name> reload-delay` запобігає blackhole під час повернення збійного MLAG-піра Switch Engine після перезавантаження?',
          a: 'Під час завантаження фізичні Ethernet-порти підіймаються на секунди раніше, ніж MLAG checkpoint синхронізує таблиці FDB/ARP/IGMP та зійдуться протоколи маршрутизації. `reload-delay` утримує прив’язані до MLAG порти доступу/даунлінки операційно вимкненими до завершення синхронізації ISC та спливу таймера — утримуючи трафік на здоровому пірі, доки відновлений не буде готовий форвардити без втрат.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: налаштування Switch Engine LACP Sharing, очищення Default і перевірка MLAG ISC',
        objectives: [
          'Видалити невикористані порти з `Default` та підтвердити untagged-гігієну.',
          'Налаштувати ISC і даунлінк LACP sharing зі спільним `lacp-mac` та позасмуговою `alternate-ipaddress`.'
        ],
        steps: [
          'Приберіть порти `1-24,49-50` із `Default` (`configure vlan Default delete ports ...`) і переконайтеся через `show vlan Default`, що зайвих access/trunk портів не залишилося.',
          'Налаштуйте L3_L4 LACP sharing (`49-50` для ISC, `1-2` для даунлінку) та зв’яжіть MLAG-пірів через `ipaddress`, `alternate-ipaddress` та ідентичний `lacp-mac`.',
          'Зімітуйте втрату лінку ISC (зберігши `VR-Mgmt`) і спостерігайте захист від split-brain у `show mlag peer`.'
        ]
      }
    },
    {
      title: 'Model obiektowy VLAN w Switch Engine, czyszczenie Default Untagged, LACP Sharing i kontrola MLAG Peer',
      designBrief: 'Opanuj semantykę EXOS «VLAN posiada porty», higienę untagged w Default VLAN, agregację LACP przez master-port, współdzielony System-ID LACP w MLAG oraz wykrywanie split-brain przez pozapasmowy alternate-ipaddress.',
      overview: 'Inżynierowie przechodzący z Cisco IOS czy Aruba AOS-CX często potykają się o dwie cechy Switch Engine (EXOS): po pierwsze, **obiekty VLAN są właścicielami portów** (zamiast deklaracji `switchport access/trunk` na interfejsie), a każdy port startuje jako **untagged w VLAN `Default` (VID 1)**; po drugie, agregacja łączy (`enable sharing`) ustanawia **master logical port**, który zastępuje fizyczne porty członkowskie we wszystkich poleceniach VLAN, STP i MLAG. Znajomość ich interakcji z MLAG (`ISC` + `alternate-ipaddress` + `lacp-mac`) chroni przed cichymi czarnymi dziurami, wyciekiem VLAN 1 i rozłamem MLAG.',
      keyConcepts: [
        {
          term: 'Higiena usuwania portów untagged z VLAN `Default`',
          detail: 'Domyślnie wszystkie porty Switch Engine należą jako untagged do `Default` (VLAN 1). Ponieważ port 802.1Q może być untagged tylko w **jednym** VLAN-ie, wykonuj jawnie `configure vlan Default delete ports <list>` przed przypisaniem VLAN-u dostępowego lub tagowanego uplinku — eliminując wycieki VLAN 1 i spełniając wymogi CIS.'
        },
        {
          term: 'Load Sharing (`enable sharing`) i kotwiczenie na Master Port',
          detail: 'EXOS tworzy LAG poleceniem `enable sharing <master-port> grouping <port-list> algorithm address-based L3_L4 lacp`. Od tego momentu `<master-port>` reprezentuje cały LAG: do VLAN-ów dodajesz `<master-port>` (nigdy porty slave: `configure vlan CORP add ports 1 tagged`) i do MLAG wpinasz `<master-port>` (`enable mlag port 1 peer PEER2 id 10`).'
        },
        {
          term: 'ISC (Inter-Switch Connection) i protokół Checkpoint',
          detail: 'Para MLAG wymienia stan MAC/FDB, tablice IGMP snooping i wpisy ARP/ND przez dedykowany LAG LACP niosący adresację point-to-point ISC VLAN (`configure mlag peer <name> ipaddress <ip> vr VR-Default`). Nigdy nie filtruj ani nie blokuj przez STP VLAN-u ISC i wymiaruj pasmo ISC pod ruch orphan oraz awarię uplinku jednego węzła.'
        },
        {
          term: 'Pozapasmowy `alternate-ipaddress` i synchronizacja `lacp-mac`',
          detail: 'Konfiguracja `configure mlag peer <name> alternate-ipaddress <mgmt-ip> vr VR-Mgmt` pozwala odróżnić zerwanie światłowodu ISC od śmierci partnera — chroniąc przed dual-primary split-brain. Identyczny `lacp-mac` (`configure mlag peer <name> lacp-mac auto` lub jawny wspólny MAC) sprawia, że przełączniki podpięte w dół widzą jeden Partner System ID.'
        }
      ],
      architectureDetails: [
        'Haszowanie LACP i skośność ruchu: używaj `algorithm address-based L3_L4` (lub `custom` z hashowaniem IP + portów L4 TCP/UDP) na trankach Switch Engine i MLAG; starsze domyślne `L2` (Src/Dst MAC) kieruje cały trasowany ruch bramy między zaporą a rdzeniem po jednym kablu fizycznym.',
        'MLAG Reload-Delay i ochrona konwergencji: po restarcie węzła MLAG porty fizyczne podnoszą się szybciej niż pełna synchronizacja ISC checkpoint czy tablic ARP/routingu. Włącz `configure mlag peer <name> reload-delay <seconds>` (albo `configure mlag convergence-control fast`) i monitoruj `show mlag peer` (`Checkpoint Status: Up`), aby powracający węzeł nie tworzył czarnej dziury.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed edycją czynnego ISC lub `lacp-mac` potwierdź zgodność wersji OS, identyczne tagowanie VLAN po obu stronach oraz rozłączne numery `mlag port id`. Zmiana `lacp-mac` albo usunięcie `sharing` na działającym uplinku dual-homed natychmiast zrywa negocjację LACP i ruch.',
        'Deterministyczna procedura wycofania: przed modyfikacją sharing lub MLAG zapisz stan bazowy (`save configuration pre-mlag-edit.cfg`). Jeśli nowo dodany port MLAG pozostaje `Down` lub powoduje rozbieżność LACP Partner, wykonaj `disable mlag port <master-port>` i cofnij zmiany VLAN/sharing na odizolowanym węźle (`unconfigure vlan ...` / `disable sharing <master-port>`), utrzymując ruch jedną nogą na zdrowym partnerze.'
      ],
      cliTitles: [
        'Czyste usunięcie Default, L3_L4 LACP Sharing oraz odporna konfiguracja MLAG',
        'Audyt przynależności VLAN, stanu LACP Partner i zdrowia MLAG Checkpoint'
      ],
      expected: 'Simulated evidence (offline lab model): `show vlan Default` potwierdza brak portów `1-24,49-50`; `show sharing` wykazuje master-porty `49` (`49,50`) i `1` (`1,2`) z aktywnym `LACP` oraz hashem `L3_L4`; `show mlag peer CORE_B` raportuje `Checkpoint Status: Up`, `Alternate Path: Up` oraz wspólny `LACP MAC 02:04:96:00:10:01`; `show mlag ports` pokazuje ID `101` jako `Local: Active` i `Remote: Active`.',
      troubleshooting: [
        {
          symptom: 'Przełącznik dostępowy zestawia LACP tylko na jednej nodze pary MLAG, zostawiając drugą w stanie `Standby` lub `Down`',
          causes: [
            'Niezgodny `lacp-mac` na dwóch węzłach MLAG Switch Engine, przez co przełącznik poniżej widzi dwa różne LACP Partner System ID.',
            'Niezgodny `mlag port id` lub brak `enable sharing ... lacp` na jednym z partnerów.'
          ],
          resolution: [
            'Uruchom `show mlag peer` i `show lacp lag <port> detail` na obu przełącznikach i porównaj `Actor System ID` / `Partner System ID`.',
            'Skonfiguruj identyczne `lacp-mac` (`02:04:96:...`) oraz `mlag port <p> peer <name> id <id>` na obu węzłach i potwierdź spięcie obu nóg w `show mlag ports`.'
          ]
        },
        {
          symptom: 'Dodanie VLAN-u do portu trankowego kończy się błędem `Port is part of load sharing; configure master port` albo ruch VLAN zanika na jednym węźle MLAG',
          causes: [
            'Operator wskazał port slave `50` zamiast master-portu `49`, albo dodał nowy VLAN na Peer A bez dodania go na ISC (`49`) i downlinku Peer B.',
            'Port pozostał untagged w `Default` (VID 1), wywołując konflikt native/untagged.'
          ],
          resolution: [
            'Sprawdź master-port przez `show sharing` i przypisz członkostwo VLAN do master-portu (`49` i `1`) na OBU węzłach oraz na łączu ISC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Switch Engine odrzuca polecenie `configure vlan CORP add ports 50 tagged`, gdy porty 49–50 są spięte w LACP, i jak wpływa to na operacje MLAG?',
          a: 'W EXOS/Switch Engine `enable sharing 49 grouping 49-50 ... lacp` wyznacza port `49` jako **master port** reprezentujący cały logiczny LAG. Wszelkie przypisania VLAN, STP i `enable mlag port` muszą wskazywać na master port (`49`). Edycja bezpośrednio portu członkowskiego (`50`) jest blokowana, aby zapobiec asymetrii VLAN wewnątrz tego samego LAG.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka dokładnie awaria następuje w parze MLAG Switch Engine przy braku `alternate-ipaddress`, gdy padnie trank ISC?',
          a: 'Bez `alternate-ipaddress` (zwykle prowadzonego po `VR-Mgmt`) żaden węzeł nie odróżni awarii partnera od samego przerwania łącza ISC. Oba przełączniki zakładają śmierć drugiego, utrzymują aktywne porty MLAG, przerywają synchronizację FDB/ARP i wywołują dual-primary split-brain z flapowaniem MAC oraz czarnymi dziurami dla ruchu powrotnego.',
          difficulty: 'Senior'
        },
        {
          q: 'Jak `configure mlag peer <name> reload-delay` zapobiega czarnym dziurom przy powrocie awaryjnie zrestartowanego węzła MLAG Switch Engine?',
          a: 'Podczas rozruchu fizyczne interfejsy Ethernet wstają na sekundy przed zakończeniem synchronizacji checkpointu MLAG (FDB/ARP/IGMP) i konwergencji routingu. `reload-delay` utrzymuje powiązane z MLAG porty w dół do pełnej synchronizacji ISC i wygaśnięcia timera, pozostawiając ruch na zdrowym partnerze do chwili gotowości odtwarzanego przełącznika.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie LACP Sharing w Switch Engine, czyszczenie Default i walidacja MLAG ISC',
        objectives: [
          'Usunąć nieużywane porty z `Default` i potwierdzić higienę untagged.',
          'Skonfigurować ISC + downlink LACP sharing ze wspólnym `lacp-mac` i pozapasmowym `alternate-ipaddress`.'
        ],
        steps: [
          'Usuń porty `1-24,49-50` z `Default` (`configure vlan Default delete ports ...`) i potwierdź w `show vlan Default` brak zbędnych portów access/trunk.',
          'Skonfiguruj L3_L4 LACP sharing (`49-50` dla ISC, `1-2` dla downlinku) i skonfiguruj parę MLAG przez `ipaddress`, `alternate-ipaddress` oraz zgodny `lacp-mac`.',
          'Zasymuluj zerwanie łącza ISC (utrzymując `VR-Mgmt`) i sprawdź działanie ochrony przed split-brain w `show mlag peer`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-exos-stp-eaps-esrp',
    {
      title: 'Домени STP у Switch Engine (`s0` / MSTP), кільцевий захист EAPS / ERPS і L2/L3 резервування ESRP',
      designBrief: 'Порівняйте домени Spanning Tree EXOS (`stpd s0`), суб-50мс оптичні кільця RFC 3619 EAPS, ITU-T G.8032 ERPS та єдине L2/L3 active/standby резервування шлюзу ESRP.',
      overview: 'Switch Engine (EXOS) надає три різні механізми захисту від петель Layer 2 і резервування для несхожих топологій: **STP Domains (`stpd`)** з підтримкою RSTP (`dot1w`), MSTP (`mstp`) та сумісності з Cisco PVST+ (`pvst-plus`); **EAPS (RFC 3619)** і **ERPS (ITU-T G.8032)** із детермінованим перемиканням **менш ніж за 50 мс** на кампусних та промислових оптичних кільцях; а також **ESRP (Extreme Standby Router Protocol)**, що поєднує блокування L2-петлі й failover L3-шлюзу в одному протоколі. Одночасний запуск двох протоколів петель на тих самих портах без чіткого розділення — класична причина аварії.',
      keyConcepts: [
        {
          term: 'Домени STP (`stpd s0` і Auto-Bind)',
          detail: 'На відміну від Cisco, де STP працює на VLAN автоматично, EXOS застосовує явні домени STP (`s0` створено за замовчуванням). Із замовчуванням `s0` прив’язаний лише до `Default`; потрібно явно виконати `enable stpd s0 auto-bind vlan <name>` (або `configure stpd s0 add vlan <name> ports <list> dot1d|emistp|pvst-plus`), щоб STP захистив користувацькі VLAN! Порти доступу захищайте `edge-safeguard enable` і `bpdu-restrict`.'
        },
        {
          term: 'EAPS (RFC 3619) поодиноке і двокільцеве з Shared-Port',
          detail: 'Домен EAPS має один **Master** (що блокує свій `secondary` кільцевий порт для розриву петлі) та довільну кількість **Transit**-вузлів. Контрольні фрейми йдуть виділеним **Control VLAN**, а робочий трафік — **Protected VLANs**. Для перехресних кілець (`Common Link`) контролер/партнер **EAPS Shared Port** запобігає суперпетлі на спільному сегменті.'
        },
        {
          term: 'ERPS (ITU-T G.8032) для мультивендорних кілець',
          detail: 'Коли заводське чи міське оптичне кільце поєднує Switch Engine зі сторонніми комутаторами (наприклад, Cisco IE / Hirschmann / Juniper), **ERPS (`G.8032`)** замінює пропрієтарний EAPS за допомогою вузла RPL Owner та стандартних R-APS PDU для <50ms перемикання.'
        },
        {
          term: 'ESRP (Extreme Standby Router Protocol) — об’єднані L2 + L3',
          detail: 'ESRP працює між двома (чи більше) комутаторами агрегації на спільному VLAN із увімкненим ESRP (`create esrp <name>`). Обраний **Master** форвардить і L3-трафік віртуального шлюзу, І L2-кадри цього VLAN, тоді як **Slave** блокує L2-форвардинг на захищених портах (`host-attach` тримаються в очікуванні до відмови), забезпечуючи безпетльовий dual-homing без STP та VRRP!'
        }
      ],
      architectureDetails: [
        'Правило розділення протоколів (STP проти EAPS проти ESRP): ніколи не вмикайте STP (`stpd`) на кільцевих портах або VLAN під захистом **EAPS** чи **ESRP**, окрім явної крайової межі з’єднання (`stpd` вимкнений на кільцевих портах і ввімкнений лише на некільцевих транках із BPDU guard). Змішування STP та EAPS на одних портах непередбачувано блокує кільце і зриває <50ms збіжність EAPS.',
        'Порядок вводу в експлуатацію EAPS: завжди налаштовуйте EAPS (`mode`, `primary`/`secondary` порти, `control vlan`, `protected vlan` і `enable eaps <ring>`) ДО фізичного замикання оптичного кільця або додавання кільцевих портів у protected VLAN! Якщо обидва порти кільця перейдуть у `Forwarding` до `enable eaps`, миттєвий широкомовний шторм покладе CPU до того, як Master заблокує secondary-порт.',
        'Передумови та застереження щодо операційних ризиків: перед стиковкою MSTP (`s0`) із Cisco Catalyst/Nexus перевірте збіг `region`, `revision` і таблиці `VLAN-to-MSTI` (`configure stpd <s0> msti ...`), а також режим сусіда PVST+ (`pvst-plus` інкапсуляція у EXOS `stpd`) проти MST/RSTP (`dot1d`). На парах ESRP обов’язково вмикайте `track-ping` або `track-vlan`, щоб комутатор, який втратив WAN-аплінки, чисто віддав Mastership.',
        'Детермінована процедура відкату: тримайте один кільцевий порт адміністративно вимкненим (`disable port <secondary>`) до правок EAPS/ERPS Control/Protected VLANs. Якщо зміна EAPS/ESRP спричинила шторм FDB чи втрату пакетів, негайно виконайте `disable ports <secondary>` для чистого фізичного розриву кільця, відновіть збережену конфігурацію (`use configuration` або скрипт) та перевірте `Complete` у `show eaps` перед увімкненням.'
      ],
      cliTitles: [
        'Налаштування MSTP (`s0`), Edge BPDU-Restrict і кільця EAPS Sub-50ms Master',
        'Налаштування єдиного L2/L3 резервування ESRP і перевірка станів кільця/STP'
      ],
      comparisonTable: {
        title: 'Механізми захисту від L2/L3-петель та кілець у Switch Engine',
        headers: ['Протокол', 'Швидкість перемикання', 'Охоплення топології', 'Сумісність', 'Ключове застереження'],
        rows: [
          ['MSTP / RSTP (`stpd`)', '~1–2 секунди (RSTP/MSTP)', 'Довільні пов’язані кампусні L2-топології', 'Мультивендорна (IEEE 802.1w/802.1s/PVST+)', 'Потрібно явно вмикати `auto-bind` нових VLAN до `stpd s0`'],
          ['EAPS (RFC 3619)', '< 50 мс детерміновано', 'Виділені одинарні/спільні оптичні кільця', 'Переважно Extreme (RFC 3619)', 'Control VLAN має бути виділеним і незаблокованим; жодного STP на кільцевих портах'],
          ['ERPS (ITU-T G.8032)', '< 50 мс детерміновано', 'Промислові / Metro мультивендорні кільця', 'Мультивендорний стандарт (G.8032 v1/v2)', 'Конфігурація порту RPL Owner має збігатися по всьому кільцю'],
          ['ESRP', 'Субсекундна (~1–3 с hello)', 'Dual-homed L2+L3 VLAN агрегації', 'Тільки Extreme Switch Engine', 'Slave блокує L2-трафік на захищених портах; обов’язково відстежуйте аплінки']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show eaps RING1 detail` виводить `State: Complete`, `Enabled: Yes`, `Mode: Master`, `Primary port: 25 (Forwarding)`, `Secondary port: 26 (Blocked)`. `show stpd s0` звітує `Mode: MSTP`, `Bridge Priority: 4096` та порти `1-24` під захистом `edge-safeguard`/`bpdu-restrict`. `show esrp ESRP_150` підтверджує `State: Master` на комутаторі з Priority 200 і активним ping-track.',
      troubleshooting: [
        {
          symptom: 'EAPS Master показує `State: Failed`, поки всі фізичні оптичні лінки кільця UP, викликаючи катастрофічний L2 broadcast storm',
          causes: [
            'EAPS Control VLAN (`EAPS_RING1_CTRL`) був пропущений на одному з Transit-вузлів, випадково налаштований untagged або заблокований проміжним комутатором/STP-доменом.',
            'Через припинення прийому власних health-фреймів по кільцю Master вирішив, що стався розрив оптики, і розблокував свій secondary-порт — замкнувши фізичну петлю!'
          ],
          resolution: [
            'Негайно виконайте `disable ports <secondary-ring-port>` на EAPS Master, щоб розірвати петлю й стабілізувати CPU.',
            'Перевірте кожен Transit-вузол через `show vlan <control-vlan>` і `show eaps <ring> detail`, підтвердивши теговане членство Control VLAN на обох кільцевих портах та відсутність блокування з боку `stpd`.'
          ]
        },
        {
          symptom: 'Новий VLAN, доданий на Switch Engine, передає петлею по обох аплінках попри запущений `stpd s0`',
          causes: [
            'Switch Engine не додає нові VLAN до `stpd s0` автоматично без явного `enable stpd s0 auto-bind vlan <vlan>`.'
          ],
          resolution: [
            'Перевірте `show stpd s0`, щоб упевнитися, чи є новий VLAN у `Protected VLANs`; прив’яжіть його командою `enable stpd s0 auto-bind vlan <vlan>` (і звірте режим інкапсуляції `dot1d`/`pvst-plus` із сусідом).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому збій EAPS Control VLAN викликає ГІРШУ аварію (фізичну петлю), ніж реальний обрив оптичного волокна у кільці EAPS?',
          a: 'У штатній роботі EAPS Master блокує свій secondary-порт і шле періодичні Hello-фрейми крізь Control VLAN по всьому кільцю. Якщо Transit-вузол губить Control VLAN (забутий тег чи блокування STP), фізичне волокно даних лишається цілим — проте Master не отримує своїх Hello, переходить у `State: Failed` і розблоковує secondary-порт, замикаючи миттєвий L2 broadcast storm у всіх Protected VLANs.',
          difficulty: 'Principal'
        },
        {
          q: 'Чим ESRP відрізняється від VRRP у Switch Engine і коли краще обрати MLAG + VRRP замість ESRP?',
          a: 'VRRP захищає лише L3 IP-адресу шлюзу за замовчуванням і потребує STP чи MLAG для уникнення L2-петель. ESRP захищає І L2-форвардинг, І віртуальний L3 IP в єдиному автоматі станів: Master маршрутизує L3 та комутує L2, а Slave блокує L2-трафік на захищених портах. Однак ESRP працює як active/standby (резервні аплінки простоюють), тоді як сучасний **MLAG + VRRP (або Anycast/Fabric)** у Switch Engine форвардить active-active обома аплінками.',
          difficulty: 'Senior'
        },
        {
          q: 'Молодший інженер створює VLAN 250 на парі Switch Engine із запущеним `stpd s0` MSTP і вважає, що Spanning Tree автоматично захищає VLAN 250. Що станеться?',
          a: 'Якщо для VLAN 250 не увімкнено `enable stpd s0 auto-bind vlan <vlan>` (або явний `add vlan`), VLAN 250 залишається **незахищеним STP** в EXOS! Обидва резервні аплінки пересилатимуть VLAN 250 одночасно, викликавши миттєву петлю, щойно з’явиться dual-homed комутатор.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: перевірка EXOS `stpd s0` Auto-Bind та безпечного порядку запуску кільця EAPS',
        objectives: [
          'Перевірити членство VLAN у `stpd s0` MSTP і підтвердити ізоляцію портів через `bpdu-restrict`.',
          'Побудувати кільце EAPS Master + Transit у безпечній послідовності вводу без тимчасового шторму.'
        ],
        steps: [
          'Створіть VLAN `TEST_STP` (`tag 350`), переконайтеся через `show stpd s0`, що спершу він відсутній, і прив’яжіть його через `enable stpd s0 auto-bind vlan TEST_STP`.',
          'Налаштуйте кільце EAPS (`EAPS_CTRL` + `PROTECTED_DATA`), виконавши `enable eaps` ДО додавання кільцевих портів у `PROTECTED_DATA`.',
          'Переконайтеся, що `show eaps detail` показує `Complete` і secondary-порт у стані `Blocked`.'
        ]
      }
    },
    {
      title: 'Domeny STP w Switch Engine (`s0` / MSTP), ochrona pierścieni EAPS / ERPS oraz redundancja L2/L3 ESRP',
      designBrief: 'Zestaw domeny Spanning Tree w EXOS (`stpd s0`), pierścienie światłowodowe RFC 3619 EAPS <50ms, ITU-T G.8032 ERPS oraz ujednoliconą redundancję bramy L2/L3 active/standby ESRP.',
      overview: 'Switch Engine (EXOS) dostarcza trzy odmienne mechanizmy ochrony przed pętlami L2 i redundancji: **domeny STP (`stpd`)** z RSTP (`dot1w`), MSTP (`mstp`) oraz współpracą z Cisco PVST+ (`pvst-plus`); **EAPS (RFC 3619)** i **ERPS (ITU-T G.8032)** zapewniające deterministyczne przełączenie **poniżej 50 ms** na pierścieniach kampusowych i przemysłowych; oraz **ESRP (Extreme Standby Router Protocol)** łączący blokowanie pętli L2 i failover bramy L3 w jednym protokole. Uruchomienie dwóch protokołów przeciw pętlom na tych samych portach bez ścisłej izolacji to klasyczny wyzwalacz awarii.',
      keyConcepts: [
        {
          term: 'Domeny STP (`stpd s0` i Auto-Bind)',
          detail: 'W przeciwieństwie do Cisco, gdzie STP działa automatycznie per VLAN, EXOS wymaga jawnych domen STP (`s0` istnieje domyślnie). Domyślnie `s0` chroni wyłącznie `Default`; musisz wykonać `enable stpd s0 auto-bind vlan <name>` (lub `configure stpd s0 add vlan <name> ports <list> dot1d|emistp|pvst-plus`), aby STP objął VLAN-y użytkowników! Porty brzegowe zabezpiecz `edge-safeguard enable` i `bpdu-restrict`.'
        },
        {
          term: 'EAPS (RFC 3619) pojedynczy i wielopierścieniowy z Shared-Port',
          detail: 'Domena EAPS definiuje jeden węzeł **Master** (blokujący swój port `secondary` dla przerwania pętli) i dowolną liczbę węzłów **Transit**. Ramki kontrolne biegną przez dedykowany **Control VLAN**, a ruch użytkownika przez **Protected VLANs**. Dla stykających się pierścieni (`Common Link`) kontroler/partner **EAPS Shared Port** zapobiega superpętlom.'
        },
        {
          term: 'ERPS (ITU-T G.8032) dla pierścieni wieloproducenckich',
          detail: 'Gdy pierścień w zakładzie produkcyjnym lub metro łączy Switch Engine z przełącznikami innych firm (np. Cisco IE / Hirschmann / Juniper), **ERPS (`G.8032`)** zastępuje własnościowy EAPS używając węzła RPL Owner i standaryzowanych R-APS PDU z czasem <50 ms.'
        },
        {
          term: 'ESRP (Extreme Standby Router Protocol) zunifikowane L2 + L3',
          detail: 'ESRP działa między dwoma (lub więcej) przełącznikami agregacji na wspólnym VLAN-ie ESRP (`create esrp <name>`). Wybrany **Master** obsługuje zarówno routing bramy wirtualnej L3, jak i przełączanie L2 dla tego VLAN-u, natomiast **Slave** blokuje ruch L2 na chronionych portach (`host-attach`), dając bezpętlowy dual-homing bez STP i VRRP!'
        }
      ],
      architectureDetails: [
        'Zasada rozdziału protokołów (STP vs EAPS vs ESRP): nigdy nie włączaj STP (`stpd`) na portach pierścienia lub VLAN-ach chronionych przez **EAPS** albo **ESRP**, poza jawną granicą styku na krawędzi (`stpd` wyłączony na portach pierścienia, włączony tylko na trankach poza pierścieniem z BPDU guard). Mieszanie STP i EAPS na tych samych portach powoduje nieprzewidywalne blokowanie pierścienia i niweczy <50ms konwergencję EAPS.',
        'Kolejność uruchamiania pierścienia EAPS: zawsze skonfiguruj EAPS (`mode`, porty `primary`/`secondary`, `control vlan`, `protected vlan` i `enable eaps <ring>`) PRZED fizycznym zamknięciem pętli światłowodowej albo dodaniem portów pierścienia do protected VLANs! Jeśli oba porty pierścienia przejdą w `Forwarding` przed `enable eaps`, natychmiastowa burza rozgłoszeniowa wysyci CPU zanim Master zablokuje port secondary.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem MSTP (`s0`) naprzeciwko Cisco Catalyst/Nexus zweryfikuj zgodność `region`, `revision` oraz mapowania `VLAN-to-MSTI` (`configure stpd <s0> msti ...`) i sprawdź tryb sąsiada PVST+ (`pvst-plus` w EXOS `stpd`) vs MST/RSTP (`dot1d`). W parach ESRP upewnij się, że skonfigurowano `track-ping` lub `track-vlan`, aby przełącznik tracący uplinki WAN oddał rolę Master.',
        'Deterministyczna procedura wycofania: utrzymuj jeden port pierścienia administracyjnie wyłączony (`disable port <secondary>`) przed zmianami EAPS/ERPS Control/Protected VLANs. Jeśli zmiana EAPS/ESRP wywoła burzę FDB lub straty pakietów, natychmiast wykonaj `disable ports <secondary>` dla czystego przerwania pierścienia, przywróć zapisaną konfigurację (`use configuration` lub skrypt) i sprawdź `Complete` w `show eaps` przed ponownym włączeniem.'
      ],
      cliTitles: [
        'Konfiguracja MSTP (`s0`), brzegowego BPDU-Restrict oraz pierścienia EAPS Sub-50ms Master',
        'Konfiguracja zunifikowanej redundancji L2/L3 ESRP i weryfikacja stanów pierścienia/STP'
      ],
      comparisonTable: {
        title: 'Mechanizmy ochrony przed pętlami L2/L3 i pierścieni w Switch Engine',
        headers: ['Protokół', 'Czas przełączenia', 'Zasięg topologii', 'Interoperacyjność', 'Kluczowe zastrzeżenie'],
        rows: [
          ['MSTP / RSTP (`stpd`)', '~1–2 sekundy (RSTP/MSTP)', 'Dowolne siatkowe topologie kampusowe L2', 'Wieloproducencka (IEEE 802.1w/802.1s/PVST+)', 'Wymaga jawnego `auto-bind` nowych VLAN-ów do `stpd s0`'],
          ['EAPS (RFC 3619)', '< 50 ms deterministycznie', 'Dedykowane pojedyncze/dzielone pierścienie światłowodowe', 'Zorientowana na Extreme (RFC 3619)', 'Control VLAN musi być dedykowany i nieblokowany; brak STP na portach pierścienia'],
          ['ERPS (ITU-T G.8032)', '< 50 ms deterministycznie', 'Przemysłowe / Metro pierścienie wieloproducenckie', 'Standard wieloproducencki (G.8032 v1/v2)', 'Konfiguracja portu RPL Owner musi być spójna w całym pierścieniu'],
          ['ESRP', 'Subsekundowa (~1–3 s hello)', 'Dual-homed VLAN-y agregacji L2+L3', 'Wyłącznie Extreme Switch Engine', 'Slave blokuje ruch L2 na chronionych portach; monitoruj uplinki']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show eaps RING1 detail` wykazuje `State: Complete`, `Enabled: Yes`, `Mode: Master`, `Primary port: 25 (Forwarding)`, `Secondary port: 26 (Blocked)`. `show stpd s0` raportuje `Mode: MSTP`, `Bridge Priority: 4096` oraz porty `1-24` chronione przez `edge-safeguard`/`bpdu-restrict`. `show esrp ESRP_150` potwierdza `State: Master` przy Priority 200 z aktywnym ping-track.',
      troubleshooting: [
        {
          symptom: 'EAPS Master pokazuje `State: Failed`, podczas gdy wszystkie łącza optyczne pierścienia są fizycznie UP, tworząc katastrofalną burzę rozgłoszeniową L2',
          causes: [
            'EAPS Control VLAN (`EAPS_RING1_CTRL`) został pominięty na jednym z węzłów Transit, przypadkowo pozostawiony untagged lub zablokowany przez domenę STP.',
            'Ponieważ Master przestał odbierać własne ramki kontrolne w pętli, uznał że światłowód pękł i odblokował port secondary — zamykając fizyczną pętlę!'
          ],
          resolution: [
            'Natychmiast wykonaj `disable ports <secondary-ring-port>` na EAPS Master, aby przerwać pętlę i ustabilizować CPU.',
            'Sprawdź każdy węzeł Transit przez `show vlan <control-vlan>` i `show eaps <ring> detail`, potwierdzając tagowane przypisanie Control VLAN na obu portach pierścienia oraz brak blokady ze strony `stpd`.'
          ]
        },
        {
          symptom: 'Nowy VLAN dodany na Switch Engine przekazuje ruch w pętli po obu uplinkach mimo uruchomionego `stpd s0`',
          causes: [
            'Switch Engine nie dodaje automatycznie nowych VLAN-ów do `stpd s0`, jeśli nie wykonano jawnie `enable stpd s0 auto-bind vlan <vlan>`.'
          ],
          resolution: [
            'Sprawdź `show stpd s0`, czy `Protected VLANs` obejmuje nowy VLAN; dopisz go przez `enable stpd s0 auto-bind vlan <vlan>` i zweryfikuj zgodność enkapsulacji `dot1d`/`pvst-plus` z sąsiadem.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego awaria EAPS Control VLAN wywołuje GORSZĄ awarię (fizyczną pętlę) niż faktyczne przecięcie światłowodu w pierścieniu EAPS?',
          a: 'Podczas normalnej pracy EAPS Master blokuje swój port secondary i wysyła okresowe ramki Hello przez Control VLAN wokół pierścienia. Jeśli węzeł Transit zgubi Control VLAN (brak tagu lub blokada STP), fizyczne łącze danych pozostaje sprawne — ale Master nie odbiera własnych Hello, przechodzi w `State: Failed` i odblokowuje port secondary, tworząc natychmiastową burzę L2 we wszystkich Protected VLANs.',
          difficulty: 'Principal'
        },
        {
          q: 'Czym ESRP różni się od VRRP w Switch Engine i kiedy wybrać MLAG + VRRP zamiast ESRP?',
          a: 'VRRP chroni wyłącznie bramę domyślną warstwy L3 i wymaga STP lub MLAG do utrzymania L2 bez pętli. ESRP chroni ZARÓWNO przekazywanie L2, jak i wirtualne IP L3 w jednej maszynie stanów: Master trasuje L3 i przełącza L2, a Slave blokuje L2 na chronionych portach. Jednak ESRP działa active/standby (zapasowy uplink stoi bezczynnie), podczas gdy współczesny **MLAG + VRRP (lub Anycast/Fabric)** w Switch Engine równoważy ruch active-active po obu uplinkach.',
          difficulty: 'Senior'
        },
        {
          q: 'Młodszy inżynier tworzy VLAN 250 na parze Switch Engine z uruchomionym `stpd s0` MSTP i zakłada, że Spanning Tree chroni VLAN 250. Co się wydarzy?',
          a: 'Dopóki dla VLAN 250 nie włączono `enable stpd s0 auto-bind vlan <vlan>` (lub jawnego `add vlan`), VLAN 250 pozostaje **niechroniony przez STP** w EXOS! Oba redundantne uplinki będą jednocześnie przekazywać VLAN 250, wywołując natychmiastową pętlę po podpięciu dwułączowego przełącznika.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja EXOS `stpd s0` Auto-Bind oraz bezpiecznej kolejności uruchamiania pierścienia EAPS',
        objectives: [
          'Zweryfikować członkostwo VLAN w `stpd s0` MSTP i potwierdzić izolację portów przez `bpdu-restrict`.',
          'Zbudować pierścień EAPS Master + Transit w bezpiecznej kolejności bez przejściowych burz.'
        ],
        steps: [
          'Utwórz VLAN `TEST_STP` (`tag 350`), sprawdź w `show stpd s0`, że początkowo go brakuje, a następnie przypisz go poleceniem `enable stpd s0 auto-bind vlan TEST_STP`.',
          'Skonfiguruj pierścień EAPS (`EAPS_CTRL` + `PROTECTED_DATA`) wykonując `enable eaps` PRZED dodaniem portów pierścienia do `PROTECTED_DATA`.',
          'Potwierdź, że `show eaps detail` wykazuje `Complete`, a port secondary ma stan `Blocked`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-exos-config-mgmt-upgrades',
    {
      title: 'Switch Engine (EXOS) розділи конфігурації, подвійні образи, пакети XMOD і безпечні оновлення',
      designBrief: 'Керуйте primary/secondary розділами прошивок Switch Engine, іменованими файлами .cfg/.xsf, модулями XMOD і безболісними оновленнями стеків із детермінованим відкатом.',
      overview: 'Extreme **Switch Engine** (колишній EXOS) розмежовує енергозалежну оперативну конфігурацію та збережені на флеші файли конфігурацій (`.cfg` XML/ASCII або пакетні скрипти `.xsf`), підтримуючи **два завантажувальні розділи ПЗ (`primary` і `secondary`)**. На відміну від монолітних образів, Switch Engine модульно пакує додаткові функції (криптографія SSH, OpenFlow, сторонні агенти) у файли `.xmod`, жорстко прив’язані до версії базового `.xos`. Контроль вибору розділу, синхронізація в стеку та аудит вільного флешу перед ребутом виключають втрату останніх конфігураційних змін.',
      keyConcepts: [
        {
          term: 'Подвійні розділи образу (`primary` проти `secondary`)',
          detail: 'Кожен комутатор Switch Engine зберігає у флеші два незалежні образи ОС. `show switch` показує і `Image Booted` (поточний запущений), і `Image Selected` (розділ для наступного ребуту). Завжди завантажуйте нову прошивку в **неактивний** розділ, щоб перевірена стара ОС залишалася недоторканою на альтернативному розділі для однокрокового відкату.'
        },
        {
          term: 'Файли конфігурацій (`primary.cfg`, `secondary.cfg`, іменовані `.cfg`)',
          detail: 'Команда `save configuration` пише у вибраний стартовий файл (`Config Selected` у `show switch`), тоді як `save configuration primary|secondary` або `save configuration <name>.cfg` пише у вказаний файл. Пам’ятайте: вказівник образу (`primary`) і вказівник конфіга (`primary.cfg`) незалежні — можна завантажити `secondary` образ із `primary.cfg` або випадково вказати `Config Selected` на старий резервний файл!'
        },
        {
          term: 'Модулі XMOD і жорстка прив’язка до версії',
          detail: 'Модульні пакети `.xmod` (`summitX-32.7.1.xmod` чи SSH/діагностичні плагіни) мають точно збігатися з версією й білдом базового `.xos` у цільовому розділі. Завантаження `.xos` у `secondary` НЕ переносить туди `.xmod` автоматично — встановіть відповідний `.xmod` у `secondary` до перезавантаження.'
        },
        {
          term: 'Стартовий `.cfg` проти скрипту `.xsf`',
          detail: 'Файл `.cfg` є структурованою конфігурацією завантаження (`use configuration <file>`), тоді як `.xsf` — звичайний ASCII CLI-скрипт, що виконується рядок за рядком через `load script <file>.xsf` (зручно для повторюваного Day-0 чи масового шаблонування портів).'
        },
        {
          term: 'Синхронізація образів у SummitStack / Universal Stacking',
          detail: 'У стекованих вузлах Switch Engine (`5320`/`5420`/`5520`) завантаження образу на Primary автоматично розсилає його на backup і standby слоти (`download image ...` на всі вузли), а `reboot stack-topology` чи повузлове оновлення вимагають звірки, щоб кожен слот у `show switch` і `show stacking` показував однаковий `Image Selected` та `Config Selected`.'
        }
      ],
      architectureDetails: [
        'Дисципліна двороздільного оновлення: ніколи не запускайте `download image ... primary`, коли комутатор завантажений із `primary`. При збої живлення під час запису чи багу в новому релізі ви затрете робочий аварійний розділ. Завжди ставте нову прошивку в **вільний** розділ (`secondary`, якщо працюєте з `primary`), перевірте `show version images` та `check configuration` і виконайте `use image secondary` перед ребутом.',
        'Перевірка сумісності схеми конфігурації: при стрибку крізь кілька мажорних гілок (наприклад, 31.7 -> 32.7 -> 33.1) застарілі CLI-команди або суворіші правила паролів/шифрів можуть видати попередження парсера. Виконуйте `check configuration` після підготовки та інспектуйте `show log messages` одразу після старту на помилки `CfgMgr`.',
        'Передумови та застереження щодо операційних ризиків: перед будь-яким оновленням переконайтеся у >= 35% вільного флешу/пам’яті (`ls`, `show memory`), синхронізації NTP, знятті позасмугового бекапу `.cfg` (`tftp`/`scp` або XIQ), здоров’ї резервування MLAG/STP/EAPS (`show mlag peer`, `show eaps`) і доступності серійної консолі чи `VR-Mgmt`. Пропущений `save configuration` перед ребутом безповоротно стирає останні незбережені зміни VLAN, ACL та маршрутизації.',
        'Детермінована процедура відкату: якщо пост-перевірка не пройшла (бракує BGP-сусідів, збій синхронізації MLAG або помилки парсингу в `show log`), виконайте `use image primary` (повернення на недоторканий старий розділ), перевірте `Config Selected` на передапгрейдний `.cfg` (`use configuration pre-upgrade.cfg`) і виконайте `reboot` — відновлюючи точний стан одним перезавантаженням.'
      ],
      cliTitles: [
        'Передоновлювальний аудит, зовнішній бекап і поетапне оновлення у вільний розділ',
        'Післязавантажувальна валідація, синхронізація розділів і детермінований відкат'
      ],
      comparisonTable: {
        title: 'Семантика сховища та артефактів конфігурації Switch Engine',
        headers: ['Артефакт / Вказівник', 'Призначення', 'Зберігається після ребута?', 'Типова операційна пастка'],
        rows: [
          ['Running Memory Config', 'Живий операційний стан процесів `epm`', 'Ні (втрачається без збереження)', 'Інженери редагують VLAN/ACL без виконання `save configuration`'],
          ['`primary.cfg` / `secondary.cfg`', 'Файли стартової конфігурації на флеші', 'Так (якщо обрано)', 'Завантаження образу `secondary`, коли `Config Selected` вказує на застарілий файл'],
          ['Named `.cfg` Snapshot', 'Повний знімок конфігурації комутатора (напр., `pre-upg.cfg`)', 'Так (на флеші)', 'Забуття, що `use configuration <file>` ставить файл лише на *наступний* ребут'],
          ['`.xsf` Batch Script', 'Послідовний макрос CLI-команд (`load script`)', 'N/A (вихідний файл)', 'Часткові збої продовжують виконувати наступні рядки без перевірки']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show switch` показує `Image Booted: secondary (32.7.1.9)`, що збігається з `Image Selected: secondary`, `Config Booted: pre-upg-32-7.cfg` (нуль помилок `CfgMgr` у `show log`), а `show version images` підтверджує сумісні `.xos` та `.xmod` у `secondary` при збереженому старому образі у `primary`.',
      troubleshooting: [
        {
          symptom: 'Після планового відключення живлення чи оновлення комутатор Switch Engine вмикається без останніх 3 місяців змін VLAN і NetLogin',
          causes: [
            'Зміни робили в пам’яті без `save configuration`, АБО оператор зберігав у іменований файл (`save configuration backup.cfg`) без оновлення `Config Selected` (`primary.cfg`).',
            '`Image Selected` вказував на інший розділ із застарілим вказівником конфігу.'
          ],
          resolution: [
            'Миттєво виконайте `ls` і `show switch`, щоб знайти всі `.cfg` на флеші та порівняти `Config Booted` і `Config Selected`.',
            'Якщо новіший `.cfg` знімок зберігся (`ls`), перевірте його (`view <file>.cfg`), вкажіть як стартовий (`use configuration <newer>.cfg`) і перезавантажте у вікні відновлення.'
          ]
        },
        {
          symptom: 'Комутатор завантажив новий образ Switch Engine 33.x, але не підіймається SSH-керування чи діагностика `.xmod`',
          causes: [
            'Базовий `.xos` оновили в `secondary`, а сумісний за білдом пакет `.xmod` забули доставити в цей же розділ.',
            'Застарілі шифри SSH (`ssh-rsa`), відхилені суворішою політикою 33.x за замовчуванням.'
          ],
          resolution: [
            'Виконайте `show version images` і `show process`, щоб побачити незавантажені `.xmod` модулі.',
            'Доставте точний `.xmod` потрібного білда в активний розділ і перезавантажте, або відкотіться на альтернативний розділ за потреби консольного доступу.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому `show switch` може показувати ідеальну поточну роботу зараз, і водночас гарантувати аварію після планового вимкнення живлення?',
          a: 'Switch Engine веде `Config Booted` і `Config Selected` незалежно від оперативної пам’яті. Якщо інженер змінив VLAN чи менеджмент-IP без `save configuration`, або зберіг конфігурацію в окремий файл, поки `Config Selected` далі вказує на старіший `.cfg` (або вибрано несинхронізований `Image Selected`), комутатор працюватиме без збоїв рівно до наступного ребута, коли завантажиться застарілий стартовий файл.',
          difficulty: 'Senior'
        },
        {
          q: 'Опишіть вашу точну двороздільну стратегію оновлення та відкату Switch Engine для пари MLAG-комутаторів розподілу.',
          a: '1) Збережіть іменований знімок (`save configuration pre-chg.cfg`) і скопіюйте його на зовнішній сервер; 2) перевірте через `show mlag peer` і `show sharing` повне резервування; 3) запишіть новий `.xos` і сумісний `.xmod` у **неактивний** розділ (`secondary`, якщо працюєте на `primary`); 4) запустіть `check configuration`, виставте `use image secondary` і перезавантажте спершу Peer B; 5) підтвердьте MLAG Checkpoint `Up`, форвардинг LACP і 0 помилок `CfgMgr` перед оновленням Peer A. У разі збою на Peer B команди `use image primary` + `use configuration pre-chg.cfg` + `reboot` дають миттєвий однокроковий відкат.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: аудит двох розділів, створення іменованих знімків і перевірка відкату',
        objectives: [
          'Прочитати `Image Booted`, `Image Selected`, `Config Booted` і `Config Selected` через `show switch` та `show version images`.',
          'Підготувати тестовий `.cfg` знімок і перевірити детермінований вибір розділу до обслуговування.'
        ],
        steps: [
          'Виконайте `show switch`, `show version images` і `ls` на лабораторному Switch Engine та занотуйте активні розділи.',
          'Створіть іменований знімок `save configuration lab-baseline.cfg` і вивантажте його по `tftp`/`scp` з `VR-Mgmt`.',
          'Зімітуйте підготовку оновлення у вільний розділ (`secondary`), запустіть `check configuration` та задокументуйте 3-командний відкат (`use image primary`, `use configuration lab-baseline.cfg`, `reboot`).'
        ]
      }
    },
    {
      title: 'Partycje konfiguracji Switch Engine (EXOS), podwójne obrazy, pakiety XMOD i bezpieczne aktualizacje',
      designBrief: 'Zarządzaj partycjami primary/secondary Switch Engine, nazwanymi plikami .cfg/.xsf, modułami XMOD oraz bezkolizyjną aktualizacją stosów z deterministycznym rollbackiem.',
      overview: 'Extreme **Switch Engine** (dawniej EXOS) rozdziela ulotną pamięć bieżącą od plików na flashu (`.cfg` XML/ASCII lub skrypty wsadowe `.xsf`) i utrzymuje **dwie rozruchowe partycje oprogramowania (`primary` i `secondary`)**. W przeciwieństwie do obrazów monolitycznych, Switch Engine modularnie wydziela opcjonalne funkcje (rozszerzenia SSH, OpenFlow, agenty) jako paczki `.xmod` powiązane z dokładną wersją bazowego `.xos`. Opanowanie wyboru partycji, synchronizacji w stacku i audytu pamięci przed restartem chroni przed powrotem starych ustawień po restarcie.',
      keyConcepts: [
        {
          term: 'Podwójne partycje obrazu (`primary` vs `secondary`)',
          detail: 'Każdy przełącznik Switch Engine trzyma we flashu dwa niezależne obrazy systemu. `show switch` pokazuje `Image Booted` (aktualnie uruchomiony) oraz `Image Selected` (wybrany na kolejny restart). Zawsze wgrywaj nowe oprogramowanie na **nieaktywną** partycję, aby sprawdzona wersja pozostała nienaruszona na drugiej partycji do natychmiastowego rollbacku.'
        },
        {
          term: 'Pliki konfiguracji (`primary.cfg`, `secondary.cfg`, własne `.cfg`)',
          detail: 'Wykonanie `save configuration` zapisuje aktywnie wskazany plik startowy (`Config Selected` w `show switch`), natomiast `save configuration primary|secondary` lub `save configuration <name>.cfg` celuje w konkretny plik. Pamiętaj, że wskaźniki obrazu i pliku `.cfg` są niezależne — możesz wystartować z obrazu `secondary` z plikiem `primary.cfg` lub przypadkiem zostawić `Config Selected` na starym pliku!'
        },
        {
          term: 'Moduły XMOD i ścisłe powiązanie wersji',
          detail: 'Modułowe pakiety `.xmod` (np. `summitX-32.7.1.xmod` lub wtyczki SSH/diagnostyczne) muszą dokładnie pasować do wersji i kompilacji bazowego `.xos` na docelowej partycji. Wgranie samego `.xos` na `secondary` nie przenosi modułów `.xmod` — musisz osobno dograć pasujące `.xmod` na `secondary` przed restartem.'
        },
        {
          term: 'Konfiguracja startowa `.cfg` vs skrypt `.xsf`',
          detail: 'Plik `.cfg` stanowi pełną konfigurację ładowaną przy starcie (`use configuration <file>`), natomiast `.xsf` to zwykły skrypt tekstowy CLI wykonywany sekwencyjnie przez `load script <file>.xsf` (przydatny w powtarzalnym Day-0 lub masowych szablonach portów).'
        },
        {
          term: 'Synchronizacja obrazów w SummitStack / Universal Stacking',
          detail: 'W stosach Switch Engine (`5320`/`5420`/`5520`) pobranie obrazu na Primary automatycznie dystrybuuje go na węzły backup i standby (`download image ...` na cały stos), a `reboot stack-topology` lub etapowane restarty wymagają sprawdzenia, czy każdy slot w `show switch` i `show stacking` wskazuje identyczny `Image Selected` oraz `Config Selected`.'
        }
      ],
      architectureDetails: [
        'Dyscyplina aktualizacji na dwóch partycjach: nigdy nie uruchamiaj `download image ... primary` będąc aktualnie uruchomionym z `primary`. Przerwa zasilania w trakcie zapisu lub błąd w nowym wydaniu niszczy wówczas znaną dobrą partycję ratunkową. Zawsze instaluj na **wolną** partycję (`secondary`, gdy działasz z `primary`), sprawdź `show version images` oraz `check configuration` i ustaw `use image secondary` przed restartem.',
        'Weryfikacja zgodności schematu konfiguracji: przy przeskoku przez wiele głównych gałęzi (np. 31.7 -> 32.7 -> 33.1) wycofane komendy CLI lub zaostrzone reguły haseł/szyfrów mogą powodować ostrzeżenia parsowania. Wykonuj `check configuration` przed restartem i analizuj `show log messages` tuż po starcie pod kątem błędów `CfgMgr`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed aktualizacją upewnij się co do >= 35% wolnego flasha/RAM (`ls`, `show memory`), synchronizacji NTP, eksportu kopii `.cfg` poza urządzenie (`tftp`/`scp` lub XIQ), stanu redundancji MLAG/STP/EAPS (`show mlag peer`, `show eaps`) i dostępu konsolowego lub `VR-Mgmt`. Pominięcie `save configuration` przed restartem bezpowrotnie kasuje niezapisane zmiany VLAN, ACL i routingu.',
        'Deterministyczna procedura wycofania: w razie nieudanej weryfikacji po aktualizacji (brak sąsiadów BGP, błąd synchronizacji MLAG lub błędy parsowania w `show log`) wykonaj `use image primary` (powrót na nietkniętą oryginalną partycję), upewnij się że `Config Selected` wskazuje kopię sprzed zmiany (`use configuration pre-upgrade.cfg`) i wykonaj `reboot` — przywracając poprzedni stan jednym restartem.'
      ],
      cliTitles: [
        'Audyt przed aktualizacją, kopia zewnętrzna i wgranie na nieaktywną partycję',
        'Walidacja po restarcie, synchronizacja partycji i deterministyczny rollback'
      ],
      comparisonTable: {
        title: 'Semantyka pamięci i artefaktów konfiguracyjnych Switch Engine',
        headers: ['Artefakt / Wskaźnik', 'Przeznaczenie', 'Przetrwa restart?', 'Typowa pułapka operacyjna'],
        rows: [
          ['Running Memory Config', 'Bieżący stan operacyjny procesów `epm`', 'Nie (ginie bez zapisu)', 'Operatorzy zmieniają VLAN-y/ACL bez wykonania `save configuration`'],
          ['`primary.cfg` / `secondary.cfg`', 'Pliki startowe przechowywane na flashu', 'Tak (jeśli wybrano)', 'Start z obrazu `secondary`, gdy `Config Selected` wskazuje nieaktualny plik'],
          ['Named `.cfg` Snapshot', 'Pełny zrzut konfiguracji przełącznika (np. `pre-upg.cfg`)', 'Tak (na flashu)', 'Pominięcie faktu, że `use configuration <file>` ustawia plik dopiero na *kolejny* restart'],
          ['`.xsf` Batch Script', 'Sekwencyjne makro poleceń CLI (`load script`)', 'Nie dotyczy (plik źródłowy)', 'Błędy częściowe nie zatrzymują kolejnych wierszy bez weryfikacji']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show switch` wskazuje `Image Booted: secondary (32.7.1.9)` zgodne z `Image Selected: secondary`, `Config Booted: pre-upg-32-7.cfg` (zero błędów `CfgMgr` w `show log`), a `show version images` potwierdza pasujące `.xos` i `.xmod` na `secondary`, podczas gdy `primary` zachowuje nietknięty poprzedni obraz bazowy.',
      troubleshooting: [
        {
          symptom: 'Po planowym wyłączeniu zasilania lub aktualizacji przełącznik Switch Engine wstaje bez zmian VLAN i NetLogin z ostatnich 3 miesięcy',
          causes: [
            'Zmiany wprowadzano w pamięci bez `save configuration` ALBO zapisano je do pliku nazwanego (`save configuration backup.cfg`) bez przełączenia `Config Selected` (`primary.cfg`).',
            '`Image Selected` wskazywał na drugą partycję ze starszym wskaźnikiem pliku konfiguracyjnego.'
          ],
          resolution: [
            'Sprawdź natychmiast `ls` i `show switch`, aby odszukać wszystkie pliki `.cfg` na flashu i porównać `Config Booted` z `Config Selected`.',
            'Jeśli nowszy plik `.cfg` istnieje na flashu (`ls`), podejrzyj go (`view <file>.cfg`), ustaw jako startowy (`use configuration <newer>.cfg`) i zrestartuj w oknie naprawczym.'
          ]
        },
        {
          symptom: 'Przełącznik uruchamia nowy obraz Switch Engine 33.x, ale zarządzanie SSH lub moduły `.xmod` nie startują',
          causes: [
            'Zaktualizowano bazowy `.xos` na `secondary`, lecz pominięto lub użyto niezgodnej wersji pakietu `.xmod`.',
            'Przestarzałe szyfry SSH (`ssh-rsa`) odrzucone przez zaostrzoną politykę domyślną 33.x.'
          ],
          resolution: [
            'Wykonaj `show version images` i `show process`, aby wykryć niezaładowane moduły `.xmod`.',
            'Wgraj dokładnie dopasowany kompilacją plik `.xmod` na aktywną partycję i zrestartuj, albo wróć na drugą partycję jeśli wymagany jest dostęp SSH.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `show switch` może pokazywać sprawną bieżącą konfigurację, a mimo to gwarantować awarię po planowym restarcie zasilania?',
          a: 'Switch Engine śledzi `Config Booted` oraz `Config Selected` niezależnie od pamięci operacyjnej. Jeśli administrator zmienił VLAN-y czy IP zarządzania bez `save configuration` albo zapisał kopię pod inną nazwą, gdy `Config Selected` dalej wskazuje starszy `.cfg` (lub `Image Selected` wskazuje niezsynchronizowaną partycję), przełącznik działa poprawnie aż do najbliższego restartu wczytującego stary plik.',
          difficulty: 'Senior'
        },
        {
          q: 'Przedstaw dokładnie dwupartycyjną strategię aktualizacji i wycofania Switch Engine dla pary przełączników dystrybucyjnych MLAG.',
          a: '1) Zapisz nazwany snapshot (`save configuration pre-chg.cfg`) i wyeksportuj go poza urządzenie; 2) potwierdź pełną redundancję w `show mlag peer` i `show sharing`; 3) wgraj nowy `.xos` i pasujący `.xmod` na **nieaktywną** partycję (`secondary`, jeśli działa z `primary`); 4) uruchom `check configuration`, ustaw `use image secondary` i zrestartuj najpierw Peer B; 5) potwierdź MLAG Checkpoint `Up`, LACP i zero błędów `CfgMgr` przed aktualizacją Peer A. W razie awarii Peer B użyj `use image primary` + `use configuration pre-chg.cfg` + `reboot` dla natychmiastowego rollbacku.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt dwóch partycji, tworzenie nazwanych snapshotów i weryfikacja rollbacku',
        objectives: [
          'Odczytać `Image Booted`, `Image Selected`, `Config Booted` i `Config Selected` poprzez `show switch` oraz `show version images`.',
          'Przygotować testowy plik `.cfg` i zweryfikować deterministyczny wybór partycji przed oknem serwisowym.'
        ],
        steps: [
          'Wykonaj `show switch`, `show version images` i `ls` na labowym przełączniku Switch Engine oraz zanotuj aktywne partycje.',
          'Utwórz nazwany snapshot `save configuration lab-baseline.cfg` i wyślij go przez `tftp`/`scp` z `VR-Mgmt`.',
          'Zasymuluj wgrywanie aktualizacji na nieaktywną partycję (`secondary`), uruchom `check configuration` i udokumentuj dokładny 3-komendowy rollback (`use image primary`, `use configuration lab-baseline.cfg`, `reboot`).'
        ]
      }
    }
  );

  regTopic(
    'extreme-exos-stacking-routing-acl',
    {
      title: 'Switch Engine SummitStack / Universal Stacking, маршрутизація OSPF/BGP, `.pol` ACL і Port Security',
      designBrief: 'Керуйте топологіями Switch Engine SummitStack/Universal Stacking, вмикайте L3 `ipforwarding` з OSPF/BGP у VR-Default, пишіть детерміновані файли політик `.pol` і налаштовуйте MAC `limit-learning`.',
      overview: 'На рівнях доступу та кампусної агрегації **Switch Engine** об’єднує до 8 фізичних комутаторів (`5320`/`5420`/`5520`) в одну площину керування через **SummitStack / Universal Stacking**, маршрутизує між VLAN усередині Virtual Routers (`VR-Default` чи кастомних VR) по OSPF і BGP та фільтрує трафік у TCAM за допомогою текстових файлів політик **`.pol`** замість нумерованих IOS ACL. Знання неочевидних типових налаштувань — таких як обов’язковий `enable ipforwarding` на кожен VLAN для маршрутизації, перевірка `check policy` перед `refresh policy` та кільцева топологія `slot:port` стека — усуває тихі втрати маршрутизації і розкол стеку.',
      keyConcepts: [
        {
          term: 'Архітектура SummitStack / Universal Stacking',
          detail: 'Універсальні комутатори (`5320`/`5420`/`5520`) переводять виділені передні/задні QSFP28/SFP+ порти в стек-інтерконекти (`enable stacking-support` + `configure stacking node-address <mac> slot-number <1-8>`). Завжди з’єднуйте стек у замкнене **кільце** (`1->2->3->1`), задавайте двом вузлам `master-capability on` (Primary + Backup) і звіряйте MAC замінного вузла перед додаванням у стек.'
        },
        {
          term: 'Virtual Routers (`VR-Default`) та `enable ipforwarding`',
          detail: 'Призначення IP-адреси на VLAN (`configure vlan DATA ipaddress 10.10.10.1/24`) відкриває керування самим комутатором, **але НЕ маршрутизує транзитний трафік**! Потрібно явно виконати `enable ipforwarding vlan DATA`, перш ніж Switch Engine почне форвардити між VLAN або анонсувати підмережу в OSPF/BGP.'
        },
        {
          term: 'Файли ACL `.pol` (`vi`, `check policy`, `refresh policy`)',
          detail: 'Постійні ACL у Switch Engine зберігаються як ASCII-файли (`corp_edge.pol`) на флеші зі строфами `entry <name> { if { ... } then { permit | deny | qosprofile ... } }`. Завжди запускайте `check policy <name>` перед `configure access-list <name> vlan <v> ingress` (і `refresh policy <name>` після живих правок), щоб зловити синтаксис чи брак TCAM до впливу на трафік.'
        },
        {
          term: 'Апаратна безпека портів (`limit-learning` та Blackhole MAC)',
          detail: 'Обмежуйте несанкціоновані хаби чи MAC-флуд на портах доступу командою `configure ports <p> limit-learning <N> action stop-learning|blackhole-mac` (або `create fdb <mac> vlan <v> blackhole` для постійного статичного блокування).'
        }
      ],
      architectureDetails: [
        'Розкол стеку та стійкість кільця: лінійний ланцюжок стеку (`1-2-3`, без замикального кабелю назад до `1`) розриває стек навпіл при першому ж ребуті чи збої середнього вузла. Завжди замикайте фізичне кільце І розносьте dual-homed аплінки (`sharing`) на різні слоти (`1:49` та `2:49`).',
        'Поведінка OSPF та BGP за замовчуванням в EXOS: Switch Engine виставляє OSPF-інтерфейси на VLAN у `broadcast` і НЕ експортує підключені підмережі, доки одночасно НЕ ввімкнено `enable ipforwarding` ТА `configure ospf add vlan <v> area <area>` (із `passive` на користувацьких VLAN!). Для BGP додавайте явний `route-map` або prefix-list для фільтрації анонсів eBGP.',
        'Передумови та застереження щодо операційних ризиків: перед застосуванням `.pol` ACL на управлінський чи аплінк-VLAN переконайтеся, що ваш SSH/XIQ/SNMP IP і контрольні протоколи (`protocol ospf`, TCP `179`) явно дозволені вище фінального `deny`, і перевірте запас TCAM (`show access-list meter` / `show hardware-tables`). Пам’ятайте: файли `.pol` мають неявний `permit` у кінці, якщо не дописати явний завершальний `deny-all`!',
        'Детермінована процедура відкату: тримайте неактивовану копію оригінального `.pol` (`cp corp_edge.pol corp_edge_bak.pol`) і виконайте `save configuration pre-acl.cfg` перед підключенням ACL чи правкою стеку/OSPF. Якщо новий `.pol` блокує легітимний трафік, миттєво зніміть його однією атомарною командою: `unconfigure access-list <name> vlan <vlan> ingress`.'
      ],
      cliTitles: [
        'Перевірка Universal Stack, OSPF з `ipforwarding` та Port Security',
        'Написання, перевірка синтаксису і застосування файлу політики `.pol`'
      ],
      expected: 'Simulated evidence (offline lab model): `show stacking` звітує `Topology: Ring` на слотах `1–3` з активними Primary/Backup; `show iproute` показує `10.100.0.0/24` як `Direct` (`ipforwarding: Enabled`) і віддалені маршрути OSPF через `UPLINK_CORE`; `check policy edge_iot` повертає `Policy check passed`, а `show access-list counter ingress` інкрементує `denied_lateral` на заблокованих пробах RFC 1918.',
      troubleshooting: [
        {
          symptom: 'Хости у `USERS_100` пінгують SVI Switch Engine (`10.100.0.1`), але не бачать жодної віддаленої підмережі попри `FULL` сусідство OSPF',
          causes: [
            'Інженер задав `ipaddress 10.100.0.1/24` на `USERS_100`, але забув виконати `enable ipforwarding vlan USERS_100`.',
            'Без `ipforwarding` Switch Engine вважає SVI суто інтерфейсом керування самого комутатора і відмовляється маршрутизувати пакети між VLAN.'
          ],
          resolution: [
            'Виконайте `show vlan USERS_100 detail` або `show ipconfig`, щоб підтвердити `IP Forwarding: Disabled`.',
            'Запустіть `enable ipforwarding vlan USERS_100` і перевірте у `show iproute`, що підмережа активна для транзиту й експортована в OSPF.'
          ]
        },
        {
          symptom: 'Відредагований `.pol` ACL не впливає на живий трафік, або `configure access-list` падає з помилками синтаксису/TCAM',
          causes: [
            'Адміністратор змінив `edge_iot.pol` на флеші, але не виконав `refresh policy edge_iot`.',
            'Вичерпано зріз TCAM або некоректне поєднання полів тихо провалило `check policy`.'
          ],
          resolution: [
            'Спершу виконайте `check policy edge_iot` для перевірки синтаксису та вмісту TCAM, далі `refresh policy edge_iot` і перевірте лічильники у `show access-list`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому хости успішно пінгують VLAN SVI у Switch Engine, але не можуть промаршрутизувати жодного пакета в сусідній VLAN?',
          a: 'У EXOS/Switch Engine призначення IP-адреси (`configure vlan X ipaddress ...`) вмикає лише локальну доступність для керування комутатором. Транзитна між-VLAN маршрутизація лишається вимкненою, доки ви явно не виконаєте `enable ipforwarding vlan X`.',
          difficulty: 'Senior'
        },
        {
          q: 'Яка критична семантична відмінність відрізняє файл політики `.pol` у Switch Engine від списку доступу Cisco IOS у кінці списку правил?',
          a: 'Cisco IOS ACL закінчуються **неявним `deny ip any any`**, тоді як файли політик `.pol` у Switch Engine закінчуються **неявним `permit`**, якщо внизу не дописано явний завершальний блок `deny`! До того ж редагування `.pol` на флеші не застосовується в ASIC TCAM до запуску `check policy` та `refresh policy <name>`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: перевірка `enable ipforwarding`, кільця стеку та оновлення `.pol` політик',
        objectives: [
          'Продемонструвати відмову транзиту при вимкненому `ipforwarding` та відновлення після ввімкнення.',
          'Перевірити синтаксис `.pol` через `check policy` та лічильники спрацювань.'
        ],
        steps: [
          'Налаштуйте `USERS_100` (`10.100.0.1/24`) без `enable ipforwarding`, звірте пінг до SVI проти пінгу за OSPF-аплінк, потім увімкніть `ipforwarding` і повторіть тест.',
          'Напишіть `edge_iot.pol` із лічильником `deny` та явним фінальним `permit`, виконайте `check policy edge_iot`, підключіть на `USERS_100` ingress і перевірте `show access-list counter`.'
        ]
      }
    },
    {
      title: 'Switch Engine SummitStack / Universal Stacking, routing OSPF/BGP, listy ACL `.pol` i Port Security',
      designBrief: 'Obsługuj topologie Switch Engine SummitStack/Universal Stacking, uruchamiaj L3 `ipforwarding` z OSPF/BGP w VR-Default, twórz deterministyczne pliki `.pol` i egzekwuj limit uczenia MAC (`limit-learning`).',
      overview: 'W warstwach dostępu i dystrybucji **Switch Engine** łączy do 8 przełączników (`5320`/`5420`/`5520`) w jedną płaszczyznę sterowania przez **SummitStack / Universal Stacking**, trasuje między VLAN-ami w Virtual Routers (`VR-Default` lub własne VR) po OSPF i BGP oraz filtruje ruch w TCAM za pomocą tekstowych plików **`.pol`** zamiast numerowanych list IOS. Znajomość nieoczywistych ustawień domyślnych — jak wymóg `enable ipforwarding` per VLAN dla routingu, `check policy` przed `refresh policy` oraz pierścieniowe łączenie `slot:port` — eliminuje ciche dziury w routingu i rozpady stosu.',
      keyConcepts: [
        {
          term: 'Architektura SummitStack / Universal Stacking',
          detail: 'Przełączniki uniwersalne (`5320`/`5420`/`5520`) konwertują dedykowane porty QSFP28/SFP+ na łącza stosu (`enable stacking-support` + `configure stacking node-address <mac> slot-number <1-8>`). Zawsze spinaj stos w zamknięty **pierścień** (`1->2->3->1`), wyznacz dwa węzły z `master-capability on` (Primary + Backup) i uzgadniaj adresy MAC przed włączeniem zamienników.'
        },
        {
          term: 'Virtual Routers (`VR-Default`) i `enable ipforwarding`',
          detail: 'Nadanie adresu IP na VLAN (`configure vlan DATA ipaddress 10.10.10.1/24`) otwiera dostęp do samego przełącznika, **ale NIE włącza routingu tranzytowego**! Musisz jawnie uruchomić `enable ipforwarding vlan DATA`, zanim Switch Engine zacznie trasować między VLAN-ami i ogłaszać podsieć w OSPF/BGP.'
        },
        {
          term: 'Pliki ACL `.pol` (`vi`, `check policy`, `refresh policy`)',
          detail: 'Trwałe listy ACL w Switch Engine to pliki ASCII (`corp_edge.pol`) na flashu ze strofami `entry <name> { if { ... } then { permit | deny | qosprofile ... } }`. Zawsze wykonuj `check policy <name>` przed `configure access-list <name> vlan <v> ingress` (oraz `refresh policy <name>` po edycji na żywo), by wyłapać błędy składni lub brak miejsca w TCAM przed zmianą ruchu.'
        },
        {
          term: 'Sprzętowy Port Security (`limit-learning` i Blackhole MAC)',
          detail: 'Ograniczaj nieautoryzowane switche i zalewanie MAC na portach dostępowych przez `configure ports <p> limit-learning <N> action stop-learning|blackhole-mac` (lub `create fdb <mac> vlan <v> blackhole` dla trwałego blokowania).'
        }
      ],
      architectureDetails: [
        'Rozpad stosu i odporność pierścienia: stos spięty liniowo (`1-2-3`, bez kabla zamykającego do `1`) dzieli się na pół przy restarcie lub awarii środkowego węzła. Zawsze zamykaj fizyczny pierścień ORAZ rozkładaj uplinki dual-homed (`sharing`) po różnych slotach (`1:49` i `2:49`).',
        'Domyślne zachowanie OSPF i BGP w EXOS: Switch Engine ustawia typ interfejsu OSPF na `broadcast` na VLAN-ach i NIE rozgłasza sieci podłączonych, dopóki jednocześnie nie działają `enable ipforwarding` ORAZ `configure ospf add vlan <v> area <area>` (z `passive` na VLAN-ach klientów!). Dla BGP stosuj jawne `route-map` lub prefix-list filtrujące ogłoszenia eBGP.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed nałożeniem `.pol` na zarządzanie lub uplink upewnij się, że ruch SSH/XIQ/SNMP oraz protokoły kontrolne (`protocol ospf`, TCP `179`) są jawnie dozwolone przed końcowym `deny`, i sprawdź dostępność warstw TCAM (`show access-list meter` / `show hardware-tables`). Uwaga: pliki `.pol` kończą się niejawnym `permit`, jeśli nie dopiszesz jawnego `deny-all` na dole!',
        'Deterministyczna procedura wycofania: zachowaj kopię poprzedniego `.pol` (`cp corp_edge.pol corp_edge_bak.pol`) i wykonaj `save configuration pre-acl.cfg` przed podpięciem ACL lub zmianą stosu/OSPF. Jeśli nowy `.pol` blokuje poprawny ruch, natychmiast wycofaj go jednym poleceniem: `unconfigure access-list <name> vlan <vlan> ingress`.'
      ],
      cliTitles: [
        'Weryfikacja Universal Stack, routing OSPF z `ipforwarding` i Port Security',
        'Tworzenie, weryfikacja składni i nakładanie pliku polityki `.pol`'
      ],
      expected: 'Simulated evidence (offline lab model): `show stacking` raportuje `Topology: Ring` w slotach `1–3` z aktywnymi Primary/Backup; `show iproute` wyświetla `10.100.0.0/24` jako `Direct` (`ipforwarding: Enabled`) oraz zdalne trasy OSPF przez `UPLINK_CORE`; `check policy edge_iot` zwraca `Policy check passed`, a `show access-list counter ingress` zlicza trafienia `denied_lateral` na blokowanych próbach RFC 1918.',
      troubleshooting: [
        {
          symptom: 'Hosty w `USERS_100` pingują SVI Switch Engine (`10.100.0.1`), ale nie osiągają żadnej zdalnej podsieci mimo relacji `FULL` w OSPF',
          causes: [
            'Inżynier ustawił `ipaddress 10.100.0.1/24` na `USERS_100`, lecz pominął `enable ipforwarding vlan USERS_100`.',
            'Bez `ipforwarding` Switch Engine traktuje SVI wyłącznie jako interfejs zarządzania sobą i nie trasuje pakietów między VLAN-ami.'
          ],
          resolution: [
            'Uruchom `show vlan USERS_100 detail` albo `show ipconfig`, potwierdzając `IP Forwarding: Disabled`.',
            'Wykonaj `enable ipforwarding vlan USERS_100` i zweryfikuj w `show iproute`, że sieć została dodana do routingu tranzytowego i OSPF.'
          ]
        },
        {
          symptom: 'Zmodyfikowany plik `.pol` nie wpływa na ruch albo `configure access-list` zgłasza błędy składni/TCAM',
          causes: [
            'Zmieniono `edge_iot.pol` na flashu bez wywołania `refresh policy edge_iot`.',
            'Wyczerpano warstwę TCAM lub nieobsługiwane pole nie przeszło `check policy`.'
          ],
          resolution: [
            'Wykonaj najpierw `check policy edge_iot` w celu walidacji składni i dopasowania do TCAM, a potem `refresh policy edge_iot` oraz sprawdź liczniki w `show access-list`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego hosty mogą bez problemu pingować SVI VLAN-u w Switch Engine, a mimo to nie przekierują ani jednego pakietu między VLAN-ami?',
          a: 'W EXOS/Switch Engine przypisanie adresu IP (`configure vlan X ipaddress ...`) uruchamia jedynie lokalną osiągalność zarządczą przełącznika. Routing tranzytowy między VLAN-ami pozostaje wyłączony aż do jawnego wykonania `enable ipforwarding vlan X`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jaka kluczowa różnica semantyczna dzieli plik polityki `.pol` w Switch Engine od listy ACL Cisco IOS na samym dole zestawu reguł?',
          a: 'Listy Cisco IOS kończą się **niejawnym `deny ip any any`**, podczas gdy pliki `.pol` w Switch Engine kończą się **niejawnym `permit`**, o ile na dole nie dopiszesz jawnego wpisu `deny`! Ponadto zmiany pliku `.pol` na flashu nie wchodzą do TCAM przed wykonaniem `check policy` i `refresh policy <name>`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja `enable ipforwarding`, pierścienia stosu i odświeżania polityk `.pol`',
        objectives: [
          'Zademonstrować brak tranzytu przy wyłączonym `ipforwarding` i odzyskanie po jego włączeniu.',
          'Sprawdzić składnię `.pol` przez `check policy` oraz liczniki trafień.'
        ],
        steps: [
          'Skonfiguruj `USERS_100` (`10.100.0.1/24`) bez `enable ipforwarding`, porównaj ping do SVI z pingiem za uplink OSPF, po czym włącz `ipforwarding` i powtórz test.',
          'Utwórz `edge_iot.pol` z regułą zliczającą `deny` i jawnym końcowym `permit`, sprawdź `check policy edge_iot`, podepnij na `USERS_100` ingress i zbadaj `show access-list counter`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-exos-recovery-troubleshooting',
    {
      title: 'Switch Engine BootROM: відновлення пароля/конфіга, Failsafe, запобіжники ELRP і діагностика CPU',
      designBrief: 'Відновлюйте заблоковані комутатори Switch Engine через BootROM без знищення конфігів на флеші, керуйте акаунтом Failsafe, виключайте транки з блокування ELRP та ізолюйте CPU punt шторми.',
      overview: 'Коли команда успадковує недокументовані шафи Switch Engine або стикається з високим CPU від петлі/контрольного шторму, швидкість відновлення залежить від володіння BootROM та телеметрією процесів. На відміну від одного `confreg` ROMMON, Switch Engine поєднує **завантаження BootROM `config none`**, опційний аварійний обліковий запис **Failsafe**, активне придушення петель **ELRP** та модульну інспекцію POSIX-процесів (`epm`, `top`, `show cpu-utilization`, `dos-protect`). Помилковий запуск ELRP без виключень аплінків або стирання флешу в BootROM перетворює дрібні інциденти на багатогодинний ребілд.',
      keyConcepts: [
        {
          term: 'Відновлення пароля і конфігурації через BootROM `config none`',
          detail: 'Переривання буту по консолі (`пробіл` під час зворотного відліку, `9600 8N1` на старому Summit або `115200 8N1` на Universal `5320`/`5420`/`5520`/`5720`) переводить у `Bootrom>`. Команда `config none` чисто завантажує комутатор із дефолтним логіном (`admin`/пустий пароль) БЕЗ видалення збережених `.cfg` на флеші — даючи змогу прочитати/зберегти бекап або відредагувати `.cfg` перед `use configuration <file>.cfg`.'
        },
        {
          term: 'Акаунт Failsafe і блокування відновлення пароля для безпеки',
          detail: 'Switch Engine має вбудований аварійний обліковий запис `failsafe` (або апаратну політику захисту у 32.x+/33.x) і підтримує `disable failsafe-account` / пароль на BootROM для STIG/PCI. Завжди документуйте політику `BootROM` і `disable configuration-recovery` перед відправленням ЗІП-замін на віддалені майданчики!'
        },
        {
          term: 'Запобіжник виключення транків у ELRP (`exclude <uplinks>`)',
          detail: 'Налаштовуючи `configure elrp-client periodic <vlan> ports all ... disable-port`, НІКОЛИ не пропускайте `exclude <uplink/ISC/stack ports>`! Без `exclude` петля за некерованим настільним хабом змусить ELRP погасити сам аплінк комутатора — відключивши весь поверх замість одного стола.'
        },
        {
          term: 'Модульна діагностика CPU і буферних перенаправлень (`epm`)',
          detail: 'Оскільки Switch Engine запускає ізольовані user-space демони під `epm`, команди `show cpu-utilization` / `top` / `show process` миттєво вказують винуватця навантаження CPU: `exvlan`/`fdb` (флапінг MAC/петля), `rtmgr`/`ospf` (перерахунок маршрутів), `snmpd` (агресивний NMS polling) або `dos-protect` (ARP/IP punt-флуд).'
        }
      ],
      architectureDetails: [
        'Безпечне відновлення пароля (без стирання конфігурації!): якщо ви завантажилися через BootROM `config none`, у ЖОДНОМУ РАЗІ не виконуйте `save configuration` у порожньому стані `config none` — це перезапише `primary.cfg` на флеші пустим файлом! Натомість скопіюйте `primary.cfg` у `recovery_edit.cfg`, виправте рядок `configure account admin encrypted ...`, виконайте `use configuration recovery_edit.cfg` та `reboot`.',
        'Захист CPU від перенаправлення (`dos-protect` і rate-limits): L2-петля чи ARP-сканування кидає unknown/TTL-expired/broadcast пакети з ASIC в CPU control plane. Поєднуйте `elrp-client` із `enable dos-protect` та апаратним лімітуванням вхідного флуду (`configure ports <edge> rate-limit flood broadcast ...`), щоб крайові аномалії не душили `isc`/`mlag`/`ospf` keepalives.',
        'Передумови та застереження щодо операційних ризиків: швидкість консолі змінилася з `9600` (класичні Summit) на `115200` на Universal Hardware (`5320`/`5420`/`5520`/`5720`) — невірний baud виглядає як мовчазний мертвий порт! Ніколи не запускайте `unconfigure switch all` або `erase configuration` під час скидання пароля і не вмикайте вимкнений ELRP порт (`enable ports <p>`), поки фізична петля не прибрана.',
        'Детермінована процедура відкату: перед змінами `elrp-client`, `dos-protect` або лімітів флуду зробіть `save configuration pre-tshoot.cfg`. Якщо агресивне правило `elrp-client` або `dos-protect` зачепило робочий трафік, виконайте `disable elrp-client` (або приберіть конкретний рядок `configure elrp-client periodic ...`) і поверніть порти після перевірки нуля петльових PDU у `show elrp`.'
      ],
      cliTitles: [
        'Недеструктивне відновлення пароля/конфіга через BootROM і безпечне налаштування ELRP',
        'Неінвазивна діагностика CPU, процесів, буферів та виявлення петель'
      ],
      expected: 'Simulated evidence (offline lab model): `show elrp` підтверджує порти `49-50` у `Excluded Ports`, поки петля на краю блокує лише порт `7` (`disable-port`); `show cpu-utilization` і `show process` показують норму `<15%` CPU після обмеження ARP-флуду в `dos-protect`; `ls` підтверджує збереженість вихідного `primary.cfg` після відновлення `config none`.',
      troubleshooting: [
        {
          symptom: 'Оператор заходить у BootROM `config none` для скидання пароля admin, логіниться, ставить новий пароль, запускає `save configuration` і випадково стирає всі 40 VLAN',
          causes: [
            'Виконання `save configuration` після буту з `config none` перезаписує `primary.cfg` порожньою поточною конфігурацією.'
          ],
          resolution: [
            'Ніколи не запускайте `save configuration` під `config none`! Огляньте `ls` щодо `primary.cfg`/`secondary.cfg`, відновіть із зовнішнього бекапу (`tftp get` / XIQ Config Archive) або лишіть `primary.cfg` недоторканим і виправте лише акаунт перед `use configuration`.'
          ]
        },
        {
          symptom: 'CPU Switch Engine підскакує до 95% (високі `exvlan`/`hal`) і падають сусідства MLAG/OSPF щоразу, коли користувач вмикає настільний міні-комутатор',
          causes: [
            'Широкомовна мікропетля на портах доступу закидає трафік на CPU, оскільки `elrp-client` не був увімкнений (чи без `disable-port`), а `rate-limit flood` / `dos-protect` вимкнені.'
          ],
          resolution: [
            'Перевірте `show ports rxerrors` і `show fdb stats` / `show elrp` для локалізації штормуючого порту доступу; негайно виконайте `disable ports <offending-port>`, далі розгорніть `elrp-client` (з `exclude <uplinks>`) та ліміти широкомовного флуду.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Якщо ви завантажили комутатор Switch Engine через BootROM `config none` для скидання пароля admin, яка одна помилка безповоротно зітре всю конфігурацію?',
          a: 'Виконання `save configuration` під час роботи в режимі `config none`! Оскільки комутатор стартував із порожнім running config, `save configuration` затре `primary.cfg` на флеші порожнечею. Замість цього скопіюйте `primary.cfg` у новий файл або на TFTP/SCP, змініть обліковий запис, задайте `use configuration <fixed>.cfg` і перезавантажтеся.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому команда `configure elrp-client periodic <vlan> ports all ... disable-port` на комутаторі доступу завжди має включати `exclude <uplinks/ISC>`?',
          a: 'Коли за клієнтським портом виникає некерована петля, проба ELRP, відправлена або повернена через надлишковий шлях, може повернутися в сам аплінк-порт — без `exclude` ELRP відключить аплінк самого комутатора, поклавши всю шафу замість одного проблемного настільного порту.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: аудит безпечного відновлення, виключення аплінків ELRP і тріаж CPU',
        objectives: [
          'Перевірити параметри консолі BootROM (`115200 8N1` Universal проти `9600 8N1` legacy) і збереження конфігів.',
          'Налаштувати `elrp-client` з явним `exclude` для аплінків і дослідити `show cpu-utilization` + `show process`.'
        ],
        steps: [
          'Огляньте файли флешу через `ls` і `show switch`, занотувавши точні безпечні кроки `config none` без збереження порожнього конфігу.',
          'Увімкніть `elrp-client` на тестовому VLAN із `ports all ... exclude 49-50`, перевірте `show elrp` та присутність аплінків у списку виключених.',
          'Зафіксуйте базові значення `show cpu-utilization`, `show process` і `show dos-protect`.'
        ]
      }
    },
    {
      title: 'Odzyskiwanie hasła/konfiguracji w BootROM Switch Engine, kontrolki Failsafe, bezpieczniki ELRP i CPU',
      designBrief: 'Odzyskuj zablokowane przełączniki Switch Engine przez BootROM bez niszczenia plików flash, zarządzaj kontem Failsafe, wykluczaj tranki z blokowania ELRP i izoluj burze CPU punt.',
      overview: 'Gdy zespół przejmuje nieudokumentowane szafy Switch Engine albo walczy z wysokim CPU od pętli/burzy kontrolnej, szybkość reakcji zależy od znajomości BootROM i telemetrii procesów. Zamiast jednego `confreg` ROMMON, Switch Engine łączy **rozruch BootROM `config none`**, opcjonalne awaryjne konto **Failsafe**, aktywne wykrywanie pętli **ELRP** i modularną inspekcję procesów POSIX (`epm`, `top`, `show cpu-utilization`, `dos-protect`). Uruchomienie ELRP bez wykluczeń uplinków lub wyczyszczenie flasha w BootROM zmienia drobny incydent w wielogodzinną odbudowę.',
      keyConcepts: [
        {
          term: 'Odzyskiwanie hasła i konfiguracji przez BootROM `config none`',
          detail: 'Przerwanie startu na konsoli szeregowej (`spacja` podczas odliczania, `9600 8N1` na starszym Summit lub `115200 8N1` na Universal `5320`/`5420`/`5520`/`5720`) otwiera `Bootrom>`. Polecenie `config none` uruchamia przełącznik z domyślnym loginem (`admin`/puste) BEZ kasowania zapisanych `.cfg` na flashu — umożliwiając odczyt/backup albo poprawkę `.cfg` przed `use configuration <file>.cfg`.'
        },
        {
          term: 'Konto Failsafe i utwardzona blokada odzyskiwania hasła',
          detail: 'Switch Engine zawiera wbudowane awaryjne konto `failsafe` (lub mechanizm w 32.x+/33.x) i obsługuje `disable failsafe-account` / hasło BootROM dla zgodności STIG/PCI. Zawsze dokumentuj stan ochrony `BootROM` i `disable configuration-recovery` przed wysłaniem zapasowych jednostek na zdalne oddziały!'
        },
        {
          term: 'Bezpiecznik wykluczenia tranków w ELRP (`exclude <uplinks>`)',
          detail: 'Konfigurując `configure elrp-client periodic <vlan> ports all ... disable-port`, NIGDY nie pomijaj `exclude <uplink/ISC/stack ports>`! Bez `exclude` pętla za biurkowym switchem potrafi wyzwolić ELRP na uplinku przełącznika — odcinając całe piętro zamiast jednego portu stanowiska.'
        },
        {
          term: 'Modularna diagnostyka CPU i ruchu punt (`epm`)',
          detail: 'Ponieważ Switch Engine uruchamia odizolowane demony pod `epm`, `show cpu-utilization` / `top` / `show process` natychmiast wskazują źródło obciążenia CPU: `exvlan`/`fdb` (flapy MAC/pętla), `rtmgr`/`ospf` (przeliczanie tras), `snmpd` (ciężkie odpytywanie NMS) lub `dos-protect` (zalew ARP/IP punt).'
        }
      ],
      architectureDetails: [
        'Bezpieczne odzyskiwanie hasła (bez kasowania konfiguracji!): po starcie przez BootROM `config none` NIGDY nie wykonuj `save configuration` w pustym stanie `config none` — nadpisze to `primary.cfg` pustą konfiguracją! Zamiast tego skopiuj `primary.cfg` na `recovery_edit.cfg`, zmień linię `configure account admin encrypted ...`, ustaw `use configuration recovery_edit.cfg` i zrestartuj.',
        'Ochrona CPU przed puntowaniem (`dos-protect` i rate-limity): pętla L2 lub skan ARP wypycha ramki unknown/TTL-expired/broadcast z ASIC na CPU control plane. Łącz `elrp-client` z `enable dos-protect` oraz sprzętowym limitowaniem zalewu (`configure ports <edge> rate-limit flood broadcast ...`), by anomalie na brzegu nie zagłodziły `isc`/`mlag`/`ospf`.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: prędkość konsoli zmieniła się z `9600` (stare Summit) na `115200` w Universal Hardware (`5320`/`5420`/`5520`/`5720`) — błędny baud wygląda jak martwa konsola! Nigdy nie wykonuj `unconfigure switch all` ani `erase configuration` przy odzyskiwaniu hasła i nie włączaj zablokowanego przez ELRP portu (`enable ports <p>`) bez usunięcia fizycznej pętli.',
        'Deterministyczna procedura wycofania: wykonaj `save configuration pre-tshoot.cfg` przed zmianą `elrp-client`, `dos-protect` czy limitów flood. Jeśli agresywne reguły zakłócą legalny ruch, wykonaj `disable elrp-client` (lub usuń konkretny wpis `configure elrp-client periodic ...`) i odblokuj porty wybiórczo po potwierdzeniu braku ramek pętli w `show elrp`.'
      ],
      cliTitles: [
        'Nieniszczące odzyskiwanie konfiguracji/hasła przez BootROM oraz bezpieczne wdrożenie ELRP',
        'Nieinwazyjna diagnostyka CPU, procesów, buforów i pętli'
      ],
      expected: 'Simulated evidence (offline lab model): `show elrp` wykazuje `49-50` w `Excluded Ports`, podczas gdy pętla brzegowa wyzwala `disable-port` wyłącznie na porcie `7`; `show cpu-utilization` i `show process` wracają do `<15%` CPU po ograniczeniu ARP w `dos-protect`; `ls` potwierdza nienaruszony oryginalny `primary.cfg` po trybie `config none`.',
      troubleshooting: [
        {
          symptom: 'Operator wchodzi w BootROM `config none`, by zresetować utracone hasło admina, loguje się, ustawia nowe hasło, wpisuje `save configuration` i kasuje wszystkie 40 VLAN-ów',
          causes: [
            'Wykonanie `save configuration` po uruchomieniu z `config none` nadpisuje `primary.cfg` pustą domyślną konfiguracją.'
          ],
          resolution: [
            'Nigdy nie używaj `save configuration` pod `config none`! Sprawdź `ls` pod kątem `primary.cfg`/`secondary.cfg`, odtwórz kopię zewnętrzną (`tftp get` / XIQ Config Archive) albo zostaw `primary.cfg` nietknięty i popraw samo konto przed `use configuration`.'
          ]
        },
        {
          symptom: 'CPU Switch Engine skacze do 95% (`exvlan`/`hal`), a sąsiedztwa MLAG/OSPF padają za każdym razem, gdy użytkownik podpina biurkowy mini-switch',
          causes: [
            'Mikropętla rozgłoszeniowa na brzegu punktuje ruch do CPU z powodu wyłączonego `elrp-client` (lub braku `disable-port`) i braku `rate-limit flood` / `dos-protect`.'
          ],
          resolution: [
            'Sprawdź `show ports rxerrors` i `show fdb stats` / `show elrp`, by wskazać port; natychmiast wykonaj `disable ports <offending-port>`, a docelowo wdróż `elrp-client` (z `exclude <uplinks>`) oraz limity zalewu rozgłoszeniowego.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jeśli uruchomisz Switch Engine przez BootROM `config none`, by odzyskać hasło admina, jaki jeden błąd nieodwracalnie skasuje całą konfigurację przełącznika?',
          a: 'Wykonanie `save configuration` podczas pracy w trybie `config none`! Ponieważ system wystartował z pustym running config, `save configuration` nadpisze `primary.cfg` na flashu pustą konfiguracją. Zamiast tego skopiuj `primary.cfg` do nowego pliku lub przez TFTP/SCP, edytuj konto, zastosuj `use configuration <fixed>.cfg` i zrestartuj.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `configure elrp-client periodic <vlan> ports all ... disable-port` na przełączniku dostępowym zawsze musi zawierać `exclude <uplinks/ISC>`?',
          a: 'Przy pętli w dół portu abonenckiego sonda ELRP wysłana lub zawrócona ścieżkami zapasowymi może wrócić na port uplinku — bez `exclude` ELRP wyłączy sam uplink przełącznika, odcinając całą szafę zamiast pojedynczego portu biurkowego.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt nieniszczącego odzyskiwania, wykluczeń uplinków ELRP i triażu CPU',
        objectives: [
          'Zweryfikować parametry konsoli BootROM (`115200 8N1` Universal vs `9600 8N1` starsze) oraz bezpieczne zachowanie konfiguracji.',
          'Skonfigurować `elrp-client` z jawną listą `exclude` dla uplinków i zinterpretować `show cpu-utilization` + `show process`.'
        ],
        steps: [
          'Sprawdź pliki flasha przez `ls` i `show switch`, dokumentując kroki bezpiecznego `config none` bez nadpisywania flasha pustym configiem.',
          'Włącz `elrp-client` na testowym VLAN-ie z `ports all ... exclude 49-50`, zweryfikuj `show elrp` i obecność uplinków na liście wykluczonych.',
          'Zbierz bazowe odczyty `show cpu-utilization`, `show process` i `show dos-protect`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-voss-spbm-isis-arch',
    {
      title: 'Архітектура Fabric Engine (VOSS) SPBM 802.1aq: магістраль IS-IS, подвійні B-VLAN, B-MAC та Nicknames',
      designBrief: 'Спроєктуйте underlay IEEE 802.1aq / 802.1ah SPBM на Fabric Engine 9.x: унікальні System-ID, B-MAC, 2.5-байтові nicknames, балансування ECT по двох B-VLAN і апаратний імунітет RPFC до петель.',
      overview: 'Extreme **Fabric Engine** (спадщина VOSS) реалізує **Shortest Path Bridging MAC (SPBM, IEEE 802.1aq)** поверх **IEEE 802.1ah Provider Backbone Bridging (MAC-in-MAC)**. Замість окремого IP underlay + BGP EVPN + PIM + STP, SPBM будує все кампусне чи метро-ядро на **одному домені Level-1 IS-IS**, що працює прямо по чистих Layer 2 Ethernet лінках (`NNI`-портах) — потребуючи **нуль IP-адрес на магістральних інтерфейсах фабрики**. Детерміноване адресування System-ID, B-MAC, 2.5-байтових Nickname та парних/непарних ECT B-VLAN є основою безпетльової active-active фабрики.',
      keyConcepts: [
        {
          term: 'Backbone Edge Bridge (BEB) проти Backbone Core Bridge (BCB)',
          detail: '**BEB** стоять на межі фабрики, де клієнтські VLAN/VRF заходять/виходять (`UNI`-порти), інкапсулюючи кадри Ethernet у заголовки 802.1ah MAC-in-MAC. **BCB** знаходяться у Spine/ядрі (`NNI`-порти) та форвардять суто за зовнішнім `B-MAC + B-VLAN` — вивчаючи **нуль клієнтських MAC-адрес** і не вимагаючи жодної тенантної конфігурації!'
        },
        {
          term: 'System-ID, B-MAC (`sys-id`) та 2.5-байтові Nicknames (`x.yy.zz`)',
          detail: 'Кожен вузол SPBM зобов’язаний мати унікальний 6-байтовий IS-IS `system-id` (що безпосередньо слугує його юнікастним **B-MAC**), а також унікальний 20-бітний/2.5-байтовий **Nickname** (`nick-name 1.00.11`, зазвичай кодує Region.Pod.Node). Nickname формує детерміновані **Multicast B-MAC** (`03:xx:yy:zz:<I-SID>`) для дерев BUM та IP-мультикасту.'
        },
        {
          term: 'Подвійні B-VLAN (`4051` / `4052`) і розв’язання нічиїх Equal Cost Tree (ECT)',
          detail: 'IEEE 802.1aq описує 16 алгоритмів ECT для детермінованого розбиття рівновартісних шляхів за Bridge ID. Fabric Engine зазвичай прив’язує **Primary B-VLAN `4051`** (`ect-1`, найменший bridge-ID) та **Secondary B-VLAN `4052`** (`ect-2`, найбільший bridge-ID) у IS-IS. Непарні й парні I-SID розподіляються по цих двох B-VLAN, навантажуючи всі резервні аплінки ядра одночасно.'
        },
        {
          term: 'Апаратний RPFC (Reverse Path Forwarding Check) — імунітет від петель',
          detail: 'Оскільки IS-IS обчислює єдине симетричне дерево найкоротших шляхів для кожного джерельного B-MAC у межах B-VLAN, кожен комутатор програмує апаратні ASIC RPFC фільтри на кожному NNI-порту: якщо кадр від `B-MAC_A` приходить через NNI-порт, який НЕ є найкоротшим шляхом назад до `B-MAC_A`, ASIC миттєво відкидає його — повністю прибираючи STP із фабрики.'
        },
        {
          term: 'SPBM Ethertype (`0x8100` проти `0x88a8`) та запас Jumbo MTU',
          detail: 'Кампусний Fabric Engine за замовчуванням використовує `spbm ethertype 0x8100` (стандартний 802.1Q B-VLAN тег) або `0x88a8` (802.1ad S-Tag) при проходженні через провайдерські Metro-E комутатори. Оскільки 802.1ah додає **22 байти** (зовнішні DA + SA + B-Tag + I-Tag), встановлюйте NNI MTU >= `1950` (типово `1950` / jumbo `9600`) на всіх фізичних лінках і каналах.'
        }
      ],
      architectureDetails: [
        'Стандарт детермінованої адресації: ніколи не лишайте `nick-name` чи `system-id` автогенерованими випадково у великому кампусі! Стандартизуйте зрозумілу схему типу `manual-area 49.0001`, `nick-name <Site>.<Role>.<Node>` (наприклад, `1.01.01`, `1.01.02` для Core Pair 1; `1.02.11` для Dist Pair 2) та `sys-id`, щоб `show isis spbm unicast-fib` читався як жива карта під час аварій.',
        'Метрики лінків IS-IS та симетричність шляхів: в EXOS/VOSS явно задавайте симетричні `isis l1-metric <val>` з обох кінців кожного NNI-лінку! Різні метрики на протилежних кінцях одного кабелю ламають припущення симетрії шляхів і провокують апаратні відкидання RPFC.',
        'Передумови та застереження щодо операційних ризиків: перед увімкненням `router isis enable` на новому комутаторі, що входить в активний Fabric Connect домен, переконайтеся у нулі колізій за `system-id` (`sys-id`), `nick-name`, `smlt-virtual-bmac` та збігу `b-vid` (`4051,4052`) + `manual-area` (`49.0001`). Дублікат `nick-name` або `system-id` миттєво дестабілізує LSDB усієї області IS-IS.',
        'Детермінована процедура відкату: тримайте `boot config flags spbm-config-mode` і попередній `config.cfg` збереженими поза пристроєм. Якщо новий NNI-вузол чи зміна метрики викликали шторм LSP або асиметричні дропи, виконайте `no isis enable` на доданому NNI-порту (або `shutdown`), переконайтеся у стабільності `show isis adjacencies` та відновіть збережений `config.cfg`.'
      ],
      cliTitles: [
        'Базовий вузол ядра Fabric Engine (VOSS) SPBM (подвійні B-VLAN, Nickname і NNI)',
        'Перевірка Control Plane SPBM, шляхів ECT, B-MAC FIB і апаратного RPFC'
      ],
      expected: 'Simulated evidence (offline lab model): `show isis adjacencies` показує сусідів Level-1 у стані `UP` на `1/49` та `1/50`; `show isis spbm nick-name` виводить унікальний `1.01.11` без попереджень про дублікати; `show isis spbm unicast-fib vlan 4051` і `4052` підтверджують рознесені найкоротші next-hops через обидва аплінки.',
      troubleshooting: [
        {
          symptom: 'Фізичний лінк між двома Fabric Engine у стані `UP`, проте `show isis adjacencies` порожній або циклічно застрягає в `INIT`',
          causes: [
            'Невідповідність `manual-area` (`49.0001` проти `49.0002`), набору `b-vid` (`4051,4052` проти лише `4051`) або `spbm ethertype` (`0x8100` проти `0x88a8`).',
            'Проміжний провайдерський/L2-комутатор ріже jumbo `>1500B` IS-IS IIH PDU (доповнені до MTU) або блокує multicast MAC `01:80:c2:00:00:14`.'
          ],
          resolution: [
            'Звірте `show isis`, `show isis spbm` і `show isis interface` на обох сусідах щодо `manual-area`, `b-vid` та `ethertype`.',
            'Перевірте `show interfaces gigabitEthernet rx-stats` і наскрізний L2 MTU на проміжному каналі (jumbo >= 1950).'
          ]
        },
        {
          symptom: 'Трафік до одного BEB періодично пропадає, поки `show isis lsdb` фіксує швидке зростання номерів послідовності LSP',
          causes: [
            'Випадковий дублікат `nick-name` (`1.01.11`) або `system-id` на двох комутаторах (типова помилка після клонування золотого шаблону без зміни `nick-name`).'
          ],
          resolution: [
            'Перевірте `show isis spbm nick-name` та `show isis lsdb` для пошуку двох System-ID з однаковим nickname; задайте новому комутатору унікальні `nick-name` та `sys-id` і збережіть конфігурацію.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому NNI-ядро SPBM може проводити тисячі VLAN і сотні VRF без налаштування жодної IP-адреси чи BGP-сесії на магістральних BCB-комутаторах?',
          a: 'SPBM запускає IS-IS нативно на рівні Layer 2 Ethernet, використовуючи B-MAC на базі `system-id` та `B-VLANs` (`4051`/`4052`), а клієнтські сервіси інкапсулює в IEEE 802.1ah MAC-in-MAC (`I-SID`) виключно на граничних BEB. Ядрові BCB дивляться лише на зовнішні `B-MAC + B-VLAN` крізь найкоротші дерева IS-IS — не маючи IP-підмереж underlay, не вивчаючи клієнтські MAC і не потребуючи змін при додаванні сервісів на краю.',
          difficulty: 'Principal'
        },
        {
          q: 'Що ламається у Fabric Engine, якщо проміжний канал Metro-E Layer 2 між двома BEB ріже кадри понад 1518 байтів?',
          a: 'По-перше, пакети IS-IS Hello (IIH) доповнюються до MTU інтерфейсу — при дропі великих IIH сусідство IS-IS не виходить в `UP` (зависає в `INIT`). По-друге, 802.1ah MAC-in-MAC додає 22 байти (`1500B` пакет стає `1540B`+ у дроті), тож повнорозмірні клієнтські кадри тихо губитимуться, доки провайдер не підніме MTU >= `1950` (мінімум `>= 1550`).',
          difficulty: 'Senior'
        },
        {
          q: 'Чому метрики лінків IS-IS (`isis l1-metric`) у SPBM завжди мають задаватися симетрично з обох кінців NNI-каналу?',
          a: 'SPBM застосовує апаратну перевірку RPFC (Reverse Path Forwarding Check), виходячи із симетричності найкоротших шляхів між BEB. Якщо Сторона A має метрику `10`, а Сторона B `100` на тому самому лінку, прямий і зворотний найкоротші шляхи можуть піти різними NNI-портами — і RPFC тихо відкине зворотні MAC-in-MAC кадри.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: підняття дво-B-VLAN SPBM underlay та перевірка симетричних ECT-шляхів',
        objectives: [
          'Налаштувати `spbm`, B-VLANs `4051/4052`, унікальні `nick-name` і без-IP NNI лінки на 3 вузлах Fabric Engine.',
          'Підтвердити роздільні найкоротші шляхи у B-VLAN `4051` і `4052` через `show isis spbm unicast-fib`.'
        ],
        steps: [
          'Розгорніть `spbm`, `vlan create 4051/4052 type spbm-bvlan` і унікальні `nick-name` (`1.01.11`, `1.01.12`, `1.01.13`) у `manual-area 49.0001`.',
          'Увімкніть `isis spbm 1` із симетричним `l1-metric 10` на трикутнику NNI-лінків і перевірте `show isis adjacencies` = `UP`.',
          'Порівняйте `show isis spbm unicast-fib vlan 4051` і `4052`, щоб побачити детерміноване розведення шляхів.'
        ]
      }
    },
    {
      title: 'Architektura Fabric Engine (VOSS) SPBM 802.1aq: szkielet IS-IS, podwójne B-VLAN, B-MAC i Nicknames',
      designBrief: 'Zaprojektuj warstwę underlay IEEE 802.1aq / 802.1ah SPBM na Fabric Engine 9.x: unikalne System-ID, B-MAC, 2.5-bajtowe nickname, równoważenie ECT w dwóch B-VLAN oraz sprzętową ochronę RPFC przed pętlami.',
      overview: 'Extreme **Fabric Engine** (wywodzący się z VOSS) implementuje **Shortest Path Bridging MAC (SPBM, IEEE 802.1aq)** na **IEEE 802.1ah Provider Backbone Bridging (MAC-in-MAC)**. Zamiast osobnego IP underlay + BGP EVPN + PIM + STP, SPBM buduje cały rdzeń kampusu lub sieci metro w **jednej domenie Level-1 IS-IS** działającej bezpośrednio po surowych łączach Ethernet warstwy 2 (`NNI`) — bez **ani jednego adresu IP na rdzeniowych interfejsach fabryki**. Deterministyczna adresacja System-ID, B-MAC, 2.5-bajtowych Nickname oraz nieparzystych/parzystych B-VLAN stanowi fundament bezpętlowej fabryki active-active.',
      keyConcepts: [
        {
          term: 'Backbone Edge Bridge (BEB) vs Backbone Core Bridge (BCB)',
          detail: '**BEB** stoją na obrzeżu fabryki, gdzie VLAN-y i VRF-y klientów wchodzą/wychodzą (`porty UNI`), zamykając ramki w nagłówkach 802.1ah MAC-in-MAC. **BCB** działają w warstwie Spine/rdzenia (`wyłącznie porty NNI`) i przesyłają ruch po zewnętrznym `B-MAC + B-VLAN` — ucząc się **zera klienckich adresów MAC** i nie wymagając konfiguracji dzierżawców!'
        },
        {
          term: 'System-ID, B-MAC (`sys-id`) i 2.5-bajtowe Nicknames (`x.yy.zz`)',
          detail: 'Każdy węzeł SPBM musi mieć unikalny 6-bajtowy `system-id` IS-IS (pełniący jednocześnie rolę jego unicastowego **B-MAC**) oraz unikalny 20-bitowy/2.5-bajtowy **Nickname** (`nick-name 1.00.11`, kodujący np. Region.Pod.Node). Nickname wyznacza deterministyczne **Multicast B-MAC** (`03:xx:yy:zz:<I-SID>`) dla drzew BUM i multicastu IP.'
        },
        {
          term: 'Podwójne B-VLAN (`4051` / `4052`) i rozstrzyganie remisów Equal Cost Tree (ECT)',
          detail: 'IEEE 802.1aq definiuje 16 algorytmów ECT deterministycznie rozbijających ścieżki równego kosztu na podstawie Bridge ID. Fabric Engine mapuje typowo **Primary B-VLAN `4051`** (`ect-1`, niski bridge-ID) i **Secondary B-VLAN `4052`** (`ect-2`, wysoki bridge-ID) w IS-IS. Nieparzyste i parzyste I-SID korzystają z obu B-VLAN równolegle.'
        },
        {
          term: 'Sprzętowy RPFC (Reverse Path Forwarding Check) — odporność na pętle',
          detail: 'Ponieważ IS-IS wyznacza jedno symetryczne drzewo najkrótszych ścieżek dla każdego źródłowego B-MAC w obrębie B-VLAN, przełącznik programuje sprzętowe filtry RPFC w ASIC na portach NNI: ramka od `B-MAC_A` przychodząca na port NNI niebędący najkrótszą ścieżką powrotną do `B-MAC_A` jest natychmiast odrzucana — całkowicie eliminując STP.'
        },
        {
          term: 'Ethertype SPBM (`0x8100` vs `0x88a8`) i zapas Jumbo MTU',
          detail: 'Domyślny kampusowy Fabric Engine używa `spbm ethertype 0x8100` (standardowy tag B-VLAN 802.1Q) lub `0x88a8` (S-Tag 802.1ad) przy przejściu przez sieci Metro-E operatorów. Ponieważ 802.1ah dodaje **22 bajty** (zewnętrzne DA + SA + B-Tag + I-Tag), ustaw NNI MTU >= `1950` (domyślne `1950` / jumbo `9600`) na każdym łączu.'
        }
      ],
      architectureDetails: [
        'Standard deterministycznej adresacji: nigdy nie zostawiaj losowo generowanych `nick-name` czy `system-id` w dużym kampusie! Ustandaryzuj czytelny schemat jak `manual-area 49.0001`, `nick-name <Site>.<Role>.<Node>` (np. `1.01.01`, `1.01.02` dla Core Pair 1; `1.02.11` dla Dist Pair 2) oraz pasujący `sys-id`, aby `show isis spbm unicast-fib` wyglądał jak czytelna mapa topologii.',
        'Metryki łączy IS-IS i symetria ścieżek: zawsze ustawiaj symetryczne `isis l1-metric <val>` po obu stronach każdego łącza NNI! Niezgodne metryki na przeciwnych końcach tego samego kabla łamią symetrię ścieżek i wywołują odrzucenia RPFC.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed włączeniem `router isis enable` na nowym przełączniku dołączającym do żywej domeny Fabric Connect potwierdź brak kolizji `system-id` (`sys-id`), `nick-name`, `smlt-virtual-bmac` oraz zgodność `b-vid` (`4051,4052`) i `manual-area` (`49.0001`). Duplikat `nick-name` lub `system-id` destabilizuje LSDB całego obszaru IS-IS.',
        'Deterministyczna procedura wycofania: przechowuj `boot config flags spbm-config-mode` oraz `config.cfg` sprzed zmiany poza urządzeniem. Jeśli nowy węzeł NNI lub zmiana metryki wywołają burzę LSP albo asymetryczne dropy, wykonaj `no isis enable` na nowym porcie NNI (lub `shutdown`), potwierdź stabilność `show isis adjacencies` i przywróć poprzedni `config.cfg`.'
      ],
      cliTitles: [
        'Bazowa konfiguracja węzła rdzenia Fabric Engine (VOSS) SPBM (podwójne B-VLAN, Nickname i NNI)',
        'Weryfikacja Control Plane SPBM, ścieżek ECT, B-MAC FIB i sprzętowego RPFC'
      ],
      expected: 'Simulated evidence (offline lab model): `show isis adjacencies` wyświetla sąsiadów Level-1 jako `UP` na `1/49` i `1/50`; `show isis spbm nick-name` pokazuje unikalne `1.01.11` bez ostrzeżeń o kolizjach; `show isis spbm unicast-fib vlan 4051` i `4052` potwierdzają rozłączne najkrótsze next-hopy po obu uplinkach.',
      troubleshooting: [
        {
          symptom: 'Dwa przełączniki Fabric Engine mają fizycznie łącze `UP`, lecz `show isis adjacencies` pozostaje puste lub zapętla się w `INIT`',
          causes: [
            'Niezgodne `manual-area` (`49.0001` vs `49.0002`), `b-vid` (`4051,4052` vs samo `4051`) albo `spbm ethertype` (`0x8100` vs `0x88a8`).',
            'Przełącznik pośredni/operatorski obcina pakiety IS-IS IIH powyżej `1500B` (dopełniane do MTU) lub blokuje multicast `01:80:c2:00:00:14` L1 IS-IS.'
          ],
          resolution: [
            'Porównaj `show isis`, `show isis spbm` oraz `show isis interface` po obu stronach pod kątem `manual-area`, `b-vid` i `ethertype`.',
            'Sprawdź `show interfaces gigabitEthernet rx-stats` i przetestuj L2 jumbo MTU (>= 1950) na łączu operatorskim.'
          ]
        },
        {
          symptom: 'Ruch do jednego BEB zanika okresowo, podczas gdy `show isis lsdb` wykazuje gwałtowny wzrost numerów sekwencyjnych LSP',
          causes: [
            'Duplikat `nick-name` (`1.01.11`) lub `system-id` przypadkowo nadany dwóm przełącznikom (często po sklonowaniu złotego configu bez zmiany `nick-name`).'
          ],
          resolution: [
            'Sprawdź `show isis spbm nick-name` i `show isis lsdb` w poszukiwaniu dwóch System-ID zgłaszających ten sam nickname; przypisz nowemu przełącznikowi unikalny `nick-name` i `sys-id` oraz zapisz konfigurację.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego rdzeń NNI SPBM potrafi przenosić tysiące VLAN-ów i setki VRF-ów bez konfigurowania ani jednego adresu IP czy sesji BGP na przełącznikach rdzeniowych BCB?',
          a: 'SPBM uruchamia IS-IS natywnie w warstwie 2 Ethernet z wykorzystaniem B-MAC z `system-id` i `B-VLAN` (`4051`/`4052`), zamykając ruch klientów w IEEE 802.1ah MAC-in-MAC (`I-SID`) wyłącznie na brzegowych BEB. Rdzeniowe BCB patrzą tylko na zewnętrzne `B-MAC + B-VLAN` według najkrótszych drzew IS-IS — nie mając adresacji IP underlay, nie ucząc się klienckich MAC i nie wymagając rekonfiguracji przy dodawaniu usług na brzegu.',
          difficulty: 'Principal'
        },
        {
          q: 'Co przestaje działać w Fabric Engine, jeśli pośrednie łącze operatorskie Metro-E między dwoma BEB odrzuca ramki większe niż 1518 bajtów?',
          a: 'Po pierwsze, ramki IS-IS Hello (IIH) są dopełniane do MTU interfejsu — więc odrzucenie dużych IIH uniemożliwia przejście sąsiedztwa IS-IS do `UP` (zacięcie w `INIT`). Po drugie, 802.1ah MAC-in-MAC dokłada 22 bajty (`1500B` daje `1540B`+ na łączu), przez co pełnowymiarowe ramki klientów cicho giną, dopóki operator nie zwiększy MTU do >= `1950` (minimum `>= 1550`).',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego metryki łączy IS-IS (`isis l1-metric`) muszą być zawsze symetrycznie ustawione po obu stronach każdego łącza NNI w SPBM?',
          a: 'SPBM wymusza w ASIC kontrolę Reverse Path Forwarding Check (RPFC), zakładając symetryczne najkrótsze ścieżki między BEB. Gdy Strona A ma metrykę `10`, a Strona B `100` na tym samym łączu, ścieżki tam i z powrotem mogą obrać różne porty NNI — co powoduje ciche odrzucanie powrotnych ramek MAC-in-MAC przez RPFC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie podwójnego B-VLAN SPBM Underlay i weryfikacja symetrii ścieżek ECT',
        objectives: [
          'Skonfigurować `spbm`, B-VLAN `4051/4052`, unikalne `nick-name` i bezadresowe łącza NNI na 3 węzłach Fabric Engine.',
          'Potwierdzić rozłączne najkrótsze ścieżki w B-VLAN `4051` i `4052` przez `show isis spbm unicast-fib`.'
        ],
        steps: [
          'Wdróż `spbm`, `vlan create 4051/4052 type spbm-bvlan` oraz unikalne `nick-name` (`1.01.11`, `1.01.12`, `1.01.13`) w `manual-area 49.0001`.',
          'Włącz `isis spbm 1` z symetrycznym `l1-metric 10` na trójkącie łączy NNI i potwierdź `show isis adjacencies` = `UP`.',
          'Porównaj `show isis spbm unicast-fib vlan 4051` vs `4052`, potwierdzając deterministyczny podział alternatywnych ścieżek.'
        ]
      }
    }
  );


  regTopic(
    'extreme-voss-uni-nni-l2vsn',
    {
      title: 'Сервіси Fabric Connect: порти UNI проти NNI, архітектура I-SID, C-VLAN UNI та Switched-UNI (T-UNI) L2VSN',
      designBrief: 'Розділяйте фабричні лінки NNI та сервісні підключення UNI, розгортайте C-VLAN L2 VSN із незалежними для кожного майданчика VLAN ID і ізолюйте перехресні VLAN ID на одному BEB через Switched-UNI (ELAN/T-UNI).',
      overview: 'У Fabric Connect фізичні порти виконують суворо одну роль: **NNI (Network-to-Network Interface)** для перенесення IS-IS MAC-in-MAC між комутаторами фабрики, або **UNI (User-to-Network Interface)** для підключення кінцевих вузлів, застарілих комутаторів і точок доступу до 24-бітних сервісів **I-SID**. Тоді як **C-VLAN L2 VSN** (`vlan i-sid`) відображають увесь VLAN комутатора в один I-SID, **Switched-UNI (S-UNI / ELAN) та Transparent Port UNI (T-UNI)** відв’язують пару порт + C-VID від глобальної таблиці VLAN комутатора — дозволяючи двом повністю ізольованим орендарям на сусідніх портах *одного й того самого BEB* використовувати VLAN 100 без жодної локальної комутації між собою.',
      keyConcepts: [
        {
          term: 'Сувора межа NNI проти UNI',
          detail: 'Ніколи не додавайте клієнтські/дані VLAN (`C-VLAN`) безпосередньо на фабричний лінк NNI (`isis spbm 1`)! Порти NNI переносять виключно B-VLAN (`4051/4052`), тоді як порти UNI приймають клієнтські кадри, які вхідні BEB загортають у заголовки `I-SID`. Змішування клієнтських VLAN на портах NNI створює подвійні шляхи форвардингу та витоки STP/MAC.'
        },
        {
          term: '24-бітний простір сервісів I-SID (`1`–`16,777,215`)',
          detail: 'На відміну від 12-бітних VLAN 802.1Q (обмежених 4 094), 24-бітний I-SID дає понад 16 мільйонів ідентифікаторів сервісів. Підприємства стандартизують структуровані діапазони (напр., `100000–199999` для кампусних L2 VSN, `500000–599999` для L3 VSN, `200000+` для ізольованих зон OT/Healthcare). Непарні I-SID автоматично йдуть у Primary B-VLAN `4051`, а парні — у Secondary B-VLAN `4052`!'
        },
        {
          term: 'C-VLAN UNI (`vlan i-sid`) — незалежність VLAN між майданчиками',
          detail: 'Прив’язка `vlan i-sid 100 101000` на BEB у Будівлі-A і `vlan i-sid 250 101000` на BEB у Будівлі-B прозоро об’єднує VLAN 100 і VLAN 250 поверх I-SID `101000`! Локальна нумерація VLAN більше не потребує кампусної перенумерації під час злиттів або консолідації будівель.'
        },
        {
          term: 'Switched-UNI (`elan`) і Transparent Port UNI (`T-UNI`)',
          detail: 'Налаштовуються через `i-sid <id> elan` -> `c-vid <vid> port <slot/port>` (Switched-UNI) або `port <slot/port>` без C-VID (T-UNI, що прозоро пропускає всі теги клієнта / Q-in-Q / кадри L2CP як псевдопровід E-Line/ELAN!). Два клієнти у портах `1/1` (VLAN 10 -> I-SID `20101`) та `1/2` (VLAN 10 -> I-SID `20102`) залишаються повністю ізольованими на тому самому комутаторі.'
        }
      ],
      architectureDetails: [
        'Балансування трафіку за парністю I-SID: оскільки Fabric Engine за замовчуванням призначає **непарні I-SID** до Primary B-VLAN (`4051`), а **парні I-SID** до Secondary B-VLAN (`4052`), розподіл навантаження між резервними шляхами фабрики зводиться до чергування непарних і парних I-SID для високопродуктивних VLAN і VRF.',
        'Прихована безпека ядра (Stealth Core): оскільки MAC-in-MAC ховає MAC-адреси та VLAN клієнтів всередині зовнішніх заголовків B-MAC/B-VLAN, зловмисник всередині Tenant A (`I-SID 101000`), який запускає `traceroute` або L2-сніфінг, ніколи не побачить B-MAC комутаторів ядра, IP керування чи інших орендарів (`I-SID 102000`).',
        'Передумови та застереження щодо операційних ризиків: перед прив’язкою існуючого VLAN до живого I-SID (`vlan i-sid`) перевірте через `show isis spbm i-sid all`, що цільовий I-SID ще не виділений іншому орендарю/VLAN в усій області SPBM! Також пам’ятайте, що прив’язка порту в Switched-UNI (`i-sid ... elan`) вимагає спершу прибрати цей порт/C-VID зі звичайної таблиці `vlan members` — порт не може одночасно прив’язувати той самий `C-VID` і до C-VLAN, і до Switched-UNI.',
        'Детермінована процедура відкату: зафіксуйте `show vlan i-sid` і `show i-sid` перед додаванням або перенесенням крайових прив’язок. Якщо щойно прив’язаний порт UNI потрапив у хибний L2 VSN або порушив локальну комутацію, виконайте `no vlan i-sid <vid>` (для C-VLAN UNI) або `no c-vid <vid> port <slot/port>` під `i-sid <id>` (для Switched-UNI), миттєво відновлюючи точну вихідну ізоляцію без впливу на ядро BCB чи інші I-SID.'
      ],
      cliTitles: [
        'Розгортання C-VLAN L2 VSN проти Switched-UNI (однаковий VLAN для різних орендарів) і Transparent UNI',
        'Інспекція прив’язок C-VLAN I-SID, кінцевих точок Switched-UNI та інтересу віддалених BEB'
      ],
      comparisonTable: {
        title: 'Режими підключення UNI L2 VSN у Fabric Connect',
        headers: ['Режим UNI', 'CLI-конструкція', 'Область на локальному BEB', 'Найкращий корпоративний сценарій'],
        rows: [
          ['C-VLAN UNI', '`vlan i-sid <vid> <isid>`', '1 локальний VLAN комутатора -> 1 глобальний I-SID', 'Стандартні корпоративні кампусні VLAN, маршрутизація SVI/RSMLT'],
          ['Switched-UNI (S-UNI)', '`i-sid <isid> elan` + `c-vid <vid> port <p>`', 'Кожен кортеж `(port, c-vid)` -> незалежний I-SID', 'Перехресні однакові VLAN ID орендарів на спільних мультитенантних BEB'],
          ['Transparent UNI (T-UNI)', '`i-sid <isid> elan` + `port <p>`', 'Увесь фізичний порт / MLT -> 1 глобальний I-SID', 'Операторські E-Line/ELAN, прозора передача Q-in-Q / L2CP']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show vlan i-sid` відображає VLAN `100` на I-SID `101001`; `show i-sid` підтверджує, що прив’язки Switched-UNI `205001` (`1/11` C-VID `50`) і `205002` (`1/12` C-VID `50`) залишаються ізольованими з незалежними таблицями MAC; `show isis spbm i-sid all` підтверджує, що віддалені BEB анонсують відповідний I-SID `101001` поверх B-VLAN `4051`.',
      troubleshooting: [
        {
          symptom: 'На двох віддалених BEB активний VLAN 100 (`show vlan members 100`), проте ARP між Site A та Site B не розв’язується',
          causes: [
            'Site A прив’язав VLAN 100 до I-SID `101001`, тоді як Site B помилково прив’язав VLAN 100 до `101002` (або пропустив `vlan i-sid`).',
            'VLAN 100 існує на Site B, але не має жодного операційно `UP` порту доступу UNI, через що IS-IS пригнічує анонс I-SID.'
          ],
          resolution: [
            'Виконайте локально `show vlan i-sid` на обох BEB і `show isis spbm i-sid all`, щоб перевірити ідентичність значень I-SID та переконатися, що обидва BEB фігурують як активні вузли (`Type: Local/Remote`).'
          ]
        },
        {
          symptom: 'Неможливо прив’язати `c-vid 50 port 1/11` у Switched-UNI (`i-sid 205001 elan`), CLI повертає конфлікт порту/VLAN',
          causes: [
            'Порт `1/11` уже є учасником традиційного C-VLAN 50 (або `Default` VLAN 1 untagged) у локальній таблиці VLAN комутатора.'
          ],
          resolution: [
            'Перевірте `show vlan members port 1/11`, видаліть конфліктне членство в C-VLAN (`vlan members remove 50 1/11` / `tagging tagAll`), після чого налаштуйте Switched-UNI `c-vid 50 port 1/11`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як два орендарі, підключені в порти 1/11 і 1/12 ОДНОГО І ТОГО САМОГО Fabric Engine BEB, можуть обидва використовувати тегований VLAN 50 і не бачити широкомовний трафік одне одного?',
          a: 'Замінивши традиційний `vlan i-sid` на **Switched-UNI (`i-sid <id> elan`)**. Прив’язка `c-vid 50 port 1/11` до `i-sid 205001` і `c-vid 50 port 1/12` до `i-sid 205002` створює повністю окремі L2-контексти форвардингу з ключем `(port, C-VID)` замість глобального VLAN ID комутатора.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Fabric Engine автоматично призначає непарні I-SID у Primary B-VLAN `4051`, а парні I-SID — у Secondary B-VLAN `4052`?',
          a: 'Кожен B-VLAN використовує окремий алгоритм IS-IS ECT (`ect-1` проти `ect-2`) для детермінованого розв’язання однакових за вартістю шляхів. Відображення непарних I-SID на `4051` і парних на `4052` рівномірно розподіляє трафік L2/L3 VSN резервними лінками ядра/spine без ручного інжинірингу трафіку.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Лабораторія: ізоляція перехресного VLAN 50 орендарів через Switched-UNI проти C-VLAN UNI',
        objectives: [
          'Перевірити незалежність C-VLAN між двома BEB (VLAN 100 <-> VLAN 200 поверх спільного I-SID `101001`).',
          'Довести нульовий витік між двома портами Switched-UNI зі спільним `c-vid 50` на одному BEB.'
        ],
        steps: [
          'Налаштуйте `vlan i-sid 100 101001` на BEB-1 і `vlan i-sid 200 101001` на BEB-2; перевірте вивчення MAC і пінг попри різні номери VLAN.',
          'Налаштуйте Switched-UNI `i-sid 205001` (`c-vid 50 port 1/11`) і `i-sid 205002` (`c-vid 50 port 1/12`) на BEB-1; підтвердіть через `show i-sid mac-address-entry`, що MAC-адреси ніколи не перетинаються між `205001` та `205002`.'
        ]
      }
    },
    {
      title: 'Usługi Fabric Connect: porty UNI vs NNI, architektura I-SID, C-VLAN UNI oraz Switched-UNI (T-UNI) L2VSN',
      designBrief: 'Rozdzielaj łącza szkieletowe NNI od przyłączy usługowych UNI, wdrażaj C-VLAN L2 VSN z niezależnymi per lokalizacja numerami VLAN i izoluj nakładające się VLAN ID na tym samym BEB przez Switched-UNI (ELAN/T-UNI).',
      overview: 'W Fabric Connect porty fizyczne pełnią ściśle jedną funkcję: **NNI (Network-to-Network Interface)** przenoszącą IS-IS MAC-in-MAC między przełącznikami szkieletu, albo **UNI (User-to-Network Interface)** wpinającą hosty, starsze switche i punkty dostępowe w 24-bitowe usługi **I-SID**. Podczas gdy **C-VLAN L2 VSN** (`vlan i-sid`) mapuje cały VLAN przełącznika do jednego I-SID, **Switched-UNI (S-UNI / ELAN) i Transparent Port UNI (T-UNI)** odsprzęgają krotkę port + C-VID od globalnej tablicy VLAN przełącznika — pozwalając dwóm w pełni odizolowanym najemcom na sąsiednich portach *tego samego BEB* używać VLAN 100 bez lokalnego mostkowania.',
      keyConcepts: [
        {
          term: 'Ścisła granica NNI vs UNI',
          detail: 'Nigdy nie przypisuj VLAN-ów klienckich (`C-VLAN`) bezpośrednio na łącze szkieletowe NNI (`isis spbm 1`)! Porty NNI przenoszą wyłącznie B-VLAN-y (`4051/4052`), natomiast porty UNI odbierają ramki klienckie, które brzegowe BEB pakują w nagłówki `I-SID`. Mieszanie VLAN-ów klienckich na NNI tworzy podwójne ścieżki przekazywania oraz wycieki STP/MAC.'
        },
        {
          term: '24-bitowa przestrzeń nazw usług I-SID (`1`–`16,777,215`)',
          detail: 'W odróżnieniu od 12-bitowych VLAN-ów 802.1Q (limit 4 094), 24-bitowy I-SID daje ponad 16 milionów identyfikatorów usług. Organizacje standaryzują przejrzyste bloki (np. `100000–199999` dla kampusowych L2 VSN, `500000–599999` dla L3 VSN, `200000+` dla izolowanych stref OT/medycznych). Nieparzyste I-SID trafiają automatycznie na Primary B-VLAN `4051`, a parzyste na Secondary B-VLAN `4052`!'
        },
        {
          term: 'C-VLAN UNI (`vlan i-sid`) — niezależność VLAN między lokalizacjami',
          detail: 'Mapowanie `vlan i-sid 100 101000` na BEB w Budynku-A oraz `vlan i-sid 250 101000` na BEB w Budynku-B płynnie spina VLAN 100 i VLAN 250 poprzez I-SID `101000`! Lokalna numeracja VLAN nie wymaga już renumeracji całego kampusu podczas fuzji czy konsolidacji.'
        },
        {
          term: 'Switched-UNI (`elan`) i Transparent Port UNI (`T-UNI`)',
          detail: 'Definiowane przez `i-sid <id> elan` -> `c-vid <vid> port <slot/port>` (Switched-UNI) lub `port <slot/port>` bez C-VID (T-UNI, przenoszący przezroczyście wszystkie tagi klienta / Q-in-Q / ramki L2CP jak pseudodrut E-Line/ELAN!). Dwóch klientów w portach `1/1` (VLAN 10 -> I-SID `20101`) i `1/2` (VLAN 10 -> I-SID `20102`) pozostaje całkowicie odseparowanych na tym samym przełączniku.'
        }
      ],
      architectureDetails: [
        'Równoważenie ruchu parzystymi/nieparzystymi I-SID: ponieważ Fabric Engine domyślnie przypisuje **nieparzyste I-SID** do Primary B-VLAN (`4051`), a **parzyste I-SID** do Secondary B-VLAN (`4052`), równomierne rozłożenie obciążenia w szkieletach polega na naprzemiennym nadawaniu numerów dla dużych VLAN-ów i VRF-ów.',
        'Bezpieczeństwo Stealth Core: ponieważ MAC-in-MAC ukrywa adresy MAC i VLAN-y klientów wewnątrz zewnętrznych nagłówków B-MAC/B-VLAN, intruz w sieci Tenant A (`I-SID 101000`) uruchamiający `traceroute` lub sniffing L2 nigdy nie zobaczy B-MAC-ów rdzenia, adresów zarządzania ani innych najemców (`I-SID 102000`).',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed przypięciem istniejącego VLAN-u do produkcyjnego I-SID (`vlan i-sid`) potwierdź przez `show isis spbm i-sid all`, że docelowy I-SID nie jest już zajęty przez innego najemcę w obszarze SPBM! Pamiętaj też, że przypięcie portu do Switched-UNI (`i-sid ... elan`) wymaga najpierw usunięcia go z klasycznej tablicy `vlan members` — port nie może jednocześnie wiązać tego samego `C-VID` z C-VLAN i ze Switched-UNI.',
        'Deterministyczna procedura wycofania: zapisz wynik `show vlan i-sid` oraz `show i-sid` przed edycją krawędzi. Jeśli nowo zmapowany port UNI trafi do złego L2 VSN lub zakłóci lokalne przełączanie, wykonaj `no vlan i-sid <vid>` (dla C-VLAN UNI) albo `no c-vid <vid> port <slot/port>` pod `i-sid <id>` (dla Switched-UNI), przywracając natychmiast pierwotną izolację bez wpływu na rdzeń BCB ani inne I-SID.'
      ],
      cliTitles: [
        'Konfiguracja C-VLAN L2 VSN vs Switched-UNI (ten sam VLAN dla wielu najemców) i Transparent UNI',
        'Audyt mapowań C-VLAN I-SID, punktów Switched-UNI oraz zainteresowania zdalnych BEB'
      ],
      comparisonTable: {
        title: 'Tryby podłączenia UNI L2 VSN w Fabric Connect',
        headers: ['Tryb UNI', 'Konstrukcja CLI', 'Zasięg na lokalnym BEB', 'Najlepsze zastosowanie korporacyjne'],
        rows: [
          ['C-VLAN UNI', '`vlan i-sid <vid> <isid>`', '1 lokalny VLAN przełącznika -> 1 globalny I-SID', 'Standardowe kampusowe VLAN-y korporacyjne, routing SVI/RSMLT'],
          ['Switched-UNI (S-UNI)', '`i-sid <isid> elan` + `c-vid <vid> port <p>`', 'Każda para `(port, c-vid)` -> niezależny I-SID', 'Nakładające się numery VLAN różnych najemców na wspólnych BEB'],
          ['Transparent UNI (T-UNI)', '`i-sid <isid> elan` + `port <p>`', 'Cały port fizyczny / MLT -> 1 globalny I-SID', 'Operatorskie E-Line/ELAN, przezroczysty transport Q-in-Q / L2CP']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show vlan i-sid` mapuje VLAN `100` do I-SID `101001`; `show i-sid` potwierdza izolację przypisań Switched-UNI `205001` (`1/11` C-VID `50`) i `205002` (`1/12` C-VID `50`) z osobnymi tablicami MAC; `show isis spbm i-sid all` wykazuje rozgłaszanie I-SID `101001` przez zdalne BEB w B-VLAN `4051`.',
      troubleshooting: [
        {
          symptom: 'Dwa zdalne BEB mają aktywny VLAN 100 (`show vlan members 100`), lecz ARP między Site A i Site B nie przechodzi',
          causes: [
            'Site A zmapował VLAN 100 do I-SID `101001`, a Site B omyłkowo do `101002` (lub pominął `vlan i-sid`).',
            'VLAN 100 istnieje na Site B, ale nie ma żadnego aktywnego (`UP`) portu dostępowego UNI, co wstrzymuje rozgłaszanie I-SID w IS-IS.'
          ],
          resolution: [
            'Sprawdź `show vlan i-sid` na obu BEB oraz `show isis spbm i-sid all`, potwierdzając identyczne wartości I-SID i obecność obu BEB jako aktywnych węzłów (`Type: Local/Remote`).'
          ]
        },
        {
          symptom: 'Nie można podpiąć `c-vid 50 port 1/11` w Switched-UNI (`i-sid 205001 elan`), CLI zwraca konflikt portu/VLAN-u',
          causes: [
            'Port `1/11` należy już do tradycyjnego C-VLAN 50 (lub `Default` VLAN 1 untagged) w lokalnej tablicy VLAN przełącznika.'
          ],
          resolution: [
            'Sprawdź `show vlan members port 1/11`, usuń kolidujące członkostwo C-VLAN (`vlan members remove 50 1/11` / `tagging tagAll`), a następnie skonfiguruj Switched-UNI `c-vid 50 port 1/11`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak dwaj najemcy wpięci do portów 1/11 i 1/12 TEGO SAMEGO Fabric Engine BEB mogą używać tagowanego VLAN 50 bez widzenia swojego ruchu broadcast?',
          a: 'Zastępując tradycyjne `vlan i-sid` przez **Switched-UNI (`i-sid <id> elan`)**. Przypisanie `c-vid 50 port 1/11` do `i-sid 205001` oraz `c-vid 50 port 1/12` do `i-sid 205002` tworzy zupełnie odrębne konteksty przekazywania L2 kluczowane parą `(port, C-VID)` zamiast globalnego ID VLAN-u.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Fabric Engine automatycznie przydziela nieparzyste I-SID do Primary B-VLAN `4051`, a parzyste do Secondary B-VLAN `4052`?',
          a: 'Każdy B-VLAN korzysta z innego algorytmu IS-IS ECT (`ect-1` vs `ect-2`) do rozstrzygania ścieżek równokosztowych. Mapowanie nieparzystych I-SID na `4051` i parzystych na `4052` rozkłada ruch L2/L3 VSN równomiernie po redundantnych łączach rdzenia bez ręcznej inżynierii ruchu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Izolacja nakładającego się VLAN 50 najemców przez Switched-UNI vs C-VLAN UNI',
        objectives: [
          'Zweryfikować niezależność C-VLAN między dwoma BEB (VLAN 100 <-> VLAN 200 na wspólnym I-SID `101001`).',
          'Udowodnić brak wycieku między dwoma portami Switched-UNI dzielącymi `c-vid 50` na jednym BEB.'
        ],
        steps: [
          'Skonfiguruj `vlan i-sid 100 101001` na BEB-1 i `vlan i-sid 200 101001` na BEB-2; zweryfikuj naukę MAC oraz ping mimo różnych numerów VLAN.',
          'Skonfiguruj Switched-UNI `i-sid 205001` (`c-vid 50 port 1/11`) i `i-sid 205002` (`c-vid 50 port 1/12`) na BEB-1; sprawdź w `show i-sid mac-address-entry`, że adresy MAC nie mieszają się między `205001` a `205002`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-voss-l3vsn-ipshortcuts-rsmlt',
    {
      title: 'Fabric Connect L3VSN VRF, Global IP Shortcuts (GRT) проти розподілених шлюзів (RSMLT і DvR)',
      designBrief: 'Коректно обирайте між Global IP Shortcuts (GRT) та ізольованими VRF L3 VSN поверх IS-IS SPBM і проєктуйте active-active шлюзи за замовчуванням на базі RSMLT, VRRP Backup-Master чи Distributed Virtual Routing (DvR).',
      overview: 'Fabric Engine забезпечує маршрутизацію Layer 3 крізь фабрику SPB без запуску OSPF, MPLS LDP чи відбивачів маршрутів MP-BGP у кампусному ядрі. Архітектори обирають між **GRT IP Shortcuts** (одноперехідна маршрутизація найкоротшим шляхом у Global Routing Table) та **L3 VSN** (мультитенантна VRF-маршрутизація з прив’язкою до 24-бітних I-SID у IS-IS TLV). На краю мережі **RSMLT (Routed SMLT)** та **DvR (Distributed Virtual Routing)** перетворюють active/standby шлюзи VRRP на повноцінні active-active локальні рушії форвардингу, щоб маршрутизовані пакети ніколи не робили зайвий гак через міжкомутаторні лінки.',
      keyConcepts: [
        {
          term: 'GRT IP Shortcuts (`spbm 1 ip enable`)',
          detail: 'Вмикає IP-маршрутизацію найкоротшим шляхом безпосередньо крізь фабрику SPBM для Global Routing Table (`VRF 0`). Крайові BEB редистрибують `direct`, static, OSPF або BGP-маршрути в IS-IS (`router isis -> redistribute direct`); ядрові BCB форвардять зовнішній MAC-in-MAC до вихідного BEB B-MAC із декрементом TTL усього на один логічний перехід!'
        },
        {
          term: 'L3 VSN (VRF, прив’язаний до 24-бітного I-SID)',
          detail: 'Зв’язує ізольований VRF (`ip vrf CORP-OT vrfid 10`) із виділеним L3 I-SID (`router vrf CORP-OT -> ipvpn -> i-sid 500010`) і редистрибує маршрути VRF у IS-IS. На відміну від MPLS L3VPN, усередині фабрики **немає ані Route Distinguishers, ані Route Targets, ані міток LDP, ані full mesh iBGP** — один єдиний I-SID ідентифікує VRF усюди.'
        },
        {
          term: 'RSMLT (Routed SMLT) — Active-Active шлюз за замовчуванням',
          detail: 'У двовузловому кластері vIST/SMLT зі спільною підмережею VLAN (`ip rsmlt` + `ip rsmlt holdup-timer`) кожен комутатор вивчає та інсталює SVI IP і MAC партнера локально як активні записи форвардингу. Коли сервер хешується на Peer B, хоча IP його шлюзу належить Peer A (або VRRP Master є Peer A), Peer B **маршрутизує пакет миттєво локально**, не тягнучи його через фабрику до Peer A!'
        },
        {
          term: 'Distributed Virtual Routing (DvR) проти RSMLT і VRRP Backup-Master',
          detail: '**VRRP Backup-Master** підтримує active-active маршрутизацію для одного VIP між 2 пірами SMLT; **RSMLT** синхронізує подвійні IP шлюзів у 2-вузловому кластері SMLT (`rsmlt-edge-support`); **DvR** масштабується за межі двох комутаторів, розгортаючи однаковий **Anycast Gateway IP + Virtual MAC** на десятках DvR Leaf BEB — усуваючи L2-петляння на великих кампусах!'
        }
      ],
      architectureDetails: [
        'Коли обирати GRT IP Shortcuts проти L3 VSN: використовуйте **GRT IP Shortcuts** для плоских корпоративних мереж чи менеджмент/андерлей-сервісів без потреби у VRF-сегментації, бо GRT уникає окремих таблиць на кожен VRF. Обирайте **L3 VSN** скрізь, де політика безпеки вимагає істинної L3-ізоляції зон/орендарів (Corporate vs Guest vs OT/ICS vs PCI/HIPAA) з роздільними таблицями маршрутизації (`show ip route vrf <name>`).',
        'Шаблон між-VRF інспекції / Firewall Chaining: ніколи не зливайте чутливі VRF напряму всередині BEB статичними route-leak правилами, якщо стандарти вимагають stateful-інспекції! Термінуйте кожен L3 VSN I-SID на парі прикордонних BEB, підключених SMLT-транками (`802.1Q` субінтерфейси на VRF) до active/passive пари NGFW (`Palo Alto` / `FortiGate`), пропускаючи кожен між-VRF потік крізь глибоку інспекцію пакетів.',
        'Передумови та застереження щодо операційних ризиків: перед розгортанням L3 VSN або GRT IP Shortcuts переконайтеся, що `spbm 1 ip enable` активовано в `router isis`, перевірте ліміти VRF/L3-маршрутів платформи та наявність `clip` (Circuitless IP loopback) у GRT (`interface loopback 1 -> ip address ...`) як router-id / source IP. Забуття `isis redistribute direct` + `isis redistribute direct enable` у `router vrf` залишає локальні підмережі VRF недосяжними з віддалених BEB навіть при локально `UP` VRF!',
        'Детермінована процедура відкату: збережіть `config.cfg` перед увімкненням `ipvpn` чи правкою `ip rsmlt` / `dvr`. Якщо щойно анонсована підмережа L3 VSN конфліктує з маршрутом GRT або ламає маршрутизацію до NGFW, виконайте `no isis redistribute direct enable` у `router vrf <name>` (або `no ipvpn enable`), миттєво відкликаючи префікс VRF з IS-IS без впливу на L2 VSN або фізичні сусідства.'
      ],
      cliTitles: [
        'Налаштування L3 VSN VRF поверх SPBM та GRT Circuitless IP (CLIP)',
        'Інспекція розповсюдження префіксів L3 VSN, IP Shortcuts і стану RSMLT'
      ],
      comparisonTable: {
        title: 'Порівняння L3-маршрутизації та шлюзів за замовчуванням у Fabric Engine',
        headers: ['Технологія', 'Область / Тенантність', 'Масштабування шлюзу', 'Головна перевага'],
        rows: [
          ['GRT IP Shortcuts', 'Global Routing Table (`VRF 0`)', 'У парі з RSMLT / VRRP', 'Найпростіша L3-маршрутизація фабрики; 1 перехід через SPBM без накладних витрат VRF'],
          ['L3 VSN (`ipvpn`)', 'Мультитенантні VRF (`I-SID` на VRF)', 'У парі з RSMLT / DvR', 'Нуль шаблонного коду BGP/MPLS/RD/RT; ізольовані VRF всередині IS-IS TLV'],
          ['RSMLT', 'Двовузлова пара агрегації vIST/SMLT', 'Active-active 2 шасі на підмережу', 'Усуває L3-петляння (hairpin) через IST/vIST для dual-homed вузлів SMLT'],
          ['DvR (Distributed Virtual Routing)', 'До масштабів кампусних Leaf BEB подів', 'Один Anycast IP/MAC на N leaf-вузлах', 'Локальний шлюз за замовчуванням на кожному DvR leaf; нуль вузького місця в ядрі']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show ip route vrf CORP_PROD` відображає локальну `10.110.0.0/24` (`DIRECT`) і префікси віддалених будівель (`ISIS` через SPBM B-MAC); `show isis spbm ip-unicast-fib id 500010` перелічує маршрути L3 I-SID `500010` до nickname віддалених BEB; `show ip rsmlt` звітує про активний `Peer-IP` і локальний форвардинг `Up` на обох пірах vIST.',
      troubleshooting: [
        {
          symptom: 'L3 VSN `CORP_PROD` створено на обох BEB-1 і BEB-2 з однаковим `i-sid 500010`, проте підмережі `CORP_PROD` на BEB-1 не з’являються у `show ip route vrf CORP_PROD` на BEB-2',
          causes: [
            'Адміністратор налаштував `ipvpn` і `i-sid 500010` усередині `router vrf CORP_PROD`, але пропустив `isis redistribute direct` / `isis redistribute direct enable` (або `router isis -> redistribute direct vrf CORP_PROD`).',
            'VLAN 110 не має жодного активного `UP` порту, через що інтерфейс прямої підмережі лишається в стані protocol-down.'
          ],
          resolution: [
            'Переконайтеся через `show ip interface vrf CORP_PROD`, що VLAN 110 у стані `UP`, далі перевірте `show isis spbm ip-unicast-fib id 500010` та ввімкніть `isis redistribute direct` + `isis redistribute direct enable` у `router vrf`.'
          ]
        },
        {
          symptom: 'Повернення шлюзу або перезавантаження піра в парі RSMLT спричиняє короткі втрати пакетів для хостів, що хешуються на відновлений вузол',
          causes: [
            'Таймер утримання `ip rsmlt` holdup-timer сплив (`default 180s`) до повної збіжності партнера, АБО `rsmlt` забули увімкнути на одному SVI, коли він активний на іншому.'
          ],
          resolution: [
            'Звірте однаковий `ip rsmlt` і `ip rsmlt holdup-timer` (`3600` або `9999` на стабільних vIST-парах) через `show ip rsmlt` на обох комутаторах і перевірте, що `show virtual-ist` у `UP` до виводу вузла.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Fabric Engine L3 VSN реалізує мультитенантну VRF-маршрутизацію без налаштування BGP Route Distinguishers, Route Targets чи міток MPLS?',
          a: 'Замість запуску MP-BGP VPNv4 + LDP поверх IGP андерлея, Fabric Engine прив’язує кожен VRF (`router vrf <name>`) напряму до глобально унікального 24-бітного **I-SID** (`ipvpn -> i-sid <id>`) і кодує IP-префікси VRF усередині IS-IS SPBM TLV. Віддалені BEB з тим самим VRF I-SID напряму імпортують ці префікси й форвардять пакети деревом SPBM B-MAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Поясніть, чому RSMLT усуває паразитний трафік між шасі (hairpin) у кластері vIST/SMLT порівняно зі стандартним active/standby VRRP.',
          a: 'Зі стандартним VRRP (без Backup-Master), якщо нижній комутатор захешує маршрутизований пакет на пір VRRP Backup, той мусить переслати кадр на L2 крізь vIST-лінк до MAC VRRP Master перед маршрутизацією. Із **RSMLT** обидва піри інсталюють SVI IP і MAC партнера у власних апаратних таблицях маршрутизації, тож будь-яке шасі, яке прийняло Ethernet-кадр, одразу локально маршрутизує його до цілі.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Лабораторія: розгортання ізольованого L3 VSN (`CORP_PROD`) зі шлюзами RSMLT Active-Active',
        objectives: [
          'Перевірити ізоляцію VRF між GRT та L3 VSN `i-sid 500010` між двома BEB.',
          'Спостерігати active-active пір-маршрутизацію RSMLT через `show ip rsmlt` і `show isis spbm ip-unicast-fib`.'
        ],
        steps: [
          'Створіть `ip vrf CORP_PROD`, прив’яжіть `vlan 110` (`10.110.0.2/24` на BEB-1, `10.110.0.3/24` на BEB-2) з `ip rsmlt` і звяжіть `ipvpn -> i-sid 500010`.',
          'Увімкніть `isis redistribute direct` і переконайтеся, що `show isis spbm ip-unicast-fib id 500010` відображає віддалені підмережі.',
          'Перевірте, що `show ip route` (GRT) містить НУЛЬ витоків `10.110.0.0/24`, поки `show ip route vrf CORP_PROD` маршрутизує наскрізно.'
        ]
      }
    },
    {
      title: 'Fabric Connect L3VSN VRF, Global IP Shortcuts (GRT) vs rozproszone bramy (RSMLT i DvR)',
      designBrief: 'Wybieraj świadomie między Global IP Shortcuts (GRT) a izolowanymi VRF L3 VSN na bazie IS-IS SPBM i projektuj bramy domyślne active-active z użyciem RSMLT, VRRP Backup-Master lub Distributed Virtual Routing (DvR).',
      overview: 'Fabric Engine dostarcza routing warstwy 3 przez szkielet SPB bez uruchamiania OSPF, MPLS LDP czy reflektorów tras MP-BGP w rdzeniu kampusu. Architekci wybierają między **GRT IP Shortcuts** (najkrótszy jednostopniowy routing w Global Routing Table) a **L3 VSN** (wielodostępny routing VRF powiązany z 24-bitowymi I-SID w TLV IS-IS). Na krawędzi **RSMLT (Routed SMLT)** i **DvR (Distributed Virtual Routing)** zamieniają bramy active/standby VRRP w prawdziwie lokalne mechanizmy active-active, dzięki czemu ruch trasowany nie krąży zbędnie po łączach międzyprzełącznikowych.',
      keyConcepts: [
        {
          term: 'GRT IP Shortcuts (`spbm 1 ip enable`)',
          detail: 'Włącza routing IP po najkrótszej ścieżce bezpośrednio w szkielecie SPBM dla Global Routing Table (`VRF 0`). Brzegowe BEB redystrybuują trasy `direct`, statyczne, OSPF lub BGP do IS-IS (`router isis -> redistribute direct`); rdzeniowe BCB przesyłają zewnętrzny MAC-in-MAC do docelowego BEB B-MAC z dekrementacją TTL o zaledwie jeden logiczny skok!'
        },
        {
          term: 'L3 VSN (VRF powiązany z 24-bitowym I-SID)',
          detail: 'Mapuje odizolowany VRF (`ip vrf CORP-OT vrfid 10`) do dedykowanego L3 I-SID (`router vrf CORP-OT -> ipvpn -> i-sid 500010`) i rozgłasza trasy VRF przez IS-IS. W przeciwieństwie do MPLS L3VPN wewnątrz szkieletu **nie ma Route Distinguishers, Route Targets, etykiet LDP ani pełnej siatki iBGP** — jeden spójny I-SID identyfikuje VRF wszędzie.'
        },
        {
          term: 'RSMLT (Routed SMLT) — brama domyślna Active-Active',
          detail: 'W dwuwęzłowym klastrze vIST/SMLT obsługującym tę samą podsieć VLAN (`ip rsmlt` + `ip rsmlt holdup-timer`) oba przełączniki instalują lokalnie adres IP i MAC SVI partnera jako aktywne wpisy przekazywania. Gdy serwer wyhaszuje ruch na Peer B, mimo że jego brama domyślna należy do Peer A (lub VRRP Masterem jest Peer A), Peer B **trasuje pakiet natychmiast lokalnie**, eliminując przejazd przez łącze vIST!'
        },
        {
          term: 'Distributed Virtual Routing (DvR) vs RSMLT i VRRP Backup-Master',
          detail: '**VRRP Backup-Master** daje active-active dla jednego VIP między 2 węzłami SMLT; **RSMLT** synchronizuje podwójne adresy bram w 2-węzłowym klastrze SMLT (`rsmlt-edge-support`); **DvR** skaluje się poza dwa switche, wdrażając ten sam **Anycast Gateway IP + Virtual MAC** na dziesiątkach przełączników brzegowych DvR Leaf BEB!'
        }
      ],
      architectureDetails: [
        'Kiedy wybrać GRT IP Shortcuts vs L3 VSN: stosuj **GRT IP Shortcuts** w płaskich sieciach firmowych lub do usług zarządzania/underlay niewymagających segmentacji VRF, ponieważ GRT unika utrzymywania wielu tablic. Wybieraj **L3 VSN**, gdy polityka wymaga ścisłej izolacji L3 najemców/stref (Corporate vs Guest vs OT/ICS vs PCI/HIPAA) z oddzielnymi tablicami routingu (`show ip route vrf <name>`).',
        'Wzorzec inspekcji między VRF / Firewall Chaining: nigdy nie łącz wrażliwych VRF-ów statycznym route-leakingiem wewnątrz BEB, jeśli zgodność wymaga inspekcji stanowej! Zamiast tego zakańczaj każdy L3 VSN I-SID na parze brzegowych BEB spiętych trankami SMLT (`802.1Q` subinterfejsy per VRF) z aktywno-pasywną parą NGFW (`Palo Alto` / `FortiGate`), wymuszając przejście każdego przepływu między VRF przez NGFW.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem L3 VSN lub GRT IP Shortcuts sprawdź aktywność `spbm 1 ip enable` pod `router isis`, limity skali VRF/tras platformy oraz istnienie `clip` (Circuitless IP loopback) w GRT (`interface loopback 1 -> ip address ...`) jako router-id / source IP. Pominięcie `isis redistribute direct` + `isis redistribute direct enable` w `router vrf` sprawi, że lokalne podsieci VRF będą nieosiągalne ze zdalnych BEB mimo lokalnego stanu `UP`!',
        'Deterministyczna procedura wycofania: zapisz `config.cfg` przed aktywacją `ipvpn` albo modyfikacją `ip rsmlt` / `dvr`. Jeśli nowo rozgłoszona sieć L3 VSN koliduje z trasą w GRT lub psuje routing NGFW, wykonaj `no isis redistribute direct enable` pod `router vrf <name>` (lub `no ipvpn enable`), wycofując prefiks z IS-IS natychmiastowo bez wpływu na L2 VSN ani sąsiedztwa fizyczne.'
      ],
      cliTitles: [
        'Konfiguracja L3 VSN VRF przez SPBM i GRT Circuitless IP (CLIP)',
        'Audyt dystrybucji prefiksów L3 VSN, IP Shortcuts i stanu RSMLT'
      ],
      comparisonTable: {
        title: 'Porównanie routingu L3 i bram domyślnych w Fabric Engine',
        headers: ['Technologia', 'Zasięg / Najemcy', 'Skalowanie bramy', 'Główna zaleta'],
        rows: [
          ['GRT IP Shortcuts', 'Global Routing Table (`VRF 0`)', 'Z RSMLT / VRRP', 'Najprostszy routing L3 szkieletu; 1 przeskok przez SPBM bez narzutu VRF'],
          ['L3 VSN (`ipvpn`)', 'Wielodostępne VRF (`I-SID` per VRF)', 'Z RSMLT / DvR', 'Brak szablonów BGP/MPLS/RD/RT; odizolowane VRF-y wewnątrz TLV IS-IS'],
          ['RSMLT', 'Dwuwęzłowa para agregacji vIST/SMLT', 'Active-active 2 obudowy na podsieć', 'Eliminuje hairpin L3 przez IST/vIST dla dual-homed węzłów SMLT'],
          ['DvR (Distributed Virtual Routing)', 'Pody brzegowe Leaf BEB całego kampusu', 'Ten sam Anycast IP/MAC na N liściach', 'Lokalna brama domyślna na każdym liściu DvR; brak wąskiego gardła w rdzeniu']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show ip route vrf CORP_PROD` wyświetla lokalną sieć `10.110.0.0/24` (`DIRECT`) oraz zdalne prefiksy budynków (`ISIS` przez SPBM B-MAC); `show isis spbm ip-unicast-fib id 500010` wymienia trasy L3 I-SID `500010` odwzorowane na nicki zdalnych BEB; `show ip rsmlt` raportuje aktywny `Peer-IP` oraz lokalne przekazywanie `Up` na obu węzłach vIST.',
      troubleshooting: [
        {
          symptom: 'L3 VSN `CORP_PROD` istnieje na BEB-1 i BEB-2 z identycznym `i-sid 500010`, lecz podsieci z BEB-1 nie pojawiają się w `show ip route vrf CORP_PROD` na BEB-2',
          causes: [
            'Skonfigurowano `ipvpn` i `i-sid 500010` w `router vrf CORP_PROD`, ale pominięto `isis redistribute direct` / `isis redistribute direct enable` (lub `router isis -> redistribute direct vrf CORP_PROD`).',
            'VLAN 110 nie ma żadnego aktywnego (`UP`) portu, więc interfejs podsieci bezpośredniej pozostaje protocol-down.'
          ],
          resolution: [
            'Sprawdź w `show ip interface vrf CORP_PROD`, że VLAN 110 ma stan `UP`, następnie zweryfikuj `show isis spbm ip-unicast-fib id 500010` i włącz `isis redistribute direct` + `isis redistribute direct enable` w `router vrf`.'
          ]
        },
        {
          symptom: 'Powrót bramy lub restart partnera w parze RSMLT wywołuje krótkie straty pakietów dla hostów hashowanych na podnoszony węzeł',
          causes: [
            'Upłynął `ip rsmlt` holdup-timer (`domyślnie 180s`) zanim partner zakończył konwergencję, ALBO pominęto `rsmlt` na jednym SVI przy włączonym na drugim.'
          ],
          resolution: [
            'Zweryfikuj spójne `ip rsmlt` oraz `ip rsmlt holdup-timer` (`3600` lub `9999` na stabilnych parach vIST) przez `show ip rsmlt` na obu przełącznikach i sprawdź stan `UP` w `show virtual-ist` przed pracami.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Fabric Engine L3 VSN realizuje wielodostępny routing VRF bez konfigurowania BGP Route Distinguishers, Route Targets ani etykiet MPLS?',
          a: 'Zamiast uruchamiania MP-BGP VPNv4 + LDP nad IGP, Fabric Engine przypisuje każdy VRF (`router vrf <name>`) bezpośrednio do unikalnego 24-bitowego **I-SID** (`ipvpn -> i-sid <id>`) i koduje prefiksy IP tego VRF w TLV IS-IS SPBM. Zdalne BEB posiadające ten sam VRF I-SID bezpośrednio importują trasy i przesyłają pakiety drzewem B-MAC SPBM.',
          difficulty: 'Principal'
        },
        {
          q: 'Wyjaśnij, dlaczego RSMLT eliminuje ruch hairpin przez łącze międzywęzłowe w klastrze vIST/SMLT w porównaniu ze zwykłym active/standby VRRP.',
          a: 'W standardowym VRRP (bez Backup-Master), jeśli przełącznik poniżej wyhashuje pakiet trasowany na węzeł VRRP Backup, ten musi go przerzucić w warstwie L2 łączem vIST do MAC-a VRRP Master, zanim nastąpi routing. Z **RSMLT** oba węzły utrzymują SVI IP i MAC partnera w sprzętowych tablicach routingu, dzięki czemu każde chassis odbierające ramkę trasuje ją od razu lokalnie.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Wdrożenie odizolowanego L3 VSN (`CORP_PROD`) z bramami Active-Active RSMLT',
        objectives: [
          'Zweryfikować izolację VRF między GRT a L3 VSN `i-sid 500010` na dwóch węzłach BEB.',
          'Przeanalizować routing partnerski active-active RSMLT w `show ip rsmlt` i `show isis spbm ip-unicast-fib`.'
        ],
        steps: [
          'Utwórz `ip vrf CORP_PROD`, podepnij `vlan 110` (`10.110.0.2/24` na BEB-1, `10.110.0.3/24` na BEB-2) z `ip rsmlt` i ustaw `ipvpn -> i-sid 500010`.',
          'Włącz `isis redistribute direct` i potwierdź w `show isis spbm ip-unicast-fib id 500010` obecność zdalnych podsieci.',
          'Sprawdź, że `show ip route` (GRT) nie zawiera wycieków `10.110.0.0/24`, podczas gdy `show ip route vrf CORP_PROD` zapewnia pełną osiągalność.'
        ]
      }
    }
  );

  regTopic(
    'extreme-voss-smlt-vist-redundancy',
    {
      title: 'Fabric Connect SMLT і Virtual IST (vIST) мультішасійна відмовостійкість проти традиційного MLAG / STP',
      designBrief: 'Замініть виділені фізичні міжкомутаторні транки IST на Virtual IST (vIST) поверх SPBM, налаштуйте спільні SMLT Virtual B-MAC і запобігайте асиметричним blackhole між пірами.',
      overview: 'Щоб підключати сервери, міжмережеві екрани або вузли доступу Switch Engine двома кабелями до ядра Fabric Connect без Spanning Tree, Fabric Engine поєднує **Split MultiLink Trunking (SMLT)** із **Virtual Inter-Switch Trunk (vIST)**. Тоді як застарілий IST (і MLAG на Switch Engine/Arista/Nexus) споживає виділені швидкісні фізичні порти виключно під міжкомутаторний лінк, **vIST** переносить синхронізацію керування й відновлення транзиту віртуально крізь саму фабрику SPBM IS-IS — анонсуючи спільний **SMLT Virtual B-MAC**, щоб верхні BEB штатно балансували потоки між обома пірами SMLT через ECMP.',
      keyConcepts: [
        {
          term: 'Virtual IST (vIST) поверх SPBM проти фізичного IST',
          detail: 'У застарілому VOSS IST два комутатори агрегації потребували окремої прямої пари кабелів MLT (`IST`). У **vIST** конструкція `virtual-ist peer-ip <peer-clip> vlan <ctrl-vlan>` працює поверх SPBM L2 VSN / IS-IS шляху (`spbm 1 smlt-virtual-bmac` + `smlt-peer-system-id`), вивільняючи порти шасі й дозволяючи пірам vIST навіть стояти в різних стійках чи будівлях через резервні шляхи NNI!'
        },
        {
          term: 'Спільний `smlt-virtual-bmac` і `smlt-peer-system-id`',
          detail: 'Обидва піри vIST налаштовують **ідентичний `spbm 1 smlt-virtual-bmac`** (напр., `02:bb:00:00:10:01`, відмінний від фізичних `sys-id` обох комутаторів) і вказують `smlt-peer-system-id` на `sys-id` партнера. Віддалені BEB вивчають підключені через SMLT клієнтські MAC-адреси за цим спільним Virtual B-MAC, розподіляючи трафік порівну на обидва піри!'
        },
        {
          term: 'Узгодження SMLT + LACP (`mlt <id>` + `lacp key`)',
          detail: 'На Fabric Engine транк SMLT використовує `mlt <id> encapsulation dot1q`, `interface mlt <id> -> smlt` (а також `lacp enable` + ідентичні `lacp system-id` / `key` на обох пірах). Переконайтеся, що `mlt <id>` / `smlt-id` і прив’язки VLAN/I-SID повністю збігаються на Peer A та Peer B.'
        },
        {
          term: 'Збій піра, orphan-потоки та ізоляція NNI',
          detail: 'Якщо Peer A втрачає **всі аплінки SPBM NNI**, зберігаючи при цьому піднятими нижні лінки SMLT, виникає ризик blackhole для SMLT/orphan-потоків, якщо `vIST` / детекція втрати NNI або `smlt` не відпрацює перемикання. Розуміння синхронізації MAC через `vIST` і поведінки при падінні `NNI` критично важливе перед виводом піра в обслуговування.'
        }
      ],
      architectureDetails: [
        'Унікальність Virtual B-MAC між різними парами vIST: кожна кластерна пара vIST в одному домені SPBM ЗОБОВ’ЯЗАНА мати глобально унікальний `smlt-virtual-bmac`! Повторне використання `02:bb:00:00:10:01` на двох різних парах розподілу миттєво викликає дублювання IS-IS B-MAC і руйнує форвардинг усієї фабрики.',
        'Зберігайте прямий або рознесений подвійний NNI-зв’язок між пірами vIST: хоча vIST не потребує фізичного `IST` транку, найкраща практика Extreme поєднує два піри vIST напряму щонайменше одним лінком NNI (або двома незалежними шляхами через spine), щоб керування vIST і трафік одиноких (orphan) портів між Peer A та Peer B ішли в 1 хоп без перевантаження spine BCB.',
        'Передумови та застереження щодо операційних ризиків: перед розгортанням vIST/SMLT перевірте `boot config flags spbm-config-mode` / ліцензування SMLT, збіг версій Fabric Engine на обох пірах, доступність `peer-ip` (`CLIP` / control VLAN) через SPBM (`show virtual-ist`) і готовність нижнього Switch Engine/сервера бачити однаковий LACP System ID на обох SMLT-пірах. Ніколи не вимикайте NNI-аплінки на живому пірі vIST, залишаючи порти доступу SMLT увімкненими без перевірки `show smlt mlt` і поведінки LACP.',
        'Детермінована процедура відкату: перед зміною `smlt-virtual-bmac`, `virtual-ist` або `mlt <id>` на робочій парі чисто зніміть навантаження з цільового піра, СПОЧАТКУ вимкнувши його клієнтські SMLT `mlt` порти (переводячи нижній LACP на здорового партнера), або відновіть збережений `config.cfg` на підготовленому пірі перед повторним увімкненням SMLT.'
      ],
      cliTitles: [
        'Fabric Engine vIST поверх SPBM, спільний Virtual B-MAC та SMLT транк (Peer A)',
        'Аудит синхронізації vIST, анонсу Virtual B-MAC і стану SMLT транку'
      ],
      comparisonTable: {
        title: 'Мультішасійна відмовостійкість: Fabric Connect SMLT/vIST проти EXOS MLAG проти Cisco vPC',
        headers: ['Характеристика', 'Fabric Engine SMLT + vIST', 'Switch Engine (EXOS) MLAG', 'Cisco Nexus vPC'],
        rows: [
          ['Міжкомутаторний лінк (ISL)', 'Віртуальний поверх SPBM IS-IS (`vIST`) — виділені порти IST не потрібні', 'Виділений фізичний LACP `ISC` + позасмуговий `alternate-ip`', 'Виділений фізичний `vPC Peer-Link` + `Peer-Keepalive`'],
          ['Вибір шляху до віддаленого ядра', 'Спільний `smlt-virtual-bmac` у IS-IS ECMP', 'Стандартна L2/L3-маршрутизація або STP/LACP на комутатор', 'vPC Primary/Secondary + anycast VTEP (EVPN)'],
          ['Максимум пірів', '2 піри на кластер vIST', '2 піри на пару MLAG', '2 піри на домен vPC'],
          ['Захист від петель', 'Апаратний SPBM RPFC + правила split-horizon SMLT', 'ISC split-horizon + STP/ELRP', 'Правило уникнення петель vPC (заборона peer-link -> vPC leg)']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show virtual-ist` звітує `Status: UP` із `Peer IP: 10.255.252.2` поверх VLAN `4000` (I-SID `104000`); `show smlt mlt` підтверджує `MLT 10 Admin: smlt / Current: smlt`; `show isis spbm unicast-fib` показує спільний Virtual B-MAC `02:bb:00:01:00:01`, досяжний через обидва піри vIST у режимі active-active ECMP.',
      troubleshooting: [
        {
          symptom: 'Одна нога SMLT на нижньому комутаторі доступу Switch Engine пропускає трафік, тоді як друга лишається заблокованою (`Admin: smlt / Current: unresolved`)',
          causes: [
            'Пір `virtual-ist` у стані `DOWN` (розбіжність I-SID у `vlan 4000` або відсутність досяжності `peer-ip`), через що SMLT переходить у стан unresolved / одноканальний режим.',
            'Розбіжність `smlt-virtual-bmac` або переплутаний `smlt-peer-system-id` між Peer A і Peer B.'
          ],
          resolution: [
            'Виконайте `show virtual-ist`, `show isis spbm` і `show smlt mlt` на обох пірах, щоб перевірити `vIST Status: UP`, ідентичний `smlt-virtual-bmac` та взаємний `smlt-peer-system-id`.'
          ]
        },
        {
          symptom: 'Одиночно підключений orphan-сервер у vIST Peer A втрачає зв’язність під час обслуговування NNI на Peer A',
          causes: [
            'Orphan-порт не має другої ноги в Peer B; коли Peer A втрачає свої аплінки SPBM, трафік на Peer B не може перейти на Peer A без живого шляху NNI/vIST між Peer A та Peer B.'
          ],
          resolution: [
            'Перевірте `show mlt` проти поодиноких портів UNI до виводу Peer A; переведіть критичні сервери на двоканальний LACP SMLT і тримайте прямий резервний NNI-лінк між пірами vIST.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Virtual IST (vIST) прибирає потребу у виділених фізичних міжкомутаторних транках, обов’язкових для старого IST або Switch Engine MLAG?',
          a: 'Застарілий IST та EXOS MLAG вимагають виділених портів точка-точка суто між двома комутаторами агрегації. Fabric Engine **vIST** встановлює синхронізацію керування поверх IP-інтерфейсу, прив’язаного до SPBM L2 VSN (`virtual-ist peer-ip ... vlan ...`), і водночас анонсує спільний `smlt-virtual-bmac` у IS-IS — тож трафік керування й відновлення йде безпосередньо наявною фабрикою SPBM NNI.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому кожна кластерна пара vIST в одній області IS-IS SPBM повинна мати унікальний `smlt-virtual-bmac`?',
          a: 'Віддалені BEB пересилають Ethernet-кадри до будь-якої MAC-адреси за SMLT на адресу `smlt-virtual-bmac` цього кластера. Якщо дві різні пари vIST використають однаковий Virtual B-MAC, IS-IS побудує конфліктні найкоротші дерева до ідентичних B-MAC-цілей, ламаючи маршрутизацію та викликаючи blackhole між кластерами.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: побудова пари vIST на двох BEB зі спільним Virtual B-MAC і перевірка SMLT',
        objectives: [
          'Налаштувати синхронізацію `virtual-ist` поверх SPBM L2 VSN (`vlan 4000` / I-SID `104000`).',
          'Переконатися, що `show smlt mlt` показує `Current: smlt`, і перевірити записи ECMP для спільного Virtual B-MAC.'
        ],
        steps: [
          'Задайте унікальні `sys-id` на Peer A та Peer B, однаковий `smlt-virtual-bmac 02:bb:00:01:00:01` і перехресно вкажіть `smlt-peer-system-id`.',
          'Створіть `vlan 4000` (`i-sid 104000`), увімкніть `virtual-ist peer-ip ... vlan 4000` і перевірте `Status: UP` у `show virtual-ist`.',
          'Налаштуйте `mlt 10` із `smlt` + `lacp enable` на обох пірах і звірте `show smlt mlt` до та після імітації падіння однієї ноги.'
        ]
      }
    },
    {
      title: 'Fabric Connect SMLT i Virtual IST (vIST) — wieloszkieletowa redundancja vs tradycyjne MLAG / STP',
      designBrief: 'Zastąp dedykowane fizyczne tranki międzyprzełącznikowe IST wirtualnym łączem Virtual IST (vIST) w SPBM, skonfiguruj wspólny SMLT Virtual B-MAC i zapobiegaj asymetrycznym czarnym dziurom między partnerami.',
      overview: 'Aby podwójnie podłączać serwery, zapory czy szafy dostępowe Switch Engine do rdzenia Fabric Connect bez Spanning Tree, Fabric Engine wykorzystuje **Split MultiLink Trunking (SMLT)** wraz z **Virtual Inter-Switch Trunk (vIST)**. Podczas gdy starsze IST (oraz EXOS/Arista/Nexus MLAG) zużywa dedykowane szybkie porty fizyczne wyłącznie na łącze między przełącznikami, **vIST** prowadzi synchronizację sterowania i ścieżkę awaryjną wirtualnie przez samą sieć IS-IS SPBM — rozgłaszając wspólny **SMLT Virtual B-MAC**, dzięki czemu górne BEB natywnie równoważą ruch przez ECMP na oba węzły SMLT.',
      keyConcepts: [
        {
          term: 'Virtual IST (vIST) przez SPBM vs fizyczne IST',
          detail: 'W starszym VOSS IST dwa przełączniki agregacji wymagały osobnej bezpośredniej wiązki kabli MLT (`IST`). W **vIST** polecenie `virtual-ist peer-ip <peer-clip> vlan <ctrl-vlan>` działa po ścieżce SPBM L2 VSN / IS-IS (`spbm 1 smlt-virtual-bmac` + `smlt-peer-system-id`), uwalniając porty obudowy i pozwalając węzłom vIST stać nawet w różnych szafach czy budynkach nad redundantnymi łączami NNI!'
        },
        {
          term: 'Wspólny `smlt-virtual-bmac` i `smlt-peer-system-id`',
          detail: 'Oba węzły vIST konfigurują **dokładnie ten sam `spbm 1 smlt-virtual-bmac`** (np. `02:bb:00:00:10:01`, różny od fizycznych `sys-id` obu switchy) oraz wskazują `smlt-peer-system-id` na `sys-id` partnera. Zdalne BEB uczą się MAC-ów klienckich za SMLT pod tym wspólnym Virtual B-MAC, rozdzielając ruch równo na oba węzły!'
        },
        {
          term: 'Uzgodnienie SMLT + LACP (`mlt <id>` + `lacp key`)',
          detail: 'W Fabric Engine trank SMLT korzysta z `mlt <id> encapsulation dot1q`, `interface mlt <id> -> smlt` (oraz `lacp enable` + identyczne `lacp system-id` / `key` po obu stronach). Dopilnuj zgodności `mlt <id>` / `smlt-id` oraz przypisań VLAN/I-SID na Peer A i Peer B.'
        },
        {
          term: 'Awaria partnera, przepływy orphan i izolacja NNI',
          detail: 'Jeśli Peer A straci **wszystkie uplinki SPBM NNI**, utrzymując jednocześnie podniesione porty SMLT w dół, grozi czarną dziurą dla ruchu SMLT/orphan, o ile detekcja utraty NNI/`vIST` lub `smlt` nie wymusi przełączenia. Zrozumienie synchronizacji MAC w `vIST` i zachowania po utracie `NNI` jest kluczowe przed odstawieniem węzła.'
        }
      ],
      architectureDetails: [
        'Unikalność Virtual B-MAC między parami vIST: każda para klastra vIST w tej samej domenie SPBM MUSI posiadać unikalny w skali sieci `smlt-virtual-bmac`! Powielenie `02:bb:00:00:10:01` w dwóch różnych parach dystrybucyjnych natychmiast wywołuje duplikację B-MAC w IS-IS i korupcję przekazywania w całym szkielecie.',
        'Utrzymuj bezpośrednie lub rozdzielone podwójne łącze NNI między węzłami vIST: mimo że vIST nie wymaga starego fizycznego tranku `IST`, dobra praktyka Extreme spina oba węzły vIST co najmniej jednym łączem NNI (lub dwiema rozłącznymi ścieżkami przez spine), aby ruch kontrolny vIST i portów single-homed (orphan) z Peer A do Peer B miał 1 skok bez obciążania BCB rdzenia.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem vIST/SMLT zweryfikuj `boot config flags spbm-config-mode` / licencję SMLT, zgodność wersji Fabric Engine na obu węzłach, osiągalność `peer-ip` (`CLIP` / control VLAN) w SPBM (`show virtual-ist`) oraz obsługę wspólnego LACP System ID po stronie serwera lub Switch Engine. Nigdy nie wyłączaj uplinków NNI na aktywnym węźle vIST zostawiając włączone łącza SMLT bez sprawdzenia `show smlt mlt` i zachowania LACP.',
        'Deterministyczna procedura wycofania: przed zmianą `smlt-virtual-bmac`, `virtual-ist` lub `mlt <id>` na pracującej parze najpierw przekieruj ruch z wybranego węzła wyłączając jego dostępowe porty SMLT `mlt` (przełączając LACP na zdrowego partnera), albo przywróć zapisany `config.cfg` przed ponownym włączeniem SMLT.'
      ],
      cliTitles: [
        'Konfiguracja vIST w Fabric Engine przez SPBM, wspólny Virtual B-MAC i trank SMLT (Peer A)',
        'Audyt synchronizacji vIST, rozgłaszania Virtual B-MAC i stanu tranku SMLT'
      ],
      comparisonTable: {
        title: 'Redundancja wieloobudowowa: Fabric Connect SMLT/vIST vs EXOS MLAG vs Cisco vPC',
        headers: ['Cecha', 'Fabric Engine SMLT + vIST', 'Switch Engine (EXOS) MLAG', 'Cisco Nexus vPC'],
        rows: [
          ['Łącze między przełącznikami (ISL)', 'Wirtualne nad SPBM IS-IS (`vIST`) — bez dedykowanych portów IST', 'Dedykowany fizyczny LACP `ISC` + pozapasmowy `alternate-ip`', 'Dedykowany fizyczny `vPC Peer-Link` + `Peer-Keepalive`'],
          ['Wybór ścieżki ze zdalnego rdzenia', 'Wspólny `smlt-virtual-bmac` w IS-IS ECMP', 'Standardowy routing L2/L3 lub STP/LACP per przełącznik', 'vPC Primary/Secondary + anycast VTEP (EVPN)'],
          ['Maks. liczba partnerów', '2 węzły na klaster vIST', '2 węzły na parę MLAG', '2 węzły na domenę vPC'],
          ['Zapobieganie pętlom', 'Sprzętowe SPBM RPFC + reguły split-horizon SMLT', 'ISC split-horizon + STP/ELRP', 'Reguła unikania pętli vPC (brak forwardu peer-link -> vPC leg)']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show virtual-ist` zwraca `Status: UP` dla `Peer IP: 10.255.252.2` przez VLAN `4000` (I-SID `104000`); `show smlt mlt` potwierdza `MLT 10 Admin: smlt / Current: smlt`; `show isis spbm unicast-fib` wykazuje wspólny Virtual B-MAC `02:bb:00:01:00:01` osiągalny przez oba węzły vIST w active-active ECMP.',
      troubleshooting: [
        {
          symptom: 'Jedna noga SMLT na dolnym przełączniku Switch Engine przesyła ruch, lecz druga pozostaje zablokowana (`Admin: smlt / Current: unresolved`)',
          causes: [
            'Sesja `virtual-ist` jest w stanie `DOWN` (niezgodny I-SID dla `vlan 4000` lub brak osiągalności `peer-ip`), przez co SMLT spada do trybu unresolved/jednonogowego.',
            'Niezgodny `smlt-virtual-bmac` lub zamienione wartości `smlt-peer-system-id` między Peer A i Peer B.'
          ],
          resolution: [
            'Sprawdź `show virtual-ist`, `show isis spbm` oraz `show smlt mlt` na obu węzłach, potwierdzając `vIST Status: UP`, identyczny `smlt-virtual-bmac` i wzajemne `smlt-peer-system-id`.'
          ]
        },
        {
          symptom: 'Jednonogowy serwer orphan wpięty tylko do vIST Peer A traci łączność podczas prac na NNI po stronie Peer A',
          causes: [
            'Port orphan nie posiada drugiej nogi do Peer B; gdy Peer A traci uplinki SPBM, ruch wpadający na Peer B nie ma jak przejść na Peer A bez czynnej ścieżki NNI/vIST między Peer A i Peer B.'
          ],
          resolution: [
            'Zweryfikuj `show mlt` względem pojedynczych portów UNI przed wycofaniem Peer A; zmigruj kluczowe hosty na dwunożny LACP SMLT i zapewnij bezpośrednie redundantne łącze NNI między partnerami vIST.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób Virtual IST (vIST) eliminuje dedykowane kable trankowe między przełącznikami wymagane przez starsze IST lub Switch Engine MLAG?',
          a: 'Klasyczne IST i EXOS MLAG wymagają wydzielonych portów punkt-punkt wyłącznie między dwoma przełącznikami agregacji. Fabric Engine **vIST** nawiązuje synchronizację sterowania po interfejsie IP w SPBM L2 VSN (`virtual-ist peer-ip ... vlan ...`) i rozgłasza w IS-IS wspólny `smlt-virtual-bmac` — ruch kontrolny i awaryjny biegnie wprost przez istniejący szkielet SPBM NNI.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego każda para klastra vIST w tym samym obszarze IS-IS SPBM musi mieć unikalny `smlt-virtual-bmac`?',
          a: 'Zdalne węzły BEB przesyłają ramki Ethernet dla wszystkich MAC-ów za SMLT na adres `smlt-virtual-bmac` tego klastra. Jeśli dwie różne pary vIST otrzymają ten sam Virtual B-MAC, IS-IS wyznaczy sprzeczne najkrótsze drzewa do identycznego celu B-MAC, kierując ruch w złą stronę i tworząc czarne dziury.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Zbudowanie pary vIST na dwóch BEB ze wspólnym Virtual B-MAC i walidacja SMLT',
        objectives: [
          'Uruchomić synchronizację `virtual-ist` nad SPBM L2 VSN (`vlan 4000` / I-SID `104000`).',
          'Potwierdzić w `show smlt mlt` stan `Current: smlt` oraz zbadać wpisy ECMP wspólnego Virtual B-MAC.'
        ],
        steps: [
          'Ustaw unikalne `sys-id` na Peer A i Peer B, przypisz identyczny `smlt-virtual-bmac 02:bb:00:01:00:01` i wzajemnie skonfiguruj `smlt-peer-system-id`.',
          'Utwórz `vlan 4000` (`i-sid 104000`), włącz `virtual-ist peer-ip ... vlan 4000` i potwierdź `Status: UP` w `show virtual-ist`.',
          'Skonfiguruj `mlt 10` z `smlt` + `lacp enable` po obu stronach i zbadaj `show smlt mlt` przed oraz po odpięciu jednej nogi.'
        ]
      }
    }
  );

  regTopic(
    'extreme-voss-spbm-multicast',
    {
      title: 'Fabric Connect IP Multicast поверх SPBM: Zero-PIM дерева SPT, реплікація Tandem проти Head-End',
      designBrief: 'Забезпечуйте субсекундний IP multicast (відеоспостереження CCTV, медична візуалізація, фінансові фіди) у L2 та L3 VSN за допомогою нативних IS-IS SPBM Data I-SID — порівнюючи розгалуження Tandem в ASIC і Head-End реплікацію без PIM-SM чи RP.',
      overview: 'Традиційний корпоративний multicast вимагає складного налаштування **PIM-SM**, **Rendezvous Points (RP)**, **Anycast-RP / MSDP** та таймерів перемикання `RPT -> SPT`, які часто гублять відеокадри під час відмов ядрових лінків. Fabric Connect повністю прибирає PIM із фабрики: вхідні BEB прив’язують активні потоки `(S, G)` до динамічних **Data I-SID** у IS-IS, вихідні BEB приєднуються виключно за наявності IGMP Report від локальних хостів, а IS-IS обчислює оптимальні **Shortest-Path Trees (SPT)** напряму від джерела до зацікавлених отримувачів — із розгалуженням **Tandem Replication** в ASIC ядра або **Head-End Replication** крізь IP/WAN-тунелі.',
      keyConcepts: [
        {
          term: 'Динамічне виділення Data I-SID і сигналізація IS-IS TLV',
          detail: 'Коли відправник починає транслювати `(S, G)` на мультикаст-увімкненому VLAN/VRF на вхідному BEB-A, BEB-A виділяє динамічний Data I-SID (діапазон `16,000,000+`, напр., `16000001`) та розсилає компактний TLV усередині IS-IS, оголошуючи `(S, G) -> Data I-SID`. Ядрові BCB не обробляють PIM — вони лише чекають запиту отримувачів.'
        },
        {
          term: 'IGMP-прунінг на боці отримувача та нативне Shortest-Path Tree',
          detail: 'Тільки тоді, коли клієнт за вихідним BEB-C надсилає IGMPv2/v3 Join (`Report`) для групи `G`, BEB-C анонсує інтерес до цього Data I-SID у IS-IS. Кожен проміжний комутатор програмує апаратні записи multicast FIB (`show isis spbm multicast-fib`) виключно вздовж найкоротшого шляху між BEB-A і BEB-C — нуль зайвого флуду!'
        },
        {
          term: 'Tandem Replication проти Head-End Replication',
          detail: 'У **Tandem Mode** (`multicast-mode tandem`, стандарт для кампусу/LAN) проміжні BCB дублюють пакети апаратно лише в точках розгалуження — витрачаючи **лише одну копію** на спільний ядровий лінк незалежно від кількості отримувачів. У **Head-End Mode** вхідний BEB реплікує окремі unicast-інкапсульовані копії до кожного отримувача (застосовується в L3 Fabric Extend / VXLAN IP-мережах, що не комутують нативні SPB multicast B-MAC).'
        },
        {
          term: 'L2 одно-VLAN проти L3 маршрутизованого SPB Multicast (`mvpn`)',
          detail: 'У межах одного L2 VSN увімкніть `ip igmp snooping` + `ip igmp snoop-spb` (і одного IGMP Snooping Querier) на VLAN. Між різними VLAN (L3 GRT або L3 VSN) увімкніть `ip spb-multicast enable` на SVI VLAN джерела/отримувача та `mvpn` у `router vrf`, щоб IS-IS маршрутизував multicast між підмережами без PIM!'
        }
      ],
      architectureDetails: [
        'Обов’язкова вимога IGMP Querier: попри те що SPBM замінює PIM у ядрі, крайові L2 VLAN досі залежать від активного **IGMP Querier** (`ip igmp snooping-querier` хоча б на одному SVI BEB або виділеній IP-адресі querier) для оновлення таймерів підписок! Без Querier потоки працюють 2–4 хвилини після першого Join і тихо вмирають по тайм-ауту в усій фабриці.',
        'Межове стикування PIM-to-SPB (`PIM-GW`): при підключенні ядра SPBM Fabric Connect до застарілого кампусу Cisco/Aruba PIM-SM або зовнішнього фіду запускайте PIM-SM ЛИШЕ на прикордонному BEB у бік зовнішнього маршрутизатора — прозоро транслюючи зовнішні потоки `(S, G)` у SPBM Data I-SID і назад без розповсюдження PIM у ядро.',
        'Передумови та застереження щодо операційних ризиків: перед увімкненням `spbm 1 multicast enable` у `router isis` перевірте достатність апаратних multicast-ресурсів (`show sys software` / ліміти платформи) та уникайте безконтрольного `unknown-multicast flood` на повільних крайових лінках під час запуску. Перемикання `multicast-mode` між `tandem` та `head-end` короткочасно зачіпає живі дерева під час перепрограмування FIB.',
        'Детермінована процедура відкату: зафіксуйте `show isis spbm multicast-fib` і `show ip igmp group` перед правкою областей multicast. Якщо новий L3 `ip spb-multicast` VLAN спричинив зайву реплікацію через WAN-лінк Fabric Extend, вимкніть `no ip spb-multicast enable` на конкретному крайовому інтерфейсі VLAN або задайте політику доступу IGMP, миттєво обрізавши Data I-SID з WAN без впливу на unicast L2/L3 VSN.'
      ],
      cliTitles: [
        'Увімкнення нативного SPBM Multicast (Tandem Mode), L2 IGMP Querier та L3 VSN MVPN',
        'Перевірка SPBM Multicast Data I-SID, дерев SPT і активних підписок отримувачів'
      ],
      expected: 'Simulated evidence (offline lab model): `show ip igmp sender` фіксує видавця `(10.200.0.50, 239.20.1.10)` із призначеним Data I-SID `16000001`; `show isis spbm multicast-fib` підтверджує, що проміжні BCB програмують гілки форвардингу ЛИШЕ до тих BEB, де `show ip igmp group` показує активних слухачів — забезпечуючи субсекундне відновлення потоку при падінні лінка без жодного стану PIM.',
      troubleshooting: [
        {
          symptom: 'Відеопотік CCTV чисто грає одразу після запуску камери/глядача, але гасне приблизно через ~260 секунд по всій фабриці SPB',
          causes: [
            'На VLAN отримувача чи джерела відсутній активний IGMP Querier (пропущено `ip igmp snoop-querier`), тому перші ініціативні IGMP Report спливають після стандартного Group Membership Interval (260 с).'
          ],
          resolution: [
            'Перевірте `show ip igmp interface`, щоб знайти адресу `Querier`; увімкніть `ip igmp snoop-querier` (і `snoop-querier-addr`) на головному BEB SVI та переконайтеся, що таймери у `show ip igmp group` оновлюються кожні 125 секунд.'
          ]
        },
        {
          symptom: 'Високобітрейтний multicast-потік забиває WAN-лінк L3 Fabric Extend, попри підключення лише одного віддаленого майданчика',
          causes: [
            'Розбіжність реплікації Tandem проти Head-End через L3 Fabric Extend IP-тунелі, АБО численні отримувачі на віддалених майданчиках змусили вхідний вузол робити Head-End дублювання без фільтрації.'
          ],
          resolution: [
            'Перегляньте `show isis spbm multicast-fib` і `show ip igmp group`, щоб побачити підписників Data I-SID; вмикайте `head-end` на обмежених по WAN топологіях лише там, де потрібно, і ставте IGMP group-фільтри на крайових портах UNI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як Extreme Fabric Connect доставляє між-VLAN IP multicast по кампусу без налаштування PIM-SM, Rendezvous Points або MSDP?',
          a: 'Коли вхідний BEB приймає multicast-потік `(S, G)`, він виділяє динамічний Data I-SID (`16M+`) та анонсує його в IS-IS. Віддалені BEB, отримавши IGMP Join, оголошують інтерес до цього Data I-SID назад у IS-IS, завдяки чому SPBM будує апаратні Shortest-Path Trees (SPT) напряму від вхідного BEB до BEB отримувачів у єдиній площині керування IS-IS.',
          difficulty: 'Principal'
        },
        {
          q: 'Коли архітектору слід обрати реплікацію Tandem замість Head-End у SPBM multicast?',
          a: 'Обирайте **Tandem replication** у нативних Ethernet/SPB NNI кампусах, щоб ядрові BCB дублювали кадри в ASIC лише на розгалуженнях — передаючи одну копію на спільний лінк. Обирайте **Head-End replication**, коли розтягуєте SPBM крізь сторонню L3 IP/VXLAN WAN-інфраструктуру (`Fabric Extend`), що не комутує нативні multicast B-MAC SPBM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: запуск Zero-PIM SPBM Multicast і трасування дерева Data I-SID через `l2 tracetree`',
        objectives: [
          'Спостерігати динамічне виділення Data I-SID при старті джерела multicast.',
          'Перевірити вибіркове обрізання SPT та оновлення таймерів `ip igmp snoop-querier`.'
        ],
        steps: [
          'Увімкніть `spbm 1 multicast enable` (`tandem`) у `router isis` та налаштуйте VLAN `200` (`i-sid 102000`) з `ip igmp snooping`, `ip igmp snoop-querier` і `ip spb-multicast enable`.',
          'Запустіть тестового відправника на BEB-1 (`239.20.1.10`) без жодного отримувача й переконайтеся через `show isis spbm multicast-fib`, що зайві віддалені гілки не будуються.',
          'Приєднайте отримувача `239.20.1.10` на BEB-3, перевірте активну гілку в `show isis spbm multicast-fib` і протрасуйте дерево через `l2 tracetree`.'
        ]
      }
    },
    {
      title: 'Fabric Connect IP Multicast w SPBM: drzewa SPT Zero-PIM, replikacja Tandem vs Head-End',
      designBrief: 'Zapewniaj subsekundowy IP multicast (CCTV, obrazowanie medyczne, strumienie finansowe) w L2 i L3 VSN używając natywnych IS-IS SPBM Data I-SID — zestawiając sprzętowe rozgałęzianie Tandem z replikacją Head-End bez PIM-SM ani RP.',
      overview: 'Tradycyjny multicast korporacyjny wymaga złożonej konfiguracji **PIM-SM**, **Rendezvous Points (RP)**, **Anycast-RP / MSDP** oraz przełączania `RPT -> SPT`, które często gubi klatki wideo przy awariach rdzenia. Fabric Connect całkowicie eliminuje PIM ze szkieletu: brzegowe BEB wiążą aktywne strumienie `(S, G)` z dynamicznymi **Data I-SID** w IS-IS, wyjściowe BEB dołączają wyłącznie po otrzymaniu IGMP Report od lokalnych hostów, a IS-IS wyznacza optymalne **Shortest-Path Trees (SPT)** bezpośrednio od źródła do odbiorców — z rozgałęzianiem **Tandem Replication** w ASIC rdzenia lub **Head-End Replication** przez tunele IP/WAN.',
      keyConcepts: [
        {
          term: 'Dynamiczna alokacja Data I-SID i sygnalizacja TLV IS-IS',
          detail: 'Gdy nadawca rozpoczyna transmisję `(S, G)` w VLAN/VRF z włączonym multicastem na wejściowym BEB-A, BEB-A przydziela dynamiczny Data I-SID (zakres `16,000,000+`, np. `16000001`) i rozsyła zwięzły TLV w IS-IS wiążący `(S, G) -> Data I-SID`. Rdzeniowe BCB nie przetwarzają żadnego PIM — czekają jedynie na zainteresowanie odbiorców.'
        },
        {
          term: 'Przycinanie IGMP po stronie odbiorcy i natywne Shortest-Path Tree',
          detail: 'Dopiero gdy host za wyjściowym BEB-C wyśle IGMPv2/v3 Join (`Report`) do grupy `G`, BEB-C ogłasza w IS-IS subskrypcję tego Data I-SID. Każdy przełącznik pośredni programuje sprzętowe wpisy multicast FIB (`show isis spbm multicast-fib`) wyłącznie wzdłuż najkrótszej ścieżki między BEB-A a BEB-C — zero zbędnego zalewania!'
        },
        {
          term: 'Tandem Replication vs Head-End Replication',
          detail: 'W trybie **Tandem Mode** (`multicast-mode tandem`, domyślnym w kampusie/LAN) pośrednie BCB powielają ramki sprzętowo w ASIC tylko na rozwidleniach — przesyłając **jedną kopię** na wspólne łącze rdzenia niezależnie od liczby odbiorców. W trybie **Head-End Mode** wejściowy BEB replikuje osobne kopie unicastowe do każdego odbiorcy (dla sieci L3 Fabric Extend / VXLAN IP nieprzełączających natywnych multicast B-MAC SPB).'
        },
        {
          term: 'L2 w jednym VLAN vs L3 trasowany SPB Multicast (`mvpn`)',
          detail: 'W obrębie jednego L2 VSN włącz `ip igmp snooping` + `ip igmp snoop-spb` (oraz jednego IGMP Snooping Querier) na VLAN-ie. Między różnymi VLAN-ami (L3 GRT lub L3 VSN) włącz `ip spb-multicast enable` na SVI VLAN źródła/odbiorcy oraz `mvpn` w `router vrf`, aby IS-IS trasował multicast bez PIM!'
        }
      ],
      architectureDetails: [
        'Obowiązkowy wymóg IGMP Querier: mimo że SPBM zastępuje PIM w rdzeniu, brzegowe VLAN-y L2 nadal wymagają aktywnego **IGMP Querier** (`ip igmp snooping-querier` na co najmniej jednym SVI BEB lub dedykowanym adresie querier) do podtrzymywania timerów subskrypcji! Bez Queriera strumienie działają przez 2–4 minuty po pierwszym Join i cicho wygasają.',
        'Styk brzegowy PIM-to-SPB (`PIM-GW`): łącząc szkielet SPBM Fabric Connect ze starszym kampusem Cisco/Aruba PIM-SM lub zewnętrznym źródłem, uruchamiaj PIM-SM WYŁĄCZNIE na granicznym BEB od strony zewnętrznego routera — konwertując strumienie `(S, G)` do/z Data I-SID SPBM bez wpuszczania PIM do rdzenia.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed włączeniem `spbm 1 multicast enable` pod `router isis` upewnij się co do zasobów multicastowych ASIC (`show sys software` / limity platformy) i nie zostawiaj otwartego `unknown-multicast flood` na wolnych łączach krawędziowych. Zmiana `multicast-mode` między `tandem` a `head-end` chwilowo wpływa na działające drzewa podczas przeprogramowania FIB.',
        'Deterministyczna procedura wycofania: zapisz stan `show isis spbm multicast-fib` oraz `show ip igmp group` przed zmianami zakresu multicast. Jeśli nowy VLAN `ip spb-multicast` wywoła niechciany ruch po łączu WAN Fabric Extend, wyłącz `no ip spb-multicast enable` na konkretnym SVI lub dodaj politykę dostępu IGMP, natychmiast przycinając Data I-SID z WAN bez zakłócania L2/L3 VSN unicast.'
      ],
      cliTitles: [
        'Włączenie natywnego SPBM Multicast (Tandem Mode), L2 IGMP Querier i L3 VSN MVPN',
        'Weryfikacja SPBM Multicast Data I-SID, drzew SPT oraz aktywnych subskrypcji odbiorców'
      ],
      expected: 'Simulated evidence (offline lab model): `show ip igmp sender` rejestruje nadawcę `(10.200.0.50, 239.20.1.10)` z przydzielonym Data I-SID `16000001`; `show isis spbm multicast-fib` potwierdza, że pośrednie BCB tworzą odgałęzienia TYLKO w stronę BEB zgłaszających aktywnych słuchaczy w `show ip igmp group` — zapewniając subsekundowe przełączenie po awarii łącza przy zerowym stanie PIM.',
      troubleshooting: [
        {
          symptom: 'Obraz z kamer CCTV działa płynnie zaraz po starcie, lecz gaśnie po ok. ~260 sekundach w całym szkielecie SPB',
          causes: [
            'Brak aktywnego IGMP Querier w VLAN-ie odbiorcy lub nadawcy (pominięto `ip igmp snoop-querier`), więc początkowe raporty IGMP wygasają po upływie domyślnego Group Membership Interval (260 s).'
          ],
          resolution: [
            'Sprawdź `show ip igmp interface` pod kątem adresu `Querier`; włącz `ip igmp snoop-querier` (i `snoop-querier-addr`) na głównym SVI BEB oraz potwierdź odświeżanie timerów w `show ip igmp group` co 125 sekund.'
          ]
        },
        {
          symptom: 'Strumień multicast o dużym bitrate wysyca łącze WAN L3 Fabric Extend mimo subskrypcji tylko z jednej zdalnej lokalizacji',
          causes: [
            'Niezgodność trybu Tandem vs Head-End na tunelach IP L3 Fabric Extend ALBO wielokrotni odbiorcy wymusili replikację Head-End na wejściu bez filtrowania.'
          ],
          resolution: [
            'Sprawdź `show isis spbm multicast-fib` i `show ip igmp group`, by namierzyć subskrybentów Data I-SID; stosuj `head-end` w topologiach ograniczonych pasmem WAN wyłącznie tam gdzie trzeba oraz wymuszaj polityki grup IGMP na portach UNI.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak Extreme Fabric Connect dostarcza między-VLAN-owy IP multicast w kampusie bez konfigurowania PIM-SM, Rendezvous Points czy MSDP?',
          a: 'Gdy wejściowy BEB odbierze strumień `(S, G)`, przydziela dynamiczny Data I-SID (`16M+`) i rozgłasza go w IS-IS. Zdalne BEB otrzymujące IGMP Join ogłaszają zwrotnie zainteresowanie tym Data I-SID w IS-IS, co pozwala SPBM zaprogramować sprzętowe drzewa najkrótszych ścieżek (SPT) bezpośrednio od źródłowego BEB do BEB odbiorców w jednej płaszczyźnie IS-IS.',
          difficulty: 'Principal'
        },
        {
          q: 'Kiedy architekt powinien wybrać replikację Tandem zamiast Head-End w SPBM multicast?',
          a: 'Wybierz **Tandem replication** w natywnych kampusach Ethernet/SPB NNI, by rdzeniowe BCB powielały ramki w ASIC wyłącznie na rozwidleniach — wysyłając po jednej kopii na każde łącze szkieletu. Wybierz **Head-End replication**, gdy rozciągasz SPBM przez zewnętrzną infrastrukturę WAN IP/VXLAN warstwy 3 (`Fabric Extend`), która nie przełącza natywnie multicastowych B-MAC SPBM.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie Zero-PIM SPBM Multicast i śledzenie drzewa Data I-SID przez `l2 tracetree`',
        objectives: [
          'Zaobserwować dynamiczny przydział Data I-SID w momencie startu nadawcy multicast.',
          'Potwierdzić selektywne przycinanie SPT oraz odświeżanie timerów `ip igmp snoop-querier`.'
        ],
        steps: [
          'Włącz `spbm 1 multicast enable` (`tandem`) w `router isis` i skonfiguruj VLAN `200` (`i-sid 102000`) z `ip igmp snooping`, `ip igmp snoop-querier` i `ip spb-multicast enable`.',
          'Uruchom testowego nadawcę na BEB-1 (`239.20.1.10`) bez odbiorców i sprawdź w `show isis spbm multicast-fib`, że nie powstają zbędne zdalne gałęzie.',
          'Dołącz odbiorcę `239.20.1.10` na BEB-3, sprawdź aktywną gałąź w `show isis spbm multicast-fib` i prześledź drzewo poleceniem `l2 tracetree`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-voss-fabric-attach-extend',
    {
      title: 'Fabric Attach (FA) динамічна сигналізація на краю та Fabric Extend (FE) L2/L3 поверх IP/WAN VXLAN',
      designBrief: 'Автоматизуйте прив’язку VLAN-до-I-SID на комутаторах Switch Engine та точках доступу через автентифікований LLDP Fabric Attach і розтягуйте фабрики SPBM поверх стороннього Metro-E чи L3 IP/WAN через VXLAN-тунелі Fabric Extend.',
      overview: 'Extreme вирішує дві найскладніші прикордонні задачі SPB через **Fabric Attach (FA)** і **Fabric Extend (FE)**. **Fabric Attach** усуває ручне налаштування транків VLAN/I-SID у шафах доступу, дозволяючи крайовим комутаторам Switch Engine, Wi-Fi точкам доступу та камерам динамічно сигналізувати потрібні прив’язки `C-VLAN <-> I-SID` через LLDP TLV до верхнього Fabric Engine BEB. **Fabric Extend** розтягує IS-IS фабрику SPBM крізь сторонні не-SPB мережі — або на Layer 2 (`0x88a8` / `0x8100` операторські канали), або всередині **IP/UDP VXLAN-тунелів (`UDP 4789`)** поверх маршрутизованого WAN/MPLS/SD-WAN.',
      keyConcepts: [
        {
          term: 'Ролі Fabric Attach (Server, Proxy, Client) і HMAC-автентифікація',
          detail: 'Верхній Fabric Engine BEB виступає як **FA Server** (`fa` увімкнено на UNI-порті/MLT); проміжний комутатор агрегації Switch Engine — як **FA Proxy**; комутатори доступу/точки доступу — як **FA Client**. Завжди вмикайте `fa message-authentication` (спільний HMAC-ключ) між FA Server і FA Proxy/Client — без автентифікації сторонній ноутбук із підробленими LLDP FA TLV зможе приєднатися до довільного корпоративного I-SID!'
        },
        {
          term: 'Zero-Touch крайове налаштування (`fa` + NetLogin/XIQ NAC)',
          detail: 'Коли камера контролю доступу чи користувач проходить автентифікацію на порту Switch Engine `5420` через 802.1X/MAB (`Policy Profile` VLAN 140 + `I-SID 101400`), комутатор `5420` шле запит LLDP FA Assignment угору. Fabric Engine BEB динамічно створює/прив’язує VLAN 140 до I-SID `101400` на MLT-аплінку — прибираючи ручну обрізку транків!'
        },
        {
          term: 'L2 Fabric Extend проти L3 Fabric Extend (VXLAN-тунелювання)',
          detail: '**L2 Fabric Extend** передає нативні кадри SPBM `0x8100`/`0x88a8` крізь операторський L2 Metro-E канал (`mtu >= 1950`). **L3 Fabric Extend** створює `logical-intf isis <id>` із `dest-ip <remote-beb-ip>` (від GRT `loopback`/маршрутизованого порту), інкапсулюючи кадри SPB MAC-in-MAC у стандартні пакети **IP/UDP VXLAN (`UDP 4789`)** крізь будь-який L3-маршрутизатор, MPLS VPN або IPsec-тунель!'
        },
        {
          term: 'MTU Fabric Extend, фрагментація та застереження щодо QoS',
          detail: 'Огортання Ethernet + 802.1ah MAC-in-MAC (22B) + VXLAN/UDP/IP (50B) додає **~72 байти** накладних витрат інкапсуляції! Поверх стандартних 1500B WAN-лінків ретельно налаштуйте політику фрагментації / DF-біта (`tunnel-source` MTU / TCP MSS clamping на користувацьких шлюзах) або домовтеся з оператором про >= `1600B–1950B` WAN MTU, щоб уникнути тихої втрати великих пакетів.'
        }
      ],
      architectureDetails: [
        'Запобіжник безпеки Fabric Attach: ніколи не розгортайте `fa` без `fa message-authentication` на користувацьких UNI-шафах! Крім того, на критичних портах, де лише точки доступу чи аплінки Switch Engine мають говорити по FA, обмежуйте `fa` конкретними транк-портами, а не робочими місцями, і регулярно перевіряйте `show fa assignment` на несподівані запити.',
        'Ізоляція контрольної площини L3 Fabric Extend: андерлейна IP-адреса для `logical-intf isis` (`tunnel source` -> `dest-ip`) ПОВИННА знаходитися у виділеному маршрутизованому WAN/тунельному VRF або GRT-андерлеї, який **ніколи не редистрибується назад в оверлей SPBM IS-IS** — якщо IP кінця тунелю стане досяжним крізь сам тунель, рекурсивна маршрутизація миттєво обвалить сусідство IS-IS!',
        'Передумови та застереження щодо операційних ризиків: перед розгортанням Fabric Attach перевірте, що LLDP увімкнений глобально на Switch Engine і Fabric Engine, а ключі автентифікації `fa` ідентичні. Перед активацією L3 Fabric Extend через WAN перевірте path MTU (`ping -s 1472` проти `1572` DF) і впевніться, що фаєрвол/ACL пропускає **UDP-порт 4789** (VXLAN) в обидва боки між кінцевими точками BEB.',
        'Детермінована процедура відкату: для відкату нестабільної динамічної прив’язки FA вимкніть `no fa` на конкретному UNI-порті/MLT і поверніть статичні `vlan members add <vid> <port>` + `vlan i-sid`. Для відкату флапаючого WAN-тунелю L3 Fabric Extend виконайте `no isis enable` на інтерфейсі `logical-intf isis <id>`, не зачіпаючи локальні кампусні NNI-інтерфейси.'
      ],
      cliTitles: [
        'Налаштування автентифікованого Fabric Attach (Fabric Engine Server + Switch Engine Client)',
        'Налаштування L3 Fabric Extend (SPBM поверх WAN-тунелю IP/UDP VXLAN)'
      ],
      expected: 'Simulated evidence (offline lab model): `show fa elements` на BEB перелічує нижній комутатор Switch Engine як `FA-Client` (`Auth: Pass`); `show fa assignment` показує VLAN `140 <-> I-SID 101400` у стані `Accepted`. На прикордонному WAN BEB команда `show isis logical-interfaces` підтверджує `logical-intf 1` (`dest-ip 198.51.100.22`) у стані `UP`, утворюючи сусідство Level-1 SPBM поверх UDP 4789.',
      troubleshooting: [
        {
          symptom: 'Крайовий комутатор Switch Engine видно в `show fa elements`, проте `show fa assignment` показує `Rejected` або порожній для VLAN 140',
          causes: [
            'Незбіг `fa authentication-key` або увімкнення `message-authentication` лише з одного боку.',
            'I-SID `101400` уже статично прив’язаний до конфліктного локального VLAN на BEB, або помилково налаштований режим автономного FA-проксі.'
          ],
          resolution: [
            'Перевірте збіг ключа автентифікації (`show fa interface` на VOSS, `show fabric-attach` на EXOS) і переконайтеся, що VLAN 140 не конфліктує з існуючим локальним статичним мапінгом `vlan i-sid`.'
          ]
        },
        {
          symptom: 'Тунель L3 Fabric Extend `logical-intf isis 1` піднімається на мить, а потім безперервно флапає (`INIT <-> UP`) і губить великі потоки даних',
          causes: [
            'Рекурсивна маршрутизація: віддалену IP-адресу кінця тунелю (`198.51.100.22`) випадково редистрибували в оверлей SPBM IS-IS, через що тунель почав маршрутизуватися крізь самого себе!',
            'WAN-фаєрвол блокує UDP `4789` або відкидає фрагментовані >1500B VXLAN-інкапсульовані пакети IS-IS IIH.'
          ],
          resolution: [
            'Повністю виключіть андерлейну підмережу/loopback тунелю з `router isis -> redistribute`, переконайтеся через `show ip route 198.51.100.22` у прямому маршруті через фізичний WAN-шлюз і перевірте WAN UDP 4789 + MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому на UNI-портах Fabric Attach до комутаторів доступу чи точок доступу завжди потрібно вмикати `fa message-authentication`?',
          a: 'За замовчуванням Fabric Attach працює поверх нешифрованих кадрів LLDP. Без HMAC-автентифікації (`fa message-authentication`) неавторизований пристрій, підключений у порт доступу, міг би сформувати підроблені LLDP FA Assignment TLV із запитом прив’язки до привілейованих корпоративних чи OT I-SID (`vlan <-> i-sid`), обходячи статичну сегментацію.',
          difficulty: 'Principal'
        },
        {
          q: 'Що викликає колапс через рекурсивну маршрутизацію на тунелі L3 Fabric Extend VXLAN і як запобігти цьому архітектурно?',
          a: 'Якщо андерлейна IP-адреса призначення тунелю (`198.51.100.22`) випадково редистрибується в оверлей SPBM (`redistribute direct`), то щойно тунель IS-IS піднімається, BEB отримує пріоритетніший оверлейний маршрут до `198.51.100.22` крізь сам тунель — миттєво завалюючи тунель у нескінченну петлю. Завжди ізолюйте андерлейний IP тунелю в окремому VRF або статичному андерлеї, що не редистрибується в SPBM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: перевірка автентифікованої сигналізації Fabric Attach і ізоляції андерлея L3 Fabric Extend',
        objectives: [
          'Спостерігати динамічне приєднання `C-VLAN <-> I-SID` через LLDP FA з HMAC-автентифікацією.',
          'Перевірити сусідство L3 Fabric Extend `logical-intf isis` та захист від рекурсивної маршрутизації.'
        ],
        steps: [
          'Увімкніть `fa` + `fa message-authentication` між MLT на Fabric Engine BEB і клієнтом Switch Engine FA; запросіть `nsi 101400` і переконайтеся, що `show fa assignment` показує `Accepted`.',
          'Зімітуйте незбіг ключа з одного боку, спостерігаючи стан `Rejected` / помилку автентифікації, потім відновіть ідентичні ключі.',
          'Перевірте, що андерлейний маршрут `logical-intf isis 1` (`show ip route <dest-ip>`) іде через фізичний WAN next-hop і відсутній у `show isis spbm ip-unicast-fib`.'
        ]
      }
    },
    {
      title: 'Fabric Attach (FA) dynamiczna sygnalizacja brzegowa i Fabric Extend (FE) L2/L3 przez IP/WAN VXLAN',
      designBrief: 'Zautomatyzuj przypisywanie VLAN-do-I-SID na przełącznikach Switch Engine i punktach dostępowych poprzez uwierzytelniony LLDP Fabric Attach oraz rozciągnij szkielety SPBM po obcym Metro-E lub L3 IP/WAN przez tunele VXLAN Fabric Extend.',
      overview: 'Extreme rozwiązuje dwa najtrudniejsze problemy brzegowe SPB przez **Fabric Attach (FA)** oraz **Fabric Extend (FE)**. **Fabric Attach** eliminuje ręczne przycinanie tranków VLAN/I-SID w szafach dostępowych, pozwalając brzegowym przełącznikom Switch Engine, AP i kamerom zgłaszać wymagane mapowania `C-VLAN <-> I-SID` w LLDP TLV bezpośrednio do nadrzędnego BEB Fabric Engine. **Fabric Extend** rozciąga szkielet IS-IS SPBM przez sieci innych producentów — w warstwie 2 (`0x88a8` / `0x8100` Metro-E) lub w kapsułkowanych tunelach **IP/UDP VXLAN (`UDP 4789`)** po dowolnej trasowanej sieci WAN/MPLS/SD-WAN.',
      keyConcepts: [
        {
          term: 'Role Fabric Attach (Server, Proxy, Client) i uwierzytelnianie HMAC',
          detail: 'Górny BEB Fabric Engine pełni rolę **FA Server** (`fa` włączone na porcie/MLT UNI); pośrednia agregacja Switch Engine działa jako **FA Proxy**; switche dostępowe i AP jako **FA Client**. Zawsze włączaj `fa message-authentication` (wspólny klucz HMAC) między FA Server a FA Proxy/Client — bez uwierzytelnienia nieautoryzowany laptop wysyłający fałszywe ramki LLDP FA mógłby dopiąć się do dowolnego firmowego I-SID!'
        },
        {
          term: 'Bezobsługowe wdrożenie krawędziowe (`fa` + NetLogin/XIQ NAC)',
          detail: 'Gdy kamera kontroli dostępu lub stacja robocza uwierzytelni się na porcie Switch Engine `5420` przez 802.1X/MAB (`Policy Profile` VLAN 140 + `I-SID 101400`), `5420` wysyła w górę żądanie LLDP FA Assignment. BEB Fabric Engine dynamicznie tworzy i podpina VLAN 140 do I-SID `101400` na uplinku MLT — eliminując ręczne utrzymanie list VLAN!'
        },
        {
          term: 'L2 Fabric Extend vs L3 Fabric Extend (tunelowanie VXLAN)',
          detail: '**L2 Fabric Extend** przesyła natywne ramki SPBM `0x8100`/`0x88a8` po operatorskim łączu L2 Metro-E (`mtu >= 1950`). **L3 Fabric Extend** tworzy `logical-intf isis <id>` z `dest-ip <remote-beb-ip>` (ze źródłem z `loopback`/portu L3 w GRT), pakując ramki SPB MAC-in-MAC w standardowe pakiety **IP/UDP VXLAN (`UDP 4789`)** — przechodząc przez dowolny router L3, MPLS VPN czy tunel IPsec!'
        },
        {
          term: 'MTU Fabric Extend, fragmentacja i niuanse QoS',
          detail: 'Nałożenie Ethernet + 802.1ah MAC-in-MAC (22B) + VXLAN/UDP/IP (50B) dodaje **~72 bajty** narzutu! Na standardowych łączach WAN 1500B starannie skonfiguruj politykę fragmentacji / bit DF (`tunnel-source` MTU / przycinanie TCP MSS na bramach) albo uzyskaj od operatora MTU WAN >= `1600B–1950B`, aby uniknąć cichych czarnych dziur dużych ramek.'
        }
      ],
      architectureDetails: [
        'Zabezpieczenie brzegowe Fabric Attach: nigdy nie wdrażaj `fa` bez `fa message-authentication` w szafach dostępnych dla użytkowników! Dodatkowo na wrażliwych portach ogranicz `fa` wyłącznie do wyznaczonych portów uplinkowych AP i Switch Engine zamiast gniazd biurkowych, oraz regularnie kontroluj `show fa assignment` pod kątem nieoczekiwanych żądań.',
        'Izolacja płaszczyzny sterowania L3 Fabric Extend: adres IP warstwy underlay używany przez `logical-intf isis` (`tunnel source` -> `dest-ip`) MUSI należeć do odseparowanego VRF WAN/tunelowego lub underlay GRT, który **nigdy nie jest rozgłaszany z powrotem do nakładki SPBM IS-IS** — jeśli docelowe IP tunelu stanie się osiągalne przez sam tunel, routing rekursywny natychmiast załamie sąsiedztwo IS-IS!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed wdrożeniem Fabric Attach potwierdź globalne uruchomienie LLDP na Switch Engine oraz Fabric Engine i identyczne klucze `fa`. Przed włączeniem L3 Fabric Extend przez WAN przetestuj path MTU (`ping -s 1472` vs `1572` DF) i zweryfikuj, czy zapora/ACL przepuszcza **UDP port 4789** (VXLAN) dwukierunkowo między końcami tuneli BEB.',
        'Deterministyczna procedura wycofania: aby cofnąć niestabilne dynamiczne wiązanie FA, wyłącz `no fa` na danym porcie/MLT UNI i wróć do statycznego `vlan members add <vid> <port>` + `vlan i-sid`. Aby wycofać klapiący tunel WAN L3 Fabric Extend, wykonaj `no isis enable` na `logical-intf isis <id>` bez ruszania lokalnych kampusowych interfejsów NNI.'
      ],
      cliTitles: [
        'Konfiguracja uwierzytelnionego Fabric Attach (Fabric Engine Server + Switch Engine Client)',
        'Konfiguracja L3 Fabric Extend (SPBM przez tunel WAN IP/UDP VXLAN)'
      ],
      expected: 'Simulated evidence (offline lab model): `show fa elements` na BEB wymienia dolny Switch Engine jako `FA-Client` (`Auth: Pass`); `show fa assignment` wykazuje VLAN `140 <-> I-SID 101400` w stanie `Accepted`. Na brzegowym WAN BEB `show isis logical-interfaces` potwierdza `logical-intf 1` (`dest-ip 198.51.100.22`) jako `UP`, utrzymując sąsiedztwo Level-1 SPBM przez UDP 4789.',
      troubleshooting: [
        {
          symptom: 'Przełącznik dostępowy Switch Engine widnieje w `show fa elements`, lecz `show fa assignment` pokazuje `Rejected` lub jest pusty dla VLAN 140',
          causes: [
            'Niezgodny `fa authentication-key` lub włączone `message-authentication` tylko po jednej stronie.',
            'I-SID `101400` jest już statycznie powiązany z kolidującym lokalnym VLAN-em na BEB albo błędnie ustawiono tryb autonomiczny FA proxy.'
          ],
          resolution: [
            'Porównaj klucze uwierzytelniania (`show fa interface` na VOSS, `show fabric-attach` na EXOS) i upewnij się, że VLAN 140 nie koliduje z istniejącym statycznym przypisaniem `vlan i-sid`.'
          ]
        },
        {
          symptom: 'Tunel L3 Fabric Extend `logical-intf isis 1` wstaje na chwilę, po czym ciągle klapie (`INIT <-> UP`) i gubi duże strumienie aplikacji',
          causes: [
            'Routing rekursywny: zdalny adres docelowy tunelu (`198.51.100.22`) został omyłkowo zredystrybuowany do nakładki SPBM IS-IS, przez co tunel próbował trasować się sam przez siebie!',
            'Zapora WAN blokuje UDP `4789` lub odrzuca pofragmentowane >1500B pakiety IS-IS IIH w kapsułkowaniu VXLAN.'
          ],
          resolution: [
            'Wyklucz całkowicie podsieć/loopback underlay tunelu z `router isis -> redistribute`, potwierdź w `show ip route 198.51.100.22` trasę przez fizyczną bramę WAN oraz zweryfikuj WAN UDP 4789 + MTU.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego `fa message-authentication` musi być zawsze włączone na portach UNI Fabric Attach po stronie przełączników dostępowych lub AP?',
          a: 'Domyślnie Fabric Attach opiera się na nieszyfrowanych ramkach LLDP. Bez uwierzytelniania HMAC (`fa message-authentication`) nieuprawnione urządzenie wpięte w gniazdo dostępowe mogłoby spreparować pakiety LLDP FA Assignment TLV, żądając dopięcia do uprzywilejowanych I-SID korporacyjnych lub OT (`vlan <-> i-sid`) z ominięciem statycznej segmentacji.',
          difficulty: 'Principal'
        },
        {
          q: 'Co powoduje załamanie przez routing rekursywny na tunelu VXLAN L3 Fabric Extend i jak mu zapobiegać w architekturze?',
          a: 'Jeśli adres docelowy tunelu w warstwie underlay (`198.51.100.22`) trafi przypadkowo do redystrybucji w nakładce SPBM (`redistribute direct`), to zaraz po podniesieniu tunelu IS-IS przełącznik BEB nauczy się lepszej trasy nakładkowej do `198.51.100.22` przez sam tunel — natychmiast załamując go w pętli. Zawsze izoluj adresację underlay tunelu w osobnym VRF lub statycznym underlay poza redystrybucją do SPBM.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja uwierzytelnionej sygnalizacji Fabric Attach i izolacji underlay L3 Fabric Extend',
        objectives: [
          'Prześledzić dynamiczne dopięcie `C-VLAN <-> I-SID` przez LLDP FA z uwierzytelnianiem HMAC.',
          'Zweryfikować sąsiedztwo L3 Fabric Extend `logical-intf isis` oraz ochronę przed routingiem rekursywnym.'
        ],
        steps: [
          'Włącz `fa` + `fa message-authentication` między MLT na BEB Fabric Engine a klientem Switch Engine FA; zgłoś `nsi 101400` i sprawdź `Accepted` w `show fa assignment`.',
          'Zasymuluj niezgodność klucza po jednej stronie, obserwując stan `Rejected` / błąd auth, a następnie przywróć poprawne klucze.',
          'Potwierdź, że trasa underlay dla `logical-intf isis 1` (`show ip route <dest-ip>`) korzysta z fizycznej bramy WAN i nie widnieje w `show isis spbm ip-unicast-fib`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-campus-to-fabric-migration',
    {
      title: 'Поетапна міграція з застарілого кампусу STP/VLAN до Extreme Fabric Connect із мінімальним простоєм',
      designBrief: 'Виконуйте міграцію без ризикованого «великого вибуху» зі старих ядер STP/MSTP/OSPF/VRRP до Fabric Connect SPBM — контролюючи межі L2-петель, зміну персон Universal Hardware і попідмережне перемикання шлюзів.',
      overview: 'Міграція безперервної лікарні, університету чи заводу 24/7 зі старого Spanning Tree + VLAN + OSPF/VRRP на **Extreme Fabric Connect (SPBM)** не може відбуватися шляхом одномоментної заміни за одну ніч. **Universal Hardware** Extreme (`5420`/`5520`/`5720`/`7520`) і межі **Fabric Attach / C-VLAN UNI** дозволяють поетапний перехід **паралельне ядро + хвильове перенесення доступу та шлюзів**: спершу ізольовано будується ядро SPBM, далі VLAN безпечно зводяться через **один єдиний керований L2-стиковий лінк** (блокуючи потрапляння STP BPDU в SPB), шафи доступу переводяться через FA або зміну персони, і насамкінець L3-шлюзи перемикаються підмережа за підмережею.',
      keyConcepts: [
        {
          term: 'Етап 0: реєстр I-SID / Nickname та аудит STP',
          detail: 'До будь-яких робіт із залізом зафіксуйте авторитетний реєстр IP/VLAN/I-SID (`VLAN 100 -> I-SID 100100`, `VRF CORP -> I-SID 500010`), виділіть унікальні SPBM `nick-name` та `smlt-virtual-bmac` і нанесіть на схему кожен активний STP root, VRRP VIP, DHCP relay (`ip helper`) і одинично підключений пристрій (orphan).'
        },
        {
          term: 'Етап 1: паралельне ядро SPBM і єдине кероване з’єднання L2',
          detail: 'Підніміть нове ядро Fabric Engine `5720`/`7520` SPBM (`B-VLANs 4051/4052`, `vIST`, `SMLT`) паралельно. Підключіть його до старого STP-ядра через **ОДИН єдиний L2 SMLT/MLT стик**, що несе L2 VSN C-VLAN — НІКОЛИ не з’єднуйте старе STP-ядро двома незалежними мостовими лінками з двома окремими SPB BEB одночасно без MSTP/ізоляції петель, інакше SPBM прозоро утворить кампусну петлю!'
        },
        {
          term: 'Етап 2: хвильова міграція шаф доступу (Fabric Attach проти зміни персони)',
          detail: 'Варіант A (**Гібрид без переривання**): лишіть крайові `5420`/`5520` у режимі Switch Engine та перемкніть аплінки на нове ядро Fabric Engine із увімкненим **Fabric Attach**. Варіант B (**Повна зміна персони**): заздалегідь підготуйте підмінний комплект `5420`/`5520`, завантажений у персоні Fabric Engine (`boot` у VOSS), і замінюйте шафи хвиля за хвилею.'
        },
        {
          term: 'Етап 3: попідмережне перемикання L3-шлюзів і ARP',
          detail: 'Оскільки L2 VSN чисто розтягує кожен VLAN між старим і SPBM ядрами під час переходу, переносьте Layer 3 маршрутизацію **по одній підмережі**: підготуйте цільовий SVI (`RSMLT` + `L3 VSN` + DHCP relay) у стані `shutdown` на SPBM-ядрі, перевірте L2 VSN зв’язність, виконайте `shutdown` старого SVI, підніміть SPBM SVI (`no shutdown`), розішліть gratuitous ARP і перемкніть анонс префіксів OSPF/BGP у північному напрямку.'
        }
      ],
      architectureDetails: [
        'Катастрофа міграції №1 (Подвійна L2-петля через міст): якщо SPBM L2 VSN (`I-SID 100100`) прокидає VLAN 100 до старого комутатора A у Сайті 1 І ОДНОЧАСНО прокидає VLAN 100 до старого комутатора B у Сайті 2, поки A та B ще з’єднані старими STP-транками, SPBM поводиться як невидимий кабель — **якщо порт SPBM UNI блокує чи видозмінює BPDU, миттєво виникає масивна L2-петля між старим STP та SPBM!** Завжди дотримуйтеся **суворо єдиного L2-стику** на кожен VLAN під час співіснування (і вмикайте `bpdu-guard` / `elrp` на краю доступу).',
        'Готовність MTU та фрагментації під час співіснування: тримайте старі ядрові лінки зі стандартним MTU де потрібно, а на NNI-лінках нового SPBM-ядра виставляйте `1950+` (`9600` jumbo), щоб заголовки 802.1ah не фрагментували перенесені кадри.',
        'Передумови та застереження щодо операційних ризиків: ніколи не починайте перемикання живого шлюзу без перевірки (1) доступності DHCP relay з нового SPBM L3 VSN (`show ip dhcp-relay`), (2) ідентичних політик фаєрвола/ACL на новому прикордонному стику NGFW і (3) негативного тесту ізоляції непов’язаних орендарів. Тримайте старе ядро увімкненим і недоторканим до проходження 48-годинного періоду стабілізації після хвилі.',
        'Детермінована процедура відкату: під час Етапу 3 (перемикання шлюзу підмережі) відкат займає **<60 секунд**: виконайте `shutdown` на новому SPBM SVI `interface vlan <vid>`, виконайте `no shutdown` на старому SVI ядра, очистіть ARP на фаєрволі/шлюзі (`clear arp`) і переконайтеся, що OSPF/BGP відновив префікс старого ядра — залишаючи всі шафи доступу працювати через зведений L2 VSN без перемикання кабелів.'
      ],
      cliTitles: [
        'Міст співіснування Етапу 1/3: єдиний SMLT інтерконект і підготовка SVI до перемикання L3-шлюзу',
        'Валідація вікна перемикання і команди перевірки 60-секундного відкату'
      ],
      expected: 'Simulated evidence (offline lab model): до перемикання шлюзу хости у VLAN `100`, перенесені на шафи доступу SPBM, далі маршрутизуються без збоїв через міст L2 VSN (`I-SID 100100`) до старого SVI ядра. У момент перемикання вимкнення старого SVI і запуск `no shutdown` на SPBM `interface vlan 100` переводять форвардинг шлюзу за замовчуванням на `RSMLT` + `L3 VSN 500010` за 2 секунди з коректним зростанням лічильників DHCP relay.',
      troubleshooting: [
        {
          symptom: 'Високе завантаження CPU та широкомовний шторм накривають старе STP-ядро через секунди після підключення другого Fabric Engine BEB до старого комутатора розподілу',
          causes: [
            'Два окремі SPBM BEB одночасно прив’язали один і той самий L2 VSN VLAN (`100`) у дві різні точки старої топології STP, фільтруючи чи відкидаючи STP BPDU крізь SPBM I-SID — що створило неблоковану L2-петлю!'
          ],
          resolution: [
            'Негайно виконайте `shutdown` другого міжсистемного порту, щоб ТІЛЬКИ ОДИН логічний SMLT/MLT інтерконект з’єднував старе STP-ядро з SPBM-ядром для кожного мігруючого VLAN.',
            'Перевірте `show vlan i-sid` і переносьте старі шафи доступу по черзі замість створення паралельних L2-кілець legacy+SPBM.'
          ]
        },
        {
          symptom: 'Клієнти на щойно перенесеному SPBM VLAN пінгують новий шлюз `RSMLT` (`10.100.0.1`), але нові ноутбуки не можуть поновити DHCP',
          causes: [
            'На новому SVI Fabric Engine забули налаштувати DHCP-ретранслятор (`ip dhcp-relay fwd-path`), або зворотний маршрут VRF DHCP-сервера через новий прикордонний фаєрвол L3 VSN ще не дозволений.'
          ],
          resolution: [
            'Перевірте `show ip dhcp-relay counters` і `show ip route vrf CORP_PROD 10.10.50.100`; виправте шлях ретрансляції та зворотний маршрут фаєрвола — або виконайте 60-секундний відкат SVI, якщо проблема не усувається в межах вікна робіт.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому підключення ДВОХ окремих BEB Fabric Engine до старого кампусного ядра зі Spanning Tree під час міграції може спричинити масштабну L2-петлю за неправильної обробки BPDU?',
          a: 'За замовчуванням порти C-VLAN UNI у SPBM відкидають або не транслюють прозоро старі STP BPDU через L2 VSN, якщо це явно не ввімкнено (як-от T-UNI). Якщо два окремі BEB прив’яжуть VLAN 100 до старої STP-мережі, де ще збереглися старі міжкомутаторні транки, SPBM прозоро пересилатиме дані клієнтів, приховуючи BPDU — STP не побачить петлю і миттєво виникне шторм. Завжди стикуйте кожен мігруючий VLAN через **один єдиний інтерконект SMLT/MLT** між legacy та SPBM.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Extreme Universal Hardware (`5420`/`5520`) у поєднанні з Fabric Attach скорочує простій при міграції порівняно з повною заміною комутаторів доступу?',
          a: 'Підприємство може мігрувати в два неруйнівні етапи: спершу оновити лише ядро до Fabric Engine і переключити наявні шафи `5420`/`5520` Switch Engine через **Fabric Attach** (прибравши ручне прописування VLAN у ядрі), а згодом у планові вікна перевести ті самі `5420`/`5520` із персони Switch Engine на Fabric Engine по одній шафі без закупівлі нового обладнання.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: відпрацювання безпетльового співіснування L2 VSN і 60-секундного перемикання шлюзу підмережі',
        objectives: [
          'Продемонструвати єдиноточкове з’єднання L2 VSN між старим STP і SPBM.',
          'Виконати живе перемикання SVI + DHCP relay та відрепетирувати субхвилинний відкат.'
        ],
        steps: [
          'Прокиньте старий VLAN 100 у SPBM `i-sid 100100` через єдиний SMLT MLT `50`; переконайтеся, що клієнт на BEB-2 досі пінгує шлюз старого ядра.',
          'Завчасно налаштуйте SPBM `interface vlan 100` (`shutdown`) з `ip rsmlt` та `ip dhcp-relay`, далі виконайте хронометроване перемикання (shutdown старого SVI -> `no shutdown` SPBM SVI) і перевірте збіжність маршрутів.',
          'Заміряйте час детермінованого відкату назад до старого SVI і підтвердіть втрату пакетів не більше <= 3 секунд.'
        ]
      }
    },
    {
      title: 'Etapowa migracja ze starszego kampusu STP/VLAN do Extreme Fabric Connect z minimalnym przestojem',
      designBrief: 'Przeprowadź migrację bez ryzykownego „big-bangu” ze starszych rdzeni STP/MSTP/OSPF/VRRP do Fabric Connect SPBM — zarządzając granicami pętli L2, zmianą persony Universal Hardware oraz przełączaniem bram podsieć po podsieci.',
      overview: 'Migracja pracującego 24/7 szpitala, kampusu uczelni lub zakładu produkcyjnego ze starego Spanning Tree + VLAN + OSPF/VRRP na **Extreme Fabric Connect (SPBM)** nie może polegać na jednorazowej wymianie przez jedną noc. **Universal Hardware** firmy Extreme (`5420`/`5520`/`5720`/`7520`) i granice **Fabric Attach / C-VLAN UNI** pozwalają na podejście etapowe **równoległy rdzeń + falowa migracja dostępu i bram**: najpierw odizolowana budowa rdzenia SPBM, bezpieczne spięcie VLAN-ów przez **jeden jedyny kontrolowany styk L2** (blokujący wpadanie BPDU STP do SPB), przepięcie szaf przez FA lub zmianę persony i w końcu przełączanie bram L3 podsieć po podsieci.',
      keyConcepts: [
        {
          term: 'Faza 0: rejestr I-SID / Nickname oraz audyt STP',
          detail: 'Zanim dotkniesz sprzętu, zamróź autorytatywny rejestr IP/VLAN/I-SID (`VLAN 100 -> I-SID 100100`, `VRF CORP -> I-SID 500010`), przydziel unikalne `nick-name` SPBM oraz `smlt-virtual-bmac`, i zinwentaryzuj każdy istniejący root STP, VIP VRRP, DHCP relay (`ip helper`) oraz pojedynczo wpięte urządzenia (orphan).'
        },
        {
          term: 'Faza 1: równoległy rdzeń SPBM i pojedyncze kontrolowane połączenie L2',
          detail: 'Postaw nowy rdzeń Fabric Engine `5720`/`7520` SPBM (`B-VLANs 4051/4052`, `vIST`, `SMLT`) równolegle. Połącz go ze starym rdzeniem STP przez **JEDNO pojedyncze połączenie L2 SMLT/MLT** przenoszące C-VLAN L2 VSN — NIGDY nie podłączaj dwóch niezależnych mostków ze starego rdzenia STP do dwóch różnych BEB SPB jednocześnie bez MSTP/izolacji pętli, bo SPBM przezroczyście zamknie pętlę na cały kampus!'
        },
        {
          term: 'Faza 2: falowa migracja szaf dostępowych (Fabric Attach vs zmiana persony)',
          detail: 'Wariant A (**Hybryda bez przerw**): zostaw brzegowe `5420`/`5520` w trybie Switch Engine i przepnij uplinki na nowy rdzeń Fabric Engine z włączonym **Fabric Attach**. Wariant B (**Pełna zmiana persony**): wstępnie skonfiguruj zapasowe `5420`/`5520` w trybie Fabric Engine (`boot` w personę VOSS) i wymieniaj szafy fala po fali.'
        },
        {
          term: 'Faza 3: przełączanie bram L3 i ARP podsieć po podsieci',
          detail: 'Ponieważ L2 VSN przenosi każdy VLAN między starym a nowym rdzeniem w okresie przejściowym, przenoś routing L3 **po jednej podsieci**: przygotuj docelowy SVI (`RSMLT` + `L3 VSN` + DHCP relay) w stanie `shutdown` na rdzeniu SPBM, sprawdź łączność L2 VSN, wyłącz (`shutdown`) stary SVI, podnieś SVI SPBM (`no shutdown`), wyślij gratuitous ARP i przerzuć rozgłaszanie prefiksów OSPF/BGP na północ.'
        }
      ],
      architectureDetails: [
        'Katastrofa migracyjna nr 1 (Podwójna pętla mostka L2): jeśli L2 VSN SPBM (`I-SID 100100`) spina VLAN 100 ze starym przełącznikiem A w Budynku 1 ORAZ równocześnie spina VLAN 100 ze starym przełącznikiem B w Budynku 2, gdy A i B nadal mają stare tranki STP, SPBM zachowuje się jak przezroczysty kabel — **jeśli port UNI SPBM filtruje lub zniekształca BPDU, wybucha potężna pętla L2 między starym STP a SPBM!** Zawsze utrzymuj **ściśle jednopunktowy styk L2** dla danego VLAN-u podczas współistnienia (plus `bpdu-guard` / `elrp` na dostępie).',
        'Gotowość MTU i fragmentacja podczas współistnienia: zachowaj standardowe MTU na starych łączach rdzenia tam gdzie trzeba, lecz na łączach NNI nowego rdzenia SPBM ustaw `1950+` (`9600` jumbo), aby nagłówki 802.1ah nie fragmentowały przenoszonych ramek.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie zaczynaj przełączania bramy bez potwierdzenia (1) osiągalności DHCP relay z nowego L3 VSN SPBM (`show ip dhcp-relay`), (2) identycznych reguł zapory/ACL na nowym styku granicznym NGFW oraz (3) negatywnego testu izolacji pozostałych najemców. Utrzymuj stary rdzeń zasilony i nietknięty przez 48-godzinny okres obserwacji po fali.',
        'Deterministyczna procedura wycofania: podczas Fazy 3 (przełączania bramy podsieci) rollback zajmuje **<60 sekund**: wykonaj `shutdown` na nowym SVI SPBM `interface vlan <vid>`, uruchom `no shutdown` na starym SVI rdzenia, wyczyść ARP na zaporze/bramie (`clear arp`) i sprawdź powrót prefiksu w OSPF/BGP — szafy dostępowe wracają do starej bramy przez zmostkowany L2 VSN bez ruszania kabli.'
      ],
      cliTitles: [
        'Most współistnienia Fazy 1/3: pojedynczy styk SMLT i przygotowanie SVI przed przełączeniem bramy L3',
        'Walidacja okna przełączenia oraz polecenia weryfikacji 60-sekundowego rollbacku'
      ],
      expected: 'Simulated evidence (offline lab model): przed przełączeniem bramy hosty w VLAN `100` przeniesione do szaf SPBM nadal routują płynnie przez mostek L2 VSN (`I-SID 100100`) do starego SVI rdzenia. W chwili przełączenia wyłączenie starego SVI i wykonanie `no shutdown` na SPBM `interface vlan 100` przenoszą bramę domyślną na `RSMLT` + `L3 VSN 500010` w 2 sekundy przy prawidłowo rosnących licznikach DHCP relay.',
      troubleshooting: [
        {
          symptom: 'Wysokie użycie CPU i burza rozgłoszeniowa uderzają w stary rdzeń STP sekundy po wpięciu drugiego BEB Fabric Engine do starego przełącznika dystrybucji',
          causes: [
            'Dwa osobne BEB SPBM podpięły ten sam VLAN L2 VSN (`100`) do dwóch różnych punktów starej topologii STP, blokując lub tłumiąc BPDU STP wewnątrz SPBM I-SID — co utworzyło nieblokowaną pętlę L2!'
          ],
          resolution: [
            'Natychmiast wykonaj `shutdown` drugiego portu połączeniowego, aby TYLKO JEDEN logiczny styk SMLT/MLT łączył stary rdzeń STP ze szkieletem SPBM dla każdego migrowanego VLAN-u.',
            'Sprawdź `show vlan i-sid` i przepinaj stare szafy dostępowe kolejno zamiast tworzenia równoległych pierścieni L2 legacy+SPBM.'
          ]
        },
        {
          symptom: 'Klienci na świeżo zmigrowanym VLAN-ie SPBM pingują nową bramę `RSMLT` (`10.100.0.1`), lecz nowe laptopy nie odnawiają dzierżaw DHCP',
          causes: [
            'Pominięto DHCP helper (`ip dhcp-relay fwd-path`) na nowym SVI Fabric Engine lub trasa powrotna w VRF serwera DHCP przez nową zaporę graniczną L3 VSN nie została jeszcze dopuszczona.'
          ],
          resolution: [
            'Sprawdź `show ip dhcp-relay counters` i `show ip route vrf CORP_PROD 10.10.50.100`; popraw ścieżkę relay oraz trasę powrotną zapory — albo uruchom 60-sekundowy rollback SVI, jeśli problem wykracza poza okno.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego wpięcie DWÓCH osobnych BEB Fabric Engine do starego rdzenia kampusowego ze Spanning Tree podczas migracji może wywołać ogromną pętlę L2 przy złej obsłudze BPDU?',
          a: 'Domyślnie porty C-VLAN UNI w SPBM odrzucają lub nie przekazują przezroczyście starych ramek BPDU STP przez L2 VSN, o ile nie włączono tego jawnie (jak w T-UNI). Jeśli dwa niezależne BEB podłączą VLAN 100 do starej sieci STP zachowującej jeszcze stare tranki, SPBM przeniesie ruch danych ukrywając BPDU — STP nie wykryje pętli i wybuchnie natychmiastowa burza. Zawsze łącz każdy migrowany VLAN przez **jeden styk SMLT/MLT** między legacy a SPBM.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Extreme Universal Hardware (`5420`/`5520`) z Fabric Attach redukuje przestoje w porównaniu z pełną wymianą przełączników dostępowych?',
          a: 'Organizacja migruje w dwóch nieinwazyjnych etapach: najpierw wymienia wyłącznie rdzeń na Fabric Engine i przepina istniejące szafy `5420`/`5520` Switch Engine za pomocą **Fabric Attach** (eliminując ręczne konfiguracje VLAN w rdzeniu), a później w zwykłych oknach serwisowych konwertuje te same `5420`/`5520` z persony Switch Engine do Fabric Engine szafa po szafie bez kupowania nowego sprzętu.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Przećwiczenie bezpętlowego współistnienia L2 VSN i 60-sekundowego przełączenia bramy podsieci',
        objectives: [
          'Zademonstrować jednopunktowe spięcie L2 VSN między starym STP a SPBM.',
          'Wykonać przełączenie SVI + DHCP relay na żywo i przetestować subminutowy rollback.'
        ],
        steps: [
          'Zmostkuj stary VLAN 100 do SPBM `i-sid 100100` przez jeden SMLT MLT `50`; sprawdź, czy stacja na BEB-2 nadal pinguje starą bramę rdzenia.',
          'Przygotuj SPBM `interface vlan 100` (`shutdown`) z `ip rsmlt` i `ip dhcp-relay`, wykonaj mierzone przełączenie (shutdown starego SVI -> `no shutdown` SPBM SVI) i zweryfikuj zbieżność routingu.',
          'Zmierz deterministyczny rollback z powrotem do starego SVI i potwierdź brak strat pakietów powyżej 3 sekund.'
        ]
      }
    }
  );

  regTopic(
    'extreme-voss-operational-tshoot',
    {
      title: 'Fabric Engine Day-2 регламент траблшутингу: `show isis spbm`, `show virtual-ist`, `l2 ping/tracert` та ізоляція blackhole',
      designBrief: 'Виконуйте детермінований 4-рівневий пайплайн діагностики Fabric Engine, корелюючи сусідства IS-IS, таблиці unicast FIB B-VLAN, IEEE 802.1ag CFM `l2 ping`/`l2 traceroute`, сервісні прив’язки I-SID і сценарії асиметричних втрат у vIST/SMLT.',
      overview: 'Коли в мережі Extreme Fabric Connect виникає інцидент, хаотичне вгадування нищить час безвідмовної роботи. Оскільки SPBM чітко розмежовує **магістраль IS-IS (B-MAC / B-VLAN)**, **крайові сервісні прив’язки (I-SID / C-VLAN / VRF)** та **мультішасійні лінки vIST/SMLT**, старші інженери діагностують проблему систематично на **чотирьох рівнях**: (1) Фізичні порти та сусідство IS-IS NNI, (2) Площина даних SPBM через нативний **802.1ag CFM `l2 ping` / `l2 tracert`**, (3) Крайовий мапінг сервісів I-SID / L3 VSN і (4) Узгодженість пірів vIST / SMLT / RSMLT.',
      keyConcepts: [
        {
          term: 'Рівні 1–2 перевірка магістралі (`l2 ping` і `l2 traceroute` через B-VLAN)',
          detail: 'Fabric Engine вбудовує **IEEE 802.1ag CFM (Connectivity Fault Management)** нативно поверх B-VLAN SPBM! Виконання `l2 ping vlan 4051 mac <dest-bmac>` і `l2 traceroute vlan 4051 mac <dest-bmac>` (або `l2 ping vlan 4052 ...`) тестує **реальний апаратний MAC-in-MAC форвардинг площини даних** крізь кожен хоп BCB — виявляючи тихі оптичні/MTU/RPFC втрати в одному B-VLAN навіть коли контрольна площина IS-IS виглядає UP!'
        },
        {
          term: 'Виявлення blackhole одного B-VLAN (`4051` UP проти `4052` збійного)',
          detail: 'Оскільки непарні I-SID ідуть крізь B-VLAN `4051`, а парні — крізь B-VLAN `4052`, пропущений тег B-VLAN `4052` на проміжному операторському Metro-E каналі або асиметрична L1-метрика на одному шляху викликає blackhole **50% усіх сервісів орендарів (усіх парних I-SID)**, поки непарні I-SID працюють на 100% ідеально!'
        },
        {
          term: 'Асиметричний / orphan blackhole у зв’язці vIST + SMLT',
          detail: 'Якщо vIST Peer A втрачає свої аплінки SPBM NNI, поки його порт доступу SMLT лишається піднятим (або втрачає зв’язок до vIST peer-IP), віддалені BEB досі бачать спільний `smlt-virtual-bmac` або застаріле сусідство, якщо відмова NNI не спрацювала належно — відправляючи в blackhole половину захешованих LACP-потоків (`show virtual-ist`, `show smlt mlt`).'
        },
        {
          term: 'Кореляція next-hop та ARP для VRF / L3 VSN (`show isis spbm ip-unicast-fib`)',
          detail: 'Ніколи не дивіться `show ip route` у GRT при діагностиці орендарського VRF! Завжди звужуйте запити до `show ip route vrf <name>`, `show isis spbm ip-unicast-fib id <l3-isid>` і `show ip arp vrf <name>`, щоб перевірити і локальне розв’язання ARP, і інсталяцію next-hop B-MAC віддаленого BEB.'
        }
      ],
      architectureDetails: [
        'Завжди тестуйте ОБИДВА B-VLAN (`4051` і `4052`) під час тріажу інциденту: класичний хибнопозитивний результат виникає, коли інженер пінгує тестовий вузол у непарному I-SID (`B-VLAN 4051`), бачить 100% успіху й оголошує ядро здоровим — тоді як кожен сервіс у парному I-SID (`B-VLAN 4052`) падає в blackhole через хибний операторський/NNI лінк. Запуск `l2 ping vlan 4051` І `l2 ping vlan 4052` до B-MAC віддаленого BEB виявляє розкол B-VLAN за 10 секунд.',
        'Обов’язкова передумова CFM: щоб `l2 ping`, `l2 traceroute` і `l2 tracetree` працювали в усьому SPBM, переконайтеся, що `cfm spbm enable` (у глобальній/SPBM конфігурації CFM з однаковим рівнем MD) закладено у вашому еталонному Day-0 шаблоні Fabric Engine на кожному BEB та BCB!',
        'Передумови та застереження щодо операційних ризиків: ніколи не пересмикуйте живий порт NNI і не виконуйте `router isis -> shutdown` на робочому комутаторі ядра лише для скидання асиметричного потоку! Спершу локалізуйте точний збійний B-VLAN, I-SID чи ногу SMLT командами `show` / CFM лише для читання; якщо перевіряєте фікс на пірі SMLT, упевніться, що `show virtual-ist` показує `UP`, та акуратно зніміть трафік лише з однієї деградованої ноги `mlt`.',
        'Детермінована процедура відкату: зніміть `show tech` (або `show isis lsdb`, `show isis spbm unicast-fib`, `show virtual-ist`, `show vlan i-sid`) перед будь-яким виправленням. Якщо правка метрики IS-IS, списку B-VLAN або прив’язки I-SID погіршила втрати пакетів, негайно поверніть точний єдиний рядок (`isis l1-metric <orig>` / `no vlan i-sid ...`) і знову проженіть `l2 ping` по `4051` та `4052` для підтвердження відновлення.'
      ],
      cliTitles: [
        'Чотирирівневий пайплайн тріажу Fabric Engine SPBM (Control Plane -> CFM Data Plane -> Service -> vIST)',
        'Увімкнення нативної діагностики 802.1ag CFM SPBM у Day-0 еталонному шаблоні'
      ],
      expected: 'Simulated evidence (offline lab model): `show isis adjacencies` показує `UP` на всіх портах NNI, проте `l2 ping vlan 4051 mac 00:04:96:aa:bb:22` повертає `100% success`, тоді як `l2 ping vlan 4052 mac 00:04:96:aa:bb:22` дає `0% success` (`l2 traceroute` зупиняється на проміжному Metro-E хопі, що пропускає лише B-VLAN `4051`) — точно викриваючи фільтр одного B-VLAN у оператора, через який зникли всі парні I-SID.',
      troubleshooting: [
        {
          symptom: 'Непарні I-SID сервіси (`101001`, `500011`) чисто проходять між двома кампусами, тоді як парні (`101002`, `500010`) мають 100% втрати попри `show isis adjacencies` = `UP`',
          causes: [
            'Проміжний операторський L2-канал або помилка конфігурації `b-vid` відкинули чи пропустили Secondary B-VLAN `4052`, пропускаючи Primary B-VLAN `4051` (IS-IS IIH ходять основним `4051`).'
          ],
          resolution: [
            'Запустіть `l2 ping vlan 4051 mac <remote-bmac>` проти `l2 ping vlan 4052 mac <remote-bmac>` і `l2 traceroute vlan 4052`, щоб знайти точний хоп, який губить `4052`.',
            'Додайте `4052` до списку VLAN оператора або `b-vid 4051,4052` на хибно налаштованому комутаторі та перевірте 100% успіх у `l2 ping vlan 4052`.'
          ]
        },
        {
          symptom: 'Рівно ~50% потоків до підключеного двома кабелями серверного кластера за парою vIST/SMLT тихо губляться після обслуговування Peer B',
          causes: [
            '`show virtual-ist` показує `Status: DOWN` (або Peer B втратив NNI-аплінки / має розбіжність `smlt-virtual-bmac`), але нижній SMLT-порт `mlt 10` на Peer B залишився UP (`Current: unresolved` або форвардинг в ізольований острів).'
          ],
          resolution: [
            'Негайно виконайте `show virtual-ist`, `show smlt mlt` і `show isis spbm` на обох пірах vIST; якщо синхронізація NNI чи vIST на Peer B порушена, адміністративно виконайте `shutdown` нижніх SMLT `mlt` портів Peer B, щоб комутатор/сервер унизу захешував 100% потоків на здоровий Peer A на час ремонту Peer B.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як 50% ваших кампусних VLAN/VRF можуть працювати бездоганно, тоді як інші 50% падають у повний blackhole через ядро SPBM — навіть коли `show isis adjacencies` показує всі лінки NNI UP?',
          a: 'Fabric Engine розподіляє непарні I-SID у Primary B-VLAN (`4051`), а парні — у Secondary B-VLAN (`4052`). Якщо проміжний комутатор чи операторський Metro-E транк пропускає `4051` (дозволяючи контрольним сусідствам IS-IS лишатися `UP`), але блокує чи пропускає B-VLAN `4052`, кожен непарний I-SID працює, а кожен парний мовчки зникає! Порівняння `l2 ping vlan 4051` і `l2 ping vlan 4052` миттєво локалізує цю несправність.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому `l2 traceroute vlan <bvid> mac <remote-bmac>` перевершує звичайний IP `traceroute` при діагностиці фабрики SPBM?',
          a: 'Звичайний IP `traceroute` не бачить проміжних мостів ядра SPBM (BCB), адже клієнтські IP-пакети інкапсульовані в 802.1ah MAC-in-MAC без декременту TTL усередині ядра («приховане ядро»). IEEE 802.1ag CFM `l2 traceroute` працює безпосередньо в зовнішній площині даних `B-VLAN + B-MAC`, розкриваючи кожен фізичний хоп BCB і точно вказуючи місце blackhole або розходження ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: локалізація змодельованого blackhole B-VLAN 4052 та розколу vIST через CFM `l2 traceroute`',
        objectives: [
          'Перевірити готовність IEEE 802.1ag `cfm spbm` на BEB і BCB.',
          'Діагностувати падіння одного B-VLAN (`4051` OK проти `4052` fail) і асиметричну відмову vIST SMLT.'
        ],
        steps: [
          'Увімкніть `cfm spbm` на всіх лабораторних вузлах Fabric Engine і запустіть `l2 ping vlan 4051` + `l2 ping vlan 4052` до B-MAC кожного BEB.',
          'Зімітуйте видалення `4052` на проміжному транзитному шляху й спостерігайте проходження непарного I-SID (`101001`) при падінні парного I-SID (`101002`), визначивши збійний хоп через `l2 traceroute vlan 4052`.',
          'Перевірте `show virtual-ist` і `show smlt mlt` під час ізоляції керуючого VLAN `4000` vIST та задокументуйте безпечну процедуру виводу порту.'
        ]
      }
    },
    {
      title: 'Runbook utrzymania Day-2 Fabric Engine: `show isis spbm`, `show virtual-ist`, `l2 ping/tracert` i izolacja czarnych dziur',
      designBrief: 'Stosuj deterministyczną 4-warstwową procedurę diagnostyki Fabric Engine łączącą sąsiedztwa IS-IS, tablice unicast FIB B-VLAN, IEEE 802.1ag CFM `l2 ping`/`l2 traceroute`, powiązania usług I-SID oraz scenariusze asymetrycznych strat w vIST/SMLT.',
      overview: 'Gdy w sieci Extreme Fabric Connect dochodzi do awarii, zgadywanie wydłuża przestój. Ponieważ SPBM wyraźnie oddziela **szkielet IS-IS (B-MAC / B-VLAN)** od **krawędziowych przypisań usług (I-SID / C-VLAN / VRF)** oraz **łączy wieloobudowowych vIST/SMLT**, starsi inżynierowie diagnozują problemy systematycznie w **czterech warstwach**: (1) Porty fizyczne i sąsiedztwa IS-IS NNI, (2) Płaszczyzna danych SPBM przez natywne **802.1ag CFM `l2 ping` / `l2 tracert`**, (3) Krawędziowe mapowania I-SID / L3 VSN oraz (4) Spójność partnerów vIST / SMLT / RSMLT.',
      keyConcepts: [
        {
          term: 'Warstwy 1–2 weryfikacja szkieletu (`l2 ping` i `l2 traceroute` przez B-VLAN)',
          detail: 'Fabric Engine wbudowuje **IEEE 802.1ag CFM (Connectivity Fault Management)** natywnie w B-VLAN-ach SPBM! Wykonanie `l2 ping vlan 4051 mac <dest-bmac>` oraz `l2 traceroute vlan 4051 mac <dest-bmac>` (lub `l2 ping vlan 4052 ...`) testuje **rzeczywiste sprzętowe przekazywanie MAC-in-MAC płaszczyzny danych** przez każdy skok BCB — wykrywając ciche utraty optyczne/MTU/RPFC na jednym B-VLAN-ie nawet przy pozornie zdrowym IS-IS!'
        },
        {
          term: 'Wykrywanie czarnej dziury jednego B-VLAN (`4051` UP vs `4052` uszkodzony)',
          detail: 'Ponieważ nieparzyste I-SID korzystają z B-VLAN `4051`, a parzyste z B-VLAN `4052`, brak tagu B-VLAN `4052` na pośrednim łączu operatorskim Metro-E albo asymetryczna metryka L1 tworzą czarną dziurę dla **50% wszystkich usług najemców (wszystkich parzystych I-SID)**, podczas gdy nieparzyste działają w 100% poprawnie!'
        },
        {
          term: 'Asymetryczna / orphan czarna dziura w układzie vIST + SMLT',
          detail: 'Jeśli vIST Peer A utraci wszystkie uplinki SPBM NNI, zachowując podniesiony port dostępowy SMLT (lub straci osiągalność do vIST peer-IP), zdalne BEB wciąż kierują ruch na wspólny `smlt-virtual-bmac` albo nieaktualny wpis, jeśli mechanizm awaryjny NNI nie odetnie krawędzi — gubiąc połowę przepływów LACP (`show virtual-ist`, `show smlt mlt`).'
        },
        {
          term: 'Korelacja next-hop i ARP dla VRF / L3 VSN (`show isis spbm ip-unicast-fib`)',
          detail: 'Nigdy nie sprawdzaj `show ip route` w GRT podczas analizy VRF najemcy! Zawsze zawężaj polecenia do `show ip route vrf <name>`, `show isis spbm ip-unicast-fib id <l3-isid>` i `show ip arp vrf <name>`, potwierdzając zarówno lokalne ARP, jak i wpis next-hop B-MAC zdalnego BEB.'
        }
      ],
      architectureDetails: [
        'Zawsze testuj OBA B-VLAN-y (`4051` i `4052`) podczas triażu awarii: klasyczny fałszywy alarm pozytywny pojawia się, gdy inżynier testuje punkt w nieparzystym I-SID (`B-VLAN 4051`), widzi czysty ping i uznaje rdzeń za sprawny — gdy w tym samym czasie każda usługa w parzystym I-SID (`B-VLAN 4052`) wpada w czarną dziurę na błędnym łączu NNI/operatorskim. Uruchomienie `l2 ping vlan 4051` ORAZ `l2 ping vlan 4052` wykrywa rozszczepienie B-VLAN w 10 sekund.',
        'Warunek działania CFM: aby `l2 ping`, `l2 traceroute` i `l2 tracetree` działały w całym SPBM, upewnij się, że `cfm spbm enable` (w globalnej/SPBM konfiguracji CFM o zgodnym poziomie MD) znajduje się w złotym szablonie Day-0 na każdym BEB i BCB!',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie restartuj pracującego portu NNI ani nie wyłączaj `router isis -> shutdown` na produkcyjnym przełączniku rdzenia tylko po to, by zresetować asymetrię! Najpierw wyizoluj dokładny uszkodzony B-VLAN, I-SID lub nogę SMLT poleceniami tylko do odczytu (`show`/CFM); przed testem na węźle SMLT potwierdź `UP` w `show virtual-ist` i wycofuj wyłącznie pojedynczą zdegradowaną nogę `mlt`.',
        'Deterministyczna procedura wycofania: wykonaj zrzut `show tech` (lub `show isis lsdb`, `show isis spbm unicast-fib`, `show virtual-ist`, `show vlan i-sid`) przed jakąkolwiek zmianą naprawczą. Jeśli korekta metryki IS-IS, listy B-VLAN czy mapowania I-SID zwiększy straty pakietów, natychmiast cofnij ten pojedynczy wiersz (`isis l1-metric <orig>` / `no vlan i-sid ...`) i zweryfikuj odzyskanie łączności przez `l2 ping` na `4051` i `4052`.'
      ],
      cliTitles: [
        'Czterowarstwowa procedura triażu Fabric Engine SPBM (Control Plane -> CFM Data Plane -> Service -> vIST)',
        'Włączenie natywnej diagnostyki 802.1ag CFM SPBM w złotym szablonie Day-0'
      ],
      expected: 'Simulated evidence (offline lab model): `show isis adjacencies` wykazuje `UP` na wszystkich portach NNI, mimo to `l2 ping vlan 4051 mac 00:04:96:aa:bb:22` daje `100% success`, a `l2 ping vlan 4052 mac 00:04:96:aa:bb:22` daje `0% success` (`l2 traceroute` zatrzymuje się na pośrednim węźle Metro-E przepuszczającym jedynie B-VLAN `4051`) — precyzyjnie wskazując filtr pojedynczego B-VLAN u operatora blokujący wszystkie parzyste I-SID.',
      troubleshooting: [
        {
          symptom: 'Nieparzyste usługi I-SID (`101001`, `500011`) działają płynnie między dwoma kampusami, podczas gdy parzyste (`101002`, `500010`) mają 100% strat mimo `show isis adjacencies` = `UP`',
          causes: [
            'Pośrednie łącze operatorskie L2 lub błędna konfiguracja `b-vid` pominęły albo odcięły Secondary B-VLAN `4052`, przepuszczając Primary B-VLAN `4051` (pakiety IS-IS IIH przechodzą po podstawowym `4051`).'
          ],
          resolution: [
            'Wykonaj `l2 ping vlan 4051 mac <remote-bmac>` vs `l2 ping vlan 4052 mac <remote-bmac>` oraz `l2 traceroute vlan 4052`, by wskazać dokładny skok odrzucający `4052`.',
            'Dodaj `4052` na łączu operatorskim lub `b-vid 4051,4052` na błędnym przełączniku i potwierdź 100% zwrotu w `l2 ping vlan 4052`.'
          ]
        },
        {
          symptom: 'Dokładnie ~50% przepływów do podwójnie podpiętego klastra serwerów za parą vIST/SMLT znika cicho po pracach serwisowych na Peer B',
          causes: [
            '`show virtual-ist` zwraca `Status: DOWN` (lub Peer B utracił uplinki NNI / ma niezgodny `smlt-virtual-bmac`), a mimo to dolny port SMLT `mlt 10` na Peer B pozostał UP (`Current: unresolved` lub wysyła ruch w odizolowaną wyspę).'
          ],
          resolution: [
            'Sprawdź natychmiast `show virtual-ist`, `show smlt mlt` i `show isis spbm` na obu węzłach vIST; jeśli synchronizacja NNI albo vIST na Peer B leży, wykonaj administracyjnie `shutdown` na dolnych portach SMLT `mlt` węzła Peer B, kierując 100% ruchu LACP na zdrowego Peer A do czasu naprawy Peer B.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak 50% kampusowych VLAN-ów/VRF-ów może działać bezbłędnie, podczas gdy pozostałe 50% wpada w całkowitą czarną dziurę w rdzeniu SPBM — nawet gdy `show isis adjacencies` pokazuje wszystkie łącza NNI UP?',
          a: 'Fabric Engine rozdziela nieparzyste I-SID na Primary B-VLAN (`4051`), a parzyste na Secondary B-VLAN (`4052`). Gdy pośredni przełącznik lub łącze operatorskie Metro-E przepuszcza `4051` (utrzymując sąsiedztwa kontrolne IS-IS w stanie `UP`), lecz gubi/pomija B-VLAN `4052`, wszystkie nieparzyste I-SID działają, a parzyste cicho giną! Zestawienie `l2 ping vlan 4051` vs `l2 ping vlan 4052` natychmiast wskazuje ten błąd.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego `l2 traceroute vlan <bvid> mac <remote-bmac>` przewyższa klasyczny IP `traceroute` przy analizie awarii w szkielecie SPBM?',
          a: 'Klasyczny IP `traceroute` nie widzi pośrednich rdzeniowych mostów SPBM (BCB), gdyż pakiety IP klientów podróżują w kapsułkowaniu 802.1ah MAC-in-MAC bez dekrementacji TTL w rdzeniu („stealth core”). IEEE 802.1ag CFM `l2 traceroute` działa bezpośrednio na zewnętrznej płaszczyźnie danych `B-VLAN + B-MAC`, ujawniając każdy skok BCB oraz dokładny punkt czarnej dziury lub rozbieżności ECMP.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Izolacja zasymulowanej czarnej dziury B-VLAN 4052 i rozłamu vIST przy użyciu CFM `l2 traceroute`',
        objectives: [
          'Zweryfikować gotowość IEEE 802.1ag `cfm spbm` na węzłach BEB i BCB.',
          'Zdiagnozować utratę pojedynczego B-VLAN (`4051` OK vs `4052` fail) oraz asymetryczną usterkę vIST SMLT.'
        ],
        steps: [
          'Włącz `cfm spbm` na wszystkich labowych węzłach Fabric Engine i uruchom `l2 ping vlan 4051` + `l2 ping vlan 4052` do B-MAC każdego BEB.',
          'Zasymuluj usunięcie `4052` na ścieżce tranzytowej i zaobserwuj przechodzenie nieparzystego I-SID (`101001`) przy blokadzie parzystego (`101002`), namierzając zepsuty skok przez `l2 traceroute vlan 4052`.',
          'Zbadaj `show virtual-ist` i `show smlt mlt` podczas izolacji kontrolnego VLAN `4000` vIST oraz udokumentuj bezpieczną procedurę odstawienia portu.'
        ]
      }
    }
  );


  regTopic(
    'extreme-xiq-onboarding-templates-fw',
    {
      title: 'ExtremeCloud IQ (XIQ) онбординг, шаблони пристроїв, Network Policies та поетапне оновлення прошивок',
      designBrief: 'Автоматизуйте Zero-Touch онбординг через Redirector/DHCP Option 43, стандартизуйте шаблони Universal Switch Engine проти Fabric Engine у XIQ Network Policies, уникайте дрейфу Supplemental CLI і впроваджуйте канаркові хвилі оновлення прошивок.',
      overview: '**ExtremeCloud IQ (XIQ)** керує комутаторами Switch Engine (`5320`/`5420`/`5520`), Fabric Engine (`5520`/`5720`/`7520`) і точками доступу Wi-Fi 6E/7 з єдиної хмарної площини керування. На Day-0 комутатори знаходять XIQ через **Cloud Redirector (`redirector.extremecloudiq.com`)**, **DHCP Option 43** або попередній імпорт серійних номерів/Service Tag — встановлюючи вихідне TLS-з’єднання (`TCP 443`) через агент `IQAgent`. Після реєстрації **Network Policies** розсилають повторно використовувані **Device Templates**, **Port Type Profiles** та опційні блоки **Supplemental CLI**, а **Device Update / Firmware Management** дозволяє поетапні хвилі з автоматичним відкатом у разі втрати зв’язку з хмарою.',
      keyConcepts: [
        {
          term: 'Шляхи Zero-Touch онбордингу та вимоги до фаєрвола',
          detail: 'Нові комутатори й AP звертаються по DNS (`redirector.extremecloudiq.com` або регіональний кластер XIQ) на **TCP 443** (плюс **UDP/TCP 12222** для старого CAPWAP за потреби) і критично потребують коректних **NTP (`UDP 123`)** і **DNS (`53`)**! Зсув годинника (>кількох хвилин) тихо ламає перевірку TLS-сертифіката під час рукостискання `IQAgent`.'
        },
        {
          term: 'Фіксація персони під час XIQ Universal Onboarding',
          detail: 'Під час онбордингу Universal Hardware (`5420`/`5520`/`5720`) політика **XIQ Onboarding Policy** обирає цільову персону ОС (**Switch Engine** проти **Fabric Engine**) ДО застосування Network Policy. Спроба накатити Switch Engine Port Template на комутатор, завантажений у персоні Fabric Engine, провалить валідацію пушу.'
        },
        {
          term: 'Ієрархія Network Policy: Switch Template -> Port Type -> Overrides -> Supplemental CLI',
          detail: 'Задавайте глобальні багаторазові **Network Policies** з бездротовими SSID і **Switch Templates** (призначаючи порти за LLDP/CDP/802.1X через **Port Types**, як-от `AP-Trunk`, `Phone+PC`, `SPBM-NNI`). **Device-Level Overrides** використовуйте ощадливо, а **Supplemental CLI** трактуйте як аварійний механізм (адже сирі CLI-сніпети обходять контроль дрейфу GUI XIQ).'
        },
        {
          term: 'Поетапне оновлення прошивок і захист Auto-Rollback',
          detail: 'XIQ розділяє **завантаження/підготовку образу** та активацію й підтримує **хвилі канаркових локацій** (Test Lab -> Pilot Closet -> Building Waves). Якщо пуш конфігурації або прошивки обриває вихідний тунель `IQAgent` до XIQ, **Configuration Rollback / Auto-Revert** автоматично відновлює попередню робочу конфігурацію по завершенні сторожового таймера.'
        }
      ],
      architectureDetails: [
        'Ніколи не пуште Supplemental CLI наосліп на змішані моделі: Supplemental CLI виконує буквальні команди ОС після рендеру GUI-шаблону. Додавання EXOS-команди `configure vlan ...` у політику, спільну з VOSS/Fabric Engine, або жорстке вказування слотів/портів (`1:49`) у шаблоні, спільному для 24- і 48-портових моделей, призводить до часткового застосування конфігурації чи втрати доступу до пристрою.',
        'Позасмуговий `VR-Mgmt` проти внутрішньосмугового `VR-Default` для маршрутизації IQAgent: на ядрах Switch Engine і Fabric Engine явно прив’яжіть `iqagent` до цільового контексту маршрутизації (`VR-Mgmt` для OOB-менеджменту або `VR-Default` / `CLIP` для in-band) і впевніться, що DNS-сервери налаштовані саме в цьому VR.',
        'Передумови та застереження щодо операційних ризиків: перед оновленням Network Policy чи пушем прошивки в XIQ одразу на >5 комутаторів перевірте (1) точну синхронізацію NTP на майданчику, (2) завантаження передоновлювального бекапу в XIQ (`Manage -> Devices -> Actions -> Export Config`), (3) рознесення пар Dual-PSU / MLAG / vIST по різних хвилях (НІКОЛИ не перезавантажуйте обидва піри MLAG/vIST одночасно в одному завданні XIQ!), і (4) увімкнений **XIQ Auto-Rollback on Cloud Loss**.',
        'Детермінована процедура відкату: якщо дельта-пуш XIQ зламав керування чи форвардинг доступу, дайте спрацювати вбудованому таймеру **XIQ Auto-Revert** (зазвичай 5–10 хвилин) для локального відкату при втраті зв’язку з хмарою; якщо комутатор лишається онлайн у XIQ, поверніть версію Network Policy (`Manage -> Devices -> Delta Audit` / відновлення попереднього шаблону або Golden Backup) та виконайте вибірковий пуш.'
      ],
      cliTitles: [
        'Попереднє налаштування DNS, NTP і VR-маршрутизації для IQAgent на Switch Engine під онбординг у XIQ Cloud',
        'Перевірка стану IQAgent і синхронізації конфігурації XIQ на Fabric Engine (VOSS)'
      ],
      expected: 'Simulated evidence (offline lab model): `show iqagent` (Switch Engine) та `show application iqagent` (Fabric Engine) повертають `Connection State: CONNECTED_TO_CLOUD`, `Redirector: OK`, `Last Sync: Success` із розсинхроном NTP `< 50 ms` і нулем синтаксичних помилок Supplemental CLI у `Update Devices -> Audit Log` XIQ.',
      troubleshooting: [
        {
          symptom: 'Щойно змонтований у стійку комутатор 5420 має лінк та DHCP IP, проте лишається у стані `Disconnected / Not Onboarded` в ExtremeCloud IQ',
          causes: [
            'Годинник комутатора застряг на заводській даті (напр., 1970/2020), провалюючи перевірку TLS-сертифіката XIQ через TCP 443.',
            'Для `iqagent` вказано хибний VR (`VR-Mgmt` проти `VR-Default`), або корпоративний фаєрвол інспектує/ріже TLS-пінінг до `redirector.extremecloudiq.com`.',
            'Універсальний комутатор завантажений у Switch Engine, тоді як у XIQ йому призначено політику Fabric Engine без конвертації персони.'
          ],
          resolution: [
            'Виконайте `show ntp`, `show time` і `show iqagent` через консоль; виправте NTP/DNS в активному VR та додайте виняток від SSL-інспекції фаєрвола для доменів XIQ Redirector/регіональних кластерів.'
          ]
        },
        {
          symptom: 'Пуш `Update Devices` у XIQ обривається посередині з помилкою `Supplemental CLI Error`, залишаючи конфігурацію частково застосованою',
          causes: [
            'Об’єкт Supplemental CLI містив друкарську помилку, недійсний діапазон портів (`1:49` на 24-портовий `5320-24P`) або синтаксис EXOS, надісланий на Fabric Engine.'
          ],
          resolution: [
            'Подивіться точний збійний рядок у `Device Update -> Audit Details` XIQ; обмежте Supplemental CLI суворо за моделлю заліза / персоною ОС через Classification Rules, спершу тестуйте на пілотній 1-комутаторній Lab Location і за потреби відновіть бекап конфігурації з XIQ.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому комутатор Extreme «із коробки» з робочим DHCP, DNS і відкритим вихідним TCP 443 усе одно може не підключитися до ExtremeCloud IQ?',
          a: 'Дві часті приховані причини: (1) **Зсув часу / відсутній NTP (`UDP 123`)** змушує комутатор відхилити TLS-сертифікат сервера XIQ як «ще не дійсний», та (2) **Корпоративний фаєрвол зі SSL/TLS-інспекцією** на `TCP 443` ламає суворий certificate pinning / mutual TLS у `IQAgent`.',
          difficulty: 'Senior'
        },
        {
          q: 'Які операційні ризики несе надмірне використання Supplemental CLI у шаблонах комутаторів XIQ і як ними безпечно керувати?',
          a: 'Supplemental CLI впорскує сирі текстові команди поза моделлю даних GUI XIQ — тому XIQ не може перевірити сумісність кількості портів між 24p і 48p, попередити конфлікт синтаксису EXOS проти VOSS чи чисто відкотити видалені рядки при дифі шаблонів. Тримайте 95%+ конфігурації в структурованих GUI **Port Type Profiles**, ізолюйте неминучий Supplemental CLI жорсткими **Classification Rules** за моделлю/ОС і перевіряйте кожну зміну на виділеній Pilot Location перед масовим пушем.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: перевірка хмарних передумов IQAgent, пілотного рознесення хвиль і запобіжників відкату дельт',
        objectives: [
          'Перевірити NTP, DNS, VR-маршрутизацію та стани TLS-рукостискання `show iqagent`.',
          'Спланувати 3-хвильове розгортання прошивок/шаблонів XIQ із рознесенням пірів MLAG/vIST.'
        ],
        steps: [
          'Налаштуйте NTP і DNS на лабораторному комутаторі, увімкніть `iqagent` і відстежте переходи `show iqagent` (`CONNECTING` -> `CONNECTED_TO_CLOUD`).',
          'Зімітуйте помилку Supplemental CLI у пілотній групі та перевірте логи XIQ Audit і поведінку автоматичного відкату конфігурації.',
          'Оформіть 3-хвильовий розклад XIQ Firmware Schedule, розвівши MLAG/vIST Peer A та Peer B у різні вікна обслуговування.'
        ]
      }
    },
    {
      title: 'ExtremeCloud IQ (XIQ) onboarding, szablony urządzeń, Network Policies i etapowe aktualizacje firmware',
      designBrief: 'Automatyzuj onboarding Zero-Touch przez Redirector/DHCP Option 43, standaryzuj szablony Universal Switch Engine vs Fabric Engine w XIQ Network Policies, unikaj dryfu Supplemental CLI i wdrażaj falowe aktualizacje oprogramowania.',
      overview: '**ExtremeCloud IQ (XIQ)** zarządza przełącznikami Switch Engine (`5320`/`5420`/`5520`), Fabric Engine (`5520`/`5720`/`7520`) oraz punktami dostępowymi Wi-Fi 6E/7 z jednej chmurowej płaszczyzny sterowania. W dniu Day-0 przełączniki odnajdują XIQ przez **Cloud Redirector (`redirector.extremecloudiq.com`)**, **DHCP Option 43** lub wcześniejszy import numerów seryjnych/Service Tag — zestawiając wychodzące połączenie TLS (`TCP 443`) poprzez `IQAgent`. Po rejestracji **Network Policies** dostarczają wielokrotnego użytku **Device Templates**, **Port Type Profiles** oraz opcjonalne bloki **Supplemental CLI**, zaś **Device Update / Firmware Management** umożliwia etapowe wdrożenia z automatycznym cofnięciem przy utracie łączności z chmurą.',
      keyConcepts: [
        {
          term: 'Ścieżki Zero-Touch Onboarding i wymagania zapory',
          detail: 'Nowe przełączniki i AP rozwiązują DNS (`redirector.extremecloudiq.com` lub regionalna instancja XIQ) po **TCP 443** (oraz **UDP/TCP 12222** dla starszego CAPWAP w razie potrzeby) i wymagają poprawnego **NTP (`UDP 123`)** oraz **DNS (`53`)**! Rozjazd zegara (>kilka minut) cicho przerywa weryfikację certyfikatu TLS podczas uzgadniania `IQAgent`.'
        },
        {
          term: 'Wybór persony podczas XIQ Universal Onboarding',
          detail: 'Przy rejestracji sprzętu Universal Hardware (`5420`/`5520`/`5720`) polityka **XIQ Onboarding Policy** wskazuje docelową personę NOS (**Switch Engine** vs **Fabric Engine**) PRZED nałożeniem Network Policy. Zastosowanie szablonu portów Switch Engine do przełącznika uruchomionego w trybie Fabric Engine zakończy się błędem walidacji.'
        },
        {
          term: 'Hierarchia Network Policy: Switch Template -> Port Type -> Overrides -> Supplemental CLI',
          detail: 'Buduj reużywalne globalne **Network Policies** zawierające SSID oraz **Switch Templates** (przypisujące porty przez LLDP/CDP/802.1X **Port Types**, jak `AP-Trunk`, `Phone+PC`, `SPBM-NNI`). **Device-Level Overrides** stosuj oszczędnie, a **Supplemental CLI** traktuj jak koło ratunkowe ostateczności (surowy CLI omija kontrolę dryfu GUI XIQ).'
        },
        {
          term: 'Etapowe wdrożenia firmware i zabezpieczenie Auto-Rollback',
          detail: 'XIQ rozdziela **przesłanie/przygotowanie obrazu** od aktywacji i obsługuje **fale lokalizacji kanarkowych** (Test Lab -> Pilot Closet -> Building Waves). Jeśli zmiana konfiguracji lub firmware zerwie wychodzące połączenie `IQAgent` do XIQ, **Configuration Rollback / Auto-Revert** samoczynnie przywraca poprzednią sprawną konfigurację po wygaśnięciu timera.'
        }
      ],
      architectureDetails: [
        'Nigdy nie wypychaj Supplemental CLI w ciemno na różne modele: Supplemental CLI wykonuje dosłowne polecenia OS po wyrenderowaniu szablonu GUI. Wpisanie poleceń EXOS `configure vlan ...` w polityce współdzielonej ze switchami VOSS/Fabric Engine albo wpisanie na sztywno slotów/portów (`1:49`) dla modeli 24- i 48-portowych kończy się częściowym zapisem lub utratą dostępu.',
        'Pozapasmowy `VR-Mgmt` vs wewnątrzpasmowy `VR-Default` dla IQAgent: na rdzeniach Switch Engine i Fabric Engine jawnie przypisz `iqagent` do właściwego kontekstu routingu (`VR-Mgmt` dla OOB lub `VR-Default` / `CLIP` dla in-band) i upewnij się, że serwery DNS są zdefiniowane w tym właśnie VR.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed aktualizacją Network Policy lub firmware w XIQ na >5 przełączników potwierdź (1) poprawną synchronizację NTP w lokalizacji, (2) pobraną kopię zapasową w XIQ (`Manage -> Devices -> Actions -> Export Config`), (3) rozdzielenie par Dual-PSU / MLAG / vIST na osobne fale (NIGDY nie restartuj obu partnerów MLAG/vIST równocześnie w jednej paczce XIQ!) oraz (4) włączoną funkcję **XIQ Auto-Rollback on Cloud Loss**.',
        'Deterministyczna procedura wycofania: jeśli push delta XIQ zerwie zarządzanie lub ruch brzegowy, pozwól zadziałać automatycznemu timerowi **XIQ Auto-Revert** (zwykle 5–10 minut) w celu lokalnego powrotu po utracie chmury; jeśli urządzenie pozostaje online w XIQ, wycofaj wersję Network Policy (`Manage -> Devices -> Delta Audit` / przywrócenie poprzedniego szablonu lub Golden Backup) i wdróż wybiórczo.'
      ],
      cliTitles: [
        'Wstępna konfiguracja DNS, NTP i routingu VR dla IQAgent w Switch Engine pod onboarding XIQ Cloud',
        'Weryfikacja stanu IQAgent oraz synchronizacji konfiguracji XIQ na Fabric Engine (VOSS)'
      ],
      expected: 'Simulated evidence (offline lab model): `show iqagent` (Switch Engine) oraz `show application iqagent` (Fabric Engine) zgłaszają `Connection State: CONNECTED_TO_CLOUD`, `Redirector: OK`, `Last Sync: Success` przy rozbieżności NTP `< 50 ms` i zerowej liczbie błędów składni Supplemental CLI w `Update Devices -> Audit Log` XIQ.',
      troubleshooting: [
        {
          symptom: 'Świeżo zamontowany przełącznik 5420 ma link i adres z DHCP, lecz nadal widnieje jako `Disconnected / Not Onboarded` w ExtremeCloud IQ',
          causes: [
            'Zegar przełącznika utknął na fabrycznej dacie (np. 1970/2020), odrzucając certyfikat TLS XIQ na TCP 443.',
            'Przypisano zły VR dla `iqagent` (`VR-Mgmt` vs `VR-Default`) albo korporacyjna zapora przechwytuje/blokuje TLS pinning do `redirector.extremecloudiq.com`.',
            'Przełącznik Universal uruchomił się w trybie Switch Engine, mimo że przypisano mu politykę Fabric Engine w XIQ bez konwersji persony.'
          ],
          resolution: [
            'Wykonaj `show ntp`, `show time` i `show iqagent` przez konsolę; popraw NTP/DNS w aktywnym VR i wyłącz deszyfrowanie SSL na zaporze dla adresów XIQ Redirector oraz chmury regionalnej.'
          ]
        },
        {
          symptom: 'Aktualizacja `Update Devices` w XIQ urywa się w połowie z błędem `Supplemental CLI Error`, zostawiając częściową konfigurację',
          causes: [
            'Blok Supplemental CLI zawierał literówkę, nieistniejący zakres portów (`1:49` wysłany na 24-portowy `5320-24P`) lub składnię EXOS pchniętą na Fabric Engine.'
          ],
          resolution: [
            'Odczytaj dokładną błędną linię w `Device Update -> Audit Details` w XIQ; ogranicz obiekty Supplemental CLI regułami Classification Rules ściśle do modelu sprzętu i persony OS, testuj najpierw w 1-przełącznikowym Lab Location i przywróć kopię zapasową XIQ w razie potrzeby.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego nowy przełącznik Extreme prosto z pudełka, z działającym DHCP, DNS i otwartym wyjściem TCP 443, może wciąż nie przejść onboardingu do ExtremeCloud IQ?',
          a: 'Dwie najczęstsze ukryte przyczyny: (1) **Rozjazd zegara / brak NTP (`UDP 123`)** powoduje odrzucenie certyfikatu TLS serwera XIQ jako „jeszcze nieważnego”, oraz (2) **Zapory firmowe wykonujące inspekcję SSL/TLS** na porcie `TCP 443` zrywają rygorystyczny certificate pinning / mutual TLS agenta `IQAgent`.',
          difficulty: 'Senior'
        },
        {
          q: 'Jakie ryzyka operacyjne wiążą się z nadużywaniem Supplemental CLI w szablonach XIQ i jak bezpiecznie nimi zarządzać?',
          a: 'Supplemental CLI wstrzykuje surowy tekst poza modelem danych GUI XIQ — więc XIQ nie zweryfikuje zgodności liczby portów między modelami 24p a 48p, nie wykryje kolizji składni EXOS vs VOSS ani nie cofnie czysto usuniętych linii podczas diffów szablonu. Utrzymuj 95%+ konfiguracji w ustrukturyzowanych GUI **Port Type Profiles**, ogranicz niezbędne Supplemental CLI ścisłymi regułami **Classification Rules** per sprzęt/OS i waliduj każdą zmianę w grupie pilotażowej.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Walidacja wymagań chmurowych IQAgent, fal pilotażowych i zabezpieczeń rollbacku',
        objectives: [
          'Zweryfikować NTP, DNS, routing VR i stany uzgadniania TLS `show iqagent`.',
          'Zaprojektować 3-falowy harmonogram aktualizacji XIQ rozdzielający partnerów MLAG/vIST.'
        ],
        steps: [
          'Skonfiguruj NTP i DNS na labowym przełączniku, włącz `iqagent` i prześledź stany `show iqagent` (`CONNECTING` -> `CONNECTED_TO_CLOUD`).',
          'Zasymuluj niezgodność Supplemental CLI w grupie pilotażowej i sprawdź logi XIQ Audit oraz zachowanie automatycznego wycofania.',
          'Przygotuj 3-falowy XIQ Firmware Schedule umieszczając Peer A i Peer B pary MLAG/vIST w odrębnych falach serwisowych.'
        ]
      }
    }
  );

  regTopic(
    'extreme-xiq-wireless-rf-6e-7',
    {
      title: 'Бездротова мережа ExtremeCloud IQ: RF-профілі Wi-Fi 6E/7, Dual-5 GHz SDR, 6 GHz AFC та оптимізація роумінгу',
      designBrief: 'Проєктуйте високощільні інсталяції Extreme AP4000/AP5010/AP5020 у XIQ: налаштовуйте програмно-визначені радіомодулі Dual-5 GHz, 6 GHz LPI проти Standard Power AFC, швидкий роумінг WPA3/RNR і гігієну частотного плану.',
      overview: 'Сучасне портфоліо точок доступу Extreme (**AP4000 / AP5010** Wi-Fi 6E та **AP5020** Wi-Fi 7) під керуванням **ExtremeCloud IQ (XIQ)** впроваджує три революційні RF-технології разом із класичними компромісами ширини каналу: **Software-Defined Radios (SDR)**, що перетворюють зайві радіомодулі 2.4 GHz на другу комірку 5 GHz; **6 GHz Standard Power із хмарним Automated Frequency Coordination (AFC)**, що піднімає EIRP на вулиці чи складах до 36 dBm; і **Wi-Fi 7 Multi-Link Operation (MLO) + Preamble Puncturing** у каналах 320 MHz. Поєднання цього з **WPA3**, **Reduced Neighbor Reports (RNR)** та чітким контролем розміру комірок усуває «липких» клієнтів і затримки виявлення 6 GHz.',
      keyConcepts: [
        {
          term: 'Режим Dual-5 GHz Software-Defined Radio (SDR)',
          detail: 'У щільних лекційних залах чи офісах, де 2.4 GHz потрібен лише на кожній 3-й чи 4-й AP (лише 3 неперекривні канали `1/6/11`), XIQ динамічно перемикає радіомодуль `wifi0` 2.4 GHz на проміжних AP у другий **радіомодуль 5 GHz** (`Dual-5GHz` режим: Low-5 UNII-1 + High-5 UNII-3) — подвоюючи ємність 5 GHz без міжканальної самоінтерференції.'
        },
        {
          term: '6 GHz LPI (30 dBm) проти Standard Power + Cloud AFC (36 dBm)',
          detail: '**Low Power Indoor (LPI)** працює лише всередині приміщень із макс. `5 dBm/MHz` PSD (`<=30 dBm` EIRP у 320 MHz, без зовнішніх антен) і без перевірки бази. **Standard Power (SP)** для відкритих стадіонів, складів із зовнішніми антенами чи високих цехів відкриває до `36 dBm` EIRP (`23 dBm/MHz`), **вимагаючи геолокації AP (GPS/GNSS + локація XIQ) і чинного 24-годинного гранту Cloud AFC** для захисту фіксованих радіорелейних лінків 6 GHz!'
        },
        {
          term: 'Wi-Fi 7 (802.11be) MLO та Preamble Puncturing на AP5020',
          detail: '**Multi-Link Operation (MLO)** дозволяє клієнтам Wi-Fi 7 агрегувати або миттєво перемикатися одночасно між лінками 5 GHz + 6 GHz (знижуючи затримки та джитер). **Preamble Puncturing** вирізає вузький зашумлений підканал 20 MHz усередині широкого каналу 80/160/320 MHz замість скидання всього широкого каналу до 20 MHz.'
        },
        {
          term: 'Обов’язковий WPA3 у 6 GHz та позасмугове виявлення RNR',
          detail: 'Wi-Fi Alliance зобов’язує використовувати **WPA3-SAE / WPA3-Enterprise / OWE (Enhanced Open)** на 6 GHz — старі WPA2-PSK чи відкриті SSID не можуть транслюватися на 6 GHz! Оскільки 6 GHz охоплює **59 каналів (1200 MHz у США)**, клієнти не сканують усі 59 каналів пасивно: AP рекламують 6 GHz **Reduced Neighbor Reports (RNR)** у маяках 2.4/5 GHz і **Preferred Scanning Channels (PSC)**, забезпечуючи роумінг <50 ms.'
        }
      ],
      architectureDetails: [
        'Дисципліна ширини каналу (5 GHz проти 6 GHz): ніколи не ставте примусово `80 MHz` або `160 MHz` на 5 GHz у щільних багатоповерхових офісах — маючи всього ~2–3 чистих не-DFS блоки по 80 MHz, сусідні AP жорстко конфліктуватимуть! Залишайте `20 MHz` (максимум `40 MHz`) для щільності 5 GHz і розкривайте `80 MHz` / `160 MHz` у **6 GHz** (де 59 чистих каналів 20 MHz дають сім блоків по `160 MHz` або чотирнадцять по `80 MHz` взагалі без DFS-радарів!).',
        'Узгодження бюджету PoE та мультигігабітних аплінків: тридіапазонні AP Wi-Fi 6E/7 (`AP5010`/`AP5020`) при роботі всіх 3 радіо + 4x4 MIMO + USB/IoT потребують **802.3bt Class 5/6 (45W–60W)** PoE та портів **2.5G/5G mGig** (`5420M`/`5520-24X/48Y`). У шафах зі старим 802.3at (`30W`) XIQ автоматично обмежує ланцюги MIMO або вимикає радіо 6 GHz до оновлення PoE.',
        'Передумови та застереження щодо операційних ризиків: перед увімкненням **Standard Power 6 GHz (AFC)** на вуличних/складських AP перевірте фіксацію GPS (`show ap location` / антена GNSS) та безперебійний вихідний HTTPS (`TCP 443`) до XIQ Cloud AFC Proxy; якщо AP не поновить грант AFC за 24 години, радіо 6 GHz знизиться до LPI (якщо сертифіковане для приміщень) або вимкне `6 GHz` повністю (назовні)! Також ніколи не запускайте **лише 6 GHz SSID** для змішаного парку зі старими Wi-Fi 5/6 ноутбуками чи принтерами.',
        'Детермінована процедура відкату: завжди клонуйте робочий **XIQ Radio Profile** (`Configure -> Common Objects -> Policy -> Radio Profiles`) на групу AP пілотного поверху перед зміною ширини каналу, Dual-5 GHz SDR чи режиму AFC. Якщо роумінг зависне або зростуть спрацювання DFS, перепризначте початковий незмінений Radio Profile пілотним AP і запустіть delta push — відновивши RF-базу за ~60 секунд.'
      ],
      cliTitles: [
        'Перевірка стану радіомодулів Extreme AP, гранту 6 GHz AFC, RNR і профілю живлення PoE (CLI AP)',
        'Верифікація можливостей підключених Wi-Fi 6E/7 клієнтів (MLO, 6 GHz PSC, роумінг)'
      ],
      comparisonTable: {
        title: 'Режими роботи Extreme 6 GHz: LPI проти Standard Power (AFC)',
        headers: ['Параметр', 'Low Power Indoor (LPI)', 'Standard Power (SP + AFC)'],
        rows: [
          ['Макс. EIRP / PSD', '30 dBm EIRP (`5 dBm/MHz` PSD)', '36 dBm EIRP (`23 dBm/MHz` PSD)'],
          ['Середовище розгортання', 'Лише всередині будівель, вбудовані антени', 'Всередині (високі стелі/зовнішні роз’єми) та зовні'],
          ['Чи потрібен Cloud AFC?', 'Ні', 'Так (обов’язковий 24-год грант через XIQ AFC Proxy + GPS)'],
          ['Втрата живлення / недоступність AFC', 'Без впливу', 'Радіо 6 GHz падає до LPI (якщо сертифіковане) або вимикається'],
          ['Оптимальне застосування', 'Корпоративні офіси, лікарні, аудиторії', 'Склади (зовнішні спрямовані антени), стадіони, кампусні площі']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show interface wifi2` підтверджує активність `6 GHz` на PSC-каналі `37 (80 MHz)` із `WPA3-Enterprise` та увімкненим `RNR`; `show system power` підтверджує узгоджений `802.3bt Class 6 (60W)` без урізання радіо; `show afc status` на вуличних/складських Standard Power AP показує `Grant: Valid (36 dBm max EIRP)` із точними GPS-координатами.',
      troubleshooting: [
        {
          symptom: 'Ноутбуки Wi-Fi 6E/7 ніколи не підключаються до радіо 6 GHz і тримаються 5 GHz попри сильний RSSI у 6 GHz',
          causes: [
            'SSID використовує старий `WPA2-PSK` або `WPA2-Enterprise` без обов’язкового `WPA3` / `Transition Mode` (чи без Management Frame Protection `802.11w`), що заборонено в 6 GHz.',
            'Точки доступу живляться від `802.3af` / браку бюджету `802.3at`, через що радіо `wifi2` 6 GHz лишається вимкненим (`show system power`).',
            'Канал 6 GHz задано не як PSC за вимкненої реклами RNR у 2.4/5 GHz.'
          ],
          resolution: [
            'Переконайтеся через `show system power` у повному бюджеті PoE, переведіть безпеку SSID на `WPA3-Enterprise` (або сумісний дизайн переходу) і вирівняйте канали 6 GHz під PSC із увімкненим `RNR`.'
          ]
        },
        {
          symptom: 'Складські точки доступу Standard Power AP5010 / AP5020 раптово вимикають радіо 6 GHz кожні 24–48 годин',
          causes: [
            'AP втратила фіксацію GPS/GNSS або вихідний HTTPS до XIQ AFC впав у момент закінчення 24-годинного спектрального гранту AFC.'
          ],
          resolution: [
            'Виконайте `show afc status` і `show iqagent`; перевірте видимість неба для GNSS / похибку висоти у плані XIQ Floorplan та забезпечте безперебійний TCP 443 до XIQ AFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому ExtremeCloud IQ радить 20/40 MHz на 5 GHz у щільних офісах, але рекомендує 80 MHz (або 160 MHz) на 6 GHz?',
          a: 'У 5 GHz придатний не-DFS спектр дуже обмежений — примусові 80 MHz канали на сусідніх офісних AP вичерпують доступні блоки й породжують жорстку міжканальну інтерференцію (CCI) та повтори прихованих вузлів. У 6 GHz (1200 MHz США / 500 MHz ЄС) є сім 160 MHz або чотирнадцять 80 MHz неперекривних каналів із нулем DFS-радарів — забезпечуючи чисті широкосмугові канали без взаємних завад.',
          difficulty: 'Senior'
        },
        {
          q: 'Поясніть, що операційно станеться, якщо складська AP у режимі 6 GHz Standard Power (AFC) із зовнішніми спрямованими антенами втратить зв’язок із XIQ Cloud на 36 годин.',
          a: 'Правила FCC/ETSI для Standard Power вимагають чинного спектрального гранту Automated Frequency Coordination (AFC), що поновлюється щонайменше кожні 24 години. Якщо AP не зможе оновити грант від XIQ Cloud AFC Proxy до вичерпання строку, регуляторні вимоги змусять AP негайно вимкнути передачу Standard Power 6 GHz — скидаючи клієнтів на 5 GHz до відновлення зв’язку з AFC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: аудит режиму Dual-5GHz SDR, бюджету PoE для 6 GHz і готовності виявлення RNR',
        objectives: [
          'Перевірити стани радіо `wifi0`/`wifi1`/`wifi2` і запас PoE `show system power` на Extreme AP.',
          'Налаштувати клонований XIQ Radio Profile для 20/40 MHz (5 GHz) + 80 MHz PSC (6 GHz) з увімкненим RNR.'
        ],
        steps: [
          'Виконайте `show interface wifi0..2` і `show system power` на лабораторній AP, щоб підтвердити узгодження 802.3bt Class 5/6 PoE.',
          'Перевірте `show acsp channel-info` і впевніться, що 6 GHz SSID використовує WPA3 + рекламу `RNR` у маяках 5 GHz.',
          'Зімітуйте зниження PoE до 15.4W (`802.3af`) або перегляньте таблиці потужності PoE, зафіксувавши черговість деградації радіомодулів/MIMO.'
        ]
      }
    },
    {
      title: 'ExtremeCloud IQ Wireless: profile RF Wi-Fi 6E/7, Dual-5 GHz SDR, 6 GHz AFC i optymalizacja roamingu',
      designBrief: 'Projektuj wdrożenia wysokiej gęstości Extreme AP4000/AP5010/AP5020 w XIQ: konfiguruj programowe radia Dual-5 GHz, 6 GHz LPI vs Standard Power AFC, szybki roaming WPA3/RNR i higienę planu kanałów.',
      overview: 'Nowoczesne punkty dostępowe Extreme (**AP4000 / AP5010** Wi-Fi 6E oraz **AP5020** Wi-Fi 7) pod zarządzaniem **ExtremeCloud IQ (XIQ)** wnoszą trzy przełomowe funkcje RF obok klasycznych kompromisów szerokości kanału: **Software-Defined Radios (SDR)** zmieniające zbędne radia 2.4 GHz w drugą komórkę 5 GHz; **6 GHz Standard Power z chmurowym Automated Frequency Coordination (AFC)** podnoszący EIRP na zewnątrz i w magazynach do 36 dBm; oraz **Wi-Fi 7 Multi-Link Operation (MLO) + Preamble Puncturing** w kanałach 320 MHz. Połączenie ich z **WPA3**, **Reduced Neighbor Reports (RNR)** i dyscypliną rozmiaru komórek eliminuje „lepkich” klientów i przestoje skanowania 6 GHz.',
      keyConcepts: [
        {
          term: 'Tryb Dual-5 GHz Software-Defined Radio (SDR)',
          detail: 'W gęstych salach wykładowych i biurach, gdzie 2.4 GHz wystarczy na co 3. lub 4. AP (tylko 3 nienachodzące kanały `1/6/11`), XIQ dynamicznie przełącza radio `wifi0` 2.4 GHz na sąsiednich AP w drugie **radio 5 GHz** (`Dual-5GHz`: Low-5 UNII-1 + High-5 UNII-3) — podwajając pojemność 5 GHz bez samoakcji zakłóceń.'
        },
        {
          term: '6 GHz LPI (30 dBm) vs Standard Power + Cloud AFC (36 dBm)',
          detail: '**Low Power Indoor (LPI)** działa wyłącznie wewnątrz budynków przy maks. `5 dBm/MHz` PSD (`<=30 dBm` EIRP dla 320 MHz, brak zewnętrznych anten) i bez sprawdzania bazy. **Standard Power (SP)** na stadiony, magazyny z antenami kierunkowymi czy wysokie hale odblokowuje do `36 dBm` EIRP (`23 dBm/MHz`), **wymagając geolokalizacji AP (GPS/GNSS + mapa XIQ) oraz ważnej 24-godzinnej zgody Cloud AFC** chroniącej linie radiowe 6 GHz!'
        },
        {
          term: 'Wi-Fi 7 (802.11be) MLO i Preamble Puncturing w AP5020',
          detail: '**Multi-Link Operation (MLO)** pozwala klientom Wi-Fi 7 agregować lub błyskawicznie przełączać się równocześnie między łączami 5 GHz i 6 GHz (redukując opóźnienia i jitter). **Preamble Puncturing** wycina wąski zakłócony podkanał 20 MHz wewnątrz szerokiego kanału 80/160/320 MHz zamiast degradacji całego pasma do 20 MHz.'
        },
        {
          term: 'Obowiązkowe WPA3 w 6 GHz i pozapasmowe odkrywanie RNR',
          detail: 'Wi-Fi Alliance wymaga **WPA3-SAE / WPA3-Enterprise / OWE (Enhanced Open)** w pasmie 6 GHz — starsze WPA2-PSK lub otwarte SSID nie działają na 6 GHz! Ponieważ 6 GHz obejmuje **59 kanałów (1200 MHz w USA)**, stacje nie skanują ich pasywnie po kolei: AP nadają **Reduced Neighbor Reports (RNR)** w beaconach 2.4/5 GHz oraz używają **Preferred Scanning Channels (PSC)** dla roamingu <50 ms.'
        }
      ],
      architectureDetails: [
        'Dyscyplina szerokości kanału (5 GHz vs 6 GHz): nigdy nie wymuszaj `80 MHz` ani `160 MHz` na 5 GHz w gęstych budynkach wielopiętrowych — mając jedynie ~2–3 czyste bloki nie-DFS 80 MHz, sąsiednie AP będą się wzajemnie zagłuszać! Zarezerwuj `20 MHz` (maks. `40 MHz`) dla gęstego 5 GHz i uwolnij `80 MHz` / `160 MHz` na **6 GHz** (gdzie 59 czystych kanałów 20 MHz daje siedem bloków `160 MHz` lub czternaście `80 MHz` bez radarów DFS!).',
        'Budżet PoE i uplinki multi-gig: trzypasmowe AP Wi-Fi 6E/7 (`AP5010`/`AP5020`) ze wszystkimi 3 radiami + 4x4 MIMO + USB/IoT wymagają **802.3bt Class 5/6 (45W–60W)** PoE oraz portów **2.5G/5G mGig** (`5420M`/`5520-24X/48Y`). W szafach ze starszym 802.3at (`30W`) XIQ automatycznie redukuje tory MIMO lub wyłącza radio 6 GHz do czasu rozbudowy PoE.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed włączeniem **Standard Power 6 GHz (AFC)** na zewnętrznych/magazynowych AP upewnij się co do sygnału GPS (`show ap location` / antena GNSS) oraz otwartego HTTPS (`TCP 443`) do XIQ Cloud AFC Proxy; jeśli AP nie odnowi zgody AFC przez 24h, spadnie do LPI (gdy ma certyfikację indoor) albo całkowicie wyłączy `6 GHz` (outdoor)! Nigdy też nie wdrażaj **SSID wyłącznie 6 GHz** dla mieszanej floty zawierającej starsze urządzenia Wi-Fi 5/6 czy drukarki.',
        'Deterministyczna procedura wycofania: zawsze sklonuj produkcyjny **XIQ Radio Profile** (`Configure -> Common Objects -> Policy -> Radio Profiles`) na grupę AP piętra pilotażowego przed zmianą szerokości kanałów, Dual-5 GHz SDR czy AFC. Jeśli roaming zacznie przycinać lub wzrosną detekcje DFS, przywróć pierwotny Radio Profile pilotażowym AP i wypchnij delta config — odzyskując bazę RF w ~60 sekund.'
      ],
      cliTitles: [
        'Inspekcja stanu radiów Extreme AP, zgody 6 GHz AFC, RNR i profilu PoE (CLI AP)',
        'Weryfikacja parametrów podłączonych klientów Wi-Fi 6E/7 (MLO, 6 GHz PSC, roaming)'
      ],
      comparisonTable: {
        title: 'Tryby pracy Extreme 6 GHz: LPI vs Standard Power (AFC)',
        headers: ['Parametr', 'Low Power Indoor (LPI)', 'Standard Power (SP + AFC)'],
        rows: [
          ['Maks. EIRP / PSD', '30 dBm EIRP (`5 dBm/MHz` PSD)', '36 dBm EIRP (`23 dBm/MHz` PSD)'],
          ['Środowisko wdrożenia', 'Wyłącznie wewnątrz, zintegrowane anteny', 'Wewnątrz (wysokie hale/anteny zewnętrzne) i na zewnątrz'],
          ['Wymagany Cloud AFC?', 'Nie', 'Tak (obowiązkowy 24h lease przez XIQ AFC Proxy + GPS)'],
          ['Awaria / utrata AFC', 'Brak wpływu', 'Radio 6 GHz spada do LPI (jeśli ma certyfikat) lub gaśnie'],
          ['Główne zastosowanie', 'Biura korporacyjne, szpitale, sale lekcyjne', 'Magazyny (zewnętrzne anteny kierunkowe), stadiony, place']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show interface wifi2` potwierdza aktywność `6 GHz` na kanale PSC `37 (80 MHz)` z `WPA3-Enterprise` i włączonym `RNR`; `show system power` wykazuje wynegocjowane `802.3bt Class 6 (60W)` bez dławienia torów radiowych; `show afc status` na magazynowych/zewnętrznych AP Standard Power raportuje `Grant: Valid (36 dBm max EIRP)` z poprawnymi współrzędnymi GPS.',
      troubleshooting: [
        {
          symptom: 'Laptopy Wi-Fi 6E/7 nie łączą się nigdy z radiem 6 GHz i trzymają się 5 GHz mimo świetnego RSSI na 6 GHz',
          causes: [
            'SSID używa starego `WPA2-PSK` lub `WPA2-Enterprise` bez wymaganego `WPA3` / `Transition Mode` (albo bez Management Frame Protection `802.11w`), co jest niedozwolone w 6 GHz.',
            'AP zasilane z `802.3af` / za słabego `802.3at` PoE wyłączyły radio `wifi2` 6 GHz (`show system power`).',
            'Kanał 6 GHz ustawiono poza PSC przy wyłączonym rozgłaszaniu RNR w 2.4/5 GHz.'
          ],
          resolution: [
            'Sprawdź w `show system power` pełny budżet PoE, ustaw zabezpieczenie SSID na `WPA3-Enterprise` (lub kompatybilny tryb przejściowy) i wyrównaj kanały 6 GHz do listy PSC z aktywnym `RNR`.'
          ]
        },
        {
          symptom: 'Magazynowe punkty dostępowe AP5010 / AP5020 Standard Power nagle zrzucają radio 6 GHz co 24–48 godzin',
          causes: [
            'AP stracił sygnał GPS/GNSS lub wychodzący ruch HTTPS do XIQ AFC zawiódł w momencie wygasania 24-godzinnej dzierżawy pasma AFC.'
          ],
          resolution: [
            'Wykonaj `show afc status` i `show iqagent`; zweryfikuj widoczność nieba GNSS / tolerancję wysokości na planie XIQ Floorplan oraz nieprzerwany dostęp TCP 443 do XIQ AFC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego ExtremeCloud IQ zaleca 20/40 MHz w paśmie 5 GHz w gęstych biurach, natomiast w 6 GHz rekomenduje 80 MHz (lub 160 MHz)?',
          a: 'W paśmie 5 GHz dostępne widmo nie-DFS jest bardzo ciasne — wymuszanie kanałów 80 MHz na sąsiednich AP wyczerpuje wolne bloki i wywołuje silne zakłócenia współkanałowe (CCI) oraz kolizje ukrytych stacji. W 6 GHz (1200 MHz USA / 500 MHz UE) dostępnych jest siedem kanałów 160 MHz lub czternaście 80 MHz nienachodzących na siebie i pozbawionych radarów DFS — dając czyste szerokie kanały bez nakładania się sąsiadów.',
          difficulty: 'Senior'
        },
        {
          q: 'Wyjaśnij skutki operacyjne utraty łączności z XIQ Cloud na 36 godzin przez magazynowy AP pracujący w trybie 6 GHz Standard Power (AFC) z antenami kierunkowymi.',
          a: 'Regulacje FCC/ETSI dla Standard Power nakazują posiadanie ważnej zgody Automated Frequency Coordination (AFC) odnawianej co najmniej co 24 godziny. Jeśli AP nie odnowi dzierżawy w XIQ Cloud AFC Proxy przed wygaśnięciem, przepisy wymuszają natychmiastowe wyłączenie nadawania Standard Power w 6 GHz — zrzucając klientów na 5 GHz do chwili przywrócenia połączenia z AFC.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audyt trybu Dual-5GHz SDR, budżetu PoE dla 6 GHz oraz gotowości rozgłaszania RNR',
        objectives: [
          'Sprawdzić stany radiów `wifi0`/`wifi1`/`wifi2` i zapas mocy `show system power` na Extreme AP.',
          'Skonfigurować sklonowany XIQ Radio Profile testujący 20/40 MHz (5 GHz) + 80 MHz PSC (6 GHz) z włączonym RNR.'
        ],
        steps: [
          'Wykonaj `show interface wifi0..2` oraz `show system power` na labowym AP, potwierdzając negocjację 802.3bt Class 5/6 PoE.',
          'Sprawdź `show acsp channel-info` i potwierdź, że SSID 6 GHz używa WPA3 oraz reklamy `RNR` w beaconach 5 GHz.',
          'Zasymuluj spadek PoE do 15.4W (`802.3af`) lub zbadaj tabele budżetu PoE, zapisując kolejność ograniczania torów radiowych/MIMO.'
        ]
      }
    }
  );

  regTopic(
    'extreme-xiq-monitoring-cloud-tshoot',
    {
      title: 'XIQ Client360, ML-детекція аномалій CoPilot і хмарний Remote CLI / Packet Capture траблшутинг',
      designBrief: 'Локалізуйте дротові й бездротові інциденти користувачів за лічені хвилини за допомогою таймлайнів XIQ Client360, зрозумілих ML-баз CoPilot, вихідного WebSSH Remote CLI через IQAgent і зняття PCAP із хмари.',
      overview: 'Колись розслідування скарг «у 4-му корпусі повільний Wi-Fi або розетка» серед сотень комутаторних шаф вимагало заходити по SSH на кожен комутатор через jump-сервери. **ExtremeCloud IQ (XIQ)** об’єднує посесійні таймлайни онбордингу (**Client360**), багатотижневі ML-бази аномалій (**CoPilot**) і прокладений вихідним тунелем **Remote CLI / WebSSH + Packet Capture** прямо у браузері. Розмежування бездротових RF-повторів, тайм-аутів DHCP/RADIUS і втрат на аплінку комутатора у Client360 перетворює розмиті тікети на точні фікси рівнів L1–L7.',
      keyConcepts: [
        {
          term: 'Таймлайн підключення та роумінгу XIQ Client360',
          detail: 'Візуалізує кожен етап клієнтської сесії окремо з мілісекундною точністю: **802.11 Association -> EAP/802.1X Authentication (затримка RADIUS) -> DHCP DORA (час offer/ack) -> DNS Resolution -> Gateway ARP/Throughput**. Якщо Association зелена (12 ms), а DHCP показує 4,200 ms тайм-аут, інженер миттєво припиняє звинувачувати RF і перевіряє `ip dhcp-relay` або snooping!'
        },
        {
          term: 'CoPilot — пояснювана ML-детекція аномалій',
          detail: 'Замість статичних порогів (які засипають пошту спамом), CoPilot вивчає багатотижневі профілі майданчика для **PoE Power Draw/Overload**, **Wi-Fi Efficiency & Channel Utilization**, **DFS Radar Strikes**, **Uplink Port Errors/Half-Duplex** і **DHCP/DNS Latency** — піднімаючи тривогу лише при стійкому відхиленні з готовими рекомендаціями.'
        },
        {
          term: 'Remote CLI / WebSSH крізь вихідний тунель IQAgent',
          detail: 'Оскільки Switch Engine, Fabric Engine і Extreme AP тримають постійні вихідні `TCP 443` TLS-тунелі через `IQAgent`, XIQ виконує команди **Remote CLI** (`show mlag peer`, `show isis adjacencies`, `show netlogin session`) прямо у браузері без жодних вхідних NAT-прокидань, без VPN jump-хостів і з повним аудитом RBAC!'
        },
        {
          term: 'Хмарне дротове й бездротове захоплення пакетів (`.pcap`)',
          detail: 'XIQ запускає точкове захоплення 802.11-кадрів (із радіозаголовками та ретрансляціями) або дзеркалення порту/ACL комутатора прямо з Device360 (`Tools -> Packet Capture`) і вивантажує обмежені `.pcap` файли в XIQ для розбору у Wireshark.'
        }
      ],
      architectureDetails: [
        'Digital Twin проти перевірки на живому залізі: XIQ CoPilot також виконує перевірки конфігурації **Digital Twin** і кореляцію **Explainable Anomaly** — завжди звіряйте позначений CoPilot порт комутатора (`Device360 -> Interface Diagnostics`) з фізичною оптичною потужністю DOM (`show ports transceiver`), виділенням PoE (`show inline-power`) та лічильниками CRC до виїзду інженера на майданчик.',
        'Дисципліна смуги та безпеки під час захоплення пакетів із хмари: ніколи не вмикайте невідфільтрований захват `all-traffic` на 25G/40G транках ядра через XIQ; завжди фільтруйте за MAC/VLAN цільового клієнта й обмежуйте тривалість (напр., 30–60 секунд / ліміт пакетів), щоб не навантажувати CPU точки доступу чи комутатора.',
        'Передумови та застереження щодо операційних ризиків: точність розбивки RADIUS/DHCP у Client360 залежить від синхронізації годинників NTP на комутаторах, AP і серверах RADIUS/DHCP, а також наявності ліцензій телеметрії/CoPilot (`XIQ Pilot` + підписка CoPilot). Пам’ятайте, що Remote CLI працює безпосередньо на робочому обладнанні — уникайте руйнівних `reboot` або небуферизованого `debug` без резервного консольного доступу.',
        'Детермінована процедура відкату: діагностичні запити (`show ...`, обмежений `Packet Capture`) не вносять змін; якщо через Remote CLI застосовано тимчасову діагностичну дію (напр., тестовий перезапуск порту чи тимчасове дзеркало), зупиніть захвати (`Monitor -> Tools -> Stop Capture`), приберіть тестові дзеркала і впевніться, що `XIQ Config Sync` світиться зеленим `In Sync` (без небажаного ручного дрейфу CLI).'
      ],
      cliTitles: [
        'Послідовність тріажу Remote CLI через XIQ Device360 WebSSH (Switch Engine)',
        'Перевірка потокової телеметрії CoPilot і здоров’я IQAgent (Switch Engine та AP)'
      ],
      expected: 'Simulated evidence (offline lab model): Client360 вказує, що клієнт `00:11:22:aa:bb:cc` падає саме на **етапі DHCP** (`3800 ms` timeout, тоді як Association та 802.1X проходять за `45 ms`); Remote CLI підтверджує, що у `show ip-security dhcp-snooping` бракує `trusted` на щойно заміненому транку аплінку `49`, тоді як `show ports 49-50 transceiver` показує справний прийом `-2.8 dBm` RX.',
      troubleshooting: [
        {
          symptom: 'Helpdesk ескалує «У східному крилі не працює Wi-Fi», але AP у XIQ зелені й Client360 показує сильний `-58 dBm` RSSI',
          causes: [
            'Association і 802.1X проходять чисто, тоді як метрики Authentication/DHCP/DNS у Client360 показують **DHCP Offer timeout** (немає `dhcp-relay`, вичерпано пул або недовірений порт `dhcp-snooping` на аплінку) або великий **RADIUS timeout** (>2000 ms).'
          ],
          resolution: [
            'Відкрийте `XIQ Client360` для 3 проблемних клієнтів, щоб побачити точну провалену фазу (`802.1X` vs `DHCP` vs `DNS` vs `RF Retries`), і за допомогою Remote CLI на підключеному комутаторі доступу (`show fdb`, `show ip-security dhcp-snooping`, `show netlogin`) усуньте дротову першопричину.'
          ]
        },
        {
          symptom: 'CoPilot генерує стійку аномалію `Uplink Efficiency / Port Congestion` або `PoE Overload` у шафі 3B ще до скарг користувачів',
          causes: [
            'Незбіг напівдуплексу (`100M/Half`) на пошкодженому патч-корді, брудна оптика (`rxerrors` / зростання FCS) або вихід з ладу одного БЖ, що обрізав PoE-бюджет нижче вимог AP Class 6.'
          ],
          resolution: [
            'Перевірте `Device360 -> Port Diagnostics` і запустіть `show ports <p> rxerrors` + `show inline-power stats` через Remote CLI; замініть деградований патч-корд/оптику або відновіть резервний БЖ до початку робочого дня.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як XIQ Client360 не дає інженеру змарнувати годину на підкручування RF-каналів Wi-Fi, коли справжній збій криється у дротовому DHCP або RADIUS?',
          a: 'Client360 розкладає кожну клієнтську сесію на окремі виміряні етапи — 802.11 Association, затримка 802.1X/RADIUS, затримка DHCP DORA, затримка DNS та RF SNR/Retries. Коли видно зелений `-55 dBm` сигнал і 15 ms асоціацію в парі з червоним тайм-аутом DHCP 4,000 ms, це миттєво доводить справність бездротового рівня і переводить пошук на DHCP snooping, helper-address чи VLAN-транкінг.',
          difficulty: 'Senior'
        },
        {
          q: 'Чому XIQ Remote CLI дозволяє діагностувати захищений фаєрволом філіальний комутатор за операторським NAT без прокидання вхідних SSH-портів чи локального jump-сервера?',
          a: 'Оскільки `IQAgent` на Switch Engine, Fabric Engine і Extreme AP самостійно ініціює та тримає **вихідне** TLS-з’єднання (`TCP 443`) до ExtremeCloud IQ. XIQ проксіює автентифіковану браузерну WebSSH-сесію адміністратора всередину цього вже відкритого вихідного TLS-тунелю, обходячи NAT і не відкриваючи вхідних портів керування.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: кореляція фаз підключення Client360 із дротовою діагностикою комутатора через Remote CLI',
        objectives: [
          'Розрізняти сигнатури збоїв RF проти 802.1X проти DHCP у телеметрії Client360.',
          'Виконувати неруйнівну перевірку Remote CLI (`show fdb`, `show netlogin`, `show ports transceiver`) через IQAgent.'
        ],
        steps: [
          'Простежте тестового клієнта в Client360 / `show station` на AP та занотуйте точні таймінги Association, Auth, DHCP і DNS.',
          'Використайте Remote CLI на верхньому комутаторі доступу для трасування MAC клієнта (`show fdb`, `show netlogin session`) та перевірки оптичного DOM і лічильників CRC на аплінку.',
          'Оформіть план обмеженого 30-секундного захоплення пакетів із фільтрацією за MAC для локалізації плаваючих втрат DHCP.'
        ]
      }
    },
    {
      title: 'XIQ Client360, wykrywanie anomalii ML CoPilot i chmurowe Remote CLI / Packet Capture',
      designBrief: 'Diagnozuj incydenty przewodowe i bezprzewodowe użytkowników w kilka minut dzięki osiom czasu XIQ Client360, wyjaśnialnym bazom ML CoPilot, wychodzącemu tunelowi WebSSH Remote CLI i chmurowemu przechwytywaniu PCAP.',
      overview: 'Diagnostyka zgłoszeń typu „Wi-Fi lub gniazdko w Budynku 4 działa wolno” wśród setek szaf wymagała kiedyś skakania po SSH przez serwery przesiadkowe. **ExtremeCloud IQ (XIQ)** łączy w przeglądarce osie czasu logowania klientów (**Client360**), wielotygodniowe modele bazowe uczenia maszynowego (**CoPilot**) oraz tunelowane wychodząco **Remote CLI / WebSSH + Packet Capture**. Odróżnienie retransmisji radiowych RF od timeoutów DHCP/RADIUS czy błędów uplinku w Client360 zamienia niejasne zgłoszenia w konkretne poprawki L1–L7.',
      keyConcepts: [
        {
          term: 'Oś czasu onboardingu i roamingu XIQ Client360',
          detail: 'Obrazuje każdy etap podróży klienta z milisekundową precyzją: **802.11 Association -> EAP/802.1X Authentication (opóźnienie RADIUS) -> DHCP DORA (czas offer/ack) -> DNS Resolution -> Gateway ARP/Throughput**. Gdy Association świeci na zielono (12 ms), a DHCP wykazuje timeout 4,200 ms, inżynier natychmiast przestaje obwiniać RF i sprawdza `ip dhcp-relay` lub snooping!'
        },
        {
          term: 'CoPilot — wyjaśnialne wykrywanie anomalii ML',
          detail: 'Zamiast sztywnych progów (zalewających skrzynki fałszywymi alarmami), CoPilot uczy się wielotygodniowych baz dla **PoE Power Draw/Overload**, **Wi-Fi Efficiency & Channel Utilization**, **DFS Radar Strikes**, **Uplink Port Errors/Half-Duplex** oraz **DHCP/DNS Latency** — zgłaszając anomalie tylko przy trwałym odchyleniu wraz z sugerowanym rozwiązaniem.'
        },
        {
          term: 'Remote CLI / WebSSH przez wychodzący tunel IQAgent',
          detail: 'Ponieważ Switch Engine, Fabric Engine i AP utrzymują stałe wychodzące tunele TLS `TCP 443` przez `IQAgent`, XIQ wykonuje polecenia **Remote CLI** (`show mlag peer`, `show isis adjacencies`, `show netlogin session`) wprost w przeglądarce bez przekierowań portów przychodzących NAT, bez jump hostów VPN i z pełnym audytem RBAC!'
        },
        {
          term: 'Chmurowe przechwytywanie pakietów przewodowych i Wi-Fi (`.pcap`)',
          detail: 'XIQ uruchamia ukierunkowane przechwytywanie ramek 802.11 (z nagłówkami radiowymi i retransmisjami) albo mirroringu portu/ACL prosto z Device360 (`Tools -> Packet Capture`) i przesyła ograniczone pliki `.pcap` do analizy w Wiresharku.'
        }
      ],
      architectureDetails: [
        'Digital Twin vs weryfikacja na sprzęcie: XIQ CoPilot uruchamia również testy konfiguracji **Digital Twin** i korelację **Explainable Anomaly** — zawsze weryfikuj wskazany przez CoPilot port przełącznika (`Device360 -> Interface Diagnostics`) pod kątem mocy optyki DOM (`show ports transceiver`), alokacji PoE (`show inline-power`) i liczników CRC przed wysłaniem technika.',
        'Dyscyplina pasma i bezpieczeństwa przy chmurowym PCAP: nigdy nie włączaj niefiltrowanego zrzutu `all-traffic` na tranku rdzeniowym 25G/40G z poziomu XIQ; zawsze filtruj po MAC/VLAN docelowego klienta oraz ograniczaj czas (np. 30–60 sekund / limit pakietów), by nie przeciążyć CPU punktu dostępowego ani przełącznika.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: dokładność etapów RADIUS/DHCP w Client360 zależy od synchronizacji czasu NTP między przełącznikami, AP a serwerami RADIUS/DHCP oraz aktywnych licencji (`XIQ Pilot` + CoPilot). Pamiętaj, że Remote CLI działa na żywym sprzęcie produkcyjnym — unikaj destrukcyjnych poleceń `reboot` i nieograniczonego `debug` bez konsoli OOB.',
        'Deterministyczna procedura wycofania: zapytania diagnostyczne (`show ...`, limitowany `Packet Capture`) są bezinwazyjne; jeśli przez Remote CLI wprowadzono tymczasową akcję testową (np. restart portu lub tymczasowy mirror), wyłącz zrzuty (`Monitor -> Tools -> Stop Capture`), usuń tymczasowe mirrory i potwierdź zielony status `XIQ Config Sync: In Sync` (brak niepożądanego dryfu).'
      ],
      cliTitles: [
        'Sekwencja triażu Remote CLI wykonywana przez XIQ Device360 WebSSH (Switch Engine)',
        'Sprawdzenie strumieniowej telemetrii CoPilot oraz stanu IQAgent (Switch Engine i AP)'
      ],
      expected: 'Simulated evidence (offline lab model): Client360 wskazuje, że klient `00:11:22:aa:bb:cc` zawodzi dokładnie na **etapie DHCP** (`3800 ms` timeout przy Association i 802.1X w `45 ms`); Remote CLI potwierdza brak `trusted` w `show ip-security dhcp-snooping` na świeżo wymienionym tranku uplink `49`, podczas gdy `show ports 49-50 transceiver` wykazuje zdrowy odbiór `-2.8 dBm` RX.',
      troubleshooting: [
        {
          symptom: 'Helpdesk zgłasza „Wi-Fi we wschodnim skrzydle nie działa”, ale AP w XIQ są zielone, a Client360 pokazuje silny `-58 dBm` RSSI',
          causes: [
            'Association i 802.1X kończą się sukcesem, podczas gdy wskaźniki Authentication/DHCP/DNS w Client360 pokazują **DHCP Offer timeout** (brak `dhcp-relay`, wyczerpana pula DHCP lub niezaufany port `dhcp-snooping`) albo wysoki **RADIUS timeout** (>2000 ms).'
          ],
          resolution: [
            'Otwórz `XIQ Client360` dla 3 dotkniętych klientów, by ustalić dokładny etap awarii (`802.1X` vs `DHCP` vs `DNS` vs `RF Retries`), a następnie przez Remote CLI na przełączniku dostępowym (`show fdb`, `show ip-security dhcp-snooping`, `show netlogin`) napraw usterkę po stronie kablowej.'
          ]
        },
        {
          symptom: 'CoPilot zgłasza trwałą anomalię `Uplink Efficiency / Port Congestion` lub `PoE Overload` w szafie 3B zanim pojawią się skargi',
          causes: [
            'Niezgodność half-duplex (`100M/Half`) na wadliwym patchcordzie, zabrudzone włókno (`rxerrors` / przyrost FCS) lub awaria jednego zasilacza ucinająca budżet PoE poniżej wymogów AP Class 6.'
          ],
          resolution: [
            'Zbadaj `Device360 -> Port Diagnostics` i uruchom `show ports <p> rxerrors` + `show inline-power stats` w Remote CLI; wymień uszkodzony patchcord/światłowód lub przywróć zasilacz przed godzinami szczytu.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'W jaki sposób XIQ Client360 chroni inżyniera przed marnowaniem godziny na strojenie kanałów Wi-Fi, gdy prawdziwa awaria leży w kablowym DHCP lub RADIUS?',
          a: 'Client360 dzieli każdą sesję klienta na osobno mierzone fazy — 802.11 Association, opóźnienie 802.1X/RADIUS, opóźnienie DHCP DORA, DNS oraz RF SNR/Retries. Widok zielonego sygnału `-55 dBm` i 15 ms asocjacji przy czerwonym timeoucie DHCP 4,000 ms natychmiast dowodzi zdrowia warstwy radiowej i kieruje diagnostykę na DHCP snooping, helper-address lub tranki VLAN.',
          difficulty: 'Senior'
        },
        {
          q: 'Dlaczego XIQ Remote CLI pozwala serwisować przełącznik w oddziale za zaporą i operatorskim NAT bez konfigurowania przychodzącego przekierowania portów SSH czy lokalnego jump hosta?',
          a: 'Ponieważ `IQAgent` na Switch Engine, Fabric Engine i punktach dostępowych Extreme nawiązuje i utrzymuje **wychodzące** połączenie TLS (`TCP 443`) do ExtremeCloud IQ. XIQ tuneluje uwierzytelnioną sesję WebSSH administratora w głąb tego ustanowionego kanału wychodzącego, omijając NAT i nie wystawiając żadnych otwartych portów zarządzania.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Korelacja faz onboardingu Client360 z przewodową diagnostyką przełącznika w Remote CLI',
        objectives: [
          'Rozróżnić sygnatury błędów RF vs 802.1X vs DHCP w telemetrii Client360.',
          'Wykonać bezinwazyjną weryfikację Remote CLI (`show fdb`, `show netlogin`, `show ports transceiver`) przez IQAgent.'
        ],
        steps: [
          'Prześledź testowego klienta w Client360 / `show station` na AP i zapisz dokładne czasy Association, Auth, DHCP i DNS.',
          'Użyj Remote CLI na przełączniku dostępowym do namierzenia adresu MAC (`show fdb`, `show netlogin session`) oraz kontroli DOM optyki i błędów CRC na uplinku.',
          'Przygotuj plan ograniczonego 30-sekundowego przechwytywania pakietów z filtrem MAC dla przerywanych strat DHCP.'
        ]
      }
    }
  );

  regTopic(
    'extreme-xiq-se-extremecontrol-nac',
    {
      title: 'ExtremeCloud IQ Site Engine (XIQ-SE) і ExtremeControl NAC проти Aruba ClearPass та Cisco ISE',
      designBrief: 'Проєктуйте локальні/гібридні кластери HA NAC XIQ-SE + ExtremeControl із динамічними Policy Profiles і призначенням Fabric Attach I-SID — і порівнюйте архітектурні компроміси з XIQ Cloud NAC, ClearPass і Cisco ISE.',
      overview: 'Тоді як **XIQ Cloud NAC & Universal ZTNA** пасують хмарно-орієнтованим розподіленим організаціям, великі лікарні, університети, оборонні підприємства й мультивендорні мережі часто потребують локальних рішень **ExtremeCloud IQ - Site Engine (XIQ-SE)** у парі з **ExtremeControl (EAC)**. XIQ-SE дає глибоку мультивендорну видимість через SNMP/CLI/Flow, автоматизовані воркфлоу та **ExtremeAnalytics**, а відмовостійкі пари ExtremeControl застосовують 802.1X/MAB/Captive-Portal — повертаючи **Extreme Policy Profiles** (`Filter-ID`) на Switch Engine або динамічні **Fabric Attach I-SID** на Fabric Engine.',
      keyConcepts: [
        {
          term: 'Локальна архітектура XIQ-SE + ExtremeControl',
          detail: '**XIQ-SE** виступає центральним мозком політик і керування (GUI, рушій правил/ідентичності, ExtremeAnalytics, Workflows), а розподілені **ExtremeControl Engines (RADIUS/CoA-вузли)** стоять локально біля кампусних ядер у парах active/active або primary/backup — автентифікуючи дротові й бездротові пристрої навіть при обриві WAN чи хмари!'
        },
        {
          term: 'Механіка застосування політик: Extreme Policy Profile проти Dynamic I-SID і dACL',
          detail: 'Після проходження 802.1X/MAB/Captive Portal ExtremeControl повертає **ім’я Policy Profile (`Filter-ID`)** або **RFC 3580 VLAN + VSA FA I-SID** (`Extreme-Dynamic-Config` / `Filter-ID`), а не сотні крихких посесійних рядків dACL. Switch Engine активує скомпільований в ASIC апаратний Policy Profile (`VLAN + QoS + L2-L4 ACL`), а Fabric Attach автоматично сигналізує призначений I-SID у SPBM!'
        },
        {
          term: 'XIQ-SE Cloud Connector проти чистого XIQ Cloud NAC',
          detail: '**XIQ Cloud NAC / Universal ZTNA** запускає хмарний RADIUS/RadSec (`TCP 2083`), ідеальний для невеликих філій без локальних VM NAC. **XIQ-SE + ExtremeControl** працює локально на ESXi/Hyper-V/залізі, підтримуючи **ізольовані OT-мережі (air-gapped)**, глибоку мультивендорну підтримку (Cisco/Aruba/Juniper) та складні сценарії AD/LDAP/SQL/MDM — з опційною синхронізацією інвентарю в XIQ Cloud через Cloud Connector.'
        },
        {
          term: 'ExtremeControl проти Cisco ISE проти HPE Aruba ClearPass',
          detail: 'Усі троє застосовують RADIUS 802.1X/MAB/CoA. **Cisco ISE** домінує в екосистемах Cisco TrustSec SGT / Catalyst Center; **HPE Aruba ClearPass** вирізняється у різнорідних мультивендорних мережах і з Downloadable User Role (DUR/UBT); **ExtremeControl** дає неперевершену нативну синергію з **Extreme Policy Profiles + Fabric Connect I-SID** разом із вбудованим мультивендорним NMS XIQ-SE.'
        }
      ],
      architectureDetails: [
        'Локальна виживаність NAC і тюнінг dead-time RADIUS: налаштовуйте primary + secondary IP ExtremeControl Engine на кожному Switch Engine (`configure radius netlogin primary/secondary`) та Fabric Engine (`radius server host ...`) із жорсткими таймерами ретрансляцій (`timeout 3`, `retries 2`) І локальним **Fail-Open / Critical Policy Profile** (`authentication-failure` або обмежена роль виживання) для критичних портів лікарень/OT на випадок недоступності обох вузлів NAC.',
        'Режим Multi-Auth на порту (IP-телефон + робоча станція): на Switch Engine увімкніть одночасно `netlogin dot1x mac` та задайте `configure policy maptable response both` (або `tunnel-attributes`), щоб VoIP-телефон по LLDP-MED автентифікувався через MAB/LLDP у Voice Policy Profile, а ПК за ним — через EAP-TLS у Corporate Policy Profile на тій самій розетці.',
        'Передумови та застереження щодо операційних ризиків: перед переведенням ExtremeControl із режиму **Audit / Monitor Mode** (`Policy Profile: Monitor-Permit-All`) у суворий **Enforce Mode** проведіть аудит 100% безголових OT/IoT-пристроїв (принтери, зчитувачі перепусток, HVAC, медвізки) в інвентарі ExtremeControl End-System, щоб брак MAB/профілювальника не зупинив виробництво у день переходу! Перевірте двосторонню досяжність **RADIUS CoA (`UDP 3799`)** між ExtremeControl Engines та IP керування/NAS комутаторів.',
        'Детермінована процедура відкату: зарезервуйте порти `netlogin` Switch Engine в XIQ-SE `Archive` до ввімкнення блокування. Якщо хибна політика ExtremeControl чи падіння AD/LDAP заблокує легітимних користувачів, тимчасово перемкніть відповідне правило ExtremeControl у **Default Quarantine-Safe / Permit-Fallback Profile** (або вибірково скоригуйте режим `configure netlogin` у проблемній шафі) без перезавантаження комутаторів чи розриву активних сесій.'
      ],
      cliTitles: [
        'Switch Engine NetLogin + резервований ExtremeControl RADIUS, CoA та прив’язка Extreme Policy',
        'Перевірка активних сесій NetLogin, застосованих Policy Profiles та лічильників RADIUS CoA'
      ],
      comparisonTable: {
        title: 'Порівняння корпоративних NAC: ExtremeControl проти XIQ Cloud NAC проти ClearPass проти Cisco ISE',
        headers: ['Критерій', 'XIQ-SE + ExtremeControl', 'XIQ Cloud NAC / Universal ZTNA', 'HPE Aruba ClearPass', 'Cisco ISE 3.x'],
        rows: [
          ['Модель розгортання', 'On-Prem / Private Cloud VM (готові до air-gap)', 'Cloud-Native мікросервіси + RadSec (TCP 2083)', 'On-Prem / Cloud VM (Publisher/Subscriber)', 'On-Prem / Cloud VM (PAN/MnT/PSN)'],
          ['Сумісність із Extreme Fabric / Policy', 'Нативний Policy Profile + динамічний I-SID Fabric Attach', 'Нативний Instant Secure Port + єдина політика ZTNA', 'Мультивендорний RADIUS / Filter-ID', 'Мультивендорний RADIUS; найсильніший із Catalyst SGT'],
          ['Мультивендорна комутація', 'Сильна (Extreme, Cisco, Aruba, Juniper)', 'Найкраща зі Switch/Fabric Engine та Extreme AP', 'Лідер мультивендорності + Aruba DUR/UBT', 'Сильна мультивендорна; найкраща у Cisco TrustSec'],
          ['Головна операційна перевага', 'Єдиний пакет NMS + Workflows + NAC + Analytics', 'Нуль локальних серверів NAC; об’єднані identity + ZTNA', 'Гнучкі ролі/політики та екосистема MDM', 'Глибока інтеграція з pxGrid, TrustSec SGT і Catalyst Center']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show netlogin session summary` показує клієнта A (`dot1x`, `EAP-TLS`) із `Policy Profile 10 (CORP_DATA)` та IP-телефон B (`mac`) із `Policy Profile 20 (VOICE_MED)` одночасно на порту `1:5`; `show radius dynamic-authorization` підтверджує чистий прийом і підтвердження пакетів CoA при переведенні тестового MAC у карантин з ExtremeControl.',
      troubleshooting: [
        {
          symptom: 'У GUI ExtremeControl клієнт має `Policy: Quarantine`, але робоча станція зберігає корпоративний доступ аж до перезавантаження',
          causes: [
            'На комутаторі не налаштовано RADIUS Dynamic Authorization (**CoA UDP 3799**) (`configure radius dynamic-authorization`) або його ріже ACL/фаєрвол між ExtremeControl і NAS `client-ip` комутатора.',
            'Вимкнено RADIUS Accounting (`1813`), тож ExtremeControl не знає активного `Acct-Session-Id` для надсилання валідного CoA bounce/reauth.'
          ],
          resolution: [
            'Перевірте `show radius` і `show radius dynamic-authorization` на Switch Engine; впевніться, що `radius-accounting netlogin` та `dynamic-authorization` містять точні IP вузлів ExtremeControl зі спільним секретом.'
          ]
        },
        {
          symptom: 'Fabric Attach + ExtremeControl не піднімає динамічний I-SID, коли новий IoT-датчик вмикається у крайовий порт Switch Engine',
          causes: [
            'ExtremeControl повернув лише RFC 3580 VLAN без атрибута Extreme Fabric Attach I-SID VSA (або `fa` вимкнено/не автентифіковано на аплінку між Switch Engine і Fabric Engine BEB).'
          ],
          resolution: [
            'Перевірте атрибути RADIUS Access-Accept у ExtremeControl End-System Details ТА запустіть `show fabric-attach assignment` на Switch Engine + `show fa assignment` на BEB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Коли провідний архітектор обере локальний XIQ-SE + ExtremeControl замість XIQ Cloud NAC / Universal ZTNA?',
          a: 'Обирайте **XIQ-SE + ExtremeControl** для ізольованих (air-gapped) OT/оборонних об’єктів, великих мультивендорних кампусів (що поєднують шафи Extreme, Cisco й Aruba під одним NAC), середовищ із критичною вимогою локальної автономності при обриві WAN або команд, яким потрібні інтегровані SNMP/CLI воркфлоу й потік-телеметрія ExtremeAnalytics. Обирайте **XIQ Cloud NAC / Universal ZTNA** для розподілених cloud-first офісів без локальних VM NAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому ExtremeControl RADIUS CoA може тихо не спрацьовувати на Switch Engine навіть тоді, коли початкова 802.1X-автентифікація і призначення Policy Profile працюють бездоганно?',
          a: 'Початковий 802.1X ініціює комутатор на UDP `1812`, тоді як CoA **ініціює сервер** на UDP `3799` у бік `client-ip` комутатора, що вимагає одночасно і `enable radius-accounting` (щоб ExtremeControl відстежував `Acct-Session-Id`), І явного запису `configure radius dynamic-authorization server <ip>` зі збіжним shared secret.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: налаштування Multi-Auth NetLogin на Switch Engine + політики ExtremeControl та перевірка CoA',
        objectives: [
          'Перевірити одночасне призначення Policy Profile для 802.1X (ПК) + MAB (IP-телефон) на одному порту Switch Engine.',
          'Підтвердити роботу RADIUS Accounting + UDP 3799 CoA без розриву фізичного лінка.'
        ],
        steps: [
          'Створіть Policy Profiles `CORP_DATA` (`pvid 110`) та `VOICE_MED` (`pvid 120`, `cos 5`), налаштуйте primary/secondary RADIUS + `dynamic-authorization` і ввімкніть `netlogin dot1x mac`.',
          'Автентифікуйте тестові ПК і телефон на порту `1:5` та інспектуйте `show netlogin session ports 1:5` і `show policy state`.',
          'Викличте зміну профілю через CoA (`CORP_DATA` -> `GUEST_ISOLATE`) і переконайтеся, що лічильники `show radius dynamic-authorization` зросли.'
        ]
      }
    },
    {
      title: 'ExtremeCloud IQ Site Engine (XIQ-SE) i ExtremeControl NAC vs Aruba ClearPass oraz Cisco ISE',
      designBrief: 'Projektuj lokalne/hybrydowe klastry HA NAC XIQ-SE + ExtremeControl z dynamicznymi profilami Policy Profile i przypisaniem Fabric Attach I-SID — porównując architekturę z XIQ Cloud NAC, ClearPass i Cisco ISE.',
      overview: 'Podczas gdy **XIQ Cloud NAC & Universal ZTNA** świetnie sprawdzają się w rozproszonych organizacjach cloud-first, duże szpitale, uniwersytety, zakłady przemysłowe i wieloproducenckie korporacje często wymagają lokalnych wdrożeń **ExtremeCloud IQ - Site Engine (XIQ-SE)** z silnikami **ExtremeControl (EAC)**. XIQ-SE zapewnia głęboką widoczność SNMP/CLI/Flow, automatyczne przepływy pracy i **ExtremeAnalytics**, a nadmiarowe pary ExtremeControl egzekwują 802.1X/MAB/Captive-Portal — zwracając **Extreme Policy Profiles** (`Filter-ID`) na Switch Engine lub dynamiczne **Fabric Attach I-SID** na Fabric Engine.',
      keyConcepts: [
        {
          term: 'Lokalna architektura XIQ-SE + ExtremeControl',
          detail: '**XIQ-SE** pełni rolę centralnego mózgu polityk i zarządzania (GUI, silnik reguł tożsamości, ExtremeAnalytics, Workflows), a rozproszone **ExtremeControl Engines (apliance RADIUS/CoA)** stoją blisko rdzeni kampusów w parach active/active lub primary/backup — uwierzytelniając urządzenia przewodowe i Wi-Fi nawet podczas zerwania łączy WAN/chmury!'
        },
        {
          term: 'Mechanizm egzekwowania: Extreme Policy Profile vs Dynamic I-SID vs dACL',
          detail: 'Po uwierzytelnieniu 802.1X/MAB/Captive Portal ExtremeControl zwraca **nazwę Policy Profile (`Filter-ID`)** lub **RFC 3580 VLAN + VSA FA I-SID** (`Extreme-Dynamic-Config` / `Filter-ID`), zamiast pchać setki wrażliwych reguł dACL na każdą sesję. Switch Engine aktywuje skompilowany sprzętowo w ASIC Policy Profile (`VLAN + QoS + L2-L4 ACL`), a Fabric Attach dynamicznie sygnalizuje I-SID do SPBM!'
        },
        {
          term: 'XIQ-SE Cloud Connector vs czyste XIQ Cloud NAC',
          detail: '**XIQ Cloud NAC / Universal ZTNA** oferuje chmurowy RADIUS/RadSec (`TCP 2083`) bez lokalnych maszyn wirtualnych NAC w małych oddziałach. **XIQ-SE + ExtremeControl** działa lokalnie na ESXi/Hyper-V/sprzęcie, obsługując **odizolowane sieci OT (air-gapped)**, przełączniki innych firm (Cisco/Aruba/Juniper) oraz integracje AD/LDAP/SQL/MDM — opcjonalnie synchronizując zasoby z XIQ Cloud przez Cloud Connector.'
        },
        {
          term: 'ExtremeControl vs Cisco ISE vs HPE Aruba ClearPass',
          detail: 'Wszystkie trzy realizują RADIUS 802.1X/MAB/CoA. **Cisco ISE** dominuje w jednolitych sieciach Cisco TrustSec SGT / Catalyst Center; **HPE Aruba ClearPass** błyszczy w środowiskach wieloproducenckich oraz z Downloadable User Role (DUR/UBT); **ExtremeControl** oferuje natywną synergię z **Extreme Policy Profiles + Fabric Connect I-SID** połączoną z pełnym NMS XIQ-SE.'
        }
      ],
      architectureDetails: [
        'Lokalne przetrwanie NAC i strojenie dead-time RADIUS: konfiguruj adresy primary + secondary ExtremeControl Engine na każdym Switch Engine (`configure radius netlogin primary/secondary`) oraz Fabric Engine (`radius server host ...`) z krótkimi timerami (`timeout 3`, `retries 2`) ORAZ lokalnym **Fail-Open / Critical Policy Profile** (`authentication-failure` lub ograniczona rola przetrwania) dla kluczowych portów szpitalnych/OT w razie awarii obu węzłów NAC.',
        'Praca Multi-Auth na porcie (Telefon IP + Stacja robocza): na Switch Engine włącz równocześnie `netlogin dot1x mac` i ustaw `configure policy maptable response both` (lub `tunnel-attributes`), aby telefon VoIP LLDP-MED uwierzytelniał się przez MAB/LLDP do Voice Policy Profile, a komputer za nim przez EAP-TLS do Corporate Policy Profile w jednym gnieździe.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed przełączeniem ExtremeControl z trybu **Audit / Monitor Mode** (`Policy Profile: Monitor-Permit-All`) na ścisły **Enforce Mode** zinwentaryzuj 100% urządzeń bezobsługowych OT/IoT (drukarki, czytniki kart, HVAC, wózki medyczne) w ExtremeControl End-System Inventory, aby brak reguł MAB/profilowania nie zablokował produkcji! Zweryfikuj dwukierunkową osiągalność **RADIUS CoA (`UDP 3799`)** między ExtremeControl Engines a adresami NAS/zarządzania przełączników.',
        'Deterministyczna procedura wycofania: wykonaj archiwizację konfiguracji portów `netlogin` w XIQ-SE `Archive` przed zaostrzeniem reguł. Jeśli błędna reguła ExtremeControl lub awaria AD/LDAP blokuje uprawnionych użytkowników, przełącz tymczasowo pasującą regułę w ExtremeControl na profil **Default Quarantine-Safe / Permit-Fallback** (lub zmień tryb `configure netlogin` na wybranej szafie) bez restartu przełączników i zrywania sesji.'
      ],
      cliTitles: [
        'Switch Engine NetLogin + redundantny ExtremeControl RADIUS, CoA i powiązanie Extreme Policy',
        'Weryfikacja aktywnych sesji NetLogin, zastosowanych Policy Profile i liczników RADIUS CoA'
      ],
      comparisonTable: {
        title: 'Porównanie systemów NAC: ExtremeControl vs XIQ Cloud NAC vs ClearPass vs Cisco ISE',
        headers: ['Wymiar', 'XIQ-SE + ExtremeControl', 'XIQ Cloud NAC / Universal ZTNA', 'HPE Aruba ClearPass', 'Cisco ISE 3.x'],
        rows: [
          ['Model wdrożenia', 'On-Prem / Private Cloud VM (gotowe na air-gap)', 'Mikrousługi Cloud-Native + RadSec (TCP 2083)', 'On-Prem / Cloud VM (Publisher/Subscriber)', 'On-Prem / Cloud VM (PAN/MnT/PSN)'],
          ['Dopasowanie do Extreme Fabric / Policy', 'Natywny Policy Profile + dynamiczny I-SID Fabric Attach', 'Natywny Instant Secure Port + spójna polityka ZTNA', 'Wieloproducencki RADIUS / Filter-ID', 'Wieloproducencki RADIUS; najmocniejszy z Catalyst SGT'],
          ['Przełączanie wieloproducenckie', 'Silne (Extreme, Cisco, Aruba, Juniper)', 'Najlepsze z Extreme Switch/Fabric Engine i AP', 'Lider wieloproducencki + Aruba DUR/UBT', 'Silne wieloproducenckie; najlepsze w Cisco TrustSec'],
          ['Kluczowa zaleta operacyjna', 'Zintegrowany NMS + Workflows + NAC + Analytics w jednym', 'Zero lokalnych serwerów NAC; tożsamość + zdalny ZTNA', 'Szczegółowe role/polityki i ekosystem MDM', 'Głęboka integracja z pxGrid, TrustSec SGT i Catalyst Center']
        ]
      },
      expected: 'Simulated evidence (offline lab model): `show netlogin session summary` wykazuje jednocześnie stację A (`dot1x`, `EAP-TLS`) w `Policy Profile 10 (CORP_DATA)` oraz telefon IP B (`mac`) w `Policy Profile 20 (VOICE_MED)` na porcie `1:5`; `show radius dynamic-authorization` potwierdza czyste odebranie i potwierdzenie pakietów CoA przy kwarantannie testowego MAC z ExtremeControl.',
      troubleshooting: [
        {
          symptom: 'GUI ExtremeControl oznacza klienta jako `Policy: Quarantine`, lecz stacja zachowuje dostęp firmowy aż do restartu',
          causes: [
            'Brakuje konfiguracji RADIUS Dynamic Authorization (**CoA UDP 3799**) na przełączniku (`configure radius dynamic-authorization`) lub ruch ten blokuje ACL/zapora między ExtremeControl a `client-ip` przełącznika.',
            'Wyłączono RADIUS Accounting (`1813`), przez co ExtremeControl nie posiada aktywnego `Acct-Session-Id` potrzebnego do wysłania poprawnego CoA.'
          ],
          resolution: [
            'Sprawdź `show radius` i `show radius dynamic-authorization` na Switch Engine; upewnij się, że `radius-accounting netlogin` oraz `dynamic-authorization` zawierają dokładne IP serwerów ExtremeControl z tym samym kluczem.'
          ]
        },
        {
          symptom: 'Fabric Attach + ExtremeControl nie przydziela dynamicznego I-SID przy wpięciu nowego czujnika IoT na porcie brzegowym Switch Engine',
          causes: [
            'ExtremeControl zwrócił wyłącznie RFC 3580 VLAN bez atrybutu Extreme Fabric Attach I-SID VSA (albo `fa` jest wyłączone/nieuwierzytelnione na uplinku do BEB Fabric Engine).'
          ],
          resolution: [
            'Sprawdź atrybuty RADIUS Access-Accept w szczegółach stacji końcowej w ExtremeControl ORAZ wykonaj `show fabric-attach assignment` na Switch Engine i `show fa assignment` na BEB.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Kiedy Główny Architekt wybierze lokalny XIQ-SE + ExtremeControl zamiast XIQ Cloud NAC / Universal ZTNA?',
          a: 'Wybierz **XIQ-SE + ExtremeControl** dla odizolowanych sieci przemysłowych OT/obronnych (air-gap), rozległych kampusów wieloproducenckich (łączących szafy Extreme, Cisco i Aruba pod jednym NAC), lokalizacji wymagających pełnej pracy bez WAN oraz zespołów chcących mieć zintegrowane narzędzia SNMP/CLI i telemetrię ExtremeAnalytics razem z NAC. Wybierz **XIQ Cloud NAC / Universal ZTNA** dla rozproszonych oddziałów cloud-first bez lokalnych serwerów NAC.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego ExtremeControl RADIUS CoA może zawodzić cicho na Switch Engine nawet wtedy, gdy początkowe uwierzytelnianie 802.1X i przydział Policy Profile działają idealnie?',
          a: 'Pierwsze uwierzytelnianie 802.1X inicjuje przełącznik na porcie UDP `1812`, natomiast CoA **inicjuje serwer** na UDP `3799` w stronę adresu NAS `client-ip` przełącznika — co wymaga zarówno `enable radius-accounting` (aby ExtremeControl znał `Acct-Session-Id`), JAK I jawnego wpisu `configure radius dynamic-authorization server <ip>` z identycznym kluczem współdzielonym.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Uruchomienie Multi-Auth NetLogin w Switch Engine + weryfikacja polityk ExtremeControl i CoA',
        objectives: [
          'Zweryfikować równoczesne przypisanie Policy Profile dla 802.1X (PC) + MAB (Telefon IP) na jednym porcie Switch Engine.',
          'Potwierdzić działanie RADIUS Accounting + UDP 3799 CoA bez zrywania połączenia fizycznego.'
        ],
        steps: [
          'Utwórz Policy Profile `CORP_DATA` (`pvid 110`) i `VOICE_MED` (`pvid 120`, `cos 5`), skonfiguruj primary/secondary RADIUS + `dynamic-authorization` i włącz `netlogin dot1x mac`.',
          'Uwierzytelnij testowy PC i telefon na porcie `1:5` oraz zbadaj `show netlogin session ports 1:5` i `show policy state`.',
          'Wyzwól zmianę profilu przez CoA (`CORP_DATA` -> `GUEST_ISOLATE`) i potwierdź przyrost liczników `show radius dynamic-authorization`.'
        ]
      }
    }
  );

  regTopic(
    'extreme-sda-vs-fabric-vs-aruba',
    {
      title: 'Порівняння кампусних архітектур: Cisco SD-Access проти Extreme Fabric Connect проти HPE Aruba CX Dynamic Segmentation',
      designBrief: 'Порівняйте Cisco SD-Access (LISP + VXLAN-GPO + Catalyst Center + ISE), Extreme Fabric Connect (SPB 802.1aq + MAC-in-MAC + I-SID) і HPE Aruba CX (VSX + EVPN/UBT + ClearPass) за контрольною площиною, інтеграцією Wi-Fi, сегментацією та стійкістю до збоїв.',
      overview: 'Тендери на корпоративні кампуси регулярно зіштовхують три докорінно різні філософії автоматизації та сегментації: **Cisco SD-Access** (оркестровані контролером LISP + VXLAN-GPO + TrustSec SGT), **Extreme Fabric Connect** (безконтролерний IS-IS SPBM + MAC-in-MAC + I-SID) і **HPE Aruba CX + Dynamic Segmentation** (розподілений VSX + ClearPass DUR + GRE User-Based Tunneling до шлюзів AOS-10). Головний мережевий архітектор оцінює кожен варіант не за маркетинговими слайдами, а за **кількістю протоколів андерлея, виживаністю при падінні контролера, петлянням бездротового трафіку й складністю діагностики Day-2**.',
      keyConcepts: [
        {
          term: 'Cisco SD-Access (Catalyst Center + LISP + VXLAN-GPO + SGT)',
          detail: 'Використовує **Catalyst Center** для розкатки маршрутизованого андерлея IS-IS, контрольну площину **LISP** map-server/resolver (відокремлює Endpoint ID від Routing Locator), площину даних **VXLAN-GPO** (переносить 16-бітні **Scalable Group Tags / SGT** у заголовках VXLAN) та **Cisco ISE** для застосування SGACL на вихідних вузлах border/edge. Fabric-точки доступу інкапсулюють трафік клієнтів у VXLAN прямо на комутаторі доступу.'
        },
        {
          term: 'Extreme Fabric Connect (SPBM 802.1aq + MAC-in-MAC + I-SID)',
          detail: 'Безконтролерна розподілена link-state площина керування **IS-IS**, що працює прямо поверх L2 Ethernet NNI лінків (`нуль IP-адрес` у ядрі!), площина даних **802.1ah MAC-in-MAC** із **24-бітними I-SID** (`L2 VSN` / `L3 VSN` / `Zero-PIM Multicast`), динамічна крайова сигналізація **Fabric Attach** через LLDP і **Extreme Policy / Universal ZTNA** на краю.'
        },
        {
          term: 'HPE Aruba CX + Dynamic Segmentation (VSX + DUR + UBT GRE)',
          detail: 'Будується навколо ядер **AOS-CX VSX** (або EVPN-VXLAN), **ClearPass Policy Manager**, локальних **Downloadable User Roles (DUR)** для довіреного корпоративного трафіку та **User-Based Tunneling (UBT)** — що інкапсулює недовірені дротові порти IoT/Guest через **GRE** прямо до **AOS-10 Gateways**, де stateful-фаєрвол **PEF** інспектує потоки L4–L7 точнісінько як Wi-Fi!'
        },
        {
          term: 'Порівняння відмови контролера та залежності контрольної площини',
          detail: 'При падінні **Catalyst Center** існуючі фабрики SD-Access продовжують форвардити (LISP крутиться на Control Plane Nodes), хоча провіжинінг зупиняється — проте втрата всіх LISP Control Plane Nodes блокує виявлення нових хостів! У **Extreme Fabric Connect** **XIQ** є лише керуванням/моніторингом: SPBM IS-IS + I-SID працюють на 100% автономно на комутаторах. В **Aruba Dynamic Segmentation** відмова AOS-10 Gateways зачіпає порти UBT, якщо не продумано кластеризацію шлюзів і локальний відкат DUR.'
        }
      ],
      architectureDetails: [
        'Компроміс гранулярності сегментації: **Cisco TrustSec (SGT)** і **Aruba PEF (L7-фаєрвол на шлюзах)** дають мікросегментацію *усередині* однієї IP-підмережі (напр., блокування SMB між двома ноутбуками у VLAN 100). **Extreme Fabric Connect** неперевершений у кришталево чистій **макросегментації** (тисячі ізольованих L2/L3 VSN I-SID із прихованим zero-IP ядром) у парі з **Extreme Policy Profiles** на портах доступу для внутрішньо-VLAN L2–L4 мікросегментації.',
        'Порівняння площини даних Wi-Fi: Cisco SD-Access Wireless термінує керування CAPWAP на WLC, а дані користувачів у VXLAN інжектує одразу на комутаторі доступу (`Fabric-enabled AP`); Aruba Central AOS-10 уніфікує дротовий UBT і бездротовий трафік на PEF-фаєрволі Gateway; точки доступу Extreme комутують трафік локально в динамічні I-SID Fabric Attach (або опційно тунелюють до ExtremeCloud Edge/Gateways), уникаючи вузького місця центрального контролера.',
        'Передумови та застереження щодо операційних ризиків: ніколи не обирайте архітектуру без аудиту навичок вашої команди експлуатації, мультивендорного спадку та меж інспекції фаєрволом! Cisco SD-Access потребує однорідного Catalyst 9000 + ISE + Catalyst Center ліцензування; Aruba UBT вимагає розрахунку пропускної здатності Gateway під тунельований дротовий трафік і запасу MTU; Extreme Fabric Connect дає максимальну простоту там, де Universal Hardware (`5420`/`5520`/`5720`) переважає у кампусних шафах та ядрі.',
        'Детермінований етап вибору (Decision Gate): перед затвердженням будь-якого 5-річного кампусного RFP проведіть **Proof of Value (PoV) на 3 комутаторах + 1 AP + 1 NAC**, перевіривши: (1) збіжність після обриву ядрової оптики, (2) 30-хвилинну автономність при відключенні NAC/контролера, (3) затримку онбордингу 802.1X + MAB і (4) час локалізації пакета/збою в день 2.'
      ],
      cliTitles: [
        'Порівняння сліду налаштування сервісу на краю: Fabric Connect проти SD-Access/EVPN проти Aruba UBT',
        'Кросплатформні команди перевірки контрольної площини під час PoV-тестування'
      ],
      comparisonTable: {
        title: 'Cisco SD-Access проти Extreme Fabric Connect проти HPE Aruba CX Dynamic Segmentation',
        headers: ['Архітектурний вимір', 'Cisco SD-Access', 'Extreme Fabric Connect', 'HPE Aruba CX + Dynamic Seg'],
        rows: [
          ['Протоколи андерлея', 'Маршрутизований IP-андерлей IS-IS', 'IS-IS L2 SPBM (нуль IP у ядрі)', 'OSPF/BGP Routed + ядро VSX'],
          ['Оверлей: контроль / площина даних', 'LISP + VXLAN-GPO (SGT)', 'IS-IS TLV + 802.1ah MAC-in-MAC (I-SID)', 'EVPN-VXLAN (фабрика) або GRE UBT на шлюзи'],
          ['Обробка Multicast', 'PIM-SSM / Head-End Replication', 'Нативні IS-IS Data I-SID (Zero PIM)', 'PIM / реплікація Gateway / IGMP'],
          ['Рушій мікросегментації', 'ISE TrustSec SGT + SGACL на комутаторах', 'Extreme Policy Profiles + L2/L3 VSN I-SID', 'ClearPass DUR (локально) + Gateway PEF L7 FW (UBT)'],
          ['Обов’язковий контролер?', 'Catalyst Center обов’язковий для конфігу/assurance', 'XIQ опційний (фабрика працює на 100% автономно)', 'Aruba Central опційно/хмара; Gateways потрібні для UBT'],
          ['Ідеальна сфера застосування', 'Моновендорні підприємства Catalyst 9k + ISE', 'Лікарні, університети, OT, компактні команди Ops', 'Мультивендор + сильний Wi-Fi/IoT L7-фаєрвол']
        ]
      },
      expected: 'Simulated evidence (architectural PoV benchmark): додавання нового ізольованого IoT VLAN у 40 будівлях вимагає лише крайової прив’язки I-SID в Extreme Fabric Connect (`show isis spbm i-sid all` сходиться за <200 ms), автоматизованого пушу Fabric Virtual Network у Catalyst Center для SD-Access або ролі ClearPass + UBT-зони в Aruba Dynamic Segmentation.',
      troubleshooting: [
        {
          symptom: 'Під час PoV Aruba UBT дротові IoT-камери автентифікуються через ClearPass, але гублять RTSP-відео в кампусі',
          causes: [
            'Незбіг MTU тунелю GRE UBT (`IP Proto 47` / `UDP`) на проміжних лінках кампусу, АБО сесійному ACL у PEF на AOS-10 Gateway забракло явних RTSP-хелперів/зворотних правил.'
          ],
          resolution: [
            'Перевірте `show ubt users` на AOS-CX і таблицю сесій Gateway PEF (`show datapath session table`); впевніться у jumbo MTU андерлея (`>= 1600B`) і дозвольте stateful-потоки камер на шлюзі.'
          ]
        },
        {
          symptom: 'У Cisco SD-Access переміщений хост ловить тайм-аут 60 секунд після перепідключення до іншого комутатора Catalyst 9300 Fabric Edge',
          causes: [
            'Затримка реєстрації LISP EID-to-RLOC або застарілий запис LISP map-cache на віддалених вузлах Fabric Edge / Border через пропуск детекції переміщення.'
          ],
          resolution: [
            'Запустіть `show lisp instance-id <iid> ipv4 database` на новому edge і `show lisp session` до Control Plane Node, щоб підтвердити оновлення RLOC для EID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Порівняйте, як Extreme Fabric Connect, Cisco SD-Access і HPE Aruba Dynamic Segmentation реалізують сегментацію Схід–Захід між принтером і базою даних у кампусі.',
          a: 'Cisco SD-Access маркує пакети **SGT** усередині заголовків VXLAN-GPO і застосовує правила **SGACL** на вихідному комутаторі Fabric Edge/Border. HPE Aruba **Dynamic Segmentation** або застосовує локальні **DUR ACL** на комутаторі, або **тунелює** трафік принтера по GRE (UBT) на AOS-10 Gateway, де його інспектує stateful **PEF L7 firewall**. Extreme **Fabric Connect** ізолює макроорендарів в окремі **L2/L3 VSN I-SID** через приховане ядро MAC-in-MAC і застосовує **Extreme Policy Profiles** у TCAM вхідного порту доступу.',
          difficulty: 'Principal'
        },
        {
          q: 'Чому Extreme Fabric Connect зазвичай простіше діагностувати о 2:00 ночі для ІТ-команди лікарні з 3 осіб, ніж Cisco SD-Access чи багатопротокольний EVPN-VXLAN?',
          a: 'Бо Fabric Connect запускає **один протокол площини керування (IS-IS)** для L2-комутації, L3-маршрутизації, VRF і multicast — без шарів андерлейного OSPF/BGP/LISP/PIM/RD/RT і без залежності від зовнішнього оркестратора (Catalyst Center) для підтримання таблиць під час збоїв.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: матриця оцінки архітектурних компромісів (робочий лист PoV)',
        objectives: [
          'Оцінити Fabric Connect проти SD-Access проти Aruba CX за 6 вимірюваними критеріями підприємства.',
          'Скласти тести ін’єкції збоїв у PoV для перевірки виживаності контролера та накладних витрат MTU.'
        ],
        steps: [
          'Створіть 6-рядкову матрицю оцінки RFP: кількість протоколів андерлея, накладні витрати MTU, виживаність без контролера, метод мікросегментації, складність multicast і співіснування з brownfield.',
          'Спроєктуйте 15-хвилинний тест збою, відключивши XIQ / Catalyst Center / ClearPass під час підключення клієнтів, та зафіксуйте реальну поведінку краю кожної архітектури.'
        ]
      }
    },
    {
      title: 'Porównanie architektur kampusowych: Cisco SD-Access vs Extreme Fabric Connect vs HPE Aruba CX Dynamic Segmentation',
      designBrief: 'Zestaw Cisco SD-Access (LISP + VXLAN-GPO + Catalyst Center + ISE), Extreme Fabric Connect (SPB 802.1aq + MAC-in-MAC + I-SID) i HPE Aruba CX (VSX + EVPN/UBT + ClearPass) pod kątem płaszczyzny sterowania, Wi-Fi, segmentacji oraz odporności na awarie.',
      overview: 'Zapytania RFP na sieci kampusowe regularnie stawiają naprzeciw siebie trzy radykalnie odmienne filozofie automatyzacji i segmentacji: **Cisco SD-Access** (orkiestrowane kontrolerem LISP + VXLAN-GPO + TrustSec SGT), **Extreme Fabric Connect** (bezkontrolerowy IS-IS SPBM + MAC-in-MAC + I-SID) oraz **HPE Aruba CX + Dynamic Segmentation** (rozproszony VSX + ClearPass DUR + tunelowanie GRE UBT do bram AOS-10). Główny Architekt Sieci ocenia każdą z nich nie przez slajdy marketingowe, lecz przez **liczbę protokołów underlay, przetrwanie awarii kontrolera, hairpiny ruchu Wi-Fi i złożoność triażu Day-2**.',
      keyConcepts: [
        {
          term: 'Cisco SD-Access (Catalyst Center + LISP + VXLAN-GPO + SGT)',
          detail: 'Wykorzystuje **Catalyst Center** do wdrożenia trasowanego underlay IS-IS, płaszczyznę sterowania **LISP** map-server/resolver (rozdzielającą Endpoint ID od Routing Locator), płaszczyznę danych **VXLAN-GPO** (przenoszącą 16-bitowe **Scalable Group Tags / SGT** w nagłówkach VXLAN) oraz **Cisco ISE** do egzekwowania SGACL na wyjściowych węzłach border/edge. Punkty dostępowe Fabric wstrzykują ruch Wi-Fi w VXLAN bezpośrednio na switchu dostępowym.'
        },
        {
          term: 'Extreme Fabric Connect (SPBM 802.1aq + MAC-in-MAC + I-SID)',
          detail: 'Bezkontrolerowa rozproszona płaszczyzna sterowania link-state **IS-IS** działająca bezpośrednio po łączach L2 Ethernet NNI (`zero adresów IP` w rdzeniu!), płaszczyzna danych **802.1ah MAC-in-MAC** z **24-bitowymi I-SID** (`L2 VSN` / `L3 VSN` / `Zero-PIM Multicast`), dynamiczna sygnalizacja brzegowa **Fabric Attach** przez LLDP oraz **Extreme Policy / Universal ZTNA** na krawędzi.'
        },
        {
          term: 'HPE Aruba CX + Dynamic Segmentation (VSX + DUR + UBT GRE)',
          detail: 'Oparta na rdzeniach **AOS-CX VSX** (lub EVPN-VXLAN), **ClearPass Policy Manager**, lokalnych rolach **Downloadable User Roles (DUR)** dla zaufanego ruchu firmowego oraz **User-Based Tunneling (UBT)** — który zamyka niezaufane porty kablowe IoT/Guest w tunele **GRE** wprost do **AOS-10 Gateways**, gdzie stanowa zapora **PEF** filtruje ruch L4–L7 identycznie jak Wi-Fi!'
        },
        {
          term: 'Porównanie awarii kontrolera i zależności płaszczyzny sterowania',
          detail: 'Gdy padnie **Catalyst Center**, działające szkielety SD-Access nadal przekazują ruch (LISP działa na Control Plane Nodes), choć staje automatyzacja — natomiast utrata wszystkich węzłów LISP Control Plane blokuje odkrywanie nowych stacji! W **Extreme Fabric Connect** **XIQ** służy tylko do zarządzania/telemetrii: SPBM IS-IS i I-SID pracują w 100% autonomicznie na przełącznikach. W **Aruba Dynamic Segmentation** utrata AOS-10 Gateways uderza w porty tunelowane UBT, jeśli zabraknie klastra bram i lokalnego fallbacku DUR.'
        }
      ],
      architectureDetails: [
        'Kompromis szczegółowości segmentacji: **Cisco TrustSec (SGT)** oraz **Aruba PEF (zapora L7 na bramach)** zapewniają mikrosegmentację *wewnątrz* jednej podsieci IP (np. blokada SMB między dwoma laptopami w VLAN 100). **Extreme Fabric Connect** wyróżnia się krystalicznie czystą **makrosegmentacją** (tysiące odizolowanych I-SID L2/L3 VSN ze ukrytym rdzeniem zero-IP) w połączeniu z **Extreme Policy Profiles** na portach dostępu dla mikrosegmentacji L2–L4.',
        'Porównanie płaszczyzny danych Wi-Fi: Cisco SD-Access Wireless terminuje sterowanie CAPWAP na WLC, a dane użytkowników wrzuca w VXLAN od razu na przełączniku dostępowym (`Fabric-enabled AP`); Aruba Central AOS-10 ujednolica przewodowe UBT i ruch bezprzewodowy na zaporze PEF bram Gateway; punkty dostępowe Extreme mostkują lokalnie w dynamiczne I-SID Fabric Attach (lub opcjonalnie tunelują do ExtremeCloud Edge/Gateways), unikając wąskich gardeł centralnego kontrolera.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wybieraj architektury bez audytu kompetencji zespołu utrzymaniowego, realiów wieloproducenckich brownfield oraz granic inspekcji firewall! Cisco SD-Access wymaga jednorodnej floty Catalyst 9000 + ISE + licencji Catalyst Center; Aruba UBT wymaga zwymiarowania przepustowości bram Gateway pod ruch kablowy i zapasu MTU; Extreme Fabric Connect daje największą prostotę tam, gdzie w szafach i rdzeniu dominuje Universal Hardware (`5420`/`5520`/`5720`).',
        'Deterministyczna bramka decyzyjna (Decision Gate): przed podpisaniem 5-letniej umowy na architekturę kampusu przeprowadź **Proof of Value (PoV) na 3 przełącznikach + 1 AP + 1 NAC**, testując: (1) zbieżność po przecięciu światłowodu rdzenia, (2) 30-minutowe przetrwanie przy odcięciu NAC/kontrolera, (3) czas onboardingu 802.1X + MAB i (4) czas izolacji awarii pakietu w utrzymaniu Day-2.'
      ],
      cliTitles: [
        'Zestawienie śladu konfiguracyjnego na brzegu: Fabric Connect vs SD-Access/EVPN vs Aruba UBT',
        'Wieloplattformowe polecenia weryfikacji płaszczyzny sterowania podczas testów PoV'
      ],
      comparisonTable: {
        title: 'Cisco SD-Access vs Extreme Fabric Connect vs HPE Aruba CX Dynamic Segmentation',
        headers: ['Wymiar architektoniczny', 'Cisco SD-Access', 'Extreme Fabric Connect', 'HPE Aruba CX + Dynamic Seg'],
        rows: [
          ['Protokoły underlay', 'Trasowany IP underlay IS-IS', 'IS-IS L2 SPBM (zero adresów IP w rdzeniu)', 'OSPF/BGP Routed + rdzeń VSX'],
          ['Nakładka: sterowanie / dane', 'LISP + VXLAN-GPO (SGT)', 'IS-IS TLV + 802.1ah MAC-in-MAC (I-SID)', 'EVPN-VXLAN (szkielet) lub GRE UBT do bram Gateway'],
          ['Obsługa multicastu', 'PIM-SSM / Head-End Replication', 'Natywne IS-IS Data I-SID (Zero PIM)', 'PIM / replikacja Gateway / IGMP'],
          ['Silnik mikrosegmentacji', 'ISE TrustSec SGT + SGACL na switchach', 'Extreme Policy Profiles + L2/L3 VSN I-SID', 'ClearPass DUR (lokalnie) + Gateway PEF L7 FW (UBT)'],
          ['Wymagany kontroler?', 'Catalyst Center obowiązkowy do konfiguracji/assurance', 'XIQ opcjonalny (szkielet działa w 100% autonomicznie)', 'Aruba Central opcjonalnie/chmura; Gateway wymagany dla UBT'],
          ['Optymalne środowisko', 'Jednolite organizacje Catalyst 9k + ISE', 'Szpitale, uczelnie, OT, małe zespoły Ops', 'Środowiska multivendor + silny firewall Wi-Fi/IoT L7']
        ]
      },
      expected: 'Simulated evidence (architectural PoV benchmark): wdrożenie nowego odizolowanego VLAN-u IoT w 40 budynkach wymaga wyłącznie podpięcia I-SID na brzegu w Extreme Fabric Connect (`show isis spbm i-sid all` zbiega w <200 ms), automatycznego pusha Fabric Virtual Network w Catalyst Center dla SD-Access lub roli ClearPass + strefy UBT w Aruba Dynamic Segmentation.',
      troubleshooting: [
        {
          symptom: 'Podczas PoV Aruba UBT kamery przewodowe IoT przechodzą ClearPass, lecz tracą obraz RTSP w kampusie',
          causes: [
            'Niezgodność MTU tunelu GRE UBT (`IP Proto 47` / `UDP`) na pośrednich łączach kampusu ALBO brak jawnych reguł RTSP helper/zwrotnych w ACL PEF na AOS-10 Gateway.'
          ],
          resolution: [
            'Sprawdź `show ubt users` na AOS-CX i tablicę sesji Gateway PEF (`show datapath session table`); potwierdź jumbo MTU warstwy underlay (`>= 1600B`) oraz przepuszczalność stanowych przepływów kamer na bramie.'
          ]
        },
        {
          symptom: 'W Cisco SD-Access przeniesiony host ma 60-sekundowy timeout po wpięciu do innego przełącznika Catalyst 9300 Fabric Edge',
          causes: [
            'Opóźnienie rejestracji LISP EID-to-RLOC lub nieaktualny wpis LISP map-cache na zdalnych węzłach Fabric Edge / Border po pominięciu detekcji przeniesienia.'
          ],
          resolution: [
            'Sprawdź `show lisp instance-id <iid> ipv4 database` na nowym brzegu i `show lisp session` do Control Plane Node, potwierdzając propagację aktualizacji RLOC dla EID.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Porównaj, jak Extreme Fabric Connect, Cisco SD-Access i HPE Aruba Dynamic Segmentation wymuszają segmentację East-West między drukarką a bazą danych w kampusie.',
          a: 'Cisco SD-Access znakuje pakiety tagami **SGT** w nagłówkach VXLAN-GPO i stosuje listy **SGACL** na wyjściowym switchu Fabric Edge/Border. HPE Aruba **Dynamic Segmentation** nakłada lokalne **DUR ACL** na przełączniku albo **tuneluje** ruch drukarki po GRE (UBT) do bramy AOS-10 Gateway, gdzie filtruje go stanowy **PEF L7 firewall**. Extreme **Fabric Connect** izoluje makronajemców w osobnych **L2/L3 VSN I-SID** nad ukrytym rdzeniem MAC-in-MAC i stosuje **Extreme Policy Profiles** w TCAM portu wejściowego.',
          difficulty: 'Principal'
        },
        {
          q: 'Dlaczego Extreme Fabric Connect jest zazwyczaj prostszy w nocnej diagnostyce o 2:00 dla 3-osobowego zespołu IT szpitala niż Cisco SD-Access lub wieloprotokołowy EVPN-VXLAN?',
          a: 'Ponieważ Fabric Connect używa **jednego protokołu płaszczyzny sterowania (IS-IS)** dla przełączania L2, routingu L3, VRF i multicastu — bez nakładających się warstw underlay OSPF/BGP/LISP/PIM/RD/RT i bez zależności od zewnętrznego orkiestratora (Catalyst Center) do podtrzymania tablic podczas awarii.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Macierz oceny kompromisów architektonicznych (arkusz oceny PoV)',
        objectives: [
          'Porównać punktowo Fabric Connect vs SD-Access vs Aruba CX w 6 mierzalnych kryteriach korporacyjnych.',
          'Zdefiniować testy wstrzykiwania awarii w PoV weryfikujące przetrwanie bez kontrolera i narzut MTU.'
        ],
        steps: [
          'Zbuduj 6-wierszową tabelę RFP obejmującą liczbę protokołów underlay, narzut MTU, przetrwanie awarii kontrolera, metodę mikrosegmentacji, złożoność multicastu i współistnienie z siecią zastaną.',
          'Zaprojektuj 15-minutowy test awarii odcinający XIQ / Catalyst Center / ClearPass w trakcie logowania klientów i udokumentuj zachowanie brzegu dla każdej architektury.'
        ]
      }
    }
  );

  regTopic(
    'extreme-vlan-vs-evpn-vs-spbm',
    {
      title: 'Традиційний VLAN/STP проти BGP EVPN-VXLAN кампусу проти Fabric Connect SPBM — компроміси контрольної площини й експлуатації',
      designBrief: 'Оцінюйте Traditional STP/MLAG, BGP EVPN-VXLAN і Fabric Connect SPBM за глибиною стека протоколів, накладними витратами інкапсуляції, ефективністю multicast, мультивендорною екосистемою та уникненням надмірного ускладнення.',
      overview: 'Проєктуючи або модернізуючи багатокорпусний кампус, головні архітектори обирають між трьома парадигмами L2/L3 форвардингу: **Traditional VLAN + MSTP + MLAG** (проста у малих інсталяціях, крихка при розтягуванні L2 між будівлями), **BGP EVPN-VXLAN** (золотий стандарт мультивендорних ЦОД, адаптований для кампусів) та **Extreme Fabric Connect SPBM** (802.1aq IS-IS + 802.1ah MAC-in-MAC). Знання точних протокольних залежностей, штрафів MTU і сценаріїв відмов на Day-2 запобігає як дефіциту масштабування, так і over-engineering із EVPN на 5-комутаторний офіс.',
      keyConcepts: [
        {
          term: 'Традиційний VLAN / MSTP / MLAG (Switch Engine EXOS / Catalyst SVL / Aruba VSX)',
          detail: 'Тримається на 12-бітних VLAN 802.1Q (макс. 4,094), Spanning Tree (`MSTP`/`RSTP`), що блокує резервні лінки між шафами, та 2-вузлових парах MLAG/vPC/VSX на рівні розподілу. Легко читається молодшими інженерами, **але** потерпає від перехідних процесів STP, розростання ручних VLAN на кожному транку від краю до ядра і великих доменів широкомовних збоїв.'
        },
        {
          term: 'BGP EVPN-VXLAN кампус (RFC 7432 / 8365)',
          detail: 'Вимагає **4–5 взаємодіючих протоколів керування**: (1) IGP або eBGP IP-андерлей + `/31` P2P-лінки + Loopbacks, (2) MP-BGP L2VPN EVPN Route Reflectors + ASN/Route-Target дизайн, (3) VXLAN `UDP 4789` VTEP (**50B** накладних витрат!), (4) Symmetric IRB (`L3VNI` + Anycast Gateway) та (5) Type-3 Ingress Replication АБО андерлейний **PIM-SM Anycast RP** для BUM/multicast!'
        },
        {
          term: 'Fabric Connect SPBM (IEEE 802.1aq + 802.1ah)',
          detail: 'Згортає L2, L3, VRF і Multicast в **1 єдину площину керування IS-IS** поверх безномерних Ethernet NNI (`22B` MAC-in-MAC витрат), нуль клієнтських MAC у ядрі, вбудований ECMP через подвійні B-VLAN і нативний multicast із відсіканням на отримувачі — **з одним застереженням**: поза Extreme Networks мультивендорна підтримка SPBM у ЦОД дуже рідкісна порівняно з EVPN-VXLAN.'
        },
        {
          term: 'Правило доречного масштабу (Right-Sizing): баланс між Over-Engineering і Under-Engineering',
          detail: 'Для однобудівної філії з 4 комутаторами доступу та 1 парою ядра **L3 Routed Access або Switch Engine MLAG** виграє за простотою як у EVPN, так і в SPBM. Для **багатокорпусного кампусу / лікарні**, де потрібні розтягнуті IoT/клінічні VLAN і субсекундна збіжність, **SPBM** розгромно простіший в експлуатації, ніж EVPN. Для **мультивендорного ЦОД / AI-поду** **EVPN-VXLAN** є обов’язковим заради сумісності.'
        }
      ],
      architectureDetails: [
        'Математика інкапсуляції та запасу MTU: класичний 802.1Q додає лише **4 байти** (`1518 -> 1522B`). Fabric Connect MAC-in-MAC додає **22 байти** (`B-DA + B-SA + B-Tag + I-Tag`). VXLAN додає **50 байтів** (`Outer Eth 14B + Outer IP 20B + UDP 8B + VXLAN 8B`, плюс 4B внутрішнього dot1q = 54B!). На застарілих 1500B операторських WAN чи непідтюнених фаєрволах VXLAN упирається в пастки фрагментації вдвічі швидше.',
        'Реальність масштабування Multicast: у EVPN-VXLAN без PIM-SM в андерлеї **Ingress Replication** змушує вхідний VTEP слати N окремих unicast VXLAN-копій для кожного broadcast/multicast кадру — прийнятно для ARP BUM, але згубно для 500 потоків CCTV чи медичного відео! Щоб виправити це в EVPN, доводиться будувати PIM-SM + Anycast RP на андерлеї spine. SPBM дає апаратне **Tandem** розгалуження нативно в IS-IS без жодного PIM.',
        'Передумови та застереження щодо операційних ризиків: ніколи не розгортайте BGP EVPN-VXLAN у кампусі без автоматизованої IaC-валідації (NetBox + Jinja2/Ansible або CVP/Nexus Dashboard), бо ручні помилки Route-Target/VNI/IRB породжують тихі асиметричні blackhole. І навпаки, ніколи не обіцяйте мультивендорної сумісності SPBM на рівні Leaf-Spine з EVPN — якщо кампус стикується з Arista/Cisco Nexus ЦОД, термінуйте SPBM на прикордонних шлюзах (`L3 handoff` / eBGP), замість тягнути 802.1ah у EVPN-фабрику.',
        'Детермінована стратегія відкату на межі архітектур: завжди зберігайте чітку межу L3-стику (eBGP або статичні/OSPF VRF-лінки) між кампусною фабрикою (`SPBM` або `EVPN`) та ядром ЦОД (`EVPN-VXLAN`). Ніколи не розтягуйте кампусні L2-оверлеї напряму у Spine-Leaf ЦОД — чітка межа L3 гарантує ізоляцію радіусу ураження й чистий відкат кожного домену незалежно.'
      ],
      cliTitles: [
        'Порівняння обсягу конфігурації площини керування: EVPN-VXLAN проти SPBM для одного орендарського VLAN/VRF',
        'Поверхня траблшутингу: команди, необхідні для трасування зламаного потоку'
      ],
      comparisonTable: {
        title: 'Кампусні парадигми: Traditional VLAN/STP проти EVPN-VXLAN проти Fabric Connect SPBM',
        headers: ['Метрика', 'Traditional VLAN / STP / MLAG', 'BGP EVPN-VXLAN', 'Extreme Fabric Connect (SPBM)'],
        rows: [
          ['Експлуатовані протоколи', 'STP/MSTP + LACP/MLAG + OSPF + VRRP + PIM', 'OSPF/eBGP + MP-BGP EVPN + VXLAN + Anycast + PIM', 'IS-IS + Edge LACP/SMLT (1 протокол ядра)'],
          ['Накладні витрати інкапсуляції', '0–4 байти (802.1Q)', '50–54 байти (IP/UDP/VXLAN)', '22–26 байтів (802.1ah MAC-in-MAC)'],
          ['Налаштування комутаторів ядра', 'Кожен транк ядра вимагає ручного додавання VLAN', 'Нуль per-tenant конфігу на Spines (у чистому EVPN)', 'Нуль per-tenant конфігу на ядрових BCB'],
          ['Ліміт масштабу (L2-сегменти)', '4,094 VLAN (практичний ліміт STP/CAM значно нижчий)', '16M VNI', '16M I-SID'],
          ['Мультивендорна сумісність', 'Універсальна (802.1Q / MSTP)', 'Універсальний стандарт ЦОД (RFC 7432/8365)', 'Моновендорна екосистема (Extreme Fabric Engine)'],
          ['Вимога до автоматизації', 'Низька (ручний CLI посильний на малих сайтах)', 'Висока (обов’язковий IaC / контролер проти помилок RT/VNI)', 'Низька–Середня (простий CLI або XIQ Zero-Touch)']
        ]
      },
      expected: 'Simulated evidence (architectural benchmark): додавання 100 сегментованих L2/L3-орендарів на 30 кампусних комутаторах не зачіпає жодного ядрового BCB і потребує ~6 рядків CLI на крайовому BEB у SPBM проти підтримки BGP ASN, Route Distinguishers, Import/Export Route Targets, L2/L3 VNI та Anycast Virtual MAC на кожному VTEP у EVPN-VXLAN.',
      troubleshooting: [
        {
          symptom: 'Щойно розгорнута підмережа орендаря працює в межах Будівлі 1 на EVPN-VXLAN кампусі, але не з’єднується між будівлями попри зелені сесії BGP EVPN',
          causes: [
            'Незбіг `import`/`export` спільнот Route-Target або пропущений `route-target ... both` / stitching на `L3VNI` між двома ASN leaf-вузлів — клас помилок, неможливий в єдиній числовій моделі I-SID SPBM.'
          ],
          resolution: [
            'Перевірте extended communities (`RT:`) у `show bgp l2vpn evpn` на обох leaf-вузлах проти політик імпорту VRF, або перевірте `show isis spbm i-sid all` при роботі на SPBM.'
          ]
        },
        {
          symptom: 'Традиційний кампус MSTP + MLAG ловить 15-секундні збої в усіх будівлях щоразу, коли перезавантажується комутатор доступу',
          causes: [
            'Незахищені клієнтські порти надсилають Topology Change Notifications (TCN) крізь L2-транки ядра, скидаючи таблиці CAM/ARP по всьому кампусу.'
          ],
          resolution: [
            'Негайно ввімкніть `edge-safeguard` / `bpdu-guard` на всіх абонентських портах або переведіть розподіл/ядро на L3 Routed Access / SPBM Fabric Connect, щоб флапи крайових лінків ніколи не чистили форвардинг ядра.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Чому Extreme Fabric Connect SPBM має суттєво менші накладні витрати інкапсуляції (22B) і менше площин відмов у кампусі, ніж BGP EVPN-VXLAN (50B)?',
          a: 'EVPN-VXLAN загортає кадри Ethernet у повний зовнішній стек IP/UDP/VXLAN (50 байтів) і спирається на окрему маршрутизацію андерлея (OSPF/eBGP), сигналізацію оверлея (MP-BGP EVPN), Route Targets/Distinguishers та PIM або Ingress Replication. SPBM загортає Ethernet у компактний заголовок IEEE 802.1ah MAC-in-MAC (22 байти) і будує unicast, L2 VSN, L3 VSN і multicast дерева в **одній єдиній інстанції IS-IS**.',
          difficulty: 'Principal'
        },
        {
          q: 'Попри операційну елегантність SPBM у кампусі, чому майже всі мультивендорні гіперскейл і корпоративні ЦОД стандартизовані саме на BGP EVPN-VXLAN?',
          a: 'Центри обробки даних вимагають мультивендорної сумісності (Arista, Cisco Nexus, Juniper QFX, SONiC, SmartNIC/DPU) та інтеграції з оверлеями BGP у Kubernetes/хмарах. BGP EVPN-VXLAN підтримується всіма провідними вендорами кремнію та хмар, тоді як 802.1aq SPBM застосовується переважно в кампусних середовищах Extreme Networks.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: порівняння ізоляції несправностей андерлея/оверлея (EVPN проти SPBM)',
        objectives: [
          'Нанести точки відмови для Traditional STP/MLAG, EVPN-VXLAN та SPBM на прикладі зламаного потоку орендаря.',
          'Порахувати точні розміри кадрів і вимоги операторського MTU для 802.1Q, SPBM і VXLAN.'
        ],
        steps: [
          'Розрахуйте мінімальний канальний MTU для передачі внутрішнього 1500B IP-пакета з тегом 802.1Q крізь (a) нативний Ethernet, (b) SPBM (`0x8100`), (c) VXLAN і (d) L3 Fabric Extend (SPBM всередині VXLAN).',
          'Побудуйте дерево рішень діагностики, зіставивши 4 команди, потрібні для доказу L2+L3 зв’язності в EVPN проти SPBM.'
        ]
      }
    },
    {
      title: 'Tradycyjny VLAN/STP vs kampus BGP EVPN-VXLAN vs Fabric Connect SPBM — kompromisy sterowania i operacji',
      designBrief: 'Oceniaj Traditional STP/MLAG, BGP EVPN-VXLAN oraz Fabric Connect SPBM pod kątem głębokości stosu protokołów, narzutu kapsułkowania, wydajności multicastu, ekosystemu wieloproducenckiego i unikania przerostu formy.',
      overview: 'Projektując lub odświeżając sieć kampusu wielobudynkowego, Główni Architekci wybierają spośród trzech paradygmatów przekazywania L2/L3: **Traditional VLAN + MSTP + MLAG** (prosty w małej skali, kruchy przy rozciąganiu L2 między budynkami), **BGP EVPN-VXLAN** (złoty standard wieloproducenckich centrów danych przenoszony do kampusów) oraz **Extreme Fabric Connect SPBM** (802.1aq IS-IS + 802.1ah MAC-in-MAC). Znajomość ścisłych zależności protokołowych, narzutu MTU oraz typowych awarii Day-2 chroni przed niedoskalowaniem rosnącej sieci i przed przeinwestowaniem w EVPN w małym biurze.',
      keyConcepts: [
        {
          term: 'Traditional VLAN / MSTP / MLAG (Switch Engine EXOS / Catalyst SVL / Aruba VSX)',
          detail: 'Opiera się na 12-bitowych VLAN-ach 802.1Q (maks. 4,094), Spanning Tree (`MSTP`/`RSTP`) blokującym redundantne łącza oraz 2-węzłowych parach MLAG/vPC/VSX w dystrybucji. Łatwy do zrozumienia dla młodszych inżynierów, **ale** cierpi na stany przejściowe konwergencji STP, rozrost ręcznej konfiguracji tranków na każdym skoku oraz szerokie domeny awarii broadcast.'
        },
        {
          term: 'Kampus BGP EVPN-VXLAN (RFC 7432 / 8365)',
          detail: 'Wymaga **4–5 współdziałających protokołów sterowania**: (1) IGP lub eBGP IP Underlay + łącza P2P `/31` + Loopbacki, (2) MP-BGP L2VPN EVPN Route Reflectors + projekt ASN/Route-Target, (3) VTEPy VXLAN `UDP 4789` (**50B** narzutu!), (4) Symmetric IRB (`L3VNI` + Anycast Gateway) oraz (5) Type-3 Ingress Replication ALBO **PIM-SM Anycast RP** w underlay dla ruchu BUM/multicast!'
        },
        {
          term: 'Fabric Connect SPBM (IEEE 802.1aq + 802.1ah)',
          detail: 'Łączy L2, L3, VRF i Multicast w **1 płaszczyznę sterowania IS-IS** nad beznumerowymi NNI Ethernet (`22B` narzutu MAC-in-MAC), bez MAC-ów klienckich w rdzeniu, z natywnym ECMP po dwóch B-VLAN-ach i multicastem przycinanym przez odbiorców — **z jednym zastrzeżeniem**: poza Extreme Networks wsparcie wieloproducenckie SPBM w DC jest znikome w porównaniu z EVPN-VXLAN.'
        },
        {
          term: 'Zasada doboru skali (Right-Sizing): unikanie Over-Engineering vs Under-Engineering',
          detail: 'Dla jednobudynkowego oddziału z 4 switchami dostępu i 1 parą rdzenia **L3 Routed Access lub Switch Engine MLAG** wygrywa prostotą z EVPN i SPBM. Dla **wielobudynkowego kampusu / szpitala** potrzebującego rozciągniętych VLAN-ów IoT/medycznych i subsekundowej zbieżności **SPBM** deklasuje EVPN prostotą utrzymania. W **wieloproducenckim Data Center / klastrze AI** **EVPN-VXLAN** jest konieczny dla interoperacyjności.'
        }
      ],
      architectureDetails: [
        'Matematyka kapsułkowania i zapasu MTU: tradycyjne 802.1Q dokłada tylko **4 bajty** (`1518 -> 1522B`). Fabric Connect MAC-in-MAC dodaje **22 bajty** (`B-DA + B-SA + B-Tag + I-Tag`). VXLAN dokłada **50 bajtów** (`Outer Eth 14B + Outer IP 20B + UDP 8B + VXLAN 8B`, plus 4B wewnętrznego dot1q = 54B!). Na starszych łączach operatorskich 1500B lub niedostrojonych zaporach VXLAN wpada w pułapkę fragmentacji dwukrotnie szybciej.',
        'Rzeczywistość skalowania multicastu: w EVPN-VXLAN bez PIM-SM w warstwie underlay **Ingress Replication** zmusza wejściowy VTEP do wysyłania N osobnych kopii unicast VXLAN dla każdej ramki broadcast/multicast — akceptowalne dla ARP BUM, lecz zabójcze dla 500 strumieni CCTV czy wideo medycznego! Naprawa tego w EVPN wymaga wdrożenia PIM-SM + Anycast RP na spine underlay. SPBM zapewnia sprzętowe rozgałęzianie **Tandem** natywnie w IS-IS bez PIM.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: nigdy nie wdrażaj BGP EVPN-VXLAN w kampusie bez zautomatyzowanej walidacji IaC (NetBox + Jinja2/Ansible lub CVP/Nexus Dashboard), ponieważ ręczne błędy Route-Target/VNI/IRB tworzą ciche asymetryczne czarne dziury. Z drugiej strony nie obiecuj wieloproducenckiej zgodności SPBM na poziomie Leaf-Spine z EVPN — jeśli rdzeń kampusu łączy się z liśćmi Arista/Cisco Nexus w DC, zakończ SPBM na bramach brzegowych (`L3 handoff` / eBGP), zamiast rozciągać 802.1ah do DC EVPN.',
        'Deterministyczna strategia wycofania na granicy architektur: zawsze utrzymuj czyste granice styku L3 (eBGP lub statyczne/OSPF łącza VRF) między szkieletem kampusu (`SPBM` lub `EVPN`) a rdzeniem Data Center (`EVPN-VXLAN`). Nigdy nie rozciągaj nakładek L2 kampusu bezpośrednio w głąb Spine-Leaf DC — rozgraniczenie L3 izoluje promień rażenia i pozwala bezpiecznie wycofywać zmiany per domena.'
      ],
      cliTitles: [
        'Porównanie objętości konfiguracji płaszczyzny sterowania: EVPN-VXLAN vs SPBM dla jednego VLAN/VRF najemcy',
        'Powierzchnia diagnostyki: polecenia potrzebne do prześledzenia przerwanego przepływu'
      ],
      comparisonTable: {
        title: 'Paradygmaty kampusowe: Traditional VLAN/STP vs EVPN-VXLAN vs Fabric Connect SPBM',
        headers: ['Metryka', 'Traditional VLAN / STP / MLAG', 'BGP EVPN-VXLAN', 'Extreme Fabric Connect (SPBM)'],
        rows: [
          ['Utrzymywane protokoły', 'STP/MSTP + LACP/MLAG + OSPF + VRRP + PIM', 'OSPF/eBGP + MP-BGP EVPN + VXLAN + Anycast + PIM', 'IS-IS + Edge LACP/SMLT (1 protokół rdzenia)'],
          ['Narzut kapsułkowania', '0–4 bajty (802.1Q)', '50–54 bajty (IP/UDP/VXLAN)', '22–26 bajtów (802.1ah MAC-in-MAC)'],
          ['Konfiguracja przełączników rdzenia', 'Każdy trank rdzenia wymaga ręcznego przycinania VLAN', 'Zero konfiguracji per najemca na Spines (w czystym EVPN)', 'Zero konfiguracji per najemca na rdzeniowych BCB'],
          ['Limit skali (segmenty L2)', '4,094 VLAN-ów (praktyczny limit STP/CAM znacznie niższy)', '16M VNI', '16M I-SID'],
          ['Interoperacyjność wieloproducencka', 'Uniwersalna (802.1Q / MSTP)', 'Uniwersalny standard DC (RFC 7432/8365)', 'Ekosystem jednego producenta (Extreme Fabric Engine)'],
          ['Wymóg automatyzacji', 'Niski (ręczne CLI wykonalne w małych sieciach)', 'Wysoki (obowiązkowe IaC / kontroler przeciw błędom RT/VNI)', 'Niski–Średni (proste CLI lub XIQ Zero-Touch)']
        ]
      },
      expected: 'Simulated evidence (architectural benchmark): uruchomienie 100 odseparowanych najemców L2/L3 na 30 przełącznikach kampusu nie dotyka żadnego BCB rdzenia i wymaga ~6 linii CLI na brzegowym BEB w SPBM wobec zarządzania BGP ASN, Route Distinguishers, Import/Export Route Targets, L2/L3 VNI i Anycast Virtual MAC na każdym VTEP w EVPN-VXLAN.',
      troubleshooting: [
        {
          symptom: 'Świeżo wdrożona podsieć najemcy działa w Budynku 1 kampusu EVPN-VXLAN, ale nie przechodzi między budynkami mimo zielonych sesji BGP EVPN',
          causes: [
            'Niezgodne społeczności Route-Target `import`/`export` albo pominięty `route-target ... both` / stitching na `L3VNI` między dwoma ASN liści — klasa usterek niemożliwa w jednolitym modelu numerycznym I-SID w SPBM.'
          ],
          resolution: [
            'Sprawdź rozszerzone społeczności (`RT:`) w `show bgp l2vpn evpn` na obu liściach względem polityk importu VRF, lub zweryfikuj `show isis spbm i-sid all` w środowisku SPBM.'
          ]
        },
        {
          symptom: 'Tradycyjny kampus MSTP + MLAG przeżywa 15-sekundowe przerwy we wszystkich budynkach przy każdym restarcie przełącznika dostępu',
          causes: [
            'Niezabezpieczone porty brzegowe wysyłają Topology Change Notifications (TCN) po trankach L2 rdzenia, czyszcząc tablice CAM/ARP w całym kampusie.'
          ],
          resolution: [
            'Natychmiast włącz `edge-safeguard` / `bpdu-guard` na wszystkich portach końcowych lub zmigruj dystrybucję/rdzeń na L3 Routed Access / SPBM Fabric Connect, aby wahania portów dostępowych nie resetowały rdzenia.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Dlaczego Extreme Fabric Connect SPBM ma wyraźnie mniejszy narzut kapsułkowania (22B) i mniej płaszczyzn awarii niż BGP EVPN-VXLAN (50B) w kampusie?',
          a: 'EVPN-VXLAN pakuje ramki Ethernet w cały zewnętrzny stos IP/UDP/VXLAN (50 bajtów) i polega na osobnych warstwach routingu underlay (OSPF/eBGP), sygnalizacji nakładki (MP-BGP EVPN), Route Targets/Distinguishers oraz PIM/Ingress Replication. SPBM zamyka Ethernet w zwartym nagłówku IEEE 802.1ah MAC-in-MAC (22 bajty) i wylicza drzewa unicast, L2 VSN, L3 VSN oraz multicast wewnątrz **jednej instancji IS-IS**.',
          difficulty: 'Principal'
        },
        {
          q: 'Mimo operacyjnej elegancji SPBM w kampusie, dlaczego niemal wszystkie wieloproducenckie centra danych i chmury hiperskalowe standaryzują się właśnie na BGP EVPN-VXLAN?',
          a: 'Centra danych wymagają ścisłej interoperacyjności między wieloma dostawcami (Arista, Cisco Nexus, Juniper QFX, SONiC, SmartNIC/DPU) oraz integracji z nakładkami BGP w Kubernetesie i chmurach. BGP EVPN-VXLAN jest wspierany uniwersalnie przez głównych producentów układów ASIC i chmur, podczas gdy 802.1aq SPBM występuje głównie w kampusach Extreme Networks.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Zestawienie izolacji usterek underlay/overlay (EVPN vs SPBM)',
        objectives: [
          'Zmapować punkty awarii w Traditional STP/MLAG, EVPN-VXLAN i SPBM dla zepsutego przepływu najemcy.',
          'Obliczyć dokładne rozmiary ramek oraz wymagane MTU łączy dla 802.1Q, SPBM i VXLAN.'
        ],
        steps: [
          'Wylicz minimalne MTU na łączu do przeniesienia wewnętrznego pakietu 1500B IP z tagiem 802.1Q przez (a) natywny Ethernet, (b) SPBM (`0x8100`), (c) VXLAN i (d) L3 Fabric Extend (SPBM wewnątrz VXLAN).',
          'Zbuduj drzewo decyzyjne diagnostyki porównujące 4 polecenia potrzebne do potwierdzenia łączności L2+L3 w EVPN vs SPBM.'
        ]
      }
    }
  );

  regTopic(
    'extreme-campus-failure-domains-tco',
    {
      title: 'Радіус ураження в кампусі, ризики міграції, прив’язка до заліза, рівні ліцензування та операційне навантаження команди (TCO)',
      designBrief: 'Побудуйте переконливе для CIO бізнес-обґрунтування провідного архітектора: оцініть ізоляцію радіусу ураження, вартість brownfield-міграції, економію на пулі запчастин Extreme Universal Hardware, ризики підписок ліцензій і 5-річні витрати OpEx на персонал.',
      overview: 'Щоб захистити вибір архітектури корпоративної мережі перед CIO чи VP з інфраструктури, потрібно перекладати технічні протоколи мовою **радіусу ураження (ризику)**, **простою при міграції**, **передбачуваності ліцензування (CapEx/OpEx)** та **когнітивного навантаження на команду експлуатації**. Фабрика, що виглядає дешевшою за прайсом заліза, може обійтися втричі дорожче за п’ять років, якщо обов’язкові хмарні/DNA-підписки блокують функції, запчастини не можна ділити між ролями кампусу/ЦОД або кожен інцидент потребує ескалації рівня CCIE.',
      keyConcepts: [
        {
          term: 'Радіус ураження та ізоляція доменів відмов',
          detail: 'Порівнюйте найгірші сценарії відмов: (1) **Розтягнутий L2/STP** дає одній петлі чи TCN-шторму покласти весь багатокорпусний кампус; (2) **Жорстко прив’язані до контролера фабрики** ризикують зупинкою провіжинінгу чи автентифікації при ізоляції центральних контролерів/PSN; (3) **L3 Routed Access і SPBM** локалізують збої краю в межах однієї шафи, поки ядровий IS-IS/ECMP обходить втрату ядрового вузла за <200 ms.'
        },
        {
          term: 'Апаратна залежність і консолідація холодного резерву на Universal Hardware',
          detail: 'Із **Extreme Universal Hardware** (`5320`/`5420`/`5520`/`5720`/`7520`) одна полиця холодного резерву підстраховує ОДНОЧАСНО традиційні філії на Switch Engine (EXOS) і лікарні на SPBM Fabric Engine (VOSS) — і змінює персону софтом при зміні стратегії. Порівняйте це із закупівлею окремих лінійок Catalyst 9k / Nexus / Aruba CX / Gateway із непереносимими ліцензіями.'
        },
        {
          term: 'Пастка рівнів ліцензування та прив’язка до поновлення підписок',
          detail: 'Завжди рахуйте **5-річний і 7-річний TCO з обов’язковими підписками**: Extreme (`XIQ Navigator / Pilot` + `Premier` або безстроковий базовий функціонал), Cisco (`Catalyst DNA / Advantage`, обов’язкові для SD-Access і розширеної маршрутизації) та HPE Aruba (`Central Foundation / Advanced` + `ClearPass Access` + ліцензії Gateway). З’ясуйте, **що саме зламається при простроченні хмарної ліцензії** (чи збережеться локальна комутація/SPBM, чи заблокуються менеджмент/аналітика/NAC?).'
        },
        {
          term: 'Операційне навантаження на команду (кваліфікація FTE та MTTR)',
          detail: 'Обладнання зазвичай становить 25–35% від 5-річного TCO; **праця інженерів (OpEx)** — 65%+. Підтримка одного протоколу (`IS-IS` SPBM) або чистого `Switch Engine MLAG + XIQ` скорочує MTTR і дозволяє інженерам Tier-2 безпечно виконувати щоденні зміни MAC/VLAN/I-SID без ризику покласти STP ядра чи BGP EVPN.'
        }
      ],
      architectureDetails: [
        'Зниження ризику brownfield-міграції без повної заміни за вихідні: ніколи не продавайте чинному підприємству план «переставимо всі комутатори за один вікенд»! Архітектури з поступовим співіснуванням (**Extreme Fabric Attach**, що приєднує шафи Switch Engine до SPBM, або поетапна міграція VLAN на **Aruba CX VSX**) прибирають авральні простої на вихідних і дозволяють короткі вікна робіт із детермінованим 15-хвилинним відкатом.',
        'Стратегія виходу та мультивендорні межі: щоб зменшити залежність від одного вендора навіть при виборі Extreme Fabric Connect усередині кампусу, тримайте чисті **стандартні стики L3 eBGP / OSPF** на межах Кампус-WAN (SD-WAN / Firewall) та Кампус-ЦОД, щоб WAN, фаєрволи й ЦОД могли оновлюватися незалежно.',
        'Передумови та застереження щодо операційних ризиків: перед підписанням будь-якої багаторічної угоди (EA) вимагайте письмового підтвердження вендора щодо: (1) **Поведінки при завершенні ліцензії** (чи комутуватиме/маршрутизуватиме/пересилатиме залізо SPBM при затримці оплати XIQ?), (2) **Дат End-of-Support заліза** та (3) **Права перенесення ліцензій** при заміні по RMA.',
        'Детермінований чеклист аудиту TCO: будуйте кожне порівняння вендорів у єдиному нормалізованому 5-річному масштабі: ідентична потужність PoE++ (`802.3bt`), ідентична щільність мультигігабітних портів (`2.5G/5G/10G`), резервні БЖ, холодний складський запас (типово 5–8% флоту), ліцензії NAC на одночасний пристрій і 5 років продовження хмарного/локального менеджменту.'
      ],
      cliTitles: [
        'Аудит рівнів ліцензування Extreme і апаратних прав доступу до функцій (EXOS та VOSS)',
        'Аудит метрик масштабу багатьох комутаторів і профілю резервування радіусу ураження'
      ],
      expected: 'Simulated evidence (executive TCO & architecture review): нормалізована 5-річна модель TCO для кампусу лікарні на 200 комутаторів показує, що **Universal Hardware** скорочує запас холодного резерву на 35% (єдиний пул запчастин 5520/5720 закриває обидві ролі EXOS і VOSS), тоді як однопротокольний стек IS-IS у Fabric Connect знижує розрахункові інженерні трудовитрати Tier-3 на зміни/інциденти на ~40% порівняно з багатопротокольним EVPN-VXLAN.',
      troubleshooting: [
        {
          symptom: 'Через 18 місяців після оновлення відділ закупівель виявляє, що 40 придбаних резервних 5420 не можуть замінити згорілий комутатор розподілу або не мають L3/SPBM-ліцензій',
          causes: [
            'Запчастини зберігали з невідповідним базовим софтом/ліцензіями, або в регламентах не задокументували процедуру конвертації персони (`Switch Engine <-> Fabric Engine`).'
          ],
          resolution: [
            'Перевірте сумісність подвійної персони через `show switch` / `show sys-info`, підтвердьте переносимість ліцензій в Extreme Portal / XIQ License Pool (`IQEngine` / `Pilot`) та тримайте еталонні образи Switch Engine і Fabric Engine на внутрішньому TFTP/HTTP-сервері відновлення.'
          ]
        },
        {
          symptom: 'Хмарна підписка керування несподівано спливає через затримку продовження договору, викликаючи паніку щодо зупинки кампусної мережі',
          causes: [
            'Команда експлуатації не розділила **хмарну площину керування (XIQ GUI/CoPilot)** та **локальну площину даних/керування комутаторів (EXOS / VOSS SPBM)** — і забула перевірити, чи мав Cloud NAC (`RadSec`) локальний сценарій виживання!'
          ],
          resolution: [
            'Переконайтеся через `show isis adjacencies` / `show mlag peer`, що площини даних і керування комутаторів працюють на 100% локально без втрат; проте **негайно перевірте виживаність NAC** (`fail-open` / локальний `ExtremeControl` / резервна політика), щоб завершення хмарних прав NAC не заблокувало логіни нових пристроїв під час затримки оплати.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Як захистити 5-річний TCO Extreme Universal Hardware + Fabric Connect перед CFO, коли конкурент дає нижчу початкову ціну на комутатори доступу у День 1?',
          a: 'Порівнюйте **5-річну повну вартість володіння (CapEx + OpEx)** замість разової ціни заліза: (1) **Консолідація запчастин**: Universal Hardware дозволяє одному SKU підміняти як сайти Switch Engine, так і Fabric Engine; (2) **Відсутність «податку» на Gateway/Controller**: на відміну від важких контролерних моделей SD-Access або тунелювання UBT на шлюзи, Fabric Connect працює автономно без виділених тунельних аплаєнсів площини даних; (3) **OpEx персоналу**: супровід одного протоколу IS-IS різко знижує MTTR Tier-3 і трудовитрати у вікнах змін.',
          difficulty: 'Principal'
        },
        {
          q: 'Яке одне найкритичніше питання щодо завершення строку ліцензії архітектор зобов’язаний перевірити перед вибором БУДЬ-ЯКОЇ хмарно-керованої кампусної платформи (XIQ, Cisco Catalyst/Meraki, Aruba Central)?',
          a: 'Запитайте: **«Які саме функції перестануть працювати на 31-й день у разі затримки поновлення хмарної підписки?»** Чітко розмежовуйте втрату GUI/телеметрії менеджменту (тимчасово прийнятно) від **вимкнення площини даних** (як історичні блокування Meraki) або **відмови автентифікації Cloud NAC/ZTNA** (що зупиняє кожен новий вхід 802.1X без локального NAC чи політики fail-open).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: 5-річна модель рішення щодо TCO та радіусу ураження кампусної архітектури',
        objectives: [
          'Кількісно оцінити економію холодного резерву, ризики поновлення підписок і трудовитрати MTTR для 3 дизайнів кампусу.',
          'Провести аудит активних ліцензій функцій і базової відмовостійкості подвійних БЖ через CLI Switch/Fabric Engine.'
        ],
        steps: [
          'Виконайте `show licenses` / `show power` (Switch Engine) і `show license` / `show sys power` (Fabric Engine), щоб сформувати базовий профіль заліза й прав.',
          'Побудуйте таблицю 5-річного TCO для 10-будівельного кампусу, зіставивши Switch Engine MLAG, Fabric Connect SPBM та BGP EVPN-VXLAN за CapEx, запасом ЗІП, поновленням ліцензій і годинами інженерів FTE.'
        ]
      }
    },
    {
      title: 'Promień rażenia w kampusie, ryzyko migracji, uzależnienie od sprzętu, poziomy licencji i obciążenie zespołu (TCO)',
      designBrief: 'Przygotuj przekonujące dla CIO uzasadnienie biznesowe Głównego Architekta obejmujące izolację promienia rażenia, koszt migracji brownfield, oszczędności puli części zapasowych Extreme Universal Hardware, pułapki subskrypcji oraz 5-letnie koszty OpEx personelu.',
      overview: 'Przekonanie CIO lub VP Infrastruktury do wyboru architektury sieciowej wymaga przełożenia protokołów na język **promienia rażenia (ryzyka)**, **przestojów migracyjnych**, **przewidywalności licencjonowania (CapEx/OpEx)** oraz **obciążenia poznawczego zespołu utrzymaniowego**. Szkielet wyglądający taniej przy zakupie sprzętu w Day-1 potrafi kosztować trzykrotnie więcej przez pięć lat, jeśli obowiązkowe subskrypcje chmurowe/DNA blokują funkcje, części zamienne nie są wymienne między kampusem a DC, albo każda awaria wymaga eskalacji poziomu CCIE.',
      keyConcepts: [
        {
          term: 'Promień rażenia i zamykanie domen awarii',
          detail: 'Zestawiaj najgorsze scenariusze awarii: (1) **Rozciągnięte L2/STP** pozwala jednej pętli lub burzy TCN położyć cały wielobudynkowy kampus; (2) **Szkielety zależne od kontrolera** grożą blokadą provisioningu lub uwierzytelniania przy odcięciu kontrolerów/PSN; (3) **L3 Routed Access i SPBM** zamykają awarie krawędzi w jednej szafie, podczas gdy rdzeniowy IS-IS/ECMP omija usterkę węzła rdzenia w <200 ms.'
        },
        {
          term: 'Hardware Lock-In i konsolidacja zapasów na Universal Hardware',
          detail: 'Dzięki **Extreme Universal Hardware** (`5320`/`5420`/`5520`/`5720`/`7520`) jedna półka zimnych zapasów obsługuje ZARÓWNO tradycyjne oddziały Switch Engine (EXOS), jak i szpitale na SPBM Fabric Engine (VOSS) — zmieniając rolę programowo przy zmianie strategii. Zestaw to z kupowaniem oddzielnych modeli Catalyst 9k / Nexus / Aruba CX / Gateway z nieprzenośnymi licencjami.'
        },
        {
          term: 'Pułapka poziomów licencji i ryzyko odnowień subskrypcji',
          detail: 'Zawsze licz **5-letnie i 7-letnie TCO z obowiązkowymi subskrypcjami**: Extreme (`XIQ Navigator / Pilot` + `Premier` lub wieczyste funkcje bazowe), Cisco (`Catalyst DNA / Advantage` wymagane dla SD-Access i zaawansowanego routingu) oraz HPE Aruba (`Central Foundation / Advanced` + `ClearPass Access` + licencje Gateway). Sprawdź dokładnie, **co przestaje działać po wygaśnięciu licencji chmurowej** (czy lokalne przełączanie/SPBM działa nadal, czy blokuje się zarządzanie/analityka/NAC?).'
        },
        {
          term: 'Obciążenie operacyjne zespołu (kompetencje FTE i MTTR)',
          detail: 'Sprzęt to zwykle 25–35% 5-letniego TCO; **praca inżynierów (OpEx)** stanowi 65%+. Utrzymanie jednego protokołu (`IS-IS` SPBM) lub przejrzystego `Switch Engine MLAG + XIQ` obniża MTTR i pozwala inżynierom Tier-2 bezpiecznie realizować codzienne zmiany MAC/VLAN/I-SID bez ryzyka wyłożenia rdzenia STP lub BGP EVPN.'
        }
      ],
      architectureDetails: [
        'Redukcja ryzyka migracji brownfield bez wymiany „na raz”: nigdy nie proponuj pracującej firmie planu „wymienimy wszystkie przełączniki w jeden weekend”! Architektury wspierające stopniowe współistnienie (**Extreme Fabric Attach** spinający szafy Switch Engine z SPBM lub etapowa migracja VLAN na **Aruba CX VSX**) eliminują weekendowe przestoje i pozwalają działać w krótkich oknach z 15-minutowym deterministycznym rollbackiem.',
        'Strategia wyjścia i granice wieloproducenckie: aby ograniczyć uzależnienie od jednego dostawcy nawet po wyborze Extreme Fabric Connect w kampusie, utrzymuj czyste **standardowe styki L3 eBGP / OSPF** na granicach Kampus-WAN (SD-WAN / Firewall) i Kampus-Data-Center, tak aby WAN, zapory oraz DC mogły być wymieniane niezależnie.',
        'Warunki wstępne i ostrzeżenie o ryzyku operacyjnym: przed podpisaniem wieloletniej umowy licencyjnej (EA) wymagaj pisemnego potwierdzenia producenta w kwestii: (1) **Zachowania po wygaśnięciu licencji** (czy sprzęt nadal przełącza/trasuje/przekazuje SPBM przy opóźnieniu płatności XIQ?), (2) **Dat End-of-Support sprzętu** oraz (3) **Prawa przenoszenia licencji** przy wymianach RMA.',
        'Deterministyczna lista audytu TCO: układaj każde porównanie ofert w jednolitej 5-letniej skali: identyczna moc PoE++ (`802.3bt`), identyczna liczba portów multi-gig (`2.5G/5G/10G`), redundantne zasilacze, zapas magazynowy (zwykle 5–8% floty), licencje NAC na równoczesne urządzenie oraz 5 lat odnowień zarządzania chmurowego/lokalnego.'
      ],
      cliTitles: [
        'Audyt poziomów licencji Extreme i uprawnień sprzętowych funkcji (EXOS i VOSS)',
        'Audyt metryk skali wielu przełączników oraz gotowości redundancji promienia rażenia'
      ],
      expected: 'Simulated evidence (executive TCO & architecture review): znormalizowany 5-letni model TCO dla 200-przełącznikowego kampusu szpitalnego pokazuje redukcję zapasów zimnych przez **Universal Hardware** o 35% (jedna pula części 5520/5720 zabezpiecza obie role EXOS i VOSS), natomiast jednoprotokołowy stos IS-IS w Fabric Connect zmniejsza szacowaną pracochłonność zmian/awarii Tier-3 o ~40% względem wieloprotokołowego EVPN-VXLAN.',
      troubleshooting: [
        {
          symptom: '18 miesięcy po wdrożeniu dział zakupów odkrywa, że 40 kupionych zapasowych 5420 nie może zastąpić uszkodzonego przełącznika dystrybucji lub nie ma licencji L3/SPBM',
          causes: [
            'Urządzenia zapasowe składowano z niedopasowanym systemem/licencjami bazowymi lub zespoły nie posiadały procedur konwersji persony (`Switch Engine <-> Fabric Engine`) w runbookach.'
          ],
          resolution: [
            'Zweryfikuj zgodność dual-persona przez `show switch` / `show sys-info`, potwierdź przenośność licencji w Extreme Portal / XIQ License Pool (`IQEngine` / `Pilot`) i utrzymuj złote obrazy Switch Engine oraz Fabric Engine na wewnętrznym serwerze odzyskiwania TFTP/HTTP.'
          ]
        },
        {
          symptom: 'Subskrypcja zarządzania w chmurze wygasa nieoczekiwanie z powodu opóźnienia faktury, budząc obawę o zatrzymanie sieci kampusowej',
          causes: [
            'Zespół operacyjny nie rozdzielił **chmurowej płaszczyzny zarządzania (XIQ GUI/CoPilot)** od **lokalnej płaszczyzny danych/sterowania przełączników (EXOS / VOSS SPBM)** — i nie sprawdził, czy Cloud NAC (`RadSec`) ma lokalny tryb przetrwania!'
          ],
          resolution: [
            'Potwierdź w `show isis adjacencies` / `show mlag peer`, że płaszczyzny danych i sterowania przełączników działają lokalnie w 100% bez przerw; **natychmiast jednak sprawdź przetrwanie NAC** (`fail-open` / lokalny `ExtremeControl` / polityka zapasowa), aby wygaśnięcie chmurowych uprawnień NAC nie zablokowało nowych logowań podczas poślizgu w zakupach.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Jak obronisz 5-letnie TCO Extreme Universal Hardware + Fabric Connect przed CFO, gdy konkurent składa tańszą ofertę na przełączniki dostępowe w Dniu 1?',
          a: 'Porównaj **5-letni całkowity koszt posiadania (CapEx + OpEx)** zamiast samej wyceny zakupu: (1) **Konsolidacja puli zapasów**: Universal Hardware pozwala jednemu SKU zastępować zarówno lokalizacje Switch Engine, jak i Fabric Engine; (2) **Brak „podatku” na Gateway/Controller**: w przeciwieństwie do rozwiązań wymagających kontrolerów SD-Access czy tunelowania UBT do bram, Fabric Connect działa autonomicznie bez dedykowanych urządzeń tunelujących płaszczyzny danych; (3) **OpEx personelu**: utrzymanie jednego protokołu IS-IS radykalnie skraca MTTR Tier-3 i czas okien zmianowych.',
          difficulty: 'Principal'
        },
        {
          q: 'Jakie jest najważniejsze pytanie dotyczące wygaśnięcia licencji, które architekt musi zweryfikować przed wyborem DOWOLNEJ platformy kampusowej zarządzanej z chmury (XIQ, Cisco Catalyst/Meraki, Aruba Central)?',
          a: 'Zapytaj: **„Które dokładnie funkcje przestaną działać 31. dnia w razie opóźnienia odnowienia subskrypcji chmurowej?”** Rozdzielaj utratę GUI/telemetrii zarządzania (akceptowalną chwilowo) od **zatrzymania płaszczyzny danych** (jak historyczne blokady Meraki) lub **utraty uwierzytelniania Cloud NAC/ZTNA** (która blokuje każde nowe logowanie 802.1X przy braku lokalnego NAC lub polityki fail-open).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: 5-letni model decyzyjny TCO i promienia rażenia architektury kampusu',
        objectives: [
          'Oszacować oszczędności na zimnych zapasach, ekspozycję na odnowienia subskrypcji i roboczogodziny MTTR dla 3 projektów kampusu.',
          'Zaudytować aktywne licencje funkcji i redundancję podwójnych zasilaczy za pomocą CLI Switch/Fabric Engine.'
        ],
        steps: [
          'Wykonaj `show licenses` / `show power` (Switch Engine) oraz `show license` / `show sys power` (Fabric Engine), tworząc raport gotowości sprzętu i uprawnień.',
          'Przygotuj arkusz 5-letniego TCO dla kampusu 10 budynków zestawiający Switch Engine MLAG, Fabric Connect SPBM oraz BGP EVPN-VXLAN pod kątem CapEx, zapasów magazynowych, odnowień licencji i godzin inżynierów FTE.'
        ]
      }
    }
  );
})();
